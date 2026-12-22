/* Visual do Maná: Amanhecer (claro) de dia e Noite estrelada (escuro) à noite.
   Carregado no <head> de todas as páginas, antes do resto, para o app já abrir na cor certa. */
function temaDe(t,d){if(t==='light'||t==='dark')return t;const h=(d||new Date()).getHours();return h>=6&&h<18?'light':'dark'}
(function(){let t='auto';try{t=JSON.parse(localStorage.getItem('mana')||'{}').theme}catch(x){}
  const v=temaDe(t);document.documentElement.setAttribute('data-theme',v);
  const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=v==='dark'?'#171E50':'#FFFFFF'})();
