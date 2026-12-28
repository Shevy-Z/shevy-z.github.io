'use strict';
const pages={board:'数据看板',list:'活动列表',reg:'报名信息',detail:'活动详情',locks:'门店全渠道锁单'};
const storage='dn-regional-v1-';
function read(key,def){try{return JSON.parse(localStorage.getItem(storage+key))??def}catch{return def}}
function save(key,val){try{localStorage.setItem(storage+key,JSON.stringify(val));return true}catch{toast('浏览器存储空间不足，请清理后重试');return false}}
let campaigns=read('events',events), leads=[],dealer=false,page='board',q={},parentQ={},active,mode='summary',pn=1,per=10,current,prevPage=1;
const own=0,I=icon,num=n=>n.toLocaleString('en-US');
const regen=()=>leads=campaigns.flatMap(a=>a.ids.flatMap(s=>generate(a,s))).sort((a,b)=>b.time.localeCompare(a.time));
regen();
const btn=(act,label,ico='',cls='',value='',extra='')=>`<button type="button" class="${cls}" data-do="${act}" data-value="${esc(value)}" ${extra}>${ico?I(ico,16):''}${label}</button>`;
const link=(act,label,v)=>btn(act,label,'','link',v);
function modal(title,body,foot='',cls=''){
 const dlg=$('#modal');dlg.className=cls;
 dlg.innerHTML=`<header><h2>${esc(title)}</h2>${btn('close','','X','plain','','aria-label="关闭"')}</header><section>${body}</section>${foot?'<footer>'+foot+'</footer>':''}`;
 if(!dlg.open)dlg.showModal()
}
const close=()=>$('#modal').close();
const input=(key,label,ph)=>`<label>${label}<input name="${key}" value="${esc(q[key])}" placeholder="${ph}" autocomplete="off"></label>`;
function options(values,v,all){return (all?`<option value="">${all}</option>`:'')+values.map(x=>`<option ${x===v?'selected':''}>${esc(x)}</option>`).join('')}
const select=(k,label,arr,any='全部')=>`<label>${label}<select name="${k}">${options(arr,q[k],any)}</select></label>`;
function range(k,label){return `<div class="range"><span>${label}</span><div><input aria-label="${label}开始" type="date" name="${k}1" value="${q[k+1]||''}"><span>至</span><input aria-label="${label}结束" type="date" name="${k}2" value="${q[k+2]||''}"></div></div>`}
const inside=(date,k,f=q)=>date&&(!f[k+1]||date.slice(0,10)>=f[k+1])&&(!f[k+2]||date.slice(0,10)<=f[k+2]);
const geo=(s,f)=> (!f.region||s.region===f.region)&&(!f.city||s.city===f.city);
const allowed=(s,f)=>geo(s,f)&&(!f.stores?.length||f.stores.includes(s.id));
const isMatch=(a,f)=> (!f.title||a.name.includes(f.title))&&(!f.type||f.type===a.type)&&(!f.a1||a.end>=f.a1)&&(!f.a2||a.start<=f.a2);
const locked=(r,f=q)=> !(f.l1||f.l2)||inside(r.lock,'l',f);
function shopPool(){return shops.filter(s=>page!=='detail'||(active.ids.includes(s.id)&&allowed(s,parentQ)))}
function matchesStore(s,term){
 const target=(s.name+' '+s.code).toLowerCase();
 return (term||'').trim().toLowerCase().split(/\s+/).every(part=>target.includes(part))
}
function storeSearch(){
 const options=shops.map(s=>`<label data-id="${s.id}"><input type="checkbox" name="stores" value="${s.id}" ${q.stores?.includes(s.id)?'checked':''}>${s.name}<small>${s.code}</small></label>`).join('');
 return `<div class="stores searchStores"><label for="storeTerm">专营店</label>
 <div class="storeBox"><input type="search" id="storeTerm" name="storeTerm" value="${esc(q.storeTerm)}" autocomplete="off" aria-expanded="false" aria-controls="storeChoices" placeholder="全部专营店">
 <button type="button" class="plain" id="storeToggle" aria-label="展开或收起专营店列表">${I('ChevronDown',15)}</button></div>
 <div class="checks" id="storeChoices" hidden>
 <button type="button" id="allStores">全部<span></span></button>
 <div class="storeList">${options}<p id="noStores" hidden>未找到匹配的专营店</p></div>
 <div class="storeHint"><small id="storeCount" aria-live="polite"></small><button type="button" class="link" id="storeDone">完成</button></div>
 </div></div>`
}
function updateStoreList(){
 const input=$('#storeTerm'),term=input.value.trim(),chosen=[];
 let matches=0;
 for(const label of document.querySelectorAll('#storeChoices label')){
  const shop=shops[label.dataset.id];
  label.hidden=!matchesStore(shop,term);
  if(!label.hidden)matches++;
  if(label.querySelector('input').checked)chosen.push(shop.name)
 }
 input.placeholder=chosen.length>1?'已选 '+chosen.length+' 家专营店':chosen[0]||'全部专营店';
 input.title=chosen.join('、')||'支持搜索专营店名称或编码';
 $('#allStores').setAttribute('aria-pressed',!chosen.length&&!term);
 $('#allStores span').innerHTML=!chosen.length&&!term?I('Check',16):'';
 $('#noStores').hidden=matches!==0;
 $('#storeCount').textContent=(term?'匹配 '+matches+' 家':'共 '+shops.length+' 家')+(chosen.length?' · 已选 '+chosen.length+' 家':' · 可多选')
}
function openStoreList(open){
 const box=$('#storeChoices'),input=$('#storeTerm');
 box.hidden=!open;input.setAttribute('aria-expanded',open);
 if(open){
  updateStoreList();$('.storeList').scrollTop=0;
  if(!input.value)input.placeholder='输入专营店名称或编码'
 }else updateStoreList()
}
function bindStoreSearch(){
 const wrap=$('.searchStores'),input=$('#storeTerm'),box=$('#storeChoices');
 if(!wrap)return;
 updateStoreList();
 input.onfocus=input.onclick=()=>openStoreList(true);
 input.oninput=()=>openStoreList(true);
 box.addEventListener('mousedown',e=>{if(e.target.closest('label')&&!e.target.matches('input'))e.preventDefault()});
 $('#storeToggle').onclick=()=>{if(box.hidden){input.focus();openStoreList(true)}else openStoreList(false)};
 $('#allStores').onclick=()=>{
  input.value='';
  box.querySelectorAll('input').forEach(c=>c.checked=false);
  openStoreList(false)
 };
 $('#storeDone').onclick=()=>openStoreList(false);
 box.onchange=()=>{input.value='';updateStoreList()};
 wrap.onkeydown=e=>{
  if(e.isComposing)return;
  if(e.key==='Escape'){e.preventDefault();input.focus();openStoreList(false)}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault();if(box.hidden)openStoreList(true);
   const items=[input,$('#allStores'),...box.querySelectorAll('label:not([hidden]) input')];
   const next=items.indexOf(e.target)+(e.key==='ArrowDown'?1:-1);
   items[(next+items.length)%items.length].focus()
  }
 };
 wrap.onfocusout=e=>{if(e.relatedTarget&&!wrap.contains(e.relatedTarget))openStoreList(false)}
}
function shopInput(){
 return `<div class="stores"><span>专营店</span><details id="shops"><summary><span id="shopLabel"></span>${I('ChevronDown',15)}</summary><div class="checks"><div class="between"><b>可多选</b>${link('clearShops','清空')}</div>${shopPool().map(s=>`<label data-id="${s.id}"><input type="checkbox" name="stores" value="${s.id}" ${q.stores?.includes(s.id)?'checked':''}>${s.name}<small>${s.code}</small></label>`).join('')}</div></details></div>`
}
function syncShops(change=''){
 if(!$('#shops'))return;
 const form=$('#filter'),region=form.elements.region?.value,city=form.elements.city;
 if(change==='region'&&city)city.innerHTML=options(uniq(shopPool().filter(s=>!region||region===s.region).map(s=>s.city)),null,'全部城市');
 let selected=[];
 document.querySelectorAll('#shops label').forEach(label=>{
  const s=shops[label.dataset.id],check=label.querySelector('input');label.hidden=!geo(s,{region,city:city?.value});if(label.hidden)check.checked=false;
  if(check.checked)selected.push(s.name)
 });
 $('#shopLabel').textContent=selected.length>1?'已选 '+selected.length+' 家':selected[0]||'全部专营店';
 $('#shopLabel').title=selected.join('、')
}
function filters(){
 let fields='';
 const area=()=>select('region','区域范围',uniq(shopPool().map(s=>s.region)),'全部区域')+select('city','省份城市',uniq(shopPool().filter(s=>!q.region||s.region===q.region).map(s=>s.city)),'全部城市')+shopInput();
 const title=input('title','活动名称','请输入活动名称'),type=select('type','活动类型',types),dates=range('a','活动时间'),lockTime=range('l','锁单时间');
 if(page==='board')fields=title+type+dates+lockTime;
 if(page==='locks')fields=area()+lockTime;
 if(page==='list')fields=title+dates+(dealer?'':type);
 if(page==='reg'||(page==='detail'&&mode==='leads')){
  fields=(page==='reg'?title+dates:'')+(dealer?input('code','线索编码','请输入完整或部分线索编码'):page==='reg'?storeSearch():shopInput())+input('phone','用户手机','请输入手机尾号')+input('customer','客户名称',dealer?'请输入客户姓氏':'请输入客户名称')+select('kind','线索类型',['首触','保客','意向'])+select('car','意向车系',cars)+range('r','留资时间')+lockTime;
  if(page==='reg'&&!dealer)fields+=input('aid','活动ID','请输入活动ID')
 }
 if(page==='detail'&&mode==='summary')fields=shopInput()+lockTime;
 return `<form id="filter" class="panel filters ${page}">${fields}<div class="actions">${btn('reset','重置','RotateCcw')}<button class="primary">${I('Search',16)}查询</button></div></form>`
}
function shell(content){
 const nav=dealer?['list','reg']:['list','reg','board'],section=nav.includes(page)?page:'board';
 const parent=dealer?'外拓工具':'营销管理';
 $('#app').innerHTML=`<aside>${brand(dealer)}<nav><div class="navheading">${I('Megaphone',18)}${parent}</div><div class="group">${I('Layers',18)}区域配置活动${I('ChevronDown',15)}</div>${nav.map(k=>btn('nav',pages[k],{board:'ChartColumnBig',reg:'ClipboardList',list:'CalendarDays'}[k],k===section?'active':'',k)).join('')}</nav><div class="asideBottom">${I('ShieldCheck',17)} 模拟数据 · 评审环境</div></aside>
 <div id="scrim" data-do="menu"></div><div class="work"><header class="bar"><div>${btn('menu','','PanelLeft','plain','','aria-label="切换菜单"')}<span class="crumb">${parent} <i>/</i> 区域配置活动 <i>/</i> <b>${pages[page]}</b></span></div>
 <div><a href="features.html" class="doc">${I('BookOpen',16)}功能清单</a><div class="roles">${btn('role','区域专员','UserRound',dealer?'':'chosen','region')}${btn('role','专营店','Store',dealer?'chosen':'','dealer')}</div></div></header>
 <main>${content}</main></div>`;
 syncShops();bindStoreSearch()
}
const pill=s=>`<span class="badge ${s==='进行中'?'green':s==='未开始'?'blue':''}">${s}</span>`;
function heading(title,extra='',back=false){
 return `<div class="heading"><div>${back?btn('back','','ArrowLeft','plain','','aria-label="返回数据看板"'):''}<h1>${esc(title)}</h1>${dealer?'<span class="shopName">'+I('Store',16)+shops[own].name+'</span>':''}</div>${extra||'<small>'+I('Clock3',15)+'数据更新于 2026-12-25 06:00 · 每日更新</small>'}</div>`
}
function table(headers,rows,sticky=false,foot='',klass=''){
 return `<div class="scroll"><table class="${sticky?'sticky ':''}${klass}"><thead><tr>${headers.map(h=>'<th>'+esc(h)+'</th>').join('')}</tr></thead><tbody>${rows.map(r=>'<tr>'+r.map(v=>'<td>'+(v===0?'0':v||'—')+'</td>').join('')+'</tr>').join('')}</tbody>${foot?'<tfoot><tr>'+foot.map(x=>'<td>'+x+'</td>').join('')+'</tr></tfoot>':''}</table>${rows.length?'':'<div class="empty">'+I('FolderClosed',32)+'暂无匹配记录，请调整查询条件</div>'}</div>`
}
function results(title,headers,rows,format,opts={}){
 current={title,headers,rows};
 const n=rows.length,last=Math.max(1,Math.ceil(n/per));pn=Math.min(pn,last);
 const actions=opts.actions??(btn('history','导出历史','History')+btn('export','导出','Download','primary','',n?'':'disabled'));
 return `<section class="panel results"><div class="toolbar"><div><h2>${title}</h2><span class="count">${n} 条</span></div><div>${actions}</div></div>${opts.note?'<p class="note">'+opts.note+'</p>':''}
 ${table(opts.labels||headers,rows.slice((pn-1)*per,pn*per).map(format),!!opts.sticky,opts.foot,opts.klass||'')}
 <div class="pagination"><small>共 ${num(n)} 条</small>${btn('pn','','ChevronLeft','',pn-1,'aria-label="上一页" '+(pn===1?'disabled':''))}
 ${uniq([1,pn-1,pn,pn+1,last]).filter(x=>x>=1&&x<=last).map((x,i,a)=>(x-a[i-1]>1?'…':'')+btn('pn',x,'',pn===x?'chosen':'',x)).join('')}
 ${btn('pn','','ChevronRight','',pn+1,'aria-label="下一页" '+(pn>=last?'disabled':''))}<select aria-label="每页条数" id="per">${[10,20,50].map(n=>`<option value="${n}" ${per===n?'selected':''}>${n} 条/页</option>`).join('')}</select></div></section>`
}
function allLocks(){
 const lockedLeads=leads.filter(r=>r.lock&&allowed(shops[r.s],q)&&inside(r.lock,'l'));
 const other=shops.filter(s=>allowed(s,q)).flatMap(s=>Array.from({length:42},(_,j)=>({s:s.id,lock:dateOf(-17+j)})).filter(r=>inside(r.lock,'l')).flatMap((r,j)=>Array.from({length:1+((Number(r.lock.slice(-2))+s.id*7)%5)},()=>r)));
 return [lockedLeads,other]
}
function cards(list){
 const [attributed,other]=allLocks(),totals=count(list);
 return '<div class="cards">'+['留资量','有效线索量','活动锁单量','门店全渠道锁单量'].map((label,i)=>{
  const c=['#2166eb','#0ba98b','#7956e8','#ed8b29'][i];
  const value=[totals[0],totals[2],totals[6],attributed.length+other.length][i];
  const note=i===0?'覆盖 '+uniq(list.map(r=>r.s)).length+' 家专营店':i===1?'有效率 '+(totals[1]?(100*totals[2]/totals[1]).toFixed(1)+'%':'—'):i===2?'锁单率 '+(totals[2]?(100*totals[6]/totals[2]).toFixed(1)+'%':'—'):'按门店查看 '+I('ArrowRight',14);
  return `<div class="panel metric" style="--accent:${c}" ${i===3?'data-do="locks" tabindex="0" role="button"':''}><div class="metricLabel"><span>${I(['UsersRound','UserRoundCheck','LockKeyhole','Store'][i],18)}</span>${label}</div><strong>${num(value)}</strong><small>${note}</small></div>`
 }).join('')+'</div>'
}
const mCells=arr=>arr.map((v,i)=>i===6?'<b class="accent">'+num(v)+'</b>':num(v));
function board(){
 const acts=campaigns.filter(a=>isMatch(a,q)&&a.ids.some(s=>allowed(shops[s],q)));
 const info=acts.map(a=>{
  const ids=a.ids.filter(s=>allowed(shops[s],q)),list=leads.filter(r=>r.aid===a.id&&ids.includes(r.s)&&locked(r));
  return {a,ids,list}
 }).filter(x=>x.list.length||!(q.l1||q.l2));
 const list=info.flatMap(x=>x.list);
 const rows=info.map(({a,ids,list})=>[a.id,a.name,a.type,shops[ids[0]].region,uniq(ids.map(x=>shops[x].city)).join('、'),period(a),status(a),...count(list),'2026-12-25 06:00']);
 const h=['活动 ID','活动名称','活动类型','大区','城市','活动时间','活动状态',...metricNames,'数据更新时间'];
 const format=([id,name,t,reg,city,d,st,...values])=>[`<strong>${esc(name)}</strong><small>${d.replaceAll('2026-','')} · ${t}</small>`,reg+'<small>'+city+'</small>',pill(st),...mCells(values.slice(0,8)),link('detail','查看明细',id)];
 return heading('数据看板')+filters()+cards(list)+results('活动数据',h,rows,format,{labels:['活动名称 / 时间','大区 / 城市','活动状态',...metricNames,'操作'],sticky:true,klass:'boardTable',foot:rows.length?['合计','','',...mCells(count(list)),'']:null,actions:btn('rules','统计口径','Info','plain')+btn('history','导出历史','History')+btn('export','导出','Download','primary','',rows.length?'':'disabled')})
}

