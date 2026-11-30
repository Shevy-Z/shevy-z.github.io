const TASKS = [
  { id: 'd0-bind', stage: 'start', stageLabel: 'D0', icon: '认', title: 'NX7 认证绑车首见礼', reward: '+300 积分', type: '建联', mode: '系统自动', modeKey: 'auto', status: '可复用', desc: '完成 NX7 认证绑车后发放首见礼；车型差异化奖励待后续能力完善。', action: '去认证' },
  { id: 'd0-profile', stage: 'start', stageLabel: 'D0', icon: '档', title: '新手报到', reward: '+30 成长值', type: '资料填充', mode: '系统自动', modeKey: 'auto', status: '需开发', desc: '完善昵称、性别、城市三项基础资料，提交时校验完整性。', action: '完善资料' },
  { id: 'd0-course', stage: 'start', stageLabel: 'D0', icon: '课', title: '新手第一课', reward: '+20 成长值', type: '视频学习', mode: '系统自动', modeKey: 'auto', status: '需开发', desc: '完播要点视频即完成，方案 B 取消 3 题小测，降低实现成本。', action: '开始学习' },
  { id: 'd1-cockpit', stage: 'start', stageLabel: 'D1', icon: '舱', title: '座舱基础设置', reward: '奖励待确认', type: '图片上传', mode: '人工审核', modeKey: 'manual', status: '变通实现', desc: '原计划根据车机座椅、后视镜与账号设置回传判定；变通为拍照上传后人工审核。', action: '上传照片' },
  { id: 'd3-energy', stage: 'start', stageLabel: 'D3', icon: '电', title: '补能打卡', reward: '+50 成长值', type: '首次充电', mode: '系统自动', modeKey: 'auto', status: '接口依赖', desc: '通过首次充电数据回传判定；需 APP 与大数据团队协同完成数据传输。', action: '查看进度' },
  { id: 'd4-adas', stage: 'start', stageLabel: 'D4', icon: '驾', title: '智驾体验', reward: '成长值', type: '遥控泊车', mode: '系统自动', modeKey: 'auto', status: '方案调整', desc: '由车道居中 / 自适应巡航调整为遥控泊车，优先使用可回传的现有数据。', action: '体验功能' },
  { id: 'd5-voice', stage: 'start', stageLabel: 'D5', icon: '控', title: '远程空调体验', reward: '成长值', type: 'APP 远控', mode: '系统自动', modeKey: 'auto', status: '方案调整', desc: '原语音导航 / 音乐 / 空调任务替换为 APP 远程开启空调，以可回传能力完成判定。', action: '打开远控' },
  { id: 'd6-custom', stage: 'start', stageLabel: 'D6', icon: '哨', title: '哨兵模式体验', reward: '成长值', type: '个性化', mode: '系统自动', modeKey: 'auto', status: '方案调整', desc: '原氛围灯 / 驾驶模式任务替换为哨兵模式，以现有车联数据回传判定。', action: '查看指引' },
  { id: 'd7-quiz', stage: 'start', stageLabel: 'D7', icon: '测', title: '新手小测', reward: '+50 积分', type: '问卷类', mode: '系统自动', modeKey: 'auto', status: '可复用', desc: '沿用现有问卷能力，完成 10 题并达到通过标准后发放积分。', action: '开始答题' },
  { id: 'week1-energy', stage: 'week', stageLabel: 'WEEK 1', icon: '能', title: '能耗挑战周', reward: '周挑战奖励', type: '数据 / 截图', mode: '人工审核', modeKey: 'manual', status: '待确认', desc: '平均电耗达标；若车联数据可稳定获取则自动判定，否则上传行车管家截图。', action: '参与挑战' },
  { id: 'week2-course', stage: 'week', stageLabel: 'WEEK 2', icon: '课', title: '会员体系小课', reward: '成长值', type: '视频学习', mode: '系统自动', modeKey: 'auto', status: '需开发', desc: '完播 5 分钟会员体系课程，复用单视频播放 / 阅读任务能力。', action: '开始学习' },
  { id: 'week3-ugc', stage: 'week', stageLabel: 'WEEK 3', icon: '享', title: '隐藏功能探索赛', reward: '+200 积分', type: 'UGC 发布', mode: '人工审核', modeKey: 'manual', status: '可复用', desc: '发布功能探索攻略，内容审核通过后发放积分，沿用社区 UGC 能力。', action: '发布攻略' },
  { id: 'week3-featured', stage: 'week', stageLabel: 'WEEK 3', icon: '精', title: '功能探索内容精选', reward: '+400 积分', type: '社区加精', mode: '人工审核', modeKey: 'manual', status: '可复用', desc: '攻略内容获得社区加精后发放额外奖励，奖励额度待与社区现有规则确认。', action: '查看进度' },
  { id: 'week4-safe', stage: 'week', stageLabel: 'WEEK 4', icon: '安', title: '安全驾驶挑战赛', reward: '挑战奖励', type: '截图 / 评选', mode: '人工审核', modeKey: 'manual', status: '变通实现', desc: '安全得分或连续无急加急转挑战，以行车管家截图作为凭证，不展示具体排名。', action: '上传截图' },
  { id: 'co-report', stage: 'co-create', stageLabel: 'D30', icon: '报', title: '30 天用车报告', reward: '成长值', type: '消息查看', mode: '系统自动', modeKey: 'auto', status: '接口依赖', desc: '在固定时间节点生成并推送 30 天用车报告，用户查看消息后完成任务。', action: '查看报告' },
  { id: 'co-maintenance', stage: 'co-create', stageLabel: 'D30+', icon: '保', title: '首保打卡', reward: '首保权益', type: '首保提醒', mode: '系统自动', modeKey: 'auto', status: '可复用', desc: '变通方案为查看首保回厂提醒，减少对到店和评价数据的依赖。', action: '查看提醒' },
  { id: 'co-creator', stage: 'co-create', stageLabel: 'D30–D90', icon: '达', title: 'NX7 达人认证', reward: '+1000 积分 + 勋章', type: '社区活跃', mode: '系统自动', modeKey: 'auto', status: '需开发', desc: '90 天内累计发布 5 篇有效内容，系统在周期内判定内容存在性并发放勋章。', action: '查看进度' },
  { id: 'co-referral', stage: 'co-create', stageLabel: 'D30–D90', icon: '荐', title: '转介绍共创', reward: '试驾 ¥500 / 购车 ¥2000', type: '推荐购', mode: '系统自动', modeKey: 'auto', status: '需开发', desc: '基于推荐记录和 NX7 车主身份判定，推荐试驾与购车分别获得对应奖励。', action: '去推荐' },
  { id: 'co-shop', stage: 'co-create', stageLabel: 'D30–D90', icon: '购', title: '积分首购任务', reward: '+100 / +300 积分', type: '商城购物', mode: '系统自动', modeKey: 'auto', status: '接口依赖', desc: '首次购买车品发放 100 积分，首次购买保养套餐发放 300 积分，需新商城回传数据。', action: '前往商城' },
  { id: 'graduate', stage: 'graduate', stageLabel: 'D90', icon: '章', title: '90 天毕业礼', reward: '全勤证书 + 成长值', type: '固定节点', mode: '系统自动', modeKey: 'auto', status: '需开发', desc: '在提车后第 90 天定时触发，按任务完成情况发放全勤或普通毕业勋章。', action: '预览证书' }
];

