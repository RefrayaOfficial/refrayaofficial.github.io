const tracks = [
  {"id":"after-gravity","title":"After Gravity","bpm":108,"levels":["IC","RF","RT"],"wave":[12,19,25,42,27,29,40,32,28,27,44,31,31,45,29,31,42,33,31,33,45,33,27,44,29,30,44,32,29,25,43,28,30,42,27,28,41,33,28,29,45,29,29,42,31,30,47,36,35,31,44,31,30,48,30,32,44,34,29,31,43,29,29,45,33,30,46,34,30,31,48,30,32,45,28,31,44,37,32,32,49,30,29,47,31,33,49,39,32,29,50,32,32,58,40,44,57,81,63,48,95,65,52,89,67,61,67,84,68,48,96,69,66,86,71,68,74,81,65,54,94,65,50,83,73,62,72,83,62,54,97,70,63,80,68,55,58,58,41,31,38,22,14,9]},
  {"id":"glass-prayer","title":"Glass Prayer","bpm":210,"levels":["IC","RF","RT","DS"],"wave":[21,34,46,44,70,48,60,88,50,61,54,71,54,73,75,50,42,54,79,46,76,70,49,43,58,67,51,80,62,47,42,64,66,55,87,56,45,52,70,59,50,84,49,37,39,62,46,33,88,40,30,33,65,42,55,76,32,30,35,62,32,65,67,35,37,40,66,40,74,62,31,37,55,60,32,80,57,40,37,51,53,37,81,46,30,31,58,49,31,83,49,38,36,59,43,33,87,59,84,78,79,74,65,84,51,87,70,84,71,78,74,63,88,72,91,66,83,79,60,90,70,95,60,89,66,62,97,64,95,63,92,65,64,94,70,87,48,65,41,39,37,24,21,9]},
  {"id":"crystal-silence","title":"Crystal Silence","bpm":120,"levels":["IC","RF","RT","AB"],"wave":[23,53,73,73,55,47,70,71,76,85,73,75,91,92,91,91,59,51,74,73,76,77,74,69,67,69,67,64,57,49,73,70,75,84,70,75,77,76,70,67,55,47,83,75,79,73,73,76,60,59,58,42,56,52,78,74,71,83,74,73,69,78,69,57,57,50,70,75,78,76,82,66,91,81,81,76,57,50,71,70,76,83,77,75,97,90,84,86,67,51,76,70,77,75,66,73,58,59,66,60,55,54,81,74,75,77,71,76,60,53,50,57,56,54,79,84,88,88,71,75,89,87,89,86,60,50,74,75,75,74,72,67,62,72,67,61,47,37,46,37,31,26,15,9]},
  {"id":"ultraviolet-dusk","title":"Ultraviolet Dusk","bpm":750,"levels":["IC","RF","RT","DS"],"wave":[18,37,50,48,48,72,97,80,80,83,79,82,85,89,85,76,64,78,79,89,87,76,62,84,86,83,81,74,64,69,78,82,85,82,89,80,62,54,57,52,54,54,52,49,54,53,56,56,53,48,54,49,51,40,57,51,48,54,48,55,56,58,53,49,48,54,50,68,68,62,63,64,64,59,56,60,68,64,68,68,59,69,58,61,54,60,64,63,63,63,64,63,56,60,63,59,61,58,55,49,50,49,46,51,49,52,51,58,50,53,47,51,50,49,47,55,52,42,47,47,44,54,53,54,49,52,47,52,79,93,77,80,79,83,78,78,71,59,47,34,33,26,19,11]},
  {"id":"iron-sun","title":"Iron Sun","bpm":240,"levels":["IC","RF","RT"],"wave":[22,46,49,77,76,55,76,76,57,82,79,59,85,83,73,97,97,80,81,92,75,86,82,74,81,81,79,90,82,72,80,90,83,89,88,72,81,84,64,88,95,77,89,86,77,84,80,69,83,80,72,93,90,70,80,87,75,80,88,79,70,69,52,78,80,58,72,73,59,80,89,61,67,71,56,80,80,63,70,74,56,75,76,61,78,80,54,78,79,52,74,76,56,77,77,55,70,69,58,80,74,63,72,77,56,79,76,56,72,70,54,87,87,61,80,82,55,79,78,59,67,76,66,81,78,60,78,80,67,82,80,57,73,77,53,72,67,44,51,42,26,25,17,9]},
  {"id":"infinite-patch","title":"Infinite Patch","bpm":1200,"levels":["IC","RF","RT","DS"],"wave":[22,36,77,70,59,50,68,74,71,73,63,44,77,50,70,51,56,69,49,59,69,60,54,43,54,63,76,65,69,62,56,78,69,71,45,49,84,49,66,50,69,65,46,53,72,65,46,65,88,55,75,62,69,59,48,65,57,73,61,44,97,57,76,59,65,54,66,77,54,76,60,60,66,79,85,62,66,82,61,92,72,60,54,70,83,76,59,60,61,74,54,73,54,68,67,52,82,54,72,56,56,43,70,85,70,78,57,51,84,72,74,47,63,71,44,65,45,82,64,48,57,74,73,55,74,77,53,86,65,77,54,55,77,54,71,59,51,56,41,31,33,22,13,9]},
  {"id":"deepfake-memory","title":"Deepfake Memory","bpm":180,"levels":["IC","RF","RT","AB"],"wave":[10,24,52,35,54,56,34,52,57,56,67,50,59,46,60,54,62,54,68,39,49,43,57,50,59,55,65,38,50,41,56,48,57,50,59,39,43,38,49,44,55,51,61,41,50,50,55,52,56,54,63,39,47,43,52,47,52,50,58,45,50,42,50,47,52,49,42,36,35,39,44,52,58,56,97,69,88,61,76,88,65,76,93,43,79,63,65,81,63,71,91,46,82,53,73,73,65,70,90,43,81,55,70,77,69,77,94,37,77,48,74,72,75,69,87,32,80,54,72,69,72,69,93,36,77,51,78,68,68,69,91,41,74,50,76,64,62,56,57,23,33,15,19,7]},
  {"id":"fractured-owl","title":"Fractured Owl","bpm":542,"levels":["IC","RF","RT","DS","AB"],"wave":[25,45,86,95,68,91,91,75,97,71,85,86,72,87,79,80,76,74,67,84,84,91,71,64,52,36,58,42,37,58,40,55,54,46,48,39,40,57,33,52,48,35,59,43,44,58,38,55,47,31,59,38,45,58,39,43,38,38,59,35,34,32,31,57,47,40,38,35,45,53,33,54,45,33,63,40,50,58,38,57,45,33,32,32,48,55,34,59,47,37,61,37,48,52,37,59,47,38,37,40,36,32,29,29,29,37,60,34,55,52,36,59,42,35,59,41,54,55,46,48,39,40,59,34,50,49,37,59,43,44,59,40,55,48,32,53,33,31,38,22,20,14,11,9]},
  {"id":"alpha-dance","title":"Alpha Dance","bpm":192,"levels":["IC","RF","RT","DS"],"wave":[20,36,51,93,62,76,75,77,85,58,85,87,72,55,73,79,61,61,97,80,81,74,73,88,52,87,83,83,55,70,86,53,52,97,62,78,74,72,86,51,87,83,84,57,68,86,57,61,94,64,74,68,78,88,64,88,79,77,71,74,83,59,62,91,57,81,76,74,90,67,85,80,77,67,74,87,67,63,96,64,80,75,72,82,61,89,80,80,65,74,72,69,59,86,53,77,76,75,88,64,87,82,71,64,71,75,67,67,90,61,76,72,70,85,60,90,81,78,66,70,77,64,57,91,55,77,72,70,87,63,83,77,77,61,67,77,50,40,63,38,36,24,19,11]},
  {"id":"zero-theorem","title":"Zero Theorem","bpm":180,"levels":["IC","RF","RT","AB"],"wave":[16,40,85,82,67,54,93,72,67,91,91,90,64,50,91,91,53,75,96,79,76,54,92,75,69,79,77,87,67,63,97,87,58,64,82,85,61,50,88,55,46,78,68,79,51,42,81,85,39,50,69,81,59,50,85,76,68,75,78,83,83,78,93,93,56,80,74,66,67,74,85,71,68,89,81,88,80,71,93,87,56,85,91,80,87,75,89,68,70,75,73,80,80,69,97,86,58,73,73,75,71,72,88,69,68,82,71,85,74,63,90,86,51,81,79,74,75,62,85,69,66,76,73,82,77,66,96,91,56,76,72,66,65,67,88,59,61,61,47,44,32,22,20,10]},
  {"id":"asymptotic-ray","title":"Asymptotic Ray","bpm":240,"levels":["IC","RF","RT","DS"],"wave":[20,47,70,90,79,66,96,79,67,97,78,66,88,71,63,80,74,53,79,65,55,79,68,47,92,80,62,84,76,48,95,77,64,81,71,60,78,69,60,77,75,52,74,64,52,80,66,45,75,68,60,77,74,45,97,73,55,91,71,49,86,74,66,87,81,58,81,67,58,81,67,52,96,84,64,91,82,53,92,79,67,88,75,64,87,80,65,80,72,54,74,69,56,78,70,53,77,69,69,77,74,54,97,75,57,88,73,54,89,77,61,78,72,50,72,66,51,77,72,46,95,72,51,88,74,47,91,72,59,83,67,52,91,86,64,75,58,39,46,35,26,26,16,8]},
  {"id":"omega-confession","title":"Omega Confession","bpm":800,"levels":["IC","RF","RT","DS","AB"],"wave":[15,41,50,63,42,53,59,47,50,68,70,74,69,62,58,77,67,84,74,67,69,59,74,70,82,76,45,73,59,80,80,76,72,53,73,44,55,68,71,81,74,75,63,71,89,84,97,68,72,64,62,88,84,89,82,63,63,59,80,69,76,81,61,74,54,70,67,69,82,65,80,74,90,76,97,89,69,82,68,69,79,78,82,78,82,83,69,80,70,78,77,85,75,70,71,65,73,89,86,81,70,82,76,77,78,60,78,59,68,73,64,64,41,76,67,80,93,93,96,71,80,56,50,68,57,65,82,71,81,85,83,81,97,89,78,72,63,52,44,41,31,20,16,9]}
];
'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const words = {
 zh: {
  page:'Refraya · 折光之律 — 官方网站', summary:'Refraya · 折光之律，一款天地双向 12K 键盘音游。观看实机演示，探索三个章节，试听 Refraya Original 原声。',
  skip:'前往游戏介绍', navigation:'主导航', home:'首页', gameplay:'玩法', chapters:'章节', soundtrack:'原声', release:'发行信息', menu:'导航菜单',
  channel:'哔哩哔哩官方账号', tag:'天地双向 12K 键盘音游', watch:'观看实机演示', closed:'封闭测试中',
  listen:'播放试听', pause:'暂停试听', seek:'调整试听进度',prevScene:'上一幅场景', nextScene:'下一幅场景',
  how:'六列，天地双向', intro:'在 Refraya 中，六列轨道各有两个方向。暖色音符向上飞往天线，蓝色音符向下落向地线。两排按键独立操作，同一列也能同时奏响两个声部。',
  mechanics:'音符机制', keys:'默认键位 · 示意动画', pauseDemo:'暂停演示', resumeDemo:'播放演示',
  details:[
   '音符到线时，轻按对应的键。看清它前进的方向，同列的天键与地键可以交替，也可以一起按下。',
   '按住 Ray 的起点，沿光带看向下一个空心折射节点。提前按住目标键，等节点交接后再松开原键。持续到双横线尾端到达判定线。',
   '在部分 DS、AB 谱面中，Glint 会沿弧线交换轨道。判定线和键位始终固定，跟随光迹，在最终落点按键。'
  ],
  catalog:'章节与曲目', c0:'入射',c1:'反射',c2:'折射',levels:'难度',ost:'官方原声',clip:'24 秒试听',prev:'上一首',next:'下一首',choose:'选择曲目',
  state:'Refraya 目前处于封闭测试阶段。当前版本收录三个章节、12 首曲目和 48 张谱面，暂未开放购买或公开下载。',
  safety:'请以官方哔哩哔哩账号的公告为准。请勿购买测试资格、下载来路不明的安装包，或向他人提供账号和验证码。',
  credits:'制作署名',top:'返回顶部',error:'试听加载失败，请重试。'
 },
 en:{
  page:'Refraya — Official Website',summary:'Refraya is a dual-direction 12-key rhythm game. Watch gameplay, explore three chapters and listen to Refraya Original.',
  skip:'Skip to gameplay',navigation:'Main navigation',home:'Home',gameplay:'Gameplay',chapters:'Chapters',soundtrack:'Soundtrack',release:'Release',menu:'Navigation menu',
  channel:'Official Bilibili channel',tag:'A dual-direction 12-key rhythm game',watch:'Watch gameplay',closed:'Closed Beta',
  listen:'Play preview',pause:'Pause preview',seek:'Seek in preview',prevScene:'Previous scene',nextScene:'Next scene',
  how:'Six lanes, two directions',intro:'In Refraya, each lane carries two voices. Warm notes rise to the Sky line. Blue notes fall to the Earth line. Two independent rows of keys let you play both voices in the same lane at once.',
  mechanics:'Note mechanics',keys:'Default keys · Illustration',pauseDemo:'Pause demo',resumeDemo:'Play demo',
  details:[
   'Tap the matching key as a Glint reaches its line. Watch its direction. Sky and Earth notes in the same lane can alternate or land together.',
   'Hold the start of a Ray and look ahead to the hollow Refraction node. Hold the next key early, then release the first after the handoff. Keep holding until the double bar reaches the line.',
   'On selected DS and AB charts, Glints curve across lanes. The keys and judgment lines stay fixed. Follow the trail and play the key where the note lands.'
  ],
  catalog:'Chapters & tracks',c0:'Incidence',c1:'Reflection',c2:'Refraction',levels:'Difficulties',ost:'Original soundtrack',clip:'24-second preview',prev:'Previous track',next:'Next track',choose:'Choose track',
  state:'Refraya is in closed beta with three chapters, 12 tracks and 48 charts. The game is not available for purchase or public download.',
  safety:'Follow our official Bilibili channel for release news. Do not pay for beta access, install unofficial builds or share account details or verification codes.',
  credits:'Credits',top:'Back to top',error:'Could not load this preview. Please try again.'
 }
};
let language='zh';
try{language=localStorage.getItem('refraya.language')==='en'?'en':'zh'}catch{}
const t=k=>words[language][k];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let mode=0, frozen=reduced.matches, song=0, chapter=0, scene=0;
const chapters=['Incidence','Reflection','Refraction'];
const audio=$('#audio'), select=$('#select');
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const two=i=>String(i).padStart(2,'0');
function label(el,value){el.setAttribute('aria-label',value);el.title=value}
function setLanguage(){
 if($('#message').textContent)$('#message').textContent=t('error');
 document.documentElement.lang=language==='zh'?'zh-CN':'en';
 document.title=t('page');
 $('meta[name="description"]').content=t('summary');
 $$('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
 $$('[data-label]').forEach(el=>label(el,t(el.dataset.label)));
 $('#lang span').textContent=language==='zh'?'EN':'中文';
 label($('#lang'),language==='zh'?'Switch to English':'切换至简体中文');
 $('#detail').textContent=t('details')[mode];
 $('#motion').textContent=t(frozen?'resumeDemo':'pauseDemo');
 updateAudioUI();
}
$('#lang').onclick=()=>{
 language=language==='zh'?'en':'zh';
 try{localStorage.setItem('refraya.language',language)}catch{}
 setLanguage();
};
const header=$('header'), menu=$('#menu');
function openMenu(open){header.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
menu.onclick=()=>openMenu(!header.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))openMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('open')){openMenu(false);menu.focus()}});
const sections=$$('main section');
function locate(){
 header.classList.toggle('solid',scrollY>40);
 const atBottom=innerHeight+scrollY>=document.documentElement.scrollHeight-3;
 const current=atBottom?sections.at(-1):sections.filter(el=>el.getBoundingClientRect().top<=innerHeight*.38).pop()||sections[0];
 $$('nav a').forEach(a=>a.hash==='#'+current.id?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
window.addEventListener('scroll',locate,{passive:true});
window.addEventListener('resize',locate);
function changeScene(box,id,url){
 box.dataset.index=id;
 let image=box.querySelector('[data-scene="'+id+'"]');
 if(!image){
  image=new Image(); image.alt='';image.dataset.scene=id; image.src='assets/'+url+'.webp'; box.append(image);
 }
 const show=()=>{
  if(box.dataset.index!==String(id))return;
  for(const el of box.children)el.classList.toggle('visible',el===image);
 };
 if(image.complete)show();else image.onload=show;
}
const sceneBox=$('#home .scenery');
sceneBox.dataset.index=0;sceneBox.firstElementChild.dataset.scene=0;
function gallery(delta){
 scene=(scene+delta+3)%3;
 changeScene(sceneBox,scene,['hall','reflection','refraction'][scene]);
 $('#scene').textContent=two(scene+1);
 $('.carousel').style.setProperty('--scene',scene*100+'%');
}
$('#back').onclick=()=>gallery(-1);$('#forward').onclick=()=>gallery(1);
const chapterButtons=$$('.chapter-select button');
function chooseChapter(i){
 chapter=i;
 chapterButtons.forEach((btn,k)=>btn.setAttribute('aria-pressed',String(k===i)));
 changeScene($('#chapters .scenery'),i,chapters[i].toLowerCase());
 $('#chapterName').textContent=chapters[i];
 $('#tracks').innerHTML=tracks.slice(i*4,i*4+4).map((row,k)=>
  '<li><button data-id="'+(i*4+k)+'"><em>'+two(k+1)+'</em><b>'+row.title+'</b><small>'+row.levels.join(' · ')+'</small>'+icon('play')+'</button></li>').join('');
 updateAudioUI();
}
chapterButtons.forEach((btn,i)=>btn.onclick=()=>chooseChapter(i));
$('#tracks').onclick=e=>{
 const button=e.target.closest('button');if(!button)return;
 chooseTrack(Number(button.dataset.id),true);
};
const waves=$$('.wave');
for(const wave of waves){
 wave.innerHTML='<svg viewBox="0 0 576 100" preserveAspectRatio="none" aria-hidden="true"><path/></svg>'.repeat(2)+'<input type="range" min="0" max="24" step=".1" value="0" data-label="seek">';
 wave.querySelector('input').oninput=e=>{
  if(!audio.getAttribute('src'))loadAudio();
  audio.currentTime=Number(e.target.value);progress();
 };
}
tracks.forEach((tr,i)=>select.add(new Option(two(i+1)+'   '+tr.title,i)));
select.onchange=()=>chooseTrack(Number(select.value),!audio.paused,false);
function updateAudioUI(){
 $$('.toggle').forEach(btn=>{
  btn.querySelector('use').setAttribute('href',audio.paused?'#play':'#pause');
  label(btn,t(audio.paused?'listen':'pause')+' · '+tracks[song].title);
 });
 $$('#tracks button').forEach(btn=>{
  const id=Number(btn.dataset.id), isPlaying=id===song&&!audio.paused;
  btn.classList.toggle('playing',isPlaying);
  btn.querySelector('use').setAttribute('href',isPlaying?'#pause':'#play');
  label(btn,t(isPlaying?'pause':'listen')+' · '+tracks[id].title+' · '+t('levels')+' '+tracks[id].levels.join(', '));
 });
}
function progress(){
 let now=Math.min(24,audio.currentTime||0);
 $('#time').textContent='0:'+two(Math.floor(now));
 for(const wave of waves){
  wave.style.setProperty('--pos',now/24*100+'%');
  wave.querySelector('input').value=now;
 }
}
function loadAudio(){audio.src='assets/music/'+tracks[song].id+'.mp3'}
let toast;
function playAudio(){
 $('#message').textContent='';
 if(!audio.getAttribute('src')||audio.error)loadAudio();
 audio.play().catch(err=>{
  if(err.name==='AbortError')return;
  $('#message').textContent=t('error');clearTimeout(toast);
  toast=setTimeout(()=>$('#message').textContent='',3500);
 });
}
function toggle(){audio.paused?playAudio():audio.pause()}
function chooseTrack(i,play,sameToggles=true){
 if(song===i&&sameToggles){toggle();return}
 song=(i+tracks.length)%tracks.length;
 const tr=tracks[song];
 audio.pause();audio.removeAttribute('src');audio.load();
 $$('.album').forEach(el=>el.src='assets/covers/'+tr.id+'.webp');
 $$('.song').forEach(el=>el.textContent=tr.title);
 $('#bpm').textContent=tr.bpm+' BPM';$('#count').textContent=two(song+1)+' / '+tracks.length;
 select.value=song;
 const path=tr.wave.map((h,k)=>'M'+(k*4)+' '+((100-h)/2)+'h2.65v'+h+'h-2.65Z').join('');
 $$('.wave path').forEach(el=>el.setAttribute('d',path));
 updateAudioUI();progress();
 if(play)playAudio();
}
$$('.toggle').forEach(btn=>btn.onclick=toggle);
$('#prev').onclick=()=>chooseTrack(song-1,true);
$('#nextTrack').onclick=()=>chooseTrack(song+1,true);
audio.onplay=audio.onpause=updateAudioUI;
audio.ontimeupdate=progress;
audio.onended=()=>{audio.currentTime=0;updateAudioUI()};

// Six shared columns with fixed Sky and Earth key positions.
const lanes=$('#lanes'), x=k=>80+k*84, sky=57, earth=353;
let grid='<rect width="580" height="410" fill="#0d1b34" opacity=".81"/>';
for(let k=0;k<6;k++){
 grid+='<rect x="'+(x(k)-40)+'" y="57" width="80" height="296" fill="#a7d7ff" opacity="'+(k%2?.07:.12)+'"/>';
 for(const upper of [true,false]){
  const color=upper?'#ffdaca':'#b9eaff',y=upper?sky:earth;
  grid+='<text x="'+x(k)+'" y="'+(y+(upper?-16:32))+'" text-anchor="middle" font-size="21" fill="'+color+'">'+(upper?'WERUIO':'SDFJKL')[k]+'</text><path d="M'+(x(k)-40)+' '+y+'h80" stroke="'+color+'" stroke-width="2"/>';
 }
}
lanes.innerHTML=grid+'<g id="notes"></g>';
const notes=$('#notes');
const glint=(cx,y,upper)=>'<image href="assets/glint_'+(upper?'sky':'earth')+'.png" x="'+(cx-36)+'" y="'+(y-8)+'" width="72" height="16"/>';
const beam=(a,b,c,d)=>'<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'" stroke="#a1fae8" stroke-opacity=".64" stroke-width="13" stroke-linecap="round"/>';
let phase=0,previous=0,visible=false,frame;
function drawDemo(p){
 let s='';
 if(mode===0){
  [1,4,2,5,0,3].forEach((lane,i)=>{
   const q=(p+i/6)%1,up=i%2===0;
   s+=glint(x(lane),up?earth-296*q:sky+296*q,up);
  });
 }else if(mode===1){
  const head=sky+536*p, turn=head-117, tail=turn-118;
  if(turn<earth&&head>sky)s+=beam(x(1),Math.max(sky,turn),x(1),Math.min(head,earth));
  if(turn>=sky&&turn<=earth)s+=beam(x(1),turn,x(4),turn)+'<image href="assets/ray_mint_target.png" x="'+(x(4)-20)+'" y="'+(turn-20)+'" width="40" height="40"/>';
  if(turn>=sky&&tail<earth)s+=beam(x(4),Math.max(tail,sky),x(4),Math.min(earth,turn));
  if(tail>=sky&&tail<=earth)s+='<path d="M388 '+tail+'h56m-56 6h56" stroke="#defefa" stroke-width="3"/>';
  if(tail<earth)s+='<image href="assets/ray_mint_origin.png" x="'+(x(turn>earth?4:1)-30)+'" y="'+(Math.min(head,earth)-18)+'" width="60" height="37"/>';
 }else{
  for(const [a,b] of [[1,4],[4,1]]){
   const q=Math.max(0,Math.min(1,(sky+296*p-104)/154)),v=q*q*(3-2*q);
   s+='<path d="M'+x(a)+' 57V104C'+x(a)+' 155.33 '+x(b)+' 206.67 '+x(b)+' 258V353" stroke="#c0e6ff" opacity=".58" stroke-width="2"/>';
   s+=glint(x(a)+(x(b)-x(a))*v,sky+296*p,false);
  }
 }
 notes.innerHTML=s;
}
function animate(now){
 if(previous&&now-previous<33){frame=requestAnimationFrame(animate);return}
 phase=(phase+Math.min(60,now-(previous||now))/(mode===1?3950:2700))%1;
 previous=now; drawDemo(phase); frame=requestAnimationFrame(animate);
}
function run(){
 cancelAnimationFrame(frame);previous=0;
 if(visible&&!frozen)frame=requestAnimationFrame(animate);
}
$('#motion').onclick=()=>{frozen=!frozen;$('#motion').textContent=t(frozen?'resumeDemo':'pauseDemo');run()};
const modes=$$('.modes button');
function pickMode(i){
 mode=i;phase=[.13,.49,.36][i];drawDemo(phase);
 modes.forEach((el,k)=>el.setAttribute('aria-pressed',String(k===i)));
 $('#detail').textContent=t('details')[i];
}
modes.forEach((el,i)=>el.onclick=()=>pickMode(i));
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;run()}).observe(lanes);
chooseTrack(0,false,false);
pickMode(0);
setLanguage();
locate();
const lazyChapter=new IntersectionObserver(([entry])=>{
 if(entry.isIntersecting){chooseChapter(chapter);lazyChapter.disconnect()}
},{rootMargin:'500px'});
lazyChapter.observe($('#chapters'));

