const $=i=>document.getElementById(i);
const TOP=['バター','シロップ','生クリーム','いちご'],DR=['コーヒー','紅茶','ミルク','なし'],PF=['ぺたん','ふつう','ふっくら'],MO=['きれいな丸','いびつな丸'],VS=['白いお皿','木のプレート','フライパン'],SZ=['小さめ','ふつう','大きめ'],DC=['#4a2c14','#9a3b1c','#fffaf0'];
const sz=w=>w<105?0:w<150?1:2;
const SC=['title','mold','pour','flip','stack','top','drink','name','done'];
let S,NAME,cur='title',lastTop=-1,pr=null,fr=null,fdone=false,LIST=[],LV=[],MYV={},shared=false,DBD=[],DBV=[],GF='すべて';
try{LIST=JSON.parse(localStorage.getItem('hc-archive3')||'[]')}catch(e){LIST=[]}
try{LV=JSON.parse(localStorage.getItem('hc-votes3')||'[]');MYV=JSON.parse(localStorage.getItem('hc-myv3')||'{}')}catch(e){LV=[];MYV={}}
function reset(){S={mold:0,vessel:0,seed:Math.random()*100,w:130,puff:1,count:2,top:[],drink:0};NAME='';lastTop=-1}
reset();
function blob(cx,cy,rx,ry,sd){const N=9,P=[];for(let k=0;k<N;k++){const a=6.2832*k/N,r=1+.09*Math.sin(sd*7.1+k*2.3)+.06*Math.sin(sd*3.7+k*5.1);P.push([+(cx+rx*r*Math.cos(a)).toFixed(1),+(cy+ry*r*Math.sin(a)).toFixed(1)])}
 const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2].join(' ');let d='M'+m(P[N-1],P[0]);for(let k=0;k<N;k++){d+='Q'+P[k].join(' ')+' '+m(P[k],P[(k+1)%N])}return d+'Z'}
