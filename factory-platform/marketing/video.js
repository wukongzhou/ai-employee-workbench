(() => {
  const models=['本地动态字幕演示','可灵 Kling','即梦','海螺'];
  let drafts=[], objectUrl='', busy=false;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const el=id=>document.getElementById(id);
  function render(items){
    drafts=items;
    return '<section class="panel"><h2>创建视频</h2><p class="muted">选择已保存的内容，生成本地动态字幕视频或调用已接入的国内模型。</p>'+
      '<label for="videoDraft">内容草稿</label><select id="videoDraft"><option value="">选择草稿</option>'+
      items.map((d,i)=>'<option value="'+i+'">'+esc(d.topic)+' · '+esc(d.channel)+'</option>').join('')+'</select>'+
      '<label for="videoModel">视频模型</label><select id="videoModel">'+models.map(m=>'<option>'+m+'</option>').join('')+'</select>'+
      '<label for="videoPrompt">视频内容 / 提示词</label><textarea id="videoPrompt" placeholder="选择草稿后自动填入，也可直接输入视频内容"></textarea>'+
      '<label for="videoAspect">画面比例</label><select id="videoAspect"><option value="9:16">9:16 竖屏</option><option value="16:9">16:9 横屏</option><option value="1:1">1:1 方形</option></select>'+
      '<label for="videoDuration">时长</label><select id="videoDuration"><option value="6">6 秒</option><option value="10">10 秒</option><option value="15">15 秒</option></select>'+
      '<div id="videoEndpointBox" hidden><label for="videoEndpoint">模型服务接口地址</label><input id="videoEndpoint" placeholder="https://your-service.example/video/jobs"><p class="muted">需由企业服务接入对应模型并返回 videoUrl，或返回 statusUrl 供查询。密钥由服务端管理。</p></div>'+
      '<div class="actions"><button data-video-action="generate">生成视频</button></div><p id="videoStatus" role="status" class="muted"></p><div id="videoPreview"></div></section>';
  }
  function select(i){if(el('videoDraft')){el('videoDraft').value=String(i);fillDraft()}}
  function fillDraft(){const d=drafts[Number(el('videoDraft').value)];if(el('videoDraft').value!==''&&d)el('videoPrompt').value=d.text}
  function status(s){if(el('videoStatus'))el('videoStatus').textContent=s}
  function preview(url,download){
    const box=el('videoPreview');if(!box)return;
    box.replaceChildren();
    const video=document.createElement('video');video.controls=true;video.playsInline=true;video.src=url;video.style='width:100%;max-width:480px;border-radius:12px;display:block;margin:12px 0';
    box.append(video);
    if(download){const a=document.createElement('a');a.href=url;a.download='nessent-video.webm';a.textContent='下载演示视频';box.append(a)}
  }
  async function localVideo(prompt,aspect,seconds){
    if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)throw Error('当前浏览器不支持视频录制，请使用新版 Chrome 或连接模型服务。');
    const canvas=document.createElement('canvas');
    [canvas.width,canvas.height]=aspect==='9:16'?[540,960]:aspect==='16:9'?[960,540]:[720,720];
    const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
    const lines=prompt.split(/\n+/).filter(Boolean);
    const stream=canvas.captureStream(25);
    const mime=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));
    if(!mime){stream.getTracks().forEach(t=>t.stop());throw Error('当前设备不支持 WebM 录制，请连接模型服务。')}
    const recorder=new MediaRecorder(stream,{mimeType:mime}),chunks=[];
    return await new Promise((resolve,reject)=>{
      let start;
      const draw=now=>{
        if(start===undefined)start=now;
        const t=(now-start)/1000,progress=Math.min(t/seconds,1);
        const grad=ctx.createLinearGradient(0,0,w,h);grad.addColorStop(0,'#261a1c');grad.addColorStop(1,'#852830');ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
        ctx.strokeStyle='#c39b64';ctx.lineWidth=3;ctx.beginPath();ctx.arc(w*.8,h*.22,w*(.16+.025*Math.sin(t*2)),0,Math.PI*2);ctx.stroke();
        ctx.fillStyle='#e4c38f';ctx.font='bold '+Math.round(w*.055)+'px sans-serif';ctx.fillText('NESSENT  奈施特',w*.08,h*.12);
        ctx.fillStyle='#fff';ctx.font='bold '+Math.round(w*.065)+'px sans-serif';
        const line=lines[Math.min(lines.length-1,Math.floor(progress*lines.length))]||prompt;
        let row='',y=h*.45;
        for(const c of line.slice(0,100)){if(ctx.measureText(row+c).width>w*.84){ctx.fillText(row,w*.08,y);y+=w*.09;row=c}else row+=c}
        ctx.fillText(row,w*.08,y);
        ctx.fillStyle='#e4c38f';ctx.fillRect(w*.08,h*.9,w*.84*progress,Math.max(4,h*.006));
        if(progress<1)requestAnimationFrame(draw);else if(recorder.state==='recording')recorder.stop();
      };
      recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
      recorder.onerror=()=>{stream.getTracks().forEach(t=>t.stop());reject(Error('视频录制失败'))};
      recorder.onstop=()=>{stream.getTracks().forEach(t=>t.stop());resolve(new Blob(chunks,{type:'video/webm'}))};
      recorder.start();requestAnimationFrame(draw);
    });
  }
  async function providerVideo(model,prompt,aspect,duration,endpoint){
    const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model,prompt,aspect,duration:Number(duration)})});
    if(!res.ok)throw Error('模型服务请求失败，状态 '+res.status);
    let result=await res.json();
    for(let i=0;!result.videoUrl&&result.statusUrl&&i<60;i++){
      status('模型正在生成视频，请稍候');
      await new Promise(r=>setTimeout(r,3000));
      const poll=await fetch(result.statusUrl);if(!poll.ok)throw Error('查询任务失败');
      result={statusUrl:result.statusUrl,...await poll.json()};
      if(result.status==='failed')throw Error('模型生成失败');
    }
    if(!result.videoUrl)throw Error('服务尚未返回视频地址');
    const url=new URL(result.videoUrl);if(!['http:','https:'].includes(url.protocol))throw Error('视频地址格式无效');
    return url.href;
  }
  document.addEventListener('change',e=>{
    if(e.target.id==='videoDraft')fillDraft();
    if(e.target.id==='videoModel')el('videoEndpointBox').hidden=e.target.value===models[0];
  });
  document.addEventListener('click',async e=>{
    const button=e.target.closest('[data-video-action]');if(!button||busy)return;
    const prompt=el('videoPrompt').value.trim(),model=el('videoModel').value,aspect=el('videoAspect').value,duration=el('videoDuration').value;
    if(!prompt){status('请先选择草稿或填写视频内容');return}
    const endpoint=el('videoEndpoint').value.trim();
    if(model!==models[0]&&!/^https?:\/\//i.test(endpoint)){status('请填写已接入模型的服务接口地址');return}
    busy=true;button.disabled=true;status('正在生成视频');
    try{
      if(objectUrl){URL.revokeObjectURL(objectUrl);objectUrl=''}
      if(model===models[0]){
        const blob=await localVideo(prompt,aspect,Number(duration));objectUrl=URL.createObjectURL(blob);preview(objectUrl,true);
      }else preview(await providerVideo(model,prompt,aspect,duration,endpoint),false);
      status('视频已生成，可预览');
    }catch(err){status(err.message||'生成失败，请检查模型服务')}
    finally{busy=false;button.disabled=false}
  });
  window.NessentVideo={render,select};
})();
