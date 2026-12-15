const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog')
const ids=['home','tide','species','methods','check'],names=['홈','달과 조수','겨울 어종','낚시 방법','출조 준비'],titles=['Intro','THE TIDE','SPECIES','METHODS','CHECK LIST']
const methods=[
['찌낚시','물에 뜬 찌의 움직임으로 입질을 읽습니다. 학꽁치처럼 수면 가까이 머무는 물고기를 관찰할 때 유용합니다.','낚싯줄에 찌와 봉돌을 달고 목줄 끝에 바늘을 연결합니다. 찌와 바늘 사이를 조절해 미끼가 머무는 깊이를 맞춥니다.','찌와 봉돌','목줄과 미끼'],
['루어낚시','작은 물고기나 새우를 닮은 인조 미끼를 움직여 유인합니다. 볼락이 숨는 바위 주변에서는 작은 루어의 움직임을 살펴보세요.','원줄에 연결한 목줄 끝에 루어를 답니다. 가라앉는 시간을 달리하면 같은 자리에서도 다른 수심을 탐색할 수 있습니다.','루어와 지그헤드','연결용 목줄'],
['원투낚시','해변에서 멀리 떨어진 모래나 펄 바닥을 탐색합니다. 문치가자미처럼 바닥에 붙어 지내는 어종에 어울립니다.','봉돌과 바늘이 달린 채비를 원줄에 연결합니다. 바닥에 닿은 뒤 느슨해진 줄을 감고 낚싯대 끝의 변화를 봅니다.','원투용 봉돌','원투 채비와 미끼'],
['외수질낚시','배에서 살아 있는 새우 등을 바닥 가까이 내려 우럭처럼 바위 주변에 머무는 어종을 노립니다.','봉돌로 바닥 위치를 확인한 다음 조금 들어 올립니다. 배가 움직이며 깊이가 바뀌면 줄 길이도 다시 맞춥니다.','외수질 채비','생새우와 봉돌'],
['카드채비','작은 바늘이 여러 개 달린 줄로 청어처럼 무리를 지어 다니는 물고기를 찾습니다.','원줄에 카드채비를 연결하고 아래쪽에 봉돌을 답니다. 여러 바늘 중 어느 높이에 입질이 오는지 살펴봅니다.','카드채비','봉돌과 크릴']]
const seas=['전체','동해','서해','남해'],ranges=['0–10 m','10–30 m','30–100 m','100–150 m']
const fish=[
['청어','Clupea pallasii','1',0,4,'차가운 바다에서 무리를 짓습니다. 겨울철 산란을 앞두고 연안에 접근하는 무리를 찾아봅니다.'],
['학꽁치','Hyporhamphus sajori','123',0,0,'길게 뻗은 아래턱이 특징입니다. 수면 가까이 모여 다녀 작은 찌로 얕은 층을 살핍니다.'],
['볼락','Sebastes inermis','123',1,1,'해 질 무렵 방파제나 바위 주변으로 나옵니다. 작은 지그헤드에 부드러운 웜을 달아 천천히 움직입니다.'],
['쥐노래미','Hexagrammos otakii','123',1,2,'바위와 해조류 사이에 몸을 숨깁니다. 모래와 암반이 만나는 바닥 가까이에 미끼를 둡니다.'],
['우럭','Sebastes schlegelii','123',1,3,'표준명은 조피볼락입니다. 연안의 바위틈과 어초 주변에 머물러 바닥 높이의 변화를 살핍니다.'],
['감성돔','Acanthopagrus schlegelii','123',1,0,'암초와 모래가 만나는 곳을 오갑니다. 찌 아래 목줄 길이를 조절해 미끼를 바닥 가까이 흘립니다.'],
['도루묵','Arctoscopus japonicus','1',1,4,'모래와 진흙이 섞인 바닥에 살다가 늦가을과 겨울 산란기에 해조류가 있는 연안으로 들어옵니다.'],
['문치가자미','Pseudopleuronectes yokohamae','123',2,2,'넓고 납작한 몸을 모래와 펄에 숨깁니다. 바닥에 미끼가 머물도록 한 뒤 입질을 기다립니다.'],
['방어','Seriola quinqueradiata','13',2,1,'겨울에는 연안과 먼바다를 오가며 작은 물고기를 쫓습니다. 배에서 금속 루어를 내렸다 올리는 지깅을 사용합니다.'],
['대구','Gadus macrocephalus','13',3,1,'차고 깊은 바다의 바닥 가까이 머뭅니다. 배에서 무거운 메탈지그를 내려 바닥 부근을 탐색합니다.']]

