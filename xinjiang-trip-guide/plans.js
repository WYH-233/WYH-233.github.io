(function () {
  'use strict';

  const RESEARCH_DATE = '2026-08-21';
  const UPDATED_AT = '2026-08-21';
  const point = (id, name, lat, lng, kind, time, desc, detail = '', extra = {}) => ({ id, name, lat, lng, kind, time, desc, detail, ...extra });
  const meal = (id, name, mealType, area, lat, lng, price, dishes, verdict, caveat, tags) => ({
    id, name, city: area, mealType, area, lat, lng, price, dishes, verdict, caveat, tags,
    researchedAt: RESEARCH_DATE, confidence: 'medium'
  });
  const xhsSearch = keyword => `https://www.xiaohongshu.com/search_result?keyword=${encodeURIComponent(keyword)}`;

  const MEALS = {
    d1a: meal('d1a', '天山天池景区餐饮点', '午餐候选', '天山天池', 43.884, 88.130, '以现场菜单为准', '面食、简餐、热饮', '不绕路，适合第一天景区内快速解决。', '国庆客流大，建议准备车上简餐作为备用。', ['顺路', '快速', '备用']),
    d1b: meal('d1b', '富蕴县城新疆菜', '晚餐', '富蕴县城', 46.99, 89.52, '以现场菜单为准', '拌面、炒菜、烤肉、抓饭', '抵达后就近用餐，适合长途驾驶日。', '具体门店按当天地图营业状态选择，不为餐厅绕路。', ['县城', '新疆菜', '低压力']),
    d1c: meal('d1c', '可可托海镇简餐', '晚餐备选', '可可托海镇', 47.20, 89.90, '以现场菜单为准', '面食、汤饭、炒菜', '若当天直接住可可托海，优先选择住宿片区附近餐饮。', '小镇晚间选择有限，建议不要太晚抵达。', ['备选', '不绕路', '早吃']),

    d2a: meal('d2a', '可可托海景区餐饮点', '午餐候选', '可可托海景区', 47.20, 89.90, '以现场菜单为准', '热汤面、简餐、饮品', '景区内解决午餐，避免中午往返镇区。', '以当日开放和营业状态为准，车上备水和能量棒。', ['景区内', '补给', '顺路']),
    d2b: meal('d2b', '可可托海镇哈萨克风味餐厅', '晚餐', '可可托海镇', 47.20, 89.90, '以现场菜单为准', '手抓肉、烤肉、奶茶、面食', '适合体验当地风味，晚餐后早休息。', '辛辣和油腻程度先询问，四人点菜不要过量。', ['当地风味', '晚餐', '小镇']),
    d2c: meal('d2c', '车上简餐与便利店补给', '备用', '可可托海镇', 47.20, 89.90, '按实际采购', '面包、牛奶、水果、饮水', '天气或景区排队时的低风险备选。', '不替代正餐，仅用于延迟用餐或早出发。', ['低风险', '备用', '补给']),

    d3a: meal('d3a', '布尔津冷水鱼餐厅', '晚餐', '布尔津县城', 47.70, 86.88, '以现场菜单为准', '冷水鱼、一鱼多吃、烤肉', '布尔津代表性地方风味，适合四人分食。', '按斤或公斤计价，点鱼前确认重量、单价和做法。', ['地方特色', '四人适合', '先问价']),
    d3b: meal('d3b', '河堤夜市烧烤', '晚餐备选', '布尔津河堤片区', 47.70, 86.88, '以现场菜单为准', '烤羊肉、烤鱼、馕、凉菜', '适合看河边夜景和感受边城烟火气。', '国庆可能拥挤，停车和等位以当日情况为准。', ['夜市', '烧烤', '备选']),
    d3c: meal('d3c', '布尔津县城家常新疆菜', '低风险备选', '布尔津县城', 47.70, 86.88, '以现场菜单为准', '拌面、炒菜、抓饭、汤饭', '适合不想吃鱼或抵达较晚的团队。', '优先选择停车方便、明码标价的店。', ['清淡备选', '不绕路', '晚到']),

    d4a: meal('d4a', '喀纳斯景区餐饮点', '午餐候选', '喀纳斯景区', 48.82, 87.04, '以现场菜单为准', '热汤面、简餐、饮品', '进入景区后就近用餐，不因餐厅折返。', '景区选择有限，建议携带少量干粮。', ['景区内', '补给', '顺路']),
    d4b: meal('d4b', '贾登峪餐饮片区', '晚餐', '贾登峪', 48.45, 87.02, '以现场菜单为准', '新疆菜、面食、炒菜', '住贾登峪时最省心的晚餐区域。', '国庆客流高，尽量提前用餐。', ['换乘区', '不绕路', '早吃']),
    d4c: meal('d4c', '车上简餐与景区补给', '备用', '喀纳斯换乘区', 48.45, 87.02, '按实际采购', '饮水、面包、能量棒', '排队时间较长时使用，避免因饥饿影响游览。', '不要在景区道路或换乘通道边随意用餐。', ['备用', '补给', '低风险']),

    d5a: meal('d5a', '喀纳斯村餐饮点', '午餐', '喀纳斯村', 48.82, 87.04, '以现场菜单为准', '汤面、炒菜、简餐', '深度游当天就地解决，减少换乘折返。', '以当天营业状态为准，不把网红餐厅作为刚性安排。', ['村内', '顺路', '午餐']),
    d5b: meal('d5b', '贾登峪新疆菜餐厅', '晚餐', '贾登峪', 48.45, 87.02, '以现场菜单为准', '烤肉、炒菜、面食', '游览后回到住宿区域用餐。', '若末班换乘时间提前，需优先返回，不要压线。', ['住宿区', '晚餐', '早吃']),
    d5c: meal('d5c', '自带冷餐与热饮', '备用', '喀纳斯景区', 48.82, 87.04, '按实际采购', '三明治、坚果、饮水', '适合天气好、想把时间留给三湾和观鱼台的团队。', '只在允许区域使用，带走垃圾。', ['备用', '轻食', '不绕路']),

    d6a: meal('d6a', '禾木村餐饮点', '午餐', '禾木村', 48.57, 87.13, '以现场菜单为准', '汤饭、面食、炒菜', '到村后就近解决，适合不离开村落核心区域。', '国庆用餐高峰排队明显，错峰更省时间。', ['村内', '顺路', '错峰']),
    d6b: meal('d6b', '禾木村图瓦风味餐饮', '晚餐', '禾木村', 48.57, 87.13, '以现场菜单为准', '烤肉、奶茶、炖菜、面食', '适合感受村落夜间烟火气。', '住宿区和餐饮点较分散，提前确认步行或摆渡方式。', ['当地风味', '晚餐', '村落']),
    d6c: meal('d6c', '禾木村简餐与热饮', '备用', '禾木村', 48.57, 87.13, '以现场菜单为准', '热饮、面包、汤面', '清晨看景或晚到时的低压力选择。', '不建议把餐饮安排压到景区末班车之后。', ['备用', '热饮', '低压力']),

    d7a: meal('d7a', '乌尔禾镇新疆菜', '晚餐', '乌尔禾镇', 46.08, 85.69, '以现场菜单为准', '拌面、烤肉、炒菜、抓饭', '抵达魔鬼城附近后就近用餐。', '如果看完日落较晚，优先选择住宿片区附近餐饮。', ['镇上', '不绕路', '晚到']),
    d7b: meal('d7b', '世界魔鬼城景区简餐', '补给', '乌尔禾魔鬼城', 46.09, 85.89, '以现场菜单为准', '饮水、简餐、零食', '适合下午入园前补充体力。', '不要依赖景区内餐饮，建议提前在乌尔禾镇补给。', ['景区', '补给', '备用']),
    d7c: meal('d7c', '乌尔禾镇清淡家常菜', '低风险备选', '乌尔禾镇', 46.08, 85.69, '以现场菜单为准', '炒菜、汤饭、面食', '适合长途驾驶后不想吃烧烤的团队。', '按当天地图营业状态选择。', ['清淡备选', '长途后', '低风险']),

    d8a: meal('d8a', '新疆国际大巴扎美食区', '午餐候选', '乌鲁木齐二道桥', 43.78, 87.61, '以现场菜单为准', '烤肉、抓饭、烤包子、酸奶', '返程前安排经典新疆小吃和民俗街区。', '国庆人流大，注意集合点和随身物品。', ['经典', '小吃', '市区']),
    d8b: meal('d8b', '二道桥餐饮街', '晚餐候选', '乌鲁木齐二道桥', 43.78, 87.61, '以现场菜单为准', '烤肉、拌面、馕、凉菜', '适合不想进入大巴扎内部时的备选。', '停车和拥堵以当日地图为准。', ['备选', '新疆菜', '市区']),
    d8c: meal('d8c', '乌鲁木齐住宿片区家常菜', '低风险备选', '乌鲁木齐市区', 43.83, 87.62, '以现场菜单为准', '炒菜、面食、清淡餐', '适合早班机、还车或不想再逛景区的团队。', '不为最后一餐额外绕路。', ['低风险', '返程前', '不绕路'])
  };

  const SCENIC_NOTES = {
    'xhs-tianchi-search': { id: 'xhs-tianchi-search', kind: 'search', title: '实时检索：天山天池秋色与国庆实况', author: '小红书搜索', query: '天山天池 国庆 秋色 实况 机位', url: xhsSearch('天山天池 国庆 秋色 实况 机位'), showcase: '优先查看近期图片里的湖面颜色、雪线、低云和游客密度；不要把滤镜后的蓝绿色当作必然效果。', researchedAt: RESEARCH_DATE },
    'xhs-keketuohai-search': { id: 'xhs-keketuohai-search', kind: 'search', title: '实时检索：可可托海秋色与神钟山实况', author: '小红书搜索', query: '可可托海 国庆 秋色 实况 神钟山', url: xhsSearch('可可托海 国庆 秋色 实况 神钟山'), showcase: '重点看额尔齐斯河、白桦林和峡谷步道是否泥泞，结合笔记发布日期判断叶色窗口。', researchedAt: RESEARCH_DATE },
    'xhs-wucaitan-search': { id: 'xhs-wucaitan-search', kind: 'search', title: '实时检索：五彩滩日落与大风实况', author: '小红书搜索', query: '五彩滩 国庆 日落 实况 机位', url: xhsSearch('五彩滩 国庆 日落 实况 机位'), showcase: '重点看日落前光线、河岸风力、栈道拥挤度和末班车；不要为追光站到护栏外或道路上。', researchedAt: RESEARCH_DATE },
    'xhs-kanas-search': { id: 'xhs-kanas-search', kind: 'search', title: '实时检索：喀纳斯三湾与秋色实况', author: '小红书搜索', query: '喀纳斯 国庆 秋色 实况 三湾 观鱼台', url: xhsSearch('喀纳斯 国庆 秋色 实况 三湾 观鱼台'), showcase: '优先看神仙湾晨雾、月亮湾河曲和观鱼台天气；将排队、换乘和拍摄视角一起判断。', researchedAt: RESEARCH_DATE },
    'xhs-hemus-search': { id: 'xhs-hemus-search', kind: 'search', title: '实时检索：禾木晨雾与秋色村落实况', author: '小红书搜索', query: '禾木 国庆 晨雾 秋色 实况 观景台', url: xhsSearch('禾木 国庆 晨雾 秋色 实况 观景台'), showcase: '重点看清晨雾气、木屋村落、禾木河和观景台步行状态；晨雾不是每天都有，住一晚更有机会。', researchedAt: RESEARCH_DATE },
    'xhs-hemus-winter-note': { id: 'xhs-hemus-winter-note', kind: 'note', title: '禾木旅拍实景参考（冬季样片）', author: '哈吉米❀', url: 'https://www.xiaohongshu.com/explore/674e50460000000002029cdc', showcase: '公开可定位的禾木村落实景笔记；这是冬季样片，只用于理解木屋、村落层次和取景方向，不代表国庆叶色。', researchedAt: RESEARCH_DATE },
    'xhs-devil-search': { id: 'xhs-devil-search', kind: 'search', title: '实时检索：乌尔禾魔鬼城日落实况', author: '小红书搜索', query: '乌尔禾魔鬼城 国庆 日落 实况', url: xhsSearch('乌尔禾魔鬼城 国庆 日落 实况'), showcase: '重点看日落方向、风沙强度、观光车停靠点和人流；大风或到达过晚时直接放弃拍摄。', researchedAt: RESEARCH_DATE }
  };

  const scenic = {
    tianchi: { title: '雪山湖泊与高山森林', summary: '天山天池是国庆北疆环线的开场名片，秋季湖色、雪山和林线层次明显。', features: ['雪山湖泊', '高山针叶林', '湖畔观景台'], best: '上午至午后', stay: '2–3小时', address: '昌吉州阜康市天山天池景区', ticket: '成人参考 ¥95 + 区间车 ¥60；实名预约', hours: '旺季参考 08:00–19:00；停止售检票时间以预约页为准', condition: '国庆客流较大；风雨或低云时不追求登高，按景区开放和换乘安排调整。', officialUrl: 'https://www.xjtstc.com/', officialLabel: '天池官网', noteRefs: ['xhs-tianchi-search'] },
    keketuohai: { title: '额尔齐斯河峡谷与金色白桦林', summary: '可可托海将峡谷、河流、花岗岩地貌和秋色森林集中在一处，是国庆很适合的秋景段。', features: ['额尔齐斯河', '神钟山', '白桦林', '峡谷地貌'], best: '上午至下午', stay: '4–5小时', address: '阿勒泰地区富蕴县可可托海镇', ticket: '成人参考 ¥116；学生、老人票以官网票务页为准', hours: '官网当前工作时间 09:00–18:00；实际入园和区间车以当天公告为准', condition: '景区内步行和换乘时间较长，穿防滑鞋；不要在临水和崖边冒险拍照。', officialUrl: 'https://www.keketuohai.com.cn/', officialLabel: '可可托海官网', noteRefs: ['xhs-keketuohai-search'] },
    wucaitan: { title: '额尔齐斯河岸的彩色雅丹', summary: '五彩滩以河流、彩色丘陵和夕阳反差见长，适合做布尔津途中的日落停留。', features: ['彩色丘陵', '额尔齐斯河', '落日剪影'], best: '日落前1–2小时', stay: '1.5–2小时', address: '阿勒泰地区布尔津县额尔齐斯河北岸', ticket: '成人参考 ¥45；优惠与套票以现场/购票页为准', hours: '参考 09:00–21:30；日落前入园，末班车以现场为准', condition: '风大、无遮阴；只在栈道和观景台拍摄，不越过护栏。', noteRefs: ['xhs-wucaitan-search'] },
    kanas: { title: '湖泊、三湾与阿尔泰彩林', summary: '喀纳斯是本线路的主景，秋季看湖色、雪山、白桦林和晨雾的组合。', features: ['喀纳斯湖', '神仙湾晨雾', '月亮湾', '卧龙湾', '观鱼台'], best: '三湾清晨；湖区午后', stay: '1–2天', address: '阿勒泰地区布尔津县喀纳斯景区，贾登峪换乘中心进入', ticket: '成人一日进参考 ¥230（门票160 + 一进区间车70）；二日进/全域票另计', hours: '夏季参考 08:00–20:00；村内公交和观鱼台以预约页为准', condition: '旺季私家车通常停在换乘中心，进入核心区域按景区交通；天气、客流和末班车优先于拍摄计划。', officialUrl: 'https://www.kns.gov.cn/', officialLabel: '喀纳斯官网', noteRefs: ['xhs-kanas-search'] },
    hemus: { title: '图瓦村落与禾木河晨雾', summary: '禾木的核心价值是木屋村落、河谷、白桦林和清晨炊烟，住一晚比当天往返更值得。', features: ['图瓦木屋', '禾木河', '观景台', '晨雾炊烟'], best: '清晨和日落前', stay: '1天1夜', address: '阿勒泰地区布尔津县禾木哈纳斯蒙古民族乡禾木村', ticket: '成人参考 ¥75（门票50 + 往返区间车约25）；票型可能变化', hours: '旺季参考 08:00–20:00；部分票务页显示至22:00，以官方预约页为准', condition: '村内道路和停车按当日管理；不要把车停在消防通道、草地或未施划区域。', officialUrl: 'https://www.kns.gov.cn/', officialLabel: '喀纳斯/禾木官网', noteRefs: ['xhs-hemus-search', 'xhs-hemus-winter-note'] },
    devil: { title: '风蚀雅丹与荒漠日落', summary: '世界魔鬼城提供与北疆森林完全不同的荒漠地貌，下午到日落时光影最有层次。', features: ['雅丹地貌', '荒漠风蚀', '观光车', '日落光影'], best: '下午至日落', stay: '2–3小时', address: '克拉玛依市乌尔禾区龙脊路200号', ticket: '成人参考 ¥62（门票42 + 区间车20）；优惠票另计', hours: '参考开放 08:30–20:30；政府公告售票 09:30–19:30', condition: '风大、日晒强；乘坐景区交通并遵守边界，不站入道路或地质遗迹保护区。', officialUrl: 'https://www.weh.gov.cn/weh/ggwhfw/202408/223dfbf05da447a686c4c26b8e9e53a.shtml', officialLabel: '乌尔禾区政府公告', noteRefs: ['xhs-devil-search'] }
  };

  const CHECKLIST = [
    { title: '证件与预订', items: [
      { id: 'id-all', text: '四人身份证件随身携带，预约信息与证件姓名一致' },
      { id: 'car-booking', text: '租车确认车型、第二驾驶员、里程、保险、押金和还车时间' },
      { id: 'lodging-booking', text: '可可托海、布尔津、贾登峪/喀纳斯、禾木、乌尔禾住宿已确认' },
      { id: 'ticket-check', text: '喀纳斯、禾木、可可托海和魔鬼城开放及购票规则出发前复核' }
    ]},
    { title: '穿衣与健康', items: [
      { id: 'layers', text: '每人准备短袖、抓绒或卫衣、轻薄羽绒/保暖层和防风外套' },
      { id: 'shoes', text: '防滑运动鞋或短款徒步鞋，避免新鞋直接长途使用' },
      { id: 'sun', text: '帽子、墨镜、防晒霜、润唇膏' },
      { id: 'health', text: '个人常用药、晕车用品和必要健康用品各自携带' }
    ]},
    { title: '自驾与共享物品', items: [
      { id: 'water', text: '车上准备饮用水、能量棒、方便食品和保温杯' },
      { id: 'power', text: '充电宝、车载充电线、手机支架和备用导航方案' },
      { id: 'car-safety', text: '出发前检查轮胎、备胎、玻璃水、刹车和油量' },
      { id: 'trash', text: '纸巾、湿巾、垃圾袋和密封袋，沿途不乱丢垃圾' },
      { id: 'weather-refresh', text: '出发前7天、72小时和前一晚刷新天气、降雪和道路通行信息' }
    ]}
  ];

  const SOURCES = {
    holiday: { title: '国务院办公厅：2026年节假日安排', note: '2026年国庆节为10月1日至7日，共7天；8天行程需要额外安排1天。', url: 'https://www.beijing.gov.cn/cs/gncs/zcwj/202603/t20260327_4568275.html' },
    traffic: { title: '新疆交通运输厅：国庆公路交通服务提示', note: '参考历年国庆交通提示，喀纳斯—禾木、布尔津等景区连接路段需预留缓行时间；2026年出行前复核最新公告。', url: 'https://jtyst.xinjiang.gov.cn/xjjtysj/zwgg/202309/c6245d7a8a32461381e1484ad42e5104.shtml' },
    s21: { title: '新疆交通运输厅：S21阿乌高速通车信息', note: 'S21是乌鲁木齐往阿勒泰方向的快捷通道，长途驾驶仍需按服务区和天气安排休息。', url: 'https://jtyst.xinjiang.gov.cn/xjjtysj/jtyw/202112/8339090c5c7f4398b6190f741ac1f19c.shtml' },
    autumn: { title: '中国天气网：喀纳斯秋色窗口', note: '喀纳斯赏秋通常覆盖9月中下旬至10月上旬，具体叶色受当年温度和霜冻影响。', url: 'https://www.peopleapp.com/column/30050402496-500007118753' },
    kanas: { title: '喀纳斯票务与景区交通公开信息', note: '喀纳斯、禾木核心区域的私家车、区间车和门票规则可能随季节、客流和天气调整，购票时以官方平台为准。', url: 'https://gat.xinjiang.gov.cn/gat/xjgawjw/202405/5897d00670e944f8acc8f1952f5a8601.shtml' },
    devil: { title: '乌尔禾区政府：世界魔鬼城票务公告', note: '魔鬼城开放和售票时间需以景区最新公告为准；国庆前再次确认。', url: 'https://www.weh.gov.cn/weh/ggwhfw/202408/223dfbf05da447a686c4c26b8e9e53a.shtml' },
    devil2026: { title: '乌尔禾区政府：2026年全域文旅政策', note: '提供2026年乌尔禾景区与住宿活动信息，具体优惠和适用人群需现场或官方渠道复核。', url: 'https://www.weh.gov.cn/weh/zxft/202606/b635f68fb5064ba597e58ca7d644e1ab.shtml' },
    weather: { title: 'Open-Meteo天气服务', note: '页面可在出发前刷新沿途天气；长期日期显示为不可用时，应参考气候基线并等待进入预报窗口。', url: 'https://open-meteo.com/en/docs' },
    duku: { title: '新疆交通部门：独库公路季节性通行', note: '独库公路受降雪、结冰和施工管理影响，不作为本次国庆环线的刚性通道。', url: 'https://www.xjyl.gov.cn/xjylz/c110928/202510/b939d224bdf84126881930439f58bfdc.shtml' },
    tianchi: { title: '天山天池官网与预约入口', note: '成人门票、区间车和预约规则以天池官网及其官方预约渠道为准。页面中的金额是2026年8月公开信息快照，国庆前需复核。', url: 'https://www.xjtstc.com/' },
    keketuohai: { title: '可可托海景区官网票务', note: '官网当前展示成人票参考价和景区咨询入口；国庆开放时段、区间车和优惠票以当天票务页为准。', url: 'https://www.keketuohai.com.cn/' },
    amap: { title: '高德地图 JS API 2.0 安全配置', note: '高德 JS API 需要自行申请 Web 端 Key 与安全密钥；公开部署建议使用域名限制和代理，不在仓库提交真实密钥。', url: 'https://lbs.amap.com/api/javascript-api-v2/guide/abc/jscode' }
  };

  const plan = {
    id: 'xinjiang-2026-national-day-classic',
    meta: { title: '国庆北疆经典秋色环线', shortTitle: '北疆经典秋色', startEnd: '乌鲁木齐往返', status: '路线方案', days: 8, party: '4人自驾', distance: '乌鲁木齐—天山天池—可可托海—喀纳斯—禾木—乌尔禾环线', intensity: '中高；D1、D3、D7为长途驾驶日', budget: '约2.6万—4.3万元/4人，不含往返新疆机票', summary: '国庆北疆经典秋色环线：天山天池、可可托海、五彩滩、喀纳斯、禾木和世界魔鬼城。住宿只写区域，便于按实时房价和取消规则选择。', updatedAt: UPDATED_AT },
    overview: {
      title: '国庆北疆经典秋色自驾 · 乌鲁木齐往返',
      lede: '8天7夜，把新疆北疆最具代表性的雪山湖泊、峡谷森林、彩滩、图瓦村落和雅丹地貌串成一条环线。',
      sections: [
        { label: 'CLASSIC', title: '景点名片更齐全', copy: '本版加入天山天池和可可托海，保留喀纳斯、禾木、五彩滩、乌尔禾魔鬼城，适合第一次国庆去新疆、希望覆盖经典景色的团队。' },
        { label: 'TRADE-OFF', title: '只保留一条主线', copy: '8天不再加入赛里木湖、那拉提和独库公路。西线与阿勒泰方向相反，独库公路又受天气、施工和季节通行影响，全部塞入会变成长途赶路。' },
        { label: 'STAY', title: '住宿按区域安排', copy: '建议两间双床房：可可托海2晚、布尔津1晚、贾登峪或喀纳斯2晚、禾木1晚、乌尔禾1晚。住宿区域只用于路线结构，不构成商家推荐。' },
        { label: 'DRIVE', title: 'D7是全程硬日', copy: '禾木清晨出发前往乌尔禾并看魔鬼城日落，约6–7小时驾驶；必须两位司机轮换。若降雪或疲劳，直接取消魔鬼城，不用冒险赶景点。' }
      ],
      notice: { title: '国庆前必须复核', copy: '确认景区开放、区间车、末班车、山路天气、车辆限制和住宿取消规则；道路安全和景区管理优先于固定计划。' },
      compression: [
        { label: '出现降雪或结冰', copy: '取消禾木—乌尔禾长途赶路，改住布尔津或贾登峪，保留安全缓冲。' },
        { label: '想加入赛里木湖', copy: '用赛里木湖替换可可托海，不要在8天内同时加入东西两条线。' },
        { label: '同行者不耐长途', copy: '删除乌尔禾魔鬼城，D7从禾木返回布尔津或乌鲁木齐附近，降低驾驶压力。' }
      ]
    },
    overviewMarkers: [
      { name: '乌鲁木齐', lat: 43.8256, lng: 87.6168 }, { name: '天山天池', lat: 43.884, lng: 88.130 }, { name: '可可托海', lat: 47.20, lng: 89.90 }, { name: '布尔津', lat: 47.70, lng: 86.88 }, { name: '喀纳斯', lat: 48.82, lng: 87.04 }, { name: '禾木', lat: 48.57, lng: 87.13 }, { name: '乌尔禾魔鬼城', lat: 46.09, lng: 85.89 }
    ],
    days: [
      { id: 'd1', label: 'D1', date: '10月1日 · 国庆第1天', dateISO: '2026-10-01', title: '乌鲁木齐 → 天山天池 → 可可托海', subtitle: '从天山湖泊进入北疆秋色', route: '乌鲁木齐 → 天山天池 → 阜康/富蕴方向 → 可可托海', drive: '约430–500公里，6–7小时，含天池游览', routeMode: 'drive', mealRefs: ['d1a', 'd1b', 'd1c'], weather: { name: '天山天池', lat: 43.884, lng: 88.130, decision: '山区早晚偏冷，若低云、降雪或换乘排队严重，缩短天池停留，优先按时到达可可托海。' }, routeStops: [
        point('d1-s1', '乌鲁木齐市区', 43.8256, 87.6168, 'start', '07:30', '取车、加满油后出发。', '两位司机轮换，长途日不建议晚起。', { driveVia: true }),
        point('d1-s2', '天山天池', 43.884, 88.130, 'spot', '09:00', '游览雪山湖泊和高山森林。', '国庆客流和换乘时间可能增加；天气不好时不追求登高。', { scenic: scenic.tianchi, driveVia: true }),
        point('d1-s3', '可可托海镇住宿片区', 47.20, 89.90, 'hotel', '18:30', '抵达后办理入住、补给和休息。', '住宿区域仅用于路线结构，不推荐具体商家；请确认停车、暖气和取消规则。', { navigable: false, driveVia: true }),
        point('d1-s4', '可可托海镇', 47.20, 89.90, 'end', '19:30', '就近晚餐，早休息。', '如果抵达晚，不再安排景区活动。', { driveVia: true })
      ], reminders: [{ title: '长途驾驶闸门', copy: '如15:00仍未离开天池，不要再追加其他景点，直接前往住宿片区。' }], alternatives: ['天池天气差：减少游览，保留湖区观景', '抵达可可托海过晚：D2早上直接进景区，取消镇上闲逛'] },
      { id: 'd2', label: 'D2', date: '10月2日 · 国庆第2天', dateISO: '2026-10-02', title: '可可托海一日游', subtitle: '峡谷、河流、花岗岩与金色白桦林', route: '可可托海景区 → 额尔齐斯河峡谷 → 神钟山方向 → 返回镇区', drive: '景区内换乘和步行，全天约5–7小时', routeMode: 'drive', mealRefs: ['d2a', 'd2b', 'd2c'], weather: { name: '可可托海', lat: 47.20, lng: 89.90, decision: '秋季早晚冷、景区风口明显；如雨雪导致步道湿滑，优先峡谷主线和安全观景台。' }, routeStops: [
        point('d2-s1', '可可托海镇住宿片区', 47.20, 89.90, 'start', '08:00', '早餐后前往景区。', '提前准备水、零食和保暖层。', { navigable: false, driveVia: true }),
        point('d2-s2', '可可托海景区', 47.20, 89.90, 'spot', '09:00', '游览额尔齐斯河峡谷、神钟山及秋色森林。', '以景区当日开放和换乘线路为准，不在临水、崖边和非开放区域拍照。', { scenic: scenic.keketuohai, driveVia: true }),
        point('d2-s3', '可可托海镇住宿片区', 47.20, 89.90, 'hotel', '17:30', '返回住宿片区休息。', '住宿区域非商家推荐点。', { navigable: false, driveVia: true }),
        point('d2-s4', '可可托海镇', 47.20, 89.90, 'end', '18:30', '晚餐和补给。', '晚上不再安排长距离移动。', { driveVia: true })
      ], reminders: [{ title: '秋色主场', copy: 'D2把时间完整给可可托海，不再加塞可可托海镇外小景点。' }], alternatives: ['雨雪或步道湿滑：减少徒步，保留主峡谷和观景台', '景区人流过大：错峰吃午餐，先走主线'] },
      { id: 'd3', label: 'D3', date: '10月3日 · 国庆第3天', dateISO: '2026-10-03', title: '可可托海 → 布尔津 → 五彩滩', subtitle: '从森林峡谷切换到额尔齐斯河彩滩', route: '可可托海 → 富蕴 → 北屯/布尔津 → 五彩滩日落', drive: '约300公里，4–5小时，含彩滩游览', routeMode: 'drive', mealRefs: ['d3a', 'd3b', 'd3c'], weather: { name: '布尔津', lat: 47.70, lng: 86.88, decision: '低海拔白天相对舒适、河滩风大；若日落前仍未到布尔津，不要压线赶五彩滩。' }, routeStops: [
        point('d3-s1', '可可托海镇住宿片区', 47.20, 89.90, 'start', '08:00', '早餐后出发。', '加满油，准备长途补给。', { navigable: false, driveVia: true }),
        point('d3-s2', '布尔津县城住宿片区', 47.70, 86.88, 'hotel', '14:00', '办理入住、放置行李。', '优先选停车方便、方便次日去喀纳斯的住宿区域。', { navigable: false, driveVia: true }),
        point('d3-s3', '五彩滩', 47.77, 86.99, 'spot', '16:30', '看彩色雅丹、额尔齐斯河和日落。', '日落时间随当地日期变化，国庆前复核景区开放和末班车。', { scenic: scenic.wucaitan, driveVia: true }),
        point('d3-s4', '布尔津县城住宿片区', 47.70, 86.88, 'end', '19:30', '返回县城晚餐。', '晚上不再安排额外景点。', { navigable: false, driveVia: true })
      ], reminders: [{ title: '五彩滩天气闸门', copy: '如果15:30仍未到布尔津，五彩滩改为可选，不为日落超速赶路。' }], alternatives: ['五彩滩关闭或大风：改为布尔津河堤散步', '长途疲劳：提前入住布尔津，取消彩滩'] },
      { id: 'd4', label: 'D4', date: '10月4日 · 国庆第4天', dateISO: '2026-10-04', title: '布尔津 → 喀纳斯', subtitle: '进入北疆秋色核心区', route: '布尔津 → 贾登峪换乘中心 → 喀纳斯湖/喀纳斯村', drive: '约120公里，3–4小时含检查、停车和换乘', routeMode: 'drive', mealRefs: ['d4a', 'd4b', 'd4c'], weather: { name: '喀纳斯', lat: 48.82, lng: 87.04, decision: '山区早晚接近冰点的可能性较高；如降雪、低云或换乘拥堵，优先湖区和村落，不追观鱼台。' }, routeStops: [
        point('d4-s1', '布尔津县城住宿片区', 47.70, 86.88, 'start', '07:30', '早餐后前往贾登峪。', '尽量早出发，避开景区入口高峰。', { navigable: false, driveVia: true }),
        point('d4-s2', '贾登峪换乘中心', 48.45, 87.02, 'transport', '10:30', '停车、购票或核验预约，换乘景区交通。', '景区内私家车安排以当日公告为准，不把车辆开入核心区作为默认计划。', { driveVia: true }),
        point('d4-s3', '喀纳斯湖与喀纳斯村', 48.82, 87.04, 'spot', '12:00', '游览湖区、村落和沿线观景点。', '先看湖区和村落，观鱼台视天气、排队和体力决定。', { scenic: scenic.kanas, driveVia: false }),
        point('d4-s4', '贾登峪住宿片区', 48.45, 87.02, 'hotel', '19:00', '返回住宿区域休息。', '住宿区域仅用于路线结构，提前确认末班换乘时间。', { navigable: false, driveVia: true })
      ], reminders: [{ title: '换乘优先', copy: '国庆期间把停车、购票、换乘排队纳入计划，不要按地图直线车程估算。' }], alternatives: ['换乘严重拥堵：只游喀纳斯湖和喀纳斯村', '降雪或低云：取消观鱼台，保留低海拔湖区'] },
      { id: 'd5', label: 'D5', date: '10月5日 · 国庆第5天', dateISO: '2026-10-05', title: '喀纳斯深度游', subtitle: '三湾、湖区与观鱼台择优安排', route: '喀纳斯换乘中心 → 神仙湾 → 月亮湾 → 卧龙湾 → 湖区/观鱼台', drive: '景区内换乘，全天约6–8小时', routeMode: 'drive', mealRefs: ['d5a', 'd5b', 'd5c'], weather: { name: '喀纳斯', lat: 48.82, lng: 87.04, decision: '晴天优先三湾和观鱼台；低云、雨雪或风大时留在湖区和村落，不在高处久留。' }, routeStops: [
        point('d5-s1', '贾登峪换乘中心', 48.45, 87.02, 'start', '07:30', '尽早进入景区，优先三湾。', '清晨保暖层、防滑鞋和饮水放在随身包。', { driveVia: true }),
        point('d5-s2', '神仙湾', 48.78, 87.05, 'spot', '09:00', '看晨雾、河湾和秋色森林。', '不走出栈道，不在临水处停留拍照。', { scenic: scenic.kanas, driveVia: false }),
        point('d5-s3', '月亮湾与卧龙湾', 48.75, 87.07, 'spot', '10:30', '连续游览三湾景观。', '按当天区间车停靠顺序调整，预留排队时间。', { scenic: scenic.kanas, driveVia: false }),
        point('d5-s4', '观鱼台或喀纳斯湖', 48.82, 87.04, 'spot', '14:00', '天气好且体力允许时前往观鱼台；否则留在湖区。', '观鱼台存在台阶和高处风力，天气和体力优先。', { scenic: scenic.kanas, driveVia: false }),
        point('d5-s5', '贾登峪住宿片区', 48.45, 87.02, 'end', '19:00', '返回住宿区域。', '提前确认末班车，避免错过换乘。', { navigable: false, driveVia: true })
      ], reminders: [{ title: '不要贪多', copy: '三湾是主线，观鱼台是天气与体力可选项；错过一个点不需要用危险赶路补回来。' }], alternatives: ['风雪天气：神仙湾、月亮湾和村落为主', '人流过大：减少换乘点，选一处河湾慢慢看景'] },
      { id: 'd6', label: 'D6', date: '10月6日 · 国庆第6天', dateISO: '2026-10-06', title: '喀纳斯 → 禾木', subtitle: '住进图瓦村落，看晨雾与炊烟', route: '贾登峪/喀纳斯 → 禾木换乘中心 → 禾木村 → 观景台', drive: '约60–100公里，3–4小时含换乘和停车', routeMode: 'drive', mealRefs: ['d6a', 'd6b', 'd6c'], weather: { name: '禾木', lat: 48.57, lng: 87.13, decision: '禾木清晨和夜间偏冷；若山路降雪或道路管制，取消跨区移动，留在喀纳斯或贾登峪。' }, routeStops: [
        point('d6-s1', '贾登峪换乘中心', 48.45, 87.02, 'start', '08:00', '按当日景区交通方案前往禾木。', '不要默认私家车可进入村落核心，车辆按指定停车点停放。', { driveVia: true }),
        point('d6-s2', '禾木换乘中心', 48.58, 87.46, 'transport', '11:30', '停车、换乘或办理入村手续。', '以当日停车和摆渡管理为准。', { driveVia: false }),
        point('d6-s3', '禾木村', 48.57, 87.13, 'spot', '13:00', '游览图瓦木屋、禾木河和村落街巷。', '不在消防通道、草地和未施划区域停车或拍照。', { scenic: scenic.hemus, driveVia: false }),
        point('d6-s4', '禾木观景台', 48.57, 87.13, 'spot', '17:00', '看村落全景、夕阳和炊烟。', '按体力选择步行或村内交通，不在坡边和临崖处停留。', { scenic: scenic.hemus, driveVia: false }),
        point('d6-s5', '禾木村住宿片区', 48.57, 87.13, 'hotel', '19:00', '入住木屋民宿区域，早休息。', '住宿区域仅用于路线结构；确认暖气、热水、停车和行李摆渡。', { navigable: false, driveVia: false })
      ], reminders: [{ title: '禾木值得住一晚', copy: '不要把禾木压缩成拍照打卡，至少保留一晚看第二天清晨。' }], alternatives: ['山路降雪：贾登峪继续住一晚，禾木改为天气允许时一日往返', '换乘排队过长：下午只游村落，取消观景台日落'] },
      { id: 'd7', label: 'D7', date: '10月7日 · 国庆第7天', dateISO: '2026-10-07', title: '禾木 → 乌尔禾魔鬼城', subtitle: '全程最硬驾驶日，下午看雅丹日落', route: '禾木 → 布尔津/福海方向 → 乌尔禾 → 世界魔鬼城', drive: '约400–500公里，6–7小时，必须两位司机轮换', routeMode: 'drive', mealRefs: ['d7a', 'd7b', 'd7c'], weather: { name: '乌尔禾', lat: 46.09, lng: 85.89, decision: '荒漠风大、日晒强；若山区降雪、驾驶员疲劳或到达过晚，取消魔鬼城，直接入住休息。' }, routeStops: [
        point('d7-s1', '禾木村住宿片区', 48.57, 87.13, 'start', '06:30', '清晨看晨雾后尽快出发。', 'D7不安排慢早餐和额外徒步，提前一天准备车上补给。', { navigable: false, driveVia: true }),
        point('d7-s2', '布尔津/福海方向补给点', 47.70, 86.88, 'supply', '11:30', '加油、吃饭、短休息。', '按实际路况选择安全服务区或县城，不在路肩停车拍照。', { driveVia: true }),
        point('d7-s3', '世界魔鬼城', 46.09, 85.89, 'spot', '16:00', '乘景区交通游览雅丹地貌，视到达时间看日落。', '景区开放、末班车和天气以当日公告为准；不越过护栏、不站入道路。', { scenic: scenic.devil, driveVia: true }),
        point('d7-s4', '乌尔禾镇住宿片区', 46.08, 85.69, 'hotel', '19:30', '入住、晚餐和休息。', '住宿区域仅用于路线结构，建议选择停车方便且可取消的房型。', { navigable: false, driveVia: true }),
        point('d7-s5', '乌尔禾镇', 46.08, 85.69, 'end', '20:00', '长途驾驶后不再安排夜游。', '若到达已晚，魔鬼城直接取消。', { driveVia: true })
      ], reminders: [{ title: '安全优先', copy: 'D7不以看魔鬼城日落为硬目标；驾驶疲劳、降雪和山路结冰出现任一项就取消景区。' }], alternatives: ['到达晚于17:00：不进魔鬼城，改为镇上休息', '山区降雪：禾木→布尔津，次日直接返乌鲁木齐'] },
      { id: 'd8', label: 'D8', date: '10月8日 · 返程日', dateISO: '2026-10-08', title: '乌尔禾 → 乌鲁木齐 → 返程', subtitle: '回到乌鲁木齐，留足还车和交通缓冲', route: '乌尔禾 → 克拉玛依方向 → 乌鲁木齐 → 还车/机场', drive: '约380公里，5–6小时，不含市区拥堵', routeMode: 'drive', mealRefs: ['d8a', 'd8b', 'd8c'], weather: { name: '乌鲁木齐', lat: 43.8256, lng: 87.6168, decision: '返程日不安排刚性景点；若返程时间充裕，可在二道桥短暂停留，否则直接还车。' }, routeStops: [
        point('d8-s1', '乌尔禾镇住宿片区', 46.08, 85.69, 'start', '07:30', '早餐后出发。', '提前检查油量、证件和车内物品。', { navigable: false, driveVia: true }),
        point('d8-s2', '乌鲁木齐市区', 43.8256, 87.6168, 'stop', '14:00', '视返程时间安排还车、午餐或二道桥短停。', '不把市区景点当作返程必做项目。', { driveVia: true }),
        point('d8-s3', '乌鲁木齐机场/车站方向', 43.90, 87.47, 'end', '按返程时间', '提前还车并前往机场或车站。', '建议至少预留3小时，国庆返程拥堵时进一步增加缓冲。', { driveVia: true })
      ], reminders: [{ title: '返程闸门', copy: '如果返程时间早，D8直接还车；只有在时间充裕时才去二道桥。' }], alternatives: ['返程较晚：二道桥安排1–2小时', '遇到高速拥堵：取消所有市区停留，直接前往机场或车站'] }
    ],
    checklistAdditions: [{ title: '新疆自驾专项', items: [
      { id: 'second-driver', text: '至少两位司机轮换，D1、D3、D7提前约定换班点' },
      { id: 'fuel', text: 'S21、山区和长途段在县城或服务区提前加油' },
      { id: 'winter-road', text: '若临近出发降雪，确认车型、轮胎、保险和临时管制' },
      { id: 'soft-luggage', text: '喀纳斯、禾木换乘日尽量使用软包，减少搬运行李' }
    ]}],
    packingGuide: [{ title: '国庆北疆分层穿衣', note: '乌鲁木齐、布尔津、乌尔禾和喀纳斯/禾木温差明显；以可增减的层次穿衣，不把厚羽绒全天穿在身上。', items: [
      { name: '速干短袖或薄长袖', quantity: '每人2–3件', note: '低海拔白天和车内使用。' },
      { name: '抓绒或卫衣', quantity: '每人1–2件', note: '山区早晚和阴天增加保暖。' },
      { name: '轻薄羽绒或保暖层', quantity: '每人1件', note: '喀纳斯、禾木清晨和夜间使用。' },
      { name: '防风防雨外套', quantity: '每人1件', note: '湖边、彩滩和魔鬼城风大，兼顾小雨。' },
      { name: '防滑鞋、帽子、手套', quantity: '每人各1', note: '秋季湿滑、低温和长时间步行时使用。' }
    ]}],
    shoppingList: [{ title: '出发前共享采购', note: '沿途补给并非每段都方便，车上保留基础水和食物。', items: [
      { id: 'water', name: '饮用水', quantity: '车上常备', priority: '必备', note: '长途和景区步行时使用。' },
      { id: 'snack', name: '能量棒、面包、坚果', quantity: '每人少量', priority: '建议', note: 'D1、D3、D7长途驾驶日备用。' },
      { id: 'power', name: '充电宝、车载充电线', quantity: '至少2套', priority: '必备', note: '地图、预约和联系司机都依赖手机。' },
      { id: 'rain', name: '折叠伞或轻便雨衣', quantity: '家庭2套', priority: '建议', note: '应对山地阵雨和低云天气。' },
      { id: 'trash', name: '垃圾袋、湿巾、纸巾', quantity: '家庭装1套', priority: '必备', note: '沿途文明出行，不把垃圾留在自然景区。' }
    ]}],
    reservations: [
      { status: '必须提前', title: '禾木与贾登峪/喀纳斯住宿', copy: '国庆优先锁定可取消房型；确认暖气、热水、停车、行李摆渡和取消规则。住宿区域只作为路线结构，不构成商家推荐。' },
      { status: '必须提前', title: '租车与第二驾驶员', copy: '建议选择5–7座SUV或空间较大的MPV，确认不限里程、保险、第二驾驶员、押金、异地救援和还车时间。' },
      { status: '开放即订', title: '喀纳斯、禾木景区票务', copy: '通过景区官方公众号或官方票务小程序购票；确认实名制、区间车、私家车停车点和末班车。不要仅凭第三方攻略页面判断价格或开放状态。' },
      { status: '开放即订', title: '可可托海与天山天池', copy: '国庆前确认门票、区间车和客流管理，优先选择可调整的日期安排。' },
      { status: '建议提前', title: '世界魔鬼城', copy: '出发前确认开放、售票和观光车时间；日落属于天气依赖项目，不要为赶日落疲劳驾驶。', url: 'https://www.weh.gov.cn/weh/ggwhfw/202408/223dfbf05da447a686c4c26b8e9e53a.shtml' },
      { status: '出发前72小时', title: '道路和天气复核', copy: '重点查看S21、布尔津—喀纳斯、喀纳斯—禾木、禾木—乌尔禾沿线天气、降雪、结冰和临时交通管制。', url: 'https://jtyst.xinjiang.gov.cn/xjjtysj/zwgg/202309/c6245d7a8a32461381e1484ad42e5104.shtml' }
    ],
    budget: { scope: '4人团队、两间房、中档住宿、SUV，国庆动态价格', rows: [
      { name: '租车与保险', amount: '约6000–10000元', basis: '8天SUV/MPV、第二驾驶员和保险配置。' },
      { name: '油费、过路费、停车', amount: '约2500–4000元', basis: '约1600–2000公里，按车型、绕行和高速通行变化。' },
      { name: '住宿7晚', amount: '约10000–18000元', basis: '禾木、贾登峪/喀纳斯国庆波动最大。' },
      { name: '餐饮', amount: '约5000–7000元', basis: '4人8天，景区与县城餐饮价格不同。' },
      { name: '门票与区间交通', amount: '约2000–3500元', basis: '按最终官方票价、优惠资格和景区交通核算。' }
    ], total: '约2.6万–4.3万元/4人，不含往返新疆机票', totalNote: '国庆房价、租车、门票和景区交通以最终订单和官方公告为准。', note: '这是决策预算，不是固定报价。' },
    sourceIds: ['holiday', 'traffic', 's21', 'autumn', 'kanas', 'devil', 'devil2026', 'weather', 'duku', 'tianchi', 'keketuohai', 'amap']
  };

  window.TRIP_SHARED = Object.freeze({ researchDate: RESEARCH_DATE, itineraryUpdatedAt: UPDATED_AT, meals: MEALS, scenicNotes: SCENIC_NOTES, checklist: CHECKLIST, sources: SOURCES, commonSourceIds: [] });
  window.TRIP_PLANS = Object.freeze([plan]);
}());
