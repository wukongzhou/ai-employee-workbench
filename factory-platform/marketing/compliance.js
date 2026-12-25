/* AI 生成内容标识(演示层):
   - 海报图与本地视频画面加“AI 生成”水印
   - 复制文字时附带“AI 生成内容,发布前请人工核对”
   - 结果区显示提示
   - 排期日期默认值改用本地日期(避免北京时间 0–8 点显示前一天)
   正式上线还需按平台规则和《人工智能生成合成内容标识办法》补充文件元数据等隐式标识,并由企业合规确认。 */
(() => {
  const stamp = ctx => {
    const c = ctx.canvas;
    ctx.save();
    ctx.font = 'bold ' + Math.max(14, Math.round(c.width * 0.032)) + 'px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(255,255,255,.82)';
    ctx.fillText('AI 生成', c.width * 0.95, c.height * 0.975);
    ctx.restore();
  };
  if (typeof HTMLCanvasElement !== 'undefined' && typeof CanvasRenderingContext2D !== 'undefined') {
    const capture = HTMLCanvasElement.prototype.captureStream;
    if (capture) {
      HTMLCanvasElement.prototype.captureStream = function (...a) { this.__aiVideo = true; return capture.apply(this, a); };
      const fillRect = CanvasRenderingContext2D.prototype.fillRect;
      CanvasRenderingContext2D.prototype.fillRect = function (...a) {
        fillRect.apply(this, a);
        if (this.canvas && this.canvas.__aiVideo) stamp(this);
      };
    }
    const toDataURL = HTMLCanvasElement.prototype.toDataURL;
    HTMLCanvasElement.prototype.toDataURL = function (...a) {
      if (!this.__aiVideo && !this.__aiStamped) {
        const ctx = this.getContext('2d');
        if (ctx) { stamp(ctx); this.__aiStamped = true; }
      }
      return toDataURL.apply(this, a);
    };
  }
  const clip = navigator.clipboard;
  if (clip && clip.writeText) {
    const write = clip.writeText.bind(clip);
    clip.writeText = text => write(/AI 生成/.test(text) ? text : text + '\n\n(AI 生成内容,发布前请人工核对)');
  }
  const ask = window.prompt;
  window.prompt = function (message, value) {
    if (/YYYY-MM-DD/.test(message || '')) value = new Date().toLocaleDateString('sv-SE');
    return ask.call(window, message, value);
  };
  const css = document.createElement('style');
  css.textContent = '#result .panel::after,.result-block::after,#videoPreview:has(video)::after{content:"AI 生成 · 发布前请人工核对";display:inline-block;margin-top:10px;padding:1px 10px;border:1px solid currentColor;border-radius:99px;font-size:12px;color:#8a6a4a}';
  document.head.append(css);
})();
