/* Shared safe static article renderer. No remote dependencies. */
(function(root){
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,80);
const safeURL=(v,local=false)=>{v=String(v??'').trim();if(/^https:\/\//i.test(v)){try{return new URL(v).href}catch{return ''}}return local&&/^[a-z0-9][a-z0-9_./-]*\.(?:png|jpe?g|webp|gif|svg)$/i.test(v)&&!v.includes('..')?v:''};
function inline(s){return esc(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/`([^`]+)`/g,'<code>$1</code>')}
const assetURL=(v,prefix="")=>/^https:\/\//i.test(v)?v:prefix+v;
function markdown(s,prefix=""){
 const lines=String(s||'').replace(/\r/g,'').split('\n');let out='',paragraph=[],list=[],code=[],inCode=false;
 const flush=()=>{if(paragraph.length){out+='<p>'+inline(paragraph.join(' '))+'</p>';paragraph=[]}if(list.length){out+='<ul>'+list.map(x=>'<li>'+inline(x)+'</li>').join('')+'</ul>';list=[]}};
 for(const line of lines){if(/^\s*```/.test(line)){if(inCode){out+='<pre><code>'+esc(code.join('\n'))+'</code></pre>';code=[];inCode=false}else{flush();inCode=true}continue}if(inCode){code.push(line);continue}if(!line.trim()){flush();continue}
 const img=line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);if(img){flush();const url=safeURL(img[2],true);if(url)out+='<figure><img src="'+esc(assetURL(url,prefix))+'" alt="'+esc(img[1])+'" loading="lazy"><figcaption>'+esc(img[1])+'</figcaption></figure>';continue}
 const h=line.match(/^(#{1,3})\s+(.+)/);if(h){flush();const n=h[1].length===3?3:2;out+='<h'+n+'>'+inline(h[2])+'</h'+n+'>';continue}
 const li=line.match(/^[-*]\s+(.+)/);if(li){if(paragraph.length)flush();list.push(li[1]);continue}if(list.length)flush();paragraph.push(line.trim());
 }if(inCode){out+='<pre><code>'+esc(code.join('\n'))+'</code></pre>'}flush();return out;
}
const sourceName=s=>s==='stack'?'Stack Exchange · Alinik':s==='linkedin'?'LinkedIn':'Original article';
const topicCode=c=>({'Power Electronics':'POWER','Circuit Protection':'PPTC','Motor Control':'BLDC','Electronics':'HARDWARE','PCB Design':'PCB','Firmware':'FW','Embedded Systems':'EMBEDDED','Robotics':'ROBOTICS','Semiconductors':'CHIPS','Sensors':'SENSORS'}[c]||'ENGINEERING');
function cover(a,prefix=""){const img=safeURL(a.cover,true);return '<div class="cover" data-topic="'+esc(a.category)+'">'+(img?'<img src="'+esc(assetURL(img,prefix))+'" alt="'+esc(a.coverAlt||a.title)+'">':'<b>'+esc(topicCode(a.category))+'</b>')+'</div>'}
function articleContent(a,lang,prefix=""){
 const it=lang==='it',title=it?a.titleIt||a.title:a.title,body=it?a.bodyIt||a.body:a.body,excerpt=it?a.excerptIt||a.excerpt:a.excerpt;
 const url=safeURL(a.url);
 const references=(a.refs||[]).filter(r=>safeURL(r.url)).map(r=>'<li><a href="'+esc(safeURL(r.url))+'" target="_blank" rel="noopener noreferrer">'+esc(r.label)+'</a></li>').join('');
 const original=url?'<li><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+(it?'Fonte originale':'Original source')+' · '+esc(sourceName(a.source))+'</a></li>':'';
 return '<article class="article"><div class="meta">'+esc(a.category)+' · '+esc(sourceName(a.source))+(a.date?' · '+esc(a.date):'')+'</div><h1>'+esc(title)+'</h1><p class="excerpt">'+esc(excerpt)+'</p><p class="meta">Amedeo De Seta</p>'+cover(a,prefix)+'<div class="tags">'+(a.tags||[]).map(t=>'<span class="tag">'+esc(t)+'</span>').join('')+'</div>'+markdown(body,prefix)+((references||original)?'<hr><h2>'+(it?'Fonti e riferimenti':'Sources and references')+'</h2><ul class="source-list">'+original+references+'</ul>':'')+(a.source==='stack'?'<p class="muted">'+(it?'Adattamento editoriale della risposta di Alinik, collegata sopra. Licenza':'Editorial adaptation of Alinik’s linked answer. License')+' <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>':'')+'</article>'
}
function articleHTML(a){
 const title=esc(a.title)+' | Amedeo De Seta';
 return '<!doctype html><html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="'+esc(a.excerpt)+'"><title>'+title+'</title><link rel="stylesheet" href="../blog.css"><script defer src="../blog-ui.js"><\/script></head><body><header class="header"><nav class="wrap nav"><a class="brand" href="../index.html">amedeo<span>.deseta</span></a><div class="navlinks"><a href="../index.html" data-en="Portfolio" data-it="Portfolio">Portfolio</a><a href="../blog.html" data-en="All articles" data-it="Tutti gli articoli">All articles</a></div><div class="controls"><button id="lang" type="button" aria-label="Change language">IT</button><button id="theme" type="button" aria-label="Change theme">☀</button></div></nav></header><main class="wrap"><a class="btn" href="../blog.html" data-en="← All articles" data-it="← Tutti gli articoli" style="margin-top:24px">← All articles</a><div data-lang="en">'+articleContent(a,'en','../')+'</div><div data-lang="it" hidden>'+articleContent(a,'it','../')+'</div></main><footer class="foot"><div class="wrap">Amedeo De Seta · Engineering Blog</div></footer></body></html>'
}
function normalize(a){
 const s=slug(a.slug||a.title);return {slug:s,articlePath:'articles/article-'+s+'.html',source:['linkedin','stack','original'].includes(a.source)?a.source:'original',category:String(a.category||'Electronics'),tags:Array.isArray(a.tags)?a.tags.map(String):[],url:safeURL(a.url),title:String(a.title||''),titleIt:String(a.titleIt||''),excerpt:String(a.excerpt||''),excerptIt:String(a.excerptIt||''),body:String(a.body||''),bodyIt:String(a.bodyIt||''),date:/^\d{4}-\d{2}-\d{2}$/.test(a.date||'')?a.date:'',cover:safeURL(a.cover,true),coverAlt:String(a.coverAlt||''),refs:Array.isArray(a.refs)?a.refs.filter(r=>r&&safeURL(r.url)).map(r=>({label:String(r.label||r.url),url:safeURL(r.url)})):[],id:Number.isInteger(a.id)?a.id:(a.source==='stack'&&/\/a\/\d+/.test(a.url||'')?Number(a.url.match(/\/a\/(\d+)/)[1]):undefined)}
}
function dataFile(articles){return '/* Editorial articles. Update using Blog Editor. */\nwindow.BLOG_ARTICLES = '+JSON.stringify(articles,null,2)+';\nwindow.LINKEDIN_POSTS=window.BLOG_ARTICLES.filter(a=>a.source==="linkedin");\n'}
root.BlogEngine={esc,slug,safeURL,markdown,cover,articleContent,articleHTML,normalize,dataFile,sourceName};
})(typeof window==='undefined'?globalThis:window);
