(function () {
  'use strict';

  const RESEARCH_DATE = '2026-08-02';
  const UPDATED_AT = '2026-08-02';
  const point = (id, name, lat, lng, kind, time, desc, detail = '', extra = {}) => ({ id, name, lat, lng, kind, time, desc, detail, ...extra });
  const meal = (id, name, mealType, area, lat, lng, price, dishes, verdict, caveat, tags, xhsKeyword) => ({
    id, name, city: '西安', mealType, area, lat, lng, price, dishes, verdict, caveat, tags,
    xhsKeyword, researchedAt: RESEARCH_DATE, confidence: 'medium'
  });

  const MEALS = {
    d9a: meal('d9a', '同盛祥·非遗（钟楼店）', '午餐', '钟楼 / 西大街', 34.2608, 108.9424, '以现场菜单为准', '羊肉泡馍、小炒泡馍、麻酱凉皮、肉夹馍、黄桂柿子饼', '抵达日安排传统泡馍，位于钟楼商圈，路线衔接顺畅。', '可能排队；建议提前取号，两位未成年人可选择小碗或小炒泡馍。', ['老字号', '泡馍', '钟楼附近'], '西安 同盛祥 钟楼店 羊肉泡馍'),
    d9b: meal('d9b', '西安饭庄（钟楼店）', '晚餐', '钟楼 / 南大街', 34.2587, 108.9436, '以现场菜单为准', '葫芦鸡、关中六碗、带把肘子、金线油塔、陕西面食', '适合作为正式接待晚餐，饭后可直接前往钟楼夜游。', '建议提前预约；如等位时间较长，可改用长安大牌档。', ['正式接待', '陕西菜', '可预约'], '西安饭庄 钟楼店 陕西菜'),
    d9c: meal('d9c', '长安大牌档（钟楼/小寨店）', '晚餐备选', '钟楼或小寨', 34.2598, 108.9427, '以现场菜单为准', '葫芦鸡、毛笔酥、油泼面、陕西小吃组合', '菜品覆盖面较广，适合作为西安饭庄的备选餐厅。', '门店和排队情况以当天高德信息为准。', ['备选', '小吃组合', '家庭友好'], '西安 长安大牌档 钟楼店'),

    d10a: meal('d10a', '西安饭庄·非遗陕菜（临潼店）', '午餐', '临潼城区', 34.3725, 109.2144, '以现场菜单为准', '葫芦鸡、陕西家常菜、面食、凉菜', '老字号陕菜，适合作为兵马俑参观后的正式午餐候选。', '请包车司机当天确认营业状态、停车和前往华清宫的时间。', ['老字号', '正式用餐', '临潼'], '西安饭庄 临潼店'),
    d10b: meal('d10b', '秦人吃大秦礼宴（秦餐厅）', '午餐备选', '临潼凤凰大道', 34.3830, 109.2130, '以现场菜单及预约政策为准', '秦文化主题宴席、陕西地方菜', '接待规格相对完整，适合希望增加仪式感的团队用餐。', '属于主题型餐饮，需提前确认是否需要预约以及用餐时长；如时间紧张不作为首选。', ['主题宴', '接待备选', '需预约确认'], '临潼 秦人吃大秦礼宴 秦餐厅'),
    d10c: meal('d10c', '华清宫附近简餐', '演出前晚餐', '华清宫 / 华清路', 34.3669, 109.2112, '以现场菜单为准', '臊子面、牛肉面、炒菜、凉菜', '如午餐较晚，演出前可安排简餐，以保障第一场演出入场。', '18:30前后结束用餐；不安排大桌宴席。', ['演出前', '简餐', '不绕路'], '华清宫 长恨歌 演出前 晚餐'),

    d11a: meal('d11a', '长安大牌档（赛格店）', '午餐', '陕西历史博物馆 / 小寨', 34.2259, 108.9471, '以现场菜单为准', '葫芦鸡、油泼面、关中小吃、陕西凉菜', '位于赛格国际购物中心，距离陕西历史博物馆较近，适合博物馆后用餐。', '建议提前取号；午餐控制在50分钟左右。', ['具体门店', '家庭友好', '陕西菜'], '西安 长安大牌档 赛格店'),
    d11b: meal('d11b', '法门寺景区游客餐厅（现场候选）', '下午补给', '法门寺景区', 34.4382, 107.9027, '以现场菜单为准', '面食、简餐、饮品', '如到达法门寺后需要补充体力，可在景区内就近解决。', '不将其作为固定打卡点，先确认营业和卫生情况。', ['补给', '不绕路', '现场确认'], '法门寺 景区 餐饮 实况'),
    d11c: meal('d11c', '酒店附近老字号陕西菜', '晚餐', '钟楼商圈', 34.2600, 108.9430, '以现场菜单为准', '陕西家常菜、面食、凉菜', '法门寺返回西安后就近用餐，避免再次长距离移动。', '如19:30后返回酒店，优先选择上菜较快的面食或简餐。', ['回程后', '不折返', '低压力'], '西安 钟楼 陕西菜 晚餐'),

    d12a: meal('d12a', '乾县地方餐馆', '午餐', '乾陵 / 乾县城区', 34.5330, 108.2390, '以现场菜单为准', '乾县锅盔、豆腐脑、面食、家常陕菜', '乾陵参观期间就近用餐，避免安排远距离绕行。', '具体店铺由包车司机结合当天停车和营业状态确认。', ['乾县', '地方小吃', '顺路'], '乾陵 乾县 午餐 锅盔 豆腐脑'),
    d12b: meal('d12b', '西安饭庄（钟楼店）', '晚餐', '钟楼 / 南大街', 34.2587, 108.9436, '以现场菜单为准', '葫芦鸡、带把肘子、金线油塔、陕西面食', '如返程时间充裕，可作为本次行程的正式收尾晚餐。', '返程较早时改为酒店附近简餐，不压缩返程缓冲。', ['正式收尾', '陕西菜', '可预约'], '西安饭庄 钟楼店'),
    d12c: meal('d12c', '酒店附近面食店', '晚餐备选', '钟楼商圈', 34.2602, 108.9428, '以现场菜单为准', '臊子面、油泼面、肉夹馍、凉皮', '返程前提供上菜较快的简餐选择。', '以当天高德营业状态为准。', ['返程前', '快速', '低风险'], '西安 钟楼 面食 晚餐')
  };

  const scenic = {
    bell: { title: '古城中心的夜间地标', summary: '钟楼适合看建筑轮廓和城市轴线；抵达日只做外观，不把登楼作为固定任务。', features: ['夜间灯光', '钟鼓楼广场', '地铁与步行衔接'], priority: '抵达日轻量打卡', stay: '30–45分钟', best: '19:30后', condition: '只在广场和人行区域拍摄，不站入车行道。', noteSearch: '西安钟楼 8月 夜景 机位'},
    night: { title: '大雁塔与大唐不夜城的夜游轴线', summary: '大雁塔南广场适合观看塔体和灯光，大唐不夜城适合沿主轴观赏街景与演艺。', features: ['大雁塔南广场', '唐风街区纵深', '夜间灯光'], priority: '夜间散步', stay: '1–1.5小时', best: '20:30后', condition: '人流密集，建议提前约定集合点；同行未成年人应始终在成人视线范围内。', noteSearch: '大雁塔 大唐不夜城 8月 夜景 出片'},
    terracotta: { title: '考古现场感强的室内展馆', summary: '一号坑看整体军阵，二号坑看细节；室内凉爽但步行量不小。', features: ['一号坑全景', '兵马俑细节', '考古遗址氛围'], priority: '10号主景点', stay: '2–2.5小时', best: '上午', condition: '必须实名预约；不触碰文物，不在栏杆边拥挤停留。', noteSearch: '兵马俑 一号坑 8月 参观路线'},
    huaqing: { title: '骊山脚下的园林与夜间实景舞台', summary: '下午看华清宫园林和遗址，晚上直接观看《长恨歌》，减少临潼往返。', features: ['华清池园林', '骊山背景', '夜间实景演出'], priority: '预约锚点', stay: '3小时含演出前缓冲', best: '傍晚至夜间', condition: '第一场当前常见为20:10左右，8月10日以官方票面为准。', noteSearch: '华清宫 长恨歌 20:10 座位 实况'},
    famen: { title: '佛教文物与法门地宫', summary: '法门寺适合用半天看核心展陈，不必在炎热时段追求全园区步行。', features: ['地宫文物', '舍利塔', '唐代佛教遗存'], priority: '11号下午', stay: '2–2.5小时', best: '下午后段', condition: '户外步行注意遮阳和补水，景区交通以现场安排为准。', noteSearch: '法门寺 8月 实况 出片'},
    qianling: { title: '盛唐帝陵的长神道与无字碑', summary: '乾陵的价值在于陵区尺度、神道和碑刻系统；8月户外暴晒，控制停留节奏。', features: ['神道', '无字碑', '永泰公主墓'], priority: '12号唯一远郊景点', stay: '2–2.5小时', best: '上午', condition: '遮阴有限，准备帽子、饮水和轻便雨具。', noteSearch: '乾陵 8月 神道 无字碑 实况'}
  };

  const COMMON_CHECKLIST = [
    { title: '证件与预约', items: [
      { id: 'id-all', text: '四人身份证件及儿童实名信息已核对' },
      { id: 'hotel-booking', text: '酒店订单、两间双床房、入住和停车政策已确认' },
      { id: 'museum-booking', text: '8月11日上午陕西历史博物馆预约完成' },
      { id: 'terracotta-booking', text: '8月10日兵马俑实名预约完成' },
      { id: 'song-booking', text: '8月10日《长恨歌》第一场门票已确认' }
    ]},
    { title: '个人随身', items: [
      { id: 'shoes', text: '每人一双已经磨合的运动鞋' },
      { id: 'sun', text: '遮阳帽、墨镜、防晒霜' },
      { id: 'rain', text: '轻便雨伞或薄雨衣' },
      { id: 'water', text: '每天随身饮水，远郊景点按人准备' },
      { id: 'power', text: '充电宝、充电线、备用电池' },
      { id: 'health', text: '个人常用药和必要健康用品各自携带' }
    ]},
    { title: '家庭与包车', items: [
      { id: 'meeting', text: '成人与未成年人已约定集合点和走散时的联系规则' },
      { id: 'car-confirm', text: '包车车型、司机、集合地点、用车时段已确认' },
      { id: 'snacks', text: '车上准备少量低糖、低油、耐储存零食' },
      { id: 'tissues', text: '纸巾、湿巾、垃圾袋和密封袋' },
      { id: 'weather-refresh', text: '出发前72小时和前一晚刷新天气及雷雨预警' }
    ]}
  ];

  const SOURCES = {
    amapDriving: { title: '高德地图 Web JS API', note: '网页支持配置高德底图与驾车路线；未配置 Key 时自动使用备用底图。', url: 'https://lbs.amap.com/api/maps-javascript-api/prepare' },
    hotelAtour: { title: '西安钟楼永宁里亚朵酒店公开信息', note: '酒店位于古城墙南门及永宁门地铁站附近，具体房型、入住人数和停车政策以订单为准。', url: 'https://hotels.ctrip.com/hotels/71928386.html' },
    restaurantXian: { title: '西安饭庄·非遗陕菜（钟楼店）公开信息', note: '位于钟楼饭店内，提供陕菜和不同规格包间，正式接待前需电话确认。', url: 'https://touch.go.qunar.com/poi/9597634' },
    museum: { title: '陕西历史博物馆参观指南', note: '夏季开放时间、预约要求和官方预约渠道。', url: 'https://wwj.shaanxi.gov.cn/bsfw/cjwt/202108/t20210809_2186124.html' },
    terracotta: { title: '秦始皇帝陵博物院官方导览', note: '实名预约、开放和景区服务信息。', url: 'https://www.bmy.com.cn/guide/' },
    huaqing: { title: '华清宫官方攻略', note: '景区交通和《长恨歌》场次以官方页面和购票页面为准。', url: 'https://www.hqpalaceglobal.com/zh-CN/guide' },
    qianling: { title: '乾陵博物馆公开信息', note: '开放时间和景区基础信息，临行前仍需复核。', url: 'https://govt.chinadaily.com.cn/s/202502/13/WS67adb2c7498eec7e1f72f3ae/qianling-museum.html' },
    tongshengxiang: { title: '同盛祥钟楼店公开餐厅信息', note: '老字号泡馍和钟楼商圈位置参考。', url: 'https://touch.go.qunar.com/poi/3383042' },
    weather: { title: '2026年8月9—12日西安天气计划', note: '8月高温、湿度和雷雨可能影响户外停留；网页天气页可继续刷新。', url: 'https://open-meteo.com/' }
  };

  const plan = {
    id: 'xian-2026-08-family',
    meta: {
      days: 4,
      party: '4人家庭',
      distance: '市区＋临潼＋扶风＋乾县',
      intensity: '中等；11号和12号为远郊日',
      budget: '费用以实际订单、菜单及现场政策为准',
      summary: '四人家庭的西安四日攻略：市区夜游、临潼历史线、陕西历史博物馆与法门寺、乾陵。包车已确定，路线按宽松节奏编排。',
      updatedAt: UPDATED_AT
    },
    overview: {
      title: '西安 8月9日—12日家庭攻略',
      lede: '一间酒店住到底；9号轻松抵达，10号临潼，11号博物馆＋法门寺，12号只去乾陵。',
      sections: [
        { label: 'ROUTE', title: '把预约重的项目放在前面', copy: '兵马俑和《长恨歌》固定在10号；陕西历史博物馆放到11号上午；乾陵单独安排在12号，避免远郊景点堆叠。' },
        { label: 'PACE', title: '仅保留一个相对密集日', copy: '10号安排两个临潼景点和夜间演出，11号下午前往法门寺；12号只去乾陵，为返程及同行未成年人保留体力缓冲。' },
        { label: 'STAY', title: '酒店安排已确定', copy: '全程入住西安钟楼永宁里亚朵酒店。酒店靠近永宁门地铁站、古城墙南门和钟楼商圈，适合作为市区及包车行程的统一住宿点。请在订单中确认房型、入住人数、早餐和停车政策。' },
        { label: 'MAP', title: '高德可选，备用地图始终可用', copy: '将高德 Key 写入本地 config.local.js 后，网页会显示高德底图和驾车路线；未配置时自动切换备用底图。' }
      ],
      notice: { title: '最后一个变量：12号返程时间', copy: '本版默认12号下午回到西安；若12号当天返程，请至少保留3小时车站缓冲，并根据车次缩短乾陵停留。' },
      compression: [
        { label: '12号返程较早', copy: '乾陵只看神道、无字碑和博物馆核心展陈，15:00前离开。' },
        { label: '11号下雨或疲劳', copy: '法门寺减少户外步行，优先看室内展陈；不要用加速赶路补回时间。' },
        { label: '10号临潼排队', copy: '优先保留兵马俑和《长恨歌》，华清宫园林缩短为预约前缓冲。' }
      ]
    },
    overviewMarkers: [
      { name: '西安北站', lat: 34.3762, lng: 108.9468 },
      { name: '西安钟楼永宁里亚朵酒店', lat: 34.2497, lng: 108.9439 },
      { name: '秦始皇帝陵博物院', lat: 34.3853, lng: 109.2783 },
      { name: '华清宫', lat: 34.3668, lng: 109.2109 },
      { name: '法门寺', lat: 34.4382, lng: 107.9027 },
      { name: '乾陵', lat: 34.5806, lng: 108.2280 }
    ],
    days: [
      {
        id: 'd9', label: '8月9日', date: '8月9日 · 周日', dateISO: '2026-08-09', title: '抵达西安 · 泡馍与古城夜景', subtitle: '抵达日轻量安排，不塞博物馆', route: '西安北站 → 钟楼商圈 → 钟楼 → 大雁塔 → 大唐不夜城', drive: '市内约1–2小时机动，视拥堵调整', routeMode: 'local', mealRefs: ['d9a', 'd9b', 'd9c'],
        weather: { name: '西安', lat: 34.26, lng: 108.95, decision: '高温湿热并可能有雷雨；午后先休息，夜游带伞。' },
        routeStops: [
          point('d9-s1', '西安北站', 34.3762, 108.9468, 'start', '13:30', '一行四人抵达西安北站。', '携带行李，优先打车前往酒店寄存。'),
          point('d9-s2', '西安钟楼永宁里亚朵酒店', 34.2497, 108.9439, 'stop', '14:20', '建议先办理入住或寄存行李，再前往午餐。', '酒店靠近永宁门地铁站和古城墙南门。请确认具体房型、入住人数、早餐、停车和未成年人入住政策。', { navigable: false, driveVia: false }),
          point('d9-s3', '钟楼外景', 34.2608, 108.9420, 'spot', '19:30', '晚餐后看钟楼、鼓楼和钟鼓楼广场夜景。', '抵达日不建议登楼，把体力留给大雁塔和大唐不夜城。', { scenic: scenic.bell }),
          point('d9-s4', '大雁塔南广场', 34.2187, 108.9640, 'spot', '20:30', '观看大雁塔夜景和南广场灯光。', '仅安排外观散步，提前约定集合点。', { scenic: scenic.night }),
          point('d9-s5', '大唐不夜城', 34.2123, 108.9655, 'spot', '20:50', '沿主轴慢走，视人流和体力随时结束。', '人流大时不追逐表演，不在车行道拍照。', { scenic: scenic.night })
        ],
        reminders: [
          { title: '午餐优先', copy: '同盛祥钟楼店作为第一顿陕西泡馍；若行李较多，先在酒店寄存再就餐。' },
          { title: '天气闸门', copy: '雷雨时取消大唐不夜城远端步行，只保留钟楼或酒店附近晚餐。' }
        ],
        alternatives: ['大雁塔南广场拥挤：改为大悦城观景平台看塔', '晚到或疲劳：只保留钟楼外景和酒店附近晚餐']
      },
      {
        id: 'd10', label: '8月10日', date: '8月10日 · 周一', dateISO: '2026-08-10', title: '兵马俑 · 华清宫 · 《长恨歌》', subtitle: '预约锚点日，包车往返临潼', route: '酒店 → 兵马俑 → 华清宫 → 《长恨歌》 → 酒店', drive: '包车约11–13小时，含等候与返程', routeMode: 'drive', mealRefs: ['d10a', 'd10b', 'd10c'],
        weather: { name: '临潼', lat: 34.37, lng: 109.21, decision: '约22–33℃，可能有雷雨；上午户外遮阳，演出前准备轻便雨具。' },
        routeStops: [
          point('d10-s1', '西安钟楼永宁里亚朵酒店', 34.2497, 108.9439, 'start', '08:45', '包车出发。', '提前把水、雨具和防晒用品放入车内。', { navigable: false, driveVia: true }),
          point('d10-s2', '秦始皇帝陵博物院', 34.3853, 109.2783, 'spot', '10:00', '参观一号坑、二号坑、三号坑。', '实名预约；以一号坑整体军阵为主，不额外安排丽山园。', { reserve: 'https://www.bmy.com.cn/guide/', scenic: scenic.terracotta, driveVia: true }),
          point('d10-s3', '华清宫', 34.3668, 109.2109, 'spot', '14:00', '下午参观园林和遗址，结束后就地休息。', '不要返回市区，直接衔接夜间演出。', { reserve: 'https://www.hqpalaceglobal.com/zh-CN/guide', scenic: scenic.huaqing, driveVia: true }),
          point('d10-s4', '《长恨歌》演出区域', 34.3666, 109.2114, 'spot', '19:15', '提前入场，优先购买第一场。', '官方页面当前常见第一场约20:10；购票页面为最终依据。', { driveVia: true }),
          point('d10-s5', '西安钟楼永宁里亚朵酒店', 34.2497, 108.9439, 'end', '22:30', '演出后包车返回酒店。', '不要安排演出后再去其他景点。', { navigable: false, driveVia: true })
        ],
        reminders: [
          { title: '第一场优先', copy: '《长恨歌》按8月10日第一场购买，确认票面时间是否为20:00或20:10。' },
          { title: '同行人员节奏', copy: '兵马俑参观结束后安排车上休息；晚餐以简餐为主，18:30左右结束用餐。' }
        ],
        alternatives: ['雷雨影响户外：缩短华清宫园林，保留演出', '兵马俑排队过长：优先一号坑和三号坑，放弃二次绕行']
      },
      {
        id: 'd11', label: '8月11日', date: '8月11日 · 周二', dateISO: '2026-08-11', title: '陕西历史博物馆 · 法门寺', subtitle: '上午室内，下午西行', route: '酒店 → 陕西历史博物馆 → 小寨午餐 → 法门寺 → 酒店', drive: '包车约7–9小时，博物馆步行与路上休息并行', routeMode: 'drive', mealRefs: ['d11a', 'd11b', 'd11c'],
        weather: { name: '西安—扶风', lat: 34.38, lng: 108.42, decision: '约23–33℃，可能有分散雷雨；博物馆先行，法门寺减少暴晒时段。' },
        routeStops: [
          point('d11-s1', '西安钟楼永宁里亚朵酒店', 34.2497, 108.9439, 'start', '08:30', '早餐后出发。', '把身份证件和预约信息放在随身包中。', { navigable: false, driveVia: true }),
          point('d11-s2', '陕西历史博物馆', 34.2258, 108.9471, 'spot', '09:00', '参观陕西古代文明基本陈列，视预约情况加看特展。', '四人实名预约；控制在2–2.5小时。', { reserve: 'https://www.sxhm.com/guide/visit.html', driveVia: true }),
          point('d11-s3', '法门寺', 34.4382, 107.9027, 'spot', '14:30', '参观地宫文物、舍利塔和核心展陈。', '下午以室内展陈为主，户外部分按体力取舍。', { scenic: scenic.famen, driveVia: true }),
          point('d11-s4', '西安钟楼永宁里亚朵酒店', 34.2497, 108.9439, 'end', '19:30', '返回酒店附近晚餐。', '疲劳时不再安排夜游。', { navigable: false, driveVia: true })
        ],
        reminders: [
          { title: '博物馆必须预约', copy: '预约8月11日9:00左右时段；同行未成年人按实名信息办理预约。' },
          { title: '下午不追赶', copy: '从法门寺返回后只安排就近晚餐；不为加塞其他陵墓而压缩休息。' }
        ],
        alternatives: ['雷雨或高温：法门寺只看室内核心展陈', '博物馆预约失败：上午改西安博物院＋小雁塔，下午仍去法门寺']
      },
      {
        id: 'd12', label: '8月12日', date: '8月12日 · 周三', dateISO: '2026-08-12', title: '乾陵 · 返回西安或衔接返程', subtitle: '只去乾陵，保留返程缓冲', route: '酒店 → 乾陵 → 乾县午餐 → 酒店 / 返程', drive: '包车约7–9小时，按返程车次提前结束', routeMode: 'drive', mealRefs: ['d12a', 'd12b', 'd12c'],
        weather: { name: '乾县', lat: 34.58, lng: 108.23, decision: '约23–31℃，多云；上午看户外神道，准备帽子和饮水。' },
        routeStops: [
          point('d12-s1', '西安钟楼永宁里亚朵酒店', 34.2497, 108.9439, 'start', '08:30', '早餐后包车出发。', '若当天返程，行李提前寄存或放入车辆。', { navigable: false, driveVia: true }),
          point('d12-s2', '乾陵景区', 34.5806, 108.2280, 'spot', '10:00', '看神道、无字碑和乾陵博物馆；视开放情况参观永泰公主墓。', '乾陵是当天唯一远郊景点，避免再加昭陵。', { reserve: 'https://www.shanxiqianling.com/', scenic: scenic.qianling, driveVia: true }),
          point('d12-s3', '乾县午餐片区', 34.5330, 108.2390, 'stop', '12:30', '午餐和短暂休息。', '尝试乾县锅盔、豆腐脑或简单面食。', { driveVia: true }),
          point('d12-s4', '西安钟楼永宁里亚朵酒店', 34.2497, 108.9439, 'end', '16:30', '返回酒店取行李或结束西安行程。', '若返程车次较早，按车次倒推并至少预留3小时交通缓冲。', { navigable: false, driveVia: true })
        ],
        reminders: [
          { title: '不再安排昭陵', copy: '12号只保留乾陵，确保行程有余量。' },
          { title: '返程时间闸门', copy: '若返程在18:00前，乾陵停留压缩为神道、无字碑和核心展陈。' }
        ],
        alternatives: ['返程较早：乾陵15:00前离开', '高温或雷雨：优先乾陵博物馆，缩短神道步行']
      }
    ],
    checklistAdditions: [
      { title: '本次西安行程', items: [
        { id: 'driver-confirm', text: '包车司机、车型、每日集合时间和返程安排已再次确认' },
        { id: 'departure-time', text: '12号返程车次或航班时间已补入行程' },
        { id: 'room-config', text: '两间双床房或适合四人的房型已确认' },
        { id: 'meeting-points', text: '兵马俑、法门寺和乾陵分别约定集合点' }
      ]}
    ],
    packingGuide: [
      { title: '8月西安：轻薄分层', note: '白天高温湿热，室内空调和雷雨时需要一层可收纳外搭。', items: [
        { name: '速干短袖', quantity: '每人2–3件', note: '城市夜游和室外景区主力衣物。' },
        { name: '轻薄长裤或防晒裤', quantity: '每人1–2条', note: '陵墓、景区步行和防晒使用。' },
        { name: '薄外搭', quantity: '每人1件', note: '博物馆、车内空调和晚间降温时使用。' },
        { name: '运动鞋', quantity: '每人1双', note: '兵马俑、法门寺、乾陵均有较多步行。' },
        { name: '防晒与雨具', quantity: '每人帽子；家庭备2把伞', note: '天气预报有雷雨可能，雨具不要放在行李箱底部。' }
      ]}
    ],
    shoppingList: [
      { title: '出发前统一准备', note: '包车已确定，采购重点为高温、雷雨和同行人员的随身补给。', items: [
        { id: 's-water', name: '矿泉水', quantity: '每天车上1箱左右，按实际人数调整', priority: '必备', note: '乾陵和法门寺户外停留时随身带水。' },
        { id: 's-snacks', name: '低油低糖零食', quantity: '每人少量', priority: '建议', note: '用于长途车程，不替代正餐。' },
        { id: 's-wipes', name: '湿巾、纸巾、垃圾袋', quantity: '家庭装1套', priority: '必备', note: '车上和景区使用。' },
        { id: 's-power', name: '充电宝和备用线', quantity: '至少2套', priority: '必备', note: '预约码、地图和联系司机都依赖手机。' },
        { id: 's-first-aid', name: '基础外伤用品', quantity: '1套', priority: '建议', note: '创可贴、消毒用品等；个人药品各自携带。' }
      ]}
    ],
    reservations: [
      { status: '已确定，待复核', title: '酒店：西安钟楼永宁里亚朵酒店', copy: '8月9日—12日连续入住；请在订单中确认房型、入住人数、早餐、停车、取消规则和未成年人入住政策。酒店靠近永宁门地铁站和古城墙南门。', url: 'https://hotels.ctrip.com/hotels/71928386.html' },
      { status: '必须预约', title: '陕西历史博物馆：8月11日上午', copy: '实名预约9:00左右时段；官方预约渠道为陕西历史博物馆相关票务系统/微信公众号。', url: 'https://www.sxhm.com/guide/visit.html' },
      { status: '必须预约', title: '兵马俑：8月10日上午', copy: '预约10:00左右入馆；四人按实名信息预约，保留订单和身份证件。', url: 'https://www.bmy.com.cn/guide/' },
      { status: '必须购票', title: '《长恨歌》：8月10日第一场', copy: '优先购买20:00—20:10左右第一场，最终时间以官方购票页面为准；核对退改规则。', url: 'https://www.hqpalaceglobal.com/zh-CN/guide' },
      { status: '建议确认', title: '包车：10号、11号、12号', copy: '复核车型、司机电话、每日集合点、等待时长、停车费和12号返程衔接。', url: 'https://uri.amap.com/' },
      { status: '出发前72小时', title: '法门寺、乾陵开放和交通', copy: '确认当天开放、停车、景区接驳和雷雨天气影响；12号只保留乾陵。', url: 'https://www.shanxiqianling.com/' }
    ],
    budget: {
      scope: '4人团队',
      rows: [
        { name: '住宿', amount: '按实际订单', basis: '以最终房型、入住政策、取消规则和酒店订单为准。' },
        { name: '包车', amount: '按已确认订单', basis: '10—12号用车，以已确认订单、车型、等待和过路停车费用为准。' },
        { name: '餐饮', amount: '按现场菜单', basis: '包含一次正式接待晚餐和各景区就近用餐安排。' },
        { name: '门票与演出', amount: '按实际预约', basis: '儿童年龄、身高、演出座位和特展会影响价格。' },
        { name: '机动费用', amount: '按实际发生', basis: '饮水、雨具、临时打车、景区小交通和返程调整。' }
      ],
      total: '全程费用以酒店、包车、门票、餐饮及返程订单为准',
      totalNote: '本页不展示具体价格，仅保留费用构成和核对依据。',
      note: '请以实际订单、现场菜单和景区当日政策核算。'
    },
    sourceIds: ['hotelAtour', 'restaurantXian', 'museum', 'terracotta', 'huaqing', 'qianling', 'tongshengxiang', 'weather']
  };

  window.TRIP_SHARED = Object.freeze({
    researchDate: RESEARCH_DATE,
    itineraryUpdatedAt: UPDATED_AT,
    meals: MEALS,
    scenicNotes: {},
    checklist: COMMON_CHECKLIST,
    sources: SOURCES,
    commonSourceIds: ['amapDriving']
  });
  window.TRIP_PLANS = Object.freeze([plan]);
}());
