const demoAccount = {
  phone: '19900002027',
  vin: 'DEMF0000000002027',
  cards: ['DEMO-2027-0018', 'DEMO-2027-0088']
};

const samplePayouts = [
  { phone: '19900000001', vin: 'DEMF0000000000001', name: '平安福福气红包', amount: 2, issuedTo: 'DEMO-0001' },
  { phone: '19900000002', vin: 'DEMF0000000000002', name: '邀请好友福气红包', amount: 2, issuedTo: '' },
  { phone: '19900000003', vin: 'DEMF0000000000003', name: '五福临门新春红包', amount: 8, issuedTo: 'DEMO-0003' }
];

function demoDefaults() {
  return {
    openMode: 'all', bound: true, member: true, bindTarget: 'home',
    adminTab: 'records', filters: { phone: '', vin: '' },
    rewards: {
      regular: Object.fromEntries(['invite', ...cardDefs.map(card => card.id)].map(id => [id, { amount: 2, stock: 1000 }])),
      final: [
        [1, 114310, 70], [8, 32660, 20], [18, 8165, 5], [28, 4899, 3],
        [68, 2450, 1.5], [88, 817, .49], [8888, 2, .01]
      ].map(([amount, stock, rate]) => ({ amount, stock, rate }))
    }
  };
}

function isCardOpen(id) {
  return state.openMode === 'all' || id === 'pingan';
}

function openDemoSettings() {
  const yesNo = value => `<option value="yes" ${value ? 'selected' : ''}>是</option><option value="no" ${value ? '' : 'selected'}>否</option>`;
  openModal(`<h2 id="settings-title">演示设置</h2><form id="demo-settings-form" class="demo-form">
    <label>福卡开放范围<select name="openMode">
      <option value="all" ${state.openMode === 'all' ? 'selected' : ''}>全部福开启</option>
      <option value="first" ${state.openMode === 'first' ? 'selected' : ''}>仅开启第一个福</option>
    </select></label>
    <label>是否已绑车<select name="bound">${yesNo(state.bound)}</select></label>
    <label>是否已入会<select name="member">${yesNo(state.member)}</select></label>
    <button type="submit" class="primary-btn">应用设置</button>
  </form>`, 'settings-title');
}

function promptBind(destination = 'home') {
  openModal(`<h2 id="bind-title">立即绑车</h2><p>亲，您的当前车辆为空或尚未绑定车辆，请设定好后参加，谢谢</p>
    <div class="button-row"><button type="button" class="secondary-btn" data-action="close-modal">考虑一下</button>
    <button type="button" class="primary-btn" data-action="start-bind" data-page="${destination}">去绑车设置</button></div>`, 'bind-title');
}

function renderBind() {
  return `<section class="view account-view">${topbar('添加车型', { back: true })}<div class="content">
    <div class="panel">
      <h1>提交行驶证</h1>
      <p class="hint">快捷绑车无法使用控车功能。请使用以下演示资料。</p>
      <form id="demo-bind-form" class="demo-form">
        <button type="button" class="license-sample" data-action="sample-license" aria-pressed="false">添加行驶证（使用示例）</button>
        <label>车牌号<input value="粤A·DEMO7" readonly></label>
        <label>车架号<input value="${demoAccount.vin}" readonly></label>
        <div class="button-row"><button type="button" class="secondary-btn" data-nav="${cardDef(state.bindTarget) ? 'home' : state.bindTarget}">取消</button><button type="submit" class="primary-btn">保存</button></div>
      </form>
    </div>
  </div></section>`;
}

function renderMemberProfile() {
  return `<section class="view account-view">${topbar('我的 · 人车生活', { back: true })}<div class="content">
    <div class="panel">
      <span class="avatar-mark" aria-hidden="true">会员</span>
      <h1>日产演示用户</h1>
      ${state.member ? '<p>已加入会员</p>' : '<button type="button" class="primary-btn" data-action="membership-prompt">成为会员享专属权益</button>'}
    </div>
    <div class="panel">
      <div class="panel-title"><h2>车辆状态</h2><span>${state.bound ? '已绑车' : '未绑车'}</span></div>
      ${state.bound ? '' : '<button class="secondary-btn" type="button" data-action="start-bind" data-page="profile">立即绑定</button>'}
      <button type="button" class="secondary-btn" data-nav="prizes">返回我的奖品</button>
    </div>
  </div></section>`;
}

function openPointsHelp() {
  openModal(`<h2 id="points-help-title">积分发放说明</h2>
    <p>潜客绑车后需加入会员，才能收到积分红包。已绑车且已入会的用户，请选择并确认用于发放积分的会员卡号。</p>
    <figure class="membership-flow"><figcaption>入会流程示意</figcaption><ol>
      <li><strong>01 · 我的</strong>成为会员享专属权益</li>
      <li><strong>02 · 入会提醒</strong>我还不是车主</li>
      <li><strong>03 · 确认手机号</strong>立即入会</li>
    </ol></figure>
    <button type="button" class="primary-btn" data-nav="profile">前往「我的」</button>`, 'points-help-title');
}