function blobs(cx,y0,h,rx,ry,sd,side,tp){let o='';for(let t=0;t<h;t+=3)o+=`<path d="${blob(cx,y0-t,rx,ry,sd)}" fill="${side}"/>`;return o+`<path d="${blob(cx,y0-h,rx,ry,sd)}" fill="${tp}"/>`}
function art(s,o={}){
 const w=o.w??s.w,pf=o.puff??s.puff,h=o.raw?8:[10,18,28][pf],ry=w*.17,n=o.n??s.count,cx=125,v=o.pan?2:s.vessel,base=v===2?182:180;
 const side=o.raw?'#ecd08a':'#d9964a',tp=o.raw?'#f6e2ad':'#f0c27b';
 let g='<svg viewBox="0 0 270 220" xmlns="http://www.w3.org/2000/svg">';
 g+=v===2?'<ellipse cx="125" cy="190" rx="112" ry="24" fill="#34343a"/><ellipse cx="125" cy="187" rx="102" ry="19" fill="#55555d"/><rect x="226" y="184" width="42" height="9" rx="4" fill="#34343a"/>':v===1?'<ellipse cx="125" cy="190" rx="112" ry="22" fill="#8a5a2b"/><ellipse cx="125" cy="187" rx="102" ry="17" fill="#c08a50"/>':'<ellipse cx="125" cy="190" rx="110" ry="20" fill="#e6ddd0"/><ellipse cx="125" cy="187" rx="98" ry="15" fill="#fbf8f2"/>';
 const yc=base-(n*(h+2))/2;
 g+=`<g transform="translate(0 ${o.y||0}) translate(125 ${yc}) scale(1 ${o.sy??1}) translate(-125 ${-yc})">`;
 let yT=base;
 for(let i=0;i<n;i++){
  const y0=base-i*(h+2);yT=y0-h;
  g+=s.mold===0?`<path d="M${cx-w/2},${y0-h}L${cx-w/2},${y0}A${w/2},${ry} 0 0 0 ${cx+w/2},${y0}L${cx+w/2},${y0-h}Z" fill="${side}"/><ellipse cx="${cx}" cy="${y0-h}" rx="${w/2}" ry="${ry}" fill="${tp}"/>`
  :blobs(cx,y0,h,w/2,ry,s.seed+i*3.3,side,tp);
 }
 if(n&&!o.pan&&!o.raw){
  const T=[],nw=i=>o.newTop===i?' class="new"':'';g+=tops(s,o,cx,yT,w,ry,h,nw);
  if(T.includes(1))g+=`<g${nw(1)}><ellipse cx="${cx}" cy="${yT}" rx="${w*.34}" ry="${ry*.7}" fill="#8a4b14" opacity=".85"/><rect x="${cx-w/2+12}" y="${yT}" width="7" height="${h*.9+8}" rx="3" fill="#8a4b14" opacity=".8"/><rect x="${cx+w/2-22}" y="${yT+2}" width="7" height="${h*.7+6}" rx="3" fill="#8a4b14" opacity=".8"/></g>`;
  if(T.includes(2))g+=`<g${nw(2)}><circle cx="${cx-18}" cy="${yT-6}" r="14" fill="#fffdf8"/><circle cx="${cx+4}" cy="${yT-12}" r="16" fill="#fffdf8"/><circle cx="${cx+24}" cy="${yT-5}" r="13" fill="#fffdf8"/></g>`;
  if(T.includes(3))g+=`<g${nw(3)}><circle cx="${cx-w*.28}" cy="${yT-3}" r="8" fill="#d6304a"/><circle cx="${cx+w*.28}" cy="${yT-1}" r="8" fill="#d6304a"/></g>`;
  if(T.includes(0))g+=`<g${nw(0)}><rect x="${cx-15}" y="${yT-17}" width="30" height="16" rx="3" fill="#ffe27a" transform="rotate(-6 ${cx} ${yT})"/></g>`;
 }
 g+='</g>';
 if(o.cup&&s.drink<3)g+=`<rect x="212" y="160" width="32" height="26" rx="6" fill="#fff" stroke="#cdbfae"/><path d="M244 166q11 3 0 14" fill="none" stroke="#cdbfae" stroke-width="3"/><ellipse cx="228" cy="161" rx="16" ry="4" fill="${DC[s.drink]}" stroke="#cdbfae"/>`;
 return g+'</svg>';
}
function sum(s){return [MO[s.mold],VS[s.vessel],SZ[sz(s.w)],PF[s.puff],s.count+'枚',s.top.map(i=>TOP[i]).join('・')||'のせなし',DR[s.drink]].join(' / ')}
function paint(){
 const st=$('stage'),pan=false;
 if(cur==='pour'||cur==='flip')return;
 stg(S,pan?{pan:true,n:0}:{n:['title','mold'].includes(cur)?0:undefined,cup:!['title','mold','stack','top'].includes(cur),newTop:lastTop});
 lastTop=-1;
}
function chips(id,labels,on,fn){
 const c=$(id);c.innerHTML='';
 labels.forEach((t,i)=>{const b=document.createElement('button');b.className='chip';b.textContent=t;b.setAttribute('aria-pressed',on(i));b.onclick=()=>{fn(i);chips(id,labels,on,fn);paint()};c.appendChild(b)});
}
function go(n){
 cur=n;if(fr){cancelAnimationFrame(fr.id);fr=null}if(pr){cancelAnimationFrame(pr.id);pr=null}document.querySelector('.stagebox').hidden=['title','gallery','stats','ex'].includes(n);document.querySelectorAll('[data-nav]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.nav===(['gallery','stats','ex'].includes(n)?n:'title')));
 document.querySelectorAll('.scene').forEach(e=>e.hidden=e.id!=='s-'+n);
 const e=$('s-'+n);e.classList.remove('in');void e.offsetWidth;e.classList.add('in');
 const i=SC.indexOf(n);$('dots').innerHTML=SC.slice(1,8).map((_,k)=>`<i class="${k<i?'on':''}"></i>`).join('');
 if(n==='mold'){chips('c-mold',['型を使う（きれいな丸）','型なし（いびつな丸）'],i=>S.mold===i,i=>S.mold=i);chips('c-vessel',['白いお皿','木のプレート','フライパンのまま'],i=>S.vessel===i,i=>S.vessel=i)}
 if(n==='stack')$('vmsg').textContent=S.vessel===2?'フライパンのまま出すよ':VS[S.vessel]+'に盛りつけたよ';
 if(n==='stack')chips('c-stack',['1枚','2枚','3枚','4枚'],i=>S.count===i+1,i=>S.count=i+1);
 if(n==='top')chips('c-top',TOP,i=>S.top.includes(i),i=>{if(S.top.includes(i)){S.top=S.top.filter(x=>x!==i)}else{S.top.push(i);lastTop=i}});
 if(n==='drink')chips('c-drink',DR,i=>S.drink===i,i=>S.drink=i);
 if(n==='name')chips('c-name',['ホットケーキ','パンケーキ','どちらでもない'],i=>NAME===['ホットケーキ','パンケーキ','どちらでもない'][i],i=>{NAME=['ホットケーキ','パンケーキ','どちらでもない'][i];bub()});
 if(n==='pour'){$('pmsg').textContent='';stg(S,{pan:true,n:0})}
 if(n==='flip')flipStart();if(n==='name')bub();$('back').hidden=!BACK[n];
 if(['done','gallery','stats','ex'].includes(n))renderAll();
 paint();
}
$('start').onclick=()=>go('mold');
document.querySelectorAll('[data-next]').forEach(b=>b.onclick=()=>go(b.dataset.next));
/* pour */
function pourStart(e){e.preventDefault();if(pr)return;pr={w:60,t0:performance.now()};
 const step=t=>{if(!pr)return;const k=Math.min(1,(t-pr.t0)/2400);pr.w=60+140*(1-Math.pow(1-k,2));stg(S,{pan:true,raw:true,n:1,w:pr.w});pr.id=requestAnimationFrame(step)};
 pr.id=requestAnimationFrame(step)}
function pourEnd(){if(!pr)return;cancelAnimationFrame(pr.id);S.w=Math.max(70,Math.round(pr.w));pr=null;$('pmsg').textContent=SZ[sz(S.w)]+'サイズ！';setTimeout(()=>{if(cur==='pour')go('flip')},650)}
const hb=$('hold');['pointerdown'].forEach(v=>hb.addEventListener(v,pourStart));['pointerup','pointerleave','pointercancel'].forEach(v=>hb.addEventListener(v,pourEnd));
/* flip */
function flipStart(){
 fdone=false;$('fmsg').textContent='';fr={t0:performance.now(),p:0};
 const step=t=>{if(!fr)return;const ph=((t-fr.t0)/1000*0.4)%2;fr.p=ph<1?ph:2-ph;$('mark').style.left=(fr.p*100)+'%';{const d=Math.abs(fr.p-.5);$('live').textContent='いまタップすると：'+PF[d<.15?2:d<.32?1:0]}stg(S,{pan:true,raw:true,n:1,w:S.w});fr.id=requestAnimationFrame(step)};
 fr.id=requestAnimationFrame(step)}
$('flipbtn').onclick=()=>{
 if(!fr||fdone)return;fdone=true;cancelAnimationFrame(fr.id);$('live').textContent='';
 const d=Math.abs(fr.p-.5);S.puff=d<.15?2:d<.32?1:0;
 $('fmsg').textContent=['ずれた…ぺたんこ','いい感じ！','ばっちり！ふっくら！'][S.puff];fr=null;
 const t0=performance.now();
 const an=t=>{const k=Math.min(1,(t-t0)/750);stg(S,{pan:true,raw:k<.5,n:1,puff:k<.5?0:S.puff,y:-95*Math.sin(Math.PI*k),sy:Math.cos(2*Math.PI*k),k});
  if(k<1)requestAnimationFrame(an);else setTimeout(()=>{if(cur==='flip')go('stack')},850)};
 requestAnimationFrame(an)};
/* name & archive */
function esc(s){return s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
$('serve').onclick=()=>{
 if(!NAME){$('nmsg').textContent='先に呼び名を選んでね';return}if(!$('why').value.trim()){$('nmsg').textContent='理由をひとこと書いてね（必須）';return}
 const item={s:JSON.parse(JSON.stringify(S)),name:NAME,why:$('why').value.trim().slice(0,200),t:Date.now()};LIST.push(item);saveShared('dishes',item);
 try{localStorage.setItem('hc-archive3',JSON.stringify(LIST))}catch(e){}
 $('why').value='';$('nmsg').textContent='';go('done');$('dnote').textContent=SB?'みんなの一覧に追加するよ。':'このブラウザに保存したよ。';
};
$('again').onclick=()=>{reset();go('mold')};
const NMS=['ホットケーキ','パンケーキ','どちらでもない'],GFL=['すべて',...NMS,'名前と理由'],EX=[{id:'e1',src:'images/shop1-dish.jpg',name:'ウイラニエルア',label:'パンケーキ',menu:'images/shop1-menu.jpg',shop:'',map:'https://maps.app.goo.gl/3aqRYuzQnVfkfBpK9?g_st=ic'},{id:'e2',src:'images/shop2-dish.jpg',name:'喫茶静香',label:'ホットケーキ',menu:'images/shop2-menu.jpg',shop:'',map:'https://maps.app.goo.gl/3Q6HhXzPSTPNSaj57?g_st=ic'},{id:'e3',src:'images/shop3-dish.jpg',name:'喫茶こるんば',label:'ホットケーキ',menu:'images/shop3-menu.jpg',shop:'',map:'https://maps.app.goo.gl/DvoX5FWcbrYfamKn8?g_st=ic'},{id:'e4',src:'images/shop4-dish.jpg',name:'喫茶GABOR（ガボール）',label:'ホットケーキ',menu:'images/shop4-menu.jpg',shop:'',map:'https://maps.app.goo.gl/4fojwbqebxEHNHiA7?g_st=ic'},{id:'e5',src:'images/shop5-dish.jpg',name:'Swing Street Cafe',label:'パンケーキ',menu:'images/shop5-menu.jpg',shop:'',map:'https://maps.app.goo.gl/2jQ3avLrmFhpvjp86?g_st=ic'}];
function reveal(e){
 const im=(u,t)=>u?'<div class="ph"><img src="'+esc(u)+'" alt="'+t+'"></div>':'';
 return '<div class="excard" style="background:var(--chip)"><h3 style="margin:0 0 4px;font-size:1.05rem">'+(e.name?esc(e.name):'店名（未入力）')+'</h3><p class="note">メニューでの表記：'+(e.label?'「'+esc(e.label)+'」':'（未入力）')+'</p>'+im(e.menu,'メニュー表')+im(e.shop,'店舗の写真')+(e.map&&e.map.startsWith('https://')?'<a class="lnk" href="'+esc(e.map)+'" target="_blank" rel="noopener">📍 Googleマップで見る</a>':'')+'</div>'}
const dishes=()=>shared?DBD:LIST,votes=()=>shared?DBV:LV;
function srcNote(){return shared?'みんなの記録（共有）':'このブラウザだけの記録（共有につながっていません）'+(sbErr?' ['+sbErr+']':'')}
/* ===== Supabase（config.js の URL と キー を使う）===== */
const CFG=window.HC_CONFIG||{},SB=CFG.SUPABASE_URL&&CFG.SUPABASE_KEY;
const sbH={apikey:CFG.SUPABASE_KEY,'Content-Type':'application/json'};let sbErr='';
const clamp=(v,a,b)=>Math.round(Math.min(b,Math.max(a,+v||0)));
function toRow(it){const s=it.s;return{name:it.name,reason:it.why,mold:clamp(s.mold,0,1),vessel:clamp(s.vessel,0,2),width:clamp(s.w,50,260),puff:clamp(s.puff,0,2),layers:clamp(s.count,1,4),toppings:s.top.map(Number),drink:clamp(s.drink,0,3),seed:+s.seed||0}}
function fromRow(r){return{s:{mold:r.mold,vessel:r.vessel,w:r.width,puff:r.puff,count:r.layers,top:r.toppings||[],drink:r.drink,seed:r.seed},name:r.name,why:r.reason,t:Date.parse(r.created_at)}}
async function sbGet(tb){const r=await fetch(CFG.SUPABASE_URL+'/rest/v1/'+tb+'?select=*&order=created_at.desc&limit=1000',{headers:sbH});if(!r.ok){let m='';try{m=(await r.text()).slice(0,120)}catch(e){}throw new Error(r.status+' '+tb+' '+m)}return r.json()}
async function loadShared(){if(!SB)return;try{const[d,a]=await Promise.all([sbGet('dishes'),sbGet('shop_answers')]);DBD=d.map(fromRow);DBV=a.map(r=>({ex:r.shop_id,name:r.answer,t:Date.parse(r.created_at)}));shared=true;sbErr='';renderAll()}catch(e){shared=false;sbErr=String(e.message||e);renderAll()}}
function saveShared(col,item){if(!SB)return;
 const tb=col==='dishes'?'dishes':'shop_answers',row=col==='dishes'?toRow(item):{shop_id:item.ex,answer:item.name};
 fetch(CFG.SUPABASE_URL+'/rest/v1/'+tb,{method:'POST',headers:{...sbH,Prefer:'return=minimal'},body:JSON.stringify(row)}).then(r=>{if(!r.ok)throw new Error(r.status);return loadShared()}).catch(()=>{shared=false;const n=$('dnote');if(n)n.textContent='みんなの記録に保存できなかったので、このブラウザにだけ保存したよ。';renderAll()})}
function renderAll(){if(cur==='gallery')renderGal();else if(cur==='stats')renderStats();else if(cur==='ex')renderEx()}
function renderGal(){$('src').textContent=srcNote();chips('c-gf',GFL,i=>GF===GFL[i],i=>{GF=GFL[i];galGrid()});galGrid()}
function galGrid(){
 const R=GF==='名前と理由';$('gq').hidden=!R;
 const L=dishes().filter(x=>(R||GF==='すべて'||x.name===GF)&&hit(x)).slice().sort((a,b)=>(b.t||0)-(a.t||0)).slice(0,120),g=$('glist');
 g.className=R?'':'grid';
 if(!L.length){g.innerHTML='<p class="note">まだありません。つくってみてね。</p>';return}
 g.innerHTML=R?L.map(x=>'<div class="rrow"><span class="tag">'+esc(x.name)+'</span><span>'+(x.why?esc(x.why):'<small>（理由なし）</small>')+'</span></div>').join('')
 :L.map(x=>'<div class="mini">'+art(x.s,{cup:true})+'<div class="tag">'+esc(x.name)+'</div><div>'+esc(sum(x.s))+'</div>'+(x.why?'<div>「'+esc(x.why)+'」</div>':'')+'</div>').join('')}
function bar(L,u){const n=L.length;if(!n)return '<small>—</small>';const c=k=>L.filter(x=>x.name===k).length,h=c(NMS[0]),p=c(NMS[1]),o=n-h-p,pc=v=>Math.round(v/n*100);
 return `<div><div class="bar"><i class="hc" style="width:${h/n*100}%"></i><i class="pc" style="width:${p/n*100}%"></i><i class="ot" style="width:${o/n*100}%"></i></div><small>ホットケーキ ${pc(h)}% ・ パンケーキ ${pc(p)}%（${n}${u||'皿'}）</small></div>`}
function renderStatsOld(){
 $('src2').textContent=srcNote();const D=dishes();
 if(!D.length){$('statbody').innerHTML='<p class="note">まだデータがありません。</p>';return}
 const G=[['型',MO.map((t,i)=>[t,D.filter(x=>x.s.mold===i)])],['器',VS.map((t,i)=>[t,D.filter(x=>x.s.vessel===i)])],['大きさ',SZ.map((t,i)=>[t,D.filter(x=>sz(x.s.w)===i)])],['ふくらみ',PF.map((t,i)=>[t,D.filter(x=>x.s.puff===i)])],['枚数',[1,2,3,4].map(k=>[k+'枚',D.filter(x=>x.s.count===k)])],['のせるもの',TOP.map((t,i)=>[t,D.filter(x=>x.s.top.includes(i))]).concat([['のせなし',D.filter(x=>!x.s.top.length)]])],['のみもの',DR.map((t,i)=>[t,D.filter(x=>x.s.drink===i)])]];
 const flat=[];G.forEach(([g,rows])=>rows.forEach(([t,L])=>{if(L.length>=3)flat.push({g,t,n:L.length,h:L.filter(x=>x.name===NMS[0]).length,p:L.filter(x=>x.name===NMS[1]).length})}));
 const best=k=>flat.filter(f=>f[k]>0).sort((a,b)=>b[k]/b.n-a[k]/a.n)[0];
 const bh=best('h'),bp=best('p');
 let h='<div class="excard"><b>全部で '+D.length+' 皿</b>'+bar(D)+'<p class="note">'+(bh?'ホットケーキと呼ばれやすい：'+bh.g+'「'+bh.t+'」（'+Math.round(bh.h/bh.n*100)+'%）<br>':'')+(bp?'パンケーキと呼ばれやすい：'+bp.g+'「'+bp.t+'」（'+Math.round(bp.p/bp.n*100)+'%）<br>':'')+'皿が少ないうちは参考程度に。3皿以上ある特徴だけ比べています。</p></div>';
 G.forEach(([g,rows])=>{h+='<h3>'+g+'</h3>'+rows.map(([t,L])=>'<div class="row"><span>'+t+'</span>'+bar(L)+'</div>').join('')});
 $('statbody').innerHTML=h}
const SHOWN={};
function renderEx(){
 let h='';
 EX.forEach((e,i)=>{const sh=SHOWN[e.id],L=votes().filter(v=>v.ex===e.id);
  h+='<div class="excard"><b>他店様'+(i+1)+'</b>'+(e.src?'<div class="ph"><img src="'+e.src+'" alt=""></div>':'');
  h+=sh?'<p class="note">あなたの答え：'+esc(sh)+'</p>'+bar(L,'票')+reveal(e)+'<button class="chip" data-c="'+e.id+'">閉じる</button>':'<div class="chips">'+NMS.map((n,k)=>'<button class="chip" data-v="'+e.id+'|'+k+'">'+n+'</button>').join('')+'</div>';
  h+='</div>'});
 $('exbody').innerHTML=h+'<p class="note">'+srcNote()+'</p>';
 $('exbody').querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const [id,k]=b.dataset.v.split('|'),v={ex:id,name:NMS[+k],t:Date.now()};SHOWN[id]=v.name;LV.push(v);try{localStorage.setItem('hc-votes3',JSON.stringify(LV))}catch(e){}saveShared('exvotes',v);renderEx()});
 $('exbody').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{delete SHOWN[b.dataset.c];renderEx()})}
