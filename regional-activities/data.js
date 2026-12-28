'use strict';
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const uniq=a=>[...new Set(a)];
const pad=v=>String(v).padStart(2,'0');
const dateOf=n=>new Date(Date.UTC(2026,11,n)).toISOString().slice(0,10);
const snapshot='2026-12-24';
const shops=[
 ['华南区','广东','广州','天河','广佛一组'],['华南区','广东','广州','白云','广佛一组'],['华南区','广东','佛山','南海','广佛二组'],['华南区','广东','佛山','顺德','广佛二组'],
 ['华东区','江苏','南京','江宁','苏南一组'],['华东区','江苏','南京','建邺','苏南一组'],['华东区','江苏','苏州','姑苏','苏南二组'],['华东区','江苏','苏州','吴中','苏南二组'],
 ['华中区','湖北','武汉','武昌','鄂东一组'],['华中区','湖北','武汉','汉阳','鄂东一组'],['华中区','湖北','宜昌','西陵','鄂西一组'],['华中区','湖北','宜昌','夷陵','鄂西一组']
].map(([region,province,city,area,zone],i)=>({region,province,city,area,zone,id:i,name:city+area+'专营店',code:'D'+(8101+i)}));
const types=['试乘试驾','用户运营','新车上市','车展活动','异业合作'];
const cars=['N7','NX8','轩逸','天籁','逍客','奇骏'];
const titles=['N7 冬日智驾体验营','暖冬车主回馈季','NX8 新车品鉴会','轩逸城市巡展','天籁周末试驾会','奇骏山野体验日','逍客生活节','全系年终焕新季','N7 城市试驾周','冬季车主关怀日','家庭出行体验营','新能源双车巡展','金秋车主见面会','奇骏户外探索营','N7 新车交付礼'];
const events=titles.map((name,i)=>{
 const base=[0,4,8,0,8,4,0,4,0,8,0,4,8,0,0][i], start=[16,14,12,11,9,8,5,3,1,-1,-4,-9,-11,-12,-16][i];
 const ids=(i%4===3?[0,1]:i%3===0?[0,1,2,3]:[0,2,3]).map(x=>x+base);
 return {id:6208-i,name,start:dateOf(start),end:dateOf(start+[15,12,8,7,9][i%5]),ids,owner:ids[i%ids.length],type:types[[0,1,2,3,0,0,4,1,0,1,4,3,1,0,2][i]],created:dateOf(start-5),seed:i+1}
});
const leadFields={
 shopCode:'留资专营店编码',shop:'留资专营店',first:'首次来源渠道名称',channel:'渠道名称',
 code:'线索编码',kept:'是否保客线索',kind:'线索类型',time:'留资时间',
 step:'当前线索状态',updated:'当前线索状态更新时间',customer:'客户名称（非脱敏）',
 phone:'手机号码（脱敏）',car:'意向车系',visit:'到店时间',test:'有效试驾时间',
 lock:'锁单时间',order:'订单时间',deal:'成交时间'
};
const detailFields={seq:'序号',...leadFields};
const regFields={seq:'序号',aid:'活动ID',name:'活动名称',period:'活动生效时间',...leadFields};
const dealerFields={
 name:'活动名称',shop:'活动留资门店',maskedCustomer:'客户名称',phone:'手机号码（脱敏）',
 car:'意向车系',time:'留资时间',step:'当前线索状态',code:'线索编码',kind:'线索类型',
 rid:'活动记录 ID',state:'状态',channel:'渠道名称',updated:'当前线索状态更新时间',
 visit:'到店时间',test:'有效试驾时间',lock:'锁单时间',order:'订单时间',deal:'成交时间',
 first:'首次来源渠道名称',shopCode:'留资专营店编码',kept:'是否保客线索',period:'活动生效时间',front:'前端展示'
};
// Derive fictional given names without changing the seeded activity metrics.
function mockGivenName(n){
 const first='思文佳宇欣子若景明安梓晓晨家一雨博浩乐云语天诗志清心嘉舒泽星静雅俊林锦梦睿逸书';
 const last='然宁婷轩辰妍宇航涵华杰彤欣远凯瑜悦阳岚琪洋成明乐辉慧昕萱铭琳文瑞凡泽安熙瑶珊涛怡';
 return first[n%first.length]+last[Math.floor(n/first.length)%last.length]
}
const metricNames=['留资量','线索量','有效线索量','到店量','有效试驾量','订单量','锁单量','成交量'];
function count(list){return [list.length,...['validLead','effective','visit','test','order','lock','deal'].map(k=>list.filter(x=>x[k]).length)]}
const status=a=>a.start>snapshot?'未开始':a.end<snapshot?'已结束':'进行中';
const period=a=>a.start+' 至 '+a.end;
const channels=['活动二维码','官网活动页','微信社群','专营店分享','视频号'];
function generate(a,s){
 if(!a.seed)return [];
 let seed=a.seed*24671+s*121;
 function rand(max){seed=seed*16807%2147483647;return Math.floor(seed/2147483647*max)}
 const start=Math.round((Date.parse(a.start)-Date.parse(dateOf(0)))/86400000);
 const days=Math.min(24-start,Math.round((Date.parse(a.end)-Date.parse(a.start))/86400000))+1;
 if(days<1)return [];
 return Array.from({length:45+rand(69)},(_,j)=>{
  const n=a.seed*10000+s*200+j,k=rand(100),day=start+rand(days);
  const stamp=(offset)=>day+offset<=24?dateOf(day+offset)+' '+pad(9+rand(11))+':'+pad(rand(60)):'';
  const time=stamp(0),visit=k<49?stamp(1):'',test=k<35?stamp(2):'',order=k<24?stamp(3):'',lock=k<19?stamp(4):'',deal=k<12?stamp(5):'';
  const step=deal?'已成交':lock?'已锁单':order?'已下单':test?'已试驾':visit?'已到店':k<76?'跟进中':k<90?'无效线索':'待分配';
  const kind=['首触','意向','保客'][rand(3)],channel=channels[rand(5)];
  const surname='李陈林周赵孙张刘黄杨郑吴'[rand(12)];
  return {aid:a.id,s,day,validLead:k<90,effective:k<76,code:'XS'+(800000+n),kind,channel,step,updated:deal||lock||order||test||visit||time,customer:surname+mockGivenName(n),maskedCustomer:surname+'**',phone:['138','136','189','185'][rand(4)]+'****'+String((n*337)%10000).padStart(4,'0'),car:cars.find(c=>a.name.includes(c))||cars[rand(6)],time,shop:shops[s].name,visit,test,lock,order,deal,first:kind==='首触'?channel:channels[rand(5)],shopCode:shops[s].code,kept:kind==='保客'?'是':'否',rid:3200000+n,name:a.name,state:'报名成功',period:period(a),front:a.name};
 })
}
const brand=dealer=>`<div class="brand"><svg width="39" height="39" viewBox="0 0 42 42" fill="none" aria-hidden="true"><path d="M5 16a17 17 0 0 1 32 0M5 26a17 17 0 0 0 32 0" stroke="currentColor" stroke-width="2"/><text x="21" y="24" text-anchor="middle" fill="currentColor" font-family="Arial" font-weight="700" font-size="9.7" letter-spacing="0.4">NISSAN</text></svg><div>东风日产<small>${dealer?'专营店后台':'官网运营后台'}</small></div></div>`;
function toast(msg){$('#toast').textContent=msg;$('#toast').classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>$('#toast').classList.remove('show'),2800)}
function download(blob,name){
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
