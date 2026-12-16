/* Link intake: retrieves only public answers belonging to Alinik. */
(function(root){
const AUTHOR=301342;
function parseLink(raw){
 let u;
 try{u=new URL(String(raw).trim())}catch{throw Error('Inserisci un URL HTTPS valido.')}
 if(u.protocol!=='https:')throw Error('Usa un URL HTTPS.')
 const host=u.hostname.toLowerCase();
 if(host==='linkedin.com'||host.endsWith('.linkedin.com')||host==='lnkd.in'){
  return {source:'linkedin',url:u.href}
 }
 if(host!=='electronics.stackexchange.com')throw Error('Sono supportati LinkedIn ed Electrical Engineering Stack Exchange.')
 const path=u.pathname.split('/').filter(Boolean),num=x=>/^\d+$/.test(x||'')?Number(x):null;
 if(path[0]==='a'&&num(path[1]))return {source:'stack',answerId:num(path[1]),url:u.href}
 if((path[0]==='q'||path[0]==='questions')&&num(path[1])){
  const id=num(path[1]),fragment=u.hash.match(/^#(?:answer-)?(\d+)$/),explicit=path[0]==='questions'?num(path[3]):null;
  const answerId=explicit||((fragment&&Number(fragment[1])!==id)?Number(fragment[1]):null)
  return {source:'stack',questionId:id,answerId,url:u.href}
 }
 throw Error('Incolla il link di una domanda o di una risposta su Electrical Engineering Stack Exchange.')
}
async function request(path,params={},fetcher=fetch){
 const url=new URL('https://api.stackexchange.com/2.3/'+path);
 Object.entries({...params,site:'electronics'}).forEach(([k,v])=>url.searchParams.set(k,v))
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
 try{
  const res=await fetcher(url.href,{signal:controller.signal});
  if(!res.ok)throw Error('API Stack Exchange non disponibile (HTTP '+res.status+').')
  const data=await res.json();
  if(!Array.isArray(data.items))throw Error('Risposta API non valida.')
  return data;
 }finally{clearTimeout(timer)}
}
async function getStack(raw,fetcher=fetch){
 const link=parseLink(raw);
 if(link.source!=='stack')throw Error('La piattaforma non è Stack Exchange.')
 let answer,questionId=link.questionId;
 if(link.answerId){
  const payload=await request('answers/'+link.answerId,{filter:'withbody'},fetcher)
  answer=payload.items.find(a=>a.answer_id===link.answerId&&a.owner?.user_id===AUTHOR)
  if(!answer)throw Error('La risposta indicata non appartiene ad Alinik oppure non è disponibile.')
  if(questionId&&questionId!==answer.question_id)throw Error('Il link indicato è incoerente con la domanda.')
  questionId=answer.question_id;
 }else{
  let page=1,hasMore=true;
  while(hasMore&&page<=25){
   const data=await request('questions/'+questionId+'/answers',{order:'desc',sort:'creation',page,pagesize:100,filter:'withbody'},fetcher)
   answer=data.items.find(a=>a.owner?.user_id===AUTHOR)
   if(answer)break;
   if(data.backoff)throw Error('L’API richiede una pausa. Riprova in seguito.')
   hasMore=!!data.has_more;page++;
  }
  if(!answer)throw Error('Non è stata individuata una tua risposta pubblica alla domanda indicata.')
 }
 const result=await request('questions/'+questionId,{},fetcher)
 const question=result.items.find(q=>q.question_id===questionId);
 if(!question||!answer.body||!Number.isFinite(answer.creation_date))throw Error('Titolo, testo o data originale non disponibili.')
 return {source:'stack',id:answer.answer_id,questionId:question.question_id,date:new Date(answer.creation_date*1000).toISOString().slice(0,10),title:question.title,tags:question.tags||[],bodyHtml:answer.body,url:'https://electronics.stackexchange.com/a/'+answer.answer_id,questionUrl:question.link||'https://electronics.stackexchange.com/q/'+questionId}
}
/* Decode the API's HTML into text/Markdown without inserting remote HTML into the page. */
function toMarkdown(html){
 const doc=new DOMParser().parseFromString(String(html||''),'text/html');
 function walk(n){if(n.nodeType===3)return n.nodeValue||'';if(n.nodeType!==1)return '';const tag=n.tagName.toLowerCase(),body=()=>Array.from(n.childNodes).map(walk).join('');
 if(['script','style','iframe','object','img'].includes(tag))return '';
 if(tag==='br')return '\n';if(tag==='pre')return '\n\n```\n'+n.textContent.trim()+'\n```\n\n';if(tag==='code')return '`'+n.textContent+'`';
 if(/^h[1-6]$/.test(tag))return '\n\n## '+body().trim()+'\n\n';
 if(tag==='li')return '- '+body().trim()+'\n';if(tag==='ul'||tag==='ol')return '\n'+body()+'\n';
 if(['p','div','blockquote'].includes(tag))return '\n\n'+body().trim()+'\n\n';
 if(['b','strong'].includes(tag))return '**'+body()+'**';
 return body()}
 return walk(doc.body).replace(/\n{3,}/g,'\n\n').trim()
}
const category=tags=>{const t=tags.join(' ').toLowerCase();if(/fuse|tvs|esd|protection|ptc/.test(t))return 'Circuit Protection';if(/bldc|motor|inverter/.test(t))return 'Motor Control';if(/pcb|layout/.test(t))return 'PCB Design';if(/buck|boost|power|mosfet|converter/.test(t))return 'Power Electronics';if(/firmware|microcontroller|embedded/.test(t))return 'Embedded Systems';return 'Electronics'}
function makePrompt(link,record){
 const src=record?.source||link.source;
 const fields='slug, source (stack o linkedin), category, tags (array), url, title, titleIt, excerpt, excerptIt, body, bodyIt (Markdown semplice), refs (array di oggetti label e url), date (YYYY-MM-DD), id (ID numerico della risposta Stack Exchange, se presente)';
 return 'Crea una bozza editoriale bilingue originale per il blog tecnico di Amedeo De Seta a partire da questo mio contributo: '+(record?.url||link.url)+'\nVerifica che il contenuto sia effettivamente mio (Alinik, ID 301342, per Stack Exchange; Amedeo De Seta per LinkedIn). Recupera la data originale di pubblicazione della MIA risposta o post, non la data della domanda né quella di oggi. Se non puoi verificarla, chiedimela e non inventarla. Trasforma il contenuto in un articolo rigoroso, distinguendo gli approfondimenti dalla fonte, con ipotesi e fonti primarie verificate quando utili. Non copiare le risposte degli altri utenti. Restituisci direttamente un file JSON scaricabile e importabile nel Blog Editor con questi campi: '+fields+'. Il campo source deve valere '+src+'. Non pubblicare prima della mia revisione.'+(record?'\nDati già recuperati dall’API ufficiale: ID '+record.id+', data originale '+record.date+', titolo '+record.title+', tag '+record.tags.join(', ')+'.\nTesto della mia risposta: \n'+record.markdown:'')
}
root.BlogImport={parseLink,getStack,toMarkdown,category,makePrompt};
})(typeof window==='undefined'?globalThis:window);
