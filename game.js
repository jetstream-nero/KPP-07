'use strict';
const $=s=>document.querySelector(s);
const screenCtx=$('#scene').getContext('2d');
const layer=()=>Object.assign(document.createElement('canvas'),{width:800,height:450});
const outside=layer(), booth=layer();
let c=outside.getContext('2d');
const rand=n=>Math.random()*n, int=n=>Math.floor(rand(n));
function box(x,y,w,h,color){
  c.fillStyle=color;
  c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h));
}
function line(x,y,X,Y,color,w=1){
  const n=Math.max(Math.abs(X-x),Math.abs(Y-y),1);
  for(let i=0;i<=n;i++)box(x+(X-x)*i/n,y+(Y-y)*i/n,w,w,color);
}
function poly(color,...points){
  c.fillStyle=color;
  c.beginPath();
  for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
  c.fill();
}
function gradient(y,h,...colors){
  const g=c.createLinearGradient(0,y,0,y+h);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
  return g;
}
function glow(x,y,w,h,color){
  c.save();c.translate(x,y);c.scale(w,h);
  const g=c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,color);g.addColorStop(1,'transparent');
  box(-1,-1,2,2,g);c.restore();
}
function pine(x,y,h,color){
  box(x-h/100,y-h,h/48,h,color);
  for(let j=0;j<h*.9;j+=1+rand(3)){
    const width=(2+j*.21)*(.45+rand(.65));
    for(const d of [-1,1]){
      const a=y-h+j,b=width*(.32+rand(.5));
      line(x,a,x+d*width,a+b,color,2);
      for(let k=0;k<width;k+=2)box(x+k*d,a+k*b/width,2,1+rand(width*.38),color);
    }
  }
}
function landscape(){
  box(0,0,800,345,gradient(53,270,'#081822','#254552','#739394','#244047','#0c1a20'));
  glow(417,194,163,99,'#b9d8ca55');
  for(let l=0;l<4;l++){
    for(let i=0;i<95;i++){
      const x=rand(800),h=25+rand(54)+l*15+Math.abs(x-403)*(.18+l*.13);
      pine(x,226+l*7,h,['#43616a','#26434f','#162e38','#08181f'][l]);
    }
    for(let i=0;i<55;i++)glow(rand(800),206+rand(44),100,12+rand(30),'#a2cfcc20');
  }
  for(const x of [115,155,192,626,667,701])pine(x,265,185+int(145),'#061116');
  box(0,241,800,104,gradient(241,104,'#263d40','#0d2025','#040d12'));
  poly(gradient(240,110,'#546d70','#29444d','#0d1d25'),372,241,441,241,664,350,137,350);
  for(let i=0;i<6200;i++){
    const y=241+rand(110),x=rand(800);
    box(x,y,rand(2+(y-240)*.17),1,Math.random()<.57?'#010b1466':'#8cb7b61c');
  }
  // Chain link fence and guardhouse
  for(let i=0;i<2;i++){
    c.save();if(i){c.translate(800,0);c.scale(-1,1)}
    for(let x=48;x<354;x+=7){
      const h=(360-x)*.24+14;
      line(x,248,x+7,248-h,'#08161b66');
      line(x,248,x-7,248-h,'#08161b66');
    }
    line(60,162,352,232,'#0c191f',2);
    for(const x of [93,172,239,288,324,349])box(x,217-(349-x)*.24,3,36+(349-x)*.24,'#0b1518');
    c.restore();
  }
  box(553,181,160,79,'#101d21');
  for(let i=554;i<710;i+=5)box(i,181,2,78,'#081317');
  poly('#060f14',540,184,569,159,710,159,710,184);
  box(568,197,58,25,'#040c0e');
  for(let x=571;x<622;x+=13)box(x,200,11,18,gradient(200,18,'#734334','#301f1b'));
  box(595,141,2,23,'#0a1116');
  glow(596,141,20,20,'#ff38279c');box(594,140,4,3,'#ff8660');
  for(const [x,y,h] of [[648,60,205],[512,146,101],[464,189,56],[443,211,34]]){
    box(x,y,h*.037,h,'#091419');box(x-h*.1,y+7,h*.24,3,'#091419');
    for(let d of [-1,1]){
      const start=x+d*h*.08;
      box(start,y+3,3,5,'#091419');
      for(let j=0;j<h;j++)box(start-j*.65,y+3+j*.43+Math.sin(j/h*Math.PI)*h*.13,1,1,'#101d22');
    }
  }
  // Signal box
  box(526,231,20,42,'#0c1317');box(526,231,12,39,'#54342a');box(526,231,2,39,'#af6440');
  box(529,215,12,16,'#080e10');box(532,219,6,6,'#ff4930');
  glow(535,222,21,21,'#ff331982');
  for(let i=0;i<50;i++)box(533+rand(17),274+rand(50),rand(7),1,'#ef4e322e');
  // Sodium lamp and reflections
  glow(275,273,125,35,'#ef9b428c');
  for(let i=0;i<850;i++){
    const y=rand(83);
    box(283-y*.5+(rand(1)-.5)*(rand(91)+9),252+y,rand(13),1,Math.random()<.2?'#ffcd7366':'#ff9e332b');
  }
  box(218,108,8,165,'#091013');box(225,113,2,158,'#916743');
  line(220,108,243,92,'#091013',6);box(243,92,44,5,'#091013');
  line(224,129,257,96,'#13191a',2);
  box(213,241,17,34,'#0b1213');box(221,244,8,27,'#392b21');
  poly(gradient(103,173,'#ffcf8660','#ffc4731c','#ffbe6100'),273,103,299,103,389,276,184,276);
  glow(286,111,113,126,'#ffac4477');glow(286,110,52,48,'#ffbd50bf');
  box(273,96,26,5,'#372319');box(267,100,38,5,'#161714');box(272,105,28,4,'#fff2bb');
  for(let i=0;i<130;i++)box(240+rand(92),112+rand(140),1,1,'#ffdb854d');
}
function bolt(x,y){
  box(x-3,y-2,7,6,'#090908');box(x-2,y-2,5,4,'#625448');box(x-1,y-2,3,1,'#99836a');box(x-2,y,5,1,'#191817');
}
function interior(){
  c=booth.getContext('2d');
  for(let side=0;side<2;side++){
    c.save();if(side){c.translate(800,0);c.scale(-1,1)}
    box(0,0,105,360,'#16191a');
    for(let i=0;i<600;i++)box(rand(100),rand(340),rand(5),rand(21),'#0002');
    for(const [x,w,color] of [[61,44,'#080b0c'],[68,17,'#34302b'],[70,12,'#201e1c'],[88,6,'#574433'],[94,9,'#171514'],[102,2,'#766047'],[113,6,'#0c1314'],[118,2,'#574838']])box(x,45,w,300,color);
    for(const y of [83,190,306])bolt(76,y);
    box(18,122,40,90,'#08090a');box(20,120,36,87,'#302d26');
    for(let i=0;i<8;i++)box(24,132+i*7,28,4,'#080b0c');
    box(25,193,6,3,'#da5125');glow(28,194,16,14,'#fa4e1f55');
    box(34,207,6,133,'#090909');
    c.restore();
  }
  box(0,0,800,65,gradient(0,65,'#090b0d','#1b1b19','#0a0a09'));
  for(const [y,h,v] of [[49,2,'#39332c'],[51,5,'#12100e'],[56,2,'#584838'],[58,7,'#231e1a'],[65,4,'#0b0c0c'],[69,1,'#443933']])box(60,y,680,h,v);
  for(let x=76;x<740;x+=81)bolt(x,60);
  box(104,70,592,46,gradient(70,46,'#010405cc','transparent'));
  // Sliding metal document tray
  box(0,327,800,26,'#0a0c0e');box(100,328,600,3,'#665748');box(100,333,600,5,'#302922');
  box(296,315,208,36,'#080b0d');box(298,315,204,3,'#829092');
  poly('#575754',298,318,502,318,528,356,272,356);
  poly('#101313',305,319,495,319,515,352,285,352);
  poly(gradient(329,22,'#171c1e','#444442'),311,329,489,329,510,351,290,351);
  box(0,351,800,99,gradient(351,99,'#553624','#34221b','#1c1411'));
  glow(253,375,300,90,'#d58a393d');
  for(let i=0;i<5400;i++)box(rand(800),351+rand(100),rand(55),1,Math.random()<.54?'#100a071f':'#e89d6510');
  for(let y of [352,378,417]){box(0,y,800,2,'#100d0b');box(0,y+2,800,1,'#90604488')}
  box(271,351,258,8,'#121212');box(273,351,254,4,'#706455');box(274,351,252,1,'#ac9882');
  // Clipboard and pencil
  c.save();c.translate(630,369);c.rotate(-.16);
  box(0,0,118,92,'#161314');box(4,2,109,92,'#473528');box(11,7,95,85,'#958066');
  box(34,3,49,10,'#262424');box(36,4,45,3,'#79716a');
  for(let y=21;y<85;y+=8)box(16,y,84,1,'#504839');
  for(let x of [30,72])box(x,22,1,65,'#504839');
  for(let i=0;i<38;i++)box(33+rand(31),24+int(4)*8+rand(4),rand(8),1,'#29282b99');
  line(69,73,102,19,'#231511',6);line(69,72,102,18,'#aa582c',4);line(70,72,103,18,'#ecac58');
  c.restore();
}
landscape();interior();
c=screenCtx;
const grain=layer(), gc=grain.getContext('2d'), pixels=gc.createImageData(800,450);
for(let i=0;i<pixels.data.length;i+=4){
  const v=int(2)*255;
  pixels.data.set([v,v,v,int(23)],i);
}
gc.putImageData(pixels,0,0);
const drops=Array.from({length:165},()=>[rand(620),rand(300),130+rand(200)]);
function visitor(p,t){
  c.save();
  c.translate(400+Math.sin(p*22)*4,239+65*p+Math.sin(t*2)*1.5+Math.sin(p*44)*2);
  const s=.11+.89*p*p;
  c.scale(s*person.width,s*person.height);c.globalAlpha=Math.min(1,p*2);
  const body=new Path2D('M-122 132 L-108 4 Q-105 -27 -80 -35 L-39 -52 L-23 -72 L-24 -95 L22 -95 L27 -69 L44 -54 L89 -32 Q107 -25 110 9 L125 132Z');
  c.fillStyle='#04080b';c.strokeStyle='#627475';c.lineWidth=2;c.stroke(body);c.fill(body);
  poly('#151f24',-104,4,-94,-24,-45,-49,-20,-22,-55,-38,-84,-21);
  poly('#10191e',47,-48,85,-31,101,-14,62,-34,29,-18);
  c.beginPath();c.ellipse(0,-115,43,60,-.04,0,7);c.fillStyle='#020507';c.stroke();c.fill();
  for(const d of person.third?[-1,0,1]:[-1,1]){
    c.save();if(!d)c.translate(0,-29);
    const red=t*1000<flashUntil;
    if(red)glow(d*17,-112,36,29,'#ff0000');
    const eye=red?'#ff3421':person.eye;
    glow(d*17,-112,17,11,'#ede6b861');box(d*17-person.eyeWidth/2,-114,person.eyeWidth,3,eye);box(d*17-2,-115,5,5,eye);c.restore();
  }
  c.restore();
}
function render(t){
  c.drawImage(outside,0,0);
  glow(286,109,78,87,Math.sin(t*2.7)>.94 && Math.sin(t*41)>0?'#281a1266':'#ffb64552');
  for(let i=0;i<5;i++)glow(400+Math.sin(t*.12+i)*210,220+i*11,210,22,'#b3deda16');
  const angle=boom*1.41;
  for(const outline of [true,false])for(let i=0;i<180;i++){
    const x=526-i*Math.cos(angle),y=241-i*Math.sin(angle);
    if(outline)box(x-1,y-1,8,8,'#101819');
    else box(x,y,6,6,Math.floor(i/16)%2?'#b8bdb0':'#92372b');
  }
  if(boom>.8)box(532,219,6,6,'#76ffab');
  if(phantom>t*1000){
    poly('#060b0e',294,251,301,191,312,181,328,193,338,251);
    box(308,158,14,32,'#060b0e');box(310,169,3,2,'#e6f4ce');box(317,169,3,2,'#e6f4ce');
  }
  if(progress>0)visitor(progress,t);
  if(!silence)for(const [x,y,v] of drops){
    const Y=(y+t*v)%300+42;
    line(94+x-Y*.07,Y,93+x-Y*.07,Y+v/34,'#c7e9ef36');
  }
  const bottom=Math.round(67+shutter*266);
  if(shutter){
    c.save();if(breach)c.translate(int(7)-3,int(7)-3);
    for(let y=bottom-18;y>30;y-=18){
      box(100,y,600,18,gradient(y,18,'#59605f','#303537','#242626','#101315'));
      box(100,y+2,600,1,'#686a63');
      for(const x of [131,669])bolt(x,y+8);
    }
    box(100,bottom-7,600,9,'#0e1011');c.restore();
  }
  if((near||recoil)&&!shutter)atGlass(t*1000);
  c.drawImage(booth,0,0);
  c.globalAlpha=.55;c.drawImage(grain,-int(70),-int(50),875,510);c.globalAlpha=1;
}
// Uploaded clips play directly, including on file://. Short mechanical cues
// use in-memory PCM so AudioContext is only necessary for failed MP3s.
const audio=(()=>{
  const bank={},failed=new Set();
  let active=false,off=false,quiet=false,ctx,bus,drone;
  function add(id,url,volume,loop=false){
    const a=bank[id]=new Audio(url);
    a.preload='auto';a.loop=loop;a.volume=volume;
    a.onerror=()=>failed.add(id);
  }
  add('ambience','sounds/ambience.mp3',.38,true);
  add('scream','sounds/scream.mp3',1);
  add('knock','sounds/knock.mp3',.95);
  add('whisper','sounds/whisper.mp3',.8);
  function pcm(id,duration,volume,sample,loop=false){
    const rate=22050,n=Math.round(rate*duration),data=new ArrayBuffer(44+n*2);
    const v=new DataView(data);
    function word(i,x){v.setUint16(i,x,true)}
    function num(i,x){v.setUint32(i,x,true)}
    function tag(i,s){for(const ch of s)v.setUint8(i++,ch.charCodeAt(0))}
    tag(0,'RIFF');num(4,data.byteLength-8);tag(8,'WAVEfmt ');num(16,16);
    word(20,1);word(22,1);num(24,rate);num(28,rate*2);word(32,2);word(34,16);
    tag(36,'data');num(40,n*2);
    for(let i=0;i<n;i++)v.setInt16(44+i*2,26000*sample(i/rate,i/n),true);
    add(id,URL.createObjectURL(new Blob([data],{type:'audio/wav'})),volume,loop);
  }
  const tone=(f,t)=>Math.sin(2*Math.PI*f*t),noise=()=>Math.random()*2-1;
  for(const [id,f,d,level,hiss] of [
    ['step',73,.24,.21,.17],['paper',380,.25,.13,.98],['key',1420,.035,.075,.65],
    ['click',970,.06,.12,.4],['tick',1070,.06,.09,.21],['slide',106,.79,.19,.56],
    ['clang',141,.63,.36,.34],['shock',79,.43,.58,.72],['roof',119,.23,.11,.14]
  ])pcm(id,d,level,(t,p)=>((1-hiss)*tone(f,t)+hiss*noise())*Math.exp(-5*p));
  pcm('ring',1.45,.65,t=>t% .58<.34&&t<1.1?(tone(840,t)+tone(1060,t))*.45:0,true);
  pcm('motor',1,.32,t=>.5*tone(64,t)+.3*tone(122,t)+.18*noise(),true);
  pcm('breath',2,.065,(t,p)=>noise()*Math.sin(Math.PI*p)**2);
  function fallback(id){
    if(!window.AudioContext||!active||!['ambience','scream','knock','whisper'].includes(id))return;
    if(!ctx){ctx=new AudioContext();bus=ctx.createGain();bus.connect(ctx.destination)}
    ctx.resume();sync();
    if(id==='ambience'&&drone)return;
    const gain=ctx.createGain(),t=ctx.currentTime;
    gain.connect(bus);
    let src;
    if(id==='whisper'||id==='scream'){
      src=ctx.createBufferSource();
      src.buffer=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
      const samples=src.buffer.getChannelData(0);
      for(let i=0;i<samples.length;i++)samples[i]=noise()*Math.sin(i/3100);
    }else{
      src=ctx.createOscillator();src.frequency.value=id==='knock'?97:49;
    }
    src.connect(gain);src.start();
    if(id==='ambience'){drone=src;gain.gain.value=.045;return}
    const duration=id==='knock' ? .35 : 2;
    gain.gain.setValueAtTime(id==='whisper' ? .08 : .36,t);
    gain.gain.exponentialRampToValueAtTime(.0001,t+duration);src.stop(t+duration);
  }
  function sync(){
    const mute=off||quiet||!active;
    for(const a of Object.values(bank))a.muted=mute;
    if(bus)bus.gain.value=mute?0:1;
  }
  function play(id){
    if(!active)return;
    const a=bank[id];
    if(failed.has(id))return fallback(id);
    a.currentTime=0;
    a.play().catch(e=>{if(e.name!=='AbortError')fallback(id)});
  }
  function stop(id){bank[id].pause()}
  function silence(on){if(quiet!==on){quiet=on;sync()}}
  function end(){
    active=false;
    for(const a of Object.values(bank))a.pause();
    if(drone){drone.stop();drone=null}
    quiet=false;sync();
  }
  function start(){
    active=true;sync();
    for(const [id,a] of Object.entries(bank)){
      if(id==='ambience'||failed.has(id))continue;
      a.muted=true;
      a.play().catch(()=>{});a.pause();
    }
    sync();play('ambience');
  }
  return {start,end,silence,stop,play,mute:on=>{off=on;sync()},
    weight:on=>bank.ambience.volume=on ? .58 : .38,
    step:()=>play('step'),paper:()=>play('paper'),key:()=>play('key'),
    click:()=>play('click'),tick:()=>play('tick'),slide:()=>play('slide'),
    roof:()=>play('roof'),breathe:()=>play('breath'),whisper:()=>play('whisper'),
    knock:()=>play('knock'),attack:()=>play('knock'),clang:()=>play('clang'),
    alarm:()=>{silence(false);stop('ambience');play('scream')}
  };
})();
const call=$('#call'),gate=$('#gate'),sound=$('#sound'),dialog=$('section');
function icon(button,color,rects){
  const g=button.querySelector('canvas').getContext('2d');
  g.clearRect(0,0,20,18);g.fillStyle=color;
  for(const rect of rects)g.fillRect(...rect);
}
let muted=false;
function speaker(){
  icon(sound,'#d7cdb8',[[0,5,5,6],[4,3,3,10],[6,1,2,14],...(muted?
    [[10,5,2,2],[12,7,2,2],[14,9,2,2],[10,9,2,2],[14,5,2,2]]:
    [[10,5,2,6],[13,2,2,3],[15,5,2,6],[13,11,2,3]])]);
  sound.setAttribute('aria-label',muted?'Включить звук':'Выключить звук');
}
speaker();
sound.onclick=()=>{muted=!muted;audio.mute(muted);speaker()};
let shiftDate='2026-12-18';
const formatDate=date=>date.split('-').reverse().join('.');
document.querySelectorAll('.date').forEach(el=>el.textContent=formatDate(shiftDate));
const profiles=[
  ['Виктор','Охранник','Пришёл сменить напарника.',1.08,1.05],
  ['Вера','Врач','Иду в медпункт на дежурство.',.9,.98],
  ['Илья','Водитель','Забираю груз со склада.',1.16,.94],
  ['Анна','Инженер','Проверю датчики в цехе.',.87,1.04],
  ['Павел','Электрик','Меня вызвали чинить щиток.',1.02,1.1],
  ['Нина','Курьер','Везу документы начальнику смены.',.83,.93],
  ['Лев','Слесарь','Мне нужно заменить клапан.',1.18,1.07],
  ['Олег','Повар','Иду готовить завтрак для смены.',1.13,.91],
  ['Лидия','Лаборант','Мне поручили забрать пробы воды.',.96,1.03],
  ['Борис','Диспетчер','Принимаю смену на станции.',.94,1.09],
  ['Зоя','Кладовщик','Иду на склад принять поставку.',1.03,.96],
  ['Юрий','Механик','Нужно запустить резервный насос.',1,.99]
];
const pick=a=>a[int(a.length)];
const draw=a=>a.splice(int(a.length),1)[0];
let queue=[],person,boom=0;
const main=$('main'), lamps=document.querySelectorAll('.lamp');
let missing=new Set(),schedule=[],lastTick=0;
function switchUV(on){
  if(on&&deadline)repel();
  main.classList.toggle('uv',on);
  for(const lamp of lamps)lamp.setAttribute('aria-pressed',String(on));
}
for(const lamp of lamps)lamp.onclick=()=>{
  audio.click();
  switchUV(!main.classList.contains('uv'));
};
$('#poster').onclick=()=>{audio.paper();$('#wanted').showModal()};