const CONFIRMATIONS = [
  { id: 'reward-model', module: '奖励规则', title: 'NX7 绑车是否配置差异化 300 积分', detail: '现有系统不支持单车型差异化奖励；可先沿用通用绑车奖励。', owner: '古跃华', due: '上线前', status: 'pending', note: '' },
  { id: 'course-traffic', module: '新手首课', title: '视频课程是否需要配置额外引流', detail: '方案 B 只判定完播、取消小测；需确认课程入口和推送节奏。', owner: '运营团队', due: 'D0 配置前', status: 'pending', note: '' },
  { id: 'crm-callback', module: 'CRM 回访', title: '新手启航电话回访的人工核对流程', detail: 'CRM 回访登记暂无自动判定，需明确后台更新任务状态的角色和 SLA。', owner: '陈斌', due: 'D3 上线前', status: 'discussing', note: '建议由客服每日批量回传。' },
  { id: 'ly-interface', module: '车联数据', title: '联友数据回传接口与两周开发前提', detail: '补能、遥控泊车、远程空调与哨兵模式均依赖可稳定回传的数据。', owner: '赖铭志 / LY', due: '开发前 2 周', status: 'discussing', note: '' },
  { id: 'quiz-score', module: '问卷任务', title: 'D7 新手小测的固定题库与通过分数', detail: '已确认沿用问卷能力，仍需确认题目数、随机规则和通过分数。', owner: '产品 / 运营', due: 'D7 配置前', status: 'pending', note: '' },
  { id: 'energy-data', module: '能耗挑战', title: '是否能获取周平均能耗数据', detail: '若可获取则不需用户上传截图；若数据不稳定则保留人工凭证流程。', owner: '车联 / 大数据', due: 'WEEK 1 上线前', status: 'discussing', note: '' },
  { id: 'ranking-display', module: '能耗挑战', title: '用户端不展示具体排名的风险口径', detail: '原始需求已提示排行数据可能引发客诉，建议只展示是否达标。', owner: '法务 / 客服', due: '界面定稿前', status: 'confirmed', note: '原型已按“只展示达标状态”处理。' },
  { id: 'ugc-reward', module: 'UGC 共创', title: '功略加精奖励是否与现有社区额度一致', detail: '若现有加精奖励不是 400 积分，需确认是调整活动口径还是新增奖励场景。', owner: '社区运营', due: 'WEEK 3 上线前', status: 'pending', note: '' },
  { id: 'creator-delete', module: '达人认证', title: '发帖后删除是否计入 5 篇达人任务', detail: '建议在周期结束时判定仍存在的有效内容，避免先发后删完成任务。', owner: '社区产品', due: '规则定稿前', status: 'discussing', note: '建议采用“周期内存在 5 篇”口径。' },
  { id: 'refund-rule', module: '积分首购', title: '退货退款对积分奖励的影响', detail: '需明确奖励发放节点：支付成功、订单完成或过可退期，以及退款后是否扣回。', owner: '商城 / 积分系统', due: '接口联调前', status: 'pending', note: '' }
];

