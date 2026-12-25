// 零基础英语语法完全教程（上半部：第 0 章 ~ 第 3 章，共 18 节深度精讲）
window.NCE.registerGrammarCourse([
  // ==================== 第 0 章：零基础入门（先认识零件，再造句） ====================
  {
    id: "0-1",
    chapter: "第 0 章 · 零基础入门",
    bookRef: "绝对零基础必看",
    title: "0.1 英语十大词性白话扫盲",
    intro: "学语法最怕一上来就被“名词、副词、介词”这些词吓晕。其实英语词性就像拼乐高的零件——每种词性都有固定分工。先分清词性，后面学时态和从句才不会乱。",
    sections: [
      {
        heading: "十大词性一张表看懂（先重点记前 7 个核心词性）",
        text: "字典里单词后面的 n. / v. / adj. / adv. 就是词性缩写，它们决定了这个词能放在句子的哪个位置：",
        table: {
          headers: ["词性", "缩写", "一句话人话解释", "常见例子"],
          rows: [
            ["名词", "n.", "人、物、地点或抽象概念的名字", "book, cat, London, love, time"],
            ["代词", "pron.", "代替名词，避免一直重复同一个名字", "I, you, he, she, it, this, mine"],
            ["动词", "v.", "表示“动作”或“状态”，是句子的发动机", "run, eat, think, is, have"],
            ["形容词", "adj.", "专门用来修饰【名词】，翻译成“……的”", "big, happy, red, interesting"],
            ["副词", "adv.", "修饰动词/形容词/整句，常翻译成“……地”", "quickly, very, always, here"],
            ["介词", "prep.", "表达时间/地点/方式关系，后面必须接名词", "in, on, at, for, with, about"],
            ["连词", "conj.", "胶水！把两个词或两个句子粘在一起", "and, but, or, because, if, when"],
            ["冠词", "art.", "名词前面的小帽子，只有 3 个词", "a, an, the"],
            ["数词", "num.", "表示数量（基数词）或顺序（序数词）", "one, two, first, second"],
            ["感叹词", "int.", "表达喜怒哀乐的语气词", "Oh!, Wow!, Ouch!"]
          ]
        }
      },
      {
        heading: "零基础最容易踩的 1 个大坑：一个英文词经常有多个词性",
        text: "比如 water 当名词是“水”，当动词是“浇水”；book 当名词是“书”，当动词是“预订”。所以看单词一定要结合它在句子里的位置，不要死记唯一词性。"
      }
    ],
    mistakes: [
      {
        wrong: "She speaks English very good.",
        right: "She speaks English very well.",
        why: "good 是形容词（修饰名词，如 a good girl）；修饰动词 speaks（说得好）必须用副词 well。"
      },
      {
        wrong: "I very like music.",
        right: "I like music very much.",
        why: "英文的 very 不能直接修饰普通动词 like，要说 like ... very much。"
      }
    ],
    examples: [
      ["A clever dog runs quickly in the park.", "一只聪明的狗在公园里快速奔跑。（冠+形+名+动+副+介+冠+名）"],
      ["Please water the flowers every morning.", "请每天早上给花浇水。（这里 water 是动词）"],
      ["I want to book a quiet room.", "我想预订一间安静的房间。（这里 book 是动词）"]
    ],
    quiz: [
      {
        q: "句子 “He runs very ____.” 中应该填哪一个词修饰动词 runs？",
        options: ["quick", "quickly", "quickness", "quicker"],
        answer: 1,
        explain: "runs 是动词，修饰动词必须用副词，quickly 是副词（快速地），quick 是形容词。"
      },
      {
        q: "在 “There is a book on the desk.” 中，on 属于什么词性？",
        options: ["动词 (v.)", "形容词 (adj.)", "介词 (prep.)", "连词 (conj.)"],
        answer: 2,
        explain: "on 表示空间位置关系“在……上面”，后面接名词 the desk，是典型的介词。"
      }
    ]
  },
  {
    id: "0-2",
    chapter: "第 0 章 · 零基础入门",
    bookRef: "绝对零基础必看",
    title: "0.2 彻底搞懂句子成分：主谓宾定状补",
    intro: "如果说词性是“零件的类型”（比如螺丝、齿轮），那句子成分就是“零件装到车上后担任的岗位”。搞懂这 8 个岗位，你就能秒懂吴应时老师课本里的全部语法符号！",
    sections: [
      {
        heading: "用一句话秒懂 8 大句子成分",
        text: "想象一个场景：“昨天，我那个聪明的弟弟在家里吃掉了一个又红又大的苹果。” 每个部分在英文里都对应固定岗位：",
        table: {
          headers: ["成分", "吴应时符号", "负责干什么？", "示例（粗体部分）"],
          rows: [
            ["主语 (S)", "双横线", "句子讲的“主角”是谁（谁发出动作）", "【Tom】 bought a car."],
            ["谓语 (V)", "波浪线", "主角干了什么动作（全句唯一的核心动词）", "Tom 【bought】 a car."],
            ["宾语 (O)", "单横线", "动作承受的对象（动了谁？）", "Tom bought 【a car】."],
            ["系动词", "波浪线", "连接主语和状态的桥梁（be / 感官 / 变化）", "The soup 【tastes】 good."],
            ["表语 (P)", "虚线", "跟在系动词后面，说明主语“是什么/怎么样”", "The soup tastes 【good】."],
            ["定语", "( 圆括号 )", "给【名词】加限定/修饰（……的）", "He bought a 【red】 car."],
            ["状语", "[ 中括号 ]", "补充时间、地点、方式、原因、程度等背景", "Tom bought a car 【yesterday】."],
            ["补语 (C)", "< 尖括号 >", "补充说明宾语或主语的状态/结果", "The news made me 【happy】."]
          ]
        }
      },
      {
        heading: "零基础核心铁律：中英文语序最大的区别！",
        text: "中文喜欢把时间、地点放在动词前面（“我昨天在公园看到一只狗”）；英文习惯先把**主干（谁干了什么）**说出来，再把**地点、时间**放句尾：I saw a dog（主干）in the park（地点）yesterday（时间）！"
      }
    ],
    mistakes: [
      {
        wrong: "I yesterday in the park met Tom.",
        right: "I met Tom in the park yesterday.",
        why: "英文不要把时间、地点插在主语和动词中间，先说主干 I met Tom，再按“地点 + 时间”放后面。"
      },
      {
        wrong: "He is work in a bank.",
        right: "He works in a bank.",
        why: "一个简单句只能有一个谓语动词！is 和 work 都是动词，不能直接堆在一起。"
      }
    ],
    examples: [
      ["(The young) man ate (a big) apple [at home] [yesterday].", "那个年轻男子昨天在家吃了一个大苹果。（主干：man ate apple）"],
      ["The play was [very] interesting.", "这场戏非常有趣。（主语 + 系动词 + 表语）"],
      ["They painted the wall <white>.", "他们把墙刷成了白色。（white 补充说明宾语 wall 的结果，叫宾补）"]
    ],
    quiz: [
      {
        q: "句子 “Last week I went to the theatre.” 中，“Last week” 充当什么成分？",
        options: ["主语", "宾语", "时间状语", "定语"],
        answer: 2,
        explain: "Last week 说明动作发生的时间背景，是时间状语；真正的主语是 I，谓语是 went。"
      },
      {
        q: "哪一句的语序最符合英文习惯？",
        options: ["I every day study English at home.", "I study English at home every day.", "I at home every day study English.", "Every day I at home study English."],
        answer: 1,
        explain: "英文先出主干 I study English，再把地点状语 at home 和时间状语 every day 放在后面。"
      }
    ]
  },
  {
    id: "0-3",
    chapter: "第 0 章 · 零基础入门",
    bookRef: "第 1 册核心",
    title: "0.3 be 动词（am / is / are / was / were）完全用法",
    intro: "英文句子没有动词就活不了。中文里说“我很高”“她很漂亮”不需要动词，但英文里必须塞进一个 be 动词（am / is / are）当胶水，把主语和后面的形容词、名词、地点粘起来！",
    sections: [
      {
        heading: "be 动词变形总表（现在时 & 过去时）",
        text: "记住童年神口诀：**我用 am，你用 are，is 连着他她它；单数一律用 is，复数全部都用 are！** 变成过去时更简单：am / is → was，are → were。",
        table: {
          headers: ["主语", "现在时", "过去时", "否定缩写（现在 / 过去）"],
          rows: [
            ["I（我）", "am (I'm)", "was", "am not (I'm not) / wasn't"],
            ["He / She / It / 单数名词", "is (He's)", "was", "isn't / wasn't"],
            ["You / We / They / 复数名词", "are (You're)", "were", "aren't / weren't"]
          ]
        }
      },
      {
        heading: "be 动词句子的三大变形（超简单，不用借 do！）",
        text: "只要句子里有 be 动词，变否定和变疑问都不需要找外援：\n• **变否定**：直接在 be 后面加 not（He is tired → He is not tired.）\n• **变一般疑问句**：直接把 be 提前到句首（He is tired → Is he tired?）"
      }
    ],
    mistakes: [
      {
        wrong: "I very tired today.",
        right: "I am very tired today.",
        why: "tired 是形容词，不能直接当谓语，必须加上 be 动词 am 构成“主系表”结构。"
      },
      {
        wrong: "Are you come from China?",
        right: "Do you come from China? / Are you from China?",
        why: "come 是实义动词，不能和 are 直接连用！要么用助动词 Do，要么去掉 come 直接用 Are you from...。"
      }
    ],
    examples: [
      ["Excuse me! Is this your handbag?", "对不起！这是您的手提包吗？（把 is 提到句首构成疑问）"],
      ["They weren't at home last night.", "他们昨晚不在家。（复数过去时否定 weren't）"],
      ["The soup is too hot to drink.", "这汤太烫了没法喝。"]
    ],
    quiz: [
      {
        q: "“她昨天很开心。” 正确的英文是：",
        options: ["She very happy yesterday.", "She is very happy yesterday.", "She was very happy yesterday.", "She were very happy yesterday."],
        answer: 2,
        explain: "时间是 yesterday（过去），主语是第三人称单数 She，所以 be 动词用 was。"
      },
      {
        q: "把 “My parents are teachers.” 变成一般疑问句，正确的是：",
        options: ["Do your parents teachers?", "Are your parents teachers?", "Is your parents teachers?", "Your parents are teachers?"],
        answer: 1,
        explain: "含 be 动词的句子变疑问句，直接把 be 动词 are 提到主语前即可。"
      }
    ]
  },
  {
    id: "0-4",
    chapter: "第 0 章 · 零基础入门",
    bookRef: "第 1 册核心",
    title: "0.4 实义动词怎么变否定和疑问？（助动词 do / does / did）",
    intro: "这是零基础最容易懵的地方：为什么 be 动词可以直接加 not，但像 like、go、eat 这种“干活的实义动词”却不能说 I like not / Go you？因为英文规定：实义动词自己不能扛否定和提问，必须请“保安”——助动词 do / does / did 来帮忙！",
    sections: [
      {
        heading: "助动词三兄弟的分工与铁律",
        text: "记住一个超级铁律（照妖镜原则）：**只要助动词 does 或 did 一出场，后面的实义动词立刻打回原形！**（三单的 -s 和过去式都已经转移到 does / did 身上了，绝对不要重复变！）",
        table: {
          headers: ["时态与主语", "助动词", "否定句公式", "一般疑问句公式"],
          rows: [
            ["一般现在时（I/you/we/they/复数）", "do", "主语 + don't + 动词原形", "Do + 主语 + 动词原形...?"],
            ["一般现在时（he/she/it/单数）", "does", "主语 + doesn't + 动词原形", "Does + 主语 + 动词原形...?"],
            ["一般过去时（所有人称通用！）", "did", "主语 + didn't + 动词原形", "Did + 主语 + 动词原形...?"]
          ]
        }
      },
      {
        heading: "一口气对比 3 组变化，彻底打通",
        text: "• 肯定：She likes coffee. → 否定：She doesn't like coffee.（注意 likes 变回 like！）→ 疑问：Does she like coffee?\n• 肯定：I went to the theatre. → 否定：I didn't go to the theatre.（注意 went 变回 go！）→ 疑问：Did you go to the theatre?"
      }
    ],
    mistakes: [
      {
        wrong: "He doesn't likes coffee.",
        right: "He doesn't like coffee.",
        why: "照妖镜原则！does 已经带走了第三人称单数标记，后面的 like 必须还原成原形。"
      },
      {
        wrong: "Did you went to school yesterday?",
        right: "Did you go to school yesterday?",
        why: "did 已经表达了“过去”，后面的动词必须变回原形 go，不能再用过去式 went！"
      }
    ],
    examples: [
      ["I did not enjoy the play at all.", "我一点也不喜欢这场戏。（新概念 2 第 1 课原句变形）"],
      ["Does your brother live in Beijing?", "你哥哥住在北京吗？"],
      ["They don't pay any attention to the noise.", "他们根本不理会那些噪音。"]
    ],
    quiz: [
      {
        q: "“他昨天没看电视。” 正确的英文是：",
        options: ["He didn't watched TV yesterday.", "He wasn't watch TV yesterday.", "He didn't watch TV yesterday.", "He doesn't watch TV yesterday."],
        answer: 2,
        explain: "过去时实义动词否定用 didn't + 动词原形 watch。"
      },
      {
        q: "“玛丽每天喝牛奶吗？” 正确的英文是：",
        options: ["Does Mary drinks milk every day?", "Is Mary drink milk every day?", "Do Mary drink milk every day?", "Does Mary drink milk every day?"],
        answer: 3,
        explain: "Mary 是第三人称单数，一般现在时疑问用 Does + 主语 + 动词原形 drink。"
      }
    ]
  },

  // ==================== 第 1 章：简单句的 5 根骨架 ====================
  {
    id: "1-1",
    chapter: "第 1 章 · 简单句骨架",
    bookRef: "第 1–2 册核心",
    title: "1.1 五大基本句型（所有长难句的终极母体）",
    intro: "英文哪怕写到 50 个词，把定语、状语、从句全剥掉，剩下的主干永远逃不出这 5 种固定结构。区分这 5 种结构的核心，只取决于【动词需不需要对象】！",
    sections: [
      {
        heading: "五大句型全景对照表",
        text: "按动词后面跟的东西从 0 个到 2 个，逻辑一目了然：",
        table: {
          headers: ["句型代码", "中文名", "动词特点", "经典例句与拆解"],
          rows: [
            ["S + V", "主谓", "不及物动词（自己就能把意思说完）", "The sun 【rose】. / Birds 【fly】."],
            ["S + V + P", "主系表", "系动词（be/look/feel/get/become）", "The play 【was】 【interesting】."],
            ["S + V + O", "主谓宾", "及物动词（必须接 1 个动作对象）", "I 【enjoyed】 【the movie】."],
            ["S + V + IO + DO", "主谓双宾", "“给/送/教/买”类动词（接人 + 接物）", "He 【gave】 【me】 【a book】."],
            ["S + V + O + C", "主谓宾补", "接宾语 + 补充说明宾语怎么样", "The news 【made】 【me】 【happy】."]
          ]
        }
      },
      {
        heading: "一秒区分「双宾（SVOO）」和「宾补（SVOC）」",
        text: "在动词后面的两个成分中间加一个 **is / are** 读读看：\n• He gave me a book → 试读 me is a book（我是书？逻辑荒唐！）→ **双宾语**。\n• He made me happy → 试读 I am happy（我开心！逻辑通顺！）→ **宾语补足语**。"
      }
    ],
    mistakes: [
      {
        wrong: "Please listen me carefully.",
        right: "Please listen to me carefully.",
        why: "listen 是不及物动词（S+V），不能直接跟宾语 me，必须加介词 to 搭桥！同理还有 look at, arrive at/in, wait for。"
      },
      {
        wrong: "The food smells wonderfully.",
        right: "The food smells wonderful.",
        why: "感官系动词（look, sound, smell, taste, feel）后面接的是表语，必须用形容词 wonderful，不能用副词 wonderfully！"
      }
    ],
    examples: [
      ["She sent me a postcard from Italy.", "她从意大利给我寄了一张明信片。（SVOO 双宾语）"],
      ["We elected Tom monitor of our class.", "我们选汤姆当班长。（SVOC，Tom is monitor 通顺！）"],
      ["The weather is getting warmer and warmer.", "天气正变得越来越暖和。（SVP，get 是变化类系动词）"]
    ],
    quiz: [
      {
        q: "句子 “We call the little dog Lucky.” 属于五大基本句型中的哪一种？",
        options: ["主谓 (SV)", "主系表 (SVP)", "主谓双宾 (SVOO)", "主谓宾补 (SVOC)"],
        answer: 3,
        explain: "试在两个成分间加 is：The little dog is Lucky（逻辑通顺！），说明 Lucky 补充说明 dog 的名字，是宾语补足语（SVOC）。"
      },
      {
        q: "“这首歌听起来很优美。” 正确的是：",
        options: ["This song sounds beautifully.", "This song sounds beautiful.", "This song is sound beautiful.", "This song listens beautiful."],
        answer: 1,
        explain: "sound（听起来）是系动词，后面直接接形容词 beautiful 作表语。"
      }
    ]
  },
  {
    id: "1-2",
    chapter: "第 1 章 · 简单句骨架",
    bookRef: "第 1 册核心",
    title: "1.2 There be 存在句 vs have（“有”的两种说法）",
    intro: "中文里“桌子上有一本书”和“我有一本书”都用“有”，但英文分得清清楚楚：**客观存在（某处有）用 There be，所属拥有（某人有）用 have**，绝对不能混用！",
    sections: [
      {
        heading: "There be 的核心规律与就近原则",
        text: "There 只是个占位置的“引路词”，be 动词的单复数看**紧跟在它后面的第一个名词**（就近原则）：",
        table: {
          headers: ["类型", "结构", "例句"],
          rows: [
            ["现在有", "There is / are ...", "There is an apple and two bananas on the plate."],
            ["过去有", "There was / were ...", "There were many people in the shop yesterday."],
            ["将来有", "There will be / is going to be ...", "There will be a heavy rain tonight."],
            ["过去常有", "There used to be ...", "There used to be a river near the village."]
          ]
        }
      }
    ],
    mistakes: [
      {
        wrong: "There have many students in the classroom.",
        right: "There are many students in the classroom.",
        why: "中国学生头号高频错！There 后面只能接 be 动词（或其变形），绝不能写 There have / There has！"
      },
      {
        wrong: "There is going to have a concert tonight.",
        right: "There is going to be a concert tonight.",
        why: "There be 的将来时依然要保留 be，不能把 be 换成 have。"
      }
    ],
    examples: [
      ["There isn't any milk left in the fridge.", "冰箱里一点牛奶也没剩了。（milk 不可数，用 isn't）"],
      ["Is there a subway station near here?", "这附近有地铁站吗？"],
      ["There are two pens and a notebook in my bag.", "我包里有两支笔和一个笔记本。（紧跟的是复数 two pens，用 are）"]
    ],
    quiz: [
      {
        q: "“明天将有一场足球赛。” 正确的表达是：",
        options: ["Tomorrow will have a football match.", "There will have a football match tomorrow.", "There will be a football match tomorrow.", "There is a football match tomorrow."],
        answer: 2,
        explain: "客观存在“将有……”用 There will be ...，不要把时间作主语写 Tomorrow will have。"
      },
      {
        q: "There ____ a desk and four chairs in the room.",
        options: ["is", "are", "have", "be"],
        answer: 0,
        explain: "遵循就近原则，紧跟在 be 后面的是单数 a desk，所以用 is。"
      }
    ]
  },
  {
    id: "1-3",
    chapter: "第 1 章 · 简单句骨架",
    bookRef: "第 1–2 册",
    title: "1.3 特殊疑问句、感叹句与祈使句",
    intro: "除了回答 Yes/No 的一般疑问句，日常最常用的是问具体信息的特殊疑问句（Wh-词）、表达强烈情绪的感叹句（What/How），以及发指令的祈使句。",
    sections: [
      {
        heading: "特殊疑问词速查（记住：疑问词 + 一般疑问句语序！）",
        text: "除疑问词本身当主语外，所有特殊疑问句都遵守：**疑问词 + be/助动词/情态动词 + 主语 + 动词...？**",
        table: {
          headers: ["疑问词", "问什么", "例句"],
          rows: [
            ["What / Which", "什么 / 哪一个", "What do you do? / Which color do you prefer?"],
            ["Who / Whose", "谁 / 谁的", "Who broke the window? / Whose bag is this?"],
            ["When / Where / Why", "何时 / 何地 / 为何", "Where did you buy this coat?"],
            ["How / How many / How much", "怎样 / 多少（可数/不可数与价格）", "How much is this? / How many books do you have?"],
            ["How long / How often / How soon", "多久 / 多久一次 / 再过多久", "How often do you exercise?"]
          ]
        }
      },
      {
        heading: "感叹句一秒判断口诀（What 管名词，How 管形副）",
        text: "把感叹句后面的“主语 + 谓语”遮住，看剩下的**最后一个词**：\n• 是**名词** → 用 **What**（What a lovely dog [it is]! / What fine weather [it is]!）\n• 是**形容词或副词** → 用 **How**（How lovely [the dog is]! / How fast [he runs]!）"
      }
    ],
    mistakes: [
      {
        wrong: "What a bad weather it is!",
        right: "What bad weather it is!",
        why: "weather（天气）是不可数名词，前面绝对不能加 a！"
      },
      {
        wrong: "How long will he come back?",
        right: "How soon will he come back?",
        why: "问“还要多久才回来（将来的时间点，常答 in two days）”用 How soon；How long 问持续了多长时间（常答 for two days）。"
      }
    ],
    examples: [
      ["How often do you review your notes?", "你多久复习一次笔记？"],
      ["What an exciting trip we had!", "我们度过了一次多么激动人心的旅行啊！"],
      ["Work hard, and you will pass the exam.", "努力学习，你就会通过考试。（祈使句 + and + 陈述句）"]
    ],
    quiz: [
      {
        q: "“____ useful advice he gave us!” 空格处应填：",
        options: ["What a", "What an", "What", "How"],
        answer: 2,
        explain: "遮掉主谓 he gave us，核心词是名词 advice，所以用 What；又因为 advice 是不可数名词，不能加 a/an，选 What！"
      },
      {
        q: "“这件衬衫多少钱？” 正确提问是：",
        options: ["How many is this shirt?", "How much is this shirt?", "What money is this shirt?", "How expensive is this shirt?"],
        answer: 1,
        explain: "询问价格固定用 How much is/are ...?"
      }
    ]
  },
  {
    id: "1-4",
    chapter: "第 1 章 · 简单句骨架",
    bookRef: "第 1–2 册",
    title: "1.4 It 的三大实用句型（天气时间 + 形式主语 + 形式宾语）",
    intro: "英文里的 it 不只代表“动物/物体”，它还是个万能“替身演员”：用来聊天气时间、或者替超长的主语/宾语先占个坑，让句子不显得头重脚轻。",
    sections: [
      {
        heading: "It 的 3 大核心高频模板（背下来直接套用）",
        text: "这几个句型在新概念 1–4 册和日常口语中出现频率极高：",
        table: {
          headers: ["用法", "万能模板", "例子"],
          rows: [
            ["天气/时间/距离", "It is + 天气/时间/距离", "It's Sunday. / It's raining. / It's 5 miles away."],
            ["花费时间", "It takes sb. + 时间 + to do sth.", "It takes me 20 minutes to walk to work."],
            ["形式主语（物）", "It is + adj. + for sb. + to do sth.", "It is important for us to read every day."],
            ["形式主语（人品）", "It is + adj. + of sb. + to do sth.", "It is very kind of you to help me."],
            ["形式宾语", "find / think / make + it + adj. + to do", "I find it easy to memorize sentences."]
          ]
        }
      }
    ],
    mistakes: [
      {
        wrong: "Today is very cold.",
        right: "It is very cold today.",
        why: "英语描述天气习惯用 It 作主语，把 today 放句尾作时间状语更地道。"
      },
      {
        wrong: "I think that is necessary to learn grammar.",
        right: "I think it necessary to learn grammar.",
        why: "不定式 to learn grammar 作宾语时，必须用 it 作形式宾语占位，不能用 that。"
      }
    ],
    examples: [
      ["It was Sunday, and I never get up early on Sundays.", "那天是星期天，而我星期天从不早起。（新概念 2 第 2 课）"],
      ["It takes a lot of patience to master a foreign language.", "掌握一门外语需要很大的耐心。"],
      ["It was foolish of him to turn down the offer.", "他拒绝那份工作邀请真是太傻了。（foolish 评价人品，用 of）"]
    ],
    quiz: [
      {
        q: "“对我来说记住这么多词很难。” 哪一句最地道？",
        options: ["It is hard of me to remember so many words.", "It is hard for me to remember so many words.", "That is hard for me to remember so many words.", "Remember so many words is hard to me."],
        answer: 1,
        explain: "hard 形容“记单词这件事”的性质而非人的品质，所以用 It is + adj. + for sb. + to do sth.。"
      },
      {
        q: "“每天坐地铁上班花了我半小时。” 正确的结构是：",
        options: ["It spends me half an hour to go to work by subway.", "It takes me half an hour to go to work by subway.", "I take half an hour to go to work by subway.", "It costs me half an hour going to work."],
        answer: 1,
        explain: "固定搭配：It takes sb. + 时间 + to do sth.（spend 的主语必须是人，且接 doing）。"
      }
    ]
  },

  // ==================== 第 2 章：词法核心（名词、代词、冠词、修饰词、介词） ====================
  {
    id: "2-1",
    chapter: "第 2 章 · 词法核心",
    bookRef: "第 1 册核心",
    title: "2.1 名词：可数/不可数、复数规则与所有格",
    intro: "中文说“一本书、两本书、很多水”名词本身都不变，但英文名词有“能数清（可数）”和“数不清（不可数）”的严格界限。最核心规则：**单个可数名词绝不能裸奔**（前面必须带 a/an/the/my/this 之一，或者变成复数）。",
    sections: [
      {
        heading: "可数名词变复数 5 条规则 + 高频不规则",
        text: "大部分直接加 -s，少数按词尾变化：",
        table: {
          headers: ["规律", "变化方法", "例子"],
          rows: [
            ["一般情况", "直接加 -s", "book → books, pen → pens"],
            ["s / x / ch / sh 结尾", "加 -es", "bus → buses, box → boxes, watch → watches"],
            ["辅音字母 + y 结尾", "变 y 为 i 加 -es", "city → cities, baby → babies（元音+y 直接加 s：boy → boys）"],
            ["f / fe 结尾", "多变 f/fe 为 v 加 -es", "knife → knives, leaf → leaves, wife → wives"],
            ["常见不规则复数", "单独记忆", "man→men, woman→women, child→children, foot→feet, tooth→teeth, mouse→mice, sheep→sheep"]
          ]
        }
      },
      {
        heading: "中国学生最容易误加 -s 的 10 个高频不可数名词",
        text: "下面这些词在中文里好像能数，但在英文里**全是不可数名词（不能加 a，不能加 s，动词用单数）**：\n**advice（建议）、information（信息）、news（新闻）、furniture（家具）、luggage/baggage（行李）、equipment（设备）、progress（进步）、homework（作业）、weather（天气）、knowledge（知识）**。\n要表达数量时加量词：a piece of advice / two pieces of news。"
      }
    ],
    mistakes: [
      {
        wrong: "He gave me many useful informations and advices.",
        right: "He gave me a lot of useful information and advice.",
        why: "information 和 advice 都是不可数名词，既不能加 -s，也不能用 many 修饰（改用 much / a lot of）。"
      },
      {
        wrong: "I bought book yesterday.",
        right: "I bought a book yesterday.",
        why: "book 是可数名词单数，不能“裸奔”，必须加上冠词 a（或改成复数 books）。"
      }
    ],
    examples: [
      ["The children's toys are all over the floor.", "孩子们的玩具扔得满地都是。（不规则复数所有格加 's）"],
      ["This is a friend of my sister's.", "这是我姐姐的一位朋友。（双重所有格）"],
      ["She has made great progress in English.", "她的英语取得了很大进步。（progress 不可数，不加 a）"]
    ],
    quiz: [
      {
        q: "以下哪一句话完全正确？",
        options: ["What a good news!", "I have two luggages.", "Can you give me some advice?", "He bought many furnitures."],
        answer: 2,
        explain: "news、luggage、furniture、advice 都是不可数名词，不能加 a/s 或用 many 修饰；some 既可接可数复数也可接不可数名词，所以 C 正确。"
      },
      {
        q: "“教师办公室” 用英文所有格表示正确的是：",
        options: ["the teacher' office", "the teachers' office", "the teacher's' office", "teachers office"],
        answer: 1,
        explain: "以 -s 结尾的复数名词变所有格，只需在末尾直接加一撇 '，写作 teachers' office。"
      }
    ]
  },
  {
    id: "2-2",
    chapter: "第 2 章 · 词法核心",
    bookRef: "第 1–2 册",
    title: "2.2 代词完全对照表 & 高频易混不定代词",
    intro: "“我”在英文里居然有 I / me / my / mine / myself 五张面孔！其实非常简单：记住每个面孔对应的句子岗位，看一眼下面这张大表就能永久理清。",
    sections: [
      {
        heading: "人称代词五件套完整对照表",
        text: "口诀：**主语用主格，动介后面用宾格；后面有名词用形物代，后面没名词用名物代！**",
        table: {
          headers: ["主格（作主语）", "宾格（动/介后）", "形物代（+名词）", "名物代（独立用）", "反身代词（自己）"],
          rows: [
            ["I（我）", "me", "my", "mine", "myself"],
            ["you（你/你们）", "you", "your", "yours", "yourself / yourselves"],
            ["he（他）", "him", "his", "his", "himself"],
            ["she（她）", "her", "her", "hers", "herself"],
            ["it（它）", "it", "its", "its", "itself"],
            ["we（我们）", "us", "our", "ours", "ourselves"],
            ["they（他们）", "them", "their", "theirs", "themselves"]
          ]
        }
      },
      {
        heading: "4 组最常考混的不定代词",
        text: "• **a few / few**（接可数复数）vs **a little / little**（接不可数）：记住**有 a 就有（肯定“有一点”），没 a 就没（否定“几乎没有”）**。\n• **other / the other / another / others**：两者的“另一个”用 **the other**（one... the other...）；三者以上的“又一个”用 **another**；泛指“其他人/物”用 **others**。"
      }
    ],
    mistakes: [
      {
        wrong: "Between you and I, this plan won't work.",
        right: "Between you and me, this plan won't work.",
        why: "Between 是介词，介词后面一律要用宾格 me，不能用主格 I。"
      },
      {
        wrong: "This is mine phone.",
        right: "This is my phone. / This phone is mine.",
        why: "后面有名词 phone 必须用形容词性物主代词 my；mine 本身就已经包含名词了，不能再接 phone。"
      }
    ],
    examples: [
      ["He has two sons: one is a doctor, and the other is a teacher.", "他有两个儿子：一个是医生，另一个是老师。"],
      ["Don't worry, we still have a little time left.", "别担心，我们还剩一点时间。（a little 肯定）"],
      ["She taught herself Japanese by watching videos.", "她通过看视频自学了日语。（反身代词）"]
    ],
    quiz: [
      {
        q: "“这个杯子太小了，请再给我拿一个。” 应该用哪个词？",
        options: ["other", "the other", "another", "others"],
        answer: 2,
        explain: "在众多杯子中泛指“再拿一个/另一个”，用 another。"
      },
      {
        q: "“他几乎没有朋友，所以常常觉得孤单。” 空格填：He has ____ friends, so he often feels lonely.",
        options: ["a few", "few", "a little", "little"],
        answer: 1,
        explain: "friends 是可数复数（排除 little/a little）；句意强调“几乎没有（否定）”，不带 a，选 few。"
      }
    ]
  },
  {
    id: "2-3",
    chapter: "第 2 章 · 词法核心",
    bookRef: "第 1–2 册核心",
    title: "2.3 冠词（a / an / the / 零冠词）底层逻辑",
    intro: "中文里没有冠词，所以冠词是中国人最容易漏掉的小词。其实不用死背几十条零碎规则，抓住 3 条底层逻辑就能用对 95%！",
    sections: [
      {
        heading: "冠词 3 条底层铁律",
        text: "每次写到一个名词前，心里只问自己一个问题——**听话人知道我特指哪一个吗？**",
        table: {
          headers: ["冠词", "核心逻辑", "典型例子"],
          rows: [
            ["a / an（不定冠词）", "第一次提到、泛指“任意一个”（单数可数）", "I saw a dog yesterday.（你不知道哪只狗）"],
            ["the（定冠词）", "双方都知道特指的那个（前文提过 / 独一无二 / 最高级 / 序数词）", "The dog was very cute. / the sun / the best / the first"],
            ["零冠词（不加）", "泛指一类事物（复数或不可数）/ 三餐 / 球类 / 语言 / 学科", "I like cats. / have breakfast / play basketball / speak English"]
          ]
        }
      },
      {
        heading: "a 还是 an？看“音标”不看“字母”！",
        text: "很多初学者以为元音字母 a/e/i/o/u 开头就用 an，其实不对！要看**第一个发音是不是元音音素**：\n• **用 an**：an apple, an umbrella, **an hour**（h 不发音，读 /aʊə/）, **an honest boy**, **an MBA**\n• **用 a**：a book, **a university**（u 读 /juː/ 是辅音音素）, **a useful tool**, **a European country**"
      }
    ],
    mistakes: [
      {
        wrong: "He graduated from an university in Shanghai.",
        right: "He graduated from a university in Shanghai.",
        why: "university 的首音素是辅音 /j/（/ˌjuːnɪˈvɜːsəti/），不是元音，所以用 a！"
      },
      {
        wrong: "Let's play the basketball after the dinner.",
        right: "Let's play basketball after dinner.",
        why: "球类运动和一日三餐前通常不加 the（但西洋乐器前要加 the：play the piano）。"
      }
    ],
    examples: [
      ["Wait half an hour; the train will arrive soon.", "等半小时，火车马上就到。（an hour + 特指那班火车 the train）"],
      ["She plays the piano beautifully, and she also plays tennis.", "她钢琴弹得很美，也打网球。（乐器加 the，球类不加）"],
      ["Knowledge is power.", "知识就是力量。（抽象不可数名词泛指，零冠词）"]
    ],
    quiz: [
      {
        q: "“他是一个诚实的孩子。” 空格填：He is ____ honest boy.",
        options: ["a", "an", "the", "不填"],
        answer: 1,
        explain: "honest 里的 h 不发音，以元音音素 /ɒ/ 开头，泛指“一个”用 an。"
      },
      {
        q: "下列哪个短语中必须加 the？",
        options: ["play ____ football", "have ____ lunch", "play ____ guitar", "study ____ math"],
        answer: 2,
        explain: "演奏乐器（piano / guitar / violin）前必须加定冠词 the；球类、三餐、学科前用零冠词。"
      }
    ]
  },
  {
    id: "2-4",
    chapter: "第 2 章 · 词法核心",
    bookRef: "第 1–2 册",
    title: "2.4 形容词、副词与比较级/最高级变形全表",
    intro: "英文做比较不像中文加个“更”“最”就行，短词要在词尾变身（-er / -est），长词要在前面加 more / most。",
    sections: [
      {
        heading: "比较级 & 最高级变化规律（含必背不规则）",
        text: "记住一个判断标准：1 个音节（或少数以 y/er 结尾的 2 音节）加 -er/-est；多音节长词（beautiful, interesting, carefully）前加 more/most：",
        table: {
          headers: ["类型", "原级", "比较级（更……）", "最高级（最……）"],
          rows: [
            ["一般短词", "tall / fast", "taller / faster", "tallest / fastest"],
            ["重读闭音节双写", "big / hot / thin", "bigger / hotter / thinner", "biggest / hottest / thinnest"],
            ["辅音+y 变 i", "happy / easy", "happier / easier", "happiest / easiest"],
            ["多音节长词", "important / slowly", "more important / more slowly", "most important / most slowly"],
            ["不规则（必背！）", "good / well", "better", "best"],
            ["不规则（必背！）", "bad / ill", "worse", "worst"],
            ["不规则（必背！）", "many / much", "more", "most"],
            ["不规则（必背！）", "little / far", "less / farther(further)", "least / farthest(furthest)"]
          ]
        }
      },
      {
        heading: "4 个高频比较句型",
        text: "1. **A + be + 比较级 + than + B**：This room is bigger than that one.\n2. **as + 原级 + as**（和……一样）：He runs as fast as Tom.（否定：not as/so ... as）\n3. **the + 比较级..., the + 比较级...**（越……越……）：The harder you work, the luckier you get.\n4. **修饰比较级的程度副词**：用 **much / a lot / far / even / a little**，**绝不能用 very**！"
      }
    ],
    mistakes: [
      {
        wrong: "Today is very hotter than yesterday.",
        right: "Today is much hotter than yesterday.",
        why: "very 只能修饰原级（very hot），修饰比较级 hotter 必须用 much / a lot / far！"
      },
      {
        wrong: "She is more taller than her sister.",
        right: "She is taller than her sister.",
        why: "taller 本身已经是比较级，不能再叠加 more（双重比较级错误）。"
      }
    ],
    examples: [
      ["Joe's garden is the most beautiful one in the town.", "乔的花园是镇上最漂亮的。（新概念 2 第 8 课）"],
      ["This exercise is not as difficult as I thought.", "这个练习没有我想象的那么难。"],
      ["The earlier we start, the sooner we will finish.", "我们越早开始，就越早完成。"]
    ],
    quiz: [
      {
        q: "“这本书比那本书有趣得多。” 正确的是：",
        options: ["This book is very more interesting than that one.", "This book is much more interesting than that one.", "This book is much interestinger than that one.", "This book is most interesting than that one."],
        answer: 1,
        explain: "interesting 是多音节词，比较级为 more interesting；修饰比较级“……得多”用 much，不用 very。"
      },
      {
        q: "good 和 bad 的比较级分别是：",
        options: ["gooder / badder", "better / badder", "better / worse", "best / worst"],
        answer: 2,
        explain: "不规则变形：good → better → best；bad → worse → worst。"
      }
    ]
  },
  {
    id: "2-5",
    chapter: "第 2 章 · 词法核心",
    bookRef: "第 1–2 册核心",
    title: "2.5 介词全景图：时间、空间与常用关系",
    intro: "介词看着小，却是英文表达精准度的灵魂。千万别死背中文翻译，用**“画面感”**记住 at / on / in 的三层金字塔，一辈子不会混！",
    sections: [
      {
        heading: "at / on / in 时间与空间金字塔",
        text: "从最小的点到最大的立体范围，时间和空间的逻辑完全相通：",
        table: {
          headers: ["介词", "画面感", "时间用法", "空间用法"],
          rows: [
            ["at", "精确的一个“点”", "点钟/瞬间：at 7:00, at noon, at night", "具体点/小地点：at the door, at the station, at home"],
            ["on", "接触的一个“面/线”", "具体某一天（含某天早晚）：on Monday, on May 1st, on a cold morning", "贴在表面上：on the table, on the wall, on the bus"],
            ["in", "包在里面的“立体空间”", "月/季/年/世纪/泛指早晚：in July, in summer, in 2026, in the morning", "大地方/封闭空间内：in China, in Beijing, in the box"]
          ]
        }
      },
      {
        heading: "其他高频介词辨析",
        text: "• **for + 时间段**（持续多久：for 3 days）vs **since + 过去时间点**（自从某时起：since 2020）vs **in + 时间段**（将来“再过多久”：in 10 minutes）\n• **by + 时间点**（不晚于/截止到：by Friday）vs **until + 时间点**（一直持续到：until midnight）\n• **between**（两者之间）vs **among**（三者及以上之中）\n• **with**（用工具/带着：write with a pen）vs **by**（乘交通/通过方式：by train / by reading）"
      }
    ],
    mistakes: [
      {
        wrong: "He was born in May 5th, 2000.",
        right: "He was born on May 5th, 2000.",
        why: "只要具体到“某一天”（即使后面带年份，或具体到某一天的早上如 on a rainy morning），介词一律用 on！"
      },
      {
        wrong: "I will finish the task after two hours.",
        right: "I will finish the task in two hours.",
        why: "在将来时中表达“两小时之后（从现在算起）”，英文固定用 in + 时间段，不用 after。"
      }
    ],
    examples: [
      ["We met at the airport on a snowy morning in December.", "我们在十二月一个下雪的早晨于机场相遇。（一气呵成看清 at/on/in！）"],
      ["Please hand in your paper by 5 p.m.", "请在下午五点前交卷。"],
      ["The bank is right between the post office and the café.", "银行正好在邮局和咖啡馆之间。"]
    ],
    quiz: [
      {
        q: "“在一个寒冷的冬夜” 应该用哪个介词？____ a cold winter night",
        options: ["at", "in", "on", "by"],
        answer: 2,
        explain: "虽然泛指夜晚用 at night，但一旦加上修饰词特指“某一天的夜晚”，就像具体某一天一样，必须用 on！"
      },
      {
        q: "“火车将在 15 分钟后发车。” The train will leave ____ 15 minutes.",
        options: ["after", "for", "since", "in"],
        answer: 3,
        explain: "将来时中表示“从现在起再过多久”用 in + 时间段。"
      }
    ]
  },

  // ==================== 第 3 章：英语 12 核心时态（从时间轴彻底打通） ====================
  {
    id: "3-1",
    chapter: "第 3 章 · 英语核心时态",
    bookRef: "第 1–2 册总纲",
    title: "3.1 一张表打通英语时态：4 种时间 × 3 种状态",
    intro: "很多人听说英语有 16 种时态直接劝退。其实时态就是**“时间（什么时候）” × “状态（做到哪一步）”的排列组合**！常用核心的其实只有下面 8~10 个，看懂矩阵瞬间通透！",
    sections: [
      {
        heading: "核心时态全景矩阵（先收藏，后面 4 节逐个攻破）",
        text: "“时”决定动词的现在/过去/将来，“态”决定它是普通动作、正在进行（be + doing）还是已经完成（have + done）：",
        table: {
          headers: ["时间 \\ 状态", "一般态（事实/习惯）", "进行态（be + doing 正在）", "完成态（have + done 已完成/持续）"],
          rows: [
            ["现在", "一般现在时：do / does", "现在进行时：am/is/are doing", "现在完成时：have/has done"],
            ["过去", "一般过去时：did", "过去进行时：was/were doing", "过去完成时：had done"],
            ["将来", "一般将来时：will do", "将来进行时：will be doing", "将来完成时：will have done"],
            ["过去将来", "过去将来时：would do", "（极少用）", "（极少用）"]
          ]
        }
      },
      {
        heading: "最直观的记忆窍门：只要看 2 个公式就能拆解任何时态",
        text: "• 看到 **be + V-ing** → 一定是「进行」（正在做）\n• 看到 **have/has/had + V-ed(done)** → 一定是「完成」（做完了 / 持续到某刻）\n• 两者合体 **have/has + been + V-ing** → 就是「现在完成进行时」（从过去一直做到现在，还没停！）"
      }
    ],
    mistakes: [
      {
        wrong: "Yesterday I go to see a movie.",
        right: "Yesterday I went to see a movie.",
        why: "中文靠时间词“昨天”表过去，动词不变；英文不仅要有时间词，**动词本身也必须同步变时态**（go → went）！"
      }
    ],
    examples: [
      ["I read English every day. / I am reading now. / I have read 10 pages.", "我每天读英语。/ 我现在正在读。/ 我已经读了 10 页。（同一动词的 3 种状态）"],
      ["He worked here in 2022. / He was working at 9 a.m. / He had worked before.", "他 2022 年在这工作。/ 他早上九点正在工作。/ 他之前已经工作过了。"]
    ],
    quiz: [
      {
        q: "只要在句子里看到 “was / were + V-ing”，它一定属于什么时态？",
        options: ["一般过去时", "过去进行时", "过去完成时", "现在进行时"],
        answer: 1,
        explain: "was/were 表示时间在“过去”，be + V-ing 表示状态是“进行”，合起来就是过去进行时！"
      },
      {
        q: "“had + 过去分词（done）” 表达的是什么时态？",
        options: ["一般过去时", "现在完成时", "过去完成时", "将来完成时"],
        answer: 2,
        explain: "had 是 have 的过去式，表示“过去的完成”，即过去完成时（过去的过去）。"
      }
    ]
  },
  {
    id: "3-2",
    chapter: "第 3 章 · 英语核心时态",
    bookRef: "第 1 册核心",
    title: "3.2 三大一般时：一般现在 / 一般过去 / 一般将来",
    intro: "日常说话 70% 都在用这三个最基本的时态。零基础只需重点记住两件事：**三单加 s**，以及**时间/条件从句里的主将从现**。",
    sections: [
      {
        heading: "三大一般时对比与变化规则",
        text: "动词在一般现在时第三人称单数（he/she/it）时要加 -s/-es（变化规律跟名词变复数几乎一样：go→goes, watch→watches, study→studies, have→has）：",
        table: {
          headers: ["时态", "核心用法", "常见信号词", "例句"],
          rows: [
            ["一般现在时", "习惯、客观真理、时刻表、主将从现", "always, usually, often, every day", "She drinks coffee every morning."],
            ["一般过去时", "纯粹发生在过去的动作（与现在无关）", "yesterday, last week, ...ago, in 2020", "I bought this coat last winter."],
            ["一般将来时", "will（临时决定/预测）vs be going to（事先计划/有明显迹象）", "tomorrow, next week, soon, in 3 days", "I'll help you! / It's going to rain."]
          ]
        }
      },
      {
        heading: "高频必考规则：主将从现",
        text: "当主句是将来时（或祈使句），由 **if（如果）、when（当……时）、as soon as（一……就）、until（直到）** 引导的时间/条件从句，**不能用 will，必须用一般现在时表将来**！\n例：If it **rains** tomorrow, we **will stay** at home.（绝不能写 If it will rain!）"
      }
    ],
    mistakes: [
      {
        wrong: "If it will rain tomorrow, I won't go out.",
        right: "If it rains tomorrow, I won't go out.",
        why: "主将从现铁律！if 引导的条件状语从句中，用一般现在时 rains 代替将来时 will rain。"
      },
      {
        wrong: "My father work in a hospital.",
        right: "My father works in a hospital.",
        why: "My father 相当于 he（第三人称单数），一般现在时肯定句的动词必须加 -s！"
      }
    ],
    examples: [
      ["The earth moves around the sun.", "地球绕着太阳转。（客观真理永远用一般现在时）"],
      ["Look at those black clouds! It's going to rain soon.", "看那些乌云！马上要下雨了。（有明显迹象用 be going to）"],
      ["I will text you as soon as I get home.", "我一到家就给你发消息。（主将从现）"]
    ],
    quiz: [
      {
        q: "“如果明天不下雨，我们就去爬山。” If it ____ tomorrow, we will go hiking.",
        options: ["won't rain", "doesn't rain", "didn't rain", "isn't rain"],
        answer: 1,
        explain: "主将从现！it 是第三人称单数，一般现在时否定用 doesn't + 动词原形 rain。"
      },
      {
        q: "“——电话响了！——我来接。” 临时决定应该用：",
        options: ["I'm going to answer it.", "I will answer it.", "I answer it.", "I answered it."],
        answer: 1,
        explain: "说话当下临时做出的决定（非提前计划）用 will（口语常缩为 I'll answer it）。"
      }
    ]
  },
  {
    id: "3-3",
    chapter: "第 3 章 · 英语核心时态",
    bookRef: "第 1–2 册",
    title: "3.3 两大进行时：现在进行 & 过去进行",
    intro: "进行时就像按下了摄像机的“录像键”，画面感极强——展示动作在**某个时间点正在进行中**。",
    sections: [
      {
        heading: "动词变 V-ing 规则 + 两大进行时核心画面",
        text: "• **一般直接加 -ing**：play→playing, read→reading\n• **去不发音的 e 加 -ing**：make→making, write→writing, come→coming\n• **重读闭音节双写尾字母**：run→running, swim→swimming, sit→sitting, stop→stopping\n• **ie 变 y 加 -ing**：lie→lying, die→dying",
        table: {
          headers: ["时态", "结构", "最核心画面与场景"],
          rows: [
            ["现在进行时", "am / is / are + V-ing", "① 此刻正在做（Look! Listen! now）；② 现阶段一直在做；③ come/go/leave 等位移动词表“即将”"],
            ["过去进行时", "was / were + V-ing", "① 过去某精确时刻正在做（at 8 last night）；② 新概念高频画面：长背景动作（进行时）+ 突然打断的短动作（一般过去时）"]
          ]
        }
      },
      {
        heading: "不能用进行时的“静态动词”",
        text: "表示**认知、情感、拥有**的动词本身就是持续状态，一般**不用进行时**：know（知道）, understand, believe, like, love, hate, want, have（拥有）, belong to（属于）。（不说 I am knowing him，只说 I know him。）"
      }
    ],
    mistakes: [
      {
        wrong: "I am knowing the answer now.",
        right: "I know the answer now.",
        why: "know 是静态认知动词，不用于进行时，直接用一般现在时即可。"
      },
      {
        wrong: "When the phone rang, I cooked dinner.",
        right: "When the phone rang, I was cooking dinner.",
        why: "表达“电话响的那一刻，我【正在】做饭”，背景动作必须用过去进行时 was cooking，画面才对！"
      }
    ],
    examples: [
      ["A young man and a young woman were sitting behind me. They were talking loudly.", "一对青年男女正坐在我后面，正大声说着话。（新概念 2 第 1 课）"],
      ["While I was walking down the street, it suddenly started to rain.", "我正沿街走着，突然下起雨来了。"],
      ["The train is leaving in five minutes. Hurry up!", "火车五分钟后就要开了，快点！（进行时表即将发生）"]
    ],
    quiz: [
      {
        q: "“昨晚九点你正在干什么？” What ____ you ____ at 9 o'clock last night?",
        options: ["did / do", "were / doing", "are / doing", "was / doing"],
        answer: 1,
        explain: "过去某个精确时间点（昨晚九点）正在做的事，用过去进行时；主语是 you，用 were doing。"
      },
      {
        q: "下列动词的 -ing 形式拼写完全正确的一组是：",
        options: ["makeing, runing", "making, running", "writeing, swiming", "lieing, sitting"],
        answer: 1,
        explain: "make 去 e 加 ing → making；run 双写 n 加 ing → running（lie → lying）。"
      }
    ]
  },
  {
    id: "3-4",
    chapter: "第 3 章 · 英语核心时态",
    bookRef: "第 2 册核心",
    title: "3.4 两大完成时：现在完成 & 过去完成（中国学生头号难点！）",
    intro: "为什么中国学生总分不清 `I lost my key` 和 `I have lost my key`？因为中文都翻成“我丢了钥匙”！看完下面这 2 个核心区别，保证彻底不再糊涂。",
    sections: [
      {
        heading: "现在完成时（have/has + done）vs 一般过去时（did）",
        text: "只看一件事：**和“现在”还有没有关系？**",
        table: {
          headers: ["维度", "一般过去时 (did)", "现在完成时 (have/has + done)"],
          rows: [
            ["关注焦点", "纯粹交代“过去某时干过这事”（时间已切干净）", "强调过去动作对【现在】留下的结果，或一直持续到现在"],
            ["经典对比", "I lost my key yesterday.（可能已经找到了，只说昨天丢过）", "I have lost my key.（重点是：我现在进不了门了！）"],
            ["能否带过去时间词", "✅ 必须/常带 yesterday, last year, in 2020, ...ago", "❌ 绝不能带具体的过去时间词！常带 already, yet, ever, never, since, for"],
            ["have been to vs have gone to", "—", "have been to = 去过已回；have gone to = 去了人还在那儿"]
          ]
        }
      },
      {
        heading: "延续性动词陷阱 & 过去完成时（had + done）",
        text: "1. **for + 时间段 / since + 过去时间点** 表示动作持续至今，动词必须能持续！像 buy, die, borrow, leave, arrive 都是“一瞬间就结束”的动作，不能接 for 3 years，必须换成对应状态：\n   • buy → **have**（I have had this phone for 2 years.）\n   • borrow → **keep** ｜ leave → **be away** ｜ die → **be dead** ｜ marry → **be married**\n2. **过去完成时（had + done）= “过去的过去”**：必须先有一个过去的参照点，发生在它**更早之前**的动作用 had done！"
      }
    ],
    mistakes: [
      {
        wrong: "I have bought this computer three years ago.",
        right: "I bought this computer three years ago. / I have had this computer for three years.",
        why: "错犯了两条：① three years ago 是具体过去时间，不能配现在完成时；② buy 是瞬间动词，配 for 必须换成延续状态 have（had）。"
      },
      {
        wrong: "Where is Tom? — He has been to Beijing.",
        right: "Where is Tom? — He has gone to Beijing.",
        why: "人不在现场、去了北京还没回来要用 has gone to；has been to 是“去过并且已经回来了”。"
      }
    ],
    examples: [
      ["I have just received a letter from my brother, Tim.", "我刚刚收到弟弟蒂姆的一封信。（新概念 2 第 4 课）"],
      ["When we arrived at the cinema, the film had already begun.", "我们赶到电影院时，电影早就开始了。（电影开始在到达之前，had begun）"],
      ["She has been married for five years.", "她结婚五年了。（用延续状态 be married）"]
    ],
    quiz: [
      {
        q: "“这辆车我已经买了两年了。” 最正确的英文是：",
        options: ["I have bought this car for two years.", "I have had this car for two years.", "I bought this car for two years.", "I have bought this car two years ago."],
        answer: 1,
        explain: "buy 是瞬间动词不能搭配 for two years，必须转为延续性动词 have 的现在完成时 have had。"
      },
      {
        q: "“在我遇到他之前，我从未听说过这个城市。” Before I met him, I ____ never ____ of the city.",
        options: ["have / heard", "did / hear", "had / heard", "was / hearing"],
        answer: 2,
        explain: "参照点是过去的动作 met him，在“遇到他”之前发生的“从未听说”属于过去的过去，用过去完成时 had heard。"
      }
    ]
  },
  {
    id: "3-5",
    chapter: "第 3 章 · 英语核心时态",
    bookRef: "第 2 册必背工具",
    title: "3.5 进阶时态 + 30 个最高频不规则动词速查表",
    intro: "除了前面 7 个主力时态，新概念 2–3 册还会高频用到**现在完成进行时、过去将来时、将来完成时**。同时，用对完成时和被动语态的前提是背熟**不规则动词（原形-过去式-过去分词）**！",
    sections: [
      {
        heading: "3 个高频进阶时态速览",
        text: "• **现在完成进行时（have/has been doing）**：从过去一直做到现在且**还在继续**（I have been waiting for you for an hour! 我都等了你一小时了！）\n• **过去将来时（would do / was going to do）**：过去说将来要做的事（He said he would come.）\n• **将来完成时（will have done）**：到将来某时间点就已经做完了（By next year, we will have finished Book 3.）"
      },
      {
        heading: "30 个必背高频不规则动词（按规律分组记忆最快！）",
        text: "不需要死背字母表顺序，按“AAA / ABB / ABC”节奏读两遍就记牢了：",
        table: {
          headers: ["类型", "原形", "过去式", "过去分词", "中文"],
          rows: [
            ["AAA 不变型", "cut / put / let / read", "cut / put / let / read(/red/)", "cut / put / let / read(/red/)", "切/放/让/读"],
            ["ABB 后两同", "buy / bring / think", "bought / brought / thought", "bought / brought / thought", "买/带来/想"],
            ["ABB 后两同", "catch / teach", "caught / taught", "caught / taught", "抓住/教"],
            ["ABB 后两同", "keep / sleep / feel", "kept / slept / felt", "kept / slept / felt", "保持/睡/感觉"],
            ["ABB 后两同", "find / have / make", "found / had / made", "found / had / made", "找到/有/做"],
            ["ABB 后两同", "say / pay / tell", "said / paid / told", "said / paid / told", "说/支付/告诉"],
            ["ABA 首尾同", "come / become / run", "came / became / ran", "come / become / run", "来/成为/跑"],
            ["ABC 变音型", "begin / drink / sing / swim", "began / drank / sang / swam", "begun / drunk / sung / swum", "开始/喝/唱/游"],
            ["ABC -en 型", "eat / give / see / take", "ate / gave / saw / took", "eaten / given / seen / taken", "吃/给/看见/拿"],
            ["ABC -en 型", "write / drive / speak / break", "wrote / drove / spoke / broke", "written / driven / spoken / broken", "写/开车/说/打破"],
            ["超级高频", "go / do / be", "went / did / was(were)", "gone / done / been", "去/做/是"]
          ]
        }
      }
    ],
    mistakes: [
      {
        wrong: "He has already went home.",
        right: "He has already gone home.",
        why: "现在完成时 has 后面必须接【过去分词】gone，不能接过去式 went！"
      },
      {
        wrong: "The cup was broke by the cat.",
        right: "The cup was broken by the cat.",
        why: "被动语态 be + 过去分词，break 的过去分词是 broken（broke 是过去式）。"
      }
    ],
    examples: [
      ["It has been snowing since early this morning.", "从今天一大早开始就一直在下雪。"],
      ["By the end of this month, I will have learned 500 words.", "到本月底，我就已经学完 500 个词了。"],
      ["The letter was written in French.", "这封信是用法语写的。"]
    ],
    quiz: [
      {
        q: "“我已经在这里等了你两个小时了（还在等）！” 最贴切的表达是：",
        options: ["I waited for you for two hours.", "I am waiting for you for two hours.", "I have been waiting for you for two hours.", "I will wait for you for two hours."],
        answer: 2,
        explain: "强调从过去一直持续到现在并且此刻还在继续的动作，用现在完成进行时 have been waiting。"
      },
      {
        q: "以下哪组动词的「过去分词」全部正确？",
        options: ["went, saw, wrote", "gone, seen, written", "gone, saw, written", "went, seen, wrote"],
        answer: 1,
        explain: "go→went→gone；see→saw→seen；write→wrote→written。"
      }
    ]
  }
]);