function locks(){
 const [attr,other]=allLocks(),rows=shops.filter(s=>allowed(s,q)).map(s=>{
  const a=attr.filter(r=>r.s===s.id).length,b=other.filter(r=>r.s===s.id).length;
  return [s.region,s.city,s.name,s.code,a,b,a+b]
 });
 return heading('门店全渠道锁单','',true)+filters()+results('锁单统计',['大区','城市','专营店名称','专营店编码','区域活动锁单量','其他渠道锁单量','全渠道锁单量'],rows,r=>[...r.slice(0,-1),'<b class="accent">'+r.at(-1)+'</b>'],{foot:['合计','','','',attr.length,other.length,attr.length+other.length],note:'按锁单发生时间和门店统计，包含所有区域活动及其他渠道。活动名称、类型、活动时间不限制这张表。'})
}
function detail(){
 const ids=active.ids.filter(s=>allowed(shops[s],parentQ)&&allowed(shops[s],q));
 const list=leads.filter(r=>r.aid===active.id&&ids.includes(r.s)&&locked(r)&&matchLead(r));
 const values=count(list);
 const intro=heading(active.name,pill(status(active)),true)+`<div class="meta">活动 ID　${active.id}　 /　${active.type}　 /　${period(active)}　 /　${ids.length} 家专营店</div><div class="panel strip">${metricNames.map((m,i)=>'<div>'+m+'<strong>'+values[i]+'</strong></div>').join('')}</div>
 <div class="tabs">${btn('mode','门店汇总','','summary'===mode?'on':'','summary')}${btn('mode','留资明细','','leads'===mode?'on':'','leads')}</div>`+filters();
 if(mode==='leads')return intro+leadTable(list);
 const rows=ids.map(i=>{
 const s=shops[i];return [s.name,s.code,s.region,s.zone,s.city,...count(list.filter(r=>r.s===i)),active.name,active.type,period(active),status(active),'2026-12-25 06:00',i]
 });
 const h=['专营店名称','专营店编码','大区','小区','城市',...metricNames,'活动名称','活动类型','活动时间','活动状态','数据更新时间'];
 return intro+results('门店数据',h,rows.map(r=>r.slice(0,-1)),r=>[r[0]+'<small>'+r[1]+'</small>',r[2]+' · '+r[4]+'<small>'+r[3]+'</small>',...mCells(r.slice(5,13)),link('drill','留资明细',shops.find(s=>s.code===r[1]).id)],{labels:['专营店 / 编码','区域',...metricNames,'操作'],sticky:true,klass:'boardTable',foot:['合计','',...mCells(values),'']})
}
function matchLead(r){
 return (!q.code||r.code.toUpperCase().includes(q.code.toUpperCase()))&&(!q.kind||r.kind===q.kind)&&(!q.car||r.car===q.car)&&(!q.customer||(dealer?r.maskedCustomer:r.customer).includes(q.customer))&&(!q.phone||r.phone.includes(q.phone))&&inside(r.time,'r')
}
function registration(){
 const list=leads.filter(r=>(!q.aid||String(r.aid)===q.aid)&&(dealer?r.s===own:allowed(shops[r.s],q)&&matchesStore(shops[r.s],q.storeTerm))&&isMatch(campaigns.find(a=>a.id===r.aid),q)&&matchLead(r)&&locked(r));
 return heading('报名信息')+filters()+leadTable(list,true)
}
function leadTable(list,reg=false){
 const map=dealer?dealerFields:reg?regFields:detailFields;
 const keys=Object.keys(map),headers=Object.values(map),codeIndex=keys.indexOf('code');
 const rows=list.map((lead,index)=>keys.map(k=>k==='seq'?index+1:lead[k]));
 return results(reg?'报名记录':'留资明细',headers,rows,row=>[
  ...row.map((value,i)=>i===codeIndex?link('view',esc(value),value):esc(value)),
  link('view','查看',row[codeIndex])
 ],{sticky:true,labels:[...headers,'操作'],note:(dealer?'仅显示本店留资。':'')+'共 '+headers.length+' 个字段，横向滚动或点击「查看」阅读完整记录。'})
}
function record(code){
 const {headers,rows}=current,codeIndex=headers.indexOf('线索编码');
 const row=rows.find(r=>r[codeIndex]===code);if(!row)return;
 modal('留资记录 · '+code,'<dl>'+headers.map((label,i)=>`<div><dt>${label}</dt><dd>${esc(row[i])||'—'}</dd></div>`).join('')+'</dl>','','wide')
}
function list(){
 const acts=campaigns.filter(a=>(!dealer||a.ids.includes(own))&&isMatch(a,q));
 const labels=['活动名称 / ID','活动时间','活动状态',dealer?'本店角色':'主担专营店','活动链接','二维码下载','传播资料','创建时间 / 创建者','操作'];
 return heading('活动列表',dealer?btn('template','下载传播资料模板','FileDown'):btn('create','新增活动','Plus','primary'))+filters()+results('区域活动',labels,acts.map(a=>[a.id]),([id])=>{
  const a=campaigns.find(x=>x.id===id),doc=mediaFile(a),owner=a.owner===own;
  const regionActions='<div class="mediaActions">'+link('edit','编辑',id)+btn('fileDownload','传播资料下载','','link',id,doc?'':'disabled title="主担专营店暂未上传传播资料"')+'</div>';
  return ['<strong>'+esc(a.name)+'</strong><small>'+id+'</small>',a.start+'<small>至 '+a.end+'</small>',pill(status(a)),dealer?(owner?'<span class="badge blue">主担店</span>':'参与店'):shops[a.owner].name,link('copy','复制链接',id),btn('qr','二维码','QrCode','link',id),doc?link('file',doc.sample?'查看示例资料':'查看资料',id):'<span class="muted">未上传</span>',a.created+'<small>区域专员</small>',dealer?(owner?link('upload',doc?'重新上传传播资料':'传播资料上传',id):'<span class="muted">仅主担店</span>'):regionActions]
 },{sticky:true,actions:'<span class="pending">传播资料上传 · 待评估</span>',note:dealer?'仅展示本店参与的活动。主担店可按活动上传 Excel 传播资料，文件仅保存在当前浏览器，请使用模拟资料。':'点击「查看资料」预览主担专营店提交的文件，或在操作列下载传播资料。'})
}
function exportData(){
 const {title,headers,rows}=current;if(!rows.length)return;
 const name=(active&&page==='detail'?active.name+'-':'')+title+'-'+new Date().toISOString().slice(0,10)+'.xlsx';
 const blob=workbook(headers,rows,title);
 download(blob,name);
 const key='history'+dealer;
 const filters=Object.entries({...q,...(page==='detail'?{activeName:active.name}:{})}).filter(([,v])=>v?.length).map(([k,v])=>k==='stores'?v.map(i=>shops[i].name).join('、'):(({aid:'活动ID ',l1:'锁单起 ',l2:'锁单止 ',a1:'活动起 ',a2:'活动止 ',r1:'留资起 ',r2:'留资止 '})[k]||'')+v).join(' / ')||'全部';
 const entry={title,name,headers,filters,time:new Date().toLocaleString('zh-CN'),count:rows.length,rows:rows.length<400?rows:null};
 let history=[entry,...read(key,[])].slice(0,10);
 if(!save(key,history.map((x,i)=>i>2?{...x,rows:null}:x)))save(key,history.map(x=>({...x,rows:null})));
 toast('已导出当前查询的 '+rows.length+' 条数据')
}
function historyList(){
 const log=read('history'+dealer,[]);
 modal('导出历史','<p>当前角色最近 10 次导出。较大的文件请重新查询导出。</p>'+table(['文件名','查询范围','条数','导出时间','状态'],log.map((e,i)=>[esc(e.name),esc(e.filters),e.count,e.time,e.rows?link('again','再次下载',i):'已导出'])),'','wide')
}
const templateHeaders=['活动 ID','活动名称','主担专营店编码','媒体平台','发布账号','传播标题','资料链接','发布时间'];
function mediaFile(a){
 const file=read('media'+a.id,null);
 if(file||a.seed!==2)return file;
 return {sample:true,name:a.name+'-传播资料示例.xlsx',owner:a.owner,time:'2026-12-18 10:00'}
}
function sampleWorkbook(a){
 return workbook(templateHeaders,[[a.id,a.name,shops[a.owner].code,'视频号','示例账号',a.name+' · 示例','https://example.com/campaign/'+a.id,'2026-12-18 10:00']],'传播资料')
}
function template(a){
 a=a||campaigns.find(x=>x.owner===own);
 download(workbook(templateHeaders,[[a.id,a.name,shops[a.owner].code,'示例平台','示例账号','示例内容（请替换）','https://example.com/demo','2026-12-18 10:00']],'传播资料'),'传播资料模板.xlsx')
}
function upload(a){
 if(!dealer||a.owner!==own)return;
 modal('传播资料上传',`<p><b>${esc(a.name)}</b> · ${shops[own].name}</p><p>请使用模板填写传播资料。仅支持 .xlsx，最大 2 MB。文件保存在当前浏览器，请勿使用真实资料。</p>${link('template','下载传播资料模板',a.id)}<label class="upload">${I('FileUp',28)}选择 Excel 文件<input id="file" type="file" accept=".xlsx"></label><p id="error" role="alert">${mediaFile(a)?'确认后将替换已上传的传播资料。':''}</p>`,btn('close','取消')+btn('submit','确认上传','Upload','primary',a.id))
}
async function submit(a){
 if(!dealer||a.owner!==own)return;
 const f=$('#file').files[0],err=$('#error');
 if(!f||!f.name.toLowerCase().endsWith('.xlsx')||f.size>2097152)return err.textContent='请选择不超过 2 MB 的 .xlsx 文件。';
 const data=new Uint8Array(await f.arrayBuffer());
 const raw=new TextDecoder('latin1').decode(data);
 if(data[0]!==80||data[1]!==75||!raw.includes('xl/workbook.xml')||!raw.includes('xl/worksheets/')||raw.includes('vbaProject.bin'))return err.textContent='文件格式异常，请使用 Excel 模板重新保存。';
 const reader=new FileReader();
 reader.onload=()=>{
  if(!save('media'+a.id,{name:f.name,body:reader.result,time:new Date().toLocaleString('zh-CN'),owner:a.owner}))return;
  close();render();toast('上传成功，可切换到区域专员查看')
 };
 reader.readAsDataURL(f)
}
async function showFile(a){
 const file=mediaFile(a);if(!file)return;
 modal('传播资料',`<p><b>${esc(a.name)}</b></p><p>${shops[file.owner].name} · ${file.time}</p><p class="fileName">${I('FileSpreadsheet')} ${esc(file.name)}</p><div id="preview">正在读取表格…</div>`,btn('close','关闭')+btn('fileDownload','传播资料下载','Download','primary',a.id),'wide')
 const preview=$('#preview');
 try{
  const buffer=file.sample?await sampleWorkbook(a).arrayBuffer():Uint8Array.from(atob(file.body.split(',')[1]),c=>c.charCodeAt(0)).buffer;
  const [headers,...rows]=await previewWorkbook(buffer);
  preview.innerHTML='<p>首张表预览 · 最多显示前 10 行数据，完整内容请下载查看。</p>'+table(headers,rows.map(r=>r.map(esc)))
 }catch{preview.textContent='此文件无法在线预览，请下载 Excel 查看。'}
}
function editor(a){
 modal(a?'编辑活动':'新增活动',`<form id="editForm"><label>活动名称<input name="name" value="${esc(a?.name)}" required maxlength="35"></label><label>活动类型<select name="type">${options(types,a?.type)}</select></label><div class="dates"><label>开始日期<input name="start" required type="date" value="${a?.start||snapshot}"></label><label>结束日期<input name="end" required type="date" value="${a?.end||dateOf(31)}"></label></div><label>主担专营店<select name="owner">${shops.map(s=>`<option value="${s.id}" ${s.id===a?.owner?'selected':''}>${s.name}</option>`).join('')}</select></label><p>可留资专营店（含主担店，限同一大区）</p><div class="checks editShops">${shops.map(s=>`<label><input name="ids" type="checkbox" value="${s.id}" ${a?.ids.includes(s.id)?'checked':''}>${s.name}</label>`).join('')}</div><p id="error"></p></form>`,btn('close','取消')+btn('save','保存','','primary',a?.id))
}
function saveEvent(a){
 const form=$('#editForm');if(!form.reportValidity())return;
 const data=new FormData(form),owner=Number(data.get('owner')),ids=uniq([owner,...data.getAll('ids').map(Number)]);
 const changes={...Object.fromEntries(data),name:data.get('name').trim(),owner,ids};
 let err='';
 if(!changes.name||changes.start>changes.end)err='请填写活动名称，并检查活动起止日期。';
 else if(ids.some(i=>shops[i].region!==shops[owner].region))err='请在主担店所在大区内选择专营店。';
 else if(a?.seed&&(a.start!==changes.start||a.end!==changes.end||a.ids.some(i=>!ids.includes(i))))err='已有留资记录的演示活动需保留原活动时间和原有门店。';
 else if(a&&a.owner!==owner&&read('media'+a.id,null))err='该活动已提交传播资料，请保留原主担店。';
 if(err)return $('#error').textContent=err;
 const next=a?campaigns.map(x=>x.id===a.id?{...x,...changes}:x):[{...changes,id:campaigns[0].id+1,created:snapshot},...campaigns];
 if(save('events',next)){campaigns=next;regen();close();q={};pn=1;render();toast('活动已保存')}
}