const FEATURES = [
  ['项目门户', '在线入口', '展示 H5、后台、产品文档、待确认事项和功能清单入口。', '五个入口可正常打开。'],
  ['H5', '活动首屏', '展示 NX7 品牌感首屏、当前日期、阶段、积分与进度。', '移动端布局完整，关键信息清晰。'],
  ['H5', '成长地图', '按 D0–D7、WEEK 1–4、共创、毕业礼切换任务。', '阶段筛选与任务列表正确联动。'],
  ['H5', '任务详情', '展示任务说明、奖励、判定方式与实现状态。', '点击卡片弹出详情，支持关闭。'],
  ['H5', '完成状态演示', '支持演示完成 / 取消完成，更新进度与积分。', '刷新后状态仍保留，支持重置。'],
  ['H5', '产品资料入口', 'H5 顶部和底部均提供产品说明和待确认事项入口。', '入口可见且可正常跳转。'],
  ['运营后台', '数据概览', '展示参与车主、完成次数、完成率、待审核数与趋势。', '指标、趋势、阶段完成率和高参与任务完整展示。'],
  ['运营后台', '任务配置列表', '支持搜索、阶段筛选，展示奖励、判定方式与实现状态。', '筛选和搜索结果准确。'],
  ['运营后台', '人工审核', '展示上传照片、截图和 UGC 凭证，支持通过或驳回演示。', '审核操作有清晰反馈。'],
  ['运营后台', '页面导航', '左侧导航在数据、任务、审核、待确认视图间切换。', '四个视图可切换，标题同步更新。'],
  ['待确认事项', '状态管理', '每条事项支持待确认、确认中、已确认三种状态。', '修改后即时保存并更新统计。'],
  ['待确认事项', '备注编辑', '每条事项支持备注输入，自动保存到浏览器。', '页面刷新后备注仍保留。'],
  ['待确认事项', '搜索与筛选', '支持按事项、模块、责任人搜索并按状态筛选。', '搜索和状态筛选可组合使用。'],
  ['待确认事项', '数据导出', '导出包含当前状态与备注的 JSON 文件。', '点击后可下载文件并正确解析。'],
  ['产品文档', '方案说明', '展示项目概述、A/B/C 方案口径、90 天旅程和业务规则。', '文档结构完整且与需求表口径一致。'],
  ['产品文档', '原型边界', '明确 GitHub Pages 静态原型、localStorage 和第三方接口范围。', '交付边界有明确文字说明。'],
  ['功能清单', '在线清单', '按功能域展示说明、验收标准与状态。', '可搜索、可按功能域筛选。'],
  ['交付发布', '响应式适配', 'H5 适配移动端，资料页适配桌面端与窄屏。', '主要页面在目标宽度无重大遮挡。'],
  ['交付发布', 'GitHub Pages', '将所有页面与资源发布到用户 GitHub Pages 仓库的独立目录。', '前端 H5、后台与功能清单均有可访问链接。']
];

