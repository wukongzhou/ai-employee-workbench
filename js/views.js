/* ---- 视图 ---- */
const chip=(t,c='')=>`<span class="chip ${c}">${t}</span>`;
const stC={draft:['草稿',''],confirmed:['已确认','ok'],review:['待审核','warn'],published:['已发布(演示)','ok'],blocked:['渠道未连接','warn'],rejected:['已驳回','']};
const st=k=>chip(stC[k][0],stC[k][1]);
const chName=id=>(S.channels.find(c=>c.id===id)||{}).name;
const opts=(a,sel)=>a.map(([v,t])=>`<option value="${esc(v)}"${v===sel?' selected':''}>${esc(t)}</option>`).join('');
const prodOpts=sel=>opts(S.products.map(p=>[p.id,p.name]),sel);
const chOpts=()=>['cn','global'].map(r=>`<optgroup label="${r==='cn'?'国内':'海外(预留)'}">${opts(S.channels.filter(c=>c.region===r).map(c=>[c.id,c.name]))}</optgroup>`).join('');
const seg=(a,cur,items)=>`<span class="seg">${items.map(([v,t])=>`<button data-a="${a}" data-v="${v}" class="${String(cur)===String(v)?'on':''}">${t}</button>`).join('')}</span>`;
const bt=(a,id,t,c='',v='')=>`<button class="btn ${c}" data-a="${a}" data-id="${id}" data-v="${esc(v)}">${t}</button>`;
function copy(t){const fb=()=>{const x=document.createElement('textarea');x.value=t;document.body.append(x);x.select();try{document.execCommand('copy');toast('已复制')}catch(e){toast('请手动复制')}x.remove()};
 try{navigator.clipboard.writeText(t).then(()=>toast('已复制'),fb)}catch(e){fb()}}
const draftBody=d=>`<div class="tags">${chip(lab(d.type))}${chip('AI 生成','gl')}${chip(d.lang==='en'?'English':'中文')}${st(d.status)}</div>${d.type==='poster'?`<div class="poster">${esc(d.body)}</div>`:`<p class="pre">${esc(d.body)}</p>`}`;
const cnt={bot:()=>S.tasks.filter(t=>t.status==='awaiting').length,posts:()=>S.posts.filter(p=>p.status==='review').length,crm:()=>S.inquiries.filter(i=>i.stage==='新询盘').length};
const MODS=[['bot','工作台总览','🏠'],['content','内容创作','✍️'],['site','独立站','🌐'],['posts','发布队列','📤'],['crm','询盘与客户','👥'],['report','数据周报','📊'],['kb','产品资料','📚'],['channels','模型与渠道','🔌'],['developer','开发者接口','⚙️']];
const CAPS=[['bot','工作台总览','一句话交代需求,Bot 分步办理并等你确认','🏠'],['content','内容创作','文案、海报图、短视频脚本,中英双语','✍️'],['site','独立站','按产品资料生成站点草稿和询盘入口','🌐'],['posts','发布队列','多渠道排期,审核后再发布','📤'],['crm','询盘与客户','整理需求、标出缺项、生成回复草稿','👥'],['report','数据周报','汇总渠道数据,给出下一步建议','📊'],['channels','模型与渠道','GPT / Gemini 路由,国内渠道可用,海外渠道预留','🔌']];
const QUICK=[['✍️','写文案','为速干运动毛巾写一条抖音文案'],['🖼️','做海报','为折叠收纳箱做一张海报'],['🎬','视频脚本','为速干运动毛巾准备一条英文短视频脚本'],['🌐','独立站','生成折叠收纳箱的英文独立站'],['💬','回复询盘','整理新询盘并准备回复'],['📤','排发布','把最新内容发布到抖音和小红书'],['📊','周报复盘','复盘本周数据']];
const SW=['#5b45e6','#0f9b8e','#e0568a','#d97706','#2563eb'],WH=['立即','今晚 20:00','明早 09:00'],FLOW=['新询盘','待报价','意向明确','已回复','已成交'],STG=FLOW.concat('已流失');
const V={};
V.home=()=>`<div class="wrap"><section class="hero"><div><span class="chip gl">演示站 · 数据为示例</span><h1>说一句需求,<br><em>数字员工</em>帮你做内容、发出去、跟进客户</h1><p>产品资料只交一次,文案、独立站、发布和询盘回复都围绕同一份资料;每个关键步骤都会停在“待你确认”。</p><p class="acts"><a class="btn" href="#bot">进入工作台 →</a><a class="btn ghost" href="#channels">模型与渠道</a></p></div><div class="card"><div class="you">为速干运动毛巾写一条英文短视频脚本</div><div class="stp"><span class="d">✓ 读取产品资料</span><span class="d">✓ 生成脚本草稿</span><span class="d">✓ 加上 AI 标识</span><span>… 待你确认</span></div><div class="acts"><button class="btn sm">确认</button><button class="btn ghost sm">打回</button></div></div></section><h2>能做什么</h2><div class="grid">${CAPS.map(([id,n,d,i])=>`<a class="card hov" href="#${id}"><div class="ic">${i}</div><h3>${n}</h3><span class="mute">${d}</span></a>`).join('')}</div><h2>工作方式</h2><div class="steps card"><div>说出需求</div><div>Bot 办理</div><div>你来确认</div><div>成果交付</div></div><p class="mute">所有成果都带“AI 生成”标识。演示数据保存在你的浏览器本地。</p></div>`;
function res(t){
 const d=S.drafts.find(x=>x.id===t.res.draft),i=S.inquiries.find(x=>x.id===t.res.inquiry);
 if(t.module==='content'&&d)return draftBody(d);
 if(t.module==='posts')return `<p>已排入:${S.posts.filter(p=>p.draftId===t.res.draft).map(p=>chName(p.channelId)+' '+st(p.status)).join('、')}。<a href="#posts">去发布队列</a></p>`;
 if(t.module==='crm'&&i&&i.reply)return `<p><b>${esc(i.who)}</b> 的回复草稿:</p><p class="pre">${esc(i.reply.zh)}\n\n${esc(i.reply.en)}</p>`;
 if(t.module==='site')return `<p>站点草稿已生成。<a href="#site">去独立站预览</a></p>`;
 return `<p>建议:${TIPS.map(x=>x[0]).join(';')}</p>`}