function portrait(canvas,profile){
  const g=canvas.getContext('2d'),n=profiles.indexOf(profile);
  const rect=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
  const ink='#28241e',skin='#cdb999',shade='#85725b';
  rect(0,0,32,38,shade);
  for(let y=1;y<38;y+=3)rect(0,y,32,1,'#b09a78');
  rect(4,32,24,6,ink);rect(0,35,32,3,ink);
  rect(12,24,8,9,shade);
  const x=6+n%3;
  rect(x,7,32-2*x,17,skin);rect(x+2,24,28-2*x,4,skin);
  rect(x,8,3,16,shade);rect(x,4,32-2*x,5,ink);
  rect(x+2,2,28-2*x,3,ink);rect(x,8,4+n%7,3,ink);
  if(n%2)rect(24,7,3,22,ink);
  for(const dx of [10,18]){
    rect(dx,13,5,1,ink);rect(dx+1,15,2,2,ink);
    if(n%3===0)g.strokeRect(dx-.5,14.5,5,4);
  }
  rect(15,16,2,5,shade);rect(13,23,6,1,ink);
  if(n%4===0)rect(12,22,8,2,ink);
}
function prepareShift(){
  switchUV(false);
  const pool=profiles.slice(),list=$('#list');
  list.replaceChildren();missing.clear();
  const mini=$('#poster canvas').getContext('2d');
  mini.clearRect(0,0,42,23);
  mini.imageSmoothingEnabled=false;
  const count=night===3?3:2;
  for(let i=0;i<count;i++){
    const profile=draw(pool),[name,job,,width,height]=profile;
    missing.add(name);
    const row=document.createElement('article'),img=layer();
    img.width=32;img.height=38;portrait(img,profile);
    mini.drawImage(img,(3-count)*7+14*i,3,13,17);
    const label=document.createElement('div'),title=document.createElement('strong');
    title.textContent=name+' · '+job;
    label.append(title,'\nРост около '+Math.round(174*height)+' см, '+
      (width<.95?'узкие плечи':width>1.07?'широкие плечи':'среднее телосложение'));
    row.append(img,label);list.append(row);
  }
  lastTick=0;
  const types=[[],['blackout','radio'],['radio','blackout','blackout'],
    ['blackout','radio','blackout','blackout','radio','blackout']][night];
  schedule=types.map((type,i)=>({type,at:14000+i*174000/types.length+int(9000)}));
}
function endEvent(){
  main.classList.remove('blackout');
  for(const el of [$('#book'),$('#poster'),...lamps,sound])el.disabled=false;
  result.hidden=true;
}
function nightEvents(now){
  const elapsed=now-startTime,second=Math.floor(elapsed/1000);
  if(second>=180&&second<210&&second!==lastTick){
    lastTick=second;audio.tick(second);
  }
  if(state==='radio'||state==='blackout'){
    if(now-since>=4000){endEvent();enter('idle','Ожидание')}
    return;
  }
  if(charging||ringEnd||deadline||state!=='idle'||!schedule.length||elapsed<schedule[0].at||elapsed>205000||
     now<warningUntil||document.querySelector('dialog[open]'))return;
  const {type}=schedule.shift();
  enter(type,'Помехи');
  if(type==='radio'){
    audio.whisper();
    result.className='';
    result.textContent=pick(['Рация · …не открывай ему… я всё ещё в лесу…','Рация · …он взял мой пропуск… ты меня слышишь?..']);
    result.hidden=false;warningUntil=now+4000;
  }else{
    audio.click();main.classList.add('blackout');
    for(const el of [$('#book'),$('#poster'),...lamps,sound])el.disabled=true;
  }
}
function darkness(ms){
  const flicker=ms<430&&Math.sin(ms*.024)>0||ms>3770&&ms<3870;
  box(0,0,800,450,flicker?'#01030a88':'#01030af7');
  if(ms>1780&&ms<2230){
    glow(419,210,144,157,'#77979788');
    poly('#010406',370,328,380,172,402,149,406,111,426,111,430,149,452,172,467,328);
    c.beginPath();c.ellipse(416,105,19,32,0,0,7);c.fillStyle='#010406';c.fill();
    for(const x of [407,421])box(x,105,4,2,'#d7e8d0');
  }
}

