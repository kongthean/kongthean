/* QR code + KHQR (Bakong) for the payment page. Same code as the Donate section of kongthean.com */
var QR=(function(){
  var EXP=new Array(512),LOG=new Array(256);(function(){var x=1;for(var i=0;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&256)x^=0x11d}for(i=255;i<512;i++)EXP[i]=EXP[i-255]})();
  function gmul(a,b){return a&&b?EXP[LOG[a]+LOG[b]]:0}
  function rsGen(n){var g=[1];for(var i=0;i<n;i++){var r=new Array(g.length+1).fill(0);for(var j=0;j<g.length;j++){r[j]^=g[j];r[j+1]^=gmul(g[j],EXP[i])}g=r}return g}
  function rsEnc(data,n){var g=rsGen(n),res=data.concat(new Array(n).fill(0));for(var i=0;i<data.length;i++){var c=res[i];if(c)for(var j=0;j<g.length;j++)res[i+j]^=gmul(g[j],c)}return res.slice(data.length)}
  /* level M: [ecc per block, g1 blocks, g1 data, g2 blocks, g2 data] */
  var BL=[null,[10,1,16,0,0],[16,1,28,0,0],[26,1,44,0,0],[18,2,32,0,0],[24,2,43,0,0],[16,4,27,0,0],[18,4,31,0,0],[22,2,38,2,39],[22,3,36,2,37],[26,4,43,1,44],[30,1,50,4,51],[22,6,36,2,37],[22,8,37,1,38],[24,4,40,5,41],[24,5,41,5,42]];
  var AL=[null,[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70]];
  function utf8(s){var o=[];s=unescape(encodeURIComponent(s));for(var i=0;i<s.length;i++)o.push(s.charCodeAt(i));return o}
  function bch(v,poly,bits){var msb=function(x){var n=0;while(x){n++;x>>>=1}return n};var d=v<<(msb(poly)-1);while(msb(d)>=msb(poly))d^=poly<<(msb(d)-msb(poly));return (v<<(msb(poly)-1))|d}
  function make(text){
    var bytes=utf8(text),ver=0,b;
    for(var v=1;v<=15;v++){b=BL[v];var cap=b[1]*b[2]+b[3]*b[4],need=4+(v<10?8:16)+bytes.length*8;if(need<=cap*8){ver=v;break}}
    if(!ver)throw new Error('Text too long for QR');
    var cap=b[1]*b[2]+b[3]*b[4],bits=[];
    function put(val,n){for(var i=n-1;i>=0;i--)bits.push((val>>>i)&1)}
    put(4,4);put(bytes.length,ver<10?8:16);bytes.forEach(function(x){put(x,8)});
    put(0,Math.min(4,cap*8-bits.length));while(bits.length%8)bits.push(0);
    var cw=[];for(var i=0;i<bits.length;i+=8){var x=0;for(var j=0;j<8;j++)x=(x<<1)|bits[i+j];cw.push(x)}
    for(var pad=0;cw.length<cap;pad++)cw.push(pad%2?0x11:0xEC);
    var blocks=[],eccs=[],k=0;
    for(var g=0;g<2;g++){var nb=b[1+g*2],nd=b[2+g*2];for(var bi=0;bi<nb;bi++){var blk=cw.slice(k,k+nd);k+=nd;blocks.push(blk);eccs.push(rsEnc(blk,b[0]))}}
    var out=[],mx=Math.max.apply(null,blocks.map(function(x){return x.length}));
    for(i=0;i<mx;i++)blocks.forEach(function(x){if(i<x.length)out.push(x[i])});
    for(i=0;i<b[0];i++)eccs.forEach(function(x){out.push(x[i])});
    var N=ver*4+17,M=[],F=[];for(i=0;i<N;i++){M.push(new Array(N).fill(false));F.push(new Array(N).fill(false))}
    function set(r,c,d){M[r][c]=d;F[r][c]=true}
    function finder(r,c){for(var y=-1;y<=7;y++)for(var x=-1;x<=7;x++){var rr=r+y,cc=c+x;if(rr<0||cc<0||rr>=N||cc>=N)continue;var d=(y>=0&&y<=6&&(x===0||x===6))||(x>=0&&x<=6&&(y===0||y===6))||(y>=2&&y<=4&&x>=2&&x<=4);set(rr,cc,d)}}
    finder(0,0);finder(0,N-7);finder(N-7,0);
    for(i=8;i<N-8;i++){if(!F[6][i])set(6,i,i%2===0);if(!F[i][6])set(i,6,i%2===0)}
    var al=AL[ver],L=al.length-1;al.forEach(function(r,ri){al.forEach(function(c,ci){if((ri===0&&ci===0)||(ri===0&&ci===L)||(ri===L&&ci===0))return;for(var y=-2;y<=2;y++)for(var x=-2;x<=2;x++)set(r+y,c+x,Math.max(Math.abs(x),Math.abs(y))!==1)})});
    set(N-8,8,true);
    /* reserve format + version areas */
    for(i=0;i<9;i++){if(!F[8][i])set(8,i,false);if(!F[i][8])set(i,8,false)}
    for(i=0;i<8;i++){if(!F[8][N-1-i])set(8,N-1-i,false);if(!F[N-1-i][8])set(N-1-i,8,false)}
    if(ver>=7)for(i=0;i<6;i++)for(j=0;j<3;j++){set(i,N-11+j,false);set(N-11+j,i,false)}
    /* data */
    var dbits=[];out.forEach(function(x){for(var q=7;q>=0;q--)dbits.push((x>>>q)&1)});
    var idx=0,up=true;
    for(var col=N-1;col>0;col-=2){if(col===6)col--;
      for(var t=0;t<N;t++){var r=up?N-1-t:t;for(var cc=0;cc<2;cc++){var c=col-cc;if(F[r][c])continue;M[r][c]=idx<dbits.length?!!dbits[idx]:false;idx++}}
      up=!up}
    var MASKS=[function(r,c){return (r+c)%2===0},function(r){return r%2===0},function(r,c){return c%3===0},function(r,c){return (r+c)%3===0},function(r,c){return (Math.floor(r/2)+Math.floor(c/3))%2===0},function(r,c){return (r*c)%2+(r*c)%3===0},function(r,c){return ((r*c)%2+(r*c)%3)%2===0},function(r,c){return ((r+c)%2+(r*c)%3)%2===0}];
    function withMask(m){var A=M.map(function(row){return row.slice()});
      for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(!F[r][c]&&MASKS[m](r,c))A[r][c]=!A[r][c];
      var fmt=bch((0<<3)|m,0x537)^0x5412,fb=function(i){return ((fmt>>>i)&1)===1};
      for(var i=0;i<=5;i++)A[i][8]=fb(i);A[7][8]=fb(6);A[8][8]=fb(7);A[8][7]=fb(8);for(i=9;i<15;i++)A[8][14-i]=fb(i);
      for(i=0;i<8;i++)A[8][N-1-i]=fb(i);for(i=8;i<15;i++)A[N-15+i][8]=fb(i);A[N-8][8]=true;
      if(ver>=7){var vi=bch(ver,0x1f25);for(i=0;i<18;i++){var bit=((vi>>>i)&1)===1,a=Math.floor(i/3),bb=i%3+N-11;A[a][bb]=bit;A[bb][a]=bit}}
      return A}
    function penalty(A){var p=0,r,c;
      for(r=0;r<N;r++){var run=1;for(c=1;c<N;c++){if(A[r][c]===A[r][c-1]){run++;if(run===5)p+=3;else if(run>5)p++}else run=1}}
      for(c=0;c<N;c++){run=1;for(r=1;r<N;r++){if(A[r][c]===A[r-1][c]){run++;if(run===5)p+=3;else if(run>5)p++}else run=1}}
      for(r=0;r<N-1;r++)for(c=0;c<N-1;c++){var v=A[r][c];if(v===A[r][c+1]&&v===A[r+1][c]&&v===A[r+1][c+1])p+=3}
      var pat=[true,false,true,true,true,false,true,false,false,false,false],pat2=pat.slice().reverse();
      for(r=0;r<N;r++)for(c=0;c<=N-11;c++){var h1=true,h2=true,v1=true,v2=true;for(var k=0;k<11;k++){if(A[r][c+k]!==pat[k])h1=false;if(A[r][c+k]!==pat2[k])h2=false;if(A[c+k][r]!==pat[k])v1=false;if(A[c+k][r]!==pat2[k])v2=false}p+=40*((h1?1:0)+(h2?1:0)+(v1?1:0)+(v2?1:0))}
      var dark=0;for(r=0;r<N;r++)for(c=0;c<N;c++)if(A[r][c])dark++;p+=Math.floor(Math.abs(dark*100/(N*N)-50)/5)*10;return p}
    var best=null,bp=1e9;for(var m=0;m<8;m++){var A=withMask(m),pp=penalty(A);if(pp<bp){bp=pp;best=A}}
    return best;
  }
  return {make:make};
})();