function membershipPrompt() {
  openModal(`<h2 id="member-prompt-title">入会提醒</h2><p>您当前还不是会员，是否现在去入会？</p>
    <button type="button" class="secondary-btn" data-action="member-owner">我是车主或用车人</button>
    <button type="button" class="primary-btn" data-action="member-prospect">我还不是车主</button>
    <button type="button" class="secondary-btn" data-action="close-modal">暂时不入会</button>`, 'member-prompt-title');
}

function confirmMembership() {
  openModal(`<h2 id="member-confirm-title">确认入会</h2><p>是否使用当前演示手机号 199****2027 入会？</p>
    <div class="button-row"><button type="button" class="secondary-btn" data-action="membership-prompt">取消</button>
    <button type="button" class="primary-btn" data-action="join-member">立即入会</button></div>`, 'member-confirm-title');
}

function canSelectPayout() {
  return state.bound && state.member;
}

function settleRewards() {
  if (!canSelectPayout() || !state.payoutCard) return;
  state.prizes.forEach(reward => {
    if (reward.type !== 'points' || reward.issuedTo) return;
    reward.issuedTo = state.payoutCard;
    state.points += reward.amount;
  });
}

function awardPoints(pool, name, icon) {
  const spent = new Map();
  for (const reward of state.prizes) {
    if (reward.pool === pool) spent.set(reward.tier, (spent.get(reward.tier) || 0) + 1);
  }
  let tier = 0;
  let entry = state.rewards.regular[pool];
  if (pool === 'final') {
    const available = state.rewards.final.map((row, index) => ({ row, index }))
      .filter(({ row, index }) => row.rate > 0 && row.stock > (spent.get(index) || 0));
    if (!available.length) { toast('红包已领完'); return null; }
    let pick = Math.random() * available.reduce((sum, item) => sum + item.row.rate, 0);
    const chosen = available.find(item => (pick -= item.row.rate) < 0) || available.at(-1);
    tier = chosen.index;
    entry = chosen.row;
  }
  if (entry.stock <= (spent.get(tier) || 0)) { toast('红包已领完'); return null; }
  const reward = { pool, tier, name, icon, type: 'points', amount: entry.amount, issuedTo: '' };
  state.prizes.unshift(reward);
  settleRewards();
  return reward;
}

function pointsStatus(reward) {
  if (reward.issuedTo) return '已到账';
  if (!state.bound) return '待绑车';
  if (!state.member) return '待入会';
  return '待确认卡号';
}

function renderAdmin() {
  const tabs = [['records','积分发放用户明细'], ['config','积分奖励配置']];
  return `<section class="view admin-view">${topbar('活动积分后台 · 演示', { back: true, light: true })}<div class="content">
    <div class="segmented admin-tabs" role="group" aria-label="后台菜单">${tabs.map(([id,label]) => {
      const active = state.adminTab === id;
      return `<button type="button" class="${active ? 'active' : ''}" data-action="admin-tab" data-value="${id}" aria-pressed="${active}">${label}</button>`;
    }).join('')}</div>
    ${state.adminTab === 'records' ? renderPayoutRecords() : renderRewardConfig()}
  </div></section>`;
}

function renderPayoutRecords() {
  const { phone, vin } = state.filters;
  const rows = [...state.prizes.filter(p => p.type === 'points').map(p => ({ ...p, phone: demoAccount.phone, vin: demoAccount.vin })), ...samplePayouts]
    .filter(row => row.phone.includes(phone) && row.vin.includes(vin));
  return `<div class="panel">
    <form id="admin-filter-form" class="demo-form admin-filters">
      <label>手机号<input name="phone" inputmode="numeric" value="${esc(phone)}" placeholder="输入手机号筛选"></label>
      <label>VIN 码<input name="vin" value="${esc(vin)}" placeholder="输入 VIN 码筛选"></label>
      <div class="button-row"><button type="button" class="secondary-btn" data-action="clear-admin-filter">清空筛选</button><button type="submit" class="primary-btn">查询</button></div>
    </form>
    <div class="panel-title"><h2>发放明细</h2><span>${rows.length} 条演示记录</span></div>
    <div class="admin-table-wrap" role="region" tabindex="0" aria-label="积分发放明细"><table class="admin-table"><thead><tr>
    <th scope="col">手机号</th><th scope="col">VIN 码</th><th scope="col">红包来源</th><th scope="col">积分</th><th scope="col">发放状态</th><th scope="col">发放卡号</th>
    </tr></thead><tbody>${rows.map(row => `<tr><td>${row.phone}</td><td>${row.vin}</td><td>${esc(row.name)}</td><td>${row.amount}</td>
      <td>${samplePayouts.includes(row) ? row.issuedTo ? '已到账' : '待发放' : pointsStatus(row)}</td><td>${row.issuedTo ? '尾号 ' + esc(row.issuedTo.slice(-4)) : '—'}</td></tr>`).join('') || '<tr><td colspan="6">没有符合条件的记录</td></tr>'}</tbody></table></div>
  </div>`;
}