const addedFish=[
 ['숭어','Mugil cephalus','123',0,0,'바다와 강물이 섞이는 하구에서도 만날 수 있습니다. 은빛 옆구리와 멀리 떨어진 두 개의 등지느러미를 살펴보세요.'],
 ['넙치','Paralichthys olivaceus','123',2,1,'광어로 익숙한 물고기예요. 두 눈이 몸 왼쪽에 모여 있어 모래에 몸을 묻은 채 위를 볼 수 있습니다. 모래 바닥 위로 작은 물고기가 지나가는 모습을 떠올려 보세요.'],
 ['붕장어','Conger myriaster','123',2,2,'길게 휘어지는 몸의 옆면을 따라 작은 흰 점이 이어집니다. 우리나라 전 연안의 수심 100m 이내에 널리 분포합니다.'],
 ['임연수어','Pleurogrammus azonus','1',3,4,'동해의 차가운 물에 사는 쥐노래미과 물고기입니다. 수심 100~200m의 바위 지대에 주로 살며, 산란기에는 물이 잘 통하는 연안 암초로 이동합니다.']
]
const atlasKeys=['atlas0','atlas1','atlas2','atlas3'],taxonIds=[10968,11229,10072,11369]
const archiveDepth=['전 연안과 강 하구','모래 바닥 · 10–200 m','100 m 이내','암초 지대 · 100–200 m']
fish.push(...addedFish)
const fishArt=j=>j<10?j:atlasKeys[j-10]
const fishSource=j=>j<10?'':'<a class="origin outside" target="_blank" rel="noopener" href="https://www.nifs.go.kr/portal/bt/frctA/actionSpeciesSearchView.do?taxonId='+taxonIds[j-10]+'">국립수산과학원 · '+fish[j][0]+' 자료 ↗</a>'
const asset=n=>window.WSF?.[n] || n+'.webp'
const img=(n,a='',c='')=>'<img src="'+asset(n)+'" alt="'+a+'" class="'+c+'" decoding="async">'
const video=(n,alt)=>'<video aria-label="'+alt+'" class="'+n+'" poster="'+asset(n)+'" muted loop playsinline '+(paused?'':'autoplay ')+'preload="metadata" src="'+(window.WSF?.[n+'.mp4']||n+'.mp4')+'"></video>'
const title=i=>img('t'+(2+i),titles[i],'chapter')
const path=(d,w=1.7)=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>'
const arrow=path('M4 12H20M13 5L20 12L13 19'), plus=path('M5 12H19M12 5V19')
const waveIcon=path('M2 8q2.5 3 5 0t5 0t5 0t5 0M2 13q2.5 3 5 0t5 0t5 0t5 0M2 18q2.5 3 5 0t5 0t5 0t5 0')
const url={law:'https://law.go.kr/lsInfoP.do?ancYnChk=0&lsId=011189',weather:'https://www.weather.go.kr/w/ocean/warning.do',sea:'https://www.khoa.go.kr/',tide:'https://oceanservice.noaa.gov/facts/springtide.html'}
const ext=(u,label)=>'<a class="outside" target="_blank" rel="noopener" href="'+url[u]+'">'+label+' ↗</a>'
const go=(i,t=names[i])=>'<a class="go" href="#'+ids[i]+'">'+t+arrow+'</a>'
const foot=i=>'<footer class="wrap"><a href="#home" aria-label="처음으로">'+waveIcon+' Winter Sea Fishing</a>'+go(i)+'</footer>'
const btn=(action,t,cls='',label='')=>'<button type="button" class="'+cls+'" data-act="'+action+'" '+(label?'aria-label="'+label+'"':'')+'>'+t+'</button>'
const tabs=(a,v,fn,label)=>'<div role="group" aria-label="'+label+'" class="tabs glass">'+a.map((t,i)=>'<button data-act="'+fn+':'+i+'" aria-pressed="'+(i===v)+'">'+t+'</button>').join('')+'</div>'
const moonNames=['삭','초승달','상현','상현 이후','보름','보름 이후','하현','그믐달']
const prefers=matchMedia('(prefers-reduced-motion: reduce)')
let current=0,phase=4,region=0,expanded=false,method=0,chosen=null,detail=0,paused=prefers.matches,checked=new Set(),group=0,observer,scrollFrame=0
try{
 const state=JSON.parse(localStorage.getItem('winter.fishing.v2')||'{}')
 checked=new Set(state.items||[])
 if(Number.isInteger(state.method)&&methods[state.method])method=state.method
 if(!prefers.matches && state.paused!=null)paused=state.paused
}catch{}
function save(){try{localStorage.setItem('winter.fishing.v2', JSON.stringify({items:[...checked],method,paused}))}catch{}}
function navigation(){
 $('nav').innerHTML=ids.map((id,i)=>'<a href="#'+id+'" '+(i===current?'aria-current="page"':'')+' aria-label="'+names[i]+'">'+(i?names[i]:waveIcon)+'</a>').join('')+btn('motion','','motion')
 updateMotion()
}
function updateMotion(){
 document.body.classList.toggle('still',paused)
 let node=$('.motion')
 seaMotion?.wake()
 node.innerHTML=paused?path('M7 4L20 12L7 20Z'):path('M8 5V19M16 5V19',3)
 node.title=paused?'움직임 재생':'움직임 일시 정지';node.setAttribute('aria-label',node.title)
 document.querySelectorAll('video').forEach(play)
}
function play(v){
 v.muted=true
 if(paused||document.hidden||v.dataset.visible==='false'){v.autoplay=false;v.pause()}
 else v.play().then(()=>v.controls=false).catch(()=>{if(!paused&&v.paused&&v.isConnected&&v.dataset.visible!=='false'&&!document.hidden){v.controls=true}})
}
function pop(html){$('article').innerHTML=html;dlg.showModal();dlg.scrollTop=0}
function bubbles(){return '<div class="bubbles" aria-hidden="true">'+Array.from({length:24},(_,i)=>'<i style="left:'+((i*37)%99)+'%;top:'+((i*23)%98)+'%;--size:'+(2+i%6)+'px;animation-delay:-'+i*.6+'s;animation-duration:'+(8+i%8)+'s"></i>').join('')+'</div>'}
function home(){
 const questions=['물은 언제 오를까?','어디에 살고 있을까?','어떻게 낚을까?']
 const captions=['달의 모양을 바꾸며 만조와 간조의 높이 차이를 비교하세요.','해역을 고른 다음, 수면에서 바닥까지 물고기를 따라가 보세요.','대상 어종에 맞는 낚시법과 채비를 그림으로 익혀보세요.']
 return '<div class="landing"><div class="ocean">'+video('sea','수중의 빛과 물결')+'</div>'+
 '<section class="hero"><div class="sky"></div>'+img('a10','','sun')+
 '<h1 class="heroTitle">'+img('t0','Winter')+img('t1','Sea Fishing')+'</h1>'+
 '<div class="waves">'+img('a19','','swell')+img('inside','','fill')+img('a16','','foam')+'</div>'+
 '<div class="dive">'+btn('intro',path('M12 3.5V20M4.75 12.75L12 20L19.25 12.75',1.55),'diveButton','인트로로 잠수하기')+'</div></section>'+
 '<section class="intro wrap" id="intro"><div class="reveal"><small>2026</small>'+title(0)+'<small>cha eunjun, winter sea fishing</small></div>'+
 '<div class="lens reveal">'+video('tail','흰색과 주홍빛 꼬리지느러미의 움직임')+'</div>'+
 '<div class="story reveal"><h2>처음 만나는<br>겨울 바다.</h2><p>아침에 물에 잠겼던 바위가 오후에는 모습을 드러냅니다. 물이 드나들면 물고기가 먹이를 찾는 자리도 달라지죠. <strong>오늘의 물때, 물고기가 머무는 깊이, 그곳에 미끼를 보내는 법.</strong> 세 가지를 차례로 살펴봅니다.</p></div></section>'+
 '<section class="wrap topics"><h2 class="reveal">언제, 어디서, 어떻게 낚을까?</h2><div class="cards">'+[1,2,3].map((i,k)=>'<a class="topic glass reveal" href="#'+ids[i]+'"><div class="topicArt">'+img(['a10','fish-icon','rod-icon'][k])+'</div>'+title(i)+'<h3>'+questions[k]+'</h3><p>'+captions[k]+'</p><span>'+names[i]+arrow+'</span></a>').join('')+'</div></section>'+
 '<section class="last">'+img('a17','','lastWave reveal')+'<div class="wrap reveal">'+title(4)+'<h2>바다로 떠나기 전.</h2><p>해상특보부터 작은 봉돌 하나까지.<br>낚시법에 맞춰 준비물을 확인하세요.</p>'+go(4,'준비물 확인')+'</div></section></div>'
}
function tidePage(){
 return '<section class="tides"><div class="lunar wrap"><button class="moonVisual" data-act="luna" type="button" aria-label="달을 눌러 다음 모양 보기"><div class="glow"></div><div class="moon">'+img('full','','lit')+img('a24','','face')+'<div class="shadow"></div></div></button>'+
 '<div class="lunarText">'+title(1)+'<h1>달이 바뀌면,<br>물높이도 달라져요.</h1><p>달을 누르거나 아래 슬라이더를 움직여 두 수면의 간격을 비교하세요.</p>'+
 '<div class="console glass"><div id="phaseLine" aria-live="polite"></div><div class="phases" role="group" aria-label="달의 위상">'+moonNames.map((n,i)=>btn('phase:'+i,'<i></i><small>'+['삭','','상현','','보름','','하현',''][i]+'</small>','',n)).join('')+'</div><input id="phaseSlider" type="range" min="0" max="7" step="1" aria-label="달의 모양 순서" value="'+phase+'"></div></div></div>'+
 '<div class="tideSketch"><canvas aria-hidden="true"></canvas><div class="measure"><span>만조</span><b>조차</b><span>간조</span></div></div>'+
 '<div class="explain wrap"><small>조차 비교 모식도 · 실제 시각과 높이는 지역별 조석표에서 확인하세요.</small><div class="story reveal"><h2>하루의 높이 차,<br>한 달의 변화.</h2><p id="lunarCaption"></p></div>'+
 '<section class="tableDemo glass"><div><h3>물때표 읽는 법</h3><p>먼저 출조할 항구와 날짜를 정하세요. 바닷물의 높이인 조위가 가장 높을 때가 만조, 가장 낮을 때가 간조입니다.</p>'+ext('sea','국립해양조사원')+'</div><div><small>계산 예시</small><div class="numbers"><span>만조<strong>560</strong></span>−<span>간조<strong>120</strong></span>=<span>조차<strong>440</strong></span>cm</div><p>간조에서 만조까지 물이 차오르는 때를 들물, 만조에서 간조까지 빠지는 때를 날물이라고 해요.</p></div></section></div>'+foot(2)+'</section>'
}
function moonMask(i){
 // A lit hemisphere viewed from Earth, sampled along its terminator.
 let d=Math.cos(i*Math.PI/4),s=i<=4?1:-1,coords=[]
 for(let j=0;j<=80;j++){let t=j*Math.PI/80;coords.push((50+51*s*d*Math.sin(t))+'% '+(50-51*Math.cos(t))+'%')}
 return 'polygon('+(s===1?102:-2)+'% -1%,'+coords.join(',')+','+(s===1?102:-2)+'% 101%)'
}
function changePhase(i){
 phase=i
 const q=i%4,mode=q===0?'사리 무렵':q===2?'조금 무렵':q===1?'조차가 작아지는 시기':'조차가 커지는 시기'
 seaMotion?.to(i)
 $('.moonVisual').setAttribute('aria-label',moonNames[i]+' · 누르면 '+moonNames[(i+1)%8]+' 보기')
 $('#phaseLine').innerHTML='<strong>'+moonNames[i]+'</strong><span>'+mode+'</span>'
 $('#phaseSlider').value=i;$('#phaseSlider').setAttribute('aria-valuetext',moonNames[i])
 document.querySelectorAll('.phases button').forEach((b,j)=>{b.setAttribute('aria-pressed',j===i);b.firstChild.style.setProperty('--clip',moonMask(j))})

 $('#lunarCaption').textContent=(q===0?'삭과 보름에는 해와 지구, 달이 거의 일직선에 놓입니다. 달과 태양이 만드는 조석 효과가 겹쳐 만조와 간조의 차이가 커집니다.':q===2?'상현과 하현에는 지구에서 본 해와 달의 방향이 직각을 이룹니다. 달과 태양의 조석 효과가 서로 일부 상쇄되어 조차가 작아집니다.':q===1?'사리를 지나 조금으로 향하면서 만조와 간조의 높이 차가 점차 줄어드는 구간입니다.':'조금을 지나 다음 사리로 향하면서 물높이 차가 다시 커지는 구간입니다.')+' 해안 지형에 따라 실제 사리와 조금이 나타나는 날에는 시차가 생깁니다.'
}

