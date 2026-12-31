// Compartido por los ejemplos: aviso al tocar botones y paseo automático en la vista previa (#p)
{
  const css=document.createElement('style');
  css.textContent='#aviso{position:fixed;left:50%;bottom:92px;transform:translate(-50%,20px);opacity:0;pointer-events:none;background:#1c1a1b;color:#fff;font:600 15px/1.4 system-ui,sans-serif;padding:12px 18px;border-radius:14px;width:max-content;max-width:84vw;text-align:center;transition:.25s;z-index:99}#aviso.on{opacity:1;transform:translate(-50%,0)}.previa{scrollbar-width:none}.previa::-webkit-scrollbar{display:none}';
  document.head.append(css);
  const av=document.createElement('div'); av.id='aviso'; av.setAttribute('role','status'); document.body.append(av); let t;
  window.avisar=m=>{av.textContent=m;av.classList.add('on');clearTimeout(t);t=setTimeout(()=>av.classList.remove('on'),2600)};
  document.addEventListener('click',e=>{const b=e.target.closest('[data-aviso]'); if(b){e.preventDefault();avisar(b.dataset.aviso)}});
  if(location.hash==='#p'){
    document.documentElement.classList.add('previa'); document.documentElement.style.scrollBehavior='auto';
    if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
      let on=true, t0=performance.now(); new IntersectionObserver(es=>on=es[0].isIntersecting).observe(document.body.firstElementChild);
      const paso=t=>{ if(on){const m=Math.min(1500,document.documentElement.scrollHeight-innerHeight), d=m/90+2, s=((t-t0)/1000)%(2*d), f=x=>x<.5?2*x*x:1-(-2*x+2)**2/2;
        const k=s<d?Math.min(1,Math.max(0,(s-1.6)/(d-2))):1-Math.min(1,Math.max(0,(s-d-1)/(d-2))); scrollTo(0,m*f(k))} requestAnimationFrame(paso)}; requestAnimationFrame(paso);
    }
  }
}
