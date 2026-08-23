(function () {
  'use strict';

  const PLANS = window.TRIP_PLANS || [];
  const SHARED = window.TRIP_SHARED || {};
  const MEALS = SHARED.meals || {};
  const SCENIC_NOTES = SHARED.scenicNotes || {};
  const RESEARCH_DATE = SHARED.researchDate || '2026-07-14';
  const ITINERARY_UPDATED_AT = SHARED.itineraryUpdatedAt || RESEARCH_DATE;
  const VALID_PRIMARY = new Set(['overview', 'itinerary', 'prep']);
  const VALID_DAY_PANEL = new Set(['route', 'meals']);
  const VALID_PREP = new Set(['weather', 'checklist', 'shopping', 'reservations', 'budget', 'sources']);
  const PLAN_ALIASES = Object.freeze({});
  const WEATHER_CACHE_MS = 30 * 60 * 1000;
  const MAP_COLLAPSE_KEY = 'trip-guide:v1:map-collapsed';
  const WEATHER_DAILY_FIELDS = [
    'weather_code', 'temperature_2m_max', 'temperature_2m_min',
    'apparent_temperature_max', 'apparent_temperature_min',
    'precipitation_probability_max', 'precipitation_sum',
    'wind_speed_10m_max', 'wind_gusts_10m_max', 'uv_index_max'
  ];

  const els = {};
  let currentState = null;
  let navRegistry = new Map();
  const memoryStorage = new Map();
  let hasRendered = false;
  let weatherController = null;
  let weatherRequestSerial = 0;

  function storageGet(key) {
    try {
      const value = window.localStorage.getItem(key);
      return value === null ? (memoryStorage.get(key) ?? null) : value;
    } catch (_) { return memoryStorage.get(key) ?? null; }
  }
  function storageSet(key, value) {
    memoryStorage.set(key, String(value));
    try { window.localStorage.setItem(key, String(value)); } catch (_) { /* Memory-only fallback for restricted file origins. */ }
  }
  function storageRemove(key) {
    memoryStorage.delete(key);
    try { window.localStorage.removeItem(key); } catch (_) { /* Memory-only fallback for restricted file origins. */ }
  }

  function escapeHTML(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function money(value) { return escapeHTML(value || '以现场为准'); }
  function dayNavLabel(day) { return day.dateShort ? `${day.label} ${day.dateShort}` : day.label; }
  function dayIndexLabel(day) { return day.date ? `${day.label} · ${day.date}` : day.label; }
  function planById(id) {
    const resolved = PLAN_ALIASES[id] || id;
    return PLANS.find(plan => plan.id === resolved);
  }
  function mealById(id) { return MEALS[id]; }
  function navHash(value) { return value.startsWith('#') ? value : `#${value}`; }
  function go(hash) { window.location.hash = navHash(hash); }
  function lastDayKey(plan) { return `trip-guide:v1:last-day:${plan.id}`; }
  function planCompletionDate(plan) {
    const dates = (plan.days || []).map(day => day.dateISO).filter(Boolean).sort();
    return dates.length ? dates[dates.length - 1] : '';
  }
  function isPlanComplete(plan) {
    const completedAt = planCompletionDate(plan);
    return Boolean(completedAt && isoDayDifference(completedAt, localTodayISO()) < 0);
  }
  function planTimeLabel(plan) {
    if (!isPlanComplete(plan)) return plan.meta.durationLabel || `${plan.meta.days}天`;
    const datedDays = (plan.days || []).filter(day => day.dateISO);
    const first = datedDays[0];
    const last = datedDays[datedDays.length - 1];
    const range = first && last ? `${first.dateShort || first.dateISO}–${last.dateShort || last.dateISO}` : '';
    return [range, `${plan.meta.days}天`, '已完成'].filter(Boolean).join(' · ');
  }
  function preferredDay(plan) {
    const today = localTodayISO();
    const todayDay = (plan.days || []).find(day => day.dateISO === today);
    if (todayDay) return todayDay;
    const storedId = storageGet(lastDayKey(plan));
    return (plan.days || []).find(day => day.id === storedId) || plan.days[0];
  }
  function prepDefaultForPlan(plan) {
    if (isPlanComplete(plan)) return 'sources';
    return (plan.days || []).some(day => day.dateISO && day.weather) ? 'weather' : 'checklist';
  }

  function validateData() {
    const errors = [];
    const planIds = new Set();
    const mealIds = new Set();
    const coordOkay = item => Number.isFinite(Number(item?.lat)) && Number.isFinite(Number(item?.lng));

    Object.entries(MEALS).forEach(([key, meal]) => {
      if (!meal?.id || meal.id !== key || mealIds.has(meal.id)) errors.push(`餐厅 ID 重复或与目录键不一致：${key}`);
      mealIds.add(meal?.id || key);
      if (!coordOkay(meal)) errors.push(`餐厅 ${key} 坐标无效`);
    });

    Object.entries(SCENIC_NOTES).forEach(([key, note]) => {
      if (!note?.id || note.id !== key) errors.push(`景观笔记 ID 与目录键不一致：${key}`);
      if (!note?.title || !note?.url || !/^https:\/\/(?:www\.)?xiaohongshu\.com\//.test(note.url)) {
        errors.push(`景观笔记 ${key} 缺少标题或有效的小红书链接`);
      }
    });

    PLANS.forEach(plan => {
      if (!plan.id || planIds.has(plan.id)) errors.push(`旅行计划 ID 重复或缺失：${plan.id || '空'}`);
      planIds.add(plan.id);
      if (!Array.isArray(plan.days) || !plan.days.length) errors.push(`${plan.id} 没有每日行程`);
      if (Number(plan.meta?.days) !== (plan.days || []).length) errors.push(`${plan.id} 的 meta.days 与实际天数不一致`);
      [...(plan.mapSegments || []), ...(plan.railSegments || [])].forEach((segment,index) => {
        if (!Array.isArray(segment) || segment.length < 2 || segment.some(point => !coordOkay(point))) {
          errors.push(`${plan.id} 的地图分段 ${index + 1} 无效`);
        }
      });
      const dayIds = new Set();
      const weatherDates = new Set();
      const planStopIds = new Set();
      (plan.days || []).forEach(day => {
        if (!day.id || dayIds.has(day.id)) errors.push(`${plan.id} 的日期 ID 重复：${day.id}`);
        dayIds.add(day.id);
        if (day.dateISO || day.weather) {
          if (!/^\d{4}-\d{2}-\d{2}$/.test(day.dateISO || '')) errors.push(`${plan.id}/${day.id} 天气日期无效`);
          if (!coordOkay(day.weather) || !day.weather?.name) errors.push(`${plan.id}/${day.id} 天气地点无效`);
          if (weatherDates.has(day.dateISO)) errors.push(`${plan.id} 的天气日期重复：${day.dateISO}`);
          weatherDates.add(day.dateISO);
        }
        if (!Array.isArray(day.routeStops) || day.routeStops.length < 2) errors.push(`${plan.id}/${day.id} 路线点不足`);
        const stopIds = new Set();
        (day.routeStops || []).forEach(stop => {
          if (!stop.id || stopIds.has(stop.id)) errors.push(`${plan.id}/${day.id} 路线点 ID 重复：${stop.id}`);
          stopIds.add(stop.id);
          if (planStopIds.has(stop.id)) errors.push(`${plan.id} 内路线点 ID 重复：${stop.id}`);
          planStopIds.add(stop.id);
          if (!coordOkay(stop)) errors.push(`${plan.id}/${day.id}/${stop.id} 坐标无效`);
          if (stop.kind === 'meal') errors.push(`${plan.id}/${day.id}/${stop.id} 餐厅不能进入 routeStops`);
          (stop.scenic?.noteRefs || []).forEach(ref => {
            if (!SCENIC_NOTES[ref]) errors.push(`${plan.id}/${day.id}/${stop.id} 引用了不存在的景观笔记：${ref}`);
          });
        });
        const stopById = new Map((day.routeStops || []).map(stop => [stop.id, stop]));
        if (Array.isArray(day.driveLegs) && day.driveLegs.length) {
          day.driveLegs.forEach((leg,index) => {
            if (!Array.isArray(leg) || leg.length < 2) {
              errors.push(`${plan.id}/${day.id} 的驾车分段 ${index + 1} 节点不足`);
              return;
            }
            leg.forEach(id => {
              if (!stopById.has(id)) errors.push(`${plan.id}/${day.id} 的驾车分段引用了不存在的路线点：${id}`);
            });
          });
        } else if (day.routeMode === 'mixed') {
          const drivingStops = (day.driveStopIds || []).map(id => stopById.get(id)).filter(Boolean);
          const railStops = (day.railStopIds || []).map(id => stopById.get(id)).filter(Boolean);
          if (drivingStops.length < 2) errors.push(`${plan.id}/${day.id} 混合交通日缺少驾车节点`);
          if (railStops.length < 2) errors.push(`${plan.id}/${day.id} 混合交通日缺少铁路节点`);
          [...(day.driveStopIds || []), ...(day.railStopIds || []), ...(day.transferStopIds || [])].forEach(id => {
            if (!stopById.has(id)) errors.push(`${plan.id}/${day.id} 混合交通引用了不存在的路线点：${id}`);
          });
        } else if (!['rail','local'].includes(day.routeMode)) {
          const drivingStops = (day.routeStops || []).filter((stop,index,list) => (
            index === 0 || index === list.length - 1 || stop.driveVia === true || !['stop','supply'].includes(stop.kind)
          ));
          if (drivingStops.length < 2) errors.push(`${plan.id}/${day.id} 没有足够的驾车规划节点`);
        }
        if (!Array.isArray(day.mealRefs) || day.mealRefs.length < 3 || day.mealRefs.length > 5) {
          errors.push(`${plan.id}/${day.id} 必须配置 3–5 家餐食候选`);
        }
        (day.mealRefs || []).forEach(ref => {
          if (!mealIds.has(ref)) errors.push(`${plan.id}/${day.id} 引用了不存在的餐厅：${ref}`);
          else if (!coordOkay(MEALS[ref])) errors.push(`餐厅 ${ref} 坐标无效`);
        });
      });
      const shoppingIds = new Set();
      (plan.shoppingList || []).forEach(group => (group.items || []).forEach(item => {
        if (!item.id || shoppingIds.has(item.id)) errors.push(`${plan.id} 的采购项 ID 重复或缺失：${item.id || '空'}`);
        shoppingIds.add(item.id);
      }));
    });
    return errors;
  }

  function parseHash() {
    const raw = decodeURIComponent((window.location.hash || '#routes').replace(/^#/, ''));
    const parts = raw.split('/').filter(Boolean);
    if (parts[0] !== 'plan') return { view: 'routes' };
    const plan = planById(parts[1]);
    if (!plan) return { view: 'routes' };
    const primary = VALID_PRIMARY.has(parts[2]) ? parts[2] : 'overview';
    const state = { view: 'plan', plan, primary };
    if (primary === 'itinerary') {
      state.day = plan.days.find(day => day.id === parts[3]) || preferredDay(plan);
      state.dayPanel = VALID_DAY_PANEL.has(parts[4]) ? parts[4] : 'route';
    }
    if (primary === 'prep') {
      state.prep = VALID_PREP.has(parts[3]) ? parts[3] : prepDefaultForPlan(plan);
    }
    return state;
  }

  function renderLibrary() {
    MapManager.suspend();
    els.planShell.hidden = true;
    els.routeLibrary.hidden = false;
    document.title = '旅行攻略工作台';
    els.routeLibrary.innerHTML = `
      <div class="library-hero">
        <div>
          <h1 class="library-title" id="library-title">选一条适合此刻的路。</h1>
        </div>
        <div>
          <p class="library-lede">从路线库选择一份旅行计划，查看地图、每日节点、天气穿衣、清单、预约、景色笔记、餐食和预算。模板中的青甘路线仅作为完整案例。</p>
          <p class="library-note">餐厅调研：${escapeHTML(RESEARCH_DATE)} · 行程最后更新：${escapeHTML(ITINERARY_UPDATED_AT)} · 住宿仅标城市或片区，不含具体商家推荐</p>
        </div>
      </div>
      <div class="plan-grid">
        ${PLANS.map(plan => {
          const complete = isPlanComplete(plan);
          const target = `#plan/${escapeHTML(plan.id)}/overview`;
          return `
          <a class="plan-card${complete ? ' is-complete' : ''}" href="${target}" data-nav="${target}">
            <div class="plan-card-top">
              <span class="plan-card-status"><span aria-hidden="true"></span>${escapeHTML(complete ? '旅程已完成' : (plan.meta.status || '路线方案'))}</span>
              <span class="plan-card-arrow" aria-hidden="true">→</span>
            </div>
            <div class="plan-card-copy">
              <h2>${escapeHTML(plan.meta.title)}</h2>
              <p>${escapeHTML(plan.meta.summary)}</p>
            </div>
            <div class="plan-card-footer">
              <div class="plan-card-meta">
                <span>${escapeHTML(planTimeLabel(plan))}</span>
                ${plan.meta.party ? `<span>${escapeHTML(plan.meta.party)}</span>` : ''}
                <span>${escapeHTML(plan.meta.intensity)}</span>
                <span>${escapeHTML(plan.meta.budget)}</span>
              </div>
              <span class="plan-card-cta">查看路线</span>
            </div>
          </a>`;
        }).join('')}
      </div>`;
  }

  function planRoot(plan) { return `#plan/${plan.id}`; }

  function renderPlanFrame(state) {
    const { plan, primary } = state;
    els.routeLibrary.hidden = true;
    els.planShell.hidden = false;
    els.planShell.classList.toggle('prep-mode', primary === 'prep');
    els.mapColumn.hidden = primary === 'prep';
    document.title = `${plan.meta.title} · 旅行攻略工作台`;

    const complete = isPlanComplete(plan);
    els.planHeader.classList.toggle('is-compact', primary !== 'overview');
    els.planHeader.innerHTML = `
      <div class="plan-header-row">
        <div>
          <h1 class="plan-title">${escapeHTML(plan.meta.title)}</h1>
          ${primary === 'overview' ? `<p class="plan-subtitle">${escapeHTML(plan.meta.summary)}</p>` : ''}
        </div>
        <div class="plan-header-meta">
          <span class="plan-status${complete ? ' is-complete' : ''}"><span aria-hidden="true"></span>${escapeHTML(complete ? '旅程已完成' : (plan.meta.status || '路线方案'))}</span>
          <span>${escapeHTML(planTimeLabel(plan))}</span>
        </div>
      </div>`;

    const defaultDay = preferredDay(plan);
    const primaryItems = [
      ['overview', '总览'],
      ['itinerary', '每日行程'],
      ['prep', complete ? '行程资料' : '行前准备']
    ];
    const prepDefault = prepDefaultForPlan(plan);
    els.primaryNav.innerHTML = primaryItems.map(([key, label]) => `
      <button type="button" data-nav="${planRoot(plan)}/${key}${key === 'itinerary' ? `/${defaultDay.id}/route` : key === 'prep' ? `/${prepDefault}` : ''}" ${primary === key ? 'aria-current="page"' : ''}>${label}</button>`).join('');

    if (primary === 'itinerary') {
      storageSet(lastDayKey(plan), state.day.id);
      els.secondaryNav.hidden = false;
      els.secondaryNav.innerHTML = ['route', 'meals'].map(key => `
        <button type="button" data-nav="${planRoot(plan)}/itinerary/${state.day.id}/${key}" aria-pressed="${state.dayPanel === key}">${key === 'route' ? '行程' : '餐食'}</button>`).join('');
      els.dayNav.hidden = false;
      els.dayNav.innerHTML = plan.days.map(day => `
        <button type="button" data-nav="${planRoot(plan)}/itinerary/${day.id}/${state.dayPanel}" aria-label="${escapeHTML(`${dayNavLabel(day)} ${day.title}`)}" ${state.day.id === day.id ? 'aria-current="date"' : ''}><span class="day-nav-label">${escapeHTML(day.label)}</span>${day.dateShort ? `<span class="day-nav-date">${escapeHTML(day.dateShort)}</span>` : ''}</button>`).join('');
    } else if (primary === 'prep') {
      els.secondaryNav.hidden = false;
      const hasWeather = (plan.days || []).some(day => day.dateISO && day.weather);
      const hasShopping = Array.isArray(plan.shoppingList) && plan.shoppingList.length;
      const prepItems = [
        ['weather','天气',hasWeather],
        ['checklist','Checklist',true],
        ['shopping','行李采购',hasShopping],
        ['reservations','预约',true],
        ['budget','预算',true],
        ['sources','资料来源',true]
      ].filter(([, , visible]) => visible);
      els.secondaryNav.innerHTML = prepItems.map(([key,label]) => `
        <button type="button" data-nav="${planRoot(plan)}/prep/${key}" aria-pressed="${state.prep === key}">${label}</button>`).join('');
      els.dayNav.hidden = true;
      els.dayNav.innerHTML = '';
    } else {
      els.secondaryNav.hidden = true;
      els.secondaryNav.innerHTML = '';
      els.dayNav.hidden = true;
      els.dayNav.innerHTML = '';
    }

    if (primary === 'overview') renderOverview(plan);
    if (primary === 'itinerary') renderItinerary(plan, state.day, state.dayPanel);
    if (primary === 'prep') renderPrep(plan, state.prep);

    if (primary === 'prep') MapManager.suspend();
    else {
      window.requestAnimationFrame(() => {
        MapManager.resize();
        MapManager.render(plan, state.day || null, state.dayPanel || 'route');
      });
    }
    window.requestAnimationFrame(() => {
      revealActiveNav(els.primaryNav);
      revealActiveNav(els.secondaryNav);
      revealActiveNav(els.dayNav);
    });
  }

  function contentHead(_kicker, title, subtitle, _index) {
    return `<header class="content-head">
      <div><h2>${escapeHTML(title)}</h2>${subtitle ? `<p>${escapeHTML(subtitle)}</p>` : ''}</div>
    </header>`;
  }

  function renderOverview(plan) {
    els.viewContent.innerHTML = `
      ${contentHead('ROUTE OVERVIEW', plan.overview.title, plan.overview.lede, '总览')}
      <div class="stats-grid">
        ${[
          ['行程结构', planTimeLabel(plan)],
          ['里程', plan.meta.distance],
          ['驾驶强度', plan.meta.intensity],
          ['团队预算', plan.meta.budget]
        ].map(([label,value]) => `<div class="stat"><span class="stat-label">${escapeHTML(label)}</span><div class="stat-value">${escapeHTML(value)}</div></div>`).join('')}
      </div>
      <div class="disclosure-note"><strong>住宿信息说明</strong><span>所有住宿节点只标示城市或城区片区，不推荐具体酒店、民宿或预订平台。请自行比价，并复核停车、取消和入住政策。</span></div>
      ${plan.overview.sections.map(section => `
        <section class="editorial-grid">
          <div class="section-label">${escapeHTML(section.label)}</div>
          <div class="section-copy"><h3>${escapeHTML(section.title)}</h3><p>${escapeHTML(section.copy)}</p></div>
        </section>`).join('')}
      ${plan.overview.notice ? `<div class="notice"><strong>${escapeHTML(plan.overview.notice.title)}</strong>${escapeHTML(plan.overview.notice.copy)}</div>` : ''}
      ${plan.flexDay ? `<section class="editorial-grid flex-day"><div class="section-label">FLOATING DAY</div><div class="section-copy"><h3>${escapeHTML(plan.flexDay.title)}</h3><p>${escapeHTML(plan.flexDay.copy)}</p><div class="compression-list">${(plan.flexDay.options || []).map(item => `<div class="compression-row"><strong>${escapeHTML(item.place)}</strong><span>${escapeHTML(item.use)}</span></div>`).join('')}</div></div></section>` : ''}
      ${plan.overview.compression ? `<section class="editorial-grid"><div class="section-label">DURATION</div><div class="section-copy"><h3>如果必须压缩</h3><div class="compression-list">${plan.overview.compression.map(item => `<div class="compression-row"><strong>${escapeHTML(item.label)}</strong><span>${escapeHTML(item.copy)}</span></div>`).join('')}</div></div></section>` : ''}`;
  }

  function typeLabel(kind) {
    return ({ start:'出发', transport:'交通', rail:'铁路', stop:'休息', spot:'景点', hotel:'住宿', supply:'补给', end:'抵达' })[kind] || '行程';
  }

  function registerNav(item) {
    const key = `${item.id}-${navRegistry.size + 1}`;
    navRegistry.set(key, item);
    return key;
  }

  function navigationButton(item, label = '导航') {
    const key = registerNav(item);
    return `<button class="text-action primary" type="button" data-open-nav="${escapeHTML(key)}">${escapeHTML(label)}</button>`;
  }

  function amapLocationUrl(item) {
    const keyword = `${item.city ? `${item.city} ` : ''}${item.name}`;
    if (item.locationPrecision === 'area' || item.navigable === false) {
      return `https://uri.amap.com/search?keyword=${encodeURIComponent(keyword)}&view=map&callnative=1&src=trip-guide-studio`;
    }
    return `https://uri.amap.com/marker?position=${item.lng},${item.lat}&name=${encodeURIComponent(item.name)}&coordinate=wgs84&callnative=1&src=trip-guide-studio`;
  }

  function renderScenicBrief(stop) {
    const scenic = stop.scenic;
    if (!scenic) return '';
    const notes = (scenic.noteRefs || []).map(id => SCENIC_NOTES[id]).filter(Boolean);
    const facts = [
      scenic.priority ? `<span><b>定位</b>${escapeHTML(scenic.priority)}</span>` : '',
      scenic.stay ? `<span><b>停留</b>${escapeHTML(scenic.stay)}</span>` : '',
      scenic.best ? `<span><b>更好看</b>${escapeHTML(scenic.best)}</span>` : ''
    ].filter(Boolean).join('');
    const access = [
      scenic.address ? `<span><b>位置</b>${escapeHTML(scenic.address)}</span>` : '',
      scenic.ticket ? `<span><b>门票</b>${escapeHTML(scenic.ticket)}</span>` : '',
      scenic.hours ? `<span><b>开放</b>${escapeHTML(scenic.hours)}</span>` : ''
    ].filter(Boolean).join('');
    return `<section class="scenic-brief" aria-label="${escapeHTML(stop.name)}景观说明">
      <h4>${escapeHTML(scenic.title || '这里特别在哪里')}</h4>
      <p class="scenic-summary">${escapeHTML(scenic.summary)}</p>
      ${(scenic.features || []).length ? `<div class="scenic-features">${scenic.features.map(item => `<span>${escapeHTML(item)}</span>`).join('')}</div>` : ''}
      ${facts ? `<div class="scenic-facts">${facts}</div>` : ''}
      ${access ? `<div class="scenic-access">${access}</div>` : ''}
      ${scenic.condition ? `<p class="scenic-condition"><strong>现场判断：</strong>${escapeHTML(scenic.condition)}</p>` : ''}
      <div class="action-row scenic-actions"><a class="text-action primary" href="${escapeHTML(amapLocationUrl(stop))}" target="_blank" rel="noopener">高德地图</a>${scenic.officialUrl ? `<a class="text-action" href="${escapeHTML(scenic.officialUrl)}" target="_blank" rel="noopener">${escapeHTML(scenic.officialLabel || '票务/开放信息')}</a>` : ''}</div>
      ${notes.length ? `<div class="scenic-notes"><div class="scenic-notes-head"><strong>小红书实景笔记 / 检索</strong><span>笔记看构图，检索看近期实况；都不代替官方开放信息</span></div>${notes.map(note => `
        <a class="scenic-note" href="${escapeHTML(note.url)}" target="_blank" rel="noopener noreferrer">
          <span class="scenic-note-platform">${note.kind === 'search' ? '小红书\n搜索' : '小红书\n笔记'}</span>
          <span class="scenic-note-copy"><strong>${escapeHTML(note.title)}</strong><small>${escapeHTML([note.author, note.publishedAt ? `发布 ${note.publishedAt}` : '', note.researchedAt ? `调研 ${note.researchedAt}` : ''].filter(Boolean).join(' · '))}</small><em>${escapeHTML(note.showcase || '')}</em></span>
          <span class="scenic-note-arrow" aria-hidden="true">${note.kind === 'search' ? '搜索' : '↗'}</span>
        </a>`).join('')}</div>` : scenic.noteSearch ? `<div class="notice"><strong>小红书实景笔记待补</strong>建议搜索：${escapeHTML(scenic.noteSearch)}。找到近期、具体且可核对的代表笔记后，再写入直达链接。</div>` : ''}
    </section>`;
  }

  function renderItinerary(plan, day, panel) {
    navRegistry = new Map();
    const header = contentHead('DAILY PLAN', day.title, day.subtitle, dayIndexLabel(day));
    const travelLabel = day.routeMode === 'rail' ? '交通估算' : day.routeMode === 'local' ? '市内机动' : day.routeMode === 'mixed' ? '铁路 + 自驾' : '驾驶估算';
    const drive = `<div class="drive-strip"><div><span>今日路线</span><strong>${escapeHTML(day.route)}</strong></div><div><span>${travelLabel}</span><strong>${escapeHTML(day.drive)}</strong></div></div>`;
    const notices = (day.reminders || []).map(item => `<div class="notice"><strong>${escapeHTML(item.title)}</strong>${escapeHTML(item.copy)}</div>`).join('');
    els.viewContent.innerHTML = panel === 'route'
      ? `${header}${drive}${notices}<div class="timeline">${day.routeStops.map((stop,index) => `
          <article class="stop-row">
            <time class="stop-time">${escapeHTML(stop.time)}</time>
            <div class="stop-rail"><span class="stop-number">${String(index + 1).padStart(2,'0')}</span></div>
            <div class="stop-card">
              <h3>${escapeHTML(stop.name)}<span class="stop-type">${escapeHTML(typeLabel(stop.kind))}</span></h3>
              <p>${escapeHTML(stop.desc)}</p>
              ${stop.detail ? `<p class="detail-copy">${escapeHTML(stop.detail)}</p>` : ''}
              ${renderScenicBrief(stop)}
              <div class="action-row">${stop.navigable === false ? '' : navigationButton(stop)}${stop.reserve ? `<a class="text-action" target="_blank" rel="noopener" href="${escapeHTML(stop.reserve)}">官方/预约</a>` : ''}</div>
            </div>
          </article>`).join('')}</div>
          ${(day.alternatives || []).length ? `<section class="editorial-grid"><div class="section-label">ALTERNATIVE</div><div class="section-copy"><h3>当天备选</h3><p>${day.alternatives.map(item => escapeHTML(item)).join(' · ')}</p></div></section>` : ''}`
      : renderMeals(plan, day, header, drive);
  }

  function searchUrl(base, keyword) { return `${base}${encodeURIComponent(keyword)}`; }

  function renderMeals(plan, day, header, drive) {
    const meals = day.mealRefs.map(mealById).filter(Boolean);
    return `${header}${drive}
      <div class="meal-intro"><strong>不是固定饭点，而是当天路线附近的候选池。</strong><span>8人建议提前确认大桌或分桌 · 正餐多为人均 ¥50–120 · 排队超过20分钟就换备选 · “片区定位”仅用于地图浏览</span></div>
      <div class="meal-grid">${meals.map((meal,index) => {
        const navKey = registerNav(meal);
        const dp = meal.dianpingUrl || searchUrl('https://m.dianping.com/searchshop?keyword=', `${meal.city} ${meal.name}`);
        const xhs = meal.xhsUrl || searchUrl('https://www.xiaohongshu.com/search_result?keyword=', meal.xhsKeyword || `${meal.city} ${meal.name}`);
        const research = meal.researchUrl ? `<a class="text-action" href="${escapeHTML(meal.researchUrl)}" target="_blank" rel="noopener">${escapeHTML(meal.researchLabel || '公开资料')}</a>` : '';
        return `<article class="meal-card" data-meal-id="${escapeHTML(meal.id)}">
          <span class="meal-rank">CHOICE / ${String(index + 1).padStart(2,'0')}</span>
          <h3>${escapeHTML(meal.name)}</h3>
          <div class="meal-area">${escapeHTML(meal.mealType)} · ${escapeHTML(meal.area)} · ${money(meal.price)}${meal.locationPrecision === 'area' ? ' · 片区定位' : ''}</div>
          <p class="meal-dishes"><strong>点什么：</strong>${escapeHTML(meal.dishes)}</p>
          <p class="meal-verdict">${escapeHTML(meal.verdict)}</p>
          ${meal.caveat ? `<p class="meal-caveat">${escapeHTML(meal.caveat)}</p>` : ''}
          <div class="meal-tags">${(meal.tags || []).map(tag => `<span class="tag">${escapeHTML(tag)}</span>`).join('')}</div>
          <div class="action-row">
            <button class="text-action primary" type="button" data-open-nav="${escapeHTML(navKey)}">高德导航</button>
            <button class="text-action" type="button" data-focus-meal="${escapeHTML(meal.id)}">地图定位</button>
            <a class="text-action" href="${escapeHTML(dp)}" target="_blank" rel="noopener">大众点评</a>
            <a class="text-action" href="${escapeHTML(xhs)}" target="_blank" rel="noopener">小红书</a>
            ${research}
          </div>
        </article>`;
      }).join('')}</div>
      <p class="prep-summary">餐厅信息调研于 ${escapeHTML(meals[0]?.researchedAt || RESEARCH_DATE)}。营业时间、排队和临时闭店变化快，出发前请在点评或高德再次确认。</p>`;
  }

  function checklistForPlan(plan) {
    const common = SHARED.checklist || [];
    return [...common, ...(plan.checklistAdditions || [])];
  }

  function checklistKey(plan) { return `trip-guide:v1:checklist:${plan.id}`; }
  function loadChecklist(plan) {
    try { return JSON.parse(storageGet(checklistKey(plan)) || '{}'); }
    catch (_) { return {}; }
  }
  function saveChecklist(plan, state) { storageSet(checklistKey(plan), JSON.stringify(state)); }

  function shoppingKey(plan) { return `trip-guide:v1:shopping:${plan.id}`; }
  function loadShopping(plan) {
    try { return JSON.parse(storageGet(shoppingKey(plan)) || '{}'); }
    catch (_) { return {}; }
  }
  function saveShopping(plan, state) { storageSet(shoppingKey(plan), JSON.stringify(state)); }

  function migrateChecklist() {}

  function renderPrep(plan, prep) {
    if (prep === 'weather') renderWeather(plan);
    if (prep === 'checklist') renderChecklist(plan);
    if (prep === 'shopping') renderShopping(plan);
    if (prep === 'reservations') renderReservations(plan);
    if (prep === 'budget') renderBudget(plan);
    if (prep === 'sources') renderSources(plan);
  }

  function renderChecklist(plan) {
    const groups = checklistForPlan(plan);
    const state = loadChecklist(plan);
    const items = groups.flatMap(group => group.items);
    const done = items.filter(item => state[item.id]).length;
    const percent = items.length ? Math.round(done / items.length * 100) : 0;
    els.viewContent.innerHTML = `
      ${contentHead('PRE-DEPARTURE', '行前 Checklist', `${done}/${items.length} 已完成 · 勾选状态只保存在本机`, '准备')}
      <div class="check-progress" id="check-progress" role="progressbar" aria-label="Checklist 完成进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}" aria-valuetext="${done}/${items.length} 已完成"><div class="progress-track"><div class="progress-bar" id="check-progress-bar" style="--progress:${percent / 100}"></div></div><span class="progress-value" id="check-progress-value">${percent}%</span></div>
      <p class="prep-summary">通用车辆与高原清单会在两条路线中复用；每条路线的预约和特殊路段提醒单独保存。</p>
      ${groups.map(group => `<section class="check-group"><h3>${escapeHTML(group.title)}</h3><div class="check-list">${group.items.map(item => `
        <label class="check-item"><input type="checkbox" data-check-id="${escapeHTML(item.id)}" ${state[item.id] ? 'checked' : ''}><span>${escapeHTML(item.text)}</span></label>`).join('')}</div></section>`).join('')}
      <div class="action-row"><button class="text-action" type="button" data-reset-checklist>清空当前路线勾选</button></div>`;
  }

  function renderShopping(plan) {
    const groups = plan.shoppingList || [];
    const guide = plan.packingGuide || [];
    const state = loadShopping(plan);
    const items = groups.flatMap(group => group.items || []);
    const done = items.filter(item => state[item.id]).length;
    const percent = items.length ? Math.round(done / items.length * 100) : 0;
    els.viewContent.innerHTML = `
      ${contentHead('PACK & BUY', '行李与采购', '先按三层穿衣法装个人行李，再由两辆车分摊共享物资。', '采购')}
      <p class="prep-summary">建议按“贴身层 + 保暖层 + 防风防雨层”组合，不必为9天准备9整套衣服。天气页会结合每天的最低体感、降水和阵风给出动态穿衣提示。</p>
      <div class="packing-sections">${guide.map(section => `
        <section class="packing-section">
          <div class="packing-head"><h3>${escapeHTML(section.title)}</h3>${section.note ? `<p>${escapeHTML(section.note)}</p>` : ''}</div>
          <div class="packing-grid">${(section.items || []).map(item => `
            <article class="packing-card"><span class="packing-quantity">${escapeHTML(item.quantity)}</span><h4>${escapeHTML(item.name)}</h4><p>${escapeHTML(item.note)}</p></article>`).join('')}</div>
        </section>`).join('')}</div>
      <section class="shopping-board">
        <div class="shopping-heading"><div><h3>4人1车采购清单</h3></div><p>建议指定1名总采购负责人，并以负责人设备的勾选为准；清单内容会随网页更新，但勾选状态不会自动同步给其他队友。</p></div>
        <div class="check-progress" id="shopping-progress" role="progressbar" aria-label="采购清单完成进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}" aria-valuetext="${done}/${items.length} 已完成"><div class="progress-track"><div class="progress-bar" id="shopping-progress-bar" style="--progress:${percent / 100}"></div></div><span class="progress-value" id="shopping-progress-value">${percent}%</span></div>
        ${groups.map(group => `<section class="check-group"><h3>${escapeHTML(group.title)}</h3>${group.note ? `<p class="group-note">${escapeHTML(group.note)}</p>` : ''}<div class="check-list">${(group.items || []).map(item => `
          <label class="check-item shopping-item"><input type="checkbox" data-shopping-id="${escapeHTML(item.id)}" ${state[item.id] ? 'checked' : ''}><span class="shopping-copy"><span class="shopping-title"><strong>${escapeHTML(item.name)}</strong>${item.priority ? `<em>${escapeHTML(item.priority)}</em>` : ''}</span><span class="shopping-quantity-line">${escapeHTML(item.quantity)}</span>${item.note ? `<small>${escapeHTML(item.note)}</small>` : ''}</span></label>`).join('')}</div></section>`).join('')}
        <div class="action-row"><button class="text-action" type="button" data-reset-shopping>清空采购勾选</button></div>
      </section>`;
  }

  function weatherCodeLabel(code) {
    const value = Number(code);
    if (value === 0) return ['晴', '晴朗'];
    if (value === 1) return ['晴', '大致晴朗'];
    if (value === 2) return ['云', '多云间晴'];
    if (value === 3) return ['阴', '阴天'];
    if ([45,48].includes(value)) return ['雾', '雾'];
    if (value >= 51 && value <= 57) return ['雨', '毛毛雨'];
    if (value >= 61 && value <= 67) return ['雨', '降雨'];
    if (value >= 71 && value <= 77) return ['雪', '降雪'];
    if (value >= 80 && value <= 82) return ['雨', '阵雨'];
    if (value >= 85 && value <= 86) return ['雪', '阵雪'];
    if (value >= 95) return ['雷', '雷雨'];
    return ['天', '天气待确认'];
  }

  function beaufortLevel(kmh) {
    const value = Number(kmh) || 0;
    const limits = [1,6,12,20,29,39,50,62,75,89,103,118];
    const index = limits.findIndex(limit => value < limit);
    return index < 0 ? 12 : index;
  }

  function localTodayISO() {
    const parts = new Intl.DateTimeFormat('en-CA', {
      year:'numeric', month:'2-digit', day:'2-digit'
    }).formatToParts(new Date()).reduce((result,part) => {
      if (part.type !== 'literal') result[part.type] = part.value;
      return result;
    },{});
    return `${parts.year}-${parts.month}-${parts.day}`;
  }

  function isoDayDifference(dateISO, baseISO) {
    const [year,month,date] = dateISO.split('-').map(Number);
    const [baseYear,baseMonth,baseDate] = baseISO.split('-').map(Number);
    const day = Date.UTC(year,month - 1,date);
    const base = Date.UTC(baseYear,baseMonth - 1,baseDate);
    return Math.round((day - base) / 86400000);
  }

  function weatherTargets(plan) {
    return (plan.days || []).filter(day => day.dateISO && day.weather).map(day => ({
      dayId:day.id,
      dayLabel:`${day.label} ${day.dateShort || day.dateISO}`,
      dateISO:day.dateISO,
      place:day.weather.name,
      lat:day.weather.lat,
      lng:day.weather.lng,
      decision:day.weather.decision || ''
    }));
  }

  function weatherCacheKey(plan) { return `trip-guide:v1:weather:${plan.id}:${plan.meta?.updatedAt || 'base'}`; }
  function loadWeatherCache(plan) {
    try {
      const value = JSON.parse(storageGet(weatherCacheKey(plan)) || 'null');
      return value && Array.isArray(value.items) && value.fetchedAt ? value : null;
    } catch (_) { return null; }
  }
  function saveWeatherCache(plan, payload) { storageSet(weatherCacheKey(plan), JSON.stringify(payload)); }

  function weatherClothing(item) {
    const high = Number(item.apparentMax ?? item.tempMax);
    const low = Number(item.apparentMin ?? item.tempMin);
    const parts = [];
    if (high >= 24) parts.push('白天速干短袖或防晒长袖');
    else if (high >= 16) parts.push('白天长袖打底');
    else parts.push('白天保暖打底');
    if (low <= 8) parts.push('早晚抓绒＋轻薄羽绒');
    else if (low <= 14) parts.push('早晚加抓绒');
    else parts.push('早晚备薄外套');
    if (Number(item.gustMax) >= 35) parts.push('最外层穿冲锋衣并固定帽子');
    if (Number(item.precipProbability) >= 40) parts.push('雨衣放随身包，不用伞');
    return parts.join('；');
  }

  function weatherWarnings(item) {
    const warnings = [];
    if (Number(item.precipProbability) >= 50) warnings.push(`降水 ${Math.round(item.precipProbability)}%`);
    if (Number(item.gustMax) >= 40) warnings.push(`阵风 ${Math.round(item.gustMax)} km/h`);
    if (Number(item.uvMax) >= 8) warnings.push('强紫外线');
    if (Number(item.apparentMin ?? item.tempMin) <= 8) warnings.push('早晚偏冷');
    return warnings.length ? warnings : ['风险信号较低'];
  }

  function weatherNumber(value) {
    const number = Number(value);
    return Number.isFinite(number) ? number : null;
  }

  function renderWeather(plan) {
    const targets = weatherTargets(plan);
    if (isPlanComplete(plan)) {
      const completedAt = planCompletionDate(plan);
      els.viewContent.innerHTML = `
        ${contentHead('TRIP ARCHIVE', '天气页已归档', `这段行程已于 ${completedAt} 结束，实时预报不再更新。`, '归档')}
        <div class="weather-toolbar"><div><strong>历史行程 · 停止刷新</strong><span>原计划地点与穿衣建议仍保留在行李采购页</span></div><div class="weather-actions"><a class="text-action" href="https://open-meteo.com/" target="_blank" rel="noopener">查看当前天气</a></div></div>
        <div class="archive-message"><strong>为什么不再显示九张天气卡？</strong><p>短期预报只能覆盖未来日期，旅程结束后继续显示“日期已过”没有帮助。需要回看装备建议时，请进入“行李采购”；需要查看当地现在的天气，可使用上方入口。</p></div>`;
      return;
    }
    els.viewContent.innerHTML = `
      ${contentHead('LIVE FORECAST', '沿途天气', '按每天最影响行程决策的户外地点显示；预报越远，不确定性越高。', '天气')}
      <div class="weather-toolbar"><div><strong id="weather-status">${targets.length ? '准备获取最新预报…' : '这条路线尚未配置固定日期'}</strong><span>最多查看未来16天 · 按各地点当地日期</span></div><div class="weather-actions"><a class="text-action" href="https://open-meteo.com/" target="_blank" rel="noopener">天气来源</a>${targets.length ? '<button class="text-action" type="button" data-refresh-weather>刷新天气</button>' : ''}</div></div>
      <div id="weather-panel" aria-live="polite">${targets.length ? '<div class="weather-state">正在读取沿途天气…</div>' : '<div class="notice"><strong>暂无固定日期</strong>确定出行日期后才能把预报准确映射到每天的景点。</div>'}</div>
      <p class="weather-attribution">预报数据：<a href="https://open-meteo.com/en/docs" target="_blank" rel="noopener">Open‑Meteo</a>（CC BY 4.0，多模型自动匹配）。天气不能替代景区、交警和交通部门的临时通知。</p>`;
    if (targets.length) void loadWeather(plan,false);
  }

  function setWeatherStatus(message, loading = false) {
    const status = document.getElementById('weather-status');
    const button = els.viewContent.querySelector('[data-refresh-weather]');
    if (status) status.textContent = message;
    if (button) {
      button.disabled = loading;
      button.textContent = loading ? '获取中…' : '刷新天气';
    }
  }

  function renderWeatherPayload(plan, payload, options = {}) {
    if (currentState?.plan?.id !== plan.id || currentState.prep !== 'weather') return;
    const panel = document.getElementById('weather-panel');
    if (!panel) return;
    const fetched = new Date(payload.fetchedAt).toLocaleString('zh-CN', {
      month:'numeric', day:'numeric', hour:'2-digit', minute:'2-digit', hour12:false
    });
    const message = options.loading
      ? `显示${options.stale ? '缓存' : ''}预报，正在刷新…`
      : options.stale ? `实时刷新失败，显示 ${fetched} 获取的缓存` : `获取于 ${fetched}`;
    setWeatherStatus(message,Boolean(options.loading));
    const alert = options.error ? `<div class="weather-state is-warning">${escapeHTML(options.error)}</div>` : '';
    panel.innerHTML = `${alert}<div class="weather-grid">${payload.items.map(item => {
      if (!item.available) return `<article class="weather-card is-unavailable"><div class="weather-card-head"><div><span class="weather-date">${escapeHTML(item.dayLabel)}</span><h3>${escapeHTML(item.place)}</h3></div><span class="weather-mark">—</span></div><p>${escapeHTML(item.reason || '暂时没有预报')}</p><p class="weather-decision">${escapeHTML(item.decision || '')}</p></article>`;
      const [mark,condition] = weatherCodeLabel(item.weatherCode);
      const warnings = weatherWarnings(item);
      const risky = warnings.some(value => value.includes('降水') || value.includes('阵风'));
      return `<article class="weather-card ${risky ? 'is-risk' : ''}">
        <div class="weather-card-head"><div><span class="weather-date">${escapeHTML(item.dayLabel)}</span><h3>${escapeHTML(item.place)}</h3><span class="weather-condition">${escapeHTML(condition)}</span></div><span class="weather-mark" aria-hidden="true">${escapeHTML(mark)}</span></div>
        <div class="weather-temp"><strong>${Math.round(item.tempMax)}°</strong><span>最低 ${Math.round(item.tempMin)}° · 体感 ${Math.round(item.apparentMin)}–${Math.round(item.apparentMax)}°</span></div>
        <div class="weather-metrics"><div><span>降水</span><strong>${Math.round(item.precipProbability)}%</strong><small>${item.precipSum.toFixed(1)} mm</small></div><div><span>最大风</span><strong>${Math.round(item.windMax)} km/h</strong><small>${beaufortLevel(item.windMax)}级 · 阵风 ${Math.round(item.gustMax)}</small></div><div><span>UV</span><strong>${item.uvMax.toFixed(1)}</strong><small>${item.uvMax >= 8 ? '很强' : item.uvMax >= 6 ? '强' : '注意防晒'}</small></div></div>
        <div class="weather-warning">${warnings.map(value => `<span>${escapeHTML(value)}</span>`).join('')}</div>
        <p class="weather-wear"><strong>当天穿衣</strong>${escapeHTML(weatherClothing(item))}</p>
        ${item.decision ? `<p class="weather-decision"><strong>行程判断</strong>${escapeHTML(item.decision)}</p>` : ''}
      </article>`;
    }).join('')}</div>`;
  }

  async function loadWeather(plan, force) {
    const targets = weatherTargets(plan);
    const cached = loadWeatherCache(plan);
    const cacheAge = cached ? Date.now() - Date.parse(cached.fetchedAt) : Infinity;
    if (!force && cached && cacheAge >= 0 && cacheAge < WEATHER_CACHE_MS) {
      renderWeatherPayload(plan,cached);
      return;
    }
    if (cached) renderWeatherPayload(plan,cached,{stale:true,loading:true});
    else setWeatherStatus('正在获取最新预报…',true);

    const today = localTodayISO();
    const eligible = targets.filter(target => {
      const difference = isoDayDifference(target.dateISO,today);
      return difference >= 0 && difference <= 15;
    });
    const unavailable = new Map(targets.filter(target => !eligible.includes(target)).map(target => {
      const past = isoDayDifference(target.dateISO,today) < 0;
      return [target.dayId,{...target,available:false,reason:past ? '该行程日期已过' : '尚未进入未来16天预报窗口'}];
    }));
    if (!eligible.length) {
      const payload = {fetchedAt:new Date().toISOString(),items:targets.map(target => unavailable.get(target.dayId))};
      renderWeatherPayload(plan,payload);
      return;
    }

    if (weatherController) weatherController.abort();
    weatherController = new AbortController();
    const serial = ++weatherRequestSerial;
    const params = new URLSearchParams({
      latitude:eligible.map(target => target.lat).join(','),
      longitude:eligible.map(target => target.lng).join(','),
      daily:WEATHER_DAILY_FIELDS.join(','),
      timezone:'auto',
      forecast_days:'16'
    });

    try {
      const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, {
        method:'GET', headers:{Accept:'application/json'}, signal:weatherController.signal
      });
      if (!response.ok) throw new Error(`天气接口返回 ${response.status}`);
      const data = await response.json();
      const blocks = Array.isArray(data) ? data : [data];
      if (blocks.length !== eligible.length) throw new Error('天气地点数量不匹配');
      const available = new Map(eligible.map((target,index) => {
        const daily = blocks[index]?.daily || {};
        const dayIndex = Array.isArray(daily.time) ? daily.time.indexOf(target.dateISO) : -1;
        if (dayIndex < 0) return [target.dayId,{...target,available:false,reason:'当天预报尚未生成'}];
        return [target.dayId,{
          ...target, available:true,
          weatherCode:weatherNumber(daily.weather_code?.[dayIndex]),
          tempMax:weatherNumber(daily.temperature_2m_max?.[dayIndex]),
          tempMin:weatherNumber(daily.temperature_2m_min?.[dayIndex]),
          apparentMax:weatherNumber(daily.apparent_temperature_max?.[dayIndex]),
          apparentMin:weatherNumber(daily.apparent_temperature_min?.[dayIndex]),
          precipProbability:weatherNumber(daily.precipitation_probability_max?.[dayIndex]) ?? 0,
          precipSum:weatherNumber(daily.precipitation_sum?.[dayIndex]) ?? 0,
          windMax:weatherNumber(daily.wind_speed_10m_max?.[dayIndex]) ?? 0,
          gustMax:weatherNumber(daily.wind_gusts_10m_max?.[dayIndex]) ?? 0,
          uvMax:weatherNumber(daily.uv_index_max?.[dayIndex]) ?? 0
        }];
      }));
      const payload = {fetchedAt:new Date().toISOString(),items:targets.map(target => available.get(target.dayId) || unavailable.get(target.dayId))};
      saveWeatherCache(plan,payload);
      if (serial === weatherRequestSerial) renderWeatherPayload(plan,payload);
    } catch (error) {
      if (error?.name === 'AbortError') return;
      const message = '实时天气暂时无法加载；请重试，并同时查看目的地官方气象预警及景区当日通知。';
      if (cached) renderWeatherPayload(plan,cached,{stale:true,error:message});
      else if (currentState?.plan?.id === plan.id && currentState.prep === 'weather') {
        setWeatherStatus('天气加载失败');
        const panel = document.getElementById('weather-panel');
        if (panel) panel.innerHTML = `<div class="notice"><strong>天气暂时不可用</strong>${escapeHTML(message)}</div>`;
      }
    } finally {
      if (serial === weatherRequestSerial) weatherController = null;
    }
  }

  function renderReservations(plan) {
    els.viewContent.innerHTML = `${contentHead('BOOKING BOARD', '预约与临行复核', '预约窗口与开放状态可能变化，以下顺序比固定提前天数更可靠。', '预约')}
      <div class="reservation-list">${plan.reservations.map(item => `
        <article class="reservation-row"><span class="reservation-status">${escapeHTML(item.status)}</span><div><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.copy)}</p></div>${item.url ? `<a class="text-action" href="${escapeHTML(item.url)}" target="_blank" rel="noopener">打开来源</a>` : ''}</article>`).join('')}</div>`;
  }

  function renderBudget(plan) {
    const scope = plan.budget.scope || plan.meta.party || '团队合计';
    els.viewContent.innerHTML = `${contentHead('BUDGET', `${scope}粗略预算`, plan.budget.note, '预算')}
      <div class="budget-wrap"><table class="budget-table"><thead><tr><th>项目</th><th>${escapeHTML(scope)}</th><th>估算依据</th></tr></thead><tbody>${plan.budget.rows.map(row => `<tr><td>${escapeHTML(row.name)}</td><td>${escapeHTML(row.amount)}</td><td>${escapeHTML(row.basis)}</td></tr>`).join('')}<tr class="budget-total"><td>建议总预算</td><td>${escapeHTML(plan.budget.total)}</td><td>${escapeHTML(plan.budget.totalNote)}</td></tr></tbody></table></div>
      <div class="notice"><strong>预算不是报价</strong>旺季住宿、能源价格、租车订单附加、临时绕行与景区小交通是主要变量；违章、个人购物和订单外增值服务未计入。</div>`;
  }

  function renderSources(plan) {
    const sourceIds = [...new Set([...(plan.sourceIds || []), ...(SHARED.commonSourceIds || [])])];
    const sources = sourceIds.map(id => SHARED.sources?.[id]).filter(Boolean);
    const scenicNoteIds = [...new Set((plan.days || []).flatMap(day => (day.routeStops || []).flatMap(stop => stop.scenic?.noteRefs || [])))];
    const scenicNotes = scenicNoteIds.map(id => SCENIC_NOTES[id]).filter(Boolean);
    els.viewContent.innerHTML = `${contentHead('RESEARCH NOTES', '资料来源', '官方信息定规则；大众点评看餐厅硬信号；小红书只补近期体验和避坑。', '资料')}
      <div class="source-list">${sources.map((source,index) => `<article class="source-row"><span class="source-index">${String(index + 1).padStart(2,'0')}</span><div><h3>${escapeHTML(source.title)}</h3><p>${escapeHTML(source.note)}</p></div><a href="${escapeHTML(source.url)}" target="_blank" rel="noopener">查看来源</a></article>`).join('')}</div>
      ${scenicNotes.length ? `<section class="source-group"><h2>沿途景观实拍笔记与检索</h2><p>这些链接用于提前感受地貌、判断季节与拍摄视角；票务、开放和道路状态仍以官方临行信息为准。检索入口会随小红书当天内容更新。</p><div class="source-list">${scenicNotes.map((note,index) => `<article class="source-row"><span class="source-index">${String(index + 1).padStart(2,'0')}</span><div><h3>${escapeHTML(note.title)}</h3><p>${escapeHTML(note.showcase || '')}${note.author ? ` · ${escapeHTML(note.author)}` : ''}${note.publishedAt ? ` · 发布 ${escapeHTML(note.publishedAt)}` : ''}${note.researchedAt ? ` · 调研 ${escapeHTML(note.researchedAt)}` : ''}</p></div><a href="${escapeHTML(note.url)}" target="_blank" rel="noopener noreferrer">${note.kind === 'search' ? '打开搜索' : '看实拍'}</a></article>`).join('')}</div></section>` : ''}`;
  }

  function updateChecklistProgress(plan) {
    const inputs = [...els.viewContent.querySelectorAll('[data-check-id]')];
    const done = inputs.filter(input => input.checked).length;
    const percent = inputs.length ? Math.round(done / inputs.length * 100) : 0;
    const bar = document.getElementById('check-progress-bar');
    const value = document.getElementById('check-progress-value');
    const progress = document.getElementById('check-progress');
    if (bar) bar.style.setProperty('--progress', String(percent / 100));
    if (value) value.textContent = `${percent}%`;
    if (progress) {
      progress.setAttribute('aria-valuenow', String(percent));
      progress.setAttribute('aria-valuetext', `${done}/${inputs.length} 已完成`);
    }
    const subtitle = els.viewContent.querySelector('.content-head p');
    if (subtitle) subtitle.textContent = `${done}/${inputs.length} 已完成 · 勾选状态只保存在本机`;
    const state = {};
    inputs.forEach(input => { state[input.dataset.checkId] = input.checked; });
    saveChecklist(plan, state);
  }

  function updateShoppingProgress(plan) {
    const inputs = [...els.viewContent.querySelectorAll('[data-shopping-id]')];
    const done = inputs.filter(input => input.checked).length;
    const percent = inputs.length ? Math.round(done / inputs.length * 100) : 0;
    const bar = document.getElementById('shopping-progress-bar');
    const value = document.getElementById('shopping-progress-value');
    const progress = document.getElementById('shopping-progress');
    if (bar) bar.style.setProperty('--progress', String(percent / 100));
    if (value) value.textContent = `${percent}%`;
    if (progress) {
      progress.setAttribute('aria-valuenow',String(percent));
      progress.setAttribute('aria-valuetext',`${done}/${inputs.length} 已完成`);
    }
    const state = {};
    inputs.forEach(input => { state[input.dataset.shoppingId] = input.checked; });
    saveShopping(plan,state);
  }

  function openNavDialog(item) {
    if (!item) return;
    const keyword = `${item.city ? `${item.city} ` : ''}${item.name}`;
    const approximate = item.locationPrecision === 'area';
    const amap = approximate
      ? `https://uri.amap.com/search?keyword=${encodeURIComponent(keyword)}&view=map&callnative=1&src=trip-guide-studio`
      : `https://uri.amap.com/marker?position=${item.lng},${item.lat}&name=${encodeURIComponent(item.name)}&coordinate=wgs84&callnative=1&src=trip-guide-studio`;
    const apple = approximate
      ? `https://maps.apple.com/?q=${encodeURIComponent(keyword)}`
      : `https://maps.apple.com/?q=${encodeURIComponent(item.name)}&ll=${item.lat},${item.lng}`;
    const google = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(approximate ? keyword : `${item.lat},${item.lng}`)}`;
    document.getElementById('nav-dialog-title').textContent = item.name;
    document.getElementById('nav-dialog-actions').innerHTML = `
      <a href="${amap}" target="_blank" rel="noopener"><span>高德地图</span><span>→</span></a>
      <a href="${apple}" target="_blank" rel="noopener"><span>Apple Maps</span><span>→</span></a>
      <a href="${google}" target="_blank" rel="noopener"><span>Google Maps</span><span>→</span></a>`;
    const dialog = document.getElementById('nav-dialog');
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  const MapManager = (() => {
    let backend = null;
    let map = null;
    let overlays = [];
    let infoWindow = null;
    let token = 0;
    let routeCache = new Map();
    let mealPositions = new Map();
    let lastRenderArgs = null;
    let fallbackSwitching = false;

    const PI = Math.PI;
    const AXIS = 6378245.0;
    const EE = 0.00669342162296594323;

    function outsideChina(lat, lng) { return lng < 72.004 || lng > 137.8347 || lat < .8293 || lat > 55.8271; }
    function transformLat(x, y) {
      let result = -100 + 2*x + 3*y + .2*y*y + .1*x*y + .2*Math.sqrt(Math.abs(x));
      result += (20*Math.sin(6*x*PI) + 20*Math.sin(2*x*PI)) * 2/3;
      result += (20*Math.sin(y*PI) + 40*Math.sin(y/3*PI)) * 2/3;
      result += (160*Math.sin(y/12*PI) + 320*Math.sin(y*PI/30)) * 2/3;
      return result;
    }
    function transformLng(x, y) {
      let result = 300 + x + 2*y + .1*x*x + .1*x*y + .1*Math.sqrt(Math.abs(x));
      result += (20*Math.sin(6*x*PI) + 20*Math.sin(2*x*PI)) * 2/3;
      result += (20*Math.sin(x*PI) + 40*Math.sin(x/3*PI)) * 2/3;
      result += (150*Math.sin(x/12*PI) + 300*Math.sin(x/30*PI)) * 2/3;
      return result;
    }
    function toGcj(lat, lng) {
      lat = Number(lat); lng = Number(lng);
      if (outsideChina(lat,lng)) return [lat,lng];
      let dLat = transformLat(lng - 105, lat - 35);
      let dLng = transformLng(lng - 105, lat - 35);
      const rad = lat / 180 * PI;
      let magic = Math.sin(rad);
      magic = 1 - EE * magic * magic;
      const sqrt = Math.sqrt(magic);
      dLat = (dLat * 180) / ((AXIS * (1 - EE)) / (magic * sqrt) * PI);
      dLng = (dLng * 180) / (AXIS / sqrt * Math.cos(rad) * PI);
      return [lat + dLat, lng + dLng];
    }
    function amapPos(item) { const [lat,lng] = toGcj(item.lat,item.lng); return [lng,lat]; }

    function setStatus(text) {
      els.mapStatus.textContent = text;
      const warning = /失败|不可用|未载入|超限|暂用|异常/.test(text);
      const loading = /正在|准备|规划中/.test(text);
      els.mapStatus.dataset.tone = warning ? 'warning' : loading ? 'loading' : 'ready';
    }
    function initLeaflet(container, statusText = '备用底图 · 点击景点卡片“高德地图”打开导航；配置自有 Key 后可切换官方底图') {
      if (!window.L) return false;
      container.innerHTML = '';
      backend = 'leaflet';
      map = L.map(container,{zoomControl:true,attributionControl:true}).setView([36.6,101.8],5);
      const tiles = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',{maxZoom:19,attribution:'© OpenStreetMap © CARTO'}).addTo(map);
      tiles.on('tileerror',() => setStatus('备用底图瓦片暂不可用 · 正文与路线节点仍可正常使用'));
      setStatus(statusText);
      return true;
    }
    function switchToLeaflet(reason) {
      if (fallbackSwitching || backend !== 'amap') return;
      fallbackSwitching = true;
      const previous = map;
      const args = lastRenderArgs;
      clear();
      try { if (previous && typeof previous.destroy === 'function') previous.destroy(); } catch (_) { /* Continue with fallback. */ }
      map = null;
      backend = null;
      const okay = initLeaflet(document.getElementById('map'), reason);
      fallbackSwitching = false;
      if (okay && args) window.setTimeout(() => render(...args),0);
      if (!okay) {
        backend = 'none';
        setStatus('高德与备用地图均未载入 · 行程正文仍可正常使用');
      }
    }
    function ensure() {
      if (map) return true;
      const container = document.getElementById('map');
      const amapConfig = window.TRIP_MAP_CONFIG || {};
      const amapSecurityReady = amapConfig.amapServiceHost || amapConfig.amapSecurityJsCode;
      if (window.AMap && amapConfig.amapKey && amapSecurityReady) {
        try {
          backend = 'amap';
          map = new AMap.Map(container,{viewMode:'2D',lang:'zh_cn',mapStyle:'amap://styles/normal',zoom:5,center:[101.8,36.6]});
          if (typeof map.on === 'function') map.on('error',() => switchToLeaflet('高德地图鉴权或加载失败 · 已切换备用底图'));
          setStatus('高德官方底图 · 实际驾车道路');
          return true;
        } catch (_) {
          map = null;
          backend = null;
        }
      }
      if (initLeaflet(container)) return true;
      backend = 'none';
      setStatus('地图资源未载入，行程正文仍可正常使用');
      return false;
    }

    function clear() {
      token += 1;
      mealPositions = new Map();
      if (!map) return;
      try {
        if (backend === 'amap') {
          if (overlays.length) map.remove(overlays);
          if (infoWindow) infoWindow.close();
        } else if (backend === 'leaflet') overlays.forEach(layer => map.removeLayer(layer));
      } catch (_) { /* Clearing a failed map must not block the itinerary. */ }
      overlays = [];
    }

    function markerHtml(label, meal) { return `<div class="map-marker${meal ? ' meal' : ''}">${escapeHTML(label)}</div>`; }
    function addAmapMarker(item, label, meal) {
      const position = amapPos(item);
      const marker = new AMap.Marker({position,content:markerHtml(label,meal),anchor:'center',zIndex:meal?190:160});
      marker.setMap(map);
      marker.on('click', () => {
        infoWindow = new AMap.InfoWindow({content:`<div style="min-width:150px;font-family:system-ui"><strong>${escapeHTML(item.name)}</strong><br><span style="color:#666;font-size:12px">${escapeHTML(item.desc || item.verdict || '')}</span></div>`,offset:new AMap.Pixel(0,-18)});
        infoWindow.open(map,position);
      });
      overlays.push(marker);
      if (meal) mealPositions.set(item.id,{position,marker});
      return marker;
    }
    function addLeafletMarker(item, label, meal) {
      const icon = L.divIcon({className:'',html:markerHtml(label,meal),iconSize:[28,28],iconAnchor:[14,14]});
      const marker = L.marker([item.lat,item.lng],{icon}).addTo(map).bindPopup(`<strong>${escapeHTML(item.name)}</strong><br>${escapeHTML(item.desc || item.verdict || '')}`);
      overlays.push(marker);
      if (meal) mealPositions.set(item.id,{position:[item.lat,item.lng],marker});
      return marker;
    }
    function addMarker(item,label,meal=false) { return backend === 'amap' ? addAmapMarker(item,label,meal) : addLeafletMarker(item,label,meal); }

    function drawAmapPath(path, fit) {
      const line = new AMap.Polyline({path,isOutline:true,outlineColor:'rgba(255,255,255,.9)',borderWeight:2,strokeColor:'#19334d',strokeWeight:5,strokeOpacity:.9,lineJoin:'round',zIndex:110});
      line.setMap(map); overlays.push(line);
      if (fit) map.setFitView([line],false,[48,48,48,48],13);
    }
    function amapFailureReason(status, result) {
      const raw = (typeof Event !== 'undefined' && result instanceof Event)
        ? '代理脚本加载失败'
        : (typeof result === 'string' || typeof result === 'number')
        ? result
        : result?.info || result?.message || result?.code || result?.error?.info || status || '';
      const safe = String(raw).replace(/[^\w\u4e00-\u9fff\- ]/g,' ').replace(/\s+/g,' ').trim().slice(0,48);
      return safe || '服务未返回可用路线';
    }
    function fallbackAmapLine(points, fit, reason='') {
      const path = points.map(amapPos);
      const line = new AMap.Polyline({path,strokeColor:'#bd493b',strokeWeight:3,strokeOpacity:.65,strokeStyle:'dashed'});
      line.setMap(map); overlays.push(line);
      if (fit) map.setFitView([line],false,[48,48,48,48],13);
      setStatus(`高德底图 · 本段道路规划失败${reason ? `（${reason}）` : ''}，暂用虚线示意`);
    }
    function amapConnector(points,fit) {
      const line = new AMap.Polyline({path:points.map(amapPos),strokeColor:'#b84739',strokeWeight:4,strokeOpacity:.8,strokeStyle:'dashed',zIndex:115});
      line.setMap(map); overlays.push(line);
      if (fit) map.setFitView([line],false,[48,48,48,48],10);
    }
    function driving(points,cacheKey,fit,renderToken) {
      if (points.length < 2 || renderToken !== token) return;
      if (routeCache.has(cacheKey)) { drawAmapPath(routeCache.get(cacheKey),fit); return; }
      let settled = false;
      const fail = (reason='') => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timeoutId);
        if (renderToken === token && backend === 'amap') fallbackAmapLine(points,fit,reason);
      };
      const timeoutId = window.setTimeout(() => fail('请求超时'),12000);
      try {
        AMap.plugin('AMap.Driving',() => {
          if (renderToken !== token || backend !== 'amap') { settled = true; window.clearTimeout(timeoutId); return; }
          try {
            const service = new AMap.Driving({policy:AMap.DrivingPolicy.LEAST_TIME,ferry:0,hideMarkers:true,showTraffic:false});
            const positions = points.map(amapPos);
            const start = new AMap.LngLat(positions[0][0],positions[0][1]);
            const last = positions[positions.length - 1];
            const end = new AMap.LngLat(last[0],last[1]);
            const waypoints = positions.slice(1,-1).map(position => new AMap.LngLat(position[0],position[1]));
            service.search(start,end,{waypoints},(status,result) => {
              if (settled || renderToken !== token || backend !== 'amap') return;
              if (status !== 'complete' || !result.routes?.length) { fail(amapFailureReason(status,result)); return; }
              const path = [];
              result.routes[0].steps.forEach(step => (step.path || []).forEach(point => path.push(point)));
              if (path.length < 2) { fail(); return; }
              settled = true;
              window.clearTimeout(timeoutId);
              routeCache.set(cacheKey,path);
              drawAmapPath(path,fit);
            });
          } catch (error) { fail(error?.name || '路线服务异常'); }
        });
      } catch (error) { fail(error?.name || '插件加载异常'); }
    }
    function leafletRoute(points,fit) {
      const latlngs = points.map(item => [item.lat,item.lng]);
      const line = L.polyline(latlngs,{color:'#19334d',weight:3,opacity:.75,dashArray:'7,5'}).addTo(map);
      overlays.push(line);
      if (fit) map.fitBounds(line.getBounds(),{padding:[28,28],maxZoom:12});
    }
    function leafletConnector(points,fit) {
      const line = L.polyline(points.map(item => [item.lat,item.lng]),{color:'#b84739',weight:3,opacity:.8,dashArray:'10,7'}).addTo(map);
      overlays.push(line);
      if (fit) map.fitBounds(line.getBounds(),{padding:[28,28],maxZoom:10});
    }
    function route(points,key,fit,renderToken) {
      if (backend === 'amap') driving(points,key,fit,renderToken);
      else if (backend === 'leaflet') leafletRoute(points,fit);
    }
    function connector(points,fit=false) {
      if (!Array.isArray(points) || points.length < 2) return;
      if (backend === 'amap') amapConnector(points,fit);
      else if (backend === 'leaflet') leafletConnector(points,fit);
    }

    function render(plan,day,panel) {
      lastRenderArgs = [plan,day,panel];
      if (!ensure()) return;
      clear();
      const renderToken = token;
      els.mapTitle.textContent = day ? `${dayNavLabel(day)} · ${panel === 'meals' ? '餐食地图' : '今日路线'}` : `${plan.meta.shortTitle} · 路线总览`;
      els.mapCaption.textContent = day ? `${day.route}｜${day.routeMode === 'rail' ? '铁路段为虚线示意，不会调用驾车规划。' : day.routeMode === 'local' ? '市内机动日只显示地点，不请求跨城驾车路线。' : day.routeMode === 'mixed' ? '深蓝线调用真实驾车道路；朱红虚线表示铁路与还车后接驳。' : Array.isArray(day.driveLegs) && day.driveLegs.length ? '深蓝线按去程与返程分段规划；片区坐标仅用于路线预览，导航请搜索完整地点名。' : '餐厅以及片区级休息/补给标记不会进入强制驾车途经点。'}` : `${plan.meta.startEnd}｜总览按主要落脚点拆分规划；朱红虚线表示铁路往返。`;
      if (backend === 'amap') setStatus('高德官方底图 · 实际驾车道路');

      if (!day) {
        const markers = plan.overviewMarkers || [];
        markers.forEach((item,index) => addMarker(item,String(index + 1).padStart(2,'0')));
        (plan.mapSegments || []).forEach((segment,index) => route(segment,`${plan.id}:overview:${index}`,false,renderToken));
        (plan.railSegments || []).forEach(segment => connector(segment,false));
        if (backend === 'amap' && markers.length) map.setFitView(overlays,false,[36,36,36,36],10);
        if (backend === 'leaflet' && markers.length) map.fitBounds(markers.map(item => [item.lat,item.lng]),{padding:[24,24]});
      } else {
        day.routeStops.forEach((stop,index) => addMarker(stop,String(index + 1).padStart(2,'0')));
        if (day.routeMode === 'rail') {
          connector(day.routeStops,true);
          setStatus(`${backend === 'amap' ? '高德底图' : '备用底图'} · 铁路返程为站点示意`);
        } else if (day.routeMode === 'local') {
          setStatus(`${backend === 'amap' ? '高德底图' : '备用底图'} · 市内机动日不调用驾车规划`);
        } else if (Array.isArray(day.driveLegs) && day.driveLegs.length) {
          const stopById = new Map(day.routeStops.map(stop => [stop.id, stop]));
          day.driveLegs.forEach((leg,index) => {
            const points = leg.map(id => stopById.get(id)).filter(Boolean);
            if (points.length >= 2) route(points,`${plan.id}:${day.id}:leg:${index}`,false,renderToken);
          });
          if (backend === 'amap' && day.routeStops.length) map.setFitView(overlays,false,[36,36,36,36],10);
          if (backend === 'leaflet' && day.routeStops.length) map.fitBounds(day.routeStops.map(item => [item.lat,item.lng]),{padding:[24,24]});
          setStatus(`${backend === 'amap' ? '高德官方底图 · 实际驾车道路' : '备用底图'} · 去程与返程分两段规划`);
        } else if (day.routeMode === 'mixed') {
          const stopById = new Map(day.routeStops.map(stop => [stop.id, stop]));
          const drivingStops = (day.driveStopIds || []).map(id => stopById.get(id)).filter(Boolean);
          const railStops = (day.railStopIds || []).map(id => stopById.get(id)).filter(Boolean);
          if (drivingStops.length >= 2) route(drivingStops,`${plan.id}:${day.id}:drive`,false,renderToken);
          if (railStops.length >= 2) connector(railStops,false);
          const transferStops = day.transferStopIds?.map(id => stopById.get(id)).filter(Boolean) || [];
          if (transferStops.length >= 2) connector(transferStops,false);
          if (backend === 'amap' && day.routeStops.length) map.setFitView(overlays,false,[36,36,36,36],10);
          if (backend === 'leaflet' && day.routeStops.length) map.fitBounds(day.routeStops.map(item => [item.lat,item.lng]),{padding:[24,24]});
          setStatus(`${backend === 'amap' ? '高德官方底图 · 实际驾车道路' : '备用底图'} · 铁路与还车后接驳为虚线示意`);
        } else {
          const drivingStops = day.routeStops.filter((stop,index,list) => (
            index === 0 || index === list.length - 1 || stop.driveVia === true || !['stop','supply'].includes(stop.kind)
          ));
          route(drivingStops,`${plan.id}:${day.id}`,true,renderToken);
        }
        if (panel === 'meals') day.mealRefs.map(mealById).filter(Boolean).forEach((meal,index) => addMarker(meal,String(index + 1).padStart(2,'0'),true));
        if (backend === 'leaflet') map.invalidateSize();
      }
    }

    function focusMeal(mealId) {
      const entry = mealPositions.get(mealId);
      if (!entry || !map) return;
      if (backend === 'amap') map.setZoomAndCenter(15,entry.position);
      if (backend === 'leaflet') { map.setView(entry.position,15); entry.marker.openPopup(); }
    }

    function resize() {
      if (!map) return;
      if (backend === 'amap' && typeof map.resize === 'function') map.resize();
      if (backend === 'leaflet') map.invalidateSize();
    }
    function suspend() { lastRenderArgs = null; clear(); }
    return {render,focusMeal,resize,suspend};
  })();

  function revealActiveNav(container) {
    if (!container || container.hidden) return;
    const active = container.querySelector('[aria-current], [aria-pressed="true"]');
    if (!active) return;
    const containerRect = container.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    if (activeRect.left < containerRect.left + 12 || activeRect.right > containerRect.right - 12) {
      const delta = activeRect.left - containerRect.left - (containerRect.width - activeRect.width) / 2;
      container.scrollLeft = Math.max(0, container.scrollLeft + delta);
    }
  }

  function sameLocalContext(previous, next) {
    return previous?.view === 'plan'
      && next?.view === 'plan'
      && previous.plan?.id === next.plan?.id
      && previous.primary === next.primary
      && (next.primary === 'itinerary' || next.primary === 'prep');
  }

  function setMapCollapsed(collapsed, persist = false) {
    els.mapColumn.classList.toggle('is-collapsed', collapsed);
    els.mapCollapse.setAttribute('aria-expanded', String(!collapsed));
    els.mapCollapse.textContent = collapsed ? '展开地图' : '收起地图';
    if (persist) storageSet(MAP_COLLAPSE_KEY, collapsed ? '1' : '0');
  }

  function render() {
    if (weatherController) {
      weatherController.abort();
      weatherController = null;
    }
    const previousState = currentState;
    currentState = parseHash();
    if (currentState.view === 'routes') renderLibrary();
    else renderPlanFrame(currentState);
    if (sameLocalContext(previousState, currentState)) {
      window.requestAnimationFrame(() => els.viewContent.scrollIntoView({ block: 'start', behavior: 'auto' }));
    } else {
      window.scrollTo({top:0,behavior:'auto'});
    }
    if (hasRendered) {
      window.requestAnimationFrame(() => {
        const heading = currentState.view === 'routes'
          ? document.getElementById('library-title')
          : els.viewContent.querySelector('h2') || els.planHeader.querySelector('h1');
        if (heading) {
          heading.setAttribute('tabindex','-1');
          heading.focus({preventScroll:true});
        }
      });
    }
    hasRendered = true;
  }

  function bindEvents() {
    document.addEventListener('click',event => {
      const nav = event.target.closest('[data-nav]');
      if (nav) { event.preventDefault(); go(nav.dataset.nav); return; }
      const openNav = event.target.closest('[data-open-nav]');
      if (openNav) { openNavDialog(navRegistry.get(openNav.dataset.openNav)); return; }
      const focus = event.target.closest('[data-focus-meal]');
      if (focus) { MapManager.focusMeal(focus.dataset.focusMeal); return; }
      if (event.target.closest('[data-close-dialog]')) {
        const dialog = document.getElementById('nav-dialog');
        if (typeof dialog.close === 'function') dialog.close();
        else dialog.removeAttribute('open');
        return;
      }
      if (event.target.closest('[data-reset-checklist]') && currentState?.plan) {
        if (window.confirm('清空当前路线的所有勾选？')) {
          storageRemove(checklistKey(currentState.plan));
          renderChecklist(currentState.plan);
        }
        return;
      }
      if (event.target.closest('[data-reset-shopping]') && currentState?.plan) {
        if (window.confirm('清空当前路线的采购勾选？')) {
          storageRemove(shoppingKey(currentState.plan));
          renderShopping(currentState.plan);
        }
        return;
      }
      if (event.target.closest('[data-refresh-weather]') && currentState?.plan) {
        void loadWeather(currentState.plan,true);
      }
    });
    document.addEventListener('change',event => {
      if (event.target.matches('[data-check-id]') && currentState?.plan) updateChecklistProgress(currentState.plan);
      if (event.target.matches('[data-shopping-id]') && currentState?.plan) updateShoppingProgress(currentState.plan);
    });
    els.mapCollapse.addEventListener('click',() => {
      const collapsed = !els.mapColumn.classList.contains('is-collapsed');
      setMapCollapsed(collapsed, true);
      if (!collapsed) window.setTimeout(() => MapManager.resize(),260);
    });
    window.addEventListener('hashchange',render);
    window.addEventListener('resize',() => MapManager.resize());
  }

  async function prepareAmapRuntime() {
    const current = window.TRIP_MAP_CONFIG || {};
    if (!current.amapConfigUrl || window.AMap) return;

    const controller = new AbortController();
    const requestTimeout = window.setTimeout(() => controller.abort(), 2500);
    try {
      const response = await fetch(current.amapConfigUrl, {
        mode: 'cors',
        credentials: 'omit',
        cache: 'no-store',
        signal: controller.signal
      });
      if (!response.ok) return;
      const runtime = await response.json();
      if (!runtime.amapKey || !runtime.amapServiceHost) return;

      window.TRIP_MAP_CONFIG = {...current,...runtime};
      window._AMapSecurityConfig = {serviceHost:runtime.amapServiceHost};
      await new Promise(resolve => {
        const script = document.createElement('script');
        const sdkTimeout = window.setTimeout(resolve,4500);
        script.src = `https://webapi.amap.com/maps?v=2.0&key=${encodeURIComponent(runtime.amapKey)}`;
        script.async = true;
        script.onload = () => { window.clearTimeout(sdkTimeout); resolve(); };
        script.onerror = () => { window.clearTimeout(sdkTimeout); resolve(); };
        document.head.appendChild(script);
      });
    } catch (_) {
      /* Leaflet remains the usable fallback when the runtime proxy is blocked. */
    } finally {
      window.clearTimeout(requestTimeout);
    }
  }

  async function init() {
    Object.assign(els,{
      routeLibrary:document.getElementById('route-library'),
      planShell:document.getElementById('plan-shell'),
      mapColumn:document.getElementById('map-column'),
      mapCollapse:document.getElementById('map-collapse'),
      mapStatus:document.getElementById('map-status'),
      mapTitle:document.getElementById('map-title'),
      mapCaption:document.getElementById('map-caption'),
      planHeader:document.getElementById('plan-header'),
      primaryNav:document.getElementById('primary-nav'),
      secondaryNav:document.getElementById('secondary-nav'),
      dayNav:document.getElementById('day-nav'),
      viewContent:document.getElementById('view-content')
    });
    const mapPreference = storageGet(MAP_COLLAPSE_KEY);
    setMapCollapsed(mapPreference === null
      ? window.matchMedia('(max-width: 900px)').matches
      : mapPreference === '1');
    const errors = validateData();
    if (errors.length) {
      els.routeLibrary.innerHTML = `<div class="notice"><strong>旅行数据未通过校验</strong>${errors.map(escapeHTML).join('<br>')}</div>`;
      console.error('Trip data validation failed',errors);
      return;
    }
    migrateChecklist();
    bindEvents();
    if (!window.location.hash) history.replaceState(null,'','#routes');
    await prepareAmapRuntime();
    render();
  }

  document.addEventListener('DOMContentLoaded',init);
}());
