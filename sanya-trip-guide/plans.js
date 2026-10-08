(function () {
  'use strict';

  const meals = {
    d1a:{id:'d1a',name:'三亚湾海南粉 / 抱罗粉小店（当日搜索）',city:'三亚',mealType:'抵达后简餐',area:'三亚湾—市区西侧',lat:18.292,lng:109.405,price:'以菜单为准',dishes:'抱罗粉、港门粉、海南粉；可加海南小吃',verdict:'飞机落地后先吃一顿轻便海南粉，不把第一晚做成赶路。',caveat:'这是片区检索入口，不是指定门店；以高德当日营业状态和距离筛选。',tags:['海南粉','抵达日','片区候选'],locationPrecision:'area',xhsKeyword:'三亚湾 抱罗粉 实拍',researchedAt:'2026-10-08',confidence:'medium'},
    d1b:{id:'d1b',name:'三亚湾椰子鸡门店（近住处搜索）',city:'三亚',mealType:'晚餐',area:'三亚湾',lat:18.286,lng:109.386,price:'以菜单为准',dishes:'椰子鸡、椰子饭、时蔬',verdict:'第一晚吃清甜椰子鸡，口味接受度高，也适合三人分食。',caveat:'请在高德选择住宿附近且营业中的门店；不为网红店绕行。',tags:['椰子鸡','海南特色','三人分食'],locationPrecision:'area',xhsKeyword:'三亚湾 椰子鸡 实拍',researchedAt:'2026-10-08',confidence:'medium'},
    d1c:{id:'d1c',name:'三亚湾海南菜 / 海鲜餐馆（现场择店）',city:'三亚',mealType:'晚餐备选',area:'三亚湾沿线',lat:18.283,lng:109.392,price:'以菜单为准',dishes:'清蒸鱼、海南家常菜、椰子饭',verdict:'不想吃火锅时的正餐备选；优先选择明码标价、可看菜单的店。',caveat:'点海鲜前先确认单价、加工费、计量单位和总价。',tags:['海南菜','海鲜','明码标价'],locationPrecision:'area',xhsKeyword:'三亚湾 海南菜 海鲜 实拍',researchedAt:'2026-10-08',confidence:'medium'},
    d1d:{id:'d1d',name:'清补凉 / 椰子冻甜品（沿线搜索）',city:'三亚',mealType:'夜间甜品',area:'三亚湾—市区西侧',lat:18.291,lng:109.398,price:'以菜单为准',dishes:'椰奶清补凉、椰子冻、水果炒冰',verdict:'饭后顺路尝一份海南甜品；到店较晚就跳过。',caveat:'冷饮按个人肠胃情况选择。',tags:['清补凉','椰子冻','轻量'],locationPrecision:'area',xhsKeyword:'三亚 清补凉 椰子冻 实拍',researchedAt:'2026-10-08',confidence:'medium'},

    d2a:{id:'d2a',name:'南山景区素斋 / 游客餐饮（园内）',city:'三亚',mealType:'午餐',area:'南山文化旅游区',lat:18.302,lng:109.208,price:'以景区菜单为准',dishes:'南山素斋、素面、简餐',verdict:'上午游南山后就地午餐，避免中午再开车进市区。',caveat:'开放餐厅和套餐以当天园区为准；不赶饭点，先看排队。',tags:['南山素斋','景区内','少折返'],locationPrecision:'area',xhsKeyword:'三亚南山 素斋 海上观音 实拍',researchedAt:'2026-10-08',confidence:'medium'},
    d2b:{id:'d2b',name:'天涯海角周边海南简餐（现场搜索）',city:'三亚',mealType:'下午加餐 / 备选午餐',area:'天涯镇—天涯海角',lat:18.297,lng:109.164,price:'以菜单为准',dishes:'海南粉、海鲜粥、海南小炒',verdict:'南山离园较晚时，在天涯片区补一餐再进景区看海。',caveat:'先核对营业状态；选择正规店铺，不在海边无资质摊点购买生食。',tags:['顺路','简餐','现场确认'],locationPrecision:'area',xhsKeyword:'天涯海角 周边 海南菜 实拍',researchedAt:'2026-10-08',confidence:'medium'},
    d2c:{id:'d2c',name:'新民街海鲜加工街（市区晚餐备选）',city:'三亚',mealType:'晚餐',area:'第一市场—新民街',lat:18.247,lng:109.511,price:'按海鲜时价和加工费现场核价',dishes:'和乐蟹、芒果螺、皮皮虾、椰子饭',verdict:'若回到市区仍有精力，可体验海鲜街；三人按份量点菜即可。',caveat:'购买前确认重量、单价、加工费和总价；若疲劳就回三亚湾就近吃。',tags:['海鲜街','海南特色','核价'],locationPrecision:'area',xhsKeyword:'三亚新民街 海鲜 实拍',researchedAt:'2026-10-08',confidence:'strong',researchUrl:'https://www.visitsanya.com/zh/17389.html?language=chinese_traditional',researchLabel:'三亚旅游局街巷食记'},
    d2d:{id:'d2d',name:'三亚湾椰子鸡 / 海南菜（回住处附近）',city:'三亚',mealType:'低强度晚餐备选',area:'三亚湾',lat:18.285,lng:109.389,price:'以菜单为准',dishes:'椰子鸡、文昌鸡、海南家常菜',verdict:'若南山和天涯海角走累了，回住处附近解决晚餐。',caveat:'晚餐高峰优先选可线上取号的店；排队过久就换简餐。',tags:['不折返','海南菜','低压力'],locationPrecision:'area',xhsKeyword:'三亚湾 海南菜 椰子鸡 实拍',researchedAt:'2026-10-08',confidence:'medium'},

    d3a:{id:'d3a',name:'亚龙湾住宿区早餐（按订单确认）',city:'三亚',mealType:'早餐',area:'亚龙湾',lat:18.232,lng:109.646,price:'若含早以订单为准',dishes:'酒店早餐；不含早可选粉面和粥品',verdict:'森林公园开园后尽量早点入园，早餐不建议安排远处打卡店。',caveat:'确认三人早餐是否都包含；不含早时先查附近开门店。',tags:['早餐','不绕路','订单核对'],locationPrecision:'area',xhsKeyword:'亚龙湾 早餐 实拍',researchedAt:'2026-10-08',confidence:'medium'},
    d3b:{id:'d3b',name:'亚龙湾森林公园园区餐饮（午餐）',city:'三亚',mealType:'午餐',area:'亚龙湾热带天堂森林公园',lat:18.231,lng:109.640,price:'以景区菜单为准',dishes:'简餐、粉面、饮料',verdict:'雨林游览时园内或山下就餐，节省往返车程。',caveat:'景区价格和营业以当日为准；带水、轻装游览。',tags:['园内补给','少折返','雨林日'],locationPrecision:'area',xhsKeyword:'亚龙湾森林公园 景区餐饮 实拍',researchedAt:'2026-10-08',confidence:'medium'},
    d3c:{id:'d3c',name:'博后村海南菜 / 椰子鸡（沿线搜索）',city:'三亚',mealType:'晚餐',area:'亚龙湾博后村片区',lat:18.244,lng:109.674,price:'以菜单为准',dishes:'椰子鸡、海南小炒、椰子饭',verdict:'入住亚龙湾后想吃本地风味，可搜索博后村营业中的海南菜店。',caveat:'由酒店往返请用正规网约车或自驾；回程不饮酒。',tags:['海南菜','本地风味','亚龙湾附近'],locationPrecision:'area',xhsKeyword:'三亚博后村 海南菜 椰子鸡 实拍',researchedAt:'2026-10-08',confidence:'medium'},
    d3d:{id:'d3d',name:'亚龙湾度假区餐厅（轻松晚餐）',city:'三亚',mealType:'晚餐备选',area:'亚龙湾',lat:18.230,lng:109.652,price:'以菜单为准',dishes:'海南菜、海鲜、粤菜或简餐',verdict:'如果雨林走累了，在度假区就近用餐，省去夜间转场。',caveat:'酒店餐厅价格通常高于市区，先看菜单和服务费说明。',tags:['就近','恢复体力','菜单先看'],locationPrecision:'area',xhsKeyword:'亚龙湾 度假区 晚餐 实拍',researchedAt:'2026-10-08',confidence:'medium'},

    d4a:{id:'d4a',name:'蜈支洲岛园区餐饮（午餐兜底）',city:'三亚',mealType:'午餐',area:'蜈支洲岛',lat:18.311,lng:109.760,price:'以岛上菜单为准',dishes:'简餐、粉面、饮料',verdict:'全天海岛游把午餐安排在岛上，不为用餐额外坐船。',caveat:'岛上选择和营业受运营影响；带少量饮水，水上项目按需单独消费。',tags:['岛上补给','一日游','不折返'],locationPrecision:'area',xhsKeyword:'蜈支洲岛 岛上餐饮 实拍',researchedAt:'2026-10-08',confidence:'medium'},
    d4b:{id:'d4b',name:'亚龙湾度假区海南菜 / 椰子鸡',city:'三亚',mealType:'晚餐',area:'亚龙湾',lat:18.232,lng:109.648,price:'以菜单为准',dishes:'椰子鸡、海南菜、椰子饭',verdict:'离岛后直接回亚龙湾吃晚餐，适合保留双晚豪华住宿方案。',caveat:'回程船和路况有变数，不预订过早的固定时段。',tags:['海南风味','回酒店顺路','弹性'],locationPrecision:'area',xhsKeyword:'亚龙湾 椰子鸡 晚餐 实拍',researchedAt:'2026-10-08',confidence:'medium'},
    d4c:{id:'d4c',name:'博后村海鲜 / 海南小炒（晚餐备选）',city:'三亚',mealType:'晚餐备选',area:'博后村片区',lat:18.244,lng:109.674,price:'以菜单为准',dishes:'海南家常菜、海鲜、时令蔬菜',verdict:'想吃市井风味时选博后村，仍在亚龙湾住宿片区周边。',caveat:'先在高德确认门店营业；海鲜照常核价。',tags:['海鲜','海南菜','附近备选'],locationPrecision:'area',xhsKeyword:'亚龙湾博后村 海鲜 实拍',researchedAt:'2026-10-08',confidence:'medium'},
    d4d:{id:'d4d',name:'清补凉 / 水果甜品（回酒店前）',city:'三亚',mealType:'甜品',area:'亚龙湾住宿区',lat:18.231,lng:109.649,price:'以菜单为准',dishes:'椰奶清补凉、椰子冻、热带水果',verdict:'饭后散步顺手买，海岛项目后注意补水而非只吃冰品。',caveat:'海况不好取消上岛时，把这顿留给度假区轻松日。',tags:['清补凉','轻量','可跳过'],locationPrecision:'area',xhsKeyword:'亚龙湾 清补凉 椰子冻 实拍',researchedAt:'2026-10-08',confidence:'medium'},

    d5a:{id:'d5a',name:'亚龙湾抱罗粉 / 海南粉早餐（早班机备选）',city:'三亚',mealType:'早餐',area:'亚龙湾—机场方向',lat:18.232,lng:109.646,price:'以菜单为准',dishes:'抱罗粉、港门粉、粥品',verdict:'只有航班时间充裕时再在路上吃；赶早班机直接酒店打包或机场用餐。',caveat:'店铺开门时间需前一晚高德确认。',tags:['海南粉','返程日','不耽误航班'],locationPrecision:'area',xhsKeyword:'三亚 抱罗粉 早餐 实拍',researchedAt:'2026-10-08',confidence:'medium'},
    d5b:{id:'d5b',name:'三亚凤凰机场餐饮（候机兜底）',city:'三亚',mealType:'候机餐',area:'凤凰机场',lat:18.302,lng:109.412,price:'以机场菜单为准',dishes:'海南粉、简餐、咖啡和饮品',verdict:'航班日最稳妥的用餐兜底，不为吃饭离开机场。',caveat:'安检前后店铺不同，给值机和安检留足时间。',tags:['机场','返程兜底','不绕路'],locationPrecision:'area',xhsKeyword:'三亚凤凰机场 海南粉 实拍',researchedAt:'2026-10-08',confidence:'medium'},
    d5c:{id:'d5c',name:'三亚湾海鲜 / 海南菜（晚航班午餐）',city:'三亚',mealType:'午餐备选',area:'三亚湾—机场方向',lat:18.286,lng:109.385,price:'以菜单为准',dishes:'海南家常菜、清蒸鱼、椰子饭',verdict:'航班在下午或晚上且已退房时，选择去机场方向顺路的店。',caveat:'就餐结束至机场留出车程及值机缓冲，不压线。',tags:['航班日','顺路','弹性'],locationPrecision:'area',xhsKeyword:'三亚湾 海南菜 实拍',researchedAt:'2026-10-08',confidence:'medium'},
    d5d:{id:'d5d',name:'椰子水 / 水果 / 轻食（随身补给）',city:'三亚',mealType:'轻食备选',area:'机场或酒店周边',lat:18.300,lng:109.410,price:'以现场为准',dishes:'椰子水、热带水果、简餐',verdict:'航班延误或不方便坐下吃饭时的轻量方案。',caveat:'水果和饮料按航空公司及安检要求处理。',tags:['轻食','机动','补水'],locationPrecision:'area',xhsKeyword:'三亚 热带水果 椰子水 实拍',researchedAt:'2026-10-08',confidence:'medium'}
  };

  const scenicNotes = {
    xhsNanshan:{id:'xhsNanshan',title:'小红书检索：南山海上观音 / 十月实景',url:'https://www.xiaohongshu.com/search_result?keyword=%E4%B8%89%E4%BA%9A%E5%8D%97%E5%B1%B1%20%E6%B5%B7%E4%B8%8A%E8%A7%82%E9%9F%B3%20%E5%8D%81%E6%9C%88%20%E5%AE%9E%E6%99%AF',showcase:'关键词搜索入口，不是已核实的单篇笔记；优先看近期晴天观音像、排队和园区步行实拍。',researchedAt:'2026-10-08',searchOnly:true},
    xhsTianya:{id:'xhsTianya',title:'小红书检索：天涯海角 / 日落机位',url:'https://www.xiaohongshu.com/search_result?keyword=%E4%B8%89%E4%BA%9A%20%E5%A4%A9%E6%B6%AF%E6%B5%B7%E8%A7%92%20%E6%97%A5%E8%90%BD%20%E5%AE%9E%E6%99%AF',showcase:'关键词搜索入口，不是已核实的单篇笔记；对照日落光线、海岸步道和热门石刻排队情况。',researchedAt:'2026-10-08',searchOnly:true},
    xhsForest:{id:'xhsForest',title:'小红书检索：亚龙湾森林公园 / 雨林实拍',url:'https://www.xiaohongshu.com/search_result?keyword=%E4%B8%89%E4%BA%9A%20%E4%BA%9A%E9%BE%99%E6%B9%BE%E7%83%AD%E5%B8%A6%E6%A3%AE%E6%9E%97%E5%85%AC%E5%9B%AD%20%E9%9B%A8%E6%9E%97%20%E5%AE%9E%E6%8B%8D',showcase:'关键词搜索入口，不是已核实的单篇笔记；关注雨后栈道湿滑、观景台能见度和游览车排队。',researchedAt:'2026-10-08',searchOnly:true},
    xhsWuzhizhou:{id:'xhsWuzhizhou',title:'小红书检索：蜈支洲岛 / 十月底海况实拍',url:'https://www.xiaohongshu.com/search_result?keyword=%E4%B8%89%E4%BA%9A%20%E8%9C%88%E6%94%AF%E6%B4%B2%E5%B2%9B%20%E5%8D%81%E6%9C%88%20%E6%B5%B7%E5%86%B5%20%E5%AE%9E%E6%8B%8D',showcase:'关键词搜索入口，不是已核实的单篇笔记；看近期海水颜色、风浪、码头排队和项目营业状态。',researchedAt:'2026-10-08',searchOnly:true}
  };

  const sources = {
    nanshan:{title:'南山文化旅游区官方票务须知',note:'成人旺季票价、售票与检票时间；观光车另计。当前官网信息，出发前复核。',url:'https://www.nanshan.com/nanshan/pwxz.html'},
    nanshanHours:{title:'南山文化旅游区开放时间',note:'官方景区简介与购票页显示08:00—17:00，节假日和临时调整以公告为准。',url:'https://www.nanshan.com/nanshan/gpxz.html'},
    tianya:{title:'三亚旅游发展局：天涯海角',note:'10月1日至次年2月底开放时间08:00—18:00；巨石海岸及日落观景介绍。',url:'https://www.visitsanya.com/zh/destination/%E5%A4%A9%E6%B6%AF%E6%B5%B7%E8%A7%92'},
    wuzhizhou:{title:'蜈支洲岛官方票务页面',note:'门船票当前官网显示成人¥136起；上岛08:30—16:00、下岛至19:30，海况和运营会调整。',url:'https://coach.wuzhizhou.com/ticket/'},
    forest:{title:'亚龙湾热带天堂森林公园官方站',note:'10月1日至次年4月30日成人旺季票¥158，含门票与往返游览车；开放时间出发前再核。',url:'https://park.ylwpark.com/'},
    sanyaFood:{title:'三亚旅游发展局：街巷食记',note:'新民街海鲜、椰子饭、清补凉等风味与街区参考；海鲜交易以现场明码标价为准。',url:'https://www.visitsanya.com/zh/17389.html?language=chinese_traditional'},
    sanyaMenu:{title:'三亚2026十大名菜与名点',note:'近期本地榜单包括椰子鸡、糟粕醋、渔家酸鱼汤、清补凉、椰子饭和崖州酸粉等。',url:'https://news.hainan.net/wenti/wentiliebiao/2026/09/01/4806914.shtml'},
    climate:{title:'三亚市自然资源和规划局：气候条件',note:'三亚多年气候资料：5—10月属雨季，10月底仍需防短时强降雨和热带气旋影响。',url:'https://zgj.sanya.gov.cn/zgjsite/gzdt/201206/0369a6a1336d4c1da0d3084675380afe.shtml'},
    amap:{title:'高德地图 JavaScript API 官方准备页',note:'网站支持逐日驾车路线；此本地副本未写入Key或安全代理。若加载失败，会保留备用地图及外部高德导航。',url:'https://lbs.amap.com/api/maps/javascript-api/summary'},
    forecast:{title:'Open-Meteo 天气预报',note:'当前距离出行超过短期可靠预报窗口；网页天气页可在临近时刷新。',url:'https://open-meteo.com/en/docs'},
    xhs:{title:'小红书实景检索（非单篇笔记）',note:'尚未找到能可靠核验的具体单篇笔记。各景点页提供关键词搜索入口，请优先看近期原创、实拍和天气相近的内容。',url:'https://www.xiaohongshu.com/'}
  };

  const checklist = [
    {title:'航班与证件',items:[
      {id:'sanya-flight',text:'三人身份证、往返航班信息和行李额度已核对；把去程落地与返程起飞时刻补入行程。'},
      {id:'sanya-car',text:'若租车自驾，核对驾驶证、租车取还点、保险免赔、押金、三人行李空间和晚到取车规则。'},
      {id:'sanya-hotels',text:'核对四晚日期、三位成人、双床/加床费用、早餐人数、取消截止时间和行李寄存。'},
      {id:'sanya-island-id',text:'景区实名预约所用身份证与本人一致；订单二维码/短信离线保存。'}
    ]},
    {title:'个人随身',items:[
      {id:'sanya-shoes',text:'每人穿一双防滑、透气、已经磨合的步行鞋；雨林和海边都不穿新鞋。'},
      {id:'sanya-swim',text:'泳衣、速干衣、轻便拖鞋；海泳只在景区开放泳区且救生员允许时进行。'},
      {id:'sanya-sun',text:'防晒霜、帽子、墨镜、轻薄长袖；补涂并遮挡肩颈。'},
      {id:'sanya-rain',text:'折叠伞或轻便雨衣；雨林栈道遇雨放慢脚步。'},
      {id:'sanya-health',text:'各自常用药、肠胃药、晕船用品（如平时需要）和个人健康用品。'},
      {id:'sanya-water',text:'可重复使用水瓶；海岛和雨林按天气补水。'}
    ]},
    {title:'三人共享与出行',items:[
      {id:'sanya-power',text:'充电宝、充电线、防水手机袋各自标记；按民航规定携带充电宝。'},
      {id:'sanya-map',text:'提前下载离线地图；三人互存航班、车辆救援和酒店订单信息。'},
      {id:'sanya-sea',text:'前一晚查看蜈支洲岛官方海况、停航公告和返程船时间。'},
      {id:'sanya-share',text:'三人约定集合点、共享实时位置；夜间乘正规网约车并互相确认上车牌照。'},
      {id:'sanya-checkweather',text:'10月21日左右、出发前72小时及前一晚刷新天气、台风/暴雨预警和景区公告。'}
    ]}
  ];

  const plan = {
    id:'sanya-2026-10-three-friends',
    meta:{
      title:'三亚 10月28日—11月1日闺蜜五日游',
      shortTitle:'三亚五日',
      days:5,
      party:'3位女生',
      startEnd:'三亚凤凰机场往返',
      distance:'市区西线 + 亚龙湾 + 蜈支洲岛',
      intensity:'中等；南山与天涯海角同日，海岛日留出海况弹性',
      budget:'规划预算约¥7,500–16,000/三人，不含机票与自选水上项目',
      summary:'三人从西安飞抵三亚，首晚落脚三亚湾；西线安排南山与天涯海角，亚龙湾安排热带雨林与海滩，另留一整天给蜈支洲岛。返程较早时压缩为1晚豪华住宿，晚班机可住满2晚。',
      updatedAt:'2026-10-08',
      status:'计划版 · 航班时刻待补'
    },
    overview:{
      title:'西线看海与人文，东线住海边与上岛',
      lede:'建议租车自驾，按“机场/三亚湾 → 南山 → 天涯海角 → 亚龙湾雨林 → 蜈支洲岛 → 机场”单向组织；不把首尾日塞满景点。',
      sections:[
        {label:'ROUTE',title:'每天一个主区域',copy:'10/28抵达后只安排三亚湾轻松散步；10/29南山海上观音+天涯海角；10/30亚龙湾热带雨林和度假海滩；10/31蜈支洲岛整日；11/1返程。每日选择对应日期，即可查看当天驾车路线和餐食候选。'},
        {label:'STAY',title:'豪华住宿放亚龙湾连住',copy:'基础方案：10/28—29住三亚湾/机场西侧舒适型住宿，10/30—31在亚龙湾连住两晚豪华度假住宿。订房时确认三位成人入住政策、床型/加床费用、早餐人数和取消期限。若11/1是早班机，10/31改住三亚湾，只保留10/30一晚豪华。住宿片区仅用于路线规划，不构成商家推荐。'},
        {label:'SEASON',title:'十月底仍按热带雨季尾声准备',copy:'三亚全年炎热、日照强；当地气候资料显示5—10月为雨季。以短袖、速干衣和防晒为主，再带轻薄雨衣/伞、防滑鞋；可能有短时强降雨或海况变化，蜈支洲岛不以已订项目倒逼出海。'},
        {label:'FOOD',title:'每天吃一项海南代表风味',copy:'重点尝椰子鸡、海南粉/抱罗粉、南山素斋、海鲜、椰子饭和清补凉。海鲜先确认单价、重量和加工费；景区餐饮只做就地补给，疲劳时优先回住宿区。'},
        {label:'MAP',title:'逐日自驾路线与安全地图配置',copy:'公开副本不继承旧攻略的高德Key或安全码；默认使用备用地图显示景点和每日路线。部署者可自行配置高德运行时参数及代理白名单，无配置时路线和外部导航入口仍可用。蜈支洲岛只规划“住宿片区—码头—住宿片区”的公路段，船程和岛上步行不伪装成道路。'},
      ],
      notice:{title:'目前唯一需要补的硬条件：航班时刻',copy:'11/1若起飞早于12:00，10/31建议从亚龙湾回三亚湾/机场西侧住宿；若午后或晚班机，可住满亚龙湾两晚豪华。出发日按航司值机要求和实时路况倒推，至少留足2.5小时机场到达缓冲。'},
      compression:[
        {label:'抵达晚于17:30',copy:'10/28取消海边散步，直接入住、吃简餐；不要为了椰梦长廊赶夜路。'},
        {label:'10/29南山排队或疲劳',copy:'南山留3–4小时；天涯海角仍保留日落窗口，压缩园内慢逛，不增加大小洞天。'},
        {label:'蜈支洲岛停航/风浪较大',copy:'不登岛；改为亚龙湾海滩与度假区休整，海泳和水上项目遵从现场开放信息。'},
        {label:'返程早班机',copy:'10/31岛上提前离岛并回三亚湾/机场西侧住；取消第二晚亚龙湾豪华房。'}
      ]
    },
    overviewMarkers:[
      {name:'三亚凤凰国际机场',lat:18.302,lng:109.412},
      {name:'三亚湾 / 椰梦长廊片区',lat:18.286,lng:109.389},
      {name:'南山文化旅游区',lat:18.302,lng:109.208},
      {name:'天涯海角',lat:18.297,lng:109.164},
      {name:'亚龙湾热带天堂森林公园',lat:18.231,lng:109.640},
      {name:'蜈支洲岛码头',lat:18.317,lng:109.743}
    ],
    days:[
      {
        id:'d1',label:'D1',date:'10月28日 · 周三',dateShort:'10/28',dateISO:'2026-10-28',title:'抵达三亚 → 三亚湾轻松适应',subtitle:'落地日不赶景点；看航班时刻决定是否散步',
        route:'三亚凤凰机场 → 三亚湾椰梦长廊 → 三亚湾住宿片区',
        drive:'机场到三亚湾约20–35分钟；取车/行李另留45–90分钟，按抵达时间调整',
        routeMode:'drive',
        routeStops:[
          {id:'d1-airport',name:'三亚凤凰国际机场',lat:18.302,lng:109.412,kind:'start',time:'航班落地',desc:'取行李、取车；先确认租车点接驳和车辆验车。',detail:'验车拍照记录轮胎、玻璃、油量/电量和已有划痕。',navigable:true},
          {id:'d1-corridor',name:'椰梦长廊（三亚湾近住宿段）',lat:18.286,lng:109.389,kind:'spot',time:'17:00前后（可选）',desc:'椰林、长海岸线与落日，适合轻松开场。',detail:'公共海滨步道；免费。只走住宿附近一段，抵达晚或天气差就取消。日落时不要走入礁石、车行道或无照明区域。',navigable:true,driveVia:true,scenic:{title:'三亚湾椰林海岸的轻松开场',summary:'椰林与海岸线绵长，适合抵达日不费体力地吹海风；视野开阔但海水颜色不如岛屿海湾。',features:['椰林步道','宽阔海岸线','落日散步'],priority:'轻松适应',stay:'30–60分钟',best:'日落前后',condition:'下雨、晚到或疲劳就跳过；海边注意湿滑和天黑后照明。',noteSearch:'小红书搜索：三亚湾 椰梦长廊 十月日落 实拍'}},
          {id:'d1-stay',name:'三亚湾住宿片区',lat:18.285,lng:109.391,kind:'hotel',time:'入住',desc:'建议选择三亚湾中段或机场西侧，方便机场接驳和次日西线往返。',detail:'地图只标示住宿区域，不是商家推荐；确认停车、三位成人入住和早餐。',locationPrecision:'area',navigable:false}
        ],
        driveLegs:[['d1-airport','d1-corridor','d1-stay']],
        mealRefs:['d1a','d1b','d1c','d1d'],
        reminders:[{title:'首晚按落地时刻裁剪',copy:'若17:30后才出机场，直接入住并在附近用餐；不为了日落散步压缩休息。'}],
        alternatives:['落地较早：海边散步30–60分钟；较晚：机场/酒店附近简餐。'],
        weather:{name:'三亚湾',lat:18.286,lng:109.389,decision:'天气预报尚未进入可靠短期窗口；按炎热、强日照和雨季尾声准备，10/21左右再刷新。'}
      },
      {
        id:'d2',label:'D2',date:'10月29日 · 周四',dateShort:'10/29',dateISO:'2026-10-29',title:'南山海上观音 → 天涯海角日落',subtitle:'西线一日；早到南山，下午把时间留给海岸',
        route:'三亚湾 → 南山文化旅游区 → 天涯海角 → 三亚湾',
        drive:'全日约2–3小时驾驶（不含景区停车、排队和游览），实际以高德路况为准',
        routeMode:'drive',
        routeStops:[
          {id:'d2-start',name:'三亚湾住宿片区',lat:18.285,lng:109.391,kind:'start',time:'07:30–08:00',desc:'早餐后出发，带水、防晒和身份证。',detail:'南山售票/入园时段有限，建议先游南山。',locationPrecision:'area',navigable:false},
          {id:'d2-nanshan',name:'南山文化旅游区',lat:18.302,lng:109.208,kind:'spot',time:'09:00–13:00',desc:'核心看海上观音、观音文化苑与山海园林。',detail:'成人旺季门票¥129/人；观光车约¥30/人另计。官网售票时间08:00–17:00，按预约场次和身份证入园。三人基础门票+观光车约¥477。门票与观光车以官方订单为准。',reserve:'https://www.nanshan.com/nanshan/pwxz.html',navigable:true,driveVia:true,scenic:{title:'海上观音与山海园林',summary:'南海之上的观音圣像是主视觉；园区依山面海，步行距离长，适合留半天而不是打卡即走。',features:['海上观音圣像','山海视野','南山素斋'],priority:'上午主景点',stay:'3–4小时',best:'上午光线清晰、体力较好时',condition:'旺季成人票当前¥129；观光车约¥30另计。防晒补水，寺院区域保持安静，具体开放以景区公告为准。',noteRefs:['xhsNanshan']}},
          {id:'d2-tianya',name:'天涯海角',lat:18.297,lng:109.164,kind:'spot',time:'14:30–日落前',desc:'沿海岸看天涯石、海角石、南天一柱和海边步道。',detail:'主景区目前免门票；10月1日至次年2月底开放08:00–18:00。预留停车、步行和日落时间；门票政策及最后入园时间仍需出发前核对。',reserve:'https://www.visitsanya.com/zh/destination/%E5%A4%A9%E6%B6%AF%E6%B5%B7%E8%A7%92',navigable:true,driveVia:true,scenic:{title:'海岸巨石与“天涯”题刻',summary:'清代题刻巨石、礁岸和南海形成三亚最具辨识度的地标画面；日落时海面和石刻受光更柔和。',features:['天涯石与海角石','南天一柱','海岸日落'],priority:'下午至日落',stay:'1.5–2小时',best:'下午后段；入园时间要赶在18:00前',condition:'海岸湿滑，避开涌浪和封闭区域；不要攀爬石刻或站在浪线边缘。',noteRefs:['xhsTianya']}},
          {id:'d2-end',name:'三亚湾住宿片区',lat:18.284,lng:109.387,kind:'end',time:'18:30后',desc:'回住宿片区晚餐休息；若体力尚好可选市区新民街海鲜。',detail:'如天涯海角闭园或天气转差，提前返程，不增加大小洞天。',locationPrecision:'area',navigable:false}
        ],
        driveLegs:[['d2-start','d2-nanshan','d2-tianya','d2-end']],
        mealRefs:['d2a','d2b','d2c','d2d'],
        reminders:[{title:'今天不再加大小洞天',copy:'南山和天涯海角已覆盖人文、海岸和日落；若任何一处排队明显，缩短步行，不追加第三个远点。'},{title:'南山实名预约',copy:'按官网/出票渠道场次入园；成人票旺季¥129，观光车另计，当前页面显示售票08:00–17:00。'}],
        alternatives:['南山天气差：先确认园区开放；若仍开放，缩短户外停留。天涯海角风浪或下雨时改为海岸短走，早点回三亚湾。'],
        weather:{name:'南山—天涯海角',lat:18.300,lng:109.190,decision:'户外和曝晒时间最长的一天；短袖、遮阳和防滑鞋，携带轻便雨具。'}
      },
      {
        id:'d3',label:'D3',date:'10月30日 · 周五',dateShort:'10/30',dateISO:'2026-10-30',title:'亚龙湾热带雨林 → 海滩度假',subtitle:'换到亚龙湾；一处雨林主景点加一段海滩休息',
        route:'三亚湾 → 亚龙湾热带天堂森林公园 → 亚龙湾海滩/住宿片区',
        drive:'三亚湾到亚龙湾约45–70分钟；雨林内部接驳按景区游览车，不开私家车上山',
        routeMode:'drive',
        routeStops:[
          {id:'d3-start',name:'三亚湾住宿片区',lat:18.285,lng:109.391,kind:'start',time:'08:00–08:30',desc:'退房后带行李前往亚龙湾；先联系住宿寄存行李。',detail:'确认房间可提前寄存、停车和入住时间。',locationPrecision:'area',navigable:false},
          {id:'d3-forest',name:'亚龙湾热带天堂森林公园',lat:18.231,lng:109.640,kind:'spot',time:'09:30–13:30',desc:'乘景区游览车上山，选择核心观景台与雨林步道，不追求每个项目。',detail:'10月旺季成人票¥158/人，含¥108门票及¥50往返游览车；三人约¥474。官方主页当前显示旺季票价；开放时段临行核对。玻璃栈道等项目若另收费，以现场/官方订单为准。',reserve:'https://park.ylwpark.com/',navigable:true,driveVia:true,scenic:{title:'俯瞰亚龙湾的热带雨林高点',summary:'热带雨林步道与高处海湾全景构成主要体验；能见度和雨后路面会明显影响观景与步行。',features:['雨林植被','亚龙湾全景','山海观景台'],priority:'半日主景点',stay:'3–4小时',best:'上午能见度较好时',condition:'旺季成人套票当前¥158含往返游览车。雨后栈道可能湿滑；雷雨、强风时听从景区安排。',noteRefs:['xhsForest']}},
          {id:'d3-beach',name:'亚龙湾海滩公共区域',lat:18.230,lng:109.651,kind:'spot',time:'15:30–日落',desc:'雨林后回海边休息、散步或使用住宿区泳池。',detail:'海滩公共区域免费；海泳只在开放泳区并服从救生员与海况告示。不要把海滩活动排得过满。',navigable:true,scenic:{title:'弧形海湾与浅色沙滩',summary:'亚龙湾的弧形海湾适合从雨林高处看全景，再回到海边近距离休息；下午留白更像度假。',features:['弧形海湾','沙滩散步','海边休息'],priority:'放松时段',stay:'1–2小时',best:'下午后段',condition:'海况决定是否能下水；只在指定泳区活动，注意防晒和离岸流。',noteSearch:'小红书搜索：亚龙湾海滩 十月底 实景'}},
          {id:'d3-end',name:'亚龙湾豪华住宿片区',lat:18.232,lng:109.646,kind:'hotel',time:'入住 / 晚餐',desc:'豪华住宿安排在亚龙湾，建议连住两晚减少搬行李。',detail:'仅标示亚龙湾住宿片区，用于路线规划；具体住宿自行选择，并确认三人入住、床型/加床、早餐和取消政策。',locationPrecision:'area',navigable:false}
        ],
        driveLegs:[['d3-start','d3-forest','d3-end']],
        mealRefs:['d3a','d3b','d3c','d3d'],
        reminders:[{title:'雨林不赶全项目',copy:'只选核心观景点和步道，景区游览车上下山；天气差时把下午改为酒店休息/泳池，不追加海棠湾免税城。'}],
        alternatives:['能见度低或雷雨：缩短森林公园步行，把时间留给酒店和海滩；不去高处观景台强行拍照。'],
        weather:{name:'亚龙湾',lat:18.232,lng:109.646,decision:'热带雨林步道易湿滑；防滑鞋、薄雨衣和驱蚊用品可带，雷雨时服从景区限流。'}
      },
      {
        id:'d4',label:'D4',date:'10月31日 · 周六',dateShort:'10/31',dateISO:'2026-10-31',title:'蜈支洲岛一整天',subtitle:'把岛上活动交给海况；不把水上项目写成必做项',
        route:'亚龙湾住宿区 → 蜈支洲岛码头 →（船）蜈支洲岛 →（船）码头 → 亚龙湾住宿区',
        drive:'亚龙湾到码头约35–50分钟单程；另留码头候船和往返船时间',
        routeMode:'drive',
        routeStops:[
          {id:'d4-start',name:'亚龙湾住宿片区',lat:18.232,lng:109.646,kind:'start',time:'07:30–08:00',desc:'早出发去码头，建议先在官方渠道购门船票。',detail:'带身份证、防晒、换洗衣物和防水袋；开车路线终点设为蜈支洲岛游客中心/码头。',locationPrecision:'area',navigable:false},
          {id:'d4-pier',name:'蜈支洲岛游客中心 / 码头',lat:18.317,lng:109.743,kind:'transport',time:'08:00–09:00',desc:'停车、验票、排队乘船；上岛航班受风浪和临时运营调整影响。',detail:'门票+往返船票官方当前成人价¥136起；上岛08:30–16:00、下岛至19:30（以当天公告为准）。潜水及水上项目另计，不买捆绑项目也可海岛观光。',reserve:'https://coach.wuzhizhou.com/ticket/',navigable:true,driveVia:true,scenic:{title:'海水颜色层次与珊瑚礁海岛',summary:'蜈支洲岛以清澈海水、礁岸和近岸海岛景观见长；海水颜色、可下水区域和项目开放最受风浪影响。',features:['海岛海岸线','透明度随海况变化','岛上观景步道'],priority:'全天主景点',stay:'4–6小时，含往返船程另计',best:'上午上岛；海况稳定时',condition:'成人门船票当前官网显示¥136起。海泳/水上项目听从现场安全提示，风浪大或停航就取消，不追浪拍照。',noteRefs:['xhsWuzhizhou']}},
          {id:'d4-island',name:'蜈支洲岛观景区（不驾车上岛）',lat:18.311,lng:109.760,kind:'spot',time:'09:30–15:30',desc:'岛上按开放步道和景区接驳游览；海上项目根据天气单独决定。',detail:'岛内不属于自驾路线；地图点只做景区位置提示，不提供驾车导航。注意最晚离岛时间，至少预留候船缓冲。',locationPrecision:'area',navigable:false},
          {id:'d4-end',name:'亚龙湾住宿片区',lat:18.233,lng:109.649,kind:'end',time:'17:00后',desc:'基础方案返回亚龙湾，住满第二晚豪华住宿；早班机方案改住三亚湾。',detail:'若次日11/1 12:00前起飞，建议今天提早返程并改住三亚湾/机场西侧；只保留10/30一晚豪华。',locationPrecision:'area',navigable:false}
        ],
        driveLegs:[['d4-start','d4-pier'],['d4-pier','d4-end']],
        mealRefs:['d4a','d4b','d4c','d4d'],
        reminders:[{title:'海岛日的取消条件',copy:'出发前一晚及当天早晨查官方停航/海况；若停航、风浪明显或同行人晕船不适，取消上岛，改亚龙湾轻松日。'},{title:'岛上项目自愿加购',copy:'基础门船票不含潜水及多数水上娱乐。先问清项目时长、身高/健康要求、退款条件和总价，不因已到岛就勉强参加。'}],
        alternatives:['停航/大风：不转去另一座岛追船，改酒店休息、亚龙湾海滩步行或市区海南菜；航班日不挪用。'],
        weather:{name:'蜈支洲岛—海棠湾',lat:18.311,lng:109.753,decision:'海况比气温更重要；台风、雷雨、强风或停航通知优先于行程，不能以预付项目费为由登岛。'}
      },
      {
        id:'d5',label:'D5',date:'11月1日 · 周日',dateShort:'11/1',dateISO:'2026-11-01',title:'三亚 → 西安',subtitle:'机场返程日；不安排固定景点',
        route:'亚龙湾住宿区（早班机可替换三亚湾） → 三亚凤凰国际机场',
        drive:'亚龙湾到机场通常约40–60分钟；拥堵、还车及值机另加缓冲',
        routeMode:'drive',
        routeStops:[
          {id:'d5-start',name:'亚龙湾住宿片区（早班机改三亚湾）',lat:18.232,lng:109.646,kind:'start',time:'按航班倒推',desc:'退房、取行李、还车或前往机场。',detail:'若已按早班方案住三亚湾，路线起点请在高德改为真实住宿位置；不安排离机场较远的临时景点。',locationPrecision:'area',navigable:false},
          {id:'d5-airport',name:'三亚凤凰国际机场',lat:18.302,lng:109.412,kind:'end',time:'起飞前至少2.5小时抵达',desc:'还车后办理值机和安检，乘机返回西安。',detail:'遵循航空公司值机截止要求；还车点若不在航站楼，另留接驳时间。',navigable:true}
        ],
        driveLegs:[['d5-start','d5-airport']],
        mealRefs:['d5a','d5b','d5c','d5d'],
        reminders:[{title:'航班时刻决定住宿',copy:'早班机更建议10/31住三亚湾/机场西侧；午后或晚班机可住亚龙湾，起床后直接去机场。'}],
        alternatives:['只有航班在16:00后且航司/路况允许时，才考虑上午椰梦长廊短走；否则直接机场。'],
        weather:{name:'三亚—凤凰机场',lat:18.302,lng:109.412,decision:'返程当天不安排户外景点；如遇暴雨或道路预警，提前出发并联系租车门店调整还车。'}
      }
    ],
    packingGuide:[
      {title:'穿衣判断｜10月底规划气候，不是逐日预报',note:'三亚高温、强紫外线；10月底仍可能受阵雨/热带气旋影响。约10/21刷新7日预报，10/25前后和出发前一晚再复核。',items:[
        {name:'日间衣物',quantity:'每人3–4套速干/透气衣物',note:'短袖、薄长裤或裙装；雨林与海岛用速干材质，带一件薄长袖防晒。'},
        {name:'防晒',quantity:'每人一套',note:'帽子、墨镜、防晒霜；海边增加防晒衣，按说明补涂。'},
        {name:'雨天与鞋',quantity:'每人一双主鞋 + 轻便拖鞋',note:'透气防滑运动鞋走雨林与园区；轻便雨衣或折叠伞。'},
        {name:'泳衣与换洗',quantity:'每人1套泳衣 + 1套速干换洗',note:'按海况决定是否下水；泳区关闭就不下海。'}
      ]},
      {title:'三人共享补给',note:'尽量轻装；租车自驾时把水、防晒和充电用品放在随手可取位置。',items:[
        {name:'防水手机袋',quantity:'3个',note:'海岛和海滩使用；不要边走边拍船上视频。'},
        {name:'饮水与小零食',quantity:'每天按需补充',note:'岛上和景区价格、可购买性不固定，带少量即可，不堆积一次性包装。'},
        {name:'车载充电与纸巾',quantity:'各1套',note:'确认租车电源口和接口；车内垃圾随手收走。'},
        {name:'急救与晕船用品',quantity:'基础小包 + 个人自用药',note:'个人药品不要共用；晕船用品只按本人适用说明准备。'}
      ]}
    ],
    shoppingList:[
      {title:'个人行李｜每人独立准备',note:'贴身用品和药品不混用。',items:[
        {id:'shop-swim',name:'泳衣、速干衣和替换内衣',quantity:'每人各1套',priority:'必备',note:'返程早班可以少带一套，按计划洗晒。'},
        {id:'shop-sun',name:'防晒霜、帽子、墨镜',quantity:'每人1套',priority:'必备',note:'海边和南山户外曝晒时间较长。'},
        {id:'shop-shoes',name:'防滑步行鞋与轻便拖鞋',quantity:'每人各1双',priority:'必备',note:'雨后雨林栈道穿防滑鞋。'},
        {id:'shop-rain',name:'轻便雨衣或折叠伞',quantity:'每人1件/把',priority:'建议',note:'天气模块在临近出发时复核。'},
        {id:'shop-meds',name:'个人常用药与晕船用品',quantity:'按个人需要',priority:'个人',note:'有慢性病、过敏或孕期等特殊情况，按本人医嘱安排海岛活动。'}
      ]},
      {title:'三人共享｜租车与海岛补给',note:'不大量囤货，优先可重复使用的物品。',items:[
        {id:'shop-pouch',name:'防水手机袋',quantity:'3个',priority:'建议',note:'下水前确认密封；下水时不把手机当浮具。'},
        {id:'shop-power',name:'车充、充电线、充电宝',quantity:'车充1个 + 线3条',priority:'必备',note:'充电宝符合民航规定并放随身行李。'},
        {id:'shop-water',name:'饮用水与小包装零食',quantity:'每日少量',priority:'建议',note:'高温天气及时补水；不留食物垃圾在车上。'},
        {id:'shop-firstaid',name:'基础创可贴/消毒用品',quantity:'1小包',priority:'建议',note:'割伤、起泡等轻微情况备用；严重不适及时求助。'}
      ]}
    ],
    checklistAdditions:[{title:'这趟三亚行专属确认',items:[
      {id:'trip-flight-time',text:'补全10/28到达时刻和11/1起飞时刻，决定首日散步与最后一晚住宿区域。'},
      {id:'trip-hotel-plan',text:'选择2晚亚龙湾豪华（10/30—31）或早班机时只住1晚（10/30）；核对三位成人房型和加床费。'},
      {id:'trip-rental',text:'确认租车取车在机场/接驳点、还车地点、保险、押金、燃油/电量、停车费及三人行李空间。'},
      {id:'trip-wuzhizhou',text:'10/30晚查看蜈支洲岛海况、停航公告和11/1航班；适合再预约门船票。'},
      {id:'trip-weather',text:'10/21左右开始看预报；10/25前后和出发前72小时、前一晚复核天气与台风预警。'},
      {id:'trip-seafood',text:'吃海鲜先确认单价、计量单位、加工费和总价，保存菜单/电子账单。'}
    ]}],
    reservations:[
      {status:'已出票后复核',title:'西安 → 三亚 / 三亚 → 西安航班',copy:'把实际到达、起飞时刻填入本计划。11/1早班机建议10/31住三亚湾/机场西侧；午后航班可住亚龙湾。',url:'https://www.csair.com/'},
      {status:'尽快预订',title:'四晚住宿：三亚湾 + 亚龙湾豪华',copy:'基础分配为10/28—29三亚湾、10/30—31亚龙湾；早班机将10/31改住三亚湾。订房前确认三成人入住、床型/加床费用、早餐人数、取消期限和总价；房价以具体日期的订单为准。住宿片区仅作路线参考，不指定商家。'},
      {status:'提前确认',title:'机场租车与自驾',copy:'确认取还车点、取车接驳、保险免赔、押金、车辆空间和晚到规则。三亚景区停车及路况当天在高德核查；不建议把未确认的免费停车作为预算前提。',url:'https://www.zuche.com/'},
      {status:'建议线上购买',title:'南山文化旅游区',copy:'成人旺季票当前¥129/人；观光车约¥30/人另计。官网购票实名，按所选上午/下午时段入园。预计三人票+观光车约¥477。',url:'https://www.nanshan.com/nanshan/pwxz.html'},
      {status:'出发前复核',title:'天涯海角',copy:'旅游局当前页面显示10月—次年2月底08:00—18:00；主景区当前免门票，活动/接驳等可能另收费。',url:'https://www.visitsanya.com/zh/destination/%E5%A4%A9%E6%B6%AF%E6%B5%B7%E8%A7%92'},
      {status:'建议线上购买',title:'亚龙湾热带天堂森林公园',copy:'官方当前旺季成人票¥158/人（含门票与往返游览车）；预计三人¥474。入园时间、附加体验项目以订单为准。',url:'https://park.ylwpark.com/'},
      {status:'海况合适再订',title:'蜈支洲岛门船票',copy:'官方当前成人门船票¥136起/人，往返船票已含；预计三人¥408，水上项目另计。上岛及下岛时间受海况和运营影响；停航不强行改去另一岛。',url:'https://coach.wuzhizhou.com/ticket/'},
      {status:'预约餐位可选',title:'三亚市区海鲜 / 海南菜',copy:'不固定指定商家；若前往新民街，现场核价再点菜。长途景点日优先园内或住宿区就近吃，排队超过20分钟换备选。',url:'https://www.visitsanya.com/zh/%E6%8E%A2%E7%B4%A2%E4%B8%89%E4%BA%9A/%E5%AF%BB%E5%91%B3%E9%A3%9F'}
    ],
    budget:{
      scope:'三人合计',
      note:'规划区间，不含往返机票、购物和自选水上项目；酒店与租车必须按具体订单实时核价。',
      rows:[
        {name:'舒适型住宿 2晚',amount:'约¥600–1,800',basis:'规划按1间三人可入住客房、约¥300–900/晚；日期、早餐和床型影响实际价。'},
        {name:'亚龙湾豪华住宿 2晚',amount:'约¥2,000–6,000',basis:'规划按1间房、约¥1,000–3,000/晚；若需两间房、加床或海景房将增加。'},
        {name:'租车 4–5天',amount:'约¥1,000–2,000',basis:'仅作预算占位；以机场取还、保险、车型及订单实际价格为准。'},
        {name:'燃油/停车/接驳',amount:'约¥600–1,000',basis:'按西线、亚龙湾、蜈支洲码头和机场往返估算；实时路况与停车收费未锁定。'},
        {name:'门票与观光车',amount:'约¥1,359',basis:'3人：南山¥129+建议观光车¥30、森林公园¥158、蜈支洲门船票¥136；天涯海角当前免大门票。水上项目另计。'},
        {name:'餐饮',amount:'约¥1,800–3,600',basis:'三人5天按每人每天约¥120–240规划；酒店餐厅、海鲜选择会显著改变支出。'}
      ],
      total:'约¥7,500–16,000',
      totalNote:'三人合计约¥2,500–5,300/人，不含机票、购物及可选水上项目。酒店报价、票价和景区运营出发前复核。',
      note2:'预算区间不是商家报价。'
    },
    sourceIds:['nanshan','nanshanHours','tianya','wuzhizhou','forest','sanyaFood','sanyaMenu','climate','forecast','xhs','amap']
  };

  window.TRIP_SHARED = Object.freeze({
    researchDate:'2026-10-08',
    itineraryUpdatedAt:'2026-10-08',
    meals:meals,
    scenicNotes:scenicNotes,
    checklist:checklist,
    sources:sources,
    commonSourceIds:['amap','forecast']
  });
  window.TRIP_PLANS = Object.freeze([plan]);
}());