const resText=t=>{const d=S.drafts.find(x=>x.id===t.res.draft),i=S.inquiries.find(x=>x.id===t.res.inquiry);return d?d.body:i&&i.reply?i.reply.zh+'\n\n'+i.reply.en:t.text};
function taskCard(t){
 const n=shown[t.id]??t.steps.length,done=n>=t.steps.length;
 return `<section class="card"><div class="tags"><b>${esc(t.text)}</b>${chip(esc(t.model),'gl')}${t.status==='done'?chip('已确认','ok'):t.status==='rejected'?chip('已打回'):chip('待你确认','warn')}</div>
 <div class="stp">${t.steps.map((s,i)=>`<span class="${i<n?'d':''}">${i<n?'✓':'·'} ${s}</span>`).join('')}</div>
 ${done?res(t)+`<div class="acts">${t.status==='awaiting'?bt('task',t.id,'确认','sm','1')+bt('task',t.id,'打回','ghost sm','0'):''}${bt('regen',t.id,'重新生成','ghost sm')}${bt('copyres',t.id,'复制结果','ghost sm')}${bt('deltask',t.id,'删除','bad sm')}</div>`:''}</section>`}
V.bot=()=>{const aw=cnt.bot(),L=S.tasks.filter(t=>taskF==='all'||(taskF==='wait'?t.status==='awaiting':t.status!=='awaiting'));
 return `<div class="kpis">${[['bot','待确认任务',aw],['content','内容草稿',S.drafts.length],['posts','待审核发布',cnt.posts()],['crm','新询盘',cnt.crm()]].map(([id,n,v])=>`<button class="kpi" data-a="go" data-id="${id}"><b>${v}</b><span>${n}</span></button>`).join('')}</div>
 <section class="card"><h3>说出业务需求</h3><form class="row" data-f="bot"><input name="text" placeholder="例如:为速干运动毛巾准备一条英文短视频脚本" required><button class="btn">交给 Bot</button></form>
 <div class="qk">${QUICK.map(([i,n,q])=>`<button class="qb" data-a="quick" data-v="${q}"><span>${i}</span>${n}</button>`).join('')}</div>
 <div class="bar2"><span class="mute">模型</span>${seg('prof',S.settings.model,[['auto','自动'],['gpt','优先 GPT'],['gemini','优先 Gemini']])}</div></section>
 <div class="bar2">${seg('tf',taskF,[['all','全部'],['wait','待确认'],['done','已处理']])}${aw>1?bt('allok','','全部确认','sm'):''}</div>
 ${L.map(taskCard).join('')||'<p class="mute">还没有任务,点上面的快捷按钮试试。</p>'}`};