const storageKeys = {
  progress: 'nx7-90day-progress-v1',
  confirmations: 'nx7-90day-confirmations-v1'
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

function readJSON(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

function writeJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch { /* Prototype still works without persistence. */ }
}

function escapeHTML(value = '') {
  return String(value).replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
}

function showToast(message) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2300);
}

function currentConfirmations() {
  const stored = readJSON(storageKeys.confirmations, {});
  return CONFIRMATIONS.map(item => ({ ...item, ...(stored[item.id] || {}) }));
}

function persistConfirmation(id, patch) {
  const stored = readJSON(storageKeys.confirmations, {});
  stored[id] = { ...(stored[id] || {}), ...patch };
  writeJSON(storageKeys.confirmations, stored);
}

function confirmationCounts() {
  const items = currentConfirmations();
  return {
    all: items.length,
    pending: items.filter(item => item.status === 'pending').length,
    discussing: items.filter(item => item.status === 'discussing').length,
    confirmed: items.filter(item => item.status === 'confirmed').length
  };
}

function updatePendingBadges() {
  const count = confirmationCounts().pending;
  ['#h5PendingCount', '#adminPendingCount'].forEach(selector => {
    const element = $(selector);
    if (element) element.textContent = String(count);
  });
}

function statusLabel(status) {
  return ({ pending: '待确认', discussing: '确认中', confirmed: '已确认' })[status] || '待确认';
}

function initH5() {
  const list = $('#h5TaskList');
  if (!list) return;
  let stage = 'all';
  let progress = new Set(readJSON(storageKeys.progress, []));
  const dialog = $('#taskDialog');
  let activeTask = null;

  const scoreFor = task => {
    const match = task.reward.match(/\+(\d+)/);
    return match ? Number(match[1]) : 20;
  };

  const updateOverview = () => {
    const points = TASKS.filter(task => progress.has(task.id)).reduce((sum, task) => sum + scoreFor(task), 0);
    $('#h5ProgressText').textContent = `已完成 ${progress.size} / ${TASKS.length} 个任务`;
    $('#h5Points').textContent = points.toLocaleString('zh-CN');
  };

  const render = () => {
    const rows = TASKS.filter(task => stage === 'all' || task.stage === stage);
    list.innerHTML = rows.map(task => `
      <article class="task-card ${progress.has(task.id) ? 'completed' : ''}" data-task-open="${task.id}" tabindex="0" role="button" aria-label="查看${escapeHTML(task.title)}">
        <span class="task-mode ${task.modeKey === 'manual' ? 'manual' : ''}" title="${escapeHTML(task.mode)}"></span>
        <div class="task-icon">${progress.has(task.id) ? '✓' : escapeHTML(task.icon)}</div>
        <div class="task-card-copy"><span>${escapeHTML(task.stageLabel)} · ${escapeHTML(task.type)}</span><h3>${escapeHTML(task.title)}</h3><p>${escapeHTML(task.desc)}</p></div>
        <div class="task-reward"><strong>${escapeHTML(task.reward)}</strong><span>${progress.has(task.id) ? '已完成' : '查看任务'}</span></div>
      </article>`).join('');
    $$('[data-task-open]', list).forEach(card => {
      card.addEventListener('click', () => openTask(card.dataset.taskOpen));
      card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') openTask(card.dataset.taskOpen); });
    });
    updateOverview();
  };

  const openTask = id => {
    activeTask = TASKS.find(task => task.id === id);
    if (!activeTask) return;
    const isDone = progress.has(id);
    $('#taskDialogBody').innerHTML = `
      <span class="task-dialog-tag">${escapeHTML(activeTask.stageLabel)} · ${escapeHTML(activeTask.type)}</span>
      <h2 id="taskDialogTitle">${escapeHTML(activeTask.title)}</h2>
      <p>${escapeHTML(activeTask.desc)}</p>
      <div class="task-detail-grid">
        <div><span>任务奖励</span><strong>${escapeHTML(activeTask.reward)}</strong></div>
        <div><span>判定方式</span><strong>${escapeHTML(activeTask.mode)}</strong></div>
        <div><span>实现状态</span><strong>${escapeHTML(activeTask.status)}</strong></div>
        <div><span>任务阶段</span><strong>${escapeHTML(activeTask.stageLabel)}</strong></div>
      </div>
      <button class="task-dialog-action ${isDone ? 'completed' : ''}" id="toggleTaskComplete" type="button">${isDone ? '已完成，点击取消' : activeTask.action}</button>`;
    $('#toggleTaskComplete').addEventListener('click', () => {
      if (progress.has(id)) { progress.delete(id); showToast('已取消完成状态'); }
      else { progress.add(id); showToast(`任务完成：${activeTask.title}`); }
      writeJSON(storageKeys.progress, [...progress]);
      render();
      dialog.classList.remove('open');
      dialog.setAttribute('aria-hidden', 'true');
    });
    dialog.classList.add('open');
    dialog.setAttribute('aria-hidden', 'false');
  };

  $$('#stageTabs button').forEach(button => button.addEventListener('click', () => {
    stage = button.dataset.stage;
    $$('#stageTabs button').forEach(item => item.classList.toggle('active', item === button));
    render();
  }));
  $('.daily-feature')?.addEventListener('click', () => openTask('week2-course'));
  $('#taskDialogClose')?.addEventListener('click', () => dialog.classList.remove('open'));
  dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.classList.remove('open'); });
  $('#resetProgress')?.addEventListener('click', () => {
    progress = new Set();
    writeJSON(storageKeys.progress, []);
    render();
    showToast('演示进度已重置');
  });
  $('#benefitDemo')?.addEventListener('click', () => showToast('权益中心为业务系统跳转示意'));
  $('#profileDemo')?.addEventListener('click', () => showToast('个人中心为 APP 原生页跳转示意'));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') dialog?.classList.remove('open'); });
  render();
}

