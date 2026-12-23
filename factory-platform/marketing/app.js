(() => {
  const channels = [
    ['微信公众号','图文','品牌文章与客户运营'],['微信视频号','短视频','品牌故事与产品展示'],
    ['抖音','短视频','产品场景与短视频'],['快手','短视频','工厂与产品视频'],
    ['小红书','图文 / 视频','家装应用与产品种草'],['哔哩哔哩','视频','技术讲解与品牌内容'],
    ['知乎','问答 / 文章','电气知识与选型科普'],['百度百家号','文章','品牌资讯与搜索内容'],
    ['今日头条','图文 / 视频','行业资讯与品牌内容'],['腾讯新闻','文章','企业资讯与品牌报道'],
    ['搜狐号','文章','企业资讯与产品介绍'],['网易号','文章','行业内容与品牌资讯'],
    ['微博','图文 / 视频','品牌动态与话题'],['微信公众号搜一搜','搜索','公众号内容检索展示']
  ];
  const overseas = [['LinkedIn','企业内容'],['YouTube','视频'],['Facebook','社媒'],['Instagram','图片 / 视频'],['TikTok','短视频'],['Google Ads','广告']];
  const skills = [
    ['产品文案','根据产品资料生成推广文案'],['短视频脚本','生成镜头、画面与旁白'],['渠道改写','适配不同渠道的内容形式'],
    ['品牌审核','检查品牌名称与待核实的表述'],['推广策划','生成阶段目标与内容安排'],['多语言草稿','生成待人工审核的翻译任务']
  ];
  const pages = ['营销总览','国内推广矩阵','内容创作','推广排期','模型与技能','API 接口','海外推广接口','效果分析','视频生成','AI 独立站','AI SEO','AI GEO','AI 线索获客','AI 智能客服','客户管理','客户跟进','图片创作','参考内容创作','数字人口播','数字人直播','推广中心'];
  const promotionPages=['推广中心','国内推广矩阵','推广排期','AI 独立站','AI SEO','AI GEO','海外推广接口'];
  function promotionTabs(){return '<section class="promotion-tabs" aria-label="推广中心功能">'+promotionPages.map((p,i)=>'<button class="'+(p===page?'selected':'')+'" data-action="page" data-value="'+p+'" aria-current="'+(p===page?'page':'false')+'">'+['一键工作','渠道矩阵','推广排期','独立站','SEO','GEO','海外渠道'][i]+'</button>').join('')+'</section>'}
  function promotionHome(){return hero('推广中心','填写一次产品资料，批量准备渠道草稿并加入待审核排期。')+panel('一键准备推广',
    field('产品或推广主题','quickTopic',input('quickTopic','例如：NESSENT 七类网络线'))+
    field('已核实资料','quickFacts','<textarea id="quickFacts" placeholder="填写已确认的型号、规格和应用场景"></textarea>')+
    '<fieldset class="channel-choices"><legend>选择推广渠道</legend>'+channels.map((c,i)=>'<label><input type="checkbox" name="quickChannel" value="'+i+'" '+([1,2,4].includes(i)?'checked':'')+'> '+esc(c[0])+'</label>').join('')+'</fieldset>'+
    '<div class="actions">'+button('一键生成并加入待审核','quick-run')+'</div><p class="muted">当前为本地演示，生成草稿后由人工审核。不会自动向平台发布。</p>')+
    panel('工作进度','<div class="quick-stats"><span>草稿 <b>'+state.drafts.length+'</b></span><span>待审核 <b>'+state.queue.filter(q=>q.status==='待审核').length+'</b></span><span>待发布 <b>'+state.queue.filter(q=>q.status==='待发布').length+'</b></span></div><div class="actions">'+button('查看推广排期','page','推广排期',true)+button('编辑内容草稿','page','内容创作',true)+'</div>');}
  const key='nessent-marketing-demo-v1';
  const seed=()=>({drafts:[],queue:[],models:[{name:'GPT 演示模型',type:'模拟'},{name:'Gemini 演示模型',type:'模拟'},{name:'国内模型演示',type:'模拟'}],enabled:[],apis:[]});
  let state;
  try {state={...seed(),...JSON.parse(localStorage.getItem(key)||'{}')}} catch {state=seed()}
  let page=pages[0], timer;
  const main=document.getElementById('main'), nav=document.getElementById('navigation');
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function persist(){try{localStorage.setItem(key,JSON.stringify(state))}catch{notify('本地存储不可用')}}
  function notify(s){const n=document.getElementById('message');n.textContent=s;n.style.display='block';clearTimeout(timer);timer=setTimeout(()=>n.style.display='none',2600)}
  const options=arr=>arr.map(x=>'<option>'+esc(x)+'</option>').join('');
  const field=(label,id,html)=>'<label for="'+id+'">'+label+'</label>'+html;
  const input=(id,placeholder='')=>'<input id="'+id+'" placeholder="'+esc(placeholder)+'">';
  const select=(id,arr)=>'<select id="'+id+'">'+options(arr)+'</select>';
  const val=id=>document.getElementById(id)?.value.trim()||'';
  const hero=(title,desc)=>'<section class="hero"><h1>'+title+'</h1><p>'+desc+'</p></section>';
  const panel=(title,body)=>'<section class="panel"><h2>'+title+'</h2>'+body+'</section>';
  const button=(label,action,extra='',secondary=false)=>'<button '+(secondary?'class="secondary"':'')+' data-action="'+action+'" data-value="'+esc(extra)+'">'+label+'</button>';
  function show(p){page=p;render();window.scrollTo(0,0)}
  function render(){
    nav.innerHTML=window.NessentWorkspace.navigation(pages,page);
    let h='';
    if(page===pages[0]){
      h=window.NessentWorkspace.home(state);
    } else if(page==='推广中心'){
      h=promotionHome();
    } else if(page===pages[1]){
      h=hero(page,'覆盖国内主要内容与搜索渠道，按渠道准备推广素材。');
      h+=panel('渠道矩阵','<div class="grid">'+channels.map((c,i)=>'<div class="tile"><strong>'+esc(c[0])+'</strong><small>'+esc(c[1])+' · '+esc(c[2])+'</small><div class="actions">'+button('创建内容','channel',String(i),true)+'</div></div>').join('')+'</div>');
    } else if(page===pages[2]){
      h=hero(page,'选择渠道、模型和技能，生成可编辑的演示草稿。');
      h+=panel('创作任务',field('推广渠道','channel',select('channel',channels.map(c=>c[0]).concat(overseas.map(c=>c[0]))))+
        field('模型','model',select('model',state.models.map(m=>m.name)))+
        field('技能','skill',select('skill',skills.map(s=>s[0])))+
        field('产品或主题','topic',input('topic','例如 NESSENT 七类网络线'))+
        field('已核实资料','facts','<textarea id="facts" placeholder="填写产品资料、适用场景和已核实信息"></textarea>')+
        '<div class="actions">'+button('生成模拟草稿','generate')+'</div><div id="result"></div>');
      h+=panel('已保存草稿',state.drafts.length?state.drafts.map((d,i)=>'<div class="record"><b>'+esc(d.topic)+'</b><small>'+esc(d.channel)+' · '+esc(d.skill)+'</small><div class="actions">'+button('查看 / 编辑','edit',String(i),true)+button('加入排期','schedule',String(i),true)+button('生成视频','video-draft',String(i),true)+'</div></div>').join(''):'<p class="muted">暂无草稿</p>');
    } else if(page===pages[3]){
      h=hero(page,'管理待审核、待发布和人工记录的演示任务。');
      h+=panel('推广任务',state.queue.length?state.queue.map((q,i)=>'<div class="record"><b>'+esc(q.topic)+'</b><small>'+esc(q.channel)+' · '+esc(q.date)+' · '+esc(q.status)+'</small><div class="actions">'+(q.status==='待审核'?button('标记审核通过','approve',String(i),true):q.status==='待发布'?button('记录模拟发布','publish',String(i),true):'')+button('取消任务','cancel',String(i),true)+'</div></div>').join(''):'<p>请在内容创作中保存草稿并加入排期。</p>'+button('前往内容创作','page',pages[2]));
    } else if(page===pages[4]){
      h=hero(page,'管理模型演示配置和内置内容技能。');
      h+=panel('模型列表',state.models.map(m=>'<div class="record"><b>'+esc(m.name)+'</b><small>'+esc(m.type)+'</small></div>').join('')+
        field('新增模型名称','modelname',input('modelname','例如：企业模型'))+button('添加演示模型','addmodel'));
      h+=panel('技能目录',skills.map(s=>'<div class="record"><b>'+esc(s[0])+'</b><small>'+esc(s[1])+'</small></div>').join('')+button('使用技能','page',pages[2],true));
    } else if(page===pages[5]){
      h=hero(page,'配置接口演示信息，真实模型与渠道调用需接入服务端。');
      h+=panel('接口配置',field('接口名称','apiname',input('apiname','例如：企业模型接口'))+
        field('接口地址','apiurl',input('apiurl','https://example.com/api'))+
        '<p class="muted">仅保存接口名称和地址，不保存密钥，不发起网络调用。</p>'+button('保存演示配置','addapi')+
        state.apis.map(a=>'<div class="record"><b>'+esc(a.name)+'</b><small>'+esc(a.url)+' · 未连接</small></div>').join(''));
    } else if(page===pages[6]){
      h=hero(page,'海外渠道预留入口，后续接入各平台正式接口。');
      h+=panel('海外渠道', '<div class="grid">'+overseas.map(c=>'<div class="tile"><strong>'+esc(c[0])+'</strong><small>'+esc(c[1])+' · 待接入</small>'+button('创建草稿','overseas',c[0],true)+'</div>').join('')+'</div>');
    } else if(page===pages[8]){
      h=hero(page,'选择内容和视频模型，生成可预览的视频。')+window.NessentVideo.render(state.drafts);
    } else if(pages.indexOf(page)>=9){
      h=window.NessentWorkspace.render(page);
    } else {
      h=hero(page,'查看模拟推广效果和本地任务统计。');
      h+=panel('示例效果数据','<p class="muted">下列为固定模拟数据，仅用于演示。</p>'+channels.slice(0,6).map((c,i)=>'<div class="record"><div class="row"><b>'+esc(c[0])+'</b><span>'+[12400,9800,18600,6300,11200,7400][i].toLocaleString()+' 次曝光</span></div><div style="height:8px;background:#eee;border-radius:8px"><div style="height:100%;background:#89282f;border-radius:8px;width:'+ [67,53,100,34,60,40][i] +'%"></div></div></div>').join(''));
      h+=panel('本地任务统计','<p>草稿 '+state.drafts.length+' · 排期 '+state.queue.length+' · 已模拟发布 '+state.queue.filter(q=>q.status==='已模拟发布').length+'</p>');
    }
    main.innerHTML='<div class="workspace-breadcrumb"><span>工作空间</span><b>›</b><strong>'+esc(promotionPages.includes(page)?'推广中心':page)+'</strong></div>'+(promotionPages.includes(page)?promotionTabs():'')+h;
  }
  let current=null;
  function draftEditor(d){
    current=d;
    document.getElementById('result').innerHTML=panel('模拟生成结果','<p class="muted">'+esc(d.model)+' · '+esc(d.skill)+' · 待人工审核</p><textarea id="drafttext">'+esc(d.text)+'</textarea><div class="actions">'+button('保存草稿','save')+button('复制内容','copy','',true)+'</div>');
  }
  document.addEventListener('click',async e=>{
    const b=e.target.closest('[data-action]');if(!b)return;
    const a=b.dataset.action,v=b.dataset.value,i=Number(v);
    if(a==='page')return show(v);
    if(a==='quick-run'){
      const topic=val('quickTopic'),facts=val('quickFacts');
      const selected=[...document.querySelectorAll('input[name="quickChannel"]:checked')].map(n=>channels[Number(n.value)]);
      if(!topic)return notify('请填写推广主题');
      if(!facts)return notify('请填写已核实资料');
      if(!selected.length)return notify('请选择至少一个渠道');
      const date=new Date().toLocaleDateString('sv-SE');
      selected.forEach(([channel,type])=>{
        const d={topic,channel,model:'本地模板演示',skill:'渠道改写',text:topic+'｜NESSENT 奈施特\n'+facts+'\n'+(type==='短视频'||type==='视频'?'画面建议：展示产品与应用场景。\n':'')+'欢迎咨询产品规格与选型。'};
        state.drafts.push(d);state.queue.push({...d,date,status:'待审核'});
      });
      persist();render();return notify('已生成 '+selected.length+' 份草稿并加入待审核');
    }
    if(a==='bot-task'){
      const task=document.getElementById('botRequest').value.trim();
      if(!task)return notify('请描述业务需求');
      const target=window.NessentWorkspace.route(task);
      sessionStorage.setItem('nessent-bot-task',task);show(target);
      if(target==='内容创作')document.getElementById('topic').value=task;
      if(target==='视频生成'){document.getElementById('videoPrompt').value=task;sessionStorage.removeItem('nessent-bot-task')}
      if(target==='内容创作')sessionStorage.removeItem('nessent-bot-task');
      return;
    }
    if(a==='suggest-task'){document.getElementById('botRequest').value=v;document.getElementById('botRequest').focus();return}
    if(a==='channel'){show(pages[2]);document.getElementById('channel').value=channels[i][0];return}
    if(a==='overseas'){show(pages[2]);document.getElementById('channel').value=v;return}
    if(a==='video-draft'){show(pages[8]);window.NessentVideo.select(i);return}
    if(a==='generate'){
      const topic=val('topic');if(!topic)return notify('请填写产品或主题');
      const channel=val('channel'),model=val('model'),skill=val('skill'),facts=val('facts')||'产品规格与性能资料待确认';
      const templates={
        '产品文案':topic+'｜NESSENT 奈施特\n探索电气产品应用。\n产品资料：'+facts+'\n欢迎咨询产品选型与详细资料。',
        '短视频脚本':'主题：'+topic+'\n镜头一：品牌与产品画面\n镜头二：展示应用场景\n镜头三：介绍已核实资料：'+facts+'\n镜头四：邀请咨询',
        '渠道改写':channel+' 内容草稿\n'+topic+'\n'+facts+'\n了解更多产品资料，请联系品牌团队。',
        '品牌审核':'审核主题：'+topic+'\n品牌名称：NESSENT 奈施特\n待核对资料：'+facts+'\n请人工核实型号、认证及性能表述。',
        '推广策划':topic+' 推广计划\n第一阶段：整理产品资料\n第二阶段：在 '+channel+' 发布内容\n第三阶段：复盘互动与询盘',
        '多语言草稿':'翻译任务：'+topic+'\n源资料：'+facts+'\n目标语言待指定，需人工审核。'
      };
      return draftEditor({topic,channel,model,skill,text:templates[skill]});
    }
    if(a==='save'&&current){current.text=val('drafttext');if(!current.text)return notify('草稿不能为空');if(current.index===undefined)state.drafts.push({...current});else state.drafts[current.index]={...current};persist();render();return notify('草稿已保存')}
    if(a==='edit'){const d=state.drafts[i];if(!d)return;show(pages[2]);draftEditor({...d,index:i});return}
    if(a==='copy'){try{await navigator.clipboard.writeText(val('drafttext'));notify('已复制')}catch{document.getElementById('drafttext')?.select();notify('请手动复制')}return}
    if(a==='schedule'){const d=state.drafts[i];if(!d)return;const date=prompt('输入计划日期（YYYY-MM-DD）',new Date().toISOString().slice(0,10));if(!date)return;if(!/^\d{4}-\d{2}-\d{2}$/.test(date))return notify('日期格式应为 YYYY-MM-DD');state.queue.push({...d,date,status:'待审核'});persist();show(pages[3]);return notify('已加入演示排期')}
    if(a==='approve'||a==='publish'||a==='cancel'){if(!state.queue[i])return;if(a==='cancel'){if(!confirm('取消此演示任务？'))return;state.queue.splice(i,1)}else state.queue[i].status=a==='approve'?'待发布':'已模拟发布';persist();render();return notify('任务状态已更新')}
    if(a==='addmodel'){const name=val('modelname');if(!name)return notify('请填写模型名称');state.models.push({name,type:'模拟'});persist();render();return notify('模型已添加')}
    if(a==='addapi'){const name=val('apiname'),url=val('apiurl');if(!name||!url)return notify('请填写名称和地址');try{const u=new URL(url);if(!['http:','https:'].includes(u.protocol))throw Error()}catch{return notify('请输入有效的 HTTP 地址')}state.apis.push({name,url});persist();render();return notify('演示配置已保存')}
    if(a==='reset'&&confirm('清除本地营销演示记录？')){state=seed();persist();render();notify('演示数据已重置')}
  });
  render();
})();
