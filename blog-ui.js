(function(){
const read=k=>{try{return localStorage.getItem(k)}catch{return null}},write=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let lang=read('adeseta-lang')==='it'?'it':'en',theme=read('adeseta-theme')||(matchMedia('(prefers-color-scheme:light)').matches?'light':'dark');
if(theme!=='light')theme='dark';
function apply(){document.documentElement.lang=lang;document.documentElement.dataset.theme=theme;document.querySelectorAll('[data-en][data-it]').forEach(e=>e.textContent=e.dataset[lang]);document.querySelectorAll('[data-lang]').forEach(e=>e.hidden=e.dataset.lang!==lang);const l=document.getElementById('lang'),t=document.getElementById('theme');if(l)l.textContent=lang==='en'?'IT':'EN';if(t)t.textContent=theme==='dark'?'☀':'☾';document.dispatchEvent(new CustomEvent('blog-language',{detail:lang}))}
window.blogLanguage=()=>lang;document.getElementById('lang')?.addEventListener('click',()=>{lang=lang==='en'?'it':'en';write('adeseta-lang',lang);apply()});document.getElementById('theme')?.addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';write('adeseta-theme',theme);apply()});apply();
})();