function initAdmin() {
  if (!$('#dashboardView')) return;
  const titles = { dashboard: '数据概览', tasks: '任务配置', reviews: '人工审核', confirmations: '待确认事项' };

  const showView = name => {
    $$('.admin-view').forEach(view => view.classList.toggle('active', view.id === `${name}View`));
    $$('[data-admin-view]').forEach(button => button.classList.toggle('active', button.dataset.adminView === name));
    $('#adminTitle').textContent = titles[name];
    $('#adminBreadcrumb').textContent = `运营后台 / ${titles[name]}`;
    if (name === 'confirmations') renderAdminConfirmations();
  };
  $$('[data-admin-view]').forEach(button => button.addEventListener('click', () => showView(button.dataset.adminView)));
  $$('[data-jump-view]').forEach(button => button.addEventListener('click', () => showView(button.dataset.jumpView)));

  const topTasks = TASKS.slice(0, 4);
  $('#topTaskTable').innerHTML = topTasks.map((task, index) => `<div class="compact-row"><span>${index + 1}</span><strong>${escapeHTML(task.title)}</strong><small>${escapeHTML(task.stageLabel)} · ${escapeHTML(task.mode)}</small><small>${(8640 - index * 1120).toLocaleString('zh-CN')} 人完成</small></div>`).join('');

  const renderTaskTable = () => {
    const query = ($('#taskSearch').value || '').trim().toLowerCase();
    const stage = $('#taskStageFilter').value;
    const items = TASKS.filter(task => (stage === 'all' || task.stage === stage) && `${task.title}${task.type}${task.desc}`.toLowerCase().includes(query));
    $('#adminTaskBody').innerHTML = items.map(task => `
      <tr>
        <td class="task-name-cell"><strong>${escapeHTML(task.title)}</strong><small>${escapeHTML(task.desc.slice(0, 34))}…</small></td>
        <td><span class="table-tag">${escapeHTML(task.stageLabel)}</span></td>
        <td>${escapeHTML(task.reward)}</td>
        <td><span class="table-tag">${escapeHTML(task.mode)}</span></td>
        <td><span class="table-status ${['待确认', '接口依赖'].includes(task.status) ? 'risk' : ''}">${escapeHTML(task.status)}</span></td>
        <td><button class="table-action" data-edit-task="${task.id}" type="button">编辑</button></td>
      </tr>`).join('') || '<tr><td colspan="6">没有匹配的任务。</td></tr>';
    $$('[data-edit-task]').forEach(button => button.addEventListener('click', () => showToast(`已打开任务配置：${TASKS.find(task => task.id === button.dataset.editTask)?.title || ''}`)));
  };
  $('#taskSearch').addEventListener('input', renderTaskTable);
  $('#taskStageFilter').addEventListener('change', renderTaskTable);
  renderTaskTable();

  const reviews = [
    ['李晴', '座舱基础设置', '上传 3 张车机设置照片', '12 分钟前'],
    ['周宇', '能耗挑战周', '上传行车管家能耗截图', '28 分钟前'],
    ['林默', '隐藏功能探索赛', '提交 UGC 攻略帖子', '1 小时前']
  ];
  $('#reviewList').innerHTML = reviews.map((item, index) => `<div class="review-row" data-review-row><span class="review-avatar">${item[0][0]}${item[0].slice(-1)}</span><div><strong>${item[0]}</strong><small>NX7 车主 · ID ${86021 + index}</small></div><div><strong>${item[1]}</strong><small>${item[3]}</small></div><div class="review-proof">${item[2]}</div><div class="review-actions"><button class="review-pass" type="button">通过</button><button class="review-reject" type="button">驳回</button></div></div>`).join('');
  $$('.review-actions button').forEach(button => button.addEventListener('click', () => {
    const row = button.closest('[data-review-row]');
    row.classList.add('done');
    row.querySelector('.review-actions').innerHTML = `<span class="table-status ${button.classList.contains('review-reject') ? 'risk' : ''}">${button.textContent === '通过' ? '已通过' : '已驳回'}</span>`;
    showToast(`审核结果已记录：${button.textContent}`);
  }));

  function renderAdminConfirmations() {
    const items = currentConfirmations();
    $('#adminConfirmationList').innerHTML = items.map(item => `
      <article class="admin-confirmation-card" data-confirmation-id="${item.id}">
        <span class="status-pill ${item.status}">${statusLabel(item.status)}</span>
        <div><strong>${escapeHTML(item.title)}</strong><p>${escapeHTML(item.module)} · ${escapeHTML(item.owner)}</p></div>
        <textarea aria-label="${escapeHTML(item.title)}备注" placeholder="填写备注">${escapeHTML(item.note)}</textarea>
        <select aria-label="${escapeHTML(item.title)}确认状态"><option value="pending" ${item.status === 'pending' ? 'selected' : ''}>待确认</option><option value="discussing" ${item.status === 'discussing' ? 'selected' : ''}>确认中</option><option value="confirmed" ${item.status === 'confirmed' ? 'selected' : ''}>已确认</option></select>
      </article>`).join('');
    $$('.admin-confirmation-card').forEach(card => {
      const id = card.dataset.confirmationId;
      const select = $('select', card);
      const textarea = $('textarea', card);
      select.addEventListener('change', () => {
        persistConfirmation(id, { status: select.value });
        updatePendingBadges();
        renderAdminConfirmations();
        showToast('确认状态已保存');
      });
      textarea.addEventListener('change', () => { persistConfirmation(id, { note: textarea.value }); showToast('备注已保存'); });
    });
  }
  renderAdminConfirmations();
  $('#publishConfig').addEventListener('click', () => showToast('配置已保存并发布到演示环境'));
  $('#newTaskDemo').addEventListener('click', () => showToast('新建任务面板为原型演示功能'));
}