function rewardConfigRow(id, label, { amount, stock, rate }) {
  const number = (field, text, value, max, min = 0, step = 1) => `<td><input required type="number" name="${id}-${field}" aria-label="${label}${text}" min="${min}" max="${max}" step="${step}" value="${value}"></td>`;
  return `<tr><th scope="row">${label}</th>${number('amount', '积分', amount, 1000000, 1)}${number('stock', '份数', stock, 10000000)}${rate === undefined ? '' : number('rate', '概率', rate, 100, 0, .01)}</tr>`;
}

function renderRewardConfig() {
  const { regular, final } = state.rewards;
  const rates = final.reduce((sum, tier) => sum + Math.round(tier.rate * 100), 0) / 100;
  const quantity = final.reduce((sum, tier) => sum + tier.stock, 0);
  const headers = '<th scope="col">奖项</th><th scope="col">积分</th><th scope="col">份数</th>';
  return `<div class="panel"><form id="reward-config-form" class="demo-form admin-form">
    <h3>邀请红包与各福卡红包</h3>
    <div class="admin-table-wrap"><table class="admin-table"><thead><tr>${headers}</tr></thead><tbody>
      ${rewardConfigRow('invite', '邀请红包', regular.invite)}
      ${cardDefs.map(c => rewardConfigRow(c.id, c.name + '红包', regular[c.id])).join('')}
    </tbody></table></div>
    <h3>五福积分红包</h3>
    <div class="admin-table-wrap"><table class="admin-table"><thead><tr>${headers}<th scope="col">中奖率（%）</th></tr></thead><tbody>
      ${final.map((tier,index) => rewardConfigRow('final-'+index, '档位 '+(index+1), tier)).join('')}
    </tbody></table></div>
    <output id="reward-totals">总份数 ${quantity.toLocaleString('zh-CN')} · 概率合计 ${rates}%</output>
    <p class="hint">售罄档位停止参与抽取，剩余档位按相对概率抽取。保存后影响后续红包。</p>
    <button class="primary-btn" type="submit">保存奖励配置</button>
  </form></div>`;
}

function readRewardConfig(form) {
  const fields = new FormData(form);
  const read = id => ({ amount: Number(fields.get(id + '-amount')), stock: Number(fields.get(id + '-stock')) });
  return {
    regular: Object.fromEntries(Object.keys(state.rewards.regular).map(id => [id, read(id)])),
    final: state.rewards.final.map((_, i) => ({ ...read('final-' + i), rate: Number(fields.get('final-' + i + '-rate')) }))
  };
}

function probabilityTotal(tiers) {
  return tiers.reduce((sum, row) => sum + Math.round(row.rate * 100), 0) / 100;
}

function updateRewardTotals(form) {
  const { final } = readRewardConfig(form);
  form.querySelector('#reward-totals').textContent = '总份数 ' + final.reduce((sum, tier) => sum + tier.stock, 0).toLocaleString('zh-CN') + ' · 概率合计 ' + probabilityTotal(final) + '%';
}

function handleDemoAction(action, button) {
  switch (action) {
    case 'demo-settings': openDemoSettings(); break;
    case 'start-bind': state.bindTarget = button.dataset.page; navigate('bind'); break;
    case 'sample-license': button.setAttribute('aria-pressed','true'); button.textContent = '已添加示例行驶证'; break;
    case 'points-help': openPointsHelp(); break;
    case 'membership-prompt': membershipPrompt(); break;
    case 'member-owner': if (state.bound) confirmMembership(); else promptBind('profile'); break;
    case 'member-prospect': confirmMembership(); break;
    case 'join-member':
      state.member = true;
      settleRewards();
      navigate('profile');
      toast('入会成功（演示）');
      break;
    case 'admin-tab': state.adminTab = button.dataset.value; render(true); break;
    case 'clear-admin-filter': state.filters = { phone: '', vin: '' }; render(); break;
    default: return false;
  }
  return true;
}

function handleDemoSubmit(event) {
  const form = event.target;
  const fields = new FormData(form);
  switch (form.id) {
    case 'demo-settings-form':
      state.openMode = fields.get('openMode');
      state.bound = fields.get('bound') === 'yes';
      state.member = fields.get('member') === 'yes';
      settleRewards();
      closeModal();
      if (cardDef(state.page) && !isCardOpen(state.page)) navigate('home');
      else render();
      toast('演示设置已应用');
      break;
    case 'demo-bind-form':
      if (!form.querySelector('[aria-pressed="true"]')) { toast('请先添加示例行驶证'); break; }
      state.bound = true;
      settleRewards();
      navigate(state.bindTarget);
      toast('绑车成功（演示）');
      break;
    case 'admin-filter-form':
      state.filters = { phone: fields.get('phone').trim(), vin: fields.get('vin').trim().toUpperCase() };
      render();
      break;
    case 'reward-config-form': {
      const updated = readRewardConfig(form);
      if (probabilityTotal(updated.final) !== 100) { toast('五福红包中奖率合计须为 100%'); break; }
      state.rewards = updated;
      toast('奖励配置已保存');
      break;
    }
    default: return;
  }
  event.preventDefault();
}