document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{if(b.dataset.nav==='title')reset();go(b.dataset.nav)});
loadShared();setInterval(loadShared,30000);
const BACK={mold:'title',pour:'mold',flip:'pour',stack:'pour',top:'stack',drink:'top',name:'drink'};
$('back').onclick=()=>{if(BACK[cur])go(BACK[cur])};
function bub(){const n=NAME==='どちらでもない'?'どちらでもないもの':NAME;$('bub').textContent='おまたせしました！こちら'+(NAME?n:'（　）')+'です'}
function tops(s,o,cx,yT,w,ry,h,nw){
 const T=s.top;let g='';
 if(T.includes(1)){const rx=w*.36;g+=`<g${nw(1)}><path d='${blob(cx,yT,rx,ry*.72,s.seed+9)}' fill='#7a3d0e' opacity='.92'/><ellipse cx='${cx-rx*.3}' cy='${yT-ry*.2}' rx='${rx*.3}' ry='${ry*.15}' fill='#fff' opacity='.25'/>`+[-.8,.2,.85].map((k,i)=>`<path d='M${cx+k*w*.45} ${yT+ry*.35}v${h*.8+6+i*3}' stroke='#7a3d0e' stroke-width='6' stroke-linecap='round'/>`).join('')+'</g>'}
 if(T.includes(2)){const x=cx-w*.12;g+=`<g${nw(2)} stroke='#e4d6b8' stroke-width='1'><path d='M${x+3} ${yT-26}C${x+6} ${yT-17} ${x+23} ${yT-14} ${x+23} ${yT-3}C${x+23} ${yT+4} ${x-23} ${yT+4} ${x-23} ${yT-3}C${x-23} ${yT-14} ${x-3} ${yT-17} ${x+3} ${yT-26}Z' fill='#fffdf8'/><ellipse cx='${x-9}' cy='${yT-6}' rx='6' ry='2.6' fill='#fff' stroke='none' opacity='.8'/></g>`}
 if(T.includes(3))g+=`<g${nw(3)}>`+[[.36,-4,.9],[-.38,-2,.8]].map(([k,dy,sc])=>`<g transform='translate(${cx+k*w} ${yT+dy}) scale(${sc})'><path d='M0-10C-9-10-11 2-6 9Q0 16 6 9C11 2 9-10 0-10Z' fill='#d6304a'/><path d='M-4-6q-3 5 0 9' stroke='#ff8a9a' stroke-width='2' fill='none' stroke-linecap='round'/>`+[[-4,-2],[3,-4],[0,2],[-3,6],[4,3]].map(([a,b])=>`<ellipse cx='${a}' cy='${b}' rx='.9' ry='1.4' fill='#ffe28a'/>`).join('')+`<path d='M-6-10l3-4 3 3 3-3 3 4-3 2h-6z' fill='#3f9b4a'/></g>`).join('')+'</g>';
 if(T.includes(0))g+=`<g${nw(0)} transform='rotate(-6 ${cx} ${yT})'><ellipse cx='${cx}' cy='${yT+2}' rx='24' ry='7' fill='#ffe28a' opacity='.6'/><path d='M${cx-14} ${yT-8}l8-6h20l-8 6z' fill='#fff3b0'/><rect x='${cx-14}' y='${yT-8}' width='20' height='12' rx='2' fill='#ffd45c'/><path d='M${cx+6} ${yT-8}l8-6v12l-8 6z' fill='#f0b83a'/></g>`;
 return g}
