(function () {
  'use strict';

  const meals = {
    d1a:{id:'d1a',name:'亚龙湾酒店附近海南粉 / 粥面（当日搜索）',city:'三亚',mealType:'抵达后简餐',area:'亚龙湾住宿片区',lat:18.232,lng:109.646,price:'以菜单为准',dishes:'海南粉、粥面、清淡小菜',verdict:'落地后就近吃简餐，不为网红店增加夜间车程。',caveat:'片区候选而非指定门店；按高德当日营业状态和酒店距离筛选。',tags:['海南粉','抵达日','低负担'],locationPrecision:'area',xhsKeyword:'三亚亚龙湾 海南粉 实拍',researchedAt:'2026-10-09',confidence:'medium'},
    d1b:{id:'d1b',name:'亚龙湾酒店餐厅 / 附近海南菜',city:'三亚',mealType:'晚餐',area:'亚龙湾',lat:18.232,lng:109.648,price:'以菜单为准',dishes:'椰子鸡、文昌鸡、椰子饭、时蔬',verdict:'入住海滩酒店首晚就近用餐，避免长者落地后折腾。',caveat:'度假区餐厅价格可能较高，先看菜单和服务费；晚到就选简餐。',tags:['海南特色','就近','抵达日'],locationPrecision:'area',xhsKeyword:'亚龙湾 椰子鸡 实拍',researchedAt:'2026-10-09',confidence:'medium'},
    d1c:{id:'d1c',name:'亚龙湾海南菜 / 海鲜餐馆（现场择店）',city:'三亚',mealType:'晚餐备选',area:'亚龙湾住宿片区',lat:18.230,lng:109.652,price:'以菜单为准',dishes:'清蒸鱼、海南家常菜、椰子饭',verdict:'不想吃火锅时的正餐备选；优先选择明码标价、可看菜单的店。',caveat:'点海鲜前确认单价、加工费、计量单位和总价。',tags:['海南菜','海鲜','明码标价'],locationPrecision:'area',xhsKeyword:'亚龙湾 海南菜 海鲜 实拍',researchedAt:'2026-10-09',confidence:'medium'},
    d1d:{id:'d1d',name:'清补凉 / 水果甜品（沿线搜索）',city:'三亚',mealType:'夜间甜品',area:'亚龙湾住宿片区',lat:18.231,lng:109.649,price:'以菜单为准',dishes:'椰奶清补凉、椰子冻、热带水果',verdict:'饭后顺路尝一份海南甜品；到店较晚就跳过。',caveat:'冷饮按个人肠胃情况选择。',tags:['清补凉','椰子冻','轻量'],locationPrecision:'area',xhsKeyword:'亚龙湾 清补凉 实拍',researchedAt:'2026-10-09',confidence:'medium'},

    d2a:{id:'d2a',name:'亚龙湾度假酒店早餐（按订单确认）',city:'三亚',mealType:'早餐',area:'亚龙湾',lat:18.232,lng:109.646,price:'若含早以订单为准',dishes:'酒店早餐；不含早可选粉面、粥品和水果',verdict:'海滩日不安排赶早餐，照顾长者作息。',caveat:'核对三位早餐是否包含；不含早时先查附近开门店。',tags:['早餐','不赶早','订单核对'],locationPrecision:'area',xhsKeyword:'亚龙湾 酒店早餐 实拍',researchedAt:'2026-10-09',confidence:'medium'},
    d2b:{id:'d2b',name:'亚龙湾海滩附近简餐 / 酒店午餐',city:'三亚',mealType:'午餐',area:'亚龙湾海滩住宿片区',lat:18.230,lng:109.651,price:'以菜单为准',dishes:'海南粉面、海鲜粥、简餐和饮品',verdict:'游泳休息日就近补餐，不增加往返车程。',caveat:'营业与价格以现场为准；下水前后避免过饱或饮酒。',tags:['就近','海滩日','轻松'],locationPrecision:'area',xhsKeyword:'亚龙湾海滩 简餐 实拍',researchedAt:'2026-10-09',confidence:'medium'},
    d2c:{id:'d2c',name:'亚龙湾度假区海南菜 / 海鲜（备选）',city:'三亚',mealType:'晚餐',area:'亚龙湾住宿片区',lat:18.231,lng:109.649,price:'以菜单为准',dishes:'海南家常菜、清蒸鱼、椰子饭',verdict:'海滩活动后在住宿区就近用餐，留足休息时间。',caveat:'点海鲜前确认单价、加工费、计量单位和总价。',tags:['海南菜','海鲜','就近'],locationPrecision:'area',xhsKeyword:'亚龙湾 海南菜 海鲜 实拍',researchedAt:'2026-10-09',confidence:'medium'},
    d2d:{id:'d2d',name:'清补凉 / 水果甜品（沿线搜索）',city:'三亚',mealType:'甜品',area:'亚龙湾住宿片区',lat:18.231,lng:109.649,price:'以菜单为准',dishes:'椰奶清补凉、椰子冻、热带水果',verdict:'饭后顺路尝一份海南甜品；疲劳时直接回房休息。',caveat:'冷饮按个人肠胃情况选择。',tags:['清补凉','轻量','可跳过'],locationPrecision:'area',xhsKeyword:'亚龙湾 清补凉 实拍',researchedAt:'2026-10-09',confidence:'medium'},

    d3a:{id:'d3a',name:'大东海普通酒店早餐（按订单确认）',city:'三亚',mealType:'早餐',area:'大东海',lat:18.220,lng:109.515,price:'以订单或菜单为准',dishes:'海南粉、粥品、面点和水果',verdict:'搬酒店后第二天不赶早，优先选酒店或步行范围内早餐。',caveat:'核对三位早餐是否包含；附近门店营业时间出发前确认。',tags:['早餐','不赶早','近酒店'],locationPrecision:'area',xhsKeyword:'三亚大东海 早餐 实拍',researchedAt:'2026-10-09',confidence:'medium'},
    d3b:{id:'d3b',name:'大东海海边简餐 / 海南菜',city:'三亚',mealType:'午餐',area:'大东海商圈',lat:18.221,lng:109.514,price:'以菜单为准',dishes:'海南粉、糟粕醋小吃、家常菜',verdict:'转场休息日就近吃，不额外进出市区。',caveat:'选择有明码菜单的门店；不舒服时回酒店休息。',tags:['就近','海南风味','低强度'],locationPrecision:'area',xhsKeyword:'大东海 海南菜 实拍',researchedAt:'2026-10-09',confidence:'medium'},
    d3c:{id:'d3c',name:'大东海本地海南菜 / 椰子鸡（沿线搜索）',city:'三亚',mealType:'晚餐',area:'大东海住宿片区',lat:18.220,lng:109.515,price:'以菜单为准',dishes:'椰子鸡、文昌鸡、椰子饭和时蔬',verdict:'入住普通型酒店后在周边吃海南特色，避免夜间长途往返。',caveat:'按高德当日营业状态择店；海鲜先核价。',tags:['海南菜','本地风味','近酒店'],locationPrecision:'area',xhsKeyword:'大东海 椰子鸡 实拍',researchedAt:'2026-10-09',confidence:'medium'},
    d3d:{id:'d3d',name:'清补凉 / 水果甜品（轻量备选）',city:'三亚',mealType:'甜品',area:'大东海商圈',lat:18.221,lng:109.514,price:'以菜单为准',dishes:'椰奶清补凉、椰子冻、热带水果',verdict:'饭后顺路购买；长者疲劳就不专程寻找。',caveat:'冷饮按个人肠胃情况选择。',tags:['清补凉','恢复体力','可跳过'],locationPrecision:'area',xhsKeyword:'大东海 清补凉 实拍',researchedAt:'2026-10-09',confidence:'medium'},

    d4a:{id:'d4a',name:'西岛渔村海鲜 / 简餐（午餐兜底）',city:'三亚',mealType:'午餐',area:'西岛渔村',lat:18.238,lng:109.373,price:'以岛上菜单为准',dishes:'海鲜、海南小炒、粉面和饮料',verdict:'半日岛游在岛上就近用餐，不为吃饭额外坐船。',caveat:'营业与价格以现场为准；海鲜点单前确认重量、单价和加工费。',tags:['岛上补给','西岛','现场核价'],locationPrecision:'area',xhsKeyword:'三亚西岛渔村 海鲜 实拍',researchedAt:'2026-10-09',confidence:'medium'},
    d4b:{id:'d4b',name:'大东海海南菜 / 椰子鸡',city:'三亚',mealType:'晚餐',area:'大东海',lat:18.220,lng:109.515,price:'以菜单为准',dishes:'椰子鸡、海南菜、椰子饭',verdict:'西岛回城后在酒店周边就餐，避免疲劳时再跨区。',caveat:'根据返程船和路况调整，不预订过早的固定时段。',tags:['海南风味','回酒店顺路','弹性'],locationPrecision:'area',xhsKeyword:'大东海 椰子鸡 晚餐 实拍',researchedAt:'2026-10-09',confidence:'medium'},
    d4c:{id:'d4c',name:'第一市场 / 新民街海鲜（备选）',city:'三亚',mealType:'晚餐备选',area:'第一市场—新民街',lat:18.247,lng:109.511,price:'按海鲜时价和加工费现场核价',dishes:'和乐蟹、芒果螺、皮皮虾、椰子饭',verdict:'当日不累且想逛市井街区时再去；不是必去项。',caveat:'购买前确认重量、单价、加工费和总价；疲劳就回酒店附近吃。',tags:['海鲜街','海南特色','核价'],locationPrecision:'area',xhsKeyword:'三亚新民街 海鲜 实拍',researchedAt:'2026-10-09',confidence:'strong',researchUrl:'https://www.visitsanya.com/zh/17389.html?language=chinese_traditional',researchLabel:'三亚旅游局街巷食记'},
    d4d:{id:'d4d',name:'清补凉 / 水果甜品（回酒店前）',city:'三亚',mealType:'甜品',area:'大东海商圈',lat:18.221,lng:109.514,price:'以菜单为准',dishes:'椰奶清补凉、椰子冻、热带水果',verdict:'饭后顺路买；若岛上活动后疲劳就直接休息。',caveat:'冷饮按个人肠胃情况选择。',tags:['清补凉','轻量','可跳过'],locationPrecision:'area',xhsKeyword:'大东海 清补凉 实拍',researchedAt:'2026-10-09',confidence:'medium'},

    d5a:{id:'d5a',name:'大东海海南粉 / 粥面早餐（按航班调整）',city:'三亚',mealType:'早餐',area:'大东海—市区',lat:18.220,lng:109.515,price:'以菜单为准',dishes:'抱罗粉、海南粉、粥品',verdict:'只有购物和航班时间充裕时在酒店附近吃；早班机直接机场用餐。',caveat:'店铺开门时间出发前确认。',tags:['海南粉','返程日','不耽误航班'],locationPrecision:'area',xhsKeyword:'大东海 抱罗粉 早餐 实拍',researchedAt:'2026-10-09',confidence:'medium'},
    d5b:{id:'d5b',name:'三亚凤凰机场餐饮（候机兜底）',city:'三亚',mealType:'候机餐',area:'凤凰机场',lat:18.302,lng:109.412,price:'以机场菜单为准',dishes:'海南粉、简餐、咖啡和饮品',verdict:'航班日最稳妥的用餐兜底，不为吃饭离开机场。',caveat:'安检前后店铺不同，给值机和安检留足时间。',tags:['机场','返程兜底','不绕路'],locationPrecision:'area',xhsKeyword:'三亚凤凰机场 海南粉 实拍',researchedAt:'2026-10-08',confidence:'medium'},
    d5c:{id:'d5c',name:'市区免税城餐饮 / 机场轻食（按时刻选择）',city:'三亚',mealType:'午餐备选',area:'迎宾路免税城—凤凰机场',lat:18.280,lng:109.512,price:'以菜单为准',dishes:'海南简餐、粉面、咖啡和饮品',verdict:'逛免税城时就地用餐；若时间紧则到机场候机区解决。',caveat:'购物和用餐结束后预留车程、还车及值机缓冲，不压线。',tags:['航班日','顺路','弹性'],locationPrecision:'area',xhsKeyword:'三亚海旅免税城 餐饮 实拍',researchedAt:'2026-10-09',confidence:'medium'},
    d5d:{id:'d5d',name:'椰子水 / 水果 / 轻食（随身补给）',city:'三亚',mealType:'轻食备选',area:'机场或酒店周边',lat:18.300,lng:109.410,price:'以现场为准',dishes:'椰子水、热带水果、简餐',verdict:'航班延误或不方便坐下吃饭时的轻量方案。',caveat:'水果和饮料按航空公司及安检要求处理。',tags:['轻食','机动','补水'],locationPrecision:'area',xhsKeyword:'三亚 热带水果 椰子水 实拍',researchedAt:'2026-10-08',confidence:'medium'}
  };

  const scenicNotes = {
    xhsNanshan:{id:'xhsNanshan',title:'小红书检索：南山海上观音 / 十月实景',url:'https://www.xiaohongshu.com/search_result?keyword=%E4%B8%89%E4%BA%9A%E5%8D%97%E5%B1%B1%20%E6%B5%B7%E4%B8%8A%E8%A7%82%E9%9F%B3%20%E5%8D%81%E6%9C%88%20%E5%AE%9E%E6%99%AF',showcase:'关键词搜索入口，不是已核实的单篇笔记；优先看近期晴天观音像、排队和园区步行实拍。',researchedAt:'2026-10-08',searchOnly:true},
    xhsTianya:{id:'xhsTianya',title:'小红书检索：天涯海角 / 日落机位',url:'https://www.xiaohongshu.com/search_result?keyword=%E4%B8%89%E4%BA%9A%20%E5%A4%A9%E6%B6%AF%E6%B5%B7%E8%A7%92%20%E6%97%A5%E8%90%BD%20%E5%AE%9E%E6%99%AF',showcase:'关键词搜索入口，不是已核实的单篇笔记；对照日落光线、海岸步道和热门石刻排队情况。',researchedAt:'2026-10-08',searchOnly:true},
    xhsForest:{id:'xhsForest',title:'小红书检索：亚龙湾森林公园 / 雨林实拍',url:'https://www.xiaohongshu.com/search_result?keyword=%E4%B8%89%E4%BA%9A%20%E4%BA%9A%E9%BE%99%E6%B9%BE%E7%83%AD%E5%B8%A6%E6%A3%AE%E6%9E%97%E5%85%AC%E5%9B%AD%20%E9%9B%A8%E6%9E%97%20%E5%AE%9E%E6%8B%8D',showcase:'关键词搜索入口，不是已核实的单篇笔记；关注雨后栈道湿滑、观景台能见度和游览车排队。',researchedAt:'2026-10-08',searchOnly:true},
    xhsWuzhizhou:{id:'xhsWuzhizhou',title:'小红书检索：蜈支洲岛 / 十月底海况实拍',url:'https://www.xiaohongshu.com/search_result?keyword=%E4%B8%89%E4%BA%9A%20%E8%9C%88%E6%94%AF%E6%B4%B2%E5%B2%9B%20%E5%8D%81%E6%9C%88%20%E6%B5%B7%E5%86%B5%20%E5%AE%9E%E6%8B%8D',showcase:'关键词搜索入口，不是已核实的单篇笔记；看近期海水颜色、风浪、码头排队和项目营业状态。',researchedAt:'2026-10-08',searchOnly:true},
    xhsXidao:{id:'xhsXidao',title:'小红书检索：西岛渔村 / 十月底实景',url:'https://www.xiaohongshu.com/search_result?keyword=%E4%B8%89%E4%BA%9A%E8%A5%BF%E5%B2%9B%20%E6%B8%94%E6%9D%91%20%E5%8D%81%E6%9C%88%20%E5%AE%9E%E6%8B%8D',showcase:'关键词搜索入口，不是已核实的单篇笔记；重点看近期船班、步行/电瓶车接驳、排队和海况。',researchedAt:'2026-10-09',searchOnly:true},
    xhsYalongBeach:{id:'xhsYalongBeach',title:'小红书检索：亚龙湾海滩 / 十月底游泳实景',url:'https://www.xiaohongshu.com/search_result?keyword=%E4%B8%89%E4%BA%9A%E4%BA%9A%E9%BE%99%E6%B9%BE%20%E5%8D%81%E6%9C%88%E5%BA%95%20%E6%B5%B7%E6%B3%B3%20%E5%AE%9E%E6%8B%8D',showcase:'关键词搜索入口，不是已核实的单篇笔记；只参考近期海水和沙滩实景，不以笔记替代现场泳区、救生员和海况告示。',researchedAt:'2026-10-09',searchOnly:true}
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
    xhs:{title:'小红书实景检索（非单篇笔记）',note:'尚未找到能可靠核验的具体单篇笔记。各景点页提供关键词搜索入口，请优先看近期原创、实拍和天气相近的内容。',url:'https://www.xiaohongshu.com/'},
    xidao:{title:'三亚旅游发展局：西岛',note:'渔村、海岸步道与电瓶车环岛信息；市区至码头约25–30分钟车程，船程约10–15分钟。票价与具体船班以官方购票/运营公告为准。',url:'https://www.visitsanya.com/zh/destination/%E8%A5%BF%E5%B2%9B'},
    dadonghai:{title:'三亚旅游发展局：大东海',note:'城市海滩、交通与泳滩介绍；当天开放泳区和海况以现场告示为准。',url:'https://www.visitsanya.com/zh/destination/%E5%A4%A7%E4%B8%9C%E6%B5%B7?language=chinese_traditional'},
    seaSafety:{title:'三亚旅游发展局：海洋安全须知',note:'只在现场划定的合规开放区域游泳，遵守警戒线、救生岗亭和工作人员指引。',url:'https://www.visitsanya.com/zh/%E8%A1%8C%E7%A8%8B%E8%A7%84%E5%88%92/%E6%97%85%E8%A1%8C%E6%8C%87%E5%8D%97/%E5%AE%9E%E7%94%A8%E9%94%A6%E5%9B%8A/%E9%A5%AE%E7%94%A8%E6%B0%B4%E3%80%81%E6%B3%B3%E6%B1%A0%E5%8D%AB%E7%94%9F%E4%B8%8E%E6%B5%B7%E6%B4%8B%E5%AE%89%E5%85%A8%E9%A1%BB%E7%9F%A5'},
    dutyfree:{title:'海旅免税城官方信息',note:'市区迎宾路303号；官方渠道显示营业10:00–22:00，购物、提货要求和行李寄存服务出发当天再核对。',url:'https://www.hltmsp.com/index/member/contact'},
    customs:{title:'海关总署：离岛免税购物办事指南',note:'航空离岛购物需提供本人有效证件及离岛航班信息；提货方式按店铺和当日规则办理。',url:'https://online.customs.gov.cn/static/pages/guides/000629015000/000629015000.html'}
  };

  const checklist = [
    {title:'航班与证件',items:[
      {id:'sanya-flight',text:'三人身份证、往返航班信息和行李额度已核对；把去程落地与返程起飞时刻补入行程。'},
      {id:'sanya-car',text:'若租车自驾，核对驾驶证、租车取还点、保险免赔、押金、三人行李空间和晚到取车规则。'},
      {id:'sanya-hotels',text:'核对四晚日期、三位成人、双床/加床费用、早餐人数、取消截止时间和行李寄存。'},
      {id:'sanya-island-id',text:'景区实名预约所用身份证与本人一致；订单二维码/短信离线保存。'}
    ]},
    {title:'个人随身',items:[
      {id:'sanya-shoes',text:'每人穿一双防滑、透气、已经磨合的步行鞋；岛上步道和海边都不穿新鞋。'},
      {id:'sanya-swim',text:'泳衣、速干衣、轻便拖鞋；海泳只在景区开放泳区且救生员允许时进行。'},
      {id:'sanya-sun',text:'防晒霜、帽子、墨镜、轻薄长袖；补涂并遮挡肩颈。'},
      {id:'sanya-rain',text:'折叠伞或轻便雨衣；西岛步道遇雨放慢脚步。'},
      {id:'sanya-health',text:'各自常用药、肠胃药、晕船用品（如平时需要）和个人健康用品。'},
      {id:'sanya-water',text:'可重复使用水瓶；海岛和雨林按天气补水。'}
    ]},
    {title:'三人共享与出行',items:[
      {id:'sanya-power',text:'充电宝、充电线、防水手机袋各自标记；按民航规定携带充电宝。'},
      {id:'sanya-map',text:'提前下载离线地图；三人互存航班、车辆救援和酒店订单信息。'},
      {id:'sanya-sea',text:'前一晚查看西岛官方船班和海况；亚龙湾下海仅限现场开放泳区，海棠湾不下海。'},
      {id:'sanya-share',text:'三人约定集合点、共享实时位置；夜间乘正规网约车并互相确认上车牌照。'},
      {id:'sanya-checkweather',text:'10月21日左右、出发前72小时及前一晚刷新天气、台风/暴雨预警和景区公告。'}
    ]}
  ];

  const plan = {
    id:'sanya-2026-10-three-friends',
    meta:{
      title:'三亚 10月28日—11月1日轻松海边五日游',
      shortTitle:'三亚五日',
      days:5,
      party:'3位女生（含一位长者）',
      startEnd:'三亚凤凰机场往返',
      distance:'亚龙湾海滩 + 大东海 + 西岛 + 市区免税城',
      intensity:'低到中等；海滩休息为主，西岛半日可按长者体力取消',
      budget:'酒店、租车和西岛票价待按订单核实；不含往返机票与购物',
      summary:'三人从西安飞抵三亚，含一位长者。10/28—30住亚龙湾海滩度假酒店两晚，安排一次下海；10/30—11/1住大东海普通型酒店两晚。只换一次酒店，海棠湾不下海，最后一天优先逛市区海旅免税城。',
      updatedAt:'2026-10-09',
      status:'计划版 · 航班时刻待补'
    },
    overview:{
      title:'亚龙湾下海度假，大东海轻松收尾',
      lede:'按“机场 → 亚龙湾海滩度假酒店（2晚）→ 大东海普通酒店（2晚）→ 市区免税城 → 机场”组织；全程只换一次酒店。',
      sections:[
        {label:'ROUTE',title:'每天一个主区域，长者可随时减项',copy:'10/28抵达后直接到亚龙湾入住休息；10/29以酒店海滩和下海为主；10/30换到大东海后休息；10/31西岛半日，按体力决定是否上岛；11/1最后一天安排免税购物并去机场。每日可查看当天驾车路线和餐食候选。'},
        {label:'STAY',title:'一段海滩高档酒店 + 一段普通酒店',copy:'10/28入住、10/30退房：亚龙湾海滩度假酒店连住2晚，优先确认步行到沙滩及三人入住；10/30入住、11/1退房：大东海普通型酒店连住2晚，优先电梯、停车/上下车方便和近餐饮。只搬一次行李。酒店片区仅用于路线规划，不构成商家推荐。'},
        {label:'SEASON',title:'下海看当天开放与海况',copy:'三亚十月底仍有强日照、短时降雨和海况变化的可能。游泳安排在亚龙湾，必须遵守当天开放泳区、救生员和现场告示；海棠湾不安排下海。带泳衣、防晒衣、遮阳用品和轻便雨具，出发前72小时复核天气。'},
        {label:'FOOD',title:'海南风味就近吃，不为网红店折返',copy:'重点尝椰子鸡、海南粉/抱罗粉、海鲜、椰子饭、糟粕醋和清补凉。海鲜先确认单价、重量和加工费；长者疲劳时直接选酒店周边或景区就地简餐。'},
        {label:'MAP',title:'逐日自驾路线与安全地图配置',copy:'公开副本不包含任何高德Key或安全码；默认地图配置失效时仍保留备用地图及外部导航入口。亚龙湾海滩日按步行/休息安排；西岛仅显示到码头的公路段，船程和岛上步行不伪装成道路。'},
      ],
      notice:{title:'返程时刻决定最后一天逛店方式',copy:'若11/1航班时间允许，先去市区海旅免税城（官方信息为10:00—22:00），再去机场；若上午或中午航班，就在凤凰机场免税店购物，不压缩值机和还车时间。航班、免税提货和营业时间出发前复核。'},
      compression:[
        {label:'抵达晚于17:30',copy:'10/28取消海边散步，直接入住、吃简餐；不要为了椰梦长廊赶夜路。'},
        {label:'10/29海滩未开放或海况差',copy:'不下海；改酒店泳池（确认救生员和水质公示）或在酒店休息，不临时改去海棠湾游泳。'},
        {label:'10/31长者疲劳、晕船或西岛停航',copy:'取消西岛，不追赶另一座岛；在大东海休息、短距离看海并按时回酒店。'},
        {label:'返程航班较早',copy:'保留10/30—31大东海住宿；11/1不去市区商场，改在凤凰机场免税店购物。'}
      ]
    },
    overviewMarkers:[
      {name:'三亚凤凰国际机场',lat:18.302,lng:109.412},
      {name:'亚龙湾海滩度假区',lat:18.232,lng:109.646},
      {name:'大东海住宿片区',lat:18.220,lng:109.515},
      {name:'西岛肖旗港码头',lat:18.238,lng:109.373},
      {name:'海旅免税城（近似位置）',lat:18.280,lng:109.512}
    ],
    days:[
      {
        id:'d1',label:'D1',date:'10月28日 · 周三',dateShort:'10/28',dateISO:'2026-10-28',title:'抵达三亚 → 亚龙湾海滩酒店',subtitle:'第一晚直接入住高档海滩酒店，不塞景点',
        route:'三亚凤凰机场 → 亚龙湾海滩度假住宿片区',
        drive:'机场至亚龙湾约35–50分钟作规划参考；取车、行李和实时路况另留缓冲',
        routeMode:'drive',
        routeStops:[
          {id:'d1-airport',name:'三亚凤凰国际机场',lat:18.302,lng:109.412,kind:'start',time:'航班落地',desc:'取行李、取车；先确认租车点接驳和车辆验车。',detail:'验车拍照记录轮胎、玻璃、油量/电量和已有划痕。',navigable:true},
          {id:'d1-stay',name:'亚龙湾海滨度假区',lat:18.232,lng:109.646,kind:'hotel',time:'入住',desc:'10/28入住，连住至10/30；选择步行可到沙滩、长者出入方便的高档酒店。',detail:'地图只标示亚龙湾区域，不指向具体商家或房间；确认三位成人入住、床型/加床、早餐、电梯、停车和取消政策。',locationPrecision:'area',navigable:false}
        ],
        driveLegs:[['d1-airport','d1-stay']],
        mealRefs:['d1a','d1b','d1c','d1d'],
        reminders:[{title:'首晚按落地时刻裁剪',copy:'取车或到酒店较晚就直接入住、就近简餐；不加景点，不压缩长者休息。'},{title:'海滩房型先核实',copy:'确认酒店到沙滩是否需过马路/乘接驳车，以及三位成人床型、早餐和电梯。'}],
        alternatives:['航班延误或长者疲劳：取消所有散步，直接入住休息。'],
        weather:{name:'亚龙湾',lat:18.232,lng:109.646,decision:'短期预报尚未进入可靠窗口；按炎热、强日照和阵雨可能准备，出发前72小时刷新。'}
      },
      {
        id:'d2',label:'D2',date:'10月29日 · 周四',dateShort:'10/29',dateISO:'2026-10-29',title:'亚龙湾海滩下海与度假休息',subtitle:'当天只做海边活动；长者随时可回房休息',
        route:'亚龙湾海滩酒店 → 亚龙湾开放泳区 → 酒店休息',
        drive:'酒店至海滩按实际步行或酒店接驳；不安排跨区自驾',
        routeMode:'local',
        routeStops:[
          {id:'d2-start',name:'亚龙湾海滩酒店片区',lat:18.232,lng:109.646,kind:'start',time:'睡醒后再出发',desc:'从酒店步行或乘接驳到公共海滩；准备泳衣、饮水和防晒。',detail:'地图点仅代表住宿片区；是否能下海以海滩当天开放泳区、救生员和现场告示为准。',locationPrecision:'area',navigable:false},
          {id:'d2-beach',name:'亚龙湾公共海滩 / 当日开放泳区',lat:18.230,lng:109.651,kind:'spot',time:'上午或下午择海况较稳时',desc:'安排一次下海和沙滩休息，游泳时长按体力自定，其他时段回酒店休息。',detail:'公共海滩具体开放范围、救生服务和海况以现场告示为准；如泳区关闭、风浪大或身体不适就不下海。海棠湾不安排任何下海活动。',navigable:true,scenic:{title:'亚龙湾弧形海岸与浅色沙滩',summary:'绵长沙滩和海湾弧线是这段高档海边住宿的主要价值；把时间留给海面、沙滩和休息，不再叠加雨林景区。',features:['弧形海湾','沙滩休息','开放泳区游泳'],priority:'当天唯一活动',stay:'按长者体力弹性安排',best:'服从当天海况和开放时段',condition:'下海仅在现场指定开放区域并听从救生员；天气与海况优先于原计划。',noteRefs:['xhsYalongBeach']}},
          {id:'d2-end',name:'亚龙湾海滩酒店片区',lat:18.232,lng:109.646,kind:'end',time:'下午 / 傍晚',desc:'回酒店冲洗、午休或使用酒店泳池；不赶晚间项目。',detail:'酒店泳池仅使用有救生员值守且公示水质信息的区域。',locationPrecision:'area',navigable:false}
        ],
        driveLegs:[],
        mealRefs:['d2a','d2b','d2c','d2d'],
        reminders:[{title:'游泳安全是硬条件',copy:'只在当天开放的指定泳区下海；警戒线外、无人值守或风浪警示时不游。'},{title:'长者休息优先',copy:'不规定连续游泳时长；准备遮阳、饮水和干衣，随时回酒店休息。'}],
        alternatives:['泳区关闭、海况不稳或长者状态不佳：取消海泳，改酒店泳池（确认救生员/水质公示）或室内休息；不去海棠湾下海。'],
        weather:{name:'亚龙湾海滩',lat:18.230,lng:109.651,decision:'海况和开放告示决定是否下水；出发前72小时及当天再次确认，短时强降雨或雷电时停止海边活动。'}
      },
      {
        id:'d3',label:'D3',date:'10月30日 · 周五',dateShort:'10/30',dateISO:'2026-10-30',title:'亚龙湾 → 大东海普通酒店',subtitle:'全程唯一一次换酒店；当天以转场和休息为主',
        route:'亚龙湾海滩酒店片区 → 大东海普通酒店片区',
        drive:'两住宿片区间按实时路况约40–60分钟作规划参考；不叠加远距离景点',
        routeMode:'drive',
        routeStops:[
          {id:'d3-start',name:'亚龙湾海滩酒店片区',lat:18.232,lng:109.646,kind:'start',time:'按退房时间',desc:'退房后直接开往大东海普通型酒店，确认行李和入住衔接。',detail:'出发前检查房卡、证件和行李；确认大东海酒店停车/上下车、寄存与入住时间。',locationPrecision:'area',navigable:false},
          {id:'d3-end',name:'大东海城市海湾片区',lat:18.220,lng:109.515,kind:'hotel',time:'入住后午休',desc:'10/30入住，连住两晚；下午以休息和附近短距离散步为主。',detail:'地图只标示大东海区域，不指定酒店。优先确认电梯、三人床型、停车/上下车方便、近餐饮；酒店不要求自带沙滩。',locationPrecision:'area',navigable:false}
        ],
        driveLegs:[['d3-start','d3-end']],
        mealRefs:['d3a','d3b','d3c','d3d'],
        reminders:[{title:'搬酒店日不要塞景点',copy:'只安排退房、开车、入住、午休和附近用餐；长者状态恢复后再决定是否短距离看海。'},{title:'两段住宿各住两晚',copy:'10/28—29亚龙湾海滩酒店；10/30—31大东海普通酒店，避免每日换房。'}],
        alternatives:['若前一晚下海后疲劳，可延后出发并提前联系酒店寄存行李；不因赶入住而压缩休息。'],
        weather:{name:'亚龙湾—大东海',lat:18.232,lng:109.646,decision:'转场当天带轻便雨具；遇大雨或拥堵就直接去酒店，不加户外点。'}
      },
      {
        id:'d4',label:'D4',date:'10月31日 · 周六',dateShort:'10/31',dateISO:'2026-10-31',title:'西岛半日海岛风景（可取消）',subtitle:'渔村与海岸为主；长者疲劳、晕船或停航就不登岛',
        route:'大东海酒店 → 肖旗港码头 →（船）西岛 →（船）码头 → 大东海酒店',
        drive:'大东海至肖旗港按实时路况约25–40分钟作规划参考；另加停车、候船和往返船程',
        routeMode:'drive',
        routeStops:[
          {id:'d4-start',name:'大东海普通酒店片区',lat:18.220,lng:109.515,kind:'start',time:'不必赶早；以船班为准',desc:'早餐后前往肖旗港码头；提前核实官方船班、购票与天气。',detail:'携带身份证、饮水、防晒和轻便换洗衣物；若长者不适、晕船或船班受天气影响，就取消上岛。',locationPrecision:'area',navigable:false},
          {id:'d4-pier',name:'西岛肖旗港码头 / 游客中心',lat:18.238,lng:109.373,kind:'transport',time:'上午（按官方船班）',desc:'市区至码头约25–30分钟，船程约10–15分钟；排队与船班留缓冲。',detail:'票价、营业时段与船班未在旅游局景点介绍页明确，出发前从西岛官网/官方售票页核对；不要按旧攻略价格预付。',reserve:'https://www.syxidao.com/',navigable:true,driveVia:true},
          {id:'d4-island',name:'西岛渔村与海岸步道',lat:18.240,lng:109.374,kind:'spot',time:'上岛后约2–3小时（可提前返程）',desc:'以渔村、艺术街区和近距离海景为主；少走路可考虑岛上电瓶车。',detail:'岛上以步行/电瓶车为主，电瓶车线路和费用以现场为准；这天不把游泳或水上项目列为必做。',locationPrecision:'area',navigable:false,scenic:{title:'渔村生活与海岸海岛风景',summary:'西岛把渔村、彩绘街区和近岸海景组合在一起；短线看村落与海岸即可，不必环岛打卡。',features:['渔村建筑','艺术街区','海岸步道与观景'],priority:'半日主景点',stay:'2–3小时，视长者体力裁剪',best:'晴天上午至午后',condition:'岛上需乘船；晕船、风浪、雷雨或身体不适时取消，海边不攀礁、不靠近浪线。',noteRefs:['xhsXidao']}},
          {id:'d4-end',name:'大东海普通酒店片区',lat:18.220,lng:109.515,kind:'end',time:'下午返回后休息',desc:'回酒店午休；不再加鹿回头或其他远点。',detail:'如船班延误，优先确保按时返程与休息；晚餐选酒店附近。',locationPrecision:'area',navigable:false}
        ],
        driveLegs:[['d4-start','d4-pier'],['d4-pier','d4-end']],
        mealRefs:['d4a','d4b','d4c','d4d'],
        reminders:[{title:'当天体力决定是否上岛',copy:'西岛不是硬性任务；长者疲劳、晕船或海况差就取消，不改去其他岛补行程。'},{title:'船票和电瓶车现场核对',copy:'仅用官方渠道核验票价、船班、最后返程船和电瓶车线路；不购买不清楚时长与退款规则的捆绑项目。'}],
        alternatives:['取消上岛：在大东海休息或短距离看海，按原酒店连住；不下海棠湾、不追另一座岛。'],
        weather:{name:'西岛—肖旗港',lat:18.238,lng:109.373,decision:'船班受风浪和天气影响；出发前一晚与当天早晨查看官方公告，身体状态优先于门票。'}
      },
      {
        id:'d5',label:'D5',date:'11月1日 · 周日',dateShort:'11/1',dateISO:'2026-11-01',title:'市区免税购物 → 三亚凤凰机场',subtitle:'最后一天保留免税购物；航班早则改机场免税店',
        route:'大东海普通酒店 → 海旅免税城（航班允许时） → 三亚凤凰国际机场',
        drive:'按实时路况规划；免税城停留、还车及值机时间须留足缓冲',
        routeMode:'drive',
        routeStops:[
          {id:'d5-start',name:'大东海普通酒店片区',lat:18.220,lng:109.515,kind:'start',time:'按航班倒推',desc:'退房、带好全部行李；确认免税提货方式与租车还车点。',detail:'路线点为住宿片区，不指向具体酒店。购物需本人有效证件和离岛航班信息；航班较早时跳过市区店，直接去机场免税店。',locationPrecision:'area',navigable:false},
          {id:'d5-mall',name:'海旅免税城（市区，近似地图点）',lat:18.280,lng:109.512,kind:'spot',time:'10:00起；仅在航班时间充裕时',desc:'市区免税购物与简餐；官方页面列营业时间10:00–22:00。',detail:'地址为三亚市吉阳区迎宾路303号。营业、行李寄存、购买资格和提货流程在出发当天再次确认；按本人证件和实际离岛航班购物。地图坐标为片区近似点，请在高德按“海旅免税城”POI导航。',reserve:'https://www.hltmsp.com/index/member/contact',navigable:true,driveVia:true},
          {id:'d5-airport',name:'三亚凤凰国际机场',lat:18.302,lng:109.412,kind:'end',time:'按航司要求提前抵达',desc:'还车、值机与安检后乘机返回西安。',detail:'按照航空公司值机截止时间和租车点要求倒推；市区购物后不要压缩机场缓冲。',navigable:true}
        ],
        driveLegs:[['d5-start','d5-mall','d5-airport']],
        mealRefs:['d5a','d5b','d5c','d5d'],
        reminders:[{title:'航班时刻决定逛店方式',copy:'下午/晚间航班且车程与值机缓冲充足时去市区海旅免税城；早班或时间紧就去凤凰机场免税店。'},{title:'本人证件与离岛行程',copy:'购物、付款和提货按本人身份及离岛航班规则办理；保存订单和航班信息。'}],
        alternatives:['航班较早、路况不确定或购物排队过长：放弃市区免税城，直接机场并在隔离区免税店购物。'],
        weather:{name:'三亚—凤凰机场',lat:18.302,lng:109.412,decision:'返程当天不安排户外景点；如遇暴雨或道路预警，提前出发并联系租车门店调整还车。'}
      }
    ],
    packingGuide:[
      {title:'穿衣判断｜10月底规划气候，不是逐日预报',note:'三亚高温、强紫外线；10月底仍可能受阵雨/热带气旋影响。约10/21刷新7日预报，10/25前后和出发前一晚再复核。',items:[
        {name:'日间衣物',quantity:'每人3–4套速干/透气衣物',note:'短袖、薄长裤或裙装；海边和岛上用速干材质，带一件薄长袖防晒。'},
        {name:'防晒',quantity:'每人一套',note:'帽子、墨镜、防晒霜；海边增加防晒衣，按说明补涂。'},
        {name:'雨天与鞋',quantity:'每人一双主鞋 + 轻便拖鞋',note:'透气防滑运动鞋走西岛步道；轻便雨衣或折叠伞。'},
        {name:'泳衣与换洗',quantity:'每人1套泳衣 + 1套速干换洗',note:'计划在亚龙湾下海；按当天开放泳区和海况决定是否下水，海棠湾不下海。'}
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
        {id:'shop-sun',name:'防晒霜、帽子、墨镜',quantity:'每人1套',priority:'必备',note:'海边和岛上曝晒时间较长。'},
        {id:'shop-shoes',name:'防滑步行鞋与轻便拖鞋',quantity:'每人各1双',priority:'必备',note:'西岛步道或雨后海边穿防滑鞋。'},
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
      {id:'trip-flight-time',text:'补全10/28到达时刻和11/1起飞时刻，决定接车时间及最后一天市区/机场免税店安排。'},
      {id:'trip-hotel-plan',text:'预订10/28—30亚龙湾海滩高档酒店2晚、10/30—11/1大东海普通酒店2晚；核对长者出入、三人床型/加床、电梯、早餐和停车。'},
      {id:'trip-rental',text:'确认租车取车在机场/接驳点、还车地点、保险、押金、燃油/电量、停车费及三人行李空间。'},
      {id:'trip-wuzhizhou',text:'10/30晚查看西岛官方船班、海况与门船票/电瓶车信息；长者状态合适再决定是否上岛。'},
      {id:'trip-weather',text:'10/21左右开始看预报；10/25前后和出发前72小时、前一晚复核天气与台风预警。'},
      {id:'trip-seafood',text:'吃海鲜先确认单价、计量单位、加工费和总价，保存菜单/电子账单。'}
    ]}],
    reservations:[
      {status:'已出票后复核',title:'西安 → 三亚 / 三亚 → 西安航班',copy:'把实际到达、起飞时刻填入本计划。11/1若航班较早，直接去凤凰机场免税店；航班时间充裕再安排市区海旅免税城。',url:'https://www.csair.com/'},
      {status:'尽快预订',title:'四晚住宿：亚龙湾海滩高档酒店 + 大东海普通酒店',copy:'10/28—30亚龙湾海滩酒店连住2晚；10/30—11/1大东海普通酒店连住2晚，只换一次酒店。确认海滩步行可达、长者出入、电梯、三人床型/加床、早餐人数、停车、取消期限和总价。住宿片区仅作路线参考，不指定商家。'},
      {status:'提前确认',title:'机场租车与自驾',copy:'确认取还车点、取车接驳、保险免赔、押金、车辆空间和晚到规则。三亚景区停车及路况当天在高德核查；不建议把未确认的免费停车作为预算前提。',url:'https://www.zuche.com/'},
      {status:'海况与体力合适再订',title:'西岛半日游与往返船票',copy:'旅游局介绍市区至肖旗港约25–30分钟、船程约10–15分钟，岛上步行/电瓶车为主；票价、船班、开放时段和电瓶车费用须从西岛官方渠道临行核验。晕船、疲劳或停航就取消。',url:'https://www.syxidao.com/'},
      {status:'当天现场确认',title:'亚龙湾海滩下海',copy:'下海安排在亚龙湾；只进入当天开放且有现场安全管理的指定泳区。海棠湾不安排下海。遇关闭、风浪、雷电或身体不适就取消。',url:'https://www.visitsanya.com/zh/%E8%A1%8C%E7%A8%8B%E8%A7%84%E5%88%92/%E6%97%85%E8%A1%8C%E6%8C%87%E5%8D%97/%E5%AE%9E%E7%94%A8%E9%94%A6%E5%9B%8A/%E9%A5%AE%E7%94%A8%E6%B0%B4%E3%80%81%E6%B3%B3%E6%B1%A0%E5%8D%AB%E7%94%9F%E4%B8%8E%E6%B5%B7%E6%B4%8B%E5%AE%89%E5%85%A8%E9%A1%BB%E7%9F%A5'},
      {status:'返程日按航班安排',title:'海旅免税城（市区）',copy:'官方信息列地址迎宾路303号、营业10:00–22:00。只有时间允许且仍能留足机场、还车和值机缓冲时才去；早班机改在凤凰机场免税店购物。购物前核实本人证件、航班信息、寄存和提货规则。',url:'https://www.hltmsp.com/index/member/contact'},
      {status:'预约餐位可选',title:'三亚市区海鲜 / 海南菜',copy:'不固定指定商家；若前往新民街，现场核价再点菜。长途景点日优先园内或住宿区就近吃，排队超过20分钟换备选。',url:'https://www.visitsanya.com/zh/%E6%8E%A2%E7%B4%A2%E4%B8%89%E4%BA%9A/%E5%AF%BB%E5%91%B3%E9%A3%9F'}
    ],
    budget:{
      scope:'三人合计',
      note:'规划占位，不含往返机票和购物；两家酒店按订单核价，西岛门船票/岛上交通待官方出票信息确认。',
      rows:[
        {name:'亚龙湾海滩高档酒店 2晚',amount:'约¥2,000–6,000（规划占位）',basis:'仅作预算规划，不是报价；按日期、临海程度、三人房型、早餐和取消政策实时核价。'},
        {name:'大东海普通酒店 2晚',amount:'约¥600–1,800（规划占位）',basis:'仅作预算规划，不是报价；按日期、三人入住、早餐、电梯和停车条件实时核价。'},
        {name:'租车 4–5天',amount:'约¥1,000–2,000',basis:'仅作预算占位；以机场取还、保险、车型及订单实际价格为准。'},
        {name:'燃油/停车/接驳',amount:'以租车和出行当天为准',basis:'路线为机场、亚龙湾、大东海、肖旗港及机场；停车、路况和租车点接驳未锁定。'},
        {name:'西岛门船票 / 岛上交通',amount:'官方实时核价',basis:'当前公开景点介绍未列具体票价与当日船班，不把旧票价写成保证价格；水上项目另计且非必做。'},
        {name:'餐饮',amount:'约¥1,800–3,600',basis:'三人5天按每人每天约¥120–240规划；酒店餐厅、海鲜选择会显著改变支出。'}
      ],
      total:'待酒店、租车和西岛票价确认后更新',
      totalNote:'三人合计预算暂不锁死；住宿价格是规划占位，西岛门船票与岛上交通需按官方订单补入，不含机票、购物和自选水上项目。',
      note2:'预算区间不是商家报价。'
    },
    sourceIds:['xidao','dadonghai','seaSafety','dutyfree','customs','sanyaFood','sanyaMenu','climate','forecast','xhs','amap']
  };

  window.TRIP_SHARED = Object.freeze({
    researchDate:'2026-10-09',
    itineraryUpdatedAt:'2026-10-09',
    meals:meals,
    scenicNotes:scenicNotes,
    checklist:checklist,
    sources:sources,
    commonSourceIds:['amap','forecast']
  });
  window.TRIP_PLANS = Object.freeze([plan]);
}());
