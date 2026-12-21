'use strict';
/* 接口约定:CONFIG.API_BASE 为空时使用本地演示数据;填写后,每个操作改为 POST JSON 到 API_BASE/名称(点换成斜杠),
   页面始终用 state 返回的完整状态渲染。模型层只接 GPT 与 Gemini(S.settings.model 为路由偏好);海外渠道在 S.channels。 */
const CONFIG={BRAND:'数字员工工作台',API_BASE:''};
const KEY='bw_state_v3',$=s=>document.querySelector(s),uid=()=>Math.random().toString(36).slice(2,8);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SEED={
 settings:{model:'auto'},usage:{openai:0,gemini:0},
 products:[
  {id:'p1',name:'速干运动毛巾',en:'Quick-dry Sports Towel',pts:['3 秒吸水','轻薄易携带','支持定制 Logo'],pe:['Absorbs in 3 seconds','Light and packable','Custom logo available'],price:'¥29 起'},
  {id:'p2',name:'折叠收纳箱',en:'Foldable Storage Box',pts:['折叠后仅 5 厘米','承重 30 公斤','多色可选'],pe:['Folds down to 5 cm','Holds up to 30 kg','Multiple colors'],price:'¥59 起'}],
 drafts:[],posts:[],tasks:[],
 site:{productId:'p1',lang:'zh',generated:false,published:false,theme:'#5b45e6'},
 inquiries:[
  {id:'i1',who:'晨光礼品有限公司',from:'独立站',qty:'1,000 条',need:'单色 Logo,月底前到货',stage:'待报价',owner:'销售 A',next:'补收矢量 Logo',missing:['矢量 Logo','最终到货日期'],reply:null},
  {id:'i2',who:'Ashmere Gifts Ltd',from:'WhatsApp(预留)',qty:'600 pcs',need:'Laser logo, ship to Manchester',stage:'意向明确',owner:'销售 B',next:'确认样品方案',missing:['Sample address'],reply:null}],
 channels:[
  {id:'douyin',name:'抖音',region:'cn',note:'官方发布接口'},{id:'xhs',name:'小红书',region:'cn',note:'半自动'},
  {id:'mp',name:'微信公众号',region:'cn',note:'发布需认证企业号'},{id:'wecom',name:'企业微信',region:'cn',note:'客户联系'},
  {id:'fb',name:'Facebook',region:'global',note:'应用审核 + 商业验证'},{id:'ig',name:'Instagram',region:'global',note:'应用审核 + 商业验证'},
  {id:'tt',name:'TikTok',region:'global',note:'需通过应用审核'},{id:'yt',name:'YouTube',region:'global',note:'Data API'},
  {id:'li',name:'LinkedIn',region:'global',note:'官方 API'},{id:'wa',name:'WhatsApp',region:'global',note:'Cloud API'}].map(c=>({...c,connected:c.region==='cn'})),
 report:{lab:{7:['周一','周二','周三','周四','周五','周六','周日'],30:['第 1 周','第 2 周','第 3 周','第 4 周']},visits:{7:[130,175,160,235,205,95,120],30:[820,910,870,1040]},leads:{7:[2,4,3,7,5,1,2],30:[14,19,17,23]},
  rows:[['独立站','—',16,'7/7 天'],['抖音',688,6,'6/7 天'],['小红书',392,4,'7/7 天'],['公众号',215,3,'7/7 天'],['Facebook(预留)','—','—','未连接']]}
};
let S=(()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}})()||JSON.parse(JSON.stringify(SEED));
let selI=null,tips=false,taskF='all',postF='all',crmV='list',rng=7,met='visits',editing=null,rl='zh',dev='d',pre=null,askReset=false,addInq=false;const shown={};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const prod=id=>S.products.find(x=>x.id===id)||S.products[0];
const lab=t=>({copy:'文案',poster:'海报图',video:'短视频'}[t]);
const TIPS=[['继续测试表现最好的内容方向','写一条延续热门方向的抖音文案'],['补齐覆盖不全的渠道数据后再比较','复盘本周数据'],['把本周新询盘交给跟进任务','整理新询盘并准备回复']];
const use=m=>{S.usage[/^GPT/.test(m)?'openai':'gemini']+=300+Math.floor(Math.random()*900)};
const MODEL_LABEL={auto:'自动路由(按任务选 GPT 或 Gemini)',gpt:'优先 GPT',gemini:'优先 Gemini'};
const pickModel=(m,pref)=>{const hi=m==='report',lo=m==='content'||m==='posts';
 return pref==='gpt'?(hi?'GPT-6.3 Astra':lo?'GPT-6 Luna':'GPT-6.2 Sol'):pref==='gemini'?(hi?'Gemini 4 Argon':lo?'Gemini 3.5 Flash-Lite':'Gemini 3.8 Flash'):({content:'Gemini 3.5 Flash-Lite',posts:'Gemini 3.5 Flash-Lite',site:'GPT-6.2 Sol',crm:'GPT-6.2 Sol',report:'GPT-6.3 Astra'}[m])};
function mkDraft({productId,type,lang,tn=0}){
 const p=prod(productId),en=lang==='en',n=en?p.en:p.name,pts=en?p.pe:p.pts;
 const T=['pro','warm','promo'][tn%3],body=type==='copy'?(T==='warm'?(en?`Meet ${n}: ${pts.join(', ')}. Happy to help anytime.`:`${n}来啦!${pts.join(',')}。有需要随时找我们聊聊。`):T==='promo'?(en?`Limited offer: ${n}. ${pts.join(' · ')}. ${p.price}. Order now!`:`限时特惠 · ${n}|${pts.join(' · ')}|${p.price},先到先得!`):en?`${n}: ${pts.join(' · ')}. Ask for a quote and a sample today.`:`【${n}】${pts.join(',')}。${p.price},现在咨询可获报价与样品方案。`)
  :type==='poster'?`${n}\n${pts[tn%pts.length]}`
  :(en?`Shot 1: product close-up\nShot 2: real-life use\nShot 3: on-screen text “${pts[tn%pts.length]}”\nEnd: Get a quote`:`镜头 1:产品特写\n镜头 2:使用场景\n镜头 3:字幕“${pts[tn%pts.length]}”\n结尾:引导咨询`);
 const d={id:uid(),productId:p.id,type,lang,title:`${n} · ${lab(type)}`,body,status:'draft',tn};S.drafts.unshift(d);use(pickModel('content',S.settings.model));return d}