function khTlv(id,v){v=String(v);return id+(v.length<10?'0':'')+v.length+v}
function khCrc(str){var c=0xFFFF;for(var i=0;i<str.length;i++){c^=str.charCodeAt(i)<<8;for(var j=0;j<8;j++)c=(c&0x8000)?((c<<1)^0x1021)&0xFFFF:(c<<1)&0xFFFF}return ('0000'+c.toString(16).toUpperCase()).slice(-4)}
function khAscii(x,n){return String(x||'').normalize('NFD').replace(/[^\x20-\x7E]/g,'').trim().slice(0,n)}
function khqrString(D,amt,cur){
  var now=Date.now(),a=cur==='KHR'?String(Math.round(amt)):String(Math.round(amt*100)/100);
  var s=khTlv('00','01')+khTlv('01',amt>0?'12':'11')+khTlv('29',khTlv('00',String(D.bakongId).trim()))+khTlv('52','5999')+khTlv('58','KH')+khTlv('59',khAscii(D.khName||'KONG THEAN',25)||'THEAN')+khTlv('60',khAscii(D.khCity||'Phnom Penh',15)||'Phnom Penh');
  if(amt>0)s+=khTlv('99',khTlv('00',String(now))+khTlv('01',String(now+(+D.khExp>0?+D.khExp*1000:86400000))));
  s+=khTlv('53',cur==='KHR'?'116':'840');if(amt>0)s+=khTlv('54',a);
  s+='6304';return s+khCrc(s)}