/* 3D */
let T3=null;const M3={};
function mat(c,rg,mt){const k=c+'|'+rg+'|'+mt;return M3[k]||(M3[k]=new THREE.MeshStandardMaterial({color:c,roughness:rg??.7,metalness:mt||0,side:THREE.DoubleSide}))}
function ptex(raw){const k='t'+raw;if(M3[k])return M3[k];const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),g=x.createRadialGradient(128,128,10,128,128,128);
 if(raw){g.addColorStop(0,'#f8e8b8');g.addColorStop(1,'#efd58f')}else{g.addColorStop(0,'#f3c780');g.addColorStop(.75,'#e3a85a');g.addColorStop(1,'#c98536')}
 x.fillStyle=g;x.fillRect(0,0,256,256);let q=7;const r=()=>(q=q*16807%2147483647)/2147483647;
 for(let i=0;i<(raw?25:70);i++){x.beginPath();x.arc(r()*256,r()*256,3+r()*(raw?5:11),0,6.3);x.fillStyle=raw?'rgba(255,255,255,.25)':'rgba(140,70,15,'+(.12+r()*.2)+')';x.fill()}
 return M3[k]=new THREE.CanvasTexture(c)}
function wob(g,sd,on){if(!on)return;const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),a=Math.atan2(z,x),f=1+.07*Math.sin(3*a+sd)+.05*Math.sin(5*a+sd*1.7)+.03*Math.sin(2*a+sd*.6);p.setX(i,x*f);p.setZ(i,z*f)}g.computeVertexNormals()}
function layer(R,t,raw,irr,sd){const g=new THREE.Group(),P=[[0,0],[R*.97,0],[R*1.01,t*.25],[R*1.02,t*.62],[R*.95,t*.93],[R*.7,t],[0,t*1.04]].map(a=>new THREE.Vector2(a[0],a[1]));
 const b=new THREE.LatheGeometry(P,48);wob(b,sd,irr);g.add(new THREE.Mesh(b,mat(raw?'#ecd08a':'#d9964a',.75)));
 const tp=new THREE.CircleGeometry(R*.96,48);tp.rotateX(-Math.PI/2);wob(tp,sd,irr);
 const k='tm'+raw,m=new THREE.Mesh(tp,M3[k]||(M3[k]=new THREE.MeshStandardMaterial({map:ptex(raw),roughness:.8})));m.position.y=t*1.045;g.add(m);return g}
