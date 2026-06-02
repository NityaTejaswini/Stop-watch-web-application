
const display=document.getElementById('display');
const laps=document.getElementById('laps');

let startTime=0;
let elapsed=0;
let running=false;
let frame;
let lapCount=1;

function format(ms){
const h=Math.floor(ms/3600000);
const m=Math.floor((ms%3600000)/60000);
const s=Math.floor((ms%60000)/1000);
const milli=ms%1000;
return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}.${String(milli).padStart(3,'0')}`;
}

function update(){
elapsed=Date.now()-startTime;
display.textContent=format(elapsed);
frame=requestAnimationFrame(update);
}

document.getElementById('startBtn').onclick=()=>{
if(running) return;
startTime=Date.now()-elapsed;
running=true;
frame=requestAnimationFrame(update);
};

document.getElementById('pauseBtn').onclick=()=>{
if(!running) return;
cancelAnimationFrame(frame);
running=false;
};

document.getElementById('resetBtn').onclick=()=>{
cancelAnimationFrame(frame);
running=false;
elapsed=0;
lapCount=1;
display.textContent='00:00:00.000';
laps.innerHTML='';
};

document.getElementById('lapBtn').onclick=()=>{
if(!running) return;
const li=document.createElement('li');
li.innerHTML=`<span>Lap ${lapCount++}</span><span>${format(elapsed)}</span>`;
laps.prepend(li);
};
