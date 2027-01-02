'use strict';
const chapters=[
 {name:'Incidence',scene:'incidence.webp',tracks:[
  {title:'After Gravity',levels:['IC','RF','RT']},
  {title:'Glass Prayer',levels:['IC','RF','RT','DS']},
  {title:'Crystal Silence',levels:['IC','RF','RT','AB']},
  {title:'Ultraviolet Dusk',levels:['IC','RF','RT','DS']}
 ]},
 {name:'Reflection',scene:'reflection.webp',tracks:[
  {title:'Iron Sun',levels:['IC','RF','RT']},
  {title:'Infinite Patch',levels:['IC','RF','RT','DS']},
  {title:'Deepfake Memory',levels:['IC','RF','RT','AB']},
  {title:'Fractured Owl',levels:['IC','RF','RT','DS','AB']}
 ]},
 {name:'Refraction',scene:'refraction.webp',tracks:[
  {title:'Alpha Dance',levels:['IC','RF','RT','DS']},
  {title:'Zero Theorem',levels:['IC','RF','RT','AB']},
  {title:'Asymptotic Ray',levels:['IC','RF','RT','DS']},
  {title:'Omega Confession',levels:['IC','RF','RT','DS','AB']}
 ]},
 {name:'Eden',scene:'eden.webp',tracks:[
  {title:'Locked Heaven',levels:['IC','RF','RT','DS']},
  {title:'Fluff Haze',levels:['IC','RF','RT','DS']},
  {title:'Vanishing God',levels:['IC','RF','RT','DS']},
  {title:'Offline Eden',levels:['IC','RF','RT','DS','AB']}
 ]},
 {name:'Recollection',scene:'twilight-relics.jpg',tracks:[
  {title:'Twilight Relics',levels:['IC','RF','RT','DS']},
  {title:'Burst Layer',levels:['IC','RF','RT','DS']},
  {title:'Unknown Implosion',levels:['IC','RF','RT','DS']},
  {title:'Pulse Deformation',levels:['IC','RF','RT','DS','AB']}
 ]},
 {name:'Upstream',scene:'sourceless-signal.jpg',tracks:[
  {title:'Sourceless Signal',levels:['IC','RF','RT','DS']},
  {title:'Memory Architecture',levels:['IC','RF','RT','DS']},
  {title:'Hollow Aria',levels:['IC','RF','RT','DS']},
  {title:'Critical Cascade',levels:['IC','RF','RT','DS']}
 ]},
 {name:'Residual Spring',scene:'lilac-inertia.jpg',tracks:[
  {title:'Lilac Inertia',levels:['IC','RF','RT','DS']},
  {title:'Monochrome Reverie',levels:['IC','RF','RT','DS']},
  {title:'Yesterday,Unrendered',levels:['IC','RF','RT','DS','AB']},
  {title:'Cynical Alloy',levels:['IC','RF','RT','DS']}
 ]},
 {name:'Seeking the Whale',scene:'inverted-night.jpg',tracks:[
  {title:'Inverted Night',levels:['IC','RF','RT','DS']},
  {title:'Fragile Mirage',levels:['IC','RF','RT','DS']},
  {title:'Heresy Laser',levels:['IC','RF','RT','DS']},
  {title:'Absolute Exception',levels:['IC','RF','RT','DS']}
 ]},
 {name:'Legacy I',scene:'mere-fancy.jpg',tracks:[
  {title:'Mere Fancy',artist:'LeaF',levels:['IC','RF','RT','DS','AB']},
  {title:'Poison AND÷OR Affection',artist:'LeaF',levels:['IC','RF','RT','DS','AB']},
  {title:'Evanescent',artist:'LeaF',levels:['IC','RF','RT','DS','AB']},
  {title:'Exclusive Utopia',artist:'LeaF',levels:['IC','RF','RT','DS','AB']},
  {title:'ATHAZA',artist:'Camellia',levels:['IC','RF','RT','DS','AB']},
  {title:'Flamewall',artist:'Camellia',levels:['IC','RF','RT','DS','AB']},
  {title:'+ERABY+E CONNEC+10N',artist:'Camellia',levels:['IC','RF','RT','DS','AB']}
 ]},
 {name:'Refraya Single',scene:'cold-bloom.jpg',tracks:[
  {title:'Analog Ghost',levels:['IC','RF','RT','AB']},
  {title:'Starry Obsidian',levels:['IC','RF','RT','DS']},
  {title:'Cold Bloom',levels:['IC','RF','RT','DS']}
 ]}
];
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const words = {
 zh: {
  page:'Refraya · 折光之律 — 官方网站', summary:'Refraya · 折光之律，天地双向 12K 键盘音游。免费下载 Windows x64 版，体验五章主线、四条支线与 Refraya Single，共 42 首曲目和 178 张谱面。',
  skip:'前往游戏介绍', navigation:'主导航', home:'首页', gameplay:'玩法', chapters:'章节', release:'下载', menu:'导航菜单',
  tag:'天地双向 12K 键盘音游', watch:'查看玩法演示', download:'免费下载',
  prevScene:'上一幅场景', nextScene:'下一幅场景',
  how:'六列，天地双向', intro:'在 Refraya 中，六列轨道各有两个方向。暖色音符向上飞往天线，蓝色音符向下落向地线。两排按键独立操作，同一列也能同时奏响两个声部。',
  mechanics:'音符机制', keys:'默认键位 · 示意动画', pauseDemo:'暂停演示', resumeDemo:'播放演示',
  details:[
   '音符到线时，轻按对应的键。看清它前进的方向，同列的天键与地键可以交替，也可以一起按下。',
   '按住 Ray 的起点，沿光带看向下一个空心折射节点。提前按住目标键，等节点交接后再松开原键。持续到双横线尾端到达判定线。',
   '在部分 DS、AB 谱面中，Glint 会沿弧线交换轨道。判定线和键位始终固定，跟随光迹，在最终落点按键。'
  ],
  catalog:'章节与曲目', c0:'入射',c1:'反射',c2:'折射',c3:'伊甸',c4:'追忆',c5:'溯流',c6:'残春',c7:'寻鲸',c8:'Legacy I',c9:'单曲',
  artist:'曲师',
  state:'包含五章主线、四条支线与 Refraya Single，共 42 首曲目和 178 张谱面。可离线游玩，无需注册。',
  mirror:'Owl Verse 备用下载', mirrorHint:'中国大陆用户可尝试此镜像。',
  install:'完整解压 ZIP，打开 Refraya.exe 即可游玩。',
  credits:'制作署名',top:'返回顶部'
 },
 en:{
  page:'Refraya — Official Website',summary:'Download Refraya for Windows x64 for free. Play 178 charts across 42 tracks, including five main chapters, four side stories, and Refraya Single.',
  skip:'Skip to gameplay',navigation:'Main navigation',home:'Home',gameplay:'Gameplay',chapters:'Chapters',release:'Download',menu:'Navigation menu',
  tag:'A dual-direction 12-key rhythm game',watch:'Gameplay demo',download:'Free download',
  prevScene:'Previous scene',nextScene:'Next scene',
  how:'Six lanes, two directions',intro:'In Refraya, each lane carries two voices. Warm notes rise to the Sky line. Blue notes fall to the Earth line. Two independent rows of keys let you play both voices in the same lane at once.',
  mechanics:'Note mechanics',keys:'Default keys · Illustration',pauseDemo:'Pause demo',resumeDemo:'Play demo',
  details:[
   'Tap the matching key as a Glint reaches its line. Watch its direction. Sky and Earth notes in the same lane can alternate or land together.',
   'Hold the start of a Ray and look ahead to the hollow Refraction node. Hold the next key early, then release the first after the handoff. Keep holding until the double bar reaches the line.',
   'On selected DS and AB charts, Glints curve across lanes. The keys and judgment lines stay fixed. Follow the trail and play the key where the note lands.'
  ],
  catalog:'Chapters & tracks',c0:'Incidence',c1:'Reflection',c2:'Refraction',c3:'Eden',c4:'Recollection',c5:'Upstream',c6:'Residual Spring',c7:'Seeking the Whale',c8:'Legacy I',c9:'Singles',
  artist:'Artist',
  state:'Play 178 charts across 42 tracks, including five main chapters, four side stories, and Refraya Single. Works offline, no account required.',
  mirror:'Owl Verse mirror', mirrorHint:'Try this mirror if you’re in mainland China.',
  install:'Extract the entire ZIP, then open Refraya.exe to play.',
  credits:'Credits',top:'Back to top'
 }
};
let language='zh';
try{language=localStorage.getItem('refraya.language')==='en'?'en':'zh'}catch{}
const t=k=>words[language][k];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let mode=0, frozen=reduced.matches, chapter=0, scene=0;
const homeScenes=['hall.webp','reflection.webp','refraction.webp','eden.webp'];
const two=i=>String(i).padStart(2,'0');
function label(el,value){el.setAttribute('aria-label',value);el.title=value}
function setLanguage(){
 document.documentElement.lang=language==='zh'?'zh-CN':'en';
 document.title=t('page');
 $('meta[name="description"]').content=t('summary');
 $$('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
 $$('[data-label]').forEach(el=>label(el,t(el.dataset.label)));
 $('#lang span').textContent=language==='zh'?'EN':'中文';
 label($('#lang'),language==='zh'?'Switch to English':'切换至简体中文');
 $('#detail').textContent=t('details')[mode];
 $('#motion').textContent=t(frozen?'resumeDemo':'pauseDemo');
 if($('#tracks').children.length)chooseChapter(chapter);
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
  image=new Image(); image.alt='';image.dataset.scene=id; image.src=''+url; box.append(image);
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
 scene=(scene+delta+homeScenes.length)%homeScenes.length;
 changeScene(sceneBox,scene,homeScenes[scene]);
 $('#scene').textContent=two(scene+1);
 $('.carousel').style.setProperty('--scene',scene*100+'%');
}
$('#back').onclick=()=>gallery(-1);$('#forward').onclick=()=>gallery(1);
const chapterButtons=$$('.chapter-select button');
function chooseChapter(i){
 chapter=i;
 chapterButtons.forEach((btn,k)=>btn.setAttribute('aria-pressed',String(k===i)));
 const selected=chapters[i];
 changeScene($('#chapters .scenery'),i,selected.scene);
 $('#chapterName').textContent=selected.name;
 $('#tracks').innerHTML=selected.tracks.map((row,k)=>
  '<li><em>'+two(k+1)+'</em><span class="track-title"><b>'+row.title+'</b>'+
  (row.artist?'<small class="track-artist">'+t('artist')+' · '+row.artist+'</small>':'')+
  '</span><small class="track-levels">'+row.levels.join(' · ')+'</small></li>').join('');
}
chapterButtons.forEach((btn,i)=>btn.onclick=()=>chooseChapter(i));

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
const glint=(cx,y,upper)=>'<image href="glint_'+(upper?'sky':'earth')+'.png" x="'+(cx-36)+'" y="'+(y-8)+'" width="72" height="16"/>';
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
  if(turn>=sky&&turn<=earth)s+=beam(x(1),turn,x(4),turn)+'<image href="ray_mint_target.png" x="'+(x(4)-20)+'" y="'+(turn-20)+'" width="40" height="40"/>';
  if(turn>=sky&&tail<earth)s+=beam(x(4),Math.max(tail,sky),x(4),Math.min(earth,turn));
  if(tail>=sky&&tail<=earth)s+='<path d="M388 '+tail+'h56m-56 6h56" stroke="#defefa" stroke-width="3"/>';
  if(tail<earth)s+='<image href="ray_mint_origin.png" x="'+(x(turn>earth?4:1)-30)+'" y="'+(Math.min(head,earth)-18)+'" width="60" height="37"/>';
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

pickMode(0);
setLanguage();
locate();
const lazyChapter=new IntersectionObserver(([entry])=>{
 if(entry.isIntersecting){chooseChapter(chapter);lazyChapter.disconnect()}
},{rootMargin:'500px'});
lazyChapter.observe($('#chapters'));

