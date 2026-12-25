'use strict';
const region='区域专员',dealerName='专营店',both='双角色';
const revisions=new Set(['04','17','18','19','20','21','22']);
const data=[
['角色权限',both,'角色切换','调整','两个账号的菜单和可见数据不同。','区域专员可见活动列表、报名信息和数据看板。专营店仅见本店的活动列表和报名信息。','切换到专营店，看板入口消失，跨角色查询条件清空。', '2–7','region/board'],
['角色权限',dealerName,'门店数据隔离','保留','同一活动可包含多家门店。','活动列表仅含本店参与的活动，报名记录按留资门店隔离。','选择多店活动，本店查到的记录与专员按该店筛选后的结果一致。','6–7、13','dealer/reg'],
['数据看板',region,'活动表现汇总','调整','活动表现与留资记录分散在两页。','按活动展示留资、线索、有效线索、到店、有效试驾、订单、锁单、成交八项指标，保留类型、区域、城市、时间和状态。','汇总覆盖筛选后的全部活动，显示每日更新时间。单场数字可与门店合计核对。','4、8–9','region/board'],
['数据看板',region,'组合查询','调整','首页与门店明细筛选项重复。','看板按活动名称、活动类型、活动时间和锁单时间查询。门店筛选保留在活动详情与全渠道锁单页面。','首页不显示区域范围、省份城市、专营店。四项条件可组合使用，重置恢复全部。','4、8、10','region/board'],
['数据看板',region,'按锁单时间筛选','新增','活动举办时间不能代表实际锁单时间。','活动时间和锁单时间分开选择。原型按活动日期相交及锁单日期落入区间取交集。','指定锁单时间后，查看明细的锁单日期均在范围内，含首尾两日。','8、10','region/board'],
['数据看板',region,'门店全渠道锁单','新增','单场活动无法反映门店整体锁单情况。','按区域、城市、专营店和锁单时间查询全部渠道。展示区域活动、其他渠道和全渠道锁单量。','切换活动名称不改变全渠道结果。每家门店全渠道量等于区域活动量加其他渠道量。','8、10','region/locks'],
['活动详情',region,'门店分层汇总','调整','留资总表没有区分门店。','点击「查看明细」保留当前范围，按专营店和编码汇总八项指标，显示大区、小区和城市。','同一活动按店分行，各店合计等于活动汇总。返回看板仍保留原查询。','5、9、11','region/detail'],
['活动详情',region,'单店留资明细','新增','从活动看板无法定位具体留资记录。','可进入全部留资明细，也可从指定门店下钻。支持门店、姓名、手机尾号、类型、车系、留资和锁单时间筛选。','点击任一门店的留资明细，默认只显示该店本次活动记录。','8–9、11','region/leads'],
['活动详情',region,'线索全流程字段','新增','无法跟踪客户来源与转化节点。','提供 18 个字段，串联留资、到店、试驾、下单、锁单及成交，字段详见字段对照。','表格、单条查看和导出包含全部 18 项。未发生的节点页面显示横线，导出留空。','11','region/leads'],
['报名信息',both,'检索报名记录','调整','需要保留原有查询入口。','支持活动名称、活动时间、手机尾号及线索条件。专员可跨店筛选，专营店仅显示本店。','筛选活动与手机尾号后结果同时满足条件。专营店保留前端展示字段。','3、7、12–13','region/reg'],
['报名信息',both,'补齐线索字段','调整','缺少线索身份、类型、来源及状态信息。','以活动详情 18 项为基础，加入活动记录 ID、活动名称、状态、活动生效时间，门店列使用活动留资门店。','可区分报名状态与线索状态、当前渠道与首次渠道。专员显示 22 项，本店额外保留前端展示。','8、11–13','region/reg'],
['报名信息',both,'客户信息脱敏','保留','需避免在查看和下载中暴露手机号。','列表、单条记录、导出及历史下载均采用脱敏号码。','号码只保留前三位和后四位。导出与页面一致。','3、7、11–12','dealer/reg'],
['数据导出',both,'按筛选结果导出','修复','旧版直接导出整表，范围过大。','导出查询命中的全部分页，遵循角色、活动、门店和日期范围。支持看板、锁单、门店、留资和报名记录。','改变页码不影响导出条数。限定门店后不含其他店。空结果时禁用导出。','4–5、8–9、11','region/board'],
['数据导出',both,'导出历史','调整','需要核对以往导出内容。','按角色展示文件名、条件、时间、记录数与状态。原型保留最近 10 次记录。','切换角色后历史隔离。最近 3 次中少于 400 条的文件可再次下载。','4–5、8','region/board'],
['活动列表',region,'配置区域活动','保留','区域专员负责创建活动并指定门店。','保留活动新增、编辑和门店选择，支持指定主担专营店。账号由管理员配置。','保存后活动进入列表。参与店可见活动，未参与店不可见。','2、6、13','region/list'],
['活动列表',dealerName,'活动推广物料','保留','参与店须取得本店的宣传入口。','按活动名称、活动时间查询，保留 ID、时间、创建者、演示链接及二维码。','复制链接和二维码包含对应活动与本店标识，可打开演示落地页。','2、6','dealer/list'],
['传播资料',dealerName,'下载传播资料模板','新增','活动缺少统一的传播资料模板。','活动列表和上传弹窗提供 Excel 模板。示例列包括活动、主担店、媒体平台、账号、标题、链接及发布时间。','打开下载文件后能识别活动和主担店，示例行标明需要替换。','8、13','dealer/list'],
['传播资料',dealerName,'传播资料上传','新增','没有按活动提交传播资料的入口。','仅主担专营店可以上传和替换该活动的 Excel 文件。原型限制为不超过 2 MB 的 .xlsx。','参与店无上传操作。主担店选择不支持的文件会收到提示，成功后可下载。','8、13','dealer/list'],
['传播资料',region,'传播资料下载','新增','总部难以集中核对各活动传播资料。','专员可查看主担店、上传时间和资料预览，点击「编辑」右侧的「传播资料下载」直接下载 Excel 原件。','在同一浏览器切换账号，已上传活动可下载同一文件，未提交的活动显示未上传，下载按钮置灰。','13','region/list'],
['数据看板',region,'精简统计卡片','调整','四张统计卡片中的趋势图占用展示空间。','移除留资量、有效线索量、活动锁单量和门店全渠道锁单量卡片中的折线图。','四张卡片保留图标、指标值、辅助说明和按门店查看入口。更改查询后仍按原口径计算。','','region/board'],
['报名信息',region,'专营店模糊搜索','调整','门店较多时，逐项勾选不便。','按专营店名称或编码搜索，实时列出匹配门店及编码。可多选，也可直接按关键词查询。','输入「广州」显示广州门店，输入不存在的名称时提示无匹配。点击「全部」清除门店限制，保留其他条件。','','region/reg'],
['报名信息',dealerName,'线索编码筛选','新增','专营店需要快速定位本店线索。','在报名信息页按完整或部分线索编码查询，不区分字母大小写。可与活动、手机号等条件组合使用。','完整编码可定位对应记录。只显示本店匹配项，导出范围与查询一致，重置可清空编码。','','dealer/reg'],
].map((x,i)=>[String(i+1).padStart(2,'0'),...x.slice(0,7),x[0]==='传播资料'?'待产品 / IS 评估':'待验收',[x[7]?'P'+x[7]:'',revisions.has(String(i+1).padStart(2,'0'))?'评审修改':''].filter(Boolean).join(' · '),x[8]]);
const head=['编号','模块','适用角色','功能点','修订类型','现状问题','方案说明','验收条件','状态','需求来源','原型入口'];
const dictDesc={code:'同一线索在两页使用一致的编码',kind:'首触、保客或意向',channel:'本次留资的线索来源',step:'与报名状态独立展示',updated:'最近一次线索状态变更时间',customer:'演示使用脱敏姓名',phone:'前三位和后四位可见',car:'客户意向车型',time:'提交报名的时间',shop:'客户选择的留资门店',visit:'到店发生时间',test:'有效试驾发生时间',lock:'锁单时间筛选所用字段',order:'订单创建时间',deal:'成交发生时间',first:'该客户首次触达的来源渠道',shopCode:'与留资门店对应',kept:'是或否',rid:'唯一标识一条报名记录',name:'报名所属活动',state:'报名结果，区别于线索状态',period:'活动开始至结束日期',front:'保留专营店原有展示字段'};
const dictionary=[...Object.keys(detailFields),'rid','name','state','period','front'].map((k,i)=>[String(i+1).padStart(2,'0'),detailFields[k]||'—',regFields[k]||'—',regFields[k]||'前端展示',dictDesc[k],k==='front'?'P7':detailFields[k]?'P11–12':'P12']);
const dictHead=['编号','活动详情 · 18 项','专员报名 · 22 项','本店报名 · 23 项','说明','需求页码'];
let dict=false,visible=[],changesOnly=location.hash==='#changes';
const href=v=>'./index.html#'+v;
$('#app').innerHTML=`<header class="featureTop"><div>${brand(false)}<b>区域配置活动</b></div><a href="index.html" class="button">${icon('ArrowLeft',16)}返回原型</a></header>
<main class="features"><div class="heading"><div><h1>区域配置活动 · 功能清单</h1></div><button id="export" class="primary">${icon('Download',16)}下载 Excel</button></div>
<div class="tabs"><button class="on" id="spec">功能清单 · ${data.length}</button><button id="changes">本次修改 · ${revisions.size}</button><button id="dict">字段对照 · 23</button></div>
<section class="panel results"><div id="tools" class="tools"><input id="query" placeholder="搜索功能点、问题或验收条件" aria-label="搜索功能"><select id="role" aria-label="角色"><option>全部角色</option><option>区域专员</option><option>专营店</option></select><select id="module" aria-label="模块"><option>全部模块</option>${uniq(data.map(x=>x[1])).map(x=>'<option>'+x+'</option>').join('')}</select><select id="status" aria-label="评估状态"><option>全部状态</option><option>待验收</option><option>待产品 / IS 评估</option></select><button id="reset">重置</button><small id="total"></small></div><div id="grid"></div></section>
<div class="notes"><h2>评审说明</h2><p>页码对应 12 月 23 日版需求材料。区域专员代表总部或授权区域市场专员。两个角色的切换仅供原型演示，正式系统需在服务端校验权限。</p><p>原型按日期区间相交筛选活动，按锁单发生日统计锁单。全渠道统计只受地域、门店和锁单时间影响。实际归因、去重规则和跨渠道数据来源需业务与数据团队确认。</p><p>传播资料流程待产品与 IS 评估。模板列、文件大小、替换规则及导出历史保留方式均为演示约定。下载按钮导出当前页签的筛选结果。</p></div></main>`;
function draw(){
 for(const id of ['spec','dict','changes'])$('#'+id).classList.toggle('on',id===(dict?'dict':changesOnly?'changes':'spec'));
 const term=$('#query').value.trim().toLowerCase(),role=$('#role'),mod=$('#module'),status=$('#status');
 visible=dict?dictionary:data.filter(r=>(!changesOnly||revisions.has(r[0]))&&(!role.selectedIndex||r[2]===both||r[2]===role.value)&&(!mod.selectedIndex||r[1]===mod.value)&&(!status.selectedIndex||r[8]===status.value)&&r.join(' ').toLowerCase().includes(term));
 $('#total').textContent='共 '+visible.length+' 项';$('#export').disabled=!visible.length;
 $('#tools').hidden=dict;
 const h=dict?dictHead:['编号','模块 / 角色','功能点','现状问题','方案说明','验收条件','状态 / 来源'];
 $('#grid').innerHTML='<div class="scroll"><table class="spec '+(dict?'dictionary':'')+'"><thead><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+visible.map(r=>'<tr>'+(dict?r.map(x=>'<td>'+x+'</td>').join(''):`<td>${r[0]}</td><td><b>${r[1]}</b><small>${r[2]}</small></td><td><b>${r[3]}</b><small>${r[4]}　<a href="${href(r[10])}">原型${icon('ArrowUpRight',13)}</a></small></td><td>${r[5]}</td><td>${r[6]}</td><td>${r[7]}</td><td><span class="${r[1]==='传播资料'?'pending':'badge blue'}">${r[8]}</span><small>${r[9]}</small></td>`)+'</tr>').join('')+'</tbody></table></div>'+(!visible.length?'<div class="empty">没有匹配项，请重置筛选条件。</div>':'')
}
$('#tools').oninput=draw;
$('#reset').onclick=()=>{$('#query').value='';document.querySelectorAll('#tools select').forEach(x=>x.selectedIndex=0);draw()};
for(const id of ['spec','changes','dict'])$('#'+id).onclick=()=>{
 dict=id==='dict';changesOnly=id==='changes';
 history.replaceState(null,'',location.pathname+location.search+(changesOnly?'#changes':''));
 draw()
};
$('#export').onclick=()=>{
 const title=dict?'字段对照':changesOnly?'本次修改':'功能清单';
 download(workbook(dict?dictHead:head,dict?visible:visible.map(r=>[...r.slice(0,10),new URL(href(r[10]),location.href).href]),title),'区域配置活动-'+title+'.xlsx')
};
draw();
window.addEventListener('hashchange',()=>{dict=false;changesOnly=location.hash==='#changes';draw()});
