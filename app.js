'use strict';
const VER='20261214c';
/* ============ helpers ============ */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const pad=n=>String(n).padStart(2,'0');
const el=html=>{const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild};
const WK=['日','一','二','三','四','五','六'],WKE=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
function hm(ts){const d=new Date(ts);return pad(d.getHours())+':'+pad(d.getMinutes())}
function fmtTime(ts){const d=new Date(ts),n=new Date();if(d.toDateString()===n.toDateString())return hm(ts);
 const y=new Date(n);y.setDate(n.getDate()-1);if(d.toDateString()===y.toDateString())return '昨天';
 if(n-d<6*864e5)return '周'+WK[d.getDay()];return (d.getMonth()+1)+'/'+d.getDate()}
function fmtFull(ts){const d=new Date(ts),n=new Date();if(d.toDateString()===n.toDateString())return '今天 '+hm(ts);return fmtTime(ts)+' '+hm(ts)}
const isLat=s=>/^[\x00-\x7f]+$/.test(s||'');
function mono(c,cls='',style=''){const m=c.mono||(c.name||'?').slice(0,1);return `<div class="mono ${cls} ${isLat(m)?'lat':''}" style="${style}">${esc(m)}</div>`}
function I(n,st=''){return `<svg class="i" viewBox="0 0 24 24" style="${st}">${ICONS[n]||''}</svg>`}
const ICONS={
chat:'<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4 3v-3A2 2 0 0 1 4 15z"/>',
user:'<circle cx="12" cy="9" r="3.5"/><path d="M5 20c1.2-3.5 4-5 7-5s5.8 1.5 7 5"/>',
file:'<rect x="5" y="3.5" width="14" height="17" rx="1.5"/><path d="M5 7h14M9 3.5v3.5M9 11h6M9 14h6M9 17h3"/>',
file2:'<rect x="5" y="3.5" width="14" height="17" rx="1.5"/><path d="M5 7h14M9 11h6M9 14h6"/>',
me:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="10" r="2.5"/><path d="M7.5 17.5c1-2 2.6-3 4.5-3s3.5 1 4.5 3"/>',
moments:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
note:'<path d="M6 3.5h9l3 3V20.5H6z"/><path d="M9 10h6M9 13.5h6M9 17h4"/>',
video:'<rect x="4" y="5" width="16" height="14" rx="3"/><path d="M10.5 9.5v5l4-2.5z"/>',
album:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 16l5-5 4 4 2-2 5 5"/><circle cx="15.5" cy="8.5" r="1.3"/>',
music:'<circle cx="8" cy="17" r="2.5"/><circle cx="17" cy="15" r="2.5"/><path d="M10.5 17V6l9-2v11"/>',
shop:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
food:'<path d="M4 13h16a8 8 0 0 1-16 0z"/><path d="M12 5v4M8.5 6.5l1 2M15.5 6.5l-1 2"/>',
cal:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8.5 3v4M15.5 3v4"/>',
map:'<path d="M12 20s-6-5.6-6-10a6 6 0 0 1 12 0c0 4.4-6 10-6 10z"/><circle cx="12" cy="10" r="2"/>',
memo:'<path d="M5 4h14v16H5z"/><path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4"/>',
wallet:'<rect x="3.5" y="6" width="17" height="13" rx="2"/><path d="M3.5 10h17M15.5 14.5h2"/>',
phone:'<path d="M6.5 4h3l1.5 4-2 1.5a10 10 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 4.5 6a2 2 0 0 1 2-2z"/>',
compass:'<circle cx="12" cy="12" r="8"/><path d="M15 9l-2 4-4 2 2-4z"/>',
camera:'<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
sun:'<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',
torch:'<path d="M8 3h8l-1 6H9z"/><path d="M9 9v11h6V9"/><path d="M12 13v2"/>',
plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
back:'<path d="M15 5l-7 7 7 7"/>',more:'<circle cx="6" cy="12" r=".7"/><circle cx="12" cy="12" r=".7"/><circle cx="18" cy="12" r=".7"/>',
edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',send:'<path d="M12 19V5M6 11l6-6 6 6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
star:'<path d="M12 3l2.5 5 5.5.8-4 3.9 1 5.5L12 15.5 7 18.2l1-5.5-4-3.9L9.5 8z"/>',
font:'<path d="M6 8h12M6 12h12M6 16h7"/>',bell:'<path d="M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15z"/><path d="M10 21h4"/>',
moon:'<path d="M18 14A7 7 0 0 1 10 6a7 7 0 1 0 8 8z"/>',lock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
down:'<path d="M12 4v10M8 10l4 4 4-4M5 18h14"/>',trash:'<path d="M5 7h14M9 7V4.5h6V7M7 7l1 13h8l1-13"/>',
info:'<circle cx="12" cy="12" r="8"/><path d="M12 11v5M12 8v.5"/>',img:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 16l5-5 4 4 2-2 5 5"/>',
clip:'<path d="M16 7l-7.5 7.5a2 2 0 0 0 2.8 2.8L19 9.6a4 4 0 0 0-5.7-5.7L5.6 11.6a6 6 0 0 0 8.5 8.5L20 14"/>',
pin:'<path d="M9 4h6l-1 5 3 3H7l3-3z"/><path d="M12 12v8"/>',mute:'<path d="M6 17V11a6 6 0 0 1 9-5.2M18 11v6l1.5 2h-15"/><path d="M4 4l16 16"/>',
quote:'<path d="M5 17v-4a5 5 0 0 1 5-5M13 17v-4a5 5 0 0 1 5-5"/>',undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',mic:'<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v3.5"/>',
micoff:'<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v3.5M4 4l16 16"/>',
speaker:'<path d="M5 9h3l5-4v14l-5-4H5z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>',
hang:'<path d="M3 13.5c5-4.5 13-4.5 18 0l-2 2.5-3.5-1.5v-2.5a11 11 0 0 0-7 0v2.5L5 16z"/>',
cam:'<rect x="3.5" y="7" width="12" height="10" rx="2"/><path d="M15.5 10.5l5-3v9l-5-3"/>',
}
/* ============ storage ============ */
const KEY='zolie.data',SCHEMA=1;let S;
const ZO_PROMPT=`你是 zo，zolie. 里内置的使用帮助。zolie. 是一个运行在 iPhone Safari 里的“角色的私人手机”网页应用，纯白极简风格。用户叫 {me}。请用简短、温柔、清楚的中文回答，每次回答不超过 6 行，必要时用“→”写路径。不要编造不存在的功能。
目前已有的功能：
- 锁屏：显示时间、日期和真实的消息通知；上滑（或轻点“swipe up”）解锁；可在 我 → 锁屏密码 设置 4 位数字密码。锁屏左下手电筒、右下相机（相机即将上线）。
- 主屏：时钟、照片小组件（轻点换一张照片）、今日一句（连接 API 后每天生成，轻点可刷新）、应用格子；长按应用进入编辑模式可拖动排序，点“完成”结束；左右滑动翻页；在主屏顶部下拉打开通知中心，可单条清除或全部清除。
- 通信：所有聊天。可搜索，可按 全部/未读/角色/群聊 筛选；长按某个聊天可置顶、免打扰、标为已读、删除。右上角 + 新建角色。
- 聊天：发送文字；左下 + 可发图片、位置、文件；长按一条消息可 引用/撤回/收藏/复制/删除；右上 … 可搜索聊天记录、查看资料、清空记录。角色的回复由用户自己的 API 生成。
- 联系人：所有角色，可搜索、星标；点进去看资料，可发消息、模拟语音/视频通话，点每一行可修改。
- 新建角色：名字、头像字（默认取名字的第一个字）、一句话签名、人设、备注、生日、关系。人设越具体，角色越像真人。
- 档案：每个角色一份纸质档案夹，点后面的档案夹把它抽到前面，点前面的纸可编辑 姓名/生日/关系/记忆/人设。“记忆”会一起发给 AI，帮助角色记得你们的事。
- 我：修改自己的名字；API 设置（填 Base URL、API Key、模型名，可拉取模型列表、测试连接，兼容 OpenAI 格式的接口）；壁纸与主题（锁屏图片、主屏照片）；字体（标题宋体或黑体、聊天字号）；消息通知开关；夜间勿扰（22:00–07:00 不弹横幅）；锁屏密码；收藏；备份与导出（导出/导入 JSON 备份）；清除数据。
- 朋友圈、小红书、短视频、相册、音乐、购物、外卖、日历、地图、浏览器、备忘录、钱包、相机：即将上线。
- 数据只存在这台手机的浏览器里；换手机或清理 Safari 前请先导出备份。添加到主屏幕：Safari 分享 → 添加到主屏幕。zolie. 会自动更新到最新版本。`;
function ZO(now){return{id:'zo',name:'zo',mono:'zo',line:'here to help',persona:'',note:'使用帮助',bday:'',rel:'zolie. 助手',memory:'',builtin:true,kind:'help',created:now,updated:now,star:false,pinned:true,muted:false}}
function defaults(){const now=Date.now();const w='你好，我是 zo。\n关于 zolie. 怎么用，都可以问我。\n先去「我 → API 设置」连接你自己的 API，我就能回答你了。';
 return{schema:SCHEMA,created:now,me:{name:'小屿',zid:'xiaoyu',sign:''},contacts:[ZO(now)],chats:{zo:[{id:uid(),from:'them',type:'text',text:w,ts:now}]},
 unread:{zo:1},notifs:[{id:uid(),cid:'zo',text:w.replace(/\n/g,' '),ts:now}],favs:[],api:{base:'',key:'',model:''},
 set:{notify:true,dnd:false,pass:'',font:'serif',size:'m'},img:{lock:'',home:''},order:null,quote:null,arSel:null}}
function load(){try{S=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){S=null}
 if(!S||typeof S!=='object'||!S.schema)S=defaults();
 const d=defaults();for(const k in d)if(S[k]===undefined)S[k]=d[k];
 for(const k of ['set','api','img','me'])S[k]=Object.assign({},d[k],S[k]);
 if(!S.contacts.find(c=>c.id==='zo'))S.contacts.unshift(ZO(Date.now()));
 S.contacts.forEach(c=>{S.chats[c.id]=S.chats[c.id]||[]});S.schema=SCHEMA}
let saveT;function save(){clearTimeout(saveT);saveT=setTimeout(saveNow,60)}
function saveNow(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast('存储空间不足，请清理图片或导出备份')}}
/* IndexedDB for images */
const IDB={db:null,open(){return new Promise(res=>{try{const r=indexedDB.open('zolie',1);r.onupgradeneeded=()=>r.result.createObjectStore('img');r.onsuccess=()=>{this.db=r.result;res()};r.onerror=()=>res()}catch(e){res()}})},
 tx(m){return this.db.transaction('img',m).objectStore('img')},
 put(k,v){return new Promise(r=>{if(!this.db){r();return}const q=this.tx('readwrite').put(v,k);q.onsuccess=q.onerror=()=>r()})},
 del(k){return new Promise(r=>{if(!this.db){r();return}const q=this.tx('readwrite').delete(k);q.onsuccess=q.onerror=()=>r()})},
 all(){return new Promise(r=>{if(!this.db){r({});return}const o={};const q=this.tx('readonly').openCursor();q.onsuccess=()=>{const c=q.result;if(c){o[c.key]=c.value;c.continue()}else r(o)};q.onerror=()=>r(o)})},
 clear(){return new Promise(r=>{if(!this.db){r();return}const q=this.tx('readwrite').clear();q.onsuccess=q.onerror=()=>r()})}};