function initConfirmations() {
  const list = $('#confirmationList');
  if (!list) return;
  let activeStatus = 'all';

  const renderStats = () => {
    const counts = confirmationCounts();
    $('#confirmationStats').innerHTML = `
      <article><strong>${counts.all}</strong><span>全部事项</span></article>
      <article><strong>${counts.pending}</strong><span>待确认</span></article>
      <article><strong>${counts.discussing}</strong><span>确认中</span></article>
      <article><strong>${counts.confirmed}</strong><span>已确认</span></article>`;
  };
  const render = () => {
    const query = ($('#confirmationSearch').value || '').trim().toLowerCase();
    const items = currentConfirmations().filter(item => (activeStatus === 'all' || item.status === activeStatus) && `${item.title}${item.detail}${item.module}${item.owner}`.toLowerCase().includes(query));
    list.innerHTML = items.map((item, index) => `
      <article class="confirmation-card" data-confirmation-id="${item.id}">
        <div class="confirmation-number"><span>${String(index + 1).padStart(2, '0')}</span><span class="status-pill ${item.status}">${statusLabel(item.status)}</span></div>
        <div class="confirmation-copy"><span>${escapeHTML(item.module)}</span><h2>${escapeHTML(item.title)}</h2><p>${escapeHTML(item.detail)}</p><div class="confirmation-owner"><span>责任人：${escapeHTML(item.owner)}</span><span>期限：${escapeHTML(item.due)}</span></div></div>
        <div class="confirmation-editor">
          <label>确认状态<select><option value="pending" ${item.status === 'pending' ? 'selected' : ''}>待确认</option><option value="discussing" ${item.status === 'discussing' ? 'selected' : ''}>确认中</option><option value="confirmed" ${item.status === 'confirmed' ? 'selected' : ''}>已确认</option></select></label>
          <small>修改后自动保存</small>
          <label>备注<textarea placeholder="填写结论、风险或下一步…">${escapeHTML(item.note)}</textarea></label>
        </div>
      </article>`).join('') || '<article class="confirmation-card"><div class="confirmation-copy"><h2>没有匹配的事项</h2><p>请调整搜索关键词或状态筛选。</p></div></article>';
    $$('.confirmation-card[data-confirmation-id]').forEach(card => {
      const id = card.dataset.confirmationId;
      const select = $('select', card);
      const textarea = $('textarea', card);
      select.addEventListener('change', () => {
        persistConfirmation(id, { status: select.value });
        renderStats();
        render();
        updatePendingBadges();
        showToast('确认状态已保存');
      });
      textarea.addEventListener('change', () => { persistConfirmation(id, { note: textarea.value }); showToast('备注已保存'); });
    });
    renderStats();
  };
  $('#confirmationSearch').addEventListener('input', render);
  $$('#confirmationFilters button').forEach(button => button.addEventListener('click', () => {
    activeStatus = button.dataset.status;
    $$('#confirmationFilters button').forEach(item => item.classList.toggle('active', item === button));
    render();
  }));
  $('#exportConfirmations').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(currentConfirmations(), null, 2)], { type: 'application/json;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'NX7-90天成长计划-待确认事项.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    showToast('待确认事项已导出');
  });
  render();
}

