import { BASELINE, signaturePaths } from "@/lib/signature";

const PATHS = signaturePaths();
const SLANT_DEG = -14;
const OFFSET_X = 36;

// Timeline (ms from the moment the page is parsed): ~3.15s in all.
const WRITE_MS = 2650; // the whole handwriting, both words and the lift between
const HOLD_MS = 200; // pen lifts off, name rests on the line
const FADE_MS = 300; // quick fade into the page

/*
 * The pen writes "Mahmoud Essam" stroke by stroke, starting on the first
 * frame. Everything runs in a tiny inline script inside this server-rendered
 * markup, so it starts as soon as the browser parses it: no waiting for
 * React, fonts or three.js.
 *
 * Each word is one monoline path revealed with stroke-dashoffset; the nib's
 * tip is placed on the live end of the ink with getPointAtLength every
 * frame. Speed varies with curvature (tight turns take longer than straight
 * runs, capped so a sharp turn slows the pen but never stalls it) and the
 * nib lifts in a short arc between the words. The pen starts at ~85% of its
 * mean speed (light ease), so the opening M gets going right away.
 * Click anywhere to skip. The head script hides it for reduced motion.
 */
const script = `(function(){
var d=document.documentElement;if(d.dataset.intro==="off")return;
var root=document.currentScript.parentElement;
var close=function(){d.dataset.intro="off"};
root.addEventListener("click",close);
var paths=[].slice.call(root.querySelectorAll("[data-stroke]")),nib=root.querySelector("[data-nib]");
if(!paths.length||!paths[0].getTotalLength)return;
var SL=Math.tan(${SLANT_DEG}*Math.PI/180),OX=${OFFSET_X},WRITE=${WRITE_MS},HOLD=${HOLD_MS},FADE=${FADE_MS},STEP=1.5;
var lens=paths.map(function(p){return p.getTotalLength()});
var segs=[],cum=[],total=0;
function add(s,c){segs.push(s);total+=c;cum.push(total)}
paths.forEach(function(p,i){
  var L=lens[i],prev=p.getPointAtLength(0),pa=null;
  for(var l=STEP;l<=L+0.001;l+=STEP){
    var at=Math.min(l,L),pt=p.getPointAtLength(at),a=Math.atan2(pt.y-prev.y,pt.x-prev.x),turn=pa===null?0:Math.abs(a-pa);
    if(turn>Math.PI)turn=2*Math.PI-turn;
    add({i:i,from:at-STEP,to:at},STEP+7*Math.min(turn,0.35));prev=pt;pa=a;
  }
  if(i<paths.length-1){
    var A=p.getPointAtLength(L),B=paths[i+1].getPointAtLength(0);
    add({lift:1,next:i+1,a:A,b:B},26+Math.hypot(B.x-A.x,B.y-A.y)*0.35);
  }
});
function ink(i,l){paths.forEach(function(p,k){var f=k<i?1:k>i?0:l/lens[k];p.style.strokeDashoffset=String(1-f);p.style.visibility=f>0?"visible":"hidden"})}
function place(x,y,lift,op){nib.setAttribute("transform","translate("+(x+SL*y+OX).toFixed(2)+" "+(y-(lift||0)).toFixed(2)+") rotate(30)");nib.style.opacity=op==null?1:op}
var last=paths[paths.length-1].getPointAtLength(lens[lens.length-1]);
var start=performance.now(),k=0,fading=false;
function frame(now){
  var t=Math.max(0,now-start),u=Math.min(1,t/WRITE);
  if(u<1){
    var e=u-Math.sin(2*Math.PI*u)/(2*Math.PI)*0.15,target=e*total;
    while(k<segs.length-1&&cum[k]<target)k++;
    while(k>0&&cum[k-1]>target)k--;
    var s=segs[k],f=(target-(k?cum[k-1]:0))/(cum[k]-(k?cum[k-1]:0));
    if(s.lift){ink(s.next,0);place(s.a.x+(s.b.x-s.a.x)*f,s.a.y+(s.b.y-s.a.y)*f,Math.sin(Math.PI*f)*14)}
    else{var l=s.from+(s.to-s.from)*f,pt=paths[s.i].getPointAtLength(l);ink(s.i,l);place(pt.x,pt.y)}
  }else{
    ink(paths.length,0);var lt=Math.min(1,(t-WRITE)/HOLD);place(last.x+lt*10,last.y,lt*16,1-lt);
    if(t>=WRITE+HOLD&&!fading){fading=true;root.setAttribute("data-fade","");setTimeout(close,FADE)}
  }
  if(!fading)requestAnimationFrame(frame);
}
var s0=paths[0].getPointAtLength(0);place(s0.x,s0.y);
requestAnimationFrame(frame);
})();`;

export function Intro({ name }: { name: string }) {
  return (
    <div className="intro" role="presentation" suppressHydrationWarning>
      <svg
        viewBox="0 0 600 150"
        className="w-[min(88vw,640px)] overflow-visible"
        role="img"
        aria-label={name}
      >
        <line
          className="intro-rule"
          x1="20"
          y1={BASELINE + 0.5}
          x2="580"
          y2={BASELINE + 0.5}
          pathLength={1}
          stroke="#b91c1c"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <g
          transform={`translate(${OFFSET_X} 0) skewX(${SLANT_DEG})`}
          fill="none"
          stroke="#111111"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {PATHS.map((d, i) => (
            // dash gap > 1 so no zero-length dash (a round-capped dot) shows at the path end
            <path
              key={i}
              data-stroke
              d={d}
              pathLength={1}
              strokeDasharray="1 2"
              strokeDashoffset="1"
              visibility="hidden"
              suppressHydrationWarning
            />
          ))}
        </g>
        {/* Fountain-pen nib; its tip (0,0) rides the end of the ink. */}
        <g
          data-nib
          className="intro-nib"
          style={{ opacity: 0 }}
          suppressHydrationWarning
        >
          <path d="M0 0 L-5 -16 L-3.4 -42 L3.4 -42 L5 -16 Z" fill="#111111" />
          <path d="M0 -1.5 L0 -14" stroke="#fbf1c1" strokeWidth="0.8" />
          <circle cx="0" cy="-17" r="1.6" fill="#fbf1c1" />
          <rect
            x="-4.2"
            y="-62"
            width="8.4"
            height="21"
            rx="1.5"
            fill="#111111"
            opacity="0.88"
          />
        </g>
      </svg>
      <span className="meta absolute bottom-8">Click to skip</span>
      <script dangerouslySetInnerHTML={{ __html: script }} />
    </div>
  );
}
