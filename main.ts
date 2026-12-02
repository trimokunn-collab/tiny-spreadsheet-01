import{mkdirSync as mk,readdirSync as rd,readFileSync as rl,writeFileSync as wl}from'node:fs';
const[D0,VA,RF,NM,NA,NU,CI]='DIV/0! VALUE! REF! NAME? N/A NUM! CIRC!'.split` `.map(c=>({e:'#'+c})),O=v=>!!v&&R(v)==='o',R=v=>(typeof v)[0],MN=Math.min,MX=Math.max,P=process.env,TH=e=>{throw e},CC=x=>x.charCodeAt()-64,X=['x'];
let F,V,S;
const TP=v=>{const m=/^[+-]?(\d*)(\.(\d*))?([eE][+-]?\d+)? *(%?)$/.exec(v.trim());(!m||m[1]===''&&!m[3])&&TH(VA);const n=parseFloat(m[0].replace(/ /g,'').replace(/\.e/i,'e'));return m[5]?n/100:n},T=v=>R(v)==='n'?v:R(v)==='b'?v?1:0:v===null?0:O(v)?TH(v):TP(v),U=v=>R(v)==='s'?v:v===null?'':R(v)==='b'?v?'TRUE':'FALSE':''+ +v.toPrecision(15),B=v=>R(v)==='b'?v:R(v)==='n'?v!==0:v===null?false:/^(true|false)$/i.test(v)?/^t/i.test(v):TH(VA),Z=v=>R(v)==='n'?0:R(v)==='s'?'':false;
const C=(a,b)=>{a===null&&(a=b===null?0:Z(b));b===null&&(b=Z(a));const ra='nsb'.indexOf(R(a)),rb='nsb'.indexOf(R(b));if(ra!==rb)return ra<rb?-1:1;ra===1&&(a=a.toLowerCase(),b=b.toLowerCase());return ra===2?a===b?0:a?1:-1:a<b?-1:a>b?1:0};
const LV=['= <> < > <= >=','&','+-','*/','^'],D=n=>n[0]==='r'?[n[1],n[2],n[1],n[2]]:[n[1],n[2],n[3],n[4]],E=n=>'rg'.includes(n[0]);
const PS=s=>{const t=[];let i=0;while(i<s.length){if(s[i]===' ')i++;else{const m=/^"((?:[^"]|"")*)"|^\d+(?:\.\d+)?|^\$?([A-Z])\$?([1-9]\d{0,2})(?!\w)( *: *(\$?([A-Z])\$?([1-9]\d{0,2})(?!\w))?)?|^[A-Za-z][A-Za-z0-9]*|^(?:<=|<>|>=)/.exec(s.slice(i));if(m){const c1=CC(m[2]||'A'),c2=CC(m[6]||'A');t.push(m[1]!=null?['s',m[1].replace(/""/g,'"')]:m[2]?m[6]?['g',MN(c1,c2),MN(+m[3],+m[7]),MX(c1,c2),MX(+m[3],+m[7])]:m[4]?X:['r',c1,+m[3]]:/\d/.test(s[i])?['n',+m[0]]:s[i]>'@'?['w',m[0]]:m[0]);i+=m[0].length}else{t.push(s[i]);i++}}}
let p=0;const N=()=>t[p++];S=[];
const PR=()=>{const x=N()||X;if(E(x))S.push(D(x));if('nsxrg'.includes(x[0]))return x
if(x[0]==='w'){const u=x[1].toUpperCase();if(t[p]==='('){N();const A=[];if(t[p]!==')')do{A.push(P(0))}while(t[p]===','&&N());t[p]===')'&&N();return['f',u,A]}
return u==='TRUE'||u==='FALSE'?['b',u==='TRUE']:X}
if(x==='('){const e=P(0);t[p]===')'&&N();return e}
return X};
const P=l=>{if(l>4){if('-+'.includes(t[p]))return['u',N(),P(5)];let x=PR();while(t[p]==='%'){N();x=['u','%',x]}return x}
let x=P(l+1);while(LV[l].includes(t[p]))x=['o',N(),x,P(l+1)];return x};
return P(0)};
const J=k=>{const f=F[k];if(f&&f[3])return CI;if(k in V)return V[k];if(!f)return null;try{V[k]=Y(f[0])??0}catch(e){if(!O(e))throw e;V[k]=e}
return V[k]},K=n=>{const[a,b,e,d]=D(n),o=[];for(let r=b;r<=d;r++)for(let c=a;c<=e;c++)o.push(J(c*1000+r));return o},Q=a=>Math.trunc(T(Y(a))),M=(l,a,b)=>{(l<a||l>b)&&TH(VA)},PW=(a,b)=>a===0?b===0?TH(NU):b<0?TH(D0):0:Math.pow(a,b);
const Y=n=>{const k=n[0];if('nsb'.includes(k))return n[1];'xg'.includes(k)&&TH(k==='x'?NM:VA);
if(k==='u'){const v=Y(n[2]);return n[1]==='+'?v:n[1]==='%'?T(v)/100:-T(v)}
if(k==='o'){const op=n[1];if(op==='&')return U(Y(n[2]))+U(Y(n[3]));
if(LV[0].includes(op)){const c=C(Y(n[2]),Y(n[3]));return[c===0,c!==0,c<0,c>0,c<=0,c>=0][LV[0].split` `.indexOf(op)]}
const a=T(Y(n[2])),b=T(Y(n[3])),x=op==='+'?a+b:op==='-'?a-b:op==='*'?a*b:op==='/'?b===0?TH(D0):a/b:PW(a,b);return isFinite(x)?x:TH(NU)}
const v=k==='r'?J(n[1]*1000+n[2]):CL(n[1],n[2]);return O(v)?TH(v):v};
const CL=(nm,A)=>{const f='SUM AVERAGE MIN MAX CONCAT COUNT IF VLOOKUP MATCH INDEX LEFT RIGHT LEN DATE YEAR MONTH DAY'.split` `.indexOf(nm),L=A.length;f<0&&TH(NM);
if(f<6){const z=[];let s='',n=0;
for(const a of A){if(E(a))for(const v of K(a))f===5?R(v)==='n'&&n++:(O(v)&&TH(v),f===4?s+=U(v):R(v)==='n'&&z.push(v));
else if(f===5){try{const v=Y(a);R(v)==='s'&&T(v);v!==null&&n++}catch(e){if(!O(e))throw e}}
else{const v=Y(a);O(v)&&TH(v);f===4?s+=U(v):z.push(T(v))}}
if(f>3)return f===4?s:n;
if(f>1)return z.length?(f===2?MN:MX)(...z):0;
let t=0;for(const x of z)isFinite(t+=x)||TH(NU);
return f===0?t:z.length?t/z.length:TH(D0)}
if(f===6){M(L,2,3);return B(Y(A[0]))?Y(A[1]):L===3?Y(A[2]):false}
if(f>6&&f<10){M(L,f===7?3:2,f===7?4:3);
let v,o,p,t;f===9?E(A[0])||TH(VA):(v=Y(A[0]),v===null&&TH(NA),E(A[1])||TH(VA));
const[a,b,e,d]=D(A[f===9?0:1]),h=d-b+1,w=e-a+1;
if(f===9){const n=Q(A[1]);o=L===2&&h===1&&w>1?1:n;p=L===2?o===1?n:1:Q(A[2]);(o<1||p<1)&&TH(VA);(o>h||p>w)&&TH(RF)}
else{if(f===7){p=Q(A[2]);t=L===4?B(Y(A[3]))?1:0:1;p<1&&TH(VA);p>w&&TH(RF)}
else{t=L===3?Math.sign(Q(A[2])):1;h>1&&w>1&&TH(NA)}
const q=K(f===7?['g',a,b,a,d]:A[1]);let i=-1;
for(let j=0;j<q.length;j++){const c=q[j];if(c!==null&&!O(c)&&R(c)===R(v)){const k=C(c,v);t===0?k===0&&(i=j,j=q.length):t*k>0?j=q.length:i=j}}
i<0&&TH(NA);if(f===8)return i+1;o=i+1}
return J((a+p-1)*1000+b+o-1)}
if(f>9){if(f===13){M(L,3,3);const y=Q(A[0]),m=Q(A[1]),d=Q(A[2]);(y<1900||y>9999)&&TH(NU);const s=Date.UTC(y,m-1,d)/864e5+25569;(s<61||s>2958465)&&TH(NU);s!==s&&isFinite(m)&&y+m+d===y+m+d&&TH(NU);return s}
M(L,1,f<12?2:1);
if(f>13){const s=T(Y(A[0]))|0;(s<61||s>2958465)&&TH(NU);const d=new Date((s-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][f-14]}
const s=U(Y(A[0]));if(f===12)return s.length;const n=L===2?Q(A[1]):1;n<0&&TH(VA);return f===10?s.slice(0,n):s.slice(-n||s.length)}};
const RW=t=>{F={};V={};const G=[];
for(const l of t.split('\n'))if(l){const i=l.indexOf('\t'),r=l.slice(0,i),c=l.slice(i+1),y=CC(r)*1000+ +r.slice(1);
if(c[0]==='='){F[y]=[PS(c.slice(1)),S];G.push([r,y])}
else V[y]=c[0]==="'"?c.slice(1):c==='TRUE'?true:c==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c}
for(const[,y]of G){const g=[];for(const[a,b,e,d]of F[y][1])for(let r=b;r<=d;r++)for(let c=a;c<=e;c++)F[c*1000+r]&&g.push(c*1000+r);F[y][2]=g}
for(const[,y]of G){const s=new Set(),w=[...F[y][2]];while(w.length){const k=w.pop();if(k===y){F[y][3]=true;break}s.has(k)||(s.add(k),w.push(...F[k][2]))}}
return G.map(([r,y])=>r+'\t'+(v=>O(v)?v.e:R(v)==='b'?v?'TRUE':'FALSE':R(v)==='s'?JSON.stringify(v):v===null?'0':String(v))(J(y))+'\n').join('')};
const I=P.MAKEFUN_INPUT_DIR??'/input',Od=P.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of rd(I)){const d=Od+'/'+id;mk(d,{recursive:true});wl(d+'/values.txt',RW(rl(I+'/'+id+'/workbook.txt','utf8')))}
