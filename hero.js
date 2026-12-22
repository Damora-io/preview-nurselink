import{pin,seg,ease,reduced}from"./site.js";
const B=760,FX=2330,X=3600,$=s=>document.querySelector(s),ln=$("#ln"),eye=$("#eye"),fill=$("#fill"),dot=$(".dot"),cam=$(".cam"),svg=$(".cam svg"),st=$(".stage"),hs=[...document.querySelectorAll(".w > *")];
const beat=(x,s=1)=>[[x,B],[x+34,B-26*s],[x+66,B],[x+92,B],[x+108,B+24],[x+142,B-205*s],[x+176,B+46],[x+200,B],[x+240,B],[x+282,B-52*s],[x+326,B]],lin=a=>a.map(q=>"L"+q.join(" ")).join("");
const cr=p=>{let d="";for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;d+=`C${b[0]+(c[0]-a[0])/6} ${b[1]+(c[1]-a[1])/6} ${c[0]-(e[0]-b[0])/6} ${c[1]-(e[1]-b[1])/6} ${c[0]} ${c[1]}`}return d};
// a woman's profile in one stroke: chest, chin, lips, nose, brow, hair, shoulder
const F=[[1960,B],[2090,690],[2210,650],[2262,590],[2262,540],[2236,516],[2190,512],[2158,498],[2146,470],[2158,446],[2150,432],[2136,420],[2140,406],[2156,398],[2140,388],[2130,374],[2142,358],[2146,340],[2122,332],[2098,318],[2104,300],[2128,262],[2146,222],[2142,192],[2146,150],[2176,96],[2240,54],[2330,36],[2420,48],[2486,92],[2540,66],[2614,62],[2670,112],[2672,186],[2620,236],[2556,232],[2536,270],[2516,340],[2482,410],[2474,480],[2492,540],[2530,590],[2640,644],[2760,690],[2860,B]];
const heart=`C${X-30} ${B-130} ${X-290} ${B-280} ${X-290} ${B-470}C${X-290} ${B-640} ${X-70} ${B-680} ${X} ${B-500}C${X+70} ${B-680} ${X+290} ${B-640} ${X+290} ${B-470}C${X+290} ${B-280} ${X+30} ${B-130} ${X} ${B-44}`;
fill.setAttribute("d",`M${X} ${B-44}${heart}Z`);
eye.setAttribute("d","M2176 268 C2196 290 2226 292 2250 276 M2184 282 L2172 298 M2204 289 L2198 307 M2226 289 L2228 306");const E=eye.getTotalLength();eye.style.strokeDasharray=E;
// the clinic's roses, worn in her hair: x, y, size, which rose
const RS=[[2212,120,118,"20"],[2300,72,150,"10"],[2404,72,164,"00"],[2508,112,150,"11"],[2606,104,170,"01"],[2668,196,126,"21"],[2584,222,150,"02"],[2476,214,122,"12"],[2540,318,112,"22"],[2380,168,112,"30"]].map(([x,y,s,n])=>{const g=Object.assign(new Image(),{alt:"",src:new URL(`img/rose-${n}.svg`,import.meta.url).href});cam.append(g);return{g,x,y,s}});
let P,L,S,k,phone,W,H,Z,ZH,last=0,intro=0;
const sub=$(".sub"),ws=[...document.querySelectorAll(".w")],foot=i=>ws[i].offsetTop+ws[i].offsetHeight;
// everything hangs off the words: the line rests above the small text, the drawings end below the headline
const lay=()=>{H=st.clientHeight;W=st.clientWidth;phone=W<760&&H>W||W<H*.95;
 const base=sub.offsetTop-(phone?Math.max(30,H*.05):H<430?16:Math.max(44,H*.055)),kf=phone?Math.min((base-foot(1)-10)/772,W/850):Math.min((base-20)/772,W*.46/900),kh=phone?Math.min((base-foot(2)-14)/625,W/700):kf;
 k=Math.max(kf,kh);Z=kf/k;ZH=kh/k;const a=Math.min(phone?3.2:1.5,Math.max(.25,(base-foot(0)-18)/(205*kf))),sw=Math.max(11,4.6/k);
 ln.setAttribute("d",`M-60 ${B}`+lin(beat(330,a))+lin(beat(840,a))+lin(beat(1350,a))+`L1960 ${B}`+cr(F)+`L3220 ${B}L${X-90} ${B}C${X-30} ${B} ${X} ${B-14} ${X} ${B-44}${heart}C${X} ${B-14} ${X+30} ${B} ${X+90} ${B}`+lin(beat(4150,.8))+`L5200 ${B}`);
 ln.style.strokeWidth=sw;eye.style.strokeWidth=sw*.82;dot.setAttribute("r",sw*1.55);
 L=ln.getTotalLength();P=Array.from({length:1601},(_,i)=>{const q=ln.getPointAtLength(L*i/1600);return[q.x,q.y]});const at=x=>{let a=0,b=L;for(let i=0;i<30;i++){const m=(a+b)/2;ln.getPointAtLength(m).x<x?a=m:b=m}return a};S=[at(1210),at(2860),at(4500)];
 svg.style.width=5200*k+"px";svg.style.height=1000*k+"px";cam.style.top=base-B*k+"px";cam.style.transformOrigin=`0 ${B*k}px`;
 RS.forEach(r=>{r.v="";r.g.style.cssText=`width:${r.s*k}px;height:${r.s*k}px;left:${(r.x-r.s/2)*k}px;top:${(r.y-r.s/2)*k}px`})};
