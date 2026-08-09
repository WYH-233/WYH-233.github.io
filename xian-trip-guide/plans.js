(function () {
  'use strict';

  const RESEARCH_DATE = '2026-08-09';
  const UPDATED_AT = '2026-08-09';
  const point = (id, name, lat, lng, kind, time, desc, detail = '', extra = {}) => ({ id, name, lat, lng, kind, time, desc, detail, ...extra });
  const meal = (id, name, mealType, area, lat, lng, price, dishes, verdict, caveat, tags, xhsKeyword) => ({
    id, name, city: '西安', mealType, area, lat, lng, price, dishes, verdict, caveat, tags,
    xhsKeyword, researchedAt: RESEARCH_DATE, confidence: 'medium'
  });

  const MEALS = {
    d10a: meal('d10a', '西安饭庄·非遗陕菜（临潼店）', '午餐', '临潼城区', 34.3725, 109.2144, '以现场菜单为准', '葫芦鸡、陕西家常菜、面食、凉菜', '兵马俑和丽山园后就近用餐，接待规格稳妥，便于衔接华清宫。', '请包车司机当天确认营业状态、停车和用餐时长。', ['老字号', '正式用餐', '临潼'], '西安饭庄 临潼店'),
    d10b: meal('d10b', '秦人吃大秦礼宴（秦餐厅）', '午餐备选', '临潼凤凰大道', 34.3830, 109.2130, '以现场菜单及预约政策为准', '秦文化主题宴席、陕西地方菜', '如需更正式的团队用餐，可作为西安饭庄的备选。', '需提前确认预约和用餐时长；当天时间紧张时优先选择上菜更快的餐厅。', ['主题宴', '接待备选', '需预约确认'], '临潼 秦人吃大秦礼宴 秦餐厅'),
    d10c: meal('d10c', '华清宫附近简餐', '演出前晚餐', '华清宫 / 华清路', 34.3669, 109.2112, '以现场菜单为准', '臊子面、牛肉面、炒菜、凉菜', '如午餐较晚，演出前可安排简餐，以保障第一场演出入场。', '18:30前后结束用餐；不安排大桌宴席。', ['演出前', '简餐', '不绕路'], '华清宫 长恨歌 演出前 晚餐'),

    d11a: meal('d11a', '法门寺景区游客餐厅（现场候选）', '午餐', '法门寺景区', 34.4382, 107.9027, '以现场菜单为准', '面食、简餐、饮品', '上午抵达法门寺后就近解决午餐，减少路线绕行。', '先确认营业和卫生情况；如排队较长，准备车上简餐。', ['补给', '不绕路', '现场确认'], '法门寺 景区 餐饮 实况'),
    d11b: meal('d11b', '乾县地方餐馆', '晚餐', '乾陵 / 乾县城区', 34.5330, 108.2390, '以现场菜单为准', '乾县锅盔、豆腐脑、面食、家常陕菜', '法门寺后前往乾陵，晚餐可根据实际参观结束时间在乾县就近安排。', '如当天增加茂陵，取消固定晚餐时间，以返回西安后就近用餐为准。', ['乾县', '地方小吃', '顺路'], '乾陵 乾县 晚餐 锅盔 豆腐脑'),
    d11c: meal('d11c', '酒店附近老字号陕西菜', '晚餐备选', '钟楼商圈', 34.2600, 108.9430, '以现场菜单为准', '陕西家常菜、面食、凉菜', '若行程延后，返回酒店后就近用餐，避免继续长距离移动。', '优先选择上菜较快的面食或简餐。', ['回程后', '不折返', '低压力'], '西安 钟楼 陕西菜 晚餐'),

    d12a: meal('d12a', '小雁塔陕菜餐厅', '午餐', '西安博物院 / 小雁塔', 34.2476, 108.9474, '以现场菜单为准', '葫芦鸡、油泼面、陕西凉菜、关中家常菜', '西安博物院参观后就近用餐，适合作为行程收尾。', '根据参观结束时间现场取号；不为用餐安排长距离绕行。', ['博物院附近', '陕西菜', '收尾用餐'], '西安博物院 小雁塔 陕菜 午餐'),
    d12b: meal('d12b', '西安饭庄（钟楼店）', '收尾晚餐备选', '钟楼 / 南大街', 34.2587, 108.9436, '以现场菜单为准', '葫芦鸡、带把肘子、金线油塔、陕西面食', '如行程结束后仍在西安用餐，可作为正式收尾餐厅。', '若衔接返程，不建议为晚餐返回钟楼。', ['正式收尾', '陕西菜', '可预约'], '西安饭庄 钟楼店'),
    d12c: meal('d12c', '酒店附近面食店', '收尾晚餐备选', '钟楼商圈', 34.2602, 108.9428, '以现场菜单为准', '臊子面、油泼面、肉夹馍、凉皮', '如需要返回酒店取行李，可选择上菜较快的简餐。', '以当天高德营业状态为准。', ['返程前', '快速', '低风险'], '西安 钟楼 面食 晚餐')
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
      { id: 'hotel-booking', text: '全季酒店订单、房型、入住和停车政策已确认' },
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
    hotelJi: { title: '全季酒店（西安钟楼省政府店）公开信息', note: '酒店名称和具体房型、入住人数、早餐、停车政策以订单为准。', url: 'https://www.amap.com/' },
    restaurantXian: { title: '西安饭庄·非遗陕菜（钟楼店）公开信息', note: '位于钟楼饭店内，提供陕菜和不同规格包间，正式接待前需电话确认。', url: 'https://touch.go.qunar.com/poi/9597634' },
    museum: { title: '陕西历史博物馆参观指南', note: '夏季开放时间、预约要求和官方预约渠道。', url: 'https://wwj.shaanxi.gov.cn/bsfw/cjwt/202108/t20210809_2186124.html' },
    terracotta: { title: '秦始皇帝陵博物院官方导览', note: '实名预约、开放和景区服务信息。', url: 'https://www.bmy.com.cn/guide/' },
    huaqing: { title: '华清宫官方攻略', note: '景区交通和《长恨歌》场次以官方页面和购票页面为准。', url: 'https://www.hqpalaceglobal.com/zh-CN/guide' },
    qianling: { title: '乾陵博物馆公开信息', note: '开放时间和景区基础信息，临行前仍需复核。', url: 'https://govt.chinadaily.com.cn/s/202502/13/WS67adb2c7498eec7e1f72f3ae/qianling-museum.html' },
    tongshengxiang: { title: '同盛祥钟楼店公开餐厅信息', note: '老字号泡馍和钟楼商圈位置参考。', url: 'https://touch.go.qunar.com/poi/3383042' },
    weather: { title: '2026年8月10—12日西安天气计划', note: '8月高温、湿度和雷雨可能影响户外停留；网页天气页可继续刷新。', url: 'https://open-meteo.com/' }
  };

  const plan = {
    id: 'xian-2026-08-family',
    meta: {
      days: 3,
      party: '4人家庭',
      distance: '临潼＋扶风＋乾县＋西安市区',
      intensity: '中等偏紧；10号演出日和11号远郊日需按时出发',
      budget: '费用以实际订单、菜单及现场政策为准',
      summary: '四人家庭的西安三日攻略：10号临潼景点与《长恨歌》、11号法门寺与乾陵（茂陵视情况）、12号西安博物院。包车已确定。',
      updatedAt: UPDATED_AT
    },
    overview: {
      title: '西安 8月10日—12日家庭攻略',
      lede: '全程入住全季酒店（西安钟楼省政府店）；10号临潼与《长恨歌》，11号法门寺＋乾陵并视情况安排茂陵，12号西安博物院收尾。',
      sections: [
        { label: 'ROUTE', title: '按预约和演出时间组织路线', copy: '10号7:30从酒店出发，依次安排兵马俑、丽山园、华清宫，固定观看20:10《长恨歌》第一场；11号安排法门寺和乾陵，茂陵视情况取舍。' },
        { label: 'PACE', title: '设置明确的可取消环节', copy: '10号丽山园可根据排队和体力压缩，11号茂陵为可选加点，12号只安排西安博物院，避免为完成景点而赶路。' },
        { label: 'STAY', title: '酒店安排已更新', copy: '全程入住全季酒店（西安钟楼省政府店）。请在订单中确认房型、入住人数、早餐、停车、退房和行李寄存政策。' },
        { label: 'MAP', title: '高德可选，备用地图始终可用', copy: '将高德 Key 写入本地 config.local.js 后，网页会显示高德底图和驾车路线；未配置时自动切换备用底图。' }
      ],
      notice: { title: '最后一个变量：12号后续交通', copy: '12号西安博物院参观后结束本次安排；如需送站、送机或返回酒店取行李，请根据具体车次提前倒推。' },
      compression: [
        { label: '11号时间不足', copy: '取消茂陵，乾陵完成核心参观后直接返回酒店。' },
        { label: '10号临潼排队', copy: '优先保留兵马俑和《长恨歌》，丽山园或华清宫园林缩短。' },
        { label: '12号后续交通较早', copy: '西安博物院只看核心展厅，参观结束后直接衔接送站或送机。' }
      ]
    },
    overviewMarkers: [
      { name: '西安北站', lat: 34.3762, lng: 108.9468 },
      { name: '全季酒店（西安钟楼省政府店）', lat: 34.2595, lng: 108.9462 },
      { name: '秦始皇帝陵博物院', lat: 34.3853, lng: 109.2783 },
      { name: '华清宫', lat: 34.3668, lng: 109.2109 },
      { name: '法门寺', lat: 34.4382, lng: 107.9027 },
      { name: '乾陵', lat: 34.5806, lng: 108.2280 }
    ],
    days: [
      {
        id: 'd10', label: '8月10日', date: '8月10日 · 周一', dateISO: '2026-08-10', title: '兵马俑 · 丽山园 · 华清宫 · 《长恨歌》', subtitle: '临潼预约密集日，固定观看第一场演出', route: '全季酒店 → 兵马俑 → 丽山园 → 华清宫 → 《长恨歌》第一场 → 全季酒店', drive: '包车约13–15小时，含景区步行、用餐、等候与返程', routeMode: 'drive', mealRefs: ['d10a', 'd10b', 'd10c'],
        weather: { name: '临潼', lat: 34.37, lng: 109.21, decision: '约22–33℃，可能有雷雨；户外景点注意遮阳补水，演出前准备轻便雨具。' },
        routeStops: [
          point('d10-s1', '全季酒店（西安钟楼省政府店）', 34.2595, 108.9462, 'start', '07:30', '从酒店准时出发。', '提前将饮水、防晒用品、雨具和预约凭证放入车内；早餐建议在酒店解决。', { navigable: false, driveVia: true }),
          point('d10-s2', '秦始皇帝陵博物院（兵马俑）', 34.3853, 109.2783, 'spot', '09:00', '参观一号坑、二号坑、三号坑。', '实名预约；优先一号坑整体军阵，预留景区接驳和步行时间。', { reserve: 'https://www.bmy.com.cn/guide/', scenic: scenic.terracotta, driveVia: true }),
          point('d10-s3', '秦始皇帝陵博物院·丽山园', 34.3864, 109.2579, 'spot', '12:00', '前往丽山园参观秦始皇陵园区。', '根据兵马俑景区接驳和现场排队情况安排，控制停留时间，为午餐和华清宫留出余量。', { reserve: 'https://www.bmy.com.cn/guide/', driveVia: true }),
          point('d10-s4', '华清宫', 34.3668, 109.2109, 'spot', '15:00', '参观华清宫园林、遗址和骊山脚下景观。', '下午不返回市区，直接在临潼休整并衔接演出。', { reserve: 'https://www.hqpalaceglobal.com/zh-CN/guide', scenic: scenic.huaqing, driveVia: true }),
          point('d10-s5', '《长恨歌》第一场演出区域', 34.3666, 109.2114, 'spot', '19:15', '提前检票入场，观看20:10第一场。', '以官方票面为准；建议至少提前45–60分钟抵达，晚餐安排为演出前简餐。', { driveVia: true }),
          point('d10-s6', '全季酒店（西安钟楼省政府店）', 34.2595, 108.9462, 'end', '22:45', '演出结束后包车返回酒店。', '结束后直接回酒店，不再增加夜游或其他用餐安排。', { navigable: false, driveVia: true })
        ],
        reminders: [
          { title: '出发时间固定', copy: '7:30从全季酒店出发；兵马俑、丽山园和华清宫均需按预约与现场接驳情况动态留出缓冲。' },
          { title: '长恨歌固定', copy: '8月10日观看第一场20:10演出，购票后再次核对票面时间、入场口和座位区域。' }
        ],
        alternatives: ['兵马俑或丽山园排队过长：缩短丽山园停留，确保华清宫和第一场演出不受影响', '雷雨影响户外：缩短华清宫园林，保留室内展陈和《长恨歌》', '同行人员疲劳：优先保留兵马俑与《长恨歌》，丽山园作为可压缩环节']
      },
      {
        id: 'd11', label: '8月11日', date: '8月11日 · 周二', dateISO: '2026-08-11', title: '法门寺 · 乾陵 · 茂陵（视情况）', subtitle: '西线远郊日，茂陵作为可选加点', route: '全季酒店 → 法门寺 → 乾陵 → 茂陵（视情况） → 全季酒店', drive: '包车约11–13小时；茂陵仅在时间、天气和体力允许时安排', routeMode: 'drive', mealRefs: ['d11a', 'd11b', 'd11c'],
        weather: { name: '扶风—乾县', lat: 34.50, lng: 108.05, decision: '约23–33℃，可能有雷雨；法门寺和乾陵均有户外步行，茂陵作为最后的可选环节。' },
        routeStops: [
          point('d11-s1', '全季酒店（西安钟楼省政府店）', 34.2595, 108.9462, 'start', '09:00', '从酒店出发。', '早餐后携带身份证件、饮水、防晒用品和轻便雨具。', { navigable: false, driveVia: true }),
          point('d11-s2', '法门寺', 34.4382, 107.9027, 'spot', '11:00', '参观法门寺地宫文物、舍利塔和核心展陈。', '以室内展陈为主，户外步行按天气和体力取舍。', { scenic: scenic.famen, driveVia: true }),
          point('d11-s3', '乾陵', 34.5806, 108.2280, 'spot', '15:00', '参观神道、无字碑和乾陵博物馆。', '乾陵为当天固定景点；若抵达较晚，优先神道、无字碑和核心展陈。', { reserve: 'https://www.shanxiqianling.com/', scenic: scenic.qianling, driveVia: true }),
          point('d11-s4', '茂陵（视时间和体力安排）', 34.3400, 108.6600, 'stop', '17:30', '如天气、开放情况和返程时间均合适，再决定是否加看茂陵。', '这是当天第一个可取消环节；不因茂陵压缩返程、晚餐或休息。', { navigable: false, driveVia: false }),
          point('d11-s5', '全季酒店（西安钟楼省政府店）', 34.2595, 108.9462, 'end', '20:30', '返回酒店。', '如增加茂陵，预计返程更晚；晚餐优先选择酒店附近上菜较快的陕西菜或面食。', { navigable: false, driveVia: true })
        ],
        reminders: [
          { title: '顺序固定', copy: '上午先去法门寺，之后前往乾陵；茂陵只在当天时间、天气和体力均允许时安排。' },
          { title: '远郊日取舍', copy: '法门寺和乾陵为固定景点，茂陵为可选加点；不以赶景点为目的压缩休息。' }
        ],
        alternatives: ['高温、雷雨或法门寺耗时较长：取消茂陵，乾陵结束后直接返回酒店', '乾陵抵达较晚：优先神道、无字碑和核心展陈，减少其他墓葬停留', '同行人员疲劳：法门寺和乾陵各保留核心区域，晚餐改为酒店附近简餐']
      },
      {
        id: 'd12', label: '8月12日', date: '8月12日 · 周三', dateISO: '2026-08-12', title: '西安博物院 · 行程结束', subtitle: '市区收尾日，上午出发不赶早', route: '全季酒店 → 西安博物院 → 行程结束', drive: '包车约半天；参观结束后按后续安排结束', routeMode: 'drive', mealRefs: ['d12a', 'd12b', 'd12c'],
        weather: { name: '西安', lat: 34.26, lng: 108.95, decision: '约24–33℃，可能有雷雨；博物院以室内参观为主，仍建议随身携带雨具。' },
        routeStops: [
          point('d12-s1', '全季酒店（西安钟楼省政府店）', 34.2595, 108.9462, 'start', '09:30', '从酒店出发。', '早餐后携带随身物品；如需退房或寄存行李，提前与酒店确认。', { navigable: false, driveVia: true }),
          point('d12-s2', '西安博物院', 34.2476, 108.9474, 'spot', '10:00', '参观西安博物院及小雁塔片区。', '以馆内展陈为主，预留约2–3小时；开放和预约要求以当天官方信息为准。', { driveVia: true }),
          point('d12-s3', '西安博物院 / 小雁塔片区', 34.2476, 108.9474, 'end', '13:00', '午餐后结束本次安排。', '如需送站、送机或返回酒店取行李，另行按后续交通时间确认。', { navigable: false, driveVia: false })
        ],
        reminders: [
          { title: '出发时间固定', copy: '12号上午9:30从全季酒店出发，西安博物院作为最后一站。' },
          { title: '行程结束', copy: '参观和午餐完成后结束本次攻略安排，不再追加远郊景点。' }
        ],
        alternatives: ['博物院预约或开放受限：以小雁塔外观和周边短步行为替代', '返程安排较早：缩短参观至核心展厅，并提前安排送站或送机', '雷雨或高温：优先室内展陈，取消户外长距离步行']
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
      { status: '已确定，待复核', title: '酒店：全季酒店（西安钟楼省政府店）', copy: '8月10日—12日连续入住；请在订单中确认房型、入住人数、早餐、停车、退房、行李寄存和未成年人入住政策。', url: 'https://www.amap.com/' },
      { status: '必须预约', title: '兵马俑与丽山园：8月10日上午', copy: '四人按实名信息预约；确认兵马俑景区与丽山园接驳、开放和入园安排，保留订单和身份证件。', url: 'https://www.bmy.com.cn/guide/' },
      { status: '必须购票', title: '《长恨歌》：8月10日第一场20:10', copy: '优先购买8月10日第一场，票面时间以官方购票页面为准；建议至少提前45—60分钟到达入场区域。', url: 'https://www.hqpalaceglobal.com/zh-CN/guide' },
      { status: '建议确认', title: '包车：10号、11号、12号', copy: '复核车型、司机电话、每日集合点、等待时长、停车费和12号返程衔接。', url: 'https://uri.amap.com/' },
      { status: '出发前72小时', title: '法门寺、乾陵、茂陵开放和交通', copy: '确认11号开放、停车、景区接驳和雷雨天气影响；茂陵仅在时间和体力允许时安排。', url: 'https://www.shanxiqianling.com/' },
      { status: '建议确认', title: '西安博物院：8月12日上午', copy: '确认开放、预约要求和小雁塔片区参观安排；如需送站或送机，按后续交通倒推离馆时间。', url: 'https://www.xamuseum.org/' }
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
    sourceIds: ['hotelJi', 'restaurantXian', 'museum', 'terracotta', 'huaqing', 'qianling', 'tongshengxiang', 'weather']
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
