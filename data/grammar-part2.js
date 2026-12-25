// 零基础英语语法完全教程（下半部：第 4 章 ~ 第 7 章，共 14 节深度精讲）
window.NCE.registerGrammarCourse([
  // ==================== 第 4 章：被动语态与情态动词 ====================
  {
    id: "4-1",
    chapter: "第 4 章 · 被动与情态动词",
    bookRef: "第 1–2 册核心",
    title: "4.1 被动语态：主动变被动 3 步法 + 全时态对照表",
    intro: "中文说“我的钱包被偷了”“这扇门关着”，不一定总说“被”；但英文里只要主语是**承受动作的东西**，动词就必须变成被动语态：**be + 过去分词（done）**！记住一句话：**变时态只变 be，后面的 done 纹丝不动！**",
    sections: [
      {
        heading: "主动句变被动句的傻瓜 3 步法",
        text: "原句：Tom broke the window yesterday.（汤姆昨天打破了窗户。）\n① **宾语变主语**：把 the window 提到最前面；\n② **动词变 be + done**：过去时单数 → was broken；\n③ **原主语加 by 放后面（可省）**：The window was broken (by Tom) yesterday.",
        table: {
          headers: ["时态", "被动结构公式", "例句（以 clean 为例）"],
          rows: [
            ["一般现在时", "am / is / are + done", "The room is cleaned every day."],
            ["一般过去时", "was / were + done", "The room was cleaned yesterday."],
            ["一般将来时", "will be + done", "The room will be cleaned tomorrow."],
            ["现在进行时", "am / is / are being + done", "The room is being cleaned now.（正在被打扫）"],
            ["现在完成时", "have / has been + done", "The room has already been cleaned."],
            ["含情态动词", "can / must / should + be done", "The room must be cleaned before noon."]
          ]
        }
      },
      {
        heading: "绝对不能用被动语态的“高频雷区动词”",
        text: "没有宾语的**不及物动词**永远不能变被动！最常考的 5 个：\n**happen（发生）、take place（举行/发生）、occur（发生）、appear（出现）、belong to（属于）**。\n此外，感官系动词（taste, smell, feel）也不变被动：The soup tastes good（不说 is tasted good）。"
      }
    ],
    mistakes: [
      {
        wrong: "An accident was happened near the station last night.",
        right: "An accident happened near the station last night.",
        why: "happen 是不及物动词，没有被动语态！永远直接用主动形式 happened。"
      },
      {
        wrong: "The homework must finish before 9 p.m.",
        right: "The homework must be finished before 9 p.m.",
        why: "作业不会自己完成自己，它是动作承受者，情态动词被动结构为 must be + done。"
      }
    ],
    examples: [
      ["Pumas are large, cat-like animals which are found in America.", "美洲狮是一种产于美洲、体形似猫的大型动物。（新概念 3 第 1 课）"],
      ["A new bridge is being built across the river.", "河上正在修建一座新桥。（现在进行时被动）"],
      ["The book belongs to my sister.", "这本书属于我姐姐。（belong to 不用被动）"]
    ],
    quiz: [
      {
        q: "“这座古老的教堂建于 1850 年。” The old church ____ in 1850.",
        options: ["built", "was built", "is built", "has built"],
        answer: 1,
        explain: "教堂是“被建造”，且时间是明确过去 in 1850，用一般过去时被动 was built。"
      },
      {
        q: "下列哪句话是【正确】的？",
        options: ["Great changes have been happened here.", "The cake is tasted delicious.", "This phone belongs to me.", "The problem should solve at once."],
        answer: 2,
        explain: "happen 和 taste 不用被动，should solve 漏了被动 be solved；belong to 用主动，C 完全正确。"
      }
    ]
  },
  {
    id: "4-2",
    chapter: "第 4 章 · 被动与情态动词",
    bookRef: "第 1–2 册",
    title: "4.2 情态动词全解：can / may / must / should / have to",
    intro: "情态动词就像给动词加了一层“语气滤镜”（能不能、该不该、必不必须）。它们非常好伺候：**没有人称单复数变化（he can 绝不加 s），后面一律直接接动词原形！**",
    sections: [
      {
        heading: "5 大主力情态动词速查表",
        text: "特别留意否定时的意思反转——尤其是 **mustn't（严禁！）** 和 **don't have to / needn't（不必）**：",
        table: {
          headers: ["情态动词", "核心语气", "否定形式与含义", "典型例句"],
          rows: [
            ["can / could", "能力 / 允许 / 委婉请求", "can't / couldn't（不能/不可能）", "Could you open the window?"],
            ["may / might", "可以（较正式）/ 也许", "may not（不可以/可能不）", "May I borrow your pen?"],
            ["must", "必须（主观强烈要求）", "mustn't（严禁！绝对不许！）", "You mustn't park your car here."],
            ["have to", "不得不（客观规定逼迫）", "don't have to（不必，不需要）", "It's Sunday; I don't have to work."],
            ["should / ought to", "应该（建议/责任）", "shouldn't（不应该）", "You should get more sleep."]
          ]
        }
      },
      {
        heading: "2 个考试必杀问答陷阱",
        text: "1. **Must I ...? 的否定回答**：必须答 **No, you needn't / No, you don't have to.**（如果答 No, you mustn't，意思就成了“不，你严禁做！”）\n2. **Could you ...?（委婉请求）的回答**：不能用 could，要答 **Yes, I can / Sure, of course.**（could 这里不是过去式，只是礼貌语气）。"
      }
    ],
    mistakes: [
      {
        wrong: "He cans swim very fast.",
        right: "He can swim very fast.",
        why: "情态动词永远没有人称和数的变化，绝不加 -s，也不能接 to（不说 can to swim）。"
      },
      {
        wrong: "Must I finish it today? — No, you mustn't.",
        right: "Must I finish it today? — No, you don't have to (or: No, you needn't).",
        why: "mustn't 表示“严厉禁止”，表示“不需要/不必”要用 don't have to 或 needn't。"
      }
    ],
    examples: [
      ["You mustn't tell anyone about this secret.", "你绝对不许把这件事告诉任何人。"],
      ["You don't have to wear a tie to the party.", "去派对不必打领带。"],
      ["Although the river was wide, he was able to swim across it.", "尽管河很宽，他还是成功游了过去。（过去某次具体做成某事用 was able to）"]
    ],
    quiz: [
      {
        q: "“——我今天必须把书还掉吗？——不，不必，下周再还也行。” — Must I return the book today? — No, you ____.",
        options: ["mustn't", "can't", "needn't", "shouldn't"],
        answer: 2,
        explain: "对 Must I...? 的否定回答表示“不必”，用 needn't 或 don't have to。"
      },
      {
        q: "“博物馆里禁止拍照。” Visitors ____ take photos in the museum.",
        options: ["don't have to", "mustn't", "needn't", "might not"],
        answer: 1,
        explain: "表示规章制度的“严禁/绝对不许”，用 mustn't。"
      }
    ]
  },
  {
    id: "4-3",
    chapter: "第 4 章 · 被动与情态动词",
    bookRef: "第 2–3 册高频",
    title: "4.3 情态动词表推测（+ have done）& used to 辨析",
    intro: "情态动词还有一大高级绝招：**做侦探推理（一定、可能、不可能）**；加上 `have done` 就能穿越回过去推理或表达“早知道当初就……”。顺带一举攻克新概念必考的 `used to` 三胞胎！",
    sections: [
      {
        heading: "侦探推理公式表（对现在 vs 对过去）",
        text: "牢记：**肯定猜测 100% 用 must，否定猜测 100% 用 can't（绝不用 mustn't！）**：",
        table: {
          headers: ["语气强度", "推测【现在】正在发生/状态", "推测【过去】已经发生的事", "例子"],
          rows: [
            ["肯定 99%（一定）", "must + V原形 / be doing", "must + have done", "The ground is wet. It must have rained last night."],
            ["可能 50%（也许）", "may / might / could + V原形", "may / might + have done", "He might have missed the bus."],
            ["否定 99%（不可能）", "can't + V原形 / be doing", "can't + have done", "That can't be Tom—he is in London!"],
            ["事后懊悔（本应该）", "—", "should have done（本该做却没做）", "You should have studied harder!"]
          ]
        }
      },
      {
        heading: "一秒分清 used to 三胞胎（新概念 2 超级高频！）",
        text: "1. **used to + 动词原形**：过去常常（现在已经不这样了）→ I used to live in a village.\n2. **be / get used to + 名词 / V-ing**：习惯于……（这里的 to 是**介词**！）→ I am used to getting up early.\n3. **be used to + 动词原形**：被用来做……（就是 use 的被动语态！）→ Wood is used to make paper."
      }
    ],
    mistakes: [
      {
        wrong: "That man mustn't be our teacher; he is too young.",
        right: "That man can't be our teacher; he is too young.",
        why: "表否定推测“不可能是……”永远用 can't，不能用 mustn't。"
      },
      {
        wrong: "I am used to live in a big city now.",
        right: "I am used to living in a big city now.",
        why: "be used to（习惯于）中的 to 是介词，后面接动词必须变 V-ing（living）！"
      }
    ],
    examples: [
      ["The lights are out. They must have gone to bed.", "灯都灭了，他们肯定已经睡了。"],
      ["I shouldn't have eaten so much cake last night.", "我昨晚真不该吃那么多蛋糕。（shouldn't have done 本不该做却做了）"],
      ["He used to drink coffee, but now he is used to drinking green tea.", "他以前常喝咖啡，但现在习惯喝绿茶了。（一句看懂两个 used to！）"]
    ],
    quiz: [
      {
        q: "“她现在肯定在办公室工作，因为我刚看到她的车停在楼下。” She ____ in her office now.",
        options: ["can be working", "must be working", "should work", "mustn't be working"],
        answer: 1,
        explain: "有明确依据的肯定推测“此刻一定正在……”用 must be + V-ing。"
      },
      {
        q: "“我过去很怕狗，但现在我已经习惯和它们玩了。” I ____ afraid of dogs, but now I ____ playing with them.",
        options: ["used to be / am used to", "am used to / used to be", "used to / used to", "was used to / used to"],
        answer: 0,
        explain: "“过去曾经”用 used to + 原形（used to be）；“习惯于做某事”用 be used to + V-ing（am used to playing）。"
      }
    ]
  },

  // ==================== 第 5 章：把短句拼成长句——并列句与三大从句 ====================
  {
    id: "5-1",
    chapter: "第 5 章 · 并列句与三大从句",
    bookRef: "第 2 册起步",
    title: "5.1 怎么把两句话连起来？（并列句 & 避开“逗号拼接”）",
    intro: "零基础写英文最常犯的头号毛病，就是照着中文习惯写一串逗号：“我累了，我想睡觉”→ `❌ I am tired, I want to sleep.`。记住英文最神圣的一条交通规则：**两辆独立的小车（两个带主谓的句子）不能只靠逗号相撞，必须加连词或改句号！**",
    sections: [
      {
        heading: "7 个万能并列连词（口诀：FANBOYS）",
        text: "两个平起平坐的句子中间，放上这几个小连词（胶水）就能合法连成并列句：",
        table: {
          headers: ["连词", "逻辑关系", "例句"],
          rows: [
            ["and / not only...but also", "顺承/并列（并且）", "He opened the door and walked inside."],
            ["but / yet / while", "转折/对比（但是/然而）", "She is young, yet she is very wise."],
            ["or / either...or", "选择/否则（或者/不然）", "Put on your coat, or you will catch a cold."],
            ["so / for", "结果（所以）/ 补充原因", "It was getting dark, so we hurried home."]
          ]
        }
      },
      {
        heading: "中文直译 2 大禁区（千万别同时写！）",
        text: "• **❌ Although ... but ...**（虽然……但是……）→ 英文**只能留一个**！要么用 Although 去掉 but，要么去掉 Although 用 but。\n• **❌ Because ... so ...**（因为……所以……）→ 英文同样**二选一**！不能同时出现。"
      }
    ],
    mistakes: [
      {
        wrong: "Because I missed the bus, so I was late.",
        right: "Because I missed the bus, I was late. / I missed the bus, so I was late.",
        why: "because 和 so 都是连词，一个两句组成的复合句只需要 1 个连接胶水，不能重复用两个！"
      },
      {
        wrong: "I like this watch, it is too expensive.",
        right: "I like this watch, but it is too expensive.",
        why: "不能只用逗号把两个完整句子拼在一起（逗号拼接错误），必须加上转折连词 but。"
      }
    ],
    examples: [
      ["Although it rained heavily, we still enjoyed our trip.", "尽管雨下得很大，我们依然玩得很开心。（绝不加 but）"],
      ["Either you stay here, or you come with us.", "要么你留在这里，要么跟我们一起走。"],
      ["He was tired, so he went to bed early.", "他累了，所以早早就睡了。"]
    ],
    quiz: [
      {
        q: "下列哪句话没有语法错误？",
        options: ["Although he is poor, but he is happy.", "Because it was cold, so I wore a coat.", "He is poor, yet he is happy.", "He is poor, he is happy."],
        answer: 2,
        explain: "A 犯了 although+but 重复，B 犯了 because+so 重复，D 犯了逗号拼接错误；C 用转折连词 yet 连接两句，完全正确。"
      },
      {
        q: "“快点，不然我们就赶不上火车了。” Hurry up, ____ we will miss the train.",
        options: ["and", "but", "or", "so"],
        answer: 2,
        explain: "祈使句 + or + 陈述句，表示“否则/不然就会……”。"
      }
    ]
  },
  {
    id: "5-2",
    chapter: "第 5 章 · 并列句与三大从句",
    bookRef: "第 2 册核心",
    title: "5.2 名词性从句（把一整个句子打包当“名词”用！）",
    intro: "听见“宾语从句、主语从句、表语从句、同位语从句”是不是头大？其实它们全是一回事——**把一个完整的句子用连接词打包成大包裹，塞进名词原本坐的 4 个位置（主语/宾语/表语/同位语）**！",
    sections: [
      {
        heading: "4 种名词性从句一目了然（最常用的是宾语从句！）",
        text: "看位置就叫什么名字，规则完全通用：",
        table: {
          headers: ["类型", "坐在哪个位置？", "例句（【】内就是一个打包好的句子）"],
          rows: [
            ["宾语从句", "动词/介词后面（作宾语）", "I know 【that he is a good doctor】."],
            ["主语从句", "句子最开头（作主语）", "【What you said】 surprised everyone."],
            ["表语从句", "be 动词后面（作表语）", "The problem is 【whether we have enough time】."],
            ["同位语从句", "抽象名词（news/fact/idea）后解释内容", "The news 【that we won】 made us cheer."]
          ]
        }
      },
      {
        heading: "名词性从句 3 条黄金铁律（零基础必记！）",
        text: "1. **铁律一：永远用陈述语序！**（主语在前，动词在后）→ 绝不能说 Do you know where is he?，必须说 **Do you know where he is?**\n2. **铁律二：that vs what**：从句本身已经完整不缺成分 → 用 **that**（在宾语从句常可省略）；从句缺主语或宾语（意为“……的东西/事情”）→ 用 **what**！\n3. **铁律三：宾语从句时态呼应**：主句是一般过去时（He said...），从句时态跟着往过去退一格（am→was, will→would, have→had）；但**客观真理永不变时态**！"
      }
    ],
    mistakes: [
      {
        wrong: "Could you tell me where is the nearest bank?",
        right: "Could you tell me where the nearest bank is?",
        why: "这是宾语从句！哪怕外面是问句，里面的从句也必须保持【陈述语序】（主语 the nearest bank 在 is 前面）。"
      },
      {
        wrong: "That he needs is more practice.",
        right: "What he needs is more practice.",
        why: "he needs 缺少宾语（他需要“什么东西”），所以引导词必须用充当宾语的 what，不能用不作成分的 that。"
      }
    ],
    examples: [
      ["I don't know whether he will come or not.", "我不知道他会不会来。（与 or not 连用只用 whether 不用 if）"],
      ["Our teacher told us that the earth moves around the sun.", "老师告诉我们地球绕着太阳转。（客观真理不变过去时）"],
      ["It is clear that we need a better plan.", "很明显我们需要一个更好的计划。（it 作形式主语，后面是真正的主语从句）"]
    ],
    quiz: [
      {
        q: "“请问你能告诉我火车几点开吗？” Could you tell me ____?",
        options: ["when does the train leave", "when will the train leave", "when the train leaves", "when leaves the train"],
        answer: 2,
        explain: "宾语从句必须用陈述语序（主语 the train 在动词 leaves 前面），只有 C 是陈述语序。"
      },
      {
        q: "“他所说的话让我很开心。” ____ he said made me very happy.",
        options: ["That", "What", "Which", "If"],
        answer: 1,
        explain: "从句 he said 缺宾语（说了什么东西），需要能充当宾语的引导词 What。"
      }
    ]
  },
  {
    id: "5-3",
    chapter: "第 5 章 · 并列句与三大从句",
    bookRef: "第 2 册重中之重",
    title: "5.3 定语从句（一）：关系代词 who / which / that / whose",
    intro: "什么是定语从句？就是**“把一个句子变成超长形容词，贴在名词后面修饰它”**！中文说“【昨天帮我的】那个男孩”，英文因为嫌修饰语太长，把它甩到名词后面：the boy **【who helped me yesterday】**！",
    sections: [
      {
        heading: "把定语从句还原成 2 句简单句，一秒彻底懂！",
        text: "句子 1：I like the girl. ＋ 句子 2：She speaks fluent Japanese.\n两句合体时，把第 2 句里重复的 She 换成连接词 **who**，紧贴到 the girl 后面 → **I like the girl who speaks fluent Japanese.**\n被修饰的名词（the girl）叫**先行词**，换上去的 who 叫**关系代词**！",
        table: {
          headers: ["关系代词", "指代先行词", "在从句里充当什么？", "例句"],
          rows: [
            ["who", "人", "主语 / 宾语", "The man who called you is my uncle."],
            ["whom", "人（较正式）", "仅作宾语（口语常省或用 who）", "The girl (whom) I met yesterday is kind."],
            ["which", "物", "主语 / 宾语", "The movie which we watched was great."],
            ["that", "人 或 物（万能！）", "主语 / 宾语", "Everything that he said is true."],
            ["whose", "人的 / 物的（……的）", "定语（后面必须跟名词！）", "I know a boy whose father is a pilot."]
          ]
        }
      },
      {
        heading: "3 条超级实用技巧",
        text: "1. **什么时候可以省略关系代词？** 当 who / which / that 在从句中作**宾语**时，口语经常直接省略！（The book **(that)** I bought yesterday...）；作**主语**时绝对不能省！\n2. **只用 that 不用 which 的常见场景**：先行词是不定代词（all, everything, nothing）、被最高级（the best）或序数词（the first）或 the only 修饰时。\n3. **从句绝不能再留重复代词**：❌ The book which I bought **it** yesterday → ✅ The book which I bought yesterday（which 已经代替了 it！）。"
      }
    ],
    mistakes: [
      {
        wrong: "This is the book which I bought it yesterday.",
        right: "This is the book (which/that) I bought yesterday.",
        why: "which 已经充当了 bought 的宾语，不能再多写一个 it 重复占坑！"
      },
      {
        wrong: "The girl who live next door is a nurse.",
        right: "The girl who lives next door is a nurse.",
        why: "who 指代的是单数先行词 The girl，所以从句谓语动词也要跟着变第三人称单数 lives！"
      }
    ],
    examples: [
      ["The play (that) we saw last night was unforgettable.", "我们昨晚看的那场戏令人难忘。（that 作宾语可省）"],
      ["He is the only student that passed the difficult exam.", "他是唯一通过那场难题考试的学生。（the only 后用 that）"],
      ["We visited a house whose roof was damaged by the storm.", "我们参观了一栋屋顶被暴风雨损毁的房子。（whose 表“房子的”）"]
    ],
    quiz: [
      {
        q: "“我认识一位母语是日语的老师。” I know a teacher ____ native language is Japanese.",
        options: ["who", "which", "whose", "that"],
        answer: 2,
        explain: "意思为“这位老师的母语”，表所属关系“……的”，后接名词 native language，必须用 whose。"
      },
      {
        q: "下面哪一句的定语从句是【正确】的？",
        options: ["The laptop that I ordered it has arrived.", "This is the best film which I have ever seen.", "The man who helped me was very polite.", "The woman which is talking to Tom is my aunt."],
        answer: 2,
        explain: "A 多余了 it；B 最高级 the best 后宜用 that；D 先行词是人不能用 which；C 完全正确。"
      }
    ]
  },
  {
    id: "5-4",
    chapter: "第 5 章 · 并列句与三大从句",
    bookRef: "第 2–3 册核心",
    title: "5.4 定语从句（二）：where / when / why & 逗号非限制性定语从句",
    intro: "为什么同样修饰“城市（city）”，有时候用 `which`，有时候用 `where`？别凭感觉猜，用下面这个**「3 秒还原检验法」**，以后做题 100% 不错！",
    sections: [
      {
        heading: "3 秒分清 which/that 还是 where/when/why",
        text: "把先行词塞回从句里读一遍：\n• **直接就能当主语或宾语**（从句缺主/宾）→ 选 **which / that**\n• **必须加介词（in/on/at/for）才能塞进去**（从句主谓宾已完整，只缺状语）→ 选 **where / when / why（= 介词 + which）**！",
        table: {
          headers: ["对比句子", "把先行词塞回从句里检验", "正确答案"],
          rows: [
            ["This is the city ____ I visited.", "I visited [the city] → 直接当宾语！", "which / that（可省）"],
            ["This is the city ____ I grew up.", "I grew up [IN the city] → 需要介词 in！", "where (= in which)"],
            ["I remember the day ____ we spent together.", "we spent [the day] → 直接当宾语！", "which / that（可省）"],
            ["I remember the day ____ we first met.", "we first met [ON the day] → 需要介词 on！", "when (= on which)"],
            ["That is the reason ____ he was late.", "he was late [FOR the reason] → 需要介词 for！", "why (= for which)"]
          ]
        }
      },
      {
        heading: "逗号 + which（非限制性定语从句）的两条铁律",
        text: "1. 加了逗号相当于给前面内容打一个括号补充备注，去掉不影响主句意思；\n2. **有逗号时绝不能用 that**！而且逗号 + **which** 有个超好用神技——可以指代**前面一整句话**（翻译成“这件事 / 这一点”）！\n例：He won first prize, **which** made his parents proud.（他得了一等奖，**这件事**让父母很骄傲。）"
      }
    ],
    mistakes: [
      {
        wrong: "This is the house where I bought last year.",
        right: "This is the house (which/that) I bought last year.",
        why: "套用检验法：I bought [the house] 直接当宾语，并不缺介词，所以不能看到地点就条件反射选 where！"
      },
      {
        wrong: "She failed the test, that made her very sad.",
        right: "She failed the test, which made her very sad.",
        why: "逗号后面的非限制性定语从句禁止使用 that，指代前面整件事必须用 which！"
      }
    ],
    examples: [
      ["We can read of things that happened in the Near East, where people first learned to write.", "我们能读到发生在近东的事，在那里人们最先学会书写。（新概念 4 第 1 课）"],
      ["Do you remember the café where we met for the first time?", "你还记得我们第一次见面的那家咖啡馆吗？"],
      ["My uncle, who lives in Canada, is coming to visit us next week.", "我住在加拿大的叔叔下周要来看我们。"]
    ],
    quiz: [
      {
        q: "This is the museum ____ we visited last summer.",
        options: ["where", "which", "when", "why"],
        answer: 1,
        explain: "把 museum 塞回从句：we visited the museum（直接作 visited 的宾语），所以选 which（或 that），不选 where！"
      },
      {
        q: "He arrived late again, ____ made the manager angry.",
        options: ["that", "what", "which", "who"],
        answer: 2,
        explain: "逗号引导非限制性定语从句指代“他又迟到了”这整件事，只能用 which。"
      }
    ]
  },
  {
    id: "5-5",
    chapter: "第 5 章 · 并列句与三大从句",
    bookRef: "第 2 册核心",
    title: "5.5 状语从句全景 & 直接引语变间接引语",
    intro: "状语从句是三大从句里**最直观、最好懂**的——只要认识引导它的连词（when, if, because, although, so...that...），意思一眼就懂！顺便一起掌握新概念 2 反复练的“转述别人说的话（间接引语）”。",
    sections: [
      {
        heading: "7 类高频状语从句连词速查",
        text: "状语从句位置非常灵活，放主句前（加逗号）或放主句后都可以：",
        table: {
          headers: ["类别", "高频引导连词", "核心例句"],
          rows: [
            ["时间", "when, while, as, before, after, until, since, as soon as", "Don't leave until I come back."],
            ["条件", "if, unless（除非）, as long as（只要）", "You will succeed as long as you keep trying."],
            ["原因", "because, since（既然）, as（由于）", "Since everyone is here, let's begin."],
            ["让步", "although, though, even if / even though（即使）", "Even though it is hard, I won't quit."],
            ["结果", "so + adj./adv. + that / such + 名词短语 + that", "He spoke so fast that I couldn't follow him."],
            ["目的", "so that / in order that（为了/以便）", "I got up early so that I could catch the first bus."]
          ]
        }
      },
      {
        heading: "直接引语变间接引语（转述原话 4 步转换）",
        text: "例：He said, “I am busy now.” → He said (that) he was busy then.\n① **人称跟着变**：I → he/she，my → his/her；\n② **时态往过去退一格**：am→was, do→did, did→had done, will→would, can→could；\n③ **时间地点跟着变**：now→then, today→that day, yesterday→the day before, tomorrow→the next day, here→there；\n④ **祈使句转述**：Don't talk! → He told us **not to talk**."
      }
    ],
    mistakes: [
      {
        wrong: "It was so a good book that I read it twice.",
        right: "It was such a good book that I read it twice. / It was so good a book that...",
        why: "修饰名词短语（a good book）用 such...that...；so 后面紧跟形容词/副词（so good that...）。"
      },
      {
        wrong: "I won't go unless it doesn't rain.",
        right: "I won't go unless it rains. / I will go unless it rains.",
        why: "unless 本身就等于 if ... not（除非/如果不），里面不要再套双重否定！"
      }
    ],
    examples: [
      ["She was so excited that she couldn't say a word.", "她激动得一句话也说不出来。"],
      ["He asked me if I had finished my homework.", "他问我是否已经写完了作业。（一般疑问句转述用 if/whether + 陈述语序）"],
      ["Please speak louder so that everyone at the back can hear you.", "请说大声一点，好让后排的每个人都能听见。"]
    ],
    quiz: [
      {
        q: "“天气太冷了，湖面都结冰了。” It was ____ cold weather ____ the lake froze.",
        options: ["so / that", "such / that", "such a / that", "very / that"],
        answer: 1,
        explain: "核心词是不可数名词 weather（不加 a），修饰名词短语用 such ... that。"
      },
      {
        q: "把 “I will call you tomorrow,” she said. 改成间接引语，正确的是：",
        options: ["She said she will call me tomorrow.", "She said she would call me the next day.", "She said I would call her the next day.", "She said she called me the next day."],
        answer: 1,
        explain: "人称 I→she，时态 will→would，时间 tomorrow→the next day。"
      }
    ]
  },

  // ==================== 第 6 章：从句瘦身术——非谓语动词 ====================
  {
    id: "6-1",
    chapter: "第 6 章 · 非谓语动词",
    bookRef: "第 2–3 册分水岭",
    title: "6.1 为什么要有非谓语？6 字总纲秒懂 to do / doing / done",
    intro: "非谓语动词是无数人的噩梦，其实一句话就能戳破它的本质：**“一山不容二虎”——一个简单句里只能有 1 个当老板的谓语动词！你想塞进第 2 个动作，又懒得写连词变从句，就必须给第 2 个动词脱掉时态、换上 3 套打工制服：to do、V-ing、V-ed！**",
    sections: [
      {
        heading: "非谓语 6 字终极心法（背下这 6 个字，80% 题秒杀！）",
        text: "看这个动作和它挂钩的人/物是什么关系，直接套这 3 套制服：",
        table: {
          headers: ["制服形式", "核心 2 字心法", "画面感理解", "例子"],
          rows: [
            ["to do（不定式）", "将来 / 目的", "还没做、打算去做、为了去做", "I came here 【to learn】 English.（为了学）"],
            ["V-ing（动名词/现在分词）", "主动 / 进行", "动作是自己发出的，或正在发生", "The 【barking】 dog woke me up.（正在叫的狗）"],
            ["V-ed / done（过去分词）", "被动 / 完成", "动作是“被”做的，或已经结束了", "The 【broken】 cup is on the floor.（被打碎的杯子）"]
          ]
        }
      },
      {
        heading: "一看就懂的 3 组灵魂对比",
        text: "• a **boiling** kettle（正在沸腾的水壶，进行）vs **boiled** water（烧开过的水/白开水，完成）\n• the **falling** leaves（正在飘落的树叶，进行）vs the **fallen** leaves（已经落地的落叶，完成）\n• an **exciting** game（令人兴奋的比赛，主动）vs an **excited** fan（感到兴奋的球迷，被动感受）"
      }
    ],
    mistakes: [
      {
        wrong: "I want go to Japan next year.",
        right: "I want to go to Japan next year.",
        why: "一山不容二虎！want 已经是谓语动词了，后面的 go 不能直接原形堆上去，要变不定式 to go。"
      },
      {
        wrong: "Look at the boy stands under the tree.",
        right: "Look at the boy standing under the tree.",
        why: "Look 已经是谓语动词了，后面“站在树下的男孩”不能再放谓语 stands，男孩主动站着，用现在分词 standing！"
      }
    ],
    examples: [
      ["She saved money to buy a new camera.", "她存钱是为了买一台新相机。（to do 表目的）"],
      ["Reading in bed is bad for your eyes.", "躺在床上看书对眼睛不好。（V-ing 作主语，谓语用单数 is）"],
      ["Written in simple English, this book is easy for beginners.", "用简单英语写成，这本书对初学者很友好。（书是被写的，用过去分词 Written）"]
    ],
    quiz: [
      {
        q: "“用汉语写的这封信我看懂了。” The letter ____ in Chinese is easy to understand.",
        options: ["writing", "written", "to write", "wrote"],
        answer: 1,
        explain: "主句谓语是 is，这里需要非谓语修饰 letter；信是“被写”的（被动完成），所以选过去分词 written！"
      },
      {
        q: "“我每天早起是为了练习口语。” I get up early every day ____ spoken English.",
        options: ["practice", "practicing", "to practice", "practiced"],
        answer: 2,
        explain: "get up 已经是谓语动词，表达“为了……”的目的，必须用不定式 to practice。"
      }
    ]
  },
  {
    id: "6-2",
    chapter: "第 6 章 · 非谓语动词",
    bookRef: "第 2 册高频考点",
    title: "6.2 不定式（to do）vs 动名词（V-ing）必背搭配全表",
    intro: "有些动词后面只能接 to do，有些只能接 doing，还有几个神奇动词两边都能接、但意思截然不同！把下面这张精简高频表过一遍，新概念 2–3 册的动词搭配基本全拿下。",
    sections: [
      {
        heading: "高频动词搭配速查表",
        text: "记住一个黄金规律：**所有介词后面跟动词，100% 用 V-ing！**（包括 look forward to, be good at, give up, think about, instead of）",
        table: {
          headers: ["类型", "常见高频动词/短语", "例句"],
          rows: [
            ["只接 to do（偏计划/意愿）", "want, decide, plan, hope, wish, promise, refuse, afford, learn", "He decided not to give up.（否定：not 放 to 前面！）"],
            ["只接 V-ing（偏享受/避免/完成）", "enjoy, finish, mind, avoid, suggest, practice, keep, consider", "Would you mind opening the window?"],
            ["介词 + V-ing（超级陷阱！）", "look forward to, be used to, pay attention to, give up, without", "I look forward to seeing you soon!"],
            ["省 to 不定式（使役/感官）", "make / let / have / see / hear + sb. + V原形", "The joke made us laugh.（被动要还原 to：was made to laugh）"]
          ]
        }
      },
      {
        heading: "5 个接 to do 与 V-ing 意思完全不同的词（套用 6 字心法秒懂！）",
        text: "remember / forget / regret / stop / try——永远记住 **to do = 还没做，V-ing = 已经做/正在做**：\n• **remember to do**（记得去做，还没做）vs **remember doing**（记得做过，已做完）\n• **stop to do**（停下手里的事，去干另一件事）vs **stop doing**（停止正在干的事，如 stop smoking 戒烟）\n• **try to do**（尽力设法去做）vs **try doing**（试着做做看效果如何）"
      }
    ],
    mistakes: [
      {
        wrong: "I'm looking forward to meet you.",
        right: "I'm looking forward to meeting you.",
        why: "look forward to 里的 to 是介词，不是不定式符号，后面必须加 V-ing（meeting）！"
      },
      {
        wrong: "She suggested to go there by train.",
        right: "She suggested going there by train.",
        why: "suggest 后面不能直接接 to do（也没有 suggest sb. to do），要接 doing 或 that 从句！"
      }
    ],
    examples: [
      ["Don't forget to lock the door when you leave.", "离开时别忘了去锁门。（还没锁 → to lock）"],
      ["I will never forget seeing Mount Fuji for the first time.", "我永远忘不了第一次看见富士山的情景。（已经看过 → seeing）"],
      ["He stopped working to have a cup of tea.", "他停下工作去喝杯茶。（一句同时看懂 stop doing 和 to do！）"]
    ],
    quiz: [
      {
        q: "“他终于戒烟了。” He finally stopped ____.",
        options: ["to smoke", "smoking", "smoke", "smoked"],
        answer: 1,
        explain: "停止正在做的事情（戒烟）用 stop doing；stop to smoke 意思反了，变成“停下来去抽根烟”。"
      },
      {
        q: "“你介意把音乐调小一点吗？” Do you mind ____ down the music?",
        options: ["to turn", "turn", "turning", "turned"],
        answer: 2,
        explain: "mind（介意）后面固定接动名词 V-ing（turning）。"
      }
    ]
  },
  {
    id: "6-3",
    chapter: "第 6 章 · 非谓语动词",
    bookRef: "第 3 册核心",
    title: "6.3 分词短语作状语与独立主格（新概念 3–4 册核心引擎）",
    intro: "翻开新概念第 3 册，你会发现句子突然变得很简洁高级——比如 `Hearing the noise, he ran out.`。这其实只是把状语从句 `When he heard the noise` 砍掉连词和重复主语，瘦身成了**分词短语**！",
    sections: [
      {
        heading: "从状语从句瘦身成分词短语（2 步完成！）",
        text: "前提：**从句主语和主句主语是同一个人/物**！\n① 砍掉连词和从句主语；\n② 看主句主语和动词的关系：主动发出 → 变 **V-ing**；被动承受 → 变 **V-ed**！",
        table: {
          headers: ["完整状语从句", "瘦身后的分词短语（更地道简洁！）", "逻辑关系"],
          rows: [
            ["When she heard the good news, she smiled.", "Hearing the good news, she smiled.", "she 主动 hear → Hearing"],
            ["Because it is seen from the hill, the city looks small.", "Seen from the hill, the city looks small.", "city 被看 → Seen"],
            ["After he had finished his work, he went home.", "Having finished his work, he went home.", "先完成再发生 → Having done"],
            ["If weather permits, we will go out.（主语不同！）", "Weather permitting, we will go out.", "主语不同不能删 → 保留主语叫【独立主格】"]
          ]
        }
      },
      {
        heading: "悬垂分词避坑（最重要检查点！）",
        text: "读到开头是 `V-ing / V-ed ...,` 的句子，**逗号后面的主语必须就是前面动作的发出者/承受者**！\n❌ Walking in the park, a dog bit him.（难道是狗在散步？）\n✅ Walking in the park, **he** was bitten by a dog."
      }
    ],
    mistakes: [
      {
        wrong: "Seeing from the top of the tower, the town looks tiny.",
        right: "Seen from the top of the tower, the town looks tiny.",
        why: "逗号后的主语是 the town（小镇），小镇不会自己看，是“被从塔顶看”，所以必须用过去分词 Seen！"
      }
    ],
    examples: [
      ["Not knowing what to do, I asked my teacher for help.", "不知道该怎么办，我向老师求助了。（分词否定把 Not 放最前面）"],
      ["Deeply moved by the story, she began to cry.", "被这个故事深深打动，她哭了起来。"],
      ["Time permitting, I'd love to visit Kyoto as well.", "如果时间允许，我也想去京都看看。（独立主格）"]
    ],
    quiz: [
      {
        q: "“因为生病了，他待在家里休息。” ____ ill, he stayed at home to rest.",
        options: ["Feel", "Felt", "Feeling", "To feel"],
        answer: 2,
        explain: "逗号后的主语 he 主动“感觉（feel）”不舒服，用现在分词 Feeling 作原因状语。"
      },
      {
        q: "“如果给予更多时间，我们能做得更好。” ____ more time, we could do it much better.",
        options: ["Giving", "Given", "Give", "To give"],
        answer: 1,
        explain: "逗号后主语是 we，我们是“被给予”更多时间（被动关系），所以用过去分词 Given。"
      }
    ]
  },

  // ==================== 第 7 章：高阶语法与长难句实战 ====================
  {
    id: "7-1",
    chapter: "第 7 章 · 高阶与长难句实战",
    bookRef: "第 2–3 册难点",
    title: "7.1 虚拟语气完全图解（If 三大公式 + wish / suggest）",
    intro: "很多人觉得虚拟语气深不可测，其实它只有**一个核心动作：把真实时态统一往过去退一格**，向对方发出暗号——“兄弟，我现在说的是纯粹假设/白日梦，不是真的！”",
    sections: [
      {
        heading: "If 非真实条件句三大黄金公式（对比记忆！）",
        text: "记住一个口诀：**退格表虚拟，主句带 would**！",
        table: {
          headers: ["假设的时间", "If 从句动词（往过去退格）", "主句动词", "经典例句"],
          rows: [
            ["与【现在】事实相反", "一般过去式（be 一律用 were）", "would / could / might + V原形", "If I were a bird, I would fly to you."],
            ["与【过去】事实相反", "had + done（过去完成时）", "would / could / might + have done", "If I had studied harder, I would have passed."],
            ["与【将来】可能相反", "过去式 / should do / were to do", "would / could / might + V原形", "If it should snow tomorrow, we would stay home."]
          ]
        }
      },
      {
        heading: "wish 与“建议/要求/命令”动词的虚拟用法",
        text: "1. **wish + 从句**（但愿……，同样往过去退一格）：\n   • 盼现在：I wish I **knew** his name.（真希望我现在知道）\n   • 悔过去：I wish I **hadn't said** that.（真后悔当初说了那话）\n2. **一坚持（insist）、二命令（order/command）、三建议（suggest/advise/recommend）、四要求（demand/require/request/ask）** 后面接 that 从句时，从句动词一律用 **`(should) + 动词原形`**（无论主语是不是第三人称单数！）：\n   例：He suggested that she **(should) go** at once."
      }
    ],
    mistakes: [
      {
        wrong: "If I was rich, I will buy a big house.",
        right: "If I were rich, I would buy a big house.",
        why: "与现在事实相反的虚拟语气：从句 be 动词习惯用 were，主句必须用 would（不能用真实将来的 will）！"
      },
      {
        wrong: "The doctor advised that he stays in bed.",
        right: "The doctor advised that he (should) stay in bed.",
        why: "advise 表达“建议”时，后面 that 从句省略 should，直接接动词原形 stay，不要加 s！"
      }
    ],
    examples: [
      ["If I were you, I wouldn't miss this chance.", "如果我是你，我不会错过这个机会。"],
      ["If you had told me earlier, I could have helped you.", "如果你早点告诉我，我当时就能帮你了。"],
      ["I wish I could speak both English and Japanese fluently.", "我真希望能说一口流利的英语和日语。"]
    ],
    quiz: [
      {
        q: "“如果昨天没下雨，我们就去野餐了。” If it ____ yesterday, we ____ for a picnic.",
        options: ["didn't rain / would go", "hadn't rained / would have gone", "hasn't rained / will go", "wouldn't rain / had gone"],
        answer: 1,
        explain: "时间是 yesterday（与过去事实相反），从句用 hadn't done，主句用 would have done。"
      },
      {
        q: "“老板要求每个人按时到场。” The boss demanded that everyone ____ on time.",
        options: ["arrives", "arrived", "arrive", "will arrive"],
        answer: 2,
        explain: "demand 属于“要求类”动词，后面 that 从句用 (should) + 动词原形 arrive。"
      }
    ]
  },
  {
    id: "7-2",
    chapter: "第 7 章 · 高阶与长难句实战",
    bookRef: "第 3 册高频",
    title: "7.2 强调句、倒装句与常用省略",
    intro: "学完普通陈述句，想看懂新概念 3–4 册里那些铿锵有力的名句，只需要认识这 3 种“修辞包装术”：打聚光灯的**强调句**、语序翻转的**倒装句**、追求简洁的**省略句**。",
    sections: [
      {
        heading: "三大特殊句式一表掌握",
        text: "遇到倒装句别慌，把它当成“把助动词提到主语前面的强调语气”就秒懂：",
        table: {
          headers: ["句式", "结构公式", "一秒识别 & 例句"],
          rows: [
            ["强调句", "It is/was + 被强调部分 + that/who + 其余部分", "检验法：删掉 It is/was 和 that 句子依然完整！例：It was 【yesterday】 that I met him."],
            ["否定词前置倒装", "Never / Seldom / Little / Hardly / Not only + 助动词/be + 主语 + 动词", "否定副词放句首，后面像问句一样倒装！例：Never 【have I】 seen such a thing."],
            ["Only + 状语倒装", "Only + 介词短语/副词/从句 + 助动词 + 主语 + 动词", "Only in this way 【can we】 solve the problem.（注意 Only 修饰主语时不倒装！）"],
            ["肯定/否定附和", "So / Neither + 助动词/be + 主语（我也一样 / 我也不）", "I like tea. — So do I. / I can't swim. — Neither can I."]
          ]
        }
      }
    ],
    mistakes: [
      {
        wrong: "Never I have heard such a funny story.",
        right: "Never have I heard such a funny story.",
        why: "否定副词 Never 放到句首表强调时，必须触发部分倒装，把助动词 have 提到主语 I 前面！"
      },
      {
        wrong: "Not only did he read the article, but also did he recite it.",
        right: "Not only did he read the article, but he also recited it.",
        why: "Not only ... but also ... 放句首时，记住【前倒后不倒】：只倒装 Not only 这半句，后半句保持正常语序！"
      }
    ],
    examples: [
      ["It was my teacher who encouraged me to keep going.", "正是我的老师鼓励我坚持下去。"],
      ["Only when you lose your health do you realize its value.", "只有当你失去健康时，才会意识到它的珍贵。"],
      ["If possible, please reply before Friday.", "如果可能的话，请在周五前回复。（状语从句省略 it is）"]
    ],
    quiz: [
      {
        q: "“直到他摘下墨镜，我才认出他来。” Not until he took off his sunglasses ____ him.",
        options: ["I recognized", "did I recognize", "I did recognize", "recognized I"],
        answer: 1,
        explain: "否定结构 Not until... 置于句首，主句必须部分倒装：助动词 did + 主语 I + 动词原形 recognize。"
      },
      {
        q: "下列哪一句是真正的【强调句】？（提示：删掉 It is/was...that 看剩下是否完整）",
        options: ["It is clear that he is lying.", "It is a pity that you missed the show.", "It was in Beijing that we met.", "It is important that we arrive early."],
        answer: 2,
        explain: "删掉 It was 和 that，C 剩下 in Beijing we met（We met in Beijing，完整！）；其他三句都是 it 作形式主语的主语从句。"
      }
    ]
  },
  {
    id: "7-3",
    chapter: "第 7 章 · 高阶与长难句实战",
    bookRef: "直通新概念 3–4 册",
    title: "7.3 长难句拆解实战（手把手拆新概念 3 & 4 册原句！）",
    intro: "恭喜你一路学到这里！现在你已经掌握了英语语法的全部底层零件。最后一课，我们直接拿**新概念 3、4 册的真实长难句**练手，教你用吴应时老师的思路，3 步把 40 词超长句秒拆成简单句！",
    sections: [
      {
        heading: "长难句拆解万能 3 步法",
        text: "**第 1 步：找连词和标点，切开从句**（看到 that, which, who, when, because, 逗号就画一道竖线）；\n**第 2 步：找全句唯一的“主句谓语动词”，锁定主干**（谁干了什么）；\n**第 3 步：把介词短语、定语从句、分词短语用括号括起来**，当作给主干贴的“修饰标签”，顺着逻辑一读就懂！"
      },
      {
        heading: "实战拆解 2 句新概念经典长难句",
        text: "看看学完前面 7 章后，新概念 3、4 册的压轴句子是不是瞬间变得像透明玻璃一样清晰：",
        table: {
          headers: ["新概念原句", "3 步透视拆解（主干 + 修饰层）"],
          rows: [
            [
              "When reports came into London Zoo that a wild puma had been spotted 45 miles south of London, they were not taken seriously.（新概念 3 第 1 课）",
              "① 主干：they were not taken seriously（这些报告没受重视 — 被动语态）\n② 时间状语从句：[When reports came into London Zoo...]（当报告传进动物园时）\n③ 同位语从句：(that a wild puma had been spotted...) 解释 reports 的具体内容，含过去完成时被动 had been spotted！"
            ],
            [
              "The only way that they can preserve their history is to recount it as sagas—legends handed down from one generation of storytellers to another.（新概念 4 第 1 课）",
              "① 主干：The only way is to recount it as sagas（唯一的方法就是把历史当传说讲述 — 主系表，不定式作表语）\n② 定语从句：(that they can preserve their history) 修饰 way\n③ 同位语 + 过去分词定语：{legends} (handed down from...) 解释 sagas，被一代代口口相传（过去分词表被动）。"
            ]
          ]
        }
      }
    ],
    mistakes: [
      {
        wrong: "看到 30 个词的句子就从左到右逐词硬译，译到一半忘了主语是谁。",
        right: "先跳过所有 (定语) 和 [状语]，花 3 秒把主语 + 主句谓语抓出来，再往主干上挂修饰！",
        why: "结合本站第 2–4 册课文下方内置的「吴应时语法符号划分与逐句精讲」，每读一课拆 3 句，1 个月后看长难句就会形成本能！"
      }
    ],
    examples: [
      ["When reports came into London Zoo that a wild puma had been spotted 45 miles south of London, they were not taken seriously.", "当伦敦动物园接到报告说在伦敦以南 45 英里处发现一只美洲狮时，这些报告并没有受到重视。"],
      ["The only way that they can preserve their history is to recount it as sagas—legends handed down from one generation of storytellers to another.", "他们保存历史的唯一方法，就是把历史当作英雄传说来讲述——由一代代讲述人口口相传下去。"]
    ],
    quiz: [
      {
        q: "句子 “The girl standing by the window who wears a red coat is my sister.” 的核心主干是：",
        options: ["The girl standing by the window", "The girl wears a red coat", "The girl is my sister", "The window is my sister"],
        answer: 2,
        explain: "standing by the window 是分词作定语，who wears a red coat 是定语从句，全都是修饰 The girl 的；唯一的主干是 The girl is my sister！"
      },
      {
        q: "在 “We can read of things that happened 5,000 years ago, where people first learned to write.” 中，主句的核心主干是：",
        options: ["We can read of things", "things happened 5,000 years ago", "people first learned to write", "we learned to write"],
        answer: 0,
        explain: "that happened... 和 where people... 分别是修饰 things 和 Near East 的定语从句，主句主干非常简短：We can read of things！"
      }
    ]
  }
]);