const draw=p=>{last=p;
 const len=p<.2?S[0]*(.62+.38*ease(seg(p,0,.16)))*intro:p<.62?S[0]+(S[1]-S[0])*seg(p,.2,.46):S[1]+(S[2]-S[1])*seg(p,.64,.88);
 const tail=S[1]*ease(seg(p,.62,.74))*(p>.62?1:0);ln.style.strokeDasharray=`0 ${Math.min(tail,len)} ${Math.max(0,len-tail)} ${L}`;const f=len/L*1600,i0=Math.min(1599,f|0),u=f-i0,[ax,ay]=P[i0],[bx,by]=P[i0+1];dot.setAttribute("cx",ax+(bx-ax)*u);dot.setAttribute("cy",ay+(by-ay)*u);
 eye.style.strokeDashoffset=E*(1-seg(p,.4,.47));eye.style.opacity=p>.66?0:1;
 RS.forEach((r,i)=>{const t=seg(p,.44+i*.007,.5+i*.007),o=t<=0?0:1+2.2*Math.pow(t-1,3)+1.2*Math.pow(t-1,2),z=o*(1-ease(seg(p,.62,.67)));const v=`scale(${z}) rotate(${(1-t)*-80}deg)`;if(v!==r.v){r.v=v;r.g.style.visibility=z>0?"visible":"hidden";r.g.style.transform=v}});
 fill.style.opacity=seg(p,.84,.9);
 const m2=ease(seg(p,.62,.8)),z=Z+(ZH-Z)*m2,c=(x,z)=>Math.max(0,x*k*z-W*(phone?.5:.72)),c1=c(FX+(phone?40:0),Z),c2=c(X,ZH),x=c1*ease(seg(p,.18,.42))+(c2-c1)*m2;cam.style.transform=`translateX(${-x}px) scale(${z})`;
 st.dataset.n=p<.3?0:p<.69?1:2;const m=[0,ease(seg(p,.24,.35)),ease(seg(p,.63,.74))];
 hs[0].style.transform=`translateY(${-m[1]*105}%)`;hs[1].style.transform=`translateY(${(1-m[1])*105-m[2]*105}%)`;hs[2].style.transform=`translateY(${(1-m[2])*105}%)`};
// measure only once the lettering is in, then let the first heartbeat draw itself
await Promise.all([document.fonts.load('40px "League Gothic"'),document.fonts.load('18px "Albert Sans"')]).catch(()=>{});
lay();cam.classList.add("on");addEventListener("resize",()=>{lay();draw(last)});if(reduced)intro=1;pin($(".run"),draw);
if(!reduced){let t0;const f=n=>{t0??=n;intro=ease(seg(n-t0,0,900));draw(last);if(intro<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
