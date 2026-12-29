// 按「活动指引」BB08J2 的行序保留未划线任务。保留原任务 ID，以便读取已有进度。
const TASK_DEFINITIONS = [
  { id: 'd0-bind', stage: 'start', stageLabel: 'D0', icon: 'carVerified', type: '建联', mode: '系统自动', modeKey: 'auto', action: '去认证' },
  { id: 'd0-profile', stage: 'start', stageLabel: 'D0', icon: 'profile', type: '资料填充', mode: '系统自动', modeKey: 'auto', action: '完善资料' },
  { id: 'd0-course', stage: 'start', stageLabel: 'D0', icon: 'video', type: '视频学习', mode: '系统自动', modeKey: 'auto', action: '开始学习' },
  { id: 'd3-callback', stage: 'start', stageLabel: 'D0', icon: 'profile', type: '电话回访', mode: '人工审核', modeKey: 'manual', action: '查看回访' },
  { id: 'd1-cockpit', stage: 'start', stageLabel: 'D1–D7', icon: 'settings', requiresPhoto: true },
  { id: 'd2-course', stage: 'start', stageLabel: 'D1–D7', icon: 'video', type: '视频学习', mode: '系统自动', modeKey: 'auto', action: '开始学习' },
  { id: 'd3-energy', stage: 'start', stageLabel: 'D1–D7', icon: 'charge', requiresPhoto: true },
  { id: 'd4-adas', stage: 'start', stageLabel: 'D1–D7', icon: 'parking', requiresPhoto: true },
  { id: 'd5-voice', stage: 'start', stageLabel: 'D1–D7', icon: 'temperature', requiresPhoto: true },
  { id: 'remote-unlock', stage: 'start', stageLabel: 'D1–D7', icon: 'unlock', requiresPhoto: true },
  { id: 'd6-custom', stage: 'start', stageLabel: 'D1–D7', icon: 'sentry', requiresPhoto: true },
  { id: 'd7-quiz', stage: 'start', stageLabel: 'D1–D7', icon: 'quiz', type: '问卷类', mode: '系统自动', modeKey: 'auto', action: '开始答题' },
  { id: 'week1-energy', stage: 'week', stageLabel: 'WEEK 2', icon: 'efficiency', requiresPhoto: true },
  { id: 'week2-course', stage: 'week', stageLabel: 'WEEK 3', icon: 'video', type: '视频学习', mode: '系统自动', modeKey: 'auto', action: '开始学习' },
  { id: 'week3-ugc', stage: 'week', stageLabel: 'WEEK 3', icon: 'explore', type: 'UGC 发布', mode: '社区审核', modeKey: 'community', action: '去发帖' },
  { id: 'week3-featured', stage: 'week', stageLabel: 'WEEK 3', icon: 'featured', type: '社区加精', mode: '社区精选', modeKey: 'community', action: '去参赛' },
  { id: 'driving-score', stage: 'week', stageLabel: 'WEEK 4', icon: 'safety', requiresPhoto: true },
  { id: 'assist-learning', stage: 'week', stageLabel: 'WEEK 4', icon: 'video', requiresPhoto: true },
  { id: 'assist-experience', stage: 'week', stageLabel: 'WEEK 4', icon: 'assistance', requiresPhoto: true },
  { id: 'co-maintenance', stage: 'co-create', stageLabel: 'D30+', icon: 'service', type: '首保提醒', mode: '系统自动', modeKey: 'auto', action: '查看提醒' },
  { id: 'co-advanced', stage: 'co-create', stageLabel: 'D30+', icon: 'video', type: '视频学习', mode: '系统自动', modeKey: 'auto', action: '开始学习' },
  { id: 'co-creator', stage: 'co-create', stageLabel: 'D30–D90', icon: 'creator', type: '社区活跃', mode: '系统自动', modeKey: 'auto', action: '去发帖' },
  { id: 'co-referral', stage: 'co-create', stageLabel: 'D30–D90', icon: 'referral', type: '推荐购', mode: '系统自动', modeKey: 'auto', action: '去推荐' },
  { id: 'co-shop', stage: 'co-create', stageLabel: 'D30–D90', icon: 'shopping', type: '商城购物', mode: '系统自动', modeKey: 'auto', action: '前往商城' },
  { id: 'graduate', stage: 'graduate', stageLabel: 'D90', icon: 'graduation', type: '固定节点', mode: '系统自动', modeKey: 'auto', action: '预览证书' }
];

// 「最终任务名称」「最终任务完成条件」「任务奖励」用于卡片，「完成指引」「达标条件」用于弹窗。
const H5_TASK_COPY = {
  'd0-bind': {
    title: '绑定 APP · 首见礼', desc: '完成认证后可领取', reward: '+300积分',
    guide: '打开东风日产APP-【我的】-【绑定车辆】，扫描车机二维码或手动填写绑定信息，按页面提示完成车主认证',
    condition: '完成车主认证后可领取'
  },
  'd0-profile': {
    title: '新手报到', desc: '完善昵称、性别、我的地址满3项', reward: '+30成长值',
    guide: '打开东风日产APP-【我的】-点击头像-完善昵称、性别、收货地址等个人信息',
    condition: '完善昵称、性别、收货地址'
  },
  'd0-course': {
    title: '新手第一课', desc: '完播视频后发放', reward: '+20成长值',
    guide: '打开新手第一课，播放任务视频至结束',
    condition: '视频完整播放'
  },
  'd3-callback': {
    title: '新手启航电话回访', desc: '电话回访确认后发放', reward: '+10成长值',
    guide: '接听新手启航电话回访，并按工作人员提示完成确认',
    condition: '电话回访确认后发放'
  },
  'd1-cockpit': {
    title: '座舱基础设置', desc: '上传车机照片审核后发放', reward: '+10成长值',
    guide: '在车辆中控屏上完成座舱基础设置后，拍摄能看清车机设置的照片，上传并提交审核',
    condition: '车机照片审核通过后发放'
  },
  'd2-course': {
    title: '要点视频观看', desc: '完播视频后发放', reward: '+10成长值',
    guide: '观看指定要点视频',
    condition: '视频完整播放'
  },
  'd3-energy': {
    title: '补能打卡', desc: '首次充电后发放', reward: '+50成长值',
    guide: '完成首次充电（通过行车管家获取，时效性：慢充每天更新两次12:00&20:00，快充8:00~20:00，每4个小时更新一次，建议T+1）',
    condition: '首次补能数据回传成功'
  },
  'd4-adas': {
    title: '遥控泊车', desc: '完成遥控泊车后发放', reward: '+50成长值',
    guide: '打开东风日产APP-【爱车】-遥控泊车（车联反馈通过蓝牙实现，无后台数据！！）',
    condition: '遥控泊车功能使用记录回传'
  },
  'd5-voice': {
    title: '远程开空调', desc: '操作远程开空调功能后发放', reward: '+30成长值',
    guide: '打开东风日产APP-【爱车】-预设温度-开启空调',
    condition: '上传APP开空调照片审核后发放'
  },
  'remote-unlock': {
    title: '远程解锁', desc: '操作远程解锁功能3次后发放', reward: '+20成长值',
    guide: '打开东风日产APP-【爱车】-车锁(实时获取数据，接口建群沟通，2~3周测试联调或者访问bdp数据表)',
    condition: '远程解锁≥3次'
  },
  'd6-custom': {
    title: '开启哨兵模式', desc: '操作远程开启哨兵模式后发放', reward: '+20成长值',
    guide: '打开东风日产APP-【爱车】-哨兵模式(实时获取数据，接口建群沟通，2~3周测试联调或者访问bdp数据表)',
    condition: '开启哨兵模式操作记录回传'
  },
  'd7-quiz': {
    title: '新手小测', desc: '完成问卷答题后发放', reward: '+50积分',
    guide: '进入新手小测页面作答并提交试卷',
    condition: '10 道题目测试通关'
  },
  'week1-energy': {
    title: '能耗挑战周 · 平均电耗达标', desc: '上传能耗图片审核后发放', reward: '+30成长值',
    guide: '上传能耗得分截图',
    condition: '上传能耗得分截图，且达到平均电耗值即发放'
  },
  'week2-course': {
    title: '会员体系小课', desc: '完播视频后发放', reward: '+20成长值',
    guide: '打开会员体系介绍课程，观看至视频结束',
    condition: '视频完整播放'
  },
  'week3-ugc': {
    title: '攻略投稿', desc: '社区投稿审核通过后发放', reward: '+200积分',
    guide: '打开东风日产APP/人车生活小程序，点击右上角的“+”，发布用车攻略',
    condition: '投稿内容审核通过'
  },
  'week3-featured': {
    title: '功能探索 UGC内容精选', desc: '社区投稿评精选后发放', reward: '加精 +400积分',
    guide: '打开东风日产APP/人车生活小程序，点击右上角的“+”，发布用车攻略且内容被精选',
    condition: '帖子被标记精选'
  },
  'driving-score': {
    title: '驾驶行为得分≥95分', desc: '点击任务上传驾驶行为得分截图判断，得分≥95分发放', reward: '+30成长值',
    guide: '打开东风日产APP-【爱车】-车辆健康-驾驶行为≥95分',
    condition: '上传驾驶行为得分截图判断，得分≥95分发放'
  },
  'assist-learning': {
    title: '驾驶辅助学习', desc: '点击任务上传驾驶辅助视频截图，审核通过后发放', reward: '+50成长值',
    guide: '打开东风日产APP-【爱车】-驾驶辅助学习-观看视频-上传视频截图',
    condition: '上传驾驶辅助视频截图，审核通过后发放'
  },
  'assist-experience': {
    title: '组合驾驶辅助体验', desc: '点击任务上传组合驾驶辅助统计截图，组合驾驶时长大于10分钟或5公里，审核通过后发放', reward: '+50成长值',
    guide: '打开东风日产APP-【爱车】-行程管家-组合驾驶辅助里程-组合驾驶辅助统计截图',
    condition: '上传组合驾驶辅助统计截图，组合驾驶时长大于10分钟或5公里，审核通过后发放'
  },
  'co-maintenance': {
    title: '首保提醒', desc: '首保回厂提醒信息查看并到店首保后发放', reward: '+300积分',
    guide: '查看首保回厂提醒信息，并按建议时间或里程（购车6个月或行驶5000公里，以先到者为准）完成首保',
    condition: '首保回厂提醒信息查看且到店完成首保后发放奖励（到店首保不限于90天内完成）'
  },
  'co-advanced': {
    title: '进阶学堂', desc: '完播视频后发放', reward: '+50成长值',
    guide: '依次观看进阶学堂全部 3 期课程视频',
    condition: '3 期课程全部完播'
  },
  'co-creator': {
    title: '达人认证', desc: '60天内发帖≥5篇发放', reward: '+1000积分+达人勋章',
    guide: '60天内发帖≥5篇',
    condition: '60天内发帖≥5篇'
  },
  'co-referral': {
    title: '转介绍共创', desc: '推荐购车后发放（积分）', reward: '购车2000积分',
    guide: '分享推荐链接，好友通过分享的推荐链接完成购车',
    condition: '好友到店购车'
  },
  'co-shop': {
    title: '积分首购任务', desc: '在商城使用积分下单车品或保养套餐', reward: '购物100积分+套餐300积分',
    guide: '在商城使用积分下单车品或保养套餐',
    condition: '订单支付完成、积分消耗成功'
  },
  'graduate': {
    title: '90 天毕业礼', desc: '90天到期发放', reward: '勋章+成长值',
    guide: '自绑定车辆起，完成对应新手成长链路',
    condition: '绑车满 90 天且满足成长主线条件'
  }
};