function khFmt(a,cur){return cur==='KHR'?Math.round(a).toLocaleString('en-US')+' ៛':'$'+(Math.round(a*100)/100).toFixed(2)}
function khDraw(cv,D,amt,cur){
  var str=khqrString(D,amt,cur),M=QR.make(str),N=M.length,W=600,pad=60,cell=Math.floor((W-pad*2)/N),qs=cell*N,H=300+qs+90;
  cv.width=W;cv.height=H;var g=cv.getContext('2d');
  g.fillStyle='#ffffff';g.fillRect(0,0,W,H);
  g.fillStyle='#E1232E';g.beginPath();g.moveTo(0,0);g.lineTo(W,0);g.lineTo(W,90);g.lineTo(W-60,130);g.lineTo(0,130);g.closePath();g.fill();
  g.fillStyle='#fff';g.font='bold 44px Arial,Helvetica,sans-serif';g.textAlign='center';g.fillText('KHQR',W/2,82);
  g.textAlign='left';g.fillStyle='#222';g.font='600 28px Arial,Helvetica,sans-serif';g.fillText(khAscii(D.khName||'KONG THEAN',25),pad,180);
  g.font='bold 48px Arial,Helvetica,sans-serif';g.fillText(amt>0?khFmt(amt,cur).replace(' ៛',''):'',pad,240);if(amt>0&&cur==='KHR'){g.font='600 26px Arial';g.fillText('KHR',pad+g.measureText(Math.round(amt).toLocaleString('en-US')).width+150,240)}
  g.strokeStyle='#cfcfcf';g.setLineDash([10,8]);g.lineWidth=2;g.beginPath();g.moveTo(0,270);g.lineTo(W,270);g.stroke();g.setLineDash([]);
  var x0=(W-qs)/2,y0=300;g.fillStyle='#000';for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(M[r][c])g.fillRect(x0+c*cell,y0+r*cell,cell,cell);
  var lw=Math.round(cell*7);g.fillStyle='#fff';g.fillRect(W/2-lw/2-4,y0+qs/2-lw/2-4,lw+8,lw+8);g.fillStyle='#E1232E';g.beginPath();g.arc(W/2,y0+qs/2,lw/2,0,Math.PI*2);g.fill();g.fillStyle='#fff';g.font='bold '+Math.round(lw*.42)+'px Arial';g.textAlign='center';g.font='bold '+Math.round(lw*(cur==='KHR'?.62:.58))+'px Arial,"Khmer OS","Noto Sans Khmer",sans-serif';g.fillText(cur==='KHR'?'៛':'$',W/2,y0+qs/2+lw*.2);
  g.fillStyle='#888';g.font='20px Arial';g.fillText('Scan with any Bakong / KHQR banking app',W/2,H-36);
  return str}