function generate(){
  if(!queue.length){
    const people=profiles.slice(),legacy=['name','expiry','sector','stamp','speech','eyes'];
    const faults=['uv',...Array(10-2*night).fill(null)];
    if(night>=2)faults.push('interview');
    if(night===3)faults.push('interview');
    while(faults.length<profiles.length-missing.size)faults.push(draw(legacy));
    while(people.length){
      const profile=draw(people);
      queue.push([profile,missing.has(profile[0])?'missing':draw(faults)]);
    }
  }
  const [[name,job,purpose,width,height],fault]=queue.pop();
  const spoken=fault==='name'?pick(profiles.filter(p=>p[0]!==name&&!missing.has(p[0])))[0]:name;
  const message=fault==='speech'?pick(['Зачем иду? Не скажу.','На мне чужая кожа. '+purpose,'Я… не помню, как дышать. '+purpose]):purpose;
  const greeting=pick(['Доброй ночи. Я ','Здравствуйте. Меня зовут ','Вечер добрый. Я ']);
  return {interview:fault==='interview',marked:fault!=='uv',name,job,width,height,spoken,phrase:greeting+spoken+'. '+message,
    sector:pick(fault==='sector'?['Сектор А','Закрытый']:['Сектор Б','Общий']),
    expiry:pick(fault==='expiry'?['2026-12-17','2025-12-29']:[shiftDate,'2026-12-31','2027-01-03']),
    stamp:fault==='stamp'?pick(['АННУЛИРОВАНО','']):'ОДОБРЕНО',
    strange:fault==='speech',third:fault==='eyes',
    eye:pick(['#fff4c9','#cbecff','#d9ffc9']),eyeWidth:7+int(5)};
}
function violation(p){
  if(p.interview)return 'Нечеловеческий ответ';
  if(missing.has(p.name))return 'В ориентировке';
  if(!p.marked)return 'Нет водяного знака';
  if(p.name!==p.spoken)return 'Имя не совпадает';
  if(p.expiry<shiftDate)return 'Пропуск просрочен';
  if(!['Сектор Б','Общий'].includes(p.sector))return 'Запрещённый сектор';
  if(p.stamp!=='ОДОБРЕНО')return p.stamp?'Пропуск аннулирован':'Нет печати';
  if(p.strange)return 'Подозрительная речь';
  if(p.third)return 'Третий глаз';
  return '';
}
const allow=$('#allow'),card=$('#card'),result=$('output');
$('#book').onclick=()=>{audio.paper();$('#rules').showModal()};
card.onclick=()=>{
  audio.paper();
  $('#strip').classList.toggle('valid',person.marked);
  for(const field of ['name','job','sector','expiry','stamp']){
    $('#'+field).textContent=field==='expiry'?formatDate(person.expiry):person[field];
  }
  $('#stamp').classList.toggle('void',person.stamp!=='ОДОБРЕНО');
  $('#pass').showModal();
};
const cover=$('#cover'),ask=$('#ask'),reply=$('#reply');
const hour=35000;
const battery=$('#battery'),charge=$('#charge'),phone=$('#phone'),siege=$('#siege');
let energy=100,charging=false,lastPower=0,breach=0,nextHit=0,flash=0,deathReason='';
let ringAt=0,ringEnd=0,code='',instructions=[],callTypes=[],restrictions=[];
let silence=false,glassAt=0,falseAt=0,phantom=0,lure=false;
function setQuiet(value){
  silence=!!value;audio.silence(silence);main.classList.toggle('silent',silence);
}
function stopCharge(){
  if(!charging)return;
  charging=false;main.classList.remove('charging');audio.stop('motor');
}
function beginCharge(){
  if(charging||fatal||['intro','end','alarm','blackout'].includes(state))return;
  charging=true;main.classList.add('charging');audio.play('motor');
}
charge.onpointerdown=e=>{
  if(e.button!==0)return;
  charge.setPointerCapture(e.pointerId);beginCharge();
};
charge.onpointerup=charge.onpointercancel=charge.onlostpointercapture=stopCharge;
charge.onkeydown=e=>{if(['Space','Enter'].includes(e.code))beginCharge()};
charge.onkeyup=charge.onblur=stopCharge;
window.addEventListener('blur',stopCharge);
function hangup(){
  ringEnd=0;phone.classList.remove('ringing');audio.stop('ring');
  phone.setAttribute('aria-label','Телефон');main.append(phone);
}
function startEquipment(){
  energy=100;lastPower=performance.now();deathReason='';
  code=pick(['Иней','Янтарь','Кедр','Маяк','Полынь']);
  $('#word').textContent='Код штаба «'+code+'». Без него приказ ложный. Ответьте за 7 с, иначе придёт Наблюдатель.';
  instructions=[];restrictions=[];callTypes=[true,false];
  ringAt=lastPower+40000+int(20001);
  falseAt=lastPower+13000+int(13000);
  glassAt=flash=phantom=breach=0;lure=false;
  $('#messages').textContent='Вызовов ещё не было.';
  audio.start();
}
function stopEquipment(){
  main.classList.remove('glass');stopCharge();hangup();setQuiet(false);siege.hidden=true;breach=0;
  main.classList.remove('outage');
  for(const el of [charge,phone,$('#book'),$('#poster'),...lamps])el.disabled=false;
}
const orders=[
  ['Временно закрыт «Общий». Отказывайте всем с таким сектором.',p=>p.sector==='Общий'],
  ['Не принимайте пропуска, истекающие сегодня.',p=>p.expiry===shiftDate],
  ['Въезд водителей запрещён.',p=>p.job==='Водитель'],
  ['Курьеров не впускать.',p=>p.job==='Курьер'],
  ['Доступ для охраны приостановлен.',p=>p.job==='Охранник']
];
const traps=['Откройте проход в «Сектор А».','Принимайте пропуска без печати.','УФ-проверка отменена.','Пропавших сотрудников впускать без проверки.'];
phone.onclick=()=>{
  if($('#orders').open&&!ringEnd){$('#orders').close();return}
  stopCharge();
  if(ringEnd){
    hangup();audio.whisper();
    if(!callTypes.length)callTypes=[true,false];
    const valid=draw(callTypes);
    let text=pick(traps);
    if(valid){
      const order=pick(orders.filter(o=>!restrictions.includes(o)));
      restrictions.push(order);text='«'+code+'». '+order[0];
    }
    instructions.unshift($('time').textContent+' · '+text);
    $('#messages').textContent=instructions.join('\n\n');
  }
  closePapers();liftAt=performance.now();$('#orders').prepend(phone);$('#orders').showModal();
};
function calls(now){
  if(ringEnd&&now>=ringEnd){hangup();lure=true}
  if(!ringEnd&&now>=ringAt&&!breach&&!deadline&&!silence&&!['blackout','radio','closing','locked'].includes(state)){
    ringAt=now+40000+int(20001);ringEnd=now+7000;
    audio.play('ring');phone.classList.add('ringing');
  }
  if(ringEnd){
    const host=$('dialog[open]')||main;
    if(phone.parentNode!==host)host.append(phone);
    const label='Ответить · '+Math.ceil((ringEnd-now)/1000);
    if(phone.getAttribute('aria-label')!==label)phone.setAttribute('aria-label',label);
  }
}
function siegeStart(now){
  if(ringEnd){hangup();ringAt=now+6500}
  closePapers();stopCharge();siege.hidden=false;breach=now+5000;nextHit=now;
  $('#book').disabled=$('#poster').disabled=phone.disabled=true;
  enter('siege','Штурм');
}
$('#shock').onclick=()=>{
  if(!breach||energy<15||performance.now()>=breach)return;
  energy-=15;breach=0;siege.hidden=true;
  $('#book').disabled=$('#poster').disabled=phone.disabled=false;
  setQuiet(false);flash=performance.now();audio.play('shock');
  enter('closed','Закрыто');
};
function outage(){
  stopEquipment();closePapers();repel();switchUV(false);endEvent();
  fatal=true;impact=false;near=reading=recoil=progress=0;
  main.classList.add('outage');enter('outage','Нет питания');
  setQuiet(true);
}
function equipment(now){
  if(glassAt&&now-glassAt>=730){glassAt=0;main.classList.remove('glass')}
  if(state==='outage'){
    shutter=Math.max(0,shutter-(now-lastPower)/650);lastPower=now;
    if(now-since>=5000)startAlarm(false,'В будке закончилось питание.');
    return;
  }
  if(fatal||warnings>=3){
    if(fatal&&state==='leaving'&&now-since>=2900)setQuiet(true);
    return;
  }
  const dt=Math.max(0,now-lastPower)/1000;lastPower=now;
  energy=Math.min(100,Math.max(0,energy+dt*((charging?8:0)-(main.classList.contains('uv')?1.6:0)-shutter*1.1)));
  battery.textContent='Энергия: '+(energy<16?energy.toFixed(1):Math.floor(energy))+'%';
  battery.classList.toggle('low',energy<=25);
  if(!energy){outage();return}
  if(breach){
    if(now>=breach){shutter=0;startAlarm(false,'Существо выломало ставни.');return}
    $('#siege progress').value=breach-now;
    $('#shock').disabled=energy<15;
    if(now>=nextHit){audio.knock();nextHit=now+650}
  }
  calls(now);
  if(now>=falseAt&&['talking','checking','coming'].includes(state)){
    phantom=now+390;falseAt=now+15000+int(24000);
  }
  const dwell=reading?now-reading:0;
  setQuiet((deadline&&deadline-now<=2500)||(breach&&breach-now<=2500)||
    (dwell>=6300&&dwell<8800));
  if(dwell>=8800&&!glassAt&&!deadline){
    glassAt=now;main.classList.add('glass');audio.play('scream');audio.knock();
    closePapers();
  }
}