function vessel(v,g){
 const sh=new THREE.Mesh(new THREE.CircleGeometry(2.7,32),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.28}));sh.rotation.x=-Math.PI/2;sh.position.y=-.14;g.add(sh);
 if(v===2){const R=2.15;g.add(new THREE.Mesh(new THREE.CylinderGeometry(R,R*.92,.22,48,1,true),mat('#2b2b30',.5,.5)));const f=new THREE.Mesh(new THREE.CylinderGeometry(R*.92,R*.92,.04,48),mat('#3c3c42',.45,.5));f.position.y=-.09;g.add(f);const h=new THREE.Mesh(new THREE.BoxGeometry(1.6,.09,.22),mat('#2b2b30',.5,.4));h.position.set(R+.7,.03,0);g.add(h);return -.06}
 if(v===1){g.add(new THREE.Mesh(new THREE.CylinderGeometry(2.05,2.05,.16,48),mat('#a8743f',.8)));return .08}
 const P=[[0,0],[1.4,0],[1.85,.14],[2,.14],[2,.18],[1.88,.18],[1.4,.05],[0,.05]].map(a=>new THREE.Vector2(a[0],a[1]));g.add(new THREE.Mesh(new THREE.LatheGeometry(P,48),mat('#f8f5ee',.35)));return .05}