function initFeatures() {
  if (!$('#featureBody')) return;
  const domains = [...new Set(FEATURES.map(item => item[0]))];
  $('#featureDomain').innerHTML += domains.map(domain => `<option value="${escapeHTML(domain)}">${escapeHTML(domain)}</option>`).join('');
  const render = () => {
    const query = ($('#featureSearch').value || '').trim().toLowerCase();
    const domain = $('#featureDomain').value;
    const rows = FEATURES.filter(item => (domain === 'all' || item[0] === domain) && item.join('').toLowerCase().includes(query));
    $('#featureBody').innerHTML = rows.map((item, index) => `<tr><td>${String(index + 1).padStart(2, '0')}</td><td><span class="table-tag">${escapeHTML(item[0])}</span></td><td><strong>${escapeHTML(item[1])}</strong></td><td>${escapeHTML(item[2])}</td><td>${escapeHTML(item[3])}</td><td><span class="done-badge">已完成</span></td></tr>`).join('');
    $('#featureSummary').innerHTML = `<article><strong>${FEATURES.length}</strong><span>全部功能</span></article><article><strong>${domains.length}</strong><span>功能域</span></article><article><strong>${rows.length}</strong><span>当前筛选结果</span></article><article><strong>V1.0</strong><span>交付版本</span></article>`;
  };
  $('#featureSearch').addEventListener('input', render);
  $('#featureDomain').addEventListener('change', render);
  render();
}

function initDocumentTOC() {
  const links = $$('.document-toc > a');
  if (!links.length) return;
  const sections = links.map(link => $(link.getAttribute('href'))).filter(Boolean);
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
    if (!visible) return;
    links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${visible.target.id}`));
  }, { rootMargin: '-15% 0px -70% 0px' });
  sections.forEach(section => observer.observe(section));
}

updatePendingBadges();
initH5();
initAdmin();
initConfirmations();
initFeatures();
initDocumentTOC();
