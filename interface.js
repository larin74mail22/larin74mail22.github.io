(() => {
  const box = document.getElementById('viewer');
  const preview = document.getElementById('viewer-img');
  const title = document.getElementById('viewer-title');
  const close = document.getElementById('close');
  let opener = null;
  document.querySelectorAll('[data-lightbox]').forEach(link => link.addEventListener('click', event => {
    if (!box || !box.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault(); opener = link;
    preview.src = link.getAttribute('href');
    preview.alt = link.querySelector('img')?.alt || link.dataset.title;
    title.textContent = link.dataset.title;
    box.showModal(); document.body.classList.add('modal-open'); close.focus();
  }));
  function dismiss() { if (box.open) box.close(); }
  close.addEventListener('click', dismiss);
  box.addEventListener('click', event => { if (event.target === box) { const r = box.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dismiss(); } });
  box.addEventListener('close', () => { document.body.classList.remove('modal-open'); preview.removeAttribute('src'); if (opener) opener.focus({preventScroll:true}); });
  const featured = document.getElementById('mail-current'), num = document.getElementById('frame-num');
  const frames = Array.from(document.querySelectorAll('[data-frame]'));
  frames.forEach((frame, i) => frame.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); frames.forEach(f => { f.classList.remove('active'); f.removeAttribute('aria-current'); });
    frame.classList.add('active'); frame.setAttribute('aria-current','true');
    const src = frame.getAttribute('href'); featured.setAttribute('href',src);
    featured.dataset.title = 'Mail Assistant · '+frame.dataset.title;
    const img = featured.querySelector('img'); img.src = src; img.alt = frame.dataset.caption;
    num.textContent = '0'+(i+1)+' / 03';
  }));
})();

;(() => {
 const frame=document.getElementById('jarvis-current');
 if(!frame) return;
 const image=frame.querySelector('img'), picks=Array.from(document.querySelectorAll('#jarvis-desk .skin-frames button'));
 function select(i){
  const chosen=picks[i], src=chosen.getAttribute('data-src'), name=chosen.getAttribute('data-title');
  picks.forEach((b,n)=>b.setAttribute('aria-pressed',n===i?'true':'false'));
  image.src=src;image.alt=chosen.getAttribute('data-caption');frame.setAttribute('href',src);
  frame.dataset.title='Jarvis Desk · '+name+' · экран Honor';frame.setAttribute('aria-label','Увеличить экран: '+name);
 }
 picks.forEach((b,i)=>{
  b.addEventListener('click',()=>select(i));
  b.addEventListener('keydown',e=>{
   let n;
   if(e.key==='ArrowRight') n=(i+1)%picks.length;
   else if(e.key==='ArrowLeft') n=(i+picks.length-1)%picks.length;
   else if(e.key==='Home') n=0; else if(e.key==='End') n=picks.length-1; else return;
   e.preventDefault(); picks[n].focus();select(n);
  });
 });
})();
