'use strict';
const VER='20261214i';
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
- 锁屏：显示时间、日期和真实的消息通知；上滑（或轻点“swipe up”）解锁；可在 我 → 锁屏密码 设置 4 位数字密码。锁屏左下手电筒、右下相机（拍照直接存进相册）。
- 主屏：时钟、照片小组件（轻点换一张照片）、今日一句（连接 API 后每天生成，轻点可刷新）、应用格子；长按应用进入编辑模式可拖动排序，点“完成”结束；左右滑动翻页；在主屏顶部下拉打开通知中心，可单条清除或全部清除。
- 通信：所有聊天。可搜索，可按 全部/未读/角色/群聊 筛选；长按某个聊天可置顶、免打扰、标为已读、删除。右上角 + 新建角色。
- 聊天：发送文字；左下 + 可发图片、位置、文件；长按一条消息可 引用/撤回/收藏/复制/删除；右上 … 可搜索聊天记录、查看资料、清空记录。角色的回复由用户自己的 API 生成。
- 联系人：所有角色，可搜索、星标；点进去看资料，可发消息、模拟语音/视频通话，点每一行可修改。
- 新建角色：名字、头像字（默认取名字的第一个字）、一句话签名、人设、备注、生日、关系。人设越具体，角色越像真人。
- 档案：每个角色一份纸质档案夹，点后面的档案夹把它抽到前面，点前面的纸可编辑 姓名/生日/关系/记忆/人设。“记忆”会一起发给 AI，帮助角色记得你们的事。
- 我：修改自己的名字；API 设置（填 Base URL、API Key、模型名，可拉取模型列表、测试连接，兼容 OpenAI 格式的接口）；壁纸与主题（锁屏图片、主屏照片）；字体（标题宋体或黑体、聊天字号）；消息通知开关；夜间勿扰（22:00–07:00 不弹横幅）；锁屏密码；收藏；备份与导出（导出/导入 JSON 备份）；清除数据。
- 生活类 app 的内容都由用户自己的 API 围绕角色生成，开始是空的，点“生成”类按钮（或右上角刷新）就会出现；长按一条内容可删除。
- 朋友圈：角色发的动态，可点赞、评论（角色会回复）；右上相机可自己发一条（可带照片）。
- 小红书：关注/发现/附近，标签筛选，搜索；点开笔记可评论、收藏、分享给角色；右上菜单可自己发笔记。
- 短视频：上下滑动，点赞、评论、分享给角色；底部 + 发自己的视频（用一张照片做画面），朋友/消息/我 各有页面。
- 相册：全部/收藏/他拍的/相簿；右上 + 拍照或导入，“选择”后可批量收藏、发给角色、删除。
- 音乐：角色分享的歌，模拟播放进度，可收藏、分享给角色。
- 商店：首页（每日好物、限时折扣、上新、榜单、品牌、猜你喜欢）、分类、商品详情（规格/库存/评价）、购物车（按店铺、全选、移入收藏）、结算（优惠券、运费、礼物包装与贺卡）、订单与模拟物流、售后（退款/退货/换货）、衣橱、愿望清单、降价提醒、购物清单、商品对比、购物账单、会员积分、惊喜礼盒。支付用钱包余额（模拟）。
- 外卖：地址管理、16 个分类与排序、搜索、商家详情（营业时间、起送、配送费、满减、评价）、菜品规格（奶茶可选杯型温度冰量糖度小料）、购物车按店结算、优惠券、预约送达、无接触、餐具；订单状态自动推进，有模拟骑手地图、联系商家/骑手、异常反馈、退款、评价；一起点（需 API）、送给朋友、常点清单、饮食账单、深夜食堂。
- 钱包：充值、转账给角色（聊天里出现转账卡片）、向角色收款（角色自己决定转多少）。余额是虚拟的。
- 日历：月视图、新建/编辑/完成日程，联系人生日会自动显示；“让他补充”由角色添加约定。
- 地图：搜索地点，出发后模拟步行导航，可分享位置给角色。
- 浏览器（主屏底部指南针）：搜索会生成一页仿真的结果，可收藏、看最近记录。
- 备忘录：标题、正文、清单、图片；底部笔形按钮“让角色补充”。
- 相机（主屏底部）：拍照后存进相册。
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
 S.contacts.forEach(c=>{S.chats[c.id]=S.chats[c.id]||[]});ensureL();S.schema=SCHEMA}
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
async function delImg(k){if(!k||String(k).startsWith('b:'))return;delete IMG[k];await IDB.del(k)}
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
function preview(m){if(!m)return '';if(m.recalled)return m.from==='me'?'你撤回了一条消息':'对方撤回了一条消息';return {img:'[图片]',loc:'[位置] '+(m.text||''),file:'[文件] '+(m.name||''),card:'['+(m.tag||'卡片')+'] '+(m.title||'')+(m.sub?' · '+m.sub:'')}[m.type]||m.text||''}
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
 $('[data-cam]',L).onclick=e=>{e.stopPropagation();openCamera()};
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
 shop:{n:'商店',ic:'shop'},food:{n:'外卖',ic:'food'},cal:{n:'日历',ic:'cal'},map:{n:'地图',ic:'map'},memo:{n:'备忘录',ic:'memo'},wallet:{n:'钱包',ic:'wallet'},settings:{n:'设置',ic:'sun',go:()=>openApp(3)}};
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
   if(m.type==='img')h+=`<div class="pm ${side} ${nw} ${dim}" data-m="${m.id}"><img src="${pic(m.img)}" alt=""></div>`;
   else if(m.type==='loc')h+=`<div class="card ${side} ${nw} ${dim}" data-m="${m.id}"><div class="ci">${I('map')}</div><div><b>${esc(m.text)}</b><span>位置</span></div></div>`;
   else if(m.type==='card')h+=`<div class="card ${side} ${nw} ${dim}" data-m="${m.id}"><div class="ci">${I(m.ic||'clip')}</div><div><b>${esc(m.title)}</b><span>${esc(m.tag||'')}${m.sub?' · '+esc(m.sub):''}</span></div></div>`;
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
/* ============ LIFE APPS ============ */
Object.assign(ICONS,{
refresh:'<path d="M19 12a7 7 0 1 1-2.1-5M19 4.5V8h-3.5"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',chevd:'<path d="M6 9l6 6 6-6"/>',fwd:'<path d="M9 5l7 7-7 7"/>',
share:'<path d="M14 5l6 6-6 6M20 11H9a5 5 0 0 0-5 5v2"/>',cmt:'<path d="M4 6h16v10H9l-5 4z"/>',prev:'<path d="M18 6L9 12l9 6zM6 6v12"/>',next:'<path d="M6 6l9 6-9 6zM18 6v12"/>',
shuffle:'<path d="M4 7h4l8 10h4M4 17h4l2-2.5M14 9.5L16 7h4"/>',repeat:'<path d="M5 9h12l-3-3M19 15H7l3 3"/>',play:'<path d="M8.5 5.5v13l10-6.5z"/>',pause:'<path d="M9 6v12M15 6v12"/>',
lines:'<path d="M5 7h14M5 12h14M5 17h9"/>',checks:'<circle cx="8" cy="8" r="1"/><path d="M11 8h8M11 16h8"/><circle cx="8" cy="16" r="1"/>',minus:'<path d="M5 12h14"/>',check:'<path d="M5 12l5 5 9-10"/>',
bowl:'<path d="M4 13h16a8 8 0 0 1-16 0z"/><path d="M12 5v4"/>',cup:'<path d="M6 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M17 10h1.5a2 2 0 0 1 0 4H17"/>',salad:'<circle cx="12" cy="12" r="7"/><path d="M8 12h8"/>',cake:'<path d="M5 18l7-13 7 13z"/>',
nav:'<path d="M5 11.5l14-6.5-6.5 14-2-5.5z"/>',grid:'<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>'});
function defL(){return{moments:[],xhs:[],videos:[],photos:[],songs:[],music:{recent:[]},shop:{items:[],banner:null,cart:[]},food:{addr:'',shops:[],cart:[]},orders:[],web:{hist:[],favs:[]},memos:[],events:[],places:[],wallet:{bal:0,tx:[]}}}
function ensureL(){const d=defL();S.L=Object.assign(d,S.L||{});for(const k of ['music','shop','food','web','wallet'])S.L[k]=Object.assign(defL()[k],S.L[k]||{});seedL();zEnsure()}
function seedL(){const L=S.L;if(L.seed1)return;L.seed1=1;const now=Date.now();const M=(a)=>a.map(([name,price,desc])=>({id:uid(),name,price,desc}));
 if(!L.shop.items.length){L.shop.banner=L.shop.banner||{tag:'NEW IN',title:'冬日的白',sub:'基础款 · 满 299 减 30',pic:'b:sweater'};
  L.shop.items=[['纯棉宽松白衬衫',189,'2k+','shirt'],['米白粗针织开衫',329,'860','sweater'],['羊毛混纺针织围巾',159,'1.2k','scarf'],['白瓷马克杯 350ml',58,'3k+','mug'],['无香大豆蜡香薰蜡烛',69,'1.5k','candle'],['纯棉加厚浴巾两条装',89,'5k+','towel'],['华夫格居家拖鞋',49,'2k+','slippers'],['素色帆布托特包',79,'960','tote'],['白色硬壳笔记本 A5',32,'4k+','notebook'],['亚麻书衣',39,'420','book'],['白色信纸一套',25,'780','paper']].map(([name,price,sold,p])=>({id:uid(),name,price,sold,pic:'b:'+p,cid:null,why:'',q:''}))}
 if(!L.food.shops.length){L.food.shops=[
  {name:'一碗清汤',cat:'面食',rating:'4.9',sales:1200,mins:25,tags:['满 30 减 5','免配送费'],pic:'b:food',why:'汤头清淡，加班夜宵常点',menu:M([['清汤面',24,'青菜、溏心蛋'],['葱油拌面',18,'小份'],['番茄牛腩面',32,'慢炖三小时'],['卤蛋',4,'']])},
  {name:'老街手工水饺',cat:'面食',rating:'4.8',sales:2300,mins:30,tags:['满 40 减 8'],pic:'b:dumpling',why:'现包现煮',menu:M([['猪肉白菜水饺 15 只',22,''],['三鲜水饺 15 只',28,'虾仁、韭菜、鸡蛋'],['酸汤水饺',26,'微辣'],['拍黄瓜',10,'']])},
  {name:'小份盖饭',cat:'面食',rating:'4.7',sales:1800,mins:28,tags:['新客立减 6'],pic:'b:rice',why:'一个人吃刚好',menu:M([['红烧牛肉饭',29,'加一只煎蛋'],['照烧鸡腿饭',26,''],['番茄炒蛋饭',18,''],['例汤',5,'']])},
  {name:'安静咖啡',cat:'咖啡',rating:'4.8',sales:860,mins:18,tags:['新客立减 8'],pic:'b:cafe',why:'靠窗位置的那家',menu:M([['拿铁',28,'燕麦奶可选'],['美式',22,''],['生椰拿铁',30,''],['热可可',26,'']])},
  {name:'白日面包房',cat:'甜点',rating:'4.9',sales:640,mins:22,tags:['满 50 减 10'],pic:'b:bakery',why:'早上八点出炉',menu:M([['黄油可颂',16,''],['伯爵奶茶',19,'少糖可选'],['肉桂卷',18,''],['海盐卷',12,'']])},
  {name:'草莓与奶油',cat:'甜点',rating:'4.8',sales:520,mins:26,tags:['免配送费'],pic:'b:cake',why:'',menu:M([['草莓奶油切块',32,''],['巴斯克芝士',28,''],['提拉米苏',30,''],['热牛奶',12,'']])},
  {name:'绿碗轻食',cat:'轻食',rating:'4.7',sales:990,mins:20,tags:['满 35 减 6'],pic:'b:salad',why:'低脂、份量足',menu:M([['鸡胸牛油果沙拉',36,'油醋汁'],['三文鱼波奇饭',42,''],['烤蔬菜碗',29,''],['冷萃茶',12,'']])}
 ].map(x=>Object.assign({id:uid(),cid:null},x))}
 if(!L.videos.length){L.videos=[['海边散步的人','十一点的海，没什么浪。','原声 · 海浪','sea',24000,[['路过','好安静'],['小鱼','想去海边了']]],['一人食日记','下雪天就该吃饺子','原声','dumpling',8600,[['阿冬','醋要多放']]],['白日面包房','今天的可颂出炉了','Slow Afternoon','bakery',3200,[]],['巷子里','白墙、单车、下午三点','原声 · 风','street',5100,[['橘子','这是哪里']]],['房间改造','把房间刷成白色之后','白日梦','window',12000,[]],['周末读书','周日不出门的一天','原声','book',2700,[]]].map(([author,cap,music,p,likes,c],i)=>({id:uid(),cid:null,author,cap,music,pic:'b:'+p,likes,liked:false,comments:c.map(([who,text])=>({who,text})),shares:0,ts:now-i*36e5}))}
 if(!L.xhs.length){L.xhs=[['把房间刷成白色之后，早晨变得很慢','刷墙用了两个周末。现在每天醒来，光是软的。','window','白日',['日常'],2100],['城里最安静的咖啡店，我私藏了','靠窗那张大理石桌，下午三点的光最好。','cafe','咖啡地图',['咖啡'],964],['一人食 · 清汤面','清汤、青菜、一点点辣油。十分钟搞定。','food','林一',['美食'],388],['冬天的白色衣橱','一件白衬衫，一件米白开衫，够穿一整个冬天。','sweater','衣橱小记',['穿搭'],1500],['睡前香薰推荐','无香的大豆蜡，点着只是为了那一点光。','candle','夜读',['好物'],720],['周日不出门书单','三本，适合窝在床上。','book','读书的猫',['读书'],1400]].map(([title,body,p,author,tags,likes],i)=>({id:uid(),title,body,pic:'b:'+p,author,cid:null,follow:false,near:false,tags,likes,liked:false,saved:false,comments:[],ts:now-i*37e5}))}
}

const PICS={sea:'海面与阴天',window:'白色窗边、纱帘和一杯水',cafe:'咖啡与报纸、大理石桌',paper:'一张白纸或文件夹',book:'床上摊开的书和眼镜',food:'一碗清汤面',mug:'窗边水泥台上的马克杯和柠檬',shirt:'叠好的白衬衫',street:'白墙小巷和单车',towel:'叠好的白毛巾',candle:'白色香薰蜡烛',scarf:'灰色针织围巾',notebook:'白色笔记本和笔',slippers:'白色居家拖鞋',tote:'米白帆布包',sweater:'米白针织毛衣',dumpling:'一盘饺子',salad:'鸡肉牛油果沙拉',cake:'草莓奶油蛋糕',rice:'牛肉盖饭',bakery:'可颂和奶茶',burger:'汉堡和炸鸡',hotpot:'一人份火锅',skewers:'烤串',sushi:'握寿司',bibimbap:'石锅拌饭',pasta:'番茄意面',milktea:'珍珠奶茶',fruit:'一碗水果',veggies:'蔬菜鸡蛋牛奶',serum:'精华液瓶',lipstick:'口红和粉饼',perfume:'香水瓶',earbuds:'白色无线耳机',camera:'复古相机',sneakers:'白色运动鞋',lamp:'蘑菇台灯',bedding:'叠好的床品',necklace:'珍珠项链和银戒指',snackbox:'零食礼盒',pens:'几支笔'};
const PICK=Object.keys(PICS);
const CNMON=['一月','二月','三月','四月','五月','六月','七月','八月','九月','十月','十一月','十二月'];
function hash(s){let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)}
function pic(k){if(!k)return '';k=String(k);if(k.startsWith('b:'))return 'img_'+k.slice(2)+'.jpg';return IMG[k]||''}
function bpic(n,seed){n=String(n||'').replace(/^b:/,'').trim().toLowerCase();if(PICS[n])return 'b:'+n;return 'b:'+PICK[hash(seed||n||uid())%PICK.length]}
function bg(k){return `background-image:url('${pic(k)}')`}
const roles=()=>S.contacts.filter(c=>c.kind==='role');
function roleBy(name){const rs=roles();if(!name)return null;name=String(name).trim().replace(/^@/,'');return rs.find(c=>c.name===name)||rs.find(c=>name.includes(c.name)||c.name.includes(name))||null}
function whoName(w){if(w==='me')return S.me.name;const c=C(w);return c?c.name:(w||'')}
function whoMono(w){if(w==='me')return {mono:S.me.mono||S.me.name.slice(0,1)};const c=C(w);return c||{name:String(w||'?')}}
function ago(ts){const d=Date.now()-ts;if(d<6e4)return '刚刚';if(d<36e5)return Math.floor(d/6e4)+' 分钟前';if(d<864e5)return Math.floor(d/36e5)+' 小时前';return fmtTime(ts)}
function money(n){return (Math.round((+n||0)*100)/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}
function knum(n){n=+n||0;if(n>=1e4)return (n/1e4).toFixed(1).replace(/\.0$/,'')+'w';if(n>=1e3)return (n/1e3).toFixed(1).replace(/\.0$/,'')+'k';return String(Math.round(n))}
function ymd(d){d=d||new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function parseJSON(t){if(t==null)return null;t=String(t).replace(/```(?:json)?/gi,'').trim();const tries=[t];const a=t.search(/[\[{]/);
 if(a>=0){const close=t[a]==='['?']':'}';const b=t.lastIndexOf(close);if(b>a)tries.push(t.slice(a,b+1))}
 for(const s of tries){for(const v of [s,s.replace(/,\s*([\]}])/g,'$1')]){try{return JSON.parse(v)}catch(e){}}}return null}
function arr(j,key){if(Array.isArray(j))return j;if(j&&typeof j==='object'){if(key&&Array.isArray(j[key]))return j[key];for(const k in j)if(Array.isArray(j[k]))return j[k]}return null}
const str=(v,n=400)=>String(v==null?'':v).trim().slice(0,n);
function roleBrief(){return roles().map(c=>`- ${c.name}${c.rel?`（和${S.me.name}的关系：${c.rel}）`:''}：${str(c.persona||'未填写人设',260)}${c.memory?'；记忆：'+str(c.memory,160):''}${c.line?'；签名：'+str(c.line,40):''}${c.bday?'；生日：'+c.bday:''}`).join('\n')}
const busy={};
async function gen(task,ask,{max=1500,temp=.95,quiet=false,needRoles=true}={}){
 if(!apiReady()){toast('请先在 设置 → API 中连接');return null}
 if(needRoles&&!roles().length){toast('先在 通信 里新建一个角色');return null}
 if(busy[task]){toast('正在生成，请稍等…',1200);return null}
 busy[task]=true;refreshLife();if(!quiet)toast('正在生成…',1600);
 const sys=`【任务:${task}】你在为一个叫 zolie. 的角色扮演“私人手机”应用生成内容。手机主人叫「${S.me.name}」。${roles().length?`以下是 ${S.me.name} 创建的角色，内容要贴合他们的人设、口吻和生活：\n${roleBrief()}`:''}\n现在时间 ${new Date().toLocaleString('zh-CN',{hour12:false})}。\n可用的配图名（只能从中选一个英文名，都是风景或物品照片，没有人物）：${PICK.map(k=>k+'='+PICS[k]).join('；')}。\n只输出严格的 JSON，不要代码块标记，不要任何解释。中文自然、具体、生活化，不要套话。`;
 try{const out=await chatAPI([{role:'system',content:sys},{role:'user',content:ask}],{max,temp,timeout:90000});const j=parseJSON(out);if(j==null)throw new Error('格式不对，再试一次');return j}
 catch(e){toast(e.message==='noapi'?'请先在 设置 → API 中连接':'生成失败：'+e.message,3000);return null}
 finally{delete busy[task];setTimeout(refreshLife,0)}}
function refreshLife(){stack.forEach(p=>{if(p.lr)p.lr()})}
function keepScroll(e,fn){const sc=$$('[data-sc]',e).map(s=>[s.scrollTop,s.scrollLeft]);fn();$$('[data-sc]',e).forEach((s,i)=>{if(sc[i]){s.scrollTop=sc[i][0];s.scrollLeft=sc[i][1]}})}
function lifeOpen(render){const W=$('#win');if(!W.classList.contains('on')){tabIdx=0;curChat=null;stack.splice(0).forEach(p=>p.el.remove());renderWin();W.classList.add('on')}else{stack.splice(0).forEach(p=>p.el.remove());curChat=null}
 closeAllSheets();const e=el('<div class="push on lp"></div>');W.appendChild(e);const p={el:e,root:true};p.lr=()=>keepScroll(e,()=>render(e,p));stack.push(p);render(e,p);bringHiTop();return p}
function lifePush(render,opts={}){const W=$('#win');const e=el('<div class="push lp"></div>');W.appendChild(e);const p={el:e,...opts};p.lr=()=>keepScroll(e,()=>render(e,p));stack.push(p);render(e,p);bringHiTop();
 requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add('on')));return p}
function appHead(cap,title,right=''){return `${SB()}<div class="tbk"><div class="bkb tap" data-closeapp>${I('back')}<span>主屏</span></div></div><div class="ttl"><div><div class="cap" style="margin-bottom:6px">${cap}</div><h1>${title}</h1></div><div class="tr">${right}</div></div>`}
function subHead(cap,right=''){return `${SB()}<div class="hdr"><div class="ib" data-back>${I('back')}</div><span class="cap">${cap}</span><div class="tr">${right||'<div style="width:40px"></div>'}</div></div>`}
function bindHead(E){const b=$('[data-closeapp]',E);if(b)b.onclick=closeApp;const k=$('[data-back]',E);if(k)k.onclick=pop}
function emptyGen(cap,line,btn,task,btn2){return `<div class="empty le"><div class="cap">${cap}</div><div class="ns">${line}</div><div class="lebt">${btn2?`<div class="btn o s" data-gen2>${btn2}</div>`:''}${btn?`<div class="btn d s" data-gen>${busy[task]?'生成中…':btn}</div>`:''}</div></div>`}
function on(E,sel,fn){const n=$(sel,E);if(n)n.onclick=fn;return n}
function pickRole(title,fn){const rs=roles();if(!rs.length){toast('先在 通信 里新建一个角色');return}if(rs.length===1){fn(rs[0]);return}actions(rs.map(c=>({t:c.name,ic:'user',fn:()=>fn(c)})),title)}
function sendCard(cid,card,reply=true){addMsg(cid,Object.assign({from:'me',type:'card'},card));if(reply&&apiReady())requestReply(cid)}
function names(list){return (Array.isArray(list)?list:[]).map(n=>{const c=roleBy(n);return c?c.name:null}).filter((v,i,a)=>v&&a.indexOf(v)===i)}
function cmts(list,max=6){return (Array.isArray(list)?list:[]).slice(0,max).map(c=>({who:(roleBy(c&&c.who)||{}).name||str(c&&c.who,16)||'路人',text:str(c&&c.text,140)})).filter(c=>c.text)}
function input1(cap,title,ph,okT,fn){form({cap,title,okT,fields:[{k:'v',label:title,ph,type:'area',rows:3}],onok:v=>{if(!v.v){toast('写点什么吧',1200);return false}fn(v.v)}})}
function addPhoto(k,by,src,cap,ts){S.L.photos.unshift({id:uid(),img:k,ts:ts||Date.now(),fav:false,by:by||'me',src:src||'upload',cap:cap||''});save()}
function picViewer(k,cap){viewImg(pic(k))}

/* ---- 朋友圈 ---- */
function openMoments(){lifeOpen(rMoments)}
function mPost(m){const me=S.me.name;const pics=(m.pics||[]).slice(0,9);const likes=(m.likes||[]).concat(m.liked?[me]:[]);
 return `<div class="post" data-id="${m.id}">${mono(whoMono(m.who),'pav')}<div class="pb"><b class="pn">${esc(whoName(m.who))}</b><div class="pt">${ago(m.ts)}${m.loc?' · '+esc(m.loc):''}</div>${m.text?`<div class="px">${esc(m.text)}</div>`:''}
 ${pics.length?`<div class="pgr n${Math.min(pics.length,3)}">${pics.map(k=>`<div class="photo" data-pic="${esc(k)}" style="${bg(k)}"></div>`).join('')}</div>`:''}
 <div class="pa"><span data-like class="${m.liked?'on':''}">${I('heart')}${esc(likes.join('、')||'赞')}</span><span data-cmt>${I('cmt')}${(m.comments||[]).length||'评论'}</span>${busy['mr'+m.id]?'<span class="g">正在回复…</span>':''}</div>
 ${(m.comments||[]).length?`<div class="pc">${m.comments.map(c=>`<div><b>${esc(c.who)}</b>${c.to?` 回复 <b>${esc(c.to)}</b>`:''}：${esc(c.text)}</div>`).join('')}</div>`:''}</div></div>`}
function rMoments(E){const L=S.L.moments;
 E.innerHTML=appHead('moments','朋友圈',`<div class="ib" data-gen3>${I('refresh')}</div><div class="ib" data-post>${I('camera')}</div>`)+`<div class="scroll lsc" data-sc>${L.length?L.map(mPost).join(''):emptyGen('moments','这里还很安静。<br>让他们发几条朋友圈吧。','让他们发几条','moments','自己发一条')}<div class="lend"></div></div>`;
 bindHead(E);on(E,'[data-gen3]',genMoments);on(E,'[data-gen]',genMoments);on(E,'[data-gen2]',postMoment);
 on(E,'[data-post]',()=>actions([{t:'发一条朋友圈',ic:'edit',fn:postMoment},{t:'让他们发几条',ic:'refresh',fn:genMoments}],'朋友圈'));
 $$('.post',E).forEach(n=>{const m=L.find(x=>x.id===n.dataset.id);if(!m)return;
  longPress(n,()=>actions([{t:'删除这条朋友圈',ic:'trash',dz:true,fn:()=>{S.L.moments=S.L.moments.filter(x=>x!==m);save();refreshLife()}}]));
  $('[data-like]',n).onclick=()=>{m.liked=!m.liked;save();refreshLife()};
  $('[data-cmt]',n).onclick=()=>input1('comment','写评论','说点什么…','发送',t=>{m.comments=m.comments||[];m.comments.push({who:S.me.name,text:t});save();refreshLife();momentReply(m,t)});
  $$('[data-pic]',n).forEach(p=>p.onclick=()=>picViewer(p.dataset.pic))})}
async function genMoments(){const j=await gen('moments',`生成 3 条角色们最近发的朋友圈，按时间从新到旧。返回 JSON 数组，每项：{"who":"角色名","text":"朋友圈正文，口语，1-3 句","pics":["配图名"，0-3 个],"loc":"地点，可空","minutes_ago":数字,"likes":["点赞的其他角色名"],"comments":[{"who":"角色名","text":"评论"}]}。点赞和评论只能来自上面的角色，可以为空。`);
 const a=arr(j,'moments');if(!a||!a.length)return;const now=Date.now();
 const items=a.slice(0,6).map((x,i)=>{const c=roleBy(x.who)||roles()[i%roles().length];return{id:uid(),who:c.id,text:str(x.text,300),pics:(Array.isArray(x.pics)?x.pics:[]).slice(0,4).map((p,k)=>bpic(p,x.text+k)),loc:str(x.loc,20),ts:now-Math.max(1,Math.min(2880,+x.minutes_ago||(i+1)*25))*6e4,likes:names(x.likes),liked:false,comments:cmts(x.comments)}});
 S.L.moments=items.concat(S.L.moments).sort((a,b)=>b.ts-a.ts).slice(0,80);save();refreshLife();toast('有 '+items.length+' 条新动态',1400)}
function postMoment(){const pics=[];const s=openSheet(`<div class="sh"><div class="cap">new moment</div><div class="ns">发一条朋友圈</div></div><div class="sc pad24"><div class="fld"><textarea data-t rows="4" placeholder="这一刻的想法…"></textarea></div><div class="pick" data-pk></div><div class="fld"><label>位置 · 可不填</label><input data-l placeholder="比如：海边"></div></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>发表</div></div>`,{onclose:()=>{if(!s.done)pics.forEach(delImg)}});
 const paint=()=>{$('[data-pk]',s).innerHTML=pics.map((k,i)=>`<div class="photo" style="${bg(k)}" data-i="${i}"></div>`).join('')+(pics.length<3?`<div class="add" data-add>${I('plus','stroke:#bbb')}</div>`:'');
  on(s,'[data-add]',async()=>{const f=await pickFile('image/*');if(!f)return;pics.push(await putImg(await fileToImg(f,1200)));paint()});
  $$('[data-i]',s).forEach(d=>d.onclick=()=>{delImg(pics.splice(+d.dataset.i,1)[0]);paint()})};paint();
 $('[data-x]',s).onclick=closeSheet;
 $('[data-ok]',s).onclick=()=>{const t=$('[data-t]',s).value.trim();if(!t&&!pics.length){toast('写点什么，或者放一张照片');return}s.done=true;
  const m={id:uid(),who:'me',text:t,pics:pics.slice(),loc:$('[data-l]',s).value.trim(),ts:Date.now(),likes:[],liked:false,comments:[]};pics.forEach(k=>addPhoto(k,'me','moments',t));S.L.moments.unshift(m);save();closeSheet();refreshLife();momentReact(m)}}
async function momentReact(m){if(!apiReady()||!roles().length)return;
 const j=await gen('mr'+m.id,`${S.me.name} 刚发了一条朋友圈：「${m.text||'（只有照片）'}」${m.pics.length?`，配了 ${m.pics.length} 张照片`:''}${m.loc?'，位置：'+m.loc:''}。让 1-3 个角色给出反应。返回 JSON：{"likes":["点赞的角色名"],"comments":[{"who":"角色名","text":"评论，口语、简短"}]}`,{quiet:true,max:500});
 if(!j)return;m.likes=names(j.likes);m.comments=(m.comments||[]).concat(cmts(j.comments));save();refreshLife()}
async function momentReply(m,t){const author=m.who==='me'?roleBy(((m.comments||[]).filter(c=>c.who!==S.me.name).slice(-1)[0]||{}).who):C(m.who);if(!author||!apiReady())return;
 const j=await gen('mr'+m.id,`朋友圈：${whoName(m.who)} 发的「${m.text}」。${S.me.name} 刚刚在评论里说：「${t}」。请以「${author.name}」的身份回复这条评论。返回 JSON：{"text":"回复，口语、简短"}`,{quiet:true,max:300});
 if(!j||!j.text)return;m.comments.push({who:author.name,to:S.me.name,text:str(j.text,140)});save();refreshLife()}

/* ---- 小红书 ---- */
let xTab='disc',xChip='推荐',xQ='',xSearch=false;
function openXhs(){lifeOpen(rXhs)}
function xList(){let L=S.L.xhs;if(xTab==='follow')L=L.filter(n=>n.follow||n.cid);if(xTab==='near')L=L.filter(n=>n.near);
 if(xChip!=='推荐')L=L.filter(n=>(n.tags||[]).includes(xChip));if(xQ){const q=xQ.toLowerCase();L=L.filter(n=>(n.title+n.body+n.author+(n.tags||[]).join(' ')).toLowerCase().includes(q))}return L}
function xCard(n){const r=[1.33,1,1.22,1.1][hash(n.id)%4];return `<div class="xn" data-id="${n.id}"><div class="photo" style="${bg(n.pic)};aspect-ratio:1/${r}"></div><div class="xt">${esc(n.title)}</div><div class="xm">${mono(n.cid?whoMono(n.cid):{name:n.author},'xav')}<span class="xa">${esc(n.cid?whoName(n.cid):n.author)}</span><span class="xl ${n.liked?'on':''}">${I('heart')}${knum((n.likes||0)+(n.liked?1:0))}</span></div></div>`}
function rXhs(E){const all=S.L.xhs;const tags=[];all.forEach(n=>(n.tags||[]).forEach(t=>{if(t&&!tags.includes(t))tags.push(t)}));const L=xList();
 const cols=[[],[]],h=[0,0];L.forEach(n=>{const i=h[0]<=h[1]?0:1;cols[i].push(n);h[i]+=[1.33,1,1.22,1.1][hash(n.id)%4]+.5});
 E.innerHTML=`${SB()}<div class="xtop"><div class="ib" data-closeapp>${I('back')}</div><div class="seg">${[['follow','关注'],['disc','发现'],['near','附近']].map(t=>`<span class="${xTab===t[0]?'on':''}" data-xt="${t[0]}">${t[1]}</span>`).join('')}</div><div style="display:flex"><div class="ib" data-s>${I('search')}</div><div class="ib" data-menu>${I('menu')}</div></div></div>
 ${xSearch?`<div class="search" style="margin-top:4px">${I('search')}<input data-q placeholder="搜索笔记，回车" value="${esc(xQ)}" enterkeyhint="search"></div>`:''}
 <div class="chips hx" data-sc>${['推荐',...tags.slice(0,10)].map(t=>`<span class="chip ${xChip===t?'on':''}" data-chip="${esc(t)}">${esc(t)}</span>`).join('')}</div>
 <div class="scroll lsc" data-sc>${L.length?`<div class="xg">${cols.map(c=>`<div class="xc">${c.map(xCard).join('')}</div>`).join('')}</div>${busy.xhs?'':`<div class="more" data-more>${xQ?'搜「'+esc(xQ)+'」更多笔记':'换一批 · 再看几篇'}</div>`}`:
  all.length?`<div class="empty le"><div class="cap">nothing here</div><div class="ns">${xQ?'没有找到「'+esc(xQ)+'」。':'这里还没有笔记。'}</div><div class="lebt"><div class="btn d s" data-gen>${busy.xhs?'生成中…':xQ?'搜索相关笔记':'生成几篇'}</div></div></div>`:emptyGen('notes','还没有笔记。<br>看看他们最近在分享什么。','生成几篇笔记','xhs','自己发一篇')}<div class="lend"></div></div>`;
 on(E,'[data-closeapp]',closeApp);
 $$('[data-xt]',E).forEach(s=>s.onclick=()=>{xTab=s.dataset.xt;refreshLife()});
 $$('[data-chip]',E).forEach(s=>s.onclick=()=>{xChip=s.dataset.chip;refreshLife()});
 on(E,'[data-s]',()=>{xSearch=!xSearch;if(!xSearch)xQ='';refreshLife();const q=$('[data-q]',E);if(q)q.focus()});
 const q=$('[data-q]',E);if(q){q.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){xQ=q.value.trim();refreshLife();q.blur()}}}
 const g=()=>genXhs(xQ);on(E,'[data-gen]',g);on(E,'[data-more]',g);on(E,'[data-gen2]',postNote);
 on(E,'[data-menu]',()=>actions([{t:'发一篇笔记',ic:'edit',fn:postNote},{t:'生成几篇笔记',ic:'refresh',fn:()=>genXhs('')}],'小红书'));
 $$('.xn',E).forEach(c=>{const n=all.find(x=>x.id===c.dataset.id);c.onclick=()=>openNote(n.id);longPress(c,()=>actions([{t:'删除这篇笔记',ic:'trash',dz:true,fn:()=>{S.L.xhs=S.L.xhs.filter(x=>x!==n);if(n.pic&&!n.pic.startsWith('b:')&&!S.L.photos.some(p=>p.img===n.pic))delImg(n.pic);save();refreshLife()}}]))})}
async function genXhs(q){const j=await gen('xhs',`生成 6 篇小红书笔记。约一半是上面角色自己发的（author 用角色名，follow 为 true），其余是陌生博主（起一个自然的昵称，follow 为 false），内容都和角色们的生活、兴趣或他们会刷到的东西有关。${q?`都要围绕搜索词「${q}」。`:''}其中 1-2 篇是附近的店或地方（near 为 true）。返回 JSON 数组：{"title":"标题，18 字内","body":"正文 2-5 句，可带 emoji 以外的自然口吻","pic":"配图名","author":"名字","follow":true,"near":false,"tags":["标签 1-2 个，两三个字"],"likes":数字,"comments":[{"who":"名字","text":"评论"}]}`,{max:2000});
 const a=arr(j,'notes');if(!a||!a.length)return;const now=Date.now();
 const items=a.slice(0,8).map((x,i)=>{const c=roleBy(x.author);return{id:uid(),title:str(x.title,40)||'无题',body:str(x.body,600),pic:bpic(x.pic,x.title),author:c?c.name:(str(x.author,16)||'路人'),cid:c?c.id:null,follow:!!c||!!x.follow,near:!!x.near,tags:(Array.isArray(x.tags)?x.tags:[]).map(t=>str(t,6).replace(/^#/,'')).filter(Boolean).slice(0,3),likes:Math.max(0,Math.round(+x.likes||0)),liked:false,saved:false,comments:cmts(x.comments),ts:now-i*37e5}});
 S.L.xhs=items.concat(S.L.xhs).slice(0,120);save();refreshLife();toast('刷到 '+items.length+' 篇新笔记',1400)}
function postNote(){let k=null;const s=openSheet(`<div class="sh"><div class="cap">new note</div><div class="ns">发一篇笔记</div></div><div class="sc pad24"><div class="pick" data-pk></div><div class="fld"><label>标题</label><input data-ti placeholder="写个标题" maxlength="30"></div><div class="fld"><label>正文</label><textarea data-b rows="4" placeholder="分享一点今天的小事…"></textarea></div><div class="fld"><label>标签 · 空格分开</label><input data-tg placeholder="日常 咖啡"></div></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>发布</div></div>`,{onclose:()=>{if(!s.done&&k)delImg(k)}});
 const paint=()=>{$('[data-pk]',s).innerHTML=k?`<div class="photo" style="${bg(k)}" data-rm></div>`:`<div class="add" data-add>${I('plus','stroke:#bbb')}</div>`;on(s,'[data-add]',async()=>{const f=await pickFile('image/*');if(!f)return;k=await putImg(await fileToImg(f,1200));paint()});on(s,'[data-rm]',()=>{delImg(k);k=null;paint()})};paint();
 $('[data-x]',s).onclick=closeSheet;
 $('[data-ok]',s).onclick=()=>{const t=$('[data-ti]',s).value.trim(),b=$('[data-b]',s).value.trim();if(!t){toast('写个标题吧');return}if(!k){toast('放一张照片吧');return}s.done=true;
  S.L.xhs.unshift({id:uid(),title:t,body:b,pic:k,author:S.me.name,cid:'me',follow:true,near:false,tags:$('[data-tg]',s).value.trim().split(/\s+/).filter(Boolean).slice(0,3),likes:0,liked:false,saved:false,comments:[],ts:Date.now()});
  addPhoto(k,'me','notes',t);save();closeSheet();refreshLife();toast('已发布')}}
function openNote(id){lifePush((E)=>{const n=S.L.xhs.find(x=>x.id===id);if(!n){pop();return}const au=n.cid?whoMono(n.cid):{name:n.author};
 E.innerHTML=`${SB()}<div class="hdr"><div class="ib" data-back>${I('back')}</div><div class="xau">${mono(au,'xav2')}<b>${esc(n.cid?whoName(n.cid):n.author)}</b></div><div class="ib" data-share>${I('share')}</div></div>
 <div class="scroll" data-sc style="flex:1"><div class="photo xph" style="${bg(n.pic)}" data-pic></div><div class="pad24"><div class="ns xtt">${esc(n.title)}</div><div class="xbd">${esc(n.body)}</div>
 ${(n.tags||[]).length?`<div class="xtags">${n.tags.map(t=>'#'+esc(t)).join(' ')}</div>`:''}<div class="cap" style="margin:14px 0 4px">${fmtTime(n.ts)}${n.near?' · 附近':''}</div>
 <div class="cap" style="margin:22px 0 6px">共 ${(n.comments||[]).length} 条评论${busy['xr'+id]?' · 正在回复…':''}</div>${(n.comments||[]).map(c=>`<div class="xcm">${mono({name:c.who},'xav')}<div><b>${esc(c.who)}</b>${c.to?` 回复 ${esc(c.to)}`:''}<div>${esc(c.text)}</div></div></div>`).join('')||'<div class="g" style="font-size:13px;padding:8px 0">还没有评论。</div>'}</div><div style="height:30px"></div></div>
 <div class="xbar"><div class="xin" data-cm>说点什么…</div><span data-like class="${n.liked?'on':''}">${I('heart')}${knum((n.likes||0)+(n.liked?1:0))}</span><span data-save class="${n.saved?'on':''}">${I('star')}${n.saved?'已收藏':'收藏'}</span></div>`;
 bindHead(E);on(E,'[data-pic]',()=>picViewer(n.pic));
 on(E,'[data-like]',()=>{n.liked=!n.liked;save();refreshLife()});on(E,'[data-save]',()=>{n.saved=!n.saved;save();refreshLife();toast(n.saved?'已收藏':'已取消收藏',1000)});
 on(E,'[data-share]',()=>pickRole('分享给',c=>{sendCard(c.id,{ic:'note',tag:'笔记',title:n.title,sub:'小红书 · '+(n.cid?whoName(n.cid):n.author)});toast('已分享给 '+c.name)}));
 on(E,'[data-cm]',()=>input1('comment','写评论','说点什么…','发送',async t=>{n.comments=n.comments||[];n.comments.push({who:S.me.name,text:t});save();refreshLife();
  const au2=n.cid&&n.cid!=='me'?C(n.cid):null;if(!au2||!apiReady())return;
  const j=await gen('xr'+id,`小红书笔记《${n.title}》：${n.body}\n${S.me.name} 在评论里说：「${t}」。请以作者「${au2.name}」的身份回复。返回 JSON：{"text":"回复，简短口语"}`,{quiet:true,max:300});
  if(j&&j.text){n.comments.push({who:au2.name,to:S.me.name,text:str(j.text,140)});save();refreshLife()}}))})}

/* ---- 短视频 ---- */
let vTab='rec',vWho=null;
function openVideo(){vWho=null;lifeOpen(rVideo)}
function vList(){let L=S.L.videos;if(vTab==='follow')L=L.filter(v=>v.cid&&v.cid!=='me');if(vWho)L=L.filter(v=>v.cid===vWho);return L}
function vAuthor(v){return v.cid?whoName(v.cid):v.author}
function vCard(v){return `<div class="vcard photo" data-id="${v.id}" style="${bg(v.pic)}"><div class="vsh"></div>
 <div class="vrail"><div data-av>${mono(v.cid?whoMono(v.cid):{name:v.author},'vav')}</div><div data-like class="${v.liked?'on':''}">${I('heart')}<span>${knum((v.likes||0)+(v.liked?1:0))}</span></div><div data-cmt>${I('cmt')}<span>${knum((v.comments||[]).length)}</span></div><div data-share>${I('share')}<span>分享</span></div></div>
 <div class="vtx"><b>@${esc(vAuthor(v))}</b><div>${esc(v.cap)}</div><span>♪ ${esc(v.music||'原声')}</span></div><div class="vpr"><i></i></div></div>`}
function rVideo(E){const L=vList();
 E.innerHTML=`${SB()}<div class="vtop"><div class="ib" data-closeapp>${I('back')}</div><div class="seg">${[['follow','关注'],['rec','推荐']].map(t=>`<span class="${vTab===t[0]?'on':''}" data-vt="${t[0]}">${t[1]}</span>`).join('')}</div><div class="ib" data-gen3>${busy.video?'<span class="spin"></span>':I('refresh')}</div></div>
 ${vWho?`<div class="chips" style="padding-top:0"><span class="chip on" data-unwho>只看 ${esc(whoName(vWho))} ×</span></div>`:''}
 <div class="vfeed" data-sc>${L.length?L.map(vCard).join(''):emptyGen('videos',S.L.videos.length?'这里还没有视频。':'还没有视频。<br>看看他们最近拍了什么。','刷几条视频','video','自己发一条')}</div>
 <div class="vbar"><div data-vb="home" class="${vTab!=='follow'&&!vWho?'on':''}">首页</div><div data-vb="fr">朋友</div><div data-vb="add"><span class="vplus">${I('plus','stroke:#fff;width:18px;height:18px')}</span></div><div data-vb="msg">消息</div><div data-vb="me">我</div></div>`;
 on(E,'[data-closeapp]',closeApp);on(E,'[data-gen3]',genVideos);on(E,'[data-gen]',genVideos);on(E,'[data-gen2]',postVideo);on(E,'[data-unwho]',()=>{vWho=null;refreshLife()});
 $$('[data-vt]',E).forEach(s=>s.onclick=()=>{vTab=s.dataset.vt;vWho=null;refreshLife();const f=$('.vfeed',E);if(f)f.scrollTop=0});
 $$('[data-vb]',E).forEach(b=>b.onclick=()=>({home:()=>{vTab='rec';vWho=null;refreshLife();$('.vfeed',E).scrollTop=0},fr:vFriends,add:postVideo,msg:vMsgs,me:vMe})[b.dataset.vb]());
 $$('.vcard',E).forEach(c=>{const v=S.L.videos.find(x=>x.id===c.dataset.id);if(!v)return;
  longPress(c,()=>actions([{t:'删除这条视频',ic:'trash',dz:true,fn:()=>{S.L.videos=S.L.videos.filter(x=>x!==v);save();refreshLife()}}]));
  $('[data-like]',c).onclick=()=>{v.liked=!v.liked;save();refreshLife()};
  $('[data-av]',c).onclick=()=>{if(v.cid&&v.cid!=='me'){vWho=v.cid;refreshLife();$('.vfeed',E).scrollTop=0}else if(v.cid==='me')vMe()};
  $('[data-cmt]',c).onclick=()=>vComments(v.id);
  $('[data-share]',c).onclick=()=>pickRole('分享给',r=>{v.shares=(v.shares||0)+1;save();sendCard(r.id,{ic:'video',tag:'视频',title:v.cap||'一条视频',sub:'@'+vAuthor(v)});toast('已分享给 '+r.name)})})}
async function genVideos(){const j=await gen('video',`生成 4 条短视频（只拍风景、物品、街道、食物，不出现人脸），大部分是上面角色发的，也可以有 1 条陌生博主的。返回 JSON 数组：{"who":"角色名或博主昵称","cap":"视频文案，一句","music":"配乐，如 原声 · 海浪","pic":"配图名","likes":数字,"comments":[{"who":"名字","text":"评论"}]}`,{max:1500});
 const a=arr(j,'videos');if(!a||!a.length)return;const now=Date.now();
 const items=a.slice(0,6).map((x,i)=>{const c=roleBy(x.who);return{id:uid(),cid:c?c.id:null,author:c?c.name:(str(x.who,16)||'路人'),cap:str(x.cap,120),music:str(x.music,30)||'原声',pic:bpic(x.pic,x.cap),likes:Math.max(0,Math.round(+x.likes||0)),liked:false,comments:cmts(x.comments,8),shares:0,ts:now-i*6e5}});
 S.L.videos=items.concat(S.L.videos).slice(0,80);save();refreshLife();toast('刷到 '+items.length+' 条新视频',1400)}
function postVideo(){let k=null;const s=openSheet(`<div class="sh"><div class="cap">new video</div><div class="ns">发一条视频</div></div><div class="sc pad24"><div class="pick" data-pk></div><div class="fld"><label>文案</label><input data-c placeholder="这一刻…"></div><div class="fld"><label>配乐</label><input data-m placeholder="原声"></div></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>发布</div></div>`,{onclose:()=>{if(!s.done&&k)delImg(k)}});
 const paint=()=>{$('[data-pk]',s).innerHTML=k?`<div class="photo" style="${bg(k)}" data-rm></div>`:`<div class="add" data-add>${I('plus','stroke:#bbb')}</div><div class="g" style="font-size:12px;align-self:center">选一张封面画面</div>`;on(s,'[data-add]',async()=>{const f=await pickFile('image/*');if(!f)return;k=await putImg(await fileToImg(f,1200));paint()});on(s,'[data-rm]',()=>{delImg(k);k=null;paint()})};paint();
 $('[data-x]',s).onclick=closeSheet;
 $('[data-ok]',s).onclick=async()=>{if(!k){toast('先选一张画面');return}s.done=true;const v={id:uid(),cid:'me',author:S.me.name,cap:$('[data-c]',s).value.trim(),music:$('[data-m]',s).value.trim()||'原声',pic:k,likes:0,liked:false,comments:[],shares:0,ts:Date.now()};
  S.L.videos.unshift(v);addPhoto(k,'me','video',v.cap);save();closeSheet();vTab='rec';vWho=null;refreshLife();
  if(apiReady()&&roles().length){const j=await gen('vr'+v.id,`${S.me.name} 发了一条短视频，文案「${v.cap||'（没有文案）'}」。让 1-3 个角色点赞、评论。返回 JSON：{"likes":数字,"comments":[{"who":"角色名","text":"评论，简短口语"}]}`,{quiet:true,max:500});
   if(j){v.likes=Math.max(0,Math.round(+j.likes||names(j.likes).length||1));v.comments=v.comments.concat(cmts(j.comments));save();refreshLife()}}}}
function vComments(id){const v=S.L.videos.find(x=>x.id===id);if(!v)return;
 const s=openSheet(`<div class="sh"><div class="cap">comments · ${(v.comments||[]).length}</div></div><div class="sc pad24" data-l></div><div class="ft"><div class="search" style="margin:0;flex:1"><input data-in placeholder="说点什么…" enterkeyhint="send"></div><div class="btn d s" data-ok style="height:38px">发送</div></div>`);
 const paint=()=>{$('[data-l]',s).innerHTML=(v.comments||[]).map(c=>`<div class="xcm">${mono({name:c.who},'xav')}<div><b>${esc(c.who)}</b>${c.to?` 回复 ${esc(c.to)}`:''}<div>${esc(c.text)}</div></div></div>`).join('')||'<div class="g" style="font-size:13px;padding:10px 0 20px">还没有评论，来说第一句。</div>';$('.cap',s).textContent='comments · '+(v.comments||[]).length};paint();
 const send=async()=>{const i=$('[data-in]',s);const t=i.value.trim();if(!t)return;i.value='';v.comments=v.comments||[];v.comments.push({who:S.me.name,text:t});save();paint();refreshLife();
  const au=v.cid&&v.cid!=='me'?C(v.cid):roleBy(((v.comments||[]).filter(c=>c.who!==S.me.name).slice(-1)[0]||{}).who);if(!au||!apiReady())return;
  const j=await gen('vr'+id,`短视频「${v.cap}」（作者 ${vAuthor(v)}）。${S.me.name} 评论：「${t}」。请以「${au.name}」的身份回复。返回 JSON：{"text":"回复，简短口语"}`,{quiet:true,max:300});
  if(j&&j.text){v.comments.push({who:au.name,to:S.me.name,text:str(j.text,140)});save();paint();refreshLife()}};
 $('[data-ok]',s).onclick=send;$('[data-in]',s).onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)send()}}
function vFriends(){lifePush(E=>{const rs=roles();E.innerHTML=subHead('friends')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns" style="font-size:28px;margin:6px 0 10px">朋友</div></div>${rs.length?`<div class="lst">${rs.map(c=>{const vs=S.L.videos.filter(v=>v.cid===c.id);return `<div class="li" data-c="${c.id}">${mono(c,'av')}<div class="tx"><b>${esc(c.name)}</b><span>${vs.length?vs.length+' 条视频 · '+esc(vs[0].cap):'还没有发过视频'}</span></div></div>`}).join('')}</div>`:'<div class="empty"><div class="cap">friends</div><div class="ns">还没有角色。</div></div>'}</div>`;
 bindHead(E);$$('[data-c]',E).forEach(r=>r.onclick=()=>{vWho=r.dataset.c;pop();refreshLife()})})}
function vMsgs(){lifePush(E=>{const items=[];S.L.videos.forEach(v=>(v.comments||[]).forEach(c=>{if(c.who!==S.me.name&&(v.cid==='me'||c.to===S.me.name))items.push({v,c})}));items.reverse();
 E.innerHTML=subHead('messages')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns" style="font-size:28px;margin:6px 0 10px">消息</div></div>${items.length?`<div class="lst">${items.map(o=>`<div class="li" data-v="${o.v.id}">${mono({name:o.c.who},'av')}<div class="tx"><b>${esc(o.c.who)}</b><span>${o.c.to?'回复了你：':'评论了你的视频：'}${esc(o.c.text)}</span></div><div class="photo vth" style="${bg(o.v.pic)}"></div></div>`).join('')}</div>`:'<div class="empty"><div class="cap">quiet</div><div class="ns">还没有新消息。<br>发一条视频，或者去评论区说说话。</div></div>'}</div>`;
 bindHead(E);$$('[data-v]',E).forEach(r=>r.onclick=()=>vComments(r.dataset.v))})}
function vMe(){let tab='mine';lifePush(E=>{const mine=S.L.videos.filter(v=>v.cid==='me'),liked=S.L.videos.filter(v=>v.liked);const L=tab==='mine'?mine:liked;
 E.innerHTML=subHead('me')+`<div class="scroll" data-sc style="flex:1"><div style="display:flex;flex-direction:column;align-items:center;padding:10px 0 16px">${mono(whoMono('me'),'',"width:76px;height:76px;font-size:30px")}<div class="ns" style="font-size:22px;margin-top:12px">${esc(S.me.name)}</div><div class="g" style="font-size:12px;margin-top:4px">获赞 ${knum(mine.reduce((n,v)=>n+(v.likes||0)+(v.liked?1:0),0))} · 作品 ${mine.length}</div></div>
 <div class="seg ul">${[['mine','作品'],['liked','喜欢']].map(t=>`<span class="${tab===t[0]?'on':''}" data-t="${t[0]}">${t[1]}</span>`).join('')}</div>
 ${L.length?`<div class="vgrid">${L.map(v=>`<div class="photo" style="${bg(v.pic)}" data-v="${v.id}"><span>${I('heart','stroke:#fff;width:12px;height:12px')}${knum((v.likes||0)+(v.liked?1:0))}</span></div>`).join('')}</div>`:`<div class="empty"><div class="ns">${tab==='mine'?'还没有作品。':'还没有喜欢的视频。'}</div>${tab==='mine'?'<div class="lebt"><div class="btn d s" data-post>发一条</div></div>':''}</div>`}</div>`;
 bindHead(E);$$('[data-t]',E).forEach(s=>s.onclick=()=>{tab=s.dataset.t;refreshLife()});on(E,'[data-post]',()=>{pop();postVideo()});
 $$('[data-v]',E).forEach(d=>d.onclick=()=>{const id=d.dataset.v;pop();vTab='rec';vWho=null;refreshLife();setTimeout(()=>{const c=$(`#win .vcard[data-id="${id}"]`);if(c)c.scrollIntoView({block:'center'})},50)})})}

/* ---- 相册 ---- */
let alTab='all',alSel=null;
function openAlbum(){alSel=null;lifeOpen(rAlbum)}
function dayLabel(ts){const d=new Date(ts),n=new Date();const md=`${d.getMonth()+1} 月 ${d.getDate()} 日`;if(d.toDateString()===n.toDateString())return '今天 · '+md;const y=new Date(n);y.setDate(n.getDate()-1);if(d.toDateString()===y.toDateString())return '昨天 · '+md;if(n-d<6*864e5)return '周'+WK[d.getDay()]+' · '+md;return (d.getFullYear()!==n.getFullYear()?d.getFullYear()+' 年 ':'')+md}
function alGrid(L){const g=[];L.forEach(p=>{const k=new Date(p.ts).toDateString();let last=g[g.length-1];if(!last||last.k!==k){last={k,ts:p.ts,a:[]};g.push(last)}last.a.push(p)});
 return g.map(x=>`<div class="aldt">${dayLabel(x.ts)}</div><div class="alg">${x.a.map(p=>`<div class="photo ${alSel&&alSel.has(p.id)?'sel':''}" data-p="${p.id}" style="${bg(p.img)}">${p.fav?`<i class="fv">${I('heart','stroke:#fff;fill:#fff;width:12px;height:12px')}</i>`:''}${alSel?`<i class="ck">${alSel.has(p.id)?I('check','stroke:#fff;width:12px;height:12px'):''}</i>`:''}</div>`).join('')}</div>`).join('')}
function alBooks(){const P=S.L.photos;const books=[['me','我拍的',P.filter(p=>p.by==='me')],['fav','收藏',P.filter(p=>p.fav)]];roles().forEach(c=>{const a=P.filter(p=>p.by===c.id);if(a.length)books.push([c.id,c.name+' 拍的',a])});
 return `<div class="albk">${books.map(b=>`<div data-bk="${b[0]}"><div class="photo" style="${b[2][0]?bg(b[2][0].img):''}">${b[2][0]?'':I('album','stroke:#ccc')}</div><b>${esc(b[1])}</b><span>${b[2].length}</span></div>`).join('')}</div>`}
function rAlbum(E){const P=S.L.photos;let L=P;if(alTab==='fav')L=P.filter(p=>p.fav);if(alTab==='his')L=P.filter(p=>p.by!=='me');
 E.innerHTML=appHead(`photos · ${P.length.toLocaleString()}`,'相册',alSel?`<div class="tbt" data-cancel>取消</div>`:`<div class="ib" data-add>${I('plus')}</div><div class="tbt" data-selm>选择</div>`)+
 `<div class="seg ul al">${[['all','全部'],['fav','收藏'],['his','他拍的'],['books','相簿']].map(t=>`<span class="${alTab===t[0]?'on':''}" data-t="${t[0]}">${t[1]}</span>`).join('')}</div>
 <div class="scroll lsc" data-sc>${alTab==='books'?alBooks():L.length?alGrid(L):alTab==='his'?emptyGen('his photos','还没有他拍的照片。','让他拍几张','album'):alTab==='fav'?'<div class="empty le"><div class="cap">favorites</div><div class="ns">还没有收藏的照片。<br>打开一张照片，点 收藏。</div></div>':emptyGen('photos','相册还是空的。<br>拍一张，或者导入照片。','让他拍几张','album','导入照片')}
 ${alTab==='his'&&L.length?`<div class="more" data-gen>${busy.album?'生成中…':'让他再拍几张'}</div>`:''}<div class="lend"></div></div>
 ${alSel?`<div class="albar"><span data-a="fav">收藏</span><b>已选 ${alSel.size} 张</b><span data-a="send">发给</span><span data-a="del" style="color:#c0392b">删除</span></div>`:''}`;
 bindHead(E);$$('[data-t]',E).forEach(s=>s.onclick=()=>{alTab=s.dataset.t;refreshLife()});
 on(E,'[data-add]',()=>actions([{t:'拍照',ic:'camera',fn:openCamera},{t:'从手机导入',ic:'img',fn:alImport},{t:'让他拍几张',ic:'refresh',fn:genAlbum}],'添加照片'));
 on(E,'[data-selm]',()=>{alSel=new Set();refreshLife()});on(E,'[data-cancel]',()=>{alSel=null;refreshLife()});
 on(E,'[data-gen]',genAlbum);on(E,'[data-gen2]',alImport);
 $$('[data-bk]',E).forEach(b=>b.onclick=()=>alBook(b.dataset.bk));
 $$('[data-p]',E).forEach(d=>{const id=d.dataset.p;d.onclick=()=>{if(alSel){alSel.has(id)?alSel.delete(id):alSel.add(id);refreshLife()}else alView(id)};longPress(d,()=>{if(!alSel){alSel=new Set([id]);refreshLife()}})});
 $$('[data-a]',E).forEach(b=>b.onclick=()=>{if(!alSel.size){toast('先选几张照片',1200);return}const ids=[...alSel];const a=b.dataset.a;
  if(a==='fav'){const all=ids.every(id=>(S.L.photos.find(p=>p.id===id)||{}).fav);ids.forEach(id=>{const p=S.L.photos.find(x=>x.id===id);if(p)p.fav=!all});alSel=null;save();refreshLife();toast(all?'已取消收藏':'已收藏',1000)}
  if(a==='send')pickRole('发给',c=>{ids.slice(0,9).forEach(id=>{const p=S.L.photos.find(x=>x.id===id);if(p)addMsg(c.id,{from:'me',type:'img',img:p.img})});if(apiReady())requestReply(c.id);alSel=null;refreshLife();toast('已发给 '+c.name)});
  if(a==='del')confirmSheet('delete','删除 '+ids.length+' 张照片？','照片会从相册里删除。','删除',()=>{ids.forEach(alDel);alSel=null;save();refreshLife()})})}
function imgUsed(k){if(!k||k.startsWith('b:'))return true;if(S.L.photos.some(p=>p.img===k)||S.L.moments.some(m=>(m.pics||[]).includes(k))||S.L.xhs.some(n=>n.pic===k)||S.L.videos.some(v=>v.pic===k)||S.L.memos.some(m=>m.img===k))return true;return Object.values(S.chats).some(a=>a.some(m=>m.img===k))}
function alDel(id){const p=S.L.photos.find(x=>x.id===id);S.L.photos=S.L.photos.filter(x=>x.id!==id);if(p&&!imgUsed(p.img))delImg(p.img)}
async function alImport(){const i=document.createElement('input');i.type='file';i.accept='image/*';i.multiple=true;i.style.display='none';document.body.appendChild(i);
 i.onchange=async()=>{const fs=[...i.files].slice(0,20);i.remove();if(!fs.length)return;toast('正在导入…',1200);for(const f of fs){try{addPhoto(await putImg(await fileToImg(f,1400)),'me','upload')}catch(e){}}save();refreshLife();toast('已导入 '+fs.length+' 张')};i.click()}
function alView(id){const p=S.L.photos.find(x=>x.id===id);if(!p)return;const by=p.by==='me'?'我':whoName(p.by);
 const s=openSheet(`<div style="padding:0 16px"><img src="${pic(p.img)}" style="width:100%;max-height:58vh;object-fit:contain;border-radius:14px;background:#f6f6f6"></div><div class="pad24" style="padding-top:12px"><div class="cap">${esc(by)} · ${fmtFull(p.ts)}</div>${p.cap?`<div class="ns" style="font-size:15px;margin-top:6px;line-height:1.6">${esc(p.cap)}</div>`:''}</div>
 <div class="ft"><div class="btn o" data-f>${p.fav?'取消收藏':'收藏'}</div><div class="btn o" data-s>发给</div><div class="btn o" data-d style="color:#c0392b">删除</div></div>`);
 $('[data-f]',s).onclick=()=>{p.fav=!p.fav;save();closeSheet();refreshLife()};
 $('[data-s]',s).onclick=()=>{closeSheet();setTimeout(()=>pickRole('发给',c=>{addMsg(c.id,{from:'me',type:'img',img:p.img});if(apiReady())requestReply(c.id);toast('已发给 '+c.name)}),80)};
 $('[data-d]',s).onclick=()=>{closeSheet();alDel(id);save();refreshLife()}}
function alBook(bk){lifePush(E=>{const P=S.L.photos;const L=bk==='me'?P.filter(p=>p.by==='me'):bk==='fav'?P.filter(p=>p.fav):P.filter(p=>p.by===bk);const t=bk==='me'?'我拍的':bk==='fav'?'收藏':whoName(bk)+' 拍的';
 E.innerHTML=subHead('album · '+L.length)+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns" style="font-size:28px;margin:6px 0 4px">${esc(t)}</div></div>${L.length?alGrid(L):'<div class="empty"><div class="ns">这个相簿还是空的。</div></div>'}<div class="lend"></div></div>`;
 bindHead(E);$$('[data-p]',E).forEach(d=>d.onclick=()=>alView(d.dataset.p))})}
async function genAlbum(){const j=await gen('album',`生成 6 张角色们最近拍的照片（只拍风景和物品，不拍人），每张配一句拍下它时的心情。返回 JSON 数组：{"who":"角色名","pic":"配图名","cap":"一句话","hours_ago":数字}`,{max:900});
 const a=arr(j,'photos');if(!a||!a.length)return;const now=Date.now();
 a.slice(0,9).forEach((x,i)=>{const c=roleBy(x.who)||roles()[i%roles().length];S.L.photos.push({id:uid(),img:bpic(x.pic,x.cap+i),ts:now-Math.max(0,Math.min(240,+x.hours_ago||i*3))*36e5,fav:false,by:c.id,src:'ai',cap:str(x.cap,80)})});
 S.L.photos.sort((a,b)=>b.ts-a.ts);save();alTab='his';refreshLife();toast('相册里多了 '+Math.min(9,a.length)+' 张',1400)}
function openCamera(){const i=document.createElement('input');i.type='file';i.accept='image/*';i.setAttribute('capture','environment');i.style.display='none';document.body.appendChild(i);
 i.onchange=async()=>{const f=i.files[0];i.remove();if(!f)return;try{const k=await putImg(await fileToImg(f,1400));addPhoto(k,'me','camera');save();toast('已存入相册');if($('#lock').classList.contains('gone')){alTab='all';openAlbum()}}catch(e){toast('照片读取失败')}};i.click()}

/* ---- 音乐 ---- */
const PL={id:null,pos:0,playing:false,shuffle:false,repeat:false,tab:'all'};
function openMusic(){lifeOpen(rMusic)}
function song(id){return S.L.songs.find(s=>s.id===id)}
function mmss(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+pad(s%60)}
function playSong(id){const s=song(id);if(!s)return;if(PL.id!==id){PL.id=id;PL.pos=0}PL.playing=true;S.L.music.recent=[id,...S.L.music.recent.filter(x=>x!==id)].slice(0,30);save();refreshLife()}
function nextSong(dir=1){const L=S.L.songs;if(!L.length)return;let i=L.findIndex(s=>s.id===PL.id);i=PL.shuffle&&L.length>1?(i+1+Math.floor(Math.random()*(L.length-1)))%L.length:(i+dir+L.length)%L.length;PL.id=null;playSong(L[i].id)}
setInterval(()=>{if(!PL.playing)return;const s=song(PL.id);if(!s){PL.playing=false;return}PL.pos++;if(PL.pos>=s.dur){if(PL.repeat)PL.pos=0;else{nextSong(1);return}}npTick()},1000);
function npTick(){const s=song(PL.id);if(!s)return;const f=Math.min(1,PL.pos/s.dur);$$('[data-npf]').forEach(e=>e.style.width=(f*100)+'%');$$('[data-npk]').forEach(e=>e.style.left=(f*100)+'%');$$('[data-npa]').forEach(e=>e.textContent=mmss(PL.pos));$$('[data-npb]').forEach(e=>e.textContent='-'+mmss(s.dur-PL.pos))}
function rMusic(E){const L=S.L.songs;const cur=song(PL.id);let list=L;if(PL.tab==='fav')list=L.filter(s=>s.fav);if(PL.tab==='recent')list=S.L.music.recent.map(song).filter(Boolean);
 E.innerHTML=appHead('music','音乐',`<div class="ib" data-gen3>${busy.music?'<span class="spin"></span>':I('refresh')}</div>`)+`<div class="scroll lsc" data-sc>
 ${cur?`<div class="mnow" data-open><div class="photo" style="${bg(cur.pic)}"></div><div class="mt"><b>${esc(cur.title)}</b><span>${esc(whoName(cur.cid)||cur.artist)} 分享 · ${esc(cur.artist)}</span><div class="mbar"><i data-npf style="width:${PL.pos/cur.dur*100}%"></i></div></div><div class="ib" data-pp>${I(PL.playing?'pause':'play')}</div></div>`:''}
 ${L.length?`<div class="seg ul">${[['all','全部'],['fav','收藏'],['recent','最近']].map(t=>`<span class="${PL.tab===t[0]?'on':''}" data-t="${t[0]}">${t[1]}</span>`).join('')}</div>
 ${list.length?list.map(s=>`<div class="msong ${s.id===PL.id?'cur':''}" data-s="${s.id}"><div class="photo" style="${bg(s.pic)}"></div><div class="mt"><b>${esc(s.title)}</b><span>${esc(s.artist)}${s.cid?' · '+esc(whoName(s.cid))+' 分享':''}</span></div><span class="md">${s.fav?I('heart','width:14px;height:14px;fill:#111'):''}${mmss(s.dur)}</span></div>`).join(''):`<div class="empty"><div class="ns">${PL.tab==='fav'?'还没有收藏的歌。':'还没有听过的歌。'}</div></div>`}
 <div class="more" data-gen>${busy.music?'生成中…':'让他们再分享几首'}</div>`:emptyGen('music','还没有歌。<br>让他们分享几首给你。','分享几首歌','music')}<div class="lend"></div></div>`;
 bindHead(E);on(E,'[data-gen3]',genSongs);on(E,'[data-gen]',genSongs);on(E,'[data-open]',e=>{if(e.target.closest('[data-pp]'))return;openPlayer()});
 on(E,'[data-pp]',()=>{PL.playing=!PL.playing;refreshLife()});
 $$('[data-t]',E).forEach(s=>s.onclick=()=>{PL.tab=s.dataset.t;refreshLife()});
 $$('[data-s]',E).forEach(r=>{const id=r.dataset.s;r.onclick=()=>{playSong(id);openPlayer()};longPress(r,()=>songMenu(id))})}
function songMenu(id){const s=song(id);if(!s)return;actions([{t:s.fav?'取消收藏':'收藏',ic:'heart',fn:()=>{s.fav=!s.fav;save();refreshLife()}},{t:'分享给…',ic:'share',fn:()=>pickRole('分享给',c=>{sendCard(c.id,{ic:'music',tag:'音乐',title:s.title,sub:s.artist});toast('已分享给 '+c.name)})},
 {t:'删除这首',ic:'trash',dz:true,fn:()=>{S.L.songs=S.L.songs.filter(x=>x!==s);S.L.music.recent=S.L.music.recent.filter(x=>x!==id);if(PL.id===id){PL.id=null;PL.playing=false}save();if(stack[stack.length-1]&&stack[stack.length-1].player)pop();refreshLife()}}],s.title)}
function openPlayer(){if(stack.some(p=>p.player))return;lifePush(E=>{const s=song(PL.id);if(!s){E.innerHTML=subHead('now playing')+'<div class="empty"><div class="ns">没有正在播放的歌。</div></div>';bindHead(E);return}const f=PL.pos/s.dur;
 E.innerHTML=`${SB()}<div class="hdr"><div class="ib" data-back>${I('chevd')}</div><span class="cap">now playing</span><div class="ib" data-more>${I('more')}</div></div>
 <div class="scroll" data-sc style="flex:1"><div class="mcov photo" style="${bg(s.pic)}"></div>
 <div class="mhd"><div style="min-width:0"><div class="ns mtt">${esc(s.title)}</div><div class="g" style="font-size:14px;margin-top:6px">${s.cid?esc(whoName(s.cid))+' 分享给你':esc(s.artist)}</div></div><div class="ib" data-fav>${I('heart',s.fav?'fill:#111':'')}</div></div>
 ${s.why?`<div class="mwhy">“${esc(s.why)}”<span> · ${esc(s.artist)}</span></div>`:''}
 <div class="mprog" data-seek><div class="mtrack"><i data-npf style="width:${f*100}%"></i><b data-npk style="left:${f*100}%"></b></div><div class="mtm"><span data-npa>${mmss(PL.pos)}</span><span data-npb>-${mmss(s.dur-PL.pos)}</span></div></div>
 <div class="mctl"><div class="ib ${PL.shuffle?'':'off'}" data-sh>${I('shuffle')}</div><div class="ib" data-pv>${I('prev','width:28px;height:28px')}</div><div class="mpl" data-pp>${I(PL.playing?'pause':'play','stroke:#fff;width:26px;height:26px')}</div><div class="ib" data-nx>${I('next','width:28px;height:28px')}</div><div class="ib ${PL.repeat?'':'off'}" data-rp>${I('repeat')}</div></div><div style="height:40px"></div></div>`;
 bindHead(E);on(E,'[data-pp]',()=>{PL.playing=!PL.playing;refreshLife()});on(E,'[data-pv]',()=>{if(PL.pos>3){PL.pos=0;npTick()}else nextSong(-1)});on(E,'[data-nx]',()=>nextSong(1));
 on(E,'[data-sh]',()=>{PL.shuffle=!PL.shuffle;toast(PL.shuffle?'随机播放':'顺序播放',900);refreshLife()});on(E,'[data-rp]',()=>{PL.repeat=!PL.repeat;toast(PL.repeat?'单曲循环':'列表循环',900);refreshLife()});
 on(E,'[data-fav]',()=>{s.fav=!s.fav;save();refreshLife()});on(E,'[data-more]',()=>songMenu(s.id));
 const sk=$('[data-seek] .mtrack',E);sk.onclick=e=>{const r=sk.getBoundingClientRect();PL.pos=Math.round(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*s.dur);npTick()}},{player:true})}
async function genSongs(){const j=await gen('music',`生成 5 首角色会分享给 ${S.me.name} 的歌（可以是真实存在的歌，也可以是贴合人设的虚构独立歌曲）。返回 JSON 数组：{"title":"歌名","artist":"歌手","who":"分享的角色名","why":"角色分享时说的一句话","pic":"配图名作为封面","dur":秒数}`,{max:1000});
 const a=arr(j,'songs');if(!a||!a.length)return;
 const items=a.slice(0,8).map((x,i)=>{const c=roleBy(x.who);return{id:uid(),title:str(x.title,40)||'无题',artist:str(x.artist,30)||'未知',why:str(x.why,120),cid:c?c.id:null,pic:bpic(x.pic,x.title),dur:Math.max(90,Math.min(420,Math.round(+x.dur||200))),fav:false,ts:Date.now()}});
 S.L.songs=items.concat(S.L.songs).slice(0,100);save();refreshLife();toast('收到 '+items.length+' 首歌',1400)}

/* ---- 钱包 / 结算 ---- */
function walletTx(t){S.L.wallet.tx.unshift(Object.assign({id:uid(),ts:Date.now()},t));S.L.wallet.tx=S.L.wallet.tx.slice(0,300)}
function rechargeForm(after){form({cap:'top up',title:'充值',okT:'充值',fields:[{k:'a',label:'金额 · 元',type:'number',ph:'比如 500'}],onok:v=>{const a=Math.round(parseFloat(v.a)*100)/100;if(!(a>0)||a>1e7){toast('输入一个正确的金额');return false}
 S.L.wallet.bal=Math.round((S.L.wallet.bal+a)*100)/100;walletTx({title:'充值',sub:'余额充值',amt:a,mono:'充'});save();refreshLife();toast('已充值 ¥'+money(a));after&&after()}})}
function pay(total,tx){total=Math.round(total*100)/100;if(S.L.wallet.bal<total){actions([{t:'去钱包充值',ic:'wallet',fn:()=>rechargeForm()}],`钱包余额不足（¥${money(S.L.wallet.bal)}，需要 ¥${money(total)}）`);return false}
 S.L.wallet.bal=Math.round((S.L.wallet.bal-total)*100)/100;walletTx(Object.assign({amt:-total},tx));return true}
function checkout(kind,lines,total,to,extra={}){const title=kind==='food'?(extra.shop||'外卖'):'购物 · '+lines.reduce((n,l)=>n+l.qty,0)+' 件';
 if(!pay(total,{title:to?title+' · 送给 '+C(to).name:title,sub:lines.map(l=>l.name+(l.qty>1?' ×'+l.qty:'')).join('、').slice(0,40),mono:kind==='food'?'食':'购'}))return false;
 S.L.orders.unshift({id:uid(),kind,lines,total,to:to||null,ts:Date.now(),shop:extra.shop||'',addr:extra.addr||''});
 if(to){const c=C(to);sendCard(to,{ic:kind==='food'?'food':'shop',tag:kind==='food'?'外卖':'礼物',title:kind==='food'?'给你点了外卖':'送你的礼物',sub:(extra.shop?extra.shop+' · ':'')+lines.map(l=>l.name).join('、').slice(0,30)});toast('已送给 '+c.name)}
 else toast(kind==='food'?'下单成功，骑手正在路上':'下单成功');save();refreshLife();return true}
function openWallet(){lifeOpen(rWallet)}
function rWallet(E){const W=S.L.wallet;const [yi,fen]=money(W.bal).split('.');const no=String(S.created%10000).padStart(4,'0');
 E.innerHTML=appHead('wallet','钱包',`<div class="ib" data-plus>${I('plus')}</div>`)+`<div class="scroll lsc" data-sc>
 <div class="wcard"><div class="wt"><span class="wl">zolie<i>.</i></span><span class="cap" style="color:#888">debit</span></div><div class="wb"><div class="cap" style="color:#777">余额</div><div class="wm">¥ ${yi}<span>.${fen}</span></div></div><div class="wf"><span>•••• ${no}</span><span>${esc(S.me.name)}</span></div><div class="wo"></div></div>
 <div class="wbt"><div class="btn o" data-tr>转账</div><div class="btn o" data-rc>收款</div><div class="btn o" data-tp>充值</div></div>
 <div class="cap" style="padding:22px 24px 4px">最近${busy.pay?' · 等待对方…':''}</div>
 ${W.tx.length?`<div class="lst">${W.tx.map(t=>`<div class="li" data-t="${t.id}">${mono({mono:t.mono||(t.title||'?').slice(0,1)},'av')}<div class="tx wx"><div><b>${esc(t.title)}</b><span>${fmtFull(t.ts)}${t.sub?' · '+esc(t.sub):''}</span></div><b class="${t.amt<0?'neg':''}">${t.amt<0?'− ':'+ '}${money(Math.abs(t.amt))}</b></div></div>`).join('')}</div>`:'<div class="empty le" style="padding-top:20px"><div class="ns">还没有账单。<br>充值之后，就可以转账、点外卖和购物。</div></div>'}<div class="lend"></div></div>`;
 bindHead(E);on(E,'[data-tp]',()=>rechargeForm());on(E,'[data-tr]',transferForm);on(E,'[data-rc]',collectForm);
 on(E,'[data-plus]',()=>actions([{t:'充值',ic:'wallet',fn:()=>rechargeForm()},{t:'我的订单',ic:'file2',fn:openOrders},{t:'清空账单记录',ic:'trash',dz:true,fn:()=>confirmSheet('clear','清空账单记录？','余额不会改变。','清空',()=>{W.tx=[];save();refreshLife()})}],'钱包'));
 $$('[data-t]',E).forEach(r=>{const t=W.tx.find(x=>x.id===r.dataset.t);r.onclick=()=>{const s=openSheet(`<div class="sh"><div class="cap">${fmtFull(t.ts)}</div><div class="ns">${esc(t.title)}</div></div><div class="pad24"><div style="font-size:34px;font-weight:200;letter-spacing:-1px;margin:6px 0 8px">${t.amt<0?'−':'+'} ¥${money(Math.abs(t.amt))}</div><div class="g" style="font-size:13px;line-height:1.7">${esc(t.sub||'')}</div></div><div class="ft"><div class="btn o" data-x>关闭</div></div>`);$('[data-x]',s).onclick=closeSheet};
  longPress(r,()=>actions([{t:'删除这条记录',ic:'trash',dz:true,fn:()=>{W.tx=W.tx.filter(x=>x!==t);save();refreshLife()}}]))})}
function roleChips(sel){return `<div class="seg2 rch">${roles().map(c=>`<span class="chip ${sel===c.id?'on':''}" data-r="${c.id}">${esc(c.name)}</span>`).join('')}</div>`}
function moneySheet(cap,title,okT,needAmt,fn){if(!roles().length){toast('先在 通信 里新建一个角色');return}let sel=roles()[0].id;
 const s=openSheet(`<div class="sh"><div class="cap">${cap}</div><div class="ns">${title}</div></div><div class="sc pad24"><div class="fld"><label>对方</label><div data-rc></div></div><div class="fld"><label>金额 · 元${needAmt?'':' · 可不填，让对方决定'}</label><input data-a type="number" inputmode="decimal" placeholder="0.00" style="font-size:26px;font-weight:300"></div><div class="fld"><label>备注 · 可不填</label><input data-n placeholder="比如：早餐钱" maxlength="20"></div><div class="g" style="font-size:12px;margin-top:10px">余额 ¥${money(S.L.wallet.bal)}</div></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>${okT}</div></div>`);
 const paint=()=>{$('[data-rc]',s).innerHTML=roleChips(sel);$$('[data-r]',s).forEach(c=>c.onclick=()=>{sel=c.dataset.r;paint()})};paint();
 $('[data-x]',s).onclick=closeSheet;$('[data-ok]',s).onclick=()=>{const a=Math.round(parseFloat($('[data-a]',s).value)*100)/100;if(needAmt&&!(a>0)){toast('输入金额');return}if(fn(C(sel),a>0?a:0,$('[data-n]',s).value.trim())!==false)closeSheet()}}
function transferForm(){moneySheet('transfer','转账','转账',true,(c,a,n)=>{if(a>S.L.wallet.bal){actions([{t:'去充值',ic:'wallet',fn:()=>rechargeForm()}],'余额不足');return false}
 S.L.wallet.bal=Math.round((S.L.wallet.bal-a)*100)/100;walletTx({title:'转账给 '+c.name,sub:n||'转账',amt:-a,mono:c.mono||c.name.slice(0,1),cid:c.id});save();refreshLife();
 sendCard(c.id,{ic:'wallet',tag:'转账',title:'¥'+money(a),sub:n||'转账给你'});toast('已转账给 '+c.name)})}
function collectForm(){moneySheet('request','收款','发起收款',false,(c,a,n)=>{if(!apiReady()){toast('请先在 设置 → API 中连接');return false}
 addMsg(c.id,{from:'me',type:'card',ic:'wallet',tag:'收款',title:a?'¥'+money(a):'收款请求',sub:n||'向你发起收款'});
 (async()=>{const j=await gen('pay',`${S.me.name} 向「${c.name}」发起了收款${a?'，金额 ¥'+a:'，没有写金额'}${n?'，理由：'+n:''}。请以 ${c.name} 的身份决定转不转、转多少（贴合人设和关系，可以多转一点，也可以调侃着拒绝）。返回 JSON：{"pay":true,"amount":数字,"note":"转账备注，10 字内","msg":"附带的一句聊天消息"}`,{quiet:true,max:300,temp:.9});
  if(!j)return;const amt=Math.round((+j.amount||a||0)*100)/100;
  if(j.pay!==false&&amt>0){S.L.wallet.bal=Math.round((S.L.wallet.bal+amt)*100)/100;walletTx({title:c.name+' 转给你',sub:str(j.note,20)||'转账',amt,mono:c.mono||c.name.slice(0,1),cid:c.id});addMsg(c.id,{from:'them',type:'card',ic:'wallet',tag:'转账',title:'¥'+money(amt),sub:str(j.note,20)||'转账给你'});toast(c.name+' 转给你 ¥'+money(amt))}
  else toast(c.name+' 没有转账');if(j.msg)addMsg(c.id,{from:'them',type:'text',text:str(j.msg,200)});save();refreshLife()})();toast('已向 '+c.name+' 发起收款')})}

/* ============ ZOLIE 外卖 / 商店 · shared ============ */
Object.assign(ICONS,{
home:'<path d="M4 11l8-6 8 6v8H4z"/><path d="M10 19v-5h4v5"/>',bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',tag:'<path d="M4 12V4h8l8 8-8 8z"/><circle cx="8.5" cy="8.5" r="1.2"/>',
gift:'<rect x="4" y="9" width="16" height="11" rx="1"/><path d="M4 13h16M12 9v11M12 9c-2-4-6-3-5 0M12 9c2-4 6-3 5 0"/>',clock:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4.5l3 2"/>',ticket:'<path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z"/><path d="M14 7v10" stroke-dasharray="2 2"/>',
box:'<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',truck:'<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/>',
moon2:'<path d="M18 14.5A7 7 0 0 1 9.5 6a7 7 0 1 0 8.5 8.5z"/>',chart:'<path d="M5 19V9M10 19V5M15 19v-7M20 19H4"/>',list:'<path d="M9 7h11M9 12h11M9 17h11"/><circle cx="5" cy="7" r=".8"/><circle cx="5" cy="12" r=".8"/><circle cx="5" cy="17" r=".8"/>',
fire:'<path d="M12 21c-4 0-6-2.6-6-6 0-4 4-6 4-10 3 2 6 5 6 9a3 3 0 0 0 2-3c1 1.5 2 3 2 4.5 0 3.3-3 5.5-8 5.5z"/>',spark:'<path d="M12 4v4M12 16v4M4 12h4M16 12h4M7 7l2 2M15 15l2 2M17 7l-2 2M9 15l-2 2"/>',
cmp:'<path d="M8 4v16M16 4v16M4 8h8M12 16h8"/>',crown:'<path d="M4 17l1.5-9 4.5 4 2-6 2 6 4.5-4L20 17z"/>',hanger:'<path d="M12 7a2 2 0 1 1 2-2c0 1.5-2 2-2 3.5L3 15h18z"/>',
leaf:'<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14zM5 19l8-8"/>',fish:'<path d="M3 12c3-4 9-5 13-1l4-3v8l-4-3c-4 4-10 3-13-1z"/>',chop:'<path d="M5 20L17 4M9 20L19 6"/>',
burger:'<path d="M5 11a7 5 0 0 1 14 0zM4 14h16M5 17h14a1 1 0 0 1-1 2H6a1 1 0 0 1-1-2z"/>',pot:'<path d="M4 11h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6zM2 11h20M9 7c0-1 1-1 1-2M14 7c0-1 1-1 1-2"/>',
skewer:'<path d="M4 20L20 4"/><circle cx="9" cy="15" r="2"/><circle cx="13" cy="11" r="2"/><circle cx="17" cy="7" r="1.6"/>',tea:'<path d="M7 8h10l-1.5 12h-7zM6 8h12M11 8l2-5"/><circle cx="10" cy="17" r=".6"/><circle cx="13" cy="16" r=".6"/>',
bread:'<path d="M5 12a3 3 0 0 1 1-5.5C8 4 16 4 18 6.5a3 3 0 0 1 1 5.5v7H5z"/>',apple:'<path d="M12 8c-3-2-7 0-7 4 0 4 3 8 5 8 1 0 1.5-.5 2-.5s1 .5 2 .5c2 0 5-4 5-8 0-4-4-6-7-4zM12 8c0-2 1-3 2.5-3.5"/>',
store:'<path d="M4 9l1.5-4h13L20 9zM4 9v11h16V9M4 9a2.6 2.6 0 0 0 5.3 0 2.6 2.6 0 0 0 5.3 0A2.6 2.6 0 0 0 20 9M10 20v-5h4v5"/>',
hanbok:'<path d="M5 9h14M7 9v10h10V9M9 5h6v4H9z"/>',lipstick:'<path d="M9 21V12h6v9zM10 12V7l4-3v8"/>',plug:'<path d="M9 3v5M15 3v5M7 8h10v4a5 5 0 0 1-10 0zM12 17v4"/>',pen:'<path d="M5 19l2-6L16 4l4 4-9 9zM14 6l4 4"/>',
cookie:'<circle cx="12" cy="12" r="8"/><circle cx="9.5" cy="10" r=".8"/><circle cx="14" cy="9" r=".8"/><circle cx="13" cy="14.5" r=".8"/><circle cx="9" cy="14" r=".8"/>',sofa:'<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v6H3zM6 18v2M18 18v2"/>',
cart:'<path d="M3 4h2l2.4 11h10.6l2-8H6.2"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/>',sliders:'<path d="M5 7h9M18 7h1M5 17h3M12 17h7"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>'});

const ZL={};/* transient UI state */
function z2(n){return money(n).replace(/\.00$/,'')}
function dayKey(){return ymd(new Date())}
function seeded(s){let h=hash(s)||1;return()=>{h=(h*1103515245+12345)&0x7fffffff;return h/0x7fffffff}}
function dailyPick(list,n,salt){const r=seeded(dayKey()+salt);return list.map(x=>[r(),x]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1])}
function r2(n){return Math.round(n*100)/100}
function ordNo(p){const d=new Date();return p+d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+String(Math.floor(Math.random()*1e6)).padStart(6,'0')}
function tsFull(ts){const d=new Date(ts);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+' '+hm(ts)}

/* ---- account ---- */
function zAcct(){return S.L.acct}
function addrs(){return zAcct().addrs}
function curAddr(){const A=zAcct();return A.addrs.find(a=>a.id===A.cur)||A.addrs[0]||null}
function addrLine(a){return a?a.addr:'添加收货地址'}
function addrEdit(a,after){const isNew=!a;a=a||{id:uid(),name:S.me.name,phone:'',addr:'',tag:'家'};
 const s=form({cap:'address',title:isNew?'新增地址':'编辑地址',fields:[{k:'name',label:'收货人',val:a.name,max:12},{k:'phone',label:'电话',val:a.phone,type:'tel',ph:'11 位手机号',max:11},{k:'addr',label:'详细地址',val:a.addr,ph:'比如：海边小屋 3 号 · 2 楼'},{k:'tag',label:'标签 · 家 / 公司 / 学校',val:a.tag,max:4}],
  onok:v=>{if(!v.addr){toast('写一下地址');return false}if(!v.name){toast('写一下收货人');return false}Object.assign(a,v);const A=zAcct();if(isNew){A.addrs.push(a);if(!A.cur)A.cur=a.id}save();refreshLife();after&&after(a)}})}
function addrPicker(after){const A=zAcct();
 const s=openSheet(`<div class="sh"><div class="cap">address</div><div class="ns">收货地址</div></div><div class="sc pad24">${A.addrs.length?A.addrs.map(a=>`<div class="qadr ${a.id===A.cur?'on':''}" data-a="${a.id}"><div class="qck">${a.id===A.cur?I('check','width:14px;height:14px;stroke:#fff'):''}</div><div class="mt"><b>${esc(a.addr)}</b><span>${esc(a.name)} ${esc(a.phone||'')}${a.tag?' · '+esc(a.tag):''}</span></div><div class="ib" data-e>${I('edit','width:18px;height:18px')}</div></div>`).join(''):'<div class="g" style="padding:20px 0;font-size:13px">还没有地址。</div>'}</div><div class="ft"><div class="btn o" data-x>关闭</div><div class="btn d" data-n>新增地址</div></div>`);
 $('[data-x]',s).onclick=closeSheet;$('[data-n]',s).onclick=()=>{closeSheet();setTimeout(()=>addrEdit(null,a=>{A.cur=a.id;save();refreshLife();after&&after(a)}),80)};
 $$('[data-a]',s).forEach(r=>{const a=A.addrs.find(x=>x.id===r.dataset.a);r.onclick=e=>{closeSheet();if(e.target.closest('[data-e]')){setTimeout(()=>actions([{t:'编辑',ic:'edit',fn:()=>addrEdit(a)},{t:'删除这个地址',ic:'trash',dz:true,fn:()=>{A.addrs=A.addrs.filter(x=>x!==a);if(A.cur===a.id)A.cur=A.addrs[0]?A.addrs[0].id:'';save();refreshLife()}}],a.addr),80);return}A.cur=a.id;save();refreshLife();after&&after(a)}})}

/* ---- inbox / notify ---- */
function zNotify(app,title,text,ref){const A=zAcct();A.inbox.unshift({id:uid(),app,title,text,ref:ref||'',ts:Date.now(),read:false});A.inbox=A.inbox.slice(0,200);
 if(A.notify){S.notifs.unshift({id:uid(),cid:'zl_'+app,text:(app==='food'?'外卖 · ':'商店 · ')+title+(text?'：'+text:''),ts:Date.now()});S.notifs=S.notifs.slice(0,50)}
 save();if($('#win').classList.contains('on'))toast(title+(text?' · '+text:''),2200)}
function inboxN(app){return zAcct().inbox.filter(m=>!m.read&&(!app||m.app===app)).length}
function openInbox(app){lifePush(E=>{const A=zAcct();const L=A.inbox.filter(m=>!app||m.app===app);
 E.innerHTML=subHead('messages',`<div class="ib" data-rd>${I('checks')}</div>`)+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">消息中心</div><div class="g qsub">外卖与商店共用 · 订单、物流、优惠和提醒</div>
 ${L.length?L.map(m=>`<div class="qmsg ${m.read?'':'un'}" data-m="${m.id}">${mono({mono:m.app==='food'?'食':'店'},'av')}<div class="mt"><b>${esc(m.title)}</b><span>${esc(m.text||'')}</span></div><em>${fmtTime(m.ts)}</em></div>`).join(''):'<div class="empty"><div class="ns">没有新消息。</div></div>'}</div><div class="lend"></div></div>`;
 bindHead(E);on(E,'[data-rd]',()=>{L.forEach(m=>m.read=true);save();refreshLife();toast('全部已读',900)});
 $$('[data-m]',E).forEach(r=>{const m=A.inbox.find(x=>x.id===r.dataset.m);r.onclick=()=>{m.read=true;save();if(m.ref&&m.app==='food'&&fOrder(m.ref))openFOrder(m.ref);else if(m.ref&&m.app==='shop'&&sOrder(m.ref))openSOrder(m.ref);else if(m.ref&&m.app==='shop'&&sItem(m.ref))openItem(m.ref);else refreshLife()};
  longPress(r,()=>actions([{t:'删除这条消息',ic:'trash',dz:true,fn:()=>{A.inbox=A.inbox.filter(x=>x!==m);save();refreshLife()}}]))})})}

/* ---- chat sheet (merchant / rider / 客服) ---- */
function chatSheet(who,ctx,log,canned){const s=openSheet(`<div class="sh"><div class="cap">${apiReady()?'chat':'chat · 模拟'}</div><div class="ns">${esc(who)}</div></div><div class="sc pad24 qchat" data-l></div><div class="qcin"><input data-i placeholder="说点什么…" enterkeyhint="send"><div class="btn d s" data-s>发送</div></div>`);
 const paint=()=>{const L=$('[data-l]',s);L.innerHTML=(log.length?log:[{from:'them',text:canned[0]}]).map(m=>`<div class="qb ${m.from==='me'?'r':''}">${esc(m.text)}</div>`).join('');L.scrollTop=1e6};paint();
 const send=async()=>{const i=$('[data-i]',s);const t=i.value.trim();if(!t)return;i.value='';if(!log.length)log.push({from:'them',text:canned[0]});log.push({from:'me',text:t});save();paint();
  let rep='';if(apiReady()){const j=await gen('chat'+who,`你是「${who}」。情境：${ctx}。${S.me.name} 对你说：「${t}」。用一句简短、礼貌、真实的话回复（不超过 40 字）。返回 JSON：{"text":"回复"}`,{quiet:true,max:200,needRoles:false});rep=j&&j.text?str(j.text,120):''}
  if(!rep)rep=canned[1+Math.floor(Math.random()*(canned.length-1))]+(apiReady()?'':'（模拟回复）');log.push({from:'them',text:rep});save();if(s.isConnected)paint()};
 $('[data-s]',s).onclick=send;$('[data-i]',s).onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)send()}}
function kefu(app){const A=zAcct();A.kefu=A.kefu||{food:[],shop:[]};chatSheet(app==='food'?'zolie 外卖客服':'zolie 商店客服','zolie '+(app==='food'?'外卖':'商店')+'平台客服，帮用户处理订单、退款、优惠券问题',A.kefu[app],['你好，这里是 zolie 客服，有什么可以帮你？','收到，我这边帮你登记一下，稍后会有结果通知你。','好的，已经为你反馈，请留意消息中心。','不客气，祝你今天顺利。'])}

/* ---- pay ---- */
function payBox(total,label,okFn){/* confirm & pay from wallet (模拟支付) */
 const bal=S.L.wallet.bal;const s=openSheet(`<div class="sh"><div class="cap">模拟支付 · 钱包余额</div><div class="ns">支付 ¥${money(total)}</div></div><div class="pad24"><div class="kv ro"><span>付款方式</span><span>zolie. 钱包（虚拟余额）</span></div><div class="kv ro"><span>当前余额</span><span>¥${money(bal)}</span></div><div class="kv ro"><span>用途</span><span>${esc(label)}</span></div><div class="g" style="font-size:11.5px;margin-top:12px;line-height:1.6">这是角色扮演手机里的模拟支付，不会产生真实扣款。</div></div><div class="ft"><div class="btn o" data-x>稍后支付</div><div class="btn d" data-ok>${bal<total?'余额不足 · 去充值':'确认支付'}</div></div>`);
 $('[data-x]',s).onclick=()=>{closeSheet();okFn(false)};$('[data-ok]',s).onclick=()=>{if(S.L.wallet.bal<total){closeSheet();setTimeout(()=>rechargeForm(()=>setTimeout(()=>payBox(total,label,okFn),120)),80);return}closeSheet();okFn(true)}}
function zRefund(amt,title,sub,mono_){amt=r2(amt);if(amt<=0)return;S.L.wallet.bal=r2(S.L.wallet.bal+amt);walletTx({title,sub,amt,mono:mono_})}

/* ---- data ---- */
function zEnsure(){const L=S.L;
 L.acct=Object.assign({addrs:[],cur:'',inbox:[],notify:true,kefu:{food:[],shop:[]}},L.acct||{});
 const F=L.food;['favs','orders','usual','fcoupons'].forEach(k=>{if(!Array.isArray(F[k]))F[k]=[]});F.mine=F.mine||{};
 if(F.addr&&!L.acct.addrs.length){const a={id:uid(),name:S.me.name,phone:'',addr:F.addr,tag:'家'};L.acct.addrs.push(a);L.acct.cur=a.id}
 F.cart=(F.cart||[]).filter(c=>c&&c.sid).map(c=>Object.assign({key:uid(),opts:{},optTxt:'',add:0,by:''},c));
 const SH=L.shop;['favs','orders','viewed','scoupons','checklist','closet','cmp','after'].forEach(k=>{if(!Array.isArray(SH[k]))SH[k]=[]});
 if(!Array.isArray(SH.lists)||!SH.lists.length)SH.lists=[{id:'want',name:'想要',ids:[]}];SH.member=Object.assign({pts:0,grow:0},SH.member||{});SH.priceDay=SH.priceDay||'';
 SH.cart=(SH.cart||[]).map(c=>Object.assign({key:uid(),spec:{},sel:true},c));
 zSeed();zFix()}
/* ============ ZOLIE 外卖 ============ */
const FCATS=[['中餐','chop'],['日料','fish'],['韩餐','bowl'],['西餐','salad'],['快餐','bag'],['汉堡炸鸡','burger'],['火锅','pot'],['烧烤','skewer'],['咖啡','cup'],['奶茶','tea'],['甜品','cake'],['面包烘焙','bread'],['水果','apple'],['生鲜','leaf'],['便利店','store'],['夜宵','moon2']];
const FCATN=FCATS.map(c=>c[0]);
const FSPEC={
 tea:[{n:'杯型',o:[['中杯',0],['大杯',3]]},{n:'温度',o:[['冰',0],['常温',0],['热',0]]},{n:'冰量',o:[['正常冰',0],['少冰',0],['去冰',0]],when:o=>o['温度']==='冰'},{n:'糖度',o:[['标准糖',0],['七分糖',0],['五分糖',0],['三分糖',0],['不另外加糖',0]]},{n:'小料',multi:1,o:[['珍珠',2],['椰果',2],['芋圆',3],['奶盖',4],['布丁',3]]}],
 coffee:[{n:'杯型',o:[['中杯',0],['大杯',4]]},{n:'温度',o:[['冰',0],['热',0]]},{n:'奶',o:[['牛奶',0],['燕麦奶',3],['不加奶',0]]},{n:'糖度',o:[['不加糖',0],['少糖',0],['标准糖',0]]},{n:'加料',multi:1,o:[['加一份浓缩',4],['香草糖浆',2]]}],
 main:[{n:'份量',o:[['标准',0],['大份',5]]},{n:'辣度',o:[['不辣',0],['微辣',0],['中辣',0],['特辣',0]]},{n:'加料',multi:1,o:[['加蛋',3],['加肉',8],['加青菜',2],['加米饭',2]]},{n:'忌口',multi:1,o:[['不要葱',0],['不要香菜',0],['少油',0],['少盐',0]]}],
 bake:[{n:'加热',o:[['常温',0],['帮我加热',0]]},{n:'包装',multi:1,o:[['独立包装',1],['加一张小卡片',0]]}]};
const FHOURS={'咖啡':'08:00-20:00','面包烘焙':'07:30-20:30','烧烤':'17:00-03:00','夜宵':'18:00-04:00','便利店':'00:00-24:00','奶茶':'10:00-23:00','水果':'09:00-23:00','生鲜':'07:00-21:00','火锅':'11:00-02:00'};
const FCATPIC={'中餐':'food','日料':'sushi','韩餐':'bibimbap','西餐':'pasta','快餐':'rice','汉堡炸鸡':'burger','火锅':'hotpot','烧烤':'skewers','咖啡':'cafe','奶茶':'milktea','甜品':'cake','面包烘焙':'bakery','水果':'fruit','生鲜':'veggies','便利店':'snackbox','夜宵':'skewers'};
const RVW=[['阿遥','味道和店里吃的一样，送到还是热的。'],['小满','包装很干净，分量也够。'],['十一','第二次点了，稳定发挥。'],['木木','骑手很礼貌，准时送到。'],['周周','有点咸，其他都好。'],['一一','备注的要求都做到了，谢谢。']];
const RIDERS=['陈','林','周','许','叶','沈','顾','陆','唐','宋'];
function fShop(id){return S.L.food.shops.find(s=>s.id===id)}
function fMenu(sh,mid){return sh&&sh.menu.find(m=>m.id===mid)}
function fOrder(id){return S.L.food.orders.find(o=>o.id===id)}
function hmToMin(t){const [h,m]=String(t).split(':').map(Number);return (h||0)*60+(m||0)}
function fOpen(sh,d){d=d||new Date();const [a,b]=(sh.hours||'10:00-22:00').split('-');const o=hmToMin(a),c=hmToMin(b),n=d.getHours()*60+d.getMinutes();if(c>=1440&&o===0)return true;return c>o?n>=o&&n<c:(n>=o||n<c)}
function fLate(sh){const [a,b]=(sh.hours||'').split('-');const c=hmToMin(b||'22:00');return c<=360||c>=1380||sh.cat==='夜宵'||sh.cat==='烧烤'}
function fSpecType(sh,m){if(m.spec!==undefined)return m.spec;const c=sh.cat,n=m.name;if(c==='奶茶'||/奶茶|果茶|茶拿铁|柠檬茶/.test(n))return 'tea';if(c==='咖啡'||/拿铁|美式|咖啡|澳白/.test(n))return 'coffee';if(m.price<8||/汤|水|饮|可乐|蛋$|小菜|黄瓜/.test(n))return null;
 if(['面包烘焙','甜品'].includes(c))return 'bake';if(['水果','生鲜','便利店'].includes(c))return null;return 'main'}
function fFlash(){return dailyPick(S.L.food.shops.flatMap(s=>s.menu.filter(m=>m.price>=12).map(m=>s.id+'|'+m.id)),4,'flash')}
function fUnit(sh,m){return fFlash().includes(sh.id+'|'+m.id)?r2(m.price*.8):m.price}
function fixShop(s){const h=hash(s.name);const map={'面食':'中餐','轻食':'快餐','甜点':'甜品'};if(map[s.cat])s.cat=map[s.cat];if(/面包/.test(s.name))s.cat='面包烘焙';if(!FCATN.includes(s.cat))s.cat='快餐';
 s.dist=s.dist||((h%38)+4)/10;if(s.fee===undefined)s.fee=(s.tags||[]).some(t=>/免配送/.test(t))?0:[2,3,4][h%3];s.minp=s.minp||[15,20,25][h%3];if(s.pack===undefined)s.pack=s.cat==='便利店'||s.cat==='水果'?0:1;
 s.hours=s.hours||FHOURS[s.cat]||'10:00-22:30';s.notice=s.notice||'菜品现做，高峰期请耐心等待；有任何问题请先联系商家。';s.desc=s.desc||s.why||'';
 if(!s.mj){s.mj=[];(s.tags||[]).forEach(t=>{const x=String(t).match(/满\s*(\d+)\s*减\s*(\d+)/);if(x)s.mj.push([+x[1],+x[2]])})}
 s.rating=String(s.rating||'4.7');s.sales=+s.sales||300;s.mins=+s.mins||25;s.tags=s.tags||[];
 s.menu.forEach((m,i)=>{m.group=m.group||(i<2?'热销':'全部');m.sales=m.sales||(30+hash(m.name)%400);m.pic=m.pic||s.pic;m.desc=m.desc||''});
 if(!s.reviews){s.reviews=[0,1].map(i=>{const r=RVW[(h+i*3)%RVW.length];return{who:r[0],text:r[1],stars:5-(i&&h%2),ts:Date.now()-(i+1)*864e5*(1+h%5),pics:[]}})}return s}
function fSeed2(){const L=S.L,F=L.food;if(L.seedF2)return;L.seedF2=1;const M=a=>a.map(([name,price,desc,group,pic])=>({id:uid(),name,price,desc:desc||'',group:group||'',pic:pic?'b:'+pic:''}));
 const add=[
  {name:'鸭川寿司',cat:'日料',rating:'4.9',sales:740,mins:32,tags:['满 60 减 10'],pic:'b:sushi',desc:'当日到店的鱼，师傅现捏。',menu:M([['三文鱼握寿司 4 贯',38,'挪威三文鱼','招牌'],['金枪鱼赤身握寿司',42,'','招牌'],['什锦寿司拼盘',88,'12 贯','套餐'],['味噌汤',8,'','汤品'],['玉子烧',16,'微甜','小食']])},
  {name:'首尔小厨',cat:'韩餐',rating:'4.7',sales:1300,mins:30,tags:['满 35 减 6'],pic:'b:bibimbap',desc:'石锅拌饭和家常小菜。',menu:M([['石锅拌饭',32,'配一只煎蛋','招牌'],['泡菜炒饭',26,'','主食'],['部队锅（单人）',39,'','锅物'],['韩式炸鸡半只',36,'甜辣 / 原味','小食','burger'],['大麦茶',6,'','饮品']])},
  {name:'番茄与罗勒',cat:'西餐',rating:'4.8',sales:620,mins:35,tags:['满 80 减 12'],pic:'b:pasta',desc:'手工意面与小份沙拉。',menu:M([['番茄罗勒意面',42,'','意面'],['奶油蘑菇意面',46,'','意面'],['凯撒沙拉',32,'','沙拉','salad'],['烤南瓜汤',22,'','汤品'],['气泡水',10,'','饮品']])},
  {name:'白盒子汉堡',cat:'汉堡炸鸡',rating:'4.6',sales:2600,mins:22,tags:['满 30 减 5'],pic:'b:burger',desc:'现烤面包坯，牛肉饼每天绞。',menu:M([['经典芝士牛肉堡',29,'','汉堡'],['香辣鸡腿堡',22,'','汉堡'],['原味炸鸡三块',26,'','炸鸡'],['薯条（中）',12,'','小食'],['可乐',8,'','饮品']])},
  {name:'清汤小火锅',cat:'火锅',rating:'4.8',sales:980,mins:40,tags:['满 99 减 15'],pic:'b:hotpot',desc:'一人份小锅，菌汤和番茄锅底。',menu:M([['一人食菌汤锅套餐',68,'含肥牛、豆腐、青菜','套餐'],['番茄锅底',18,'','锅底'],['精选肥牛 150g',36,'','荤菜'],['手工虾滑',28,'','荤菜'],['时蔬拼盘',18,'','素菜']])},
  {name:'巷口烧鸟',cat:'烧烤',rating:'4.8',sales:1900,mins:35,tags:['满 50 减 8'],pic:'b:skewers',desc:'炭火烧鸟，开到凌晨三点。',hours:'17:00-03:00',menu:M([['鸡腿肉串 3 串',18,'盐烤 / 酱烤','串烧'],['牛五花串 3 串',24,'','串烧'],['烤饭团',10,'','主食'],['烤青椒',8,'','素串'],['乌龙茶',6,'','饮品']])},
  {name:'半糖茶室',cat:'奶茶',rating:'4.9',sales:5200,mins:20,tags:['满 25 减 3'],pic:'b:milktea',desc:'鲜奶现煮茶底，可以选糖度冰量。',menu:M([['黑糖珍珠鲜奶',19,'招牌','招牌'],['茉莉奶绿',16,'','奶茶'],['芋泥波波奶茶',21,'','奶茶'],['满杯柠檬茶',15,'','果茶'],['杨枝甘露',22,'','果茶']])},
  {name:'一颗果园',cat:'水果',rating:'4.8',sales:1500,mins:28,tags:['免配送费'],pic:'b:fruit',desc:'当季水果，切好装盒。',menu:M([['当季水果切盒',26,'约 400g','果切'],['赣南脐橙 2.5kg',39,'','整果'],['阳光玫瑰葡萄 1 串',35,'','整果'],['鲜榨橙汁',16,'','果汁']])},
  {name:'早市生鲜',cat:'生鲜',rating:'4.7',sales:2100,mins:35,tags:['满 59 减 10'],pic:'b:veggies',desc:'蔬菜、鸡蛋和牛奶，早上进货。',menu:M([['有机小油菜 300g',6.8,'','蔬菜'],['番茄 500g',7.9,'','蔬菜'],['土鸡蛋 10 枚',16.8,'','蛋奶'],['鲜牛奶 950ml',15.9,'','蛋奶'],['三文鱼刺身 200g',49,'','水产','sushi']])},
  {name:'24h 便利店',cat:'便利店',rating:'4.6',sales:3400,mins:18,tags:['满 30 减 4'],pic:'b:snackbox',desc:'全天营业，零食、饮料和日用品。',hours:'00:00-24:00',menu:M([['饭团两只装',11,'','鲜食'],['关东煮组合',15,'','鲜食','food'],['薯片',8.5,'','零食'],['矿泉水 550ml',3,'','饮品'],['纸巾一提',12,'','日用']])},
  {name:'深夜粥铺',cat:'夜宵',rating:'4.8',sales:1100,mins:30,tags:['满 30 减 6'],pic:'b:rice',desc:'只在晚上开门的砂锅粥。',hours:'20:00-04:00',menu:M([['皮蛋瘦肉粥',22,'','粥品'],['鲜虾砂锅粥',36,'','粥品'],['炒河粉',24,'','小炒','food'],['卤味拼盘',28,'','卤味','skewers']])}];
 add.forEach(x=>F.shops.push(Object.assign({id:uid(),cid:null,why:''},x)));
 F.fcoupons=[{id:uid(),title:'新人专享',min:20,off:5,exp:Date.now()+14*864e5},{id:uid(),title:'晚餐红包',min:35,off:6,exp:Date.now()+7*864e5},{id:uid(),title:'夜宵券 · 21 点后',min:30,off:8,night:1,exp:Date.now()+7*864e5}]}

/* ---- pricing (single source of truth) ---- */
function fLines(sid){const F=S.L.food;return F.cart.filter(c=>!sid||c.sid===sid).map(c=>{const sh=fShop(c.sid),m=fMenu(sh,c.mid);return m?{c,sh,m,unit:r2(fUnit(sh,m)+(c.add||0))}:null}).filter(Boolean)}
function cpValid(cp,goods){if(cp.used||cp.exp<Date.now())return false;if(cp.night){const h=new Date().getHours();if(!(h>=21||h<4))return false}return goods>=cp.min}
function fPrice(sh,lines,cpId){const goods=r2(lines.reduce((a,x)=>a+x.unit*x.c.qty,0));const n=lines.reduce((a,x)=>a+x.c.qty,0);const pack=r2(n*(sh.pack||0));const fee=sh.fee||0;
 const mj=(sh.mj||[]).filter(t=>goods>=t[0]).reduce((a,t)=>Math.max(a,t[1]),0);const nextMj=(sh.mj||[]).filter(t=>goods<t[0]).sort((a,b)=>a[0]-b[0])[0];
 const cp=cpId?S.L.food.fcoupons.find(c=>c.id===cpId&&cpValid(c,goods-mj)):null;const cpo=cp?cp.off:0;
 const total=r2(Math.max(.01,goods+pack+fee-mj-cpo));return{goods,pack,fee,mj,cp:cpo,cpId:cp?cp.id:'',total,n,short:r2(Math.max(0,sh.minp-goods)),nextMj}}
function bestCp(goods){const L=S.L.food.fcoupons.filter(c=>cpValid(c,goods)).sort((a,b)=>b.off-a.off);return L[0]?L[0].id:''}

/* ---- cart ops ---- */
function optText(o){return Object.keys(o).map(k=>Array.isArray(o[k])?o[k].join('+'):o[k]).filter(Boolean).join(' / ')}
function optAdd(type,o){let a=0;(FSPEC[type]||[]).forEach(g=>{const v=o[g.n];(Array.isArray(v)?v:[v]).forEach(x=>{const f=g.o.find(y=>y[0]===x);if(f)a+=f[1]})});return a}
function fPut(sid,mid,qty,opts,note,by,replaceKey){const F=S.L.food;const sh=fShop(sid),m=fMenu(sh,mid);if(!m)return;const ty=fSpecType(sh,m);opts=opts||{};const optTxt=optText(opts),add=optAdd(ty,opts);
 if(replaceKey){const c=F.cart.find(x=>x.key===replaceKey);if(c){Object.assign(c,{opts,optTxt,add,qty,note:note||''});save();refreshLife();return}}
 let c=F.cart.find(x=>x.sid===sid&&x.mid===mid&&x.optTxt===optTxt&&(x.note||'')===(note||'')&&(x.by||'')===(by||''));if(c)c.qty+=qty;else F.cart.push({key:uid(),sid,mid,qty,opts,optTxt,add,note:note||'',by:by||''});save();refreshLife()}
function fQuick(sid,mid,d){const F=S.L.food;const sh=fShop(sid),m=fMenu(sh,mid);if(d>0&&fSpecType(sh,m)){dishSheet(sid,mid);return}
 const c=F.cart.filter(x=>x.sid===sid&&x.mid===mid).slice(-1)[0];if(d<0){if(!c)return;c.qty--;if(c.qty<=0)F.cart=F.cart.filter(x=>x!==c);save();refreshLife();return}fPut(sid,mid,1,{},'','')}
function fQty(sid,mid){return S.L.food.cart.filter(x=>x.sid===sid&&x.mid===mid).reduce((a,c)=>a+c.qty,0)}
function fCartN(){return S.L.food.cart.reduce((a,c)=>a+c.qty,0)}

/* ---- dish sheet ---- */
function dishSheet(sid,mid,editKey){const sh=fShop(sid),m=fMenu(sh,mid);if(!m)return;const ty=fSpecType(sh,m);const G=FSPEC[ty]||[];const ed=editKey&&S.L.food.cart.find(c=>c.key===editKey);
 const o=ed?JSON.parse(JSON.stringify(ed.opts||{})):{};G.forEach(g=>{if(o[g.n]===undefined)o[g.n]=g.multi?[]:g.o[0][0]});let qty=ed?ed.qty:1;let note=ed?ed.note:'';
 const s=openSheet(`<div class="sc"><div style="padding:0 20px"><div class="photo qdimg" style="${bg(m.pic||sh.pic)}"></div></div><div class="pad24" data-b></div></div><div class="ft" data-f></div>`);
 const paint=()=>{const add=optAdd(ty,o);const unit=fUnit(sh,m)+add;const fl=fUnit(sh,m)<m.price;
  $('[data-b]',s).innerHTML=`<div class="qdh"><div class="ns" style="font-size:21px">${esc(m.name)}</div><div class="qpr"><b>¥${z2(unit)}</b>${fl?`<s>¥${z2(m.price+add)}</s>`:''}</div></div><div class="g" style="font-size:12.5px;margin-top:6px">${esc(m.desc||sh.name)} · 月售 ${m.sales} · 好评率 ${90+hash(m.name)%10}%</div>
  ${G.filter(g=>!g.when||g.when(o)).map(g=>`<div class="qsg"><div class="cap">${g.n}${g.multi?' · 可多选':''}</div><div class="seg2">${g.o.map(x=>{const onn=g.multi?o[g.n].includes(x[0]):o[g.n]===x[0];return `<span class="chip ${onn?'on':''}" data-g="${g.n}" data-v="${x[0]}">${x[0]}${x[1]?' +¥'+x[1]:''}</span>`}).join('')}</div></div>`).join('')}
  <div class="qsg"><div class="cap">备注</div><input class="qin" data-n placeholder="比如：分开装、不要太烫" value="${esc(note)}" maxlength="30"></div>
  <div class="qsg" style="display:flex;justify-content:space-between;align-items:center"><div class="cap">数量</div><div class="step"><span data-m>${I('minus','width:14px;height:14px')}</span><b>${qty}</b><span data-p class="pl">${I('plus','width:14px;height:14px;stroke:#fff')}</span></div></div>
  ${m.reviewsN?'':''}`;
  $('[data-f]',s).innerHTML=`<div class="btn o" data-x>取消</div><div class="btn d" data-ok>${ed?'保存修改':'加入购物车'} · ¥${z2(unit*qty)}</div>`;
  $$('[data-g]',s).forEach(c=>c.onclick=()=>{const g=G.find(x=>x.n===c.dataset.g);const v=c.dataset.v;if(g.multi){o[g.n]=o[g.n].includes(v)?o[g.n].filter(x=>x!==v):o[g.n].concat(v)}else o[g.n]=v;note=$('[data-n]',s).value;paint()});
  $('[data-m]',s).onclick=()=>{note=$('[data-n]',s).value;qty=Math.max(1,qty-1);paint()};$('[data-p]',s).onclick=()=>{note=$('[data-n]',s).value;qty=Math.min(99,qty+1);paint()};
  $('[data-x]',s).onclick=closeSheet;$('[data-ok]',s).onclick=()=>{note=$('[data-n]',s).value.trim();const oo={};G.forEach(g=>{if(g.when&&!g.when(o))return;if(g.multi&&!o[g.n].length)return;oo[g.n]=o[g.n]});closeSheet();fPut(sid,mid,qty,oo,note,ed?ed.by:'',editKey);toast(ed?'已修改':'已加入购物车',900)}};paint()}

/* ---- order engine ---- */
const FST=['待付款','商家接单','正在制作','等待骑手取餐','配送中','即将送达','已送达','已取消','退款处理中','已退款'];
function fStart(o){return o.at?o.at-o.dur:o.paidAt}
function fStage(o){if(['已送达','已取消','退款处理中','已退款','待付款'].includes(o.st))return o.st;const e=Date.now()-fStart(o);const f=e/o.dur;
 if(f<0)return '商家接单';if(f<.08)return '商家接单';if(f<.4)return '正在制作';if(f<.52)return '等待骑手取餐';if(f<.85)return '配送中';if(e<o.dur+(o.delay||0))return '即将送达';return '已送达'}
function fEta(o){return fStart(o)+o.dur+(o.delay||0)}
function fProg(o){return Math.max(0,Math.min(1,((Date.now()-fStart(o))/o.dur-.52)/.48))}
function fTick(){const F=S.L&&S.L.food;if(!F||!F.orders)return;let ch=false;const now=Date.now();
 F.orders.forEach(o=>{if(o.st==='待付款'&&now>o.ts+15*6e4){o.st='已取消';o.why='超时未支付，已自动取消';fLog(o,'已取消');zNotify('food','订单已取消','超时未支付 · '+o.shop,o.id);ch=true;return}
  if(o.st==='退款处理中'&&now>=o.refundAt){o.st='已退款';fLog(o,'已退款');zRefund(o.refundAmt,'退款 · '+o.shop,'外卖订单 '+o.no,'退');zNotify('food','退款成功','¥'+money(o.refundAmt)+' 已退回钱包 · '+o.shop,o.id);ch=true;return}
  if(['待付款','已送达','已取消','退款处理中','已退款'].includes(o.st))return;
  const st=fStage(o);if(st!==o.seen){o.seen=st;fLog(o,st);ch=true;const msg={商家接单:'商家已接单',正在制作:'商家正在制作',等待骑手取餐:'骑手 '+o.rider.name+' 正在赶往商家',配送中:'骑手已取餐，正在配送',即将送达:'骑手快到了，请留意',已送达:'订单已送达'}[st];
   if(st==='已送达'){o.st='已送达';o.doneAt=now;if(o.to)sendCard(o.to.cid,{ic:'food',tag:'外卖',title:'你的外卖到了',sub:o.shop+' · '+(o.to.msg||'')},false)}if(msg&&!(o.at&&st==='商家接单'&&o.seenAccept))zNotify('food',msg,o.shop,o.id);if(st==='商家接单')o.seenAccept=1}
  if(o.delay&&!o.late&&now>fStart(o)+o.dur&&o.st!=='已送达'){o.late=1;S.L.food.fcoupons.unshift({id:uid(),title:'超时补偿',min:0,off:3,exp:now+7*864e5});zNotify('food','超时提醒','骑手反馈路上有点堵，已为你发放 3 元超时补偿券',o.id);ch=true}});
 if(ch){save();refreshLife()}}
function fLog(o,st){o.log=o.log||[];if(!o.log.some(x=>x.st===st))o.log.push({st,ts:Date.now()})}
setInterval(()=>{try{fTick();sTick()}catch(e){}},4000);

/* ---- root ---- */
function openFood(){ZL.ft=ZL.ft||'home';lifeOpen(rFood)}
function fTabs(){return `<div class="qtab">${[['home','home','首页'],['orders','file2','订单'],['me','user','我的']].map(t=>`<div class="${ZL.ft===t[0]?'on':''}" data-ft="${t[0]}">${I(t[1])}<span>${t[2]}</span></div>`).join('')}</div>`}
function bindTabs(E,key,fn){$$('[data-'+key+']',E).forEach(d=>d.onclick=()=>{ZL[key]=d.dataset[key];fn();refreshLife();const sc=$('[data-sc]',E);if(sc)sc.scrollTop=0})}
function rFood(E){({home:rFHome,orders:rFOrders,me:rFMe})[ZL.ft](E)}
function fRow(s){const op=fOpen(s);return `<div class="qshop" data-s="${s.id}"><div class="photo" style="${bg(s.pic)}">${op?'':'<i>休息中</i>'}</div><div class="mt"><b>${esc(s.name)}</b><span>${I('star','width:11px;height:11px;fill:#111;stroke:none;vertical-align:-1px')} ${s.rating} · 月售 ${knum(s.sales)} · ${s.mins} 分钟 · ${s.dist}km</span><span>起送 ¥${s.minp} · ${s.fee?'配送 ¥'+s.fee:'免配送费'}${op?'':' · 可预约'}</span><div class="ftg">${(s.tags||[]).slice(0,3).map(t=>`<i>${esc(t)}</i>`).join('')}</div>${s.why&&s.cid?`<span class="fwhy">${esc(whoName(s.cid))}：${esc(s.why)}</span>`:''}</div></div>`}
function bindShops(E){$$('[data-s]',E).forEach(d=>{const s=fShop(d.dataset.s);if(!s)return;d.onclick=()=>openFshop(s.id);longPress(d,()=>actions([{t:S.L.food.favs.includes(s.id)?'取消收藏':'收藏餐厅',ic:'heart',fn:()=>fFav(s.id)},{t:'删除这家店',ic:'trash',dz:true,fn:()=>{const F=S.L.food;F.shops=F.shops.filter(x=>x!==s);F.cart=F.cart.filter(c=>c.sid!==s.id);save();refreshLife()}}],s.name))})}
function fFav(id){const F=S.L.food;F.favs=F.favs.includes(id)?F.favs.filter(x=>x!==id):[id,...F.favs];save();refreshLife();toast(F.favs.includes(id)?'已收藏':'已取消收藏',900)}
function dishCard(sh,m,extra){const u=fUnit(sh,m);return `<div class="qcard" data-d="${sh.id}|${m.id}"><div class="photo" style="${bg(m.pic||sh.pic)}">${extra||''}</div><b>${esc(m.name)}</b><span>${esc(sh.name)}</span><em>¥${z2(u)}${u<m.price?` <s>¥${z2(m.price)}</s>`:''}</em></div>`}
function bindDish(E){$$('[data-d]',E).forEach(d=>d.onclick=()=>{const [sid,mid]=d.dataset.d.split('|');const sh=fShop(sid);if(!sh)return;openFshop(sid,mid)})}
function meal(){const h=new Date().getHours();if(h<10)return['早餐时间',['面包烘焙','咖啡','中餐']];if(h<14)return['午餐时间',['中餐','快餐','韩餐','日料','西餐']];if(h<17)return['下午茶',['奶茶','咖啡','甜品','水果']];if(h<21)return['晚餐时间',['中餐','火锅','日料','西餐','韩餐']];return['夜深了',['夜宵','烧烤','便利店','奶茶']]}
function fHist(){const c={};S.L.food.orders.filter(o=>o.st!=='已取消').forEach(o=>{const sh=fShop(o.sid);if(sh)c[sh.cat]=(c[sh.cat]||0)+1});return c}
function rFHome(E){const F=S.L.food;const a=curAddr();const [ml,mc]=meal();const hist=fHist();const sh=F.shops;
 const rec=sh.filter(s=>mc.includes(s.cat)||hist[s.cat]).sort((x,y)=>(hist[y.cat]||0)-(hist[x.cat]||0)||(+y.rating)-(+x.rating)).flatMap(s=>s.menu.slice(0,2).map(m=>[s,m])).slice(0,8);
 const flash=fFlash().map(k=>{const [sid,mid]=k.split('|');const s=fShop(sid);return s?[s,fMenu(s,mid)]:null}).filter(x=>x&&x[1]);
 const recent=[...new Set(F.orders.filter(o=>o.st!=='已取消').map(o=>o.sid))].map(fShop).filter(Boolean).slice(0,6);
 const late=sh.filter(fLate).slice(0,6);const isNight=new Date().getHours()>=21||new Date().getHours()<4;
 const newi=dailyPick(sh.flatMap(s=>s.menu.map(m=>[s,m])),6,'new');const favs=F.favs.map(fShop).filter(Boolean);
 const guess=sh.slice().sort((x,y)=>((hist[y.cat]||0)*2+(+y.rating))-((hist[x.cat]||0)*2+(+x.rating))).slice(0,5);
 const sort=ZL.fsort||'综合';let near=sh.slice();near.sort({综合:(x,y)=>(fOpen(y)-fOpen(x))||(+y.rating*1000+y.sales/10)-(+x.rating*1000+x.sales/10),距离:(x,y)=>x.dist-y.dist,评分:(x,y)=>(+y.rating)-(+x.rating),销量:(x,y)=>y.sales-x.sales}[sort]);
 const end=new Date();end.setHours(Math.floor(end.getHours()/2)*2+2,0,0,0);const left=Math.max(0,end-Date.now());const cd=pad(Math.floor(left/36e5))+':'+pad(Math.floor(left/6e4)%60);
 const nightSec=late.length?`<div class="qsec"><b>深夜食堂</b><span data-go="night">全部 ›</span></div><div class="qhs" data-sc>${late.map(s=>`<div class="qcard" data-s="${s.id}"><div class="photo" style="${bg(s.pic)}"></div><b>${esc(s.name)}</b><span>营业至 ${esc(s.hours.split('-')[1])}</span><em>${s.rating} 分</em></div>`).join('')}</div>`:'';
 E.innerHTML=`${SB()}<div class="tbk"><div class="bkb tap" data-closeapp>${I('back')}<span>主屏</span></div></div><div class="faddr" data-addr>${I('map','width:16px;height:16px')}<b>${esc(a?a.addr:'添加收货地址')}</b><svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div>
 <div class="ttl" style="padding-top:8px"><div><div class="cap" style="margin-bottom:6px">zolie delivery</div><h1>外卖</h1></div><div class="tr"><div class="ib qrel" data-inbox>${I('bell')}${inboxN('food')?`<span class="badge cb">${inboxN('food')}</span>`:''}</div><div class="ib qrel" data-cart>${I('bag')}${fCartN()?`<span class="badge cb">${fCartN()}</span>`:''}</div></div></div>
 <div class="search">${I('search')}<input data-q placeholder="搜索餐厅、菜品、饮品" enterkeyhint="search"></div>
 <div class="scroll lsc" data-sc><div class="qcat">${FCATS.map(c=>`<div data-cat="${c[0]}"><div class="ic">${I(c[1])}</div><span>${c[0]}</span></div>`).join('')}</div>
 <div class="qent" data-sc>${[['together','一起点','user'],['friend','送给朋友','gift'],['book','预约点餐','clock'],['usual','常点清单','list'],['bill','饮食账单','chart'],['cp','领券','ticket']].map(x=>`<div data-ent="${x[0]}">${I(x[2])}<span>${x[1]}</span></div>`).join('')}</div>
 ${isNight?nightSec:''}
 <div class="qsec"><b>今日推荐</b><span class="g">${ml}</span></div><div class="qhs" data-sc>${rec.map(([s,m])=>dishCard(s,m)).join('')}</div>
 ${flash.length?`<div class="qsec"><b>限时优惠</b><span class="g">8 折 · 距结束 ${cd}</span></div><div class="qhs" data-sc>${flash.map(([s,m])=>dishCard(s,m,'<i>8 折</i>')).join('')}</div>`:''}
 ${recent.length?`<div class="qsec"><b>最近点过</b><span data-go="orders">订单 ›</span></div><div class="qhs" data-sc>${recent.map(s=>`<div class="qcard"><div class="photo" data-s="${s.id}" style="${bg(s.pic)}"></div><b>${esc(s.name)}</b><div class="btn o s qagain" data-again="${s.id}">再来一单</div></div>`).join('')}</div>`:''}
 <div class="qsec"><b>猜你喜欢</b><span class="g">按你的口味</span></div><div class="qhs" data-sc>${guess.map(s=>`<div class="qcard" data-s="${s.id}"><div class="photo" style="${bg(s.pic)}"></div><b>${esc(s.name)}</b><span>${esc(s.cat)} · ${s.mins} 分钟</span><em>${s.rating} 分</em></div>`).join('')}</div>
 <div class="qsec"><b>今日新品</b><span class="g">每天更新</span></div><div class="qhs" data-sc>${newi.map(([s,m])=>dishCard(s,m,'<i>NEW</i>')).join('')}</div>
 ${isNight?'':nightSec}
 ${favs.length?`<div class="qsec"><b>收藏餐厅</b><span data-go="favs">全部 ›</span></div><div class="qhs" data-sc>${favs.slice(0,6).map(s=>`<div class="qcard" data-s="${s.id}"><div class="photo" style="${bg(s.pic)}"></div><b>${esc(s.name)}</b><span>${fOpen(s)?'营业中':'休息中'}</span></div>`).join('')}</div>`:''}
 <div class="qsec"><b>附近商家</b><div class="qsort">${['综合','距离','评分','销量'].map(x=>`<span class="${sort===x?'on':''}" data-fsort="${x}">${x}</span>`).join('')}</div></div>
 ${near.map(fRow).join('')}<div class="more" data-gen>${busy.food?'生成中…':'让附近再多几家店'}${apiReady()?'':' · 需连接 API'}</div><div style="height:20px"></div></div>${fTabs()}`;
 on(E,'[data-closeapp]',closeApp);on(E,'[data-addr]',()=>addrPicker());on(E,'[data-inbox]',()=>openInbox('food'));on(E,'[data-cart]',openFCart);on(E,'[data-gen]',()=>genFood('',''));
 const q=$('[data-q]',E);q.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){const v=q.value.trim();q.blur();if(v)openFSearch(v)}};
 $$('[data-cat]',E).forEach(c=>c.onclick=()=>openFCat(c.dataset.cat));$$('[data-fsort]',E).forEach(c=>c.onclick=()=>{ZL.fsort=c.dataset.fsort;refreshLife()});
 $$('[data-ent]',E).forEach(c=>c.onclick=()=>({together:()=>togetherPick(),friend:()=>toast('选好菜后，在结算页打开「送给朋友」',2200),book:()=>toast('结算时选择「预约送达」，可指定送达时间',2200),usual:openFUsual,bill:openFBill,cp:()=>openFCoupons()})[c.dataset.ent]());
 $$('[data-go]',E).forEach(c=>c.onclick=()=>{const g=c.dataset.go;if(g==='orders'){ZL.ft='orders';refreshLife()}else if(g==='night')openFList('深夜食堂',S.L.food.shops.filter(fLate));else openFList('收藏餐厅',S.L.food.favs.map(fShop).filter(Boolean))});
 $$('[data-again]',E).forEach(b=>b.onclick=e=>{e.stopPropagation();const o=S.L.food.orders.find(x=>x.sid===b.dataset.again&&x.st!=='已取消');if(o)reorder(o)});
 bindShops(E);bindDish(E);bindTabs(E,'ft',()=>{})}
function openFList(title,list){lifePush(E=>{E.innerHTML=subHead(title)+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">${esc(title)}</div></div>${list.length?list.map(fRow).join(''):'<div class="empty"><div class="ns">这里还是空的。</div></div>'}<div class="lend"></div></div>`;bindHead(E);bindShops(E)})}
function openFCat(cat){ZL.fcat=cat;ZL.fcs=ZL.fcs||'综合';lifePush(E=>{const cat=ZL.fcat,so=ZL.fcs;let L=S.L.food.shops.filter(s=>s.cat===cat);
 const avg=s=>s.menu.reduce((a,m)=>a+m.price,0)/Math.max(1,s.menu.length);L.sort({综合:(x,y)=>(fOpen(y)-fOpen(x))||(+y.rating)-(+x.rating),销量:(x,y)=>y.sales-x.sales,评分:(x,y)=>(+y.rating)-(+x.rating),距离:(x,y)=>x.dist-y.dist,价格:(x,y)=>avg(x)-avg(y)}[so]);
 E.innerHTML=subHead('category')+`<div class="chips hx" data-sc>${FCATN.map(c=>`<span class="chip ${c===cat?'on':''}" data-c="${c}">${c}</span>`).join('')}</div><div class="qsort" style="padding:4px 24px 8px">${['综合','销量','评分','距离','价格'].map(x=>`<span class="${so===x?'on':''}" data-o="${x}">${x}${x==='价格'?' ↑':''}</span>`).join('')}</div>
 <div class="scroll" data-sc style="flex:1">${L.length?L.map(fRow).join(''):`<div class="empty le"><div class="ns">「${esc(cat)}」还没有店。</div><div class="lebt"><div class="btn d s" data-gen>${busy.food?'生成中…':'找找附近的'+esc(cat)}</div></div></div>`}<div class="lend"></div></div>`;
 bindHead(E);bindShops(E);on(E,'[data-gen]',()=>genFood(cat,''));$$('[data-c]',E).forEach(c=>c.onclick=()=>{ZL.fcat=c.dataset.c;refreshLife()});$$('[data-o]',E).forEach(c=>c.onclick=()=>{ZL.fcs=c.dataset.o;refreshLife()})})}
function openFSearch(q){ZL.fq=q;lifePush(E=>{const q=ZL.fq,ql=q.toLowerCase();const F=S.L.food;const shops=F.shops.filter(s=>(s.name+s.cat+(s.desc||'')).toLowerCase().includes(ql));const dishes=F.shops.flatMap(s=>s.menu.filter(m=>(m.name+m.desc).toLowerCase().includes(ql)).map(m=>[s,m]));
 E.innerHTML=subHead('search')+`<div class="search" style="margin-top:4px">${I('search')}<input data-q value="${esc(q)}" enterkeyhint="search"></div><div class="scroll" data-sc style="flex:1">
 ${shops.length?`<div class="qsec"><b>餐厅</b><span class="g">${shops.length}</span></div>${shops.map(fRow).join('')}`:''}
 ${dishes.length?`<div class="qsec"><b>菜品 · 饮品</b><span class="g">${dishes.length}</span></div><div class="pad24">${dishes.map(([s,m])=>`<div class="qdish" data-d="${s.id}|${m.id}"><div class="photo" style="${bg(m.pic||s.pic)}"></div><div class="mt"><b>${esc(m.name)}</b><span>${esc(s.name)} · 月售 ${m.sales}</span><em>¥${z2(fUnit(s,m))}</em></div></div>`).join('')}</div>`:''}
 ${!shops.length&&!dishes.length?`<div class="empty le"><div class="ns">没有找到「${esc(q)}」。</div><div class="lebt"><div class="btn d s" data-gen>${busy.food?'生成中…':apiReady()?'搜索附近相关的店':'连接 API 后可搜索更多'}</div></div></div>`:`<div class="more" data-gen>${busy.food?'生成中…':'搜「'+esc(q)+'」更多店'}</div>`}<div class="lend"></div></div>`;
 bindHead(E);bindShops(E);bindDish(E);on(E,'[data-gen]',()=>genFood('',q));const i=$('[data-q]',E);i.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&i.value.trim()){ZL.fq=i.value.trim();i.blur();refreshLife()}}})}

/* ---- merchant ---- */
function openFshop(id,focus){ZL.fst='menu';lifePush(E=>{const F=S.L.food;const s=fShop(id);if(!s){pop();return}const op=fOpen(s);const lines=fLines(id);const P=fPrice(s,lines,'');const fav=F.favs.includes(id);
 const groups=[...new Set(s.menu.map(m=>m.group))];const tab=ZL.fst;const avg=s.reviews.length?(s.reviews.reduce((a,r)=>a+r.stars,0)/s.reviews.length).toFixed(1):s.rating;
 E.innerHTML=subHead('store',`<div class="ib" data-fav>${I('heart',fav?'fill:#111':'')}</div><div class="ib" data-share>${I('share')}</div>`)+`<div class="scroll" data-sc style="flex:1"><div class="photo fsb" style="${bg(s.pic)}"></div><div class="pad24">
 <div class="qdh" style="margin-top:16px"><div class="ns" style="font-size:25px">${esc(s.name)}</div><span class="qst ${op?'':'off'}">${op?'营业中':'休息中'}</span></div>
 <div class="g" style="font-size:12.5px;margin-top:6px">${s.rating} 分 · 月售 ${s.sales} · ${esc(s.cat)} · ${s.dist}km</div>
 <div class="qinfo"><div><b>${s.mins} 分钟</b><span>预计送达</span></div><div><b>¥${s.minp}</b><span>起送</span></div><div><b>${s.fee?'¥'+s.fee:'免'}</b><span>配送费</span></div><div><b>${esc(s.hours)}</b><span>营业时间</span></div></div>
 ${s.desc?`<div class="g" style="font-size:13px;line-height:1.7;margin-top:12px">${esc(s.desc)}</div>`:''}
 <div class="qnote">${I('bell','width:14px;height:14px')}<span>${esc(s.notice)}</span></div>
 <div class="ftg">${(s.mj||[]).map(t=>`<i>满 ${t[0]} 减 ${t[1]}</i>`).join('')}${(s.tags||[]).filter(t=>!/满/.test(t)).map(t=>`<i>${esc(t)}</i>`).join('')}<i data-tog style="cursor:pointer">一起点 ›</i></div>
 ${s.why?`<div class="swhy">${s.cid?mono(C(s.cid)||{name:'?'},'xav'):''}<div><b>${esc(whoName(s.cid)||'店铺')}</b>${esc(s.why)}</div></div>`:''}
 <div class="seg ul" style="padding:20px 0 4px">${[['menu','点菜'],['rv','评价 '+s.reviews.length],['info','商家']].map(t=>`<span class="${tab===t[0]?'on':''}" data-t="${t[0]}">${t[1]}</span>`).join('')}</div>
 ${tab==='menu'?`<div class="chips hx" style="padding:8px 0" data-sc>${groups.map(g=>`<span class="chip" data-gj="${esc(g)}">${esc(g)}</span>`).join('')}</div>${groups.map(g=>`<div class="cap" style="margin:16px 0 2px" data-gh="${esc(g)}">${esc(g)}</div>${s.menu.filter(m=>m.group===g).map(m=>{const q=fQty(id,m.id);const u=fUnit(s,m);const ty=fSpecType(s,m);return `<div class="qfm" data-m="${m.id}"><div class="photo" style="${bg(m.pic||s.pic)}"></div><div class="mt"><b>${esc(m.name)}</b><span>${esc(m.desc||'')}${m.desc?' · ':''}月售 ${m.sales}</span><em>¥${z2(u)}${u<m.price?` <s>¥${z2(m.price)}</s>`:''}</em></div><div class="step">${ty?`<span class="qspec" data-a>选规格${q?' · '+q:''}</span>`:`${q?`<span data-dd>${I('minus','width:14px;height:14px')}</span><b>${q}</b>`:''}<span data-a class="pl">${I('plus','width:14px;height:14px;stroke:#fff')}</span>`}</div></div>`}).join('')}`).join('')}`:''}
 ${tab==='rv'?`<div class="qrvh"><b>${avg}</b><span>${'★'.repeat(Math.round(avg))}<br>${s.reviews.length} 条评价</span></div>${s.reviews.map(r=>`<div class="qrv">${mono({name:r.who})}<div class="mt"><b>${esc(r.who)}<em>${'★'.repeat(r.stars)}</em></b><span>${esc(r.text)}</span>${(r.pics||[]).length?`<div class="qrvp">${r.pics.map(k=>`<div class="photo" style="${bg(k)}"></div>`).join('')}</div>`:''}${(r.add||[]).map(t=>`<span class="g">追加：${esc(t)}</span>`).join('')}<span class="g" style="font-size:11px">${fmtFull(r.ts)}</span></div></div>`).join('')}`:''}
 ${tab==='info'?`<div class="kv ro"><span>营业时间</span><span>${esc(s.hours)}</span></div><div class="kv ro"><span>品类</span><span>${esc(s.cat)}</span></div><div class="kv ro"><span>距离</span><span>${s.dist} km</span></div><div class="kv ro"><span>打包费</span><span>¥${s.pack} / 件</span></div><div class="kv" data-chat><span>联系商家</span><span>在线聊天 ›</span></div><div class="kv ro"><span>资质</span><span>模拟商家 · 仅供角色扮演</span></div>`:''}
 </div><div style="height:130px"></div></div>
 <div class="qbar ${lines.length?'':'e'}"><div class="qbl" data-cl><div class="qbi">${I('bag','stroke:#fff')}${P.n?`<span class="badge">${P.n}</span>`:''}</div><div><b>${lines.length?'¥'+z2(P.goods):'未选购'}</b><span>${s.fee?'另需配送费 ¥'+s.fee:'免配送费'}${P.nextMj&&lines.length?' · 再买 ¥'+z2(P.nextMj[0]-P.goods)+' 减 '+P.nextMj[1]:''}</span></div></div><div class="qbr ${lines.length&&!P.short?'':'dis'}" data-ck>${!lines.length?'¥'+s.minp+' 起送':P.short?'差 ¥'+z2(P.short)+' 起送':op?'去结算':'去预约'}</div></div>`;
 bindHead(E);on(E,'[data-fav]',()=>fFav(id));on(E,'[data-tog]',()=>togetherPick(id));on(E,'[data-chat]',()=>shopChat(s));
 on(E,'[data-share]',()=>pickRole('分享给',c=>{sendCard(c.id,{ic:'food',tag:'外卖',title:s.name,sub:s.cat+' · '+s.rating+' 分'});toast('已分享给 '+c.name)}));
 $$('[data-t]',E).forEach(t=>t.onclick=()=>{ZL.fst=t.dataset.t;refreshLife()});
 $$('[data-gj]',E).forEach(c=>c.onclick=()=>{const h=$(`[data-gh="${c.dataset.gj}"]`,E);if(h)h.scrollIntoView({behavior:'smooth',block:'start'})});
 $$('[data-m]',E).forEach(r=>{const mid=r.dataset.m;r.onclick=e=>{if(e.target.closest('[data-dd]')){fQuick(id,mid,-1);return}if(e.target.closest('[data-a]')){fQuick(id,mid,1);return}dishSheet(id,mid)}});
 on(E,'[data-cl]',()=>{if(lines.length)openFCart()});on(E,'[data-ck]',()=>{if(!lines.length)return;if(P.short){toast('还差 ¥'+z2(P.short)+' 起送');return}openFCheckout(id)});
 if(focus){const r=$(`[data-m="${focus}"]`,E);if(r){setTimeout(()=>{r.scrollIntoView({block:'center'});dishSheet(id,focus)},350)}focus=null}})}
function shopChat(s,o){const log=o?(o.chat=o.chat||{shop:[],rider:[]}).shop:(s.chat=s.chat||[]);chatSheet(s.name+' · 商家',`你是外卖商家「${s.name}」（${s.cat}）的店员${o?'，顾客的订单 '+o.no+' 当前状态：'+fStage(o):''}`,log,['你好，这里是'+s.name+'，有什么需要吗？','好的，收到，我们马上处理。','已经帮你备注好了。','不好意思久等了，正在加紧做。'])}

/* ---- cart ---- */
function openFCart(){lifePush(E=>{const F=S.L.food;const sids=[...new Set(F.cart.map(c=>c.sid))].filter(fShop);
 E.innerHTML=subHead('cart · '+fCartN(),fCartN()?`<div class="btn o s" data-clr>清空</div>`:'')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">购物车</div><div class="g qsub">不同商家分开结算</div>
 ${sids.length?sids.map(sid=>{const s=fShop(sid);const L=fLines(sid);const P=fPrice(s,L,bestCp(0));return `<div class="qgrp"><div class="qgh" data-s="${sid}"><b>${esc(s.name)}</b>${fOpen(s)?'':'<span class="qst off">休息中</span>'}<svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div>
 ${L.map(x=>`<div class="qcl" data-k="${x.c.key}"><div class="photo" style="${bg(x.m.pic||s.pic)}"></div><div class="mt"><b>${esc(x.m.name)}</b>${x.c.optTxt?`<span>${esc(x.c.optTxt)}</span>`:''}${x.c.note?`<span>备注：${esc(x.c.note)}</span>`:''}${x.c.by?`<span>· ${esc(whoName(x.c.by))} 加的</span>`:''}<em>¥${z2(x.unit)}${fSpecType(s,x.m)?' <u data-e>改规格</u>':''} <u data-del>删除</u></em></div><div class="step"><span data-mm>${I('minus','width:14px;height:14px')}</span><b>${x.c.qty}</b><span data-pp class="pl">${I('plus','width:14px;height:14px;stroke:#fff')}</span></div></div>`).join('')}
 <div class="qsum"><div><span>商品</span><span>¥${money(P.goods)}</span></div><div><span>打包费</span><span>¥${money(P.pack)}</span></div><div><span>配送费</span><span>¥${money(P.fee)}</span></div>${P.mj?`<div><span>满减</span><span>−¥${money(P.mj)}</span></div>`:''}</div>
 <div class="qgf"><span>${P.short?'还差 ¥'+z2(P.short)+' 起送':'预估 ¥'+money(P.total-P.cp+0)+''}</span><div class="btn d s ${P.short?'dis':''}" data-go="${sid}">结算这家</div></div></div>`}).join(''):'<div class="empty"><div class="ns">购物车是空的。</div></div>'}</div><div class="lend"></div></div>`;
 bindHead(E);on(E,'[data-clr]',()=>confirmSheet('cart','清空外卖购物车？','所有商家的已选菜品都会移除。','清空',()=>{F.cart=[];save();refreshLife()}));
 $$('[data-s]',E).forEach(h=>h.onclick=()=>openFshop(h.dataset.s));
 $$('[data-k]',E).forEach(r=>{const c=F.cart.find(x=>x.key===r.dataset.k);on(r,'[data-mm]',()=>{c.qty--;if(c.qty<=0)F.cart=F.cart.filter(x=>x!==c);save();refreshLife()});on(r,'[data-pp]',()=>{c.qty++;save();refreshLife()});on(r,'[data-del]',()=>{F.cart=F.cart.filter(x=>x!==c);save();refreshLife()});on(r,'[data-e]',()=>dishSheet(c.sid,c.mid,c.key))});
 $$('[data-go]',E).forEach(b=>b.onclick=()=>{const s=fShop(b.dataset.go);const P=fPrice(s,fLines(s.id),'');if(P.short){toast('还差 ¥'+z2(P.short)+' 起送');return}openFCheckout(s.id)})})}

/* ---- checkout ---- */
function slots(s){const out=[];const d=new Date();d.setSeconds(0,0);d.setMinutes(Math.ceil((d.getMinutes()+s.mins+10)/15)*15);for(let i=0;i<96&&out.length<12;i++){const t=new Date(d.getTime()+i*15*6e4);const b=new Date(t.getTime()-s.mins*6e4);if(fOpen(s,b))out.push(t.getTime())}return out}
function openFCheckout(sid){const s=fShop(sid);const st={when:fOpen(s)?0:-1,at:0,cp:'',nc:false,tw:'1',note:'',gift:false,to:'',toAddr:'',msg:'',card:''};
 lifePush(E=>{const L=fLines(sid);if(!L.length){pop();return}const P=fPrice(s,L,st.cp===''?bestCp(fPrice(s,L,'').goods-fPrice(s,L,'').mj):st.cp);if(st.cp==='')st.cp=P.cpId||'none';const a=curAddr();const op=fOpen(s);const sl=slots(s);if(st.when===-1||(!op&&!st.at)){st.when=1;st.at=st.at||sl[0]||0}
 const eta=Date.now()+s.mins*6e4;const toC=st.to&&C(st.to);
 E.innerHTML=subHead('checkout')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">确认订单</div>
 <div class="qbox"><div class="qrow" data-gift><span>送给朋友</span><div class="tog ${st.gift?'on':''}"></div></div>
 ${st.gift?`<div class="qrow" data-to><span>朋友</span><b>${toC?esc(toC.name):'选择角色 ›'}</b></div><div class="fld"><label>朋友的地址</label><input data-ta value="${esc(st.toAddr)}" placeholder="${toC?esc(toC.name)+' 的住处':'朋友的收货地址'}"></div><div class="fld"><label>留言</label><input data-msg value="${esc(st.msg)}" maxlength="40" placeholder="比如：记得趁热吃"></div><div class="fld" style="border:none"><label>祝福卡</label><input data-card value="${esc(st.card)}" maxlength="40" placeholder="写在小卡片上的一句话"></div>`
 :`<div class="qrow" data-ad><span>送至</span><b>${a?esc(a.addr):'添加收货地址 ›'}</b></div>${a?`<div class="qrow ro"><span>收货人</span><b>${esc(a.name)}</b></div><div class="qrow ro" style="border:none"><span>电话</span><b>${esc(a.phone||'未填写')}</b></div>`:''}`}</div>
 <div class="qbox"><div class="qrow"><span>送达时间</span><div class="qsort">${op?`<span class="${st.when===0?'on':''}" data-w="0">立即送出</span>`:''}<span class="${st.when===1?'on':''}" data-w="1">预约送达</span></div></div>
 ${st.when===0?`<div class="g" style="font-size:12.5px;padding:2px 0 12px">预计 ${hm(eta)} 送达</div>`:sl.length?`<div class="chips hx" style="padding:4px 0 12px" data-sc>${sl.map(t=>`<span class="chip ${st.at===t?'on':''}" data-at="${t}">${new Date(t).toDateString()===new Date().toDateString()?'':'明天 '}${hm(t)}</span>`).join('')}</div>`:'<div class="g" style="font-size:12.5px;padding-bottom:12px">近 24 小时没有可预约时段</div>'}
 <div class="qrow"><span>无接触配送</span><div class="tog ${st.nc?'on':''}" data-nc></div></div><div class="qrow" style="border:none"><span>餐具</span><div class="qsort">${['0','1','2','3'].map(x=>`<span class="${st.tw===x?'on':''}" data-tw="${x}">${x==='0'?'不需要':x+' 份'}</span>`).join('')}</div></div></div>
 <div class="qbox"><div class="qgh" style="padding-top:12px"><b>${esc(s.name)}</b></div>${L.map(x=>`<div class="qrow ro"><span>${esc(x.m.name)}${x.c.optTxt?'<br><em>'+esc(x.c.optTxt)+'</em>':''}${x.c.note?'<br><em>备注：'+esc(x.c.note)+'</em>':''}</span><b>×${x.c.qty} · ¥${money(x.unit*x.c.qty)}</b></div>`).join('')}
 <div class="fld" style="border:none"><label>订单备注</label><input data-note value="${esc(st.note)}" maxlength="50" placeholder="口味、偏好等"></div></div>
 <div class="qbox"><div class="qrow" data-cp><span>外卖优惠券</span><b>${P.cp?'−¥'+money(P.cp):S.L.food.fcoupons.filter(c=>cpValid(c,P.goods-P.mj)).length?'有可用 ›':'无可用'}</b></div><div class="qrow ro" style="border:none"><span>支付方式</span><b>钱包余额 · 模拟支付</b></div></div>
 <div class="qsum" style="padding:4px 2px"><div><span>商品金额</span><span>¥${money(P.goods)}</span></div><div><span>打包费</span><span>¥${money(P.pack)}</span></div><div><span>配送费</span><span>¥${money(P.fee)}</span></div>${P.mj?`<div><span>满减</span><span>−¥${money(P.mj)}</span></div>`:''}${P.cp?`<div><span>优惠券</span><span>−¥${money(P.cp)}</span></div>`:''}<div><span>实付</span><span style="color:#111;font-weight:600">¥${money(P.total)}</span></div></div>
 </div><div style="height:30px"></div></div><div class="cbar"><div><span class="g" style="font-size:12px">实付 · 余额 ¥${money(S.L.wallet.bal)}</span><b>¥${money(P.total)}</b></div><div class="btn d" data-sub>提交订单</div></div>`;
 bindHead(E);const keep=()=>{['ta:toAddr','msg:msg','card:card','note:note'].forEach(p=>{const [k,f]=p.split(':');const i=$(`[data-${k}]`,E);if(i)st[f]=i.value.trim()})};
 on(E,'[data-gift]',()=>{keep();st.gift=!st.gift;refreshLife()});on(E,'[data-to]',()=>{keep();pickRole('送给',c=>{st.to=c.id;refreshLife()})});on(E,'[data-ad]',()=>addrPicker());
 $$('[data-w]',E).forEach(w=>w.onclick=()=>{keep();st.when=+w.dataset.w;if(st.when===1&&!st.at)st.at=sl[0]||0;refreshLife()});$$('[data-at]',E).forEach(w=>w.onclick=()=>{keep();st.at=+w.dataset.at;refreshLife()});
 on(E,'[data-nc]',()=>{keep();st.nc=!st.nc;refreshLife()});$$('[data-tw]',E).forEach(w=>w.onclick=()=>{keep();st.tw=w.dataset.tw;refreshLife()});
 on(E,'[data-cp]',()=>{keep();cpPicker(P.goods-P.mj,st.cp,id=>{st.cp=id;refreshLife()})});
 on(E,'[data-sub]',()=>{keep();if(st.gift){if(!st.to){toast('选择要送给的朋友');return}}else if(!a){toast('先添加收货地址');addrPicker();return}if(st.when===1&&!st.at){toast('选择预约时间');return}
  const P2=fPrice(s,fLines(sid),st.cp);const now=Date.now();const h=hash(now+s.name);
  const o={id:uid(),no:ordNo('W'),sid,shop:s.name,pic:s.pic,lines:L.map(x=>({mid:x.m.id,name:x.m.name,unit:x.unit,qty:x.c.qty,optTxt:x.c.optTxt,opts:x.c.opts,note:x.c.note,pic:x.m.pic||s.pic,by:x.c.by})),price:P2,
   addr:st.gift?{name:toC.name,phone:'',addr:st.toAddr||toC.name+' 的住处'}:{name:a.name,phone:a.phone,addr:a.addr},to:st.gift?{cid:st.to,msg:st.msg,card:st.card}:null,at:st.when===1?st.at:0,nc:st.nc,tw:st.tw,note:st.note,
   ts:now,paidAt:0,st:'待付款',dur:Math.max(6,s.mins*.5)*6e4,delay:h%5===0?3*6e4:0,rider:{name:RIDERS[h%RIDERS.length]+'师傅',phone:'1'+(30+h%60)+'****'+String(1000+h%9000)},log:[{st:'待付款',ts:now}],chat:{shop:[],rider:[]}};
  S.L.food.orders.unshift(o);S.L.food.cart=S.L.food.cart.filter(c=>c.sid!==sid);if(P2.cpId){const c=S.L.food.fcoupons.find(x=>x.id===P2.cpId);if(c)c.used=o.id}save();
  payBox(P2.total,s.name+' · 外卖',ok=>{if(ok)fPaid(o);else toast('订单已保存，15 分钟内可在订单里支付',2200);pop();setTimeout(()=>openFOrder(o.id),360)})})})}
function fPaid(o){if(!pay(o.price.total,{title:o.shop+(o.to?' · 送给 '+whoName(o.to.cid):''),sub:'外卖订单 '+o.no,mono:'食',ref:o.id}))return false;o.st='进行中';o.paidAt=Date.now();o.seen='';fLog(o,'商家接单');o.seen='商家接单';o.seenAccept=1;
 zNotify('food','支付成功，商家已接单',o.shop+(o.at?' · 预约 '+hm(o.at)+' 送达':''),o.id);if(o.to){const c=C(o.to.cid);if(c)sendCard(c.id,{ic:'food',tag:'外卖',title:'给你点了外卖',sub:o.shop+' · '+(o.to.card||o.to.msg||o.lines.map(l=>l.name).join('、').slice(0,24))})}save();refreshLife();return true}
function cpPicker(goods,cur,fn){const L=S.L.food.fcoupons.filter(c=>!c.used&&c.exp>Date.now());const s=openSheet(`<div class="sh"><div class="cap">coupons · 外卖专用</div><div class="ns">选择优惠券</div></div><div class="sc pad24">${L.map(c=>{const ok=cpValid(c,goods);return `<div class="qcp ${ok?'':'dis'} ${cur===c.id?'on':''}" data-c="${c.id}"><div><b>¥${c.off}</b><span>${c.min?'满 '+c.min+' 可用':'无门槛'}</span></div><div class="mt"><b>${esc(c.title)}</b><span>${ok?'可用':c.night?'21:00–04:00 可用':'未满足条件'} · ${fmtTime(c.exp)} 到期</span></div></div>`}).join('')||'<div class="g">没有优惠券。</div>'}<div class="qcp" data-c="none"><div class="mt"><b>不使用优惠券</b></div></div></div><div class="ft"><div class="btn o" data-x>关闭</div></div>`);
 $('[data-x]',s).onclick=closeSheet;$$('[data-c]',s).forEach(r=>r.onclick=()=>{const c=L.find(x=>x.id===r.dataset.c);if(c&&!cpValid(c,goods)){toast('这张券当前不可用');return}closeSheet();fn(r.dataset.c)})}

/* ---- order detail ---- */
function fStatusOf(o){return o.st==='进行中'?fStage(o):o.st}
function fMap(o,st){const p=st==='配送中'||st==='即将送达'?fProg(o):st==='已送达'?1:0;const B=t=>[(1-t)*(1-t)*60+2*(1-t)*t*150+t*t*290,(1-t)*(1-t)*150+2*(1-t)*t*90+t*t*60];const [x,y]=B(p);const pts=[];for(let k=0;k<=20;k++){const q=B(p*k/20);pts.push(q[0].toFixed(1)+' '+q[1].toFixed(1))}
 return `<div class="qmap"><svg viewBox="0 0 340 190"><g stroke="#eee" stroke-width="10" fill="none" stroke-linecap="round"><path d="M0 60h340M0 140h340M90 0v190M230 0v190M0 20l340 150"/></g><path d="M60 150 Q 150 90 290 60" stroke="#ccc" stroke-width="2" fill="none" stroke-dasharray="4 5"/>${p>0?`<polyline points="${pts.join(' ')}" stroke="#111" stroke-width="2" fill="none"/>`:''}
 <circle cx="60" cy="150" r="6" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="60" y="176" font-size="10" text-anchor="middle" fill="#888">商家</text><circle cx="290" cy="60" r="6" fill="#111"/><text x="290" y="44" font-size="10" text-anchor="middle" fill="#888">你</text>
 ${st==='等待骑手取餐'?'':`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="${x.toFixed(1)}" y="${(y+4).toFixed(1)}" font-size="10" text-anchor="middle" fill="#111" font-family="serif">${esc(o.rider.name[0])}</text>`}</svg><span class="cap">模拟地图 · 非真实定位</span></div>`}
function openFOrder(id){lifePush((E,p)=>{const o=fOrder(id);if(!o){pop();return}const st=fStatusOf(o);const s=fShop(o.sid)||{name:o.shop,pic:o.pic};const P=o.price;const live=['商家接单','正在制作','等待骑手取餐','配送中','即将送达'].includes(st);
 const steps=['商家接单','正在制作','等待骑手取餐','配送中','即将送达','已送达'];const si=steps.indexOf(st);
 const sub={待付款:'请在 '+hm(o.ts+15*6e4)+' 前完成支付',已送达:'送达于 '+hm((o.log.find(l=>l.st==='已送达')||{}).ts||o.doneAt||Date.now())+' · 感谢使用',已取消:o.why||'订单已取消',退款处理中:'退款 ¥'+money(o.refundAmt||0)+' 处理中，预计 1 分钟内到账',已退款:'¥'+money(o.refundAmt||0)+' 已退回钱包'}[st]||(o.at&&Date.now()<fStart(o)?'预约单 · '+hm(o.at)+' 送达':'预计 '+hm(fEta(o))+' 送达');
 E.innerHTML=subHead('order',`<div class="ib" data-kf>${I('chat')}</div>`)+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">${st}</div><div class="g qsub">${sub}${o.late&&live?' · 已超时，抱歉':''}</div>
 ${si>=0?`<div class="qsteps">${steps.map((x,i)=>`<div class="${i<=si?'on':''}"><i></i><span>${x.replace('等待骑手取餐','待取餐')}</span></div>`).join('')}</div>`:''}
 ${live&&si>=2?fMap(o,st):''}
 ${live||st==='已送达'?`<div class="qrider">${mono({mono:o.rider.name[0]},'av')}<div class="mt"><b>${esc(o.rider.name)}</b><span>骑手 · ${esc(o.rider.phone)} · 号码保护中（模拟）</span></div><div class="ib" data-cr>${I('chat')}</div></div>`:''}
 <div class="qacts">${st==='待付款'?`<div class="btn d s" data-pay>去支付</div><div class="btn o s" data-cancel>取消订单</div>`:''}
 ${live?`<div class="btn o s" data-cs>联系商家</div><div class="btn o s" data-iss>异常反馈</div><div class="btn o s" data-rf>${si<=1?'取消订单':'申请退款'}</div>`:''}
 ${st==='已送达'?`<div class="btn d s" data-rv>${o.review?'追加评价':'评价'}</div><div class="btn o s" data-again>再来一单</div><div class="btn o s" data-pf>配送凭证</div><div class="btn o s" data-us>加入常点</div>${o.review?`<div class="btn o s" data-mo>晒单</div>`:''}${Date.now()-(o.doneAt||0)<864e5?`<div class="btn o s" data-rf>申请售后</div>`:''}`:''}
 ${['已取消','已退款'].includes(st)?`<div class="btn o s" data-again>再来一单</div>`:''}${['已取消','已退款','已送达'].includes(st)?`<div class="btn o s" data-delo>删除订单</div>`:''}</div>
 ${o.review?`<div class="qbox"><div class="qrow ro"><span>我的评价</span><b>${'★'.repeat(o.review.stars)}</b></div><div style="font-size:13.5px;line-height:1.7;padding-bottom:10px">${esc(o.review.text)}${(o.review.add||[]).map(t=>`<div class="g">追加：${esc(t)}</div>`).join('')}</div>${(o.review.pics||[]).length?`<div class="qrvp" style="padding-bottom:12px">${o.review.pics.map(k=>`<div class="photo" style="${bg(k)}"></div>`).join('')}</div>`:''}</div>`:''}
 <div class="qbox"><div class="qgh" data-s style="padding-top:12px"><b>${esc(o.shop)}</b><svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div>${o.lines.map(l=>`<div class="qcl"><div class="photo" style="${bg(l.pic)}"></div><div class="mt"><b>${esc(l.name)}</b>${l.optTxt?`<span>${esc(l.optTxt)}</span>`:''}${l.note?`<span>备注：${esc(l.note)}</span>`:''}${l.by?`<span>${esc(whoName(l.by))} 加的</span>`:''}</div><b class="qq">×${l.qty}<br>¥${money(l.unit*l.qty)}</b></div>`).join('')}
 <div class="qsum"><div><span>商品金额</span><span>¥${money(P.goods)}</span></div><div><span>打包费</span><span>¥${money(P.pack)}</span></div><div><span>配送费</span><span>¥${money(P.fee)}</span></div>${P.mj?`<div><span>满减</span><span>−¥${money(P.mj)}</span></div>`:''}${P.cp?`<div><span>优惠券</span><span>−¥${money(P.cp)}</span></div>`:''}<div><span>${o.paidAt?'实付':'应付'}</span><span style="color:#111;font-weight:600">¥${money(P.total)}</span></div></div></div>
 <div class="qbox"><div class="qrow ro"><span>订单编号</span><b data-no>${o.no} · 复制</b></div><div class="qrow ro"><span>下单时间</span><b>${tsFull(o.ts)}</b></div><div class="qrow ro"><span>支付方式</span><b>${o.paidAt?'钱包余额（模拟）':'未支付'}</b></div>
 <div class="qrow ro"><span>${o.to?'送给':'收货人'}</span><b>${esc(o.addr.name)} ${esc(o.addr.phone||'')}</b></div><div class="qrow ro"><span>地址</span><b>${esc(o.addr.addr)}</b></div><div class="qrow ro"><span>送达</span><b>${o.at?'预约 '+fmtFull(o.at):'立即送出'}${o.nc?' · 无接触':''}</b></div><div class="qrow ro"><span>餐具</span><b>${o.tw==='0'?'不需要':o.tw+' 份'}</b></div>${o.note?`<div class="qrow ro"><span>备注</span><b>${esc(o.note)}</b></div>`:''}
 ${o.to&&(o.to.msg||o.to.card)?`<div class="qrow ro"><span>留言 / 卡片</span><b>${esc([o.to.msg,o.to.card].filter(Boolean).join(' · '))}</b></div>`:''}${(o.issues||[]).map(t=>`<div class="qrow ro"><span>异常反馈</span><b>${esc(t)}</b></div>`).join('')}<div class="qrow ro" style="border:none"><span>配送</span><b>zolie 专送 · 模拟</b></div></div>
 <div class="cap" style="margin:18px 0 6px">进度</div>${o.log.slice().reverse().map(l=>`<div class="qlog"><span>${hm(l.ts)}</span><b>${l.st}</b></div>`).join('')}
 </div><div class="lend"></div></div>`;
 bindHead(E);on(E,'[data-kf]',()=>kefu('food'));on(E,'[data-s]',()=>{if(fShop(o.sid))openFshop(o.sid)});on(E,'[data-no]',()=>{navigator.clipboard&&navigator.clipboard.writeText(o.no).catch(()=>{});toast('订单编号已复制',900)});
 on(E,'[data-pay]',()=>payBox(o.price.total,o.shop+' · 外卖',ok=>{if(ok)fPaid(o)}));
 on(E,'[data-cancel]',()=>confirmSheet('cancel','取消这个订单？','未支付，不会扣款。','取消订单',()=>{o.st='已取消';o.why='你取消了订单';fLog(o,'已取消');fFreeCp(o);save();refreshLife()}));
 on(E,'[data-cr]',()=>chatSheet(o.rider.name+' · 骑手',`你是外卖骑手${o.rider.name}，正在为 ${S.me.name} 配送「${o.shop}」的订单，当前状态：${fStatusOf(o)}`,(o.chat=o.chat||{shop:[],rider:[]}).rider,['你好，我是骑手'+o.rider.name+'。','好的，马上到。','收到，放门口可以吗？','路上有点堵，再等我几分钟。']));
 on(E,'[data-cs]',()=>shopChat(s,o));
 on(E,'[data-iss]',()=>actions(['商家出餐太慢','骑手长时间未动','送错地址','餐品洒漏','其他问题'].map(t=>({t,fn:()=>{o.issues=(o.issues||[]).concat(t);save();refreshLife();setTimeout(()=>zNotify('food','反馈已受理','「'+t+'」已转给客服处理（模拟）',o.id),1500)}})),'异常反馈'));
 $$('[data-rf]',E).forEach(b=>b.onclick=()=>fRefund(o,fStatusOf(o)));on(E,'[data-again]',()=>reorder(o));on(E,'[data-rv]',()=>fReview(o));on(E,'[data-us]',()=>{addUsual(o)});on(E,'[data-mo]',()=>shareMoment(o.shop,o.review.text,o.review.pics.length?o.review.pics:[o.pic]));
 on(E,'[data-pf]',()=>{const s2=openSheet(`<div class="sh"><div class="cap">proof · 模拟凭证</div><div class="ns">配送凭证</div></div><div class="pad24"><div class="photo" style="${bg(o.lines[0].pic)};aspect-ratio:4/3;border-radius:14px;filter:grayscale(.15)"></div><div class="g" style="font-size:12.5px;line-height:1.7;margin-top:10px">${esc(o.rider.name)} 已于 ${hm(o.doneAt||Date.now())} 送达${o.nc?'，按无接触配送放在门口':''}。<br>${esc(o.addr.addr)}</div></div><div class="ft"><div class="btn d" data-x>好</div></div>`);$('[data-x]',s2).onclick=closeSheet});
 on(E,'[data-delo]',()=>confirmSheet('delete','删除订单记录？','只删除记录，账单不受影响。','删除',()=>{S.L.food.orders=S.L.food.orders.filter(x=>x!==o);save();pop()}));
 if(live&&!p.tm){p.tm=setInterval(()=>{if(!E.isConnected){clearInterval(p.tm);return}if(stack[stack.length-1]===p&&!sheets.length)p.lr()},5000)}})}
function fFreeCp(o){if(o.price.cpId){const c=S.L.food.fcoupons.find(x=>x.id===o.price.cpId);if(c&&c.used===o.id)c.used=''}}
function fRefund(o,st){const early=['商家接单'].includes(st);const reasons=early?['不想要了','信息填错了','送达时间太久']:st==='已送达'?['餐品有问题','少送 / 错送','口味不对','包装破损']:['等太久了','不想要了','商家联系我取消'];
 actions(reasons.map(r=>({t:r,fn:()=>{const amt=st==='已送达'?r2(o.price.total*0.5):o.price.total;confirmSheet('refund',early?'取消并全额退款？':'申请退款 ¥'+money(amt)+'？',st==='已送达'?'送达后的售后按 50% 退款（模拟商家同意）。退款会退回钱包。':'退款会退回 zolie. 钱包。','提交',()=>{o.prevSt=st;o.refundAmt=amt;o.refundWhy=r;
  if(early){o.st='已取消';o.why='你取消了订单 · '+r;fLog(o,'已取消');zRefund(amt,'退款 · '+o.shop,'外卖订单 '+o.no,'退');o.st='已退款';fLog(o,'已退款');fFreeCp(o);zNotify('food','已取消并退款','¥'+money(amt)+' 已退回钱包',o.id)}
  else{o.st='退款处理中';o.refundAt=Date.now()+60e3;fLog(o,'退款处理中');zNotify('food','退款申请已提交',r+' · 商家处理中',o.id)}save();refreshLife()})}})),early?'取消原因':'退款原因')}
function reorder(o){const s=fShop(o.sid);if(!s){toast('这家店已经不在了');return}let n=0;o.lines.forEach(l=>{if(fMenu(s,l.mid)){fPut(s.id,l.mid,l.qty,l.opts||{},l.note||'','');n++}});if(!n){toast('菜品已下架');return}toast('已加入购物车',900);openFshop(s.id)}
function addUsual(o){const F=S.L.food;if(F.usual.some(u=>u.from===o.id)){toast('已经在常点清单里');return}F.usual.unshift({id:uid(),from:o.id,sid:o.sid,shop:o.shop,pic:o.pic,lines:o.lines.map(l=>({mid:l.mid,name:l.name,qty:l.qty,opts:l.opts||{},note:l.note||''}))});save();toast('已加入常点清单',1000)}
function fReview(o){if(o.review){input1('review','追加评价','补充一下吃完的感受…','发布',t=>{o.review.add=(o.review.add||[]).concat(t);const s=fShop(o.sid);const r=s&&s.reviews.find(x=>x.oid===o.id);if(r)r.add=(r.add||[]).concat(t);save();refreshLife();toast('已追加')});return}
 let stars=5,pics=[],mo=false;const s=openSheet(`<div class="sh"><div class="cap">review</div><div class="ns">评价 ${esc(o.shop)}</div></div><div class="sc pad24" data-b></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>发布</div></div>`);
 const paint=()=>{const t=$('[data-t]',s);const v=t?t.value:'';$('[data-b]',s).innerHTML=`<div class="qstars">${[1,2,3,4,5].map(i=>`<span data-st="${i}" class="${i<=stars?'on':''}">★</span>`).join('')}</div><div class="fld"><label>评价</label><textarea data-t rows="3" placeholder="味道、分量、包装、配送…">${esc(v)}</textarea></div>
  <div class="qrvp" style="margin:12px 0">${pics.map(k=>`<div class="photo" style="${bg(k)}"></div>`).join('')}${pics.length<3?`<div class="qaddp" data-ap>${I('img')}</div>`:''}</div><div class="qrow" data-mo style="border:none"><span>同时晒到朋友圈</span><div class="tog ${mo?'on':''}"></div></div>`;
  $$('[data-st]',s).forEach(x=>x.onclick=()=>{stars=+x.dataset.st;paint()});const ap=$('[data-ap]',s);if(ap)ap.onclick=async()=>{const f=await pickFile('image/*');if(!f)return;const d=await fileToImg(f,900);pics.push(await putImg(d));paint()};$('[data-mo]',s).onclick=()=>{mo=!mo;paint()}};paint();
 $('[data-x]',s).onclick=closeSheet;$('[data-ok]',s).onclick=()=>{const t=$('[data-t]',s).value.trim()||'好评，下次还点。';o.review={stars,text:t,pics,ts:Date.now(),add:[]};const sh=fShop(o.sid);if(sh)sh.reviews.unshift({oid:o.id,who:S.me.name,stars,text:t,pics,ts:Date.now()});closeSheet();if(mo)shareMoment(o.shop,t,pics.length?pics:[o.pic],true);save();refreshLife();toast('评价已发布')}}
function shareMoment(title,text,pics,quiet){const t=(text||'')+(title?'  · '+title:'');S.L.moments.unshift({id:uid(),who:'me',text:t,pics:(pics||[]).slice(0,9),loc:'',ts:Date.now(),likes:[],liked:false,comments:[]});save();toast('已晒到朋友圈',1200);if(typeof momentReact==='function'&&apiReady())try{momentReact(S.L.moments[0])}catch(e){}}

/* ---- orders tab ---- */
function fOrdCard(o){const st=fStatusOf(o);return `<div class="qord" data-o="${o.id}"><div class="qoh"><div class="photo" style="${bg(o.pic)}"></div><b>${esc(o.shop)}</b><span>${st}</span></div><div class="g qol">${esc(o.lines.map(l=>l.name+(l.qty>1?' ×'+l.qty:'')).join('、'))}</div><div class="qoh"><span class="g" style="font-size:12px">${fmtFull(o.ts)}${o.to?' · 送给 '+esc(whoName(o.to.cid)):''}</span><b>¥${money(o.price.total)}</b></div>
 <div class="qacts r">${st==='待付款'?'<div class="btn d s" data-pay>去支付</div>':''}${st==='已送达'&&!o.review?'<div class="btn o s" data-rv>评价</div>':''}${['已送达','已取消','已退款'].includes(st)?'<div class="btn o s" data-again>再来一单</div>':''}</div></div>`}
function rFOrders(E){const F=S.L.food;const f=ZL.fof||'全部';const L=F.orders.filter(o=>{const st=fStatusOf(o);return f==='全部'||(f==='进行中'&&['待付款','商家接单','正在制作','等待骑手取餐','配送中','即将送达'].includes(st))||(f==='待评价'&&st==='已送达'&&!o.review)||(f==='退款'&&['退款处理中','已退款'].includes(st))});
 E.innerHTML=appHead('orders','订单',`<div class="ib" data-kf>${I('chat')}</div>`)+`<div class="seg ul">${['全部','进行中','待评价','退款'].map(x=>`<span class="${f===x?'on':''}" data-f="${x}">${x}</span>`).join('')}</div><div class="scroll lsc" data-sc><div class="pad24">${L.length?L.map(fOrdCard).join(''):'<div class="empty"><div class="ns">还没有订单。</div></div>'}</div><div style="height:20px"></div></div>${fTabs()}`;
 bindHead(E);bindTabs(E,'ft',()=>{});on(E,'[data-kf]',()=>kefu('food'));$$('[data-f]',E).forEach(x=>x.onclick=()=>{ZL.fof=x.dataset.f;refreshLife()});
 $$('[data-o]',E).forEach(r=>{const o=fOrder(r.dataset.o);r.onclick=e=>{if(e.target.closest('[data-pay]')){payBox(o.price.total,o.shop,ok=>{if(ok)fPaid(o)});return}if(e.target.closest('[data-rv]')){fReview(o);return}if(e.target.closest('[data-again]')){reorder(o);return}openFOrder(o.id)};
  longPress(r,()=>actions([{t:'删除订单记录',ic:'trash',dz:true,fn:()=>{if(fStatusOf(o)!=='已送达'&&!['已取消','已退款'].includes(o.st)){toast('进行中的订单不能删除');return}F.orders=F.orders.filter(x=>x!==o);save();refreshLife()}}]))})}

/* ---- me tab ---- */
function rFMe(E){const F=S.L.food;const cps=F.fcoupons.filter(c=>!c.used&&c.exp>Date.now()).length;const m=new Date();const mon=F.orders.filter(o=>o.paidAt&&new Date(o.paidAt).getMonth()===m.getMonth()&&new Date(o.paidAt).getFullYear()===m.getFullYear()&&o.st!=='已退款').reduce((a,o)=>a+o.price.total,0);
 E.innerHTML=appHead('me','我的')+`<div class="scroll lsc" data-sc><div class="qme" data-prof>${mono(whoMono('me'),'',"width:58px;height:58px;font-size:24px")}<div class="mt"><b>${esc(S.me.name)}</b><span>zolie 账号 · 外卖与商店共用</span></div></div>
 <div class="qstat"><div data-k="wallet"><b>¥${z2(S.L.wallet.bal)}</b><span>钱包余额</span></div><div data-k="cp"><b>${cps}</b><span>外卖券</span></div><div data-k="fav"><b>${F.favs.length}</b><span>收藏</span></div><div data-k="bill"><b>¥${z2(mon)}</b><span>本月外卖</span></div></div>
 <div class="grp" style="margin-top:14px">${[['addr','map','地址管理',addrs().length+' 个'],['cp','ticket','外卖优惠券',cps+' 张'],['fav','heart','收藏餐厅',''],['usual','list','我的常点',F.usual.length+''],['bill','chart','饮食账单',''],['inbox','bell','消息中心',inboxN('food')?inboxN('food')+' 条未读':'']].map(r=>`<div class="r" data-k="${r[0]}">${I(r[1])}<span class="k">${r[2]}</span><span class="v">${r[3]}</span><svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div>`).join('')}</div>
 <div class="grp" style="margin-top:14px">${[['pay','wallet','支付记录',''],['kefu','chat','联系客服',apiReady()?'':'模拟'],['notify','bell','订单通知',''],['acct','user','账号设置','']].map(r=>`<div class="r" data-k="${r[0]}">${I(r[1])}<span class="k">${r[2]}</span>${r[0]==='notify'?`<div class="tog ${zAcct().notify?'on':''}"></div>`:`<span class="v">${r[3]}</span><svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>`}</div>`).join('')}</div><div style="height:30px"></div></div>${fTabs()}`;
 bindHead(E);bindTabs(E,'ft',()=>{});const acts={wallet:openWallet,addr:()=>addrPicker(),cp:()=>openFCoupons(),fav:()=>openFList('收藏餐厅',F.favs.map(fShop).filter(Boolean)),usual:openFUsual,bill:openFBill,inbox:()=>openInbox(),pay:()=>openPayLog(),kefu:()=>kefu('food'),notify:()=>{zAcct().notify=!zAcct().notify;save();refreshLife()},acct:acctForm,prof:acctForm};
 $$('[data-k]',E).forEach(r=>r.onclick=()=>acts[r.dataset.k]&&acts[r.dataset.k]());on(E,'[data-prof]',acctForm)}
function acctForm(){form({cap:'account · 共用',title:'账号设置',fields:[{k:'name',label:'名字',val:S.me.name,max:16},{k:'mono',label:'头像字',val:S.me.mono||'',ph:S.me.name.slice(0,1),max:2}],onok:v=>{if(!v.name){toast('名字不能为空');return false}S.me.name=v.name;S.me.mono=v.mono;save();refreshLife()}})}
function openPayLog(){lifePush(E=>{const tx=S.L.wallet.tx;const sum=k=>tx.filter(t=>t.mono===k&&t.amt<0).reduce((a,t)=>a-t.amt,0);
 E.innerHTML=subHead('payments')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">支付记录</div><div class="g qsub">外卖、商店与钱包共用一本账</div><div class="qstat" style="margin:14px 0 0;padding:0"><div><b>¥${z2(sum('食'))}</b><span>外卖支出</span></div><div><b>¥${z2(sum('购'))}</b><span>商店支出</span></div><div><b>¥${z2(tx.filter(t=>t.mono==='退').reduce((a,t)=>a+t.amt,0))}</b><span>退款</span></div></div>
 ${tx.length?`<div class="lst" style="margin-top:10px">${tx.slice(0,100).map(t=>`<div class="li">${mono({mono:t.mono||'?'},'av')}<div class="tx wx"><div><b>${esc(t.title)}</b><span>${fmtFull(t.ts)}${t.sub?' · '+esc(t.sub):''}</span></div><b class="${t.amt<0?'neg':''}">${t.amt<0?'− ':'+ '}${money(Math.abs(t.amt))}</b></div></div>`).join('')}</div>`:'<div class="empty"><div class="ns">还没有记录。</div></div>'}</div><div class="lend"></div></div>`;bindHead(E)})}
function openFCoupons(){lifePush(E=>{const F=S.L.food;const today=dayKey();F.claimed=F.claimed||{};const cl=[['今日红包',25,4],['下午茶券',20,3],['大额满减',60,12]];
 E.innerHTML=subHead('coupons')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">外卖优惠券</div><div class="g qsub">仅限外卖使用，与商店券分开</div><div class="cap" style="margin:18px 0 8px">领券中心 · 每天更新</div>
 ${cl.map((c,i)=>{const got=F.claimed[today+i];return `<div class="qcp ${got?'dis':''}" data-cl="${i}"><div><b>¥${c[2]}</b><span>满 ${c[1]} 可用</span></div><div class="mt"><b>${c[0]}</b><span>领取后 3 天有效</span></div><div class="btn ${got?'o':'d'} s">${got?'已领取':'领取'}</div></div>`}).join('')}
 <div class="cap" style="margin:22px 0 8px">我的券</div>${F.fcoupons.map(c=>{const bad=c.used||c.exp<Date.now();return `<div class="qcp ${bad?'dis':''}"><div><b>¥${c.off}</b><span>${c.min?'满 '+c.min:'无门槛'}</span></div><div class="mt"><b>${esc(c.title)}</b><span>${c.used?'已使用':c.exp<Date.now()?'已过期':fmtTime(c.exp)+' 到期'}${c.night?' · 21:00–04:00':''}</span></div></div>`}).join('')||'<div class="g">还没有券。</div>'}</div><div class="lend"></div></div>`;
 bindHead(E);$$('[data-cl]',E).forEach(r=>r.onclick=()=>{const i=+r.dataset.cl;if(F.claimed[today+i])return;F.claimed[today+i]=1;const c=cl[i];F.fcoupons.unshift({id:uid(),title:c[0],min:c[1],off:c[2],exp:Date.now()+3*864e5});save();refreshLife();toast('已领取',900)})})}
function openFUsual(){lifePush(E=>{const F=S.L.food;const cnt={};F.orders.filter(o=>o.paidAt).forEach(o=>o.lines.forEach(l=>{const k=o.sid+'|'+l.mid;cnt[k]=(cnt[k]||0)+l.qty}));const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([k,n])=>{const [sid,mid]=k.split('|');const s=fShop(sid),m=fMenu(s,mid);return m?[s,m,n]:null}).filter(Boolean);
 E.innerHTML=subHead('reorder')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">我的常点</div><div class="g qsub">一键复购 · 在订单详情点「加入常点」</div>
 ${F.usual.length?F.usual.map(u=>`<div class="qord" data-u="${u.id}"><div class="qoh"><div class="photo" style="${bg(u.pic)}"></div><b>${esc(u.shop)}</b><span data-del>移除</span></div><div class="g qol">${esc(u.lines.map(l=>l.name+(l.qty>1?' ×'+l.qty:'')).join('、'))}</div><div class="qacts r"><div class="btn d s" data-buy>一键复购</div></div></div>`).join(''):'<div class="g" style="padding:16px 0;font-size:13px">还没有常点清单。</div>'}
 ${top.length?`<div class="cap" style="margin:20px 0 6px">点得最多</div>${top.map(([s,m,n])=>`<div class="qdish" data-d="${s.id}|${m.id}"><div class="photo" style="${bg(m.pic||s.pic)}"></div><div class="mt"><b>${esc(m.name)}</b><span>${esc(s.name)} · 点过 ${n} 份</span><em>¥${z2(fUnit(s,m))}</em></div></div>`).join('')}`:''}</div><div class="lend"></div></div>`;
 bindHead(E);bindDish(E);$$('[data-u]',E).forEach(r=>{const u=F.usual.find(x=>x.id===r.dataset.u);on(r,'[data-del]',()=>{F.usual=F.usual.filter(x=>x!==u);save();refreshLife()});on(r,'[data-buy]',()=>{const s=fShop(u.sid);if(!s){toast('这家店已经不在了');return}u.lines.forEach(l=>{if(fMenu(s,l.mid))fPut(s.id,l.mid,l.qty,l.opts,l.note,'')});const P=fPrice(s,fLines(s.id),'');if(P.short){toast('还差 ¥'+z2(P.short)+' 起送');openFshop(s.id)}else openFCheckout(s.id)})})})}
function openFBill(){ZL.fbm=ZL.fbm||'月';lifePush(E=>{const F=S.L.food;const md=ZL.fbm;const now=new Date();const paid=F.orders.filter(o=>o.paidAt&&o.st!=='已退款');
 const inR=o=>{const d=new Date(o.paidAt);return md==='日'?d.toDateString()===now.toDateString():d.getMonth()===now.getMonth()&&d.getFullYear()===now.getFullYear()};const L=paid.filter(inR);const tot=L.reduce((a,o)=>a+o.price.total,0);
 const wk=paid.filter(o=>Date.now()-o.paidAt<28*864e5).length/4;const byCat={},byShop={},byDish={};L.forEach(o=>{const s=fShop(o.sid);const c=s?s.cat:'其他';byCat[c]=(byCat[c]||0)+o.price.total;byShop[o.shop]=(byShop[o.shop]||0)+1;o.lines.forEach(l=>byDish[l.name]=(byDish[l.name]||0)+l.qty)});
 const mx=Math.max(1,...Object.values(byCat));const days=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);days.push([d,paid.filter(o=>new Date(o.paidAt).toDateString()===d.toDateString()).reduce((a,o)=>a+o.price.total,0)])}const dm=Math.max(1,...days.map(x=>x[1]));
 E.innerHTML=subHead('food bill')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">饮食账单</div><div class="qsort" style="margin:10px 0">${['日','月'].map(x=>`<span class="${md===x?'on':''}" data-m="${x}">${x==='日'?'今天':'本月'}</span>`).join('')}</div>
 <div class="qbig">¥${money(tot)}</div><div class="g qsub">${L.length} 单 · 平均 ¥${money(L.length?tot/L.length:0)} / 单 · 近四周约每周 ${wk.toFixed(1)} 次</div>
 <div class="cap" style="margin:22px 0 8px">近 7 天</div><div class="qbars">${days.map(([d,v])=>`<div><i style="height:${Math.round(v/dm*80)+2}px"></i><span>${d.getDate()}</span></div>`).join('')}</div>
 <div class="cap" style="margin:22px 0 8px">分类</div>${Object.entries(byCat).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="qhb"><span>${esc(k)}</span><div><i style="width:${v/mx*100}%"></i></div><b>¥${z2(v)}</b></div>`).join('')||'<div class="g" style="font-size:13px">这段时间还没有外卖。</div>'}
 <div class="cap" style="margin:22px 0 8px">常点</div>${Object.entries(byDish).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([k,v],i)=>`<div class="qlog"><span>${i+1}</span><b>${esc(k)}</b><em>${v} 份</em></div>`).join('')||'<div class="g" style="font-size:13px">—</div>'}
 <div class="cap" style="margin:22px 0 8px">常去的店</div>${Object.entries(byShop).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k,v],i)=>`<div class="qlog"><span>${i+1}</span><b>${esc(k)}</b><em>${v} 次</em></div>`).join('')||'<div class="g" style="font-size:13px">—</div>'}</div><div class="lend"></div></div>`;
 bindHead(E);$$('[data-m]',E).forEach(x=>x.onclick=()=>{ZL.fbm=x.dataset.m;refreshLife()})})}

/* ---- together (一起点) ---- */
function togetherPick(sid){if(!apiReady()){const s=openSheet(`<div class="sh"><div class="cap">together · 未开放</div><div class="ns">一起点外卖</div></div><div class="pad24"><div style="font-size:13.5px;line-height:1.8;color:#555">连接 API 后，可以邀请角色加入你的购物车，他们会按自己的口味加菜，然后你一起结算。</div></div><div class="ft"><div class="btn o" data-x>关闭</div><div class="btn d" data-go>去连接 API</div></div>`);$('[data-x]',s).onclick=closeSheet;$('[data-go]',s).onclick=()=>{closeSheet();openApp(3)};return}
 if(!roles().length){toast('先在 通信 里新建一个角色');return}
 const go=id=>pickRole('邀请谁一起点',c=>togetherGen(id,c));if(sid)go(sid);else{const rec=S.L.food.cart[0];if(rec)go(rec.sid);else actions(S.L.food.shops.filter(fOpen).slice(0,8).map(s=>({t:s.name,ic:'food',fn:()=>go(s.id)})),'先选一家店')}}
async function togetherGen(sid,c){const s=fShop(sid);const j=await gen('food_t',`${S.me.name} 在外卖店「${s.name}」开了一个共享订单，邀请「${c.name}」一起点。菜单：${s.menu.map(m=>m.name+' ¥'+m.price).join('；')}。请以 ${c.name} 的口味和人设，从菜单里选 1-2 样（必须是菜单里的原名），可以写一句备注和一句对 ${S.me.name} 说的话。返回 JSON：{"items":[{"name":"菜名","qty":1,"note":"备注或空"}],"msg":"一句话"}`,{max:500});
 if(!j)return;let n=0;(arr(j,'items')||[]).slice(0,3).forEach(x=>{const m=s.menu.find(mm=>mm.name===x.name)||s.menu.find(mm=>String(x.name||'').includes(mm.name)||mm.name.includes(String(x.name||'')));if(m){fPut(sid,m.id,Math.max(1,Math.min(3,+x.qty||1)),{},str(x.note,20),c.id);n++}});
 if(j.msg)addMsg(c.id,{from:'them',type:'text',text:str(j.msg,200)});save();refreshLife();toast(n?c.name+' 加了 '+n+' 样菜':c.name+' 没有选到菜单里的菜',2000);if(n&&!stack.some(p=>p.el.isConnected&&$('.qbar',p.el)))openFshop(sid)}

/* ---- generate ---- */
async function genFood(cat,q){const j=await gen('food',`生成 4 家附近的外卖店，给 ${S.me.name} 自己点${cat?`，类别都是「${cat}」`:''}${q?`，和「${q}」相关`:''}。cat 只能是：${FCATN.join('、')}。返回 JSON 数组：{"name":"店名","cat":"类别","rating":4.8,"sales":数字,"mins":数字,"hours":"10:00-22:00 这样的营业时间","minp":起送价数字,"fee":配送费数字,"mj":[[满多少,减多少]],"notice":"一句店铺公告","desc":"一句简介","pic":"配图名","who":"如果有角色且这家是他常点的，填角色名，否则空","why":"角色的评价或空","menu":[{"name":"菜名","price":数字,"desc":"一句描述","group":"菜品分类如 招牌/主食/饮品"}，5-7 个]}`,{max:2400,needRoles:false});
 const a=arr(j,'shops');if(!a||!a.length)return;
 const items=a.slice(0,6).map(x=>{const c=roleBy(x.who);const ct=FCATN.includes(x.cat)?x.cat:(cat||'快餐');const hv=/^\d{1,2}:\d{2}-\d{1,2}:\d{2}$/.test(String(x.hours||''))?x.hours:'';
  return fixShop({id:uid(),name:str(x.name,20)||'小店',cat:ct,rating:Math.min(5,Math.max(3.5,+x.rating||4.7)).toFixed(1),sales:Math.max(10,Math.round(+x.sales||500)),mins:Math.max(10,Math.min(60,Math.round(+x.mins||25))),hours:hv,minp:Math.max(0,Math.min(80,Math.round(+x.minp||20))),fee:Math.max(0,Math.min(10,+x.fee||0)),
  mj:(Array.isArray(x.mj)?x.mj:[]).filter(t=>Array.isArray(t)&&+t[0]>+t[1]&&+t[1]>0).map(t=>[+t[0],+t[1]]).slice(0,3),notice:str(x.notice,60),desc:str(x.desc,60),tags:[],pic:x.pic&&PICS[String(x.pic).replace(/^b:/,'')]?bpic(x.pic):'b:'+(FCATPIC[ct]||'food'),cid:c?c.id:null,why:str(x.why,80),
  menu:(Array.isArray(x.menu)?x.menu:[]).slice(0,8).map(m=>({id:uid(),name:str(m&&m.name,20)||'招牌',price:Math.max(1,Math.round((+(m&&m.price)||18)*100)/100),desc:str(m&&m.desc,40),group:str(m&&m.group,6)}))})}).filter(s=>s.menu.length);
 S.L.food.shops=items.concat(S.L.food.shops).slice(0,80);save();refreshLife();toast('找到 '+items.length+' 家店',1400)}
/* ============ ZOLIE 商店 ============ */
const SCATS=[['服装穿搭','hanger',['女装','男装','鞋履','包袋','配饰','首饰','内搭','运动服饰']],['美妆护肤','lipstick',['护肤','彩妆','香氛','身体护理','美妆工具']],['家居生活','sofa',['家居用品','床上用品','装饰摆件','收纳用品','厨房用品','灯具']],['数码科技','plug',['手机配件','耳机','电脑配件','摄影设备','智能设备']],['零食食品','cookie',['休闲零食','饮品','糖果','烘焙','礼盒']],['文具杂货','pen',['笔记本','文具','手账','桌面用品','创意杂货']]];
const SCATN=SCATS.map(c=>c[0]);const SSUB={};SCATS.forEach(c=>c[2].forEach(s=>SSUB[s]=c[0]));
const BRANDS={'服装穿搭':['HAKU 白日','只做基础款。好的面料，简单的剪裁，能穿很多年。','浙江杭州'],'美妆护肤':['Lumi 露米','成分简单、气味克制的日常护肤与彩妆。','上海'],'家居生活':['SUQI 素栖','让房间安静下来的家居小物。','广东佛山'],'数码科技':['ORBIT 轨','好看也好用的数码小件。','广东深圳'],'零食食品':['Kokuchi 小口','一口的分量，刚刚好的甜。','福建厦门'],'文具杂货':['Paperroom 纸间','纸、笔，和写字时的那点安静。','浙江义乌']};
const SPECS={'女装':[['颜色',['白','米','灰','黑']],['尺码',['S','M','L','XL']]],'男装':[['颜色',['白','浅蓝','灰']],['尺码',['M','L','XL','XXL']]],'内搭':[['颜色',['白','黑','燕麦']],['尺码',['S','M','L']]],'运动服饰':[['颜色',['白','黑']],['尺码',['S','M','L','XL']]],'鞋履':[['颜色',['白','米白']],['尺码',['35','36','37','38','39','40','41','42','43']]],
 '包袋':[['颜色',['米白','黑']]],'配饰':[['颜色',['灰','米','黑']]],'首饰':[['款式',['银色','金色']]],'护肤':[['规格',['30ml','50ml']]],'彩妆':[['色号',['01 裸杏','02 豆沙','03 枫叶']]],'香氛':[['规格',['30ml','50ml']]],'身体护理':[['规格',['250ml','400ml']]],'美妆工具':[['款式',['标准']]],
 '床上用品':[['颜色',['白','浅灰']],['尺寸',['1.5m 床','1.8m 床']]],'灯具':[['颜色',['白','米']]],'家居用品':[['颜色',['白','灰']]],'厨房用品':[['颜色',['白','米']]],'装饰摆件':[['款式',['标准']]],'收纳用品':[['规格',['小号','大号']]],
 '耳机':[['颜色',['白','黑']]],'手机配件':[['型号',['iPhone 15','iPhone 16','iPhone 17']],['颜色',['透明','白']]],'摄影设备':[['颜色',['银黑','全黑']],['套餐',['单机','含 32G 卡']]],'电脑配件':[['颜色',['白','灰']]],'智能设备':[['颜色',['白']]],
 '休闲零食':[['口味',['原味','海盐','微辣']]],'饮品':[['规格',['10 包','20 包']]],'糖果':[['口味',['混合']]],'烘焙':[['规格',['单罐','两罐装']]],'礼盒':[['规格',['标准礼盒']]],'笔记本':[['规格',['A5','B5']]],'文具':[['颜色',['黑','白','混色']]],'手账':[['款式',['素色','格纹']]],'桌面用品':[['颜色',['白','灰']]],'创意杂货':[['款式',['标准']]]};
const SMAT={'服装穿搭':'棉 / 羊毛混纺（以吊牌为准）','美妆护肤':'详见包装成分表','家居生活':'棉、陶瓷、木（依款式）','数码科技':'铝合金 / 工程塑料','零食食品':'详见包装配料表','文具杂货':'纸、塑料、金属'};
const SUBMAT={'鞋履':'头层牛皮 / 橡胶大底','首饰':'925 银 / 淡水珍珠','包袋':'帆布 / 棉','配饰':'羊毛混纺','耳机':'工程塑料 · 蓝牙 5.3','摄影设备':'金属机身','手机配件':'TPU / 磁吸','床上用品':'100% 长绒棉','灯具':'PP 灯罩 / 金属底座','厨房用品':'陶瓷','文具':'塑料 / 金属','笔记本':'道林纸 100g','手账':'和纸'};
const SUBSIZE={'鞋履':'35–43 码，标准码','首饰':'链长 40 + 5 cm','耳机':'耳机约 2.5 cm · 盒 6 × 5 cm','床上用品':'被套 200 × 230 cm','笔记本':'A5 148 × 210 mm','香氛':'见规格','护肤':'见规格','彩妆':'见色号','包袋':'38 × 34 × 10 cm'};
const SEASONS=['春','夏','秋','冬','四季'];
function sItem(id){return S.L.shop.items.find(i=>i.id===id)}
function sOrder(id){return S.L.shop.orders.find(o=>o.id===id)}
function soldN(i){if(typeof i.soldN==='number')return i.soldN;const m=String(i.sold||'0').match(/([\d.]+)\s*(k|w)?/i);let n=m?parseFloat(m[1]):0;if(m&&m[2])n*=m[2].toLowerCase()==='k'?1000:10000;return Math.round(n)}
function guessSub(n){const R=[[/衬衫|牛津/,'女装'],[/开衫|毛衣|针织衫|大衣|裙/,'女装'],[/围巾|帽|手套/,'配饰'],[/拖鞋|鞋/,'鞋履'],[/包/,'包袋'],[/项链|戒指|耳环|锁骨链|手链/,'首饰'],[/打底|背心|内搭/,'内搭'],[/马克杯|杯|碗|盘/,'厨房用品'],[/蜡烛|香薰|花瓶/,'装饰摆件'],[/浴巾|毛巾/,'家居用品'],[/四件套|枕|被/,'床上用品'],[/灯/,'灯具'],[/笔记本|本子/,'笔记本'],[/笔/,'文具'],[/信纸|胶带|贴纸/,'手账'],[/书衣|书签/,'创意杂货'],[/精华|乳|面霜|水/,'护肤'],[/唇|粉/,'彩妆'],[/香水/,'香氛'],[/耳机/,'耳机'],[/相机/,'摄影设备'],[/曲奇|饼干/,'烘焙'],[/咖啡|茶/,'饮品'],[/礼盒/,'礼盒']];for(const [r,s] of R)if(r.test(n))return s;return '创意杂货'}
function fixItem(i){const h=hash(i.name);if(!SSUB[i.sub])i.sub=guessSub(i.name);i.cat=SSUB[i.sub];const B=BRANDS[i.cat];i.brand=i.brand||B[0];i.soldN=soldN(i);i.sku=i.sku||'ZL'+String(h%1e8).padStart(8,'0');
 if(i.orig===undefined)i.orig=h%3===0?Math.round(i.price*1.25):0;if(i.stock===undefined)i.stock=h%11===0?3:20+h%180;i.specs=i.specs||(SPECS[i.sub]||[['款式',['标准']]]).map(([n,o])=>({n,o}));
 i.mat=i.mat||SUBMAT[i.sub]||SMAT[i.cat];i.size=i.size||SUBSIZE[i.sub]||({'服装穿搭':'S 衣长 64 / M 66 / L 68 cm','数码科技':'约 6 × 5 × 2.5 cm','零食食品':'净含量见包装','美妆护肤':'见规格'}[i.cat]||'约 20 × 15 × 8 cm');i.from=i.from||B[2];i.ship=i.ship||(h%2?'48 小时内发货':'24 小时内发货');
 i.season=i.season||(/围巾|毛衣|开衫|针织|大衣|羊毛|热/.test(i.name)?'冬':/凉|短袖|防晒|冰/.test(i.name)?'夏':/衬衫|风衣/.test(i.name)?'春':'四季');i.ts=i.ts||Date.now()-(h%10)*864e5;i.desc=i.desc||'';i.pics=i.pics&&i.pics.length?i.pics:[i.pic];
 if(!i.reviews){i.reviews=[0,1].map(k=>{const r=[['阿遥','质感比想象的好，颜色很干净。'],['小满','包装很用心，送人也合适。'],['十一','回购第二次了。'],['木木','发货很快，和图片一致。'],['周周','尺寸略大，整体满意。']][(h+k*2)%5];return{who:r[0],text:r[1],stars:5-(k&&h%2),ts:Date.now()-(k+2)*864e5}})}return i}
function sSeed2(){const L=S.L,SH=L.shop;if(L.seedS2)return;L.seedS2=1;const now=Date.now();
 [['白色皮质小白鞋','鞋履',399,'sneakers'],['珍珠锁骨链','首饰',229,'necklace'],['素圈银戒指','首饰',129,'necklace'],['男款牛津纺衬衫','男装',219,'shirt'],['圆领纯棉打底衫','内搭',79,'shirt'],['运动速干短袖','运动服饰',99,'shirt'],
  ['保湿修护精华 30ml','护肤',268,'serum'],['玻尿酸保湿乳','护肤',158,'serum'],['哑光雾面唇膏','彩妆',139,'lipstick'],['轻薄定妆粉饼','彩妆',189,'lipstick'],['白茶淡香水','香氛',459,'perfume'],['无香身体乳','身体护理',89,'serum'],['化妆刷收纳筒','美妆工具',59,'pens'],
  ['纯棉床品四件套','床上用品',499,'bedding'],['蘑菇小夜灯','灯具',129,'lamp'],['亚麻收纳篮','收纳用品',69,'tote'],['无线降噪耳机','耳机',699,'earbuds'],['复古胶片相机','摄影设备',1899,'camera'],['磁吸透明手机壳','手机配件',59,'earbuds'],
  ['每日坚果礼盒','礼盒',128,'snackbox'],['黄油曲奇罐','烘焙',69,'snackbox'],['挂耳咖啡 10 包','饮品',59,'cafe'],['手工牛轧糖','糖果',39,'snackbox'],['中性笔五支装','文具',25,'pens'],['手账胶带三卷','手账',19,'paper'],['桌面陶瓷笔筒','桌面用品',45,'mug']]
 .forEach(([name,sub,price,p],k)=>SH.items.push({id:uid(),name,sub,price,sold:String(200+hash(name)%3000),pic:'b:'+p,cid:null,why:'',q:'',ts:now-k*36e5*5}));
 SH.scoupons=[{id:uid(),title:'新人礼',min:99,off:15,exp:now+14*864e5},{id:uid(),title:'冬日券',min:199,off:30,exp:now+7*864e5}]}
function zSeed(){fSeed2();sSeed2()}
function zFix(){S.L.food.shops.forEach(fixShop);S.L.shop.items.forEach(fixItem);S.L.shop.cart.forEach(c=>{const i=sItem(c.id);if(i&&!Object.keys(c.spec||{}).length)c.spec=defSpec(i)})}

/* ---- pricing ---- */
function sFlash(){return dailyPick(S.L.shop.items.map(i=>i.id),4,'sflash')}
function sUnit(i){return sFlash().includes(i.id)?Math.max(1,Math.round(i.price*.85)):i.price}
function sValidCp(c,g){return !c.used&&c.exp>Date.now()&&g>=c.min}
function sPrice(lines,cpId,gift){/* lines: [{it,qty}] */const by={};lines.forEach(x=>{(by[x.it.brand]=by[x.it.brand]||[]).push(x)});let goods=0,ship=0,off=0;
 const groups=Object.keys(by).map(b=>{const g=r2(by[b].reduce((a,x)=>a+sUnit(x.it)*x.qty,0));const sh=g>=99?0:8;const o=g>=299?30:0;goods+=g;ship+=sh;off+=o;return{brand:b,goods:g,ship:sh,off:o}});
 const cp=cpId?S.L.shop.scoupons.find(c=>c.id===cpId&&sValidCp(c,goods-off)):null;const cpo=cp?cp.off:0;const wrap=gift?10:0;
 return{groups,goods:r2(goods),ship,off,cp:cpo,cpId:cp?cp.id:'',wrap,total:r2(Math.max(.01,goods+ship-off-cpo+wrap)),n:lines.reduce((a,x)=>a+x.qty,0)}}
function sBestCp(g){const L=S.L.shop.scoupons.filter(c=>sValidCp(c,g)).sort((a,b)=>b.off-a.off);return L[0]?L[0].id:''}
function specTxt(sp){return Object.values(sp||{}).join(' / ')}
function defSpec(i){const o={};i.specs.forEach(s=>o[s.n]=s.o[0]);return o}
function sCartN(){return S.L.shop.cart.reduce((a,c)=>a+c.qty,0)}
function sAdd(id,spec,qty){const SH=S.L.shop;const it=sItem(id);if(!it)return;if(it.stock<=0){toast('已售罄');return}const t=specTxt(spec);let c=SH.cart.find(x=>x.id===id&&specTxt(x.spec)===t);if(c)c.qty=Math.min(it.stock,c.qty+qty);else SH.cart.push({key:uid(),id,qty:Math.min(qty,it.stock),spec,sel:true});save();refreshLife();toast('已加入购物车',900)}
function tierOf(g){const T=[[0,'Lv1 初见'],[500,'Lv2 常客'],[2000,'Lv3 知己'],[6000,'Lv4 挚友']];let t=T[0],nx=null;T.forEach((x,i)=>{if(g>=x[0]){t=x;nx=T[i+1]||null}});return{name:t[1],next:nx}}

/* ---- order engine ---- */
const SCO=['顺丰速运','中通快递','京东物流','圆通速递'];
function sStage(o){if(['待付款','已取消','已完成'].includes(o.st))return o.st;return Date.now()<o.shipAt?'待发货':'待收货'}
function sTrace(o){if(!o.shipAt||Date.now()<o.shipAt)return [];const city=(curAddr()||{}).addr?'本地':'本地';const T=[[0,`【${o.from}】商家已发货，${o.co} 已揽收`],[2,`快件已到达【${o.from} 转运中心】`],[4,`快件已从【${o.from} 转运中心】发出，正在发往【${city}分拨中心】`],[7,`快件已到达【${city}分拨中心】`],[9,`快递员 ${o.courier} 正在派送（电话号码保护中 · 模拟）`],[12,`已签收，签收人：${o.gift&&o.gift.to?whoName(o.gift.to):'本人'}。感谢使用 ${o.co}`]];
 return T.filter(t=>Date.now()>=o.shipAt+t[0]*6e4).map(t=>({ts:o.shipAt+t[0]*6e4,t:t[1]})).reverse()}
function sSigned(o){return o.shipAt&&Date.now()>=o.shipAt+12*6e4}
function sComplete(o){if(o.st==='已完成')return;o.st='已完成';o.doneAt=Date.now();const SH=S.L.shop;
 o.lines.forEach(l=>{if(l.cat==='服装穿搭'&&!l.refunded)SH.closet.unshift({id:uid(),iid:l.id,name:l.name,pic:l.pic,sub:l.sub,color:(l.spec&&l.spec['颜色'])||'',season:l.season||'四季',ts:Date.now()})});
 zNotify('shop','交易完成',o.lines[0].name+(o.lines.length>1?' 等 '+o.lines.length+' 件':'')+' · 可以评价和晒单了',o.id)}
function sTick(){const SH=S.L&&S.L.shop;if(!SH||!SH.orders)return;let ch=false;const now=Date.now();
 SH.orders.forEach(o=>{if(o.st==='待付款'&&now>o.ts+30*6e4){o.st='已取消';o.why='超时未支付，已自动取消';sFreeCp(o);zNotify('shop','订单已取消','超时未支付',o.id);ch=true;return}if(o.st!=='已付款')return;
  const n=o.ev||0;let e=n;if(now>=o.shipAt&&n<1){e=1;zNotify('shop','你的包裹已发货',o.co+' '+o.tn,o.id)}if(now>=o.shipAt+9*6e4&&e<2){e=2;zNotify('shop','包裹正在派送','快递员 '+o.courier+' 正在派送',o.id)}if(sSigned(o)&&e<3){e=3;zNotify('shop','包裹已签收','记得确认收货哦',o.id)}
  if(e!==n){o.ev=e;ch=true}if(sSigned(o)&&now>o.shipAt+22*6e4&&!(SH.after||[]).some(a=>a.oid===o.id&&!a.done)){sComplete(o);ch=true}});
 (SH.after||[]).forEach(a=>{if(a.done||!a.next||now<a.next)return;afterAdvance(a);ch=true});
 if(SH.priceDay!==dayKey()){SH.priceDay=dayKey();sPriceSim();ch=true}if(ch){save();refreshLife()}}
function sPriceSim(){const SH=S.L.shop;const watch=new Set([...SH.favs,...SH.lists.flatMap(l=>l.ids)]);const r=seeded(dayKey()+'pd');
 watch.forEach(id=>{const i=sItem(id);if(!i)return;const x=r();if(i.stock<=0&&x<.6){i.stock=20+Math.floor(r()*60);zNotify('shop','到货提醒',i.name+' 已补货',i.id);return}
  if(x<.35){const base=i.orig||i.price;if(!i.orig)i.orig=i.price;const np=Math.max(Math.round(base*.6),Math.round(i.price*(.85+r()*.1)));if(np<i.price){const d=i.price-np;i.prevPrice=i.price;i.price=np;zNotify('shop','降价提醒',i.name+' 降了 ¥'+z2(d)+'，现在 ¥'+z2(np),i.id)}}
  else if(x>.9&&i.prevPrice){i.price=i.prevPrice;i.prevPrice=0}})}
function sFreeCp(o){if(o.price.cpId){const c=S.L.shop.scoupons.find(x=>x.id===o.price.cpId);if(c&&c.used===o.id)c.used=''}}

/* ---- root ---- */
function openShop(){ZL.stab=ZL.stab||'home';lifeOpen(rShop)}
function sTabs(){const n=sCartN();return `<div class="qtab">${[['home','home','首页'],['cat','grid','分类'],['cart','cart','购物车'],['me','user','我的']].map(t=>`<div class="${ZL.stab===t[0]?'on':''}" data-stab="${t[0]}">${I(t[1])}<span>${t[2]}</span>${t[0]==='cart'&&n?`<em>${n}</em>`:''}</div>`).join('')}</div>`}
function rShop(E){({home:rSHome,cat:rSCat,cart:rSCart,me:rSMe})[ZL.stab](E)}
function sCard(i,tag){const u=sUnit(i);const dis=i.orig&&i.orig>u?Math.round(u/i.orig*100)/10:0;return `<div class="sit" data-i="${i.id}"><div class="photo qrel" style="${bg(i.pic)}">${tag?`<i class="qtag">${tag}</i>`:''}${i.stock<=0?'<i class="qtag r">售罄</i>':''}</div><div class="sn">${esc(i.name)}</div><div class="sp"><b>¥${z2(u)}${u<i.price?` <s>¥${z2(i.price)}</s>`:dis?` <s>¥${z2(i.orig)}</s>`:''}</b><span>${knum(i.soldN)} 人买过</span></div></div>`}
function sMini(i,sub){return `<div class="qcard" data-i="${i.id}"><div class="photo" style="${bg(i.pic)}"></div><b>${esc(i.name)}</b><span>${esc(sub||i.brand)}</span><em>¥${z2(sUnit(i))}${sUnit(i)<i.price?` <s>¥${z2(i.price)}</s>`:''}</em></div>`}
function bindItems(E){$$('[data-i]',E).forEach(d=>{const it=sItem(d.dataset.i);if(!it)return;d.onclick=e=>{if(e.target.closest('[data-stop]'))return;openItem(it.id)};longPress(d,()=>itemMenu(it))})}
function itemMenu(it){actions([{t:S.L.shop.favs.includes(it.id)?'取消收藏':'收藏（降价提醒）',ic:'heart',fn:()=>sFav(it.id)},{t:'加入收藏夹…',ic:'list',fn:()=>listPick(it.id)},{t:'加入对比',ic:'cmp',fn:()=>cmpAdd(it.id)},{t:'删除这件商品',ic:'trash',dz:true,fn:()=>{const SH=S.L.shop;SH.items=SH.items.filter(x=>x!==it);SH.cart=SH.cart.filter(c=>c.id!==it.id);save();refreshLife()}}],it.name)}
function sFav(id){const SH=S.L.shop;SH.favs=SH.favs.includes(id)?SH.favs.filter(x=>x!==id):[id,...SH.favs];save();refreshLife();toast(SH.favs.includes(id)?'已收藏 · 降价会提醒你':'已取消收藏',1200)}
function sHead(title,cap){const n=inboxN('shop');return appHead(cap,title,`<div class="ib qrel" data-inbox>${I('bell')}${n?`<span class="badge cb">${n}</span>`:''}</div>`)}
function bindSHead(E){bindHead(E);on(E,'[data-inbox]',()=>openInbox('shop'));bindTabs(E,'stab',()=>{})}
function rSHome(E){const SH=S.L.shop;const I_=SH.items;const b=SH.banner;const h=new Date().getMonth();const season=h<2||h===11?'冬':h<5?'春':h<8?'夏':'秋';
 const daily=dailyPick(I_,1,'daily')[0];const flash=sFlash().map(sItem).filter(Boolean);const fresh=I_.slice().sort((a,c)=>c.ts-a.ts).slice(0,8);const pick=dailyPick(I_,4,'edit');const hot=I_.slice().sort((a,c)=>c.soldN-a.soldN).slice(0,5);
 const seas=I_.filter(i=>i.season===season).slice(0,8);const viewed=SH.viewed.map(sItem).filter(Boolean).slice(0,8);const favs=SH.favs.map(sItem).filter(Boolean).slice(0,8);const bought=[...new Set(SH.orders.filter(o=>o.paidAt).flatMap(o=>o.lines.map(l=>l.id)))].map(sItem).filter(Boolean).slice(0,8);
 const likeCats={};[...viewed,...bought,...favs].forEach(i=>likeCats[i.cat]=(likeCats[i.cat]||0)+1);const guess=I_.slice().sort((a,c)=>((likeCats[c.cat]||0)-(likeCats[a.cat]||0))||(hash(c.id+dayKey())%7-hash(a.id+dayKey())%7)).slice(0,10);
 const end=new Date();end.setHours(24,0,0,0);const left=end-Date.now();const cd=pad(Math.floor(left/36e5))+':'+pad(Math.floor(left/6e4)%60);
 E.innerHTML=sHead('商店','zolie. store')+`<div class="search" data-sq>${I('search')}<input data-q placeholder="搜索商品、品牌" enterkeyhint="search"></div><div class="scroll lsc" data-sc>
 ${b?`<div class="sban photo" data-ban style="${bg(b.pic)}"><div class="cap" style="color:#333">${esc(b.tag||'new in')}</div><div class="ns">${esc(b.title)}</div><div class="sb2">${esc(b.sub||'')}</div></div>`:''}
 <div class="qent" data-sc>${[['brand','品牌','crown'],['rank','榜单','chart'],['sale','折扣','tag'],['new','上新','spark'],['closet','衣橱','hanger'],['surprise','惊喜','gift'],['list','清单','checks'],['cmp','对比','cmp']].map(x=>`<div data-ent="${x[0]}">${I(x[2])}<span>${x[1]}</span></div>`).join('')}</div>
 ${daily?`<div class="qsec"><b>每日好物</b><span class="g">zolie daily · ${new Date().getMonth()+1}/${new Date().getDate()}</span></div><div class="qdaily" data-i="${daily.id}"><div class="photo" style="${bg(daily.pic)}"></div><div class="mt"><span class="cap">${esc(daily.brand)}</span><b class="ns">${esc(daily.name)}</b><span>${esc(daily.desc||BRANDS[daily.cat][1])}</span><em>¥${z2(sUnit(daily))}</em></div></div>`:''}
 ${flash.length?`<div class="qsec"><b>限时折扣</b><span class="g">85 折 · 今晚 24:00 结束 · 剩 ${cd}</span></div><div class="qhs" data-sc>${flash.map(i=>sMini(i,'限时 85 折')).join('')}</div>`:''}
 <div class="qsec"><b>今日上新</b><span data-go="new">全部 ›</span></div><div class="qhs" data-sc>${fresh.map(i=>sMini(i)).join('')}</div>
 <div class="qsec"><b>编辑精选</b><span class="g">每天四件</span></div><div class="sgrid" style="padding-top:6px">${pick.map(i=>sCard(i)).join('')}</div>
 <div class="qsec"><b>热门榜单</b><span data-go="rank">完整榜单 ›</span></div><div class="pad24">${hot.map((i,k)=>`<div class="qrank" data-i="${i.id}"><em>${k+1}</em><div class="photo" style="${bg(i.pic)}"></div><div class="mt"><b>${esc(i.name)}</b><span>${knum(i.soldN)} 人买过 · ${esc(i.sub)}</span></div><b>¥${z2(sUnit(i))}</b></div>`).join('')}</div>
 <div class="qsec"><b>品牌专区</b></div><div class="chips hx" data-sc>${SCATN.map(c=>`<span class="chip" data-brand="${c}">${esc(BRANDS[c][0])}</span>`).join('')}</div>
 ${seas.length?`<div class="qsec"><b>季节限定 · ${season}</b></div><div class="qhs" data-sc>${seas.map(i=>sMini(i)).join('')}</div>`:''}
 ${viewed.length?`<div class="qsec"><b>最近浏览</b><span data-go="viewed">管理 ›</span></div><div class="qhs" data-sc>${viewed.map(i=>sMini(i)).join('')}</div>`:''}
 ${favs.length?`<div class="qsec"><b>我的收藏</b><span data-go="favs">全部 ›</span></div><div class="qhs" data-sc>${favs.map(i=>sMini(i,i.prevPrice?'已降价':'')).join('')}</div>`:''}
 ${bought.length?`<div class="qsec"><b>回购清单</b><span class="g">买过的，再来一件</span></div><div class="qhs" data-sc>${bought.map(i=>sMini(i,'买过')).join('')}</div>`:''}
 <div class="qsec"><b>猜你喜欢</b></div><div class="sgrid" style="padding-top:6px">${guess.map(i=>sCard(i)).join('')}</div>
 <div class="more" data-gen>${busy.shop?'生成中…':'换一批 · 看看还有什么'}${apiReady()?'':' · 需连接 API'}</div><div style="height:20px"></div></div>${sTabs()}`;
 bindSHead(E);bindItems(E);on(E,'[data-gen]',()=>genShop(''));on(E,'[data-ban]',()=>openSList('编辑精选',dailyPick(I_,8,'edit')));
 const q=$('[data-q]',E);q.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){const v=q.value.trim();q.blur();if(v)openSSearch(v)}};
 $$('[data-brand]',E).forEach(c=>c.onclick=()=>openBrand(c.dataset.brand));
 const go={brand:()=>actions(SCATN.map(c=>({t:BRANDS[c][0],ic:'crown',fn:()=>openBrand(c)})),'品牌专区'),rank:()=>openSList('热门榜单',I_.slice().sort((a,c)=>c.soldN-a.soldN).slice(0,20),true),sale:()=>openSList('限时折扣',I_.filter(i=>sUnit(i)<i.price||(i.orig&&i.orig>i.price))),new:()=>openSList('今日上新',I_.slice().sort((a,c)=>c.ts-a.ts).slice(0,20)),
  closet:openCloset,surprise:openSurprise,list:openChecklist,cmp:openCompare,viewed:openViewed,favs:()=>openSList('我的收藏',S.L.shop.favs.map(sItem).filter(Boolean))};
 $$('[data-ent]',E).forEach(c=>c.onclick=()=>go[c.dataset.ent]());$$('[data-go]',E).forEach(c=>c.onclick=()=>go[c.dataset.go]())}
function openSList(title,list,rank){lifePush(E=>{const L=list.filter(i=>sItem(i.id));E.innerHTML=subHead(title)+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">${esc(title)}</div></div>${L.length?rank?`<div class="pad24">${L.map((i,k)=>`<div class="qrank" data-i="${i.id}"><em>${k+1}</em><div class="photo" style="${bg(i.pic)}"></div><div class="mt"><b>${esc(i.name)}</b><span>${knum(i.soldN)} 人买过</span></div><b>¥${z2(sUnit(i))}</b></div>`).join('')}</div>`:`<div class="sgrid">${L.map(i=>sCard(i)).join('')}</div>`:'<div class="empty"><div class="ns">这里还是空的。</div></div>'}<div class="lend"></div></div>`;bindHead(E);bindItems(E)})}
function openBrand(cat){lifePush(E=>{const B=BRANDS[cat];const L=S.L.shop.items.filter(i=>i.cat===cat);E.innerHTML=subHead('brand')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="qbrand">${mono({mono:B[0][0]},'',"width:56px;height:56px;font-size:22px")}<div class="mt"><b class="ns">${esc(B[0])}</b><span>${esc(B[1])}</span><span>发货地 ${esc(B[2])} · 店铺满 299 减 30 · 满 99 包邮</span></div></div></div><div class="sgrid">${L.map(i=>sCard(i)).join('')}</div><div class="lend"></div></div>`;bindHead(E);bindItems(E)})}
function openSSearch(q){ZL.sq=q;ZL.sqo=ZL.sqo||'综合';lifePush(E=>{const q=ZL.sq.toLowerCase();let L=S.L.shop.items.filter(i=>(i.name+i.sub+i.cat+i.brand+(i.q||'')).toLowerCase().includes(q));const so=ZL.sqo;
 L.sort({综合:()=>0,销量:(a,c)=>c.soldN-a.soldN,'价格↑':(a,c)=>sUnit(a)-sUnit(c),'价格↓':(a,c)=>sUnit(c)-sUnit(a),新品:(a,c)=>c.ts-a.ts}[so]);
 E.innerHTML=subHead('search')+`<div class="search" style="margin-top:4px">${I('search')}<input data-q value="${esc(ZL.sq)}" enterkeyhint="search"></div><div class="qsort" style="padding:6px 24px">${['综合','销量','价格↑','价格↓','新品'].map(x=>`<span class="${so===x?'on':''}" data-o="${x}">${x}</span>`).join('')}</div><div class="scroll" data-sc style="flex:1">
 ${L.length?`<div class="sgrid">${L.map(i=>sCard(i)).join('')}</div><div class="more" data-gen>${busy.shop?'生成中…':'搜「'+esc(ZL.sq)+'」更多'}</div>`:`<div class="empty le"><div class="ns">没有找到「${esc(ZL.sq)}」。</div><div class="lebt"><div class="btn d s" data-gen>${busy.shop?'生成中…':apiReady()?'搜索相关商品':'连接 API 后可搜索更多'}</div></div></div>`}<div class="lend"></div></div>`;
 bindHead(E);bindItems(E);on(E,'[data-gen]',()=>genShop(ZL.sq));$$('[data-o]',E).forEach(x=>x.onclick=()=>{ZL.sqo=x.dataset.o;refreshLife()});const i=$('[data-q]',E);i.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&i.value.trim()){ZL.sq=i.value.trim();i.blur();refreshLife()}}})}

/* ---- category tab ---- */
function rSCat(E){ZL.sc=ZL.sc||SCATN[0];const cat=ZL.sc;const sub=ZL.ss||'';const so=ZL.sco||'综合';let L=S.L.shop.items.filter(i=>i.cat===cat&&(!sub||i.sub===sub));
 L.sort({综合:(a,c)=>c.soldN*.2+c.ts/1e9-(a.soldN*.2+a.ts/1e9),销量:(a,c)=>c.soldN-a.soldN,'价格↑':(a,c)=>sUnit(a)-sUnit(c),'价格↓':(a,c)=>sUnit(c)-sUnit(a),新品:(a,c)=>c.ts-a.ts}[so]);
 E.innerHTML=sHead('分类','categories')+`<div class="qcatw"><div class="qcl2" data-sc>${SCATS.map(c=>`<div class="${c[0]===cat?'on':''}" data-c="${c[0]}">${I(c[1])}<span>${c[0]}</span></div>`).join('')}</div><div class="scroll qcr" data-sc>
 <div class="seg2" style="padding:4px 0 10px">${['',...SCATS.find(c=>c[0]===cat)[2]].map(s=>`<span class="chip ${s===sub?'on':''}" data-s="${s}">${s||'全部'}</span>`).join('')}</div><div class="qsort" style="padding:0 0 8px">${['综合','销量','价格↑','价格↓','新品'].map(x=>`<span class="${so===x?'on':''}" data-o="${x}">${x}</span>`).join('')}</div>
 ${L.length?L.map(i=>`<div class="qdish" data-i="${i.id}"><div class="photo" style="${bg(i.pic)}"></div><div class="mt"><b>${esc(i.name)}</b><span>${esc(i.brand)} · ${knum(i.soldN)} 人买过${i.stock<=0?' · 售罄':i.stock<10?' · 仅剩 '+i.stock:''}</span><em>¥${z2(sUnit(i))}${i.orig&&i.orig>sUnit(i)?` <s>¥${z2(i.orig)}</s>`:''}</em></div></div>`).join(''):`<div class="g" style="font-size:13px;padding:30px 0">${esc(sub||cat)} 还没有商品。</div><div class="btn d s" data-gen style="display:inline-flex">${busy.shop?'生成中…':'生成一些'+esc(sub||cat)}</div>`}<div style="height:30px"></div></div></div>${sTabs()}`;
 bindSHead(E);bindItems(E);on(E,'[data-gen]',()=>genShop(sub||cat,cat,sub));$$('[data-c]',E).forEach(x=>x.onclick=()=>{ZL.sc=x.dataset.c;ZL.ss='';refreshLife()});$$('[data-s]',E).forEach(x=>x.onclick=()=>{ZL.ss=x.dataset.s;refreshLife()});$$('[data-o]',E).forEach(x=>x.onclick=()=>{ZL.sco=x.dataset.o;refreshLife()})}

/* ---- product detail ---- */
function openItem(id){const SH=S.L.shop;SH.viewed=[id,...SH.viewed.filter(x=>x!==id)].slice(0,40);save();ZL.spec=ZL.spec||{};ZL.qty=1;
 lifePush(E=>{const i=sItem(id);if(!i){pop();return}const sp=ZL.spec[id]=ZL.spec[id]||defSpec(i);const u=sUnit(i);const ref=i.orig&&i.orig>u?i.orig:u<i.price?i.price:0;const dis=ref?Math.round(u/ref*100)/10:0;const fav=SH.favs.includes(id);const B=BRANDS[i.cat];const c=i.cid&&C(i.cid);
  const pics=[i.pic,...(i.pics||[]).filter(p=>p!==i.pic)];const avg=(i.reviews.reduce((a,r)=>a+r.stars,0)/Math.max(1,i.reviews.length)).toFixed(1);
  E.innerHTML=subHead('product',`<div class="ib" data-sh>${I('share')}</div><div class="ib" data-more>${I('more')}</div>`)+`<div class="scroll" data-sc style="flex:1"><div class="qcar" data-car>${pics.map(p=>`<div class="photo" style="${bg(p)}"></div>`).join('')}<div class="qvid">${I('play','width:16px;height:16px')}<span>暂无视频</span></div></div><div class="qcarn" data-cn>1 / ${pics.length}</div>
  <div class="pad24"><div class="qpr2"><b>¥${z2(u)}</b>${ref?`<s>¥${z2(ref)}</s><i>${dis} 折</i>`:''}${u<i.price?'<i>限时</i>':''}${i.prevPrice?`<i>降价 ¥${z2(i.prevPrice-i.price)}</i>`:''}</div>
  <div class="ns" style="font-size:21px;margin-top:8px;line-height:1.4">${esc(i.name)}</div><div class="g" style="font-size:12px;margin-top:6px">编号 ${i.sku} · ${knum(i.soldN)} 人买过 · ${i.stock<=0?'暂时售罄':'库存 '+i.stock}</div>
  ${i.desc?`<div style="font-size:13.5px;line-height:1.8;color:#444;margin-top:12px">${esc(i.desc)}</div>`:''}
  ${i.why?`<div class="swhy">${c?mono(c,'xav'):''}<div><b>${c?esc(c.name):'推荐'}</b>${esc(i.why)}</div></div>`:''}
  <div class="qbox" style="margin-top:16px">${i.specs.map(g=>`<div class="qsg" style="padding:12px 0 4px"><div class="cap">${esc(g.n)}</div><div class="seg2">${g.o.map(o=>`<span class="chip ${sp[g.n]===o?'on':''}" data-g="${esc(g.n)}" data-v="${esc(o)}">${esc(o)}</span>`).join('')}</div></div>`).join('')}
  <div class="qrow" style="border:none"><span>数量</span><div class="step"><span data-m>${I('minus','width:14px;height:14px')}</span><b>${ZL.qty}</b><span data-p class="pl">${I('plus','width:14px;height:14px;stroke:#fff')}</span></div></div></div>
  <div class="qbox"><div class="qrow ro"><span>材质</span><b>${esc(i.mat)}</b></div><div class="qrow ro"><span>尺寸参数</span><b>${esc(i.size)}</b></div><div class="qrow ro"><span>发货地</span><b>${esc(i.from)}</b></div><div class="qrow ro"><span>预计发货</span><b>${esc(i.ship)}</b></div><div class="qrow ro"><span>运费</span><b>店铺满 99 包邮，否则 ¥8</b></div><div class="qrow ro" style="border:none"><span>售后</span><b>7 天无理由退换 · 模拟</b></div></div>
  <div class="qbrand" data-brand style="margin-top:14px">${mono({mono:B[0][0]})}<div class="mt"><b>${esc(i.brand)}</b><span>${esc(B[1])}</span></div><svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div>
  <div class="qsec" style="padding:22px 0 6px"><b>评价 ${i.reviews.length}</b><span class="g">${avg} 分</span></div>${i.reviews.slice(0,6).map(r=>`<div class="qrv">${mono({name:r.who})}<div class="mt"><b>${esc(r.who)}<em>${'★'.repeat(r.stars)}</em></b><span>${esc(r.text)}</span>${r.spec?`<span class="g">${esc(r.spec)}</span>`:''}</div></div>`).join('')}
  </div><div style="height:30px"></div></div>
  <div class="qibar"><div data-fav>${I('heart',fav?'fill:#111':'')}<span>收藏</span></div><div data-kf>${I('chat')}<span>客服</span></div><div data-cart class="qrel">${I('cart')}<span>购物车</span>${sCartN()?`<em>${sCartN()}</em>`:''}</div><div class="btn o" data-add>加入购物车</div><div class="btn d" data-buy>${i.stock<=0?'到货提醒':'立即购买'}</div></div>`;
  bindHead(E);const car=$('[data-car]',E);car.onscroll=()=>{const n=Math.round(car.scrollLeft/car.clientWidth)+1;$('[data-cn]',E).textContent=n+' / '+pics.length};
  $$('[data-g]',E).forEach(x=>x.onclick=()=>{sp[x.dataset.g]=x.dataset.v;refreshLife()});on(E,'[data-m]',()=>{ZL.qty=Math.max(1,ZL.qty-1);refreshLife()});on(E,'[data-p]',()=>{if(ZL.qty>=i.stock){toast('库存只有 '+i.stock+' 件');return}ZL.qty++;refreshLife()});
  on(E,'[data-fav]',()=>sFav(id));on(E,'[data-kf]',()=>sellerChat(i.brand));on(E,'[data-cart]',()=>{ZL.stab='cart';openShopTab()});on(E,'[data-brand]',()=>openBrand(i.cat));
  on(E,'[data-add]',()=>sAdd(id,Object.assign({},sp),ZL.qty));on(E,'[data-buy]',()=>{if(i.stock<=0){if(!SH.favs.includes(id))sFav(id);toast('已开启到货提醒',1200);return}openSCheckout([{id,qty:Math.min(ZL.qty,i.stock),spec:Object.assign({},sp)}])});
  on(E,'[data-sh]',()=>pickRole('分享给',r=>{sendCard(r.id,{ic:'shop',tag:'商店',title:i.name,sub:'¥'+z2(u)+' · '+i.brand});toast('已分享给 '+r.name)}));
  on(E,'[data-more]',()=>actions([{t:'加入收藏夹…',ic:'list',fn:()=>listPick(id)},{t:'加入对比',ic:'cmp',fn:()=>cmpAdd(id)},{t:'加入购物清单',ic:'checks',fn:()=>{SH.checklist.unshift({id:uid(),text:i.name,done:false,iid:id});save();toast('已加入购物清单',900)}},{t:'送给…（礼物模式）',ic:'gift',fn:()=>openSCheckout([{id,qty:1,spec:Object.assign({},sp)}],{gift:true})}],i.name))})}
function openShopTab(){/* go to shop root on a tab */const root=stack[0];while(stack.length>1)pop();refreshLife()}
function sellerChat(brand){const SH=S.L.shop;SH.chats=SH.chats||{};SH.chats[brand]=SH.chats[brand]||[];chatSheet(brand+' · 店铺客服','你是网店「'+brand+'」的客服，回答尺码、发货、售后等问题',SH.chats[brand],['你好，欢迎光临 '+brand+'，有什么可以帮你？','好的，已经帮你备注了。','这款平时穿 M 的选 M 就可以。','一般 48 小时内发货，请放心。'])}
function listPick(id){const SH=S.L.shop;actions(SH.lists.map(l=>({t:(l.ids.includes(id)?'✓ ':'')+l.name+' · '+l.ids.length,ic:'list',fn:()=>{l.ids=l.ids.includes(id)?l.ids.filter(x=>x!==id):[id,...l.ids];save();refreshLife();toast(l.ids.includes(id)?'已加入「'+l.name+'」':'已移出「'+l.name+'」',1000)}})).concat([{t:'新建收藏夹',ic:'plus',fn:()=>input1('wishlist','新建收藏夹','比如：生日想要的','创建',t=>{SH.lists.push({id:uid(),name:str(t,12),ids:[id]});save();toast('已创建并加入')})}]),'加入收藏夹')}
function cmpAdd(id){const SH=S.L.shop;if(SH.cmp.includes(id)){toast('已经在对比里');return}SH.cmp=[...SH.cmp,id].slice(-3);save();toast('已加入对比（'+SH.cmp.length+'/3）',1000)}

/* ---- cart tab ---- */
function sCartLines(){const SH=S.L.shop;return SH.cart.map(c=>({c,it:sItem(c.id)}))}
function rSCart(E){const SH=S.L.shop;const L=sCartLines();const ok=L.filter(x=>x.it&&x.it.stock>0);const bad=L.filter(x=>!x.it||x.it.stock<=0);const sel=ok.filter(x=>x.c.sel).map(x=>({it:x.it,qty:Math.min(x.c.qty,x.it.stock),c:x.c}));const P=sPrice(sel,sBestCp(0),false);const ed=ZL.sedit;
 const brands=[...new Set(ok.map(x=>x.it.brand))];const allOn=ok.length&&ok.every(x=>x.c.sel);
 E.innerHTML=appHead('cart','购物车',L.length?`<div class="btn o s" data-ed>${ed?'完成':'管理'}</div>`:'')+`<div class="scroll lsc" data-sc><div class="pad24">
 ${ok.length?brands.map(b=>{const G=ok.filter(x=>x.it.brand===b);const gOn=G.every(x=>x.c.sel);const gp=P.groups.find(g=>g.brand===b);return `<div class="qgrp"><div class="qgh"><span class="qck2 ${gOn?'on':''}" data-gb="${esc(b)}">${gOn?I('check','width:12px;height:12px;stroke:#fff'):''}</span><b>${esc(b)}</b><span class="g" style="font-size:11.5px;margin-left:auto">${gp?gp.goods>=299?'已减 ¥30':'满 299 减 30':'满 299 减 30'} · ${gp&&gp.goods>=99?'包邮':'满 99 包邮'}</span></div>
 ${G.map(x=>`<div class="qcl" data-k="${x.c.key}"><span class="qck2 ${x.c.sel?'on':''}" data-sel>${x.c.sel?I('check','width:12px;height:12px;stroke:#fff'):''}</span><div class="photo" style="${bg(x.it.pic)}" data-open></div><div class="mt"><b data-open>${esc(x.it.name)}</b><span class="qspt" data-sp>${esc(specTxt(x.c.spec))} ›</span>${x.c.qty>x.it.stock?`<span class="qwarn">库存不足，仅剩 ${x.it.stock} 件</span>`:x.it.stock<10?`<span class="g">仅剩 ${x.it.stock} 件</span>`:''}<em>¥${z2(sUnit(x.it))}</em></div><div class="step"><span data-mm>${I('minus','width:14px;height:14px')}</span><b>${x.c.qty}</b><span data-pp class="pl">${I('plus','width:14px;height:14px;stroke:#fff')}</span></div></div>`).join('')}</div>`}).join(''):L.length?'':'<div class="empty"><div class="ns">购物车是空的。</div><div class="lebt"><div class="btn d s" data-home>去逛逛</div></div></div>'}
 ${bad.length?`<div class="qgrp"><div class="qgh"><b>失效商品 ${bad.length}</b><span class="g" data-clrbad style="margin-left:auto;font-size:12px;cursor:pointer">清空失效</span></div>${bad.map(x=>`<div class="qcl dis"><div class="photo" style="${x.it?bg(x.it.pic):''}"></div><div class="mt"><b>${x.it?esc(x.it.name):'商品已下架'}</b><span class="qwarn">${x.it?'已售罄 · 可开启到货提醒':'已失效'}</span></div></div>`).join('')}</div>`:''}
 ${ok.length?`<div class="qsum" style="padding:6px 2px"><div><span>商品</span><span>¥${money(P.goods)}</span></div><div><span>店铺满减</span><span>−¥${money(P.off)}</span></div><div><span>运费</span><span>¥${money(P.ship)}</span></div>${P.cp?`<div><span>可用商店券</span><span>−¥${money(P.cp)}</span></div>`:''}</div>`:''}</div><div style="height:20px"></div></div>
 ${ok.length?`<div class="cbar"><span class="qck2 ${allOn?'on':''}" data-all>${allOn?I('check','width:12px;height:12px;stroke:#fff'):''}</span><span style="font-size:13px;margin-right:auto">全选</span>${ed?`<div class="btn o s" data-mvf>移入收藏</div><div class="btn d s" data-delsel>删除</div>`:`<div style="text-align:right;flex:none"><span class="g" style="font-size:11.5px">合计（含运费、优惠）</span><b style="display:block">¥${money(P.total)}</b></div><div class="btn d" data-ck>结算 (${P.n})</div>`}</div>`:''}${sTabs()}`;
 bindSHead(E);on(E,'[data-ed]',()=>{ZL.sedit=!ZL.sedit;refreshLife()});on(E,'[data-home]',()=>{ZL.stab='home';refreshLife()});
 on(E,'[data-all]',()=>{ok.forEach(x=>x.c.sel=!allOn);save();refreshLife()});$$('[data-gb]',E).forEach(g=>g.onclick=()=>{const G=ok.filter(x=>x.it.brand===g.dataset.gb);const v=!G.every(x=>x.c.sel);G.forEach(x=>x.c.sel=v);save();refreshLife()});
 on(E,'[data-clrbad]',()=>{SH.cart=SH.cart.filter(c=>{const i=sItem(c.id);return i&&i.stock>0});save();refreshLife()});
 on(E,'[data-delsel]',()=>{const n=SH.cart.filter(c=>c.sel).length;if(!n){toast('先选择商品');return}confirmSheet('cart','删除选中的 '+n+' 件？','','删除',()=>{SH.cart=SH.cart.filter(c=>!c.sel);save();refreshLife()})});
 on(E,'[data-mvf]',()=>{const S2=SH.cart.filter(c=>c.sel);if(!S2.length){toast('先选择商品');return}S2.forEach(c=>{if(!SH.favs.includes(c.id))SH.favs.unshift(c.id)});SH.cart=SH.cart.filter(c=>!c.sel);save();refreshLife();toast('已移入收藏',900)});
 on(E,'[data-ck]',()=>{if(!sel.length){toast('先选择要结算的商品');return}if(sel.some(x=>x.c.qty>x.it.stock)){toast('有商品库存不足，已按库存数量结算',1600)}openSCheckout(sel.map(x=>({id:x.it.id,qty:x.qty,spec:x.c.spec,key:x.c.key})))});
 $$('[data-k]',E).forEach(r=>{const c=SH.cart.find(x=>x.key===r.dataset.k);const it=sItem(c.id);on(r,'[data-sel]',()=>{c.sel=!c.sel;save();refreshLife()});on(r,'[data-mm]',()=>{c.qty--;if(c.qty<=0)SH.cart=SH.cart.filter(x=>x!==c);save();refreshLife()});on(r,'[data-pp]',()=>{if(c.qty>=it.stock){toast('库存只有 '+it.stock+' 件');return}c.qty++;save();refreshLife()});
  on(r,'[data-sp]',()=>specSheet(it,c.spec,sp=>{c.spec=sp;save();refreshLife()}));$$('[data-open]',r).forEach(x=>x.onclick=()=>openItem(it.id));longPress(r,()=>actions([{t:'移入收藏',ic:'heart',fn:()=>{if(!SH.favs.includes(c.id))SH.favs.unshift(c.id);SH.cart=SH.cart.filter(x=>x!==c);save();refreshLife()}},{t:'删除',ic:'trash',dz:true,fn:()=>{SH.cart=SH.cart.filter(x=>x!==c);save();refreshLife()}}],it.name))})}
function specSheet(it,cur,fn){const sp=Object.assign({},cur);const s=openSheet(`<div class="sh"><div class="cap">spec</div><div class="ns">${esc(it.name)}</div></div><div class="sc pad24" data-b></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>确定</div></div>`);
 const paint=()=>{$('[data-b]',s).innerHTML=it.specs.map(g=>`<div class="qsg"><div class="cap">${esc(g.n)}</div><div class="seg2">${g.o.map(o=>`<span class="chip ${sp[g.n]===o?'on':''}" data-g="${esc(g.n)}" data-v="${esc(o)}">${esc(o)}</span>`).join('')}</div></div>`).join('');$$('[data-g]',s).forEach(x=>x.onclick=()=>{sp[x.dataset.g]=x.dataset.v;paint()})};paint();
 $('[data-x]',s).onclick=closeSheet;$('[data-ok]',s).onclick=()=>{closeSheet();fn(sp)}}

/* ---- checkout ---- */
function openSCheckout(items,opt={}){const st={cp:'',gift:!!opt.gift,card:opt.card||'',to:opt.to||'',toAddr:'',note:''};
 lifePush(E=>{const L=items.map(x=>({it:sItem(x.id),qty:x.qty,spec:x.spec,key:x.key})).filter(x=>x.it);if(!L.length){pop();return}const P0=sPrice(L,'',st.gift);if(st.cp==='')st.cp=sBestCp(P0.goods-P0.off)||'none';const P=sPrice(L,st.cp,st.gift);const a=curAddr();const toC=st.to&&C(st.to);
  const brands=[...new Set(L.map(x=>x.it.brand))];
  E.innerHTML=subHead('checkout')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">确认订单</div>
  <div class="qbox">${st.gift&&st.to?`<div class="qrow" data-to><span>收件人</span><b>${esc(toC?toC.name:'')} ›</b></div><div class="fld" style="border:none"><label>收件地址</label><input data-ta value="${esc(st.toAddr)}" placeholder="${esc(toC?toC.name+' 的住处':'')}"></div>`:`<div class="qrow" data-ad><span>收件</span><b>${a?esc(a.addr):'添加收货地址 ›'}</b></div>${a?`<div class="qrow ro" style="border:none"><span>收件人 · 电话</span><b>${esc(a.name)} ${esc(a.phone||'未填写')}</b></div>`:''}`}</div>
  ${brands.map(b=>{const G=L.filter(x=>x.it.brand===b);const g=P.groups.find(x=>x.brand===b);return `<div class="qbox"><div class="qgh" style="padding-top:12px"><b>${esc(b)}</b></div>${G.map(x=>`<div class="qcl"><div class="photo" style="${bg(x.it.pic)}"></div><div class="mt"><b>${esc(x.it.name)}</b><span>${esc(specTxt(x.spec))}</span><em>¥${z2(sUnit(x.it))}</em></div><b class="qq">×${x.qty}</b></div>`).join('')}<div class="qrow ro"><span>店铺优惠</span><b>${g.off?'满 299 减 30 · −¥'+g.off:'未满 299'}</b></div><div class="qrow ro" style="border:none"><span>运费</span><b>${g.ship?'¥'+g.ship+' · 满 99 包邮':'包邮'}</b></div></div>`}).join('')}
  <div class="qbox"><div class="qrow" data-cp><span>商店优惠券</span><b>${P.cp?'−¥'+money(P.cp):S.L.shop.scoupons.filter(c=>sValidCp(c,P.goods-P.off)).length?'有可用 ›':'无可用'}</b></div>
  <div class="qrow" data-gift><span>礼物模式 · 包装 +¥10</span><div class="tog ${st.gift?'on':''}"></div></div>
  ${st.gift?`<div class="qrow" data-to2><span>送给</span><b>${toC?esc(toC.name):'自己收 / 选择角色 ›'}</b></div><div class="fld"><label>贺卡留言</label><input data-card value="${esc(st.card)}" maxlength="50" placeholder="写在卡片上的话"></div>`:''}
  <div class="fld" style="border:none"><label>备注</label><input data-note value="${esc(st.note)}" maxlength="50" placeholder="给商家的话"></div></div>
  <div class="qbox"><div class="qrow ro" style="border:none"><span>支付方式</span><b>钱包余额 · 模拟支付</b></div></div>
  <div class="qsum" style="padding:4px 2px"><div><span>商品总价（${P.n} 件）</span><span>¥${money(P.goods)}</span></div><div><span>店铺优惠</span><span>−¥${money(P.off)}</span></div>${P.cp?`<div><span>优惠券</span><span>−¥${money(P.cp)}</span></div>`:''}<div><span>运费</span><span>¥${money(P.ship)}</span></div>${P.wrap?`<div><span>礼物包装</span><span>¥${money(P.wrap)}</span></div>`:''}<div><span>实付</span><span style="color:#111;font-weight:600">¥${money(P.total)}</span></div></div></div><div style="height:30px"></div></div>
  <div class="cbar"><div><span class="g" style="font-size:12px">实付 · 余额 ¥${money(S.L.wallet.bal)}</span><b>¥${money(P.total)}</b></div><div class="btn d" data-sub>提交订单</div></div>`;
  bindHead(E);const keep=()=>{['ta:toAddr','card:card','note:note'].forEach(p=>{const [k,f]=p.split(':');const i=$(`[data-${k}]`,E);if(i)st[f]=i.value.trim()})};
  on(E,'[data-ad]',()=>{keep();addrPicker()});on(E,'[data-gift]',()=>{keep();st.gift=!st.gift;if(!st.gift)st.to='';refreshLife()});
  const pickTo=()=>{keep();actions([{t:'自己收',ic:'user',fn:()=>{st.to='';refreshLife()}}].concat(roles().map(c=>({t:c.name,ic:'gift',fn:()=>{st.to=c.id;refreshLife()}}))),'送给')};on(E,'[data-to]',pickTo);on(E,'[data-to2]',pickTo);
  on(E,'[data-cp]',()=>{keep();sCpPicker(P.goods-P.off,st.cp,id=>{st.cp=id;refreshLife()})});
  on(E,'[data-sub]',()=>{keep();if(!(st.gift&&st.to)&&!a){toast('先添加收货地址');addrPicker();return}const bad=L.find(x=>x.qty>x.it.stock);if(bad){toast(bad.it.name+' 库存不足');return}
   const P2=sPrice(L,st.cp,st.gift);const now=Date.now();const h=hash(now+'s');
   const o={id:uid(),no:ordNo('S'),lines:L.map(x=>({id:x.it.id,name:x.it.name,pic:x.it.pic,spec:x.spec,specTxt:specTxt(x.spec),unit:sUnit(x.it),qty:x.qty,cat:x.it.cat,sub:x.it.sub,brand:x.it.brand,season:x.it.season})),price:P2,
    addr:st.gift&&st.to?{name:toC.name,phone:'',addr:st.toAddr||toC.name+' 的住处'}:{name:a.name,phone:a.phone,addr:a.addr},gift:st.gift?{wrap:true,card:st.card,to:st.to}:null,note:st.note,ts:now,st:'待付款',from:L[0].it.from,co:SCO[h%SCO.length],tn:'',courier:RIDERS[(h>>3)%RIDERS.length]+'师傅'};
   L.forEach(x=>x.it.stock=Math.max(0,x.it.stock-x.qty));S.L.shop.orders.unshift(o);const keys=L.map(x=>x.key).filter(Boolean);S.L.shop.cart=S.L.shop.cart.filter(c=>!keys.includes(c.key));if(P2.cpId){const c=S.L.shop.scoupons.find(x=>x.id===P2.cpId);if(c)c.used=o.id}save();
   payBox(P2.total,'商店 · '+P2.n+' 件',ok=>{if(ok)sPaid(o);else toast('订单已保存，30 分钟内可支付',2000);pop();setTimeout(()=>openSOrder(o.id),360)})})})}
function sPaid(o){if(!pay(o.price.total,{title:'商店 · '+o.lines.length+' 件'+(o.gift&&o.gift.to?' · 送给 '+whoName(o.gift.to):''),sub:'商店订单 '+o.no,mono:'购',ref:o.id}))return false;const now=Date.now();o.st='已付款';o.paidAt=now;o.shipAt=now+2*6e4;o.tn=(o.co[0]==='顺'?'SF':o.co[0]==='京'?'JD':'YT')+String(hash(o.no)).padStart(12,'0').slice(0,12);
 const M=S.L.shop.member;const g=Math.floor(o.price.total);M.grow+=g;M.pts+=g;zNotify('shop','支付成功','预计 '+hm(o.shipAt)+' 发货 · 积分 +'+g,o.id);
 if(o.gift&&o.gift.to){const c=C(o.gift.to);if(c)sendCard(c.id,{ic:'gift',tag:'礼物',title:'送你的礼物',sub:(o.gift.card||o.lines.map(l=>l.name).join('、')).slice(0,30)})}save();refreshLife();return true}
function sCpPicker(g,cur,fn){const L=S.L.shop.scoupons.filter(c=>!c.used&&c.exp>Date.now());const s=openSheet(`<div class="sh"><div class="cap">coupons · 商店专用</div><div class="ns">选择优惠券</div></div><div class="sc pad24">${L.map(c=>{const ok=sValidCp(c,g);return `<div class="qcp ${ok?'':'dis'} ${cur===c.id?'on':''}" data-c="${c.id}"><div><b>¥${c.off}</b><span>满 ${c.min} 可用</span></div><div class="mt"><b>${esc(c.title)}</b><span>${ok?'可用':'未满足条件'} · ${fmtTime(c.exp)} 到期</span></div></div>`}).join('')||'<div class="g">没有优惠券。</div>'}<div class="qcp" data-c="none"><div class="mt"><b>不使用优惠券</b></div></div></div><div class="ft"><div class="btn o" data-x>关闭</div></div>`);
 $('[data-x]',s).onclick=closeSheet;$$('[data-c]',s).forEach(r=>r.onclick=()=>{const c=L.find(x=>x.id===r.dataset.c);if(c&&!sValidCp(c,g)){toast('这张券当前不可用');return}closeSheet();fn(r.dataset.c)})}

/* ---- orders ---- */
function sStatusOf(o){const a=(S.L.shop.after||[]).find(x=>x.oid===o.id&&!x.done);if(a)return '退款售后';return o.st==='已付款'?sStage(o):o.st}
function openSOrders(f){ZL.sof=f||'全部';lifePush(E=>{const f=ZL.sof;const SH=S.L.shop;const tabs=['全部','待付款','待发货','待收货','已完成','已取消','退款售后'];
 const L=f==='退款售后'?null:SH.orders.filter(o=>f==='全部'||sStatusOf(o)===f);
 E.innerHTML=subHead('orders')+`<div class="chips hx" data-sc>${tabs.map(x=>`<span class="chip ${f===x?'on':''}" data-f="${x}">${x}</span>`).join('')}</div><div class="scroll" data-sc style="flex:1"><div class="pad24">
 ${L?L.length?L.map(o=>{const st=sStatusOf(o);return `<div class="qord" data-o="${o.id}"><div class="qoh"><b>${esc([...new Set(o.lines.map(l=>l.brand))].join('、'))}</b><span>${st}</span></div><div class="qopics">${o.lines.slice(0,4).map(l=>`<div class="photo" style="${bg(l.pic)}"></div>`).join('')}<span class="g">${o.lines.length===1?esc(o.lines[0].name):'共 '+o.lines.reduce((a,l)=>a+l.qty,0)+' 件'}</span></div><div class="qoh"><span class="g" style="font-size:12px">${fmtFull(o.ts)}</span><b>¥${money(o.price.total)}</b></div>
  <div class="qacts r">${st==='待付款'?'<div class="btn d s" data-pay>去支付</div>':''}${st==='待收货'?'<div class="btn d s" data-ok>确认收货</div>':''}${st==='已完成'?'<div class="btn o s" data-again>再次购买</div>':''}</div></div>`}).join(''):'<div class="empty"><div class="ns">没有订单。</div></div>'
 :SH.after.length?SH.after.map(a=>`<div class="qord" data-a="${a.id}"><div class="qoh"><b>${esc(a.type)} · ${esc(a.name)}</b><span>${esc(a.st)}</span></div><div class="g qol">${esc(a.reason)} · ¥${money(a.amt)}</div><div class="qoh"><span class="g" style="font-size:12px">${fmtFull(a.ts)}</span></div></div>`).join(''):'<div class="empty"><div class="ns">没有售后记录。</div></div>'}</div><div class="lend"></div></div>`;
 bindHead(E);$$('[data-f]',E).forEach(x=>x.onclick=()=>{ZL.sof=x.dataset.f;refreshLife()});$$('[data-a]',E).forEach(r=>r.onclick=()=>openAfter(r.dataset.a));
 $$('[data-o]',E).forEach(r=>{const o=sOrder(r.dataset.o);r.onclick=e=>{if(e.target.closest('[data-pay]')){payBox(o.price.total,'商店订单',ok=>{if(ok)sPaid(o)});return}if(e.target.closest('[data-ok]')){sConfirm(o);return}if(e.target.closest('[data-again]')){sAgain(o);return}openSOrder(o.id)};
  longPress(r,()=>actions([{t:'删除订单记录',ic:'trash',dz:true,fn:()=>{if(!['已完成','已取消'].includes(o.st)){toast('进行中的订单不能删除');return}SH.orders=SH.orders.filter(x=>x!==o);save();refreshLife()}}]))})})}
function sConfirm(o){confirmSheet('receive','确认收货？','确认后订单完成，服装会自动收进衣橱。','确认收货',()=>{sComplete(o);save();refreshLife()})}
function sAgain(o){let n=0;o.lines.forEach(l=>{const i=sItem(l.id);if(i&&i.stock>0){const SH=S.L.shop;const t=specTxt(l.spec);const c=SH.cart.find(x=>x.id===l.id&&specTxt(x.spec)===t);if(c)c.qty+=l.qty;else SH.cart.push({key:uid(),id:l.id,qty:l.qty,spec:l.spec,sel:true});n++}});save();if(!n){toast('商品已售罄或下架');return}toast('已加入购物车',900);while(stack.length>1)pop();ZL.stab='cart';refreshLife()}
function openSOrder(id){lifePush((E,p)=>{const o=sOrder(id);if(!o){pop();return}const st=sStatusOf(o);const P=o.price;const tr=sTrace(o);const AF=S.L.shop.after.filter(a=>a.oid===o.id);const shipped=o.shipAt&&Date.now()>=o.shipAt;
 const sub={待付款:'请在 '+hm(o.ts+30*6e4)+' 前支付，超时自动取消',待发货:'商家正在打包，预计 '+hm(o.shipAt)+' 发货',待收货:sSigned(o)?'包裹已签收，请确认收货':'预计 '+hm(o.shipAt+12*6e4)+' 送达',已完成:'交易完成 · 积分已到账',已取消:o.why||'订单已取消',退款售后:'有进行中的售后申请'}[st]||'';
 E.innerHTML=subHead('order',`<div class="ib" data-kf>${I('chat')}</div>`)+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">${st}</div><div class="g qsub">${sub}</div>
 ${tr.length?`<div class="qbox" data-tr><div class="qrow"><span>${esc(o.co)} · 模拟物流</span><b>查看轨迹 ›</b></div><div class="qtr1">${esc(tr[0].t)}<span>${fmtFull(tr[0].ts)}</span></div></div>`:''}
 <div class="qbox"><div class="qrow ro"><span>${o.gift&&o.gift.to?'收件人（礼物）':'收件人'}</span><b>${esc(o.addr.name)} ${esc(o.addr.phone||'')}</b></div><div class="qrow ro" style="border:none"><span>地址</span><b>${esc(o.addr.addr)}</b></div></div>
 <div class="qbox">${o.lines.map((l,k)=>`<div class="qcl"><div class="photo" style="${bg(l.pic)}" data-it="${l.id}"></div><div class="mt"><b>${esc(l.name)}</b><span>${esc(l.specTxt)} · ×${l.qty}</span><em>¥${z2(l.unit)}${l.refunded?' · 已退款':''}</em></div>${['待发货','待收货','已完成','退款售后'].includes(st)&&!l.refunded&&!AF.some(a=>a.line===k&&!a.done)?`<div class="btn o s" data-af="${k}">申请售后</div>`:''}</div>`).join('')}
 <div class="qsum"><div><span>商品总价</span><span>¥${money(P.goods)}</span></div><div><span>店铺优惠</span><span>−¥${money(P.off)}</span></div>${P.cp?`<div><span>优惠券</span><span>−¥${money(P.cp)}</span></div>`:''}<div><span>运费</span><span>¥${money(P.ship)}</span></div>${P.wrap?`<div><span>礼物包装</span><span>¥${money(P.wrap)}</span></div>`:''}<div><span>${o.paidAt?'实付':'应付'}</span><span style="color:#111;font-weight:600">¥${money(P.total)}</span></div></div></div>
 ${AF.length?`<div class="qbox">${AF.map(a=>`<div class="qrow" data-a="${a.id}"><span>${esc(a.type)} · ${esc(a.name)}</span><b>${esc(a.st)} ›</b></div>`).join('')}</div>`:''}
 <div class="qbox"><div class="qrow ro"><span>订单编号</span><b data-no>${o.no} · 复制</b></div><div class="qrow ro"><span>下单时间</span><b>${tsFull(o.ts)}</b></div>${o.paidAt?`<div class="qrow ro"><span>支付时间</span><b>${tsFull(o.paidAt)}</b></div><div class="qrow ro"><span>支付方式</span><b>钱包余额（模拟）</b></div>`:''}${shipped?`<div class="qrow ro"><span>发货时间</span><b>${tsFull(o.shipAt)}</b></div><div class="qrow ro"><span>物流</span><b>${esc(o.co)} ${esc(o.tn)}</b></div>`:''}
 ${o.paidAt&&o.st!=='已取消'?`<div class="qrow ro"><span>预计送达</span><b>${tsFull(o.shipAt+12*6e4)}</b></div>`:''}${o.gift?`<div class="qrow ro"><span>礼物</span><b>包装${o.gift.card?' · 贺卡：'+esc(o.gift.card):''}</b></div>`:''}${o.note?`<div class="qrow ro"><span>备注</span><b>${esc(o.note)}</b></div>`:''}<div class="qrow ro" style="border:none"><span>发货地</span><b>${esc(o.from)}</b></div></div>
 <div class="qacts">${st==='待付款'?'<div class="btn d s" data-pay>去支付</div><div class="btn o s" data-cancel>取消订单</div>':''}${st==='待发货'?'<div class="btn o s" data-rem>提醒发货</div>':''}${st==='待收货'?'<div class="btn d s" data-ok>确认收货</div>':''}${st==='已完成'?`<div class="btn d s" data-rv>${o.review?'已评价':'评价'}</div><div class="btn o s" data-mo>晒单</div>`:''}
 <div class="btn o s" data-again>再次购买</div><div class="btn o s" data-seller>联系商家</div>${['已完成','已取消'].includes(o.st)?'<div class="btn o s" data-del>删除订单</div>':''}</div></div><div class="lend"></div></div>`;
 bindHead(E);on(E,'[data-kf]',()=>kefu('shop'));on(E,'[data-tr]',()=>openTrace(o.id));on(E,'[data-no]',()=>{navigator.clipboard&&navigator.clipboard.writeText(o.no).catch(()=>{});toast('已复制',900)});
 on(E,'[data-pay]',()=>payBox(o.price.total,'商店订单',ok=>{if(ok)sPaid(o)}));on(E,'[data-cancel]',()=>confirmSheet('cancel','取消订单？','库存会退回。','取消订单',()=>{o.st='已取消';o.why='你取消了订单';o.lines.forEach(l=>{const i=sItem(l.id);if(i)i.stock+=l.qty});sFreeCp(o);save();refreshLife()}));
 on(E,'[data-rem]',()=>toast('已提醒商家尽快发货（模拟）',1400));on(E,'[data-ok]',()=>sConfirm(o));on(E,'[data-again]',()=>sAgain(o));on(E,'[data-seller]',()=>sellerChat(o.lines[0].brand));
 on(E,'[data-rv]',()=>{if(o.review)return;sReview(o)});on(E,'[data-mo]',()=>shareMoment('zolie. store',o.review?o.review.text:'新入手的 '+o.lines[0].name,o.lines.slice(0,9).map(l=>l.pic)));
 on(E,'[data-del]',()=>confirmSheet('delete','删除订单记录？','','删除',()=>{S.L.shop.orders=S.L.shop.orders.filter(x=>x!==o);save();pop()}));
 $$('[data-af]',E).forEach(b=>b.onclick=()=>afterForm(o,+b.dataset.af));$$('[data-a]',E).forEach(r=>r.onclick=()=>openAfter(r.dataset.a));$$('[data-it]',E).forEach(x=>x.onclick=()=>{if(sItem(x.dataset.it))openItem(x.dataset.it)});
 if(['待发货','待收货'].includes(st)&&!p.tm)p.tm=setInterval(()=>{if(!E.isConnected){clearInterval(p.tm);return}if(stack[stack.length-1]===p&&!sheets.length)p.lr()},8000)})}
function openTrace(id){lifePush(E=>{const o=sOrder(id);const tr=sTrace(o);E.innerHTML=subHead('tracking')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">物流轨迹</div><div class="g qsub">${esc(o.co)} · ${esc(o.tn)} · 模拟物流，时间已压缩</div><div class="qtrace">${tr.map((t,k)=>`<div class="${k===0?'on':''}"><i></i><b>${esc(t.t)}</b><span>${tsFull(t.ts)}</span></div>`).join('')||'<div class="g">还没有发货。</div>'}</div></div><div class="lend"></div></div>`;bindHead(E)})}
function sReview(o){let stars=5;const s=openSheet(`<div class="sh"><div class="cap">review</div><div class="ns">评价这次购物</div></div><div class="sc pad24"><div class="qstars" data-st>${[1,2,3,4,5].map(i=>`<span data-v="${i}" class="on">★</span>`).join('')}</div><div class="fld"><label>评价</label><textarea data-t rows="3" placeholder="质感、尺码、包装…"></textarea></div></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>发布</div></div>`);
 $$('[data-v]',s).forEach(x=>x.onclick=()=>{stars=+x.dataset.v;$$('[data-v]',s).forEach(y=>y.classList.toggle('on',+y.dataset.v<=stars))});$('[data-x]',s).onclick=closeSheet;
 $('[data-ok]',s).onclick=()=>{const t=$('[data-t]',s).value.trim()||'很喜欢，和描述一致。';o.review={stars,text:t,ts:Date.now()};o.lines.forEach(l=>{const i=sItem(l.id);if(i)i.reviews.unshift({who:S.me.name,text:t,stars,ts:Date.now(),spec:l.specTxt})});S.L.shop.member.pts+=20;closeSheet();save();refreshLife();toast('评价已发布 · 积分 +20')}}

/* ---- after-sales ---- */
function afterForm(o,k,edit){const l=o.lines[k];const shipped=o.shipAt&&Date.now()>=o.shipAt;const types=shipped?['退货退款','换货','仅退款']:['仅退款'];const ratio=(o.price.goods-o.price.off-o.price.cp)/Math.max(.01,o.price.goods);
 const amt=r2(Math.min(o.price.total,l.unit*l.qty*ratio+(o.lines.filter(x=>!x.refunded).length===1&&!shipped?o.price.ship+o.price.wrap:0)));
 const st=edit?{type:edit.type,reason:edit.reason,desc:edit.desc,pics:edit.pics.slice()}:{type:types[0],reason:'',desc:'',pics:[]};
 const s=openSheet(`<div class="sh"><div class="cap">after-sales</div><div class="ns">${edit?'修改申请':'申请售后'}</div></div><div class="sc pad24" data-b></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>${edit?'保存':'提交申请'}</div></div>`);
 const RS={仅退款:['不想要了','拍错了 / 多拍了','商家发货太慢','其他'],退货退款:['尺码不合适','质量问题','与描述不符','不喜欢','其他'],换货:['尺码不合适','颜色想换','质量问题']};
 const paint=()=>{const d=$('[data-d]',s);if(d)st.desc=d.value;$('[data-b]',s).innerHTML=`<div class="qcl" style="border:none"><div class="photo" style="${bg(l.pic)}"></div><div class="mt"><b>${esc(l.name)}</b><span>${esc(l.specTxt)} · ×${l.qty}</span></div></div>
  <div class="qsg"><div class="cap">类型</div><div class="seg2">${types.map(t=>`<span class="chip ${st.type===t?'on':''}" data-ty="${t}">${t}</span>`).join('')}</div></div><div class="qsg"><div class="cap">原因</div><div class="seg2">${RS[st.type].map(r=>`<span class="chip ${st.reason===r?'on':''}" data-r="${r}">${r}</span>`).join('')}</div></div>
  <div class="fld"><label>描述</label><textarea data-d rows="2" placeholder="说说具体情况">${esc(st.desc)}</textarea></div><div class="qrvp" style="margin:12px 0">${st.pics.map(p=>`<div class="photo" style="${bg(p)}"></div>`).join('')}${st.pics.length<3?`<div class="qaddp" data-ap>${I('img')}</div>`:''}</div>
  <div class="g" style="font-size:12.5px">${st.type==='换货'?'换货不退款，商家收到后寄出新商品':'退款金额 ¥'+money(amt)+'，原路退回钱包'}</div>`;
  $$('[data-ty]',s).forEach(x=>x.onclick=()=>{st.type=x.dataset.ty;st.reason='';paint()});$$('[data-r]',s).forEach(x=>x.onclick=()=>{st.reason=x.dataset.r;paint()});const ap=$('[data-ap]',s);if(ap)ap.onclick=async()=>{const f=await pickFile('image/*');if(!f)return;st.pics.push(await putImg(await fileToImg(f,900)));paint()}};paint();
 $('[data-x]',s).onclick=closeSheet;$('[data-ok]',s).onclick=()=>{st.desc=$('[data-d]',s).value.trim();if(!st.reason){toast('选择一个原因');return}closeSheet();
  if(edit){Object.assign(edit,st);edit.steps.push({t:'你修改了申请',ts:Date.now()});edit.amt=st.type==='换货'?0:amt;save();refreshLife();toast('已修改');return}
  const a={id:uid(),oid:o.id,line:k,name:l.name,pic:l.pic,type:st.type,reason:st.reason,desc:st.desc,pics:st.pics,amt:st.type==='换货'?0:amt,st:'待商家审核',steps:[{t:'提交'+st.type+'申请：'+st.reason,ts:Date.now()}],ts:Date.now(),next:Date.now()+60e3,done:false};
  S.L.shop.after.unshift(a);zNotify('shop','售后申请已提交',a.type+' · 商家审核中',o.id);save();refreshLife();openAfter(a.id)}}
function afterAdvance(a){const now=Date.now();const o=sOrder(a.oid);const step=t=>a.steps.push({t,ts:now});
 if(a.st==='待商家审核'){if(a.type==='仅退款'){a.st='退款中';step('商家已同意，退款处理中');a.next=now+45e3}else{a.st='待寄回';step('商家已同意，请寄回商品');a.next=0}zNotify('shop','售后审核通过',a.type+' · '+a.name,o&&o.id);return}
 if(a.st==='商家收货中'){if(a.type==='换货'){a.st='换货已发出';step('商家已收到退回商品，新商品已寄出');a.next=now+90e3}else{a.st='退款中';step('商家已收货，退款处理中');a.next=now+45e3}return}
 if(a.st==='退款中'){a.st='退款成功';a.done=true;a.next=0;step('退款成功，¥'+money(a.amt)+' 已退回钱包');zRefund(a.amt,'退款 · '+a.name,'商店售后','退');if(o){o.lines[a.line].refunded=true;const i=sItem(o.lines[a.line].id);if(i)i.stock+=o.lines[a.line].qty;if(o.lines.every(l=>l.refunded)&&o.st==='已付款'&&Date.now()<o.shipAt){o.st='已取消';o.why='已全额退款'}S.L.shop.closet=S.L.shop.closet.filter(c=>!(c.iid===o.lines[a.line].id))}
  const M=S.L.shop.member;M.grow=Math.max(0,M.grow-Math.floor(a.amt));M.pts=Math.max(0,M.pts-Math.floor(a.amt));zNotify('shop','退款成功','¥'+money(a.amt)+' 已退回钱包',o&&o.id);return}
 if(a.st==='换货已发出'){a.st='换货完成';a.done=true;a.next=0;step('新商品已签收，换货完成');zNotify('shop','换货完成',a.name,o&&o.id)}}
function openAfter(id){lifePush(E=>{const a=S.L.shop.after.find(x=>x.id===id);if(!a){pop();return}const o=sOrder(a.oid);const flow=a.type==='仅退款'?['提交申请','商家审核','退款中','退款成功']:a.type==='换货'?['提交申请','商家审核','寄回商品','商家收货','换货发出','换货完成']:['提交申请','商家审核','寄回商品','商家收货','退款中','退款成功'];
 const idx={待商家审核:1,待寄回:2,商家收货中:3,退款中:a.type==='仅退款'?2:4,退款成功:flow.length-1,换货已发出:4,换货完成:5,已撤销:0}[a.st]||0;
 E.innerHTML=subHead('after-sales')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">${esc(a.st)}</div><div class="g qsub">${esc(a.type)}${a.amt?' · ¥'+money(a.amt):''} · 售后流程为模拟</div>
 <div class="qsteps">${flow.map((x,i)=>`<div class="${i<=idx&&a.st!=='已撤销'?'on':''}"><i></i><span>${x}</span></div>`).join('')}</div>
 <div class="qbox"><div class="qcl" style="border:none"><div class="photo" style="${bg(a.pic)}"></div><div class="mt"><b>${esc(a.name)}</b><span>${esc(a.reason)}${a.desc?' · '+esc(a.desc):''}</span></div></div>${a.pics.length?`<div class="qrvp" style="padding-bottom:12px">${a.pics.map(p=>`<div class="photo" style="${bg(p)}"></div>`).join('')}</div>`:''}</div>
 ${a.st==='待寄回'?`<div class="qbox"><div class="qrow ro"><span>寄回地址</span><b>${esc(o?o.from:'')} · ${esc(o?o.lines[a.line].brand:'')} 售后仓（模拟）</b></div><div class="qrow ro" style="border:none"><span>说明</span><b>点击下方按钮模拟寄回</b></div></div>`:''}
 <div class="qacts">${a.st==='待商家审核'?'<div class="btn o s" data-mod>修改申请</div><div class="btn o s" data-rev>撤销申请</div>':''}${a.st==='待寄回'?'<div class="btn d s" data-send>寄回商品</div>':''}<div class="btn o s" data-seller>联系商家</div>${o?'<div class="btn o s" data-ord>查看订单</div>':''}</div>
 <div class="cap" style="margin:18px 0 6px">进度历史</div>${a.steps.slice().reverse().map(s=>`<div class="qlog"><span>${hm(s.ts)}</span><b>${esc(s.t)}</b></div>`).join('')}</div><div class="lend"></div></div>`;
 bindHead(E);on(E,'[data-mod]',()=>afterForm(o,a.line,a));on(E,'[data-rev]',()=>confirmSheet('revoke','撤销售后申请？','','撤销',()=>{a.st='已撤销';a.done=true;a.next=0;a.steps.push({t:'你撤销了申请',ts:Date.now()});save();refreshLife()}));
 on(E,'[data-send]',()=>{a.st='商家收货中';a.ret=(SCO[hash(a.id)%SCO.length])+' SF'+String(hash(a.id+'r')).slice(0,10);a.steps.push({t:'已寄回 · '+a.ret+'（模拟）',ts:Date.now()});a.next=Date.now()+60e3;save();refreshLife()});
 on(E,'[data-seller]',()=>sellerChat(o?o.lines[a.line].brand:'商家'));on(E,'[data-ord]',()=>openSOrder(o.id))})}

/* ---- me ---- */
function rSMe(E){const SH=S.L.shop;const M=SH.member;const t=tierOf(M.grow);const cnt=f=>SH.orders.filter(o=>sStatusOf(o)===f).length;const cps=SH.scoupons.filter(c=>!c.used&&c.exp>Date.now()).length;
 E.innerHTML=sHead('我的','me')+`<div class="scroll lsc" data-sc><div class="qme" data-prof>${mono(whoMono('me'),'',"width:58px;height:58px;font-size:24px")}<div class="mt"><b>${esc(S.me.name)}</b><span>${t.name} · 积分 ${M.pts}</span></div><svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div>
 <div class="qmem" data-mem><div><span class="cap">zolie member</span><b class="ns">${t.name}</b></div><div class="qmbar"><i style="width:${t.next?Math.min(100,M.grow/t.next[0]*100):100}%"></i></div><span class="g">${t.next?'成长值 '+M.grow+' / '+t.next[0]+' 升级 '+t.next[1]:'已是最高等级'}</span></div>
 <div class="qsec"><b>我的订单</b><span data-o="全部">全部 ›</span></div><div class="qstat">${[['待付款','wallet'],['待发货','box'],['待收货','truck'],['已完成','check'],['退款售后','undo']].map(x=>`<div data-o="${x[0]}">${I(x[1])}<span>${x[0]}${cnt(x[0])?' '+cnt(x[0]):''}</span></div>`).join('')}</div>
 <div class="grp" style="margin-top:14px">${[['favs','heart','我的收藏 · 降价提醒',SH.favs.length+''],['lists','list','愿望清单',SH.lists.length+' 个'],['viewed','clock','最近浏览',SH.viewed.length+''],['closet','hanger','我的衣橱',SH.closet.length+' 件'],['check','checks','购物清单',SH.checklist.filter(c=>!c.done).length+''],['cmp','cmp','商品对比',SH.cmp.length+'/3'],['bill','chart','购物账单',''],['cp','ticket','商店优惠券',cps+' 张']].map(r=>`<div class="r" data-k="${r[0]}">${I(r[1])}<span class="k">${r[2]}</span><span class="v">${r[3]}</span><svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div>`).join('')}</div>
 <div class="grp" style="margin-top:14px">${[['surprise','gift','惊喜礼盒',''],['addr','map','地址管理',addrs().length+' 个'],['inbox','bell','消息中心',inboxN()?inboxN()+' 条未读':''],['pay','wallet','支付记录',''],['kefu','chat','联系客服',apiReady()?'':'模拟'],['notify','bell','通知',''],['acct','user','账号设置','']].map(r=>`<div class="r" data-k="${r[0]}">${I(r[1])}<span class="k">${r[2]}</span>${r[0]==='notify'?`<div class="tog ${zAcct().notify?'on':''}"></div>`:`<span class="v">${r[3]}</span><svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>`}</div>`).join('')}</div><div style="height:30px"></div></div>${sTabs()}`;
 bindSHead(E);const acts={favs:()=>openFavs(),lists:openLists,viewed:openViewed,closet:openCloset,check:openChecklist,cmp:openCompare,bill:openSBill,cp:openMember,surprise:openSurprise,addr:()=>addrPicker(),inbox:()=>openInbox(),pay:openPayLog,kefu:()=>kefu('shop'),notify:()=>{zAcct().notify=!zAcct().notify;save();refreshLife()},acct:acctForm};
 $$('[data-k]',E).forEach(r=>r.onclick=()=>acts[r.dataset.k]());$$('[data-o]',E).forEach(r=>r.onclick=()=>openSOrders(r.dataset.o));on(E,'[data-prof]',acctForm);on(E,'[data-mem]',openMember)}
function openFavs(){lifePush(E=>{const SH=S.L.shop;const L=SH.favs.map(sItem).filter(Boolean);E.innerHTML=subHead('favorites',`<div class="btn o s" data-chk>检查价格</div>`)+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">我的收藏</div><div class="g qsub">收藏的商品降价或补货时，会在消息中心提醒你（价格变化为模拟）</div></div>${L.length?`<div class="sgrid">${L.map(i=>sCard(i,i.prevPrice?'降 ¥'+z2(i.prevPrice-i.price):i.stock<=0?'':'')).join('')}</div>`:'<div class="empty"><div class="ns">还没有收藏。</div></div>'}<div class="lend"></div></div>`;
 bindHead(E);bindItems(E);on(E,'[data-chk]',()=>{const k='pc'+new Date().getHours();if(SH.lastChk===dayKey()+k){toast('这个小时已经检查过了',1200);return}SH.lastChk=dayKey()+k;const before=SH.items.map(i=>i.price).join();const r0=seeded;sPriceSimHour();save();refreshLife();toast(before===SH.items.map(i=>i.price).join()?'价格暂时没有变化':'有商品降价了',1400)})})}
function sPriceSimHour(){const SH=S.L.shop;const r=seeded(dayKey()+new Date().getHours());SH.favs.forEach(id=>{const i=sItem(id);if(!i)return;if(r()<.3){if(!i.orig)i.orig=i.price;const np=Math.max(Math.round((i.orig)*.6),Math.round(i.price*.92));if(np<i.price){i.prevPrice=i.price;i.price=np;zNotify('shop','降价提醒',i.name+' 现在 ¥'+z2(np),i.id)}}})}
function openLists(){lifePush(E=>{const SH=S.L.shop;E.innerHTML=subHead('wishlists',`<div class="ib" data-n>${I('plus')}</div>`)+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">愿望清单</div><div class="g qsub">长按收藏夹可重命名或删除</div>${SH.lists.map(l=>`<div class="qlist" data-l="${l.id}"><div class="qlp">${l.ids.slice(0,3).map(id=>{const i=sItem(id);return i?`<div class="photo" style="${bg(i.pic)}"></div>`:''}).join('')||'<div></div>'}</div><div class="mt"><b>${esc(l.name)}</b><span>${l.ids.length} 件</span></div></div>`).join('')}</div><div class="lend"></div></div>`;
 bindHead(E);on(E,'[data-n]',()=>input1('wishlist','新建收藏夹','比如：搬家要买的','创建',t=>{SH.lists.push({id:uid(),name:str(t,12),ids:[]});save();refreshLife()}));
 $$('[data-l]',E).forEach(r=>{const l=SH.lists.find(x=>x.id===r.dataset.l);r.onclick=()=>lifePush(E2=>{const L=l.ids.map(sItem).filter(Boolean);E2.innerHTML=subHead('wishlist')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">${esc(l.name)}</div><div class="g qsub">长按商品可移出</div></div>${L.length?`<div class="sgrid">${L.map(i=>sCard(i)).join('')}</div>`:'<div class="empty"><div class="ns">还是空的。在商品页右上角加入。</div></div>'}<div class="lend"></div></div>`;bindHead(E2);
  $$('[data-i]',E2).forEach(d=>{d.onclick=()=>openItem(d.dataset.i);longPress(d,()=>actions([{t:'移出「'+l.name+'」',ic:'trash',dz:true,fn:()=>{l.ids=l.ids.filter(x=>x!==d.dataset.i);save();refreshLife()}}]))})});
  longPress(r,()=>actions([{t:'重命名',ic:'edit',fn:()=>input1('wishlist','重命名',l.name,'保存',t=>{l.name=str(t,12);save();refreshLife()})},...(SH.lists.length>1?[{t:'删除收藏夹',ic:'trash',dz:true,fn:()=>{SH.lists=SH.lists.filter(x=>x!==l);save();refreshLife()}}]:[])],l.name))})})}
function openViewed(){lifePush(E=>{const SH=S.L.shop;const L=SH.viewed.map(sItem).filter(Boolean);E.innerHTML=subHead('recently viewed',L.length?`<div class="btn o s" data-clr>清空</div>`:'')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">最近浏览</div>${L.map(i=>`<div class="qdish" data-i="${i.id}"><div class="photo" style="${bg(i.pic)}"></div><div class="mt"><b>${esc(i.name)}</b><span>${esc(i.brand)}</span><em>¥${z2(sUnit(i))}</em></div><div class="ib" data-stop data-x="${i.id}">${I('x')}</div></div>`).join('')||'<div class="empty"><div class="ns">还没有浏览记录。</div></div>'}</div><div class="lend"></div></div>`;
 bindHead(E);bindItems(E);on(E,'[data-clr]',()=>{SH.viewed=[];save();refreshLife()});$$('[data-x]',E).forEach(x=>x.onclick=e=>{e.stopPropagation();SH.viewed=SH.viewed.filter(v=>v!==x.dataset.x);save();refreshLife()})})}
function openCloset(){ZL.cs=ZL.cs||'全部';ZL.cc=ZL.cc||'';ZL.ct=ZL.ct||'';lifePush(E=>{const SH=S.L.shop;const all=SH.closet;const colors=[...new Set(all.map(c=>c.color).filter(Boolean))];const types=[...new Set(all.map(c=>c.sub))];
 const L=all.filter(c=>(ZL.cs==='全部'||c.season===ZL.cs)&&(!ZL.cc||c.color===ZL.cc)&&(!ZL.ct||c.sub===ZL.ct));
 E.innerHTML=subHead('closet')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">我的衣橱</div><div class="g qsub">确认收货的服装会自动收进来 · ${all.length} 件</div>
 <div class="qsort" style="margin-top:12px">${['全部',...SEASONS].map(x=>`<span class="${ZL.cs===x?'on':''}" data-s="${x}">${x}</span>`).join('')}</div>
 ${colors.length?`<div class="seg2" style="margin-top:10px"><span class="chip ${!ZL.cc?'on':''}" data-c="">全部颜色</span>${colors.map(c=>`<span class="chip ${ZL.cc===c?'on':''}" data-c="${esc(c)}">${esc(c)}</span>`).join('')}</div>`:''}
 ${types.length?`<div class="seg2" style="margin-top:8px"><span class="chip ${!ZL.ct?'on':''}" data-t="">全部类型</span>${types.map(c=>`<span class="chip ${ZL.ct===c?'on':''}" data-t="${esc(c)}">${esc(c)}</span>`).join('')}</div>`:''}</div>
 ${L.length?`<div class="sgrid">${L.map(c=>`<div class="sit" data-w="${c.id}"><div class="photo" style="${bg(c.pic)}"></div><div class="sn">${esc(c.name)}</div><div class="sp"><span>${esc(c.sub)}${c.color?' · '+esc(c.color):''} · ${esc(c.season)}</span></div></div>`).join('')}</div>`:`<div class="empty"><div class="ns">${all.length?'没有符合的衣服。':'衣橱还是空的。<br>买的衣服确认收货后会出现在这里。'}</div></div>`}<div class="lend"></div></div>`;
 bindHead(E);$$('[data-s]',E).forEach(x=>x.onclick=()=>{ZL.cs=x.dataset.s;refreshLife()});$$('[data-c]',E).forEach(x=>x.onclick=()=>{ZL.cc=x.dataset.c;refreshLife()});$$('[data-t]',E).forEach(x=>x.onclick=()=>{ZL.ct=x.dataset.t;refreshLife()});
 $$('[data-w]',E).forEach(d=>{const c=SH.closet.find(x=>x.id===d.dataset.w);d.onclick=()=>actions([{t:'季节：'+c.season+' · 修改',ic:'leaf',fn:()=>actions(SEASONS.map(s=>({t:s,fn:()=>{c.season=s;save();refreshLife()}})),'季节')},...(sItem(c.iid)?[{t:'查看商品',ic:'bag',fn:()=>openItem(c.iid)}]:[]),{t:'移出衣橱',ic:'trash',dz:true,fn:()=>{SH.closet=SH.closet.filter(x=>x!==c);save();refreshLife()}}],c.name)})})}
function openChecklist(){lifePush(E=>{const SH=S.L.shop;const L=SH.checklist;E.innerHTML=subHead('shopping list',`<div class="ib" data-n>${I('plus')}</div>`)+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">购物清单</div><div class="g qsub">勾选已买的；轻点文字去搜索</div>
 ${L.map(c=>`<div class="qchk ${c.done?'dn':''}" data-c="${c.id}"><span class="qck2 ${c.done?'on':''}" data-t>${c.done?I('check','width:12px;height:12px;stroke:#fff'):''}</span><b data-q>${esc(c.text)}</b><div class="ib" data-x>${I('x','width:16px;height:16px')}</div></div>`).join('')||'<div class="empty"><div class="ns">清单是空的。</div></div>'}
 ${L.some(c=>c.done)?'<div class="more" data-clr>清除已完成</div>':''}</div><div class="lend"></div></div>`;
 bindHead(E);on(E,'[data-n]',()=>input1('list','加一项','比如：冬天的厚袜子','添加',t=>{L.unshift({id:uid(),text:str(t,40),done:false});save();refreshLife()}));on(E,'[data-clr]',()=>{SH.checklist=L.filter(c=>!c.done);save();refreshLife()});
 $$('[data-c]',E).forEach(r=>{const c=L.find(x=>x.id===r.dataset.c);on(r,'[data-t]',()=>{c.done=!c.done;save();refreshLife()});on(r,'[data-x]',()=>{SH.checklist=L.filter(x=>x!==c);save();refreshLife()});on(r,'[data-q]',()=>{if(c.iid&&sItem(c.iid))openItem(c.iid);else openSSearch(c.text)})})})}
function openCompare(){lifePush(E=>{const SH=S.L.shop;const L=SH.cmp.map(sItem).filter(Boolean);const rows=[['价格',i=>'¥'+z2(sUnit(i))],['原价',i=>i.orig?'¥'+z2(i.orig):'—'],['品牌',i=>i.brand],['分类',i=>i.sub],['材质',i=>i.mat],['尺寸',i=>i.size],['发货地',i=>i.from],['发货',i=>i.ship],['已售',i=>knum(i.soldN)],['库存',i=>i.stock>0?i.stock:'售罄'],['评分',i=>(i.reviews.reduce((a,r)=>a+r.stars,0)/Math.max(1,i.reviews.length)).toFixed(1)]];
 E.innerHTML=subHead('compare',L.length?`<div class="btn o s" data-clr>清空</div>`:'')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">商品对比</div><div class="g qsub">最多 3 件 · 在商品页右上角「加入对比」</div></div>
 ${L.length?`<div class="qcmp" data-sc><table><tr><th></th>${L.map(i=>`<td><div class="photo" style="${bg(i.pic)}" data-i="${i.id}"></div><b>${esc(i.name)}</b><u data-x="${i.id}">移除</u></td>`).join('')}</tr>${rows.map(r=>`<tr><th>${r[0]}</th>${L.map(i=>`<td>${esc(r[1](i))}</td>`).join('')}</tr>`).join('')}</table></div>`:'<div class="empty"><div class="ns">还没有要对比的商品。</div></div>'}<div class="lend"></div></div>`;
 bindHead(E);on(E,'[data-clr]',()=>{SH.cmp=[];save();refreshLife()});$$('[data-x]',E).forEach(x=>x.onclick=()=>{SH.cmp=SH.cmp.filter(v=>v!==x.dataset.x);save();refreshLife()});$$('[data-i]',E).forEach(x=>x.onclick=()=>openItem(x.dataset.i))})}
function openSBill(){ZL.sbm=ZL.sbm||'月';lifePush(E=>{const SH=S.L.shop;const md=ZL.sbm;const now=new Date();const paid=SH.orders.filter(o=>o.paidAt&&o.st!=='已取消');const inR=o=>{const d=new Date(o.paidAt);return d.getFullYear()===now.getFullYear()&&(md==='年'||d.getMonth()===now.getMonth())};
 const L=paid.filter(inR);const refunds=SH.after.filter(a=>a.st==='退款成功'&&L.some(o=>o.id===a.oid)).reduce((x,a)=>x+a.amt,0);const tot=L.reduce((a,o)=>a+o.price.total,0)-refunds;const byCat={};L.forEach(o=>o.lines.forEach(l=>byCat[l.cat]=(byCat[l.cat]||0)+l.unit*l.qty));const mx=Math.max(1,...Object.values(byCat));
 const months=[...Array(12)].map((_,m)=>paid.filter(o=>{const d=new Date(o.paidAt);return d.getFullYear()===now.getFullYear()&&d.getMonth()===m}).reduce((a,o)=>a+o.price.total,0));const mm=Math.max(1,...months);
 E.innerHTML=subHead('shopping bill')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">购物账单</div><div class="qsort" style="margin:10px 0">${['月','年'].map(x=>`<span class="${md===x?'on':''}" data-m="${x}">${x==='月'?'本月':'今年'}</span>`).join('')}</div>
 <div class="qbig">¥${money(tot)}</div><div class="g qsub">${L.length} 次购物 · ${L.reduce((a,o)=>a+o.lines.reduce((b,l)=>b+l.qty,0),0)} 件${refunds?' · 已扣除退款 ¥'+money(refunds):''}</div>
 ${md==='年'?`<div class="cap" style="margin:22px 0 8px">按月</div><div class="qbars">${months.map((v,m)=>`<div><i style="height:${Math.round(v/mm*80)+2}px"></i><span>${m+1}</span></div>`).join('')}</div>`:''}
 <div class="cap" style="margin:22px 0 8px">分类</div>${Object.entries(byCat).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="qhb"><span>${esc(k)}</span><div><i style="width:${v/mx*100}%"></i></div><b>¥${z2(v)}</b></div>`).join('')||'<div class="g" style="font-size:13px">这段时间还没有购物。</div>'}</div><div class="lend"></div></div>`;
 bindHead(E);$$('[data-m]',E).forEach(x=>x.onclick=()=>{ZL.sbm=x.dataset.m;refreshLife()})})}
function openMember(){lifePush(E=>{const SH=S.L.shop;const M=SH.member;const t=tierOf(M.grow);const today=dayKey();SH.claimed=SH.claimed||{};
 E.innerHTML=subHead('member')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">品牌会员</div><div class="qmem" style="margin:14px 0 0"><div><span class="cap">zolie member</span><b class="ns">${t.name}</b></div><div class="qmbar"><i style="width:${t.next?Math.min(100,M.grow/t.next[0]*100):100}%"></i></div><span class="g">成长值 ${M.grow}${t.next?' / '+t.next[0]:''} · 积分 ${M.pts}</span></div>
 <div class="g" style="font-size:12.5px;line-height:1.8;margin-top:12px">每消费 ¥1 得 1 成长值和 1 积分，评价 +20 积分。Lv2 起每天可领会员券。</div>
 <div class="cap" style="margin:20px 0 8px">积分兑换</div><div class="qcp" data-ex><div><b>¥10</b><span>满 100</span></div><div class="mt"><b>100 积分兑换</b><span>商店券 · 7 天有效</span></div><div class="btn ${M.pts>=100?'d':'o'} s">兑换</div></div>
 <div class="qcp ${t.name.startsWith('Lv1')||SH.claimed[today]?'dis':''}" data-day><div><b>¥20</b><span>满 150</span></div><div class="mt"><b>会员日券</b><span>${t.name.startsWith('Lv1')?'Lv2 解锁':'每天一张'}</span></div><div class="btn ${SH.claimed[today]?'o':'d'} s">${SH.claimed[today]?'已领':'领取'}</div></div>
 <div class="cap" style="margin:22px 0 8px">我的商店券</div>${SH.scoupons.map(c=>{const bad=c.used||c.exp<Date.now();return `<div class="qcp ${bad?'dis':''}"><div><b>¥${c.off}</b><span>满 ${c.min}</span></div><div class="mt"><b>${esc(c.title)}</b><span>${c.used?'已使用':c.exp<Date.now()?'已过期':fmtTime(c.exp)+' 到期'}</span></div></div>`}).join('')||'<div class="g">还没有券。</div>'}</div><div class="lend"></div></div>`;
 bindHead(E);on(E,'[data-ex]',()=>{if(M.pts<100){toast('积分不足 100');return}M.pts-=100;SH.scoupons.unshift({id:uid(),title:'积分兑换券',min:100,off:10,exp:Date.now()+7*864e5});save();refreshLife();toast('兑换成功',900)});
 on(E,'[data-day]',()=>{if(t.name.startsWith('Lv1')){toast('升到 Lv2 解锁会员日券');return}if(SH.claimed[today])return;SH.claimed[today]=1;SH.scoupons.unshift({id:uid(),title:'会员日券',min:150,off:20,exp:Date.now()+3*864e5});save();refreshLife();toast('已领取',900)})})}
function openSurprise(){const st={theme:'温柔',min:100,max:300,wrap:true,card:'',to:''};const TH={温柔:['家居生活','美妆护肤'],冬日:['服装穿搭','家居生活'],学习:['文具杂货','数码科技'],香气:['美妆护肤'],零食:['零食食品'],随便:SCATN};
 const s=openSheet(`<div class="sh"><div class="cap">surprise box</div><div class="ns">惊喜礼盒</div></div><div class="sc pad24" data-b></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>帮我挑</div></div>`);
 const paint=()=>{['min','max','card'].forEach(k=>{const i=$(`[data-${k}]`,s);if(i)st[k]=k==='card'?i.value:+i.value||0});const toC=st.to&&C(st.to);
  $('[data-b]',s).innerHTML=`<div class="qsg"><div class="cap">主题</div><div class="seg2">${Object.keys(TH).map(t=>`<span class="chip ${st.theme===t?'on':''}" data-t="${t}">${t}</span>`).join('')}</div></div><div class="qsg" style="display:flex;gap:12px"><div class="fld" style="flex:1"><label>最低 ¥</label><input data-min type="number" value="${st.min}"></div><div class="fld" style="flex:1"><label>最高 ¥</label><input data-max type="number" value="${st.max}"></div></div>
  <div class="qrow" data-w><span>礼物包装</span><div class="tog ${st.wrap?'on':''}"></div></div><div class="qrow" data-to><span>送给</span><b>${toC?esc(toC.name):'自己 ›'}</b></div><div class="fld" style="border:none"><label>贺卡</label><input data-card value="${esc(st.card)}" maxlength="40" placeholder="写一句话"></div>`;
  $$('[data-t]',s).forEach(x=>x.onclick=()=>{st.theme=x.dataset.t;paint()});$('[data-w]',s).onclick=()=>{st.wrap=!st.wrap;paint()};$('[data-to]',s).onclick=()=>{paint();const rs=roles();if(!rs.length){toast('还没有角色，先送给自己吧');return}const i=rs.findIndex(c=>c.id===st.to);st.to=i<rs.length-1?rs[i+1].id:'';paint()}};paint();
 $('[data-x]',s).onclick=closeSheet;$('[data-ok]',s).onclick=()=>{paint();if(!(st.max>0)||st.max<st.min){toast('价格区间不对');return}const pool=S.L.shop.items.filter(i=>TH[st.theme].includes(i.cat)&&i.stock>0&&sUnit(i)<=st.max).sort(()=>Math.random()-.5);const pick=[];let sum=0;
  for(const i of pool){if(sum+sUnit(i)<=st.max){pick.push(i);sum+=sUnit(i)}if(sum>=st.min&&pick.length>=2)break}
  if(!pick.length||sum<st.min*.6){toast('这个区间挑不到合适的，换个价格试试',2000);return}closeSheet();openSCheckout(pick.map(i=>({id:i.id,qty:1,spec:defSpec(i)})),{gift:st.wrap||!!st.to,card:st.card,to:st.to})}}

/* ---- generate ---- */
async function genShop(q,cat,sub){const subs=SCATS.map(c=>c[0]+'：'+c[2].join('/')).join('；');const j=await gen('shop',`生成 6 件网店在卖的商品，给 ${S.me.name} 自己逛和买${q?`，都和「${q}」相关`:''}；再给一个首页横幅。sub 必须从这些二级分类里选一个：${subs}${sub?`（这次都用「${sub}」）`:cat?`（这次都在「${cat}」下）`:''}。如果有角色，最多 2 件附上某个角色的一句评价（who/why），其余为空字符串。价格真实合理。返回 JSON：{"banner":{"tag":"英文短标签","title":"4-6 字","sub":"一句副标题","pic":"配图名"},"items":[{"name":"商品名，14 字内","sub":"二级分类","price":数字,"orig":原价数字或0,"sold":数字,"stock":库存数字,"desc":"一句介绍","mat":"材质","size":"尺寸参数","season":"春/夏/秋/冬/四季","pic":"配图名","who":"","why":""}]}`,{max:2200,needRoles:false});
 const a=arr(j,'items');if(!a||!a.length)return;
 const items=a.slice(0,8).map(x=>{const c=roleBy(x.who);const sb=SSUB[x.sub]?x.sub:(sub||guessSub(String(x.name||'')));const price=Math.max(1,Math.round((+x.price||99)*100)/100);
  return fixItem({id:uid(),name:str(x.name,30)||'一件东西',sub:sb,price,orig:+x.orig>price?Math.round(+x.orig):0,soldN:Math.max(0,Math.round(+x.sold||100)),stock:Math.max(0,Math.min(999,Math.round(x.stock===undefined?80:+x.stock))),desc:str(x.desc,80),mat:str(x.mat,30),size:str(x.size,40),season:SEASONS.includes(x.season)?x.season:'',pic:bpic(x.pic,x.name),cid:c?c.id:null,why:str(x.why,120),q:q||'',ts:Date.now()})});
 S.L.shop.items=items.concat(S.L.shop.items).slice(0,200);if(j.banner&&j.banner.title)S.L.shop.banner={tag:str(j.banner.tag,16),title:str(j.banner.title,12),sub:str(j.banner.sub,30),pic:bpic(j.banner.pic,j.banner.title)};
 save();refreshLife();toast('上新 '+items.length+' 件',1400)}

/* ---- legacy entry points ---- */
function openOrders(){actions([{t:'外卖订单',ic:'food',fn:()=>{ZL.ft='orders';openFood()}},{t:'商店订单',ic:'shop',fn:()=>openSOrders('全部')},...(S.L.orders.length?[{t:'更早的订单记录',ic:'file2',fn:openOldOrders}]:[])],'我的订单')}
function openOldOrders(){lifePush(E=>{const O=S.L.orders;E.innerHTML=subHead('history')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">更早的订单</div>${O.map(o=>`<div class="ord"><div class="ot"><b>${esc(o.kind==='food'?o.shop||'外卖':'购物')}</b><span>${fmtFull(o.ts)}</span></div><div class="g">${esc(o.lines.map(l=>l.name+(l.qty>1?' ×'+l.qty:'')).join('、'))}</div><div class="ot"><span class="g">${o.to?'送给 '+esc(whoName(o.to)):''}</span><b>¥${money(o.total)}</b></div></div>`).join('')}</div><div class="lend"></div></div>`;bindHead(E)})}

/* ---- 浏览器 ---- */
function openBrowser(){lifeOpen(rBrowser)}
function rBrowser(E){const W=S.L.web;
 E.innerHTML=`${SB()}<div class="tbk"><div class="bkb tap" data-closeapp>${I('back')}<span>主屏</span></div></div><div class="scroll lsc" data-sc><div class="bwm">zolie<i>.</i> search</div><div class="it g bsub">look up anything, quietly.</div>
 <div class="bpill">${I('search','width:18px;height:18px;stroke:#999')}<input data-q placeholder="搜索或输入网址" enterkeyhint="search"></div>
 <div class="cap" style="padding:30px 28px 12px">收藏</div><div class="bfav">${W.favs.map(f=>`<div data-f="${f.id}"><div class="ic ns">${esc(f.label||f.name.slice(0,1))}</div>${esc(f.name)}</div>`).join('')}<div data-addf><div class="ic">${I('plus','stroke:#bbb')}</div>添加</div></div>
 <div class="cap" style="padding:30px 28px 4px;display:flex;justify-content:space-between"><span>最近</span>${W.hist.length?'<span data-clr style="cursor:pointer">清除</span>':''}</div>
 <div class="bhist">${W.hist.map(h=>`<div data-h="${h.id}"><span>${esc(h.q)}</span><em>${fmtTime(h.ts)}</em></div>`).join('')||'<div class="g" style="font-size:13px;border:none">还没有搜索记录。</div>'}</div><div class="lend"></div></div>`;
 on(E,'[data-closeapp]',closeApp);
 const q=$('[data-q]',E);q.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){const v=q.value.trim();if(!v)return;q.value='';q.blur();webSearch(v)}};
 on(E,'[data-clr]',()=>confirmSheet('history','清除搜索记录？','收藏不会受影响。','清除',()=>{W.hist=[];save();refreshLife()}));
 on(E,'[data-addf]',()=>form({cap:'bookmark',title:'添加收藏',fields:[{k:'name',label:'名字',ph:'比如：天气'},{k:'q',label:'打开时搜索',ph:'比如：今天海边的天气'},{k:'label',label:'图标字 · 一个字',ph:'自动',max:1}],onok:v=>{if(!v.name||!v.q){toast('名字和搜索内容都要填');return false}W.favs.push({id:uid(),name:v.name.slice(0,6),q:v.q,label:v.label||v.name.slice(0,1)});save();refreshLife()}}));
 $$('[data-f]',E).forEach(d=>{const f=W.favs.find(x=>x.id===d.dataset.f);d.onclick=()=>webSearch(f.q,f.res?f:null);longPress(d,()=>actions([{t:'移除收藏',ic:'trash',dz:true,fn:()=>{W.favs=W.favs.filter(x=>x!==f);save();refreshLife()}}],f.name))});
 $$('[data-h]',E).forEach(d=>{const h=W.hist.find(x=>x.id===d.dataset.h);d.onclick=()=>webOpen(h);longPress(d,()=>actions([{t:'删除这条记录',ic:'trash',dz:true,fn:()=>{W.hist=W.hist.filter(x=>x!==h);save();refreshLife()}}]))})}
function webSearch(q,cached){const W=S.L.web;const ex=cached||W.hist.find(h=>h.q===q&&h.res);if(ex&&ex.res){const h={id:uid(),q,ts:Date.now(),res:ex.res};W.hist=[h,...W.hist.filter(x=>x.q!==q)].slice(0,40);save();webOpen(h);return}
 if(!apiReady()){toast('请先在 设置 → API 中连接');return}
 const h={id:uid(),q,ts:Date.now(),res:null};webOpen(h);
 (async()=>{const j=await gen('web',`${S.me.name} 在手机浏览器里搜索：「${q}」。生成一个仿真的搜索结果页。返回 JSON：{"answer":"顶部的简短摘要，2-3 句","results":[{"title":"网页标题","site":"网站名或域名","snippet":"摘要 1-2 句"}，5-6 条]}。像真实的网页结果；如果和角色们的生活有自然的关联，可以带一点，但不要生硬。`,{max:1400,quiet:true,needRoles:false});
  const a=arr(j,'results');if(!a){h.err=true;refreshLife();return}h.res={answer:str(j.answer,400),results:a.slice(0,8).map(r=>({title:str(r.title,60),site:str(r.site,30),snippet:str(r.snippet,160)}))};
  W.hist=[h,...W.hist.filter(x=>x.q!==q)].slice(0,40);W.favs.forEach(f=>{if(f.q===q)f.res=h.res});save();refreshLife()})()}
function webOpen(h){lifePush(E=>{const W=S.L.web;const fav=W.favs.find(f=>f.q===h.q);const r=h.res;
 E.innerHTML=`${SB()}<div class="bres"><div class="ib" data-back>${I('back')}</div><div class="bpill sm">${I('search','width:16px;height:16px;stroke:#999')}<input data-q value="${esc(h.q)}" enterkeyhint="search"></div><div class="ib" data-fav>${I('star',fav?'fill:#111':'')}</div></div>
 <div class="scroll" data-sc style="flex:1">${!r?`<div class="empty"><div class="cap">${h.err?'failed':'searching'}</div><div class="ns">${h.err?'没有搜到，<span data-retry style="text-decoration:underline;cursor:pointer">再试一次</span>':'正在搜索「'+esc(h.q)+'」…'}</div></div>`:
 `${r.answer?`<div class="bans"><div class="cap">摘要</div><div>${esc(r.answer)}</div></div>`:''}${r.results.map((x,i)=>`<div class="bitem" data-i="${i}"><span class="g">${esc(x.site)}</span><b>${esc(x.title)}</b><div>${esc(x.snippet)}</div></div>`).join('')}`}<div class="lend"></div></div>`;
 bindHead(E);on(E,'[data-retry]',()=>{pop();webSearch(h.q)});
 const q=$('[data-q]',E);q.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){const v=q.value.trim();if(v&&v!==h.q){pop();webSearch(v)}q.blur()}};
 on(E,'[data-fav]',()=>{if(fav){W.favs=W.favs.filter(f=>f!==fav);toast('已取消收藏',1000)}else{W.favs.push({id:uid(),name:h.q.slice(0,6),q:h.q,label:h.q.slice(0,1),res:h.res});toast('已加入收藏',1000)}save();refreshLife()});
 $$('[data-i]',E).forEach(d=>d.onclick=()=>webPage(h,+d.dataset.i))})}
function webPage(h,i){const x=h.res.results[i];lifePush(E=>{const pg=x.page;
 E.innerHTML=subHead(x.site||'page')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="g" style="font-size:12px">${esc(x.site)}</div><div class="ns" style="font-size:24px;line-height:1.4;margin:8px 0 16px">${esc(x.title)}</div>
 ${pg?pg.map(p=>`<p class="bp">${esc(p)}</p>`).join(''):`<div class="g" style="font-size:14px;line-height:1.8">${busy['wp'+h.id+i]?'正在打开网页…':esc(x.snippet)}</div>`}</div><div class="lend"></div></div>`;bindHead(E)});
 if(!x.page&&apiReady())(async()=>{const j=await gen('wp'+h.id+i,`搜索「${h.q}」后，打开了网页《${x.title}》（${x.site}），摘要：${x.snippet}。写出这个网页的正文。返回 JSON：{"paragraphs":["段落",3-6 段]}`,{max:1400,quiet:true,needRoles:false});
  const a=arr(j,'paragraphs');if(a){x.page=a.map(p=>str(p,600)).filter(Boolean);save();refreshLife()}})()}

/* ---- 备忘录 ---- */
function openMemo(){lifeOpen(rMemo)}
function rMemo(E){const L=S.L.memos.slice().sort((a,b)=>(b.pin?1:0)-(a.pin?1:0)||b.upd-a.upd);
 E.innerHTML=appHead('memo · '+L.length,'备忘录',`<div class="ib" data-new>${I('plus')}</div>`)+`<div class="scroll lsc" data-sc>${L.length?`<div class="lst">${L.map(m=>{const first=(m.body||'').split('\n').find(Boolean)||(m.items||[]).map(i=>i.t).join('，')||'没有内容';return `<div class="mmo" data-m="${m.id}"><div class="mt"><b>${m.pin?I('pin','width:13px;height:13px;vertical-align:-1px;margin-right:3px'):''}${esc(m.title||'无标题')}</b><span>${fmtTime(m.upd)}  ${esc(first)}</span></div>${m.img?`<div class="photo" style="${bg(m.img)}"></div>`:''}</div>`}).join('')}</div>`:emptyGen('memo','还没有备忘录。<br>记下关于他的小事。','新建备忘录','memo_x')}<div class="lend"></div></div>`;
 bindHead(E);const nw=()=>{const m={id:uid(),title:'',body:'',items:[],img:null,ts:Date.now(),upd:Date.now()};S.L.memos.push(m);save();openMemoEd(m.id,true)};on(E,'[data-new]',nw);on(E,'[data-gen]',nw);
 $$('[data-m]',E).forEach(r=>{const m=S.L.memos.find(x=>x.id===r.dataset.m);r.onclick=()=>openMemoEd(m.id);longPress(r,()=>actions([{t:m.pin?'取消置顶':'置顶',ic:'pin',fn:()=>{m.pin=!m.pin;save();refreshLife()}},{t:'删除备忘录',ic:'trash',dz:true,fn:()=>memoDel(m)}],m.title||'无标题'))})}
function memoDel(m){S.L.memos=S.L.memos.filter(x=>x!==m);if(m.img&&!imgUsed(m.img))delImg(m.img);save();refreshLife()}
function openMemoEd(id,isNew){let built=false;lifePush((E,p)=>{const m=S.L.memos.find(x=>x.id===id);if(!m){return}
 if(built&&!p.force){const b=$('[data-busy]',E);if(b)b.textContent=busy['memo'+id]?'正在补充…':'';return}built=true;p.force=false;
 E.innerHTML=`${SB()}<div class="hdr"><div class="ib" data-back>${I('back')}</div><span class="cap" data-busy>${busy['memo'+id]?'正在补充…':''}</span><div class="tbt" data-done>完成</div></div>
 <div class="scroll" data-sc style="flex:1"><div class="pad24 med"><div class="cap">${new Date(m.ts).getMonth()+1} 月 ${new Date(m.ts).getDate()} 日 · ${hm(m.ts)}</div>
 <input class="ns mti" data-ti value="${esc(m.title)}" placeholder="标题"><textarea class="ns mbd" data-bd placeholder="写点什么…">${esc(m.body)}</textarea>
 <div class="mck">${(m.items||[]).map(it=>`<div class="ci" data-it="${it.id}"><span class="cb ${it.done?'on':''}" data-tg>${it.done?I('check','stroke:#fff;width:12px;height:12px;stroke-width:2.6'):''}</span><input value="${esc(it.t)}" class="${it.done?'dn':''}" placeholder="清单项"></div>`).join('')}</div>
 ${m.img?`<div class="photo mim" style="${bg(m.img)}" data-img></div>`:''}</div><div style="height:90px"></div></div>
 <div class="mtool"><div class="ib" data-more>${I('lines')}</div><div class="ib" data-addimg>${I('img')}</div><div class="ib" data-addck>${I('checks')}</div><div class="ib" data-ai>${I('edit')}</div></div>`;
 const touch=()=>{m.upd=Date.now();save()};
 const ti=$('[data-ti]',E),bd=$('[data-bd]',E);const grow=()=>{bd.style.height='auto';bd.style.height=Math.max(120,bd.scrollHeight)+'px'};setTimeout(grow,0);
 ti.oninput=()=>{m.title=ti.value;touch()};bd.oninput=()=>{m.body=bd.value;touch();grow()};
 $$('[data-it]',E).forEach(r=>{const it=m.items.find(x=>x.id===r.dataset.it);const inp=$('input',r);inp.oninput=()=>{it.t=inp.value;touch()};inp.onblur=()=>{if(!inp.value.trim()){m.items=m.items.filter(x=>x!==it);touch();p.force=true;p.lr()}};
  inp.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();addItem(m.items.indexOf(it)+1)}};
  $('[data-tg]',r).onclick=()=>{it.done=!it.done;touch();p.force=true;p.lr()}});
 function addItem(at){const it={id:uid(),t:'',done:false};m.items.splice(at==null?m.items.length:at,0,it);touch();p.force=true;p.lr();const n=$(`[data-it="${it.id}"] input`,E);if(n)n.focus()}
 on(E,'[data-addck]',()=>addItem());
 on(E,'[data-addimg]',async()=>{const f=await pickFile('image/*');if(!f)return;const old=m.img;m.img=await putImg(await fileToImg(f,1200));if(old&&!imgUsed(old))delImg(old);touch();p.force=true;p.lr()});
 on(E,'[data-img]',()=>actions([{t:'查看图片',ic:'img',fn:()=>picViewer(m.img)},{t:'移除图片',ic:'trash',dz:true,fn:()=>{const k=m.img;m.img=null;if(!imgUsed(k))delImg(k);touch();p.force=true;p.lr()}}]));
 on(E,'[data-more]',()=>actions([{t:m.pin?'取消置顶':'置顶',ic:'pin',fn:()=>{m.pin=!m.pin;touch()}},{t:'发给…',ic:'send',fn:()=>pickRole('发给',c=>{sendCard(c.id,{ic:'memo',tag:'备忘录',title:m.title||'无标题',sub:(m.body||'').replace(/\n/g,' ').slice(0,30)});toast('已发给 '+c.name)})},{t:'删除备忘录',ic:'trash',dz:true,fn:()=>{pop();memoDel(m)}}],m.title||'备忘录'));
 on(E,'[data-ai]',()=>pickRole('让谁来补充',async c=>{const j=await gen('memo'+id,`这是 ${S.me.name} 的一条备忘录。标题「${m.title||'无标题'}」，内容：「${m.body||'（空）'}」，清单：${JSON.stringify((m.items||[]).map(i=>i.t))}。请以「${c.name}」的身份，在这条备忘录里补充几句（提醒、关于自己的小事、想一起做的事都可以），口吻贴合人设。返回 JSON：{"lines":["补充的正文，1-3 行"],"items":["新增的清单项，0-3 个"]}`,{max:500});
  if(!j)return;const ls=(Array.isArray(j.lines)?j.lines:[]).map(x=>str(x,120)).filter(Boolean);const its=(Array.isArray(j.items)?j.items:[]).map(x=>str(x,40)).filter(Boolean);
  if(ls.length)m.body=(m.body?m.body.replace(/\s+$/,'')+'\n':'')+ls.join('\n')+'\n—— '+c.name;its.forEach(t=>m.items.push({id:uid(),t,done:false}));touch();p.force=true;p.lr();toast(c.name+' 补充了几句',1400)}));
 const leave=()=>{if(!m.title&&!m.body&&!(m.items||[]).length&&!m.img){S.L.memos=S.L.memos.filter(x=>x!==m);save()}};
 on(E,'[data-back]',()=>{leave();pop()});on(E,'[data-done]',()=>{document.activeElement&&document.activeElement.blur();leave();pop()});
 if(isNew){isNew=false;setTimeout(()=>ti.focus(),350)}})}

/* ---- 日历 ---- */
let calY,calM,calSel;
function openCal(){const d=new Date();calY=d.getFullYear();calM=d.getMonth();calSel=ymd(d);lifeOpen(rCal)}
function dayEvents(ds){const ev=S.L.events.filter(e=>e.date===ds);const md=ds.slice(5);S.contacts.forEach(c=>{if(c.bday&&c.bday.slice(5)===md)ev.push({id:'b'+c.id,bd:true,date:ds,time:'',title:c.name+' 的生日',note:'全天'})});return ev.sort((a,b)=>(a.time||'00:00').localeCompare(b.time||'00:00'))}
function rCal(E){const first=new Date(calY,calM,1);const off=(first.getDay()+6)%7;const start=new Date(calY,calM,1-off);const today=ymd();const cells=[];const rows=Math.ceil((off+new Date(calY,calM+1,0).getDate())/7);
 for(let i=0;i<rows*7;i++){const d=new Date(start);d.setDate(start.getDate()+i);cells.push(d)}
 const sd=new Date(calSel+'T00:00');const ev=dayEvents(calSel);const lab=calSel===today?'今天 · 周'+WK[sd.getDay()]:`${sd.getMonth()+1} 月 ${sd.getDate()} 日 · 周${WK[sd.getDay()]}`;
 E.innerHTML=appHead(`${calY} · ${MON[calM]}`,CNMON[calM],`<div class="ib" data-pv>${I('back')}</div><div class="ib" data-nx>${I('fwd')}</div>`)+`<div class="scroll lsc" data-sc>
 <div class="cwk">${['一','二','三','四','五','六','日'].map(w=>`<span>${w}</span>`).join('')}</div>
 <div class="cgr">${cells.map(d=>{const ds=ymd(d);const o=d.getMonth()!==calM;const has=dayEvents(ds).length;return `<div class="${o?'o':''} ${ds===calSel?'sel':''} ${ds===today?'td':''}" data-d="${ds}"><span>${d.getDate()}</span>${has?'<i></i>':''}</div>`}).join('')}</div>
 <div class="cdh"><span>${lab}</span><div><span class="chip" data-add>＋ 新建</span><span class="chip" data-ai>${busy.cal?'补充中…':'让他补充'}</span></div></div>
 ${ev.length?ev.map(e=>`<div class="cev ${e.done||e.bd?'dn':''}" data-e="${e.id}"><span class="tm">${e.time||'全天'}</span><div class="bx"><b>${esc(e.title)}</b><span>${e.done?'已完成':esc([e.note,e.cid?whoName(e.cid):''].filter(Boolean).join(' · '))}</span></div></div>`).join(''):'<div class="g" style="font-size:13px;padding:14px 24px">这一天没有安排。</div>'}<div class="lend"></div></div>`;
 bindHead(E);
 on(E,'[data-pv]',()=>{calM--;if(calM<0){calM=11;calY--}calSel=ymd(new Date(calY,calM,1));refreshLife()});on(E,'[data-nx]',()=>{calM++;if(calM>11){calM=0;calY++}calSel=ymd(new Date(calY,calM,1));refreshLife()});
 $$('[data-d]',E).forEach(c=>c.onclick=()=>{calSel=c.dataset.d;const d=new Date(calSel+'T00:00');if(d.getMonth()!==calM){calM=d.getMonth();calY=d.getFullYear()}refreshLife()});
 on(E,'[data-add]',()=>evForm());on(E,'[data-ai]',genCal);
 $$('[data-e]',E).forEach(r=>{const e=S.L.events.find(x=>x.id===r.dataset.e);if(!e){r.onclick=()=>toast('生日来自联系人资料',1200);return}
  r.onclick=()=>actions([{t:e.done?'标为未完成':'标为已完成',ic:'check',fn:()=>{e.done=!e.done;save();refreshLife()}},{t:'编辑',ic:'edit',fn:()=>evForm(e)},{t:'删除日程',ic:'trash',dz:true,fn:()=>{S.L.events=S.L.events.filter(x=>x!==e);save();refreshLife()}}],e.title)})}
function evForm(e){const isNew=!e;form({cap:isNew?'new event':'edit',title:isNew?'新建日程':'编辑日程',okT:isNew?'添加':'保存',fields:[{k:'title',label:'标题',val:e&&e.title,ph:'比如：和他去看海'},{k:'date',label:'日期',type:'date',val:e?e.date:calSel},{k:'time',label:'时间',type:'time',val:e?e.time:'09:00'},{k:'note',label:'备注',val:e&&e.note,ph:'地点或备注'}],
 onok:v=>{if(!v.title){toast('写个标题');return false}if(!/^\d{4}-\d{2}-\d{2}$/.test(v.date)){toast('选一个日期');return false}if(isNew)S.L.events.push({id:uid(),title:v.title,date:v.date,time:v.time,note:v.note,done:false});else Object.assign(e,v);calSel=v.date;const d=new Date(v.date+'T00:00');calY=d.getFullYear();calM=d.getMonth();save();refreshLife()}})}
async function genCal(){const mm=`${calY}-${pad(calM+1)}`;const j=await gen('cal',`今天是 ${ymd()}。正在看 ${calY} 年 ${calM+1} 月的日历，选中的日期是 ${calSel}。请为这个月生成 3-5 个日程：角色们和 ${S.me.name} 之间的约定，或者角色提醒 ${S.me.name} 的事，贴合人设和关系。返回 JSON 数组：{"date":"YYYY-MM-DD，必须在 ${mm} 之内","time":"HH:MM","title":"日程标题，12 字内","note":"地点或备注，可空","who":"相关的角色名"}`,{max:800});
 const a=arr(j,'events');if(!a)return;let n=0;const last=new Date(calY,calM+1,0).getDate();
 a.slice(0,6).forEach(x=>{let d=str(x.date,10);if(!d.startsWith(mm))d=mm+'-'+pad(Math.min(last,Math.max(1,+String(x.date||'').slice(-2)||15)));if(!/^\d{4}-\d{2}-\d{2}$/.test(d))return;const c=roleBy(x.who);const t=/^\d{1,2}:\d{2}$/.test(String(x.time||''))?String(x.time).padStart(5,'0'):'';
  S.L.events.push({id:uid(),date:d,time:t,title:str(x.title,30)||'日程',note:str(x.note,40),cid:c?c.id:null,done:false});n++});save();refreshLife();toast('添加了 '+n+' 个日程',1400)}

/* ---- 地图 ---- */
let mapSel=null,mapNav=null;
function openMap(){mapNav=null;if(!mapSel&&S.L.places[0])mapSel=S.L.places[0].id;lifeOpen(rMap)}
const ME_PT=[110,560];
function rMap(E){const P=S.L.places;const sel=P.find(p=>p.id===mapSel);const [mx,my]=ME_PT;
 const path=sel?`M${mx} ${my} Q ${(mx+sel.x)/2-40} ${(my+sel.y)/2+30} ${sel.x} ${sel.y}`:'';
 E.innerHTML=`<svg class="mapsvg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice"><rect width="390" height="844" fill="#f5f5f5"/><path d="M0 650 C120 600 220 680 390 630 L390 844 L0 844Z" fill="#ececec"/>
 <g stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round"><path d="M-10 200 L400 260"/><path d="M120 -10 L170 660"/><path d="M-10 420 C120 400 260 460 400 400"/><path d="M290 -10 L260 600"/></g>
 <g stroke="#fff" stroke-width="6" fill="none"><path d="M-10 330 L400 350"/><path d="M50 -10 L80 640"/><path d="M220 100 L360 540"/><path d="M-10 520 L400 500"/></g>
 <g fill="#ececec"><rect x="185" y="280" width="60" height="44" rx="4"/><rect x="90" y="440" width="54" height="50" rx="4"/><rect x="300" y="280" width="70" height="50" rx="4"/><rect x="190" y="530" width="50" height="40" rx="4"/></g>
 ${P.filter(p=>p!==sel).map(p=>`<g data-pin="${p.id}" style="cursor:pointer"><circle cx="${p.x}" cy="${p.y}" r="9" fill="#fff" stroke="#111" stroke-width="1.2"/><circle cx="${p.x}" cy="${p.y}" r="3" fill="#111"/></g>`).join('')}
 ${sel?`<path d="${path}" stroke="#111" stroke-width="3" fill="none" stroke-dasharray="1 7" stroke-linecap="round"/>
 <g><rect x="${sel.x-(sel.name.length*13+24)/2}" y="${sel.y-52}" width="${sel.name.length*13+24}" height="28" rx="12" fill="#111"/><text x="${sel.x}" y="${sel.y-33}" fill="#fff" font-size="13" text-anchor="middle" font-family="-apple-system,PingFang SC,sans-serif">${esc(sel.name)}</text><rect x="${sel.x-1}" y="${sel.y-24}" width="2" height="18" fill="#111"/><circle cx="${sel.x}" cy="${sel.y}" r="5" fill="#111"/></g>`:''}
 <g data-me><circle cx="${mx}" cy="${my}" r="15" fill="#fff" style="filter:drop-shadow(0 2px 4px rgba(0,0,0,.2))"/><circle cx="${mx}" cy="${my}" r="6.5" fill="#111"/></g></svg>
 ${SB()}<div class="mtop"><div class="ib mbk" data-closeapp>${I('back')}</div><div class="bpill mp">${I('search','width:18px;height:18px;stroke:#999')}<input data-q placeholder="搜索地点" enterkeyhint="search"></div></div>
 <div class="mcard"><div class="gr"></div>${P.length>1?`<div class="mchips" data-sc>${P.map(p=>`<span class="chip ${p===sel?'on':''}" data-p="${p.id}">${esc(p.name)}</span>`).join('')}</div>`:''}
 ${sel?(mapNav&&mapNav.id===sel.id?`<div class="ns" style="font-size:22px">${mapNav.done?'已到达 · ':'正在前往 · '}${esc(sel.name)}</div><div class="mnv"><i style="width:${mapNav.f*100}%"></i></div><div class="g" style="font-size:12.5px;margin-top:8px">${mapNav.done?'到了。':'剩余约 '+Math.max(1,Math.ceil(sel.walk*(1-mapNav.f)))+' 分钟 · 步行'}</div><div class="mbt"><div class="btn o" style="flex:1" data-stop>${mapNav.done?'好':'结束导航'}</div><div class="btn o" style="width:104px" data-sh>分享给他</div></div>`:
 `<div class="mhd2"><div style="min-width:0"><div class="ns" style="font-size:22px">${esc(sel.name)}</div><div class="g" style="font-size:12.5px;margin-top:4px">步行 ${sel.walk} 分钟 · ${esc(sel.dist)} · ${esc(sel.hours)}</div></div><div class="mmin">${sel.walk}<span> min</span></div></div>
 ${sel.why||sel.desc?`<div class="mwh">${sel.cid?`<b>${esc(whoName(sel.cid))}：</b>`:''}${esc(sel.why||sel.desc)}</div>`:''}<div class="mbt"><div class="btn d" style="flex:1" data-go>出发</div><div class="btn o" style="width:104px" data-sh>分享给他</div></div>`):
 `<div class="ns" style="font-size:20px">地图上还没有标记的地方</div><div class="g" style="font-size:12.5px;margin-top:6px;line-height:1.6">搜索一个地点，或者看看他常去哪里。</div><div class="mbt"><div class="btn d" style="flex:1" data-gen>${busy.map?'生成中…':'看看他去过的地方'}</div></div>`}</div>`;
 on(E,'[data-closeapp]',()=>{mapNav=null;closeApp()});on(E,'[data-gen]',()=>genPlaces(''));
 const q=$('[data-q]',E);q.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){const v=q.value.trim();if(!v)return;q.blur();const ex=S.L.places.find(p=>p.name.includes(v));if(ex){mapSel=ex.id;refreshLife()}else genPlaces(v)}};
 $$('[data-p]',E).forEach(c=>{c.onclick=()=>{mapSel=c.dataset.p;mapNav=null;refreshLife()};longPress(c,()=>actions([{t:'删除这个地点',ic:'trash',dz:true,fn:()=>{S.L.places=S.L.places.filter(p=>p.id!==c.dataset.p);if(mapSel===c.dataset.p)mapSel=S.L.places[0]&&S.L.places[0].id;save();refreshLife()}}]))});
 $$('[data-pin]',E).forEach(g=>g.onclick=()=>{mapSel=g.getAttribute('data-pin');mapNav=null;refreshLife()});
 on(E,'[data-sh]',()=>pickRole('分享给',c=>{addMsg(c.id,{from:'me',type:'loc',text:sel.name});if(apiReady())requestReply(c.id);toast('已分享给 '+c.name)}));
 on(E,'[data-go]',()=>{mapNav={id:sel.id,f:0,done:false};const t0=Date.now(),dur=9000;const tm=setInterval(()=>{if(!mapNav||mapNav.id!==sel.id||!E.isConnected){clearInterval(tm);return}mapNav.f=Math.min(1,(Date.now()-t0)/dur);
   const t=mapNav.f,x0=ME_PT[0],y0=ME_PT[1],cx=(x0+sel.x)/2-40,cy=(y0+sel.y)/2+30;const px=(1-t)*(1-t)*x0+2*(1-t)*t*cx+t*t*sel.x,py=(1-t)*(1-t)*y0+2*(1-t)*t*cy+t*t*sel.y;
   const me=$('[data-me]',E);if(me)me.setAttribute('transform',`translate(${px-x0} ${py-y0})`);const bar=$('.mnv i',E);if(bar)bar.style.width=t*100+'%';
   if(t>=1){clearInterval(tm);mapNav.done=true;toast('已到达 '+sel.name);refreshLife()}},120);refreshLife()});
 on(E,'[data-stop]',()=>{mapNav=null;refreshLife()});
 if(mapNav&&mapNav.id===(sel&&sel.id)&&!mapNav.done){const t=mapNav.f,x0=ME_PT[0],y0=ME_PT[1],cx=(x0+sel.x)/2-40,cy=(y0+sel.y)/2+30;const px=(1-t)*(1-t)*x0+2*(1-t)*t*cx+t*t*sel.x,py=(1-t)*(1-t)*y0+2*(1-t)*t*cy+t*t*sel.y;$('[data-me]',E).setAttribute('transform',`translate(${px-x0} ${py-y0})`)}}
async function genPlaces(q){const j=await gen('map',`${q?`${S.me.name} 在地图里搜索「${q}」。生成 1-3 个符合搜索的地点，最好和角色们有关`:`生成 3 个角色们常去、或者想带 ${S.me.name} 去的地方`}。返回 JSON 数组：{"name":"地点名，8 字内","desc":"类型 · 一句介绍","walk":步行分钟数,"dist":"850 m 这样的距离","hours":"营业至 20:00 或 全天开放","who":"相关的角色名","why":"角色的一句话"}`,{max:800});
 const a=arr(j,'places');if(!a||!a.length)return;const spots=[[260,300],[320,200],[200,250],[300,420],[230,380],[160,300],[330,320]];
 const items=a.slice(0,4).map((x,i)=>{const c=roleBy(x.who);const sp=spots[(S.L.places.length+i)%spots.length];return{id:uid(),name:str(x.name,10)||'某个地方',desc:str(x.desc,40),walk:Math.max(2,Math.min(90,Math.round(+x.walk||12))),dist:str(x.dist,12)||'1 km',hours:str(x.hours,16)||'全天开放',cid:c?c.id:null,why:str(x.why,80),x:sp[0]+(hash(x.name)%30)-15,y:sp[1]+(hash(x.desc)%30)-15,ts:Date.now()}});
 S.L.places=items.concat(S.L.places).slice(0,20);mapSel=items[0].id;mapNav=null;save();refreshLife()}

/* ---- wiring ---- */
Object.assign(APPS.moments,{go:openMoments});Object.assign(APPS.xhs,{go:openXhs});Object.assign(APPS.video,{go:openVideo});Object.assign(APPS.album,{go:openAlbum});Object.assign(APPS.music,{go:openMusic});
Object.assign(APPS.shop,{go:openShop});Object.assign(APPS.food,{go:openFood});Object.assign(APPS.cal,{go:openCal});Object.assign(APPS.map,{go:openMap});Object.assign(APPS.memo,{go:openMemo});Object.assign(APPS.wallet,{go:openWallet});
DOCK[1][2]=openBrowser;DOCK[2][2]=openCamera;

/* ============ update ============ */
async function checkUpdate(manual){try{const r=await fetch('version.txt?t='+Date.now(),{cache:'no-store'});if(!r.ok)return VER;const v=(await r.text()).trim();
 if(v&&/^\d{8}[a-z]*$/.test(v)&&v!==VER){if(sessionStorage.getItem('zolie.tried')===v&&!manual)return v;sessionStorage.setItem('zolie.tried',v);saveNow();toast('zolie. 已更新',1400);setTimeout(()=>location.replace(location.pathname+'?v='+v),1200)}return v}catch(e){if(manual)toast('无法检查更新');return VER}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){checkUpdate();tick();if(S.set.pass&&hiddenAt&&Date.now()-hiddenAt>5*60e3)lockNow()}else{hiddenAt=Date.now();saveNow()}});
let hiddenAt=0;setInterval(checkUpdate,5*60e3);setInterval(tick,1000*15);
/* ============ boot ============ */
(async function boot(){load();applyFont();await IDB.open();IMG=await IDB.all();renderLock();renderHome();tick();
 const _q=location.search.includes('v=');if(_q)history.replaceState(null,'',location.pathname);
 const sp=$('#splash');const quick=_q;const endSp=()=>{sp.style.opacity=0;setTimeout(()=>sp.remove(),520)};if(!window.zSplash)setTimeout(endSp,300);else window.zSplash().then(endSp);
 checkUpdate();weather();genQuote(false);
 window.__z={S,openApp,openChat,unlock,openNC,renderHome,refreshAll}})();
