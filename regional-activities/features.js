'use strict';
const region='区域专员',dealerName='专营店',both='双角色';
const revisions=new Set(['04','09','10','11','17','18','19']);
const data=[
['01','角色权限',both,'角色切换','调整','两个账号的菜单和可见数据不同。','区域专员可见活动列表、报名信息和数据看板。专营店仅见本店的活动列表和报名信息。','切换到专营店，看板入口消失，跨角色查询条件清空。', '2–7','region/board'],
['03','数据看板',region,'活动表现汇总','调整','活动表现与留资记录分散在两页。','按活动展示留资、线索、有效线索、到店、有效试驾、订单、锁单、成交八项指标，保留类型、区域、城市、时间和状态。','汇总覆盖筛选后的全部活动，显示每日更新时间。单场数字可与门店合计核对。','4、8–9','region/board'],
['04','数据看板',region,'组合查询','调整','首页与门店明细筛选项重复。','看板按活动名称、活动类型、活动时间和锁单时间查询。门店筛选保留在活动详情与全渠道锁单页面。','首页不显示区域范围、省份城市、专营店。四项条件可组合使用，重置恢复全部。','4、8、10','region/board'],
['05','数据看板',region,'按锁单时间筛选','新增','活动举办时间不能代表实际锁单时间。','活动时间和锁单时间分开选择。原型按活动日期相交及锁单日期落入区间取交集。','指定锁单时间后，查看明细的锁单日期均在范围内，含首尾两日。','8、10','region/board'],
['06','数据看板',region,'门店全渠道锁单','新增','单场活动无法反映门店整体锁单情况。','按区域、城市、专营店和锁单时间查询全部渠道。展示区域活动、其他渠道和全渠道锁单量。','切换活动名称不改变全渠道结果。每家门店全渠道量等于区域活动量加其他渠道量。','8、10','region/locks'],
['07','活动详情',region,'门店分层汇总','调整','留资总表没有区分门店。','点击「查看明细」保留当前范围，按专营店和编码汇总八项指标，显示大区、小区和城市。','同一活动按店分行，各店合计等于活动汇总。返回看板仍保留原查询。','5、9、11','region/detail'],
['08','活动详情',region,'单店留资明细','新增','从活动看板无法定位具体留资记录。','可进入全部留资明细，也可从指定门店下钻。支持门店、姓名、手机尾号、类型、车系、留资和锁单时间筛选。','点击任一门店的留资明细，默认只显示该店本次活动记录。','8–9、11','region/leads'],
['09','活动详情',region,'线索全流程字段','新增','无法跟踪客户来源与转化节点。','共 19 列，先列序号、门店编码和名称，再列渠道、线索、客户信息与转化时间。客户名称完整显示，手机号码脱敏。','序号按查询结果跨页连续排列，列表、单条查看和导出列序一致。未发生的节点导出留空。','11','region/leads'],
['10','报名信息',both,'检索报名记录','调整','需要保留原有查询入口。','区域专员可按活动ID精确查询，与活动名称、时间、门店、客户名称和手机尾号组合筛选。专营店仅显示本店。','活动ID与活动列表一致，未命中时显示空结果。重置清空条件，导出仅含命中记录。','3、7、12–13','region/reg'],
['11','报名信息',both,'补齐线索字段','调整','缺少线索身份、类型、来源及状态信息。','专员报名信息在序号后列出活动ID、活动名称和活动生效时间，随后 18 列与留资明细相同。保留当前线索状态，移除独立的报名状态列。','专员端 22 列，客户名称完整显示，手机号码脱敏。专营店端保留原 23 列及姓名和手机号脱敏规则。','8、11–13','region/reg'],
['13','数据导出',both,'按筛选结果导出','修复','旧版直接导出整表，范围过大。','导出查询命中的全部分页，遵循角色、活动、门店和日期范围。支持看板、锁单、门店、留资和报名记录。','改变页码不影响导出条数。限定门店后不含其他店。空结果时禁用导出。','4–5、8–9、11','region/board'],
['14','数据导出',both,'导出历史','调整','需要核对以往导出内容。','按角色展示文件名、条件、时间、记录数与状态。原型保留最近 10 次记录。','切换角色后历史隔离。最近 3 次中少于 400 条的文件可再次下载。','4–5、8','region/board'],
['16','活动列表',dealerName,'活动推广物料','新增','参与店须取得本店的宣传入口。','按活动名称、活动时间查询，保留 ID、时间、创建者、演示链接及二维码。','复制链接和二维码包含对应活动与本店标识，可打开演示落地页。','2、6','dealer/list'],
['17','传播资料',dealerName,'下载传播资料模板','新增','活动缺少统一的传播资料模板。','活动列表和上传弹窗提供 Excel 模板。示例列包括活动、主担店、媒体平台、账号、标题、链接及发布时间。','打开下载文件后能识别活动和主担店，示例行标明需要替换。','8、13','dealer/list'],
['18','传播资料',dealerName,'传播资料上传','新增','没有按活动提交传播资料的入口。','仅主担专营店可以上传和替换该活动的 Excel 文件。原型限制为不超过 2 MB 的 .xlsx。','参与店无上传操作。主担店选择不支持的文件会收到提示，成功后可下载。','8、13','dealer/list'],
['19','传播资料',region,'传播资料下载','新增','总部难以集中核对各活动传播资料。','专员可查看主担店、上传时间和资料预览，点击「编辑」右侧的「传播资料下载」直接下载 Excel 原件。','在同一浏览器切换账号，已上传活动可下载同一文件，未提交的活动显示未上传，下载按钮置灰。','13','region/list'],
].map(([id,moduleName,role,feature,type,issue,solution,acceptance,pages,route])=>[
 id,moduleName,role,feature,type,issue,solution,acceptance,
 moduleName==='传播资料'?'待产品 / IS 评估':'待验收',
 'P'+pages+(revisions.has(id)?' · 评审修改':''),route
]);
const head=['编号','模块','适用角色','功能点','修订类型','现状问题','方案说明','验收条件','状态','需求来源','原型入口'];
const dictDesc={code:'同一线索在两页使用一致的编码',kind:'首触、保客或意向',channel:'本次留资的线索来源',step:'线索最新跟进阶段',updated:'最近一次线索状态变更时间',seq:'查询结果跨页连续编号',aid:'与活动列表中的活动ID一致',customer:'完整显示模拟姓名',maskedCustomer:'仅显示姓氏',phone:'前三位和后四位可见',car:'客户意向车型',time:'提交报名的时间',shop:'客户选择的留资门店',visit:'到店发生时间',test:'有效试驾发生时间',lock:'锁单时间筛选所用字段',order:'订单创建时间',deal:'成交发生时间',first:'该客户首次触达的来源渠道',shopCode:'与留资门店对应',kept:'是或否',rid:'唯一标识一条报名记录',name:'报名所属活动',state:'报名结果，区别于线索状态',period:'活动开始至结束日期',front:'保留专营店原有展示字段'};
const fieldSets=[detailFields,regFields,dealerFields].map(fields=>Object.entries(fields));
const dictionary=Array.from({length:Math.max(...fieldSets.map(set=>set.length))},(_,i)=>{
 const fields=fieldSets.map(set=>set[i]);
 return [pad(i+1),...fields.map(entry=>entry?.[1]||'—'),...fields.map((entry,j)=>{
  if(!entry)return '';
  const key=entry[0],source=['序号','活动ID'].includes(entry[1])?'评审修改':j===0?'P11':j===1?'P12':'P7、12';
  return dictDesc[key]+' · '+source
 })]
});
const dictHead=['列序','留资明细 · 19 项','专员报名 · 22 项','本店报名 · 23 项'];
const dictExport=[...dictHead,'留资明细说明','专员报名说明','本店报名说明'];
function dictionaryCells(row){
 return '<td>'+row[0]+'</td>'+row.slice(1,4).map((field,i)=>'<td><b>'+field+'</b><small>'+row[i+4]+'</small></td>').join('')
}
let dict=false,visible=[];
const href=v=>'./index.html#'+v;
$('#app').innerHTML=`<header class="featureTop"><div>${brand(false)}<b>区域配置活动</b></div><a href="index.html" class="button">${icon('ArrowLeft',16)}返回原型</a></header>
<main class="features"><div class="heading"><div><h1>区域配置活动 · 功能清单</h1></div><button id="export" class="primary">${icon('Download',16)}下载 Excel</button></div>
<div class="tabs"><button class="on" id="spec">功能清单 · ${data.length}</button><button id="dict">字段对照 · 23</button></div>
<section class="panel results"><div id="tools" class="tools"><input id="query" placeholder="搜索功能点、问题或验收条件" aria-label="搜索功能"><select id="role" aria-label="角色"><option>全部角色</option><option>区域专员</option><option>专营店</option></select><select id="module" aria-label="模块"><option>全部模块</option>${uniq(data.map(x=>x[1])).map(x=>'<option>'+x+'</option>').join('')}</select><select id="status" aria-label="评估状态"><option>全部状态</option><option>待验收</option><option>待产品 / IS 评估</option></select><button id="reset">重置</button><small id="total"></small></div><div id="grid"></div></section>
<div class="notes"><h2>评审说明</h2><p>页码对应 12 月 23 日版需求材料。区域专员代表总部或授权区域市场专员。两个角色的切换仅供原型演示，正式系统需在服务端校验权限。</p><p>原型按日期区间相交筛选活动，按锁单发生日统计锁单。全渠道统计只受地域、门店和锁单时间影响。实际归因、去重规则和跨渠道数据来源需业务与数据团队确认。</p><p>传播资料流程待产品与 IS 评估。模板列、文件大小、替换规则及导出历史保留方式均为演示约定。下载按钮导出当前页签的筛选结果。</p></div></main>`;
function draw(){
 for(const id of ['spec','dict'])$('#'+id).classList.toggle('on',id===(dict?'dict':'spec'));
 const term=$('#query').value.trim().toLowerCase(),role=$('#role'),mod=$('#module'),status=$('#status');
 visible=dict?dictionary:data.filter(r=>(!role.selectedIndex||r[2]===both||r[2]===role.value)&&(!mod.selectedIndex||r[1]===mod.value)&&(!status.selectedIndex||r[8]===status.value)&&r.join(' ').toLowerCase().includes(term));
 $('#total').textContent='共 '+visible.length+' 项';$('#export').disabled=!visible.length;
 $('#tools').hidden=dict;
 const h=dict?dictHead:['编号','模块 / 角色','功能点','现状问题','方案说明','验收条件','状态 / 来源'];
 $('#grid').innerHTML='<div class="scroll"><table class="spec '+(dict?'dictionary':'')+'"><thead><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+visible.map(r=>'<tr>'+(dict?dictionaryCells(r):`<td>${r[0]}</td><td><b>${r[1]}</b><small>${r[2]}</small></td><td><b>${r[3]}</b><small>${r[4]}　<a href="${href(r[10])}">原型${icon('ArrowUpRight',13)}</a></small></td><td>${r[5]}</td><td>${r[6]}</td><td>${r[7]}</td><td><span class="${r[1]==='传播资料'?'pending':'badge blue'}">${r[8]}</span><small>${r[9]}</small></td>`)+'</tr>').join('')+'</tbody></table></div>'+(!visible.length?'<div class="empty">没有匹配项，请重置筛选条件。</div>':'')
}
$('#tools').oninput=draw;
$('#reset').onclick=()=>{$('#query').value='';document.querySelectorAll('#tools select').forEach(x=>x.selectedIndex=0);draw()};
for(const id of ['spec','dict'])$('#'+id).onclick=()=>{
 dict=id==='dict';
 draw()
};
$('#export').onclick=()=>{
 const title=dict?'字段对照':'功能清单';
 download(workbook(dict?dictExport:head,dict?visible:visible.map(r=>[...r.slice(0,10),new URL(href(r[10]),location.href).href]),title),'区域配置活动-'+title+'.xlsx')
};
function openList(){
 if(location.hash==='#changes')history.replaceState(null,'',location.pathname+location.search);
 dict=false;
 draw()
}
openList();
window.addEventListener('hashchange',openList);
