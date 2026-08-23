(function () {
  'use strict';

  const RESEARCH_DATE = '2026-08-23';
  const UPDATED_AT = '2026-08-23';
  const point = (id, name, lat, lng, kind, time, desc, detail = '', extra = {}) => ({ id, name, lat, lng, kind, time, desc, detail, ...extra });
  const meal = (id, name, mealType, area, lat, lng, price, dishes, verdict, caveat, tags) => ({
    id, name, city: area, mealType, area, lat, lng, price, dishes, verdict, caveat, tags,
    researchedAt: RESEARCH_DATE, confidence: 'medium'
  });
  const xhsSearch = keyword => `https://www.xiaohongshu.com/search_result?keyword=${encodeURIComponent(keyword)}`;

  const MEALS = {
    d1a: meal('d1a', '乌鲁木齐出发前补给', '早餐/补给', '乌鲁木齐市区', 43.8256, 87.6168, '按实际采购', '面包、奶制品、热饮', '长途出发前解决早餐并补足车上水食。', '不建议为了网红早餐在市区绕路。', ['长途日', '补给', '不绕路']),
    d1b: meal('d1b', '精河县城新疆菜', '午餐', '精河县城', 44.60, 82.89, '人均约 ¥50–80', '拌面、抓饭、炒菜、烤肉', '作为乌鲁木齐到赛里木湖之间的稳妥补给点。', '按当日地图营业和停车情况选择，吃完尽快出发。', ['县城', '补给', '长途日']),
    d1c: meal('d1c', '赛里木湖景区简餐', '晚餐备选', '赛里木湖', 44.60, 81.17, '以现场菜单为准', '汤面、简餐、热饮', '抵达湖区较晚时就近解决，不再开车找餐厅。', '景区餐饮选择和营业时间随季节变化，车上备能量棒。', ['景区内', '早吃', '备用']),
    d2a: meal('d2a', '赛里木湖景区餐饮点', '午餐', '赛里木湖', 44.60, 81.17, '以现场菜单为准', '面食、简餐、热饮', '环湖日把午餐放在景区内，减少折返。', '湖边风大，先确认营业点位置和排队情况。', ['景区内', '顺路', '热食']),
    d2b: meal('d2b', '霍城/清水河新疆菜', '晚餐', '霍城县清水河镇', 44.99, 80.88, '人均约 ¥50–90', '拌面、烤肉、炒菜', '从果子沟下来后顺路补给，适合四人分食。', '薰衣草花期已过，不为了花田额外绕路。', ['顺路', '县城', '新疆菜']),
    d2c: meal('d2c', '伊宁六星街餐饮片区', '晚餐备选', '伊宁市六星街', 43.91, 81.33, '人均约 ¥60–100', '烤肉、格瓦斯、抓饭、冰淇淋', '到伊宁后感受街区烟火气，选择多。', '节假日停车和等位明显，先找停车再决定门店。', ['街区', '备选', '夜间']),
    d3a: meal('d3a', '伊宁老城/喀赞其餐饮片区', '午餐', '伊犁老城文化旅游区', 43.91, 81.29, '人均约 ¥50–90', '抓饭、烤包子、拌面、奶茶', '人文街区内解决午餐，适合半日慢游。', '尊重居民生活与宗教习俗，不把民居当作拍摄道具。', ['人文', '街区', '顺路']),
    d3b: meal('d3b', '特克斯八卦城新疆菜', '晚餐', '特克斯县城', 43.22, 81.84, '人均约 ¥60–100', '手抓肉、烤肉、炒菜、面食', '住县城时最省心，便于第二天进喀拉峻。', '国庆等位可能增加，建议提前用餐。', ['县城', '四人适合', '早吃']),
    d3c: meal('d3c', '车上冷餐与便利店补给', '备用', '伊犁河谷沿线', 43.50, 81.70, '按实际采购', '面包、水果、坚果、饮水', '遇到景区关闭或长时间排队时降低用餐风险。', '只在允许区域用餐，垃圾随车带走。', ['备用', '低风险', '补给']),
    d4a: meal('d4a', '喀拉峻景区简餐', '午餐', '喀拉峻景区', 43.18, 82.45, '以现场菜单为准', '汤面、简餐、热饮', '景区一日游不安排下山吃饭，避免折返。', '区间车和服务区营业以当日为准，携带少量干粮。', ['景区内', '顺路', '备用']),
    d4b: meal('d4b', '特克斯县城餐饮片区', '晚餐', '特克斯县城', 43.22, 81.84, '人均约 ¥60–100', '烤肉、炒菜、手抓肉、汤饭', '游览后回县城休息，减少草原住宿的不确定性。', '景区末班车优先，别为了晚餐拖延下山。', ['住宿区', '早吃', '不绕路']),
    d4c: meal('d4c', '八卦城便利店补给', '备用', '特克斯县城', 43.22, 81.84, '按实际采购', '水、酸奶、零食、热饮', '适合第二天早出发时提前准备。', '不替代正餐，重点用于错峰和早起。', ['备用', '早出发', '补给']),
    d5a: meal('d5a', '巩留县城简餐', '午餐', '巩留县城', 43.48, 82.23, '人均约 ¥45–80', '拌面、炒菜、汤饭', '特克斯前往那拉提的中途补给点。', '确认导航路线和道路状态后再决定停留时长。', ['中途', '长途日', '补给']),
    d5b: meal('d5b', '那拉提镇新疆菜', '晚餐', '那拉提镇', 43.31, 83.98, '人均约 ¥60–110', '烤肉、抓饭、炖菜、面食', '抵达后就近用餐，第二天进景区更省心。', '国庆餐饮高峰明显，晚到时优先选择住宿片区附近。', ['镇上', '晚餐', '不绕路']),
    d5c: meal('d5c', '那拉提镇便利店补给', '备用', '那拉提镇', 43.31, 83.98, '按实际采购', '饮水、面包、坚果、热饮', '为景区早入园和长途返程准备。', '晚上提前买好，避免第二天早上临时找店。', ['备用', '早出发', '补给']),
    d6a: meal('d6a', '那拉提景区餐饮点', '午餐', '那拉提景区', 43.31, 83.98, '以现场菜单为准', '简餐、汤面、热饮', '全日游览时在景区内解决，保持路线完整。', '先确认区间车返程时间，避免为吃饭错过末班车。', ['景区内', '顺路', '热食']),
    d6b: meal('d6b', '那拉提镇哈萨克风味餐', '晚餐', '那拉提镇', 43.31, 83.98, '人均约 ¥70–120', '手抓肉、奶茶、烤肉、炖菜', '适合四人分食，体验草原风味。', '先问清斤两、单价和做法，避免点菜超量。', ['当地风味', '四人适合', '先问价']),
    d6c: meal('d6c', '车上热饮与冷餐', '备用', '那拉提镇', 43.31, 83.98, '按实际采购', '三明治、坚果、饮水', '天气变化或排队过长时保住体力。', '只在停车区或允许区域使用。', ['备用', '低风险', '轻食']),
    d7a: meal('d7a', '巩乃斯/和静方向补给', '午餐', 'G218沿线', 42.90, 84.15, '以沿途营业为准', '面食、炒菜、热饮', '返程硬日按实际路况选择补给点，不为餐厅绕路。', '山区服务点少，前一晚必须备水和零食。', ['沿途', '长途日', '补给']),
    d7b: meal('d7b', '奎屯市区新疆菜', '晚餐', '奎屯市区', 44.42, 84.90, '人均约 ¥55–100', '烤肉、拌面、抓饭、炒菜', '到达奎屯后就近休息，给D8留出缓冲。', '如果D7疲劳或天气差，宁可提前入住不进额外景点。', ['市区', '恢复', '早吃']),
    d7c: meal('d7c', '沿线服务区简餐', '备用', 'G218/G30沿线', 43.80, 84.60, '按实际采购', '水、面包、方便食品', '返程日的低风险备选。', '不要把服务区用餐安排成固定时间，按疲劳和车况调整。', ['备用', '长途', '低风险']),
    d8a: meal('d8a', '石河子/奎屯出发前早餐', '早餐', '奎屯或石河子', 44.42, 84.90, '按实际采购', '面食、包子、热饮', '返程日简单吃、尽早上路。', '车上准备水，预留还车与市区拥堵时间。', ['返程', '早出发', '简餐']),
    d8b: meal('d8b', '乌鲁木齐二道桥美食区', '午餐候选', '乌鲁木齐二道桥', 43.78, 87.61, '人均约 ¥60–120', '烤肉、抓饭、烤包子、酸奶', '返程时间充裕时安排新疆经典小吃。', '只在还车和航班缓冲充足时进入，不能压缩机场时间。', ['经典', '市区', '可选']),
    d8c: meal('d8c', '机场/还车附近简餐', '低风险备选', '乌鲁木齐机场方向', 43.90, 87.47, '按现场菜单', '面食、简餐、热饮', '返程时间紧时最稳妥，不为最后一餐绕路。', '至少预留3小时给还车、加油、拥堵和安检。', ['返程', '低风险', '不绕路'])
  };

  const SCENIC_NOTES = {
    'xhs-sailimu-search': { id: 'xhs-sailimu-search', kind: 'search', title: '实时检索：赛里木湖十月雪山湖色实况', author: '小红书搜索', query: '赛里木湖 十月 国庆 雪山 秋色 实况', url: xhsSearch('赛里木湖 十月 国庆 雪山 秋色 实况'), showcase: '重点看湖面风力、雪山云量、岸边草色和环湖道路停车状态；蓝色饱和度受天气影响很大。', researchedAt: RESEARCH_DATE },
    'xhs-guozigou-search': { id: 'xhs-guozigou-search', kind: 'search', title: '实时检索：果子沟大桥与山谷秋色实况', author: '小红书搜索', query: '果子沟大桥 国庆 秋色 观景台 实况', url: xhsSearch('果子沟大桥 国庆 秋色 观景台 实况'), showcase: '优先查看合法观景台和停车区的视角；不在高速、桥面或路肩停车拍照。', researchedAt: RESEARCH_DATE },
    'xhs-yining-search': { id: 'xhs-yining-search', kind: 'search', title: '实时检索：伊宁六星街与伊犁老城实景', author: '小红书搜索', query: '伊宁 六星街 伊犁老城 国庆 实况', url: xhsSearch('伊宁 六星街 伊犁老城 国庆 实况'), showcase: '重点看街区人流、营业状态和夜间灯光；居民街巷以不打扰生活为前提。', researchedAt: RESEARCH_DATE },
    'xhs-kalajun-search': { id: 'xhs-kalajun-search', kind: 'search', title: '实时检索：喀拉峻十月草原与雪山实况', author: '小红书搜索', query: '喀拉峻 十月 国庆 草原 雪山 实况', url: xhsSearch('喀拉峻 十月 国庆 草原 雪山 实况'), showcase: '重点看草甸颜色、雪线和区间车排队；十月更偏金黄与空旷，不再按盛夏花海期待。', researchedAt: RESEARCH_DATE },
    'xhs-nalati-search': { id: 'xhs-nalati-search', kind: 'search', title: '实时检索：那拉提十月河谷草原实况', author: '小红书搜索', query: '那拉提 十月 国庆 秋色 河谷草原 实况', url: xhsSearch('那拉提 十月 国庆 秋色 河谷草原 实况'), showcase: '优先查看河谷草原、空中草原的当日线路开放和风雪情况；自驾票需要看预约窗口。', researchedAt: RESEARCH_DATE },
    'xhs-tekes-search': { id: 'xhs-tekes-search', kind: 'search', title: '实时检索：特克斯八卦城与离街实景', author: '小红书搜索', query: '特克斯 八卦城 离街 国庆 实况', url: xhsSearch('特克斯 八卦城 离街 国庆 实况'), showcase: '重点看航拍视角、八卦城街区夜景和离街烟火；航拍需遵守当地空域和景区规定。', researchedAt: RESEARCH_DATE }
  };

  const scenic = {
    sailimu: { title: '高山湖泊与雪山倒影', summary: '赛里木湖是进入伊犁河谷的第一张名片，国庆更适合看深蓝湖面、裸露草甸和初雪山脊。', features: ['高山冷水湖', '雪山倒影', '环湖公路', '湖畔草甸'], best: '上午至午后；天气好可看日落', stay: '4–6小时', address: '博尔塔拉州博乐市赛里木湖景区', ticket: '成人参考 ¥70；自驾服务费按最新官方规则计，实名预约', hours: '旺季参考 08:00–22:00；游客中心参考 06:00–23:00，具体以当天公告为准', condition: '海拔较高、湖风强；阴天也值得看湖，但不为追日落疲劳驾驶。', officialUrl: 'https://sailimuhu.org/', officialLabel: '赛里木湖官网', noteRefs: ['xhs-sailimu-search'] },
    guozigou: { title: '天山峡谷与果子沟大桥', summary: '果子沟是赛里木湖进入伊犁河谷的山谷门户，秋季林线和山体色彩比盛夏更收敛。', features: ['果子沟大桥', '天山峡谷', '山地森林', '合法观景台'], best: '上午至下午', stay: '1–2小时', address: '伊犁州霍城县果子沟景区及大桥观景区域', ticket: '道路与观景点规则不一；是否收费、停车和限流以现场公告为准', hours: '日间观景；山区道路和观景台受天气、施工及限流影响', condition: '不在高速、桥面、路肩和弯道停车；只在指定观景区拍摄。', officialUrl: 'https://www.xjhc.gov.cn/xjhc/c113326/202508/78778c3d26eb4a6282b0aa2bc0e585.shtml', officialLabel: '霍城县景区公示', noteRefs: ['xhs-guozigou-search'] },
    yining: { title: '多民族街区与伊犁河谷烟火气', summary: '伊宁把伊犁河谷的城市生活、俄罗斯风格街区和维吾尔民居集中呈现，适合在长途之间放慢节奏。', features: ['六星街', '伊犁老城', '喀赞其街巷', '伊犁河夕阳'], best: '下午至夜间', stay: '半天–1天', address: '伊犁州伊宁市六星街、伊犁老城文化旅游区', ticket: '街区多为开放式；部分展馆、演艺和体验项目单独收费或预约', hours: '街区日间至夜间均可游览；展馆和体验项目以当天公告为准', condition: '居民街区要控制拍摄距离和音量，不进入未开放院落。', officialUrl: 'https://www.xjyl.gov.cn/xjylz/c112876/202511/63dc090ef914478bbe1d6679c087e0c3.shtml', officialLabel: '伊犁州文旅信息', noteRefs: ['xhs-yining-search'] },
    kalajun: { title: '金色草甸与天山雪线', summary: '喀拉峻在国庆从盛夏花海切换到金黄草甸、远山雪线和开阔牧场，适合看秋季层次。', features: ['高山草甸', '天山雪线', '森林峡谷', '牧场地形'], best: '上午至下午；低云时留在低处', stay: '5–7小时', address: '伊犁州特克斯县喀拉峻国际生态旅游区', ticket: '旺季门票参考 ¥70；全域、区间车和自驾票另计，最终以官方购票页为准', hours: '2026旺季公开参考 08:00–22:00；售票、检票和区间车时间以当天公告为准', condition: '草原风大、紫外线强，阴雨或降雪时优先安全观景台，不追高处机位。', officialUrl: 'https://xjdrc.xinjiang.gov.cn/xjfgw/c108396/201809/3fe57aa153bd4f81a069f76b32006505.shtml', officialLabel: '自治区价格文件', noteRefs: ['xhs-kalajun-search'] },
    nalati: { title: '河谷草原与天山森林线', summary: '那拉提在国庆更适合看河谷草原的金色层次、云杉林线和初雪山口，路线选择比打卡数量重要。', features: ['河谷草原', '空中草原', '云杉森林', '天山雪峰'], best: '上午至下午；风雪时选河谷', stay: '1天', address: '伊犁州新源县那拉提镇那拉提旅游风景区', ticket: '门票挂牌参考 ¥95；自驾、区间车和线路产品另计，需通过“智游那拉提”预约', hours: '线路开放和营业时间按当天公告；2026年自驾票公开规则为提前7日内线上预约', condition: '山地天气变化快；自驾车型、驾驶年限、线路和末班车按当日规则执行。', officialUrl: 'https://www.xjyl.gov.cn/xjylz/c112876/202605/f30d3b1beb464dd59228d130ee56d423.shtml', officialLabel: '那拉提自驾规则', noteRefs: ['xhs-nalati-search'] },
    tekes: { title: '八卦城与秋日街巷', summary: '特克斯是伊犁河谷草原线之间的低强度人文停留，八卦城街道和离街夜色能缓冲连续景区日。', features: ['八卦城路网', '离街', '民族街巷', '夜间烟火'], best: '傍晚至夜间', stay: '2–4小时', address: '伊犁州特克斯县城及离街片区', ticket: '城市街区通常开放式；个别展馆、演艺和体验项目另行收费', hours: '街区全天可走；具体店铺、展馆和活动以当天营业为准', condition: '不依赖高空航拍；城市道路优先行人和正常交通，拍摄时不占车道。', officialUrl: 'https://www.xjyl.gov.cn/xjylz/c112427/202505/85f56354a683453c822b0f3af88f9f57.shtml', officialLabel: '特克斯文旅信息', noteRefs: ['xhs-tekes-search'] }
  };

  const CHECKLIST = [
    { title: '证件与预订', items: [
      { id: 'id-all', text: '四人身份证件随身携带，所有预约姓名与证件一致' },
      { id: 'car-booking', text: '租车确认车型、第二驾驶员、里程、保险、押金、救援和还车时间' },
      { id: 'lodging-booking', text: '赛里木湖/精河、伊宁、特克斯、那拉提、奎屯或石河子住宿已确认' },
      { id: 'ticket-check', text: '赛里木湖、喀拉峻、那拉提门票和区间车/自驾票出发前复核' }
    ]},
    { title: '穿衣与健康', items: [
      { id: 'layers', text: '每人准备短袖或薄长袖、抓绒/卫衣、轻薄羽绒或保暖层、防风外套' },
      { id: 'shoes', text: '防滑运动鞋或短款徒步鞋，草原湿滑和长时间步行都能使用' },
      { id: 'sun', text: '帽子、墨镜、防晒霜、润唇膏；赛里木湖和草原紫外线强' },
      { id: 'health', text: '个人常用药、晕车用品和必要健康用品各自携带' }
    ]},
    { title: '自驾与共享物品', items: [
      { id: 'water', text: '车上常备饮用水、能量棒、方便食品、保温杯和垃圾袋' },
      { id: 'power', text: '充电宝、车载充电线、手机支架和备用导航方案' },
      { id: 'car-safety', text: '出发前检查轮胎、备胎、玻璃水、刹车、油量和应急反光装备' },
      { id: 'road-gate', text: '确认G218、G30和独库公路天气、施工、降雪与临时管制' },
      { id: 'weather-refresh', text: '出发前7天、72小时和前一晚刷新天气、景区线路和道路通行信息' }
    ]}
  ];

  const SOURCES = {
    holiday: { title: '国务院办公厅：2026年节假日安排', note: '2026年国庆节为10月1日至7日，共7天；本路线按8天7夜设计，10月8日作为返程缓冲日。', url: 'https://www.beijing.gov.cn/cs/gncs/zcwj/202603/t20260327_4568275.html' },
    traffic: { title: '新疆交通运输厅：伊犁方向公路服务指南', note: 'G30、G3016、S12及伊犁河谷景区连接道路是本路线主干，国庆前需复核施工、拥堵和服务区状态。', url: 'https://jtyst.xinjiang.gov.cn/xjjtysj/zwgg/202604/92ef37be1b8f4241a1ae1200846ddb39.shtml' },
    sailimu: { title: '赛里木湖官方网站', note: '景区门票、自驾服务费、环湖规则、入口和开放时间以官网与官方预约渠道为准；页面票价为公开信息参考。', url: 'https://sailimuhu.org/' },
    guozigou: { title: '霍城县A级景区承载量公示', note: '果子沟等景区旺季可能限流、分流；观景应使用指定区域，不在高速和桥面停车。', url: 'https://www.xjhc.gov.cn/xjhc/c113326/202508/78778c3d26eb4a6282b0aa2bc0e585.shtml' },
    yining: { title: '伊犁老城文化旅游区公开信息', note: '伊宁老城与六星街是城市街区型景观，部分展馆和体验项目的开放与收费需临行确认。', url: 'https://www.xjyl.gov.cn/xjylz/c112876/202511/63dc090ef914478bbe1d6679c087e0c3.shtml' },
    kalajun: { title: '自治区发展改革委：喀拉峻门票价格文件', note: '喀拉峻基础门票、全域票和阔克苏景区票型曾有明确价格口径，但当前区间车、自驾和活动产品需以购票页为准。', url: 'https://xjdrc.xinjiang.gov.cn/xjfgw/c108396/201809/3fe57aa153bd4f81a069f76b32006505.shtml' },
    nalati: { title: '伊犁州：那拉提自驾游预约规则', note: '那拉提自驾游需通过“智游那拉提”线上预约，可提前预约7日内产品；线路和营业状态以当天公告为准。', url: 'https://www.xjyl.gov.cn/xjylz/c112876/202605/f30d3b1beb464dd59228d130ee56d423.shtml' },
    duku: { title: '新疆交通运输厅：独库公路通行与封闭信息', note: '独库公路受降雪和结冰影响，通常在10月初前后进入季节性封闭；本路线不把它作为返程刚性通道。', url: 'https://jtyst.xinjiang.gov.cn/xjjtysj/mtkjt/202510/448c4806e9da4a2a5dd4ad42e5104.shtml' },
    duku2026: { title: '新疆交通运输厅：2026年独库公路通车信息', note: '2026年独库公路于6月开通，但国庆期间是否安全通行必须按临近日期的公告和天气判断。', url: 'https://jtyst.xinjiang.gov.cn/xjjtysj/yxfc/202606/41650dfb70614ca0afc0951bebce7974.shtml' },
    weather: { title: 'Open-Meteo天气服务', note: '页面可在出发前刷新沿途天气；长期日期显示为不可用时，应参考气候基线并等待进入预报窗口。', url: 'https://open-meteo.com/en/docs' },
    amap: { title: '高德地图 JS API 2.0 安全配置', note: '高德 JS API 需要自行申请 Web 端 Key 与安全密钥；公开部署建议使用域名限制和代理，不在仓库提交真实密钥。', url: 'https://lbs.amap.com/api/javascript-api-v2/guide/abc/jscode' }
  };

  const plan = {
    id: 'xinjiang-2026-national-day-ili',
    meta: { title: '国庆伊犁河谷经典秋色环线', shortTitle: '伊犁河谷秋色', startEnd: '乌鲁木齐往返', status: '路线方案', days: 8, party: '4人自驾', distance: '乌鲁木齐—赛里木湖—伊宁—特克斯—喀拉峻—那拉提—乌鲁木齐', intensity: '中高；D1、D7为长途驾驶日', budget: '约2.6万—4.4万元/4人，不含往返新疆机票', summary: '把国庆伊犁河谷最有季节感的高山湖泊、峡谷、大草原、雪线和多民族街区串成一条可执行环线。', updatedAt: UPDATED_AT },
    overview: {
      title: '国庆伊犁河谷经典秋色自驾 · 乌鲁木齐往返',
      lede: '8天7夜，以赛里木湖为入口，经过果子沟、伊宁、特克斯和喀拉峻，住进那拉提，再经G218/G30回乌鲁木齐。',
      sections: [
        { label: 'CLASSIC', title: '伊犁河谷名片集中', copy: '主线覆盖赛里木湖、果子沟大桥、伊宁街区、特克斯八卦城、喀拉峻和那拉提，景色由湖泊、峡谷、城市、人文、草甸到森林逐段变化。' },
        { label: 'AUTUMN', title: '国庆看金色与初雪', copy: '十月初不再按盛夏花海安排，喀拉峻和那拉提更适合看金黄草甸、云杉林线和初雪；赛里木湖可能出现更强湖风与雪山云量变化。' },
        { label: 'TRADE-OFF', title: '暂不加入夏塔与琼库什台', copy: '8天同时塞入夏塔、琼库什台、喀拉峻和那拉提会增加山路折返。若一定要去夏塔，建议用喀拉峻或那拉提替换，不要继续加点。' },
        { label: 'ROAD GATE', title: '独库公路只做加分项', copy: 'D7主计划走G218/G30回到奎屯或石河子，留D8返乌鲁木齐；只有独库在出发前72小时确认通行且天气稳定，才考虑改走独库北段。' }
      ],
      notice: { title: '国庆前必须复核', copy: '确认赛里木湖预约、喀拉峻票型、那拉提自驾窗口、山区降雪、G218/G30通行和住宿取消规则；道路安全优先于固定打卡。' },
      compression: [
        { label: '想更轻松', copy: '删除喀拉峻或把D7提前住到石河子，减少山路与返程压力。' },
        { label: '独库临时关闭', copy: '保持D7的G218/G30主方案，不追赶独库；若G218天气也差，D6结束后那拉提多住一晚。' },
        { label: '想加入夏塔', copy: '用D4喀拉峻替换为昭苏夏塔，并把D3伊宁→昭苏；不要同时保留两处长线山地景区。' }
      ]
    },
    overviewMarkers: [
      { name: '乌鲁木齐', lat: 43.8256, lng: 87.6168 }, { name: '赛里木湖', lat: 44.60, lng: 81.17 }, { name: '果子沟大桥', lat: 44.77, lng: 81.10 }, { name: '伊宁', lat: 43.91, lng: 81.33 }, { name: '特克斯', lat: 43.22, lng: 81.84 }, { name: '喀拉峻', lat: 43.18, lng: 82.45 }, { name: '那拉提', lat: 43.31, lng: 83.98 }, { name: '奎屯', lat: 44.42, lng: 84.90 }
    ],
    mapSegments: [
      [{ name: '乌鲁木齐', lat: 43.8256, lng: 87.6168 }, { name: '赛里木湖', lat: 44.60, lng: 81.17 }],
      [{ name: '赛里木湖', lat: 44.60, lng: 81.17 }, { name: '伊宁', lat: 43.91, lng: 81.33 }],
      [{ name: '伊宁', lat: 43.91, lng: 81.33 }, { name: '特克斯', lat: 43.22, lng: 81.84 }],
      [{ name: '特克斯', lat: 43.22, lng: 81.84 }, { name: '喀拉峻', lat: 43.18, lng: 82.45 }, { name: '特克斯', lat: 43.22, lng: 81.84 }],
      [{ name: '特克斯', lat: 43.22, lng: 81.84 }, { name: '那拉提', lat: 43.31, lng: 83.98 }],
      [{ name: '那拉提', lat: 43.31, lng: 83.98 }, { name: '奎屯', lat: 44.42, lng: 84.90 }],
      [{ name: '奎屯', lat: 44.42, lng: 84.90 }, { name: '乌鲁木齐', lat: 43.8256, lng: 87.6168 }]
    ],
    days: [
      { id: 'd1', label: 'D1', date: '10月1日 · 国庆第1天', dateShort: '10/1', dateISO: '2026-10-01', title: '乌鲁木齐 → 赛里木湖', subtitle: '长途进入伊犁，傍晚看湖色', route: '乌鲁木齐 → 精河补给 → 赛里木湖', drive: '约550–620公里，7–8小时，必须两位司机轮换', routeMode: 'drive', mealRefs: ['d1a', 'd1b', 'd1c'], weather: { name: '赛里木湖', lat: 44.60, lng: 81.17, decision: '湖区海拔高、风大；若到达晚或低云明显，取消日落追光，直接入住和休息。' }, routeStops: [
        point('d1-s1', '乌鲁木齐市区', 43.8256, 87.6168, 'start', '07:00', '取车、加满油、检查车辆后出发。', '第一天不建议晚起，两位司机提前约定换班点。', { driveVia: true }),
        point('d1-s2', '精河县城补给点', 44.60, 82.89, 'supply', '12:00', '午餐、加油、短休息。', '按实际路况决定停留，不在服务区长时间拖延。', { driveVia: true }),
        point('d1-s3', '赛里木湖', 44.60, 81.17, 'spot', '16:30', '湖畔看雪山、湖色和草甸。', '环湖路线、末班车和停车按当天管理；不为日落超速。', { scenic: scenic.sailimu, driveVia: true }),
        point('d1-s4', '赛里木湖/精河住宿片区', 44.60, 81.17, 'hotel', '19:30', '办理入住、热餐、早休息。', '住宿区域只用于路线结构，不推荐具体商家；确认暖气、停车和取消规则。', { navigable: false, driveVia: false })
      ], reminders: [{ title: '长途日闸门', copy: '15:30仍未到湖区就取消日落计划，优先安全抵达和保暖。' }], alternatives: ['天气差：湖畔短停后入住', '驾驶疲劳：改住精河，D2早上再进赛里木湖'] },
      { id: 'd2', label: 'D2', date: '10月2日 · 国庆第2天', dateShort: '10/2', dateISO: '2026-10-02', title: '赛里木湖 → 果子沟 → 伊宁', subtitle: '高山湖泊切换到伊犁河谷城市烟火', route: '赛里木湖环湖 → 果子沟大桥观景区 → 霍城/清水河 → 伊宁', drive: '约180–240公里，4–6小时，含环湖和观景停留', routeMode: 'drive', mealRefs: ['d2a', 'd2b', 'd2c'], weather: { name: '伊宁', lat: 43.91, lng: 81.33, decision: '湖区风雪优先于拍照；果子沟只在指定观景区停留，不把高速路肩当机位。' }, routeStops: [
        point('d2-s1', '赛里木湖住宿片区', 44.60, 81.17, 'start', '08:00', '早餐后按预约规则进湖或继续环湖。', '大风、降雪或景区限流时缩短环湖。', { driveVia: true }),
        point('d2-s2', '果子沟大桥观景区', 44.77, 81.10, 'spot', '13:00', '看峡谷、森林与大桥结构。', '只在指定观景台停车和拍摄，不在高速和桥面停留。', { scenic: scenic.guozigou, driveVia: true }),
        point('d2-s3', '霍城/清水河补给点', 44.99, 80.88, 'supply', '15:30', '短休息、加油、补充热饮。', '薰衣草花期已过，不安排花田硬打卡。', { driveVia: true }),
        point('d2-s4', '伊宁市住宿片区', 43.91, 81.33, 'hotel', '18:00', '入住后逛六星街或就近用餐。', '住宿区域仅用于路线结构，优先停车方便和可取消。', { navigable: false, driveVia: true }),
        point('d2-s5', '伊宁市', 43.91, 81.33, 'end', '20:30', '六星街夜间散步。', '夜间只安排低强度活动。', { driveVia: false })
      ], reminders: [{ title: '果子沟停车闸门', copy: '遇到大风、施工或观景区限流，直接沿G30前往伊宁，不在路边停拍。' }], alternatives: ['湖区关闭：直接从精河走G30到伊宁', '抵达晚：取消六星街夜游'] },
      { id: 'd3', label: 'D3', date: '10月3日 · 国庆第3天', dateShort: '10/3', dateISO: '2026-10-03', title: '伊宁人文 → 特克斯八卦城', subtitle: '给连续自然景区之间留一个低强度人文日', route: '六星街/伊犁老城 → 伊犁河 → 特克斯八卦城/离街', drive: '约160–210公里，3–4小时，城市游览半天', routeMode: 'drive', mealRefs: ['d3a', 'd3b', 'd3c'], weather: { name: '特克斯', lat: 43.22, lng: 81.84, decision: '城市街区受天气影响较小；若上午出发晚，保留伊宁街区，不赶夜路。' }, routeStops: [
        point('d3-s1', '伊宁市住宿片区', 43.91, 81.33, 'start', '09:00', '睡到自然醒后逛六星街和伊犁老城。', '不在居民院落内拍照，不进入未开放区域。', { navigable: false, driveVia: true }),
        point('d3-s2', '六星街/伊犁老城', 43.91, 81.30, 'spot', '09:30', '看放射形街巷、彩色院落和民俗街区。', '街区多为开放式，展馆和体验项目以当天营业为准。', { scenic: scenic.yining, driveVia: false }),
        point('d3-s3', '特克斯县城住宿片区', 43.22, 81.84, 'hotel', '15:00', '抵达后入住、休息。', '第二天进入喀拉峻，提前确认景区入口和购票。', { navigable: false, driveVia: true }),
        point('d3-s4', '特克斯八卦城/离街', 43.22, 81.84, 'spot', '16:00', '看八卦城路网、离街和夜间烟火。', '不占车道拍摄，航拍需遵守当地规定。', { scenic: scenic.tekes, driveVia: false }),
        point('d3-s5', '特克斯县城', 43.22, 81.84, 'end', '20:00', '晚餐和早休息。', '不再安排远距离夜驾。', { driveVia: false })
      ], reminders: [{ title: '恢复日', copy: 'D3不把伊宁和特克斯都排成赶场，保留一段慢逛时间。' }], alternatives: ['伊宁逛不完：删除伊犁河，只保留六星街和老城', '疲劳：特克斯只看离街，早休息'] },
      { id: 'd4', label: 'D4', date: '10月4日 · 国庆第4天', dateShort: '10/4', dateISO: '2026-10-04', title: '特克斯 → 喀拉峻 → 特克斯', subtitle: '金色草甸与雪线的一日主景', route: '特克斯 → 喀拉峻景区 → 东喀拉峻/草甸观景区 → 特克斯', drive: '约80–120公里，全天5–7小时，含换乘和步行', routeMode: 'drive', mealRefs: ['d4a', 'd4b', 'd4c'], weather: { name: '喀拉峻', lat: 43.18, lng: 82.45, decision: '晴天看雪线和草甸层次；低云、雨雪或大风时留在低处观景台，取消高处步行。' }, routeStops: [
        point('d4-s1', '特克斯县城', 43.22, 81.84, 'start', '07:30', '早餐后进喀拉峻。', '提前准备水、干粮、防风层和防滑鞋。', { driveVia: true }),
        point('d4-s2', '喀拉峻景区', 43.18, 82.45, 'spot', '09:30', '看金色草甸、森林峡谷和远处雪线。', '门票、区间车和自驾线路按当日票务；不越过护栏和牧场边界。', { scenic: scenic.kalajun, driveVia: true }),
        point('d4-s3', '特克斯县城住宿片区', 43.22, 81.84, 'hotel', '18:30', '返回县城休息。', '不在草原景区内追加无预约项目。', { navigable: false, driveVia: true }),
        point('d4-s4', '特克斯县城', 43.22, 81.84, 'end', '19:30', '晚餐。', '确认D5去那拉提的道路和天气。', { driveVia: false })
      ], reminders: [{ title: '草原季节判断', copy: '国庆喀拉峻重点是金色草甸和雪线，不按盛夏花海安排；看到低云和降雪就降低目标。' }], alternatives: ['景区关闭：改为特克斯慢游', '区间车排队长：只选一条主线，不为多点换乘赶路'] },
      { id: 'd5', label: 'D5', date: '10月5日 · 国庆第5天', dateShort: '10/5', dateISO: '2026-10-05', title: '特克斯 → 那拉提', subtitle: '从西部草原转向天山河谷', route: '特克斯 → 巩留补给 → 新源 → 那拉提镇', drive: '约250–320公里，4.5–6小时，含山路和补给', routeMode: 'drive', mealRefs: ['d5a', 'd5b', 'd5c'], weather: { name: '那拉提', lat: 43.31, lng: 83.98, decision: '山地天气变化快；若降雪或道路管制，优先到达那拉提镇，不临时加塞恰西或库尔德宁。' }, routeStops: [
        point('d5-s1', '特克斯县城', 43.22, 81.84, 'start', '07:30', '早餐后出发。', '两位司机轮换，G218/S12道路状态以当天导航和公告为准。', { driveVia: true }),
        point('d5-s2', '巩留县城补给点', 43.48, 82.23, 'supply', '11:00', '午餐、加油、短休息。', '不为恰西等支线景点绕行。', { driveVia: true }),
        point('d5-s3', '那拉提镇住宿片区', 43.31, 83.98, 'hotel', '15:30', '办理入住、补给，确认次日“智游那拉提”预约。', '住宿区域仅用于路线结构，确认暖气、停车和取消规则。', { navigable: false, driveVia: true }),
        point('d5-s4', '那拉提镇', 43.31, 83.98, 'end', '18:00', '镇上散步和晚餐。', '不把景区游览压到抵达当天。', { driveVia: false })
      ], reminders: [{ title: '不要加塞支线', copy: 'D5目标是稳妥抵达那拉提；库尔德宁、恰西、唐布拉不在本版主线内。' }], alternatives: ['道路湿滑：提前在巩留或新源入住', '抵达晚：取消镇上散步，准备D6景区'] },
      { id: 'd6', label: 'D6', date: '10月6日 · 国庆第6天', dateShort: '10/6', dateISO: '2026-10-06', title: '那拉提一日游', subtitle: '河谷草原为主，空中草原看天气', route: '那拉提游客中心 → 河谷草原/空中草原择一 → 那拉提镇', drive: '景区内全天5–7小时，按预约线路和区间车安排', routeMode: 'drive', mealRefs: ['d6a', 'd6b', 'd6c'], weather: { name: '那拉提', lat: 43.31, lng: 83.98, decision: '晴天可优先空中草原；低云、降雪或大风时优先河谷草原，拒绝为高处视野冒险。' }, routeStops: [
        point('d6-s1', '那拉提镇住宿片区', 43.31, 83.98, 'start', '08:00', '按预约时间入园。', '自驾票、驾驶年限、车辆和线路以“智游那拉提”当天规则为准。', { navigable: false, driveVia: true }),
        point('d6-s2', '那拉提景区', 43.31, 83.98, 'spot', '09:00', '看河谷草原、云杉林和天山雪线。', '景区线路随天气、客流和运营调整；不在草地、临崖和道路上拍摄。', { scenic: scenic.nalati, driveVia: true }),
        point('d6-s3', '那拉提河谷草原/空中草原', 43.39, 84.05, 'spot', '12:00', '根据天气择一主线，保留午后缓冲。', '不追求两条线路全覆盖，末班车优先。', { scenic: scenic.nalati, driveVia: false }),
        point('d6-s4', '那拉提镇住宿片区', 43.31, 83.98, 'hotel', '18:30', '返回住宿片区，准备D7长途返程。', '前一晚加满油、买水食物、确认G218/G30和独库公告。', { navigable: false, driveVia: true }),
        point('d6-s5', '那拉提镇', 43.31, 83.98, 'end', '19:30', '早休息。', 'D7不以独库日落或额外景点为目标。', { driveVia: false })
      ], reminders: [{ title: '只选一条主线', copy: '国庆那拉提的河谷草原和空中草原择一为主，另一路线只在天气、排队和体力都允许时追加。' }], alternatives: ['风雪天气：河谷草原或镇上休息', '自驾票无余量：按官方区间车入园，不临时换无资质车辆'] },
      { id: 'd7', label: 'D7', date: '10月7日 · 国庆第7天', dateShort: '10/7', dateISO: '2026-10-07', title: '那拉提 → 奎屯/石河子', subtitle: '返程硬日，主走G218/G30', route: '那拉提 → G218沿线补给 → G30 → 奎屯或石河子', drive: '约450–560公里，7–9小时，必须两位司机轮换', routeMode: 'drive', mealRefs: ['d7a', 'd7b', 'd7c'], weather: { name: 'G218/G30沿线', lat: 43.90, lng: 84.40, decision: '如山区降雪、道路管制或司机疲劳，提前在巩乃斯/和静/库尔勒方向入住，不硬赶奎屯。' }, routeStops: [
        point('d7-s1', '那拉提镇住宿片区', 43.31, 83.98, 'start', '06:30', '清晨出发，车上解决早餐。', 'D7不安排景点，第一目标是安全退出山区。', { navigable: false, driveVia: true }),
        point('d7-s2', 'G218沿线补给点', 42.90, 84.15, 'supply', '10:30', '加油、热食、短休息。', '根据路况选择安全服务点，不在路肩停车拍照。', { driveVia: true }),
        point('d7-s3', '奎屯/石河子住宿片区', 44.42, 84.90, 'hotel', '17:30', '抵达后入住和休息。', '若疲劳或天气差，提前入住，不再安排独山子大峡谷。', { navigable: false, driveVia: true }),
        point('d7-s4', '奎屯/石河子市区', 44.42, 84.90, 'end', '19:00', '晚餐、整理行李。', '确认D8还车和返程缓冲。', { driveVia: false })
      ], reminders: [{ title: '独库不是刚性通道', copy: '只有出发前72小时确认独库安全通行且天气稳定，才考虑用“那拉提→乔尔玛→独山子→奎屯”替代；否则坚持G218/G30。' }], alternatives: ['G218山区天气差：和静/巩乃斯提前入住', '驾驶员疲劳：少开一段，D8相应压缩市区活动'] },
      { id: 'd8', label: 'D8', date: '10月8日 · 返程日', dateShort: '10/8', dateISO: '2026-10-08', title: '奎屯/石河子 → 乌鲁木齐 → 返程', subtitle: '留足还车与机场缓冲', route: '奎屯/石河子 → 乌鲁木齐 → 还车/机场或车站', drive: '约250–330公里，3–4小时，不含市区拥堵', routeMode: 'drive', mealRefs: ['d8a', 'd8b', 'd8c'], weather: { name: '乌鲁木齐', lat: 43.8256, lng: 87.6168, decision: '返程日不安排刚性景点；只有在还车和航班缓冲充足时才去二道桥。' }, routeStops: [
        point('d8-s1', '奎屯/石河子住宿片区', 44.42, 84.90, 'start', '07:30', '早餐后出发。', '提前检查油量、证件、充电线和车内物品。', { navigable: false, driveVia: true }),
        point('d8-s2', '乌鲁木齐市区', 43.8256, 87.6168, 'stop', '12:00', '还车、午餐或短暂停留。', '不把二道桥作为返程必做。', { driveVia: true }),
        point('d8-s3', '乌鲁木齐机场/车站方向', 43.90, 87.47, 'end', '按返程时间', '完成还车并前往机场或车站。', '至少预留3小时，国庆返程拥堵时进一步增加。', { driveVia: true })
      ], reminders: [{ title: '返程闸门', copy: '若航班/火车较早，直接还车；只有时间充足才去二道桥，不能压缩机场安检。' }], alternatives: ['返程紧：取消所有市区停留', '返程晚：二道桥安排1–2小时，仍需保留还车缓冲'] }
    ],
    checklistAdditions: [{ title: '伊犁河谷自驾专项', items: [
      { id: 'second-driver', text: '至少两位司机轮换，D1和D7提前约定换班点' },
      { id: 'fuel', text: '赛里木湖、山区G218和长途返程段在县城/服务区提前加油' },
      { id: 'road-weather', text: '若临近出发降雪，优先确认G218/G30；独库只作为天气允许的备选' },
      { id: 'soft-luggage', text: '景区换乘日尽量使用软包，减少搬运行李' }
    ]}],
    packingGuide: [{ title: '国庆伊犁河谷分层穿衣', note: '赛里木湖、喀拉峻和那拉提早晚明显偏冷，伊宁和返程低海拔白天相对舒适；以可增减的层次穿衣。', items: [
      { name: '速干短袖或薄长袖', quantity: '每人2–3件', note: '伊宁、特克斯和车内白天使用。' },
      { name: '抓绒或卫衣', quantity: '每人1–2件', note: '草原、湖边清晨和阴天增加保暖。' },
      { name: '轻薄羽绒或保暖层', quantity: '每人1件', note: '赛里木湖、喀拉峻和那拉提清晨备用。' },
      { name: '防风防雨外套', quantity: '每人1件', note: '湖边、草原、山口和返程山区风雨雪都可能出现。' },
      { name: '防滑鞋、帽子、手套', quantity: '每人各1', note: '秋季湿滑、初雪和长时间步行时使用。' }
    ]}],
    shoppingList: [{ title: '出发前共享采购', note: '沿途补给并非每段都方便，车上保留基础水和食物。', items: [
      { id: 'water', name: '饮用水', quantity: '车上常备', priority: '必备', note: '长途驾驶、湖边和草原步行使用。' },
      { id: 'snack', name: '能量棒、面包、坚果', quantity: '每人少量', priority: '建议', note: 'D1、D5、D7长途日备用。' },
      { id: 'power', name: '充电宝、车载充电线', quantity: '至少2套', priority: '必备', note: '地图、预约和联系司机都依赖手机。' },
      { id: 'rain', name: '轻便雨衣或防水外套', quantity: '家庭2套', priority: '建议', note: '比雨伞更适合湖边、草原和大风天气。' },
      { id: 'trash', name: '垃圾袋、湿巾、纸巾', quantity: '家庭装1套', priority: '必备', note: '沿途文明出行，不把垃圾留在草原和湖边。' }
    ]}],
    reservations: [
      { status: '必须提前', title: '赛里木湖门票与自驾/区间车', copy: '优先通过赛里木湖官方渠道实名预约；确认自驾服务费按人/按车的当期规则、入口、环湖方向和末班车。', url: 'https://sailimuhu.org/', researchedAt: RESEARCH_DATE },
      { status: '必须提前', title: '那拉提自驾或区间车', copy: '自驾游通过“智游那拉提”提前预约7日内产品；确认驾龄、车辆、线路、停车和动态电子凭证规则。', url: 'https://www.xjyl.gov.cn/xjylz/c112876/202605/f30d3b1beb464dd59228d130ee56d423.shtml', researchedAt: RESEARCH_DATE },
      { status: '开放即订', title: '喀拉峻门票与交通', copy: '确认旺季基础票、全域票、区间车和自驾票是否可用；国庆客流大时优先锁定可调整的票型。', url: 'https://xjdrc.xinjiang.gov.cn/xjfgw/c108396/201809/3fe57aa153bd4f81a069f76b32006505.shtml', researchedAt: RESEARCH_DATE },
      { status: '建议提前', title: '赛里木湖、伊宁、特克斯、那拉提、奎屯住宿', copy: '按区域锁定可取消房型；确认暖气、热水、停车、早餐和取消规则。住宿区域不构成商家推荐。', researchedAt: RESEARCH_DATE },
      { status: '必须提前', title: '租车与第二驾驶员', copy: '建议5–7座SUV或空间较大的MPV，确认不限里程、保险、第二驾驶员、押金、异地救援和还车时间。', researchedAt: RESEARCH_DATE },
      { status: '出发前72小时', title: 'G218/G30与独库公路复核', copy: '重点查看赛里木湖、果子沟、喀拉峻、那拉提和D7返程山区的降雪、结冰、施工与临时管制；独库不作为主计划。', url: 'https://jtyst.xinjiang.gov.cn/xjjtysj/mtkjt/202510/448c4806e9da4a2a5dd4ad42e5104.shtml', researchedAt: RESEARCH_DATE }
    ],
    budget: { scope: '4人团队、两间房、中档住宿、SUV，国庆动态价格', rows: [
      { name: '租车与保险', amount: '约6000–10000元', basis: '8天SUV/MPV、第二驾驶员和保险配置。' },
      { name: '油费、过路费、停车', amount: '约3000–4500元', basis: '约1800–2200公里，按车型、返程路线和高速通行变化。' },
      { name: '住宿7晚', amount: '约9000–17000元', basis: '赛里木湖、伊宁、特克斯和那拉提国庆价格波动最大。' },
      { name: '餐饮', amount: '约5000–7000元', basis: '4人8天，景区、县城和街区餐饮价格不同。' },
      { name: '门票与区间交通', amount: '约2500–4500元', basis: '按赛里木湖、喀拉峻、那拉提最终票价、交通产品和优惠资格核算。' }
    ], total: '约2.6万–4.4万元/4人，不含往返新疆机票', totalNote: '国庆房价、租车、门票和景区交通以最终订单和官方公告为准。', note: '这是决策预算，不是固定报价。' },
    sourceIds: ['holiday', 'traffic', 'sailimu', 'guozigou', 'yining', 'kalajun', 'nalati', 'duku', 'duku2026', 'weather', 'amap']
  };

  window.TRIP_SHARED = Object.freeze({ researchDate: RESEARCH_DATE, itineraryUpdatedAt: UPDATED_AT, meals: MEALS, scenicNotes: SCENIC_NOTES, checklist: CHECKLIST, sources: SOURCES, commonSourceIds: [] });
  window.TRIP_PLANS = Object.freeze([plan]);
}());
