// Offline XLSX writer. All user-supplied text is stored as inline strings.
function workbook(headers,rows,title){
 const enc=new TextEncoder(),xml=s=>String(s??'').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const ns='http://schemas.openxmlformats.org/',ss=ns+'spreadsheetml/2006/main',rel=ns+'officeDocument/2006/relationships';
 const rels=items=>'<Relationships xmlns="'+ns+'package/2006/relationships">'+items.map(([type,path],i)=>`<Relationship Id="rId${i+1}" Type="${rel}/${type}" Target="${path}"/>`).join('')+'</Relationships>';
 const matrix=[headers,...rows],widths=headers.map((h,i)=>Math.max(15,Math.min(62,4+Math.max(...matrix.slice(0,150).map(row=>String(row[i]??'').replace(/[^\x00-\x7F]/g,'xx').length)))));
 const files={
 '[Content_Types].xml':`<Types xmlns="${ns}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>${[['workbook','sheet.main'],['styles','styles'],['worksheets/sheet1','worksheet']].map(([p,t])=>`<Override PartName="/xl/${p}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.${t}+xml"/>`).join('')}</Types>`,
 '_rels/.rels':rels([['officeDocument','xl/workbook.xml']]),
 'xl/workbook.xml':`<workbook xmlns="${ss}" xmlns:r="${rel}"><sheets><sheet name="${xml(title).slice(0,28)}" sheetId="1" r:id="rId1"/></sheets></workbook>`,
 'xl/_rels/workbook.xml.rels':rels([['worksheet','worksheets/sheet1.xml'],['styles','styles.xml']]),
 'xl/styles.xml':`<styleSheet xmlns="${ss}"><fonts count="2"><font><sz val="10"/><name val="Microsoft YaHei"/></font><font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Microsoft YaHei"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF174A89"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2">${[0,1].map(n=>`<xf numFmtId="0" fontId="${n}" fillId="${2*n}" borderId="0" xfId="0" applyAlignment="1" applyFill="1" applyFont="1"><alignment vertical="center" wrapText="1"/></xf>`).join('')}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`,
 'xl/worksheets/sheet1.xml':`<worksheet xmlns="${ss}"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${widths.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${matrix.map((row,i)=>`<row r="${i+1}" ht="${i===0?28:row.some(v=>String(v).length>26)?70:25}" customHeight="1">${row.map((v,c)=>`<c r="${String.fromCharCode(65+c)}${i+1}" s="${i?0:1}" `+(typeof v==='number'?`t="n"><v>${v}</v>`:`t="inlineStr"><is><t>${xml(v)}</t></is>`)+'</c>').join('')}</row>`).join('')}</sheetData><autoFilter ref="A1:${String.fromCharCode(64+headers.length)}${matrix.length}"/></worksheet>`
 };
 const le=(x,n=4)=>Array.from({length:n},(_,i)=>(x>>>(i*8))&255),short=x=>le(x,2);
 let parts=[],directory=[],offset=0;
 for(const [path,source] of Object.entries(files)){
  const bytes=enc.encode(source),name=enc.encode(path);
  let crc=-1;for(const byte of bytes){crc^=byte;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
  const meta=[...short(20),0,0,0,0,0,0,33,0,...le(~crc),...le(bytes.length),...le(bytes.length),...short(name.length),0,0];
  const local=new Uint8Array([...le(0x04034b50),...meta,...name]);
  parts.push(local,bytes);
  directory.push(...le(0x02014b50),...short(20),...meta,...Array(10).fill(0),...le(offset),...name);
  offset+=local.length+bytes.length;
 }
 const size=short(parts.length/2);
 return new Blob([...parts,new Uint8Array(directory),new Uint8Array([...le(0x06054b50),0,0,0,0,...size,...size,...le(directory.length),...le(offset),0,0])],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})
}

// Preview the first worksheet locally. Never evaluate formulas or load linked content.
async function previewWorkbook(buf){
 const view=new DataView(buf),u16=p=>view.getUint16(p,true),u32=p=>view.getUint32(p,true);
 let tail=buf.byteLength-22;
 while(tail>0&&u32(tail)!==0x06054b50)tail--;
 if(!tail||u16(tail+10)>1600)throw Error();
 const decoder=new TextDecoder(),files=new Map();
 let pos=u32(tail+16);
 for(let i=0;i<u16(tail+10);i++){
  if(u32(pos)!==0x02014b50)throw Error();
  const len=u16(pos+28),name=decoder.decode(buf.slice(pos+46,pos+46+len));
  files.set(name,{type:u16(pos+10),size:u32(pos+20),offset:u32(pos+42)});
  pos+=46+len+u16(pos+30)+u16(pos+32)
 }
 async function xml(name){
  const {type,size,offset}=files.get(name);
  const start=offset+30+u16(offset+26)+u16(offset+28),blob=new Blob([buf.slice(start,start+size)]);
  let stream=blob.stream();if(type===8)stream=stream.pipeThrough(new DecompressionStream('deflate-raw'));else if(type!==0)throw Error();
  const reader=stream.getReader();let length=0,chunks=[];
  while(true){const {value,done}=await reader.read();if(done)break;length+=value.byteLength;if(length>4000000){reader.cancel();throw Error()}chunks.push(value)}
  const src=await new Blob(chunks).text();if(/<!DOCTYPE|<!ENTITY/i.test(src))throw Error();
  const doc=new DOMParser().parseFromString(src,'application/xml');if(doc.querySelector('parsererror'))throw Error();return doc
 }
 const strings=files.has('xl/sharedStrings.xml')?Array.from((await xml('xl/sharedStrings.xml')).getElementsByTagNameNS('*','si'),s=>s.textContent):[];
 const sheet=await xml('xl/worksheets/sheet1.xml');
 let width=0,rows=[];
 for(const row of sheet.getElementsByTagNameNS('*','row')){
  const vals=[];
  for(const cell of row.getElementsByTagNameNS('*','c')){
   const ref=cell.getAttribute('r')||'';if(!/^[A-L]\d+$/.test(ref))continue;
   const i=ref.charCodeAt(0)-65,type=cell.getAttribute('t'),v=cell.getElementsByTagNameNS('*','v')[0]?.textContent||'';
   vals[i]=String(type==='s'?strings[Number(v)]||'':type==='inlineStr'?cell.textContent:v).slice(0,240);
   width=Math.max(width,i+1)
  }
  if(vals.some(Boolean))rows.push(vals);
  if(rows.length===11)break
 }
 if(!rows.length)throw Error();
 return rows.map(r=>Array.from({length:width},(_,i)=>r[i]||''))
}
