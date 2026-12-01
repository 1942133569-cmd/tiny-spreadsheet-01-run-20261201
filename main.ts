import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',U=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[q0,q1,q2,q3,q4,q5,q6]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const ie=v=>v&&v.e!=null,fin=x=>isFinite(x)?x:q5,W=v=>ie(v)?v:Math.trunc(v);
const R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:ie(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:q1)(R.exec(v));
const T=v=>typeof v=='string'?v:v===null?'':ie(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:ie(v)?v:v===null?false:typeof v=='number'?!!v:(u=>u=='TRUE'?true:u=='FALSE'?false:q1)(v.toUpperCase());
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Z=(v,w)=>v===null?(typeof w=='number'?0:typeof w=='string'?'':false):v;
const O=(a,b)=>{a=Z(a,b);b=Z(b,a);const x=K(a),y=K(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const Y=(a,b)=>a!==null&&b!==null&&!ie(a)&&!ie(b)&&typeof a==typeof b;
const L=(v,l,t)=>{let f=-1,k=0;for(const x of l){if(Y(x,v)){const o=O(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}k++}return f};
const Q=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d{1,3}(?::\$?[A-Z]\$?\d{1,3})?)(?![\w.(])|([A-Za-z_][\w.]*)|([<>=]+|[-+*/^&%(),]))/y;
function tok(s){const o=[];let a=0;Q.lastIndex=0;while(a<s.length){if(!s.slice(a).trim())break;Q.lastIndex=a;const m=Q.exec(s);if(!m)throw 0;a=Q.lastIndex;let j=1;while(m[j]===undefined)j++;const v=m[j];o.push(['nsrwo'[j-1],j==1?+v:j==2?v.slice(1,-1).replaceAll('""','"'):j==3?v.replaceAll('$',''):j==4?v.toUpperCase():v])}return o}
function parse(f){const t=tok(f);let i=0;const isO=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v;
const lv=['^','*/','+-','&','=<>><=>='];
const rd=d=>{let a=d?rd(d-1):pc();while(t[i]&&t[i][0]=='o'&&lv[d].includes(t[i][1])){const o=t[i++][1];a=['b',o,a,d?rd(d-1):pc()]}return a};
const cp=()=>rd(4);
const prim=()=>{const x=t[i++];if(!x)throw 0;if(x[0]=='n'||x[0]=='s')return['l',x[1]];
if(x[0]=='r'){const p=x[1].split(':'),a=p.map(s=>[s.charCodeAt(0)-64,+s.slice(1)]);return p.length==1?['r',...a[0]]:['g',Math.min(a[0][0],a[1][0]),Math.min(a[0][1],a[1][1]),Math.max(a[0][0],a[1][0]),Math.max(a[0][1],a[1][1])]}
if(x[0]=='w'){if(isO('(')){i++;const a=[];while(!isO(')')){a.push(cp());if(isO(','))i++;else break}if(!isO(')'))throw 0;i++;return['f',x[1],a]}return x[1]=='TRUE'||x[1]=='FALSE'?['l',x[1]=='TRUE']:['w',x[1]]}
if(x[0]=='o'&&x[1]=='('){const e=cp();if(!isO(')'))throw 0;i++;return e}throw 0};
const un=()=>{if(isO('-')||isO('+')){const o=t[i++][1];return['u',o,un()]}return prim()};
const pc=()=>{let a=un();while(isO('%')){i++;a=['p',a]}return a};
const r=cp();if(i<t.length)throw 0;return r}
const cv=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
function M(cells){
const at=[];
for(const[,c,r,s]of cells){const f=s[0]=='=';at[r*32+c]=[c,r,f,f&&parse(s.slice(1)),f?undefined:cv(s)]}
const fs=at.filter(x=>x&&x[2]);
const dep=new Map();
for(const x of fs){const o=new Set();const wk=n=>{const k=n[0];if(k=='r'){const y=at[n[2]*32+n[1]];if(y&&y[2])o.add(y)}else if(k=='g'){for(const y of fs)if(y[0]>=n[1]&&y[0]<=n[3]&&y[1]>=n[2]&&y[1]<=n[4])o.add(y)}else if('bupf'.includes(k))for(const a of k=='b'?[n[2],n[3]]:k=='f'?n[2]:[n[k=='u'?2:1]])wk(a)};wk(x[3]);dep.set(x,o)}
const circ=new Set();
for(const x of fs){const sn=new Set([x]),st=[x];let c=0;while(st.length){const v=st.pop();for(const w of dep.get(v))if(sn.has(w)){if(w===x)c=1}else{sn.add(w);st.push(w)}}if(c)circ.add(x)}
const val=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x[2]||circ.has(x))return x[2]?q6:x[4];if(x[4]==null){const v=ev(x[3]);x[4]=v===null?0:v}return x[4]};
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(val(c,r));return o};
const H=x=>W(N(ev(x)));
const ns=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of co(q))if(ie(v))return v;else if(typeof v=='number')o.push(v)}else{const v=N(ev(n));if(ie(v))return v;o.push(v)}}return o};
const ag=(a,w)=>{const x=ns(a);if(ie(x))return x;let s=w<2?0:x.length?x[0]:0;for(const v of x)s=w<2?s+v:w==2?Math.min(s,v):Math.max(s,v);return w<2?(w?x.length?fin(s/x.length):q0:fin(s)):s};
const ac=(a,l,h)=>a.length<l||a.length>h?q1:0;
const vl=(a,l,h)=>{const z=ac(a,l,h);if(z)return z;const v=ev(a[0]);if(ie(v))return v;if(v===null)return q4;const q=rc(a[1]);if(!q)return q1;return[v,q]};
const sd=(a,l)=>{const z=ac(a,1,2);if(z)return z;const t=T(ev(a[0]));if(ie(t))return t;const n=a.length==2?H(a[1]):1;if(ie(n))return n;if(n<0)return q1;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{const z=ac(a,1,1);if(z)return z;let n=N(ev(a[0]));if(ie(n))return n;n=Math.floor(n);if(n<61||n>2958465)return q5;const d=new Date(-2209161600000+n*864e5).toISOString();return[+d.slice(0,4),+d.slice(5,7),+d.slice(8,10)][k]};
const FN={SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))if(typeof v=='number')n++}else{const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!ie(N(v))))n++}}return n},
IF:a=>{const z=ac(a,2,3);if(z)return z;const c=B(ev(a[0]));if(ie(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{const r=vl(a,3,4);if(r.e)return r;const[v,q]=r;const col=H(a[2]);if(ie(col))return col;const ap=a.length==4?B(ev(a[3])):true;if(ie(ap))return ap;if(col<1)return q1;if(col>q[3]-q[1]+1)return q2;const k=L(v,co(['g',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return q4;return val(q[1]+col-1,q[2]+k)},
INDEX:a=>{const z=ac(a,2,3);if(z)return z;const q=rc(a[0]);if(!q)return q1;let row=H(a[1]);if(ie(row))return row;let col=1;if(a.length==3){col=H(a[2]);if(ie(col))return col}else if(q[2]==q[4]&&q[3]>q[1]){col=row;row=1}if(row<1||col<1)return q1;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return q2;return val(q[1]+col-1,q[2]+row-1)},
MATCH:a=>{const r=vl(a,2,3);if(r.e)return r;const[v,q]=r;let t=1;if(a.length==3){t=H(a[2]);if(ie(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return q4;const k=L(v,co(q),t);return k<0?q4:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)]){const t=T(v);if(ie(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const z=ac(a,1,1);if(z)return z;const t=T(ev(a[0]));return ie(t)?t:t.length},
DATE:a=>{const z=ac(a,3,3);if(z)return z;const p=a.map(H);const g=p.find(ie);if(g)return g;const[y,m,d]=p;if(y<1900||y>9999)return q5;const s=(Date.UTC(y,m-1,d)+2209161600000)/864e5;return s>=61&&s<=2958465?s:q5},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const be=(op,a,b)=>{if(op=='&'){const s=T(a),t=T(b);return ie(s)?s:ie(t)?t:s+t}
if('=<>'.includes(op[0])){if(ie(a))return a;if(ie(b))return b;const o=O(a,b);return[o==0,o!=0,o<0,o>0,o<=0,o>=0][['=','<>','<','>','<=','>='].indexOf(op)]}
const x=N(a),y=N(b);if(ie(x))return x;if(ie(y))return y;
if(op=='/')return y==0?q0:fin(x/y);
const r={'+':x+y,'-':x-y,'*':x*y,'^':Math.pow(x,y)}[op];
if(op=='^'){if(x==0)return y==0?q5:y<0?q0:0;if(Number.isNaN(r))return q5}
return fin(r)};
const ev=n=>{const k=n[0];return k=='l'?n[1]:k=='r'?val(n[1],n[2]):k=='g'?q1:k=='w'?q3:k=='u'?(v=>n[1]=='+'?v:(x=>ie(x)?x:x==0?0:-x)(N(v)))(ev(n[2])):k=='p'?(x=>ie(x)?x:x/100)(N(ev(n[1]))):k=='f'?(FN[n[1]]||(()=>q3))(n[2]):be(n[1],ev(n[2]),ev(n[3]))};
return val}
const fv=v=>ie(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0);
for(const id of fs.readdirSync(I)){const cl=[];for(const ln of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(ln){const p=ln.split('\t'),r=p[0];cl.push([r,r.charCodeAt(0)-64,+r.slice(1),p[1]])}}const v=M(cl);let s='';for(const x of cl)if(x[3][0]=='=')s+=x[0]+'\t'+fv(v(x[1],x[2]))+'\n';const o=U+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',s)}