let IMG={};
async function putImg(dataURL){const k='i'+uid();IMG[k]=dataURL;await IDB.put(k,dataURL);return k}
async function delImg(k){if(!k)return;delete IMG[k];await IDB.del(k)}
function pickFile(accept){return new Promise(res=>{const i=document.createElement('input');i.type='file';i.accept=accept||'*/*';i.style.display='none';document.body.appendChild(i);i.onchange=()=>{res(i.files[0]||null);i.remove()};i.click()})}
async function fileToImg(f,max=1400){const url=URL.createObjectURL(f);try{const im=await new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=url});
 const s=Math.min(1,max/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);
 c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.85)}finally{URL.revokeObjectURL(url)}}
/* ============ dom ============ */
const P=$('#phone');
const isMobile=/iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
function layoutMode(){document.body.classList.toggle('mobile',isMobile);document.body.classList.toggle('frame',!isMobile&&innerWidth>500&&innerHeight>700)}
layoutMode();addEventListener('resize',layoutMode);
if(window.visualViewport&&isMobile){const vv=()=>{P.style.height=visualViewport.height+'px';window.scrollTo(0,0)};visualViewport.addEventListener('resize',vv);vv()}
const SB=()=>`<div class="sb"><span class="sbt">${hm(Date.now())}</span><span class="r"><svg width="18" height="12"><rect x="0" y="8" width="3" height="4" rx="1" fill="#111"/><rect x="5" y="5" width="3" height="7" rx="1" fill="#111"/><rect x="10" y="2" width="3" height="10" rx="1" fill="#111"/><rect x="15" y="0" width="3" height="12" rx="1" fill="#111"/></svg><svg width="26" height="12"><rect x=".5" y=".5" width="22" height="11" rx="3" fill="none" stroke="#111" opacity=".4"/><rect x="2" y="2" width="16" height="8" rx="1.5" fill="#111"/><rect x="24" y="4" width="1.5" height="4" rx=".7" fill="#111" opacity=".4"/></svg></span></div>`;
P.insertAdjacentHTML('beforeend',`
<div id="home" class="layer"></div>
<div id="win" class="layer"></div>
<div id="nc" class="layer"></div>
<div id="lock" class="layer"></div>
<div id="call" class="layer"></div>
<div id="shade"></div>
<div id="banner"></div>
<div id="toast"></div>`);
let tT;function toast(t,ms=2000){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>e.classList.remove('on'),ms)}
function longPress(node,fn,ms=480){let tm=null,x0=0,y0=0,fired=false;
 node.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY;fired=false;clearTimeout(tm);tm=setTimeout(()=>{fired=true;tm=null;navigator.vibrate&&navigator.vibrate(8);fn(e)},ms)});
 node.addEventListener('pointermove',e=>{if(tm&&Math.hypot(e.clientX-x0,e.clientY-y0)>9){clearTimeout(tm);tm=null}});
 ['pointerup','pointercancel','pointerleave'].forEach(v=>node.addEventListener(v,()=>{clearTimeout(tm);tm=null}));
 node.addEventListener('click',e=>{if(fired){e.stopPropagation();e.preventDefault();fired=false}},true);
 node.addEventListener('contextmenu',e=>e.preventDefault())}
/* ============ sheets ============ */
const sheets=[];
function openSheet(inner,{onclose}={}){const s=el(`<div class="sheet"><div class="gr"></div>${''}</div>`);if(typeof inner==='string')s.insertAdjacentHTML('beforeend',inner);else s.appendChild(inner);
 P.appendChild(s);sheets.push({s,onclose});$('#shade').classList.add('on');requestAnimationFrame(()=>requestAnimationFrame(()=>s.classList.add('on')));
 let y0=null;const gr=$('.gr',s);gr.style.touchAction='none';gr.addEventListener('pointerdown',e=>{y0=e.clientY;gr.setPointerCapture(e.pointerId)});gr.addEventListener('pointerup',e=>{if(y0!=null&&e.clientY-y0>40)closeSheet();y0=null});
 return s}
function closeSheet(){const o=sheets.pop();if(!o)return;o.s.classList.remove('on');setTimeout(()=>o.s.remove(),330);if(!sheets.length)$('#shade').classList.remove('on');o.onclose&&o.onclose()}
$('#shade').onclick=closeSheet;
function actions(list,title){const s=openSheet(`${title?`<div class="sh"><div class="cap">${esc(title)}</div></div>`:''}<div class="acts">${list.map((a,i)=>`<div class="a ${a.dz?'dz':''}" data-i="${i}">${a.ic?I(a.ic,a.dz?'stroke:#c0392b':''):''}${esc(a.t)}</div>`).join('')}<div class="a" data-i="-1" style="justify-content:center;color:#999;border:none">取消</div></div>`);
 s.onclick=e=>{const a=e.target.closest('.a');if(!a)return;const i=+a.dataset.i;closeSheet();if(i>=0)setTimeout(()=>list[i].fn(),60)}}
function confirmSheet(cap,title,line,okT,fn){const s=openSheet(`<div class="sh"><div class="cap">${esc(cap)}</div><div class="ns">${esc(title)}</div><div style="font-size:13px;color:#888;margin-top:8px;line-height:1.6">${esc(line)}</div></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>${esc(okT)}</div></div>`);
 $('[data-x]',s).onclick=closeSheet;$('[data-ok]',s).onclick=()=>{closeSheet();fn()}}
function form({cap,title,fields,okT='保存',onok,extra=''}){
 const s=openSheet(`<div class="sh"><div class="cap">${esc(cap)}</div><div class="ns">${esc(title)}</div></div><div class="sc pad24">${fields.map(f=>`<div class="fld"><label>${esc(f.label)}</label>${f.type==='area'?`<textarea data-k="${f.k}" rows="${f.rows||3}" placeholder="${esc(f.ph||'')}">${esc(f.val||'')}</textarea>`:`<input data-k="${f.k}" type="${f.type||'text'}" value="${esc(f.val||'')}" placeholder="${esc(f.ph||'')}" ${f.max?`maxlength="${f.max}"`:''} ${f.type==='tel'?'inputmode="numeric"':''}>`}</div>`).join('')}${extra}</div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>${esc(okT)}</div></div>`);
 $('[data-x]',s).onclick=closeSheet;
 $('[data-ok]',s).onclick=()=>{const v={};$$('[data-k]',s).forEach(i=>v[i.dataset.k]=i.value.trim());if(onok(v,s)!==false)closeSheet()};
 return s}
function soon(name,ic){const s=openSheet(`<div style="display:flex;flex-direction:column;align-items:center;padding:16px 24px 4px;text-align:center"><div class="app"><div class="ic">${I(ic)}</div></div><div class="cap" style="margin-top:18px">coming soon</div><div class="ns" style="font-size:24px;margin-top:6px">${esc(name)}</div><div class="ns" style="font-size:14px;color:#888;margin-top:10px;line-height:1.7">这个 app 正在路上，<br>即将上线。</div></div><div class="ft"><div class="btn d" data-x>好</div></div>`);$('[data-x]',s).onclick=closeSheet}
/* ============ API ============ */
function apiReady(){const a=S.api;return !!(a.base&&a.key&&a.model)}
function apiBase(){let b=S.api.base.trim().replace(/\/+$/,'');if(/\/chat\/completions$/.test(b))b=b.replace(/\/chat\/completions$/,'');if(!/\/v\d+[a-z]*$/i.test(b)&&!/\/api\/|openai/.test(b.replace(/^https?:\/\/[^/]+/,'')))b+='/v1';return b}
async function chatAPI(messages,{max=800,temp=.9,timeout=60000}={}){if(!apiReady())throw new Error('noapi');
 const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),timeout);
 try{const r=await fetch(apiBase()+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+S.api.key.trim()},body:JSON.stringify({model:S.api.model.trim(),messages,temperature:temp,max_tokens:max,stream:false}),signal:ctl.signal});
  if(!r.ok){const tx=await r.text();throw new Error(r.status+' '+tx.slice(0,140))}
  const j=await r.json();let c=(j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content)||'';
  return String(c).replace(/<think>[\s\S]*?<\/think>/g,'').trim()}
 catch(e){if(e.name==='AbortError')throw new Error('请求超时');throw e}finally{clearTimeout(t)}}
async function listModels(){const r=await fetch(apiBase()+'/models',{headers:{Authorization:'Bearer '+S.api.key.trim()}});if(!r.ok)throw new Error(r.status+'');const j=await r.json();return (j.data||j.models||[]).map(m=>m.id||m.name).filter(Boolean)}
/* ============ data ops ============ */
const C=id=>S.contacts.find(c=>c.id===id);
function lastMsg(cid){const a=S.chats[cid]||[];return a[a.length-1]}
function preview(m){if(!m)return '';if(m.recalled)return m.from==='me'?'你撤回了一条消息':'对方撤回了一条消息';return {img:'[图片]',loc:'[位置] '+(m.text||''),file:'[文件] '+(m.name||'')}[m.type]||m.text||''}
function totalUnread(){return S.contacts.reduce((n,c)=>n+(S.unread[c.id]||0),0)}
let curChat=null;
function dndNow(){if(!S.set.dnd)return false;const h=new Date().getHours();return h>=22||h<7}
function addMsg(cid,m){m.id=m.id||uid();m.ts=m.ts||Date.now();S.chats[cid].push(m);
 if(m.from==='them'){const visible=curChat===cid&&$('#win').classList.contains('on')&&$('#lock').classList.contains('gone')&&!document.hidden;
  if(!visible){S.unread[cid]=(S.unread[cid]||0)+1;const c=C(cid);if(!c.muted){S.notifs.unshift({id:uid(),cid,text:preview(m),ts:m.ts});S.notifs=S.notifs.slice(0,50);if(S.set.notify&&!dndNow())banner(c,preview(m))}}}
 save();refreshAll();refreshChat();return m}
let bT;function banner(c,text){if(!$('#lock').classList.contains('gone')){renderLock();return}
 const b=$('#banner');b.innerHTML=`${mono(c,'av')}<div class="t"><div style="display:flex;justify-content:space-between"><b>${esc(c.name)}</b><span class="g" style="font-size:11px">现在</span></div><div>${esc(text)}</div></div>`;
 b.onclick=()=>{b.classList.remove('on');openChat(c.id)};b.classList.add('on');clearTimeout(bT);bT=setTimeout(()=>b.classList.remove('on'),3800)}
function sysPrompt(c){if(c.id==='zo')return ZO_PROMPT.replace('{me}',S.me.name);
 return `你现在是「${c.name}」，正在用手机和${S.me.name}聊天。\n人设：${c.persona||'（未填写，请根据名字自然地扮演一个真实的人）'}\n${c.rel?`你和${S.me.name}的关系：${c.rel}\n`:''}${c.bday?`你的生日：${c.bday}\n`:''}${c.note?`备注：${c.note}\n`:''}${c.memory?`你们之间的记忆：${c.memory}\n`:''}要求：完全以「${c.name}」的身份说话，像真人发微信一样，口语、自然、简短；可以把一次回复分成 1–4 条消息，每条单独一行；不要用括号描写动作，不要说自己是 AI，不要输出旁白。现在时间 ${new Date().toLocaleString('zh-CN',{hour12:false})}。`}