function cup(d,g){const k=new THREE.Group(),w=mat('#fffaf0',.3),A=(geo,m,x,y,z)=>{const e=new THREE.Mesh(geo,m);e.position.set(x,y,z);k.add(e);return e};
 A(new THREE.CylinderGeometry(.8,.7,.06,28),w,0,.03,0);A(new THREE.CylinderGeometry(.46,.34,.55,24,1,true),w,0,.35,0);A(new THREE.CylinderGeometry(.34,.34,.05,24),w,0,.1,0);
 A(new THREE.CircleGeometry(.43,24),mat(DC[d],.15),0,.57,0).rotation.x=-Math.PI/2;A(new THREE.TorusGeometry(.16,.04,8,16),w,.52,.38,0);
 k.position.set(2.45,.05,1.1);g.add(k)}
function tops3(s,yT,R,g){
 const T=s.top,A=(geo,m,x,y,z,p)=>{const e=new THREE.Mesh(geo,m);e.position.set(x,y,z);(p||g).add(e);return e};
 if(T.includes(1)){const m=mat('#7a3d0e',.12,.1),pg=new THREE.CircleGeometry(R*.9,40);pg.rotateX(-Math.PI/2);wob(pg,s.seed+4,1);A(pg,m,0,yT+.02,0);
  for(let i=0;i<6;i++){const a=i*1.05+s.seed,L=.25+.07*((i*37)%5),x=Math.cos(a)*R*.97,z=Math.sin(a)*R*.97;A(new THREE.CylinderGeometry(.055,.055,L,10),m,x,yT-L/2+.03,z);A(new THREE.SphereGeometry(.075,12,10),m,x,yT-L+.03,z)}}
 if(T.includes(2)){const c=mat('#fffdf6',.55),sg=new THREE.SphereGeometry(.5,28,20),q=sg.attributes.position,sc=Math.min(1,R/1.1);for(let i=0;i<q.count;i++){let x=q.getX(i),y=q.getY(i),z=q.getZ(i);if(y>0){const k=y/.5,f=1-.78*Math.pow(k,1.3);x=x*f+.1*k*k;z*=f;y*=1.15}else{y*=.3}q.setXYZ(i,x,y,z)}sg.computeVertexNormals();A(sg,c,-R*.18,yT+.15*sc,0).scale.setScalar(sc)}
 if(T.includes(3)){const SG=new THREE.SphereGeometry(.02,6,5);[[R*.45,.35,.4],[-R*.5,-.2,-.3]].forEach(([x,z,ry])=>{const sg=new THREE.SphereGeometry(.28,18,14),q=sg.attributes.position;for(let i=0;i<q.count;i++){const y=q.getY(i);if(y<0){const f=1-.55*(-y/.28);q.setX(i,q.getX(i)*f);q.setZ(i,q.getZ(i)*f)}}sg.computeVertexNormals();
  const b=new THREE.Group();A(sg,mat('#d12a44',.35),0,0,0,b);
  for(let i=0;i<12;i++){const a=i*2.4,y=-.2+((i*7)%10)*.045,rr=.285*Math.sqrt(Math.max(0,1-(y/.28)**2))*(y<0?1+.55*y/.28:1);A(SG,mat('#ffe08a',.5),Math.cos(a)*rr,y,Math.sin(a)*rr,b)}
  for(let i=0;i<5;i++){const l=A(new THREE.SphereGeometry(.12,8,6),mat('#3f9b4a',.6),Math.cos(i*1.26)*.1,.27,Math.sin(i*1.26)*.1,b);l.scale.set(1,.25,.5);l.rotation.y=-i*1.26}
  A(new THREE.CylinderGeometry(.02,.02,.12,6),mat('#3f9b4a',.6),0,.33,0,b);b.position.set(x,yT+.22,z);b.rotation.set(.3,ry,.9);g.add(b)})}
 if(T.includes(0)){const b=new THREE.Group(),m=mat('#ffd957',.4);const pg=new THREE.CircleGeometry(.62,28);pg.rotateX(-Math.PI/2);A(pg,mat('#ffe58f',.2),0,.015,0,b);A(new THREE.BoxGeometry(.55,.22,.45),m,0,.12,0,b).rotation.y=-.35;A(new THREE.BoxGeometry(.5,.03,.4),mat('#fff0a8',.35),0,.24,0,b).rotation.y=-.35;b.position.set(R*.12,yT+.04,R*.1);g.add(b)}}
