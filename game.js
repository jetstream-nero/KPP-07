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
  // Enamel mug
  glow(125,389,60,11,'#000e');
  box(78,345,25,30,'#191711');box(80,344,23,27,'#695947');box(85,350,13,16,'#241811');
  box(96,334,47,54,'#131617');box(99,335,43,50,'#49463a');box(110,335,32,50,'#736651');
  box(130,335,10,49,'#ae9066');box(137,336,3,46,'#e1bd89');box(95,332,49,6,'#191716');
  box(96,332,47,2,'#bf9e74');box(98,383,44,4,'#27211e');
  for(let i=0;i<55;i++)box(99+rand(41),339+rand(42),rand(3),rand(3),'#2619104f');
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
    glow(d*17,-112,17,11,'#ede6b861');box(d*17-person.eyeWidth/2,-114,person.eyeWidth,3,person.eye);box(d*17-2,-115,5,5,person.eye);c.restore();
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
  if(progress>0)visitor(progress,t);
  for(const [x,y,v] of drops){
    const Y=(y+t*v)%300+42;
    line(94+x-Y*.07,Y,93+x-Y*.07,Y+v/34,'#c7e9ef36');
  }
  const bottom=Math.round(67+shutter*266);
  if(shutter){
    for(let y=bottom-18;y>30;y-=18){
      box(100,y,600,18,gradient(y,18,'#59605f','#303537','#242626','#101315'));
      box(100,y+2,600,1,'#686a63');
      for(const x of [131,669])bolt(x,y+8);
    }
    box(100,bottom-7,600,9,'#0e1011');
  }
  c.drawImage(booth,0,0);
  for(let i=0;i<28;i++)glow(119+Math.sin(i*.22+t*2)*4,331-i*1.6,6+i*.24,4,'#dfd0b412');
  c.globalAlpha=.55;c.drawImage(grain,-int(70),-int(50),875,510);c.globalAlpha=1;
}
// Web Audio. All transient sounds share the same short noise buffer.
const audio=(()=>{
  let ctx,master,noise;
  function start(){
    if(ctx){if(ctx.state==='suspended')ctx.resume();return}
    if(!window.AudioContext)return;
    ctx=new AudioContext();
    master=ctx.createGain();master.connect(ctx.destination);
    noise=ctx.createBuffer(1,ctx.sampleRate*5,ctx.sampleRate);
    const data=noise.getChannelData(0);
    for(let i=0;i<data.length;i++)data[i]=rand(2)-1;
    play(380,.14,0,true);play(53,.025,0);play(54,.018,0);
  }
  function play(freq,volume,duration,hiss=false){
    if(!ctx)return;
    const time=ctx.currentTime,g=ctx.createGain();
    let src;
    if(hiss){
      src=ctx.createBufferSource();src.buffer=noise;src.loop=true;
      const f=ctx.createBiquadFilter();f.frequency.value=freq;
      src.connect(f);f.connect(g);
    }else{
      src=ctx.createOscillator();src.frequency.value=freq;src.connect(g);
    }
    g.connect(master);
    g.gain.setValueAtTime(0,time);
    g.gain.linearRampToValueAtTime(volume,time+(duration ? .004 : .6));
    src.start();
    if(duration){
      g.gain.exponentialRampToValueAtTime(.0001,time+duration);src.stop(time+duration);
    }
  }
  return {start,mute:on=>{if(ctx)master.gain.setTargetAtTime(on?0:1,ctx.currentTime,.02)},
    step:p=>{play(420,.18+p*.45,.32,true);play(78,.04+p*.08,.22)},
    key:()=>play(1800,.065,.044,true),
    slide:()=>play(730,.25,.96,true),
    clang:()=>{play(1300,.47,.31,true);[87,176,327,607].forEach((f,i)=>play(f,.16/(i+1),.68))}
  };
})();
document.addEventListener('click',audio.start,true);
const call=$('#call'),gate=$('#gate'),sound=$('#sound'),dialog=$('section');
function icon(button,color,rects){
  const g=button.querySelector('canvas').getContext('2d');
  g.clearRect(0,0,20,18);g.fillStyle=color;
  for(const rect of rects)g.fillRect(...rect);
}
icon(call,'#ffca73',[[8,1,4,2],[6,3,8,2],[4,5,12,7],[2,11,16,2],[8,15,4,2]]);
icon(gate,'#ff7359',[[1,1,18,2],[1,3,2,14],[17,3,2,14],[5,5,10,2],[5,9,10,2],[5,13,10,2]]);
let muted=false;
function speaker(){
  icon(sound,'#d7cdb8',[[0,5,5,6],[4,3,3,10],[6,1,2,14],...(muted?
    [[10,5,2,2],[12,7,2,2],[14,9,2,2],[10,9,2,2],[14,5,2,2]]:
    [[10,5,2,6],[13,2,2,3],[15,5,2,6],[13,11,2,3]])]);
  sound.setAttribute('aria-label',muted?'Включить звук':'Выключить звук');
}
speaker();
sound.onclick=()=>{muted=!muted;audio.mute(muted);speaker()};
const shiftDate='2026-12-18';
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
function generate(){
  if(!queue.length){
    const people=profiles.slice();
    const faults=['name','expiry','sector','stamp','speech','eyes',null,null,null,null,null,null];
    while(people.length)queue.push([draw(people),draw(faults)]);
  }
  const [[name,job,purpose,width,height],fault]=queue.pop();
  const spoken=fault==='name'?pick(profiles.filter(p=>p[0]!==name))[0]:name;
  const message=fault==='speech'?pick(['Зачем иду? Не скажу.','На мне чужая кожа. '+purpose,'Я… не помню, как дышать. '+purpose]):purpose;
  const greeting=pick(['Доброй ночи. Я ','Здравствуйте. Меня зовут ','Вечер добрый. Я ']);
  return {name,job,width,height,spoken,phrase:greeting+spoken+'. '+message,
    sector:pick(fault==='sector'?['Сектор А','Закрытый']:['Сектор Б','Общий']),
    expiry:pick(fault==='expiry'?['2026-12-17','2025-12-29']:[shiftDate,'2026-12-31','2027-01-03']),
    stamp:fault==='stamp'?pick(['АННУЛИРОВАНО','']):'ОДОБРЕНО',
    strange:fault==='speech',third:fault==='eyes',
    eye:pick(['#fff4c9','#cbecff','#d9ffc9']),eyeWidth:7+int(5)};
}
function violation(p){
  if(p.name!==p.spoken)return 'Имя не совпадает';
  if(p.expiry<shiftDate)return 'Пропуск просрочен';
  if(!['Сектор Б','Общий'].includes(p.sector))return 'Запрещённый сектор';
  if(p.stamp!=='ОДОБРЕНО')return p.stamp?'Пропуск аннулирован':'Нет печати';
  if(p.strange)return 'Подозрительная речь';
  if(p.third)return 'Третий глаз';
  return '';
}
const allow=$('#allow'),card=$('#card'),result=$('output');
icon(allow,'#a4f6bd',Array.from({length:15},(_,i)=>[i+1,i<5?8+i:18-i,3,3]));
$('#book').onclick=()=>$('#rules').showModal();
card.onclick=()=>{
  for(const field of ['name','job','sector','expiry','stamp']){
    $('#'+field).textContent=field==='expiry'?formatDate(person.expiry):person[field];
  }
  $('#stamp').classList.toggle('void',person.stamp!=='ОДОБРЕНО');
  $('#pass').showModal();
};
const log=[];
function decide(admit){
  const reason=violation(person),correct=admit===!reason;
  log.push({name:person.name,admit,correct,reason});
  result.classList.toggle('error',!correct);
  result.textContent=(correct?'Верно':'Ошибка')+' · '+(reason||'Обычный посетитель');
  result.hidden=false;
  setTimeout(()=>result.hidden=true,1000);
}
allow.onclick=()=>{
  if(state!=='checking')return;
  decide(true);
  enter('leaving','Проход');
};
let state='idle',since=0,progress=0,shutter=0,phrase='',typed=0,steps=0;
function enter(next,label){
  state=next;since=performance.now();
  $('#status').textContent=label;
  call.disabled=state!=='idle';
  gate.disabled=['leaving','closing','opening','locked'].includes(state);
  gate.querySelector('span').textContent=['locked','closed','opening'].includes(state)?'Открыть ставни':'Закрыть ставни';
  dialog.hidden=!['talking','checking'].includes(state);
  card.hidden=allow.hidden=state!=='checking';
  call.hidden=state==='checking'||state==='leaving';
  if(state==='leaving'){allow.hidden=false;allow.disabled=true}
  else allow.disabled=false;
}
call.onclick=()=>{
  steps=typed=0;
  person=generate();phrase=person.phrase;
  $('#speech').textContent='';
  enter('coming','Шаги');
};
gate.onclick=()=>{
  if(['coming','talking','checking'].includes(state))decide(false);
  audio.slide();
  if(state==='closed')enter('opening','Открытие');
  else enter('closing','Закрытие');
};
const startTime=performance.now();
function frame(now){
  const elapsed=Math.max(0,now-since);
  if(state==='coming'){
    progress=Math.min(1,elapsed/3600);
    if(steps<7 && elapsed>=steps*510){audio.step(progress);steps++}
    if(progress===1)enter('talking','Посетитель');
  }else if(state==='talking'){
    const count=Math.min(phrase.length,Math.floor(elapsed/48));
    if(count>typed){
      typed=count;$('#speech').textContent=phrase.slice(0,count);
      if(phrase[count-1]!==' ')audio.key();
    }
    if(typed===phrase.length)enter('checking','Проверка');
  }else if(state==='leaving'){
    boom=Math.min(1,elapsed/800,Math.max(0,(3000-elapsed)/800));
    progress=Math.max(0,1-elapsed/2200);
    if(elapsed>=3000)enter('idle','Ожидание');
  }else if(state==='closing'){
    shutter=Math.min(1,elapsed/830)**1.5;
    if(shutter===1){progress=0;audio.clang();enter('locked','Закрыто')}
  }else if(state==='locked' && elapsed>=1000)enter('closed','Закрыто');
  else if(state==='opening'){
    shutter=Math.max(0,1-elapsed/850);
    if(!shutter)enter('idle','Ожидание');
  }
  const minutes=137+Math.floor((now-startTime)/60000);
  const clock=[Math.floor(minutes/60)%24,minutes%60].map(n=>String(n).padStart(2,'0')).join(':');
  if($('time').textContent!==clock)$('time').textContent=clock;
  render(now/1000);requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
