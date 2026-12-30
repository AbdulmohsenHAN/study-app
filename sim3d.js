// مختبر المحاكاة ثلاثية الأبعاد (كيمياء وفيزياء) باستخدام Three.js
// يدعم إضاءة استوديو واقعية (PBR + PMREM + Tone Mapping + ظلال ناعمة) مع اختيار جودة الرسوميات
(function () {
  "use strict";

  const SIMS = [
    {
      id: "vsepr",
      subject: "chemistry",
      subjectLabel: "كيمياء · الفصل الرابع",
      title: "أشكال الجزيئات ثلاثية الأبعاد (VSEPR)",
      desc: "دوّر الجزيء بالماوس لملاحظة الزوايا والتهجين والأزواج الحرة.",
      defaultParams: { molecule: "CH4" }
    },
    {
      id: "bohr",
      subject: "chemistry",
      subjectLabel: "كيمياء · الفصل الأول",
      title: "نموذج بور والانتقالات الإلكترونية",
      desc: "اختر مستوى الطاقة لمشاهدة انتقال الإلكترون وانبعاث الفوتون (ليمان، بالمر، باشن).",
      defaultParams: { level: 3 }
    },
    {
      id: "lattice",
      subject: "chemistry",
      subjectLabel: "كيمياء · الفصل الثالث",
      title: "الشبكة البلورية الأيونية (NaCl)",
      desc: "شاهد ترتيب الأيونات الموجبة والسالبة وجرّب تطبيق قوة خارجية لملاحظة سبب تشقق البلورة.",
      defaultParams: { strike: 0 }
    },
    {
      id: "gas",
      subject: "chemistry",
      subjectLabel: "كيمياء · الفصل السابع",
      title: "قوانين الغازات والحركة الجزيئية (PV = nRT)",
      desc: "غيّر الحجم ودرجة الحرارة لملاحظة سرعة الجزيئات وتغير الضغط داخل الأسطوانة.",
      defaultParams: { temp: 300, volume: 1.0 }
    },
    {
      id: "emwave",
      subject: "physics",
      subjectLabel: "فيزياء وكيمياء · الموجات",
      title: "الموجة الكهرومغناطيسية (c = λf)",
      desc: "شاهد تعامد المجال الكهربائي والمغناطيسي وتناسب الطول الموجي عكسياً مع التردد.",
      defaultParams: { freq: 2.0 }
    },
    {
      id: "projectile",
      subject: "physics",
      subjectLabel: "فيزياء · الميكانيكا",
      title: "حركة المقذوفات ثلاثية الأبعاد",
      desc: "تحكم في زاوية الإطلاق والسرعة الابتدائية لمشاهدة المسار القطعي والمدى الأفقي.",
      defaultParams: { angle: 45, speed: 18 }
    }
  ];

  const MOLECULES = {
    BeCl2: {
      name: "كلوريد البريليوم (BeCl₂)",
      shape: "خطي", angle: "180°", hybrid: "sp", polar: "غير قطبي",
      centerColor: 0x0f766e, atomColor: 0x16a34a,
      atoms: [[-2.1, 0, 0], [2.1, 0, 0]], lonePairs: []
    },
    BF3: {
      name: "ثلاثي فلوريد البورون (BF₃)",
      shape: "مثلث مستوٍ", angle: "120°", hybrid: "sp²", polar: "غير قطبي",
      centerColor: 0xd97706, atomColor: 0x16a34a,
      atoms: [[2.0, 0, 0], [-1.0, 0, 1.73], [-1.0, 0, -1.73]], lonePairs: []
    },
    CH4: {
      name: "الميثان (CH₄)",
      shape: "رباعي الأوجه منتظم", angle: "109.5°", hybrid: "sp³", polar: "غير قطبي",
      centerColor: 0x334155, atomColor: 0xe2e8f0,
      atoms: [[1.3, 1.3, 1.3], [-1.3, -1.3, 1.3], [-1.3, 1.3, -1.3], [1.3, -1.3, -1.3]], lonePairs: []
    },
    NH3: {
      name: "الأمونيا (NH₃)",
      shape: "هرم ثلاثي", angle: "107°", hybrid: "sp³", polar: "قطبي",
      centerColor: 0x2563eb, atomColor: 0xe2e8f0,
      atoms: [[1.6, -0.7, 0], [-0.8, -0.7, 1.38], [-0.8, -0.7, -1.38]],
      lonePairs: [[0, 1.65, 0]]
    },
    H2O: {
      name: "الماء (H₂O)",
      shape: "منحني", angle: "104.5°", hybrid: "sp³", polar: "قطبي",
      centerColor: 0xdc2626, atomColor: 0xe2e8f0,
      atoms: [[1.45, -1.1, 0], [-1.45, -1.1, 0]],
      lonePairs: [[0, 1.15, 1.0], [0, 1.15, -1.0]]
    }
  };

  const QUALITY_PRESETS = {
    high: {
      antialias: true,
      maxPixelRatio: 2,
      toneMapping: true,
      shadows: true,
      shadowSoft: true,
      shadowMapSize: 2048,
      useEnvMap: true,
      usePhysical: true,
      sphereSegs: 44,
      cylSegs: 24,
      torusSegs: 88,
      gasCount: 60,
      waveCount: 72,
      richDetails: true
    },
    medium: {
      antialias: true,
      maxPixelRatio: 1.5,
      toneMapping: true,
      shadows: true,
      shadowSoft: false,
      shadowMapSize: 1024,
      useEnvMap: true,
      usePhysical: false,
      sphereSegs: 26,
      cylSegs: 16,
      torusSegs: 56,
      gasCount: 38,
      waveCount: 48,
      richDetails: true
    },
    low: {
      antialias: false,
      maxPixelRatio: 1,
      toneMapping: false,
      shadows: false,
      shadowSoft: false,
      shadowMapSize: 512,
      useEnvMap: false,
      usePhysical: false,
      sphereSegs: 12,
      cylSegs: 8,
      torusSegs: 32,
      gasCount: 20,
      waveCount: 28,
      richDetails: false
    }
  };

  let activeCleanup = null;
  let activeUpdater = null;

  function stopCurrent() {
    activeUpdater = null;
    if (typeof activeCleanup === "function") {
      activeCleanup();
      activeCleanup = null;
    }
  }

  function updateParams(newParams) {
    if (typeof activeUpdater === "function") {
      activeUpdater(newParams);
    }
  }

  function createStudioEnv(renderer, isDark) {
    let pmrem = null;
    let envScene = null;
    const tempGeoms = [];
    const tempMats = [];
    try {
      pmrem = new THREE.PMREMGenerator(renderer);
      if (pmrem.compileEquirectangularShader) pmrem.compileEquirectangularShader();
      envScene = new THREE.Scene();
      envScene.background = new THREE.Color(isDark ? 0x0f172a : 0xdbe4ef);

      const addPanel = (w, h, color, pos, rot) => {
        const g = new THREE.PlaneGeometry(w, h);
        const m = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide });
        const mesh = new THREE.Mesh(g, m);
        mesh.position.set(pos[0], pos[1], pos[2]);
        mesh.rotation.set(rot[0], rot[1], rot[2]);
        envScene.add(mesh);
        tempGeoms.push(g);
        tempMats.push(m);
      };

      // Overhead warm-white studio softbox
      addPanel(14, 14, new THREE.Color(2.2, 2.2, 2.25), [0, 8, 0], [Math.PI / 2, 0, 0]);
      // Side fill panel
      addPanel(10, 6, new THREE.Color(1.4, 1.42, 1.48), [8, 3, 5], [0, -Math.PI / 2.6, 0]);
      // Cool sky-blue rim panel
      addPanel(12, 7, new THREE.Color(0.9, 1.25, 1.7), [-8, 3.5, -5], [0, Math.PI / 2.6, 0]);
      // Subtle floor bounce panel
      addPanel(18, 18, new THREE.Color(isDark ? 0.25 : 0.72, isDark ? 0.30 : 0.76, isDark ? 0.40 : 0.82), [0, -6, 0], [-Math.PI / 2, 0, 0]);

      const envRT = pmrem.fromScene(envScene, 0.04);
      tempGeoms.forEach((g) => g.dispose());
      tempMats.forEach((m) => m.dispose());
      pmrem.dispose();
      return envRT;
    } catch {
      tempGeoms.forEach((g) => g.dispose());
      tempMats.forEach((m) => m.dispose());
      if (pmrem) pmrem.dispose();
      return null;
    }
  }

  function makeMat(opts, q) {
    if (q.usePhysical) {
      const phys = {
        color: opts.color,
        roughness: opts.roughness !== undefined ? opts.roughness : 0.28,
        metalness: opts.metalness !== undefined ? opts.metalness : 0.08,
        clearcoat: opts.clearcoat !== undefined ? opts.clearcoat : 0.65,
        clearcoatRoughness: opts.clearcoatRoughness !== undefined ? opts.clearcoatRoughness : 0.12,
        reflectivity: opts.reflectivity !== undefined ? opts.reflectivity : 0.85,
        ior: opts.ior !== undefined ? opts.ior : 1.48,
        envMapIntensity: opts.envMapIntensity !== undefined ? opts.envMapIntensity : 1.25
      };
      if (opts.transparent) {
        phys.transparent = true;
        phys.opacity = opts.opacity !== undefined ? opts.opacity : 1;
      }
      if (opts.side !== undefined) phys.side = opts.side;
      if (opts.emissive !== undefined) {
        phys.emissive = opts.emissive;
        phys.emissiveIntensity = opts.emissiveIntensity !== undefined ? opts.emissiveIntensity : 0.5;
      }
      if (opts.depthWrite !== undefined) phys.depthWrite = opts.depthWrite;
      return new THREE.MeshPhysicalMaterial(phys);
    }

    if (q.useEnvMap) {
      const std = {
        color: opts.color,
        roughness: opts.roughness !== undefined ? opts.roughness : 0.3,
        metalness: opts.metalness !== undefined ? opts.metalness : 0.1
      };
      if (opts.transparent) {
        std.transparent = true;
        std.opacity = opts.opacity !== undefined ? opts.opacity : 1;
      }
      if (opts.side !== undefined) std.side = opts.side;
      if (opts.emissive !== undefined) {
        std.emissive = opts.emissive;
        std.emissiveIntensity = opts.emissiveIntensity !== undefined ? opts.emissiveIntensity : 0.5;
      }
      if (opts.depthWrite !== undefined) std.depthWrite = opts.depthWrite;
      return new THREE.MeshStandardMaterial(std);
    }

    const lam = { color: opts.color };
    if (opts.transparent) {
      lam.transparent = true;
      lam.opacity = opts.opacity !== undefined ? opts.opacity : 1;
    }
    if (opts.side !== undefined) lam.side = opts.side;
    if (opts.emissive !== undefined) {
      lam.emissive = opts.emissive;
      lam.emissiveIntensity = opts.emissiveIntensity !== undefined ? opts.emissiveIntensity : 0.5;
    }
    if (opts.depthWrite !== undefined) lam.depthWrite = opts.depthWrite;
    return new THREE.MeshLambertMaterial(lam);
  }

  function enableShadow(mesh, q, cast = true, receive = true) {
    mesh.castShadow = !!(cast && q.shadows);
    mesh.receiveShadow = !!(receive && q.shadows);
    return mesh;
  }

  function disposeGroupContents(group) {
    const geoms = new Set();
    const mats = new Set();
    group.traverse((obj) => {
      if (obj === group) return;
      if (obj.geometry) geoms.add(obj.geometry);
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach((m) => mats.add(m));
        else mats.add(obj.material);
      }
    });
    while (group.children.length > 0) group.remove(group.children[0]);
    geoms.forEach((g) => g.dispose());
    mats.forEach((m) => m.dispose());
  }

  function makeCylinderBetween(p1, p2, radius, mat, cylSegs = 16) {
    const dir = new THREE.Vector3().subVectors(p2, p1);
    const len = dir.length();
    const geom = new THREE.CylinderGeometry(radius, radius, len, cylSegs);
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.copy(p1).add(p2).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    return mesh;
  }

  function mount(container, simId, params, onReadout, quality = "high") {
    stopCurrent();
    if (!container || typeof window.THREE === "undefined") {
      if (container) container.innerHTML = `<div style="padding:24px;text-align:center;color:var(--text-secondary);">تعذر تحميل محرك 3D (تأكد من الاتصال بالإنترنت لتحميل Three.js).</div>`;
      return;
    }

    const q = QUALITY_PRESETS[quality] || QUALITY_PRESETS.high;
    container.innerHTML = "";
    const width = Math.max(300, container.clientWidth);
    const height = Math.max(360, container.clientHeight || 460);

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const bgHex = isDark ? 0x0b0f19 : 0xeef2f7;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(bgHex);
    if (q.richDetails) {
      scene.fog = new THREE.Fog(bgHex, 14, 28);
    }

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 2.2, 8.4);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: q.antialias,
      powerPreference: quality === "low" ? "low-power" : "high-performance"
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, q.maxPixelRatio));
    renderer.toneMapping = q.toneMapping ? THREE.ACESFilmicToneMapping : THREE.NoToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = q.shadows;
    if (q.shadows) {
      renderer.shadowMap.type = q.shadowSoft ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
    }
    container.appendChild(renderer.domElement);

    const envRT = (q.useEnvMap && THREE.PMREMGenerator) ? createStudioEnv(renderer, isDark) : null;
    if (envRT) scene.environment = envRT.texture;

    // 3-point studio lighting
    scene.add(new THREE.HemisphereLight(isDark ? 0xdbeafe : 0xffffff, isDark ? 0x1e293b : 0xcbd5e1, q.useEnvMap ? 0.5 : 0.8));

    const keyLight = new THREE.DirectionalLight(0xfffcf2, q.useEnvMap ? 1.35 : 1.05);
    keyLight.position.set(5, 10, 7);
    if (q.shadows) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.width = q.shadowMapSize;
      keyLight.shadow.mapSize.height = q.shadowMapSize;
      keyLight.shadow.camera.left = -6;
      keyLight.shadow.camera.right = 6;
      keyLight.shadow.camera.top = 6;
      keyLight.shadow.camera.bottom = -6;
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 26;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.55);
    rimLight.position.set(-6, 4, -6);
    scene.add(rimLight);

    // Subtle horizontal contact-shadow receiver plane
    if (q.shadows && simId !== "projectile") {
      const shadowPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(18, 18),
        new THREE.ShadowMaterial({ opacity: isDark ? 0.36 : 0.16 })
      );
      shadowPlane.rotation.x = -Math.PI / 2;
      shadowPlane.position.y = -2.45;
      shadowPlane.receiveShadow = true;
      scene.add(shadowPlane);
    }

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Drag to rotate & wheel to zoom (smoothed with damping)
    let isDragging = false;
    let prevX = 0, prevY = 0;
    let rotY = 0.4, rotX = 0.25, camDist = 8.4;
    let targetRotY = 0.4, targetRotX = 0.25, targetCamDist = 8.4;

    const dom = renderer.domElement;
    dom.style.cursor = "grab";
    const onDown = (e) => { isDragging = true; prevX = e.clientX; prevY = e.clientY; dom.style.cursor = "grabbing"; };
    const onMove = (e) => {
      if (!isDragging) return;
      targetRotY += (e.clientX - prevX) * 0.008;
      targetRotX = Math.max(-1.2, Math.min(1.2, targetRotX + (e.clientY - prevY) * 0.008));
      prevX = e.clientX; prevY = e.clientY;
    };
    const onUp = () => { isDragging = false; dom.style.cursor = "grab"; };
    const onWheel = (e) => {
      e.preventDefault();
      targetCamDist = Math.max(4, Math.min(16, targetCamDist + e.deltaY * 0.005));
    };

    dom.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    dom.addEventListener("wheel", onWheel, { passive: false });

    let tickFn = () => {};

    // ==================== 1. VSEPR MOLECULES ====================
    if (simId === "vsepr") {
      const molGroup = new THREE.Group();
      rootGroup.add(molGroup);
      let currentMolKey = null;

      function buildMolecule(molKey) {
        const key = MOLECULES[molKey] ? molKey : "CH4";
        disposeGroupContents(molGroup);
        currentMolKey = key;
        const mol = MOLECULES[key];

        // Glossy ceramic CPK center atom
        const centerMesh = enableShadow(new THREE.Mesh(
          new THREE.SphereGeometry(0.62, q.sphereSegs, q.sphereSegs),
          makeMat({ color: mol.centerColor, roughness: 0.15, metalness: 0.1, clearcoat: 0.9, clearcoatRoughness: 0.08 }, q)
        ), q, true, true);
        molGroup.add(centerMesh);

        const bondMat = makeMat({ color: 0xb0bac9, metalness: 0.45, roughness: 0.22, clearcoat: 0.5 }, q);
        const collarMat = q.richDetails
          ? makeMat({ color: 0x64748b, metalness: 0.72, roughness: 0.2, clearcoat: 0.6 }, q)
          : null;
        const atomMat = makeMat({ color: mol.atomColor, roughness: 0.15, metalness: 0.06, clearcoat: 0.9, clearcoatRoughness: 0.08 }, q);

        const origin = new THREE.Vector3(0, 0, 0);
        mol.atoms.forEach((pos) => {
          const v = new THREE.Vector3(pos[0], pos[1], pos[2]);
          const atom = enableShadow(new THREE.Mesh(
            new THREE.SphereGeometry(0.42, q.sphereSegs, q.sphereSegs),
            atomMat
          ), q, true, true);
          atom.position.copy(v);
          molGroup.add(atom);

          const rod = enableShadow(makeCylinderBetween(origin, v, 0.11, bondMat, q.cylSegs), q, true, true);
          molGroup.add(rod);

          if (collarMat) {
            const dir = v.clone().normalize();
            const c1 = makeCylinderBetween(dir.clone().multiplyScalar(0.55), dir.clone().multiplyScalar(0.70), 0.15, collarMat, q.cylSegs);
            const c2 = makeCylinderBetween(v.clone().sub(dir.clone().multiplyScalar(0.52)), v.clone().sub(dir.clone().multiplyScalar(0.36)), 0.15, collarMat, q.cylSegs);
            molGroup.add(c1, c2);
          }
        });

        // Translucent glossy lone-pair orbital clouds + amber electron pairs
        const lpMat = makeMat({
          color: 0xf59e0b, transparent: true, opacity: 0.30,
          roughness: 0.06, metalness: 0.02, clearcoat: 1.0, clearcoatRoughness: 0.05, depthWrite: false
        }, q);
        const ePairMat = q.richDetails
          ? makeMat({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.7, roughness: 0.15 }, q)
          : null;

        mol.lonePairs.forEach((pos) => {
          const v = new THREE.Vector3(pos[0], pos[1], pos[2]);
          const dir = v.clone().normalize();
          const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.5, q.sphereSegs, q.sphereSegs), lpMat);
          lobe.scale.set(0.84, 1.28, 0.84);
          lobe.position.copy(v);
          lobe.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
          molGroup.add(lobe);

          if (ePairMat) {
            const perp = Math.abs(dir.x) < 0.8 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 0, 1);
            const side = new THREE.Vector3().crossVectors(dir, perp).normalize().multiplyScalar(0.18);
            const e1 = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), ePairMat);
            const e2 = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), ePairMat);
            e1.position.copy(v).add(side);
            e2.position.copy(v).sub(side);
            molGroup.add(e1, e2);
          }
        });

        // Curved bond-angle indicator arc between first two bonds
        if (q.richDetails && mol.atoms.length >= 2) {
          const d1 = new THREE.Vector3(mol.atoms[0][0], mol.atoms[0][1], mol.atoms[0][2]).normalize();
          const d2 = new THREE.Vector3(mol.atoms[1][0], mol.atoms[1][1], mol.atoms[1][2]).normalize();
          const dot = Math.max(-1, Math.min(1, d1.dot(d2)));
          const angle = Math.acos(dot);
          const axis = new THREE.Vector3().crossVectors(d1, d2);
          if (axis.lengthSq() < 1e-4) axis.set(0, 0, 1);
          axis.normalize();
          const arcPts = [];
          const arcR = 1.05;
          for (let i = 0; i <= 24; i++) {
            const a = (i / 24) * angle;
            arcPts.push(d1.clone().applyAxisAngle(axis, a).multiplyScalar(arcR));
          }
          const arcLine = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(arcPts),
            new THREE.LineBasicMaterial({ color: isDark ? 0x2dd4bf : 0x0f766e, transparent: true, opacity: 0.8 })
          );
          molGroup.add(arcLine);
        }

        if (onReadout) {
          onReadout(`الجزيء: <strong>${mol.name}</strong> · الشكل: <strong>${mol.shape}</strong> · الزاوية: <bdi dir="ltr">${mol.angle}</bdi> · التهجين: <bdi dir="ltr">${mol.hybrid}</bdi> · القطبية: <strong>${mol.polar}</strong>`);
        }
      }

      buildMolecule(params.molecule || "CH4");
      activeUpdater = (p) => {
        if (p && p.molecule && p.molecule !== currentMolKey) {
          buildMolecule(p.molecule);
        }
      };
      tickFn = (dt) => {
        if (!isDragging) targetRotY += dt * 0.25;
      };
    }

    // ==================== 2. BOHR ATOM ====================
    else if (simId === "bohr") {
      if (q.richDetails) {
        // Multi-nucleon cluster (protons + neutrons)
        const protonMat = makeMat({ color: 0xdc2626, roughness: 0.18, metalness: 0.15, clearcoat: 0.85 }, q);
        const neutronMat = makeMat({ color: 0x94a3b8, roughness: 0.24, metalness: 0.42, clearcoat: 0.6 }, q);
        const nucleonGeom = new THREE.SphereGeometry(0.19, Math.max(12, q.sphereSegs >> 1), Math.max(12, q.sphereSegs >> 1));
        const offsets = [
          [0.14, 0.1, 0.12], [-0.14, -0.1, 0.12], [0.14, -0.12, -0.12], [-0.14, 0.12, -0.12],
          [0.0, 0.21, -0.02], [0.0, -0.21, 0.04], [0.22, 0.0, -0.02], [-0.22, 0.0, 0.02],
          [0.02, 0.02, 0.22], [-0.02, -0.02, -0.22], [0.12, 0.14, -0.13], [-0.12, -0.13, 0.14]
        ];
        offsets.forEach((off, i) => {
          const m = enableShadow(new THREE.Mesh(nucleonGeom, i % 2 === 0 ? protonMat : neutronMat), q, true, true);
          m.position.set(off[0], off[1], off[2]);
          rootGroup.add(m);
        });
        if (q.useEnvMap) {
          const coreLight = new THREE.PointLight(0xffedd5, 0.9, 6);
          rootGroup.add(coreLight);
        }
      } else {
        const nucleus = new THREE.Mesh(
          new THREE.SphereGeometry(0.42, q.sphereSegs, q.sphereSegs),
          makeMat({ color: 0xdc2626 }, q)
        );
        rootGroup.add(nucleus);
      }

      const radii = [1.2, 2.0, 2.8, 3.6];
      const ringMeshes = radii.map((r) => {
        const mat = makeMat({
          color: 0x64748b, transparent: true, opacity: 0.35,
          metalness: 0.55, roughness: 0.25, clearcoat: 0.6
        }, q);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.028, 12, q.torusSegs), mat);
        ring.rotation.x = Math.PI / 2;
        rootGroup.add(ring);
        return ring;
      });

      const quantumShell = q.richDetails
        ? new THREE.Mesh(
            new THREE.SphereGeometry(1, q.sphereSegs, q.sphereSegs),
            makeMat({ color: 0x14b8a6, transparent: true, opacity: 0.06, roughness: 0.1, depthWrite: false, side: THREE.DoubleSide }, q)
          )
        : null;
      if (quantumShell) rootGroup.add(quantumShell);

      const electron = enableShadow(new THREE.Mesh(
        new THREE.SphereGeometry(0.18, q.sphereSegs, q.sphereSegs),
        makeMat({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.65, roughness: 0.1, clearcoat: 1.0 }, q)
      ), q, true, false);
      rootGroup.add(electron);

      const trailSpheres = [];
      if (q.richDetails) {
        const trailGeom = new THREE.SphereGeometry(0.12, 12, 12);
        for (let i = 0; i < 7; i++) {
          const tMat = new THREE.MeshBasicMaterial({
            color: 0x38bdf8,
            transparent: true,
            opacity: (1 - i / 7) * 0.42,
            depthWrite: false
          });
          const dot = new THREE.Mesh(trailGeom, tMat);
          dot.scale.setScalar(1 - i * 0.1);
          rootGroup.add(dot);
          trailSpheres.push(dot);
        }
      }

      const photonColors = { 1: 0x7c3aed, 2: 0x0f766e, 3: 0xef4444, 4: 0xf59e0b };
      const photon = new THREE.Mesh(
        new THREE.SphereGeometry(0.13, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0x0f766e })
      );
      rootGroup.add(photon);

      let photonWaveLine = null;
      if (q.richDetails) {
        const pwPos = new Float32Array(28 * 3);
        const pwGeom = new THREE.BufferGeometry();
        pwGeom.setAttribute("position", new THREE.BufferAttribute(pwPos, 3));
        photonWaveLine = new THREE.Line(
          pwGeom,
          new THREE.LineBasicMaterial({ color: 0x0f766e, transparent: true, opacity: 0.85 })
        );
        rootGroup.add(photonWaveLine);
      }

      const seriesMap = {
        1: "سلسلة ليمان (أشعة فوق بنفسجية) — عودة إلى n=1",
        2: "سلسلة بالمر (ضوء مرئي) — عودة إلى n=2",
        3: "سلسلة باشن (تحت حمراء) — عودة إلى n=3",
        4: "مستوى مثار n=4 — أعلى طاقة وأكبر نصف قطر"
      };

      let rawLevel = Math.max(1, Math.min(4, Number(params.level) || 3));
      let quantizedLevel = Math.round(rawLevel);
      let currentRadius = 1.2 + (rawLevel - 1) * 0.8;
      let targetRadius = currentRadius;
      let orbitAngle = 0;

      function syncBohr(p) {
        rawLevel = Math.max(1, Math.min(4, Number(p.level) || 3));
        quantizedLevel = Math.round(rawLevel);
        targetRadius = 1.2 + (rawLevel - 1) * 0.8;
        const hex = photonColors[quantizedLevel] || 0x0f766e;
        photon.material.color.setHex(hex);
        if (photonWaveLine) photonWaveLine.material.color.setHex(hex);
        if (onReadout) onReadout(`المستوى الحالي: <bdi dir="ltr">n = ${quantizedLevel}</bdi> · ${seriesMap[quantizedLevel]}`);
      }

      syncBohr(params);
      activeUpdater = syncBohr;

      tickFn = (dt, elapsed) => {
        const k = Math.min(1, dt * 14);
        currentRadius += (targetRadius - currentRadius) * k;
        if (quantumShell) quantumShell.scale.setScalar(currentRadius);

        ringMeshes.forEach((ring, idx) => {
          const isActive = idx + 1 === quantizedLevel;
          ring.material.color.setHex(isActive ? 0x0f766e : 0x64748b);
          const targetOp = isActive ? 0.95 : 0.3;
          ring.material.opacity += (targetOp - ring.material.opacity) * k;
        });

        const speed = 2.6 / Math.sqrt(rawLevel);
        orbitAngle += dt * speed;
        electron.position.set(Math.cos(orbitAngle) * currentRadius, 0, Math.sin(orbitAngle) * currentRadius);

        trailSpheres.forEach((dot, i) => {
          const a = orbitAngle - (i + 1) * 0.12 * (speed / 1.5);
          dot.position.set(Math.cos(a) * currentRadius, 0, Math.sin(a) * currentRadius);
        });

        const pDist = (elapsed * 2.4) % 4.2;
        const freqFactor = 5 - quantizedLevel;
        photon.position.set(currentRadius + pDist, Math.sin(pDist * freqFactor * 2.2) * 0.22, 0);

        if (photonWaveLine) {
          const attr = photonWaveLine.geometry.attributes.position;
          for (let i = 0; i < 28; i++) {
            const back = (i / 27) * 1.15;
            const px = currentRadius + pDist - back;
            const env = Math.sin((i / 27) * Math.PI);
            const py = Math.sin((pDist - back) * freqFactor * 2.2) * 0.22 * env;
            attr.setXYZ(i, px, py, 0);
          }
          attr.needsUpdate = true;
        }
      };
    }

    // ==================== 3. IONIC LATTICE ====================
    else if (simId === "lattice") {
      let strike = Number(params.strike) || 0;
      const naMat = makeMat({ color: 0x3b82f6, metalness: 0.35, roughness: 0.16, clearcoat: 0.9 }, q);
      const clMat = makeMat({ color: 0x10b981, metalness: 0.1, roughness: 0.12, clearcoat: 1.0, transparent: q.usePhysical, opacity: 0.92 }, q);
      const strutMat = q.richDetails ? makeMat({ color: 0xcbd5e1, metalness: 0.7, roughness: 0.22 }, q) : null;
      const crossMat = q.richDetails ? makeMat({ color: 0xcbd5e1, metalness: 0.7, roughness: 0.22, transparent: true, opacity: 0.85 }, q) : null;

      const topLayer = new THREE.Group();
      const botLayer = new THREE.Group();
      const crossStruts = new THREE.Group();
      const repelRings = new THREE.Group();
      rootGroup.add(botLayer, topLayer, crossStruts, repelRings);

      const gap = 1.15;
      const naGeom = new THREE.SphereGeometry(0.30, q.sphereSegs, q.sphereSegs);
      const clGeom = new THREE.SphereGeometry(0.45, q.sphereSegs, q.sphereSegs);

      for (let x = -1; x <= 1; x++) {
        for (let y = -1; y <= 1; y++) {
          for (let z = -1; z <= 1; z++) {
            const isNa = (x + y + z) % 2 === 0;
            const sphere = enableShadow(new THREE.Mesh(isNa ? naGeom : clGeom, isNa ? naMat : clMat), q, true, true);
            sphere.position.set(x * gap, y * gap, z * gap);
            if (x === 1) topLayer.add(sphere);
            else botLayer.add(sphere);

            if (q.richDetails) {
              const p1 = new THREE.Vector3(x * gap, y * gap, z * gap);
              if (x < 1) {
                const p2 = new THREE.Vector3((x + 1) * gap, y * gap, z * gap);
                const rod = makeCylinderBetween(p1, p2, 0.045, x === 0 ? crossMat : strutMat, q.cylSegs);
                if (x === 0) crossStruts.add(rod);
                else botLayer.add(rod);
              }
              if (y < 1) {
                const p2 = new THREE.Vector3(x * gap, (y + 1) * gap, z * gap);
                const rod = makeCylinderBetween(p1, p2, 0.045, strutMat, q.cylSegs);
                if (x === 1) topLayer.add(rod);
                else botLayer.add(rod);
              }
              if (z < 1) {
                const p2 = new THREE.Vector3(x * gap, y * gap, (z + 1) * gap);
                const rod = makeCylinderBetween(p1, p2, 0.045, strutMat, q.cylSegs);
                if (x === 1) topLayer.add(rod);
                else botLayer.add(rod);
              }
            }
          }
        }
      }

      const repelMat = q.richDetails
        ? new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0, side: THREE.DoubleSide })
        : null;
      if (repelMat) {
        const ringGeom = new THREE.RingGeometry(0.18, 0.34, 24);
        for (let y = 0; y <= 1; y++) {
          for (let z = -1; z <= 1; z++) {
            const ring = new THREE.Mesh(ringGeom, repelMat);
            ring.position.set(0.57, y * gap, z * gap);
            ring.rotation.y = Math.PI / 2;
            repelRings.add(ring);
          }
        }
      }

      function syncLattice(p) {
        strike = Number(p.strike) || 0;
        if (onReadout) {
          onReadout(strike
            ? `بعد الطرق: انزلقت الطبقة فتقابلت الأيونات <strong>المتشابهة الشحنة</strong> فتنافرت وتكسرت البلورة.`
            : `الشبكة البلورية (<bdi dir="ltr">NaCl</bdi>): أيونات <bdi dir="ltr">Na⁺</bdi> (أزرق) و <bdi dir="ltr">Cl⁻</bdi> (أخضر) متجاذبة بقوة كهروستاتيكية.`
          );
        }
      }

      syncLattice(params);
      activeUpdater = syncLattice;

      tickFn = (dt) => {
        if (!isDragging) targetRotY += dt * 0.25;
        const k = Math.min(1, dt * 10);
        const targetY = strike ? gap : 0;
        const targetX = strike ? 0.85 : 0;
        topLayer.position.y += (targetY - topLayer.position.y) * k;
        topLayer.position.x += (targetX - topLayer.position.x) * k;
        if (crossMat) {
          crossMat.opacity += ((strike ? 0 : 0.85) - crossMat.opacity) * k;
          crossStruts.visible = crossMat.opacity > 0.04;
        }
        if (repelMat) {
          repelMat.opacity += ((strike ? 0.72 : 0) - repelMat.opacity) * k;
        }
      };
    }

    // ==================== 4. GAS LAWS (PV = nRT) ====================
    else if (simId === "gas") {
      let targetTemp = Number(params.temp) || 300;
      let targetVol = Number(params.volume) || 1.0;
      let currentTemp = targetTemp;
      let currentVol = targetVol;

      const cylR = 1.7;
      const coldColor = new THREE.Color(0x0ea5e9);
      const hotColor = new THREE.Color(0xdc2626);

      // Borosilicate glass cylinder
      const glass = new THREE.Mesh(
        new THREE.CylinderGeometry(cylR, cylR, 4.4, Math.max(24, q.cylSegs * 2), 1, true),
        makeMat({
          color: isDark ? 0xcbd5e1 : 0x94a3b8, transparent: true, opacity: 0.24,
          roughness: 0.05, metalness: 0.08, clearcoat: 1.0, clearcoatRoughness: 0.04,
          side: THREE.DoubleSide, depthWrite: false
        }, q)
      );
      rootGroup.add(glass);

      // Brushed stainless-steel bottom base cap
      const baseCap = enableShadow(new THREE.Mesh(
        new THREE.CylinderGeometry(cylR + 0.08, cylR + 0.14, 0.26, Math.max(24, q.cylSegs * 2)),
        makeMat({ color: 0x64748b, metalness: 0.75, roughness: 0.22, clearcoat: 0.4 }, q)
      ), q, true, true);
      baseCap.position.y = -2.33;
      rootGroup.add(baseCap);

      // Machined piston head + rubber O-ring
      const pistonGroup = new THREE.Group();
      const pistonHead = enableShadow(new THREE.Mesh(
        new THREE.CylinderGeometry(cylR - 0.03, cylR - 0.03, 0.24, Math.max(24, q.cylSegs * 2)),
        makeMat({ color: 0x0f766e, metalness: 0.55, roughness: 0.24, clearcoat: 0.7 }, q)
      ), q, true, true);
      const oRing = new THREE.Mesh(
        new THREE.TorusGeometry(cylR - 0.03, 0.045, 10, q.torusSegs),
        makeMat({ color: 0x1e293b, roughness: 0.85, metalness: 0.05 }, q)
      );
      oRing.rotation.x = Math.PI / 2;
      pistonGroup.add(pistonHead, oRing);

      if (q.richDetails) {
        const chromeMat = makeMat({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.12, clearcoat: 0.8 }, q);
        const rod = enableShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 2.2, q.cylSegs), chromeMat), q, true, false);
        rod.position.y = 1.15;
        pistonGroup.add(rod);

        // Top guide ring
        const topGuide = new THREE.Mesh(
          new THREE.TorusGeometry(cylR + 0.02, 0.06, 12, q.torusSegs),
          makeMat({ color: 0x475569, metalness: 0.78, roughness: 0.24 }, q)
        );
        topGuide.rotation.x = Math.PI / 2;
        topGuide.position.y = 2.2;
        rootGroup.add(topGuide);

        // 5 etched graduation rings along glass wall
        const gradMat = new THREE.MeshBasicMaterial({ color: isDark ? 0xe2e8f0 : 0x334155, transparent: true, opacity: 0.35 });
        for (let i = 1; i <= 5; i++) {
          const gy = -2.2 + (i / 5) * 4.2;
          const gRing = new THREE.Mesh(new THREE.TorusGeometry(cylR + 0.008, 0.01, 6, q.torusSegs), gradMat);
          gRing.rotation.x = Math.PI / 2;
          gRing.position.y = gy;
          rootGroup.add(gRing);
        }
      }

      pistonGroup.position.y = -2.2 + (2.0 + currentVol * 2.2);
      rootGroup.add(pistonGroup);

      // 3D side manometer gauge
      let gaugeFill = null;
      if (q.richDetails) {
        const tube = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.14, 3.0, q.cylSegs),
          makeMat({ color: 0x94a3b8, transparent: true, opacity: 0.28, roughness: 0.05, clearcoat: 1.0, depthWrite: false }, q)
        );
        tube.position.set(2.25, -0.7, 0);
        const tubeBase = makeCylinderBetween(new THREE.Vector3(1.7, -2.0, 0), new THREE.Vector3(2.25, -2.0, 0), 0.06, makeMat({ color: 0x475569, metalness: 0.8, roughness: 0.2 }, q), q.cylSegs);
        gaugeFill = new THREE.Mesh(
          new THREE.CylinderGeometry(0.095, 0.095, 1.0, q.cylSegs),
          makeMat({ color: 0xdc2626, roughness: 0.2, emissive: 0x991b1b, emissiveIntensity: 0.25 }, q)
        );
        gaugeFill.position.set(2.25, -2.1, 0);
        rootGroup.add(tube, tubeBase, gaugeFill);
      }

      const pMat = makeMat({ color: 0x0ea5e9, roughness: 0.18, metalness: 0.1, clearcoat: 0.85 }, q);
      const pGeom = new THREE.SphereGeometry(0.105, Math.max(10, q.sphereSegs >> 1), Math.max(10, q.sphereSegs >> 1));
      const particles = [];
      const initCylH = 2.0 + currentVol * 2.2;
      for (let i = 0; i < q.gasCount; i++) {
        const m = enableShadow(new THREE.Mesh(pGeom, pMat), q, true, false);
        m.position.set(
          (Math.random() - 0.5) * 2.2,
          -2.0 + Math.random() * (initCylH - 0.4),
          (Math.random() - 0.5) * 2.2
        );
        m.userData.dir = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
        rootGroup.add(m);
        particles.push(m);
      }

      function syncGas(p) {
        targetTemp = Number(p.temp) || 300;
        targetVol = Number(p.volume) || 1.0;
        const pressure = ((1 * 0.0821 * targetTemp) / (targetVol * 22.4)).toFixed(2);
        if (onReadout) {
          onReadout(`درجة الحرارة: <bdi dir="ltr">${Math.round(targetTemp)} K</bdi> · الحجم: <bdi dir="ltr">${(targetVol * 22.4).toFixed(1)} L</bdi> · الضغط المحسوب: <bdi dir="ltr">${pressure} atm</bdi>`);
        }
      }

      syncGas(params);
      activeUpdater = syncGas;

      const maxR = cylR - 0.2;
      const maxR2 = maxR * maxR;
      const tmpStep = new THREE.Vector3();

      tickFn = (dt) => {
        const k = Math.min(1, dt * 14);
        currentTemp += (targetTemp - currentTemp) * k;
        currentVol += (targetVol - currentVol) * k;

        const cylH = 2.0 + currentVol * 2.2;
        const pistonY = -2.2 + cylH;
        const topLimit = pistonY - 0.24;
        pistonGroup.position.y = pistonY;

        const tNorm = Math.max(0, Math.min(1, (currentTemp - 150) / 450));
        pMat.color.copy(coldColor).lerp(hotColor, tNorm);

        if (gaugeFill) {
          const liveP = (1 * 0.0821 * currentTemp) / (currentVol * 22.4);
          const gHeight = Math.max(0.15, Math.min(2.8, (liveP / 5.5) * 2.8));
          gaugeFill.scale.y = gHeight;
          gaugeFill.position.y = -2.15 + gHeight * 0.5;
        }

        const speed = Math.sqrt(currentTemp / 300) * 2.7 * dt;
        particles.forEach((p) => {
          const d = p.userData.dir;
          tmpStep.copy(d).multiplyScalar(speed);
          p.position.add(tmpStep);

          if (p.position.y < -2.05) {
            p.position.y = -2.05;
            d.y = Math.abs(d.y);
          } else if (p.position.y > topLimit) {
            p.position.y = topLimit;
            d.y = -Math.abs(d.y);
          }

          const r2 = p.position.x * p.position.x + p.position.z * p.position.z;
          if (r2 > maxR2) {
            const r = Math.sqrt(r2);
            const nx = p.position.x / r;
            const nz = p.position.z / r;
            p.position.x = nx * maxR;
            p.position.z = nz * maxR;
            const dot = d.x * nx + d.z * nz;
            if (dot > 0) {
              d.x -= 2 * dot * nx;
              d.z -= 2 * dot * nz;
            }
          }
        });
      };
    }

    // ==================== 5. 3D EM WAVE ====================
    else if (simId === "emwave") {
      let targetFreq = Number(params.freq) || 2.0;
      let currentFreq = targetFreq;

      const axisMat = makeMat({ color: 0x64748b, metalness: 0.75, roughness: 0.25 }, q);
      const axis = makeCylinderBetween(new THREE.Vector3(-4, 0, 0), new THREE.Vector3(4, 0, 0), 0.03, axisMat, q.cylSegs);
      rootGroup.add(axis);

      const arrowHead = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.34, q.cylSegs), axisMat);
      arrowHead.position.set(4.1, 0, 0);
      arrowHead.rotation.z = -Math.PI / 2;
      rootGroup.add(arrowHead);

      const count = q.waveCount;
      const eNodes = [];
      const bNodes = [];
      const eMat = makeMat({ color: 0x0f766e, roughness: 0.2, clearcoat: 0.8 }, q);
      const bMat = makeMat({ color: 0xd97706, roughness: 0.2, clearcoat: 0.8 }, q);
      const dotGeom = new THREE.SphereGeometry(0.068, Math.max(8, q.sphereSegs >> 2), Math.max(8, q.sphereSegs >> 2));

      for (let i = 0; i < count; i++) {
        const x = -3.8 + (i / (count - 1)) * 7.6;
        const eDot = new THREE.Mesh(dotGeom, eMat);
        eDot.position.set(x, 0, 0);
        const bDot = new THREE.Mesh(dotGeom, bMat);
        bDot.position.set(x, 0, 0);
        rootGroup.add(eDot, bDot);
        eNodes.push(eDot);
        bNodes.push(bDot);
      }

      // Continuous 3D sinusoidal wave curves
      const eLinePos = new Float32Array(count * 3);
      const bLinePos = new Float32Array(count * 3);
      const eLineGeom = new THREE.BufferGeometry();
      const bLineGeom = new THREE.BufferGeometry();
      eLineGeom.setAttribute("position", new THREE.BufferAttribute(eLinePos, 3));
      bLineGeom.setAttribute("position", new THREE.BufferAttribute(bLinePos, 3));
      rootGroup.add(
        new THREE.Line(eLineGeom, new THREE.LineBasicMaterial({ color: 0x14b8a6 })),
        new THREE.Line(bLineGeom, new THREE.LineBasicMaterial({ color: 0xf59e0b }))
      );

      // Perpendicular field vector stems
      let eStems = null;
      let bStems = null;
      if (q.richDetails) {
        const eStemPos = new Float32Array(count * 2 * 3);
        const bStemPos = new Float32Array(count * 2 * 3);
        const eStemGeom = new THREE.BufferGeometry();
        const bStemGeom = new THREE.BufferGeometry();
        eStemGeom.setAttribute("position", new THREE.BufferAttribute(eStemPos, 3));
        bStemGeom.setAttribute("position", new THREE.BufferAttribute(bStemPos, 3));
        eStems = new THREE.LineSegments(eStemGeom, new THREE.LineBasicMaterial({ color: 0x0f766e, transparent: true, opacity: 0.45 }));
        bStems = new THREE.LineSegments(bStemGeom, new THREE.LineBasicMaterial({ color: 0xd97706, transparent: true, opacity: 0.45 }));
        rootGroup.add(eStems, bStems);
      }

      function syncWave(p) {
        targetFreq = Number(p.freq) || 2.0;
        const lambda = (3.0 / targetFreq).toFixed(2);
        if (onReadout) {
          onReadout(`المجال الكهربائي (أخضر) عمودي على المغناطيسي (برتقالي) · التردد: <bdi dir="ltr">${targetFreq.toFixed(2)} × 10⁸ Hz</bdi> · الطول الموجي: <bdi dir="ltr">${lambda} m</bdi>`);
        }
      }

      syncWave(params);
      activeUpdater = syncWave;

      tickFn = (dt, elapsed) => {
        currentFreq += (targetFreq - currentFreq) * Math.min(1, dt * 14);
        const eAttr = eLineGeom.attributes.position;
        const bAttr = bLineGeom.attributes.position;
        const eStemAttr = eStems ? eStems.geometry.attributes.position : null;
        const bStemAttr = bStems ? bStems.geometry.attributes.position : null;

        for (let i = 0; i < count; i++) {
          const x = eNodes[i].position.x;
          const phase = x * currentFreq * 1.15 - elapsed * 3.2;
          const val = Math.sin(phase) * 1.35;
          eNodes[i].position.y = val;
          bNodes[i].position.z = val;
          eAttr.setXYZ(i, x, val, 0);
          bAttr.setXYZ(i, x, 0, val);
          if (eStemAttr && bStemAttr) {
            eStemAttr.setXYZ(i * 2, x, 0, 0);
            eStemAttr.setXYZ(i * 2 + 1, x, val, 0);
            bStemAttr.setXYZ(i * 2, x, 0, 0);
            bStemAttr.setXYZ(i * 2 + 1, x, 0, val);
          }
        }
        eAttr.needsUpdate = true;
        bAttr.needsUpdate = true;
        if (eStemAttr && bStemAttr) {
          eStemAttr.needsUpdate = true;
          bStemAttr.needsUpdate = true;
        }
      };
    }

    // ==================== 6. 3D PROJECTILE MOTION ====================
    else if (simId === "projectile") {
      let targetAngle = Number(params.angle) || 45;
      let targetSpeed = Number(params.speed) || 18;
      let currentAngle = targetAngle;
      let currentSpeed = targetSpeed;

      const g = 9.8;
      const scale = 0.16;

      // Shadow-receiving lab range deck
      const ground = enableShadow(new THREE.Mesh(
        new THREE.PlaneGeometry(11, 4.6),
        makeMat({ color: isDark ? 0x1e293b : 0xdde5ee, roughness: 0.78, metalness: 0.05, side: THREE.DoubleSide }, q)
      ), q, false, true);
      ground.rotation.x = -Math.PI / 2;
      ground.position.y = -1.5;
      rootGroup.add(ground);

      if (q.richDetails) {
        const grid = new THREE.GridHelper(10.6, 20, isDark ? 0x475569 : 0x94a3b8, isDark ? 0x334155 : 0xcbd5e1);
        grid.position.y = -1.49;
        grid.scale.z = 0.42;
        rootGroup.add(grid);
      }

      // Launcher pedestal & pivoting barrel
      let barrelGroup = null;
      let targetRing = null;
      if (q.richDetails) {
        const steelMat = makeMat({ color: 0x475569, metalness: 0.82, roughness: 0.22, clearcoat: 0.5 }, q);
        const pedestal = enableShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 0.28, q.cylSegs), steelMat), q, true, true);
        pedestal.position.set(-3.8, -1.36, 0);
        rootGroup.add(pedestal);

        barrelGroup = new THREE.Group();
        barrelGroup.position.set(-3.8, -1.5, 0);
        const barrel = enableShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 0.85, q.cylSegs), steelMat), q, true, false);
        barrel.rotation.z = -Math.PI / 2;
        barrel.position.x = 0.42;
        barrelGroup.add(barrel);
        rootGroup.add(barrelGroup);

        // Flat bullseye target ring gliding to calculated range
        targetRing = new THREE.Group();
        const outerR = new THREE.Mesh(new THREE.RingGeometry(0.26, 0.38, 32), new THREE.MeshBasicMaterial({ color: 0x0f766e, side: THREE.DoubleSide }));
        const innerR = new THREE.Mesh(new THREE.RingGeometry(0.08, 0.18, 24), new THREE.MeshBasicMaterial({ color: 0xdc2626, side: THREE.DoubleSide }));
        outerR.rotation.x = -Math.PI / 2;
        innerR.rotation.x = -Math.PI / 2;
        targetRing.add(outerR, innerR);
        targetRing.position.set(-3.8, -1.48, 0);
        rootGroup.add(targetRing);
      }

      // Pre-allocated trajectory line (41 vertices)
      const pathPositions = new Float32Array(41 * 3);
      const pathGeom = new THREE.BufferGeometry();
      pathGeom.setAttribute("position", new THREE.BufferAttribute(pathPositions, 3));
      const line = new THREE.Line(pathGeom, new THREE.LineBasicMaterial({ color: 0x0f766e }));
      rootGroup.add(line);

      const ball = enableShadow(new THREE.Mesh(
        new THREE.SphereGeometry(0.22, q.sphereSegs, q.sphereSegs),
        makeMat({ color: 0xdc2626, roughness: 0.16, metalness: 0.25, clearcoat: 0.9 }, q)
      ), q, true, false);
      rootGroup.add(ball);

      const trail = [];
      if (q.richDetails) {
        const tg = new THREE.SphereGeometry(0.14, 14, 14);
        for (let i = 0; i < 5; i++) {
          const tm = new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: (1 - i / 5) * 0.38, depthWrite: false });
          const dot = new THREE.Mesh(tg, tm);
          dot.scale.setScalar(1 - i * 0.14);
          rootGroup.add(dot);
          trail.push(dot);
        }
      }

      function syncProj(p) {
        targetAngle = Number(p.angle) || 45;
        targetSpeed = Number(p.speed) || 18;
        const rad = (targetAngle * Math.PI) / 180;
        const vx = targetSpeed * Math.cos(rad);
        const vy = targetSpeed * Math.sin(rad);
        const tFlight = (2 * vy) / g;
        const range = vx * tFlight;
        const maxH = (vy * vy) / (2 * g);
        if (onReadout) {
          onReadout(`الزاوية: <bdi dir="ltr">${targetAngle}°</bdi> · السرعة: <bdi dir="ltr">${targetSpeed.toFixed(1)} m/s</bdi> · أقصى ارتفاع: <bdi dir="ltr">${maxH.toFixed(1)} m</bdi> · المدى الأفقي: <bdi dir="ltr">${range.toFixed(1)} m</bdi>`);
        }
      }

      syncProj(params);
      activeUpdater = syncProj;

      tickFn = (dt, elapsed) => {
        const k = Math.min(1, dt * 14);
        currentAngle += (targetAngle - currentAngle) * k;
        currentSpeed += (targetSpeed - currentSpeed) * k;

        const rad = (currentAngle * Math.PI) / 180;
        const vx = currentSpeed * Math.cos(rad);
        const vy = currentSpeed * Math.sin(rad);
        const tFlight = (2 * vy) / g;
        const range = vx * tFlight;

        if (barrelGroup) barrelGroup.rotation.z = rad;
        if (targetRing) targetRing.position.x = -3.8 + range * scale;

        const attr = line.geometry.attributes.position;
        for (let i = 0; i <= 40; i++) {
          const ti = (i / 40) * tFlight;
          attr.setXYZ(i, -3.8 + vx * ti * scale, -1.5 + (vy * ti - 0.5 * g * ti * ti) * scale, 0);
        }
        attr.needsUpdate = true;

        const lt = (elapsed * 1.1) % (tFlight + 0.6);
        const ct = Math.min(lt, tFlight);
        ball.position.set(-3.8 + vx * ct * scale, -1.5 + (vy * ct - 0.5 * g * ct * ct) * scale, 0);

        trail.forEach((dot, i) => {
          const pt = Math.max(0, ct - (i + 1) * 0.11);
          dot.position.set(-3.8 + vx * pt * scale, -1.5 + (vy * pt - 0.5 * g * pt * pt) * scale, 0);
          dot.visible = ct > 0.04;
        });
      };
    }

    let animId = null;
    let elapsed = 0;
    const clock = new THREE.Clock();
    function animate() {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      elapsed += dt;
      const damp = Math.min(1, dt * 16);
      rotY += (targetRotY - rotY) * damp;
      rotX += (targetRotX - rotX) * damp;
      camDist += (targetCamDist - camDist) * damp;
      tickFn(dt, elapsed);
      rootGroup.rotation.y = rotY;
      rootGroup.rotation.x = rotX;
      camera.position.set(0, 1.8, camDist);
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    }
    animate();

    activeCleanup = () => {
      if (animId) cancelAnimationFrame(animId);
      dom.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      dom.removeEventListener("wheel", onWheel);
      if (envRT) envRT.dispose();
      renderer.dispose();
    };
  }

  window.SIM3D = { SIMS, mount, updateParams, stopCurrent };
})();
