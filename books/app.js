'use strict';
const $=s=>document.querySelector(s),esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const paths={lock:'M6 10V7a6 6 0 0 1 12 0v3 M4 10h16v12H4z M12 15v2',search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',book:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',note:'M4 2h16v15l-5 5H4z M15 22v-5h5M8 8h8m-8 4h6',shuffle:'M2 5h3c6 0 8 14 14 14h3m-4-4 4 4-4 4M2 19h3q2 0 5-4M14 9q3-4 5-4h3m-4-4 4 4-4 4'};
function icon(k,w=18){return `<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`}
document.querySelectorAll('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i));
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
let seed=36;const rand=()=> (seed=seed*16807%2147483647)/2147483647;
function pine(x,y,h,color){
return `<g transform="translate(${x} ${y}) scale(${h/100})" fill="${color}"><path d="M-1 0L0 -100 2 0Z"/>${times(16,i=>{let w=(i+2)*(.75+rand()*.45),v=i*5-99;return `<path d="M0 ${v}l${-w} ${w+8} 4 -2 -6 6 ${w+2} -5 ${w+2} 4 -5 -6 3 1Z"/>`})}</g>`}
function landscape(){
let s='<defs><linearGradient id="fade"><stop stop-color="#113b33" offset=".24"/><stop stop-color="#113b33" stop-opacity="0" offset=".68"/></linearGradient><filter id="noise"><feTurbulence baseFrequency=".56" numOctaves="3" stitchTiles="stitch"/></filter></defs>';
s+=times(100,()=>`<circle cx="${rand()*1440}" cy="${rand()*210}" r="${rand()*1.35}" fill="#ffe5a4"/>`);
s+='<circle cx="1080" cy="145" r="90" fill="#f6cd86"/>';
s+=times(40,i=>`<path d="M${830+rand()*360} ${95+i*2}h${rand()*210}" stroke="#edd6a0" opacity=".46"/>`);
['#abac81','#74917b','#467365','#28584c','#0b302a'].forEach((c,j)=>{
let y=x=>147+j*31+Math.sin(x*.011+j*2)*19+Math.sin(x*.03+j)*6- Math.abs(x-1050)*.19+Math.sin(x*.006+j)*16;
let pts=times(291,i=>i*5+','+(y(i*5)+rand()*7)+' ');
s+=`<polygon fill="${c}" points="0,330 ${pts} 1450,330"/>`;
if(j>1)s+=times(145,i=>pine(i*10,y(i*10)+10,9+rand()*((j-1)*9+Math.abs(1050-i*10)*.055),c))
});
s+=times(15,i=>pine(1240+i*15,320,55+rand()*90+i*8,'#082e27'));
s+=times(6,i=>`<path transform="translate(${918+i*29} ${55+rand()*44}) scale(${rand()+.6})" d="M-10 -4Q-3 -4 0 0Q3 -6 10 -7Q3 -3 0 3Z" fill="#092c24"/>`);
$('#scene').innerHTML=s+'<path fill="url(#fade)" d="M0 0h1440v300H0z"/><rect width="100%" height="100%" filter="url(#noise)" opacity=".13"/>';
}
landscape();
const themes=[
['962e20','ffda86','111813'],['e8cc81','1b3936','b1432d'],['e9d9b6','142f3b','b24025'],['172b50','f5d99c','e89655'],['a52e21','fff0cf','161d20'],['213c3e','f3c987','c5543a'],['202242','f2d199','e97341'],['e8bc46','231f1c','972f23'],['34514c','ffe4aa','bd5734'],['d9724b','151f24','ffeace'],['194565','f6dc99','eb9959'],['914327','fff1c7','27251b'],['eddaba','232e2a','bd4524'],['ded8c4','1d3028','bb522d'],['543147','ffda9c','cb7759'],['113f30','f8eac9','d2aa57'],['694368','ffe5af','dd9471']];
const originalTitles={12:'Sapiens',10:'Man’s Search for Meaning',15:'The Psychology of Money',4:'Crime and Punishment',6:'Gödel, Escher, Bach',3:'A Brief History of Time & The Theory of Everything',2:'The Man Who Mistook His Wife for a Hat',1:'The 7 Habits of Highly Effective People',8:'How to Win Friends and Influence People'};const titles={12:['SAPIENS'],10:['MAN’S SEARCH','FOR MEANING'],15:['The Psychology','of Money'],4:['CRIME AND','PUNISHMENT'],6:['Gödel, Escher,','Bach'],3:['A Brief History','of Time & The Theory','of Everything'],2:['The Man Who','Mistook His Wife','for a Hat'],1:['The 7 Habits of','Highly Effective','People'],8:['How to Win Friends','and Influence','People']};
function cover(b){
const id=b.id,[bg,fg,ac]=themes[id%17].map(x=>'#'+x);
let lines=(originalTitles[id]===b.title&&titles[id])||b.title.split(' ').reduce((a,t)=>{if((a.at(-1)+' '+t).length>15)a.push(t);else a[a.length-1]=(a.at(-1)+' '+t).trim();return a},['']);
let art=[
`<circle r="84" fill="${ac}"/>`+times(20,i=>`<path d="M-70 65L0 -80 70 65Z" transform="rotate(${i*4}) scale(${1-i*.035})"/>`),
times(40,i=>`<circle r="${8+i*2}" cy="${i*.6-15}" />`),
times(25,i=>`<ellipse rx="39" ry="86" transform="rotate(${i*7.2})"/>`),
`<circle cy="-12" r="77" fill="${ac}"/>`+times(31,i=>`<path d="M-150 ${i*4-25}Q-80 ${i*5-80} 0 ${i*3}T150 ${i*5-53}" stroke="${bg}" stroke-width="3"/>`),
times(33,i=>`<rect x="-64" y="-64" width="128" height="128" transform="rotate(${i*5}) scale(${1-i*.027})"/>`),
times(46,i=>`<path d="M0 -89L20 -19 0 0Z" transform="rotate(${i*360/46})"/>`)
][id%6];
if(id===12)art=`<circle r="85" fill="${ac}"/><g stroke="${bg}" stroke-width="1.8">${times(37,i=>`<ellipse rx="${10+i*1.62}" ry="${12+i*1.8}" cy="${14-i*.34}" transform="rotate(-23)"/>`)}<path d="M-8 23q-18 -29 0 -29t2 31t7 51" stroke-width="4"/></g>`;
if(id===10)art=`<circle cy="-20" r="66" fill="${ac}"/><path fill="${fg}" d="M-150 60L-71 -7 -49 12 12 -46 38 -8 56 -18 150 64V98H-150Z"/><path fill="${bg}" d="M12 -46l-31 45 29 -19 19 13Z"/>`+times(10,i=>`<path d="M-140 ${20+i*7}q60 -20 140 5t140 -6" stroke="${bg}"/>`);
if(id===15)art=times(32,i=>`<circle r="${i*2.6+3}" stroke="${i%5?fg:ac}"/>`)+`<path d="M-93 61L-49 20 -28 37 12 -13 29 -1 85 -75" stroke="${ac}" stroke-width="8"/>`;
if(id===4)art=`<circle r="79" fill="${ac}"/><path fill="${bg}" stroke="none" d="M-145 -60L-40 -19V70L-145 110M145 -95L41 -30V70L145 110M-145 115L0 42 145 115"/><g fill="${bg}" stroke="none"><circle cy="2" r="7"/><path d="M-9 10h18l6 37H6L4 65H1L0 46 -3 65H-6L-7 47H-15Z"/></g>`+times(9,i=>`<path d="M-135 ${i*12-39}l74 ${29-i*6}M135 ${i*13-60}l-74 ${40-i*7}"/>`);
let size=Math.min(104/lines.length,id===12?61:44,394/Math.max(...lines.map(t=>t.length)));
return `<div class="cover" aria-hidden="true"><svg viewBox="0 0 300 435" style="background:${bg}" text-anchor="middle" fill="${fg}" font-family="Georgia,serif"><g transform="translate(154 246)" fill="none" stroke="${fg}" stroke-width="1.4">${art}</g><rect width="100%" height="100%" filter="url(#noise)" opacity=".22"/>${lines.map((t,i)=>`<text x="155" y="${85+(i-(lines.length-1)/2)*size}" font-size="${size}" font-weight="bold">${esc(t)}</text>`).join('')}<path d="M50 368H260" stroke="${fg}"/><text x="155" y="400" font-family="Arial" letter-spacing="2" font-size="${Math.min(16,Math.max(4,330/b.author.length))}">${esc(b.author.toUpperCase())}</text></svg></div>`
}
const modal=$('#modal'),panel=$('#body'),query=$('#query');
let books=[],genre='All',token='',sha='',busy=false,active=null;
const all=()=>books.flatMap(b=>b.notes.map((n,i)=>({b,n,i})));
const btn=(action,label,cls='pill')=>`<button type="button" class="${cls}" data-act="${action}">${label}</button>`;
function show(html){panel.innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function note({b,n,i},source=true){
 return `<article class="note">${token?btn('edit:'+b.id+':'+i,'Edit',''):''}${source?`<a href="#book-${b.id}" data-link>${esc(b.title)}</a> · `:''}<small>${String(i+1).padStart(2,'0')}${n.section?' · '+esc(n.section):''}</small><p>${esc(n.text)}</p></article>`
}
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f’']/g,'').toLowerCase();
function render(){
let feed=location.hash==='#insights',q=fold(query.value.trim()),matches=b=>fold(b.title+' '+b.author+' '+b.genre).includes(q),allowed=b=>genre==='All'||b.genre===genre;
$('#feed').classList.toggle('on',feed);$('#shelf').classList.toggle('on',!feed);
$('h1').innerHTML=feed?'All <em>Insights</em>':'My <em>Bookshelf</em>';
$('#stats').innerHTML=icon('book',20)+books.length+' books<i></i>'+icon('note',19)+all().length+' insights';
$('#owner').classList.toggle('on',!!token);
$('#owner').title=token?'Sign out':'Owner sign in';$('#owner').setAttribute('aria-label',$('#owner').title);
$('#admin').innerHTML=token?btn('add','+ Add insights','pill primary')+btn('new','+ Add book')+btn('logout','Sign out'):'';
$('#filters').innerHTML=['All',...new Set(books.map(b=>b.genre))].map((g,i)=>btn('filter:'+i,esc(g),g===genre?'on':'')).join('');
let results=books.filter(b=>allowed(b)&&(matches(b)||b.notes.some(n=>fold(n.text).includes(q))));
let entries=all().filter(({b,n})=>allowed(b)&&(matches(b)||fold(n.text+' '+(n.section||'')).includes(q)));
let grid=results.map(b=>`<a class="card" href="#book-${b.id}">${cover(b)}<h3>${esc(b.title)}</h3><div class="author">${esc(b.author)}</div><div class="count">${icon('note',15)}${b.notes.length} insight${b.notes.length===1?'':'s'}</div></a>`).join('');
$('#results').innerHTML=(!feed?grid&&`<div class="grid">${grid}</div>`:'')+((feed||q)&&entries.length?`<div class="stream"><h3>${entries.length} insight${entries.length===1?'':'s'}</h3>${entries.map(e=>note(e)).join('')}</div>`:'')||'<p>No matches. Try another title, author or phrase.</p>'+btn('clear','Clear filters');
}
function reader(b){
 active=b;show(`<div class="row">${cover(b)}<div><h2>${esc(b.title)}</h2><small>${esc(b.author)} · ${esc(b.genre)}</small></div></div>${token?btn('add:'+b.id,'+ Add insights','pill primary')+btn('book:'+b.id,'Edit book'):''}<p><small>${b.notes.length} collected notes and excerpts</small></p>`+b.notes.map((n,i)=>note({b,n,i},false)).join(''))
}
function route(){
 if(!books.length||busy)return;
 let b=books.find(b=>location.hash==='#book-'+b.id);
 if(b){reader(b);return}
 active=null;modal.close();render()
}
function closePanel(){
 if(busy)return;
 if(active)history.replaceState(null,'',location.pathname+location.search+(lastFeed?'#insights':''));
 active=null;modal.close();panel.replaceChildren()
}
let lastFeed=location.hash==='#insights';
window.onhashchange=()=>{if(!location.hash.startsWith('#book-'))lastFeed=location.hash==='#insights';route()};
$('#close').onclick=closePanel;modal.oncancel=e=>{e.preventDefault();closePanel()};
query.oninput=render;
document.onkeydown=e=>{if(e.key==='/'&&!modal.open&&document.activeElement!==query){e.preventDefault();query.focus()}};
$('#shuffle').onclick=function(){
let list=all().filter(e=>genre==='All'||e.b.genre===genre);
if(list.length)show('<h2>Random insight</h2>'+note(list[Math.floor(Math.random()*list.length)])+btn('another',icon('shuffle')+'Another insight'))
};
const api='https://api.github.com',file='/repos/Mandred009/mandred009.github.io/contents/books/library.json';
async function git(path,key,body){
 let res=await fetch(api+path,{method:body?'PUT':'GET',redirect:'error',cache:'no-store',headers:{Authorization:'Bearer '+key,Accept:'application/vnd.github+json','Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
 if(!res.ok)throw Error([409,422].includes(res.status)?'The library may have changed. Copy your draft and sign in again before retrying.':'GitHub declined this request ('+res.status+'). Check the token, repository and Contents permission.');
 return res.json()
}
function form(title,fields,action,submit){
 show(`<h2>${title}</h2><form>${fields}<div id="err" role="alert"></div><button class="pill primary">${action}</button></form>`);
 let f=$('form');f.onsubmit=async e=>{
 e.preventDefault();if(busy)return;busy=true;
 let data=Object.fromEntries(new FormData(f)),button=f.querySelector('button');button.disabled=true;button.textContent='Working…';
 try{await submit(data);busy=false;closePanel();render()}
 catch(error){$('#err').textContent=error.message;button.disabled=false;button.textContent=action}
 finally{busy=false}
 }
}
function logout(){token=sha='';render()}
$('#owner').onclick=()=>token?logout():form('Owner sign in',`<p>Only Harsha’s GitHub account can use this editor. Everyone can read without signing in.</p><p>For Mandred009, <a href="https://github.com/settings/personal-access-tokens/new?name=Marginalia&amp;contents=write" target="_blank" rel="noopener noreferrer">create a fine-grained token</a>. Select only <b>mandred009.github.io</b> and set Contents to Read and write. This grants access to the entire portfolio repository.</p><label>GitHub token<input type="password" name="key" required autocomplete="off" placeholder="github_pat_…"></label><small>Kept in memory until you sign out or reload. Sent only to GitHub.</small>`,'Unlock editor',async({key})=>{
 key=key.trim();$('form input').value='';
 if(!key.startsWith('github_pat_'))throw Error('Use a fine-grained GitHub token.');
 const user=await git('/user',key);
 if(user.id!==97092882)throw Error('Only the site owner can edit.');
 const data=await git(file+'?ref=main',key);
 books=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(data.content),c=>c.charCodeAt(0))));
 token=key;sha=data.sha;
});
async function save(next){
 let bytes=new TextEncoder().encode(JSON.stringify(next,null,2));
 if(bytes.length>990000)throw Error('The library needs to be split before adding more notes.');
 let content=btoa(Array.from(bytes,n=>String.fromCharCode(n)).join(''));
 let data=await git(file,token,{message:'Update reading journal',content,sha,branch:'main'});
 sha=data.content.sha;books=next;query.value='';genre='All';
 history.replaceState(null,'',location.pathname);lastFeed=false;
 $('#admin').setAttribute('role','status');
 setTimeout(()=>{$('#admin').insertAdjacentHTML('beforeend','<small>Saved to GitHub. Public updates can take a few minutes.</small>')},0)
}
function splitInsights(value,mode='lines'){
 const text=value.replace(/\r\n?/g,'\n').trim();
 const marker=/^[ \t]*(?:[-*•‣▪–]|\d{1,3}[.)])[ \t]+/;
 let parts=[];
 if(mode==='single')parts=[text];
 else if(mode==='paragraphs')parts=text.split(/\n(?:[ \t]*\n)+/);
 else if(mode==='list'){
  for(const line of text.split('\n')){
   if(marker.test(line))parts.push(line.replace(marker,''));
   else if(parts.length)parts[parts.length-1]+='\n'+line;
   else parts.push(line);
  }
 }else parts=text.split('\n').map(line=>line.replace(marker,''));
 return parts.map(s=>s.trim()).filter(Boolean).map(text=>({text}));
}
const entryFields=`<label>Insights<textarea required name="text" placeholder="Paste your highlights here, one per line…"></textarea></label>
<label>Split by<select name="mode">
<option value="lines">Each line</option>
<option value="paragraphs">Blank lines between paragraphs</option>
<option value="list">Bullets or numbers (keep wrapped lines together)</option>
<option value="single">Keep everything as one insight</option>
</select></label>
<small id="hint"></small>
<details style="margin:16px 0"><summary style="cursor:pointer" aria-live="polite" id="total"></summary>
<ol style="max-height:220px;overflow:auto;padding-left:30px;line-height:1.5;overflow-wrap:anywhere" id="preview"></ol></details>`;
function bindPreview(){
 const update=()=>{
  const mode=$('form select[name=mode]').value;
  const notes=splitInsights($('form textarea').value,mode);
  $('#hint').textContent=({lines:'Blank lines are skipped. Leading bullets and list numbers are removed.',paragraphs:'Leave an empty line between insights. Line breaks within each insight stay intact.',list:'Start each item with a bullet, a dash, 1. or 1) followed by a space.',single:'Your original line breaks and list markers are preserved.'})[mode];
  const count=notes.length+' insight'+(notes.length===1?'':'s');
  $('#total').textContent='Preview · '+count;
  $('#preview').innerHTML=notes.map(n=>'<li style="white-space:pre-wrap;margin-bottom:10px">'+esc(n.text)+'</li>').join('');
  $('form button').textContent=notes.length?'Publish '+count:'Publish';
 };
 $('form').oninput=update;update();
}
function editor(op,b,index){
 if(!token)return;
 const editing=op==='edit',metadata=op==='book',creating=op==='new';
 const field=(label,key)=>`<label>${label}<input required maxlength="85" name="${key}" value="${esc(b?.[key]||'')}"></label>`;
 let title,fields;
 if(metadata||creating){
  title=metadata?'Edit book':'Add book';
  fields=field('Title','title')+field('Author','author')+field('Topic','genre')+(creating?entryFields:'');
 }else if(editing){
  title='Edit insight';
  fields=`<p>${esc(b.title)}</p><label>Insight<textarea required name="text">${esc(b.notes[index].text)}</textarea></label>`;
 }else{
  title='Add insights';
  fields=`<label>Book<select name="id">${books.map(t=>`<option value="${t.id}" ${t===b?'selected':''}>${esc(t.title)}</option>`).join('')}</select></label>`+entryFields;
 }
 form(title,fields,'Publish',async d=>{
  const next=structuredClone(books);
  const target=next.find(t=>t.id===(b?.id??Number(d.id)));
  for(const k of Object.keys(d)){
   d[k]=String(d[k]).trim();
   if(!d[k])throw Error('Please complete each field.');
  }
  if(metadata)Object.assign(target,d);
  else if(editing)target.notes[index].text=d.text;
  else{
   const notes=splitInsights(d.text,d.mode);
   if(!notes.length)throw Error('Write at least one insight.');
   if(creating)next.unshift({id:Math.max(...books.map(t=>t.id))+1,title:d.title,author:d.author,genre:d.genre,notes});
   else target.notes=notes.concat(target.notes);
  }
  await save(next)
 });
 if(!metadata&&!editing)bindPreview();
}
document.onclick=e=>{
 let el=e.target.closest('[data-act]');if(!el||busy)return;
 let [op,id,i]=el.dataset.act.split(':');
 if(op==='filter'){genre=['All',...new Set(books.map(b=>b.genre))][+id];render();$('#filters .on').scrollIntoView({block:'nearest',inline:'nearest'})}
 else if(op==='clear'){genre='All';query.value='';render()}
 else if(op==='another')$('#shuffle').onclick();
 else if(op==='logout')logout();
 else editor(op,books.find(t=>t.id===+id),+i)
};
fetch('./library.json',{cache:'no-cache'}).then(r=>r.json()).then(data=>{books=data;render();route()}).catch(()=>$('#results').textContent='Could not open the library. Please refresh to try again.');
