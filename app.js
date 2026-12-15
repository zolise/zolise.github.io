'use strict';
const VER='20261215a';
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
- 微信（原「通信」，ZOLIE WECHAT）：底部 微信/通讯录/发现/我。会话列表可置顶、免打扰、标为未读、左滑删除、隐藏、分组、多选删除；顶部快捷入口 新朋友/群聊/标签/朋友圈/收藏/文件传输/扫一扫/设置；铃铛是通知中心；放大镜是全局搜索（联系人、群、聊天记录、语音文字、引用、收藏、文件、按日期）。
- 聊天：角色绝不会自动回复。发消息后点输入框上方「让 TA 回复」，TA 才会回复（可能是几条消息、语音、表情包、转账）；回复下方的 ‹ 1/2 › 可以切换版本，「重 Roll」原地重新生成，也可以编辑或删除这一版。群聊里点成员名字让某个人回复，或「多选」让几个人依次回复。表情按钮里有系统表情、Emoji、颜文字、表情包（表情商店可下载）；+ 里有相册、拍摄、位置、文件、语音输入（模拟：文字+时长）、转账/收款（模拟钱包）、名片、收藏、小程序、通话。长按消息可 复制/引用/转发/收藏/置顶/编辑/撤回/重 Roll/存入记忆/多选/删除。右上 … 是聊天信息（背景、记忆与上下文、导出、按日期删除、清空、拉黑）。拉黑后双方都不能发消息。
- 联系人：所有角色，可搜索、星标；点进去看资料，可发消息、模拟语音/视频通话，点每一行可修改。
- 新建角色：名字、头像字（默认取名字的第一个字）、一句话签名、人设、备注、生日、关系。人设越具体，角色越像真人。
- 档案：每个角色一份纸质档案夹，点后面的档案夹把它抽到前面，点前面的纸可编辑 姓名/生日/关系/记忆/人设。“记忆”会一起发给 AI，帮助角色记得你们的事。
- 我：修改自己的名字；API 设置（填 Base URL、API Key、模型名，可拉取模型列表、测试连接，兼容 OpenAI 格式的接口）；壁纸与主题（锁屏图片、主屏照片）；字体（标题宋体或黑体、聊天字号）；消息通知开关；夜间勿扰（22:00–07:00 不弹横幅）；锁屏密码；收藏；备份与导出（导出/导入 JSON 备份）；清除数据。
- 生活类 app 的内容都由用户自己的 API 围绕角色生成，开始是空的，点“生成”类按钮（或右上角刷新）就会出现；长按一条内容可删除。
- 世界书（主屏第二页）：把城市、店铺、人物、旧事写成条目，每条有关键词、优先级、插入位置（人设之前/之后），也可设为常驻。书可以全局生效或只绑定某些角色；书设置里有扫描深度、大小写、全词匹配、Token 预算、超出预算时的处理、递归扫描。点「让 TA 回复」或重 Roll 时，常驻条目和最近几条消息里提到关键词的条目会按优先级加进提示词。聊天信息里可以按聊天开关、添加书、看触发预览。支持导入导出 JSON（含 SillyTavern 世界书格式）、分类文件夹。
- 朋友圈：朋友/最新/特别关心/我的；自己发（多图、视频、位置、@、#话题、可见范围、草稿、定时）；点赞、评论、回复、置顶评论、收藏、转发、编辑、删除。角色不会自动互动：点动态右下 … →「让 CHAR 点赞 / 评论」，或右上 ✦「让 CHAR 发朋友圈」，生成的内容都可以重 Roll。
- 发现：朋友圈、视频号、扫一扫（模拟）、看一看、搜一搜、附近的人/附近动态（模拟）、游戏中心、小程序（计算器、记账本、番茄钟、抛硬币、倒数日、便签、单位换算、天气）、公众号、服务。
- 我：个人信息（头像字、名字、微信号、签名、地区、朋友圈封面、二维码）、钱包（模拟钱包：充值、提现、收付款码、转账、账单筛选）、收藏、表情、卡包、文件、通知中心、设置（账号与安全（模拟）、API、消息通知、聊天与 CHAR 回复设置、隐私、通用、备份与恢复）。
- 通讯录：新的朋友（好友申请）、群聊、标签、星标与特别关心、黑名单、隐藏的联系人、档案；资料页可设备注和标签、朋友权限、记忆（按类别和重要程度，可调上下文长度、清空上下文）、聊天背景、免打扰、拉黑、删除（订单等记录保留）、投诉（模拟）。
- ZOLIE NOTES（主屏「笔记」）：推荐/关注/发现/热门/附近/最新 双列瀑布流，15 个分类；笔记详情多图轮播、双击点赞、评论楼中楼、收藏到收藏夹、相关推荐；发布 图文（多图排序、裁剪、滤镜、图片文字）/视频/纯文字笔记，可设话题、地点、@好友、关联商品、合集、评论权限、可见范围、定时、草稿；话题广场、收藏夹、合集、关注/粉丝/特别关注/备注/拉黑、个人主页、附近与地点。
- ZOLIE FLEA（主屏第二页「闲置」）：二手闲置平台。首页双列瀑布流、14 个分类、10 个推荐频道、搜索筛选排序；商品详情、卖家主页、发布与管理（含批量）、和卖家聊天（快捷语、图片视频语音、商品卡订单卡）、议价（锁定价）、购物车、担保支付（钱包模拟）、订单、发货物流、面交、评价、卖家工作台；求购广场、以物换物、免费领取、闲置合集、Zolie Price 价格查询、降价提醒、验证说明、售后与纠纷（平台介入模拟）、平台管理（模拟，我的→设置）、购买清单。其他买家卖家都是虚构的。
- ZOLIE VIDEO（主屏「视频」）：沉浸式上下滑，15 个分类，单击暂停、双击点赞、长按菜单（倍速/不感兴趣/稍后观看/收藏夹/举报）、左右滑调进度；评论楼中楼、置顶、图片评论；拍摄（多段、前后摄、倒计时、15秒/60秒/3分钟）、上传视频、图片做视频；剪辑（分割/排序/变速/旋转/比例/封面）、滤镜调节、文字贴纸字幕、配乐；发布可设可见范围、允许评论下载转发合拍、定时、草稿；合拍、私信、创作者中心（含模拟数据）。两个 app 共用账号、关注、私信、消息中心和举报屏蔽名单；视频和笔记可以互相转换。内容发布先经过本地审核。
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
/* legacy auto-reply removed in 20261214m: CHAR replies only via「让 CHAR 回复」(wxReply) */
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
 moments:{n:'朋友圈',ic:'moments'},xhs:{n:'笔记',ic:'note'},video:{n:'视频',ic:'video'},album:{n:'相册',ic:'album'},music:{n:'音乐',ic:'music'},
 shop:{n:'商店',ic:'shop'},food:{n:'外卖',ic:'food'},cal:{n:'日历',ic:'cal'},map:{n:'地图',ic:'map'},memo:{n:'备忘录',ic:'memo'},wallet:{n:'钱包',ic:'wallet'},settings:{n:'设置',ic:'sun',go:()=>openApp(3)},flea:{n:'闲置',ic:'tag',go:()=>openFlea()}};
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
  const no=S.notifs.find(x=>x.id===id);N.classList.remove('on');if(no&&C(no.cid))openChat(no.cid);else if(no&&no.cid==='zl_video')openVideo();else if(no&&no.cid==='zl_notes')openXhs();else if(no&&no.cid==='zl_food')openFood();else if(no&&no.cid==='zl_flea')openFlea();else if(no&&no.cid==='zl_shop')openShop()});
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
  function send(){const t=ta.value.trim();if(!t){toast('写点什么吧',1200);return}
   addMsg(cid,{from:'me',type:'text',text:t,quote:st.quote});ta.value='';ta.style.height='40px';st.quote=null;qb()}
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
function attachSheet(cid,st){const items=[['img','图片',async()=>{const f=await pickFile('image/*');if(!f)return;const d=await fileToImg(f);const k=await putImg(d);addMsg(cid,{from:'me',type:'img',img:k})}],
 ['map','位置',()=>form({cap:'location',title:'发送位置',fields:[{k:'loc',label:'地点',ph:'比如：海边的那家咖啡店'}],okT:'发送',onok:v=>{if(!v.loc){toast('写一个地点');return false}addMsg(cid,{from:'me',type:'loc',text:v.loc})}})],
 ['clip','文件',async()=>{const f=await pickFile('*/*');if(!f)return;const sz=f.size<1048576?(f.size/1024).toFixed(1)+' KB':(f.size/1048576).toFixed(1)+' MB';addMsg(cid,{from:'me',type:'file',name:f.name,size:sz})}],
 ['camera','拍照',async()=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.setAttribute('capture','environment');i.onchange=async()=>{const f=i.files[0];if(!f)return;const k=await putImg(await fileToImg(f));addMsg(cid,{from:'me',type:'img',img:k})};i.click()}]];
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
function ensureL(){const d=defL();S.L=Object.assign(d,S.L||{});for(const k of ['music','shop','food','web','wallet'])S.L[k]=Object.assign(defL()[k],S.L[k]||{});seedL();zEnsure();soEnsure();flEnsure()}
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
const roles=()=>S.contacts.filter(c=>c.kind==='role'&&!c.deleted);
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
 if(needRoles&&!roles().length){toast('先在 微信 里新建一个角色');return null}
 if(busy[task]){toast('正在生成，请稍等…',1200);return null}
 busy[task]=true;refreshLife();if(!quiet)toast('正在生成…',1600);
 const sys=`【任务:${task}】你在为一个叫 zolie. 的角色扮演“私人手机”应用生成内容。手机主人叫「${S.me.name}」。${roles().length?`以下是 ${S.me.name} 创建的角色，内容要贴合他们的人设、口吻和生活：\n${roleBrief()}`:''}\n现在时间 ${new Date().toLocaleString('zh-CN',{hour12:false})}。\n可用的配图名（只能从中选一个英文名，都是风景或物品照片，没有人物）：${PICK.map(k=>k+'='+PICS[k]).join('；')}。\n只输出严格的 JSON，不要代码块标记，不要任何解释。中文自然、具体、生活化，不要套话。`+wbGenText(ask);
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
function pickRole(title,fn){const rs=roles();if(!rs.length){toast('先在 微信 里新建一个角色');return}if(rs.length===1){fn(rs[0]);return}actions(rs.map(c=>({t:c.name,ic:'user',fn:()=>fn(c)})),title)}
function sendCard(cid,card,reply=true){addMsg(cid,Object.assign({from:'me',type:'card'},card));}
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

/* ============ ZOLIE VIDEO / ZOLIE NOTES · shared core ============ */
Object.assign(ICONS,{
bmk:'<path d="M7 4h10v16l-5-3.5L7 20z"/>',disc:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/>',
flip:'<path d="M4 9h13l-3-3M20 15H7l3 3"/>',timer:'<circle cx="12" cy="13" r="7"/><path d="M12 13V9.5M10 3h4"/>',
cut:'<circle cx="7" cy="17" r="2.5"/><circle cx="17" cy="17" r="2.5"/><path d="M8.8 15.2L18 4M15.2 15.2L6 4"/>',
fx:'<circle cx="9" cy="10" r="5"/><circle cx="15" cy="10" r="5"/><circle cx="12" cy="15" r="5"/>',
txt:'<path d="M5 6h14M12 6v13M9 19h6"/>',smile:'<circle cx="12" cy="12" r="8"/><path d="M9 14.5c1.6 1.6 4.4 1.6 6 0M9.5 10v.5M14.5 10v.5"/>',
sub:'<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M7 14h4M13 14h4M7 11h10"/>',vol:'<path d="M5 9h3l5-4v14l-5-4H5z"/><path d="M16 9a4 4 0 0 1 0 6"/>',
volx:'<path d="M5 9h3l5-4v14l-5-4H5z"/><path d="M16 10l4 4M20 10l-4 4"/>',rot:'<path d="M5 12a7 7 0 1 0 2-5M5 4v4h4"/>',
land:'<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M17 12h.5"/>',eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
at:'<circle cx="12" cy="12" r="3.5"/><path d="M15.5 12v1.5a2.5 2.5 0 0 0 5 0V12a8.5 8.5 0 1 0-3.5 6.9"/>',hash:'<path d="M9 4L7 20M17 4l-2 16M4 9h16M3.5 15h16"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',
uadd:'<circle cx="10" cy="9" r="3.5"/><path d="M3.5 20c1-3.5 3.6-5 6.5-5s5.5 1.5 6.5 5M18 8v6M15 11h6"/>',flag:'<path d="M6 21V4M6 4h11l-2 4 2 4H6"/>',
ban:'<circle cx="12" cy="12" r="8"/><path d="M6.5 6.5l11 11"/>',fold:'<path d="M3.5 6.5h6l2 2h9v10h-17z"/>',layers:'<path d="M12 4l8 4-8 4-8-4z"/><path d="M4 12l8 4 8-4M4 16l8 4 8-4"/>',
shield:'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>',hd:'<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M8 9.5v5M8 12h3M11 9.5v5M14 9.5v5h1.5a2.5 2.5 0 0 0 0-5z"/>',
rec:'<circle cx="12" cy="12" r="7"/>',link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
duet:'<rect x="3.5" y="5" width="7" height="14" rx="1.5"/><rect x="13.5" y="5" width="7" height="14" rx="1.5"/>',sort:'<path d="M8 4v16M4 8l4-4 4 4M16 20V4M12 16l4 4 4-4"/>',
up:'<path d="M6 15l6-6 6 6"/>',dn:'<path d="M6 9l6 6 6-6"/>',later:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2M16.5 3.5l3 3"/>',hist:'<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/><path d="M12 8v4l3 2"/>',
place:'<path d="M12 20s-6-5.6-6-10a6 6 0 0 1 12 0c0 4.4-6 10-6 10z"/><circle cx="12" cy="10" r="2"/>'});
Object.assign(PICS,{latte:'拿铁和可颂',mountain:'雾中的湖和雪山',train:'火车窗外的田野',controller:'白色游戏手柄',cat:'毯子上睡觉的猫',cinema:'空荡荡的影厅',rack:'挂着基础款衣服的衣架',nightst:'雨后夜晚的巷子',vinyl:'黑胶唱机',planner:'手账本和钢笔',snow:'下雪的街道',sunset:'海边日落',plant:'白墙边的龟背竹',bedroom:'白色卧室',desk:'窗边的书桌和电脑',ramen:'一碗拉面',bookstore:'安静的书店'});
['latte','mountain','train','controller','cat','cinema','rack','nightst','vinyl','planner','snow','sunset','plant','bedroom','desk','ramen','bookstore'].forEach(k=>{if(!PICK.includes(k))PICK.push(k)});
const PRAT={latte:.75,cat:.75,rack:.75,nightst:.75,vinyl:.75,planner:.75,snow:.75,plant:.75,desk:.75,ramen:.75,bookstore:.75,mountain:1.333,train:1.333,controller:1.333,cinema:1.333,sunset:1.333,bedroom:1.333,paper:.747,street:.806,window:.903};
function ratioOf(k){k=String(k||'');if(k.startsWith('b:'))return PRAT[k.slice(2)]||1;return (S.L.so&&S.L.so.rat[k])||1}
const VCATS=['生活','美食','穿搭','美妆','游戏','音乐','影视','搞笑','宠物','旅行','知识'];
const VTABS=['推荐','关注','热门','附近',...VCATS];
const NCATS=['日常生活','穿搭分享','美妆护肤','美食探店','旅行记录','家居布置','摄影','学习','数码','宠物','情感','影视','游戏','手账','好物分享'];
const V2N={'生活':'日常生活','美食':'美食探店','穿搭':'穿搭分享','美妆':'美妆护肤','游戏':'游戏','音乐':'好物分享','影视':'影视','搞笑':'日常生活','宠物':'宠物','旅行':'旅行记录','知识':'学习'};
const N2V={'日常生活':'生活','穿搭分享':'穿搭','美妆护肤':'美妆','美食探店':'美食','旅行记录':'旅行','家居布置':'生活','摄影':'生活','学习':'知识','数码':'知识','宠物':'宠物','情感':'生活','影视':'影视','游戏':'游戏','手账':'生活','好物分享':'生活'};
const PICCAT={sea:'旅行',window:'生活',cafe:'美食',paper:'生活',book:'知识',food:'美食',mug:'生活',shirt:'穿搭',street:'生活',towel:'生活',candle:'生活',scarf:'穿搭',notebook:'知识',slippers:'生活',tote:'穿搭',sweater:'穿搭',dumpling:'美食',salad:'美食',cake:'美食',rice:'美食',bakery:'美食',burger:'美食',hotpot:'美食',skewers:'美食',sushi:'美食',bibimbap:'美食',pasta:'美食',milktea:'美食',fruit:'美食',veggies:'美食',serum:'美妆',lipstick:'美妆',perfume:'美妆',earbuds:'知识',camera:'生活',sneakers:'穿搭',lamp:'生活',bedding:'生活',necklace:'穿搭',snackbox:'美食',pens:'知识',latte:'美食',mountain:'旅行',train:'旅行',controller:'游戏',cat:'宠物',cinema:'影视',rack:'穿搭',nightst:'生活',vinyl:'音乐',planner:'生活',snow:'生活',sunset:'旅行',plant:'生活',bedroom:'生活',desk:'知识',ramen:'美食',bookstore:'知识'};
const TAGCAT={'日常':'日常生活','咖啡':'美食探店','美食':'美食探店','穿搭':'穿搭分享','好物':'好物分享','读书':'学习','家居':'家居布置','旅行':'旅行记录','摄影':'摄影'};
function catOfPic(p,app){const c=PICCAT[String(p||'').replace(/^b:/,'')]||'生活';return app==='n'?V2N[c]:c}
const MUS=[{id:'m0',name:'原声',by:'作者原声',mood:0},{id:'m1',name:'海浪声',by:'自然录音',mood:9},{id:'m2',name:'Slow Afternoon',by:'Lumi',mood:1},{id:'m3',name:'白日梦',by:'晴天乐队',mood:2},{id:'m4',name:'雨天书店',by:'小提琴与钢琴',mood:3},{id:'m5',name:'晚风',by:'Ora',mood:4},{id:'m6',name:'早安吐司',by:'Mellow',mood:5},{id:'m7',name:'慢慢走',by:'木吉他',mood:6},{id:'m8',name:'城市夜行',by:'Lo-fi Room',mood:7},{id:'m9',name:'冬日暖阳',by:'Piano Notes',mood:8}];
function musBy(name){return MUS.find(m=>m.name===name||name&&String(name).startsWith(m.name))||(S.L.so.mat.music||[]).find(m=>m.name===name)||null}
const NICKS=['阿遥','小满','十一','木木','周周','一一','南风','七七','橘子','路过','小鱼','阿冬','温吞','山茶','白桃','初九','见青','晚晚','松子','栗子','半夏','青柠','鹿鸣','九月','念念','小林','言午','北北'];
const IPS=['上海','北京','浙江','广东','四川','江苏','福建','云南','湖南','山东','重庆','辽宁'];
const SEEDSTR={'白日':['把房间收拾干净的人。家居 / 独居 / 慢生活','上海',12800],'咖啡地图':['一年喝掉 300 杯咖啡，只推荐真心喜欢的店。','浙江',8600],'林一':['一个人也要好好吃饭。','四川',5300],'衣橱小记':['基础款爱好者，衣服不多但都常穿。','北京',21000],'夜读':['睡前读二十页书。','江苏',3200],'读书的猫':['书店、书单和猫。','上海',9900],
 '海边散步的人':['住在海边，每天傍晚去走一走。','福建',15600],'一人食日记':['一人食，一周七天不重样。','广东',7700],'白日面包房':['早上八点出炉。','上海',4100],'巷子里':['拍城市里的小巷子。','重庆',6900],'房间改造':['租房也要住得好。','浙江',11200],'周末读书':['周末不出门。','北京',2600],
 '山野笔记':['周末逃离城市，去山里和湖边。','云南',33000],'胶片日和':['35mm 胶片，只拍安静的东西。','辽宁',18000],'慢慢吃':['探店不收钱，难吃就直说。','广东',26000],'小满手账':['手账 / 文具 / 日常记录。','江苏',9400],'猫与沙发':['一只叫年糕的猫。','四川',52000],'一格存档':['学习桌、数码和效率。','北京',14000],
 '放映室':['一个人看电影的人。','上海',7300],'黑白键':['黑胶、耳机和老歌。','湖南',5100],'存档点':['慢节奏游戏玩家。','广东',4800],'冷知识研究所':['每天一个冷知识。','北京',61000],'笑一下':['今天也要开心一点。','山东',88000],'素颜日记':['敏感肌，护肤越简单越好。','浙江',19000]};
const PLACES0=[['pl1','安静咖啡','咖啡店','0.6km','旧城区',['cafe','latte'],'靠窗的大理石桌，下午三点的光最好。'],['pl2','白日面包房','美食','0.9km','旧城区',['bakery'],'早上八点出炉，可颂常常卖完。'],['pl3','海边步道','景点','2.4km','海边',['sea','sunset'],'傍晚的风很舒服，适合散步。'],['pl4','老城巷子','景点','1.2km','旧城区',['street','nightst'],'白墙、单车、石板路，雨后最好看。'],['pl5','半山书店','景点','3.1km','半山',['bookstore','book'],'木头书架和一张小凳子，可以坐一下午。'],['pl6','拉面小馆','美食','1.8km','河边',['ramen'],'只有八个座位，工作日下午不用排队。'],['pl7','旧电影院','景点','2.0km','河边',['cinema'],'还在放午夜场的老电影院。'],['pl8','湖边营地','景点','38km','郊外',['mountain'],'清晨有雾，适合看日出。'],['pl9','转角咖啡','咖啡店','0.3km','住处附近',['mug','cafe'],'楼下转角，外带很快。'],['pl10','雪后的街','景点','1.5km','北边',['snow'],'下雪之后整条街都安静了。']];
const VTOPICS=[['今日穿搭','分享你今天穿了什么，基础款也很好看。'],['我的房间','你的房间长什么样？晒晒你的小角落。'],['周末去哪玩','周末去了哪里？推荐给大家。'],['今日吃什么','今天吃了什么？一人食、探店、自己做都可以。'],['平价好物','不贵但真的好用的东西。'],['日常碎片','生活里那些小小的瞬间。'],['独居生活','一个人住的日子。'],['摄影分享','用照片记录看到的世界。']];
const ZV={tab:'home',cat:'推荐',cur:null,t:0,play:true,speed:1,mute:true,clear:false,subs:true,q:'自动',land:false};
const ZN={tab:'home',ht:'rec',cat:'全部',pc:'全部'};
/* ---- media store (video / audio blobs) ---- */
const VDB={db:null,open(){if(this.db)return Promise.resolve();return new Promise(res=>{try{const r=indexedDB.open('zolie_media',1);r.onupgradeneeded=()=>r.result.createObjectStore('m');r.onsuccess=()=>{this.db=r.result;res()};r.onerror=()=>res()}catch(e){res()}})},
 async put(k,v){await this.open();return new Promise(r=>{if(!this.db)return r(false);try{const t=this.db.transaction('m','readwrite');t.objectStore('m').put(v,k);t.oncomplete=()=>r(true);t.onerror=t.onabort=()=>r(false)}catch(e){r(false)}})},
 async get(k){await this.open();return new Promise(r=>{if(!this.db)return r(null);try{const q=this.db.transaction('m','readonly').objectStore('m').get(k);q.onsuccess=()=>r(q.result||null);q.onerror=()=>r(null)}catch(e){r(null)}})},
 async del(k){await this.open();return new Promise(r=>{if(!this.db)return r();try{const t=this.db.transaction('m','readwrite');t.objectStore('m').delete(k);t.oncomplete=t.onerror=()=>r()}catch(e){r()}})}};
const MURL={};async function murl(k){if(!k)return '';if(MURL[k])return MURL[k];const b=await VDB.get(k);if(!b)return '';return MURL[k]=URL.createObjectURL(b)}
async function vImg(f,max=1400){const d=await fileToImg(f,max);const k=await putImg(d);await new Promise(r=>{const i=new Image();i.onload=()=>{S.L.so.rat[k]=Math.round(i.width/i.height*1000)/1000;r()};i.onerror=r;i.src=d});return k}
/* ---- people keys: 'me' | role id | 's:昵称' ---- */
function ik(it){return it.cid==='me'?'me':it.cid?it.cid:'s:'+(it.author||'路人')}
function kName(k){if(k==='me')return S.me.name;if(String(k).startsWith('s:'))return k.slice(2);const c=C(k);return c?c.name:'已注销'}
function kShown(k){const f=S.L.so.fol[k];return f&&f.remark?f.remark:kName(k)}
function kMono(k){if(k==='me')return whoMono('me');if(String(k).startsWith('s:'))return {name:k.slice(2)};return C(k)||{name:'?'}}
function kRole(k){return k&&k!=='me'&&!String(k).startsWith('s:')?C(k)||null:null}
function kOf(name){name=String(name||'').trim();if(!name)return 's:路人';if(name===S.me.name)return 'me';const r=roles().find(c=>c.name===name);return r?r.id:'s:'+name}
function sInfo(name){const so=S.L.so;let x=so.str[name];if(!x){const h=hash(name);const d=SEEDSTR[name]||[['记录一点日常。','分享喜欢的东西。','慢慢来，比较快。','生活碎片收集者。'][h%4],IPS[h%IPS.length],80+h%6000];x=so.str[name]={bio:d[0],ip:d[1],fans:d[2],fol:12+h%300,cover:'b:'+PICK[h%PICK.length]}}return x}
function kInfo(k){const so=S.L.so;if(k==='me')return{bio:so.meP.bio||'',ip:so.priv.ip?(so.priv.region||'未设置'):'',fans:so.fans.length,fol:Object.keys(so.fol).length,cover:so.meP.cover||''};
 if(String(k).startsWith('s:')){const x=sInfo(k.slice(2));return{bio:x.bio,ip:x.ip,fans:x.fans+(so.fol[k]?1:0),fol:x.fol,cover:x.cover}}const c=C(k)||{};const h=hash(k);return{bio:c.line||c.note||'',ip:'',fans:60+h%900+(so.fol[k]?1:0),fol:20+h%120,cover:'b:'+PICK[h%PICK.length]}}
function isFol(k){return !!S.L.so.fol[k]}
function isFan(k){return S.L.so.fans.some(f=>f.k===k)}
function isBlk(k){return S.L.so.blk.includes(k)}
function toggleFol(k,quiet){const so=S.L.so;if(k==='me')return;if(so.fol[k]){delete so.fol[k];if(!quiet)toast('已取消关注',900)}else{if(isBlk(k)){toast('已拉黑，先在设置里解除');return}so.fol[k]={ts:Date.now(),star:false,remark:''};learnK(k,2);if(!quiet)toast(isFan(k)?'已互相关注':'已关注',900)}save()}
function blockK(k,on){const so=S.L.so;if(on===undefined)on=!isBlk(k);so.blk=so.blk.filter(x=>x!==k);if(on){so.blk.push(k);delete so.fol[k]}save();toast(on?'已拉黑，不会再看到 TA 的内容':'已解除拉黑',1400)}
function muteK(k){const so=S.L.so;const on=!so.mute.includes(k);so.mute=so.mute.filter(x=>x!==k);if(on)so.mute.push(k);save();toast(on?'已屏蔽 TA 的作品':'已取消屏蔽',1100)}
function hiddenK(k){const so=S.L.so;return so.blk.includes(k)||so.mute.includes(k)}
/* ---- data ---- */
function soEnsure(){const L=S.L;const d=()=>({fol:{},fans:[],blk:[],mute:[],rep:[],ni:{ids:[],cats:{}},bcat:[],hist:[],later:[],fold:[],colls:[],topics:[],dm:{},dmSet:{},dmPerm:'all',drafts:[],pref:{},dw:{},sq:[],priv:{ip:false,loc:false,region:'',hideFav:false,hideLike:false,pub:{note:true,video:true,like:false,save:false,fol:false}},meP:{bio:'',cover:''},str:{},rat:{},mat:{imgs:[],music:[]},nset:{mute:false,inter:true,dm:true,sys:true},strikes:0,lim:0,seenR:[],fanSim:0,pfav:[],ptopic:[]});
 const D=d();L.so=Object.assign(D,L.so||{});for(const k of ['priv','nset','ni','meP','mat'])L.so[k]=Object.assign(d()[k],L.so[k]||{});L.so.priv.pub=Object.assign(d().priv.pub,L.so.priv.pub||{});
 const so=L.so;if(!so.fold.length)so.fold=['默认收藏','穿搭灵感','美食清单','旅行计划','家居灵感','购物清单','学习资料','摄影参考'].map((n,i)=>({id:'f'+i,name:n,cover:'',items:[],pub:i>0,cat:'',ts:Date.now()}));
 if(!so.colls.length&&!so.collSeed){so.collSeed=1;so.colls=['我的日常','一周穿搭','旅行相册','美食探店','房间改造','摄影作品'].map(n=>({id:uid(),name:n,cover:'',desc:'',ids:[],pub:true}))}
 if(!so.topics.length)so.topics=VTOPICS.map(([n,i],x)=>({name:n,intro:i,bp:1200+hash(n)%9000,bn:300+hash(n)%3000,fav:false,st:'ok',mine:false,ts:Date.now()-x*864e5}));
 roles().forEach(r=>{if(!so.seenR.includes(r.id)){so.seenR.push(r.id);so.fol[r.id]=so.fol[r.id]||{ts:Date.now(),star:false,remark:''};if(!so.fans.some(f=>f.k===r.id))so.fans.push({k:r.id,ts:Date.now()})}});
 L.videos.forEach(vNorm);L.xhs.forEach(nNorm);vnSeed()}
function cNorm(c){if(!c||typeof c!=='object')return null;c.id=c.id||uid();c.who=c.who||'路人';c.k=c.k||kOf(c.who);c.likes=+c.likes||0;c.ts=c.ts||Date.now()-36e5*(1+hash(c.id)%40);c.rs=(c.rs||[]).map(r=>{r.id=r.id||uid();r.who=r.who||'路人';r.k=r.k||kOf(r.who);r.likes=+r.likes||0;r.ts=r.ts||c.ts+6e5;return r});return c}
function vNorm(v){v.id=v.id||uid();v.cap=v.cap||'';v.title=v.title||'';v.tags=Array.isArray(v.tags)?v.tags:[];v.cat=v.cat||catOfPic(v.pic,'v');v.music=v.music||'原声';v.pics=Array.isArray(v.pics)&&v.pics.length?v.pics:[v.pic];v.pic=v.pic||v.pics[0];
 v.likes=+v.likes||0;v.saves=v.saves!=null?v.saves:Math.round(v.likes*.12);v.shares=+v.shares||Math.round(v.likes*.04);v.plays=v.plays||Math.round(v.likes*(8+hash(v.id)%10))+(v.cid==='me'?0:200);v.dur=v.dur||(12+hash(v.id)%10);
 v.st=v.st||'ok';v.vis=v.vis||'all';v.allow=Object.assign({cmt:1,dl:1,fwd:1,duet:1},v.allow||{});v.subs=Array.isArray(v.subs)?v.subs:[];v.comments=(v.comments||[]).map(cNorm).filter(Boolean);v.ts=v.ts||Date.now();v.at=v.at||[];v.loc=v.loc||'';v.sim=v.sim||{p:0,l:0,s:0,sh:0,c:0};return v}
function nNorm(n){n.id=n.id||uid();n.type=n.type||'img';n.pics=Array.isArray(n.pics)&&n.pics.length?n.pics:(n.pic?[n.pic]:[]);n.pic=n.pics[0]||n.pic||'';n.caps=n.caps||[];n.title=n.title||'';n.body=n.body||'';
 n.tags=Array.isArray(n.tags)?n.tags:[];n.cat=n.cat||(n.tags.map(t=>TAGCAT[t]).find(Boolean))||catOfPic(n.pic,'n');n.likes=+n.likes||0;n.saves=n.saves!=null?n.saves:Math.round(n.likes*.45);n.comments=(n.comments||[]).map(cNorm).filter(Boolean);
 n.st=n.st||'ok';n.vis=n.vis||'all';n.allow=Object.assign({cmt:'all',save:1},n.allow||{});n.loc=n.loc||(n.near?'安静咖啡':'');n.at=n.at||[];n.ts=n.ts||Date.now();n.ratio=n.ratio||(n.type==='text'?.75:ratioOf(n.pic));n.views=n.views||Math.round(n.likes*6+40);n.sim=n.sim||{p:0,l:0,s:0,c:0};return n}
const CPOOL={'美食':['看饿了','这家在哪里呀','人均多少？','收藏了，周末去','汤看起来好浓','我也想吃'],'旅行':['好美，想去','这是哪里？','求路线','早起值得','空气感好舒服','已加入旅行计划'],'穿搭':['求链接','好会搭','基础款yyds','大衣是什么牌子','身高多少呀','学到了'],'宠物':['好可爱','想摸','年糕今天也很乖','睡得好香','我家猫也这样','哈哈哈哈'],
 '生活':['好治愈','好安静的感觉','喜欢这种氛围','这光线太好了','我也想要这样的生活','收藏了'],'美妆':['敏感肌可以用吗','求色号','好温柔的颜色','学到了','干皮友好吗'],'游戏':['什么游戏呀','求推荐','手柄好看','周末一起'],'音乐':['这首歌叫什么','好有氛围','唱机好看','单曲循环'],'影视':['什么电影','一个人看电影很舒服','好有感觉'],'搞笑':['哈哈哈哈哈','笑死','猫：我是故意的','看了三遍'],'知识':['涨知识了','原来是这样','冷知识+1','收藏了','讲得好清楚']};
const RPOOL=['同感','哈哈是的','真的','+1','我也是这么想的','谢谢！','好的～'];
function seedCm(it,app,n){const c=app==='n'?N2V[it.cat]:it.cat;const pool=(CPOOL[c]||CPOOL['生活']);const h=hash(it.id+it.title+it.cap);const out=[];const ak=ik(it);
 for(let i=0;i<n;i++){const who=NICKS[(h+i*7)%NICKS.length];const cm={id:uid(),who,k:'s:'+who,text:pool[(h+i*3)%pool.length],likes:(h>>i)%300,ts:Date.now()-36e5*(2+(h+i)%60),rs:[]};
  if(i===0&&ak!=='me'){cm.rs.push({id:uid(),who:kName(ak),k:ak,to:who,text:['谢谢喜欢','是的～','下次再分享','在旧城区那边'][h%4],likes:(h%40)+3,ts:cm.ts+9e5})}
  if(i===1){const w2=NICKS[(h+5)%NICKS.length];cm.rs.push({id:uid(),who:w2,k:'s:'+w2,to:who,text:RPOOL[h%RPOOL.length],likes:h%12,ts:cm.ts+2e6});cm.rs.push({id:uid(),who,k:'s:'+who,to:w2,text:RPOOL[(h+2)%RPOOL.length],likes:h%5,ts:cm.ts+3e6})}
  out.push(cm)}if(ak!=='me'&&h%3===0){out.unshift({id:uid(),who:kName(ak),k:ak,text:'谢谢大家喜欢，问题都在评论区回答啦。',likes:120+h%200,pin:1,ts:Date.now()-36e5*3,rs:[]})}return out}
function vnSeed(){const L=S.L,so=L.so;if(L.seedVN)return;L.seedVN=1;const now=Date.now();
 const V=[['湖边日出','五点出发，赶上了第一缕光','mountain','山野笔记','旅行','晚风',['周末去哪玩'],23000,'湖边营地',['五点出发','到湖边时雾还没散','这一刻什么都不用想']],['慢车窗外','三小时的绿皮车，窗外是一整片田','train','山野笔记','旅行','慢慢走',['周末去哪玩'],9800,'',['不赶时间的旅行','窗外一直是田和小山']],
  ['一碗拉面','汤头熬了十二个小时','ramen','慢慢吃','美食','原声',['今日吃什么'],15000,'拉面小馆',['猪骨汤底','溏心蛋刚好流心','人均 48']],['猫的午睡','它在毯子上睡了一整个下午','cat','猫与沙发','宠物','早安吐司',['日常碎片'],41000,'',['太阳照到哪里','它就睡到哪里']],
  ['雨夜巷子','下过雨的石板路会反光','nightst','胶片日和','生活','城市夜行',['摄影分享'],12000,'老城巷子',['35mm','ISO 800 · 没有修色']],['一周穿搭','五件基础款穿一周','rack','衣橱小记','穿搭','Slow Afternoon',['今日穿搭'],8700,'',['米色大衣','白衬衫和灰针织','怎么搭都不会出错']],
  ['护肤三步','冬天越简单越好','serum','素颜日记','美妆','白日梦',['平价好物'],5400,'',['洁面','精华','面霜']],['周末打游戏','新手柄到了，开一局慢节奏的游戏','controller','存档点','游戏','原声',[],3900,'',['种田游戏','很治愈']],
  ['黑胶时间','放下唱针的那一刻','vinyl','黑白键','音乐','雨天书店',[],7600,'',['入门款唱机','不到一千五']],['午夜场','整个影厅只有我一个','cinema','放映室','影视','晚风',['日常碎片'],6200,'旧电影院',['散场时','外面下起了小雨']],
  ['为什么雪是白的','雪花本身是透明的，是散射让它看起来是白色','snow','冷知识研究所','知识','冬日暖阳',[],18000,'',['单片雪花其实是透明的','光在冰晶之间反复散射','所有颜色混在一起，就成了白色']],
  ['杯子：我做错了什么','它把杯子推下桌的前一秒','mug','笑一下','搞笑','早安吐司',[],27000,'',['一切都很平静','直到……','（杯子没事）']],['今天的天空是粉色的','海边日落，风很轻','sunset','海边散步的人','旅行','海浪声',['周末去哪玩'],19000,'海边步道',['今天的日落','是粉色的']],
  ['拉花练习第 37 杯','终于拉出了心','latte','咖啡地图','美食','Slow Afternoon',['今日吃什么'],6400,'安静咖啡',['第 37 杯','终于成功了']],['在书店待一下午','木头书架和一张小凳子','bookstore','读书的猫','知识','雨天书店',['周末去哪玩'],4200,'半山书店',['半山上的书店','可以坐到天黑']]];
 const vs=V.map(([title,cap,p,author,cat,music,tags,likes,loc,sb],i)=>{const v=vNorm({id:uid(),cid:null,author,title,cap,pic:'b:'+p,pics:p==='bookstore'?['b:bookstore','b:book']:p==='latte'?['b:latte','b:cafe']:['b:'+p],cat,music,tags,likes,loc,ts:now-(i+1)*3.1e6*(1+i%4),dur:12+(hash(title)%9)});
  const per=v.dur/sb.length;v.subs=sb.map((t,j)=>({s:Math.round(j*per*10)/10,e:Math.round((j+1)*per*10)/10,t}));v.comments=seedCm(v,'v',3+hash(title)%3);sInfo(author);return v});
 L.videos.forEach(v=>{if(!v.comments.length&&v.cid!=='me')v.comments=seedCm(v,'v',2)});
 L.videos=vs.concat(L.videos);
 const N=[['一盆龟背竹，让房间活过来','搬回来第三个月，新叶子终于展开了。\n浇水一周一次，放在离窗一米的地方，散射光就够。\n房间里有一点绿，早上醒来心情都不一样。',['plant','window'],'白日','家居布置',['我的房间','独居生活'],3400,''],
  ['一周穿搭 · 只用五件基础款','米色大衣、白衬衫、灰针织、直筒裤、乐福鞋。\n周一到周五轮换着穿，每天出门前不用纠结。\n基础款的好处是，怎么搭都不会出错。',['rack','shirt','sweater'],'衣橱小记','穿搭分享',['今日穿搭'],5200,''],
  ['城市另一头的拉面，值得坐四十分钟地铁','汤头是猪骨熬的，不腻。溏心蛋刚好流心。\n店里只有八个位子，建议工作日下午去。\n人均 48。',['ramen'],'慢慢吃','美食探店',['今日吃什么'],2800,'拉面小馆'],
  ['湖边的早晨，雾还没散','五点起床走了四十分钟，到湖边时天刚亮。\n水面像镜子一样，山的倒影一动不动。\n那一刻觉得早起是值得的。',['mountain'],'山野笔记','旅行记录',['周末去哪玩'],8900,'湖边营地'],
  ['坐慢车去海边','没有选高铁，坐了三个小时的绿皮车。\n窗外一直是田和小山，耳机里放着老歌。\n慢一点也很好。',['train','sunset'],'山野笔记','旅行记录',['周末去哪玩','日常碎片'],4300,''],
  ['雨后的巷子，路灯刚亮','下过雨的石板路会反光。\n用 35mm 拍的，ISO 800，没有修色。',['nightst','street'],'胶片日和','摄影',['摄影分享'],6100,'老城巷子'],
  ['我的学习桌，干净到想坐下来','桌上只留三样东西：电脑、本子、一杯水。\n其他东西都收进抽屉，专注会容易很多。',['desk','notebook'],'一格存档','学习',['我的房间'],3900,''],
  ['新买的手柄，周末不出门了','白色的，握感很好，续航比上一个久。\n最近在玩一个慢节奏的种田游戏，很治愈。',['controller'],'存档点','游戏',['平价好物'],1700,''],
  ['家里的猫，一天睡二十个小时','它最喜欢那条米色毛毯。\n太阳照到哪里，它就睡到哪里。',['cat'],'猫与沙发','宠物',['日常碎片','独居生活'],12000,''],
  ['黑胶唱机入门，不用花很多钱','入门款唱机加一对小音箱，一共不到一千五。\n听黑胶的仪式感在于，你得认真地放下唱针。',['vinyl'],'黑白键','好物分享',['平价好物'],2600,''],
  ['手账 · 十二月的第一页','这个月的主题是“少一点”。\n少买一点，少想一点，多睡一点。\n贴了一片在楼下捡的叶子。',['planner','paper'],'小满手账','手账',['日常碎片'],2200,''],
  ['一个人看了一场午夜场','整个影厅只有我一个人。\n电影很安静，散场时外面下起了小雨。',['cinema'],'放映室','影视',['日常碎片'],3100,'旧电影院'],
  ['下雪了，城市安静得像没人住','早上拉开窗帘，整条街都是白的。\n踩雪的声音很好听。',['snow'],'胶片日和','摄影',['摄影分享','日常碎片'],7400,'雪后的街'],
  ['半山上的小书店，可以待一整个下午','书架是木头的，有一张小凳子。\n老板不催人，买一本书就能坐到天黑。',['bookstore','book'],'读书的猫','学习',['周末去哪玩'],4800,'半山书店'],
  ['拿铁和可颂，周末早餐的标准答案','可颂要现烤的，拿铁要燕麦奶。\n坐在窗边慢慢吃完，一周的疲惫都没了。',['latte','bakery'],'咖啡地图','美食探店',['今日吃什么'],3300,'安静咖啡'],
  ['冬天的护肤，只留三步','洁面、精华、面霜。\n换季的时候越简单越好，皮肤反而更稳定。',['serum'],'素颜日记','美妆护肤',['平价好物'],2900,''],
  ['最近在用的口红，是很日常的豆沙色','素颜涂也不突兀，上班约会都合适。',['lipstick'],'素颜日记','美妆护肤',['平价好物'],1800,''],
  ['独居第一年，学会了给自己做饭','一开始只会煮面，现在能做三菜一汤。\n给自己好好做一顿饭，是很重要的事。',['veggies','food'],'林一','日常生活',['独居生活','今日吃什么'],5600,''],
  ['卧室改造，从换一套白色床品开始','床品换成白色亚麻，灯换成暖光。\n预算不到八百，房间像换了一个。',['bedroom','bedding','lamp'],'白日','家居布置',['我的房间'],6800,''],
  ['分开以后，我开始一个人去海边','不是为了忘记谁，只是想听一听浪的声音。\n回来的时候，心里轻了一点。',['sea'],'海边散步的人','情感',['日常碎片'],9200,'海边步道'],
  ['一副好耳机，通勤一小时也不难熬','降噪开起来，地铁里也能听清楚播客。',['earbuds'],'一格存档','数码',['平价好物'],2100,''],
  ['冬日围巾，灰色最百搭','羊毛混纺，不扎脖子。\n配大衣配羽绒服都好看。',['scarf'],'衣橱小记','穿搭分享',['今日穿搭'],2400,'']];
 const ns=N.map(([title,body,ps,author,cat,tags,likes,loc],i)=>{const n=nNorm({id:uid(),cid:null,author,title,body,pics:ps.map(p=>'b:'+p),cat,tags,likes,loc,ts:now-(i+1)*2.7e6*(1+i%5)});n.comments=seedCm(n,'n',2+hash(title)%4);sInfo(author);return n});
 const it=(L.shop.items||[]).find(x=>/围巾/.test(x.name));if(it){const n=ns.find(x=>x.title.startsWith('冬日围巾'));if(n)n.goods=it.id}
 const it2=(L.shop.items||[]).find(x=>/耳机/.test(x.name));if(it2){const n=ns.find(x=>x.title.startsWith('一副好耳机'));if(n)n.goods=it2.id}
 ns.push(nNorm({id:uid(),cid:null,author:'小满手账',type:'text',title:'今天想记下的一句话',body:'把日子过慢一点，\n就能看见更多东西。\n\n——写给忙了一整年的自己',pics:[],cat:'情感',tags:['日常碎片'],likes:4100,ts:now-5.2e6,ts2:1,tst:{bg:'grey',font:'serif',al:'center'}}));
 const vv=vs.find(v=>v.title==='杯子：我做错了什么');if(vv)ns.push(nNorm({id:uid(),cid:null,author:'笑一下',type:'video',vref:vv.id,title:'杯子：我做错了什么 · 视频笔记',body:'把视频也发到笔记里。（杯子没事）',pics:['b:mug'],cat:'日常生活',tags:['日常碎片'],likes:3600,ts:now-8e6}));
 L.xhs.forEach(n=>{if(!n.comments.length&&n.cid!=='me')n.comments=seedCm(n,'n',2)});
 L.xhs=ns.concat(L.xhs);
 so.places=PLACES0.map(([id,name,cat,dist,area,pics,desc])=>({id,name,cat,dist,area,pics:pics.map(p=>'b:'+p),desc}));
 ['衣橱小记','山野笔记','猫与沙发'].forEach(n=>so.fol['s:'+n]={ts:now-864e5*3,star:n==='猫与沙发',remark:''})}
function places(){const so=S.L.so;const extra=(S.L.places||[]).filter(p=>!so.places.some(x=>x.name===p.name)).map(p=>({id:'mp_'+p.id,name:p.name,cat:'地点',dist:p.dist||'',area:'地图',pics:['b:'+PICK[hash(p.name)%PICK.length]],desc:p.desc||''}));return so.places.concat(extra)}
function placeBy(name){return places().find(p=>p.name===name)}
/* ---- moderation ---- */
const MOD_BAD=['赌博','博彩','色情','约炮','毒品','代开发票','枪支','裸聊','未成年','援交'],MOD_SPAM=['加微信','加v','vx','私聊返利','刷单','兼职日结','免费领取','点击链接','贷款','加群'];
function modCheck(t){t=String(t||'').toLowerCase();for(const w of MOD_BAD)if(t.includes(w))return{lv:2,w};for(const w of MOD_SPAM)if(t.includes(w))return{lv:1,w};return null}
function limited(){const so=S.L.so;return so.lim&&so.lim>Date.now()}
function stLabel(st){return({review:'审核中',bad:'未通过',appeal:'申诉中',sched:'定时发布',ok:''})[st]||''}
function submitItem(it,app,text){const r=modCheck(text);const so=S.L.so;
 if(r){it.st='bad';it.why=`含有「${r.w}」，${r.lv===2?'涉及违规内容':'疑似广告引流'}`;it.lv=r.lv;if(r.lv===2){so.strikes++;if(so.strikes>=3){so.lim=Date.now()+864e5;vnN(app,'sys','账号受限','多次发布违规内容，24 小时内不能发布')}}vnN(app,'sys','审核未通过',(it.title||it.cap||'作品')+' · '+it.why,it.id);return false}
 if(it.schedAt&&it.schedAt>Date.now()+3e4){it.st='sched';return true}
 it.st='review';it.stTs=Date.now();return true}
function appealItem(it,app){if(it.st!=='bad')return;it.st='appeal';it.stTs=Date.now();save();vnN(app,'sys','申诉已提交','我们会在 15 秒（模拟）内给出结果',it.id);toast('申诉已提交',1200);refreshLife()}
/* ---- notifications (unified center, shared with 外卖/商店 inbox) ---- */
const VNC={like:'inter',save:'inter',cmt:'inter',reply:'inter',fol:'inter',at:'inter',dm:'dm',share:'dm',friend:'dm',group:'dm',sys:'sys'};
function vnN(app,kind,title,text,ref){const so=S.L.so,A=zAcct();const cat=VNC[kind]||'sys';A.inbox.unshift({id:uid(),app,kind,cat,title,text:text||'',ref:ref||'',ts:Date.now(),read:false});A.inbox=A.inbox.slice(0,300);
 if(!so.nset.mute&&so.nset[cat]!==false&&A.notify){S.notifs.unshift({id:uid(),cid:'zl_'+app,text:(app==='video'?'ZOLIE VIDEO · ':'ZOLIE NOTES · ')+title+(text?'：'+text:''),ts:Date.now()});S.notifs=S.notifs.slice(0,50)}save()}
function vnInbox(cat){return zAcct().inbox.filter(m=>(m.app==='video'||m.app==='notes')&&(!cat||m.cat===cat))}
function dmUnread(){const so=S.L.so;return Object.keys(so.dm).reduce((n,k)=>n+((so.dmSet[k]||{}).un||0),0)}
function vnUnread(cat){return vnInbox(cat).filter(m=>!m.read).length+((!cat||cat==='dm')?dmUnread():0)}
/* ---- recommendation ---- */
function learn(it,app,w){if(!it)return;const so=S.L.so;const key=app+':'+it.cat;so.pref[key]=Math.max(-8,Math.min(20,(so.pref[key]||0)+w));const x=(app==='v'?'n:'+V2N[it.cat]:'v:'+N2V[it.cat]);so.pref[x]=Math.max(-8,Math.min(20,(so.pref[x]||0)+w*.3))}
function learnK(k,w){const so=S.L.so;so.pref['k:'+k]=(so.pref['k:'+k]||0)+w}
function visible(it){const k=ik(it);if(it.st!=='ok')return false;if(k==='me')return it.vis==='all';if(hiddenK(k))return false;if(S.L.so.ni.ids.includes(it.id))return false;return true}
function score(it,app){const so=S.L.so,now=Date.now();const k=ik(it);let s=Math.log10(1+(it.likes||0))*.6+(so.pref[app+':'+it.cat]||0)*.8+(so.pref['k:'+k]||0)*.3;
 if(isFol(k))s+=1.5+(so.fol[k]&&so.fol[k].star?1:0);s+=1.5*Math.exp(-(now-it.ts)/36e5/72);
 const dw=so.dw[it.id];if(dw)s-=1.2+dw.n*.4-(dw.c||0)*.2;const txt=(it.title+' '+(it.cap||it.body||'')+' '+it.tags.join(' '));so.sq.slice(0,6).forEach(q=>{if(q&&txt.includes(q))s+=1});
 s-=3*(so.ni.cats[app+':'+it.cat]||0);if(so.bcat.includes(it.cat))s-=99;s+=seeded(dayKey()+it.id)()*.6;return s}
function diversify(list,catOf){const out=[],pool=list.slice();while(pool.length){let i=0;if(out.length>=2){const a=catOf(out[out.length-1]),b=catOf(out[out.length-2]);if(a===b){const j=pool.findIndex(x=>catOf(x)!==a);if(j>=0)i=j}}out.push(pool.splice(i,1)[0])}return out}
function rank(list,app){const so=S.L.so;return diversify(list.filter(x=>!so.bcat.includes(x.cat)).map(x=>[score(x,app),x]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]),x=>x.cat)}
function notInt(it,app,mode){const so=S.L.so;if(mode==='cat'){so.ni.cats[app+':'+it.cat]=(so.ni.cats[app+':'+it.cat]||0)+1;toast('将减少推荐「'+it.cat+'」',1300)}else{so.ni.ids.push(it.id);toast('将减少此类推荐',1100)}learn(it,app,-4);save()}
function histAdd(t,id){const so=S.L.so;so.hist=so.hist.filter(h=>!(h.t===t&&h.id===id));so.hist.unshift({t,id,ts:Date.now()});so.hist=so.hist.slice(0,300)}
/* ---- folders (收藏夹, shared by both apps) ---- */
function isSaved(t,id){return S.L.so.fold.some(f=>f.items.some(x=>x.t===t&&x.id===id))}
function unsave(t,id){S.L.so.fold.forEach(f=>f.items=f.items.filter(x=>!(x.t===t&&x.id===id)))}
function saveTo(t,it,after){const app=t==='v'?'v':'n';if(isSaved(t,it.id)){unsave(t,it.id);it.saves=Math.max(0,(it.saves||0)-1);save();toast('已取消收藏',900);after&&after();return}
 const so=S.L.so;const s=openSheet(`<div class="sh"><div class="cap">collect</div><div class="ns">收藏到</div></div><div class="sc pad24">${so.fold.map(f=>`<div class="zs-frow" data-f="${f.id}"><div class="photo" style="${f.items[0]?bg(itemCover(f.items[0])):''}">${f.items[0]?'':I('fold','stroke:#bbb')}</div><div class="mt"><b>${esc(f.name)}</b><span>${f.items.length} 个内容 · ${f.pub?'公开':'私密'}</span></div></div>`).join('')}</div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-n>新建收藏夹</div></div>`);
 const put=f=>{f.items.unshift({t,id:it.id,ts:Date.now()});it.saves=(it.saves||0)+1;learn(it,app,3);save();closeSheet();toast('已收藏到「'+f.name+'」',1100);const k=ik(it);if(k==='me')vnN(t==='v'?'video':'notes','save','有人收藏了你的作品',it.title||it.cap,it.id);after&&after()};
 $('[data-x]',s).onclick=closeSheet;$$('[data-f]',s).forEach(r=>r.onclick=()=>put(so.fold.find(f=>f.id===r.dataset.f)));
 $('[data-n]',s).onclick=()=>{closeSheet();setTimeout(()=>foldEdit(null,f=>setTimeout(()=>put(f),50)),80)}}
function foldEdit(f,after){const isNew=!f;form({cap:'folder',title:isNew?'新建收藏夹':'编辑收藏夹',fields:[{k:'name',label:'名称',val:f?f.name:'',max:12},{k:'cat',label:'分类 · 可不填',val:f?f.cat:'',max:8}],extra:`<div class="fld"><label>可见</label><div class="seg2" data-pv>${['公开','私密'].map((t,i)=>`<span class="chip ${(f?f.pub:true)===(i===0)?'on':''}" data-i="${i}">${t}</span>`).join('')}</div></div>`,
 onok:(v,s)=>{if(!v.name){toast('起个名字');return false}const pub=!!$('[data-pv] .on[data-i="0"]',s);if(isNew){f={id:uid(),name:v.name,cat:v.cat,cover:'',items:[],pub,ts:Date.now()};S.L.so.fold.push(f)}else Object.assign(f,{name:v.name,cat:v.cat,pub});save();refreshLife();after&&after(f)}});
 setTimeout(()=>{const s=sheets[sheets.length-1].s;$$('[data-pv] .chip',s).forEach(c=>c.onclick=()=>{$$('[data-pv] .chip',s).forEach(x=>x.classList.remove('on'));c.classList.add('on')})},0)}
function itemBy(t,id){return t==='v'?S.L.videos.find(v=>v.id===id):S.L.xhs.find(n=>n.id===id)}
function itemCover(x){const it=itemBy(x.t,x.id);return it?(it.cover||it.pic||''):''}
/* ---- comments (楼中楼, shared) ---- */
function cmtN(it){return (it.comments||[]).reduce((n,c)=>n+1+(c.rs||[]).length,0)}
function cmTag(it,k){return k===ik(it)?'<em class="zs-au">作者</em>':''}
function cmLine(it,c,isR,top){const meK=c.k==='me';return `<div class="zs-cm ${isR?'r':''} ${c.bad?'bad':''}" data-c="${c.id}" data-top="${top||c.id}">${mono(kMono(c.k),'zs-cav')}<div class="zs-cb"><div class="zs-cn">${esc(kShown(c.k))}${cmTag(it,c.k)}${c.to?` <span class="g">▸ ${esc(c.to)}</span>`:''}${c.pin?'<em class="zs-pin">置顶</em>':''}</div>
 <div class="zs-ct">${esc(c.text)}</div>${c.img?`<div class="photo zs-cimg" data-ci="${esc(c.img)}" style="${bg(c.img)}"></div>`:''}${c.vref?`<div class="zs-cvr" data-cv="${c.vref}">${I('play','width:12px;height:12px')}作者用视频回复了</div>`:''}
 <div class="zs-cm2"><span>${ago(c.ts)}${c.bad?' · <b style="color:#c0392b">违规 · 仅自己可见</b>':''}</span><span data-rp>回复</span>${meK?'<span data-del>删除</span>':''}</div></div><div class="zs-cl ${c.liked?'on':''}" data-cl>${I('heart')}<span>${c.likes+(c.liked?1:0)||''}</span></div></div>`}
function cmtHTML(it,o){o=o||{};let L=(it.comments||[]).filter(c=>!hiddenK(c.k)||c.k==='me');if(o.q){const q=o.q;L=L.filter(c=>c.text.includes(q)||c.who.includes(q)||(c.rs||[]).some(r=>r.text.includes(q)))}
 L=L.slice().sort((a,b)=>(b.pin?1:0)-(a.pin?1:0)||(o.sort==='new'?b.ts-a.ts:(b.likes+(b.rs||[]).length*3)-(a.likes+(a.rs||[]).length*3)));
 if(!L.length)return `<div class="g zs-cempty">${o.q?'没有找到相关评论。':it.allow&&(it.allow.cmt===0||it.allow.cmt==='off')?'作者关闭了评论。':'还没有评论，来说第一句。'}</div>`;
 return L.map(c=>{const rs=(c.rs||[]).filter(r=>!hiddenK(r.k)||r.k==='me');const open=o.open&&o.open.has(c.id);const sh=open?rs:rs.slice(0,1);
  return cmLine(it,c,false)+sh.map(r=>cmLine(it,r,true,c.id)).join('')+(rs.length>1?`<div class="zs-more" data-open="${c.id}">${open?'收起':'展开 '+(rs.length-1)+' 条回复'}</div>`:'')}).join('')}
function findCm(it,id){for(const c of it.comments||[]){if(c.id===id)return{c,p:null};for(const r of c.rs||[])if(r.id===id)return{c:r,p:c}}return null}
function cmtBind(box,it,app,repaint){const o=box._o||(box._o={open:new Set()});const isMine=ik(it)==='me';const appN=app==='v'?'video':'notes';
 $$('[data-open]',box).forEach(b=>b.onclick=()=>{const id=b.dataset.open;o.open.has(id)?o.open.delete(id):o.open.add(id);repaint()});
 $$('[data-ci]',box).forEach(p=>p.onclick=e=>{e.stopPropagation();viewImg(pic(p.dataset.ci))});
 $$('[data-cv]',box).forEach(p=>p.onclick=e=>{e.stopPropagation();closeAllSheets();openVPlayer(p.dataset.cv)});
 $$('.zs-cm',box).forEach(n=>{const f=findCm(it,n.dataset.c);if(!f)return;const c=f.c,top=f.p||c;
  $('[data-cl]',n).onclick=e=>{e.stopPropagation();c.liked=!c.liked;save();repaint()};
  $('[data-rp]',n).onclick=e=>{e.stopPropagation();cmCompose(it,app,top,c.who,repaint)};
  const d=$('[data-del]',n);if(d)d.onclick=e=>{e.stopPropagation();confirmSheet('delete','删除这条评论？','删除后无法恢复。','删除',()=>{if(f.p)f.p.rs=f.p.rs.filter(x=>x!==c);else it.comments=it.comments.filter(x=>x!==c);save();repaint()})};
  n.onclick=()=>cmCompose(it,app,top,c.who,repaint);
  longPress(n,()=>{const a=[{t:'回复',ic:'cmt',fn:()=>cmCompose(it,app,top,c.who,repaint)},{t:'复制',ic:'copy',fn:()=>{navigator.clipboard&&navigator.clipboard.writeText(c.text).catch(()=>{});toast('已复制',800)}}];
   if(isMine&&!f.p)a.push({t:c.pin?'取消置顶':'置顶评论',ic:'pin',fn:()=>{it.comments.forEach(x=>{if(x!==c)x.pin=0});c.pin=c.pin?0:1;save();repaint()}});
   if(isMine&&app==='v'&&c.k!=='me')a.push({t:'用视频回复',ic:'video',fn:()=>{closeAllSheets();vPublish({replyTo:{vid:it.id,cid:c.id,text:c.text,who:c.who}})}});
   if(c.k==='me')a.push({t:'删除',ic:'trash',dz:true,fn:()=>{if(f.p)f.p.rs=f.p.rs.filter(x=>x!==c);else it.comments=it.comments.filter(x=>x!==c);save();repaint()}});
   else a.push({t:'举报',ic:'flag',fn:()=>reportSheet('评论',c.id,appN)},{t:'屏蔽 '+c.who,ic:'ban',fn:()=>{muteK(c.k);repaint()}});actions(a,c.who)})})}
const EMO=['😊','😂','🥹','😭','😍','🥰','😮','👍','👏','🙏','💪','✨','🌙','☕','🍜','🐱','📷','🎧','❤️','🤍','😴','🤔','😅','🙌'];
function emoRow(target){return `<div class="zs-emo">${EMO.map(e=>`<span data-emo="${e}">${e}</span>`).join('')}</div>`}
function bindEmo(s,inp){$$('[data-emo]',s).forEach(b=>b.onclick=()=>{inp.value+=b.dataset.emo;inp.focus()})}
function cmCompose(it,app,parent,toName,repaint){if(it.allow&&(it.allow.cmt===0||it.allow.cmt==='off')){toast('作者关闭了评论');return}
 if(it.allow&&it.allow.cmt==='fol'&&ik(it)!=='me'&&!isFan(ik(it))){toast('作者设置了仅关注者可评论');return}
 let img=null;const s=openSheet(`<div class="sh"><div class="cap">${parent?'reply · 回复 '+esc(toName||''):'comment'}</div></div><div class="pad24"><div class="fld" style="border:none"><textarea data-t rows="3" placeholder="${parent?'回复 '+esc(toName||'')+'…':'说点什么，友善发言…'}"></textarea></div><div data-pk class="zs-cpk"></div>${emoRow()}</div><div class="ft"><div class="ib" data-img>${I('img')}</div><div class="ib" data-at>${I('at')}</div><div class="btn d" data-ok>发送</div></div>`);
 const t=$('[data-t]',s);bindEmo(s,t);setTimeout(()=>t.focus(),300);
 const paint=()=>{$('[data-pk]',s).innerHTML=img?`<div class="photo" style="${bg(img)}" data-rm></div><span class="g">轻点移除</span>`:'';on(s,'[data-rm]',()=>{img=null;paint()})};
 $('[data-img]',s).onclick=async()=>{const f=await pickFile('image/*');if(!f)return;img=await vImg(f,900);paint()};
 $('[data-at]',s).onclick=()=>pickRole('@ 谁',c=>{t.value+='@'+c.name+' '})
 $('[data-ok]',s).onclick=()=>{const v=t.value.trim();if(!v&&!img){toast('写点什么');return}closeSheet();cmPost(it,app,v,img,parent,toName);repaint&&repaint()}}
function cmPost(it,app,text,img,parent,toName){const r=modCheck(text);const c={id:uid(),who:S.me.name,k:'me',text,img:img||'',likes:0,ts:Date.now(),rs:[]};if(toName&&parent&&toName!==parent.who)c.to=toName;else if(parent&&toName)c.to=toName;
 if(r){c.bad=1;toast('评论含有「'+r.w+'」，仅自己可见',2200);vnN(app==='v'?'video':'notes','sys','评论未通过审核','含有违规词「'+r.w+'」',it.id)}
 if(parent){delete c.rs;parent.rs=parent.rs||[];parent.rs.push(c)}else it.comments.unshift(c);learn(it,app,1.5);save();
 (text.match(/@([^\s@]+)/g)||[]).forEach(m=>{const rr=roleBy(m.slice(1));if(rr&&!r)setTimeout(()=>cmReply(it,app,rr.id,parent||c,S.me.name,text),400)});
 if(r)return;const ak=ik(it);let who=null;if(parent&&toName&&toName!==S.me.name)who=kOf(toName);else if(ak!=='me')who=ak;else{const others=(it.comments||[]).filter(x=>x.k!=='me');if(others[0])who=others[0].k}
 if(who&&who!=='me')cmReply(it,app,who,parent||c,S.me.name,text)}
async function cmReply(it,app,k,top,to,said){if(!apiReady())return;const role=kRole(k);const name=kName(k);const task=(app==='v'?'vr':'nr')+it.id;
 const ctx=app==='v'?`短视频《${it.title||it.cap}》（${it.cap}），作者 ${kName(ik(it))}`:`笔记《${it.title}》：${str(it.body,200)}，作者 ${kName(ik(it))}`;
 const j=await gen(task,`${ctx}。${to} 在评论区说：「${said}」。请以「${name}」${role?'（上面的角色之一，保持人设口吻）':'（一个普通网友）'}的身份回复这条评论，${k===ik(it)?'你是作者。':''}简短口语，不超过 40 字。返回 JSON：{"text":"回复"}`,{quiet:true,max:300,needRoles:!!role});
 if(!j||!j.text)return;const rep={id:uid(),who:name,k,to,text:str(j.text,140),likes:0,ts:Date.now()};top.rs=top.rs||[];top.rs.push(rep);save();
 vnN(app==='v'?'video':'notes','reply',name+' 回复了你',rep.text,it.id);refreshLife();const sb=$('.sheet.on [data-cmlist]');if(sb&&sb._re)sb._re()}
/* ---- report / block ---- */
function reportSheet(type,ref,app){const R=['垃圾广告','色情低俗','违法违规','侵犯版权','人身攻击','涉及未成年人','虚假信息','其他'];actions(R.map(r=>({t:r,ic:'flag',fn:()=>{S.L.so.rep.unshift({id:uid(),type,ref,reason:r,ts:Date.now(),st:'处理中'});save();toast('已提交举报，感谢反馈',1400);setTimeout(()=>{const x=S.L.so.rep.find(z=>z.ref===ref);if(x){x.st='已处理';vnN(app||'video','sys','举报处理结果','你举报的'+type+'（'+r+'）已处理（模拟）');}},12000)}})),'举报'+type)}
/* ---- share ---- */
function linkOf(t,it){return 'https://zolise.github.io/#'+t+'='+it.id}
function shareSheet(t,it){const app=t==='v'?'video':'notes';const title=t==='p'?kName(it.k)+' 的主页':t==='v'?(it.title||it.cap||'一条视频'):it.title;
 if(t!=='p'&&it.allow&&it.allow.fwd===0&&ik(it)!=='me'){toast('作者未开启转发');return}
 const ops=[['dm','chat','私信好友'],['role','user','发给角色'],['copy','link','复制链接'],['sys','share','系统分享']];
 if(t==='v'){ops.push(['later','later','稍后观看'],['tonote','note','分享到笔记']);if(it.allow.duet||ik(it)==='me')ops.push(['duet','duet','合拍']);ops.push(['dl','down','保存到相册'])}
 if(t==='n')ops.push(['tovid','video','做成视频'],['dl','down','保存图片']);if(t!=='p')ops.push(['rep','flag','举报']);
 const s=openSheet(`<div class="sh"><div class="cap">share</div><div class="ns" style="font-size:18px">${esc(title)}</div></div><div class="zs-share">${ops.map(o=>`<div data-op="${o[0]}"><span>${I(o[1])}</span>${o[2]}</div>`).join('')}</div><div class="ft"><div class="btn o" data-x>取消</div></div>`);
 $('[data-x]',s).onclick=closeSheet;
 const card=()=>t==='p'?{t:'p',id:it.k,title,pic:''}:{t,id:it.id,title,pic:it.cover||it.pic};
 $$('[data-op]',s).forEach(b=>b.onclick=()=>{const o=b.dataset.op;closeSheet();setTimeout(()=>{
  if(o==='dm')pickDM('分享给',k=>{dmSend(k,{type:'card',card:card()});toast('已发送给 '+kName(k),1100);bumpShare(it,t)});
  if(o==='role')pickRole('发给',c=>{sendCard(c.id,{ic:t==='v'?'video':t==='n'?'note':'user',tag:t==='v'?'视频':t==='n'?'笔记':'主页',title,sub:(t==='v'?'ZOLIE VIDEO · @':t==='n'?'ZOLIE NOTES · ':'')+(t==='p'?'':kName(ik(it)))});toast('已分享给 '+c.name);bumpShare(it,t)});
  if(o==='copy'){const l=t==='p'?'https://zolise.github.io/#u='+encodeURIComponent(it.k):linkOf(t,it);(navigator.clipboard?navigator.clipboard.writeText(title+' '+l):Promise.reject()).then(()=>toast('链接已复制',900)).catch(()=>toast('复制失败，请长按选择',1200));bumpShare(it,t)}
  if(o==='sys'){const l=t==='p'?'https://zolise.github.io/':linkOf(t,it);if(navigator.share)navigator.share({title,text:title,url:l}).catch(()=>{});else toast('这个浏览器不支持系统分享，已改为复制链接',1600);bumpShare(it,t)}
  if(o==='later'){const L=S.L.so.later;if(!L.includes(it.id))L.unshift(it.id);save();toast('已加入稍后观看',1000)}
  if(o==='tonote')videoToNote(it);if(o==='tovid')noteToVideo(it);if(o==='duet')vCamera({duet:it.id});
  if(o==='dl')downloadItem(t,it);if(o==='rep')reportSheet(t==='v'?'视频':'笔记',it.id,app)},80)})}
function bumpShare(it,t){if(t==='p'||!it)return;it.shares=(it.shares||0)+1;learn(it,t,2);save()}
async function downloadItem(t,it){if(it.allow&&(it.allow.dl===0||it.allow.save===0)&&ik(it)!=='me'){toast('作者未开启下载');return}
 let url='',name='zolie_'+it.id;if(t==='v'&&it.clips&&it.clips[0]&&it.clips[0].k){url=await murl(it.clips[0].k);name+='.'+(it.clips[0].ext||'mp4')}else{url=pic(it.cover||it.pic);name+='.jpg'}
 if(!url){toast('下载失败：文件不存在');return}const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();toast(isMobile?'已打开，长按可存到相册':'已保存',1500)}
/* ---- DMs (私信, shared) ---- */
function dmList(){const so=S.L.so;return Object.keys(so.dm).filter(k=>so.dm[k].length).sort((a,b)=>so.dm[b].slice(-1)[0].ts-so.dm[a].slice(-1)[0].ts)}
function pickDM(title,fn){const so=S.L.so;const ks=[...new Set([...dmList(),...Object.keys(so.fol),...roles().map(r=>r.id)])].filter(k=>k!=='me'&&!isBlk(k)&&(kRole(k)||String(k).startsWith('s:'))).slice(0,30);
 if(!ks.length){toast('还没有可以私信的人');return}actions(ks.map(k=>({t:kShown(k)+(kRole(k)?' · 角色':''),ic:'user',fn:()=>fn(k)})),title)}
function dmPreview(m){if(m.rc)return '消息已撤回';return m.type==='img'?'[图片]':m.type==='voice'?'[语音] '+m.dur+'″':m.type==='card'?'['+(m.card.t==='v'?'视频':m.card.t==='n'?'笔记':'主页')+'] '+m.card.title:m.text}
function dmSend(k,m){const so=S.L.so;if(isBlk(k)){toast('你已拉黑对方');return}so.dm[k]=so.dm[k]||[];m=Object.assign({id:uid(),from:'me',ts:Date.now()},m);so.dm[k].push(m);save();refreshLife();dmAuto(k);return m}
function dmRecv(k,m,app){const so=S.L.so;so.dm[k]=so.dm[k]||[];so.dm[k].push(Object.assign({id:uid(),from:'them',ts:Date.now()},m));const st=so.dmSet[k]=so.dmSet[k]||{};
 if(ZV.dmOpen!==k){st.un=(st.un||0)+1;if(!st.mute)vnN(app||'video','dm',kShown(k)+' 发来私信',dmPreview(m),k)}save();refreshLife()}
const DMCAN=['哈哈好呀','收到～','谢谢你的关注','这个我也喜欢','下次一起去','好的，有空聊'];
async function dmAuto(k){const so=S.L.so;const L=so.dm[k];const last=L[L.length-1];const role=kRole(k);
 if(!apiReady()){if(!role){setTimeout(()=>dmRecv(k,{type:'text',text:DMCAN[hash(last.id)%DMCAN.length]+'（模拟回复）'}),1800)}return}
 const hist=L.slice(-12).map(m=>(m.from==='me'?S.me.name:kName(k))+'：'+dmPreview(m)).join('\n');
 const j=await gen('dm'+k,`这是 ZOLIE VIDEO / ZOLIE NOTES 站内私信。${role?`你是「${role.name}」（上面的角色之一，保持人设）。`:`你是网友「${kName(k)}」，${sInfo(kName(k)).bio}`}\n最近的私信：\n${hist}\n用 1-2 条简短口语消息回复 ${S.me.name}。返回 JSON：{"msgs":["消息"]}`,{quiet:true,max:400,needRoles:!!role});
 const a=arr(j,'msgs');if(!a)return;a.slice(0,3).forEach((t,i)=>setTimeout(()=>dmRecv(k,{type:'text',text:str(t,200)}),600+i*900))}
/* ---- tick: review / schedule / simulated growth ---- */
function simTarget(it,app){const h=(Date.now()-(it.okAt||it.ts))/36e5;const sd=hash(it.id);const base=(app==='v'?300:150)+sd%1600;const f=1-Math.exp(-h/20);const p=Math.round(base*f+(h>0?Math.min(h,1)*12:0));return{p,l:Math.round(p*(.05+(sd%5)/100)),s:Math.round(p*(.012+(sd%3)/200)),sh:Math.round(p*.006),c:Math.round(p*.004)}}
function vnTick(){if(!S||!S.L||!S.L.so)return;const so=S.L.so,now=Date.now();let ch=false;
 [['v',S.L.videos,'video'],['n',S.L.xhs,'notes']].forEach(([t,L,app])=>L.forEach(it=>{
  if(it.st==='sched'&&it.schedAt<=now){it.st='review';it.stTs=now;it.ts=now;ch=true}
  if(it.st==='review'&&now-(it.stTs||0)>8000){it.st='ok';it.okAt=now;it.ts=Math.max(it.ts,now-1000);ch=true;vnN(app,'sys','审核通过',(it.title||it.cap||'你的作品')+' 已发布'+(it.vis!=='all'?'（'+({fans:'仅关注者',friends:'仅好友',me:'仅自己'})[it.vis]+'可见）':''),it.id);genReact(it,t)}
  if(it.st==='appeal'&&now-(it.stTs||0)>15000){if(it.lv===2){it.st='bad';vnN(app,'sys','申诉结果','经复核，内容仍不符合社区规范（模拟）',it.id)}else{it.st='ok';it.okAt=now;vnN(app,'sys','申诉成功','作品已恢复展示（模拟）',it.id)}ch=true}
  if(it.cid==='me'&&it.st==='ok'&&it.vis!=='me'){const T=simTarget(it,t);const o=it.sim;if(T.p>o.p){const dl=T.l-o.l;if(t==='v')it.plays=(it.plays||0)+(T.p-o.p);else it.views=(it.views||0)+(T.p-o.p);it.likes+=Math.max(0,dl);it.saves=(it.saves||0)+Math.max(0,T.s-o.s);it.shares=(it.shares||0)+Math.max(0,T.sh-o.sh);
   if(dl>=3){const w=NICKS[(hash(it.id)+T.l)%NICKS.length];vnN(app,'like',w+' 等 '+dl+' 人赞了你的作品',it.title||it.cap,it.id)}it.sim=T;ch=true}}}));
 const myP=S.L.videos.filter(v=>v.cid==='me').reduce((n,v)=>n+v.sim.p,0)+S.L.xhs.filter(n=>n.cid==='me').reduce((m,n)=>m+n.sim.p,0);const tgt=Math.floor(myP/90);
 if(tgt>so.fanSim){for(let i=so.fanSim;i<tgt&&i<so.fanSim+3;i++){const nm=NICKS[(i*11+7)%NICKS.length]+(i>=NICKS.length?i:'');const k='s:'+nm;if(!so.fans.some(f=>f.k===k)){so.fans.push({k,ts:now});vnN('notes','fol',nm+' 关注了你','',k);if(i%4===1&&(so.dmPerm==='all'||(so.dmPerm==='fol'&&isFol(k))))dmRecv(k,{type:'text',text:'你好呀，喜欢你的作品，已关注～'},'video')}}so.fanSim=Math.min(tgt,so.fanSim+3);ch=true}
 so.topics.forEach(tp=>{if(tp.st==='review'&&now-tp.ts>10000){tp.st='ok';vnN('notes','sys','话题审核通过','#'+tp.name+' 已上线');ch=true}});
 if(ch){save();if(!ZV.playing)refreshLife()}}
async function genReact(it,t){if(!apiReady()||!roles().length||it.genC)return;it.genC=1;const app=t==='v'?'video':'notes';
 const j=await gen((t==='v'?'vr':'nr')+it.id,`${S.me.name} 刚在 ${t==='v'?'ZOLIE VIDEO 发了一条短视频':'ZOLIE NOTES 发了一篇笔记'}：《${it.title||''}》${it.cap||str(it.body,200)}。话题：${it.tags.join(' ')}。让 1-3 个角色和 1-2 个陌生网友在评论区留言（网友起自然的昵称）。返回 JSON：{"comments":[{"who":"名字","text":"评论，简短口语"}]}`,{quiet:true,max:600});
 const a=arr(j,'comments');if(!a)return;a.slice(0,5).forEach((c,i)=>{const r=roleBy(c.who);const who=r?r.name:str(c.who,12)||NICKS[i];const cm={id:uid(),who,k:r?r.id:'s:'+who,text:str(c.text,140),likes:0,ts:Date.now()+i,rs:[]};it.comments.push(cm);vnN(app,'cmt',who+' 评论了你的作品',cm.text,it.id)});save();refreshLife()}
/* ---- cross app ---- */
function videoToNote(v){const mine=ik(v)==='me';nCreate({type:'img',title:mine?(v.title||str(v.cap,20)):'分享一条视频',body:mine?v.cap:'在 ZOLIE VIDEO 看到的：「'+(v.title||v.cap)+'」 @'+kName(ik(v)),pics:v.pics.slice(0,9),tags:v.tags.slice(),fromVideo:v.id,cat:V2N[v.cat]})}
function noteToVideo(n){const pics=n.pics.length?n.pics:['b:paper'];const sents=String(n.body||n.title).split(/[\n。！？!?]/).map(x=>x.trim()).filter(Boolean).slice(0,6);const dur=Math.max(8,pics.length*4);
 vPublish({fromNote:n.id,pics,title:n.title,cap:str(n.body,80),tags:n.tags.slice(),cat:N2V[n.cat],music:'Slow Afternoon',dur,subs:sents.map((t,i)=>({s:Math.round(i*dur/sents.length*10)/10,e:Math.round((i+1)*dur/sents.length*10)/10,t}))})}

/* ============ ZOLIE VIDEO ============ */
const VFILT={'原图':'','清透':'brightness(1.06) saturate(1.1) contrast(.98)','胶片':'contrast(1.05) saturate(.85) sepia(.15)','黑白':'grayscale(1) contrast(1.1)','暖阳':'sepia(.25) saturate(1.15) brightness(1.03)','冷调':'hue-rotate(-12deg) saturate(.9) brightness(1.02)','复古':'sepia(.4) contrast(.95) brightness(.98)','淡雅':'saturate(.7) brightness(1.08) contrast(.92)'};
function defEd(){return{trim:null,speed:1,rev:false,rot:0,ratio:'9:16',filter:'原图',adj:{b:0,c:0,s:0,t:0},beauty:false,blur:false,texts:[],stk:[],wm:false,mvol:70,ovol:100,keep:true,fade:true,mstart:0}}
function edFilter(ed){if(!ed)return '';const a=ed.adj||{};let f=VFILT[ed.filter]||'';if(a.b)f+=` brightness(${1+a.b/100})`;if(a.c)f+=` contrast(${1+a.c/100})`;if(a.s)f+=` saturate(${1+a.s/100})`;if(a.t>0)f+=` sepia(${a.t/120})`;if(a.t<0)f+=` hue-rotate(${a.t/4}deg)`;if(ed.beauty)f+=' brightness(1.04) contrast(.96)';return f.trim()}
/* ---- ambient music (WebAudio, generated locally) ---- */
const AMB={ctx:null,g:null,ns:[],cur:'',au:null,
 async start(name,vol,fade){if(this.cur===name&&(this.g||this.au)){this.vol(vol);return}this.stop();this.cur=name;const m=musBy(name);if(!m||m.id==='m0')return;
  if(m.k){const u=await murl(m.k);if(!u||this.cur!==name)return;this.au=new Audio(u);this.au.loop=true;this.au.volume=Math.min(1,vol/100);this.au.play().catch(()=>{});return}
  try{this.ctx=this.ctx||new (window.AudioContext||window.webkitAudioContext)();if(this.ctx.state==='suspended')this.ctx.resume()}catch(e){return}const c=this.ctx;const g=c.createGain();g.gain.value=0;g.connect(c.destination);this.g=g;
  if(m.mood===9){const b=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=c.createBufferSource();s.buffer=b;s.loop=true;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=500;const lg=c.createGain();lg.gain.value=.6;const lfo=c.createOscillator();lfo.frequency.value=.12;const la=c.createGain();la.gain.value=.4;lfo.connect(la);la.connect(lg.gain);s.connect(f);f.connect(lg);lg.connect(g);s.start();lfo.start();this.ns.push(s,lfo)}
  else{const roots=[220,196,174.6,246.9,164.8,261.6,207.7,185,233.1];const r=roots[m.mood%roots.length];[1,1.26,1.5,2].forEach((x,i)=>{const o=c.createOscillator();o.type=i%2?'triangle':'sine';o.frequency.value=r*x;const og=c.createGain();og.gain.value=.22/(i+1);const l=c.createOscillator();l.frequency.value=.08+i*.05;const lg=c.createGain();lg.gain.value=.08/(i+1);l.connect(lg);lg.connect(og.gain);o.connect(og);og.connect(g);o.start();l.start();this.ns.push(o,l)})}
  const t=c.currentTime;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol/100*.09,t+(fade?1.6:.05))},
 vol(v){if(this.g&&this.ctx)this.g.gain.setTargetAtTime(v/100*.09,this.ctx.currentTime,.2);if(this.au)this.au.volume=Math.min(1,v/100)},
 stop(){this.ns.forEach(n=>{try{n.stop()}catch(e){}});this.ns=[];if(this.g){try{this.g.disconnect()}catch(e){}}this.g=null;if(this.au){this.au.pause();this.au=null}this.cur=''}};
/* ---- player engine (one active stage) ---- */
const VP={card:null,it:null,t:0,dur:10,last:0,vid:null,ci:0,raf:0,watch:0,loops:0,user:false};
function vRate(it){return ZV.speed*((it.ed&&it.ed.speed)||1)}
function vClips(it){if(it.clips&&it.clips.length)return it.clips;return null}
function vDur(it){const c=vClips(it);if(c)return c.reduce((n,x)=>n+(x.e-x.s),0)||1;return it.dur||12}
function stageHTML(it){const ed=it.ed;const r=ed&&ed.ratio&&ed.ratio!=='9:16'?ed.ratio.replace(':','/'):'';const media=vClips(it)?`<video playsinline webkit-playsinline muted preload="auto" class="zv-vid"></video>`:(it.pics||[it.pic]).map((p,i)=>`<div class="photo zv-kb ${i?'':'on'}" style="${bg(p)}"></div>`).join('');
 return `<div class="zv-box ${r?'fit':''}" style="${r?'aspect-ratio:'+r:''}"><div class="zv-media" style="filter:${edFilter(ed)};transform:rotate(${(ed&&ed.rot)||0}deg)${ed&&ed.rot%180?' scale(.6)':''}">${media}</div>${ed&&ed.blur?'<div class="zv-blur"></div>':''}</div>`}
function ovHTML(it){const ed=it.ed||{};return (ed.texts||[]).map((x,i)=>`<div class="zv-txt ${x.anim||''}" data-tx="${i}" style="left:${x.x}%;top:${x.y}%;font-size:${x.size||22}px">${esc(x.t)}</div>`).join('')+(ed.stk||[]).map(x=>`<div class="zv-stk" style="left:${x.x}%;top:${x.y}%">${esc(x.c)}</div>`).join('')+(ed.wm?`<div class="zv-wm">ZOLIE · @${esc(kName(ik(it)))}</div>`:'')+`<div class="zv-sub" data-sub></div>`}
function vpStop(){if(VP.it&&VP.card){const so=S.L.so;const d=so.dw[VP.it.id]||(so.dw[VP.it.id]={n:0,t:0,c:0});d.n++;d.t+=Math.round(VP.watch);d.c+=VP.loops+(VP.t/VP.dur>.85?1:0);
  if(VP.watch<2&&VP.loops===0)learn(VP.it,'v',-.6);else if(VP.loops||VP.t/VP.dur>.85)learn(VP.it,'v',1);if(VP.watch>1)histAdd('v',VP.it.id)}
 cancelAnimationFrame(VP.raf);if(VP.vid){try{VP.vid.pause()}catch(e){}}AMB.stop();VP.card=null;VP.it=null;VP.vid=null;ZV.playing=false}
async function vpMount(card,it,opt){vpStop();VP.card=card;VP.it=it;VP.t=opt&&opt.t||0;VP.watch=0;VP.loops=0;VP.ci=0;VP.last=0;VP.dur=vDur(it);ZV.playing=true;ZV.play=true;it.plays=(it.plays||0)+1;
 const st=$('[data-stage]',card);if(!st.dataset.m){st.innerHTML=stageHTML(it);$('[data-ov]',card).innerHTML=ovHTML(it);st.dataset.m=1}
 const v=$('video',st);VP.vid=v||null;card.classList.remove('paused');
 if(v){const c=vClips(it);const u=await murl(c[0].k);if(VP.it!==it)return;if(!u){card.classList.add('err');$('[data-err]',card).textContent='视频文件丢失或已被清理，无法播放';return}v.src=u;v.muted=ZV.mute||!(it.ed?it.ed.keep!==false:true);v.volume=it.ed?Math.min(1,(it.ed.ovol||100)/100):1;v.playbackRate=vRate(it);
  v.onloadedmetadata=()=>{try{v.currentTime=c[0].s}catch(e){}};v.onerror=()=>{card.classList.add('err');$('[data-err]',card).textContent='这个视频格式无法在本机播放'};v.play().catch(()=>{})}
 vpAudio();VP.raf=requestAnimationFrame(vpLoop)}
function vpAudio(){const it=VP.it;if(!it)return;const m=it.music;if(ZV.mute||!ZV.play||!m||m==='原声'){AMB.stop();return}AMB.start(m,it.ed?it.ed.mvol:60,it.ed?it.ed.fade:true)}
function vpOnTop(){const top=stack[stack.length-1];return VP.card&&top&&top.el.contains(VP.card)&&$('#win').classList.contains('on')&&!document.hidden}
function vpLoop(ts){const it=VP.it,card=VP.card;if(!it||!card||!card.isConnected){vpStop();return}VP.raf=requestAnimationFrame(vpLoop);
 const dt=VP.last?Math.min(.1,(ts-VP.last)/1000):0;VP.last=ts;const vis=vpOnTop();const playing=ZV.play&&vis;
 if(VP.vid){const v=VP.vid,c=vClips(it);if(playing&&v.paused)v.play().catch(()=>{});if(!playing&&!v.paused)v.pause();const cl=c[VP.ci];
  if(cl&&!v.seeking&&(v.currentTime>=cl.e-.04||v.ended)){VP.ci++;if(VP.ci>=c.length){VP.ci=0;VP.loops++}vpClip(VP.ci,0)}
  let pre=0;for(let i=0;i<VP.ci;i++)pre+=c[i].e-c[i].s;VP.t=pre+Math.max(0,v.currentTime-(c[VP.ci]?c[VP.ci].s:0))}
 else if(playing){VP.t+=dt*vRate(it);if(VP.t>=VP.dur){VP.t=0;VP.loops++}}
 if(playing)VP.watch+=dt;if(!playing&&AMB.cur)AMB.stop();else if(playing&&!AMB.cur&&!ZV.mute&&it.music&&it.music!=='原声')vpAudio();
 const p=VP.t/VP.dur;const pr=$('.zv-prog i',card);if(pr)pr.style.width=(p*100)+'%';
 if(!VP.vid){const ks=$$('.zv-kb',card);const n=ks.length;const i=Math.min(n-1,Math.floor(p*n));const lp=(p*n)-i;ks.forEach((k,j)=>{k.classList.toggle('on',j===i)});const k=ks[i];if(k){const h=hash(it.id+i);const dx=(h%7-3)*1.6,dy=(h%5-2)*1.4;const z=h%2?1.04+.14*lp:1.18-.14*lp;k.style.transform=`scale(${z}) translate(${dx*lp}%,${dy*lp}%)`}}
 const sb=$('[data-sub]',card);if(sb){const s=ZV.subs?(it.subs||[]).find(x=>VP.t>=x.s&&VP.t<x.e):null;const tx=s?s.t:'';if(sb.textContent!==tx)sb.textContent=tx;sb.style.display=tx?'':'none'}
 $$('[data-tx]',card).forEach(n=>{const x=it.ed.texts[+n.dataset.tx];const on=!x.e||(VP.t>=(x.s||0)&&VP.t<x.e);n.style.display=on?'':'none'})}
function vpClip(i,off){const c=vClips(VP.it);const cl=c[i];if(!cl)return;const v=VP.vid;murl(cl.k).then(u=>{if(!VP.vid||VP.vid!==v)return;const go=()=>{try{v.currentTime=cl.s+(off||0)}catch(e){}v.play().catch(()=>{})};if(v.src!==u){v.src=u;v.onloadedmetadata=go}else go()})}
function vpSeek(t){const it=VP.it;if(!it)return;t=Math.max(0,Math.min(VP.dur-.05,t));if(VP.vid){const c=vClips(it);let acc=0;for(let i=0;i<c.length;i++){const L=c[i].e-c[i].s;if(t<acc+L||i===c.length-1){VP.ci=i;vpClip(i,t-acc);break}acc+=L}}VP.t=t}
function vpToggle(){ZV.play=!ZV.play;if(VP.card)VP.card.classList.toggle('paused',!ZV.play);if(!ZV.play)AMB.stop();else vpAudio()}
function vpMute(){ZV.mute=!ZV.mute;if(VP.vid)VP.vid.muted=ZV.mute||!(VP.it.ed?VP.it.ed.keep!==false:true);vpAudio();$$('[data-vol]').forEach(b=>b.innerHTML=I(ZV.mute?'volx':'vol'));toast(ZV.mute?'已静音':'声音已打开'+(VP.it&&VP.it.music&&VP.it.music!=='原声'&&!VP.it.clips?' · 配乐为本机生成的氛围音':''),1200)}
/* ---- feed ---- */
function vFeedIds(){const so=S.L.so;const all=S.L.videos.filter(visible);const c=ZV.cat;let L;
 if(c==='关注')L=all.filter(v=>isFol(ik(v))).sort((a,b)=>b.ts-a.ts);else if(c==='热门')L=all.slice().sort((a,b)=>(b.likes+cmtN(b)*30+b.shares*10)-(a.likes+cmtN(a)*30+a.shares*10));
 else if(c==='附近')L=all.filter(v=>v.loc).sort((a,b)=>b.ts-a.ts);else if(c==='推荐')L=rank(all,'v');else L=rank(all.filter(v=>v.cat===c),'v');return L.map(v=>v.id)}
function vOrder(force){ZV.ord=ZV.ord||{};if(force||!ZV.ord[ZV.cat]){ZV.ord[ZV.cat]=vFeedIds()}else{const cur=vFeedIds();const o=ZV.ord[ZV.cat].filter(id=>cur.includes(id));cur.forEach(id=>{if(!o.includes(id))o.push(id)});ZV.ord[ZV.cat]=o}return ZV.ord[ZV.cat]}
function vDate(ts){const d=new Date(ts);return Date.now()-ts<864e5*7?ago(ts):(d.getMonth()+1)+'月'+d.getDate()+'日'}
function vCardHTML(v){const k=ik(v);const fol=isFol(k);return `<div class="zv-card" data-id="${v.id}"><div class="zv-stage photo" data-stage style="${bg(v.cover||v.pic)}"></div><div class="zv-ov" data-ov></div><div class="zv-shade"></div><div class="zv-tap" data-tap></div><div class="zv-err" data-err></div><div class="zv-pp">${I('play','fill:#fff;stroke:none;width:56px;height:56px')}</div>
 <div class="zv-rail"><div class="zv-av" data-av>${mono(kMono(k),'zv-avm')}${k!=='me'&&!fol?`<i data-fo>${I('plus','stroke:#fff;width:11px;height:11px;stroke-width:2.4')}</i>`:''}</div>
 <div data-like class="${v.liked?'on':''}">${I('heart')}<span>${knum(v.likes+(v.liked?1:0))}</span></div><div data-cmt>${I('cmt')}<span>${knum(cmtN(v))}</span></div><div data-save class="${isSaved('v',v.id)?'on':''}">${I('bmk')}<span>${knum(v.saves)}</span></div><div data-share>${I('share')}<span>${knum(v.shares)||'分享'}</span></div><div data-mus class="zv-disc"><div class="photo" style="${bg(v.cover||v.pic)}"></div></div></div>
 <div class="zv-info"><b data-au>@${esc(kShown(k))}</b><span class="zv-dt"> · ${vDate(v.ts)}${v.loc?' · '+esc(v.loc):''}</span>${v.title?`<div class="zv-tt">${esc(v.title)}</div>`:''}<div class="zv-cp">${esc(v.cap)}${v.tags.map(t=>` <i data-tag="${esc(t)}">#${esc(t)}</i>`).join('')}</div>${v.duet?`<div class="zv-cp">合拍 · 原视频 @${esc(kName(ik(itemBy('v',v.duet)||{cid:null,author:'?'})))}</div>`:''}<div class="zv-mu" data-mus2>♪ ${esc(v.music)}${v.music==='原声'?' · @'+esc(kName(k)):''}</div></div><div class="zv-prog"><i></i></div><div class="zv-seek" data-seekv></div></div>`}
function vUpd(card,v){const k=ik(v);const r=$('.zv-rail',card);if(!r)return;$('[data-like]',r).className=v.liked?'on':'';$('[data-like] span',r).textContent=knum(v.likes+(v.liked?1:0));$('[data-cmt] span',r).textContent=knum(cmtN(v));const sv=$('[data-save]',r);sv.className=isSaved('v',v.id)?'on':'';$('span',sv).textContent=knum(v.saves);$('[data-share] span',r).textContent=knum(v.shares)||'分享';const fo=$('[data-fo]',r);if(fo&&isFol(k))fo.remove()}
function heartBurst(card,x,y){const h=el(`<div class="zv-burst" style="left:${x}px;top:${y}px">${I('heart','fill:#fff;stroke:none;width:90px;height:90px')}</div>`);card.appendChild(h);setTimeout(()=>h.remove(),800)}
function vLike(v,card,force){if(force&&v.liked)return;v.liked=!v.liked;if(v.liked){learn(v,'v',2);learnK(ik(v),.5)}save();if(card)vUpd(card,v)}
function vFeedBind(E,ids){const feed=$('[data-feed]',E);if(!feed)return;
 $$('.zv-card',feed).forEach(card=>{const v=S.L.videos.find(x=>x.id===card.dataset.id);if(!v)return;const k=ik(v);
  $('[data-like]',card).onclick=()=>vLike(v,card);$('[data-cmt]',card).onclick=()=>vCmtSheet(v,card);$('[data-save]',card).onclick=()=>saveTo('v',v,()=>vUpd(card,v));$('[data-share]',card).onclick=()=>shareSheet('v',v);
  $('[data-av]',card).onclick=e=>{if(e.target.closest('[data-fo]')){toggleFol(k);vUpd(card,v);return}openProfile(k,'v')};$('[data-au]',card).onclick=()=>openProfile(k,'v');
  $('[data-mus]',card).onclick=$('[data-mus2]',card).onclick=()=>vMusic(v.music);$$('[data-tag]',card).forEach(t=>t.onclick=()=>openTopic(t.dataset.tag,'v'));
  const tap=$('[data-tap]',card);let x0=0,y0=0,t0=0,seek=false,lp=null,lpd=false,st=0,lastTap=0,stm=null;
  tap.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY;seek=false;lpd=false;st=VP.it===v?VP.t:0;clearTimeout(lp);lp=setTimeout(()=>{lpd=true;navigator.vibrate&&navigator.vibrate(8);vLongMenu(v,card)},520)});
  tap.addEventListener('pointermove',e=>{const dx=e.clientX-x0,dy=e.clientY-y0;if(Math.abs(dy)>10&&!seek){clearTimeout(lp)}if(!seek&&Math.abs(dx)>14&&Math.abs(dx)>Math.abs(dy)*1.3){seek=true;clearTimeout(lp)}
   if(seek&&VP.it===v){const t=st+dx/card.clientWidth*VP.dur;vpSeek(t);const sk=$('[data-seekv]',card);sk.textContent=mmss(Math.round(VP.t))+' / '+mmss(Math.round(VP.dur));sk.classList.add('on')}});
  const up=e=>{clearTimeout(lp);$('[data-seekv]',card).classList.remove('on');if(seek||lpd){seek=false;return}if(Math.hypot(e.clientX-x0,e.clientY-y0)>10)return;const now=Date.now();
   if(now-lastTap<300){clearTimeout(stm);lastTap=0;const r=card.getBoundingClientRect();heartBurst(card,e.clientX-r.left,e.clientY-r.top);vLike(v,card,true)}else{lastTap=now;stm=setTimeout(()=>{if(VP.it!==v)vpMount(card,v);else vpToggle()},300)}};
  tap.addEventListener('pointerup',up);tap.addEventListener('pointercancel',()=>{clearTimeout(lp);seek=false});tap.addEventListener('contextmenu',e=>e.preventDefault())});
 let sT;feed.onscroll=()=>{clearTimeout(sT);sT=setTimeout(()=>vActivate(E),110)};}
function vActivate(E){const feed=$('[data-feed]',E);if(!feed)return;const h=feed.clientHeight||1;const i=Math.round(feed.scrollTop/h);const cards=$$('.zv-card',feed);const card=cards[i];if(!card)return;
 const v=S.L.videos.find(x=>x.id===card.dataset.id);if(!v)return;E._cur=v.id;if(feed===$('[data-feed]',stack[0]&&stack[0].el))ZV.cur=v.id;if(VP.it!==v||VP.card!==card)vpMount(card,v);
 if(i>=cards.length-2&&feed.dataset.more&&!busy.video&&apiReady()&&!E._asked){E._asked=1;genVideos(true)}}
function vFeedHTML(ids,emptyHTML){const vs=ids.map(id=>S.L.videos.find(v=>v.id===id)).filter(Boolean);return `<div class="zv-feed" data-feed data-sc ${ZV.clear?'data-clear':''}>${vs.length?vs.map(vCardHTML).join(''):emptyHTML||''}</div>`}
function vTabs(dark){const un=vnUnread();return `<div class="zv-nav ${dark?'dk':''}">${[['home','首页'],['disc','发现'],['add',''],['msg','消息'],['me','我的']].map(t=>t[0]==='add'?`<div data-vb="add"><span class="zv-plus">${I('plus','width:18px;height:18px')}</span></div>`:`<div data-vb="${t[0]}" class="${ZV.tab===t[0]?'on':''}">${t[1]}${t[0]==='msg'&&un?`<em>${un>99?'99+':un}</em>`:''}</div>`).join('')}</div>`}
function vBindTabs(E){$$('[data-vb]',E).forEach(b=>b.onclick=()=>{const t=b.dataset.vb;if(t==='add'){vPublish();return}if(t===ZV.tab&&t==='home'){ZV.ord=null;E._sig='';}ZV.tab=t;refreshLife()})}
function openVideo(){ZV.tab=ZV.tab||'home';vnTick();lifeOpen(rV)}
function rV(E,p){if(ZV.tab!=='home'){if(VP.card&&E.contains(VP.card))vpStop();E._sig=''}({home:rVHome,disc:rVDisc,msg:rVMsg,me:rVMe})[ZV.tab](E,p)}
function rVHome(E){const ids=vOrder(false);const sig='h|'+ZV.cat+'|'+ids.join(',')+'|'+ZV.clear+'|'+(busy.video?1:0);
 if(E._sig===sig&&$('[data-feed]',E)){$$('.zv-card',E).forEach(c=>{const v=S.L.videos.find(x=>x.id===c.dataset.id);if(v)vUpd(c,v)});const n=$('.zv-nav',E);if(n){n.outerHTML=vTabs(true);vBindTabs(E)}if(!VP.card||!E.contains(VP.card))setTimeout(()=>vActivate(E),30);return}
 E._sig=sig;E.classList.add('zv-dark');
 E.innerHTML=`${SB().replace('class="sb"','class="sb zv-sbw"')}<div class="zv-top"><div class="ib" data-closeapp>${I('back','stroke:#fff')}</div><div class="zv-cats" data-sc>${VTABS.map(c=>`<span class="${ZV.cat===c?'on':''}" data-cat="${c}">${c}</span>`).join('')}</div><div class="ib" data-srch>${I('search','stroke:#fff')}</div></div>
 <div class="zv-tools"><div class="ib" data-vol>${I(ZV.mute?'volx':'vol','stroke:#fff')}</div><div class="ib" data-more>${I('more','stroke:#fff;stroke-width:3')}</div></div>
 ${vFeedHTML(ids,`<div class="zv-empty"><div class="ns">${ZV.cat==='关注'?'还没有关注的人发视频。':ZV.cat==='附近'?'附近还没有视频。':'这里还没有视频。'}</div><div class="lebt">${apiReady()?`<div class="btn o s zv-ob" data-gen>${busy.video?'生成中…':'刷几条新视频'}</div>`:''}<div class="btn o s zv-ob" data-allc>看看推荐</div></div></div>`)}${vTabs(true)}`;
 const f=$('[data-feed]',E);if(f){f.classList.add('wn');if(ZV.cat==='推荐')f.dataset.more=1}
 on(E,'[data-closeapp]',()=>{vpStop();closeApp()});on(E,'[data-srch]',()=>vSearch(''));on(E,'[data-vol]',vpMute);on(E,'[data-more]',()=>vPlayMenu(VP.it,VP.card));on(E,'[data-gen]',()=>genVideos());on(E,'[data-allc]',()=>{ZV.cat='推荐';refreshLife()});
 $$('[data-cat]',E).forEach(c=>c.onclick=()=>{ZV.cat=c.dataset.cat;vpStop();refreshLife();const f=$('[data-feed]',E);if(f)f.scrollTop=0});
 vBindTabs(E);vFeedBind(E,ids);
 const fe=$('[data-feed]',E);if(fe&&ZV.cur){const i=ids.indexOf(ZV.cur);if(i>0)requestAnimationFrame(()=>{fe.scrollTop=i*fe.clientHeight})}setTimeout(()=>vActivate(E),60);
 const cs=$('.zv-cats .on',E);if(cs)cs.scrollIntoView({inline:'center',block:'nearest'})}
function openVPlayer(id,ids,title){if(!ids){const v=S.L.videos.find(x=>x.id===id);if(!v){toast('视频不存在或已删除');return}ids=[id]}
 lifePush(E=>{E.classList.add('zv-dark');if(E._sig===ids.join()&&$('[data-feed]',E)){$$('.zv-card',E).forEach(c=>{const v=S.L.videos.find(x=>x.id===c.dataset.id);if(v)vUpd(c,v)});if(!VP.card||!E.contains(VP.card))setTimeout(()=>vActivate(E),30);return}E._sig=ids.join();
  E.innerHTML=`${SB().replace('class="sb"','class="sb zv-sbw"')}<div class="zv-top"><div class="ib" data-back>${I('back','stroke:#fff')}</div><div class="zv-ptt">${esc(title||'')}</div><div class="ib" data-vol>${I(ZV.mute?'volx':'vol','stroke:#fff')}</div><div class="ib" data-more>${I('more','stroke:#fff;stroke-width:3')}</div></div>${vFeedHTML(ids,'<div class="zv-empty"><div class="ns">视频不存在。</div></div>')}`;
  on(E,'[data-back]',()=>{vpStop();pop()});on(E,'[data-vol]',vpMute);on(E,'[data-more]',()=>vPlayMenu(VP.it,VP.card));vFeedBind(E,ids);
  const fe=$('[data-feed]',E);const i=Math.max(0,ids.indexOf(id));requestAnimationFrame(()=>{fe.scrollTop=i*fe.clientHeight;setTimeout(()=>vActivate(E),60)})},{onpop:()=>vpStop()})}
function vLongMenu(v,card){const a=[{t:'倍速播放 · 当前 '+ZV.speed+'x',ic:'clock',fn:vSpeed},{t:'不感兴趣',ic:'ban',fn:()=>vNotInt(v,card)},{t:S.L.so.later.includes(v.id)?'移出稍后观看':'稍后观看',ic:'later',fn:()=>{const L=S.L.so;L.later=L.later.includes(v.id)?L.later.filter(x=>x!==v.id):[v.id,...L.later];save();toast(L.later.includes(v.id)?'已加入稍后观看':'已移出',900)}},{t:'收藏到收藏夹',ic:'bmk',fn:()=>saveTo('v',v,()=>vUpd(card,v))},{t:ZV.clear?'退出清屏':'清屏观看',ic:'eye',fn:()=>{ZV.clear=!ZV.clear;$$('[data-feed]').forEach(f=>f.toggleAttribute('data-clear',ZV.clear))}},{t:'保存到相册',ic:'down',fn:()=>downloadItem('v',v)},{t:'举报',ic:'flag',fn:()=>reportSheet('视频',v.id,'video')}];
 if(ik(v)==='me')a.push({t:'删除作品',ic:'trash',dz:true,fn:()=>vDelete(v)});actions(a,v.title||v.cap)}
function vNotInt(v,card){actions([{t:'不想看这条',ic:'ban',fn:()=>{notInt(v,'v');vSkip(card)}},{t:'减少「'+v.cat+'」推荐',ic:'minus',fn:()=>{notInt(v,'v','cat');vSkip(card)}},{t:'屏蔽「'+v.cat+'」分类',ic:'ban',fn:()=>{const so=S.L.so;if(!so.bcat.includes(v.cat))so.bcat.push(v.cat);save();toast('已屏蔽「'+v.cat+'」，可在 我的 → 设置 恢复',1600);vSkip(card)}},{t:'不看 @'+kName(ik(v)),ic:'user',fn:()=>{muteK(ik(v));vSkip(card)}}],'不感兴趣')}
function vSkip(card){if(!card)return;const f=card.parentNode;const nx=card.nextElementSibling;card.style.opacity=.2;setTimeout(()=>{if(VP.card===card)vpStop();card.remove();if(f)vActivate(f.closest('.push')||document)},250)}
function vSpeed(){actions([.5,.75,1,1.25,1.5,2,3].map(s=>({t:s+'x'+(s===ZV.speed?' · 当前':''),fn:()=>{ZV.speed=s;if(VP.vid&&VP.it)VP.vid.playbackRate=vRate(VP.it);toast('倍速 '+s+'x',800)}})),'倍速')}
function vPlayMenu(v,card){actions([{t:'清晰度 · '+ZV.q,ic:'hd',fn:()=>actions(['自动','1080P','720P','480P'].map(q=>({t:q+(q===ZV.q?' · 当前':''),fn:()=>{ZV.q=q;toast('已切换到 '+q+(q==='自动'?'':'（本地播放，画质不变）'),1400)}})),'清晰度')},{t:'倍速 · '+ZV.speed+'x',ic:'clock',fn:vSpeed},{t:ZV.subs?'关闭字幕':'打开字幕',ic:'sub',fn:()=>{ZV.subs=!ZV.subs;toast(ZV.subs?'字幕已打开':'字幕已关闭',800)}},{t:'横屏观看',ic:'land',fn:()=>v&&vLand(v)},{t:'查看封面',ic:'img',fn:()=>v&&viewImg(pic(v.cover||v.pic))},{t:ZV.clear?'退出清屏':'清屏',ic:'eye',fn:()=>{ZV.clear=!ZV.clear;$$('[data-feed]').forEach(f=>f.toggleAttribute('data-clear',ZV.clear))}},{t:'稍后观看列表',ic:'later',fn:()=>vListPage('稍后观看',S.L.so.later)},{t:'观看历史',ic:'hist',fn:vHistory}],'播放设置')}
function vLand(v){const t=VP.it===v?VP.t:0;const s=el(`<div class="zv-land"><div class="zv-lr"><div class="zv-card" data-id="${v.id}"><div class="zv-stage photo" data-stage style="${bg(v.cover||v.pic)}"></div><div class="zv-ov" data-ov></div><div class="zv-err" data-err></div><div class="zv-tap" data-tap></div><div class="zv-prog"><i></i></div></div></div><div class="ib zv-lx" data-x>${I('x','stroke:#fff')}</div></div>`);P.appendChild(s);const card=$('.zv-card',s);
 const prev={card:VP.card,it:VP.it};const fake={el:s};stack.push(fake);vpMount(card,v,{t});$('[data-tap]',card).onclick=vpToggle;$('[data-x]',s).onclick=()=>{const tt=VP.t;vpStop();stack.splice(stack.indexOf(fake),1);s.remove();if(prev.card&&prev.card.isConnected)vpMount(prev.card,prev.it,{t:tt})}}
function vDelete(v){confirmSheet('delete','删除这条作品？','删除后无法恢复，评论和数据也会一起删除。','删除',()=>{if(VP.it===v)vpStop();S.L.videos=S.L.videos.filter(x=>x!==v);(v.clips||[]).forEach(c=>{if(!S.L.videos.some(o=>(o.clips||[]).some(x=>x.k===c.k)))VDB.del(c.k)});unsave('v',v.id);save();refreshLife();toast('已删除',900)})}
async function genVideos(auto){const j=await gen('video',`为 ZOLIE VIDEO 生成 4 条短视频（画面只拍风景、物品、街道、食物、动物，不出现人脸），一部分是上面角色发的，其余是陌生博主（起自然的昵称）。分类从 ${VCATS.join('、')} 中选。返回 JSON 数组：{"who":"角色名或博主昵称","title":"标题 12 字内","cap":"文案一句","tags":["话题，2-4 字"],"cat":"分类","music":"配乐名，可以是 原声","pic":"配图名","likes":数字,"subs":["字幕 2-3 句"],"comments":[{"who":"名字","text":"评论"}]}`,{max:1800,needRoles:false,quiet:!!auto});
 const a=arr(j,'videos');if(!a||!a.length){if(!auto)toast('没有拿到新视频，网络或接口异常，可以稍后再刷',2000);return}const now=Date.now();
 const items=a.slice(0,6).map((x,i)=>{const c=roleBy(x.who);const dur=12+i*2;const sb=(Array.isArray(x.subs)?x.subs:[]).slice(0,4).map(t=>str(t,30));const v=vNorm({id:uid(),cid:c?c.id:null,author:c?c.name:(str(x.who,16)||NICKS[i]),title:str(x.title,24),cap:str(x.cap,120),tags:(Array.isArray(x.tags)?x.tags:[]).map(t=>str(t,8).replace(/^#/,'')).filter(Boolean).slice(0,3),cat:VCATS.includes(x.cat)?x.cat:'生活',music:str(x.music,30)||'原声',pic:bpic(x.pic,x.cap),likes:Math.max(0,Math.round(+x.likes||0)),ts:now-i*6e5,dur});
  v.subs=sb.map((t,j)=>({s:j*dur/sb.length,e:(j+1)*dur/sb.length,t}));v.comments=cmts(x.comments,6).map(cm=>cNorm({who:cm.who,text:cm.text}));if(!c)sInfo(v.author);return v});
 S.L.videos=items.concat(S.L.videos).slice(0,160);save();if(ZV.ord&&ZV.ord[ZV.cat])items.forEach(v=>ZV.ord[ZV.cat].push(v.id));refreshLife();if(!auto)toast('刷到 '+items.length+' 条新视频',1400)}
/* ---- comments sheet ---- */
function vCmtSheet(v,card){const o={sort:'hot',q:'',open:new Set()};const s=openSheet(`<div class="sh zs-ch"><div class="cap" data-n></div><div class="zs-sort"><span data-s="hot">热门</span><span data-s="new">最新</span><span data-q>${I('search','width:15px;height:15px')}</span></div></div><div class="zs-cq" data-qb style="display:none"><input data-qi placeholder="搜索评论" enterkeyhint="search"></div><div class="sc pad24" data-cmlist></div><div class="ft"><div class="zs-cin" data-in>${v.allow.cmt?'说点什么…':'作者关闭了评论'}</div><div class="ib" data-emo2>${I('smile')}</div><div class="ib" data-im>${I('img')}</div></div>`);s.classList.add('zs-tall');
 const L=$('[data-cmlist]',s);L._o=o;const re=()=>{$('[data-n]',s).textContent=cmtN(v)+' 条评论';$$('[data-s]',s).forEach(x=>x.classList.toggle('on',x.dataset.s===o.sort));L.innerHTML=cmtHTML(v,o);cmtBind(L,v,'v',re);if(card)vUpd(card,v)};L._re=re;re();
 $$('[data-s]',s).forEach(x=>x.onclick=()=>{o.sort=x.dataset.s;re()});$('[data-q]',s).onclick=()=>{const b=$('[data-qb]',s);b.style.display=b.style.display?'':'none';$('[data-qi]',s).focus()};
 $('[data-qi]',s).oninput=e=>{o.q=e.target.value.trim();re()};$('[data-in]',s).onclick=$('[data-emo2]',s).onclick=$('[data-im]',s).onclick=()=>cmCompose(v,'v',null,'',re)}
/* ---- discover ---- */
function rVDisc(E){const so=S.L.so;const all=S.L.videos.filter(visible);const tagc={};all.forEach(v=>v.tags.forEach(t=>tagc[t]=(tagc[t]||0)+1+v.likes/5000));so.topics.forEach(t=>{if(t.st==='ok')tagc[t.name]=(tagc[t.name]||0)+t.bp/2000});
 const hot=Object.keys(tagc).sort((a,b)=>tagc[b]-tagc[a]).slice(0,10);const top=all.slice().sort((a,b)=>b.likes-a.likes).slice(0,10);const mus=MUS.slice(1).map(m=>[m,all.filter(v=>v.music===m.name).length]).sort((a,b)=>b[1]-a[1]).slice(0,6);E.classList.remove('zv-dark');
 E.innerHTML=`${SB()}<div class="zv-wh"><div class="ib" data-closeapp>${I('back')}</div><div class="search zv-sb" data-srch>${I('search')}<span class="g">搜索视频、用户、话题、音乐</span></div></div><div class="scroll" data-sc style="flex:1">
 <div class="qsec"><b>热门话题</b><span data-tps>话题广场</span></div><div class="zv-hot">${hot.map((t,i)=>`<div data-tag="${esc(t)}"><em>${i+1}</em><b>#${esc(t)}</b><span>${knum(Math.round(tagc[t]*1300))} 热度</span></div>`).join('')}</div>
 <div class="qsec"><b>分类</b></div><div class="zv-catg">${VCATS.map(c=>{const v=all.find(x=>x.cat===c);return `<div data-c="${c}"><div class="photo" style="${v?bg(v.cover||v.pic):''}"></div><span>${c}</span></div>`}).join('')}</div>
 <div class="qsec"><b>热榜</b><span>按点赞与互动</span></div>${top.map((v,i)=>`<div class="zv-rank" data-v="${v.id}"><em>${i+1}</em><div class="photo" style="${bg(v.cover||v.pic)}"></div><div class="mt"><b>${esc(v.title||v.cap)}</b><span>@${esc(kShown(ik(v)))} · ${knum(v.likes)} 赞</span></div></div>`).join('')}
 <div class="qsec"><b>热门音乐</b></div><div class="zv-mus">${mus.map(([m,n])=>`<div data-m="${esc(m.name)}">${I('disc')}<b>${esc(m.name)}</b><span>${esc(m.by)} · ${n} 个视频</span></div>`).join('')}</div><div class="lend"></div></div>${vTabs(false)}`;
 on(E,'[data-closeapp]',closeApp);on(E,'[data-srch]',()=>vSearch(''));on(E,'[data-tps]',()=>openTopics('v'));vBindTabs(E);
 $$('[data-tag]',E).forEach(t=>t.onclick=()=>openTopic(t.dataset.tag,'v'));$$('[data-c]',E).forEach(c=>c.onclick=()=>{ZV.cat=c.dataset.c;ZV.tab='home';refreshLife()});
 $$('[data-v]',E).forEach(r=>r.onclick=()=>openVPlayer(r.dataset.v,top.map(v=>v.id),'热榜'));$$('[data-m]',E).forEach(r=>r.onclick=()=>vMusic(r.dataset.m))}
function vSearch(q0){let q=q0||'',tab='v';lifePush(E=>{const so=S.L.so;const all=S.L.videos.filter(visible);const ql=q.toLowerCase();
 const vs=q?all.filter(v=>(v.title+v.cap+v.tags.join(' ')+kName(ik(v))+v.music).toLowerCase().includes(ql)):[];const us=q?[...new Set(all.map(ik).concat(Object.keys(so.str).map(n=>'s:'+n)).concat(roles().map(r=>r.id)))].filter(k=>kName(k).toLowerCase().includes(ql)):[];
 const tps=q?[...new Set(all.flatMap(v=>v.tags).concat(so.topics.filter(t=>t.st==='ok').map(t=>t.name)))].filter(t=>t.includes(q)):[];const ms=q?MUS.filter(m=>m.name.toLowerCase().includes(ql)):[];
 E.innerHTML=`${SB()}<div class="zv-wh"><div class="ib" data-back>${I('back')}</div><div class="search zv-sb">${I('search')}<input data-q value="${esc(q)}" placeholder="搜索视频、用户、话题、音乐" enterkeyhint="search"></div></div>
 ${q?`<div class="seg ul">${[['v','视频 '+vs.length],['u','用户 '+us.length],['t','话题 '+tps.length],['m','音乐 '+ms.length]].map(t=>`<span class="${tab===t[0]?'on':''}" data-t="${t[0]}">${t[1]}</span>`).join('')}</div>`:''}
 <div class="scroll" data-sc style="flex:1">${!q?`<div class="qsec"><b>搜索历史</b>${so.sq.length?'<span data-clr>清除</span>':''}</div><div class="chips" style="flex-wrap:wrap">${so.sq.map(s=>`<span class="chip" data-h="${esc(s)}">${esc(s)}</span>`).join('')||'<span class="g" style="font-size:12.5px">还没有搜索过。</span>'}</div><div class="qsec"><b>猜你想搜</b></div><div class="chips" style="flex-wrap:wrap">${['猫','日落','拉面','穿搭','冷知识','书店','黑胶','雪'].map(s=>`<span class="chip" data-h="${s}">${s}</span>`).join('')}</div>`:
 tab==='v'?(vs.length?`<div class="zv-grid">${vs.map(v=>`<div class="photo" data-v="${v.id}" style="${bg(v.cover||v.pic)}"><span>${esc(v.title||v.cap)}</span></div>`).join('')}</div>`:`<div class="empty"><div class="ns">没有找到相关视频。</div>${apiReady()?'<div class="lebt"><div class="btn d s" data-gen>生成相关视频</div></div>':''}</div>`)
 :tab==='u'?us.map(k=>`<div class="zs-urow" data-u="${esc(k)}">${mono(kMono(k),'av')}<div class="mt"><b>${esc(kShown(k))}</b><span>${esc(kInfo(k).bio||'')} · 粉丝 ${knum(kInfo(k).fans)}</span></div><div class="btn s ${isFol(k)?'o':'d'}" data-f="${esc(k)}">${isFol(k)?'已关注':'关注'}</div></div>`).join('')||'<div class="empty"><div class="ns">没有找到用户。</div></div>'
 :tab==='t'?tps.map(t=>`<div class="kv" data-tag="${esc(t)}"><span>#${esc(t)}</span><span>${all.filter(v=>v.tags.includes(t)).length} 个视频</span></div>`).join('')||'<div class="empty"><div class="ns">没有找到话题。</div></div>'
 :ms.map(m=>`<div class="kv" data-m="${esc(m.name)}"><span>♪ ${esc(m.name)}</span><span>${esc(m.by)}</span></div>`).join('')||'<div class="empty"><div class="ns">没有找到音乐。</div></div>'}<div class="lend"></div></div>`;
 bindHead(E);const qi=$('[data-q]',E);qi.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){q=qi.value.trim();if(q){so.sq=[q,...so.sq.filter(x=>x!==q)].slice(0,12);save()}refreshLife()}};if(!q)setTimeout(()=>qi.focus(),350);
 on(E,'[data-clr]',()=>{so.sq=[];save();refreshLife()});$$('[data-h]',E).forEach(c=>c.onclick=()=>{q=c.dataset.h;so.sq=[q,...so.sq.filter(x=>x!==q)].slice(0,12);save();refreshLife()});$$('[data-t]',E).forEach(t=>t.onclick=()=>{tab=t.dataset.t;refreshLife()});
 $$('[data-v]',E).forEach(d=>d.onclick=()=>openVPlayer(d.dataset.v,vs.map(v=>v.id),'搜索 · '+q));$$('[data-u]',E).forEach(r=>r.onclick=e=>{if(e.target.closest('[data-f]')){toggleFol(r.dataset.u);refreshLife();return}openProfile(r.dataset.u,'v')});
 $$('[data-tag]',E).forEach(r=>r.onclick=()=>openTopic(r.dataset.tag,'v'));$$('[data-m]',E).forEach(r=>r.onclick=()=>vMusic(r.dataset.m));on(E,'[data-gen]',()=>{so.sq=[q,...so.sq.filter(x=>x!==q)];genVideos()})})}
function vMusic(name){lifePush(E=>{const m=musBy(name)||{name,by:'用户上传'};const vs=S.L.videos.filter(v=>visible(v)&&v.music===name);
 E.innerHTML=subHead('sound')+`<div class="scroll" data-sc style="flex:1"><div class="zv-mh"><div class="zv-mdisc">${I('disc','width:40px;height:40px')}</div><div><div class="ns" style="font-size:24px">${esc(name)}</div><div class="g" style="font-size:12.5px;margin-top:6px">${esc(m.by||'')} · ${vs.length} 个视频在用</div><div style="display:flex;gap:8px;margin-top:12px"><div class="btn o s" data-try>${AMB.cur===name?'停止试听':'试听'}</div><div class="btn d s" data-use>用这个声音拍</div></div></div></div>
 ${vs.length?`<div class="zv-grid">${vs.map(v=>`<div class="photo" data-v="${v.id}" style="${bg(v.cover||v.pic)}"><span>${I('heart','stroke:#fff;width:11px;height:11px')} ${knum(v.likes)}</span></div>`).join('')}</div>`:'<div class="empty"><div class="ns">还没有视频用这个声音。</div></div>'}<div class="lend"></div></div>`;
 bindHead(E);on(E,'[data-try]',()=>{if(AMB.cur===name)AMB.stop();else{if(name==='原声'){toast('原声跟随视频播放');return}AMB.start(name,70,true)}refreshLife()});on(E,'[data-use]',()=>{AMB.stop();vPublish({music:name})});
 $$('[data-v]',E).forEach(d=>d.onclick=()=>openVPlayer(d.dataset.v,vs.map(v=>v.id),'♪ '+name))},{onpop:()=>AMB.stop()})}
function vListPage(title,ids){openVPlayerGrid(title,()=>ids.filter(id=>S.L.videos.some(v=>v.id===id)))}
function openVPlayerGrid(title,getIds,extra){lifePush(E=>{const ids=getIds();E.innerHTML=subHead(title,extra?`<div class="tbt" data-ex>${extra.t}</div>`:'')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">${esc(title)}</div></div>${ids.length?`<div class="zv-grid">${ids.map(id=>{const v=S.L.videos.find(x=>x.id===id);return `<div class="photo" data-v="${id}" style="${bg(v.cover||v.pic)}"><span>${esc(v.title||v.cap)}</span></div>`}).join('')}</div>`:'<div class="empty"><div class="ns">这里还是空的。</div></div>'}<div class="lend"></div></div>`;
 bindHead(E);if(extra)on(E,'[data-ex]',extra.fn);$$('[data-v]',E).forEach(d=>d.onclick=()=>openVPlayer(d.dataset.v,ids,title))})}
function vHistory(){openVPlayerGrid('观看历史',()=>S.L.so.hist.filter(h=>h.t==='v'&&S.L.videos.some(v=>v.id===h.id)).map(h=>h.id),{t:'清除',fn:()=>confirmSheet('history','清除观看历史？','只清除视频的观看记录。','清除',()=>{S.L.so.hist=S.L.so.hist.filter(h=>h.t!=='v');save();refreshLife()})})}
/* ---- message / me tabs ---- */
function rVMsg(E){E.classList.remove('zv-dark');vnCenter(E,'video');E.insertAdjacentHTML('beforeend',vTabs(false));vBindTabs(E)}
function rVMe(E){E.classList.remove('zv-dark');profileBody(E,'me','v',true);E.insertAdjacentHTML('beforeend',vTabs(false));vBindTabs(E)}
/* ---- publish ---- */
function vNewDraft(p){p=p||{};return Object.assign({id:uid(),clips:null,pics:null,cover:'',title:'',cap:'',tags:[],loc:'',at:[],music:'原声',cat:'生活',vis:'all',allow:{cmt:1,dl:1,fwd:1,duet:1},schedAt:0,ed:defEd(),subs:[],dur:12},p,{ed:Object.assign(defEd(),p.ed||{})})}
function vPublish(preset,fromDraft){const D=fromDraft?JSON.parse(JSON.stringify(fromDraft.d)):vNewDraft(preset);if(preset&&preset.replyTo){D.replyTo=preset.replyTo;D.cap=D.cap||'回复 @'+preset.replyTo.who+'：'+preset.replyTo.text}if(fromDraft)D._draft=fromDraft.id;vpStop();
 let up=null;lifePush(E=>{const so=S.L.so;const has=(D.clips&&D.clips.length)||(D.pics&&D.pics.length);const lim=limited();
 E.innerHTML=subHead('new video',`<div class="tbt" data-dr>存草稿</div>`)+`<div class="scroll" data-sc style="flex:1"><div class="pad24">${lim?`<div class="zs-warn">${I('shield')}<div><b>账号受限</b><span>多次发布违规内容，${new Date(so.lim).toLocaleString('zh-CN',{hour12:false})} 前不能发布。可以先存草稿。</span></div></div>`:''}
 ${D.replyTo?`<div class="zs-note">视频回复评论：「${esc(D.replyTo.text)}」</div>`:''}${D.duet?`<div class="zs-note">合拍 · 原视频「${esc((itemBy('v',D.duet)||{}).title||'')}」</div>`:''}${D.fromNote?'<div class="zs-note">由笔记生成的图文视频 · 会自动关联原笔记</div>':''}
 ${has?`<div class="zv-pv"><div class="photo zv-pvc" style="${bg(D.cover||(D.pics&&D.pics[0])||'')}">${D.cover||D.pics?'':I('video','stroke:#fff;width:30px;height:30px')}<span>${D.clips?D.clips.length+' 段 · ':D.pics.length+' 张图 · '}${mmss(Math.round(D.clips?D.clips.reduce((n,c)=>n+c.e-c.s,0):D.dur))}</span></div><div class="zv-pva"><div class="btn d s" data-ed>${I('cut','stroke:#fff;width:14px;height:14px')} 剪辑与美化</div><div class="btn o s" data-cov>选封面</div><div class="btn o s" data-re>重新选择</div></div></div>${up?`<div class="zs-up"><i style="width:${up.p}%"></i></div><div class="g zs-upt">${esc(up.t)}</div>`:''}`:
 `<div class="zv-src">${[['cam','camera','拍摄'],['up','video','上传视频'],['img','img','图片做视频'],['lib','grid','素材库']].map(o=>`<div data-src="${o[0]}">${I(o[1])}<span>${o[2]}</span></div>`).join('')}</div>${up&&up.err?`<div class="zs-err">${I('info')}<div><b>上传失败</b><span>${esc(up.err)}</span></div></div>`:''}`}
 <div class="fld"><label>标题</label><input data-k="title" value="${esc(D.title)}" placeholder="给视频起个标题" maxlength="30"></div><div class="fld"><label>描述</label><textarea data-k="cap" rows="3" placeholder="说说这条视频…">${esc(D.cap)}</textarea></div>
 <div class="kv" data-tp><span>话题</span><span>${D.tags.map(t=>'#'+esc(t)).join(' ')||'添加话题'}</span></div><div class="kv" data-loc><span>地点</span><span>${esc(D.loc||'不显示')}</span></div><div class="kv" data-at><span>@好友</span><span>${D.at.map(id=>'@'+esc(kName(id))).join(' ')||'提醒谁看'}</span></div>
 <div class="kv" data-mu><span>背景音乐</span><span>♪ ${esc(D.music)}</span></div><div class="kv" data-cat><span>分类</span><span>${esc(D.cat)}</span></div><div class="kv" data-vis><span>谁可以看</span><span>${({all:'所有人',fans:'仅关注者',friends:'仅好友（互关）',me:'仅自己'})[D.vis]}</span></div>
 ${[['cmt','允许评论'],['dl','允许下载'],['fwd','允许转发'],['duet','允许合拍']].map(([k,t])=>`<div class="kv" data-al="${k}"><span>${t}</span><span class="zs-sw ${D.allow[k]?'on':''}"><i></i></span></div>`).join('')}
 <div class="kv" data-sch><span>定时发布</span><span>${D.schedAt?new Date(D.schedAt).toLocaleString('zh-CN',{hour12:false,month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}):'立即发布'}</span></div>
 <div class="g" style="font-size:11.5px;line-height:1.7;margin-top:14px">发布后会先经过内容审核（本地关键词检测），通过后才会出现在推荐里。</div></div><div class="lend"></div></div>
 <div class="qibar"><div class="btn o" data-dr2 style="flex:1">存草稿</div><div class="btn d ${lim?'dis':''}" data-pub style="flex:2">${D.schedAt?'定时发布':'发布'}</div></div>`;
 bindHead(E);const keep=()=>$$('[data-k]',E).forEach(i=>D[i.dataset.k]=i.value.trim());$$('[data-k]',E).forEach(i=>i.oninput=()=>{D[i.dataset.k]=i.value});
 $$('[data-src]',E).forEach(b=>b.onclick=()=>{keep();const t=b.dataset.src;if(t==='cam')vCamera({draft:D,after:()=>refreshLife()});if(t==='up')vUpload(D,u=>{up=u;refreshLife()});if(t==='img')vPickImgs(D);if(t==='lib')vLib(D)});
 on(E,'[data-ed]',()=>{keep();vEditor(D)});on(E,'[data-cov]',()=>{keep();vCover(D)});on(E,'[data-re]',()=>{keep();D.clips=null;D.pics=null;D.cover='';up=null;refreshLife()});
 on(E,'[data-tp]',()=>{keep();pickTopics(D.tags,t=>{D.tags=t;refreshLife()})});on(E,'[data-loc]',()=>{keep();pickPlace(D.loc,p=>{D.loc=p;refreshLife()})});on(E,'[data-at]',()=>{keep();pickRoles(D.at,a=>{D.at=a;refreshLife()})});
 on(E,'[data-mu]',()=>{keep();pickMusic(D.music,m=>{D.music=m;refreshLife()})});on(E,'[data-cat]',()=>{keep();actions(VCATS.map(c=>({t:c,fn:()=>{D.cat=c;refreshLife()}})),'分类')});
 on(E,'[data-vis]',()=>{keep();actions([['all','所有人'],['fans','仅关注者'],['friends','仅好友（互关）'],['me','仅自己']].map(([k,t])=>({t,fn:()=>{D.vis=k;refreshLife()}})),'谁可以看')});
 $$('[data-al]',E).forEach(r=>r.onclick=()=>{keep();const k=r.dataset.al;D.allow[k]=D.allow[k]?0:1;refreshLife()});on(E,'[data-sch]',()=>{keep();pickTime(D.schedAt,t=>{D.schedAt=t;refreshLife()})});
 const dr=()=>{keep();vSaveDraft(D);pop();toast('已存入草稿箱',1100)};on(E,'[data-dr]',dr);on(E,'[data-dr2]',dr);
 on(E,'[data-pub]',()=>{keep();if(limited()){toast('账号受限中，暂时不能发布');return}if(!(D.clips&&D.clips.length)&&!(D.pics&&D.pics.length)){toast('先拍摄或选择视频');return}if(up&&up.p<100){toast('还在处理中，请稍等');return}vDoPublish(D)})},{onpop:()=>{}})}
function vSaveDraft(D){const so=S.L.so;const d=JSON.parse(JSON.stringify(D));const ex=so.drafts.find(x=>x.id===D._draft);if(ex){ex.d=d;ex.ts=Date.now()}else{const id=uid();D._draft=id;so.drafts.unshift({id,t:'v',d,ts:Date.now()})}save()}
function vDoPublish(D){const so=S.L.so;const v=vNorm({id:uid(),cid:'me',author:S.me.name,title:D.title,cap:D.cap,tags:D.tags.slice(),cat:D.cat,music:D.music,pic:D.cover||(D.pics?D.pics[0]:'b:paper'),cover:D.cover,pics:D.pics||[D.cover||'b:paper'],clips:D.clips,dur:D.clips?0:D.dur,ed:D.ed,subs:D.subs,loc:D.loc,at:D.at,vis:D.vis,allow:D.allow,schedAt:D.schedAt,likes:0,saves:0,shares:0,plays:0,comments:[],ts:Date.now(),duet:D.duet||'',fromNote:D.fromNote||'',shot:D.shot?1:0});
 if(v.clips)v.dur=vDur(v);v.st='';const ok=submitItem(v,'video',D.title+' '+D.cap+' '+D.tags.join(' ')+' '+(D.subs||[]).map(s=>s.t).join(' '));S.L.videos.unshift(v);
 if(D._draft)so.drafts=so.drafts.filter(x=>x.id!==D._draft);if(D.replyTo){const pv=S.L.videos.find(x=>x.id===D.replyTo.vid);const f=pv&&findCm(pv,D.replyTo.cid);if(f){f.c.rs=f.c.rs||[];(f.p||f.c).rs.push({id:uid(),who:S.me.name,k:'me',to:D.replyTo.who,text:'用视频回复了你',vref:v.id,likes:0,ts:Date.now()})}}
 if(D.fromNote){const n=S.L.xhs.find(x=>x.id===D.fromNote);if(n)n.toVideo=v.id}
 D.at.forEach(id=>{const c=C(id);if(c&&ok)setTimeout(()=>sendCard(id,{ic:'video',tag:'视频',title:v.title||v.cap||'一条视频',sub:'@了你 · ZOLIE VIDEO'},true),1200)});
 save();pop();if(D.clips||D.pics)addPhoto(v.pic,'me','video',v.title||v.cap);ZV.tab='me';refreshLife();toast(ok?(v.st==='sched'?'已设置定时发布':'已提交，审核中…'):'未通过审核，可在作品里申诉',1800)}
async function vUpload(D,cb){const f=await pickFile('video/*');if(!f)return;if(!/^video\//.test(f.type)&&!/\.(mp4|mov|m4v|webm)$/i.test(f.name)){cb({err:'请选择视频文件（mp4 / mov）。'});return}
 if(f.size>300*1024*1024){cb({err:'视频超过 300MB，手机浏览器存不下。可以先在相册里剪短一点。'});return}
 cb({p:10,t:'正在读取视频…'});const url=URL.createObjectURL(f);let dur=0,cover='';
 try{const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';v.src=url;await new Promise((r,j)=>{v.onloadedmetadata=r;v.onerror=()=>j(new Error('fmt'));setTimeout(()=>j(new Error('timeout')),10000)});dur=v.duration;if(!isFinite(dur)||dur<=0)dur=10;
  cb({p:40,t:'正在生成封面…'});await new Promise(r=>{v.onseeked=r;try{v.currentTime=Math.min(.5,dur/2)}catch(e){r()}setTimeout(r,2500)});
  try{const c=document.createElement('canvas');const s=Math.min(1,900/Math.max(v.videoWidth||1,v.videoHeight||1));c.width=Math.round((v.videoWidth||720)*s);c.height=Math.round((v.videoHeight||1280)*s);c.getContext('2d').drawImage(v,0,0,c.width,c.height);const d=c.toDataURL('image/jpeg',.82);if(d.length>2000){cover=await putImg(d);S.L.so.rat[cover]=c.width/c.height}}catch(e){}}
 catch(e){URL.revokeObjectURL(url);cb({err:e.message==='timeout'?'读取超时，这个视频可能太大或格式不支持。':'无法读取这个视频，格式可能不支持（建议 mp4 / mov）。'});return}
 cb({p:70,t:'正在保存到本机…'});const k='v'+uid();const ok=await VDB.put(k,f);URL.revokeObjectURL(url);if(!ok){cb({err:'本机存储空间不足，保存失败。可以清理一些照片或视频后再试。'});return}
 const ext=(f.name.split('.').pop()||'mp4').toLowerCase();D.clips=[{k,s:0,e:Math.round(dur*10)/10,dur,ext}];D.cover=cover||D.cover||'b:paper';D.pics=null;S.L.so.mat.vids=(S.L.so.mat.vids||[]);cb({p:100,t:'上传完成 · 已保存在本机'});setTimeout(()=>cb(null),1500)}
function vPickImgs(D){const i=document.createElement('input');i.type='file';i.accept='image/*';i.multiple=true;i.style.display='none';document.body.appendChild(i);
 i.onchange=async()=>{const fs=[...i.files].slice(0,12);i.remove();if(!fs.length)return;toast('正在处理图片…',1200);const ks=[];for(const f of fs){try{ks.push(await vImg(f,1200))}catch(e){}}if(!ks.length){toast('图片读取失败');return}D.pics=ks;D.clips=null;D.cover=ks[0];D.dur=Math.max(6,ks.length*3.5);refreshLife()};i.click()}
function vLib(D){const sel=[];const s=openSheet(`<div class="sh"><div class="cap">素材库 · 内置图片和你上传过的图片</div><div class="ns">选择画面</div></div><div class="sc pad24"><div class="zv-lib">${PICK.map(k=>'b:'+k).concat(S.L.so.mat.imgs||[]).map(k=>`<div class="photo" data-k="${k}" style="${bg(k)}"><i></i></div>`).join('')}</div></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>用这些做视频</div></div>`);
 $$('[data-k]',s).forEach(d=>d.onclick=()=>{const k=d.dataset.k;const i=sel.indexOf(k);if(i>=0)sel.splice(i,1);else sel.push(k);$$('[data-k]',s).forEach(x=>{const j=sel.indexOf(x.dataset.k);x.classList.toggle('on',j>=0);$('i',x).textContent=j>=0?j+1:''})});
 $('[data-x]',s).onclick=closeSheet;$('[data-ok]',s).onclick=()=>{if(!sel.length){toast('至少选一张');return}D.pics=sel.slice(0,12);D.clips=null;D.cover=sel[0];D.dur=Math.max(6,sel.length*3.5);closeSheet();refreshLife()}}
function vCover(D){const opts=(D.pics||[]).concat(D.cover&&!(D.pics||[]).includes(D.cover)?[D.cover]:[]);const s=openSheet(`<div class="sh"><div class="cap">cover</div><div class="ns">选封面</div></div><div class="sc pad24"><div class="zv-lib">${opts.map(k=>`<div class="photo ${k===D.cover?'on':''}" data-k="${k}" style="${bg(k)}"></div>`).join('')}<div class="zv-add" data-up>${I('plus','stroke:#bbb')}<span>上传封面</span></div>${D.clips?`<div class="zv-add" data-fr>${I('video','stroke:#bbb')}<span>从视频截取</span></div>`:''}</div></div><div class="ft"><div class="btn d" data-x>完成</div></div>`);
 $('[data-x]',s).onclick=()=>{closeSheet();refreshLife()};$$('[data-k]',s).forEach(d=>d.onclick=()=>{D.cover=d.dataset.k;$$('[data-k]',s).forEach(x=>x.classList.toggle('on',x===d))});
 $('[data-up]',s).onclick=async()=>{const f=await pickFile('image/*');if(!f)return;D.cover=await vImg(f,1000);closeSheet();refreshLife()};
 on(s,'[data-fr]',()=>{closeSheet();setTimeout(()=>vFrame(D),80)})}
function vFrame(D){const c=D.clips[0];const s=openSheet(`<div class="sh"><div class="cap">从视频截取封面</div></div><div class="pad24"><video playsinline muted class="zv-frv"></video><input type="range" min="0" max="${c.e}" step=".1" value="${c.s}" data-r style="width:100%"></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>用这一帧</div></div>`);const v=$('video',s);murl(c.k).then(u=>{v.src=u});
 $('[data-r]',s).oninput=e=>{try{v.currentTime=+e.target.value}catch(x){}};$('[data-x]',s).onclick=closeSheet;
 $('[data-ok]',s).onclick=async()=>{try{const cv=document.createElement('canvas');const sc=Math.min(1,900/Math.max(v.videoWidth,v.videoHeight));cv.width=v.videoWidth*sc;cv.height=v.videoHeight*sc;cv.getContext('2d').drawImage(v,0,0,cv.width,cv.height);D.cover=await putImg(cv.toDataURL('image/jpeg',.82));S.L.so.rat[D.cover]=cv.width/cv.height;closeSheet();refreshLife()}catch(e){toast('截取失败，这一帧无法读取');}}}
function pickTopics(cur,fn){const so=S.L.so;const sel=cur.slice();const all=[...new Set(so.topics.filter(t=>t.st==='ok').map(t=>t.name).concat(S.L.videos.flatMap(v=>v.tags)).concat(S.L.xhs.flatMap(n=>n.tags)))].slice(0,30);
 const s=openSheet(`<div class="sh"><div class="cap">topics · 最多 5 个</div><div class="ns">添加话题</div></div><div class="sc pad24"><div class="search" style="margin:0 0 12px">${I('hash')}<input data-n placeholder="输入新话题，回车添加" enterkeyhint="done"></div><div class="chips" style="flex-wrap:wrap;padding:0" data-l></div></div><div class="ft"><div class="btn d" data-ok>完成</div></div>`);
 const paint=()=>{$('[data-l]',s).innerHTML=[...new Set(sel.concat(all))].map(t=>`<span class="chip ${sel.includes(t)?'on':''}" data-t="${esc(t)}">#${esc(t)}</span>`).join('');$$('[data-t]',s).forEach(c=>c.onclick=()=>{const t=c.dataset.t;const i=sel.indexOf(t);if(i>=0)sel.splice(i,1);else if(sel.length<5)sel.push(t);else toast('最多 5 个');paint()})};paint();
 $('[data-n]',s).onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){const t=e.target.value.trim().replace(/^#/,'').slice(0,10);if(t&&!sel.includes(t)&&sel.length<5)sel.push(t);e.target.value='';paint()}};$('[data-ok]',s).onclick=()=>{closeSheet();fn(sel)}}
function pickPlace(cur,fn){actions([{t:'不显示地点',ic:'x',fn:()=>fn('')}].concat(places().map(p=>({t:p.name+' · '+p.area,ic:'place',fn:()=>fn(p.name)}))),'选择地点 · 只显示地点名，不会公开精确位置')}
function pickRoles(cur,fn){const rs=roles();if(!rs.length){toast('先在 微信 里新建一个角色');return}const sel=cur.slice();const s=openSheet(`<div class="sh"><div class="cap">@ friends</div><div class="ns">提醒谁看</div></div><div class="sc pad24">${rs.map(c=>`<div class="zs-urow" data-c="${c.id}">${mono(c,'av')}<div class="mt"><b>${esc(c.name)}</b><span>${esc(c.rel||'')}</span></div><span class="zs-ck ${sel.includes(c.id)?'on':''}">${I('check','stroke:#fff;width:13px;height:13px')}</span></div>`).join('')}</div><div class="ft"><div class="btn d" data-ok>完成</div></div>`);
 $$('[data-c]',s).forEach(r=>r.onclick=()=>{const id=r.dataset.c;const i=sel.indexOf(id);if(i>=0)sel.splice(i,1);else sel.push(id);$('.zs-ck',r).classList.toggle('on',sel.includes(id))});$('[data-ok]',s).onclick=()=>{closeSheet();fn(sel)}}
function pickMusic(cur,fn){const so=S.L.so;const L=MUS.concat(so.mat.music||[]);const s=openSheet(`<div class="sh"><div class="cap">music · 配乐由本机生成的氛围音模拟</div><div class="ns">背景音乐</div></div><div class="sc pad24">${L.map(m=>`<div class="zs-urow" data-m="${esc(m.name)}"><div class="zv-mi">${I('disc')}</div><div class="mt"><b>${esc(m.name)}</b><span>${esc(m.by||'本地音频')}</span></div><div class="btn o s" data-try="${esc(m.name)}">${AMB.cur===m.name?'停止':'试听'}</div></div>`).join('')}</div><div class="ft"><div class="btn o" data-loc>导入本地音频</div><div class="btn d" data-x>完成</div></div>`);
 $$('[data-m]',s).forEach(r=>r.onclick=e=>{const n=r.dataset.m;if(e.target.closest('[data-try]')){if(AMB.cur===n)AMB.stop();else AMB.start(n,70,true);$$('[data-try]',s).forEach(b=>b.textContent=AMB.cur===b.dataset.try?'停止':'试听');return}AMB.stop();closeSheet();fn(n)});
 $('[data-x]',s).onclick=()=>{AMB.stop();closeSheet()};$('[data-loc]',s).onclick=async()=>{const f=await pickFile('audio/*');if(!f)return;if(f.size>40*1024*1024){toast('音频太大（超过 40MB）');return}const k='a'+uid();if(!await VDB.put(k,f)){toast('保存失败，存储空间不足');return}const m={id:'u'+k,k,name:str(f.name.replace(/\.[^.]+$/,''),24),by:'本地音频'};so.mat.music=(so.mat.music||[]).concat(m);save();AMB.stop();closeSheet();fn(m.name);toast('已导入到素材库',1000)}}
function pickTime(cur,fn){const d=new Date(cur||Date.now()+36e5);const v=d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+'T'+pad(d.getHours())+':'+pad(d.getMinutes());
 const s=openSheet(`<div class="sh"><div class="cap">schedule</div><div class="ns">定时发布</div></div><div class="pad24"><div class="fld"><label>发布时间</label><input type="datetime-local" data-t value="${v}"></div><div class="g" style="font-size:12px;margin-top:10px">到时间后自动提交审核（需要打开 zolie.）。</div></div><div class="ft"><div class="btn o" data-now>立即发布</div><div class="btn d" data-ok>确定</div></div>`);
 $('[data-now]',s).onclick=()=>{closeSheet();fn(0)};$('[data-ok]',s).onclick=()=>{const t=new Date($('[data-t]',s).value).getTime();if(!t||t<Date.now()+6e4){toast('请选择至少 1 分钟以后的时间');return}closeSheet();fn(t)}}
/* ---- editor ---- */
function vEditor(D){let tool='cut',seg=0;const it=()=>({id:'draft',cid:'me',author:S.me.name,pics:D.pics||[D.cover],pic:D.cover,clips:D.clips,dur:D.dur,ed:D.ed,subs:D.subs,music:D.music,title:D.title});
 lifePush(E=>{const ed=D.ed;const total=D.clips?D.clips.reduce((n,c)=>n+c.e-c.s,0):D.dur;
 const tools=[['cut','cut','剪辑'],['fx','fx','滤镜'],['adj','sliders','调节'],['txt','txt','文字'],['stk','smile','贴纸'],['sub','sub','字幕'],['mus','music','音乐']];
 let panel='';if(tool==='cut'){panel=(D.clips?`<div class="zv-segs">${D.clips.map((c,i)=>`<div class="${i===seg?'on':''}" data-sg="${i}">${i+1}<span>${(c.e-c.s).toFixed(1)}s</span></div>`).join('')}</div>
   <div class="zv-row"><span>开始</span><input type="range" data-tr="s" min="0" max="${D.clips[seg].dur||D.clips[seg].e}" step=".1" value="${D.clips[seg].s}"><em>${D.clips[seg].s.toFixed(1)}</em></div><div class="zv-row"><span>结束</span><input type="range" data-tr="e" min="0" max="${D.clips[seg].dur||D.clips[seg].e}" step=".1" value="${D.clips[seg].e}"><em>${D.clips[seg].e.toFixed(1)}</em></div>
   <div class="zv-btns"><span data-op="split">分割</span><span data-op="up">前移</span><span data-op="down">后移</span><span data-op="dup">复制</span><span data-op="del">删除</span><span data-op="add">拼接</span></div>`:`<div class="zv-segs">${D.pics.map((p,i)=>`<div class="photo ${i===seg?'on':''}" data-sg="${i}" style="${bg(p)}"></div>`).join('')}</div><div class="zv-row"><span>总时长</span><input type="range" data-dur min="4" max="60" step="1" value="${D.dur}"><em>${D.dur}s</em></div><div class="zv-btns"><span data-op="up">前移</span><span data-op="down">后移</span><span data-op="del">删除</span><span data-op="addi">添加图片</span></div>`)
   +`<div class="zv-row"><span>变速</span><div class="zv-chips">${[.5,1,1.5,2,3].map(x=>`<i class="${ed.speed===x?'on':''}" data-sp="${x}">${x===.5?'慢动作':x+'x'}</i>`).join('')}</div></div><div class="zv-row"><span>比例</span><div class="zv-chips">${['9:16','1:1','4:3','16:9'].map(x=>`<i class="${ed.ratio===x?'on':''}" data-ra="${x}">${x}</i>`).join('')}</div></div>
   <div class="zv-btns"><span data-op="rot">旋转 ${ed.rot}°</span><span data-op="rev" class="${ed.rev?'on':''}">倒放${ed.rev?' · 开':''}<s>模拟</s></span><span data-op="cov">封面</span></div>`}
 if(tool==='fx')panel=`<div class="zv-fx">${Object.keys(VFILT).map(f=>`<div class="${ed.filter===f?'on':''}" data-fx="${f}"><div class="photo" style="${bg(D.cover||(D.pics||[])[0])};filter:${VFILT[f]}"></div><span>${f}</span></div>`).join('')}</div><div class="zv-btns"><span data-op="beauty" class="${ed.beauty?'on':''}">美颜${ed.beauty?' · 开':''}<s>模拟 · 无人脸识别</s></span><span data-op="blur" class="${ed.blur?'on':''}">背景虚化${ed.blur?' · 开':''}<s>模拟 · 边缘虚化</s></span><span data-op="wm" class="${ed.wm?'on':''}">水印${ed.wm?' · 开':''}</span></div>`;
 if(tool==='adj')panel=[['b','亮度'],['c','对比度'],['s','饱和度'],['t','色温']].map(([k,t])=>`<div class="zv-row"><span>${t}</span><input type="range" data-adj="${k}" min="-50" max="50" value="${ed.adj[k]}"><em>${ed.adj[k]}</em></div>`).join('')+`<div class="zv-btns"><span data-op="adj0">重置</span></div>`;
 if(tool==='txt')panel=`${ed.texts.map((x,i)=>`<div class="zs-li" data-ti="${i}"><b>${esc(x.t)}</b><span>${x.anim?({fade:'淡入',type:'打字',bounce:'弹跳'})[x.anim]:'静态'} · ${x.e?x.s+'–'+x.e+'s':'全程'}</span><i data-tdel="${i}">${I('x')}</i></div>`).join('')||'<div class="g zs-hint">在画面上加一段文字，可以设置动画和出现时间。</div>'}<div class="zv-btns"><span data-op="addtxt">添加文字</span></div>`;
 if(tool==='stk')panel=`<div class="zv-stks">${['♡','☆','☾','☀','☁','✓','✈','♪','✎','◎','△','◇','→','✿'.replace('✿','·'),'“ ”','N°'].map(c=>`<span data-sk="${esc(c)}">${esc(c)}</span>`).join('')}</div>${ed.stk.length?`<div class="zv-btns"><span data-op="stk0">清除贴纸（${ed.stk.length}）</span></div>`:''}`;
 if(tool==='sub')panel=`${D.subs.map((x,i)=>`<div class="zs-li" data-si="${i}"><b>${esc(x.t)}</b><span>${(+x.s).toFixed(1)}s – ${(+x.e).toFixed(1)}s</span><i data-sdel="${i}">${I('x')}</i></div>`).join('')||'<div class="g zs-hint">字幕时间轴：每条字幕设置开始和结束时间。</div>'}<div class="zv-btns"><span data-op="addsub">添加字幕</span><span data-op="autosub">按描述自动分句</span></div>`;
 if(tool==='mus')panel=`<div class="kv" data-op="mus"><span>背景音乐</span><span>♪ ${esc(D.music)}</span></div><div class="zv-row"><span>音乐音量</span><input type="range" data-mv min="0" max="100" value="${ed.mvol}"><em>${ed.mvol}</em></div>${D.clips?`<div class="zv-row"><span>原声音量</span><input type="range" data-ov min="0" max="100" value="${ed.ovol}"><em>${ed.ovol}</em></div>`:''}<div class="zv-row"><span>音乐起点</span><input type="range" data-ms min="0" max="60" value="${ed.mstart}"><em>${ed.mstart}s</em></div><div class="zv-btns"><span data-op="keep" class="${ed.keep?'on':''}">保留原声${ed.keep?' · 开':' · 关'}</span><span data-op="fade" class="${ed.fade?'on':''}">淡入淡出${ed.fade?' · 开':' · 关'}</span><span data-op="locm">本地音频</span></div>`;
 E.classList.add('zv-dark');E.innerHTML=`${SB().replace('class="sb"','class="sb zv-sbw"')}<div class="zv-top"><div class="ib" data-back>${I('back','stroke:#fff')}</div><div class="zv-ptt">剪辑 · ${mmss(Math.round(total/ed.speed))}</div><div class="tbt zv-done" data-ok>完成</div></div>
 <div class="zv-edst"><div class="zv-card zv-edc" data-id="draft"><div class="zv-stage photo" data-stage style="${bg(D.cover||(D.pics||[])[0])}"></div><div class="zv-ov" data-ov></div><div class="zv-err" data-err></div><div class="zv-tap" data-tap></div><div class="zv-prog"><i></i></div></div></div>
 <div class="zv-edp" data-sc>${panel}</div><div class="zv-edt">${tools.map(t=>`<div class="${tool===t[0]?'on':''}" data-tool="${t[0]}">${I(t[1])}<span>${t[2]}</span></div>`).join('')}</div>`;
 const card=$('.zv-edc',E);const I2=it();vpMount(card,I2,{t:VP.it&&VP.it.id==='draft'?VP.t:0});$('[data-tap]',card).onclick=vpToggle;
 const back=()=>{vpStop();pop()};on(E,'[data-back]',back);on(E,'[data-ok]',back);const R=()=>{const t=VP.t;refreshLife()};
 $$('[data-tool]',E).forEach(b=>b.onclick=()=>{tool=b.dataset.tool;R()});$$('[data-sg]',E).forEach(b=>b.onclick=()=>{seg=+b.dataset.sg;R()});
 $$('[data-tr]',E).forEach(r=>{r.oninput=()=>{const c=D.clips[seg];const v=+r.value;if(r.dataset.tr==='s')c.s=Math.min(v,c.e-.5);else c.e=Math.max(v,c.s+.5);r.nextElementSibling.textContent=v.toFixed(1)};r.onchange=R});
 on(E,'[data-dur]',null);const du=$('[data-dur]',E);if(du){du.oninput=()=>{D.dur=+du.value;du.nextElementSibling.textContent=D.dur+'s'};du.onchange=R}
 $$('[data-sp]',E).forEach(b=>b.onclick=()=>{ed.speed=+b.dataset.sp;R()});$$('[data-ra]',E).forEach(b=>b.onclick=()=>{ed.ratio=b.dataset.ra;R()});$$('[data-fx]',E).forEach(b=>b.onclick=()=>{ed.filter=b.dataset.fx;R()});
 $$('[data-adj]',E).forEach(r=>{r.oninput=()=>{ed.adj[r.dataset.adj]=+r.value;r.nextElementSibling.textContent=r.value;const m=$('.zv-media',card);if(m)m.style.filter=edFilter(ed)};r.onchange=()=>{}});
 const mv=$('[data-mv]',E);if(mv)mv.oninput=()=>{ed.mvol=+mv.value;mv.nextElementSibling.textContent=mv.value;AMB.vol(ed.mvol)};const ov=$('[data-ov]',E);if(ov)ov.oninput=()=>{ed.ovol=+ov.value;ov.nextElementSibling.textContent=ov.value;if(VP.vid)VP.vid.volume=ed.ovol/100};const ms=$('[data-ms]',E);if(ms)ms.oninput=()=>{ed.mstart=+ms.value;ms.nextElementSibling.textContent=ms.value+'s'};
 $$('[data-sk]',E).forEach(b=>b.onclick=()=>{ed.stk.push({c:b.dataset.sk,x:15+Math.random()*60,y:15+Math.random()*50});R()});
 $$('[data-tdel]',E).forEach(b=>b.onclick=e=>{e.stopPropagation();ed.texts.splice(+b.dataset.tdel,1);R()});$$('[data-sdel]',E).forEach(b=>b.onclick=e=>{e.stopPropagation();D.subs.splice(+b.dataset.sdel,1);R()});
 $$('[data-ti]',E).forEach(r=>r.onclick=()=>vTextForm(D,ed.texts[+r.dataset.ti],R));$$('[data-si]',E).forEach(r=>r.onclick=()=>vSubForm(D,D.subs[+r.dataset.si],R));
 $$('[data-op]',E).forEach(b=>b.onclick=async()=>{const o=b.dataset.op;const c=D.clips;
  if(o==='split'){const cl=c[seg];const at=VP.it&&VP.ci===seg&&VP.vid?VP.vid.currentTime:(cl.s+cl.e)/2;if(at<=cl.s+.3||at>=cl.e-.3){toast('播放到要分割的位置再点');return}c.splice(seg+1,0,Object.assign({},cl,{s:Math.round(at*10)/10}));cl.e=Math.round(at*10)/10;toast('已分割为两段',900)}
  if(o==='up'){const a=c||D.pics;if(seg>0){[a[seg-1],a[seg]]=[a[seg],a[seg-1]];seg--}}if(o==='down'){const a=c||D.pics;if(seg<a.length-1){[a[seg+1],a[seg]]=[a[seg],a[seg+1]];seg++}}
  if(o==='dup')c.splice(seg+1,0,Object.assign({},c[seg]));if(o==='del'){const a=c||D.pics;if(a.length<2){toast('至少保留一段');return}a.splice(seg,1);seg=Math.max(0,seg-1)}
  if(o==='add'){const tmp={};await vUpload(tmp,u=>{if(u&&u.err)toast(u.err,2400);else if(u&&u.t)toast(u.t,1200)});if(tmp.clips)c.push(...tmp.clips)}
  if(o==='addi'){const f=await pickFile('image/*');if(f)D.pics.push(await vImg(f,1200))}
  if(o==='rot')ed.rot=(ed.rot+90)%360;if(o==='rev'){ed.rev=!ed.rev;if(ed.rev)toast('倒放为模拟效果：网页里无法真正重新编码视频',2200)}if(o==='cov'){vCover(D);return}
  if(o==='beauty'){ed.beauty=!ed.beauty;if(ed.beauty)toast('美颜为模拟：只做了整体柔光，不识别人脸',2000)}if(o==='blur')ed.blur=!ed.blur;if(o==='wm')ed.wm=!ed.wm;if(o==='adj0')ed.adj={b:0,c:0,s:0,t:0};if(o==='stk0')ed.stk=[];
  if(o==='addtxt'){vTextForm(D,null,R);return}if(o==='addsub'){vSubForm(D,null,R);return}
  if(o==='autosub'){const tot=D.clips?D.clips.reduce((n,x)=>n+x.e-x.s,0):D.dur;const ss=(D.cap||D.title||'').split(/[，。！？,.!?\n]/).map(x=>x.trim()).filter(Boolean).slice(0,8);if(!ss.length){toast('先在发布页写一段描述');return}D.subs=ss.map((t,i)=>({s:Math.round(i*tot/ss.length*10)/10,e:Math.round((i+1)*tot/ss.length*10)/10,t}))}
  if(o==='mus'){pickMusic(D.music,m=>{D.music=m;R()});return}if(o==='keep')ed.keep=!ed.keep;if(o==='fade')ed.fade=!ed.fade;
  if(o==='locm'){pickMusic(D.music,m=>{D.music=m;R()});return}
  if(D.clips)D.clips.forEach(x=>x.e=Math.max(x.e,x.s+.3));R()})},{onpop:()=>vpStop()})}
function vTextForm(D,x,R){const isNew=!x;x=x||{t:'',x:20,y:40,size:24,anim:'',s:0,e:0};const s=form({cap:'text',title:isNew?'添加文字':'编辑文字',fields:[{k:'t',label:'文字',val:x.t,max:40},{k:'size',label:'字号',val:String(x.size),type:'number'},{k:'x',label:'水平位置 %',val:String(Math.round(x.x)),type:'number'},{k:'y',label:'垂直位置 %',val:String(Math.round(x.y)),type:'number'},{k:'s',label:'开始秒数（0 = 一开始）',val:String(x.s||0),type:'number'},{k:'e',label:'结束秒数（0 = 一直显示）',val:String(x.e||0),type:'number'}],
 extra:`<div class="fld"><label>动画</label><div class="seg2" data-an>${[['','静态'],['fade','淡入'],['type','打字'],['bounce','弹跳']].map(a=>`<span class="chip ${x.anim===a[0]?'on':''}" data-a="${a[0]}">${a[1]}</span>`).join('')}</div></div>`,
 onok:(v,sh)=>{if(!v.t){toast('写点文字');return false}Object.assign(x,{t:v.t,size:Math.max(12,Math.min(60,+v.size||24)),x:Math.max(0,Math.min(90,+v.x||0)),y:Math.max(0,Math.min(92,+v.y||0)),s:+v.s||0,e:+v.e||0,anim:($('[data-an] .on',sh)||{dataset:{a:''}}).dataset.a});if(isNew)D.ed.texts.push(x);R()}});
 $$('[data-an] .chip',s).forEach(c=>c.onclick=()=>{$$('[data-an] .chip',s).forEach(z=>z.classList.remove('on'));c.classList.add('on')})}
function vSubForm(D,x,R){const isNew=!x;const last=D.subs[D.subs.length-1];x=x||{t:'',s:last?last.e:0,e:(last?last.e:0)+3};form({cap:'subtitle',title:isNew?'添加字幕':'编辑字幕',fields:[{k:'t',label:'字幕',val:x.t,max:40},{k:'s',label:'开始（秒）',val:String(x.s),type:'number'},{k:'e',label:'结束（秒）',val:String(x.e),type:'number'}],
 onok:v=>{if(!v.t){toast('写一句字幕');return false}const s=+v.s||0,e=+v.e||0;if(e<=s){toast('结束要晚于开始');return false}Object.assign(x,{t:v.t,s,e});if(isNew)D.subs.push(x);D.subs.sort((a,b)=>a.s-b.s);R()}})}
/* ---- camera (实时拍摄 · 多段 · 合拍) ---- */
function vCamera(opt){opt=opt||{};const duetV=opt.duet?itemBy('v',opt.duet):null;const D=opt.draft||vNewDraft(duetV?{duet:duetV.id,music:'原声',title:'合拍 · '+(duetV.title||''),cat:duetV.cat}:{});vpStop();
 const C2={face:'user',timer:0,max:60,speed:1,segs:[],rec:null,stream:null,recT:0,t0:0,err:'',busy:false};
 lifePush(E=>{E.classList.add('zv-dark');const used=C2.segs.reduce((n,s)=>n+s.dur,0)+(C2.rec?(Date.now()-C2.t0)/1000:0);
  E.innerHTML=`${SB().replace('class="sb"','class="sb zv-sbw"')}<div class="zv-cam ${duetV?'duet':''}">${duetV?`<div class="zv-card zv-dl" data-id="${duetV.id}"><div class="zv-stage photo" data-stage style="${bg(duetV.cover||duetV.pic)}"></div><div class="zv-ov" data-ov></div><div class="zv-err" data-err></div><div class="zv-prog"><i></i></div></div>`:''}<div class="zv-cv"><video playsinline muted autoplay class="${C2.face==='user'?'mir':''}"></video>${C2.err?`<div class="zv-cerr">${I('camera','stroke:#fff;width:34px;height:34px')}<b>相机不可用</b><span>${esc(C2.err)}</span><div class="btn o s zv-ob" data-upl>从相册选择视频</div><div class="btn o s zv-ob" data-imgv>用图片做视频</div>${duetV?'<div class="btn o s zv-ob" data-sim>模拟合拍（用一张图）</div>':''}</div>`:''}<div class="zv-cd" data-cd></div></div></div>
  <div class="zv-ctop"><div class="ib" data-x>${I('x','stroke:#fff')}</div><div class="zv-cbar">${[15,60,180].map(m=>`<span class="${C2.max===m?'on':''}" data-max="${m}">${m===180?'3分钟':m+'秒'}</span>`).join('')}</div><div class="ib" data-flip>${I('flip','stroke:#fff')}</div></div>
  <div class="zv-cside"><div data-tm>${I('timer','stroke:#fff')}<span>${C2.timer?C2.timer+'s':'倒计时'}</span></div><div data-spd>${I('clock','stroke:#fff')}<span>${C2.speed===1?'速度':C2.speed+'x'}</span></div></div>
  <div class="zv-cprog">${C2.segs.map(s=>`<i style="width:${s.dur/C2.max*100}%"></i>`).join('')}${C2.rec?`<i class="live" data-live style="width:${(Date.now()-C2.t0)/1000/C2.max*100}%"></i>`:''}</div>
  <div class="zv-cbot"><div class="zv-cb2" data-del>${C2.segs.length&&!C2.rec?I('undo','stroke:#fff')+'<span>删除上一段</span>':''}</div><div class="zv-shut ${C2.rec?'on':''}" data-shut><i></i></div><div class="zv-cb2" data-done>${C2.segs.length&&!C2.rec?I('check','stroke:#fff')+'<span>下一步 · '+used.toFixed(1)+'s</span>':''}</div></div>`;
  const vid=$('.zv-cv video',E);if(C2.stream)vid.srcObject=C2.stream;else if(!C2.err&&!C2.busy)start();
  if(duetV){const card=$('.zv-dl',E);if(VP.card!==card)vpMount(card,duetV)}
  async function start(){C2.busy=true;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder){C2.err='这个浏览器不支持网页拍摄（需要 iOS 14.3 以上的 Safari）。';C2.busy=false;refreshLife();return}
   try{C2.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:C2.face,width:{ideal:720},height:{ideal:1280}},audio:true});C2.err=''}catch(e){C2.err=e&&e.name==='NotAllowedError'?'没有相机权限。请在 设置 → Safari → 相机 / 麦克风 中允许，然后重新打开。':'无法打开相机（'+(e&&e.name||'未知错误')+'）。'}C2.busy=false;refreshLife()}
  const stopAll=()=>{if(C2.rec&&C2.rec.state!=='inactive')C2.rec.stop();if(C2.stream)C2.stream.getTracks().forEach(t=>t.stop());C2.stream=null;clearInterval(C2.recT);vpStop()};
  on(E,'[data-x]',()=>{if(C2.segs.length)confirmSheet('discard','放弃拍摄？','已拍的 '+C2.segs.length+' 段会丢弃。','放弃',()=>{C2.segs.forEach(s=>VDB.del(s.k));stopAll();pop()});else{stopAll();pop()}});
  on(E,'[data-flip]',()=>{if(C2.rec)return;if(C2.stream)C2.stream.getTracks().forEach(t=>t.stop());C2.stream=null;C2.face=C2.face==='user'?'environment':'user';start()});
  $$('[data-max]',E).forEach(b=>b.onclick=()=>{if(!C2.segs.length&&!C2.rec){C2.max=+b.dataset.max;refreshLife()}});
  on(E,'[data-tm]',()=>{C2.timer=C2.timer===0?3:C2.timer===3?10:0;refreshLife()});on(E,'[data-spd]',()=>{if(C2.rec)return;C2.speed=({1:2,2:.5,.5:1})[C2.speed];toast(C2.speed===1?'正常速度':C2.speed>1?'快速 '+C2.speed+'x（回放加速）':'慢速 0.5x（回放减速）',1200);refreshLife()});
  on(E,'[data-upl]',()=>{stopAll();pop();vUpload(D,u=>{if(u&&u.err)toast(u.err,2600);if(u&&u.p===100){if(!opt.draft)vPublish(null,{id:null,d:D});else refreshLife()}})});
  on(E,'[data-imgv]',()=>{stopAll();pop();if(!opt.draft)vPublish(D);setTimeout(()=>vPickImgs(D),400)});
  on(E,'[data-sim]',()=>{stopAll();pop();D.pics=[duetV.cover||duetV.pic];D.cover=D.pics[0];D.dur=duetV.dur;vPublish(D);toast('模拟合拍：用原视频画面生成',1600)});
  on(E,'[data-del]',()=>{const s=C2.segs.pop();if(s)VDB.del(s.k);refreshLife()});
  on(E,'[data-done]',()=>{if(!C2.segs.length)return;const segs=C2.segs.slice();stopAll();pop();D.clips=segs.map(s=>({k:s.k,s:0,e:s.dur,dur:s.dur,ext:s.ext}));D.shot=1;D.ed.speed=C2.speed;if(!D.cover)D.cover=duetV?(duetV.cover||duetV.pic):'b:paper';
   if(opt.draft){opt.after&&opt.after()}else vPublish(null,{id:null,d:D})});
  on(E,'[data-shut]',()=>{if(!C2.stream){toast(C2.err||'相机还没准备好');return}if(C2.rec){C2.rec.stop();return}
   const used=C2.segs.reduce((n,s)=>n+s.dur,0);if(used>=C2.max-.3){toast('已达到时长上限');return}
   const go=()=>{const types=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm'];const mt=types.find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t))||'';let rec;try{rec=new MediaRecorder(C2.stream,mt?{mimeType:mt}:{})}catch(e){toast('无法录制：'+e.message);return}
    const ch=[];rec.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};rec.onstop=async()=>{clearInterval(C2.recT);const dur=Math.max(.3,(Date.now()-C2.t0)/1000);C2.rec=null;const b=new Blob(ch,{type:rec.mimeType||mt||'video/webm'});const k='v'+uid();if(!await VDB.put(k,b)){toast('保存失败：存储空间不足');refreshLife();return}C2.segs.push({k,dur:Math.round(dur*10)/10,ext:/mp4/.test(b.type)?'mp4':'webm'});refreshLife()};
    C2.rec=rec;C2.t0=Date.now();rec.start(250);if(duetV&&VP.card)vpSeek(0);refreshLife();C2.recT=setInterval(()=>{const l=$('[data-live]',E);const sec=(Date.now()-C2.t0)/1000;if(l)l.style.width=(sec/C2.max*100)+'%';if(used+sec>=C2.max&&C2.rec)C2.rec.stop()},100)};
   if(C2.timer){let n=C2.timer;const cd=$('[data-cd]',E);cd.textContent=n;cd.classList.add('on');const t=setInterval(()=>{n--;if(n<=0){clearInterval(t);cd.classList.remove('on');go()}else cd.textContent=n},1000)}else go()})},{onpop:()=>{if(C2.stream)C2.stream.getTracks().forEach(t=>t.stop());C2.stream=null;vpStop()}})}
/* ---- creator center ---- */
function vStats(v){const plays=v.plays||0,likes=v.likes,c=cmtN(v),sv=v.saves||0,sh=v.shares||0;const comp=Math.min(.92,.28+(hash(v.id)%40)/100+(v.dur<15?.12:0));return{plays,likes,c,sv,sh,comp,inter:plays?Math.min(1,(likes+c+sv+sh)/plays):0}}
function vCreator(){lifePush(E=>{const so=S.L.so;const mine=S.L.videos.filter(v=>v.cid==='me');const ok=mine.filter(v=>v.st==='ok');const T=ok.map(vStats).reduce((a,s)=>{for(const k in s)a[k]=(a[k]||0)+s[k];return a},{});const n=ok.length||1;
 const days=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-(6-i)*864e5);const k=ymd(d);const g=so.fans.filter(f=>ymd(new Date(f.ts))===k).length;const l=i<6?Math.round(seeded(k+'loss')()*Math.min(2,g)):0;return{k,lab:(d.getMonth()+1)+'/'+d.getDate(),g,l}});const mx=Math.max(1,...days.map(d=>d.g));
 const tasks=[['发布第一条视频',mine.length>=1],['使用话题发布',mine.some(v=>v.tags.length)],['获得 10 个赞',(T.likes||0)>=10],['收到 5 条评论',(T.c||0)>=5],['用拍摄功能拍一条',mine.some(v=>v.shot)],['发布一条合拍',mine.some(v=>v.duet)],['粉丝达到 10',so.fans.length>=10]];
 E.innerHTML=subHead('creator',`<div class="tbt" data-sp>创作空间</div>`)+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">创作者中心</div><div class="g qsub">数据包含 <b>模拟数据</b>：发布后播放、点赞会随时间自然增长（本机模拟），评论来自你的角色（需 API）。</div>
 <div class="zs-stat">${[['播放',T.plays],['点赞',T.likes],['评论',T.c],['收藏',T.sv],['分享',T.sh],['粉丝',so.fans.length]].map(x=>`<div><b>${knum(x[1]||0)}</b><span>${x[0]}</span></div>`).join('')}</div>
 <div class="zs-stat two"><div><b>${ok.length?Math.round((T.comp||0)/n*100):0}%</b><span>平均完播率 · 模拟</span></div><div><b>${ok.length?((T.inter||0)/n*100).toFixed(1):0}%</b><span>互动率</span></div></div>
 <div class="qsec" style="padding-left:0;padding-right:0"><b>粉丝增长</b><span>近 7 天 · 新增 ${days.reduce((a,d)=>a+d.g,0)} · 流失 ${days.reduce((a,d)=>a+d.l,0)}</span></div><div class="zs-bars">${days.map(d=>`<div><i style="height:${d.g/mx*70+2}px"></i>${d.l?`<u style="height:${d.l/mx*30+2}px"></u>`:''}<span>${d.lab}</span></div>`).join('')}</div>
 <div class="qsec" style="padding-left:0;padding-right:0"><b>粉丝画像</b><span>模拟数据</span></div>${[['18-23 岁',38],['24-30 岁',34],['31-40 岁',19],['40 岁以上',9]].map(([a,p])=>`<div class="zs-pbar"><span>${a}</span><i><b style="width:${p}%"></b></i><em>${p}%</em></div>`).join('')}<div class="g" style="font-size:12px;margin:8px 0">活跃时段 20:00–23:00 · 地域 ${IPS.slice(0,3).join(' / ')} 居多（模拟）</div>
 <div class="qsec" style="padding-left:0;padding-right:0"><b>作品分析 · 发布记录</b><span>${mine.length} 条</span></div>${mine.length?mine.map(v=>{const s=vStats(v);return `<div class="zv-rank" data-v="${v.id}"><div class="photo" style="${bg(v.cover||v.pic)}"></div><div class="mt"><b>${esc(v.title||v.cap||'无标题')}${v.st!=='ok'?` <em class="zs-st ${v.st}">${stLabel(v.st)}</em>`:''}</b><span>${fmtFull(v.ts)} · 播放 ${knum(s.plays)} · 赞 ${knum(s.likes)} · 评论 ${s.c}</span></div></div>`}).join(''):'<div class="g" style="font-size:13px;padding:10px 0">还没有作品。</div>'}
 <div class="qsec" style="padding-left:0;padding-right:0"><b>草稿箱</b><span data-dr>${so.drafts.filter(d=>d.t==='v').length} 个 · 查看</span></div>
 <div class="qsec" style="padding-left:0;padding-right:0"><b>创作任务</b></div>${tasks.map(([t,d])=>`<div class="kv ro"><span>${t}</span><span>${d?'已完成':'未完成'}</span></div>`).join('')}</div><div class="lend"></div></div>`;
 bindHead(E);on(E,'[data-sp]',()=>openStudio('vd'));on(E,'[data-dr]',()=>openStudio('vd'));$$('[data-v]',E).forEach(r=>r.onclick=()=>vAnalysis(r.dataset.v))})}
function vAnalysis(id){lifePush(E=>{const v=S.L.videos.find(x=>x.id===id);if(!v){pop();return}const s=vStats(v);const h=Math.max(1,Math.round((Date.now()-(v.okAt||v.ts))/36e5));const pts=[...Array(12)].map((_,i)=>Math.round(s.plays*(1-Math.exp(-(i+1)/12*h/20))/(1-Math.exp(-h/20)||1)));const mx=Math.max(1,...pts);
 E.innerHTML=subHead('analysis')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div style="display:flex;gap:14px"><div class="photo zv-ath" style="${bg(v.cover||v.pic)}"></div><div style="min-width:0"><div class="ns" style="font-size:19px">${esc(v.title||v.cap||'无标题')}</div><div class="g" style="font-size:12px;margin-top:6px">${fmtFull(v.ts)} · ${({all:'所有人',fans:'仅关注者',friends:'仅好友',me:'仅自己'})[v.vis]}可见${v.st!=='ok'?' · '+stLabel(v.st):''}</div></div></div>
 ${v.st==='bad'?`<div class="zs-err">${I('info')}<div><b>未通过审核</b><span>${esc(v.why||'')}</span></div><div class="btn o s" data-ap>申诉</div></div>`:v.st==='review'||v.st==='appeal'?`<div class="zs-note">${stLabel(v.st)} · 通常几秒内出结果</div>`:''}
 <div class="zs-stat">${[['播放',s.plays],['点赞',s.likes],['评论',s.c],['收藏',s.sv],['分享',s.sh],['完播率',Math.round(s.comp*100)+'%']].map(x=>`<div><b>${typeof x[1]==='number'?knum(x[1]):x[1]}</b><span>${x[0]}</span></div>`).join('')}</div>
 <div class="qsec" style="padding:20px 0 8px"><b>播放趋势</b><span>模拟数据</span></div><svg viewBox="0 0 300 90" class="zs-line"><polyline fill="none" stroke="#111" stroke-width="1.5" points="${pts.map((p,i)=>`${i*27+3},${86-p/mx*78}`).join(' ')}"/></svg>
 <div class="qsec" style="padding:20px 0 8px"><b>流量来源</b><span>模拟数据</span></div>${[['推荐',62],['关注',18],['个人主页',11],['搜索',6],['分享',3]].map(([a,p])=>`<div class="zs-pbar"><span>${a}</span><i><b style="width:${p}%"></b></i><em>${p}%</em></div>`).join('')}
 <div class="zv-btns" style="margin-top:20px"><span data-play>播放</span><span data-cm>评论管理</span><span data-n>转为笔记</span><span data-vis>修改可见范围</span><span data-del>删除</span></div></div><div class="lend"></div></div>`;
 bindHead(E);on(E,'[data-ap]',()=>appealItem(v,'video'));on(E,'[data-play]',()=>openVPlayer(v.id));on(E,'[data-cm]',()=>vCmtSheet(v));on(E,'[data-n]',()=>videoToNote(v));on(E,'[data-del]',()=>{vDelete(v);setTimeout(()=>{if(!S.L.videos.includes(v))pop()},400)});
 on(E,'[data-vis]',()=>actions([['all','所有人'],['fans','仅关注者'],['friends','仅好友'],['me','仅自己']].map(([k,t])=>({t,fn:()=>{v.vis=k;save();refreshLife()}})),'谁可以看'))})}

/* ============ ZOLIE NOTES ============ */
const NTABS=[['rec','推荐'],['fol','关注'],['disc','发现'],['hot','热门'],['near','附近'],['new','最新']];
const TXTBG={white:'#fff',grey:'#f3f3f3',line:'#fff',grid:'#fff'};
function nVisible(n){return visible(n)}
function nCover(n,ratio){if(n.type==='text'){const t=n.tst||{};return `<div class="zn-tc ${t.bg||'white'} ${t.font==='sans'?'sans':''} ${t.al||'left'}" style="aspect-ratio:${ratio||.75}"><div>${esc(n.title||str(n.body,40))}</div>${n.title&&n.body?`<p>${esc(str(n.body,60))}</p>`:''}</div>`}
 const r=Math.max(.75,Math.min(1.333,ratio||n.ratio||1));return `<div class="photo zn-cv" style="${bg(n.pic)};aspect-ratio:${r};filter:${(n.fx&&VFILT[n.fx[0]])||''}">${n.type==='video'?`<i class="zn-play">${I('play','fill:#fff;stroke:none;width:14px;height:14px')}</i>`:''}${n.pics.length>1?`<i class="zn-cnt">${n.pics.length}</i>`:''}</div>`}
function nCardHTML(n){const k=ik(n);return `<div class="zn-card" data-n="${n.id}">${nCover(n)}<div class="zn-ct">${esc(n.title||str(n.body,24))}</div>${n.tags[0]?`<div class="zn-tg">#${esc(n.tags[0])}</div>`:''}<div class="zn-cm">${mono(kMono(k),'zn-av')}<span class="zn-an">${esc(kShown(k))}</span><span class="zn-lk ${n.liked?'on':''}" data-lk>${I('heart')}${knum(n.likes+(n.liked?1:0))}</span><span class="zn-sv">${I('bmk')}${knum(n.saves)}</span></div>${n.cid==='me'&&n.st!=='ok'?`<em class="zs-st ${n.st}">${stLabel(n.st)}</em>`:''}</div>`}
function nFall(list){const c=[[],[]],h=[0,0];list.forEach(n=>{const i=h[0]<=h[1]?0:1;c[i].push(n);h[i]+=(n.type==='text'?1.33:1/Math.max(.75,Math.min(1.333,n.ratio||1)))+.42});return `<div class="zn-fall">${c.map(col=>`<div>${col.map(nCardHTML).join('')}</div>`).join('')}</div>`}
function nBindFall(E,box){$$('.zn-card',box||E).forEach(c=>{const n=S.L.xhs.find(x=>x.id===c.dataset.n);if(!n)return;c.onclick=e=>{if(e.target.closest('[data-lk]')){n.liked=!n.liked;if(n.liked)learn(n,'n',2);save();const l=$('[data-lk]',c);l.classList.toggle('on',n.liked);l.innerHTML=I('heart')+knum(n.likes+(n.liked?1:0));return}openNoteD(n.id)};
 longPress(c,()=>{const a=[{t:'不感兴趣',ic:'ban',fn:()=>{notInt(n,'n');ZN.ord=null;refreshLife()}},{t:'减少「'+n.cat+'」',ic:'minus',fn:()=>{notInt(n,'n','cat');ZN.ord=null;refreshLife()}},{t:'收藏',ic:'bmk',fn:()=>saveTo('n',n)},{t:'分享',ic:'share',fn:()=>shareSheet('n',n)},{t:'举报',ic:'flag',fn:()=>reportSheet('笔记',n.id,'notes')}];if(n.cid==='me')a.push({t:'删除笔记',ic:'trash',dz:true,fn:()=>nDelete(n)});actions(a,n.title)})})}
function nIds(){const all=S.L.xhs.filter(nVisible);const t=ZN.ht;let L;
 if(t==='fol')L=all.filter(n=>isFol(ik(n))).sort((a,b)=>b.ts-a.ts);else if(t==='hot')L=all.slice().sort((a,b)=>(b.likes+b.saves*1.5+cmtN(b)*20)-(a.likes+a.saves*1.5+cmtN(a)*20));else if(t==='new')L=all.slice().sort((a,b)=>b.ts-a.ts);
 else if(t==='near'){L=all.filter(n=>n.loc);if(ZN.pc!=='全部')L=L.filter(n=>{const p=placeBy(n.loc);return p&&p.cat===ZN.pc})}else if(t==='disc')L=rank(ZN.cat==='全部'?all:all.filter(n=>n.cat===ZN.cat),'n');else L=rank(all,'n');return L.map(n=>n.id)}
function nOrder(force){ZN.ord=ZN.ord||{};const key=ZN.ht+'|'+ZN.cat+'|'+ZN.pc;const cur=nIds();if(force||!ZN.ord[key])ZN.ord[key]=cur;else{const o=ZN.ord[key].filter(id=>cur.includes(id));cur.forEach(id=>{if(!o.includes(id))o.unshift(id)});ZN.ord[key]=o}return ZN.ord[key]}
function nTabs(){const un=vnUnread();return `<div class="qtab zn-nav">${[['home','home','首页'],['disc','compass','发现'],['add','plus',''],['msg','chat','消息'],['me','user','我的']].map(t=>t[0]==='add'?`<div data-nb="add"><span class="zn-plus">${I('plus','stroke:#fff;width:20px;height:20px')}</span></div>`:`<div class="${ZN.tab===t[0]?'on':''}" data-nb="${t[0]}">${I(t[1])}<span>${t[2]}</span>${t[0]==='msg'&&un?`<em>${un>99?'99+':un}</em>`:''}</div>`).join('')}</div>`}
function nBindTabs(E){$$('[data-nb]',E).forEach(b=>b.onclick=()=>{const t=b.dataset.nb;if(t==='add'){nCreateMenu();return}if(t==='home'&&ZN.tab==='home')ZN.ord=null;ZN.tab=t;refreshLife()})}
function openXhs(){ZN.tab=ZN.tab||'home';vnTick();lifeOpen(rN)}
function rN(E){({home:rNHome,disc:rNDisc,msg:rNMsg,me:rNMe})[ZN.tab](E)}
function rNHome(E){const ids=nOrder(false);const L=ids.map(id=>S.L.xhs.find(n=>n.id===id)).filter(Boolean);const ps=places();
 E.innerHTML=`${SB()}<div class="zn-top"><div class="ib" data-closeapp>${I('back')}</div><div class="zn-tabs" data-sc>${NTABS.map(t=>`<span class="${ZN.ht===t[0]?'on':''}" data-ht="${t[0]}">${t[1]}</span>`).join('')}</div><div class="ib" data-srch>${I('search')}</div></div>
 ${ZN.ht==='disc'?`<div class="chips hx" data-sc>${['全部',...NCATS].map(c=>`<span class="chip ${ZN.cat===c?'on':''}" data-c="${c}">${c}</span>`).join('')}</div>`:''}
 ${ZN.ht==='near'?`<div class="chips hx" data-sc>${['全部','美食','景点','咖啡店'].map(c=>`<span class="chip ${ZN.pc===c?'on':''}" data-pc="${c}">${c}</span>`).join('')}<span class="chip" data-pls>${I('search','width:12px;height:12px;vertical-align:-1px')} 地点</span></div>`:''}
 <div class="scroll lsc" data-sc>${ZN.ht==='near'?`<div class="zn-near">${I('place','width:14px;height:14px')} ${S.L.so.priv.loc?'大致位置 · 旧城区附近':'未公开位置 · 按虚构的城市地点推荐'}<span data-locset>设置</span></div><div class="qhs" style="padding-top:4px">${ps.filter(p=>ZN.pc==='全部'||p.cat===ZN.pc).map(p=>`<div class="qcard" data-pl="${esc(p.name)}"><div class="photo" style="${bg(p.pics[0])}"><i>${esc(p.cat)}</i></div><b>${esc(p.name)}</b><span>${esc(p.dist)} · ${esc(p.area)}</span></div>`).join('')}</div>`:''}
 ${ZN.ht==='fol'?`<div class="zn-act" data-act>${I('bell','width:15px;height:15px')}<span>关注动态 · 新笔记、新视频、赞和收藏</span>${I('fwd','width:14px;height:14px')}</div>`:''}
 ${L.length?nFall(L)+`<div class="more" data-more>${busy.notes?'正在加载…':apiReady()?'加载更多笔记':'已经到底了 · 连接 API 后可以生成更多'}</div>`:`<div class="empty le"><div class="cap">nothing here</div><div class="ns">${ZN.ht==='fol'?'关注的人还没有发笔记。':'这里还没有笔记。'}</div><div class="lebt"><div class="btn o s" data-rec>去看看推荐</div></div></div>`}<div class="lend"></div></div>${nTabs()}`;
 on(E,'[data-closeapp]',closeApp);on(E,'[data-srch]',()=>nSearch(''));nBindTabs(E);nBindFall(E);on(E,'[data-rec]',()=>{ZN.ht='rec';refreshLife()});on(E,'[data-act]',openActivity);on(E,'[data-pls]',openPlaces);on(E,'[data-locset]',openVNSettings);
 on(E,'[data-more]',()=>{if(apiReady())genNotes('');});$$('[data-ht]',E).forEach(t=>t.onclick=()=>{ZN.ht=t.dataset.ht;refreshLife();const s=$('.lsc',E);if(s)s.scrollTop=0});
 $$('[data-c]',E).forEach(c=>c.onclick=()=>{ZN.cat=c.dataset.c;refreshLife()});$$('[data-pc]',E).forEach(c=>c.onclick=()=>{ZN.pc=c.dataset.pc;refreshLife()});$$('[data-pl]',E).forEach(c=>c.onclick=()=>openPlace(c.dataset.pl));
 const sc=$('.lsc',E);sc.onscroll=()=>{if(sc.scrollTop+sc.clientHeight>sc.scrollHeight-60&&apiReady()&&!busy.notes&&!E._asked&&L.length>8){E._asked=1;genNotes('',true)}}}
async function genNotes(q,auto){const j=await gen('notes',`为 ZOLIE NOTES 生成 6 篇图文笔记。约一半是上面角色发的（author 用角色名），其余是陌生博主（起自然的昵称）。分类从 ${NCATS.join('、')} 中选。${q?`都围绕「${q}」。`:''}可以有 1 篇在附近地点（loc 从：${places().slice(0,8).map(p=>p.name).join('、')} 里选，否则留空）。返回 JSON 数组：{"author":"名字","title":"标题 18 字内","body":"正文 2-5 句，分段用\\n","pics":["配图名 1-3 个"],"cat":"分类","tags":["话题 1-2 个"],"loc":"","likes":数字,"comments":[{"who":"名字","text":"评论"}]}`,{max:2200,needRoles:false,quiet:!!auto});
 const a=arr(j,'notes');if(!a||!a.length){if(!auto)toast('没有拿到新笔记，可能是网络或接口出错了，稍后再试',2000);return}const now=Date.now();
 const items=a.slice(0,8).map((x,i)=>{const c=roleBy(x.author);const ps=(Array.isArray(x.pics)?x.pics:[x.pic]).slice(0,4).map((p,k)=>bpic(p,(x.title||'')+k));const n=nNorm({id:uid(),cid:c?c.id:null,author:c?c.name:(str(x.author,16)||NICKS[i]),title:str(x.title,40),body:str(x.body,800),pics:ps,cat:NCATS.includes(x.cat)?x.cat:'日常生活',tags:(Array.isArray(x.tags)?x.tags:[]).map(t=>str(t,8).replace(/^#/,'')).filter(Boolean).slice(0,3),loc:placeBy(x.loc)?x.loc:'',likes:Math.max(0,Math.round(+x.likes||0)),ts:now-i*37e5});
  n.comments=cmts(x.comments,6).map(cm=>cNorm({who:cm.who,text:cm.text}));if(!c)sInfo(n.author);return n});
 S.L.xhs=items.concat(S.L.xhs).slice(0,220);save();refreshLife();if(!auto)toast('刷到 '+items.length+' 篇新笔记',1400)}
function nSearch(q0){let q=q0||'',tab='n',sort='hot';lifePush(E=>{const so=S.L.so;const all=S.L.xhs.filter(nVisible);const ql=q.toLowerCase();
 let ns=q?all.filter(n=>(n.title+n.body+n.tags.join(' ')+kName(ik(n))+n.loc+n.cat).toLowerCase().includes(ql)):[];if(sort==='new')ns.sort((a,b)=>b.ts-a.ts);else ns.sort((a,b)=>b.likes-a.likes);
 const us=q?[...new Set(all.map(ik).concat(Object.keys(so.str).map(n=>'s:'+n)).concat(roles().map(r=>r.id)))].filter(k=>kName(k).toLowerCase().includes(ql)):[];const ps=q?places().filter(p=>p.name.includes(q)||p.area.includes(q)||p.cat.includes(q)):[];
 E.innerHTML=`${SB()}<div class="zv-wh"><div class="ib" data-back>${I('back')}</div><div class="search zv-sb">${I('search')}<input data-q value="${esc(q)}" placeholder="搜索笔记、用户、地点" enterkeyhint="search"></div></div>
 ${q?`<div class="seg ul">${[['n','笔记 '+ns.length],['u','用户 '+us.length],['p','地点 '+ps.length]].map(t=>`<span class="${tab===t[0]?'on':''}" data-t="${t[0]}">${t[1]}</span>`).join('')}${tab==='n'?`<span class="zn-srt" data-sort>${sort==='hot'?'最热':'最新'} ${I('sort','width:12px;height:12px')}</span>`:''}</div>`:''}
 <div class="scroll" data-sc style="flex:1">${!q?`<div class="qsec"><b>搜索历史</b>${so.sq.length?'<span data-clr>清除</span>':''}</div><div class="chips" style="flex-wrap:wrap">${so.sq.map(s=>`<span class="chip" data-h="${esc(s)}">${esc(s)}</span>`).join('')||'<span class="g" style="font-size:12.5px">还没有搜索过。</span>'}</div><div class="qsec"><b>大家在搜</b></div><div class="chips" style="flex-wrap:wrap">${['龟背竹','一周穿搭','拉面','湖边','手账','护肤','书店','独居'].map(s=>`<span class="chip" data-h="${s}">${s}</span>`).join('')}</div>`:
 tab==='n'?(ns.length?nFall(ns):`<div class="empty"><div class="ns">没有找到「${esc(q)}」相关笔记。</div>${apiReady()?'<div class="lebt"><div class="btn d s" data-gen>生成相关笔记</div></div>':''}</div>`):tab==='u'?us.map(k=>`<div class="zs-urow" data-u="${esc(k)}">${mono(kMono(k),'av')}<div class="mt"><b>${esc(kShown(k))}</b><span>${esc(kInfo(k).bio)} · 粉丝 ${knum(kInfo(k).fans)}</span></div><div class="btn s ${isFol(k)?'o':'d'}" data-f="${esc(k)}">${isFol(k)?'已关注':'关注'}</div></div>`).join('')||'<div class="empty"><div class="ns">没有找到用户。</div></div>'
 :ps.map(p=>`<div class="zs-urow" data-p="${esc(p.name)}"><div class="photo zs-pth" style="${bg(p.pics[0])}"></div><div class="mt"><b>${esc(p.name)}</b><span>${esc(p.cat)} · ${esc(p.area)} · ${esc(p.dist)}</span></div></div>`).join('')||'<div class="empty"><div class="ns">没有找到地点。</div></div>'}<div class="lend"></div></div>`;
 bindHead(E);const qi=$('[data-q]',E);qi.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){q=qi.value.trim();if(q){so.sq=[q,...so.sq.filter(x=>x!==q)].slice(0,12);save()}refreshLife()}};if(!q)setTimeout(()=>qi.focus(),350);
 on(E,'[data-clr]',()=>{so.sq=[];save();refreshLife()});$$('[data-h]',E).forEach(c=>c.onclick=()=>{q=c.dataset.h;so.sq=[q,...so.sq.filter(x=>x!==q)].slice(0,12);save();refreshLife()});$$('[data-t]',E).forEach(t=>t.onclick=()=>{tab=t.dataset.t;refreshLife()});on(E,'[data-sort]',()=>{sort=sort==='hot'?'new':'hot';refreshLife()});
 nBindFall(E);$$('[data-u]',E).forEach(r=>r.onclick=e=>{if(e.target.closest('[data-f]')){toggleFol(r.dataset.u);refreshLife();return}openProfile(r.dataset.u,'n')});$$('[data-p]',E).forEach(r=>r.onclick=()=>openPlace(r.dataset.p));on(E,'[data-gen]',()=>genNotes(q))})}
/* ---- note detail ---- */
function linkBody(t){return esc(t).replace(/#([^\s#@，。！？,.!?]{1,12})/g,'<i class="zn-lnk" data-tag="$1">#$1</i>').replace(/@([^\s#@，。！？,.!?]{1,12})/g,'<i class="zn-lnk" data-atn="$1">@$1</i>').split('\n').map(p=>p?`<p>${p}</p>`:'<p class="sp"></p>').join('')}
function openNoteD(id){let idx=0,more=8;const o={sort:'hot',q:'',open:new Set()};lifePush(E=>{const n=S.L.xhs.find(x=>x.id===id);if(!n){E.innerHTML=subHead('note')+'<div class="empty"><div class="ns">笔记不存在或已被删除。</div></div>';bindHead(E);return}
 if(!E._seen){E._seen=1;n.views=(n.views||0)+1;histAdd('n',n.id);learn(n,'n',.5);save()}const k=ik(n);const mine=k==='me';const fol=isFol(k);const ra=Math.max(.75,Math.min(1.333,n.ratio||1));
 const rel=S.L.xhs.filter(x=>x!==n&&nVisible(x)&&(x.cat===n.cat||x.tags.some(t=>n.tags.includes(t))||ik(x)===k));const rel2=rel.concat(S.L.xhs.filter(x=>x!==n&&nVisible(x)&&!rel.includes(x))).slice(0,more);
 const goods=n.goods&&typeof sItem==='function'?sItem(n.goods):null;const coll=n.coll?S.L.so.colls.find(c=>c.id===n.coll):null;const vref=n.vref?S.L.videos.find(v=>v.id===n.vref):null;const fromV=n.fromVideo?S.L.videos.find(v=>v.id===n.fromVideo):null;
 E.innerHTML=`${SB()}<div class="hdr zn-dh"><div class="ib" data-back>${I('back')}</div><div class="zn-au" data-au>${mono(kMono(k),'zn-av2')}<b>${esc(kShown(k))}</b></div>${mine?'':`<div class="btn s ${fol?'o':'d'} zn-fb" data-fo>${fol?(isFan(k)?'互相关注':'已关注'):'关注'}</div>`}<div class="ib" data-share>${I('share')}</div><div class="ib" data-more>${I('more')}</div></div>
 <div class="scroll" data-sc style="flex:1">${n.type==='text'?`<div class="zn-tbig">${nCover(n,1)}</div>`:n.type==='video'&&vref?`<div class="photo zn-vbig" style="${bg(vref.cover||vref.pic)}" data-vp>${I('play','fill:#fff;stroke:none;width:44px;height:44px')}<span>在 ZOLIE VIDEO 中播放</span></div>`:
 `<div class="zn-car" data-car style="aspect-ratio:${ra}">${n.pics.map((p,i)=>`<div class="photo zn-slide" data-i="${i}" style="${bg(p)};filter:${(n.fx&&VFILT[n.fx[i]])||''}">${(n.itx&&n.itx[i]&&n.itx[i].t)?`<div class="zn-itx" style="left:${n.itx[i].x||10}%;top:${n.itx[i].y||70}%">${esc(n.itx[i].t)}</div>`:''}</div>`).join('')}</div>${n.pics.length>1?`<div class="zn-dots">${n.pics.map((_,i)=>`<i class="${i===idx?'on':''}"></i>`).join('')}</div>`:''}<div class="zn-cap g" data-capt>${esc(n.caps[idx]||'')}</div>`}
 <div class="pad24"><div class="ns zn-tt">${esc(n.title)}</div><div class="zn-bd">${linkBody(n.body)}</div>${n.tags.length?`<div class="zn-tags">${n.tags.map(t=>`<i data-tag="${esc(t)}">#${esc(t)}</i>`).join(' ')}</div>`:''}
 ${n.at&&n.at.length?`<div class="zn-tags">${n.at.map(a=>`<i data-atk="${esc(a)}">@${esc(kName(a))}</i>`).join(' ')}</div>`:''}
 ${n.loc?`<div class="zn-chip" data-loc>${I('place','width:13px;height:13px')}${esc(n.loc)}</div>`:''}${goods?`<div class="zn-goods" data-goods><div class="photo" style="${bg(goods.pic)}"></div><div class="mt"><b>${esc(goods.name)}</b><span>商店 · ¥${z2(goods.price)}</span></div>${I('fwd','width:14px;height:14px')}</div>`:''}
 ${coll?`<div class="zn-chip" data-coll>${I('layers','width:13px;height:13px')}合集 · ${esc(coll.name)}</div>`:''}${fromV?`<div class="zn-chip" data-fv>${I('video','width:13px;height:13px')}来自视频 · ${esc(fromV.title||fromV.cap)}</div>`:''}${n.toVideo&&S.L.videos.some(v=>v.id===n.toVideo)?`<div class="zn-chip" data-tv>${I('video','width:13px;height:13px')}已做成视频</div>`:''}
 <div class="zn-meta">${fmtFull(n.ts)}${kInfo(k).ip?' · IP属地 '+esc(kInfo(k).ip):''}${mine?` · ${({all:'公开',fans:'仅关注者',friends:'仅好友',me:'仅自己'})[n.vis]}`:''}</div>
 ${mine&&n.st!=='ok'?(n.st==='bad'?`<div class="zs-err">${I('info')}<div><b>未通过审核</b><span>${esc(n.why||'')}</span></div><div class="btn o s" data-ap>申诉</div></div>`:`<div class="zs-note">${stLabel(n.st)}${n.st==='sched'?' · '+new Date(n.schedAt).toLocaleString('zh-CN',{hour12:false}):''}</div>`):''}
 <div class="zn-ch"><b>共 ${cmtN(n)} 条评论</b><span class="zs-sort"><span data-s="hot" class="${o.sort==='hot'?'on':''}">热门</span><span data-s="new" class="${o.sort==='new'?'on':''}">最新</span><span data-qq>${I('search','width:14px;height:14px')}</span></span></div>${E._qs?`<div class="search" style="margin:4px 0 6px"><input data-qi value="${esc(o.q)}" placeholder="搜索评论"></div>`:''}
 <div data-cmlist>${cmtHTML(n,o)}</div></div><div class="zn-relh">相关推荐</div>${nFall(rel2)}${rel2.length>=more?'<div class="more" data-rm>继续看</div>':''}<div class="lend"></div></div>
 <div class="xbar zn-bar"><div class="xin" data-cm>说点什么…</div><span data-like class="${n.liked?'on':''}">${I('heart')}${knum(n.likes+(n.liked?1:0))}</span><span data-save class="${isSaved('n',n.id)?'on':''}">${I('bmk')}${knum(n.saves)}</span><span data-cmn>${I('cmt')}${cmtN(n)}</span></div>`;
 bindHead(E);const car=$('[data-car]',E);
 if(car){car.onscroll=()=>{const i=Math.round(car.scrollLeft/car.clientWidth);if(i!==idx){idx=i;$$('.zn-dots i',E).forEach((d,j)=>d.classList.toggle('on',j===i));const c=$('[data-capt]',E);if(c)c.textContent=n.caps[i]||''}};if(idx)requestAnimationFrame(()=>car.scrollLeft=idx*car.clientWidth);
  let lt=0,tm=null;car.onclick=e=>{const now=Date.now();if(now-lt<300){clearTimeout(tm);lt=0;if(!n.liked){n.liked=true;learn(n,'n',2);save();refreshLife()}const r=car.getBoundingClientRect();const h=el(`<div class="zv-burst" style="left:${e.clientX-r.left}px;top:${e.clientY-E.getBoundingClientRect().top}px">${I('heart','fill:#fff;stroke:none;width:80px;height:80px')}</div>`);E.appendChild(h);setTimeout(()=>h.remove(),800)}else{lt=now;tm=setTimeout(()=>nViewer(n,idx),300)}}}
 on(E,'[data-vp]',()=>openVPlayer(vref.id));on(E,'[data-au]',()=>openProfile(k,'n'));on(E,'[data-fo]',()=>{toggleFol(k);refreshLife()});on(E,'[data-share]',()=>shareSheet('n',n));
 on(E,'[data-more]',()=>{const a=[];if(mine){a.push({t:'编辑笔记',ic:'edit',fn:()=>nCreate(null,n)},{t:'加入合集',ic:'layers',fn:()=>pickColl(n,()=>refreshLife())},{t:'修改可见范围',ic:'eye',fn:()=>actions([['all','公开'],['fans','仅关注者'],['friends','仅好友'],['me','仅自己']].map(([kk,t])=>({t,fn:()=>{n.vis=kk;save();refreshLife()}})),'谁可以看')},{t:'做成视频',ic:'video',fn:()=>noteToVideo(n)},{t:'删除笔记',ic:'trash',dz:true,fn:()=>nDelete(n,true)})}
  else a.push({t:'不感兴趣',ic:'ban',fn:()=>{notInt(n,'n');pop()}},{t:'做成视频（转发创作）',ic:'video',fn:()=>noteToVideo(n)},{t:'举报',ic:'flag',fn:()=>reportSheet('笔记',n.id,'notes')},{t:'屏蔽 '+kName(k),ic:'ban',fn:()=>{muteK(k);pop()}});actions(a,n.title)});
 $$('[data-tag]',E).forEach(t=>t.onclick=()=>openTopic(t.dataset.tag,'n'));$$('[data-atn]',E).forEach(t=>t.onclick=()=>openProfile(kOf(t.dataset.atn),'n'));$$('[data-atk]',E).forEach(t=>t.onclick=()=>openProfile(t.dataset.atk,'n'));
 on(E,'[data-loc]',()=>openPlace(n.loc));on(E,'[data-goods]',()=>{if(typeof openItem==='function')openItem(goods.id)});on(E,'[data-coll]',()=>openColl(coll.id));on(E,'[data-fv]',()=>openVPlayer(fromV.id));on(E,'[data-tv]',()=>openVPlayer(n.toVideo));on(E,'[data-ap]',()=>appealItem(n,'notes'));
 $$('[data-s]',E).forEach(x=>x.onclick=()=>{o.sort=x.dataset.s;refreshLife()});on(E,'[data-qq]',()=>{E._qs=!E._qs;if(!E._qs)o.q='';refreshLife()});const qi=$('[data-qi]',E);if(qi)qi.onchange=()=>{o.q=qi.value.trim();refreshLife()};
 const cl=$('[data-cmlist]',E);cl._o=o;cmtBind(cl,n,'n',()=>refreshLife());const cm=()=>cmCompose(n,'n',null,'',()=>refreshLife());on(E,'[data-cm]',cm);on(E,'[data-cmn]',cm);
 on(E,'[data-like]',()=>{n.liked=!n.liked;if(n.liked)learn(n,'n',2);save();refreshLife()});on(E,'[data-save]',()=>saveTo('n',n,()=>refreshLife()));on(E,'[data-rm]',()=>{more+=8;refreshLife()});nBindFall(E,$('.zn-fall',E))})}
function nViewer(n,i){const ok=n.allow.save||n.cid==='me';const s=el(`<div class="zn-view"><div class="zn-vtop"><span data-n>${i+1} / ${n.pics.length}</span><div style="display:flex"><div class="ib" data-dl>${I('down','stroke:#fff')}</div><div class="ib" data-x>${I('x','stroke:#fff')}</div></div></div><div class="zn-vs">${n.pics.map((p,j)=>`<div><img src="${pic(p)}" style="filter:${(n.fx&&VFILT[n.fx[j]])||''}"></div>`).join('')}</div><div class="zn-vcap" data-c>${esc(n.caps[i]||'')}</div></div>`);P.appendChild(s);const sc=$('.zn-vs',s);requestAnimationFrame(()=>sc.scrollLeft=i*sc.clientWidth);
 sc.onscroll=()=>{const j=Math.round(sc.scrollLeft/sc.clientWidth);$('[data-n]',s).textContent=(j+1)+' / '+n.pics.length;$('[data-c]',s).textContent=n.caps[j]||'';i=j};$('[data-x]',s).onclick=()=>s.remove();
 $('[data-dl]',s).onclick=()=>{if(!ok){toast('作者没有开启保存图片');return}const a=document.createElement('a');a.href=pic(n.pics[i]);a.download='zolie_'+n.id+'_'+(i+1)+'.jpg';document.body.appendChild(a);a.click();a.remove();toast(isMobile?'已打开图片，长按可存到相册':'已保存',1400)}}
function nDelete(n,popAfter){confirmSheet('delete','删除这篇笔记？','删除后无法恢复。','删除',()=>{S.L.xhs=S.L.xhs.filter(x=>x!==n);unsave('n',n.id);S.L.so.colls.forEach(c=>c.ids=c.ids.filter(x=>x!==n.id));n.pics.forEach(p=>{if(!imgUsed(p))delImg(p)});save();if(popAfter)pop();refreshLife();toast('已删除',900)})}
/* ---- create note ---- */
function nCreateMenu(){actions([{t:'图文笔记',ic:'img',fn:()=>nCreate({type:'img'})},{t:'视频笔记',ic:'video',fn:()=>nCreate({type:'video'})},{t:'纯文字笔记',ic:'txt',fn:()=>nCreate({type:'text'})},{t:'从我的视频转为笔记',ic:'refresh',fn:()=>{const vs=S.L.videos.filter(v=>v.cid==='me');if(!vs.length){toast('你还没有发过视频');return}actions(vs.slice(0,12).map(v=>({t:v.title||v.cap||'无标题视频',ic:'video',fn:()=>videoToNote(v)})),'选择视频')}},{t:'草稿箱',ic:'file2',fn:()=>openStudio('nd')}],'发笔记')}
function nNewDraft(p){return Object.assign({type:'img',title:'',body:'',pics:[],caps:[],fx:[],itx:[],ratio:'auto',tags:[],loc:'',at:[],goods:'',coll:'',cmt:'all',vis:'all',save:1,schedAt:0,tst:{bg:'white',font:'serif',al:'left'},vd:null,cat:'日常生活'},p||{})}
function nCreate(preset,editN,fromDraft){const D=fromDraft?JSON.parse(JSON.stringify(fromDraft.d)):editN?nNewDraft({type:editN.type,title:editN.title,body:editN.body,pics:editN.pics.slice(),caps:editN.caps.slice(),fx:(editN.fx||[]).slice(),itx:(editN.itx||[]).slice(),tags:editN.tags.slice(),loc:editN.loc,at:(editN.at||[]).slice(),goods:editN.goods||'',coll:editN.coll||'',cmt:editN.allow.cmt,vis:editN.vis,save:editN.allow.save,tst:Object.assign({},editN.tst||{}),cat:editN.cat}):nNewDraft(preset);if(fromDraft)D._draft=fromDraft.id;
 let sel=0,up=null;lifePush(E=>{const lim=limited();const goods=D.goods&&typeof sItem==='function'?sItem(D.goods):null;const coll=S.L.so.colls.find(c=>c.id===D.coll);
 const media=D.type==='img'?`<div class="zn-thumbs" data-th>${D.pics.map((p,i)=>`<div class="photo ${i===sel?'on':''}" data-pi="${i}" style="${bg(p)};filter:${VFILT[D.fx[i]]||''}">${i===0?'<em>封面</em>':''}</div>`).join('')}${D.pics.length<9?`<div class="zn-add" data-add>${I('plus','stroke:#bbb')}<span>${D.pics.length}/9</span></div>`:''}</div>${D.pics.length?`<div class="g zs-hint">按住缩略图左右拖动可以排序 · 轻点编辑这张图</div><div class="zv-row"><span>图片比例</span><div class="zv-chips lt">${[['auto','原图'],['0.75','3:4'],['1','1:1'],['1.333','4:3']].map(r=>`<i class="${D.ratio===r[0]?'on':''}" data-ra="${r[0]}">${r[1]}</i>`).join('')}</div></div>`:''}`
 :D.type==='video'?(D.vd&&(D.vd.clips||D.vd.pics)?`<div class="zv-pv"><div class="photo zv-pvc" style="${bg(D.vd.cover||'')}"><span>${D.vd.clips?mmss(Math.round(D.vd.clips.reduce((n,c)=>n+c.e-c.s,0))):'图片视频'}</span></div><div class="zv-pva"><div class="btn d s" data-ved>剪辑</div><div class="btn o s" data-vcov>封面</div><div class="btn o s" data-vre>重选</div></div></div>${up&&up.t?`<div class="zs-up"><i style="width:${up.p}%"></i></div><div class="g zs-upt">${esc(up.t)}</div>`:''}`:`<div class="zv-src">${[['cam','camera','拍摄'],['up','video','上传视频'],['img','img','图片做视频']].map(o=>`<div data-vs="${o[0]}">${I(o[1])}<span>${o[2]}</span></div>`).join('')}</div>${up&&up.err?`<div class="zs-err">${I('info')}<div><b>上传失败</b><span>${esc(up.err)}</span></div></div>`:''}`)
 :`<div class="zn-tprev">${nCover(Object.assign({type:'text',title:D.title||'写下标题',body:D.body||'正文会显示在这里',tst:D.tst}),1.1)}</div><div class="zv-row"><span>背景</span><div class="zv-chips lt">${[['white','纯白'],['grey','浅灰'],['line','横线'],['grid','方格']].map(b=>`<i class="${D.tst.bg===b[0]?'on':''}" data-tb="${b[0]}">${b[1]}</i>`).join('')}</div></div><div class="zv-row"><span>字体</span><div class="zv-chips lt">${[['serif','宋体'],['sans','黑体']].map(b=>`<i class="${D.tst.font===b[0]?'on':''}" data-tf="${b[0]}">${b[1]}</i>`).join('')}</div></div><div class="zv-row"><span>排版</span><div class="zv-chips lt">${[['left','居左'],['center','居中']].map(b=>`<i class="${D.tst.al===b[0]?'on':''}" data-ta="${b[0]}">${b[1]}</i>`).join('')}</div></div>`;
 E.innerHTML=subHead(editN?'edit note':'new note',`<div class="tbt" data-dr>存草稿</div>`)+`<div class="seg ul">${[['img','图文'],['video','视频'],['text','纯文字']].map(t=>`<span class="${D.type===t[0]?'on':''}" data-ty="${t[0]}">${t[1]}</span>`).join('')}</div><div class="scroll" data-sc style="flex:1"><div class="pad24">${lim?`<div class="zs-warn">${I('shield')}<div><b>账号受限</b><span>暂时不能发布，可以先存草稿。</span></div></div>`:''}${D.fromVideo?'<div class="zs-note">由视频转为笔记 · 会自动关联原视频</div>':''}
 ${media}<div class="fld"><label>标题</label><input data-k="title" value="${esc(D.title)}" placeholder="填写标题会有更多赞哦" maxlength="30"></div><div class="fld"><label>正文</label><textarea data-k="body" rows="5" placeholder="添加正文，#话题 @朋友 都可以直接写">${esc(D.body)}</textarea>${emoRow()}</div>
 <div class="kv" data-tp><span>话题</span><span>${D.tags.map(t=>'#'+esc(t)).join(' ')||'添加话题'}</span></div><div class="kv" data-cat><span>分类</span><span>${esc(D.cat)}</span></div><div class="kv" data-loc><span>地点</span><span>${esc(D.loc||'不显示')}</span></div><div class="kv" data-at><span>@好友</span><span>${D.at.map(a=>'@'+esc(kName(a))).join(' ')||'提醒谁看'}</span></div>
 <div class="kv" data-goods><span>关联商品</span><span>${goods?esc(goods.name):'不关联'}</span></div><div class="kv" data-coll><span>关联合集</span><span>${coll?esc(coll.name):'不加入'}</span></div>
 <div class="kv" data-cmt><span>评论权限</span><span>${({all:'所有人',fol:'仅我关注的人',off:'关闭评论'})[D.cmt]}</span></div><div class="kv" data-vis><span>谁可以看</span><span>${({all:'公开',fans:'仅关注者',friends:'仅好友',me:'仅自己'})[D.vis]}</span></div>${D.type==='img'?`<div class="kv" data-sv><span>允许保存图片</span><span class="zs-sw ${D.save?'on':''}"><i></i></span></div>`:''}
 <div class="kv" data-sch><span>定时发布</span><span>${D.schedAt?new Date(D.schedAt).toLocaleString('zh-CN',{hour12:false,month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}):'立即发布'}</span></div></div><div class="lend"></div></div>
 <div class="qibar"><div class="btn o" data-dr2 style="flex:1">存草稿</div><div class="btn d ${lim?'dis':''}" data-pub style="flex:2">${editN?'保存修改':D.schedAt?'定时发布':'发布笔记'}</div></div>`;
 bindHead(E);$$('[data-k]',E).forEach(i=>i.oninput=()=>{D[i.dataset.k]=i.value});const ta=$('[data-k="body"]',E);bindEmo(E,ta);$$('[data-emo]',E).forEach(b=>b.addEventListener('click',()=>{D.body=ta.value}));
 $$('[data-ty]',E).forEach(t=>t.onclick=()=>{if(editN){toast('已发布的笔记不能改类型');return}D.type=t.dataset.ty;refreshLife()});
 on(E,'[data-add]',()=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.multiple=true;i.style.display='none';document.body.appendChild(i);i.onchange=async()=>{const fs=[...i.files].slice(0,9-D.pics.length);i.remove();if(!fs.length)return;toast('正在处理…',1000);for(const f of fs){try{D.pics.push(await vImg(f,1400));S.L.so.mat.imgs=[D.pics[D.pics.length-1]].concat(S.L.so.mat.imgs||[]).slice(0,60)}catch(e){toast('有一张图片读取失败',1400)}}refreshLife()};i.click()});
 const th=$('[data-th]',E);if(th)nDragSort(th,D,()=>refreshLife(),i=>{sel=i;nImgTool(D,i,()=>refreshLife())});
 $$('[data-ra]',E).forEach(b=>b.onclick=()=>{D.ratio=b.dataset.ra;refreshLife()});$$('[data-tb]',E).forEach(b=>b.onclick=()=>{D.tst.bg=b.dataset.tb;refreshLife()});$$('[data-tf]',E).forEach(b=>b.onclick=()=>{D.tst.font=b.dataset.tf;refreshLife()});$$('[data-ta]',E).forEach(b=>b.onclick=()=>{D.tst.al=b.dataset.ta;refreshLife()});
 $$('[data-vs]',E).forEach(b=>b.onclick=()=>{D.vd=D.vd||vNewDraft({cat:N2V[D.cat]});const t=b.dataset.vs;if(t==='cam')vCamera({draft:D.vd,after:()=>refreshLife()});if(t==='up')vUpload(D.vd,u=>{up=u;refreshLife()});if(t==='img'){const i=document.createElement('input');i.type='file';i.accept='image/*';i.multiple=true;i.style.display='none';document.body.appendChild(i);i.onchange=async()=>{const fs=[...i.files].slice(0,9);i.remove();const ks=[];for(const f of fs)ks.push(await vImg(f,1200));if(ks.length){D.vd.pics=ks;D.vd.cover=ks[0];D.vd.dur=Math.max(6,ks.length*3.5)}refreshLife()};i.click()}});
 on(E,'[data-ved]',()=>vEditor(D.vd));on(E,'[data-vcov]',()=>vCover(D.vd));on(E,'[data-vre]',()=>{D.vd=null;up=null;refreshLife()});
 on(E,'[data-tp]',()=>pickTopics(D.tags,t=>{D.tags=t;refreshLife()}));on(E,'[data-cat]',()=>actions(NCATS.map(c=>({t:c,fn:()=>{D.cat=c;refreshLife()}})),'分类'));on(E,'[data-loc]',()=>pickPlace(D.loc,p=>{D.loc=p;refreshLife()}));on(E,'[data-at]',()=>pickRoles(D.at,a=>{D.at=a;refreshLife()}));
 on(E,'[data-goods]',()=>{const its=(S.L.shop.items||[]).slice(0,30);actions([{t:'不关联',ic:'x',fn:()=>{D.goods='';refreshLife()}}].concat(its.map(it=>({t:it.name+' · ¥'+z2(it.price),ic:'bag',fn:()=>{D.goods=it.id;refreshLife()}}))),'关联商店里的商品')});
 on(E,'[data-coll]',()=>actions([{t:'不加入',ic:'x',fn:()=>{D.coll='';refreshLife()}}].concat(S.L.so.colls.map(c=>({t:c.name,ic:'layers',fn:()=>{D.coll=c.id;refreshLife()}}))).concat([{t:'新建合集',ic:'plus',fn:()=>collEdit(null,c=>{D.coll=c.id;refreshLife()})}]),'加入合集'));
 on(E,'[data-cmt]',()=>actions([['all','所有人'],['fol','仅我关注的人'],['off','关闭评论']].map(([k,t])=>({t,fn:()=>{D.cmt=k;refreshLife()}})),'评论权限'));on(E,'[data-vis]',()=>actions([['all','公开'],['fans','仅关注者'],['friends','仅好友'],['me','仅自己']].map(([k,t])=>({t,fn:()=>{D.vis=k;refreshLife()}})),'谁可以看'));
 on(E,'[data-sv]',()=>{D.save=D.save?0:1;refreshLife()});on(E,'[data-sch]',()=>pickTime(D.schedAt,t=>{D.schedAt=t;refreshLife()}));
 const dr=()=>{const so=S.L.so;const d=JSON.parse(JSON.stringify(D));const ex=so.drafts.find(x=>x.id===D._draft);if(ex){ex.d=d;ex.ts=Date.now()}else{D._draft=uid();so.drafts.unshift({id:D._draft,t:'n',d,ts:Date.now()})}save();pop();toast('已存入草稿箱',1100)};on(E,'[data-dr]',dr);on(E,'[data-dr2]',dr);
 on(E,'[data-pub]',()=>{if(limited()){toast('账号受限中，暂时不能发布');return}if(D.type==='img'&&!D.pics.length){toast('至少添加一张图片');return}if(D.type==='video'&&!(D.vd&&(D.vd.clips||D.vd.pics))){toast('先拍摄或上传视频');return}if(D.type==='text'&&!D.title&&!D.body){toast('写点什么吧');return}if(up&&up.p<100){toast('还在处理中');return}nDoPublish(D,editN)})})}
function nDragSort(th,D,R,tap){$$('[data-pi]',th).forEach(d=>{let x0=0,y0=0,drag=false,lp=null,i0=+d.dataset.pi;d.style.touchAction='pan-y';
 d.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY;drag=false;lp=setTimeout(()=>{drag=true;d.classList.add('drag');d.setPointerCapture(e.pointerId);navigator.vibrate&&navigator.vibrate(8)},260)});
 d.addEventListener('pointermove',e=>{if(!drag){if(Math.hypot(e.clientX-x0,e.clientY-y0)>8)clearTimeout(lp);return}d.style.transform=`translateX(${e.clientX-x0}px) scale(1.06)`});
 d.addEventListener('pointerup',e=>{clearTimeout(lp);if(!drag){if(Math.hypot(e.clientX-x0,e.clientY-y0)<8)tap(i0);return}drag=false;d.classList.remove('drag');d.style.transform='';const w=d.offsetWidth+8;const j=Math.max(0,Math.min(D.pics.length-1,i0+Math.round((e.clientX-x0)/w)));if(j!==i0){for(const k of ['pics','caps','fx','itx']){const a=D[k];while(a.length<D.pics.length)a.push(k==='itx'?null:'');const [m]=a.splice(i0,1);a.splice(j,0,m)}}R()});
 d.addEventListener('pointercancel',()=>{clearTimeout(lp);drag=false;d.classList.remove('drag');d.style.transform=''})})}
function nImgTool(D,i,R){const p=D.pics[i];const s=openSheet(`<div class="sh"><div class="cap">image ${i+1} / ${D.pics.length}</div></div><div class="sc pad24"><div class="photo zn-itp" style="${bg(p)};filter:${VFILT[D.fx[i]]||''}">${D.itx[i]&&D.itx[i].t?`<div class="zn-itx" style="left:${D.itx[i].x}%;top:${D.itx[i].y}%">${esc(D.itx[i].t)}</div>`:''}</div>
 <div class="zv-fx lt">${Object.keys(VFILT).map(f=>`<div class="${(D.fx[i]||'原图')===f?'on':''}" data-fx="${f}"><div class="photo" style="${bg(p)};filter:${VFILT[f]}"></div><span>${f}</span></div>`).join('')}</div>
 <div class="fld"><label>图片说明</label><input data-cap value="${esc(D.caps[i]||'')}" placeholder="这张图想说的话"></div><div class="fld"><label>图片上的文字</label><input data-itx value="${esc((D.itx[i]||{}).t||'')}" placeholder="叠在图片上的一句话"></div></div>
 <div class="ft" style="flex-wrap:wrap"><div class="btn o s" data-cov>设为封面</div><div class="btn o s" data-crop>裁剪</div><div class="btn o s" data-rm>删除</div><div class="btn d s" data-ok>完成</div></div>`);
 $$('[data-fx]',s).forEach(b=>b.onclick=()=>{D.fx[i]=b.dataset.fx==='原图'?'':b.dataset.fx;$$('[data-fx]',s).forEach(x=>x.classList.toggle('on',x===b));$('.zn-itp',s).style.filter=VFILT[b.dataset.fx]||''});
 const keep=()=>{D.caps[i]=$('[data-cap]',s).value.trim();const t=$('[data-itx]',s).value.trim();D.itx[i]=t?{t,x:8,y:72}:null};
 $('[data-ok]',s).onclick=()=>{keep();closeSheet();R()};$('[data-cov]',s).onclick=()=>{keep();for(const k of ['pics','caps','fx','itx']){const a=D[k];while(a.length<D.pics.length)a.push('');const [m]=a.splice(i,1);a.unshift(m)}closeSheet();R();toast('已设为封面',800)};
 $('[data-rm]',s).onclick=()=>{for(const k of ['pics','caps','fx','itx'])D[k].splice(i,1);closeSheet();R()};
 $('[data-crop]',s).onclick=()=>{keep();closeSheet();setTimeout(()=>actions([['3:4',.75],['1:1',1],['4:3',4/3],['9:16',9/16]].map(([t,r])=>({t:'裁剪为 '+t,fn:async()=>{const k=await cropImg(p,r);if(k){D.pics[i]=k;R();toast('已裁剪',800)}}})),'裁剪（居中）'),80)}}
async function cropImg(k,r){const src=pic(k);try{const im=await new Promise((a,b)=>{const i=new Image();i.onload=()=>a(i);i.onerror=b;i.src=src});let w=im.width,h=im.height,sw=w,sh=h;if(w/h>r)sw=h*r;else sh=w/r;const c=document.createElement('canvas');const sc=Math.min(1,1400/Math.max(sw,sh));c.width=Math.round(sw*sc);c.height=Math.round(sh*sc);c.getContext('2d').drawImage(im,(w-sw)/2,(h-sh)/2,sw,sh,0,0,c.width,c.height);const nk=await putImg(c.toDataURL('image/jpeg',.86));S.L.so.rat[nk]=c.width/c.height;return nk}catch(e){toast('裁剪失败');return null}}
function nDoPublish(D,editN){const so=S.L.so;const txt=D.title+' '+D.body+' '+D.tags.join(' ')+' '+D.caps.join(' ');const bodyTags=(D.body.match(/#([^\s#@，。！？,.!?]{1,12})/g)||[]).map(t=>t.slice(1));const tags=[...new Set(D.tags.concat(bodyTags))].slice(0,6);
 const ratio=D.ratio==='auto'?(D.type==='text'?.75:ratioOf(D.pics[0])):+D.ratio;let n=editN;
 if(!n){n=nNorm({id:uid(),cid:'me',author:S.me.name,likes:0,saves:0,comments:[],ts:Date.now()});S.L.xhs.unshift(n)}
 Object.assign(n,{type:D.type,title:D.title,body:D.body,pics:D.type==='img'?D.pics.slice():D.type==='video'?[D.vd.cover||(D.vd.pics||[])[0]||'b:paper']:[],caps:D.caps.slice(),fx:D.fx.slice(),itx:D.itx.slice(),tags,cat:D.cat,loc:D.loc,at:D.at.slice(),goods:D.goods,coll:D.coll,vis:D.vis,allow:{cmt:D.cmt,save:D.save},schedAt:D.schedAt,ratio,tst:D.tst,fromVideo:D.fromVideo||n.fromVideo||''});n.pic=n.pics[0]||'';
 if(D.type==='video'&&!editN){const V=D.vd;V.title=D.title;V.cap=D.body;V.tags=tags;V.loc=D.loc;V.vis=D.vis;V.cat=N2V[D.cat]||'生活';const v=vNorm({id:uid(),cid:'me',author:S.me.name,title:V.title,cap:V.cap,tags,cat:V.cat,music:V.music,pic:V.cover||(V.pics||[])[0]||'b:paper',cover:V.cover,pics:V.pics||[V.cover||'b:paper'],clips:V.clips,dur:V.clips?0:V.dur,ed:V.ed,subs:V.subs,loc:V.loc,vis:V.vis,allow:{cmt:D.cmt==='off'?0:1,dl:1,fwd:1,duet:1},likes:0,saves:0,shares:0,plays:0,comments:[],ts:Date.now(),fromNote:n.id});if(v.clips)v.dur=vDur(v);submitItem(v,'video',txt);S.L.videos.unshift(v);n.vref=v.id}
 if(D.coll){const c=so.colls.find(x=>x.id===D.coll);if(c&&!c.ids.includes(n.id))c.ids.unshift(n.id)}if(D.fromVideo){const v=S.L.videos.find(x=>x.id===D.fromVideo);if(v)v.toNote=n.id}
 const ok=submitItem(n,'notes',txt);if(D._draft)so.drafts=so.drafts.filter(x=>x.id!==D._draft);
 if(ok&&!editN)D.at.forEach(id=>{if(C(id))setTimeout(()=>sendCard(id,{ic:'note',tag:'笔记',title:n.title||'一篇笔记',sub:'@了你 · ZOLIE NOTES'},true),1200)});
 if(!editN&&D.type==='img')D.pics.slice(0,3).forEach(k=>{if(!String(k).startsWith('b:'))addPhoto(k,'me','notes',n.title)});save();pop();ZN.tab='me';ZN.ptab='n';refreshLife();toast(ok?(n.st==='sched'?'已设置定时发布':'已提交，审核中…'):'未通过审核，可以在笔记里申诉',1800)}
/* ---- discover tab (notes) ---- */
function rNDisc(E){const so=S.L.so;const all=S.L.xhs.filter(nVisible);const tps=so.topics.filter(t=>t.st==='ok');
 E.innerHTML=`${SB()}<div class="zv-wh"><div class="ib" data-closeapp>${I('back')}</div><div class="search zv-sb" data-srch>${I('search')}<span class="g">搜索笔记、用户、地点</span></div></div><div class="scroll" data-sc style="flex:1">
 <div class="qsec"><b>话题广场</b><span data-all>全部话题</span></div><div class="zn-tps">${tps.slice(0,8).map(t=>{const c=all.filter(n=>n.tags.includes(t.name));return `<div data-tp="${esc(t.name)}"><div class="photo" style="${c[0]?bg(c[0].pic):''}"></div><b>#${esc(t.name)}</b><span>${knum(t.bp+c.length*37)} 人参与</span></div>`}).join('')}</div>
 <div class="qsec"><b>分类</b></div><div class="zn-cats">${NCATS.map(c=>`<span data-c="${c}">${c}</span>`).join('')}</div>
 <div class="qsec"><b>附近与地点</b><span data-pls>全部地点</span></div><div class="qhs">${places().slice(0,8).map(p=>`<div class="qcard" data-pl="${esc(p.name)}"><div class="photo" style="${bg(p.pics[0])}"><i>${esc(p.cat)}</i></div><b>${esc(p.name)}</b><span>${esc(p.dist)}</span></div>`).join('')}</div>
 <div class="qsec"><b>热门合集与收藏</b><span data-fd>我的收藏夹</span></div><div class="zn-lst">${[['f','我的收藏夹',so.fold.reduce((a,f)=>a+f.items.length,0)+' 个内容'],['c','我的合集',so.colls.length+' 个合集'],['a','关注动态','关注的人在做什么'],['s','创作空间','草稿、数据、评论管理']].map(x=>`<div data-go="${x[0]}"><b>${x[1]}</b><span>${x[2]}</span>${I('fwd','width:14px;height:14px')}</div>`).join('')}</div><div class="lend"></div></div>${nTabs()}`;
 on(E,'[data-closeapp]',closeApp);on(E,'[data-srch]',()=>nSearch(''));on(E,'[data-all]',()=>openTopics('n'));on(E,'[data-pls]',openPlaces);on(E,'[data-fd]',openFolders);nBindTabs(E);
 $$('[data-tp]',E).forEach(t=>t.onclick=()=>openTopic(t.dataset.tp,'n'));$$('[data-c]',E).forEach(c=>c.onclick=()=>{ZN.tab='home';ZN.ht='disc';ZN.cat=c.dataset.c;refreshLife()});$$('[data-pl]',E).forEach(c=>c.onclick=()=>openPlace(c.dataset.pl));
 $$('[data-go]',E).forEach(g=>g.onclick=()=>({f:openFolders,c:()=>openColls(),a:openActivity,s:()=>openStudio('pub')})[g.dataset.go]())}
function rNMsg(E){vnCenter(E,'notes');E.insertAdjacentHTML('beforeend',nTabs());nBindTabs(E)}
function rNMe(E){profileBody(E,'me','n',true);E.insertAdjacentHTML('beforeend',nTabs());nBindTabs(E)}
/* ---- shared profile ---- */
function openProfile(k,from){if(!k)return;if(k==='me'&&false)return;lifePush(E=>profileBody(E,k,from,false))}
function profileBody(E,k,from,isTab){const so=S.L.so;const me=k==='me';const inf=kInfo(k);const st=isTab?(from==='v'?ZV:ZN):E;if(!st.ptab)st.ptab=from==='v'?'v':'n';
 const notes=S.L.xhs.filter(n=>ik(n)===k&&(me||nVisible(n)));const vids=S.L.videos.filter(v=>ik(v)===k&&(me||visible(v)));const likedN=me?S.L.xhs.filter(n=>n.liked):[];const likedV=me?S.L.videos.filter(v=>v.liked):[];
 const gotL=notes.concat(vids).reduce((a,x)=>a+x.likes+(x.saves||0),0);const blk=isBlk(k);const role=kRole(k);
 const tabs=[['n','笔记 '+notes.length],['v','视频 '+vids.length],['f','收藏'],['l','喜欢'],['c','合集'],['i','资料']];
 let body='';const tb=st.ptab;
 if(blk&&!me)body='<div class="empty"><div class="ns">你已拉黑 TA，看不到 TA 的内容。</div></div>';
 else if(tb==='n')body=notes.length?nFall(notes):`<div class="empty"><div class="ns">${me?'还没有发过笔记。':'TA 还没有发过笔记。'}</div>${me?'<div class="lebt"><div class="btn d s" data-newn>发一篇笔记</div></div>':''}</div>`;
 else if(tb==='v')body=vids.length?`<div class="zv-grid">${vids.map(v=>`<div class="photo" data-v="${v.id}" style="${bg(v.cover||v.pic)}">${me&&v.st!=='ok'?`<em class="zs-st ${v.st}">${stLabel(v.st)}</em>`:''}${me&&v.vis!=='all'?`<em class="zs-st">${({fans:'仅关注者',friends:'仅好友',me:'仅自己'})[v.vis]}</em>`:''}<span>${I('play','stroke:#fff;width:11px;height:11px')} ${knum(v.plays)}</span></div>`).join('')}</div>`:`<div class="empty"><div class="ns">${me?'还没有发过视频。':'TA 还没有发过视频。'}</div>${me?'<div class="lebt"><div class="btn d s" data-newv>发一条视频</div></div>':''}</div>`;
 else if(tb==='f')body=me?`<div class="zn-folds">${so.fold.map(f=>`<div data-f="${f.id}"><div class="photo" style="${f.cover?bg(f.cover):f.items[0]?bg(itemCover(f.items[0])):''}">${f.items.length?'':I('fold','stroke:#ccc')}</div><b>${esc(f.name)}</b><span>${f.items.length} · ${f.pub?'公开':'私密'}</span></div>`).join('')}<div data-nf><div class="photo zn-nf">${I('plus','stroke:#bbb')}</div><b>新建收藏夹</b><span>&nbsp;</span></div></div>`:(hash(k)%2?'<div class="empty"><div class="ns">TA 隐藏了收藏。</div></div>':nFall(S.L.xhs.filter(n=>nVisible(n)&&ik(n)!==k&&hash(n.id+k)%5===0).slice(0,6)));
 else if(tb==='l')body=me?(likedN.length||likedV.length?nFall(likedN)+(likedV.length?`<div class="zn-relh">喜欢的视频</div><div class="zv-grid">${likedV.map(v=>`<div class="photo" data-v="${v.id}" style="${bg(v.cover||v.pic)}"></div>`).join('')}</div>`:''):'<div class="empty"><div class="ns">还没有喜欢的内容。</div></div>'):(hash(k)%3===0?'<div class="empty"><div class="ns">TA 隐藏了喜欢。</div></div>':nFall(S.L.xhs.filter(n=>nVisible(n)&&ik(n)!==k&&hash(k+n.id)%4===0).slice(0,6)));
 else if(tb==='c'){const cs=me?so.colls:[];body=cs.length?`<div class="zn-lst">${cs.map(c=>`<div data-co="${c.id}"><div class="photo zs-pth" style="${c.cover?bg(c.cover):c.ids[0]&&itemBy('n',c.ids[0])?bg(itemBy('n',c.ids[0]).pic):''}"></div><b>${esc(c.name)}</b><span>${c.ids.length} 篇 · ${c.pub?'公开':'私密'}</span>${I('fwd','width:14px;height:14px')}</div>`).join('')}</div>${me?'<div class="more" data-nc>新建合集</div>':''}`:`<div class="empty"><div class="ns">${me?'还没有合集。':'TA 还没有公开合集。'}</div></div>`}
 else body=`<div class="pad24">${[['昵称',kName(k)],['简介',inf.bio||'—'],['IP属地',inf.ip||'未展示'],['身份',me?'账号主人':role?'角色 · '+(role.rel||'联系人'):'ZOLIE 用户'],['关注',knum(inf.fol)],['粉丝',knum(inf.fans)]].concat(me?[['账号状态',limited()?'受限至 '+new Date(so.lim).toLocaleString('zh-CN',{hour12:false}):so.strikes?'正常 · 违规记录 '+so.strikes+' 次':'正常']]:[]).map(x=>`<div class="kv ro"><span>${x[0]}</span><span>${esc(x[1])}</span></div>`).join('')}</div>`;
 const fol=isFol(k),fan=isFan(k);const f=so.fol[k];
 E.innerHTML=`${SB()}<div class="zs-ph"><div class="photo zs-pcov" style="${inf.cover?bg(inf.cover):''}"></div><div class="zs-ptop">${isTab?`<div class="ib zs-wb" data-closeapp>${I('back')}</div>`:`<div class="ib zs-wb" data-back>${I('back')}</div>`}<div style="display:flex;gap:6px">${me?`<div class="ib zs-wb" data-set>${I('gear')}</div>`:''}<div class="ib zs-wb" data-pm>${I('more')}</div></div></div></div>
 <div class="scroll" data-sc style="flex:1"><div class="zs-pinfo">${mono(kMono(k),'zs-pav')}<div class="ns zs-pn">${esc(kShown(k))}${f&&f.star?' <span class="g" style="font-size:12px">特别关注</span>':''}</div>${f&&f.remark?`<div class="g zs-pid">昵称 ${esc(kName(k))}</div>`:''}<div class="zs-pb">${esc(inf.bio||(me?'点击编辑资料，写一句简介':'这个人很安静。'))}</div>${inf.ip?`<div class="g zs-pid">IP属地：${esc(inf.ip)}</div>`:''}
 <div class="zs-pst"><div data-fl="fol"><b>${knum(inf.fol)}</b><span>关注</span></div><div data-fl="fans"><b>${knum(inf.fans)}</b><span>粉丝</span></div><div><b>${knum(gotL)}</b><span>获赞与收藏</span></div></div>
 <div class="zs-pbt">${me?`<div class="btn o s" data-edit>编辑资料</div><div class="btn o s" data-cc>创作者中心</div><div class="btn o s" data-studio>创作空间</div>`:`<div class="btn s ${fol?'o':'d'}" data-fo>${blk?'已拉黑':fol?(fan?'互相关注':'已关注'):fan?'回关':'关注'}</div><div class="btn o s" data-dm>私信</div>${role?'<div class="btn o s" data-chat>聊天</div>':''}`}</div></div>
 <div class="seg ul zs-ptabs">${tabs.map(t=>`<span class="${tb===t[0]?'on':''}" data-pt="${t[0]}">${t[1]}</span>`).join('')}</div>${body}<div class="lend"></div></div>`;
 bindHead(E);on(E,'[data-closeapp]',closeApp);$$('[data-pt]',E).forEach(t=>t.onclick=()=>{st.ptab=t.dataset.pt;refreshLife()});nBindFall(E);
 $$('[data-v]',E).forEach(d=>d.onclick=()=>{const ids=$$('[data-v]',E).map(x=>x.dataset.v);openVPlayer(d.dataset.v,ids,kName(k))});
 on(E,'[data-fo]',()=>{if(blk){blockK(k,false);refreshLife();return}toggleFol(k);refreshLife()});on(E,'[data-dm]',()=>openDM(k));on(E,'[data-chat]',()=>openChat(k));
 on(E,'[data-newn]',nCreateMenu);on(E,'[data-newv]',()=>vPublish());on(E,'[data-edit]',editMe);on(E,'[data-set]',openVNSettings);on(E,'[data-cc]',vCreator);on(E,'[data-studio]',()=>openStudio('pub'));
 $$('[data-fl]',E).forEach(b=>b.onclick=()=>openFollows(k,b.dataset.fl));$$('[data-f]',E).forEach(b=>b.onclick=()=>openFolder(b.dataset.f));on(E,'[data-nf]',()=>foldEdit(null));$$('[data-co]',E).forEach(b=>b.onclick=()=>openColl(b.dataset.co));on(E,'[data-nc]',()=>collEdit(null));
 on(E,'[data-pm]',()=>{const a=[{t:'分享主页',ic:'share',fn:()=>shareSheet('p',{k})}];if(me)a.push({t:'设置',ic:'gear',fn:openVNSettings},{t:'我的收藏夹',ic:'fold',fn:openFolders},{t:'稍后观看',ic:'later',fn:()=>vListPage('稍后观看',so.later)},{t:'观看历史',ic:'hist',fn:vHistory});
  else{a.push({t:f&&f.remark?'修改备注':'设置备注',ic:'edit',fn:()=>input1('remark','备注名','给 TA 起一个只有你看得到的名字','保存',v=>{if(!so.fol[k]){toast('先关注 TA 才能设置备注');return}so.fol[k].remark=str(v,12);save();refreshLife()})});
   if(fol)a.push({t:f.star?'取消特别关注':'特别关注',ic:'star',fn:()=>{f.star=!f.star;save();refreshLife();toast(f.star?'已设为特别关注，TA 的内容会优先推荐':'已取消',1200)}});
   a.push({t:so.mute.includes(k)?'取消屏蔽 TA 的作品':'屏蔽 TA 的作品',ic:'eye',fn:()=>{muteK(k);refreshLife()}},{t:blk?'解除拉黑':'拉黑',ic:'ban',dz:!blk,fn:()=>{blockK(k);refreshLife()}},{t:'举报',ic:'flag',fn:()=>reportSheet('用户',k,from==='v'?'video':'notes')})}actions(a,kName(k))})}
function editMe(){const so=S.L.so;const s=form({cap:'profile',title:'编辑资料',fields:[{k:'name',label:'昵称（和整个手机共用）',val:S.me.name,max:16},{k:'bio',label:'简介',val:so.meP.bio,type:'area',rows:3},{k:'region',label:'IP属地展示（在设置里开关）',val:so.priv.region,ph:'比如：上海',max:8}],extra:`<div class="fld"><label>主页背景图</label><div style="display:flex;gap:10px"><div class="btn o s" data-cv>选择图片</div>${so.meP.cover?'<div class="btn o s" data-cvx>移除</div>':''}</div></div>`,
 onok:v=>{if(!v.name){toast('昵称不能为空');return false}if(modCheck(v.name+v.bio)){toast('资料包含不允许的内容');return false}S.me.name=v.name;so.meP.bio=v.bio;so.priv.region=v.region;save();refreshLife()}});
 $('[data-cv]',s).onclick=async()=>{const f=await pickFile('image/*');if(!f)return;so.meP.cover=await vImg(f,1200);save();toast('背景图已更新',900);refreshLife()};on(s,'[data-cvx]',()=>{so.meP.cover='';save();refreshLife()})}
function openFollows(k,type){let tab=type;lifePush(E=>{const so=S.L.so;const me=k==='me';let L;
 if(me)L=tab==='fol'?Object.keys(so.fol).sort((a,b)=>(so.fol[b].star?1:0)-(so.fol[a].star?1:0)||so.fol[b].ts-so.fol[a].ts):so.fans.slice().reverse().map(f=>f.k);else{const h=hash(k);L=[...Array(8)].map((_,i)=>'s:'+NICKS[(h+i*5)%NICKS.length]).filter((v,i,a)=>a.indexOf(v)===i)}
 E.innerHTML=subHead(me?'my people':kName(k))+`<div class="seg ul">${[['fol','关注'],['fans','粉丝']].map(t=>`<span class="${tab===t[0]?'on':''}" data-t="${t[0]}">${t[1]}</span>`).join('')}</div><div class="scroll" data-sc style="flex:1">${L.length?L.map(x=>{const f=isFol(x),fa=isFan(x),st=so.fol[x]&&so.fol[x].star;return `<div class="zs-urow" data-u="${esc(x)}">${mono(kMono(x),'av')}<div class="mt"><b>${esc(kShown(x))}${st?' · 特别关注':''}</b><span>${f&&fa?'互相关注':fa?'关注了你':esc(kInfo(x).bio||'')}</span></div>${x==='me'?'':`<div class="btn s ${f?'o':'d'}" data-f="${esc(x)}">${f?(fa?'互关':'已关注'):fa?'回关':'关注'}</div>`}</div>`}).join(''):'<div class="empty"><div class="ns">这里还是空的。</div></div>'}<div class="lend"></div></div>`;
 bindHead(E);$$('[data-t]',E).forEach(t=>t.onclick=()=>{tab=t.dataset.t;refreshLife()});
 $$('[data-u]',E).forEach(r=>{const x=r.dataset.u;r.onclick=e=>{if(e.target.closest('[data-f]')){toggleFol(x);refreshLife();return}openProfile(x,'n')};if(me)longPress(r,()=>actions([{t:'特别关注',ic:'star',fn:()=>{if(!so.fol[x])toggleFol(x,true);so.fol[x].star=!so.fol[x].star;save();refreshLife()}},{t:'设置备注',ic:'edit',fn:()=>input1('remark','备注名','备注','保存',v=>{if(!so.fol[x])toggleFol(x,true);so.fol[x].remark=str(v,12);save();refreshLife()})},{t:'屏蔽作品',ic:'eye',fn:()=>{muteK(x);refreshLife()}},{t:'私信',ic:'chat',fn:()=>openDM(x)},{t:'拉黑',ic:'ban',dz:true,fn:()=>{blockK(x,true);refreshLife()}}],kName(x)))})})}
function openActivity(){lifePush(E=>{const so=S.L.so;const fk=Object.keys(so.fol).filter(k=>!hiddenK(k));const ev=[];
 S.L.xhs.forEach(n=>{const k=ik(n);if(fk.includes(k)&&nVisible(n))ev.push({ts:n.ts,k,t:'发布了新笔记',n})});S.L.videos.forEach(v=>{const k=ik(v);if(fk.includes(k)&&visible(v))ev.push({ts:v.ts,k,t:'发布了新视频',v})});
 fk.filter(k=>String(k).startsWith('s:')).forEach(k=>{const h=hash(k);const others=S.L.xhs.filter(n=>ik(n)!==k&&nVisible(n));const n=others[h%Math.max(1,others.length)];if(n)ev.push({ts:Date.now()-36e5*(2+h%30),k,t:h%2?'赞了笔记':'收藏了笔记',n});const fk2='s:'+NICKS[h%NICKS.length];if(fk2!==k)ev.push({ts:Date.now()-36e5*(5+h%40),k,t:'关注了',u:fk2})});
 ev.sort((a,b)=>b.ts-a.ts);
 E.innerHTML=subHead('following')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">关注动态</div><div class="g qsub">关注的人发了什么、赞了什么。你的动态公开范围可以在 设置 → 动态公开 里修改。</div></div>${ev.length?ev.slice(0,60).map((e,i)=>`<div class="zs-ev" data-i="${i}">${mono(kMono(e.k),'av')}<div class="mt"><b>${esc(kShown(e.k))}</b> <span class="g">${e.t}${e.u?' '+esc(kName(e.u)):''} · ${ago(e.ts)}</span>${e.n?`<div class="zs-evc"><div class="photo" style="${bg(e.n.pic)}"></div><span>${esc(e.n.title)}</span></div>`:e.v?`<div class="zs-evc"><div class="photo" style="${bg(e.v.cover||e.v.pic)}"></div><span>${esc(e.v.title||e.v.cap)}</span></div>`:''}</div></div>`).join(''):'<div class="empty"><div class="ns">关注的人还没有动态。</div></div>'}<div class="lend"></div></div>`;
 bindHead(E);$$('[data-i]',E).forEach(r=>r.onclick=()=>{const e=ev[+r.dataset.i];if(e.n)openNoteD(e.n.id);else if(e.v)openVPlayer(e.v.id);else if(e.u)openProfile(e.u,'n')})})}
/* ---- folders & collections ---- */
function openFolders(){lifePush(E=>{const so=S.L.so;E.innerHTML=subHead('collect',`<div class="ib" data-n>${I('plus')}</div>`)+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">收藏夹</div><div class="g qsub">笔记和视频共用 · 长按调整顺序和设置</div></div>${so.fold.map((f,i)=>`<div class="zs-frow" data-f="${f.id}"><div class="photo" style="${f.cover?bg(f.cover):f.items[0]?bg(itemCover(f.items[0])):''}">${f.items.length||f.cover?'':I('fold','stroke:#bbb')}</div><div class="mt"><b>${esc(f.name)}</b><span>${f.items.length} 个内容 · ${f.pub?'公开':'私密'}${f.cat?' · '+esc(f.cat):''}</span></div>${I('fwd','width:14px;height:14px')}</div>`).join('')}<div class="lend"></div></div>`;
 bindHead(E);on(E,'[data-n]',()=>foldEdit(null));$$('[data-f]',E).forEach(r=>{const f=so.fold.find(x=>x.id===r.dataset.f);r.onclick=()=>openFolder(f.id);longPress(r,()=>foldMenu(f))})})}
function foldMenu(f){const so=S.L.so;const i=so.fold.indexOf(f);actions([{t:'编辑名称 / 分类 / 公开',ic:'edit',fn:()=>foldEdit(f)},{t:'设置封面',ic:'img',fn:()=>{if(!f.items.length){toast('收藏夹还是空的');return}actions(f.items.slice(0,12).map(x=>{const it=itemBy(x.t,x.id);return{t:it?(it.title||it.cap||'内容'):'已删除',ic:'img',fn:()=>{f.cover=itemCover(x);save();refreshLife()}}}),'选封面')}},{t:'上移',ic:'up',fn:()=>{if(i>0){so.fold.splice(i,1);so.fold.splice(i-1,0,f);save();refreshLife()}}},{t:'下移',ic:'dn',fn:()=>{if(i<so.fold.length-1){so.fold.splice(i,1);so.fold.splice(i+1,0,f);save();refreshLife()}}},{t:'分享收藏夹',ic:'share',fn:()=>{if(!f.pub){toast('私密收藏夹不能分享，先改为公开');return}pickRole('分享给',c=>{sendCard(c.id,{ic:'star',tag:'收藏夹',title:f.name,sub:f.items.length+' 个内容 · ZOLIE NOTES'});toast('已分享给 '+c.name)})}}].concat(f.id==='f0'?[]:[{t:'删除收藏夹',ic:'trash',dz:true,fn:()=>confirmSheet('delete','删除「'+f.name+'」？','收藏的内容不会被删除。','删除',()=>{so.fold=so.fold.filter(x=>x!==f);save();refreshLife()})}]),f.name)}
function openFolder(id){lifePush(E=>{const f=S.L.so.fold.find(x=>x.id===id);if(!f){pop();return}const items=f.items.map(x=>({x,it:itemBy(x.t,x.id)})).filter(o=>o.it);const ns=items.filter(o=>o.x.t==='n').map(o=>o.it),vs=items.filter(o=>o.x.t==='v').map(o=>o.it);
 E.innerHTML=subHead('folder',`<div class="ib" data-m>${I('more')}</div>`)+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">${esc(f.name)}</div><div class="g qsub">${items.length} 个内容 · ${f.pub?'公开':'私密'}${f.cat?' · '+esc(f.cat):''} · 长按内容可移出或调整顺序</div></div>${ns.length?nFall(ns):''}${vs.length?`<div class="zn-relh">视频</div><div class="zv-grid">${vs.map(v=>`<div class="photo" data-v="${v.id}" style="${bg(v.cover||v.pic)}"><span>${esc(v.title||v.cap)}</span></div>`).join('')}</div>`:''}${items.length?'':'<div class="empty"><div class="ns">还没有收藏内容。</div></div>'}<div class="lend"></div></div>`;
 bindHead(E);on(E,'[data-m]',()=>foldMenu(f));$$('[data-v]',E).forEach(d=>{d.onclick=()=>openVPlayer(d.dataset.v,vs.map(v=>v.id),f.name);longPress(d,()=>itemMv(f,'v',d.dataset.v))});
 $$('.zn-card',E).forEach(c=>{c.onclick=()=>openNoteD(c.dataset.n);longPress(c,()=>itemMv(f,'n',c.dataset.n))})})}
function itemMv(f,t,id){const i=f.items.findIndex(x=>x.t===t&&x.id===id);actions([{t:'移到最前',ic:'up',fn:()=>{const [m]=f.items.splice(i,1);f.items.unshift(m);save();refreshLife()}},{t:'移到最后',ic:'dn',fn:()=>{const [m]=f.items.splice(i,1);f.items.push(m);save();refreshLife()}},{t:'设为封面',ic:'img',fn:()=>{f.cover=itemCover(f.items[i]);save();refreshLife()}},{t:'移出收藏夹',ic:'trash',dz:true,fn:()=>{f.items.splice(i,1);const it=itemBy(t,id);if(it)it.saves=Math.max(0,(it.saves||0)-1);save();refreshLife()}}])}
function collEdit(c,after){const isNew=!c;const s=form({cap:'collection',title:isNew?'新建合集':'编辑合集',fields:[{k:'name',label:'名称',val:c?c.name:'',max:14},{k:'desc',label:'简介',val:c?c.desc:'',type:'area',rows:2}],extra:`<div class="fld"><label>可见</label><div class="seg2" data-pv>${['公开','私密'].map((t,i)=>`<span class="chip ${(c?c.pub:true)===(i===0)?'on':''}" data-i="${i}">${t}</span>`).join('')}</div></div>`,
 onok:(v,sh)=>{if(!v.name){toast('起个名字');return false}const pub=!!$('[data-pv] .on[data-i="0"]',sh);if(isNew){c={id:uid(),name:v.name,desc:v.desc,cover:'',ids:[],pub};S.L.so.colls.push(c)}else Object.assign(c,{name:v.name,desc:v.desc,pub});save();refreshLife();after&&after(c)}});
 $$('[data-pv] .chip',s).forEach(x=>x.onclick=()=>{$$('[data-pv] .chip',s).forEach(z=>z.classList.remove('on'));x.classList.add('on')})}
function openColls(){lifePush(E=>{const so=S.L.so;E.innerHTML=subHead('collections',`<div class="ib" data-n>${I('plus')}</div>`)+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">我的合集</div><div class="g qsub">把笔记整理成系列，比如一周穿搭、旅行相册。</div></div><div class="zn-lst">${so.colls.map(c=>`<div data-co="${c.id}"><div class="photo zs-pth" style="${c.cover?bg(c.cover):c.ids[0]&&itemBy('n',c.ids[0])?bg(itemBy('n',c.ids[0]).pic):''}"></div><b>${esc(c.name)}</b><span>${c.ids.length} 篇 · ${c.pub?'公开':'私密'}</span>${I('fwd','width:14px;height:14px')}</div>`).join('')}</div><div class="lend"></div></div>`;
 bindHead(E);on(E,'[data-n]',()=>collEdit(null));$$('[data-co]',E).forEach(r=>r.onclick=()=>openColl(r.dataset.co))})}
function openColl(id){lifePush(E=>{const so=S.L.so;const c=so.colls.find(x=>x.id===id);if(!c){pop();return}const ns=c.ids.map(i=>itemBy('n',i)).filter(Boolean);
 E.innerHTML=subHead('collection',`<div class="ib" data-m>${I('more')}</div>`)+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">${esc(c.name)}</div><div class="g qsub">${esc(c.desc||'还没有简介')} · ${ns.length} 篇 · ${c.pub?'公开':'私密'}</div><div class="zv-btns"><span data-add>添加笔记</span><span data-ed>编辑</span><span data-sh>分享</span></div></div>
 ${ns.map((n,i)=>`<div class="zs-crow" data-n="${n.id}"><em>${i+1}</em><div class="photo" style="${bg(n.pic)}"></div><div class="mt"><b>${esc(n.title)}</b><span>${fmtTime(n.ts)}</span></div><div class="ib" data-up="${i}">${I('up')}</div><div class="ib" data-rm="${i}">${I('x')}</div></div>`).join('')||'<div class="empty"><div class="ns">合集里还没有笔记。</div></div>'}<div class="lend"></div></div>`;
 bindHead(E);const menu=()=>actions([{t:'编辑名称 / 简介 / 公开',ic:'edit',fn:()=>collEdit(c)},{t:'设置封面',ic:'img',fn:()=>{if(!ns.length){toast('先添加笔记');return}actions(ns.map(n=>({t:n.title,ic:'img',fn:()=>{c.cover=n.pic;save();refreshLife()}})),'选封面')}},{t:'删除合集',ic:'trash',dz:true,fn:()=>confirmSheet('delete','删除合集？','笔记不会被删除。','删除',()=>{so.colls=so.colls.filter(x=>x!==c);save();pop()})}],c.name);
 on(E,'[data-m]',menu);on(E,'[data-ed]',()=>collEdit(c));on(E,'[data-sh]',()=>{if(!c.pub){toast('私密合集不能分享');return}pickRole('分享给',r=>{sendCard(r.id,{ic:'layers',tag:'合集',title:c.name,sub:c.ids.length+' 篇 · ZOLIE NOTES'});toast('已分享给 '+r.name)})});
 on(E,'[data-add]',()=>{const mine=S.L.xhs.filter(n=>n.cid==='me'&&!c.ids.includes(n.id));if(!mine.length){toast('没有可以添加的笔记，先发一篇吧');return}actions(mine.map(n=>({t:n.title||'无标题',ic:'note',fn:()=>{c.ids.push(n.id);n.coll=c.id;save();refreshLife()}})),'添加我的笔记')});
 $$('[data-n]',E).forEach(r=>r.onclick=e=>{if(e.target.closest('[data-up]')){const i=+e.target.closest('[data-up]').dataset.up;if(i>0){[c.ids[i-1],c.ids[i]]=[c.ids[i],c.ids[i-1]];save();refreshLife()}return}if(e.target.closest('[data-rm]')){const i=+e.target.closest('[data-rm]').dataset.rm;const nn=itemBy('n',c.ids[i]);if(nn&&nn.coll===c.id)nn.coll='';c.ids.splice(i,1);save();refreshLife();return}openNoteD(r.dataset.n)})})}
function pickColl(n,after){actions(S.L.so.colls.map(c=>({t:(c.ids.includes(n.id)?'✓ ':'')+c.name,ic:'layers',fn:()=>{if(c.ids.includes(n.id)){c.ids=c.ids.filter(x=>x!==n.id);n.coll=''}else{S.L.so.colls.forEach(o=>o.ids=o.ids.filter(x=>x!==n.id));c.ids.push(n.id);n.coll=c.id}save();after&&after()}})).concat([{t:'新建合集',ic:'plus',fn:()=>collEdit(null,c=>{c.ids.push(n.id);n.coll=c.id;save();after&&after()})}]),'加入合集')}
/* ---- topics ---- */
function openTopics(from){lifePush(E=>{const so=S.L.so;E.innerHTML=subHead('topics',`<div class="tbt" data-n>创建话题</div>`)+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">话题广场</div></div>${so.topics.map(t=>{const nc=S.L.xhs.filter(n=>n.tags.includes(t.name)).length,vc=S.L.videos.filter(v=>v.tags.includes(t.name)).length;return `<div class="zs-tprow" data-t="${esc(t.name)}"><div class="zs-tpi">#</div><div class="mt"><b>${esc(t.name)}${t.st==='review'?' <em class="zs-st review">审核中</em>':''}${t.fav?' <span class="g">· 已收藏</span>':''}</b><span>${esc(t.intro)}</span><span>${knum(t.bp+nc*37)} 人参与 · ${nc} 篇笔记 · ${vc} 个视频</span></div></div>`}).join('')}<div class="lend"></div></div>`;
 bindHead(E);$$('[data-t]',E).forEach(r=>r.onclick=()=>{const t=so.topics.find(x=>x.name===r.dataset.t);if(t.st!=='ok'){toast('话题审核中，通过后才能参与',1400);return}openTopic(t.name,from)});
 on(E,'[data-n]',()=>form({cap:'new topic',title:'创建话题',fields:[{k:'name',label:'话题名',ph:'不用加 #',max:12},{k:'intro',label:'介绍',type:'area',rows:2}],onok:v=>{const nm=v.name.replace(/^#/,'').trim();if(!nm){toast('写个话题名');return false}if(so.topics.some(t=>t.name===nm)){toast('这个话题已经有了');return false}const r=modCheck(nm+v.intro);if(r){toast('话题含有「'+r.w+'」，无法创建');return false}so.topics.unshift({name:nm,intro:v.intro||'',bp:1,bn:0,fav:true,st:'review',mine:true,ts:Date.now()});save();refreshLife();toast('已提交审核（模拟，约 10 秒）',1500)}}))})}
function openTopic(name,from){let sort='hot',kind=from==='v'?'v':'n';lifePush(E=>{const so=S.L.so;let t=so.topics.find(x=>x.name===name);const tmp=!t;if(!t)t={name,intro:'大家都在聊 #'+name,bp:hash(name)%800+40,bn:0,fav:false,st:'ok'};
 let ns=S.L.xhs.filter(n=>nVisible(n)&&n.tags.includes(name)),vs=S.L.videos.filter(v=>visible(v)&&v.tags.includes(name));if(sort==='new'){ns.sort((a,b)=>b.ts-a.ts);vs.sort((a,b)=>b.ts-a.ts)}else{ns.sort((a,b)=>b.likes-a.likes);vs.sort((a,b)=>b.likes-a.likes)}
 E.innerHTML=subHead('topic')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns zs-tph">#${esc(name)}</div><div class="zs-pb" style="margin-top:8px">${esc(t.intro)}</div><div class="g" style="font-size:12px;margin-top:8px">${knum(t.bp+ns.length*37)} 人参与 · ${ns.length+t.bn} 篇笔记 · ${vs.length} 个视频</div>
 <div class="zs-pbt" style="justify-content:flex-start;margin-top:14px"><div class="btn d s" data-join>参与话题</div><div class="btn o s" data-fav>${t.fav?'已收藏':'收藏话题'}</div></div></div>
 <div class="seg ul">${[['n','笔记'],['v','视频']].map(x=>`<span class="${kind===x[0]?'on':''}" data-k="${x[0]}">${x[1]}</span>`).join('')}<span class="zn-srt" data-sort>${sort==='hot'?'热门':'最新'} ${I('sort','width:12px;height:12px')}</span></div>
 ${kind==='n'?(ns.length?nFall(ns):'<div class="empty"><div class="ns">还没有笔记，来发第一篇。</div></div>'):(vs.length?`<div class="zv-grid">${vs.map(v=>`<div class="photo" data-v="${v.id}" style="${bg(v.cover||v.pic)}"><span>${esc(v.title||v.cap)}</span></div>`).join('')}</div>`:'<div class="empty"><div class="ns">还没有视频。</div></div>')}<div class="lend"></div></div>`;
 bindHead(E);nBindFall(E);$$('[data-k]',E).forEach(x=>x.onclick=()=>{kind=x.dataset.k;refreshLife()});on(E,'[data-sort]',()=>{sort=sort==='hot'?'new':'hot';refreshLife()});
 $$('[data-v]',E).forEach(d=>d.onclick=()=>openVPlayer(d.dataset.v,vs.map(v=>v.id),'#'+name));on(E,'[data-join]',()=>kind==='v'?vPublish({tags:[name]}):nCreate({type:'img',tags:[name]}));
 on(E,'[data-fav]',()=>{if(tmp){so.topics.push(t);}t.fav=!t.fav;save();refreshLife();toast(t.fav?'已收藏话题':'已取消',900)})})}
/* ---- places ---- */
function openPlaces(){let q='',cat='全部';lifePush(E=>{const so=S.L.so;let L=places();if(cat!=='全部')L=L.filter(p=>p.cat===cat);if(q)L=L.filter(p=>(p.name+p.area+p.desc).includes(q));
 E.innerHTML=subHead('places')+`<div class="pad24" style="padding-bottom:0"><div class="ns qh1">附近与地点</div><div class="g qsub">${so.priv.loc?'已开启「公开大致位置」· 只显示区域，不显示精确位置':'没有使用你的真实定位 · 地点来自 zolie. 里的虚构城市'}</div></div><div class="search" style="margin:8px 24px 0">${I('search')}<input data-q value="${esc(q)}" placeholder="搜索地点" enterkeyhint="search"></div><div class="chips hx">${['全部','美食','景点','咖啡店','地点'].map(c=>`<span class="chip ${cat===c?'on':''}" data-c="${c}">${c}</span>`).join('')}</div>
 <div class="scroll" data-sc style="flex:1">${L.map(p=>`<div class="zs-urow" data-p="${esc(p.name)}"><div class="photo zs-pth" style="${bg(p.pics[0])}"></div><div class="mt"><b>${esc(p.name)}${so.pfav.includes(p.name)?' · 已收藏':''}</b><span>${esc(p.cat)} · ${esc(p.area)} · ${esc(p.dist)} · ${S.L.xhs.filter(n=>n.loc===p.name).length} 篇笔记</span></div></div>`).join('')||'<div class="empty"><div class="ns">没有找到地点。</div></div>'}<div class="lend"></div></div>`;
 bindHead(E);const qi=$('[data-q]',E);qi.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){q=qi.value.trim();refreshLife()}};$$('[data-c]',E).forEach(c=>c.onclick=()=>{cat=c.dataset.c;refreshLife()});$$('[data-p]',E).forEach(r=>r.onclick=()=>openPlace(r.dataset.p))})}
function openPlace(name){lifePush(E=>{const so=S.L.so;const p=placeBy(name)||{name,cat:'地点',dist:'',area:'',pics:['b:street'],desc:''};const ns=S.L.xhs.filter(n=>nVisible(n)&&n.loc===name);const vs=S.L.videos.filter(v=>visible(v)&&v.loc===name);const fav=so.pfav.includes(name);const pics=p.pics.concat(ns.flatMap(n=>n.pics)).filter((v,i,a)=>a.indexOf(v)===i).slice(0,8);
 E.innerHTML=subHead('place')+`<div class="scroll" data-sc style="flex:1"><div class="zn-pcar">${pics.map(k=>`<div class="photo" data-pic="${esc(k)}" style="${bg(k)}"></div>`).join('')}</div><div class="pad24"><div class="ns qh1">${esc(p.name)}</div><div class="g qsub">${esc(p.cat)} · ${esc(p.area)}${p.dist?' · 距离约 '+esc(p.dist):''}</div><div class="zs-pb">${esc(p.desc)}</div>
 <div class="zs-pbt" style="justify-content:flex-start;margin-top:14px"><div class="btn ${fav?'o':'d'} s" data-fav>${fav?'已收藏':'收藏地点'}</div><div class="btn o s" data-post>在这里发笔记</div>${typeof openMap==='function'?'<div class="btn o s" data-map>地图</div>':''}</div></div>
 <div class="zn-relh">相关笔记 · ${ns.length}</div>${ns.length?nFall(ns):'<div class="empty"><div class="ns">还没有笔记。</div></div>'}${vs.length?`<div class="zn-relh">相关视频</div><div class="zv-grid">${vs.map(v=>`<div class="photo" data-v="${v.id}" style="${bg(v.cover||v.pic)}"></div>`).join('')}</div>`:''}<div class="lend"></div></div>`;
 bindHead(E);nBindFall(E);$$('[data-pic]',E).forEach(d=>d.onclick=()=>viewImg(pic(d.dataset.pic)));$$('[data-v]',E).forEach(d=>d.onclick=()=>openVPlayer(d.dataset.v,vs.map(v=>v.id),name));
 on(E,'[data-fav]',()=>{so.pfav=fav?so.pfav.filter(x=>x!==name):[name,...so.pfav];save();refreshLife()});on(E,'[data-post]',()=>nCreate({type:'img',loc:name}));on(E,'[data-map]',()=>{const mp=(S.L.places||[]).find(x=>x.name===name);if(mp){mapSel=mp.id;openMap()}else toast('这个地点在地图里还没有，可以在 地图 里搜索',1600)})})}
/* ---- unified message center ---- */
function vnCenter(E,app){const so=S.L.so;E._mt=E._mt||'inter';E._ms=E._ms||'all';const mt=E._mt;const A=zAcct();
 if(!so.sysSeed){so.sysSeed=1;A.inbox.push({id:uid(),app:'notes',kind:'sys',cat:'sys',title:'公告 · 欢迎来到 ZOLIE',text:'ZOLIE VIDEO 和 ZOLIE NOTES 共用一个账号、关注关系和消息中心。',ts:Date.now()-864e5,read:false},{id:uid(),app:'notes',kind:'sys',cat:'sys',title:'活动 · #摄影分享',text:'本周用 #摄影分享 发布作品，有机会上推荐（模拟活动）。',ts:Date.now()-2*864e5,read:false},{id:uid(),app:'video',kind:'sys',cat:'sys',title:'安全提醒',text:'不要向陌生人透露验证码、住址和财务信息。',ts:Date.now()-3*864e5,read:true});save()}
 const L=vnInbox(mt).filter(m=>mt!=='inter'||E._ms==='all'||(E._ms==='ls'&&(m.kind==='like'||m.kind==='save'))||(E._ms==='ca'&&(m.kind==='cmt'||m.kind==='reply'||m.kind==='at'))||(E._ms==='fo'&&m.kind==='fol'));const dms=dmList();
 E.innerHTML=`${SB()}<div class="zv-wh"><div class="ib" data-closeapp>${I('back')}</div><div class="ns" style="font-size:20px;flex:1;text-align:center">消息</div><div class="ib" data-rd>${I('checks')}</div><div class="ib" data-st>${I('gear')}</div></div>
 <div class="zs-mtab">${[['inter','互动'],['dm','私信'],['sys','系统']].map(t=>{const u=vnUnread(t[0]);return `<span class="${mt===t[0]?'on':''}" data-mt="${t[0]}">${t[1]}${u?`<em>${u}</em>`:''}</span>`}).join('')}</div>${so.nset.mute?'<div class="zs-note" style="margin:6px 24px">已开启消息免打扰 · 不会弹出通知</div>':''}
 ${mt==='inter'?`<div class="chips hx">${[['all','全部'],['ls','赞和收藏'],['ca','评论和@'],['fo','新增关注']].map(t=>`<span class="chip ${E._ms===t[0]?'on':''}" data-ms="${t[0]}">${t[1]}</span>`).join('')}</div>`:''}
 <div class="scroll" data-sc style="flex:1">${mt==='dm'?`${dms.map(k=>{const m=so.dm[k][so.dm[k].length-1];const s=so.dmSet[k]||{};return `<div class="zs-urow" data-dm="${esc(k)}">${mono(kMono(k),'av')}<div class="mt"><b>${esc(kShown(k))}${s.mute?' '+I('mute','width:12px;height:12px;vertical-align:-1px'):''}</b><span>${esc(dmPreview(m))}</span></div><div class="zs-dmr"><span>${fmtTime(m.ts)}</span>${s.un?`<em>${s.un}</em>`:''}</div></div>`}).join('')}
  <div class="zs-urow" data-new>${mono({name:'+'},'av')}<div class="mt"><b>发起私信</b><span>和关注的人、角色聊聊</span></div></div><div class="zs-urow" data-grp>${mono({name:'群'},'av')}<div class="mt"><b>群聊邀请</b><span>群聊暂未开放</span></div></div>`:''}
 ${L.length?L.map(m=>`<div class="qmsg ${m.read?'':'un'}" data-m="${m.id}">${mono({mono:m.app==='video'?'V':'N'},'av')}<div class="mt"><b>${esc(m.title)}</b><span>${esc(m.text||'')}</span></div><em>${fmtTime(m.ts)}</em></div>`).join(''):(mt==='dm'&&dms.length?'':`<div class="empty"><div class="ns">${mt==='inter'?'还没有新的互动。':mt==='dm'?'还没有私信。':'没有系统消息。'}</div></div>`)}<div class="lend"></div></div>`;
 on(E,'[data-closeapp]',closeApp);$$('[data-mt]',E).forEach(t=>t.onclick=()=>{E._mt=t.dataset.mt;refreshLife()});$$('[data-ms]',E).forEach(t=>t.onclick=()=>{E._ms=t.dataset.ms;refreshLife()});
 on(E,'[data-rd]',()=>{vnInbox(mt).forEach(m=>m.read=true);if(mt==='dm')Object.values(so.dmSet).forEach(s=>s.un=0);save();refreshLife();toast('已全部标为已读',900)});on(E,'[data-st]',vnMsgSet);
 $$('[data-dm]',E).forEach(r=>r.onclick=()=>openDM(r.dataset.dm));on(E,'[data-new]',()=>pickDM('私信谁',k=>openDM(k)));on(E,'[data-grp]',()=>toast('群聊暂未开放',1200));
 $$('[data-m]',E).forEach(r=>{const m=A.inbox.find(x=>x.id===r.dataset.m);r.onclick=()=>{m.read=true;save();const v=S.L.videos.find(x=>x.id===m.ref),n=S.L.xhs.find(x=>x.id===m.ref);if(v)openVPlayer(v.id);else if(n)openNoteD(n.id);else if(m.kind==='fol'&&m.ref)openProfile(m.ref,'n');else if(m.kind==='dm'&&m.ref)openDM(m.ref);else refreshLife()};
  longPress(r,()=>actions([{t:m.read?'标为未读':'标为已读',ic:'check',fn:()=>{m.read=!m.read;save();refreshLife()}},{t:'删除这条消息',ic:'trash',dz:true,fn:()=>{A.inbox=A.inbox.filter(x=>x!==m);save();refreshLife()}}]))})}
function vnMsgSet(){const so=S.L.so;const s=openSheet(`<div class="sh"><div class="cap">notifications</div><div class="ns">消息设置</div></div><div class="sc pad24">${[['mute','消息免打扰（不弹通知，仍会记录）'],['inter','互动通知（赞、收藏、评论、关注、@）'],['dm','私信通知'],['sys','系统通知（审核、安全、公告）']].map(([k,t])=>`<div class="kv" data-k="${k}"><span>${t}</span><span class="zs-sw ${so.nset[k]?'on':''}"><i></i></span></div>`).join('')}<div class="kv" data-perm><span>谁可以私信我</span><span>${({all:'所有人',fol:'我关注的人',none:'不允许'})[so.dmPerm]}</span></div></div><div class="ft"><div class="btn d" data-x>完成</div></div>`);
 $$('[data-k]',s).forEach(r=>r.onclick=()=>{const k=r.dataset.k;so.nset[k]=!so.nset[k];$('.zs-sw',r).classList.toggle('on',so.nset[k]);save()});$('[data-perm]',s).onclick=()=>{closeSheet();setTimeout(()=>actions([['all','所有人'],['fol','我关注的人'],['none','不允许']].map(([k,t])=>({t,fn:()=>{so.dmPerm=k;save();refreshLife()}})),'私信权限'),80)};$('[data-x]',s).onclick=()=>{closeSheet();refreshLife()}}
/* ---- DM chat ---- */
function openDM(k){if(k==='me')return;const so=S.L.so;let emo=false;so.dmSet[k]=so.dmSet[k]||{};so.dmSet[k].un=0;ZV.dmOpen=k;save();
 lifePush(E=>{const L=so.dm[k]||[];const st=so.dmSet[k];const blk=isBlk(k);
 E.innerHTML=`${SB()}<div class="hdr"><div class="ib" data-back>${I('back')}</div><div class="c" data-pf><b>${esc(kShown(k))}</b>${st.mute?' '+I('mute','width:12px;height:12px'):''}<div class="g" style="font-size:10.5px">${kRole(k)?'角色':'ZOLIE 用户'}${busy['dm'+k]?' · 正在输入…':''}</div></div><div class="ib" data-m>${I('more')}</div></div>
 <div class="scroll zs-dmb" data-sc style="flex:1">${L.length?'':`<div class="g zs-cempty">${apiReady()||!kRole(k)?'打个招呼吧。':'连接 API 后，角色会回复你的私信。'}</div>`}${L.map(m=>`<div class="zs-msg ${m.from==='me'?'r':''}" data-id="${m.id}">${m.from==='me'?'':mono(kMono(k),'zs-mav')}${m.rc?`<div class="g zs-rc">${m.from==='me'?'你':'对方'}撤回了一条消息</div>`:m.type==='img'?`<div class="photo zs-mimg" data-pic="${esc(m.img)}" style="${bg(m.img)}"></div>`:m.type==='voice'?`<div class="zs-bub zs-voice" data-au="${esc(m.au||'')}">${I('speaker','width:15px;height:15px')} ${m.dur}″${m.au?'':'<s>模拟</s>'}</div>`:m.type==='card'?`<div class="zs-mcard" data-card>${m.card.pic?`<div class="photo" style="${bg(m.card.pic)}"></div>`:mono(kMono(m.card.id),'av')}<div><b>${esc(m.card.title)}</b><span>${m.card.t==='v'?'ZOLIE VIDEO · 视频':m.card.t==='n'?'ZOLIE NOTES · 笔记':'个人主页'}</span></div></div>`:`<div class="zs-bub">${esc(m.text)}</div>`}</div>`).join('')}</div>
 ${blk?'<div class="zs-note" style="margin:10px 20px calc(14px + var(--sbot))">你已拉黑对方，无法发送消息。</div>':`<div class="zs-dmin"><div class="ib" data-plus>${I('plus')}</div><input data-i placeholder="发消息…" enterkeyhint="send"><div class="ib" data-emo>${I('smile')}</div><div class="btn d s" data-s>发送</div></div>${emo?`<div class="zs-dmemo">${emoRow()}</div>`:''}`}`;
 const sc=$('.zs-dmb',E);sc.scrollTop=1e6;bindHead(E);on(E,'[data-pf]',()=>openProfile(k,'n'));const inp=$('[data-i]',E);
 const send=()=>{const t=inp.value.trim();if(!t)return;const r=modCheck(t);if(r&&r.lv===2){toast('消息包含违规内容，未发送',1600);return}inp.value='';dmSend(k,{type:'text',text:t})};on(E,'[data-s]',send);if(inp)inp.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)send()};
 on(E,'[data-emo]',()=>{emo=!emo;refreshLife();const i2=$('[data-i]',E);if(i2)bindEmo(E,i2)});if(emo&&inp)bindEmo(E,inp);
 on(E,'[data-plus]',()=>actions([{t:'图片',ic:'img',fn:async()=>{const f=await pickFile('image/*');if(!f)return;dmSend(k,{type:'img',img:await vImg(f,1000)})}},{t:'语音消息',ic:'mic',fn:()=>voiceRec(k)},{t:'分享视频',ic:'video',fn:()=>{const vs=S.L.videos.filter(visible).slice(0,15);actions(vs.map(v=>({t:v.title||v.cap,ic:'video',fn:()=>dmSend(k,{type:'card',card:{t:'v',id:v.id,title:v.title||v.cap,pic:v.cover||v.pic}})})),'分享视频')}},{t:'分享笔记',ic:'note',fn:()=>{const ns=S.L.xhs.filter(nVisible).slice(0,15);actions(ns.map(n=>({t:n.title,ic:'note',fn:()=>dmSend(k,{type:'card',card:{t:'n',id:n.id,title:n.title,pic:n.pic}})})),'分享笔记')}},{t:'分享我的主页',ic:'user',fn:()=>dmSend(k,{type:'card',card:{t:'p',id:'me',title:S.me.name+' 的主页',pic:''}})}]));
 on(E,'[data-m]',()=>actions([{t:st.mute?'关闭免打扰':'消息免打扰',ic:'mute',fn:()=>{st.mute=!st.mute;save();refreshLife()}},{t:'查看主页',ic:'user',fn:()=>openProfile(k,'n')},{t:'清空聊天记录',ic:'trash',fn:()=>confirmSheet('clear','清空记录？','只会清空你这边的记录。','清空',()=>{so.dm[k]=[];save();refreshLife()})},{t:blk?'解除拉黑':'拉黑',ic:'ban',dz:!blk,fn:()=>{blockK(k);refreshLife()}},{t:'举报',ic:'flag',fn:()=>reportSheet('用户',k,'notes')}],kName(k)));
 $$('[data-pic]',E).forEach(d=>d.onclick=()=>viewImg(pic(d.dataset.pic)));$$('[data-au]',E).forEach(d=>d.onclick=async()=>{const k2=d.dataset.au;if(!k2){toast('模拟语音，没有真实录音',1000);return}const u=await murl(k2);if(u)new Audio(u).play().catch(()=>toast('无法播放'))});
 $$('.zs-msg',E).forEach(r=>{const m=L.find(x=>x.id===r.dataset.id);if(!m)return;const cd=$('[data-card]',r);if(cd)cd.onclick=()=>{if(m.card.t==='v')openVPlayer(m.card.id);else if(m.card.t==='n')openNoteD(m.card.id);else openProfile(m.card.id,'n')};
  longPress(r,()=>{const a=[];if(m.type==='text'&&!m.rc)a.push({t:'复制',ic:'copy',fn:()=>{navigator.clipboard&&navigator.clipboard.writeText(m.text).catch(()=>{});toast('已复制',800)}});if(m.from==='me'&&!m.rc&&Date.now()-m.ts<120000)a.push({t:'撤回',ic:'undo',fn:()=>{m.rc=1;save();refreshLife()}});a.push({t:'删除',ic:'trash',dz:true,fn:()=>{so.dm[k]=so.dm[k].filter(x=>x!==m);save();refreshLife()}});actions(a)})})},{onpop:()=>{ZV.dmOpen=null}})}
function voiceRec(k){let rec=null,ch=[],t0=0,stream=null,tm=null;const can=navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder;
 const s=openSheet(`<div class="sh"><div class="cap">voice${can?'':' · 模拟'}</div><div class="ns">语音消息</div></div><div class="pad24" style="text-align:center"><div class="zs-vrec" data-r>${I('mic','width:30px;height:30px')}</div><div class="g" data-t style="margin-top:12px;font-size:13px">${can?'轻点开始录音，再点一次发送':'这个浏览器不能录音，将发送一条模拟语音'}</div></div><div class="ft"><div class="btn o" data-x>取消</div>${can?'':'<div class="btn d" data-sim>发送模拟语音</div>'}</div>`,{onclose:()=>{clearInterval(tm);if(stream)stream.getTracks().forEach(t=>t.stop())}});
 $('[data-x]',s).onclick=()=>{rec&&rec.state!=='inactive'&&(rec.onstop=null,rec.stop());closeSheet()};on(s,'[data-sim]',()=>{closeSheet();dmSend(k,{type:'voice',dur:3+Math.floor(Math.random()*8)})});
 $('[data-r]',s).onclick=async()=>{if(!can){closeSheet();dmSend(k,{type:'voice',dur:4});return}if(rec){rec.stop();return}
  try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){$('[data-t]',s).textContent='没有麦克风权限，已改为发送模拟语音';setTimeout(()=>{closeSheet();dmSend(k,{type:'voice',dur:3})},900);return}
  rec=new MediaRecorder(stream);rec.ondataavailable=e=>{if(e.data.size)ch.push(e.data)};rec.onstop=async()=>{const dur=Math.max(1,Math.round((Date.now()-t0)/1000));const b=new Blob(ch,{type:rec.mimeType||'audio/mp4'});const key='a'+uid();const ok=await VDB.put(key,b);closeSheet();dmSend(k,{type:'voice',dur,au:ok?key:''})};
  t0=Date.now();rec.start();$('[data-r]',s).classList.add('on');tm=setInterval(()=>{const n=Math.round((Date.now()-t0)/1000);$('[data-t]',s).textContent='录音中 '+n+'″ · 再点一次发送';if(n>=60)rec.stop()},300)}}
/* ---- creation space ---- */
function openStudio(tab0){let tab=tab0||'pub';lifePush(E=>{const so=S.L.so;const myV=S.L.videos.filter(v=>v.cid==='me'),myN=S.L.xhs.filter(n=>n.cid==='me');const tabs=[['vd','视频草稿'],['nd','图文草稿'],['pub','已发布'],['sch','定时发布'],['data','作品数据'],['cm','评论管理'],['mat','素材库']];let body='';
 const dr=t=>so.drafts.filter(d=>d.t===t);const row=(it,t)=>`<div class="zv-rank" data-o="${t}:${it.id}"><div class="photo" style="${bg(it.cover||it.pic)}"></div><div class="mt"><b>${esc(it.title||it.cap||'无标题')}${it.st!=='ok'?` <em class="zs-st ${it.st}">${stLabel(it.st)}</em>`:''}</b><span>${t==='v'?'视频':'笔记'} · ${fmtFull(it.ts)} · 赞 ${knum(it.likes)} · 评论 ${cmtN(it)}</span></div></div>`;
 if(tab==='vd'||tab==='nd'){const L=dr(tab==='vd'?'v':'n');body=L.length?L.map(d=>`<div class="zv-rank" data-d="${d.id}"><div class="photo" style="${bg(d.d.cover||(d.d.pics||[])[0]||(d.d.vd&&d.d.vd.cover)||'')}"></div><div class="mt"><b>${esc(d.d.title||'无标题草稿')}</b><span>${fmtFull(d.ts)}</span></div><div class="ib" data-dd="${d.id}">${I('trash')}</div></div>`).join(''):'<div class="empty"><div class="ns">没有草稿。</div></div>'}
 if(tab==='pub'){const L=myV.filter(v=>v.st!=='sched').map(v=>[v,'v']).concat(myN.filter(n=>n.st!=='sched').map(n=>[n,'n'])).sort((a,b)=>b[0].ts-a[0].ts);body=L.map(([it,t])=>row(it,t)).join('')||'<div class="empty"><div class="ns">还没有发布作品。</div></div>'}
 if(tab==='sch'){const L=myV.filter(v=>v.st==='sched').map(v=>[v,'v']).concat(myN.filter(n=>n.st==='sched').map(n=>[n,'n']));body=L.map(([it,t])=>row(it,t).replace('</span></div></div>',' · 将于 '+new Date(it.schedAt).toLocaleString('zh-CN',{hour12:false})+' 发布</span></div></div>')).join('')||'<div class="empty"><div class="ns">没有定时发布的作品。</div></div>'}
 if(tab==='data'){const all=myV.concat(myN);const s=k=>all.reduce((a,x)=>a+(+x[k]||0),0);body=`<div class="pad24"><div class="g qsub">包含模拟数据（本机随时间增长）</div><div class="zs-stat">${[['作品',all.length],['播放/浏览',s('plays')+s('views')],['点赞',s('likes')],['收藏',s('saves')],['评论',all.reduce((a,x)=>a+cmtN(x),0)],['粉丝',so.fans.length]].map(x=>`<div><b>${knum(x[1])}</b><span>${x[0]}</span></div>`).join('')}</div><div class="zv-btns"><span data-cc>打开创作者中心</span></div></div>`}
 if(tab==='cm'){const L=[];myV.forEach(v=>v.comments.forEach(c=>L.push({it:v,t:'v',c})));myN.forEach(n=>n.comments.forEach(c=>L.push({it:n,t:'n',c})));L.sort((a,b)=>b.c.ts-a.c.ts);body=L.map((o,i)=>`<div class="zs-urow" data-ci="${i}">${mono(kMono(o.c.k),'av')}<div class="mt"><b>${esc(o.c.who)}${o.c.pin?' · 置顶':''}${o.c.bad?' · 违规':''}</b><span>${esc(o.c.text)} · ${esc(o.it.title||o.it.cap||'')}</span></div></div>`).join('')||'<div class="empty"><div class="ns">还没有评论。</div></div>';E._cm=L}
 if(tab==='mat'){body=`<div class="qsec"><b>图片</b><span data-ai>上传</span></div><div class="zv-lib pad24">${(so.mat.imgs||[]).map(k=>`<div class="photo" data-mi="${k}" style="${bg(k)}"></div>`).join('')||'<span class="g" style="font-size:12.5px">发布时上传的图片会出现在这里。</span>'}</div><div class="qsec"><b>音乐</b><span data-am>导入音频</span></div>${MUS.slice(1).concat(so.mat.music||[]).map(m=>`<div class="kv" data-mu="${esc(m.name)}"><span>♪ ${esc(m.name)}</span><span>${esc(m.by)}</span></div>`).join('')}`}
 E.innerHTML=subHead('studio')+`<div class="pad24" style="padding-bottom:0"><div class="ns qh1">Zolie 创作空间</div><div class="g qsub">视频和笔记的草稿、作品、数据和素材都在这里。</div></div><div class="chips hx">${tabs.map(t=>`<span class="chip ${tab===t[0]?'on':''}" data-t="${t[0]}">${t[1]}${t[0]==='vd'||t[0]==='nd'?' '+dr(t[0][0]).length:''}</span>`).join('')}</div><div class="scroll" data-sc style="flex:1">${body}<div class="lend"></div></div>`;
 bindHead(E);$$('[data-t]',E).forEach(t=>t.onclick=()=>{tab=t.dataset.t;refreshLife()});on(E,'[data-cc]',vCreator);
 $$('[data-d]',E).forEach(r=>r.onclick=e=>{const d=so.drafts.find(x=>x.id===r.dataset.d);if(e.target.closest('[data-dd]')){confirmSheet('delete','删除草稿？','删除后无法恢复。','删除',()=>{so.drafts=so.drafts.filter(x=>x!==d);save();refreshLife()});return}if(d.t==='v')vPublish(null,d);else nCreate(null,null,d)});
 $$('[data-o]',E).forEach(r=>r.onclick=()=>{const [t,id]=r.dataset.o.split(':');if(t==='v')vAnalysis(id);else openNoteD(id)});
 $$('[data-ci]',E).forEach(r=>r.onclick=()=>{const o=E._cm[+r.dataset.ci];if(o.t==='v')vCmtSheet(o.it);else openNoteD(o.it.id)});
 on(E,'[data-ai]',async()=>{const f=await pickFile('image/*');if(!f)return;const k=await vImg(f,1400);so.mat.imgs=[k].concat(so.mat.imgs||[]);save();refreshLife()});on(E,'[data-am]',()=>pickMusic('',()=>refreshLife()));$$('[data-mu]',E).forEach(r=>r.onclick=()=>vMusic(r.dataset.mu));$$('[data-mi]',E).forEach(d=>d.onclick=()=>viewImg(pic(d.dataset.mi)))})}
/* ---- settings ---- */
function openVNSettings(){lifePush(E=>{const so=S.L.so;const P2=so.priv;const sw=(on)=>`<span class="zs-sw ${on?'on':''}"><i></i></span>`;
 E.innerHTML=subHead('settings')+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">设置</div><div class="g qsub">ZOLIE VIDEO 和 ZOLIE NOTES 共用</div>
 <div class="cap zs-sc">隐私</div><div class="kv" data-p="ip"><span>展示 IP属地</span>${sw(P2.ip)}</div><div class="kv" data-reg><span>IP属地文字</span><span>${esc(P2.region||'未设置')}</span></div><div class="kv" data-p="loc"><span>公开大致位置（附近）</span>${sw(P2.loc)}</div><div class="kv" data-p="hideFav"><span>隐藏我的收藏</span>${sw(P2.hideFav)}</div><div class="kv" data-p="hideLike"><span>隐藏我的喜欢</span>${sw(P2.hideLike)}</div>
 <div class="cap zs-sc">动态公开 · 关注我的人能看到</div>${[['note','我发布的笔记'],['video','我发布的视频'],['like','我赞过的内容'],['save','我收藏的内容'],['fol','我新关注的人']].map(([k,t])=>`<div class="kv" data-pub="${k}"><span>${t}</span>${sw(P2.pub[k])}</div>`).join('')}
 <div class="cap zs-sc">消息</div><div class="kv" data-msg><span>消息通知与免打扰</span><span>${so.nset.mute?'免打扰':'开启'}</span></div><div class="kv" data-perm><span>谁可以私信我</span><span>${({all:'所有人',fol:'我关注的人',none:'不允许'})[so.dmPerm]}</span></div>
 <div class="cap zs-sc">推荐</div><div class="kv" data-bc><span>屏蔽的分类</span><span>${so.bcat.join('、')||'无'}</span></div><div class="kv" data-ni><span>重置推荐偏好</span><span>不感兴趣 ${so.ni.ids.length} · 偏好 ${Object.keys(so.pref).length}</span></div><div class="kv" data-hc><span>清除观看与浏览历史</span><span>${so.hist.length} 条</span></div>
 <div class="cap zs-sc">安全</div><div class="kv" data-bl><span>黑名单</span><span>${so.blk.length} 人</span></div><div class="kv" data-mu><span>屏蔽作品的人</span><span>${so.mute.length} 人</span></div><div class="kv" data-rp><span>举报记录</span><span>${so.rep.length} 条</span></div>
 <div class="kv ro"><span>账号状态</span><span>${limited()?'受限中':'正常'}${so.strikes?' · 违规 '+so.strikes+' 次':''}</span></div><div class="kv" data-x1><span>版权投诉</span><span>未开放</span></div><div class="kv" data-x2><span>账号封禁申诉</span><span>未开放</span></div><div class="kv" data-x3><span>未成年人保护</span><span>本应用仅限成年人</span></div></div><div class="lend"></div></div>`;
 bindHead(E);$$('[data-p]',E).forEach(r=>r.onclick=()=>{const k=r.dataset.p;P2[k]=!P2[k];save();refreshLife()});$$('[data-pub]',E).forEach(r=>r.onclick=()=>{const k=r.dataset.pub;P2.pub[k]=!P2.pub[k];save();refreshLife()});
 on(E,'[data-reg]',()=>input1('ip','IP属地','比如：上海（只是展示文字，不会读取定位）','保存',v=>{P2.region=str(v,8);save();refreshLife()}));on(E,'[data-msg]',vnMsgSet);on(E,'[data-perm]',()=>actions([['all','所有人'],['fol','我关注的人'],['none','不允许']].map(([k,t])=>({t,fn:()=>{so.dmPerm=k;save();refreshLife()}})),'私信权限'));
 on(E,'[data-bc]',()=>{if(!so.bcat.length){toast('没有屏蔽的分类');return}actions(so.bcat.map(c=>({t:'恢复「'+c+'」',fn:()=>{so.bcat=so.bcat.filter(x=>x!==c);ZV.ord=null;ZN.ord=null;save();refreshLife()}})),'屏蔽的分类')});
 on(E,'[data-ni]',()=>confirmSheet('reset','重置推荐偏好？','不感兴趣、分类偏好和观看记录会清空，推荐会重新学习。','重置',()=>{so.ni={ids:[],cats:{}};so.pref={};so.dw={};ZV.ord=null;ZN.ord=null;save();refreshLife()}));
 on(E,'[data-hc]',()=>confirmSheet('history','清除历史？','观看和浏览历史会被清除。','清除',()=>{so.hist=[];save();refreshLife()}));
 const people=(list,title,un)=>{if(!list.length){toast('列表是空的');return}actions(list.map(k=>({t:un+' '+kName(k),fn:()=>{if(title==='黑名单')blockK(k,false);else muteK(k);refreshLife()}})),title)};on(E,'[data-bl]',()=>people(so.blk,'黑名单','解除拉黑'));on(E,'[data-mu]',()=>people(so.mute,'屏蔽作品','取消屏蔽'));
 on(E,'[data-rp]',()=>{if(!so.rep.length){toast('没有举报记录');return}actions(so.rep.slice(0,12).map(r=>({t:r.type+' · '+r.reason+' · '+r.st,fn:()=>{}})),'举报记录')});
 on(E,'[data-x1]',()=>toast('版权投诉需要平台后台，当前未开放',1600));on(E,'[data-x2]',()=>toast('封禁申诉需要平台后台，当前未开放；作品审核可以在作品页申诉',2000));on(E,'[data-x3]',()=>toast('ZOLIE 仅面向成年人，不提供未成年人内容',1600))})}
setInterval(()=>{try{if(S&&S.L&&S.L.so){const a=document.activeElement;if(a&&/INPUT|TEXTAREA/.test(a.tagName)){const r=ZV.playing;ZV.playing=true;vnTick();ZV.playing=r}else vnTick()}}catch(e){console.warn(e)}},5000);

/* ============ ZOLIE FLEA · 闲置 ============ */
Object.assign(ICONS,{
swap:'<path d="M5 8h13l-3-3M19 16H6l3 3"/>',hand:'<path d="M7 12V6.5a1.5 1.5 0 0 1 3 0V11M10 10V5a1.5 1.5 0 0 1 3 0v5M13 10V6a1.5 1.5 0 0 1 3 0v6M16 9.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L4 13.5a1.5 1.5 0 0 1 2.5-1.6L7 13"/>',
wand:'<path d="M5 19L15 9M14 5v2M18 9h2M17 6l1.5-1.5M12 3v1"/>',rmb:'<path d="M7 5l5 6 5-6M12 11v8M8 13h8M8 16h8"/>',coll:'<rect x="4" y="5" width="16" height="14" rx="1"/><path d="M4 9h16M9 5v4"/>',
down2:'<path d="M12 5v12M6 12l6 6 6-6"/>',pkg:'<path d="M4 8l8-4 8 4-8 4zM4 8v8l8 4 8-4V8M8 6l8 4"/>',scale:'<path d="M12 4v16M6 20h12M4 9h16M7 9l-3 6h6zM17 9l-3 6h6z"/>',
search2:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',city:'<path d="M4 20V9l5-3v14M9 20V4l6 3v13M15 20v-9l5 2v7M3 20h18"/>',star2:'<path d="M12 4l2.4 5 5.4.6-4 3.7 1.1 5.4L12 16l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6z"/>'});
const FLC=['全部闲置','数码科技','服装鞋包','美妆护肤','家居用品','潮玩手办','图书文具','运动户外','母婴用品','宠物用品','乐器设备','游戏周边','生活杂货','免费赠送'];
const FLCI={'全部闲置':'grid','数码科技':'plug','服装鞋包':'hanger','美妆护肤':'lipstick','家居用品':'sofa','潮玩手办':'spark','图书文具':'pen','运动户外':'leaf','母婴用品':'gift','宠物用品':'fish','乐器设备':'music','游戏周边':'disc','生活杂货':'bag','免费赠送':'hand'};
const FLREC=['最新发布','附近好物','高性价比','今日精选','降价商品','急出专区','品牌闲置','同城交易','免费领走','猜你喜欢'];
const FLCOND=['全新','几乎全新','轻微使用痕迹','明显使用痕迹','有瑕疵'];
const FLCITY={'海川市':['旧城区','海滨区','北岸区','新港区','白沙区','云台区','东湖区','南汀区'],'云栖市':['西溪区','山前区','竹里区','湖心区'],'北屿市':['港口区','雪松区','灯塔区']};
const FLCO=['顺丰速运','中通快递','圆通速递','韵达快递','京东物流','邮政 EMS'];
const FLQUICK=['我想购买','可以便宜一点吗？','能否提供更多照片？','可以同城面交吗？','什么时候可以发货？','是否有购买凭证？'];
const FLHOT=['耳机','相机','大衣','吉他','键盘','露营','掌机','香水','书','花瓶'];
const FL_BAD=['高仿','a货','仿品','复刻货','处方药','香烟','电子烟','野生动物','身份证','代考','刷单','管制刀具'];
const FLAFR=['商品与描述不符','商品损坏','未收到货','缺少配件','卖家未发货','其他'];
const FLBUY=['小鹿','阿青','米粒','林小舟','豆豆','夏至','阿白','柚子茶','一只企鹅','晚风','栗子','慢慢'];
const FL={tab:'home',cat:'全部闲置',rec:'最新发布',mt:'all'};
Object.assign(PICS,{chair:'原木编绳餐椅',guitar:'民谣吉他',figure:'三只软胶小怪兽',babytoy:'原木婴儿玩具',camp:'露营装备',headphone:'白色头戴耳机',coat:'驼色羊毛大衣',ereader:'墨水屏阅读器',petbed:'圆形宠物窝',yoga:'瑜伽垫和哑铃',handbag:'棕色皮质单肩包',keyboard:'白灰机械键盘',handheld:'白色掌机',vase:'陶瓷花瓶'});
['chair','guitar','figure','babytoy','camp','headphone','coat','ereader','petbed','yoga','handbag','keyboard','handheld','vase'].forEach(k=>{if(!PICK.includes(k))PICK.push(k)});
Object.assign(PRAT,{chair:.75,guitar:.75,coat:.75,yoga:.75,vase:.75,figure:1,camp:1,ereader:1,handbag:1,handheld:1,babytoy:4/3,headphone:4/3,petbed:4/3,keyboard:4/3});

/* ---- data ---- */
function F(){return S.L.flea}
function flI(id){return F().items.find(x=>x.id===id)}
function flO(id){return F().orders.find(x=>x.id===id)}
function flS(sid){const f=F();if(sid==='me'){const p=f.prefs;return{id:'me',name:S.me.name,mono:S.me.mono||S.me.name.slice(0,1),bio:p.bio||'',city:p.city,district:p.district,joined:p.joined,notice:p.notice||'',resp:'—'}}
 return f.people[sid]||{id:sid,name:String(sid).replace(/^s:/,''),mono:String(sid).slice(2,3)||'?',bio:'',city:'海川市',district:'旧城区',joined:'2025-06',resp:'通常 1 小时内回复'}}
function flName(sid){return sid==='me'?S.me.name:flS(sid).name}
function flMono(sid){const p=flS(sid);return{mono:p.mono||p.name.slice(0,1)}}
function flDef(){return{items:[],people:{},orders:[],offers:[],chats:{},reviews:[],deals:[],wanted:[],swaps:[],claims:[],colls:[],afters:[],reports:[],q:[],fav:[],hist:[],visits:[],cart:[],searches:[],sfav:[],buyList:[],coupons:[],drafts:[],drops:[],
 prefs:{city:'海川市',district:'旧城区',bio:'',notice:'',autoReply:'',rest:false,joined:ymd(),ship:'',payMins:15,express:true,meet:true},nset:{mute:false,trade:true,chat:true,offer:true,price:true,after:true,sys:true,social:true},stat:{views:{},favs:{}},simNext:0}}
function flEnsure(){const L=S.L;const d=flDef();L.flea=Object.assign(d,L.flea||{});const f=L.flea;
 for(const k of Object.keys(d))if(Array.isArray(d[k])&&!Array.isArray(f[k]))f[k]=[];
 if(!f.chats||typeof f.chats!=='object'||Array.isArray(f.chats))f.chats={};if(!f.people||typeof f.people!=='object')f.people={};
 f.prefs=Object.assign(flDef().prefs,f.prefs||{});f.nset=Object.assign(flDef().nset,f.nset||{});f.stat=Object.assign({views:{},favs:{}},f.stat||{});
 if(!FLCITY[f.prefs.city])f.prefs.city='海川市';if(!FLCITY[f.prefs.city].includes(f.prefs.district))f.prefs.district=FLCITY[f.prefs.city][0];
 f.items.forEach(flNormItem);flSeed()}
function flNormItem(it){it.id=it.id||uid();it.pics=Array.isArray(it.pics)&&it.pics.length?it.pics:['b:paper'];it.ship=Object.assign({express:true,meet:false,free:false,fee:0},it.ship||{});it.tags=Array.isArray(it.tags)?it.tags:[];
 it.qty=Math.max(1,+it.qty||1);it.st=it.st||'on';it.views=+it.views||0;it.favs=+it.favs||0;it.chats=+it.chats||0;it.price=Math.max(0,+it.price||0);it.orig=+it.orig||0;it.floor=+it.floor||it.price;it.cond=it.cond||'轻微使用痕迹';it.cat=FLC.includes(it.cat)&&it.cat!=='全部闲置'?it.cat:'生活杂货';
 it.city=it.city||'海川市';it.district=it.district||'旧城区';it.ts=it.ts||Date.now();return it}
function flMod(t){const r=modCheck(t);if(r)return r;t=String(t||'').toLowerCase();for(const w of FL_BAD)if(t.includes(w))return{lv:2,w};return null}

/* ---- seed ---- */
function flSeed(){const f=F();if(f.seed1)return;f.seed1=1;const now=Date.now(),H=36e5,D=864e5;
 const P=[['白日旧物','白','把用不上的东西送去新的家。家居 / 旧物 / 慢生活','海川市','旧城区','2024-03','通常 10 分钟内回复'],['小满的柜子','满','衣柜断舍离中，衣服都洗干净熨好了。','海川市','海滨区','2024-11','通常 1 小时内回复'],['北岸南风','南','乐器和黑胶。只面交或顺丰到付。','海川市','北岸区','2023-08','通常半天内回复'],
  ['阿遥搬家中','遥','月底搬家，能便宜就便宜，急出。','海川市','新港区','2025-02','通常 30 分钟内回复'],['周周数码铺','周','个人闲置数码，非商家。都有发票或购买记录。','海川市','东湖区','2023-05','通常 10 分钟内回复'],['一颗橘子','橘','美妆和小物，拆封试用过的会写清楚。','海川市','白沙区','2024-07','通常 1 小时内回复'],
  ['木木衣橱','木','基础款爱好者。尺码问题欢迎问。','云栖市','西溪区','2024-01','通常 2 小时内回复'],['七七书架','七','书和文具，喜欢交换。','海川市','云台区','2023-12','通常 1 小时内回复'],['路过的猫','猫','猫已经不用的东西，干净消毒过。','海川市','南汀区','2025-04','通常半天内回复'],
  ['安静周末','安','周末整理房间，出一些小东西。','北屿市','港口区','2024-09','通常 1 天内回复'],['十一号仓库','十','潮玩和游戏周边，盒子都在。','海川市','旧城区','2023-10','通常 30 分钟内回复'],['林间露营','林','露营装备换季出，都只用过几次。','云栖市','山前区','2024-05','通常 2 小时内回复']];
 const ids=P.map(([name,mono,bio,city,district,joined,resp])=>{const id='s:'+name;f.people[id]={id,name,mono,bio,city,district,joined,resp,seller:1};return id});
 FLBUY.forEach(n=>{const id='s:'+n;if(!f.people[id])f.people[id]={id,name:n,mono:n.slice(0,1),bio:'',city:'海川市',district:FLCITY['海川市'][hash(n)%8],joined:'2025-0'+(1+hash(n)%8),resp:'',buyer:1}});
 /* title,cat,brand,model,price,orig,cond,pic,seller,extra */
 const IT=[
 ['白色头戴式降噪耳机 H2，耳罩九成新','数码科技','声屿','H2',420,1299,'几乎全新','headphone',4,{desc:'去年双十一买的，主要在家用，降噪很好。耳罩没有起皮，电池正常一次能用两天左右。',acc:'原装收纳包、充电线、音频线',box:1,proof:1,warranty:'官方保修到明年 3 月',buyAt:'2025-11',uses:'约 60 次',tags:['品牌'],ship:{express:true,meet:true,free:true}}],
 ['墨水屏阅读器 6 寸，送毛毡套','数码科技','纸阅','P6',380,899,'轻微使用痕迹','ereader',7,{desc:'屏幕无划痕，边框有一点点使用痕迹。读完一年的书，现在改看纸书了。',acc:'灰色毛毡套、数据线',buyAt:'2024-09',uses:'一年',tags:[],ship:{express:true,meet:false,free:true}}],
 ['三模机械键盘 K68 白灰，静音轴','数码科技','木键','K68',260,599,'几乎全新','keyboard',4,{desc:'有线 / 蓝牙 / 2.4G 三模，键帽无打油，送一条螺旋线。',acc:'螺旋线、拔键器、接收器',box:1,buyAt:'2025-08',uses:'两个月',tags:['高性价比'],ship:{express:true,meet:true,free:false,fee:10}}],
 ['复古胶片相机，快门正常','数码科技','光年','F1',650,0,'明显使用痕迹','camera',2,{desc:'外壳有使用痕迹，快门、测光都正常，上周刚拍完一卷。适合入门。',flaw:'顶部有一处小磕碰，不影响使用',acc:'相机背带',buyAt:'2022 年',uses:'不详（二手收来）',tags:[],ship:{express:true,meet:true,free:false,fee:12}}],
 ['白色无线耳机，单耳略有划痕','数码科技','声屿','Air',199,699,'轻微使用痕迹','earbuds',4,{desc:'续航正常，充电盒有细微划痕。耳塞套已换新。',flaw:'右耳机身有细划痕',acc:'充电盒、备用耳塞套',proof:1,buyAt:'2024-12',tags:['品牌','降价'],ship:{express:true,meet:true,free:true},drop:259}],
 ['白色掌机 + 两张卡带','游戏周边','方块','Mini',520,1099,'几乎全新','handheld',10,{desc:'买来玩了两个周末，屏幕贴了膜，无坏点。卡带一起出。',acc:'两张卡带、充电线、收纳盒',box:1,proof:1,buyAt:'2025-10',uses:'十几次',tags:['品牌','急出'],ship:{express:true,meet:true,free:true}}],
 ['无线手柄，摇杆无漂移','游戏周边','方块','Pro',120,349,'轻微使用痕迹','controller',10,{desc:'摇杆没有漂移，按键手感正常。',acc:'充电线',buyAt:'2024-06',tags:['高性价比'],ship:{express:true,meet:true,free:false,fee:8}}],
 ['驼色羊毛混纺大衣 M 码','服装鞋包','素衣','',380,1599,'几乎全新','coat',1,{desc:'只穿过三次，干洗过。肩宽 42，衣长 110，适合 160–170。',acc:'防尘袋',buyAt:'2024-12',uses:'3 次',tags:['品牌'],ship:{express:true,meet:true,free:true}}],
 ['白色运动鞋 41 码','服装鞋包','步履','',160,499,'轻微使用痕迹','sneakers',6,{desc:'鞋面刷洗干净了，鞋底磨损很少。买大了半码。',buyAt:'2025-04',uses:'十几次',tags:[],ship:{express:true,meet:false,free:false,fee:10}}],
 ['棕色皮质单肩包，有自然包浆','服装鞋包','旧物志','',299,980,'明显使用痕迹','handbag',0,{desc:'头层牛皮，背了两年，有自然的包浆和折痕，五金无掉色。',flaw:'内衬有一处小污渍',buyAt:'2023 年',tags:[],ship:{express:true,meet:true,free:true}}],
 ['米白粗针织开衫','服装鞋包','素衣','',89,329,'轻微使用痕迹','sweater',1,{desc:'微微起球已经处理过，宽松版型。',buyAt:'2024-10',tags:['高性价比'],ship:{express:true,meet:true,free:false,fee:8}}],
 ['珍珠项链和银戒指','服装鞋包','','',120,0,'几乎全新','necklace',5,{desc:'淡水珍珠，戒指 12 号，S925。只戴过拍照。',tags:[],ship:{express:true,meet:false,free:true}}],
 ['香水 50ml，剩八成','美妆护肤','雾岛','白茶',260,620,'轻微使用痕迹','perfume',5,{desc:'白茶调，买来发现不太适合自己。喷头正常，余量看图。',flaw:'外盒已丢',proof:1,buyAt:'2025-06',tags:['品牌'],ship:{express:true,meet:false,free:false,fee:10}}],
 ['未拆封精华液 30ml','美妆护肤','清屿','修护精华',180,390,'全新','serum',5,{desc:'囤多了，未拆封，保质期到 2027 年。',box:1,proof:1,tags:['品牌'],ship:{express:true,meet:false,free:true}}],
 ['原木编绳餐椅一把','家居用品','','',220,680,'轻微使用痕迹','chair',0,{desc:'实木框架，纸绳编织坐面，稳固不晃。搬家带不走。',flaw:'椅腿有一点浅划痕',tags:['急出','同城'],ship:{express:false,meet:true,free:false}}],
 ['手作陶瓷花瓶两只','家居用品','','',88,0,'几乎全新','vase',0,{desc:'陶艺课上做的，素烧白釉，各有一点不规则。',tags:[],ship:{express:true,meet:true,free:false,fee:12}}],
 ['蘑菇台灯，暖光三档','家居用品','','',79,199,'轻微使用痕迹','lamp',3,{desc:'三档调光，灯罩干净。',tags:['急出'],ship:{express:true,meet:true,free:false,fee:10}}],
 ['软胶小怪兽三只，带盒','潮玩手办','十一造物','怪兽系列',150,267,'全新','figure',10,{desc:'三只一起出，盒子和卡都在，没有摆过。',box:1,tags:['品牌'],ship:{express:true,meet:true,free:false,fee:8}}],
 ['几本闲书，五元一本','图书文具','','',30,0,'轻微使用痕迹','book',7,{desc:'小说和散文为主，书里没有笔记。合计 6 本，打包 30。',qty:1,tags:['高性价比'],ship:{express:true,meet:true,free:false,fee:6}}],
 ['钢笔与中性笔一组','图书文具','','',60,0,'几乎全新','pens',7,{desc:'两支钢笔一支中性笔，出水顺。',tags:[],ship:{express:true,meet:true,free:false,fee:6}}],
 ['瑜伽垫 + 一对 2kg 哑铃','运动户外','','',99,260,'轻微使用痕迹','yoga',9,{desc:'垫子 6mm，清洗过。哑铃一对。',tags:['同城'],ship:{express:false,meet:true,free:false}}],
 ['露营套装：帐篷、折叠椅、营灯','运动户外','山野','',460,1380,'几乎全新','camp',11,{desc:'只用过两次，帐篷无破损，营灯可充电。打包出，不拆。',acc:'帐篷、折叠椅、营灯、珐琅杯',tags:['急出','品牌'],ship:{express:true,meet:true,free:false,fee:25}}],
 ['原木婴儿玩具一组','母婴用品','','',68,199,'轻微使用痕迹','babytoy',9,{desc:'彩虹叠叠乐、摇铃和积木，消毒过。',tags:[],ship:{express:true,meet:true,free:false,fee:8}}],
 ['民谣吉他 41 寸，送琴包','乐器设备','松音','D41',580,1280,'轻微使用痕迹','guitar',2,{desc:'面单板，音色温暖。琴颈直，弦距适中，刚换新弦。',flaw:'琴身侧面有两处细划痕',acc:'琴包、变调夹、拨片',buyAt:'2023 年',tags:['品牌'],ship:{express:false,meet:true,free:false}}],
 ['黑胶唱片三张','生活杂货','','',120,0,'轻微使用痕迹','vinyl',2,{desc:'爵士和古典，盘面干净无跳针。',tags:[],ship:{express:true,meet:true,free:false,fee:10}}],
 ['华夫格拖鞋两双','生活杂货','','',15,49,'全新','slippers',3,{desc:'买多了，全新未穿，38–39 码。',tags:['急出'],ship:{express:true,meet:true,free:false,fee:6}}],
 ['无香大豆蜡蜡烛，免费送','生活杂货','','',0,0,'几乎全新','candle',3,{free:1,desc:'点过一次，搬家不想带。同城自取。',tags:[],ship:{express:false,meet:true,free:false}}],
 ['手帐本一本，免费领','图书文具','','',0,0,'全新','planner',7,{free:1,desc:'空白未用，送给需要的人。可以邮寄（运费到付）。',tags:[],ship:{express:true,meet:true,free:false,fee:0}}],
 ['圆形宠物窝，免费','宠物用品','','',0,0,'轻微使用痕迹','petbed',8,{free:1,desc:'洗过晒过，猫不爱睡。南汀区自取。',tags:[],ship:{express:false,meet:true,free:false}}],
 ['龟背竹一盆，想换书','生活杂货','','',0,0,'几乎全新','plant',7,{swap:'想换两本小说或散文',desc:'养了一年，长得很好。只换不卖。',tags:[],ship:{express:false,meet:true}}],
 ['白瓷马克杯两只，换点小东西','家居用品','','',0,0,'几乎全新','mug',0,{swap:'换蜡烛、杯垫或明信片',desc:'没怎么用过。',tags:[],ship:{express:true,meet:true,free:false,fee:8}}],
 ['羊毛围巾，可换手套','服装鞋包','','',45,159,'轻微使用痕迹','scarf',6,{swap:'也可以换一双手套',desc:'灰色，柔软不扎。',tags:[],ship:{express:true,meet:true,free:false,fee:6}}],
 ['硬壳笔记本 A5，已售','图书文具','','',20,32,'全新','notebook',7,{soldBase:1,desc:'全新未写。',tags:[],ship:{express:true,meet:true,free:false,fee:6}}]];
 IT.forEach(([title,cat,brand,model,price,orig,cond,p,si,x],i)=>{const sid=ids[si];const pe=f.people[sid];const it=flNormItem(Object.assign({id:'fi'+i,sid,title,cat,brand,model,price,orig,cond,pics:['b:'+p],city:pe.city,district:pe.district,ts:now-(i*5+1)*H*(i%3?1:.4),views:80+hash(title)%900,favs:3+hash(title)%60,chats:hash(title)%12,eta:'24 小时内',floor:Math.round(price*(.8+hash(title)%8/100)),bargain:price>0&&!x.swap,verify:'ok'},x));
  if(x.drop){it.dropFrom=x.drop;it.dropTs=now-6*H}if(x.free){it.price=0;it.floor=0;it.bargain=false}f.items.push(it)});
 /* 示例成交数据 */
 f.items.forEach((it,i)=>{if(it.price<=0)return;const n=hash(it.title)%6;for(let k=0;k<n;k++){const r=seeded(it.title+k);f.deals.push({id:uid(),cat:it.cat,brand:it.brand,model:it.model,title:it.title,cond:FLCOND[Math.min(4,FLCOND.indexOf(it.cond)+(r()<.5?0:1))],price:Math.round(it.price*(.78+r()*.4)),ts:now-(2+Math.floor(r()*80))*D,demo:1})}});
 const RV=['描述很真实，包装也很仔细','发货很快，东西和图片一样','沟通很顺畅，推荐','面交很准时，人很好','东西很新，比想象中好','有一点小瑕疵但卖家提前说了'];
 ids.forEach((sid,i)=>{const n=2+hash(sid)%4;for(let k=0;k<n;k++){const r=seeded(sid+k);const s=r()<.85?5:4;f.reviews.push({id:uid(),demo:1,role:'b2s',from:'s:'+FLBUY[(i+k)%FLBUY.length],to:sid,title:f.items.find(x=>x.sid===sid)?f.items.find(x=>x.sid===sid).title:'闲置',scores:{desc:s,pack:5,ship:s,att:5,all:s},text:RV[(i+k)%RV.length],pics:[],ts:now-(3+k*7+i)*D,add:'',reply:''})}
  f.people[sid].dealBase=6+hash(sid)%60});
 f.wanted=[['求一台二手拍立得','拍立得 / 胶片相机都可以',300,'能正常出片，外观无所谓','海川市','快递或面交',7,0],['求 41 码白色跑鞋','8 成新以上',200,'鞋底磨损少，最好有原盒','海川市','面交优先',5,6],['收一把尤克里里','23 寸',250,'音准正常就行','云栖市','快递',10,2],['求考研数学复习书','近两年的版本',80,'笔记少一点','海川市','快递',14,7]].map(([title,target,budget,req,region,way,days,si],i)=>({id:'fw'+i,who:ids[si],title,target,budget,req,region,way,exp:now+days*D,ts:now-(i+1)*5*H,st:'open',replies:[]}));
 f.colls=[{id:'fc1',by:ids[3],title:'搬家急出',desc:'月底前要搬走的东西，价格都好商量。',ids:['fi14','fi16','fi21','fi25','fi5']},{id:'fc2',by:ids[7],title:'学生党好物',desc:'两百块以内的实用闲置。',ids:['fi18','fi19','fi10','fi6','fi2','fi27']},{id:'fc3',by:ids[1],title:'冬日衣橱',desc:'大衣、开衫和围巾。',ids:['fi7','fi10','fi31','fi9']},{id:'fc4',by:ids[0],title:'一人居家',desc:'让小房间舒服一点。',ids:['fi14','fi15','fi16','fi24','fi30']}];
 f.coupons=[{id:'cp1',t:'闲置平台券（模拟）',amt:10,min:100,used:false,exp:now+30*D},{id:'cp2',t:'新人包邮券（模拟）',amt:15,min:150,used:false,exp:now+30*D}];
}

/* ---- queries ---- */
const FLLIVE=['unpaid','paid','shipped','meet'];
function flReserved(it){return F().orders.filter(o=>o.iid===it.id&&FLLIVE.includes(o.st)).length}
function flSoldN(it){return F().orders.filter(o=>o.iid===it.id&&o.st==='done').length+(+it.soldBase||0)}
function flAvail(it){return Math.max(0,it.qty-flSoldN(it)-flReserved(it))}
function flStatus(it){if(it.st==='draft')return'draft';if(it.st==='review')return'review';if(it.st==='bad')return'bad';if(it.st==='off')return'off';if(flAvail(it)>0)return'on';return flReserved(it)?'locked':'sold'}
const FLST={on:'在售',off:'已下架',sold:'已售出',locked:'已被拍下',draft:'草稿',review:'审核中',bad:'未通过审核'};
function flBlocked(sid){return S.L.so&&S.L.so.blk.includes(sid)}
function flPublic(){return F().items.filter(it=>it.st==='on'&&it.sid!=='me'?!flBlocked(it.sid):it.st==='on')}
function flDist(it){const p=F().prefs;if(it.sid==='me')return 0;if(it.city!==p.city)return 200+hash(it.city+p.city)%400;const ds=FLCITY[p.city];const a=ds.indexOf(p.district),b=ds.indexOf(it.district);return Math.round(((Math.abs(a-b)*2.6)+.4+(hash(it.id)%14)/10)*10)/10}
function flDistT(it){const d=flDist(it);return it.sid==='me'?'我发布的':d>=100?it.city:d+'km'}
function flRegion(it){return it.city===F().prefs.city?it.district:it.city+' · '+it.district}
function flPriceT(it){return it.free||it.price<=0?(it.swap?'换':'免费'):'¥'+z2(it.price)}
function flHot(it){return it.views+it.favs*8+it.chats*12}
function flMatchCat(it,c){if(!c||c==='全部闲置')return true;if(c==='免费赠送')return!!it.free;return it.cat===c}
function flPref(){const f=F();const c={};f.hist.slice(0,30).forEach(h=>{const it=flI(h.id);if(it)c[it.cat]=(c[it.cat]||0)+1});f.fav.forEach(id=>{const it=flI(id);if(it)c[it.cat]=(c[it.cat]||0)+2});return c}
function flRecList(rec,cat){const f=F();let L=flPublic().filter(it=>flMatchCat(it,cat)&&flStatus(it)!=='sold'||(it.sid==='me'&&flMatchCat(it,cat)));const now=Date.now();
 if(rec==='最新发布')L.sort((a,b)=>b.ts-a.ts);
 else if(rec==='附近好物')L=L.filter(it=>flDist(it)<6).sort((a,b)=>flDist(a)-flDist(b));
 else if(rec==='高性价比')L=L.filter(it=>it.orig>0&&it.price>0).sort((a,b)=>a.price/a.orig-b.price/b.orig);
 else if(rec==='今日精选')L=dailyPick(L,12,'flea');
 else if(rec==='降价商品')L=L.filter(it=>it.dropFrom>it.price).sort((a,b)=>(b.dropTs||0)-(a.dropTs||0));
 else if(rec==='急出专区')L=L.filter(it=>it.tags.includes('急出'));
 else if(rec==='品牌闲置')L=L.filter(it=>it.brand).sort((a,b)=>flHot(b)-flHot(a));
 else if(rec==='同城交易')L=L.filter(it=>it.city===f.prefs.city&&it.ship.meet).sort((a,b)=>flDist(a)-flDist(b));
 else if(rec==='免费领走')L=L.filter(it=>it.free);
 else if(rec==='猜你喜欢'){const p=flPref();L.sort((a,b)=>((p[b.cat]||0)*50+flHot(b)/30+(hash(b.id+dayKey())%20))-((p[a.cat]||0)*50+flHot(a)/30+(hash(a.id+dayKey())%20)))}
 return L}
/* ---- Zolie Price (only from completed transactions recorded in the app) ---- */
function flNormK(s){return String(s||'').toLowerCase().replace(/\s+/g,'')}
function flPriceRef(it){const f=F();let L=f.deals.filter(d=>d.cat===it.cat&&it.brand&&flNormK(d.brand)===flNormK(it.brand));if(it.model){const m=L.filter(d=>flNormK(d.model)===flNormK(it.model));if(m.length>=3)L=m}
 if(!it.brand)L=f.deals.filter(d=>d.title===it.title);
 if(L.length<3)return{ok:false,n:L.length};const ps=L.map(d=>d.price).sort((a,b)=>a-b);const med=ps.length%2?ps[(ps.length-1)/2]:(ps[ps.length/2-1]+ps[ps.length/2])/2;
 return{ok:true,n:L.length,min:ps[0],max:ps[ps.length-1],med:Math.round(med),avg:Math.round(ps.reduce((a,b)=>a+b,0)/ps.length),demo:L.filter(d=>d.demo).length,last:L.slice().sort((a,b)=>b.ts-a.ts).slice(0,5)}}
function flPriceQuery(q){const f=F();q=flNormK(q);if(!q)return{ok:false,n:0,L:[]};const L=f.deals.filter(d=>flNormK(d.title+d.brand+d.model+d.cat).includes(q));if(L.length<3)return{ok:false,n:L.length,L};const ps=L.map(d=>d.price).sort((a,b)=>a-b);return{ok:true,n:L.length,min:ps[0],max:ps[ps.length-1],med:ps[Math.floor(ps.length/2)],L}}
/* Zolie Bargain: suggestion relative to the hidden floor (never revealing the number) */
function flBargainTip(it){const fl=it.floor||it.price;const sug=Math.max(fl,Math.round(it.price*.92));const r=flPriceRef(it);return{sug,rate:sug>=fl?'较高':'一般',ref:r}}

/* ---- notifications ---- */
const FLNK={trade:'交易物流',chat:'聊天',offer:'议价',price:'降价提醒',after:'售后',sys:'系统',social:'互动'};
function flN(kind,title,text,ref){const f=F(),A=zAcct();A.inbox.unshift({id:uid(),app:'flea',kind,cat:kind,title,text:text||'',ref:ref||'',ts:Date.now(),read:false});A.inbox=A.inbox.slice(0,400);
 if(!f.nset.mute&&f.nset[kind]!==false&&A.notify){S.notifs.unshift({id:uid(),cid:'zl_flea',text:'ZOLIE FLEA · '+title+(text?'：'+text:''),ts:Date.now()});S.notifs=S.notifs.slice(0,50)}save()}
function flInbox(k){return zAcct().inbox.filter(m=>m.app==='flea'&&(!k||k==='all'||m.kind===k))}
function flChatUn(){return Object.values(F().chats).reduce((n,c)=>n+(c.un||0),0)}
function flUnread(){return flInbox().filter(m=>!m.read).length+flChatUn()}

/* ---- queue & tick (timers survive reloads) ---- */
const FLQ={};
function flQ(ms,type,d){F().q.push({id:uid(),at:Date.now()+ms,type,d:d||{}});save()}
function flTick(){if(!S||!S.L||!S.L.flea)return;const f=F(),now=Date.now();let ch=false;
 const due=f.q.filter(e=>e.at<=now);if(due.length){f.q=f.q.filter(e=>e.at>now);due.forEach(e=>{try{(FLQ[e.type]||(()=>{}))(e.d)}catch(err){console.warn(err)}});ch=true}
 f.orders.forEach(o=>{if(o.st==='unpaid'&&now>o.payBy){o.st='cancel';o.cancelWhy='超时未支付，已自动取消，商品已释放';o.log.push({t:'超时未支付，订单自动取消',ts:now});if(o.coupon){const c=f.coupons.find(x=>x.id===o.coupon);if(c)c.used=false}flN('trade','订单已超时取消',o.snap.title,o.id);ch=true}
  if(o.st==='shipped'&&o.signed&&o.autoAt&&now>o.autoAt&&!o.after){flDone(o,'超时自动确认收货');ch=true}});
 f.offers.forEach(x=>{if(x.st==='pending'&&now>x.exp){x.st='expired';flSys(x.conv,'议价 ¥'+z2(x.price)+' 已超时失效');ch=true}if(x.st==='accepted'&&x.lockUntil&&now>x.lockUntil&&!x.oid){x.st='expired';flSys(x.conv,'锁定价格已过期');ch=true}});
 if(flSimBuyerTick())ch=true;
 if(ch){save();const a=document.activeElement;if(!(a&&/INPUT|TEXTAREA/.test(a.tagName)))refreshLife()}}
setInterval(()=>{try{flTick()}catch(e){console.warn(e)}},3000);

/* ---- media ---- */
function flPickImgs(capture){return new Promise(res=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.multiple=!capture;if(capture)i.setAttribute('capture','environment');i.style.display='none';document.body.appendChild(i);
 i.onchange=async()=>{const ks=[];for(const fl of [...i.files].slice(0,9)){try{ks.push(await vImg(fl,1200))}catch(e){toast('有一张图片读取失败')}}i.remove();res(ks)};i.click()})}
async function flPickVideo(){const fl=await pickFile('video/*');if(!fl)return null;if(fl.size>60e6){toast('视频太大了（最多 60MB）');return null}const k='fv'+uid();const ok=await VDB.put(k,fl);if(!ok){toast('视频保存失败');return null}return k}
function flImgUsed(k){const f=S.L.flea;if(!f)return false;return f.items.some(it=>it.pics.includes(k))||f.orders.some(o=>o.snap&&o.snap.pic===k||(o.ship&&o.ship.proof===k))||Object.values(f.chats).some(c=>c.msgs.some(m=>m.img===k))||f.afters.some(a=>(a.pics||[]).includes(k))||f.reviews.some(r=>(r.pics||[]).includes(k))||f.drafts.some(d=>(d.pics||[]).includes(k))}
function flVideoPlay(k){murl(k).then(u=>{if(!u){toast('视频不可用');return}const s=openSheet(`<div class="sh"><div class="cap">video</div></div><div class="pad24"><video src="${u}" controls playsinline autoplay style="width:100%;max-height:60vh;border-radius:12px;background:#000"></video></div><div class="ft"><div class="btn o" data-x>关闭</div></div>`);$('[data-x]',s).onclick=closeSheet})}

/* ---- shared ui ---- */
function flCard(it){const st=flStatus(it);const fav=F().fav.includes(it.id);const r=ratioOf(it.pics[0]);const s=flS(it.sid);
 return `<div class="fl-card" data-it="${it.id}"><div class="photo fl-cp" style="${bg(it.pics[0])};aspect-ratio:${Math.max(.75,Math.min(1.34,r))}">${st!=='on'?`<i class="fl-cst">${FLST[st]}</i>`:it.free?'<i class="fl-cst w">免费</i>':it.swap?'<i class="fl-cst w">可交换</i>':''}${it.video?`<b class="fl-vd">${I('play','width:12px;height:12px;stroke:#fff')}</b>`:''}</div>
 <div class="fl-ct">${it.tags.includes('急出')?'<em>急出</em>':''}${esc(it.title)}</div><div class="fl-cpr"><b>${flPriceT(it)}</b>${it.orig>it.price&&it.price>0?`<s>¥${z2(it.orig)}</s>`:''}${it.dropFrom>it.price?'<u>降价</u>':''}</div>
 <div class="fl-cmeta">${esc(it.cond)} · ${esc(flRegion(it))}${it.ship.free&&it.price>0?' · 包邮':''}</div><div class="fl-cs">${mono(flMono(it.sid),'fl-av')}<span>${esc(s.name)}</span><i data-fv class="${fav?'on':''}">${I('heart')}</i></div></div>`}
function flFall(list){const c=[[],[]],h=[0,0];list.forEach(it=>{const i=h[0]<=h[1]?0:1;c[i].push(it);h[i]+=1/Math.max(.75,Math.min(1.34,ratioOf(it.pics[0])))+.62});return `<div class="fl-fall">${c.map(col=>`<div>${col.map(flCard).join('')}</div>`).join('')}</div>`}
function flBindFall(E){$$('.fl-card',E).forEach(c=>{const it=flI(c.dataset.it);if(!it)return;c.onclick=e=>{if(e.target.closest('[data-fv]')){flFav(it);const v=$('[data-fv]',c);v.classList.toggle('on',F().fav.includes(it.id));return}flItem(it.id)};
 longPress(c,()=>actions([{t:F().fav.includes(it.id)?'取消收藏':'收藏',ic:'heart',fn:()=>{flFav(it);refreshLife()}},{t:'看相似',ic:'grid',fn:()=>flSimilar(it)},{t:'加入合集',ic:'coll',fn:()=>flAddToColl(it)},{t:'加入购买清单',ic:'list',fn:()=>flBuyAdd(it)},{t:'举报',ic:'flag',fn:()=>flReport('商品',it.id)}],it.title))})}
function flFav(it){const f=F();if(f.fav.includes(it.id)){f.fav=f.fav.filter(x=>x!==it.id);it.favs=Math.max(0,it.favs-1);toast('已取消收藏',800)}else{f.fav.unshift(it.id);it.favs++;f.drops=f.drops.filter(d=>d.id!==it.id);f.drops.push({id:it.id,price:it.price,st:flStatus(it)});toast('已收藏 · 降价和重新上架会提醒你',1200)}save()}
function flPage(cap,body,bind,right){return lifePush((E,p)=>{E.innerHTML=subHead(cap,right?right(p):'')+`<div class="scroll fl-sc" data-sc>${body(E,p)}<div class="lend"></div></div>`;bindHead(E);bind&&bind(E,p)})}
function flEmpty(t,btn){return `<div class="empty"><div class="ns">${t}</div>${btn||''}</div>`}
function flSw(on){return `<span class="zs-sw ${on?'on':''}"><i></i></span>`}
function flStars(n){n=Math.round(+n||0);return '<span class="fl-stars">'+[1,2,3,4,5].map(i=>`<i class="${i<=n?'on':''}">${I('star2','width:12px;height:12px')}</i>`).join('')+'</span>'}
function flReport(type,ref){const R=['虚假商品 / 描述不符','违禁品','疑似假货','价格欺诈','骚扰或辱骂','涉及未成年人','站外交易引导','其他'];actions(R.map(r=>({t:r,ic:'flag',fn:()=>{const f=F();const x={id:uid(),type,ref,reason:r,ts:Date.now(),st:'处理中',result:''};f.reports.unshift(x);if(S.L.so)S.L.so.rep.unshift({id:x.id,type:'闲置'+type,ref,reason:r,ts:x.ts,st:'处理中'});save();toast('已提交举报，平台会尽快处理（模拟）',1500);flQ(15000,'reportResult',{id:x.id})}})),'举报'+type)}
FLQ.reportResult=d=>{const f=F();const x=f.reports.find(r=>r.id===d.id);if(!x||x.st!=='处理中')return;x.st='已处理';x.result=x.type==='商品'?'已核查，商品信息已提醒卖家修改（模拟）':'已核查并警告对方（模拟）';const r2=S.L.so&&S.L.so.rep.find(r=>r.id===x.id);if(r2)r2.st='已处理';flN('sys','举报处理结果','你举报的'+x.type+'（'+x.reason+'）：'+x.result)};
function flShare(it){actions([{t:'复制链接',ic:'link',fn:()=>{const u='https://zolise.github.io/#flea='+it.id;navigator.clipboard&&navigator.clipboard.writeText(u).catch(()=>{});toast('链接已复制',900)}},{t:'分享给角色',ic:'chat',fn:()=>pickRole('分享给',c=>{sendCard(c.id,{ic:'tag',tag:'闲置',title:it.title,sub:'ZOLIE FLEA · '+flPriceT(it)});toast('已分享给 '+c.name)})}],'分享')}

/* ---- city ---- */
function flCity(after){const p=F().prefs;actions(Object.keys(FLCITY).map(c=>({t:c+(c===p.city?' · 当前':''),ic:'city',fn:()=>actions(FLCITY[c].map(d=>({t:d+(c===p.city&&d===p.district?' · 当前':''),fn:()=>{p.city=c;p.district=d;save();toast('已切换到 '+c+' '+d,1000);refreshLife();after&&after()}})),c+' · 选择区域')})),'城市定位 · 虚构城市，不读取真实位置')}

/* ---- root & tabs ---- */
function openFlea(){FL.tab=FL.tab||'home';flTick();lifeOpen(rFl)}
function rFl(E){({home:rFlHome,cat:rFlCat,msg:rFlMsg,me:rFlMe})[FL.tab](E)}
function flTabs(){const un=flUnread();return `<div class="qtab fl-nav">${[['home','home','首页'],['cat','grid','分类'],['add','plus','发布'],['msg','chat','消息'],['me','user','我的']].map(t=>t[0]==='add'?`<div data-fb="add"><span class="fl-plus">${I('plus','stroke:#fff;width:20px;height:20px')}</span><span>发布</span></div>`:`<div class="${FL.tab===t[0]?'on':''}" data-fb="${t[0]}">${I(t[1])}<span>${t[2]}</span>${t[0]==='msg'&&un?`<em>${un>99?'99+':un}</em>`:''}</div>`).join('')}</div>`}
function flBindTabs(E){$$('[data-fb]',E).forEach(b=>b.onclick=()=>{const t=b.dataset.fb;if(t==='add'){flPublishMenu();return}FL.tab=t;refreshLife();const sc=$('.lsc',E);if(sc)sc.scrollTop=0})}
function rFlHome(E){const f=F();const L=flRecList(FL.rec,FL.cat);const cn=f.cart.length;const un=flUnread();
 E.innerHTML=`${SB()}<div class="fl-top"><div class="ib" data-closeapp>${I('back')}</div><div class="fl-logo">ZOLIE <i>FLEA</i></div><div class="fl-city" data-city>${I('place','width:13px;height:13px')}${esc(f.prefs.district)}</div><div class="ib fl-ibd" data-cart>${I('cart')}${cn?`<em>${cn}</em>`:''}</div></div>
 <div class="fl-sbar"><div class="fl-sin" data-srch>${I('search','width:16px;height:16px;stroke:#999')}<span>搜索闲置、品牌、型号、卖家</span></div><div class="ib fl-ibd" data-msg>${I('bell')}${un?`<em>${un>99?'99+':un}</em>`:''}</div><div class="ib" data-pub>${I('plus')}</div></div>
 <div class="scroll lsc" data-sc><div class="fl-cats" data-sc>${FLC.filter(c=>!flHidCat(c)).map(c=>`<div class="${FL.cat===c?'on':''}" data-c="${c}"><span>${I(FLCI[c])}</span>${c}</div>`).join('')}</div>
 <div class="fl-feat">${[['wanted','求购广场','search'],['swap','以物换物','swap'],['free','免费领走','hand'],['coll','闲置合集','coll'],['price','Zolie Price','scale']].map(x=>`<div data-ft="${x[0]}">${I(x[2],'width:18px;height:18px')}<span>${x[1]}</span></div>`).join('')}</div>${flHomeExtra()}
 <div class="fl-rec" data-sc>${FLREC.map(r=>`<span class="${FL.rec===r?'on':''}" data-r="${r}">${r}</span>`).join('')}</div>
 ${FL.rec==='附近好物'||FL.rec==='同城交易'?`<div class="fl-note">${I('place','width:13px;height:13px')} ${esc(f.prefs.city)} · ${esc(f.prefs.district)} · 距离按虚构城市估算 <span data-city>切换</span></div>`:''}
 ${L.length?flFall(L):flEmpty('这里暂时没有闲置。',`<div class="lebt"><div class="btn o s" data-all>看看全部</div></div>`)}<div class="more" data-more>${busy.flea?'正在加载…':apiReady()?'加载更多闲置（API 生成）':'已经到底了 · 连接 API 后可以生成更多'}</div><div class="lend"></div></div>${flTabs()}`;
 on(E,'[data-closeapp]',closeApp);flBindTabs(E);flBindFall(E);flBindHomeExtra(E);$$('[data-city]',E).forEach(b=>b.onclick=()=>flCity());on(E,'[data-cart]',flCart);on(E,'[data-srch]',()=>flSearch(''));on(E,'[data-msg]',()=>{FL.tab='msg';refreshLife()});on(E,'[data-pub]',flPublishMenu);
 $$('[data-c]',E).forEach(c=>c.onclick=()=>{FL.cat=c.dataset.c;refreshLife()});$$('[data-r]',E).forEach(c=>c.onclick=()=>{FL.rec=c.dataset.r;refreshLife()});on(E,'[data-all]',()=>{FL.cat='全部闲置';FL.rec='最新发布';refreshLife()});
 $$('[data-ft]',E).forEach(b=>b.onclick=()=>({wanted:flWanted,swap:flSwapPlaza,free:flFreePlaza,coll:flColls,price:()=>flPricePage('')})[b.dataset.ft]());
 on(E,'[data-more]',()=>{if(apiReady())flGenItems(FL.cat!=='全部闲置'&&FL.cat!=='免费赠送'?FL.cat:'');else toast('请先在 设置 → API 中连接')})}
async function flGenItems(cat){const j=await gen('flea',`为 ZOLIE FLEA 二手闲置平台生成 6 条真实感的个人闲置商品。卖家都是虚构的普通人（起自然的中文昵称，不要用真实名人或品牌，品牌名请虚构）。${cat?'都属于分类「'+cat+'」。':'分类从：'+FLC.slice(1,13).join('、')+' 中选。'}成色从：${FLCOND.join('、')} 中选。不涉及违禁品、成人内容或假货。返回 JSON 数组：{"seller":"昵称","bio":"一句卖家简介","title":"标题 20 字内","cat":"分类","brand":"虚构品牌或空","model":"型号或空","price":数字,"orig":原价数字,"cond":"成色","desc":"描述 2-3 句","flaw":"瑕疵或空","acc":"配件或空","pic":"配图名","express":true,"meet":true,"free_ship":false,"urgent":false}`,{max:2400,needRoles:false});
 const a=arr(j,'items');if(!a||!a.length){toast('没有拿到新闲置，可能是网络或接口出错了',2000);return}const f=F(),now=Date.now();let n=0;
 a.slice(0,8).forEach((x,i)=>{const name=str(x.seller,12)||FLBUY[i%FLBUY.length];const sid='s:'+name;const t=str(x.title,40);if(!t||flMod(t+' '+x.desc))return;
  if(!f.people[sid]){const cs=Object.keys(FLCITY);const c=hash(name)%3?'海川市':cs[hash(name)%cs.length];f.people[sid]={id:sid,name,mono:name.slice(0,1),bio:str(x.bio,60),city:c,district:FLCITY[c][hash(name)%FLCITY[c].length],joined:'2025-0'+(1+hash(name)%9),resp:'通常 1 小时内回复',seller:1,gen:1}}
  const pe=f.people[sid];const price=Math.max(1,Math.round(+x.price||50));const it=flNormItem({id:uid(),sid,title:t,cat:FLC.includes(x.cat)?x.cat:(cat||'生活杂货'),brand:str(x.brand,16),model:str(x.model,16),price,orig:Math.max(0,Math.round(+x.orig||0)),cond:FLCOND.includes(x.cond)?x.cond:'轻微使用痕迹',desc:str(x.desc,400),flaw:str(x.flaw,80),acc:str(x.acc,80),pics:[bpic(x.pic,t)],city:pe.city,district:pe.district,ship:{express:x.express!==false,meet:!!x.meet,free:!!x.free_ship,fee:x.free_ship?0:8},tags:x.urgent?['急出']:[],bargain:true,floor:Math.round(price*.85),eta:'48 小时内',ts:now-i*9e5,views:10+hash(t)%200,verify:'ok',gen:1});
  f.items.unshift(it);n++});save();refreshLife();toast('刷到 '+n+' 件新闲置',1300)}

/* ---- categories tab ---- */
function rFlCat(E){const f=F();const pub=flPublic();
 E.innerHTML=`${SB()}<div class="fl-top"><div class="ib" data-closeapp>${I('back')}</div><div class="fl-logo">分类</div><div class="ib" data-srch>${I('search')}</div></div>
 <div class="scroll lsc" data-sc><div class="fl-cgrid">${FLC.slice(1).map(c=>{const L=pub.filter(it=>flMatchCat(it,c));return `<div data-c="${c}"><div class="fl-cgi">${I(FLCI[c])}</div><b>${c}</b><span>${L.length} 件</span></div>`}).join('')}</div>
 <div class="qsec fl-qsec"><b>特色频道</b></div><div class="fl-chan">${[['wanted','Zolie Wanted','求购广场 · 说出你想要的'],['swap','Zolie Swap','以物换物 · 不花钱也能换'],['free','Zolie Free','免费领走 · 送给需要的人'],['coll','Collection','闲置合集 · 主题清单'],['near','Zolie Nearby','附近好物 · 同城面交'],['price','Zolie Price','只看真实成交价'],['drop','Price Drop','收藏的降价和重新上架'],['verify','Verification','验证说明']].map(x=>`<div data-ch="${x[0]}"><b>${x[1]}</b><span>${x[2]}</span></div>`).join('')}</div>
 <div class="qsec fl-qsec"><b>热门品牌</b></div><div class="chips" style="flex-wrap:wrap">${[...new Set(pub.filter(i=>i.brand).map(i=>i.brand))].slice(0,14).map(b=>`<span class="chip" data-b="${esc(b)}">${esc(b)}</span>`).join('')}</div><div class="lend"></div></div>${flTabs()}`;
 on(E,'[data-closeapp]',closeApp);flBindTabs(E);on(E,'[data-srch]',()=>flSearch(''));$$('[data-c]',E).forEach(c=>c.onclick=()=>flSearch('',{cat:c.dataset.c}));$$('[data-b]',E).forEach(c=>c.onclick=()=>flSearch(c.dataset.b));
 $$('[data-ch]',E).forEach(c=>c.onclick=()=>({wanted:flWanted,swap:flSwapPlaza,free:flFreePlaza,coll:flColls,near:()=>flSearch('',{sort:'dist',maxDist:5}),price:()=>flPricePage(''),drop:flDrops,verify:flVerifyInfo})[c.dataset.ch]())}

/* ---- search ---- */
function flDefFilt(){return{min:'',max:'',conds:[],brand:'',region:'',days:0,way:'',free:false,st:'on',barg:false,maxDist:0,cat:'全部闲置'}}
function flFiltN(fl){let n=0;const d=flDefFilt();for(const k in d)if(JSON.stringify(fl[k])!==JSON.stringify(d[k]))n++;return n}
function flSearchRun(q,fl,sort){const f=F();const qs=flNormK(q);let L=f.items.filter(it=>it.st==='on'&&!flBlocked(it.sid));
 if(qs)L=L.filter(it=>flNormK([it.title,it.brand,it.model,it.desc,it.cat,flS(it.sid).name].join(' ')).includes(qs));
 L=L.filter(it=>flMatchCat(it,fl.cat));if(fl.min!=='')L=L.filter(it=>it.price>=+fl.min);if(fl.max!=='')L=L.filter(it=>it.price<=+fl.max);if(fl.conds.length)L=L.filter(it=>fl.conds.includes(it.cond));
 if(fl.brand)L=L.filter(it=>flNormK(it.brand).includes(flNormK(fl.brand)));if(fl.region)L=L.filter(it=>it.district===fl.region||it.city===fl.region);if(fl.days)L=L.filter(it=>Date.now()-it.ts<fl.days*864e5);
 if(fl.way==='express')L=L.filter(it=>it.ship.express);if(fl.way==='meet')L=L.filter(it=>it.ship.meet);if(fl.free)L=L.filter(it=>it.ship.free||it.free);if(fl.st==='on')L=L.filter(it=>flStatus(it)==='on');if(fl.barg)L=L.filter(it=>it.bargain);if(fl.maxDist)L=L.filter(it=>flDist(it)<=fl.maxDist);
 /* 结果去重：同一卖家同名商品只保留最新一条 */
 const seen=new Set();L=L.sort((a,b)=>b.ts-a.ts).filter(it=>{const k=it.sid+'|'+flNormK(it.title);if(seen.has(k))return false;seen.add(k);return true});
 const sc=it=>(qs&&flNormK(it.title).includes(qs)?50:0)+flHot(it)/40;
 if(sort==='new')L.sort((a,b)=>b.ts-a.ts);else if(sort==='pa')L.sort((a,b)=>a.price-b.price);else if(sort==='pd')L.sort((a,b)=>b.price-a.price);else if(sort==='dist')L.sort((a,b)=>flDist(a)-flDist(b));else if(sort==='hot')L.sort((a,b)=>flHot(b)-flHot(a));else L.sort((a,b)=>sc(b)-sc(a));return L}
function flSearch(q0,preset){let q=q0||'';const fl=Object.assign(flDefFilt(),preset||{});let sort=fl.sort||'all';delete fl.sort;let shown=!!(q||preset);
 const doQ=v=>{q=v.trim();shown=true;const f=F();if(q){f.searches=[q,...f.searches.filter(x=>x!==q)].slice(0,15);save()}refreshLife()};
 lifePush(E=>{const f=F();const L=shown?flSearchRun(q,fl,sort):[];const nf=flFiltN(fl);
 E.innerHTML=`${SB()}<div class="fl-shd"><div class="ib" data-back>${I('back')}</div><div class="fl-sin on">${I('search','width:16px;height:16px;stroke:#999')}<input data-q value="${esc(q)}" placeholder="名称 / 品牌 / 型号 / 描述 / 卖家" enterkeyhint="search"></div><div class="fl-sgo" data-go>搜索</div></div>
 ${shown?`<div class="fl-sorts">${[['all','综合'],['new','最新'],['pa','价格↑'],['pd','价格↓'],['dist','距离'],['hot','热度']].map(s=>`<span class="${sort===s[0]?'on':''}" data-so="${s[0]}">${s[1]}</span>`).join('')}<span class="fl-fbtn ${nf?'on':''}" data-filt>${I('sliders','width:14px;height:14px')}筛选${nf?' '+nf:''}</span></div>`:''}
 <div class="scroll lsc" data-sc>${shown?`<div class="fl-rhd">${q?`「${esc(q)}」`:esc(fl.cat)} · ${L.length} 件${q?`<span data-sf>${f.sfav.includes(q)?'已收藏搜索词':'收藏搜索词'}</span>`:''}</div>${L.length?flFall(L):flEmpty('没有找到符合条件的闲置。',`<div class="lebt"><div class="btn o s" data-reset>清除筛选</div>${q?'<div class="btn o s" data-want>发布求购</div>':''}</div>`)}`:
 `${f.searches.length?`<div class="qsec fl-qsec"><b>搜索历史</b><span data-clr>清空</span></div><div class="chips" style="flex-wrap:wrap">${f.searches.map(s=>`<span class="chip" data-h="${esc(s)}">${esc(s)}</span>`).join('')}</div>`:''}
 ${f.sfav.length?`<div class="qsec fl-qsec"><b>收藏的搜索词</b></div><div class="chips" style="flex-wrap:wrap">${f.sfav.map(s=>`<span class="chip" data-h="${esc(s)}">${I('star2','width:11px;height:11px;vertical-align:-1px')} ${esc(s)}</span>`).join('')}</div>`:''}
 <div class="qsec fl-qsec"><b>热门搜索</b></div><div class="fl-hot">${flHotL().map((s,i)=>`<div data-h="${s}"><i>${i+1}</i>${s}</div>`).join('')}</div>`}<div class="lend"></div></div>`;
 bindHead(E);flBindFall(E);const inp=$('[data-q]',E);inp.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)doQ(inp.value)};on(E,'[data-go]',()=>doQ(inp.value));if(!shown)setTimeout(()=>inp.focus(),300);
 $$('[data-h]',E).forEach(c=>c.onclick=()=>doQ(c.dataset.h));on(E,'[data-clr]',()=>{f.searches=[];save();refreshLife()});$$('[data-so]',E).forEach(s=>s.onclick=()=>{sort=s.dataset.so;refreshLife()});
 on(E,'[data-filt]',()=>flFilterSheet(fl,()=>refreshLife()));on(E,'[data-reset]',()=>{Object.assign(fl,flDefFilt());refreshLife()});on(E,'[data-want]',()=>flWantedNew({title:'求 '+q}));
 on(E,'[data-sf]',()=>{if(f.sfav.includes(q))f.sfav=f.sfav.filter(x=>x!==q);else f.sfav.unshift(q);save();refreshLife()})})}
function flFilterSheet(fl,after){const t=JSON.parse(JSON.stringify(fl));const ds=[].concat(...Object.entries(FLCITY).map(([c,a])=>a));
 const s=openSheet(`<div class="sh"><div class="cap">filter</div><div class="ns">筛选</div></div><div class="sc pad24 fl-filt" data-b></div><div class="ft"><div class="btn o" data-r>重置</div><div class="btn d" data-ok>查看结果</div></div>`);
 const paint=()=>{const n=flSearchRun('',Object.assign({},t),'all').length;$('[data-b]',s).innerHTML=`<label>价格区间</label><div class="fl-pr"><input data-min type="number" inputmode="decimal" placeholder="最低价" value="${esc(t.min)}"><span>—</span><input data-max type="number" inputmode="decimal" placeholder="最高价" value="${esc(t.max)}"></div>
 <label>分类</label><div class="chips">${FLC.map(c=>`<span class="chip ${t.cat===c?'on':''}" data-cat="${c}">${c}</span>`).join('')}</div>
 <label>成色</label><div class="chips">${FLCOND.map(c=>`<span class="chip ${t.conds.includes(c)?'on':''}" data-cd="${c}">${c}</span>`).join('')}</div>
 <label>品牌</label><input class="fl-in" data-brand placeholder="输入品牌" value="${esc(t.brand)}">
 <label>所在地</label><div class="chips">${['',...ds].map(c=>`<span class="chip ${t.region===c?'on':''}" data-rg="${c}">${c||'不限'}</span>`).join('')}</div>
 <label>距离</label><div class="chips">${[0,1,3,5,10].map(c=>`<span class="chip ${t.maxDist===c?'on':''}" data-md="${c}">${c?c+'km 内':'不限'}</span>`).join('')}</div>
 <label>发布时间</label><div class="chips">${[[0,'不限'],[1,'24 小时内'],[3,'3 天内'],[7,'7 天内'],[30,'30 天内']].map(c=>`<span class="chip ${t.days===c[0]?'on':''}" data-d="${c[0]}">${c[1]}</span>`).join('')}</div>
 <label>交易方式</label><div class="chips">${[['','不限'],['express','快递'],['meet','面交']].map(c=>`<span class="chip ${t.way===c[0]?'on':''}" data-w="${c[0]}">${c[1]}</span>`).join('')}</div>
 <label>状态</label><div class="chips">${[['on','只看在售'],['all','包含已售 / 已拍下']].map(c=>`<span class="chip ${t.st===c[0]?'on':''}" data-st="${c[0]}">${c[1]}</span>`).join('')}</div>
 <div class="kv" data-fr><span>只看包邮</span>${flSw(t.free)}</div><div class="kv" data-bg><span>只看可议价</span>${flSw(t.barg)}</div><div class="g" style="font-size:12px;padding:12px 0">当前条件约 ${n} 件</div>`;
  const B=$('[data-b]',s);const rd=()=>{t.min=$('[data-min]',B).value;t.max=$('[data-max]',B).value;t.brand=$('[data-brand]',B).value.trim()};
  $$('[data-cat]',B).forEach(c=>c.onclick=()=>{rd();t.cat=c.dataset.cat;paint()});$$('[data-cd]',B).forEach(c=>c.onclick=()=>{rd();const v=c.dataset.cd;t.conds=t.conds.includes(v)?t.conds.filter(x=>x!==v):t.conds.concat(v);paint()});
  $$('[data-rg]',B).forEach(c=>c.onclick=()=>{rd();t.region=c.dataset.rg;paint()});$$('[data-md]',B).forEach(c=>c.onclick=()=>{rd();t.maxDist=+c.dataset.md;paint()});$$('[data-d]',B).forEach(c=>c.onclick=()=>{rd();t.days=+c.dataset.d;paint()});
  $$('[data-w]',B).forEach(c=>c.onclick=()=>{rd();t.way=c.dataset.w;paint()});$$('[data-st]',B).forEach(c=>c.onclick=()=>{rd();t.st=c.dataset.st;paint()});on(B,'[data-fr]',()=>{rd();t.free=!t.free;paint()});on(B,'[data-bg]',()=>{rd();t.barg=!t.barg;paint()});
  ['[data-min]','[data-max]','[data-brand]'].forEach(k=>$(k,B).onchange=()=>{rd();paint()});s._rd=rd};
 paint();$('[data-r]',s).onclick=()=>{Object.assign(t,flDefFilt());paint()};$('[data-ok]',s).onclick=()=>{s._rd();if(t.min!==''&&t.max!==''&&+t.min>+t.max){toast('最低价不能高于最高价');return}Object.assign(fl,t);closeSheet();after()}}
function flSimilar(it){flPage('similar',()=>{const L=F().items.filter(x=>x.id!==it.id&&x.st==='on'&&(x.cat===it.cat||(it.brand&&x.brand===it.brand))).sort((a,b)=>Math.abs(a.price-it.price)-Math.abs(b.price-it.price));return `<div class="pad24"><div class="ns qh1">相似闲置</div><div class="g qsub">和「${esc(it.title)}」同类或同品牌</div></div>${L.length?flFall(L):flEmpty('暂时没有相似的闲置。')}`},flBindFall)}

/* ---- chat helpers ---- */
function flConv(peer,iid){const f=F();const k=peer+'|'+iid;if(!f.chats[k])f.chats[k]={id:k,peer,iid,oid:'',msgs:[],un:0,pin:false,mute:false,ts:Date.now()};return f.chats[k]}
function flMsg(key,m){const c=F().chats[key];if(!c)return;m=Object.assign({id:uid(),ts:Date.now(),read:false},m);c.msgs.push(m);c.ts=m.ts;if(m.from==='them'){c.un=(c.un||0)+(FL.open===key?0:1);c.msgs.forEach(x=>{if(x.from==='me')x.read=true});if(FL.open!==key&&!c.mute)flN('chat',flName(c.peer),m.type==='text'?m.text:m.type==='offer'?'[议价]':'[消息]',key)}save();return m}
function flSys(key,text){if(!key||!F().chats[key])return;flMsg(key,{from:'sys',type:'sys',text})}
function flIsSeller(c){const it=flI(c.iid);return it&&it.sid==='me'}
function flChatWith(iid){const it=flI(iid);if(!it)return;if(it.sid==='me'){toast('这是你自己发布的闲置');return}if(flBlocked(it.sid)){toast('你已拉黑该卖家');return}const c=flConv(it.sid,iid);if(!c.msgs.length){it.chats++;flMsg(c.id,{from:'sys',type:'sys',text:'聊天已关联商品，交易请在平台内完成，资金由平台担保（模拟）'})}flChat(c.id)}
/* seller simulated reply */
function flRuleReply(it,t){const fl=it.floor;if(/便宜|少点|优惠|价格|最低|砍/.test(t))return{text:'诚心要的话可以给你一点优惠，我发个议价邀请给你～',offer:Math.max(fl,Math.round(it.price*.93))};
 if(/照片|图|细节/.test(t))return{text:'好的，补一张细节图。',img:it.pics[1]||it.pics[0]};if(/面交/.test(t))return{text:it.ship.meet?'可以的，我在'+it.district+'附近，工作日晚上或周末都行。':'不好意思，这件只走快递。'};
 if(/发货|快递/.test(t))return{text:'拍下后 '+(it.eta||'24 小时内')+'发货，'+(it.ship.free?'包邮。':'运费 '+it.ship.fee+' 元。')};if(/凭证|发票|票/.test(t))return{text:it.proof?'有购买记录，下单后可以截图给你。':'凭证找不到了，不过东西是自己用的。'};
 if(/想要|购买|还在|在吗/.test(t))return{text:'在的，直接拍下就可以，我看到会尽快处理。'};return{text:['好的～','嗯嗯，有什么想了解的可以继续问我。','东西都是自用的，放心。','可以的。'][hash(t)%4]}}
FLQ.reply=async d=>{const c=F().chats[d.key];const it=c&&flI(c.iid);if(!c||!it)return;const last=c.msgs.filter(m=>m.from==='me').slice(-1)[0];const t=last?(last.text||''):'';let r=flRuleReply(it,t),sim=true;
 if(apiReady()){const j=await gen('fl'+d.key,`你扮演二手平台上的卖家「${flName(it.sid)}」（${flS(it.sid).bio}）。商品：${it.title}，标价 ¥${it.price}，成色 ${it.cond}，${it.desc}。买家 ${S.me.name} 刚说：「${t}」。最近对话：${c.msgs.slice(-6).map(m=>(m.from==='me'?'买家':'卖家')+'：'+(m.text||'['+m.type+']')).join(' / ')}。用一两句自然口语回复（40 字内），不要答应具体的降价数字（价格由议价功能处理），不要引导站外交易。返回 JSON：{"text":"回复"}`,{quiet:true,max:200,needRoles:false});if(j&&j.text){r=Object.assign({},r,{text:str(j.text,120)});sim=false}}
 flMsg(c.id,{from:'them',type:'text',text:r.text,sim});if(r.img)flMsg(c.id,{from:'them',type:'img',img:r.img,sim:true});if(r.offer&&!F().offers.some(o=>o.conv===c.id&&o.st==='pending'))flNewOffer(c,r.offer,'seller');refreshLife()};
/* ---- bargain ---- */
function flNewOffer(c,price,from){const it=flI(c.iid);const o={id:uid(),conv:c.id,iid:c.iid,buyer:it.sid==='me'?c.peer:'me',seller:it.sid,price:r2(price),from,st:'pending',exp:Date.now()+30*6e4,ts:Date.now()};F().offers.unshift(o);
 flMsg(c.id,{from:(from==='buyer')===(o.buyer==='me')?'me':'them',type:'offer',offer:o.id,sim:true});if(o.buyer==='me'&&from==='seller')flN('offer','收到议价邀请',it.title+' · ¥'+z2(price),c.id);
 if(from==='buyer'&&o.buyer==='me')flQ(3500,'offerResp',{id:o.id});if(from==='seller'&&o.buyer!=='me')flQ(4000,'simBuyerOffer',{id:o.id});save();return o}
function flOfferSheet(c){const it=flI(c.iid);if(!it)return;const t=flBargainTip(it);const mine=it.sid==='me';const prev=F().offers.filter(o=>o.conv===c.id);
 const s=openSheet(`<div class="sh"><div class="cap">${mine?'bargain invite':'zolie bargain'}</div><div class="ns">${mine?'发议价邀请':'出个价'}</div></div><div class="sc pad24"><div class="fl-oit"><div class="photo" style="${bg(it.pics[0])}"></div><div><b>${esc(it.title)}</b><span>标价 ¥${z2(it.price)}</span></div></div>
 <div class="fl-oin">¥<input data-p type="number" inputmode="decimal" placeholder="${mine?'给买家的价格':'你的出价'}"></div>
 ${mine?'':`<div class="fl-tip">${I('wand','width:14px;height:14px')} Zolie Bargain 建议出价 ¥${z2(t.sug)} · 成交可能性${t.rate}${t.ref.ok?` · 近期成交中位价 ¥${z2(t.ref.med)}`:' · 成交数据不足'}<span data-use>用这个价</span></div>`}
 <div class="g" style="font-size:12px;line-height:1.7;margin:10px 0">有效期 30 分钟，超时自动失效。对方接受后价格锁定 2 小时，只对${mine?'这位买家':'你'}有效。</div>
 ${prev.length?`<div class="qsec fl-qsec" style="padding:0"><b>议价历史</b></div>${prev.map(o=>`<div class="kv ro"><span>${o.from==='buyer'?'买家出价':'卖家报价'} · ${fmtTime(o.ts)}</span><span>¥${z2(o.price)} · ${FLOST[o.st]}</span></div>`).join('')}`:''}</div>
 <div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>${mine?'发送邀请':'发送出价'}</div></div>`);
 $('[data-x]',s).onclick=closeSheet;on(s,'[data-use]',()=>{$('[data-p]',s).value=t.sug});
 $('[data-ok]',s).onclick=()=>{const p=parseFloat($('[data-p]',s).value);if(!(p>0)){toast('输入一个价格');return}if(p>=it.price&&!mine){toast('出价不低于标价，直接购买就好');return}if(p<it.price*.3){toast('出价太低了，卖家可能不会接受，换个价试试');return}
  F().offers.filter(o=>o.conv===c.id&&o.st==='pending').forEach(o=>o.st='replaced');closeSheet();flNewOffer(c,p,mine?'seller':'buyer');refreshLife()}}
const FLOST={pending:'待回应',accepted:'已接受',rejected:'已拒绝',countered:'已还价',expired:'已失效',replaced:'已重新报价',used:'已下单'};
FLQ.offerResp=d=>{const f=F();const o=f.offers.find(x=>x.id===d.id);if(!o||o.st!=='pending')return;const it=flI(o.iid);if(!it)return;const n=f.offers.filter(x=>x.conv===o.conv&&x.from==='buyer').length;
 if(o.price>=it.floor){o.st='accepted';o.lockUntil=Date.now()+2*36e5;flMsg(o.conv,{from:'them',type:'text',text:'可以，就按 ¥'+z2(o.price)+' 吧，你直接下单。',sim:true});flSys(o.conv,'议价成功 · ¥'+z2(o.price)+' 已为你锁定 2 小时');flN('offer','议价成功',it.title+' · ¥'+z2(o.price),o.conv)}
 else if(o.price>=it.floor*.82&&n<4){o.st='countered';const cp=n>=3?it.floor:Math.max(it.floor,Math.round((o.price+it.price)/2));flMsg(o.conv,{from:'them',type:'text',text:n>=3?'这是最低价了，再低真的不行。':'有点低了，这个价可以吗？',sim:true});flNewOffer(f.chats[o.conv],cp,'seller')}
 else{o.st='rejected';flMsg(o.conv,{from:'them',type:'text',text:'不好意思，这个价格太低了。',sim:true});flN('offer','议价被拒绝',it.title,o.conv)}refreshLife()};
FLQ.simBuyerOffer=d=>{const f=F();const o=f.offers.find(x=>x.id===d.id);if(!o||o.st!=='pending')return;const it=flI(o.iid);if(!it)return;if(o.price<=it.price*.97){o.st='accepted';o.lockUntil=Date.now()+2*36e5;flMsg(o.conv,{from:'them',type:'text',text:'好的，接受这个价，我现在下单。',sim:true});flQ(3000,'simOrder',{iid:it.id,buyer:o.buyer,offer:o.id})}
 else{o.st='rejected';flMsg(o.conv,{from:'them',type:'text',text:'还是有点贵，我再想想。',sim:true})}refreshLife()};
function flOfferAct(o,act){const f=F();const c=f.chats[o.conv];const it=flI(o.iid);if(o.st!=='pending'){toast('这条议价已'+FLOST[o.st]);return}if(Date.now()>o.exp){o.st='expired';save();refreshLife();toast('议价已超时失效');return}
 if(act==='ok'){o.st='accepted';o.lockUntil=Date.now()+2*36e5;flSys(o.conv,'你接受了 ¥'+z2(o.price)+(o.buyer==='me'?' · 价格已锁定 2 小时，仅你可用':''));if(o.buyer!=='me')flQ(3000,'simOrder',{iid:it.id,buyer:o.buyer,offer:o.id});save();refreshLife();if(o.buyer==='me')flCheckout([{iid:o.iid,offer:o.id}])}
 else if(act==='no'){o.st='rejected';flSys(o.conv,'你拒绝了 ¥'+z2(o.price));save();refreshLife()}else{o.st='countered';save();flOfferSheet(c)}}

/* ---- item detail ---- */
function flItem(id){const f=F();const it=flI(id);if(!it){toast('商品不存在或已删除');return}it.views++;f.stat.views[ymd()]=(f.stat.views[ymd()]||0)+(it.sid==='me'?0:0);f.hist=[{id,ts:Date.now()},...f.hist.filter(h=>h.id!==id)].slice(0,60);if(it.sid!=='me')f.visits=[it.sid,...f.visits.filter(x=>x!==it.sid)].slice(0,30);save();let pi=0;
 lifePush(E=>{const it=flI(id);if(!it){pop();return}const s=flS(it.sid);const st=flStatus(it);const mine=it.sid==='me';const fav=f.fav.includes(id);const pr=flPriceRef(it);const others=f.items.filter(x=>x.sid===it.sid&&x.id!==id&&flStatus(x)==='on').slice(0,8);const revs=f.reviews.filter(r=>r.to===it.sid);const rate=flRate(it.sid);
 const acc=f.offers.find(o=>o.iid===id&&o.buyer==='me'&&o.st==='accepted');
 E.innerHTML=subHead('item',`<div class="ib" data-sh>${I('share')}</div><div class="ib" data-mo>${I('more')}</div>`)+`<div class="scroll fl-sc" data-sc><div class="fl-car" data-car>${it.pics.map((p,i)=>`<div class="photo" data-pv="${i}" style="${bg(p)}"></div>`).join('')}</div>${it.pics.length>1?`<div class="fl-dots">${it.pics.map((_,i)=>`<i class="${i===pi?'on':''}"></i>`).join('')}</div>`:''}
 ${it.video?`<div class="fl-vrow" data-vid>${I('play','width:14px;height:14px')} 播放商品视频</div>`:''}
 <div class="pad24"><div class="fl-dpr"><b>${flPriceT(it)}</b>${it.orig>it.price&&it.price>0?`<s>原价 ¥${z2(it.orig)}</s>`:''}${it.dropFrom>it.price?`<u>已降价 ¥${z2(it.dropFrom-it.price)}</u>`:''}${st!=='on'?`<em>${FLST[st]}</em>`:''}</div>
 <div class="fl-dt">${esc(it.title)}</div><div class="fl-tags"><span>${esc(it.cond)}</span>${it.ship.free&&it.price>0?'<span>包邮</span>':''}${it.bargain?'<span>可议价</span>':''}${it.ship.meet?'<span>可面交</span>':''}${it.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>
 <div class="fl-desc">${esc(it.desc||'卖家没有写描述。').replace(/\n/g,'<br>')}</div>
 ${[['瑕疵',it.flaw],['配件',it.acc],['购买时间',it.buyAt],['使用次数',it.uses],['原包装',it.box?'有':''],['购买凭证',it.proof?'有（卖家自述）':''],['保修',it.warranty],['品牌 / 型号',[it.brand,it.model].filter(Boolean).join(' ')],['所在地',it.city+' · '+it.district+(mine?'':' · 约 '+flDistT(it))],['发货方式',[it.ship.express?'快递':'',it.ship.meet?'面交':''].filter(Boolean).join(' / ')],['运费',it.ship.express?(it.ship.free?'包邮':'¥'+z2(it.ship.fee)):'—'],['预计发货',it.eta],['库存',it.qty>1?flAvail(it)+' / '+it.qty:''],['发布时间',fmtFull(it.ts)],['浏览 / 收藏',it.views+' / '+it.favs]].filter(x=>x[1]).map(x=>`<div class="kv ro"><span>${x[0]}</span><span>${esc(x[1])}</span></div>`).join('')}
 <div class="fl-box"><div class="fl-bh">${I('scale','width:15px;height:15px')}<b>Zolie Price</b><span>只统计平台内已完成的成交</span></div>${pr.ok?`<div class="fl-pref"><div><b>¥${z2(pr.med)}</b><span>成交中位价</span></div><div><b>¥${z2(pr.min)}–${z2(pr.max)}</b><span>价格区间</span></div><div><b>${pr.n}</b><span>成交笔数</span></div></div><div class="g fl-small">${pr.demo?`含 ${pr.demo} 笔示例成交数据 · `:''}当前标价${it.price<pr.med*.95?'低于':it.price>pr.med*1.05?'高于':'接近'}参考价</div>`:`<div class="g fl-small">数据不足 · 同款成交少于 3 笔（目前 ${pr.n} 笔），暂不提供参考价</div>`}</div>
 <div class="fl-box"><div class="fl-bh">${I('shield','width:15px;height:15px')}<b>验证状态</b><span data-vfi>验证说明 ›</span></div>${flVfyHTML(it)}<div class="g fl-small">平台审核只检查发布内容和材料是否齐全，不代表鉴定真伪，请自行核实。</div></div>
 <div class="fl-seller" data-seller>${mono(flMono(it.sid),'fl-sav')}<div class="mt"><b>${esc(s.name)}</b><span>${esc(s.bio||'这个人很懒，什么都没写')}</span><span>${esc(s.city)} · ${esc(s.joined)} 加入 · 在售 ${f.items.filter(x=>x.sid===it.sid&&flStatus(x)==='on').length} · 成交 ${flDeals(it.sid)} · 好评率 ${rate}</span></div>${I('fwd','width:14px;height:14px')}</div>
 ${revs.length?`<div class="qsec fl-qsec" style="padding:0"><b>历史评价 ${revs.length}</b></div>${revs.slice(0,2).map(flRevHTML).join('')}`:''}
 ${others.length?`<div class="qsec fl-qsec" style="padding:0"><b>卖家其他在售</b></div><div class="fl-hs">${others.map(x=>`<div data-o="${x.id}"><div class="photo" style="${bg(x.pics[0])}"></div><b>${flPriceT(x)}</b></div>`).join('')}</div>`:''}
 <div class="qsec fl-qsec" style="padding:0"><b>相似闲置</b><span data-sim>更多</span></div></div>${flFall(f.items.filter(x=>x.id!==id&&x.cat===it.cat&&flStatus(x)==='on').slice(0,6))}<div class="lend"></div></div>
 <div class="fl-bar">${mine?`<div class="fl-bi" data-edit>${I('edit')}<span>编辑</span></div><div class="fl-bi" data-off>${I(it.st==='off'?'up':'down2')}<span>${it.st==='off'?'上架':'下架'}</span></div><div class="btn o" data-drop>降价</div><div class="btn d" data-stat>查看数据</div>`:
 `<div class="fl-bi ${fav?'on':''}" data-fav>${I('heart')}<span>${fav?'已收藏':'收藏'}</span></div><div class="fl-bi" data-addc>${I('cart')}<span>购物车</span></div><div class="btn o" data-chat>聊一聊</div>${it.bargain&&st==='on'?'<div class="btn o" data-bar>议价</div>':''}<div class="btn d ${st!=='on'?'dis':''}" data-buy>${st!=='on'?FLST[st]:it.free?'申请领取':it.swap?'申请交换':acc?'¥'+z2(acc.price)+' 购买':'立即购买'}</div>`}</div>`;
 bindHead(E);flBindFall(E);const car=$('[data-car]',E);car.onscroll=()=>{const i=Math.round(car.scrollLeft/car.clientWidth);if(i!==pi){pi=i;$$('.fl-dots i',E).forEach((d,j)=>d.classList.toggle('on',j===i))}};requestAnimationFrame(()=>{car.scrollLeft=pi*car.clientWidth});
 $$('[data-pv]',E).forEach(d=>d.onclick=()=>viewImg(pic(it.pics[+d.dataset.pv])));on(E,'[data-vid]',()=>flVideoPlay(it.video));on(E,'[data-seller]',()=>flSeller(it.sid));on(E,'[data-sh]',()=>flShare(it));on(E,'[data-sim]',()=>flSimilar(it));on(E,'[data-vfi]',()=>flVerifyInfo(it));$$('[data-o]',E).forEach(d=>d.onclick=()=>flItem(d.dataset.o));
 on(E,'[data-mo]',()=>actions(mine?[{t:'编辑',ic:'edit',fn:()=>flPublish(it)},{t:'提交验证材料',ic:'shield',fn:()=>flVerifySubmit(it)},{t:'加入合集',ic:'coll',fn:()=>flAddToColl(it)},{t:'删除',ic:'trash',dz:true,fn:()=>flDelItem(it,true)}]:[{t:'看相似',ic:'grid',fn:()=>flSimilar(it)},{t:'卖家主页',ic:'user',fn:()=>flSeller(it.sid)},{t:'加入合集',ic:'coll',fn:()=>flAddToColl(it)},{t:'加入购买清单',ic:'list',fn:()=>flBuyAdd(it)},{t:'举报',ic:'flag',fn:()=>flReport('商品',it.id)}],it.title));
 on(E,'[data-fav]',()=>{flFav(it);refreshLife()});on(E,'[data-addc]',()=>flAddCart(it));on(E,'[data-chat]',()=>flChatWith(id));on(E,'[data-bar]',()=>{flChatWith(id);setTimeout(()=>flOfferSheet(flConv(it.sid,id)),400)});
 on(E,'[data-buy]',()=>{if(st!=='on'){toast('商品'+FLST[st]+'，不能下单');return}if(it.free){flClaim(it);return}if(it.swap){flSwapReq(it);return}flCheckout([{iid:id,offer:acc?acc.id:''}])});
 on(E,'[data-edit]',()=>flPublish(it));on(E,'[data-off]',()=>flToggleOff(it));on(E,'[data-drop]',()=>flDropPrice(it));on(E,'[data-stat]',()=>flItemStat(it))})}
function flRate(sid){const L=F().reviews.filter(r=>r.to===sid&&r.role==='b2s');if(!L.length)return'暂无';return Math.round(L.filter(r=>r.scores.all>=4).length/L.length*100)+'%'}
function flDeals(sid){return (flS(sid).dealBase||0)+F().orders.filter(o=>o.seller===sid&&o.st==='done').length}
function flRevHTML(r){const sc=r.scores||{};return `<div class="fl-rev">${mono(flMono(r.from),'fl-av')}<div class="mt"><b>${esc(flName(r.from))} ${flStars(sc.all)}${r.demo?'<em>示例</em>':''}</b><span>${esc(r.text||'默认好评')}</span>${(r.pics||[]).length?`<div class="fl-rpics">${r.pics.map(p=>`<div class="photo" style="${bg(p)}"></div>`).join('')}</div>`:''}${r.add?`<span class="g">追加：${esc(r.add)}</span>`:''}${r.reply?`<span class="g">回复：${esc(r.reply)}</span>`:''}<i class="g">${esc(r.title||'')} · ${fmtFull(r.ts)}</i></div></div>`}
function flToggleOff(it){if(it.st==='off'){if(flMod(it.title+' '+it.desc)){toast('内容未通过审核，请编辑后再上架');return}it.st='on';it.ts=Date.now();flN('sys','已重新上架',it.title,it.id);F().drops.forEach(d=>{})}else{if(flReserved(it)){toast('有进行中的订单，暂时不能下架');return}it.st='off';toast('已下架 · 历史订单不受影响',1200)}save();refreshLife()}
function flDropPrice(it){input1('price','新的价格','比如 '+Math.round(it.price*.9),'降价',v=>{const p=parseFloat(v);if(!(p>0)||p>=it.price){toast('新价格要低于当前价格');return false}it.dropFrom=it.price;it.dropTs=Date.now();it.price=r2(p);if(it.floor>p)it.floor=p;save();refreshLife();toast('已降价 · 收藏的人会收到提醒',1400)})}
function flDelItem(it,popAfter){if(flReserved(it)){toast('有进行中的订单，不能删除');return}confirmSheet('delete','删除这件闲置？','删除后买家看不到它，历史订单会保留快照。','删除',()=>{const f=F();f.items=f.items.filter(x=>x!==it);f.fav=f.fav.filter(x=>x!==it.id);f.cart=f.cart.filter(x=>x.id!==it.id);it.pics.forEach(p=>{if(!imgUsed(p))delImg(p)});save();if(popAfter)pop();refreshLife();toast('已删除',900)})}
function flItemStat(it){const f=F();const os=f.orders.filter(o=>o.iid===it.id);const cs=Object.values(f.chats).filter(c=>c.iid===it.id).length;flPage('data',()=>`<div class="pad24"><div class="ns qh1">商品数据</div><div class="g qsub">${esc(it.title)}</div><div class="fl-stat">${[['浏览',it.views],['收藏',it.favs],['咨询',cs],['订单',os.length],['成交',os.filter(o=>o.st==='done').length],['转化率',it.views?(os.filter(o=>o.st==='done').length/it.views*100).toFixed(1)+'%':'0%']].map(x=>`<div><b>${x[1]}</b><span>${x[0]}</span></div>`).join('')}</div></div>`)}

/* ---- seller profile ---- */
function flSeller(sid){if(sid==='me'){flMyItems('on');return}let tab='on';lifePush(E=>{const f=F();const s=flS(sid);const L=f.items.filter(x=>x.sid===sid&&(tab==='on'?flStatus(x)==='on':flStatus(x)==='sold'||flStatus(x)==='locked'));const revs=f.reviews.filter(r=>r.to===sid);const fol=S.L.so&&S.L.so.fol[sid];const blk=flBlocked(sid);
 E.innerHTML=subHead('seller',`<div class="ib" data-mo>${I('more')}</div>`)+`<div class="scroll fl-sc" data-sc><div class="fl-ph">${mono(flMono(sid),'fl-pav')}<div class="ns" style="font-size:22px;margin:10px 0 4px">${esc(s.name)}</div><div class="g" style="font-size:12.5px">${esc(s.city)} · ${esc(s.district)} · ${esc(s.joined)} 加入 · ${esc(s.resp||'')}</div><div class="fl-pbio">${esc(s.bio||'')}</div>
 <div class="fl-stat s4">${[['在售',f.items.filter(x=>x.sid===sid&&flStatus(x)==='on').length],['成交',flDeals(sid)],['好评率',flRate(sid)],['评价',revs.length]].map(x=>`<div><b>${x[1]}</b><span>${x[0]}</span></div>`).join('')}</div>
 <div class="fl-pbt"><div class="btn ${fol?'o':'d'} s" data-fol>${fol?'已关注':'关注'}</div><div class="btn o s" data-rep>举报</div></div></div>
 <div class="fl-sorts c">${[['on','在售'],['sold','已售'],['rev','评价']].map(t=>`<span class="${tab===t[0]?'on':''}" data-t="${t[0]}">${t[1]}</span>`).join('')}</div>
 ${blk?flEmpty('你已拉黑该用户。'):tab==='rev'?`<div class="pad24">${revs.map(flRevHTML).join('')||'<div class="g" style="padding:20px 0">还没有评价。</div>'}</div>`:(L.length?flFall(L):flEmpty('暂时没有。'))}<div class="lend"></div></div>`;
 bindHead(E);flBindFall(E);$$('[data-t]',E).forEach(t=>t.onclick=()=>{tab=t.dataset.t;refreshLife()});on(E,'[data-fol]',()=>{toggleFol(sid);refreshLife()});on(E,'[data-rep]',()=>flReport('用户',sid));
 on(E,'[data-mo]',()=>actions([{t:blk?'解除拉黑':'拉黑',ic:'ban',dz:!blk,fn:()=>{blockK(sid);refreshLife()}},{t:'举报',ic:'flag',fn:()=>flReport('用户',sid)}],s.name))})}

/* ---- publish ---- */
function flPublishMenu(){const f=F();const a=[{t:'发布闲置',ic:'tag',fn:()=>flPublish()},{t:'免费送出',ic:'hand',fn:()=>flPublish(null,{free:1,price:0})},{t:'以物换物',ic:'swap',fn:()=>flSwapPlaza()},{t:'发布求购',ic:'search',fn:()=>flWantedNew()}];if(f.drafts.length)a.push({t:'草稿箱（'+f.drafts.length+'）',ic:'file',fn:()=>flMyItems('draft')});actions(a,'发布')}
function flPublish(edit,preset){const f=F();const D=edit?JSON.parse(JSON.stringify(edit)):Object.assign({id:uid(),sid:'me',title:'',cat:'',brand:'',model:'',desc:'',orig:'',price:'',cond:'几乎全新',buyAt:'',uses:'',flaw:'',acc:'',box:false,proof:false,warranty:'',pics:[],video:'',ship:{express:true,meet:true,free:false,fee:8},bargain:true,qty:1,city:f.prefs.city,district:f.prefs.district,eta:'24 小时内',floor:'',tags:[]},preset||{});
 const rd=E=>{$$('[data-k]',E).forEach(i=>{const k=i.dataset.k;D[k]=i.value})};
 lifePush(E=>{const tip=D.free||D.swapMode?null:flPubTip(D);
 E.innerHTML=subHead(edit?'edit item':'new item',`<div class="ib" data-pv>${I('eye')}</div>`)+`<div class="scroll fl-sc" data-sc><div class="pad24 fl-pub">
 <div class="fl-pics">${D.pics.map((p,i)=>`<div class="photo" data-pi="${i}" style="${bg(p)}">${i===0?'<i>封面</i>':''}</div>`).join('')}${D.pics.length<9?`<div class="fl-add" data-addp>${I('img')}<span>相册</span></div><div class="fl-add" data-cam>${I('camera')}<span>拍照</span></div>`:''}<div class="fl-add ${D.video?'on':''}" data-vid>${I('video')}<span>${D.video?'已添加视频':'视频'}</span></div></div>
 <div class="g fl-small">最多 9 张，第一张是封面。点图片可设封面、调整顺序、裁剪或删除。</div>
 <div class="fld"><label>标题</label><input data-k="title" maxlength="40" value="${esc(D.title)}" placeholder="品牌型号 + 关键信息"></div>
 <div class="fld"><label>描述</label><textarea data-k="desc" rows="4" placeholder="入手渠道、使用情况、转手原因">${esc(D.desc)}</textarea></div>
 <div class="kv" data-cat><span>分类</span><span>${esc(D.cat||'请选择')}</span></div><div class="kv" data-cond><span>成色</span><span>${esc(D.cond)}</span></div>
 <div class="fl-2"><div class="fld"><label>品牌</label><input data-k="brand" value="${esc(D.brand)}" placeholder="选填"></div><div class="fld"><label>型号</label><input data-k="model" value="${esc(D.model)}" placeholder="选填"></div></div>
 <div class="fl-2"><div class="fld"><label>售价 ¥</label><input data-k="price" type="number" inputmode="decimal" value="${esc(D.price)}" ${D.free?'disabled placeholder="免费"':'placeholder="0.00"'}></div><div class="fld"><label>原价 ¥</label><input data-k="orig" type="number" inputmode="decimal" value="${esc(D.orig)}" placeholder="选填"></div></div>
 ${tip?`<div class="fl-tip">${I('scale','width:14px;height:14px')} ${tip.ok?`价格建议：${tip.byCat?'同分类':tip.k?'相似商品':'同款'}近期成交 ¥${z2(tip.min)}–${z2(tip.max)}，中位 ¥${z2(tip.med)}（${tip.n} 笔）`:'Zolie Price：成交数据不足，暂无价格建议'}<span data-pq>查价格</span>${tip.ok?'<span data-pu>用中位价</span>':''}</div>`:''}${D.swapMode||D.swap?`<div class="fld"><label>想换什么</label><input data-k="swap" maxlength="60" value="${esc(D.swap||'')}" placeholder="如：两本小说 / 一副手套"></div>`:''}
 <div class="fl-2"><div class="fld"><label>购买时间</label><input data-k="buyAt" value="${esc(D.buyAt)}" placeholder="如 2025-06"></div><div class="fld"><label>使用次数</label><input data-k="uses" value="${esc(D.uses)}" placeholder="如 10 次"></div></div>
 <div class="fld"><label>瑕疵说明</label><input data-k="flaw" value="${esc(D.flaw)}" placeholder="如实写明，减少纠纷"></div><div class="fld"><label>配件</label><input data-k="acc" value="${esc(D.acc)}" placeholder="充电线、说明书…"></div><div class="fld"><label>保修</label><input data-k="warranty" value="${esc(D.warranty)}" placeholder="选填"></div>
 <div class="kv" data-tg="box"><span>有原包装</span>${flSw(D.box)}</div><div class="kv" data-tg="proof"><span>有购买凭证</span>${flSw(D.proof)}</div>
 <div class="qsec fl-qsec" style="padding:14px 0 4px"><b>交易设置</b></div>
 <div class="kv" data-sp="express"><span>快递</span>${flSw(D.ship.express)}</div><div class="kv" data-sp="meet"><span>面交</span>${flSw(D.ship.meet)}</div>${D.ship.express?`<div class="kv" data-sp="free"><span>包邮</span>${flSw(D.ship.free)}</div>${D.ship.free?'':`<div class="fld"><label>运费 ¥</label><input data-fee type="number" inputmode="decimal" value="${esc(D.ship.fee)}"></div>`}`:''}
 ${D.free?'':`<div class="kv" data-tg="bargain"><span>接受议价</span>${flSw(D.bargain)}</div>${D.bargain?`<div class="fld"><label>最低接受价 ¥（仅自己可见，用于 Zolie Bargain）</label><input data-k="floor" type="number" inputmode="decimal" value="${esc(D.floor)}" placeholder="不填则按售价的 85%"></div>`:''}`}
 <div class="fl-2"><div class="fld"><label>数量</label><input data-k="qty" type="number" inputmode="numeric" value="${esc(D.qty)}"></div><div class="fld"><label>预计发货</label><input data-k="eta" value="${esc(D.eta)}"></div></div>
 <div class="kv" data-reg><span>发货地区</span><span>${esc(D.city)} · ${esc(D.district)}</span></div><div class="kv" data-urg><span>标记为急出</span>${flSw(D.tags.includes('急出'))}</div>
 <div class="g fl-small" style="margin-top:12px">发布前会经过平台关键词审核（模拟）。请勿发布违禁品、假冒商品或成人内容。</div></div><div class="lend"></div></div>
 <div class="fl-bar"><div class="btn o" data-dr>存草稿</div><div class="btn o" data-pv2>预览</div><div class="btn d" data-go>${edit?'保存':'发布'}</div></div>`;
 bindHead(E);$$('[data-k]',E).forEach(i=>i.oninput=()=>{D[i.dataset.k]=i.value});const fee=$('[data-fee]',E);if(fee)fee.oninput=()=>{D.ship.fee=fee.value};
 const re=()=>{rd(E);refreshLife()};on(E,'[data-pq]',()=>{rd(E);flPricePage(D.brand||String(D.title).slice(0,4)||D.cat)});on(E,'[data-pu]',()=>{rd(E);if(tip&&tip.ok){D.price=String(tip.med);refreshLife()}});
 on(E,'[data-addp]',async()=>{rd(E);const ks=await flPickImgs(false);D.pics=D.pics.concat(ks).slice(0,9);refreshLife()});on(E,'[data-cam]',async()=>{rd(E);const ks=await flPickImgs(true);D.pics=D.pics.concat(ks).slice(0,9);refreshLife()});
 on(E,'[data-vid]',async()=>{rd(E);if(D.video){actions([{t:'预览视频',ic:'play',fn:()=>flVideoPlay(D.video)},{t:'移除视频',ic:'trash',dz:true,fn:()=>{D.video='';refreshLife()}}]);return}const k=await flPickVideo();if(k){D.video=k;refreshLife()}});
 $$('[data-pi]',E).forEach(d=>d.onclick=()=>{rd(E);const i=+d.dataset.pi;actions([{t:'预览',ic:'eye',fn:()=>viewImg(pic(D.pics[i]))},{t:'设为封面',ic:'star',fn:()=>{D.pics.unshift(D.pics.splice(i,1)[0]);refreshLife()}},{t:'左移',ic:'back',fn:()=>{if(i>0){[D.pics[i-1],D.pics[i]]=[D.pics[i],D.pics[i-1]];refreshLife()}}},{t:'右移',ic:'fwd',fn:()=>{if(i<D.pics.length-1){[D.pics[i+1],D.pics[i]]=[D.pics[i],D.pics[i+1]];refreshLife()}}},{t:'裁剪 1:1',ic:'cut',fn:async()=>{const k=await cropImg(D.pics[i],1);if(k){D.pics[i]=k;refreshLife()}}},{t:'裁剪 3:4',ic:'cut',fn:async()=>{const k=await cropImg(D.pics[i],.75);if(k){D.pics[i]=k;refreshLife()}}},{t:'删除',ic:'trash',dz:true,fn:()=>{D.pics.splice(i,1);refreshLife()}}],'图片 '+(i+1))});
 on(E,'[data-cat]',()=>{rd(E);actions(FLC.slice(1,13).map(c=>({t:c,ic:FLCI[c],fn:()=>{D.cat=c;refreshLife()}})),'选择分类')});on(E,'[data-cond]',()=>{rd(E);actions(FLCOND.map(c=>({t:c,fn:()=>{D.cond=c;refreshLife()}})),'成色')});
 $$('[data-tg]',E).forEach(r=>r.onclick=()=>{rd(E);D[r.dataset.tg]=!D[r.dataset.tg];refreshLife()});$$('[data-sp]',E).forEach(r=>r.onclick=()=>{rd(E);D.ship[r.dataset.sp]=!D.ship[r.dataset.sp];refreshLife()});
 on(E,'[data-urg]',()=>{rd(E);D.tags=D.tags.includes('急出')?D.tags.filter(t=>t!=='急出'):D.tags.concat('急出');refreshLife()});on(E,'[data-reg]',()=>{rd(E);actions(Object.keys(FLCITY).map(c=>({t:c,fn:()=>actions(FLCITY[c].map(d=>({t:d,fn:()=>{D.city=c;D.district=d;refreshLife()}})),c)})),'发货地区')});
 const prev=()=>{rd(E);if(!D.pics.length){toast('先添加图片');return}const it=flNormItem(Object.assign({},JSON.parse(JSON.stringify(D)),{price:+D.price||0,id:'preview'}));const s=openSheet(`<div class="sh"><div class="cap">preview</div><div class="ns">买家看到的样子</div></div><div class="sc" style="padding:0 60px">${flCard(it)}</div><div class="ft"><div class="btn d" data-x>好的</div></div>`);$('[data-x]',s).onclick=closeSheet};on(E,'[data-pv]',prev);on(E,'[data-pv2]',prev);
 on(E,'[data-dr]',()=>{rd(E);const d=JSON.parse(JSON.stringify(D));d.dts=Date.now();f.drafts=[d,...f.drafts.filter(x=>x.id!==d.id)].slice(0,20);save();toast('已存入草稿箱',1000);pop()});
 on(E,'[data-go]',()=>{rd(E);const err=!D.pics.length?'至少添加一张图片':!String(D.title).trim()?'写一个标题':!D.cat?'选择分类':(D.swapMode||D.swap)&&!String(D.swap||'').trim()?'写一下想换什么':!D.free&&!D.swapMode&&!D.swap&&!(+D.price>0)?'填写售价':!D.ship.express&&!D.ship.meet?'至少选择一种交易方式':(+D.qty<1||+D.qty>99)?'数量在 1–99 之间':(D.bargain&&D.floor!==''&&+D.floor>+D.price)?'最低接受价不能高于售价':'';if(err){toast(err);return}
  const r=flMod(D.title+' '+D.desc+' '+D.brand+' '+D.flaw);const price=D.free?0:r2(+D.price);
  const data={title:str(D.title,40),desc:str(D.desc,1000),cat:D.cat,brand:str(D.brand,20),model:str(D.model,20),price,orig:+D.orig||0,cond:D.cond,buyAt:str(D.buyAt,20),uses:str(D.uses,20),flaw:str(D.flaw,100),acc:str(D.acc,100),warranty:str(D.warranty,40),box:!!D.box,proof:!!D.proof,pics:D.pics.slice(),video:D.video||'',ship:{express:!!D.ship.express,meet:!!D.ship.meet,free:!!D.ship.free,fee:D.ship.free?0:Math.max(0,+D.ship.fee||0)},bargain:!D.free&&!!D.bargain,floor:D.free?0:(D.floor!==''?r2(+D.floor):Math.round(price*.85)),qty:Math.round(+D.qty)||1,city:D.city,district:D.district,eta:D.eta||'24 小时内',tags:D.tags.slice(),free:D.free?1:0,swap:(D.swapMode||D.swap)?str(D.swap,60):''};if(data.swap){data.bargain=false;data.floor=data.price}
  let it=edit?flI(edit.id):null;if(it){if(it.price>data.price&&it.st==='on'){it.dropFrom=it.price;it.dropTs=Date.now()}Object.assign(it,data)}else{it=flNormItem(Object.assign({id:D.id,sid:'me',ts:Date.now(),views:0,favs:0,chats:0},data));f.items.unshift(it)}
  f.drafts=f.drafts.filter(x=>x.id!==D.id);
  if(r&&r.lv===2){it.st='bad';it.badWhy='包含违规词「'+r.w+'」';flN('sys','发布未通过审核',it.title+' · '+it.badWhy,it.id);toast('未通过审核：包含违规内容，请修改',2000)}
  else if(r){it.st='review';flQ(8000,'review',{id:it.id});toast('已提交，平台审核中（模拟）',1500)}else{it.st='on';it.ts=edit?it.ts:Date.now();it.simAt=Date.now()+(it.free||it.swap?15000:25000);toast(edit?'已保存':'发布成功',1000)}
  save();pop();refreshLife();if(!edit)setTimeout(()=>flItem(it.id),350)})})}
FLQ.review=d=>{const it=flI(d.id);if(!it||it.st!=='review')return;it.st='on';it.simAt=Date.now()+25000;flN('sys','审核通过',it.title+' 已上架（平台审核 · 模拟）',it.id)};

/* ---- my items (manage + batch) ---- */
function flMyItems(tab0){let tab=tab0||'on';const sel=new Set();let batch=false;lifePush(E=>{const f=F();const mine=f.items.filter(x=>x.sid==='me');let L;
 if(tab==='draft')L=f.drafts.map(d=>Object.assign(flNormItem(JSON.parse(JSON.stringify(d))),{_draft:1,st:'draft'}));else L=mine.filter(x=>tab==='on'?['on','locked'].includes(flStatus(x)):tab==='off'?['off','review','bad'].includes(flStatus(x)):flStatus(x)==='sold');
 E.innerHTML=subHead('my items',tab==='draft'?'':`<div class="ib" data-bt>${I('checks')}</div>`)+`<div class="fl-sorts c">${[['on','在售'],['off','下架 / 审核'],['sold','已售'],['draft','草稿']].map(t=>`<span class="${tab===t[0]?'on':''}" data-t="${t[0]}">${t[1]}</span>`).join('')}</div><div class="scroll fl-sc" data-sc><div class="pad24">
 ${L.length?L.map(it=>`<div class="fl-row" data-r="${it.id}">${batch?`<span class="fl-ck ${sel.has(it.id)?'on':''}">${I('check','width:12px;height:12px;stroke:#fff')}</span>`:''}<div class="photo" style="${bg(it.pics[0])}"></div><div class="mt"><b>${esc(it.title||'无标题草稿')}</b><span>${flPriceT(it)} · ${FLST[flStatus(it)]}${it.badWhy&&it.st==='bad'?' · '+esc(it.badWhy):''}</span><span class="g">浏览 ${it.views} · 收藏 ${it.favs}</span></div>${batch?'':`<div class="ib" data-m="${it.id}">${I('more')}</div>`}</div>`).join(''):flEmpty('这里还没有闲置。','<div class="lebt"><div class="btn o s" data-new>发布闲置</div></div>')}</div><div class="lend"></div></div>
 ${batch?`<div class="fl-bar"><div class="btn o" data-ba="all">全选</div><div class="btn o" data-ba="off">下架</div><div class="btn o" data-ba="on">上架</div><div class="btn o" data-ba="edit">编辑</div><div class="btn d" data-ba="del">删除</div></div>`:''}`;
 bindHead(E);$$('[data-t]',E).forEach(t=>t.onclick=()=>{tab=t.dataset.t;sel.clear();batch=false;refreshLife()});on(E,'[data-bt]',()=>{batch=!batch;sel.clear();refreshLife()});on(E,'[data-new]',()=>flPublish());
 $$('[data-r]',E).forEach(r=>r.onclick=e=>{const id=r.dataset.r;if(batch){sel.has(id)?sel.delete(id):sel.add(id);refreshLife();return}if(e.target.closest('[data-m]'))return;if(tab==='draft'){const d=f.drafts.find(x=>x.id===id);flPublish(null,d);return}flItem(id)});
 $$('[data-m]',E).forEach(b=>b.onclick=()=>{const id=b.dataset.m;if(tab==='draft'){actions([{t:'继续编辑',ic:'edit',fn:()=>flPublish(null,f.drafts.find(x=>x.id===id))},{t:'删除草稿',ic:'trash',dz:true,fn:()=>{f.drafts=f.drafts.filter(x=>x.id!==id);save();refreshLife()}}]);return}const it=flI(id);actions([{t:'编辑',ic:'edit',fn:()=>flPublish(it)},{t:it.st==='off'?'上架':'下架',ic:'down2',fn:()=>flToggleOff(it)},{t:'降价',ic:'tag',fn:()=>flDropPrice(it)},{t:'查看数据',ic:'chart',fn:()=>flItemStat(it)},{t:'删除',ic:'trash',dz:true,fn:()=>flDelItem(it)}],it.title)});
 $$('[data-ba]',E).forEach(b=>b.onclick=()=>{const a=b.dataset.ba;if(a==='all'){L.forEach(x=>sel.add(x.id));refreshLife();return}if(!sel.size){toast('先选择商品');return}const its=[...sel].map(flI).filter(Boolean);let skip=0;if(a==='edit'){flBatchEdit(its,m=>{sel.clear();batch=false;save();refreshLife();toast('批量编辑完成 · '+m,1300)});return}
  its.forEach(it=>{if(a==='off'){if(flReserved(it))skip++;else it.st='off'}if(a==='on'&&it.st==='off')it.st='on';if(a==='drop'&&it.price>0){it.dropFrom=it.price;it.dropTs=Date.now();it.price=Math.max(1,Math.round(it.price*.9));if(it.floor>it.price)it.floor=it.price}if(a==='del'){if(flReserved(it))skip++;else f.items=f.items.filter(x=>x!==it)}});
  sel.clear();batch=false;save();refreshLife();toast('批量操作完成'+(skip?' · '+skip+' 件有进行中的订单已跳过':''),1500)})})}

/* ---- chat page ---- */
function flChat(key){const f=F();const c=f.chats[key];if(!c)return;c.un=0;FL.open=key;save();let emo=false,quote=null,q='';
 lifePush(E=>{const c=f.chats[key];if(!c){pop();return}const it=flI(c.iid);const mine=it&&it.sid==='me';const peer=c.peer;const blk=flBlocked(peer);const o=c.oid?flO(c.oid):null;const dv=E._dv||'';
 const L=c.msgs.filter(m=>!q||(m.text||'').includes(q));
 E.innerHTML=`${SB()}<div class="hdr"><div class="ib" data-back>${I('back')}</div><div class="c"><b>${esc(flName(peer))}</b>${c.mute?' '+I('mute','width:12px;height:12px'):''}<div class="g" style="font-size:10.5px">${mine?'模拟买家':flS(peer).resp||''}${busy['fl'+key]?' · 正在输入…':''}</div></div><div class="ib" data-m>${I('more')}</div></div>
 ${it?`<div class="fl-cit" data-it>${'<div class="photo" style="'+bg(it.pics[0])+'"></div>'}<div class="mt"><b>${esc(it.title)}</b><span>${flPriceT(it)} · ${FLST[flStatus(it)]}</span></div>${mine?'<div class="btn o s" data-inv>发议价邀请</div>':`${it.bargain&&flStatus(it)==='on'?'<div class="btn o s" data-bar>议价</div>':''}<div class="btn d s" data-buy>购买</div>`}</div>`:''}
 ${o?`<div class="fl-cor" data-or>${I('box','width:14px;height:14px')} 订单 ${esc(o.no)} · ${flOSt(o)}${I('fwd','width:12px;height:12px')}</div>`:''}${q?`<div class="fl-note">搜索「${esc(q)}」· ${L.length} 条 <span data-qx>清除</span></div>`:''}
 <div class="scroll fl-cb" data-sc>${L.map(m=>flMsgHTML(c,m)).join('')}</div>
 ${blk?'<div class="zs-note" style="margin:10px 20px calc(14px + var(--sbot))">你已拉黑对方，无法发送消息。</div>':`${mine?'':`<div class="fl-quick" data-sc>${FLQUICK.map(t=>`<span data-qk="${t}">${t}</span>`).join('')}</div>`}${quote?`<div class="fl-quote">引用：${esc(quote.text||'['+quote.type+']')}<span data-qc>×</span></div>`:''}
 <div class="zs-dmin"><div class="ib" data-plus>${I('plus')}</div><input data-i placeholder="发消息…" enterkeyhint="send" value="${esc(dv)}"><div class="ib" data-emo>${I('smile')}</div><div class="btn d s" data-s>发送</div></div>${emo?`<div class="zs-dmemo">${emoRow()}</div>`:''}`}`;
 const sc=$('.fl-cb',E);sc.scrollTop=1e6;bindHead(E);const inp=$('[data-i]',E);if(inp){inp.oninput=()=>{E._dv=inp.value};if(emo)bindEmo(E,inp)}
 const send=(t,extra)=>{t=String(t||'').trim();if(!t&&!extra)return;if(t){const r=flMod(t);if(r&&r.lv===2){toast('消息包含违规内容，未发送',1600);return}}E._dv='';flMsg(key,Object.assign({from:'me',type:'text',text:t,quote:quote?{text:quote.text||'['+quote.type+']'}:null},extra||{}));quote=null;flAfterSend(c);refreshLife()};
 on(E,'[data-s]',()=>send(inp.value));if(inp)inp.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)send(inp.value)};$$('[data-qk]',E).forEach(b=>b.onclick=()=>send(b.dataset.qk));on(E,'[data-qc]',()=>{quote=null;refreshLife()});on(E,'[data-qx]',()=>{q='';refreshLife()});
 on(E,'[data-emo]',()=>{emo=!emo;refreshLife()});on(E,'[data-it]',e=>{if(e.target.closest('.btn'))return;flItem(c.iid)});on(E,'[data-bar]',()=>flOfferSheet(c));on(E,'[data-inv]',()=>flOfferSheet(c));on(E,'[data-or]',()=>flOrder(o.id));
 on(E,'[data-buy]',()=>{const acc=f.offers.find(x=>x.conv===key&&x.st==='accepted'&&x.buyer==='me');if(flStatus(it)!=='on'){toast('商品'+FLST[flStatus(it)]);return}if(it.free){flClaim(it);return}if(it.swap){flSwapReq(it);return}flCheckout([{iid:it.id,offer:acc?acc.id:''}])});
 on(E,'[data-plus]',()=>actions([{t:'图片',ic:'img',fn:async()=>{const ks=await flPickImgs(false);ks.forEach(k=>flMsg(key,{from:'me',type:'img',img:k}));if(ks.length){flAfterSend(c);refreshLife()}}},{t:'拍照',ic:'camera',fn:async()=>{const ks=await flPickImgs(true);ks.forEach(k=>flMsg(key,{from:'me',type:'img',img:k}));refreshLife()}},{t:'视频',ic:'video',fn:async()=>{const k=await flPickVideo();if(k){flMsg(key,{from:'me',type:'video',vk:k});refreshLife()}}},{t:'语音',ic:'mic',fn:()=>flVoice(key)},{t:'商品卡',ic:'tag',fn:()=>{const its=mine?f.items.filter(x=>x.sid==='me'&&x.st==='on'):f.items.filter(x=>x.sid===peer&&x.st==='on');actions(its.slice(0,12).map(x=>({t:x.title,ic:'tag',fn:()=>{flMsg(key,{from:'me',type:'item',iid:x.id});refreshLife()}})),'发送商品卡')}},{t:'订单卡',ic:'box',fn:()=>{const os=f.orders.filter(x=>x.iid===c.iid&&(x.buyer===peer||x.seller===peer));if(!os.length){toast('还没有相关订单');return}actions(os.map(x=>({t:x.no+' · '+flOSt(x),ic:'box',fn:()=>{flMsg(key,{from:'me',type:'order',oid:x.id});refreshLife()}})),'发送订单卡')}}]));
 on(E,'[data-m]',()=>actions([{t:'搜索聊天记录',ic:'search',fn:()=>input1('search','搜索','关键词','搜索',v=>{q=v.trim();refreshLife()})},{t:c.pin?'取消置顶':'置顶聊天',ic:'pin',fn:()=>{c.pin=!c.pin;save();refreshLife()}},{t:c.mute?'关闭免打扰':'消息免打扰',ic:'mute',fn:()=>{c.mute=!c.mute;save();refreshLife()}},{t:'对方主页',ic:'user',fn:()=>flSeller(peer)},{t:blk?'解除拉黑':'拉黑',ic:'ban',dz:!blk,fn:()=>{blockK(peer);refreshLife()}},{t:'举报',ic:'flag',fn:()=>flReport('用户',peer)},{t:'删除聊天',ic:'trash',dz:true,fn:()=>confirmSheet('delete','删除这个聊天？','只删除你这边的记录。','删除',()=>{delete f.chats[key];save();pop();refreshLife()})}],flName(peer)));
 $$('[data-oa]',E).forEach(b=>b.onclick=()=>{const [id,a]=b.dataset.oa.split(':');const x=f.offers.find(z=>z.id===id);if(x)flOfferAct(x,a)});$$('[data-obuy]',E).forEach(b=>b.onclick=()=>{const x=f.offers.find(z=>z.id===b.dataset.obuy);if(x&&x.st==='accepted')flCheckout([{iid:x.iid,offer:x.id}])});
 $$('[data-img]',E).forEach(d=>d.onclick=()=>viewImg(pic(d.dataset.img)));$$('[data-vk]',E).forEach(d=>d.onclick=()=>flVideoPlay(d.dataset.vk));$$('[data-au]',E).forEach(d=>d.onclick=async()=>{const k2=d.dataset.au;if(!k2){toast('模拟语音',900);return}const u=await murl(k2);if(u)new Audio(u).play().catch(()=>toast('无法播放'))});
 $$('[data-ci]',E).forEach(d=>d.onclick=()=>flItem(d.dataset.ci));$$('[data-co]',E).forEach(d=>d.onclick=()=>flOrder(d.dataset.co));
 $$('.fl-msg',E).forEach(r=>{const m=c.msgs.find(x=>x.id===r.dataset.id);if(!m||m.type==='sys')return;longPress(r,()=>{const a=[];if(m.type==='text'&&!m.rc)a.push({t:'复制',ic:'copy',fn:()=>{navigator.clipboard&&navigator.clipboard.writeText(m.text).catch(()=>{});toast('已复制',800)}});if(!m.rc)a.push({t:'引用',ic:'quote',fn:()=>{quote=m;refreshLife()}});if(m.from==='me'&&!m.rc&&Date.now()-m.ts<120000&&m.type!=='offer')a.push({t:'撤回',ic:'undo',fn:()=>{m.rc=1;save();refreshLife()}});a.push({t:'删除',ic:'trash',dz:true,fn:()=>{c.msgs=c.msgs.filter(x=>x!==m);save();refreshLife()}});actions(a)})})},{onpop:()=>{FL.open=null}})}
function flMsgHTML(c,m){if(m.type==='sys')return `<div class="fl-sys">${esc(m.text)}</div>`;const me=m.from==='me';const f=F();let b;
 if(m.rc)b=`<div class="g fl-rc">${me?'你':'对方'}撤回了一条消息</div>`;
 else if(m.type==='img')b=`<div class="photo fl-mimg" data-img="${esc(m.img)}" style="${bg(m.img)}"></div>`;
 else if(m.type==='video')b=`<div class="fl-bub fl-mv" data-vk="${esc(m.vk)}">${I('play','width:14px;height:14px')} 视频</div>`;
 else if(m.type==='voice')b=`<div class="fl-bub" data-au="${esc(m.au||'')}">${I('speaker','width:14px;height:14px')} ${m.dur}″${m.au?'':' <s>模拟</s>'}</div>`;
 else if(m.type==='item'){const it=flI(m.iid);b=it?`<div class="fl-mcard" data-ci="${it.id}"><div class="photo" style="${bg(it.pics[0])}"></div><div><b>${esc(it.title)}</b><span>${flPriceT(it)} · 商品</span></div></div>`:'<div class="fl-bub g">商品已删除</div>'}
 else if(m.type==='order'){const o=flO(m.oid);b=o?`<div class="fl-mcard" data-co="${o.id}"><div class="photo" style="${bg(o.snap.pic)}"></div><div><b>${esc(o.snap.title)}</b><span>订单 · ¥${z2(o.total)} · ${flOSt(o)}</span></div></div>`:''}
 else if(m.type==='offer'){const o=f.offers.find(x=>x.id===m.offer);if(!o)return'';const toMe=(o.from==='buyer')!==(o.buyer==='me');const left=Math.max(0,Math.ceil((o.exp-Date.now())/6e4));
  b=`<div class="fl-offer"><div class="cap">${o.from==='buyer'?'买家出价':'卖家议价邀请'}</div><b>¥${z2(o.price)}</b><span>${FLOST[o.st]}${o.st==='pending'?' · 剩 '+left+' 分钟':''}${o.st==='accepted'&&o.buyer==='me'&&!o.oid?' · 价格锁定中':''}</span>
  ${o.st==='pending'&&toMe?`<div class="fl-oact"><span data-oa="${o.id}:no">拒绝</span><span data-oa="${o.id}:re">再议</span><span class="d" data-oa="${o.id}:ok">接受</span></div>`:''}${o.st==='accepted'&&o.buyer==='me'&&!o.oid?`<div class="fl-oact"><span class="d" data-obuy="${o.id}">按 ¥${z2(o.price)} 下单</span></div>`:''}</div>`}
 else b=`<div class="fl-bub">${m.quote?`<i class="fl-mq">${esc(m.quote.text)}</i>`:''}${esc(m.text)}</div>`;
 return `<div class="fl-msg ${me?'r':''}" data-id="${m.id}">${me?'':mono(flMono(c.peer),'fl-mav')}<div class="fl-mw">${b}<div class="fl-mt">${hm(m.ts)}${me?(m.read?' · 已读':' · 未读'):''}${m.sim?' · 模拟':''}</div></div></div>`}
function flAfterSend(c){const it=flI(c.iid);if(!it)return;if(it.sid==='me'){flQ(5000,'simBuyerChat',{key:c.id});return}if(!F().q.some(e=>e.type==='reply'&&e.d.key===c.id))flQ(3000+Math.random()*2500,'reply',{key:c.id})}
function flVoice(key){const can=navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder;let rec=null,ch=[],t0=0,stream=null,tm=null;
 const s=openSheet(`<div class="sh"><div class="cap">voice${can?'':' · 模拟'}</div><div class="ns">语音消息</div></div><div class="pad24" style="text-align:center"><div class="zs-vrec" data-r>${I('mic','width:30px;height:30px')}</div><div class="g" data-t style="margin-top:12px;font-size:13px">${can?'轻点开始录音，再点一次发送':'这个浏览器不能录音，将发送模拟语音'}</div></div><div class="ft"><div class="btn o" data-x>取消</div></div>`,{onclose:()=>{clearInterval(tm);if(stream)stream.getTracks().forEach(t=>t.stop())}});
 $('[data-x]',s).onclick=()=>{if(rec&&rec.state!=='inactive'){rec.onstop=null;rec.stop()}closeSheet()};
 $('[data-r]',s).onclick=async()=>{const fin=(dur,au)=>{closeSheet();flMsg(key,{from:'me',type:'voice',dur,au:au||''});refreshLife()};if(!can){fin(4);return}if(rec){rec.stop();return}
  try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){$('[data-t]',s).textContent='没有麦克风权限，已改为模拟语音';setTimeout(()=>fin(3),800);return}
  rec=new MediaRecorder(stream);rec.ondataavailable=e=>{if(e.data.size)ch.push(e.data)};rec.onstop=async()=>{const dur=Math.max(1,Math.round((Date.now()-t0)/1000));const k='fa'+uid();const ok=await VDB.put(k,new Blob(ch,{type:rec.mimeType||'audio/mp4'}));fin(dur,ok?k:'')};t0=Date.now();rec.start();$('[data-r]',s).classList.add('on');tm=setInterval(()=>{const n=Math.round((Date.now()-t0)/1000);$('[data-t]',s).textContent='录音中 '+n+'″ · 再点一次发送';if(n>=60)rec.stop()},300)}}

/* ---- simulated buyers (for the user's own listings) ---- */
function flSimBuyerTick(){const f=F();if(f.prefs.rest)return false;const now=Date.now();let ch=false;
 f.items.filter(it=>it.sid==='me'&&it.st==='on'&&!it.free&&!it.swap&&it.simAt&&now>it.simAt&&flAvail(it)>0).forEach(it=>{it.simN=(it.simN||0)+1;it.simAt=it.simN>=3?0:now+(90+Math.random()*120)*1000;it.views+=3+Math.floor(Math.random()*12);
  const b='s:'+FLBUY[hash(it.id+it.simN)%FLBUY.length];if(it.simN===1)FLQ.simBuyerChat({iid:it.id,buyer:b,first:1});else if(it.simN===2){it.favs++;if(it.bargain)flNewOffer(flConv(b,it.id),Math.round(it.price*.85),'buyer');else FLQ.simBuyerChat({iid:it.id,buyer:b,first:1})}else FLQ.simOrder({iid:it.id,buyer:b});ch=true});return ch}
FLQ.simBuyerChat=d=>{const f=F();let c=d.key?f.chats[d.key]:flConv(d.buyer,d.iid);if(!c)return;const it=flI(c.iid);if(!it)return;
 const t=d.first?['你好，这个还在吗？','请问可以面交吗？','成色怎么样，有没有明显划痕？','能便宜一点吗？'][hash(c.id)%4]:['好的，谢谢','明白了，我考虑一下','可以的','那我直接拍了'][hash(c.id+c.msgs.length)%4];
 if(d.first)it.chats++;flMsg(c.id,{from:'them',type:'text',text:t,sim:true});if(d.first&&f.prefs.autoReply)flMsg(c.id,{from:'me',type:'text',text:f.prefs.autoReply,auto:1});
 if(c.msgs.filter(m=>m.from==='them').length>=3&&!f.orders.some(o=>o.iid===it.id&&o.buyer===c.peer)&&flAvail(it)>0)flQ(6000,'simOrder',{iid:it.id,buyer:c.peer});refreshLife()};
FLQ.simOrder=d=>{const f=F();const it=flI(d.iid);if(!it||it.sid!=='me'||flStatus(it)!=='on')return;const off=d.offer?f.offers.find(o=>o.id===d.offer):null;const price=off?off.price:it.price;const meet=it.ship.meet&&(!it.ship.express||hash(d.buyer)%3===0);const fee=meet||it.ship.free?0:it.ship.fee;
 const o=flMkOrder(it,{buyer:d.buyer,price,fee,disc:0,method:meet?'meet':'express',addr:{name:flName(d.buyer),phone:'138****'+String(1000+hash(d.buyer)%9000),addr:flS(d.buyer).city+flS(d.buyer).district+' · 模拟地址'},note:'',offer:off?off.id:''});if(off){off.st='used';off.oid=o.id}
 o.log.push({t:'模拟买家已下单',ts:Date.now()});flQ(4000,'simPay',{oid:o.id});flN('trade','模拟买家下单了',it.title+' · ¥'+z2(o.total),o.id);const c=flConv(d.buyer,it.id);c.oid=o.id;flMsg(c.id,{from:'them',type:'order',oid:o.id,sim:true})};
FLQ.simPay=d=>{const o=flO(d.oid);if(!o||o.st!=='unpaid')return;flPaid(o);o.log.push({t:'模拟买家已付款，资金由平台担保（模拟）',ts:Date.now()});flN('trade','买家已付款，请'+(o.method==='meet'?'约定面交':'尽快发货'),o.snap.title,o.id)};
FLQ.simConfirm=d=>{const o=flO(d.oid);if(!o||!['shipped','meet'].includes(o.st))return;flDone(o,o.method==='meet'?'模拟买家确认面交完成':'模拟买家确认收货')};

/* ---- cart ---- */
function flAddCart(it){const f=F();if(it.sid==='me'){toast('不能购买自己的闲置');return}if(flStatus(it)!=='on'){toast('商品'+FLST[flStatus(it)]);return}if(f.cart.some(c=>c.id===it.id)){toast('已经在购物车里了',900);return}f.cart.unshift({id:it.id,price0:it.price,sel:true,ts:Date.now()});save();refreshLife();toast('已加入购物车',900)}
function flCart(){lifePush(E=>{const f=F();f.cart=f.cart.filter(c=>flI(c.id));const L=f.cart.map(c=>({c,it:flI(c.id)}));const ok=x=>flStatus(x.it)==='on';const sel=L.filter(x=>x.c.sel&&ok(x));const tot=sel.reduce((n,x)=>n+x.it.price,0);
 E.innerHTML=subHead('cart',L.length?`<div class="ib" data-clr>${I('trash')}</div>`:'')+`<div class="scroll fl-sc" data-sc><div class="pad24"><div class="ns qh1">购物车</div><div class="g qsub">二手单件商品，下单时会再次检查是否在售</div>
 ${L.length?L.map(({c,it})=>{const s=flStatus(it);const ch=it.price!==c.price0;return `<div class="fl-row ${s!=='on'?'dim':''}" data-r="${it.id}"><span class="fl-ck ${c.sel&&s==='on'?'on':''}" data-ck>${I('check','width:12px;height:12px;stroke:#fff')}</span><div class="photo" style="${bg(it.pics[0])}"></div><div class="mt"><b>${esc(it.title)}</b><span>${flPriceT(it)}${ch?` · <i class="fl-chg">${it.price<c.price0?'已降价 ¥'+z2(c.price0-it.price):'价格已变动'}</i>`:''}</span><span class="g">${esc(flName(it.sid))} · ${s==='on'?'在售':FLST[s]+' · 不可购买'}</span></div><div class="ib" data-m>${I('more')}</div></div>`}).join(''):flEmpty('购物车是空的。')}</div><div class="lend"></div></div>
 ${L.length?`<div class="fl-bar"><div class="fl-tot">合计 <b>¥${z2(tot)}</b><span>${sel.length} 件 · 运费结算时计算</span></div><div class="btn d" data-go>去结算</div></div>`:''}`;
 bindHead(E);on(E,'[data-clr]',()=>confirmSheet('clear','清空失效商品？','已售出、已下架的商品会被移除。','清空',()=>{f.cart=f.cart.filter(c=>flStatus(flI(c.id))==='on');save();refreshLife()}));
 $$('[data-r]',E).forEach(r=>{const x=L.find(y=>y.it.id===r.dataset.r);r.onclick=e=>{if(e.target.closest('[data-ck]')){if(!ok(x)){toast('这件不能购买了');return}x.c.sel=!x.c.sel;save();refreshLife();return}if(e.target.closest('[data-m]')){actions([{t:'移入收藏',ic:'heart',fn:()=>{if(!f.fav.includes(x.it.id))flFav(x.it);f.cart=f.cart.filter(c=>c!==x.c);save();refreshLife()}},{t:'删除',ic:'trash',dz:true,fn:()=>{f.cart=f.cart.filter(c=>c!==x.c);save();refreshLife()}}]);return}flItem(x.it.id)}});
 on(E,'[data-go]',()=>{if(!sel.length){toast('选择要结算的商品');return}flCheckout(sel.map(x=>({iid:x.it.id,offer:''})))})})}

/* ---- checkout & pay ---- */
function flCheckout(list){const f=F();const rows=list.map(x=>{const it=flI(x.iid);const off=x.offer?f.offers.find(o=>o.id===x.offer&&o.st==='accepted'&&o.buyer==='me'):null;return{it,off,method:it&&(it.ship.express?'express':'meet')}}).filter(r=>r.it);let note='',cp='';
 if(!rows.length)return;lifePush(E=>{const a=curAddr();const sum=rows.map(r=>{const price=r.off?r.off.price:r.it.price;const fee=r.method==='meet'||r.it.ship.free?0:r.it.ship.fee;return{price,fee}});const sub=sum.reduce((n,x)=>n+x.price+x.fee,0);const cps=f.coupons.filter(c=>!c.used&&c.exp>Date.now());const C=cps.find(c=>c.id===cp);const disc=C&&sub>=C.min?C.amt:0;const tot=r2(Math.max(0,sub-disc));
 E.innerHTML=subHead('checkout')+`<div class="scroll fl-sc" data-sc><div class="pad24"><div class="ns qh1">确认订单</div>
 <div class="fl-addr" data-addr>${I('place','width:16px;height:16px')}<div class="mt">${a?`<b>${esc(a.addr)}</b><span>${esc(a.name)} ${esc(a.phone||'未填电话')}</span>`:'<b>添加收货地址</b><span>快递订单需要地址和联系人</span>'}</div>${I('fwd','width:14px;height:14px')}</div>
 ${rows.map((r,i)=>`<div class="fl-cki"><div class="fl-row"><div class="photo" style="${bg(r.it.pics[0])}"></div><div class="mt"><b>${esc(r.it.title)}</b><span>${esc(flName(r.it.sid))} · ${esc(r.it.cond)}</span><span>¥${z2(sum[i].price)}${r.off?' · 议价锁定价':''}${r.off||r.it.price===sum[i].price?'':''}</span></div></div>
 <div class="chips" style="padding:6px 0">${r.it.ship.express?`<span class="chip ${r.method==='express'?'on':''}" data-me="${i}:express">快递 ${r.it.ship.free?'包邮':'¥'+z2(r.it.ship.fee)}</span>`:''}${r.it.ship.meet?`<span class="chip ${r.method==='meet'?'on':''}" data-me="${i}:meet">同城面交</span>`:''}</div></div>`).join('')}
 <div class="kv" data-cp><span>优惠券（模拟）</span><span>${C?esc(C.t)+(disc?' -¥'+z2(disc):' · 未满 ¥'+C.min):cps.length?cps.length+' 张可用':'无'}</span></div>
 <div class="fld"><label>备注</label><input data-note value="${esc(note)}" placeholder="给卖家留言（选填）"></div>
 <div class="kv ro"><span>商品金额</span><span>¥${z2(sum.reduce((n,x)=>n+x.price,0))}</span></div><div class="kv ro"><span>运费</span><span>¥${z2(sum.reduce((n,x)=>n+x.fee,0))}</span></div>${disc?`<div class="kv ro"><span>优惠</span><span>-¥${z2(disc)}</span></div>`:''}
 <div class="fl-esc">${I('shield','width:14px;height:14px')} 资金由平台担保（模拟）：付款后钱暂存在平台，确认收货后才会给卖家。全程为模拟支付，不涉及真实资金。</div></div><div class="lend"></div></div>
 <div class="fl-bar"><div class="fl-tot">实付 <b>¥${z2(tot)}</b><span>${rows.length} 件</span></div><div class="btn d" data-go>提交订单</div></div>`;
 bindHead(E);const ni=$('[data-note]',E);ni.oninput=()=>{note=ni.value};on(E,'[data-addr]',()=>addrPicker(()=>refreshLife()));
 $$('[data-me]',E).forEach(b=>b.onclick=()=>{const [i,m]=b.dataset.me.split(':');rows[+i].method=m;refreshLife()});
 on(E,'[data-cp]',()=>actions([{t:'不使用优惠券',fn:()=>{cp='';refreshLife()}}].concat(cps.map(c=>({t:c.t+' · 满 '+c.min+' 减 '+c.amt,ic:'ticket',fn:()=>{cp=c.id;refreshLife()}}))),'选择优惠券'));
 on(E,'[data-go]',()=>{if(E._busy)return;const needA=rows.some(r=>r.method==='express');if(needA&&!a){toast('请先添加收货地址');addrPicker(()=>refreshLife());return}if(needA&&!/^1\d{10}$/.test(a.phone||'')){toast('请在地址里填写 11 位联系电话');addrEdit(a,()=>refreshLife());return}
  for(const r of rows){if(r.it.sid==='me'){toast('不能购买自己的闲置');return}if(flStatus(r.it)!=='on'){toast('「'+r.it.title+'」'+FLST[flStatus(r.it)]+'，请移除后再下单');return}if(r.it.st==='off'){toast('商品已下架');return}if(r.off&&(r.off.st!=='accepted'||Date.now()>r.off.lockUntil)){toast('议价锁定已失效，请重新议价');return}}
  E._busy=1;const meA=a||{name:S.me.name,phone:'',addr:''};let dleft=disc;
  const os=rows.map((r,i)=>{const d=Math.min(dleft,sum[i].price+sum[i].fee);dleft-=d;const o=flMkOrder(r.it,{buyer:'me',price:sum[i].price,fee:sum[i].fee,disc:d,method:r.method,addr:{name:meA.name,phone:meA.phone,addr:r.method==='meet'?'同城面交':meA.addr},note:str(note,100),offer:r.off?r.off.id:'',coupon:i===0&&C?C.id:''});if(r.off){r.off.st='used';r.off.oid=o.id}f.cart=f.cart.filter(c=>c.id!==r.it.id);return o});
  if(C&&disc)C.used=true;save();pop();flPay(os)})})}
function flMkOrder(it,x){const f=F();const now=Date.now();const o=Object.assign({id:uid(),no:ordNo('FL'),iid:it.id,seller:it.sid,snap:{title:it.title,pic:it.pics[0],price:it.price,cond:it.cond,cat:it.cat,brand:it.brand,model:it.model,desc:str(it.desc,200),sellerName:flName(it.sid)},st:'unpaid',escrow:'none',ts:now,payBy:now+f.prefs.payMins*6e4,log:[{t:'订单已创建，商品已为你锁定 '+f.prefs.payMins+' 分钟',ts:now}],trace:[],ship:null,meet:null,rev:{}},x);o.total=r2(o.price+o.fee-(o.disc||0));f.orders.unshift(o);save();return o}
function flPay(os){os=os.filter(o=>o.st==='unpaid');if(!os.length){toast('没有待支付的订单');return}const tot=r2(os.reduce((n,o)=>n+o.total,0));
 payBox(tot,'ZOLIE FLEA · '+(os.length>1?os.length+' 件闲置':os[0].snap.title),ok=>{if(!ok){toast('订单已保留，请在 '+F().prefs.payMins+' 分钟内支付',1600);flOrder(os[0].id);return}
  const live=os.filter(o=>o.st==='unpaid'&&Date.now()<=o.payBy);if(live.length!==os.length){toast('部分订单已超时取消，请重新下单',1800);if(!live.length)return}const t2=r2(live.reduce((n,o)=>n+o.total,0));
  if(!pay(t2,{title:'ZOLIE FLEA',sub:'闲置担保支付（模拟）',mono:'闲'}))return;live.forEach(o=>{flPaid(o);o.log.push({t:'支付成功 ¥'+z2(o.total)+' · 资金由平台担保（模拟）',ts:Date.now()});if(o.method==='express')flQ(8000,'ship',{oid:o.id});else flQ(5000,'meetOk',{oid:o.id})});save();
  flPayResult(live,t2)})}
function flPaid(o){o.st=o.method==='meet'?'meet':'paid';o.escrow='held';o.paidAt=Date.now();const c=F().chats[o.seller+'|'+o.iid];if(c){c.oid=o.id}flN('trade',o.buyer==='me'?'支付成功':'买家已付款',o.snap.title,o.id)}
function flPayResult(os,t){const ok=os.every(o=>o.escrow==='held'&&o.paidAt);const tx=S.L.wallet.tx[0];const s=openSheet(`<div style="padding:22px 24px 6px;text-align:center"><div class="fl-okc">${I(ok?'check':'x','width:28px;height:28px')}</div><div class="ns" style="font-size:22px;margin:12px 0 6px">${ok?'支付成功':'支付异常'}</div><div class="g" style="font-size:13px;line-height:1.7">¥${z2(t)} · 资金由平台担保（模拟）<br>${tx?'交易记录已写入钱包 · '+tsFull(tx.ts):''}<br>确认收货后才会打款给卖家</div></div><div class="ft"><div class="btn o" data-x>继续逛逛</div><div class="btn d" data-o>查看订单</div></div>`);
 $('[data-x]',s).onclick=closeSheet;$('[data-o]',s).onclick=()=>{closeSheet();flOrder(os[0].id)}}

/* ---- seller side events ---- */
FLQ.ship=d=>{const o=flO(d.oid);if(!o||o.st!=='paid')return;const co=FLCO[hash(o.id)%FLCO.length];o.ship={co,no:'ZL'+String(Date.now()).slice(-10),ts:Date.now(),proof:''};o.st='shipped';o.log.push({t:'卖家已发货（模拟）· '+co,ts:Date.now()});flN('trade','卖家已发货',o.snap.title+' · '+co,o.id);flTraceStart(o)};
function flTraceStart(o){o.trace=[{t:'已揽收 · '+o.ship.co+'已收取快件',ts:Date.now()}];[1,2,3,4].forEach(i=>flQ(i*15000,'trace',{oid:o.id,i}))}
const FLTR=['','运输中 · 快件已发往转运中心','到达 · 快件已到达你所在城市','派送中 · 快递员正在派送','已签收 · 快件已签收，请确认收货'];
FLQ.trace=d=>{const o=flO(d.oid);if(!o||o.st!=='shipped'||o.trace.length>d.i)return;o.trace.unshift({t:FLTR[d.i],ts:Date.now()});if(d.i===4){o.signed=Date.now();o.autoAt=Date.now()+10*6e4;if(o.buyer==='me')flN('trade','快件已签收','请确认收货：'+o.snap.title,o.id);else flQ(12000,'simConfirm',{oid:o.id})}else if(o.buyer==='me'&&d.i===3)flN('trade','派送中',o.snap.title,o.id)};
FLQ.meetOk=d=>{const o=flO(d.oid);if(!o||o.st!=='meet')return;const it=flI(o.iid);o.meet=o.meet||{place:(it?it.district:'')+' 地铁站 A 口',time:'明天 19:00',bOk:false,sOk:true};o.meet.sOk=true;o.log.push({t:'卖家已确认面交：'+o.meet.place+' · '+o.meet.time+'（模拟）',ts:Date.now()});flN('trade','卖家确认了面交',o.meet.place+' · '+o.meet.time,o.id)};
function flDone(o,why){const f=F();if(o.st==='done')return;const net=r2(o.total-(o.refunded||0));o.st='done';o.doneAt=Date.now();o.escrow='released';o.log.push({t:why+' · 平台已将 ¥'+z2(net)+' 打款给卖家（模拟）',ts:Date.now()});
 if(o.seller==='me'){S.L.wallet.bal=r2(S.L.wallet.bal+net);walletTx({title:'ZOLIE FLEA 收入',sub:o.snap.title,amt:net,mono:'闲'})}
 f.deals.push({id:uid(),cat:o.snap.cat,brand:o.snap.brand,model:o.snap.model,title:o.snap.title,cond:o.snap.cond,price:o.price,ts:Date.now(),demo:0,oid:o.id});
 flN('trade',o.seller==='me'?'交易完成，货款已到账':'交易完成',o.snap.title+' · 快去评价吧',o.id);flQ(8000,'simReview',{oid:o.id})}
FLQ.simReview=d=>{const f=F();const o=flO(d.oid);if(!o||o.st!=='done')return;const peer=o.buyer==='me'?o.seller:o.buyer;if(f.reviews.some(r=>r.oid===o.id&&r.from===peer))return;
 const r=o.buyer==='me'?{role:'s2b',scores:{comm:5,coop:5,conf:5,all:5},text:'买家很爽快，沟通顺畅。'}:{role:'b2s',scores:{desc:5,pack:5,ship:5,att:5,all:5},text:['和描述一致，包装仔细。','发货很快，好评。','东西不错，卖家人很好。'][hash(o.id)%3]};
 f.reviews.unshift(Object.assign({id:uid(),oid:o.id,from:peer,to:'me',title:o.snap.title,pics:[],ts:Date.now(),add:'',reply:'',sim:1},r));flN('social','你收到了一条评价',flName(peer)+'：'+r.text,o.id)};

/* ---- orders ---- */
function flOSt(o){return({unpaid:'待付款',paid:'待发货',shipped:'待收货',meet:'待面交',done:'已完成',cancel:'已取消',refund:'已退款'})[o.st]||o.st}
function flOrders(role,tab0){let tab=tab0||'all';lifePush(E=>{const f=F();const all=f.orders.filter(o=>role==='buy'?o.buyer==='me':o.seller==='me');const T=[['all','全部'],['unpaid','待付款'],['paid','待发货'],['recv','待收货'],['done','已完成'],['cancel','已取消'],['after','退款售后']];
 const L=all.filter(o=>tab==='all'||(tab==='recv'?['shipped','meet'].includes(o.st):tab==='cancel'?['cancel','refund'].includes(o.st):tab==='after'?o.after||o.st==='refund':o.st===tab));
 E.innerHTML=subHead(role==='buy'?'我买到的':'我卖出的')+`<div class="fl-sorts c" data-sc>${T.map(t=>`<span class="${tab===t[0]?'on':''}" data-t="${t[0]}">${t[1]}</span>`).join('')}</div><div class="scroll fl-sc" data-sc><div class="pad24">${L.length?L.map(o=>`<div class="fl-ord" data-o="${o.id}"><div class="fl-oh"><span>${esc(role==='buy'?o.snap.sellerName:flName(o.buyer))}${role==='sell'?' · 模拟买家':''}</span><em>${flOSt(o)}</em></div><div class="fl-row"><div class="photo" style="${bg(o.snap.pic)}"></div><div class="mt"><b>${esc(o.snap.title)}</b><span>${o.method==='meet'?'面交':'快递'} · 实付 ¥${z2(o.total)}</span><span class="g">${tsFull(o.ts)}</span></div></div></div>`).join(''):flEmpty('这里还没有订单。')}</div><div class="lend"></div></div>`;
 bindHead(E);$$('[data-t]',E).forEach(t=>t.onclick=()=>{tab=t.dataset.t;refreshLife()});$$('[data-o]',E).forEach(r=>r.onclick=()=>flOrder(r.dataset.o))})}
function flOrder(id){lifePush((E,p)=>{const f=F();const o=flO(id);if(!o){pop();return}const buy=o.buyer==='me';const it=flI(o.iid);const peer=buy?o.seller:o.buyer;const myRev=f.reviews.find(r=>r.oid===o.id&&r.from==='me');const left=Math.max(0,Math.ceil((o.payBy-Date.now())/6e4));
 const acts=[];if(buy){if(o.st==='unpaid')acts.push(['cancel','取消订单','o'],['pay','去支付 ¥'+z2(o.total),'d']);if(o.st==='paid')acts.push(['refund','取消并退款','o'],['remind','提醒发货','d']);if(o.st==='shipped')acts.push(['ext','延长收货','o'],['abn','物流异常','o'],['confirm','确认收货','d']);if(o.st==='meet')acts.push(['meetset','修改面交','o'],['meetdone','确认面交完成','d']);if(o.st==='done'&&!myRev)acts.push(['rev','评价','d']);if(['paid','shipped','meet','done'].includes(o.st))acts.unshift(['after',o.after?'查看售后':'申请售后','o'])}
 else{if(o.st==='paid')acts.push(['ship','去发货','d']);if(o.st==='meet')acts.push(['meetdone2','确认已面交','d']);if(o.st==='done'&&!myRev)acts.push(['rev','评价买家','d'])}
 E.innerHTML=subHead('order',`<div class="ib" data-cht>${I('chat')}</div>`)+`<div class="scroll fl-sc" data-sc><div class="pad24"><div class="fl-ost"><b>${flOSt(o)}</b><span>${o.st==='unpaid'?'请在 '+left+' 分钟内支付，超时自动取消并释放商品':o.st==='paid'?(buy?'等待卖家发货（模拟）':'买家已付款，请尽快发货'):o.st==='shipped'?(o.signed?'已签收 · '+Math.max(0,Math.ceil((o.autoAt-Date.now())/6e4))+' 分钟后自动确认收货':'快件运输中'):o.st==='meet'?'按约定时间地点面交，完成后双方确认':o.st==='done'?'交易完成 · 货款已打给卖家（模拟）':o.cancelWhy||o.st}</span></div>
 ${o.after&&flAf(o.after)?`<div class="fl-esc" data-afl>${I('undo','width:14px;height:14px')} 售后：${FLAFST[flAf(o.after).st]} · 查看 ›</div>`:''}<div class="fl-esc">${I('shield','width:14px;height:14px')} 担保状态：${({none:'未付款',held:'资金由平台担保中（模拟）',released:'已打款给卖家（模拟）',refunded:'已退回买家钱包（模拟）'})[o.escrow]}</div>
 ${o.ship?`<div class="fl-box" data-tr><div class="fl-bh">${I('truck','width:15px;height:15px')}<b>${esc(o.ship.co)}</b><span data-cp>${esc(o.ship.no)} · 复制</span></div>${o.trace.slice(0,1).map(t=>`<div class="fl-tr1">${esc(t.t)}<i>${tsFull(t.ts)}</i></div>`).join('')}<div class="g fl-small">查看完整物流 ›</div></div>`:''}
 ${o.meet?`<div class="fl-box"><div class="fl-bh">${I('place','width:15px;height:15px')}<b>面交</b><span>${o.meet.bOk?'买家已确认':'买家未确认'} · ${o.meet.sOk?'卖家已确认':'卖家未确认'}</span></div><div class="kv ro"><span>地点</span><span>${esc(o.meet.place)}</span></div><div class="kv ro"><span>时间</span><span>${esc(o.meet.time)}</span></div></div>`:''}
 <div class="fl-row" data-it><div class="photo" style="${bg(o.snap.pic)}"></div><div class="mt"><b>${esc(o.snap.title)}</b><span>${esc(o.snap.cond)} · ${esc(buy?o.snap.sellerName:flName(o.buyer))}</span>${!it||it.st==='off'?'<span class="g">商品已下架 · 以下为下单时的快照</span>':''}</div></div>
 ${[['订单编号',o.no],['下单时间',tsFull(o.ts)],['付款时间',o.paidAt?tsFull(o.paidAt):''],['交易方式',o.method==='meet'?'同城面交':'快递'],['收货人',o.method==='express'?o.addr.name+' '+(o.addr.phone||''):''],['收货地址',o.method==='express'?o.addr.addr:''],['商品价格','¥'+z2(o.price)+(o.offer?'（议价锁定）':'')],['运费','¥'+z2(o.fee)],['优惠',o.disc?'-¥'+z2(o.disc):''],['已退款',o.refunded?'¥'+z2(o.refunded):''],['实付','¥'+z2(o.total)],['备注',o.note],['发货凭证',o.ship&&o.ship.proof?'已上传':'']].filter(x=>x[1]).map(x=>`<div class="kv ro"><span>${x[0]}</span><span>${esc(x[1])}</span></div>`).join('')}
 <div class="qsec fl-qsec" style="padding:14px 0 4px"><b>订单记录</b></div>${o.log.slice().reverse().map(l=>`<div class="fl-log"><i></i><div>${esc(l.t)}<span>${tsFull(l.ts)}</span></div></div>`).join('')}
 ${f.reviews.filter(r=>r.oid===o.id).map(flRevHTML).join('')}</div><div class="lend"></div></div>${acts.length?`<div class="fl-bar">${acts.map(a=>`<div class="btn ${a[2]}" data-a="${a[0]}">${a[1]}</div>`).join('')}</div>`:''}`;
 bindHead(E);on(E,'[data-it]',()=>{if(it)flItem(it.id);else toast('商品已删除，仅保留快照')});on(E,'[data-tr]',e=>{if(e.target.closest('[data-cp]')){navigator.clipboard&&navigator.clipboard.writeText(o.ship.no).catch(()=>{});toast('单号已复制',800);return}flTrace(o)});
 on(E,'[data-afl]',()=>flAfter(o.after));on(E,'[data-cht]',()=>{const c=flConv(peer,o.iid);c.oid=o.id;save();flChat(c.id)});if(!p.tm)p.tm=setInterval(()=>{if(!E.isConnected){clearInterval(p.tm);return}if(stack[stack.length-1]===p&&!sheets.length)p.lr()},5000);
 $$('[data-a]',E).forEach(b=>b.onclick=()=>({cancel:()=>confirmSheet('cancel','取消这个订单？','商品会被释放给其他买家。','取消订单',()=>{if(o.st!=='unpaid')return;o.st='cancel';o.cancelWhy='你取消了订单';o.log.push({t:'买家取消订单，商品已释放',ts:Date.now()});if(o.coupon){const c=f.coupons.find(x=>x.id===o.coupon);if(c)c.used=false}save();refreshLife()}),
  pay:()=>flPay([o]),refund:()=>confirmSheet('refund','取消并退款？','卖家还没发货，钱会原路退回钱包（模拟）。','确认',()=>{if(o.st!=='paid')return;f.q=f.q.filter(e=>e.d.oid!==o.id);o.st='refund';o.escrow='refunded';zRefund(o.total,'ZOLIE FLEA 退款',o.snap.title,'闲');o.log.push({t:'未发货取消，¥'+z2(o.total)+' 已退回钱包（模拟）',ts:Date.now()});flN('after','退款成功',o.snap.title,o.id);save();refreshLife()}),
  remind:()=>{toast('已提醒卖家发货',900);if(!f.q.some(e=>e.type==='ship'&&e.d.oid===o.id))flQ(3000,'ship',{oid:o.id})},ext:()=>{if(o.ext){toast('只能延长一次');return}o.ext=1;if(o.autoAt)o.autoAt+=5*6e4;o.log.push({t:'买家延长收货',ts:Date.now()});save();refreshLife();toast('已延长收货时间',900)},
  abn:()=>actions(['物流长时间未更新','快件显示签收但没收到','包裹破损','其他'].map(t=>({t,fn:()=>{o.log.push({t:'物流异常反馈：'+t+'（已提交平台，模拟）',ts:Date.now()});save();refreshLife();toast('已提交，平台会联系快递核实（模拟）',1500)}})),'物流异常'),
  confirm:()=>confirmSheet('confirm','确认收货？','确认后平台会把货款打给卖家（模拟），请确认商品没有问题。','确认收货',()=>{flDone(o,'买家确认收货');save();refreshLife();setTimeout(()=>flReviewForm(o),400)}),
  meetset:()=>flMeetSet(o),meetdone:()=>confirmSheet('meet','确认面交完成？','确认后货款会打给卖家（模拟）。','确认',()=>{o.meet=o.meet||{};o.meet.bOk=true;flDone(o,'双方确认面交完成');save();refreshLife()}),
  meetdone2:()=>{o.meet=o.meet||{place:'约定地点',time:'约定时间'};o.meet.sOk=true;o.log.push({t:'你已确认面交，等待买家确认（模拟）',ts:Date.now()});flQ(6000,'simConfirm',{oid:o.id});save();refreshLife()},
  ship:()=>flShipForm(o),rev:()=>flReviewForm(o),after:()=>flAfterNew(o)})[b.dataset.a]())})}
function flTrace(o){flPage('logistics',()=>`<div class="pad24"><div class="ns qh1">物流详情</div><div class="g qsub">${esc(o.ship.co)} · ${esc(o.ship.no)} · 模拟物流，时间已压缩</div>${o.signed?'':'<div class="kv ro"><span>预计送达</span><span>约 1 分钟内（模拟）</span></div>'}${o.trace.map((t,i)=>`<div class="fl-log ${i===0?'on':''}"><i></i><div>${esc(t.t)}<span>${tsFull(t.ts)}</span></div></div>`).join('')}</div>`)}
function flMeetSet(o){const it=flI(o.iid);form({cap:'meet',title:'面交地点和时间',fields:[{k:'place',label:'地点',val:(o.meet&&o.meet.place)||((it?it.district:'')+' 地铁站 A 口')},{k:'time',label:'时间',val:(o.meet&&o.meet.time)||'明天 19:00'}],onok:v=>{if(!v.place||!v.time){toast('写一下地点和时间');return false}o.meet=Object.assign(o.meet||{},{place:v.place,time:v.time,sOk:false,bOk:true});o.log.push({t:'买家修改面交：'+v.place+' · '+v.time,ts:Date.now()});flQ(5000,'meetOk',{oid:o.id});save();refreshLife()}})}
function flShipForm(o){let co=FLCO[0],proof='';const s=openSheet(`<div class="sh"><div class="cap">ship</div><div class="ns">发货</div></div><div class="sc pad24"><div class="kv" data-co><span>快递公司</span><span data-cv>${co}</span></div><div class="fld"><label>快递单号</label><input data-no placeholder="填写真实格式的单号（模拟）"></div><div class="kv" data-pf><span>发货凭证</span><span data-pv>上传照片（选填）</span></div><div class="kv ro"><span>发货时间</span><span>${tsFull(Date.now())}</span></div><div class="kv ro"><span>收货信息</span><span>${esc(o.addr.name)} · ${esc(o.addr.addr)}</span></div></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>确认发货</div></div>`);
 $('[data-x]',s).onclick=closeSheet;$('[data-co]',s).onclick=()=>{const i=(FLCO.indexOf(co)+1)%FLCO.length;co=FLCO[i];$('[data-cv]',s).textContent=co};$('[data-pf]',s).onclick=async()=>{const ks=await flPickImgs(false);if(ks[0]){proof=ks[0];$('[data-pv]',s).textContent='已上传 1 张'}};
 $('[data-ok]',s).onclick=()=>{const no=$('[data-no]',s).value.trim();if(!/^[A-Za-z0-9]{8,20}$/.test(no)){toast('单号格式不对（8–20 位字母或数字）');return}if(o.st!=='paid'){toast('订单状态已变化');closeSheet();return}o.ship={co,no,ts:Date.now(),proof};o.st='shipped';o.log.push({t:'你已发货 · '+co+' '+no,ts:Date.now()});flTraceStart(o);save();closeSheet();refreshLife();toast('已发货 · 买家确认收货后货款到账',1500)}}

/* ---- reviews ---- */
function flReviewForm(o){const b2s=o.buyer==='me';const dims=b2s?[['desc','描述真实'],['pack','包装'],['ship','发货速度'],['att','服务态度'],['all','整体评价']]:[['comm','沟通'],['coop','配合度'],['conf','确认收货'],['all','整体评价']];const sc={};dims.forEach(d=>sc[d[0]]=5);let pics=[];
 if(o.st!=='done'){toast('交易完成后才能评价');return}if(F().reviews.some(r=>r.oid===o.id&&r.from==='me')){toast('已经评价过了');return}
 const s=openSheet(`<div class="sh"><div class="cap">review</div><div class="ns">${b2s?'评价卖家':'评价买家'}</div></div><div class="sc pad24" data-b></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>提交评价</div></div>`);
 const paint=()=>{const t=$('[data-t]',s);const tv=t?t.value:'';$('[data-b]',s).innerHTML=dims.map(d=>`<div class="kv ro"><span>${d[1]}</span><span class="fl-rate">${[1,2,3,4,5].map(i=>`<i class="${i<=sc[d[0]]?'on':''}" data-s="${d[0]}:${i}">${I('star2','width:18px;height:18px')}</i>`).join('')}</span></div>`).join('')+`<div class="fld"><label>文字评价</label><textarea data-t rows="3" placeholder="说说这次交易">${esc(tv)}</textarea></div><div class="fl-pics">${pics.map(p=>`<div class="photo" style="${bg(p)}"></div>`).join('')}<div class="fl-add" data-ap>${I('img')}<span>图片</span></div></div>`;
  $$('[data-s]',s).forEach(i=>i.onclick=()=>{const [k,n]=i.dataset.s.split(':');sc[k]=+n;paint()});$('[data-ap]',s).onclick=async()=>{const ks=await flPickImgs(false);pics=pics.concat(ks).slice(0,6);paint()}};paint();
 $('[data-x]',s).onclick=closeSheet;$('[data-ok]',s).onclick=()=>{const t=$('[data-t]',s).value.trim();if(t){const r=flMod(t);if(r&&r.lv===2){toast('评价包含违规内容');return}}F().reviews.unshift({id:uid(),oid:o.id,from:'me',to:b2s?o.seller:o.buyer,role:b2s?'b2s':'s2b',scores:Object.assign({},sc),text:str(t,300),pics,title:o.snap.title,ts:Date.now(),add:'',reply:''});o.log.push({t:'你已评价',ts:Date.now()});save();closeSheet();refreshLife();toast('评价已发布',900)}}
function flMyReviews(){let tab='got';lifePush(E=>{const f=F();const L=f.reviews.filter(r=>tab==='got'?r.to==='me':r.from==='me');
 E.innerHTML=subHead('reviews')+`<div class="fl-sorts c">${[['got','收到的评价'],['gave','我的评价']].map(t=>`<span class="${tab===t[0]?'on':''}" data-t="${t[0]}">${t[1]}</span>`).join('')}</div><div class="scroll fl-sc" data-sc><div class="pad24">${L.map(r=>`<div data-r="${r.id}">${flRevHTML(r)}</div>`).join('')||flEmpty('还没有评价。只有完成的交易才能评价。')}</div><div class="lend"></div></div>`;
 bindHead(E);$$('[data-t]',E).forEach(t=>t.onclick=()=>{tab=t.dataset.t;refreshLife()});
 $$('[data-r]',E).forEach(d=>d.onclick=()=>{const r=f.reviews.find(x=>x.id===d.dataset.r);const a=[];if(r.from==='me'&&!r.add)a.push({t:'追加评价',ic:'edit',fn:()=>input1('add','追加评价','用了一段时间后…','发布',v=>{if(!v.trim())return false;r.add=str(v,200);save();refreshLife()})});if(r.to==='me'&&!r.reply)a.push({t:'回复',ic:'cmt',fn:()=>input1('reply','回复评价','','回复',v=>{if(!v.trim())return false;r.reply=str(v,200);save();refreshLife()})});if(r.to==='me')a.push({t:'举报这条评价',ic:'flag',fn:()=>flReport('评价',r.id)});if(a.length)actions(a)})})}

/* ---- messages tab ---- */
function rFlMsg(E){const f=F();const k=FL.mt;const A=zAcct();const convs=Object.values(f.chats).filter(c=>c.msgs.length).sort((a,b)=>(b.pin-a.pin)||(b.ts-a.ts));const L=k==='chat'?[]:flInbox(k);
 E.innerHTML=`${SB()}<div class="fl-top"><div class="ib" data-closeapp>${I('back')}</div><div class="fl-logo">消息</div><div class="ib" data-rd>${I('checks')}</div><div class="ib" data-st>${I('gear')}</div></div>
 <div class="chips hx" data-sc>${[['all','全部'],['chat','聊天'],...Object.entries(FLNK).filter(x=>x[0]!=='chat')].map(([a,b])=>{const u=a==='chat'?flChatUn():flInbox(a).filter(m=>!m.read).length;return `<span class="chip ${k===a?'on':''}" data-k="${a}">${b}${u&&a!=='all'?' '+u:''}</span>`}).join('')}</div>${f.nset.mute?'<div class="fl-note">已开启消息免打扰 · 不弹出通知，仍会记录</div>':''}
 <div class="scroll lsc" data-sc>${k==='all'||k==='chat'?convs.map(c=>{const m=c.msgs[c.msgs.length-1];const it=flI(c.iid);return `<div class="fl-conv" data-c="${esc(c.id)}">${mono(flMono(c.peer),'av')}<div class="mt"><b>${esc(flName(c.peer))}${c.pin?' · 置顶':''}${c.mute?' '+I('mute','width:11px;height:11px'):''}</b><span>${esc(m.rc?'消息已撤回':m.type==='text'?m.text:m.type==='sys'?m.text:'['+({img:'图片',video:'视频',voice:'语音',item:'商品',order:'订单',offer:'议价'})[m.type]+']')}</span></div>${it?`<div class="photo" style="${bg(it.pics[0])}"></div>`:''}<div class="fl-cr"><i>${fmtTime(c.ts)}</i>${c.un?`<em>${c.un}</em>`:''}</div></div>`}).join(''):''}
 ${L.map(m=>`<div class="qmsg ${m.read?'':'un'}" data-m="${m.id}">${mono({mono:'闲'},'av')}<div class="mt"><b>${esc(m.title)}</b><span>${FLNK[m.kind]||''} · ${esc(m.text||'')}</span></div><em>${fmtTime(m.ts)}</em></div>`).join('')}
 ${!L.length&&!(convs.length&&(k==='all'||k==='chat'))?flEmpty('没有消息。'):''}${L.length?'<div class="more" data-clr>批量清除已读消息</div>':''}<div class="lend"></div></div>${flTabs()}`;
 on(E,'[data-closeapp]',closeApp);flBindTabs(E);$$('[data-k]',E).forEach(c=>c.onclick=()=>{FL.mt=c.dataset.k;refreshLife()});$$('[data-c]',E).forEach(r=>{r.onclick=()=>flChat(r.dataset.c);longPress(r,()=>{const c=f.chats[r.dataset.c];actions([{t:c.pin?'取消置顶':'置顶',ic:'pin',fn:()=>{c.pin=!c.pin;save();refreshLife()}},{t:c.mute?'关闭免打扰':'免打扰',ic:'mute',fn:()=>{c.mute=!c.mute;save();refreshLife()}},{t:'删除聊天',ic:'trash',dz:true,fn:()=>{delete f.chats[c.id];save();refreshLife()}}])})});
 on(E,'[data-rd]',()=>{flInbox(k).forEach(m=>m.read=true);if(k==='all'||k==='chat')Object.values(f.chats).forEach(c=>c.un=0);save();refreshLife();toast('已全部标为已读',900)});
 on(E,'[data-clr]',()=>confirmSheet('clear','清除已读消息？','未读消息会保留。','清除',()=>{A.inbox=A.inbox.filter(m=>!(m.app==='flea'&&m.read&&(k==='all'||m.kind===k)));save();refreshLife()}));on(E,'[data-st]',flNotifSet);
 $$('[data-m]',E).forEach(r=>{const m=A.inbox.find(x=>x.id===r.dataset.m);r.onclick=()=>{m.read=true;save();if(flO(m.ref))flOrder(m.ref);else if(f.chats[m.ref])flChat(m.ref);else if(flI(m.ref))flItem(m.ref);else refreshLife()};longPress(r,()=>actions([{t:m.read?'标为未读':'标为已读',ic:'check',fn:()=>{m.read=!m.read;save();refreshLife()}},{t:'删除',ic:'trash',dz:true,fn:()=>{A.inbox=A.inbox.filter(x=>x!==m);save();refreshLife()}}]))})}
function flNotifSet(){const f=F();const s=openSheet(`<div class="sh"><div class="cap">notifications</div><div class="ns">消息设置</div></div><div class="sc pad24">${[['mute','消息免打扰（不弹通知，仍会记录）'],...Object.entries(FLNK).map(([k,v])=>[k,v+'通知'])].map(([k,t])=>`<div class="kv" data-k="${k}"><span>${t}</span>${flSw(f.nset[k])}</div>`).join('')}</div><div class="ft"><div class="btn d" data-x>完成</div></div>`);
 $$('[data-k]',s).forEach(r=>r.onclick=()=>{const k=r.dataset.k;f.nset[k]=!f.nset[k];$('.zs-sw',r).classList.toggle('on',f.nset[k]);save()});$('[data-x]',s).onclick=()=>{closeSheet();refreshLife()}}

/* ---- me tab ---- */
function rFlMe(E){const f=F();const mine=f.items.filter(x=>x.sid==='me');const ob=f.orders.filter(o=>o.buyer==='me'),os=f.orders.filter(o=>o.seller==='me');const fol=S.L.so?Object.keys(S.L.so.fol).filter(k=>f.people[k]).length:0;
 const cnt=(L,st)=>L.filter(o=>st==='recv'?['shipped','meet'].includes(o.st):st==='rev'?o.st==='done'&&!f.reviews.some(r=>r.oid===o.id&&r.from==='me'):st==='after'?o.after||o.st==='refund':o.st===st).length;
 E.innerHTML=`${SB()}<div class="fl-top"><div class="ib" data-closeapp>${I('back')}</div><div class="fl-logo">我的</div><div class="ib" data-set>${I('gear')}</div></div><div class="scroll lsc" data-sc>
 <div class="fl-me" data-prof>${mono(flMono('me'),'fl-pav')}<div class="mt"><b>${esc(S.me.name)}</b><span>${esc(f.prefs.bio||'写一句介绍，让买家更信任你')}</span><span class="g">${esc(f.prefs.city)} · ${esc(f.prefs.district)}${f.prefs.rest?' · 休息中':''}</span></div>${I('fwd','width:14px;height:14px')}</div>
 <div class="fl-stat s4">${[['在售',mine.filter(x=>flStatus(x)==='on').length,'on'],['已售',mine.filter(x=>flStatus(x)==='sold').length,'sold'],['收藏',f.fav.length,'fav'],['关注',fol,'fol']].map(x=>`<div data-s="${x[2]}"><b>${x[1]}</b><span>${x[0]}</span></div>`).join('')}</div>
 <div class="fl-wal" data-wal><span>${I('wallet','width:16px;height:16px')} 钱包余额（模拟）</span><b>¥${money(S.L.wallet.bal)}</b></div>
 <div class="qsec fl-qsec"><b>我买到的</b><span data-ob="all">全部订单</span></div><div class="fl-og">${[['unpaid','待付款','wallet'],['paid','待发货','box'],['recv','待收货','truck'],['rev','待评价','star2'],['after','退款售后','undo']].map(x=>{const n=cnt(ob,x[0]);return `<div data-ob="${x[0]}">${I(x[2])}<span>${x[1]}</span>${n?`<em>${n}</em>`:''}</div>`}).join('')}</div>
 <div class="qsec fl-qsec"><b>我卖出的</b><span data-os="all">全部</span></div><div class="fl-og">${[['paid','待发货','box'],['recv','待收货','truck'],['done','已完成','check'],['rev','待评价','star2'],['after','售后','undo']].map(x=>{const n=cnt(os,x[0]);return `<div data-os="${x[0]}">${I(x[2])}<span>${x[1]}</span>${n?`<em>${n}</em>`:''}</div>`}).join('')}</div>
 <div class="qsec fl-qsec"><b>卖家中心</b></div><div class="fl-list pad24">${[['wb','卖家工作台','chart'],['mi','我发布的','tag'],['dr','草稿箱','file'],['rv','我的评价','star2']].map(x=>`<div class="kv" data-l="${x[0]}"><span>${I(x[2],'width:15px;height:15px;vertical-align:-3px')} ${x[1]}</span><span>${I('fwd','width:13px;height:13px')}</span></div>`).join('')}</div>
 <div class="qsec fl-qsec"><b>买家中心</b></div><div class="fl-list pad24">${[['fav','我的收藏','heart'],['hist','浏览历史','hist'],['visit','足迹 · 逛过的卖家','user'],['fol','关注的卖家','uadd'],['off','我的议价','tag'],['cp','优惠券','ticket'],['ad','收货地址','place'],['af','退款售后','undo'],['rp','我的投诉 / 举报','flag'],['bl','黑名单','ban'],['bls','购买清单','list'],['want','我的求购','search'],['swp','我的交换','swap'],['frq','我的领取','hand'],['col','我的合集','coll'],['drop','降价提醒','down2'],['pq','Zolie Price 查价格','scale'],['vf','验证说明','shield']].map(x=>`<div class="kv" data-l="${x[0]}"><span>${I(x[2],'width:15px;height:15px;vertical-align:-3px')} ${x[1]}</span><span>${I('fwd','width:13px;height:13px')}</span></div>`).join('')}</div><div class="lend"></div></div>${flTabs()}`;
 on(E,'[data-closeapp]',closeApp);flBindTabs(E);on(E,'[data-set]',flSettings);on(E,'[data-prof]',flEditProfile);on(E,'[data-wal]',()=>{if(typeof openWallet==='function')actions([{t:'充值',ic:'wallet',fn:()=>rechargeForm()},{t:'打开钱包',ic:'wallet',fn:openWallet}],'钱包')});
 $$('[data-s]',E).forEach(b=>b.onclick=()=>({on:()=>flMyItems('on'),sold:()=>flMyItems('sold'),fav:flFavs,fol:flFollows})[b.dataset.s]());
 $$('[data-ob]',E).forEach(b=>b.onclick=()=>{const t=b.dataset.ob;if(t==='after'){flAfters('buy');return}flOrders('buy',t==='rev'?'done':t)});$$('[data-os]',E).forEach(b=>b.onclick=()=>{const t=b.dataset.os;if(t==='after'){flAfters('sell');return}flOrders('sell',t==='rev'?'done':t)});
 $$('[data-l]',E).forEach(b=>b.onclick=()=>({wb:flWorkbench,mi:()=>flMyItems('on'),dr:()=>flMyItems('draft'),rv:flMyReviews,fav:flFavs,hist:flHist,visit:flVisits,fol:flFollows,off:flMyOffers,cp:flCoupons,ad:()=>addrPicker(),af:()=>flAfters('buy'),rp:flMyReports,bl:flBlack,bls:flBuyList,want:()=>flWanted('mine'),drop:flDrops,swp:()=>flSwapPlaza('rec'),frq:()=>flFreePlaza('mine'),col:()=>flColls('mine'),vf:()=>flVerifyInfo(),pq:()=>flPricePage('')})[b.dataset.l]())}
function flEditProfile(){const f=F();form({cap:'profile',title:'编辑资料',fields:[{k:'bio',label:'简介',val:f.prefs.bio,max:60},{k:'notice',label:'店铺公告',val:f.prefs.notice,max:80}],extra:`<div class="g fl-small" style="padding:10px 0">名字和头像字和 zolie. 的「我」共用，在 设置 → 我的资料 中修改。</div>`,onok:v=>{const r=flMod(v.bio+' '+v.notice);if(r&&r.lv===2){toast('包含违规内容');return false}f.prefs.bio=v.bio;f.prefs.notice=v.notice;save();refreshLife()}})}
function flItemsPage(cap,title,getL,sub){flPage(cap,()=>{const L=getL();return `<div class="pad24"><div class="ns qh1">${title}</div>${sub?`<div class="g qsub">${sub}</div>`:''}</div>${L.length?flFall(L):flEmpty('这里还没有内容。')}`},flBindFall)}
function flFavs(){flItemsPage('saved','我的收藏',()=>F().fav.map(flI).filter(Boolean),'降价、重新上架会通知你')}
function flHist(){flPage('history',()=>{const f=F();const L=f.hist.map(h=>flI(h.id)).filter(Boolean);return `<div class="pad24"><div class="ns qh1">浏览历史</div><div class="g qsub"><span data-clr style="text-decoration:underline;cursor:pointer">清空</span></div></div>${L.length?flFall(L):flEmpty('还没有浏览记录。')}`},E=>{flBindFall(E);on(E,'[data-clr]',()=>{F().hist=[];save();refreshLife()})})}
function flVisits(){flPage('footprints',()=>{const L=F().visits;return `<div class="pad24"><div class="ns qh1">足迹</div><div class="g qsub">最近逛过的卖家</div>${L.map(s=>`<div class="fl-conv" data-s="${esc(s)}">${mono(flMono(s),'av')}<div class="mt"><b>${esc(flName(s))}</b><span>${esc(flS(s).bio||'')}</span></div></div>`).join('')||flEmpty('还没有足迹。')}</div>`},E=>$$('[data-s]',E).forEach(r=>r.onclick=()=>flSeller(r.dataset.s)))}
function flFollows(){flPage('following',()=>{const L=S.L.so?Object.keys(S.L.so.fol).filter(k=>F().people[k]):[];return `<div class="pad24"><div class="ns qh1">关注的卖家</div><div class="g qsub">和 ZOLIE NOTES / VIDEO 共用关注列表</div>${L.map(s=>`<div class="fl-conv" data-s="${esc(s)}">${mono(flMono(s),'av')}<div class="mt"><b>${esc(flName(s))}</b><span>在售 ${F().items.filter(x=>x.sid===s&&flStatus(x)==='on').length} 件</span></div></div>`).join('')||flEmpty('还没有关注卖家。')}</div>`},E=>$$('[data-s]',E).forEach(r=>r.onclick=()=>flSeller(r.dataset.s)))}
function flBlack(){flPage('blocked',()=>{const L=S.L.so?S.L.so.blk.filter(k=>F().people[k]):[];return `<div class="pad24"><div class="ns qh1">黑名单</div><div class="g qsub">拉黑后看不到对方的闲置，也无法聊天</div>${L.map(s=>`<div class="fl-conv">${mono(flMono(s),'av')}<div class="mt"><b>${esc(flName(s))}</b></div><div class="btn o s" data-u="${esc(s)}">移除</div></div>`).join('')||flEmpty('黑名单是空的。')}</div>`},E=>$$('[data-u]',E).forEach(b=>b.onclick=()=>{blockK(b.dataset.u,false);refreshLife()}))}
function flMyOffers(){flPage('offers',()=>{const f=F();const L=f.offers.filter(o=>o.buyer==='me'||o.seller==='me');return `<div class="pad24"><div class="ns qh1">我的议价</div>${L.map(o=>{const it=flI(o.iid);return `<div class="fl-row" data-c="${esc(o.conv)}"><div class="photo" style="${bg(it?it.pics[0]:'')}"></div><div class="mt"><b>${esc(it?it.title:'商品已删除')}</b><span>${o.from==='buyer'?'买家出价':'卖家报价'} ¥${z2(o.price)} · ${FLOST[o.st]}</span><span class="g">${tsFull(o.ts)}</span></div></div>`}).join('')||flEmpty('还没有议价记录。')}</div>`},E=>$$('[data-c]',E).forEach(r=>r.onclick=()=>{if(F().chats[r.dataset.c])flChat(r.dataset.c)}))}
function flCoupons(){flPage('coupons',()=>`<div class="pad24"><div class="ns qh1">优惠券</div><div class="g qsub">平台模拟优惠，不涉及真实资金</div>${F().coupons.map(c=>`<div class="fl-cpn ${c.used||c.exp<Date.now()?'dim':''}"><b>¥${c.amt}</b><div><span>${esc(c.t)}</span><i>满 ${c.min} 可用 · ${c.used?'已使用':c.exp<Date.now()?'已过期':'有效期至 '+ymd(new Date(c.exp))}</i></div></div>`).join('')||flEmpty('没有优惠券。')}</div>`)}
function flMyReports(){flPage('reports',()=>`<div class="pad24"><div class="ns qh1">我的投诉 / 举报</div>${F().reports.map(r=>`<div class="kv ro"><span>${esc(r.type)} · ${esc(r.reason)}</span><span>${esc(r.st)}</span></div>${r.result?`<div class="g fl-small">${esc(r.result)}</div>`:''}`).join('')||flEmpty('没有举报记录。')}</div>`)}
function flWorkbench(){lifePush(E=>{const f=F();const mine=f.items.filter(x=>x.sid==='me');const os=f.orders.filter(o=>o.seller==='me');const done=os.filter(o=>o.st==='done');const views=mine.reduce((n,x)=>n+x.views,0);const chats=Object.values(f.chats).filter(c=>flIsSeller(c)).length;
 E.innerHTML=subHead('workbench')+`<div class="scroll fl-sc" data-sc><div class="pad24"><div class="ns qh1">卖家工作台</div><div class="g qsub">${f.prefs.rest?'休息中 · 模拟买家暂停':'营业中'}${f.prefs.notice?' · 公告：'+esc(f.prefs.notice):''}</div>
 <div class="fl-stat">${[['浏览',views],['收藏',mine.reduce((n,x)=>n+x.favs,0)],['咨询',chats],['成交',done.length],['成交额','¥'+z2(done.reduce((n,o)=>n+o.total,0))],['转化率',views?(done.length/views*100).toFixed(1)+'%':'0%']].map(x=>`<div><b>${x[1]}</b><span>${x[0]}</span></div>`).join('')}</div>
 <div class="g fl-small">数据来自本机记录；浏览和咨询含模拟买家。</div>
 ${[['pub','发布闲置','plus'],['bpub','批量发布','layers'],['mng','商品管理 · 批量编辑 / 上下架 / 改价','tag'],['ord','待发货订单 '+os.filter(o=>o.st==='paid').length,'box'],['ord2','全部卖出订单','list'],['auto','自动回复 · '+(f.prefs.autoReply?'已开启':'未设置'),'chat'],['rest','休息状态','moon'],['notice','店铺公告','bell'],['addr','发货地址 · '+esc(f.prefs.city+' '+f.prefs.district),'place'],['pref','交易偏好','sliders'],['after','售后处理 '+(f.afters.filter(a=>a.seller==='me'&&['seller','returning'].includes(a.st)).length||''),'undo'],['ana','商品数据分析','chart'],['vf','验证材料','shield']].map(x=>`<div class="kv" data-w="${x[0]}"><span>${I(x[2],'width:15px;height:15px;vertical-align:-3px')} ${x[1]}</span><span>${x[0]==='rest'?flSw(f.prefs.rest):I('fwd','width:13px;height:13px')}</span></div>`).join('')}</div><div class="lend"></div></div>`;
 bindHead(E);$$('[data-w]',E).forEach(b=>b.onclick=()=>({pub:()=>flPublish(),mng:()=>flMyItems('on'),ord:()=>flOrders('sell','paid'),ord2:()=>flOrders('sell','all'),auto:()=>input1('auto reply','自动回复','买家第一次咨询时自动发送，留空关闭','保存',v=>{f.prefs.autoReply=str(v,100);save();refreshLife()}),
  rest:()=>{f.prefs.rest=!f.prefs.rest;save();refreshLife();toast(f.prefs.rest?'已开启休息状态':'已恢复营业',900)},notice:()=>input1('notice','店铺公告','显示在你的主页','保存',v=>{f.prefs.notice=str(v,80);save();refreshLife()}),addr:()=>flCity(),pref:()=>{const s=openSheet(`<div class="sh"><div class="cap">preference</div><div class="ns">交易偏好</div></div><div class="sc pad24"><div class="kv" data-k="express"><span>默认支持快递</span>${flSw(f.prefs.express)}</div><div class="kv" data-k="meet"><span>默认支持面交</span>${flSw(f.prefs.meet)}</div></div><div class="ft"><div class="btn d" data-x>完成</div></div>`);$$('[data-k]',s).forEach(r=>r.onclick=()=>{f.prefs[r.dataset.k]=!f.prefs[r.dataset.k];$('.zs-sw',r).classList.toggle('on');save()});$('[data-x]',s).onclick=closeSheet},after:()=>flAfters('sell'),bpub:flBatchPublish,ana:flAnalytics,vf:()=>flVerifyInfo()})[b.dataset.w]())})}
function flSettings(){flPage('settings',()=>{const f=F();return `<div class="pad24"><div class="ns qh1">设置</div>${[['city','城市定位 · '+f.prefs.city+' '+f.prefs.district],['notif','消息通知'],['addr','收货地址'],['pay','未支付自动取消 · '+f.prefs.payMins+' 分钟'],['admin','平台管理（模拟）'],['rn','实名认证 · 未开放'],['about','关于 ZOLIE FLEA']].map(x=>`<div class="kv" data-s="${x[0]}"><span>${x[1]}</span><span>${I('fwd','width:13px;height:13px')}</span></div>`).join('')}<div class="g fl-small" style="margin-top:14px;line-height:1.8">ZOLIE FLEA 是 zolie. 里的角色扮演二手平台。其他买家卖家都是虚构的；支付、担保、物流都是本机模拟，不涉及真实资金和真实快递。仅供成年用户使用。</div></div>`},E=>$$('[data-s]',E).forEach(b=>b.onclick=()=>({city:()=>flCity(),notif:flNotifSet,addr:()=>addrPicker(),pay:()=>actions([5,15,30].map(n=>({t:n+' 分钟',fn:()=>{F().prefs.payMins=n;save();refreshLife()}})),'未支付自动取消'),admin:flAdmin,rn:()=>toast('实名认证未开放',1000),about:()=>toast('ZOLIE FLEA · zolie. 内置二手平台（模拟）',1500)})[b.dataset.s]()))}

/* ============ ZOLIE FLEA · 完整模块（第二次部署） ============ */
const FLCATPIC={'数码科技':['camera','headphone','earbuds','keyboard','ereader'],'服装鞋包':['coat','sneakers','sweater','scarf','handbag'],'美妆护肤':['perfume','serum'],'家居用品':['lamp','vase','chair','mug'],'潮玩手办':['figure'],'图书文具':['book','notebook','pens','planner'],'运动户外':['yoga','camp'],'母婴用品':['babytoy'],'宠物用品':['petbed'],'乐器设备':['guitar','vinyl'],'游戏周边':['handheld','controller'],'生活杂货':['candle','slippers','plant']};
const FLVCATS=['数码科技','服装鞋包','美妆护肤','潮玩手办','乐器设备','游戏周边'];
const FLSWAPGIVE=['两本散文集','一盒香薰蜡烛','一副毛线手套','一个帆布托特包','几张明信片和两只杯垫','一盆小多肉'];
function flGuessCat(t){t=String(t||'');const R=[[/相机|拍立得|耳机|键盘|阅读器|手机|平板|电脑/,'数码科技'],[/鞋|衣|外套|大衣|包|围巾|裙|裤/,'服装鞋包'],[/香水|精华|口红|面霜|护肤/,'美妆护肤'],[/书|笔|本|文具|复习/,'图书文具'],[/吉他|尤克里里|琴|唱片|音箱/,'乐器设备'],[/掌机|手柄|游戏|卡带/,'游戏周边'],[/手办|盲盒|潮玩|公仔/,'潮玩手办'],[/帐篷|露营|瑜伽|哑铃|运动|跑/,'运动户外'],[/猫|狗|宠物/,'宠物用品'],[/婴|宝宝|儿童/,'母婴用品'],[/灯|椅|花瓶|杯|桌|家居/,'家居用品']];for(const [r,c] of R)if(r.test(t))return c;return'生活杂货'}
function flCatPic(cat,seed){const a=FLCATPIC[cat]||FLCATPIC['生活杂货'];return 'b:'+a[hash(seed||cat)%a.length]}
function flTabsBar(T,cur,attr){attr=attr||'t';return `<div class="fl-sorts c" data-sc>${T.map(t=>`<span class="${cur===t[0]?'on':''}" data-${attr}="${t[0]}">${t[1]}</span>`).join('')}</div>`}
function flDays(ts){const d=Math.ceil((ts-Date.now())/864e5);return d<=0?'已到期':d+' 天'}
function flChipsHTML(list,cur,attr){return `<div class="chips" style="flex-wrap:wrap">${list.map(x=>{const v=Array.isArray(x)?x[0]:x,t=Array.isArray(x)?x[1]:x;return `<span class="chip ${cur===v?'on':''}" data-${attr}="${esc(v)}">${esc(t)}</span>`}).join('')}</div>`}
function flMkOffer(c,price,from){const it=flI(c.iid);const o={id:uid(),conv:c.id,iid:c.iid,buyer:it.sid==='me'?c.peer:'me',seller:it.sid,price:r2(price),from,st:'pending',exp:Date.now()+30*6e4,ts:Date.now()};F().offers.unshift(o);flMsg(c.id,{from:(from==='buyer')===(o.buyer==='me')?'me':'them',type:'offer',offer:o.id,sim:true});return o}
function flRandSeller(){const L=Object.values(F().people).filter(p=>p.seller&&!flBlocked(p.id));return L[Math.floor(Math.random()*L.length)].id}
function flRandBuyer(seed){return 's:'+FLBUY[hash(seed+Date.now())%FLBUY.length]}
function flEvHTML(ev){return ev&&ev.length?`<div class="fl-ev">${ev.map((e,i)=>e.kind==='video'?`<div class="fl-evv" data-evv="${esc(e.k)}">${I('play','width:16px;height:16px')}<span>视频</span></div>`:e.kind==='text'?'':`<div class="photo" data-evi="${esc(e.k)}" style="${bg(e.k)}">${e.sim?'<i>模拟</i>':''}</div>`).join('')}</div>`:''}
function flBindEv(E){$$('[data-evi]',E).forEach(d=>d.onclick=()=>viewImg(pic(d.dataset.evi)));$$('[data-evv]',E).forEach(d=>d.onclick=()=>flVideoPlay(d.dataset.evv))}

/* ---- ensure new data ---- */
function fl4Ensure(){const f=S.L.flea;if(!f)return;['alerts','buyList','wanted','swaps','claims','colls','afters','drops'].forEach(k=>{if(!Array.isArray(f[k]))f[k]=[]});
 f.admin=Object.assign({hot:FLHOT.slice(),slots:['fi0','fi7','fi21','fi23'],hideCats:[],notices:[{id:'an1',t:'ZOLIE FLEA 第二版上线：求购、交换、免费领、合集、价格查询和售后都可以用了（模拟平台公告）',ts:Date.now()}],riskOk:[]},f.admin||{});
 f.wanted.forEach(w=>{if(w.bmax==null)w.bmax=+w.budget||0;if(w.bmin==null)w.bmin=0;if(!w.cat)w.cat=flGuessCat(w.title+w.target);if(!Array.isArray(w.replies))w.replies=[]});
 f.colls.forEach(c=>{if(c.pub==null)c.pub=true;if(!Array.isArray(c.ids))c.ids=[]});if(!f.adjNext)f.adjNext=Date.now()+90000}
{const _e=flEnsure;flEnsure=function(){_e();fl4Ensure()}}
function flHotL(){const f=F();return (f.admin&&f.admin.hot&&f.admin.hot.length)?f.admin.hot:FLHOT}
function flHidCat(c){const f=F();return c!=='全部闲置'&&f.admin&&f.admin.hideCats.includes(c)}
function flHomeExtra(){const f=F();const a=f.admin||{};const n=(a.notices||[])[0];const sl=(a.slots||[]).map(flI).filter(it=>it&&flStatus(it)==='on');
 return `${n?`<div class="fl-ann" data-ann>${I('bell','width:13px;height:13px')}<span>${esc(n.t)}</span></div>`:''}${sl.length&&FL.rec==='最新发布'&&FL.cat==='全部闲置'?`<div class="qsec fl-qsec"><b>首页推荐位</b><span>平台精选（模拟）</span></div><div class="fl-hs" style="padding:0 16px" data-sc>${sl.map(x=>`<div data-slot="${x.id}"><div class="photo" style="${bg(x.pics[0])}"></div><b>${flPriceT(x)}</b></div>`).join('')}</div>`:''}`}
function flBindHomeExtra(E){$$('[data-slot]',E).forEach(d=>d.onclick=()=>flItem(d.dataset.slot));on(E,'[data-ann]',()=>{const f=F();flPage('notice',()=>`<div class="pad24"><div class="ns qh1">平台公告</div><div class="g qsub">模拟平台</div>${f.admin.notices.map(n=>`<div class="fl-box"><div style="font-size:13.5px;line-height:1.7">${esc(n.t)}</div><div class="g fl-small">${tsFull(n.ts)}</div></div>`).join('')}</div>`)})}

/* =========================================================
   1. 求购广场 Zolie Wanted
   ========================================================= */
function flWantCard(w){const left=w.st==='open'?flDays(w.exp):({closed:'已关闭',expired:'已到期',done:'已找到'})[w.st]||w.st;
 return `<div class="fl-wc" data-w="${w.id}"><div class="fl-wh">${mono(flMono(w.who),'fl-av')}<span>${esc(flName(w.who))}${w.who==='me'?' · 我':''}</span><i>${esc(w.region)} · ${left}</i></div><b>${esc(w.title)}</b><span>目标：${esc(w.target||'—')}${w.req?' · '+esc(w.req):''}</span><div class="fl-wm"><em>${w.bmin?'¥'+z2(w.bmin)+'–'+z2(w.bmax):'≤ ¥'+z2(w.bmax)}</em><span>${esc(w.way)}</span><span>${esc(w.cat)}</span><span>回应 ${w.replies.length}</span></div></div>`}
function flWanted(scope0){const st={scope:scope0==='mine'?'mine':'all',region:'',cat:'',sort:'new',q:''};
 lifePush(E=>{const f=F();let L=f.wanted.filter(w=>st.scope==='mine'?w.who==='me':(w.st==='open'&&!flBlocked(w.who)));
  if(st.region)L=L.filter(w=>w.region===st.region);if(st.cat)L=L.filter(w=>w.cat===st.cat);if(st.q)L=L.filter(w=>flNormK(w.title+w.target+w.req).includes(flNormK(st.q)));
  L.sort(st.sort==='budget'?(a,b)=>b.bmax-a.bmax:st.sort==='exp'?(a,b)=>a.exp-b.exp:(a,b)=>b.ts-a.ts);
  E.innerHTML=subHead('zolie wanted',`<div class="ib" data-new>${I('plus')}</div>`)+flTabsBar([['all','求购广场'],['mine','我的求购']],st.scope)+`<div class="scroll fl-sc" data-sc><div class="pad24"><div class="ns qh1">求购广场</div><div class="g qsub">说出你想要的，卖家会带着商品来找你。其他求购者和卖家都是虚构的。</div>
  <div class="fl-sin on" style="margin:12px 0 4px">${I('search','width:15px;height:15px;stroke:#999')}<input data-q value="${esc(st.q)}" placeholder="搜索求购" enterkeyhint="search"></div>
  ${flChipsHTML([['','全部地区'],...Object.keys(FLCITY)],st.region,'rg')}${flChipsHTML([['','全部分类'],...FLC.slice(1,13)],st.cat,'ct')}${flChipsHTML([['new','最新'],['budget','预算高'],['exp','即将到期']],st.sort,'so')}
  ${L.length?L.map(flWantCard).join(''):flEmpty(st.scope==='mine'?'你还没有发布求购。':'没有符合条件的求购。','<div class="lebt"><div class="btn o s" data-new2>发布求购</div></div>')}</div><div class="lend"></div></div><div class="fl-bar"><div class="btn d" data-new3>发布求购</div></div>`;
  bindHead(E);const nw=()=>flWantedNew();on(E,'[data-new]',nw);on(E,'[data-new2]',nw);on(E,'[data-new3]',nw);$$('[data-t]',E).forEach(t=>t.onclick=()=>{st.scope=t.dataset.t;refreshLife()});
  $$('[data-rg]',E).forEach(c=>c.onclick=()=>{st.region=c.dataset.rg;refreshLife()});$$('[data-ct]',E).forEach(c=>c.onclick=()=>{st.cat=c.dataset.ct;refreshLife()});$$('[data-so]',E).forEach(c=>c.onclick=()=>{st.sort=c.dataset.so;refreshLife()});
  const q=$('[data-q]',E);q.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){st.q=q.value.trim();refreshLife()}};q.onchange=()=>{st.q=q.value.trim();refreshLife()};
  $$('[data-w]',E).forEach(d=>d.onclick=()=>flWantDetail(d.dataset.w))})}
function flWantedNew(preset,edit){const f=F();const D=Object.assign({title:'',target:'',bmin:'',bmax:'',req:'',region:f.prefs.city,way:'快递或面交',days:7,cat:''},edit?{title:edit.title,target:edit.target,bmin:edit.bmin||'',bmax:edit.bmax,req:edit.req,region:edit.region,way:edit.way,days:Math.max(1,Math.ceil((edit.exp-Date.now())/864e5)),cat:edit.cat}:{},preset||{});
 const s=openSheet(`<div class="sh"><div class="cap">wanted</div><div class="ns">${edit?'编辑求购':'发布求购'}</div></div><div class="sc pad24 fl-filt" data-b></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>${edit?'保存':'发布'}</div></div>`);
 const rd=()=>{$$('[data-k]',s).forEach(i=>D[i.dataset.k]=i.value)};
 const paint=()=>{$('[data-b]',s).innerHTML=`<div class="fld"><label>求购标题</label><input data-k="title" maxlength="30" value="${esc(D.title)}" placeholder="如：求一台二手拍立得"></div><div class="fld"><label>目标物品</label><input data-k="target" maxlength="40" value="${esc(D.target)}" placeholder="品牌 / 型号 / 款式"></div>
  <div class="fl-2"><div class="fld"><label>预算下限 ¥</label><input data-k="bmin" type="number" inputmode="decimal" value="${esc(D.bmin)}" placeholder="选填"></div><div class="fld"><label>预算上限 ¥</label><input data-k="bmax" type="number" inputmode="decimal" value="${esc(D.bmax)}" placeholder="必填"></div></div>
  <div class="fld"><label>成色和其他要求</label><textarea data-k="req" rows="2" placeholder="如：能正常使用，外观无所谓">${esc(D.req)}</textarea></div>
  <label>分类</label>${flChipsHTML([['','自动判断'],...FLC.slice(1,13)],D.cat,'ct')}<label>所在地区</label>${flChipsHTML(Object.keys(FLCITY),D.region,'rg')}
  <label>交易方式</label>${flChipsHTML(['快递','面交','快递或面交'],D.way,'wy')}<label>有效期</label>${flChipsHTML([[3,'3 天'],[7,'7 天'],[14,'14 天'],[30,'30 天']],D.days,'dy')}`;
  $$('[data-ct]',s).forEach(c=>c.onclick=()=>{rd();D.cat=c.dataset.ct;paint()});$$('[data-rg]',s).forEach(c=>c.onclick=()=>{rd();D.region=c.dataset.rg;paint()});$$('[data-wy]',s).forEach(c=>c.onclick=()=>{rd();D.way=c.dataset.wy;paint()});$$('[data-dy]',s).forEach(c=>c.onclick=()=>{rd();D.days=+c.dataset.dy;paint()})};paint();
 $('[data-x]',s).onclick=closeSheet;$('[data-ok]',s).onclick=()=>{rd();const bmax=+D.bmax,bmin=+D.bmin||0;const err=!D.title.trim()?'写一个求购标题':!(bmax>0)?'填写预算上限':bmin>bmax?'预算下限不能高于上限':'';if(err){toast(err);return}
  const r=flMod(D.title+' '+D.target+' '+D.req);if(r&&r.lv===2){toast('包含违规内容「'+r.w+'」，不能发布',1800);return}
  const data={title:str(D.title,30),target:str(D.target,40),bmin,bmax,req:str(D.req,100),region:D.region,way:D.way,cat:D.cat||flGuessCat(D.title+D.target),exp:Date.now()+D.days*864e5};
  if(edit){Object.assign(edit,data);if(edit.st==='expired')edit.st='open';save();closeSheet();refreshLife();toast('已保存',900);return}
  const w=Object.assign({id:uid(),who:'me',ts:Date.now(),st:'open',replies:[]},data);f.wanted.unshift(w);flQ(9000,'wantResp',{id:w.id});flQ(32000,'wantResp',{id:w.id});save();closeSheet();refreshLife();toast('求购已发布 · 卖家会来联系你（模拟）',1500);setTimeout(()=>flWantDetail(w.id),350)}}
function flWantDetail(id){lifePush(E=>{const f=F();const w=f.wanted.find(x=>x.id===id);if(!w){pop();return}const mine=w.who==='me';
 E.innerHTML=subHead('wanted',`<div class="ib" data-mo>${I('more')}</div>`)+`<div class="scroll fl-sc" data-sc><div class="pad24"><div class="fl-wh" style="margin-top:6px">${mono(flMono(w.who),'fl-av')}<span>${esc(flName(w.who))}</span><i>${fmtFull(w.ts)} 发布</i></div><div class="ns qh1" style="margin-top:10px">${esc(w.title)}</div>
 <div class="fl-dpr" style="margin-top:6px"><b>${w.bmin?'¥'+z2(w.bmin)+'–'+z2(w.bmax):'≤ ¥'+z2(w.bmax)}</b><em>${w.st==='open'?'求购中 · 剩 '+flDays(w.exp):({closed:'已关闭',expired:'已到期',done:'已找到'})[w.st]}</em></div>
 ${[['目标物品',w.target],['要求',w.req],['分类',w.cat],['地区',w.region],['交易方式',w.way],['有效期至',tsFull(w.exp)]].filter(x=>x[1]).map(x=>`<div class="kv ro"><span>${x[0]}</span><span>${esc(x[1])}</span></div>`).join('')}
 <div class="qsec fl-qsec" style="padding:14px 0 4px"><b>卖家回应 ${w.replies.length}</b>${mine?'<span>点开可以聊天、看商品、接受报价</span>':''}</div>
 ${w.replies.length?w.replies.map(r=>{const it=flI(r.iid);const o=f.offers.find(x=>x.id===r.offer);return `<div class="fl-row" data-rp="${r.id}"><div class="photo" style="${bg(it?it.pics[0]:'')}"></div><div class="mt"><b>${esc(it?it.title:'商品已删除')}</b><span>${esc(flName(r.sid))} 报价 ¥${z2(r.price)}${o?' · '+FLOST[o.st]:''}</span><span class="g">${fmtFull(r.ts)}${r.sim?' · 模拟卖家':''}</span></div>${I('fwd','width:13px;height:13px')}</div>`}).join(''):`<div class="g" style="font-size:12.5px;padding:10px 0">${mine?'还没有卖家回应，稍等一下（模拟卖家会在几十秒内出现）。':'还没有人回应，你可以第一个带着商品来。'}</div>`}</div><div class="lend"></div></div>
 <div class="fl-bar">${mine?`${w.st==='open'?'<div class="btn o" data-close>关闭求购</div><div class="btn o" data-edit>编辑</div>':'<div class="btn o" data-edit>重新发布</div>'}<div class="btn d" data-ext>延长 7 天</div>`:`<div class="btn o" data-chat>联系 TA</div><div class="btn d ${w.st!=='open'?'dis':''}" data-offer>我有这个，去报价</div>`}</div>`;
 bindHead(E);$$('[data-rp]',E).forEach(d=>d.onclick=()=>{const r=w.replies.find(x=>x.id===d.dataset.rp);if(r&&f.chats[r.conv])flChat(r.conv);else if(r&&flI(r.iid))flItem(r.iid)});
 on(E,'[data-close]',()=>confirmSheet('close','关闭这条求购？','关闭后不再展示在广场，已有回应保留。','关闭',()=>{w.st='closed';save();refreshLife()}));on(E,'[data-edit]',()=>flWantedNew(null,w));
 on(E,'[data-ext]',()=>{w.exp=Math.max(w.exp,Date.now())+7*864e5;if(w.st==='expired')w.st='open';save();refreshLife();toast('已延长 7 天',900)});
 on(E,'[data-offer]',()=>{if(w.st!=='open'){toast('这条求购已结束');return}flWantOffer(w)});on(E,'[data-chat]',()=>flWantOffer(w,true));
 on(E,'[data-mo]',()=>actions(mine?[{t:'编辑',ic:'edit',fn:()=>flWantedNew(null,w)},{t:'删除',ic:'trash',dz:true,fn:()=>confirmSheet('delete','删除求购？','','删除',()=>{f.wanted=f.wanted.filter(x=>x!==w);save();pop();refreshLife()})}]:[{t:'对方主页',ic:'user',fn:()=>flSeller(w.who)},{t:'举报',ic:'flag',fn:()=>flReport('求购',w.id)}],w.title))})}
function flWantOffer(w,chatOnly){const f=F();const mine=f.items.filter(x=>x.sid==='me'&&flStatus(x)==='on'&&!x.free&&!x.swap);
 if(!mine.length){confirmSheet('wanted','你还没有在售的闲置','联系求购者需要关联一件商品。先发布一件吧。','去发布',()=>flPublish(null,{title:w.target||w.title.replace(/^求|^收/,''),cat:w.cat}));return}
 actions(mine.map(it=>({t:it.title+' · ¥'+z2(it.price),ic:'tag',fn:()=>{if(chatOnly){const c=flConv(w.who,it.id);if(!c.msgs.length){flSys(c.id,'来自求购「'+w.title+'」· 聊天已关联你的商品');flMsg(c.id,{from:'me',type:'item',iid:it.id})}flChat(c.id);return}
  form({cap:'offer',title:'给 TA 报价',fields:[{k:'p',label:'报价 ¥（求购预算 '+(w.bmin?z2(w.bmin)+'–':'≤ ')+z2(w.bmax)+'）',val:String(Math.min(it.price,w.bmax)),type:'number'},{k:'m',label:'留言',val:'看到你的求购，我这件挺合适的',type:'area',rows:2}],okT:'发送报价',onok:v=>{const p=parseFloat(v.p);if(!(p>0)){toast('填写报价');return false}if(p>it.price){toast('报价不能高于商品标价 ¥'+z2(it.price));return false}
   const c=flConv(w.who,it.id);flSys(c.id,'来自求购「'+w.title+'」· 聊天已关联你的商品');if(v.m)flMsg(c.id,{from:'me',type:'text',text:str(v.m,100)});flMsg(c.id,{from:'me',type:'item',iid:it.id});const o=flMkOffer(c,p,'seller');
   w.replies.unshift({id:uid(),sid:'me',iid:it.id,price:p,offer:o.id,conv:c.id,ts:Date.now()});flQ(5000,'wantDeal',{oid:o.id,wid:w.id});save();setTimeout(()=>flChat(c.id),300)}})}})),'选择要关联的商品')}
FLQ.wantDeal=d=>{const f=F();const o=f.offers.find(x=>x.id===d.oid);const w=f.wanted.find(x=>x.id===d.wid);if(!o||!w||o.st!=='pending')return;
 if(o.price<=w.bmax){o.st='accepted';o.lockUntil=Date.now()+2*36e5;flMsg(o.conv,{from:'them',type:'text',text:'正是我想要的！这个价可以，我现在下单。',sim:true});flQ(3000,'simOrder',{iid:o.iid,buyer:o.buyer,offer:o.id});w.st='done'}
 else{o.st='rejected';flMsg(o.conv,{from:'them',type:'text',text:'超出我的预算了，'+z2(w.bmax)+' 以内可以吗？',sim:true})}refreshLife()};
FLQ.wantResp=d=>{const f=F();const w=f.wanted.find(x=>x.id===d.id);if(!w||w.who!=='me'||w.st!=='open')return;const used=new Set(w.replies.map(r=>r.iid));
 const kw=String(w.target+' '+w.title).replace(/[求收购一台把个只本的二手想要找]/g,' ').split(/[\s,，、/]+/).filter(x=>x.length>=2);
 let it=flPublic().find(x=>x.sid!=='me'&&!used.has(x.id)&&flStatus(x)==='on'&&x.price>0&&x.price<=w.bmax*1.2&&kw.some(k=>x.title.includes(k)));
 if(!it&&w.replies.length)it=flPublic().find(x=>x.sid!=='me'&&!used.has(x.id)&&flStatus(x)==='on'&&x.cat===w.cat&&x.price>0&&x.price<=w.bmax*1.2);
 if(!it){const sid=flRandSeller();const pe=flS(sid);const price=Math.max(1,Math.round(Math.max(w.bmin||0,w.bmax*(.72+Math.random()*.22))));const t=(w.target||w.title.replace(/^求|^收/,'')).slice(0,24);
  it=flNormItem({id:uid(),sid,title:t+'，自用闲置',cat:w.cat,brand:'',model:'',price,orig:Math.round(price*2.2),cond:FLCOND[1+hash(t)%2],desc:'看到有人求购就挂出来了。'+(w.req?'符合你说的：'+w.req+'。':'')+'细节可以聊。',pics:[flCatPic(w.cat,t+sid)],city:pe.city,district:pe.district,ship:{express:true,meet:true,free:false,fee:8},tags:[],bargain:true,floor:Math.round(price*.9),eta:'24 小时内',ts:Date.now(),views:5,verify:'ok',gen:1,fromWant:w.id});f.items.unshift(it)}
 const c=flConv(it.sid,it.id);const price=Math.min(it.price,w.bmax);flMsg(c.id,{from:'sys',type:'sys',text:'来自你的求购「'+w.title+'」· 聊天已关联商品'});
 flMsg(c.id,{from:'them',type:'text',text:'你好，看到你的求购「'+w.title+'」，我这有一件，你看看合不合适。',sim:true});flMsg(c.id,{from:'them',type:'item',iid:it.id,sim:true});
 const o=flMkOffer(c,price,'seller');w.replies.unshift({id:uid(),sid:it.sid,iid:it.id,price,offer:o.id,conv:c.id,ts:Date.now(),sim:1});flN('offer','你的求购有新回应',flName(it.sid)+' 报价 ¥'+z2(price)+' · '+w.title,c.id);refreshLife()};

/* =========================================================
   2. 以物换物 Zolie Swap
   ========================================================= */
const FLSWST={req:'等待对方回应',agreed:'已同意 · 待确认条款',terms:'条款待对方确认',ship:'互寄中',meet:'待面交',done:'交换完成',rejected:'已拒绝',cancel:'已取消'};
function flSw2(id){return F().swaps.find(x=>x.id===id)}
function flSwapPlaza(tab0){let tab=tab0||'list';lifePush(E=>{const f=F();const L=flPublic().filter(it=>it.swap&&flStatus(it)==='on'&&it.sid!=='me');const mineIt=f.items.filter(it=>it.sid==='me'&&it.swap);const recs=f.swaps.slice().sort((a,b)=>b.ts-a.ts);
 E.innerHTML=subHead('zolie swap',`<div class="ib" data-new>${I('plus')}</div>`)+flTabsBar([['list','可交换'],['rec','交换记录 '+(recs.filter(r=>!['done','rejected','cancel'].includes(r.st)).length||'')],['mine','我发布的']],tab)+`<div class="scroll fl-sc" data-sc>
 ${tab==='list'?`<div class="pad24"><div class="ns qh1">以物换物</div><div class="g qsub">不花钱，用你不需要的换别人不需要的。交换对象是虚构的模拟用户。</div></div>${L.length?flFall(L):flEmpty('暂时没有可交换的闲置。')}`:
 tab==='rec'?`<div class="pad24">${recs.length?recs.map(r=>flSwapRow(r)).join(''):flEmpty('还没有交换记录。在可交换的闲置里点「申请交换」。')}</div>`:
 `<div class="pad24">${mineIt.length?mineIt.map(it=>`<div class="fl-row" data-it="${it.id}"><div class="photo" style="${bg(it.pics[0])}"></div><div class="mt"><b>${esc(it.title)}</b><span>想换：${esc(it.swap)}</span><span class="g">${FLST[flStatus(it)]}${it.swapped?' · 已换出':''} · 收到申请 ${f.swaps.filter(s=>s.dir==='in'&&s.get&&s.give.iids.includes(it.id)).length}</span></div></div>`).join(''):flEmpty('还没有发布交换。','<div class="lebt"><div class="btn o s" data-new2>发布交换</div></div>')}</div>`}<div class="lend"></div></div>`;
 bindHead(E);flBindFall(E);$$('[data-t]',E).forEach(t=>t.onclick=()=>{tab=t.dataset.t;refreshLife()});const nw=()=>flPublish(null,{swapMode:1,swap:'',price:'',bargain:false});on(E,'[data-new]',nw);on(E,'[data-new2]',nw);
 $$('[data-sw]',E).forEach(d=>d.onclick=()=>flSwapDetail(d.dataset.sw));$$('[data-it]',E).forEach(d=>d.onclick=()=>flItem(d.dataset.it))})}
function flSwapGetTitle(r){if(r.get.iid){const it=flI(r.get.iid);return it?it.title:r.get.title||'对方的闲置'}return r.get.text}
function flSwapGiveTitle(r){const a=r.give.iids.map(id=>{const it=flI(id);return it?it.title:'已删除的闲置'});if(r.give.text)a.push(r.give.text);return a.join(' + ')||'—'}
function flSwapRow(r){const gp=r.get.iid&&flI(r.get.iid);return `<div class="fl-ord" data-sw="${r.id}"><div class="fl-oh"><span>${esc(flName(r.peer))} · ${r.dir==='out'?'我发起':'对方发起'} · 模拟用户</span><em>${FLSWST[r.st]}</em></div><div class="fl-row"><div class="photo" style="${bg(gp?gp.pics[0]:(r.give.iids[0]&&flI(r.give.iids[0])?flI(r.give.iids[0]).pics[0]:'b:paper'))}"></div><div class="mt"><b>换入：${esc(flSwapGetTitle(r))}</b><span>换出：${esc(flSwapGiveTitle(r))}${r.cash?' · 我补差价 ¥'+z2(r.cash):''}</span><span class="g">${tsFull(r.ts)}</span></div></div></div>`}
function flSwapReq(it){const f=F();if(it.sid==='me'){toast('这是你自己发布的交换');return}if(flStatus(it)!=='on'){toast('商品'+FLST[flStatus(it)]);return}
 const act=f.swaps.find(s=>s.get.iid===it.id&&!['done','rejected','cancel'].includes(s.st));if(act){flSwapDetail(act.id);return}
 const busy=new Set([].concat(...f.swaps.filter(s=>!['done','rejected','cancel'].includes(s.st)).map(s=>s.give.iids)));const mine=f.items.filter(x=>x.sid==='me'&&['on','off'].includes(flStatus(x))&&!flReserved(x)&&!busy.has(x.id)&&!x.swapped);const sel=new Set();let text='',cash='',note='';
 const s=openSheet(`<div class="sh"><div class="cap">swap request</div><div class="ns">申请交换</div></div><div class="sc pad24" data-b></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>提交申请</div></div>`);
 const rd=()=>{const B=$('[data-b]',s);if($('[data-tx]',B)){text=$('[data-tx]',B).value;cash=$('[data-cs]',B).value;note=$('[data-nt]',B).value}};
 const paint=()=>{$('[data-b]',s).innerHTML=`<div class="fl-oit"><div class="photo" style="${bg(it.pics[0])}"></div><div><b>${esc(it.title)}</b><span>TA 想换：${esc(it.swap||'都可以聊')}</span></div></div>
  <label class="fl-lab">用我的闲置换（可多选）</label>${mine.length?mine.map(x=>`<div class="fl-row" data-sel="${x.id}"><span class="fl-ck ${sel.has(x.id)?'on':''}">${I('check','width:12px;height:12px;stroke:#fff')}</span><div class="photo" style="${bg(x.pics[0])}"></div><div class="mt"><b>${esc(x.title)}</b><span>${flPriceT(x)} · ${FLST[flStatus(x)]}</span></div></div>`).join(''):'<div class="g fl-small">你还没有可以拿来换的闲置，可以在下面描述。</div>'}
  <div class="fld"><label>或者描述你要拿来换的东西</label><input data-tx value="${esc(text)}" placeholder="如：两本小说"></div><div class="fl-2"><div class="fld"><label>我补差价 ¥（选填）</label><input data-cs type="number" inputmode="decimal" value="${esc(cash)}" placeholder="0"></div><div class="fld"><label>留言</label><input data-nt value="${esc(note)}" placeholder="选填"></div></div>
  <div class="g fl-small">提交后对方确认，双方再确认交换方式。差价同样走平台担保（模拟）。</div>`;$$('[data-sel]',s).forEach(r=>r.onclick=()=>{rd();const id=r.dataset.sel;sel.has(id)?sel.delete(id):sel.add(id);paint()})};paint();
 $('[data-x]',s).onclick=closeSheet;$('[data-ok]',s).onclick=()=>{rd();if(!sel.size&&!text.trim()){toast('选一件闲置或描述你要换的东西');return}const r0=flMod(text+' '+note);if(r0&&r0.lv===2){toast('包含违规内容');return}
  const c=flConv(it.sid,it.id);const r={id:uid(),dir:'out',peer:it.sid,get:{iid:it.id,title:it.title},give:{iids:[...sel],text:str(text,40)},cash:Math.max(0,r2(+cash||0)),note:str(note,80),st:'req',terms:null,conv:c.id,ship:{me:null,them:null},arrived:false,recv:{me:false,them:false},meet:{me:false,them:false},log:[{t:'你发起了交换申请',ts:Date.now()}],ts:Date.now()};
  f.swaps.unshift(r);flSys(c.id,'交换申请：用「'+flSwapGiveTitle(r)+'」换「'+it.title+'」'+(r.cash?' · 补差价 ¥'+z2(r.cash):''));if(r.note)flMsg(c.id,{from:'me',type:'text',text:r.note});flQ(5000,'swapResp',{id:r.id});save();closeSheet();toast('已提交交换申请',1000);setTimeout(()=>flSwapDetail(r.id),300)}}
FLQ.swapResp=d=>{const r=flSw2(d.id);if(!r||r.st!=='req')return;if(hash(r.id)%6===0){r.st='rejected';r.log.push({t:'对方拒绝了交换（模拟）',ts:Date.now()});flMsg(r.conv,{from:'them',type:'text',text:'谢谢，不过我暂时不太需要这些，抱歉～',sim:true});flN('trade','交换申请被拒绝',flSwapGetTitle(r),r.conv)}
 else{r.st='agreed';r.log.push({t:'对方同意交换（模拟）',ts:Date.now()});flMsg(r.conv,{from:'them',type:'text',text:'可以换！我们确认一下交换方式吧～',sim:true});flN('trade','交换申请已同意','去确认交换条款：'+flSwapGetTitle(r),r.conv)}refreshLife()};
function flSwapTerms(r){let way=r.get.iid&&flI(r.get.iid)&&!flI(r.get.iid).ship.express?'meet':'express';const s=openSheet(`<div class="sh"><div class="cap">terms</div><div class="ns">确认交换条款</div></div><div class="sc pad24" data-b></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>确认条款</div></div>`);
 const paint=()=>{$('[data-b]',s).innerHTML=`<div class="kv ro"><span>我换出</span><span>${esc(flSwapGiveTitle(r))}</span></div><div class="kv ro"><span>我换入</span><span>${esc(flSwapGetTitle(r))}</span></div>${r.cash?`<div class="kv ro"><span>我补差价</span><span>¥${z2(r.cash)}（钱包担保，模拟）</span></div>`:''}<label class="fl-lab">交换方式</label>${flChipsHTML([['express','快递互寄'],['meet','同城面交']],way,'wy')}
  ${way==='meet'?`<div class="fld"><label>面交地点</label><input data-pl value="${esc((flS(r.peer).district||'旧城区')+' 地铁站 A 口')}"></div><div class="fld"><label>面交时间</label><input data-tm value="明天 19:00"></div>`:'<div class="g fl-small">双方各自寄出并填写单号，收到后各自确认收货。</div>'}`;$$('[data-wy]',s).forEach(c=>c.onclick=()=>{way=c.dataset.wy;paint()})};paint();
 $('[data-x]',s).onclick=closeSheet;$('[data-ok]',s).onclick=()=>{if(r.cash&&!r.cashPaid){if(!pay(r.cash,{title:'ZOLIE FLEA 交换差价',sub:'担保中（模拟）',mono:'换'}))return;r.cashPaid=1}
  r.terms={way,place:way==='meet'?$('[data-pl]',s).value.trim():'',time:way==='meet'?$('[data-tm]',s).value.trim():'',me:true,them:false};r.st='terms';r.log.push({t:'你确认了交换条款：'+(way==='meet'?'面交 '+r.terms.place+' · '+r.terms.time:'快递互寄'),ts:Date.now()});flSys(r.conv,'交换条款：'+(way==='meet'?'同城面交 · '+r.terms.place+' · '+r.terms.time:'快递互寄'));flQ(4000,'swapTerms',{id:r.id});save();closeSheet();refreshLife()}}
FLQ.swapTerms=d=>{const r=flSw2(d.id);if(!r||r.st!=='terms')return;r.terms.them=true;r.st=r.terms.way==='meet'?'meet':'ship';r.log.push({t:'对方确认了条款，交换记录已生成（模拟）',ts:Date.now()});flMsg(r.conv,{from:'them',type:'text',text:r.st==='meet'?'好的，到时候见！':'好的，我今天就寄出，单号稍后发你。',sim:true});
 if(r.st==='ship')flQ(7000,'swapShipThem',{id:r.id});else flQ(15000,'swapMeetThem',{id:r.id});flN('trade','交换已确认',flSwapGetTitle(r),r.conv);refreshLife()};
FLQ.swapShipThem=d=>{const r=flSw2(d.id);if(!r||r.st!=='ship')return;const co=FLCO[hash(r.id)%FLCO.length];r.ship.them={co,no:'ZL'+String(Date.now()).slice(-10),ts:Date.now()};r.log.push({t:'对方已寄出 · '+co+'（模拟）',ts:Date.now()});flN('trade','交换对方已寄出',co,r.conv);flQ(15000,'swapArrive',{id:r.id});refreshLife()};
FLQ.swapArrive=d=>{const r=flSw2(d.id);if(!r||r.st!=='ship')return;r.arrived=true;r.log.push({t:'对方寄来的包裹已签收，请确认收货（模拟物流）',ts:Date.now()});flN('trade','交换包裹已签收','请确认收货：'+flSwapGetTitle(r),r.conv);refreshLife()};
FLQ.swapRecvThem=d=>{const r=flSw2(d.id);if(!r||r.st!=='ship')return;r.recv.them=true;r.log.push({t:'对方已确认收到你的物品（模拟）',ts:Date.now()});flSwapCheck(r);refreshLife()};
FLQ.swapMeetThem=d=>{const r=flSw2(d.id);if(!r||r.st!=='meet')return;r.meet.them=true;r.log.push({t:'对方已确认面交完成（模拟）',ts:Date.now()});flSwapCheck(r);refreshLife()};
function flSwapCheck(r){if((r.st==='ship'&&r.recv.me&&r.recv.them)||(r.st==='meet'&&r.meet.me&&r.meet.them)){r.st='done';r.doneAt=Date.now();const g=r.get.iid&&flI(r.get.iid);if(g){g.st='off';g.swapped=1}r.give.iids.forEach(id=>{const it=flI(id);if(it){it.st='off';it.swapped=1}});
 if(r.cash&&r.cashPaid)r.log.push({t:'差价 ¥'+z2(r.cash)+' 已由平台转给对方（模拟）',ts:Date.now()});if(r.cash&&r.dir==='in'&&r.cashPaid){}r.log.push({t:'交换完成',ts:Date.now()});flN('trade','交换完成',flSwapGetTitle(r),r.conv);save()}}
function flSwapDetail(id){lifePush(E=>{const f=F();const r=flSw2(id);if(!r){pop();return}const g=r.get.iid&&flI(r.get.iid);const steps=[['req','申请'],['agreed','同意'],['terms','确认条款'],[r.terms&&r.terms.way==='meet'?'meet':'ship',r.terms&&r.terms.way==='meet'?'面交':'互寄'],['done','完成']];const order=['req','agreed','terms','ship','meet','done'];const ci=order.indexOf(r.st);
 const acts=[];if(r.dir==='in'&&r.st==='req')acts.push(['rej','拒绝','o'],['acc','同意交换','d']);if(r.st==='agreed')acts.push(['cancel','取消','o'],['terms','确认交换条款','d']);if(['req','terms'].includes(r.st)&&r.dir==='out')acts.push(['cancel','取消申请','o']);
 if(r.st==='ship'){if(!r.ship.me)acts.push(['ship','填写我的寄出单号','d']);if(r.ship.them&&!r.recv.me)acts.push(['recv',r.arrived?'确认收到':'等待对方包裹',r.arrived?'d':'o dis'])}if(r.st==='meet'&&!r.meet.me)acts.push(['meetok','确认面交完成','d']);
 E.innerHTML=subHead('swap',`<div class="ib" data-cht>${I('chat')}</div>`)+`<div class="scroll fl-sc" data-sc><div class="pad24"><div class="fl-ost"><b>${FLSWST[r.st]}</b><span>与 ${esc(flName(r.peer))}（模拟用户）的交换 · ${r.dir==='out'?'我发起':'对方发起'}</span></div>
 ${['rejected','cancel'].includes(r.st)?'':`<div class="fl-steps">${steps.map((s,i)=>{const si=order.indexOf(s[0]);const done=ci>=si||(r.st==='meet'&&s[0]==='meet')||(r.st==='done');return `<div class="${done?'on':''}"><i></i><span>${s[1]}</span></div>`}).join('')}</div>`}
 <div class="fl-swb"><div><span class="cap">换入</span>${g?`<div class="photo" style="${bg(g.pics[0])}" data-gi></div>`:'<div class="fl-swt">'+I('gift','width:22px;height:22px')+'</div>'}<b>${esc(flSwapGetTitle(r))}</b></div><div class="fl-swi">${I('swap','width:20px;height:20px')}</div><div><span class="cap">换出</span>${r.give.iids[0]&&flI(r.give.iids[0])?`<div class="photo" style="${bg(flI(r.give.iids[0]).pics[0])}"></div>`:'<div class="fl-swt">'+I('gift','width:22px;height:22px')+'</div>'}<b>${esc(flSwapGiveTitle(r))}</b></div></div>
 ${[['补差价',r.cash?'¥'+z2(r.cash)+(r.cashPaid?' · 担保中（模拟）':' · 确认条款时支付'):''],['交换方式',r.terms?(r.terms.way==='meet'?'同城面交':'快递互寄'):'待确认'],['面交地点',r.terms&&r.terms.place],['面交时间',r.terms&&r.terms.time],['我寄出',r.ship.me?r.ship.me.co+' '+r.ship.me.no:''],['对方寄出',r.ship.them?r.ship.them.co+' '+r.ship.them.no:''],['我已收到',r.st==='ship'?(r.recv.me?'是':'否'):''],['对方已收到',r.st==='ship'||r.st==='done'&&r.terms&&r.terms.way==='express'?(r.recv.them?'是':'否'):''],['留言',r.note]].filter(x=>x[1]).map(x=>`<div class="kv ro"><span>${x[0]}</span><span>${esc(x[1])}</span></div>`).join('')}
 <div class="qsec fl-qsec" style="padding:14px 0 4px"><b>交换记录</b></div>${r.log.slice().reverse().map(l=>`<div class="fl-log"><i></i><div>${esc(l.t)}<span>${tsFull(l.ts)}</span></div></div>`).join('')}</div><div class="lend"></div></div>${acts.length?`<div class="fl-bar">${acts.map(a=>`<div class="btn ${a[2]}" data-a="${a[0]}">${a[1]}</div>`).join('')}</div>`:''}`;
 bindHead(E);on(E,'[data-gi]',()=>g&&flItem(g.id));on(E,'[data-cht]',()=>{if(f.chats[r.conv])flChat(r.conv)});
 $$('[data-a]',E).forEach(b=>b.onclick=()=>({acc:()=>{r.st='agreed';r.log.push({t:'你同意了交换',ts:Date.now()});flSys(r.conv,'你同意了交换');save();refreshLife()},rej:()=>{r.st='rejected';r.log.push({t:'你拒绝了交换',ts:Date.now()});flSys(r.conv,'你拒绝了交换');save();refreshLife()},
  cancel:()=>confirmSheet('cancel','取消这次交换？','','取消交换',()=>{r.st='cancel';if(r.cashPaid){zRefund(r.cash,'交换差价退回',flSwapGetTitle(r),'换');r.cashPaid=0}r.log.push({t:'你取消了交换',ts:Date.now()});flSys(r.conv,'交换已取消');save();refreshLife()}),terms:()=>flSwapTerms(r),
  ship:()=>form({cap:'ship',title:'填写寄出单号',fields:[{k:'co',label:'快递公司',val:FLCO[0]},{k:'no',label:'单号（8–20 位字母或数字）',ph:'SF1234567890'}],okT:'确认寄出',onok:v=>{if(!/^[A-Za-z0-9]{8,20}$/.test(v.no)){toast('单号格式不对');return false}r.ship.me={co:v.co||FLCO[0],no:v.no,ts:Date.now()};r.log.push({t:'你已寄出 · '+r.ship.me.co+' '+v.no,ts:Date.now()});flQ(15000,'swapRecvThem',{id:r.id});save();refreshLife()}}),
  recv:()=>{if(!r.arrived){toast('对方包裹还在路上（模拟物流）');return}confirmSheet('receive','确认收到对方的物品？','','确认收到',()=>{r.recv.me=true;r.log.push({t:'你已确认收到',ts:Date.now()});flSwapCheck(r);save();refreshLife()})},
  meetok:()=>confirmSheet('meet','确认面交完成？','','确认',()=>{r.meet.me=true;r.log.push({t:'你已确认面交完成',ts:Date.now()});flSwapCheck(r);save();refreshLife()})})[b.dataset.a]())})}

/* =========================================================
   3. 免费领取 Zolie Free
   ========================================================= */
const FLCLST=['申请中','已同意','已领取','已拒绝'];
function flFreePlaza(tab0){let tab=tab0||'list';lifePush(E=>{const f=F();const L=flPublic().filter(it=>it.free&&flStatus(it)==='on');const my=f.claims.filter(c=>c.who==='me');const given=f.claims.filter(c=>c.owner==='me');
 E.innerHTML=subHead('zolie free',`<div class="ib" data-new>${I('plus')}</div>`)+flTabsBar([['list','免费领走'],['mine','我的申请 '+(my.filter(c=>c.st==='申请中'||c.st==='已同意').length||'')],['given','我送出的 '+(given.filter(c=>c.st==='申请中').length||'')]],tab)+`<div class="scroll fl-sc" data-sc>
 ${tab==='list'?`<div class="pad24"><div class="ns qh1">免费领走</div><div class="g qsub">申请领取 → 送出的人同意 → 领取。送东西的人是虚构的模拟用户。</div></div>${L.length?flFall(L):flEmpty('暂时没有免费的闲置。')}`:
 `<div class="pad24">${(tab==='mine'?my:given).length?(tab==='mine'?my:given).map(c=>{const it=flI(c.iid);return `<div class="fl-row" data-cl="${c.id}"><div class="photo" style="${bg(it?it.pics[0]:'')}"></div><div class="mt"><b>${esc(it?it.title:'已删除')}</b><span>${tab==='mine'?'送出人 '+esc(flName(c.owner)):'申请人 '+esc(flName(c.who))+' · 模拟用户'} · ${esc(c.way)}</span><span class="g">${esc(c.msg||'')}</span></div><em class="fl-cls ${c.st==='已拒绝'?'dim':''}">${c.st}</em></div>`}).join(''):flEmpty(tab==='mine'?'还没有申请过。':'还没有人申请你送出的东西。发布免费闲置后，模拟用户会来申请。',tab==='given'?'<div class="lebt"><div class="btn o s" data-new2>免费送出</div></div>':'')}</div>`}<div class="lend"></div></div>`;
 bindHead(E);flBindFall(E);$$('[data-t]',E).forEach(t=>t.onclick=()=>{tab=t.dataset.t;refreshLife()});const nw=()=>flPublish(null,{free:1,price:0});on(E,'[data-new]',nw);on(E,'[data-new2]',nw);$$('[data-cl]',E).forEach(d=>d.onclick=()=>flClaimDetail(d.dataset.cl))})}
function flClaim(it){const f=F();if(it.sid==='me'){toast('这是你送出的东西');return}if(flStatus(it)!=='on'){toast('已经送出或下架了');return}const ex=f.claims.find(c=>c.iid===it.id&&c.who==='me'&&c.st!=='已拒绝');if(ex){flClaimDetail(ex.id);return}
 let way=it.ship.meet?'自取':'邮寄（运费到付）';const s=openSheet(`<div class="sh"><div class="cap">claim</div><div class="ns">申请领取</div></div><div class="sc pad24"><div class="fl-oit"><div class="photo" style="${bg(it.pics[0])}"></div><div><b>${esc(it.title)}</b><span>${esc(flName(it.sid))} · ${esc(it.district)}</span></div></div><div class="fld"><label>想对 TA 说</label><textarea data-m rows="3" placeholder="说说你为什么需要它，送出的人会据此决定">刚好需要，会好好用的，谢谢！</textarea></div><label class="fl-lab">领取方式</label><div data-w></div><div class="g fl-small">送出人同意后会通知你，领取后记得点「确认已领取」。</div></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>提交申请</div></div>`);
 const pw=()=>{$('[data-w]',s).innerHTML=flChipsHTML([it.ship.meet?'自取':'',it.ship.express?'邮寄（运费到付）':''].filter(Boolean),way,'wy');$$('[data-wy]',s).forEach(c=>c.onclick=()=>{way=c.dataset.wy;pw()})};pw();
 $('[data-x]',s).onclick=closeSheet;$('[data-ok]',s).onclick=()=>{const m=$('[data-m]',s).value.trim();const r=flMod(m);if(r&&r.lv===2){toast('包含违规内容');return}const c=flConv(it.sid,it.id);
  const cl={id:uid(),iid:it.id,who:'me',owner:it.sid,st:'申请中',msg:str(m,100),way,conv:c.id,ts:Date.now(),log:[{t:'你提交了领取申请',ts:Date.now()}]};f.claims.unshift(cl);flSys(c.id,'领取申请 · '+way);if(m)flMsg(c.id,{from:'me',type:'text',text:cl.msg});flQ(6000,'claimResp',{id:cl.id});save();closeSheet();toast('已申请，等待对方同意',1100);setTimeout(()=>flClaimDetail(cl.id),300)}}
function flCl(id){return F().claims.find(x=>x.id===id)}
FLQ.claimResp=d=>{const f=F();const cl=flCl(d.id);if(!cl||cl.st!=='申请中')return;const it=flI(cl.iid);const taken=f.claims.some(x=>x.iid===cl.iid&&x!==cl&&['已同意','已领取'].includes(x.st));
 if(it&&flStatus(it)==='on'&&!taken){cl.st='已同意';cl.log.push({t:'对方同意了你的申请（模拟）',ts:Date.now()});flMsg(cl.conv,{from:'them',type:'text',text:cl.way==='自取'?'可以呀，送你了～我在'+it.district+'，这两天晚上来拿就行。':'可以的，我明天寄出，运费到付哦。',sim:true});flN('trade','领取申请已同意',it.title,cl.conv)}
 else{cl.st='已拒绝';cl.log.push({t:'对方婉拒了申请（模拟）',ts:Date.now()});flMsg(cl.conv,{from:'them',type:'text',text:'不好意思，已经答应送给别人了。',sim:true});flN('trade','领取申请未通过',it?it.title:'',cl.conv)}refreshLife()};
FLQ.claimPicked=d=>{const cl=flCl(d.id);if(!cl||cl.st!=='已同意')return;cl.st='已领取';cl.log.push({t:'对方已领取（模拟）',ts:Date.now()});const it=flI(cl.iid);if(it){it.st='off';it.gone=1}flN('trade','你送出的东西已被领走',it?it.title:'',cl.conv);refreshLife()};
function flClaimDetail(id){lifePush(E=>{const f=F();const cl=flCl(id);if(!cl){pop();return}const it=flI(cl.iid);const mineOwn=cl.owner==='me';const acts=[];
 if(mineOwn&&cl.st==='申请中')acts.push(['no','拒绝','o'],['ok','同意送给 TA','d']);if(!mineOwn&&cl.st==='申请中')acts.push(['cancel','撤回申请','o']);if(!mineOwn&&cl.st==='已同意')acts.push(['got','确认已领取','d']);
 E.innerHTML=subHead('claim',`<div class="ib" data-cht>${I('chat')}</div>`)+`<div class="scroll fl-sc" data-sc><div class="pad24"><div class="fl-ost"><b>${cl.st}</b><span>${mineOwn?esc(flName(cl.who))+'（模拟用户）申请领取你送出的东西':'向 '+esc(flName(cl.owner))+' 申请领取'}</span></div>
 <div class="fl-steps">${['申请中','已同意','已领取'].map((s,i)=>`<div class="${FLCLST.indexOf(cl.st)>=i&&cl.st!=='已拒绝'?'on':''}"><i></i><span>${s}</span></div>`).join('')}</div>
 ${it?`<div class="fl-row" data-it><div class="photo" style="${bg(it.pics[0])}"></div><div class="mt"><b>${esc(it.title)}</b><span>免费 · ${esc(it.district)}</span></div></div>`:''}
 ${[['领取方式',cl.way],['留言',cl.msg],['申请时间',tsFull(cl.ts)]].filter(x=>x[1]).map(x=>`<div class="kv ro"><span>${x[0]}</span><span>${esc(x[1])}</span></div>`).join('')}
 ${mineOwn?`<div class="qsec fl-qsec" style="padding:14px 0 4px"><b>这件东西的全部申请</b></div>${f.claims.filter(x=>x.iid===cl.iid).map(x=>`<div class="kv ro"><span>${esc(flName(x.who))}</span><span>${x.st}</span></div>`).join('')}`:''}
 <div class="qsec fl-qsec" style="padding:14px 0 4px"><b>记录</b></div>${cl.log.slice().reverse().map(l=>`<div class="fl-log"><i></i><div>${esc(l.t)}<span>${tsFull(l.ts)}</span></div></div>`).join('')}</div><div class="lend"></div></div>${acts.length?`<div class="fl-bar">${acts.map(a=>`<div class="btn ${a[2]}" data-a="${a[0]}">${a[1]}</div>`).join('')}</div>`:''}`;
 bindHead(E);on(E,'[data-it]',()=>it&&flItem(it.id));on(E,'[data-cht]',()=>{if(f.chats[cl.conv])flChat(cl.conv)});
 $$('[data-a]',E).forEach(b=>b.onclick=()=>({ok:()=>{cl.st='已同意';cl.log.push({t:'你同意送给 TA',ts:Date.now()});f.claims.filter(x=>x.iid===cl.iid&&x!==cl&&x.st==='申请中').forEach(x=>{x.st='已拒绝';x.log.push({t:'已送给其他人，自动拒绝',ts:Date.now()})});flSys(cl.conv,'你同意了领取申请');flQ(12000,'claimPicked',{id:cl.id});save();refreshLife()},
  no:()=>{cl.st='已拒绝';cl.log.push({t:'你拒绝了申请',ts:Date.now()});flSys(cl.conv,'你拒绝了领取申请');save();refreshLife()},cancel:()=>{cl.st='已拒绝';cl.log.push({t:'你撤回了申请',ts:Date.now()});save();refreshLife()},
  got:()=>confirmSheet('claim','确认已经领到了？','','确认已领取',()=>{cl.st='已领取';cl.log.push({t:'你确认已领取',ts:Date.now()});if(it){it.st='off';it.gone=1}flSys(cl.conv,'已领取，谢谢！');save();refreshLife()})})[b.dataset.a]())})}

/* =========================================================
   4. 闲置合集 Collection
   ========================================================= */
function flCo(id){return F().colls.find(x=>x.id===id)}
function flCollCover(c){if(c.cover)return c.cover;const it=c.ids.map(flI).find(Boolean);return it?it.pics[0]:'b:paper'}
function flColls(tab0){let tab=tab0||'rec';lifePush(E=>{const f=F();const L=tab==='mine'?f.colls.filter(c=>c.by==='me'):f.colls.filter(c=>c.by!=='me'&&c.pub&&!flBlocked(c.by));
 E.innerHTML=subHead('collection',`<div class="ib" data-new>${I('plus')}</div>`)+flTabsBar([['rec','推荐合集'],['mine','我的合集']],tab)+`<div class="scroll fl-sc" data-sc><div class="pad24"><div class="ns qh1">闲置合集</div><div class="g qsub">把闲置整理成主题清单，方便分享。</div>
 ${L.length?`<div class="fl-cog">${L.map(c=>`<div data-co="${c.id}"><div class="photo" style="${bg(flCollCover(c))}"></div><b>${esc(c.title)}</b><span>${c.ids.filter(flI).length} 件 · ${esc(flName(c.by))}${c.by==='me'?(c.pub?' · 公开':' · 私密'):''}</span></div>`).join('')}</div>`:flEmpty(tab==='mine'?'还没有合集。':'暂时没有合集。','<div class="lebt"><div class="btn o s" data-new2>新建合集</div></div>')}</div><div class="lend"></div></div>`;
 bindHead(E);$$('[data-t]',E).forEach(t=>t.onclick=()=>{tab=t.dataset.t;refreshLife()});const nw=()=>flCollEdit(null,c=>flColl(c.id));on(E,'[data-new]',nw);on(E,'[data-new2]',nw);$$('[data-co]',E).forEach(d=>d.onclick=()=>flColl(d.dataset.co))})}
function flCollEdit(c,after,firstIid){const f=F();form({cap:'collection',title:c?'编辑合集':'新建合集',fields:[{k:'title',label:'名称',val:c?c.title:'',max:20,ph:'如：搬家急出'},{k:'desc',label:'描述',val:c?c.desc:'',type:'area',rows:2,ph:'选填'}],okT:c?'保存':'创建',onok:v=>{if(!v.title){toast('写一个名称');return false}const r=flMod(v.title+' '+v.desc);if(r&&r.lv===2){toast('包含违规内容');return false}
 if(c){c.title=str(v.title,20);c.desc=str(v.desc,100)}else{c={id:uid(),by:'me',title:str(v.title,20),desc:str(v.desc,100),ids:firstIid?[firstIid]:[],pub:true,cover:'',ts:Date.now()};f.colls.unshift(c)}save();refreshLife();toast(firstIid?'已加入新合集':'已保存',900);after&&setTimeout(()=>after(c),300)}})}
function flAddToColl(it){const f=F();const my=f.colls.filter(c=>c.by==='me');actions(my.map(c=>({t:c.title+(c.ids.includes(it.id)?' · 已在合集中':''),ic:'coll',fn:()=>{if(c.ids.includes(it.id)){c.ids=c.ids.filter(x=>x!==it.id);toast('已从「'+c.title+'」移除',900)}else{c.ids.push(it.id);toast('已加入「'+c.title+'」',900)}save();refreshLife()}})).concat([{t:'新建合集',ic:'plus',fn:()=>flCollEdit(null,null,it.id)}]),'加入合集')}
function flColl(id){lifePush(E=>{const f=F();const c=flCo(id);if(!c){pop();return}const mine=c.by==='me';const L=c.ids.map(flI).filter(Boolean);
 E.innerHTML=subHead('collection',`<div class="ib" data-sh>${I('share')}</div>${mine?`<div class="ib" data-mo>${I('more')}</div>`:''}`)+`<div class="scroll fl-sc" data-sc><div class="photo fl-cocov" style="${bg(flCollCover(c))}"></div><div class="pad24"><div class="ns qh1">${esc(c.title)}</div><div class="g qsub">${esc(flName(c.by))} · ${L.length} 件${mine?' · '+(c.pub?'公开':'私密'):''}</div>${c.desc?`<div class="fl-desc">${esc(c.desc)}</div>`:''}
 ${mine?`<div class="chips" style="padding:10px 0"><span class="chip" data-a="edit">编辑信息</span><span class="chip" data-a="cover">更换封面</span><span class="chip" data-a="mng">管理和排序</span><span class="chip" data-a="pub">${c.pub?'设为私密':'设为公开'}</span></div>`:''}</div>
 ${L.length?flFall(L):flEmpty('合集里还没有闲置。'+(mine?'在商品详情的「…」或长按商品卡片，选「加入合集」。':''))}<div class="lend"></div></div>`;
 bindHead(E);flBindFall(E);const share=()=>actions([{t:'复制合集链接',ic:'link',fn:()=>{navigator.clipboard&&navigator.clipboard.writeText('https://zolise.github.io/#flea-coll='+c.id).catch(()=>{});toast('链接已复制',900)}},{t:'分享给角色',ic:'chat',fn:()=>pickRole('分享给',r=>{sendCard(r.id,{ic:'coll',tag:'合集',title:c.title,sub:'ZOLIE FLEA · '+L.length+' 件闲置'});toast('已分享给 '+r.name)})}],'分享合集');on(E,'[data-sh]',()=>{if(!c.pub&&mine){toast('私密合集不能分享，先设为公开');return}share()});
 const A={edit:()=>flCollEdit(c),cover:()=>actions(L.slice(0,10).map(x=>({t:'用「'+x.title.slice(0,12)+'」做封面',ic:'img',fn:()=>{c.cover=x.pics[0];save();refreshLife()}})).concat([{t:'从相册上传',ic:'camera',fn:async()=>{const ks=await flPickImgs(false);if(ks[0]){c.cover=ks[0];save();refreshLife()}}},{t:'恢复默认',ic:'undo',fn:()=>{c.cover='';save();refreshLife()}}]),'更换封面'),mng:()=>flCollManage(c),pub:()=>{c.pub=!c.pub;save();refreshLife();toast(c.pub?'已公开':'已设为私密，只有你能看到',1100)}};
 $$('[data-a]',E).forEach(b=>b.onclick=()=>A[b.dataset.a]());on(E,'[data-mo]',()=>actions([{t:'编辑信息',ic:'edit',fn:A.edit},{t:'更换封面',ic:'img',fn:A.cover},{t:'管理和排序',ic:'list',fn:A.mng},{t:c.pub?'设为私密':'设为公开',ic:'lock',fn:A.pub},{t:'删除合集',ic:'trash',dz:true,fn:()=>confirmSheet('delete','删除合集？','合集里的闲置不受影响。','删除',()=>{f.colls=f.colls.filter(x=>x!==c);save();pop();refreshLife()})}],c.title))})}
function flCollManage(c){flPage('manage',()=>{const L=c.ids.map(flI).filter(Boolean);return `<div class="pad24"><div class="ns qh1">管理合集</div><div class="g qsub">调整顺序或移除，第一件默认做封面</div>${L.map((it,i)=>`<div class="fl-row"><div class="photo" style="${bg(it.pics[0])}"></div><div class="mt"><b>${esc(it.title)}</b><span>${flPriceT(it)} · ${FLST[flStatus(it)]}</span></div><div class="ib" data-up="${i}">${I('up','width:16px;height:16px')}</div><div class="ib" data-dn="${i}">${I('dn','width:16px;height:16px')}</div><div class="ib" data-rm="${i}">${I('x','width:16px;height:16px')}</div></div>`).join('')||flEmpty('合集是空的。')}
 <div class="lebt" style="margin-top:12px"><div class="btn o s" data-add>从收藏添加</div></div></div>`},E=>{const L=()=>c.ids.filter(flI);
 $$('[data-up]',E).forEach(b=>b.onclick=()=>{const a=L();const i=+b.dataset.up;if(i>0){[a[i-1],a[i]]=[a[i],a[i-1]];c.ids=a;save();refreshLife()}});$$('[data-dn]',E).forEach(b=>b.onclick=()=>{const a=L();const i=+b.dataset.dn;if(i<a.length-1){[a[i+1],a[i]]=[a[i],a[i+1]];c.ids=a;save();refreshLife()}});
 $$('[data-rm]',E).forEach(b=>b.onclick=()=>{const a=L();a.splice(+b.dataset.rm,1);c.ids=a;save();refreshLife();toast('已移除',800)});
 on(E,'[data-add]',()=>{const fv=F().fav.map(flI).filter(x=>x&&!c.ids.includes(x.id));if(!fv.length){toast('收藏里没有可以添加的闲置');return}actions(fv.map(x=>({t:x.title,ic:'heart',fn:()=>{c.ids.push(x.id);save();refreshLife()}})),'从收藏添加')})})}

/* =========================================================
   5. Zolie Price 价格查询
   ========================================================= */
function flPriceStats(L){const ps=L.map(d=>d.price).sort((a,b)=>a-b);const n=ps.length;if(!n)return null;const med=n%2?ps[(n-1)/2]:(ps[n/2-1]+ps[n/2])/2;return{n,min:ps[0],max:ps[n-1],med:Math.round(med),avg:Math.round(ps.reduce((a,b)=>a+b,0)/n),ps}}
function flHisto(ps){const mn=ps[0],mx=ps[ps.length-1];const B=6;const w=Math.max(1,(mx-mn)/B);const c=new Array(B).fill(0);ps.forEach(p=>c[Math.min(B-1,Math.floor((p-mn)/w))]++);const top=Math.max(...c);
 return `<div class="fl-histo">${c.map((n,i)=>`<div><i style="height:${Math.max(4,n/top*80)}px"></i><b>${n}</b><span>¥${z2(Math.round(mn+i*w))}</span></div>`).join('')}</div>`}
function flPricePage(q0){let q=typeof q0==='string'?q0:'',cat='';lifePush(E=>{const f=F();const qs=flNormK(q);const has=qs||cat;
 const D=has?f.deals.filter(d=>(!cat||d.cat===cat)&&(!qs||flNormK(d.title+d.brand+d.model+d.cat).includes(qs))):[];const st=flPriceStats(D);const cur=has?f.items.filter(it=>it.st==='on'&&it.price>0&&flStatus(it)==='on'&&(!cat||it.cat===cat)&&(!qs||flNormK(it.title+it.brand+it.model+it.cat).includes(qs))):[];const cs=flPriceStats(cur);
 E.innerHTML=subHead('zolie price')+`<div class="scroll fl-sc" data-sc><div class="pad24"><div class="ns qh1">Zolie Price</div><div class="g qsub">只统计平台内已完成的成交（含示例成交数据），不抓取站外价格。少于 3 笔显示数据不足。</div>
 <div class="fl-sin on" style="margin:12px 0 6px">${I('search','width:15px;height:15px;stroke:#999')}<input data-q value="${esc(q)}" placeholder="关键词、品牌或型号" enterkeyhint="search"><span class="fl-sgo" data-go>查询</span></div>
 ${flChipsHTML([['','全部分类'],...FLC.slice(1,13)],cat,'ct')}
 ${!has?`<div class="qsec fl-qsec" style="padding:14px 0 4px"><b>热门查询</b></div><div class="chips" style="flex-wrap:wrap">${['耳机','声屿','大衣','掌机','吉他','键盘','香水','露营'].map(s=>`<span class="chip" data-h="${s}">${s}</span>`).join('')}</div>`:
 `<div class="fl-box"><div class="fl-bh">${I('scale','width:15px;height:15px')}<b>历史成交</b><span>${D.length} 笔${D.filter(d=>d.demo).length?' · 含 '+D.filter(d=>d.demo).length+' 笔示例':''}</span></div>
 ${st&&st.n>=3?`<div class="fl-pref"><div><b>¥${z2(st.med)}</b><span>中位价</span></div><div><b>¥${z2(st.min)}–${z2(st.max)}</b><span>成交区间</span></div><div><b>¥${z2(st.avg)}</b><span>平均价</span></div></div><div class="g fl-small">价格分布</div>${flHisto(st.ps)}`:`<div class="fl-nodata"><b>数据不足</b><span>符合条件的成交只有 ${D.length} 笔，至少 3 笔才给出参考价。</span></div>`}</div>
 <div class="fl-box"><div class="fl-bh">${I('tag','width:15px;height:15px')}<b>当前在售标价</b><span>${cur.length} 件 · 仅供对比</span></div>${cs?`<div class="fl-pref"><div><b>¥${z2(cs.min)}</b><span>最低</span></div><div><b>¥${z2(cs.med)}</b><span>中位</span></div><div><b>¥${z2(cs.max)}</b><span>最高</span></div></div>`:'<div class="g fl-small">没有在售的同类闲置。</div>'}</div>
 ${D.length?`<div class="qsec fl-qsec" style="padding:14px 0 4px"><b>成交记录</b></div>${D.slice().sort((a,b)=>b.ts-a.ts).slice(0,20).map(d=>`<div class="kv ro"><span>${esc(d.title.slice(0,16))} · ${esc(d.cond)}${d.demo?' <em class="fl-demo">示例</em>':''}</span><span>¥${z2(d.price)} · ${ymd(new Date(d.ts)).slice(5)}</span></div>`).join('')}`:''}
 ${cur.length?`<div class="qsec fl-qsec" style="padding:14px 0 4px"><b>在售</b></div>`:''}`}</div>${cur.length?flFall(cur.slice(0,8)):''}<div class="lend"></div></div>`;
 bindHead(E);flBindFall(E);const inp=$('[data-q]',E);const go=()=>{q=inp.value.trim();refreshLife()};inp.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)go()};on(E,'[data-go]',go);$$('[data-h]',E).forEach(c=>c.onclick=()=>{q=c.dataset.h;refreshLife()});$$('[data-ct]',E).forEach(c=>c.onclick=()=>{cat=c.dataset.ct;refreshLife()})})}
function flPubTip(D){if(!D.cat&&!D.title)return null;let r=null;if(D.cat&&D.brand)r=flPriceRef({cat:D.cat,brand:D.brand,model:D.model,title:D.title});if((!r||!r.ok)&&String(D.title).trim().length>=2){const k=String(D.title).trim().slice(0,4);const x=flPriceQuery(k);if(x.ok)r=Object.assign({k},x)}if((!r||!r.ok)&&D.cat){const st=flPriceStats(F().deals.filter(d=>d.cat===D.cat));if(st&&st.n>=3)r={ok:true,n:st.n,min:st.min,max:st.max,med:st.med,byCat:1}}return r||{ok:false,n:0}}

/* =========================================================
   6. 降价提醒 Price Drop
   ========================================================= */
function flCheckPrices(manual){const f=F();const favs=new Set(f.fav);f.drops=f.drops.filter(d=>favs.has(d.id));f.fav.forEach(id=>{if(!f.drops.some(d=>d.id===id)){const it=flI(id);if(it)f.drops.push({id,price:it.price,st:flStatus(it)})}});let n=0;
 f.drops.forEach(d=>{const it=flI(d.id);if(!it||it.sid==='me')return;const st=flStatus(it);let a=null;
  if(d.st!=='on'&&st==='on')a={kind:'back',t:'重新上架',text:it.title+' 又可以买了 · ¥'+z2(it.price)};else if(st==='on'&&it.price<d.price)a={kind:'drop',t:'降价提醒',text:it.title+' ¥'+z2(d.price)+' → ¥'+z2(it.price)};else if(st==='on'&&it.price>d.price)a={kind:'adjust',t:'价格调整',text:it.title+' ¥'+z2(d.price)+' → ¥'+z2(it.price)};
  if(a){f.alerts.unshift({id:uid(),iid:it.id,kind:a.kind,from:d.price,to:it.price,ts:Date.now(),read:false});f.alerts=f.alerts.slice(0,100);flN('price',a.t,a.text,it.id);n++}d.price=it.price;d.st=st});if(n||manual)save();return n}
FLQ.relist=d=>{const it=flI(d.id);if(!it||it.st!=='off'||it.sid==='me'||it.gone||it.swapped)return;it.st='on';it.ts=Date.now()};
function flSimAdjust(){const f=F();const pool=flPublic().filter(it=>it.sid!=='me'&&flStatus(it)==='on'&&it.price>10&&!it.free&&!it.swap);if(!pool.length)return;const fav=pool.filter(it=>f.fav.includes(it.id));const src=fav.length&&Math.random()<.6?fav:pool;const it=src[Math.floor(Math.random()*src.length)];const r=Math.random();
 if(r<.7){const np=Math.max(1,Math.round(it.price*(.85+Math.random()*.1)));it.dropFrom=it.price;it.dropTs=Date.now();it.price=np;if(it.floor>np)it.floor=np}else if(r<.85){it.price=Math.round(it.price*1.06);it.adjTs=Date.now()}else if(!flReserved(it)){it.st='off';flQ(45000,'relist',{id:it.id})}}
function flDrops(){flPage('price drop',()=>{const f=F();flCheckPrices();const L=f.alerts;const W=f.drops.map(d=>({d,it:flI(d.id)})).filter(x=>x.it);L.forEach(a=>a.read=true);
 return `<div class="pad24"><div class="ns qh1">降价提醒</div><div class="g qsub">收藏的闲置降价、重新上架或调价时，会出现在这里、消息中心和锁屏通知。卖家调价是模拟的。</div>
 <div class="kv" data-sw2><span>降价提醒通知</span>${flSw(f.nset.price!==false)}</div><div class="lebt" style="margin:10px 0"><div class="btn d s" data-chk>检查价格</div></div>
 <div class="qsec fl-qsec" style="padding:10px 0 4px"><b>提醒记录 ${L.length}</b>${L.length?'<span data-clr>清空</span>':''}</div>
 ${L.length?L.map(a=>{const it=flI(a.iid);return `<div class="fl-row" data-it="${a.iid}"><div class="photo" style="${bg(it?it.pics[0]:'')}"></div><div class="mt"><b>${esc(it?it.title:'商品已删除')}</b><span>${({drop:'降价',back:'重新上架',adjust:'调价'})[a.kind]} · ${a.kind==='back'?'¥'+z2(a.to):'¥'+z2(a.from)+' → ¥'+z2(a.to)}</span><span class="g">${fmtFull(a.ts)}</span></div><em class="fl-cls">${a.kind==='drop'?'↓ ¥'+z2(a.from-a.to):a.kind==='back'?'可购买':'↑'}</em></div>`}).join(''):'<div class="g" style="font-size:12.5px;padding:10px 0">还没有提醒。收藏一些闲置，降价时会通知你。</div>'}
 <div class="qsec fl-qsec" style="padding:14px 0 4px"><b>正在关注 ${W.length}</b></div>${W.map(({d,it})=>`<div class="fl-row" data-it="${it.id}"><div class="photo" style="${bg(it.pics[0])}"></div><div class="mt"><b>${esc(it.title)}</b><span>${flPriceT(it)} · ${FLST[flStatus(it)]}</span></div></div>`).join('')||'<div class="g" style="font-size:12.5px">收藏的闲置会自动加入关注。</div>'}</div>`},
 E=>{const f=F();$$('[data-it]',E).forEach(d=>d.onclick=()=>flItem(d.dataset.it));on(E,'[data-chk]',()=>{const n=flCheckPrices(true);refreshLife();toast(n?'发现 '+n+' 条价格变化':'已检查 '+f.drops.length+' 件收藏，价格没有变化',1400)});on(E,'[data-clr]',()=>{f.alerts=[];save();refreshLife()});on(E,'[data-sw2]',()=>{f.nset.price=f.nset.price===false;save();refreshLife()})})}

/* =========================================================
   7. 验证说明 Verification
   ========================================================= */
function flVfyText(it){const v=it.vfy;if(!v)return'未提交材料';return({pending:'材料审核中（模拟）',passed:'材料已审核（模拟）',rejected:'材料未通过：'+(v.why||'')})[v.st]}
function flVfyHTML(it){const v=it.vfy;const ap=v&&v.items.some(x=>x.type==='第三方鉴定材料');return `<div class="kv ro"><span>平台审核（模拟）</span><span>${it.st==='review'?'审核中':it.st==='bad'?'未通过':'已通过关键词审核'}</span></div><div class="kv ro"><span>凭证材料（模拟审核）</span><span>${esc(flVfyText(it))}</span></div><div class="kv ro"><span>第三方鉴定</span><span>${ap?'卖家上传了鉴定材料 · 平台未核验':'未开放'}</span></div><div class="kv ro"><span>卖家自述</span><span>${[it.box?'有原包装':'',it.proof?'有购买凭证':'',it.warranty?'在保':''].filter(Boolean).join('、')||'无'}</span></div>`}
function flVerifyInfo(it0){flPage('verification',()=>{const f=F();const mine=f.items.filter(x=>x.sid==='me'&&FLVCATS.includes(x.cat));
 return `<div class="pad24"><div class="ns qh1">验证说明</div><div class="g qsub">三种状态分开展示，互不代替。平台不承诺、也不鉴定真伪。</div>
 ${it0?`<div class="fl-box"><div class="fl-bh">${I('shield','width:15px;height:15px')}<b>${esc(it0.title.slice(0,18))}</b></div>${flVfyHTML(it0)}</div>`:''}
 ${[['平台审核（模拟）','发布时自动检查标题和描述里的违禁词；卖家提交的购买凭证、序列号等材料由模拟审核检查格式是否完整、清晰。审核通过只代表材料齐全，不代表商品为正品。'],['第三方鉴定（未开放）','平台目前没有接入任何第三方鉴定机构。卖家可以上传自己找机构做的鉴定材料，但平台不会核验其真实性，只标注为「卖家上传 · 平台未核验」。'],['卖家自述','原包装、购买凭证、保修等信息由卖家自己填写，平台未核实。交易前请向卖家索要细节照片，收货后仔细检查。']].map(x=>`<div class="fl-box"><b style="font-size:14px">${x[0]}</b><div class="g" style="font-size:12.5px;line-height:1.75;margin-top:6px">${x[1]}</div></div>`).join('')}
 <div class="g fl-small" style="margin-top:12px">需要提交材料的分类：${FLVCATS.join('、')}。</div>
 <div class="qsec fl-qsec" style="padding:14px 0 4px"><b>我的验证材料</b></div>${mine.length?mine.map(x=>`<div class="fl-row" data-v="${x.id}"><div class="photo" style="${bg(x.pics[0])}"></div><div class="mt"><b>${esc(x.title)}</b><span>${esc(flVfyText(x))}</span></div><div class="btn o s">${x.vfy?'补充':'提交'}</div></div>`).join(''):'<div class="g" style="font-size:12.5px">你还没有这些分类的闲置。</div>'}</div>`},
 E=>$$('[data-v]',E).forEach(d=>d.onclick=()=>flVerifySubmit(flI(d.dataset.v))))}
function flVerifySubmit(it){if(!it||it.sid!=='me')return;let type='购买凭证',imgs=[];const s=openSheet(`<div class="sh"><div class="cap">verification</div><div class="ns">提交验证材料</div></div><div class="sc pad24" data-b></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>提交审核</div></div>`);
 const paint=()=>{const sv=$('[data-sn]',s)?$('[data-sn]',s).value:'';$('[data-b]',s).innerHTML=`<div class="g fl-small">${esc(it.title)}</div><label class="fl-lab">材料类型</label>${flChipsHTML(['购买凭证','序列号','第三方鉴定材料'],type,'ty')}
  ${type==='序列号'?`<div class="fld"><label>序列号（6–24 位字母、数字或 -）</label><input data-sn value="${esc(sv)}" placeholder="如 SN-H2-20251108"></div>`:''}<div class="fl-pics">${imgs.map(p=>`<div class="photo" style="${bg(p)}"></div>`).join('')}<div class="fl-add" data-ap>${I('img')}<span>照片</span></div></div>
  <div class="g fl-small">${type==='第三方鉴定材料'?'平台未开放第三方鉴定，你上传的鉴定材料只会标注「卖家上传 · 平台未核验」。':'模拟审核只检查材料是否清晰完整，不鉴定真伪。请遮挡个人隐私信息。'}</div>`;
  $$('[data-ty]',s).forEach(c=>c.onclick=()=>{type=c.dataset.ty;paint()});$('[data-ap]',s).onclick=async()=>{const ks=await flPickImgs(false);imgs=imgs.concat(ks).slice(0,6);paint()}};paint();
 $('[data-x]',s).onclick=closeSheet;$('[data-ok]',s).onclick=()=>{const sn=$('[data-sn]',s)?$('[data-sn]',s).value.trim():'';if(type==='序列号'&&!sn){toast('填写序列号');return}if(type!=='序列号'&&!imgs.length){toast('上传至少一张照片');return}
  it.vfy=it.vfy||{items:[]};it.vfy.items.push({type,serial:sn,imgs,ts:Date.now()});it.vfy.st='pending';it.vfy.why='';if(type==='购买凭证')it.proof=true;flQ(9000,'vfyReview',{id:it.id});save();closeSheet();refreshLife();toast('已提交，模拟审核中',1100)}}
FLQ.vfyReview=d=>{const it=flI(d.id);if(!it||!it.vfy||it.vfy.st!=='pending')return;const last=it.vfy.items[it.vfy.items.length-1];if(last.type==='序列号'&&!/^[A-Za-z0-9-]{6,24}$/.test(last.serial)){it.vfy.st='rejected';it.vfy.why='序列号格式不正确'}else{it.vfy.st='passed'}
 flN('sys',it.vfy.st==='passed'?'验证材料已审核（模拟）':'验证材料未通过',it.title+(it.vfy.st==='passed'?' · 只代表材料齐全，不代表鉴定真伪':' · '+it.vfy.why),it.id)};

/* =========================================================
   8. 售后与纠纷 After-sales
   ========================================================= */
const FLAFT={refund:'仅退款',return:'退货退款',partial:'部分退款'};
const FLAFST={seller:'待卖家处理',return:'待买家退货',returning:'退货寄回中',rejected:'卖家已拒绝',counter:'卖家提出部分退款',platform:'平台介入中（模拟）',done:'退款完成',closed:'售后关闭',cancel:'已撤销'};
function flAf(id){return F().afters.find(x=>x.id===id)}
function flAfLog(a,by,t){a.log.push({by,t,ts:Date.now()})}
function flAfConv(a){const o=flO(a.oid);if(!o)return null;const peer=o.buyer==='me'?o.seller:o.buyer;const c=flConv(peer,o.iid);c.oid=o.id;return c}
function flAfterNew(o){if(!o||!o.id){flAfters('buy');return}const f=F();if(o.buyer!=='me'){toast('只有买家可以申请售后');return}if(o.after){const a=flAf(o.after);if(a&&!['cancel','closed','done'].includes(a.st)){flAfter(a.id);return}}
 if(!['paid','shipped','meet','done'].includes(o.st)){toast('当前订单状态不能申请售后');return}if(o.st==='done'&&Date.now()-(o.doneAt||0)>7*864e5){toast('确认收货超过 7 天，不能再申请售后');return}
 let type=o.st==='paid'?'refund':'return',reason=o.st==='paid'?'卖家未发货':FLAFR[0];const ev=[];
 const s=openSheet(`<div class="sh"><div class="cap">after-sales</div><div class="ns">申请售后</div></div><div class="sc pad24 fl-filt" data-b></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>提交申请</div></div>`);
 const rd=()=>{const B=$('[data-b]',s);return{amt:$('[data-amt]',B)?$('[data-amt]',B).value:'',desc:$('[data-ds]',B)?$('[data-ds]',B).value:''}};let keep={amt:String(o.total),desc:''};
 const paint=()=>{$('[data-b]',s).innerHTML=`<div class="fl-oit"><div class="photo" style="${bg(o.snap.pic)}"></div><div><b>${esc(o.snap.title)}</b><span>实付 ¥${z2(o.total)} · ${flOSt(o)}</span></div></div>
  <label>售后类型</label>${flChipsHTML(Object.entries(FLAFT),type,'ty')}<label>原因</label>${flChipsHTML(FLAFR,reason,'rs')}
  <div class="fld"><label>退款金额 ¥（最多 ${z2(o.total)}）</label><input data-amt type="number" inputmode="decimal" value="${esc(type==='partial'?keep.amt:String(o.total))}" ${type==='partial'?'':'disabled'}></div>
  <div class="fld"><label>问题描述</label><textarea data-ds rows="3" placeholder="具体说明问题，越详细越好">${esc(keep.desc)}</textarea></div>
  <label>凭证（照片 / 视频）</label><div class="fl-pics">${ev.map(e=>e.kind==='video'?`<div class="fl-add on">${I('play')}<span>视频</span></div>`:`<div class="photo" style="${bg(e.k)}"></div>`).join('')}<div class="fl-add" data-ap>${I('img')}<span>照片</span></div><div class="fl-add" data-av>${I('video')}<span>视频</span></div></div>
  <div class="g fl-small">退款从平台担保资金退回钱包（模拟）。聊天记录和凭证会一起保留，平台介入时会参考。</div>`;
  const B=$('[data-b]',s);$$('[data-ty]',B).forEach(c=>c.onclick=()=>{keep=rd();type=c.dataset.ty;paint()});$$('[data-rs]',B).forEach(c=>c.onclick=()=>{keep=rd();reason=c.dataset.rs;paint()});
  $('[data-ap]',B).onclick=async()=>{keep=rd();const ks=await flPickImgs(false);ks.forEach(k=>ev.push({k,kind:'img',by:'buyer',ts:Date.now()}));paint()};$('[data-av]',B).onclick=async()=>{keep=rd();const k=await flPickVideo();if(k){ev.push({k,kind:'video',by:'buyer',ts:Date.now()});paint()}}};paint();
 $('[data-x]',s).onclick=closeSheet;$('[data-ok]',s).onclick=()=>{const v=rd();const amt=type==='partial'?r2(+v.amt):o.total;if(!(amt>0)||amt>o.total){toast('退款金额要在 0 到 '+z2(o.total)+' 之间');return}if(type==='partial'&&amt>=o.total){toast('部分退款金额应小于实付，或者选择仅退款');return}if(!v.desc.trim()&&!ev.length){toast('写一下问题描述或上传凭证');return}
  if(type==='return'&&o.st==='paid'){toast('卖家还没发货，选择仅退款就可以');return}
  const a={id:uid(),oid:o.id,buyer:'me',seller:o.seller,type,reason,amt,desc:str(v.desc,300),ev:ev.slice(),st:'seller',log:[],ret:null,plat:null,ts:Date.now(),tries:0};flAfLog(a,'买家','提交'+FLAFT[type]+'申请 · '+reason+' · ¥'+z2(amt));f.afters.unshift(a);o.after=a.id;o.log.push({t:'买家申请售后：'+FLAFT[type]+' · '+reason,ts:Date.now()});
  if(o.st==='paid')f.q=f.q.filter(e=>!(e.type==='ship'&&e.d.oid===o.id));const c=flAfConv(a);if(c)flSys(c.id,'买家申请了售后：'+FLAFT[type]+' · '+reason+' · ¥'+z2(amt));flQ(6000,'afSeller',{id:a.id});flN('after','售后申请已提交',o.snap.title,o.id);save();closeSheet();setTimeout(()=>flAfter(a.id),300)}}
FLQ.afSeller=d=>{const a=flAf(d.id);if(!a||a.st!=='seller'||a.buyer!=='me')return;const o=flO(a.oid);a.tries++;const strong=['卖家未发货','未收到货'].includes(a.reason)||a.ev.length>0||a.tries>1||(a.type==='partial'&&a.amt<=o.total*.5);const c=flAfConv(a);
 if(strong){if(a.type==='return'){a.st='return';flAfLog(a,'卖家','同意退货（模拟）· 请在 7 天内寄回');if(c)flMsg(c.id,{from:'them',type:'text',text:'抱歉给你添麻烦了，同意退货，寄回来我收到就退款。',sim:true});flN('after','卖家同意退货','请寄回商品：'+o.snap.title,o.id)}else{flAfLog(a,'卖家','同意'+FLAFT[a.type]+'（模拟）');if(c)flMsg(c.id,{from:'them',type:'text',text:'好的，同意退款，抱歉。',sim:true});flAfRefund(a)}}
 else if(a.type!=='partial'&&hash(a.id)%2===0){a.st='counter';a.counter=Math.round(o.total*.3);flAfLog(a,'卖家','提出部分退款 ¥'+z2(a.counter)+'（模拟）');if(c)flMsg(c.id,{from:'them',type:'text',text:'东西发出时是好的，我可以补偿 ¥'+z2(a.counter)+'，你看行吗？',sim:true});flN('after','卖家提出部分退款','¥'+z2(a.counter)+' · '+o.snap.title,o.id)}
 else{a.st='rejected';flAfLog(a,'卖家','拒绝售后：商品发出时完好，请补充凭证（模拟）');if(c)flMsg(c.id,{from:'them',type:'text',text:'东西发出时是完好的，你能拍一下问题吗？',sim:true});flN('after','卖家拒绝了售后','可以补充材料或申请平台介入',o.id)}refreshLife()};
function flAfRefund(a,why){const f=F();const o=flO(a.oid);if(!o||a.st==='done')return;const amt=r2(a.st==='counter'?a.counter:a.amt);const held=o.escrow==='held';
 if(a.buyer==='me')zRefund(amt,'ZOLIE FLEA 售后退款',o.snap.title,'闲');else if(!held){S.L.wallet.bal=r2(S.L.wallet.bal-amt);walletTx({title:'ZOLIE FLEA 售后退款给买家',sub:o.snap.title,amt:-amt,mono:'闲'})}
 o.refunded=r2((o.refunded||0)+amt);a.paid=amt;a.st='done';a.doneAt=Date.now();flAfLog(a,'平台',(why?why+' · ':'')+'¥'+z2(amt)+(held?' 已从担保资金':' 已')+'退回'+(a.buyer==='me'?'你的钱包':'买家')+'（模拟）');
 if(amt>=o.total){o.st='refund';o.escrow='refunded';o.log.push({t:'售后退款 ¥'+z2(amt)+' 完成，订单关闭',ts:Date.now()})}else{o.log.push({t:'部分退款 ¥'+z2(amt)+' 完成',ts:Date.now()});if(held&&o.st!=='done'){o.after='';flDone(o,'部分退款后完成交易')}}
 o.after=o.st==='refund'?o.after:'';const c=flAfConv(a);if(c)flSys(c.id,'售后完成，已退款 ¥'+z2(amt)+'（模拟）');flN('after','退款成功','¥'+z2(amt)+' · '+o.snap.title,o.id);save()}
FLQ.afRetRecv=d=>{const a=flAf(d.id);if(!a||a.st!=='returning')return;flAfLog(a,'卖家','已收到退货（模拟）');flAfRefund(a,'卖家确认收到退货');refreshLife()};
FLQ.afPlat=d=>{const a=flAf(d.id);if(!a||a.st!=='platform')return;const win=a.ev.length>0||['卖家未发货','未收到货'].includes(a.reason)||(a.buyer!=='me'&&a.ev.filter(e=>e.by==='seller').length===0);flAfDecide(a,win,'自动判定')};
function flAfDecide(a,buyerWins,src){const o=flO(a.oid);a.plat={win:buyerWins?'buyer':'seller',ts:Date.now(),src:src||'平台'};if(buyerWins){flAfLog(a,'平台','平台介入（模拟）判定：支持买家，'+(a.type==='return'?'买家退货后退款':'退款给买家'));if(a.type==='return'){a.st='return';if(a.buyer!=='me')flQ(6000,'afSimRet',{id:a.id})}else flAfRefund(a,'平台判定')}
 else{a.st='closed';flAfLog(a,'平台','平台介入（模拟）判定：凭证不足，维持原交易，售后关闭');if(o){o.after='';if(o.st==='shipped'&&o.signed)o.autoAt=Date.now()+10*6e4}}flN('after','平台介入结果（模拟）',buyerWins?'支持买家':'维持原交易',o?o.id:'');save()}
/* simulated buyers file against the user's own sales */
FLQ.simAfter=d=>{const f=F();const o=flO(d.oid);if(!o||o.seller!=='me'||o.after||!['shipped','done'].includes(o.st))return;const reason=FLAFR[hash(o.id)%4];const type=['refund','partial','return'][hash(o.id+'t')%3];const amt=type==='partial'?Math.max(1,Math.round(o.total*.3)):o.total;
 const a={id:uid(),oid:o.id,buyer:o.buyer,seller:'me',type,reason,amt,desc:['收到后发现和描述有出入。','包装有破损，东西也有磕碰。','少了一个配件。','物流显示签收了但我没拿到。'][hash(o.id)%4],ev:[{k:o.snap.pic,kind:'img',by:'buyer',ts:Date.now(),sim:1}],st:'seller',log:[],ret:null,plat:null,ts:Date.now(),tries:0,sim:1};
 flAfLog(a,'买家','模拟买家提交'+FLAFT[type]+' · '+reason+' · ¥'+z2(amt));f.afters.unshift(a);o.after=a.id;o.log.push({t:'模拟买家申请售后：'+FLAFT[type],ts:Date.now()});const c=flAfConv(a);if(c){flMsg(c.id,{from:'them',type:'text',text:'你好，'+a.desc+'我申请了售后。',sim:true})}flN('after','买家申请了售后',o.snap.title+' · '+FLAFT[type],o.id);refreshLife()};
FLQ.afSimRet=d=>{const a=flAf(d.id);if(!a||a.st!=='return'||a.buyer==='me')return;a.ret={co:FLCO[2],no:'YT'+String(Date.now()).slice(-10),ts:Date.now()};a.st='returning';flAfLog(a,'买家','模拟买家已寄回 · '+a.ret.co+' '+a.ret.no);flN('after','买家已寄回退货','收到后请确认',a.oid);refreshLife()};
FLQ.afSimPlat=d=>{const a=flAf(d.id);if(!a||a.st!=='rejected'||a.buyer==='me')return;a.st='platform';flAfLog(a,'买家','模拟买家申请平台介入');flN('after','买家申请了平台介入','平台会在稍后给出处理结果（模拟）',a.oid);flQ(14000,'afPlat',{id:a.id});refreshLife()};
FLQ.afSimCounter=d=>{const a=flAf(d.id);if(!a||a.st!=='counter'||a.buyer==='me')return;flAfLog(a,'买家','模拟买家接受了 ¥'+z2(a.counter)+' 的部分退款');flAfRefund(a,'协商一致');refreshLife()};
function flAfters(role0){let role=role0==='sell'?'sell':'buy';lifePush(E=>{const f=F();const L=f.afters.filter(a=>role==='buy'?a.buyer==='me':a.seller==='me');
 E.innerHTML=subHead('after-sales')+flTabsBar([['buy','我申请的'],['sell','买家申请的 '+(f.afters.filter(a=>a.seller==='me'&&['seller','returning'].includes(a.st)).length||'')]],role)+`<div class="scroll fl-sc" data-sc><div class="pad24"><div class="ns qh1">退款售后</div><div class="g qsub">${role==='buy'?'在订单详情里点「申请售后」发起。':'模拟买家可能对你卖出的订单发起售后，请及时处理。'}</div>
 ${L.length?L.map(a=>{const o=flO(a.oid);return `<div class="fl-ord" data-af="${a.id}"><div class="fl-oh"><span>${FLAFT[a.type]} · ${esc(a.reason)}${a.sim?' · 模拟买家':''}</span><em>${FLAFST[a.st]}</em></div><div class="fl-row"><div class="photo" style="${bg(o?o.snap.pic:'')}"></div><div class="mt"><b>${esc(o?o.snap.title:'订单已删除')}</b><span>申请 ¥${z2(a.amt)}${a.paid?' · 已退 ¥'+z2(a.paid):''}</span><span class="g">${tsFull(a.ts)}</span></div></div></div>`}).join(''):flEmpty('没有售后记录。')}</div><div class="lend"></div></div>`;
 bindHead(E);$$('[data-t]',E).forEach(t=>t.onclick=()=>{role=t.dataset.t;refreshLife()});$$('[data-af]',E).forEach(d=>d.onclick=()=>flAfter(d.dataset.af))})}
function flAfAddEv(a,by){actions([{t:'添加照片',ic:'img',fn:async()=>{const ks=await flPickImgs(false);if(!ks.length)return;ks.forEach(k=>a.ev.push({k,kind:'img',by,ts:Date.now()}));flAfLog(a,by==='buyer'?'买家':'卖家','补充了 '+ks.length+' 张照片');flAfterResub(a,by);save();refreshLife()}},{t:'添加视频',ic:'video',fn:async()=>{const k=await flPickVideo();if(!k)return;a.ev.push({k,kind:'video',by,ts:Date.now()});flAfLog(a,by==='buyer'?'买家':'卖家','补充了 1 段视频');flAfterResub(a,by);save();refreshLife()}},{t:'补充文字说明',ic:'edit',fn:()=>input1('evidence','补充说明','','提交',v=>{flAfLog(a,by==='buyer'?'买家':'卖家','补充说明：'+str(v,200));flAfterResub(a,by);save();refreshLife()})}],'补充材料')}
function flAfterResub(a,by){if(by==='buyer'&&a.buyer==='me'&&a.st==='rejected'){a.st='seller';flQ(5000,'afSeller',{id:a.id})}}
function flAfter(id){lifePush(E=>{const f=F();const a=flAf(id);if(!a){pop();return}const o=flO(a.oid);const amB=a.buyer==='me';const steps=[['提交申请',1],['卖家处理',a.st!=='seller'],...(a.type==='return'||a.ret?[['买家退货',!!a.ret],['卖家收货',a.st==='done'&&!!a.ret]]:[]),...(a.plat||a.st==='platform'?[['平台介入',!!a.plat]]:[]),['退款到账',a.st==='done']];
 const acts=[];if(amB){if(['seller','rejected','counter'].includes(a.st))acts.push(['cancel','撤销','o']);if(['seller','rejected','platform'].includes(a.st))acts.push(['ev','补充材料','o']);if(a.st==='rejected')acts.push(['plat','申请平台介入','d']);if(a.st==='counter')acts.push(['plat','申请平台介入','o'],['acc','接受 ¥'+z2(a.counter),'d']);if(a.st==='return')acts.push(['ret','填写退货单号','d'])}
 else{if(a.st==='seller')acts.push(['rej','拒绝','o'],['part','部分退款','o'],a.type==='return'?['agr','同意退货','d']:['agr','同意退款','d']);if(a.st==='returning')acts.push(['got','确认收到退货','d']);if(['seller','rejected','platform'].includes(a.st))acts.unshift(['ev','补充材料','o'])}
 E.innerHTML=subHead('after-sales',`<div class="ib" data-cht>${I('chat')}</div>`)+`<div class="scroll fl-sc" data-sc><div class="pad24"><div class="fl-ost"><b>${FLAFST[a.st]}</b><span>${FLAFT[a.type]} · ${esc(a.reason)} · ${amB?'你是买家':'你是卖家，对方是模拟买家'}</span></div>
 <div class="fl-esc">${I('shield','width:14px;height:14px')} 退款进度：${a.st==='done'?'¥'+z2(a.paid)+' 已退回'+(amB?'钱包':'买家')+'（模拟）':o&&o.escrow==='held'?'货款仍在平台担保中（模拟），售后结束前不会打给卖家':'货款已结算，退款将由卖家退回（模拟）'}</div>
 <div class="fl-steps">${steps.map(s=>`<div class="${s[1]?'on':''}"><i></i><span>${s[0]}</span></div>`).join('')}</div>
 ${o?`<div class="fl-row" data-o><div class="photo" style="${bg(o.snap.pic)}"></div><div class="mt"><b>${esc(o.snap.title)}</b><span>订单 ${esc(o.no)} · ${flOSt(o)}</span><span class="g">实付 ¥${z2(o.total)}</span></div>${I('fwd','width:13px;height:13px')}</div>`:''}
 ${[['申请金额','¥'+z2(a.amt)],['卖家部分退款',a.counter?'¥'+z2(a.counter):''],['问题描述',a.desc],['退货物流',a.ret?a.ret.co+' '+a.ret.no:''],['平台判定',a.plat?(a.plat.win==='buyer'?'支持买家':'维持原交易')+'（模拟）':'']].filter(x=>x[1]).map(x=>`<div class="kv ro"><span>${x[0]}</span><span>${esc(x[1])}</span></div>`).join('')}
 <div class="qsec fl-qsec" style="padding:14px 0 4px"><b>凭证 ${a.ev.length}</b><span>照片和视频</span></div>${flEvHTML(a.ev)||'<div class="g" style="font-size:12.5px">还没有凭证。</div>'}
 <div class="qsec fl-qsec" style="padding:14px 0 4px"><b>纠纷记录</b></div>${a.log.slice().reverse().map(l=>`<div class="fl-log"><i></i><div><b style="font-weight:500">${esc(l.by)}</b> · ${esc(l.t)}<span>${tsFull(l.ts)}</span></div></div>`).join('')}
 <div class="g fl-small" style="margin-top:10px">售后与原订单关联，聊天记录和凭证都会保留。平台介入为模拟处理。</div></div><div class="lend"></div></div>${acts.length?`<div class="fl-bar">${acts.map(x=>`<div class="btn ${x[2]}" data-a="${x[0]}">${x[1]}</div>`).join('')}</div>`:''}`;
 bindHead(E);flBindEv(E);on(E,'[data-o]',()=>o&&flOrder(o.id));on(E,'[data-cht]',()=>{const c=flAfConv(a);if(c){save();flChat(c.id)}});
 const A={cancel:()=>confirmSheet('cancel','撤销售后申请？','撤销后订单恢复正常流程。','撤销',()=>{a.st='cancel';flAfLog(a,'买家','撤销了申请');if(o){o.after='';if(o.st==='paid'&&!f.q.some(e=>e.type==='ship'&&e.d.oid===o.id))flQ(8000,'ship',{oid:o.id});if(o.signed)o.autoAt=Date.now()+10*6e4}save();refreshLife()}),
  ev:()=>flAfAddEv(a,amB?'buyer':'seller'),plat:()=>confirmSheet('platform','申请平台介入？','平台（模拟）会根据订单、聊天记录和凭证给出判定。','申请',()=>{a.st='platform';flAfLog(a,'买家','申请平台介入');flQ(12000,'afPlat',{id:a.id});save();refreshLife()}),
  acc:()=>{flAfLog(a,'买家','接受卖家的部分退款 ¥'+z2(a.counter));flAfRefund(a,'协商一致');refreshLife()},
  ret:()=>form({cap:'return',title:'填写退货物流',fields:[{k:'co',label:'快递公司',val:FLCO[0]},{k:'no',label:'单号（8–20 位字母或数字）',ph:'SF1234567890'}],okT:'提交',onok:v=>{if(!/^[A-Za-z0-9]{8,20}$/.test(v.no)){toast('单号格式不对');return false}a.ret={co:v.co||FLCO[0],no:v.no,ts:Date.now()};a.st='returning';flAfLog(a,'买家','已寄回 · '+a.ret.co+' '+v.no);flQ(10000,'afRetRecv',{id:a.id});save();refreshLife()}}),
  agr:()=>confirmSheet('agree',a.type==='return'?'同意退货？':'同意退款 ¥'+z2(a.amt)+'？',a.type==='return'?'买家寄回后，你确认收货再退款。':'钱会从担保资金退给买家（模拟）。','同意',()=>{if(a.type==='return'){a.st='return';flAfLog(a,'卖家','同意退货');flQ(6000,'afSimRet',{id:a.id})}else{flAfLog(a,'卖家','同意'+FLAFT[a.type]);flAfRefund(a)}save();refreshLife()}),
  part:()=>input1('partial','部分退款金额 ¥','如 '+Math.round((o?o.total:0)*.3),'提出',v=>{const n=r2(+v);if(!(n>0)||(o&&n>=o.total)){toast('金额要大于 0 且小于实付');return false}a.st='counter';a.counter=n;flAfLog(a,'卖家','提出部分退款 ¥'+z2(n));flQ(5000,'afSimCounter',{id:a.id});save();refreshLife()}),
  rej:()=>input1('reject','拒绝理由','如：发货前已拍照，商品完好','拒绝',v=>{a.st='rejected';flAfLog(a,'卖家','拒绝售后：'+str(v,100));flQ(8000,'afSimPlat',{id:a.id});save();refreshLife()}),
  got:()=>confirmSheet('return','确认收到退货？','确认后退款给买家（模拟）。','确认',()=>{flAfLog(a,'卖家','确认收到退货');flAfRefund(a,'卖家确认收到退货');refreshLife()})};
 $$('[data-a]',E).forEach(b=>b.onclick=()=>A[b.dataset.a]())})}

/* =========================================================
   9. 平台管理（模拟）
   ========================================================= */
function flRisk(){const f=F();const ok=new Set(f.admin.riskOk);const R=[];f.items.forEach(it=>{if(ok.has(it.id)||it.st!=='on')return;const m=modCheck(it.title+' '+(it.desc||''));if(m)R.push({id:it.id,t:it.title,why:'内容命中敏感词'});else if(it.orig>0&&it.price>0&&it.price<it.orig*.15)R.push({id:it.id,t:it.title,why:'价格远低于原价（可能是引流或欺诈）'})});
 const rc={};f.reports.forEach(r=>{if(r.type==='用户')rc[r.ref]=(rc[r.ref]||0)+1});Object.entries(rc).forEach(([k,n])=>{if(n>=2&&!ok.has(k))R.push({id:k,t:flName(k),why:'被举报 '+n+' 次',user:1})});return R}
function flAdmin(){let tab='rep';lifePush(E=>{const f=F();const A=f.admin;const rep=f.reports.filter(r=>r.st==='处理中');const rev=f.items.filter(it=>it.st==='review'||it.st==='bad');const dis=f.afters.filter(a=>a.st==='platform');const abn=f.orders.filter(o=>!o.abnOk&&(o.log.some(l=>/物流异常/.test(l.t))||(o.st==='paid'&&Date.now()-o.paidAt>36e5)||(o.st==='shipped'&&o.trace.length<=1&&Date.now()-o.ship.ts>36e5)));const risk=flRisk();
 const T=[['rep','举报 '+rep.length],['rev','审核 '+rev.length],['dis','纠纷 '+dis.length],['abn','异常订单 '+abn.length],['risk','风险 '+risk.length],['ops','运营设置']];
 let body='';const row=(t,s,btns)=>`<div class="fl-adr"><div class="mt"><b>${esc(t)}</b><span>${esc(s)}</span></div><div class="fl-adb">${btns}</div></div>`;
 if(tab==='rep')body=rep.map(r=>row(r.type+' · '+r.reason,(r.type==='商品'&&flI(r.ref)?flI(r.ref).title:flName(r.ref))+' · '+tsFull(r.ts),`<span data-rp="${r.id}:down">下架/处理</span><span data-rp="${r.id}:warn">警告</span><span data-rp="${r.id}:no">驳回</span>`)).join('')||flEmpty('没有待处理的举报。');
 if(tab==='rev')body=rev.map(it=>row(it.title,(it.st==='bad'?'未通过 · '+(it.badWhy||''):'待审核')+' · '+flName(it.sid),`<span data-rv="${it.id}:ok">通过</span><span data-rv="${it.id}:no">驳回</span>`)).join('')||flEmpty('没有待审核的商品。');
 if(tab==='dis')body=dis.map(a=>{const o=flO(a.oid);return row((o?o.snap.title:'订单')+' · '+FLAFT[a.type],a.reason+' · ¥'+z2(a.amt)+' · 凭证 '+a.ev.length,`<span data-ds="${a.id}:buyer">支持买家</span><span data-ds="${a.id}:seller">支持卖家</span><span data-ds="${a.id}:view">查看</span>`)}).join('')||flEmpty('没有平台介入中的纠纷。');
 if(tab==='abn')body=abn.map(o=>row(o.snap.title,flOSt(o)+' · '+o.no,`<span data-ab="${o.id}:ok">已处理</span>${o.escrow==='held'?`<span data-ab="${o.id}:ref">强制退款</span>`:''}<span data-ab="${o.id}:view">查看</span>`)).join('')||flEmpty('没有异常订单。');
 if(tab==='risk')body=risk.map(r=>row(r.t,r.why,`<span data-rk="${r.id}:ok">标记安全</span>${r.user?`<span data-rk="${r.id}:ban">封禁 · 未开放</span>`:`<span data-rk="${r.id}:off">下架</span>`}`)).join('')||flEmpty('没有风险标记。');
 if(tab==='ops')body=`<div class="qsec fl-qsec" style="padding:4px 0"><b>热门搜索</b><span data-op="hot">编辑</span></div><div class="chips" style="flex-wrap:wrap">${A.hot.map(h=>`<span class="chip">${esc(h)}</span>`).join('')}</div>
  <div class="qsec fl-qsec" style="padding:14px 0 4px"><b>首页推荐位</b><span data-op="slot">添加</span></div>${A.slots.map((id,i)=>{const it=flI(id);return it?row(it.title,flPriceT(it)+' · '+FLST[flStatus(it)],`<span data-sl="${i}">移除</span>`):''}).join('')||'<div class="g fl-small">空</div>'}
  <div class="qsec fl-qsec" style="padding:14px 0 4px"><b>分类展示</b><span>点击切换首页显示</span></div><div class="chips" style="flex-wrap:wrap">${FLC.slice(1).map(c=>`<span class="chip ${A.hideCats.includes(c)?'':'on'}" data-hc="${c}">${c}</span>`).join('')}</div>
  <div class="qsec fl-qsec" style="padding:14px 0 4px"><b>优惠券</b><span data-op="cp">新增</span></div>${f.coupons.map(c=>row(c.t+' · 满 '+c.min+' 减 '+c.amt,c.used?'已使用':'有效期至 '+ymd(new Date(c.exp)),`<span data-cp="${c.id}">删除</span>`)).join('')}
  <div class="qsec fl-qsec" style="padding:14px 0 4px"><b>平台公告</b><span data-op="an">发布</span></div>${A.notices.map(n=>row(n.t,tsFull(n.ts),`<span data-an="${n.id}">删除</span>`)).join('')||'<div class="g fl-small">没有公告</div>'}
  <div class="qsec fl-qsec" style="padding:14px 0 4px"><b>账号管理</b></div><div class="kv ro"><span>实名认证审核</span><span>未开放</span></div><div class="kv ro"><span>账号封禁</span><span>未开放</span></div>`;
 E.innerHTML=subHead('admin · 模拟')+flTabsBar(T,tab)+`<div class="scroll fl-sc" data-sc><div class="pad24"><div class="fl-note" style="margin:6px 0 10px;padding:0">平台管理（模拟）· 只修改本机数据，不影响任何真实用户</div>${body}</div><div class="lend"></div></div>`;
 bindHead(E);$$('[data-t]',E).forEach(t=>t.onclick=()=>{tab=t.dataset.t;refreshLife()});const done=m=>{save();refreshLife();toast(m,900)};
 $$('[data-rp]',E).forEach(b=>b.onclick=()=>{const [id,x]=b.dataset.rp.split(':');const r=f.reports.find(z=>z.id===id);r.st='已处理';r.result=x==='down'?(r.type==='商品'?'已下架违规商品（模拟管理员）':'已处理（模拟管理员）'):x==='warn'?'已警告对方（模拟管理员）':'经核查未发现违规（模拟管理员）';if(x==='down'&&r.type==='商品'){const it=flI(r.ref);if(it&&!flReserved(it))it.st='off'}const r2_=S.L.so&&S.L.so.rep.find(z=>z.id===id);if(r2_)r2_.st='已处理';flN('sys','举报处理结果',r.result);done('已处理')});
 $$('[data-rv]',E).forEach(b=>b.onclick=()=>{const [id,x]=b.dataset.rv.split(':');const it=flI(id);if(x==='ok'){it.st='on';it.badWhy='';if(it.sid==='me'){it.simAt=Date.now()+25000;flN('sys','审核通过',it.title+'（模拟管理员）',it.id)}}else{it.st='bad';it.badWhy=it.badWhy||'管理员驳回（模拟）';if(it.sid==='me')flN('sys','审核未通过',it.title,it.id)}done(x==='ok'?'已通过':'已驳回')});
 $$('[data-ds]',E).forEach(b=>b.onclick=()=>{const [id,x]=b.dataset.ds.split(':');const a=flAf(id);if(x==='view'){flAfter(id);return}flAfDecide(a,x==='buyer','模拟管理员');done('已判定')});
 $$('[data-ab]',E).forEach(b=>b.onclick=()=>{const [id,x]=b.dataset.ab.split(':');const o=flO(id);if(x==='view'){flOrder(id);return}if(x==='ok'){o.abnOk=1;o.log.push({t:'平台已处理异常（模拟）',ts:Date.now()})}else{f.q=f.q.filter(e=>e.d.oid!==o.id);if(o.buyer==='me')zRefund(o.total,'ZOLIE FLEA 平台退款',o.snap.title,'闲');o.st='refund';o.escrow='refunded';o.abnOk=1;o.log.push({t:'平台强制退款 ¥'+z2(o.total)+'（模拟）',ts:Date.now()});flN('after','平台已退款',o.snap.title,o.id)}done('已处理')});
 $$('[data-rk]',E).forEach(b=>b.onclick=()=>{const [id,x]=b.dataset.rk.split(':');if(x==='ban'){toast('封禁功能未开放',1000);return}if(x==='ok')A.riskOk.push(id);else{const it=flI(id);if(it&&!flReserved(it))it.st='off'}done('已处理')});
 on(E,'[data-op="hot"]',()=>input1('hot','热门搜索（用空格或逗号分隔）',A.hot.join(' '),'保存',v=>{A.hot=v.split(/[\s,，]+/).map(x=>x.trim()).filter(Boolean).slice(0,12);done('已保存')}));
 on(E,'[data-op="slot"]',()=>actions(flPublic().filter(it=>!A.slots.includes(it.id)&&flStatus(it)==='on').slice(0,20).map(it=>({t:it.title,ic:'tag',fn:()=>{A.slots.push(it.id);done('已添加到首页推荐位')}})),'选择商品'));$$('[data-sl]',E).forEach(b=>b.onclick=()=>{A.slots.splice(+b.dataset.sl,1);done('已移除')});
 $$('[data-hc]',E).forEach(b=>b.onclick=()=>{const c=b.dataset.hc;A.hideCats=A.hideCats.includes(c)?A.hideCats.filter(x=>x!==c):A.hideCats.concat(c);if(FL.cat===c)FL.cat='全部闲置';done(A.hideCats.includes(c)?'首页已隐藏 '+c:'首页已显示 '+c)});
 on(E,'[data-op="cp"]',()=>form({cap:'coupon',title:'新增优惠券（模拟）',fields:[{k:'t',label:'名称',val:'闲置平台券（模拟）'},{k:'amt',label:'减 ¥',type:'number',val:'10'},{k:'min',label:'满 ¥',type:'number',val:'100'},{k:'d',label:'有效天数',type:'number',val:'30'}],okT:'发放',onok:v=>{const amt=+v.amt,min=+v.min,d=+v.d;if(!(amt>0)||!(min>=0)||!(d>0)||amt>min&&min>0){toast('金额不合理');return false}f.coupons.unshift({id:uid(),t:str(v.t,20)||'平台券（模拟）',amt,min,used:false,exp:Date.now()+d*864e5});flN('sys','你收到一张优惠券（模拟）','满 '+min+' 减 '+amt);done('已发放')}}));
 $$('[data-cp]',E).forEach(b=>b.onclick=()=>{f.coupons=f.coupons.filter(c=>c.id!==b.dataset.cp);done('已删除')});
 on(E,'[data-op="an"]',()=>input1('notice','公告内容','','发布',v=>{A.notices.unshift({id:uid(),t:str(v,120),ts:Date.now()});flN('sys','平台公告',str(v,60));done('已发布')}));$$('[data-an]',E).forEach(b=>b.onclick=()=>{A.notices=A.notices.filter(n=>n.id!==b.dataset.an);done('已删除')})})}

/* =========================================================
   10. 购买清单
   ========================================================= */
function flBuyAdd(it){const f=F();if(it.sid==='me'){toast('这是你自己的闲置');return}if(f.buyList.some(b=>b.iid===it.id)){toast('已经在购买清单里了',900);return}f.buyList.unshift({id:uid(),iid:it.id,note:'',ts:Date.now(),price0:it.price,last:{st:flStatus(it),price:it.price,ts:Date.now()}});save();toast('已加入购买清单',900)}
function flBuyList(){flPage('buy later',()=>{const f=F();const L=f.buyList;return `<div class="pad24"><div class="ns qh1">购买清单</div><div class="g qsub">打算以后再买的闲置，和收藏、购物车分开。二手只有一件，记得常检查。</div>
 <div class="lebt" style="margin:10px 0"><div class="btn d s" data-chk>检查是否在售</div><div class="btn o s" data-add>从收藏添加</div></div>
 ${L.length?L.map(b=>{const it=flI(b.iid);const st=it?flStatus(it):'gone';const ch=it&&it.price!==b.price0;return `<div class="fl-bl ${st!=='on'?'dim':''}" data-b="${b.id}"><div class="fl-row" data-it><div class="photo" style="${bg(it?it.pics[0]:'')}"></div><div class="mt"><b>${esc(it?it.title:'商品已删除')}</b><span>${it?flPriceT(it):''}${ch?` · <i class="fl-chg">${it.price<b.price0?'比加入时便宜 ¥'+z2(b.price0-it.price):'比加入时贵 ¥'+z2(it.price-b.price0)}</i>`:''}</span><span class="g">${st==='gone'?'已删除':st==='on'?'仍在售':FLST[st]}${b.last?' · 检查于 '+fmtFull(b.last.ts):''}</span></div></div>
 <div class="fl-bln">${b.note?`<span>备注：${esc(b.note)}</span>`:'<span class="g">没有备注</span>'}<i data-note>备注</i>${st==='on'?'<i data-cart>加购物车</i>':''}<i data-rm>移除</i></div></div>`}).join(''):flEmpty('购买清单是空的。在商品详情的「…」里选「加入购买清单」。')}</div>`},
 E=>{const f=F();on(E,'[data-chk]',()=>{let on_=0,off=0,ch=0;f.buyList.forEach(b=>{const it=flI(b.iid);const st=it?flStatus(it):'gone';if(st==='on')on_++;else off++;if(it&&b.last&&it.price!==b.last.price)ch++;b.last={st,price:it?it.price:0,ts:Date.now()}});save();refreshLife();toast(`已检查 ${f.buyList.length} 件：${on_} 件在售${off?'，'+off+' 件已不可买':''}${ch?'，'+ch+' 件价格有变化':''}`,1800)});
  on(E,'[data-add]',()=>{const fv=f.fav.map(flI).filter(x=>x&&!f.buyList.some(b=>b.iid===x.id));if(!fv.length){toast('收藏里没有可以添加的闲置');return}actions(fv.map(x=>({t:x.title,ic:'heart',fn:()=>{flBuyAdd(x);refreshLife()}})),'从收藏添加')});
  $$('[data-b]',E).forEach(r=>{const b=f.buyList.find(x=>x.id===r.dataset.b);on(r,'[data-it]',()=>{if(flI(b.iid))flItem(b.iid);else toast('商品已删除')});on(r,'[data-note]',()=>form({cap:'note',title:'备注',fields:[{k:'n',label:'备注',val:b.note,type:'area',rows:2,ph:'如：发工资后买 / 等降到 300'}],onok:v=>{b.note=str(v.n,80);save();refreshLife()}}));
   on(r,'[data-cart]',()=>{const it=flI(b.iid);if(it)flAddCart(it)});on(r,'[data-rm]',()=>{f.buyList=f.buyList.filter(x=>x!==b);save();refreshLife();toast('已移除',800)})})})}

/* =========================================================
   卖家工作台补充：批量发布、数据分析
   ========================================================= */
async function flBatchPublish(){const f=F();const ks=await flPickImgs(false);if(!ks.length)return;const rows=ks.map(k=>({k,title:'',price:'',cat:'生活杂货'}));let cond='轻微使用痕迹';
 flPage('batch publish',()=>`<div class="pad24"><div class="ns qh1">批量发布</div><div class="g qsub">每张图片一件闲置，填标题和价格即可，其他信息发布后可以再编辑。</div>
 <label class="fl-lab">统一成色</label>${flChipsHTML(FLCOND,cond,'cd')}${rows.map((r,i)=>`<div class="fl-bpr"><div class="photo" style="${bg(r.k)}"></div><div class="mt"><input data-ti="${i}" value="${esc(r.title)}" placeholder="标题"><div style="display:flex;gap:6px"><input data-pr="${i}" type="number" inputmode="decimal" value="${esc(r.price)}" placeholder="售价 ¥"><span class="chip" data-ca="${i}">${esc(r.cat)}</span></div></div></div>`).join('')}</div>
 <div class="fl-bar"><div class="btn d" data-go>发布 ${rows.length} 件</div></div>`,E=>{const rd=()=>{$$('[data-ti]',E).forEach(i=>rows[+i.dataset.ti].title=i.value);$$('[data-pr]',E).forEach(i=>rows[+i.dataset.pr].price=i.value)};
  $$('[data-cd]',E).forEach(c=>c.onclick=()=>{rd();cond=c.dataset.cd;refreshLife()});$$('[data-ca]',E).forEach(c=>c.onclick=()=>{rd();const i=+c.dataset.ca;actions(FLC.slice(1,13).map(x=>({t:x,ic:FLCI[x],fn:()=>{rows[i].cat=x;refreshLife()}})),'分类')});
  on(E,'[data-go]',()=>{rd();const bad=rows.findIndex(r=>!r.title.trim()||!(+r.price>0));if(bad>=0){toast('第 '+(bad+1)+' 件缺少标题或价格');return}let n=0,rv=0;
   rows.forEach(r=>{const price=r2(+r.price);const it=flNormItem({id:uid(),sid:'me',title:str(r.title,40),desc:'',cat:r.cat,cond,price,orig:0,pics:[r.k],ship:{express:f.prefs.express,meet:f.prefs.meet||!f.prefs.express,free:false,fee:8},bargain:true,floor:Math.round(price*.85),city:f.prefs.city,district:f.prefs.district,eta:'24 小时内',ts:Date.now(),views:0,favs:0,chats:0});const m=flMod(it.title);if(m&&m.lv===2){it.st='bad';it.badWhy='包含违规词「'+m.w+'」'}else if(m){it.st='review';flQ(8000,'review',{id:it.id});rv++}else{it.st='on';it.simAt=Date.now()+25000;n++}f.items.unshift(it)});
   save();pop();refreshLife();toast('已发布 '+n+' 件'+(rv?' · '+rv+' 件审核中':''),1400);flMyItems('on')})})}
function flAnalytics(){flPage('analytics',()=>{const f=F();const mine=f.items.filter(x=>x.sid==='me');const rows=mine.map(it=>{const os=f.orders.filter(o=>o.iid===it.id);const cs=Object.values(f.chats).filter(c=>c.iid===it.id).length;const done=os.filter(o=>o.st==='done').length;return{it,v:it.views,fv:it.favs,cs,os:os.length,done,cv:it.views?done/it.views*100:0}}).sort((a,b)=>b.v-a.v);const top=Math.max(1,...rows.map(r=>r.v));
 const byCat={};f.orders.filter(o=>o.seller==='me'&&o.st==='done').forEach(o=>{byCat[o.snap.cat]=(byCat[o.snap.cat]||0)+o.total});
 return `<div class="pad24"><div class="ns qh1">商品数据分析</div><div class="g qsub">本机记录，浏览和咨询含模拟买家。</div>
 <div class="qsec fl-qsec" style="padding:10px 0 4px"><b>浏览排行</b></div>${rows.length?rows.map(r=>`<div class="fl-anr" data-it="${r.it.id}"><b>${esc(r.it.title)}</b><div class="fl-anb"><i style="width:${Math.max(3,r.v/top*100)}%"></i></div><span>浏览 ${r.v} · 收藏 ${r.fv} · 咨询 ${r.cs} · 订单 ${r.os} · 成交 ${r.done} · 转化 ${r.cv.toFixed(1)}%</span></div>`).join(''):flEmpty('还没有发布闲置。')}
 <div class="qsec fl-qsec" style="padding:14px 0 4px"><b>成交额按分类</b></div>${Object.keys(byCat).length?Object.entries(byCat).map(([c,v])=>`<div class="kv ro"><span>${esc(c)}</span><span>¥${z2(v)}</span></div>`).join(''):'<div class="g fl-small">还没有成交。</div>'}
 <div class="qsec fl-qsec" style="padding:14px 0 4px"><b>建议</b></div><div class="g" style="font-size:12.5px;line-height:1.8">${rows.filter(r=>r.v>20&&!r.os).slice(0,3).map(r=>'「'+esc(r.it.title.slice(0,12))+'」浏览多但没人下单，可以试试降价或补充细节图。').join('<br>')||'数据还不多，继续发布和回复咨询吧。'}</div></div>`},E=>$$('[data-it]',E).forEach(d=>d.onclick=()=>flItemStat(flI(d.dataset.it))))}
function flBatchEdit(its,done){actions([{t:'降价 10%',ic:'tag',fn:()=>{its.forEach(it=>{if(it.price>0){it.dropFrom=it.price;it.dropTs=Date.now();it.price=Math.max(1,Math.round(it.price*.9));if(it.floor>it.price)it.floor=it.price}});done('已降价')}},{t:'修改分类',ic:'grid',fn:()=>actions(FLC.slice(1,13).map(c=>({t:c,ic:FLCI[c],fn:()=>{its.forEach(it=>it.cat=c);done('已改为 '+c)}})),'修改分类')},{t:'设为包邮',ic:'truck',fn:()=>{its.forEach(it=>{it.ship.express=true;it.ship.free=true;it.ship.fee=0});done('已设为包邮')}},{t:'标记 / 取消急出',ic:'fire',fn:()=>{const all=its.every(it=>it.tags.includes('急出'));its.forEach(it=>{it.tags=all?it.tags.filter(t=>t!=='急出'):it.tags.includes('急出')?it.tags:it.tags.concat('急出')});done(all?'已取消急出':'已标记急出')}},{t:'开启 / 关闭议价',ic:'scale',fn:()=>{const all=its.every(it=>it.bargain);its.forEach(it=>{if(!it.free)it.bargain=!all});done(all?'已关闭议价':'已开启议价')}}],'批量编辑 '+its.length+' 件')}

/* ---- tick for the new modules ---- */
function flTick4(){if(!S||!S.L||!S.L.flea)return;const f=F();if(!f.admin)fl4Ensure();const now=Date.now();let ch=false;
 f.wanted.forEach(w=>{if(w.st==='open'&&w.exp<now){w.st='expired';if(w.who==='me')flN('sys','求购已到期',w.title);ch=true}});
 if(now>f.adjNext){f.adjNext=now+(120+Math.random()*150)*1000;flSimAdjust();ch=true}
 if(flCheckPrices())ch=true;
 f.items.filter(it=>it.sid==='me'&&it.st==='on'&&(it.free||it.swap)&&it.simAt&&now>it.simAt).forEach(it=>{it.simN=(it.simN||0)+1;it.simAt=it.simN>=2?0:now+60000;const b=flRandBuyer(it.id);const c=flConv(b,it.id);ch=true;
  if(it.free){const cl={id:uid(),iid:it.id,who:b,owner:'me',st:'申请中',msg:['刚搬家，正好缺这个，可以送我吗？','我很需要，可以自取！','想要，谢谢你～'][it.simN%3],way:it.ship.meet?'自取':'邮寄（运费到付）',conv:c.id,ts:now,log:[{t:'模拟用户提交了领取申请',ts:now}]};f.claims.unshift(cl);flMsg(c.id,{from:'them',type:'text',text:cl.msg,sim:true});flN('trade','有人申请领取',it.title+' · '+flName(b),c.id)}
  else{const give=FLSWAPGIVE[hash(it.id+it.simN)%FLSWAPGIVE.length];const r={id:uid(),dir:'in',peer:b,get:{iid:'',text:give},give:{iids:[it.id],text:''},cash:0,note:'',st:'req',terms:null,conv:c.id,ship:{me:null,them:null},arrived:false,recv:{me:false,them:false},meet:{me:false,them:false},log:[{t:'模拟用户发起交换：用「'+give+'」换你的「'+it.title+'」',ts:now}],ts:now};f.swaps.unshift(r);flMsg(c.id,{from:'them',type:'text',text:'你好，我想用'+give+'换你的'+it.title+'，可以吗？',sim:true});flN('trade','收到交换申请',give+' ⇄ '+it.title,c.id)}});
 f.orders.forEach(o=>{if(o.seller==='me'&&o.buyer!=='me'&&!o.afChecked&&(o.st==='done'||(o.st==='shipped'&&o.signed))){o.afChecked=1;ch=true;if(hash(o.id)%3===0)flQ(20000,'simAfter',{oid:o.id})}});
 if(ch){save();const a=document.activeElement;if(!(a&&/INPUT|TEXTAREA/.test(a.tagName))&&!sheets.length)refreshLife()}}
setInterval(()=>{try{flTick4()}catch(e){console.warn(e)}},3000);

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
  if(a==='send')pickRole('发给',c=>{ids.slice(0,9).forEach(id=>{const p=S.L.photos.find(x=>x.id===id);if(p)addMsg(c.id,{from:'me',type:'img',img:p.img})});alSel=null;refreshLife();toast('已发给 '+c.name)});
  if(a==='del')confirmSheet('delete','删除 '+ids.length+' 张照片？','照片会从相册里删除。','删除',()=>{ids.forEach(alDel);alSel=null;save();refreshLife()})})}
function imgUsed(k){if(!k||k.startsWith('b:'))return true;if(S.L.photos.some(p=>p.img===k)||S.L.moments.some(m=>(m.pics||[]).includes(k))||S.L.xhs.some(n=>n.pic===k||(n.pics||[]).includes(k))||S.L.videos.some(v=>v.pic===k||v.cover===k||(v.pics||[]).includes(k))||(S.L.so&&(S.L.so.mat.imgs||[]).includes(k))||S.L.memos.some(m=>m.img===k)||flImgUsed(k))return true;return Object.values(S.chats).some(a=>a.some(m=>m.img===k))}
function alDel(id){const p=S.L.photos.find(x=>x.id===id);S.L.photos=S.L.photos.filter(x=>x.id!==id);if(p&&!imgUsed(p.img))delImg(p.img)}
async function alImport(){const i=document.createElement('input');i.type='file';i.accept='image/*';i.multiple=true;i.style.display='none';document.body.appendChild(i);
 i.onchange=async()=>{const fs=[...i.files].slice(0,20);i.remove();if(!fs.length)return;toast('正在导入…',1200);for(const f of fs){try{addPhoto(await putImg(await fileToImg(f,1400)),'me','upload')}catch(e){}}save();refreshLife();toast('已导入 '+fs.length+' 张')};i.click()}
function alView(id){const p=S.L.photos.find(x=>x.id===id);if(!p)return;const by=p.by==='me'?'我':whoName(p.by);
 const s=openSheet(`<div style="padding:0 16px"><img src="${pic(p.img)}" style="width:100%;max-height:58vh;object-fit:contain;border-radius:14px;background:#f6f6f6"></div><div class="pad24" style="padding-top:12px"><div class="cap">${esc(by)} · ${fmtFull(p.ts)}</div>${p.cap?`<div class="ns" style="font-size:15px;margin-top:6px;line-height:1.6">${esc(p.cap)}</div>`:''}</div>
 <div class="ft"><div class="btn o" data-f>${p.fav?'取消收藏':'收藏'}</div><div class="btn o" data-s>发给</div><div class="btn o" data-d style="color:#c0392b">删除</div></div>`);
 $('[data-f]',s).onclick=()=>{p.fav=!p.fav;save();closeSheet();refreshLife()};
 $('[data-s]',s).onclick=()=>{closeSheet();setTimeout(()=>pickRole('发给',c=>{addMsg(c.id,{from:'me',type:'img',img:p.img});toast('已发给 '+c.name)}),80)};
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
function moneySheet(cap,title,okT,needAmt,fn){if(!roles().length){toast('先在 微信 里新建一个角色');return}let sel=roles()[0].id;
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
 if(A.notify){S.notifs.unshift({id:uid(),cid:'zl_'+app,text:(({food:'外卖 · ',shop:'商店 · ',video:'ZOLIE VIDEO · ',notes:'ZOLIE NOTES · '})[app]||'')+title+(text?'：'+text:''),ts:Date.now()});S.notifs=S.notifs.slice(0,50)}
 save();if($('#win').classList.contains('on'))toast(title+(text?' · '+text:''),2200)}
function inboxN(app){return zAcct().inbox.filter(m=>!m.read&&(!app||m.app===app)).length}
function openInbox(app){lifePush(E=>{const A=zAcct();const L=A.inbox.filter(m=>!app||m.app===app);
 E.innerHTML=subHead('messages',`<div class="ib" data-rd>${I('checks')}</div>`)+`<div class="scroll" data-sc style="flex:1"><div class="pad24"><div class="ns qh1">消息中心</div><div class="g qsub">外卖与商店共用 · 订单、物流、优惠和提醒</div>
 ${L.length?L.map(m=>`<div class="qmsg ${m.read?'':'un'}" data-m="${m.id}">${mono({mono:({food:'食',shop:'店',video:'V',notes:'N'})[m.app]||'z'},'av')}<div class="mt"><b>${esc(m.title)}</b><span>${esc(m.text||'')}</span></div><em>${fmtTime(m.ts)}</em></div>`).join(''):'<div class="empty"><div class="ns">没有新消息。</div></div>'}</div><div class="lend"></div></div>`;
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
 if(!roles().length){toast('先在 微信 里新建一个角色');return}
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
 on(E,'[data-sh]',()=>pickRole('分享给',c=>{addMsg(c.id,{from:'me',type:'loc',text:sel.name});toast('已分享给 '+c.name)}));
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

/* ============ ZOLIE WECHAT · core ============ */
Object.assign(ICONS,{
scan:'<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"/>',
grp:'<circle cx="9" cy="9" r="3"/><circle cx="16.5" cy="10" r="2.5"/><path d="M3.5 19c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5M14.5 15c2.6-.6 5 .7 6 3.5"/>',
tagl:'<path d="M4 12V4h8l8 8-8 8z"/><circle cx="8.5" cy="8.5" r="1.2"/>',fileh:'<path d="M6 3.5h8l4 4v13H6z"/><path d="M14 3.5v4h4M9 13h6M12 10v6"/>',
qr:'<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2"/>',
sticker:'<path d="M5 5h14v8l-6 6H5z"/><path d="M13 19v-6h6"/>',emo:'<circle cx="12" cy="12" r="8"/><path d="M9 14.5c1.6 1.6 4.4 1.6 6 0M9.5 10v.5M14.5 10v.5"/>',
kb:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h.5M11 10h.5M15 10h.5M7 14h10"/>',wave:'<path d="M5 10v4M9 7v10M13 9v6M17 6v12M21 10v4"/>',
card:'<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M3.5 10h17"/>',mini:'<circle cx="8" cy="12" r="3.5"/><circle cx="16" cy="12" r="3.5"/>',
look:'<path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.5"/>',near:'<circle cx="12" cy="12" r="2.5"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="9.5" stroke-dasharray="2 3"/>',
game:'<rect x="3" y="8" width="18" height="9" rx="4.5"/><path d="M7 12.5h3M8.5 11v3M15.5 12h.5M17.5 13.5h.5"/>',
pub:'<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 9h8M8 12.5h8M8 16h5"/>',svc:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><circle cx="16.5" cy="16.5" r="3.5"/>',
fwd2:'<path d="M14 6l6 6-6 6M20 12H8a4 4 0 0 0-4 4v2"/>',sel:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/>',
eyeoff:'<path d="M3 12s3.5-6 9-6c2 0 3.6.7 5 1.7M21 12s-3.5 6-9 6c-2 0-3.6-.7-5-1.7M4 4l16 16"/>',dice:'<rect x="4.5" y="4.5" width="15" height="15" rx="3"/><circle cx="9" cy="9" r=".8"/><circle cx="15" cy="15" r=".8"/><circle cx="12" cy="12" r=".8"/>',
calc:'<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M8 7.5h8M8.5 12h.5M12 12h.5M15.5 12h.5M8.5 16h.5M12 16h.5M15.5 16h.5"/>',
alarm:'<circle cx="12" cy="13" r="7"/><path d="M12 9.5V13l2.5 1.5M5 4.5L3 6.5M19 4.5l2 2"/>',redo:'<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>',
alert:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5.5M12 16v.5"/>',key:'<circle cx="8" cy="14" r="4"/><path d="M11 11l8-8M16 6l2 2M14 8l2 2"/>',
dev:'<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 3 3 14 0 17M12 3.5c-3 3-3 14 0 17"/>',
db:'<ellipse cx="12" cy="6" rx="7" ry="2.5"/><path d="M5 6v12c0 1.4 3 2.5 7 2.5s7-1.1 7-2.5V6M5 12c0 1.4 3 2.5 7 2.5s7-1.1 7-2.5"/>',
brain:'<path d="M9 5a3 3 0 0 0-3 3 3 3 0 0 0-1 5.5A3 3 0 0 0 9 19h1V5zM15 5a3 3 0 0 1 3 3 3 3 0 0 1 1 5.5A3 3 0 0 1 15 19h-1V5z"/>'});
const WXSET0={bubble:'round',timeMode:'5m',preview:true,sound:true,autobak:true,voiceMode:'tap',replyLen:'mid',replyMax:4,emojiFreq:'some',temp:.95,readRcpt:true,online:true,enterSend:false,simFail:false,lang:'简体中文',addBy:{id:true,phone:true,group:true,card:true},momRange:'all',showRegion:true,showLoc:false,notifyAll:true,msgNotify:true,groupNotify:true,callNotify:true,fontScale:'m',defaultBg:'',cacheAt:0};
function wxDef(){return{v:1,sg:[],hidden:[],notes:[],nmute:{},reqs:[],tags:[],rep:{},stk:{inst:['line','kao'],fav:[],recent:[],custom:[],ver:{}},emoRecent:[],mini:{added:['calc','acc','pomo','coin','days','note'],fav:[],recent:[]},files:[],set:Object.assign({},WXSET0),
 sec:{pwd:'',phone:'',mail:'',verify:true,alert:true,devices:[],logins:[]},pinMsg:{},drafts:{},momDraft:null,momNotes:[],momSched:[],cover:'',region:'',kan:[],pubFol:['zolie'],discRecent:[],tf:{},autobak:0,sel:null}}
function wxEnsure(){const d=wxDef();S.wx=Object.assign(d,S.wx||{});const W=S.wx;W.set=Object.assign({},WXSET0,W.set||{});W.stk=Object.assign(d.stk,W.stk||{});W.mini=Object.assign(d.mini,W.mini||{});W.sec=Object.assign(d.sec,W.sec||{});
 if(!W.sec.devices.length)W.sec.devices=[{id:'d1',name:'iPhone · Safari（本机）',at:Date.now(),cur:true}];
 if(!S.contacts.find(c=>c.id==='filehelper')){S.contacts.push({id:'filehelper',name:'文件传输助手',mono:'文',line:'在手机之间传文件',kind:'file',builtin:true,created:Date.now(),updated:Date.now(),pinned:false,muted:false,star:false});S.chats.filehelper=S.chats.filehelper||[]}
 S.contacts.forEach(c=>{if(c.kind==='role'||c.kind==='help'){c.wxid=c.wxid||(c.id==='zo'?'zo_help':'zl_'+String(c.id).slice(-6));if(c.region==null)c.region='';if(!c.tags)c.tags=[];if(!c.mems){c.mems=[];if(c.memory)c.mems.push({id:uid(),cat:'重要内容',text:c.memory,pri:2,ts:c.updated||Date.now(),src:'档案'})}
   if(c.ctxLen==null)c.ctxLen=30;if(c.ctxFrom==null)c.ctxFrom=0;if(!c.perm)c.perm={chatOnly:false,hideMine:false,hideTheirs:false};if(c.source==null)c.source=c.builtin?'系统':'新建角色';c.addedAt=c.addedAt||c.created||Date.now();if(c.care==null)c.care=false;if(c.blocked==null)c.blocked=false;if(c.hidden==null)c.hidden=false;if(c.grp==null)c.grp=''}
  if(c.kind==='group'){c.members=c.members||[];c.notice=c.notice||'';c.intro=c.intro||'';if(c.joinVerify==null)c.joinVerify=false;c.invite=c.invite||'all';c.myNick=c.myNick||'';c.gmute=!!c.gmute}});
 // migrate old message shapes
 for(const k in S.chats)(S.chats[k]||[]).forEach(m=>{if(typeof m.quote==='string'&&m.quote)m.quote={id:'',t:m.quote};if(!m.st&&m.from==='me')m.st='sent'})}
const WXS=()=>S.wx.set;
const dn=c=>!c?'已删除':(c.kind==='role'&&c.note?c.note:c.name);
const isGroup=c=>c&&c.kind==='group';
function liveContacts(){return S.contacts.filter(c=>!c.deleted&&(c.kind==='role'||c.kind==='help'))}
function friends(){return S.contacts.filter(c=>!c.deleted&&c.kind==='role')}
function gMembers(g){return (g.members||[]).map(m=>Object.assign({},m,{c:C(m.id)})).filter(m=>m.c&&!m.c.deleted)}
function wav(c,cls='av',st=''){if(isGroup(c)){const ms=gMembers(c).slice(0,4).map(m=>m.c);const n=ms.length+1;return `<div class="w-gav ${cls}" style="${st}">${[{mono:S.me.mono||S.me.name.slice(0,1)},...ms].slice(0,4).map(x=>mono(x,'')).join('')}</div>`}return mono(c||{name:'?'},cls,st)}
function meMono(){return {mono:S.me.mono||S.me.name.slice(0,1)}}
function wxNote(cat,text,ref={}){if(S.wx.nmute[cat])return;S.wx.notes.unshift(Object.assign({id:uid(),cat,text,ts:Date.now(),read:false},ref));S.wx.notes=S.wx.notes.slice(0,300)}
const NCAT={chat:'聊天消息',group:'群消息',at:'@我',quote:'引用我',like:'点赞',comment:'评论',reply:'回复',post:'好友动态',freq:'好友申请',accept:'已通过',change:'资料变更',sys:'系统'};
const NGRP={chat:['chat','group','at','quote'],act:['like','comment','reply','post'],fr:['freq','accept','change'],sys:['sys']};
function noteUnread(g){return S.wx.notes.filter(n=>!n.read&&(!g||NGRP[g].includes(n.cat))).length}
/* ---- message helpers ---- */
function mText(m){if(!m)return '';if(m.recalled)return '';switch(m.type){case 'voice':return '[语音 '+(m.dur||1)+'″] '+(m.text||'');case 'img':return '[图片]'+(m.desc?' '+m.desc:'');case 'sticker':return '[表情] '+(m.cap||'');case 'loc':return '[位置] '+(m.text||'');case 'file':return '[文件] '+(m.name||'');case 'tf':return '[转账 ¥'+money(m.amt)+'] '+(m.note||'');case 'rq':return '[收款 '+(m.amt?'¥'+money(m.amt):'')+'] '+(m.note||'');case 'card':return '['+(m.tag||'卡片')+'] '+(m.title||'')+(m.sub?' · '+m.sub:'');case 'mini':return '[小程序] '+(m.title||'');case 'moment':return '[朋友圈] '+(m.text||'');case 'fwd':return '[聊天记录] '+(m.title||'');case 'pcard':return '[名片] '+(m.title||'');default:return m.text||''}}
function preview(m){if(!m)return '';if(m.recalled)return m.from==='me'?'你撤回了一条消息':(m.who&&C(m.who)?dn(C(m.who)):'对方')+'撤回了一条消息';if(m.from==='sys')return m.text||'';const t=mText(m);return t}
function quoteSum(m){if(!m)return '';const who=m.from==='me'?S.me.name:(m.who?dn(C(m.who)):dn(C(m.cid)))||'';return (who?who+'：':'')+(m.type==='voice'?'[语音] '+(m.text||''):m.type==='img'?'[图片] '+(m.desc||''):mText(m)).slice(0,60)}
function chatVisible(cid){return curChat===cid&&$('#win').classList.contains('on')&&$('#lock').classList.contains('gone')&&!document.hidden}
/* override: incoming / generic add. Block enforcement lives here and in wxSend / wxReply. */
function addMsg(cid,m){const c=C(cid);if(!c)return null;
 if(c.blocked||c.deleted){if(m.from!=='sys'){return null}}
 if(isGroup(c)&&(c.dissolved||c.left)&&m.from!=='sys')return null;
 m.id=m.id||uid();m.ts=m.ts||Date.now();if(m.from==='me'&&!m.st)m.st='sent';S.chats[cid]=S.chats[cid]||[];S.chats[cid].push(m);
 if(m.from==='them'){if(c.hidden){c.hidden=false}S.wx.hidden=S.wx.hidden.filter(x=>x!==cid);
  if(!chatVisible(cid)){S.unread[cid]=(S.unread[cid]||0)+1;const muted=c.muted;
   const at=isGroup(c)&&m.text&&(m.text.includes('@'+(c.myNick||S.me.name))||m.text.includes('@所有人'));
   wxNote(at?'at':(isGroup(c)?'group':'chat'),(isGroup(c)?dn(C(m.who))+'：':'')+preview(m),{cid,mid:m.id});
   if(at)c.atMe=m.id;
   if(m.quote&&m.quote.mine)wxNote('quote',dn(C(m.who||cid))+' 引用了你的消息',{cid,mid:m.id});
   if(!muted||at){S.notifs.unshift({id:uid(),cid,text:(WXS().preview?(isGroup(c)?dn(C(m.who))+'：':'')+preview(m):'你收到了一条新消息'),ts:m.ts});S.notifs=S.notifs.slice(0,50);if(S.set.notify&&WXS().msgNotify&&!dndNow())banner(c,WXS().preview?preview(m):'你收到了一条新消息')}}}
 save();wxRefresh(cid);return m}
function wxRefresh(cid){renderTabSoft();stack.forEach(p=>{if(p.chat&&(!cid||p.chat===cid)&&p.paint)p.paint()});if(!$('#lock').classList.contains('gone'))renderLock();if($('#nc').classList.contains('on'))renderNC()}
function renderTabSoft(){if($('#win').classList.contains('on'))renderTab()}
function refreshChat(){stack.forEach(p=>{if(p.chat&&p.paint)p.paint()})}
/* ---- core send (no reply path, ever) ---- */
const WSEND={};
function sendBlockReason(cid){const c=C(cid);if(!c||c.deleted)return '对方已不是你的好友';if(c.blocked)return '你已将 '+dn(c)+' 加入黑名单，解除后才能发消息';if(isGroup(c)){if(c.dissolved)return '该群已解散';if(c.left)return '你已退出该群聊'}return ''}
function wxSend(cid,m){const why=sendBlockReason(cid);if(why){toast(why,2200);return null}
 const sig=cid+'|'+m.type+'|'+(m.text||m.name||m.img||m.stk||m.amt||'');const now=Date.now();if(WSEND[sig]&&now-WSEND[sig]<700)return null;WSEND[sig]=now;
 const msg=Object.assign({from:'me',type:'text'},m,{st:'sending'});const r=addMsg(cid,msg);if(!r)return null;delete S.wx.drafts[cid];
 setTimeout(()=>{const fail=WXS().simFail||(navigator.onLine===false);r.st=fail?'fail':'sent';save();wxRefresh(cid)},320);
 return r}
function wxRetry(cid,mid){const why=sendBlockReason(cid);if(why){toast(why,2200);return}const m=(S.chats[cid]||[]).find(x=>x.id===mid);if(!m||m.st!=='fail')return;m.st='sending';save();wxRefresh(cid);
 setTimeout(()=>{m.st=(WXS().simFail||navigator.onLine===false)?'fail':'sent';if(m.st==='sent'){m.ts=Date.now();const a=S.chats[cid];a.splice(a.indexOf(m),1);a.push(m)}save();wxRefresh(cid)},380)}
/* no-op legacy hooks: nothing may auto-reply */
function requestReply(){}
function sendCard(cid,card){return wxSend(cid,Object.assign({type:'card'},card))}
function momentReact(){}
function momentReply(){}
/* ---- reply engine: only from the「让 CHAR 回复」buttons ---- */
const WP={};
function replyBusy(cid,who){return !!WP[cid+':'+(who||cid)]}
function anyBusy(cid){return Object.keys(WP).some(k=>k.startsWith(cid+':'))}
function replyBlockReason(cid,who){const c=C(cid);if(!c||c.deleted)return '对方已不是你的好友';if(c.blocked)return '已拉黑 '+dn(c)+'，TA 无法给你发消息';
 if(isGroup(c)){if(c.dissolved||c.left)return '群聊不可用';const w=C(who);if(!w||w.deleted)return '成员不存在';if(w.blocked)return dn(w)+' 在黑名单中，无法在群里回复你';const mm=(c.members||[]).find(x=>x.id===who);if(!mm)return dn(w)+' 不在群里';if(mm.mute||c.gmute&&mm.role==='member')return dn(w)+' 已被禁言'}return ''}
function memText(c){const ms=(c.mems||[]).slice().sort((a,b)=>(b.pri||1)-(a.pri||1)||b.ts-a.ts).slice(0,40);return ms.length?ms.map(m=>`- [${m.cat}${m.pri>=3?'·重要':''}] ${m.text}`).join('\n'):''}
function replyRules(c){const s=WXS();const len={short:'每条很短，像随手回的微信',mid:'长短自然，偶尔一两句长的',long:'可以多说一些，有一两条较长的消息'}[s.replyLen]||'';const emo={none:'不用 emoji 和颜文字',some:'偶尔自然地用一个 emoji 或颜文字，不要堆叠',more:'可以常用 emoji 或颜文字，但每条最多一个，不要堆叠'}[s.emojiFreq]||'';
 return `回复规则：像真人发微信，口语、自然；一次回复 1–${s.replyMax} 条消息，每条单独一行；${len}；${emo}；不要用括号描写动作，不要旁白，不要说自己是 AI，不要替${S.me.name}说话。
需要时可以用这些格式单独占一行：
[语音 秒数] 语音里说的话   （模拟语音，秒数 2–60）
[表情 名称]   （发一个表情包，名称如：抱抱、好的、晚安、哭哭、开心、生气、害羞）
[图片 画面描述]
[位置 地点名]
[转账 金额 备注]   （给${S.me.name}转钱，少用）
[收下转账] 或 [退还转账]   （处理${S.me.name}发给你的转账）
[同意收款 金额] 或 [拒绝收款]   （处理${S.me.name}向你发起的收款）
[文件 文件名 一句话内容]`}
function roleSys(c,g,wb){const me=S.me.name;const rel=c.relTag||c.rel;let s=(wb&&wb.before?`【世界书 · 世界设定】\n${wb.before}\n\n`:'')+`你现在是「${c.name}」${c.note?`（${me}给你的备注是「${c.note}」）`:''}，正在用手机微信${g?`在群聊「${g.name}」里聊天。群成员：${me}（你认识的人）、${gMembers(g).map(m=>dn(m.c)+(m.gnick?'（群昵称 '+m.gnick+'）':'')).join('、')}。${g.notice?'群公告：'+g.notice+'。':''}你只代表 ${c.name} 一个人发言，不要替其他成员说话，不要在开头写自己的名字。`:`和${me}聊天。`}
人设：${c.persona||'（未填写，请根据名字自然地扮演一个真实的人）'}
${rel?`你和${me}的关系：${rel}\n`:''}${c.bday?`你的生日：${c.bday}\n`:''}${c.line?`你的签名：${c.line}\n`:''}${c.region?`地区：${c.region}\n`:''}`;
 const mt=memText(c);if(mt)s+=`你记得的事（按重要程度）：\n${mt}\n`;if(c.care)s+=`${me}把你设为了特别关心。\n`;if(wb&&wb.after)s+=`【世界书 · 相关设定（你知道这些事）】\n${wb.after}\n`;
 s+=replyRules(c)+`\n现在时间 ${new Date().toLocaleString('zh-CN',{hour12:false})}。`;return s}
function histLine(m,cid){let t=m.type==='text'?(m.text||''):mText(m);if(m.quote&&m.quote.t)t=`「引用：${m.quote.t}」\n`+t;if(m.type==='tf'){t+=` · ${m.from==='me'?'我':'对方'}转出 · 状态：${{wait:'待收款',got:'已收款',back:'已退还'}[m.tfs]||''}`}if(m.type==='rq')t+=` · 状态：${{wait:'待处理',paid:'已支付',no:'已拒绝'}[m.rqs]||''}`;return t}
function ctxMsgs(cid,beforeIdx,whoId){const c=C(cid);const g=isGroup(c)?c:null;const tc=g?C(whoId):c;let a=(S.chats[cid]||[]).slice(0,beforeIdx==null?undefined:beforeIdx).filter(m=>!m.recalled&&m.from!=='sys'&&m.st!=='fail'&&m.st!=='sending');
 a=a.filter(m=>m.ts>=(tc.ctxFrom||0));a=a.slice(-Math.max(4,Math.min(200,tc.ctxLen||30)));
 if(!g)return a.map(m=>({role:m.from==='me'?'user':'assistant',content:histLine(m,cid)}));
 return a.map(m=>m.from==='them'&&m.who===whoId?{role:'assistant',content:histLine(m,cid)}:{role:'user',content:(m.from==='me'?(c.myNick||S.me.name):dn(C(m.who)))+'：'+histLine(m,cid)})}
function parseReply(out,cid,whoId){const c=C(cid);const g=isGroup(c);const nm=g?dn(C(whoId)):'';let lines=String(out).replace(/\r/g,'').split(/\n+/).map(s=>s.trim()).filter(Boolean);
 const max=Math.max(1,Math.min(8,WXS().replyMax||4));const res=[];
 for(let l of lines){l=l.replace(/^[-*•]\s*/,'');if(g){const who=C(whoId);[who.name,dn(who)].forEach(n=>{if(n&&l.startsWith(n+'：'))l=l.slice(n.length+1);if(n&&l.startsWith(n+':'))l=l.slice(n.length+1)})}l=l.replace(/^「(.*)」$/,'$1').trim();if(!l)continue;
  let mm;
  if(mm=l.match(/^\[(?:语音)\s*(\d+)?\s*[″"秒s]?\]\s*(.*)$/)){const tx=mm[2]||'…';res.push({type:'voice',text:tx,dur:Math.max(1,Math.min(60,+mm[1]||Math.ceil(tx.length/4)+1))});continue}
  if(mm=l.match(/^\[(?:表情包?|贴纸)\s*([^\]]*)\]$/)){res.push(stickerFor(mm[1]||'开心'));continue}
  if(mm=l.match(/^\[图片\s*([^\]]*)\]$/)){res.push({type:'img',desc:str(mm[1]||'一张照片',60),sim:1});continue}
  if(mm=l.match(/^\[位置\s*([^\]]*)\]$/)){res.push({type:'loc',text:str(mm[1]||'某处',30)});continue}
  if(mm=l.match(/^\[转账\s*¥?\s*([\d.]+)\s*([^\]]*)\]$/)){const a=r2(+mm[1]);if(a>0)res.push({type:'tf',amt:Math.min(a,52000),note:str(mm[2],20),tfs:'wait'});continue}
  if(/^\[收下转账\]$/.test(l)){res.push({act:'tfgot'});continue}if(/^\[退还转账\]$/.test(l)){res.push({act:'tfback'});continue}
  if(mm=l.match(/^\[同意收款\s*¥?\s*([\d.]*)\s*\]$/)){res.push({act:'rqpay',amt:+mm[1]||0});continue}if(/^\[拒绝收款\]$/.test(l)){res.push({act:'rqno'});continue}
  if(mm=l.match(/^\[文件\s*(\S+)\s*([^\]]*)\]$/)){res.push({type:'file',name:str(mm[1],40),body:str(mm[2],400),size:(1+hash(mm[1])%900)+' KB',sim:1});continue}
  res.push({type:'text',text:str(l,1200)})}
 const msgs=res.filter(x=>!x.act).slice(0,max);const acts=res.filter(x=>x.act);return{msgs,acts}}
function applyActs(cid,acts,whoId){const a=S.chats[cid]||[];const c=C(whoId||cid);
 acts.forEach(x=>{if(x.act==='tfgot'||x.act==='tfback'){const t=[...a].reverse().find(m=>m.type==='tf'&&m.from==='me'&&m.tfs==='wait'&&(!m.to||m.to===(whoId||cid)));if(!t)return;
   if(x.act==='tfgot'){t.tfs='got';t.doneAt=Date.now();addMsg(cid,{from:'sys',text:dn(c)+' 已收下你的转账 ¥'+money(t.amt)+'（模拟钱包）'})}
   else{t.tfs='back';t.doneAt=Date.now();S.L.wallet.bal=r2(S.L.wallet.bal+t.amt);walletTx({title:dn(c)+' 退还转账',sub:'模拟钱包 · 转账退还',amt:t.amt,mono:c.mono||c.name.slice(0,1),cid:c.id,kind:'tf'});addMsg(cid,{from:'sys',text:dn(c)+' 退还了你的转账 ¥'+money(t.amt)+'（模拟钱包）'})}}
  if(x.act==='rqpay'||x.act==='rqno'){const q=[...a].reverse().find(m=>m.type==='rq'&&m.from==='me'&&m.rqs==='wait');if(!q)return;
   if(x.act==='rqpay'){const amt=r2(q.amt||x.amt||0);if(!(amt>0)){q.rqs='no';return}q.rqs='paid';q.paid=amt;S.L.wallet.bal=r2(S.L.wallet.bal+amt);walletTx({title:dn(c)+' 向你付款',sub:'模拟钱包 · '+(q.note||'收款'),amt,mono:c.mono||c.name.slice(0,1),cid:c.id,kind:'tf'});addMsg(cid,{from:'sys',text:dn(c)+' 已支付 ¥'+money(amt)+'（模拟钱包）'})}
   else{q.rqs='no';addMsg(cid,{from:'sys',text:dn(c)+' 拒绝了收款'})}}})}
async function genReply(cid,whoId,beforeIdx){const c=C(cid);const tc=isGroup(c)?C(whoId):c;
 let h=ctxMsgs(cid,beforeIdx,whoId);const _wb=tc.id==='zo'?null:wbInject(cid,isGroup(c)?whoId:null,h,tc);
 const sys=tc.id==='zo'?ZO_PROMPT.replace('{me}',S.me.name)+'\n'+'一次回复 1 条消息即可。':roleSys(tc,isGroup(c)?c:null,_wb);if(!h.length||h[h.length-1].role==='assistant')h.push({role:'user',content:isGroup(c)?'（群里安静了一会儿，请你自然地说点什么）':'（'+S.me.name+'没有说新的话，请你自然地接着聊或主动开个话题）'});
 const out=await chatAPI([{role:'system',content:sys},...h],{max:tc.id==='zo'?900:Math.min(1400,260*(WXS().replyMax||4)),temp:tc.id==='zo'?.5:+WXS().temp||.95});
 if(!out)throw new Error('空回复');
 if(tc.id==='zo')return{msgs:[{type:'text',text:str(out,3000)}],acts:[]};
 const r=parseReply(out,cid,whoId);if(!r.msgs.length&&!r.acts.length)throw new Error('空回复');return r}
function wxReply(cid,whoId){const c=C(cid);if(!c)return;whoId=isGroup(c)?whoId:cid;const why=replyBlockReason(cid,whoId);if(why){toast(why,2200);return}
 if(c.kind==='file'){toast('文件传输助手不会回复');return}
 if(!apiReady()){toast('请先在 我 → 设置 → API 设置 中连接');return}
 const key=cid+':'+whoId;if(WP[key])return Promise.resolve();WP[key]=1;wxRefresh(cid);
 return (async()=>{try{const r=await genReply(cid,whoId);
   if(replyBlockReason(cid,whoId))throw new Error(replyBlockReason(cid,whoId));
   const rid='r'+uid();S.wx.rep[rid]={cid,who:whoId,cur:0,vers:[{at:Date.now(),msgs:r.msgs}]};
   r.msgs.forEach((x,i)=>addMsg(cid,Object.assign({},x,{from:'them',who:isGroup(c)?whoId:undefined,rid,ri:i,ts:Date.now()+i})));
   applyActs(cid,r.acts,whoId);if(!r.msgs.length)delete S.wx.rep[rid];save()}
  catch(e){toast(e.message==='noapi'?'请先连接 API':'回复失败：'+e.message,3200)}
  finally{delete WP[key];wxRefresh(cid)}})()}
function repMsgs(rid){const R=S.wx.rep[rid];if(!R)return [];return (S.chats[R.cid]||[]).filter(m=>m.rid===rid)}
function materialize(rid){const R=S.wx.rep[rid];if(!R)return;const a=S.chats[R.cid]||[];let at=a.findIndex(m=>m.rid===rid);const old=a.filter(m=>m.rid===rid);if(at<0)at=a.length;
 const t0=old.length?old[0].ts:Date.now();S.chats[R.cid]=a.filter(m=>m.rid!==rid);const v=R.vers[R.cur]||{msgs:[]};
 const nm=v.msgs.map((x,i)=>Object.assign({},x,{id:rid+'_v'+R.cur+'_'+i+'_'+(R.vers[R.cur].edited||0),from:'them',who:R.who!==R.cid?R.who:undefined,rid,ri:i,ts:t0+i}));
 S.chats[R.cid].splice(at,0,...nm)}
function wxReroll(rid){const R=S.wx.rep[rid];if(!R)return;const key=R.cid+':'+R.who;if(WP[key]||WP['rr'+rid])return;const why=replyBlockReason(R.cid,R.who);if(why){toast(why,2200);return}
 if(!apiReady()){toast('请先连接 API');return}WP['rr'+rid]=1;WP[key]=1;wxRefresh(R.cid);
 (async()=>{try{const a=S.chats[R.cid]||[];const idx=a.findIndex(m=>m.rid===rid);const r=await genReply(R.cid,R.who,idx<0?a.length:idx);
   if(!S.wx.rep[rid])return;if(!r.msgs.length)throw new Error('空回复');R.vers.push({at:Date.now(),msgs:r.msgs});R.cur=R.vers.length-1;materialize(rid);applyActs(R.cid,r.acts,R.who);save();toast('已重 Roll · 第 '+R.vers.length+' 版',1200)}
  catch(e){toast('重 Roll 失败：'+e.message,3000)}finally{delete WP['rr'+rid];delete WP[key];wxRefresh(R.cid)}})()}
function wxVer(rid,d){const R=S.wx.rep[rid];if(!R)return;const n=R.cur+d;if(n<0||n>=R.vers.length)return;R.cur=n;materialize(rid);save();wxRefresh(R.cid)}
function wxVerDel(rid){const R=S.wx.rep[rid];if(!R)return;R.vers.splice(R.cur,1);if(!R.vers.length){S.chats[R.cid]=(S.chats[R.cid]||[]).filter(m=>m.rid!==rid);delete S.wx.rep[rid];save();wxRefresh(R.cid);toast('已删除这条回复');return}
 R.cur=Math.min(R.cur,R.vers.length-1);materialize(rid);save();wxRefresh(R.cid);toast('已删除这一版')}
function msgToLine(x){switch(x.type){case 'voice':return `[语音 ${x.dur}] ${x.text}`;case 'sticker':return `[表情 ${x.cap||''}]`;case 'img':return `[图片 ${x.desc||''}]`;case 'loc':return `[位置 ${x.text}]`;case 'tf':return `[转账 ${x.amt} ${x.note||''}]`;case 'file':return `[文件 ${x.name} ${x.body||''}]`;default:return x.text||''}}
function wxVerEdit(rid){const R=S.wx.rep[rid];if(!R)return;const v=R.vers[R.cur];
 form({cap:'edit reply · 第 '+(R.cur+1)+'/'+R.vers.length+' 版',title:'编辑这条回复',okT:'保存',fields:[{k:'t',label:'每行一条消息 · 可用 [语音 8] 文字 / [表情 名称]',type:'area',rows:7,val:v.msgs.map(msgToLine).join('\n')}],
  onok:o=>{const r=parseReply(o.t,R.cid,R.who);if(!r.msgs.length){toast('至少保留一条');return false}v.msgs=r.msgs;v.edited=Date.now();materialize(rid);save();wxRefresh(R.cid);toast('已保存')}})}
/* ---- stickers & emoji data (built-in, simple) ---- */
const STK_PACKS=[
 {id:'line',name:'线条小日常',cat:'日常',v:2,items:[['抱抱','(っ´▽`)っ'],['好的','OK.'],['晚安','☾ night'],['哭哭','(╥﹏╥)'],['开心','(＾▽＾)'],['生气','(｀へ´)'],['害羞','(*/ω＼*)'],['想你','miss u'],['在吗','· · ?'],['收到','✓ 收到'],['吃饭','饭 ♨'],['加油','ﾌｧｲﾄ!']]},
 {id:'kao',name:'颜文字合集',cat:'颜文字',v:1,items:[['摸摸头','(´･ω･`)ノ'],['震惊','Σ(っ °Д °;)'],['无语','(￣▽￣;)'],['得意','( ̄ー ̄)'],['委屈','(´；ω；`)'],['比心','(｡♥‿♥｡)'],['睡觉','(￣o￣) zzZ'],['拜托','(人´∀`)']]},
 {id:'word',name:'纯白文字',cat:'文字',v:1,items:[['嗯嗯','嗯嗯'],['好耶','好耶'],['救命','救 命'],['不想上班','不想上班'],['马上','马上'],['想吃','想吃'],['哈哈哈','哈哈哈哈'],['对不起','对不起嘛']]},
 {id:'sym',name:'小符号',cat:'符号',v:1,items:[['星星','✦'],['月亮','☾'],['太阳','☼'],['爱心','♡'],['音符','♪'],['云','☁'],['雪','❄'],['花','✿']]},
 {id:'cat',name:'猫猫的一天',cat:'动物',v:3,items:[['猫猫探头','ฅ(=･ω･=)'],['猫猫睡觉','(=ↀωↀ=) zz'],['猫猫生气','(=｀ω´=)'],['猫猫贴贴','(=^･ｪ･^=)♡'],['猫猫震惊','(=ﾟдﾟ=)'],['猫猫晚安','(=˘ω˘=)☾']]},
 {id:'work',name:'打工人',cat:'日常',v:1,items:[['在忙','在忙…'],['下班','下班!'],['摸鱼','摸鱼中'],['开会','开会中'],['加班','又加班'],['周五','周五快乐']]}];
const EMOJI='😀 😄 😁 😆 😅 🤣 😂 🙂 😉 😊 😇 🥰 😍 🤩 😘 😗 😚 😋 😛 😜 🤪 😝 🤗 🤭 🤫 🤔 😐 😑 😶 😏 😒 🙄 😬 😌 😔 😪 😴 😷 🥵 🥶 😵 🥳 😎 🤓 😕 😟 🙁 😮 😯 😲 😳 🥺 😦 😧 😨 😰 😥 😢 😭 😱 😖 😣 😞 😓 😩 😫 🥱 😤 😡 😠 🤬 👍 👎 👌 ✌️ 🤞 🤝 🙏 👏 🙌 💪 👋 ❤️ 🧡 💛 💚 💙 💜 🤍 🖤 💔 💕 💞 💤 ✨ 🌙 ☀️ ⭐ 🌸 🍀 🍰 🍵 ☕ 🍜 🎂 🎁 🎉 🐱 🐶'.split(' ');
const SYSEMO=['[微笑]','[撇嘴]','[色]','[发呆]','[得意]','[流泪]','[害羞]','[睡]','[大哭]','[尴尬]','[调皮]','[呲牙]','[惊讶]','[难过]','[囧]','[抓狂]','[偷笑]','[愉快]','[白眼]','[傲慢]','[困]','[惊恐]','[憨笑]','[奋斗]','[疑问]','[嘘]','[晕]','[再见]','[擦汗]','[抠鼻]','[鼓掌]','[坏笑]','[哈欠]','[委屈]','[快哭了]','[亲亲]','[可怜]','[玫瑰]','[爱心]','[强]','[握手]','[胜利]','[抱拳]','[OK]'];
const KAO=['(＾▽＾)','(´･ω･`)','(╥﹏╥)','(｀へ´)','(*/ω＼*)','(っ´▽`)っ','Σ(っ °Д °;)','(￣▽￣;)','( ̄ー ̄)','(｡♥‿♥｡)','(￣o￣) zzZ','(人´∀`)','ヽ(✿ﾟ▽ﾟ)ノ','(๑•̀ㅂ•́)و✧','(ง •_•)ง','(〃∀〃)','(｡•́︿•̀｡)','(ノ°ο°)ノ','┐(´д`)┌','(・∀・)','(>_<)','(^_−)☆','(=^･ω･^=)','ʕ•ᴥ•ʔ','(ᵔᴥᵔ)','(´∀｀)♡'];
function allStk(){const o=[];STK_PACKS.forEach(p=>p.items.forEach((x,i)=>o.push({p:p.id,i,cap:x[0],g:x[1]})));return o}
function stickerFor(name){name=String(name||'').trim();const inst=S.wx.stk.inst;const pool=allStk().filter(s=>inst.includes(s.p));const s=pool.find(s=>s.cap===name)||pool.find(s=>name&&(s.cap.includes(name)||name.includes(s.cap)))||allStk().find(s=>s.cap===name);
 return s?{type:'sticker',stk:s.p+':'+s.i,cap:s.cap}:{type:'sticker',stk:'t:'+name,cap:name||'表情'}}
function stkHTML(k,cap){k=String(k||'');if(k.startsWith('c:')){const cu=S.wx.stk.custom.find(x=>x.id===k.slice(2));return `<div class="w-stk img" style="background-image:url('${cu?pic(cu.img):''}')"></div>`}
 if(k.startsWith('t:'))return `<div class="w-stk"><span>${esc(k.slice(2)||cap)}</span></div>`;const [p,i]=k.split(':');const pk=STK_PACKS.find(x=>x.id===p);const it=pk&&pk.items[+i];return `<div class="w-stk"><span>${esc(it?it[1]:cap)}</span><i>${esc(it?it[0]:cap||'')}</i></div>`}

/* ============ ZOLIE WECHAT · 微信 tab + chat ============ */
let wF='all',wQ='',wSel=null;
function sessions(){return S.contacts.filter(c=>!c.deleted&&!c.hidden&&!S.wx.hidden.includes(c.id)&&(isGroup(c)?!c.dissolved||(S.chats[c.id]||[]).length:((S.chats[c.id]||[]).length||c.pinned)))}
function sortSess(list){return list.sort((a,b)=>(b.pinned?1:0)-(a.pinned?1:0)||((lastMsg(b.id)||{}).ts||b.created)-((lastMsg(a.id)||{}).ts||a.created))}
function totalUnread(){return S.contacts.filter(c=>!c.deleted&&!c.muted).reduce((n,c)=>n+(S.unread[c.id]||0),0)}
function typeIc(m){if(!m||m.recalled)return '';const k={voice:'mic',img:'img',file:'clip',tf:'wallet',rq:'wallet',loc:'map',sticker:'emo',mini:'mini'}[m.type];return k?I(k,'width:13px;height:13px;stroke:#aaa;vertical-align:-2px;margin-right:3px'):''}
function sessPrev(c){const d=S.wx.drafts[c.id];if(d&&curChat!==c.id)return `<em class="w-red">[草稿]</em> ${esc(d)}`;const m=lastMsg(c.id);if(!m)return esc(c.line||'');let pre='';
 if(isGroup(c)&&c.atMe&&S.unread[c.id])pre='<em class="w-red">[有人@我]</em> ';if(anyBusy(c.id))return '<span class="g">正在回复…</span>';
 const sp=isGroup(c)&&m.from==='them'&&!m.recalled?esc(dn(C(m.who)))+'：':'';const fail=m.from==='me'&&m.st==='fail'?I('alert','width:13px;height:13px;vertical-align:-2px;margin-right:3px'):'';return pre+fail+sp+typeIc(m)+esc(preview(m))}
function wxHome(T){const u=totalUnread();
 if(!$('.w-home',T)){T.innerHTML=`<div class="w-home" style="display:contents"><div>${SB()}</div><div class="ttl"><div><div class="cap" style="margin-bottom:6px" data-cnt></div><h1>微信</h1></div><div class="tr w-tr"><div class="ib w-rel" data-nc>${I('bell')}<span class="w-dot" data-ncb></span></div><div class="ib" data-gs>${I('search')}</div><div class="ib" data-add>${I('plus')}</div></div></div>
 <div class="w-quick" data-quick></div><div class="chips w-chips" data-chips></div><div class="w-selbar" data-selbar></div><div class="body scroll" data-list></div></div>`;
  on(T,'[data-nc]',openNotes);on(T,'[data-gs]',()=>wxSearch(''));on(T,'[data-add]',plusMenu);
  $('[data-quick]',T).innerHTML=[['uadd','新朋友',()=>openReqs()],['grp','群聊',()=>openGroups()],['tagl','标签',()=>openTags()],['moments','朋友圈',()=>openMoments()],['star','收藏',()=>openFavs()],['fileh','文件传输',()=>openChat('filehelper')],['scan','扫一扫',()=>openScan()],['gear','设置',()=>openWxSet()]].map((q,i)=>`<div data-q="${i}"><span>${I(q[0])}</span>${q[1]}</div>`).join('');
  const QF=[()=>openReqs(),()=>openGroups(),()=>openTags(),()=>openMoments(),()=>openFavs(),()=>openChat('filehelper'),()=>openScan(),()=>openWxSet()];$$('[data-q]',T).forEach(d=>d.onclick=()=>QF[+d.dataset.q]())}
 $('[data-cnt]',T).textContent=`zolie wechat · ${u} unread`;const nb=$('[data-ncb]',T);const nu=noteUnread();nb.textContent=nu?(nu>99?'99+':nu):'';nb.style.display=nu?'':'none';
 const chips=[['all','全部'],['unread','未读'+(u?' '+u:'')],['role','好友'],['group','群聊'],...S.wx.sg.map(g=>[g.id,g.name])];
 $('[data-chips]',T).innerHTML=chips.map(c=>`<span class="chip ${wF===c[0]?'on':''}" data-f="${c[0]}">${esc(c[1])}</span>`).join('')+`<span class="chip w-chip-add" data-sg>${I('plus','width:12px;height:12px;vertical-align:-2px')} 分组</span>`;
 $$('[data-f]',T).forEach(c=>c.onclick=()=>{wF=c.dataset.f;wxHome(T)});on(T,'[data-sg]',openSessGroups);
 let list=sessions();if(wF==='unread')list=list.filter(c=>S.unread[c.id]);else if(wF==='role')list=list.filter(c=>c.kind==='role'||c.kind==='help');else if(wF==='group')list=list.filter(isGroup);else if(wF!=='all'){const g=S.wx.sg.find(x=>x.id===wF);if(g)list=list.filter(c=>g.cids.includes(c.id));else wF='all'}
 sortSess(list);const L=$('[data-list]',T);const sel=wSel;
 const sb=$('[data-selbar]',T);sb.innerHTML=sel?`<span>已选 ${sel.size}</span><span data-sa>全选</span><span data-sd class="${sel.size?'':'g'}">删除</span><span data-sr class="${sel.size?'':'g'}">标为已读</span><span data-sx>完成</span>`:'';sb.classList.toggle('on',!!sel);
 if(sel){on(T,'[data-sa]',()=>{list.forEach(c=>sel.add(c.id));wxHome(T)});on(T,'[data-sx]',()=>{wSel=null;wxHome(T)});on(T,'[data-sr]',()=>{sel.forEach(id=>delete S.unread[id]);save();wSel=null;refreshAll()});
  on(T,'[data-sd]',()=>{if(!sel.size)return;confirmSheet('batch delete','删除 '+sel.size+' 个聊天？','聊天记录会被清空，联系人和群会保留。','删除',()=>{sel.forEach(id=>clearChat(id,true));wSel=null;save();refreshAll();toast('已删除')})})}
 L.innerHTML=list.length?list.map(c=>{const m=lastMsg(c.id);const n=S.unread[c.id]||0;return `<div class="w-sw" data-sw="${c.id}"><div class="w-swa"><span data-a="read">${n?'标为已读':'标为未读'}</span><span data-a="pin">${c.pinned?'取消置顶':'置顶'}</span><span data-a="del" class="d">删除</span></div>
 <div class="row ${c.pinned?'pin':''}" data-c="${c.id}">${sel?`<span class="w-ck ${sel.has(c.id)?'on':''}">${I('check','stroke:#fff;width:12px;height:12px')}</span>`:''}<div class="w-avw">${wav(c,'av')}${n&&c.muted?'<i class="w-mdot"></i>':''}</div><div class="m"><div class="n"><b>${esc(dn(c))}${isGroup(c)?`<span class="g" style="font-weight:400"> (${gMembers(c).length+1})</span>`:''}${c.care?' '+I('star','width:11px;height:11px;vertical-align:0'):''}</b><span>${m?fmtTime(m.ts):''}</span></div><div class="p"><span>${sessPrev(c)}</span><span class="ico">${c.muted?I('mute'):''}${n&&!c.muted?`<span class="badge">${n>99?'99+':n}</span>`:''}</span></div></div></div></div>`}).join(''):(`<div class="empty"><div class="cap">${wF==='all'?'messages':'empty'}</div><div class="ns">${wF==='all'?'还没有聊天。':'这里还没有聊天。'}</div></div>`);
 if(wF==='all'&&!friends().length)L.insertAdjacentHTML('beforeend',`<div class="first"><div class="cap">your first character</div><div class="ns">从这里，创建第一个属于你的人。</div><div class="btn d s" style="display:inline-flex" data-new>新建角色</div></div>`);
 on(L,'[data-new]',()=>contactForm());
 $$('.w-sw',L).forEach(w=>{const id=w.dataset.sw;const r=$('.row',w);swipeRow(w,r);
  r.onclick=()=>{if(w.classList.contains('open')){w.classList.remove('open');r.style.transform='';return}if(wSel){wSel.has(id)?wSel.delete(id):wSel.add(id);wxHome(T);return}openChat(id)};
  longPress(r,()=>{if(!wSel)rowMenu(id)});
  $$('[data-a]',w).forEach(b=>b.onclick=e=>{e.stopPropagation();const c=C(id);const a=b.dataset.a;if(a==='read'){if(S.unread[id])delete S.unread[id];else S.unread[id]=1}else if(a==='pin')c.pinned=!c.pinned;else{confirmSheet('delete','删除和 '+dn(c)+' 的聊天？','聊天记录会被清空，联系人会保留。','删除',()=>clearChat(id));return}save();refreshAll()})})}
function swipeRow(w,r){let x0=null,y0=0,dx=0,dragging=false;r.style.touchAction='pan-y';
 r.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY;dx=0;dragging=false;r.style.transition='none'});
 r.addEventListener('pointermove',e=>{if(x0==null)return;const mx=e.clientX-x0,my=e.clientY-y0;if(!dragging&&Math.abs(mx)>12&&Math.abs(mx)>Math.abs(my)*1.3)dragging=true;if(!dragging)return;const base=w.classList.contains('open')?-216:0;dx=Math.max(-240,Math.min(0,base+mx));r.style.transform=`translateX(${dx}px)`});
 const end=()=>{if(x0==null)return;x0=null;r.style.transition='';if(!dragging)return;if(dx<-80){w.classList.add('open');r.style.transform='translateX(-216px)';$$('.w-sw.open').forEach(o=>{if(o!==w){o.classList.remove('open');$('.row',o).style.transform=''}})}else{w.classList.remove('open');r.style.transform=''}
  const stop=ev=>{ev.stopPropagation();ev.preventDefault();r.removeEventListener('click',stop,true)};r.addEventListener('click',stop,true);setTimeout(()=>r.removeEventListener('click',stop,true),50)};
 r.addEventListener('pointerup',end);r.addEventListener('pointercancel',end)}
function rowMenu(id){const c=C(id);const n=S.unread[id]||0;
 actions([{t:c.pinned?'取消置顶':'置顶聊天',ic:'pin',fn:()=>{c.pinned=!c.pinned;save();refreshAll()}},{t:c.muted?'取消免打扰':'消息免打扰',ic:'mute',fn:()=>{c.muted=!c.muted;save();refreshAll()}},
  {t:n?'标为已读':'标为未读',ic:'chat',fn:()=>{if(n)delete S.unread[id];else S.unread[id]=1;save();refreshAll()}},
  {t:'隐藏该聊天',ic:'eyeoff',fn:()=>{if(!S.wx.hidden.includes(id))S.wx.hidden.push(id);save();refreshAll();toast('已隐藏，可在 + → 隐藏的聊天 找回',2200)}},
  {t:'移入分组',ic:'fold',fn:()=>pickSessGroup(id)},{t:'多选',ic:'sel',fn:()=>{wSel=new Set([id]);renderTab()}},
  {t:'删除聊天',ic:'trash',dz:true,fn:()=>confirmSheet('delete','删除和 '+dn(c)+' 的聊天？','聊天记录会被清空，联系人会保留。','删除',()=>clearChat(id))}],dn(c))}
function clearChat(id,quiet){(S.chats[id]||[]).forEach(m=>m.img&&delImg(m.img));S.chats[id]=[];delete S.unread[id];S.notifs=S.notifs.filter(n=>n.cid!==id);for(const k in S.wx.rep)if(S.wx.rep[k].cid===id)delete S.wx.rep[k];delete S.wx.pinMsg[id];if(!quiet){save();refreshAll();refreshChat()}}
function plusMenu(){actions([{t:'发起群聊',ic:'grp',fn:()=>newGroup()},{t:'添加朋友 / 新建角色',ic:'uadd',fn:addFriendMenu},{t:'扫一扫',ic:'scan',fn:openScan},{t:'收付款',ic:'qr',fn:openPayCode},{t:'隐藏的聊天',ic:'eyeoff',fn:openHiddenChats},{t:'多选聊天',ic:'sel',fn:()=>{tabIdx=0;wSel=new Set();renderTab()}}],'微信')}
function openHiddenChats(){wxPage('hidden','隐藏的聊天',()=>{const hs=S.contacts.filter(c=>!c.deleted&&(c.hidden||S.wx.hidden.includes(c.id)));return hs.length?`<div class="lst">${hs.map(c=>`<div class="li" data-c="${c.id}">${wav(c)}<div class="tx"><b>${esc(dn(c))}</b><span>${esc(preview(lastMsg(c.id))||'')}</span></div><span class="btn o s" data-un="${c.id}">取消隐藏</span></div>`).join('')}</div>`:'<div class="empty"><div class="ns">没有隐藏的聊天。</div></div>'},E=>{
 $$('[data-un]',E).forEach(b=>b.onclick=ev=>{ev.stopPropagation();const c=C(b.dataset.un);c.hidden=false;S.wx.hidden=S.wx.hidden.filter(x=>x!==c.id);save();refreshAll();refreshLife();toast('已恢复')});$$('.li[data-c]',E).forEach(r=>r.onclick=()=>openChat(r.dataset.c))})}
function openSessGroups(){wxPage('session groups','聊天分组',()=>`<div class="g" style="font-size:12.5px;line-height:1.7;margin-bottom:10px">把聊天分进不同的组，在微信首页用标签切换。</div>${S.wx.sg.map(g=>`<div class="kv" data-g="${g.id}"><span style="color:#111">${esc(g.name)}</span><span>${g.cids.length} 个聊天 ›</span></div>`).join('')||'<div class="empty"><div class="ns">还没有分组。</div></div>'}<div class="btn d" style="margin-top:20px" data-n>新建分组</div>`,E=>{
 on(E,'[data-n]',()=>form({cap:'new group',title:'新建聊天分组',fields:[{k:'n',label:'分组名',ph:'比如：重要的人'}],onok:v=>{if(!v.n){toast('写一个名字');return false}S.wx.sg.push({id:'sg'+uid(),name:str(v.n,8),cids:[]});save();refreshLife();renderTab()}}));
 $$('[data-g]',E).forEach(r=>r.onclick=()=>{const g=S.wx.sg.find(x=>x.id===r.dataset.g);actions([{t:'选择聊天',ic:'sel',fn:()=>pickMany('选择聊天',sortSess(S.contacts.filter(c=>!c.deleted&&(S.chats[c.id]||[]).length||isGroup(c)&&!c.deleted)),g.cids,ids=>{g.cids=ids;save();refreshLife();renderTab()})},{t:'重命名',ic:'edit',fn:()=>form({cap:'rename',title:'重命名',fields:[{k:'n',label:'分组名',val:g.name}],onok:v=>{if(!v.n)return false;g.name=str(v.n,8);save();refreshLife();renderTab()}})},{t:'删除分组',ic:'trash',dz:true,fn:()=>{S.wx.sg=S.wx.sg.filter(x=>x!==g);if(wF===g.id)wF='all';save();refreshLife();renderTab()}}],g.name)})})}
function pickSessGroup(id){if(!S.wx.sg.length){toast('先新建一个分组');openSessGroups();return}actions(S.wx.sg.map(g=>({t:(g.cids.includes(id)?'✓ ':'')+g.name,ic:'fold',fn:()=>{if(g.cids.includes(id))g.cids=g.cids.filter(x=>x!==id);else g.cids.push(id);save();renderTab();toast(g.cids.includes(id)?'已移入 '+g.name:'已移出 '+g.name)}})),'移入分组')}
function pickMany(title,list,cur,fn,opt={}){const sel=new Set(cur||[]);const s=openSheet(`<div class="sh"><div class="cap">select</div><div class="ns">${esc(title)}</div></div><div class="search" style="margin:4px 24px 6px">${I('search')}<input placeholder="搜索" data-q></div><div class="sc pad24" data-l></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>${esc(opt.okT||'完成')}</div></div>`);
 const paint=q=>{$('[data-l]',s).innerHTML=list.filter(c=>!q||(dn(c)+c.name).toLowerCase().includes(q)).map(c=>`<div class="zs-urow" data-c="${c.id}">${wav(c,'av')}<div class="mt"><b>${esc(dn(c))}</b><span>${esc(opt.sub?opt.sub(c):(c.line||''))}</span></div><span class="zs-ck ${sel.has(c.id)?'on':''}">${I('check','stroke:#fff;width:13px;height:13px')}</span></div>`).join('')||'<div class="empty"><div class="ns">没有可选的。</div></div>';
  $$('[data-c]',s).forEach(r=>r.onclick=()=>{const id=r.dataset.c;if(opt.single){sel.clear();sel.add(id)}else sel.has(id)?sel.delete(id):sel.add(id);paint($('[data-q]',s).value.trim().toLowerCase())})};paint('');
 $('[data-q]',s).oninput=e=>paint(e.target.value.trim().toLowerCase());$('[data-x]',s).onclick=closeSheet;$('[data-ok]',s).onclick=()=>{if(opt.min&&sel.size<opt.min){toast('至少选 '+opt.min+' 个');return}closeSheet();fn([...sel])}}
/* ---- generic page ---- */
function wxPage(cap,title,body,bind,right){return lifePush((E,p)=>{E.innerHTML=subHead(cap,right?right():'')+`<div class="scroll lsc" data-sc><div class="pad24"><div class="ns w-pt">${esc(typeof title==='function'?title():title)}</div>${body(p)}</div><div style="height:60px"></div></div>`;bindHead(E);bind&&bind(E,p)})}
/* ---- chat page ---- */
function openChat(cid,jump){const c=C(cid);if(!c||c.deleted){toast('聊天不存在');return}
 if(!$('#win').classList.contains('on')){tabIdx=0;stack.splice(0).forEach(p=>p.el.remove());renderWin();$('#win').classList.add('on')}
 closeAllSheets();const ex=stack.findIndex(p=>p.chat===cid);if(ex>=0){while(stack.length>ex+1)pop();const p=stack[ex];if(jump)setTimeout(()=>p.jump&&p.jump(jump),360);return}
 curChat=cid;delete S.unread[cid];c.atMe=null;S.notifs=S.notifs.filter(n=>n.cid!==cid);S.wx.notes.forEach(n=>{if(n.cid===cid&&['chat','group','at','quote'].includes(n.cat))n.read=true});save();renderTab();
 const W=$('#win');const E=el('<div class="push ch w-ch"></div>');W.appendChild(E);const st={q:'',quote:null,sel:null,panel:null,seen:new Set((S.chats[cid]||[]).map(m=>m.id)),n:0};
 const p={el:E,chat:cid,onpop:()=>{saveDraft();curChat=null;const t=stack[stack.length-1];if(t&&t.chat)curChat=t.chat}};stack.push(p);
 function saveDraft(){const ta=$('[data-ta]',E);if(!ta)return;const v=ta.value.trim();if(v)S.wx.drafts[cid]=v;else delete S.wx.drafts[cid];save()}
 buildChat(E,cid,st,p);p.paint=()=>paintChat(E,cid,st,p,false);p.lr=p.paint;p.jump=mid=>jumpTo(E,mid);bringHiTop();
 requestAnimationFrame(()=>requestAnimationFrame(()=>E.classList.add('on')));if(jump)setTimeout(()=>jumpTo(E,jump),380);return p}
function jumpTo(E,mid){const n=$(`[data-m="${mid}"]`,E);if(!n){toast('原消息已不存在');return}n.scrollIntoView({block:'center'});n.classList.remove('w-flash');void n.offsetWidth;n.classList.add('w-flash')}
function chatTitle(c){return dn(c)+(isGroup(c)?` (${gMembers(c).length+1})`:'')}
function buildChat(E,cid,st,p){const c=C(cid);
 E.innerHTML=`${SB()}<div class="top"><div class="ib w-rel" data-back>${I('back')}<span class="w-bk" data-bk></span></div><div class="who" data-who><b data-tt></b><span data-st></span></div><div class="ib" data-cs>${I('search')}</div><div class="ib" data-more>${I('more')}</div></div>
 <div class="w-pinbar" data-pin></div><div class="w-selhd" data-selhd></div>
 <div class="msgs scroll w-msgs" data-box></div>
 <div class="w-rbar" data-rbar></div>
 <div class="quotebar" data-qb><span></span><div class="ib" style="width:24px;height:24px" data-qx>${I('x','width:14px;height:14px;stroke:#999')}</div></div>
 <div class="w-mbar" data-mbar><div data-mf>${I('fwd2')}<span>转发</span></div><div data-mfv>${I('star')}<span>收藏</span></div><div data-md>${I('trash')}<span>删除</span></div><div data-mx>${I('x')}<span>取消</span></div></div>
 <div class="inp w-inp"><div class="c" data-vm>${I('mic')}</div><div class="f"><textarea rows="1" placeholder="${c.kind==='file'?'发给文件传输助手':'发消息…'}" data-ta></textarea><div class="w-hold" data-hold>点击 录入语音（模拟）</div></div><div class="c" data-emo>${I('emo')}</div><div class="c" data-att>${I('plus')}</div><div class="c s" data-send>${I('send','stroke:#fff;width:18px;height:18px')}</div></div>
 <div class="w-panel" data-panel></div>`;
 const ta=$('[data-ta]',E);ta.value=S.wx.drafts[cid]||'';
 const fit=()=>{ta.style.height='40px';ta.style.height=Math.min(110,ta.scrollHeight)+'px';E.classList.toggle('typed',!!ta.value.trim())};fit();
 let dT;ta.oninput=ev=>{fit();clearTimeout(dT);dT=setTimeout(()=>{const v=ta.value.trim();if(v)S.wx.drafts[cid]=v;else delete S.wx.drafts[cid];save()},400);
  if(isGroup(C(cid))&&ev.data==='@')atPicker(cid,name=>{const pos=ta.selectionStart;ta.value=ta.value.slice(0,pos)+name+' '+ta.value.slice(pos);fit();ta.focus()})};
 ta.onfocus=()=>{if(st.panel){st.panel=null;panel()}setTimeout(()=>{const b=$('[data-box]',E);b.scrollTop=b.scrollHeight},250)};
 ta.onkeydown=ev=>{if(ev.key==='Enter'&&!ev.shiftKey&&!ev.isComposing&&(!isMobile||WXS().enterSend)){ev.preventDefault();send()}};
 function send(){const t=ta.value.replace(/\s+$/,'');if(!t.trim()){toast('写点什么吧',1200);return}
  const g=C(cid);const at=[];if(isGroup(g)){if(t.includes('@所有人'))at.push('all');gMembers(g).forEach(m=>{if(t.includes('@'+dn(m.c))||m.gnick&&t.includes('@'+m.gnick))at.push(m.id)})}
  const r=wxSend(cid,{type:'text',text:t,quote:st.quote,at});if(!r)return;ta.value='';fit();st.quote=null;qb();delete S.wx.drafts[cid];save()}
 st.send=send;function qb(){const b=$('[data-qb]',E);b.classList.toggle('on',!!st.quote);$('span',b).textContent=st.quote?'引用 '+st.quote.t:''}st.qb=qb;
 $('[data-send]',E).onclick=send;$('[data-qx]',E).onclick=()=>{st.quote=null;qb()};
 $('[data-back]',E).onclick=pop;$('[data-who]',E).onclick=()=>isGroup(C(cid))?openGroupInfo(cid):(C(cid).kind==='file'?openChatInfo(cid):openContact(cid));
 $('[data-more]',E).onclick=()=>isGroup(C(cid))?openGroupInfo(cid):openChatInfo(cid);$('[data-cs]',E).onclick=()=>chatSearch(cid);
 $('[data-vm]',E).onclick=()=>voiceSheet(cid,st);$('[data-hold]',E).onclick=()=>voiceSheet(cid,st);
 const panel=()=>{const P_=$('[data-panel]',E);E.classList.toggle('pan',!!st.panel);if(!st.panel){P_.innerHTML='';return}if(st.panel==='emo')emoPanel(P_,cid,ta,fit,st);else plusPanel(P_,cid,st);const b=$('[data-box]',E);setTimeout(()=>b.scrollTop=b.scrollHeight,60)};st.panelR=panel;
 $('[data-emo]',E).onclick=()=>{st.panel=st.panel==='emo'?null:'emo';ta.blur();panel()};$('[data-att]',E).onclick=()=>{st.panel=st.panel==='plus'?null:'plus';ta.blur();panel()};
 $('[data-box]',E).addEventListener('click',e=>{if(st.panel&&!e.target.closest('[data-m],.w-rb')){st.panel=null;panel()}});
 // multi-select bar
 $('[data-mx]',E).onclick=()=>{st.sel=null;paintChat(E,cid,st,p,false)};
 $('[data-md]',E).onclick=()=>{if(!st.sel||!st.sel.size)return;confirmSheet('delete','删除 '+st.sel.size+' 条消息？','只从这台手机上删除。','删除',()=>{delMsgs(cid,[...st.sel]);st.sel=null;paintChat(E,cid,st,p,false)})};
 $('[data-mfv]',E).onclick=()=>{if(!st.sel||!st.sel.size)return;(S.chats[cid]||[]).filter(m=>st.sel.has(m.id)).forEach(m=>favMsg(cid,m,true));toast('已收藏 '+st.sel.size+' 条');st.sel=null;paintChat(E,cid,st,p,false)};
 $('[data-mf]',E).onclick=()=>{if(!st.sel||!st.sel.size)return;const ms=(S.chats[cid]||[]).filter(m=>st.sel.has(m.id)&&!m.recalled&&m.from!=='sys');actions([{t:'逐条转发',ic:'fwd2',fn:()=>forwardMsgs(cid,ms,false,()=>{st.sel=null;paintChat(E,cid,st,p,false)})},{t:'合并转发',ic:'layers',fn:()=>forwardMsgs(cid,ms,true,()=>{st.sel=null;paintChat(E,cid,st,p,false)})}],'转发 '+ms.length+' 条')};
 paintChat(E,cid,st,p,true)}
function delMsgs(cid,ids){const set=new Set(ids);(S.chats[cid]||[]).forEach(m=>{if(set.has(m.id)){if(m.img)delImg(m.img);if(m.rid&&S.wx.rep[m.rid]){const R=S.wx.rep[m.rid];const v=R.vers[R.cur];if(v)v.msgs.splice(m.ri,1,null)}}});
 for(const k in S.wx.rep){const R=S.wx.rep[k];if(R.cid!==cid)continue;R.vers.forEach(v=>v.msgs=v.msgs.filter(Boolean));R.vers=R.vers.filter(v=>v.msgs.length);if(!R.vers.length)delete S.wx.rep[k];else R.cur=Math.min(R.cur,R.vers.length-1)}
 S.chats[cid]=(S.chats[cid]||[]).filter(m=>!set.has(m.id));if(set.has(S.wx.pinMsg[cid]))delete S.wx.pinMsg[cid];
 for(const k in S.wx.rep){if(S.wx.rep[k].cid===cid){const ms=S.chats[cid].filter(m=>m.rid===k);ms.forEach((m,i)=>m.ri=i)}}save();refreshAll()}
function dayLabel(ts){const d=new Date(ts),n=new Date();if(d.toDateString()===n.toDateString())return '今天';const y=new Date(n);y.setDate(n.getDate()-1);if(d.toDateString()===y.toDateString())return '昨天';return `${d.getFullYear()!==n.getFullYear()?d.getFullYear()+'年':''}${d.getMonth()+1}月${d.getDate()}日 星期${WK[d.getDay()]}`}
function bubbleCls(){return 'w-bs-'+(WXS().bubble||'round')}
function chatBg(c){const b=c.bg||WXS().defaultBg;if(!b)return '';if(b==='cream')return 'background:#fbfaf7';if(b==='gray')return 'background:#f7f7f7';if(b==='grid')return 'background-color:#fff;background-image:linear-gradient(#f1f1f1 1px,transparent 1px),linear-gradient(90deg,#f1f1f1 1px,transparent 1px);background-size:22px 22px';if(b==='dots')return 'background-color:#fff;background-image:radial-gradient(#e6e6e6 1px,transparent 1px);background-size:16px 16px';return `background-image:linear-gradient(rgba(255,255,255,.82),rgba(255,255,255,.82)),url('${pic(b)}');background-size:cover;background-position:center`}
function msgBody(m,c,side){const q=m.quote&&m.quote.t?`<div class="w-qt" data-qj="${esc(m.quote.id||'')}">${esc(m.quote.t)}</div>`:'';
 switch(m.type){
 case 'img':return m.img?`<div class="pm ${side}"><img src="${pic(m.img)}" alt="" data-im></div>`:`<div class="w-simimg ${side}" data-im>${I('img')}<div>${esc(m.desc||'图片')}</div><span class="cap">模拟图片 · 文字描述</span></div>`;
 case 'sticker':return stkHTML(m.stk,m.cap);
 case 'voice':return `<div class="w-vo ${side}" data-vo style="width:${Math.min(220,88+m.dur*3)}px"><span class="w-vw">${I('wave')}</span><b>${m.dur}″</b></div>${S.wx.vtHide&&S.wx.vtHide[m.id]?'':`<div class="w-vt ${side}">${esc(m.text||'')}<span class="cap">模拟语音</span></div>`}`;
 case 'loc':return `<div class="card ${side}" data-lo><div class="ci">${I('map')}</div><div><b>${esc(m.text)}</b><span>位置</span></div></div>`;
 case 'file':{const f=m.fid?S.wx.files.find(x=>x.id===m.fid):null;const exp=f&&f.exp&&Date.now()>f.exp&&!f.saved;const prog=m.prog!=null&&m.prog<100;return `<div class="card ${side} w-fc" data-fi><div class="ci">${I('fileh')}</div><div><b>${esc(m.name)}</b><span>${esc(m.size||'')}${m.sim?' · 模拟文件':''}${exp?' · 已过期':(f&&f.exp&&!f.saved?' · '+Math.max(1,Math.ceil((f.exp-Date.now())/864e5))+' 天后过期':'')}</span>${prog?`<i class="w-prog"><i style="width:${m.prog}%"></i></i>`:''}</div></div>`}
 case 'tf':{const s={wait:m.from==='me'?'待对方收款':'待你收款',got:'已收款',back:'已退还'}[m.tfs]||'';return `<div class="w-tf ${side} ${m.tfs!=='wait'?'done':''}" data-tf><div class="w-tfa">${I('wallet')}<div><b>¥${money(m.amt)}</b><span>${esc(m.note||'转账')}</span></div></div><div class="w-tfs">模拟钱包 · ${s}</div></div>`}
 case 'rq':{const s={wait:'等待对方处理',paid:'已支付 ¥'+money(m.paid||m.amt),no:'已拒绝'}[m.rqs]||'';return `<div class="w-tf ${side} ${m.rqs!=='wait'?'done':''}" data-rq><div class="w-tfa">${I('qr')}<div><b>${m.amt?'¥'+money(m.amt):'收款'}</b><span>${esc(m.note||'向对方发起收款')}</span></div></div><div class="w-tfs">模拟钱包 · ${s}</div></div>`}
 case 'mini':return `<div class="w-mini ${side}" data-mn><div class="cap">小程序</div><b>${esc(m.title)}</b><div class="w-mini-ic">${I(m.ic||'mini')}</div></div>`;
 case 'moment':return `<div class="card ${side}" data-mo><div class="ci">${I('moments')}</div><div><b>${esc((m.text||'').slice(0,30)||'朋友圈')}</b><span>朋友圈 · ${esc(m.author||'')}</span></div></div>`;
 case 'pcard':return `<div class="card ${side}" data-pc>${mono(C(m.ref)||{name:m.title},'',"width:38px;height:38px;font-size:15px")}<div><b>${esc(m.title)}</b><span>个人名片</span></div></div>`;
 case 'fwd':return `<div class="w-fwd ${side}" data-fw><b>${esc(m.title)}</b>${(m.items||[]).slice(0,3).map(x=>`<div>${esc(x)}</div>`).join('')}<span class="cap">聊天记录 · ${(m.items||[]).length} 条</span></div>`;
 case 'card':return `<div class="card ${side}"><div class="ci">${I(m.ic||'clip')}</div><div><b>${esc(m.title)}</b><span>${esc(m.tag||'')}${m.sub?' · '+esc(m.sub):''}</span></div></div>`;
 default:return `<div class="b ${side} ${bubbleCls()}">${q}${linkAt(esc(m.text))}${m.edited?'<span class="w-ed">已编辑</span>':''}</div>`}}
function linkAt(h){return h.replace(/@([^\s@]{1,16})/g,'<u class="w-at">@$1</u>')}
function paintChat(E,cid,st,p,first){const c=C(cid);if(!c||c.deleted){return}const box=$('[data-box]',E);const arr=S.chats[cid]||[];const ws=WXS();
 E.style.setProperty('--fs',{s:'14px',m:'15px',l:'17px'}[S.set.size]||'15px');
 $('[data-tt]',E).textContent=chatTitle(c);const busyNames=Object.keys(WP).filter(k=>k.startsWith(cid+':')).map(k=>k.split(':')[1]).filter(x=>!x.startsWith('rr'));
 $('[data-st]',E).textContent=c.blocked?'已拉黑':busyNames.length?(isGroup(c)?busyNames.map(x=>dn(C(x))).join('、')+' 正在输入…':'对方正在输入…'):(c.id==='zo'?'使用帮助 · '+(apiReady()?'在线':'未连接'):c.kind==='file'?'仅自己可见':isGroup(c)?(c.dissolved?'群已解散':c.left?'已退出':(c.notice?'公告：'+c.notice:'群聊')):(ws.online?(c.line||'在线'):(c.line||'')));
 const ub=totalUnread()-(S.unread[cid]||0);$('[data-bk]',E).textContent=ub>0?(ub>99?'99+':ub):'';
 const box_=box;box_.setAttribute('style',chatBg(c));
 const near=box.scrollHeight-box.scrollTop-box.clientHeight<120;const prevTop=box.scrollTop;
 const pm=S.wx.pinMsg[cid]&&arr.find(m=>m.id===S.wx.pinMsg[cid]);const pb=$('[data-pin]',E);pb.innerHTML=pm?`${I('pin','width:14px;height:14px')}<span>${esc(quoteSum(pm))}</span><i data-unpin>${I('x','width:13px;height:13px;stroke:#aaa')}</i>`:'';pb.classList.toggle('on',!!pm);
 if(pm){pb.onclick=e=>{if(e.target.closest('[data-unpin]')){delete S.wx.pinMsg[cid];save();p.paint();return}jumpTo(E,pm.id)}}
 E.classList.toggle('selm',!!st.sel);$('[data-selhd]',E).innerHTML=st.sel?`已选 ${st.sel.size} 条`:'';
 if(!arr.length){box.innerHTML=`<div class="empty" style="margin:auto"><div class="cap">a new conversation</div><div class="ns">${c.kind==='file'?'在这里存文字、图片和文件。':'和 '+esc(dn(c))+' 说第一句话吧。'}</div><div class="g" style="font-size:12px;margin-top:12px;line-height:1.7">${c.kind==='file'?'':'发送后，点下方「让 '+esc(isGroup(c)?'成员':dn(c))+' 回复」<br>TA 才会回复你。'}</div></div>`}
 else{let h='',lt=0,ld='',prev=null;const meM=meMono();const lastMine=[...arr].reverse().find(m=>m.from==='me'&&!m.recalled);const replied=lastMine&&arr.indexOf(lastMine)<arr.length-1&&arr.slice(arr.indexOf(lastMine)).some(m=>m.from==='them');
  arr.forEach((m,i)=>{const d=new Date(m.ts).toDateString();if(d!==ld){h+=`<div class="w-day">${dayLabel(m.ts)}</div>`;ld=d;lt=m.ts;prev=null}
   else if(ws.timeMode==='5m'&&m.ts-lt>5*60e3){h+=`<div class="ts">${hm(m.ts)}</div>`;lt=m.ts;prev=null}else if(ws.timeMode!=='5m')lt=m.ts;
   const nw=st.seen.has(m.id)?'':'new';st.seen.add(m.id);
   if(m.from==='sys'){h+=`<div class="sys" data-m="${m.id}">${esc(m.text)}</div>`;prev=null;return}
   if(m.recalled){h+=`<div class="sys" data-m="${m.id}">${m.from==='me'?'你':esc(isGroup(c)?dn(C(m.who)):dn(c))}撤回了一条消息${m.from==='me'&&m.type==='text'&&m.text?` <u data-reedit="${m.id}">重新编辑</u>`:''}</div>`;prev=null;return}
   const side=m.from==='me'?'r':'l';const sp=m.from==='me'?'me':(m.who||cid);const run=prev&&prev.sp===sp&&m.ts-prev.ts<3*60e3&&!(m.rid&&prev.rid!==m.rid&&false);
   const who=m.from==='me'?meM:(isGroup(c)?(C(m.who)||{name:'?'}):c);const mm=isGroup(c)&&m.from==='them'?(c.members||[]).find(x=>x.id===m.who):null;
   const sel=st.sel?`<span class="w-ck ${st.sel.has(m.id)?'on':''}">${I('check','stroke:#fff;width:12px;height:12px')}</span>`:'';
   const stt=m.from==='me'?(m.st==='sending'?'<span class="w-sending"></span>':m.st==='fail'?`<span class="w-fail" data-retry="${m.id}" title="重发">${I('alert')}</span>`:''):'';
   h+=`<div class="w-row ${side} ${run?'run':''} ${nw} ${ws.timeMode==='each'?'tm':''}" data-m="${m.id}">${sel}<div class="w-av" data-av="${m.from==='me'?'me':who.id||''}">${run?'':mono(who,'')}</div><div class="w-mc">${isGroup(c)&&m.from==='them'&&!run?`<div class="w-nick">${esc(mm&&mm.gnick||dn(who))}${mm&&mm.role!=='member'?` <i>${mm.role==='owner'?'群主':'管理员'}</i>`:''}</div>`:''}<div class="w-bw">${side==='r'?stt:''}${msgBody(m,c,side)}</div>${ws.timeMode==='each'?`<div class="w-tm">${hm(m.ts)}</div>`:''}${m.quote&&m.quote.t&&m.type!=='text'?`<div class="w-qt2" data-qj="${esc(m.quote.id||'')}">${esc(m.quote.t)}</div>`:''}</div></div>`;
   if(m.rid&&(!arr[i+1]||arr[i+1].rid!==m.rid)){const R=S.wx.rep[m.rid];if(R){const busy=WP['rr'+m.rid];h+=`<div class="w-rb" data-rid="${m.rid}"><span data-v="-1" class="${R.cur>0?'':'off'}">‹</span><b>${R.cur+1}/${R.vers.length}</b><span data-v="1" class="${R.cur<R.vers.length-1?'':'off'}">›</span><em data-rr>${busy?'重 Roll 中…':'重 Roll'}</em><em data-re>编辑</em><em data-rd>删除</em></div>`}}
   if(m===lastMine&&m.st==='sent'&&c.kind!=='file'&&!isGroup(c)&&ws.readRcpt)h+=`<div class="w-read">${replied?'已读':'已送达'}</div>`;
   prev={sp,ts:m.ts,rid:m.rid}});
  if(busyNames.length)h+=`<div class="w-row l new"><div class="w-av">${mono(isGroup(c)?C(busyNames[0]):c,'')}</div><div class="w-mc"><div class="typing"><i></i><i></i><i></i></div></div></div>`;
  box.innerHTML=h;
  $$('[data-m]',box).forEach(b=>{const mid=b.dataset.m;longPress(b,()=>{if(!st.sel)msgMenu(cid,mid,st,p)});b.addEventListener('click',e=>{if(st.sel){const m=arr.find(x=>x.id===mid);if(!m||m.from==='sys')return;st.sel.has(mid)?st.sel.delete(mid):st.sel.add(mid);p.paint();e.stopPropagation()}},true)});
  $$('[data-qj]',box).forEach(q=>q.onclick=e=>{e.stopPropagation();if(q.dataset.qj)jumpTo(E,q.dataset.qj)});
  $$('[data-retry]',box).forEach(b=>b.onclick=e=>{e.stopPropagation();actions([{t:'重新发送',ic:'redo',fn:()=>wxRetry(cid,b.dataset.retry)},{t:'删除',ic:'trash',dz:true,fn:()=>delMsgs(cid,[b.dataset.retry])}],'发送失败')});
  $$('[data-reedit]',box).forEach(b=>b.onclick=()=>{const m=arr.find(x=>x.id===b.dataset.reedit);const ta=$('[data-ta]',E);ta.value=m.text;ta.oninput({});ta.focus()});
  $$('[data-av]',box).forEach(a=>a.onclick=()=>{const id=a.dataset.av;if(!id)return;if(id==='me')openMyCard();else if(C(id))openContact(id)});
  $$('[data-rid]',box).forEach(r=>{const rid=r.dataset.rid;$$('[data-v]',r).forEach(v=>v.onclick=()=>wxVer(rid,+v.dataset.v));on(r,'[data-rr]',()=>wxReroll(rid));on(r,'[data-re]',()=>wxVerEdit(rid));on(r,'[data-rd]',()=>actions([{t:'删除这一版',ic:'trash',dz:true,fn:()=>wxVerDel(rid)},{t:'删除全部版本',ic:'trash',dz:true,fn:()=>{const R=S.wx.rep[rid];R.vers=[R.vers[R.cur]];R.cur=0;wxVerDel(rid)}}],'删除回复'))});
  $$('[data-m]',box).forEach(b=>{const m=arr.find(x=>x.id===b.dataset.m);if(!m)return;
   on(b,'[data-im]',()=>{if(st.sel)return;m.img?viewImg(pic(m.img)):toast('模拟图片：'+(m.desc||''),2200)});
   on(b,'[data-vo]',e=>{if(st.sel)return;const v=e.currentTarget;v.classList.add('play');toast('正在播放（模拟）· '+m.dur+'″',1200);setTimeout(()=>v.classList.remove('play'),Math.min(m.dur,8)*1000)});
   on(b,'[data-fi]',()=>{if(!st.sel)openFile(m.fid,m)});on(b,'[data-tf]',()=>{if(!st.sel)tfSheet(cid,m)});on(b,'[data-rq]',()=>{if(!st.sel)toast(m.rqs==='wait'?'等待对方处理（需你点「让 TA 回复」）':'已处理',1800)});
   on(b,'[data-mn]',()=>{if(!st.sel)openMini(m.mk)});on(b,'[data-mo]',()=>{if(!st.sel)openMomentById(m.ref)});on(b,'[data-pc]',()=>{if(!st.sel&&C(m.ref))openContact(m.ref)});
   on(b,'[data-fw]',()=>{if(st.sel)return;const s=openSheet(`<div class="sh"><div class="cap">chat history</div><div class="ns">${esc(m.title)}</div></div><div class="sc pad24">${(m.items||[]).map(x=>`<div class="kv ro" style="display:block;white-space:pre-wrap;color:#333">${esc(x)}</div>`).join('')}</div><div class="ft"><div class="btn o" data-x>关闭</div></div>`);$('[data-x]',s).onclick=closeSheet});
   on(b,'[data-lo]',()=>{if(!st.sel)toast('位置：'+m.text)})})}
 if(first||near||st.n!==arr.length)box.scrollTop=box.scrollHeight;else box.scrollTop=prevTop;st.n=arr.length;
 // reply bar
 const rb=$('[data-rbar]',E);const why=sendBlockReason(cid);
 if(c.kind==='file'){rb.innerHTML='';rb.classList.remove('on')}
 else if(why){rb.innerHTML=`<div class="w-blk">${I('ban','width:14px;height:14px')} ${esc(why)}${c.blocked?' <u data-unb>解除</u>':''}</div>`;rb.classList.add('on');on(rb,'[data-unb]',()=>{c.blocked=false;save();refreshAll();p.paint();toast('已移出黑名单')})}
 else if(isGroup(c)){const ms=gMembers(c);rb.innerHTML=`<span class="cap">让谁回复</span>${ms.map(m=>`<span class="w-rbtn ${replyBusy(cid,m.id)?'busy':''} ${m.mute?'off':''}" data-rp="${m.id}">${replyBusy(cid,m.id)?'回复中…':esc(m.gnick||dn(m.c))}</span>`).join('')}${ms.length>1?'<span class="w-rbtn o" data-rpm>多选</span>':''}`;rb.classList.add('on');
  $$('[data-rp]',rb).forEach(b=>b.onclick=()=>wxReply(cid,b.dataset.rp));on(rb,'[data-rpm]',()=>pickMany('选择回复的成员（按顺序各自生成）',ms.map(m=>m.c),[],ids=>replyMany(cid,ids),{okT:'让他们回复',min:1}))}
 else{const b=replyBusy(cid,cid);rb.innerHTML=`<span class="w-rbtn main ${b?'busy':''}" data-rp>${I('chat','width:14px;height:14px;vertical-align:-2px')} ${b?'正在回复…':'让 '+esc(dn(c))+' 回复'}</span>`;rb.classList.add('on');on(rb,'[data-rp]',()=>wxReply(cid))}
 const ta=$('[data-ta]',E);E.classList.toggle('vmode',!!st.vmode)}
async function replyMany(cid,ids){for(const id of ids){await wxReply(cid,id)}}
function atPicker(cid,fn){const g=C(cid);const ms=gMembers(g);const L=[];if(g.owner==='me'||(g.admins||[]).includes('me'))L.push({t:'所有人',ic:'grp',fn:()=>fn('所有人')});ms.forEach(m=>L.push({t:m.gnick||dn(m.c),ic:'at',fn:()=>fn(m.gnick||dn(m.c))}));actions(L,'选择提醒的人')}
function msgMenu(cid,mid,st,p){const a=S.chats[cid]||[];const m=a.find(x=>x.id===mid);if(!m||m.from==='sys'||m.recalled)return;const c=C(cid);const txt=m.type==='text'?m.text:(m.type==='voice'?m.text:preview(m));const L=[];
 if(['text','voice'].includes(m.type))L.push({t:m.type==='voice'?'复制语音文字':'复制',ic:'copy',fn:()=>copyText(txt)});
 L.push({t:'引用',ic:'quote',fn:()=>{st.quote={id:m.id,t:quoteSum(m),mine:m.from==='me'};st.qb();$('[data-ta]',p.el).focus()}});
 L.push({t:'转发',ic:'fwd2',fn:()=>forwardMsgs(cid,[m],false)});L.push({t:'收藏',ic:'star',fn:()=>favMsg(cid,m)});
 L.push({t:S.wx.pinMsg[cid]===m.id?'取消置顶':'置顶这条',ic:'pin',fn:()=>{if(S.wx.pinMsg[cid]===m.id)delete S.wx.pinMsg[cid];else S.wx.pinMsg[cid]=m.id;save();p.paint()}});
 if(m.type==='voice')L.push({t:S.wx.vtHide&&S.wx.vtHide[m.id]?'显示文字':'收起文字',ic:'txt',fn:()=>{S.wx.vtHide=S.wx.vtHide||{};S.wx.vtHide[m.id]=!S.wx.vtHide[m.id];save();p.paint()}});
 if(m.from==='me'&&m.type==='text')L.push({t:'编辑',ic:'edit',fn:()=>form({cap:'edit',title:'编辑消息',fields:[{k:'t',label:'内容',type:'area',rows:4,val:m.text}],onok:v=>{if(!v.t)return false;m.text=v.t;m.edited=Date.now();save();p.paint()}})});
 if(m.from==='me')L.push({t:'撤回',ic:'undo',fn:()=>{m.recalled=true;if(S.wx.pinMsg[cid]===m.id)delete S.wx.pinMsg[cid];save();refreshAll();p.paint()}});
 if(m.rid&&S.wx.rep[m.rid]){L.push({t:'重 Roll 这条回复',ic:'refresh',fn:()=>wxReroll(m.rid)});L.push({t:'编辑这条回复',ic:'edit',fn:()=>wxVerEdit(m.rid)})}
 if(m.from==='them'&&c.kind!=='file'&&!isGroup(c)||isGroup(c)&&m.from==='them'&&C(m.who))L.push({t:'存入 '+dn(isGroup(c)?C(m.who):c)+' 的记忆',ic:'brain',fn:()=>{const tc=isGroup(c)?C(m.who):c;addMem(tc,{cat:'重要内容',text:str(txt,200),pri:2,src:'聊天'});toast('已存入记忆',1200)}});
 else if(m.from==='me'&&!isGroup(c)&&c.kind==='role')L.push({t:'存入 '+dn(c)+' 的记忆',ic:'brain',fn:()=>{addMem(c,{cat:'重要内容',text:str(S.me.name+'说：'+txt,200),pri:2,src:'聊天'});toast('已存入记忆',1200)}});
 L.push({t:'多选',ic:'sel',fn:()=>{st.sel=new Set([m.id]);p.paint()}});
 L.push({t:'删除',ic:'trash',dz:true,fn:()=>{delMsgs(cid,[m.id]);p.paint()}});actions(L)}
function favMsg(cid,m,quiet){const c=C(cid);const type={img:'图片',voice:'语音',file:'文件',loc:'位置',card:'链接',mini:'链接',moment:'链接'}[m.type]||'文字';
 S.favs.unshift({id:uid(),cid:m.from==='me'?'me':(m.who||cid),chat:cid,mid:m.id,text:m.type==='text'?m.text:(m.type==='voice'?'[语音 '+m.dur+'″] '+m.text:preview(m)),img:m.img||'',fid:m.fid||'',type,ts:m.ts,saved:Date.now(),note:'',src:dn(c)});save();if(!quiet)toast('已收藏',1200)}
function forwardMsgs(cid,ms,merge,done){const list=sortSess(S.contacts.filter(c=>!c.deleted&&(c.kind!=='help'||c.id==='zo')&&!(isGroup(c)&&(c.dissolved||c.left))));
 pickMany(merge?'合并转发给':'逐条转发给',list,[],ids=>{let n=0;ids.forEach(id=>{if(sendBlockReason(id)){toast(sendBlockReason(id),1800);return}
   if(merge){const c=C(cid);wxSend(id,{type:'fwd',title:(isGroup(c)?dn(c)+' 的':'与 '+dn(c)+' 的')+'聊天记录',items:ms.map(m=>(m.from==='me'?S.me.name:dn(C(m.who||cid)))+'：'+mText(m))});n++}
   else ms.forEach((m,k)=>{const cp=Object.assign({},m);['id','ts','st','rid','ri','who','from','quote','recalled','edited'].forEach(x=>delete cp[x]);cp.fwdFrom=dn(C(cid));setTimeout(()=>wxSend(id,cp),k*30);n++})});
  if(n)toast('已转发',1200);done&&done()},{okT:'发送'})}
function tfSheet(cid,m){const c=C(m.from==='me'?(m.to||cid):(m.who||cid));const W=S.L.wallet;
 if(m.from==='them'&&m.tfs==='wait'){const s=openSheet(`<div class="sh"><div class="cap">模拟钱包 · 转账</div><div class="ns">${esc(dn(c))} 转给你</div></div><div class="pad24"><div class="w-amt">¥${money(m.amt)}</div><div class="g" style="font-size:13px;margin-bottom:14px">${esc(m.note||'转账')} · 1 天内未收款将退还（模拟）</div></div><div class="ft"><div class="btn o" data-back>退还</div><div class="btn d" data-ok>收款</div></div>`);
  $('[data-ok]',s).onclick=()=>{if(sendBlockReason(cid)){toast(sendBlockReason(cid));return}m.tfs='got';m.doneAt=Date.now();W.bal=r2(W.bal+m.amt);walletTx({title:dn(c)+' 转账',sub:'模拟钱包 · '+(m.note||'转账'),amt:m.amt,mono:c.mono||c.name.slice(0,1),cid:c.id,kind:'tf'});addMsg(cid,{from:'sys',text:'你已收款 ¥'+money(m.amt)+'（模拟钱包）'});closeSheet();save();refreshAll()};
  $('[data-back]',s).onclick=()=>{m.tfs='back';m.doneAt=Date.now();addMsg(cid,{from:'sys',text:'你已退还 '+dn(c)+' 的转账'});closeSheet();save();refreshAll()};return}
 const s=openSheet(`<div class="sh"><div class="cap">模拟钱包 · 转账详情</div><div class="ns">${m.from==='me'?'转给 '+esc(dn(c)):esc(dn(c))+' 转给你'}</div></div><div class="pad24"><div class="w-amt">¥${money(m.amt)}</div><div class="kv ro"><span>状态</span><span>${{wait:'待收款',got:'已收款',back:'已退还'}[m.tfs]}</span></div><div class="kv ro"><span>备注</span><span>${esc(m.note||'—')}</span></div><div class="kv ro"><span>转账时间</span><span>${fmtFull(m.ts)}</span></div>${m.doneAt?`<div class="kv ro"><span>处理时间</span><span>${fmtFull(m.doneAt)}</span></div>`:''}</div><div class="ft">${m.from==='me'&&m.tfs==='wait'?'<div class="btn o" data-rb>撤回转账</div>':''}<div class="btn d" data-x>好</div></div>`);
 $('[data-x]',s).onclick=closeSheet;on(s,'[data-rb]',()=>{m.tfs='back';m.doneAt=Date.now();W.bal=r2(W.bal+m.amt);walletTx({title:'转账退回',sub:'模拟钱包 · 撤回给 '+dn(c)+' 的转账',amt:m.amt,mono:'退',kind:'tf'});addMsg(cid,{from:'sys',text:'你撤回了转账 ¥'+money(m.amt)});closeSheet();save();refreshAll()})}
/* voice (simulated: transcript + duration) */
function voiceSheet(cid,st){if(sendBlockReason(cid)){toast(sendBlockReason(cid));return}let dur=5,manual=false;
 const s=openSheet(`<div class="sh"><div class="cap">模拟语音 · 不录音</div><div class="ns">说点什么</div></div><div class="sc pad24"><div class="fld"><label>语音里说的话 · 会显示为文字</label><textarea data-t rows="3" placeholder="比如：我到楼下了，你下来吧"></textarea></div><div class="fld"><label>时长 · <b data-dl>5″</b></label><input type="range" min="1" max="60" value="5" data-d style="width:100%"></div><div class="w-vprev"><div class="w-vo r" style="width:120px"><span class="w-vw">${I('wave')}</span><b data-dp>5″</b></div></div></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>发送语音</div></div>`);
 const t=$('[data-t]',s),d=$('[data-d]',s);const upd=()=>{$('[data-dl]',s).textContent=dur+'″';$('[data-dp]',s).textContent=dur+'″';d.value=dur};
 t.oninput=()=>{if(!manual){dur=Math.max(1,Math.min(60,Math.ceil(t.value.trim().length/4)+1));upd()}};d.oninput=()=>{manual=true;dur=+d.value;upd()};
 $('[data-x]',s).onclick=closeSheet;$('[data-ok]',s).onclick=()=>{const v=t.value.trim();if(!v){toast('写下语音内容');return}closeSheet();wxSend(cid,{type:'voice',text:v,dur,quote:st.quote});st.quote=null;st.qb&&st.qb()}}
/* emoji / sticker panel */
function emoPanel(P_,cid,ta,fit,st){const tabs=[['recent','最近'],['sys','表情'],['emoji','Emoji'],['kao','颜文字'],['fav','收藏'],['custom','自定义'],...S.wx.stk.inst.map(id=>{const p=STK_PACKS.find(x=>x.id===id);return p?['p:'+id,p.name]:null}).filter(Boolean)];st.et=st.et||'sys';if(!tabs.find(t=>t[0]===st.et))st.et='sys';
 P_.innerHTML=`<div class="w-etabs">${tabs.map(t=>`<span class="${st.et===t[0]?'on':''}" data-et="${t[0]}">${esc(t[1])}</span>`).join('')}<span data-store>${I('plus','width:14px;height:14px')}</span></div><div class="w-esrch"><input placeholder="搜索表情" data-eq value="${esc(st.eq||'')}"></div><div class="w-egrid scroll" data-eg></div><div class="w-eft"><span data-bs>删除</span><span class="btn d s" data-snd>发送</span></div>`;
 const ins=t=>{const p=ta.selectionStart||ta.value.length;ta.value=ta.value.slice(0,p)+t+ta.value.slice(p);fit();S.wx.emoRecent=[t,...S.wx.emoRecent.filter(x=>x!==t)].slice(0,24);save()};
 const sendStk=x=>{const r=wxSend(cid,{type:'sticker',stk:x.k,cap:x.cap});if(r){S.wx.stk.recent=[x.k,...S.wx.stk.recent.filter(y=>y!==x.k)].slice(0,24);save()}};
 const g=$('[data-eg]',P_);const q=(st.eq||'').trim();let items=[];const stkItem=k=>{const[p,i]=k.split(':');if(p==='c'){const cu=S.wx.stk.custom.find(x=>x.id===i);return cu?{k,cap:cu.cap||'自定义'}:null}const pk=STK_PACKS.find(x=>x.id===p);const it=pk&&pk.items[+i];return it?{k,cap:it[0]}:null};
 if(q){const ws=[...SYSEMO,...EMOJI,...KAO].filter(x=>x.includes(q));const ss=allStk().filter(s=>S.wx.stk.inst.includes(s.p)&&s.cap.includes(q)).map(s=>({k:s.p+':'+s.i,cap:s.cap}));g.innerHTML=ws.map(x=>`<span class="w-e" data-e="${esc(x)}">${esc(x)}</span>`).join('')+`<div class="w-sg">${ss.map(x=>`<div data-s="${x.k}">${stkHTML(x.k,x.cap)}</div>`).join('')}</div>`+(ws.length+ss.length?'':'<div class="g" style="padding:20px">没有找到</div>')}
 else if(st.et==='recent'){const ss=S.wx.stk.recent.map(stkItem).filter(Boolean);g.innerHTML=(S.wx.emoRecent.length?`<div class="cap w-ecap">最近使用</div>`+S.wx.emoRecent.map(x=>`<span class="w-e" data-e="${esc(x)}">${esc(x)}</span>`).join(''):'')+(ss.length?`<div class="cap w-ecap">最近表情包</div><div class="w-sg">${ss.map(x=>`<div data-s="${x.k}">${stkHTML(x.k,x.cap)}</div>`).join('')}</div>`:'')||'<div class="g" style="padding:20px">还没有最近使用</div>'}
 else if(st.et==='sys')g.innerHTML=SYSEMO.map(x=>`<span class="w-e sm" data-e="${x}">${x.slice(1,-1)}</span>`).join('');
 else if(st.et==='emoji')g.innerHTML=EMOJI.map(x=>`<span class="w-e" data-e="${x}">${x}</span>`).join('');
 else if(st.et==='kao')g.innerHTML=KAO.map(x=>`<span class="w-e kao" data-e="${esc(x)}">${esc(x)}</span>`).join('');
 else if(st.et==='fav'){const ss=S.wx.stk.fav.map(stkItem).filter(Boolean);g.innerHTML=ss.length?`<div class="w-sg">${ss.map(x=>`<div data-s="${x.k}">${stkHTML(x.k,x.cap)}</div>`).join('')}</div>`:'<div class="g" style="padding:20px;line-height:1.7">长按表情包可以收藏。</div>'}
 else if(st.et==='custom'){g.innerHTML=`<div class="w-sg"><div data-addc><div class="w-stk add">${I('plus')}</div></div>${S.wx.stk.custom.map(x=>`<div data-s="c:${x.id}">${stkHTML('c:'+x.id)}</div>`).join('')}</div>`}
 else{const pid=st.et.slice(2);const pk=STK_PACKS.find(x=>x.id===pid);g.innerHTML=pk?`<div class="w-sg">${pk.items.map((x,i)=>`<div data-s="${pid}:${i}">${stkHTML(pid+':'+i,x[0])}</div>`).join('')}</div>`:''}
 $$('[data-et]',P_).forEach(t=>t.onclick=()=>{st.et=t.dataset.et;st.eq='';emoPanel(P_,cid,ta,fit,st)});on(P_,'[data-store]',openStickerStore);
 $('[data-eq]',P_).oninput=e=>{st.eq=e.target.value;const pos=e.target.selectionStart;emoPanel(P_,cid,ta,fit,st);const n=$('[data-eq]',P_);n.focus();n.setSelectionRange(pos,pos)};
 $$('[data-e]',g).forEach(e=>e.onclick=()=>ins(e.dataset.e));
 $$('[data-s]',g).forEach(e=>{const k=e.dataset.s;const it=stkItem(k)||{k,cap:''};e.onclick=()=>sendStk(it);longPress(e,()=>stkPreview(it,()=>emoPanel(P_,cid,ta,fit,st)))});
 on(g,'[data-addc]',async()=>{const f=await pickFile('image/*');if(!f)return;const k=await putImg(await fileToImg(f,360));S.wx.stk.custom.unshift({id:uid(),img:k,cap:'自定义'});save();emoPanel(P_,cid,ta,fit,st);toast('已添加到自定义表情')});
 on(P_,'[data-bs]',()=>{const v=[...ta.value];v.pop();ta.value=v.join('');fit()});on(P_,'[data-snd]',()=>st.send())}
function stkPreview(it,after){const fav=S.wx.stk.fav.includes(it.k);const custom=it.k.startsWith('c:');const s=openSheet(`<div style="display:flex;flex-direction:column;align-items:center;padding:6px 24px 0"><div class="w-stkbig">${stkHTML(it.k,it.cap)}</div><div class="ns" style="font-size:18px;margin-top:12px">${esc(it.cap||'')}</div></div><div class="ft"><div class="btn o" data-f>${fav?'取消收藏':'收藏'}</div>${custom||fav?'<div class="btn o" data-d>删除</div>':''}<div class="btn d" data-x>好</div></div>`);
 $('[data-x]',s).onclick=closeSheet;$('[data-f]',s).onclick=()=>{S.wx.stk.fav=fav?S.wx.stk.fav.filter(x=>x!==it.k):[it.k,...S.wx.stk.fav];save();closeSheet();toast(fav?'已取消收藏':'已收藏表情');after&&after()};
 on(s,'[data-d]',()=>{S.wx.stk.fav=S.wx.stk.fav.filter(x=>x!==it.k);S.wx.stk.recent=S.wx.stk.recent.filter(x=>x!==it.k);if(custom){const cu=S.wx.stk.custom.find(x=>'c:'+x.id===it.k);if(cu)delImg(cu.img);S.wx.stk.custom=S.wx.stk.custom.filter(x=>'c:'+x.id!==it.k)}save();closeSheet();toast('已删除');after&&after()})}
/* plus panel */
function plusPanel(P_,cid,st){const c=C(cid);const items=[['img','相册',async()=>{const f=await pickFile('image/*');if(!f)return;const k=await putImg(await fileToImg(f));wxSend(cid,{type:'img',img:k})}],
 ['camera','拍摄',()=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.setAttribute('capture','environment');i.onchange=async()=>{const f=i.files[0];if(!f)return;const k=await putImg(await fileToImg(f));wxSend(cid,{type:'img',img:k});addPhoto(k,'me','camera','')};i.click()}],
 ['album','zolie 相册',()=>pickAlbum(k=>wxSend(cid,{type:'img',img:k}))],
 ['map','位置',()=>form({cap:'location',title:'发送位置',fields:[{k:'loc',label:'地点',ph:'比如：海边的那家咖啡店'}],okT:'发送',onok:v=>{if(!v.loc){toast('写一个地点');return false}wxSend(cid,{type:'loc',text:v.loc})}})],
 ['fileh','文件',()=>sendFile(cid)],['mic','语音输入',()=>voiceSheet(cid,st)],
 ['wallet','转账',()=>tfForm(cid)],['qr','收款',()=>rqForm(cid)],['user','名片',()=>pickMany('发送名片',friends(),[],ids=>ids.forEach(id=>wxSend(cid,{type:'pcard',ref:id,title:dn(C(id))})),{single:true,okT:'发送'})],
 ['star','收藏',()=>pickFav(f=>wxSend(cid,f.img?{type:'img',img:f.img}:{type:'text',text:f.text}))],['mini','小程序',()=>actions(MINIS.map(m=>({t:m.name,ic:m.ic,fn:()=>wxSend(cid,{type:'mini',mk:m.id,title:m.name,ic:m.ic})})),'分享小程序')],
 ['sticker','表情商店',openStickerStore],...(isGroup(c)||c.kind==='file'?[]:[['phone','语音通话',()=>startCall(c,false)],['cam','视频通话',()=>startCall(c,true)]])];
 P_.innerHTML=`<div class="w-pgrid">${items.map((a,i)=>`<div data-i="${i}"><span>${I(a[0])}</span>${a[1]}</div>`).join('')}</div>`;
 $$('[data-i]',P_).forEach(a=>a.onclick=()=>{st.panel=null;st.panelR();setTimeout(items[+a.dataset.i][2],60)})}
function pickAlbum(fn){const ps=S.L.photos||[];const bi=PICK.slice(0,24).map(k=>'b:'+k);const s=openSheet(`<div class="sh"><div class="cap">album</div><div class="ns">选择照片</div></div><div class="sc pad24"><div class="w-agrid">${[...ps.map(p=>p.img),...bi].map(k=>`<div class="photo" data-k="${esc(k)}" style="${bg(k)}"></div>`).join('')}</div></div>`);$$('[data-k]',s).forEach(d=>d.onclick=()=>{closeSheet();fn(d.dataset.k)})}
function pickFav(fn){if(!S.favs.length){toast('收藏里还没有内容');return}actions(S.favs.slice(0,30).map(f=>({t:(f.text||'[图片]').slice(0,24),ic:f.img?'img':'star',fn:()=>fn(f)})),'发送收藏')}
function tfForm(cid){const c=C(cid);let to=isGroup(c)?null:cid;const ms=isGroup(c)?gMembers(c):[];if(isGroup(c)&&!ms.length){toast('群里还没有成员');return}if(isGroup(c))to=ms[0].id;
 const s=openSheet(`<div class="sh"><div class="cap">模拟钱包 · transfer</div><div class="ns">转账${isGroup(c)?'':'给 '+esc(dn(c))}</div></div><div class="sc pad24">${isGroup(c)?`<div class="fld"><label>转给</label><div class="seg2">${ms.map(m=>`<span class="chip ${m.id===to?'on':''}" data-to="${m.id}">${esc(dn(m.c))}</span>`).join('')}</div></div>`:''}<div class="fld"><label>金额 · 元</label><input data-a type="number" inputmode="decimal" placeholder="0.00" style="font-size:26px;font-weight:300"></div><div class="fld"><label>转账说明 · 可不填</label><input data-n maxlength="20" placeholder="比如：奶茶钱"></div><div class="g" style="font-size:12px;margin-top:10px">模拟钱包余额 ¥${money(S.L.wallet.bal)} · 不涉及真实资金</div></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>转账</div></div>`);
 $$('[data-to]',s).forEach(ch=>ch.onclick=()=>{to=ch.dataset.to;$$('[data-to]',s).forEach(x=>x.classList.toggle('on',x===ch))});
 $('[data-x]',s).onclick=closeSheet;$('[data-ok]',s).onclick=()=>{const a=r2(parseFloat($('[data-a]',s).value));if(!(a>0)){toast('输入金额');return}if(a>S.L.wallet.bal){actions([{t:'去充值',ic:'wallet',fn:()=>rechargeForm()}],'模拟钱包余额不足');return}
  if(sendBlockReason(cid)){toast(sendBlockReason(cid));return}const n=$('[data-n]',s).value.trim();const r=wxSend(cid,{type:'tf',amt:a,note:n,tfs:'wait',to});if(!r)return;S.L.wallet.bal=r2(S.L.wallet.bal-a);const tc=C(to);walletTx({title:'转账给 '+dn(tc),sub:'模拟钱包 · '+(n||'转账'),amt:-a,mono:tc.mono||tc.name.slice(0,1),cid:to,kind:'tf'});closeSheet();save();refreshAll();toast('已转账（模拟钱包）')}}
function rqForm(cid){const c=C(cid);if(isGroup(c)){toast('群聊里请用转账');return}form({cap:'模拟钱包 · request',title:'向 '+dn(c)+' 收款',okT:'发起收款',fields:[{k:'a',label:'金额 · 元',type:'number',ph:'比如 20'},{k:'n',label:'收款理由 · 可不填',ph:'比如：上次的电影票'}],onok:v=>{const a=r2(parseFloat(v.a));if(!(a>0)){toast('输入金额');return false}wxSend(cid,{type:'rq',amt:a,note:str(v.n,20),rqs:'wait'})}})}
function collectForm(){pickRole('向谁收款',c=>openChatThen(c.id,()=>rqForm(c.id)))}
function transferForm(){pickRole('转账给',c=>openChatThen(c.id,()=>tfForm(c.id)))}
function openChatThen(cid,fn){openChat(cid);setTimeout(fn,380)}

/* ============ ZOLIE WECHAT · 通讯录 / 资料 / 群聊 / 记忆 / 搜索 ============ */
let cQ='';
function wxContacts(T){const all=friends().filter(c=>!c.blocked&&!c.hidden).concat(C('zo')&&!C('zo').hidden?[C('zo')]:[]);
 if(!$('.w-cpage',T)){T.innerHTML=`<div class="w-cpage" style="display:contents"><div>${SB()}</div><div class="ttl"><div><div class="cap" style="margin-bottom:6px" data-cnt></div><h1>通讯录</h1></div><div class="tr w-tr"><div class="ib" data-gs>${I('search')}</div><div class="ib" data-add>${I('uadd')}</div></div></div><div class="search">${I('search')}<input placeholder="搜索联系人、备注、标签" data-q value="${esc(cQ)}"></div><div class="body"><div class="scroll" data-list style="position:absolute;inset:0"></div><div class="az" data-az></div></div></div>`;
  on(T,'[data-add]',addFriendMenu);on(T,'[data-gs]',()=>wxSearch(''));$('[data-q]',T).oninput=e=>{cQ=e.target.value.trim();wxContacts(T)}}
 $('[data-cnt]',T).textContent=`contacts · ${all.length}`;
 let list=all;if(cQ){const q=cQ.toLowerCase();list=list.filter(c=>(c.name+(c.note||'')+(c.rel||'')+(c.wxid||'')+(c.tags||[]).join(' ')).toLowerCase().includes(q))}
 const col=new Intl.Collator('zh-Hans-CN');list=list.slice().sort((a,b)=>col.compare(dn(a),dn(b)));
 const stars=cQ?[]:list.filter(c=>c.star||c.care);const groups={};list.forEach(c=>{const k=initial(dn(c));(groups[k]=groups[k]||[]).push(c)});const keys=Object.keys(groups).sort((a,b)=>a==='#'?1:b==='#'?-1:a.localeCompare(b));
 const nreq=S.wx.reqs.filter(r=>r.dir==='in'&&r.st==='wait').length;
 const L=$('[data-list]',T);
 L.innerHTML=(cQ?'':`<div class="lst w-ent">${[['uadd','新的朋友','reqs',nreq],['grp','群聊','groups',S.contacts.filter(c=>isGroup(c)&&!c.deleted&&!c.dissolved&&!c.left).length],['tagl','标签','tags',S.wx.tags.length],['star','星标与特别关心','stars',stars.length],['ban','黑名单','black',S.contacts.filter(c=>c.blocked&&!c.deleted).length],['eyeoff','隐藏的联系人','hid',S.contacts.filter(c=>c.hidden&&!c.deleted&&c.kind!=='group').length],['file','档案','arch','']].map(e=>`<div class="li" data-e="${e[2]}"><div class="w-eic">${I(e[0])}</div><div class="tx"><b>${e[1]}</b></div>${e[2]==='reqs'&&e[3]?`<span class="badge">${e[3]}</span>`:`<span class="g" style="font-size:12px">${e[3]||''}</span>`}</div>`).join('')}</div>`)
 +(stars.length?`<div class="cap" style="padding:14px 24px 4px">星标朋友</div><div class="lst">${stars.map(c=>`<div class="li" data-c="${c.id}">${mono(c,'av')}<div class="tx"><b>${esc(dn(c))}${c.care?' '+I('star','width:11px;height:11px'):''}</b><span>${esc(c.line||c.rel||'')}</span></div></div>`).join('')}</div>`:'')
 +`<div class="lst">${keys.map(k=>`<div class="cap" style="padding:14px 24px 4px" data-sec="${k}">${k}</div>${groups[k].map(c=>`<div class="li" data-c="${c.id}">${mono(c,'av')}<div class="tx"><b>${esc(dn(c))}${c.note&&c.note!==c.name?` <span class="g" style="font-weight:400;display:inline;font-size:12px">${esc(c.name)}</span>`:''}</b><span>${esc((c.tags||[]).length?c.tags.join(' · '):(c.line||c.rel||''))}</span></div></div>`).join('')}`).join('')}</div>`
 +(!list.length&&cQ?`<div class="empty"><div class="ns">没有找到。</div></div>`:'')+(!cQ&&!friends().length?`<div class="first"><div class="cap">your first character</div><div class="ns">每个角色都从一个名字开始。</div><div class="btn d s" style="display:inline-flex" data-new>新建角色</div></div>`:'')+`<div class="g" style="text-align:center;font-size:12px;padding:16px 0 30px">${all.length} 位联系人</div>`;
 on(L,'[data-new]',()=>contactForm());$$('[data-c]',L).forEach(r=>r.onclick=()=>openContact(r.dataset.c));
 $$('[data-e]',L).forEach(r=>r.onclick=()=>({reqs:openReqs,groups:openGroups,tags:openTags,stars:openStars,black:openBlacklist,hid:openHiddenContacts,arch:openArchive}[r.dataset.e]()));
 $('[data-az]',T).innerHTML=keys.length>1?keys.map(k=>`<span data-k="${k}">${k}</span>`).join(''):'';$$('[data-az] span',T).forEach(s=>s.onclick=()=>{const t=$(`[data-sec="${s.dataset.k}"]`,L);if(t)L.scrollTop=t.offsetTop-4})}
function addFriendMenu(){actions([{t:'新建角色',ic:'plus',fn:()=>contactForm()},{t:'通过微信号添加',ic:'search',fn:addById},{t:'模拟收到好友申请',ic:'uadd',fn:simReq}],'添加朋友')}
function contactForm(c){const isNew=!c;c=c||{};
 const s=form({cap:isNew?'new character':'edit',title:isNew?'新建角色':'编辑 '+c.name,okT:isNew?'创建':'保存',fields:[
  {k:'name',label:'昵称',val:c.name,ph:'TA 的名字'},{k:'mono',label:'头像字 · 默认取第一个字',val:c.id==='zo'?c.mono:(c.mono||''),ph:'自动',max:2},{k:'line',label:'个性签名',val:c.line,ph:'比如：he waits by the sea'},
  {k:'persona',label:'人设',type:'area',rows:4,val:c.persona,ph:'性格、说话方式、经历、喜好……越具体越像真人'},{k:'rel',label:'关系',val:c.rel,ph:'比如：青梅竹马'},
  {k:'wxid',label:'微信号',val:c.wxid,ph:'自动生成'},{k:'region',label:'地区',val:c.region,ph:'比如：海川市'},
  {k:'bday',label:'生日',type:'date',val:c.bday},{k:'note',label:'备注名',val:c.note,ph:'只有你能看到'}],
  onok:v=>{if(!v.name){toast('请填写昵称');return false}const now=Date.now();if(v.wxid&&S.contacts.some(x=>x!==c&&x.wxid===v.wxid&&!x.deleted)){toast('微信号已被使用');return false}
   if(isNew){const n={id:'c'+uid(),name:v.name,mono:v.mono||v.name.slice(0,1),line:v.line,persona:v.persona,rel:v.rel,bday:v.bday,note:v.note,memory:'',kind:'role',created:now,updated:now,star:false,pinned:false,muted:false,wxid:v.wxid||'zl_'+uid().slice(-6),region:v.region,tags:[],mems:[],ctxLen:30,ctxFrom:0,perm:{chatOnly:false,hideMine:false,hideTheirs:false},source:'新建角色',addedAt:now,care:false,blocked:false,hidden:false,grp:''};
    S.contacts.push(n);S.chats[n.id]=[];S.arSel=n.id;wxNote('change','新朋友 '+n.name+' 已添加',{cid:n.id});save();refreshAll();toast('已创建 '+n.name);setTimeout(()=>openContact(n.id),200)}
   else{const ch=v.name!==c.name||v.line!==c.line;Object.assign(c,{name:v.name,mono:v.mono||v.name.slice(0,1),line:v.line,persona:v.persona,rel:v.rel,bday:v.bday,note:v.note,wxid:v.wxid||c.wxid,region:v.region,updated:now});if(ch)wxNote('change',c.name+' 更新了资料',{cid:c.id});save();refreshAll();refreshLife()}}});
 const nm=$('[data-k=name]',s),mo=$('[data-k=mono]',s);nm.oninput=()=>{mo.placeholder=nm.value.slice(0,1)||'自动'};nm.oninput()}
function commonGroups(cid){return S.contacts.filter(g=>isGroup(g)&&!g.deleted&&(g.members||[]).some(m=>m.id===cid))}
function openContact(cid){const ex=stack.find(p=>p.cid===cid);if(ex){while(stack[stack.length-1]!==ex)pop();return}
 lifePush((E,p)=>{const c=C(cid);if(!c||c.deleted){E.innerHTML=subHead('profile')+'<div class="empty"><div class="ns">联系人已删除。</div></div>';bindHead(E);return}
  const days=Math.max(1,Math.ceil((Date.now()-(c.addedAt||c.created))/864e5));const ms=(S.L.moments||[]).filter(m=>m.who===cid).slice(0,4);const cg=commonGroups(cid);
  E.innerHTML=subHead('profile',`<div class="ib" data-more>${I('more')}</div>`)+`<div class="scroll lsc" data-sc><div class="w-prof">${mono(c,'',"width:84px;height:84px;font-size:34px")}<div><div class="ns" style="font-size:26px">${esc(dn(c))}${c.care?' '+I('star','width:14px;height:14px'):''}</div>${c.note?`<div class="g w-pl">昵称：${esc(c.name)}</div>`:''}<div class="g w-pl">微信号：${esc(c.wxid||'—')}</div>${c.region&&WXS().showRegion?`<div class="g w-pl">地区：${esc(c.region)}</div>`:''}</div></div>
  ${c.blocked?`<div class="w-blk" style="margin:0 24px 10px">${I('ban','width:14px;height:14px')} 已加入黑名单，双方无法互发消息</div>`:''}
  <div class="pad24"><div class="kv" data-f="remark"><span>备注和标签</span><span>${esc([c.note,...(c.tags||[])].filter(Boolean).join(' · ')||'设置')}</span></div>
  <div class="kv" data-f="perm"><span>朋友权限</span><span>${c.perm&&c.perm.chatOnly?'仅聊天':'聊天、朋友圈'}${c.perm&&c.perm.hideTheirs?' · 不看TA':''}${c.perm&&c.perm.hideMine?' · 不让TA看':''}</span></div>
  <div class="kv" data-f="sign"><span>个性签名</span><span>${esc(c.line||'—')}</span></div>
  <div class="kv" data-f="mom"><span>朋友圈</span><span class="w-thumbs">${ms.map(m=>(m.pics||[])[0]?`<i style="${bg(m.pics[0])}"></i>`:`<i class="t">${esc((m.text||'').slice(0,4))}</i>`).join('')||'暂无'} ›</span></div>
  <div class="kv" data-f="rel"><span>关系</span><span>${esc(c.relTag||c.rel||'未填写')}</span></div>
  <div class="kv" data-f="mem"><span>记忆</span><span>${(c.mems||[]).length} 条 ›</span></div>
  <div class="kv" data-f="persona"><span>人设</span><span>${esc((c.persona||'未填写').slice(0,18))}</span></div>
  <div class="kv" data-f="hist"><span>聊天记录</span><span>${(S.chats[cid]||[]).length} 条 ›</span></div>
  <div class="kv" data-f="cg"><span>共同群聊</span><span>${cg.length} 个 ›</span></div>
  <div class="kv ro"><span>来源</span><span>${esc(c.source||'—')}</span></div><div class="kv ro"><span>添加时间</span><span>${fmtDate(c.addedAt||c.created).slice(0,10)} · ${days} 天</span></div>
  ${c.bday?`<div class="kv ro"><span>生日</span><span>${bdayFmt(c.bday)}</span></div>`:''}</div>
  <div class="w-pact"><div class="btn d" data-msg>${I('chat','stroke:#fff;width:16px;height:16px;margin-right:6px')}发消息</div><div class="btn o" data-call>${I('phone','width:16px;height:16px;margin-right:6px')}音视频通话</div></div><div class="lend"></div></div>`;
  bindHead(E);on(E,'[data-msg]',()=>{if(c.perm&&c.perm.chatOnly===undefined);openChat(cid)});on(E,'[data-call]',()=>{if(sendBlockReason(cid)){toast(sendBlockReason(cid));return}actions([{t:'语音通话',ic:'phone',fn:()=>startCall(c,false)},{t:'视频通话',ic:'cam',fn:()=>startCall(c,true)}])});
  on(E,'[data-more]',()=>contactMore(cid));
  $$('[data-f]',E).forEach(r=>r.onclick=()=>({remark:()=>remarkForm(cid),perm:()=>permSheet(cid),sign:()=>contactForm(c),mom:()=>openMoments('user:'+cid),rel:()=>relForm(cid),mem:()=>openMemory(cid),persona:()=>form({cap:'persona',title:'人设',fields:[{k:'v',label:'人设',type:'area',rows:8,val:c.persona}],onok:v=>{c.persona=v.v;c.updated=Date.now();save();refreshLife()}}),hist:()=>chatSearch(cid),cg:()=>{if(!cg.length){toast('还没有共同群聊');return}actions(cg.map(g=>({t:dn(g),ic:'grp',fn:()=>openChat(g.id)})),'共同群聊')}}[r.dataset.f]()))
 },{cid})}
function contactMore(cid){const c=C(cid);const L=[{t:'编辑资料',ic:'edit',fn:()=>contactForm(c)},{t:'设置备注和标签',ic:'tagl',fn:()=>remarkForm(cid)},{t:c.care?'取消特别关心':'设为特别关心',ic:'star',fn:()=>{c.care=!c.care;save();refreshAll();refreshLife();toast(c.care?'已设为特别关心':'已取消')}},{t:c.star?'取消星标':'设为星标朋友',ic:'star',fn:()=>{c.star=!c.star;save();refreshAll();refreshLife()}},
 {t:c.pinned?'取消置顶聊天':'置顶聊天',ic:'pin',fn:()=>{c.pinned=!c.pinned;save();refreshAll()}},{t:c.muted?'取消消息免打扰':'消息免打扰',ic:'mute',fn:()=>{c.muted=!c.muted;save();refreshAll();refreshLife()}},{t:'设置聊天背景',ic:'img',fn:()=>bgPicker(cid)},{t:'把 TA 推荐给朋友',ic:'fwd2',fn:()=>forwardCard(cid)},{t:'记忆',ic:'brain',fn:()=>openMemory(cid)},
 {t:c.hidden?'取消隐藏':'隐藏此联系人',ic:'eyeoff',fn:()=>{c.hidden=!c.hidden;save();refreshAll();refreshLife();toast(c.hidden?'已隐藏（通讯录 → 隐藏的联系人）':'已取消隐藏')}},{t:c.blocked?'移出黑名单':'加入黑名单',ic:'ban',dz:!c.blocked,fn:()=>toggleBlock(cid)},{t:'投诉（模拟）',ic:'flag',fn:()=>reportSheet(dn(c))}];
 if(c.kind==='role')L.push({t:'删除联系人',ic:'trash',dz:true,fn:()=>confirmSheet('delete','删除 '+dn(c)+'？','会同时删除和 TA 的聊天记录；订单、账单等其他记录会保留。','删除',()=>deleteFriend(cid))});actions(L,dn(c))}
function toggleBlock(cid){const c=C(cid);if(c.blocked){c.blocked=false;save();refreshAll();refreshLife();toast('已移出黑名单');return}
 confirmSheet('blacklist','把 '+dn(c)+' 加入黑名单？','加入后，你和 TA 将无法互发消息，TA 也无法在群里回复你。','加入黑名单',()=>{c.blocked=true;save();refreshAll();refreshLife();refreshChat();toast('已加入黑名单')})}
function deleteFriend(cid){const c=C(cid);clearChat(cid,true);c.deleted=true;c.deletedAt=Date.now();c.pinned=false;S.wx.reqs.push({id:uid(),dir:'sys',cid,name:c.name,st:'deleted',ts:Date.now(),text:'你删除了 '+c.name});S.contacts.filter(isGroup).forEach(g=>{});
 save();while(stack.length&&(stack[stack.length-1].cid===cid||stack[stack.length-1].chat===cid))pop();refreshAll();refreshLife();toast('已删除，订单等记录已保留')}
function reportSheet(name){const rs=['骚扰','诈骗','侵权','色情','其他'];actions(rs.map(r=>({t:r,ic:'flag',fn:()=>{toast('已提交投诉（模拟）· '+name,1800);wxNote('sys','你对 '+name+' 的投诉（'+r+'）已提交，平台处理为模拟')}})),'投诉 '+name+'（模拟）')}
function remarkForm(cid){const c=C(cid);const tags=new Set(c.tags||[]);const s=openSheet(`<div class="sh"><div class="cap">remark & tags</div><div class="ns">备注和标签</div></div><div class="sc pad24"><div class="fld"><label>备注名</label><input data-n value="${esc(c.note||'')}" placeholder="${esc(c.name)}"></div><div class="fld"><label>标签</label><div class="seg2" data-tg></div></div><div class="fld"><label>描述</label><textarea data-d rows="2" placeholder="补充一些只有你知道的">${esc(c.desc||'')}</textarea></div></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>保存</div></div>`);
 const paint=()=>{$('[data-tg]',s).innerHTML=S.wx.tags.map(t=>`<span class="chip ${tags.has(t)?'on':''}" data-t="${esc(t)}">${esc(t)}</span>`).join('')+'<span class="chip" data-nt>+ 新标签</span>';$$('[data-t]',s).forEach(ch=>ch.onclick=()=>{const t=ch.dataset.t;tags.has(t)?tags.delete(t):tags.add(t);paint()});
  on(s,'[data-nt]',()=>{const t=prompt('新标签名');if(t&&t.trim()){const v=str(t,8);if(!S.wx.tags.includes(v))S.wx.tags.push(v);tags.add(v);paint()}})};paint();
 $('[data-x]',s).onclick=closeSheet;$('[data-ok]',s).onclick=()=>{c.note=$('[data-n]',s).value.trim();c.tags=[...tags];c.desc=$('[data-d]',s).value.trim();save();closeSheet();refreshAll();refreshLife();toast('已保存')}}
function relForm(cid){const c=C(cid);form({cap:'relationship',title:'关系设置',fields:[{k:'rel',label:'关系（会告诉 TA）',val:c.relTag||c.rel,ph:'比如：暗恋中 / 室友'},{k:'grp',label:'分组',val:c.grp,ph:'比如：同学'}],onok:v=>{c.relTag=v.rel;c.rel=v.rel;c.grp=v.grp;save();refreshLife()}})}
function permSheet(cid){const c=C(cid);const P_=c.perm;const s=openSheet(`<div class="sh"><div class="cap">friend permissions</div><div class="ns">朋友权限</div></div><div class="pad24">${[['chatOnly','仅聊天','不能看彼此朋友圈'],['hideMine','不让 TA 看我的朋友圈',''],['hideTheirs','不看 TA 的朋友圈','']].map(x=>`<div class="kv" data-p="${x[0]}"><span style="color:#111">${x[1]}<br><span class="g" style="font-size:11px">${x[2]}</span></span><div class="tog ${P_[x[0]]?'on':''}"></div></div>`).join('')}</div><div class="ft"><div class="btn d" data-x>完成</div></div>`);
 $$('[data-p]',s).forEach(r=>r.onclick=()=>{P_[r.dataset.p]=!P_[r.dataset.p];$('.tog',r).classList.toggle('on',P_[r.dataset.p]);save();refreshLife()});$('[data-x]',s).onclick=closeSheet}
function bgPicker(cid){const c=cid?C(cid):null;const opts=[['','纯白'],['cream','米白'],['gray','浅灰'],['grid','细网格'],['dots','点阵'],...['window','sea','street','snow','plant','bedroom'].map(k=>['b:'+k,PICS[k]||k])];
 const s=openSheet(`<div class="sh"><div class="cap">chat background</div><div class="ns">${c?'和 '+esc(dn(c))+' 的聊天背景':'默认聊天背景'}</div></div><div class="sc pad24"><div class="w-bgs">${opts.map(o=>`<div data-b="${o[0]}" class="${(c?c.bg:WXS().defaultBg)===o[0]?'on':''}"><i style="${o[0].startsWith('b:')?bg(o[0]):chatBg({bg:o[0]})||'background:#fff'}"></i><span>${esc(o[1])}</span></div>`).join('')}<div data-up><i class="up">${I('plus')}</i><span>从相册选择</span></div></div></div><div class="ft"><div class="btn d" data-x>完成</div></div>`);
 const set=v=>{if(c)c.bg=v;else WXS().defaultBg=v;save();refreshChat();closeSheet();toast('已设置')};$$('[data-b]',s).forEach(d=>d.onclick=()=>set(d.dataset.b));on(s,'[data-up]',async()=>{const f=await pickFile('image/*');if(!f)return;set(await putImg(await fileToImg(f,1000)))});$('[data-x]',s).onclick=closeSheet}
function forwardCard(cid){const c=C(cid);pickMany('把 '+dn(c)+' 的名片发给',sortSess(S.contacts.filter(x=>!x.deleted&&x.id!==cid&&x.kind!=='help')),[],ids=>ids.forEach(id=>wxSend(id,{type:'pcard',ref:cid,title:dn(c)})),{okT:'发送'})}
/* friend requests */
function addById(){form({cap:'add friend',title:'通过微信号添加',fields:[{k:'id',label:'微信号',ph:'输入微信号'},{k:'v',label:'验证消息',val:'我是'+S.me.name,ph:''},{k:'src',label:'来源',val:'搜索微信号'}],okT:'发送申请',onok:v=>{if(!v.id){toast('输入微信号');return false}
 const c=S.contacts.find(x=>x.wxid===v.id&&x.kind==='role');if(c&&!c.deleted){toast('TA 已经是你的好友');setTimeout(()=>openContact(c.id),200);return}
 S.wx.reqs.unshift({id:uid(),dir:'out',wxid:v.id,cid:c?c.id:null,name:c?c.name:v.id,text:v.v,src:v.src,st:'wait',ts:Date.now()});save();refreshAll();toast('好友申请已发送');setTimeout(openReqs,250)}})}
function simReq(){form({cap:'模拟 · incoming request',title:'模拟收到好友申请',fields:[{k:'n',label:'对方昵称',ph:'比如：林屿'},{k:'v',label:'验证消息',ph:'比如：你好，我们在读书会见过'},{k:'src',label:'来源',val:'通过群聊添加'},{k:'p',label:'人设 · 通过后成为新角色',type:'area',rows:3}],okT:'生成申请',onok:v=>{if(!v.n){toast('写一个昵称');return false}
 S.wx.reqs.unshift({id:uid(),dir:'in',name:str(v.n,16),text:v.v||'你好',src:v.src,persona:v.p,st:'wait',ts:Date.now(),sim:1});wxNote('freq',v.n+' 请求添加你为朋友');save();refreshAll();openReqs()}})}
function acceptReq(r){const now=Date.now();let c=r.cid&&C(r.cid);if(c){c.deleted=false;c.addedAt=now;c.source=r.src||'好友申请'}else{c={id:'c'+uid(),name:r.name,mono:r.name.slice(0,1),line:'',persona:r.persona||'',rel:'',bday:'',note:'',memory:'',kind:'role',created:now,updated:now,star:false,pinned:false,muted:false,wxid:r.wxid||'zl_'+uid().slice(-6),region:'',tags:[],mems:[],ctxLen:30,ctxFrom:0,perm:{chatOnly:false,hideMine:false,hideTheirs:false},source:r.src||'好友申请',addedAt:now,care:false,blocked:false,hidden:false,grp:''};S.contacts.push(c);S.chats[c.id]=[]}
 r.st='ok';r.doneAt=now;r.cid=c.id;addMsg(c.id,{from:'sys',text:r.dir==='in'?'你已添加了 '+c.name+'，现在可以开始聊天了。':c.name+' 通过了你的朋友验证请求，现在可以开始聊天了。'});if(r.dir==='in'&&r.text)addMsg(c.id,{from:'sys',text:c.name+'：'+r.text});wxNote('accept',(r.dir==='in'?'你通过了 ':'')+c.name+(r.dir==='in'?' 的好友申请':' 通过了你的好友申请'),{cid:c.id});save();refreshAll();refreshLife();return c}
function openReqs(){wxPage('new friends','新的朋友',()=>{const rs=S.wx.reqs.filter(r=>r.dir!=='sys');return `<div class="w-btnrow"><div class="btn o s" data-a1>通过微信号添加</div><div class="btn o s" data-a2>模拟收到申请</div><div class="btn o s" data-a3>新建角色</div></div>${rs.length?rs.map(r=>`<div class="w-req" data-r="${r.id}">${mono({name:r.name},'av')}<div class="tx"><b>${esc(r.name)}</b><span>${r.dir==='in'?'收到':'发出'} · ${esc(r.text||'')}</span><span class="g">${esc(r.src||'')} · ${fmtFull(r.ts)}${r.sim?' · 模拟':''}</span></div><div class="w-reqa">${r.st==='wait'?(r.dir==='in'?'<span class="btn d s" data-ok>接受</span><span class="btn o s" data-no>拒绝</span>':'<span class="g">等待验证</span><span class="btn o s" data-sok>模拟通过</span><span class="btn o s" data-sno>模拟拒绝</span>'):`<span class="g">${{ok:'已添加',no:'已拒绝',back:'对方已拒绝'}[r.st]||''}</span>`}</div></div>`).join(''):'<div class="empty"><div class="ns">还没有好友申请。</div></div>'}<div class="cap" style="margin-top:22px">申请记录 · ${rs.length} 条</div>${rs.length?'<div class="btn o s" style="display:inline-flex;margin-top:10px" data-clr>清空记录</div>':''}`},E=>{
 on(E,'[data-a1]',addById);on(E,'[data-a2]',simReq);on(E,'[data-a3]',()=>contactForm());on(E,'[data-clr]',()=>confirmSheet('clear','清空申请记录？','','清空',()=>{S.wx.reqs=S.wx.reqs.filter(r=>r.st==='wait');save();refreshLife()}));
 S.wx.notes.forEach(n=>{if(n.cat==='freq')n.read=true});
 $$('[data-r]',E).forEach(d=>{const r=S.wx.reqs.find(x=>x.id===d.dataset.r);on(d,'[data-ok]',()=>{const c=acceptReq(r);toast('已添加 '+c.name);refreshLife()});on(d,'[data-no]',()=>{r.st='no';r.doneAt=Date.now();save();refreshLife();refreshAll()});
  on(d,'[data-sok]',()=>{const c=acceptReq(r);toast(c.name+' 通过了申请（模拟）')});on(d,'[data-sno]',()=>{r.st='back';r.doneAt=Date.now();save();refreshLife()})})})}
/* tags, stars, blacklist, hidden */
function openTags(){wxPage('tags','标签',()=>`${S.wx.tags.length?S.wx.tags.map(t=>{const ms=friends().filter(c=>(c.tags||[]).includes(t));return `<div class="kv" data-t="${esc(t)}"><span style="color:#111">${esc(t)} (${ms.length})</span><span>${esc(ms.map(dn).join('、')||'—')}</span></div>`}).join(''):'<div class="empty"><div class="ns">还没有标签。</div></div>'}<div class="btn d" style="margin-top:20px" data-n>新建标签</div>`,E=>{
 on(E,'[data-n]',()=>form({cap:'new tag',title:'新建标签',fields:[{k:'n',label:'标签名',ph:'比如：同学'}],onok:v=>{if(!v.n)return false;const t=str(v.n,8);if(!S.wx.tags.includes(t))S.wx.tags.push(t);save();refreshLife();setTimeout(()=>editTag(t),300)}}));
 $$('[data-t]',E).forEach(r=>r.onclick=()=>editTag(r.dataset.t))})}
function editTag(t){actions([{t:'选择成员',ic:'sel',fn:()=>pickMany('标签：'+t,friends(),friends().filter(c=>(c.tags||[]).includes(t)).map(c=>c.id),ids=>{friends().forEach(c=>{c.tags=(c.tags||[]).filter(x=>x!==t);if(ids.includes(c.id))c.tags.push(t)});save();refreshLife()})},{t:'重命名',ic:'edit',fn:()=>form({cap:'rename',title:'重命名标签',fields:[{k:'n',label:'标签名',val:t}],onok:v=>{if(!v.n)return false;const n=str(v.n,8);S.wx.tags=S.wx.tags.map(x=>x===t?n:x);friends().forEach(c=>c.tags=(c.tags||[]).map(x=>x===t?n:x));save();refreshLife()}})},{t:'删除标签',ic:'trash',dz:true,fn:()=>{S.wx.tags=S.wx.tags.filter(x=>x!==t);friends().forEach(c=>c.tags=(c.tags||[]).filter(x=>x!==t));save();refreshLife()}}],t)}
function contactList(list,empty,btn){return list.length?`<div class="lst" style="margin:0 -24px">${list.map(c=>`<div class="li" data-c="${c.id}">${mono(c,'av')}<div class="tx"><b>${esc(dn(c))}</b><span>${esc(c.line||'')}</span></div>${btn?`<span class="btn o s" data-b="${c.id}">${btn}</span>`:''}</div>`).join('')}</div>`:`<div class="empty"><div class="ns">${empty}</div></div>`}
function openStars(){wxPage('starred','星标与特别关心',()=>`<div class="cap" style="margin:4px 0 6px">特别关心</div>${contactList(friends().filter(c=>c.care),'还没有特别关心的人。','取消')}<div class="cap" style="margin:18px 0 6px">星标朋友</div>${contactList(friends().filter(c=>c.star),'还没有星标朋友。')}<div class="btn d" style="margin-top:20px" data-add>添加特别关心</div>`,E=>{
 $$('.li[data-c]',E).forEach(r=>r.onclick=e=>{if(e.target.closest('[data-b]'))return;openContact(r.dataset.c)});$$('[data-b]',E).forEach(b=>b.onclick=()=>{C(b.dataset.b).care=false;save();refreshLife();refreshAll()});
 on(E,'[data-add]',()=>pickMany('特别关心',friends(),friends().filter(c=>c.care).map(c=>c.id),ids=>{friends().forEach(c=>c.care=ids.includes(c.id));save();refreshLife();refreshAll()}))})}
function openBlacklist(){wxPage('blacklist','黑名单',()=>`<div class="g" style="font-size:12.5px;line-height:1.7;margin-bottom:10px">黑名单里的人无法给你发消息，你也无法给 TA 发消息；在群里 TA 也无法回复你。解除后恢复。</div>${contactList(S.contacts.filter(c=>c.blocked&&!c.deleted),'黑名单是空的。','解除')}`,E=>{$$('[data-b]',E).forEach(b=>b.onclick=()=>{C(b.dataset.b).blocked=false;save();refreshLife();refreshAll();toast('已移出黑名单')});$$('.li[data-c]',E).forEach(r=>r.onclick=e=>{if(!e.target.closest('[data-b]'))openContact(r.dataset.c)})})}
function openHiddenContacts(){wxPage('hidden','隐藏的联系人',()=>contactList(S.contacts.filter(c=>c.hidden&&!c.deleted&&c.kind!=='group'),'没有隐藏的联系人。','取消隐藏'),E=>{$$('[data-b]',E).forEach(b=>b.onclick=()=>{C(b.dataset.b).hidden=false;save();refreshLife();refreshAll()});$$('.li[data-c]',E).forEach(r=>r.onclick=e=>{if(!e.target.closest('[data-b]'))openContact(r.dataset.c)})})}
function openArchive(){lifePush((E,p)=>{E.innerHTML='<div class="tabc" style="bottom:0"></div>';const T=$('.tabc',E);renderArchive(T);const t=$('.ttl',T);if(t&&!$('[data-back]',E)){T.insertAdjacentHTML('afterbegin','');const b=el(`<div class="tbk"><div class="bkb tap" data-back>${I('back')}<span>返回</span></div></div>`);T.firstElementChild.after(b);b.querySelector('[data-back]').onclick=pop}})}
function renderArchive(T){const list=S.contacts.filter(c=>(c.kind==='role'||c.kind==='help')&&!c.deleted);if(!list.length)return;let sel=S.arSel&&C(S.arSel)&&!C(S.arSel).deleted&&list.includes(C(S.arSel))?S.arSel:list[list.length-1].id;
 T.innerHTML=`<div>${SB()}</div><div class="ttl ar"><div><div class="cap" style="margin-bottom:6px">archive · ${list.length} file${list.length>1?'s':''}</div><h1>档案</h1></div><div style="padding-bottom:2px"><div class="ib" data-s>${I('search')}</div></div></div><div class="sub" style="padding:6px 24px 0;font-size:13px;color:#999">每个人，都值得被好好记住。</div><div class="stack" data-stack></div>`;
 const st=$('[data-stack]',T);const others=list.filter(c=>c.id!==sel);const front=C(sel);const order=[...others,front];
 const H=st.clientHeight||480;const sp=others.length?Math.max(26,Math.min(58,(H-330)/others.length)):0;
 st.innerHTML=order.map((c,i)=>{const isF=i===order.length-1;const tabPos=(order.length-1-i)%3;const no=String(list.indexOf(c)+1).padStart(3,'0');const mem=(c.mems||[]).map(m=>m.text).join('；')||c.memory||c.persona||'—';
  return `<div class="fold" data-c="${c.id}" style="top:${22+i*sp}px;z-index:${i+1}"><div class="tb" style="left:${14+tabPos*110}px">${esc(dn(c))}</div><div class="edge"></div>${isF?`<div class="sheetp" data-open><div class="pc">${mono(c)}</div><div class="tp">FILE NO. ${no}<br>姓名&nbsp;&nbsp; <u>${esc(c.name)}</u><br>生日&nbsp;&nbsp; <u>${c.bday?esc(c.bday.slice(5).replace('-',' . ')):'—'}</u><br>关系&nbsp;&nbsp; <u>${esc(c.rel||'—')}</u><br>记忆&nbsp;&nbsp; <u>${esc(mem)}</u><br><br><span style="color:#777">—— 最后更新 ${fmtDate(c.updated||c.created)}</span></div><div class="hint">TAP TO EDIT</div></div>`:''}</div>`}).join('');
 $$('.fold',st).forEach(f=>f.onclick=e=>{const id=f.dataset.c;if(id===sel){fileSheet(C(id));return}S.arSel=id;save();renderArchive(T)});
 $('[data-s]',T).onclick=()=>actions(list.map(c=>({t:dn(c),ic:'file2',fn:()=>{S.arSel=c.id;save();renderArchive(T)}})),'选择档案');const pb=T.closest('.push');if(pb&&!$('[data-back]',T)){const b=el(`<div class="tbk"><div class="bkb tap" data-back>${I('back')}<span>返回</span></div></div>`);T.firstElementChild.after(b);b.querySelector('[data-back]').onclick=pop}}
function fileSheet(c){form({cap:'file · '+c.name,title:'编辑档案',fields:[{k:'name',label:'姓名',val:c.name},{k:'bday',label:'生日',type:'date',val:c.bday},{k:'rel',label:'关系',val:c.rel},
 {k:'memory',label:'档案记忆 · 会一起发给 AI',type:'area',rows:4,val:c.memory,ph:'你们之间发生过的事、TA 记得的小细节'},{k:'persona',label:'人设',type:'area',rows:4,val:c.persona}],
 onok:v=>{if(!v.name){toast('请填写姓名');return false}if(v.name!==c.name&&!c.builtin&&c.mono===c.name.slice(0,1))c.mono=v.name.slice(0,1);const old=c.memory;Object.assign(c,v,{updated:Date.now()});c.relTag=v.rel;
  if(v.memory!==old){c.mems=(c.mems||[]).filter(m=>m.src!=='档案');if(v.memory)c.mems.unshift({id:uid(),cat:'重要内容',text:v.memory,pri:2,ts:Date.now(),src:'档案'})}save();refreshAll();refreshLife();toast('档案已更新',1200)}})}
/* memory */
const MCAT=['称呼','重要内容','共同经历','重要日期','约定','最近话题','未完成的事','习惯偏好','关系变化'];
function addMem(c,m){c.mems=c.mems||[];c.mems.unshift(Object.assign({id:uid(),ts:Date.now(),pri:2},m));c.updated=Date.now();save()}
function openMemory(cid){let mf='all',mq='';lifePush((E,p)=>{const c=C(cid);if(!c)return;let ms=(c.mems||[]).slice();if(mf==='time')ms.sort((a,b)=>b.ts-a.ts);else ms.sort((a,b)=>(b.pri||1)-(a.pri||1)||b.ts-a.ts);if(MCAT.includes(mf))ms=ms.filter(m=>m.cat===mf);if(mq)ms=ms.filter(m=>m.text.includes(mq));
 const ctxN=(S.chats[cid]||[]).filter(m=>m.ts>=(c.ctxFrom||0)&&!m.recalled&&m.from!=='sys').length;
 E.innerHTML=subHead('memory · '+esc(dn(c)),`<div class="ib" data-add>${I('plus')}</div>`)+`<div class="scroll lsc" data-sc><div class="pad24"><div class="ns w-pt">${esc(dn(c))} 的记忆</div><div class="g" style="font-size:12.5px;line-height:1.7">记忆会按重要程度写进 TA 的回复提示里。查看和编辑记忆不会让 TA 回复。</div>
 <div class="w-ctx"><div><b>${Math.min(ctxN,c.ctxLen)}</b><span>当前上下文条数</span></div><div><b>${c.ctxLen}</b><span>上下文长度</span></div><div><b>${(c.mems||[]).length}</b><span>记忆</span></div></div>
 <div class="fld"><label>上下文长度 · 最近 <b data-cl>${c.ctxLen}</b> 条消息</label><input type="range" min="4" max="120" value="${c.ctxLen}" data-ctx style="width:100%"></div>
 <div class="w-btnrow"><div class="btn o s" data-clr>清空上下文</div>${c.ctxFrom?'<div class="btn o s" data-rst>恢复全部上下文</div>':''}<div class="btn o s" data-wipe>清空记忆</div></div>
 <div class="search" style="margin:14px 0 4px">${I('search')}<input placeholder="搜索记忆" data-mq value="${esc(mq)}"></div>
 <div class="seg2" style="margin:10px 0">${[['all','全部'],['time','按时间'],...MCAT.map(x=>[x,x])].map(x=>`<span class="chip ${mf===x[0]?'on':''}" data-mf="${x[0]}">${x[1]}</span>`).join('')}</div>
 ${ms.length?ms.map(m=>`<div class="w-mem" data-m="${m.id}"><div class="cap">${esc(m.cat)} · ${'●'.repeat(m.pri||1)}${'○'.repeat(3-(m.pri||1))} · ${fmtDate(m.ts).slice(0,10)}${m.src?' · '+esc(m.src):''}</div><div>${esc(m.text)}</div></div>`).join(''):'<div class="empty"><div class="ns">还没有记忆。<br>长按聊天里的消息可以「存入记忆」。</div></div>'}</div><div class="lend"></div></div>`;
 bindHead(E);const ed=m=>{const s=openSheet(`<div class="sh"><div class="cap">memory</div><div class="ns">${m?'编辑记忆':'添加记忆'}</div></div><div class="sc pad24"><div class="fld"><label>类别</label><div class="seg2" data-c>${MCAT.map(x=>`<span class="chip ${(m?m.cat:'重要内容')===x?'on':''}" data-v="${x}">${x}</span>`).join('')}</div></div><div class="fld"><label>内容</label><textarea data-t rows="3">${esc(m?m.text:'')}</textarea></div><div class="fld"><label>重要程度</label><div class="seg2" data-p>${[1,2,3].map(x=>`<span class="chip ${(m?m.pri:2)===x?'on':''}" data-v="${x}">${['一般','重要','非常重要'][x-1]}</span>`).join('')}</div></div></div><div class="ft">${m?'<div class="btn o" data-del>删除</div>':''}<div class="btn d" data-ok>保存</div></div>`);
  let cat=m?m.cat:'重要内容',pri=m?m.pri:2;$$('[data-c] [data-v]',s).forEach(x=>x.onclick=()=>{cat=x.dataset.v;$$('[data-c] [data-v]',s).forEach(y=>y.classList.toggle('on',y===x))});$$('[data-p] [data-v]',s).forEach(x=>x.onclick=()=>{pri=+x.dataset.v;$$('[data-p] [data-v]',s).forEach(y=>y.classList.toggle('on',y===x))});
  on(s,'[data-del]',()=>{c.mems=c.mems.filter(x=>x!==m);save();closeSheet();p.lr()});$('[data-ok]',s).onclick=()=>{const t=$('[data-t]',s).value.trim();if(!t){toast('写点内容');return}if(m)Object.assign(m,{cat,text:t,pri,ts:m.ts});else addMem(c,{cat,text:t,pri,src:'手动'});save();closeSheet();p.lr()}};
 on(E,'[data-add]',()=>ed(null));$$('[data-m]',E).forEach(d=>d.onclick=()=>ed(c.mems.find(x=>x.id===d.dataset.m)));
 $$('[data-mf]',E).forEach(x=>x.onclick=()=>{mf=x.dataset.mf;p.lr()});$('[data-mq]',E).onchange=e=>{mq=e.target.value.trim();p.lr()};
 const r=$('[data-ctx]',E);r.oninput=()=>{$('[data-cl]',E).textContent=r.value};r.onchange=()=>{c.ctxLen=+r.value;save();p.lr()};
 on(E,'[data-clr]',()=>confirmSheet('context','清空上下文？','之前的聊天记录会保留，但 TA 回复时不再参考它们（记忆仍然有效）。','清空',()=>{c.ctxFrom=Date.now();(isGroup(C(cid))?null:addMsg(cid,{from:'sys',text:'—— 上下文已清空，之前的消息不再发给 TA ——'}));save();p.lr()}));
 on(E,'[data-rst]',()=>{c.ctxFrom=0;save();p.lr()});on(E,'[data-wipe]',()=>confirmSheet('memory','清空 '+dn(c)+' 的所有记忆？','不能撤销。','清空',()=>{c.mems=[];c.memory='';save();p.lr()}))})}
/* chat info (private / file helper) */
function openChatInfo(cid){lifePush((E,p)=>{const c=C(cid);if(!c)return;const tg=(k,v)=>`<div class="tog ${v?'on':''}" data-t="${k}"></div>`;
 E.innerHTML=subHead('chat info')+`<div class="scroll lsc" data-sc><div class="w-gm">${c.kind==='file'?'':`<div data-c>${mono(c,'')}<span>${esc(dn(c))}</span></div><div data-ng><i>${I('plus')}</i><span>发起群聊</span></div>`}</div><div class="pad24">
 <div class="kv" data-a="search"><span style="color:#111">查找聊天记录</span><span>›</span></div>
 <div class="kv"><span style="color:#111">消息免打扰</span>${tg('muted',c.muted)}</div><div class="kv"><span style="color:#111">置顶聊天</span>${tg('pinned',c.pinned)}</div>${c.kind==='role'?`<div class="kv"><span style="color:#111">提醒 · 特别关心</span>${tg('care',c.care)}</div>`:''}
 <div class="kv" data-a="bg"><span style="color:#111">设置当前聊天背景</span><span>›</span></div>${c.kind==='role'?`<div class="kv" data-a="mem"><span style="color:#111">记忆与上下文</span><span>${(c.mems||[]).length} 条 ›</span></div>`:''}
 <div class="kv" data-a="exp"><span style="color:#111">导出聊天记录</span><span>›</span></div><div class="kv" data-a="bydate"><span style="color:#111">按日期删除</span><span>›</span></div>
 <div class="kv" data-a="clear"><span style="color:#111">清空聊天记录</span><span>›</span></div>${c.kind==='role'?`<div class="kv" data-a="block"><span style="color:#111">${c.blocked?'移出黑名单':'加入黑名单'}</span><span>›</span></div><div class="kv" data-a="rep"><span style="color:#111">投诉（模拟）</span><span>›</span></div>`:''}</div><div class="lend"></div></div>`;
 bindHead(E);$$('[data-t]',E).forEach(t=>t.onclick=()=>{c[t.dataset.t]=!c[t.dataset.t];save();refreshAll();p.lr()});on(E,'[data-c]',()=>openContact(cid));on(E,'[data-ng]',()=>newGroup([cid]));
 $$('[data-a]',E).forEach(r=>r.onclick=()=>({search:()=>chatSearch(cid),bg:()=>bgPicker(cid),mem:()=>openMemory(cid),exp:()=>exportChat(cid),bydate:()=>delByDate(cid),clear:()=>confirmSheet('clear','清空和 '+dn(c)+' 的聊天记录？','不能撤销。','清空',()=>clearChat(cid)),block:()=>toggleBlock(cid),rep:()=>reportSheet(dn(c))}[r.dataset.a]()))})}
function exportChat(cid){const c=C(cid);const a=S.chats[cid]||[];actions([{t:'导出为 TXT',ic:'file',fn:()=>dl(`${dn(c)}-聊天记录.txt`,a.filter(m=>!m.recalled).map(m=>`[${fmtDate(m.ts)}] ${m.from==='me'?S.me.name:m.from==='sys'?'系统':dn(C(m.who||cid))}：${m.from==='sys'?m.text:mText(m)}`).join('\n'),'text/plain')},{t:'导出为 JSON',ic:'db',fn:()=>dl(`${dn(c)}-聊天记录.json`,JSON.stringify({contact:c.name,exported:Date.now(),messages:a},null,1),'application/json')}],'导出聊天记录')}
function dl(name,text,type){const blob=new Blob([text],{type:type+';charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);toast('已导出 '+name)}
function delByDate(cid){form({cap:'delete by date',title:'按日期删除',fields:[{k:'a',label:'从',type:'date',val:ymd(new Date(Date.now()-7*864e5))},{k:'b',label:'到',type:'date',val:ymd()}],okT:'删除',onok:v=>{if(!v.a||!v.b)return false;const a=new Date(v.a+'T00:00').getTime(),b=new Date(v.b+'T23:59:59').getTime();const ids=(S.chats[cid]||[]).filter(m=>m.ts>=a&&m.ts<=b).map(m=>m.id);if(!ids.length){toast('这段时间没有消息');return false}delMsgs(cid,ids);toast('已删除 '+ids.length+' 条')}})}
/* chat search (per chat) */
function chatSearch(cid){let q='',ty='all',da='';lifePush((E,p)=>{const c=C(cid);const a=(S.chats[cid]||[]).filter(m=>!m.recalled&&m.from!=='sys');let r=a;
 if(ty!=='all')r=r.filter(m=>ty==='quote'?m.quote&&m.quote.t:ty==='link'?['card','mini','moment','fwd','pcard'].includes(m.type):ty==='money'?['tf','rq'].includes(m.type):m.type===ty);
 if(da){const d=new Date(da+'T00:00').toDateString();r=r.filter(m=>new Date(m.ts).toDateString()===d)}if(q){const k=q.toLowerCase();r=r.filter(m=>(mText(m)+' '+(m.quote&&m.quote.t||'')+' '+(m.body||'')).toLowerCase().includes(k))}
 E.innerHTML=subHead('search · '+esc(dn(c)))+`<div class="search" style="margin:4px 24px 6px">${I('search')}<input placeholder="搜索聊天记录、语音文字、引用" data-q value="${esc(q)}"></div><div class="chips" style="flex-wrap:wrap">${[['all','全部'],['text','文字'],['img','图片'],['voice','语音'],['file','文件'],['link','链接'],['money','转账'],['quote','引用'],['sticker','表情']].map(x=>`<span class="chip ${ty===x[0]?'on':''}" data-ty="${x[0]}">${x[1]}</span>`).join('')}<input type="date" class="chip" data-da value="${da}" style="padding:4px 8px"></div>
 <div class="scroll lsc" data-sc>${(q||ty!=='all'||da)?(r.length?r.slice().reverse().slice(0,200).map(m=>`<div class="w-hit" data-m="${m.id}">${mono(m.from==='me'?meMono():(C(m.who||cid)||{name:'?'}),'av')}<div><div class="g" style="font-size:11px">${esc(m.from==='me'?S.me.name:dn(C(m.who||cid)))} · ${fmtFull(m.ts)}</div><div>${hl(mText(m),q)}</div>${m.quote&&m.quote.t?`<div class="g" style="font-size:12px">引用：${hl(m.quote.t,q)}</div>`:''}</div></div>`).join(''):'<div class="empty"><div class="ns">没有找到。</div></div>'):`<div class="empty"><div class="ns">共 ${a.length} 条记录<br>输入关键字，或按类型、日期筛选。</div></div>`}<div class="lend"></div></div>`;
 bindHead(E);const qi=$('[data-q]',E);qi.oninput=()=>{q=qi.value.trim();const pos=qi.selectionStart;p.lr();const n=$('[data-q]',E);n.focus();n.setSelectionRange(pos,pos)};
 $$('[data-ty]',E).forEach(x=>x.onclick=()=>{ty=x.dataset.ty;p.lr()});$('[data-da]',E).onchange=e=>{da=e.target.value;p.lr()};
 $$('[data-m]',E).forEach(x=>x.onclick=()=>{pop();setTimeout(()=>openChat(cid,x.dataset.m),340)})})}
function hl(t,q){t=String(t||'');if(!q)return esc(t);const i=t.toLowerCase().indexOf(q.toLowerCase());if(i<0)return esc(t.slice(0,80));const s=Math.max(0,i-20);return (s?'…':'')+esc(t.slice(s,i))+'<mark>'+esc(t.slice(i,i+q.length))+'</mark>'+esc(t.slice(i+q.length,i+q.length+50))}
/* global search */
function wxSearch(q0){let q=q0||'',ty='all',da='';lifePush((E,p)=>{const k=q.toLowerCase();const res={c:[],g:[],m:[],f:[],fi:[]};
 if(k||da){if(ty==='all'||ty==='c')res.c=S.contacts.filter(c=>!c.deleted&&(c.kind==='role'||c.kind==='help')&&(c.name+(c.note||'')+(c.wxid||'')+(c.tags||[]).join('')+(c.line||'')).toLowerCase().includes(k)).slice(0,20);
  if(ty==='all'||ty==='g')res.g=S.contacts.filter(c=>isGroup(c)&&!c.deleted&&(c.name+gMembers(c).map(m=>dn(m.c)+(m.gnick||'')).join('')).toLowerCase().includes(k)).slice(0,20);
  if(ty!=='c'&&ty!=='g'&&ty!=='f'&&ty!=='fi'){for(const cid in S.chats){const c=C(cid);if(!c||c.deleted)continue;(S.chats[cid]||[]).forEach(m=>{if(m.recalled||m.from==='sys')return;if(ty==='voice'&&m.type!=='voice')return;if(ty==='quote'&&!(m.quote&&m.quote.t))return;if(da&&new Date(m.ts).toDateString()!==new Date(da+'T00:00').toDateString())return;const t=mText(m)+' '+(m.quote&&m.quote.t||'');if(!k||t.toLowerCase().includes(k))res.m.push({cid,m})})}res.m.sort((a,b)=>b.m.ts-a.m.ts);res.m=res.m.slice(0,120)}
  if(ty==='all'||ty==='f')res.f=S.favs.filter(f=>((f.text||'')+(f.note||'')+(f.src||'')).toLowerCase().includes(k)).slice(0,30);
  if(ty==='all'||ty==='fi')res.fi=S.wx.files.filter(f=>!f.del&&f.name.toLowerCase().includes(k)).slice(0,30)}
 const sec=(t,h)=>h?`<div class="cap" style="padding:14px 24px 4px">${t}</div>${h}`:'';
 E.innerHTML=subHead('search')+`<div class="search" style="margin:4px 24px 6px">${I('search')}<input placeholder="搜索联系人、群聊、聊天记录、收藏、文件" data-q value="${esc(q)}"></div><div class="chips" style="flex-wrap:wrap">${[['all','全部'],['c','联系人'],['g','群聊'],['m','聊天记录'],['voice','语音文字'],['quote','引用'],['f','收藏'],['fi','文件']].map(x=>`<span class="chip ${ty===x[0]?'on':''}" data-ty="${x[0]}">${x[1]}</span>`).join('')}<input type="date" class="chip" data-da value="${da}" style="padding:4px 8px"></div>
 <div class="scroll lsc" data-sc>${!(k||da)?'<div class="empty"><div class="ns">搜索昵称、备注、微信号、聊天内容、<br>语音文字、引用、群名和群成员、收藏和文件。</div></div>':
  (sec('联系人',res.c.map(c=>`<div class="w-hit" data-c="${c.id}">${mono(c,'av')}<div><b>${hl(dn(c),q)}</b><div class="g" style="font-size:12px">${hl((c.note?'昵称 '+c.name+' · ':'')+'微信号 '+(c.wxid||''),q)}</div></div></div>`).join(''))
  +sec('群聊',res.g.map(c=>`<div class="w-hit" data-g="${c.id}">${wav(c,'av')}<div><b>${hl(dn(c),q)}</b><div class="g" style="font-size:12px">${hl('成员：'+gMembers(c).map(m=>dn(m.c)).join('、'),q)}</div></div></div>`).join(''))
  +sec('聊天记录',res.m.map(x=>`<div class="w-hit" data-cm="${x.cid}" data-mid="${x.m.id}">${wav(C(x.cid),'av')}<div><div class="g" style="font-size:11px">${esc(dn(C(x.cid)))} · ${x.m.from==='me'?'我':esc(dn(C(x.m.who||x.cid)))} · ${fmtFull(x.m.ts)}</div><div>${hl(mText(x.m)+(x.m.quote&&x.m.quote.t?' ｜引用 '+x.m.quote.t:''),q)}</div></div></div>`).join(''))
  +sec('收藏',res.f.map(f=>`<div class="w-hit" data-fv="${f.id}"><div class="w-eic">${I('star')}</div><div><div class="g" style="font-size:11px">${esc(f.src||'')} · ${esc(f.type||'')}</div><div>${hl(f.text,q)}</div></div></div>`).join(''))
  +sec('文件',res.fi.map(f=>`<div class="w-hit" data-fi="${f.id}"><div class="w-eic">${I('fileh')}</div><div><b>${hl(f.name,q)}</b><div class="g" style="font-size:11px">${esc(f.size||'')} · ${fmtFull(f.ts)}</div></div></div>`).join(''))||'<div class="empty"><div class="ns">没有找到相关内容。</div></div>')}<div class="lend"></div></div>`;
 bindHead(E);const qi=$('[data-q]',E);qi.oninput=()=>{q=qi.value.trim();const pos=qi.selectionStart;p.lr();const n=$('[data-q]',E);n.focus();n.setSelectionRange(pos,pos)};if(!q0&&!q)setTimeout(()=>qi.focus(),350);
 $$('[data-ty]',E).forEach(x=>x.onclick=()=>{ty=x.dataset.ty;p.lr()});$('[data-da]',E).onchange=e=>{da=e.target.value;p.lr()};
 $$('[data-c]',E).forEach(x=>x.onclick=()=>openContact(x.dataset.c));$$('[data-g]',E).forEach(x=>x.onclick=()=>openChat(x.dataset.g));$$('[data-cm]',E).forEach(x=>x.onclick=()=>openChat(x.dataset.cm,x.dataset.mid));
 $$('[data-fv]',E).forEach(x=>x.onclick=()=>openFavs());$$('[data-fi]',E).forEach(x=>x.onclick=()=>openFile(x.dataset.fi))})}
/* groups */
function openGroups(){wxPage('groups','群聊',()=>{const gs=S.contacts.filter(c=>isGroup(c)&&!c.deleted);return `${gs.length?`<div class="lst" style="margin:0 -24px">${gs.map(g=>`<div class="li" data-g="${g.id}">${wav(g,'av')}<div class="tx"><b>${esc(dn(g))}</b><span>${g.dissolved?'已解散':g.left?'已退出':gMembers(g).length+1+' 人'}${g.notice?' · '+esc(g.notice):''}</span></div></div>`).join('')}</div>`:'<div class="empty"><div class="ns">还没有群聊。</div></div>'}<div class="btn d" style="margin-top:20px" data-n>发起群聊</div>`},E=>{on(E,'[data-n]',()=>newGroup());$$('[data-g]',E).forEach(r=>r.onclick=()=>openChat(r.dataset.g))})}
function newGroup(pre){const fs=friends().filter(c=>!c.blocked);if(!fs.length){toast('先添加好友，才能发起群聊');return}
 pickMany('选择群成员（CHAR 不会自动加入群）',fs,pre||[],ids=>{if(!ids.length){toast('至少选 1 个好友');return}const now=Date.now();const name=ids.slice(0,3).map(id=>dn(C(id))).join('、')+(ids.length>3?'…':'');
  const g={id:'g'+uid(),name,mono:'群',kind:'group',members:ids.map(id=>({id,role:'member',gnick:'',remark:'',mute:false})),owner:'me',admins:[],notice:'',intro:'',joinVerify:false,invite:'all',myNick:'',gmute:false,dissolved:false,left:false,created:now,updated:now,pinned:false,muted:false,star:false,line:''};
  S.contacts.push(g);S.chats[g.id]=[];addMsg(g.id,{from:'sys',text:'你邀请 '+ids.map(id=>dn(C(id))).join('、')+' 加入了群聊'});save();refreshAll();openChat(g.id)},{okT:'创建群聊',min:1})}
function gRole(g,id){return id==='me'?(g.owner==='me'?'owner':(g.admins||[]).includes('me')?'admin':'member'):((g.members||[]).find(m=>m.id===id)||{}).role}
function openGroupInfo(gid){lifePush((E,p)=>{const g=C(gid);if(!g)return;const ms=gMembers(g);const own=g.owner==='me';const adm=own||(g.admins||[]).includes('me');const tg=(k,v)=>`<div class="tog ${v?'on':''}" data-t="${k}"></div>`;const dead=g.dissolved||g.left;
 E.innerHTML=subHead('group info · '+(ms.length+1))+`<div class="scroll lsc" data-sc><div class="w-gm"><div data-me>${mono(meMono(),'')}<span>${esc(g.myNick||S.me.name)}</span><em>${own?'群主':adm?'管理员':''}</em></div>${ms.map(m=>`<div data-mm="${m.id}">${mono(m.c,'')}<span>${esc(m.gnick||dn(m.c))}</span><em>${m.role==='owner'?'群主':m.role==='admin'?'管理员':m.mute?'禁言':''}</em></div>`).join('')}${dead?'':`<div data-inv><i>${I('plus')}</i><span>邀请</span></div>${adm?`<div data-rm><i>${I('minus')}</i><span>移除</span></div>`:''}`}</div>
 <div class="pad24"><div class="kv" data-a="name"><span>群聊名称</span><span>${esc(g.name)}</span></div><div class="kv" data-a="ava"><span>群头像</span><span>${wav(g,'',"width:28px;height:28px")}</span></div>
 <div class="kv" data-a="notice"><span>群公告</span><span>${esc(g.notice||'未设置')}</span></div><div class="kv" data-a="intro"><span>群介绍</span><span>${esc(g.intro||'未设置')}</span></div><div class="kv" data-a="mynick"><span>我在本群的昵称</span><span>${esc(g.myNick||S.me.name)}</span></div>
 <div class="kv" data-a="search"><span>查找聊天记录</span><span>›</span></div><div class="kv" data-a="mem"><span>群成员</span><span>${ms.length+1} 人 ›</span></div>
 <div class="kv"><span>消息免打扰</span>${tg('muted',g.muted)}</div><div class="kv"><span>置顶聊天</span>${tg('pinned',g.pinned)}</div>${adm?`<div class="kv"><span>全员禁言（成员不能被点名回复）</span>${tg('gmute',g.gmute)}</div><div class="kv"><span>进群需验证</span>${tg('joinVerify',g.joinVerify)}</div><div class="kv" data-a="invp"><span>邀请权限</span><span>${g.invite==='all'?'所有人可邀请':'仅群主和管理员'}</span></div>`:''}
 </div>${dead?'':wbChatSec(gid)}<div class="pad24"><div class="kv" data-a="bg"><span>设置当前聊天背景</span><span>›</span></div><div class="kv" data-a="exp"><span>导出聊天记录</span><span>›</span></div><div class="kv" data-a="clear"><span>清空聊天记录</span><span>›</span></div><div class="kv" data-a="rep"><span>投诉（模拟）</span><span>›</span></div>
 ${dead?`<div class="kv" data-a="del"><span style="color:#c0392b">删除群聊</span><span></span></div>`:`<div class="kv" data-a="leave"><span style="color:#c0392b">退出群聊</span><span></span></div>${own?`<div class="kv" data-a="dis"><span style="color:#c0392b">解散群聊</span><span></span></div>`:''}`}</div><div class="lend"></div></div>`;
 bindHead(E);if(!dead)wbChatBind(E,gid,p);$$('[data-t]',E).forEach(t=>t.onclick=()=>{g[t.dataset.t]=!g[t.dataset.t];if(t.dataset.t==='gmute')addMsg(gid,{from:'sys',text:g.gmute?'群主开启了全员禁言':'群主关闭了全员禁言'});save();refreshAll();p.lr()});
 const sys=t=>addMsg(gid,{from:'sys',text:t});
 $$('[data-mm]',E).forEach(d=>d.onclick=()=>memberSheet(gid,d.dataset.mm,p));on(E,'[data-me]',openMyCard);
 on(E,'[data-inv]',()=>{if(!adm&&g.invite!=='all'){toast('仅群主和管理员可以邀请');return}const cand=friends().filter(c=>!c.blocked&&!(g.members||[]).some(m=>m.id===c.id));if(!cand.length){toast('没有可以邀请的好友');return}
  pickMany('邀请好友进群',cand,[],ids=>{if(!ids.length)return;if(g.joinVerify&&!adm){toast('已发送进群申请，等待群主确认（模拟）');ids.forEach(id=>g.members.push({id,role:'member',gnick:'',remark:'',mute:false}));sys('你邀请 '+ids.map(id=>dn(C(id))).join('、')+' 加入了群聊（已通过验证 · 模拟）')}else{ids.forEach(id=>g.members.push({id,role:'member',gnick:'',remark:'',mute:false}));sys('你邀请 '+ids.map(id=>dn(C(id))).join('、')+' 加入了群聊')}save();p.lr()},{okT:'邀请'})});
 on(E,'[data-rm]',()=>pickMany('移除群成员',ms.filter(m=>m.role!=='owner').map(m=>m.c),[],ids=>{if(!ids.length)return;g.members=g.members.filter(m=>!ids.includes(m.id));sys('你将 '+ids.map(id=>dn(C(id))).join('、')+' 移出了群聊');save();p.lr()},{okT:'移除'}));
 const ef=(k,label,area)=>form({cap:'group',title:label,fields:[{k:'v',label,val:g[k],type:area?'area':'text',rows:4}],onok:v=>{if(k!=='myNick'&&!adm&&k!=='myNick'){toast('只有群主和管理员可以修改');return false}if(k==='name'&&!v.v){toast('群名不能为空');return false}g[k]=v.v;if(k==='name')sys('你修改群名为「'+v.v+'」');if(k==='notice'&&v.v){sys('你发布了群公告：'+v.v);wxSend(gid,{type:'text',text:'@所有人 '+v.v,at:['all'],notice:1})}save();refreshAll();p.lr()}});
 $$('[data-a]',E).forEach(r=>r.onclick=()=>({name:()=>ef('name','群聊名称'),ava:()=>toast('群头像由成员头像自动组成'),notice:()=>ef('notice','群公告',1),intro:()=>ef('intro','群介绍',1),mynick:()=>ef('myNick','我在本群的昵称'),search:()=>chatSearch(gid),mem:()=>groupMembers(gid),
  invp:()=>{g.invite=g.invite==='all'?'admin':'all';save();p.lr()},bg:()=>bgPicker(gid),exp:()=>exportChat(gid),clear:()=>confirmSheet('clear','清空群聊记录？','','清空',()=>clearChat(gid)),rep:()=>reportSheet(dn(g)),
  leave:()=>confirmSheet('leave','退出「'+dn(g)+'」？','退出后不会再收到群消息。','退出',()=>{if(own&&ms.length){ms[0].role='owner';g.owner=ms[0].id}g.left=true;sys('你退出了群聊');save();refreshAll();p.lr()}),
  dis:()=>confirmSheet('dissolve','解散「'+dn(g)+'」？','所有成员都会被移出，群聊记录保留在本机。','解散',()=>{g.dissolved=true;sys('群主已解散该群聊');save();refreshAll();p.lr()}),
  del:()=>confirmSheet('delete','删除该群聊？','聊天记录也会删除。','删除',()=>{clearChat(gid,true);g.deleted=true;save();while(stack.length)pop();refreshAll()})}[r.dataset.a]()))})}
function memberSheet(gid,mid,p){const g=C(gid);const m=(g.members||[]).find(x=>x.id===mid);const c=C(mid);if(!m||!c)return;const own=g.owner==='me';const adm=own||(g.admins||[]).includes('me');const sys=t=>addMsg(gid,{from:'sys',text:t});
 const L=[{t:'查看资料',ic:'user',fn:()=>openContact(mid)},{t:'让 TA 在群里回复',ic:'chat',fn:()=>{wxReply(gid,mid)}},{t:'设置群昵称',ic:'edit',fn:()=>form({cap:'group nickname',title:dn(c)+' 的群昵称',fields:[{k:'v',label:'群昵称',val:m.gnick}],onok:v=>{m.gnick=str(v.v,16);save();p.lr()}})},{t:'设置群内备注',ic:'tagl',fn:()=>form({cap:'remark',title:'群内备注',fields:[{k:'v',label:'备注',val:m.remark}],onok:v=>{m.remark=str(v.v,16);save();p.lr()}})}];
 if(own)L.push({t:m.role==='admin'?'取消管理员':'设为管理员',ic:'shield',fn:()=>{m.role=m.role==='admin'?'member':'admin';sys((m.role==='admin'?'你将 '+dn(c)+' 设为管理员':'你取消了 '+dn(c)+' 的管理员'));save();p.lr()}},{t:'转让群主',ic:'key',fn:()=>{m.role='owner';g.owner=mid;sys('你已将群主转让给 '+dn(c));save();p.lr()}});
 if(adm&&m.role!=='owner')L.push({t:m.mute?'解除禁言':'禁言',ic:'mute',fn:()=>{m.mute=!m.mute;sys(m.mute?dn(c)+' 已被禁言':dn(c)+' 已解除禁言');save();p.lr()}},{t:'移出群聊',ic:'x',dz:true,fn:()=>{g.members=g.members.filter(x=>x!==m);sys('你将 '+dn(c)+' 移出了群聊');save();p.lr()}});
 L.push({t:'投诉（模拟）',ic:'flag',fn:()=>reportSheet(dn(c))});actions(L,dn(c)+' · '+({owner:'群主',admin:'管理员',member:'成员'}[m.role]))}
function groupMembers(gid){let q='';lifePush((E,p)=>{const g=C(gid);const ms=gMembers(g).filter(m=>!q||(dn(m.c)+m.gnick+m.remark).includes(q));
 E.innerHTML=subHead('members')+`<div class="search" style="margin:4px 24px 6px">${I('search')}<input placeholder="搜索群成员" data-q value="${esc(q)}"></div><div class="scroll lsc" data-sc><div class="lst"><div class="li">${mono(meMono(),'av')}<div class="tx"><b>${esc(g.myNick||S.me.name)}（我）</b><span>${g.owner==='me'?'群主':(g.admins||[]).includes('me')?'管理员':'成员'}</span></div></div>${ms.map(m=>`<div class="li" data-m="${m.id}">${mono(m.c,'av')}<div class="tx"><b>${esc(m.gnick||dn(m.c))}${m.remark?' · '+esc(m.remark):''}</b><span>${{owner:'群主',admin:'管理员',member:'成员'}[m.role]}${m.mute?' · 禁言中':''}${m.c.blocked?' · 黑名单':''}</span></div></div>`).join('')}</div><div class="lend"></div></div>`;
 bindHead(E);const qi=$('[data-q]',E);qi.onchange=()=>{q=qi.value.trim();p.lr()};$$('[data-m]',E).forEach(d=>d.onclick=()=>memberSheet(gid,d.dataset.m,p))})}

/* ============ ZOLIE WECHAT · 朋友圈 ============ */
const MV={tab:'fr',n:10,user:null};
function momNorm(){(S.L.moments||[]).forEach(m=>{if(!m.vis)m.vis='all';if(!m.at)m.at=[];if(!m.topics)m.topics=[];m.likes=m.likes||[];m.rl=m.rl||{};m.comments=(m.comments||[]).map(c=>{if(!c.id)c.id=uid();if(!c.wid){c.wid=c.who===S.me.name?'me':((roleBy(c.who)||{}).id||'')}if(!c.ts)c.ts=m.ts+1;return c})})}
function momVisible(m){if(m.who==='me')return true;const c=C(m.who);if(!c||c.deleted||c.blocked)return false;if(c.perm&&(c.perm.chatOnly||c.perm.hideTheirs))return false;return true}
function momLikes(m){const s=[...(m.likes||[])];Object.values(m.rl||{}).forEach(a=>a.forEach(n=>{if(!s.includes(n))s.push(n)}));if(m.liked)s.push(S.me.name);return s}
function momFeed(){momNorm();let a=(S.L.moments||[]).filter(m=>!m.sched&&momVisible(m));const t=MV.user?'user':MV.tab;
 if(t==='user')a=a.filter(m=>m.who===MV.user);else if(t==='care')a=a.filter(m=>m.who!=='me'&&C(m.who)&&C(m.who).care);else if(t==='mine')a=a.filter(m=>m.who==='me');
 if(t==='fr')a=a.slice().sort((x,y)=>(y.top?1:0)-(x.top?1:0)||y.ts-x.ts);else a=a.slice().sort((x,y)=>y.ts-x.ts);
 const r=WXS().momRange;if(t==='user'&&MV.user==='me'){}return a}
function richText(t){return esc(t).replace(/#([^\s#]{1,20})/g,'<u class="w-at">#$1</u>').replace(/@([^\s@]{1,16})/g,'<u class="w-at">@$1</u>')}
function momItem(m){const me=S.me.name;const likes=momLikes(m);const cm=(m.comments||[]).slice().sort((a,b)=>(b.id===m.pinC?1:0)-(a.id===m.pinC?1:0)||a.ts-b.ts);const pics=(m.pics||[]).slice(0,9);const author=m.who==='me'?meMono():(C(m.who)||{name:'?'});
 const reps=Object.keys(m.rl||{}).concat(cm.filter(c=>c.rid).map(c=>c.rid)).filter((v,i,a)=>a.indexOf(v)===i&&S.wx.mrep&&S.wx.mrep[v]);
 return `<div class="post w-post" data-id="${m.id}">${mono(author,'pav')}<div class="pb"><b class="pn">${esc(m.who==='me'?me:dn(author))}</b>${m.text?`<div class="px">${richText(m.text)}</div>`:''}
 ${m.video?`<div class="w-pvid" data-vid>${I('play')}<span class="cap">视频</span></div>`:''}${pics.length?`<div class="pgr n${Math.min(pics.length,3)}">${pics.map(k=>`<div class="photo" data-pic="${esc(k)}" style="${bg(k)}"></div>`).join('')}</div>`:''}
 ${m.loc?`<div class="w-ploc">${I('place','width:12px;height:12px')} ${esc(m.loc)}</div>`:''}${m.at&&m.at.length?`<div class="w-ploc">提到了 ${esc(m.at.map(id=>dn(C(id))).join('、'))}</div>`:''}
 <div class="w-pt2"><span>${ago(m.ts)}${m.edited?' · 已编辑':''}${m.vis!=='all'?' · '+({friends:'朋友可见',me:'仅自己可见',sel:'部分可见',ex:'不给谁看'}[m.vis]||''):''}${m.top?' · 置顶':''}${m.rid?' · CHAR 生成':''}</span><span class="w-pm" data-pm>${I('more')}</span></div>
 ${m.rid&&S.wx.mrep&&S.wx.mrep[m.rid]?verBar(m.rid):''}
 ${likes.length||cm.length?`<div class="pc">${likes.length?`<div class="w-likes">${I('heart','width:12px;height:12px;vertical-align:-1px')} ${esc(likes.join('、'))}</div>`:''}${cm.map(c=>`<div class="w-cm" data-c="${c.id}"><b>${esc(c.who)}</b>${c.wid&&c.wid===m.who||c.who===me&&m.who==='me'?'<i class="w-tag">作者</i>':''}${c.id===m.pinC?'<i class="w-tag">置顶</i>':''}${c.to?` 回复 <b>${esc(c.to)}</b>`:''}：${esc(c.text)}</div>`).join('')}${reps.filter(r=>r!==m.rid).map(verBar).join('')}</div>`:''}
 ${busy['mx'+m.id]?'<div class="g" style="font-size:12px;margin-top:6px">正在生成互动…</div>':''}</div></div>`}
function verBar(rid){const R=S.wx.mrep[rid];if(!R)return '';return `<div class="w-rb w-mrb" data-mrid="${rid}"><span class="cap">${R.kind==='post'?'动态':R.kind==='reply'?'回复':'互动'}</span><span data-v="-1" class="${R.cur>0?'':'off'}">‹</span><b>${R.cur+1}/${R.vers.length}</b><span data-v="1" class="${R.cur<R.vers.length-1?'':'off'}">›</span><em data-rr>${busy['mr'+rid]?'重 Roll 中…':'重 Roll'}</em><em data-rd>删除</em></div>`}
function openMoments(arg){MV.n=10;MV.user=null;if(typeof arg==='string'&&arg.startsWith('user:')){MV.user=arg.slice(5);return lifePush(rMom)}momSchedTick();if($('#win').classList.contains('on'))return lifePush(rMom);return lifeOpen(rMom)}
function rMom(E,p){const feed=momFeed();const shown=feed.slice(0,MV.n);const un=S.wx.momNotes.filter(n=>!n.read).length;const user=MV.user;const uc=user&&user!=='me'?C(user):null;const cover=S.wx.cover;
 let h='',ld='';if(MV.tab==='mine'||user){shown.forEach(m=>{const d=new Date(m.ts);const k=d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate();if(k!==ld){h+=`<div class="w-mday"><b>${d.getDate()}</b><span>${d.getMonth()+1}月${d.getFullYear()!==new Date().getFullYear()?' '+d.getFullYear():''}</span></div>`;ld=k}h+=momItem(m)})}else h=shown.map(momItem).join('');
 const rgt=`<div class="ib w-rel" data-mn>${I('bell')}${un?`<span class="w-dot" style="display:block">${un}</span>`:''}</div><div class="ib" data-gen>${I('spark')}</div><div class="ib" data-post>${I('camera')}</div>`;E.innerHTML=(user?subHead(uc?esc(dn(uc))+' 的朋友圈':'我的朋友圈',`<div class="ib" data-post>${I('camera')}</div>`):!p.root?subHead('moments · 朋友圈',rgt):appHead('moments','朋友圈',`<div class="ib w-rel" data-mn>${I('bell')}${un?`<span class="w-dot" style="display:block">${un}</span>`:''}</div><div class="ib" data-gen>${I('spark')}</div><div class="ib" data-post>${I('camera')}</div>`))+`<div class="scroll lsc" data-sc data-msc>
 <div class="w-ptr" data-ptr>下拉刷新</div>
 <div class="w-cover" data-cover style="${user&&uc?'':cover?bg(cover):''}"><div class="w-cvn"><b>${esc(uc?dn(uc):S.me.name)}</b>${mono(uc||meMono(),'',"width:58px;height:58px;font-size:22px;border:3px solid #fff")}</div>${uc&&uc.line?`<div class="w-cvs">${esc(uc.line)}</div>`:''}${!user&&!cover?'<span class="cap w-cvh">轻点设置封面</span>':''}</div>
 ${user?'':`<div class="chips">${[['fr','朋友'],['new','最新'],['care','特别关心'],['mine','我的']].map(t=>`<span class="chip ${MV.tab===t[0]?'on':''}" data-tab="${t[0]}">${t[1]}</span>`).join('')}${S.wx.momDraft?'<span class="chip" data-draft>草稿 1</span>':''}${S.L.moments.some(m=>m.sched)?`<span class="chip" data-sch>定时 ${S.L.moments.filter(m=>m.sched).length}</span>`:''}</div>`}
 ${h||(user&&uc&&uc.perm&&(uc.perm.chatOnly||uc.perm.hideTheirs)?'<div class="empty"><div class="ns">你设置了不看 TA 的朋友圈。</div></div>':`<div class="empty le"><div class="cap">moments</div><div class="ns">这里还很安静。</div><div class="lebt"><div class="btn o s" data-post2>发一条</div>${friends().length?'<div class="btn d s" data-gen2>让 CHAR 发朋友圈</div>':''}</div></div>`)}
 ${feed.length>MV.n?'<div class="w-more" data-lm>加载更多</div>':feed.length?'<div class="w-more g">—— 没有更多了 ——</div>':''}<div class="lend"></div></div>`;
 bindHead(E);const post=()=>momEditor();on(E,'[data-post]',()=>actions([{t:'发朋友圈',ic:'edit',fn:post},{t:'草稿箱',ic:'file',fn:momDraftOpen}],'朋友圈'));on(E,'[data-post2]',post);on(E,'[data-gen]',genMomPick);on(E,'[data-gen2]',genMomPick);on(E,'[data-mn]',openMomNotes);on(E,'[data-draft]',momDraftOpen);on(E,'[data-sch]',momSchedList);
 on(E,'[data-cover]',async()=>{if(user&&user!=='me')return;const f=await pickFile('image/*');if(!f)return;const old=S.wx.cover;S.wx.cover=await putImg(await fileToImg(f,1200));if(old)delImg(old);save();p.lr()});
 $$('[data-tab]',E).forEach(t=>t.onclick=()=>{MV.tab=t.dataset.tab;MV.n=10;p.lr()});on(E,'[data-lm]',()=>{MV.n+=10;p.lr()});
 const sc=$('[data-msc]',E);sc.addEventListener('scroll',()=>{if(sc.scrollTop+sc.clientHeight>sc.scrollHeight-40&&feed.length>MV.n){MV.n+=10;p.lr()}},{passive:true});
 let y0=null;sc.addEventListener('pointerdown',e=>{y0=sc.scrollTop<=0?e.clientY:null});sc.addEventListener('pointermove',e=>{if(y0==null)return;const d=e.clientY-y0;const pt=$('[data-ptr]',E);if(d>10){pt.style.height=Math.min(60,d/2)+'px';pt.textContent=d>110?'松开刷新':'下拉刷新'}});
 const end=e=>{if(y0==null)return;const d=(e.clientY||0)-y0;y0=null;const pt=$('[data-ptr]',E);if(d>110){pt.textContent='刷新中…';setTimeout(()=>{momSchedTick();MV.n=10;p.lr();toast('已是最新',1000)},500)}else pt.style.height='0'};sc.addEventListener('pointerup',end);sc.addEventListener('pointercancel',end);
 $$('.w-post',E).forEach(n=>{const m=S.L.moments.find(x=>x.id===n.dataset.id);if(!m)return;bindPost(n,m,p)});
 if(!user)S.wx.notes.forEach(x=>{if(x.cat==='post')x.read=true})}
function bindPost(n,m,p){$$('[data-pic]',n).forEach(x=>x.onclick=()=>picViewer(x.dataset.pic));
 on(n,'[data-vid]',async()=>{const u=await murl(m.video);if(!u){toast('视频文件不存在');return}const s=openSheet(`<div style="padding:0 16px"><video src="${u}" controls playsinline style="width:100%;max-height:60vh;border-radius:14px;background:#000"></video></div><div class="ft"><div class="btn o" data-x>关闭</div></div>`);$('[data-x]',s).onclick=closeSheet});
 on(n,'[data-pm]',()=>{const mine=m.who==='me';const L=[{t:m.liked?'取消赞':'赞',ic:'heart',fn:()=>{m.liked=!m.liked;save();p.lr()}},{t:'评论',ic:'cmt',fn:()=>momComment(m,null,p)},
   {t:'收藏',ic:'star',fn:()=>{S.favs.unshift({id:uid(),cid:m.who,text:m.text||'[朋友圈图片]',img:(m.pics||[])[0]||'',type:'朋友圈',ts:m.ts,saved:Date.now(),note:'',src:'朋友圈 · '+whoName(m.who),pid:m.id});save();toast('已收藏')}},
   {t:'转发给朋友',ic:'fwd2',fn:()=>pickMany('转发朋友圈给',sortSess(S.contacts.filter(c=>!c.deleted&&c.kind!=='help')),[],ids=>ids.forEach(id=>wxSend(id,{type:'moment',ref:m.id,text:m.text||'[图片]',author:whoName(m.who)})),{okT:'发送'})}];
  if(friends().length)L.push({t:'让 CHAR 点赞 / 评论',ic:'spark',fn:()=>momInteract(m,p)});
  if(m.rid&&S.wx.mrep[m.rid])L.push({t:'重 Roll 这条动态',ic:'refresh',fn:()=>momReroll(m.rid,p)});
  if(mine)L.push({t:m.top?'取消置顶':'置顶',ic:'pin',fn:()=>{m.top=!m.top;save();p.lr()}},{t:'编辑',ic:'edit',fn:()=>momEditor(m)},{t:'可见范围',ic:'eye',fn:()=>visSheet(m,()=>{save();p.lr()})});
  if(mine||m.rid)L.push({t:'删除',ic:'trash',dz:true,fn:()=>confirmSheet('delete','删除这条朋友圈？','','删除',()=>{S.L.moments=S.L.moments.filter(x=>x!==m);save();p.lr()})});actions(L,'朋友圈')});
 $$('[data-c]',n).forEach(x=>{const c=m.comments.find(y=>y.id===x.dataset.c);if(!c)return;x.onclick=()=>{if(c.wid==='me')return commentMenu(m,c,p);momComment(m,c,p)};longPress(x,()=>commentMenu(m,c,p))});
 $$('[data-mrid]',n).forEach(b=>{const rid=b.dataset.mrid;$$('[data-v]',b).forEach(v=>v.onclick=()=>momVer(rid,+v.dataset.v,p));on(b,'[data-rr]',()=>momReroll(rid,p));on(b,'[data-rd]',()=>momVerDel(rid,p))})}
function commentMenu(m,c,p){const mineC=c.wid==='me',minePost=m.who==='me';const L=[{t:'回复',ic:'cmt',fn:()=>momComment(m,c,p)},{t:'复制',ic:'copy',fn:()=>copyText(c.text)}];
 if(minePost)L.push({t:m.pinC===c.id?'取消置顶评论':'置顶评论',ic:'pin',fn:()=>{m.pinC=m.pinC===c.id?null:c.id;save();p.lr()}});
 if(mineC&&friends().length)L.push({t:'让 CHAR 回复这条评论',ic:'chat',fn:()=>momReplyTo(m,c,p)});
 if(c.rid&&S.wx.mrep[c.rid])L.push({t:'重 Roll',ic:'refresh',fn:()=>momReroll(c.rid,p)});
 if(mineC||minePost)L.push({t:'删除评论',ic:'trash',dz:true,fn:()=>{m.comments=m.comments.filter(x=>x!==c);save();p.lr()}});actions(L,c.who)}
function momComment(m,to,p){input1('comment',to?'回复 '+to.who:'写评论',to?'回复 '+to.who:'说点什么…','发送',t=>{m.comments.push({id:uid(),who:S.me.name,wid:'me',to:to?to.who:'',text:str(t,300),ts:Date.now()});save();p.lr()})}
function momNote(m,type,who,text){S.wx.momNotes.unshift({id:uid(),pid:m.id,type,who,text,ts:Date.now(),read:false});S.wx.momNotes=S.wx.momNotes.slice(0,200);wxNote(type==='like'?'like':type==='reply'?'reply':'comment',who+(type==='like'?' 赞了你的朋友圈':'：'+text),{pid:m.id})}
/* CHAR-generated moments content — only from buttons, rerollable */
function mrepNew(kind,pid,v){S.wx.mrep=S.wx.mrep||{};const rid='m'+uid();S.wx.mrep[rid]={kind,pid,cur:0,vers:[v]};return rid}
function applyMVer(rid){const R=S.wx.mrep[rid];const m=S.L.moments.find(x=>x.id===R.pid);if(!m)return;const v=R.vers[R.cur];
 if(R.kind==='post'){Object.assign(m,{text:v.text,pics:v.pics,loc:v.loc})}
 else{const idx=m.comments.findIndex(c=>c.rid===rid);const keep=m.comments.filter(c=>c.rid!==rid);const nc=(v.comments||[]).map((c,i)=>Object.assign({},c,{id:rid+'_'+R.cur+'_'+i,rid,ts:(R.ts||Date.now())+i}));keep.splice(idx<0?keep.length:idx,0,...nc);m.comments=keep;if(R.kind==='ix')m.rl[rid]=v.likes||[]}}
async function genMomVer(R){const m=S.L.moments.find(x=>x.id===R.pid);if(!m)return null;
 if(R.kind==='post'){const c=C(m.who);const j=await gen('mr'+R.pid,`请以「${c.name}」的身份写一条朋友圈（人设：${str(c.persona,200)}）。返回 JSON：{"text":"正文，口语 1-3 句，可带 #话题","pics":["配图名" 0-3 个],"loc":"地点，可空"}`,{quiet:true,max:400,needRoles:false});if(!j||!j.text)return null;return{text:str(j.text,300),pics:(Array.isArray(j.pics)?j.pics:[]).slice(0,4).map((x,k)=>bpic(x,j.text+k)),loc:str(j.loc,20)}}
 if(R.kind==='ix'){const who=R.who.map(id=>C(id)).filter(Boolean);const j=await gen('mx'+R.pid,`${whoName(m.who)} 发了一条朋友圈：「${m.text||'（只有照片）'}」${(m.pics||[]).length?'，配了 '+m.pics.length+' 张照片（'+m.pics.map(k=>PICS[String(k).replace('b:','')]||'照片').join('、')+'）':''}${m.loc?'，位置：'+m.loc:''}。现有评论：${m.comments.filter(c=>c.rid!==R.rid).map(c=>c.who+'：'+c.text).join(' / ')||'无'}。请只让这些角色互动：${who.map(c=>c.name).join('、')}（各自按人设决定点不点赞、评不评论，评论口语简短，可以互相回复）。返回 JSON：{"likes":["角色名"],"comments":[{"who":"角色名","to":"回复对象名字，可空","text":"评论"}]}`,{quiet:true,max:600,needRoles:false});if(!j)return null;
  const ok=n=>who.find(c=>c.name===n||dn(c)===n);return{likes:(Array.isArray(j.likes)?j.likes:[]).map(n=>ok(n)).filter(Boolean).map(c=>c.name).filter((v,i,a)=>a.indexOf(v)===i),comments:(Array.isArray(j.comments)?j.comments:[]).map(c=>{const r=ok(c&&c.who);return r&&c.text?{who:r.name,wid:r.id,to:str(c.to,16),text:str(c.text,140)}:null}).filter(Boolean).slice(0,8)}}
 if(R.kind==='reply'){const a=C(R.who[0]);const t=R.to;const j=await gen('mx'+R.pid,`朋友圈：${whoName(m.who)} 发的「${m.text}」。${S.me.name} 在评论里说：「${t.text}」${t.to?'（回复 '+t.to+'）':''}。请以「${a.name}」的身份回复这条评论（人设：${str(a.persona,160)}）。返回 JSON：{"text":"回复，口语、简短"}`,{quiet:true,max:300,needRoles:false});if(!j||!j.text)return null;return{comments:[{who:a.name,wid:a.id,to:S.me.name,text:str(j.text,140)}]}}}
async function momRun(R,rid,p,isNew){busy['mr'+rid]=1;p&&p.lr();try{const v=await genMomVer(R);if(!v){if(isNew)delete S.wx.mrep[rid];return false}
  if(isNew){R.vers=[v];R.cur=0}else{R.vers.push(v);R.cur=R.vers.length-1}const m=S.L.moments.find(x=>x.id===R.pid);applyMVer(rid);
  if(m&&m.who==='me'&&R.kind!=='post'){(v.likes||[]).forEach(n=>momNote(m,'like',n,''));(v.comments||[]).forEach(c=>momNote(m,R.kind==='reply'?'reply':'comment',c.who,c.text))}
  save();return true}finally{delete busy['mr'+rid];refreshLife()}}
function momInteract(m,p){const fs=friends().filter(c=>!c.blocked&&!(c.perm&&(c.perm.chatOnly||(m.who==='me'&&c.perm.hideMine)))&&c.id!==m.who);if(!fs.length){toast('没有可以互动的好友（检查朋友权限）');return}if(!apiReady()){toast('请先连接 API');return}
 pickMany('让谁来点赞 / 评论',fs,[],ids=>{if(!ids.length)return;const rid=mrepNew('ix',m.id,{likes:[],comments:[]});const R=S.wx.mrep[rid];R.who=ids;R.rid=rid;R.ts=Date.now();m.rl[rid]=[];p.lr();momRun(R,rid,p,true).then(ok=>{if(!ok){delete m.rl[rid]}p.lr()})},{okT:'生成互动',min:1})}
function momReplyTo(m,c,p){let fs=friends().filter(x=>!x.blocked);const auth=m.who!=='me'&&C(m.who);const go=id=>{if(!apiReady()){toast('请先连接 API');return}const rid=mrepNew('reply',m.id,{comments:[]});const R=S.wx.mrep[rid];R.who=[id];R.to={text:c.text,to:c.to};R.rid=rid;R.ts=Date.now();momRun(R,rid,p,true)};
 if(auth&&fs.includes(auth))actions([{t:'让 '+dn(auth)+'（作者）回复',ic:'chat',fn:()=>go(auth.id)},{t:'选择其他人',ic:'user',fn:()=>pickMany('谁来回复',fs,[],ids=>ids[0]&&go(ids[0]),{single:true})}]);else pickMany('谁来回复',fs,[],ids=>ids[0]&&go(ids[0]),{single:true,okT:'回复'})}
function momReroll(rid,p){const R=S.wx.mrep[rid];if(!R||busy['mr'+rid])return;if(!apiReady()){toast('请先连接 API');return}momRun(R,rid,p,false).then(ok=>{if(ok)toast('已重 Roll · 第 '+R.vers.length+' 版',1200);else toast('重 Roll 失败')})}
function momVer(rid,d,p){const R=S.wx.mrep[rid];const n=R.cur+d;if(n<0||n>=R.vers.length)return;R.cur=n;applyMVer(rid);save();p.lr()}
function momVerDel(rid,p){const R=S.wx.mrep[rid];const m=S.L.moments.find(x=>x.id===R.pid);R.vers.splice(R.cur,1);if(!R.vers.length){if(R.kind==='post'&&m)S.L.moments=S.L.moments.filter(x=>x!==m);else if(m){m.comments=m.comments.filter(c=>c.rid!==rid);delete m.rl[rid]}delete S.wx.mrep[rid];save();p.lr();return}R.cur=Math.min(R.cur,R.vers.length-1);applyMVer(rid);save();p.lr()}
function genMomPick(){const fs=friends().filter(c=>!c.blocked);if(!fs.length){toast('先添加好友');return}if(!apiReady()){toast('请先连接 API');return}
 pickMany('让谁发朋友圈（各发一条）',fs,[],async ids=>{for(const id of ids){const c=C(id);const m={id:uid(),who:id,text:'',pics:[],loc:'',ts:Date.now(),likes:[],liked:false,comments:[],vis:'all',at:[],topics:[],rl:{}};S.L.moments.unshift(m);const rid=mrepNew('post',m.id,{});m.rid=rid;const ok=await momRun(S.wx.mrep[rid],rid,null,true);if(!ok){S.L.moments=S.L.moments.filter(x=>x!==m);delete m.rid}else wxNote('post',dn(c)+' 发了一条朋友圈',{pid:m.id})}save();refreshLife()},{okT:'生成',min:1})}
/* editor: text, pics, video, location, @, topics, visibility, drafts, schedule */
function visSheet(o,done){const opts=[['all','公开','所有朋友可见'],['friends','朋友可见','仅好友'],['me','仅自己可见','私密'],['sel','部分可见','选中的朋友可见'],['ex','不给谁看','选中的朋友不可见']];
 actions(opts.map(x=>({t:(o.vis===x[0]?'✓ ':'')+x[1]+' · '+x[2],ic:'eye',fn:()=>{o.vis=x[0];if(x[0]==='sel'||x[0]==='ex')pickMany(x[1],friends(),o.visIds||[],ids=>{o.visIds=ids;done&&done()});else done&&done()}})),'谁可以看')}
function momEditor(edit,draft){const d=edit?{text:edit.text,pics:(edit.pics||[]).slice(),loc:edit.loc,at:(edit.at||[]).slice(),vis:edit.vis||'all',visIds:edit.visIds||[],video:edit.video||'',topics:edit.topics||[]}:(draft||{text:'',pics:[],loc:'',at:[],vis:'all',visIds:[],video:'',topics:[],sched:''});let done=false;
 const s=openSheet(`<div class="sh"><div class="cap">${edit?'edit moment':'new moment'}</div><div class="ns">${edit?'编辑朋友圈':'发朋友圈'}</div></div><div class="sc pad24"><div class="fld"><textarea data-t rows="4" placeholder="这一刻的想法… 可以用 #话题 和 @朋友">${esc(d.text)}</textarea></div><div class="pick" data-pk></div><div class="w-opts" data-op></div></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>${edit?'保存':'发表'}</div></div>`,{onclose:()=>{if(done||edit)return;d.text=$('[data-t]',s).value;if(d.text.trim()||d.pics.length||d.video){S.wx.momDraft=JSON.parse(JSON.stringify(d));save();toast('已存为草稿',1200);refreshLife()}}});
 const paint=()=>{$('[data-pk]',s).innerHTML=d.pics.map((k,i)=>`<div class="photo" style="${bg(k)}" data-i="${i}"></div>`).join('')+(d.video?`<div class="photo w-vth" data-vx>${I('play')}<span>视频 · 点击移除</span></div>`:'')+(d.pics.length<9&&!d.video?`<div class="add" data-add>${I('plus','stroke:#bbb')}</div>`:'');
  $('[data-op]',s).innerHTML=[['loc','place','所在位置',d.loc||''],['at','at','提醒谁看',d.at.map(id=>dn(C(id))).join('、')],['tp','hash','话题',d.topics.map(t=>'#'+t).join(' ')],['vis','eye','谁可以看',{all:'公开',friends:'朋友可见',me:'仅自己可见',sel:'部分可见',ex:'不给谁看'}[d.vis]],...(edit?[]:[['sch','clock','定时发表',d.sched?d.sched.replace('T',' '):'']])].map(o=>`<div class="kv" data-o="${o[0]}"><span>${I(o[1],'width:15px;height:15px;vertical-align:-3px')} ${o[2]}</span><span>${esc(o[3]||'')} ›</span></div>`).join('');
  on(s,'[data-add]',()=>actions([{t:'从手机相册选择照片',ic:'img',fn:async()=>{const f=await pickFile('image/*');if(!f)return;d.pics.push(await putImg(await fileToImg(f,1200)));paint()}},{t:'从 zolie 相册 / 内置风景选择',ic:'album',fn:()=>pickAlbum(k=>{d.pics.push(k);paint()})},...(d.pics.length?[]:[{t:'上传视频',ic:'video',fn:async()=>{const f=await pickFile('video/*');if(!f)return;if(f.size>60*1048576){toast('视频太大（60MB 以内）');return}const k='mv'+uid();const ok=await VDB.put(k,f);if(!ok){toast('保存视频失败');return}d.video=k;paint()}}])],'添加'));
  on(s,'[data-vx]',()=>{d.video='';paint()});$$('[data-i]',s).forEach(x=>x.onclick=()=>actions([{t:'前移',ic:'up',fn:()=>{const i=+x.dataset.i;if(i>0){[d.pics[i-1],d.pics[i]]=[d.pics[i],d.pics[i-1]];paint()}}},{t:'移除',ic:'trash',dz:true,fn:()=>{d.pics.splice(+x.dataset.i,1);paint()}}]));
  $$('[data-o]',s).forEach(r=>r.onclick=()=>({loc:()=>form({cap:'location',title:'所在位置',fields:[{k:'v',label:'地点',val:d.loc,ph:'比如：海边'}],onok:v=>{d.loc=str(v.v,20);paint()}}),at:()=>pickMany('提醒谁看',friends(),d.at,ids=>{d.at=ids;paint()}),
   tp:()=>form({cap:'topics',title:'话题',fields:[{k:'v',label:'用空格分隔',val:d.topics.join(' '),ph:'日常 冬天'}],onok:v=>{d.topics=v.v.split(/[\s#,，]+/).filter(Boolean).slice(0,5);paint()}}),vis:()=>visSheet(d,paint),
   sch:()=>form({cap:'schedule',title:'定时发表',fields:[{k:'v',label:'发表时间',type:'datetime-local',val:d.sched}],okT:'确定',onok:v=>{if(v.v&&new Date(v.v).getTime()<Date.now()+60e3){toast('请选择至少 1 分钟之后');return false}d.sched=v.v;paint()}})}[r.dataset.o]()))};paint();
 $('[data-x]',s).onclick=closeSheet;
 $('[data-ok]',s).onclick=()=>{d.text=$('[data-t]',s).value.trim();if(!d.text&&!d.pics.length&&!d.video){toast('写点什么，或者放一张照片');return}(d.text.match(/#([^\s#]{1,20})/g)||[]).forEach(t=>{t=t.slice(1);if(!d.topics.includes(t))d.topics.push(t)});done=true;
  if(edit){Object.assign(edit,{text:d.text,pics:d.pics,loc:d.loc,at:d.at,vis:d.vis,visIds:d.visIds,video:d.video,topics:d.topics,edited:Date.now()});save();closeSheet();refreshLife();toast('已保存');return}
  const m={id:uid(),who:'me',text:d.text,pics:d.pics.slice(),video:d.video,loc:d.loc,at:d.at,topics:d.topics,vis:d.vis,visIds:d.visIds,ts:Date.now(),likes:[],liked:false,comments:[],rl:{}};
  if(d.sched){m.sched=new Date(d.sched).getTime();m.ts=m.sched}S.L.moments.unshift(m);if(!m.sched)d.pics.forEach(k=>{if(!String(k).startsWith('b:'))addPhoto(k,'me','moments',d.text)});if(draft)S.wx.momDraft=null;
  save();closeSheet();refreshLife();toast(m.sched?'已定时，'+fmtFull(m.sched)+' 发表':'已发表')}}
function momDraftOpen(){if(!S.wx.momDraft){toast('草稿箱是空的');return}const d=S.wx.momDraft;actions([{t:'继续编辑：'+(d.text||'[图片]').slice(0,16),ic:'edit',fn:()=>momEditor(null,d)},{t:'删除草稿',ic:'trash',dz:true,fn:()=>{S.wx.momDraft=null;save();refreshLife()}}],'草稿箱')}
function momSchedList(){const a=S.L.moments.filter(m=>m.sched);actions(a.map(m=>({t:fmtFull(m.sched)+' · '+(m.text||'[图片]').slice(0,12),ic:'clock',fn:()=>actions([{t:'立即发表',ic:'send',fn:()=>{delete m.sched;m.ts=Date.now();save();refreshLife()}},{t:'取消定时并删除',ic:'trash',dz:true,fn:()=>{S.L.moments=S.L.moments.filter(x=>x!==m);save();refreshLife()}}])})),'定时发表')}
function momSchedTick(){let ch=false;(S.L.moments||[]).forEach(m=>{if(m.sched&&m.sched<=Date.now()){delete m.sched;ch=true;wxNote('sys','你的定时朋友圈已发表',{pid:m.id})}});if(ch){save();refreshLife()}}
setInterval(()=>{try{if(S&&S.L)momSchedTick()}catch(e){}},30000);
function openMomentById(id){const m=(S.L.moments||[]).find(x=>x.id===id);if(!m){toast('这条朋友圈已不存在');return}lifePush((E,p)=>{E.innerHTML=subHead('moment')+`<div class="scroll lsc" data-sc>${momItem(m)}<div class="lend"></div></div>`;bindHead(E);bindPost($('.w-post',E),m,p)})}
function openMomNotes(){lifePush((E,p)=>{const a=S.wx.momNotes;E.innerHTML=subHead('moments · alerts',a.length?'<div class="btn o s" data-clr>清空</div>':'')+`<div class="scroll lsc" data-sc>${a.length?a.map(n=>{const m=S.L.moments.find(x=>x.id===n.pid);return `<div class="w-hit" data-p="${n.pid}">${mono({name:n.who},'av')}<div style="flex:1"><b>${esc(n.who)}</b><div>${n.type==='like'?I('heart','width:13px;height:13px'):esc(n.text)}</div><div class="g" style="font-size:11px">${ago(n.ts)}</div></div>${m&&(m.pics||[])[0]?`<i class="w-nth" style="${bg(m.pics[0])}"></i>`:`<span class="g" style="font-size:12px;max-width:70px;overflow:hidden">${esc(m?(m.text||'').slice(0,10):'')}</span>`}</div>`}).join(''):'<div class="empty"><div class="ns">还没有朋友圈消息。</div></div>'}<div class="lend"></div></div>`;
 bindHead(E);a.forEach(n=>n.read=true);S.wx.notes.forEach(n=>{if(['like','comment','reply'].includes(n.cat))n.read=true});save();on(E,'[data-clr]',()=>{S.wx.momNotes=[];save();p.lr()});$$('[data-p]',E).forEach(x=>x.onclick=()=>openMomentById(x.dataset.p))})}
/* ============ 发现 ============ */
const MINIS=[{id:'calc',name:'计算器',ic:'calc',d:'简单四则运算'},{id:'acc',name:'记账本',ic:'wallet',d:'记录每一笔'},{id:'pomo',name:'番茄钟',ic:'alarm',d:'25 分钟专注'},{id:'coin',name:'抛硬币 · 骰子',ic:'dice',d:'帮你做决定'},{id:'days',name:'倒数日',ic:'cal',d:'重要的日子'},{id:'note',name:'便签',ic:'memo',d:'随手记'},{id:'conv',name:'单位换算',ic:'sort',d:'长度 重量 温度'},{id:'wea',name:'天气（模拟）',ic:'sun',d:'今天的温度'}];
function discItems(){return [['moments','朋友圈',()=>openMoments()],['video','视频号',()=>openVideo()],['scan','扫一扫',()=>openScan()],['look','看一看',()=>openKan()],['search','搜一搜',()=>openSou()],['near','附近的人（模拟）',()=>openNearby()],['place','附近动态（模拟）',()=>openNearFeed()],['game','游戏中心',()=>openGames()],['mini','小程序',()=>openMinis()],['pub','公众号',()=>openPubs()],['svc','服务',()=>openServices()]]}
function discGo(i){const it=discItems()[i];S.wx.discRecent=[it[1],...S.wx.discRecent.filter(x=>x!==it[1])].slice(0,6);save();it[2]()}
function wxDiscover(T){const its=discItems();const hid=S.wx.discHide||[];const un=S.wx.momNotes.filter(n=>!n.read).length;
 T.innerHTML=`<div>${SB()}</div><div class="ttl"><div><div class="cap" style="margin-bottom:6px">discover</div><h1>发现</h1></div><div class="tr w-tr"><div class="ib" data-gs>${I('search')}</div></div></div><div class="body scroll" style="padding-top:12px">
 ${S.wx.discRecent.length?`<div class="cap" style="padding:4px 24px 8px">最近使用</div><div class="chips" style="flex-wrap:wrap;padding-top:0">${S.wx.discRecent.map(n=>`<span class="chip" data-rn="${esc(n)}">${esc(n)}</span>`).join('')}</div>`:''}
 <div class="grp" style="margin-top:10px">${its.map((x,i)=>hid.includes(x[1])?'':`<div class="r" data-d="${i}">${I(x[0])}<span class="k">${x[1]}</span>${i===0&&un?`<span class="badge">${un}</span>`:''}${i===0&&!un&&S.L.moments.length?`<span class="v">${S.L.moments.filter(m=>m.who!=='me').length?'有新动态':''}</span>`:''}<svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div>`).join('')}</div><div style="height:30px"></div></div>`;
 $$('[data-d]',T).forEach(r=>r.onclick=()=>discGo(+r.dataset.d));$$('[data-rn]',T).forEach(c=>c.onclick=()=>{const i=its.findIndex(x=>x[1]===c.dataset.rn);if(i>=0)discGo(i)});on(T,'[data-gs]',()=>wxSearch(''))}
/* mini programs */
function openMinis(){let q='';lifePush((E,p)=>{const M=S.wx.mini;const f=x=>MINIS.find(m=>m.id===x);const row=m=>`<div class="w-mrow" data-m="${m.id}"><div class="w-mic">${I(m.ic)}</div><div class="tx"><b>${esc(m.name)}</b><span>${esc(m.d)}</span></div><span data-fv="${m.id}">${I('star',M.fav.includes(m.id)?'fill:#111':'')}</span><span data-ad="${m.id}" class="btn o s">${M.added.includes(m.id)?'移除':'添加'}</span></div>`;
 const list=q?MINIS.filter(m=>(m.name+m.d).includes(q)):null;
 E.innerHTML=subHead('mini programs')+`<div class="search" style="margin:4px 24px 6px">${I('search')}<input placeholder="搜索小程序" data-q value="${esc(q)}"></div><div class="scroll lsc" data-sc><div class="pad24">${list?list.map(row).join('')||'<div class="empty"><div class="ns">没有找到。</div></div>':`
 ${M.recent.length?`<div class="cap w-sec">最近使用</div><div class="w-mgrid">${M.recent.map(f).filter(Boolean).map(m=>`<div data-o="${m.id}"><span>${I(m.ic)}</span>${esc(m.name)}</div>`).join('')}</div>`:''}
 ${M.fav.length?`<div class="cap w-sec">我的收藏</div><div class="w-mgrid">${M.fav.map(f).filter(Boolean).map(m=>`<div data-o="${m.id}"><span>${I(m.ic)}</span>${esc(m.name)}</div>`).join('')}</div>`:''}
 <div class="cap w-sec">我的小程序</div><div class="w-mgrid">${M.added.map(f).filter(Boolean).map(m=>`<div data-o="${m.id}"><span>${I(m.ic)}</span>${esc(m.name)}</div>`).join('')||'<span class="g">还没有添加</span>'}</div>
 <div class="cap w-sec">全部小程序</div>${MINIS.map(row).join('')}`}</div><div class="lend"></div></div>`;
 bindHead(E);$('[data-q]',E).onchange=e=>{q=e.target.value.trim();p.lr()};$$('[data-o]',E).forEach(x=>x.onclick=()=>openMini(x.dataset.o));
 $$('[data-m]',E).forEach(x=>x.onclick=e=>{if(e.target.closest('[data-fv],[data-ad]'))return;openMini(x.dataset.m)});
 $$('[data-fv]',E).forEach(x=>x.onclick=()=>{const id=x.dataset.fv;M.fav=M.fav.includes(id)?M.fav.filter(y=>y!==id):[...M.fav,id];save();p.lr()});
 $$('[data-ad]',E).forEach(x=>x.onclick=()=>{const id=x.dataset.ad;M.added=M.added.includes(id)?M.added.filter(y=>y!==id):[...M.added,id];save();p.lr();toast(M.added.includes(id)?'已添加':'已移除',1000)})})}
function openMini(id){const m=MINIS.find(x=>x.id===id);if(!m){toast('小程序不存在');return}const M=S.wx.mini;M.recent=[id,...M.recent.filter(x=>x!==id)].slice(0,8);S.wx.ms=S.wx.ms||{};const D=S.wx.ms;save();
 lifePush((E,p)=>{E.innerHTML=subHead('mini program',`<div class="ib" data-sh>${I('share')}</div>`)+`<div class="scroll lsc" data-sc><div class="pad24"><div class="w-minih"><div class="w-mic">${I(m.ic)}</div><div><div class="ns" style="font-size:24px">${esc(m.name)}</div><div class="g" style="font-size:12px">${esc(m.d)} · zolie 小程序</div></div></div><div data-body></div></div><div class="lend"></div></div>`;bindHead(E);
  on(E,'[data-sh]',()=>pickMany('分享小程序给',sortSess(S.contacts.filter(c=>!c.deleted&&c.kind!=='help')),[],ids=>ids.forEach(cid=>wxSend(cid,{type:'mini',mk:id,title:m.name,ic:m.ic})),{okT:'发送'}));
  const B=$('[data-body]',E);MINI_R[id](B,D,p)})}
const MINI_R={
 calc(B,D){let ex='';const paint=()=>{let r='';try{r=ex&&/^[\d+\-*/().\s]+$/.test(ex)?String(Math.round(Function('"use strict";return ('+ex+')')()*1e8)/1e8):''}catch(e){r='…'}B.innerHTML=`<div class="w-calc"><div class="w-cs">${esc(ex||'0')}</div><div class="w-cr">${esc(r)}</div><div class="w-ckeys">${['C','(',')','/','7','8','9','*','4','5','6','-','1','2','3','+','0','.','⌫','='].map(k=>`<span data-k="${k}">${k==='*'?'×':k==='/'?'÷':k}</span>`).join('')}</div></div>`;
  $$('[data-k]',B).forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(k==='C')ex='';else if(k==='⌫')ex=ex.slice(0,-1);else if(k==='='){ex=r&&r!=='…'?r:ex}else ex+=k;paint()})};paint()},
 acc(B,D,p){D.acc=D.acc||[];const sum=D.acc.reduce((n,x)=>n+x.a,0);B.innerHTML=`<div class="w-ctx"><div><b>¥${money(sum)}</b><span>结余</span></div><div><b>${D.acc.length}</b><span>笔</span></div></div><div class="w-btnrow"><div class="btn d s" data-in>记一笔收入</div><div class="btn o s" data-out>记一笔支出</div></div>${D.acc.map((x,i)=>`<div class="kv" data-i="${i}"><span>${esc(x.n)} · ${fmtDate(x.ts).slice(5,10)}</span><span>${x.a<0?'−':'+'} ${money(Math.abs(x.a))}</span></div>`).join('')||'<div class="empty"><div class="ns">还没有记录。</div></div>'}<div class="g" style="font-size:11px;margin-top:10px">记账本只是记录，不会动用模拟钱包。</div>`;
  const add=s=>form({cap:'记账本',title:s>0?'收入':'支出',fields:[{k:'a',label:'金额',type:'number'},{k:'n',label:'说明',ph:'比如：午饭'}],onok:v=>{const a=r2(parseFloat(v.a));if(!(a>0))return false;D.acc.unshift({a:a*s,n:v.n||(s>0?'收入':'支出'),ts:Date.now()});save();p.lr()}});on(B,'[data-in]',()=>add(1));on(B,'[data-out]',()=>add(-1));$$('[data-i]',B).forEach(r=>r.onclick=()=>actions([{t:'删除',ic:'trash',dz:true,fn:()=>{D.acc.splice(+r.dataset.i,1);save();p.lr()}}]))},
 pomo(B,D,p){D.pomo=D.pomo||{n:0,end:0};const P_=D.pomo;const tick=()=>{if(!B.isConnected)return;const left=Math.max(0,P_.end-Date.now());const mm=Math.floor(left/6e4),ss=Math.floor(left%6e4/1000);const t=$('[data-tm]',B);if(t)t.textContent=pad(mm)+':'+pad(ss);if(P_.end&&left<=0){P_.end=0;P_.n++;save();toast('专注完成 · 第 '+P_.n+' 个番茄');p.lr();return}if(P_.end)setTimeout(tick,500)};
  B.innerHTML=`<div class="w-pomo"><div data-tm>25:00</div><span class="g">已完成 ${P_.n} 个番茄</span><div class="w-btnrow" style="justify-content:center">${P_.end?'<div class="btn o s" data-st>放弃</div>':'<div class="btn d s" data-go>开始专注</div>'}</div></div>`;on(B,'[data-go]',()=>{P_.end=Date.now()+25*6e4;save();p.lr()});on(B,'[data-st]',()=>{P_.end=0;save();p.lr()});if(P_.end)tick()},
 coin(B,D){B.innerHTML=`<div class="w-pomo"><div data-r style="font-size:44px">?</div><span class="g" data-h>点一下按钮</span><div class="w-btnrow" style="justify-content:center"><div class="btn d s" data-c>抛硬币</div><div class="btn o s" data-d>掷骰子</div></div></div>`;
  on(B,'[data-c]',()=>{$('[data-r]',B).textContent=Math.random()<.5?'正面':'反面';$('[data-h]',B).textContent='硬币'});on(B,'[data-d]',()=>{$('[data-r]',B).textContent='⚀⚁⚂⚃⚄⚅'[Math.floor(Math.random()*6)];$('[data-h]',B).textContent='骰子'})},
 days(B,D,p){D.days=D.days||[];B.innerHTML=D.days.map((x,i)=>{const n=Math.ceil((new Date(x.d+'T00:00')-new Date(ymd()+'T00:00'))/864e5);return `<div class="kv" data-i="${i}"><span style="color:#111">${esc(x.n)}<br><span class="g" style="font-size:11px">${x.d}</span></span><span style="font-size:22px;font-weight:300">${n>=0?'还有 '+n:'已过 '+(-n)} 天</span></div>`}).join('')+(S.contacts.filter(c=>c.bday&&!c.deleted).map(c=>{const t=new Date();let b=new Date(t.getFullYear()+'-'+c.bday.slice(5)+'T00:00');if(b<new Date(ymd()+'T00:00'))b.setFullYear(b.getFullYear()+1);return `<div class="kv ro"><span>${esc(dn(c))} 的生日</span><span>还有 ${Math.ceil((b-new Date(ymd()+'T00:00'))/864e5)} 天</span></div>`}).join(''))+'<div class="btn d" style="margin-top:16px" data-n>添加倒数日</div>';
  on(B,'[data-n]',()=>form({cap:'倒数日',title:'添加',fields:[{k:'n',label:'事件'},{k:'d',label:'日期',type:'date'}],onok:v=>{if(!v.n||!v.d)return false;D.days.push(v);save();p.lr()}}));$$('[data-i]',B).forEach(r=>r.onclick=()=>actions([{t:'删除',ic:'trash',dz:true,fn:()=>{D.days.splice(+r.dataset.i,1);save();p.lr()}}]))},
 note(B,D){B.innerHTML=`<div class="fld"><textarea data-t rows="12" placeholder="随手记点什么，自动保存">${esc(D.note||'')}</textarea></div><div class="g" style="font-size:11px">自动保存</div>`;$('[data-t]',B).oninput=e=>{D.note=e.target.value;save()}},
 conv(B,D){const U={长度:[['米',1],['厘米',.01],['公里',1000],['英寸',.0254],['英尺',.3048]],重量:[['千克',1],['克',.001],['斤',.5],['磅',.4536]]};let k='长度';const paint=()=>{B.innerHTML=`<div class="seg2" style="margin-bottom:10px">${['长度','重量','温度'].map(x=>`<span class="chip ${k===x?'on':''}" data-k="${x}">${x}</span>`).join('')}</div><div class="fld"><label>数值</label><input data-v type="number" value="1"></div><div data-o></div>`;
  const calc=()=>{const v=parseFloat($('[data-v]',B).value)||0;$('[data-o]',B).innerHTML=k==='温度'?`<div class="kv ro"><span>摄氏 → 华氏</span><span>${r2(v*9/5+32)} °F</span></div><div class="kv ro"><span>华氏 → 摄氏</span><span>${r2((v-32)*5/9)} °C</span></div>`:U[k].map(u=>`<div class="kv ro"><span>${v} ${U[k][0][0]} =</span><span>${r2(v*U[k][0][1]/u[1])} ${u[0]}</span></div>`).join('')};$('[data-v]',B).oninput=calc;calc();$$('[data-k]',B).forEach(c=>c.onclick=()=>{k=c.dataset.k;paint()})};paint()},
 wea(B){B.innerHTML=`<div class="w-pomo"><div style="font-size:54px;font-weight:200">${temp!=null?temp+'°':'—'}</div><span class="g">上海 · ${temp!=null?'实时温度':'暂时取不到天气'}</span><div class="g" style="font-size:11px;margin-top:14px">天气描述为模拟，温度来自 open-meteo（可能因网络取不到）</div></div>`}};
/* games */
function openGames(){S.wx.games=S.wx.games||{memo:0,guess:0};wxPage('games','游戏中心',()=>`<div class="g" style="font-size:12.5px;margin-bottom:12px">内置的小游戏，不联网。</div><div class="kv" data-g="memo"><span style="color:#111">${I('grid','width:15px;height:15px;vertical-align:-3px')} 记忆翻牌</span><span>最佳 ${S.wx.games.memo?S.wx.games.memo+' 步':'—'} ›</span></div><div class="kv" data-g="guess"><span style="color:#111">${I('hash','width:15px;height:15px;vertical-align:-3px')} 猜数字</span><span>最佳 ${S.wx.games.guess?S.wx.games.guess+' 次':'—'} ›</span></div><div class="kv" data-g="dice"><span style="color:#111">${I('dice','width:15px;height:15px;vertical-align:-3px')} 掷骰子比大小</span><span>›</span></div>`,E=>{$$('[data-g]',E).forEach(r=>r.onclick=()=>({memo:gameMemo,guess:gameGuess,dice:()=>openMini('coin')}[r.dataset.g]()))})}
function gameMemo(){const sy='✦☾☼♡♪☁❄✿'.split('');let cards=[...sy,...sy].map((s,i)=>({s,i,o:false,d:false})).sort(()=>Math.random()-.5),open=[],steps=0;
 lifePush((E,p)=>{E.innerHTML=subHead('记忆翻牌')+`<div class="pad24"><div class="g" style="margin:6px 0 12px">步数 ${steps} · 找出所有相同的一对</div><div class="w-memo">${cards.map((c,k)=>`<span data-k="${k}" class="${c.o||c.d?'o':''} ${c.d?'d':''}">${c.o||c.d?c.s:''}</span>`).join('')}</div><div class="btn o s" style="display:inline-flex;margin-top:14px" data-r>重新开始</div></div>`;bindHead(E);
  on(E,'[data-r]',()=>{cards.forEach(c=>{c.o=c.d=false});cards.sort(()=>Math.random()-.5);open=[];steps=0;p.lr()});
  $$('[data-k]',E).forEach(b=>b.onclick=()=>{const c=cards[+b.dataset.k];if(c.o||c.d||open.length>=2)return;c.o=true;open.push(c);p.lr();if(open.length===2){steps++;setTimeout(()=>{if(open[0].s===open[1].s){open.forEach(x=>x.d=true)}open.forEach(x=>x.o=false);open=[];if(cards.every(x=>x.d)){const b=S.wx.games.memo;if(!b||steps<b)S.wx.games.memo=steps;save();toast('完成！'+steps+' 步')}p.lr()},600)}})})}
function gameGuess(){let t=1+Math.floor(Math.random()*100),n=0,msg='1 到 100 之间';lifePush((E,p)=>{E.innerHTML=subHead('猜数字')+`<div class="pad24"><div class="w-pomo"><div style="font-size:30px">${esc(msg)}</div><span class="g">已猜 ${n} 次</span></div><div class="fld"><input data-v type="number" placeholder="输入数字" style="font-size:22px"></div><div class="btn d" data-go>猜</div></div>`;bindHead(E);
 on(E,'[data-go]',()=>{const v=+$('[data-v]',E).value;if(!v)return;n++;if(v===t){msg='猜对了！就是 '+t;const b=S.wx.games.guess;if(!b||n<b)S.wx.games.guess=n;save();t=1+Math.floor(Math.random()*100);n=0}else msg=v<t?v+' 太小了':v+' 太大了';p.lr()})})}
/* scan */
function openScan(){lifePush((E,p)=>{E.innerHTML=subHead('scan · 模拟')+`<div class="pad24"><div class="w-scan"><i></i><span>把二维码放进框里（模拟扫描）</span></div><div class="w-btnrow" style="justify-content:center;margin-top:20px"><div class="btn d s" data-cam>拍照识别</div><div class="btn o s" data-alb>从相册选择</div><div class="btn o s" data-code>输入码</div></div><div class="g" style="font-size:12px;line-height:1.7;margin-top:18px;text-align:center">网页里无法真正识别二维码；扫描结果是模拟的。<br>输入好友的微信号可以直接打开资料。</div></div>`;bindHead(E);
 const res=t=>{const c=S.contacts.find(x=>x.wxid&&x.wxid===t&&!x.deleted);if(c){toast('识别到 '+dn(c)+'（模拟）');openContact(c.id);return}const mi=MINIS.find(m=>m.name===t||m.id===t);if(mi){openMini(mi.id);return}
  const s=openSheet(`<div class="sh"><div class="cap">scan result · 模拟</div><div class="ns">扫描结果</div></div><div class="pad24"><div style="font-size:15px;line-height:1.7;word-break:break-all">${esc(t)}</div></div><div class="ft"><div class="btn o" data-c>复制</div><div class="btn d" data-x>好</div></div>`);$('[data-x]',s).onclick=closeSheet;$('[data-c]',s).onclick=()=>copyText(t)};
 on(E,'[data-cam]',()=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.setAttribute('capture','environment');i.onchange=()=>{if(i.files[0])res('模拟识别：这是一张普通照片，没有找到二维码')};i.click()});
 on(E,'[data-alb]',async()=>{const f=await pickFile('image/*');if(f)res('模拟识别：'+f.name+' 中没有可识别的二维码')});on(E,'[data-code]',()=>form({cap:'scan',title:'输入二维码内容 / 微信号',fields:[{k:'v',label:'内容'}],okT:'识别',onok:v=>{if(!v.v)return false;setTimeout(()=>res(v.v),200)}}))})}
/* 看一看 / 公众号 */
const KAN=[{id:'k1',acc:'zolie',t:'zolie. 微信上线了',b:'通信升级为 ZOLIE WECHAT：会话列表、群聊、朋友圈、表情、文件、钱包（模拟）、小程序都在这里。最重要的一条：CHAR 不会自动回复你，只有你点「让 CHAR 回复」时才会。不满意就重 Roll，每一版都会保留。',pic:'b:desk'},
 {id:'k2',acc:'zolie',t:'怎样写一个好的人设',b:'写清楚 TA 的说话方式、口头禅、生活节奏和你们之间的过去。越具体，TA 回复得越像真人。记忆可以按重要程度排序，重要的事会优先被想起。',pic:'b:notebook'},
 {id:'k3',acc:'quiet',t:'冬天的一个人食',b:'清汤、青菜、一颗溏心蛋。十分钟，一碗面，把冷掉的一天重新捂热。',pic:'b:food'},{id:'k4',acc:'quiet',t:'城市里安静的角落',b:'图书馆的顶层、下午三点的咖啡店、雨后的小巷。总有一些地方，适合一个人待着。',pic:'b:bookstore'},
 {id:'k5',acc:'bakery',t:'今天的可颂出炉了',b:'早上八点，黄油的香味会飘满整条街。今天限量三十个。',pic:'b:bakery'},{id:'k6',acc:'quiet',t:'把房间刷成白色之后',b:'光变得很软，东西变得很少，心也跟着慢下来。',pic:'b:bedroom'},
 {id:'k7',acc:'zolie',t:'隐私与数据',b:'所有数据都只保存在这台手机的浏览器里。换手机前，记得在 我 → 设置 → 聊天 → 备份与恢复 导出一份 JSON。',pic:'b:paper'},{id:'k8',acc:'bakery',t:'周末的肉桂卷',b:'周六周日限定，肉桂和红糖的比例我们调了三个月。',pic:'b:latte'}];
const PUBS=[{id:'zolie',name:'zolie.',d:'官方 · 更新与使用说明'},{id:'quiet',name:'安静生活',d:'关于日常和一个人的时间'},{id:'bakery',name:'白日面包房',d:'每天早上八点出炉'}];
function openKan(){wxPage('看一看','看一看',()=>KAN.map(a=>`<div class="w-art" data-a="${a.id}"><div><b>${esc(a.t)}</b><span>${esc((PUBS.find(p=>p.id===a.acc)||{}).name)} · ${(S.wx.kan.includes(a.id)?'在看 · ':'')}${3+hash(a.id)%40} 人在看</span></div><i style="${bg(a.pic)}"></i></div>`).join(''),E=>{$$('[data-a]',E).forEach(x=>x.onclick=()=>openArticle(x.dataset.a))})}
function openArticle(id){const a=KAN.find(x=>x.id===id);if(!a)return;lifePush((E,p)=>{const pb=PUBS.find(x=>x.id===a.acc);E.innerHTML=subHead('article',`<div class="ib" data-sh>${I('share')}</div>`)+`<div class="scroll lsc" data-sc><div class="pad24"><div class="ns" style="font-size:24px;line-height:1.4;margin:6px 0 10px">${esc(a.t)}</div><div class="g" style="font-size:12px;margin-bottom:14px" data-pub>${esc(pb.name)} ›</div><div class="photo" style="${bg(a.pic)};height:200px;border-radius:12px"></div><div style="font-size:15.5px;line-height:1.9;margin-top:16px;color:#333">${esc(a.b)}</div>
 <div class="w-btnrow" style="margin-top:22px"><div class="btn ${S.wx.kan.includes(a.id)?'d':'o'} s" data-k>${S.wx.kan.includes(a.id)?'已在看':'在看'}</div><div class="btn o s" data-f>收藏</div><div class="btn o s" data-s>发送给朋友</div></div></div><div class="lend"></div></div>`;bindHead(E);
 on(E,'[data-k]',()=>{S.wx.kan=S.wx.kan.includes(a.id)?S.wx.kan.filter(x=>x!==a.id):[...S.wx.kan,a.id];save();p.lr()});on(E,'[data-pub]',()=>openPub(a.acc));
 on(E,'[data-f]',()=>{S.favs.unshift({id:uid(),cid:'',text:a.t+'\n'+a.b,type:'链接',ts:Date.now(),saved:Date.now(),note:'',src:'公众号 · '+pb.name,img:a.pic});save();toast('已收藏')});
 const sh=()=>pickMany('发送给',sortSess(S.contacts.filter(c=>!c.deleted&&c.kind!=='help')),[],ids=>ids.forEach(cid=>wxSend(cid,{type:'card',ic:'pub',tag:pb.name,title:a.t,sub:'文章'})),{okT:'发送'});on(E,'[data-s]',sh);on(E,'[data-sh]',sh)})}
function openPubs(){wxPage('official accounts','公众号',()=>PUBS.map(p=>`<div class="w-mrow" data-p="${p.id}"><div class="w-mic">${I('pub')}</div><div class="tx"><b>${esc(p.name)}</b><span>${esc(p.d)}</span></div><span class="btn ${S.wx.pubFol.includes(p.id)?'o':'d'} s" data-f="${p.id}">${S.wx.pubFol.includes(p.id)?'已关注':'关注'}</span></div>`).join(''),(E,p)=>{$$('[data-p]',E).forEach(x=>x.onclick=e=>{if(e.target.closest('[data-f]'))return;openPub(x.dataset.p)});$$('[data-f]',E).forEach(x=>x.onclick=()=>{const id=x.dataset.f;S.wx.pubFol=S.wx.pubFol.includes(id)?S.wx.pubFol.filter(y=>y!==id):[...S.wx.pubFol,id];save();refreshLife()})})}
function openPub(id){const pb=PUBS.find(x=>x.id===id);wxPage('official account',pb.name,()=>`<div class="g" style="margin-bottom:12px">${esc(pb.d)}</div><div class="btn ${S.wx.pubFol.includes(id)?'o':'d'} s" style="display:inline-flex;margin-bottom:14px" data-f>${S.wx.pubFol.includes(id)?'已关注 · 取消':'关注'}</div>${KAN.filter(a=>a.acc===id).map(a=>`<div class="w-art" data-a="${a.id}"><div><b>${esc(a.t)}</b><span>${esc(a.b.slice(0,26))}…</span></div><i style="${bg(a.pic)}"></i></div>`).join('')}`,E=>{on(E,'[data-f]',()=>{S.wx.pubFol=S.wx.pubFol.includes(id)?S.wx.pubFol.filter(y=>y!==id):[...S.wx.pubFol,id];save();refreshLife()});$$('[data-a]',E).forEach(x=>x.onclick=()=>openArticle(x.dataset.a))})}
function openSou(){actions([{t:'搜索微信内容（聊天、联系人、收藏、文件）',ic:'search',fn:()=>wxSearch('')},{t:'在浏览器里搜一搜',ic:'compass',fn:()=>openBrowser()},{t:'看一看文章',ic:'look',fn:openKan}],'搜一搜')}
/* nearby (simulated strangers) */
const NEAR=[['林屿','0.3km','喜欢下雨天','window'],['阿冬','0.8km','面包和咖啡','bakery'],['小鱼','1.2km','周末去海边','sea'],['橘子','1.6km','猫和书','cat'],['北北','2.1km','跑步中','street'],['安安','2.9km','在学吉他','vinyl'],['青山','3.4km','爬山的人','mountain'],['路过','4.0km','只是路过','train']];
function openNearby(){wxPage('people nearby · 模拟','附近的人',()=>`<div class="g" style="font-size:12px;line-height:1.7;margin-bottom:10px">以下都是虚构的陌生人（模拟），不会定位你。${WXS().showLoc?'':'你已在隐私中关闭位置显示。'}</div>${NEAR.map((x,i)=>`<div class="w-mrow" data-i="${i}">${mono({name:x[0]},'av',"width:42px;height:42px")}<div class="tx"><b>${x[0]}</b><span>${x[1]} · ${x[2]}</span></div><span class="btn o s" data-h="${i}">${S.wx.reqs.some(r=>r.name===x[0]&&r.dir==='out')?'已打招呼':'打招呼'}</span></div>`).join('')}`,E=>{$$('[data-h]',E).forEach(b=>b.onclick=()=>{const x=NEAR[+b.dataset.h];if(S.wx.reqs.some(r=>r.name===x[0]&&r.dir==='out')){openReqs();return}S.wx.reqs.unshift({id:uid(),dir:'out',name:x[0],text:'你好，我是'+S.me.name,src:'附近的人（模拟）',st:'wait',ts:Date.now(),persona:x[2]});save();refreshLife();toast('已打招呼，可在 新的朋友 中模拟对方通过')})})}
function openNearFeed(){wxPage('nearby moments · 模拟','附近动态',()=>NEAR.map((x,i)=>`<div class="post w-post">${mono({name:x[0]},'pav')}<div class="pb"><b class="pn">${x[0]}</b><div class="px">${['今天的云很好看。','咖啡店换了新豆子。','海边风好大。','猫又睡了一下午。','五公里，完成。','终于弹会了一首歌。','山顶上什么都听不见。','火车上看窗外。'][i]}</div><div class="pgr n1"><div class="photo" style="${bg('b:'+x[3])}"></div></div><div class="w-pt2"><span>${x[1]} · ${(i+1)*12} 分钟前 · 模拟</span></div></div></div>`).join(''))}
function openServices(){const sv=[['wallet','钱包（模拟）',openWallet],['food','外卖',openFood],['shop','商店',openShop],['tag','闲置',openFlea],['map','地图',openMap],['cal','日历',openCal],['music','音乐',openMusic],['album','相册',openAlbum],['card','卡包',openCards],['mini','小程序',openMinis]];
 wxPage('services','服务',()=>`<div class="w-mgrid big">${sv.map((x,i)=>`<div data-i="${i}"><span>${I(x[0])}</span>${x[1]}</div>`).join('')}</div>`,E=>{$$('[data-i]',E).forEach(d=>d.onclick=()=>sv[+d.dataset.i][2]())})}
/* sticker store */
function openStickerStore(){let cat='全部';lifePush((E,p)=>{const K=S.wx.stk;const cats=['全部',...new Set(STK_PACKS.map(x=>x.cat))];const ps=STK_PACKS.filter(x=>cat==='全部'||x.cat===cat);
 E.innerHTML=subHead('sticker store',`<div class="btn o s" data-mine>我的表情</div>`)+`<div class="chips">${cats.map(c=>`<span class="chip ${cat===c?'on':''}" data-c="${c}">${c}</span>`).join('')}</div><div class="scroll lsc" data-sc><div class="pad24">${ps.map(pk=>{const inst=K.inst.includes(pk.id);const upd=inst&&(K.ver[pk.id]||1)<pk.v;return `<div class="w-pack" data-p="${pk.id}"><div class="w-pkp">${pk.items.slice(0,4).map(x=>`<span>${esc(x[1])}</span>`).join('')}</div><div class="tx"><b>${esc(pk.name)}</b><span>${pk.cat} · ${pk.items.length} 个 · v${pk.v}</span></div><span class="btn ${inst&&!upd?'o':'d'} s" data-a="${pk.id}">${upd?'更新':inst?'已添加':'下载'}</span></div>`}).join('')}</div><div class="lend"></div></div>`;bindHead(E);
 $$('[data-c]',E).forEach(c=>c.onclick=()=>{cat=c.dataset.c;p.lr()});on(E,'[data-mine]',openMyStickers);
 $$('[data-a]',E).forEach(b=>b.onclick=e=>{e.stopPropagation();const id=b.dataset.a;const pk=STK_PACKS.find(x=>x.id===id);if(K.inst.includes(id)&&(K.ver[id]||1)>=pk.v){toast('已添加');return}b.textContent='下载中…';setTimeout(()=>{if(!K.inst.includes(id))K.inst.push(id);K.ver[id]=pk.v;save();p.lr();toast('已添加 '+pk.name)},500)});
 $$('[data-p]',E).forEach(d=>d.onclick=()=>stickerPack(d.dataset.p))})}
function stickerPack(id){const pk=STK_PACKS.find(x=>x.id===id);lifePush((E,p)=>{const K=S.wx.stk;const inst=K.inst.includes(id);E.innerHTML=subHead('sticker pack')+`<div class="scroll lsc" data-sc><div class="pad24"><div class="ns w-pt">${esc(pk.name)}</div><div class="g" style="font-size:12px;margin-bottom:12px">${pk.cat} · ${pk.items.length} 个 · 长按预览、收藏</div><div class="w-sg">${pk.items.map((x,i)=>`<div data-s="${id}:${i}">${stkHTML(id+':'+i,x[0])}</div>`).join('')}</div><div class="btn ${inst?'o':'d'}" style="margin-top:20px" data-a>${inst?'移除这套表情':'添加到我的表情'}</div></div><div class="lend"></div></div>`;bindHead(E);
 $$('[data-s]',E).forEach(d=>{const k=d.dataset.s;const it={k,cap:pk.items[+k.split(':')[1]][0]};d.onclick=()=>stkPreview(it,()=>p.lr());longPress(d,()=>stkPreview(it,()=>p.lr()))});
 on(E,'[data-a]',()=>{if(inst){K.inst=K.inst.filter(x=>x!==id)}else{K.inst.push(id);K.ver[id]=pk.v}save();p.lr();refreshLife()})})}
function openMyStickers(){lifePush((E,p)=>{const K=S.wx.stk;E.innerHTML=subHead('my stickers')+`<div class="scroll lsc" data-sc><div class="pad24"><div class="ns w-pt">我的表情</div><div class="cap w-sec">已添加的表情包</div>${K.inst.map(id=>{const pk=STK_PACKS.find(x=>x.id===id);return pk?`<div class="kv" data-p="${id}"><span style="color:#111">${esc(pk.name)}${(K.ver[id]||1)<pk.v?' · 有更新':''}</span><span data-rm="${id}" style="color:#999">移除</span></div>`:''}).join('')||'<div class="g">没有</div>'}
 <div class="cap w-sec">收藏的表情 · ${K.fav.length}</div><div class="w-sg">${K.fav.map(k=>`<div data-s="${k}">${stkHTML(k)}</div>`).join('')||'<span class="g">长按表情可收藏</span>'}</div><div class="cap w-sec">自定义 · ${K.custom.length}</div><div class="w-sg"><div data-add><div class="w-stk add">${I('plus')}</div></div>${K.custom.map(x=>`<div data-s="c:${x.id}">${stkHTML('c:'+x.id)}</div>`).join('')}</div></div><div class="lend"></div></div>`;bindHead(E);
 $$('[data-rm]',E).forEach(b=>b.onclick=e=>{e.stopPropagation();K.inst=K.inst.filter(x=>x!==b.dataset.rm);save();p.lr()});$$('[data-p]',E).forEach(d=>d.onclick=()=>stickerPack(d.dataset.p));
 $$('[data-s]',E).forEach(d=>d.onclick=()=>stkPreview({k:d.dataset.s,cap:''},()=>p.lr()));on(E,'[data-add]',async()=>{const f=await pickFile('image/*');if(!f)return;const k=await putImg(await fileToImg(f,360));K.custom.unshift({id:uid(),img:k,cap:'自定义'});save();p.lr()})})}

/* ============ ZOLIE WECHAT · 我 / 设置 / 通知 / 收藏 / 文件 / 钱包 / 卡包 ============ */
function wxMe(T){const un=noteUnread();
 T.innerHTML=`<div>${SB()}</div><div class="body scroll"><div class="w-mehd" data-prof>${mono(meMono(),'',"width:66px;height:66px;font-size:26px")}<div style="flex:1;min-width:0"><div class="ns" style="font-size:24px">${esc(S.me.name)}</div><div class="g" style="font-size:12.5px;margin-top:4px">微信号：${esc(S.me.zid)}</div>${S.me.sign?`<div class="g" style="font-size:12px;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(S.me.sign)}</div>`:''}</div><span data-qr>${I('qr')}</span><svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div>
 <div class="grp">${[['wallet','服务 · 钱包（模拟）','wal','¥'+money(S.L.wallet.bal)]].map(meRow).join('')}</div>
 <div class="grp" style="margin-top:12px">${[['star','收藏','fav',S.favs.length],['moments','朋友圈','mom',''],['sticker','表情','stk',''],['card','卡包','card',''],['fileh','文件','files',S.wx.files.filter(f=>!f.del).length||'']].map(meRow).join('')}</div>
 <div class="grp" style="margin-top:12px">${[['bell','通知中心','nc',un||''],['gear','设置','set',apiReady()?'':'API 未连接']].map(meRow).join('')}</div>
 <div style="text-align:center;font-size:11px;color:#c0c0c0;margin:22px 0 30px;letter-spacing:1px">zolie wechat · ${VER}</div></div>`;
 on(T,'[data-prof]',e=>{if(e.target.closest('[data-qr]'))return;openMyProfile()});on(T,'[data-qr]',e=>{e.stopPropagation();openMyCard()});
 $$('[data-r]',T).forEach(r=>r.onclick=()=>({wal:openWallet,fav:openFavs,mom:()=>openMoments('user:me'),stk:openMyStickers,card:openCards,files:openFiles,nc:openNotes,set:openWxSet}[r.dataset.r]()))}
function meRow(x){return `<div class="r" data-r="${x[2]}">${I(x[0])}<span class="k">${x[1]}</span>${x[3]!==''&&x[3]!=null?`<span class="v">${esc(x[3])}</span>`:''}<svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div>`}
function openMyProfile(){wxPage('profile','个人信息',()=>`<div class="kv" data-f="mono"><span>头像</span><span>${mono(meMono(),'',"width:40px;height:40px;font-size:16px;display:inline-flex")}</span></div><div class="kv" data-f="name"><span>名字</span><span>${esc(S.me.name)}</span></div><div class="kv" data-f="zid"><span>微信号</span><span>${esc(S.me.zid)}</span></div><div class="kv" data-f="qr"><span>我的二维码</span><span>${I('qr','width:16px;height:16px')} ›</span></div><div class="kv" data-f="sign"><span>个性签名</span><span>${esc(S.me.sign||'未填写')}</span></div><div class="kv" data-f="region"><span>地区</span><span>${esc(S.wx.region||'未填写')}</span></div><div class="kv" data-f="cover"><span>朋友圈封面</span><span>${S.wx.cover?'已设置':'未设置'} ›</span></div><div class="g" style="font-size:11.5px;margin-top:12px">角色会用「名字」称呼你。</div>`,E=>{
 $$('[data-f]',E).forEach(r=>r.onclick=()=>{const f=r.dataset.f;if(f==='qr')return openMyCard();if(f==='cover')return actions([{t:'从相册选择',ic:'img',fn:async()=>{const fl=await pickFile('image/*');if(!fl)return;const o=S.wx.cover;S.wx.cover=await putImg(await fileToImg(fl,1200));if(o)delImg(o);save();refreshLife()}},{t:'使用内置风景',ic:'album',fn:()=>pickAlbum(k=>{S.wx.cover=k;save();refreshLife()})},{t:'移除封面',ic:'trash',dz:true,fn:()=>{S.wx.cover='';save();refreshLife()}}],'朋友圈封面');
  const lab={mono:'头像字',name:'名字',zid:'微信号',sign:'个性签名',region:'地区'}[f];const val=f==='region'?S.wx.region:f==='mono'?(S.me.mono||''):S.me[f];
  form({cap:'profile',title:lab,fields:[{k:'v',label:lab,val,max:f==='mono'?2:40,ph:f==='mono'?S.me.name.slice(0,1):''}],onok:v=>{if(f==='name'&&!v.v){toast('名字不能为空');return false}if(f==='zid'&&!/^[A-Za-z][\w-]{3,19}$/.test(v.v)){toast('微信号：字母开头，4–20 位字母数字');return false}if(f==='region')S.wx.region=v.v;else S.me[f]=v.v;save();refreshLife();renderTab()}})})})}
function qrSVG(seed,n=25){let h=hash(seed)||1;const rnd=()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return (h>>>0)/4294967296};const f=(x,y)=>(x<7&&y<7)||(x>=n-7&&y<7)||(x<7&&y>=n-7);let r='';
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){let on;if(f(x,y)){const lx=x>=n-7?x-(n-7):x,ly=y>=n-7?y-(n-7):y;on=lx===0||lx===6||ly===0||ly===6||(lx>=2&&lx<=4&&ly>=2&&ly<=4)}else on=rnd()<.48;if(on)r+=`<rect x="${x}" y="${y}" width="1.02" height="1.02"/>`}
 return `<svg viewBox="-1 -1 ${n+2} ${n+2}" class="w-qr">${r}</svg>`}
function openMyCard(){wxPage('my qr code','我的二维码',()=>`<div class="w-qrc"><div style="display:flex;gap:12px;align-items:center">${mono(meMono(),'',"width:52px;height:52px;font-size:20px")}<div><b style="font-size:17px">${esc(S.me.name)}</b><div class="g" style="font-size:12px">${esc(S.wx.region||'')} · ${esc(S.me.zid)}</div></div></div>${qrSVG('me:'+S.me.zid)}<div class="g" style="font-size:12px;text-align:center">模拟二维码 · 扫一扫输入微信号即可添加</div></div><div class="w-btnrow" style="justify-content:center"><div class="btn o s" data-s>发送给朋友</div><div class="btn o s" data-c>复制微信号</div></div>`,E=>{on(E,'[data-c]',()=>copyText(S.me.zid));on(E,'[data-s]',()=>pickMany('发送我的名片',sortSess(S.contacts.filter(c=>!c.deleted&&c.kind!=='help')),[],ids=>ids.forEach(id=>wxSend(id,{type:'card',ic:'qr',tag:'名片',title:S.me.name,sub:'微信号 '+S.me.zid})),{okT:'发送'}))})}
/* settings */
function openWxSet(){wxPage('settings','设置',()=>`<div class="grp" style="margin:0">${[['key','账号与安全（模拟）','sec'],['star','API 设置','api',apiReady()?'已连接':'未连接']].map(meRow).join('')}</div>
 <div class="grp" style="margin:12px 0 0">${[['bell','消息通知','ntf'],['chat','聊天','chat'],['shield','隐私','priv'],['sun','通用','gen']].map(meRow).join('')}</div>
 <div class="grp" style="margin:12px 0 0">${[['img','壁纸与主题','wall'],['font','字体','font'],['lock','锁屏密码','pass',S.set.pass?'已开启':'关闭'],['down','聊天记录备份与恢复','bak']].map(meRow).join('')}</div>
 <div class="grp" style="margin:12px 0 0">${[['info','关于 Zolie','about'],['trash','清除全部数据','clear']].map(meRow).join('')}</div>`,E=>{
 $$('[data-r]',E).forEach(r=>r.onclick=()=>({sec:setSec,api:pageAPI,ntf:setNotify,chat:setChat,priv:setPriv,gen:setGen,wall:pageWall,font:pageFont,pass:passSetup,bak:setBackup,about:pageAbout,
  clear:()=>confirmSheet('clear data','清除所有数据？','角色、聊天、档案、图片和设置都会被删除，并恢复到初始状态。建议先导出备份。','清除',async()=>{localStorage.removeItem(KEY);localStorage.removeItem('zolie.autobak');await IDB.clear();location.reload()})}[r.dataset.r]()))})}
function togRow(label,get,set,sub){return{label,get,set,sub}}
function setPage(cap,title,rows,extra,bindX){wxPage(cap,title,()=>rows.map((r,i)=>r.h?`<div class="cap w-sec">${esc(r.h)}</div>`:r.sel?`<div class="kv" data-s="${i}"><span style="color:#111">${esc(r.label)}${r.sub?`<br><span class="g" style="font-size:11px">${esc(r.sub)}</span>`:''}</span><span>${esc(r.show())} ›</span></div>`:r.go?`<div class="kv" data-g="${i}"><span style="color:#111">${esc(r.label)}</span><span>${esc(r.v?r.v():'')} ›</span></div>`:`<div class="kv" data-t="${i}"><span style="color:#111">${esc(r.label)}${r.sub?`<br><span class="g" style="font-size:11px">${esc(r.sub)}</span>`:''}</span><div class="tog ${r.get()?'on':''}"></div></div>`).join('')+(extra?extra():''),E=>{
 $$('[data-t]',E).forEach(x=>x.onclick=()=>{const r=rows[+x.dataset.t];r.set(!r.get());save();refreshLife();refreshAll()});
 $$('[data-s]',E).forEach(x=>x.onclick=()=>{const r=rows[+x.dataset.s];actions(r.sel.map(o=>({t:(r.cur()===o[0]?'✓ ':'')+o[1],fn:()=>{r.pick(o[0]);save();refreshLife();refreshAll();refreshChat()}})),r.label)});
 $$('[data-g]',E).forEach(x=>x.onclick=()=>rows[+x.dataset.g].go());bindX&&bindX(E)})}
const ws_=k=>({get:()=>!!WXS()[k],set:v=>WXS()[k]=v});
function setNotify(){setPage('notifications','消息通知',[Object.assign({label:'新消息通知'},{get:()=>S.set.notify,set:v=>S.set.notify=v}),Object.assign({label:'通知显示消息详情',sub:'关闭后横幅只显示「你收到了一条新消息」'},ws_('preview')),Object.assign({label:'私聊消息横幅'},ws_('msgNotify')),Object.assign({label:'群消息通知'},ws_('groupNotify')),Object.assign({label:'声音（模拟）'},ws_('sound')),Object.assign({label:'音视频通话提醒'},ws_('callNotify')),{label:'夜间勿扰 22:00–07:00',get:()=>S.set.dnd,set:v=>S.set.dnd=v},
 {h:'通知中心分类'},...Object.keys(NCAT).map(k=>({label:'接收「'+NCAT[k]+'」',get:()=>!S.wx.nmute[k],set:v=>{if(v)delete S.wx.nmute[k];else S.wx.nmute[k]=1}}))])}
function setChat(){const W=WXS();setPage('chat','聊天',[{h:'显示'},{label:'聊天背景（默认）',go:()=>bgPicker(null),v:()=>({'':'纯白',cream:'米白',gray:'浅灰',grid:'网格',dots:'点阵'}[W.defaultBg]||'图片')},{label:'字体大小',sel:[['s','小'],['m','中'],['l','大']],cur:()=>S.set.size,pick:v=>{S.set.size=v;applyFont()},show:()=>({s:'小',m:'中',l:'大'}[S.set.size])},
 {label:'气泡样式',sel:[['round','圆润'],['square','方正'],['line','线框']],cur:()=>W.bubble,pick:v=>W.bubble=v,show:()=>({round:'圆润',square:'方正',line:'线框'}[W.bubble])},{label:'时间显示',sel:[['5m','间隔 5 分钟'],['each','每条都显示'],['day','只显示日期']],cur:()=>W.timeMode,pick:v=>W.timeMode=v,show:()=>({'5m':'间隔 5 分钟',each:'每条都显示',day:'只显示日期'}[W.timeMode])},
 Object.assign({label:'回车键发送',sub:'电脑键盘下默认开启'},ws_('enterSend')),{label:'语音模式',sel:[['tap','文字 + 时长（模拟）']],cur:()=>'tap',pick:()=>{},show:()=>'文字 + 时长（模拟）',sub:'网页不录音，语音显示为文字和时长'},
 {h:'CHAR 回复设置 · 只在你点「让 CHAR 回复」时生效'},{label:'回复长度',sel:[['short','简短'],['mid','适中'],['long','详细']],cur:()=>W.replyLen,pick:v=>W.replyLen=v,show:()=>({short:'简短',mid:'适中',long:'详细'}[W.replyLen])},
 {label:'一次最多几条消息',sel:[[1,'1'],[2,'2'],[3,'3'],[4,'4'],[6,'6'],[8,'8']],cur:()=>W.replyMax,pick:v=>W.replyMax=v,show:()=>String(W.replyMax)},{label:'emoji / 颜文字',sel:[['none','不用'],['some','偶尔'],['more','常用']],cur:()=>W.emojiFreq,pick:v=>W.emojiFreq=v,show:()=>({none:'不用',some:'偶尔',more:'常用'}[W.emojiFreq])},
 {label:'随机性',sel:[[.6,'稳定'],[.95,'自然'],[1.2,'活泼']],cur:()=>W.temp,pick:v=>W.temp=v,show:()=>({0.6:'稳定',0.95:'自然',1.2:'活泼'}[W.temp]||'自然')},
 {h:'记录'},Object.assign({label:'自动备份到本机',sub:'每天在浏览器里保留一份不含图片的快照'},ws_('autobak')),{label:'聊天记录备份与恢复',go:setBackup},{label:'清空全部聊天记录',go:()=>confirmSheet('clear','清空全部聊天记录？','联系人、群、朋友圈都会保留。','清空',()=>{Object.keys(S.chats).forEach(id=>clearChat(id,true));save();refreshAll();toast('已清空')})}],
 ()=>`<div class="w-note">CHAR 永远不会自动回复。发送、打开聊天、刷新页面、收到通知都不会调用模型；只有「让 CHAR 回复」按钮和群聊里的成员按钮会。</div>`)}
function setPriv(){const W=WXS();setPage('privacy','隐私',[{h:'加我为朋友时'},...[['id','可以通过微信号找到我'],['phone','可以通过手机号找到我（模拟）'],['group','可以通过群聊添加我'],['card','可以通过名片添加我']].map(x=>({label:x[1],get:()=>W.addBy[x[0]],set:v=>W.addBy[x[0]]=v})),
 {h:'朋友圈'},{label:'允许朋友查看朋友圈的范围',sel:[['3d','最近三天'],['6m','最近半年'],['all','全部']],cur:()=>W.momRange,pick:v=>W.momRange=v,show:()=>({'3d':'最近三天','6m':'最近半年',all:'全部'}[W.momRange])},{label:'不让 TA 看 / 不看 TA',go:()=>pickMany('不让谁看我的朋友圈',friends(),friends().filter(c=>c.perm.hideMine).map(c=>c.id),ids=>{friends().forEach(c=>c.perm.hideMine=ids.includes(c.id));save();refreshLife()})},
 {h:'通讯录'},{label:'通讯录黑名单',go:openBlacklist,v:()=>S.contacts.filter(c=>c.blocked&&!c.deleted).length+' 人'},{label:'隐藏的联系人',go:openHiddenContacts},
 {h:'其他'},Object.assign({label:'显示在线状态'},ws_('online')),Object.assign({label:'资料页显示地区'},ws_('showRegion')),Object.assign({label:'附近的人显示我的位置（模拟）'},ws_('showLoc')),Object.assign({label:'已读回执',sub:'私聊里显示「已送达 / 已读」'},ws_('readRcpt'))])}
function storageInfo(){let n=0;try{n=(localStorage.getItem(KEY)||'').length*2}catch(e){}return (n/1048576).toFixed(2)+' MB · 图片 '+Object.keys(IMG).length+' 张'}
function setGen(){const W=WXS();setPage('general','通用',[{label:'多语言（模拟）',sel:[['简体中文','简体中文'],['繁體中文','繁體中文（模拟）'],['English','English（模拟）']],cur:()=>W.lang,pick:v=>{W.lang=v;if(v!=='简体中文')toast('界面目前只有简体中文，已记住你的选择（模拟）',2400)},show:()=>W.lang},
 {label:'主题',sel:[['white','纯白']],cur:()=>'white',pick:()=>{},show:()=>'纯白'},{label:'字体',go:pageFont,v:()=>S.set.font==='serif'?'宋体 · 细':'黑体'},{label:'通知',go:setNotify},
 {label:'发现页管理',go:()=>pickMany('在「发现」显示',discItems().map(x=>({id:x[1],name:x[1],kind:'x'})),discItems().map(x=>x[1]).filter(n=>!(S.wx.discHide||[]).includes(n)),ids=>{S.wx.discHide=discItems().map(x=>x[1]).filter(n=>!ids.includes(n));save();renderTab()})},
 {label:'存储空间',go:()=>toast(storageInfo(),2600),v:storageInfo},{label:'清理缓存',go:()=>confirmSheet('cache','清理缓存？','会清理通知、搜索记录、最近使用和临时视频链接；聊天记录不受影响。','清理',()=>{Object.keys(MURL).forEach(k=>{URL.revokeObjectURL(MURL[k]);delete MURL[k]});S.notifs=[];S.wx.discRecent=[];S.wx.emoRecent=[];S.wx.notes=S.wx.notes.filter(n=>!n.read);W.cacheAt=Date.now();save();refreshLife();toast('已清理')}),v:()=>W.cacheAt?'上次 '+fmtTime(W.cacheAt):''},
 {h:'测试'},Object.assign({label:'模拟发送失败',sub:'打开后发出的消息会显示失败，可点重发'},ws_('simFail')),{label:'关于 Zolie',go:pageAbout}])}
function setSec(){const X=S.wx.sec;wxPage('account · 模拟','账号与安全',()=>`<div class="w-note">账号与安全是模拟的：zolie. 没有服务器，这些设置只保存在本机，用于角色扮演。</div>
 <div class="kv" data-a="zid"><span>微信号</span><span>${esc(S.me.zid)}</span></div><div class="kv" data-a="pwd"><span>微信密码</span><span>${X.pwd?'已设置':'未设置'} ›</span></div><div class="kv" data-a="phone"><span>手机号</span><span>${esc(X.phone||'未绑定')} ›</span></div><div class="kv" data-a="mail"><span>邮箱</span><span>${esc(X.mail||'未绑定')} ›</span></div>
 <div class="kv" data-a="ver"><span>登录验证</span><div class="tog ${X.verify?'on':''}"></div></div><div class="kv" data-a="alert"><span>异常登录提醒</span><div class="tog ${X.alert?'on':''}"></div></div>
 <div class="cap w-sec">登录设备</div>${X.devices.map(d=>`<div class="kv" data-d="${d.id}"><span style="color:#111">${esc(d.name)}</span><span>${d.cur?'当前设备':'移除'}</span></div>`).join('')}<div class="btn o s" style="display:inline-flex;margin-top:10px" data-ad>模拟添加设备</div>
 <div class="cap w-sec">登录记录</div>${X.logins.slice(0,12).map(l=>`<div class="kv ro"><span>${fmtFull(l.ts)}</span><span>${esc(l.dev)}</span></div>`).join('')||'<div class="g">暂无</div>'}`,E=>{
 $$('[data-a]',E).forEach(r=>r.onclick=()=>({zid:openMyProfile,pwd:()=>form({cap:'模拟 · password',title:'设置微信密码',fields:[{k:'a',label:'新密码',type:'password'},{k:'b',label:'再输入一次',type:'password'}],onok:v=>{if(v.a.length<6){toast('至少 6 位');return false}if(v.a!==v.b){toast('两次不一致');return false}X.pwd='set:'+hash(v.a);save();refreshLife();toast('已设置（模拟）')}}),
  phone:()=>form({cap:'模拟 · bind',title:'绑定手机号',fields:[{k:'v',label:'手机号',type:'tel',val:X.phone}],onok:v=>{X.phone=v.v;save();refreshLife()}}),mail:()=>form({cap:'模拟 · bind',title:'绑定邮箱',fields:[{k:'v',label:'邮箱',val:X.mail}],onok:v=>{X.mail=v.v;save();refreshLife()}}),
  ver:()=>{X.verify=!X.verify;save();refreshLife()},alert:()=>{X.alert=!X.alert;save();refreshLife()}}[r.dataset.a]()));
 $$('[data-d]',E).forEach(r=>r.onclick=()=>{const d=X.devices.find(x=>x.id===r.dataset.d);if(d.cur)return;X.devices=X.devices.filter(x=>x!==d);save();refreshLife();toast('已移除设备')});
 on(E,'[data-ad]',()=>{X.devices.push({id:uid(),name:['iPad · zolie','Mac · Safari','Android 手机'][X.devices.length%3]+'（模拟）',at:Date.now()});wxNote('sys','新设备登录了你的账号（模拟）');save();refreshLife()})})}
function setBackup(){wxPage('backup','备份与恢复',()=>{const ab=localStorage.getItem('zolie.autobak');let at=0;try{at=ab?JSON.parse(ab).at:0}catch(e){}return `<div class="g" style="font-size:13px;line-height:1.7">所有数据只保存在这台手机的浏览器里。换手机、清理 Safari 之前，先导出一份备份。</div>
 <div style="display:flex;flex-direction:column;gap:10px;margin-top:18px"><div class="btn d" data-exp>导出完整备份（JSON，含图片）</div><div class="btn o" data-imp>从 JSON 恢复</div><div class="btn o" data-chat>只导出聊天记录（JSON）</div></div>
 <div class="kv" data-ab style="margin-top:14px"><span style="color:#111">每天自动备份到本机</span><div class="tog ${WXS().autobak?'on':''}"></div></div><div class="kv" data-rs><span style="color:#111">从自动备份恢复</span><span>${at?fmtFull(at):'暂无'} ›</span></div>`},E=>{
 on(E,'[data-exp]',async()=>{const blob=new Blob([JSON.stringify({app:'zolie.',ver:VER,at:Date.now(),data:S,img:await IDB.all()})],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);const d=new Date();a.download=`zolie-backup-${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);toast('备份已导出')});
 on(E,'[data-imp]',async()=>{const f=await pickFile('application/json,.json');if(!f)return;try{const j=JSON.parse(await f.text());if(!j.data||!j.data.contacts)throw 0;confirmSheet('import','导入这份备份？','当前数据会被替换为备份中的内容。','导入',async()=>{await IDB.clear();for(const k in (j.img||{}))await IDB.put(k,j.img[k]);localStorage.setItem(KEY,JSON.stringify(j.data));toast('已导入，正在重新打开');setTimeout(()=>location.reload(),700)})}catch(e){toast('这不是 zolie. 的备份文件')}});
 on(E,'[data-chat]',()=>dl('zolie-chats-'+ymd()+'.json',JSON.stringify({at:Date.now(),contacts:S.contacts.map(c=>({id:c.id,name:c.name,kind:c.kind})),chats:S.chats},null,1),'application/json'));
 on(E,'[data-ab]',()=>{WXS().autobak=!WXS().autobak;save();refreshLife()});
 on(E,'[data-rs]',()=>{const ab=localStorage.getItem('zolie.autobak');if(!ab){toast('还没有自动备份');return}confirmSheet('restore','从自动备份恢复？','会替换当前的文字数据（图片保留）。','恢复',()=>{try{const j=JSON.parse(ab);localStorage.setItem(KEY,JSON.stringify(j.data));location.reload()}catch(e){toast('自动备份已损坏')}})})})}
function autoBackup(){try{if(!WXS().autobak)return;const last=S.wx.autobak||0;if(Date.now()-last<864e5)return;S.wx.autobak=Date.now();localStorage.setItem('zolie.autobak',JSON.stringify({at:Date.now(),data:S}));saveNow()}catch(e){}}
/* notification centre */
function openNotes(){let g='all';lifePush((E,p)=>{const a=S.wx.notes.filter(n=>g==='all'||NGRP[g].includes(n.cat));
 E.innerHTML=subHead('notifications',`<div class="btn o s" data-rd>全部已读</div>`)+`<div class="chips">${[['all','全部'],['chat','聊天'],['act','互动'],['fr','好友'],['sys','系统']].map(x=>{const n=x[0]==='all'?noteUnread():noteUnread(x[0]);return `<span class="chip ${g===x[0]?'on':''}" data-g="${x[0]}">${x[1]}${n?' '+n:''}</span>`}).join('')}</div><div class="scroll lsc" data-sc>${a.length?a.map(n=>`<div class="w-hit ${n.read?'':'unr'}" data-n="${n.id}"><div class="w-eic">${I({chat:'chat',group:'grp',at:'at',quote:'quote',like:'heart',comment:'cmt',reply:'cmt',post:'moments',freq:'uadd',accept:'check',change:'user',sys:'info'}[n.cat]||'bell')}</div><div style="flex:1;min-width:0"><div class="g" style="font-size:11px">${NCAT[n.cat]||''} · ${ago(n.ts)}</div><div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(n.text)}</div></div>${n.read?'':'<i class="w-udot"></i>'}</div>`).join(''):'<div class="empty"><div class="ns">没有通知。</div></div>'}
 <div class="pad24" style="margin-top:14px"><div class="w-btnrow"><div class="btn o s" data-mute>分类免打扰</div>${a.length?'<div class="btn o s" data-clr>清空</div>':''}</div></div><div class="lend"></div></div>`;
 bindHead(E);$$('[data-g]',E).forEach(x=>x.onclick=()=>{g=x.dataset.g;p.lr()});on(E,'[data-rd]',()=>{S.wx.notes.forEach(n=>n.read=true);save();p.lr();renderTab()});on(E,'[data-clr]',()=>{S.wx.notes=S.wx.notes.filter(n=>g!=='all'&&!NGRP[g].includes(n.cat));save();p.lr();renderTab()});on(E,'[data-mute]',setNotify);
 $$('[data-n]',E).forEach(x=>x.onclick=()=>{const n=S.wx.notes.find(y=>y.id===x.dataset.n);n.read=true;save();renderTab();
  if(n.cid&&C(n.cid)&&!C(n.cid).deleted)openChat(n.cid,n.mid);else if(n.pid)openMomentById(n.pid);else if(n.cat==='freq')openReqs();else p.lr()})})}
/* favourites */
function openFavs(){let cat='全部',q='',who='';lifePush((E,p)=>{const cats=['全部','文字','图片','语音','链接','文件','位置','朋友圈','笔记'];let a=S.favs.filter(f=>(cat==='全部'||(f.type||'文字')===cat)&&(!who||f.cid===who)&&(!q||((f.text||'')+(f.note||'')+(f.src||'')).includes(q)));
 E.innerHTML=subHead('favourites',`<div class="ib" data-n>${I('plus')}</div>`)+`<div class="search" style="margin:4px 24px 6px">${I('search')}<input placeholder="搜索收藏、备注、来源" data-q value="${esc(q)}"></div><div class="chips" style="overflow-x:auto">${cats.map(c=>`<span class="chip ${cat===c?'on':''}" data-c="${c}">${c}</span>`).join('')}<span class="chip ${who?'on':''}" data-w>${who?esc(who==='me'?'我':dn(C(who))):'按联系人'}</span></div>
 <div class="scroll lsc" data-sc>${a.length?a.map(f=>`<div class="w-fav" data-f="${f.id}">${f.img?`<i style="${bg(f.img)}"></i>`:''}<div><div style="white-space:pre-wrap;max-height:66px;overflow:hidden">${esc(f.text||'')}</div>${f.note?`<div class="w-fnote">备注：${esc(f.note)}</div>`:''}<div class="g" style="font-size:11px;margin-top:4px">${esc(f.type||'文字')} · ${esc(f.src||(f.cid==='me'?S.me.name:dn(C(f.cid))))} · ${fmtTime(f.saved||f.ts)}</div></div></div>`).join(''):'<div class="empty"><div class="ns">还没有收藏。<br>长按消息可以收藏。</div></div>'}<div class="lend"></div></div>`;
 bindHead(E);$('[data-q]',E).onchange=e=>{q=e.target.value.trim();p.lr()};$$('[data-c]',E).forEach(x=>x.onclick=()=>{cat=x.dataset.c;p.lr()});
 on(E,'[data-w]',()=>{if(who){who='';p.lr();return}const ids=[...new Set(S.favs.map(f=>f.cid).filter(Boolean))];actions(ids.map(id=>({t:id==='me'?'我':dn(C(id)),fn:()=>{who=id;p.lr()}})),'按联系人筛选')});
 on(E,'[data-n]',()=>form({cap:'note',title:'新建笔记',fields:[{k:'t',label:'内容',type:'area',rows:6}],onok:v=>{if(!v.t)return false;S.favs.unshift({id:uid(),cid:'me',text:v.t,type:'笔记',ts:Date.now(),saved:Date.now(),note:'',src:'我的笔记'});save();p.lr()}}));
 $$('[data-f]',E).forEach(x=>x.onclick=()=>{const f=S.favs.find(y=>y.id===x.dataset.f);const s=openSheet(`<div class="sh"><div class="cap">${esc(f.type||'文字')} · ${fmtFull(f.saved||f.ts)}</div><div class="ns">${esc(f.src||'收藏')}</div></div><div class="sc pad24">${f.img?`<div class="photo" style="${bg(f.img)};height:180px;border-radius:12px;margin-bottom:12px"></div>`:''}<div style="white-space:pre-wrap;line-height:1.7;font-size:15px">${esc(f.text||'')}</div><div class="fld"><label>备注</label><input data-nt value="${esc(f.note||'')}" placeholder="添加备注"></div></div><div class="ft"><div class="btn o" data-del>删除</div>${f.chat&&f.mid?'<div class="btn o" data-go>原消息</div>':''}<div class="btn o" data-snd>发送</div><div class="btn d" data-ok>保存</div></div>`);
  $('[data-ok]',s).onclick=()=>{f.note=$('[data-nt]',s).value.trim();save();closeSheet();p.lr()};$('[data-del]',s).onclick=()=>{S.favs=S.favs.filter(y=>y!==f);save();closeSheet();p.lr()};on(s,'[data-go]',()=>{closeSheet();openChat(f.chat,f.mid)});
  $('[data-snd]',s).onclick=()=>{closeSheet();pickMany('发送给',sortSess(S.contacts.filter(c=>!c.deleted&&c.kind!=='help')),[],ids=>ids.forEach(id=>wxSend(id,f.img&&f.type==='图片'?{type:'img',img:f.img}:{type:'text',text:f.text})),{okT:'发送'})}})})}
/* files */
function fileCat(n){const e=(String(n).split('.').pop()||'').toLowerCase();if(['txt','md','doc','docx','rtf','pages'].includes(e))return '文档';if(['xls','xlsx','csv','numbers'].includes(e))return '表格';if(e==='pdf')return 'PDF';if(['png','jpg','jpeg','gif','webp','heic'].includes(e))return '图片';return '其他'}
function fsize(b){return b<1048576?(b/1024).toFixed(1)+' KB':(b/1048576).toFixed(1)+' MB'}
async function sendFile(cid){if(sendBlockReason(cid)){toast(sendBlockReason(cid));return}const f=await pickFile('*/*');if(!f)return;if(f.size>25*1048576){toast('文件太大（25MB 以内）');return}
 const k='wf'+uid();const ok=await VDB.put(k,f);const rec={id:'f'+uid(),name:f.name,size:fsize(f.size),bytes:f.size,mime:f.type,ts:Date.now(),from:'me',cid,key:ok?k:'',exp:Date.now()+7*864e5,saved:false,fav:false,cat:fileCat(f.name)};S.wx.files.unshift(rec);
 const m=wxSend(cid,{type:'file',name:f.name,size:rec.size,fid:rec.id,prog:0});if(!m){S.wx.files.shift();return}let pr=0;const t=setInterval(()=>{pr=Math.min(100,pr+20+Math.random()*25);m.prog=Math.round(pr);if(pr>=100){clearInterval(t);delete m.prog;save()}refreshChat()},180)}
function fileRec(fid,m){let f=fid&&S.wx.files.find(x=>x.id===fid);if(!f&&m){f={id:'f'+uid(),name:m.name,size:m.size||'',ts:m.ts,from:m.from,cid:'',key:'',body:m.body||'',sim:1,exp:m.ts+7*864e5,saved:false,fav:false,cat:fileCat(m.name)};S.wx.files.unshift(f);m.fid=f.id;save()}return f}
async function fileBlob(f){if(f.key){const b=await VDB.get(f.key);if(b)return b}if(f.sim||f.body!=null)return new Blob([`${f.name}\n\n${f.body||''}\n\n（这是模拟文件，内容由 CHAR 的描述生成）`],{type:'text/plain'});return null}
function openFile(fid,m){const f=fileRec(fid,m);if(!f){toast('文件不存在');return}lifePush((E,p)=>{const exp=f.exp&&Date.now()>f.exp&&!f.saved;
 E.innerHTML=subHead('file')+`<div class="scroll lsc" data-sc><div class="pad24"><div class="w-fhd"><div class="w-mic">${I('fileh')}</div><div class="ns" style="font-size:20px;word-break:break-all;text-align:center">${esc(f.name)}</div><div class="g" style="font-size:12px">${esc(f.cat)} · ${esc(f.size||'')}${f.sim?' · 模拟文件':''} · ${f.from==='me'?'我发送的':'收到的'}</div><div class="g" style="font-size:12px">${f.saved?'已保存，不会过期':exp?'已过期':'将在 '+Math.max(1,Math.ceil((f.exp-Date.now())/864e5))+' 天后过期'}</div></div>
 <div data-pv></div><div class="w-btnrow" style="justify-content:center;margin-top:18px"><div class="btn d s" data-v>预览</div><div class="btn o s" data-d>下载</div><div class="btn o s" data-s>${f.saved?'已保存':'保存到我的文件'}</div><div class="btn o s" data-r>重命名</div><div class="btn o s" data-f>${f.fav?'取消收藏':'收藏'}</div><div class="btn o s" data-w>转发</div><div class="btn o s" data-x>删除</div></div></div><div class="lend"></div></div>`;bindHead(E);
 on(E,'[data-v]',async()=>{if(exp){toast('文件已过期');return}const b=await fileBlob(f);const pv=$('[data-pv]',E);if(!b){pv.innerHTML='<div class="w-note">文件内容不在本机（模拟）。</div>';return}const ext=(f.name.split('.').pop()||'').toLowerCase();
  if(b.type.startsWith('text')||['txt','md','csv','json'].includes(ext)){const t=await b.text();pv.innerHTML=`<pre class="w-pre">${esc(t.slice(0,20000))}</pre>`}else if(b.type.startsWith('image')){pv.innerHTML=`<img src="${URL.createObjectURL(b)}" style="width:100%;border-radius:12px">`}else if(ext==='pdf'){pv.innerHTML=`<iframe src="${URL.createObjectURL(b)}" style="width:100%;height:420px;border:1px solid #eee;border-radius:12px"></iframe>`}else pv.innerHTML=`<div class="w-note">${esc(ext.toUpperCase())} 文件无法在网页里解析内容（模拟预览）：${esc(f.name)} · ${esc(f.size||'')}。可以下载后用其他 App 打开。</div>`});
 on(E,'[data-d]',async()=>{if(exp){toast('文件已过期，无法下载');return}const b=await fileBlob(f);if(!b){toast('文件内容不在本机');return}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.sim?f.name.replace(/\.\w+$/,'')+'.txt':f.name;document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),1500);toast('开始下载')});
 on(E,'[data-s]',()=>{if(exp){toast('已过期');return}f.saved=true;save();p.lr();toast('已保存')});on(E,'[data-f]',()=>{f.fav=!f.fav;if(f.fav)S.favs.unshift({id:uid(),cid:f.from==='me'?'me':f.cid,text:f.name,fid:f.id,type:'文件',ts:f.ts,saved:Date.now(),note:'',src:'文件'});save();p.lr()});
 on(E,'[data-r]',()=>form({cap:'rename',title:'重命名',fields:[{k:'v',label:'文件名',val:f.name}],onok:v=>{if(!v.v)return false;f.name=v.v;f.cat=fileCat(v.v);for(const k in S.chats)S.chats[k].forEach(x=>{if(x.fid===f.id)x.name=v.v});save();p.lr()}}));
 on(E,'[data-w]',()=>pickMany('转发文件',sortSess(S.contacts.filter(c=>!c.deleted&&c.kind!=='help')),[],ids=>ids.forEach(id=>wxSend(id,{type:'file',name:f.name,size:f.size,fid:f.id})),{okT:'发送'}));
 on(E,'[data-x]',()=>confirmSheet('delete','删除这个文件？','聊天里的文件消息会保留，但无法再打开。','删除',async()=>{if(f.key)await VDB.del(f.key);f.key='';f.del=true;f.body=null;f.sim=0;save();pop()}))})}
function openFiles(){let cat='全部',q='';lifePush((E,p)=>{const all=S.wx.files.filter(f=>!f.del);const a=all.filter(f=>(cat==='全部'||f.cat===cat)&&(!q||f.name.includes(q)));const soon=all.filter(f=>!f.saved&&f.exp&&f.exp>Date.now()&&f.exp-Date.now()<2*864e5);
 E.innerHTML=subHead('files',`<div class="ib" data-up>${I('plus')}</div>`)+`<div class="search" style="margin:4px 24px 6px">${I('search')}<input placeholder="搜索文件" data-q value="${esc(q)}"></div><div class="chips">${['全部','文档','表格','PDF','图片','其他'].map(c=>`<span class="chip ${cat===c?'on':''}" data-c="${c}">${c}</span>`).join('')}</div><div class="scroll lsc" data-sc>${soon.length?`<div class="w-note" style="margin:8px 24px">${soon.length} 个文件即将过期，打开后点「保存到我的文件」可以保留。</div>`:''}
 ${a.length?a.map(f=>{const exp=f.exp&&Date.now()>f.exp&&!f.saved;return `<div class="w-hit" data-f="${f.id}"><div class="w-eic">${I('fileh')}</div><div style="flex:1;min-width:0"><b style="display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(f.name)}</b><div class="g" style="font-size:11px">${esc(f.cat)} · ${esc(f.size||'')} · ${fmtTime(f.ts)} · ${f.saved?'已保存':exp?'已过期':Math.max(1,Math.ceil((f.exp-Date.now())/864e5))+' 天后过期'}${f.fav?' · 已收藏':''}${f.sim?' · 模拟':''}</div></div></div>`}).join(''):'<div class="empty"><div class="ns">还没有文件。<br>在聊天里点 + → 文件 发送。</div></div>'}<div class="lend"></div></div>`;
 bindHead(E);$('[data-q]',E).onchange=e=>{q=e.target.value.trim();p.lr()};$$('[data-c]',E).forEach(x=>x.onclick=()=>{cat=x.dataset.c;p.lr()});$$('[data-f]',E).forEach(x=>x.onclick=()=>openFile(x.dataset.f));
 on(E,'[data-up]',()=>sendFile('filehelper'))})}
/* wallet · 模拟钱包 */
function openWallet(){let flt='all';const go=$('#win').classList.contains('on')?lifePush:lifeOpen;return go((E,p)=>{const W=S.L.wallet;const [yi,fen]=money(W.bal).split('.');const tx=W.tx.filter(t=>flt==='all'||(flt==='in'&&t.amt>0)||(flt==='out'&&t.amt<0)||(flt==='tf'&&(t.kind==='tf'||/转账|转给|付款/.test(t.title)))||(flt==='shop'&&['购','食','闲','商'].includes(t.mono))||(flt==='wd'&&t.kind==='wd'));
 const mon=new Date();const mi=W.tx.filter(t=>new Date(t.ts).getMonth()===mon.getMonth()&&new Date(t.ts).getFullYear()===mon.getFullYear());const inc=mi.filter(t=>t.amt>0).reduce((n,t)=>n+t.amt,0),out=mi.filter(t=>t.amt<0).reduce((n,t)=>n-t.amt,0);
 E.innerHTML=(p.root?appHead('模拟钱包 · wallet','钱包',`<div class="ib" data-qr>${I('qr')}</div>`):subHead('模拟钱包 · wallet',`<div class="ib" data-qr>${I('qr')}</div>`))+`<div class="scroll lsc" data-sc>
 <div class="wcard"><div class="wt"><span class="wl">zolie<i>.</i></span><span class="cap" style="color:#888">模拟钱包</span></div><div class="wb"><div class="cap" style="color:#777">余额 · 虚拟</div><div class="wm">¥ ${yi}<span>.${fen}</span></div></div><div class="wf"><span>不涉及真实资金</span><span>${esc(S.me.name)}</span></div><div class="wo"></div></div>
 <div class="w-wbt">${[['wallet','充值','tp'],['down','提现','wd'],['qr','收付款','qr'],['fwd2','转账','tr'],['list','账单','bill'],['card','卡包','card']].map(x=>`<div data-a="${x[2]}"><span>${I(x[0])}</span>${x[1]}</div>`).join('')}</div>
 <div class="w-ctx" style="margin:6px 24px"><div><b>¥${z2(inc)}</b><span>本月收入</span></div><div><b>¥${z2(out)}</b><span>本月支出</span></div><div><b>${W.tx.length}</b><span>笔记录</span></div></div>
 <div class="chips">${[['all','全部'],['in','收入'],['out','支出'],['tf','转账'],['shop','消费'],['wd','提现']].map(x=>`<span class="chip ${flt===x[0]?'on':''}" data-f="${x[0]}">${x[1]}</span>`).join('')}</div>
 ${tx.length?`<div class="lst">${tx.slice(0,150).map(t=>`<div class="li" data-t="${t.id}">${mono({mono:t.mono||(t.title||'?').slice(0,1)},'av')}<div class="tx wx"><div><b>${esc(t.title)}</b><span>${fmtFull(t.ts)}${t.sub?' · '+esc(t.sub):''}${t.st?' · '+esc(t.st):''}</span></div><b class="${t.amt<0?'neg':''}">${t.amt<0?'− ':'+ '}${money(Math.abs(t.amt))}</b></div></div>`).join('')}</div>`:'<div class="empty le" style="padding-top:20px"><div class="ns">没有符合条件的账单。</div></div>'}<div class="lend"></div></div>`;
 bindHead(E);$$('[data-f]',E).forEach(x=>x.onclick=()=>{flt=x.dataset.f;p.lr()});on(E,'[data-qr]',openPayCode);
 $$('[data-a]',E).forEach(x=>x.onclick=()=>({tp:()=>rechargeForm(),wd:withdrawForm,qr:openPayCode,tr:transferForm,bill:()=>{flt='all';p.lr()},card:openCards}[x.dataset.a]()));
 $$('[data-t]',E).forEach(r=>{const t=W.tx.find(x=>x.id===r.dataset.t);r.onclick=()=>{const s=openSheet(`<div class="sh"><div class="cap">模拟钱包 · ${fmtFull(t.ts)}</div><div class="ns">${esc(t.title)}</div></div><div class="pad24"><div class="w-amt">${t.amt<0?'−':'+'} ¥${money(Math.abs(t.amt))}</div><div class="kv ro"><span>类型</span><span>${t.amt<0?'支出':'收入'}</span></div><div class="kv ro"><span>状态</span><span>${esc(t.st||'已完成')}</span></div><div class="kv ro"><span>说明</span><span>${esc(t.sub||'—')}</span></div><div class="kv ro"><span>交易单号</span><span>${esc(String(t.id).toUpperCase())}</span></div></div><div class="ft"><div class="btn o" data-d>删除记录</div><div class="btn d" data-x>好</div></div>`);$('[data-x]',s).onclick=closeSheet;$('[data-d]',s).onclick=()=>{W.tx=W.tx.filter(x=>x!==t);save();closeSheet();p.lr()}}})})}
function withdrawForm(){form({cap:'模拟钱包 · withdraw',title:'提现到模拟银行卡',okT:'提现',fields:[{k:'a',label:'金额 · 元 · 余额 ¥'+money(S.L.wallet.bal),type:'number'}],onok:v=>{const a=r2(parseFloat(v.a));if(!(a>0)){toast('输入金额');return false}if(a>S.L.wallet.bal){toast('余额不足');return false}
 S.L.wallet.bal=r2(S.L.wallet.bal-a);walletTx({title:'提现',sub:'模拟钱包 · 到 模拟银行卡 •••• 0000',amt:-a,mono:'提',kind:'wd',st:'已到账（模拟）'});save();refreshLife();toast('已提现 ¥'+money(a)+'（模拟）')}})}
function openPayCode(){let mode='pay',amt=0;lifePush((E,p)=>{E.innerHTML=subHead('模拟钱包 · 收付款')+`<div class="pad24"><div class="chips" style="padding:0 0 12px">${[['pay','付款码'],['rec','收款码']].map(x=>`<span class="chip ${mode===x[0]?'on':''}" data-m="${x[0]}">${x[1]}</span>`).join('')}</div><div class="w-qrc">${mode==='pay'?`<div class="w-bar">${Array.from({length:46},(_,i)=>`<i style="width:${1+hash(S.me.zid+i+Math.floor(Date.now()/6e4))%3}px"></i>`).join('')}</div><div class="g" style="font-size:12px;letter-spacing:2px">${String(hash(S.me.zid+Math.floor(Date.now()/6e4))).padStart(10,'0').replace(/(\d{4})/g,'$1 ')}</div>${qrSVG('pay:'+S.me.zid+Math.floor(Date.now()/6e4))}<div class="g" style="font-size:12px">模拟付款码 · 每分钟刷新 · 不能用于真实支付</div>`:`${qrSVG('rec:'+S.me.zid+amt)}<div style="font-size:26px;font-weight:300">${amt?'¥'+money(amt):'金额由对方输入'}</div><div class="g" style="font-size:12px">模拟收款码 · ${esc(S.me.name)}</div>`}</div>
 ${mode==='rec'?`<div class="w-btnrow" style="justify-content:center"><div class="btn o s" data-amt>${amt?'清除金额':'设置金额'}</div><div class="btn o s" data-ask>向好友收款</div></div>`:'<div class="w-btnrow" style="justify-content:center"><div class="btn o s" data-tr>转账给好友</div></div>'}</div>`;bindHead(E);
 $$('[data-m]',E).forEach(x=>x.onclick=()=>{mode=x.dataset.m;p.lr()});on(E,'[data-amt]',()=>{if(amt){amt=0;p.lr();return}form({cap:'amount',title:'设置金额',fields:[{k:'a',label:'金额',type:'number'}],onok:v=>{const a=r2(parseFloat(v.a));if(!(a>0))return false;amt=a;p.lr()}})});on(E,'[data-ask]',collectForm);on(E,'[data-tr]',transferForm)})}
/* card pack */
function openCards(){S.wx.cards=S.wx.cards||[{id:'zc',name:'zolie. 会员卡',sub:'模拟会员 · 积分 120',no:'8800 '+String(hash(S.me.zid)%10000).padStart(4,'0')},{id:'bk',name:'白日面包房',sub:'集点卡 · 3 / 10',no:'BK 0312'}];
 const avail=[['cf','安静咖啡 集点卡','集点卡 · 0 / 8'],['lib','城市图书馆 借阅证','借阅证'],['gym','街角健身房','月卡（模拟）']];
 wxPage('card pack','卡包',()=>`${S.wx.cards.map(c=>`<div class="w-cardi" data-c="${c.id}"><b>${esc(c.name)}</b><span>${esc(c.sub)}</span><em>${esc(c.no||'')}</em></div>`).join('')||'<div class="empty"><div class="ns">卡包是空的。</div></div>'}<div class="btn o" style="margin-top:16px" data-add>添加卡券</div><div class="g" style="font-size:11.5px;margin-top:10px">卡包里的卡券都是模拟的。</div>`,E=>{
 $$('[data-c]',E).forEach(x=>x.onclick=()=>{const c=S.wx.cards.find(y=>y.id===x.dataset.c);const s=openSheet(`<div class="sh"><div class="cap">模拟卡券</div><div class="ns">${esc(c.name)}</div></div><div class="pad24"><div class="w-qrc"><div class="w-bar">${Array.from({length:40},(_,i)=>`<i style="width:${1+hash(c.id+i)%3}px"></i>`).join('')}</div><div class="g">${esc(c.no||c.id)}</div><div>${esc(c.sub)}</div></div></div><div class="ft"><div class="btn o" data-d>删除</div><div class="btn d" data-x>好</div></div>`);$('[data-x]',s).onclick=closeSheet;$('[data-d]',s).onclick=()=>{S.wx.cards=S.wx.cards.filter(y=>y!==c);save();closeSheet();refreshLife()}});
 on(E,'[data-add]',()=>actions(avail.filter(a=>!S.wx.cards.some(c=>c.id===a[0])).map(a=>({t:a[1],ic:'card',fn:()=>{S.wx.cards.push({id:a[0],name:a[1],sub:a[2],no:a[0].toUpperCase()+' '+String(hash(a[0]+S.me.zid)%10000).padStart(4,'0')});save();refreshLife()}})),'添加卡券'))})}
function walletTx(t){if(!/模拟/.test(t.sub||''))t.sub='模拟钱包 · '+(t.sub||'');S.L.wallet.tx.unshift(Object.assign({id:uid(),ts:Date.now()},t));S.L.wallet.tx=S.L.wallet.tx.slice(0,300)}
/* ============ window / tabs ============ */
const WT=[['微信','chat'],['通讯录','user'],['发现','compass'],['我','me']];
function renderWin(){const W=$('#win');const keep=stack.map(p=>p.el);W.innerHTML=`<div class="tabc"></div><div class="tab">${WT.map((t,i)=>`<div class="${i===tabIdx?'on':''}" data-t="${i}">${I(t[1])}${t[0]}</div>`).join('')}</div><div class="hi"></div><div class="hiz" data-home></div>`;
 keep.forEach(e=>W.appendChild(e));$$('.tab [data-t]',W).forEach(d=>d.onclick=()=>{if(tabIdx===+d.dataset.t&&tabIdx===0){const L=$('#win .tabc [data-list]');if(L)L.scrollTop=0}tabIdx=+d.dataset.t;wSel=null;renderWin()});
 const hz=$('[data-home]',W);let y0=null;hz.onpointerdown=e=>{y0=e.clientY;hz.setPointerCapture(e.pointerId)};hz.onpointerup=e=>{if(y0!=null)closeApp();y0=null};renderTab();bringHiTop()}
function renderTab(){const T=$('#win .tabc');if(!T)return;[wxHome,wxContacts,wxDiscover,wxMe][tabIdx](T);
 const _sb=T.querySelector('.sb');if(_sb){const w=_sb.parentElement;if(!(w.nextElementSibling&&w.nextElementSibling.classList.contains('tbk'))){w.insertAdjacentHTML('afterend',`<div class="tbk"><div class="bkb tap" data-closeapp>${I('back')}<span>主屏</span></div></div>`);w.nextElementSibling.querySelector('[data-closeapp]').onclick=closeApp}}
 const b=[totalUnread(),S.wx.reqs.filter(r=>r.dir==='in'&&r.st==='wait').length,S.wx.momNotes.filter(n=>!n.read).length,0];
 $$('#win .tab [data-t]').forEach(d=>{const i=+d.dataset.t;d.classList.toggle('on',i===tabIdx);let e=d.querySelector('.badge');if(b[i]){if(!e){d.insertAdjacentHTML('beforeend','<span class="badge"></span>');e=d.querySelector('.badge')}e.textContent=b[i]>99?'99+':b[i]}else if(e)e.remove()})}
function openApp(t){tabIdx=t;stack.splice(0).forEach(p=>p.el.remove());curChat=null;wSel=null;renderWin();$('#win').classList.add('on')}
APPS.msg.n='微信';APPS.archive.go=()=>{openApp(1);setTimeout(openArchive,60)};
(function wxBoot(){const _l=load;load=function(){_l();wxEnsure();S.wx.sec.logins.unshift({ts:Date.now(),dev:'iPhone · Safari（本机）'});S.wx.sec.logins=S.wx.sec.logins.slice(0,30);setTimeout(()=>{autoBackup();momSchedTick()},1500)}})();

/* ============ ZOLIE WORLDBOOK · 世界书 (20261215a) ============ */
Object.assign(ICONS,{wb_book:'<path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5z"/><path d="M12 6.5v13"/>',
wb_copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
wb_trash:'<path d="M5 7h14M9 7V4.5h6V7M7 7l1 13h8l1-13"/>',wb_x:'<path d="M6 6l12 12M18 6L6 18"/>',wb_edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
wb_move:'<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><path d="M10 13.5h6M13.5 11l2.5 2.5-2.5 2.5"/>',
wb_off:'<circle cx="12" cy="12" r="8"/><path d="M6.5 17.5l11-11"/>',wb_on:'<circle cx="12" cy="12" r="8"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>',
wb_test:'<path d="M4 6h16M4 12h10M4 18h7"/><circle cx="17.5" cy="16.5" r="3"/><path d="M19.7 18.7L21 20"/>',
wb_set:'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
wb_file:'<path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4"/>',wb_paste:'<rect x="6" y="5" width="12" height="16" rx="2"/><path d="M9 5V3.5h6V5"/><path d="M9 11h6M9 15h4"/>',
wb_folder:'<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',wb_send:'<path d="M12 19V5M6 11l6-6 6 6"/>',
wb_check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',wb_pin:'<path d="M9 4h6l-1 5 3 3H7l3-3z"/><path d="M12 12v8"/>',wb_sort:'<path d="M7 5v14M4 16l3 3 3-3M17 19V5M14 8l3-3 3 3"/>',
wb_back:'<path d="M15 5l-7 7 7 7"/>',wb_plus:'<path d="M12 5v14M5 12h14"/>',wb_more:'<circle cx="6" cy="12" r=".7"/><circle cx="12" cy="12" r=".7"/><circle cx="18" cy="12" r=".7"/>',
wb_search:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',wb_down:'<path d="M12 4v10M8 10l4 4 4-4M5 18h14"/>',wb_up:'<path d="M12 18V8M8 12l4-4 4 4M5 4h14"/>',
wb_link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'});
const WBSET0={depth:4,cs:false,ww:true,budget:2048,over:'trunc',rec:false,recMax:2};
const WBPAPER=[['plain','素白'],['line','横线'],['sq','方格'],['kraft','米白']];
const WBOVER={trunc:'按优先级截断',skip:'跳过放不下的条目',all:'全部插入（忽略预算）'};
const WBSORT={edit:'按最近编辑',name:'按书名',count:'按条目数',created:'按创建时间'};
const WBCHEV='<svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
function wbDef(){return{v:1,books:[],folders:[],chatOff:{},chatAdd:{},sort:'edit',tab:'all',ff:''}}
function wbNE(e){e=e&&typeof e==='object'?e:{};e.id=e.id||'we'+uid();e.title=str(e.title||'',80);
 e.keys=(Array.isArray(e.keys)?e.keys:String(e.keys||'').split(/[,，、\n]/)).map(k=>String(k).trim()).filter(Boolean).filter((k,i,a)=>a.indexOf(k)===i).slice(0,60);
 e.content=String(e.content==null?'':e.content);e.constant=!!e.constant;e.pri=Number.isFinite(+e.pri)?Math.max(0,Math.min(999,Math.round(+e.pri))):50;
 e.pos=e.pos==='before'?'before':'after';e.on=e.on!==false;e.created=e.created||Date.now();e.updated=e.updated||e.created;return e}
function wbNB(b){b=b&&typeof b==='object'?b:{};b.id=b.id||'wb'+uid();b.name=str(b.name||'',40)||'未命名';b.desc=str(b.desc||'',300);
 b.paper=WBPAPER.some(p=>p[0]===b.paper)?b.paper:'plain';b.chars=Array.isArray(b.chars)?b.chars.filter(Boolean):[];b.scope=b.scope==='bound'&&b.chars.length?'bound':(b.scope==='bound'?'bound':'global');
 b.folder=b.folder||'';b.on=b.on!==false;b.created=b.created||Date.now();b.updated=b.updated||b.created;b.set=Object.assign({},WBSET0,b.set||{});
 b.set.depth=Math.max(1,Math.min(50,Math.round(+b.set.depth)||4));b.set.budget=Math.max(256,Math.min(8192,Math.round(+b.set.budget)||2048));b.set.recMax=Math.max(1,Math.min(5,Math.round(+b.set.recMax)||2));if(!WBOVER[b.set.over])b.set.over='trunc';
 b.entries=(Array.isArray(b.entries)?b.entries:[]).map(wbNE);return b}
function wbEnsure(){const d=wbDef();const old=S.wb&&typeof S.wb==='object'?S.wb:{};S.wb=Object.assign(d,old);const W=S.wb;
 W.books=(Array.isArray(W.books)?W.books:[]).map(wbNB);W.folders=(Array.isArray(W.folders)?W.folders:[]).filter(f=>f&&f.id).map(f=>({id:f.id,name:str(f.name,20)||'分类'}));
 if(!W.chatOff||typeof W.chatOff!=='object')W.chatOff={};if(!W.chatAdd||typeof W.chatAdd!=='object')W.chatAdd={};if(!WBSORT[W.sort])W.sort='edit';
 // migrate any older worldbook-like data so nothing is lost
 if(!W.migrated){for(const k of ['worldbook','worldbooks','worldBooks','lore','lorebook','wbooks','world']){const v=S[k];if(v==null)continue;try{const bs=wbParseObj(v,'旧世界书');bs.forEach(b=>{b.name=b.name||'旧世界书';W.books.push(wbNB(b))})}catch(e){}}
  S.contacts.forEach(c=>{for(const k of ['world','worldbook','lore','setting','worldSetting']){const v=c[k];if(v==null||v==='')continue;
    if(typeof v==='string'){W.books.push(wbNB({name:(c.name||'角色')+' · 设定',desc:'由旧版档案设定迁移',scope:'bound',chars:[c.id],entries:[{title:(c.name||'角色')+'的设定',content:v,constant:true,pri:80,pos:'before'}]}))}
    else{try{wbParseObj(v,(c.name||'角色')+' · 设定').forEach(b=>{b.scope='bound';b.chars=[c.id];W.books.push(wbNB(b))})}catch(e){}}}});
  W.migrated=1}
 W.books.forEach(b=>{if(b.folder&&!W.folders.some(f=>f.id===b.folder))b.folder=''})}
const WB=()=>S.wb;
const wbBook=id=>S.wb.books.find(b=>b.id===id);
function wbTok(t){t=String(t||'');const re=/[\u3000-\u9fff\uac00-\ud7af\uff00-\uffef]/g;const cjk=(t.match(re)||[]).length;const rest=t.replace(re,' ');const w=(rest.match(/[A-Za-z0-9_]+/g)||[]).length;const p=(rest.match(/[^\sA-Za-z0-9_]/g)||[]).length;return Math.ceil(cjk*1.3+w*1.3+p*.5)}
const wbETok=e=>wbTok(e.content)+(e.title?wbTok(e.title)+2:0);
function wbK(n){n=Math.round(+n||0);return n>=1000?(n/1000).toFixed(1).replace(/\.0$/,'')+'k':String(n)}
const wbBTok=b=>b.entries.reduce((s,e)=>s+wbETok(e),0);
const wbIsCJK=s=>/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(s);
const wbEscRe=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
/* keyword match. whole-word: Latin keys need word boundaries; CJK keys don't count when the hit sits inside a longer keyword of the same book (「海」 vs 「海川」). */
function wbFind(text,key,set,allKeys){if(!key||!text)return false;const cs=!!set.cs;const T=cs?text:text.toLowerCase(),K=cs?key:key.toLowerCase();
 if(!T.includes(K))return false;if(!set.ww)return true;
 if(!wbIsCJK(K)){try{return new RegExp('(^|[^\\p{L}\\p{N}_])'+wbEscRe(key)+'(?=$|[^\\p{L}\\p{N}_])','u'+(cs?'':'i')).test(text)}catch(e){return true}}
 const longer=(allKeys||[]).map(k=>cs?k:k.toLowerCase()).filter(L=>L.length>K.length&&L.includes(K));
 let i=T.indexOf(K);while(i>=0){let inside=false;for(const L of longer){let j=L.indexOf(K);while(j>=0){if(i-j>=0&&T.substr(i-j,L.length)===L){inside=true;break}j=L.indexOf(K,j+1)}if(inside)break}if(!inside)return true;i=T.indexOf(K,i+1)}return false}
/* scan: books + function(depth)->text. returns rows sorted for display and the inserted list */
function wbScan(books,scanText){const rows=[];
 books.forEach(b=>{const set=b.set;const text=scanText(set.depth,b)||'';const allKeys=b.entries.flatMap(e=>e.keys);const hit=new Map();
  b.entries.forEach(e=>{if(e.constant){if(e.on)hit.set(e.id,{b,e,kind:'const',keys:[]});return}const mk=e.keys.filter(k=>wbFind(text,k,set,allKeys));if(mk.length){if(e.on)hit.set(e.id,{b,e,kind:'key',keys:mk});else rows.push({b,e,kind:'dis',keys:mk})}});
  if(set.rec){let front=[...hit.values()];for(let lv=1;lv<=set.recMax&&front.length;lv++){const next=[];
    b.entries.forEach(e=>{if(!e.on||e.constant||hit.has(e.id))return;const src=front.find(h=>e.keys.some(k=>wbFind(h.e.content,k,set,allKeys)));if(src){const r={b,e,kind:'rec',keys:e.keys.filter(k=>wbFind(src.e.content,k,set,allKeys)),from:src.e.title||'条目',lv};hit.set(e.id,r);next.push(r)}});front=next}}
  const hs=[...hit.values()].sort((x,y)=>y.e.pri-x.e.pri);let acc=0,stop=false;
  hs.forEach(h=>{h.tok=wbETok(h.e);if(set.over==='all'){h.in=true;acc+=h.tok}else if(!stop&&acc+h.tok<=set.budget){h.in=true;acc+=h.tok}else{h.in=false;h.kind2='over';if(set.over==='trunc')stop=true}rows.push(h)});
  b.entries.forEach(e=>{if(!hit.has(e.id)&&!rows.some(r=>r.e===e))rows.push({b,e,kind:e.on?'miss':'off',keys:[]})})});
 const ins=rows.filter(r=>r.in).sort((x,y)=>y.e.pri-x.e.pri);const rank={const:0,key:0,rec:0,dis:2,off:3,miss:3};
 const disp=[...ins,...rows.filter(r=>(r.kind==='const'||r.kind==='key'||r.kind==='rec')&&!r.in),...rows.filter(r=>r.kind==='dis').sort((x,y)=>y.e.pri-x.e.pri),...rows.filter(r=>r.kind==='miss'||r.kind==='off').sort((x,y)=>y.e.pri-x.e.pri)];
 return{rows:disp,ins,tokens:ins.reduce((s,r)=>s+r.tok,0),budget:books.reduce((s,b)=>s+b.set.budget,0)}}
function wbWhy(r){const pos=r.e.pos==='before'?'人设之前':'人设之后';const ks=r.keys.map(k=>'「'+k+'」').join('');
 if(r.kind==='dis')return `关键词${ks} · 条目已停用，不会插入`;if(r.kind==='off')return '条目已停用';if(r.kind==='miss')return '未命中';
 const base=r.kind==='const'?'常驻':r.kind==='rec'?`递归命中 · 由「${r.from}」带出`:`关键词${ks}`;return r.in?`${base} · ${pos}`:`${base} · 超出预算，未插入`}
/* which books apply to a chat (whoId = speaking member in groups) */
function wbChatIds(cid,whoId){const c=C(cid);if(!c)return[];if(isGroup(c))return whoId?[whoId]:(c.members||[]).map(m=>m.id);return[cid]}
function wbChatList(cid){const ids=wbChatIds(cid);const off=S.wb.chatOff[cid]||[],add=S.wb.chatAdd[cid]||[];
 return S.wb.books.filter(b=>b.on&&(b.scope==='global'||b.chars.some(x=>ids.includes(x))||add.includes(b.id))).map(b=>({b,act:!off.includes(b.id),added:add.includes(b.id)&&!(b.scope==='global'||b.chars.some(x=>ids.includes(x)))}))}
function wbActive(cid,whoId){const ids=wbChatIds(cid,whoId);const off=S.wb.chatOff[cid]||[],add=S.wb.chatAdd[cid]||[];
 return S.wb.books.filter(b=>b.on&&!off.includes(b.id)&&(b.scope==='global'||b.chars.some(x=>ids.includes(x))||add.includes(b.id)))}
function wbSub(t,cname){return String(t||'').replace(/\{\{\s*char\s*\}\}/gi,cname||'角色').replace(/\{\{\s*user\s*\}\}/gi,S.me.name)}
function wbChatScan(cid,whoId,ctx,extra){const books=wbActive(cid,whoId);if(!books.length)return null;
 const lines=(ctx||[]).map(m=>typeof m==='string'?m:m.content);if(extra)lines.push(extra);return wbScan(books,d=>lines.slice(-d).join('\n'))}
/* called by genReply: returns {before,after,tokens,titles} or null */
function wbInject(cid,whoId,ctx,tc){try{const r=wbChatScan(cid,whoId,ctx);if(!r||!r.ins.length)return null;const nm=tc?tc.name:'';
  const f=x=>`【${x.e.title||'设定'}】${wbSub(x.e.content,nm)}`;const before=r.ins.filter(x=>x.e.pos==='before').map(f).join('\n'),after=r.ins.filter(x=>x.e.pos!=='before').map(f).join('\n');
  S.wb.last=S.wb.last||{};S.wb.last[cid]={at:Date.now(),tok:r.tokens,n:r.ins.length};return{before,after,tokens:r.tokens,titles:r.ins.map(x=>x.e.title)}}catch(e){return null}}
function wbChatText(cid,n){return (S.chats[cid]||[]).filter(m=>!m.recalled&&m.from!=='sys').slice(-(n||50)).map(m=>(typeof mText==='function'?mText(m):m.text)||'')}
/* for generated app content (gen): books of all current roles, scanning the ask */
function wbGenText(ask){try{const ids=roles().map(c=>c.id);const books=S.wb.books.filter(b=>b.on&&(b.scope==='global'||b.chars.some(x=>ids.includes(x))));if(!books.length)return '';
  const r=wbScan(books,()=>String(ask||'')+'\n'+(typeof roleBrief==='function'?roleBrief():''));if(!r.ins.length)return '';
  return '\n【世界书设定，生成内容要与之相符】\n'+r.ins.map(x=>`【${x.e.title||'设定'}】${wbSub(x.e.content,'角色')}`).join('\n')}catch(e){return ''}}
/* ---- import / export ---- */
function wbMapE(x){if(!x||typeof x!=='object')return null;let keys=x.keys||x.key||x.keywords||x.triggers||[];if(typeof keys==='string')keys=keys.split(/[,，、]/);
 const sec=Array.isArray(x.keysecondary)?[]:[];const ext=x.extensions||{};
 let pos=x.pos;if(pos!=='before'&&pos!=='after'){const p=x.position!=null?x.position:ext.position;pos=(p===0||p==='0'||p==='before_char'||p==='before')?'before':'after'}
 let on=x.on;if(on==null)on=x.enabled!=null?!!x.enabled:x.disable!=null?!x.disable:true;
 const pri=x.pri!=null?x.pri:x.priority!=null?x.priority:x.order!=null?x.order:x.insertion_order!=null?x.insertion_order:50;
 const content=x.content!=null?x.content:x.text!=null?x.text:x.entry||'';const title=x.title||x.comment||x.name||x.memo||(Array.isArray(keys)&&keys[0])||String(content).slice(0,12)||'条目';
 return wbNE({title:String(title),keys:(Array.isArray(keys)?keys:[]).concat(sec).map(String),content:String(content),constant:!!x.constant,pri:Math.max(0,Math.min(999,+pri||0)),pos,on})}
function wbBookFromEntries(name,ents,src){const b={name,entries:ents.map(wbMapE).filter(Boolean)};src=src||{};
 if(src.desc||src.description)b.desc=String(src.desc||src.description);if(src.paper)b.paper=src.paper;
 const set={};if(src.set)Object.assign(set,src.set);if(src.scan_depth!=null)set.depth=+src.scan_depth;if(src.token_budget!=null)set.budget=+src.token_budget;if(src.recursive_scanning!=null)set.rec=!!src.recursive_scanning;b.set=set;return b}
function wbParseObj(j,fname){fname=fname||'导入的世界书';if(j==null)return[];
 if(typeof j==='string')return wbParseText(j,fname);
 if(Array.isArray(j)){if(j.length&&j.every(x=>x&&typeof x==='object'&&(x.entries||x.books)))return j.flatMap(x=>wbParseObj(x,fname));return[wbBookFromEntries(fname,j)]}
 if(typeof j!=='object')return[];
 if(Array.isArray(j.books))return j.books.flatMap(x=>wbParseObj(x,fname));
 if(j.data&&j.data.character_book)return wbParseObj(Object.assign({name:j.data.character_book.name||((j.data.name||'角色')+' 的世界书')},j.data.character_book),fname);
 if(j.character_book)return wbParseObj(Object.assign({name:j.character_book.name||fname},j.character_book),fname);
 if(j.entries&&!Array.isArray(j.entries)&&typeof j.entries==='object'){const es=Object.values(j.entries).sort((a,b)=>((a&&a.displayIndex)||0)-((b&&b.displayIndex)||0)||((a&&a.uid)||0)-((b&&b.uid)||0));return[wbBookFromEntries(j.name||j.title||fname,es,j)]}
 if(Array.isArray(j.entries))return[wbBookFromEntries(j.name||j.title||fname,j.entries,j)];
 if(j.content||j.keys||j.key)return[wbBookFromEntries(fname,[j])];return[]}
function wbParseText(t,fname){t=String(t||'').trim();if(!t)return[];if(/^[\[{]/.test(t)){const j=parseJSON(t);if(j!=null)return wbParseObj(j,fname)}
 const paras=t.split(/\n\s*\n+/).map(s=>s.trim()).filter(Boolean);const es=paras.map(p=>{const m=p.match(/^([^：:\n]{1,40})[：:]\s*([\s\S]+)$/);if(m)return{title:m[1].trim(),keys:[m[1].trim()],content:m[2].trim()};return{title:p.slice(0,12),keys:[],content:p}});
 return es.length?[wbBookFromEntries(fname,es)]:[]}
function wbParse(text,fname){try{const bs=wbParseText(text,fname).map(b=>wbNB(b)).filter(b=>b.entries.length);return bs}catch(e){return[]}}
function wbImport(bs,mode,target){let n=0;const W=S.wb;
 bs.forEach(nb=>{let dst=target?wbBook(target):(mode==='merge'?W.books.find(b=>b.name.trim()===nb.name.trim()):null);
  if(dst){nb.entries.forEach(e=>{if(dst.entries.some(x=>x.title===e.title&&x.content===e.content))return;e.id='we'+uid();dst.entries.push(e);n++});dst.updated=Date.now()}
  else{let nm=nb.name,i=2;while(W.books.some(b=>b.name===nm))nm=nb.name+' ('+(i++)+')';nb.name=nm;nb.id='wb'+uid();nb.entries.forEach(e=>e.id='we'+uid());nb.created=nb.updated=Date.now();nb.scope='global';nb.chars=[];nb.folder='';W.books.unshift(nb);n+=nb.entries.length}});
 save();return n}
function wbExportZ(books){return JSON.stringify(books.length===1?Object.assign({zolie:'worldbook',v:1},wbPlain(books[0])):{zolie:'worldbooks',v:1,books:books.map(wbPlain)},null,1)}
function wbPlain(b){return{name:b.name,desc:b.desc,paper:b.paper,set:b.set,entries:b.entries.map(e=>({title:e.title,keys:e.keys,content:e.content,constant:e.constant,pri:e.pri,pos:e.pos,on:e.on}))}}
function wbExportST(b){const entries={};b.entries.forEach((e,i)=>{entries[i]={uid:i,key:e.keys.slice(),keysecondary:[],comment:e.title,content:e.content,constant:e.constant,vectorized:false,selective:true,selectiveLogic:0,addMemo:true,order:e.pri,position:e.pos==='before'?0:1,disable:!e.on,excludeRecursion:false,preventRecursion:false,delayUntilRecursion:false,probability:100,useProbability:true,depth:4,group:'',groupOverride:false,groupWeight:100,scanDepth:b.set.depth,caseSensitive:b.set.cs,matchWholeWords:b.set.ww,useGroupScoring:null,automationId:'',role:null,sticky:0,cooldown:0,delay:0,displayIndex:i}});
 return JSON.stringify({name:b.name,description:b.desc,entries},null,2)}

/* ---- worldbook UI ---- */
function wbCover(t,paper,small){return `<div class="wb-cv ${paper||'plain'}${small?' sm':''}"><div class="wb-cvt ns" style="font-size:${small?13:19}px">${esc(t)}</div>${small?'':'<div class="wb-cvr"></div>'}</div>`}
function wbTbk(lbl,right){return `<div class="tbk"><div class="bkb tap" data-back>${I('back')}<span>${esc(lbl)}</span></div><div style="flex:1"></div>${right||''}</div>`}
const wbIb=(n,a)=>`<div class="ib" ${a||''}>${I(n)}</div>`;
const wbTog=(on,a)=>`<div class="tog${on?' on':''}" ${a||''}></div>`;
function wbScopeTag(b){if(!b.on)return '已停用';if(b.scope==='global')return '全局';const ns=b.chars.map(id=>C(id)).filter(c=>c&&!c.deleted).map(dn);return ns.length?'绑定 · '+ns.slice(0,2).join('、')+(ns.length>2?' 等':''):'绑定 · 未选角色'}
function wbOpen(){lifeOpen(wbLib)}
function wbSorted(list){const s=S.wb.sort;return list.slice().sort((a,b)=>s==='name'?a.name.localeCompare(b.name,'zh'):s==='count'?b.entries.length-a.entries.length:s==='created'?b.created-a.created:b.updated-a.updated)}
let wbQ='';
function wbLibList(){const W=S.wb;let L=W.books;const t=W.tab;
 if(t==='global')L=L.filter(b=>b.on&&b.scope==='global');else if(t==='role')L=L.filter(b=>b.on&&b.scope==='bound');else if(t==='off')L=L.filter(b=>!b.on);
 if(W.ff)L=L.filter(b=>W.ff==='__none'?!b.folder:b.folder===W.ff);
 const q=wbQ.trim().toLowerCase();const hits={};if(q){L=L.filter(b=>{const n=b.entries.filter(e=>(e.title+' '+e.keys.join(' ')+' '+e.content).toLowerCase().includes(q)).length;hits[b.id]=n;return (b.name+' '+b.desc).toLowerCase().includes(q)||n>0})}
 return{L:wbSorted(L),hits}}
function wbGridHTML(){const {L,hits}=wbLibList();const ents=L.reduce((s,b)=>s+b.entries.length,0);const W=S.wb;const fo=W.ff?(W.ff==='__none'?'未分类':(W.folders.find(f=>f.id===W.ff)||{}).name):'';
 const sum=`<div class="wb-sum"><span>${fo?`<span class="wb-ffc" data-ffx>${esc(fo)} ${I('x','width:11px;height:11px;vertical-align:-1px')}</span> · `:''}<span class="it">${L.length}</span> 本书 · <span class="it">${ents}</span> 条条目</span><span class="g" data-sort>${WBSORT[W.sort]} ${I('wb_sort','width:14px;height:14px;stroke:#999;vertical-align:-2px')}</span></div>`;
 const grid=L.length?`<div class="wb-grid">${L.map(b=>`<div class="wb-bk${b.on?'':' off'}" data-b="${b.id}">${wbCover(b.name,b.paper)}<div class="wb-bkn ns">${esc(b.name)}</div><div class="wb-bkm"><span>${esc(wbQ&&hits[b.id]?'命中 '+hits[b.id]+' 条':wbScopeTag(b))}</span><span class="it">${b.entries.length}</span> 条</div></div>`).join('')}</div>`
  :`<div class="wb-none ns">${wbQ?'没有找到相关的书或条目。':'这里还没有书。'}</div>`;
 return sum+`<div class="scroll wb-sc" data-sc>${grid}<div class="lend"></div></div>`}
function wbLib(E,p){const W=S.wb;const tabs=`<div class="seg ul">${[['all','全部'],['global','全局'],['role','角色'],['off','已停用']].map(t=>`<span class="${W.tab===t[0]?'on':''}" data-tab="${t[0]}">${t[1]}</span>`).join('')}</div>`;
 if(!W.books.length){E.innerHTML=appHead('WORLDBOOK','世界书',wbIb('plus','data-new'))+tabs+`<div class="wb-empty"><div class="wb-pp"><div class="wb-pp2"></div><div class="wb-pp1"><div class="l1"></div><div class="l2"></div><div class="l2" style="width:62%"></div></div></div>
 <div class="ns" style="font-size:20px;margin-top:34px">还没有世界书。</div><p>把城市、店铺、人物的旧事写成条目，<br>聊天时提到关键词，角色就会想起来。</p>
 <div class="lebt"><div class="btn d" data-new>新建一本</div><div class="btn o" data-imp>导入 JSON</div></div>
 <div class="wb-tip"><span class="cap">示例</span><div>${['海川市','旧港书店','林一的往事'].map(x=>`<span data-ex="${x}">「${x}」</span>`).join(' · ')}</div></div></div>`;
  on(E,'[data-closeapp]',closeApp);$$('[data-new]',E).forEach(b=>b.onclick=()=>wbBookForm(null));on(E,'[data-imp]',()=>wbIO('imp'));$$('[data-tab]',E).forEach(t=>t.onclick=()=>{W.tab=t.dataset.tab;save();p.lr()});
  $$('[data-ex]',E).forEach(x=>x.onclick=()=>wbBookForm(null,{name:x.dataset.ex}));return}
 E.innerHTML=appHead('WORLDBOOK','世界书',wbIb('wb_folder','data-fold')+wbIb('plus','data-new'))+`<div class="search">${I('search')}<input data-q placeholder="搜索书名、条目或关键词" value="${esc(wbQ)}"></div>${tabs}<div class="wb-gw" data-gw>${wbGridHTML()}</div>`;
 on(E,'[data-closeapp]',closeApp);on(E,'[data-new]',()=>actions([{t:'新建世界书',ic:'wb_book',fn:()=>wbBookForm(null)},{t:'导入与导出',ic:'wb_down',fn:()=>wbIO('imp')},{t:'新建分类',ic:'wb_folder',fn:()=>wbFolderForm(null,()=>p.lr())}],'世界书'));on(E,'[data-fold]',wbFolders);
 $$('[data-tab]',E).forEach(t=>t.onclick=()=>{W.tab=t.dataset.tab;save();p.lr()});
 const q=$('[data-q]',E);q.oninput=()=>{wbQ=q.value;$('[data-gw]',E).innerHTML=wbGridHTML();wbBindGrid(E,p)};
 wbBindGrid(E,p)}
function wbBindGrid(E,p){const W=S.wb;on(E,'[data-sort]',()=>actions(Object.keys(WBSORT).map(k=>({t:WBSORT[k]+(W.sort===k?' ✓':''),ic:'wb_sort',fn:()=>{W.sort=k;save();p.lr()}})),'排序'));
 on(E,'[data-ffx]',()=>{W.ff='';save();p.lr()});
 $$('[data-b]',E).forEach(d=>{const b=wbBook(d.dataset.b);d.onclick=()=>wbDetail(b.id);longPress(d,()=>wbBookMenu(b.id,p))})}
function wbBookMenu(id,p,after){const b=wbBook(id);if(!b)return;const re=()=>{p&&p.lr&&p.lr();refreshLife()};
 actions([{t:'打开',ic:'wb_book',fn:()=>wbDetail(id)},{t:'编辑书名与封面',ic:'wb_edit',fn:()=>wbBookForm(b)},{t:'绑定角色',ic:'user',fn:()=>wbBind(id)},{t:'移动到分类',ic:'wb_folder',fn:()=>wbPickFolder(b,re)},
  {t:'复制一本',ic:'wb_copy',fn:()=>{const c=wbNB(JSON.parse(JSON.stringify(b)));c.id='wb'+uid();c.name=b.name+' 副本';c.entries.forEach(e=>e.id='we'+uid());c.created=c.updated=Date.now();S.wb.books.unshift(c);save();re();toast('已复制')}},
  {t:'导出',ic:'wb_down',fn:()=>wbIO('exp',id)},{t:b.on?'停用这本书':'启用这本书',ic:b.on?'wb_off':'wb_on',fn:()=>{b.on=!b.on;b.updated=Date.now();save();re();toast(b.on?'已启用':'已停用',1000)}},
  {t:'删除',ic:'wb_trash',dz:true,fn:()=>wbDelBook(id,after)}],b.name)}
function wbDelBook(id,after){const b=wbBook(id);if(!b)return;confirmSheet('delete','删除「'+b.name+'」？','书里的 '+b.entries.length+' 条条目会一起删除，不能撤销。','删除',()=>{const W=S.wb;W.books=W.books.filter(x=>x.id!==id);for(const k in W.chatOff)W.chatOff[k]=W.chatOff[k].filter(x=>x!==id);for(const k in W.chatAdd)W.chatAdd[k]=W.chatAdd[k].filter(x=>x!==id);save();toast('已删除',1000);if(after)after();else refreshLife()})}
/* new / edit book sheet */
function wbBookForm(b,pre){const isNew=!b;const d=b?{name:b.name,desc:b.desc,scope:b.scope,folder:b.folder,paper:b.paper}:Object.assign({name:'',desc:'',scope:'global',folder:S.wb.ff&&S.wb.ff!=='__none'?S.wb.ff:'',paper:'plain'},pre||{});
 const s=openSheet(`<div class="sh"><div class="cap">${isNew?'NEW':'EDIT'}</div><div class="ns">${isNew?'新建世界书':'编辑世界书'}</div></div><div class="sc pad24" data-body></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok>${isNew?'创建':'保存'}</div></div>`);s.classList.add('wb-sheet');
 const paint=()=>{const B=$('[data-body]',s);const nm=$('[data-n]',s),ds=$('[data-d]',s);if(nm)d.name=nm.value;if(ds)d.desc=ds.value;
  B.innerHTML=`<div class="fld"><label>书名</label><input data-n maxlength="40" placeholder="比如：一座城市、一家店、一个人" value="${esc(d.name)}"></div>
  <div class="fld"><label>简介</label><input data-d maxlength="300" placeholder="一句话说明这本书写的是什么" value="${esc(d.desc)}"></div>
  <div class="fld"><label>作用范围</label><div class="seg2" style="margin-top:4px"><span class="chip ${d.scope==='global'?'on':''}" data-sc="global">全局 · 所有角色</span><span class="chip ${d.scope==='bound'?'on':''}" data-sc="bound">只绑定角色</span></div></div>
  <div class="fld"><label>分类</label><div class="seg2" style="margin-top:4px">${S.wb.folders.map(f=>`<span class="chip ${d.folder===f.id?'on':''}" data-f="${f.id}">${esc(f.name)}</span>`).join('')}<span class="chip w-chip-add" data-nf>+ 新分类</span></div></div>
  <div class="fld" style="border:none"><label>封面纸张</label><div class="wb-papers">${WBPAPER.map(x=>`<div class="${d.paper===x[0]?'on':''}" data-pp="${x[0]}"><div class="wb-cv ${x[0]} sm"></div><span>${x[1]}</span></div>`).join('')}</div></div>`;
  $$('[data-sc]',B).forEach(c=>c.onclick=()=>{d.scope=c.dataset.sc;paint()});$$('[data-f]',B).forEach(c=>c.onclick=()=>{d.folder=d.folder===c.dataset.f?'':c.dataset.f;paint()});
  $$('[data-pp]',B).forEach(c=>c.onclick=()=>{d.paper=c.dataset.pp;paint()});on(B,'[data-nf]',()=>wbFolderForm(null,f=>{if(f)d.folder=f.id;paint()}))};
 paint();if(isNew)setTimeout(()=>{const i=$('[data-n]',s);i&&!d.name&&i.focus()},350);
 $('[data-x]',s).onclick=closeSheet;
 $('[data-ok]',s).onclick=()=>{d.name=$('[data-n]',s).value.trim();d.desc=$('[data-d]',s).value.trim();if(!d.name){toast('先写一个书名');return}
  if(isNew){const nb=wbNB({name:d.name,desc:d.desc,scope:d.scope,folder:d.folder,paper:d.paper});S.wb.books.unshift(nb);save();closeSheet();wbDetail(nb.id);if(d.scope==='bound')setTimeout(()=>wbBind(nb.id),420);else toast('已创建',1000)}
  else{const sc0=b.scope;Object.assign(b,{name:d.name,desc:d.desc,folder:d.folder,paper:d.paper,scope:d.scope,updated:Date.now()});if(d.scope==='global')b.chars=b.chars;save();closeSheet();refreshLife();if(d.scope==='bound'&&sc0!=='bound'&&!b.chars.length)setTimeout(()=>wbBind(b.id),380)}}}
/* folders */
function wbFolderForm(f,cb){form({cap:f?'rename':'new folder',title:f?'重命名分类':'新建分类',okT:f?'保存':'创建',fields:[{k:'n',label:'分类名',val:f?f.name:'',ph:'比如：地点、人物、店铺',max:20}],onok:v=>{if(!v.n){toast('写一个名字');return false}
 if(f){f.name=v.n;save();cb&&cb(f);refreshLife()}else{if(S.wb.folders.some(x=>x.name===v.n)){toast('已有同名分类');return false}const nf={id:'wf'+uid(),name:v.n};S.wb.folders.push(nf);save();cb&&cb(nf);refreshLife()}}})}
function wbPickFolder(b,cb){const W=S.wb;actions([...W.folders.map(f=>({t:f.name+(b.folder===f.id?' ✓':''),ic:'wb_folder',fn:()=>{b.folder=f.id;b.updated=Date.now();save();cb&&cb();toast('已移到「'+f.name+'」',1000)}})),{t:'未分类'+(!b.folder?' ✓':''),ic:'wb_folder',fn:()=>{b.folder='';save();cb&&cb()}},{t:'新建分类…',ic:'plus',fn:()=>wbFolderForm(null,f=>{b.folder=f.id;save();cb&&cb()})}],'移动到分类')}
function wbFolders(){lifePush((E,p)=>{const W=S.wb;const fs=W.folders.map(f=>({f,bs:W.books.filter(b=>b.folder===f.id)}));const none=W.books.filter(b=>!b.folder);if(none.length)fs.push({f:{id:'__none',name:'未分类'},bs:none,pseudo:true});
 const n=W.folders.length;const H=Math.max(560,30+fs.length*120+170);
 E.innerHTML=SB()+wbTbk('世界书',wbIb('plus','data-nf'))+`<div class="ttl"><div><div class="cap" style="margin-bottom:6px">FOLDERS</div><h1>分类</h1></div><div class="tr"></div></div>
 <div class="ar"><div class="sub">${n} 个分类${n>1?' · 拖动纸夹可排序':''}</div></div>
 ${fs.length?`<div class="scroll wb-sc" data-sc><div class="stack wb-stack" style="height:${H}px;flex:none">${fs.map((x,i)=>`<div class="fold wb-fold" data-fo="${x.f.id}" style="top:${30+i*120}px;z-index:${i+1}"><div class="tb wb-tb ns" data-tb="${x.f.id}">${esc(x.f.name)}</div><div class="edge"></div><div class="wb-fin"><span class="g">${x.bs.length} 本 · ${x.bs.reduce((s,b)=>s+b.entries.length,0)} 条</span><div>${x.bs.length?x.bs.map(b=>`<span data-ob="${b.id}">${esc(b.name)}</span>`).join(''):'<em class="g" style="font-style:normal;font-size:12px">还没有书 · 在书的 … 里移动进来</em>'}</div></div></div>`).join('')}</div></div>`
  :`<div class="wb-none ns" style="padding-top:120px">还没有分类。<br><span class="g" style="font-size:13px">轻点右上角 + 新建一个。</span></div>`}`;
 bindHead(E);on(E,'[data-nf]',()=>wbFolderForm(null,()=>p.lr()));
 $$('[data-ob]',E).forEach(s=>s.onclick=ev=>{ev.stopPropagation();wbDetail(s.dataset.ob)});
 $$('[data-fo]',E).forEach(fo=>fo.onclick=ev=>{if(ev.target.closest('[data-tb],[data-ob]'))return;W.ff=fo.dataset.fo;save();pop();setTimeout(refreshLife,50)});
 $$('[data-tb]',E).forEach(tb=>{const id=tb.dataset.tb;const f=W.folders.find(x=>x.id===id);let y0=null,dy=0,moved=false;const fo=tb.closest('.fold');const top0=parseFloat(fo.style.top);
  tb.style.touchAction='none';
  tb.onpointerdown=e=>{if(!f)return;y0=e.clientY;dy=0;moved=false;tb.setPointerCapture(e.pointerId)};
  tb.onpointermove=e=>{if(y0==null)return;dy=e.clientY-y0;if(Math.abs(dy)>6){moved=true;fo.style.transition='none';fo.style.top=(top0+dy)+'px';fo.style.zIndex=99}};
  tb.onpointerup=e=>{if(y0==null)return;y0=null;fo.style.transition='';if(moved){const i0=W.folders.indexOf(f);let i1=Math.max(0,Math.min(W.folders.length-1,Math.round((top0+dy-30)/120)));W.folders.splice(i0,1);W.folders.splice(i1,0,f);save();p.lr();return}
   if(!f){W.ff='__none';save();pop();setTimeout(refreshLife,50);return}
   actions([{t:'打开这个分类',ic:'wb_folder',fn:()=>{W.ff=id;save();pop();setTimeout(refreshLife,50)}},{t:'重命名',ic:'wb_edit',fn:()=>wbFolderForm(f,()=>p.lr())},{t:'上移',ic:'wb_up',fn:()=>{const i=W.folders.indexOf(f);if(i>0){W.folders.splice(i,1);W.folders.splice(i-1,0,f);save();p.lr()}}},{t:'下移',ic:'wb_down',fn:()=>{const i=W.folders.indexOf(f);if(i<W.folders.length-1){W.folders.splice(i,1);W.folders.splice(i+1,0,f);save();p.lr()}}},
    {t:'删除分类（书移到未分类）',ic:'wb_trash',dz:true,fn:()=>confirmSheet('folder','删除分类「'+f.name+'」？','分类里的书不会被删除，会移到「未分类」。','删除',()=>{W.folders=W.folders.filter(x=>x!==f);W.books.forEach(b=>{if(b.folder===id)b.folder=''});if(W.ff===id)W.ff='';save();p.lr()})}],f.name)};
  tb.onpointercancel=()=>{y0=null;fo.style.transition='';fo.style.top=top0+'px'}})})}
/* book detail */
function wbDetail(id){let flt='all';lifePush((E,p)=>{const b=wbBook(id);if(!b){E.innerHTML=SB()+wbTbk('世界书')+`<div class="wb-none ns">这本书已删除。</div>`;bindHead(E);return}
 const chars=b.chars.map(x=>C(x)).filter(c=>c&&!c.deleted);const cst=b.entries.filter(e=>e.constant).length;
 let L=b.entries.slice().sort((x,y)=>y.pri-x.pri);if(flt==='const')L=L.filter(e=>e.constant);else if(flt==='key')L=L.filter(e=>!e.constant);else if(flt==='off')L=L.filter(e=>!e.on);
 const right=b.scope==='global'?'全局 · 所有角色':chars.length?chars.map(dn).join('、'):'未选择角色';
 E.innerHTML=SB()+wbTbk('世界书',wbIb('wb_test','data-test')+wbIb('wb_set','data-set')+wbIb('more','data-more'))+`<div class="scroll wb-sc" data-sc>
 <div class="wb-dh">${wbCover(b.name,b.paper)}<div class="wb-dhr" data-info><div class="cap">${b.scope==='global'?'全局':'绑定角色'} · ${b.on?'已启用':'已停用'}</div><div class="ns wb-dht">${esc(b.name)}</div><p>${b.desc?esc(b.desc):'<span class="g">轻点添加简介</span>'}</p></div></div>
 <div class="wb-bind" data-bind><span class="g">绑定角色</span><div class="wb-mons">${chars.slice(0,3).map((c,i)=>mono(c,'',`width:30px;height:30px;font-size:13px;${i?'margin-left:-8px;box-shadow:0 0 0 2px #fff':''}`)).join('')}<div class="mono wb-addm" style="width:30px;height:30px${chars.length?'':';margin-left:0'}">${I('plus','width:14px;height:14px')}</div></div><span class="g">${esc(right)} ${WBCHEV}</span></div>
 <div class="wb-stat"><div><b class="it">${b.entries.length}</b><span>条目</span></div><div><b class="it">${cst}</b><span>常驻</span></div><div><b class="it">${wbK(wbBTok(b))}</b><span>tokens</span></div><div data-dep><b class="it">${b.set.depth}</b><span>扫描深度</span></div></div>
 <div class="wb-lh"><div class="chips" style="display:flex;gap:8px">${[['all','全部'],['const','常驻'],['key','关键词'],['off','已停用']].map(c=>`<span class="chip ${flt===c[0]?'on':''}" data-fl="${c[0]}">${c[1]}</span>`).join('')}</div>${wbIb('plus','data-ne')}</div>
 <div class="wb-list">${L.length?L.map(e=>wbEntryRow(e)).join(''):`<div class="wb-none2">${b.entries.length?'这个筛选下没有条目。':`<div class="ns" style="font-size:16px;color:#111">还没有条目。</div><div style="margin-top:8px">写下一个地点、一个人或一段旧事，<br>设置关键词，聊天提到时就会被想起。</div><div class="lebt"><div class="btn d s" data-ne2>写第一条</div><div class="btn o s" data-imp2>导入条目</div></div>`}</div>`}</div><div class="lend"></div></div>`;
 bindHead(E);on(E,'[data-test]',()=>wbTest(id));on(E,'[data-set]',()=>wbSet(id));on(E,'[data-more]',()=>wbBookMenu(id,p,()=>pop()));on(E,'[data-info]',()=>wbBookForm(b));on(E,'[data-bind]',()=>wbBind(id));on(E,'[data-dep]',()=>wbSet(id));
 $$('[data-fl]',E).forEach(c=>c.onclick=()=>{flt=c.dataset.fl;p.lr()});on(E,'[data-ne]',()=>wbEditor(id,null));on(E,'[data-ne2]',()=>wbEditor(id,null));on(E,'[data-imp2]',()=>wbIO('imp',id));
 $$('[data-e]',E).forEach(r=>{const e=b.entries.find(x=>x.id===r.dataset.e);if(!e)return;r.onclick=ev=>{if(ev.target.closest('.tog'))return;wbEditor(id,e.id)};
  const t=$('.tog',r);t.onclick=ev=>{ev.stopPropagation();e.on=!e.on;e.updated=b.updated=Date.now();save();t.classList.toggle('on',e.on);r.classList.toggle('dis',!e.on);setTimeout(()=>p.lr(),180)};
  longPress(r,()=>wbMenu(id,e.id,r,p))})})}
function wbEntryRow(e,lift){return `<div class="wb-en${e.on?'':' dis'}${lift?' lift':''}" data-e="${e.id}"><div class="wb-enl"><div class="wb-ent"><b>${esc(e.title||'未命名条目')}</b>${e.constant?'<span class="wb-md on">常驻</span>':'<span class="wb-md">关键词</span>'}</div><div class="wb-kcs">${e.keys.slice(0,3).map(k=>`<span class="wb-kc">${esc(k)}</span>`).join('')}${!e.keys.length&&!e.constant?'<span class="wb-kc" style="color:#bbb">没有关键词</span>':''}</div><div class="wb-enm"><span class="it">${e.pri}</span> 优先级 · ${e.pos==='before'?'人设之前':'人设之后'} · <span class="it">${wbETok(e)}</span> tokens</div></div>${wbTog(e.on)}</div>`}
/* long-press menu */
function wbMenu(bid,eid,row,p){const b=wbBook(bid),e=b&&b.entries.find(x=>x.id===eid);if(!e)return;const E=p.el;const pr=E.getBoundingClientRect(),rr=row.getBoundingClientRect();
 const ov=el(`<div class="wb-mov"><div class="wb-blur" data-cl></div><div class="wb-pop"><div class="wb-lift">${wbEntryRow(e,true)}</div><div class="wb-cm">${[['edit','wb_edit','编辑'],['dup','wb_copy','复制一份'],['mv','wb_move','移动到其他书…'],['const','wb_pin',e.constant?'改为关键词触发':'设为常驻'],['on',e.on?'wb_off':'wb_on',e.on?'停用':'启用'],['del','wb_trash','删除']].map(m=>`<div data-m="${m[0]}" class="${m[0]==='del'?'dz':''}">${I(m[1],'width:19px;height:19px')}<span>${m[2]}</span></div>`).join('')}</div></div></div>`);
 E.appendChild(ov);const pop_=$('.wb-pop',ov);const h=pop_.offsetHeight||380;let top=rr.top-pr.top-0;top=Math.max(60,Math.min(top,pr.height-h-34));pop_.style.top=top+'px';
 requestAnimationFrame(()=>ov.classList.add('on'));const close=()=>{ov.classList.remove('on');setTimeout(()=>ov.remove(),180)};
 $('[data-cl]',ov).onclick=close;$('.wb-lift',ov).onclick=close;
 $$('[data-m]',ov).forEach(m=>m.onclick=()=>{close();const k=m.dataset.m;const done=()=>{b.updated=Date.now();save();p.lr()};
  if(k==='edit')wbEditor(bid,eid);
  else if(k==='dup'){const c=wbNE(JSON.parse(JSON.stringify(e)));c.id='we'+uid();c.title=e.title+' 副本';c.created=c.updated=Date.now();b.entries.splice(b.entries.indexOf(e)+1,0,c);done();toast('已复制一份',1000)}
  else if(k==='mv'){const others=S.wb.books.filter(x=>x.id!==bid);if(!others.length){toast('还没有其他书');return}actions(others.map(o=>({t:o.name,ic:'wb_book',fn:()=>{b.entries=b.entries.filter(x=>x!==e);e.updated=Date.now();o.entries.push(e);o.updated=Date.now();done();toast('已移到「'+o.name+'」',1200)}})),'移动到其他书')}
  else if(k==='const'){e.constant=!e.constant;e.updated=Date.now();done();toast(e.constant?'已设为常驻':'已改为关键词触发',1000)}
  else if(k==='on'){e.on=!e.on;e.updated=Date.now();done()}
  else if(k==='del')confirmSheet('delete','删除「'+(e.title||'这条条目')+'」？','不能撤销。','删除',()=>{b.entries=b.entries.filter(x=>x!==e);done();toast('已删除',900)})})}
/* entry editor */
function wbEditor(bid,eid){const b=wbBook(bid);if(!b)return;const e0=eid?b.entries.find(x=>x.id===eid):null;const d=e0?JSON.parse(JSON.stringify(e0)):wbNE({title:'',keys:[],content:'',pri:50,pos:'after',on:true});const snap=JSON.stringify(d);
 lifePush((E,p)=>{E.innerHTML=SB()+`<div class="wb-bar"><span data-x>取消</span><b class="cap" style="font-size:11px">${e0?'EDIT ENTRY':'NEW ENTRY'}</b><span class="wb-save" data-ok>保存</span></div>
 <div class="scroll wb-sc" data-sc><div class="pad24 wb-ed">
 <div class="fld"><label>标题</label><input data-t maxlength="80" placeholder="比如：旧港书店" value="${esc(d.title)}"></div>
 <div class="fld"><label>关键词 · 触发词</label><div class="wb-kin" data-kin></div></div>
 <div class="fld"><label>内容</label><textarea class="wb-ta" data-c rows="5" placeholder="写下角色应该知道的事。可以用 {{char}} 指代角色，{{user}} 指代你。">${esc(d.content)}</textarea><div class="wb-cnt"><span>支持 {{char}} {{user}}</span><span data-cnt></span></div></div>
 <div class="wb-row"><span class="k">触发方式</span><div class="wb-sg" data-mode><span data-v="1">常驻</span><span data-v="0">关键词</span></div></div>
 <div class="wb-row"><span class="k">优先级 <span class="g" style="font-size:11.5px">数字越大越先插入</span></span><div class="wb-step"><span data-pm="-1">−</span><b class="it" data-pv></b><span data-pm="1">+</span></div></div>
 <div class="wb-row"><span class="k">插入位置</span><div class="wb-sg" data-pos><span data-v="before">人设之前</span><span data-v="after">人设之后</span></div></div>
 <div class="wb-row"><span class="k">启用</span>${wbTog(d.on,'data-on')}</div>
 ${e0?`<div class="wb-row" style="border:none" data-del><span class="k g" style="font-size:13px">删除这条条目</span>${I('wb_trash','width:18px;height:18px;stroke:#999')}</div>`:''}
 </div><div class="lend"></div></div>`;
 const ta=$('[data-c]',E),ti=$('[data-t]',E);const fit=()=>{ta.style.height='auto';ta.style.height=Math.max(96,ta.scrollHeight)+'px'};
 const cnt=()=>{$('[data-cnt]',E).innerHTML=`<span class="it">${[...ta.value].length}</span> 字 · 约 <span class="it">${wbTok(ta.value)+(ti.value?wbTok(ti.value)+2:0)}</span> tokens`};
 ta.oninput=()=>{d.content=ta.value;fit();cnt()};ti.oninput=()=>{d.title=ti.value;cnt()};setTimeout(fit,0);cnt();
 const kin=$('[data-kin]',E);const paintK=(focus)=>{kin.innerHTML=d.keys.map((k,i)=>`<span class="wb-kx">${esc(k)} <i data-kx="${i}">${I('wb_x','width:12px;height:12px')}</i></span>`).join('')+`<input class="wb-kph" data-ki placeholder="添加，回车确认" enterkeyhint="done">`;
  $$('[data-kx]',kin).forEach(x=>x.onclick=()=>{d.keys.splice(+x.dataset.kx,1);paintK(true)});const ki=$('[data-ki]',kin);
  const add=()=>{const v=ki.value.split(/[,，、]/).map(s=>s.trim()).filter(Boolean);let n=0;v.forEach(k=>{if(!d.keys.includes(k)&&d.keys.length<60){d.keys.push(k);n++}});ki.value='';if(v.length)paintK(true)};
  ki.onkeydown=ev=>{if(ev.key==='Enter'&&!ev.isComposing){ev.preventDefault();add()}else if(ev.key==='Backspace'&&!ki.value&&d.keys.length){d.keys.pop();paintK(true)}};ki.oninput=()=>{if(/[,，、]/.test(ki.value))add()};ki.onblur=()=>{if(ki.value.trim())add()};if(focus)ki.focus()};
 paintK(false);kin.onclick=ev=>{if(ev.target===kin)$('[data-ki]',kin).focus()};
 const paintS=()=>{$$('[data-mode] span',E).forEach(s=>s.classList.toggle('on',(s.dataset.v==='1')===d.constant));$$('[data-pos] span',E).forEach(s=>s.classList.toggle('on',s.dataset.v===d.pos));$('[data-pv]',E).textContent=d.pri};paintS();
 $$('[data-mode] span',E).forEach(s=>s.onclick=()=>{d.constant=s.dataset.v==='1';paintS()});$$('[data-pos] span',E).forEach(s=>s.onclick=()=>{d.pos=s.dataset.v;paintS()});
 $$('[data-pm]',E).forEach(s=>s.onclick=()=>{d.pri=Math.max(0,Math.min(999,d.pri+(+s.dataset.pm)*10));paintS()});
 on(E,'[data-pv]',()=>form({cap:'priority',title:'优先级',fields:[{k:'v',label:'0–999 · 数字越大越先插入',type:'number',val:String(d.pri)}],onok:v=>{const n=Math.round(+v.v);if(!Number.isFinite(n)){toast('写一个数字');return false}d.pri=Math.max(0,Math.min(999,n));paintS()}}));
 const tg=$('[data-on]',E);tg.onclick=()=>{d.on=!d.on;tg.classList.toggle('on',d.on)};
 const collect=()=>{const ki=$('[data-ki]',E);if(ki&&ki.value.trim()){ki.value.split(/[,，、]/).map(s=>s.trim()).filter(Boolean).forEach(k=>{if(!d.keys.includes(k))d.keys.push(k)});ki.value=''}d.title=ti.value.trim();d.content=ta.value};
 $('[data-x]',E).onclick=()=>{collect();if(JSON.stringify(d)!==snap&&(d.title||d.content||d.keys.length))confirmSheet('discard','放弃这次修改？','还没有保存。','放弃',pop);else pop()};
 $('[data-ok]',E).onclick=()=>{collect();if(!d.title&&!d.content.trim()){toast('写一个标题或内容');return}if(!d.constant&&!d.keys.length){toast('关键词触发需要至少一个关键词，或改为常驻');return}
  if(!d.title)d.title=d.keys[0]||d.content.trim().slice(0,12);d.updated=Date.now();
  if(e0)Object.assign(e0,wbNE(d));else b.entries.push(wbNE(d));b.updated=Date.now();save();pop();toast('已保存',900)};
 on(E,'[data-del]',()=>confirmSheet('delete','删除「'+(e0.title||'这条条目')+'」？','不能撤销。','删除',()=>{b.entries=b.entries.filter(x=>x!==e0);b.updated=Date.now();save();pop();toast('已删除',900)}))})}
/* bind sheet */
function wbBind(id){const b=wbBook(id);if(!b)return;const sel=new Set(b.chars);let q='';
 const s=openSheet(`<div class="sh"><div class="cap">BIND</div><div class="ns">绑定到角色</div><div class="g" style="font-size:12.5px;margin-top:6px">绑定后，这本书只在与这些角色聊天时生效。</div></div>
 <div class="search" style="margin:6px 24px 4px">${I('search')}<input data-q placeholder="搜索角色"></div><div class="sc pad24" data-l></div>
 <div class="ft"><div class="btn o" data-all>全部角色</div><div class="btn d" data-ok></div></div>`);s.classList.add('wb-sheet');
 const paint=()=>{const all=friends();const L=all.filter(c=>!q||(c.name+dn(c)+(c.rel||'')).includes(q));const nb=c=>S.wb.books.filter(x=>x.scope==='bound'&&x.chars.includes(c.id)).length;
  $('[data-l]',s).innerHTML=all.length?L.map(c=>`<div class="zs-urow" data-c="${c.id}">${mono(c,'',`width:42px;height:42px;font-size:17px`)}<div style="flex:1;min-width:0"><b style="font-size:15px;font-weight:500">${esc(dn(c))}</b><div class="g" style="font-size:12px;margin-top:2px">${esc(str(c.rel||c.relTag||c.line||'角色',16))} · ${nb(c)?'已绑定 '+nb(c)+' 本':'未绑定'}</div></div><div class="w-ck${sel.has(c.id)?' on':''}">${I('wb_check','width:12px;height:12px;stroke:#fff;stroke-width:2')}</div></div>`).join('')||'<div class="g" style="padding:20px 0;font-size:13px">没有找到</div>'
   :`<div class="g ns" style="padding:24px 0;font-size:14px;line-height:1.8">还没有角色。<br>先在 微信 里新建一个角色，再回来绑定。</div>`;
  $$('[data-c]',s).forEach(r=>r.onclick=()=>{const id=r.dataset.c;sel.has(id)?sel.delete(id):sel.add(id);paint()});$('[data-ok]',s).textContent='完成 · 已选 '+sel.size};
 paint();$('[data-q]',s).oninput=e=>{q=e.target.value.trim();paint()};
 $('[data-all]',s).onclick=()=>{b.scope='global';b.chars=[];b.updated=Date.now();save();closeSheet();refreshLife();toast('已设为全局 · 所有角色',1200)};
 $('[data-ok]',s).onclick=()=>{b.chars=[...sel].filter(x=>C(x));b.scope=b.chars.length?'bound':'global';b.updated=Date.now();save();closeSheet();refreshLife();toast(b.chars.length?'已绑定 '+b.chars.length+' 个角色':'未选角色 · 已设为全局',1200)}}

/* trigger preview: book mode (bid) or chat mode (cid) */
function wbTest(bid,cid){const st={text:'',edit:true,role:'',ran:false};const b0=bid?wbBook(bid):null;if(b0&&b0.testText){st.text=b0.testText;st.edit=false;st.ran=true}
 if(cid){const c=C(cid);st.role=isGroup(c)?'':cid}else if(b0&&b0.chars.length)st.role=b0.chars[0];else if(friends().length)st.role=friends()[0].id;
 lifePush((E,p)=>{const b=bid?wbBook(bid):null;if(bid&&!b){pop();return}const c=cid?C(cid):null;
  const books=b?[b]:(c?wbActive(cid):[]);const depth=b?b.set.depth:Math.max(1,...books.map(x=>x.set.depth));const ctx=c?wbChatText(cid,60):[];
  const r=books.length&&st.ran?wbScan(books,d=>[...ctx,st.text].slice(-d).join('\n')):null;const role=st.role&&C(st.role);
  let hl=esc(st.text);if(r){const ks=[...new Set(r.rows.filter(x=>x.kind==='key'||x.kind==='dis').flatMap(x=>x.keys))].sort((a,b)=>b.length-a.length);if(ks.length){const re=new RegExp('('+ks.map(k=>wbEscRe(esc(k))).join('|')+')',(books.every(x=>x.set.cs)?'g':'gi'));hl=hl.replace(re,'<u>$1</u>')}}
  E.innerHTML=SB()+wbTbk(b?b.name:'聊天信息')+`<div class="ttl"><div><div class="cap" style="margin-bottom:6px">PREVIEW</div><h1>触发预览</h1></div><div class="tr"></div></div>
  <div class="scroll wb-sc" data-sc><div class="wb-tbox"><div class="cap">${c?'模拟下一句消息 · 连同最近聊天一起扫描':'模拟一句消息'}</div>
  ${st.edit?`<textarea class="wb-msg wb-mi" data-t rows="2" placeholder="输入一句话，看看角色会想起哪些设定">${esc(st.text)}</textarea>`:`<div class="wb-msg" data-ed>${hl||'<span class="g">轻点输入一句话</span>'}</div>`}
  <div class="wb-topt"><span data-role>扮演 · ${esc(role?dn(role):c&&isGroup(c)?'群成员':'不指定')}</span><span data-dep>扫描最近 <span class="it">${depth}</span> 条</span><span class="wb-run" data-run>测试 ${I('wb_send','width:14px;height:14px;stroke:#fff;transform:rotate(90deg)')}</span></div></div>
  ${!books.length?`<div class="wb-none2" style="padding:40px 24px">${c?'这个聊天还没有启用的世界书。':'这本书已停用。'}</div>`:r?`<div class="wb-sec"><span class="cap">命中 · ${r.ins.length} 条</span><span class="g" style="font-size:12px">按优先级插入</span></div>
  <div class="pad24">${r.rows.length?r.rows.map(x=>`<div class="wb-fr${x.in?'':' no'}" data-fe="${x.b.id}|${x.e.id}"><div class="wb-frd"></div><div style="flex:1;min-width:0"><b>${esc(x.e.title||'条目')}${books.length>1?`<em class="wb-frb">${esc(x.b.name)}</em>`:''}</b><span>${esc(wbWhy(x))}</span></div><span class="it wb-tk">${x.in?x.tok:'—'}</span></div>`).join(''):'<div class="wb-none2">这本书还没有条目。</div>'}</div>`
   :`<div class="wb-none2" style="padding:40px 24px">输入一句话后点「测试」。<br>常驻条目总会插入，关键词条目在最近 ${depth} 条消息里出现关键词时插入。</div>`}<div style="height:16px"></div></div>
  ${r?`<div class="wb-budget"><div class="wb-bt"><span>预计插入</span><span><b class="it" style="font-size:20px">${r.tokens.toLocaleString('en-US')}</b> <span class="g">/ ${r.budget.toLocaleString('en-US')} tokens</span></span></div><div class="wb-bar2"><i style="width:${Math.min(100,r.budget?r.tokens/r.budget*100:0)}%"></i></div></div>`:''}`;
  bindHead(E);const t=$('[data-t]',E);if(t){t.oninput=()=>{st.text=t.value};if(!st.text)setTimeout(()=>t.focus(),350)}
  on(E,'[data-ed]',()=>{st.edit=true;p.lr();setTimeout(()=>{const x=$('[data-t]',E);if(x){x.focus();x.setSelectionRange(x.value.length,x.value.length)}},30)});
  on(E,'[data-run]',()=>{if(t)st.text=t.value.trim();if(!st.text&&!c){toast('先输入一句话');return}st.edit=false;st.ran=true;if(b){b.testText=st.text;save()}p.lr()});
  on(E,'[data-role]',()=>{if(c){toast(isGroup(c)?'群聊里按每位成员各自的书触发':'聊天预览固定为当前角色');return}const rs=friends();if(!rs.length){toast('还没有角色');return}actions([{t:'不指定',ic:'user',fn:()=>{st.role='';p.lr()}},...rs.map(x=>({t:dn(x),ic:'user',fn:()=>{st.role=x.id;p.lr()}}))],'扮演哪个角色（替换 {{char}}）')});
  on(E,'[data-dep]',()=>{if(b)wbSet(b.id);else toast('扫描深度在每本书的设置里调整')});
  $$('[data-fe]',E).forEach(x=>x.onclick=()=>{const [bb,ee]=x.dataset.fe.split('|');wbEditor(bb,ee)})})}
/* settings */
function wbSet(id){lifePush((E,p)=>{const b=wbBook(id);if(!b){pop();return}const s=b.set;const pct=(s.budget-256)/(8192-256)*100;
 const srow=(k,right,sub,a)=>`<div class="r" ${a||''}><div class="k">${k}${sub?`<div class="g" style="font-size:11.5px;margin-top:3px">${sub}</div>`:''}</div>${right}</div>`;
 const step=(k,v)=>`<div class="wb-step sm"><span data-st="${k}|-1">−</span><b class="it" data-sv="${k}">${v}</b><span data-st="${k}|1">+</span></div>`;
 E.innerHTML=SB()+wbTbk(b.name)+`<div class="ttl"><div><div class="cap" style="margin-bottom:6px">SETTINGS</div><h1>书设置</h1></div><div class="tr"></div></div><div class="scroll wb-sc" data-sc>
 <div class="cap wb-gc">扫描</div><div class="grp">${srow('扫描深度',step('depth',s.depth),'读取最近几条消息找关键词')}${srow('大小写敏感',wbTog(s.cs,'data-tg="cs"'))}${srow('全词匹配',wbTog(s.ww,'data-tg="ww"'),'「海」不会命中「海川」')}</div>
 <div class="cap wb-gc">预算</div><div class="grp"><div class="r" style="display:block;cursor:default"><div style="display:flex;justify-content:space-between"><span>Token 预算</span><span><b class="it" style="font-size:18px" data-bv>${s.budget.toLocaleString('en-US')}</b></span></div><div class="wb-sl" data-sl><i style="width:${pct}%"></i><em style="left:${pct}%"></em></div><div class="g" style="font-size:11.5px;display:flex;justify-content:space-between"><span>256</span><span>当前书约 ${wbK(wbBTok(b))}</span><span>8,192</span></div></div>${srow('超出预算时',`<span class="v">${WBOVER[s.over]}</span>${WBCHEV}`,'','data-over')}</div>
 <div class="cap wb-gc">递归</div><div class="grp">${srow('递归扫描',wbTog(s.rec,'data-tg="rec"'),'命中条目的内容可再触发其他条目')}${srow('最大递归层数',step('recMax',s.recMax),'',s.rec?'':'style="opacity:.45"')}</div>
 <div class="grp" style="margin-top:14px"><div class="r dz" data-del><div class="k">删除这本书</div>${I('wb_trash','width:18px;height:18px')}</div></div><div class="lend"></div></div>`;
 bindHead(E);const touch=()=>{b.updated=Date.now();save()};
 $$('[data-tg]',E).forEach(t=>t.onclick=()=>{const k=t.dataset.tg;s[k]=!s[k];touch();p.lr()});
 $$('[data-st]',E).forEach(x=>x.onclick=()=>{const [k,d]=x.dataset.st.split('|');const lim=k==='depth'?[1,50]:[1,5];if(k==='recMax'&&!s.rec){toast('先打开递归扫描');return}s[k]=Math.max(lim[0],Math.min(lim[1],s[k]+(+d)));touch();$(`[data-sv="${k}"]`,E).textContent=s[k]});
 const sl=$('[data-sl]',E);const setB=ev=>{const r=sl.getBoundingClientRect();const f=Math.max(0,Math.min(1,(ev.clientX-r.left)/r.width));s.budget=Math.round((256+f*(8192-256))/128)*128;s.budget=Math.max(256,Math.min(8192,s.budget));const q=(s.budget-256)/(8192-256)*100;$('i',sl).style.width=q+'%';$('em',sl).style.left=q+'%';$('[data-bv]',E).textContent=s.budget.toLocaleString('en-US')};
 sl.style.touchAction='none';sl.onpointerdown=ev=>{sl.setPointerCapture(ev.pointerId);setB(ev);sl.onpointermove=setB};sl.onpointerup=sl.onpointercancel=()=>{sl.onpointermove=null;touch()};
 on(E,'[data-over]',()=>actions(Object.keys(WBOVER).map(k=>({t:WBOVER[k]+(s.over===k?' ✓':''),ic:'wb_set',fn:()=>{s.over=k;touch();p.lr()}})),'超出预算时'));
 on(E,'[data-del]',()=>wbDelBook(id,()=>{pop();setTimeout(()=>{const top=stack[stack.length-1];if(top&&top.el&&$('.wb-dh',top.el))pop();setTimeout(refreshLife,60)},120)}))})}
/* import / export sheet */
function wbIO(tab,bid){const st={tab:tab||'imp',mode:'paste',text:'',fname:'',merge:'merge',fmt:'z',sel:new Set(bid?[bid]:S.wb.books.map(b=>b.id))};const target=tab==='imp'&&bid?bid:null;
 const s=openSheet(`<div class="sh"><div class="cap">IMPORT · EXPORT</div><div class="ns">导入与导出</div></div><div class="seg ul" style="padding-top:0" data-tabs><span data-tb="imp">导入</span><span data-tb="exp">导出</span></div><div class="sc pad24" data-b></div><div class="ft"><div class="btn o" data-x>取消</div><div class="btn d" data-ok></div></div>`);s.classList.add('wb-sheet');
 let parsed=[];const reparse=()=>{parsed=st.text.trim()?wbParse(st.text,st.fname||'导入的世界书'):[];const n=parsed.reduce((a,b)=>a+b.entries.length,0);const tk=parsed.reduce((a,b)=>a+wbBTok(b),0);
  const P=$('[data-parse]',s);if(P)P.innerHTML=st.text.trim()?(n?`${I('wb_check','width:16px;height:16px')}<span>识别到 ${parsed.length} 本书 · <span class="it">${n}</span> 条条目 · 约 <span class="it">${tk.toLocaleString('en-US')}</span> tokens</span>`:`${I('alert','width:16px;height:16px')}<span>没有识别到条目。支持 zolie / SillyTavern 世界书 JSON，或每段一条「标题：内容」。</span>`):'';
  const ok=$('[data-ok]',s);if(st.tab==='imp'){ok.textContent=n?'导入 '+n+' 条':'导入';ok.classList.toggle('dis',!n)}};
 const paint=()=>{$$('[data-tb]',s).forEach(t=>t.classList.toggle('on',t.dataset.tb===st.tab));const B=$('[data-b]',s);const ok=$('[data-ok]',s);ok.classList.remove('dis');
  if(st.tab==='imp'){const tb=target&&wbBook(target);
   B.innerHTML=`<div class="wb-opt" data-file><div class="w-eic">${I('wb_file')}</div><div style="flex:1"><b>从文件导入</b><span>${st.fname?esc(st.fname):'.json · 支持 SillyTavern 世界书格式'}</span></div>${st.mode==='file'?`<div class="w-ck on">${I('wb_check','width:12px;height:12px;stroke:#fff;stroke-width:2')}</div>`:WBCHEV}</div>
   <div class="wb-opt${st.mode==='paste'?' on':''}" data-paste><div class="w-eic">${I('wb_paste')}</div><div style="flex:1"><b>粘贴文本</b><span>JSON，或每段一条「标题：内容」</span></div>${st.mode==='paste'?`<div class="w-ck on">${I('wb_check','width:12px;height:12px;stroke:#fff;stroke-width:2')}</div>`:WBCHEV}</div>
   <textarea class="wb-code" data-tx rows="5" placeholder='{ "name": "书名",&#10;  "entries": [&#10;    { "title": "条目标题",&#10;      "keys": ["关键词"],&#10;      "content": "内容…" } ] }'>${esc(st.text)}</textarea>
   <div class="wb-parse" data-parse></div>
   ${tb?`<div class="wb-row" style="padding:12px 0"><span class="k">导入到</span><span class="g" style="font-size:13px">「${esc(tb.name)}」· 合并条目</span></div>`:`<div class="wb-row" style="padding:12px 0"><span class="k">同名书时</span><div class="wb-sg"><span class="${st.merge==='merge'?'on':''}" data-mg="merge">合并</span><span class="${st.merge==='new'?'on':''}" data-mg="new">另存一本</span></div></div>`}`;
   const tx=$('[data-tx]',s);tx.oninput=()=>{st.text=tx.value;if(st.mode!=='paste'){st.mode='paste';st.fname='';}reparse()};
   on(B,'[data-paste]',async()=>{st.mode='paste';st.fname='';if(!st.text&&navigator.clipboard&&navigator.clipboard.readText){try{const t=await navigator.clipboard.readText();if(t&&t.trim()){st.text=t}}catch(e){}}paint();const x=$('[data-tx]',s);x&&x.focus()});
   on(B,'[data-file]',async()=>{const f=await pickFile('.json,application/json,text/plain,.txt');if(!f)return;try{st.text=await f.text();st.fname=f.name.replace(/\.(json|txt)$/i,'');st.mode='file';paint()}catch(e){toast('读取文件失败')}});
   $$('[data-mg]',B).forEach(x=>x.onclick=()=>{st.merge=x.dataset.mg;paint()});reparse()}
  else{const bs=S.wb.books;
   B.innerHTML=bs.length?`<div class="wb-row" style="padding:10px 0"><span class="k">格式</span><div class="wb-sg"><span class="${st.fmt==='z'?'on':''}" data-fm="z">zolie JSON</span><span class="${st.fmt==='st'?'on':''}" data-fm="st">SillyTavern</span></div></div>
   ${bs.map(b=>`<div class="wb-opt" data-eb="${b.id}">${wbCover(b.name.slice(0,1),b.paper,true)}<div style="flex:1;min-width:0"><b>${esc(b.name)}</b><span>${b.entries.length} 条 · 约 ${wbK(wbBTok(b))} tokens</span></div><div class="w-ck${st.sel.has(b.id)?' on':''}">${I('wb_check','width:12px;height:12px;stroke:#fff;stroke-width:2')}</div></div>`).join('')}
   <div class="wb-opt" data-cp><div class="w-eic">${I('wb_copy')}</div><div style="flex:1"><b>复制到剪贴板</b><span>${st.fmt==='st'?'SillyTavern 格式一次复制一本':'复制选中的书'}</span></div>${WBCHEV}</div>
   <div class="g" style="font-size:11.5px;line-height:1.7;margin-top:10px">${st.fmt==='st'?'SillyTavern 世界书：每本书单独一个 .json 文件，可在 SillyTavern 的 World Info 里导入。':'zolie JSON 保留封面、分类外的全部设置，可在这里再导入。'}</div>`:`<div class="wb-none2" style="padding:30px 0">还没有可以导出的书。</div>`;
   $$('[data-fm]',B).forEach(x=>x.onclick=()=>{st.fmt=x.dataset.fm;paint()});$$('[data-eb]',B).forEach(x=>x.onclick=()=>{const id=x.dataset.eb;st.sel.has(id)?st.sel.delete(id):st.sel.add(id);paint()});
   on(B,'[data-cp]',()=>{const sel=bs.filter(b=>st.sel.has(b.id));if(!sel.length){toast('先选择要导出的书');return}if(st.fmt==='st'&&sel.length>1){toast('SillyTavern 格式一次复制一本');return}copyText(st.fmt==='st'?wbExportST(sel[0]):wbExportZ(sel))});
   const n=bs.filter(b=>st.sel.has(b.id)).length;ok.textContent=n?'导出 '+n+' 本':'导出';ok.classList.toggle('dis',!n)}};
 $$('[data-tb]',s).forEach(t=>t.onclick=()=>{st.tab=t.dataset.tb;paint()});$('[data-x]',s).onclick=closeSheet;
 $('[data-ok]',s).onclick=()=>{if(st.tab==='imp'){if(!parsed.length){toast(st.text.trim()?'没有识别到条目':'先选择文件或粘贴文本');return}const n=wbImport(parsed,st.merge,target);closeSheet();refreshLife();toast(n?'已导入 '+n+' 条':'没有新的条目（都已存在）',1600)}
  else{const sel=S.wb.books.filter(b=>st.sel.has(b.id));if(!sel.length){toast('先选择要导出的书');return}const safe=n=>n.replace(/[\\/:*?"<>|]/g,'_');
   if(st.fmt==='st')sel.forEach((b,i)=>setTimeout(()=>dl(safe(b.name)+'.json',wbExportST(b),'application/json'),i*400));else dl(sel.length===1?safe(sel[0].name)+'.zolie.json':'zolie-世界书.json',wbExportZ(sel),'application/json');closeSheet()}};
 paint()}
/* chat info section (private + group) */
function wbChatSec(cid){const L=wbChatList(cid);const r=wbChatScan(cid,null,wbChatText(cid,60));const tok=r?r.tokens:0;
 const sub=x=>{const b=x.b;const cst=b.entries.filter(e=>e.constant).length;if(x.added)return `手动添加 · ${b.entries.length} 条`;if(b.scope==='global')return `全局 · ${b.entries.length} 条${cst?' · 常驻 '+cst:''}`;return `绑定${b.chars.map(id=>C(id)).filter(c=>c&&!c.deleted).map(dn).slice(0,2).join('、')} · ${b.entries.length} 条`};
 return `<div class="wb-wsec"><span>世界书</span><span class="g" style="font-size:12px">本次对话共 <span class="it">${wbK(tok)}</span> tokens</span></div>
 <div class="pad24 wb-wbs">${L.map(x=>`<div class="wb-wb" data-wbb="${x.b.id}">${wbCover(x.b.name.slice(0,1),x.b.paper,true)}<div style="flex:1;min-width:0"><b>${esc(x.b.name)}</b><span>${esc(sub(x))}</span></div>${wbTog(x.act,'data-wbt="'+x.b.id+'"')}</div>`).join('')||`<div class="wb-wb g" style="font-size:12.5px">还没有对这个聊天生效的世界书。</div>`}
 <div class="wb-wadd"><span data-wbadd style="display:flex;align-items:center;gap:8px">${I('plus','width:16px;height:16px')}<span style="font-size:13.5px;color:#111">添加世界书</span></span><span style="flex:1"></span><span class="g" data-wbprev>触发预览 ${WBCHEV}</span></div></div>`}
function wbChatBind(E,cid,p){const W=S.wb;
 $$('[data-wbt]',E).forEach(t=>t.onclick=ev=>{ev.stopPropagation();const id=t.dataset.wbt;const off=W.chatOff[cid]=W.chatOff[cid]||[];const i=off.indexOf(id);if(i>=0)off.splice(i,1);else off.push(id);save();p.lr()});
 $$('[data-wbb]',E).forEach(r=>{const id=r.dataset.wbb;r.onclick=ev=>{if(ev.target.closest('.tog'))return;wbDetail(id)};
  longPress(r,()=>{const add=W.chatAdd[cid]||[];const a=[{t:'打开这本书',ic:'wb_book',fn:()=>wbDetail(id)}];if(add.includes(id))a.push({t:'从这个聊天移除',ic:'wb_trash',dz:true,fn:()=>{W.chatAdd[cid]=add.filter(x=>x!==id);save();p.lr()}});actions(a,(wbBook(id)||{}).name)})});
 on(E,'[data-wbadd]',()=>{const have=wbChatList(cid).map(x=>x.b.id);const cand=W.books.filter(b=>!have.includes(b.id));
  const a=cand.map(b=>({t:b.name+(b.on?'':'（已停用）'),ic:'wb_book',fn:()=>{if(!b.on){b.on=true}W.chatAdd[cid]=[...new Set([...(W.chatAdd[cid]||[]),b.id])];W.chatOff[cid]=(W.chatOff[cid]||[]).filter(x=>x!==b.id);save();p.lr();toast('已添加「'+b.name+'」',1000)}}));
  a.push({t:'新建世界书…',ic:'plus',fn:()=>wbBookForm(null)});actions(a,cand.length?'添加到这个聊天':'没有其他书了')});
 on(E,'[data-wbprev]',()=>wbTest(null,cid))}

/* chat info (private / file helper) — 20261215a layout with 世界书 section */
function openChatInfo(cid){lifePush((E,p)=>{const c=C(cid);if(!c)return;const role=c.kind==='role';
 const wr=(k,a,v,right)=>`<div class="wb-wr" ${a?`data-a="${a}"`:''}><span>${k}</span>${right!=null?right:`<span class="v">${v||''}</span>${WBCHEV}`}</div>`;
 const tg=(k,v)=>`<div class="tog ${v?'on':''}" data-t="${k}"></div>`;
 E.innerHTML=SB()+`<div class="wb-wh"><div class="ib" data-back>${I('back')}</div><span class="cap" style="font-size:11px;letter-spacing:2.6px">CHAT INFO</span><div style="width:40px"></div></div><div class="scroll wb-sc" data-sc>
 ${c.kind==='file'?'':`<div class="wb-wmem"><div data-c>${mono(c,'','width:46px;height:46px;border-radius:14px;font-size:19px')}<span>${esc(dn(c))}</span></div><div data-ng><div class="mono wb-dash" style="width:46px;height:46px;border-radius:14px">${I('plus')}</div><span>发起群聊</span></div></div>`}
 <div class="pad24">${wr('查找聊天记录','search')}${wr('消息免打扰','','',tg('muted',c.muted))}${wr('置顶聊天','','',tg('pinned',c.pinned))}${role?wr('记忆与上下文','mem',(c.mems||[]).length+' 条'):''}</div>
 ${role?wbChatSec(cid):''}
 <div class="pad24">${wr('导出聊天记录','exp')}${wr('清空聊天记录','clear')}${wr('按日期删除','bydate')}${role?wr('提醒 · 特别关心','','',tg('care',c.care)):''}${wr('设置当前聊天背景','bg')}${role?wr(c.blocked?'移出黑名单':'加入黑名单','block')+wr('投诉（模拟）','rep'):''}</div><div class="lend"></div></div>`;
 bindHead(E);$$('[data-t]',E).forEach(t=>t.onclick=()=>{c[t.dataset.t]=!c[t.dataset.t];save();refreshAll();p.lr()});on(E,'[data-c]',()=>openContact(cid));on(E,'[data-ng]',()=>newGroup([cid]));
 $$('[data-a]',E).forEach(r=>r.onclick=()=>({search:()=>chatSearch(cid),bg:()=>bgPicker(cid),mem:()=>openMemory(cid),exp:()=>exportChat(cid),bydate:()=>delByDate(cid),clear:()=>confirmSheet('clear','清空和 '+dn(c)+' 的聊天记录？','不能撤销。','清空',()=>clearChat(cid)),block:()=>toggleBlock(cid),rep:()=>reportSheet(dn(c))}[r.dataset.a]()));
 if(role)wbChatBind(E,cid,p)})}
APPS.wb={n:'世界书',ic:'wb_book',go:()=>wbOpen()};
(function wbBoot(){const _l=load;load=function(){_l();wbEnsure()}})();
window.__wb={wbScan,wbParse,wbImport,wbExportST,wbExportZ,wbInject,wbActive,wbFind,wbTok,wbOpen,wbDetail,wbEditor,wbTest,wbSet,wbIO,wbFolders,wbBind,wbBookForm,wbMenu};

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
