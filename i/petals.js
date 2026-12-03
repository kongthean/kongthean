/* Falling flowers. With opt.imgs (real flower PNGs from the style) each flower is a picture that drifts, spins and turns in 3D.
   Without pictures it draws soft petals. Depth: far flowers are smaller, slower and slightly blurred. */
function Petals(cv,opt){opt=opt||{};const c=cv.getContext('2d');let W,H,D=Math.min(2,window.devicePixelRatio||1),P=[],run=true;
  const kinds=opt.kinds||[['#fff7f0','#f7c9d4','#e98fa8'],['#ffffff','#fff1c9','#f2c94c'],['#ffe3e3','#f4a3a8','#c94c5c'],['#fffaf2','#f8e6c8','#e0b872']];
  const imgs=(opt.imgs||[]).map(u=>{const im=new Image();im.crossOrigin='anonymous';im.src=u;return im});
  const big=opt.size||1;
  function size(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W*D;cv.height=H*D;c.setTransform(D,0,0,D,0,0)}
  function mk(top){const z=Math.random();return{x:Math.random()*W,y:top?Math.random()*H:-40-Math.random()*H*.3,z,s:(imgs.length?9+z*16:6+z*14)*big,vy:.35+z*1.0,vx:(Math.random()-.5)*.4,a:Math.random()*6.28,va:(Math.random()-.5)*.025,f:Math.random()*6.28,vf:.015+Math.random()*.03,k:kinds[(Math.random()*kinds.length)|0],im:imgs.length?imgs[(Math.random()*imgs.length)|0]:null,sw:Math.random()*6.28}}
  function draw(p){c.save();c.translate(p.x,p.y);c.rotate(p.a);const sx=Math.cos(p.f);c.scale(Math.max(.18,Math.abs(sx)),1);const s=p.s;c.globalAlpha=.6+p.z*.4;
    if(p.im){if(p.im.complete&&p.im.naturalWidth){const r=p.im.naturalHeight/p.im.naturalWidth;c.drawImage(p.im,-s,-s*r,s*2,s*2*r)}c.restore();return}
    const g=c.createRadialGradient(-s*.2,-s*.3,s*.05,0,0,s*1.1);g.addColorStop(0,p.k[0]);g.addColorStop(.55,p.k[1]);g.addColorStop(1,p.k[2]);c.fillStyle=g;
    c.beginPath();c.moveTo(0,-s);c.bezierCurveTo(s*.9,-s*.75,s*.75,s*.55,0,s);c.bezierCurveTo(-s*.75,s*.55,-s*.9,-s*.75,0,-s);c.fill();
    c.globalAlpha*=.35;c.strokeStyle=p.k[2];c.lineWidth=.6;c.beginPath();c.moveTo(0,-s*.8);c.quadraticCurveTo(s*.1,0,0,s*.85);c.stroke();c.restore()}
  function step(){if(!run)return;c.clearRect(0,0,W,H);for(let i=P.length-1;i>=0;i--){const p=P[i];if(p.bx!=null){p.x+=p.bx;p.y+=p.by;p.bx*=.96;p.by=p.by*.96+.04;if(Math.abs(p.bx)<.2){p.bx=null}}p.sw+=.012;p.x+=p.vx+Math.sin(p.sw)*.5*(.5+p.z);p.y+=p.vy;p.a+=p.va;p.f+=p.vf;
      if(p.y>H+40){if(P.length>base){P.splice(i,1);continue}Object.assign(p,mk(false))}}
    for(const p of P){c.filter=p.z<.25?'blur(1.5px)':'none';draw(p)}c.filter='none';requestAnimationFrame(step)}
  size();addEventListener('resize',size);const n=opt.n||Math.round(W*H/9000);var base=n;for(let i=0;i<n;i++)P.push(mk(true));P.sort((a,b)=>a.z-b.z);step();
  function burst(n,cx,cy){for(let i=0;i<n;i++){const p=mk(true),ang=Math.random()*6.283,sp=2+Math.random()*7;p.x=cx==null?W/2:cx;p.y=cy==null?H*.45:cy;p.bx=Math.cos(ang)*sp;p.by=Math.sin(ang)*sp-3;p.vy*=2.2;P.push(p)}}
  return{stop(){run=false},start(){if(!run){run=true;step()}},burst}}
