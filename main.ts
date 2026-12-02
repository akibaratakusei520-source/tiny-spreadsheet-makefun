import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const D0={e:'#DIV/0!'},U0={e:'#VALUE!'},R0={e:'#REF!'},N0={e:'#NAME?'},A0={e:'#N/A'},M0={e:'#NUM!'},C0={e:'#CIRC!'};
const e=v=>v&&typeof v=='object',f=x=>Number.isFinite(x)?x:M0,K=(c,r)=>r*32+c,Q=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
const O=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function Y(s){let o=[],a=0;for(;a<s.length;){T.lastIndex=a;let m=T.exec(s);if(!m)break;a=T.lastIndex;let k=1;while(m[k]===undefined)k++;o.push(k==1?['l',+m[1]]:k==2?['l',m[2].slice(1,-1).replaceAll('""','"')]:k==3?['r',m[3].replaceAll('$','')]:k==4?['w',m[4].toUpperCase()]:m[5])}return o}
function P(s){let t=Y(s),i=0,L=['=<><=>=','&','+-','*/','^'];const j=v=>t[i]===v,x=v=>{if(!j(v))throw 0;i++},q=()=>{let z=t[i++];if(!z)throw 0;if(z[0]=='l')return z;if(z[0]=='r'){let p=z[1].split(':');if(p.length<2){let d=Q(p[0]);return['r',d.c,d.r]}let a=Q(p[0]),b=Q(p[1]);return['g',Math.min(a.c,b.c),Math.min(a.r,b.r),Math.max(a.c,b.c),Math.max(a.r,b.r)]}if(z[0]=='w'){if(j('(')){i++;let A=[];if(!j(')'))for(;A.push(G(0)),j(',');)i++;x(')');return['f',z[1],A]}if(z[1]=='TRUE'||z[1]=='FALSE')return['l',z[1]=='TRUE'];return['n',z[1]]}if(z=='('){let d=G(0);x(')');return d}throw 0},u=()=>j('-')||j('+')?['u',t[i++],u()]:q(),z=()=>{let a=u();for(;j('%');i++)a=['p',a];return a},G=d=>{if(d>4)return z();let a=G(d+1);for(;L[d].includes(t[i]);)a=['b',t[i++],a,G(d+1)];return a};let r=G(0);if(t[i])throw 0;return r}
const R=(y,m,d)=>Math.floor(Date.UTC(y,m-1,d)/864e5);
const C=z=>{let d=new Date(z*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
const G=R(1899,12,30);
function S(L){let a={};for(let l of L){let F=l.content[0]=='=',c=l.content;a[K(l.c,l.r)]={...l,F,A:F?P(c.slice(1)):null,V:F?undefined:O(c)}}
let M=Object.values(a).filter(x=>x.F);
for(let x of M){let o=new Set();for(let z of Y(x.content.slice(1))){if(z[0]!='r')continue;let q=z[1].split(':');if(q.length<2){let d=Q(q[0]),g=a[K(d.c,d.r)];g&&g.F&&o.add(g)}else{let s=Q(q[0]),t=Q(q[1]);if(s.c>t.c)[s,t]=[t,s];if(s.r>t.r)[s.r,t.r]=[t.r,s.r];for(let g of M)g.c>=s.c&&g.c<=t.c&&g.r>=s.r&&g.r<=t.r&&o.add(g)}}x.D=o}
let H=new Set();
for(let x of M){let j=new Set([x]),V=v=>{for(let w of v.D){if(w===x)H.add(x);else!j.has(w)&&(j.add(w),V(w))}};V(x)}
let v=(c,r)=>{let x=a[K(c,r)];if(!x||!x.F)return x?x.V:null;if(H.has(x))return C0;x.V??=V(x.A)??0;return x.V};
const J=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let n=q=>{if(typeof q!='string')return typeof q=='number'?q:e(q)?q:q?1:0;let m=J.exec(q);return m?+m[1]/(m[2]?100:1):U0};
let t=q=>q===0?'0':''+Number(q.toPrecision(15));
let s=q=>typeof q!='number'?typeof q=='string'?q:q===null?'':e(q)?q:q?'TRUE':'FALSE':t(q);
let b=q=>typeof q!='string'?typeof q=='boolean'?q:e(q)?q:q===null?false:q!==0:({TRUE:true,FALSE:false})[q.toUpperCase()]??U0;
let r=q=>typeof q=='number'?0:typeof q=='string'?1:2;
let z=q=>({number:0,string:''})[typeof q]??false;
let o=(a,b)=>{if(a===null)a=z(b);if(b===null)b=z(a);let x=r(a)-r(b);if(x)return x<0?-1:1;if(r(a)==1){let p=a.toLowerCase(),q=b.toLowerCase();return(p>q)-(p<q)}return(a>b)-(a<b)};
let g=q=>q[0]=='g'?q:q[0]=='r'?['g',q[1],q[2],q[1],q[2]]:null;
let y=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(v(c,r));return o};
let u=A=>{let o=[];for(let a of A){let q=g(a);if(q){for(let x of y(q)){if(e(x))return x;typeof x=='number'&&o.push(x)}}else{let x=n(V(a));if(e(x))return x;o.push(x)}}return o};
let k=(L,T,z)=>{let x=-1,j=0;for(let w of T){if(w!==null&&!e(w)&&r(w)==r(L)){let q=o(w,L);if(z==0?q==0:z>0?q<=0:q>=0){if(z==0)return j;x=j}else if(z)break}j++}return x};
let X=a=>{let q=n(V(a));return e(q)?q:Math.trunc(q)};
let c=(A,l,h)=>A.length>=l&&A.length<=h;
function d(A,l){if(!c(A,1,2))return U0;let q=s(V(A[0]));if(e(q))return q;let m=A.length==2?X(A[1]):1;if(e(m))return m;if(m<0)return U0;return l?q.slice(0,m):m?q.slice(-m):''}
function p(A,k){if(!c(A,1,1))return U0;let x=n(V(A[0]));if(e(x))return x;x=Math.floor(x);if(x<61|x>2958465)return M0;return C(x+G)[k]}
let Q2=(A,m)=>{let x=u(A);if(!Array.isArray(x))return x;let s=m<2?0:x[0]??0;for(let q of x)s=m<2?s+q:m==2?q<s?q:s:q>s?q:s;return m==0?f(s):m==1?x.length?f(s/x.length):D0:s};
let F={SUM:A=>Q2(A,0),AVERAGE:A=>Q2(A,1),MIN:A=>Q2(A,2),MAX:A=>Q2(A,3),COUNT:A=>{let N=0;for(let a of A){let q=g(a);if(q){for(let x of y(q))if(typeof x=='number')N++;continue}let x=V(a);if(x!==null&&typeof x!='object'&&!e(n(x)))N++}return N},IF:A=>{if(!c(A,2,3))return U0;let z=b(V(A[0]));if(e(z))return z;return z?V(A[1]):A.length==3?V(A[2]):false},VLOOKUP:A=>{let L=V(A[0]);if(e(L))return L;if(L===null)return A0;let q=g(A[1]);if(!q)return U0;let C=X(A[2]);if(e(C))return C;let T=A.length==4?b(V(A[3])):true;if(e(T))return T;if(C<1)return U0;if(C>q[3]-q[1]+1)return R0;let K=k(L,y(['g',q[1],q[2],q[1],q[4]]),T?1:0);if(K<0)return A0;return v(q[1]+C-1,q[2]+K)},INDEX:A=>{if(!c(A,2,3))return U0;let q=g(A[0]);if(!q)return U0;let C=X(A[1]);if(e(C))return C;let T=1;if(A.length==3){T=X(A[2]);if(e(T))return T}else if(q[2]==q[4]&q[3]>q[1]){T=C;C=1}if(C<1|T<1)return U0;if(C>q[4]-q[2]+1|T>q[3]-q[1]+1)return R0;return v(q[1]+T-1,q[2]+C-1)},MATCH:A=>{let L=V(A[0]);if(e(L))return L;if(L===null)return A0;let q=g(A[1]);if(!q)return U0;let z=A.length==3?X(A[2]):1;if(e(z))return z;z=Math.sign(z);if(q[2]!=q[4]&q[1]!=q[3])return A0;let K=k(L,y(q),z);return K<0?A0:K+1},CONCAT:A=>{let N='';for(let a of A){let q=g(a);for(let x of q?y(q):[V(a)]){let t=s(x);if(e(t))return t;N+=t}}return N},LEFT:A=>d(A,1),RIGHT:A=>d(A,0),LEN:A=>{if(!c(A,1,1))return U0;let q=s(V(A[0]));return e(q)?q:q.length},DATE:A=>{if(!c(A,3,3))return U0;let[Y,M,D]=A.map(X);for(let x of[Y,M,D])if(e(x))return x;if(Y<1900|Y>9999)return M0;let s=R(Y,M,1)+D-1-G;if(!(s>=61&s<=2958465))return M0;return s},YEAR:A=>p(A,0),MONTH:A=>p(A,1),DAY:A=>p(A,2)};
function V(N){switch(N[0]){case'l':return N[1];case'r':return v(N[1],N[2]);case'g':return U0;case'n':return N0;case'u':{let q=V(N[2]);if(N[1]=='+')return q;let x=n(q);return e(x)?x:x==0?0:-x}case'p':{let x=n(V(N[1]));return e(x)?x:x/100}case'f':{let q=F[N[1]];return q?q(N[2]):N0}case'b':return Z(N[1],V(N[2]),V(N[3]))}throw 0}
function Z(op,a,b){if(op=='&'){let x=s(a);if(e(x))return x;let y=s(b);return e(y)?y:x+y}if('=<><=>='.includes(op)){if(e(a))return a;if(e(b))return b;let z=o(a,b);return z==0?op[0]=='='||op[1]=='=':z<0?op[0]=='<'||op=='<>':op[0]=='>'||op=='<>'}let x=n(a);if(e(x))return x;let y=n(b);if(e(y))return y;if(op=='/')return y==0?D0:f(x/y);if(op!='^')return f(op=='+'?x+y:op=='-'?x-y:x*y);if(x==0)return y==0?M0:y<0?D0:0;let p=x**y;return p!=p?M0:f(p)}
return v}
const M=q=>e(q)?q.e:typeof q=='boolean'?q?'TRUE':'FALSE':typeof q=='string'?JSON.stringify(q):''+q;
const I=process.env.MAKEFUN_INPUT_DIR??'/input',U=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(let d of readdirSync(I).sort()){let L=[],s,P=I+'/'+d,W=U+'/'+d;for(let l of readFileSync(P+'/workbook.txt','utf8').split('\n')){if(!l)continue;let p=l.split('\t'),m=/^([A-Z])([1-9]\d{0,2})$/.exec(p[0]);if(!m)throw 0;L.push({ref:m[0],c:m[1].charCodeAt(0)-64,r:+m[2],content:p[1]})}s=S(L);let o=L.filter(x=>x.content[0]=='=').map(x=>x.ref+'\t'+M(s(x.c,x.r))+'\n').join('');mkdirSync(W,{recursive:true});writeFileSync(W+'/values.txt',o)}
