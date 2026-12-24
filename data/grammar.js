// 英语核心语法手册（7 大模块，共 52 条，对应新概念英语 1–3 册核心语法体系）
// 字段：[code, module, bookRef, title, formula, logic, pitfall, examples([[en, cn], ...])]
window.NCE.registerGrammar([
  // ==================== 一、句子骨架（8 条） ====================
  [
    "G01", "句子骨架", "第 1–2 册", "五大基本句型（所有英文句子的地基）",
    "SV / SVP / SVO / SVOO / SVOC",
    "无论英文长难句有多长，剥掉修饰成分后，主干永远逃不出这 5 种：主谓、主系表、主谓宾、主谓双宾、主谓宾补。",
    "区分双宾（SVOO：give me a book，me≠book）和宾补（SVOC：make me happy，happy 描述 me 的状态）。",
    [
      ["Last week I went to the theatre.", "上星期我去看戏了。（SV 主谓）"],
      ["He made the room clean and tidy.", "他把房间打扫得干净整洁。（SVOC 主谓宾补）"]
    ]
  ],
  [
    "G02", "句子骨架", "第 1 册", "There be 存在句",
    "There + be (is/are/was/were/will be/has been) + 主语 + 地点/时间",
    "表示“某处存在某物”，真正的主语在 be 动词后面；没有“某人拥有”的意思（拥有用 have）。",
    "并列多个主语时遵循【就近原则】：There is a pen and two books on the desk.；千万别写成 There have...",
    [
      ["There is a book and two pens on the table.", "桌子上有一本书和两支笔。"],
      ["There will be a meeting tomorrow afternoon.", "明天下午将有一场会议。"]
    ]
  ],
  [
    "G03", "句子骨架", "第 1 册", "一般疑问句、特殊疑问句与反意疑问句",
    "助动词/be/情态动词 + 主语 + 动词...？ ｜ 陈述句, 简短疑问？",
    "英文提问的核心动作是“把助动词/be 提到主语前”；反意疑问句遵循“前肯后否，前否后肯”。",
    "反意疑问句中，前句含 hardly / never / little / few 等半否定词时，后半句必须用【肯定】：He hardly smokes, does he?",
    [
      ["Do you always get up so late?", "你总是起得这么晚吗？"],
      ["She has never been to London, has she?", "她从没去过伦敦，对吧？"]
    ]
  ],
  [
    "G04", "句子骨架", "第 1–2 册", "感叹句（What vs How）",
    "What + (a/an) + adj. + n. (+ 主谓)! ｜ How + adj./adv. (+ 主谓)!",
    "看被感叹的核心词是【名词】还是【形容词/副词】：修饰名词用 What，修饰形容词/副词用 How。",
    "不可数名词（weather, news, music, advice）前面不能加 a/an：What fine weather it is!",
    [
      ["What a nice day it is!", "多好的天气啊！"],
      ["How fast time flies!", "时间过得真快啊！"]
    ]
  ],
  [
    "G05", "句子骨架", "第 1 册", "祈使句与 Let's 建议句",
    "(Please) 动词原形... ｜ Don't + 动词原形... ｜ Let's + 动词原形...",
    "省略主语 you，直接用动词原形开头表示命令、请求、建议或警告。",
    "祈使句 + and/or + 简单句（相当于条件句）：Hurry up, or you will miss the train.",
    [
      ["Don't judge a book by its cover.", "不要以貌取人。"],
      ["Keep trying, and you will succeed sooner or later.", "继续努力，你迟早会成功的。"]
    ]
  ],
  [
    "G06", "句子骨架", "第 2 册", "It 作形式主语与形式宾语",
    "It is + adj./n. + (for/of sb.) + to do / that... ｜ find/think/make + it + adj. + to do",
    "英文讨厌“头重脚轻”，主语或宾语是不定式/从句时，先用 it 占位，把真正的内容放到句子后面。",
    "形容人的品质（kind, polite, foolish）用 of sb.；形容事物的性质（easy, important, necessary）用 for sb.。",
    [
      ["It is very kind of you to help me.", "你帮我真是太好了。"],
      ["I find it hard to remember all these rules at once.", "我发现一次记住所有规则挺难的。"]
    ]
  ],
  [
    "G07", "句子骨架", "第 2 册", "全部否定与部分否定",
    "部分否定：not + all/every/both ｜ 全部否定：none / neither / nobody / nothing",
    "英文里的 not all / not every 不是“全都不”，而是“并非全部都（有的行、有的不行）”。",
    "All that glitters is not gold. 意思是“闪光的不一定都是金子”，别错翻成“闪光的都不是金子”。",
    [
      ["Not everyone agrees with this plan.", "并不是每个人都同意这个计划。"],
      ["Neither of the two answers is correct.", "这两个答案都不对。"]
    ]
  ],
  [
    "G08", "句子骨架", "第 1–2 册", "并列句与核心并列连词",
    "简单句1 + and / but / or / so / yet / while + 简单句2",
    "用并列连词把两个地位平等的句子连在一起，表达顺承、转折、选择、因果或对比。",
    "英文中【不能用逗号直接连接两个独立句子】（逗号拼接错误），且 because 和 so、although 和 but 不能同时出现在一个句子里！",
    [
      ["I turned round and looked at the man and the woman angrily.", "我转过身，生气地看着那一男一女。"],
      ["She loves coffee, while her brother prefers tea.", "她喜欢咖啡，而她哥哥更喜欢茶。"]
    ]
  ],

  // ==================== 二、词法核心（8 条） ====================
  [
    "G09", "词法核心", "第 1–2 册", "冠词精讲（a / an / the / 零冠词）",
    "泛指单数：a / an ｜ 特指双方已知：the ｜ 抽象/泛指复数/三餐学科：零冠词",
    "a/an 看【发音】不看字母（元音音素前用 an）；the 的核心含义就是“你我都知道特指的那个”。",
    "an hour / an honest man（h 不发音用 an）；a university / a useful book（u 发 /juː/ 辅音音素用 a）。",
    [
      ["He is an honest man who always keeps his word.", "他是个总是信守诺言的诚实人。"],
      ["The sun rises in the east and sets in the west.", "太阳东升西落。"]
    ]
  ],
  [
    "G10", "词法核心", "第 1 册", "可数名词与不可数名词",
    "可数：单数需加冠词，复数加 -s/-es ｜ 不可数：无复数，用 a piece/cup/bit of 计量",
    "英文对“能数清个体”和“抽象/物质整体”划分极其严格；单个可数名词不能裸奔（必须带冠词或限定词）。",
    "高频不可数陷阱：information, advice, news, furniture, luggage, equipment, progress（都不能加 s 或 a！）。",
    [
      ["Could you give me a piece of advice?", "你能给我一条建议吗？"],
      ["No news is good news.", "没有消息就是好消息。"]
    ]
  ],
  [
    "G11", "词法核心", "第 1–2 册", "名词所有格（'s 与 of 结构）",
    "有生命：Tom's book / students' desks ｜ 无生命：the door of the room ｜ 双重所有格：a friend of mine",
    "表示所属关系；复数以 s 结尾只需加撇号（teachers' office），不规则复数加 's（children's books）。",
    "a friend of my father's（我父亲的众多朋友之一）强调“之一”，注意后面要带 's。",
    [
      ["Today's newspaper has an interesting story.", "今天的报纸上有一篇有趣的报道。"],
      ["He is a close friend of mine.", "他是我的一位密友。"]
    ]
  ],
  [
    "G12", "词法核心", "第 1 册", "人称代词、物主代词与反身代词",
    "主格 I / 宾格 me / 形物代 my / 名物代 mine / 反身代词 myself",
    "动词和介词后面一律用宾格；主语和宾语指同一个人时必须用反身代词（enjoy oneself, teach oneself）。",
    "名词性物主代词 = 形容词性物主代词 + 名词（mine = my book），后面绝对不能再跟名词。",
    [
      ["This handbag isn't yours; it's mine.", "这个手提包不是你的，是我的。"],
      ["Did you enjoy yourself at the party?", "你在派对上玩得开心吗？"]
    ]
  ],
  [
    "G13", "词法核心", "第 1–2 册", "高频易混不定代词",
    "a few / few（可数）｜ a little / little（不可数）｜ another / the other / others",
    "带 a 表肯定（“有一点”），不带 a 表否定（“几乎没有”）；the other 指两者中的另一个，another 指三者及以上中的又一个。",
    "some 常用于肯定句，但表委婉请求/希望得到肯定回答的疑问句也用 some：Would you like some tea?",
    [
      ["Hurry up! We have very little time left.", "快点！我们剩下的时间几乎没了。"],
      ["I don't like this shirt; could you show me another one?", "我不喜欢这件衬衫，能给我看另一件吗？"]
    ]
  ],
  [
    "G14", "词法核心", "第 1–2 册", "时间与地点核心介词（at / on / in / for / since / by）",
    "点用 at（at 7:00）｜ 某天用 on（on Monday）｜ 较长时段用 in（in 2026 / in July）",
    "空间逻辑同理：小点/精确位置用 at，表面接触用 on，封闭立体范围用 in。",
    "for + 时间段（for 3 years），since + 时间点（since 2023）；by + 时间点表“不晚于/到……为止”。",
    [
      ["We arrived at the station on a rainy morning.", "我们在一个雨天早晨到达了车站。"],
      ["Please finish the report by Friday afternoon.", "请在周五下午之前完成这份报告。"]
    ]
  ],
  [
    "G15", "词法核心", "第 1–2 册", "形容词与副词的比较级、最高级",
    "A + be + 比较级 + than + B ｜ as + 原级 + as ｜ the + 比较级..., the + 比较级...",
    "单音节词加 -er/-est，多音节词前加 more/most；最高级前通常加 the（副词最高级可省）。",
    "much / a lot / far / even 可以修饰比较级（much better），但【绝对不能用 very 修饰比较级】！",
    [
      ["The more you practice, the more confident you become.", "你练得越多，就越自信。"],
      ["This exercise is much easier than I expected.", "这个练习比我预想的简单多了。"]
    ]
  ],
  [
    "G16", "词法核心", "第 2–3 册", "词性辨析：连词 vs 介词",
    "连词 + 完整句子（because / although / while）｜ 介词 + 名词/动名词（because of / despite / during）",
    "决定选连词还是介词，只看后面跟的是【带主谓的句子】还是【名词短语/doing】。",
    "最常考错题：despite / in spite of 后面只能接名词或 doing，不能直接接句子（接句子要加 the fact that）。",
    [
      ["We stayed at home because of the heavy rain.", "因为大雨，我们待在了家里。"],
      ["Despite feeling tired, he finished all the work.", "尽管很累，他还是完成了所有工作。"]
    ]
  ],

  // ==================== 三、核心时态全景（10 条） ====================
  [
    "G17", "核心时态", "第 1 册", "一般现在时（Simple Present）",
    "主语 + 动词原形（第三人称单数加 -s/-es）",
    "表达经常性的习惯、客观真理、当前状态，以及时间/条件状语从句中的【主将从现】。",
    "第三人称单数（he/she/it）别忘加 s；主将从现：If it rains tomorrow, we will stay home.（从句不用 will rain）",
    [
      ["Water boils at 100 degrees Celsius.", "水在 100 摄氏度沸腾。"],
      ["I will call you as soon as I arrive in Shanghai.", "我一到上海就给你打电话。"]
    ]
  ],
  [
    "G18", "核心时态", "第 1 册", "现在进行时（Present Continuous）",
    "am / is / are + V-ing",
    "表示此刻正在发生的动作、现阶段一直在做的事，或已安排好的近期将来计划。",
    "表示静态归属、心理或感官的动词（know, believe, belong, like, own）通常不用进行时。",
    [
      ["She is preparing for the JLPT exam these days.", "她最近一直在备考 JLPT。"],
      ["We are leaving for Beijing tomorrow morning.", "我们明天一早动身去北京。"]
    ]
  ],
  [
    "G19", "核心时态", "第 1–2 册", "一般过去时（Simple Past）",
    "主语 + 动词过去式（V-ed / 不规则过去式）",
    "动作纯粹发生在过去某个明确时间（yesterday, last week, in 2020, two days ago），与现在完全切断。",
    "只要句中出现明确的过去时间状语（如 yesterday / last year），就必须用一般过去时，不能用现在完成时！",
    [
      ["I went to the theatre last week and had a very good seat.", "上星期我去看戏，座位非常好。"],
      ["She bought a new laptop three days ago.", "她三天前买了一台新笔记本电脑。"]
    ]
  ],
  [
    "G20", "核心时态", "第 2 册", "过去进行时（Past Continuous）",
    "was / were + V-ing",
    "描绘过去某一时刻“正在进行”的背景动作，常与一般过去时搭配（大背景进行时 + 突然发生的短动作用过去时）。",
    "经典新概念场景：I was reading a book when the phone suddenly rang.（看书是背景，电话响是突然打断）",
    [
      ["When I arrived, they were still having dinner.", "我到达的时候，他们还在吃晚饭。"],
      ["While I was walking in the park, I met an old friend.", "我在公园散步时遇到了一位老朋友。"]
    ]
  ],
  [
    "G21", "核心时态", "第 1–2 册", "一般将来时（will vs be going to）",
    "will + V原形 ｜ am/is/are going to + V原形",
    "will 偏重说话时的临时决定、意愿或客观预测；be going to 偏重事先计划好的打算或有明显迹象即将发生。",
    "看到乌云密布说 Look at those dark clouds! It's going to rain.（有明显迹象用 be going to）。",
    [
      ["Don't worry, I'll help you carry that heavy box.", "别担心，我来帮你搬那个重箱子。"],
      ["I'm going to finish New Concept Book 2 this year.", "我打算今年把新概念第二册学完。"]
    ]
  ],
  [
    "G22", "核心时态", "第 1–2 册", "现在完成时（Present Perfect）",
    "have / has + 过去分词（done）",
    "连接“过去”与“现在”的桥梁：① 过去做过且对现在有影响（already/yet/just）；② 从过去一直持续到现在（for/since）。",
    "接 for/since 表示持续时，必须用【延续性动词】：不能说 He has died for 3 years，要说 He has been dead for 3 years。",
    [
      ["I have already read this article three times.", "这篇文章我已经读了三遍了。"],
      ["She has lived in Tokyo since 2021.", "她从 2021 年起就一直住在东京。"]
    ]
  ],
  [
    "G23", "核心时态", "第 2 册", "现在完成进行时（Present Perfect Continuous）",
    "have / has + been + V-ing",
    "强调一个动作从过去开始、一直持续到现在，并且**此刻仍在继续**（或刚刚停下仍留有痕迹，突出“一直在做”的持续感）。",
    "对比：I have read the book（读完了）vs I have been reading the book（一直在读，还没读完）。",
    [
      ["It has been raining all morning.", "整个上午一直在下雨。"],
      ["I have been learning Japanese for six months.", "我学日语已经坚持六个月了（还在继续）。"]
    ]
  ],
  [
    "G24", "核心时态", "第 2 册核心", "过去完成时（Past Perfect — “过去的过去”）",
    "had + 过去分词（done）",
    "必须在句中有一个“过去参照点”，表示在那个过去时间之前就已经完成的动作。",
    "没有过去参照点时绝不要乱用 had done！典型信号：by the time + 过去时, before + 过去时。",
    [
      ["When I got to the station, the train had already left.", "我赶到车站时，火车已经开走了。"],
      ["By the end of last year, he had memorized 2,000 words.", "到去年年底，他已经背了 2000 个词。"]
    ]
  ],
  [
    "G25", "核心时态", "第 2 册", "过去将来时（Past Future）",
    "would + V原形 ｜ was/were going to + V原形",
    "站在过去的时间点看当时将要发生的事，最常出现在主句为过去时的宾语从句里。",
    "主句是一般过去时（He said...），从句里的 will 必须跟着往后退一步变成 would。",
    [
      ["He promised that he would return the book on Monday.", "他答应周一还书。"],
      ["I was going to call you, but my phone died.", "我本来打算给你打电话的，但手机没电了。"]
    ]
  ],
  [
    "G26", "核心时态", "第 2–3 册", "将来进行时与将来完成时",
    "will be + V-ing（将来某刻正在做）｜ will have + done（到将来某时已完成）",
    "将来进行时描绘未来某个时间点正在进行的画面；将来完成时常与 by + 将来时间连用，表示“到那时就已经做完了”。",
    "新概念 2 第 37 课经典句型：By this time next week, we will have finished the project.",
    [
      ["At 8 o'clock tomorrow evening, I will be watching the match.", "明晚八点，我将会正在看比赛。"],
      ["By next June, she will have graduated from university.", "到明年六月，她就已经大学毕业了。"]
    ]
  ],

  // ==================== 四、语态与情态动词（6 条） ====================
  [
    "G27", "语态与情态", "第 1–2 册", "被动语态全时态框架",
    "各种时态的 be + 过去分词（done）",
    "当动作承受者更重要、或不知道/不必说出执行者时用被动。所有时态的被动只改变 be 的形式，后面的 done 永远不变！",
    "不及物动词（happen, occur, take place, appear, belong to）没有被动语态！别写 was happened。",
    [
      ["English is spoken all over the world.", "全世界都在说英语。"],
      ["The bridge is being repaired at the moment.", "这座桥目前正在维修中。"]
    ]
  ],
  [
    "G28", "语态与情态", "第 1–2 册", "情态动词：能力与请求（can / could / be able to / may）",
    "情态动词 + 动词原形（无人称变化）",
    "can 表一般能力；表过去某次具体“设法成功做成某事”时用 was/were able to，不用 could；could/may 表委婉请求。",
    "could 引导委婉请求时（Could you help me?），回答要用 can（Yes, I can.），不要答 Yes, I could。",
    [
      ["Although the fire spread quickly, everyone was able to escape.", "尽管火势蔓延很快，但大家都成功逃了出来。"],
      ["Could you please speak a little more slowly?", "请问您能说慢一点吗？"]
    ]
  ],
  [
    "G29", "语态与情态", "第 1–2 册", "情态动词：义务与建议（must / have to / should / need）",
    "must（主观必须）｜ have to（客观不得不）｜ should（应该）",
    "must 强调说话人主观意志；have to 强调外部规定或客观条件逼迫。",
    "最经典考点：Must I finish it today? 否定回答绝不能用 mustn't（禁止！），必须用 No, you needn't / don't have to（不必）。",
    [
      ["You mustn't smoke in the hospital.", "医院里严禁吸烟。"],
      ["You don't have to come early tomorrow.", "你明天不必早来。"]
    ]
  ],
  [
    "G30", "语态与情态", "第 2–3 册", "情态动词表推测（对现在 & 对过去）",
    "对现在：must/may/can't + V原形 ｜ 对过去：must/may/can't + have done",
    "肯定推测用 must（一定）、may/might（可能），否定推测用 can't（不可能）；加 have done 即表示对过去事情的推测或责备（should have done 本应该做却没做）。",
    "千万记住：表“不可能”只能用 can't，不能用 mustn't！",
    [
      ["The light is on; he must be working in his office.", "灯亮着，他一定正在办公室工作。"],
      ["You should have told me about this earlier.", "你本该早点把这件事告诉我的。"]
    ]
  ],
  [
    "G31", "语态与情态", "第 2 册核心", "used to do vs be used to doing",
    "used to + V原形（过去常常，现在不了）｜ be/get used to + n./V-ing（习惯于……）",
    "长得很像但完全不同：前者是助动词表“过去习惯”，后者里的 to 是【介词】，后面必须接名词或 doing！",
    "辨别：I used to get up early（以前常早起）vs I am used to getting up early（习惯早起）。",
    [
      ["There used to be an old cinema near my house.", "我家附近以前有一家老电影院。"],
      ["After a month, I got used to the fast pace of the city.", "一个月后，我习惯了这座城市的快节奏。"]
    ]
  ],
  [
    "G32", "语态与情态", "第 2 册", "使役动词与感官动词（省 to 不定式）",
    "make / let / have / see / hear / watch + sb. + V原形（全过程）/ V-ing（正在进行）",
    "主动语态中，这些动词后面的宾补不定式要【省略 to】；但变成被动语态时，to 必须还原回来！",
    "高频变形：He was seen to enter the building.（被动时还原 to）；have sth. done 表示“请别人做某事”（have my hair cut）。",
    [
      ["The funny story made everyone laugh.", "这个有趣的故事把大家都逗笑了。"],
      ["I heard someone knocking at the door just now.", "刚才我听见有人正在敲门。"]
    ]
  ],

  // ==================== 五、三大从句（8 条） ====================
  [
    "G33", "三大从句", "第 1–2 册", "宾语从句（陈述语序 + 时态呼应）",
    "主句动词 + that / if / whether / wh-词 + 主语 + 谓语",
    "把一个完整句子放进宾语位置。两大铁律：① 必须用【陈述语序】（不能倒装）；② 主句过去时，从句相应退回过去时态（客观真理除外）。",
    "别写成 Do you know where is the station? 正确语序：Do you know where the station is?",
    [
      ["Could you tell me how I can get to the airport?", "你能告诉我怎么去机场吗？"],
      ["I wasn't sure whether he would accept the offer.", "我不确定他是否会接受这份邀请。"]
    ]
  ],
  [
    "G34", "三大从句", "第 2–3 册", "主语、表语与同位语从句（名词性从句）",
    "What/That/Whether + 句子 + 谓语 ｜ The fact/news + that + 完整句子",
    "名词能当什么成分，句子加引导词就能当什么成分。what 在从句中充当主/宾语（“……的东西”），that 不充当成分只起连接作用。",
    "区分同位语从句（解释抽象名词 news/fact/idea 的具体内容，that 不可省）和定语从句（修饰限定，that 在从句中作成分）。",
    [
      ["What matters most is that you never give up.", "最重要的是你永不放弃。"],
      ["The news that our team won the match excited everyone.", "我们队赢得比赛的消息让所有人都很兴奋。"]
    ]
  ],
  [
    "G35", "三大从句", "第 2 册核心", "限制性定语从句（关系代词 who / which / that / whose）",
    "先行词 + who/whom/which/that/whose + 缺主语或宾语的从句",
    "把一个句子变成“超长形容词”放在名词后面修饰它！关系代词既连接从句，又在从句里充当主语、宾语或定语（作宾语时可省略）。",
    "先行词被最高级、序数词、all/only/the very 修饰或是不定代词 everything/nothing 时，关系代词只用 that 不用 which。",
    [
      ["The book (that) you lent me yesterday is fascinating.", "你昨天借给我的那本书太精彩了。"],
      ["I know a girl whose father is a famous architect.", "我认识一个父亲是著名建筑师的女孩。"]
    ]
  ],
  [
    "G36", "三大从句", "第 2–3 册", "关系副词定语从句（when / where / why & 介词 + which）",
    "时间 + when ｜ 地点 + where ｜ reason + why（等价于 介词 + which）",
    "判断用 which 还是 where/when，只看【从句里缺不缺主/宾语】：缺主宾用 which/that，主谓宾完整（只缺时间/地点状语）用 when/where！",
    "经典对比：This is the city which I visited.（visited 缺宾语）vs This is the city where I grew up.（grew up 不缺宾语）。",
    [
      ["I still remember the day when we first met.", "我仍然记得我们初次见面的那一天。"],
      ["That is the exact reason why I chose this job.", "那正是我选择这份工作的原因。"]
    ]
  ],
  [
    "G37", "三大从句", "第 2–3 册", "非限制性定语从句（逗号 + which / who）",
    "主句, + which / who + 从句（补充说明，去掉不影响主句完整）",
    "加了逗号就像括号里的补充备注；逗号 + which 还可以指代前面【一整件事】，翻译成“这一点 / 这使得……”。",
    "铁律：非限制性定语从句（有逗号）中，【绝对不能用 that】！只能用 which / who / whose / where / when。",
    [
      ["He passed the exam easily, which surprised all of us.", "他轻松通过了考试，这让我们所有人都很惊讶。"],
      ["My sister, who lives in Kyoto, sent me a postcard.", "我住在京都的姐姐给我寄了一张明信片。"]
    ]
  ],
  [
    "G38", "三大从句", "第 2 册", "时间与条件状语从句",
    "when / while / as / until / before / since ｜ if / unless / as long as",
    "给主句补充时间或条件背景。not...until 译为“直到……才……”；unless 等价于 if...not（“除非”）。",
    "while 后常接延续性动词/进行时；时间与条件状语从句中，用一般现在时表示将来（主将从现）。",
    [
      ["You won't make progress unless you keep practicing.", "除非你坚持练习，否则不会有进步。"],
      ["He didn't go to bed until he finished writing the essay.", "他直到写完文章才去睡觉。"]
    ]
  ],
  [
    "G39", "三大从句", "第 2–3 册", "原因、让步与结果状语从句",
    "because / since / as ｜ although / though / even though ｜ so + adj. + that / such + n. + that",
    "清晰表达逻辑关系：since/as 语气弱于 because（“既然”）；so...that 和 such...that 都译为“如此……以至于……”。",
    "so 修饰形容词/副词（so tired that...），such 修饰名词短语（such a good movie that...）；但 many/much/few/little 前只用 so！",
    [
      ["It was such an interesting book that I read it in one day.", "这本书太有趣了，我一天就读完了。"],
      ["Although it was raining heavily, they kept playing.", "尽管雨下得很大，他们还是继续踢球。"]
    ]
  ],
  [
    "G40", "三大从句", "第 2 册核心", "直接引语与间接引语（转述别人说的话）",
    "He said, 'I am busy.' → He said (that) he was busy.",
    "转述别人原话时，四大要素同步调整：人称（I→he）、时态（往过去退一格）、指示词（this→that, here→there）、时间（now→then, tomorrow→the next day）。",
    "转述祈使句用 tell/ask sb. (not) to do sth.：'Don't move!' → The officer told them not to move.",
    [
      ["She said that she had seen the film the day before.", "她说她前一天看过那部电影了。"],
      ["The teacher asked us not to make any noise.", "老师让我们不要发出任何噪音。"]
    ]
  ],

  // ==================== 六、非谓语动词（6 条） ====================
  [
    "G41", "非谓语动词", "第 2–3 册", "非谓语动词底层逻辑总览",
    "to do（目的 / 将来）｜ V-ing（主动 / 进行）｜ V-ed（被动 / 完成）",
    "一个简单句里只能有一个谓语动词；想放第二个动作，就必须脱掉时态变成非谓语。只记 6 个字：to do 将来、ing 主动、ed 被动！",
    "先找准全句唯一的【主谓语】，其余动词要么加连词变从句，要么改成非谓语，绝不能把两个原形动词直接堆在一起。",
    [
      ["I study every day to improve my English.", "我每天学习是为了提高英语。（to do 表目的）"],
      ["Built in 1920, the house still looks solid.", "建于 1920 年，这栋房子看起来依然坚固。（done 表被动完成）"]
    ]
  ],
  [
    "G42", "非谓语动词", "第 2 册", "动词不定式（to do 的核心用法）",
    "want/decide/plan/hope/refuse + to do ｜ in order to do ｜ enough to do / too...to...",
    "最常用来表达意图、目标、计划和结果（too...to... 表“太……而不能……”）。",
    "不定式的否定形式是把 not 放在 to 前面：He decided not to go.（不是 to not go）。",
    [
      ["She decided not to buy the expensive coat.", "她决定不买那件昂贵的大衣。"],
      ["He was too tired to walk any further.", "他累得再也走不动了。"]
    ]
  ],
  [
    "G43", "非谓语动词", "第 2 册", "动名词（V-ing 当名词用）",
    "V-ing 作主语（谓语用单数）｜ 介词 + V-ing ｜ enjoy / finish / avoid / mind / suggest + V-ing",
    "把一个动作“名词化”（“做某事这件事”），所有介词（about, without, look forward to, be good at）后面跟动词一律变 V-ing！",
    "超高频陷阱：look forward to / pay attention to / devote...to 里的 to 都是介词，后面必须加 V-ing！",
    [
      ["Reading aloud every morning helps build fluency.", "每天大声朗读有助于培养流利度。"],
      ["I'm looking forward to hearing from you soon.", "我期待很快收到你的回信。"]
    ]
  ],
  [
    "G44", "非谓语动词", "第 2–3 册", "接 to do 与 V-ing 含义迥异的高频动词",
    "remember / forget / regret / stop / try / mean + to do vs V-ing",
    "牢记底层逻辑：to do = 还没做/将要做；V-ing = 已经做过/正在做。",
    "remember to lock（记得去锁，还没锁）vs remember locking（记得锁过，已经锁了）；stop to rest（停下来去休息）vs stop smoking（戒烟）。",
    [
      ["Please remember to turn off the lights before leaving.", "离开前请记得关灯。"],
      ["I clearly remember meeting him in Beijing last year.", "我清楚地记得去年在北京见过他。"]
    ]
  ],
  [
    "G45", "非谓语动词", "第 2 册", "现在分词 vs 过去分词作定语和表语",
    "V-ing（令人……的 / 主动进行）｜ V-ed（感到……的 / 被动完成）",
    "情绪类动词变化最直观：-ing 描述事物“令人产生某种感觉”，-ed 描述人“自己感到某种情绪”。",
    "a developing country（发展中国家，进行中）vs a developed country（发达国家，已完成）。",
    [
      ["The movie was so boring that I almost fell asleep.", "这部电影太无聊了，我差点睡着。"],
      ["We were all amazed by the breathtaking view.", "我们都被这令人惊叹的景色震撼了。"]
    ]
  ],
  [
    "G46", "非谓语动词", "第 3 册核心", "分词短语作状语与独立主格",
    "V-ing / V-ed..., 主语 + 谓语 ｜ 名词 + V-ing/V-ed, 主语 + 谓语（独立主格）",
    "这是新概念 3–4 册最常用的“瘦身术”：把主语相同的状语从句去掉连词和主语，浓缩成分词短语；若主语不同，则保留各自逻辑主语构成独立主格。",
    "避坑：分词作状语时，它的逻辑主语必须与【主句主语完全一致】，否则会造成悬垂修饰语病句。",
    [
      ["Hearing the good news, she jumped up with joy.", "听到这个好消息，她高兴得跳了起来。"],
      ["Weather permitting, we will go hiking this Sunday.", "如果天气允许，我们这周日去徒步。"]
    ]
  ],

  // ==================== 七、高级与特殊句式（6 条） ====================
  [
    "G47", "高级与特殊句式", "第 2–3 册", "虚拟语气（一）：If 非真实条件句三大公式",
    "与现在相反：did → would do ｜ 与过去相反：had done → would have done ｜ 与将来相反：should/were to do → would do",
    "虚拟语气的本质非常简单：把真实时态统一【往过去退一格】，向听者发出“这是假设、并非事实”的信号！",
    "与现在事实相反时，if 从句的 be 动词不论人称习惯用 were（If I were you...）。",
    [
      ["If I were you, I would take that opportunity.", "如果我是你，我就会抓住那个机会。"],
      ["If he had left earlier, he wouldn't have missed the flight.", "如果他早点出发，就不会错过航班了。"]
    ]
  ],
  [
    "G48", "高级与特殊句式", "第 3 册", "虚拟语气（二）：wish / suggest / would rather",
    "wish + 过去式/had done ｜ suggest/insist/demand/recommend + that sb. (should) + V原形",
    "表示愿望（wish/if only）同样把时态退一格；表示“建议、要求、命令”的动词后面接从句，一律用 (should) + 动词原形。",
    "记住口诀“一坚持(insist)、二命令(order/command)、三建议(suggest/advise/recommend)、四要求(demand/require/request/ask)”。",
    [
      ["I wish I could speak Japanese fluently.", "我真希望能说一口流利的日语。"],
      ["The doctor suggested that he (should) take a few days off.", "医生建议他休假几天。"]
    ]
  ],
  [
    "G49", "高级与特殊句式", "第 2–3 册", "强调句型（It is/was ... that ...）",
    "It is / was + 被强调部分 + that (强调人可用 who) + 句子其余部分",
    "专门用来给句子里的某一个成分打聚光灯（主语、宾语、时间/地点状语都可以，但不能强调谓语动词）。",
    "一秒检验法：把 It is/was 和 that 全部删掉，剩下的词如果还能拼回一个完整正确的句子，它就是强调句！",
    [
      ["It was in this small café that we first met.", "正是在这家小咖啡馆里，我们初次相遇。"],
      ["It is persistence that turns dreams into reality.", "正是坚持把梦想变成了现实。"]
    ]
  ],
  [
    "G50", "高级与特殊句式", "第 3 册核心", "倒装句（否定词前置 & 方位词前置）",
    "部分倒装：Never / Seldom / Only + 状语 + 助动词 + 主语 + 动词 ｜ 全部倒装：Here/There/In + 动词 + 名词主语",
    "为了强调或平衡句子，把否定副词（never, hardly, not only, little）或 Only+状语 提到句首时，主句必须像疑问句一样把助动词提前。",
    "Not only... but also... 位于句首时，【只倒装前句，不倒装后句】：Not only did he read it, but he also memorized it.",
    [
      ["Never have I seen such a breathtaking sunset.", "我从未见过如此令人惊叹的日落。"],
      ["Only by practicing every day can you master a language.", "只有通过每天练习，你才能掌握一门语言。"]
    ]
  ],
  [
    "G51", "高级与特殊句式", "第 2–3 册", "省略与替代（so do I / neither do I / 状语从句省略）",
    "肯定附和：So + 助动词 + 主语 ｜ 否定附和：Neither/Nor + 助动词 + 主语 ｜ when/if/while + adj./V-ing/V-ed",
    "英语极力避免重复：状语从句主语与主句一致且含 be 动词时，可省略“主语 + be”（when young, if possible）。",
    "区分：So do I（我也一样，主语不同要倒装）vs So I do（我确实如此，主语相同不倒装）。",
    [
      ["I love classic movies. — So do I.", "我喜欢经典电影。——我也是。"],
      ["If necessary, you can contact me at any time.", "如果有必要，你可以随时联系我。"]
    ]
  ],
  [
    "G52", "高级与特殊句式", "第 3–4 册", "长难句拆解三步法（直通新概念 3–4 册）",
    "① 找谓语锁定主干 → ② 括号隔离介词短语/分词/从句 → ③ 按逻辑顺译",
    "新概念 3–4 册的 40 词超长句其实并不可怕，它只是在“五大基本句型”的骨架上，挂了介词短语、定语从句和分词修饰。",
    "阅读时别从左到右逐词硬啃：先圈出真正带时态的【主句谓语动词】，瞬间就能看清谁做了什么。",
    [
      ["When reports came into London Zoo that a wild puma had been spotted 45 miles south of London, they were not taken seriously.", "当伦敦动物园接到报告说伦敦以南 45 英里处发现美洲狮时，这些报告并没有受到重视。（主干：they were not taken seriously）"],
      ["Pumas are large, cat-like animals which are found in America.", "美洲狮是一种产于美洲、体形似猫的大型动物。（主干：Pumas are animals）"]
    ]
  ]
]);
