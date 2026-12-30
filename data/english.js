// اللغة الإنجليزية (Mega Goal 2.1 – Units 1–6 + Reading & Guided Writing)
// مستخلصة نصاً من أوراق المراجعة المحلولة والصور المضافة (بعد إزالة النسخ المكررة غير المحلولة)

(function () {
  "use strict";

  const L = { A: 0, B: 1, C: 2, D: 3 };
  function ltr(text) {
    return '<bdi dir="ltr">' + text + '</bdi>';
  }

  const CHAPTERS = [
    {
      id: 1,
      numberLabel: "Unit 1",
      title: "Connected by Technology",
      worksheets: "MG2.1 – Revision Unit 1",
      summary: "مراجعة الوحدة الأولى (Connected by Technology): الأفعال المساعدة (Do / Be / Have)، المبني للمجهول البسيط، صيغ المقارنة والتفضيل، قاعدة (need to be + V3)، اسم المفعول كصفة، ومفردات التقنية والتواصل.",
      topics: [
        {
          title: "1. Grammar: Auxiliaries (Do / Be / Have) & Passive",
          points: [
            "الأفعال المساعدة الثلاثة هي: " + ltr("do / does / did") + " ويتبعها الفعل المجرد " + ltr("V1") + "، و " + ltr("be (am / is / are / was / were)") + " ويتبعها " + ltr("V-ing") + " في المستمر أو " + ltr("V3") + " في المبني للمجهول، و " + ltr("have / has / had") + " ويتبعها التصريف الثالث " + ltr("V3") + ".",
            "في السؤال بـ " + ltr("Did") + " يعود الفعل إلى صورته المجردة: " + ltr("Did you visit ...?") + " وليس " + ltr("visited") + ".",
            "في المبني للمجهول في المضارع البسيط نستخدم: " + ltr("am / is / are + V3") + " (مثل: " + ltr("Dates are grown in Alhssa") + ").",
            "لإجابة سؤال " + ltr("Yes/No") + " المختصرة المثبتة نكرر نفس الفعل المساعد: " + ltr("Have they ...? Yes, they have.")
          ],
          example: "مثال محلول: " + ltr("She has posted photos on her website. → Has she posted photos on her website?") + " (نقدّم الفعل المساعد " + ltr("Has") + " قبل الفاعل لتحويل الجملة إلى سؤال).",
          laws: [
            { name: "Auxiliary Do / Does / Did", formula: "Do / Does / Did + Subject + V1 (base form)", note: "يتبعه الفعل المجرد دائماً بدون إضافات." },
            { name: "Auxiliary Have / Has / Had", formula: "Have / Has / Had + Subject + V3 (past participle)", note: "يُستخدم مع الأزمنة التامة مثل المضارع التام والماضي التام." },
            { name: "Auxiliary Be (Progressive & Passive)", formula: "be + V-ing (continuous) | be + V3 (passive)", note: "في السؤال المجهول: Was + Object + V3?" }
          ]
        },
        {
          title: "2. Grammar: Comparatives, Superlatives & Needs to be + V3",
          points: [
            "عند المقارنة بين اثنين نضيف " + ltr("-er + than") + " للصفة القصيرة (مع مضاعفة الحرف الساكن الأخير في " + ltr("big → bigger") + " وقلب " + ltr("y → i") + " في " + ltr("easy → easier") + ")، أو نضع " + ltr("more / less + adj + than") + " للصفة الطويلة.",
            "عند التفضيل بين أكثر من اثنين نستخدم " + ltr("the + adj-est") + " للصفة القصيرة، أو " + ltr("the most / the least + adj") + " للصفة الطويلة، والصفة الشاذة " + ltr("good → better → the best") + ".",
            "قاعدة الحاجة إلى الإصلاح أو التعديل: " + ltr("need / needs + to be + V3") + " (مفرد: " + ltr("The TV needs to be fixed") + ").",
            "يُستخدم التصريف الثالث " + ltr("V3") + " كصفة لوصف حالة الشيء المتأثر: " + ltr("the broken phone") + " (الهاتف المكسور)."
          ],
          example: "مثال محلول: " + ltr("I threw away the break phone. → broken") + " لأن الصفة التي تصف الهاتف بأنه مكسور هي التصريف الثالث " + ltr("broken") + ".",
          laws: [
            { name: "Comparative & Superlative", formula: "Short: -er than / the -est | Long: more/most + adj", note: "صفات شاذة: good → better → the best." },
            { name: "Needs to be done (Passive)", formula: "Subject + need(s) + to be + V3", note: "مع المفرد الغائب نستخدم needs ثم to be ثم التصريف الثالث." },
            { name: "Past Participle as Adjective", formula: "the + V3 + noun", note: "مثال: the broken phone (الهاتف المكسور)." }
          ]
        },
        {
          title: "3. Vocabulary: Connected by Technology",
          points: [
            "الاختصارات الشائعة في الرسائل: " + ltr("WU = What's up") + " · " + ltr("LOL = laughing out loud") + " · " + ltr("B4N = bye for now") + ".",
            "التصنيف: كلمات الحاسوب والتقنية (" + ltr("networking, cyber") + ") وكلمات الصحة (" + ltr("asthma, paramedics") + ").",
            "الأمثال الشعبية: " + ltr("Honesty is the best policy") + " · " + ltr("Better late than never") + " · " + ltr("Silence is golden") + ".",
            "المعاني: " + ltr("hold on = wait a moment") + " · " + ltr("how on earth = how is it possible") + " · " + ltr("get it = understand") + " · " + ltr("extraordinary = wonderful") + ".",
            "المتضادات: " + ltr("disbelief ↔ belief/faith") + " · " + ltr("virtual ↔ actual/real") + " · " + ltr("unique ↔ common") + " · " + ltr("double ↔ single") + "."
          ],
          example: "مثال محلول: " + ltr("Ali is a casual and relaxed person. He is laid down (laid-back).") + " (ملاحظة: يرد اللفظ في الكتاب " + ltr("laid-back") + " بينما ورد في مربع كلمات ورقة العمل " + ltr("laid down") + ").",
          laws: [
            { name: "Chat Acronyms", formula: "WU | LOL | B4N", note: "اختصارات تُستخدم للتواصل النصي السريع عبر الإنترنت." },
            { name: "Key Proverbs (Unit 1)", formula: "Honesty → best policy | Better late → than never | Silence → golden", note: "احفظ بداية كل مثل مع تكملته الدقيقة." },
            { name: "Word Categories", formula: "Computer: networking, cyber | Health: asthma, paramedics", note: "التفريق بين مجال التقنية ومجال الرعاية الصحية." }
          ]
        }
      ],
      laws: [
        { name: "Auxiliary Verbs", formula: "do/does/did + V1 | have/has/had + V3 | be + V-ing / V3", note: "تُستخدم لتكوين السؤال والنفي والأزمنة المركبة." },
        { name: "Needs to be done", formula: "S + need(s) + to be + V3", note: "للتعبير عن حاجة الشيء للإصلاح أو التعديل." },
        { name: "Comparative & Superlative", formula: "adj-er than / more adj than | the adj-est / the most adj", note: "good → better → the best." }
      ],
      flashcards: [
        { term: ltr("hold on"), def: ltr("wait a moment") + " (انتظر لحظة)" },
        { term: ltr("how on earth"), def: ltr("how is it possible") + " (كيف يُعقل ذلك)" },
        { term: ltr("get it"), def: ltr("understand") + " (يفهم)" },
        { term: ltr("extraordinary"), def: ltr("wonderful") + " (رائع / غير عادي)" },
        { term: ltr("loner"), def: "شخص يفضل قضاء الوقت بمفرده" },
        { term: ltr("virtual ↔ ?"), def: ltr("actual - real") + " (افتراضي ↔ واقعي / حقيقي)" },
        { term: ltr("unique ↔ ?"), def: ltr("common") + " (فريد ↔ شائع)" },
        { term: ltr("disbelief ↔ ?"), def: ltr("belief - faith") + " (عدم تصديق ↔ إيمان / تصديق)" },
        { term: ltr("double ↔ ?"), def: ltr("single") + " (مزدوج ↔ مفرد)" },
        { term: ltr("LOL / WU / B4N"), def: ltr("laughing out loud / What's up / bye for now") }
      ]
    },
    {
      id: 2,
      numberLabel: "Unit 2",
      title: "Crime Doesn't Pay",
      worksheets: "MG2.1 – Revision Unit 2",
      summary: "مراجعة الوحدة الثانية (Crime Doesn't Pay): المبني للمجهول في الماضي والمضارع التام والمستقبل، الماضي التام والمستمر والبسيط، أسلوب (used to / would)، ومفردات الجريمة والقانون.",
      topics: [
        {
          title: "1. Grammar: The Passive (Past, Present Perfect & Future)",
          points: [
            "في المبني للمجهول في الماضي البسيط نستخدم: " + ltr("was / were + V3") + " (مثال: " + ltr("The car was broken yesterday") + ").",
            "في المبني للمجهول في المضارع التام نستخدم: " + ltr("has / have + been + V3") + " (مثال: " + ltr("The window has been closed") + ").",
            "في المبني للمجهول في المستقبل البسيط نستخدم: " + ltr("will + be + V3") + " (مثال: " + ltr("These books will be published at the weekend") + ").",
            "عند التحويل من معلوم إلى مجهول نبدأ بالمفعول به ثم نضع صيغة " + ltr("be") + " المناسبة للزمن + " + ltr("V3") + " + " + ltr("by + الفاعل") + "."
          ],
          example: "مثال محلول: " + ltr("Sara has done the homework. → The homework has been done by Sara.") + " (المفعول به مفرد فنستخدم " + ltr("has been + V3") + ").",
          laws: [
            { name: "Past Simple Passive", formula: "Object + was / were + V3", note: "يُستخدم مع دلائل الماضي مثل yesterday." },
            { name: "Present Perfect Passive", formula: "Object + has / have + been + V3", note: "مثال: The store has been reopened." },
            { name: "Future Simple Passive", formula: "Object + will + be + V3", note: "لا ننسى كلمة be بعد will قبل التصريف الثالث." }
          ]
        },
        {
          title: "2. Grammar: Past Perfect, Past Progressive, Past Simple & Used to / Would",
          points: [
            "الماضي التام (" + ltr("had + V3") + ") يُعبّر عن الحدث الذي وقع أولاً قبل حدث ماضٍ آخر (مثل: " + ltr("After I had studied, I watched TV") + ").",
            "الماضي التام المستمر (" + ltr("had been + V-ing") + ") يركز على استمرار الحدث الأول لفترة قبل نتيجة في الماضي: " + ltr("He was tired because he had been running for 2 hours") + ".",
            "الماضي المستمر مع الماضي البسيط: الحدث الأطول يكون " + ltr("was / were + V-ing") + " والحدث القاطع يكون ماضياً بسيطاً " + ltr("V2") + " مع " + ltr("when") + ".",
            "بعد " + ltr("used to") + " و " + ltr("would") + " و " + ltr("did ... use to") + " يأتي الفعل مجرداً " + ltr("V1") + " (نحذف حرف " + ltr("d") + " بعد " + ltr("did") + ")."
          ],
          example: "مثال محلول: " + ltr("She cried. She lost her bag. → She cried because she had lost her bag.") + " (فقدان الحقيبة حدث أولاً فوضعناه في الماضي التام).",
          laws: [
            { name: "Past Perfect & Progressive", formula: "had + V3 | had been + V-ing", note: "يُستخدم للحدث الأسبق في الماضي أو المستمر قبل حدث آخر." },
            { name: "Past Continuous + when + Past Simple", formula: "was / were + V-ing, when + V2", note: "مثال: I was watching TV when the phone rang." },
            { name: "Used to / Would (Past Habits)", formula: "used to + V1 | Did + S + use to + V1 | would + V1", note: "نستخدم would للعادات والأفعال المتكررة في الماضي." }
          ]
        },
        {
          title: "3. Vocabulary: Crime Doesn't Pay",
          points: [
            "كلمات إكمال الفراغات: " + ltr("pavement") + " (رصيف) · " + ltr("suspect") + " (مشتبه به) · " + ltr("display") + " (واجهة عرض) · " + ltr("sentenced") + " (حُكم عليه).",
            "المعاني: " + ltr("nabbed = stolen") + " · " + ltr("decline = to refuse") + " · " + ltr("misdemeanor = a minor crime") + " · " + ltr("inmate = a prisoner") + ".",
            "المتضادات: " + ltr("unauthorized ↔ authorized") + " · " + ltr("victim ↔ criminal") + " · " + ltr("suspect ↔ innocent") + " · " + ltr("grim ↔ glad - pleased") + ".",
            "مصطلحات الصور: " + ltr("robber") + " (لص مسلح) · " + ltr("display") + " (عرض مجوهرات) · " + ltr("swarm") + " (سرب نحل) · " + ltr("inmate") + " (سجين) · " + ltr("pickpocket") + " (نشّال)."
          ],
          example: "مثال محلول: في المتضادات، عكس " + ltr("grim") + " (حزين / كئيب) هو " + ltr("glad - pleased") + "، وعكس " + ltr("suspect") + " (مشتبه به) هو " + ltr("innocent") + " (بريء).",
          laws: [
            { name: "Crime Nouns & Meanings", formula: "misdemeanor = minor crime | inmate = prisoner | nabbed = stolen", note: "مفردات أساسية في سياق الجريمة والقضاء." },
            { name: "Key Antonyms (Unit 2)", formula: "victim ↔ criminal | suspect ↔ innocent | grim ↔ glad", note: "تنبيه: تم تصحيح الترتيب في جدول المتضادات حسب المعنى اللغوي الدقيق." }
          ]
        }
      ],
      laws: [
        { name: "Passive Voice", formula: "was/were + V3 | has/have been + V3 | will be + V3", note: "لا تنس التصريف الثالث V3 في جميع أزمنة المبني للمجهول." },
        { name: "Past Perfect", formula: "had + V3 / had been + V-ing", note: "يصف الحدث الأسبق زمنياً في الماضي." },
        { name: "Used to / Would", formula: "S + used to / would + V1", note: "في السؤال: Did + S + use to + V1?" }
      ],
      flashcards: [
        { term: ltr("nabbed"), def: ltr("stolen") + " (سُرق / أُلقي القبض عليه)" },
        { term: ltr("decline"), def: ltr("to refuse") + " (يرفض)" },
        { term: ltr("misdemeanor"), def: ltr("a minor crime") + " (جنحة / جريمة بسيطة)" },
        { term: ltr("inmate"), def: ltr("a prisoner") + " (سجين)" },
        { term: ltr("unauthorized ↔ ?"), def: ltr("authorized") + " (غير مصرّح به ↔ مصرّح به)" },
        { term: ltr("victim ↔ ?"), def: ltr("criminal") + " (ضحية ↔ مجرم)" },
        { term: ltr("suspect ↔ ?"), def: ltr("innocent") + " (مشتبه به ↔ بريء)" },
        { term: ltr("grim ↔ ?"), def: ltr("glad - pleased") + " (كئيب / حزين ↔ سعيد / مسرور)" },
        { term: ltr("pavement"), def: "الرصيف أو الممشى المبلّط" },
        { term: ltr("pickpocket"), def: "نشّال يسرق المحافظ من الجيوب" }
      ]
    },
    {
      id: 3,
      numberLabel: "Unit 3",
      title: "Far and Away",
      worksheets: "MG2.1 – Revision Unit 3",
      summary: "مراجعة الوحدة الثالثة (Far and Away): ظروف الدرجة وظروف الجملة (Frankly, enough, extremely)، صيغ المستقبل (be going to / will / Present Progressive)، أسئلة المعلومات، ومفردات السفر والسياحة البيئية.",
      topics: [
        {
          title: "1. Grammar: Adverbs of Degree & Sentence Adverbs",
          points: [
            "ظروف الجملة مثل " + ltr("Frankly, Actually, Clearly, Officially") + " تأتي في بداية الجملة متبوعة بفاصلة للتعبير عن رأي أو موقف المتحدث.",
            "الظرف " + ltr("enough") + " يأتي بعد الصفة مباشرة: " + ltr("hot enough") + "، بينما ظروف التشديد مثل " + ltr("very, extremely, so") + " تأتي قبل الصفة: " + ltr("an extremely funny photo") + ".",
            "قبل صفات المقارنة مثل " + ltr("shorter than") + " نستخدم ظروف درجة خاصة مثل " + ltr("much, a lot, far") + " لتوضيح مقدار الفرق."
          ],
          example: "مثال محلول: " + ltr("That is such a funny photo. → That is an extremely funny photo.") + " (نستخدم " + ltr("an") + " قبل الكلمة المبدوءة بصوت علة " + ltr("extremely") + ").",
          laws: [
            { name: "Sentence Adverbs", formula: "Frankly / Actually / Clearly, + sentence", note: "تُفصل بفاصلة عن بقية الجملة." },
            { name: "Position of enough vs. extremely", formula: "adjective + enough | extremely + adjective", note: "مثال: hot enough / extremely dangerous." },
            { name: "Modifiers with Comparatives", formula: "much / a lot / far + comparative", note: "مثال: much shorter than I like." }
          ]
        },
        {
          title: "2. Grammar: Future (Be Going To, Will & Present Progressive)",
          points: [
            "نستخدم " + ltr("am / is / are + going to + V1") + " للخطط والنوايا المستقبلية المؤكدة (مثل: " + ltr("I am going to visit my uncle next Friday") + ").",
            "نستخدم " + ltr("will + V1") + " للقرارات السريعة، التوقعات مع " + ltr("I think / maybe") + "، أو التطمينات الفورية (مثل: " + ltr("Maybe I will buy a drink") + ").",
            "نستخدم المضارع المستمر " + ltr("am / is / are + V-ing") + " للأحداث الجارية الآن (" + ltr("at the moment") + ") أو الترتيبات المسبقة القريبة (" + ltr("I am meeting my friends tonight") + ").",
            "أدوات الاستفهام: " + ltr("When") + " للزمان، " + ltr("Who") + " للعاقل، " + ltr("Where") + " للمكان، و " + ltr("How") + " للطريقة أو وسيلة المواصلات."
          ],
          example: "مثال محلول: " + ltr("She is meeting her sisters at the airport. → Who is she meeting at the airport?") + " (نسأل بـ " + ltr("Who") + " عن الأشخاص).",
          laws: [
            { name: "Future: Be Going To (Plans)", formula: "Subject + am / is / are + going to + V1", note: "للخطط المسبقة والنوايا الواضحة." },
            { name: "Future: Will (Decisions & Maybe)", formula: "Subject + will + V1 (base form)", note: "مع maybe / I think / التوقعات والقرارات الفورية." },
            { name: "Present Progressive (Now & Arrangements)", formula: "Subject + am / is / are + V-ing", note: "مع at the moment أو tonight و these days." }
          ]
        },
        {
          title: "3. Vocabulary: Far and Away",
          points: [
            "كلمات إكمال الفراغات الجغرافية والمناخية: " + ltr("coastal") + " (ساحلي) · " + ltr("humid") + " (رطب) · " + ltr("tropical") + " (استوائي) · " + ltr("fertile") + " (خصب).",
            "المعاني: " + ltr("unique = one of kind - unusual") + " · " + ltr("alternative = another option or choice") + " · " + ltr("cozy = warm & comforting") + " · " + ltr("frankly = truthfully") + ".",
            "المتضادات: " + ltr("undisturbed ↔ disturbed") + " · " + ltr("tasteful ↔ tasteless") + " · " + ltr("widespread ↔ limited") + " · " + ltr("commercial ↔ non-commercial") + ".",
            "مصطلحات الصور: " + ltr("conservation") + " (المحافظة على البيئة) · " + ltr("igloo") + " (كوخ ثلجي) · " + ltr("toiletries") + " (مستلزمات النظافة) · " + ltr("deforestation") + " (إزالة الغابات) · " + ltr("tweezers") + " (ملقط)."
          ],
          example: "مثال محلول: " + ltr("Jazan, in southwestern Saudi Arabia, is a coastal city on the Red Sea.") + " (لأنها تقع على ساحل البحر الأحمر).",
          laws: [
            { name: "Geography & Climate Terms", formula: "coastal (on the sea) | humid (hot & moist) | tropical (warm fruits)", note: "وصف المدن الساحلية والمناخ في المملكة." },
            { name: "Negative Prefixes & Suffixes", formula: "un- (undisturbed) | non- (non-commercial) | -less (tasteless)", note: "تكوين المتضادات بإضافة البادئات واللواحق." }
          ]
        }
      ],
      laws: [
        { name: "Adverbs of Degree", formula: "adj + enough | extremely + adj | Frankly, ...", note: "التمييز بين موقع enough وموقع ظروف التشديد." },
        { name: "Future Forms", formula: "be going to + V1 | will + V1 | am/is/are + V-ing", note: "maybe و I think تأتي مع will، والخطط مع going to." },
        { name: "WH-Question Words", formula: "Who (person) | Where (place) | When (time) | How (way)", note: "تُختار الأداة حسب الإجابة المطلوبة." }
      ],
      flashcards: [
        { term: ltr("unique"), def: ltr("one of kind - unusual") + " (فريد من نوعه)" },
        { term: ltr("alternative"), def: ltr("another option or choice") + " (بديل / خيار آخر)" },
        { term: ltr("cozy"), def: ltr("warm & comforting") + " (دافئ ومريح)" },
        { term: ltr("frankly"), def: ltr("truthfully") + " (بصراحة)" },
        { term: ltr("undisturbed ↔ ?"), def: ltr("disturbed") + " (هادئ / غير مزعج ↔ مضطرب / مزعج)" },
        { term: ltr("tasteful ↔ ?"), def: ltr("tasteless") + " (ذو ذوق رفيع ↔ بلا ذوق)" },
        { term: ltr("widespread ↔ ?"), def: ltr("limited") + " (واسع الانتشار ↔ محدود)" },
        { term: ltr("commercial ↔ ?"), def: ltr("non-commercial") + " (تجاري ↔ غير تجاري)" },
        { term: ltr("coastal / humid"), def: "ساحلي / رطب" },
        { term: ltr("conservation"), def: "المحافظة على البيئة والموارد الطبيعية" }
      ]
    },
    {
      id: 4,
      numberLabel: "Unit 4",
      title: "TV Around the World",
      worksheets: "MG2.1 – Revision Unit 4",
      summary: "مراجعة الوحدة الرابعة (TV Around the World): المفعول المباشر وغير المباشر مع (to / for)، أدوات التعريف والتنكير (a / an / the)، جمل الوصل وضمائر الوصل (who / which / that / whom)، ومفردات التلفاز والبث.",
      topics: [
        {
          title: "1. Grammar: Direct & Indirect Objects (To / For) & Articles",
          points: [
            "أفعال نقل أو توجيه الشيء لشخص مثل " + ltr("give, send, write") + " تأخذ حرف الجر " + ltr("to") + " قبل الشخص، بينما أفعال الشراء أو المساعدة لصالح شخص مثل " + ltr("buy, carry, make") + " تأخذ " + ltr("for") + ".",
            "يمكن إعادة صياغة الجملة بحذف " + ltr("to / for") + " ووضع المفعول به العاقل قبل غير العاقل: " + ltr("buy a car for me = buy me a car") + ".",
            "أداة النكرة " + ltr("an") + " قبل الصوت المتحرك (" + ltr("an apple, an umbrella, an hour") + ") و " + ltr("a") + " قبل الصوت الساكن (" + ltr("a shirt, a star") + ").",
            "أداة التعريف " + ltr("the") + " تُستخدم مع البحار والأشياء الفريدة (" + ltr("the Red Sea, the sun") + ") وعند ذكر الاسم للمرة الثانية."
          ],
          example: "مثال محلول: " + ltr("I sent Ali the TV schedule. → I sent the TV schedule to Ali.") + " (الفعل " + ltr("send") + " يأخذ حرف الجر " + ltr("to") + ").",
          laws: [
            { name: "Direct & Indirect Objects", formula: "V + thing + to/for + person  =  V + person + thing", note: "send / give / write → to | buy / carry → for." },
            { name: "Indefinite Articles (a / an)", formula: "a + consonant sound | an + vowel sound", note: "حرف h صامت في hour لذلك نقول an hour." },
            { name: "Definite Article (the)", formula: "the + unique nouns / seas / 2nd mention", note: "مثال: the Red Sea, the sun, a shirt ... The shirt." }
          ]
        },
        {
          title: "2. Grammar: Adjective Clauses & Relative Pronouns",
          points: [
            "نستخدم " + ltr("who") + " للعاقل كفاعل (أو مفعول)، و " + ltr("whom") + " للعاقل كمفعول به بعده فاعل وفعل، و " + ltr("which / that") + " لغير العاقل (الأشياء والأفلام).",
            "يمكن دمج جملتين باستخدام ضمير الوصل بدلاً من الضمير المكرر: " + ltr("I like friends. They are honest. → I like friends who are honest."),
            "يجوز حذف ضمير الوصل إذا كان يعود على مفعول به وتبعه فاعل + فعل: " + ltr("I saw the girl (who) you told me about.")
          ],
          example: "مثال محلول: " + ltr("The movie who I saw last night was boring. → which (or that)") + " لأن " + ltr("movie") + " غير عاقل.",
          laws: [
            { name: "Relative Pronouns", formula: "who (person) | whom (person object) | which / that (thing)", note: "اختر الضمير بناءً على الاسم الذي يسبقه مباشرة." },
            { name: "Omitting Object Relative Pronoun", formula: "Noun + [who/which/that] + Subject + Verb", note: "يُحذف الضمير فقط إذا جاء بعده فاعل + فعل." }
          ]
        },
        {
          title: "3. Vocabulary: TV Around the World",
          points: [
            "كلمات إكمال الفراغات: " + ltr("broadcast") + " (يبث) · " + ltr("version") + " (نسخة) · " + ltr("plot") + " (حبكة / يخطط سراً).",
            "المعاني: " + ltr("puzzling = confusing") + " · " + ltr("bugs = annoys") + " · " + ltr("distinct = clearly different") + " · " + ltr("transmit = send out") + ".",
            "المتضادات: " + ltr("disturbing ↔ calming") + " · " + ltr("factual ↔ fictional - imagined") + " · " + ltr("mysterious ↔ clear - obvious") + " · " + ltr("innovative ↔ uncreative") + ".",
            "مصطلحات الصور: " + ltr("TV show") + " (برنامج تلفزيوني) · " + ltr("cameraman") + " (مصور) · " + ltr("presenter") + " (مقدم برامج) · " + ltr("advertisement") + " (إعلان تجاري) · " + ltr("chief / chef") + " (طاهٍ — كُتبت في الورقة " + ltr("chief") + ")."
          ],
          example: "مثال محلول: " + ltr("To plan something secretly is plot.") + " (الفعل " + ltr("plot") + " يعني التخطيط السري).",
          laws: [
            { name: "TV & Media Meanings", formula: "transmit = send out | puzzling = confusing | bugs = annoys", note: "مفردات وصف البرامج والإعلام التلفزيوني." },
            { name: "Key Antonyms (Unit 4)", formula: "factual ↔ fictional | mysterious ↔ clear | innovative ↔ uncreative", note: "ضبط المتضادات الشائعة في مراجعة الوحدة الرابعة." }
          ]
        }
      ],
      laws: [
        { name: "To / For Objects", formula: "give/send/write + O + to + person | buy/carry + O + for + person", note: "عند تقديم الشخص على الشيء نحذف حرف الجر." },
        { name: "Articles", formula: "a (consonant) | an (vowel sound) | the (unique / 2nd mention)", note: "أمثلة: an umbrella, an hour, the Red Sea, the sun." },
        { name: "Relative Pronouns", formula: "who / whom (people) | which / that (things)", note: "يمكن حذف ضمير الوصل إذا كان مفعولاً به." }
      ],
      flashcards: [
        { term: ltr("puzzling"), def: ltr("confusing") + " (محير / مربك)" },
        { term: ltr("bugs"), def: ltr("annoys") + " (يزعج)" },
        { term: ltr("distinct"), def: ltr("clearly different") + " (متميز / مختلف بوضوح)" },
        { term: ltr("transmit"), def: ltr("send out") + " (يرسل / يبث)" },
        { term: ltr("disturbing ↔ ?"), def: ltr("calming") + " (مقلق / مزعج ↔ مهدئ)" },
        { term: ltr("factual ↔ ?"), def: ltr("fictional - imagined") + " (واقعي ↔ خيالي)" },
        { term: ltr("mysterious ↔ ?"), def: ltr("clear - obvious") + " (غامض ↔ واضح)" },
        { term: ltr("innovative ↔ ?"), def: ltr("uncreative") + " (مبتكر ↔ غير مبدع)" },
        { term: ltr("broadcast"), def: "يبث برنامجاً تلفزيونياً أو إذاعياً" },
        { term: ltr("version"), def: "نسخة محلية أو معدّلة من عمل أو برنامج" }
      ]
    },
    {
      id: 5,
      numberLabel: "Unit 5",
      title: "Working 9 to 5",
      worksheets: "MG2.1 – Revision Unit 5",
      summary: "مراجعة الوحدة الخامسة (Working 9 to 5): صيغة الشرط (Subjunctive)، تركيب (want + object + to + V1)، الأسئلة الذيلية (Tag Questions)، أفعال الإلزام والمنع (must / have to / need to / mustn't)، ومفردات المهن وإشارات المرور.",
      topics: [
        {
          title: "1. Grammar: The Subjunctive & Want / Ask + Object + To-Infinitive",
          points: [
            "بعد أفعال وتعبيرات الاقتراح والضرورة مثل " + ltr("suggest, recommend, insist, it is important, it is imperative") + " متبوعة بـ " + ltr("that") + " نستخدم الفعل المجرد دائماً " + ltr("V1") + " (أو " + ltr("be") + ") مهما كان الفاعل.",
            "للنفي في صيغة " + ltr("Subjunctive") + " نضع " + ltr("not") + " فقط قبل الفعل المجرد بدون " + ltr("don't / doesn't") + ": " + ltr("suggests that I not write") + ".",
            "بعد " + ltr("want / ask / tell + object") + " نستخدم المصدر المسبوق بـ " + ltr("to") + ": " + ltr("I want you to find a new job.")
          ],
          example: "مثال محلول: " + ltr("It is recommended that we are on time. → be") + " لأن صيغة " + ltr("Subjunctive") + " من فعل الكون هي " + ltr("be") + " لجميع الضمائر.",
          laws: [
            { name: "The Subjunctive (Affirmative)", formula: "suggest / imperative / important + that + S + V1 / be", note: "لا نضيف -s للفعل مع he / she / it ولا نصرف be." },
            { name: "The Subjunctive (Negative)", formula: "suggest / recommend + that + S + not + V1", note: "نحذف don't ونستخدم not مباشرة قبل الفعل المجرد." },
            { name: "Want + Object + Infinitive", formula: "want + object + to + V1", note: "مثال: I want you to find a new job." }
          ]
        },
        {
          title: "2. Grammar: Tag Questions, Obligation & Requests",
          points: [
            "الأسئلة الذيلية (Tag Questions): الجملة المثبتة يتبعها سؤال ذيلي منفي، والجملة المنفية يتبعها سؤال ذيلي مثبت مع استخدام نفس الفعل المساعد أو " + ltr("do / does") + " للمضارع البسيط.",
            "أفعال الإلزام والمنع: نستخدم " + ltr("must / have to") + " للإلزام والوجوب، و " + ltr("mustn't") + " للمنع والتحريم، وبعد " + ltr("don't") + " نستخدم " + ltr("need to / have to") + " لعدم الضرورة.",
            "لتقديم طلب مهذب باستخدام " + ltr("can") + ": " + ltr("Can I have a short break?")
          ],
          example: "مثال محلول: " + ltr("He listens carefully, doesn't he?") + " (الجملة مثبتة في المضارع البسيط مع " + ltr("He") + " فالسؤال الذيلي " + ltr("doesn't he") + ").",
          laws: [
            { name: "Tag Questions", formula: "Positive, negative tag? | Negative, positive tag?", note: "أمثلة: She is ..., isn't she? / They don't play, do they?" },
            { name: "Obligation & Prohibition", formula: "must / have to (ضرورة) | mustn't (منع) | don't need to (عدم ضرورة)", note: "بعد don't نضع need to وليس needn't أو must." },
            { name: "Polite Requests with Can", formula: "Can I / Can you + V1 ...?", note: "مثال: Can I have a short break?" }
          ]
        },
        {
          title: "3. Vocabulary: Working 9 to 5",
          points: [
            "كلمات إكمال الفراغات: " + ltr("cooperate") + " (يتعاون) · " + ltr("respectful") + " (محترم) · " + ltr("appreciated") + " (مُقدَّر) · " + ltr("income") + " (دخل مالي).",
            "المعاني: " + ltr("appreciate = to be grateful for") + " · " + ltr("income = money received or earned") + " · " + ltr("cooperate = to work together well") + " · " + ltr("analyze = to study closely") + ".",
            "المتضادات: " + ltr("identical ↔ different") + " · " + ltr("respectful ↔ disrespectful") + " · " + ltr("methodical ↔ disorganized") + " · " + ltr("captive ↔ free") + ".",
            "مصطلحات الصور (المهن وإشارات المرور): " + ltr("engineer") + " (مهندس) · " + ltr("no parking") + " (ممنوع الوقوف) · " + ltr("zoologist") + " (عالم حيوان) · " + ltr("no passing") + " (ممنوع التجاوز) · " + ltr("dentist") + " (طبيب أسنان)."
          ],
          example: "مثال محلول: " + ltr("I cooperate well with others when I'm in a group.") + " لأن " + ltr("cooperate") + " تعني العمل الجماعي والتعاون.",
          laws: [
            { name: "Workplace Meanings", formula: "income = money earned | analyze = study closely | appreciate = be grateful", note: "مفردات البيئة المهنية والوظائف." },
            { name: "Jobs vs. Traffic Signs", formula: "Jobs: surgeon, nurse, engineer, zoologist | Signs: no parking, no passing, no entry", note: "تمييز فئات الكلمة الشاذة في الاختبار." }
          ]
        }
      ],
      laws: [
        { name: "Subjunctive", formula: "suggest / insist / important + that + S + (not) V1", note: "الفعل يبقى مجرداً دائماً (أو be)." },
        { name: "Tag Questions", formula: "Affirmative → negative tag | Negative → affirmative tag", note: "نستخدم نفس الفعل المساعد أو do / does." },
        { name: "Modals of Obligation", formula: "must / have to | mustn't | don't need to", note: "mustn't تفيد المنع التام مثل التدخين في المستشفى." }
      ],
      flashcards: [
        { term: ltr("appreciate"), def: ltr("to be grateful for") + " (يقدّر / يشعر بالامتنان)" },
        { term: ltr("income"), def: ltr("money received or earned") + " (الدخل المالي)" },
        { term: ltr("cooperate"), def: ltr("to work together well") + " (يتعاون)" },
        { term: ltr("analyze"), def: ltr("to study closely") + " (يحلل / يدرس عن قرب)" },
        { term: ltr("identical ↔ ?"), def: ltr("different") + " (متطابق ↔ مختلف)" },
        { term: ltr("respectful ↔ ?"), def: ltr("disrespectful") + " (محترم ↔ غير محترم)" },
        { term: ltr("methodical ↔ ?"), def: ltr("disorganized") + " (منظم / منهجي ↔ غير منظم)" },
        { term: ltr("captive ↔ ?"), def: ltr("free") + " (أسير / مقيد ↔ حر)" },
        { term: ltr("no parking / no passing"), def: "ممنوع الوقوف / ممنوع التجاوز" },
        { term: ltr("zoologist"), def: "عالم حيوان" }
      ]
    },
    {
      id: 6,
      numberLabel: "Unit 6",
      title: "Going Green",
      worksheets: "MG2.1 – Revision Unit 6",
      summary: "مراجعة الوحدة السادسة (Going Green): صيغ (Gerunds & Infinitives) و (would rather)، المضارع البسيط والمستمر، الجمل الشرطية (Zero & First Conditional)، والمفردات والصور البيئية.",
      topics: [
        {
          title: "1. Grammar: Gerunds (-ing), Infinitives (to + V1) & Would Rather",
          points: [
            "أفعال يتبعها " + ltr("Gerund (V-ing)") + ": مثل " + ltr("enjoy, advise, consider") + " (مثال: " + ltr("They enjoy listening to music") + ").",
            "أفعال يتبعها " + ltr("Infinitive (to + V1)") + ": مثل " + ltr("need, prefer, remember / forget") + " للأعمال المطلوبة مستقبلاً: " + ltr("remember to bring / don't forget to pick up") + ".",
            "بعد " + ltr("would rather ('d rather)") + " نستخدم الفعل المجرد " + ltr("Base form (V1)") + " بدون " + ltr("to") + " أو " + ltr("-ing") + "."
          ],
          example: "مثال محلول: " + ltr("I considered move to Jeddah. → moving") + " لأن الفعل " + ltr("consider") + " يتبعه " + ltr("V-ing") + " مع حذف حرف " + ltr("e") + " الصامت.",
          laws: [
            { name: "Gerund Verbs", formula: "enjoy / advise / consider + V-ing", note: "يأتي الفعل مضافاً إليه -ing كاسم مصدر." },
            { name: "Infinitive Verbs", formula: "need / prefer / remember / don't forget + to + V1", note: "مع remember / forget للتذكير بفعل شيء مطلوب." },
            { name: "Would rather", formula: "Subject + would rather ('d rather) + V1", note: "مثال: I would rather watch the movie at home." }
          ]
        },
        {
          title: "2. Grammar: Present Simple, Present Continuous & Conditionals",
          points: [
            "المضارع البسيط للمواعيد الثابتة والعادات (" + ltr("every day, at 9:00 a.m.") + "): نضيف " + ltr("-s / -es") + " مع " + ltr("he, she, it") + "، والنفي بـ " + ltr("don't / doesn't + V1") + "، والسؤال بـ " + ltr("Do / Does") + ".",
            "المضارع المستمر للأحداث الجارية الآن (" + ltr("now") + "): " + ltr("am / is / are + V-ing") + ".",
            "الشرطية الصفرية (حقائق علمية): " + ltr("If + Present Simple → Present Simple") + ".",
            "الشرطية الأولى (محتمل مستقبلاً): " + ltr("If + Present Simple → will / may + V1") + "."
          ],
          example: "مثال محلول: " + ltr("You will pass the exam if you study hard. → If you study hard, you will pass the exam.") + " (نضع فاصلة عند البدء بـ " + ltr("If") + ").",
          laws: [
            { name: "Zero Conditional (حقائق علمية)", formula: "If + Present Simple, Present Simple", note: "مثال: If you heat water, it boils." },
            { name: "First Conditional (احتمال مستقبلي)", formula: "If + Present Simple, will / may + V1", note: "مثال: If it rains tomorrow, we will stay at home." },
            { name: "Present Simple vs. Continuous", formula: "V / V-s (habits, schedules) | am/is/are + V-ing (now)", note: "النفي في المضارع البسيط: don't / doesn't + V1." }
          ]
        },
        {
          title: "3. Vocabulary: Going Green",
          points: [
            "كلمات إكمال الفراغات: " + ltr("source") + " (مصدر) · " + ltr("organic") + " (عضوي) · " + ltr("air conditioner") + " (مكيف الهواء).",
            "المعاني: " + ltr("harsh = severe - difficult") + " · " + ltr("enormous = extremely large") + " · " + ltr("relying on = depending on") + " · " + ltr("bold = strong & courageous") + ".",
            "المتضادات: " + ltr("harmful ↔ harmless") + " · " + ltr("glossy ↔ matt") + " · " + ltr("organic ↔ unnatural") + " · " + ltr("reusable ↔ useless") + ".",
            "مصطلحات الصور البيئية: " + ltr("flooding") + " (فيضان) · " + ltr("deforestation") + " (إزالة الغابات) · " + ltr("pollution") + " (تلوث) · " + ltr("recycle") + " (إعادة تدوير) · " + ltr("grid") + " (شبكة الكهرباء)."
          ],
          example: "مثال محلول: " + ltr("Organic food is produced entirely without chemicals.") + " لأن الغذاء العضوي يُنتج دون مواد كيميائية.",
          laws: [
            { name: "Environmental Terms", formula: "flooding | deforestation | pollution | recycle | grid", note: "المصطلحات الأساسية الموضحة بالصور في الوحدة السادسة." },
            { name: "Key Antonyms (Unit 6)", formula: "harmful ↔ harmless | glossy ↔ matt | organic ↔ unnatural | reusable ↔ useless", note: "مراجعة المتضادات البيئية بدقة." }
          ]
        }
      ],
      laws: [
        { name: "Zero Conditional", formula: "If + Present Simple, Present Simple", note: "مثال: If you heat water, it boils." },
        { name: "First Conditional", formula: "If + Present Simple, will / may + V1", note: "مثال: If it rains tomorrow, we will stay at home." },
        { name: "Gerund / Infinitive / Would rather", formula: "enjoy + V-ing | need + to V1 | would rather + V1", note: "انتبه لنوع الفعل قبل الفراغ." }
      ],
      flashcards: [
        { term: ltr("harsh"), def: ltr("severe - difficult") + " (قاسٍ / صعب)" },
        { term: ltr("enormous"), def: ltr("extremely large") + " (ضخم جداً)" },
        { term: ltr("relying on"), def: ltr("depending on") + " (يعتمد على)" },
        { term: ltr("bold"), def: ltr("strong & courageous") + " (جريء وشجاع)" },
        { term: ltr("harmful ↔ ?"), def: ltr("harmless") + " (ضار ↔ غير ضار)" },
        { term: ltr("glossy ↔ ?"), def: ltr("matt") + " (لامع ↔ مطفي)" },
        { term: ltr("organic ↔ ?"), def: ltr("unnatural") + " (عضوي ↔ غير طبيعي)" },
        { term: ltr("reusable ↔ ?"), def: ltr("useless") + " (قابل لإعادة الاستخدام ↔ عديم الفائدة)" },
        { term: ltr("deforestation / flooding"), def: "إزالة الغابات / فيضان" },
        { term: ltr("grid"), def: "شبكة توزيع الكهرباء" }
      ]
    },
    {
      id: 7,
      numberLabel: "Reading & Writing",
      title: "Guided Writing & Reading Passages",
      worksheets: "U1, U2 & General Passages",
      summary: "قطع التعبير الموجّه والقراءة المستخلصة من الصور: (U1: Socializing on the internet)، و(U2: A famous Crime)، ومقارنة التعلم الحضوري والتعلم عن بُعد.",
      topics: [
        {
          title: "1. U1 Writing: Socializing on the Internet",
          points: [
            "سؤال التعبير الموجّه: " + ltr("Write about ( Socializing on the internet ) using the notes below : Guided words: helps / around / friends / easily / talk / share / shy / fun / touch"),
            "الفقرة النموذجية (U1: The internet): " + ltr("\"The internet helps people talk to others around the world. It helps them make friends easily. They can talk, share photos, and play games online. It also helps shy people feel good when talking to others. The internet makes it easy and fun to stay in touch.\""),
            "الكلمات المفتاحية: " + ltr("stay in touch") + " (البقاء على تواصل) · " + ltr("make friends easily") + " (تكوين صداقات بسهولة) · " + ltr("shy people") + " (الأشخاص الخجولون)."
          ],
          example: "الترجمة المختصرة: يساعد الإنترنت الناس على التحدث مع الآخرين حول العالم، ويساعدهم على تكوين صداقات بسهولة. يمكنهم التحدث ومشاركة الصور ولعب الألعاب عبر الإنترنت، كما يساعد الأشخاص الخجولين على الشعور بالراحة عند التحدث مع الآخرين. يجعل الإنترنت البقاء على تواصل أمراً سهلاً وممتعاً.",
          laws: [
            { name: "Guided Writing Checklist", formula: "Topic Sentence + Supporting Details + Concluding Idea", note: "وظّف جميع الكلمات المساعدة في جمل بسيطة واضحة ومترابطة." },
            { name: "Key Collocations (U1)", formula: "make friends | share photos | play games | stay in touch", note: "تراكيب لفظية متكررة في تعبير الوحدة الأولى." }
          ]
        },
        {
          title: "2. U2 Writing: A Famous Crime",
          points: [
            "الفقرة النموذجية (U2: A famous Crime): " + ltr("\"A famous crime in Saudi Arabia was a big money-theft case. A group of people tried to steal a large amount of cash. The police worked fast to find them. They caught the people who did it. The case became well known because it was solved quickly.\""),
            "تستخدم الفقرة الزمن الماضي البسيط لسرد الأحداث: " + ltr("was, tried, worked, caught, became") + "، وصيغة المبني للمجهول في الماضي البسيط في الختام: " + ltr("was solved") + ".",
            "السبب والنتيجة: " + ltr("became well known because it was solved quickly") + " (أصبحت القضية مشهورة لأنها حُلّت بسرعة)."
          ],
          example: "الترجمة المختصرة: كانت هناك جريمة مشهورة في المملكة العربية السعودية تمثلت في قضية سرقة أموال كبيرة. حاولت مجموعة من الأشخاص سرقة مبلغ كبير من النقود. عملت الشرطة بسرعة للعثور عليهم وألقت القبض على المتورطين. أصبحت القضية معروفة لأنها حُلّت بسرعة.",
          laws: [
            { name: "Past Narrative Verbs", formula: "was / tried / worked / caught / became", note: "استخدام الماضي البسيط لرواية قصة أو حدث سابق." },
            { name: "Cause + Passive Ending", formula: "became well known + because + it was solved quickly", note: "was solved فعل مبني للمجهول في الماضي البسيط." }
          ]
        },
        {
          title: "3. Reading & Writing: Face-to-Face vs. Online Learning",
          points: [
            "النص الأصلي: " + ltr("\"Face to face learning helps students learn directly in class with teachers and friends. It makes focusing easier. However, online learning offers time flexibility and comfort at home. Students can study anytime. In conclusion, both education types are useful and important for different needs.\""),
            "الفكرة الرئيسة: المقارنة بين مزايا التعلم الحضوري (التفاعل المباشر وسهولة التركيز) ومزايا التعلم الإلكتروني (مرونة الوقت والراحة في المنزل)، والنتيجة أن كلا النوعين مفيد ومهم لاحتياجات مختلفة.",
            "أدوات الربط: " + ltr("However") + " للتناقض والمقابلة، و " + ltr("In conclusion") + " لتلخيص الفكرة وختم الفقرة."
          ],
          example: "الترجمة المختصرة: يساعد التعلم الحضوري الطلاب على التعلم مباشرة في الفصل مع المعلمين والأصدقاء ويجعل التركيز أسهل. ومع ذلك، يوفر التعلم عبر الإنترنت مرونة في الوقت وراحة في المنزل ويمكن للطلاب الدراسة في أي وقت. في الختام، كلا نوعي التعليم مفيد ومهم لاحتياجات مختلفة.",
          laws: [
            { name: "Comparison Paragraph Structure", formula: "Topic Idea + Contrast (However) + Conclusion (In conclusion)", note: "عرض النوع الأول ثم أداة التناقض للنوع الثاني ثم الخاتمة." },
            { name: "Contrast Connector", formula: "However, + clause", note: "يُتبع بفاصلة لبيان التباين بين فكرتين." }
          ]
        }
      ],
      laws: [
        { name: "Paragraph Structure", formula: "Topic Idea + Supporting Details / Contrast + Conclusion", note: "حافظ على وضوح الجمل وترابطها الزمني والموضوعي." },
        { name: "Linking Words", formula: "However (contrast) | because (reason) | In conclusion (summary)", note: "أدوات ربط أساسية في القراءة والكتابة." }
      ],
      flashcards: [
        { term: ltr("stay in touch"), def: "يبقى على تواصل" },
        { term: ltr("shy people"), def: "الأشخاص الخجولون" },
        { term: ltr("money-theft case"), def: "قضية سرقة أموال" },
        { term: ltr("cash"), def: "نقود سائلة (مبلغ نقدي)" },
        { term: ltr("was solved"), def: "حُلّت (صيغة مبني للمجهول في الماضي البسيط)" },
        { term: ltr("However"), def: "أداة ربط تفيد التناقض والمقابلة (" + ltr("contrast") + ")" },
        { term: ltr("In conclusion"), def: "عبارة تُستخدم لإنهاء الفقرة وتلخيص الفكرة" },
        { term: ltr("flexibility"), def: "المرونة — " + ltr("time flexibility") },
        { term: ltr("comfort"), def: "الراحة — " + ltr("comfort at home") },
        { term: ltr("directly"), def: "بشكل مباشر" }
      ]
    }
  ];

  const Q = [];
  function add(o) {
    o.id = Q.length + 1;
    Q.push(o);
  }
  function mcq(chapter, lesson, worksheet, instruction, q, opts, ans, exp) {
    add({
      chapter,
      ws: chapter,
      lesson,
      worksheet,
      type: "mcq",
      instruction,
      question: q,
      options: opts.map((opt) => (opt.includes("<bdi") ? opt : ltr(opt))),
      correct: typeof ans === "number" ? ans : L[ans],
      explanation: exp
    });
  }
  function tf(chapter, lesson, worksheet, q, isTrue, exp) {
    add({
      chapter,
      ws: chapter,
      lesson,
      worksheet,
      type: "tf",
      instruction: "Decide whether the statement is True or False based on the passage:",
      question: ltr(q),
      options: ["True", "False"],
      correct: isTrue ? 0 : 1,
      explanation: exp
    });
  }
  function match(chapter, lesson, worksheet, instruction, defs, rows) {
    rows.forEach((r) => {
      add({
        chapter,
        ws: chapter,
        lesson,
        worksheet,
        type: "match",
        instruction,
        question: ltr(r[0]),
        options: defs.map((d) => ltr(d)),
        correct: L[r[1]],
        explanation: ltr(r[0] + " → " + defs[L[r[1]]]) + " (" + r[2] + ")"
      });
    });
  }

  // ==================== Chapter 1: Unit 1 — Connected by Technology (52) ====================
  const U1_L1 = "1. Grammar: Auxiliaries (Do / Be / Have) & Passive";
  const U1_L2 = "2. Grammar: Comparatives, Superlatives & Needs to be + V3";
  const U1_L3 = "3. Vocabulary: Connected by Technology";
  const U1_WS_G = "Revision Unit 1 · Grammar";
  const U1_WS_V = "Revision Unit 1 · Vocabulary";

  mcq(1, U1_L1, U1_WS_G, "Choose the correct form in brackets:", ltr("1- ( _____ ) she like chocolate?"), ["Do", "Does", "Have", "Has"], "B", "السؤال في المضارع البسيط مع الفعل المجرد " + ltr("like") + " والفاعل المفرد " + ltr("she") + " يحتاج الفعل المساعد " + ltr("Does") + ".");
  mcq(1, U1_L1, U1_WS_G, "Choose the correct form in brackets:", ltr("2- They ( _____ ) play football yesterday."), ["don't", "doesn't", "didn't", "haven't"], "C", "وجود كلمة " + ltr("yesterday") + " يدل على الماضي البسيط، والنفي مع الفعل المجرد " + ltr("play") + " هو " + ltr("didn't") + ".");
  mcq(1, U1_L1, U1_WS_G, "Choose the correct form in brackets:", ltr("3- ( _____ ) he done the homework?"), ["Has", "Have", "Had", "Having"], "A", "التصريف الثالث " + ltr("done") + " مع الفاعل المفرد " + ltr("he") + " في سؤال المضارع التام يأخذ " + ltr("Has") + ".");
  mcq(1, U1_L1, U1_WS_G, "Choose the correct form in brackets:", ltr("4- She hasn't ( _____ ) her room yet."), ["clean", "cleans", "cleaned", "cleaning"], "C", "بعد " + ltr("hasn't") + " في المضارع التام نستخدم التصريف الثالث " + ltr("V3") + " ← " + ltr("cleaned") + ".");
  mcq(1, U1_L1, U1_WS_G, "Choose the correct form in brackets:", ltr("5- We had ( _____ ) a movie before they came."), ["see", "saw", "seen", "seeing"], "C", "بعد " + ltr("had") + " في الماضي التام نستخدم التصريف الثالث " + ltr("V3") + " ← " + ltr("seen") + ".");
  mcq(1, U1_L1, U1_WS_G, "Choose the correct form in brackets:", ltr("6- ( _____ ) they playing with a ball?"), ["Was", "Were", "Do", "Does"], "B", "مع " + ltr("they") + " وصيغة " + ltr("playing (-ing)") + " في الماضي المستمر نستخدم " + ltr("Were") + ".");
  mcq(1, U1_L1, U1_WS_G, "Choose the correct form in brackets:", ltr("7- He was ( _____ ) his lessons."), ["study", "studies", "studied", "studying"], "D", "بعد " + ltr("was") + " في الماضي المستمر المبني للمعلوم نستخدم " + ltr("V-ing") + " ← " + ltr("studying") + ".");
  mcq(1, U1_L1, U1_WS_G, "Choose the correct form in brackets:", ltr("8- Dates ( _____ ) grown in Alhssa."), ["am", "is", "are", "was"], "C", "الجملة مبنية للمجهول في المضارع البسيط (حقيقة عامة) و " + ltr("Dates") + " جمع، فنستخدم " + ltr("are") + ".");
  mcq(1, U1_L1, U1_WS_G, "Correct the errors in the following sentences:", ltr("1- Did you <u>visited</u> your friend last night."), ["visit", "visits", "visiting", "to visit"], "A", "بعد الفعل المساعد " + ltr("Did") + " يعود الفعل إلى صورته المجردة " + ltr("V1") + " ← " + ltr("visit") + ".");
  mcq(1, U1_L1, U1_WS_G, "Correct the errors in the following sentences:", ltr("4- I <u>hasn't</u> done my homework yet."), ["haven't", "don't", "didn't", "amn't"], "A", "الضمير " + ltr("I") + " يأخذ " + ltr("haven't") + " في المضارع التام وليس " + ltr("hasn't") + ".");
  mcq(1, U1_L1, U1_WS_G, "Complete the following:", ltr("1- What _____ you do last night? (suitable auxiliary verb)"), ["did", "do", "does", "have"], "A", "عبارة " + ltr("last night") + " تدل على الماضي البسيط، والفعل المساعد المناسب للسؤال هو " + ltr("did") + ".");
  mcq(1, U1_L1, U1_WS_G, "Do as shown between brackets:", ltr("1- closed / the / Was / account / ? (Reorder to make a question)"), ["Was the account closed?", "The account was closed?", "Was closed the account?", "Closed was the account?"], "A", "ترتيب السؤال المبني للمجهول في الماضي هو: " + ltr("Was + الفاعل (the account) + V3 (closed)?"));
  mcq(1, U1_L1, U1_WS_G, "Do as shown between brackets:", ltr("2- I do not check my email when I am on vacation. (Identify the auxiliary verb)"), ["do", "check", "email", "vacation"], "A", "الفعل " + ltr("do") + " هو الفعل المساعد المستخدم لتكوين النفي " + ltr("do not") + "، بينما " + ltr("check") + " فعل رئيسي.");
  mcq(1, U1_L1, U1_WS_G, "Do as shown between brackets:", ltr("3- She has posted photos on her website. (Write yes-no question)"), ["Has she posted photos on her website?", "Does she posted photos on her website?", "She has posted photos on her website?", "Have she posted photos on her website?"], "A", "لعمل سؤال " + ltr("Yes/No") + " نقدم الفعل المساعد " + ltr("Has") + " قبل الفاعل " + ltr("she") + ".");
  mcq(1, U1_L1, U1_WS_G, "Do as shown between brackets:", ltr("4- Have they been studying abroad? (Give positive short answer)"), ["Yes, they have.", "Yes, they do.", "Yes, they are.", "Yes, they had."], "A", "في الإجابة المختصرة المثبتة نستخدم نفس الفعل المساعد الذي بدأ به السؤال ← " + ltr("Yes, they have."));

  mcq(1, U1_L2, U1_WS_G, "Choose the correct form in brackets:", ltr("9- Saudi Arabia is ( _____ ) than Bahrain."), ["big", "bigger", "biggest", "biger"], "B", "المقارنة بين دولتين مع " + ltr("than") + " تحتاج " + ltr("-er") + "، وفي " + ltr("big") + " نضاعف الحرف الأخير ← " + ltr("bigger") + ".");
  mcq(1, U1_L2, U1_WS_G, "Choose the correct form in brackets:", ltr("10- Gold is ( _____ ) expensive than silver."), ["more", "most", "less", "least"], "A", "الصفة " + ltr("expensive") + " طويلة والذهب أغلى من الفضة، فنستخدم " + ltr("more ... than") + ".");
  mcq(1, U1_L2, U1_WS_G, "Choose the correct form in brackets:", ltr("11- Apple products are the ( _____ ) popular."), ["more", "most", "fewer", "less"], "B", "وجود " + ltr("the") + " قبل الصفة الطويلة " + ltr("popular") + " يدل على التفضيل ← " + ltr("the most") + ".");
  mcq(1, U1_L2, U1_WS_G, "Choose the correct form in brackets:", ltr("12- The TV needs to be ( _____ )."), ["fix", "fixes", "fixed", "fixing"], "C", "قاعدة الحاجة إلى الإصلاح هي " + ltr("needs to be + V3") + " ← " + ltr("fixed") + ".");
  mcq(1, U1_L2, U1_WS_G, "Correct the errors in the following sentences:", ltr("2- The room <u>need</u> to be decorated."), ["needs", "needing", "needed", "to need"], "A", "الفاعل " + ltr("The room") + " مفرد غائب، فنضيف " + ltr("-s") + " للفعل في المضارع البسيط ← " + ltr("needs") + ".");
  mcq(1, U1_L2, U1_WS_G, "Correct the errors in the following sentences:", ltr("3- English is <u>easy</u> than Arabic."), ["easier", "easiest", "more easy", "easyer"], "A", "مع " + ltr("than") + " نقلب " + ltr("y") + " إلى " + ltr("i") + " ونضيف " + ltr("-er") + " ← " + ltr("easier") + ".");
  mcq(1, U1_L2, U1_WS_G, "Correct the errors in the following sentences:", ltr("5- He is <u>good</u> student in the class."), ["the best", "better", "the goodest", "more good"], "A", "التفضيل في الفصل بأكمله من الصفة الشاذة " + ltr("good") + " هو " + ltr("the best") + ".");
  mcq(1, U1_L2, U1_WS_G, "Correct the errors in the following sentences:", ltr("6- I threw away the <u>break</u> phone."), ["broken", "broke", "breaking", "breaks"], "A", "نستخدم التصريف الثالث " + ltr("V3") + " كصفة لوصف الهاتف المكسور ← " + ltr("broken") + ".");
  mcq(1, U1_L2, U1_WS_G, "Complete the following:", ltr("2- PEPSI is _____ (popular) drink in the world. (superlative form)"), ["the most popular", "more popular", "the popularest", "popular than"], "A", "صيغة التفضيل للصفة الطويلة " + ltr("popular") + " هي " + ltr("the most popular") + ".");

  mcq(1, U1_L3, U1_WS_V, "Circle the odd word:", ltr("1- Cell phone – Internet – pen – fax machine"), ["Cell phone", "Internet", "pen", "fax machine"], "C", "جميعها وسائل تقنية واتصالات إلكترونية ما عدا " + ltr("pen") + " (قلم).");
  mcq(1, U1_L3, U1_WS_V, "Circle the odd word:", ltr("2- asthma – cyber – virtual – online"), ["asthma", "cyber", "virtual", "online"], "A", "جميعها مصطلحات مرتبطة بالإنترنت والتقنية ما عدا " + ltr("asthma") + " (الربو) وهو مرض صحي.");
  const U1_FILL = ["laid down", "loner", "honest", "download"];
  mcq(1, U1_L3, U1_WS_V, "Fill in the spaces with suitable word:", ltr("1- I'm going to _____ a game from the game store."), U1_FILL, "D", "الفعل " + ltr("download") + " يعني تحميل / تنزيل ملف أو لعبة من المتجر.");
  mcq(1, U1_L3, U1_WS_V, "Fill in the spaces with suitable word:", ltr("2- Ali is a casual and relaxed person. He is _____."), U1_FILL, "A", "المعنى هو شخص هادئ ومسترخٍ (في الكتاب: " + ltr("laid-back") + "، بينما ورد في مربع كلمات ورقة العمل " + ltr("laid down") + ").");
  mcq(1, U1_L3, U1_WS_V, "Fill in the spaces with suitable word:", ltr("3- Khaled likes to spend time by himself. He is _____."), U1_FILL, "B", "كلمة " + ltr("loner") + " تطلق على الشخص الذي يفضل البقاء وحيداً.");
  mcq(1, U1_L3, U1_WS_V, "Write the abbreviation:", ltr("1- What's up"), ["WU", "WP", "WT", "UP"], "A", "اختصار عبارة " + ltr("What's up") + " في الرسائل هو " + ltr("WU") + ".");
  mcq(1, U1_L3, U1_WS_V, "Write the abbreviation:", ltr("2- laughing out loud"), ["LOL", "LUL", "LOT", "LLO"], "A", "اختصار " + ltr("laughing out loud") + " هو " + ltr("LOL") + ".");
  mcq(1, U1_L3, U1_WS_V, "Write the abbreviation:", ltr("3- buy for now (bye for now)"), ["B4N", "BF4", "B2N", "BYN"], "A", "اختصار " + ltr("bye for now") + " هو " + ltr("B4N") + " (حيث الرقم 4 يمثل صوت " + ltr("for") + ").");
  mcq(1, U1_L3, U1_WS_V, "Classify the item into the correct category:", ltr("asthma"), ["Computer", "Health"], "B", ltr("asthma") + " تعني مرض الربو، لذا تُصنّف ضمن " + ltr("Health") + ".");
  mcq(1, U1_L3, U1_WS_V, "Classify the item into the correct category:", ltr("networking"), ["Computer", "Health"], "A", ltr("networking") + " تعني الشبكات، لذا تُصنّف ضمن " + ltr("Computer") + ".");
  mcq(1, U1_L3, U1_WS_V, "Classify the item into the correct category:", ltr("paramedics"), ["Computer", "Health"], "B", ltr("paramedics") + " تعني المسعفين، لذا تُصنّف ضمن " + ltr("Health") + ".");
  mcq(1, U1_L3, U1_WS_V, "Classify the item into the correct category:", ltr("cyber"), ["Computer", "Health"], "A", ltr("cyber") + " تعني السيبراني / الإلكتروني، لذا تُصنّف ضمن " + ltr("Computer") + ".");
  match(1, U1_L3, U1_WS_V, "Match the words with the meanings:",
    ["understand", "wonderful", "wait a moment", "how is it possible"],
    [
      ["hold on", "C", "انتظر لحظة"],
      ["how on earth", "D", "كيف يُعقل ذلك"],
      ["get it", "A", "يفهم"],
      ["extraordinary", "B", "رائع / غير عادي"]
    ]);
  match(1, U1_L3, U1_WS_V, "Match to make proverbs:",
    ["than never.", "is golden", "is the best policy"],
    [
      ["Honesty", "C", "الصدق أفضل سياسة"],
      ["Better late", "A", "أن تأتي متأخراً خير من ألا تأتي أبداً"],
      ["silence", "B", "السكوت من ذهب"]
    ]);
  match(1, U1_L3, U1_WS_V, "Match the words with the opposites:",
    ["single", "common", "Actual - real", "Belief - faith"],
    [
      ["disbelief", "D", "عدم تصديق ↔ إيمان / تصديق"],
      ["virtual", "C", "افتراضي ↔ حقيقي / واقعي"],
      ["unique", "B", "فريد ↔ شائع"],
      ["double", "A", "مزدوج ↔ مفرد"]
    ]);
  mcq(1, U1_L3, U1_WS_V, "Underline the correct word for each picture:", ltr("[Picture: two checkmarks] (paramedic – double)"), ["paramedic", "double"], "B", "علامتا الصح المزدوجتان تدلان على كلمة " + ltr("double") + " (مزدوج).");
  mcq(1, U1_L3, U1_WS_V, "Underline the correct word for each picture:", ltr("[Picture: downward arrow into a tray] (download – upload)"), ["download", "upload"], "A", "السهم المتجه لأسفل نحو الجهاز يدل على التحميل " + ltr("download") + ".");
  mcq(1, U1_L3, U1_WS_V, "Underline the correct word for each picture:", ltr("[Picture: boy thinking with question marks ? ? ?] (dispatch – wonder)"), ["dispatch", "wonder"], "B", "الطفل الحائر وحوله علامات استفهام يدل على التساؤل والتعجب " + ltr("wonder") + ".");
  mcq(1, U1_L3, U1_WS_V, "Underline the correct word for each picture:", ltr("[Picture: person using a medical inhaler] (covid19 – asthma)"), ["covid19", "asthma"], "B", "استخدام بخاخ التنفس الطبي يدل على مرض الربو " + ltr("asthma") + ".");
  mcq(1, U1_L3, U1_WS_V, "Underline the correct word for each picture:", ltr("[Picture: speech bubble saying \"LOL\"] (acronyms – text)"), ["acronyms", "text"], "A", "الرمز " + ltr("LOL") + " هو مثال على الاختصارات " + ltr("acronyms") + ".");

  // ==================== Chapter 2: Unit 2 — Crime Doesn't Pay (40) ====================
  const U2_L1 = "1. Grammar: The Passive (Past, Present Perfect & Future)";
  const U2_L2 = "2. Grammar: Past Perfect, Past Progressive, Past Simple & Used to / Would";
  const U2_L3 = "3. Vocabulary: Crime Doesn't Pay";
  const U2_WS_G = "Revision Unit 2 · Grammar";
  const U2_WS_V = "Revision Unit 2 · Vocabulary";

  mcq(2, U2_L1, U2_WS_G, "Choose the correct form in brackets:", ltr("1- The car was ( _____ ) yesterday."), ["break", "broke", "broken", "breaking"], "C", "المبني للمجهول في الماضي البسيط يتكون من " + ltr("was / were + V3") + " ← " + ltr("broken") + ".");
  mcq(2, U2_L1, U2_WS_G, "Choose the correct form in brackets:", ltr("2- The window has been ( _____ )."), ["close", "closed", "closing", "been closed"], "B", "المبني للمجهول في المضارع التام هو " + ltr("has been + V3") + " ← " + ltr("closed") + ".");
  mcq(2, U2_L1, U2_WS_G, "Choose the correct form in brackets:", ltr("3- These books will ( _____ ) at the weekend."), ["publish", "published", "be published", "been published"], "C", "المبني للمجهول في المستقبل البسيط يتكون من " + ltr("will + be + V3") + " ← " + ltr("be published") + ".");
  mcq(2, U2_L1, U2_WS_G, "Correct the errors in the following sentences:", ltr("1- The lesson will <u>explain</u> by the teacher."), ["be explained", "explained", "been explained", "explaining"], "A", "وجود " + ltr("by the teacher") + " يدل على المبني للمجهول بعد " + ltr("will") + " ← " + ltr("be explained") + ".");
  mcq(2, U2_L1, U2_WS_G, "Complete the following:", ltr("2- The car (stole) _____. (passive form)"), ["was stolen", "were stolen", "is steal", "stole"], "A", "المفعول به " + ltr("The car") + " مفرد في الماضي المبني للمجهول ← " + ltr("was stolen") + ".");
  mcq(2, U2_L1, U2_WS_G, "Do as shown between brackets:", ltr("1- Sara has done the homework. (Change into passive)"), ["The homework has been done by Sara.", "The homework have been done by Sara.", "The homework was done by Sara.", "The homework is been done by Sara."], "A", "المضارع التام المجهول مع المفعول المفرد " + ltr("The homework") + " هو " + ltr("has been done by Sara") + ".");
  mcq(2, U2_L1, U2_WS_G, "Do as shown between brackets:", ltr("2- been / The store / reopened / has / . (Unscramble)"), ["The store has been reopened.", "The store been has reopened.", "Has the store been reopened.", "Reopened has been the store."], "A", "ترتيب الجملة الخبرية في المضارع التام المجهول: الفاعل + " + ltr("has been + V3") + ".");

  mcq(2, U2_L2, U2_WS_G, "Choose the correct form in brackets:", ltr("4- When she arrived, the bus had already ( _____ )."), ["leave", "leaves", "left", "leaving"], "C", "بعد " + ltr("had already") + " في الماضي التام يأتي التصريف الثالث " + ltr("V3") + " ← " + ltr("left") + ".");
  mcq(2, U2_L2, U2_WS_G, "Choose the correct form in brackets:", ltr("5- He had been ( _____ ) in Makkah for 5 years when he moved to Jeddah."), ["live", "lives", "lived", "living"], "D", "الماضي التام المستمر يتكون من " + ltr("had been + V-ing") + " ← " + ltr("living") + ".");
  mcq(2, U2_L2, U2_WS_G, "Choose the correct form in brackets:", ltr("6- He ( _____ ) to the cinema yesterday."), ["go", "went", "gone", "going"], "B", "كلمة " + ltr("yesterday") + " تدل على الماضي البسيط، والتصريف الثاني من " + ltr("go") + " هو " + ltr("went") + ".");
  mcq(2, U2_L2, U2_WS_G, "Choose the correct form in brackets:", ltr("7- I was ( _____ ) TV when the phone rang."), ["watch", "watched", "watching", "watches"], "C", "الحدث المستمر قبل مقاطعة " + ltr("when the phone rang") + " يأخذ " + ltr("was + V-ing") + " ← " + ltr("watching") + ".");
  mcq(2, U2_L2, U2_WS_G, "Choose the correct form in brackets:", ltr("8- It was raining hard when we ( _____ ) the house."), ["leave", "leaves", "leaving", "left"], "D", "الحدث القاطع بعد " + ltr("when") + " مع الماضي المستمر يكون في الماضي البسيط " + ltr("V2") + " ← " + ltr("left") + ".");
  mcq(2, U2_L2, U2_WS_G, "Choose the correct form in brackets:", ltr("9- I used to ( _____ ) late when I was a student."), ["get up", "gets up", "getting up", "got up"], "A", "بعد " + ltr("used to") + " يأتي الفعل مجرداً " + ltr("V1") + " ← " + ltr("get up") + ".");
  mcq(2, U2_L2, U2_WS_G, "Choose the correct form in brackets:", ltr("10- My brother and I would ( _____ ) to the park when we were children."), ["go", "goes", "going", "went"], "A", "بعد " + ltr("would") + " للعادات الماضية يأتي الفعل مجرداً " + ltr("V1") + " ← " + ltr("go") + ".");
  mcq(2, U2_L2, U2_WS_G, "Choose the correct form in brackets:", ltr("11- Where did they ( _____ ) last week?"), ["play", "plays", "played", "playing"], "A", "في سؤال الماضي البسيط مع " + ltr("did") + " يعود الفعل مجرداً " + ltr("V1") + " ← " + ltr("play") + ".");
  mcq(2, U2_L2, U2_WS_G, "Correct the errors in the following sentences:", ltr("2- He was tired because he <u>run</u> for 2 hours."), ["had been running", "runs", "is running", "will run"], "A", "الاستمرار لمدة ساعتين قبل الشعور بالتعب في الماضي يحتاج الماضي التام المستمر " + ltr("had been running") + ".");
  mcq(2, U2_L2, U2_WS_G, "Correct the errors in the following sentences:", ltr("3- After I <u>study</u>, I watched TV."), ["had studied", "am studying", "will study", "studies"], "A", "بعد " + ltr("After") + " نضع الحدث الأسبق في الماضي التام " + ltr("had studied") + ".");
  mcq(2, U2_L2, U2_WS_G, "Correct the errors in the following sentences:", ltr("4- They <u>be</u> here last night."), ["were", "was", "are", "is"], "A", "الفاعل " + ltr("They") + " جمع مع " + ltr("last night") + "، فتصريف " + ltr("be") + " المناسب هو " + ltr("were") + ".");
  mcq(2, U2_L2, U2_WS_G, "Correct the errors in the following sentences:", ltr("5- Did you <u>used to</u> sleep well at night?"), ["use to", "using to", "uses to", "are used to"], "A", "بعد " + ltr("Did") + " نحذف حرف " + ltr("d") + " فتصبح " + ltr("use to") + ".");
  mcq(2, U2_L2, U2_WS_G, "Complete the following:", ltr("1- He (finish) _____ his work. Then, he (go) _____ to bed. (past simple)"), ["finished ... went", "finish ... go", "finished ... gone", "finishes ... went"], "A", "في الماضي البسيط نستخدم التصريف الثاني للفعلين: " + ltr("finished") + " ثم " + ltr("went") + ".");
  mcq(2, U2_L2, U2_WS_G, "Do as shown between brackets:", ltr("3- She cried. She lost her bag. (Combine using past perfect with because)"), ["She cried because she had lost her bag.", "She had cried because she lost her bag.", "She cried because she loses her bag.", "She cried because she has lost her bag."], "A", "فقدان الحقيبة حدث أولاً وهو السبب، لذلك نضعه في الماضي التام بعد " + ltr("because") + ".");
  mcq(2, U2_L2, U2_WS_G, "Do as shown between brackets:", ltr("4- He used to travel to a new place every year. (Rewrite using \"would\")"), ["He would travel to a new place every year.", "He would traveled to a new place every year.", "He would traveling to a new place every year.", "He is would travel to a new place every year."], "A", "نستبدل " + ltr("used to") + " بـ " + ltr("would") + " ويبقى الفعل مجرداً " + ltr("travel") + ".");

  mcq(2, U2_L3, U2_WS_V, "Circle the odd word:", ltr("1- grim – nabbed – robbed – stolen"), ["grim", "nabbed", "robbed", "stolen"], "A", "جميعها أفعال وتصاريف متعلقة بالسرقة ما عدا " + ltr("grim") + " (صفة بمعنى كئيب).");
  mcq(2, U2_L3, U2_WS_V, "Circle the odd word:", ltr("2- robber – thief – burglar – display"), ["robber", "thief", "burglar", "display"], "D", "جميعها أسماء أشخاص يرتكبون السرقة ما عدا " + ltr("display") + " (واجهة عرض).");
  const U2_FILL = ["display", "pavement", "sentenced", "suspect"];
  mcq(2, U2_L3, U2_WS_V, "Fill in the spaces with suitable word:", ltr("1- My brother fell on the _____ at the skateboard park and broke his wrist."), U2_FILL, "B", "كلمة " + ltr("pavement") + " تعني الرصيف الذي سقط عليه.");
  mcq(2, U2_L3, U2_WS_V, "Fill in the spaces with suitable word:", ltr("2- The police are looking for the _____. He has dark hair and was wearing a green shirt."), U2_FILL, "D", "كلمة " + ltr("suspect") + " تعني المشتبه به الذي تبحث عنه الشرطة.");
  mcq(2, U2_L3, U2_WS_V, "Fill in the spaces with suitable word:", ltr("3- The department store has a beautiful vacation _____ in their window."), U2_FILL, "A", "كلمة " + ltr("display") + " تعني عرض البضائع في واجهة المتجر.");
  match(2, U2_L3, U2_WS_V, "Match the words with the meanings:",
    ["to refuse", "a prisoner", "a minor crime", "stolen"],
    [
      ["nabbed", "D", "سُرق / ضُبط"],
      ["decline", "A", "يرفض"],
      ["misdemeanor", "C", "جنحة / جريمة بسيطة"],
      ["inmate", "B", "سجين"]
    ]);
  match(2, U2_L3, U2_WS_V, "Match the words with the opposites:",
    ["authorized", "criminal", "glad - pleased", "innocent"],
    [
      ["unauthorized", "A", "غير مصرّح به ↔ مصرّح به"],
      ["victim", "B", "ضحية ↔ مجرم"],
      ["suspect", "D", "مشتبه به ↔ بريء"],
      ["grim", "C", "كئيب / حزين ↔ سعيد / مسرور"]
    ]);
  mcq(2, U2_L3, U2_WS_V, "Underline the correct word for each picture:", ltr("[Picture: masked man carrying a money bag] (Policeman – robber)"), ["Policeman", "robber"], "B", "الشخص المقنّع الذي يحمل كيس النقود هو لص " + ltr("robber") + ".");
  mcq(2, U2_L3, U2_WS_V, "Underline the correct word for each picture:", ltr("[Picture: jewelry store showcase] (display – blunder)"), ["display", "blunder"], "A", "واجهة عرض المجوهرات في المتجر هي " + ltr("display") + ".");
  mcq(2, U2_L3, U2_WS_V, "Underline the correct word for each picture:", ltr("[Picture: group of flying bees] (fraud – swarm)"), ["fraud", "swarm"], "B", "مجموعة النحل الطائرة معاً تُسمى سرباً " + ltr("swarm") + ".");
  mcq(2, U2_L3, U2_WS_V, "Underline the correct word for each picture:", ltr("[Picture: prisoner behind bars] (pavement – inmate)"), ["pavement", "inmate"], "B", "الشخص الموجود خلف القضبان هو سجين " + ltr("inmate") + ".");
  mcq(2, U2_L3, U2_WS_V, "Underline the correct word for each picture:", ltr("[Picture: thief stealing a wallet from a man's pocket] (pickpocket – prisoner)"), ["pickpocket", "prisoner"], "A", "الشخص الذي يسرق المحفظة من الجيب يُسمى نشّالاً " + ltr("pickpocket") + ".");

  // ==================== Chapter 3: Unit 3 — Far and Away (42) ====================
  const U3_L1 = "1. Grammar: Adverbs of Degree & Sentence Adverbs";
  const U3_L2 = "2. Grammar: Future (Be Going To, Will & Present Progressive)";
  const U3_L3 = "3. Vocabulary: Far and Away";
  const U3_WS_G = "Revision Unit 3 · Grammar";
  const U3_WS_V = "Revision Unit 3 · Vocabulary";

  mcq(3, U3_L1, U3_WS_G, "Choose the correct form in brackets:", ltr("1- ( _____ ), I'm disappointed in the quality of this clothes."), ["Frankly", "very", "so", "enough"], "A", "في بداية الجملة قبل الفاصلة نستخدم ظرف جملة مثل " + ltr("Frankly") + " (بصراحة).");
  mcq(3, U3_L1, U3_WS_G, "Choose the correct form in brackets:", ltr("2- Is your coffee hot ( _____ )?"), ["very", "actually", "hardly", "enough"], "D", "الظرف " + ltr("enough") + " هو الذي يأتي بعد الصفة مباشرة (" + ltr("hot enough") + ").");
  mcq(3, U3_L1, U3_WS_G, "Complete the following:", ltr("1- The hairstylist cut my hair _____ shorter than I like. (adverb of degree)"), ["much", "enough", "frankly", "officially"], "A", "قبل صفات المقارنة مثل " + ltr("shorter than") + " نستخدم ظروف درجة مثل " + ltr("much / a lot / far") + " (وقد يقبل بعض المعلمين كلمة " + ltr("very") + " تجاوزاً في أوراق العمل).");
  mcq(3, U3_L1, U3_WS_G, "Do as shown between brackets:", ltr("1- That is such a funny photo. (Rewrite using extremely)"), ["That is an extremely funny photo.", "That is a extremely funny photo.", "That is extremely a funny photo.", "That is funny an extremely photo."], "A", "نضع " + ltr("extremely") + " قبل الصفة " + ltr("funny") + " ونحوّل " + ltr("a") + " إلى " + ltr("an") + " لأن " + ltr("extremely") + " تبدأ بصوت علة.");
  mcq(3, U3_L1, U3_WS_G, "Do as shown between brackets:", ltr("3- extremely / That / dangerous / is / road / (Unscramble)"), ["That road is extremely dangerous.", "That is road extremely dangerous.", "Extremely that road dangerous is.", "Dangerous is that extremely road."], "A", "الترتيب السليم للجملة هو: الفاعل " + ltr("That road") + " + الفعل " + ltr("is") + " + " + ltr("extremely dangerous") + ".");

  mcq(3, U3_L2, U3_WS_G, "Choose the correct form in brackets:", ltr("3- I am going to ( _____ ) to London."), ["travel", "traveled", "travels", "traveling"], "A", "بعد " + ltr("going to") + " يأتي الفعل مجرداً " + ltr("V1") + " ← " + ltr("travel") + ".");
  mcq(3, U3_L2, U3_WS_G, "Choose the correct form in brackets:", ltr("4- They ( _____ ) going to play football."), ["am", "is", "are", "was"], "C", "الفاعل " + ltr("They") + " جمع ويأخذ " + ltr("are") + " قبل " + ltr("going to") + ".");
  mcq(3, U3_L2, U3_WS_G, "Choose the correct form in brackets:", ltr("5- ( _____ ) he going to buy this car?"), ["Am", "Is", "Are", "Were"], "B", "الفاعل " + ltr("he") + " مفرد غائب فيأخذ " + ltr("Is") + " في سؤال المستقبل.");
  mcq(3, U3_L2, U3_WS_G, "Choose the correct form in brackets:", ltr("6- ( _____ ) is going to leave? — Next week."), ["Who", "Where", "When", "What"], "C", "الإجابة " + ltr("Next week") + " تدل على الزمن، لذا نسأل بـ " + ltr("When") + ".");
  mcq(3, U3_L2, U3_WS_G, "Choose the correct form in brackets:", ltr("7- ( _____ ) is going to travel with him? — His friend."), ["Who", "Where", "When", "What"], "A", "الإجابة " + ltr("His friend") + " تدل على شخص عاقل، لذا نسأل بـ " + ltr("Who") + ".");
  mcq(3, U3_L2, U3_WS_G, "Choose the correct form in brackets:", ltr("8- I'm thirsty. Maybe I ( _____ ) a drink."), ["buying", "buys", "will buy", "am going to buy"], "C", "وجود " + ltr("Maybe") + " مع قرار فوري يدل على استخدام " + ltr("will + V1") + " ← " + ltr("will buy") + ".");
  mcq(3, U3_L2, U3_WS_G, "Choose the correct form in brackets:", ltr("9- Ali ( _____ ) for the bus at the moment."), ["waits", "is waiting", "will waiting", "are waiting"], "B", "عبارة " + ltr("at the moment") + " تدل على المضارع المستمر مع الفاعل المفرد " + ltr("Ali") + " ← " + ltr("is waiting") + ".");
  mcq(3, U3_L2, U3_WS_G, "Choose the correct form in brackets:", ltr("10- I ( _____ ) visit my uncle next Friday."), ["going to", "am going to", "is going to", "are going to"], "B", "الضمير " + ltr("I") + " يأخذ " + ltr("am going to") + " للتعبير عن خطة مستقبلية.");
  mcq(3, U3_L2, U3_WS_G, "Choose the correct form in brackets:", ltr("11- My father ( _____ ) meet his friend tomorrow."), ["will", "is going to", "are going to", "am going to"], "B", "في خطة محددة لليوم التالي مع الفاعل المفرد " + ltr("My father") + " نستخدم " + ltr("is going to") + " (والإجابة المعتمدة في ورقة المراجعة المحلولة هي " + ltr("is going to") + ").");
  mcq(3, U3_L2, U3_WS_G, "Choose the correct form in brackets:", ltr("12- Hurry! They ( _____ ) be here soon."), ["will", "going to", "is going to", "won't"], "A", "التوقع القريب مع الفعل المجرد " + ltr("be") + " يحتاج " + ltr("will") + " (ولا تصح " + ltr("going to") + " بدون " + ltr("are") + ").");
  mcq(3, U3_L2, U3_WS_G, "Correct the errors in the following sentences:", ltr("1- I am <u>meet</u> my friends tonight."), ["meeting", "met", "meets", "to meet"], "A", "بعد " + ltr("am") + " للترتيبات المستقبلية القريبة نستخدم " + ltr("V-ing") + " ← " + ltr("meeting") + ".");
  mcq(3, U3_L2, U3_WS_G, "Correct the errors in the following sentences:", ltr("2- Khaled <u>are</u> going to travel to Europe next week."), ["is", "am", "were", "be"], "A", "الفاعل " + ltr("Khaled") + " مفرد غائب، لذا نصحح " + ltr("are") + " إلى " + ltr("is") + ".");
  mcq(3, U3_L2, U3_WS_G, "Correct the errors in the following sentences:", ltr("3- <u>When</u> are we going to get there? — By car."), ["How", "Where", "Who", "What"], "A", "الإجابة " + ltr("By car") + " تحدد وسيلة المواصلات، لذا أداة السؤال الصحيحة هي " + ltr("How") + ".");
  mcq(3, U3_L2, U3_WS_G, "Correct the errors in the following sentences:", ltr("4- Maybe I <u>am going to</u> stay with my friends."), ["will", "was", "have", "do"], "A", "مع " + ltr("Maybe") + " نستخدم " + ltr("will") + " بدلاً من " + ltr("am going to") + ".");
  mcq(3, U3_L2, U3_WS_G, "Complete the following:", ltr("2- _____ are they going to travel? — To Dubai. (WH Question word)"), ["Where", "When", "Who", "How"], "A", "الإجابة " + ltr("To Dubai") + " تدل على مكان، فنستخدم " + ltr("Where") + ".");
  mcq(3, U3_L2, U3_WS_G, "Complete the following:", ltr("3- He (eat) _____ a lot these three days. (Present Progressive)"), ["is eating", "eats", "ate", "are eating"], "A", "المضارع المستمر مع المفرد " + ltr("He") + " يتكون من " + ltr("is + V-ing") + " ← " + ltr("is eating") + ".");
  mcq(3, U3_L2, U3_WS_G, "Complete the following:", ltr("4- Ali and Ahmad _____ (visit) Dubai for two days. (be going to)"), ["are going to visit", "is going to visit", "am going to visit", "going to visit"], "A", "الفاعل المركب " + ltr("Ali and Ahmad") + " جمع، فيأخذ " + ltr("are going to visit") + ".");
  mcq(3, U3_L2, U3_WS_G, "Complete the following:", ltr("5- I need an umbrella. I think it _____ rain. (will or be going to)"), ["will", "is going to", "am going to", "are going to"], "A", "مع عبارة التوقع الشخصي " + ltr("I think") + " نستخدم " + ltr("will") + ".");
  mcq(3, U3_L2, U3_WS_G, "Do as shown between brackets:", ltr("2- She is meeting <u>her sisters</u> at the airport. (Ask a question for the underlined words)"), ["Who is she meeting at the airport?", "Where is she meeting her sisters?", "When is she meeting her sisters?", "What is she meeting at the airport?"], "A", "العبارة التي تحتها خط " + ltr("her sisters") + " أشخاص عاقلون، فنبدأ السؤال بـ " + ltr("Who") + ".");

  mcq(3, U3_L3, U3_WS_V, "Circle the odd word:", ltr("1- clearly – frankly – officially – enough"), ["clearly", "frankly", "officially", "enough"], "D", "جميعها ظروف جملة تنتهي بـ " + ltr("-ly") + " ما عدا " + ltr("enough") + ".");
  mcq(3, U3_L3, U3_WS_V, "Circle the odd word:", ltr("2- book – sunglasses – water bottle – toothbrush"), ["book", "sunglasses", "water bottle", "toothbrush"], "A", "جميعها مستلزمات سفر عملية للخارج والعناية الشخصية ما عدا " + ltr("book") + ".");
  const U3_FILL = ["humid", "coastal", "fertile", "tropical"];
  mcq(3, U3_L3, U3_WS_V, "Fill in the spaces with suitable word:", ltr("1- Jazan, in southwestern Saudi Arabia, is a _____ city on the Red Sea."), U3_FILL, "B", "جازان تقع على البحر الأحمر فهي مدينة ساحلية " + ltr("coastal") + ".");
  mcq(3, U3_L3, U3_WS_V, "Fill in the spaces with suitable word:", ltr("2- The climate in Dammam is very hot and _____ in the summer."), U3_FILL, "A", "مناخ الدمام صيفاً حار ورطب " + ltr("humid") + ".");
  mcq(3, U3_L3, U3_WS_V, "Fill in the spaces with suitable word:", ltr("3- Jazan is famous for its _____ fruits like mango, figs, and papaya."), U3_FILL, "D", "المانجو والبابايا من الفواكه الاستوائية " + ltr("tropical") + ".");
  match(3, U3_L3, U3_WS_V, "Match the words with the meanings:",
    ["truthfully", "warm & comforting", "one of kind - unusual", "another option or choice"],
    [
      ["unique", "C", "فريد من نوعه / غير عادي"],
      ["alternative", "D", "بديل / خيار آخر"],
      ["cozy", "B", "دافئ ومريح"],
      ["frankly", "A", "بصراحة / بصدق"]
    ]);
  match(3, U3_L3, U3_WS_V, "Match the words with the opposites:",
    ["limited", "disturbed", "non-commercial", "tasteless"],
    [
      ["undisturbed", "B", "غير مضطرب ↔ مضطرب"],
      ["tasteful", "D", "ذو ذوق ↔ بلا ذوق"],
      ["widespread", "A", "واسع الانتشار ↔ محدود"],
      ["commercial", "C", "تجاري ↔ غير تجاري"]
    ]);
  mcq(3, U3_L3, U3_WS_V, "Underline the correct word for each picture:", ltr("[Picture: Earth globe with green recycle arrows] (ranger – conservation)"), ["ranger", "conservation"], "B", "الكرة الأرضية المحاطة بأسهم إعادة التدوير ترمز إلى المحافظة على البيئة " + ltr("conservation") + ".");
  mcq(3, U3_L3, U3_WS_V, "Underline the correct word for each picture:", ltr("[Picture: dome house built from snow blocks] (cottage – igloo)"), ["cottage", "igloo"], "B", "الكوخ المبني من كتل الجليد يُسمى " + ltr("igloo") + ".");
  mcq(3, U3_L3, U3_WS_V, "Underline the correct word for each picture:", ltr("[Picture: soap, shampoo bottle, and toilet paper] (surface – toiletries)"), ["surface", "toiletries"], "B", "الصابون والشامبو والمناديل هي مستلزمات النظافة الشخصية " + ltr("toiletries") + ".");
  mcq(3, U3_L3, U3_WS_V, "Underline the correct word for each picture:", ltr("[Picture: pile of cut tree logs] (cozy – deforestation)"), ["cozy", "deforestation"], "B", "جذوع الأشجار المقطوعة تدل على إزالة الغابات " + ltr("deforestation") + ".");
  mcq(3, U3_L3, U3_WS_V, "Underline the correct word for each picture:", ltr("[Picture: small metal plucking tool] (trekking – tweezers)"), ["trekking", "tweezers"], "B", "أداة الالتقاط المعدنية الصغيرة تُسمى ملقطاً " + ltr("tweezers") + ".");

  // ==================== Chapter 4: Unit 4 — TV Around the World (39) ====================
  const U4_L1 = "1. Grammar: Direct & Indirect Objects (To / For) & Articles";
  const U4_L2 = "2. Grammar: Adjective Clauses & Relative Pronouns";
  const U4_L3 = "3. Vocabulary: TV Around the World";
  const U4_WS_G = "Revision Unit 4 · Grammar";
  const U4_WS_V = "Revision Unit 4 · Vocabulary";

  mcq(4, U4_L1, U4_WS_G, "Choose the correct form in brackets:", ltr("1- Ali wrote an email ( _____ ) Ahmed."), ["for", "on", "into", "to"], "D", "الفعل " + ltr("write") + " عند توجيه الرسالة لشخص يأخذ حرف الجر " + ltr("to") + ".");
  mcq(4, U4_L1, U4_WS_G, "Choose the correct form in brackets:", ltr("2- My father bought a new mobile ( _____ ) me."), ["for", "on", "into", "to"], "A", "الفعل " + ltr("buy") + " لصالح شخص يأخذ حرف الجر " + ltr("for") + ".");
  mcq(4, U4_L1, U4_WS_G, "Choose the correct form in brackets:", ltr("3- Jeddah is a city on ( _____ ) Red Sea."), ["a", "an", "the", "no article"], "C", "أسماء البحار والمحيطات تسبقها أداة التعريف " + ltr("the") + " ← " + ltr("the Red Sea") + ".");
  mcq(4, U4_L1, U4_WS_G, "Choose the correct form in brackets:", ltr("4- It might rain so take ( _____ ) umbrella with you."), ["a", "an", "the", "no article"], "B", "كلمة " + ltr("umbrella") + " تبدأ بصوت علة مفرد نكرة، فنستخدم " + ltr("an") + ".");
  mcq(4, U4_L1, U4_WS_G, "Choose the correct form in brackets:", ltr("5- I bought ( _____ ) shirt. ( _____ ) shirt is blue."), ["a / The", "an / The", "the / A", "a / A"], "A", "عند ذكر الاسم المفرد النكرة لأول مرة نستخدم " + ltr("a") + "، وعند تكراره في الجملة الثانية نستخدم " + ltr("The") + ".");
  mcq(4, U4_L1, U4_WS_G, "Correct the errors in the following sentences:", ltr("1- My father bought a new computer <u>to</u> me."), ["for", "at", "with", "on"], "A", "الفعل " + ltr("buy") + " يأخذ حرف الجر " + ltr("for") + " وليس " + ltr("to") + ".");
  mcq(4, U4_L1, U4_WS_G, "Correct the errors in the following sentences:", ltr("2- She gave a book <u>for</u> Sara."), ["to", "at", "by", "from"], "A", "الفعل " + ltr("give") + " يأخذ حرف الجر " + ltr("to") + " وليس " + ltr("for") + ".");
  mcq(4, U4_L1, U4_WS_G, "Correct the errors in the following sentences:", ltr("3- I ate <u>a</u> apple <u>a</u> hour ago."), ["an ... an", "an ... a", "a ... an", "the ... a"], "A", "كلا الاسمين يبدأ بصوت علة (" + ltr("apple") + " و " + ltr("hour") + " ذات حرف " + ltr("h") + " الصامت)، فنستخدم " + ltr("an ... an") + ".");
  mcq(4, U4_L1, U4_WS_G, "Complete the following:", ltr("1- I gave the recipe _____ my sister. (Complete with to or for)"), ["to", "for"], "A", "الفعل " + ltr("give") + " يتبعه " + ltr("to") + " قبل المفعول به غير المباشر.");
  mcq(4, U4_L1, U4_WS_G, "Complete the following:", ltr("2- Could you carry the bags _____ me? (Complete with to or for)"), ["to", "for"], "B", "القيام بخدمة لصالح شخص مثل " + ltr("carry the bags") + " يأخذ " + ltr("for") + ".");
  mcq(4, U4_L1, U4_WS_G, "Complete the following:", ltr("3- _____ sun is _____ star. (suitable articles)"), ["The ... a", "A ... the", "The ... an", "An ... a"], "A", "الشمس فريدة فتأخذ " + ltr("The") + "، وكلمة " + ltr("star") + " مفردة نكرة تبدأ بساكن فتأخذ " + ltr("a") + ".");
  mcq(4, U4_L1, U4_WS_G, "Do as shown between brackets:", ltr("1- I sent Ali the TV schedule. (Rewrite the sentence differently)"), ["I sent the TV schedule to Ali.", "I sent the TV schedule for Ali.", "I sent to Ali the TV schedule.", "I to Ali sent the TV schedule."], "A", "عند تقديم المفعول به غير العاقل نضع " + ltr("to") + " قبل " + ltr("Ali") + " مع الفعل " + ltr("send") + ".");
  mcq(4, U4_L1, U4_WS_G, "Do as shown between brackets:", ltr("2- Did you really buy a car for me? (Rewrite the sentence another way)"), ["Did you really buy me a car?", "Did you really buy to me a car?", "Did you really buy a car me?", "Did you really me buy a car?"], "A", "عند وضع المفعول به العاقل " + ltr("me") + " مباشرة بعد الفعل نحذف حرف الجر " + ltr("for") + ".");

  mcq(4, U4_L2, U4_WS_G, "Choose the correct form in brackets:", ltr("6- This is the boy ( _____ ) broke the window."), ["who", "which", "where", "whom"], "A", "الاسم " + ltr("the boy") + " عاقل ويحتاج ضمير وصل فاعل ← " + ltr("who") + ".");
  mcq(4, U4_L2, U4_WS_G, "Choose the correct form in brackets:", ltr("7- The house ( _____ ) she lives in is huge."), ["who", "which", "whose", "whom"], "B", "الاسم " + ltr("The house") + " غير عاقل ووجود حرف الجر " + ltr("in") + " في نهاية الجملة يتطلب " + ltr("which") + ".");
  mcq(4, U4_L2, U4_WS_G, "Choose the correct form in brackets:", ltr("8- Do you know the man ( _____ ) is talking with Ali?"), ["who", "which", "where", "whom"], "A", "الاسم " + ltr("the man") + " عاقل وجاء بعد الفراغ فعل مباشرة " + ltr("is talking") + " ← " + ltr("who") + ".");
  mcq(4, U4_L2, U4_WS_G, "Choose the correct form in brackets:", ltr("9- He needs a computer ( _____ ) works well."), ["who", "that", "where", "whom"], "B", "الاسم " + ltr("a computer") + " غير عاقل، والضمير المناسب هنا هو " + ltr("that") + ".");
  mcq(4, U4_L2, U4_WS_G, "Choose the correct form in brackets:", ltr("10- This is the teacher ( _____ ) I met."), ["whose", "where", "when", "whom"], "D", "الاسم " + ltr("the teacher") + " عاقل ووقع مفعولاً به للفعل " + ltr("met") + " ← " + ltr("whom") + ".");
  mcq(4, U4_L2, U4_WS_G, "Correct the errors in the following sentences:", ltr("4- The movie <u>who</u> I saw last night was boring."), ["which (or that)", "whom", "whose", "where"], "A", "كلمة " + ltr("The movie") + " غير عاقل، لذا نستخدم " + ltr("which") + " أو " + ltr("that") + " وليس " + ltr("who") + ".");
  mcq(4, U4_L2, U4_WS_G, "Do as shown between brackets:", ltr("3- I like friends. They are honest. (Join using relative pronoun)"), ["I like friends who are honest.", "I like friends which are honest.", "I like friends whom are honest.", "I like friends where are honest."], "A", "نستبدل الضمير " + ltr("They") + " العائد على العاقل " + ltr("friends") + " بضمير الوصل " + ltr("who") + ".");
  mcq(4, U4_L2, U4_WS_G, "Do as shown between brackets:", ltr("4- I saw the girl who you told me about. (Omit object pronoun if possible)"), ["I saw the girl you told me about.", "I saw the girl who told me about.", "I saw you told me about the girl.", "Cannot be omitted."], "A", "ضمير الوصل " + ltr("who") + " هنا مفعول به وتبعه فاعل وفعل (" + ltr("you told") + ")، لذا يجوز حذفه.");

  mcq(4, U4_L3, U4_WS_V, "Circle the odd word:", ltr("1- director / cameraman / puzzling / TV show"), ["director", "cameraman", "puzzling", "TV show"], "C", "جميعها أسماء مرتبطة بصناعة التلفاز ما عدا " + ltr("puzzling") + " (صفة بمعنى محيّر).");
  mcq(4, U4_L3, U4_WS_V, "Circle the odd word:", ltr("2- book / patent / author / character"), ["book", "patent", "author", "character"], "B", "جميعها مفردات مرتبطة بالكتب والقصص ما عدا " + ltr("patent") + " (براءة اختراع).");
  const U4_FILL = ["plot", "coastal", "broadcast", "version"];
  mcq(4, U4_L3, U4_WS_V, "Fill in the spaces with suitable word:", ltr("1- They will _____ the TV show tomorrow night at 8:00."), U4_FILL, "C", "الفعل " + ltr("broadcast") + " يعني يبث البرنامج تلفزيونياً.");
  mcq(4, U4_L3, U4_WS_V, "Fill in the spaces with suitable word:", ltr("2- \"The Voice\" is the Arabic _____ of Dutch show was broadcasted by mbc1."), U4_FILL, "D", "كلمة " + ltr("version") + " تعني النسخة العربية المقتبسة من البرنامج.");
  mcq(4, U4_L3, U4_WS_V, "Fill in the spaces with suitable word:", ltr("3- To plan something secretly is _____."), U4_FILL, "A", "التخطيط لشيء سراً يعني " + ltr("plot") + ".");
  match(4, U4_L3, U4_WS_V, "Match the words with the meanings:",
    ["annoys", "clearly different", "send out", "confusing"],
    [
      ["puzzling", "D", "محيّر / مربك"],
      ["bugs", "A", "يزعج"],
      ["distinct", "B", "مختلف بوضوح / متميز"],
      ["transmit", "C", "يرسل / يبث"]
    ]);
  match(4, U4_L3, U4_WS_V, "Match the words with the opposites:",
    ["uncreative", "Clear - obvious", "Fictional - imagined", "calming"],
    [
      ["disturbing", "D", "مقلق / مزعج ↔ مهدئ"],
      ["factual", "C", "واقعي ↔ خيالي"],
      ["mysterious", "B", "غامض ↔ واضح"],
      ["innovative", "A", "مبتكر ↔ غير مبدع"]
    ]);
  mcq(4, U4_L3, U4_WS_V, "Underline the correct word for each picture:", ltr("[Picture: people appearing inside a television screen] (version – TV show)"), ["version", "TV show"], "B", "الأشخاص داخل شاشة التلفاز يدلون على برنامج تلفزيوني " + ltr("TV show") + ".");
  mcq(4, U4_L3, U4_WS_V, "Underline the correct word for each picture:", ltr("[Picture: man filming with a video camera] (cameraman – driver)"), ["cameraman", "driver"], "A", "الشخص الذي يصوّر بكاميرا الفيديو هو مصوّر " + ltr("cameraman") + ".");
  mcq(4, U4_L3, U4_WS_V, "Underline the correct word for each picture:", ltr("[Picture: news anchor speaking on a TV screen] (presenter – episode)"), ["presenter", "episode"], "A", "مذيع الأخبار الظاهر على الشاشة هو مقدم برامج " + ltr("presenter") + ".");
  mcq(4, U4_L3, U4_WS_V, "Underline the correct word for each picture:", ltr("[Picture: Tide laundry detergent promotional poster] (plot – advertisement)"), ["plot", "advertisement"], "B", "الملصق الدعائي للمنتج هو إعلان تجاري " + ltr("advertisement") + ".");
  mcq(4, U4_L3, U4_WS_V, "Underline the correct word for each picture:", ltr("[Picture: cook wearing a white hat holding a platter] (reporter – chief)"), ["reporter", "chief"], "B", "الطاهي بالقبعة البيضاء هو " + ltr("chief") + " (وردت بهذا الإملاء في ورقة العمل والمقصود بها " + ltr("chef") + ").");

  // ==================== Chapter 5: Unit 5 — Working 9 to 5 (41) ====================
  const U5_L1 = "1. Grammar: The Subjunctive & Want / Ask + Object + To-Infinitive";
  const U5_L2 = "2. Grammar: Tag Questions, Obligation & Requests";
  const U5_L3 = "3. Vocabulary: Working 9 to 5";
  const U5_WS_G = "Revision Unit 5 · Grammar";
  const U5_WS_V = "Revision Unit 5 · Vocabulary";

  mcq(5, U5_L1, U5_WS_G, "Choose the correct form in brackets:", ltr("1- I suggested that she ( _____ ) hard."), ["study", "studies", "studied", "studying"], "A", "بعد " + ltr("suggest that") + " في صيغة " + ltr("Subjunctive") + " يأتي الفعل مجرداً دائماً ← " + ltr("study") + ".");
  mcq(5, U5_L1, U5_WS_G, "Choose the correct form in brackets:", ltr("2- It is recommended that we ( _____ ) on time."), ["are", "is", "am", "be"], "D", "في صيغة " + ltr("Subjunctive") + " بعد " + ltr("It is recommended that") + " نستخدم المصدر " + ltr("be") + ".");
  mcq(5, U5_L1, U5_WS_G, "Choose the correct form in brackets:", ltr("3- It is important that Ali ( _____ ) the meeting."), ["attending", "attend", "attends", "attended"], "B", "بعد " + ltr("It is important that") + " نستخدم الفعل المجرد بدون " + ltr("-s") + " ← " + ltr("attend") + ".");
  mcq(5, U5_L1, U5_WS_G, "Choose the correct form in brackets:", ltr("4- I want you to ( _____ ) a new job."), ["found", "finding", "find", "finds"], "C", "بعد " + ltr("want + object + to") + " يأتي الفعل مجرداً " + ltr("V1") + " ← " + ltr("find") + ".");
  mcq(5, U5_L1, U5_WS_G, "Do as shown between brackets:", ltr("1- \"come early\". (Rewrite using the subjunctive)"), ["The manager insisted that we come early.", "The manager insisted that we came early.", "The manager insisted that he comes early.", "The manager insisted us come early."], "A", "تتكون صيغة " + ltr("Subjunctive") + " من فعل إلزام أو اقتراح + " + ltr("that") + " + فاعل + فعل مجرد " + ltr("come") + ".");
  mcq(5, U5_L1, U5_WS_G, "Correct the underlined word:", ltr("1- I suggest that he <u>works</u> harder."), ["work", "worked", "working", "to work"], "A", "في صيغة " + ltr("Subjunctive") + " نحذف حرف " + ltr("-s") + " فيبقى الفعل مجرداً " + ltr("work") + ".");
  mcq(5, U5_L1, U5_WS_G, "Correct the underlined word:", ltr("2- My teacher suggests that I <u>don't</u> write an essay."), ["not", "no", "didn't", "doesn't"], "A", "للنفي في صيغة " + ltr("Subjunctive") + " نضع " + ltr("not") + " فقط قبل الفعل المجرد دون " + ltr("don't") + ".");
  mcq(5, U5_L1, U5_WS_G, "Correct the underlined word:", ltr("3- It is imperative that the game <u>begins</u> at once."), ["begin", "began", "beginning", "to begin"], "A", "بعد " + ltr("It is imperative that") + " نستخدم الفعل المجرد ← " + ltr("begin") + ".");

  mcq(5, U5_L2, U5_WS_G, "Choose the correct form in brackets:", ltr("5- He listens carefully, ( _____ )?"), ["does he", "is he", "doesn't he", "isn't he"], "C", "الجملة مثبتة في المضارع البسيط مع المفرد " + ltr("He") + "، فالسؤال الذيلي منفي بـ " + ltr("doesn't he") + ".");
  mcq(5, U5_L2, U5_WS_G, "Choose the correct form in brackets:", ltr("6- They don't play, ( _____ )?"), ["do they", "don't they", "they do", "aren't they"], "A", "الجملة منفية بـ " + ltr("don't") + "، فالسؤال الذيلي يكون مثبتاً بـ " + ltr("do they") + ".");
  mcq(5, U5_L2, U5_WS_G, "Choose the correct form in brackets:", ltr("7- She ( _____ ) a teacher, isn't she?"), ["did", "does", "can", "is"], "D", "وجود السؤال الذيلي " + ltr("isn't she?") + " يدل على أن الفعل الرئيسي في الجملة هو " + ltr("is") + ".");
  mcq(5, U5_L2, U5_WS_G, "Choose the correct form in brackets:", ltr("8- You ( _____ ) wear a seatbelt when you drive."), ["shouldn't", "have to", "mustn't", "needn't"], "B", "ربط حزام الأمان أثناء القيادة إلزام وقانون، والإجابة المعتمدة هي " + ltr("have to") + ".");
  mcq(5, U5_L2, U5_WS_G, "Choose the correct form in brackets:", ltr("9- We ( _____ ) wear a uniform in the school."), ["must", "don't have to", "mustn't", "needn't to"], "A", "ارتداء الزي المدرسي قاعدة وإلزام واضح، والإجابة المعتمدة في ورقة العمل هي " + ltr("must") + ".");
  mcq(5, U5_L2, U5_WS_G, "Choose the correct form in brackets:", ltr("10- You ( _____ ) smoke in the hospital."), ["have to", "must", "need to", "mustn't"], "D", "التدخين في المستشفى ممنوع تماماً، لذا نستخدم " + ltr("mustn't") + ".");
  mcq(5, U5_L2, U5_WS_G, "Choose the correct form in brackets:", ltr("11- I don't ( _____ ) take my passport. ID card is ok."), ["needn't", "must", "need to", "mustn't"], "C", "بعد " + ltr("don't") + " نستخدم " + ltr("need to") + " لبيان عدم الضرورة.");
  mcq(5, U5_L2, U5_WS_G, "Complete the following:", ltr("1- Visitors in the hospital _____ be silent. (must or mustn't)"), ["must", "mustn't"], "A", "الهدوء في المستشفى أمر واجب، فنستخدم " + ltr("must") + ".");
  mcq(5, U5_L2, U5_WS_G, "Complete the following:", ltr("2- You don't study English, _____? (Question tag)"), ["do you", "don't you", "are you", "did you"], "A", "الجملة منفية بـ " + ltr("don't") + " فيكون السؤال الذيلي مثبتاً: " + ltr("do you") + ".");
  mcq(5, U5_L2, U5_WS_G, "Complete the following:", ltr("3- He lives downstairs, _____? (Question tag)"), ["doesn't he", "does he", "isn't he", "don't he"], "A", "الجملة مثبتة في المضارع البسيط مع المفرد " + ltr("He") + " فيكون السؤال الذيلي " + ltr("doesn't he") + ".");
  mcq(5, U5_L2, U5_WS_G, "Do as shown between brackets:", ltr("2- You _____ use smartphone while you're driving. (Write the suitable obligation)"), ["mustn't", "must", "need to", "can"], "A", "استخدام الهاتف أثناء القيادة ممنوع وخطر، فنستخدم " + ltr("mustn't") + ".");
  mcq(5, U5_L2, U5_WS_G, "Do as shown between brackets:", ltr("3- She is a good teacher, _____? (Write the question tag)"), ["isn't she", "is she", "doesn't she", "don't she"], "A", "الجملة مثبتة بالفعل المساعد " + ltr("is") + " فيكون السؤال الذيلي " + ltr("isn't she") + ".");
  mcq(5, U5_L2, U5_WS_G, "Do as shown between brackets:", ltr("4- You're tired. You want to have a short break. (Write a request using can)"), ["Can I have a short break?", "I can have a short break?", "Do can I have a short break?", "Can I having a short break?"], "A", "لتكوين طلب مهذب بـ " + ltr("Can") + " نبدأ بها قبل الفاعل ويتبعها الفعل المجرد " + ltr("have") + ".");
  mcq(5, U5_L2, U5_WS_G, "Correct the underlined word:", ltr("4- You <u>must</u> arrive late at work."), ["mustn't", "have to", "need to", "can"], "A", "المعنى يتطلب المنع من الوصول متأخراً إلى العمل ← " + ltr("mustn't") + ".");
  mcq(5, U5_L2, U5_WS_G, "Correct the underlined word:", ltr("5- She cleans the room, <u>don't</u> she?"), ["doesn't", "isn't", "didn't", "does"], "A", "الفاعل المفرد الغائب " + ltr("She") + " يأخذ " + ltr("doesn't") + " وليس " + ltr("don't") + ".");

  mcq(5, U5_L3, U5_WS_V, "Circle the odd word:", ltr("1- surgeon – nurse – no entry – flight Attendant"), ["surgeon", "nurse", "no entry", "flight Attendant"], "C", "جميعها مسميات وظائف ومهن ما عدا " + ltr("no entry") + " (إشارة مرور).");
  mcq(5, U5_L3, U5_WS_V, "Circle the odd word:", ltr("2- no parking – nurse – no passing – no entry"), ["no parking", "nurse", "no passing", "no entry"], "B", "جميعها إشارات مرور ما عدا " + ltr("nurse") + " (ممرض/ممرضة).");
  const U5_FILL = ["respectful", "income", "cooperate", "appreciated"];
  mcq(5, U5_L3, U5_WS_V, "Fill in the spaces with suitable word:", ltr("1- I _____ well with others when I'm in a group."), U5_FILL, "C", "العمل جيداً مع الآخرين في مجموعة يعني التعاون " + ltr("cooperate") + ".");
  mcq(5, U5_L3, U5_WS_V, "Fill in the spaces with suitable word:", ltr("2- I try to be _____ when working with other people."), U5_FILL, "A", "كلمة " + ltr("respectful") + " تعني محترماً ومراعياً للآخرين.");
  mcq(5, U5_L3, U5_WS_V, "Fill in the spaces with suitable word:", ltr("3- It is important to me that I feel _____. I need to know that people are grateful for what I do."), U5_FILL, "D", "الشعور بأن الآخرين ممتنون لما تفعله يعني أن تشعر بالتقدير " + ltr("appreciated") + ".");
  match(5, U5_L3, U5_WS_V, "Match the words with the meanings:",
    ["money received or earned", "To study closely", "to be grateful for", "to work together well"],
    [
      ["appreciate", "C", "يقدّر / يكون ممتناً"],
      ["income", "A", "الدخل المالي"],
      ["cooperate", "D", "يتعاون"],
      ["analyze", "B", "يحلل / يدرس عن قرب"]
    ]);
  match(5, U5_L3, U5_WS_V, "Match the words with the opposites:",
    ["disorganized", "different", "Free", "disrespectful"],
    [
      ["identical", "B", "متطابق ↔ مختلف"],
      ["respectful", "D", "محترم ↔ غير محترم"],
      ["methodical", "A", "منظم ↔ غير منظم"],
      ["captive", "C", "أسير ↔ حر"]
    ]);
  mcq(5, U5_L3, U5_WS_V, "Underline the correct word for each picture:", ltr("[Picture: man in hard hat holding blueprints next to cranes] (mechanic – engineer)"), ["mechanic", "engineer"], "B", "الرجل الذي يرتدي خوذة ويمسك المخططات الهندسية هو مهندس " + ltr("engineer") + ".");
  mcq(5, U5_L3, U5_WS_V, "Underline the correct word for each picture:", ltr("[Picture: red circle with a crossed-out letter P] (no parking – no entry)"), ["no parking", "no entry"], "A", "حرف " + ltr("P") + " المشطوب داخل دائرة حمراء يعني ممنوع الوقوف " + ltr("no parking") + ".");
  mcq(5, U5_L3, U5_WS_V, "Underline the correct word for each picture:", ltr("[Picture: wildlife specialist studying a lion] (vet – zoologist)"), ["vet", "zoologist"], "B", "المختص الذي يدرس الحياة البرية والأسود في الطبيعة هو عالم حيوان " + ltr("zoologist") + ".");
  mcq(5, U5_L3, U5_WS_V, "Underline the correct word for each picture:", ltr("[Picture: red circle with two side-by-side cars crossed out] (no passing – speed limit)"), ["no passing", "speed limit"], "A", "رمز السيارتين المتجاورتين المشطوب يعني ممنوع التجاوز " + ltr("no passing") + ".");
  mcq(5, U5_L3, U5_WS_V, "Underline the correct word for each picture:", ltr("[Picture: doctor examining a patient's teeth] (dentist – chief)"), ["dentist", "chief"], "A", "الطبيب الذي يفحص أسنان المريض هو طبيب أسنان " + ltr("dentist") + ".");

  // ==================== Chapter 6: Unit 6 — Going Green (41) ====================
  const U6_L1 = "1. Grammar: Gerunds (-ing), Infinitives (to + V1) & Would Rather";
  const U6_L2 = "2. Grammar: Present Simple, Present Continuous & Conditionals";
  const U6_L3 = "3. Vocabulary: Going Green";
  const U6_WS_G = "Revision Unit 6 · Grammar";
  const U6_WS_V = "Revision Unit 6 · Vocabulary";

  mcq(6, U6_L1, U6_WS_G, "Choose the correct form in brackets:", ltr("1- They enjoy ( _____ ) to music."), ["listen", "listens", "listened", "listening"], "D", "الفعل " + ltr("enjoy") + " يتبعه دائماً " + ltr("Gerund (V-ing)") + " ← " + ltr("listening") + ".");
  mcq(6, U6_L1, U6_WS_G, "Choose the correct form in brackets:", ltr("2- The doctor advised ( _____ ) low-fat milk."), ["drink", "drinking", "drank", "drinks"], "B", "الفعل " + ltr("advise") + " بدون مفعول به يتبعه " + ltr("V-ing") + " ← " + ltr("drinking") + ".");
  mcq(6, U6_L1, U6_WS_G, "Choose the correct form in brackets:", ltr("3- Please, remember ( _____ ) your homework."), ["bring", "brings", "to bring", "bringing"], "C", ltr("remember + to + V1") + " تعني تذكّر أن تفعل شيئاً مطلوباً.");
  mcq(6, U6_L1, U6_WS_G, "Choose the correct form in brackets:", ltr("9- I would rather ( _____ ) the movie at home."), ["watch", "watching", "watches", "watched"], "A", "بعد " + ltr("would rather") + " يأتي الفعل مجرداً بدون إضافات ← " + ltr("watch") + ".");
  mcq(6, U6_L1, U6_WS_G, "Correct the underlined word:", ltr("1- I prefer <u>stay</u> home on the weekend."), ["to stay", "stays", "stayed", "to staying"], "A", "الفعل " + ltr("prefer") + " يتبعه " + ltr("to + V1") + " (أو " + ltr("V-ing") + ") ← " + ltr("to stay") + ".");
  mcq(6, U6_L1, U6_WS_G, "Correct the underlined word:", ltr("2- I considered <u>move</u> to Jeddah."), ["moving", "to move", "moves", "moved"], "A", "الفعل " + ltr("consider") + " يتبعه " + ltr("V-ing") + " (مع حذف e الصامتة) ← " + ltr("moving") + ".");
  mcq(6, U6_L1, U6_WS_G, "Correct the underlined word:", ltr("5- I'd rather <u>staying</u> home than go out."), ["stay", "to stay", "stays", "stayed"], "A", "بعد " + ltr("'d rather") + " نستخدم الفعل المجرد ← " + ltr("stay") + ".");
  mcq(6, U6_L1, U6_WS_G, "Complete / Do as shown between brackets:", ltr("1- He needs (pay) _____ attention in class. (the correct form)"), ["to pay", "paying", "pays", "paid"], "A", "الفعل " + ltr("need") + " يتبعه " + ltr("to + V1") + " ← " + ltr("to pay") + ".");
  mcq(6, U6_L1, U6_WS_G, "Complete / Do as shown between brackets:", ltr("2- Don't forget (pick up) _____ some juice on your way home. (Gerund or infinitive)"), ["to pick up", "picking up", "picks up", "picked up"], "A", ltr("Don't forget + to + V1") + " للتذكير بفعل شيء مطلوب ← " + ltr("to pick up") + ".");

  mcq(6, U6_L2, U6_WS_G, "Choose the correct form in brackets:", ltr("4- Our train ( _____ ) at 9:00 a.m."), ["leave", "leaves", "leaving", "left"], "B", "مواعيد القطارات والجداول الثابتة تستخدم المضارع البسيط، و " + ltr("Our train") + " مفرد ← " + ltr("leaves") + ".");
  mcq(6, U6_L2, U6_WS_G, "Choose the correct form in brackets:", ltr("5- He is ( _____ ) lunch now."), ["eat", "eats", "ate", "eating"], "D", "وجود " + ltr("is ... now") + " يدل على المضارع المستمر ← " + ltr("eating") + ".");
  mcq(6, U6_L2, U6_WS_G, "Choose the correct form in brackets:", ltr("6- If you heat water, it ( _____ )."), ["boil", "boils", "boiled", "boiling"], "B", "حقيقة علمية (Zero Conditional): نستخدم المضارع البسيط مع " + ltr("it") + " ← " + ltr("boils") + ".");
  mcq(6, U6_L2, U6_WS_G, "Choose the correct form in brackets:", ltr("7- If it ( _____ ) tomorrow, we will stay at home."), ["rain", "rained", "rains", "raining"], "C", "في الشرطية الأولى نستخدم المضارع البسيط في جملة " + ltr("If") + " مع " + ltr("it") + " ← " + ltr("rains") + ".");
  mcq(6, U6_L2, U6_WS_G, "Choose the correct form in brackets:", ltr("8- If Sara doesn't study hard, she may ( _____ ) the exam."), ["fail", "fails", "failed", "failing"], "A", "بعد الأفعال الناقصة مثل " + ltr("may") + " يأتي الفعل مجرداً " + ltr("V1") + " ← " + ltr("fail") + ".");
  mcq(6, U6_L2, U6_WS_G, "Correct the underlined word:", ltr("3- I am <u>teach</u> an English lesson."), ["teaching", "teaches", "taught", "to teach"], "A", "بعد " + ltr("am") + " في المضارع المستمر نستخدم " + ltr("V-ing") + " ← " + ltr("teaching") + ".");
  mcq(6, U6_L2, U6_WS_G, "Correct the underlined word:", ltr("4- She <u>go</u> to school every day."), ["goes", "going", "went", "to go"], "A", "مع " + ltr("She") + " في المضارع البسيط نضيف " + ltr("-es") + " ← " + ltr("goes") + ".");
  mcq(6, U6_L2, U6_WS_G, "Correct the underlined word:", ltr("6- <u>Do</u> your son make his bed?"), ["Does", "Is", "Did", "Are"], "A", "الفاعل " + ltr("your son") + " مفرد غائب، فيُستخدم " + ltr("Does") + " في سؤال المضارع البسيط.");
  mcq(6, U6_L2, U6_WS_G, "Complete / Do as shown between brackets:", ltr("3- If you freeze water, it (turn) _____ into ice. (the correct tense)"), ["turns", "turned", "turning", "will turn"], "A", "حقيقة علمية (Zero Conditional) مع " + ltr("it") + " ← " + ltr("turns") + ".");
  mcq(6, U6_L2, U6_WS_G, "Complete / Do as shown between brackets:", ltr("He works in a bank. (Change into negative)"), ["He doesn't work in a bank.", "He don't work in a bank.", "He doesn't works in a bank.", "He isn't work in a bank."], "A", "نفي المضارع البسيط مع " + ltr("He") + " هو " + ltr("doesn't + V1") + ".");
  mcq(6, U6_L2, U6_WS_G, "Complete / Do as shown between brackets:", ltr("I like fruit. (Make it negative)"), ["I don't like fruit.", "I doesn't like fruit.", "I am not like fruit.", "I no like fruit."], "A", "نفي المضارع البسيط مع " + ltr("I") + " هو " + ltr("don't + V1") + ".");
  mcq(6, U6_L2, U6_WS_G, "Complete / Do as shown between brackets:", ltr("If she (stand) _____ in the rain, she gets wet. (Write the correct form)"), ["stands", "stand", "stood", "standing"], "A", "جملة شرطية صفرية مع " + ltr("she") + " ← " + ltr("stands") + ".");
  mcq(6, U6_L2, U6_WS_G, "Complete / Do as shown between brackets:", ltr("You will pass the exam if you study hard. (Change the order)"), ["If you study hard, you will pass the exam.", "If you will study hard, you pass the exam.", "You study hard if you will pass the exam.", "If you study hard you will pass."], "A", "عند البدء بـ " + ltr("If") + " نضع فاصلة (,) بين جملة الشرط وجواب الشرط.");

  mcq(6, U6_L3, U6_WS_V, "Circle the odd word:", ltr("1- learning - having - using - open"), ["open", "learning", "having", "using"], "A", "جميعها صيغ " + ltr("Gerund (-ing)") + " ما عدا " + ltr("open") + ".");
  mcq(6, U6_L3, U6_WS_V, "Circle the odd word:", ltr("2- giving - to buy - to take - to make"), ["giving", "to buy", "to take", "to make"], "A", "جميعها " + ltr("Infinitive (to + V1)") + " ما عدا " + ltr("giving") + ".");
  mcq(6, U6_L3, U6_WS_V, "Circle the odd word:", ltr("3- organic - rely on - bold - glossy"), ["rely on", "organic", "bold", "glossy"], "A", "جميعها صفات (adjectives) ما عدا " + ltr("rely on") + " فهو فعل مركب.");
  const U6_FILL = ["air conditioner", "source", "pollution", "organic"];
  mcq(6, U6_L3, U6_WS_V, "Fill in the spaces with suitable word:", ltr("1- Pollution is the _____ of many environmental problems."), U6_FILL, "B", ltr("source") + " تعني مصدر (التلوث مصدر كثير من المشكلات البيئية).");
  mcq(6, U6_L3, U6_WS_V, "Fill in the spaces with suitable word:", ltr("2- _____ food is produced entirely without chemicals."), U6_FILL, "D", ltr("organic") + " تعني عضوي (يُنتج بدون مواد كيميائية).");
  mcq(6, U6_L3, U6_WS_V, "Fill in the spaces with suitable word:", ltr("3- It is freezing in here. Why is the _____ set so high?"), U6_FILL, "A", ltr("air conditioner") + " تعني مكيف الهواء.");
  match(6, U6_L3, U6_WS_V, "Match the words with the meanings:",
    ["Extremely large", "severe - difficult", "Strong & courageous", "depending on"],
    [
      ["harsh", "B", "قاسٍ / صعب"],
      ["enormous", "A", "ضخم جداً"],
      ["relying on", "D", "يعتمد على"],
      ["bold", "C", "جريء وشجاع"]
    ]);
  match(6, U6_L3, U6_WS_V, "Match the words with the opposites:",
    ["matt", "useless", "unnatural", "harmless"],
    [
      ["harmful", "D", "ضار ↔ غير ضار"],
      ["glossy", "A", "لامع ↔ مطفي"],
      ["organic", "C", "عضوي ↔ غير طبيعي"],
      ["reusable", "B", "قابل لإعادة الاستخدام ↔ عديم الفائدة"]
    ]);
  mcq(6, U6_L3, U6_WS_V, "Underline the correct word for each picture:", ltr("[Picture: house surrounded by heavy rain and rising water] (flooding – diving)"), ["flooding", "diving"], "A", "المنزل المحاط بالمياه الغزيرة والأمطار يدل على الفيضان " + ltr("flooding") + ".");
  mcq(6, U6_L3, U6_WS_V, "Underline the correct word for each picture:", ltr("[Picture: cleared forest with cut tree stumps] (lakes – deforestation)"), ["lakes", "deforestation"], "B", "الأشجار المقطوعة وإزالة الغطاء الغابي تدل على إزالة الغابات " + ltr("deforestation") + ".");
  mcq(6, U6_L3, U6_WS_V, "Underline the correct word for each picture:", ltr("[Picture: coughing Earth surrounded by factory smoke] (pollution – river)"), ["pollution", "river"], "A", "دخان المصانع المحيط بكوكب الأرض يدل على التلوث " + ltr("pollution") + ".");
  mcq(6, U6_L3, U6_WS_V, "Underline the correct word for each picture:", ltr("[Picture: green three-arrow triangle symbol] (recycle – erosion)"), ["recycle", "erosion"], "A", "المثلث الأخضر ذو الأسهم الثلاثة هو رمز إعادة التدوير " + ltr("recycle") + ".");
  mcq(6, U6_L3, U6_WS_V, "Underline the correct word for each picture:", ltr("[Picture: high-voltage electrical transmission tower] (deserts – grid)"), ["deserts", "grid"], "B", "أبراج نقل الكهرباء عالية الجهد تمثل شبكة الكهرباء " + ltr("grid") + ".");

  // ==================== Chapter 7: Reading & Guided Writing Passages (26) ====================
  const RW_L1 = "1. U1 Writing: Socializing on the Internet";
  const RW_L2 = "2. U2 Writing: A Famous Crime";
  const RW_L3 = "3. Reading & Writing: Face-to-Face vs. Online Learning";
  const RW_WS1 = "U1 Writing · The Internet";
  const RW_WS2 = "U2 Writing · A Famous Crime";
  const RW_WS3 = "Reading Passage · Face-to-Face vs. Online Learning";
  const PASSAGE_INS = "Read the passage and choose the correct answer:";

  // Lesson 1: U1 Writing (8)
  mcq(7, RW_L1, RW_WS1, PASSAGE_INS, ltr("1- The internet _____ people talk to others around the world."), ["helps", "stops", "prevents", "forgets"], "A", "ورد نصاً في الجملة الأولى: " + ltr("The internet helps people talk to others around the world."));
  mcq(7, RW_L1, RW_WS1, PASSAGE_INS, ltr("2- How does the internet help people make friends?"), ["Easily", "Slowly", "Hardly", "Never"], "A", "ورد في القطعة: " + ltr("It helps them make friends easily."));
  mcq(7, RW_L1, RW_WS1, PASSAGE_INS, ltr("3- What three activities can people do online according to the paragraph?"), ["Talk, share photos, and play games online", "Sleep, cook, and drive online", "Swim, run, and read books in class", "Build houses, plant trees, and travel"], "A", "ورد نصاً: " + ltr("They can talk, share photos, and play games online."));
  mcq(7, RW_L1, RW_WS1, PASSAGE_INS, ltr("4- Who does the internet help feel good when talking to others?"), ["Shy people", "Angry people", "Sleepy people", "Only teachers"], "A", "ورد في النص: " + ltr("It also helps shy people feel good when talking to others."));
  mcq(7, RW_L1, RW_WS1, PASSAGE_INS, ltr("5- The internet makes it easy and fun to stay in _____."), ["touch", "traffic", "danger", "trouble"], "A", "التركيب اللفظي الصحيح من الخاتمة هو " + ltr("stay in touch") + " (البقاء على تواصل).");
  mcq(7, RW_L1, RW_WS1, "Complete using the guided words:", ltr("6- Which guided word completes: \"The internet helps people talk to others _____ the world\"?"), ["around", "shy", "fun", "touch"], "A", "الكلمة الموجّهة المناسبة للتعبير عن أنحاء العالم هي " + ltr("around the world") + ".");
  tf(7, RW_L1, RW_WS1, "7- According to the paragraph, the internet makes it hard for shy people to talk to others.", false, "العبارة خاطئة (" + ltr("False") + ")؛ النص يذكر أنه يساعد الأشخاص الخجولين على الشعور بالراحة عند التحدث مع الآخرين.");
  tf(7, RW_L1, RW_WS1, "8- People can share photos and play games online.", true, "العبارة صحيحة (" + ltr("True") + ")؛ ورد هذا النشاط نصاً في الجملة الثالثة من الفقرة.");

  // Lesson 2: U2 Writing (8)
  mcq(7, RW_L2, RW_WS2, PASSAGE_INS, ltr("1- What kind of crime was the famous crime in Saudi Arabia?"), ["A big money-theft case", "A car-racing case", "A school exam case", "A traffic fine case"], "A", "ورد في الجملة الأولى: " + ltr("was a big money-theft case."));
  mcq(7, RW_L2, RW_WS2, PASSAGE_INS, ltr("2- What did the group of people try to steal?"), ["A large amount of cash", "An old painting", "A small bicycle", "A gold watch"], "A", "ورد نصاً: " + ltr("A group of people tried to steal a large amount of cash."));
  mcq(7, RW_L2, RW_WS2, PASSAGE_INS, ltr("3- How did the police work to find them?"), ["They worked fast", "They worked slowly", "They waited a year", "They did nothing"], "A", "ورد في النص: " + ltr("The police worked fast to find them."));
  mcq(7, RW_L2, RW_WS2, PASSAGE_INS, ltr("4- What happened to the people who did the crime?"), ["The police caught them", "They escaped abroad", "They moved to another city", "They returned the cash later"], "A", "ورد نصاً: " + ltr("They caught the people who did it."));
  mcq(7, RW_L2, RW_WS2, PASSAGE_INS, ltr("5- Why did the case become well known?"), ["Because it was solved quickly", "Because nobody knew about it", "Because it took ten years", "Because the police gave up"], "A", "السبب المذكور في الجملة الأخيرة هو " + ltr("because it was solved quickly."));
  mcq(7, RW_L2, RW_WS2, "Choose the correct grammar form:", ltr("6- In \"it was solved quickly\", the verb \"was solved\" is in the:"), ["Past Simple Passive", "Present Simple Active", "Future Progressive", "Present Perfect Active"], "A", "التركيب " + ltr("was + V3 (solved)") + " هو صيغة المبني للمجهول في الماضي البسيط.");
  tf(7, RW_L2, RW_WS2, "7- The criminals escaped and the case was never solved.", false, "العبارة خاطئة (" + ltr("False") + ")؛ الشرطة قبضت عليهم وحُلّت القضية بسرعة.");
  tf(7, RW_L2, RW_WS2, "8- A group of people tried to steal a large amount of cash.", true, "العبارة صحيحة (" + ltr("True") + ")؛ هذه هي الجملة الثانية في القطعة.");

  // Lesson 3: Face-to-Face vs. Online Learning (10)
  mcq(7, RW_L3, RW_WS3, PASSAGE_INS, ltr("1- What is the main idea of the passage?"), ["Comparing face-to-face and online learning", "How to build a school classroom", "The history of teachers and friends", "Why studying at home is harmful"], "A", "النص يقارن بين مزايا التعلم الحضوري والتعلم عن بُعد ويخلص إلى أن كليهما مفيد لاحتياجات مختلفة.");
  mcq(7, RW_L3, RW_WS3, PASSAGE_INS, ltr("2- How does face-to-face learning help students?"), ["It helps them study alone at midnight", "It helps them learn directly in class with teachers and friends", "It offers comfort at home", "It removes the need for teachers"], "B", "ورد نصاً في الجملة الأولى: " + ltr("helps students learn directly in class with teachers and friends."));
  mcq(7, RW_L3, RW_WS3, PASSAGE_INS, ltr("3- According to the passage, what makes focusing easier?"), ["Face to face learning", "Studying anytime", "Comfort at home", "Online tests"], "A", "الضمير " + ltr("It") + " في جملة " + ltr("It makes focusing easier") + " يعود على " + ltr("Face to face learning."));
  mcq(7, RW_L3, RW_WS3, PASSAGE_INS, ltr("4- What two benefits does online learning offer?"), ["Teachers and friends", "Classrooms and noise", "Time flexibility and comfort at home", "Easier focusing and strict schedules"], "C", "ورد نصاً في النص: " + ltr("online learning offers time flexibility and comfort at home."));
  mcq(7, RW_L3, RW_WS3, PASSAGE_INS, ltr("5- When can students study with online learning?"), ["Only at 9:00 a.m.", "Only on weekends", "Only inside class", "Anytime"], "D", "ورد نصاً في النص: " + ltr("Students can study anytime."));
  mcq(7, RW_L3, RW_WS3, "Choose the correct linking word meaning:", ltr("6- The linking word \"However\" in the passage expresses:"), ["Addition", "Contrast", "Result", "Example"], "B", ltr("However") + " أداة ربط للتناقض والمقابلة (" + ltr("contrast") + ") بين التعلم الحضوري والتعلم الإلكتروني.");
  mcq(7, RW_L3, RW_WS3, "Choose the correct linking word meaning:", ltr("7- The phrase \"In conclusion\" is used to:"), ["Introduce a new opposite topic", "Ask a question", "Summarize and end the paragraph", "Give a first detail"], "C", "عبارة " + ltr("In conclusion") + " تُستخدم في نهاية الفقرة لتلخيص الفكرة وختمها.");
  mcq(7, RW_L3, RW_WS3, PASSAGE_INS, ltr("8- What is the writer's conclusion about both education types?"), ["Both are useful and important for different needs", "Only online learning is important", "Only face-to-face learning is useful", "Neither type helps students focus"], "A", "ختم الكاتب النص بقوله: " + ltr("both education types are useful and important for different needs."));
  tf(7, RW_L3, RW_WS3, "9- Online learning helps students learn directly in class with teachers and friends.", false, "العبارة خاطئة (" + ltr("False") + ")؛ التعلم الذي يتم مباشرة في الفصل مع المعلمين والأصدقاء هو التعلم الحضوري (" + ltr("Face to face learning") + ") وليس التعلم عن بُعد.");
  tf(7, RW_L3, RW_WS3, "10- Both face-to-face learning and online learning are useful for different needs.", true, "العبارة صحيحة (" + ltr("True") + ")؛ هذا هو الاستنتاج الذي ورد في الجملة الأخيرة من القطعة.");

  window.SUBJECTS = window.SUBJECTS || {};
  window.SUBJECTS.english = {
    id: "english",
    name: "لغة إنجليزية (MG 2.1)",
    subtitle: "Units 1–6 & Writing · MG 2.1",
    chapters: CHAPTERS,
    questions: Q
  };
})();