function update3D(s,o){
 const g=T3.dish;while(g.children.length){const c=g.children[0];g.remove(c);c.traverse(m=>{if(m.geometry)m.geometry.dispose()})}
 const raw=!!o.raw,pf=o.puff??s.puff,t=raw?.09:[.13,.21,.33][pf],R=Math.max(.5,(o.w??s.w)/100*.92),n=o.n??s.count,irr=s.mold===1,by=vessel(o.pan?2:s.vessel,g),pc=new THREE.Group();g.add(pc);
 let y=by;for(let i=0;i<n;i++){const L=layer(R,t,raw,irr,s.seed+i*3.3);L.position.set(irr?(i%2?.04:-.03):0,y,0);L.rotation.y=i*.7;pc.add(L);y+=t*1.05+.01}
 if(n&&!o.pan&&!raw)tops3(s,y,R,pc);
 if(o.k!==undefined){pc.rotation.x=o.k*Math.PI*2;pc.position.y=1.8*Math.sin(Math.PI*o.k)}
 if(o.cup&&s.drink<3)cup(s.drink,g)}
function init3D(){try{
 if(typeof THREE==='undefined')return;
 const el=$('stage'),cv=document.createElement('canvas'),r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});
 r.setPixelRatio(Math.min(devicePixelRatio||1,2));
 const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1.6,.1,60);cam.position.set(0,4.3,8.6);cam.lookAt(0,.5,0);
 sc.add(new THREE.HemisphereLight(0xfff1d6,0x3a2418,.9));const d=new THREE.DirectionalLight(0xfff0cf,.9);d.position.set(3,6,4);sc.add(d);
 const p=new THREE.PointLight(0xffc766,.7,20);p.position.set(0,5,2);sc.add(p);
 const root=new THREE.Group(),dish=new THREE.Group();sc.add(root);root.add(dish);
 el.innerHTML='';el.appendChild(cv);cv.style.cssText='width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab';
 let lw=0,lh=0;const fit=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h||(w===lw&&h===lh))return;lw=w;lh=h;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
 const st={dish,fit,rot:0,drag:false,last:0};addEventListener('resize',fit);
 cv.addEventListener('pointerdown',e=>{st.drag=true;st.last=e.clientX;cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointermove',e=>{if(st.drag){st.rot+=(e.clientX-st.last)*.01;st.last=e.clientX}});
 ['pointerup','pointercancel'].forEach(v=>cv.addEventListener(v,()=>st.drag=false));
 const loop=()=>{requestAnimationFrame(loop);if(el.offsetParent===null)return;fit();if(!st.drag)st.rot+=.003;root.rotation.y=st.rot;r.render(sc,cam)};loop();T3=st}catch(e){T3=null}}