// 车主端、运营后台和功能清单共用任务顺序与文案。
const TASKS = TASK_DEFINITIONS.map(definition => {
  const task = { ...definition, ...H5_TASK_COPY[definition.id] };
  if (!task.requiresPhoto) return task;
  return { ...task, type: '图片上传', mode: '人工审核', modeKey: 'manual', action: '上传图片' };
});
const activeTaskIds = new Set(TASKS.map(task => task.id));
const manualTaskIds = new Set(TASKS.filter(task => task.modeKey === 'manual').map(task => task.id));

const H5_NO_JUMP_TASKS = new Set([
  'd3-callback', 'd1-cockpit', 'd3-energy',
  'co-maintenance', 'graduate'
]);
const H5_VERSION_ONE_TASKS = {
  'd3-energy': { type: '首次充电', modeKey: 'auto', action: '查看进度' },
  'd4-adas': { type: '遥控泊车', modeKey: 'auto', action: '体验功能' },
  'remote-unlock': { type: 'APP 远控', modeKey: 'auto', action: '查看指引' },
  'd6-custom': { type: '个性化', modeKey: 'auto', action: '查看指引' }
};

function needsImageProof(task) {
  return task.type === '图片上传';
}
const H5_MINI_JUMP_RULES = {
  'd0-bind': 'app-toast',
  'd4-adas': 'mini-unavailable',
  'remote-unlock': 'mini-unavailable',
  'd6-custom': 'mini-unavailable'
};
const H5_PLATFORM_NAMES = { app: 'APP', mini: '小程序' };
const H5_COMMUNITY_TARGETS = {
  app: { title: '社区发帖', image: 'guide-community-app.jpg', alt: 'APP 社区发帖页面截图，含标题、正文和提交按钮。' },
  mini: { title: '社区发帖', image: 'guide-community-mini.jpg', alt: '小程序社区发帖页面截图，含推荐话题和提交按钮。' }
};
const H5_SHOP_TARGET = { title: '商城首页', image: 'guide-shop.png', alt: '东风日产商城首页，车品和保养套餐购物入口' };
const H5_TARGETS = {
  'co-shop': { app: H5_SHOP_TARGET, mini: H5_SHOP_TARGET },
  'd0-bind': { app: { title: '绑定车辆', image: 'guide-bind-app.jpg', alt: 'APP 绑定车辆页，提供扫码绑车和手动填写两种方式' } },
  'd0-profile': {
    app: { title: '个人信息', image: 'guide-profile-app.jpg', alt: 'APP 个人信息页截图，含昵称、性别、我的地址入口。账号资料已遮盖。' },
    mini: { title: '用户信息', image: 'guide-profile-mini.jpg', alt: '小程序用户信息页截图，含昵称、性别、收货地址入口和保存按钮。账号资料已遮盖。' }
  },
  'd4-adas': { app: { title: '遥控泊车', image: 'guide-parking-app.jpg', alt: 'APP 遥控泊车页面截图，含遥控泊车和遥控直行入口。' } },
  'remote-unlock': { app: { title: '远程解锁', image: 'guide-unlock-app.jpg', alt: '东风日产 APP「爱车」页，显示车门解锁入口。' } },
  'd6-custom': { app: { title: '哨兵模式', image: 'guide-sentry-app.jpg', alt: 'APP 哨兵模式页面截图，含哨兵模式开关。' } },
  'week3-ugc': H5_COMMUNITY_TARGETS,
  'week3-featured': H5_COMMUNITY_TARGETS,
  'co-creator': H5_COMMUNITY_TARGETS,
  'co-referral': {
    app: { title: 'Ni+ 合伙人任务 · 推荐', image: 'guide-referral-app.jpg', alt: 'APP 的 Ni+ 合伙人任务推荐页，含推荐表单和分享给好友入口。' },
    mini: { title: 'Ni+ 合伙人任务 · 推荐', image: 'guide-referral-mini.jpg', alt: '小程序的 Ni+ 合伙人任务推荐页，含推荐表单和分享给好友入口。' }
  }
};

const TASK_ICON_PATHS = {
  carVerified: 'M4 16v3m16-3v3M5 11l1.5-4h5M4 16h16v-3a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3Zm3-2h.01m9.99 0h.01M14 6l2 2 4-4',
  profile: 'M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm3 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm-3 5a3 3 0 0 1 6 0m2-7h3m-3 5h3',
  video: 'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm5 4 5 3-5 3V9Z',
  settings: 'M6 3v5m0 4v9m6-18v10m0 4v4m6-18v3m0 4v11M6 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm6 5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm6-7a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  charge: 'M6 6h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm16 4v4m-9-6-3 5h4l-3 3',
  parking: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm4 14V7h4a2.5 2.5 0 1 1 0 5H9',
  temperature: 'M12 3v18m-3-16 3 3 3-3m-6 14 3-3 3 3M4.2 7.5l15.6 9m-15.4-6 4.1-1.1-1.1-4.1m9.2 13.4-1.1-4.1 4.1-1.1M4.2 16.5l15.6-9m-15.4 6 4.1 1.1-1.1 4.1m9.2-13.4-1.1 4.1 4.1 1.1',
  unlock: 'M7 11V8a5 5 0 0 1 9.8-1.4M6 11h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2Zm6 5v1',
  sentry: 'M3 12s3.5-5.5 9-5.5 9 5.5 9 5.5-3.5 5.5-9 5.5S3 12 3 12Zm9 2.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  quiz: 'M9 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3M9 3h6v4H9zM8 13l2 2 5-5m-7 8h8',
  efficiency: 'M4 18a8 8 0 1 1 16 0H4Zm8-3 4-4M7 12l1 1m4-4v1m4 5h1',
  explore: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.5 5.5-2 5-5 2 2-5 5-2Z',
  featured: 'm12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z',
  safety: 'M12 3c2.5 2 4.5 2.8 8 3v5c0 4.7-2.5 7.7-8 10-5.5-2.3-8-5.3-8-10V6c3.5-.2 5.5-1 8-3Zm-3.5 9 2.4 2.4 4.6-4.6',
  assistance: 'M3 20 6 4m15 16L18 4M8 12l1.5-4h5l1.5 4m-8 0h8q1 0 1 1v4H7v-4q0-1 1-1Zm1 5v2m6-2v2m-5.5-4.5h.5m4 0h.5',
  report: 'M6 3h8l4 4v14H6V3Zm8 0v5h4m-9 9v-3m3 3v-6m3 6v-4',
  service: 'M14.2 6.8a5 5 0 0 1 5.2-2.6l-3 3 .6 2.1 2.1.6 3-3a5 5 0 0 1-6.2 5.7L8 20.5a2.1 2.1 0 0 1-3-3l7.9-7.9a5 5 0 0 1 1.3-2.8Z',
  creator: 'M12 3 15 5l3.5.4.9 3.4L22 12l-2.6 3.2-.9 3.4-3.5.4-3 2-3-2-3.5-.4-.9-3.4L2 12l2.6-3.2.9-3.4L9 5l3-2Zm-3 9 2 2 4-4',
  referral: 'M6 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm12-6a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm0 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM8 11l8-4m-8 6 8 4',
  shopping: 'M5 8h14l1 13H4L5 8Zm4 1V6a3 3 0 0 1 6 0v3',
  graduation: 'm2 10 10-5 10 5-10 5-10-5Zm5 3v4c3 2.7 7 2.7 10 0v-4m5-3v6'
};

const CONFIRMATIONS = [
  { id: 'reward-model', module: '奖励规则', title: 'NX7 绑车是否配置差异化 300 积分', detail: '现有系统不支持单车型差异化奖励；可先沿用通用绑车奖励。', owner: '古跃华', due: '上线前', status: 'pending', note: '' },
  { id: 'quiz-score', module: '问卷任务', title: 'D7 新手小测的固定题库与通过分数', detail: '已确认沿用问卷能力，仍需确认题目数、随机规则和通过分数。', owner: '产品 / 运营', due: 'D7 配置前', status: 'pending', note: '' },
  { id: 'energy-data', module: '能耗挑战', title: '是否能获取周平均能耗数据', detail: '若可获取则不需用户上传截图；若数据不稳定则保留人工凭证流程。', owner: '车联 / 大数据', due: 'WEEK 1 上线前', status: 'discussing', note: '' },
  { id: 'ranking-display', module: '能耗挑战', title: '用户端不展示具体排名的风险口径', detail: '原始需求已提示排行数据可能引发客诉，建议只展示是否达标。', owner: '法务 / 客服', due: '界面定稿前', status: 'confirmed', note: '原型已按“只展示达标状态”处理。' },
  { id: 'refund-rule', module: '积分首购', title: '退货退款对积分奖励的影响', detail: '需明确奖励发放节点：支付成功、订单完成或过可退期，以及退款后是否扣回。', owner: '商城 / 积分系统', due: '接口联调前', status: 'pending', note: '' }
];

const H5_GENERAL_FEATURES = [
  ['车主端 H5', '活动首页', '车主认证', '登录提示', '未登录时可浏览活动页。点击任务、周次、奖励、规则和其他活动入口时提示登录，登录后留在当前页面，由用户再次操作。'],
  ['车主端 H5', '活动首页', '车主认证', '绑车认证状态', '非 NX7 车主收到活动限制提示，点击「知道了」退出活动。未绑车时仅开放「绑定 APP · 首见礼」，达标后解锁已开放周次的其他任务，并同步「我的」页认证状态。'],
  ['车主端 H5', '活动首页', '进度与奖励', '成长进度总览', '展示活动天数、当前阶段、任务完成进度、累计积分及成长值。'],
  ['车主端 H5', '活动首页', '进度与奖励', '活动结束提示', '从个人首次进入活动页起计时 90 天，展示截止时间。到期后天数停在第 90 天，关闭做任务、提交和补交入口，期内已达标的奖励仍可领取。'],
  ['车主端 H5', '每周任务', '成长地图', '切换任务周次', '展示五周任务标签，选择已开放周次可切换任务列表，点击未开放周次时提示敬请期待。'],
  ['车主端 H5', '每周任务', '成长地图', '本周目的', '根据当前所选周次展示一句话的任务目标。'],
  ['车主端 H5', '每周任务', '任务交互', '查看任务说明', '从任务卡片点击「去完成」，查看操作指引和达标条件，有可用截图时可预览对应的 APP 或小程序页面。'],
  ['车主端 H5', '每周任务', '任务交互', '上传凭证并提交审核', '人工审核任务支持上传 JPG、PNG 或 WebP 图片，单张最大 3 MB，提交后进入待审核。'],
  ['车主端 H5', '每周任务', '任务交互', '驳回反馈与重新提交', '展示驳回原因。每项任务仅可在个人活动结束前补交 1 次，补交仍未通过或逾期均视为未达标。'],
  ['车主端 H5', '每周任务', '任务交互', '领取任务奖励', '待领取任务可点击「立即领取」，领取后展示完成状态并更新奖励。']
];