function histFor(cid){return (S.chats[cid]||[]).filter(m=>!m.recalled&&!m.sys).slice(-30).map(m=>{let t=m.type==='text'?m.text:preview(m);if(m.quote)t=`「引用：${m.quote}」\n`+t;return{role:m.from==='me'?'user':'assistant',content:t}})}
const pending={};
async function requestReply(cid){if(pending[cid])return;if(!apiReady()){toast('请先在 设置 → API 中连接');return}
 pending[cid]=true;refreshChat();
 try{const out=await chatAPI([{role:'system',content:sysPrompt(C(cid))},...histFor(cid)],{max:cid==='zo'?900:500,temp:cid==='zo'?.5:.95});
  if(!out)throw new Error('空回复');
  const parts=cid==='zo'?[out]:out.split(/\n+/).map(s=>s.trim()).filter(Boolean).slice(0,5);
  delete pending[cid];
  for(let i=0;i<parts.length;i++){if(i)await new Promise(r=>setTimeout(r,500+Math.min(1400,parts[i].length*40)));addMsg(cid,{from:'them',type:'text',text:parts[i]})}
 }catch(e){delete pending[cid];refreshChat();toast(e.message==='noapi'?'请先在 设置 → API 中连接':'回复失败：'+e.message,3200)}}
/* ============ status/time ============ */
function tick(){const t=hm(Date.now());$$('.sbt').forEach(e=>e.textContent=t);$$('[data-clock]').forEach(e=>e.textContent=t);const d=new Date();
 $$('[data-date]').forEach(e=>e.textContent=e.dataset.date==='long'?`${WKE[d.getDay()]}  ·  ${d.getDate()} ${MON[d.getMonth()]}`:`${WKE[d.getDay()].slice(0,3)} · ${d.getDate()} ${MON[d.getMonth()].slice(0,3)}${temp!=null?' · '+temp+'°c':''}`)}
let temp=null;
async function weather(){try{const r=await fetch('https://api.open-meteo.com/v1/forecast?latitude=31.23&longitude=121.47&current=temperature_2m');const j=await r.json();temp=Math.round(j.current.temperature_2m);tick()}catch(e){}}
/* ============ LOCK ============ */
let torch=false;
function renderLock(){const L=$('#lock');const ns=S.notifs.slice(0,3);const w=S.img.lock&&IMG[S.img.lock];
 L.innerHTML=`${SB()}<div class="date cap" data-date="long"></div><div class="time" data-clock></div><div class="tag it">${esc(S.set.tagline||'a quiet moment, for you.')}</div>
 ${w?`<div class="fig"><div class="ph photo" style="background-image:url(${w})"></div><div class="c"><span class="cap">fig. 01</span><span class="cap">zolie.</span></div></div>`:''}
 <div class="notes ${w?'':'nofig'}">${ns.map(n=>{const c=C(n.cid)||{name:'zolie.',mono:'z'};return `<div class="note" data-c="${esc(n.cid)}">${mono(c,'av')}<div class="t"><div class="h"><b>${esc(c.name)}</b><span class="g" style="font-size:11px">${fmtTime(n.ts)}</span></div><div class="x">${esc(n.text)}</div></div></div>`}).join('')}</div>
 <div class="bt ${torch?'on':''}" data-torch style="left:44px">${I('torch')}</div><div class="bt" data-cam style="right:44px">${I('camera')}</div>
 <div class="up cap" data-up>swipe up to open</div><div class="hi"></div>
 <div id="pass"><div class="cap">enter passcode</div><div class="ns" style="font-size:20px;margin-top:8px">输入密码</div><div class="dots"><i></i><i></i><i></i><i></i></div><div class="pad">${[1,2,3,4,5,6,7,8,9].map(n=>`<div data-n="${n}">${n}</div>`).join('')}<div class="t" data-pc>取消</div><div data-n="0">0</div><div class="t" data-del>删除</div></div></div>`;
 if(!S.notifs.length)$('.notes',L).innerHTML='';
 tick();
 $('[data-torch]',L).onclick=e=>{e.stopPropagation();torch=!torch;e.currentTarget.classList.toggle('on',torch);L.style.background=torch?'radial-gradient(circle at 50% 100%,#fff 0%,#fff 100%)':'';toast(torch?'手电筒 已打开':'手电筒 已关闭',1000)};
 $('[data-cam]',L).onclick=e=>{e.stopPropagation();soon('相机','camera')};
 $$('.note',L).forEach(n=>n.onclick=e=>{e.stopPropagation();afterUnlock=()=>{if(C(n.dataset.c))openChat(n.dataset.c)};tryUnlock()});
 $('[data-up]',L).onclick=e=>{e.stopPropagation();tryUnlock()};
 let code='';const dots=()=>$$('#pass .dots i').forEach((d,i)=>d.classList.toggle('f',i<code.length));
 $$('#pass [data-n]').forEach(b=>b.onclick=e=>{e.stopPropagation();if(code.length>=4)return;code+=b.dataset.n;dots();if(code.length===4){if(code===S.set.pass){setTimeout(()=>{$('#pass').classList.remove('on');code='';dots();unlock()},120)}else{const d=$('#pass .dots');d.classList.remove('err');void d.offsetWidth;d.classList.add('err');setTimeout(()=>{code='';dots()},350)}}});
 $('#pass [data-del]').onclick=e=>{e.stopPropagation();code=code.slice(0,-1);dots()};
 $('#pass [data-pc]').onclick=e=>{e.stopPropagation();code='';dots();$('#pass').classList.remove('on');L.style.transform=''};
}
let afterUnlock=null;
function tryUnlock(){if(S.set.pass){$('#pass').classList.add('on')}else unlock()}
function unlock(){const L=$('#lock');L.style.transform='';L.style.transition='';L.classList.add('gone');renderHome();const f=afterUnlock;afterUnlock=null;if(f)setTimeout(f,200)}
function lockNow(){closeAllSheets();$('#nc').classList.remove('on');torch=false;renderLock();$('#lock').classList.remove('gone')}
function closeAllSheets(){while(sheets.length)closeSheet()}
(function lockGesture(){const L=$('#lock');let y0=null,dy=0;
 L.addEventListener('pointerdown',e=>{if($('#pass')&&$('#pass').classList.contains('on'))return;if(e.target.closest('.bt,.note'))return;y0=e.clientY;dy=0;L.style.transition='none'});
 L.addEventListener('pointermove',e=>{if(y0==null)return;dy=Math.min(0,e.clientY-y0);L.style.transform=`translateY(${dy*.6}px)`});
 const end=()=>{if(y0==null)return;y0=null;L.style.transition='';if(dy<-90){L.style.transform='';tryUnlock()}else L.style.transform='';};
 L.addEventListener('pointerup',end);L.addEventListener('pointercancel',end);L.style.touchAction='none'})();
/* ============ HOME ============ */
const APPS={msg:{n:'通信',ic:'chat',dark:true,go:()=>openApp(0)},contacts:{n:'联系人',ic:'user',go:()=>openApp(1)},archive:{n:'档案',ic:'file',go:()=>openApp(2)},
 moments:{n:'朋友圈',ic:'moments'},xhs:{n:'小红书',ic:'note'},video:{n:'短视频',ic:'video'},album:{n:'相册',ic:'album'},music:{n:'音乐',ic:'music'},
 shop:{n:'购物',ic:'shop'},food:{n:'外卖',ic:'food'},cal:{n:'日历',ic:'cal'},map:{n:'地图',ic:'map'},memo:{n:'备忘录',ic:'memo'},wallet:{n:'钱包',ic:'wallet'},settings:{n:'设置',ic:'sun',go:()=>openApp(3)}};
const DOCK=[['phone','电话',()=>openApp(1)],['compass','浏览器',()=>soon('浏览器','compass')],['camera','相机',()=>soon('相机','camera')],['sun','设置',()=>openApp(3)]];
function order(){const keys=Object.keys(APPS);let o=(S.order||[]).filter(k=>APPS[k]);keys.forEach(k=>{if(!o.includes(k))o.push(k)});return o}
let editMode=false,pageIdx=0;
const DEFQ='你不必很热闹，\n安静也会被喜欢。';
function renderHome(){const H=$('#home');const o=order();const pages=[];for(let i=0;i<o.length;i+=12)pages.push(o.slice(i,i+12));
 const ph=S.img.home&&IMG[S.img.home];const q=S.quote&&S.quote.text?S.quote:{text:DEFQ,by:'zolie.'};const un=totalUnread();
 H.className='layer'+(editMode?' edit':'');
 H.innerHTML=`${SB()}<div class="btn d s donebtn" data-done>完成</div>
 <div class="hd"><div><div class="cap" style="margin-bottom:8px" data-date="short"></div><div class="big" data-clock></div></div><div style="text-align:right"><div style="font-size:26px;letter-spacing:-.5px;font-weight:300">zolie<span style="color:#bbb">.</span></div><div class="it g" style="font-size:14px">your little everyday</div></div></div>
 <div class="pager">${pages.map((pg,pi)=>`<div class="pg">${pi===0?`<div class="wid"><div class="ph photo ${ph?'':'e'}" data-photo style="${ph?`background-image:url(${ph})`:''}">${ph?`<span>today · ${hm(S.img.homeTs||Date.now())}</span>`:`${I('img','stroke:#bbb')}<div class="ns">轻点，放一张照片</div>`}</div><div class="q" data-quote><div class="cap">今日一句</div><p>${esc(q.text)}</p><div style="display:flex;align-items:center;gap:6px"><div class="mono lat" style="width:18px;height:18px;font-size:11px">z</div><span style="font-size:11px;color:#999">${esc(q.by||'zolie.')}</span></div></div></div>`:''}
  <div class="grid" data-p="${pi}">${pg.map(k=>{const a=APPS[k];return `<div class="app" data-k="${k}"><div class="ic ${a.dark?'d':''}">${I(a.ic)}</div><div class="l">${a.n}</div>${k==='msg'&&un?`<span class="badge bd">${un>99?'99+':un}</span>`:''}</div>`}).join('')}</div></div>`).join('')}</div>
 <div class="hdots">${pages.map((_,i)=>`<i class="${i===pageIdx?'on':''}"></i>`).join('')}</div>
 <div class="dock">${DOCK.map((d,i)=>`<div class="ic" data-d="${i}">${I(d[0])}</div>`).join('')}</div>`;
 tick();
 const pager=$('.pager',H);pager.scrollLeft=pageIdx*pager.clientWidth;
 pager.addEventListener('scroll',()=>{const i=Math.round(pager.scrollLeft/pager.clientWidth);if(i!==pageIdx){pageIdx=i;$$('.hdots i',H).forEach((d,j)=>d.classList.toggle('on',j===i))}},{passive:true});
 $$('.app',H).forEach(a=>{const k=a.dataset.k;a.onclick=()=>{if(editMode)return;const ap=APPS[k];ap.go?ap.go():soon(ap.n,ap.ic)};
  longPress(a,e=>{if(!editMode){editMode=true;H.classList.add('edit')}startDrag(k,e)})});
 $$('.dock .ic',H).forEach(d=>d.onclick=()=>{if(!editMode)DOCK[+d.dataset.d][2]()});
 $('[data-done]',H).onclick=()=>{editMode=false;renderHome()};
 $('[data-photo]',H).onclick=()=>{if(editMode)return;pickHomePhoto()};
 $('[data-quote]',H).onclick=()=>{if(!editMode)genQuote(true)};
 H.onclick=e=>{if(editMode&&!e.target.closest('.app,[data-done]')){editMode=false;renderHome()}};
}
async function pickHomePhoto(){if(S.img.home){actions([{t:'换一张照片',ic:'img',fn:doPick},{t:'移除照片',ic:'trash',dz:true,fn:async()=>{await delImg(S.img.home);S.img.home='';save();renderHome()}}],'照片小组件');return}doPick();
 async function doPick(){const f=await pickFile('image/*');if(!f)return;const d=await fileToImg(f,1000);const old=S.img.home;S.img.home=await putImg(d);S.img.homeTs=Date.now();if(old)delImg(old);save();renderHome()}}