function url(a){return new URL('./index.html#campaign/'+a.id+'/'+(dealer?own:a.owner),location.href).href}
function qr(a){
 const code=new QRCode(-1,1);code.addData(url(a));code.make();
 const canvas=document.createElement('canvas'),n=code.getModuleCount();
 canvas.width=canvas.height=(n+8)*8;
 const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='black';
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(code.isDark(y,x))ctx.fillRect((x+4)*8,(y+4)*8,8,8);
 modal('活动二维码',`<div class="center"><b>${esc(a.name)}</b><p>${shops[dealer?own:a.owner].name} · 演示链接</p><img width="230" src="${canvas.toDataURL()}" alt="活动二维码"></div>`,btn('copy','复制链接','Copy','',a.id)+btn('png','下载二维码','Download','primary',a.id))
}
function render(){
 const fn={board,list,detail,reg:registration,locks}[page];shell(fn());document.title=pages[page]+' · 区域配置活动'
}
function goto(p,role=dealer){
 dealer=role;page=p;q={};pn=1;mode='summary';active=null;
 history.replaceState(null,'','#'+(dealer?'dealer':'region')+'/'+p);
 render();window.scrollTo(0,0)
}
function route(){
 const [role,p,s]=location.hash.slice(1).split('/');
 if(role==='campaign'){
  const a=campaigns.find(x=>x.id===Number(p)&&x.ids.includes(Number(s)));
  $('#app').innerHTML='<section class="panel landing">'+brand(true)+(a?'<h1>'+esc(a.name)+'</h1><p>'+period(a)+'</p><p>'+shops[s].name+'</p><small>活动页预览 · 不采集个人信息</small>':'<p>本浏览器暂无该演示活动</p>')+'</section>';return
 }
 if(role==='region'&&['detail','locks','leads'].includes(p)){goto('board',false);action(p==='leads'?'detail':p,campaigns.find(a=>a.seed).id);if(p==='leads')action('mode','leads');return}
 goto(role==='dealer'?(p==='reg'?'reg':'list'):['reg','list'].includes(p)?p:'board',role==='dealer')
}
function scope(f){return Object.fromEntries(Object.entries(f).filter(([k])=>['region','city','stores','l1','l2'].includes(k)))}
function action(k,v){
 const a=campaigns.find(x=>x.id===Number(v));
 switch(k){
 case 'menu':return document.body.classList.toggle('collapsed');
 case 'role':document.body.classList.remove('collapsed');return goto(v==='dealer'?'list':'board',v==='dealer');
 case 'nav':document.body.classList.remove('collapsed');return goto(v);
 case 'close':return close();
 case 'reset':q={};pn=1;if(page==='detail')parentQ={};break;
 case 'clearShops':document.querySelectorAll('#shops input').forEach(x=>x.checked=false);return syncShops();
 case 'pn':pn=Number(v);break;
 case 'detail':case 'locks':
 parentQ=q;prevPage=pn;q=k==='locks'?scope(q):{l1:q.l1,l2:q.l2,stores:q.stores?.filter(i=>a.ids.includes(i))};pn=1;page=k;mode='summary';active=a;window.scrollTo(0,0);break;
 case 'back':page='board';q=parentQ;pn=prevPage;active=null;break;
 case 'mode':mode=v;pn=1;q=scope(q);break;
 case 'drill':mode='leads';q={...scope(q),stores:[Number(v)]};pn=1;break;
 case 'view':return record(v);
 case 'export':return exportData();
 case 'history':return historyList();
 case 'again':{const e=read('history'+dealer,[])[v];if(e?.rows)download(workbook(e.headers,e.rows,e.title),e.name);return}
 case 'template':return template(a);
 case 'upload':return upload(a);
 case 'submit':return submit(a);
 case 'file':return showFile(a);
 case 'fileDownload':{
  const f=mediaFile(a);
  if(!f)return toast('该活动暂未上传传播资料');
  if(f.sample)return download(sampleWorkbook(a),f.name);
  const el=document.createElement('a');el.href=f.body;el.download=f.name;el.click();return
 }
 case 'create':return editor();
 case 'edit':return editor(a);
 case 'save':return saveEvent(a);
 case 'copy':return navigator.clipboard?.writeText(url(a)).then(()=>toast('已复制活动演示链接')).catch(()=>prompt('复制活动链接',url(a)))??prompt('复制活动链接',url(a));
 case 'qr':return qr(a);
 case 'png':{const el=document.createElement('a');el.href=$('#modal img').src;el.download=a.name+'.png';el.click();return}
 case 'rules':return modal('统计口径',`<h3>活动数据</h3><p>活动时间按日期区间相交筛选。可在活动明细中按专营店筛选。指定锁单时间后，仅保留在该区间内锁单的记录及所属活动，起止日均包含在内。</p><p>活动锁单量取当前筛选结果中已锁单的记录数。有效率 = 有效线索量 ÷ 线索量，锁单率 = 活动锁单量 ÷ 有效线索量。</p><h3>门店全渠道锁单量</h3><p>看板显示所选锁单时间内全部门店的锁单量。点击「按门店查看」可按区域、城市和专营店筛选。包括所有区域活动及其他渠道，不能与活动锁单量相加。未选锁单时间时汇总全部演示日期。</p><h3>数据范围</h3><p>截至 2026-12-24 的模拟数据。导出覆盖当前查询的全部分页。</p>`)
 }
 render()
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-do]');if(el)action(el.dataset.do,el.dataset.value);
 if($('#storeChoices')&&!$('#storeChoices').hidden&&!e.target.closest('.searchStores'))openStoreList(false);
 if($('#shops')&&!e.target.closest('#shops'))$('#shops').open=false;
 if(e.target===$('#modal')&&!e.target.closest('section,header,footer'))close()
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('.metric'))action('locks')});
document.addEventListener('change',e=>{
 if(e.target.id==='per'){per=Number(e.target.value);pn=1;render()}
 else if(e.target.closest('#filter'))syncShops(e.target.name)
});
document.addEventListener('submit',e=>{
 e.preventDefault();if(e.target.id!=='filter')return;
 const f=new FormData(e.target),next=Object.fromEntries([...f].map(([k,v])=>[k,v.trim()]));
 next.stores=next.storeTerm?[]:f.getAll('stores').map(Number);
 for(const k of ['a','r','l'])if(next[k+1]&&next[k+2]&&next[k+1]>next[k+2])return toast('开始日期不能晚于结束日期');
 q=next;pn=1;render()
});
window.addEventListener('hashchange',route);
window.addEventListener('storage',e=>{if(e.key?.startsWith(storage+'media')&&page==='list')render()});
route();