const ADMIN_FEATURES = [
  ['运营后台', '数据概览', '核心指标', '累计参与车主', '展示原型中已纳入活动统计的车主总数。'],
  ['运营后台', '数据概览', '核心指标', '今日参与车主', '按北京时间统计当日参与的去重车主数。'],
  ['运营后台', '数据概览', '核心指标', '累计发放积分', '汇总已完成任务中可计入的固定积分。'],
  ['运营后台', '数据概览', '核心指标', '累计发放成长值', '汇总已完成任务中可计入的固定成长值。'],
  ['运营后台', '数据概览', '核心指标', '任务完成次数', '汇总所有车主的已完成任务数量。'],
  ['运营后台', '数据概览', '核心指标', '平均完成率', '按所有车主的已完成任务数占应完成任务总数的比例展示。'],
  ['运营后台', '数据概览', '核心指标', '待人工审核', '统计当前仍待审核的凭证记录数。'],
  ['运营后台', '数据概览', '参与车主', '参与车主列表', '展示脱敏姓名和手机号、车架号后 4 位、提车日期、当前节点、任务进度、累计奖励和状态。'],
  ['运营后台', '数据概览', '参与车主', '搜索车主', '根据姓名、手机号或车架号后 4 位查找车主。'],
  ['运营后台', '数据概览', '参与车主', '按车主状态筛选', '按进行中或已完成筛选，可与搜索条件组合使用。'],
  ['运营后台', '数据概览', '参与车主', '查看车主任务明细', '展示指定车主的各任务节点、状态及已驳回任务的驳回原因。'],
  ['运营后台', '数据概览', '参与车主', '导出列表明细', '将当前搜索及状态筛选结果导出为 CSV，姓名和手机号保留脱敏显示。'],
  ['运营后台', '数据概览', '参与车主', '导出每日参与名单', '选择北京时间日期，导出当日去重后的车主名单。'],
  ['运营后台', '数据概览', '趋势与统计', '任务参与趋势', '展示近 14 日参与人数及完成人数的走势。'],
  ['运营后台', '数据概览', '趋势与统计', '阶段完成率', '按新手启程、周挑战、共创和毕业礼汇总任务完成率。'],
  ['运营后台', '数据概览', '趋势与统计', '高参与任务', '按任务完成人数展示前四项及各自的完成人数。'],
  ['运营后台', '人工审核', '审核记录', '审核状态汇总', '分别展示待审核、已通过和已驳回的记录数量。'],
  ['运营后台', '人工审核', '审核记录', '审核记录列表', '展示车主脱敏信息、任务名称、提交日期、提交次数和审核状态，待审核记录优先展示。'],
  ['运营后台', '人工审核', '审核记录', '查看任务凭证', '打开凭证弹窗查看提交说明、图片和已有驳回原因。'],
  ['运营后台', '人工审核', '审核处理', '通过审核', '通过待审核凭证后，将对应任务更新为已完成并计入任务进度。'],
  ['运营后台', '人工审核', '审核处理', '填写原因并驳回', '区分首次提交和唯一一次补交。填写驳回原因后同步给车主，补交被驳回或活动到期后无法再次提交。'],
  ['运营后台', '后台导航', '页面切换', '切换后台页面', '在数据概览、人工审核和待确认事项之间切换。']
];

const storageKeys = {
  progress: 'nx7-90day-progress-v1',
  confirmations: 'nx7-90day-confirmations-v1',
  ownerActivity: 'nx7-90day-owner-activity-v1',
  sampleDate: 'nx7-90day-sample-date-v1',
  h5FirstVisit: 'nx7-90day-h5-first-visit-v1',
  h5StarterDeadline: 'nx7-90day-h5-starter-deadline-v1',
  h5Preview: 'nx7-90day-h5-preview-v1',
  h5LoggedIn: 'nx7-90day-h5-logged-in-v1',
  h5Version: 'nx7-90day-h5-version'
};
const REVIEW_IMAGE_MAX_MB = 3;
const REVIEW_IMAGE_MAX_BYTES = REVIEW_IMAGE_MAX_MB * 1024 * 1024;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

function readJSON(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

function writeJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch { return false; }
}

function reviewImageTransaction(mode, operation) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('nx7-90day-review-images', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('images');
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const database = request.result;
      try {
        const transaction = database.transaction('images', mode);
        const result = operation(transaction.objectStore('images'));
        transaction.oncomplete = () => { database.close(); resolve(result.result); };
        transaction.onabort = () => { database.close(); reject(transaction.error); };
      } catch (error) {
        database.close();
        reject(error);
      }
    };
  });
}