let startTime=0,passed=0,repelled=0,warnings=0,warningUntil=0;
let fatal=false,impact=false,flashUntil=0,answer='',answerTime=0;
const details={
  Виктор:'Сменяю Сергея на посту у северных ворот.',
  Вера:'Принимаю дежурство в третьем корпусе.',
  Илья:'Две палеты кабеля со склада № 4.',
  Анна:'В цехе № 2 барахлит датчик давления.',
  Павел:'На первом этаже выбило автомат.',
  Нина:'В конверте накладные на ночную поставку.',
  Лев:'Клапан течёт в дальней насосной.',
  Олег:'К шести нужна каша на сорок человек.',
  Лидия:'Беру пробы у старого водозабора.',
  Борис:'Смена в диспетчерской у путей.',
  Зоя:'К трём приедет машина с запчастями.',
  Юрий:'У основного насоса сгорел мотор.'
};
ask.onclick=()=>{
  if(state!=='checking'||answer)return;
  ask.disabled=true;
  const reaction=person.marked&&!missing.has(person.name)&&violation(person)?pick(['reverse','rage','flash']):'normal';
  answer=details[person.name];
  if(reaction==='reverse')answer=[...person.phrase].reverse().join('');
  if(reaction==='rage')answer='ОТКРОЙ ОКНО. СЕЙЧАС ЖЕ. Я ЗНАЮ, ЧТО ТЫ ТАМ.';
  answerTime=performance.now();
  if(reaction==='flash')flashUntil=answerTime+1000;
  reply.hidden=false;
  reply.textContent='…';
};
function decide(admit){
  const danger=!!violation(person);
  if(!danger&&restrictions.some(([,test])=>test(person))){
    if(admit)warn('Вы нарушили приказ штаба.');
    return;
  }
  if(admit){
    if(danger){fatal=true;repel()}
    else passed++;
  }else if(danger){
    repelled++;impact=true;
  }else{
    warn('Вы отказали сотруднику.');
  }
}
function warn(message){
    warnings++;
    result.textContent='Диспетчер · '+message+' ('+warnings+'/3).';
    result.className='error';result.hidden=false;warningUntil=performance.now()+4000;
}
function closePapers(){
  for(const el of document.querySelectorAll('dialog[open]'))el.close();
}
const saveKey='kpp07.completed.v1';
let completed=0,night=1,selected=1;
function storageWarning(){
  $('#save').textContent='Хранилище недоступно. Прогресс сохранится только до перезагрузки.';
}
try{
  const saved=Number(localStorage.getItem(saveKey));
  if([1,2,3].includes(saved))completed=saved;
}catch{storageWarning()}
const choices=[...document.querySelectorAll('#nights button')];
const missions=[
  'Первая смена · Сверяйте имена с ориентировками. Ищите SEC-07 под УФ-лампой.',
  'Подмена · Проверяйте цель визита даже с идеальным пропуском. Глаза в вентиляции? Включите УФ или закройте ставни за 6 секунд.',
  'Кошмар · Частые сбои света. Допрашивайте каждого. От Наблюдателя спасут УФ или ставни. У вас 6 секунд.'
];
function selectNight(n){
  selected=Math.min(3,completed+1,n);
  choices.forEach((b,i)=>{
    b.disabled=i>completed;
    b.setAttribute('aria-pressed',String(i+1===selected));
    b.textContent='Ночь '+(i+1)+(i<completed?' ✓':'');
  });
  $('#mission').textContent=missions[selected-1];
  if(state==='intro')$('#badge').textContent=(17+selected)+'.12.2026 · 00:00 — 06:00';
  else $('#start').textContent=selected===night?'Сыграть ещё раз':'Заступить на смену';
}
choices.forEach((b,i)=>b.onclick=()=>selectNight(i+1));
const full=$('#full');
full.onclick=async()=>{
  try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  }catch{full.title='Браузер запретил полный экран. Используйте кнопку плеера.'}
};
document.onfullscreenchange=()=>{
  full.title=document.fullscreenElement?'Выйти из полного экрана':'На весь экран';
  full.setAttribute('aria-label',full.title);
};
const watch=$('#watch');
let nextWatch=0,deadline=0,watchDeath=false,nextNoise=0,heavy=false;
let reading=0,near=0,recoil=0,illusion=null,nextVision=0;
function resetNight(){
  night=selected;
  shiftDate='2026-12-'+(17+night);
  document.querySelectorAll('.date').forEach(el=>el.textContent=formatDate(shiftDate));
  $('.shift').textContent='Ночь '+night+(night===3?' · Кошмар':'');
  $('#special').textContent=night===1?'Не задерживайтесь над бумагами. За стеклом кто-то есть.':
    'Уточняйте цель. Обратная речь, угрозы или красная вспышка глаз — отказ. Наблюдатель гасит лампу. Нажмите на глаза, включите УФ или закройте ставни за 6 секунд.';
  nextWatch=night===1?Infinity:performance.now()+(night===2?49000:24000)+int(15000);
  nextNoise=nextVision=performance.now()+106000+int(9000);
  watchDeath=heavy=false;
  reading=near=recoil=0;
}
function repel(){
  watch.hidden=true;deadline=0;
  nextWatch=performance.now()+(night===3?30000:55000)+int(15000);
}
watch.onclick=()=>{audio.click();switchUV(true)};
document.addEventListener('pointermove',e=>{
  if(!deadline)return;
  watch.style.setProperty('--x',(e.clientX/innerWidth-1)*90+'%');
  watch.style.setProperty('--y',(e.clientY/innerHeight-.25)*36+'%');
});
function restoreText(){
  if(illusion){
    illusion.el.textContent=illusion.text;
    illusion.paper.classList.remove('haunt');
    illusion=null;
  }
}
function stopReading(){
  restoreText();
  if(near>=1&&state!=='alarm'&&state!=='end'){
    if(!glassAt)audio.knock();recoil=performance.now();
  }
  reading=near=0;
  main.append(watch);
}
for(const paper of document.querySelectorAll('dialog:not(#cover)')){
  paper.addEventListener('close',stopReading);
}
function startAlarm(observer,reason=''){
  deathReason=reason;stopEquipment();endEvent();
  watchDeath=observer;fatal=true;
  repel();near=reading=recoil=0;
  restoreText();closePapers();switchUV(false);
  main.classList.add('alarm');audio.alarm();enter('alarm','Тревога');
  gate.disabled=true;
}
function pressure(now){
  const paper=$('dialog[open]');
  const open=['idle','coming','talking','checking'].includes(state);
  if(deadline&&now>=deadline){startAlarm(true);return}
  if(!deadline&&!ringEnd&&!silence&&!glassAt&&(lure||now>=nextWatch)&&open&&(lure||now-startTime<6*hour-6500)){
    lure=false;
    deadline=now+6000;switchUV(false);
    watch.hidden=false;audio.roof();
  }
  if(deadline&&watch.parentNode!==(paper||main))(paper||main).append(watch);
  if(open&&paper&&['pass','rules'].includes(paper.id)){
    if(!reading&&!glassAt)reading=now;
    if(reading)near=Math.min(1,Math.max(0,(now-reading-6300)/2500));
  }
  if(now-startTime<3*hour)return;
  if(!heavy){audio.weight(true);heavy=true}
  if(now>=nextNoise){
    if(int(2))audio.breathe();else audio.roof();
    nextNoise=now+12000+int(18000);
  }
  if(illusion&&now>illusion.until)restoreText();
  if(reading&&paper&&now>nextVision&&!illusion){
    const el=paper.id==='pass'?$('#name'):$('#rules li');
    illusion={paper,el,text:el.textContent,until:now+370};
    el.textContent=paper.id==='pass'?'ОН СМОТРИТ':'НЕ ВПУСКАЙ ЕГО';
    paper.classList.add('haunt');
    nextVision=now+18000+int(18000);
  }
}
function atGlass(now){
  const a=near||Math.max(0,1-Math.max(0,now-recoil-360)/490);
  if(!a||(!near&&!recoil))return;
  c.save();c.globalAlpha=a;
  c.translate(400,190);c.scale(.35+1.6*a,.35+1.6*a);
  c.beginPath();c.ellipse(0,12,124,153,0,0,7);c.fillStyle='#020306';c.fill();
  for(const d of [-1,1]){
    glow(d*54,-10,42,36,'#cfffff77');
    c.beginPath();c.ellipse(d*54,-10,19,3+13*a,0,0,7);c.fillStyle='#e2eddb';c.fill();
    box(d*54-4,-16,8,13,'#040404');
  }
  c.restore();
}

