(function () {
  'use strict';

  const RESEARCH_DATE = '2026-08-23';
  const UPDATED_AT = '2026-08-23';
  const point = (id, name, lat, lng, kind, time, desc, detail = '', extra = {}) => ({ id, name, lat, lng, kind, time, desc, detail, ...extra });
  const meal = (id, name, mealType, area, lat, lng, price, dishes, verdict, caveat, tags) => ({
    id, name, city: area, mealType, area, lat, lng, price, dishes, verdict, caveat, tags,
    researchedAt: RESEARCH_DATE, confidence: 'medium'
  });
  const xhsSearch = keyword => 'https://www.xiaohongshu.com/search_result?keyword=' + encodeURIComponent(keyword);

  const MEALS = {
    d1a: meal('d1a', '乌鲁木齐出发前补给', '早餐/补给', '乌鲁木齐市区', 43.8256, 87.6168, '按实际采购', '面包、奶制品、热饮', '长途出发前解决早餐并补足车上水食。', '不为网红早餐绕行，07:00前上高速更重要。', ['长途日', '补给', '不绕路']),
    d1b: meal('d1b', '精河县城新疆菜', '午餐', '精河县城', 44.60, 82.89, '人均约 ¥50–80', '拌面、抓饭、炒菜、烤肉', '乌鲁木齐到赛里木湖之间的稳定热餐点。', '按当日地图营业和停车状态选择，控制在60分钟内。', ['县城', '热餐', '补给']),
    d1c: meal('d1c', '赛里木湖东门简餐', '晚餐备选', '赛里木湖东门/G30沿线', 44.60, 81.17, '以现场菜单为准', '汤面、简餐、热饮', '抵达较晚时就近吃热食，不再开车找店。', '国庆营业点可能减少，车上需保留一顿应急食品。', ['湖区', '早吃', '备用']),

    d2a: meal('d2a', '赛里木湖景区餐饮点', '早餐/午餐', '赛里木湖', 44.60, 81.17, '以现场菜单为准', '面食、简餐、热饮', '晨间补看湖景时不折返县城。', '先确认营业点和环湖方向，湖风大时优先热食。', ['景区内', '顺路', '热食']),
    d2b: meal('d2b', '精河县城午餐', '午餐备选', '精河县城', 44.60, 82.89, '人均约 ¥50–80', '拌面、炒菜、抓饭', '离开湖区后补给，后半程到奎屯更稳定。', '节假日可能排队，优先停车方便的明码标价门店。', ['县城', '备选', '补给']),
    d2c: meal('d2c', '奎屯市区新疆菜', '晚餐', '奎屯市区', 44.43, 84.90, '人均约 ¥55–100', '烤肉、抓饭、炒菜、汤饭', '抵达住宿区域后就近用餐，给D3留足睡眠。', '不安排夜间景点，晚到直接吃清淡简餐。', ['市区', '恢复', '不绕路']),

    d3a: meal('d3a', '乌尔禾镇新疆菜', '午餐', '乌尔禾镇', 46.08, 85.69, '人均约 ¥55–95', '拌面、烤肉、炒菜、抓饭', '进入魔鬼城前解决热餐，下午游览更从容。', '先问清烤肉和鱼类计价，控制停留时间。', ['镇上', '顺路', '热餐']),
    d3b: meal('d3b', '世界魔鬼城景区简餐', '午餐备选', '世界魔鬼城', 46.09, 85.89, '以现场菜单为准', '简餐、热饮、小吃', '抵达较晚时可快速补给。', '选择有限且可能排队，不能替代车上应急食品。', ['景区内', '备用', '快速']),
    d3c: meal('d3c', '布尔津县城冷水鱼/新疆菜', '晚餐', '布尔津县城', 47.70, 86.88, '人均约 ¥70–130', '冷水鱼、烤肉、炒菜、面食', '适合四人分食，也是阿勒泰经典地方风味。', '鱼类按重量计价时先确认重量、单价和做法。', ['地方风味', '四人适合', '先问价']),

    d4a: meal('d4a', '布尔津出发前早餐', '早餐', '布尔津县城', 47.70, 86.88, '人均约 ¥20–40', '包子、面食、奶茶、鸡蛋', '早点出发可降低贾登峪换乘排队风险。', '前一晚同步买好水和零食。', ['早出发', '县城', '快速']),
    d4b: meal('d4b', '贾登峪换乘区餐饮', '午餐', '贾登峪', 48.45, 87.02, '以现场菜单为准', '面食、简餐、炒菜', '核验门票或排队时就近解决。', '国庆客流大，菜单和营业时间以现场为准。', ['换乘区', '顺路', '备用']),
    d4c: meal('d4c', '喀纳斯景区餐饮点', '晚餐备选', '喀纳斯景区/贾登峪', 48.69, 87.01, '以现场菜单为准', '汤面、炒菜、热饮', '入住后就近吃热餐，不夜间往返找店。', '价格和选择波动较大，点单前确认菜单。', ['景区', '晚餐', '不夜驾']),

    d5a: meal('d5a', '喀纳斯换乘中心简餐', '午餐', '喀纳斯换乘中心', 48.70, 87.01, '以现场菜单为准', '简餐、汤面、热饮', '三湾与喀纳斯湖之间顺路补充体力。', '先确认区间车末班时间，不为用餐错过返程。', ['景区内', '顺路', '热食']),
    d5b: meal('d5b', '贾登峪新疆菜', '晚餐', '贾登峪', 48.45, 87.02, '人均约 ¥70–130', '烤肉、炒菜、面食、汤饭', '回到住宿片区后用餐，路线最简单。', '国庆排队明显，建议提早返回并错峰吃饭。', ['住宿区', '早吃', '四人适合']),
    d5c: meal('d5c', '车上冷餐与热饮', '低风险备选', '喀纳斯景区', 48.69, 87.01, '按实际采购', '面包、坚果、水果、保温杯热饮', '排队或天气变化时保证体力。', '只在允许区域食用，垃圾全部带走。', ['备用', '低风险', '环保']),

    d6a: meal('d6a', '贾登峪出发前早餐', '早餐', '贾登峪', 48.45, 87.02, '以现场菜单为准', '面食、鸡蛋、热饮', '早点进入禾木，减少门票站和区间车排队。', '前一晚准备备用早餐，避免营业时间不稳定。', ['早出发', '快速', '备用']),
    d6b: meal('d6b', '禾木村餐饮片区', '午餐', '禾木村', 48.58, 87.44, '人均约 ¥70–130', '面食、烤肉、炒菜、奶茶', '游览村落和观景台时就近解决。', '节假日价格与等位波动大，先看菜单再点单。', ['村落', '顺路', '热餐']),
    d6c: meal('d6c', '禾木村清淡简餐', '晚餐备选', '禾木村', 48.58, 87.44, '以现场菜单为准', '汤饭、炒菜、面食、热饮', '适合低温步行后恢复，晚上不再乘车找餐厅。', '优先住宿片区步行可达，避免夜间山路。', ['清淡', '恢复', '不夜驾']),

    d7a: meal('d7a', '禾木出发前早餐', '早餐', '禾木村', 48.58, 87.44, '以现场菜单为准', '面食、鸡蛋、奶茶、热饮', 'D7是撤离山区日，尽早吃完出发。', '若天气不稳，车上早餐并按景区放行时间离开。', ['撤离日', '早出发', '热饮']),
    d7b: meal('d7b', '布尔津县城午餐', '午餐', '布尔津县城', 47.70, 86.88, '人均约 ¥50–90', '拌面、炒菜、抓饭、汤饭', '下山后稳定补给，再前往福海。', '只安排一小时，不追加五彩滩。', ['县城', '补给', '不加景点']),
    d7c: meal('d7c', '福海县城新疆菜', '晚餐', '福海县城', 47.11, 87.49, '人均约 ¥55–100', '炒菜、烤肉、面食、鱼类', '靠近S21起点，便于D8返乌鲁木齐。', '长途后优先清淡、明码标价和停车方便。', ['县城', '恢复', '返程准备']),

    d8a: meal('d8a', '福海出发前早餐', '早餐', '福海县城', 47.11, 87.49, '人均约 ¥20–40', '包子、面食、鸡蛋、热饮', '返程日尽早上S21。', '前一晚加满油并准备车上水食。', ['返程', '早出发', '快速']),
    d8b: meal('d8b', 'S21服务区简餐', '午餐/休息', 'S21阿乌高速', 45.50, 88.10, '以现场营业为准', '面食、简餐、饮水', '按驾驶疲劳安排停靠，不为餐厅绕路。', '热门服务区可能拥堵，见到合适服务区就休息。', ['服务区', '长途', '轮换']),
    d8c: meal('d8c', '乌鲁木齐还车/机场方向简餐', '低风险备选', '乌鲁木齐机场方向', 43.90, 87.47, '按现场菜单', '面食、简餐、热饮', '返程时间紧时最稳妥。', '至少预留3小时给加油、还车、拥堵和安检。', ['返程', '低风险', '不绕路'])
  };

  const SCENIC_NOTES = {
    'xhs-sailimu-search': { id: 'xhs-sailimu-search', kind: 'search', title: '实时检索：赛里木湖十月雪山湖色', author: '小红书搜索', query: '赛里木湖 十月 国庆 雪山 实况', url: xhsSearch('赛里木湖 十月 国庆 雪山 实况'), showcase: '重点看湖面风力、雪山云量、草甸颜色和环湖道路停车状态；滤镜后的深蓝色不等于当天肉眼效果。', researchedAt: RESEARCH_DATE },
    'xhs-devil-search': { id: 'xhs-devil-search', kind: 'search', title: '实时检索：世界魔鬼城日落与大风', author: '小红书搜索', query: '世界魔鬼城 国庆 日落 大风 实况', url: xhsSearch('世界魔鬼城 国庆 日落 大风 实况'), showcase: '重点看当日风力、观光车排队、日落时间和末班车；只在观景区拍摄。', researchedAt: RESEARCH_DATE },
    'xhs-burqin-search': { id: 'xhs-burqin-search', kind: 'search', title: '实时检索：布尔津秋夜与河堤实景', author: '小红书搜索', query: '布尔津 国庆 夜景 河堤 实况', url: xhsSearch('布尔津 国庆 夜景 河堤 实况'), showcase: '用于判断县城夜间温度、街区人流和餐饮营业状态；不把商业滤镜当作景观保证。', researchedAt: RESEARCH_DATE },
    'xhs-kanas-search': { id: 'xhs-kanas-search', kind: 'search', title: '实时检索：喀纳斯国庆秋色与初雪', author: '小红书搜索', query: '喀纳斯 国庆 秋色 初雪 三湾 实况', url: xhsSearch('喀纳斯 国庆 秋色 初雪 三湾 实况'), showcase: '重点看三湾树叶状态、晨雾、雪线、区间车排队和栈道湿滑情况；观鱼台能否开放取决于天气。', researchedAt: RESEARCH_DATE },
    'xhs-hemu-search': { id: 'xhs-hemu-search', kind: 'search', title: '实时检索：禾木晨雾、白桦与村落', author: '小红书搜索', query: '禾木 国庆 晨雾 白桦 初雪 实况', url: xhsSearch('禾木 国庆 晨雾 白桦 初雪 实况'), showcase: '重点看观景台能见度、白桦叶色、村内积雪和区间车客流；晨雾属于天气事件，不作保证。', researchedAt: RESEARCH_DATE },
    'xhs-ahe-search': { id: 'xhs-ahe-search', kind: 'search', title: '实时检索：阿禾公路十月通行与秋色', author: '小红书搜索', query: '阿禾公路 十月 国庆 通行 实况', url: xhsSearch('阿禾公路 十月 国庆 通行 实况'), showcase: '只用于判断近期雪况和景观，不替代交警、交通部门和景区放行公告；严禁在弯道、路中停车拍照。', researchedAt: RESEARCH_DATE }
  };

  const scenic = {
    sailimu: { title: '高山冷水湖与雪山倒影', summary: '赛里木湖提供整条路线唯一的大尺度高山湖泊景观，国庆适合看深蓝湖面、枯金草甸和初雪山脊。', features: ['高山冷水湖', '雪山倒影', '环湖公路', '金色草甸'], best: '上午至午后；到达及时可看日落', stay: '3–5小时', address: '博尔塔拉州博乐市赛里木湖景区', ticket: '成人门票参考 ¥70；2026年8月起自驾服务费改为按车计，金额以官方购票页为准', hours: '旺季公开参考 08:00–21:00；国庆运营时段、入口和检票时间以当天公告为准', condition: '湖区海拔高、风大；若低云、降雪或到达晚，缩短环湖并尽早入住。', officialUrl: 'https://sailimuhu.org/', officialLabel: '赛里木湖官网', noteRefs: ['xhs-sailimu-search'] },
    devil: { title: '荒漠雅丹与低角度日光', summary: '世界魔鬼城把湖泊和森林路线切换成风蚀荒漠，下午的侧光最能显示雅丹层次。', features: ['雅丹地貌', '风蚀城堡', '荒漠公路', '日落光影'], best: '下午；不为日落压缩后续车程', stay: '2–3小时', address: '克拉玛依市乌尔禾区龙脊路200号', ticket: '成人参考 ¥62（门票约42＋区间车约20）；优惠和套票以官方公告为准', hours: '景区参考 08:30–20:30；售检票与末班车时间以当天公告为准', condition: '风大、无遮阴；必须乘坐规定交通并遵守边界，不进入道路或地质遗迹保护区。', officialUrl: 'https://www.weh.gov.cn/weh/ggwhfw/202408/223dfbf05da447a686c4c26b8e9e53a.shtml', officialLabel: '乌尔禾区政府公告', noteRefs: ['xhs-devil-search'] },
    burqin: { title: '额尔齐斯河边城与秋夜', summary: '布尔津是进入喀纳斯前的补给和恢复节点，河堤、彩色街区与地方饮食适合低强度夜游。', features: ['额尔齐斯河', '边城街区', '冷水鱼风味', '夜间灯光'], best: '傍晚至夜间', stay: '1–2小时', address: '阿勒泰地区布尔津县城河堤及中心街区', ticket: '县城开放街区通常免费；商业体验项目单独收费', hours: '街区全天可走；餐饮和商业营业时间以当天为准', condition: 'D3已是长途日，抵达晚就取消夜游，只保留补给和睡眠。', noteRefs: ['xhs-burqin-search'] },
    kanas: { title: '高山湖、河湾与金色针阔混交林', summary: '喀纳斯是阿勒泰主景，国庆重点看神仙湾、月亮湾、卧龙湾、湖面和雪线的秋季层次。', features: ['喀纳斯湖', '神仙湾', '月亮湾', '卧龙湾'], best: '清晨三湾，午后湖区；观鱼台看天气', stay: '1.5天', address: '阿勒泰地区布尔津县喀纳斯景区', ticket: '2026旺季公开参考：门票 ¥160；一进区间车 ¥70，常用一进套票约 ¥230', hours: '公开参考 08:00–20:00；实名分时预约、停止入园和末班车以“喀纳斯景区”官方渠道为准', condition: '国庆可能降雪和临时交通管制；三湾是主线，观鱼台属于天气和体力可选项。', officialUrl: 'https://www.npp365.com/', officialLabel: '景区管理机构网站', noteRefs: ['xhs-kanas-search'] },
    hemu: { title: '图瓦村落、白桦林与山谷晨雾', summary: '禾木的视觉价值来自木屋村落、白桦林、河谷和晨雾叠加，国庆可能同时出现金叶与初雪。', features: ['木屋村落', '白桦林', '禾木河', '观景台晨雾'], best: '清晨观景台，午后村落与河谷', stay: '1天＋1晚', address: '阿勒泰地区布尔津县禾木村景区', ticket: '2026公开参考：门票 ¥50＋往返区间车 ¥25，常用套票约 ¥75', hours: '公开票务参考入园 08:00–22:00；实际放行、区间车和末班时间以官方渠道为准', condition: '低温、积雪和客流都会影响换乘；不站道路中央拍照，不进入私人院落或草地。', officialUrl: 'https://touch.piao.qunar.com/touch/detail.htm?id=39117', officialLabel: '公开票务参考', noteRefs: ['xhs-hemu-search', 'xhs-ahe-search'] }
  };

  const CHECKLIST = [
    { title: '证件与预订', items: [
      { id: 'id-all', text: '四人身份证件随身携带，景区实名预约姓名与证件一致' },
      { id: 'car-booking', text: '租车确认车型、第二驾驶员、不限里程、保险、押金、救援和还车时间' },
      { id: 'lodging-booking', text: '赛里木湖东门、奎屯、布尔津、贾登峪/喀纳斯、禾木、福海住宿区域已确认' },
      { id: 'ticket-check', text: '赛里木湖、魔鬼城、喀纳斯和禾木票务与区间车出发前复核' }
    ]},
    { title: '穿衣与健康', items: [
      { id: 'layers', text: '每人准备薄长袖、抓绒/卫衣、轻薄羽绒或更强保暖层、防风防水外套' },
      { id: 'winter-extra', text: '禾木、喀纳斯携带保暖帽、手套、厚袜；降雪预报确认后再决定冰爪等装备' },
      { id: 'shoes', text: '防滑防水徒步鞋或抓地力好的运动鞋，避免新鞋直接长途使用' },
      { id: 'sun', text: '墨镜、防晒霜、润唇膏；湖边、雪地和荒漠都有强反射' },
      { id: 'health', text: '个人常用药、晕车用品和必要健康用品各自携带' }
    ]},
    { title: '自驾与共享物品', items: [
      { id: 'water', text: '车上常备饮用水、能量棒、方便食品、保温杯和垃圾袋' },
      { id: 'power', text: '充电宝、车载充电线、手机支架和备用离线地图' },
      { id: 'car-safety', text: '出发前检查轮胎、备胎、玻璃水、刹车、油量和应急反光装备' },
      { id: 'winter-road', text: '向租车方确认低温轮胎适配、道路救援、雪天限制与保险条款' },
      { id: 'road-gate', text: '出发前7天、72小时和前一晚确认G30、G3014、S232、G681、S21的降雪和管制' }
    ]}
  ];

  const SOURCES = {
    holiday: { title: '国务院办公厅：2026年节假日安排', note: '2026年国庆节为10月1日至7日，共7天；本路线用10月8日作第8天返程。', url: 'https://www.beijing.gov.cn/cs/gncs/zcwj/202603/t20260327_4568275.html' },
    sailimu: { title: '赛里木湖官方网站', note: '门票、自驾服务费、环湖规则、入口和国庆开放时间以官网及官方购票渠道为准。', url: 'https://sailimuhu.org/' },
    sailimuTraffic: { title: '自治区发展改革委：赛里木湖区间车票价', note: '2024年起景区区间车政府核定票价调整为60元/人；当前自驾服务费另按最新景区公告执行。', url: 'https://xjdrc.xinjiang.gov.cn/xjfgw/c108297/202403/c32fdce5a72c400a8f5f95e1db2dcc9e.shtml' },
    traffic: { title: '新疆交通运输厅：国庆公路出行服务指南', note: '北疆和伊犁方向在国庆可能出现雨雪、大风、降温与山区拥堵；2026须按临行公告重新判断。', url: 'https://jtyst.xinjiang.gov.cn/xjjtysj/zwgg/202509/14ea8d49397942efb0791ddfb9ab6495.shtml' },
    s21: { title: '新疆交通运输厅：S21阿乌高速客流与服务区', note: 'S21是福海/阿勒泰返回乌鲁木齐的主干通道，热门服务区和节假日车流需要预留休息及拥堵时间。', url: 'https://jtyst.xinjiang.gov.cn/xjjtysj/mtkjt/202607/17837b85a0fc4a53ad6ac8be7da2da4a.shtml' },
    ahe: { title: '新疆交通运输厅：G681阿禾公路通车信息', note: '阿禾公路连接阿勒泰市与禾木，但国庆通行仍受降雪、管制和景区放行影响，本计划不把它作为刚性撤离通道。', url: 'https://jtyst.xinjiang.gov.cn/xjjtysj/mtkjt/202507/88c73e72d36f4aeeb3bf113169d75ab4.shtml' },
    devil: { title: '乌尔禾区政府：世界魔鬼城票务公告', note: '魔鬼城售票、开放和区间车时间以最新公告为准；D3到达晚时主动缩短或取消。', url: 'https://www.weh.gov.cn/weh/ggwhfw/202408/223dfbf05da447a686c4c26b8e9e53a.shtml' },
    kanasPrice: { title: '喀纳斯2026公开票务信息参考', note: '页面中的喀纳斯、禾木价格为2026公开票务参考，不替代“喀纳斯景区”官方公众号的实名预约和当日票型。', url: 'https://k.sina.cn/article_7879777378_1d5abdc6206801hala.html?vt=4' },
    hemuPrice: { title: '禾木公开票务与入园时段参考', note: '用于交叉核对门票、区间车和入园时段；国庆放行与末班车仍以景区官方渠道为准。', url: 'https://touch.piao.qunar.com/touch/detail.htm?id=39117' },
    weather: { title: 'Open-Meteo天气数据', note: '网页可在进入16天预报窗口后刷新每日天气；当前穿衣内容属于国庆气候与地形暴露基线。', url: 'https://open-meteo.com/en/docs' },
    amap: { title: '高德地图 JS API 2.0安全配置', note: '公开部署需使用发布者自己的域名限制Web Key和安全代理；仓库不保存真实Key或安全密钥。', url: 'https://lbs.amap.com/api/javascript-api-v2/guide/abc/jscode' }
  };

  const plan = {
    id: 'xinjiang-2026-national-day-altay-sailimu',
    meta: {
      title: '国庆阿勒泰＋赛里木湖经典秋色环线',
      shortTitle: '阿勒泰＋赛里木湖',
      days: 8,
      party: 4,
      startEnd: '乌鲁木齐往返',
      distance: '约2800–3200公里',
      intensity: '高：4个长途日，至少2位司机',
      budget: '约3.3万–5.5万元/4人'
    },
    overview: {
      title: '一湖、两村、三湾：用长途换取赛里木湖与阿勒泰核心秋色',
      lede: '乌鲁木齐向西到赛里木湖，再折返向北进入喀纳斯和禾木。路线地理跨度大，但保留了最经典的高山湖、雅丹、三湾、白桦林和图瓦村落。',
      sections: [
        { label: 'ROUTE', title: '主线', copy: '乌鲁木齐 → 赛里木湖 → 奎屯 → 世界魔鬼城 → 布尔津 → 喀纳斯 → 禾木 → 福海 → S21 → 乌鲁木齐。7晚依次住赛里木湖东门/G30沿线、奎屯、布尔津、贾登峪/喀纳斯两晚、禾木、福海。' },
        { label: 'SEASON', title: '国庆季节特点', copy: '赛里木湖进入枯金草甸与雪山季；喀纳斯、禾木通常处于金叶尾段或初雪阶段。具体叶色、晨雾和降雪不能保证，以出发前实况为准。' },
        { label: 'TRADE-OFF', title: '取舍', copy: '为加入赛里木湖，删除可可托海、天山天池、五彩滩和白哈巴。喀纳斯保留1.5天、禾木保留1天1晚，避免把核心景区压成纯打卡。' },
        { label: 'SAFETY', title: '路线底线', copy: 'D1、D2、D3、D8都是长途日；每1.5–2小时休息或轮换。山区降雪、管制、疲劳或末班车优先于任何景点，宁可删除魔鬼城或观鱼台。' }
      ],
      notice: { title: '返程时间条件', copy: 'D8从福海经S21回乌鲁木齐约6–7小时，建议返程航班在20:00以后，或在乌鲁木齐额外留宿一晚。若机票更早，这条8天版需缩短禾木或调整交通。' },
      compression: [
        { label: '最先删除', copy: '世界魔鬼城。D3直接从奎屯到布尔津，可减少2–3小时景区停留。' },
        { label: '天气差时', copy: '喀纳斯保留三湾和湖区，删除观鱼台；禾木保留村落与河谷，删除清晨观景台。' }
      ]
    },
    overviewMarkers: [
      { name: '乌鲁木齐', lat: 43.8256, lng: 87.6168 },
      { name: '赛里木湖', lat: 44.60, lng: 81.17 },
      { name: '奎屯', lat: 44.43, lng: 84.90 },
      { name: '世界魔鬼城', lat: 46.09, lng: 85.89 },
      { name: '布尔津', lat: 47.70, lng: 86.88 },
      { name: '喀纳斯', lat: 48.69, lng: 87.01 },
      { name: '禾木', lat: 48.58, lng: 87.44 },
      { name: '福海', lat: 47.11, lng: 87.49 }
    ],
    mapSegments: [
      [{ name: '乌鲁木齐', lat: 43.8256, lng: 87.6168 }, { name: '精河', lat: 44.60, lng: 82.89 }, { name: '赛里木湖', lat: 44.60, lng: 81.17 }],
      [{ name: '赛里木湖', lat: 44.60, lng: 81.17 }, { name: '精河', lat: 44.60, lng: 82.89 }, { name: '奎屯', lat: 44.43, lng: 84.90 }],
      [{ name: '奎屯', lat: 44.43, lng: 84.90 }, { name: '世界魔鬼城', lat: 46.09, lng: 85.89 }, { name: '布尔津', lat: 47.70, lng: 86.88 }],
      [{ name: '布尔津', lat: 47.70, lng: 86.88 }, { name: '贾登峪', lat: 48.45, lng: 87.02 }, { name: '喀纳斯', lat: 48.69, lng: 87.01 }],
      [{ name: '喀纳斯', lat: 48.69, lng: 87.01 }, { name: '禾木', lat: 48.58, lng: 87.44 }],
      [{ name: '禾木', lat: 48.58, lng: 87.44 }, { name: '布尔津', lat: 47.70, lng: 86.88 }, { name: '福海', lat: 47.11, lng: 87.49 }],
      [{ name: '福海', lat: 47.11, lng: 87.49 }, { name: 'S21中途休息', lat: 45.50, lng: 88.10 }, { name: '乌鲁木齐', lat: 43.8256, lng: 87.6168 }]
    ],
    days: [
      { id: 'd1', label: 'D1', date: '10月1日 · 国庆第1天', dateShort: '10/1', dateISO: '2026-10-01', title: '乌鲁木齐 → 赛里木湖', subtitle: '全程最西端，下午看高山湖色', route: '乌鲁木齐 → 精河补给 → 赛里木湖 → 东门/G30沿线住宿', drive: '约550–620公里，7–8小时，必须两位司机轮换', routeMode: 'drive', mealRefs: ['d1a', 'd1b', 'd1c'], weather: { name: '赛里木湖', lat: 44.60, lng: 81.17, decision: '湖区风大、体感低；15:30仍未抵达就取消日落，优先入住。' }, routeStops: [
        point('d1-s1', '乌鲁木齐市区', 43.8256, 87.6168, 'start', '06:30', '取车、加满油、检查车辆后出发。', '两位司机提前约定换班点，避免国庆出城高峰。', { driveVia: true }),
        point('d1-s2', '精河县城补给点', 44.60, 82.89, 'supply', '12:00', '午餐、加油、短休息。', '控制停留时间，后半程仍有山地高速。', { driveVia: true }),
        point('d1-s3', '赛里木湖', 44.60, 81.17, 'spot', '16:00', '看深蓝湖面、雪山和枯金草甸。', '环湖方向、入口、停车和自驾票以当天管理为准。', { scenic: scenic.sailimu, driveVia: true }),
        point('d1-s4', '赛里木湖东门/G30沿线住宿片区', 44.60, 81.40, 'hotel', '19:30', '热餐、保暖、早休息。', '仅标住宿区域；确认暖气、停车和可取消规则。', { navigable: false, driveVia: false })
      ], reminders: [{ title: '到达闸门', copy: '15:30以后才到湖区，只选1–2个安全观景点；不为日落逆行、超速或频繁停车。' }], alternatives: ['大风或降雪：湖畔短停后入住', '驾驶疲劳：提前住精河，D2早晨补看湖'] },

      { id: 'd2', label: 'D2', date: '10月2日 · 国庆第2天', dateShort: '10/2', dateISO: '2026-10-02', title: '赛里木湖 → 奎屯', subtitle: '补看晨湖后向北疆交通节点回撤', route: '赛里木湖东门 → 精河 → 乌苏 → 奎屯', drive: '约450–520公里，6–7小时，不含晨间湖区停留', routeMode: 'drive', mealRefs: ['d2a', 'd2b', 'd2c'], weather: { name: '赛里木湖—奎屯', lat: 44.50, lng: 83.10, decision: '若湖区降雪或G30拥堵，取消晨间环湖，直接向奎屯回撤。' }, routeStops: [
        point('d2-s1', '赛里木湖东门住宿片区', 44.60, 81.40, 'start', '08:00', '视天气补看1–2个湖畔点位。', '最迟10:00离开湖区，避免夜间抵达奎屯。', { navigable: false, driveVia: true }),
        point('d2-s2', '赛里木湖', 44.60, 81.17, 'spot', '08:30', '晴天补看晨光与雪山倒影。', '风雪或能见度差时直接删除。', { scenic: scenic.sailimu, driveVia: false }),
        point('d2-s3', '精河/乌苏补给点', 44.60, 82.89, 'supply', '12:30', '午餐、加油、换司机。', '每1.5–2小时主动休息。', { driveVia: true }),
        point('d2-s4', '奎屯市区住宿片区', 44.43, 84.90, 'hotel', '17:30', '入住、晚餐、准备D3。', '住宿只标城区；优先停车方便、可取消。', { navigable: false, driveVia: true }),
        point('d2-s5', '奎屯市区', 44.43, 84.90, 'end', '19:00', '晚餐后休息。', '不追加独山子大峡谷。', { driveVia: false })
      ], reminders: [{ title: '最迟离湖', copy: '10:00必须离开赛里木湖。D2目标是把全队送到奎屯恢复，不安排第二个景区。' }], alternatives: ['G30拥堵：减少午餐停留但保留休息', '司机疲劳：住乌苏，D3相应提早出发'] },

      { id: 'd3', label: 'D3', date: '10月3日 · 国庆第3天', dateShort: '10/3', dateISO: '2026-10-03', title: '奎屯 → 世界魔鬼城 → 布尔津', subtitle: '荒漠雅丹过渡到额尔齐斯河边城', route: '奎屯 → 乌尔禾 → 世界魔鬼城 → 布尔津', drive: '约500–560公里，7–8小时，另加景区2–3小时', routeMode: 'drive', mealRefs: ['d3a', 'd3b', 'd3c'], weather: { name: '乌尔禾—布尔津', lat: 46.70, lng: 86.30, decision: '大风、晚到或疲劳时删除魔鬼城，直接去布尔津；不为日落赶夜路。' }, routeStops: [
        point('d3-s1', '奎屯市区', 44.43, 84.90, 'start', '07:00', '早餐后出发。', '今天仍是长途日，魔鬼城不是不可删除项目。', { driveVia: true }),
        point('d3-s2', '乌尔禾镇补给点', 46.08, 85.69, 'supply', '10:30', '加油、午餐、短休息。', '根据风力和到达时间决定是否进景区。', { driveVia: true }),
        point('d3-s3', '世界魔鬼城', 46.09, 85.89, 'spot', '12:00', '乘景区交通看雅丹地貌。', '15:00前必须继续前往布尔津；只在规定区域拍摄。', { scenic: scenic.devil, driveVia: true }),
        point('d3-s4', '布尔津县城住宿片区', 47.70, 86.88, 'hotel', '18:30', '入住、晚餐、补给。', '住宿仅标县城区域；确认停车、早餐和取消规则。', { navigable: false, driveVia: true }),
        point('d3-s5', '布尔津河堤/中心街区', 47.70, 86.88, 'spot', '20:00', '体力允许时短暂散步。', '抵达晚或低温明显就直接取消。', { scenic: scenic.burqin, driveVia: false })
      ], reminders: [{ title: '魔鬼城删除线', copy: '11:30仍未到乌尔禾，或阵风明显、司机疲劳，直接删除魔鬼城。D4喀纳斯不能被前一天夜驾透支。' }], alternatives: ['删除魔鬼城：奎屯直接到布尔津', '布尔津晚到：取消河堤夜游'] },

      { id: 'd4', label: 'D4', date: '10月4日 · 国庆第4天', dateShort: '10/4', dateISO: '2026-10-04', title: '布尔津 → 贾登峪 → 喀纳斯', subtitle: '进入阿勒泰核心景区，下午看湖和村落', route: '布尔津 → S232 → 贾登峪换乘 → 喀纳斯湖区', drive: '约150–180公里，3–4小时，另计换乘排队', routeMode: 'drive', mealRefs: ['d4a', 'd4b', 'd4c'], weather: { name: '喀纳斯', lat: 48.69, lng: 87.01, decision: '降雪或交通管制时服从景区分流；下午只保留湖区，不压观鱼台。' }, routeStops: [
        point('d4-s1', '布尔津县城', 47.70, 86.88, 'start', '07:00', '早餐后前往贾登峪。', '尽早出发，降低S232与换乘中心拥堵风险。', { driveVia: true }),
        point('d4-s2', '贾登峪换乘中心', 48.45, 87.02, 'transport', '10:30', '停车、核验预约、换乘景区交通。', '私家车进入核心区规则以当天公告为准。', { driveVia: true }),
        point('d4-s3', '喀纳斯湖区', 48.69, 87.01, 'spot', '13:00', '看高山湖、云杉林和雪线。', '当天不强求观鱼台，先熟悉换乘和末班车。', { scenic: scenic.kanas, driveVia: false }),
        point('d4-s4', '贾登峪/喀纳斯住宿片区', 48.55, 87.02, 'hotel', '18:30', '入住、热餐、确认D5首班车。', '仅标住宿区域；连续住两晚减少搬运行李。', { navigable: false, driveVia: false }),
        point('d4-s5', '喀纳斯景区', 48.69, 87.01, 'end', '19:30', '早休息。', '不安排夜间山路。', { driveVia: false })
      ], reminders: [{ title: '下午只做一件事', copy: 'D4主任务是顺利进入景区并看喀纳斯湖。排队过长就删除村落散步，不追加观鱼台。' }], alternatives: ['交通管制：留在贾登峪等待官方放行', '低云或降雪：湖区短线＋室内休息'] },

      { id: 'd5', label: 'D5', date: '10月5日 · 国庆第5天', dateShort: '10/5', dateISO: '2026-10-05', title: '喀纳斯三湾一日游', subtitle: '神仙湾、月亮湾、卧龙湾是绝对主线', route: '住宿片区 → 神仙湾 → 月亮湾 → 卧龙湾 → 喀纳斯湖/观鱼台可选 → 住宿片区', drive: '景区交通与步行全天6–8小时', routeMode: 'drive', mealRefs: ['d5a', 'd5b', 'd5c'], weather: { name: '喀纳斯', lat: 48.69, lng: 87.01, decision: '晴朗且步道安全才考虑观鱼台；低云、积雪或排队长时只走三湾和湖区。' }, routeStops: [
        point('d5-s1', '贾登峪/喀纳斯住宿片区', 48.55, 87.02, 'start', '07:00', '按首班区间车时间出发。', '保暖层、防滑鞋、热饮放入随身包。', { navigable: false, driveVia: true }),
        point('d5-s2', '神仙湾', 48.73, 87.03, 'spot', '08:30', '看晨雾、河湾与金色林线。', '晨雾不保证；栈道湿滑时缩短步行。', { scenic: scenic.kanas, driveVia: false }),
        point('d5-s3', '月亮湾与卧龙湾', 48.70, 87.05, 'spot', '10:30', '连续游览最经典河湾景观。', '按当天区间车顺序调整，不越过栈道。', { scenic: scenic.kanas, driveVia: false }),
        point('d5-s4', '喀纳斯湖/观鱼台可选', 48.69, 87.01, 'spot', '14:00', '天气、排队和体力允许时二选一。', '观鱼台不是必做；先确认开放与末班车。', { scenic: scenic.kanas, driveVia: false }),
        point('d5-s5', '贾登峪/喀纳斯住宿片区', 48.55, 87.02, 'hotel', '18:30', '返回、晚餐、准备D6禾木。', '提前核对禾木门票、换乘和道路状态。', { navigable: false, driveVia: true }),
        point('d5-s6', '喀纳斯景区', 48.69, 87.01, 'end', '19:30', '早休息。', '不要压末班车。', { driveVia: false })
      ], reminders: [{ title: '三湾优先级最高', copy: '观鱼台关闭、排队或低云都不影响主线；三湾和湖区完成后就算当天达成。' }], alternatives: ['风雪：三湾短线＋湖区', '人流过大：减少换乘点，在一处河湾慢看'] },

      { id: 'd6', label: 'D6', date: '10月6日 · 国庆第6天', dateShort: '10/6', dateISO: '2026-10-06', title: '喀纳斯/贾登峪 → 禾木', subtitle: '白桦林、木屋村落与一晚山谷体验', route: '贾登峪 → 禾木门票站 → 区间车 → 禾木村/观景台', drive: '约70–100公里，2–3小时，另计管制与换乘', routeMode: 'drive', mealRefs: ['d6a', 'd6b', 'd6c'], weather: { name: '禾木', lat: 48.58, lng: 87.44, decision: '降雪或道路管制时服从放行窗口；能见度差就取消高处观景台，保留村落和河谷。' }, routeStops: [
        point('d6-s1', '贾登峪/喀纳斯住宿片区', 48.55, 87.02, 'start', '07:30', '退房后前往禾木。', '不把阿禾公路视为默认路线，以当天导航和管制为准。', { navigable: false, driveVia: true }),
        point('d6-s2', '禾木门票站/换乘区', 48.49, 87.28, 'transport', '10:00', '停车、核验票务、换乘。', '私家车进入规则、停车和末班车以官方公告为准。', { driveVia: true }),
        point('d6-s3', '禾木村与白桦林', 48.58, 87.44, 'spot', '12:00', '步行看木屋、河谷与白桦林。', '不进入私人院落，不站在村道中央拍照。', { scenic: scenic.hemu, driveVia: false }),
        point('d6-s4', '禾木观景台', 48.59, 87.43, 'spot', '16:00', '天气允许时看村落全景。', '低云、结冰或大风时直接取消。', { scenic: scenic.hemu, driveVia: false }),
        point('d6-s5', '禾木村住宿片区', 48.58, 87.44, 'hotel', '18:30', '入住、晚餐、准备D7撤离山区。', '仅标住宿区域；确认暖气、热水、行李接驳和取消规则。', { navigable: false, driveVia: false }),
        point('d6-s6', '禾木村', 48.58, 87.44, 'end', '20:00', '早休息。', 'D7不安排晨雾硬打卡。', { driveVia: false })
      ], reminders: [{ title: '晨雾不是刚需', copy: 'D7要下山到福海，不为晨雾拖延离开。D6下午已有观景台窗口，天气不好就看村落和河谷。' }], alternatives: ['道路管制：在贾登峪等待或取消禾木', '大雪：不登观景台，优先室内和安全步行'] },

      { id: 'd7', label: 'D7', date: '10月7日 · 国庆第7天', dateShort: '10/7', dateISO: '2026-10-07', title: '禾木 → 布尔津 → 福海', subtitle: '撤离山区，为S21返程建立缓冲', route: '禾木 → 禾木门票站 → 布尔津 → 福海', drive: '约300–380公里，6–8小时，受放行和山路影响', routeMode: 'drive', mealRefs: ['d7a', 'd7b', 'd7c'], weather: { name: '禾木—福海', lat: 47.80, lng: 87.20, decision: '如夜间降雪，按景区和交警放行时间离开；不走未经确认的阿禾公路，不追加五彩滩。' }, routeStops: [
        point('d7-s1', '禾木村住宿片区', 48.58, 87.44, 'start', '08:00', '早餐后尽早离开。', '若官方指定放行窗口，以通知为准。', { navigable: false, driveVia: true }),
        point('d7-s2', '禾木门票站/换乘区', 48.49, 87.28, 'transport', '10:00', '取车、检查轮胎和油量。', '山区道路不在弯道、路肩和路中停车拍照。', { driveVia: true }),
        point('d7-s3', '布尔津县城补给点', 47.70, 86.88, 'supply', '13:30', '午餐、加油、短休息。', '不加塞五彩滩，确保天黑前到福海。', { driveVia: true }),
        point('d7-s4', '福海县城住宿片区', 47.11, 87.49, 'hotel', '17:30', '入住、晚餐、整理行李。', '靠近S21返程方向；住宿仅标县城区域。', { navigable: false, driveVia: true }),
        point('d7-s5', '福海县城', 47.11, 87.49, 'end', '19:30', '确认D8高速、天气和还车时间。', '前一晚加满油。', { driveVia: false })
      ], reminders: [{ title: '阿禾公路只作备选', copy: '只有交警/交通部门确认G681通行、天气稳定且路线明显更合适时才使用；否则按禾木—布尔津—福海主线撤离。' }], alternatives: ['下山延误：住布尔津，D8更早出发', '阿禾公路确认开放：可改走禾木—阿勒泰—福海，但不增加景点'] },

      { id: 'd8', label: 'D8', date: '10月8日 · 返程日', dateShort: '10/8', dateISO: '2026-10-08', title: '福海 → S21 → 乌鲁木齐 → 返程', subtitle: '最后一个长途日，只保留还车任务', route: '福海 → S21阿乌高速 → 乌鲁木齐 → 还车/机场或车站', drive: '约480–550公里，6–7小时，不含市区拥堵', routeMode: 'drive', mealRefs: ['d8a', 'd8b', 'd8c'], weather: { name: 'S21—乌鲁木齐', lat: 45.50, lng: 88.10, decision: '遇到风雪、能见度差或服务区拥堵就增加缓冲；返程航班建议20:00以后。' }, routeStops: [
        point('d8-s1', '福海县城住宿片区', 47.11, 87.49, 'start', '06:30', '早餐后进入S21。', '检查证件、油量、车内物品和还车要求。', { navigable: false, driveVia: true }),
        point('d8-s2', 'S21安全服务区', 45.50, 88.10, 'supply', '10:00', '换司机、加油、午餐或热饮。', '按疲劳主动休息，不把某个服务区当唯一补给点。', { navigable: false, driveVia: false }),
        point('d8-s3', '乌鲁木齐市区', 43.8256, 87.6168, 'stop', '14:30', '加油、还车或短暂休息。', '不安排二道桥和其他市区景点。', { driveVia: true }),
        point('d8-s4', '乌鲁木齐机场/车站方向', 43.90, 87.47, 'end', '按返程时间', '完成还车并前往机场或车站。', '至少预留3小时；航班早于20:00需重新评估路线。', { driveVia: true })
      ], reminders: [{ title: '返程硬条件', copy: '建议20:00以后航班，或乌鲁木齐再住一晚。若前一晚仍在布尔津，D8必须更早出发且取消所有非必要停留。' }], alternatives: ['返程时间不足：提前一晚从禾木撤到布尔津/福海', 'S21管制：按交警导航绕行并同步联系租车方和航空公司'] }
    ],
    checklistAdditions: [{ title: '阿勒泰＋赛里木湖自驾专项', items: [
      { id: 'second-driver', text: '至少两位司机轮换，D1、D2、D3、D8提前约定换班点' },
      { id: 'fuel', text: '精河、奎屯、乌尔禾、布尔津、福海等县市提前加油，不压低油量进山区' },
      { id: 'snow-rule', text: '租车时确认低温轮胎、雪天救援和保险，不私自安装不适配装备' },
      { id: 'soft-luggage', text: '喀纳斯和禾木换乘尽量使用软包，小件行李装随身包' }
    ]}],
    packingGuide: [{ title: '国庆赛湖与阿勒泰分层穿衣', note: '目前超出可靠天气预报窗口，以下是高海拔湖区、荒漠大风和阿勒泰山区的气候暴露基线；出发前7天、72小时和前一晚刷新。', items: [
      { name: '薄长袖或速干打底', quantity: '每人2–3件', note: '车内和低海拔白天使用，可快速叠穿。' },
      { name: '抓绒或厚卫衣', quantity: '每人1–2件', note: '赛里木湖、喀纳斯和禾木早晚使用。' },
      { name: '轻薄羽绒或保暖层', quantity: '每人1件', note: '湖边大风、山区清晨和初雪天气必带。' },
      { name: '防风防水外壳', quantity: '每人1件', note: '应对赛里木湖风、魔鬼城扬尘及阿勒泰雨雪。' },
      { name: '保暖帽、手套、厚袜', quantity: '每人各1', note: '禾木清晨和喀纳斯雪后体感明显偏低。' },
      { name: '防滑防水鞋', quantity: '每人1双', note: '三湾栈道、禾木村道和雪后地面使用。' }
    ]}],
    shoppingList: [{ title: '出发前共享采购', note: '长途段和山区营业点存在不确定性，车上至少保留一顿应急食品。', items: [
      { id: 'water-buy', name: '饮用水与保温杯热水', quantity: '车上常备', priority: '必备', note: '长途驾驶、湖边和山区步行使用。' },
      { id: 'snack-buy', name: '面包、坚果、能量棒', quantity: '每人1–2份/日', priority: '必备', note: 'D1、D3、D7、D8及景区排队备用。' },
      { id: 'power-buy', name: '充电宝、车载充电线', quantity: '至少2套', priority: '必备', note: '地图、票务和道路通知依赖手机。' },
      { id: 'rain-buy', name: '轻便雨衣/防水收纳袋', quantity: '4人份/2个', priority: '建议', note: '比雨伞更适合湖边和山区大风。' },
      { id: 'winter-buy', name: '一次性暖贴或额外保暖品', quantity: '天气确认后购买', priority: '天气相关', note: '只在低温预报确认后采购，避免重复。' },
      { id: 'trash-buy', name: '垃圾袋、纸巾、湿巾', quantity: '共享1套', priority: '必备', note: '所有自然景区垃圾随身带走。' }
    ]}],
    reservations: [
      { status: '必须提前', title: '赛里木湖门票与自驾/区间车', copy: '通过景区官方渠道实名购票；确认国庆入口、环湖方向、按车自驾服务费、退改和开放时段。', url: 'https://sailimuhu.org/', researchedAt: RESEARCH_DATE },
      { status: '必须提前', title: '喀纳斯门票与区间车', copy: '通过“喀纳斯景区”官方公众号或官方指定渠道实名分时预约；优先D4下午入园与D5三湾安排，确认一进/二进票型。', researchedAt: RESEARCH_DATE },
      { status: '必须提前', title: '禾木门票、区间车与住宿接驳', copy: '通过“喀纳斯景区”官方渠道确认D6票务、车辆停放、行李接驳、末班车和D7放行时间。', researchedAt: RESEARCH_DATE },
      { status: '建议提前', title: '世界魔鬼城门票与观光车', copy: '若计划保留D3魔鬼城，确认售检票和末班车；到达晚、大风或疲劳时允许无损取消。', url: 'https://www.weh.gov.cn/weh/ggwhfw/202408/223dfbf05da447a686c4c26b8e9e53a.shtml', researchedAt: RESEARCH_DATE },
      { status: '开放即订', title: '7晚住宿区域', copy: '依次锁定赛里木湖东门/G30沿线、奎屯、布尔津、贾登峪/喀纳斯两晚、禾木、福海；只选可取消并确认暖气、停车、早餐和接驳。', researchedAt: RESEARCH_DATE },
      { status: '必须提前', title: '租车与第二驾驶员', copy: '建议空间充足的SUV或MPV，确认不限里程、两位驾驶员、保险、低温轮胎适配、异地救援和还车时间。', researchedAt: RESEARCH_DATE },
      { status: '出发前72小时', title: '北疆道路与景区放行复核', copy: '确认G30、G3014、S232、G681、S21的降雪、结冰、施工和临时管制；道路状态优先于已购门票。', url: 'https://jtyst.xinjiang.gov.cn/xjjtysj/zwgg/202509/14ea8d49397942efb0791ddfb9ab6495.shtml', researchedAt: RESEARCH_DATE }
    ],
    budget: { scope: '4人、两间房、SUV/MPV、国庆动态价格', rows: [
      { name: '租车与保险', amount: '约7000–12000元', basis: '8天、高里程、第二驾驶员和较完整保险。' },
      { name: '油费、过路费、停车', amount: '约4500–6500元', basis: '约2800–3200公里，含G30、G3014、S21及山区绕行。' },
      { name: '住宿7晚', amount: '约11000–22000元', basis: '两间房；喀纳斯、禾木与赛里木湖国庆波动最大。' },
      { name: '餐饮', amount: '约5000–7500元', basis: '4人8天，景区、县城和服务区价格不同。' },
      { name: '门票与区间交通', amount: '约2500–4500元', basis: '赛里木湖、魔鬼城、喀纳斯、禾木及可能的自驾/区间车。' }
    ], total: '约3.3万–5.5万元/4人，不含往返新疆大交通', totalNote: '国庆住宿、租车、票务和景区交通以最终订单为准。', note: '这是决策预算，不是固定报价；雪天绕行、道路救援和订单外服务未计入。' },
    sourceIds: ['holiday', 'sailimu', 'sailimuTraffic', 'traffic', 's21', 'ahe', 'devil', 'kanasPrice', 'hemuPrice', 'weather', 'amap']
  };

  window.TRIP_SHARED = Object.freeze({ researchDate: RESEARCH_DATE, itineraryUpdatedAt: UPDATED_AT, meals: MEALS, scenicNotes: SCENIC_NOTES, checklist: CHECKLIST, sources: SOURCES, commonSourceIds: [] });
  window.TRIP_PLANS = Object.freeze([plan]);
}());