function removeReviewImage(key) {
  if (key) reviewImageTransaction('readwrite', images => images.delete(key)).catch(() => {});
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

const SAMPLE_OWNERS = [
  { id: '86021', name: '李晴', phone: '19900008621', vin: 'A621', days: 18, visits: [0, 2, 5, 10], done: 0 },
  { id: '86022', name: '周宇', phone: '19900008622', vin: 'B622', days: 12, visits: [0, 1, 7], done: 6 },
  { id: '86023', name: '林默', phone: '19900008623', vin: 'C623', days: 25, visits: [1, 3, 8, 12], done: 10 },
  { id: '86024', name: '陈可', phone: '19900008624', vin: 'D624', days: 6, visits: [0, 2, 4], done: 4 },
  { id: '86025', name: '王宁', phone: '19900008625', vin: 'E625', days: 93, visits: [0, 3, 6, 9, 13], done: TASKS.length },
  { id: '86026', name: '赵雨', phone: '19900008626', vin: 'F626', days: 42, visits: [2, 6, 11], done: 13 }
];
const DEMO_OWNER = SAMPLE_OWNERS[0].id;
const SAMPLE_REVIEWS = [
  ['86021', 'd1-cockpit', '示例凭证：车机设置照片'],
  ['86022', 'week1-energy', '示例凭证：行车管家能耗截图']
];
const TASK_STATES = {
  todo: '未完成', pending: '待审核', rejected: '已驳回', completed: '已完成'
};
const shanghaiDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit'
});
function todayInShanghai(at = new Date()) {
  const parts = Object.fromEntries(shanghaiDate.formatToParts(at).map(part => [part.type, part.value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}
const formatNumber = new Intl.NumberFormat('zh-CN');

function dateOffset(date, days) {
  const shifted = new Date(`${date}T00:00:00Z`);
  shifted.setUTCDate(shifted.getUTCDate() + days);
  return shifted.toISOString().slice(0, 10);
}

function sampleDate() {
  const saved = readJSON(storageKeys.sampleDate, null);
  if (saved) return saved;
  const today = todayInShanghai();
  writeJSON(storageKeys.sampleDate, today);
  return today;
}

function activity() {
  const saved = readJSON(storageKeys.ownerActivity, {});
  const legacy = readJSON(storageKeys.progress, []);
  return { reviews: {}, automatic: {}, visits: [], legacy, ...saved };
}

function reviewKey(ownerId, taskId) {
  return `${ownerId}:${taskId}`;
}

function reviewRecords(state) {
  const initial = Object.fromEntries(SAMPLE_REVIEWS.map(([ownerId, taskId, text]) => [
    reviewKey(ownerId, taskId),
    { ownerId, taskId, status: 'pending', text, attempt: 1, submittedDate: sampleDate() }
  ]));
  // 任务改由社区审核后保留历史结果，旧的待审图片不再进入活动审核队列。
  return Object.fromEntries(Object.entries({ ...initial, ...state.reviews })
    .filter(([, record]) => activeTaskIds.has(record.taskId) &&
      (record.status !== 'pending' || manualTaskIds.has(record.taskId))));
}

function taskState(owner, task, state, reviews) {
  const review = reviews[reviewKey(owner.id, task.id)];
  if (review) return review.status;
  if (owner.id === DEMO_OWNER) {
    return (state.automatic[task.id] || state.legacy.includes(task.id)) ? 'completed' : 'todo';
  }
  return TASKS.indexOf(task) < owner.done ? 'completed' : 'todo';
}

function rewardTotals(tasks) {
  return tasks.reduce((total, { task }) => {
    const reward = task.reward;
    if (task.id !== 'co-shop') total.points += Number(reward.match(/(\d+)\s*积分/)?.[1] || 0);
    total.growth += Number(reward.match(/\+(\d+)\s*成长值/)?.[1] || 0);
    return total;
  }, { points: 0, growth: 0 });
}

function ownerSnapshot(owner, state, reviews) {
  const delivered = dateOffset(sampleDate(), -owner.days);
  const day = Math.max(0, Math.round((Date.parse(todayInShanghai()) - Date.parse(delivered)) / 86400000));
  const tasks = TASKS.map((task, index) => {
    const review = reviews[reviewKey(owner.id, task.id)];
    const status = taskState(owner, task, state, reviews);
    let completedDate = null;
    if (status === 'completed') {
      completedDate = review?.decidedDate || (owner.id === DEMO_OWNER ? state.automatic[task.id] : null);
      if (!completedDate) completedDate = dateOffset(sampleDate(), -owner.visits[index % owner.visits.length]);
    }
    return { task, status, review, completedDate };
  });
  const completed = tasks.filter(item => item.status === 'completed');
  const rewards = rewardTotals(completed);
  return {
    ...owner, delivered, tasks, rewards, completed: completed.length,
    maskedName: owner.name.slice(0, 1) + '*'.repeat(owner.name.length - 1),
    maskedPhone: owner.phone.slice(0, 3) + '****' + owner.phone.slice(-4),
    status: completed.length === TASKS.length ? 'completed' : 'active',
    node: day >= 90 ? 'D90 · 毕业礼' : `D${day}`,
    visits: new Set([...owner.visits.map(offset => dateOffset(sampleDate(), -offset)), ...(owner.id === DEMO_OWNER ? state.visits : [])])
  };
}

function saveActivity(state, message, onSuccess) {
  if (!writeJSON(storageKeys.ownerActivity, state)) {
    showToast('保存失败，当前浏览器存储空间不足或不可用。');
    return false;
  }
  onSuccess();
  showToast(message);
  return true;
}

const H5_ACTIVITY_DAYS = 90;
const DAY_MS = 86_400_000;
const REVIEW_LIMIT_TEXT = '每项任务被驳回后，仅可在活动结束前补交 1 次。';
const noRetriesLeft = review => review?.attempt >= 2;
const H5_BIND_TASK = 'd0-bind';
const H5_STARTER_TASKS = new Set([H5_BIND_TASK, 'd0-profile']);
const H5_STARTER_DURATION = 7 * 24 * 60 * 60 * 1000;
const H5_STARTER_CLOSED = '已过7天时效，任务已关闭';

function firstActivityVisit(starterDeadline) {
  const saved = readJSON(storageKeys.h5FirstVisit, null);
  // 旧版只存上海日期，优先从原始 7 天截止时间还原首次进入时刻。
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(saved);
  let start = Date.parse(dateOnly ? saved + 'T00:00:00+08:00' : saved);
  if (dateOnly && Number.isFinite(starterDeadline)) {
    const inferred = starterDeadline - H5_STARTER_DURATION;
    if (todayInShanghai(inferred) === saved) start = inferred;
  }
  if (!Number.isFinite(start)) start = Date.now();
  const timestamp = new Date(start).toISOString();
  if (timestamp !== saved) writeJSON(storageKeys.h5FirstVisit, timestamp);
  return start;
}

function starterCountdown(milliseconds) {
  const seconds = Math.ceil(Math.max(0, milliseconds) / 1000);
  const days = Math.floor(seconds / 86400);
  const time = [Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60]
    .map(value => String(value).padStart(2, '0')).join(':');
  return days ? `${days}天 ${time}` : time;
}
const H5_WEEK_BY_GROUP = {
  start: 1,
  'WEEK 2': 2,
  'WEEK 3': 3,
  'WEEK 4': 4,
  'co-create': 5,
  graduate: 5
};
const H5_WEEK_PURPOSES = {
  1: '帮助车主熟悉车辆基础设置和常用功能，掌握日常用车操作。',
  2: '通过能耗挑战了解车辆电耗表现，养成更节能的驾驶习惯。',
  3: '了解会员权益，探索车辆功能并与车友分享实用攻略。',
  4: '了解自己的驾驶行为得分，学习并体验组合驾驶辅助功能。',
  5: '了解首保和积分权益，参与社区共创，为 90 天成长旅程收尾。'
};
const H5_DEFAULT_PREVIEW = { weeks: 'first', taskMode: 'todo', week: 1, claimed: [] };

function readH5Preview() {
  return { ...H5_DEFAULT_PREVIEW, ...readJSON(storageKeys.h5Preview, {}) };
}

function h5TaskStatus(id, preview, deadline) {
  if (preview.claimed.includes(id)) return 'completed';
  if (id === H5_BIND_TASK && preview.bindingCompletedAt < deadline) return 'claim';
  const earnedInTime = preview.taskMode !== 'todo' && preview.taskModeAt < deadline;
  if (H5_STARTER_TASKS.has(id) && Date.now() >= deadline && !earnedInTime) return 'expired';
  return preview.taskMode;
}

function hasCompletedBinding(preview, deadline) {
  return ['claim', 'completed'].includes(h5TaskStatus(H5_BIND_TASK, preview, deadline));
}

function initProfileBinding() {
  const label = $('#profileBindingStatus');
  if (!label) return;
  // 「我的」页只读取任务状态，首次进入 H5 时才开始计时。
  const refresh = () => {
    const preview = readH5Preview();
    const deadline = preview.countdownDeadline ?? readJSON(storageKeys.h5StarterDeadline, Infinity);
    label.textContent = hasCompletedBinding(preview, deadline) ? '已完成绑车认证' : '未完成绑车认证';
  };
  window.addEventListener('pageshow', refresh);
  window.addEventListener('storage', event => {
    if (!event.key || event.key === storageKeys.h5Preview || event.key === storageKeys.h5StarterDeadline) refresh();
  });
}

function getH5Tasks(version = '2') {
  return TASKS.map(task => {
    const original = version === '1' && H5_VERSION_ONE_TASKS[task.id];
    if (!original) return task;
    return { ...task, ...original, requiresPhoto: false, mode: original.modeKey === 'auto' ? '系统自动' : '人工审核' };
  });
}

function h5TaskWeek(task) {
  return H5_WEEK_BY_GROUP[task.stage === 'week' ? task.stageLabel : task.stage];
}

function initH5() {
  const list = $('#h5TaskList');
  if (!list) return;

  const params = new URLSearchParams(window.location.search);
  const vehicleModel = params.get('vehicleModel')?.trim().toUpperCase();
  const nonOwner = vehicleModel && vehicleModel !== 'NX7';
  let loggedIn = readJSON(storageKeys.h5LoggedIn, true);
  if (nonOwner && loggedIn) {
    const eligibilityDialog = $('#ownerEligibilityDialog');
    eligibilityDialog.addEventListener('cancel', event => event.preventDefault());
    eligibilityDialog.addEventListener('close', () => window.location.replace('./index.html'));
    window.addEventListener('storage', event => {
      if (event.key === storageKeys.h5LoggedIn && !readJSON(storageKeys.h5LoggedIn, true)) window.location.reload();
    });
    eligibilityDialog.showModal();
    return;
  }
  $('.h5-shell').hidden = false;
  const versionButtons = $$('[data-h5-version]');
  const h5Tasks = new Map();
  const applyVersion = version => {
    for (const task of getH5Tasks(version)) h5Tasks.set(task.id, task);
    for (const button of versionButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.h5Version === version));
    }
  };
  const requestedVersion = params.get('version') || readJSON(storageKeys.h5Version, '2');
  applyVersion(requestedVersion === '1' ? '1' : '2');
  const h5TaskWeeks = new Map([...h5Tasks].map(([id, task]) => [id, h5TaskWeek(task)]));
  const weekButtons = $$('#stageTabs [data-week]');
  const previewControls = $('.h5-preview-controls');
  const rulesDialog = $('#activityRulesDialog');
  const rulesBody = $('.h5-rules-body', rulesDialog);
  const rulesPreview = $('#activity-rules .h5-rules-body');
  const showFullRules = $('#showFullRules');
  // 页底节选和弹窗共用同一份正文，截到「虚拟奖励」条款末尾。
  for (const paragraph of rulesBody.children) {
    const copy = paragraph.cloneNode(true);
    rulesPreview.append(copy);
    if (paragraph.hasAttribute('data-preview-end')) {
      copy.append(showFullRules);
      break;
    }
  }
  showFullRules.addEventListener('click', () => {
    previewControls.open = false;
    rulesDialog.showModal();
    rulesBody.scrollTop = 0;
  });
  rulesDialog.addEventListener('click', event => {
    if (event.target === rulesDialog) rulesDialog.close();
  });
  const weekOptions = $('#h5WeekOptions');
  const taskOptions = $('#h5TaskOptions');
  const countdownOptions = $('#h5CountdownOptions');
  const periodOptions = $('#h5PeriodOptions');
  let preview = readH5Preview();
  const savePreview = () => writeJSON(storageKeys.h5Preview, preview);
  let starterDeadline = readJSON(storageKeys.h5StarterDeadline, null);
  const startedAt = firstActivityVisit(starterDeadline);
  const endsAt = startedAt + H5_ACTIVITY_DAYS * DAY_MS;
  const deadlineText = new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
  }).format(endsAt);
  const hasEnded = () => Date.now() >= endsAt || preview.simulateEnd === true;
  if (!Number.isFinite(starterDeadline)) {
    starterDeadline = startedAt + H5_STARTER_DURATION;
    writeJSON(storageKeys.h5StarterDeadline, starterDeadline);
  }
  // 演示只覆盖当前预览的截止时间，保留首次进入活动页时记录的期限。
  const countdownDeadline = () => preview.countdownDeadline ?? starterDeadline;
  const starterExpired = id => H5_STARTER_TASKS.has(id) && Date.now() >= countdownDeadline();
  const isBound = () => hasCompletedBinding(preview, countdownDeadline());
  const lastUnlockedWeek = () => isBound() && (preview.weeks === 'all' || hasEnded()) ? weekButtons.length : 1;
  const isUnlocked = id => id === H5_BIND_TASK || (isBound() && h5TaskWeeks.get(id) <= lastUnlockedWeek());
  // 原型中的「待领取」表示已经达标。切换演示状态不能让超时任务获得新奖励。
  if (preview.taskMode !== 'todo' && !preview.taskModeAt) {
    preview.taskModeAt = Date.now();
    savePreview();
  }
  const deadlineHint = (id, status) => {
    if (hasEnded() || !H5_STARTER_TASKS.has(id)) return '';
    if (status === 'expired') return `<span class="task-closed">${H5_STARTER_CLOSED}</span>`;
    if (status !== 'todo' && status !== 'locked') return '';
    return `<span class="task-countdown" role="timer" aria-live="off">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
      <span><b data-starter-clock>${starterCountdown(countdownDeadline() - Date.now())}</b> 后任务即将关闭</span>
    </span>`;
  };
  const elapsedDay = () => hasEnded() ? H5_ACTIVITY_DAYS + 1 : 1 + Math.max(0, Math.floor((Date.now() - startedAt) / DAY_MS));
  let day = elapsedDay();
  const dialog = $('#taskDialog');
  const guideDialog = $('#h5GuideDialog');
  const guidePlatform = $('#h5GuidePlatform');
  const guidePlatformLabel = $('#h5GuidePlatformLabel');
  const guideAction = $('#h5GuideAction');
  const guideNotice = $('#h5GuideNotice');
  const guideProofForm = $('#h5GuideProofForm');
  const guideFooter = $('#h5GuideFooter');
  const platformParam = params.get('platform');
  const fixedPlatform = Object.hasOwn(H5_PLATFORM_NAMES, platformParam) ? platformParam
    : window.__wxjs_environment === 'miniprogram' ? 'mini' : null;
  guidePlatform.value = fixedPlatform || 'app';
  let guideTask = null;
  const weeklyPurpose = $('#h5WeeklyPurpose');
  let openedTaskId = null;
  const demoSnapshot = () => {
    const state = activity();
    return ownerSnapshot(SAMPLE_OWNERS[0], state, reviewRecords(state));
  };

  const reviewHint = review => {
    if (noRetriesLeft(review)) return '补交次数已用完，任务未达标。';
    if (hasEnded()) return '活动已结束，无法补交。';
    return '仅剩 1 次补交机会，请在活动结束前提交。';
  };
  const taskAction = ({ task, status, review }) => {
    if (status === 'completed') return '<span class="task-done">已完成</span>';
    if (status === 'claim') return `<button class="task-card-action" type="button" data-claim-task="${task.id}">立即领取</button>`;
    if (hasEnded() || (status === 'rejected' && noRetriesLeft(review))) {
      const label = { pending: '待审核', rejected: '补交已关闭' }[status] || '活动已结束';
      return `<button class="task-card-action" type="button" disabled>${label}</button>`;
    }
    if (status === 'locked') return `<button class="task-card-action" type="button" disabled>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></svg>绑车后解锁</button>`;
    if (status === 'expired') return `<button class="task-card-action" type="button" data-guide-task="${task.id}" disabled>去完成</button>`;
    const action = { pending: '待审核', rejected: '补交凭证' }[status] || '去完成';
    return `<button class="task-card-action" type="button" data-guide-task="${task.id}">${action}</button>`;
  };

  const guideJump = () => {
    if (H5_NO_JUMP_TASKS.has(guideTask.id)) return 'none';
    if (H5_TARGETS[guideTask.id]?.[guidePlatform.value]) return 'preview';
    if (guidePlatform.value === 'mini') return H5_MINI_JUMP_RULES[guideTask.id] || 'pending';
    return 'pending';
  };

  const updateGuideAction = () => {
    guideAction.disabled = hasEnded() || starterExpired(guideTask.id);
    if (guideAction.disabled) {
      guideAction.textContent = '去完成';
      guideNotice.textContent = hasEnded() ? '活动已结束，无法继续做任务。' : H5_STARTER_CLOSED;
      guideNotice.hidden = false;
      return;
    }
    guideNotice.hidden = true;
    guideNotice.textContent = '';
    const jump = guideJump();
    const action = H5_TARGETS[guideTask.id] === H5_COMMUNITY_TARGETS ? guideTask.action : '去完成';
    guideAction.textContent = ['none', 'mini-unavailable'].includes(jump) ? '我知道了' : action;
    if (jump === 'mini-unavailable') {
      guideNotice.textContent = '小程序暂未提供此功能（待确认），请前往东风日产 APP 完成。';
      guideNotice.hidden = false;
    }
  };

  const getReviewSubmissionState = (task, allowSampleReplacement = false) => {
    const state = activity();
    const reviews = reviewRecords(state);
    const key = reviewKey(DEMO_OWNER, task.id);
    const review = reviews[key];
    const status = taskState(SAMPLE_OWNERS[0], task, state, reviews);
    const samplePending = status === 'pending' && !state.reviews[key] && Boolean(review);
    const canSubmit = loggedIn && !hasEnded() && !starterExpired(task.id) && isUnlocked(task.id) &&
      (status === 'todo' || (status === 'rejected' && !noRetriesLeft(review)) || (allowSampleReplacement && samplePending));
    return { state, key, review, status, samplePending, canSubmit };
  };

  const refreshGuideProof = () => {
    const { canSubmit, status, review, samplePending } = getReviewSubmissionState(guideTask, true);
    guideProofForm.elements.image.disabled = !canSubmit;
    const submit = $('button[type="submit"]', guideProofForm);
    submit.disabled = !canSubmit;
    $('#h5ProofLimit').textContent = hasEnded() ? '活动已结束，提交和补交入口已关闭。'
      : status === 'rejected' ? reviewHint(review)
      : noRetriesLeft(review) ? '本次为补交凭证，已使用 1 次补交机会。' : REVIEW_LIMIT_TEXT;
    submit.textContent = hasEnded() ? '活动已结束' : status === 'rejected'
      ? (canSubmit ? '确认补交（仅 1 次）' : '补交已关闭')
      : (status === 'pending' && !samplePending ? '待审核' : '提交审核');
    const notices = {
      pending: samplePending ? '当前为示例待审核记录，可上传图片替换示例凭证。' : '图片已提交，等待审核。',
      rejected: `审核未通过：${review?.reason || '请重新上传图片。'}`,
      completed: '审核已通过。'
    };
    guideNotice.textContent = notices[status] || '';
    guideNotice.hidden = !guideNotice.textContent;
  };

  const openGuide = id => {
    const task = h5Tasks.get(id);
    if (!task || !isUnlocked(id)) return;
    if (hasEnded() || starterExpired(id)) return render();
    guideTask = task;
    $('#h5GuideTitle').textContent = task.title;
    $('#h5GuideInstructions').textContent = task.guide;
    $('#h5GuideCondition').textContent = task.condition;
    $('#h5GuideDeadline').innerHTML = deadlineHint(id, 'todo');
    const needsProof = needsImageProof(task);
    guideProofForm.hidden = !needsProof;
    guideFooter.hidden = needsProof;
    guideProofForm.reset();
    $('.form-error', guideProofForm).hidden = true;
    guidePlatformLabel.hidden = Boolean(fixedPlatform) ||
      !(H5_TARGETS[task.id] || H5_MINI_JUMP_RULES[task.id]);
    updateGuideAction();
    if (needsProof) refreshGuideProof();
    guideDialog.showModal();
  };

  guidePlatform.addEventListener('change', updateGuideAction);
  guideAction.addEventListener('click', () => {
    if (hasEnded()) return render();
    if (!isUnlocked(guideTask.id)) return guideDialog.close();
    if (starterExpired(guideTask.id)) return syncStarterClock();
    const jump = guideJump();
    if (jump === 'pending') {
      guideNotice.textContent = '此任务的跳转页面待提供。';
      guideNotice.hidden = false;
      return;
    }
    guideDialog.close();
    if (jump === 'preview') {
      const destination = new URL(window.location.href);
      destination.searchParams.set('task', guideTask.id);
      destination.searchParams.set('target', guidePlatform.value);
      destination.hash = '';
      window.location.assign(destination.href);
    } else if (jump === 'app-toast') {
      showToast('请前往东风日产 APP 完成认证');
    }
  });

  const render = () => {
    const ended = hasEnded();
    day = elapsedDay();
    if (guideDialog.open && !isUnlocked(guideTask.id)) guideDialog.close();
    if (guideDialog.open) {
      $('#h5GuideDeadline').innerHTML = deadlineHint(guideTask.id, 'todo');
      if (needsImageProof(guideTask)) refreshGuideProof();
      else updateGuideAction();
    }
    if (openedTaskId && (ended || !isUnlocked(openedTaskId))) closeTask();
    periodOptions.value = preview.simulateEnd ? 'ended' : 'actual';
    periodOptions.disabled = Date.now() >= endsAt;
    for (const control of [weekOptions, taskOptions, countdownOptions, $('#resetProgress')]) control.disabled = ended;
    $('#h5Period').classList.toggle('ended', ended);
    $('#h5PeriodTitle').textContent = ended ? '活动已结束' : '活动截止时间（北京时间） ' + deadlineText;
    $('#h5PeriodHint').textContent = ended ? '做任务、提交及补交入口已关闭。期内已达标的奖励仍可领取。' : REVIEW_LIMIT_TEXT;
    const bound = isBound();
    const displayDay = Math.min(day, H5_ACTIVITY_DAYS);
    const selectedWeek = Math.max(1, Math.min(lastUnlockedWeek(), preview.week));
    const { reviews } = activity();
    const visibleTasks = [...h5Tasks.values()].map(task => {
      let status = h5TaskStatus(task.id, preview, countdownDeadline());
      const review = reviews[reviewKey(DEMO_OWNER, task.id)];
      if (!bound && task.id !== H5_BIND_TASK && status !== 'expired') {
        status = 'locked';
      } else if (task.requiresPhoto && status === 'todo') {
        status = review?.status || status;
      }
      return { task, status, review };
    });
    const rows = visibleTasks.filter(({ task }) => h5TaskWeeks.get(task.id) === selectedWeek);
    const weekName = weekButtons[selectedWeek - 1].textContent;
    weekOptions.value = bound ? preview.weeks : 'binding';
    taskOptions.value = preview.taskMode;
    weekButtons.forEach(button => {
      const week = Number(button.dataset.week);
      button.setAttribute('aria-current', String(week === selectedWeek));
      button.setAttribute('aria-pressed', String(week === selectedWeek));
      button.setAttribute('aria-disabled', String(week > lastUnlockedWeek()));
    });
    $('#h5Day').textContent = displayDay;
    $('#h5CurrentWeek').textContent = weekName;
    const purpose = H5_WEEK_PURPOSES[selectedWeek];
    if (weeklyPurpose.textContent !== purpose) weeklyPurpose.textContent = purpose;
    list.innerHTML = rows.map(({ task, status, review }) => `
      <article class="task-card ${status}" data-task-id="${task.id}">
        <div class="task-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="${TASK_ICON_PATHS[task.icon]}"/></svg></div>
        <div class="task-card-copy"><h3>${escapeHTML(task.title)}</h3><p>${escapeHTML(task.desc)}</p>${deadlineHint(task.id, status)}
          ${status === 'rejected' ? `<p class="task-review-hint">驳回原因：${escapeHTML(review.reason)}<br>${reviewHint(review)}</p>` : ''}
          ${status === 'pending' && noRetriesLeft(review) ? '<p class="task-review-hint">已补交 1 次，等待审核。</p>' : ''}</div>
        <div class="task-reward">${task.reward ? `<strong>${escapeHTML(task.reward)}</strong>` : ''}${taskAction({ task, status, review })}</div>
      </article>`).join('');
    const completed = visibleTasks.filter(({ status }) => status === 'completed');
    const rewards = rewardTotals(completed);
    $('#h5ProgressText').textContent = `已完成 ${completed.length} / ${visibleTasks.length} 个任务`;
    $('#h5Points').textContent = formatNumber.format(rewards.points);
    $('#h5Growth').textContent = `${formatNumber.format(rewards.growth)} 成长值`;
    if (params.has('task')) renderTaskDestination();
  };

  const closeTask = () => {
    dialog.classList.remove('open');
    dialog.setAttribute('aria-hidden', 'true');
    openedTaskId = null;
  };

  // 登录状态单独保存，切换登录不改变绑车、倒计时、审核或领奖进度。
  const loginOptions = $('#h5LoginOptions');
  const loginDialog = $('#h5LoginDialog');
  const applyLogin = value => {
    loggedIn = value;
    loginOptions.value = loggedIn ? 'loggedIn' : 'guest';
    document.body.classList.toggle('h5-guest', !loggedIn);
    if (!loggedIn) {
      if (rulesDialog.open) rulesDialog.close();
      if (guideDialog.open) guideDialog.close();
      if (openedTaskId) closeTask();
      guideProofForm.reset();
    } else {
      if (loginDialog.open) loginDialog.close();
      // 直接访问非 NX7 演示链接时，先完成登录，再按原流程检查车型。
      if (nonOwner) window.location.reload();
    }
  };
  const setLogin = value => {
    writeJSON(storageKeys.h5LoggedIn, value);
    applyLogin(value);
  };
  applyLogin(loggedIn);
  loginOptions.addEventListener('change', () => {
    setLogin(loginOptions.value === 'loggedIn');
    previewControls.open = false;
  });
  $('form', loginDialog).addEventListener('submit', event => {
    event.preventDefault();
    setLogin(true);
    if (!nonOwner) showToast('模拟登录成功');
  });
  loginDialog.addEventListener('click', event => {
    if (event.target === loginDialog) loginDialog.close();
  });
  // 在各个按钮与链接处理事件之前统一拦截，保留浏览、滚动和演示设置。
  const requireLogin = event => {
    if (loggedIn || previewControls.contains(event.target) || loginDialog.contains(event.target)) return;
    if (event.type === 'auxclick' && event.button !== 1) return;
    if (event.type !== 'submit' && !event.target.closest('a, button, label, input, select, textarea, .task-card, .h5-target-screen')) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    previewControls.open = false;
    if (!loginDialog.open) {
      if (!$('.eligibility-screen', loginDialog)) {
        loginDialog.prepend($('#ownerEligibilityDialog .eligibility-screen').cloneNode(true));
      }
      loginDialog.showModal();
    }
  };
  for (const type of ['click', 'auxclick', 'submit']) document.addEventListener(type, requireLogin, true);

  const openTask = id => {
    if (hasEnded()) return render();
    if (starterExpired(id)) return syncStarterClock();
    const week = h5TaskWeeks.get(id);
    if (!isUnlocked(id)) return;
    const task = h5Tasks.get(id);
    const { status, review } = demoSnapshot().tasks.find(item => item.task.id === id);
    const weekName = weekButtons[week - 1].textContent;
    openedTaskId = id;
    const manual = task.modeKey === 'manual';
    const manualAction = {
      todo: '填写凭证', rejected: '重新做任务', pending: '等待审核', completed: '审核已通过'
    }[status];
    $('#taskDialogBody').innerHTML = `
      <span class="task-dialog-tag">${weekName} · ${escapeHTML(task.type)}</span>
      <h2 id="taskDialogTitle">${escapeHTML(task.title)}</h2>
      <p>${escapeHTML(task.desc)}</p>
      <div class="task-detail-grid">
        ${task.reward ? `<div><span>任务奖励</span><strong>${escapeHTML(task.reward)}</strong></div>` : ''}
        <div><span>判定方式</span><strong>${escapeHTML(task.mode)}</strong></div>
        <div><span>任务状态</span><strong>${TASK_STATES[status]}</strong></div>
        <div><span>任务阶段</span><strong>${weekName}</strong></div>
      </div>
      ${status === 'rejected' ? `<div class="rejection-note"><strong>审核未通过</strong><p>${escapeHTML(review.reason)}</p><small>${reviewHint(review)}</small></div>` : ''}
      <button class="task-dialog-action ${status === 'completed' ? 'completed' : ''}" id="toggleTaskComplete" type="button" ${manual && !getReviewSubmissionState(task).canSubmit ? 'disabled' : ''}>${manual ? (status === 'rejected' && noRetriesLeft(review) ? '补交已关闭' : manualAction) : (status === 'completed' ? '已完成，点击取消' : escapeHTML(task.action))}</button>`;
    $('#toggleTaskComplete').addEventListener('click', () => {
      if (hasEnded() || !isUnlocked(id)) return closeTask();
      if (starterExpired(id)) return syncStarterClock();
      if (manual) {
        renderSubmission(task, status === 'rejected');
        return;
      }
      const state = activity();
      if (status === 'completed') {
        delete state.automatic[id];
        state.legacy = state.legacy.filter(taskId => taskId !== id);
      } else {
        state.automatic[id] = todayInShanghai();
        state.visits = [...new Set([...state.visits, todayInShanghai()])];
      }
      saveActivity(state, status === 'completed' ? '已取消完成状态' : '任务已完成', () => {
        render();
        closeTask();
      });
    });
    dialog.classList.add('open');
    dialog.setAttribute('aria-hidden', 'false');
    $('#taskDialogClose').focus();
  };

  const renderSubmission = (task, retry) => {
    if (!getReviewSubmissionState(task).canSubmit) return openTask(task.id);
    $('#taskDialogBody').innerHTML = `
      <h2 id="taskDialogTitle">${retry ? '重新做任务' : '提交任务凭证'}</h2>
      <p>${escapeHTML(task.title)} · 请填写凭证说明或上传图片（最大 ${REVIEW_IMAGE_MAX_MB} MB）。</p>
      <p>${retry ? '本次是唯一一次补交机会，请确认凭证无误。' : REVIEW_LIMIT_TEXT}</p>
      <form class="review-form" id="taskSubmission">
        <label>凭证说明<textarea name="proof" rows="3" maxlength="500" placeholder="填写完成情况或提供作品链接"></textarea></label>
        <label>照片或截图<input name="image" type="file" accept="image/jpeg,image/png,image/webp"></label>
        <p class="form-error" role="alert" hidden></p>
        <button type="submit" class="task-dialog-action">${retry ? '重新提交审核' : '提交审核'}</button>
      </form>`;
    const form = $('#taskSubmission');
    $('textarea', form).focus();
    form.addEventListener('submit', event => {
      const refresh = () => { render(); openTask(task.id); };
      submitReview(event, task, { onSaved: refresh, onBlocked: refresh });
    });
  };

  async function submitReview(event, task, options) {
    event.preventDefault();
    if (task.modeKey !== 'manual' || !isUnlocked(task.id)) return;
    const form = event.currentTarget;
    const submit = $('button[type="submit"]', form);
    if (submit.disabled) return;
    const initial = getReviewSubmissionState(task, options.allowSampleReplacement);
    if (!initial.canSubmit) return options.onBlocked();
    const formData = new FormData(form);
    const proof = String(formData.get('proof') || '').trim();
    const file = formData.get('image');
    const hasImage = file instanceof File && file.size > 0;
    const error = $('.form-error', form);
    error.hidden = true;
    const fail = message => { error.textContent = message; error.hidden = false; };
    if ((task.requiresPhoto || options.requireImage) && !hasImage) return fail('请先上传图片。');
    if (!proof && !hasImage) return fail('请填写凭证说明或上传图片。');
    if (hasImage && (file.size > REVIEW_IMAGE_MAX_BYTES || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type))) {
      return fail(`请选择 ${REVIEW_IMAGE_MAX_MB} MB 以内的 JPG、PNG 或 WebP 图片。`);
    }

    submit.disabled = true;
    let imageKey = '';
    let saved = false;
    try {
      if (hasImage) {
        const key = crypto.randomUUID();
        await reviewImageTransaction('readwrite', images => images.put(file, key));
        imageKey = key;
      }
      // 保存图片期间可能跨过截止时间，也可能有其他标签页先提交了凭证。
      const { state, key, review, canSubmit, samplePending } = getReviewSubmissionState(task, options.allowSampleReplacement);
      if (!canSubmit || review?.attempt !== initial.review?.attempt || review?.status !== initial.review?.status) return options.onBlocked();
      const date = todayInShanghai();
      state.reviews[key] = { ownerId: DEMO_OWNER, taskId: task.id, status: 'pending', text: proof,
        imageKey, submittedDate: date, activityEndsAt: endsAt, attempt: samplePending ? 1 : (review?.attempt || 0) + 1 };
      state.visits = [...new Set([...state.visits, date])];
      if (!saveActivity(state, '任务已提交，等待审核', () => {
        saved = true;
        removeReviewImage(review?.imageKey);
        options.onSaved();
      })) {
        fail('保存失败，当前浏览器存储空间不足或不可用。');
      }
    } catch {
      fail('无法保存图片，请确认浏览器存储可用后重试。');
    } finally {
      if (!saved) removeReviewImage(imageKey);
      submit.disabled = !getReviewSubmissionState(task, options.allowSampleReplacement).canSubmit;
      options.onSettled?.();
    }
  }

  guideProofForm.addEventListener('submit', event => {
    const task = guideTask;
    const isCurrentProof = () => guideDialog.open && guideTask.id === task.id;
    submitReview(event, task, {
      requireImage: true,
      allowSampleReplacement: true,
      onSaved: () => {
        if (isCurrentProof()) guideDialog.close();
        render();
      },
      onBlocked: render,
      onSettled: () => { if (isCurrentProof()) refreshGuideProof(); }
    });
  });

  let expiryTimer;
  const syncCalendar = () => {
    clearTimeout(expiryTimer);
    const remaining = endsAt - Date.now();
    if (remaining > 0) expiryTimer = setTimeout(syncCalendar, Math.min(remaining, DAY_MS));
    const nextDay = elapsedDay();
    if (nextDay === day) return;
    day = nextDay;
    render();
    if (hasEnded()) showToast('活动已结束');
  };

  let starterTick;
  function syncStarterClock() {
    clearTimeout(starterTick);
    if (hasEnded()) return syncCalendar();
    const remaining = countdownDeadline() - Date.now();
    const mode = remaining > 0 ? 'start' : 'end';
    if (countdownOptions.value !== mode) {
      countdownOptions.value = mode;
      if (mode === 'start' && guideDialog.open && H5_STARTER_TASKS.has(guideTask.id)) {
        $('#h5GuideDeadline').innerHTML = deadlineHint(guideTask.id, 'todo');
        updateGuideAction();
      }
    }
    if (remaining > 0) {
      if (document.hidden) return;
      const text = starterCountdown(remaining);
      for (const clock of $$('[data-starter-clock]')) clock.textContent = text;
      starterTick = setTimeout(syncStarterClock, remaining % 1000 || 1000);
      return;
    }
    // 同时收起过期的跳转演示，避免从已打开的弹窗或直接链接继续办理。
    if ($('[data-starter-clock]', list)) render();
    if (guideDialog.open && starterExpired(guideTask.id)) {
      $('#h5GuideDeadline').replaceChildren();
      updateGuideAction();
    }
    if (starterExpired(openedTaskId)) closeTask();
    if (starterExpired(params.get('task'))) renderTaskDestination();
  }

  versionButtons.forEach(button => button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    const version = button.dataset.h5Version;
    applyVersion(version);
    render();
    writeJSON(storageKeys.h5Version, version);
    const url = new URL(window.location.href);
    url.searchParams.set('version', version);
    history.replaceState(history.state, '', url);
    showToast(version === '1' ? '版本一 · 原任务规则' : '版本二 · 暂行策略');
  }));

  // 单独模拟绑车达标，不改变其他任务的完成状态，也不自动领取奖励。
  const completeBinding = () => {
    if (hasEnded()) return false;
    if (isBound()) return true;
    const now = Date.now();
    if (now >= countdownDeadline()) return false;
    preview.bindingCompletedAt = now;
    preview.week = 1;
    return true;
  };
  const resetBinding = () => {
    delete preview.bindingCompletedAt;
    preview.taskMode = 'todo';
    preview.claimed = preview.claimed.filter(id => id !== H5_BIND_TASK);
    preview.weeks = 'first';
    preview.week = 1;
  };
  periodOptions.addEventListener('change', () => {
    if (Date.now() >= endsAt) return render();
    preview.simulateEnd = periodOptions.value === 'ended';
    savePreview();
    render();
    syncStarterClock();
    if (hasEnded()) showToast('活动已结束');
  });
  weekOptions.addEventListener('change', () => {
    if (hasEnded()) return render();
    if (weekOptions.value === 'binding') {
      resetBinding();
    } else if (completeBinding()) {
      preview.weeks = weekOptions.value;
    } else {
      weekOptions.value = 'binding';
      return showToast('绑车任务已关闭，请先切换到「倒计时开始」');
    }
    if (preview.weeks === 'first') preview.week = 1;
    savePreview();
    render();
  });
  taskOptions.addEventListener('change', () => {
    if (hasEnded()) return render();
    delete preview.bindingCompletedAt;
    preview.taskMode = taskOptions.value;
    preview.taskModeAt = Date.now();
    preview.claimed = [];
    savePreview();
    render();
  });
  countdownOptions.addEventListener('change', () => {
    if (hasEnded()) return render();
    preview.countdownDeadline = Date.now() + (countdownOptions.value === 'start' ? H5_STARTER_DURATION : 0);
    savePreview();
    render();
    syncStarterClock();
  });
  document.addEventListener('click', event => {
    if (previewControls.open && !previewControls.contains(event.target)) previewControls.open = false;
  });
  weekButtons.forEach(button => button.addEventListener('click', () => {
    syncCalendar();
    const week = Number(button.dataset.week);
    if (week > lastUnlockedWeek()) return showToast('敬请期待');
    preview.week = week;
    savePreview();
    render();
  }));
  const claimTask = event => {
    const button = event.target.closest('[data-claim-task]');
    if (!button) return;
    const id = button.dataset.claimTask;
    if (!isUnlocked(id) || preview.claimed.includes(id)) return;
    if (h5TaskStatus(id, preview, countdownDeadline()) !== 'claim') return render();
    preview.claimed = [...preview.claimed, id];
    savePreview();
    render();
    const task = h5Tasks.get(id);
    const { points, growth } = rewardTotals([{ task }]);
    showToast(points || growth ? `领取成功 · ${points ? `${points} 积分` : `${growth} 成长值`}` : '领取成功');
  };
  list.addEventListener('click', claimTask);
  list.addEventListener('click', event => {
    const trigger = event.target.closest('[data-guide-task]');
    if (trigger) openGuide(trigger.dataset.guideTask);
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) syncCalendar();
    syncStarterClock();
  });
  setInterval(syncCalendar, 60_000);
  $('#taskDialogClose').addEventListener('click', closeTask);
  dialog.addEventListener('click', event => { if (event.target === dialog) closeTask(); });
  $('#resetProgress')?.addEventListener('click', () => {
    if (hasEnded()) return render();
    const state = activity();
    state.automatic = {};
    state.legacy = state.legacy.filter(id => TASKS.some(task => task.id === id && task.modeKey === 'manual'));
    saveActivity(state, '自动任务进度已重置', () => {
      resetBinding();
      preview.claimed = [];
      savePreview();
      render();
    });
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (previewControls.open) {
      previewControls.open = false;
      $('summary', previewControls).focus();
    }
    closeTask();
  });
  window.addEventListener('storage', event => {
    if (event.key === storageKeys.h5LoggedIn || !event.key) {
      applyLogin(readJSON(storageKeys.h5LoggedIn, true));
      return;
    }
    if (event.key === storageKeys.h5StarterDeadline) {
      const deadline = readJSON(storageKeys.h5StarterDeadline, null);
      if (Number.isFinite(deadline)) {
        starterDeadline = deadline;
        render();
        syncStarterClock();
      }
      return;
    }
    if (event.key === storageKeys.h5Preview) {
      preview = readH5Preview();
      render();
      syncStarterClock();
      return;
    }
    if (event.key !== storageKeys.ownerActivity) return;
    render();
    if (openedTaskId && !$('#taskSubmission')) openTask(openedTaskId);
  });
  const renderOnEntry = () => {
    render();
    syncCalendar();
    syncStarterClock();
    if (day > H5_ACTIVITY_DAYS) showToast('活动已结束');
  };
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    applyLogin(readJSON(storageKeys.h5LoggedIn, true));
    preview = readH5Preview();
    day = elapsedDay();
    renderOnEntry();
  });
  renderOnEntry();

  function renderTaskDestination() {
    const id = params.get('task');
    const week = h5TaskWeeks.get(id);
    const task = h5Tasks.get(id);
    const destination = $('#h5TaskDestination');
    const content = $('#h5TaskDestinationContent');
    const returnURL = new URL(window.location.href);
    returnURL.searchParams.delete('task');
    returnURL.searchParams.delete('target');
    returnURL.hash = 'weeklyTasksHeading';
    $('a', destination).href = returnURL.href;
    $('#h5ActivityView').hidden = true;
    destination.hidden = false;
    if (hasEnded()) {
      content.innerHTML = '<h1>活动已结束</h1><p>任务和补交入口已关闭，期内已达标的奖励仍可返回任务列表领取。</p>';
      return;
    }
    if (starterExpired(id)) {
      content.innerHTML = '<h1>任务已关闭</h1><p>超时完成不发放奖励。</p>';
      return;
    }
    if (!task || !isUnlocked(id)) {
      const message = !task ? '任务暂不可用' : isBound() ? '敬请期待' : '请先完成「绑定 APP · 首见礼」';
      content.innerHTML = `<h1>${message}</h1>`;
      return;
    }
    const target = params.get('target');
    const targetPage = H5_TARGETS[id]?.[target];
    if (targetPage) {
      document.title = `${targetPage.title} · NX7 成长计划`;
      content.innerHTML = `
        <p class="eyebrow">${H5_PLATFORM_NAMES[target]} 页面演示</p>
        <h1>${targetPage.title}</h1>
        ${id === H5_BIND_TASK && !isBound() ? '<button type="button" class="primary-action" id="simulateBinding">模拟完成绑车认证</button>' : ''}
        <img class="h5-target-screen" src="./${targetPage.image}" alt="${targetPage.alt}">
        <p>${id === 'co-shop' ? '请在商城使用积分下单车品或保养套餐。' : '正式跳转链接待提供。'}</p>`;
      $('#simulateBinding')?.addEventListener('click', () => {
        if (!completeBinding()) return syncStarterClock();
        savePreview();
        window.location.replace(returnURL.href);
      });
      return;
    }
    document.title = `${task.title} · NX7 成长计划`;
    content.innerHTML = `
      <p class="eyebrow">${weekButtons[week - 1].textContent} · ${escapeHTML(task.type)}</p>
      <h1>${escapeHTML(task.title)}</h1>
      <p>${escapeHTML(task.desc)}</p>
      ${task.reward ? `<p>任务奖励：${escapeHTML(task.reward)}</p>` : ''}
      <p>此页为任务跳转演示，正式办理说明待补充。</p>
      <button class="outline-link" type="button" id="h5TaskRecord">查看任务记录</button>`;
    $('#h5TaskRecord').addEventListener('click', () => {
      if (id === H5_BIND_TASK || task.requiresPhoto || task.modeKey === 'community') openGuide(id);
      else openTask(id);
    });
  }
}

