/* =========================================================
   svg-png 通用海报工具包 JS
   页面用法：
     <script>window.POSTER_KIT = { fileName: 'xxx.png' };</script>
     <script src="../../assets/poster/poster-kit.js"></script>
   支持：
     - 「✎ 编辑文字」：所有带 data-edit 的元素变为可编辑
     - 「点击替换」：所有带 data-replace 的 <img>（Logo / 二维码等）点击上传替换
     - 「⬇ 导出 PNG」：用自托管 html-to-image 把 .poster 实时渲染成 2 倍高清 PNG
     - 「↺ 还原」：恢复页面初始文案与图片
     - 地址参数：?render=1 仅渲染海报（缩略图 iframe 用）；?export=1 打开后自动导出
   ========================================================= */
(function(){
  'use strict';
  const cfg = window.POSTER_KIT || {};
  const params = new URLSearchParams(location.search);
  const rootEl = document.documentElement;
  const poster = document.querySelector('.poster');
  if (!poster) return;

  const FILE_NAME = cfg.fileName || (document.title || 'poster') + '.png';
  const LIB_URLS = [
    '../../assets/lib/html-to-image.min.js',
    'https://fastly.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js',
    'https://cdnjs.cloudflare.com/ajax/libs/html-to-image/1.11.11/html-to-image.min.js'
  ];
  const RENDER_CLASS = 'kit-render';
  const EDIT_CLASS = 'editing';
  const ORIGINAL_HTML = poster.innerHTML;

  if (params.has('render')) rootEl.classList.add(RENDER_CLASS);

  /* ---- 手机窄屏等比缩放：把 (视口宽 - 16) / 750 算成纯数字写入 --kit-scale ---- */
  function fitViewport(){
    var w = window.innerWidth || rootEl.clientWidth || 750;
    var s = (w - 16) / 750;
    if (s > 1) s = 1;
    if (s < 0.2) s = 0.2;
    rootEl.style.setProperty('--kit-scale', s.toFixed(5));
  }
  fitViewport();
  window.addEventListener('resize', fitViewport);
  window.addEventListener('orientationchange', function(){ setTimeout(fitViewport, 120); });

  /* ---- 构建浮层 ---- */
  let dock, note, btnExport, btnEdit, btnReset, noteMode = '', busy = false;
  let pendingReplace = null;
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = 'image/*';
  fileInput.style.display = 'none';
  document.body.appendChild(fileInput);

  function buildDock(){
    if (dock) return;
    dock = document.createElement('div');
    dock.className = 'kit-dock';
    note = document.createElement('div');
    note.className = 'kit-note';
    const actions = document.createElement('div');
    actions.className = 'kit-actions';

    btnReset = document.createElement('button');
    btnReset.type = 'button';
    btnReset.className = 'kit-btn kit-mini';
    btnReset.textContent = '↺ 还原';
    btnReset.title = '恢复为初始文案与图片';
    btnReset.addEventListener('click', resetAll);

    btnEdit = document.createElement('button');
    btnEdit.type = 'button';
    btnEdit.className = 'kit-btn kit-edit';
    btnEdit.textContent = '✎ 编辑文字';
    btnEdit.addEventListener('click', function(){
      setEditMode(!rootEl.classList.contains(EDIT_CLASS));
    });

    btnExport = document.createElement('button');
    btnExport.type = 'button';
    btnExport.className = 'kit-btn';
    btnExport.textContent = '⬇ 导出 PNG';
    btnExport.addEventListener('click', function(){ exportPng(); });

    actions.appendChild(btnReset);
    actions.appendChild(btnEdit);
    actions.appendChild(btnExport);
    dock.appendChild(note);
    dock.appendChild(actions);
    document.body.appendChild(dock);
  }

  function setNote(html, show, mode){
    if (!note) return;
    note.innerHTML = html || '';
    note.classList.toggle('show', !!show && !!html);
    if (mode !== undefined) noteMode = show ? mode : '';
  }

  /* ---- 编辑文字 ---- */
  function applyEditable(on){
    poster.querySelectorAll('[data-edit]').forEach(function(el){
      if (on) {
        el.setAttribute('contenteditable', 'true');
        el.setAttribute('spellcheck', 'false');
      } else {
        el.removeAttribute('contenteditable');
        el.removeAttribute('spellcheck');
      }
    });
  }

  function setEditMode(on){
    rootEl.classList.toggle(EDIT_CLASS, !!on);
    applyEditable(!!on);
    if (btnEdit) {
      btnEdit.textContent = on ? '✓ 完成编辑' : '✎ 编辑文字';
      btnEdit.classList.toggle('active', !!on);
    }
    if (on) {
      setNote('蓝框文字可直接点击修改；橙色框的 Logo / 二维码点击可上传替换图片。改完点「导出 PNG」即按新内容出图。', true, 'edit');
    } else if (noteMode === 'edit') {
      setNote('', false, '');
    }
  }

  /* ---- 替换图片（Logo / 二维码 / 其他 data-replace） ---- */
  fileInput.addEventListener('change', function(){
    const file = fileInput.files && fileInput.files[0];
    const target = pendingReplace;
    pendingReplace = null;
    fileInput.value = '';
    if (!file || !target) return;
    if (!/^image\//.test(file.type)) { setNote('请选择图片文件（PNG / JPG / SVG / WebP）。', true, 'edit'); return; }
    const reader = new FileReader();
    reader.onload = function(){
      target.src = reader.result;
      const label = target.getAttribute('data-replace') || '图片';
      setNote('已替换「' + label + '」。改完点「导出 PNG」即按新内容出图；点「↺ 还原」可恢复。', true, 'edit');
    };
    reader.readAsDataURL(file);
  });

  poster.addEventListener('click', function(e){
    if (!rootEl.classList.contains(EDIT_CLASS)) return;
    const t = e.target && e.target.closest ? e.target.closest('[data-replace]') : null;
    if (!t) return;
    e.preventDefault();
    pendingReplace = t;
    fileInput.click();
  });

  function resetAll(){
    poster.innerHTML = ORIGINAL_HTML;
    setEditMode(true);
    setNote('已还原为初始文案与图片，可继续编辑。', true, 'edit');
  }

  /* ---- 加载渲染库 / 字体 ---- */
  function loadScript(src){
    return new Promise(function(resolve, reject){
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = function(){ s.remove(); reject(new Error('load failed: ' + src)); };
      document.head.appendChild(s);
    });
  }

  async function ensureLib(){
    if (window.htmlToImage) return;
    for (let i = 0; i < LIB_URLS.length; i++) {
      try { await loadScript(LIB_URLS[i]); } catch (e) {}
      if (window.htmlToImage) return;
    }
    throw new Error('render library unavailable');
  }

  async function waitFonts(){
    if (!document.fonts || !document.fonts.ready) return;
    try { await Promise.race([document.fonts.ready, new Promise(function(r){ setTimeout(r, 2500); })]); } catch (e) {}
  }

  /* ---- 实时导出 PNG ---- */
  async function exportPng(){
    if (busy) return;
    busy = true;
    buildDock();
    btnExport.disabled = true;
    if (btnEdit) btnEdit.disabled = true;
    setNote('正在根据当前页面内容实时生成 PNG…', true, 'export');

    const prevClass = rootEl.className;
    const wasEditing = rootEl.classList.contains(EDIT_CLASS);
    try {
      if (wasEditing) { applyEditable(false); rootEl.classList.remove(EDIT_CLASS); }

      await waitFonts();
      await ensureLib();

      rootEl.classList.add(RENDER_CLASS);
      const w = poster.offsetWidth || 750;
      const h = Math.ceil(poster.getBoundingClientRect().height);
      const dataUrl = await window.htmlToImage.toPng(poster, {
        pixelRatio: 2,
        width: w,
        height: h,
        cacheBust: false,
        skipFonts: true,
        backgroundColor: 'transparent'
      });

      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = FILE_NAME;
      document.body.appendChild(a);
      a.click();
      a.remove();

      if (params.has('debug')) rootEl.dataset.pngOut = dataUrl;
      setNote('已根据当前内容生成 2 倍高清 PNG（' + (w * 2) + ' × ' + (h * 2) + ' px）。<br>如未自动开始下载，<a href="' + dataUrl + '" download="' + FILE_NAME + '">点此保存</a>', true, 'export');
    } catch (err) {
      console.error('[export png]', err);
      setNote('实时生成失败：' + (err && err.message ? err.message : err) + '，请稍后重试。', true, 'export');
    } finally {
      rootEl.className = prevClass;
      if (wasEditing) applyEditable(true);
      busy = false;
      btnExport.disabled = false;
      if (btnEdit) btnEdit.disabled = false;
    }
  }

  buildDock();

  if (params.has('export')) {
    setNote('准备生成 PNG…', true, 'export');
    const start = function(){ setTimeout(exportPng, 60); };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start);
  }
})();