// These are editorial selections within the poster's distribution, not exclusive habitats.
const featured=[[],[0,6,8,9,13],[1,3,4,7,10,11],[1,2,5,8,9,12]]
const fishPos=[[36,6,1],[38,53,-1],[22,16,1],[32,54,1],[33,4,-1],[30,48,1],[21,18,-1],[32,55,1],[49,2,1],[48,43,-1],[36,3,-1],[33,9,1],[46,13,-1],[39,9,1]]
function fishPage(){
 return '<section class="atlas">'+video('sea','바다의 깊이에 따른 명도 변화')+'<div class="glints"></div>'+bubbles()+'<div class="wrap atlasHead">'+title(2)+'<h1>물고기를 따라, 수면 아래로.</h1><p>해역을 고르고 물고기를 눌러 보세요. 서식 환경과 낚시법을 함께 볼 수 있어요.</p></div>'+
 '<div class="picker">'+tabs(seas,region,'region','해역 선택')+'</div><div class="wrap distribution" aria-live="polite"></div><div class="roster wrap" aria-live="polite"></div>'+
 '<div class="descent wrap"><aside><span class="tiny">DEPTH</span><strong id="depthLabel"></strong><div class="ruler"><i></i></div><small>m</small></aside><div class="shoal"></div></div>'+
 '<div class="wrap note">수심 눈금은 포스터에 맞춘 탐색 구간입니다. 계절과 지형에 따라 실제 서식 깊이는 달라집니다.<br>추가 어종의 분포와 서식 환경은 국립수산과학원 자료를 참고했으며 삽화는 설명용입니다.</div>'+foot(3)+'</section>'
}
function fishSet(){
 return fish.map((f,j)=>j).filter(j=>!region||(expanded?fish[j][2].includes(String(region)):featured[region].includes(j))).sort((a,b)=>fish[a][3]-fish[b][3])
}
function loadFish(returnToTop=false){
 const set=fishSet(),label=region?seas[region]+(expanded?' 분포':' 대표'):'전체'
 document.querySelectorAll('.picker button').forEach((b,i)=>b.setAttribute('aria-pressed',i===region))
 $('.distribution').innerHTML='<strong>'+label+' 어종 '+set.length+'종</strong>'+(region?btn('distribution',expanded?'대표 어종만 보기':'공통 서식종도 보기','switcher'):'<span>동해 · 서해 · 남해</span>')
 const mobile=innerWidth<=740, unit=$('.shoal').clientWidth/100
 let y=0,end=0,prevX=0,prevEnd=0
 $('.roster').textContent=region?set.map(j=>fish[j][0]).join('　·　'):''
 $('.shoal').innerHTML=set.map((j,k)=>{
   const [name,,z,d]=fish[j], [w,left,dir]=fishPos[j],side=k%2
   const width=mobile?[82,91,60,76,75,72,67,81,99,97,89,78,96,90][j]:w
   const x=mobile?((side+region)%2?99-width:1):Math.max(0,Math.min(98-width,side?(j===9?48:53+left%9):4+left%16))
   const h=width*unit*[.459,.289,.472,.457,.533,.514,.323,.529,.458,.461,.285,.498,.18,.266][j]
   const aligned=x<prevEnd+2&&x+width>prevX-2
   if(k)y=mobile?end+Math.max(33,10*unit):aligned?end+5*unit:Math.max(y+12*unit+18,end-7*unit-10)
   end=y+h+(mobile?49:58);prevX=x;prevEnd=x+width
   return '<button class="specimen" data-act="fish:'+j+'" data-band="'+d+'" style="--x:'+x+'%;--width:'+width+'%;--y:'+Math.round(y)+'px;--dir:'+dir+';--delay:-'+j*1.76+'s;--duration:'+(7+j%5)+'s" aria-label="'+name+' 상세 정보"><span class="swim">'+img(fishArt(j))+'</span><span class="tag"><b>'+name+'</b>'+plus+'</span></button>'
 }).join('')
 $('.shoal').style.height=Math.ceil(end+32)+'px'
 if(returnToTop&&$('.picker').getBoundingClientRect().top<=96){
   const target=$('.distribution').getBoundingClientRect().top+scrollY-161
   scrollTo({top:target,behavior:'instant'})
 }
 animate()
}
function fishInfo(j){
 const [name,latin,z,d,m,p]=fish[j]
 pop('<div class="portrait">'+img(fishArt(j),name)+'</div><small>'+latin+'</small><h2 id="popupTitle">'+name+'</h2><div class="meta">'+[...z].map(s=>seas[s]).join(' · ')+'　'+(j<10?ranges[d]:archiveDepth[j-10])+'</div><p>'+p+'</p>'+fishSource(j)+'<p class="legal">출발 전 시행령 별표 1·2와 해당 지자체 공고를 확인하세요.<br>'+ext('law','금어기와 금지체장')+'</p>'+btn('choose:'+j,methods[m][0]+' 살펴보기'+arrow,'go'))
}
const gears=[
 [['float','찌','입질과 물의 흐름을 눈으로 읽는 표시입니다.'],['sinker','봉돌','찌의 부력에 맞춰 미끼를 내려 줍니다.'],['shrimp','크릴','작은 바늘에 꿰어 물고기가 머무는 층에 띄웁니다.']],
 [['spool','원줄','릴에 감아 두고 루어의 움직임을 전달합니다.'],['leader','목줄','마찰을 받기 쉬운 원줄 끝을 보호합니다.'],['plug','플러그','작은 물고기 모양으로 흔들리는 인조 미끼입니다.']],
 [['spool','원줄','미끼를 던진 뒤 줄이 느슨해지지 않게 관리합니다.'],['sinker','봉돌','채비를 멀리 보내고 미끼를 바닥에 머물게 합니다.'],['worm','갯지렁이','모래나 펄 바닥에서 먹이를 찾는 물고기에 씁니다.']],
 [['swivel','도래','원줄과 채비 사이에서 줄의 꼬임을 줄입니다.'],['sinker','봉돌','수심과 바닥의 변화를 손끝에 전해 줍니다.'],['shrimp','새우','자연스럽게 움직일 수 있도록 바닥에서 살짝 띄웁니다.']],
 [['swivel','도래','여러 가짓줄과 원줄 사이의 꼬임을 덜어 줍니다.'],['hook','가지바늘','각각 다른 높이에서 물고기의 반응을 살핍니다.'],['sinker','봉돌','맨 아래에 매달아 채비가 수직을 유지하도록 합니다.']]
]
const scenes=['가까운 수면','바위 주변과 중층','모래와 펄 바닥','배 아래의 암초','무리가 지나는 수심']
const how=[
 ['찌가 서는지 봅니다.','찌 아래 줄을 짧게 잡고 수면 가까이에서 시작해요. 찌가 자꾸 누우면 미끼가 바닥에 닿았는지 먼저 확인하세요.','파도에 맞춰 오르내리던 찌가 옆으로 끌리거나 잠기면 줄의 변화를 살핍니다.'],
 ['같은 속도로 감아 봅니다.','처음에는 일정한 속도로 릴을 감아 루어의 떨림을 익혀 보세요. 이후 감기를 잠깐씩 멈추면 루어가 가라앉아요.','볼락은 작은 웜과 지그헤드, 깊은 곳의 대구와 방어는 무거운 메탈지그를 쓰는 경우가 많아요.'],
 ['바닥에 닿는 순간을 봅니다.','봉돌이 가라앉으면 팽팽했던 줄이 한 번 느슨해져요. 늘어진 부분만 천천히 감고 낚싯대 끝을 살핍니다.','파도와 다른 박자로 초릿대가 움직이는지 살펴보세요. 조류가 세지면 미끼가 처음 자리에서 밀릴 수 있어요.'],
 ['바닥 바로 위를 지킵니다.','봉돌이 바닥에 닿으면 줄을 조금 감습니다. 배가 움직여 바닥이 멀어지면 다시 내려 깊이를 확인해요.','줄이 옆으로 크게 기울면 미끼의 실제 깊이도 달라집니다. 주변 사람의 줄과 겹치지 않도록 살펴보세요.'],
 ['입질이 온 높이를 기억합니다.','채비를 수직으로 내린 뒤 천천히 올려 보세요. 어느 높이의 바늘에 물고기가 걸렸는지 확인합니다.','다음에는 그 깊이부터 시작하세요. 바늘이 여러 개라서 채비를 올릴 때는 옆 사람과 거리를 둡니다.']
]
const reelParts=[
 ['스풀',8.5,'낚싯줄이 감기는 통입니다. 채비를 던질 때는 줄이 스풀 앞쪽으로 풀려 나갑니다.'],
 ['로터',39.5,'손잡이를 돌리면 로터가 스풀 둘레를 돌면서 낚싯줄을 감습니다.'],
 ['손잡이',89.5,'손으로 돌리는 힘을 릴 안쪽의 기어에 전달합니다. 천천히 돌리면 줄을 조금씩 감아 들일 수 있어요.']
]
function reelPart(i){
 const [name,x,t]=reelParts[i]
 const view=$('.reelView'),info=$('#reelInfo'),spot=[0,5,9][i]
 info.querySelectorAll('[data-act^="reel:"]').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 view.dataset.component=String(i)
 view.style.setProperty('--spot',x+'%')
 view.querySelectorAll('.disc').forEach((piece,j)=>piece.classList.toggle('picked',j===spot))
 $('#reelNote').textContent=t
 if(!paused && view.closest('.apart') && view.animate){
   const chosen=view.querySelector('.picked')
   chosen.getAnimations().filter(a=>a.id==='reel-focus').forEach(a=>a.cancel())
   chosen.animate([{scale:'1'},{scale:'1.065',offset:.42},{scale:'1'}],{duration:480,easing:'ease-out',id:'reel-focus'})
 }
}
function methodPage(){
 return '<section class="methods"><div class="wrap">'+title(3)+'<h1>미끼가 닿는 곳에 따라<br>낚시법도 달라져요.</h1>'+
 '<div class="methodTabs">'+tabs(methods.map(m=>m[0]),method,'rig','낚시법 선택')+'</div><div id="methodBody"></div></div>'+foot(4)+'</section>'
}
function showMethod(i){
 method=i;detail=0;save()
 document.querySelectorAll('.methodTabs button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 const [n,p,q]=methods[i], match=fish.map((f,j)=>f[4]===i?j:-1).filter(j=>j>=0)
 const selected=match.includes(chosen)?chosen:match[0]
 $('#methodBody').innerHTML='<div class="rigStage"><div class="rigVisual">'+img(i+10,n+' 도해')+'</div><div class="rigCopy glass"><small>'+scenes[i]+'</small><h2>'+n+'</h2><p>'+p+'</p><div class="related">'+match.map(j=>btn('fish:'+j,fish[j][0]+' ＋',j===chosen?'selected':'')).join('')+'</div></div></div>'+
 '<section class="gearBlock"><div class="gearHead"><h2>채비를 하나씩.</h2><p>'+q+'</p></div><div class="parts">'+gears[i].map(([a,t],j)=>btn('part:'+j,img(a,t)+'<span>'+t+plus+'</span>','part glass')).join('')+'</div><p id="partNote" aria-live="polite"></p></section>'+
 '<div class="waterLesson glass"><div><small>'+fish[selected][0]+' · '+scenes[i]+'</small><h2>'+how[i][0]+'</h2><p>'+how[i][1]+'</p><p>'+how[i][2]+'</p>'+go(4,n+' 준비물 확인')+'</div>'+btn('fish:'+selected,img(fishArt(selected),fish[selected][0])+'<span>'+fish[selected][0]+' 더 보기 ＋</span>','lessonFish')+'</div>'+
 reelMarkup()
 reelPart(0)
 showPart(0)
}
function showPart(i){
 detail=i;document.querySelectorAll('.part').forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
 $('#partNote').innerHTML='<b>'+gears[method][i][1]+'</b>　'+gears[method][i][2]
}
const groups=()=>[['바다의 조건','기상특보와 풍속·파고 확인','출조지의 만조·간조 시각 확인','출입 제한과 철수 경로 확인','금어기와 금지체장 확인'],['개인 장비','구명조끼','방한복과 장갑','미끄럼 방지 신발','휴대전화와 보조 배터리'],[methods[method][0]+' 장비','낚싯대와 릴','낚싯줄',...methods[method].slice(3)]]
function checklist(){
 return '<div class="preflight">'+video('sea','바닷물의 흐름')+'<section class="wrap checklist"><div class="checkIntro">'+title(4)+'<h1>바다로 떠나기 전.</h1><div class="ring"><div id="count" aria-live="polite"></div></div><p id="checkStatus"></p>'+
 '<label class="choose glass"><span>낚시법</span><select aria-label="낚시법" id="methodSelect">'+methods.map(([n],i)=>'<option value="'+i+'" '+(method===i?'selected':'')+'>'+n+'</option>').join('')+'</select></label></div>'+
 '<div class="checkBody"><div id="groups"></div><div class="actions">'+btn('reset','초기화')+btn('review','확인 결과 보기'+arrow,'go')+'</div><div class="resources">'+ext('weather','해상특보')+ext('sea','조석 정보')+ext('law','금어기·금지체장')+'</div></div></section>'+foot(0)+'</div>'
}
const items=()=>groups().flatMap(g=>g.slice(1))
function drawCheck(){
 $('#groups').innerHTML=groups().map(([t,...list],i)=>'<details class="glass" '+(group===i?'open':'')+'><summary>'+t+'<span></span></summary>'+list.map((s,k)=>'<label><input type="checkbox" value="'+s+'" '+(checked.has(s)?'checked':'')+'><span>'+s+'</span></label>').join('')+'</details>').join('')
 document.querySelectorAll('#groups details').forEach((el,i)=>el.ontoggle=()=>{if(el.open)group=i})
 progress()
}
function progress(){
 const n=items().filter(t=>checked.has(t)).length
 $('#count').innerHTML='<b>'+n+'</b> / 12'
 $('.ring').style.setProperty('--progress',n*30+'deg')
 $('#checkStatus').textContent=n===12?'체크 완료 · 현장 상황을 다시 확인하세요.':(12-n)+'개 항목이 남았어요.'
 document.querySelectorAll('#groups details').forEach(el=>el.querySelector('summary span').textContent=el.querySelectorAll(':checked').length+' / 4')
}
function review(){
 const left=items().filter(t=>!checked.has(t))
 pop('<h2 id="popupTitle">'+(left.length?'아직 확인할 '+left.length+'가지':'준비물 확인 완료')+'</h2>'+(left.length?'<ul>'+left.map(t=>'<li>'+t+'</li>').join('')+'</ul>'+btn('backcheck','첫 미확인 항목으로'+arrow,'go'):'<p>출발 직전 기상특보와 현장 통제 여부를 다시 확인하세요.</p>'+ext('weather','해상특보 확인')))
}

const clamp=v=>Math.min(1,Math.max(0,v))
function animate(){
 scrollFrame=0
 if(!current){
   const h=$('.hero')
   // Figma scroll transforms use the full page height. Keep the original local axis on the arrow.
   const ratio=paused?0:clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))
   const amount=ratio*Math.min(innerWidth/1920,1)
   h.style.setProperty('--sink',500*amount+'px')
   h.style.setProperty('--offset',(-500*amount)+'px')
   h.style.setProperty('--back',300*amount+'px')
   h.style.setProperty('--titleY',300*amount+'px')
   const lens=$('.lens'),r=lens.getBoundingClientRect()
   lens.style.setProperty('--zoom',paused?1:.82+.18*clamp((innerHeight-r.top)/(innerHeight*.64)))
 }else if(current===2){
   const scene=$('.shoal'), box=scene.getBoundingClientRect(), center=innerHeight*.48
   let best=Infinity,band=0
   for(const el of scene.children){
     let r=el.getBoundingClientRect(), dist=r.top+r.height*.5-center
     if(Math.abs(dist)<best){best=Math.abs(dist);band=+el.dataset.band}
     if(r.bottom>-150&&r.top<innerHeight+150)el.style.setProperty('--drift',paused?'0px':(Math.max(-1,Math.min(1,dist/innerHeight))*Math.min(65,innerWidth*.05))+'px')
   }
   $('#depthLabel').textContent=ranges[band].slice(0,-2)
   $('.ruler i').style.top=clamp((center-box.top)/box.height)*100+'%'
 }
}
function queue(){if(!scrollFrame)scrollFrame=requestAnimationFrame(animate)}
function watch(){
 observer?.disconnect()
 observer=new IntersectionObserver(entries=>entries.forEach(e=>{
   if(e.target.tagName==='VIDEO'){e.target.dataset.visible=e.isIntersecting;play(e.target)}
   else e.target.classList.toggle('seen',e.isIntersecting)
 }),{threshold:0,rootMargin:'30px'})
 document.querySelectorAll('.reveal, .hero, video').forEach(n=>observer.observe(n))
}
function intro(){window.scrollTo({top:$('#intro').getBoundingClientRect().top+scrollY-68,behavior:paused?'instant':'smooth'})}
function render(){
 if(dlg.open)dlg.close()
 const id=location.hash.slice(1)
 if(id==='main'){main.focus();history.replaceState(null,'','#'+ids[current]);return}
 seaMotion?.stop();seaMotion=null
 current=Math.max(0,ids.indexOf(id))
 document.title=names[current]+' · Winter Sea Fishing'
 document.body.dataset.view=ids[current]
 main.innerHTML=[home,tidePage,fishPage,methodPage,checklist][current]()
 navigation()
 main.dataset.arrive=''
 if(current===1){
   lastWidth=innerWidth
   fitTideLayout()
   seaMotion=tidalPool()
   changePhase(phase)
 }
 if(current===2)loadFish()
 if(current===3)showMethod(method)
 if(current===4)drawCheck()
 window.scrollTo({top:0,behavior:'instant'})
 watch();queue()
 if(id==='intro')intro()
}
document.addEventListener('click',e=>{
 const node=e.target.closest('[data-act]')
 if(!node){
   if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}
   if(e.target.closest('a[href="#'+ids[current]+'"]'))window.scrollTo({top:0,behavior:paused?'instant':'smooth'})
   return
 }
 const [a,v]=node.dataset.act.split(':'),i=Number(v)
 switch(a){
   case 'intro':intro();break
   case 'motion':paused=!paused;updateMotion();save();queue();break
   case 'luna':changePhase((phase+1)%8);break
   case 'explode':toggleReel();break
   case 'phase':changePhase(i);break
   case 'region':region=i;expanded=false;loadFish(true);break
   case 'distribution':expanded=!expanded;loadFish(true);break
   case 'fish':fishInfo(i);break
   case 'choose':chosen=i;method=fish[i][4];save();dlg.close();if(current===3){showMethod(method);window.scrollTo(0,0)}else location.hash='methods';break
   case 'rig':chosen=null;showMethod(i);break
   case 'part':showPart(i);break
   case 'reel':reelPart(i);break
   case 'review':review();break
   case 'backcheck':{
     dlg.close();let input=$('#groups input:not(:checked)');input.closest('details').open=true
     requestAnimationFrame(()=>{
       if(!input.isConnected||dlg.open)return
       const row=input.parentElement
       input.focus({preventScroll:true})
       if(document.activeElement!==input){row.tabIndex=-1;row.focus({preventScroll:true})}
       row.scrollIntoView({block:'center',behavior:paused?'instant':'smooth'})
       row.classList.add('pointed')
       setTimeout(()=>row.classList.remove('pointed'),2200)
     })
     break
   }
   case 'reset':pop('<h2 id="popupTitle">다시 준비할까요?</h2><p>저장한 모든 낚시법의 체크 표시가 사라집니다.</p>'+btn('confirm','전체 초기화','go'));break
   case 'confirm':checked.clear();save();dlg.close();group=0;drawCheck();break
 }
})
document.addEventListener('input',e=>{if(e.target.id==='phaseSlider')changePhase(+e.target.value)})
document.addEventListener('change',e=>{
 if(e.target.id==='methodSelect'){method=+e.target.value;chosen=null;group=2;save();drawCheck()}
 if(e.target.type==='checkbox'){checked[e.target.checked?'add':'delete'](e.target.value);progress();save()}
})
document.addEventListener('visibilitychange',()=>document.querySelectorAll('video').forEach(play))
function motionPreference(e){paused=e.matches;updateMotion();queue()}
let lastWidth=innerWidth
// Mobile browser bars change the viewport height mid-scroll. Only refit on entry or a width change.
function fitTideLayout(){
 const page=$('.tides')
 page.classList.toggle('compact',innerHeight<=745)
 page.style.setProperty('--tide-height',innerHeight+'px')
}
function handleResize(){
 if(lastWidth!==innerWidth){
   lastWidth=innerWidth
   if(current===1)fitTideLayout()
   if(current===2)loadFish()
 }
 queue()
}
if('scrollRestoration'in history)history.scrollRestoration='manual'
// Both surfaces keep their phase as the distance changes, even on quick input.
let seaMotion=null
function tidalPool(){
 const block=$('.tideSketch'),cv=block.querySelector('canvas'),g=cv.getContext('2d'),moon=$('.shadow'),measure=block.querySelector('.measure'),imgTexture=new Image()
 let w,h,scale,t=0,last=0,frame=0,on=true,texture=null,live=phase,goal=phase,speed=0,range=phaseRange(phase),height=range,velocity=0
 function phaseRange(v){return [.285,.207,.128,.207][v%4]}
 function size(){
   w=block.clientWidth;h=block.clientHeight;scale=Math.min(1.8,devicePixelRatio||1,2450/w)
   cv.width=Math.round(w*scale);cv.height=Math.round(h*scale);g.setTransform(scale,0,0,scale,0,0)
   // A small, stationary diagonal screen keeps every wave the same dot pitch.
   const dots=document.createElement('canvas')
   dots.width=dots.height=Math.max(5,Math.round((w<740?5:7)*scale))
   let s=dots.width,d=dots.getContext('2d')
   d.fillStyle='#dcf1d9';for(let [x,y] of [[.25,.25],[.75,.75]]){d.beginPath();d.arc(x*s,y*s,s*.189,0,Math.PI*2);d.fill()}
   texture=g.createPattern(dots,'repeat')
   if(texture?.setTransform)texture.setTransform(new DOMMatrix().scale(1/scale))
   wake()
 }
 function tide(x,layer){
   let q=x/Math.max(610,Math.min(1380,w)),p=t*.54+layer*1.8
   return Math.min(20,h*.058)*(.52*Math.sin(q*7.7-p)+.28*Math.sin(q*14+p*.73+1.42)+.16*Math.cos(q*26.6-p*1.65)+.06*Math.sin(q*56.7+p*1.55))
 }
 function surface(mid,layer){
   const y0=mid-tide(w/2,layer),curve=new Path2D()
   curve.moveTo(0,y0+tide(0,layer))
   for(let x=3;x<w+3;x+=3)curve.lineTo(x,y0+tide(x,layer))
   let shape=new Path2D(curve);shape.lineTo(w,h+3);shape.lineTo(0,h+3);shape.closePath()
   let color=g.createLinearGradient(0,mid-12,0,h)
   color.addColorStop(0,layer?'#74babcd9':'#63adb397');color.addColorStop(.45,layer?'#377d8bb2':'#2c738388');color.addColorStop(1,'#23546900')
   g.fillStyle=color;g.fill(shape)
   g.save();g.clip(shape)
   g.globalAlpha=layer?.46:.33;g.fillStyle=texture;g.fillRect(0,0,w,h)
   if(imgTexture.naturalWidth){
     const tw=Math.max(w*1.19,810),th=tw*imgTexture.naturalHeight/imgTexture.naturalWidth
     g.globalAlpha=layer?.63:.43
     g.globalCompositeOperation='screen'
     g.drawImage(imgTexture,(w-tw)*.48+Math.sin(.19*t+layer*2)*tw*.065,mid-th*.43+Math.cos(.36*t+layer)*6,tw,th)
   }
   g.restore()
   g.strokeStyle=layer?'#e9f3d9ba':'#b3e0dabc';g.lineWidth=1.2;g.stroke(curve)
 }
 function plot(){
   let y=Math.max(.123,Math.min(.3,height)),half=Math.max(32,h*y*(1+.19*Math.max(0,Math.min(1,(270-h)/62))))
   g.clearRect(0,0,w,h)
   surface(h*.5-half,0);surface(h*.5+half,1)
   measure.style.height=2*half+'px'
 }
 function shade(){
   const rot=((live%8)+8)%8
   let d=Math.cos(rot*Math.PI/4),s=rot<=4?1:-1
   let path=[]
   for(let j=0;j<=56;j++){let t=j*Math.PI/56;path.push((50+s*50.04*d*Math.sin(t)).toFixed(2)+'% '+(50-50.04*Math.cos(t)).toFixed(2)+'%')}
   moon.parentElement.parentElement.style.setProperty('--light',((1-d)/2).toFixed(3))
   moon.style.clipPath='polygon('+(s>0?-1:101)+'% -1%,'+path.join(',')+','+(s>0?-1:101)+'% 101%)'
 }
 function tick(now){
   frame=0
   let dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now
   const moving=Math.abs(goal-live)+Math.abs(speed)+Math.abs(height-range)+Math.abs(velocity)>.0002
   if(paused||!moving){live=goal;height=range;velocity=speed=0}
   else{
     const steps=Math.max(1,Math.ceil(dt/.008)),d=dt/steps
     for(let k=0;k<steps;k++){
       speed+=((goal-live)*126-21.8*speed)*d;live+=speed*d
       velocity+=((range-height)*48-12.5*velocity)*d;height+=velocity*d
     }
   }
   if(!paused)t+=dt
   if(moving||paused||!moon.style.clipPath)shade()
   if(on||moving||paused)plot()
   if(!paused&&!document.hidden&&(on||moving))frame=requestAnimationFrame(tick)
 }
 function wake(){if(!frame)frame=requestAnimationFrame(tick)}
 const obs=new IntersectionObserver(([entry])=>{on=entry.isIntersecting;if(on)wake()},{rootMargin:'140px'})
 const ro=new ResizeObserver(size)
 obs.observe(block);ro.observe(block)
 imgTexture.onload=wake;imgTexture.src=asset('a16')
 document.addEventListener('visibilitychange',wake);size()
 return {to(i){goal+=((i-goal+4)%8+8)%8-4;range=phaseRange(i);wake()},wake,stop(){obs.disconnect();ro.disconnect();imgTexture.onload=null;cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',wake)}}
}
// The reel is built from adjacent, individually movable slices of the supplied exploded drawing.
function reelMarkup(){
 const edges=[0,16,19.56,22.6,25.6,30.9,49.45,51.5,62.5,77.3,100]
 const pieces=edges.slice(0,-1).map((a,j)=>{
   const b=edges[j+1],mid=.5*(a+b)
   const dx=50-mid+(mid-50)*.125
   return '<i class="disc" style="--left:'+a+'%;--right:'+(100-b)+'%;--stack:'+dx+'%;--axis:'+mid+'%;--tilt:'+([15,-9,8,-10,14,-5,6,8,-9,-20][j])+'deg;--wait:'+Math.round(Math.abs(5-j)*18)+'ms">'+img('parts')+'</i>'
 }).join('')
 return '<section class="reel"><button type="button" class="reelTrigger" data-act="explode" aria-expanded="false" aria-controls="reelInfo"><span>릴 안쪽은 어떻게 생겼을까?</span><span class="reelAction">분해하기 '+plus+'</span></button><div class="reelPanel glass"><button type="button" data-act="explode" aria-expanded="false" aria-label="릴 분해하기" class="reelView" aria-controls="reelInfo">'+img('reel','','assembled')+'<span class="exploded">'+pieces+'</span></button><div id="reelInfo" inert><div class="reelContent">'+tabs(reelParts.map(r=>r[0]),0,'reel','스피닝 릴 부품')+'<p id="reelNote" aria-live="polite"></p></div></div></div></section>'
}
function toggleReel(){
 let reel=$('.reel'),open=reel.classList.toggle('apart')
 const label=open?'조립하기':'분해하기'
 $('.reelAction').innerHTML=label+' '+plus
 $('.reelView').setAttribute('aria-label','릴 '+label)
 document.querySelectorAll('[data-act="explode"]').forEach(n=>n.setAttribute('aria-expanded',String(open)))
 $('#reelInfo').inert=!open
 if(open){
   reelPart(0)
   if(reel.getBoundingClientRect().top>innerHeight*.39)reel.scrollIntoView({block:'start',behavior:paused?'instant':'smooth'})
 }
}

const wsfEm=2048,wsfGlyphs={"w":[2560,"M1961 1536L1745 1536L1279 584L814 1536L598 1536L37 389L253 389L706 1316L1159 389L1399 389L1853 1316L2306 389L2522 389L1961 1536Z"],"i":[496,"M343 294L152 294L152 102L343 102L343 294ZM343 1536L152 1536L152 389L343 389L343 1536Z"],"n":[1773,"M1633 1536L1442 1536L1442 771Q1442 691 1387 635.5Q1332 580 1251 580L534 580Q454 580 400 634.5Q346 689 343 771L343 1536L152 1536L152 389L343 389L343 468Q419 389 534 389L1251 389Q1356 389 1443 440.5Q1530 492 1581.5 579Q1633 666 1633 771L1633 1536Z"],"t":[1156,"M1093 1536L519 1536Q414 1536 327.5 1484Q241 1432 189 1345.5Q137 1259 137 1154L137 102L328 102L328 389L997 389L997 580L328 580L328 1154Q328 1234 383.5 1289.5Q439 1345 519 1345L1093 1345L1093 1536Z"],"e":[1710,"M1538 1536L507 1536Q402 1536 315.5 1484Q229 1432 177 1345.5Q125 1259 125 1154L125 724Q125 626 179 550.5Q233 475 321 432Q409 389 510 389L1222 389Q1323 389 1410.5 432Q1498 475 1552 550.5Q1606 626 1606 724L1606 1058L316 1058L316 1154Q316 1234 371.5 1289.5Q427 1345 507 1345L1538 1345L1538 1536ZM1415 867L1415 724Q1415 688 1391.5 655Q1368 622 1324.5 601Q1281 580 1222 580L510 580Q451 580 407.5 601Q364 622 340 655Q316 688 316 724L316 867L1415 867Z"],"r":[1155,"M342 1536L151 1536L151 389L342 389L342 467Q419 389 533 389L1107 389L1107 580L533 580Q453 580 397.5 635.5Q342 691 342 771L342 1536Z"]," ":[602,""],"s":[1717,"M1241 1536L94 1536L94 1345L1241 1345Q1299 1345 1342 1324Q1385 1303 1408.5 1269.5Q1432 1236 1432 1201Q1432 1166 1408.5 1133Q1385 1100 1342 1079Q1299 1058 1241 1058L476 1058Q376 1058 288.5 1014.5Q201 971 147.5 895.5Q94 820 94 724Q94 627 147.5 551.5Q201 476 288.5 432.5Q376 389 476 389L1623 389L1623 580L476 580Q418 580 375 601Q332 622 308.5 655Q285 688 285 724Q285 759 308.5 792Q332 825 375 846Q418 867 476 867L1241 867Q1342 867 1429 910.5Q1516 954 1569.5 1029Q1623 1104 1623 1201Q1623 1298 1569.5 1373.5Q1516 1449 1429 1492.5Q1342 1536 1241 1536Z"],"a":[1762,"M1623 1536L429 1536Q291 1536 192.5 1437.5Q94 1339 94 1201Q94 1064 192.5 965.5Q291 867 429 867L1432 867L1432 771Q1432 691 1377 635.5Q1322 580 1241 580L190 580L190 389L1241 389Q1346 389 1433 440.5Q1520 492 1571.5 579Q1623 666 1623 771L1623 1536ZM1432 1345L1432 1058L429 1058Q368 1058 326.5 1099Q285 1140 285 1201Q285 1262 326.5 1303.5Q368 1345 429 1345L1432 1345Z"],"f":[1365,"M343 1536L152 1536L152 485Q152 379 204 292.5Q256 206 342.5 154Q429 102 534 102L1394 102L1394 294L534 294Q454 294 398.5 349Q343 404 343 485L343 771L1203 771L1203 963L343 963L343 1536Z"],"h":[1772,"M1633 1536L1442 1536L1442 771Q1442 691 1387 635.5Q1332 580 1251 580L534 580Q454 580 398.5 635.5Q343 691 343 771L343 1536L152 1536L152 102L343 102L343 441Q431 389 534 389L1251 389Q1356 389 1443 440.5Q1530 492 1581.5 579Q1633 666 1633 771L1633 1536Z"],"g":[1759,"M1224 1823L125 1823L125 1632L1224 1632Q1305 1632 1360 1576.5Q1415 1521 1415 1441L1415 1294Q1328 1345 1224 1345L507 1345Q402 1345 315.5 1293Q229 1241 177 1154.5Q125 1068 125 963L125 772Q125 666 177 579.5Q229 493 315.5 441Q402 389 507 389L1606 389L1606 1441Q1606 1546 1554.5 1632.5Q1503 1719 1416 1771Q1329 1823 1224 1823ZM1224 1154Q1305 1154 1360 1098.5Q1415 1043 1415 963L1415 581L507 581Q426 581 371 636Q316 691 316 772L316 963Q316 1043 371 1098.5Q426 1154 507 1154L1224 1154Z"]}

// Letter outlines from the same personal-use display face as the printed title.
const openingShader=`
precision highp float;
uniform vec2 size;
uniform vec2 pointer;
uniform float tm,pitch,activity;
float field(vec2 p){
  float x=p.x,y=p.y;
  float a=sin(x*5.6+y*2.1+tm*.82+cos(4.*y+tm*.45));
  float b=cos(y*8.4+x*3.7-tm*.64+sin(x*6.+tm*.59));
  float c=sin(11.2*x-7.4*y+tm*.48+b*.6);
  float d=cos(18.5*x+6.2*y+tm*.75+a*1.2);
  float swell=.095*a+.061*b+.038*c+.016*d;
  vec2 v=(p-pointer)*vec2(size.x/size.y,1.);
  float r=length(v);
  swell+=activity*.036*cos(31.*r-2.5*tm)*exp(-3.8*r);
  float crossflow=.18*sin(3.6*x-1.8+y*2.+tm*.35)+.32*(x-.5);
  float distanceFromCalm=abs(y-.49-crossflow*.62+swell);
  float shelter=smoothstep(.0,1.,length((p-vec2(.5,.51))*vec2(1.94,3.1)));
  float inks=smoothstep(.105,.64,distanceFromCalm+.055*cos(tm*.56+8.*x));
  float nearEdge=.07*cos(9.*x+tm*.3-6.*y);
  float opening=smoothstep(.14+nearEdge,.48,abs(y-.49)+.29*pow(abs(x-.5)*2.,3.));
  return clamp(inks*opening*(.75+.25*shelter)+.21*opening*max(0.,a*b+.27*d),0.,1.);
}
// Work within the original navy and cream plates, including at the feathered edge.
float hash(vec2 p){
 vec3 h=fract(p.xyx*vec3(.1071,.1173,.0973));
 h+=dot(h,h.yzx+33.33);
 return fract((h.x+h.y)*h.z);
}
float grit(vec2 p){
 vec2 a=floor(p), f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(a),hash(a+vec2(1.,0.)),f.x),
            mix(hash(a+vec2(0.,1.)),hash(a+1.),f.x),f.y)-.5;
}
float undertow(vec2 p){
 float t=.32*tm;
 p-=.5;
 p.x+=.115*sin(5.1*p.y+2.2*p.x+.61*t+.72*sin(7.*p.x-.82*t));
 p.y+=.079*sin(7.5*p.x+1.6*p.y+1.25*sin(p.y*6.+1.9)+t)+.12*p.x;
 p.x+=.054*cos(9.*p.y+5.3*p.x-t+.97*sin(p.y*5.8-t*.8));
 p.y+=.043*sin(9.*p.x-6.3*p.y+1.1*cos(5.*p.y+2.*p.x-t)-t*.75);
 float d=length(p*vec2(mix(.85,.63,smoothstep(.7,1.45,size.x/size.y)),1.12));
 float q=d*15.-.8*sin(5.1*p.x-3.6*p.y-t*.5)+.3*sin(7.5*p.y+3.*p.x+t);
 q+=.53*cos(q*1.61+1.7*p.x+2.3*p.y+t*.48);
 return .42*sin(q+.38*sin(10.*p.y-4.*p.x+t))+.13*cos(q*2.04+4.*p.y-1.9*p.x-.6*t)+.15*sin(4.3*p.x-4.7*p.y+.92*t);
}
void main(){
 vec2 px=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y);
 vec2 uv=px/size;
 float ratio=size.x/size.y;
 vec2 delta=(uv-pointer)*vec2(ratio,1.);
 float r=length(delta);
 float impulse=activity*exp(-5.5*r)*sin(r*39.-tm*2.4);
 vec2 bent=uv+.038*impulse*(uv-pointer)/(r+.054);
 vec2 phys=px/max(1.,pitch*.174);
 float sand=hash(px)-.5;
 float fleck=hash(floor(phys)+.7*floor(10.*tm))-.5;
 float g=.72*grit(phys)+.48*sand+.29*fleck;
 // Preserve the quiet band for the two original lines of type.
 float side=pow(abs(uv.x-.5)*2.,4.);
 float edge=smoothstep(.112,.372,abs(uv.y-.50)+.16*side);
 float flow=undertow(bent);
 mat2 rot=mat2(.81915,.573576,-.573576,.81915);
 mat2 inv=mat2(.81915,-.573576,.573576,.81915);
 vec2 cell=rot*(bent*size)/pitch;
 vec2 offset=fract(cell)-.5;
 vec2 center=bent-(inv*offset)*pitch/size;
 float base=field(center);
 float ink=clamp(base*(1.+.46*edge*flow)+edge*.095*flow,0.,1.);
 float radius=.678*pow(ink,.62);
 float aa=.74/pitch;
 float printed=(1.-smoothstep(radius-aa,radius+aa,length(offset)+g*.074*edge))*smoothstep(.001,.046,ink);
 float veil=smoothstep(-.17,.56,flow+g*.17);
 float rim=smoothstep(.0,.45,ink)*(1.-smoothstep(.58,1.,ink));
 float deposition=edge*(.045+.21*veil)*(1.-smoothstep(.59,.94,ink));
 float diffusion=edge*(1.-veil)*smoothstep(.49,.95,ink)*.148;
 float coverage=mix(deposition,1.-diffusion,printed);
 coverage=clamp(coverage+g*edge*(.12+.31*rim+.11*veil),0.,1.);
 vec3 paper=mix(vec3(1.,.937,.843),vec3(.947,.919,.817),smoothstep(.0,1.,uv.y));
 vec3 blue=mix(vec3(.123,.345,.459),vec3(.018,.147,.281),smoothstep(0.,.9,ink));
 vec3 col=mix(paper,blue,coverage);
 gl_FragColor=vec4(col+.026*g+.009*sand,1.);
}
`
function dotScreen(canvas){
 let gl=canvas.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true}),ctx,program,loc={},W,H,dpr,grid,prev=0
 if(gl)try{
    function compile(type,src){
      const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader)
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
      return shader
    }
    program=gl.createProgram()
    gl.attachShader(program,compile(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'))
    gl.attachShader(program,compile(gl.FRAGMENT_SHADER,openingShader));gl.linkProgram(program)
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Material unavailable')
    gl.useProgram(program)
    let buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
    let a=gl.getAttribLocation(program,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0)
    for(let n of ['tm','size','pointer','pitch','activity'])loc[n]=gl.getUniformLocation(program,n)
 }catch(err){const next=canvas.cloneNode();canvas.replaceWith(next);canvas=next;gl=null}
 if(!gl){
   ctx=canvas.getContext('2d')
   canvas.classList.add('flatScreen')
 }
 function size(){
   dpr=Math.min(devicePixelRatio||1,2,2300/Math.max(innerWidth,innerHeight))
   W=canvas.width=Math.round(innerWidth*dpr);H=canvas.height=Math.round(innerHeight*dpr)
   grid=dpr*Math.max(4.6,Math.min(9,innerWidth*.0054))
   if(gl){gl.viewport(0,0,W,H);gl.uniform2f(loc.size,W,H);gl.uniform1f(loc.pitch,grid)}
 }
 function draw(t,x,y,energy){
   if(gl){
     gl.uniform1f(loc.tm,t);gl.uniform2f(loc.pointer,x,y);gl.uniform1f(loc.activity,energy);gl.drawArrays(gl.TRIANGLES,0,3)
   }else{
     ctx.fillStyle='#faecd7';ctx.fillRect(0,0,W,H);ctx.fillStyle='#113c59';ctx.beginPath()
     for(let j=0;j*grid*.83<=H+grid;j++){
       const Y=j*grid*.83,b=Y/H
       for(let X=(j%2)*grid*.5;X<W+grid;X+=grid){
         let a=X/W,wave=.095*Math.sin(6*a+2*b+t*.8)+.069*Math.cos(8*b+4*a-t*.67)+.043*Math.sin(12*a-7*b+t*.4)
         let r=Math.hypot((a-x)*W/H,b-y)
         wave+=energy*.04*Math.cos(31*r-2.5*t)*Math.exp(-4*r)
         wave+=.034*Math.sin(8*a+3*b+.4*t+Math.sin(6*b-.3*t))
         let z=clamp((Math.abs(b-.5-.25*(a-.5)+wave)-.12)*2.2)*clamp((Math.abs(b-.5)+.32*Math.abs(2*a-1)**3-.14)*3.4)
         let rad=.6*grid*z**.64
         if(rad>.25){ctx.moveTo(X+rad,Y);ctx.arc(X,Y,rad,0,Math.PI*2)}
       }
     }
     ctx.fill()
   }
 }
 size()
 return {draw,size,dispose(){gl?.getExtension('WEBGL_lose_context')?.loseContext()}}
}
function lettering(word){
 return [...word].map(c=>{const [w,p]=wsfGlyphs[c];return '<span class="glyph" style="width:'+w/wsfEm+'em"><svg viewBox="0 0 '+w+' '+wsfEm+'" aria-hidden="true"><path d="'+p+'"/></svg></span>'}).join('')
}
function entrance(){
 const gate=$('#cover'),title=$('.openingTitle'),start=$('.startNow')
 title.innerHTML='<span class="openingWord">'+lettering('winter')+'</span> <span class="openingWord">'+lettering('sea')+'</span> <span class="openingWord">'+lettering('fishing')+'</span>'
 start.innerHTML=lettering('start')+'<span class="glyph startArrow"><svg viewBox="0 0 65 38" aria-hidden="true"><path d="M0 16h52v-5h-6V5h-6V0h8v5h6v6h6v5h5v6h-5v5h-6v6h-6v5h-8v-5h6v-6h6v-5H0z"/></svg></span>'
 let screen=dotScreen(gate.querySelector('canvas')),x=.5,y=.5,tx=x,ty=y,active=0,prev=0,sec=0,raf=0,hover=0,done=false
 let pauseBtn=$('.coverMotion')
 function tick(now){
    raf=0
    if(done||document.hidden)return
    let delta=Math.min((now-prev)/1000,.06);prev=now
    if(!paused)sec+=delta
    x+=(tx-x)*.1;y+=(ty-y)*.1;active+=(hover-active)*.075
    screen.draw(sec,x,y,active)
    if(!paused)raf=requestAnimationFrame(tick)
 }
 function sync(){
   document.body.classList.toggle('still',paused)
   pauseBtn.innerHTML=paused?path('M7 4L20 12L7 20Z'):path('M8 5V19M16 5V19',3)
   pauseBtn.setAttribute('aria-label',paused?'물결 재생':'물결 일시 정지')
   cancelAnimationFrame(raf);tick(performance.now())
 }
 function resize(){screen.size();sync()}
 function pref(){paused=prefers.matches;sync()}
 const ctrl=new AbortController(),opts={signal:ctrl.signal}
 gate.addEventListener('pointermove',e=>{tx=e.clientX/innerWidth;ty=e.clientY/innerHeight;hover=1},opts)
 gate.addEventListener('pointerleave',()=>hover=0,opts)
 pauseBtn.onclick=()=>{paused=!paused;save();sync()}
 document.addEventListener('visibilitychange',sync,opts)
 window.addEventListener('resize',resize,opts);prefers.addEventListener('change',pref,opts)
 for(const area of [title,start]){
   const letters=[...area.querySelectorAll('.glyph')]
   const positions=[-1,-.22,.68,-.9,.66,-.67,.51,-.95,.9,-.24,.72,-.94,.06,-.64,.90,-.22]
   function wobble(e){
     if(done||paused)return
     const box=area.getBoundingClientRect(),r=e.clientX==null?.5:clamp((e.clientX-box.left)/box.width)
     for(const [i,n] of letters.entries()){
       const j=area===start?(i+3)%positions.length:i
       const distance=Math.abs(r-(i+.5)/letters.length)
       const weight=.74+.39*Math.exp(-distance*4)
       n.style.setProperty('--jump',(positions[j]*weight*.235)+'em')
       n.style.setProperty('--spin',([ -19,8,14,-18,10,19,-16,8,-10,20,-21,11,-9,18,-12,6 ][j]*weight)+'deg')
       n.style.setProperty('--lag',Math.round(100*distance)+'ms')
     }
     area.classList.add('loose')
   }
   area.addEventListener('pointerenter',wobble,opts);area.addEventListener('pointermove',wobble,opts)
   area.addEventListener('pointerdown',wobble,opts)
   area.addEventListener('focus',wobble,opts)
   for(const ev of ['pointerleave','pointercancel','blur'])area.addEventListener(ev,()=>area.classList.remove('loose'),opts)
 }
 function enter(){
    if(done)return
    done=true;ctrl.abort();cancelAnimationFrame(raf);gate.classList.add('leaving');gate.inert=true
    document.body.classList.remove('opening')
    document.querySelector('header').inert=false;main.inert=false
    window.addEventListener('hashchange',render);window.addEventListener('scroll',queue,{passive:true})
    window.addEventListener('resize',handleResize);prefers.addEventListener('change',motionPreference)
    render()
    if(!paused)document.body.classList.add('surfacing')
    main.focus({preventScroll:true})
    let finish=()=>{screen.dispose();gate.remove();if(!paused)setTimeout(()=>document.body.classList.remove('surfacing'),650);else document.body.classList.remove('surfacing')}
    if(paused)finish();else setTimeout(finish,1040)
 }
 start.onclick=enter
 sync()
}

entrance()