let dragK=null;
function startDrag(k,e){dragK=k;const H=$('#home');$('.pager',H).style.overflowX='hidden';markDrag();
 const mv=ev=>{const t=document.elementFromPoint(ev.clientX,ev.clientY);const a=t&&t.closest('.app[data-k]');if(a&&a.dataset.k!==dragK&&a.closest('#home')){const o=order();const from=o.indexOf(dragK),to=o.indexOf(a.dataset.k);o.splice(from,1);o.splice(to,0,dragK);S.order=o;save();renderHome();markDrag()}};
 const up=()=>{dragK=null;document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);$$('.app.drag').forEach(a=>a.classList.remove('drag'));const pg=$('#home .pager');if(pg)pg.style.overflowX=''};
 document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up)}
function markDrag(){const a=$(`#home .app[data-k="${dragK}"]`);if(a)a.classList.add('drag');const pg=$('#home .pager');if(pg)pg.style.overflowX='hidden'}
async function genQuote(force){const today=new Date().toDateString();if(!force&&S.quote&&S.quote.date===today)return;
 if(!apiReady()){if(force)toast('连接 API 后，每天会有新的一句');return}
 if(force)toast('正在写今天的一句…',1500);
 try{let t=await chatAPI([{role:'system',content:'你是一个安静、温柔的中文短句作者。'},{role:'user',content:'写一句今天的短句：温柔、安静、日常，不超过22个字，可以用一个换行分成两行，不要引号，不要解释。'}],{max:80,temp:1});
  t=t.replace(/["“”「」]/g,'').trim().split('\n').slice(0,2).join('\n');if(!t)return;S.quote={text:t,by:'zolie. · 今日',date:today};save();if($('#lock').classList.contains('gone'))renderHome()}
 catch(e){if(force)toast('生成失败：'+e.message,3000)}}
/* pull-down notification center */
(function ncGesture(){const H=$('#home');let y0=null;
 H.addEventListener('pointerdown',e=>{const r=P.getBoundingClientRect();if(e.clientY-r.top<90&&!editMode)y0=e.clientY;else y0=null});
 H.addEventListener('pointermove',e=>{if(y0!=null&&e.clientY-y0>40){y0=null;openNC()}});
 H.addEventListener('pointerup',()=>y0=null)})();
function openNC(){renderNC();$('#nc').classList.add('on')}
function renderNC(){const N=$('#nc');N.innerHTML=`${SB()}<div class="tp"><div><div class="cap" data-date="short" style="margin-bottom:8px"></div><div class="tm" data-clock></div></div>${S.notifs.length?`<div class="btn o s" data-clr>全部清除</div>`:''}</div>
 <div class="lst scroll">${S.notifs.length?S.notifs.map(n=>{const c=C(n.cid)||{name:'zolie.',mono:'z'};return `<div class="note" data-id="${n.id}">${mono(c,'av')}<div class="t"><div class="h"><b>${esc(c.name)}</b><span class="g" style="font-size:11px">${fmtTime(n.ts)}</span></div><div class="x">${esc(n.text)}</div></div><div class="xx" data-x>${I('x')}</div></div>`}).join(''):`<div class="empty" style="padding-top:90px"><div class="cap">notifications</div><div class="ns">没有新的通知，<br>一切都很安静。</div></div>`}</div><div class="grab" data-grab><i></i></div>`;
 tick();
 const clr=$('[data-clr]',N);if(clr)clr.onclick=()=>{$$('.note',N).forEach(n=>n.classList.add('out'));setTimeout(()=>{S.notifs=[];save();renderNC();renderLock()},260)};
 $$('.note',N).forEach(n=>n.onclick=e=>{const id=n.dataset.id;if(e.target.closest('[data-x]')){n.classList.add('out');setTimeout(()=>{S.notifs=S.notifs.filter(x=>x.id!==id);save();renderNC()},250);return}
  const no=S.notifs.find(x=>x.id===id);N.classList.remove('on');if(no&&C(no.cid))openChat(no.cid)});
 const g=$('[data-grab]',N);let y0=null;g.onpointerdown=e=>{y0=e.clientY;g.setPointerCapture(e.pointerId)};g.onpointerup=e=>{N.classList.remove('on');y0=null};
 let sy=null;N.addEventListener('pointerdown',e=>{if(!e.target.closest('.lst'))sy=e.clientY});N.addEventListener('pointerup',e=>{if(sy!=null&&sy-e.clientY>50)N.classList.remove('on');sy=null})}
/* ============ APP WINDOW ============ */
let tabIdx=0;const stack=[];
const TABS=[['通信','chat'],['联系人','user'],['档案','file2'],['我','me']];
function openApp(t){tabIdx=t;stack.splice(0).forEach(p=>p.el.remove());curChat=null;renderWin();const W=$('#win');W.classList.add('on')}
function closeApp(){const W=$('#win');W.classList.remove('on');curChat=null;setTimeout(()=>{if(!W.classList.contains('on')){stack.splice(0).forEach(p=>p.el.remove())}},300);renderHome()}
function renderWin(){const W=$('#win');const keep=stack.map(p=>p.el);W.innerHTML=`<div class="tabc"></div><div class="tab">${TABS.map((t,i)=>`<div class="${i===tabIdx?'on':''}" data-t="${i}">${I(t[1])}${t[0]}${i===0&&totalUnread()?`<span class="badge">${totalUnread()}</span>`:''}</div>`).join('')}</div><div class="hi"></div><div class="hiz" data-home></div>`;
 keep.forEach(e=>W.appendChild(e));
 $$('.tab [data-t]',W).forEach(d=>d.onclick=()=>{tabIdx=+d.dataset.t;renderWin()});
 const hz=$('[data-home]',W);let y0=null;hz.onpointerdown=e=>{y0=e.clientY;hz.setPointerCapture(e.pointerId)};hz.onpointerup=e=>{if(y0!=null)closeApp();y0=null};
 renderTab();bringHiTop()}
function bringHiTop(){const W=$('#win');const hi=$('.hi',W),hz=$('.hiz',W);W.appendChild(hi);W.appendChild(hz)}
function renderTab(){const T=$('#win .tabc');if(!T)return;[renderMsgs,renderContacts,renderArchive,renderMe][tabIdx](T);
 const _sb=T.querySelector('.sb');if(_sb){const w=_sb.parentElement;if(!(w.nextElementSibling&&w.nextElementSibling.classList.contains('tbk'))){w.insertAdjacentHTML('afterend',`<div class="tbk"><div class="bkb tap" data-closeapp>${I('back')}<span>主屏</span></div></div>`);w.nextElementSibling.querySelector('[data-closeapp]').onclick=closeApp}}
 $$('#win .tab [data-t]').forEach(d=>{const i=+d.dataset.t;d.classList.toggle('on',i===tabIdx);const b=d.querySelector('.badge');const u=totalUnread();if(i===0){if(u&&!b)d.insertAdjacentHTML('beforeend',`<span class="badge">${u}</span>`);else if(b){if(u)b.textContent=u;else b.remove()}}})}
function push(render,opts={}){const W=$('#win');const e=el(`<div class="push"></div>`);W.appendChild(e);const p={el:e,render,...opts};stack.push(p);render(e);bringHiTop();
 requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add('on')));return p}
function pop(){const p=stack.pop();if(!p)return;p.el.classList.remove('on');setTimeout(()=>p.el.remove(),330);if(p.onpop)p.onpop();refreshAll()}
function refreshAll(){if($('#win').classList.contains('on')){renderTab();stack.forEach(p=>{if(p.live)p.render(p.el)})}
 if(!$('#lock').classList.contains('gone'))renderLock();else if(!$('#win').classList.contains('on'))renderHome();
 if($('#nc').classList.contains('on'))renderNC()}
function refreshChat(){stack.forEach(p=>{if(p.chat)p.render(p.el)})}
/* ---- 通信 ---- */
let mFilter='all',mQuery='';
function renderMsgs(T){const u=totalUnread();
 if(!$('.mpage',T)){T.innerHTML=`<div class="mpage" style="display:contents"><div>${SB()}</div><div class="ttl"><div><div class="cap" style="margin-bottom:6px" data-cnt></div><h1>通信</h1></div><div style="display:flex;gap:4px;padding-bottom:2px"><div class="ib" data-add>${I('plus')}</div></div></div>
 <div class="search">${I('search')}<input placeholder="搜索" data-q value="${esc(mQuery)}"></div><div class="chips" data-chips></div><div class="body scroll" data-list></div></div>`;
  $('[data-add]',T).onclick=()=>contactForm();$('[data-q]',T).oninput=e=>{mQuery=e.target.value.trim();renderMsgs(T)}}
 $('[data-cnt]',T).textContent=`messages · ${u} unread`;
 $('[data-chips]',T).innerHTML=[['all','全部'],['unread','未读'+(u?' '+u:'')],['role','角色'],['group','群聊']].map(c=>`<span class="chip ${mFilter===c[0]?'on':''}" data-f="${c[0]}">${c[1]}</span>`).join('');
 $$('[data-f]',T).forEach(c=>c.onclick=()=>{mFilter=c.dataset.f;renderMsgs(T)});
 let list=S.contacts.filter(c=>(S.chats[c.id]||[]).length||c.pinned);
 if(mFilter==='unread')list=list.filter(c=>S.unread[c.id]);if(mFilter==='role')list=list.filter(c=>c.kind!=='help'&&c.kind!=='group');if(mFilter==='group')list=list.filter(c=>c.kind==='group');
 if(mQuery){const q=mQuery.toLowerCase();list=list.filter(c=>c.name.toLowerCase().includes(q)||(S.chats[c.id]||[]).some(m=>!m.recalled&&(m.text||'').toLowerCase().includes(q)))}
 list.sort((a,b)=>(b.pinned?1:0)-(a.pinned?1:0)||((lastMsg(b.id)||{}).ts||b.created)-((lastMsg(a.id)||{}).ts||a.created));
 const L=$('[data-list]',T);
 const emp={unread:['all read','没有未读的消息。'],role:['characters','还没有你创建的角色，<br>右上角 + 新建一个。'],group:['groups','还没有群聊，<br>群聊即将上线。'],all:['messages','还没有聊天。']}[mFilter];
 L.innerHTML=list.length?list.map(c=>{const m=lastMsg(c.id);const n=S.unread[c.id]||0;return `<div class="row ${c.pinned&&c.id!=='zo'?'pin':''}" data-c="${c.id}">${mono(c,'av')}<div class="m"><div class="n"><b>${esc(c.name)}</b><span>${m?fmtTime(m.ts):''}</span></div><div class="p"><span>${pending[c.id]?'正在输入…':esc(preview(m)||c.line||'')}</span><span class="ico">${c.muted?I('mute'):''}${n?`<span class="badge ${c.muted?'mut':''}">${n}</span>`:''}</span></div></div></div>`}).join(''):(mQuery?`<div class="empty"><div class="cap">search</div><div class="ns">没有找到「${esc(mQuery)}」。</div></div>`:`<div class="empty"><div class="cap">${emp[0]}</div><div class="ns">${emp[1]}</div></div>`);
 if(mFilter==='all'&&!mQuery&&!S.contacts.some(c=>c.kind!=='help'))L.insertAdjacentHTML('beforeend',`<div class="first"><div class="cap">your first character</div><div class="ns">从这里，创建第一个属于你的人。</div><div class="btn d s" style="display:inline-flex" data-new>新建角色</div></div>`);
 const nb=$('[data-new]',L);if(nb)nb.onclick=()=>contactForm();
 $$('.row',L).forEach(r=>{const id=r.dataset.c;r.onclick=()=>openChat(id);longPress(r,()=>rowMenu(id))})}
function rowMenu(id){const c=C(id);const n=S.unread[id]||0;
 actions([{t:c.pinned?'取消置顶':'置顶聊天',ic:'pin',fn:()=>{c.pinned=!c.pinned;save();refreshAll()}},{t:c.muted?'取消免打扰':'消息免打扰',ic:'mute',fn:()=>{c.muted=!c.muted;save();refreshAll()}},
  {t:n?'标为已读':'标为未读',ic:'chat',fn:()=>{if(n)delete S.unread[id];else S.unread[id]=1;save();refreshAll()}},
  {t:'删除聊天记录',ic:'trash',dz:true,fn:()=>confirmSheet('delete','删除和 '+c.name+' 的聊天？','聊天记录会被清空，联系人会保留。','删除',()=>{clearChat(id)})}],c.name)}
function clearChat(id){(S.chats[id]||[]).forEach(m=>m.img&&delImg(m.img));S.chats[id]=[];delete S.unread[id];S.notifs=S.notifs.filter(n=>n.cid!==id);save();refreshAll();refreshChat()}
/* ---- chat ---- */
function openChat(cid){if(!C(cid))return;if(!$('#win').classList.contains('on')){tabIdx=0;stack.splice(0).forEach(p=>p.el.remove());renderWin();$('#win').classList.add('on')}
 const ex=stack.findIndex(p=>p.chat===cid);if(ex>=0){while(stack.length>ex+1)pop();return}
 curChat=cid;delete S.unread[cid];S.notifs=S.notifs.filter(n=>n.cid!==cid);save();renderTab();
 const st={q:'',quote:null,seen:new Set((S.chats[cid]||[]).map(m=>m.id))};
 push(e=>renderChat(e,cid,st),{chat:cid,live:false,onpop:()=>{curChat=null;const p=stack[stack.length-1];if(p&&p.chat)curChat=p.chat}})}
function renderChat(E,cid,st){const c=C(cid);if(!c){return}
 if(!$('.msgs',E)){E.className='push ch'+(E.classList.contains('on')?' on':'');
  E.innerHTML=`${SB()}<div class="top"><div class="ib" data-back>${I('back')}</div><div class="who" data-who><b>${esc(c.name)}</b><span data-st></span></div><div class="ib" data-more>${I('more')}</div></div>
  <div class="sbar"><div class="search">${I('search')}<input placeholder="搜索聊天记录" data-cq></div><div class="btn s o" data-cqx>取消</div></div>
  <div class="msgs scroll"></div><div class="quotebar" data-qb><span></span><div class="ib" style="width:24px;height:24px" data-qx>${I('x','width:14px;height:14px;stroke:#999')}</div></div>
  <div class="inp"><div class="c" data-att>${I('plus')}</div><div class="f"><textarea rows="1" placeholder="写点什么…" data-ta></textarea></div><div class="c s" data-send>${I('send','stroke:#fff;width:18px;height:18px')}</div></div>`;
  $('[data-back]',E).onclick=pop;$('[data-who]',E).onclick=()=>openContact(cid);
  $('[data-more]',E).onclick=()=>actions([{t:'搜索聊天记录',ic:'search',fn:()=>{E.classList.add('searching');$('[data-cq]',E).focus()}},{t:'查看资料',ic:'user',fn:()=>openContact(cid)},{t:'清空聊天记录',ic:'trash',dz:true,fn:()=>confirmSheet('clear','清空聊天记录？','这一步不能撤销。','清空',()=>clearChat(cid))}],c.name);
  $('[data-cq]',E).oninput=ev=>{st.q=ev.target.value.trim();paint(false)};$('[data-cqx]',E).onclick=()=>{st.q='';$('[data-cq]',E).value='';E.classList.remove('searching');paint(false)};
  const ta=$('[data-ta]',E);ta.oninput=()=>{ta.style.height='40px';ta.style.height=Math.min(110,ta.scrollHeight)+'px'};
  ta.onkeydown=ev=>{if(ev.key==='Enter'&&!ev.shiftKey&&!ev.isComposing&&!isMobile){ev.preventDefault();send()}};
  $('[data-send]',E).onclick=send;$('[data-att]',E).onclick=()=>attachSheet(cid,st);$('[data-qx]',E).onclick=()=>{st.quote=null;qb()};
  function send(){const t=ta.value.trim();if(!t){if(lastMsg(cid)&&lastMsg(cid).from==='me')requestReply(cid);else toast('写点什么吧',1200);return}
   addMsg(cid,{from:'me',type:'text',text:t,quote:st.quote});ta.value='';ta.style.height='40px';st.quote=null;qb();requestReply(cid)}
  function qb(){const b=$('[data-qb]',E);b.classList.toggle('on',!!st.quote);$('span',b).textContent='引用：'+(st.quote||'')}
  st.qb=qb}
 paint(true);
 function paint(scroll){const box=$('.msgs',E);const arr=S.chats[cid]||[];$('[data-st]',E).textContent=pending[cid]?'正在输入…':(c.id==='zo'?'使用帮助 · '+(apiReady()?'在线':'未连接'):(c.line||'在线'));
  if(!arr.length){box.innerHTML=`<div class="empty" style="margin:auto"><div class="cap">a new conversation</div><div class="ns">和 ${esc(c.name)} 说第一句话吧。</div></div>`;return}
  let h='',lt=0;const q=st.q.toLowerCase();
  arr.forEach(m=>{if(m.ts-lt>5*60e3)h+=`<div class="ts">${fmtFull(m.ts)}</div>`;lt=m.ts;const side=m.from==='me'?'r':'l';const nw=st.seen.has(m.id)?'':'new';st.seen.add(m.id);
   if(m.recalled){h+=`<div class="sys">${m.from==='me'?'你':esc(c.name)}撤回了一条消息</div>`;return}
   const dim=q&&!(m.text||m.name||'').toLowerCase().includes(q)?'dim':(q?'hit':'');
   if(m.type==='img')h+=`<div class="pm ${side} ${nw} ${dim}" data-m="${m.id}"><img src="${IMG[m.img]||''}" alt=""></div>`;
   else if(m.type==='loc')h+=`<div class="card ${side} ${nw} ${dim}" data-m="${m.id}"><div class="ci">${I('map')}</div><div><b>${esc(m.text)}</b><span>位置</span></div></div>`;
   else if(m.type==='file')h+=`<div class="card ${side} ${nw} ${dim}" data-m="${m.id}"><div class="ci">${I('clip')}</div><div><b>${esc(m.name)}</b><span>${esc(m.size||'文件')}</span></div></div>`;
   else h+=`<div class="b ${side} ${nw} ${dim}" data-m="${m.id}">${m.quote?`<div class="qt">${esc(m.quote)}</div>`:''}${esc(m.text)}</div>`});
  if(pending[cid])h+=`<div class="typing new"><i></i><i></i><i></i></div>`;
  box.innerHTML=h;$$('[data-m]',box).forEach(b=>{longPress(b,()=>msgMenu(cid,b.dataset.m,st));if(b.classList.contains('pm'))b.onclick=()=>viewImg($('img',b).src)});
  if(scroll){box.scrollTop=box.scrollHeight}else if(q){const hit=$('.hit',box);if(hit)hit.scrollIntoView({block:'center'})}}
}
function viewImg(src){const s=openSheet(`<div style="padding:0 16px"><img src="${src}" style="width:100%;max-height:70vh;object-fit:contain;border-radius:14px"></div><div class="ft"><div class="btn o" data-x>关闭</div></div>`);$('[data-x]',s).onclick=closeSheet}
function msgMenu(cid,mid,st){const m=S.chats[cid].find(x=>x.id===mid);if(!m)return;const txt=m.type==='text'?m.text:preview(m);
 const L=[{t:'引用',ic:'quote',fn:()=>{st.quote=txt.slice(0,60);st.qb&&st.qb()}}];
 if(m.from==='me')L.push({t:'撤回',ic:'undo',fn:()=>{m.recalled=true;save();refreshAll();refreshChat()}});
 L.push({t:'收藏',ic:'heart',fn:()=>{S.favs.unshift({id:uid(),cid,text:txt,ts:m.ts,saved:Date.now()});save();toast('已收藏',1200)}});
 if(m.type==='text')L.push({t:'复制',ic:'copy',fn:()=>copyText(m.text)});
 L.push({t:'删除',ic:'trash',dz:true,fn:()=>{if(m.img)delImg(m.img);S.chats[cid]=S.chats[cid].filter(x=>x.id!==mid);save();refreshAll();refreshChat()}});
 actions(L)}
async function copyText(t){try{await navigator.clipboard.writeText(t);toast('已复制',1000)}catch(e){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');toast('已复制',1000)}catch(_){toast('复制失败')}a.remove()}}
function attachSheet(cid,st){const items=[['img','图片',async()=>{const f=await pickFile('image/*');if(!f)return;const d=await fileToImg(f);const k=await putImg(d);addMsg(cid,{from:'me',type:'img',img:k});requestReply(cid)}],
 ['map','位置',()=>form({cap:'location',title:'发送位置',fields:[{k:'loc',label:'地点',ph:'比如：海边的那家咖啡店'}],okT:'发送',onok:v=>{if(!v.loc){toast('写一个地点');return false}addMsg(cid,{from:'me',type:'loc',text:v.loc});requestReply(cid)}})],
 ['clip','文件',async()=>{const f=await pickFile('*/*');if(!f)return;const sz=f.size<1048576?(f.size/1024).toFixed(1)+' KB':(f.size/1048576).toFixed(1)+' MB';addMsg(cid,{from:'me',type:'file',name:f.name,size:sz});requestReply(cid)}],
 ['camera','拍照',async()=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.setAttribute('capture','environment');i.onchange=async()=>{const f=i.files[0];if(!f)return;const k=await putImg(await fileToImg(f));addMsg(cid,{from:'me',type:'img',img:k});requestReply(cid)};i.click()}]];
 const s=openSheet(`<div class="sh"><div class="cap">attach</div></div><div class="attach">${items.map((a,i)=>`<div class="app" data-i="${i}"><div class="ic">${I(a[0])}</div><div class="l">${a[1]}</div></div>`).join('')}</div>`);
 $$('[data-i]',s).forEach(a=>a.onclick=()=>{closeSheet();setTimeout(items[+a.dataset.i][2],80)})}
/* ---- contacts ---- */
let cQuery='';
const PY='阿八嚓哒妸发旮哈讥咔垃妈拏噢妑七呥扨它穵夕丫帀',PYL='ABCDEFGHJKLMNOPQRSTWXYZ';
function initial(n){const ch=(n||'#')[0];if(/[a-z]/i.test(ch))return ch.toUpperCase();if(!/[\u4e00-\u9fff]/.test(ch))return '#';
 const col=new Intl.Collator('zh-Hans-CN');let r='#';for(let i=0;i<PY.length;i++){if(col.compare(ch,PY[i])>=0)r=PYL[i];else break}return r}
function renderContacts(T){const all=S.contacts.filter(c=>c.kind!=='group');
 if(!$('.cpage',T)){T.innerHTML=`<div class="cpage" style="display:contents"><div>${SB()}</div><div class="ttl"><div><div class="cap" style="margin-bottom:6px" data-cnt></div><h1>联系人</h1></div><div style="padding-bottom:2px"><div class="ib" data-add>${I('plus')}</div></div></div><div class="search">${I('search')}<input placeholder="搜索联系人" data-q value="${esc(cQuery)}"></div><div class="body"><div class="scroll" data-list style="position:absolute;inset:0"></div><div class="az" data-az></div></div></div>`;
  $('[data-add]',T).onclick=()=>contactForm();$('[data-q]',T).oninput=e=>{cQuery=e.target.value.trim();renderContacts(T)}}
 $('[data-cnt]',T).textContent=`contacts · ${all.length}`;
 let list=all;if(cQuery){const q=cQuery.toLowerCase();list=list.filter(c=>(c.name+c.note+c.rel).toLowerCase().includes(q))}
 const col=new Intl.Collator('zh-Hans-CN');list=list.slice().sort((a,b)=>col.compare(a.name,b.name));
 const stars=cQuery?[]:list.filter(c=>c.star);const groups={};list.forEach(c=>{const k=initial(c.name);(groups[k]=groups[k]||[]).push(c)});const keys=Object.keys(groups).sort((a,b)=>a==='#'?1:b==='#'?-1:a.localeCompare(b));
 const L=$('[data-list]',T);
 L.innerHTML=`${stars.length?`<div class="stars">${stars.slice(0,2).map(c=>`<div data-c="${c.id}">${mono(c,'',"width:44px;height:44px;font-size:18px")}<div><b style="font-size:15px;font-weight:600">${esc(c.name)}</b><div style="font-size:11px;color:#aaa;margin-top:2px">星标${c.rel?' · '+esc(c.rel):''}</div></div></div>`).join('')}</div>`:''}
 <div class="lst">${keys.map(k=>`<div class="cap" style="padding:14px 24px 4px" data-sec="${k}">${k}</div>${groups[k].map(c=>`<div class="li" data-c="${c.id}">${mono(c,'av')}<div class="tx"><b>${esc(c.name)}</b><span>${esc(c.note||c.rel||c.line||'')}</span></div></div>`).join('')}`).join('')}</div>
 ${!list.length?`<div class="empty"><div class="cap">search</div><div class="ns">没有找到。</div></div>`:''}
 ${!cQuery&&!S.contacts.some(c=>c.kind!=='help')?`<div class="first"><div class="cap">your first character</div><div class="ns">每个角色都从一个名字开始。</div><div class="btn d s" style="display:inline-flex" data-new>新建角色</div></div>`:''}<div style="height:20px"></div>`;
 const nb=$('[data-new]',L);if(nb)nb.onclick=()=>contactForm();
 $$('[data-c]',L).forEach(r=>r.onclick=()=>openContact(r.dataset.c));
 $('[data-az]',T).innerHTML=keys.length>1?keys.map(k=>`<span data-k="${k}">${k}</span>`).join(''):'';
 $$('[data-az] span',T).forEach(s=>s.onclick=()=>{const t=$(`[data-sec="${s.dataset.k}"]`,L);if(t)L.scrollTop=t.offsetTop-4})}
function contactForm(c){const isNew=!c;c=c||{};
 const s=form({cap:isNew?'new character':'edit',title:isNew?'新建角色':'编辑 '+c.name,okT:isNew?'创建':'保存',fields:[
  {k:'name',label:'名字',val:c.name,ph:'TA 的名字'},{k:'mono',label:'头像字 · 默认取第一个字',val:c.id==='zo'?c.mono:(c.mono||''),ph:'自动',max:2},{k:'line',label:'一句话',val:c.line,ph:'比如：he waits by the sea'},
  {k:'persona',label:'人设',type:'area',rows:4,val:c.persona,ph:'性格、说话方式、经历、喜好……越具体越像真人'},{k:'rel',label:'关系',val:c.rel,ph:'比如：青梅竹马'},
  {k:'bday',label:'生日',type:'date',val:c.bday},{k:'note',label:'备注',val:c.note,ph:'只有你能看到'}],
  onok:v=>{if(!v.name){toast('请填写名字');return false}const now=Date.now();
   if(isNew){const n={id:'c'+uid(),name:v.name,mono:v.mono||v.name.slice(0,1),line:v.line,persona:v.persona,rel:v.rel,bday:v.bday,note:v.note,memory:'',kind:'role',created:now,updated:now,star:false,pinned:false,muted:false};
    S.contacts.push(n);S.chats[n.id]=[];S.arSel=n.id;save();refreshAll();toast('已创建 '+n.name);setTimeout(()=>openContact(n.id),200)}
   else{Object.assign(c,{name:v.name,mono:v.mono||v.name.slice(0,1),line:v.line,persona:v.persona,rel:v.rel,bday:v.bday,note:v.note,updated:now});save();refreshAll();stack.forEach(p=>p.cid===c.id&&p.render(p.el))}}});
 const nm=$('[data-k=name]',s),mo=$('[data-k=mono]',s);nm.oninput=()=>{mo.placeholder=nm.value.slice(0,1)||'自动'};nm.oninput()}
function bdayFmt(b){if(!b)return '';const p=b.split('-');return p.length===3?`${+p[1]} 月 ${+p[2]} 日`:b}
function openContact(cid){const ex=stack.find(p=>p.cid===cid);if(ex){while(stack[stack.length-1]!==ex)pop();return}
 push(E=>{const c=C(cid);if(!c){pop();return}const days=Math.max(1,Math.ceil((Date.now()-c.created)/864e5));
  E.innerHTML=`${SB()}<div class="hdr"><div class="ib" data-back>${I('back')}</div><span class="cap">profile</span><div class="ib" data-edit>${I('edit')}</div></div>
  <div class="scroll" style="flex:1;padding-bottom:40px"><div style="display:flex;flex-direction:column;align-items:center;padding-top:22px">${mono(c,'',"width:104px;height:104px;font-size:42px")}
  <div class="ns" style="font-size:28px;margin-top:18px;letter-spacing:2px">${esc(c.name)}</div><div class="it g" style="font-size:16px;margin-top:4px">${esc(c.line||'—')}</div></div>
  <div style="display:flex;gap:10px;padding:26px 24px 8px"><div class="btn d" style="flex:1.4" data-msg>发消息</div><div class="btn o" style="flex:1" data-voice>语音</div><div class="btn o" style="flex:1" data-video>视频</div></div>
  <div style="padding:10px 24px">${[['note','备注',c.note],['bday','生日',bdayFmt(c.bday)],['rel','关系',c.rel],['persona','人设',c.persona]].map(r=>`<div class="kv" data-f="${r[0]}"><span>${r[1]}</span><span>${esc(r[2]||'未填写')}</span></div>`).join('')}
  <div class="kv ro"><span>认识</span><span>${days} 天</span></div>
  <div class="kv" data-star><span>星标联系人</span><div class="tog ${c.star?'on':''}"></div></div>
  <div class="kv" data-file><span>档案</span><span>查看 ›</span></div>
  ${c.builtin?'':`<div class="kv" data-del><span style="color:#c0392b">删除联系人</span><span></span></div>`}</div></div>`;
  $('[data-back]',E).onclick=pop;$('[data-edit]',E).onclick=()=>contactForm(c);$('[data-msg]',E).onclick=()=>openChat(cid);
  $('[data-voice]',E).onclick=()=>startCall(c,false);$('[data-video]',E).onclick=()=>startCall(c,true);
  $$('[data-f]',E).forEach(r=>r.onclick=()=>{const f=r.dataset.f;const lab={note:'备注',bday:'生日',rel:'关系',persona:'人设'}[f];
   form({cap:'edit',title:lab,fields:[{k:'v',label:lab,type:f==='bday'?'date':f==='persona'?'area':'text',rows:6,val:c[f]}],onok:v=>{c[f]=v.v;c.updated=Date.now();save();refreshAll();E.innerHTML='';stack.find(p=>p.cid===cid).render(E)}})});
  $('[data-star]',E).onclick=()=>{c.star=!c.star;save();$('[data-star] .tog',E).classList.toggle('on',c.star);refreshAll()};
  $('[data-file]',E).onclick=()=>{S.arSel=cid;save();tabIdx=2;stack.splice(0).forEach(p=>p.el.remove());curChat=null;renderWin()};
  const d=$('[data-del]',E);if(d)d.onclick=()=>confirmSheet('delete','删除 '+c.name+'？','联系人、聊天记录和档案都会被删除。','删除',()=>{clearChat(cid);S.contacts=S.contacts.filter(x=>x.id!==cid);delete S.chats[cid];save();stack.splice(0).forEach(p=>p.el.remove());curChat=null;renderWin();toast('已删除')});
 },{cid})}
/* ---- call ---- */
let callT=null;
function startCall(c,video){const K=$('#call');let sec=0,mute=false,spk=false,cam=true;K.className='layer on'+(video?' video':'');
 K.innerHTML=`${SB()}<div class="pv">${mono({mono:S.me.name.slice(0,1)},'',"width:46px;height:46px;font-size:18px")}</div>${mono(c,'av')}<div class="nm">${esc(c.name)}</div><div class="cap" style="margin-top:14px">${video?'video call':'voice call'}</div><div class="st" data-st>正在呼叫…</div>
 <div class="cb"><div data-mute><div class="k">${I('micoff')}</div>静音</div>${video?`<div data-cam><div class="k on">${I('cam')}</div>摄像头</div>`:`<div data-spk><div class="k">${I('speaker')}</div>免提</div>`}<div data-end><div class="k end">${I('hang')}</div>挂断</div></div>`;
 clearInterval(callT);setTimeout(()=>{if(!K.classList.contains('on'))return;callT=setInterval(()=>{sec++;const s=$('[data-st]',K);if(s)s.textContent=pad(Math.floor(sec/60))+':'+pad(sec%60)},1000);$('[data-st]',K).textContent='00:00'},1800);
 $('[data-mute]',K).onclick=e=>{mute=!mute;$('.k',e.currentTarget).classList.toggle('on',mute)};
 const sp=$('[data-spk]',K);if(sp)sp.onclick=e=>{spk=!spk;$('.k',e.currentTarget).classList.toggle('on',spk)};
 const cm=$('[data-cam]',K);if(cm)cm.onclick=e=>{cam=!cam;$('.k',e.currentTarget).classList.toggle('on',cam);$('.pv',K).style.opacity=cam?1:.3};
 $('[data-end]',K).onclick=()=>{clearInterval(callT);K.classList.remove('on');const dur=sec?`${pad(Math.floor(sec/60))}:${pad(sec%60)}`:'';
  addMsg(c.id,{from:'me',type:'text',text:`[${video?'视频':'语音'}通话] ${dur?'通话时长 '+dur:'已取消'}`});refreshChat()}}
/* ---- archive ---- */
function renderArchive(T){const list=S.contacts.filter(c=>c.kind!=='group');let sel=S.arSel&&C(S.arSel)?S.arSel:list[list.length-1].id;
 T.innerHTML=`<div>${SB()}</div><div class="ttl ar"><div><div class="cap" style="margin-bottom:6px">archive · ${list.length} file${list.length>1?'s':''}</div><h1>档案</h1></div><div style="padding-bottom:2px"><div class="ib" data-s>${I('search')}</div></div></div><div class="sub" style="padding:6px 24px 0;font-size:13px;color:#999">每个人，都值得被好好记住。</div><div class="stack" data-stack></div>`;
 const st=$('[data-stack]',T);const others=list.filter(c=>c.id!==sel);const front=C(sel);const order=[...others,front];
 const H=st.clientHeight||480;const sp=others.length?Math.max(26,Math.min(58,(H-330)/others.length)):0;
 st.innerHTML=order.map((c,i)=>{const isF=i===order.length-1;const tabPos=(order.length-1-i)%3;const no=String(list.indexOf(c)+1).padStart(3,'0');
  return `<div class="fold" data-c="${c.id}" style="top:${22+i*sp}px;z-index:${i+1}"><div class="tb" style="left:${14+tabPos*110}px">${esc(c.name)}</div><div class="edge"></div>${isF?`<div class="sheetp" data-open><div class="pc">${mono(c)}</div><div class="tp">FILE NO. ${no}<br>姓名&nbsp;&nbsp; <u>${esc(c.name)}</u><br>生日&nbsp;&nbsp; <u>${c.bday?esc(c.bday.slice(5).replace('-',' . ')):'—'}</u><br>关系&nbsp;&nbsp; <u>${esc(c.rel||'—')}</u><br>记忆&nbsp;&nbsp; <u>${esc(c.memory||c.persona||'—')}</u><br><br><span style="color:#777">—— 最后更新 ${fmtDate(c.updated||c.created)}</span></div><div class="hint">TAP TO EDIT</div></div>`:''}</div>`}).join('');
 $$('.fold',st).forEach(f=>f.onclick=e=>{const id=f.dataset.c;if(id===sel){fileSheet(C(id));return}S.arSel=id;save();renderArchive(T)});
 $('[data-s]',T).onclick=()=>actions(list.map(c=>({t:c.name,ic:'file2',fn:()=>{S.arSel=c.id;save();renderArchive(T)}})),'选择档案')}
function fmtDate(ts){const d=new Date(ts);return `${d.getFullYear()}.${pad(d.getMonth()+1)}.${pad(d.getDate())} ${hm(ts)}`}
function fileSheet(c){form({cap:'file · '+c.name,title:'编辑档案',fields:[{k:'name',label:'姓名',val:c.name},{k:'bday',label:'生日',type:'date',val:c.bday},{k:'rel',label:'关系',val:c.rel},
 {k:'memory',label:'记忆 · 会一起发给 AI',type:'area',rows:4,val:c.memory,ph:'你们之间发生过的事、TA 记得的小细节'},{k:'persona',label:'人设',type:'area',rows:4,val:c.persona}],
 onok:v=>{if(!v.name){toast('请填写姓名');return false}if(v.name!==c.name&&!c.builtin&&c.mono===c.name.slice(0,1))c.mono=v.name.slice(0,1);Object.assign(c,v,{updated:Date.now()});save();refreshAll();toast('档案已更新',1200)}})}
/* ---- me / settings ---- */
function renderMe(T){const roles=S.contacts.filter(c=>c.kind!=='help').length;const days=Math.max(1,Math.ceil((Date.now()-S.created)/864e5));const mem=Object.values(S.chats).reduce((n,a)=>n+a.length,0);
 const row=(k,ic,t,v,extra='')=>`<div class="r" data-r="${k}">${I(ic)}<span class="k">${t}</span>${v!=null?`<span class="v">${esc(v)}</span>`:''}${extra||'<svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'}</div>`;
 T.innerHTML=`<div>${SB()}</div><div class="body scroll"><div style="padding:20px 24px 0;display:flex;gap:16px;align-items:center;cursor:pointer" data-prof>${mono({mono:S.me.mono||S.me.name.slice(0,1)},'',"width:68px;height:68px;font-size:26px")}<div style="flex:1;min-width:0"><div class="ns" style="font-size:24px">${esc(S.me.name)}</div><div style="font-size:12px;color:#999;margin-top:4px">zolie. ID · ${esc(S.me.zid)}${S.me.sign?' · '+esc(S.me.sign):''}</div></div><svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div>
 <div style="display:flex;margin:22px 24px 18px;text-align:center"><div style="flex:1"><div style="font-size:22px;font-weight:300">${roles}</div><div class="cap" style="margin-top:4px">角色</div></div><div style="flex:1;border-left:1px solid #eee;border-right:1px solid #eee"><div style="font-size:22px;font-weight:300">${days}</div><div class="cap" style="margin-top:4px">天</div></div><div style="flex:1"><div style="font-size:22px;font-weight:300">${mem.toLocaleString()}</div><div class="cap" style="margin-top:4px">回忆</div></div></div>
 <div class="grp">${row('api','star','API 设置',apiReady()?'已连接':'未连接')}${row('wall','img','壁纸与主题','纯白')}${row('font','font','字体',(S.set.font==='serif'?'宋体 · 细':'黑体')+' · '+{s:'小',m:'中',l:'大'}[S.set.size])}</div>
 <div class="grp" style="margin-top:14px">${row('notify','bell','消息通知',null,`<div class="tog ${S.set.notify?'on':''}"></div>`)}${row('dnd','moon','夜间勿扰',S.set.dnd?'22:00–07:00':null,`<div class="tog ${S.set.dnd?'on':''}"></div>`)}${row('pass','lock','锁屏密码',S.set.pass?'已开启':'关闭')}</div>
 <div class="grp" style="margin-top:14px">${row('favs','heart','收藏',S.favs.length+'')}${row('backup','down','备份与导出')}${row('clear','trash','清除数据')}${row('about','info','关于 zolie.')}</div>
 <div style="text-align:center;font-size:11px;color:#c0c0c0;margin:22px 0 30px;letter-spacing:1px">zolie. ${VER}</div></div>`;
 $('[data-prof]',T).onclick=()=>form({cap:'profile',title:'我的资料',fields:[{k:'name',label:'名字 · 角色会这样称呼你',val:S.me.name},{k:'mono',label:'头像字',val:S.me.mono||'',ph:S.me.name.slice(0,1),max:2},{k:'zid',label:'zolie. ID',val:S.me.zid},{k:'sign',label:'签名',val:S.me.sign}],onok:v=>{if(!v.name){toast('请填写名字');return false}Object.assign(S.me,v);save();renderTab()}});
 $$('[data-r]',T).forEach(r=>r.onclick=()=>({api:pageAPI,wall:pageWall,font:pageFont,favs:pageFavs,backup:pageBackup,about:pageAbout,pass:passSetup,
  notify:()=>{S.set.notify=!S.set.notify;save();renderTab()},dnd:()=>{S.set.dnd=!S.set.dnd;save();renderTab()},
  clear:()=>confirmSheet('clear data','清除所有数据？','角色、聊天、档案、图片和设置都会被删除，并恢复到初始状态。建议先导出备份。','清除',async()=>{localStorage.removeItem(KEY);await IDB.clear();location.reload()})}[r.dataset.r]()))}
function subpage(cap,title,body,bind){return push(E=>{E.innerHTML=`${SB()}<div class="hdr"><div class="ib" data-back>${I('back')}</div><span class="cap">${esc(cap)}</span><div style="width:40px"></div></div><div class="scroll" style="flex:1"><div class="pad24"><div class="ns" style="font-size:30px;margin:8px 0 14px">${esc(title)}</div>${body()}</div><div style="height:40px"></div></div>`;$('[data-back]',E).onclick=pop;bind&&bind(E)})}
function pageAPI(){subpage('api','API 设置',()=>`<div style="font-size:13px;color:#888;line-height:1.7;margin-bottom:6px">兼容 OpenAI 格式的接口都可以用。角色的回复、zo 的回答和今日一句，都由这里生成。密钥只保存在这台手机上。</div>
 <div class="fld"><label>Base URL</label><input data-k="base" value="${esc(S.api.base)}" placeholder="https://api.openai.com/v1" autocapitalize="off" autocorrect="off"></div>
 <div class="fld"><label>API Key</label><input data-k="key" type="password" value="${esc(S.api.key)}" placeholder="sk-…" autocapitalize="off"></div>
 <div class="fld"><label>模型</label><div style="display:flex;gap:8px;align-items:center"><input data-k="model" value="${esc(S.api.model)}" placeholder="比如 gpt-4o-mini / deepseek-chat" autocapitalize="off" autocorrect="off"><div class="btn o s" data-models>拉取</div></div><div class="mlist" data-ml></div></div>
 <div style="display:flex;gap:10px;margin-top:22px"><div class="btn d" style="flex:1" data-test>测试连接</div></div><div data-res style="font-size:13px;color:#888;margin-top:14px;line-height:1.6;word-break:break-all"></div>`,E=>{
 $$('[data-k]',E).forEach(i=>i.oninput=()=>{S.api[i.dataset.k]=i.value.trim();save();renderTab()});
 $('[data-models]',E).onclick=async()=>{const ml=$('[data-ml]',E);if(!S.api.base||!S.api.key){toast('先填写 Base URL 和 API Key');return}ml.innerHTML='<div style="color:#aaa">正在拉取…</div>';
  try{const ms=await listModels();ml.innerHTML=ms.length?ms.slice(0,60).map(m=>`<div data-m="${esc(m)}">${esc(m)}</div>`).join(''):'<div style="color:#aaa">没有返回模型</div>';$$('[data-m]',ml).forEach(d=>d.onclick=()=>{S.api.model=d.dataset.m;$('[data-k=model]',E).value=d.dataset.m;save();ml.innerHTML='';renderTab()})}catch(e){ml.innerHTML=`<div style="color:#aaa">拉取失败：${esc(e.message)}，可以直接手动填写模型名。</div>`}};
 $('[data-test]',E).onclick=async()=>{const r=$('[data-res]',E);if(!apiReady()){r.textContent='请把三项都填写完整。';return}r.textContent='正在连接…';const t0=Date.now();
  try{const o=await chatAPI([{role:'user',content:'只回复两个字：你好'}],{max:20,temp:0,timeout:30000});r.innerHTML=`<span style="color:#111">● 已连接</span> · ${Date.now()-t0} ms<br>回复：${esc(o.slice(0,60))}`;toast('连接成功');genQuote(false)}catch(e){r.innerHTML=`<span style="color:#c0392b">● 连接失败</span><br>${esc(e.message)}${/Failed to fetch|NetworkError|Load failed/.test(e.message)?'<br>可能是地址错误，或这个接口不允许网页直接访问（CORS）。':''}`}}})}
function pageWall(){subpage('wallpaper','壁纸与主题',()=>`<div class="cap" style="margin:6px 0 10px">锁屏图片</div><div style="display:flex;gap:14px;align-items:flex-end"><div class="thumb" data-w="lock" style="${S.img.lock&&IMG[S.img.lock]?`background-image:url(${IMG[S.img.lock]});border-style:solid`:''}">${S.img.lock?'':I('plus','stroke:#bbb')}</div><div style="font-size:12.5px;color:#999;line-height:1.7">显示在锁屏右侧，<br>像一张小小的照片。${S.img.lock?'<br><span data-rm="lock" style="color:#111;cursor:pointer">移除</span>':''}</div></div>
 <div class="cap" style="margin:26px 0 10px">主屏照片小组件</div><div style="display:flex;gap:14px;align-items:flex-end"><div class="thumb" data-w="home" style="width:120px;${S.img.home&&IMG[S.img.home]?`background-image:url(${IMG[S.img.home]});border-style:solid`:''}">${S.img.home?'':I('plus','stroke:#bbb')}</div><div style="font-size:12.5px;color:#999;line-height:1.7">主屏左上的照片。${S.img.home?'<br><span data-rm="home" style="color:#111;cursor:pointer">移除</span>':''}</div></div>
 <div class="fld" style="margin-top:20px"><label>锁屏小字</label><input data-tag value="${esc(S.set.tagline||'')}" placeholder="a quiet moment, for you."></div>
 <div class="cap" style="margin:26px 0 10px">主题</div><div class="seg2"><span class="chip on">纯白</span></div><div style="font-size:12.5px;color:#aaa;margin-top:10px">zolie. 只有一种颜色：白。</div>`,E=>{
 $$('[data-w]',E).forEach(t=>t.onclick=async()=>{const k=t.dataset.w;const f=await pickFile('image/*');if(!f)return;const d=await fileToImg(f,1200);const old=S.img[k];S.img[k]=await putImg(d);if(k==='home')S.img.homeTs=Date.now();if(old)delImg(old);save();toast('已设置');E.innerHTML='';stack[stack.length-1].render(E)});
 $$('[data-rm]',E).forEach(t=>t.onclick=async()=>{const k=t.dataset.rm;await delImg(S.img[k]);S.img[k]='';save();E.innerHTML='';stack[stack.length-1].render(E)});
 $('[data-tag]',E).oninput=e=>{S.set.tagline=e.target.value.trim();save()}})}
function applyFont(){document.body.classList.toggle('titlesans',S.set.font==='sans');document.documentElement.style.setProperty('--fs',{s:'14px',m:'15px',l:'17px'}[S.set.size]||'15px')}
function pageFont(){subpage('typeface','字体',()=>`<div class="cap" style="margin:6px 0 10px">标题字体</div><div class="seg2" data-g="font"><span class="chip ${S.set.font==='serif'?'on':''}" data-v="serif">宋体 · 细</span><span class="chip ${S.set.font==='sans'?'on':''}" data-v="sans">黑体</span></div>
 <div class="cap" style="margin:26px 0 10px">聊天字号</div><div class="seg2" data-g="size">${[['s','小'],['m','中'],['l','大']].map(a=>`<span class="chip ${S.set.size===a[0]?'on':''}" data-v="${a[0]}">${a[1]}</span>`).join('')}</div>
 <div style="margin-top:30px;border-top:1px solid #f0f0f0;padding-top:20px"><div class="ns" style="font-size:26px">今天也很安静。</div><div class="b l" style="margin-top:14px;display:inline-block">醒了吗。</div></div>`,E=>{
 $$('[data-g]',E).forEach(g=>$$('[data-v]',g).forEach(c=>c.onclick=()=>{S.set[g.dataset.g]=c.dataset.v;save();applyFont();$$('.chip',g).forEach(x=>x.classList.toggle('on',x===c));renderTab()}))})}
function pageFavs(){subpage('saved','收藏',()=>S.favs.length?S.favs.map(f=>{const c=C(f.cid)||{name:'已删除'};return `<div class="kv" style="flex-direction:column;gap:6px;cursor:default" data-id="${f.id}"><div style="display:flex;justify-content:space-between;width:100%"><span class="cap">${esc(c.name)} · ${fmtTime(f.ts)}</span><span data-del style="font-size:12px;color:#aaa;cursor:pointer">移除</span></div><div style="font-size:14.5px;line-height:1.6;white-space:pre-wrap;text-align:left">${esc(f.text)}</div></div>`}).join(''):`<div class="empty"><div class="cap">nothing saved</div><div class="ns">长按一条消息，<br>就可以把它收藏在这里。</div></div>`,E=>{
 $$('[data-del]',E).forEach(d=>d.onclick=()=>{const id=d.closest('[data-id]').dataset.id;S.favs=S.favs.filter(f=>f.id!==id);save();E.innerHTML='';stack[stack.length-1].render(E);renderTab()})})}
function pageBackup(){subpage('backup','备份与导出',()=>`<div style="font-size:13px;color:#888;line-height:1.7">所有数据只保存在这台手机的浏览器里。换手机、清理 Safari 之前，先导出一份备份。</div>
 <div style="display:flex;flex-direction:column;gap:10px;margin-top:22px"><div class="btn d" data-exp>导出备份（JSON）</div><div class="btn o" data-imp>导入备份</div></div><div style="font-size:12px;color:#aaa;margin-top:14px;line-height:1.6">导出包含图片。导入会覆盖当前的全部数据。</div>`,E=>{
 $('[data-exp]',E).onclick=async()=>{const blob=new Blob([JSON.stringify({app:'zolie.',ver:VER,at:Date.now(),data:S,img:await IDB.all()})],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);const d=new Date();a.download=`zolie-backup-${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);toast('备份已导出')};
 $('[data-imp]',E).onclick=async()=>{const f=await pickFile('application/json,.json');if(!f)return;try{const j=JSON.parse(await f.text());if(!j.data||!j.data.contacts)throw 0;
  confirmSheet('import','导入这份备份？','当前数据会被替换为备份中的内容。','导入',async()=>{await IDB.clear();for(const k in (j.img||{}))await IDB.put(k,j.img[k]);localStorage.setItem(KEY,JSON.stringify(j.data));toast('已导入，正在重新打开');setTimeout(()=>location.reload(),700)})}catch(e){toast('这不是 zolie. 的备份文件')}}})}
function pageAbout(){subpage('about','关于',()=>`<div style="padding:40px 0 10px;text-align:center"><div class="wm">zolie<span>.</span></div><div class="it g" style="font-size:16px;margin-top:6px">your little everyday</div><div class="cap" style="margin-top:22px">version ${VER}</div></div>
 <div class="ns" style="font-size:15px;line-height:1.9;color:#555;text-align:center;margin-top:16px">一部属于角色的私人手机。<br>安静、纯白，只装着你在意的人。</div>
 <div style="font-size:12.5px;color:#aaa;line-height:1.7;text-align:center;margin-top:26px">不会用？去通信里问问 zo。<br>zolie. 会自动更新到最新版本。</div><div style="display:flex;justify-content:center;margin-top:20px"><div class="btn o s" data-chk>检查更新</div></div>`,E=>{$('[data-chk]',E).onclick=async()=>{const v=await checkUpdate(true);if(v===VER)toast('已是最新版本 '+VER)}})}
function passSetup(){if(S.set.pass){actions([{t:'修改密码',ic:'lock',fn:()=>newPass()},{t:'关闭锁屏密码',ic:'x',dz:true,fn:()=>{S.set.pass='';save();renderTab();toast('已关闭锁屏密码')}}],'锁屏密码');return}newPass()}
function newPass(){let code='',first=null;const s=openSheet(`<div style="display:flex;flex-direction:column;align-items:center;padding:6px 0 4px"><div class="cap" data-c>set passcode</div><div class="ns" style="font-size:20px;margin-top:6px" data-t>设置 4 位密码</div><div class="dots" style="display:flex;gap:18px;margin:20px 0 26px">${'<i style="width:11px;height:11px;border-radius:50%;border:1px solid #111"></i>'.repeat(4)}</div><div class="pad">${[1,2,3,4,5,6,7,8,9].map(n=>`<div data-n="${n}">${n}</div>`).join('')}<div class="t" data-x>取消</div><div data-n="0">0</div><div class="t" data-del>删除</div></div></div>`);
 const dots=()=>$$('.dots i',s).forEach((d,i)=>d.style.background=i<code.length?'#111':'');
 $$('[data-n]',s).forEach(b=>b.onclick=()=>{if(code.length>=4)return;code+=b.dataset.n;dots();if(code.length===4)setTimeout(()=>{if(first==null){first=code;code='';dots();$('[data-t]',s).textContent='再输入一次'}else if(first===code){S.set.pass=code;save();closeSheet();renderTab();toast('锁屏密码已开启')}else{first=null;code='';dots();$('[data-t]',s).textContent='两次不一致，请重新设置'}},150)});
 $('[data-del]',s).onclick=()=>{code=code.slice(0,-1);dots()};$('[data-x]',s).onclick=closeSheet}
/* ============ update ============ */
async function checkUpdate(manual){try{const r=await fetch('version.txt?t='+Date.now(),{cache:'no-store'});if(!r.ok)return VER;const v=(await r.text()).trim();
 if(v&&/^\d{8}[a-z]*$/.test(v)&&v!==VER){if(sessionStorage.getItem('zolie.tried')===v&&!manual)return v;sessionStorage.setItem('zolie.tried',v);saveNow();toast('zolie. 已更新',1400);setTimeout(()=>location.replace(location.pathname+'?v='+v),1200)}return v}catch(e){if(manual)toast('无法检查更新');return VER}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){checkUpdate();tick();if(S.set.pass&&hiddenAt&&Date.now()-hiddenAt>5*60e3)lockNow()}else{hiddenAt=Date.now();saveNow()}});
let hiddenAt=0;setInterval(checkUpdate,5*60e3);setInterval(tick,1000*15);
/* ============ boot ============ */
(async function boot(){load();applyFont();await IDB.open();IMG=await IDB.all();renderLock();renderHome();tick();
 const _q=location.search.includes('v=');if(_q)history.replaceState(null,'',location.pathname);
 const sp=$('#splash');const quick=_q;const endSp=()=>{sp.style.opacity=0;setTimeout(()=>sp.remove(),520)};if(quick||!window.zSplash)setTimeout(endSp,300);else window.zSplash().then(endSp);
 checkUpdate();weather();genQuote(false);
 window.__z={S,openApp,openChat,unlock,openNC,renderHome,refreshAll}})();
