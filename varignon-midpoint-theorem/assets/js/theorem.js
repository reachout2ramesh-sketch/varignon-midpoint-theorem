(() => {
  const svg = document.getElementById('proof-diagram');
  if (!svg) return;
  const $ = id => document.getElementById(id);
  const presets = [
    [[65,268],[420,300],[355,65],[118,48]],
    [[75,285],[405,245],[365,70],[105,105]],
    [[65,235],[435,285],[310,62],[145,75]],
    [[85,290],[390,315],[430,85],[120,55]]
  ];
  let shapeIndex = 0;
  let points = presets[shapeIndex].map(([x,y]) => ({x,y}));
  let step = 0;

  const midpoint = (p,q) => ({x:(p.x+q.x)/2,y:(p.y+q.y)/2});
  const pointString = list => list.map(p => `${p.x},${p.y}`).join(' ');
  const setLine = (id,a,b) => { const line=$(id); line.setAttribute('x1',a.x);line.setAttribute('y1',a.y);line.setAttribute('x2',b.x);line.setAttribute('y2',b.y); };
  const makePoint = (p,label,kind) => {
    const ns='http://www.w3.org/2000/svg';
    const circle=document.createElementNS(ns,'circle');circle.setAttribute('cx',p.x);circle.setAttribute('cy',p.y);circle.setAttribute('r',kind==='vertex'?5:6);circle.setAttribute('class',kind==='vertex'?'vertex-dot':'midpoint-dot');
    const text=document.createElementNS(ns,'text');text.setAttribute('x',p.x+(p.x>390?-17:10));text.setAttribute('y',p.y+(p.y<90? -10: 18));text.setAttribute('class',kind==='vertex'?'vertex-label':'midpoint-label');text.textContent=label;
    return [circle,text];
  };
  function draw() {
    const [A,B,C,D]=points;
    const mids=[midpoint(A,B),midpoint(B,C),midpoint(C,D),midpoint(D,A)];
    $('quad-fill').setAttribute('points',pointString(points));
    $('quad-outline').setAttribute('points',pointString([...points,points[0]]));
    $('varignon-fill').setAttribute('points',pointString(mids));
    setLine('diag-ac',A,C);setLine('diag-bd',B,D);
    setLine('edge-ef',mids[0],mids[1]);setLine('edge-fg',mids[1],mids[2]);setLine('edge-gh',mids[2],mids[3]);setLine('edge-he',mids[3],mids[0]);
    $('midpoint-edges').querySelectorAll('line').forEach(line=>line.setAttribute('class','diagram-edge'));
    $('vertex-points').replaceChildren(...points.flatMap((p,i)=>makePoint(p,['A','B','C','D'][i],'vertex')));
    $('midpoint-points').replaceChildren(...mids.flatMap((p,i)=>makePoint(p,['E','F','G','H'][i],'midpoint')));
    highlightStep();
  }
  const proof = [
    {kicker:'STEP 01 / FIRST PAIR',title:'Look at triangle ABC.',text:'E and F are the middle points of AB and BC. The triangle midpoint rule tells us that EF is parallel to AC.',equation:'EF ∥ AC',edges:['edge-ef','edge-gh'],diagonal:'diag-ac'},
    {kicker:'STEP 02 / SECOND PAIR',title:'Now look at the other triangles.',text:'The same triangle rule shows that FG and HE are both parallel to diagonal BD.',equation:'FG ∥ BD <span>and</span> HE ∥ BD',edges:['edge-fg','edge-he'],diagonal:'diag-bd'},
    {kicker:'STEP 03 / THE BIG FINISH',title:'We found two parallel pairs!',text:'EF is parallel to HG, and FG is parallel to HE. Both pairs of opposite sides are parallel, so EFGH is a parallelogram. We did it!',equation:'EF ∥ HG <span>and</span> FG ∥ HE',edges:['edge-ef','edge-fg','edge-gh','edge-he'],diagonal:null}
  ];
  function highlightStep() {
    document.querySelectorAll('.diagram-edge').forEach(el=>el.classList.remove('is-active'));
    document.querySelectorAll('.diagram-diagonal').forEach(el=>el.classList.remove('is-active'));
    proof[step].edges.forEach(id=>$(id).classList.add('is-active'));
    if(proof[step].diagonal) $(proof[step].diagonal).classList.add('is-active');
    const item=proof[step];
    $('proof-count').textContent=`0${step+1} — 03`;
    $('proof-progress-fill').style.width=`${((step+1)/3)*100}%`;
    $('proof-step-kicker').textContent=item.kicker;
    $('proof-step-title').textContent=item.title;
    $('proof-step-text').textContent=item.text;
    $('proof-equation').innerHTML=item.equation;
    $('proof-prev').disabled=step===0;
    $('proof-next').innerHTML=step===2?'See conclusion <span>✓</span>':'Next step <span>→</span>';
  }
  $('proof-prev').addEventListener('click',()=>{if(step>0){step--;highlightStep();}});
  $('proof-next').addEventListener('click',()=>{
    if(step<2){step++;highlightStep();}
    else {document.querySelector('.conclusion-section').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
  });
  $('reshape-button').addEventListener('click',()=>{
    shapeIndex=(shapeIndex+1)%presets.length;
    points=presets[shapeIndex].map(([x,y])=>({x,y}));
    draw();
    const button=$('reshape-button');button.animate([{transform:'rotate(0)'},{transform:'rotate(180deg)'},{transform:'rotate(360deg)'}],{duration:420,easing:'ease-in-out'});
  });
  draw();
})();