function stg(s,o){if(T3){T3.fit();update3D(s,o)}else $('stage').innerHTML=art(s,o)}
/* 経営 */
function renderStats(){
 $('src2').textContent=srcNote();const D=dishes();
 if(!D.length){$('statbody').innerHTML='<p class=\'note\'>まだデータがありません。</p>';return}
 const F=(g,a,f)=>[g,a.map((t,i)=>[t,D.filter(x=>f(x,i))])];
 const G=[F('型',MO,(x,i)=>x.s.mold===i),F('器',VS,(x,i)=>x.s.vessel===i),F('大きさ',SZ,(x,i)=>sz(x.s.w)===i),F('ふくらみ',PF,(x,i)=>x.s.puff===i),F('枚数',['1枚','2枚','3枚','4枚'],(x,i)=>x.s.count===i+1),F('のせるもの',[...TOP,'のせなし'],(x,i)=>i<4?x.s.top.includes(i):!x.s.top.length),F('のみもの',DR,(x,i)=>x.s.drink===i)];
 const J=[];G.forEach(([g,rows])=>rows.forEach(([t,L])=>{if(L.length<3)return;NMS.forEach(nm=>{const c=L.filter(x=>x.name===nm).length;if(c/L.length>=.6)J.push({g,t,nm,c,n:L.length})})}));
 J.sort((a,b)=>b.c/b.n*Math.log(b.n+1)-a.c/a.n*Math.log(a.n+1));
 const say=j=>j.g+'が「'+j.t+'」のとき、'+(j.nm==='どちらでもない'?'「どちらでもない」と答える人':j.nm+'と呼ぶ人')+'が多い（'+j.n+'皿中'+j.c+'皿・'+Math.round(j.c/j.n*100)+'%）';
 let h='<div class=\'excard\'><b>全部で '+D.length+' 皿</b>'+bar(D)+'</div>';
 h+='<h3>どんなときに、その名前になる？</h3><div class=\'excard\'>'+(J.length?J.slice(0,8).map(j=>'<p class=\'note\'>・'+esc(say(j))+'</p>').join(''):'<p class=\'note\'>3皿以上そろった特徴で、6割以上が同じ名前になるものはまだありません。</p>')+'</div>';
 h+='<h3>どんな理由でジャッジされた？</h3>'+NMS.slice(0,2).map(nm=>{const R=D.filter(x=>x.name===nm&&x.why).sort((a,b)=>(b.t||0)-(a.t||0)).slice(0,5);return '<div class=\'excard\'><b>'+nm+'と呼んだ理由</b>'+(R.length?R.map(x=>'<p class=\'note\'>・'+esc(x.why)+'<br><small>'+esc(sum(x.s))+'</small></p>').join(''):'<p class=\'note\'>まだありません</p>')+'</div>'}).join('');
 h+='<h3>他店様の判定</h3>'+EX.map((e,i)=>{const L=votes().filter(v=>v.ex===e.id);return '<div class=\'row\'><span>他店様'+(i+1)+'</span>'+bar(L,'票')+'</div>'}).join('');
 G.forEach(([g,rows])=>{h+='<h3>'+g+'ごとの内訳</h3>'+rows.map(([t,L])=>'<div class=\'row\'><span>'+t+'</span>'+bar(L)+'</div>').join('')});
 $('statbody').innerHTML=h}
function hit(x){if(GF!=='名前と理由')return true;const q=($('gq').value||'').toLowerCase().split(/\s+/).filter(Boolean),t=(x.name+' '+(x.why||'')).toLowerCase();return q.every(w=>t.includes(w))}
$('gq').oninput=galGrid;
init3D();go('title');