function initAdmin() {
  if (!$('#dashboardView')) return;
  const titles = { dashboard: '数据概览', reviews: '人工审核', confirmations: '待确认事项' };

  const showView = name => {
    $$('.admin-view').forEach(view => view.classList.toggle('active', view.id === `${name}View`));
    $$('[data-admin-view]').forEach(button => button.classList.toggle('active', button.dataset.adminView === name));
    $('#adminTitle').textContent = titles[name];
    $('#adminBreadcrumb').textContent = `运营后台 / ${titles[name]}`;
    if (name === 'confirmations') renderAdminConfirmations();
  };
  $$('[data-admin-view]').forEach(button => button.addEventListener('click', () => showView(button.dataset.adminView)));
  initOwnerDashboard();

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
}

function initOwnerDashboard() {
  const dialog = $('#adminDialog');
  const dialogBody = $('#adminDialogBody');
  const dateInput = $('#participationDate');
  const statusInput = $('#ownerStatus');
  const searchInput = $('#ownerSearch');
  let selectedOwnerId = null;
  let reviewImageURL = '';
  let owners = [];
  let reviews = {};
  dateInput.max = todayInShanghai();
  dateInput.value = dateInput.max;

  const ownerStatus = owner => owner.status === 'completed' ? '已完成' : '进行中';
  const countForDate = date => owners.filter(owner => owner.visits.has(date)).length;
  const filteredOwners = () => {
    const query = searchInput.value.trim().toLowerCase();
    const phoneQuery = query.replace(/[\s()-]/g, '');
    return owners.filter(owner => {
      const matches = !query || owner.name.includes(query) || owner.maskedName.includes(query) ||
        owner.vin.toLowerCase().includes(query) || (phoneQuery &&
          (owner.phone.includes(phoneQuery) || owner.maskedPhone.includes(phoneQuery)));
      return matches && (statusInput.value === 'all' || owner.status === statusInput.value);
    });
  };
  const renderOwners = () => {
    const visible = filteredOwners();
    $('#ownerResultCount').textContent = `显示 ${visible.length} / ${owners.length} 位车主`;
    $('#exportOwners').disabled = !visible.length;
    $('#ownerTableBody').innerHTML = visible.map(owner => `<tr>
      <td class="owner-phone">${owner.maskedPhone}</td><td>${escapeHTML(owner.maskedName)}</td><td>${owner.vin}</td>
      <td>${owner.delivered}</td><td>${owner.node}</td>
      <td class="owner-progress"><span>${owner.completed} / ${TASKS.length}</span><progress value="${owner.completed}" max="${TASKS.length}" aria-label="任务进度"></progress></td>
      <td class="owner-rewards"><span>${formatNumber.format(owner.rewards.points)} 积分</span><small>${formatNumber.format(owner.rewards.growth)} 成长值</small></td>
      <td><span class="task-state ${owner.status}">${ownerStatus(owner)}</span></td>
      <td><button class="table-action" type="button" data-owner-tasks="${owner.id}" aria-label="查看 ${escapeHTML(owner.maskedName)} 的任务">查看任务</button></td>
    </tr>`).join('') || '<tr><td colspan="9" class="owner-empty">没有符合筛选条件的车主。</td></tr>';
  };

  const ownerDetails = owner => {
    selectedOwnerId = owner.id;
    dialogBody.innerHTML = `<h2 id="adminDialogTitle">${escapeHTML(owner.maskedName)}的任务</h2>
      <p class="owner-detail-meta">${owner.maskedPhone} · 车架尾号 ${owner.vin} · ${owner.node} · ${owner.completed} / ${TASKS.length} 已完成</p>
      <div class="data-table-wrap"><table class="data-table owner-detail-table"><thead><tr><th>任务</th><th>节点</th><th>状态</th><th>驳回原因</th></tr></thead>
      <tbody>${owner.tasks.map(({ task, status, review }) => `<tr><td>${escapeHTML(task.title)}</td><td>${task.stageLabel}</td><td><span class="task-state ${status}">${TASK_STATES[status]}</span></td><td>${status === 'rejected' ? escapeHTML(review.reason) : '—'}</td></tr>`).join('')}</tbody></table></div>`;
    if (!dialog.open) dialog.showModal();
  };

  const renderMetrics = () => {
    const totals = owners.reduce((total, owner) => ({
      completed: total.completed + owner.completed,
      points: total.points + owner.rewards.points,
      growth: total.growth + owner.rewards.growth
    }), { completed: 0, points: 0, growth: 0 });
    const pending = Object.values(reviews).filter(item => item.status === 'pending').length;
    const metrics = [
      ['累计参与车主', owners.length, '人'],
      ['今日参与车主', countForDate(todayInShanghai()), '人'],
      ['累计发放积分', totals.points, '积分'],
      ['累计发放成长值', totals.growth, '成长值'],
      ['任务完成次数', totals.completed, '次'],
      ['平均完成率', Math.round(totals.completed / (owners.length * TASKS.length) * 100), '%'],
      ['待人工审核', pending, '条']
    ];
    $('#dashboardMetrics').innerHTML = metrics.map(([label, value, unit]) =>
      `<article><span>${label}</span><strong>${formatNumber.format(value)}<small>${unit}</small></strong></article>`).join('');
    $('#reviewBadge').textContent = pending;
  };

  const renderCharts = () => {
    const completedCount = task => owners.filter(owner => owner.tasks.some(item => item.task === task && item.status === 'completed')).length;
    const stages = [
      ['D0–D7 新手启程', 'start'], ['WEEK 2–4 周挑战', 'week'], ['D30–D90 共创', 'co-create'], ['D90 毕业礼', 'graduate']
    ];
    $('#stageCompletion').innerHTML = stages.map(([label, stage]) => {
      const tasks = TASKS.filter(task => task.stage === stage);
      const result = Math.round(tasks.reduce((sum, task) => sum + completedCount(task), 0) / (tasks.length * owners.length) * 100);
      return `<div><span>${label}</span><strong>${result}%</strong><i><b style="width:${result}%"></b></i></div>`;
    }).join('');
    $('#topTaskTable').innerHTML = TASKS.map(task => ({ task, count: completedCount(task) }))
      .sort((a, b) => b.count - a.count).slice(0, 4).map(({ task, count }, index) =>
        `<div class="compact-row"><span>${index + 1}</span><strong>${escapeHTML(task.title)}</strong><small>${task.stageLabel} · ${task.mode}</small><small>${count} 人完成</small></div>`).join('');
    const today = todayInShanghai();
    const dates = Array.from({ length: 14 }, (_, index) => dateOffset(today, index - 13));
    const participants = dates.map(countForDate);
    const completions = dates.map(date => owners.filter(owner => owner.tasks.some(task => task.completedDate === date)).length);
    const pathFor = values => values.map((count, index) =>
      `${index ? 'L' : 'M'}${Math.round(index * 720 / 13)},${220 - Math.round(count * 200 / owners.length)}`).join(' ');
    const line = pathFor(participants);
    $('#trendArea').setAttribute('d', line + ' L720,220 L0,220 Z');
    $('#trendParticipants').setAttribute('d', line);
    $('#trendCompletions').setAttribute('d', pathFor(completions));
    $('#ownerTrend').setAttribute('aria-label', `近 14 日任务参与趋势。今日参与 ${participants.at(-1)} 人，完成人数 ${completions.at(-1)} 人。`);
  };

  const reviewDetails = (key, reject) => {
    const record = reviews[key];
    const owner = owners.find(item => item.id === record.ownerId);
    const task = TASKS.find(item => item.id === record.taskId);
    const title = reject ? '驳回任务' : '查看凭证';
    const ended = Date.now() >= record.activityEndsAt || (record.ownerId === DEMO_OWNER && readH5Preview().simulateEnd);
    const limit = noRetriesLeft(record)
      ? (record.status === 'pending' ? '本次为唯一一次补交。若驳回，任务将判定为未达标，车主无法再次补交。' : '已使用 1 次补交机会，不能再次补交。')
      : ended ? '该车主的活动已结束，驳回后无法补交。' : REVIEW_LIMIT_TEXT;
    dialogBody.innerHTML = `<h2 id="adminDialogTitle">${title}</h2>
      <p class="owner-detail-meta">${escapeHTML(owner.maskedName)} · ${escapeHTML(task.title)} · 第 ${record.attempt} 次提交</p>
      <p class="proof-limit">${limit}</p>
      ${task.requiresPhoto ? `<p class="proof-text">完成指引：${escapeHTML(task.guide)}</p>` : ''}
      <p class="proof-text">${escapeHTML(record.text || '已提交图片凭证')}</p>
      ${record.imageKey ? '<p class="review-image-error" role="status" hidden>图片暂不可读取。</p>' : ''}
      ${record.image && /^data:image\/(?:jpeg|png|webp);base64,/.test(record.image) ? `<img class="review-image" alt="任务提交凭证" src="${escapeHTML(record.image)}">` : ''}
      ${record.reason ? `<div class="rejection-note"><strong>驳回原因</strong><p>${escapeHTML(record.reason)}</p></div>` : ''}
      ${reject ? '<form class="review-form" id="rejectReviewForm"><label>驳回原因<textarea name="reason" required maxlength="300" rows="3" placeholder="请填写车主需要补充或修改的内容"></textarea></label><button class="primary-action" type="submit">确认驳回</button></form>' : ''}`;
    dialog.showModal();
    if (record.imageKey) {
      const imageError = $('.review-image-error', dialogBody);
      reviewImageTransaction('readonly', images => images.get(record.imageKey)).then(file => {
        if (!imageError.isConnected || !dialog.open) return;
        if (!file) throw new Error('Review image is missing');
        reviewImageURL = URL.createObjectURL(file);
        const image = document.createElement('img');
        image.className = 'review-image';
        image.alt = '任务提交凭证';
        image.src = reviewImageURL;
        imageError.before(image);
      }).catch(() => { imageError.hidden = false; });
    }
    $('#rejectReviewForm')?.addEventListener('submit', event => {
      event.preventDefault();
      const field = event.currentTarget.elements.reason;
      const reason = field.value.trim();
      if (!reason) {
        field.value = '';
        field.reportValidity();
        return;
      }
      decideReview(key, 'rejected', reason, record);
    });
  };

  const decideReview = (key, status, reason, expected) => {
    const state = activity();
    const current = reviewRecords(state)[key];
    if (!current || current.status !== 'pending' || current.attempt !== expected.attempt || current.imageKey !== expected.imageKey) {
      if (dialog.open) dialog.close();
      refresh();
      return showToast('审核记录已更新，请重新查看。');
    }
    state.reviews[key] = { ...current, status, reason, decidedDate: todayInShanghai() };
    saveActivity(state, status === 'completed' ? '审核已通过' : '任务已驳回', () => {
      if (dialog.open) dialog.close();
      refresh();
    });
  };

  const renderReviews = () => {
    const records = Object.entries(reviews).sort(([, a], [, b]) =>
      Number(b.status === 'pending') - Number(a.status === 'pending') || b.submittedDate.localeCompare(a.submittedDate));
    const pending = records.filter(([, item]) => item.status === 'pending').length;
    const passed = records.filter(([, item]) => item.status === 'completed').length;
    const rejected = records.length - pending - passed;
    $('#reviewSummary').innerHTML = [[pending, '待审核'], [passed, '已通过'], [rejected, '已驳回']].map(([count, label]) =>
      `<div><strong>${count}</strong><span>${label}</span></div>`).join('');
    $('#reviewList').innerHTML = records.map(([key, record]) => {
      const owner = owners.find(item => item.id === record.ownerId);
      const task = TASKS.find(item => item.id === record.taskId);
      return `<div class="review-row" data-review-key="${key}">
        <span class="review-avatar" aria-hidden="true">${escapeHTML(owner.maskedName[0])}</span>
        <div><strong>${escapeHTML(owner.maskedName)}${owner.id === DEMO_OWNER ? ' <span class="demo-owner-tag">H5 体验车主</span>' : ''}</strong><small>${owner.maskedPhone} · ${owner.vin}</small></div>
        <div><strong>${escapeHTML(task.title)}</strong><small>${record.submittedDate} · ${noRetriesLeft(record) ? '补交 1/1' : '首次提交'}</small></div>
        <button class="table-action review-proof" data-review-action="proof" type="button">查看凭证</button>
        <div class="review-actions">${record.status === 'pending'
          ? '<button class="review-pass" data-review-action="approve" type="button">通过</button><button class="review-reject" data-review-action="reject" type="button">驳回</button>'
          : `<span class="task-state ${record.status}">${record.status === 'completed' ? '已通过' : TASK_STATES[record.status]}</span>`}</div>
      </div>`;
    }).join('');
  };

  function refresh() {
    const state = activity();
    reviews = reviewRecords(state);
    owners = SAMPLE_OWNERS.map(owner => ownerSnapshot(owner, state, reviews));
    renderMetrics();
    renderOwners();
    renderCharts();
    renderReviews();
    if (selectedOwnerId && dialog.open) ownerDetails(owners.find(owner => owner.id === selectedOwnerId));
  }

  const downloadCsv = (filename, rows) => {
    const content = rows.map(row => row.map(value => '"' + String(value).replaceAll('"', '""') + '"').join(',')).join('\r\n');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob(['\uFEFF', content], { type: 'text/csv;charset=utf-8' }));
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    showToast('已导出 CSV');
  };
  searchInput.addEventListener('input', renderOwners);
  statusInput.addEventListener('change', renderOwners);
  $('#ownerTableBody').addEventListener('click', event => {
    const button = event.target.closest('[data-owner-tasks]');
    if (button) ownerDetails(owners.find(owner => owner.id === button.dataset.ownerTasks));
  });
  $('#exportOwners').addEventListener('click', () => {
    downloadCsv(`NX7-车主明细-${todayInShanghai()}.csv`, [
      ['手机号（脱敏）', '姓名（脱敏）', '车架号后4位', '提车日期', '当前节点', '任务进度', '累计积分', '累计成长值', '状态'],
      ...filteredOwners().map(owner => [owner.maskedPhone, owner.maskedName, owner.vin, owner.delivered, owner.node,
        `${owner.completed} / ${TASKS.length}`, owner.rewards.points, owner.rewards.growth, ownerStatus(owner)])
    ]);
  });
  $('#dailyExportForm').addEventListener('submit', event => {
    event.preventDefault();
    const date = dateInput.value;
    const participants = owners.filter(owner => owner.visits.has(date));
    if (!participants.length) return showToast('所选日期没有参与记录。');
    downloadCsv(`NX7-每日参与名单-${date}.csv`, [
      ['参与日期（北京时间）', '手机号（脱敏）', '姓名（脱敏）', '车架号后4位'],
      ...participants.map(owner => [date, owner.maskedPhone, owner.maskedName, owner.vin])
    ]);
  });
  $('#reviewList').addEventListener('click', event => {
    const button = event.target.closest('[data-review-action]');
    if (!button) return;
    const key = button.closest('[data-review-key]').dataset.reviewKey;
    const action = button.dataset.reviewAction;
    if (action === 'approve') decideReview(key, 'completed', '', reviews[key]);
    else reviewDetails(key, action === 'reject');
  });
  dialog.addEventListener('close', () => {
    selectedOwnerId = null;
    if (reviewImageURL) URL.revokeObjectURL(reviewImageURL);
    reviewImageURL = '';
  });
  window.addEventListener('storage', event => {
    if (event.key === storageKeys.ownerActivity) refresh();
  });
  refresh();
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
  const tableBody = $('#featureBody');
  if (!tableBody) return;
  const weekNames = ['第一周', '第二周', '第三周', '第四周', '第五周'];
  const taskFeatures = getH5Tasks().map(task => {
    const condition = task.desc.replace(/[。．.]$/, '');
    const limit = H5_STARTER_TASKS.has(task.id) ? '首次进入活动页后限时 7 天，实时倒计时，到期后未完成的任务关闭，超时完成不发放奖励。' : '';
    const flow = H5_TARGETS[task.id] === H5_COMMUNITY_TARGETS
      ? `点击「${task.action}」进入社区，无需上传图片凭证。`
      : task.id === 'week1-energy' ? '直接上传截图并提交审核，无需发帖。'
      : task.id === 'd5-voice' ? '两个版本均需上传 APP 开空调照片并通过审核。'
      : task.id === 'co-shop' ? '可查看 APP 和小程序的商城首页。' : '';
    const description = `${condition}。${flow}${limit}${task.reward ? `任务奖励 ${task.reward}。` : ''}`;
    return ['车主端 H5', '活动任务', weekNames[h5TaskWeek(task) - 1], task.title, description];
  });
  const features = [...H5_GENERAL_FEATURES, ...taskFeatures, ...ADMIN_FEATURES];
  const rows = features.map((feature, index) => [index + 1, ...feature, '', '', 'web', '产品原型已完成']);
  const sections = [...new Set(features.map(([level1, level2]) => `${level1} / ${level2}`))];
  const moduleFilter = $('#featureDomain');
  const search = $('#featureSearch');
  const exportButton = $('#exportFeatures');
  const headers = $$('.feature-data-table th').map(cell => cell.textContent);
  let matching = [];
  moduleFilter.innerHTML += sections.map(section => `<option value="${escapeHTML(section)}">${escapeHTML(section)}</option>`).join('');
  const render = () => {
    const query = search.value.trim().toLowerCase();
    const section = moduleFilter.value;
    matching = rows.filter(row => (section === 'all' || `${row[1]} / ${row[2]}` === section) && row.join(' ').toLowerCase().includes(query));
    tableBody.innerHTML = matching.map(row => `<tr>${row.map(value => `<td>${escapeHTML(value)}</td>`).join('')}</tr>`).join('') ||
      '<tr><td colspan="10">没有匹配的功能。</td></tr>';
    $('#featureSummary').textContent = `显示 ${matching.length} / ${rows.length} 项功能`;
    exportButton.disabled = !matching.length;
    exportButton.title = matching.length ? `导出当前显示的 ${matching.length} 项功能` : '没有可导出的功能';
  };
  exportButton.addEventListener('click', () => {
    if (!matching.length) return;
    try {
      const scope = matching.length === rows.length ? '' : '-筛选结果';
      downloadFeatureExcel(headers, matching, `NX7-功能清单${scope}-${todayInShanghai()}.xlsx`);
      showToast(`已导出 ${matching.length} 项功能`);
    } catch (error) {
      console.error(error);
      showToast('导出失败，请刷新后重试');
    }
  });
  search.addEventListener('input', render);
  moduleFilter.addEventListener('change', render);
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
initProfileBinding();
initH5();
initAdmin();
initConfirmations();
initFeatures();
initDocumentTOC();