V.content=()=>`<section class="card"><h3>生成内容</h3><form class="row" data-f="content"><label>产品<select name="productId">${prodOpts(pre)}</select></label><label>形式<select name="type">${opts([['copy','文案'],['poster','海报图(示意)'],['video','短视频脚本']])}</select></label><label>语气<select name="tone">${opts([['pro','专业'],['warm','亲切'],['promo','促销']])}</select></label><label>语言<select name="lang">${opts([['zh','中文'],['en','English']])}</select></label><button class="btn">生成</button></form></section>
 ${S.drafts.map(d=>`<section class="card"><h3>${esc(d.title)}</h3>${editing===d.id?`<textarea id="ed-${d.id}" rows="5">${esc(d.body)}</textarea><div class="acts">${bt('dsave',d.id,'保存','sm')}${bt('dedit','','取消','ghost sm')}</div>`:draftBody(d)}
 <div class="acts">${bt('dedit',d.id,'编辑','ghost sm')}${bt('dcopy',d.id,'复制','ghost sm')}${bt('dregen',d.id,'换一版','ghost sm')}${d.status==='draft'?bt('dok',d.id,'确认','sm'):''}${bt('ddel',d.id,'删除','bad sm')}</div>
 <div class="row2"><select id="ch-${d.id}">${chOpts()}</select>${bt('queue',d.id,'排入发布队列','sm')}${bt('queueall',d.id,'排入全部国内渠道','ghost sm')}</div></section>`).join('')||'<p class="mute">还没有内容,先生成一条。</p>'}`;
V.site=()=>{const s=S.site,p=prod(s.productId),en=s.lang==='en';
 return `<section class="card"><h3>生成独立站草稿</h3><form class="row" data-f="site"><label>产品<select name="productId">${prodOpts(s.productId)}</select></label><label>语言<select name="lang">${opts([['zh','中文'],['en','English']],s.lang)}</select></label><button class="btn">生成</button></form></section>`+
 (s.generated?`<section class="card"><div class="bar2"><span class="tags">${chip('AI 生成','gl')}${s.published?chip('已发布(演示)','ok'):chip('草稿 · 未发布','warn')}</span><span class="acts">${seg('dev',dev,[['d','桌面'],['m','手机']])}<span class="sws">${SW.map(c=>`<button class="sw ${c===s.theme?'on':''}" style="background:${c}" data-a="theme" data-v="${c}" aria-label="主题色"></button>`).join('')}</span>${s.published?bt('unpub','','下线','bad sm')+bt('copylink','','复制链接','ghost sm'):bt('pubsite','','确认发布(演示)','sm')}</span></div>
 <div class="dev ${dev}" style="--sp:${s.theme}"><div class="store"><span class="chip">${en?'Official Store':'官方店'}</span><h2>${esc(en?p.en:p.name)}</h2><p>${(en?p.pe:p.pts).map(x=>chip(esc(x))).join(' ')}</p><p><b>${esc(p.price)}</b></p>
 <details><summary>${en?'FAQ: Can I get a sample?':'常见问题:可以先拿样吗?'}</summary><p class="mute">${en?'Yes. Tell us your needs and we will arrange a sample.':'可以。告诉我们需求,我们安排样品。'}</p></details>
 <form class="row" data-f="inq"><input name="who" placeholder="${en?'Your name or company':'称呼 / 公司'}" required><input name="need" placeholder="${en?'What do you need?':'需求(数量、定制等)'}" required><button class="btn" style="background:var(--sp)">${en?'Request a quote':'获取报价'}</button></form></div></div>
 <p class="mute">提交上面的询盘表单,会进入“询盘与客户”。</p></section>`:'<p class="mute">选择产品后点“生成”。</p>')};
V.posts=()=>{const L=S.posts.filter(q=>postF==='all'||q.status===postF),rv=cnt.posts();
 return `<section class="card"><div class="bar2"><h3>发布队列</h3><span class="acts">${seg('pf',postF,[['all','全部'],['review','待审核'],['published','已发布'],['blocked','受阻']])}${rv?bt('pall','','全部通过','sm','1')+bt('pall','','全部驳回','bad sm','0'):''}${bt('pclr','','清理已完成','ghost sm')}</span></div>
 ${L.length?`<div class="scroll"><table class="tbl">${L.map(q=>{const c=S.channels.find(x=>x.id===q.channelId),d=S.drafts.find(x=>x.id===q.draftId);
 return `<tr><td>${c.name} ${c.region==='global'?chip('海外·预留','gl'):''}</td><td>${esc(d&&d.title)}</td><td>${q.status==='review'?`<select data-c="when" data-id="${q.id}" style="width:auto">${opts(WH.map(w=>[w,w]),q.when)}</select>`:esc(q.when||'—')}</td><td>${st(q.status)}</td><td>${q.status==='review'?bt('post',q.id,'通过并发布','sm','1')+' '+bt('post',q.id,'驳回','ghost sm','0'):q.status==='blocked'?bt('go','channels','去连接渠道','ghost sm'):''}</td></tr>`}).join('')}</table></div>`:'<p class="mute">没有记录。在“内容创作”里选一条内容排入。</p>'}</section>`};