function finish(end){
  repel();restoreText();near=reading=recoil=0;audio.weight(false);
  if(end==='win'){
    completed=Math.max(completed,night);
    try{localStorage.setItem(saveKey,String(completed))}catch{storageWarning()}
  }
  stopEquipment();audio.end();endEvent();switchUV(false);
  closePapers();
  $('main').classList.remove('alarm');
  result.hidden=true;
  enter('end','Конец смены');
  cover.dataset.end=end;
  $('#badge').textContent='Ночь '+night+' · '+$('time').textContent;
  $('#headline').textContent={win:night===3?'Вы выжили':'Смена сдана',death:'Вы погибли',fired:'Вы уволены'}[end];
  $('#brief').textContent={
    win:'Рассвело. Сменщик уже у ворот.',
    death:deathReason?deathReason:watchDeath?'Наблюдатель проник через вентиляцию.':'Вы впустили существо в Сектор Б.',
    fired:'Диспетчер отключил вашу рацию. Три нарушения протокола.'
  }[end]+'\nПропущено сотрудников — '+passed+'\nОтбито аномалий — '+repelled+'\nПредупреждений — '+warnings;
  $('#start').textContent='Сыграть ещё раз';
  selectNight(end==='win'?night+1:night);
  cover.append($('#tools'));
  cover.showModal();
}
cover.oncancel=e=>e.preventDefault();
$('#start').onclick=()=>{
  cover.close();
  $('header').append($('#tools'));
  stampAt=liftAt=-5000;resetNight();prepareShift();startEquipment();
  startTime=performance.now();
  passed=repelled=warnings=warningUntil=flashUntil=progress=boom=shutter=0;
  fatal=impact=false;queue=[];person=null;answer='';
  $('time').textContent='00:00';
  enter('idle','Ожидание');
};
function tick(now){
  if(state==='intro'||state==='end')return;
  equipment(now);
  if(!fatal&&warnings<3){
    pressure(now);
    if(!fatal)nightEvents(now);
    if(state==='idle'&&now-since>arrival&&!$('dialog[open]'))call.onclick();
  }
  if(now>=warningUntil)result.hidden=true;
  const minutes=Math.min(360,Math.floor(Math.max(0,now-startTime)*60/hour));
  const clock=[Math.floor(minutes/60),minutes%60].map(n=>String(n).padStart(2,'0')).join(':');
  if($('time').textContent!==clock)$('time').textContent=clock;
  // A consequence already triggered takes priority over dawn.
  if(minutes===360&&!fatal&&warnings<3&&!impact&&!breach&&!deadline)finish('win');
}
// Fixed, grainy monochrome portrait. Irregular sockets and a stretched jaw.
function portraitOfIntruder(){
  const face=layer(),g=face.getContext('2d');
  const pixels=g.createImageData(800,450);
  for(let y=0;y<450;y++)for(let x=0;x<800;x++){
    const u=(x-400)/210,v=(y-203)/212;
    const a=Math.abs(u),r=u*u*(1+.28*v)+v*v*.53;
    const pit=Math.hypot((a-.47)*3.1,(v+.24+.11*u)*4.7);
    const mouth=Math.hypot(u*1.72,(v-.80+.65*u*u)*2.65);
    let value=158-144*r+29*Math.sin(u*11+v)-25*u;
    value+=55*Math.exp(-((a*6)**2+v*v*6));
    value-=150*Math.exp(-(pit**4)*.62);
    value-=86*Math.exp(-((a-.16)**2*150+(v-.16)**2*68));
    value-=110*Math.exp(-((a-.33+v*.18)**2*54+(v-.22)**2*18));
    if(pit<.55)value=217-pit*75;
    if(pit<.27)value=2;
    if(mouth<1.17)value*=Math.max(.02,(mouth-.94)*3);
    if(mouth<.97&&a<.52){
      const tooth=Math.abs((a*11)%1-.5);
      if(tooth<.46&&mouth>.56+.36*tooth+.08*Math.sin(61*u))value=165*mouth-tooth*106;
    }
    value+=rand(35)-20+8*Math.sin(y*2.7)+7*Math.cos(x*.57+v*7);
    const i=(y*800+x)*4;
    pixels.data[i]=value*1.28;pixels.data[i+1]=value*.82;pixels.data[i+2]=value*.75;pixels.data[i+3]=255;
  }
  g.putImageData(pixels,0,0);return face;
}
const intruder=portraitOfIntruder();
function scare(ms){
  if(ms>=1420){
    box(0,0,800,450,'black');
    const k=Math.max(0,1-(ms-1420)/360);
    if(k>0){
      const h=2+448*k**12,w=800*Math.min(1,k*2);
      box(400-w/2,225-h/2,w,h,'#cad7cf');glow(400,225,w*.7,15,'#edffff');
    }
    return;
  }
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const zoom=1+Math.min(.6,ms/315);
  c.save();
  c.translate(400+int(10)-5,220+int(16)-8);c.scale(zoom,zoom);
  c.drawImage(intruder,-400,-207);
  c.restore();
  if(!reduced&&ms<110)box(0,0,800,450,ms<52?'#fff':'#ff0811b5');
  if(ms>400&&ms<535&&!reduced){
    c.globalCompositeOperation='difference';box(0,0,800,450,'white');c.globalCompositeOperation='source-over';
  }
  for(let i=0;i<16;i++){
    const y=int(430);
    c.drawImage(c.canvas,0,y,800,3+i,int(90)-45,y,800,3+i);
  }
}
allow.onclick=()=>{
  if(state!=='checking')return;
  stampAt=performance.now();audio.paper();
  decide(true);
  enter('leaving','Проход');
};
let arrival=2500,state='intro',since=0,progress=0,shutter=0,phrase='',typed=0,steps=0;
function enter(next,label){
  if(next==='idle')arrival=2000+int(1001);
  state=next;since=performance.now();
  $('#status').textContent=label;
  call.disabled=state!=='idle';
  gate.disabled=['outage','siege','blackout','radio','leaving','closing','opening','locked'].includes(state);
  gate.setAttribute('aria-label',state==='closed'?'Открыть ставни':'Закрыть ставни');
  dialog.hidden=!['talking','checking'].includes(state);
  ask.disabled=state!=='checking'||!!answer;
  card.hidden=allow.disabled=state!=='checking';
  shock.disabled=state!=='siege'||energy<15;
}
call.onclick=()=>{
  steps=typed=0;answer='';reply.hidden=true;flashUntil=0;
  reply.textContent='';
  person=generate();phrase=person.phrase;
  $('#speech').textContent='';
  enter('coming','Шаги');
};
gate.onclick=()=>{
  if(deadline)repel();
  if(['coming','talking','checking'].includes(state))decide(false);
  audio.slide();
  if(state==='closed')enter('opening','Открытие');
  else enter('closing','Закрытие');
};
selectNight(completed+1);
cover.append($('#tools'));
cover.showModal();
function frame(now){
  tick(now);
  const elapsed=Math.max(0,now-since);
  if(state==='coming'){
    progress=Math.min(1,elapsed/(4200-night*600));
    if(steps<7 && elapsed>=steps*(4200-night*600)/7){audio.step(progress);steps++}
    if(progress===1)enter('talking','Посетитель');
  }else if(state==='talking'){
    const count=Math.min(phrase.length,Math.floor(elapsed/48));
    if(count>typed){
      typed=count;$('#speech').textContent=phrase.slice(0,count);
      if(phrase[count-1]!==' ')audio.key();
    }
    if(typed===phrase.length)enter('checking','Проверка');
  }else if(state==='checking'&&answer){
    const text=answer.slice(0,Math.max(0,Math.floor((now-answerTime)/35)));
    if(text&&text!==reply.textContent){reply.textContent=text;audio.key()}
  }else if(state==='leaving'){
    boom=Math.min(1,elapsed/800,Math.max(0,(3000-elapsed)/800));
    progress=Math.max(0,1-elapsed/2200);
    if(!fatal&&elapsed>=3000){if(warnings>=3)finish('fired');else enter('idle','Ожидание')}
    if(fatal&&elapsed>=5400){
      startAlarm(false);
    }
  }else if(state==='alarm'){
    if(elapsed>=2800)finish('death');
  }else if(state==='closing'){
    shutter=Math.min(1,elapsed/830)**1.5;
    if(shutter===1){progress=0;audio.clang();enter('locked','Закрыто')}
  }else if(state==='locked'){
    if(impact&&elapsed>=260){
      audio.attack();impact=false;
      if(Math.random()<.5)siegeStart(now);
    }
    if(state==='locked'&&elapsed>=1000){
      if(warnings===3)finish('fired');
      else enter('closed','Закрыто');
    }
  }
  else if(state==='opening'){
    shutter=Math.max(0,1-elapsed/850);
    if(!shutter)enter('idle','Ожидание');
  }
  render(now/1000);
  drawDevices(now);
  if(state==='blackout')darkness(now-since);
  if(phantom>now)box(0,0,800,450,phantom-now>270?'#03060899':'#33151525');
  if(flash&&now-flash<170)box(0,0,800,450,'#b4eaffca');
  if(state==='outage')box(0,0,800,450,'#000000fa');
  else if(glassAt&&now-glassAt<730&&state!=='end'&&state!=='alarm')scare(now-glassAt);
  if(state==='alarm')scare(Math.max(0,now-since));
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// Device canvases use the same low-resolution drawing primitives as the booth.
const shock=$('#shock'), hint=$('#hint');
let stampAt=-5000,liftAt=-5000,lid=0;
const sprites=new Map();
const black='#090c0c',brass='#d5b986';
function plate(x,y,w,h,top='#655e4c',bottom='#282821'){
  box(x,y,w,h,black);
  box(x+2,y+2,w-4,h-6,gradient(y,h,top,bottom));
  box(x+3,y+2,w-6,1,'#ffffff4d');
  box(x+2,y+3,1,h-7,'#ffffff24');
  box(x+w-4,y+3,2,h-7,'#0005');
}
function printLabel(x,y,text,color=brass,size=10){
  c.font='bold '+size+'px monospace';c.textAlign='center';
  c.fillStyle=color;c.fillText(text,x,y);
}
function disc(x,y,r,color){
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
}
function cable(x,y,a,b,d,e,width,color){
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a,b,d,e);
  c.lineWidth=width;c.strokeStyle=color;c.stroke();
}
function metalPanel(w,h){
  plate(2,2,w-4,h-4,'#615f52','#222624');
  box(7,7,w-14,h-16,'#11181766');
  for(const x of [10,w-10])for(const y of [10,h-13])bolt(x,y);
  for(let i=0;i<38;i++)box(6+(i*31)%(w-14),5+(i*13)%(h-17),i%4+1,1,'#f3d9ac20');
}
function drawPanel(){
  metalPanel(90,125);
  plate(13,13,64,41,'#ead3a0','#998766');
  for(let i=-5;i<=5;i++){
    const a=i*.185;
    line(45+Math.sin(a)*24,47-Math.cos(a)*24,45+Math.sin(a)*29,47-Math.cos(a)*29,i<-3?'#963a1d':'#35291e');
  }
  const theta=(energy-50)*.0185;
  line(45,46,45+26*Math.sin(theta),46-26*Math.cos(theta),'#942215',2);
  disc(45,46,3,black);
  box(19,54,52,15,black);
  printLabel(45,66,Math.floor(energy)+'%',energy>25?'#aaf4b4':'#ff7052',13);
  plate(21,72,48,38,'#181515','#3c3b32');
  const dy=charging?16:0;
  for(const x of [29,56])box(x,79,5,21,'#b1a184');
  plate(15,73+dy,60,19,charging?'#89b062':'#bd8038','#4b321d');
  for(let i=0;i<3;i++)box(22,78+dy+i*3,45,1,'#271e16');
  printLabel(45,116,'ЗАРЯД',charging?'#a4ff99':brass);
}
function drawGate(){
  metalPanel(80,136);
  printLabel(40,19,'СТАВНИ');
  plate(23,26,34,91,'#181b17','#31332b');
  box(33,30,14,80,black);
  for(let i=0;i<9;i++)box(15,33+i*9,6,2,'#b6a37b');
  disc(40,70,12,'#665c4a');disc(40,70,8,black);
  const y=29+shutter*78;
  for(const [x,w,v] of [[34,13,'#211d19'],[36,9,'#817761'],[37,3,'#d6b98a']])line(x,68,x,y,v,w);
  plate(4,y-10,72,26,'#edbb44','#975522');
  for(let x=8;x<64;x+=15)poly('#141311',x,y+11,x+7,y-8,x+14,y-8,x+7,y+11);
  box(7,y-8,66,2,'#fff5');box(7,y+9,66,3,'#0005');
  for(const x of [5,69])box(x,y-9,6,22,'#171613');
  box(31,120,18,4,shutter>.95?'#ff8b45':'#75c398');
}
function drawShock(t){
  metalPanel(80,110);
  const live=breach&&energy>=15;
  printLabel(40,18,'РАЗРЯД',live?'#fff':brass,11);
  disc(40,54,27,'#131413');disc(40,54,24,'#827767');disc(40,54,22,black);
  disc(40,54,19,'#570e0c');disc(40,51,17,live?'#ff351b':'#9e271e');
  if(live)glow(40,51,41,43,'rgba(255,60,24,'+(.6+.25*Math.sin(t/70))+')');
  poly('#ffda86',42,38,32,54,39,54,36,64,48,48,41,48);
  box(19,84,42,15,black);printLabel(40,96,'−15%',energy>=15?'#ff926b':'#96615c',12);
  lid+=((breach?1:0)-lid)*.24;
  c.save();c.translate(40,25);c.scale(1,1-1.28*lid);
  box(-28,0,56,56,'#9ccde232');c.strokeStyle='#c6e7ea83';c.lineWidth=2;c.strokeRect(-28,1,56,54);
  poly('#d4f8ff45',-27,19,-13,1,1,1,-27,37);poly('#fff3',4,54,27,19,27,25,10,54);
  c.restore();plate(16,21,48,9);
}
function drawIntercom(t){
  plate(3,62,164,64,'#69604b','#29271f');
  plate(10,44,150,33,'#434337','#25251e');
  for(let x=21;x<115;x+=6)box(x,51,3,16,'#090a09');
  bolt(15,82);bolt(155,82);
  for(const [d,w,v] of [[0,7,black],[-1,3,'#90846b']])cable(132+d,56,133+d,14,88+d,16,w,v);
  plate(118,54,29,18);
  plate(49,4,55,29,'#776f5c','#161919');
  for(let x=55;x<=94;x+=4)box(x,9,2,15,black);
  box(48,9,5,16,'#231f1a');
  for(const [x,btn,title,lit,on] of [[16,call,'ВЫЗОВ','#85ffa5','#388b53'],[88,ask,'ВОПРОС','#ffda7c','#b57225']]){
    const y=btn.matches(':active')?85:82;
    plate(x,y,66,35,btn.disabled?'#403e35':on,'#1d211c');
    const light=!btn.disabled&&(btn===ask||t%1000<680);
    if(light)glow(x+33,y+9,34,18,lit+'66');
    box(x+19,y+6,28,4,light?lit:'#131614');
    printLabel(x+33,y+25,title,btn.disabled?'#a59c83':lit,12);
  }
}
function drawStamp(t){
  const age=t-stampAt,ready=!allow.disabled;
  plate(4,51,92,22,'#534331','#2c221b');
  c.save();
  if(age<530)c.translate(0,-11*Math.sin(age*Math.PI*2/530));
  box(37,20,26,24,'#113626');box(40,20,5,23,'#437957');
  plate(24,7,52,24,'#488c61','#103d29');
  box(29,13,41,2,'#89c288');
  plate(8,37,84,27,ready?'#499662':'#32694d','#123524');
  printLabel(50,55,'ПРОПУСК',ready?'#d8ffbb':'#abcbb0',13);
  if(ready)glow(50,48,52,28,'#88ffab33');
  c.restore();
}
function drawLamp(){
  const on=main.classList.contains('uv');
  for(const [d,w,v] of [[0,10,black],[-1,6,'#675e52'],[-3,2,'#9c8b70']])cable(32+d,128,4+d,-8,87+d,19,w,v);
  for(let i=0;i<19;i++){
    const k=i/19;
    box(28-56*k+111*k*k,128-272*k+163*k*k,8,2,'#141617aa');
  }
  poly('#0c0b10',60,47,72,14,97,9,133,30,135,40,65,56);
  poly(gradient(11,42,'#756680','#332b42','#16151b'),62,46,74,16,96,12,131,32);
  line(66,51,130,36,on?'#f3daff':'#ac92bd',4);
  if(on){poly(gradient(42,95,'#b989ff99','#a040fa00'),66,52,133,39,140,132,48,142);glow(94,52,61,41,'#aa55ffaa')}
  plate(8,121,96,26,'#514955','#201d23');
  plate(16,124,30,18,on?'#c793ff':'#564f58','#31243a');
  printLabel(73,138,'УФ',on?'#ecdfff':'#c3a6dd',13);
  bolt(94,132);
}
function drawPhone(t){
  const up=$('#orders').open&&!ringEnd,ring=!!ringEnd;
  const h=up?Math.min(1,(t-liftAt)/230):0;
  for(let i=0;i<17;i++)disc(11+Math.sin(i*2)*4,49+i*3,4,'#11100f');
  poly(black,12,103,24,39,121,39,139,103,134,112,16,112);
  poly(gradient(42,61,'#44413b','#22221f','#141615'),15,102,27,42,118,42,135,102);
  box(17,103,115,2,'#514839');
  disc(74,76,27,black);disc(74,76,24,'#847861');disc(74,76,21,'#403c32');
  for(let j=0;j<10;j++){
    const a=j*.55-.8;
    disc(74+17*Math.cos(a),76+17*Math.sin(a),4,black);
  }
  disc(74,76,10,'#bba985');printLabel(74,80,'07','#33291b',10);
  box(111,69,9,7,ring?'#ff6d36':'#531c12');
  if(ring){glow(115,72,27,28,'#ff4400cc');printLabel(115,92,Math.ceil((ringEnd-t)/1000),'#ffbc74',14)}
  c.save();c.translate(ring?2*Math.sin(t/16):0,ring?-9*Math.abs(Math.sin(t/54)):-20*h);
  poly('#090a09',7,53,9,33,23,24,120,24,138,33,140,53,106,53,100,40,46,40,40,53);
  box(23,26,98,10,gradient(26,10,'#646057','#262623','#101110'));
  for(const x of [9,104]){
    plate(x,31,34,26,'#484741','#11120f');
    box(x+4,35,17,2,'#7d7566');box(x+2,49,29,2,'#373832');
  }
  c.restore();
}
// Skip static surfaces until input or game state changes.
const painted=new Map();
function drawDevices(t){
  if(!hint.hidden&&hintTarget&&(hintTarget.disabled||hintTarget.hidden))hint.hidden=true;
  const keys={
    charge:Math.floor(energy)+1000*Number(charging),
    gate:shutter,
    shock:breach||lid>.001?t:energy>=15,
    uv:main.classList.contains('uv'),
    allow:t-stampAt<550?t:allow.disabled,
    intercom:[call.disabled,ask.disabled,t%1000<680,call.matches(':active'),ask.matches(':active')].join(),
    phone:ringEnd||t-liftAt<250?t:$('#orders').open
  };
  for(const [id,paint] of devices){
    if(painted.get(id)===keys[id])continue;
    painted.set(id,keys[id]);
    c=sprites.get(id);c.clearRect(0,0,c.canvas.width,c.canvas.height);paint(t);
  }
  c=screenCtx;
  const age=t-stampAt;
  if(age>=300&&age<1400){
    c.save();c.globalAlpha=Math.min(1,(1400-age)/400);
    c.translate(400,378-Math.min(1,(age-300)/470)*42);
    box(-39,-15,78,30,'#d8cb9f');c.strokeStyle='#216243';c.strokeRect(-34,-11,68,22);
    printLabel(0,4,'ПРОПУСК','#216243',12);c.restore();
  }
}
const devices=Object.entries({charge:drawPanel,gate:drawGate,shock:drawShock,intercom:drawIntercom,allow:drawStamp,uv:drawLamp,phone:drawPhone});
for(const [id] of devices)sprites.set(id,$('#'+id+' canvas').getContext('2d'));
$('#orders').addEventListener('close',()=>{if(!$('#orders').open)main.append(phone)});
const tips={
 call:()=>'[Интерком] Вызвать следующего',
 ask:()=>'[Микрофон] Уточнить цель',
 allow:()=>'[Штамп] Пропустить посетителя',
 gate:()=>'[Рычаг] '+gate.getAttribute('aria-label'),
 shock:()=>'[Разряд] Отбить штурм · 15%',
 uv:()=>'[УФ-лампа] '+(main.classList.contains('uv')?'Выключить':'Включить')+' свет',
 charge:()=>'[Щиток] Удерживайте для подзарядки',
 phone:()=>ringEnd?'[Телефон] Ответить на звонок':$('#orders').open?'[Телефон] Положить трубку':'[Телефон] Журнал связи',
 poster:()=>'[Розыск] Изучить ориентировки',
 book:()=>'[Планшет] Инструкция и код штаба',
 card:()=>'[Документ] Проверить пропуск',
 watch:()=>'[Наблюдатель] Посветить УФ',
 sound:()=>sound.getAttribute('aria-label'),full:()=>full.title
};
let hintTarget=null;
function showHint(e){
  const btn=e.target.closest('button');
  if(!btn||btn.disabled||!tips[btn.id]||e.pointerType==='touch'||charging){
    hint.hidden=true;return;
  }
  hintTarget=btn;
  const host=btn.closest('dialog')||main;
  if(hint.parentNode!==host)host.append(hint);
  hint.textContent=tips[btn.id]();hint.hidden=false;
  const r=btn.getBoundingClientRect();
  const x=e.clientX||r.left+r.width/2,y=e.clientY||r.top;
  hint.style.left=Math.max(5,Math.min(innerWidth-hint.offsetWidth-6,x+14))+'px';
  hint.style.top=(y>hint.offsetHeight+20?y-hint.offsetHeight-12:y+18)+'px';
}
document.addEventListener('pointermove',showHint);
document.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))showHint(e)});
for(const type of ['pointerout','pointerdown','focusout','click','close'])
  document.addEventListener(type,()=>hint.hidden=true,true);
