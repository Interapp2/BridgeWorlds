/* Bridge Worlds: the rules and the opponents of the task games. Pure logic, no drawing; index.html draws them.
   Five in a row (strategy), Haggle (code breaking), The Ledger (memory pairs), Set the Stones (sliding tiles),
   Tracking (find a moving quarry by its distance), The Lists (timing duel). */
(function(G){
G.rng=seed=>{let q=(Math.abs(seed|0)%2147483646)+1;return()=>(q=q*16807%2147483647)/2147483647};

/* ---------- Five in a row: 15 x 15, the opponent opens in the centre ---------- */
const N=15;G.N=N;
const DIRS=[[1,0],[0,1],[1,1],[1,-1]];
const PATS=[
 [1e6,['xxxxx']],
 [5e4,['_xxxx_']],
 [6e3,['xxxx_','_xxxx','xxx_x','x_xxx','xx_xx']],
 [2500,['_xxx__','__xxx_','_xx_x_','_x_xx_']],
 [700,['_xxx_']],
 [400,['xxx__','__xxx','xx_x_','_x_xx','x_xx_','_xx_x','x__xx','xx__x','x_x_x']],
 [120,['__xx__','_x_x_','_x__x_']],
 [50,['_xx__','__xx_']],
 [15,['xx___','___xx','_x_x','x_x_']],
];
function lineAt(b,x,y,dx,dy,c){let s='';for(let k=-5;k<=5;k++){const X=x+dx*k,Y=y+dy*k;if(X<0||Y<0||X>=N||Y>=N){s+='o';continue}const v=k===0?c:b[Y*N+X];s+=v===c?'x':v===0?'_':'o'}return s}
function dirScore(s){for(const [sc,ps] of PATS)for(const p of ps){let i=s.indexOf(p);while(i>=0){if(i<=5&&i+p.length>5)return sc;i=s.indexOf(p,i+1)}}return 1}
function cellScore(b,p,c){const x=p%N,y=(p/N)|0;let tot=0,fours=0,threes=0;for(const [dx,dy] of DIRS){const s=dirScore(lineAt(b,x,y,dx,dy,c));tot+=s;if(s>=6e3&&s<1e6)fours++;else if(s>=2500&&s<6e3)threes++}
 if(fours>=2)tot+=6e4;else if(fours&&threes)tot+=4e4;else if(threes>=2)tot+=1.5e4;return tot}
G.cellScore=cellScore;
function five(b,p,c){const x=p%N,y=(p/N)|0;for(const [dx,dy] of DIRS){let n=1;for(const s of[1,-1]){let X=x+dx*s,Y=y+dy*s;while(X>=0&&Y>=0&&X<N&&Y<N&&b[Y*N+X]===c){n++;X+=dx*s;Y+=dy*s}}if(n>=5)return true}return false}
G.five=(b,p)=>five(b,p,b[p]);
G.fiveLine=(b,p)=>{const c=b[p],x=p%N,y=(p/N)|0;for(const [dx,dy] of DIRS){const L=[p];for(const s of[1,-1]){let X=x+dx*s,Y=y+dy*s;while(X>=0&&Y>=0&&X<N&&Y<N&&b[Y*N+X]===c){L.push(Y*N+X);X+=dx*s;Y+=dy*s}}if(L.length>=5)return L}return null};
function cands(b,r=2){const out=[],seen=new Uint8Array(N*N);let any=false;for(let p=0;p<N*N;p++){if(!b[p])continue;any=true;const x=p%N,y=(p/N)|0;for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=N||Y>=N)continue;const q=Y*N+X;if(!b[q]&&!seen[q]){seen[q]=1;out.push(q)}}}if(!any)out.push((N>>1)*N+(N>>1));return out}
function winCells(b,p,c){const x=p%N,y=(p/N)|0,out=[];for(const [dx,dy] of DIRS)for(let k=-4;k<=4;k++){const X=x+dx*k,Y=y+dy*k;if(X<0||Y<0||X>=N||Y>=N)continue;const q=Y*N+X;if(b[q])continue;b[q]=c;if(five(b,q,c)&&!out.includes(q))out.push(q);b[q]=0}return out}
/* victory by continuous fours: every move threatens five, so the defender's reply is forced */
function vcf(b,c,depth,deadline){if(depth<=0||Date.now()>deadline)return -1;const o=3-c;
 for(const p of cands(b,1)){b[p]=c;if(five(b,p,c)){b[p]=0;return p}const w=winCells(b,p,c);
  if(w.length>=2){b[p]=0;return p}
  if(w.length===1){const q=w[0];b[q]=o;const oppWins=five(b,q,o);if(!oppWins&&vcf(b,c,depth-1,deadline)>=0){b[q]=0;b[p]=0;return p}b[q]=0}
  b[p]=0}
 return -1}
G.vcf=(b,c,d=10,ms=250)=>vcf(b,c,d,Date.now()+ms);
/* the opponent: plays c (2). strength 0..1 trims its foresight */
G.aiMove=(b0,c=2,rand=Math.random,strength=1)=>{const b=b0.slice(),h=3-c,C=cands(b);if(C.length===1&&!b.some(v=>v))return C[0];
 let sc=C.map(p=>({p,a:cellScore(b,p,c),d:cellScore(b,p,h)}));
 const win=sc.find(s=>s.a>=1e6);if(win)return win.p;
 const blk=sc.filter(s=>s.d>=1e6);if(blk.length)return blk.sort((x,y)=>y.a-x.a)[0].p;
 if(strength>.3){const v=G.vcf(b,c,12,300);if(v>=0)return v}
 sc.forEach(s=>s.v=s.a+s.d*.92+rand()*8);sc.sort((x,y)=>y.v-x.v);
 /* the human threatens a run of fours: find a move that breaks it */
 if(strength>.5&&G.vcf(b,h,10,200)>=0){for(const s of sc.slice(0,10)){b[s.p]=c;const still=G.vcf(b,h,10,80)>=0;b[s.p]=0;if(!still)return s.p}}
 if(strength<.6)return sc[0].p;
 /* one step of foresight: what is the best the human can do after each of my top moves */
 const top=sc.slice(0,7);let best=null;for(const s of top){b[s.p]=c;let hb=0;for(const q of cands(b,1)){if(b[q])continue;const v=cellScore(b,q,h)+cellScore(b,q,c)*.4;if(v>hb)hb=v}b[s.p]=0;const f=s.v-.55*hb;if(!best||f>best.f)best={p:s.p,f}}return best.p};

/* ---------- Haggle: four figures 1..6, gold pip right figure right place, silver right figure wrong place ---------- */
G.mmSecret=rand=>[0,1,2,3].map(()=>1+Math.floor(rand()*6));
G.mmScore=(sec,g)=>{let gold=0,silver=0;const a=[],bb=[];for(let i=0;i<4;i++){if(sec[i]===g[i])gold++;else{a.push(sec[i]);bb.push(g[i])}}for(const v of bb){const j=a.indexOf(v);if(j>=0){silver++;a.splice(j,1)}}return[gold,silver]};

/* ---------- The Ledger: pairs of seals face down ---------- */
G.deal=(rand,pairs=8)=>{const d=[];for(let i=0;i<pairs;i++)d.push(i,i);for(let i=d.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[d[i],d[j]]=[d[j],d[i]]}return d};

/* ---------- Set the Stones: 3 x 3 sliding tiles, 8 = the gap ---------- */
let DIST=null;const enc=a=>a.join('');
G.slideNb=g=>{const r=Math.floor(g/3),c=g%3,o=[];if(r)o.push(g-3);if(r<2)o.push(g+3);if(c)o.push(g-1);if(c<2)o.push(g+1);return o};
function bfs(){DIST=new Map();const s='012345678';DIST.set(s,0);let fr=[s];while(fr.length){const nx=[];for(const t of fr){const d=DIST.get(t),g=t.indexOf('8');for(const q of G.slideNb(g)){const a=t.split('');[a[g],a[q]]=[a[q],a[g]];const k=a.join('');if(!DIST.has(k)){DIST.set(k,d+1);nx.push(k)}}}fr=nx}}
G.slideDist=a=>{if(!DIST)bfs();return DIST.get(enc(a))};
G.slideDeal=(rand,lo=18,hi=22)=>{if(!DIST)bfs();for(let t=0;t<5000;t++){const a=[0,1,2,3,4,5,6,7,8];for(let i=8;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}const d=DIST.get(enc(a));if(d!=null&&d>=lo&&d<=hi)return{tiles:a,best:d}}return{tiles:[1,2,5,0,4,8,3,6,7],best:6}};

/* ---------- Tracking: an 8 x 8 wood; the quarry moves a step after every miss ---------- */
G.TW=8;
G.trackStart=rand=>({q:Math.floor(rand()*64)});
G.trackDist=(a,b)=>Math.abs(a%8-b%8)+Math.abs((a>>3)-(b>>3));
G.trackMove=(q,rand)=>{const x=q%8,y=q>>3,o=[];if(x)o.push(q-1);if(x<7)o.push(q+1);if(y)o.push(q-8);if(y<7)o.push(q+8);return o[Math.floor(rand()*o.length)]};
})(typeof module!=='undefined'?module.exports:(window.BWG={}));
