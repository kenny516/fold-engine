// fold-engine hosted server. Built from src/ and remote/src/ by `npm run build`.
var Ar=Object.create;var oo=Object.defineProperty;var Tr=Object.getOwnPropertyDescriptor;var Rr=Object.getOwnPropertyNames;var Ir=Object.getPrototypeOf,Br=Object.prototype.hasOwnProperty;var ro=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}};var Lr=(e,n,t,o)=>{if(n&&typeof n=="object"||typeof n=="function")for(let i of Rr(n))!Br.call(e,i)&&i!==t&&oo(e,i,{get:()=>n[i],enumerable:!(o=Tr(n,i))||o.enumerable});return e};var cn=(e,n,t)=>(t=e!=null?Ar(Ir(e)):{},Lr(n||!e||!e.__esModule?oo(t,"default",{value:e,enumerable:!0}):t,e));var io=ro((un,dn)=>{/**
 * splaytree v3.2.4
 * Fast Splay tree for Node and browser
 *
 * @author Alexander Milevski <alex@milevski.co>
 * @license MIT
 * @preserve
 */(function(e,n){typeof un=="object"&&typeof dn<"u"?dn.exports=n():typeof define=="function"&&define.amd?define([],n):(e=typeof globalThis<"u"?globalThis:e||self,e.SplayTree=n())})(un,function(){var e=class{constructor(p,f){this.next=null,this.key=p,this.data=f,this.left=null,this.right=null}};function n(p,f){return p>f?1:p<f?-1:0}function t(p,f,b){let v=new e(null,null),M=v,$=v;for(;;){let y=b(p,f.key);if(y<0){if(f.left===null)break;if(b(p,f.left.key)<0){let _=f.left;if(f.left=_.right,_.right=f,f=_,f.left===null)break}$.left=f,$=f,f=f.left}else if(y>0){if(f.right===null)break;if(b(p,f.right.key)>0){let _=f.right;if(f.right=_.left,_.left=f,f=_,f.right===null)break}M.right=f,M=f,f=f.right}else break}return M.right=f.left,$.left=f.right,f.left=v.right,f.right=v.left,f}function o(p,f,b,v){let M=new e(p,f);if(b===null)return M.left=M.right=null,M;b=t(p,b,v);let $=v(p,b.key);return $<0?(M.left=b.left,M.right=b,b.left=null):$>=0&&(M.right=b.right,M.left=b,b.right=null),M}function i(p,f,b){let v=null,M=null;if(f){f=t(p,f,b);let $=b(f.key,p);$===0?(v=f.left,M=f.right):$<0?(M=f.right,f.right=null,v=f):(v=f.left,f.left=null,M=f)}return{left:v,right:M}}function r(p,f,b){return f===null?p:(p===null||(f=t(p.key,f,b),f.left=p),f)}function s(p,f,b,v,M){if(p){v(`${f}${b?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 "}${M(p)}
`);let $=f+(b?"    ":"\u2502   ");p.left&&s(p.left,$,!1,v,M),p.right&&s(p.right,$,!0,v,M)}}var a=class{constructor(p=n){this._root=null,this._size=0,this._comparator=p}insert(p,f){return this._size++,this._root=o(p,f,this._root,this._comparator)}add(p,f){let b=new e(p,f);this._root===null&&(b.left=b.right=null,this._size++,this._root=b);let v=this._comparator,M=t(p,this._root,v),$=v(p,M.key);return $===0?this._root=M:($<0?(b.left=M.left,b.right=M,M.left=null):$>0&&(b.right=M.right,b.left=M,M.right=null),this._size++,this._root=b),this._root}remove(p){this._root=this._remove(p,this._root,this._comparator)}_remove(p,f,b){let v;return f===null?null:(f=t(p,f,b),b(p,f.key)===0?(f.left===null?v=f.right:(v=t(p,f.left,b),v.right=f.right),this._size--,v):f)}pop(){let p=this._root;if(p){for(;p.left;)p=p.left;return this._root=t(p.key,this._root,this._comparator),this._root=this._remove(p.key,this._root,this._comparator),{key:p.key,data:p.data}}return null}findStatic(p){let f=this._root,b=this._comparator;for(;f;){let v=b(p,f.key);if(v===0)return f;f=v<0?f.left:f.right}return null}find(p){return this._root&&(this._root=t(p,this._root,this._comparator),this._comparator(p,this._root.key)!==0)?null:this._root}contains(p){let f=this._root,b=this._comparator;for(;f;){let v=b(p,f.key);if(v===0)return!0;f=v<0?f.left:f.right}return!1}forEach(p,f){let b=this._root,v=[],M=!1;for(;!M;)b===null?v.length===0?M=!0:(b=v.pop(),p.call(f,b),b=b.right):(v.push(b),b=b.left);return this}range(p,f,b,v){let M=[],$=this._comparator,y=this._root,_;for(;M.length!==0||y;)if(y)M.push(y),y=y.left;else{if(y=M.pop(),_=$(y.key,f),_>0)break;if($(y.key,p)>=0&&b.call(v,y))return this;y=y.right}return this}keys(){let p=[];return this.forEach(({key:f})=>{p.push(f)}),p}values(){let p=[];return this.forEach(({data:f})=>{p.push(f)}),p}min(){return this._root?this.minNode(this._root).key:null}max(){return this._root?this.maxNode(this._root).key:null}minNode(p=this._root){if(p)for(;p.left;)p=p.left;return p}maxNode(p=this._root){if(p)for(;p.right;)p=p.right;return p}at(p){let f=this._root,b=!1,v=0,M=[];for(;!b;)if(f)M.push(f),f=f.left;else if(M.length>0){if(f=M.pop(),v===p)return f;v++,f=f.right}else b=!0;return null}next(p){let f=this._root,b=null;if(p.right){for(b=p.right;b.left;)b=b.left;return b}let v=this._comparator;for(;f;){let M=v(p.key,f.key);if(M===0)break;M<0?(b=f,f=f.left):f=f.right}return b}prev(p){let f=this._root,b=null;if(p.left!==null){for(b=p.left;b.right;)b=b.right;return b}let v=this._comparator;for(;f;){let M=v(p.key,f.key);if(M===0)break;M<0?f=f.left:(b=f,f=f.right)}return b}clear(){return this._root=null,this._size=0,this}toList(){return h(this._root)}load(p,f=[],b=!1){let v=p.length,M=this._comparator;if(b&&g(p,f,0,v-1,M),this._root===null)this._root=c(p,f,0,v),this._size=v;else{let $=m(this.toList(),u(p,f),M);v=this._size+v,this._root=d({head:$},0,v),this._size=v}return this}isEmpty(){return this._root===null}get size(){return this._size}get root(){return this._root}toString(p=f=>String(f.key)){let f=[];return s(this._root,"",!0,b=>f.push(b),p),f.join("")}update(p,f,b){let v=this._comparator;this._root===null?this._size++:(this._root=t(p,this._root,v),v(p,this._root.key)!==0&&this._size++);let{left:M,right:$}=i(p,this._root,v);v(p,f)<0?$=o(f,b,$,v):M=o(f,b,M,v),this._root=r(M,$,v)}split(p){return i(p,this._root,this._comparator)}*[Symbol.iterator](){let p=this._root,f=[],b=!1;for(;!b;)p===null?f.length===0?b=!0:(p=f.pop(),yield p,p=p.right):(f.push(p),p=p.left)}};function c(p,f,b,v){let M=v-b;if(M>0){let $=b+Math.floor(M/2),y=p[$],_=f[$],N=new e(y,_);return N.left=c(p,f,b,$),N.right=c(p,f,$+1,v),N}return null}function u(p,f){let b=new e(null,null),v=b;for(let M=0;M<p.length;M++)v=v.next=new e(p[M],f[M]);return v.next=null,b.next}function h(p){let f=p,b=[],v=!1,M=new e(null,null),$=M;for(;!v;)f?(b.push(f),f=f.left):b.length>0?(f=$=$.next=b.pop(),f=f.right):v=!0;return $.next=null,M.next}function d(p,f,b){let v=b-f;if(v>0){let M=f+Math.floor(v/2),$=d(p,f,M),y=p.head;return y.left=$,p.head=p.head.next,y.right=d(p,M+1,b),y}return null}function m(p,f,b){let v=new e(null,null),M=v,$=p,y=f;for(;$!==null&&y!==null;)b($.key,y.key)<0?(M.next=$,$=$.next):(M.next=y,y=y.next),M=M.next;return $===null?y!==null&&(M.next=y):M.next=$,v.next}function g(p,f,b,v,M){if(b>=v)return;let $=p[b+v>>1],y=b-1,_=v+1;for(;;){do y++;while(M(p[y],$)<0);do _--;while(M(p[_],$)>0);if(y>=_)break;let N=p[y];p[y]=p[_],p[_]=N,N=f[y],f[y]=f[_],f[_]=N}g(p,f,b,_,M),g(p,f,_+1,v,M)}return a})});var qt=ro((ts,go)=>{"use strict";var Vr=io();function Nr(e){return e&&typeof e=="object"&&"default"in e?e:{default:e}}var wn=Nr(Vr),xt=(e,n)=>e.ll.x<=n.x&&n.x<=e.ur.x&&e.ll.y<=n.y&&n.y<=e.ur.y,fn=(e,n)=>{if(n.ur.x<e.ll.x||e.ur.x<n.ll.x||n.ur.y<e.ll.y||e.ur.y<n.ll.y)return null;let t=e.ll.x<n.ll.x?n.ll.x:e.ll.x,o=e.ur.x<n.ur.x?e.ur.x:n.ur.x,i=e.ll.y<n.ll.y?n.ll.y:e.ll.y,r=e.ur.y<n.ur.y?e.ur.y:n.ur.y;return{ll:{x:t,y:i},ur:{x:o,y:r}}},Ce=Number.EPSILON;Ce===void 0&&(Ce=Math.pow(2,-52));var Or=Ce*Ce,so=(e,n)=>{if(-Ce<e&&e<Ce&&-Ce<n&&n<Ce)return 0;let t=e-n;return t*t<Or*e*n?0:e<n?-1:1},mn=class{constructor(){this.reset()}reset(){this.xRounder=new Ft,this.yRounder=new Ft}round(n,t){return{x:this.xRounder.round(n),y:this.yRounder.round(t)}}},Ft=class{constructor(){this.tree=new wn.default,this.round(0)}round(n){let t=this.tree.add(n),o=this.tree.prev(t);if(o!==null&&so(t.key,o.key)===0)return this.tree.remove(n),o.key;let i=this.tree.next(t);return i!==null&&so(t.key,i.key)===0?(this.tree.remove(n),i.key):n}},bt=new mn,Be=11102230246251565e-32,he=134217729,Cr=(3+8*Be)*Be;function hn(e,n,t,o,i){let r,s,a,c,u=n[0],h=o[0],d=0,m=0;h>u==h>-u?(r=u,u=n[++d]):(r=h,h=o[++m]);let g=0;if(d<e&&m<t)for(h>u==h>-u?(s=u+r,a=r-(s-u),u=n[++d]):(s=h+r,a=r-(s-h),h=o[++m]),r=s,a!==0&&(i[g++]=a);d<e&&m<t;)h>u==h>-u?(s=r+u,c=s-r,a=r-(s-c)+(u-c),u=n[++d]):(s=r+h,c=s-r,a=r-(s-c)+(h-c),h=o[++m]),r=s,a!==0&&(i[g++]=a);for(;d<e;)s=r+u,c=s-r,a=r-(s-c)+(u-c),u=n[++d],r=s,a!==0&&(i[g++]=a);for(;m<t;)s=r+h,c=s-r,a=r-(s-c)+(h-c),h=o[++m],r=s,a!==0&&(i[g++]=a);return(r!==0||g===0)&&(i[g++]=r),g}function zr(e,n){let t=n[0];for(let o=1;o<e;o++)t+=n[o];return t}function yt(e){return new Float64Array(e)}var jr=(3+16*Be)*Be,Fr=(2+12*Be)*Be,Hr=(9+64*Be)*Be*Be,Ke=yt(4),ao=yt(8),lo=yt(12),co=yt(16),ge=yt(4);function Dr(e,n,t,o,i,r,s){let a,c,u,h,d,m,g,p,f,b,v,M,$,y,_,N,U,O,Y=e-i,J=t-i,S=n-r,E=o-r;y=Y*E,m=he*Y,g=m-(m-Y),p=Y-g,m=he*E,f=m-(m-E),b=E-f,_=p*b-(y-g*f-p*f-g*b),N=S*J,m=he*S,g=m-(m-S),p=S-g,m=he*J,f=m-(m-J),b=J-f,U=p*b-(N-g*f-p*f-g*b),v=_-U,d=_-v,Ke[0]=_-(v+d)+(d-U),M=y+v,d=M-y,$=y-(M-d)+(v-d),v=$-N,d=$-v,Ke[1]=$-(v+d)+(d-N),O=M+v,d=O-M,Ke[2]=M-(O-d)+(v-d),Ke[3]=O;let L=zr(4,Ke),R=Fr*s;if(L>=R||-L>=R||(d=e-Y,a=e-(Y+d)+(d-i),d=t-J,u=t-(J+d)+(d-i),d=n-S,c=n-(S+d)+(d-r),d=o-E,h=o-(E+d)+(d-r),a===0&&c===0&&u===0&&h===0)||(R=Hr*s+Cr*Math.abs(L),L+=Y*h+E*a-(S*u+J*c),L>=R||-L>=R))return L;y=a*E,m=he*a,g=m-(m-a),p=a-g,m=he*E,f=m-(m-E),b=E-f,_=p*b-(y-g*f-p*f-g*b),N=c*J,m=he*c,g=m-(m-c),p=c-g,m=he*J,f=m-(m-J),b=J-f,U=p*b-(N-g*f-p*f-g*b),v=_-U,d=_-v,ge[0]=_-(v+d)+(d-U),M=y+v,d=M-y,$=y-(M-d)+(v-d),v=$-N,d=$-v,ge[1]=$-(v+d)+(d-N),O=M+v,d=O-M,ge[2]=M-(O-d)+(v-d),ge[3]=O;let D=hn(4,Ke,4,ge,ao);y=Y*h,m=he*Y,g=m-(m-Y),p=Y-g,m=he*h,f=m-(m-h),b=h-f,_=p*b-(y-g*f-p*f-g*b),N=S*u,m=he*S,g=m-(m-S),p=S-g,m=he*u,f=m-(m-u),b=u-f,U=p*b-(N-g*f-p*f-g*b),v=_-U,d=_-v,ge[0]=_-(v+d)+(d-U),M=y+v,d=M-y,$=y-(M-d)+(v-d),v=$-N,d=$-v,ge[1]=$-(v+d)+(d-N),O=M+v,d=O-M,ge[2]=M-(O-d)+(v-d),ge[3]=O;let G=hn(D,ao,4,ge,lo);y=a*h,m=he*a,g=m-(m-a),p=a-g,m=he*h,f=m-(m-h),b=h-f,_=p*b-(y-g*f-p*f-g*b),N=c*u,m=he*c,g=m-(m-c),p=c-g,m=he*u,f=m-(m-u),b=u-f,U=p*b-(N-g*f-p*f-g*b),v=_-U,d=_-v,ge[0]=_-(v+d)+(d-U),M=y+v,d=M-y,$=y-(M-d)+(v-d),v=$-N,d=$-v,ge[1]=$-(v+d)+(d-N),O=M+v,d=O-M,ge[2]=M-(O-d)+(v-d),ge[3]=O;let Z=hn(G,lo,4,ge,co);return co[Z-1]}function Yr(e,n,t,o,i,r){let s=(n-r)*(t-i),a=(e-i)*(o-r),c=s-a,u=Math.abs(s+a);return Math.abs(c)>=jr*u?c:-Dr(e,n,t,o,i,r,u)}var jt=(e,n)=>e.x*n.y-e.y*n.x,mo=(e,n)=>e.x*n.x+e.y*n.y,po=(e,n,t)=>{let o=Yr(e.x,e.y,n.x,n.y,t.x,t.y);return o>0?-1:o<0?1:0},Ht=e=>Math.sqrt(mo(e,e)),Gr=(e,n,t)=>{let o={x:n.x-e.x,y:n.y-e.y},i={x:t.x-e.x,y:t.y-e.y};return jt(i,o)/Ht(i)/Ht(o)},qr=(e,n,t)=>{let o={x:n.x-e.x,y:n.y-e.y},i={x:t.x-e.x,y:t.y-e.y};return mo(i,o)/Ht(i)/Ht(o)},uo=(e,n,t)=>n.y===0?null:{x:e.x+n.x/n.y*(t-e.y),y:t},ho=(e,n,t)=>n.x===0?null:{x:t,y:e.y+n.y/n.x*(t-e.x)},Ur=(e,n,t,o)=>{if(n.x===0)return ho(t,o,e.x);if(o.x===0)return ho(e,n,t.x);if(n.y===0)return uo(t,o,e.y);if(o.y===0)return uo(e,n,t.y);let i=jt(n,o);if(i==0)return null;let r={x:t.x-e.x,y:t.y-e.y},s=jt(r,n)/i,a=jt(r,o)/i,c=e.x+a*n.x,u=t.x+s*o.x,h=e.y+a*n.y,d=t.y+s*o.y,m=(c+u)/2,g=(h+d)/2;return{x:m,y:g}},ve=class e{static compare(n,t){let o=e.comparePoints(n.point,t.point);return o!==0?o:(n.point!==t.point&&n.link(t),n.isLeft!==t.isLeft?n.isLeft?1:-1:et.compare(n.segment,t.segment))}static comparePoints(n,t){return n.x<t.x?-1:n.x>t.x?1:n.y<t.y?-1:n.y>t.y?1:0}constructor(n,t){n.events===void 0?n.events=[this]:n.events.push(this),this.point=n,this.isLeft=t}link(n){if(n.point===this.point)throw new Error("Tried to link already linked events");let t=n.point.events;for(let o=0,i=t.length;o<i;o++){let r=t[o];this.point.events.push(r),r.point=this.point}this.checkForConsuming()}checkForConsuming(){let n=this.point.events.length;for(let t=0;t<n;t++){let o=this.point.events[t];if(o.segment.consumedBy===void 0)for(let i=t+1;i<n;i++){let r=this.point.events[i];r.consumedBy===void 0&&o.otherSE.point.events===r.otherSE.point.events&&o.segment.consume(r.segment)}}}getAvailableLinkedEvents(){let n=[];for(let t=0,o=this.point.events.length;t<o;t++){let i=this.point.events[t];i!==this&&!i.segment.ringOut&&i.segment.isInResult()&&n.push(i)}return n}getLeftmostComparator(n){let t=new Map,o=i=>{let r=i.otherSE;t.set(i,{sine:Gr(this.point,n.point,r.point),cosine:qr(this.point,n.point,r.point)})};return(i,r)=>{t.has(i)||o(i),t.has(r)||o(r);let{sine:s,cosine:a}=t.get(i),{sine:c,cosine:u}=t.get(r);return s>=0&&c>=0?a<u?1:a>u?-1:0:s<0&&c<0?a<u?-1:a>u?1:0:c<s?-1:c>s?1:0}}},Xr=0,et=class e{static compare(n,t){let o=n.leftSE.point.x,i=t.leftSE.point.x,r=n.rightSE.point.x,s=t.rightSE.point.x;if(s<o)return 1;if(r<i)return-1;let a=n.leftSE.point.y,c=t.leftSE.point.y,u=n.rightSE.point.y,h=t.rightSE.point.y;if(o<i){if(c<a&&c<u)return 1;if(c>a&&c>u)return-1;let d=n.comparePoint(t.leftSE.point);if(d<0)return 1;if(d>0)return-1;let m=t.comparePoint(n.rightSE.point);return m!==0?m:-1}if(o>i){if(a<c&&a<h)return-1;if(a>c&&a>h)return 1;let d=t.comparePoint(n.leftSE.point);if(d!==0)return d;let m=n.comparePoint(t.rightSE.point);return m<0?1:m>0?-1:1}if(a<c)return-1;if(a>c)return 1;if(r<s){let d=t.comparePoint(n.rightSE.point);if(d!==0)return d}if(r>s){let d=n.comparePoint(t.rightSE.point);if(d<0)return 1;if(d>0)return-1}if(r!==s){let d=u-a,m=r-o,g=h-c,p=s-i;if(d>m&&g<p)return 1;if(d<m&&g>p)return-1}return r>s?1:r<s||u<h?-1:u>h?1:n.id<t.id?-1:n.id>t.id?1:0}constructor(n,t,o,i){this.id=++Xr,this.leftSE=n,n.segment=this,n.otherSE=t,this.rightSE=t,t.segment=this,t.otherSE=n,this.rings=o,this.windings=i}static fromRing(n,t,o){let i,r,s,a=ve.comparePoints(n,t);if(a<0)i=n,r=t,s=1;else if(a>0)i=t,r=n,s=-1;else throw new Error(`Tried to create degenerate segment at [${n.x}, ${n.y}]`);let c=new ve(i,!0),u=new ve(r,!1);return new e(c,u,[o],[s])}replaceRightSE(n){this.rightSE=n,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let n=this.leftSE.point.y,t=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:n<t?n:t},ur:{x:this.rightSE.point.x,y:n>t?n:t}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(n){return n.x===this.leftSE.point.x&&n.y===this.leftSE.point.y||n.x===this.rightSE.point.x&&n.y===this.rightSE.point.y}comparePoint(n){if(this.isAnEndpoint(n))return 0;let t=this.leftSE.point,o=this.rightSE.point,i=this.vector();if(t.x===o.x)return n.x===t.x?0:n.x<t.x?1:-1;let r=(n.y-t.y)/i.y,s=t.x+r*i.x;if(n.x===s)return 0;let a=(n.x-t.x)/i.x,c=t.y+a*i.y;return n.y===c?0:n.y<c?-1:1}getIntersection(n){let t=this.bbox(),o=n.bbox(),i=fn(t,o);if(i===null)return null;let r=this.leftSE.point,s=this.rightSE.point,a=n.leftSE.point,c=n.rightSE.point,u=xt(t,a)&&this.comparePoint(a)===0,h=xt(o,r)&&n.comparePoint(r)===0,d=xt(t,c)&&this.comparePoint(c)===0,m=xt(o,s)&&n.comparePoint(s)===0;if(h&&u)return m&&!d?s:!m&&d?c:null;if(h)return d&&r.x===c.x&&r.y===c.y?null:r;if(u)return m&&s.x===a.x&&s.y===a.y?null:a;if(m&&d)return null;if(m)return s;if(d)return c;let g=Ur(r,this.vector(),a,n.vector());return g===null||!xt(i,g)?null:bt.round(g.x,g.y)}split(n){let t=[],o=n.events!==void 0,i=new ve(n,!0),r=new ve(n,!1),s=this.rightSE;this.replaceRightSE(r),t.push(r),t.push(i);let a=new e(i,s,this.rings.slice(),this.windings.slice());return ve.comparePoints(a.leftSE.point,a.rightSE.point)>0&&a.swapEvents(),ve.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),o&&(i.checkForConsuming(),r.checkForConsuming()),t}swapEvents(){let n=this.rightSE;this.rightSE=this.leftSE,this.leftSE=n,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let t=0,o=this.windings.length;t<o;t++)this.windings[t]*=-1}consume(n){let t=this,o=n;for(;t.consumedBy;)t=t.consumedBy;for(;o.consumedBy;)o=o.consumedBy;let i=e.compare(t,o);if(i!==0){if(i>0){let r=t;t=o,o=r}if(t.prev===o){let r=t;t=o,o=r}for(let r=0,s=o.rings.length;r<s;r++){let a=o.rings[r],c=o.windings[r],u=t.rings.indexOf(a);u===-1?(t.rings.push(a),t.windings.push(c)):t.windings[u]+=c}o.rings=null,o.windings=null,o.consumedBy=t,o.leftSE.consumedBy=t.leftSE,o.rightSE.consumedBy=t.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let n=this.prev.consumedBy||this.prev;this._beforeState=n.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let n=this.beforeState();this._afterState={rings:n.rings.slice(0),windings:n.windings.slice(0),multiPolys:[]};let t=this._afterState.rings,o=this._afterState.windings,i=this._afterState.multiPolys;for(let a=0,c=this.rings.length;a<c;a++){let u=this.rings[a],h=this.windings[a],d=t.indexOf(u);d===-1?(t.push(u),o.push(h)):o[d]+=h}let r=[],s=[];for(let a=0,c=t.length;a<c;a++){if(o[a]===0)continue;let u=t[a],h=u.poly;if(s.indexOf(h)===-1)if(u.isExterior)r.push(h);else{s.indexOf(h)===-1&&s.push(h);let d=r.indexOf(u.poly);d!==-1&&r.splice(d,1)}}for(let a=0,c=r.length;a<c;a++){let u=r[a].multiPoly;i.indexOf(u)===-1&&i.push(u)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let n=this.beforeState().multiPolys,t=this.afterState().multiPolys;switch(ke.type){case"union":{let o=n.length===0,i=t.length===0;this._isInResult=o!==i;break}case"intersection":{let o,i;n.length<t.length?(o=n.length,i=t.length):(o=t.length,i=n.length),this._isInResult=i===ke.numMultiPolys&&o<i;break}case"xor":{let o=Math.abs(n.length-t.length);this._isInResult=o%2===1;break}case"difference":{let o=i=>i.length===1&&i[0].isSubject;this._isInResult=o(n)!==o(t);break}default:throw new Error(`Unrecognized operation type found ${ke.type}`)}return this._isInResult}},Dt=class{constructor(n,t,o){if(!Array.isArray(n)||n.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=t,this.isExterior=o,this.segments=[],typeof n[0][0]!="number"||typeof n[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let i=bt.round(n[0][0],n[0][1]);this.bbox={ll:{x:i.x,y:i.y},ur:{x:i.x,y:i.y}};let r=i;for(let s=1,a=n.length;s<a;s++){if(typeof n[s][0]!="number"||typeof n[s][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let c=bt.round(n[s][0],n[s][1]);c.x===r.x&&c.y===r.y||(this.segments.push(et.fromRing(r,c,this)),c.x<this.bbox.ll.x&&(this.bbox.ll.x=c.x),c.y<this.bbox.ll.y&&(this.bbox.ll.y=c.y),c.x>this.bbox.ur.x&&(this.bbox.ur.x=c.x),c.y>this.bbox.ur.y&&(this.bbox.ur.y=c.y),r=c)}(i.x!==r.x||i.y!==r.y)&&this.segments.push(et.fromRing(r,i,this))}getSweepEvents(){let n=[];for(let t=0,o=this.segments.length;t<o;t++){let i=this.segments[t];n.push(i.leftSE),n.push(i.rightSE)}return n}},gn=class{constructor(n,t){if(!Array.isArray(n))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new Dt(n[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let o=1,i=n.length;o<i;o++){let r=new Dt(n[o],this,!1);r.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=r.bbox.ll.x),r.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=r.bbox.ll.y),r.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=r.bbox.ur.x),r.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=r.bbox.ur.y),this.interiorRings.push(r)}this.multiPoly=t}getSweepEvents(){let n=this.exteriorRing.getSweepEvents();for(let t=0,o=this.interiorRings.length;t<o;t++){let i=this.interiorRings[t].getSweepEvents();for(let r=0,s=i.length;r<s;r++)n.push(i[r])}return n}},Yt=class{constructor(n,t){if(!Array.isArray(n))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof n[0][0][0]=="number"&&(n=[n])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let o=0,i=n.length;o<i;o++){let r=new gn(n[o],this);r.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=r.bbox.ll.x),r.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=r.bbox.ll.y),r.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=r.bbox.ur.x),r.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=r.bbox.ur.y),this.polys.push(r)}this.isSubject=t}getSweepEvents(){let n=[];for(let t=0,o=this.polys.length;t<o;t++){let i=this.polys[t].getSweepEvents();for(let r=0,s=i.length;r<s;r++)n.push(i[r])}return n}},xn=class e{static factory(n){let t=[];for(let o=0,i=n.length;o<i;o++){let r=n[o];if(!r.isInResult()||r.ringOut)continue;let s=null,a=r.leftSE,c=r.rightSE,u=[a],h=a.point,d=[];for(;s=a,a=c,u.push(a),a.point!==h;)for(;;){let m=a.getAvailableLinkedEvents();if(m.length===0){let f=u[0].point,b=u[u.length-1].point;throw new Error(`Unable to complete output ring starting at [${f.x}, ${f.y}]. Last matching segment found ends at [${b.x}, ${b.y}].`)}if(m.length===1){c=m[0].otherSE;break}let g=null;for(let f=0,b=d.length;f<b;f++)if(d[f].point===a.point){g=f;break}if(g!==null){let f=d.splice(g)[0],b=u.splice(f.index);b.unshift(b[0].otherSE),t.push(new e(b.reverse()));continue}d.push({index:u.length,point:a.point});let p=a.getLeftmostComparator(s);c=m.sort(p)[0].otherSE;break}t.push(new e(u))}return t}constructor(n){this.events=n;for(let t=0,o=n.length;t<o;t++)n[t].segment.ringOut=this;this.poly=null}getGeom(){let n=this.events[0].point,t=[n];for(let u=1,h=this.events.length-1;u<h;u++){let d=this.events[u].point,m=this.events[u+1].point;po(d,n,m)!==0&&(t.push(d),n=d)}if(t.length===1)return null;let o=t[0],i=t[1];po(o,n,i)===0&&t.shift(),t.push(t[0]);let r=this.isExteriorRing()?1:-1,s=this.isExteriorRing()?0:t.length-1,a=this.isExteriorRing()?t.length:-1,c=[];for(let u=s;u!=a;u+=r)c.push([t[u].x,t[u].y]);return c}isExteriorRing(){if(this._isExteriorRing===void 0){let n=this.enclosingRing();this._isExteriorRing=n?!n.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let n=this.events[0];for(let i=1,r=this.events.length;i<r;i++){let s=this.events[i];ve.compare(n,s)>0&&(n=s)}let t=n.segment.prevInResult(),o=t?t.prevInResult():null;for(;;){if(!t)return null;if(!o)return t.ringOut;if(o.ringOut!==t.ringOut)return o.ringOut.enclosingRing()!==t.ringOut?t.ringOut:t.ringOut.enclosingRing();t=o.prevInResult(),o=t?t.prevInResult():null}}},Gt=class{constructor(n){this.exteriorRing=n,n.poly=this,this.interiorRings=[]}addInterior(n){this.interiorRings.push(n),n.poly=this}getGeom(){let n=[this.exteriorRing.getGeom()];if(n[0]===null)return null;for(let t=0,o=this.interiorRings.length;t<o;t++){let i=this.interiorRings[t].getGeom();i!==null&&n.push(i)}return n}},bn=class{constructor(n){this.rings=n,this.polys=this._composePolys(n)}getGeom(){let n=[];for(let t=0,o=this.polys.length;t<o;t++){let i=this.polys[t].getGeom();i!==null&&n.push(i)}return n}_composePolys(n){let t=[];for(let o=0,i=n.length;o<i;o++){let r=n[o];if(!r.poly)if(r.isExteriorRing())t.push(new Gt(r));else{let s=r.enclosingRing();s.poly||t.push(new Gt(s)),s.poly.addInterior(r)}}return t}},yn=class{constructor(n){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:et.compare;this.queue=n,this.tree=new wn.default(t),this.segments=[]}process(n){let t=n.segment,o=[];if(n.consumedBy)return n.isLeft?this.queue.remove(n.otherSE):this.tree.remove(t),o;let i=n.isLeft?this.tree.add(t):this.tree.find(t);if(!i)throw new Error(`Unable to find segment #${t.id} [${t.leftSE.point.x}, ${t.leftSE.point.y}] -> [${t.rightSE.point.x}, ${t.rightSE.point.y}] in SweepLine tree.`);let r=i,s=i,a,c;for(;a===void 0;)r=this.tree.prev(r),r===null?a=null:r.key.consumedBy===void 0&&(a=r.key);for(;c===void 0;)s=this.tree.next(s),s===null?c=null:s.key.consumedBy===void 0&&(c=s.key);if(n.isLeft){let u=null;if(a){let d=a.getIntersection(t);if(d!==null&&(t.isAnEndpoint(d)||(u=d),!a.isAnEndpoint(d))){let m=this._splitSafely(a,d);for(let g=0,p=m.length;g<p;g++)o.push(m[g])}}let h=null;if(c){let d=c.getIntersection(t);if(d!==null&&(t.isAnEndpoint(d)||(h=d),!c.isAnEndpoint(d))){let m=this._splitSafely(c,d);for(let g=0,p=m.length;g<p;g++)o.push(m[g])}}if(u!==null||h!==null){let d=null;u===null?d=h:h===null?d=u:d=ve.comparePoints(u,h)<=0?u:h,this.queue.remove(t.rightSE),o.push(t.rightSE);let m=t.split(d);for(let g=0,p=m.length;g<p;g++)o.push(m[g])}o.length>0?(this.tree.remove(t),o.push(n)):(this.segments.push(t),t.prev=a)}else{if(a&&c){let u=a.getIntersection(c);if(u!==null){if(!a.isAnEndpoint(u)){let h=this._splitSafely(a,u);for(let d=0,m=h.length;d<m;d++)o.push(h[d])}if(!c.isAnEndpoint(u)){let h=this._splitSafely(c,u);for(let d=0,m=h.length;d<m;d++)o.push(h[d])}}}this.tree.remove(t)}return o}_splitSafely(n,t){this.tree.remove(n);let o=n.rightSE;this.queue.remove(o);let i=n.split(t);return i.push(o),n.consumedBy===void 0&&this.tree.add(n),i}},fo=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,Wr=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6,vn=class{run(n,t,o){ke.type=n,bt.reset();let i=[new Yt(t,!0)];for(let d=0,m=o.length;d<m;d++)i.push(new Yt(o[d],!1));if(ke.numMultiPolys=i.length,ke.type==="difference"){let d=i[0],m=1;for(;m<i.length;)fn(i[m].bbox,d.bbox)!==null?m++:i.splice(m,1)}if(ke.type==="intersection")for(let d=0,m=i.length;d<m;d++){let g=i[d];for(let p=d+1,f=i.length;p<f;p++)if(fn(g.bbox,i[p].bbox)===null)return[]}let r=new wn.default(ve.compare);for(let d=0,m=i.length;d<m;d++){let g=i[d].getSweepEvents();for(let p=0,f=g.length;p<f;p++)if(r.insert(g[p]),r.size>fo)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let s=new yn(r),a=r.size,c=r.pop();for(;c;){let d=c.key;if(r.size===a){let g=d.segment;throw new Error(`Unable to pop() ${d.isLeft?"left":"right"} SweepEvent [${d.point.x}, ${d.point.y}] from segment #${g.id} [${g.leftSE.point.x}, ${g.leftSE.point.y}] -> [${g.rightSE.point.x}, ${g.rightSE.point.y}] from queue.`)}if(r.size>fo)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(s.segments.length>Wr)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let m=s.process(d);for(let g=0,p=m.length;g<p;g++){let f=m[g];f.consumedBy===void 0&&r.insert(f)}a=r.size,c=r.pop()}bt.reset();let u=xn.factory(s.segments);return new bn(u).getGeom()}},ke=new vn,Qr=function(e){for(var n=arguments.length,t=new Array(n>1?n-1:0),o=1;o<n;o++)t[o-1]=arguments[o];return ke.run("union",e,t)},Zr=function(e){for(var n=arguments.length,t=new Array(n>1?n-1:0),o=1;o<n;o++)t[o-1]=arguments[o];return ke.run("intersection",e,t)},Jr=function(e){for(var n=arguments.length,t=new Array(n>1?n-1:0),o=1;o<n;o++)t[o-1]=arguments[o];return ke.run("xor",e,t)},Kr=function(e){for(var n=arguments.length,t=new Array(n>1?n-1:0),o=1;o<n;o++)t[o-1]=arguments[o];return ke.run("difference",e,t)},ei={union:Qr,intersection:Zr,xor:Jr,difference:Kr};go.exports=ei});import{deflateRawSync as Tc,inflateRawSync as Sr}from"node:zlib";var W=(e,n)=>[e[0]-n[0],e[1]-n[1]],oe=(e,n)=>[e[0]+n[0],e[1]+n[1]],te=(e,n)=>[e[0]*n,e[1]*n],Se=(e,n)=>e[0]*n[0]+e[1]*n[1],ae=(e,n)=>e[0]*n[1]-e[1]*n[0],Ct=e=>Math.hypot(e[0],e[1]),pe=(e,n)=>Ct(W(e,n)),ue=e=>{let n=Ct(e);return n<1e-6?[0,0]:[e[0]/n,e[1]/n]},ee=(e,n)=>[e[0]-n[0],e[1]-n[1],e[2]-n[2]],gt=(e,n)=>[e[0]+n[0],e[1]+n[1],e[2]+n[2]],Je=(e,n)=>[e[0]*n,e[1]*n,e[2]*n],K=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2],re=(e,n)=>[e[1]*n[2]-e[2]*n[1],e[2]*n[0]-e[0]*n[2],e[0]*n[1]-e[1]*n[0]],ye=e=>Math.hypot(e[0],e[1],e[2]),Pe=(e,n)=>ye(ee(e,n)),Te=e=>{let n=ye(e);return n<1e-6?[0,0,0]:[e[0]/n,e[1]/n,e[2]/n]},Re={r:[1,0,0,0,1,0,0,0,1],t:[0,0,0]};function le(e,n){let t=e.r;return[t[0]*n[0]+t[1]*n[1]+t[2]*n[2]+e.t[0],t[3]*n[0]+t[4]*n[1]+t[5]*n[2]+e.t[1],t[6]*n[0]+t[7]*n[1]+t[8]*n[2]+e.t[2]]}function pn(e,n){let t=e.r;return[t[0]*n[0]+t[1]*n[1]+t[2]*n[2],t[3]*n[0]+t[4]*n[1]+t[5]*n[2],t[6]*n[0]+t[7]*n[1]+t[8]*n[2]]}function Ie(e,n){let t=e.r,o=n.r;return{r:[t[0]*o[0]+t[1]*o[3]+t[2]*o[6],t[0]*o[1]+t[1]*o[4]+t[2]*o[7],t[0]*o[2]+t[1]*o[5]+t[2]*o[8],t[3]*o[0]+t[4]*o[3]+t[5]*o[6],t[3]*o[1]+t[4]*o[4]+t[5]*o[7],t[3]*o[2]+t[4]*o[5]+t[5]*o[8],t[6]*o[0]+t[7]*o[3]+t[8]*o[6],t[6]*o[1]+t[7]*o[4]+t[8]*o[7],t[6]*o[2]+t[7]*o[5]+t[8]*o[8]],t:le(e,n.t)}}function Oe(e,n,t){let[o,i,r]=Te(n),s=Math.cos(t),a=Math.sin(t),c=1-s,u=[s+o*o*c,o*i*c-r*a,o*r*c+i*a,i*o*c+r*a,s+i*i*c,i*r*c-o*a,r*o*c-i*a,r*i*c+o*a,s+r*r*c],h=le({r:u,t:[0,0,0]},e);return{r:u,t:ee(e,h)}}function zt(e){return{r:[1,0,0,0,1,0,0,0,1],t:e}}var de=(e,n=0)=>[e[0],e[1],n];var Pt=cn(qt(),1);var Et=new Set,En=[],Sn=!1,wo=0,An=0;function Tn(e,n,t=2){let o=n&&n.length,i=o?n[0]*t:e.length;Et.size&&Et.clear(),wo=An=0;let r=Eo(e,0,i,t,!0),s=[];if(!r||r.next===r.prev)return s;let a=0,c=0,u=0;if(o&&(r=si(e,n,r,t)),e.length>80*t){a=e[0],c=e[1];let h=a,d=c;for(let m=t;m<i;m+=t){let g=e[m],p=e[m+1];g<a&&(a=g),p<c&&(c=p),g>h&&(h=g),p>d&&(d=p)}u=Math.max(h-a,d-c),u=u!==0?32767/u:0}for(xo(r,s,a,c,u);En.length;)xo(En.pop(),s,a,c,u);return s}function Eo(e,n,t,o,i){let r=null,s=yi(e,n,t,o);if(wo+=i?Math.abs(s):-Math.abs(s),i===s>0)for(let a=n;a<t;a+=o)r=vo(a/o|0,e[a],e[a+1],r);else for(let a=t-o;a>=n;a-=o)r=vo(a/o|0,e[a],e[a+1],r);return r&&St(r,r.next)&&(Mt(r),r=r.next),r}function De(e,n=e){let t=n===e,o=e,i;do i=!1,o!==o.next&&(Et.size===0||!Et.has(o))&&(St(o,o.next)||ie(o.prev,o,o.next)===0)?((t||o===n)&&(n=o.prev),Sn=!0,Mt(o),o=o.prev,i=!0):(t||o!==n)&&(o=o.next,i=!t);while(i||o!==n);return n}function xo(e,n,t,o,i){i&&hi(e,t,o,i);let r=e,s=!1,a=i?ti(e):!1,c=0;for(;e.prev!==e.next;){let u=e.prev,h=e.next,d=ie(u,e,h);if(d<0&&(a||(i?oi(e,t,o,i):ni(e)))){n.push(u.i,e.i,h.i),c-=d,Mt(e),e=h,r=h;continue}if(a=!1,e=h,e===r){if(Sn=!1,e=De(e),Sn){r=e;continue}if(!s){e=ri(e,n),r=e,s=!0;continue}ii(e);break}}An+=c}function ti(e){let n=e;do{if(ie(n.prev,n,n.next)>=0)return!1;n=n.next}while(n!==e);return!0}function ni(e){let n=e.prev,t=e,o=e.next,i=n.x,r=t.x,s=o.x,a=n.y,c=t.y,u=o.y,h=Math.min(i,r,s),d=Math.min(a,c,u),m=Math.max(i,r,s),g=Math.max(a,c,u),p=o.next;for(;p!==n;){if(p.x>=h&&p.x<=m&&p.y>=d&&p.y<=g&&!(i===p.x&&a===p.y)&&Qt(i,a,r,c,s,u,p.x,p.y)&&ie(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function oi(e,n,t,o){let i=e.prev,r=e,s=e.next,a=i.x,c=r.x,u=s.x,h=i.y,d=r.y,m=s.y,g=Math.min(a,c,u),p=Math.min(h,d,m),f=Math.max(a,c,u),b=Math.max(h,d,m),v=Pn(g,p,n,t,o),M=Pn(f,b,n,t,o),$=e.prevZ;for(;$&&$.z>=v;){if($.x>=g&&$.x<=f&&$.y>=p&&$.y<=b&&$!==s&&!(a===$.x&&h===$.y)&&Qt(a,h,c,d,u,m,$.x,$.y)&&ie($.prev,$,$.next)>=0)return!1;$=$.prevZ}let y=e.nextZ;for(;y&&y.z<=M;){if(y.x>=g&&y.x<=f&&y.y>=p&&y.y<=b&&y!==s&&!(a===y.x&&h===y.y)&&Qt(a,h,c,d,u,m,y.x,y.y)&&ie(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ri(e,n){let t=e,o=!1;do{let i=t.prev,r=t.next.next;Mo(i,t,t.next,r,!1)&&kt(i,r)&&kt(r,i)&&(n.push(i.i,t.i,r.i),An+=Math.abs(ie(i,t,r)),Mt(t),Mt(t.next),t=e=r,o=!0),t=t.next}while(t!==e);return o?De(t):t}function ii(e){let n=e;do{let t=n.next.next;for(;t!==n.prev;){if(n.i!==t.i&&gi(n,t)){let o=$o(n,t);n=De(n,n.next),o=De(o,o.next),En.push(o,n);return}t=t.next}n=n.next}while(n!==e)}var kn=!1;function si(e,n,t,o){let i=[];for(let r=0,s=n.length;r<s;r++){let a=n[r]*o,c=r<s-1?n[r+1]*o:e.length,u=Eo(e,a,c,o,!1);u===u.next&&Et.add(u),i.push(mi(u))}i.sort(ai),ci(e.length/o,n.length),ko(t,t),kn=!0;for(let r=0;r<i.length;r++)t=li(i[r],t);return kn=!1,De(t)}function ai(e,n){return e.x-n.x||e.y-n.y||(e.next.y-e.y)/(e.next.x-e.x)-(n.next.y-n.y)/(n.next.x-n.x)}function li(e,n){let t=ui(e,n);if(!t)return n;let o=$o(t,e),i=o.next;ko(t,i.next),De(o.prev,o);let r=t.prev;return ie(r,t,e)===0&&(r.x-t.x)*(e.x-t.x)+(r.y-t.y)*(e.y-t.y)<0?t:De(t,t.next)}var So=16,se=new Float64Array(0),Wt=0,Mn=[],$n=[];function ci(e,n){let t=Math.ceil((e+2*n)/So)+n+2;se.length<t*4&&(se=new Float64Array(t*4)),Wt=0}function ko(e,n){let t=e;do{let o=Wt++;Mn[o]=t;let i=t.x,r=t.y,s=t.x,a=t.y,c=0;do{let h=t.next;t.z=o,h.x<i&&(i=h.x),h.x>s&&(s=h.x),h.y<r&&(r=h.y),h.y>a&&(a=h.y),t=h}while(++c<So&&t!==n);$n[o]=t;let u=o*4;se[u]=i,se[u+1]=r,se[u+2]=s,se[u+3]=a}while(t!==n)}function pi(e,n){let t=e.z*4;n.x<se[t]&&(se[t]=n.x),n.y<se[t+1]&&(se[t+1]=n.y),n.x>se[t+2]&&(se[t+2]=n.x),n.y>se[t+3]&&(se[t+3]=n.y)}function bo(e){let n=$n[e];for(;n.prev.next!==n;)n=n.next;return $n[e]=n,n}function yo(e){let n=Mn[e];for(;n.prev.next!==n;)n=n.next;return Mn[e]=n,n}function ui(e,n){let t=n,o=e.x,i=e.y,r=-1/0,s;if(St(e,t))return t;for(let m=0,g=0;m<Wt;m++,g+=4){if(i<se[g+1]||i>se[g+3]||se[g]>o||se[g+2]<=r)continue;let p=bo(m);t=yo(m);do{if(St(e,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=o&&f>r&&(r=f,s=t.x<t.next.x?t:t.next,f===o))return s}t=t.next}while(t!==p)}if(!s)return null;let a=s.x,c=s.y,u=Math.min(i,c),h=Math.max(i,c),d=1/0;for(let m=0,g=0;m<Wt;m++,g+=4){if(se[g+2]<a||se[g]>o||se[g+3]<u||se[g+1]>h)continue;let p=bo(m);t=yo(m);do{if(o>=t.x&&t.x>=a&&o!==t.x&&Qt(i<c?o:r,i,a,c,i<c?r:o,i,t.x,t.y)){let f=Math.abs(i-t.y)/(o-t.x);(kt(t,e)||t.y===i&&t.next.y===i&&t.next.x>o)&&(f<d||f===d&&(t.x>s.x||t.x===s.x&&di(s,t)))&&(s=t,d=f)}t=t.next}while(t!==p)}return s}function di(e,n){return ie(e.prev,e,n.prev)<0&&ie(n.next,e,e.next)<0}var xe=[],tt=[],He=new Uint32Array(0),vt=new Uint32Array(0),wt=new Uint32Array(256);function hi(e,n,t,o){let i=e,r=0;do i.z=Pn(i.x,i.y,n,t,o),xe[r++]=i,i=i.next;while(i!==e);fi(r);let s=null;for(let a=0;a<r;a++){let c=xe[a];c.prevZ=s,s&&(s.nextZ=c),s=c}s.nextZ=null,xe.fill(null,0,r),tt.fill(null,0,r)}function fi(e){if(e<=32){for(let n=1;n<e;n++){let t=xe[n],o=t.z,i=n-1;for(;i>=0&&xe[i].z>o;)xe[i+1]=xe[i],i--;xe[i+1]=t}return}He.length<e&&(He=new Uint32Array(e),vt=new Uint32Array(e),tt=new Array(e));for(let n=0;n<e;n++)He[n]=xe[n].z;Ut(e,xe,He,tt,vt,0),Ut(e,tt,vt,xe,He,8),Ut(e,xe,He,tt,vt,16),Ut(e,tt,vt,xe,He,24)}function Ut(e,n,t,o,i,r){wt.fill(0);for(let a=0;a<e;a++)wt[t[a]>>>r&255]++;let s=0;for(let a=0;a<256;a++){let c=wt[a];wt[a]=s,s+=c}for(let a=0;a<e;a++){let c=t[a],u=wt[c>>>r&255]++;o[u]=n[a],i[u]=c}}function Pn(e,n,t,o,i){return e=(e-t)*i|0,n=(n-o)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e|n<<1}function mi(e){let n=e,t=e;do(n.x<t.x||n.x===t.x&&n.y<t.y)&&(t=n),n=n.next;while(n!==e);return t}function Qt(e,n,t,o,i,r,s,a){return(i-s)*(n-a)>=(e-s)*(r-a)&&(e-s)*(o-a)>=(t-s)*(n-a)&&(t-s)*(r-a)>=(i-s)*(o-a)}function gi(e,n){let t=St(e,n)&&ie(e.prev,e,e.next)>0&&ie(n.prev,n,n.next)>0;return e.next.i!==n.i&&(t||kt(e,n)&&kt(n,e)&&(ie(e.prev,e,n.prev)!==0||ie(e,n.prev,n)!==0))&&!xi(e,n)&&(t||bi(e,n))}function ie(e,n,t){return(n.y-e.y)*(t.x-n.x)-(n.x-e.x)*(t.y-n.y)}function St(e,n){return e.x===n.x&&e.y===n.y}function Mo(e,n,t,o,i=!0){let r=ie(e,n,t),s=ie(e,n,o),a=ie(t,o,e),c=ie(t,o,n);return(r>0&&s<0||r<0&&s>0)&&(a>0&&c<0||a<0&&c>0)?!0:i?!!(r===0&&Xt(e,t,n)||s===0&&Xt(e,o,n)||a===0&&Xt(t,e,o)||c===0&&Xt(t,n,o)):!1}function Xt(e,n,t){return n.x<=Math.max(e.x,t.x)&&n.x>=Math.min(e.x,t.x)&&n.y<=Math.max(e.y,t.y)&&n.y>=Math.min(e.y,t.y)}function xi(e,n){let t=Math.min(e.x,n.x),o=Math.max(e.x,n.x),i=Math.min(e.y,n.y),r=Math.max(e.y,n.y),s=e;do{let a=s.next;if(s.x>o&&a.x>o||s.x<t&&a.x<t||s.y>r&&a.y>r||s.y<i&&a.y<i){s=a;continue}if(s.i!==e.i&&a.i!==e.i&&s.i!==n.i&&a.i!==n.i&&Mo(s,a,e,n))return!0;s=a}while(s!==e);return!1}function kt(e,n){return ie(e.prev,e,e.next)<0?ie(e,n,e.next)>=0&&ie(e,e.prev,n)>=0:ie(e,n,e.prev)<0||ie(e,e.next,n)<0}function bi(e,n){let t=e,o=!1,i=(e.x+n.x)/2,r=(e.y+n.y)/2;do{let s=t.next;t.y>r!=s.y>r&&i<(s.x-t.x)*(r-t.y)/(s.y-t.y)+t.x&&(o=!o),t=s}while(t!==e);return o}function $o(e,n){let t=_n(e.i,e.x,e.y),o=_n(n.i,n.x,n.y),i=e.next,r=n.prev;return e.next=n,n.prev=e,t.next=i,i.prev=t,o.next=t,t.prev=o,r.next=o,o.prev=r,o}function vo(e,n,t,o){let i=_n(e,n,t);return o?(i.next=o.next,i.prev=o,o.next.prev=i,o.next=i):(i.prev=i,i.next=i),i}function Mt(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ),kn&&pi(e.prev,e.next)}function _n(e,n,t){return{i:e,x:n,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function yi(e,n,t,o){let i=e[n+1],r=0;for(let s=n,a=t-o;s<t;s+=o)r+=(e[a]-e[s])*(e[s+1]-i+(e[a+1]-i)),a=s;return r}function Zt(e){let n=0;for(let t=0;t<e.length;t++){let o=e[t],i=e[(t+1)%e.length];n+=o[0]*i[1]-i[0]*o[1]}return n/2}var ce=e=>Math.abs(Zt(e));function In(e){return Zt(e)<0?[...e].reverse():e}function Ge(e){let n=0,t=0,o=0;for(let i=0;i<e.length;i++){let r=e[i],s=e[(i+1)%e.length],a=r[0]*s[1]-s[0]*r[1];n+=(r[0]+s[0])*a,t+=(r[1]+s[1])*a,o+=a}if(Math.abs(o)<1e-6){let i=e.reduce((r,s)=>oe(r,s),[0,0]);return te(i,1/e.length)}return[n/(3*o),t/(3*o)]}function be(e){let n=1/0,t=1/0,o=-1/0,i=-1/0;for(let[r,s]of e)r<n&&(n=r),s<t&&(t=s),r>o&&(o=r),s>i&&(i=s);return{minX:n,minY:t,maxX:o,maxY:i,w:o-n,h:i-t}}function $t(e,n,t){let o=W(t,n),i=Se(o,o);if(i<1e-6)return pe(e,n);let r=Math.max(0,Math.min(1,Se(W(e,n),o)/i));return pe(e,oe(n,te(o,r)))}function nt(e,n,t,o=.001){for(let i=0;i<e.length;i++){let r=e[i],s=e[(i+1)%e.length];if($t(n,r,s)<o&&$t(t,r,s)<o)return!0}return!1}function vi(e){let n=0;for(let t=0;t<e.length;t++){let o=e[t],i=e[(t+1)%e.length],r=e[(t+2)%e.length],s=ae(W(i,o),W(r,i));if(!(Math.abs(s)<1e-9)){if(n===0)n=Math.sign(s);else if(Math.sign(s)!==n)return!1}}return!0}function _t(e){let n=e.length;for(let t=0;t<n;t++){let o=e[t],i=e[(t+1)%n];for(let r=t+2;r<n;r++){if(t===0&&r===n-1)continue;let s=e[r],a=e[(r+1)%n];if(wi(o,i,s,a))return!1}}return!0}function wi(e,n,t,o){let i=ae(W(n,e),W(t,e)),r=ae(W(n,e),W(o,e)),s=ae(W(o,t),W(e,t)),a=ae(W(o,t),W(n,t));return i*r<-1e-9&&s*a<-1e-9}function At(e,n){let t=In(Jt(e));if(!vi(t)){let s=Ge(t),a=Math.max(...t.map(u=>pe(u,s))),c=Math.max(0,1-n/Math.max(a,1e-6));return t.map(u=>oe(s,te(W(u,s),c)))}let o=t.length,i=[];for(let s=0;s<o;s++){let a=t[s],c=t[(s+1)%o],u=ue(W(c,a)),h=[-u[1],u[0]];i.push({o:oe(a,te(h,n)),u})}let r=[];for(let s=0;s<o;s++){let a=i[(s-1+o)%o],c=i[s],u=ae(a.u,c.u);if(Math.abs(u)<1e-9){r.push(c.o);continue}let h=ae(W(c.o,a.o),c.u)/u;r.push(oe(a.o,te(a.u,h)))}return Zt(r)>0?r:[]}function Jt(e,n=1e-7){let t=[];for(let o of e)t.length&&pe(t[t.length-1],o)<n||t.push(o);return t.length>1&&pe(t[0],t[t.length-1])<n&&t.pop(),t}var Po=e=>Math.round(e*1e5)/1e5,Ye=e=>{let n=e.map(t=>[Po(t[0]),Po(t[1])]);return[[[...n,n[0]]]]};function Bn(e){let n=0;for(let t of e)t.forEach((o,i)=>{let r=o.slice(0,-1);n+=(i===0?1:-1)*ce(r)});return n}function Tt(e,n){try{return Bn(Pt.default.intersection(Ye(e),Ye(n)))}catch{return 0}}function Ln(e,n){try{return Pt.default.intersection(Ye(e),Ye(n)).map(t=>t[0].slice(0,-1))}catch{return[]}}function Rt(e,n){try{return Bn(Pt.default.difference(Ye(e),Ye(n)))}catch{return ce(e)}}function _o(e){if(!e.length)return 0;try{let[n,...t]=e.map(Ye);return Bn(Pt.default.union(n,...t))}catch{return e.reduce((n,t)=>n+ce(t),0)}}function It(e){return Tn(e.flat())}var qe="fold-engine/pattern@1";var Ue=(e,n,t,o)=>[[e,n],[t,n],[t,o],[e,o]];function Vn(e,n,t,o=6){if(t<=0)return e;let i=e.length,r=[];for(let s=0;s<i;s++){let a=e[s];if(!n.includes(s)){r.push(a);continue}let c=e[(s-1+i)%i],u=e[(s+1)%i],h=ue(W(c,a)),d=ue(W(u,a)),m=Math.max(-1,Math.min(1,Se(h,d))),g=Math.acos(m);if(g<.001||Math.abs(g-Math.PI)<.001){r.push(a);continue}let p=g/2,f=t/Math.tan(p),b=.49*Math.min(pe(c,a),pe(u,a)),v=t;f>b&&(f=b,v=f*Math.tan(p));let M=ue(oe(h,d)),$=oe(a,te(M,v/Math.sin(p))),y=oe(a,te(h,f)),_=oe(a,te(d,f)),N=Math.atan2(y[1]-$[1],y[0]-$[0]),O=Math.atan2(_[1]-$[1],_[0]-$[0])-N;for(;O>Math.PI;)O-=2*Math.PI;for(;O<-Math.PI;)O+=2*Math.PI;r.push(y);for(let Y=1;Y<o;Y++){let J=N+O*Y/o;r.push([$[0]+v*Math.cos(J),$[1]+v*Math.sin(J)])}r.push(_)}return Jt(r)}function Le(e,n,t,o,i={}){let r=ue(W(n,e)),s=ue(t),a=oe(e,te(r,i.insetA??0)),c=W(n,te(r,i.insetB??0)),u=oe(W(c,te(r,i.taperB??0)),te(s,o)),h=oe(oe(a,te(r,i.taperA??0)),te(s,o)),d=[a,c,u,h];return i.radius&&(d=Vn(d,[2,3],i.radius)),{outline:d,hinge:{a,b:c}}}function Ao(e,n,t,o){let i=ue(W(n,e)),r=ue(t),s=pe(e,n),a=s/(2*Math.tan(Math.PI/o)),c=te(oe(e,n),.5),u=oe(c,te(r,a)),h=s/(2*Math.sin(Math.PI/o)),d=[];for(let m=0;m<o;m++){let g=-Math.PI/2-Math.PI/o+m*2*Math.PI/o,p=h*Math.cos(g),f=h*Math.sin(g);d.push(oe(u,oe(te(i,p),te(r,f))))}return{outline:d,center:u,apothem:a}}var Me=class{panels=[];seams=[];glue=[];pieces=[];steps=[];expect={};notes=[];add(n){let t={...n,outline:In(Jt(n.outline))};if(this.panels.some(o=>o.id===t.id))throw new Error(`Duplicate panel id ${t.id}`);return this.panels.push(t),t}get(n){let t=this.panels.find(o=>o.id===n);if(!t)throw new Error(`No panel ${n}`);return t}step(n){let t=this.steps.length+1;return this.steps.push({n:t,label:n}),t}finish(n,t,o,i,r){return{format:qe,name:n,template:t,params:o,units:"mm",material:i,panels:this.panels,seams:this.seams,glue:this.glue,pieces:this.pieces,steps:this.steps,expect:this.expect,view:r,notes:this.notes.length?this.notes:void 0}}};function ot(e){let{b:n,piece:t,prefix:o,height:i,y0:r}=e,s=[],a=e.x0;for(let g of e.widths)s.push(a),a+=g;let c=e.widths.map((g,p)=>`${o}${p}`),u=e.widths.length,h=(g,p)=>{let f=s[g],b=s[g]+e.widths[g],v;if(p!==void 0){let M=p<g?f:b;v={a:[M,r],b:[M,r+i]}}n.add({id:c[g],label:e.labels[g],role:"wall",piece:t,outline:Ue(f,r,b,r+i),parent:p!==void 0?c[p]:void 0,hinge:v,angle:p!==void 0?e.angle:void 0,step:p!==void 0?e.stepWalls:void 0})};h(e.root);for(let g=e.root-1;g>=0;g--)h(g,g+1);for(let g=e.root+1;g<u;g++)h(g,g-1);let d=Le([s[0],r+i],[s[0],r],[-1,0],e.glueWidth,{taperA:e.glueTaper,taperB:e.glueTaper});n.add({id:`${o}glue`,label:"Glue flap",role:"glue",piece:t,outline:d.outline,parent:c[0],hinge:d.hinge,angle:e.angle,step:e.stepGlue,layer:1}),n.glue.push({flap:`${o}glue`,target:c[u-1]});let m=s[u-1]+e.widths[u-1];return n.seams.push({label:"Closing corner",a:{panel:c[u-1],a:[m,r],b:[m,r+i]},b:{panel:c[0],a:[s[0],r],b:[s[0],r+i]}}),{xs:s,ids:c,right:m}}function rt(e){let{b:n,piece:t,prefix:o,x0:i,y0:r,a:s,bb:a,t:c}=e,u=e.labels??{},h=`${o}base`;n.add({id:h,label:u.base??"Base",role:"base",piece:t,outline:Ue(i,r,i+s,r+a)}),n.add({id:`${o}front`,label:u.front??"Front",role:"wall",piece:t,outline:Ue(i,r-e.hFront,i+s,r),parent:h,hinge:{a:[i,r],b:[i+s,r]},angle:90,step:e.stepWalls});let d=Ue(i,r+a,i+s,r+a+e.hBack);e.backRadius&&(d=Vn(d,[2,3],e.backRadius)),n.add({id:`${o}back`,label:u.back??"Back",role:"wall",piece:t,outline:d,parent:h,hinge:{a:[i,r+a],b:[i+s,r+a]},angle:90,step:e.stepWalls});let m=e.hSide,g=e.slopedSides?e.hFront:m,p=m,f=[[i,r],[i,r+a],[i-p,r+a],[i-g,r]],b=[[i+s,r],[i+s+g,r],[i+s+p,r+a],[i+s,r+a]];for(let[v,M,$]of[["left",f,-1],["right",b,1]]){let y=`${o}${v}`;n.add({id:y,label:(v==="left"?u.left:u.right)??(v==="left"?"Left side":"Right side"),role:"wall",piece:t,outline:M,parent:h,hinge:{a:[i+($>0?s:0),r],b:[i+($>0?s:0),r+a]},angle:90,step:e.stepWalls});let _=i+($>0?s:0),N=Math.min(e.glueWidth,s*.45),U=Math.min(N*.5,4),O=c*1.5,Y=[_,r],J=[_+$*g,r],S=Le(Y,J,[0,-1],N,{insetB:O,taperB:U,taperA:0});n.add({id:`${y}-glueF`,label:"Corner glue flap",role:"glue",piece:t,outline:S.outline,parent:y,hinge:S.hinge,angle:90,step:e.stepFlaps,layer:1}),n.glue.push({flap:`${y}-glueF`,target:`${o}front`});let E=[_,r+a],L=[_+$*p,r+a],R=Le(E,L,[0,1],N,{insetB:O,taperB:U,taperA:0});n.add({id:`${y}-glueB`,label:"Corner glue flap",role:"glue",piece:t,outline:R.outline,parent:y,hinge:R.hinge,angle:90,step:e.stepFlaps,layer:1}),n.glue.push({flap:`${y}-glueB`,target:`${o}back`})}return{base:h,cx:i+s/2,cy:r+a/2}}var To=[{name:"thickness",type:"number",unit:"mm",default:.4,min:.1,max:3,description:"Board thickness (caliper). Paper 0.1, cardstock 0.3, folding carton 0.4-0.6, E-flute 1.5."},{name:"finish",type:"enum",default:"kraft",options:["kraft","white","black"],description:"Board colour, used by the 3D preview."}];function Ro(e,n={}){let t=[...e.params,...To],o={},i=[],r=new Set(t.map(s=>s.name));for(let s of Object.keys(n))r.has(s)||i.push(`Unknown parameter "${s}" for ${e.id}. Known: ${[...r].join(", ")}.`);for(let s of t){let a=n[s.name];if(a==null||a===""){o[s.name]=s.default;continue}if(s.type==="enum"){let u=String(a);s.options.includes(u)||i.push(`${s.name} must be one of ${s.options.join(", ")} (got "${u}").`),o[s.name]=u;continue}let c=Number(a);if(!Number.isFinite(c)){i.push(`${s.name} must be a number (got "${a}").`);continue}s.type==="integer"&&!Number.isInteger(c)&&i.push(`${s.name} must be a whole number (got ${c}).`),s.min!==void 0&&c<s.min&&i.push(`${s.name} = ${c}${s.unit??""} is below the minimum ${s.min}${s.unit??""}.`),s.max!==void 0&&c>s.max&&i.push(`${s.name} = ${c}${s.unit??""} is above the maximum ${s.max}${s.unit??""}.`),o[s.name]=c}return{values:o,errors:i}}var ne=(e,n)=>Number(e[n]),Ve=(e,n,t)=>Number(e[n])>0?Number(e[n]):t,C=e=>Math.round(e*10)/10;var Io=[{name:"length",type:"number",unit:"mm",default:60,min:10,max:600,description:"Inside length: width of the front panel."},{name:"width",type:"number",unit:"mm",default:40,min:10,max:600,description:"Inside width: depth from front to back."},{name:"height",type:"number",unit:"mm",default:100,min:10,max:800,description:"Inside height."},{name:"tuck",type:"number",unit:"mm",default:0,min:0,max:200,description:"Tuck flap depth. 0 = auto (about a third of the width, 8 to 25 mm)."},{name:"glue",type:"number",unit:"mm",default:0,min:0,max:60,description:"Glue flap width. 0 = auto (12 to 15 mm)."},{name:"dust",type:"number",unit:"mm",default:0,min:0,max:300,description:"Dust flap depth. 0 = auto (about 40% of the length)."}];function Bo(e,n,t){let o=t.thickness,i=ne(n,"length"),r=ne(n,"width"),s=ne(n,"height"),a=i+o,c=r+o,u=s+o,h=e==="straight"?(u-2)/2:u-2,d=Ve(n,"tuck",Math.min(h*.9,Math.max(8,Math.min(25,c*.35)))),m=Ve(n,"glue",Math.min(c*.85,Math.max(10,Math.min(15,Math.min(a,c)*.3)))),g=Ve(n,"dust",Math.min(a*.4,c*1.2,60)),p=new Me,f="box",b=p.step("Fold the glue flap in"),v=p.step("Fold the walls and glue the tube"),M=p.step("Fold the bottom dust flaps in"),$=p.step("Bend the bottom tuck flap"),y=p.step("Close the bottom"),_=p.step("Fold the top dust flaps in"),N=p.step("Bend the top tuck flap"),U=p.step("Close the top"),O=p.step("Stand it up"),Y=ot({b:p,piece:f,prefix:"w",x0:0,y0:0,widths:[a,c,a,c],labels:["Front","Left side","Back","Right side"],height:u,root:2,angle:90,glueWidth:m,glueTaper:Math.min(m*.5,5),stepGlue:b,stepWalls:v}),[J,S,E,L]=Y.xs,R="w0",D="w2",G="w1",Z="w3",Q=Math.min(d*.45,6),l=o*1.5;p.add({id:"lidTop",label:"Top lid",role:"lid",piece:f,outline:Ue(E,u,E+a,u+c),parent:D,hinge:{a:[E,u],b:[E+a,u]},angle:90,step:U});let w=Le([E,u+c],[E+a,u+c],[0,1],d,{insetA:l,insetB:l,taperA:1,taperB:1,radius:Q});p.add({id:"tuckTop",label:"Top tuck flap",role:"tuck",piece:f,outline:w.outline,parent:"lidTop",hinge:w.hinge,angle:90,step:N,layer:1});let x=e==="reverse"?J:E,k=e==="reverse"?R:D;p.add({id:"lidBot",label:"Bottom lid",role:"lid",piece:f,outline:Ue(x,-c,x+a,0),parent:k,hinge:{a:[x,0],b:[x+a,0]},angle:90,step:y});let P=Le([x,-c],[x+a,-c],[0,-1],d,{insetA:l,insetB:l,taperA:1,taperB:1,radius:Q});p.add({id:"tuckBot",label:"Bottom tuck flap",role:"tuck",piece:f,outline:P.outline,parent:"lidBot",hinge:P.hinge,angle:90,step:$,layer:1});let A=Math.min(g*.45,c*.3),B=(z,V,j,X,q,me)=>{let $e=X?u:0,Ee=X?[0,1]:[0,-1],Ae=[j,$e],ft=[j+c,$e],Fe=q===me,Ze=Le(Ae,ft,Ee,g,{insetA:Fe?l:o*.5,insetB:Fe?o*.5:l,taperA:Fe?A:A*.35,taperB:Fe?A*.35:A,radius:Math.min(g*.25,4)});p.add({id:z,label:`${X?"Top":"Bottom"} dust flap (${V})`,role:"dust",piece:f,outline:Ze.outline,parent:V==="left"?G:Z,hinge:Ze.hinge,angle:90,step:X?_:M,layer:1})},I=e==="straight";B("dustTopL","left",S,!0,!0,!0),B("dustTopR","right",L,!0,!1,!0),B("dustBotL","left",S,!1,!0,I),B("dustBotR","right",L,!1,!1,I),p.pieces.push({id:f,label:"Box",root:D,poseStep:O,pose:{axis:[1,0,0],pivot:[E+a/2,0,0],angle:-90,translate:[0,0,0]}}),p.expect[f]={bbox:[a,c,u],faces:6},p.notes.push(`Inside ${C(i)} \xD7 ${C(r)} \xD7 ${C(s)} mm (panels add ${o} mm for the board). Tuck ${C(d)} mm, glue flap ${C(m)} mm, dust flaps ${C(g)} mm.`);let F=e==="reverse"?"Reverse tuck end box":"Straight tuck end box";return p.finish(`${F} ${C(i)}\xD7${C(r)}\xD7${C(s)} mm`,e==="reverse"?"reverse-tuck-end":"straight-tuck-end",{...n},t,{front:R,caption:`Inside ${C(i)} \xD7 ${C(r)} \xD7 ${C(s)} mm`})}var Lo={id:"reverse-tuck-end",name:"Reverse tuck end box",summary:"The classic retail carton: a glued tube with a tuck lid at each end, top lid hinged on the back and bottom lid on the front.",useFor:"Cosmetics, candles, tea, small electronics, soap: any light product in a rectangular carton. The most common folding carton.",params:[...Io],build:(e,n)=>Bo("reverse",e,n)},Vo={id:"straight-tuck-end",name:"Straight tuck end box",summary:"Like the reverse tuck end, but both lids are hinged on the back panel so they open the same way.",useFor:"Cartons with a window or print on the front that must not be cut by a lid fold, and boxes opened from the front at both ends.",params:[...Io],build:(e,n)=>Bo("straight",e,n)};var No={id:"tray",name:"Open tray",summary:"A base with four walls, corners held by glue flaps on the inside. No lid.",useFor:"Trays, desk organisers, sorting boxes, plant pot trays, inserts that go inside another box.",params:[{name:"length",type:"number",unit:"mm",default:160,min:10,max:800,description:"Inside length (front width)."},{name:"width",type:"number",unit:"mm",default:110,min:10,max:800,description:"Inside width (front to back)."},{name:"height",type:"number",unit:"mm",default:40,min:5,max:400,description:"Inside height of the walls."},{name:"glue",type:"number",unit:"mm",default:0,min:0,max:80,description:"Corner flap width. 0 = auto."}],build(e,n){let t=n.thickness,o=ne(e,"length"),i=ne(e,"width"),r=ne(e,"height"),s=o+t,a=i+t,c=r+t,u=Ve(e,"glue",Math.max(10,Math.min(20,c*.6,s*.3,a*.3))),h=new Me,d=h.step("Fold the corner flaps"),m=h.step("Raise the walls and glue the corners");return rt({b:h,piece:"tray",prefix:"",x0:0,y0:0,a:s,bb:a,hFront:c,hBack:c,hSide:c,t,glueWidth:u,stepFlaps:d,stepWalls:m}),h.pieces.push({id:"tray",label:"Tray",root:"base"}),h.expect.tray={bbox:[s,a,c],faces:5},h.notes.push(`Inside ${C(o)} \xD7 ${C(i)} \xD7 ${C(r)} mm. Corner flaps ${C(u)} mm.`),h.finish(`Open tray ${C(o)}\xD7${C(i)}\xD7${C(r)} mm`,"tray",{...e},n,{front:"front",caption:`Inside ${C(o)} \xD7 ${C(i)} \xD7 ${C(r)} mm`})}},Oo={id:"telescope",name:"Box with lid (telescope)",summary:"Two trays: a base and a slightly larger lid that slides over it. Two pieces of board.",useFor:"Gift boxes, shoe boxes, jewellery, puzzles, keepsakes: anything that should open by lifting a lid.",params:[{name:"length",type:"number",unit:"mm",default:120,min:10,max:800,description:"Inside length of the base."},{name:"width",type:"number",unit:"mm",default:120,min:10,max:800,description:"Inside width of the base."},{name:"height",type:"number",unit:"mm",default:60,min:5,max:400,description:"Inside height of the base."},{name:"lidDepth",type:"number",unit:"mm",default:0,min:0,max:400,description:"Lid wall height. 0 = auto (about 40% of the height). Equal to height for a full-depth lid."},{name:"clearance",type:"number",unit:"mm",default:.5,min:0,max:5,description:"Play between the base and the lid on each side."}],build(e,n){let t=n.thickness,o=ne(e,"length"),i=ne(e,"width"),r=ne(e,"height"),s=ne(e,"clearance"),a=o+t,c=i+t,u=r+t,h=Ve(e,"lidDepth",Math.max(12,u*.4)),d=a+2*t+2*s,m=c+2*t+2*s,g=new Me,p=Math.max(10,Math.min(20,u*.6,a*.3,c*.3)),f=Math.max(8,Math.min(20,h*.6,d*.3,m*.3)),b=g.step("Fold the base corner flaps"),v=g.step("Raise the base walls"),M=g.step("Fold the lid corner flaps"),$=g.step("Raise the lid walls"),y=g.step("Put the lid on"),_=rt({b:g,piece:"base",prefix:"b-",x0:0,y0:0,a,bb:c,hFront:u,hBack:u,hSide:u,t,glueWidth:p,stepFlaps:b,stepWalls:v,labels:{base:"Base bottom"}}),U=a+u+8+h+f,O=rt({b:g,piece:"lid",prefix:"l-",x0:U,y0:(c-m)/2,a:d,bb:m,hFront:h,hBack:h,hSide:h,t,glueWidth:f,stepFlaps:M,stepWalls:$,labels:{base:"Lid top",front:"Lid front",back:"Lid back",left:"Lid left",right:"Lid right"}});return g.pieces.push({id:"base",label:"Base",root:"b-base"}),g.pieces.push({id:"lid",label:"Lid",root:"l-base",poseStep:y,pose:{axis:[1,0,0],pivot:[O.cx,O.cy,0],angle:180,translate:[_.cx-O.cx,_.cy-O.cy,-(u+t)],lift:30,approach:[0,0,-(h+25)]}}),g.expect.base={bbox:[a,c,u],faces:5},g.expect.lid={bbox:[d,m,h],faces:5},g.notes.push(`Base inside ${C(o)} \xD7 ${C(i)} \xD7 ${C(r)} mm. Lid inside ${C(d-t)} \xD7 ${C(m-t)} \xD7 ${C(h-t)} mm with ${s} mm play.`),g.finish(`Box with lid ${C(o)}\xD7${C(i)}\xD7${C(r)} mm`,"telescope",{...e},n,{front:"b-front",caption:`Inside ${C(o)} \xD7 ${C(i)} \xD7 ${C(r)} mm`})}},Co={id:"drawer",name:"Drawer box (matchbox)",summary:"A tray that slides inside a glued sleeve. Two pieces of board.",useFor:"Matchbox-style packaging, card decks, jewellery, chocolates, small kits, premium unboxing.",params:[{name:"length",type:"number",unit:"mm",default:110,min:15,max:600,description:"Inside length of the tray (the sliding direction)."},{name:"width",type:"number",unit:"mm",default:70,min:10,max:600,description:"Inside width of the tray."},{name:"height",type:"number",unit:"mm",default:30,min:5,max:300,description:"Inside height of the tray."},{name:"clearance",type:"number",unit:"mm",default:.6,min:0,max:5,description:"Play between the tray and the sleeve on each side."},{name:"open",type:"number",unit:"%",default:40,min:0,max:90,description:"How far the drawer is pulled out in the preview."}],build(e,n){let t=n.thickness,o=ne(e,"length"),i=ne(e,"width"),r=ne(e,"height"),s=ne(e,"clearance"),a=i+t,c=o+t,u=r+t,h=new Me,d=Math.max(10,Math.min(18,u*.6,a*.3)),m=h.step("Fold the tray corner flaps"),g=h.step("Raise the tray walls"),p=h.step("Fold the sleeve glue flap"),f=h.step("Fold the sleeve and glue it"),b=h.step("Slide the tray in"),v=rt({b:h,piece:"tray",prefix:"t-",x0:0,y0:0,a,bb:c,hFront:u,hBack:u,hSide:u,t,glueWidth:d,stepFlaps:m,stepWalls:g,labels:{base:"Tray bottom",front:"Tray front",back:"Tray back",left:"Tray left",right:"Tray right"}}),M=a+2*t+2*s,$=u+2*t+2*s,y=c,_=Math.min($*.85,Math.max(10,Math.min(15,M*.3))),N=a+u+10+_+8,O=ot({b:h,piece:"sleeve",prefix:"s",x0:N,y0:0,widths:[M,$,M,$],labels:["Sleeve top","Sleeve side","Sleeve bottom","Sleeve side"],height:y,root:2,angle:90,glueWidth:_,glueTaper:Math.min(_*.5,5),stepGlue:p,stepWalls:f}).xs[2]+M/2,Y=ne(e,"open")/100*c;return h.pieces.push({id:"tray",label:"Tray",root:"t-base"}),h.pieces.push({id:"sleeve",label:"Sleeve",root:"s2",poseStep:b,pose:{axis:[0,0,1],pivot:[O,y/2,0],angle:0,translate:[v.cx-O,Y,t+s],lift:$+20,approach:[0,c+15-Y,0]}}),h.expect.tray={bbox:[a,c,u],faces:5},h.expect.sleeve={bbox:[M,$,y],faces:4},h.notes.push(`Tray inside ${C(i)} \xD7 ${C(o)} \xD7 ${C(r)} mm. Sleeve inside ${C(M-t)} \xD7 ${C($-t)} mm, ${s} mm play.`),h.finish(`Drawer box ${C(o)}\xD7${C(i)}\xD7${C(r)} mm`,"drawer",{...e},n,{front:"t-front",caption:`Drawer inside ${C(o)} \xD7 ${C(i)} \xD7 ${C(r)} mm`})}},zo={id:"display",name:"Counter display",summary:"An open tray with a low front, sloped sides and a tall back with a rounded header for a logo.",useFor:"Point-of-sale displays, product stands on a counter, card or flyer holders, shelf-ready trays.",params:[{name:"length",type:"number",unit:"mm",default:160,min:30,max:800,description:"Inside length (front width)."},{name:"width",type:"number",unit:"mm",default:90,min:20,max:800,description:"Inside depth, front to back."},{name:"front",type:"number",unit:"mm",default:40,min:5,max:400,description:"Front wall height."},{name:"back",type:"number",unit:"mm",default:90,min:10,max:600,description:"Back wall height where the sides meet it."},{name:"header",type:"number",unit:"mm",default:60,min:0,max:600,description:"Extra height of the back panel above the sides (the header for a logo)."}],build(e,n){let t=n.thickness,o=ne(e,"length"),i=ne(e,"width"),r=ne(e,"front")+t,s=ne(e,"back")+t,a=ne(e,"header"),c=o+t,u=i+t,h=new Me,d=Math.max(10,Math.min(20,r*.6,c*.25,u*.3)),m=h.step("Fold the corner flaps"),g=h.step("Raise the walls and glue the corners");return rt({b:h,piece:"display",prefix:"",x0:0,y0:0,a:c,bb:u,hFront:r,hBack:s+a,hSide:s,slopedSides:!0,t,glueWidth:d,stepFlaps:m,stepWalls:g,backRadius:a>0?Math.min(a*.5,c*.15,30):0,labels:{back:"Back and header"}}),h.pieces.push({id:"display",label:"Display",root:"base"}),h.expect.display={bbox:[c,u,Math.max(r,s+a)]},h.notes.push(`Inside ${C(o)} \xD7 ${C(i)} mm, front ${C(r-t)} mm, back ${C(s-t)} mm, header ${C(a)} mm.`),h.finish(`Counter display ${C(o)}\xD7${C(i)} mm`,"display",{...e},n,{front:"front",caption:`Inside ${C(o)} \xD7 ${C(i)} mm, front ${C(r-t)} mm, back ${C(s-t)} mm`})}};var jo={id:"prism",name:"Prism box (hexagon, octagon...)",summary:"A tube with 3 to 12 sides closed by a polygon lid with a tuck flap at each end.",useFor:"Hexagonal gift boxes, candle and tea tins replacements, eye-catching retail packaging, triangle boxes for chocolate bars.",params:[{name:"sides",type:"integer",default:6,min:3,max:12,description:"Number of sides."},{name:"diameter",type:"number",unit:"mm",default:70,min:10,max:600,description:"Inside width measured across two flat sides (for an odd number of sides: twice the inside apothem)."},{name:"height",type:"number",unit:"mm",default:90,min:10,max:800,description:"Inside height."},{name:"tuck",type:"number",unit:"mm",default:0,min:0,max:200,description:"Tuck flap depth. 0 = auto."}],build(e,n){let t=n.thickness,o=ne(e,"sides"),i=ne(e,"diameter"),r=ne(e,"height"),a=2*((i+t)/2)*Math.tan(Math.PI/o),c=r+t,u=Ve(e,"tuck",Math.min((c-2)/2*.9,Math.max(8,Math.min(25,a*.45,c*.3)))),h=Math.min(a*.85,Math.max(8,Math.min(15,a*.35))),d=new Me,m=d.step("Fold the glue flap in"),g=d.step("Fold the walls and glue the tube"),p=d.step("Bend the bottom tuck flap"),f=d.step("Close the bottom"),b=d.step("Bend the top tuck flap"),v=d.step("Close the top"),M=d.step("Stand it up"),$=Math.floor(o/2),_=ot({b:d,piece:"box",prefix:"w",x0:0,y0:0,widths:Array(o).fill(a),labels:Array.from({length:o},(O,Y)=>`Side ${Y+1}`),height:c,root:$,angle:360/o,glueWidth:h,glueTaper:Math.min(h*.5,4,a*.2),stepGlue:m,stepWalls:g}).xs[$],N=Math.min(t*1.5,a*.2),U=(O,Y)=>{let J=Y?c:0,S=[_,J],E=[_+a,J],R=Ao(S,E,Y?[0,1]:[0,-1],o);d.add({id:O,label:Y?"Top lid":"Bottom lid",role:"lid",piece:"box",outline:R.outline,parent:`w${$}`,hinge:{a:S,b:E},angle:90,step:Y?v:f});let D=Math.floor(o/2),G=R.outline[D],Z=R.outline[(D+1)%o],Q=te(oe(G,Z),.5),l=ue(W(Q,R.center)),w=Le(G,Z,l,u,{insetA:N,insetB:N,taperA:Math.min(2,a*.05),taperB:Math.min(2,a*.05),radius:Math.min(u*.4,5)});d.add({id:`${O}-tuck`,label:Y?"Top tuck flap":"Bottom tuck flap",role:"tuck",piece:"box",outline:w.outline,parent:O,hinge:w.hinge,angle:90,step:Y?b:p,layer:2})};return U("lidTop",!0),U("lidBot",!1),d.pieces.push({id:"box",label:"Box",root:`w${$}`,poseStep:M,pose:{axis:[1,0,0],pivot:[_+a/2,0,0],angle:-90,translate:[0,0,0]}}),d.notes.push(`${o} sides of ${C(a)} mm, inside ${C(i)} mm across flats, ${C(r)} mm high. Tuck ${C(u)} mm.`),d.finish(`${o}-sided prism box ${C(i)}\xD7${C(r)} mm`,"prism",{...e},n,{front:`w${$}`,caption:`${o} sides \xB7 ${C(i)} mm across \xB7 ${C(r)} mm high`})}};var Kt=[Lo,Vo,No,Oo,Co,jo,zo];function Ei(e){let n=Kt.find(t=>t.id===e);if(!n)throw new Error(`Unknown template "${e}". Available: ${Kt.map(t=>t.id).join(", ")}.`);return n}var it=class extends Error{constructor(t){super(t.join(" "));this.errors=t}errors};function Nn(e,n={}){let t=Ei(e),{values:o,errors:i}=Ro(t,n);if(i.length)throw new it(i);let r={name:"board",thickness:Number(o.thickness),finish:o.finish};return t.build(o,r)}var Do={fold:()=>1,pose:()=>0},en={fold:()=>1,pose:()=>1};function On(e){let n=new Map(e.panels.map(r=>[r.id,r])),t=[],o=new Set,i=(r,s)=>{if(!o.has(r.id)){if(s.has(r.id))throw new Error(`Fold tree has a cycle at panel "${r.id}"`);if(s.add(r.id),r.parent){let a=n.get(r.parent);if(!a)throw new Error(`Panel "${r.id}" folds from unknown panel "${r.parent}"`);i(a,s)}o.add(r.id),t.push(r)}};for(let r of e.panels)i(r,new Set);return t}function Si(e,n){if(!e.hinge||!n)return Re;let{a:t,b:o}=e.hinge,i=ki(e.outline),r=ae(W(o,t),W(i,t)),s=-Math.sign(r)*n*Math.PI/180;return Oe(de(t),[o[0]-t[0],o[1]-t[1],0],s)}function ki(e){let n=0,t=0;for(let o of e)n+=o[0],t+=o[1];return[n/e.length,t/e.length]}function Mi(e,n){let t=e.pose;if(!t||n<=0)return Re;let o=t.translate;if(t.approach){let a=[o[0]+t.approach[0],o[1]+t.approach[1],o[2]+t.approach[2]];if(n<.6){let h=Fo(n/.6),d=Oe(t.pivot,t.axis,h*t.angle*Math.PI/180),m=(t.lift??0)*Math.sin(Math.PI*h);return Ie(zt([a[0]*h,a[1]*h,a[2]*h-m]),d)}let c=Fo((n-.6)/(1-.6)),u=Oe(t.pivot,t.axis,t.angle*Math.PI/180);return Ie(zt([a[0]+(o[0]-a[0])*c,a[1]+(o[1]-a[1])*c,a[2]+(o[2]-a[2])*c]),u)}let i=Oe(t.pivot,t.axis,n*t.angle*Math.PI/180),r=(t.lift??0)*Math.sin(Math.PI*n);return Ie(zt([o[0]*n,o[1]*n,o[2]*n-r]),i)}var Fo=e=>e*e*(3-2*e);function Xe(e,n=en){let t=new Map;for(let r of On(e)){if(!r.parent){t.set(r.id,Re);continue}let s=t.get(r.parent),a=(r.angle??0)*Ho(n.fold(r));t.set(r.id,Ie(s,Si(r,a)))}let o=new Map(e.pieces.map(r=>[r.id,r])),i=new Map;for(let r of e.panels){let s=o.get(r.piece),a=s?Mi(s,Ho(n.pose(s))):Re;i.set(r.id,Ie(a,t.get(r.id)))}return i}function tn(e){return pn(e,[0,0,1])}var Ho=e=>e<0?0:e>1?1:e;var Cn=.001;function $i(e,n){let t=W(e.b,e.a),o=Se(t,t);if(o<1e-12)return null;let i=Math.sqrt(o),r=Math.abs(ae(t,W(n.a,e.a)))/i,s=Math.abs(ae(t,W(n.b,e.a)))/i;if(r>Cn||s>Cn)return null;let a=Se(W(n.a,e.a),t)/o,c=Se(W(n.b,e.a),t)/o;a>c&&([a,c]=[c,a]);let u=Math.max(0,a),h=Math.min(1,c);return h-u>Cn/i?[u,h]:null}function Yo(e,n){let t=[[0,1]];for(let i of n){let r=$i(e,i);if(!r)continue;let s=[];for(let[a,c]of t){if(r[1]<=a||r[0]>=c){s.push([a,c]);continue}r[0]>a&&s.push([a,r[0]]),r[1]<c&&s.push([r[1],c])}if(t=s,!t.length)break}let o=W(e.b,e.a);return t.filter(([i,r])=>(r-i)*Math.hypot(o[0],o[1])>.01).map(([i,r])=>({a:oe(e.a,te(o,i)),b:oe(e.a,te(o,r))}))}function Ne(e){let n=[];for(let t of e.panels)if(!(!t.hinge||!t.parent))for(let o of t.hinge.segments??[t.hinge])n.push({a:o.a,b:o.b,panel:t.id,angle:t.angle??0});for(let t of e.links??[])n.push({a:t.a,b:t.b,panel:t.panel,angle:t.angle});return n}function ze(e,n){let t=e.panels.filter(s=>!n||s.piece===n),o=new Set(t.map(s=>s.id)),i=Ne(e).filter(s=>o.has(s.panel)),r=[];for(let s of t)for(let a of[s.outline,...s.holes??[]])for(let c=0;c<a.length;c++){let u={a:a[c],b:a[(c+1)%a.length]};for(let h of Yo(u,i))r.push(...Yo(h,r))}return r}var Go=e=>`${e[0].toFixed(2)},${e[1].toFixed(2)}`;function qo(e){let n=new Set(e.map((i,r)=>r)),t=new Map;e.forEach((i,r)=>{for(let s of[i.a,i.b]){let a=Go(s);t.has(a)||t.set(a,[]),t.get(a).push(r)}});let o=[];for(;n.size;){let i=n.values().next().value;n.delete(i);let r=[e[i].a,e[i].b];for(let s of[1,-1])for(;;){let a=s===1?r[r.length-1]:r[0],c=(t.get(Go(a))??[]).find(d=>n.has(d));if(c===void 0)break;n.delete(c);let u=e[c],h=pe(u.a,a)<.02?u.b:u.a;s===1?r.push(h):r.unshift(h)}o.push(r)}return o}function st(e){return e.reduce((n,t)=>n+pe(t.a,t.b),0)}var Pi=8;function Uo(e){let n=Math.abs(e[0])<.9?[1,0,0]:[0,1,0],t=Te(re(e,n));return[t,re(e,t)]}var at=(e,n,t,o)=>e.map(i=>{let r=ee(i,n);return[K(r,t),K(r,o)]}),_i=(e,n,t,o)=>gt(n,gt(Je(t,e[0]),Je(o,e[1])));function Ai(e,n){let t=ee(n,e.t),o=e.r;return[o[0]*t[0]+o[3]*t[1]+o[6]*t[2],o[1]*t[0]+o[4]*t[1]+o[7]*t[2],o[2]*t[0]+o[5]*t[1]+o[8]*t[2]]}function Bt(e,n){let t=1/0,o=-1/0;for(let i of e)for(let r of i){let s=r[0]*n[0]+r[1]*n[1];t=Math.min(t,s),o=Math.max(o,s)}return o>t?o-t:0}function Wo(e){if(!e.hinge)return 0;let{a:n,b:t}=e.hinge,o=t[0]-n[0],i=t[1]-n[1],r=Math.hypot(o,i)||1;return Math.max(...e.outline.map(s=>Math.abs((o*(s[1]-n[1])-i*(s[0]-n[0]))/r)))}function Qo(e,n,t){let o=[],i=e.material.thickness,r=new Map(e.panels.map(S=>[S.id,S])),s=S=>r.get(S)?.label??S,a=new Map;for(let S of e.panels)S.parent&&a.set(S.parent,[...a.get(S.parent)??[],S.id]);let c=S=>{let E=new Set([S]),L=[S];for(;L.length;)for(let R of a.get(L.pop())??[])E.has(R)||(E.add(R),L.push(R));return E},u=new Map(e.panels.map(S=>{let E=n.get(S.id);return[S.id,{panel:S,m:E,pts:S.outline.map(L=>le(E,de(L))),normal:tn(E)}]})),h=new Set(e.glue.flatMap(S=>[`${S.flap}|${S.target}`,`${S.target}|${S.flap}`])),d=[],m=[...u.values()];for(let S=0;S<m.length;S++)for(let E=0;E<m.length;E++){if(S===E)continue;let L=m[S],R=m[E];if((L.panel.layer??0)===(R.panel.layer??0)||h.has(`${L.panel.id}|${R.panel.id}`)||ye(re(L.normal,R.normal))>.001||Math.abs(K(ee(L.pts[0],R.pts[0]),R.normal))>.1)continue;let[D,G]=Uo(R.normal),Z=R.pts[0],Q=Ln(at(L.pts,Z,D,G),at(R.pts,Z,D,G)).filter(w=>ce(w)>.05),l=Q.reduce((w,x)=>w+ce(x),0);l<1||d.push({x:L.panel.id,d:R.panel.id,polys:Q,area:l,o:Z,u:D,v:G})}let g=new Map,p=new Map;for(let S of e.panels){if(!S.parent){g.set(S.id,{panel:S.id,held:!0,how:"root"});continue}let E=Math.abs(S.angle??0);if(E<1){g.set(S.id,{panel:S.id,held:!0,how:"flat"});continue}let L=c(S.id),R=e.glue.find(l=>L.has(l.flap)!==L.has(l.target));if(R){g.set(S.id,{panel:S.id,held:!0,how:"glue",via:L.has(R.flap)?R.flap:R.target,by:L.has(R.flap)?R.target:R.flap});continue}let D=d.filter(l=>L.has(l.x)&&!L.has(l.d));if(!D.length)continue;let G=Math.min(2,E/2),Z=Xe(e,{fold:l=>l.id===S.id?1-G/E:1,pose:()=>1}),Q=[];for(let l of D){let w=u.get(l.x),x=u.get(l.d),k=-1/0;for(let P of l.polys)for(let A of[...P,Ge(P)]){let B=_i(A,l.o,l.u,l.v),I=ee(le(Z.get(l.x),Ai(w.m,B)),B),F=K(I,x.normal),z=(w.panel.layer??0)>(x.panel.layer??0)?F:-F,V=ye(I);V>1e-6&&(k=Math.max(k,z>.001&&z>.01*V?z:-1))}k>0&&Q.push({d:l.d,via:l.x,c:l})}Q.length&&p.set(S.id,Q)}let f=S=>g.get(S)?.held===!0;(()=>{let S=!0;for(;S;){S=!1;for(let[E,L]of p){if(f(E))continue;let R=L.filter(D=>f(D.d)).sort((D,G)=>G.c.area-D.c.area)[0];R&&(g.set(E,{panel:E,held:!0,how:R.via===E?"under":"tuck",by:R.d,via:R.via}),S=!0)}}})();let v=e.panels.filter(S=>!f(S.id)),M=new Set(v.map(S=>S.id)),$=S=>{let E=S.parent;for(;E;){if(M.has(E))return!0;E=r.get(E)?.parent}return!1};for(let S of v){if(g.set(S.id,{panel:S.id,held:!1}),$(S)||p.get(S.id)?.some(D=>M.has(D.d)))continue;let L=[...c(S.id)].map(D=>r.get(D)).find(D=>D.role==="tuck"),R=S.label;(S.role==="lid"||S.role==="base")&&L?o.push({severity:"error",code:"TUCK_NOT_ENGAGED",panels:[S.id,L.id],message:`${L.label} does not slide inside a wall once closed, so nothing holds ${R} shut.`,fix:`Put the tuck flap on the edge of ${R} opposite its fold, folded 90\xB0 so it goes down along the inside of a wall, one layer further in than that wall (layer 1, or 2 over glued flaps).`}):S.role==="lid"?o.push({severity:"error",code:"LID_NOT_HELD",panels:[S.id],message:`Nothing holds ${R} shut: board springs back, so it will open on its own.`,fix:`Add a tuck flap on its free edge that slides inside a wall (${Xo(S)} mm deep, a little narrower than the edge), glue it shut with a flap, or close it under another panel.`}):S.role==="base"?o.push({severity:"error",code:"BASE_NOT_HELD",panels:[S.id],message:`Nothing holds ${R} shut: it will drop open under the weight of what is inside.`,fix:"Glue it with a flap (glued crash-lock bottoms hold this way, the strongest), or give it a tuck flap that slides inside a wall and dust flaps under it, for light contents."}):S.role==="wall"||S.role==="header"?o.push({severity:"error",code:"WALL_NOT_HELD",panels:[S.id],message:`${R} is not attached to the rest of the box once folded: nothing stops it falling open.`,fix:`Glue it: add a glue flap on ${S.parent?"the wall next to it":"a neighbour"} that sticks to it (glueTo), or one on ${R} that sticks to its neighbour.`}):o.push({severity:"warning",code:"FLAP_NOT_HELD",panels:[S.id],message:`${R} is not held once folded: it will spring back${S.role==="dust"?" and push the lid up":""}.`,fix:S.role==="glue"?"Say which panel it is glued to (glueTo).":S.role==="dust"?"Close a lid over it, or glue it.":"Glue it, tuck it under another panel, or leave it out."})}for(let S of g.values()){if(S.how!=="tuck"||!S.via||!S.by)continue;let E=r.get(S.panel),L=r.get(S.via);if(E.role!=="lid"&&E.role!=="base")continue;let R=p.get(S.panel).find(z=>z.via===S.via&&z.d===S.by).c,D=u.get(L.id);if(!L.hinge)continue;let G=le(D.m,de(L.hinge.a)),Z=le(D.m,de(L.hinge.b)),Q=Te(ee(Z,G)),l=[K(Q,R.u),K(Q,R.v)],w=u.get(S.by).normal,x=Te(re(w,Q)),k=[K(x,R.u),K(x,R.v)],P=Bt(R.polys,k);S.depth=Math.round(P*10)/10;let A=r.get(S.by),B=Bt([at(u.get(S.by).pts,R.o,R.u,R.v)],l),I=Bt(R.polys,l),F=L.role==="tuck"&&Wo(L)<7;P<Pi-.05&&!F&&o.push({severity:"warning",code:"TUCK_SHALLOW",panels:[L.id],value:P,message:`${L.label} goes only ${P.toFixed(1)} mm into ${A.label}, too little to keep ${E.label} shut when the box is handled.`,fix:`Make it ${Xo(E)} mm deep.`}),B>0&&I<.6*B&&o.push({severity:"warning",code:"TUCK_NARROW",panels:[L.id],value:I,message:`${L.label} covers only ${Math.round(100*I/B)}% of the width of ${A.label}: ${E.label} will twist and its corners lift.`,fix:`Make it nearly as wide as the edge it hangs from, leaving ${Math.max(.5,Math.round(i*15)/10)} mm at each end.`})}let y=[];for(let S of e.pieces){let E=r.get(S.root);if(!S.pose||!E||E.role!=="base")continue;let L=u.get(E.id).normal,R=e.panels.filter(x=>x.piece===S.id&&x.role==="wall"),D=e.panels.filter(x=>x.piece!==S.id&&x.role==="wall"),G=1/0,Z=0,Q=0,l=0;for(let x of R){let k=u.get(x.id),[P,A]=Uo(k.normal),B=[K(L,P),K(L,A)],I=0,F=0;for(let z of D){let V=u.get(z.id);if(ye(re(k.normal,V.normal))>.001)continue;let j=Math.abs(K(ee(V.pts[0],k.pts[0]),k.normal));if(j<.05||j>i+10+t)continue;let X=Ln(at(k.pts,k.pts[0],P,A),at(V.pts,k.pts[0],P,A)).filter(me=>ce(me)>.05);if(!X.length)continue;let q=Bt(X,B);q>I&&(I=q,F=j-i,l=Math.max(l,Bt([at(V.pts,k.pts[0],P,A)],B)))}I>0&&(Q++,I<G?(G=I,Z=F):Z=Math.max(Z,F))}if(!R.length)continue;if(!Q){o.push({severity:"error",code:"LID_NOT_ON_BASE",panels:R.map(x=>x.id),message:`${S.label} does not fit over the walls of the base once put on.`,fix:"Make the lid one board thickness plus a little play (0.3 to 1 mm) bigger than the base on each side."});continue}let w=Math.min(l,Math.max(10,.2*l));G<w-.05&&o.push({severity:"warning",code:"LID_SHALLOW",panels:R.map(x=>x.id),value:G,message:`${S.label} goes only ${G.toFixed(1)} mm over the base: it will slide off when the box is tilted.`,fix:`Make the lid walls at least ${Math.ceil(w)} mm deep.`}),Z>2&&o.push({severity:"warning",code:"LID_LOOSE",panels:R.map(x=>x.id),value:Z,message:`${S.label} has ${Z.toFixed(1)} mm of play on each side: it will rattle and fall off easily.`,fix:"Leave 0.3 to 1 mm of play between the lid and the base."}),y.push(`${S.label} goes ${Math.round(G)} mm over the base`)}let _=[...g.values()],N=_.filter(S=>{let E=r.get(S.panel);return S.held&&(E.role==="lid"||E.role==="base")&&S.how!=="root"}),U=N.map(S=>{let E=r.get(S.panel);return S.how==="tuck"?`${E.label}: ${s(S.via).toLowerCase()} ${(S.depth??0)>=10?Math.round(S.depth??0):S.depth} mm inside ${s(S.by)}`:S.how==="glue"?`${E.label}: glued`:`${E.label}: under ${s(S.by)}`});U.push(...y);let O=_.filter(S=>S.held&&S.how!=="root"&&S.how!=="flat"&&!N.includes(S)).length,Y=_.filter(S=>!S.held).length,J=[...U,O?`${O} other fold${O===1?"":"s"} held by glue or by the panel over ${O===1?"it":"them"}`:"",Y?`${Y} loose flap${Y===1?"":"s"}`:""].filter(Boolean).join("; ")||"nothing to hold";return{issues:o,holds:_,detail:J}}function Xo(e){return Math.round(Math.max(10,Math.min(25,Wo(e)/3)))}var ct={A4:[210,297],A3:[297,420],A2:[420,594],letter:[215.9,279.4],tabloid:[279.4,431.8],"cricut-12x12":[304.8,304.8],"cricut-12x24":[304.8,609.6],"silhouette-12x12":[304.8,304.8]};function Zo(e){let n=Math.abs(e[0])<.9?[1,0,0]:[0,1,0],t=Te(re(e,n));return[t,re(e,t)]}function nn(e,n,t,o){return e.map(i=>{let r=ee(i,n);return[K(r,t),K(r,o)]})}function Jo(e,n,t){let o=ee(t,n),i=K(o,o);if(i<1e-12)return Pe(e,n);let r=Math.max(0,Math.min(1,K(ee(e,n),o)/i));return Pe(e,gt(n,Je(o,r)))}function Ko(e,n,t,o,i){let r=ee(n,e),s=ee(o,t),a=ee(i,t),c=re(r,a),u=K(s,c);if(Math.abs(u)<1e-9)return!1;let h=1/u,d=ee(e,t),m=h*K(d,c);if(m<1e-6||m>1-1e-6)return!1;let g=re(d,s),p=h*K(r,g);if(p<1e-6||m+p>1-1e-6)return!1;let f=h*K(a,g);return f>1e-6&&f<1-1e-6}function Ti(e,n){for(let t=0;t<3;t++)if(Ko(e[t],e[(t+1)%3],n[0],n[1],n[2]))return!0;for(let t=0;t<3;t++)if(Ko(n[t],n[(t+1)%3],e[0],e[1],e[2]))return!0;return!1}function Ri(e){if(!e.hinge)return 1/0;let{a:n,b:t}=e.hinge,o=ue(W(t,n));return Math.max(...e.outline.map(i=>Math.abs(ae(o,W(i,n)))))}function Ii(e){let n=1/0;for(let t=0;t<e.length;t++){let o=e[t],i=e[(t+1)%e.length];if(pe(o,i)<1)continue;let r=ue(W(i,o)),s=Math.max(...e.map(a=>Math.abs(ae(r,W(a,o)))));n=Math.min(n,s)}return n}function Lt(e,n={}){let t=n.tolerance??Math.max(.3,e.material.thickness*.75),o=[],i=[],r=l=>o.push(l),s=(l,w,x)=>{let k=o.slice(w).filter(P=>P.severity==="error").length;i.push({name:l,passed:k===0,detail:k?`${k} problem${k>1?"s":""}`:x()})},a=new Map(e.panels.map(l=>[l.id,l])),c=l=>a.get(l)?.label??l,u=e.material.thickness,h=o.length,d=new Set;for(let l of e.panels)d.has(l.id)&&r({severity:"error",code:"DUPLICATE_ID",message:`Two panels are called "${l.id}".`,panels:[l.id]}),d.add(l.id),l.outline.length<3||ce(l.outline)<1?r({severity:"error",code:"PANEL_DEGENERATE",message:`${l.label} has no area.`,panels:[l.id]}):_t(l.outline)||r({severity:"error",code:"PANEL_SELF_INTERSECTS",message:`${l.label}'s outline crosses itself.`,panels:[l.id],fix:"List the outline points in order around the panel."}),l.parent&&!l.hinge&&r({severity:"error",code:"HINGE_MISSING",message:`${l.label} folds from ${c(l.parent)} but has no fold line.`,panels:[l.id]}),l.angle!==void 0&&Math.abs(l.angle)>180&&r({severity:"error",code:"ANGLE_RANGE",message:`${l.label} folds by ${l.angle}\xB0; a fold is between -180\xB0 and 180\xB0.`,panels:[l.id]}),l.parent&&a.get(l.parent)&&a.get(l.parent).piece!==l.piece&&r({severity:"error",code:"PIECE_MISMATCH",message:`${l.label} folds from a panel of another piece.`,panels:[l.id,l.parent]});for(let l of e.pieces){let w=e.panels.filter(x=>x.piece===l.id&&!x.parent);w.length!==1?r({severity:"error",code:"PIECE_ROOTS",message:`Piece "${l.label}" has ${w.length} panels that fold from nothing; it needs exactly one (its root). Separate parts of the same board must be joined by a fold.`,panels:w.map(x=>x.id)}):w[0].id!==l.root&&r({severity:"warning",code:"PIECE_ROOT_NAME",message:`Piece "${l.label}" says its root is "${l.root}" but the panel without a parent is "${w[0].id}".`})}for(let l of e.panels)e.pieces.some(w=>w.id===l.piece)||r({severity:"error",code:"UNKNOWN_PIECE",message:`${l.label} belongs to unknown piece "${l.piece}".`,panels:[l.id]});try{On(e)}catch(l){r({severity:"error",code:"FOLD_TREE",message:l.message})}if(s("Pattern structure",h,()=>`${e.panels.length} panels in ${e.pieces.length} piece${e.pieces.length>1?"s":""}`),o.some(l=>l.severity==="error"))return G();h=o.length;for(let l of e.panels){if(!l.hinge||!l.parent)continue;let w=a.get(l.parent),{a:x,b:k}=l.hinge;pe(x,k)<1&&r({severity:"error",code:"HINGE_SHORT",message:`The fold between ${l.label} and ${w.label} is shorter than 1 mm.`,panels:[l.id]}),nt(l.outline,x,k,.01)||r({severity:"error",code:"HINGE_NOT_ON_PANEL",message:`The fold line of ${l.label} is not along one of its edges.`,panels:[l.id],fix:"Make the hinge segment one edge of the panel outline."}),nt(w.outline,x,k,.01)||r({severity:"error",code:"HINGE_NOT_ON_PARENT",message:`${l.label} folds along a line that is not an edge of ${w.label}.`,panels:[l.id,w.id],fix:"The two panels must touch along the fold line."})}s("Fold lines on panel edges",h,()=>`${e.panels.filter(l=>l.parent).length} folds`),h=o.length;let m=e.panels.map(l=>be(l.outline));for(let l=0;l<e.panels.length;l++)for(let w=l+1;w<e.panels.length;w++){let x=m[l],k=m[w];if(x.maxX<=k.minX||k.maxX<=x.minX||x.maxY<=k.minY||k.maxY<=x.minY)continue;let P=Tt(e.panels[l].outline,e.panels[w].outline);P>.5&&r({severity:"error",code:"FLAT_OVERLAP",message:`${e.panels[l].label} and ${e.panels[w].label} overlap by ${P.toFixed(1)} mm\xB2 on the flat sheet, so they cannot be cut from one board.`,panels:[e.panels[l].id,e.panels[w].id],value:P,fix:"Shrink or taper one of them, or move the flap to another edge."})}s("No overlap on the flat sheet",h,()=>"every panel has its own board");let g=e.panels.flatMap(l=>l.outline),p=be(g),f=p.w,b=p.h;if(n.sheet){let l=Array.isArray(n.sheet)?n.sheet:ct[n.sheet];if(!l)r({severity:"warning",code:"UNKNOWN_SHEET",message:`Unknown sheet "${n.sheet}". Known: ${Object.keys(ct).join(", ")}.`});else{h=o.length;let w=5,x=(k,P)=>k+2*w<=l[0]&&P+2*w<=l[1]||k+2*w<=l[1]&&P+2*w<=l[0];if(!x(f,b)){let k=e.pieces.every(P=>{let A=be(e.panels.filter(B=>B.piece===P.id).flatMap(B=>B.outline));return x(A.w,A.h)});r({severity:k&&e.pieces.length>1?"warning":"error",code:"SHEET_TOO_SMALL",message:`The layout is ${f.toFixed(0)} \xD7 ${b.toFixed(0)} mm and does not fit on ${Array.isArray(n.sheet)?"the sheet":n.sheet} (${l[0]} \xD7 ${l[1]} mm) with a 5 mm margin.`+(k&&e.pieces.length>1?" Each piece fits on its own sheet.":""),value:Math.max(f,b),fix:k&&e.pieces.length>1?"Cut each piece on its own sheet.":"Use a bigger sheet or make the box smaller."})}s(`Fits the ${Array.isArray(n.sheet)?"sheet":n.sheet} sheet`,h,()=>`${f.toFixed(0)} \xD7 ${b.toFixed(0)} mm`)}}for(let l of e.panels){let w=Ri(l);l.role==="glue"&&w<8&&r({severity:"warning",code:"GLUE_FLAP_NARROW",message:`${l.label} is only ${w.toFixed(1)} mm wide; glue flaps under 8 mm tend to peel.`,panels:[l.id],value:w}),l.role==="tuck"&&w<7&&r({severity:"warning",code:"TUCK_SHORT",message:`${l.label} is only ${w.toFixed(1)} mm deep and may not hold the lid shut.`,panels:[l.id],value:w});let x=Ii(l.outline);x<Math.max(3,4*u)&&r({severity:"warning",code:"FEATURE_TOO_SMALL",message:`${l.label} is only ${x.toFixed(1)} mm across, too thin to cut and fold cleanly in ${u} mm board.`,panels:[l.id],value:x})}let v,M;try{v=Xe(e,en),M=Xe(e,Do)}catch(l){return r({severity:"error",code:"FOLD_FAILED",message:l.message}),G()}let $=(l,w)=>{let x=l.outline.map(F=>le(w,de(F))),k=tn(w),P=It(l.outline),A=[];for(let F=0;F<P.length;F+=3)A.push([x[P[F]],x[P[F+1]],x[P[F+2]]]);let B=[1/0,1/0,1/0],I=[-1/0,-1/0,-1/0];for(let F of x)for(let z=0;z<3;z++)B[z]=Math.min(B[z],F[z]),I[z]=Math.max(I[z],F[z]);return{panel:l,pts:x,normal:k,tris:A,min:B,max:I}},y=new Map(e.panels.map(l=>[l.id,$(l,v.get(l.id))])),_=new Map(e.panels.map(l=>[l.id,$(l,M.get(l.id))])),N=(l,w,x,k=v)=>[le(k.get(l),de(w)),le(k.get(l),de(x))];h=o.length;for(let l of e.seams){if(!a.has(l.a.panel)||!a.has(l.b.panel)){r({severity:"error",code:"SEAM_UNKNOWN_PANEL",message:`Seam "${l.label}" refers to an unknown panel.`});continue}let[w,x]=N(l.a.panel,l.a.a,l.a.b),[k,P]=N(l.b.panel,l.b.a,l.b.b),A=Math.min(Math.max(Pe(w,k),Pe(x,P)),Math.max(Pe(w,P),Pe(x,k)));A>t&&r({severity:"error",code:"SEAM_GAP",message:`${l.label}: ${c(l.a.panel)} and ${c(l.b.panel)} miss each other by ${A.toFixed(1)} mm once folded.`,panels:[l.a.panel,l.b.panel],value:A,fix:"Check panel widths and fold angles: around a tube the fold angles must add up to 360\xB0."})}s("Edges meet once folded",h,()=>`${e.seams.length} seam${e.seams.length===1?"":"s"} closed`),h=o.length;let U=0,O=new Set;for(let l of e.glue){O.add(`${l.flap}|${l.target}`),O.add(`${l.target}|${l.flap}`);let w=y.get(l.flap),x=y.get(l.target);if(!w||!x){r({severity:"error",code:"GLUE_UNKNOWN_PANEL",message:`A glue joint refers to an unknown panel (${l.flap} \u2192 ${l.target}).`});continue}let k=ye(re(w.normal,x.normal)),P=Math.max(...w.pts.map(X=>Math.abs(K(ee(X,x.pts[0]),x.normal))));if(k>.02||P>t){r({severity:"error",code:"GLUE_NOT_FLAT",message:`${w.panel.label} does not lie flat against ${x.panel.label} once folded (${P.toFixed(1)} mm off).`,panels:[l.flap,l.target],value:P,fix:"Check which panel the flap is glued to and the fold angles on the way."});continue}let[A,B]=Zo(x.normal),I=nn(w.pts,x.pts[0],A,B),F=nn(x.pts,x.pts[0],A,B),z=Rt(I,F),V=ce(I),j=V-z;U+=j,z>Math.max(1,V*.03)&&r({severity:"error",code:"GLUE_OVERHANG",message:`${(100*z/V).toFixed(0)}% of ${w.panel.label} sticks out past ${x.panel.label}.`,panels:[l.flap,l.target],value:z,fix:"Make the flap narrower or shorter, or taper its ends."})}s("Glue flaps land on their panel",h,()=>`${e.glue.length} joint${e.glue.length===1?"":"s"}, ${(U/100).toFixed(1)} cm\xB2 of glue`),h=o.length;let Y=e.panels.filter(l=>l.role==="wall");for(let l of e.panels.filter(w=>w.role==="lid")){let w=y.get(l.id);for(let x=0;x<l.outline.length;x++){let k=l.outline[x],P=l.outline[(x+1)%l.outline.length];if(l.hinge&&$t(k,l.hinge.a,l.hinge.b)<.01&&$t(P,l.hinge.a,l.hinge.b)<.01)continue;let[A,B]=N(l.id,k,P),I=1/0;for(let F of Y.filter(z=>z.piece===l.piece)){let z=y.get(F.id).pts;for(let V=0;V<z.length;V++){let j=z[V],X=z[(V+1)%z.length];I=Math.min(I,Math.max(Jo(A,j,X),Jo(B,j,X)))}}I>t&&r({severity:"error",code:"LID_GAP",message:`An edge of ${l.label} is ${I.toFixed(1)} mm away from the top of the walls once closed.`,panels:[l.id],value:I,fix:"The lid must have the same size and shape as the opening of the walls."})}}s("Lids fit the opening",h,()=>{let l=e.panels.filter(w=>w.role==="lid").length;return`${l} lid${l===1?"":"s"} checked`}),h=o.length;let J=Math.min(.2,u*.5),S=new Map,E=l=>{if(!S.has(l.panel.id)){let w=At(l.panel.outline,J),x=v.get(l.panel.id),k=w.map(B=>le(x,de(B))),P=w.length>=3?It(w):[],A=[];for(let B=0;B<P.length;B+=3)A.push([k[P[B]],k[P[B+1]],k[P[B+2]]]);S.set(l.panel.id,A)}return S.get(l.panel.id)},L=0,R=[...y.values()];for(let l=0;l<R.length;l++)for(let w=l+1;w<R.length;w++){let x=R[l],k=R[w];if(x.panel.parent===k.panel.id||k.panel.parent===x.panel.id)continue;let P=!1;for(let I=0;I<3;I++)(x.max[I]<k.min[I]-.01||k.max[I]<x.min[I]-.01)&&(P=!0);if(P)continue;if(ye(re(x.normal,k.normal))<.001){if(Math.abs(K(ee(k.pts[0],x.pts[0]),x.normal))>.05)continue;let[F,z]=Zo(x.normal),V=Tt(nn(x.pts,x.pts[0],F,z),nn(k.pts,x.pts[0],F,z));if(V<1||O.has(`${x.panel.id}|${k.panel.id}`))continue;(x.panel.layer??0)===(k.panel.layer??0)?r({severity:"error",code:"OVERLAP_SAME_LAYER",message:`${x.panel.label} and ${k.panel.label} end up in the same place (${V.toFixed(0)} mm\xB2 overlap) without one going under the other.`,panels:[x.panel.id,k.panel.id],value:V,fix:(()=>{let j=(k.panel.step??0)>=(x.panel.step??0)?k.panel:x.panel;return`Make them shorter so they do not overlap, or put ${j.label} (it folds in last) further inside: layer ${(j.layer??0)+1}.`})()}):L++;continue}let B=!1;for(let I of E(x)){for(let F of E(k))if(Ti(I,F)){B=!0;break}if(B)break}B&&r({severity:"error",code:"COLLISION",message:`${x.panel.label} goes through ${k.panel.label} once folded.`,panels:[x.panel.id,k.panel.id],fix:Bi(x.panel,k.panel)})}if(s("Nothing goes through anything",h,()=>`${L} stacked pair${L===1?"":"s"} in the right order`),e.kind!=="card"){h=o.length;let l=Qo(e,v,t);o.push(...l.issues),s("Stays shut once closed",h,()=>l.detail)}h=o.length;let D=[];for(let l of e.pieces){let w=[..._.values()].filter(V=>V.panel.piece===l.id),x=w.filter(V=>er.has(V.panel.role)),k=x.length?x:w,P=[1/0,1/0,1/0],A=[-1/0,-1/0,-1/0];for(let V of k)for(let j=0;j<3;j++)P[j]=Math.min(P[j],V.min[j]),A[j]=Math.max(A[j],V.max[j]);for(let V of w){if(er.has(V.panel.role))continue;let j=0;for(let X of V.pts)for(let q=0;q<3;q++)j=Math.max(j,P[q]-X[q],X[q]-A[q]);if(j>t){let X=V.panel.role==="tuck"?"TUCK_TOO_LONG":V.panel.role==="glue"?"GLUE_FLAP_TOO_BIG":"FLAP_STICKS_OUT";r({severity:"error",code:X,message:`${V.panel.label} sticks ${j.toFixed(1)} mm out of the box once folded.`,panels:[V.panel.id],value:j,fix:`Make it at least ${Math.ceil(j+1)} mm shorter.`})}}let B=[0,1,2].map(V=>A[V]-P[V]),I=0;for(let V=0;V<3;V++)for(let j of[P[V],A[V]]){let X=k.filter(Ee=>Ee.pts.every(Ae=>Math.abs(Ae[V]-j)<.05));if(!X.length)continue;let q=[0,1,2].filter(Ee=>Ee!==V),me=X.map(Ee=>Ee.pts.map(Ae=>[Ae[q[0]],Ae[q[1]]])),$e=B[q[0]]*B[q[1]];$e>0&&_o(me)>=$e*.97&&I++}let F=V=>V.map(j=>Math.round(j*10)/10);D.push({piece:l.id,label:l.label,size:F(B),outside:F(B.map(V=>V+u)),inside:F(B.map(V=>V-u)),facesClosed:I});let z=e.expect?.[l.id];if(z?.bbox){let V=[...B].sort((q,me)=>q-me),j=[...z.bbox].sort((q,me)=>q-me),X=Math.max(...V.map((q,me)=>Math.abs(q-j[me])));X>Math.max(t,.005*j[2])&&r({severity:"error",code:"SIZE_MISMATCH",message:`${l.label} folds to ${V.map(q=>q.toFixed(1)).join(" \xD7 ")} mm instead of ${j.map(q=>q.toFixed(1)).join(" \xD7 ")} mm.`,value:X})}z?.faces!==void 0&&I<z.faces&&r({severity:"error",code:"NOT_CLOSED",message:`${l.label} has ${I} closed side${I===1?"":"s"} out of the ${z.faces} it should have: there is a gap.`,value:I,fix:"A lid or wall is smaller than the side it should cover."})}return s("Folded size and closed sides",h,()=>D.map(l=>{let w=e.expect?.[l.piece],x=w?.bbox||w?.faces!==void 0?"":" (no size or closed sides given, so only measured)";return`${l.label}: ${l.inside.join(" \xD7 ")} mm inside${w?.faces!==void 0?`, ${l.facesClosed} closed sides`:""}${x}`}).join("; ")),G();function G(){let l=ze(e),w=o.filter(B=>B.severity==="error").length,x=o.filter(B=>B.severity==="warning").length,k=w===0,P=e.panels.flatMap(B=>B.outline),A=P.length?be(P):{w:0,h:0};return{ok:k,summary:k?`Folds correctly: ${i.length} checks passed${x?`, ${x} warning${x>1?"s":""}`:""}.`:`${w} problem${w>1?"s":""} found${x?` and ${x} warning${x>1?"s":""}`:""}. Fix them and check again.`,checks:i,issues:o,measurements:{sheet:{width:lt(A.w),height:lt(A.h)},boardArea:lt(e.panels.reduce((B,I)=>B+ce(I.outline),0)),cutLength:lt(st(l)),creaseLength:lt(st(Ne(e))),glueArea:lt(Z()),panels:e.panels.length,pieces:Q()}}}function Z(){try{return U}catch{return 0}}function Q(){try{return D}catch{return[]}}}var lt=e=>Math.round(e*10)/10,er=new Set(["wall","base","lid","header"]);function Bi(e,n){let t=[e.role,n.role];return t.includes("tuck")?"The tuck flap is probably too long for the box height: make it shorter.":t.includes("dust")?"Dust flaps are probably too deep or too wide: make them smaller or taper their ends.":t.includes("glue")?"Taper the glue flap ends so they clear the neighbouring flaps.":"Check the fold angles and panel sizes."}var Li={print:{cut:"#111111",crease:"#2563eb",reverse:"#dc2626",width:.3,dash:"3 2",rdash:"5 1.5 1 1.5"},cricut:{cut:"#000000",crease:"#2563eb",reverse:"#2563eb",width:.25,dash:"",rdash:""},laser:{cut:"#ff0000",crease:"#0000ff",reverse:"#0000ff",width:.01,dash:"",rdash:""}},H=e=>(Math.round(e*1e3)/1e3).toString(),Vt=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function We(e,n={}){let t=n.profile??"print",o=Li[t],i=n.margin??10,r=e.panels.flatMap(y=>y.outline),s=be(r),a=t==="print"?16:0,c=s.w+2*i,u=s.h+2*i+a,h=y=>y-s.minX+i,d=y=>s.maxY-y+i,m=y=>`${H(h(y[0]))},${H(d(y[1]))}`,g=y=>{let _=y.length>2&&Math.hypot(y[0][0]-y[y.length-1][0],y[0][1]-y[y.length-1][1])<.02;return(_?y.slice(0,-1):y).map((U,O)=>`${O?"L":"M"}${m(U)}`).join("")+(_?"Z":"")},p=[];if(p.push('<?xml version="1.0" encoding="UTF-8"?>'),p.push(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="${H(c)}mm" height="${H(u)}mm" viewBox="0 0 ${H(c)} ${H(u)}">`),p.push(`<title>${Vt(e.name)}</title>`),p.push(`<desc>Made with fold-engine. Units: millimetres. ${e.kind==="card"?"Card":"Board"} ${e.material.thickness} mm. Cut on the solid lines, fold on the dashed lines.</desc>`),t==="print"){p.push('<defs><pattern id="glue" width="2.5" height="2.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="2.5" stroke="#9ca3af" stroke-width="0.35"/></pattern></defs>'),p.push('<g id="glue-areas" inkscape:groupmode="layer" inkscape:label="Glue">');for(let y of e.panels.filter(_=>_.role==="glue"))p.push(`<path d="${g([...y.outline,y.outline[0]])}" fill="url(#glue)" stroke="none"/>`);p.push("</g>")}let f=e.pieces.map(y=>y.id);p.push(`<g id="cut" inkscape:groupmode="layer" inkscape:label="Cut" fill="none" stroke="${o.cut}" stroke-width="${o.width}" stroke-linejoin="round" stroke-linecap="round">`);for(let y of f)for(let _ of qo(ze(e,y)))p.push(`<path d="${g(_)}"/>`);p.push("</g>");let b=Ne(e),v=e.kind==="card",M=v?b.filter(y=>y.angle<0):b.filter(y=>y.angle>=0),$=v?b.filter(y=>y.angle>=0):b.filter(y=>y.angle<0);p.push(`<g id="crease" inkscape:groupmode="layer" inkscape:label="${v?"Valley fold (score)":"Fold (score)"}" fill="none" stroke="${o.crease}" stroke-width="${o.width}"${o.dash?` stroke-dasharray="${o.dash}"`:""}>`);for(let y of M)p.push(`<path d="M${m(y.a)}L${m(y.b)}"/>`);if(p.push("</g>"),$.length){p.push(`<g id="crease-reverse" inkscape:groupmode="layer" inkscape:label="${v?"Mountain fold (score)":"Reverse fold"}" fill="none" stroke="${o.reverse}" stroke-width="${o.width}"${o.rdash?` stroke-dasharray="${o.rdash}"`:""}>`);for(let y of $)p.push(`<path d="M${m(y.a)}L${m(y.b)}"/>`);p.push("</g>")}if(v&&t==="print"){p.push('<g id="glue-marks" inkscape:groupmode="layer" inkscape:label="Glue tab positions" fill="none" stroke="#9ca3af" stroke-width="0.25" stroke-dasharray="1 1">');for(let _ of e.marks??[])p.push(`<path d="${g([..._.outline,_.outline[0]])}"/>`);p.push("</g>"),p.push('<g id="labels" inkscape:groupmode="layer" inkscape:label="Labels" font-family="Helvetica, Arial, sans-serif" fill="#6b7280" text-anchor="middle">');for(let _ of e.pieces.filter(N=>N.id!=="card")){let N=e.panels.filter(O=>O.piece===_.id).flatMap(O=>O.outline);if(!N.length)continue;let U=be(N);p.push(`<text x="${H(h(U.minX+U.w/2))}" y="${H(d(U.minY)+4.5)}" font-size="2.8">${Vt(_.label)} \xB7 glue the tabs on the marks</text>`)}for(let _ of e.panels.filter(N=>N.role==="glue")){let N=Ge(_.outline);p.push(`<text x="${H(h(N[0]))}" y="${H(d(N[1])+.8)}" font-size="2.2">glue</text>`)}let y=u-a+6;p.push(`<text x="${H(i)}" y="${H(y)}" font-size="3.2" text-anchor="start" fill="#111111">${Vt(e.name)}</text>`),p.push('<g font-size="2.6" text-anchor="start">'),p.push(`<line x1="${H(i)}" y1="${H(y+5)}" x2="${H(i+8)}" y2="${H(y+5)}" stroke="${o.cut}" stroke-width="0.3"/><text x="${H(i+10)}" y="${H(y+5.9)}">cut</text>`),p.push(`<line x1="${H(i+20)}" y1="${H(y+5)}" x2="${H(i+28)}" y2="${H(y+5)}" stroke="${o.crease}" stroke-width="0.3" stroke-dasharray="${o.dash}"/><text x="${H(i+30)}" y="${H(y+5.9)}">valley fold</text>`),p.push(`<line x1="${H(i+52)}" y1="${H(y+5)}" x2="${H(i+60)}" y2="${H(y+5)}" stroke="${o.reverse}" stroke-width="0.3" stroke-dasharray="${o.rdash}"/><text x="${H(i+62)}" y="${H(y+5.9)}">mountain fold (seen from the printed side)</text>`),p.push(`<text x="${H(i+126)}" y="${H(y+5.9)}">${s.w.toFixed(0)} \xD7 ${s.h.toFixed(0)} mm \xB7 ${e.material.thickness} mm card</text>`),p.push("</g></g>")}if(t==="print"&&!v){p.push('<g id="labels" inkscape:groupmode="layer" inkscape:label="Labels" font-family="Helvetica, Arial, sans-serif" fill="#6b7280" text-anchor="middle">');for(let _ of e.panels){let N=ce(_.outline);if(N<250)continue;let U=Ge(_.outline),O=Math.max(2,Math.min(4,Math.sqrt(N)/9)),Y=_.role==="glue"?"glue":_.label;p.push(`<text x="${H(h(U[0]))}" y="${H(d(U[1])+O*.35)}" font-size="${H(O)}">${Vt(Y)}</text>`)}let y=u-a+6;p.push(`<text x="${H(i)}" y="${H(y)}" font-size="3.2" text-anchor="start" fill="#111111">${Vt(e.name)}</text>`),p.push('<g font-size="2.6" text-anchor="start">'),p.push(`<line x1="${H(i)}" y1="${H(y+5)}" x2="${H(i+8)}" y2="${H(y+5)}" stroke="${o.cut}" stroke-width="0.3"/><text x="${H(i+10)}" y="${H(y+5.9)}">cut</text>`),p.push(`<line x1="${H(i+22)}" y1="${H(y+5)}" x2="${H(i+30)}" y2="${H(y+5)}" stroke="${o.crease}" stroke-width="0.3" stroke-dasharray="${o.dash}"/><text x="${H(i+32)}" y="${H(y+5.9)}">fold away from you (printed side up)</text>`),p.push(`<rect x="${H(i+92)}" y="${H(y+3.5)}" width="8" height="3" fill="url(#glue)"/><text x="${H(i+102)}" y="${H(y+5.9)}">glue</text>`),p.push(`<text x="${H(i+116)}" y="${H(y+5.9)}">${s.w.toFixed(0)} \xD7 ${s.h.toFixed(0)} mm \xB7 board ${e.material.thickness} mm</text>`),p.push("</g></g>")}return p.push("</svg>"),p.join(`
`)}function Qe(e){let n=[],t=(i,r)=>n.push(i,typeof r=="number"?(Math.round(r*1e4)/1e4).toString():r);t(0,"SECTION"),t(2,"HEADER"),t(9,"$ACADVER"),t(1,"AC1009"),t(9,"$INSUNITS"),t(70,4),t(0,"ENDSEC"),t(0,"SECTION"),t(2,"TABLES"),t(0,"TABLE"),t(2,"LAYER"),t(70,3);for(let[i,r]of[["CUT",1],["CREASE",5],["REVERSE_CREASE",3]])t(0,"LAYER"),t(2,i),t(70,0),t(62,r),t(6,"CONTINUOUS");t(0,"ENDTAB"),t(0,"ENDSEC"),t(0,"SECTION"),t(2,"ENTITIES");let o=(i,r,s)=>{t(0,"LINE"),t(8,i),t(10,r[0]),t(20,r[1]),t(30,0),t(11,s[0]),t(21,s[1]),t(31,0)};for(let i of ze(e))o("CUT",i.a,i.b);for(let i of Ne(e))o(i.angle<0?"REVERSE_CREASE":"CREASE",i.a,i.b);return t(0,"ENDSEC"),t(0,"EOF"),n.join(`
`)+`
`}import{readFileSync as tr,existsSync as nr}from"node:fs";import{fileURLToPath as Vi}from"node:url";import{dirname as Ni,join as pt}from"node:path";var ut=Ni(Vi(import.meta.url)),Oi="0.188.0";function zn(e,n="viewer"){if(e)return or(e);for(let t of[pt(ut,`${n}.js`),pt(ut,`../${n}.js`),pt(ut,`../../dist/${n}.js`)])if(nr(t))return`<script>${tr(t,"utf8").replace(/<\/script/gi,"<\\/script")}</script>`;for(let t of[pt(ut,`${n}.esm.js`),pt(ut,`../server/${n}.esm.js`),pt(ut,`../../server/${n}.esm.js`)])if(nr(t))return or(tr(t,"utf8"));throw new Error("The 3D viewer is missing. Run `npm run build` first.")}function or(e){let n=`https://cdn.jsdelivr.net/npm/three@${Oi}`,t={imports:{three:`${n}/build/three.module.js`,"three/examples/jsm/":`${n}/examples/jsm/`}};return`<script type="importmap">${JSON.stringify(t)}</script>
<script type="module">${e.replace(/<\/script/gi,"<\\/script")}</script>`}var _e=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),jn=e=>JSON.stringify(e).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029");function dt(e){return e.replace(/×/g,"x").toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g,"").trim().replace(/[\s_]+/g,"-").replace(/-+/g,"-").slice(0,60)||"pattern"}function Fn(e,n,t={}){let o=n.measurements.pieces[0],r=[e.view?.caption??(o?`Inside ${o.inside.map(a=>Math.round(a)).join(" \xD7 ")} mm`:""),`${e.material.thickness} mm ${e.material.finish} board`,`${e.panels.length} panels`,e.pieces.length>1?`${e.pieces.length} pieces`:""].filter(Boolean).join("  \xB7  "),s={pattern:e,report:n,svg:We(e,{profile:"print"}),dxf:Qe(e),slug:dt(e.name)};return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${_e(e.name)}</title>
<style>
:root { --ink: #1c1a17; --muted: #7a736a; --line: rgba(28,26,23,.10); --card: rgba(255,253,250,.82); --ok: #2f7d4f; --bad: #b4322a; --warn: #a86a12; }
* { box-sizing: border-box; }
html, body { margin: 0; height: 100%; overflow: hidden; }
body { font-family: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: var(--ink);
  background: radial-gradient(120% 90% at 50% 30%, #fbf9f5 0%, #f1ece4 55%, #e7e0d5 100%); -webkit-font-smoothing: antialiased; font-feature-settings: "tnum" 1, "cv11" 1; }
#stage { position: fixed; inset: 0; }
#stage canvas { display: block; outline: none; }
header { position: fixed; top: 32px; left: 40px; pointer-events: none; max-width: 52vw; }
.eyebrow { font-size: 11px; letter-spacing: .16em; text-transform: uppercase; color: var(--muted); font-weight: 600; }
h1 { margin: 10px 0 8px; font-size: 30px; line-height: 1.1; letter-spacing: -.025em; font-weight: 650; }
.sub { font-size: 13.5px; color: var(--muted); white-space: pre; }
.top-right { position: fixed; top: 30px; right: 36px; display: flex; gap: 10px; align-items: flex-start; }
button { font: inherit; color: inherit; cursor: pointer; }
.pill { display: inline-flex; align-items: center; gap: 9px; height: 36px; padding: 0 16px; border-radius: 999px; border: 1px solid var(--line);
  background: var(--card); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); font-size: 13px; font-weight: 550; box-shadow: 0 1px 2px rgba(0,0,0,.04); }
.pill:hover { background: #fff; }
.dot { width: 8px; height: 8px; border-radius: 50%; background: var(--ok); box-shadow: 0 0 0 3px rgba(47,125,79,.15); }
#badge.bad .dot { background: var(--bad); box-shadow: 0 0 0 3px rgba(180,50,42,.15); }
#checks-pop { position: fixed; top: 76px; right: 36px; width: 380px; max-height: 60vh; overflow: auto; padding: 8px 6px; border-radius: 16px; border: 1px solid var(--line);
  background: rgba(255,253,250,.94); backdrop-filter: blur(16px); box-shadow: 0 18px 50px -20px rgba(40,30,20,.35); opacity: 0; transform: translateY(-6px); pointer-events: none; transition: .18s ease; }
body.show-checks #checks-pop { opacity: 1; transform: none; pointer-events: auto; }
#checks { list-style: none; margin: 0; padding: 0; }
#checks li { display: grid; grid-template-columns: 22px 1fr; gap: 2px 6px; padding: 8px 12px; font-size: 13px; border-radius: 10px; }
#checks li .mark { grid-row: span 2; font-size: 12px; line-height: 19px; color: var(--ok); font-weight: 700; }
#checks li.fail .mark { color: var(--bad); } #checks li.warn .mark { color: var(--warn); }
#checks li .cn { font-weight: 550; } #checks li .cd { color: var(--muted); font-size: 12px; }
.dock { position: fixed; left: 50%; bottom: 30px; transform: translateX(-50%); width: min(720px, calc(100vw - 48px)); display: grid; grid-template-columns: 44px 1fr auto; gap: 18px; align-items: center;
  padding: 14px 16px 14px 14px; border-radius: 22px; border: 1px solid var(--line); background: var(--card); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); box-shadow: 0 20px 60px -28px rgba(40,30,20,.45); }
#play { width: 44px; height: 44px; border-radius: 50%; border: 0; background: var(--ink); color: #fff; display: grid; place-items: center; transition: transform .12s; }
#play:active { transform: scale(.95); }
#play svg { width: 16px; height: 16px; } #play .i-pause { display: none; } #play.on .i-play { display: none; } #play.on .i-pause { display: block; }
.meta { display: flex; align-items: baseline; gap: 10px; margin: 0 0 9px; min-width: 0; }
#step-count { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); font-weight: 650; flex: none; }
#step-label { font-size: 14.5px; font-weight: 550; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.track { position: relative; height: 18px; }
#ticks span { position: absolute; top: 7px; width: 1px; height: 4px; background: rgba(28,26,23,.22); }
#scrub { -webkit-appearance: none; appearance: none; position: absolute; inset: 0; width: 100%; margin: 0; background: transparent; --p: 0%; }
#scrub::-webkit-slider-runnable-track { height: 4px; border-radius: 4px; background: linear-gradient(90deg, var(--ink) var(--p), rgba(28,26,23,.12) var(--p)); }
#scrub::-moz-range-track { height: 4px; border-radius: 4px; background: rgba(28,26,23,.12); }
#scrub::-moz-range-progress { height: 4px; border-radius: 4px; background: var(--ink); }
#scrub::-webkit-slider-thumb { -webkit-appearance: none; width: 16px; height: 16px; margin-top: -6px; border-radius: 50%; background: #fff; border: 1.5px solid var(--ink); box-shadow: 0 1px 4px rgba(0,0,0,.18); }
#scrub::-moz-range-thumb { width: 14px; height: 14px; border-radius: 50%; background: #fff; border: 1.5px solid var(--ink); }
.seg { display: flex; gap: 4px; padding: 3px; border-radius: 12px; background: rgba(28,26,23,.06); }
.seg button { border: 0; background: transparent; padding: 7px 11px; border-radius: 9px; font-size: 12.5px; font-weight: 550; color: var(--muted); }
.seg button:hover { background: #fff; color: var(--ink); }
#dieline { position: fixed; top: 0; right: 0; bottom: 0; width: min(640px, 92vw); background: #fffdfa; border-left: 1px solid var(--line); box-shadow: -30px 0 80px -40px rgba(40,30,20,.4);
  transform: translateX(102%); transition: transform .28s cubic-bezier(.2,.8,.2,1); display: flex; flex-direction: column; }
body.show-dieline #dieline { transform: none; }
.dl-head { display: flex; align-items: center; justify-content: space-between; padding: 26px 28px 12px; }
.dl-head h2 { margin: 0; font-size: 18px; letter-spacing: -.01em; font-weight: 650; }
.dl-head p { margin: 4px 0 0; color: var(--muted); font-size: 12.5px; }
#dieline-close { border: 0; background: rgba(28,26,23,.06); width: 32px; height: 32px; border-radius: 50%; font-size: 16px; }
#dieline-art { flex: 1; min-height: 0; padding: 8px 28px; display: flex; align-items: center; justify-content: center; overflow: auto; }
#dieline-art svg { width: 100%; height: auto; max-height: 100%; }
.dl-foot { display: flex; gap: 10px; padding: 16px 28px 28px; border-top: 1px solid var(--line); }
.dl-foot button { flex: 1; height: 42px; border-radius: 12px; border: 1px solid var(--line); background: #fff; font-weight: 600; font-size: 13.5px; }
.dl-foot button.primary { background: var(--ink); color: #fff; border-color: var(--ink); }
.hint { position: fixed; left: 40px; bottom: 40px; font-size: 12px; color: var(--muted); }
.hint .steps-only, body.mode-steps .hint .play-only { display: none; } body.mode-steps .hint .steps-only { display: inline; }
.mode { background: var(--card); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border: 1px solid var(--line); border-radius: 999px; padding: 3px; height: 36px; }
.mode button { border-radius: 999px; padding: 0 13px; height: 28px; }
.mode button.on { background: var(--ink); color: #fff; }
.mode button.on:hover { background: var(--ink); color: #fff; }
body.mode-steps .dock { display: none; }
#guide { display: none; position: fixed; left: 50%; bottom: 30px; transform: translateX(-50%); width: min(560px, calc(100vw - 32px)); padding: 18px 20px 16px; border-radius: 22px;
  border: 1px solid var(--line); background: var(--card); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); box-shadow: 0 20px 60px -28px rgba(40,30,20,.45); }
body.mode-steps #guide { display: block; }
.g-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
#g-count { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); font-weight: 650; }
#g-replay { border: 0; background: transparent; color: var(--muted); font-size: 12.5px; font-weight: 550; padding: 4px 2px; }
#g-replay:hover { color: var(--ink); }
#g-title { margin: 8px 0 6px; font-size: 19px; line-height: 1.25; letter-spacing: -.015em; font-weight: 650; }
#g-actions { margin: 0; padding: 0; list-style: none; font-size: 14px; line-height: 1.5; color: #3d3833; min-height: 42px; }
#g-actions li + li { margin-top: 3px; } #g-actions:empty { min-height: 0; }
.g-foot { display: flex; align-items: center; gap: 14px; margin-top: 14px; }
#g-dots { flex: 1; display: flex; gap: 4px; min-width: 0; }
#g-dots button { flex: 1; height: 18px; border: 0; padding: 0; background: transparent; position: relative; min-width: 6px; }
#g-dots button::after { content: ""; position: absolute; left: 0; right: 0; top: 7px; height: 4px; border-radius: 4px; background: rgba(28,26,23,.12); transition: background .2s; }
#g-dots button.done::after { background: rgba(28,26,23,.55); }
#g-dots button.now::after { background: #1a94cf; }
.g-nav { display: flex; gap: 8px; flex: none; }
.g-nav button { height: 38px; border-radius: 12px; border: 1px solid var(--line); background: #fff; font-weight: 600; font-size: 13.5px; padding: 0 16px; }
.g-nav button:disabled { opacity: .4; cursor: default; }
#g-next { background: var(--ink); color: #fff; border-color: var(--ink); min-width: 84px; }
@media (max-width: 700px) { header { left: 20px; top: 20px; max-width: 70vw; } h1 { font-size: 22px; } .top-right { right: 16px; top: 18px; } .hint { display: none; } .sub { white-space: normal; }
  #guide { bottom: 12px; padding: 14px 16px 12px; border-radius: 18px; } #g-title { font-size: 17px; } #g-actions { font-size: 13.5px; } }
@media (max-width: 560px) { .top-right { left: 16px; right: 16px; top: 112px; gap: 6px; justify-content: space-between; }
  .pill, .mode button { font-size: 12.5px; white-space: nowrap; } .pill { padding: 0 12px; } .mode button { padding: 0 10px; }
  #badge-text { display: none; } #badge::after { content: "Checks"; } }
</style>
</head>
<body>
<div id="stage"></div>
<header>
  <div class="eyebrow">Fold engine \xB7 ${_e(e.template??"custom pattern")}</div>
  <h1>${_e(e.name)}</h1>
  <div class="sub">${_e(r)}</div>
</header>
<div class="top-right">
  <div class="seg mode" role="group" aria-label="View"><button id="mode-play" class="on" aria-pressed="true">Animation</button><button id="mode-steps" aria-pressed="false">Step by step</button></div>
  <button id="badge" class="pill"><span class="dot"></span><span id="badge-text"></span></button>
  <button id="dieline-btn" class="pill">Dieline</button>
</div>
<div id="checks-pop"><ul id="checks"></ul></div>
<div class="dock">
  <button id="play" aria-label="Play"><svg class="i-play" viewBox="0 0 16 16"><path d="M4 2.5v11l9.5-5.5z" fill="currentColor"/></svg><svg class="i-pause" viewBox="0 0 16 16"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor"/></svg></button>
  <div><div class="meta"><span id="step-count"></span><span id="step-label"></span></div><div class="track"><div id="ticks"></div><input id="scrub" type="range" min="0" step="0.001" value="0"></div></div>
  <div class="seg"><button id="to-flat">Flat</button><button id="to-folded">Folded</button></div>
</div>
<div id="guide" aria-live="polite">
  <div class="g-top"><span id="g-count"></span><button id="g-replay">Replay step</button></div>
  <div id="g-title"></div>
  <ul id="g-actions"></ul>
  <div class="g-foot"><div id="g-dots"></div><div class="g-nav"><button id="g-prev">Back</button><button id="g-next">Next</button></div></div>
</div>
<div class="hint"><span class="play-only">Drag to orbit \xB7 scroll to zoom \xB7 space to play</span><span class="steps-only">Drag to orbit \xB7 \u2190 \u2192 to change step</span></div>
<aside id="dieline">
  <div class="dl-head"><div><h2>Dieline</h2><p>${_e(`${n.measurements.sheet.width} \xD7 ${n.measurements.sheet.height} mm \xB7 cut ${Math.round(n.measurements.cutLength)} mm \xB7 fold ${Math.round(n.measurements.creaseLength)} mm`)}</p></div><button id="dieline-close" aria-label="Close">\u2715</button></div>
  <div id="dieline-art"></div>
  <div class="dl-foot"><button id="dl-svg" class="primary">Download SVG</button><button id="dl-dxf">Download DXF</button></div>
</aside>
<script>window.__FOLD__ = ${jn(s)};</script>
${zn(t.viewerModule)}
</body>
</html>`}function Hn(e){if(!e||typeof e!="object")throw new Error("A pattern must be a JSON object.");if(!Array.isArray(e.panels)||!e.panels.length)throw new Error("A pattern needs a non-empty `panels` array.");let n={format:qe,name:String(e.name??"Custom pattern"),template:e.template,params:e.params,units:"mm",material:{name:e.material?.name??"board",thickness:Number(e.material?.thickness??.4),finish:e.material?.finish??"kraft"},panels:e.panels.map((t,o)=>{if(!Array.isArray(t.outline))throw new Error(`Panel ${t.id??o} needs an \`outline\` array of [x, y] points.`);return{role:"wall",piece:"main",label:t.id??`Panel ${o+1}`,...t}}),seams:e.seams??[],glue:e.glue??[],pieces:e.pieces??[],steps:e.steps??[],expect:e.expect,view:e.view};if(!n.pieces.length){let t=[...new Set(n.panels.map(o=>o.piece))];n.pieces=t.map(o=>({id:o,label:o,root:n.panels.find(i=>i.piece===o&&!i.parent)?.id??""}))}if(!n.steps.length){let t=Math.max(1,...n.panels.map(o=>o.step??1));n.steps=Array.from({length:t},(o,i)=>({n:i+1,label:`Step ${i+1}`})),n.panels.forEach(o=>{o.parent&&!o.step&&(o.step=1)})}return n}var xr=cn(qt(),1);var ar=cn(qt(),1),rn=4,Dn=e=>Math.round(e*100)/100,T=(e,n)=>[Dn(e),Dn(n)];function lr(e,n,t,o){let i=Math.max(rn,n*.06),r=i,s=n-i,a=s-r,c=n/2;if(t<=.5||a<4)return[];switch(e){case"gable":return[T(r,0),T(c,t),T(s,0)];case"arch":{let u=[T(r,0)],h=a/2;for(let d=1;d<20;d++){let m=Math.PI-Math.PI*d/20;u.push(T(c+h*Math.cos(m),t*Math.sin(m)))}return u.push(T(s,0)),u}case"tiers":{let u=t/3,h=a,d=a*.68,m=a*.36;return[T(c-h/2,0),T(c-h/2,u),T(c-d/2,u),T(c-d/2,2*u),T(c-m/2,2*u),T(c-m/2,3*u),T(c+m/2,3*u),T(c+m/2,2*u),T(c+d/2,2*u),T(c+d/2,u),T(c+h/2,u),T(c+h/2,0)]}case"spire":{let u=Math.max(5,a*.42),h=t*.42;return[T(c-u/2,0),T(c-u/2,h),T(c,t),T(c+u/2,h),T(c+u/2,0)]}case"crenels":{let u=t*.45,h=Math.max(3,Math.round(a/9)|1),d=a/h,m=[T(r,0)];for(let g=0;g<h;g++){let p=r+g*d,f=p+d,b=g%2===0;m.push(T(p,b?t:u),T(f,b?t:u))}return m.push(T(s,0)),m}case"sawtooth":{let u=Math.max(2,Math.round(a/14)),h=a/u,d=[T(r,0)];for(let m=0;m<u;m++){let g=r+m*h;d.push(T(g,t),T(g+h,t*.25))}return d.push(T(s,0)),d}case"custom":return(o??[]).map(u=>T(u[0],u[1]));default:return[]}}function cr(e,n,t){if(e==="flat"||e==="custom")return 0;let o=t-3,i=e==="spire"?n*.9:e==="crenels"?Math.min(9,n*.25):e==="sawtooth"?n*.22:e==="tiers"?n*.45:n*.38;return Dn(Math.max(0,Math.min(o,i)))}function pr(e,n,t,o){return[T(e,n),T(t,n),T(t,o),T(e,o)]}function rr(e,n,t,o){let i=t-e,r=i/2,s=o-r;if(s<=n+.5)return pr(e,n,t,o);let a=[T(e,n),T(t,n),T(t,s)];for(let c=1;c<10;c++){let u=Math.PI*c/10;a.push(T(e+r+r*Math.cos(u),s+r*Math.sin(u)))}return a.push(T(e,s)),a}function zi(e,n,t,o=18){let i=[];for(let r=0;r<o;r++){let s=2*Math.PI*r/o;i.push(T(e+t*Math.cos(s),n+t*Math.sin(s)))}return i}function ur(e,n,t){let o=[],i=Math.max(3,e*.14),r=Math.max(3,n*.08),s=Math.max(3,n*.08),a=0;if(t.door){let u=Math.min(Math.max(6,e*.24),e-2*i),h=Math.min(n*.32,22);if(u>=4&&h>=6){let d=(e-u)/2;o.push(rr(d,2,d+u,2+h)),a=2+h,s=a+Math.max(3,n*.06)}}let c=t.windows;if(c&&c.rows>0&&c.cols>0){let u=(e-2*i)/c.cols,h=(n-s-r)/c.rows,d=Math.min(u*.58,u-2.5),m=Math.min(h*.62,h-2.5);if(d>=2&&m>=2)for(let g=0;g<c.rows;g++)for(let p=0;p<c.cols;p++){let f=i+u*(p+.5),b=s+h*(g+.5);c.shape==="round"?o.push(zi(f,b,Math.min(d,m)/2)):c.shape==="arched"?o.push(rr(f-d/2,b-m/2,f+d/2,b+m/2)):o.push(pr(f-d/2,b-m/2,f+d/2,b+m/2))}}return o}function ji(e,n){let t=n[n.length-1],o=n.slice(0,-1).reverse().map(([i,r])=>T(-i,r));return[T(-e,0),T(e,0),...n.slice(0,-1),T(0,t[1]),...o]}function on(e,n,t,o,i,r,s=4){let a=[T(e+i/2,.5),T(e+i/2,t)],c=o-t;for(let h=0;h<s;h++){let d=t+c*.86*h/s,m=n*(1-.62*h/s);if(a.push(T(e+m,d)),h<s-1){let g=n*(1-.62*(h+1)/s);a.push(T(e+g*.42,t+c*.86*(h+1)/s))}}a.push(T(e,o));let u=a.slice(0,-1).reverse().map(([h,d])=>T(2*e-h,d));return[...a,...u]}function ir(e,n){let t=[T(-e,0),T(e,0)];for(let o=0;o<=16;o++){let i=e-2*e*o/16;t.push(T(i,n*(.35+.65*Math.sin(Math.PI*o/16))))}return t}function sr(e){let[n,...t]=e.map(s=>[s]),o=ar.default.union(n,...t),i=[],r=-1;for(let s of o){let a=s[0].slice(0,-1),c=Math.abs(hr(a));c>r&&(r=c,i=a)}return Yn(i.map(([s,a])=>T(s,a)))}function dr(e,n,t,o){let i=n/2;switch(e){case"tree":{let r=Math.min(8,t*.1);return sr([ir(i,r),on(0,i*.96,r+t*.07,t,Math.max(5,n*.12),r)])}case"forest":{let r=Math.min(10,t*.13);return sr([ir(i,r),on(i*.58,i*.4,r+t*.04,t*.66,Math.max(4,n*.07),r,3),on(-i*.6,i*.38,r+t*.04,t*.76,Math.max(4,n*.07),r,3),on(0,i*.5,r+t*.05,t,Math.max(5,n*.08),r,4)])}case"mountains":return[T(-i,0),T(i,0),T(i,t*.3),T(i*.78,t*.5),T(i*.6,t*.42),T(i*.36,t*.7),T(i*.24,t*.64),T(0,t),T(-i*.16,t*.84),T(-i*.26,t*.88),T(-i*.46,t*.56),T(-i*.62,t*.64),T(-i*.82,t*.4),T(-i,t*.28)];case"heart":{let s=[];for(let h=0;h<72;h++){let d=2*Math.PI*h/72;s.push([16*Math.pow(Math.sin(d),3),13*Math.cos(d)-5*Math.cos(2*d)-2*Math.cos(3*d)-Math.cos(4*d)])}let a=-6.5,c=11.8,u=[];for(let h=0;h<72;h++){let d=s[h],m=s[(h+1)%72],g=d[1]>=a,p=m[1]>=a;if(g&&u.push(d),g!==p){let f=(a-d[1])/(m[1]-d[1]);u.push([d[0]+f*(m[0]-d[0]),a])}}return Yn(u.map(([h,d])=>T(h*i/16,(d-a)*t/(c-a))))}case"house":{let r=i*.8,s=t*.56,a=d=>s+(t-s)*(1-Math.abs(d)/i),c=i*.42,u=i*.64,h=a(c)+(t-s)*.14;return[T(-r,0),T(r,0),T(r,s),T(i,s),T(u,a(u)),T(u,h),T(c,h),T(c,a(c)),T(0,t),T(-i,s),T(-r,s)]}case"castle":{let r=t*.74,s=i*.32,a=t*.46,c=i*.3,u=Math.min(5,t*.06),h=t*.8;return ji(i,[T(i,r),T(i-s/3,r),T(i-s/3,r-u),T(i-2*s/3,r-u),T(i-2*s/3,r),T(i-s,r),T(i-s,a),T(c,a),T(c,h),T(0,t)])}case"custom":return Yn((o??[]).map(r=>T(r[0],r[1])));default:return[T(-i,0),T(i,0),T(i,t),T(-i,t)]}}function hr(e){let n=0;for(let t=0;t<e.length;t++){let o=e[t],i=e[(t+1)%e.length];n+=o[0]*i[1]-i[0]*o[1]}return n/2}function Yn(e){return hr(e)<0?[...e].reverse():e}var je=class extends Error{constructor(t){super(t.join(" "));this.errors=t}errors},br={width:150,depth:105,thickness:.3,color:"#f5f1e8"},qn=["flat","gable","arch","tiers","spire","crenels","sawtooth","custom"],Un=["tree","forest","mountains","heart","house","castle","rect","custom"],fr={tree:"#5d8a5e",forest:"#3f6b4c",mountains:"#7189a8",heart:"#cf4a52",house:"#c98a5b",castle:"#a3a7ad",rect:"#e0be63",custom:"#8b7bb5"},Gn=1.5,fe=e=>typeof e=="number"&&Number.isFinite(e),we=e=>Math.round(e*100)/100;function yr(e){let n=[],t=e??{};if(typeof t!="object"||Array.isArray(t))throw new je(["A card must be a JSON object with `card` and `elements`."]);let o={...br,...t.card??{}};for(let r of["width","depth","thickness"])(!fe(o[r])||o[r]<=0)&&n.push(`card.${r} must be a positive number of mm (got ${JSON.stringify(o[r])}).`);fe(o.width)&&(o.width<60||o.width>600)&&n.push(`card.width = ${o.width} mm: use 60 to 600 mm.`),fe(o.depth)&&(o.depth<40||o.depth>400)&&n.push(`card.depth = ${o.depth} mm: use 40 to 400 mm.`),fe(o.thickness)&&o.thickness>1.2&&n.push(`card.thickness = ${o.thickness} mm is too thick to fold a pop-up; use 0.2 to 0.5 mm cardstock.`),(!Array.isArray(t.elements)||!t.elements.length)&&n.push("A card needs a non-empty `elements` array (steps and V-folds)."),Array.isArray(t.elements)&&t.elements.length>24&&n.push(`${t.elements.length} elements is too many for one card (24 at most).`);let i=[];if((Array.isArray(t.elements)?t.elements:[]).forEach((r,s)=>{let a=`elements[${s}]`;if(!r||typeof r!="object"){n.push(`${a} must be an object.`);return}if(r.type==="step"){for(let h of["x","width","depth","height"])fe(r[h])||n.push(`${a} (step) needs a number \`${h}\` in mm.`);for(let h of["width","depth","height"])fe(r[h])&&r[h]<=0&&n.push(`${a}.${h} must be positive.`);let c=r.roof??"flat";qn.includes(c)||n.push(`${a}.roof must be one of ${qn.join(", ")} (got "${c}").`),c==="custom"&&!mr(r.roofPoints)&&n.push(`${a}.roofPoints must be a list of [u, v] points for a custom roof.`),r.windows!==void 0&&(!fe(r.windows?.rows)||!fe(r.windows?.cols)||r.windows.rows<0||r.windows.cols<0||r.windows.rows>12||r.windows.cols>12)&&n.push(`${a}.windows must be {"rows": 0-12, "cols": 0-12}.`);let u={type:"step",x:r.x,width:r.width,depth:r.depth,height:r.height,roof:c,roofHeight:fe(r.roofHeight)&&r.roofHeight>0?r.roofHeight:c==="custom"?0:cr(c,r.width,r.depth),...r.roofPoints?{roofPoints:r.roofPoints}:{},...r.windows?{windows:{rows:Math.round(r.windows.rows),cols:Math.round(r.windows.cols),shape:r.windows.shape??"square"}}:{},door:!!r.door,label:r.label?String(r.label):`Block ${i.filter(h=>h.type==="step").length+1}`,...r.color?{color:String(r.color)}:{}};i.push(u)}else if(r.type==="vfold"){for(let h of["at","width","height"])fe(r[h])||n.push(`${a} (vfold) needs a number \`${h}\` in mm.`);for(let h of["width","height"])fe(r[h])&&r[h]<=0&&n.push(`${a}.${h} must be positive.`);let c=r.shape??"rect";Un.includes(c)||n.push(`${a}.shape must be one of ${Un.join(", ")} (got "${c}").`),c==="custom"&&!mr(r.points)&&n.push(`${a}.points must be a list of [x, y] points for a custom shape.`),r.angle!==void 0&&!fe(r.angle)&&n.push(`${a}.angle must be a number of degrees.`);let u={type:"vfold",at:r.at,angle:fe(r.angle)?r.angle:45,width:r.width,height:r.height,shape:c,...r.points?{points:r.points}:{},tab:fe(r.tab)&&r.tab>0?r.tab:9,label:r.label?String(r.label):`${Fi(c)} ${i.filter(h=>h.type==="vfold").length+1}`,color:r.color?String(r.color):fr[c]??fr.custom};i.push(u)}else n.push(`${a}.type must be "step" (cut from the card, stands at 90\xB0) or "vfold" (glued piece, stands at 180\xB0); got ${JSON.stringify(r.type)}.`)}),n.length)throw new je(n);return{name:t.name?String(t.name):"Pop-up card",card:o,elements:i}}var Fi=e=>e.charAt(0).toUpperCase()+e.slice(1),mr=e=>Array.isArray(e)&&e.length>=3&&e.length<=400&&e.every(n=>Array.isArray(n)&&n.length===2&&fe(n[0])&&fe(n[1]));function Xn(e){let n=yr(e),t=n.card.width,o=n.card.depth,i=n.card.thickness,r=n.card.color,s=n.elements.map((E,L)=>({e:E,i:L})).filter(E=>E.e.type==="step"),a=n.elements.map((E,L)=>({e:E,i:L})).filter(E=>E.e.type==="vfold"),c=s.length?90:180,u=[],h=[],d=[],m={},g={},p={},f=[],b=c===90?"Floor page":"Right page",v=c===90?"Back page":"Left page",M=[...s].sort((E,L)=>E.e.x-L.e.x),$=[[0,-o],[t,-o],[t,0]];for(let{e:E}of[...M].reverse())$.push([E.x+E.width,0],[E.x+E.width,-E.depth],[E.x,-E.depth],[E.x,0]);$.push([0,0]);let y=[[0,0]];for(let{e:E}of M)y.push([E.x,0],[E.x,E.height],[E.x+E.width,E.height],[E.x+E.width,0]);y.push([t,0],[t,o],[0,o]);let _=[],N=0;for(let{e:E}of M)E.x>N+.01&&_.push({a:[N,0],b:[E.x,0]}),N=Math.max(N,E.x+E.width);t>N+.01&&_.push({a:[N,0],b:[t,0]}),u.push({id:"page-1",label:b,role:"base",piece:"card",outline:ht($)}),u.push({id:"page-2",label:v,role:"base",piece:"card",outline:ht(y),parent:"page-1",hinge:{a:[0,0],b:[t,0],segments:_},angle:-180,step:1}),m["page-1"]={kind:"base"},m["page-2"]={kind:"turn",axisY:0,k:1},g["page-1"]=g["page-2"]=r,p["page-1"]=p["page-2"]=-1;for(let{e:E,i:L}of s){let R=E.x,D=E.x+E.width,G=E.depth,Z=E.height,Q=Z-G,l=lr(E.roof??"flat",E.width,E.roofHeight??0,E.roofPoints),w=[[R,-G],[D,-G],[D,Q]];for(let[I,F]of[...l].reverse())w.push([R+I,Q+F]);w.push([R,Q]);let x=[[R,Q]];for(let[I,F]of l)x.push([R+I,Q+F]);x.push([D,Q],[D,Z],[R,Z]);let k=ur(E.width,Z,{windows:E.windows,door:E.door}).map(I=>I.map(([F,z])=>[we(R+F),we(-G+z)])),P=`step-${L}-front`,A=`step-${L}-top`,B=l.length?[{a:[R,Q],b:[R+l[0][0],Q]},{a:[R+l[l.length-1][0],Q],b:[D,Q]}].filter(I=>I.b[0]-I.a[0]>.01):void 0;u.push({id:P,label:`${E.label} front`,role:"wall",piece:"card",outline:ht(w),parent:"page-1",hinge:{a:[R,-G],b:[D,-G]},angle:-90,step:1,...k.length?{holes:k}:{}}),u.push({id:A,label:`${E.label} top`,role:"wall",piece:"card",outline:ht(x),parent:P,hinge:{a:[R,Q],b:[D,Q],...B?{segments:B}:{}},angle:90,step:1}),h.push({label:`${E.label} back fold`,panel:A,other:"page-2",a:[R,Z],b:[D,Z],angle:-90}),m[P]={kind:"turn",parent:void 0,axisY:-G,k:1},m[A]={kind:"turn",parent:P,axisY:Q,k:-1},g[P]=g[A]=E.color??r,p[P]=p[A]=L}let U=t+18,O=o,Y=0;for(let{e:E,i:L}of a){let R=(E.angle??45)*Math.PI/180,D=Math.sin(R),G=Math.cos(R),Z=E.tab??9,Q=Z,l=dr(E.shape??"rect",E.width,E.height,E.points),w=gr(l,1),x=gr(l,-1),k=E.width/2;O-E.height-Q<-o&&O<o&&(U+=Y+14,O=o,Y=0);let P=[we(U+k),we(O-E.height)];O=O-E.height-Q-17,Y=Math.max(Y,E.width);let A=q=>[we(q[0]+P[0]),we(q[1]+P[1])],B=Wn(w??[],x??[]),I=sn(w??[],1),F=sn(x??[],-1),z=q=>`v-${L}-${q}`,V=`v-${L}`,j=z("right"),X=z("left");w&&u.push({id:j,label:`${E.label} right half`,role:"wall",piece:V,outline:ht(w.map(A))}),x&&u.push({id:X,label:`${E.label} left half`,role:"wall",piece:V,outline:ht(x.map(A)),parent:j,hinge:{a:A([0,0]),b:A([0,Math.max(B,.01)])},angle:120,step:1}),m[j]={kind:"vfold",part:"right",origin:P,at:E.at,angle:E.angle??45},m[X]={kind:"vfold",part:"left",origin:P,at:E.at,angle:E.angle??45};for(let q of[1,-1]){let me=q===1?I:F,$e=Math.max(5,Math.min(Z,(me-6-Gn/D)/(.7+G/D))),Ee=Gn/D,Ae=($e*G+Gn)/D,ft=me,Fe=me-$e*.7,Ze=[[Ae,-$e],[Fe,-$e],[ft,0],[Ee,0]].map(([Nt,Ot])=>[we(q*Nt),we(Ot)]),$r=Fe-Ae>1&&ft-Ee>2,mt=z(q===1?"tab-right":"tab-left"),Pr=q===1?Ze:[...Ze].reverse();if($r){u.push({id:mt,label:`${E.label} ${q===1?"right":"left"} tab`,role:"glue",piece:V,outline:Pr.map(A),parent:q===1?j:X,hinge:{a:A([q*Ee,0]),b:A([q*ft,0])},angle:90,step:1}),m[mt]={kind:"vfold",part:q===1?"tab-right":"tab-left",origin:P,at:E.at,angle:E.angle??45},f.push({panel:mt,target:q===1?"page-1":"page-2"});let Nt=q===1?[G,-D]:[G,D],Ot=q===1?[D,G]:[D,-G],_r=Ze.map(([to,no])=>[we(E.at+Math.abs(to)*Nt[0]+-no*Ot[0]),we(Math.abs(to)*Nt[1]+-no*Ot[1])]);d.push({outline:_r,label:q===1?`${E.label}`:void 0}),g[mt]=E.color,p[mt]=L}}g[j]=g[X]=E.color,p[j]=p[X]=L}let J={spec:n,width:t,depth:o,display:c,motions:m,glued:f,colors:g,element:p},S=n.name??"Pop-up card";return{format:qe,kind:"card",name:S,template:"popup-card",params:n,units:"mm",material:{name:"cardstock",thickness:i,finish:"white"},panels:u,seams:[],glue:f.map(E=>({flap:E.panel,target:E.target})),pieces:[{id:"card",label:"Card",root:"page-1"},...a.map(({e:E,i:L})=>({id:`v-${L}`,label:E.label,root:`v-${L}-right`}))],steps:[{n:1,label:"Open the card"}],links:h,marks:d,card:J,view:{caption:`${t} \xD7 ${2*o} mm open, ${t} \xD7 ${o} mm closed \xB7 seen at ${c}\xB0`}}}function ht(e){let n=[];for(let o of e){let i=n[n.length-1];(!i||Math.hypot(o[0]-i[0],o[1]-i[1])>1e-6)&&n.push(o)}for(;n.length>1&&Math.hypot(n[0][0]-n[n.length-1][0],n[0][1]-n[n.length-1][1])<1e-6;)n.pop();let t=[];for(let o=0;o<n.length;o++){let i=n[(o-1+n.length)%n.length],r=n[o],s=n[(o+1)%n.length],a=(r[0]-i[0])*(s[1]-r[1])-(r[1]-i[1])*(s[0]-r[0]);Math.abs(a)>1e-7&&t.push(r)}return t}function gr(e,n){let o=n===1?[[0,-1e5],[1e5,-1e5],[1e5,1e5],[0,1e5]]:[[-1e5,-1e5],[0,-1e5],[0,1e5],[-1e5,1e5]];try{let i=xr.default.intersection([e],[o]);return i.length!==1||i[0].length!==1?null:i[0][0].slice(0,-1).map(([s,a])=>[we(s),we(a)])}catch{return null}}function Wn(e,n){let t=o=>{let i=0;for(let r=0;r<o.length;r++){let s=o[r],a=o[(r+1)%o.length];Math.abs(s[0])<1e-6&&Math.abs(a[0])<1e-6&&(i=Math.max(i,s[1],a[1]))}return i};return Math.min(t(e),t(n))}function sn(e,n){let t=0;for(let o=0;o<e.length;o++){let i=e[o],r=e[(o+1)%e.length];if(Math.abs(i[1])<1e-6&&Math.abs(r[1])<1e-6){let s=Math.min(n*i[0],n*r[0]),a=Math.max(n*i[0],n*r[0]);s<.01&&(t=Math.max(t,a))}}return t}function Qn(e,n){let t=e.card;if(!t)throw new Error("This pattern is not a pop-up card.");let i=(180-Math.max(0,Math.min(180,n)))*Math.PI/180,r=new Map,s=Oe([0,0,0],[1,0,0],i),a=(c,u=new Set)=>{let h=r.get(c);if(h)return h;if(u.has(c))throw new Error(`Card motion loops at ${c}`);u.add(c);let d=t.motions[c],m=Re;if(!d||d.kind==="base")m=Re;else if(d.kind==="turn"){let g=d.parent?a(d.parent,u):Re;m=Ie(g,Oe([0,d.axisY,0],[1,0,0],d.k*i))}else m=Di(d,i,s);return r.set(c,m),m};for(let c of e.panels)a(c.id);return r}function an(e,n,t,o,i){let r=[e[0],n[0],t[0],e[1],n[1],t[1],e[2],n[2],t[2]],s=[r[0]*i[0]+r[1]*i[1],r[3]*i[0]+r[4]*i[1],r[6]*i[0]+r[7]*i[1]];return{r,t:[o[0]-s[0],o[1]-s[1],o[2]-s[2]]}}function Hi(e,n){let t=e*Math.PI/180,o=Math.sin(t),i=Math.cos(t),r=[i,-o,0],s=[i,o*Math.cos(n),o*Math.sin(n)],a=re(r,s);return ye(a)<1e-9?[-o,-i,0]:Te(a)}function Di(e,n,t){let o=e.angle*Math.PI/180,i=Math.sin(o),r=Math.cos(o),s=[e.at,0,0],a=[r,-i,0],c=[r,i*Math.cos(n),i*Math.sin(n)],u=Hi(e.angle,n),h=d=>[-d[0],-d[1],-d[2]];switch(e.part){case"right":return an(a,u,re(a,u),s,e.origin);case"left":{let d=h(c);return an(d,u,re(d,u),s,e.origin)}case"tab-right":{let m=h([i,r,0]);return an(a,m,re(a,m),s,e.origin)}case"tab-left":{let d=[r,i,0],m=[i,-r,0],g=h(d),p=h(m);return Ie(t,an(g,p,re(g,p),s,e.origin))}}}var Zn=Array.from({length:44},(e,n)=>4+n*4).concat([180]);function vr(e,n,t,o,i){let r=ee(n,e),s=ee(o,t),a=ee(i,t),c=re(r,a),u=K(s,c);if(Math.abs(u)<1e-9)return!1;let h=1/u,d=ee(e,t),m=h*K(d,c);if(m<1e-6||m>1-1e-6)return!1;let g=re(d,s),p=h*K(r,g);if(p<1e-6||m+p>1-1e-6)return!1;let f=h*K(a,g);return f>1e-6&&f<1-1e-6}var Yi=(e,n)=>{for(let t=0;t<3;t++)if(vr(e[t],e[(t+1)%3],n[0],n[1],n[2]))return!0;for(let t=0;t<3;t++)if(vr(n[t],n[(t+1)%3],e[0],e[1],e[2]))return!0;return!1};function Jn(e,n={}){let t=e.card,o=t.width,i=t.depth,r=e.material.thickness,s=[],a=[],c=l=>s.push(l),u=(l,w,x)=>{let k=s.slice(w).filter(P=>P.severity==="error").length;a.push({name:l,passed:k===0,detail:k?`${k} problem${k>1?"s":""}`:x()})},h=new Map(e.panels.map(l=>[l.id,l])),m=t.spec.elements,g=l=>m[l]?.label??`element ${l+1}`,p=s.length,f=m.map((l,w)=>({e:l,i:w})).filter(l=>l.e.type==="step"),b=[...f].sort((l,w)=>l.e.x-w.e.x);for(let{e:l,i:w}of f){let x=g(w);l.x<5&&c({severity:"error",code:"STEP_AT_EDGE",message:`${x} starts ${l.x.toFixed(1)} mm from the card's left edge; the paper left there is too thin to hold the card together.`,value:l.x,fix:"Keep at least 5 mm between a block and the card's edge: move it right."}),l.x+l.width>o-5&&c({severity:"error",code:"STEP_AT_EDGE",message:`${x} ends ${(o-l.x-l.width).toFixed(1)} mm from the card's right edge (the card is ${o} mm wide).`,value:o-l.x-l.width,fix:"Keep at least 5 mm between a block and the card's edge: move it left or make it narrower."}),l.depth>i-6&&c({severity:"error",code:"STEP_TOO_DEEP",message:`${x} is ${l.depth} mm deep, so its cut runs almost to the edge of the ${i} mm page.`,value:l.depth,fix:`Make it at most ${i-6} mm deep.`}),l.height>i-6&&c({severity:"error",code:"STEP_TOO_TALL",message:`${x} is ${l.height} mm tall, so its cut runs almost to the edge of the ${i} mm page.`,value:l.height,fix:`Make it at most ${i-6} mm tall.`}),l.width<8&&c({severity:"warning",code:"STEP_NARROW",message:`${x} is only ${l.width} mm wide and will be flimsy.`,value:l.width,fix:"Make blocks at least 8 mm wide."}),(l.depth<5||l.height<5)&&c({severity:"warning",code:"STEP_SMALL",message:`${x} is ${l.depth} mm deep and ${l.height} mm tall; under 5 mm it barely shows.`,fix:"Make depth and height at least 5 mm."});let k=l.roofHeight??0;k>l.depth-3&&c({severity:"error",code:"ROOF_TOO_TALL",message:`${x}'s roof is ${k} mm tall but the block is only ${l.depth} mm deep, so the roof would be cut out of the back page.`,value:k,fix:`Make the roof at most ${Math.max(0,l.depth-3)} mm tall, or make the block deeper.`});let P=h.get(`step-${w}-top`),A=P?.hinge?.segments??(P?.hinge?[P.hinge]:[]),B=A.length?A[0].b[0]-A[0].a[0]:0,I=A.length>1?A[A.length-1].b[0]-A[A.length-1].a[0]:B;P&&(A.length<(l.roof&&l.roof!=="flat"?2:1)||Math.min(B,I)<rn-.5)&&c({severity:"error",code:"ROOF_LEAVES_NO_FOLD",message:`${x}'s roof is so wide that the block's top is held by only ${Math.max(0,Math.min(B,I)).toFixed(1)} mm of fold on one side.`,fix:`Leave at least ${rn} mm of fold on each side of the roof.`})}for(let l=1;l<b.length;l++){let w=b[l-1],x=b[l],k=x.e.x-(w.e.x+w.e.width);k<0?c({severity:"error",code:"STEPS_OVERLAP",message:`${g(w.i)} and ${g(x.i)} overlap by ${(-k).toFixed(1)} mm along the spine.`,value:-k,fix:`Move ${g(x.i)} to x = ${(w.e.x+w.e.width+4).toFixed(0)} mm or more.`}):k<3&&c({severity:"error",code:"STEPS_TOO_CLOSE",message:`Only ${k.toFixed(1)} mm of paper between ${g(w.i)} and ${g(x.i)}: it will tear.`,value:k,fix:"Leave at least 3 mm between blocks, or join them into one wider block."})}let v=m.map((l,w)=>({e:l,i:w})).filter(l=>l.e.type==="vfold");for(let{e:l,i:w}of v){let x=g(w),k=l.angle??45;(k<15||k>80)&&c({severity:"error",code:"VFOLD_ANGLE",message:`${x} is glued at ${k}\xB0 to the spine; a V-fold needs 15\xB0 to 80\xB0.`,value:k,fix:"Use 30\xB0 to 60\xB0: smaller angles open wider and stand more upright."}),(l.at<2||l.at>o-2)&&c({severity:"error",code:"VFOLD_OFF_SPINE",message:`${x} sits at ${l.at} mm along a ${o} mm spine.`,value:l.at,fix:"Put `at` inside the card."});let P=h.get(`v-${w}-right`),A=h.get(`v-${w}-left`);if(!P||!A){c({severity:"error",code:"VFOLD_SHAPE_SPLIT",message:`${x}'s shape falls apart into several pieces when it is split along its centre fold.`,fix:"The shape must be one outline that crosses x = 0 from the base up."});continue}let B=t.motions[P.id].origin,I=z=>z.map(([V,j])=>[V-B[0],j-B[1]]),F=Wn(I(P.outline),I(A.outline));F<Math.min(15,l.height*.4)&&c({severity:"error",code:"VFOLD_RIDGE_SHORT",message:`${x}'s centre fold is only ${F.toFixed(1)} mm long, so it will not stand up straight.`,value:F,fix:"The shape must be solid along its centre line from the base up."});for(let[z,V]of[["right",P],["left",A]]){let j=sn(I(V.outline),z==="right"?1:-1),X=h.get(`v-${w}-tab-${z}`),q=X?Math.abs(X.hinge.b[0]-X.hinge.a[0]):0;(!X||q<10)&&c({severity:"error",code:"VFOLD_TAB_SHORT",message:X?`${x}'s ${z} half is glued along only ${q.toFixed(1)} mm.`:`${x}'s ${z} half is too narrow at its base (${j.toFixed(1)} mm from the centre fold) to take a glue tab.`,value:q,fix:"Widen the bottom of the shape or the whole piece so each half has at least 15 mm of base from the centre fold."})}(l.tab??9)<6&&c({severity:"warning",code:"VFOLD_TAB_NARROW",message:`${x}'s glue tabs are ${l.tab} mm deep; under 6 mm they tend to peel.`,value:l.tab})}if(u("Paper rules",p,()=>[f.length?`${f.length} block${f.length===1?"":"s"}`:"",v.length?`${v.length} V-fold${v.length===1?"":"s"}`:""].filter(Boolean).join(", ")+(f.length?", at least 3 mm of paper between cuts":", glue tabs long enough")),s.some(l=>l.code==="STEPS_OVERLAP")||f.some(({e:l})=>l.x<0||l.x+l.width>o||l.depth>=i||l.height>=i))return Q();p=s.length;for(let l of e.panels)if(l.outline.length<3||ce(l.outline)<1?c({severity:"error",code:"PANEL_DEGENERATE",message:`${l.label} has no area.`,panels:[l.id]}):_t(l.outline)||c({severity:"error",code:"PANEL_SELF_INTERSECTS",message:`${l.label}'s outline crosses itself.`,panels:[l.id],fix:"For a custom shape, list the points in order around it."}),l.hinge&&l.parent){let w=h.get(l.parent);for(let x of l.hinge.segments??[l.hinge])(!nt(l.outline,x.a,x.b,.02)||!nt(w.outline,x.a,x.b,.02))&&c({severity:"error",code:"HINGE_NOT_ON_PANEL",message:`The fold between ${l.label} and ${w.label} does not run along both of their edges.`,panels:[l.id,w.id]})}let $=e.panels.map(l=>be(l.outline));for(let l=0;l<e.panels.length;l++)for(let w=l+1;w<e.panels.length;w++){let x=$[l],k=$[w];if(x.maxX<=k.minX||k.maxX<=x.minX||x.maxY<=k.minY||k.maxY<=x.minY)continue;let P=Tt(e.panels[l].outline,e.panels[w].outline);P>.5&&c({severity:"error",code:"FLAT_OVERLAP",message:`${e.panels[l].label} and ${e.panels[w].label} overlap by ${P.toFixed(1)} mm\xB2 on the flat sheet.`,panels:[e.panels[l].id,e.panels[w].id],value:P,fix:"Check that every block is inside the card and that custom roofs and shapes stay inside their own area."})}for(let l of e.panels)for(let w of l.holes??[])Rt(w,At(l.outline,2))>.3&&c({severity:"error",code:"WINDOW_AT_EDGE",message:`A window in ${l.label} is closer than 2 mm to its edge.`,panels:[l.id],fix:"Use fewer windows or a bigger face."});for(let l of e.marks??[]){let w=(l.outline[0][1]+l.outline[1][1]+l.outline[2][1])/3<0?h.get("page-1"):h.get("page-2"),x=Rt(l.outline,w.outline);x>1&&c({severity:"error",code:"TAB_OFF_PAGE",message:`A glue tab of ${l.label??"a V-fold"} lands ${x.toFixed(0)} mm\xB2 off the paper (over a cut-out or past the page edge).`,value:x,fix:"Move the V-fold along the spine, away from the blocks, or make it smaller."})}u("Flat layout",p,()=>`${e.panels.length} panels, no overlap`+((e.marks??[]).length?`, ${(e.marks??[]).length} glue tabs land on the paper`:"")+(e.panels.some(l=>l.holes?.length)?", windows clear of the edges":""));let y=be(e.panels.filter(l=>l.piece==="card").flatMap(l=>l.outline)),_=n.sheet??"A4",N=Array.isArray(_)?_:ct[_];if(N){p=s.length;let l=(x,k)=>x+10<=N[0]&&k+10<=N[1]||x+10<=N[1]&&k+10<=N[0];l(y.w,y.h)||c({severity:"error",code:"SHEET_TOO_SMALL",message:`The open card is ${y.w.toFixed(0)} \xD7 ${y.h.toFixed(0)} mm and does not fit on ${Array.isArray(_)?"the sheet":_} (${N[0]} \xD7 ${N[1]} mm) with a 5 mm margin.`,fix:"Use a bigger sheet or a smaller card."});let w=be(e.panels.flatMap(x=>x.outline));l(y.w,y.h)&&!l(w.w,w.h)&&c({severity:"info",code:"PIECES_ON_SECOND_SHEET",message:"The V-fold pieces do not fit beside the card: cut them from a second sheet."}),u(`Fits on ${Array.isArray(_)?"the sheet":_}`,p,()=>`card ${y.w.toFixed(0)} \xD7 ${y.h.toFixed(0)} mm open`)}if(s.some(l=>l.severity==="error"&&["PANEL_DEGENERATE","PANEL_SELF_INTERSECTS","VFOLD_SHAPE_SPLIT"].includes(l.code)))return Q();p=s.length;let U=l=>{let w=Qn(e,l);return{T:w,at:(x,k)=>le(w.get(x),de(k))}},O=0,Y=0;for(let l of Zn){let{T:w,at:x}=U(l);for(let k of e.panels)if(k.hinge&&k.parent)for(let P of[k.hinge.a,k.hinge.b]){let A=Pe(x(k.id,P),x(k.parent,P));A>O&&(O=A,Y=l)}for(let k of e.links??[])for(let P of[k.a,k.b]){let A=Pe(x(k.panel,P),x(k.other,P));A>O&&(O=A,Y=l)}for(let k of t.glued){let P=w.get(k.target),A=[P.r[2],P.r[5],P.r[8]],B=P.t;for(let I of h.get(k.panel).outline){let F=x(k.panel,I),z=Math.abs(K(ee(F,B),A));z>O&&(O=z,Y=l)}}}O>.05&&c({severity:"error",code:"PAPER_TEARS",message:`The paper would stretch by ${O.toFixed(2)} mm at ${Y}\xB0: the pieces cannot move together.`,value:O}),u("Moves as one piece of paper",p,()=>`every fold and glue tab holds from closed to flat (${Zn.length} angles)`),p=s.length;let J=new Set,S=(l,w)=>{J.add(`${l}|${w}`),J.add(`${w}|${l}`)};for(let l of e.panels)l.parent&&S(l.id,l.parent);for(let l of e.links??[])S(l.panel,l.other);for(let l of t.glued)S(l.panel,l.target);for(let{i:l}of v)S(`v-${l}-right`,"page-2"),S(`v-${l}-left`,"page-1"),S(`v-${l}-tab-left`,`v-${l}-right`),S(`v-${l}-tab-right`,`v-${l}-left`);let E=.6,L=new Map(e.panels.map(l=>{let w=At(l.outline,E),x=w.length>=3?It(w):[];return[l.id,{ins:w,idx:x}]})),R=new Set;for(let l of Zn){let{T:w}=U(l),x=e.panels.map(k=>{let{ins:P,idx:A}=L.get(k.id),B=w.get(k.id),I=P.map(j=>le(B,de(j))),F=[];for(let j=0;j<A.length;j+=3)F.push([I[A[j]],I[A[j+1]],I[A[j+2]]]);let z=[1/0,1/0,1/0],V=[-1/0,-1/0,-1/0];for(let j of I)for(let X=0;X<3;X++)z[X]=Math.min(z[X],j[X]),V[X]=Math.max(V[X],j[X]);return{panel:k,pts:I,tris:F,min:z,max:V}});for(let k=0;k<x.length;k++)for(let P=k+1;P<x.length;P++){let A=x[k],B=x[P],I=`${A.panel.id}|${B.panel.id}`;if(J.has(I)||R.has(I))continue;let F=!1;for(let V=0;V<3;V++)(A.max[V]<B.min[V]||B.max[V]<A.min[V])&&(F=!0);if(F)continue;let z=!1;for(let V of A.tris){for(let j of B.tris)if(Yi(V,j)){z=!0;break}if(z)break}z&&(R.add(I),c({severity:"error",code:"COLLISION",message:`${A.panel.label} runs into ${B.panel.label} when the card is open at ${l}\xB0.`,panels:[A.panel.id,B.panel.id],value:l,fix:Gi(e,A.panel,B.panel)}))}}u("Nothing collides while it opens and closes",p,()=>"checked every 4\xB0 from 4\xB0 to 180\xB0"),p=s.length;{let{at:l}=U(0),w=new Map;for(let x of e.panels){let k=t.element[x.id];if(!(k<0))for(let P of x.outline){let A=l(x.id,P),B=Math.max(-A[0],A[0]-o,-i-A[1],A[1]);B>(w.get(k)??0)&&w.set(k,B)}}for(let[x,k]of w){if(k<=.3)continue;let P=m[x],A=P.type==="step"?`Depth + height + roof must be at most ${i} mm on this ${i} mm page (now ${(P.depth+P.height+(P.roofHeight??0)).toFixed(0)} mm): lower the block or its roof, or make it shallower.`:`Make it about ${Math.ceil(k+2)} mm shorter, or move it ${Math.ceil(k+2)} mm away from the edge it crosses, or glue it at a different angle.`;c({severity:"error",code:"STICKS_OUT",message:`${g(x)} sticks ${k.toFixed(1)} mm out of the card when it is closed.`,value:k,fix:A})}}u("Closes flat inside the card",p,()=>`everything stays inside the ${o} \xD7 ${i} mm closed card`);let D=U(t.display),G=0,Z=0;for(let l of e.panels)if(!(t.element[l.id]<0))for(let w of l.outline){let x=D.at(l.id,w);t.display===180?G=Math.max(G,x[2]):(G=Math.max(G,x[2]),Z=Math.max(Z,-x[1]))}return f.length&&v.length&&c({severity:"info",code:"MIXED_ANGLES",message:"This card mixes blocks (they stand at 90\xB0 and lie flat at 180\xB0) with V-folds (they stand best at 180\xB0). It is shown at 90\xB0."}),a.push({name:"Stands up when open",passed:!0,detail:t.display===90?`blocks stand up to ${G.toFixed(0)} mm tall and ${Z.toFixed(0)} mm out from the back page at 90\xB0`:`stands ${G.toFixed(0)} mm tall when the card is open flat`}),Q();function Q(){let l=s.filter(I=>I.severity==="error").length,w=s.filter(I=>I.severity==="warning").length,x=l===0,k=be(e.panels.flatMap(I=>I.outline)),P=ze(e),A=e.panels.filter(I=>I.role==="glue").reduce((I,F)=>I+ce(F.outline),0),B=I=>Math.round(I*10)/10;return{ok:x,summary:x?`Opens and closes correctly: ${a.length} checks passed${w?`, ${w} warning${w>1?"s":""}`:""}.`:`${l} problem${l>1?"s":""} found${w?` and ${w} warning${w>1?"s":""}`:""}. Fix them and check again.`,checks:a,issues:s,measurements:{sheet:{width:B(k.w),height:B(k.h)},boardArea:B(e.panels.reduce((I,F)=>I+ce(F.outline)-(F.holes??[]).reduce((z,V)=>z+ce(V),0),0)),cutLength:B(st(P)),creaseLength:B(st(Ne(e))),glueArea:B(A),panels:e.panels.length,pieces:[]}}}}function Gi(e,n,t){let o=e.card.element[n.id],i=e.card.element[t.id];return o>=0&&i>=0&&o!==i?"Move one of them further along the spine, make it smaller, or give both V-folds the same angle (V-folds with the same angle move in parallel and never meet).":"Make the piece smaller or move it along the spine."}function ln(e,n,t={}){let o=e.card,i=o.spec.elements.filter(u=>u.type==="step").length,r=o.spec.elements.length-i,s=[i?`${i} cut-out block${i>1?"s":""}`:"",r?`${r} V-fold${r>1?"s":""}`:""].filter(Boolean).join(" and "),a=`${o.width} \xD7 ${o.depth} mm closed \xB7 ${s} \xB7 seen at ${o.display}\xB0`,c={pattern:e,report:n,svg:We(e,{profile:"print"}),dxf:Qe(e),slug:dt(e.name)};return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${_e(e.name)}</title>
<style>
:root { --ink: #f2eee6; --muted: #a49c90; --line: rgba(242,238,230,.14); --paper: #fffdfa; --pink: #22201c; --ok: #2f6f49; --bad: #e07a6e; }
* { box-sizing: border-box; }
html, body { margin: 0; height: 100%; overflow: hidden; }
body { font-family: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: var(--ink);
  background: #2a2825; -webkit-font-smoothing: antialiased; font-feature-settings: "tnum" 1; }
#stage { position: fixed; inset: 0; }
#stage canvas { display: block; outline: none; }
#vignette { position: fixed; inset: 0; pointer-events: none; background: radial-gradient(120% 95% at 50% 42%, rgba(0,0,0,0) 55%, rgba(0,0,0,.38) 100%); }
header { position: fixed; top: 34px; left: 42px; pointer-events: none; max-width: 56vw; }
.eyebrow { font-size: 11px; letter-spacing: .18em; text-transform: uppercase; color: var(--muted); font-weight: 600; }
h1 { margin: 10px 0 8px; font-size: 32px; line-height: 1.08; letter-spacing: -.028em; font-weight: 650; }
.sub { font-size: 13.5px; color: var(--muted); }
nav { position: fixed; top: 34px; right: 42px; display: flex; gap: 26px; }
button { font: inherit; color: inherit; cursor: pointer; }
nav button { border: 0; background: none; padding: 4px 0; font-size: 13.5px; font-weight: 550; color: var(--ink); border-bottom: 1px solid transparent; }
nav button:hover { border-bottom-color: var(--ink); }
#checks-btn.bad { color: var(--bad); }
#checks-pop { position: fixed; top: 74px; right: 42px; width: 400px; max-height: 62vh; overflow: auto; padding: 10px 6px; border-radius: 14px; color: #22201c;
  background: rgba(255,253,250,.97); box-shadow: 0 24px 60px -24px rgba(40,30,20,.38), 0 0 0 1px var(--line); opacity: 0; transform: translateY(-6px); pointer-events: none; transition: .18s ease; }
body.show-checks #checks-pop { opacity: 1; transform: none; pointer-events: auto; }
#checks { list-style: none; margin: 0; padding: 0; }
#checks li { display: grid; grid-template-columns: 20px 1fr; gap: 2px 6px; padding: 8px 12px; font-size: 13px; }
#checks li .mark { grid-row: span 2; font-size: 12px; line-height: 19px; color: var(--ok); font-weight: 700; }
#checks li.fail .mark { color: var(--bad); } #checks li.warn .mark { color: #9a6514; }
#checks li .cn { font-weight: 550; } #checks li .cd { color: #8a8277; font-size: 12px; }
#checks li.fail .mark { color: #a8352c; }
.dock { position: fixed; left: 50%; bottom: 32px; transform: translateX(-50%); width: min(640px, calc(100vw - 40px)); display: grid; grid-template-columns: 44px 1fr auto; gap: 18px; align-items: center;
  padding: 12px 14px; border-radius: 20px; background: rgba(48,45,41,.72); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); box-shadow: 0 22px 60px -30px rgba(0,0,0,.6), 0 0 0 1px var(--line); }
#play { width: 44px; height: 44px; border-radius: 50%; border: 0; background: var(--ink); color: #22201c; display: grid; place-items: center; }
#play svg { width: 16px; height: 16px; } #play .i-pause { display: none; } #play.on .i-play { display: none; } #play.on .i-pause { display: block; }
.meta { display: flex; justify-content: space-between; align-items: baseline; margin: 0 0 8px; font-size: 12px; color: var(--muted); letter-spacing: .02em; }
#angle { font-size: 14px; font-weight: 600; color: var(--ink); }
#scrub { -webkit-appearance: none; appearance: none; width: 100%; margin: 0; height: 18px; background: transparent; --p: 0%; }
#scrub::-webkit-slider-runnable-track { height: 4px; border-radius: 4px; background: linear-gradient(90deg, var(--ink) var(--p), rgba(242,238,230,.16) var(--p)); }
#scrub::-moz-range-track { height: 4px; border-radius: 4px; background: rgba(242,238,230,.16); }
#scrub::-moz-range-progress { height: 4px; border-radius: 4px; background: var(--ink); }
#scrub::-webkit-slider-thumb { -webkit-appearance: none; width: 16px; height: 16px; margin-top: -6px; border-radius: 50%; background: #2a2825; border: 1.5px solid var(--ink); }
#scrub::-moz-range-thumb { width: 14px; height: 14px; border-radius: 50%; background: #fff; border: 1.5px solid var(--ink); }
.seg { display: flex; gap: 2px; }
.seg button { border: 0; background: transparent; padding: 8px 11px; border-radius: 10px; font-size: 12.5px; font-weight: 550; color: var(--muted); }
.seg button:hover { background: rgba(242,238,230,.08); color: var(--ink); }
#dieline { position: fixed; top: 0; right: 0; bottom: 0; width: min(680px, 94vw); background: #fffdfa; color: #22201c; box-shadow: -30px 0 80px -40px rgba(40,30,20,.45);
  transform: translateX(102%); transition: transform .28s cubic-bezier(.2,.8,.2,1); display: flex; flex-direction: column; }
body.show-dieline #dieline { transform: none; }
.dl-head { display: flex; align-items: flex-start; justify-content: space-between; padding: 28px 30px 10px; }
.dl-head h2 { margin: 0; font-size: 18px; letter-spacing: -.01em; font-weight: 650; }
.dl-head p { margin: 5px 0 0; color: #8a8277; font-size: 12.5px; line-height: 1.5; max-width: 470px; }
#dieline-close { border: 0; color: #22201c; background: rgba(34,32,28,.06); width: 32px; height: 32px; border-radius: 50%; font-size: 15px; }
#dieline-art { flex: 1; min-height: 0; padding: 10px 30px; display: flex; align-items: center; justify-content: center; overflow: auto; }
#dieline-art svg { width: 100%; height: auto; max-height: 100%; }
.dl-foot { display: flex; gap: 10px; padding: 16px 30px 30px; }
.dl-foot button { flex: 1; height: 42px; border-radius: 12px; border: 0; box-shadow: 0 0 0 1px rgba(34,32,28,.14); background: #fff; color: #22201c; font-weight: 600; font-size: 13.5px; }
.dl-foot button.primary { background: #22201c; color: #fff; box-shadow: none; }
.hint { position: fixed; left: 42px; bottom: 42px; font-size: 12px; color: var(--muted); }
@media (max-width: 1320px) { .hint { display: none; } }
@media (max-width: 760px) { header { left: 20px; top: 20px; max-width: 80vw; } h1 { font-size: 23px; } nav { top: auto; bottom: 118px; right: 50%; transform: translateX(50%); } .hint { display: none; }
  #checks-pop { right: 12px; left: 12px; width: auto; top: auto; bottom: 160px; } .dock { bottom: 18px; } }
</style>
</head>
<body>
<div id="stage"></div>
<div id="vignette"></div>
<header>
  <div class="eyebrow">Fold engine \xB7 pop-up card</div>
  <h1>${_e(e.name)}</h1>
  <div class="sub">${_e(a)}</div>
</header>
<nav><button id="checks-btn"></button><button id="dieline-btn">Dieline</button></nav>
<div id="checks-pop"><ul id="checks"></ul></div>
<div class="dock">
  <button id="play" aria-label="Play"><svg class="i-play" viewBox="0 0 16 16"><path d="M4 2.5v11l9.5-5.5z" fill="currentColor"/></svg><svg class="i-pause" viewBox="0 0 16 16"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor"/></svg></button>
  <div><div class="meta"><span>Opening</span><span id="angle"></span></div><input id="scrub" type="range" step="0.1" value="2"></div>
  <div class="seg"><button id="to-closed">Closed</button><button id="to-open">Open</button></div>
</div>
<div class="hint">Drag to look around \xB7 scroll to zoom \xB7 space to play</div>
<aside id="dieline">
  <div class="dl-head"><div><h2>Dieline</h2><p>${_e(`${n.measurements.sheet.width} \xD7 ${n.measurements.sheet.height} mm \xB7 cut ${Math.round(n.measurements.cutLength)} mm \xB7 fold ${Math.round(n.measurements.creaseLength)} mm.`)} ${r?"Glue each V-fold's tabs on the dotted marks, printed side down.":"Cut the solid lines, score the folds, then fold the card in half and push each block forward."}</p></div><button id="dieline-close" aria-label="Close">\u2715</button></div>
  <div id="dieline-art"></div>
  <div class="dl-foot"><button id="dl-svg" class="primary">Download SVG</button><button id="dl-dxf">Download DXF</button></div>
</aside>
<script>window.__CARD__ = ${jn(c)};</script>
${zn(t.viewerModule,"card-viewer")}
</body>
</html>`}var Kn={"old-town":{summary:"Kirigami street cut from one sheet: five houses with spire, gables, stepped roof, saw-tooth roof and windows. Stands at 90\xB0.",spec:{name:"Old town",card:{width:150,depth:105},elements:[{type:"step",x:10,width:20,depth:24,height:54,roof:"spire",windows:{rows:4,cols:2},label:"Church"},{type:"step",x:34,width:26,depth:18,height:34,roof:"gable",windows:{rows:2,cols:2},door:!0,label:"Bakery"},{type:"step",x:64,width:24,depth:28,height:58,roof:"tiers",windows:{rows:5,cols:2},label:"Town hall"},{type:"step",x:92,width:22,depth:20,height:40,roof:"arch",windows:{rows:3,cols:2,shape:"arched"},label:"Chapel"},{type:"step",x:118,width:22,depth:22,height:30,roof:"sawtooth",windows:{rows:2,cols:2},door:!0,label:"Workshop"}]}},castle:{summary:"Kirigami castle: a crenellated keep with an arched door between two spired towers. Stands at 90\xB0.",spec:{name:"Castle",card:{width:150,depth:105},elements:[{type:"step",x:22,width:20,depth:30,height:56,roof:"spire",windows:{rows:3,cols:1,shape:"arched"},label:"West tower"},{type:"step",x:46,width:58,depth:22,height:42,roof:"crenels",roofHeight:8,windows:{rows:1,cols:4,shape:"arched"},door:!0,label:"Keep"},{type:"step",x:108,width:20,depth:30,height:56,roof:"spire",windows:{rows:3,cols:1,shape:"arched"},label:"East tower"}]}},forest:{summary:"Three V-folds glued across the spine: a mountain range at the back, a forest in the middle, a fir tree in front. Stands when the card is open flat (180\xB0).",spec:{name:"Into the forest",card:{width:150,depth:105,color:"#f3eee4"},elements:[{type:"vfold",at:118,angle:60,width:110,height:62,shape:"mountains",label:"Mountains"},{type:"vfold",at:76,angle:60,width:92,height:54,shape:"forest",label:"Forest"},{type:"vfold",at:38,angle:60,width:52,height:34,shape:"tree",label:"Fir tree"}]}},love:{summary:"A big heart standing in the middle of the card with a small one in front of it. Stands when the card is open flat (180\xB0).",spec:{name:"With love",card:{width:150,depth:105,color:"#f7f1ea"},elements:[{type:"vfold",at:92,angle:70,width:96,height:76,shape:"heart",label:"Big heart"},{type:"vfold",at:40,angle:70,width:56,height:36,shape:"heart",color:"#e2838a",label:"Small heart"}]}}};function eo(e,n={}){let t=Xn(e);return{pattern:t,report:Jn(t,n)}}var vc={type:"string",enum:Object.keys(Kn),description:"Start from an example card instead of writing one."};var wc={type:"string",description:`Sheet the layout must fit: ${Object.keys(ct).join(", ")}, or "WxH" in mm (e.g. "500x700").`};var Ec={type:"string",enum:Kt.map(e=>e.id),description:"Template id from list_box_templates."};var Sc=["Design your own box, tray, sleeve, gift box or any folded shape when no template fits, and have the engine fold it in 3D and check it.","Describe the flat net panel by panel, as you would draw it on paper: the first panel lies flat (width and height); every other panel folds `on` a panel, along one of its `edge`s (top, bottom, left, right as drawn on the sheet), reaches `height` mm from that fold and folds by `fold` degrees.","The engine computes the exact outlines, folds the net and runs every check (flat overlap, glue flaps, lids, collisions, size, closed sides, edges that should meet) and lists the open edges and each panel's edge names.","Read the result: if it is NOT READY or cannot be built, change the net as the messages say and call again. Most boxes need 2-4 rounds.","Give `steps` with one short sentence each: they become the step-by-step assembly guide in the 3D preview and in the result.",'Example (open tray 80 x 60 x 30 mm): {"name": "Tray", "size": [80, 60, 30], "closedSides": 5, "panels": [{"id": "base", "width": 80, "height": 60}, {"id": "front", "on": "base", "edge": "bottom", "height": 30}, {"id": "back", "on": "base", "edge": "top", "height": 30}, {"id": "left", "on": "base", "edge": "left", "height": 30}, {"id": "right", "on": "base", "edge": "right", "height": 30}, {"id": "lf", "label": "Corner flap", "on": "left", "edge": "bottom", "height": 14, "insetEnd": 0.6, "taperEnd": 4, "glueTo": "front"}, ...], "steps": [{"say": "Fold the corner flaps in", "folds": ["lf", ...]}, {"say": "Raise the walls and glue the corners", "folds": ["front", "back", "left", "right"]}]}'].join(" ");var wr=`// fold-engine 3D pop-up card preview. Built from viewer/card.ts. three.js is loaded by the page's import map.

// viewer/card.ts
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// node_modules/earcut/src/earcut.js
var steiners = /* @__PURE__ */ new Set();
var splitStack = [];
var filteredOut = false;
var ringsArea = 0;
var earsArea = 0;
function earcut(data, holeIndices, dim = 2) {
  const hasHoles = holeIndices && holeIndices.length;
  const outerLen = hasHoles ? holeIndices[0] * dim : data.length;
  if (steiners.size) steiners.clear();
  ringsArea = earsArea = 0;
  let outerNode = linkedList(data, 0, outerLen, dim, true);
  const triangles = [];
  if (!outerNode || outerNode.next === outerNode.prev) return triangles;
  let minX = 0, minY = 0, invSize = 0;
  if (hasHoles) outerNode = eliminateHoles(data, holeIndices, outerNode, dim);
  if (data.length > 80 * dim) {
    minX = data[0];
    minY = data[1];
    let maxX = minX;
    let maxY = minY;
    for (let i = dim; i < outerLen; i += dim) {
      const x = data[i];
      const y = data[i + 1];
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
    invSize = Math.max(maxX - minX, maxY - minY);
    invSize = invSize !== 0 ? 32767 / invSize : 0;
  }
  earcutLinked(outerNode, triangles, minX, minY, invSize);
  while (splitStack.length) earcutLinked(
    /** @type {Node} */
    splitStack.pop(),
    triangles,
    minX,
    minY,
    invSize
  );
  return triangles;
}
function linkedList(data, start, end, dim, clockwise) {
  let last2 = null;
  const sum = signedArea(data, start, end, dim);
  ringsArea += clockwise ? Math.abs(sum) : -Math.abs(sum);
  if (clockwise === sum > 0) {
    for (let i = start; i < end; i += dim) last2 = insertNode(i / dim | 0, data[i], data[i + 1], last2);
  } else {
    for (let i = end - dim; i >= start; i -= dim) last2 = insertNode(i / dim | 0, data[i], data[i + 1], last2);
  }
  if (last2 && equals(last2, last2.next)) {
    removeNode(last2);
    last2 = last2.next;
  }
  return last2;
}
function filterPoints(start, end = start) {
  const full = end === start;
  let p = start, again;
  do {
    again = false;
    if (p !== p.next && (steiners.size === 0 || !steiners.has(p)) && (equals(p, p.next) || area(p.prev, p, p.next) === 0)) {
      if (full || p === end) end = p.prev;
      filteredOut = true;
      removeNode(p);
      p = p.prev;
      again = true;
    } else if (full || p !== end) {
      p = p.next;
      again = !full;
    }
  } while (again || p !== end);
  return end;
}
function earcutLinked(ear, triangles, minX, minY, invSize) {
  if (invSize) indexCurve(ear, minX, minY, invSize);
  let stop = ear, cured = false, convex = invSize ? isConvex(ear) : false;
  let sum = 0;
  while (ear.prev !== ear.next) {
    const prev = ear.prev;
    const next = ear.next;
    const earArea = area(prev, ear, next);
    if (earArea < 0 && (convex || (invSize ? isEarHashed(ear, minX, minY, invSize) : isEar(ear)))) {
      triangles.push(prev.i, ear.i, next.i);
      sum -= earArea;
      removeNode(ear);
      ear = next;
      stop = next;
      continue;
    }
    convex = false;
    ear = next;
    if (ear === stop) {
      filteredOut = false;
      ear = filterPoints(ear);
      if (filteredOut) {
        stop = ear;
        continue;
      }
      if (!cured) {
        ear = cureLocalIntersections(ear, triangles);
        stop = ear;
        cured = true;
        continue;
      }
      splitEarcut(ear);
      break;
    }
  }
  earsArea += sum;
}
function isConvex(start) {
  let p = start;
  do {
    if (area(p.prev, p, p.next) >= 0) return false;
    p = p.next;
  } while (p !== start);
  return true;
}
function isEar(ear) {
  const a = ear.prev, b = ear, c = ear.next, ax = a.x, bx = b.x, cx = c.x, ay = a.y, by = b.y, cy = c.y, x0 = Math.min(ax, bx, cx), y0 = Math.min(ay, by, cy), x1 = Math.max(ax, bx, cx), y1 = Math.max(ay, by, cy);
  let p = c.next;
  while (p !== a) {
    if (p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1 && !(ax === p.x && ay === p.y) && pointInTriangle(ax, ay, bx, by, cx, cy, p.x, p.y) && area(p.prev, p, p.next) >= 0) return false;
    p = p.next;
  }
  return true;
}
function isEarHashed(ear, minX, minY, invSize) {
  const a = ear.prev, b = ear, c = ear.next, ax = a.x, bx = b.x, cx = c.x, ay = a.y, by = b.y, cy = c.y, x0 = Math.min(ax, bx, cx), y0 = Math.min(ay, by, cy), x1 = Math.max(ax, bx, cx), y1 = Math.max(ay, by, cy), minZ = zOrder(x0, y0, minX, minY, invSize), maxZ = zOrder(x1, y1, minX, minY, invSize);
  let p = ear.prevZ;
  while (p && p.z >= minZ) {
    if (p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1 && p !== c && !(ax === p.x && ay === p.y) && pointInTriangle(ax, ay, bx, by, cx, cy, p.x, p.y) && area(p.prev, p, p.next) >= 0) return false;
    p = p.prevZ;
  }
  let n = ear.nextZ;
  while (n && n.z <= maxZ) {
    if (n.x >= x0 && n.x <= x1 && n.y >= y0 && n.y <= y1 && n !== c && !(ax === n.x && ay === n.y) && pointInTriangle(ax, ay, bx, by, cx, cy, n.x, n.y) && area(n.prev, n, n.next) >= 0) return false;
    n = n.nextZ;
  }
  return true;
}
function cureLocalIntersections(start, triangles) {
  let p = start;
  let cured = false;
  do {
    const a = p.prev, b = p.next.next;
    if (intersects(a, p, p.next, b, false) && locallyInside(a, b) && locallyInside(b, a)) {
      triangles.push(a.i, p.i, b.i);
      earsArea += Math.abs(area(a, p, b));
      removeNode(p);
      removeNode(p.next);
      p = start = b;
      cured = true;
    }
    p = p.next;
  } while (p !== start);
  return cured ? filterPoints(p) : p;
}
function splitEarcut(start) {
  let a = start;
  do {
    let b = a.next.next;
    while (b !== a.prev) {
      if (a.i !== b.i && isValidDiagonal(a, b)) {
        let c = splitPolygon(a, b);
        a = filterPoints(a, a.next);
        c = filterPoints(c, c.next);
        splitStack.push(c, a);
        return;
      }
      b = b.next;
    }
    a = a.next;
  } while (a !== start);
}
var indexActive = false;
function eliminateHoles(data, holeIndices, outerNode, dim) {
  const queue = [];
  for (let i = 0, len = holeIndices.length; i < len; i++) {
    const start = holeIndices[i] * dim;
    const end = i < len - 1 ? holeIndices[i + 1] * dim : data.length;
    const list2 = (
      /** @type {Node} */
      linkedList(data, start, end, dim, false)
    );
    if (list2 === list2.next) steiners.add(list2);
    queue.push(getLeftmost(list2));
  }
  queue.sort(compareXYSlope);
  buildBlockIndex(data.length / dim, holeIndices.length);
  indexSegment(outerNode, outerNode);
  indexActive = true;
  for (let i = 0; i < queue.length; i++) {
    outerNode = eliminateHole(queue[i], outerNode);
  }
  indexActive = false;
  return filterPoints(outerNode);
}
function compareXYSlope(a, b) {
  return a.x - b.x || a.y - b.y || (a.next.y - a.y) / (a.next.x - a.x) - (b.next.y - b.y) / (b.next.x - b.x);
}
function eliminateHole(hole, outerNode) {
  const bridge = findHoleBridge(hole, outerNode);
  if (!bridge) {
    return outerNode;
  }
  const bridgeReverse = splitPolygon(bridge, hole);
  const bridge2 = bridgeReverse.next;
  indexSegment(bridge, bridge2.next);
  filterPoints(bridgeReverse.prev, bridgeReverse);
  const a = bridge.prev;
  if (area(a, bridge, hole) === 0 && (a.x - bridge.x) * (hole.x - bridge.x) + (a.y - bridge.y) * (hole.y - bridge.y) < 0) return bridge;
  return filterPoints(bridge, bridge.next);
}
var K = 16;
var blockBBox = new Float64Array(0);
var numBlocks = 0;
var blockHead = [];
var blockStop = [];
function buildBlockIndex(maxNodes, numHoles) {
  const maxBlocks = Math.ceil((maxNodes + 2 * numHoles) / K) + numHoles + 2;
  if (blockBBox.length < maxBlocks * 4) blockBBox = new Float64Array(maxBlocks * 4);
  numBlocks = 0;
}
function indexSegment(head, stop) {
  let p = head;
  do {
    const b = numBlocks++;
    blockHead[b] = p;
    let minX = p.x, minY = p.y, maxX = p.x, maxY = p.y;
    let k = 0;
    do {
      const c = p.next;
      p.z = b;
      if (c.x < minX) minX = c.x;
      if (c.x > maxX) maxX = c.x;
      if (c.y < minY) minY = c.y;
      if (c.y > maxY) maxY = c.y;
      p = c;
    } while (++k < K && p !== stop);
    blockStop[b] = p;
    const g = b * 4;
    blockBBox[g] = minX;
    blockBBox[g + 1] = minY;
    blockBBox[g + 2] = maxX;
    blockBBox[g + 3] = maxY;
  } while (p !== stop);
}
function growBlock(head, tail) {
  const g = head.z * 4;
  if (tail.x < blockBBox[g]) blockBBox[g] = tail.x;
  if (tail.y < blockBBox[g + 1]) blockBBox[g + 1] = tail.y;
  if (tail.x > blockBBox[g + 2]) blockBBox[g + 2] = tail.x;
  if (tail.y > blockBBox[g + 3]) blockBBox[g + 3] = tail.y;
}
function liveBlockStop(b) {
  let stop = blockStop[b];
  while (stop.prev.next !== stop) stop = stop.next;
  blockStop[b] = stop;
  return stop;
}
function liveBlockHead(b) {
  let head = blockHead[b];
  while (head.prev.next !== head) head = head.next;
  blockHead[b] = head;
  return head;
}
function findHoleBridge(hole, outerNode) {
  let p = outerNode;
  const hx = hole.x;
  const hy = hole.y;
  let qx = -Infinity;
  let m;
  if (equals(hole, p)) return p;
  for (let b = 0, g = 0; b < numBlocks; b++, g += 4) {
    if (hy < blockBBox[g + 1] || hy > blockBBox[g + 3] || blockBBox[g] > hx || blockBBox[g + 2] <= qx) continue;
    const stop = liveBlockStop(b);
    p = liveBlockHead(b);
    do {
      if (equals(hole, p.next)) return p.next;
      else if (hy <= p.y && hy >= p.next.y && p.next.y !== p.y) {
        const x = p.x + (hy - p.y) * (p.next.x - p.x) / (p.next.y - p.y);
        if (x <= hx && x > qx) {
          qx = x;
          m = p.x < p.next.x ? p : p.next;
          if (x === hx) return m;
        }
      }
      p = p.next;
    } while (p !== stop);
  }
  if (!m) return null;
  const mx = m.x;
  const my = m.y;
  const tminY = Math.min(hy, my);
  const tmaxY = Math.max(hy, my);
  let tanMin = Infinity;
  for (let b = 0, g = 0; b < numBlocks; b++, g += 4) {
    if (blockBBox[g + 2] < mx || blockBBox[g] > hx || blockBBox[g + 3] < tminY || blockBBox[g + 1] > tmaxY) continue;
    const stop = liveBlockStop(b);
    p = liveBlockHead(b);
    do {
      if (hx >= p.x && p.x >= mx && hx !== p.x && pointInTriangle(hy < my ? hx : qx, hy, mx, my, hy < my ? qx : hx, hy, p.x, p.y)) {
        const tan = Math.abs(hy - p.y) / (hx - p.x);
        if ((locallyInside(p, hole) || p.y === hy && p.next.y === hy && p.next.x > hx) && (tan < tanMin || tan === tanMin && (p.x > m.x || p.x === m.x && sectorContainsSector(m, p)))) {
          m = p;
          tanMin = tan;
        }
      }
      p = p.next;
    } while (p !== stop);
  }
  return m;
}
function sectorContainsSector(m, p) {
  return area(m.prev, m, p.prev) < 0 && area(p.next, m, m.next) < 0;
}
var sortArr = [];
var sortBuf = [];
var zArr = new Uint32Array(0);
var zBuf = new Uint32Array(0);
var counts = new Uint32Array(256);
function indexCurve(start, minX, minY, invSize) {
  let p = start;
  let n = 0;
  do {
    p.z = zOrder(p.x, p.y, minX, minY, invSize);
    sortArr[n++] = p;
    p = p.next;
  } while (p !== start);
  sortNodes(n);
  let prev = null;
  for (let i = 0; i < n; i++) {
    const node = sortArr[i];
    node.prevZ = prev;
    if (prev) prev.nextZ = node;
    prev = node;
  }
  prev.nextZ = null;
  sortArr.fill(
    /** @type {Node} */
    /** @type {unknown} */
    null,
    0,
    n
  );
  sortBuf.fill(
    /** @type {Node} */
    /** @type {unknown} */
    null,
    0,
    n
  );
}
function sortNodes(n) {
  if (n <= 32) {
    for (let i = 1; i < n; i++) {
      const node = sortArr[i], z = node.z;
      let j = i - 1;
      while (j >= 0 && sortArr[j].z > z) {
        sortArr[j + 1] = sortArr[j];
        j--;
      }
      sortArr[j + 1] = node;
    }
    return;
  }
  if (zArr.length < n) {
    zArr = new Uint32Array(n);
    zBuf = new Uint32Array(n);
    sortBuf = new Array(n);
  }
  for (let i = 0; i < n; i++) zArr[i] = sortArr[i].z;
  radixPass(n, sortArr, zArr, sortBuf, zBuf, 0);
  radixPass(n, sortBuf, zBuf, sortArr, zArr, 8);
  radixPass(n, sortArr, zArr, sortBuf, zBuf, 16);
  radixPass(n, sortBuf, zBuf, sortArr, zArr, 24);
}
function radixPass(n, src, srcZ, dst, dstZ, shift) {
  counts.fill(0);
  for (let i = 0; i < n; i++) counts[srcZ[i] >>> shift & 255]++;
  let sum = 0;
  for (let b = 0; b < 256; b++) {
    const c = counts[b];
    counts[b] = sum;
    sum += c;
  }
  for (let i = 0; i < n; i++) {
    const z = srcZ[i];
    const pos = counts[z >>> shift & 255]++;
    dst[pos] = src[i];
    dstZ[pos] = z;
  }
}
function zOrder(x, y, minX, minY, invSize) {
  x = (x - minX) * invSize | 0;
  y = (y - minY) * invSize | 0;
  x = (x | x << 8) & 16711935;
  x = (x | x << 4) & 252645135;
  x = (x | x << 2) & 858993459;
  x = (x | x << 1) & 1431655765;
  y = (y | y << 8) & 16711935;
  y = (y | y << 4) & 252645135;
  y = (y | y << 2) & 858993459;
  y = (y | y << 1) & 1431655765;
  return x | y << 1;
}
function getLeftmost(start) {
  let p = start, leftmost = start;
  do {
    if (p.x < leftmost.x || p.x === leftmost.x && p.y < leftmost.y) leftmost = p;
    p = p.next;
  } while (p !== start);
  return leftmost;
}
function pointInTriangle(ax, ay, bx, by, cx, cy, px, py) {
  return (cx - px) * (ay - py) >= (ax - px) * (cy - py) && (ax - px) * (by - py) >= (bx - px) * (ay - py) && (bx - px) * (cy - py) >= (cx - px) * (by - py);
}
function isValidDiagonal(a, b) {
  const zeroLength = equals(a, b) && area(a.prev, a, a.next) > 0 && area(b.prev, b, b.next) > 0;
  return a.next.i !== b.i && (zeroLength || locallyInside(a, b) && locallyInside(b, a) && // // locally visible
  (area(a.prev, a, b.prev) !== 0 || area(a, b.prev, b) !== 0)) && // no opposite-facing sectors
  !intersectsPolygon(a, b) && (zeroLength || middleInside(a, b));
}
function area(p, q, r2) {
  return (q.y - p.y) * (r2.x - q.x) - (q.x - p.x) * (r2.y - q.y);
}
function equals(p1, p2) {
  return p1.x === p2.x && p1.y === p2.y;
}
function intersects(p1, q1, p2, q2, includeBoundary = true) {
  const o1 = area(p1, q1, p2);
  const o2 = area(p1, q1, q2);
  const o3 = area(p2, q2, p1);
  const o4 = area(p2, q2, q1);
  if ((o1 > 0 && o2 < 0 || o1 < 0 && o2 > 0) && (o3 > 0 && o4 < 0 || o3 < 0 && o4 > 0)) return true;
  if (!includeBoundary) return false;
  if (o1 === 0 && onSegment(p1, p2, q1)) return true;
  if (o2 === 0 && onSegment(p1, q2, q1)) return true;
  if (o3 === 0 && onSegment(p2, p1, q2)) return true;
  if (o4 === 0 && onSegment(p2, q1, q2)) return true;
  return false;
}
function onSegment(p, q, r2) {
  return q.x <= Math.max(p.x, r2.x) && q.x >= Math.min(p.x, r2.x) && q.y <= Math.max(p.y, r2.y) && q.y >= Math.min(p.y, r2.y);
}
function intersectsPolygon(a, b) {
  const minX = Math.min(a.x, b.x);
  const maxX = Math.max(a.x, b.x);
  const minY = Math.min(a.y, b.y);
  const maxY = Math.max(a.y, b.y);
  let p = a;
  do {
    const n = p.next;
    if (p.x > maxX && n.x > maxX || p.x < minX && n.x < minX || p.y > maxY && n.y > maxY || p.y < minY && n.y < minY) {
      p = n;
      continue;
    }
    if (p.i !== a.i && n.i !== a.i && p.i !== b.i && n.i !== b.i && intersects(p, n, a, b)) return true;
    p = n;
  } while (p !== a);
  return false;
}
function locallyInside(a, b) {
  return area(a.prev, a, a.next) < 0 ? area(a, b, a.next) >= 0 && area(a, a.prev, b) >= 0 : area(a, b, a.prev) < 0 || area(a, a.next, b) < 0;
}
function middleInside(a, b) {
  let p = a;
  let inside = false;
  const px = (a.x + b.x) / 2;
  const py = (a.y + b.y) / 2;
  do {
    const n = p.next;
    if (p.y > py !== n.y > py && px < (n.x - p.x) * (py - p.y) / (n.y - p.y) + p.x)
      inside = !inside;
    p = n;
  } while (p !== a);
  return inside;
}
function splitPolygon(a, b) {
  const a2 = createNode(a.i, a.x, a.y), b2 = createNode(b.i, b.x, b.y), an = a.next, bp = b.prev;
  a.next = b;
  b.prev = a;
  a2.next = an;
  an.prev = a2;
  b2.next = a2;
  a2.prev = b2;
  bp.next = b2;
  b2.prev = bp;
  return b2;
}
function insertNode(i, x, y, last2) {
  const p = createNode(i, x, y);
  if (!last2) {
    p.prev = p;
    p.next = p;
  } else {
    p.next = last2.next;
    p.prev = last2;
    last2.next.prev = p;
    last2.next = p;
  }
  return p;
}
function removeNode(p) {
  p.next.prev = p.prev;
  p.prev.next = p.next;
  if (p.prevZ) p.prevZ.nextZ = p.nextZ;
  if (p.nextZ) p.nextZ.prevZ = p.prevZ;
  if (indexActive) growBlock(p.prev, p.next);
}
function createNode(i, x, y) {
  return (
    /** @type {Node} */
    /** @type {unknown} */
    {
      i,
      // vertex index in coordinates array
      x,
      y,
      // vertex coordinates
      prev: null,
      // previous and next vertex nodes in a polygon ring
      next: null,
      z: 0,
      // z-order curve value; doubles as owning block in the hole-bridge index during eliminateHoles
      prevZ: null,
      // previous and next nodes in z-order
      nextZ: null
    }
  );
}
function signedArea(data, start, end, dim) {
  const y0 = data[start + 1];
  let sum = 0;
  for (let i = start, j = end - dim; i < end; i += dim) {
    sum += (data[j] - data[i]) * (data[i + 1] - y0 + (data[j + 1] - y0));
    j = i;
  }
  return sum;
}

// src/geometry/vec.ts
var EPS = 1e-6;
var sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
var cross3 = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0]
];
var len3 = (a) => Math.hypot(a[0], a[1], a[2]);
var norm3 = (a) => {
  const l = len3(a);
  return l < EPS ? [0, 0, 0] : [a[0] / l, a[1] / l, a[2] / l];
};
var IDENTITY = { r: [1, 0, 0, 0, 1, 0, 0, 0, 1], t: [0, 0, 0] };
function applyAffine(m, p) {
  const r2 = m.r;
  return [
    r2[0] * p[0] + r2[1] * p[1] + r2[2] * p[2] + m.t[0],
    r2[3] * p[0] + r2[4] * p[1] + r2[5] * p[2] + m.t[1],
    r2[6] * p[0] + r2[7] * p[1] + r2[8] * p[2] + m.t[2]
  ];
}
function compose(a, b) {
  const A = a.r, B = b.r;
  const r2 = [
    A[0] * B[0] + A[1] * B[3] + A[2] * B[6],
    A[0] * B[1] + A[1] * B[4] + A[2] * B[7],
    A[0] * B[2] + A[1] * B[5] + A[2] * B[8],
    A[3] * B[0] + A[4] * B[3] + A[5] * B[6],
    A[3] * B[1] + A[4] * B[4] + A[5] * B[7],
    A[3] * B[2] + A[4] * B[5] + A[5] * B[8],
    A[6] * B[0] + A[7] * B[3] + A[8] * B[6],
    A[6] * B[1] + A[7] * B[4] + A[8] * B[7],
    A[6] * B[2] + A[7] * B[5] + A[8] * B[8]
  ];
  return { r: r2, t: applyAffine(a, b.t) };
}
function rotationAbout(p, u, angle) {
  const [x, y, z] = norm3(u);
  const c = Math.cos(angle), s = Math.sin(angle), C = 1 - c;
  const r2 = [
    c + x * x * C,
    x * y * C - z * s,
    x * z * C + y * s,
    y * x * C + z * s,
    c + y * y * C,
    y * z * C - x * s,
    z * x * C - y * s,
    z * y * C + x * s,
    c + z * z * C
  ];
  const rp = applyAffine({ r: r2, t: [0, 0, 0] }, p);
  return { r: r2, t: sub3(p, rp) };
}

// src/popup/motion.ts
function cardTransforms(p, opening) {
  const data = p.card;
  if (!data) throw new Error("This pattern is not a pop-up card.");
  const theta2 = Math.max(0, Math.min(180, opening));
  const phi = (180 - theta2) * Math.PI / 180;
  const out = /* @__PURE__ */ new Map();
  const page2 = rotationAbout([0, 0, 0], [1, 0, 0], phi);
  const visit = (id, stack = /* @__PURE__ */ new Set()) => {
    const done = out.get(id);
    if (done) return done;
    if (stack.has(id)) throw new Error(\`Card motion loops at \${id}\`);
    stack.add(id);
    const m = data.motions[id];
    let t = IDENTITY;
    if (!m || m.kind === "base") t = IDENTITY;
    else if (m.kind === "turn") {
      const parent = m.parent ? visit(m.parent, stack) : IDENTITY;
      t = compose(parent, rotationAbout([0, m.axisY, 0], [1, 0, 0], m.k * phi));
    } else t = vfoldTransform(m, phi, page2);
    out.set(id, t);
    return t;
  };
  for (const panel of p.panels) visit(panel.id);
  return out;
}
function frame(ex, ey, ez, at, origin) {
  const r2 = [ex[0], ey[0], ez[0], ex[1], ey[1], ez[1], ex[2], ey[2], ez[2]];
  const ro = [r2[0] * origin[0] + r2[1] * origin[1], r2[3] * origin[0] + r2[4] * origin[1], r2[6] * origin[0] + r2[7] * origin[1]];
  return { r: r2, t: [at[0] - ro[0], at[1] - ro[1], at[2] - ro[2]] };
}
function ridgeDirection(alphaDeg, phi) {
  const a = alphaDeg * Math.PI / 180, s = Math.sin(a), c = Math.cos(a);
  const g1 = [c, -s, 0];
  const g2 = [c, s * Math.cos(phi), s * Math.sin(phi)];
  const r2 = cross3(g1, g2);
  if (len3(r2) < 1e-9) return [-s, -c, 0];
  return norm3(r2);
}
function vfoldTransform(m, phi, page2) {
  const a = m.angle * Math.PI / 180, s = Math.sin(a), c = Math.cos(a);
  const O = [m.at, 0, 0];
  const g1 = [c, -s, 0];
  const g2 = [c, s * Math.cos(phi), s * Math.sin(phi)];
  const r2 = ridgeDirection(m.angle, phi);
  const neg = (v) => [-v[0], -v[1], -v[2]];
  switch (m.part) {
    case "right":
      return frame(g1, r2, cross3(g1, r2), O, m.origin);
    case "left": {
      const ex = neg(g2);
      return frame(ex, r2, cross3(ex, r2), O, m.origin);
    }
    case "tab-right": {
      const w1 = [s, c, 0];
      const ey = neg(w1);
      return frame(g1, ey, cross3(g1, ey), O, m.origin);
    }
    case "tab-left": {
      const g2f = [c, s, 0], w2f = [s, -c, 0];
      const ex = neg(g2f), ey = neg(w2f);
      return compose(page2, frame(ex, ey, cross3(ex, ey), O, m.origin));
    }
  }
}

// viewer/card.ts
var DATA = window.__CARD__;
var P = DATA.pattern;
var CARD = P.card;
var T = P.material.thickness;
var DISPLAY = CARD.display;
var MIN_OPEN = 2;
function paperTexture(hex) {
  const s = 512;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const g = c.getContext("2d");
  g.fillStyle = hex;
  g.fillRect(0, 0, s, s);
  const img = g.getImageData(0, 0, s, s);
  let seed = 11;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (rnd() - 0.5) * 9;
    img.data[i] += n;
    img.data[i + 1] += n;
    img.data[i + 2] += n;
  }
  g.putImageData(img, 0, 0);
  g.globalAlpha = 0.05;
  for (let i = 0; i < 900; i++) {
    const x = rnd() * s, y = rnd() * s, len = 3 + rnd() * 10, a = rnd() * Math.PI;
    g.strokeStyle = rnd() < 0.5 ? "#000" : "#fff";
    g.lineWidth = 0.5;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
var mats = /* @__PURE__ */ new Map();
function materialsFor(hex) {
  if (!mats.has(hex)) {
    const base = new THREE.Color(hex);
    const face = new THREE.MeshStandardMaterial({ color: 16777215, map: paperTexture(\`#\${base.getHexString()}\`), roughness: 0.86, metalness: 0 });
    const back2 = new THREE.MeshStandardMaterial({ color: 16777215, map: paperTexture(\`#\${base.clone().multiplyScalar(0.93).getHexString()}\`), roughness: 0.9, metalness: 0 });
    const edge = new THREE.MeshStandardMaterial({ color: base.clone().multiplyScalar(0.82), roughness: 0.95, metalness: 0 });
    mats.set(hex, [face, back2, edge]);
  }
  return mats.get(hex);
}
function slab(panel) {
  const rings = [panel.outline, ...panel.holes ?? []];
  const flat = [];
  const holeIdx = [];
  for (const [k, r2] of rings.entries()) {
    if (k) holeIdx.push(flat.length / 2);
    for (const q of r2) flat.push(q[0], q[1]);
  }
  const idx = earcut(flat, holeIdx);
  const pos = [], nor = [], uv = [];
  const groups = [];
  const z0 = 0, z1 = -T;
  const uvs = 1 / 140;
  let start = 0;
  const vx = (j) => [flat[2 * j], flat[2 * j + 1]];
  for (let k = 0; k < idx.length; k += 3) for (const j of [idx[k], idx[k + 1], idx[k + 2]]) {
    const [x, y] = vx(j);
    pos.push(x, y, z0);
    nor.push(0, 0, 1);
    uv.push(x * uvs, y * uvs);
  }
  groups.push([start, idx.length, 0]);
  start += idx.length;
  for (let k = 0; k < idx.length; k += 3) for (const j of [idx[k + 2], idx[k + 1], idx[k]]) {
    const [x, y] = vx(j);
    pos.push(x, y, z1);
    nor.push(0, 0, -1);
    uv.push(x * uvs, y * uvs);
  }
  groups.push([start, idx.length, 1]);
  start += idx.length;
  let n = 0;
  for (const [k, o] of rings.entries()) {
    for (let i = 0; i < o.length; i++) {
      const a = o[i], b = o[(i + 1) % o.length];
      const ex = b[0] - a[0], ey = b[1] - a[1];
      const l = Math.hypot(ex, ey) || 1;
      const s = k ? -1 : 1;
      const nx = s * ey / l, ny = -s * ex / l;
      for (const [p, z] of [[a, z0], [b, z0], [b, z1], [a, z0], [b, z1], [a, z1]]) {
        pos.push(p[0], p[1], z);
        nor.push(nx, ny, 0);
        uv.push(0, 0);
        n++;
      }
    }
  }
  groups.push([start, n, 2]);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  for (const [s, c, m] of groups) g.addGroup(s, c, m);
  return g;
}
var host = document.getElementById("stage");
var renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(host.clientWidth, host.clientHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.95;
renderer.outputColorSpace = THREE.SRGBColorSpace;
host.appendChild(renderer.domElement);
var scene = new THREE.Scene();
var BG = new THREE.Color("#2a2825");
scene.background = BG;
var pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.42;
var camera = new THREE.PerspectiveCamera(30, host.clientWidth / host.clientHeight, 1, 2e4);
var controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.maxPolarAngle = Math.PI * 0.49;
scene.add(new THREE.HemisphereLight(16052716, 2762274, 0.55));
var sun = new THREE.DirectionalLight(16774374, 2.7);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.radius = 5;
sun.shadow.bias = -3e-4;
sun.shadow.normalBias = 0.4;
scene.add(sun, sun.target);
var fill = new THREE.DirectionalLight(14673911, 0.35);
scene.add(fill);
var back = new THREE.DirectionalLight(16763274, 1.5);
back.castShadow = true;
back.shadow.mapSize.set(2048, 2048);
back.shadow.radius = 3;
back.shadow.bias = -3e-4;
back.shadow.normalBias = 0.4;
scene.add(back, back.target);
var ground = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 3420461, roughness: 0.96, metalness: 0 }));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);
var W = CARD.width;
var MAP = DISPLAY === 90 ? new THREE.Matrix4().set(1, 0, 0, -W / 2, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 1) : new THREE.Matrix4().set(0, -1, 0, 0, 0, 0, 1, 0, -1, 0, 0, W / 2, 0, 0, 0, 1);
var root = new THREE.Group();
scene.add(root);
var meshes = /* @__PURE__ */ new Map();
var lineMat = new THREE.LineBasicMaterial({ color: 4865843, transparent: true, opacity: 0.12 });
for (const panel of P.panels) {
  const color = CARD.colors[panel.id] ?? "#f5f1e8";
  const mesh = new THREE.Mesh(slab(panel), materialsFor(color));
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.matrixAutoUpdate = false;
  root.add(mesh);
  const objs = [mesh];
  for (const ring of [panel.outline, ...panel.holes ?? []]) {
    const pts = ring.map((q) => new THREE.Vector3(q[0], q[1], 0.02));
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([...pts, pts[0]]), lineMat);
    line.matrixAutoUpdate = false;
    root.add(line);
    objs.push(line);
  }
  meshes.set(panel.id, objs);
}
var toM4 = (a) => new THREE.Matrix4().set(a.r[0], a.r[1], a.r[2], a.t[0], a.r[3], a.r[4], a.r[5], a.t[1], a.r[6], a.r[7], a.r[8], a.t[2], 0, 0, 0, 1);
var tmp = new THREE.Vector3();
function pose(theta2) {
  const tr = cardTransforms(P, theta2);
  const box = new THREE.Box3();
  for (const panel of P.panels) {
    const m = new THREE.Matrix4().multiplyMatrices(MAP, toM4(tr.get(panel.id)));
    for (const o of meshes.get(panel.id)) {
      o.matrix.copy(m);
      o.matrixWorldNeedsUpdate = true;
    }
    for (const q of panel.outline) box.expandByPoint(tmp.set(q[0], q[1], 0).applyMatrix4(m));
  }
  return box;
}
var VIEW_DIR = (DISPLAY === 90 ? new THREE.Vector3(0.34, 0.58, 1) : new THREE.Vector3(0.36, 0.62, 1)).normalize();
var shownBox = pose(DISPLAY);
var fitDistance = (box) => {
  const c = box.getCenter(new THREE.Vector3());
  const f = VIEW_DIR.clone();
  const r2 = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), f).normalize();
  const up = new THREE.Vector3().crossVectors(f, r2);
  const H = host.clientHeight;
  const usable = Math.max(0.42, (H - 280) / H);
  const tanV = Math.tan(camera.fov * Math.PI / 360) * usable;
  const tanH = Math.tan(camera.fov * Math.PI / 360) * camera.aspect * 0.86;
  let d = 1;
  for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
    const v = new THREE.Vector3(x, y, z).sub(c);
    d = Math.max(d, Math.abs(v.dot(r2)) / tanH + v.dot(f), Math.abs(v.dot(up)) / tanV + v.dot(f));
  }
  return d * 1.02;
};
function frameView() {
  const c = shownBox.getCenter(new THREE.Vector3());
  c.y = shownBox.min.y + (shownBox.max.y - shownBox.min.y) * (DISPLAY === 90 ? 0.42 : 0.3);
  controls.target.copy(c);
  camera.position.copy(c).add(VIEW_DIR.clone().multiplyScalar(fitDistance(shownBox)));
  const size = shownBox.getSize(new THREE.Vector3()).length();
  const d = size * 1.6;
  sun.position.copy(c).add(new THREE.Vector3(-0.55 * d, 1.25 * d, 0.75 * d));
  sun.target.position.copy(c);
  const cam = sun.shadow.camera;
  cam.left = cam.bottom = -size;
  cam.right = cam.top = size;
  cam.near = 1;
  cam.far = d * 4;
  cam.updateProjectionMatrix();
  fill.position.copy(c).add(new THREE.Vector3(d, 0.4 * d, 0.6 * d));
  back.position.copy(c).add(DISPLAY === 90 ? new THREE.Vector3(0.35 * d, 0.85 * d, -1.3 * d) : new THREE.Vector3(0.6 * d, 0.9 * d, -1.2 * d));
  back.target.position.copy(c);
  const bc = back.shadow.camera;
  bc.left = bc.bottom = -size;
  bc.right = bc.top = size;
  bc.near = 1;
  bc.far = d * 4;
  bc.updateProjectionMatrix();
  const camDist = camera.position.distanceTo(controls.target);
  scene.fog = new THREE.Fog(BG, camDist + size * 0.9, camDist + size * 3.2);
  ground.scale.set(size * 14, size * 14, 1);
  ground.position.set(c.x, shownBox.min.y - T - 0.05, c.z);
}
frameView();
var $ = (id) => document.getElementById(id);
var scrub = $("scrub");
scrub.min = String(MIN_OPEN);
scrub.max = String(DISPLAY);
var angleEl = $("angle");
var playBtn = $("play");
var theta = MIN_OPEN;
var playing = false;
var phase = 0;
var phaseT = 0;
var last = performance.now();
var OPEN_S = 2.6;
var HOLD_OPEN = 2.2;
var HOLD_CLOSED = 0.7;
var ease = (x) => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
function setPlaying(p) {
  playing = p;
  playBtn.classList.toggle("on", p);
  playBtn.setAttribute("aria-label", p ? "Pause" : "Play");
  if (p) {
    const k = (theta - MIN_OPEN) / (DISPLAY - MIN_OPEN);
    if (k > 0.999) {
      phase = 2;
      phaseT = 0;
    } else {
      phase = 0;
      phaseT = invEase(k) * OPEN_S;
    }
  }
  last = performance.now();
}
function invEase(y) {
  let lo = 0, hi = 1;
  for (let i = 0; i < 30; i++) {
    const m = (lo + hi) / 2;
    if (ease(m) < y) lo = m;
    else hi = m;
  }
  return lo;
}
playBtn.addEventListener("click", () => setPlaying(!playing));
scrub.addEventListener("input", () => {
  setPlaying(false);
  theta = Number(scrub.value);
});
$("to-closed").addEventListener("click", () => {
  setPlaying(false);
  theta = MIN_OPEN;
});
$("to-open").addEventListener("click", () => {
  setPlaying(false);
  theta = DISPLAY;
});
window.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    setPlaying(!playing);
  }
});
function tick(now) {
  const dt = Math.min(0.05, (now - last) / 1e3);
  last = now;
  if (playing) {
    phaseT += dt;
    if (phase === 0) {
      theta = MIN_OPEN + (DISPLAY - MIN_OPEN) * ease(Math.min(1, phaseT / OPEN_S));
      if (phaseT >= OPEN_S) {
        phase = 1;
        phaseT = 0;
      }
    } else if (phase === 1) {
      if (phaseT >= HOLD_OPEN) {
        phase = 2;
        phaseT = 0;
      }
    } else if (phase === 2) {
      theta = DISPLAY - (DISPLAY - MIN_OPEN) * ease(Math.min(1, phaseT / OPEN_S));
      if (phaseT >= OPEN_S) {
        phase = 3;
        phaseT = 0;
      }
    } else if (phaseT >= HOLD_CLOSED) {
      phase = 0;
      phaseT = 0;
    }
  }
  pose(theta);
  scrub.value = String(theta);
  scrub.style.setProperty("--p", \`\${(theta - MIN_OPEN) / (DISPLAY - MIN_OPEN) * 100}%\`);
  angleEl.textContent = \`\${Math.round(theta)}\\xB0\`;
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
function resize() {
  renderer.setSize(host.clientWidth, host.clientHeight);
  camera.aspect = host.clientWidth / host.clientHeight;
  camera.updateProjectionMatrix();
}
window.addEventListener("resize", () => {
  resize();
  frameView();
});
var r = DATA.report;
$("checks-btn").textContent = r.ok ? \`\${r.checks.length} checks passed\` : r.summary;
if (!r.ok) $("checks-btn").classList.add("bad");
var list = $("checks");
var item = (cls, mark, name, detail) => {
  const li = document.createElement("li");
  li.className = cls;
  li.innerHTML = \`<span class="mark">\${mark}</span><span class="cn"></span>\${detail ? '<span class="cd"></span>' : ""}\`;
  li.querySelector(".cn").textContent = name;
  if (detail) li.querySelector(".cd").textContent = detail;
  list.appendChild(li);
};
for (const c of r.checks) item(c.passed ? "pass" : "fail", c.passed ? "\\u2713" : "\\u2715", c.name, c.detail);
for (const i of r.issues) item(i.severity === "error" ? "fail" : "warn", i.severity === "error" ? "\\u2715" : "!", i.message, i.fix);
$("checks-btn").addEventListener("click", () => document.body.classList.toggle("show-checks"));
$("dieline-btn").addEventListener("click", () => document.body.classList.toggle("show-dieline"));
$("dieline-close").addEventListener("click", () => document.body.classList.remove("show-dieline"));
$("dieline-art").innerHTML = DATA.svg.replace(/^<\\?xml[^>]*>/, "").replace(/<svg([^>]*?) width="[^"]*" height="[^"]*"/, "<svg$1");
var download = (name, text, type) => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
};
$("dl-svg").addEventListener("click", () => download(\`\${DATA.slug}.svg\`, DATA.svg, "image/svg+xml"));
$("dl-dxf").addEventListener("click", () => download(\`\${DATA.slug}.dxf\`, DATA.dxf, "application/dxf"));
var params = new URLSearchParams(location.search);
if (params.has("a")) theta = Math.max(MIN_OPEN, Math.min(DISPLAY, Number(params.get("a"))));
if (params.has("dieline")) document.body.classList.add("show-dieline");
if (params.has("checks")) document.body.classList.add("show-checks");
window.__setAngle = (a) => {
  setPlaying(false);
  theta = a;
};
window.__view = (x, y, z) => {
  camera.position.copy(controls.target).add(new THREE.Vector3(x, y, z).normalize().multiplyScalar(camera.position.distanceTo(controls.target)));
};
requestAnimationFrame(tick);
if (!params.has("a") && !params.has("still")) setTimeout(() => setPlaying(true), 700);
`;var Er=`// fold-engine 3D fold preview. Built from viewer/main.ts. three.js is loaded by the page's import map.
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target2) => (target2 = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target2, "default", { value: mod, enumerable: true }) : target2,
  mod
));

// node_modules/polygon-clipping/dist/polygon-clipping.umd.js
var require_polygon_clipping_umd = __commonJS({
  "node_modules/polygon-clipping/dist/polygon-clipping.umd.js"(exports, module) {
    (function(global, factory) {
      typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory() : typeof define === "function" && define.amd ? define(factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.polygonClipping = factory());
    })(exports, (function() {
      "use strict";
      /**
       * splaytree v3.1.2
       * Fast Splay tree for Node and browser
       *
       * @author Alexander Milevski <info@w8r.name>
       * @license MIT
       * @preserve
       */
      /*! *****************************************************************************
          Copyright (c) Microsoft Corporation. All rights reserved.
          Licensed under the Apache License, Version 2.0 (the "License"); you may not use
          this file except in compliance with the License. You may obtain a copy of the
          License at http://www.apache.org/licenses/LICENSE-2.0
      
          THIS CODE IS PROVIDED ON AN *AS IS* BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
          KIND, EITHER EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION ANY IMPLIED
          WARRANTIES OR CONDITIONS OF TITLE, FITNESS FOR A PARTICULAR PURPOSE,
          MERCHANTABLITY OR NON-INFRINGEMENT.
      
          See the Apache Version 2.0 License for specific language governing permissions
          and limitations under the License.
          ***************************************************************************** */
      function __generator(thisArg, body) {
        var _ = {
          label: 0,
          sent: function() {
            if (t[0] & 1) throw t[1];
            return t[1];
          },
          trys: [],
          ops: []
        }, f, y, t, g;
        return g = {
          next: verb(0),
          "throw": verb(1),
          "return": verb(2)
        }, typeof Symbol === "function" && (g[Symbol.iterator] = function() {
          return this;
        }), g;
        function verb(n) {
          return function(v) {
            return step([n, v]);
          };
        }
        function step(op) {
          if (f) throw new TypeError("Generator is already executing.");
          while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
              case 0:
              case 1:
                t = op;
                break;
              case 4:
                _.label++;
                return {
                  value: op[1],
                  done: false
                };
              case 5:
                _.label++;
                y = op[1];
                op = [0];
                continue;
              case 7:
                op = _.ops.pop();
                _.trys.pop();
                continue;
              default:
                if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
                  _ = 0;
                  continue;
                }
                if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
                  _.label = op[1];
                  break;
                }
                if (op[0] === 6 && _.label < t[1]) {
                  _.label = t[1];
                  t = op;
                  break;
                }
                if (t && _.label < t[2]) {
                  _.label = t[2];
                  _.ops.push(op);
                  break;
                }
                if (t[2]) _.ops.pop();
                _.trys.pop();
                continue;
            }
            op = body.call(thisArg, _);
          } catch (e) {
            op = [6, e];
            y = 0;
          } finally {
            f = t = 0;
          }
          if (op[0] & 5) throw op[1];
          return {
            value: op[0] ? op[1] : void 0,
            done: true
          };
        }
      }
      var Node = (
        /** @class */
        /* @__PURE__ */ (function() {
          function Node2(key, data) {
            this.next = null;
            this.key = key;
            this.data = data;
            this.left = null;
            this.right = null;
          }
          return Node2;
        })()
      );
      function DEFAULT_COMPARE(a, b) {
        return a > b ? 1 : a < b ? -1 : 0;
      }
      function splay(i, t, comparator) {
        var N = new Node(null, null);
        var l = N;
        var r2 = N;
        while (true) {
          var cmp2 = comparator(i, t.key);
          if (cmp2 < 0) {
            if (t.left === null) break;
            if (comparator(i, t.left.key) < 0) {
              var y = t.left;
              t.left = y.right;
              y.right = t;
              t = y;
              if (t.left === null) break;
            }
            r2.left = t;
            r2 = t;
            t = t.left;
          } else if (cmp2 > 0) {
            if (t.right === null) break;
            if (comparator(i, t.right.key) > 0) {
              var y = t.right;
              t.right = y.left;
              y.left = t;
              t = y;
              if (t.right === null) break;
            }
            l.right = t;
            l = t;
            t = t.right;
          } else break;
        }
        l.right = t.left;
        r2.left = t.right;
        t.left = N.right;
        t.right = N.left;
        return t;
      }
      function insert(i, data, t, comparator) {
        var node = new Node(i, data);
        if (t === null) {
          node.left = node.right = null;
          return node;
        }
        t = splay(i, t, comparator);
        var cmp2 = comparator(i, t.key);
        if (cmp2 < 0) {
          node.left = t.left;
          node.right = t;
          t.left = null;
        } else if (cmp2 >= 0) {
          node.right = t.right;
          node.left = t;
          t.right = null;
        }
        return node;
      }
      function split(key, v, comparator) {
        var left = null;
        var right = null;
        if (v) {
          v = splay(key, v, comparator);
          var cmp2 = comparator(v.key, key);
          if (cmp2 === 0) {
            left = v.left;
            right = v.right;
          } else if (cmp2 < 0) {
            right = v.right;
            v.right = null;
            left = v;
          } else {
            left = v.left;
            v.left = null;
            right = v;
          }
        }
        return {
          left,
          right
        };
      }
      function merge(left, right, comparator) {
        if (right === null) return left;
        if (left === null) return right;
        right = splay(left.key, right, comparator);
        right.left = left;
        return right;
      }
      function printRow(root2, prefix, isTail, out, printNode) {
        if (root2) {
          out("" + prefix + (isTail ? "\\u2514\\u2500\\u2500 " : "\\u251C\\u2500\\u2500 ") + printNode(root2) + "\\n");
          var indent = prefix + (isTail ? "    " : "\\u2502   ");
          if (root2.left) printRow(root2.left, indent, false, out, printNode);
          if (root2.right) printRow(root2.right, indent, true, out, printNode);
        }
      }
      var Tree = (
        /** @class */
        (function() {
          function Tree2(comparator) {
            if (comparator === void 0) {
              comparator = DEFAULT_COMPARE;
            }
            this._root = null;
            this._size = 0;
            this._comparator = comparator;
          }
          Tree2.prototype.insert = function(key, data) {
            this._size++;
            return this._root = insert(key, data, this._root, this._comparator);
          };
          Tree2.prototype.add = function(key, data) {
            var node = new Node(key, data);
            if (this._root === null) {
              node.left = node.right = null;
              this._size++;
              this._root = node;
            }
            var comparator = this._comparator;
            var t = splay(key, this._root, comparator);
            var cmp2 = comparator(key, t.key);
            if (cmp2 === 0) this._root = t;
            else {
              if (cmp2 < 0) {
                node.left = t.left;
                node.right = t;
                t.left = null;
              } else if (cmp2 > 0) {
                node.right = t.right;
                node.left = t;
                t.right = null;
              }
              this._size++;
              this._root = node;
            }
            return this._root;
          };
          Tree2.prototype.remove = function(key) {
            this._root = this._remove(key, this._root, this._comparator);
          };
          Tree2.prototype._remove = function(i, t, comparator) {
            var x;
            if (t === null) return null;
            t = splay(i, t, comparator);
            var cmp2 = comparator(i, t.key);
            if (cmp2 === 0) {
              if (t.left === null) {
                x = t.right;
              } else {
                x = splay(i, t.left, comparator);
                x.right = t.right;
              }
              this._size--;
              return x;
            }
            return t;
          };
          Tree2.prototype.pop = function() {
            var node = this._root;
            if (node) {
              while (node.left) node = node.left;
              this._root = splay(node.key, this._root, this._comparator);
              this._root = this._remove(node.key, this._root, this._comparator);
              return {
                key: node.key,
                data: node.data
              };
            }
            return null;
          };
          Tree2.prototype.findStatic = function(key) {
            var current = this._root;
            var compare = this._comparator;
            while (current) {
              var cmp2 = compare(key, current.key);
              if (cmp2 === 0) return current;
              else if (cmp2 < 0) current = current.left;
              else current = current.right;
            }
            return null;
          };
          Tree2.prototype.find = function(key) {
            if (this._root) {
              this._root = splay(key, this._root, this._comparator);
              if (this._comparator(key, this._root.key) !== 0) return null;
            }
            return this._root;
          };
          Tree2.prototype.contains = function(key) {
            var current = this._root;
            var compare = this._comparator;
            while (current) {
              var cmp2 = compare(key, current.key);
              if (cmp2 === 0) return true;
              else if (cmp2 < 0) current = current.left;
              else current = current.right;
            }
            return false;
          };
          Tree2.prototype.forEach = function(visitor, ctx) {
            var current = this._root;
            var Q = [];
            var done = false;
            while (!done) {
              if (current !== null) {
                Q.push(current);
                current = current.left;
              } else {
                if (Q.length !== 0) {
                  current = Q.pop();
                  visitor.call(ctx, current);
                  current = current.right;
                } else done = true;
              }
            }
            return this;
          };
          Tree2.prototype.range = function(low, high, fn, ctx) {
            var Q = [];
            var compare = this._comparator;
            var node = this._root;
            var cmp2;
            while (Q.length !== 0 || node) {
              if (node) {
                Q.push(node);
                node = node.left;
              } else {
                node = Q.pop();
                cmp2 = compare(node.key, high);
                if (cmp2 > 0) {
                  break;
                } else if (compare(node.key, low) >= 0) {
                  if (fn.call(ctx, node)) return this;
                }
                node = node.right;
              }
            }
            return this;
          };
          Tree2.prototype.keys = function() {
            var keys = [];
            this.forEach(function(_a) {
              var key = _a.key;
              return keys.push(key);
            });
            return keys;
          };
          Tree2.prototype.values = function() {
            var values = [];
            this.forEach(function(_a) {
              var data = _a.data;
              return values.push(data);
            });
            return values;
          };
          Tree2.prototype.min = function() {
            if (this._root) return this.minNode(this._root).key;
            return null;
          };
          Tree2.prototype.max = function() {
            if (this._root) return this.maxNode(this._root).key;
            return null;
          };
          Tree2.prototype.minNode = function(t) {
            if (t === void 0) {
              t = this._root;
            }
            if (t) while (t.left) t = t.left;
            return t;
          };
          Tree2.prototype.maxNode = function(t) {
            if (t === void 0) {
              t = this._root;
            }
            if (t) while (t.right) t = t.right;
            return t;
          };
          Tree2.prototype.at = function(index2) {
            var current = this._root;
            var done = false;
            var i = 0;
            var Q = [];
            while (!done) {
              if (current) {
                Q.push(current);
                current = current.left;
              } else {
                if (Q.length > 0) {
                  current = Q.pop();
                  if (i === index2) return current;
                  i++;
                  current = current.right;
                } else done = true;
              }
            }
            return null;
          };
          Tree2.prototype.next = function(d) {
            var root2 = this._root;
            var successor = null;
            if (d.right) {
              successor = d.right;
              while (successor.left) successor = successor.left;
              return successor;
            }
            var comparator = this._comparator;
            while (root2) {
              var cmp2 = comparator(d.key, root2.key);
              if (cmp2 === 0) break;
              else if (cmp2 < 0) {
                successor = root2;
                root2 = root2.left;
              } else root2 = root2.right;
            }
            return successor;
          };
          Tree2.prototype.prev = function(d) {
            var root2 = this._root;
            var predecessor = null;
            if (d.left !== null) {
              predecessor = d.left;
              while (predecessor.right) predecessor = predecessor.right;
              return predecessor;
            }
            var comparator = this._comparator;
            while (root2) {
              var cmp2 = comparator(d.key, root2.key);
              if (cmp2 === 0) break;
              else if (cmp2 < 0) root2 = root2.left;
              else {
                predecessor = root2;
                root2 = root2.right;
              }
            }
            return predecessor;
          };
          Tree2.prototype.clear = function() {
            this._root = null;
            this._size = 0;
            return this;
          };
          Tree2.prototype.toList = function() {
            return toList(this._root);
          };
          Tree2.prototype.load = function(keys, values, presort) {
            if (values === void 0) {
              values = [];
            }
            if (presort === void 0) {
              presort = false;
            }
            var size = keys.length;
            var comparator = this._comparator;
            if (presort) sort(keys, values, 0, size - 1, comparator);
            if (this._root === null) {
              this._root = loadRecursive(keys, values, 0, size);
              this._size = size;
            } else {
              var mergedList = mergeLists(this.toList(), createList(keys, values), comparator);
              size = this._size + size;
              this._root = sortedListToBST({
                head: mergedList
              }, 0, size);
            }
            return this;
          };
          Tree2.prototype.isEmpty = function() {
            return this._root === null;
          };
          Object.defineProperty(Tree2.prototype, "size", {
            get: function() {
              return this._size;
            },
            enumerable: true,
            configurable: true
          });
          Object.defineProperty(Tree2.prototype, "root", {
            get: function() {
              return this._root;
            },
            enumerable: true,
            configurable: true
          });
          Tree2.prototype.toString = function(printNode) {
            if (printNode === void 0) {
              printNode = function(n) {
                return String(n.key);
              };
            }
            var out = [];
            printRow(this._root, "", true, function(v) {
              return out.push(v);
            }, printNode);
            return out.join("");
          };
          Tree2.prototype.update = function(key, newKey, newData) {
            var comparator = this._comparator;
            var _a = split(key, this._root, comparator), left = _a.left, right = _a.right;
            if (comparator(key, newKey) < 0) {
              right = insert(newKey, newData, right, comparator);
            } else {
              left = insert(newKey, newData, left, comparator);
            }
            this._root = merge(left, right, comparator);
          };
          Tree2.prototype.split = function(key) {
            return split(key, this._root, this._comparator);
          };
          Tree2.prototype[Symbol.iterator] = function() {
            var current, Q, done;
            return __generator(this, function(_a) {
              switch (_a.label) {
                case 0:
                  current = this._root;
                  Q = [];
                  done = false;
                  _a.label = 1;
                case 1:
                  if (!!done) return [3, 6];
                  if (!(current !== null)) return [3, 2];
                  Q.push(current);
                  current = current.left;
                  return [3, 5];
                case 2:
                  if (!(Q.length !== 0)) return [3, 4];
                  current = Q.pop();
                  return [4, current];
                case 3:
                  _a.sent();
                  current = current.right;
                  return [3, 5];
                case 4:
                  done = true;
                  _a.label = 5;
                case 5:
                  return [3, 1];
                case 6:
                  return [
                    2
                    /*return*/
                  ];
              }
            });
          };
          return Tree2;
        })()
      );
      function loadRecursive(keys, values, start, end) {
        var size = end - start;
        if (size > 0) {
          var middle = start + Math.floor(size / 2);
          var key = keys[middle];
          var data = values[middle];
          var node = new Node(key, data);
          node.left = loadRecursive(keys, values, start, middle);
          node.right = loadRecursive(keys, values, middle + 1, end);
          return node;
        }
        return null;
      }
      function createList(keys, values) {
        var head = new Node(null, null);
        var p = head;
        for (var i = 0; i < keys.length; i++) {
          p = p.next = new Node(keys[i], values[i]);
        }
        p.next = null;
        return head.next;
      }
      function toList(root2) {
        var current = root2;
        var Q = [];
        var done = false;
        var head = new Node(null, null);
        var p = head;
        while (!done) {
          if (current) {
            Q.push(current);
            current = current.left;
          } else {
            if (Q.length > 0) {
              current = p = p.next = Q.pop();
              current = current.right;
            } else done = true;
          }
        }
        p.next = null;
        return head.next;
      }
      function sortedListToBST(list2, start, end) {
        var size = end - start;
        if (size > 0) {
          var middle = start + Math.floor(size / 2);
          var left = sortedListToBST(list2, start, middle);
          var root2 = list2.head;
          root2.left = left;
          list2.head = list2.head.next;
          root2.right = sortedListToBST(list2, middle + 1, end);
          return root2;
        }
        return null;
      }
      function mergeLists(l1, l2, compare) {
        var head = new Node(null, null);
        var p = head;
        var p1 = l1;
        var p2 = l2;
        while (p1 !== null && p2 !== null) {
          if (compare(p1.key, p2.key) < 0) {
            p.next = p1;
            p1 = p1.next;
          } else {
            p.next = p2;
            p2 = p2.next;
          }
          p = p.next;
        }
        if (p1 !== null) {
          p.next = p1;
        } else if (p2 !== null) {
          p.next = p2;
        }
        return head.next;
      }
      function sort(keys, values, left, right, compare) {
        if (left >= right) return;
        var pivot = keys[left + right >> 1];
        var i = left - 1;
        var j = right + 1;
        while (true) {
          do
            i++;
          while (compare(keys[i], pivot) < 0);
          do
            j--;
          while (compare(keys[j], pivot) > 0);
          if (i >= j) break;
          var tmp2 = keys[i];
          keys[i] = keys[j];
          keys[j] = tmp2;
          tmp2 = values[i];
          values[i] = values[j];
          values[j] = tmp2;
        }
        sort(keys, values, left, j, compare);
        sort(keys, values, j + 1, right, compare);
      }
      const isInBbox = (bbox, point) => {
        return bbox.ll.x <= point.x && point.x <= bbox.ur.x && bbox.ll.y <= point.y && point.y <= bbox.ur.y;
      };
      const getBboxOverlap = (b1, b2) => {
        if (b2.ur.x < b1.ll.x || b1.ur.x < b2.ll.x || b2.ur.y < b1.ll.y || b1.ur.y < b2.ll.y) return null;
        const lowerX = b1.ll.x < b2.ll.x ? b2.ll.x : b1.ll.x;
        const upperX = b1.ur.x < b2.ur.x ? b1.ur.x : b2.ur.x;
        const lowerY = b1.ll.y < b2.ll.y ? b2.ll.y : b1.ll.y;
        const upperY = b1.ur.y < b2.ur.y ? b1.ur.y : b2.ur.y;
        return {
          ll: {
            x: lowerX,
            y: lowerY
          },
          ur: {
            x: upperX,
            y: upperY
          }
        };
      };
      let epsilon$1 = Number.EPSILON;
      if (epsilon$1 === void 0) epsilon$1 = Math.pow(2, -52);
      const EPSILON_SQ = epsilon$1 * epsilon$1;
      const cmp = (a, b) => {
        if (-epsilon$1 < a && a < epsilon$1) {
          if (-epsilon$1 < b && b < epsilon$1) {
            return 0;
          }
        }
        const ab = a - b;
        if (ab * ab < EPSILON_SQ * a * b) {
          return 0;
        }
        return a < b ? -1 : 1;
      };
      class PtRounder {
        constructor() {
          this.reset();
        }
        reset() {
          this.xRounder = new CoordRounder();
          this.yRounder = new CoordRounder();
        }
        round(x, y) {
          return {
            x: this.xRounder.round(x),
            y: this.yRounder.round(y)
          };
        }
      }
      class CoordRounder {
        constructor() {
          this.tree = new Tree();
          this.round(0);
        }
        // Note: this can rounds input values backwards or forwards.
        //       You might ask, why not restrict this to just rounding
        //       forwards? Wouldn't that allow left endpoints to always
        //       remain left endpoints during splitting (never change to
        //       right). No - it wouldn't, because we snap intersections
        //       to endpoints (to establish independence from the segment
        //       angle for t-intersections).
        round(coord) {
          const node = this.tree.add(coord);
          const prevNode = this.tree.prev(node);
          if (prevNode !== null && cmp(node.key, prevNode.key) === 0) {
            this.tree.remove(coord);
            return prevNode.key;
          }
          const nextNode = this.tree.next(node);
          if (nextNode !== null && cmp(node.key, nextNode.key) === 0) {
            this.tree.remove(coord);
            return nextNode.key;
          }
          return coord;
        }
      }
      const rounder = new PtRounder();
      const epsilon = 11102230246251565e-32;
      const splitter = 134217729;
      const resulterrbound = (3 + 8 * epsilon) * epsilon;
      function sum(elen, e, flen, f, h) {
        let Q, Qnew, hh, bvirt;
        let enow = e[0];
        let fnow = f[0];
        let eindex = 0;
        let findex = 0;
        if (fnow > enow === fnow > -enow) {
          Q = enow;
          enow = e[++eindex];
        } else {
          Q = fnow;
          fnow = f[++findex];
        }
        let hindex = 0;
        if (eindex < elen && findex < flen) {
          if (fnow > enow === fnow > -enow) {
            Qnew = enow + Q;
            hh = Q - (Qnew - enow);
            enow = e[++eindex];
          } else {
            Qnew = fnow + Q;
            hh = Q - (Qnew - fnow);
            fnow = f[++findex];
          }
          Q = Qnew;
          if (hh !== 0) {
            h[hindex++] = hh;
          }
          while (eindex < elen && findex < flen) {
            if (fnow > enow === fnow > -enow) {
              Qnew = Q + enow;
              bvirt = Qnew - Q;
              hh = Q - (Qnew - bvirt) + (enow - bvirt);
              enow = e[++eindex];
            } else {
              Qnew = Q + fnow;
              bvirt = Qnew - Q;
              hh = Q - (Qnew - bvirt) + (fnow - bvirt);
              fnow = f[++findex];
            }
            Q = Qnew;
            if (hh !== 0) {
              h[hindex++] = hh;
            }
          }
        }
        while (eindex < elen) {
          Qnew = Q + enow;
          bvirt = Qnew - Q;
          hh = Q - (Qnew - bvirt) + (enow - bvirt);
          enow = e[++eindex];
          Q = Qnew;
          if (hh !== 0) {
            h[hindex++] = hh;
          }
        }
        while (findex < flen) {
          Qnew = Q + fnow;
          bvirt = Qnew - Q;
          hh = Q - (Qnew - bvirt) + (fnow - bvirt);
          fnow = f[++findex];
          Q = Qnew;
          if (hh !== 0) {
            h[hindex++] = hh;
          }
        }
        if (Q !== 0 || hindex === 0) {
          h[hindex++] = Q;
        }
        return hindex;
      }
      function estimate(elen, e) {
        let Q = e[0];
        for (let i = 1; i < elen; i++) Q += e[i];
        return Q;
      }
      function vec(n) {
        return new Float64Array(n);
      }
      const ccwerrboundA = (3 + 16 * epsilon) * epsilon;
      const ccwerrboundB = (2 + 12 * epsilon) * epsilon;
      const ccwerrboundC = (9 + 64 * epsilon) * epsilon * epsilon;
      const B = vec(4);
      const C1 = vec(8);
      const C2 = vec(12);
      const D = vec(16);
      const u2 = vec(4);
      function orient2dadapt(ax, ay, bx, by, cx, cy, detsum) {
        let acxtail, acytail, bcxtail, bcytail;
        let bvirt, c, ahi, alo, bhi, blo, _i, _j, _0, s1, s0, t1, t0, u3;
        const acx = ax - cx;
        const bcx = bx - cx;
        const acy = ay - cy;
        const bcy = by - cy;
        s1 = acx * bcy;
        c = splitter * acx;
        ahi = c - (c - acx);
        alo = acx - ahi;
        c = splitter * bcy;
        bhi = c - (c - bcy);
        blo = bcy - bhi;
        s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
        t1 = acy * bcx;
        c = splitter * acy;
        ahi = c - (c - acy);
        alo = acy - ahi;
        c = splitter * bcx;
        bhi = c - (c - bcx);
        blo = bcx - bhi;
        t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
        _i = s0 - t0;
        bvirt = s0 - _i;
        B[0] = s0 - (_i + bvirt) + (bvirt - t0);
        _j = s1 + _i;
        bvirt = _j - s1;
        _0 = s1 - (_j - bvirt) + (_i - bvirt);
        _i = _0 - t1;
        bvirt = _0 - _i;
        B[1] = _0 - (_i + bvirt) + (bvirt - t1);
        u3 = _j + _i;
        bvirt = u3 - _j;
        B[2] = _j - (u3 - bvirt) + (_i - bvirt);
        B[3] = u3;
        let det = estimate(4, B);
        let errbound = ccwerrboundB * detsum;
        if (det >= errbound || -det >= errbound) {
          return det;
        }
        bvirt = ax - acx;
        acxtail = ax - (acx + bvirt) + (bvirt - cx);
        bvirt = bx - bcx;
        bcxtail = bx - (bcx + bvirt) + (bvirt - cx);
        bvirt = ay - acy;
        acytail = ay - (acy + bvirt) + (bvirt - cy);
        bvirt = by - bcy;
        bcytail = by - (bcy + bvirt) + (bvirt - cy);
        if (acxtail === 0 && acytail === 0 && bcxtail === 0 && bcytail === 0) {
          return det;
        }
        errbound = ccwerrboundC * detsum + resulterrbound * Math.abs(det);
        det += acx * bcytail + bcy * acxtail - (acy * bcxtail + bcx * acytail);
        if (det >= errbound || -det >= errbound) return det;
        s1 = acxtail * bcy;
        c = splitter * acxtail;
        ahi = c - (c - acxtail);
        alo = acxtail - ahi;
        c = splitter * bcy;
        bhi = c - (c - bcy);
        blo = bcy - bhi;
        s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
        t1 = acytail * bcx;
        c = splitter * acytail;
        ahi = c - (c - acytail);
        alo = acytail - ahi;
        c = splitter * bcx;
        bhi = c - (c - bcx);
        blo = bcx - bhi;
        t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
        _i = s0 - t0;
        bvirt = s0 - _i;
        u2[0] = s0 - (_i + bvirt) + (bvirt - t0);
        _j = s1 + _i;
        bvirt = _j - s1;
        _0 = s1 - (_j - bvirt) + (_i - bvirt);
        _i = _0 - t1;
        bvirt = _0 - _i;
        u2[1] = _0 - (_i + bvirt) + (bvirt - t1);
        u3 = _j + _i;
        bvirt = u3 - _j;
        u2[2] = _j - (u3 - bvirt) + (_i - bvirt);
        u2[3] = u3;
        const C1len = sum(4, B, 4, u2, C1);
        s1 = acx * bcytail;
        c = splitter * acx;
        ahi = c - (c - acx);
        alo = acx - ahi;
        c = splitter * bcytail;
        bhi = c - (c - bcytail);
        blo = bcytail - bhi;
        s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
        t1 = acy * bcxtail;
        c = splitter * acy;
        ahi = c - (c - acy);
        alo = acy - ahi;
        c = splitter * bcxtail;
        bhi = c - (c - bcxtail);
        blo = bcxtail - bhi;
        t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
        _i = s0 - t0;
        bvirt = s0 - _i;
        u2[0] = s0 - (_i + bvirt) + (bvirt - t0);
        _j = s1 + _i;
        bvirt = _j - s1;
        _0 = s1 - (_j - bvirt) + (_i - bvirt);
        _i = _0 - t1;
        bvirt = _0 - _i;
        u2[1] = _0 - (_i + bvirt) + (bvirt - t1);
        u3 = _j + _i;
        bvirt = u3 - _j;
        u2[2] = _j - (u3 - bvirt) + (_i - bvirt);
        u2[3] = u3;
        const C2len = sum(C1len, C1, 4, u2, C2);
        s1 = acxtail * bcytail;
        c = splitter * acxtail;
        ahi = c - (c - acxtail);
        alo = acxtail - ahi;
        c = splitter * bcytail;
        bhi = c - (c - bcytail);
        blo = bcytail - bhi;
        s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
        t1 = acytail * bcxtail;
        c = splitter * acytail;
        ahi = c - (c - acytail);
        alo = acytail - ahi;
        c = splitter * bcxtail;
        bhi = c - (c - bcxtail);
        blo = bcxtail - bhi;
        t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
        _i = s0 - t0;
        bvirt = s0 - _i;
        u2[0] = s0 - (_i + bvirt) + (bvirt - t0);
        _j = s1 + _i;
        bvirt = _j - s1;
        _0 = s1 - (_j - bvirt) + (_i - bvirt);
        _i = _0 - t1;
        bvirt = _0 - _i;
        u2[1] = _0 - (_i + bvirt) + (bvirt - t1);
        u3 = _j + _i;
        bvirt = u3 - _j;
        u2[2] = _j - (u3 - bvirt) + (_i - bvirt);
        u2[3] = u3;
        const Dlen = sum(C2len, C2, 4, u2, D);
        return D[Dlen - 1];
      }
      function orient2d(ax, ay, bx, by, cx, cy) {
        const detleft = (ay - cy) * (bx - cx);
        const detright = (ax - cx) * (by - cy);
        const det = detleft - detright;
        const detsum = Math.abs(detleft + detright);
        if (Math.abs(det) >= ccwerrboundA * detsum) return det;
        return -orient2dadapt(ax, ay, bx, by, cx, cy, detsum);
      }
      const crossProduct = (a, b) => a.x * b.y - a.y * b.x;
      const dotProduct = (a, b) => a.x * b.x + a.y * b.y;
      const compareVectorAngles = (basePt, endPt1, endPt2) => {
        const res = orient2d(basePt.x, basePt.y, endPt1.x, endPt1.y, endPt2.x, endPt2.y);
        if (res > 0) return -1;
        if (res < 0) return 1;
        return 0;
      };
      const length = (v) => Math.sqrt(dotProduct(v, v));
      const sineOfAngle = (pShared, pBase, pAngle) => {
        const vBase = {
          x: pBase.x - pShared.x,
          y: pBase.y - pShared.y
        };
        const vAngle = {
          x: pAngle.x - pShared.x,
          y: pAngle.y - pShared.y
        };
        return crossProduct(vAngle, vBase) / length(vAngle) / length(vBase);
      };
      const cosineOfAngle = (pShared, pBase, pAngle) => {
        const vBase = {
          x: pBase.x - pShared.x,
          y: pBase.y - pShared.y
        };
        const vAngle = {
          x: pAngle.x - pShared.x,
          y: pAngle.y - pShared.y
        };
        return dotProduct(vAngle, vBase) / length(vAngle) / length(vBase);
      };
      const horizontalIntersection = (pt, v, y) => {
        if (v.y === 0) return null;
        return {
          x: pt.x + v.x / v.y * (y - pt.y),
          y
        };
      };
      const verticalIntersection = (pt, v, x) => {
        if (v.x === 0) return null;
        return {
          x,
          y: pt.y + v.y / v.x * (x - pt.x)
        };
      };
      const intersection$1 = (pt1, v1, pt2, v2) => {
        if (v1.x === 0) return verticalIntersection(pt2, v2, pt1.x);
        if (v2.x === 0) return verticalIntersection(pt1, v1, pt2.x);
        if (v1.y === 0) return horizontalIntersection(pt2, v2, pt1.y);
        if (v2.y === 0) return horizontalIntersection(pt1, v1, pt2.y);
        const kross = crossProduct(v1, v2);
        if (kross == 0) return null;
        const ve = {
          x: pt2.x - pt1.x,
          y: pt2.y - pt1.y
        };
        const d1 = crossProduct(ve, v1) / kross;
        const d2 = crossProduct(ve, v2) / kross;
        const x1 = pt1.x + d2 * v1.x, x2 = pt2.x + d1 * v2.x;
        const y1 = pt1.y + d2 * v1.y, y2 = pt2.y + d1 * v2.y;
        const x = (x1 + x2) / 2;
        const y = (y1 + y2) / 2;
        return {
          x,
          y
        };
      };
      class SweepEvent {
        // for ordering sweep events in the sweep event queue
        static compare(a, b) {
          const ptCmp = SweepEvent.comparePoints(a.point, b.point);
          if (ptCmp !== 0) return ptCmp;
          if (a.point !== b.point) a.link(b);
          if (a.isLeft !== b.isLeft) return a.isLeft ? 1 : -1;
          return Segment.compare(a.segment, b.segment);
        }
        // for ordering points in sweep line order
        static comparePoints(aPt, bPt) {
          if (aPt.x < bPt.x) return -1;
          if (aPt.x > bPt.x) return 1;
          if (aPt.y < bPt.y) return -1;
          if (aPt.y > bPt.y) return 1;
          return 0;
        }
        // Warning: 'point' input will be modified and re-used (for performance)
        constructor(point, isLeft) {
          if (point.events === void 0) point.events = [this];
          else point.events.push(this);
          this.point = point;
          this.isLeft = isLeft;
        }
        link(other) {
          if (other.point === this.point) {
            throw new Error("Tried to link already linked events");
          }
          const otherEvents = other.point.events;
          for (let i = 0, iMax = otherEvents.length; i < iMax; i++) {
            const evt = otherEvents[i];
            this.point.events.push(evt);
            evt.point = this.point;
          }
          this.checkForConsuming();
        }
        /* Do a pass over our linked events and check to see if any pair
         * of segments match, and should be consumed. */
        checkForConsuming() {
          const numEvents = this.point.events.length;
          for (let i = 0; i < numEvents; i++) {
            const evt1 = this.point.events[i];
            if (evt1.segment.consumedBy !== void 0) continue;
            for (let j = i + 1; j < numEvents; j++) {
              const evt2 = this.point.events[j];
              if (evt2.consumedBy !== void 0) continue;
              if (evt1.otherSE.point.events !== evt2.otherSE.point.events) continue;
              evt1.segment.consume(evt2.segment);
            }
          }
        }
        getAvailableLinkedEvents() {
          const events = [];
          for (let i = 0, iMax = this.point.events.length; i < iMax; i++) {
            const evt = this.point.events[i];
            if (evt !== this && !evt.segment.ringOut && evt.segment.isInResult()) {
              events.push(evt);
            }
          }
          return events;
        }
        /**
         * Returns a comparator function for sorting linked events that will
         * favor the event that will give us the smallest left-side angle.
         * All ring construction starts as low as possible heading to the right,
         * so by always turning left as sharp as possible we'll get polygons
         * without uncessary loops & holes.
         *
         * The comparator function has a compute cache such that it avoids
         * re-computing already-computed values.
         */
        getLeftmostComparator(baseEvent) {
          const cache = /* @__PURE__ */ new Map();
          const fillCache = (linkedEvent) => {
            const nextEvent = linkedEvent.otherSE;
            cache.set(linkedEvent, {
              sine: sineOfAngle(this.point, baseEvent.point, nextEvent.point),
              cosine: cosineOfAngle(this.point, baseEvent.point, nextEvent.point)
            });
          };
          return (a, b) => {
            if (!cache.has(a)) fillCache(a);
            if (!cache.has(b)) fillCache(b);
            const {
              sine: asine,
              cosine: acosine
            } = cache.get(a);
            const {
              sine: bsine,
              cosine: bcosine
            } = cache.get(b);
            if (asine >= 0 && bsine >= 0) {
              if (acosine < bcosine) return 1;
              if (acosine > bcosine) return -1;
              return 0;
            }
            if (asine < 0 && bsine < 0) {
              if (acosine < bcosine) return -1;
              if (acosine > bcosine) return 1;
              return 0;
            }
            if (bsine < asine) return -1;
            if (bsine > asine) return 1;
            return 0;
          };
        }
      }
      let segmentId = 0;
      class Segment {
        /* This compare() function is for ordering segments in the sweep
         * line tree, and does so according to the following criteria:
         *
         * Consider the vertical line that lies an infinestimal step to the
         * right of the right-more of the two left endpoints of the input
         * segments. Imagine slowly moving a point up from negative infinity
         * in the increasing y direction. Which of the two segments will that
         * point intersect first? That segment comes 'before' the other one.
         *
         * If neither segment would be intersected by such a line, (if one
         * or more of the segments are vertical) then the line to be considered
         * is directly on the right-more of the two left inputs.
         */
        static compare(a, b) {
          const alx = a.leftSE.point.x;
          const blx = b.leftSE.point.x;
          const arx = a.rightSE.point.x;
          const brx = b.rightSE.point.x;
          if (brx < alx) return 1;
          if (arx < blx) return -1;
          const aly = a.leftSE.point.y;
          const bly = b.leftSE.point.y;
          const ary = a.rightSE.point.y;
          const bry = b.rightSE.point.y;
          if (alx < blx) {
            if (bly < aly && bly < ary) return 1;
            if (bly > aly && bly > ary) return -1;
            const aCmpBLeft = a.comparePoint(b.leftSE.point);
            if (aCmpBLeft < 0) return 1;
            if (aCmpBLeft > 0) return -1;
            const bCmpARight = b.comparePoint(a.rightSE.point);
            if (bCmpARight !== 0) return bCmpARight;
            return -1;
          }
          if (alx > blx) {
            if (aly < bly && aly < bry) return -1;
            if (aly > bly && aly > bry) return 1;
            const bCmpALeft = b.comparePoint(a.leftSE.point);
            if (bCmpALeft !== 0) return bCmpALeft;
            const aCmpBRight = a.comparePoint(b.rightSE.point);
            if (aCmpBRight < 0) return 1;
            if (aCmpBRight > 0) return -1;
            return 1;
          }
          if (aly < bly) return -1;
          if (aly > bly) return 1;
          if (arx < brx) {
            const bCmpARight = b.comparePoint(a.rightSE.point);
            if (bCmpARight !== 0) return bCmpARight;
          }
          if (arx > brx) {
            const aCmpBRight = a.comparePoint(b.rightSE.point);
            if (aCmpBRight < 0) return 1;
            if (aCmpBRight > 0) return -1;
          }
          if (arx !== brx) {
            const ay = ary - aly;
            const ax = arx - alx;
            const by = bry - bly;
            const bx = brx - blx;
            if (ay > ax && by < bx) return 1;
            if (ay < ax && by > bx) return -1;
          }
          if (arx > brx) return 1;
          if (arx < brx) return -1;
          if (ary < bry) return -1;
          if (ary > bry) return 1;
          if (a.id < b.id) return -1;
          if (a.id > b.id) return 1;
          return 0;
        }
        /* Warning: a reference to ringWindings input will be stored,
         *  and possibly will be later modified */
        constructor(leftSE, rightSE, rings, windings) {
          this.id = ++segmentId;
          this.leftSE = leftSE;
          leftSE.segment = this;
          leftSE.otherSE = rightSE;
          this.rightSE = rightSE;
          rightSE.segment = this;
          rightSE.otherSE = leftSE;
          this.rings = rings;
          this.windings = windings;
        }
        static fromRing(pt1, pt2, ring) {
          let leftPt, rightPt, winding;
          const cmpPts = SweepEvent.comparePoints(pt1, pt2);
          if (cmpPts < 0) {
            leftPt = pt1;
            rightPt = pt2;
            winding = 1;
          } else if (cmpPts > 0) {
            leftPt = pt2;
            rightPt = pt1;
            winding = -1;
          } else throw new Error(\`Tried to create degenerate segment at [\${pt1.x}, \${pt1.y}]\`);
          const leftSE = new SweepEvent(leftPt, true);
          const rightSE = new SweepEvent(rightPt, false);
          return new Segment(leftSE, rightSE, [ring], [winding]);
        }
        /* When a segment is split, the rightSE is replaced with a new sweep event */
        replaceRightSE(newRightSE) {
          this.rightSE = newRightSE;
          this.rightSE.segment = this;
          this.rightSE.otherSE = this.leftSE;
          this.leftSE.otherSE = this.rightSE;
        }
        bbox() {
          const y1 = this.leftSE.point.y;
          const y2 = this.rightSE.point.y;
          return {
            ll: {
              x: this.leftSE.point.x,
              y: y1 < y2 ? y1 : y2
            },
            ur: {
              x: this.rightSE.point.x,
              y: y1 > y2 ? y1 : y2
            }
          };
        }
        /* A vector from the left point to the right */
        vector() {
          return {
            x: this.rightSE.point.x - this.leftSE.point.x,
            y: this.rightSE.point.y - this.leftSE.point.y
          };
        }
        isAnEndpoint(pt) {
          return pt.x === this.leftSE.point.x && pt.y === this.leftSE.point.y || pt.x === this.rightSE.point.x && pt.y === this.rightSE.point.y;
        }
        /* Compare this segment with a point.
         *
         * A point P is considered to be colinear to a segment if there
         * exists a distance D such that if we travel along the segment
         * from one * endpoint towards the other a distance D, we find
         * ourselves at point P.
         *
         * Return value indicates:
         *
         *   1: point lies above the segment (to the left of vertical)
         *   0: point is colinear to segment
         *  -1: point lies below the segment (to the right of vertical)
         */
        comparePoint(point) {
          if (this.isAnEndpoint(point)) return 0;
          const lPt = this.leftSE.point;
          const rPt = this.rightSE.point;
          const v = this.vector();
          if (lPt.x === rPt.x) {
            if (point.x === lPt.x) return 0;
            return point.x < lPt.x ? 1 : -1;
          }
          const yDist = (point.y - lPt.y) / v.y;
          const xFromYDist = lPt.x + yDist * v.x;
          if (point.x === xFromYDist) return 0;
          const xDist = (point.x - lPt.x) / v.x;
          const yFromXDist = lPt.y + xDist * v.y;
          if (point.y === yFromXDist) return 0;
          return point.y < yFromXDist ? -1 : 1;
        }
        /**
         * Given another segment, returns the first non-trivial intersection
         * between the two segments (in terms of sweep line ordering), if it exists.
         *
         * A 'non-trivial' intersection is one that will cause one or both of the
         * segments to be split(). As such, 'trivial' vs. 'non-trivial' intersection:
         *
         *   * endpoint of segA with endpoint of segB --> trivial
         *   * endpoint of segA with point along segB --> non-trivial
         *   * endpoint of segB with point along segA --> non-trivial
         *   * point along segA with point along segB --> non-trivial
         *
         * If no non-trivial intersection exists, return null
         * Else, return null.
         */
        getIntersection(other) {
          const tBbox = this.bbox();
          const oBbox = other.bbox();
          const bboxOverlap = getBboxOverlap(tBbox, oBbox);
          if (bboxOverlap === null) return null;
          const tlp = this.leftSE.point;
          const trp = this.rightSE.point;
          const olp = other.leftSE.point;
          const orp = other.rightSE.point;
          const touchesOtherLSE = isInBbox(tBbox, olp) && this.comparePoint(olp) === 0;
          const touchesThisLSE = isInBbox(oBbox, tlp) && other.comparePoint(tlp) === 0;
          const touchesOtherRSE = isInBbox(tBbox, orp) && this.comparePoint(orp) === 0;
          const touchesThisRSE = isInBbox(oBbox, trp) && other.comparePoint(trp) === 0;
          if (touchesThisLSE && touchesOtherLSE) {
            if (touchesThisRSE && !touchesOtherRSE) return trp;
            if (!touchesThisRSE && touchesOtherRSE) return orp;
            return null;
          }
          if (touchesThisLSE) {
            if (touchesOtherRSE) {
              if (tlp.x === orp.x && tlp.y === orp.y) return null;
            }
            return tlp;
          }
          if (touchesOtherLSE) {
            if (touchesThisRSE) {
              if (trp.x === olp.x && trp.y === olp.y) return null;
            }
            return olp;
          }
          if (touchesThisRSE && touchesOtherRSE) return null;
          if (touchesThisRSE) return trp;
          if (touchesOtherRSE) return orp;
          const pt = intersection$1(tlp, this.vector(), olp, other.vector());
          if (pt === null) return null;
          if (!isInBbox(bboxOverlap, pt)) return null;
          return rounder.round(pt.x, pt.y);
        }
        /**
         * Split the given segment into multiple segments on the given points.
         *  * Each existing segment will retain its leftSE and a new rightSE will be
         *    generated for it.
         *  * A new segment will be generated which will adopt the original segment's
         *    rightSE, and a new leftSE will be generated for it.
         *  * If there are more than two points given to split on, new segments
         *    in the middle will be generated with new leftSE and rightSE's.
         *  * An array of the newly generated SweepEvents will be returned.
         *
         * Warning: input array of points is modified
         */
        split(point) {
          const newEvents = [];
          const alreadyLinked = point.events !== void 0;
          const newLeftSE = new SweepEvent(point, true);
          const newRightSE = new SweepEvent(point, false);
          const oldRightSE = this.rightSE;
          this.replaceRightSE(newRightSE);
          newEvents.push(newRightSE);
          newEvents.push(newLeftSE);
          const newSeg = new Segment(newLeftSE, oldRightSE, this.rings.slice(), this.windings.slice());
          if (SweepEvent.comparePoints(newSeg.leftSE.point, newSeg.rightSE.point) > 0) {
            newSeg.swapEvents();
          }
          if (SweepEvent.comparePoints(this.leftSE.point, this.rightSE.point) > 0) {
            this.swapEvents();
          }
          if (alreadyLinked) {
            newLeftSE.checkForConsuming();
            newRightSE.checkForConsuming();
          }
          return newEvents;
        }
        /* Swap which event is left and right */
        swapEvents() {
          const tmpEvt = this.rightSE;
          this.rightSE = this.leftSE;
          this.leftSE = tmpEvt;
          this.leftSE.isLeft = true;
          this.rightSE.isLeft = false;
          for (let i = 0, iMax = this.windings.length; i < iMax; i++) {
            this.windings[i] *= -1;
          }
        }
        /* Consume another segment. We take their rings under our wing
         * and mark them as consumed. Use for perfectly overlapping segments */
        consume(other) {
          let consumer = this;
          let consumee = other;
          while (consumer.consumedBy) consumer = consumer.consumedBy;
          while (consumee.consumedBy) consumee = consumee.consumedBy;
          const cmp2 = Segment.compare(consumer, consumee);
          if (cmp2 === 0) return;
          if (cmp2 > 0) {
            const tmp2 = consumer;
            consumer = consumee;
            consumee = tmp2;
          }
          if (consumer.prev === consumee) {
            const tmp2 = consumer;
            consumer = consumee;
            consumee = tmp2;
          }
          for (let i = 0, iMax = consumee.rings.length; i < iMax; i++) {
            const ring = consumee.rings[i];
            const winding = consumee.windings[i];
            const index2 = consumer.rings.indexOf(ring);
            if (index2 === -1) {
              consumer.rings.push(ring);
              consumer.windings.push(winding);
            } else consumer.windings[index2] += winding;
          }
          consumee.rings = null;
          consumee.windings = null;
          consumee.consumedBy = consumer;
          consumee.leftSE.consumedBy = consumer.leftSE;
          consumee.rightSE.consumedBy = consumer.rightSE;
        }
        /* The first segment previous segment chain that is in the result */
        prevInResult() {
          if (this._prevInResult !== void 0) return this._prevInResult;
          if (!this.prev) this._prevInResult = null;
          else if (this.prev.isInResult()) this._prevInResult = this.prev;
          else this._prevInResult = this.prev.prevInResult();
          return this._prevInResult;
        }
        beforeState() {
          if (this._beforeState !== void 0) return this._beforeState;
          if (!this.prev) this._beforeState = {
            rings: [],
            windings: [],
            multiPolys: []
          };
          else {
            const seg = this.prev.consumedBy || this.prev;
            this._beforeState = seg.afterState();
          }
          return this._beforeState;
        }
        afterState() {
          if (this._afterState !== void 0) return this._afterState;
          const beforeState = this.beforeState();
          this._afterState = {
            rings: beforeState.rings.slice(0),
            windings: beforeState.windings.slice(0),
            multiPolys: []
          };
          const ringsAfter = this._afterState.rings;
          const windingsAfter = this._afterState.windings;
          const mpsAfter = this._afterState.multiPolys;
          for (let i = 0, iMax = this.rings.length; i < iMax; i++) {
            const ring = this.rings[i];
            const winding = this.windings[i];
            const index2 = ringsAfter.indexOf(ring);
            if (index2 === -1) {
              ringsAfter.push(ring);
              windingsAfter.push(winding);
            } else windingsAfter[index2] += winding;
          }
          const polysAfter = [];
          const polysExclude = [];
          for (let i = 0, iMax = ringsAfter.length; i < iMax; i++) {
            if (windingsAfter[i] === 0) continue;
            const ring = ringsAfter[i];
            const poly = ring.poly;
            if (polysExclude.indexOf(poly) !== -1) continue;
            if (ring.isExterior) polysAfter.push(poly);
            else {
              if (polysExclude.indexOf(poly) === -1) polysExclude.push(poly);
              const index2 = polysAfter.indexOf(ring.poly);
              if (index2 !== -1) polysAfter.splice(index2, 1);
            }
          }
          for (let i = 0, iMax = polysAfter.length; i < iMax; i++) {
            const mp = polysAfter[i].multiPoly;
            if (mpsAfter.indexOf(mp) === -1) mpsAfter.push(mp);
          }
          return this._afterState;
        }
        /* Is this segment part of the final result? */
        isInResult() {
          if (this.consumedBy) return false;
          if (this._isInResult !== void 0) return this._isInResult;
          const mpsBefore = this.beforeState().multiPolys;
          const mpsAfter = this.afterState().multiPolys;
          switch (operation.type) {
            case "union": {
              const noBefores = mpsBefore.length === 0;
              const noAfters = mpsAfter.length === 0;
              this._isInResult = noBefores !== noAfters;
              break;
            }
            case "intersection": {
              let least;
              let most;
              if (mpsBefore.length < mpsAfter.length) {
                least = mpsBefore.length;
                most = mpsAfter.length;
              } else {
                least = mpsAfter.length;
                most = mpsBefore.length;
              }
              this._isInResult = most === operation.numMultiPolys && least < most;
              break;
            }
            case "xor": {
              const diff = Math.abs(mpsBefore.length - mpsAfter.length);
              this._isInResult = diff % 2 === 1;
              break;
            }
            case "difference": {
              const isJustSubject = (mps) => mps.length === 1 && mps[0].isSubject;
              this._isInResult = isJustSubject(mpsBefore) !== isJustSubject(mpsAfter);
              break;
            }
            default:
              throw new Error(\`Unrecognized operation type found \${operation.type}\`);
          }
          return this._isInResult;
        }
      }
      class RingIn {
        constructor(geomRing, poly, isExterior) {
          if (!Array.isArray(geomRing) || geomRing.length === 0) {
            throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
          }
          this.poly = poly;
          this.isExterior = isExterior;
          this.segments = [];
          if (typeof geomRing[0][0] !== "number" || typeof geomRing[0][1] !== "number") {
            throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
          }
          const firstPoint = rounder.round(geomRing[0][0], geomRing[0][1]);
          this.bbox = {
            ll: {
              x: firstPoint.x,
              y: firstPoint.y
            },
            ur: {
              x: firstPoint.x,
              y: firstPoint.y
            }
          };
          let prevPoint = firstPoint;
          for (let i = 1, iMax = geomRing.length; i < iMax; i++) {
            if (typeof geomRing[i][0] !== "number" || typeof geomRing[i][1] !== "number") {
              throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
            }
            let point = rounder.round(geomRing[i][0], geomRing[i][1]);
            if (point.x === prevPoint.x && point.y === prevPoint.y) continue;
            this.segments.push(Segment.fromRing(prevPoint, point, this));
            if (point.x < this.bbox.ll.x) this.bbox.ll.x = point.x;
            if (point.y < this.bbox.ll.y) this.bbox.ll.y = point.y;
            if (point.x > this.bbox.ur.x) this.bbox.ur.x = point.x;
            if (point.y > this.bbox.ur.y) this.bbox.ur.y = point.y;
            prevPoint = point;
          }
          if (firstPoint.x !== prevPoint.x || firstPoint.y !== prevPoint.y) {
            this.segments.push(Segment.fromRing(prevPoint, firstPoint, this));
          }
        }
        getSweepEvents() {
          const sweepEvents = [];
          for (let i = 0, iMax = this.segments.length; i < iMax; i++) {
            const segment = this.segments[i];
            sweepEvents.push(segment.leftSE);
            sweepEvents.push(segment.rightSE);
          }
          return sweepEvents;
        }
      }
      class PolyIn {
        constructor(geomPoly, multiPoly) {
          if (!Array.isArray(geomPoly)) {
            throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
          }
          this.exteriorRing = new RingIn(geomPoly[0], this, true);
          this.bbox = {
            ll: {
              x: this.exteriorRing.bbox.ll.x,
              y: this.exteriorRing.bbox.ll.y
            },
            ur: {
              x: this.exteriorRing.bbox.ur.x,
              y: this.exteriorRing.bbox.ur.y
            }
          };
          this.interiorRings = [];
          for (let i = 1, iMax = geomPoly.length; i < iMax; i++) {
            const ring = new RingIn(geomPoly[i], this, false);
            if (ring.bbox.ll.x < this.bbox.ll.x) this.bbox.ll.x = ring.bbox.ll.x;
            if (ring.bbox.ll.y < this.bbox.ll.y) this.bbox.ll.y = ring.bbox.ll.y;
            if (ring.bbox.ur.x > this.bbox.ur.x) this.bbox.ur.x = ring.bbox.ur.x;
            if (ring.bbox.ur.y > this.bbox.ur.y) this.bbox.ur.y = ring.bbox.ur.y;
            this.interiorRings.push(ring);
          }
          this.multiPoly = multiPoly;
        }
        getSweepEvents() {
          const sweepEvents = this.exteriorRing.getSweepEvents();
          for (let i = 0, iMax = this.interiorRings.length; i < iMax; i++) {
            const ringSweepEvents = this.interiorRings[i].getSweepEvents();
            for (let j = 0, jMax = ringSweepEvents.length; j < jMax; j++) {
              sweepEvents.push(ringSweepEvents[j]);
            }
          }
          return sweepEvents;
        }
      }
      class MultiPolyIn {
        constructor(geom, isSubject) {
          if (!Array.isArray(geom)) {
            throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
          }
          try {
            if (typeof geom[0][0][0] === "number") geom = [geom];
          } catch (ex) {
          }
          this.polys = [];
          this.bbox = {
            ll: {
              x: Number.POSITIVE_INFINITY,
              y: Number.POSITIVE_INFINITY
            },
            ur: {
              x: Number.NEGATIVE_INFINITY,
              y: Number.NEGATIVE_INFINITY
            }
          };
          for (let i = 0, iMax = geom.length; i < iMax; i++) {
            const poly = new PolyIn(geom[i], this);
            if (poly.bbox.ll.x < this.bbox.ll.x) this.bbox.ll.x = poly.bbox.ll.x;
            if (poly.bbox.ll.y < this.bbox.ll.y) this.bbox.ll.y = poly.bbox.ll.y;
            if (poly.bbox.ur.x > this.bbox.ur.x) this.bbox.ur.x = poly.bbox.ur.x;
            if (poly.bbox.ur.y > this.bbox.ur.y) this.bbox.ur.y = poly.bbox.ur.y;
            this.polys.push(poly);
          }
          this.isSubject = isSubject;
        }
        getSweepEvents() {
          const sweepEvents = [];
          for (let i = 0, iMax = this.polys.length; i < iMax; i++) {
            const polySweepEvents = this.polys[i].getSweepEvents();
            for (let j = 0, jMax = polySweepEvents.length; j < jMax; j++) {
              sweepEvents.push(polySweepEvents[j]);
            }
          }
          return sweepEvents;
        }
      }
      class RingOut {
        /* Given the segments from the sweep line pass, compute & return a series
         * of closed rings from all the segments marked to be part of the result */
        static factory(allSegments) {
          const ringsOut = [];
          for (let i = 0, iMax = allSegments.length; i < iMax; i++) {
            const segment = allSegments[i];
            if (!segment.isInResult() || segment.ringOut) continue;
            let prevEvent = null;
            let event = segment.leftSE;
            let nextEvent = segment.rightSE;
            const events = [event];
            const startingPoint = event.point;
            const intersectionLEs = [];
            while (true) {
              prevEvent = event;
              event = nextEvent;
              events.push(event);
              if (event.point === startingPoint) break;
              while (true) {
                const availableLEs = event.getAvailableLinkedEvents();
                if (availableLEs.length === 0) {
                  const firstPt = events[0].point;
                  const lastPt = events[events.length - 1].point;
                  throw new Error(\`Unable to complete output ring starting at [\${firstPt.x}, \${firstPt.y}]. Last matching segment found ends at [\${lastPt.x}, \${lastPt.y}].\`);
                }
                if (availableLEs.length === 1) {
                  nextEvent = availableLEs[0].otherSE;
                  break;
                }
                let indexLE = null;
                for (let j = 0, jMax = intersectionLEs.length; j < jMax; j++) {
                  if (intersectionLEs[j].point === event.point) {
                    indexLE = j;
                    break;
                  }
                }
                if (indexLE !== null) {
                  const intersectionLE = intersectionLEs.splice(indexLE)[0];
                  const ringEvents = events.splice(intersectionLE.index);
                  ringEvents.unshift(ringEvents[0].otherSE);
                  ringsOut.push(new RingOut(ringEvents.reverse()));
                  continue;
                }
                intersectionLEs.push({
                  index: events.length,
                  point: event.point
                });
                const comparator = event.getLeftmostComparator(prevEvent);
                nextEvent = availableLEs.sort(comparator)[0].otherSE;
                break;
              }
            }
            ringsOut.push(new RingOut(events));
          }
          return ringsOut;
        }
        constructor(events) {
          this.events = events;
          for (let i = 0, iMax = events.length; i < iMax; i++) {
            events[i].segment.ringOut = this;
          }
          this.poly = null;
        }
        getGeom() {
          let prevPt = this.events[0].point;
          const points = [prevPt];
          for (let i = 1, iMax = this.events.length - 1; i < iMax; i++) {
            const pt2 = this.events[i].point;
            const nextPt2 = this.events[i + 1].point;
            if (compareVectorAngles(pt2, prevPt, nextPt2) === 0) continue;
            points.push(pt2);
            prevPt = pt2;
          }
          if (points.length === 1) return null;
          const pt = points[0];
          const nextPt = points[1];
          if (compareVectorAngles(pt, prevPt, nextPt) === 0) points.shift();
          points.push(points[0]);
          const step = this.isExteriorRing() ? 1 : -1;
          const iStart = this.isExteriorRing() ? 0 : points.length - 1;
          const iEnd = this.isExteriorRing() ? points.length : -1;
          const orderedPoints = [];
          for (let i = iStart; i != iEnd; i += step) orderedPoints.push([points[i].x, points[i].y]);
          return orderedPoints;
        }
        isExteriorRing() {
          if (this._isExteriorRing === void 0) {
            const enclosing = this.enclosingRing();
            this._isExteriorRing = enclosing ? !enclosing.isExteriorRing() : true;
          }
          return this._isExteriorRing;
        }
        enclosingRing() {
          if (this._enclosingRing === void 0) {
            this._enclosingRing = this._calcEnclosingRing();
          }
          return this._enclosingRing;
        }
        /* Returns the ring that encloses this one, if any */
        _calcEnclosingRing() {
          let leftMostEvt = this.events[0];
          for (let i = 1, iMax = this.events.length; i < iMax; i++) {
            const evt = this.events[i];
            if (SweepEvent.compare(leftMostEvt, evt) > 0) leftMostEvt = evt;
          }
          let prevSeg = leftMostEvt.segment.prevInResult();
          let prevPrevSeg = prevSeg ? prevSeg.prevInResult() : null;
          while (true) {
            if (!prevSeg) return null;
            if (!prevPrevSeg) return prevSeg.ringOut;
            if (prevPrevSeg.ringOut !== prevSeg.ringOut) {
              if (prevPrevSeg.ringOut.enclosingRing() !== prevSeg.ringOut) {
                return prevSeg.ringOut;
              } else return prevSeg.ringOut.enclosingRing();
            }
            prevSeg = prevPrevSeg.prevInResult();
            prevPrevSeg = prevSeg ? prevSeg.prevInResult() : null;
          }
        }
      }
      class PolyOut {
        constructor(exteriorRing) {
          this.exteriorRing = exteriorRing;
          exteriorRing.poly = this;
          this.interiorRings = [];
        }
        addInterior(ring) {
          this.interiorRings.push(ring);
          ring.poly = this;
        }
        getGeom() {
          const geom = [this.exteriorRing.getGeom()];
          if (geom[0] === null) return null;
          for (let i = 0, iMax = this.interiorRings.length; i < iMax; i++) {
            const ringGeom = this.interiorRings[i].getGeom();
            if (ringGeom === null) continue;
            geom.push(ringGeom);
          }
          return geom;
        }
      }
      class MultiPolyOut {
        constructor(rings) {
          this.rings = rings;
          this.polys = this._composePolys(rings);
        }
        getGeom() {
          const geom = [];
          for (let i = 0, iMax = this.polys.length; i < iMax; i++) {
            const polyGeom = this.polys[i].getGeom();
            if (polyGeom === null) continue;
            geom.push(polyGeom);
          }
          return geom;
        }
        _composePolys(rings) {
          const polys = [];
          for (let i = 0, iMax = rings.length; i < iMax; i++) {
            const ring = rings[i];
            if (ring.poly) continue;
            if (ring.isExteriorRing()) polys.push(new PolyOut(ring));
            else {
              const enclosingRing = ring.enclosingRing();
              if (!enclosingRing.poly) polys.push(new PolyOut(enclosingRing));
              enclosingRing.poly.addInterior(ring);
            }
          }
          return polys;
        }
      }
      class SweepLine {
        constructor(queue) {
          let comparator = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Segment.compare;
          this.queue = queue;
          this.tree = new Tree(comparator);
          this.segments = [];
        }
        process(event) {
          const segment = event.segment;
          const newEvents = [];
          if (event.consumedBy) {
            if (event.isLeft) this.queue.remove(event.otherSE);
            else this.tree.remove(segment);
            return newEvents;
          }
          const node = event.isLeft ? this.tree.add(segment) : this.tree.find(segment);
          if (!node) throw new Error(\`Unable to find segment #\${segment.id} [\${segment.leftSE.point.x}, \${segment.leftSE.point.y}] -> [\${segment.rightSE.point.x}, \${segment.rightSE.point.y}] in SweepLine tree.\`);
          let prevNode = node;
          let nextNode = node;
          let prevSeg = void 0;
          let nextSeg = void 0;
          while (prevSeg === void 0) {
            prevNode = this.tree.prev(prevNode);
            if (prevNode === null) prevSeg = null;
            else if (prevNode.key.consumedBy === void 0) prevSeg = prevNode.key;
          }
          while (nextSeg === void 0) {
            nextNode = this.tree.next(nextNode);
            if (nextNode === null) nextSeg = null;
            else if (nextNode.key.consumedBy === void 0) nextSeg = nextNode.key;
          }
          if (event.isLeft) {
            let prevMySplitter = null;
            if (prevSeg) {
              const prevInter = prevSeg.getIntersection(segment);
              if (prevInter !== null) {
                if (!segment.isAnEndpoint(prevInter)) prevMySplitter = prevInter;
                if (!prevSeg.isAnEndpoint(prevInter)) {
                  const newEventsFromSplit = this._splitSafely(prevSeg, prevInter);
                  for (let i = 0, iMax = newEventsFromSplit.length; i < iMax; i++) {
                    newEvents.push(newEventsFromSplit[i]);
                  }
                }
              }
            }
            let nextMySplitter = null;
            if (nextSeg) {
              const nextInter = nextSeg.getIntersection(segment);
              if (nextInter !== null) {
                if (!segment.isAnEndpoint(nextInter)) nextMySplitter = nextInter;
                if (!nextSeg.isAnEndpoint(nextInter)) {
                  const newEventsFromSplit = this._splitSafely(nextSeg, nextInter);
                  for (let i = 0, iMax = newEventsFromSplit.length; i < iMax; i++) {
                    newEvents.push(newEventsFromSplit[i]);
                  }
                }
              }
            }
            if (prevMySplitter !== null || nextMySplitter !== null) {
              let mySplitter = null;
              if (prevMySplitter === null) mySplitter = nextMySplitter;
              else if (nextMySplitter === null) mySplitter = prevMySplitter;
              else {
                const cmpSplitters = SweepEvent.comparePoints(prevMySplitter, nextMySplitter);
                mySplitter = cmpSplitters <= 0 ? prevMySplitter : nextMySplitter;
              }
              this.queue.remove(segment.rightSE);
              newEvents.push(segment.rightSE);
              const newEventsFromSplit = segment.split(mySplitter);
              for (let i = 0, iMax = newEventsFromSplit.length; i < iMax; i++) {
                newEvents.push(newEventsFromSplit[i]);
              }
            }
            if (newEvents.length > 0) {
              this.tree.remove(segment);
              newEvents.push(event);
            } else {
              this.segments.push(segment);
              segment.prev = prevSeg;
            }
          } else {
            if (prevSeg && nextSeg) {
              const inter = prevSeg.getIntersection(nextSeg);
              if (inter !== null) {
                if (!prevSeg.isAnEndpoint(inter)) {
                  const newEventsFromSplit = this._splitSafely(prevSeg, inter);
                  for (let i = 0, iMax = newEventsFromSplit.length; i < iMax; i++) {
                    newEvents.push(newEventsFromSplit[i]);
                  }
                }
                if (!nextSeg.isAnEndpoint(inter)) {
                  const newEventsFromSplit = this._splitSafely(nextSeg, inter);
                  for (let i = 0, iMax = newEventsFromSplit.length; i < iMax; i++) {
                    newEvents.push(newEventsFromSplit[i]);
                  }
                }
              }
            }
            this.tree.remove(segment);
          }
          return newEvents;
        }
        /* Safely split a segment that is currently in the datastructures
         * IE - a segment other than the one that is currently being processed. */
        _splitSafely(seg, pt) {
          this.tree.remove(seg);
          const rightSE = seg.rightSE;
          this.queue.remove(rightSE);
          const newEvents = seg.split(pt);
          newEvents.push(rightSE);
          if (seg.consumedBy === void 0) this.tree.add(seg);
          return newEvents;
        }
      }
      const POLYGON_CLIPPING_MAX_QUEUE_SIZE = typeof process !== "undefined" && process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE || 1e6;
      const POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS = typeof process !== "undefined" && process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS || 1e6;
      class Operation {
        run(type, geom, moreGeoms) {
          operation.type = type;
          rounder.reset();
          const multipolys = [new MultiPolyIn(geom, true)];
          for (let i = 0, iMax = moreGeoms.length; i < iMax; i++) {
            multipolys.push(new MultiPolyIn(moreGeoms[i], false));
          }
          operation.numMultiPolys = multipolys.length;
          if (operation.type === "difference") {
            const subject = multipolys[0];
            let i = 1;
            while (i < multipolys.length) {
              if (getBboxOverlap(multipolys[i].bbox, subject.bbox) !== null) i++;
              else multipolys.splice(i, 1);
            }
          }
          if (operation.type === "intersection") {
            for (let i = 0, iMax = multipolys.length; i < iMax; i++) {
              const mpA = multipolys[i];
              for (let j = i + 1, jMax = multipolys.length; j < jMax; j++) {
                if (getBboxOverlap(mpA.bbox, multipolys[j].bbox) === null) return [];
              }
            }
          }
          const queue = new Tree(SweepEvent.compare);
          for (let i = 0, iMax = multipolys.length; i < iMax; i++) {
            const sweepEvents = multipolys[i].getSweepEvents();
            for (let j = 0, jMax = sweepEvents.length; j < jMax; j++) {
              queue.insert(sweepEvents[j]);
              if (queue.size > POLYGON_CLIPPING_MAX_QUEUE_SIZE) {
                throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).");
              }
            }
          }
          const sweepLine = new SweepLine(queue);
          let prevQueueSize = queue.size;
          let node = queue.pop();
          while (node) {
            const evt = node.key;
            if (queue.size === prevQueueSize) {
              const seg = evt.segment;
              throw new Error(\`Unable to pop() \${evt.isLeft ? "left" : "right"} SweepEvent [\${evt.point.x}, \${evt.point.y}] from segment #\${seg.id} [\${seg.leftSE.point.x}, \${seg.leftSE.point.y}] -> [\${seg.rightSE.point.x}, \${seg.rightSE.point.y}] from queue.\`);
            }
            if (queue.size > POLYGON_CLIPPING_MAX_QUEUE_SIZE) {
              throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");
            }
            if (sweepLine.segments.length > POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS) {
              throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");
            }
            const newEvents = sweepLine.process(evt);
            for (let i = 0, iMax = newEvents.length; i < iMax; i++) {
              const evt2 = newEvents[i];
              if (evt2.consumedBy === void 0) queue.insert(evt2);
            }
            prevQueueSize = queue.size;
            node = queue.pop();
          }
          rounder.reset();
          const ringsOut = RingOut.factory(sweepLine.segments);
          const result = new MultiPolyOut(ringsOut);
          return result.getGeom();
        }
      }
      const operation = new Operation();
      const union = function(geom) {
        for (var _len = arguments.length, moreGeoms = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
          moreGeoms[_key - 1] = arguments[_key];
        }
        return operation.run("union", geom, moreGeoms);
      };
      const intersection = function(geom) {
        for (var _len2 = arguments.length, moreGeoms = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
          moreGeoms[_key2 - 1] = arguments[_key2];
        }
        return operation.run("intersection", geom, moreGeoms);
      };
      const xor = function(geom) {
        for (var _len3 = arguments.length, moreGeoms = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) {
          moreGeoms[_key3 - 1] = arguments[_key3];
        }
        return operation.run("xor", geom, moreGeoms);
      };
      const difference = function(subjectGeom) {
        for (var _len4 = arguments.length, clippingGeoms = new Array(_len4 > 1 ? _len4 - 1 : 0), _key4 = 1; _key4 < _len4; _key4++) {
          clippingGeoms[_key4 - 1] = arguments[_key4];
        }
        return operation.run("difference", subjectGeom, clippingGeoms);
      };
      var index = {
        union,
        intersection,
        xor,
        difference
      };
      return index;
    }));
  }
});

// viewer/main.ts
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// node_modules/earcut/src/earcut.js
var steiners = /* @__PURE__ */ new Set();
var splitStack = [];
var filteredOut = false;
var ringsArea = 0;
var earsArea = 0;
function earcut(data, holeIndices, dim = 2) {
  const hasHoles = holeIndices && holeIndices.length;
  const outerLen = hasHoles ? holeIndices[0] * dim : data.length;
  if (steiners.size) steiners.clear();
  ringsArea = earsArea = 0;
  let outerNode = linkedList(data, 0, outerLen, dim, true);
  const triangles = [];
  if (!outerNode || outerNode.next === outerNode.prev) return triangles;
  let minX = 0, minY = 0, invSize = 0;
  if (hasHoles) outerNode = eliminateHoles(data, holeIndices, outerNode, dim);
  if (data.length > 80 * dim) {
    minX = data[0];
    minY = data[1];
    let maxX = minX;
    let maxY = minY;
    for (let i = dim; i < outerLen; i += dim) {
      const x = data[i];
      const y = data[i + 1];
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
    invSize = Math.max(maxX - minX, maxY - minY);
    invSize = invSize !== 0 ? 32767 / invSize : 0;
  }
  earcutLinked(outerNode, triangles, minX, minY, invSize);
  while (splitStack.length) earcutLinked(
    /** @type {Node} */
    splitStack.pop(),
    triangles,
    minX,
    minY,
    invSize
  );
  return triangles;
}
function linkedList(data, start, end, dim, clockwise) {
  let last2 = null;
  const sum = signedArea(data, start, end, dim);
  ringsArea += clockwise ? Math.abs(sum) : -Math.abs(sum);
  if (clockwise === sum > 0) {
    for (let i = start; i < end; i += dim) last2 = insertNode(i / dim | 0, data[i], data[i + 1], last2);
  } else {
    for (let i = end - dim; i >= start; i -= dim) last2 = insertNode(i / dim | 0, data[i], data[i + 1], last2);
  }
  if (last2 && equals(last2, last2.next)) {
    removeNode(last2);
    last2 = last2.next;
  }
  return last2;
}
function filterPoints(start, end = start) {
  const full = end === start;
  let p = start, again;
  do {
    again = false;
    if (p !== p.next && (steiners.size === 0 || !steiners.has(p)) && (equals(p, p.next) || area(p.prev, p, p.next) === 0)) {
      if (full || p === end) end = p.prev;
      filteredOut = true;
      removeNode(p);
      p = p.prev;
      again = true;
    } else if (full || p !== end) {
      p = p.next;
      again = !full;
    }
  } while (again || p !== end);
  return end;
}
function earcutLinked(ear, triangles, minX, minY, invSize) {
  if (invSize) indexCurve(ear, minX, minY, invSize);
  let stop = ear, cured = false, convex = invSize ? isConvex(ear) : false;
  let sum = 0;
  while (ear.prev !== ear.next) {
    const prev = ear.prev;
    const next = ear.next;
    const earArea = area(prev, ear, next);
    if (earArea < 0 && (convex || (invSize ? isEarHashed(ear, minX, minY, invSize) : isEar(ear)))) {
      triangles.push(prev.i, ear.i, next.i);
      sum -= earArea;
      removeNode(ear);
      ear = next;
      stop = next;
      continue;
    }
    convex = false;
    ear = next;
    if (ear === stop) {
      filteredOut = false;
      ear = filterPoints(ear);
      if (filteredOut) {
        stop = ear;
        continue;
      }
      if (!cured) {
        ear = cureLocalIntersections(ear, triangles);
        stop = ear;
        cured = true;
        continue;
      }
      splitEarcut(ear);
      break;
    }
  }
  earsArea += sum;
}
function isConvex(start) {
  let p = start;
  do {
    if (area(p.prev, p, p.next) >= 0) return false;
    p = p.next;
  } while (p !== start);
  return true;
}
function isEar(ear) {
  const a = ear.prev, b = ear, c = ear.next, ax = a.x, bx = b.x, cx = c.x, ay = a.y, by = b.y, cy = c.y, x0 = Math.min(ax, bx, cx), y0 = Math.min(ay, by, cy), x1 = Math.max(ax, bx, cx), y1 = Math.max(ay, by, cy);
  let p = c.next;
  while (p !== a) {
    if (p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1 && !(ax === p.x && ay === p.y) && pointInTriangle(ax, ay, bx, by, cx, cy, p.x, p.y) && area(p.prev, p, p.next) >= 0) return false;
    p = p.next;
  }
  return true;
}
function isEarHashed(ear, minX, minY, invSize) {
  const a = ear.prev, b = ear, c = ear.next, ax = a.x, bx = b.x, cx = c.x, ay = a.y, by = b.y, cy = c.y, x0 = Math.min(ax, bx, cx), y0 = Math.min(ay, by, cy), x1 = Math.max(ax, bx, cx), y1 = Math.max(ay, by, cy), minZ = zOrder(x0, y0, minX, minY, invSize), maxZ = zOrder(x1, y1, minX, minY, invSize);
  let p = ear.prevZ;
  while (p && p.z >= minZ) {
    if (p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1 && p !== c && !(ax === p.x && ay === p.y) && pointInTriangle(ax, ay, bx, by, cx, cy, p.x, p.y) && area(p.prev, p, p.next) >= 0) return false;
    p = p.prevZ;
  }
  let n = ear.nextZ;
  while (n && n.z <= maxZ) {
    if (n.x >= x0 && n.x <= x1 && n.y >= y0 && n.y <= y1 && n !== c && !(ax === n.x && ay === n.y) && pointInTriangle(ax, ay, bx, by, cx, cy, n.x, n.y) && area(n.prev, n, n.next) >= 0) return false;
    n = n.nextZ;
  }
  return true;
}
function cureLocalIntersections(start, triangles) {
  let p = start;
  let cured = false;
  do {
    const a = p.prev, b = p.next.next;
    if (intersects(a, p, p.next, b, false) && locallyInside(a, b) && locallyInside(b, a)) {
      triangles.push(a.i, p.i, b.i);
      earsArea += Math.abs(area(a, p, b));
      removeNode(p);
      removeNode(p.next);
      p = start = b;
      cured = true;
    }
    p = p.next;
  } while (p !== start);
  return cured ? filterPoints(p) : p;
}
function splitEarcut(start) {
  let a = start;
  do {
    let b = a.next.next;
    while (b !== a.prev) {
      if (a.i !== b.i && isValidDiagonal(a, b)) {
        let c = splitPolygon(a, b);
        a = filterPoints(a, a.next);
        c = filterPoints(c, c.next);
        splitStack.push(c, a);
        return;
      }
      b = b.next;
    }
    a = a.next;
  } while (a !== start);
}
var indexActive = false;
function eliminateHoles(data, holeIndices, outerNode, dim) {
  const queue = [];
  for (let i = 0, len = holeIndices.length; i < len; i++) {
    const start = holeIndices[i] * dim;
    const end = i < len - 1 ? holeIndices[i + 1] * dim : data.length;
    const list2 = (
      /** @type {Node} */
      linkedList(data, start, end, dim, false)
    );
    if (list2 === list2.next) steiners.add(list2);
    queue.push(getLeftmost(list2));
  }
  queue.sort(compareXYSlope);
  buildBlockIndex(data.length / dim, holeIndices.length);
  indexSegment(outerNode, outerNode);
  indexActive = true;
  for (let i = 0; i < queue.length; i++) {
    outerNode = eliminateHole(queue[i], outerNode);
  }
  indexActive = false;
  return filterPoints(outerNode);
}
function compareXYSlope(a, b) {
  return a.x - b.x || a.y - b.y || (a.next.y - a.y) / (a.next.x - a.x) - (b.next.y - b.y) / (b.next.x - b.x);
}
function eliminateHole(hole, outerNode) {
  const bridge = findHoleBridge(hole, outerNode);
  if (!bridge) {
    return outerNode;
  }
  const bridgeReverse = splitPolygon(bridge, hole);
  const bridge2 = bridgeReverse.next;
  indexSegment(bridge, bridge2.next);
  filterPoints(bridgeReverse.prev, bridgeReverse);
  const a = bridge.prev;
  if (area(a, bridge, hole) === 0 && (a.x - bridge.x) * (hole.x - bridge.x) + (a.y - bridge.y) * (hole.y - bridge.y) < 0) return bridge;
  return filterPoints(bridge, bridge.next);
}
var K = 16;
var blockBBox = new Float64Array(0);
var numBlocks = 0;
var blockHead = [];
var blockStop = [];
function buildBlockIndex(maxNodes, numHoles) {
  const maxBlocks = Math.ceil((maxNodes + 2 * numHoles) / K) + numHoles + 2;
  if (blockBBox.length < maxBlocks * 4) blockBBox = new Float64Array(maxBlocks * 4);
  numBlocks = 0;
}
function indexSegment(head, stop) {
  let p = head;
  do {
    const b = numBlocks++;
    blockHead[b] = p;
    let minX = p.x, minY = p.y, maxX = p.x, maxY = p.y;
    let k = 0;
    do {
      const c = p.next;
      p.z = b;
      if (c.x < minX) minX = c.x;
      if (c.x > maxX) maxX = c.x;
      if (c.y < minY) minY = c.y;
      if (c.y > maxY) maxY = c.y;
      p = c;
    } while (++k < K && p !== stop);
    blockStop[b] = p;
    const g = b * 4;
    blockBBox[g] = minX;
    blockBBox[g + 1] = minY;
    blockBBox[g + 2] = maxX;
    blockBBox[g + 3] = maxY;
  } while (p !== stop);
}
function growBlock(head, tail) {
  const g = head.z * 4;
  if (tail.x < blockBBox[g]) blockBBox[g] = tail.x;
  if (tail.y < blockBBox[g + 1]) blockBBox[g + 1] = tail.y;
  if (tail.x > blockBBox[g + 2]) blockBBox[g + 2] = tail.x;
  if (tail.y > blockBBox[g + 3]) blockBBox[g + 3] = tail.y;
}
function liveBlockStop(b) {
  let stop = blockStop[b];
  while (stop.prev.next !== stop) stop = stop.next;
  blockStop[b] = stop;
  return stop;
}
function liveBlockHead(b) {
  let head = blockHead[b];
  while (head.prev.next !== head) head = head.next;
  blockHead[b] = head;
  return head;
}
function findHoleBridge(hole, outerNode) {
  let p = outerNode;
  const hx = hole.x;
  const hy = hole.y;
  let qx = -Infinity;
  let m;
  if (equals(hole, p)) return p;
  for (let b = 0, g = 0; b < numBlocks; b++, g += 4) {
    if (hy < blockBBox[g + 1] || hy > blockBBox[g + 3] || blockBBox[g] > hx || blockBBox[g + 2] <= qx) continue;
    const stop = liveBlockStop(b);
    p = liveBlockHead(b);
    do {
      if (equals(hole, p.next)) return p.next;
      else if (hy <= p.y && hy >= p.next.y && p.next.y !== p.y) {
        const x = p.x + (hy - p.y) * (p.next.x - p.x) / (p.next.y - p.y);
        if (x <= hx && x > qx) {
          qx = x;
          m = p.x < p.next.x ? p : p.next;
          if (x === hx) return m;
        }
      }
      p = p.next;
    } while (p !== stop);
  }
  if (!m) return null;
  const mx = m.x;
  const my = m.y;
  const tminY = Math.min(hy, my);
  const tmaxY = Math.max(hy, my);
  let tanMin = Infinity;
  for (let b = 0, g = 0; b < numBlocks; b++, g += 4) {
    if (blockBBox[g + 2] < mx || blockBBox[g] > hx || blockBBox[g + 3] < tminY || blockBBox[g + 1] > tmaxY) continue;
    const stop = liveBlockStop(b);
    p = liveBlockHead(b);
    do {
      if (hx >= p.x && p.x >= mx && hx !== p.x && pointInTriangle(hy < my ? hx : qx, hy, mx, my, hy < my ? qx : hx, hy, p.x, p.y)) {
        const tan = Math.abs(hy - p.y) / (hx - p.x);
        if ((locallyInside(p, hole) || p.y === hy && p.next.y === hy && p.next.x > hx) && (tan < tanMin || tan === tanMin && (p.x > m.x || p.x === m.x && sectorContainsSector(m, p)))) {
          m = p;
          tanMin = tan;
        }
      }
      p = p.next;
    } while (p !== stop);
  }
  return m;
}
function sectorContainsSector(m, p) {
  return area(m.prev, m, p.prev) < 0 && area(p.next, m, m.next) < 0;
}
var sortArr = [];
var sortBuf = [];
var zArr = new Uint32Array(0);
var zBuf = new Uint32Array(0);
var counts = new Uint32Array(256);
function indexCurve(start, minX, minY, invSize) {
  let p = start;
  let n = 0;
  do {
    p.z = zOrder(p.x, p.y, minX, minY, invSize);
    sortArr[n++] = p;
    p = p.next;
  } while (p !== start);
  sortNodes(n);
  let prev = null;
  for (let i = 0; i < n; i++) {
    const node = sortArr[i];
    node.prevZ = prev;
    if (prev) prev.nextZ = node;
    prev = node;
  }
  prev.nextZ = null;
  sortArr.fill(
    /** @type {Node} */
    /** @type {unknown} */
    null,
    0,
    n
  );
  sortBuf.fill(
    /** @type {Node} */
    /** @type {unknown} */
    null,
    0,
    n
  );
}
function sortNodes(n) {
  if (n <= 32) {
    for (let i = 1; i < n; i++) {
      const node = sortArr[i], z = node.z;
      let j = i - 1;
      while (j >= 0 && sortArr[j].z > z) {
        sortArr[j + 1] = sortArr[j];
        j--;
      }
      sortArr[j + 1] = node;
    }
    return;
  }
  if (zArr.length < n) {
    zArr = new Uint32Array(n);
    zBuf = new Uint32Array(n);
    sortBuf = new Array(n);
  }
  for (let i = 0; i < n; i++) zArr[i] = sortArr[i].z;
  radixPass(n, sortArr, zArr, sortBuf, zBuf, 0);
  radixPass(n, sortBuf, zBuf, sortArr, zArr, 8);
  radixPass(n, sortArr, zArr, sortBuf, zBuf, 16);
  radixPass(n, sortBuf, zBuf, sortArr, zArr, 24);
}
function radixPass(n, src, srcZ, dst, dstZ, shift) {
  counts.fill(0);
  for (let i = 0; i < n; i++) counts[srcZ[i] >>> shift & 255]++;
  let sum = 0;
  for (let b = 0; b < 256; b++) {
    const c = counts[b];
    counts[b] = sum;
    sum += c;
  }
  for (let i = 0; i < n; i++) {
    const z = srcZ[i];
    const pos = counts[z >>> shift & 255]++;
    dst[pos] = src[i];
    dstZ[pos] = z;
  }
}
function zOrder(x, y, minX, minY, invSize) {
  x = (x - minX) * invSize | 0;
  y = (y - minY) * invSize | 0;
  x = (x | x << 8) & 16711935;
  x = (x | x << 4) & 252645135;
  x = (x | x << 2) & 858993459;
  x = (x | x << 1) & 1431655765;
  y = (y | y << 8) & 16711935;
  y = (y | y << 4) & 252645135;
  y = (y | y << 2) & 858993459;
  y = (y | y << 1) & 1431655765;
  return x | y << 1;
}
function getLeftmost(start) {
  let p = start, leftmost = start;
  do {
    if (p.x < leftmost.x || p.x === leftmost.x && p.y < leftmost.y) leftmost = p;
    p = p.next;
  } while (p !== start);
  return leftmost;
}
function pointInTriangle(ax, ay, bx, by, cx, cy, px, py) {
  return (cx - px) * (ay - py) >= (ax - px) * (cy - py) && (ax - px) * (by - py) >= (bx - px) * (ay - py) && (bx - px) * (cy - py) >= (cx - px) * (by - py);
}
function isValidDiagonal(a, b) {
  const zeroLength = equals(a, b) && area(a.prev, a, a.next) > 0 && area(b.prev, b, b.next) > 0;
  return a.next.i !== b.i && (zeroLength || locallyInside(a, b) && locallyInside(b, a) && // // locally visible
  (area(a.prev, a, b.prev) !== 0 || area(a, b.prev, b) !== 0)) && // no opposite-facing sectors
  !intersectsPolygon(a, b) && (zeroLength || middleInside(a, b));
}
function area(p, q, r2) {
  return (q.y - p.y) * (r2.x - q.x) - (q.x - p.x) * (r2.y - q.y);
}
function equals(p1, p2) {
  return p1.x === p2.x && p1.y === p2.y;
}
function intersects(p1, q1, p2, q2, includeBoundary = true) {
  const o1 = area(p1, q1, p2);
  const o2 = area(p1, q1, q2);
  const o3 = area(p2, q2, p1);
  const o4 = area(p2, q2, q1);
  if ((o1 > 0 && o2 < 0 || o1 < 0 && o2 > 0) && (o3 > 0 && o4 < 0 || o3 < 0 && o4 > 0)) return true;
  if (!includeBoundary) return false;
  if (o1 === 0 && onSegment(p1, p2, q1)) return true;
  if (o2 === 0 && onSegment(p1, q2, q1)) return true;
  if (o3 === 0 && onSegment(p2, p1, q2)) return true;
  if (o4 === 0 && onSegment(p2, q1, q2)) return true;
  return false;
}
function onSegment(p, q, r2) {
  return q.x <= Math.max(p.x, r2.x) && q.x >= Math.min(p.x, r2.x) && q.y <= Math.max(p.y, r2.y) && q.y >= Math.min(p.y, r2.y);
}
function intersectsPolygon(a, b) {
  const minX = Math.min(a.x, b.x);
  const maxX = Math.max(a.x, b.x);
  const minY = Math.min(a.y, b.y);
  const maxY = Math.max(a.y, b.y);
  let p = a;
  do {
    const n = p.next;
    if (p.x > maxX && n.x > maxX || p.x < minX && n.x < minX || p.y > maxY && n.y > maxY || p.y < minY && n.y < minY) {
      p = n;
      continue;
    }
    if (p.i !== a.i && n.i !== a.i && p.i !== b.i && n.i !== b.i && intersects(p, n, a, b)) return true;
    p = n;
  } while (p !== a);
  return false;
}
function locallyInside(a, b) {
  return area(a.prev, a, a.next) < 0 ? area(a, b, a.next) >= 0 && area(a, a.prev, b) >= 0 : area(a, b, a.prev) < 0 || area(a, a.next, b) < 0;
}
function middleInside(a, b) {
  let p = a;
  let inside2 = false;
  const px = (a.x + b.x) / 2;
  const py = (a.y + b.y) / 2;
  do {
    const n = p.next;
    if (p.y > py !== n.y > py && px < (n.x - p.x) * (py - p.y) / (n.y - p.y) + p.x)
      inside2 = !inside2;
    p = n;
  } while (p !== a);
  return inside2;
}
function splitPolygon(a, b) {
  const a2 = createNode(a.i, a.x, a.y), b2 = createNode(b.i, b.x, b.y), an = a.next, bp = b.prev;
  a.next = b;
  b.prev = a;
  a2.next = an;
  an.prev = a2;
  b2.next = a2;
  a2.prev = b2;
  bp.next = b2;
  b2.prev = bp;
  return b2;
}
function insertNode(i, x, y, last2) {
  const p = createNode(i, x, y);
  if (!last2) {
    p.prev = p;
    p.next = p;
  } else {
    p.next = last2.next;
    p.prev = last2;
    last2.next.prev = p;
    last2.next = p;
  }
  return p;
}
function removeNode(p) {
  p.next.prev = p.prev;
  p.prev.next = p.next;
  if (p.prevZ) p.prevZ.nextZ = p.nextZ;
  if (p.nextZ) p.nextZ.prevZ = p.prevZ;
  if (indexActive) growBlock(p.prev, p.next);
}
function createNode(i, x, y) {
  return (
    /** @type {Node} */
    /** @type {unknown} */
    {
      i,
      // vertex index in coordinates array
      x,
      y,
      // vertex coordinates
      prev: null,
      // previous and next vertex nodes in a polygon ring
      next: null,
      z: 0,
      // z-order curve value; doubles as owning block in the hole-bridge index during eliminateHoles
      prevZ: null,
      // previous and next nodes in z-order
      nextZ: null
    }
  );
}
function signedArea(data, start, end, dim) {
  const y0 = data[start + 1];
  let sum = 0;
  for (let i = start, j = end - dim; i < end; i += dim) {
    sum += (data[j] - data[i]) * (data[i + 1] - y0 + (data[j + 1] - y0));
    j = i;
  }
  return sum;
}

// src/geometry/vec.ts
var EPS = 1e-6;
var sub2 = (a, b) => [a[0] - b[0], a[1] - b[1]];
var add2 = (a, b) => [a[0] + b[0], a[1] + b[1]];
var scale2 = (a, s) => [a[0] * s, a[1] * s];
var cross2 = (a, b) => a[0] * b[1] - a[1] * b[0];
var len2 = (a) => Math.hypot(a[0], a[1]);
var sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
var dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var len3 = (a) => Math.hypot(a[0], a[1], a[2]);
var norm3 = (a) => {
  const l = len3(a);
  return l < EPS ? [0, 0, 0] : [a[0] / l, a[1] / l, a[2] / l];
};
var IDENTITY = { r: [1, 0, 0, 0, 1, 0, 0, 0, 1], t: [0, 0, 0] };
function applyAffine(m, p) {
  const r2 = m.r;
  return [
    r2[0] * p[0] + r2[1] * p[1] + r2[2] * p[2] + m.t[0],
    r2[3] * p[0] + r2[4] * p[1] + r2[5] * p[2] + m.t[1],
    r2[6] * p[0] + r2[7] * p[1] + r2[8] * p[2] + m.t[2]
  ];
}
function applyRot(m, v) {
  const r2 = m.r;
  return [
    r2[0] * v[0] + r2[1] * v[1] + r2[2] * v[2],
    r2[3] * v[0] + r2[4] * v[1] + r2[5] * v[2],
    r2[6] * v[0] + r2[7] * v[1] + r2[8] * v[2]
  ];
}
function compose(a, b) {
  const A = a.r, B = b.r;
  const r2 = [
    A[0] * B[0] + A[1] * B[3] + A[2] * B[6],
    A[0] * B[1] + A[1] * B[4] + A[2] * B[7],
    A[0] * B[2] + A[1] * B[5] + A[2] * B[8],
    A[3] * B[0] + A[4] * B[3] + A[5] * B[6],
    A[3] * B[1] + A[4] * B[4] + A[5] * B[7],
    A[3] * B[2] + A[4] * B[5] + A[5] * B[8],
    A[6] * B[0] + A[7] * B[3] + A[8] * B[6],
    A[6] * B[1] + A[7] * B[4] + A[8] * B[7],
    A[6] * B[2] + A[7] * B[5] + A[8] * B[8]
  ];
  return { r: r2, t: applyAffine(a, b.t) };
}
function rotationAbout(p, u2, angle) {
  const [x, y, z] = norm3(u2);
  const c = Math.cos(angle), s = Math.sin(angle), C = 1 - c;
  const r2 = [
    c + x * x * C,
    x * y * C - z * s,
    x * z * C + y * s,
    y * x * C + z * s,
    c + y * y * C,
    y * z * C - x * s,
    z * x * C - y * s,
    z * y * C + x * s,
    c + z * z * C
  ];
  const rp = applyAffine({ r: r2, t: [0, 0, 0] }, p);
  return { r: r2, t: sub3(p, rp) };
}
function translation(t) {
  return { r: [1, 0, 0, 0, 1, 0, 0, 0, 1], t };
}
var to3 = (p, z = 0) => [p[0], p[1], z];

// src/fold.ts
var ASSEMBLED = { fold: () => 1, pose: () => 1 };
function topoOrder(p) {
  const byId = new Map(p.panels.map((x) => [x.id, x]));
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const visit = (panel, stack) => {
    if (seen.has(panel.id)) return;
    if (stack.has(panel.id)) throw new Error(\`Fold tree has a cycle at panel "\${panel.id}"\`);
    stack.add(panel.id);
    if (panel.parent) {
      const parent = byId.get(panel.parent);
      if (!parent) throw new Error(\`Panel "\${panel.id}" folds from unknown panel "\${panel.parent}"\`);
      visit(parent, stack);
    }
    seen.add(panel.id);
    out.push(panel);
  };
  for (const panel of p.panels) visit(panel, /* @__PURE__ */ new Set());
  return out;
}
function hingeRotation(panel, deg) {
  if (!panel.hinge || !deg) return IDENTITY;
  const { a, b } = panel.hinge;
  const c = panelCentroid(panel.outline);
  const side = cross2(sub2(b, a), sub2(c, a));
  const theta = -Math.sign(side) * deg * Math.PI / 180;
  return rotationAbout(to3(a), [b[0] - a[0], b[1] - a[1], 0], theta);
}
function panelCentroid(poly) {
  let x = 0, y = 0;
  for (const p of poly) {
    x += p[0];
    y += p[1];
  }
  return [x / poly.length, y / poly.length];
}
function posePiece(piece, s) {
  const pose2 = piece.pose;
  if (!pose2 || s <= 0) return IDENTITY;
  const tr = pose2.translate;
  if (pose2.approach) {
    const k = 0.6;
    const a = [tr[0] + pose2.approach[0], tr[1] + pose2.approach[1], tr[2] + pose2.approach[2]];
    if (s < k) {
      const q2 = smooth(s / k);
      const rot3 = rotationAbout(pose2.pivot, pose2.axis, q2 * pose2.angle * Math.PI / 180);
      const lift2 = (pose2.lift ?? 0) * Math.sin(Math.PI * q2);
      return compose(translation([a[0] * q2, a[1] * q2, a[2] * q2 - lift2]), rot3);
    }
    const q = smooth((s - k) / (1 - k));
    const rot2 = rotationAbout(pose2.pivot, pose2.axis, pose2.angle * Math.PI / 180);
    return compose(translation([a[0] + (tr[0] - a[0]) * q, a[1] + (tr[1] - a[1]) * q, a[2] + (tr[2] - a[2]) * q]), rot2);
  }
  const rot = rotationAbout(pose2.pivot, pose2.axis, s * pose2.angle * Math.PI / 180);
  const lift = (pose2.lift ?? 0) * Math.sin(Math.PI * s);
  return compose(translation([tr[0] * s, tr[1] * s, tr[2] * s - lift]), rot);
}
var smooth = (x) => x * x * (3 - 2 * x);
function transforms(p, state = ASSEMBLED) {
  const local = /* @__PURE__ */ new Map();
  for (const panel of topoOrder(p)) {
    if (!panel.parent) {
      local.set(panel.id, IDENTITY);
      continue;
    }
    const parentT = local.get(panel.parent);
    const deg = (panel.angle ?? 0) * clamp01(state.fold(panel));
    local.set(panel.id, compose(parentT, hingeRotation(panel, deg)));
  }
  const pieces = new Map(p.pieces.map((x) => [x.id, x]));
  const out = /* @__PURE__ */ new Map();
  for (const panel of p.panels) {
    const piece = pieces.get(panel.piece);
    const pose2 = piece ? posePiece(piece, clamp01(state.pose(piece))) : IDENTITY;
    out.set(panel.id, compose(pose2, local.get(panel.id)));
  }
  return out;
}
var clamp01 = (x) => x < 0 ? 0 : x > 1 ? 1 : x;
function stepState(p, u2, ease2 = (x) => x) {
  const prog = (step) => ease2(clamp01(u2 - ((step ?? 1) - 1)));
  return {
    fold: (panel) => prog(panel.step),
    pose: (piece) => piece.pose ? prog(piece.poseStep ?? p.steps.length) : 0
  };
}

// src/geometry/polygon.ts
var import_polygon_clipping = __toESM(require_polygon_clipping_umd(), 1);
function centroid(poly) {
  let cx = 0, cy = 0, a = 0;
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length];
    const f = p[0] * q[1] - q[0] * p[1];
    cx += (p[0] + q[0]) * f;
    cy += (p[1] + q[1]) * f;
    a += f;
  }
  if (Math.abs(a) < EPS) {
    const s = poly.reduce((acc, p) => add2(acc, p), [0, 0]);
    return scale2(s, 1 / poly.length);
  }
  return [cx / (3 * a), cy / (3 * a)];
}

// src/cues.ts
var SAMPLES = 28;
function invPoint(t, p) {
  const d = sub3(p, t.t), r2 = t.r;
  return [r2[0] * d[0] + r2[3] * d[1] + r2[6] * d[2], r2[1] * d[0] + r2[4] * d[1] + r2[7] * d[2], r2[2] * d[0] + r2[5] * d[1] + r2[8] * d[2]];
}
function inside(poly, q) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j];
    if (a[1] > q[1] !== b[1] > q[1] && q[0] < (b[0] - a[0]) * (q[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
  }
  return c;
}
var same = (a, b) => a.r.every((x, i) => Math.abs(x - b.r[i]) < 1e-6) && a.t.every((x, i) => Math.abs(x - b.t[i]) < 1e-4);
function guidePoint(panel, lift, T2) {
  if (!panel.hinge) return null;
  const { a, b } = panel.hinge;
  const ax = sub2(b, a);
  const L = len2(ax);
  if (L < 1e-6) return null;
  const c = centroid(panel.outline);
  const side = Math.sign(cross2(ax, sub2(c, a))) || 1;
  const n = [-ax[1] / L * side, ax[0] / L * side];
  let reach = 0;
  for (const q of panel.outline) reach = Math.max(reach, (q[0] - a[0]) * n[0] + (q[1] - a[1]) * n[1]);
  if (reach < 1e-3) return null;
  const u2 = [ax[0] / L, ax[1] / L];
  let lo = Infinity, hi2 = -Infinity;
  for (const q of panel.outline) {
    const t = (q[0] - a[0]) * u2[0] + (q[1] - a[1]) * u2[1];
    lo = Math.min(lo, t);
    hi2 = Math.max(hi2, t);
  }
  const along = (lo + hi2) / 2, out = reach * 0.72;
  const z = -(panel.layer ?? 0) * T2 * 1.02 + Math.max(lift, reach * 0.07);
  return { at: [a[0] + u2[0] * along + n[0] * out, a[1] + u2[1] * along + n[1] * out, z], reach };
}
function stepCues(p) {
  const T2 = p.material.thickness;
  const byId = new Map(p.panels.map((x) => [x.id, x]));
  const centers = new Map(p.panels.map((x) => [x.id, centroid(x.outline)]));
  const mid = (x) => -((x.layer ?? 0) * T2 * 1.02) - T2 / 2;
  return p.steps.map((st) => {
    const n = st.n;
    const before = transforms(p, stepState(p, n - 1));
    const after = transforms(p, stepState(p, n));
    const moved = new Set(p.panels.filter((x) => !same(before.get(x.id), after.get(x.id))).map((x) => x.id));
    const arrows2 = [];
    const folding = p.panels.filter((x) => x.parent && (x.step ?? 1) === n && x.angle);
    for (const x of folding) {
      const parent = byId.get(x.parent);
      if (parent && parent.parent && (parent.step ?? 1) === n && parent.angle) continue;
      const tip = guidePoint(x, 2.5, T2);
      if (!tip) continue;
      const path = [];
      for (let i = 0; i <= SAMPLES; i++) {
        const t = transforms(p, stepState(p, n - 1 + i / SAMPLES)).get(x.id);
        path.push(applyAffine(t, tip.at));
      }
      arrows2.push({ panel: x.id, path, reach: tip.reach, kind: "fold" });
    }
    for (const piece of p.pieces) {
      if (!piece.pose?.approach || (piece.poseStep ?? p.steps.length) !== n) continue;
      const root2 = byId.get(piece.root);
      if (!root2) continue;
      const c = to3(centers.get(root2.id));
      const path = [];
      for (let i = 0; i <= SAMPLES; i++) {
        const u2 = n - 1 + 0.6 + 0.4 * i / SAMPLES;
        path.push(applyAffine(transforms(p, stepState(p, u2)).get(root2.id), c));
      }
      const ax = piece.pose.approach;
      arrows2.push({ panel: root2.id, path, reach: Math.hypot(ax[0], ax[1], ax[2]), kind: "slide" });
    }
    const tucks = [], covers = [];
    const ghost = /* @__PURE__ */ new Set();
    const xray = /* @__PURE__ */ new Set();
    if (moved.size && moved.size < p.panels.length) {
      const midPoint = (x) => applyAffine(after.get(x.id), [...centers.get(x.id), mid(x)]);
      const normal = (x) => applyRot(after.get(x.id), [0, 0, 1]);
      const pts = p.panels.map(midPoint);
      const lo = [0, 1, 2].map((k) => Math.min(...pts.map((q) => q[k]))), hi2 = [0, 1, 2].map((k) => Math.max(...pts.map((q) => q[k])));
      const C = [(lo[0] + hi2[0]) / 2, (lo[1] + hi2[1]) / 2, (lo[2] + hi2[2]) / 2];
      for (const xid of moved) {
        const X = byId.get(xid);
        const nX = normal(X), cX = midPoint(X);
        const cx = centers.get(xid);
        const samples = [cx, ...X.outline.map((q) => [cx[0] + (q[0] - cx[0]) * 0.6, cx[1] + (q[1] - cx[1]) * 0.6])];
        for (const Y of p.panels) {
          if (moved.has(Y.id)) continue;
          const nY = normal(Y);
          if (Math.abs(dot3(nX, nY)) < 0.985) continue;
          const cY = midPoint(Y);
          const gap = dot3(sub3(cX, cY), nY);
          if (Math.abs(gap) > 3 * T2 + 0.8) continue;
          const tY = after.get(Y.id), tX = after.get(xid);
          let hits = 0;
          for (const s of samples) {
            const w = applyAffine(tX, [s[0], s[1], mid(X)]);
            const q = invPoint(tY, w);
            if (inside(Y.outline, [q[0], q[1]])) hits++;
          }
          if (hits / samples.length < 0.3) continue;
          const toCenter = dot3(sub3(C, cY), nY);
          const xInside = Math.sign(gap) === Math.sign(toCenter) || Math.abs(gap) < 1e-6;
          const otherPiece = X.piece !== Y.piece;
          if (xInside) {
            tucks.push({ panel: xid, into: Y.id });
            if (X.role === "tuck") xray.add(xid);
            if (otherPiece) {
              for (const z of p.panels) if (z.piece === Y.piece) ghost.add(z.id);
            }
          } else {
            covers.push({ panel: xid, over: Y.id });
            if (otherPiece) {
              for (const z of p.panels) if (z.piece === X.piece) ghost.add(z.id);
            }
          }
        }
      }
    }
    return { n, arrows: arrows2, tucks, covers, ghost: [...ghost], xray: [...xray] };
  });
}

// src/instructions.ts
var FLAT_INSTRUCTION = 'Cut out the pattern, crease every fold line and lay it printed side down. Each fold below goes "in", toward the unprinted side that becomes the inside, unless it says "back".';
function nameInSentence(label) {
  const l = /^[A-Z][a-z]/.test(label) ? label[0].toLowerCase() + label.slice(1) : label;
  return /^(the|a|an)\\s/i.test(l) || /\\d$/.test(l) ? l : \`the \${l}\`;
}
var plural = (w) => /(s|x|ch|sh)$/.test(w) ? \`\${w}es\` : /[^aeiou]y$/.test(w) ? \`\${w.slice(0, -1)}ies\` : \`\${w}s\`;
var NUMBERS = ["", "", "two", "three", "four", "five", "six", "seven", "eight"];
function groupNames(labels) {
  const base = (l) => l.replace(/\\s*\\([^)]*\\)$/, "");
  const byBase = /* @__PURE__ */ new Map();
  for (const l of labels) byBase.set(base(l), (byBase.get(base(l)) ?? 0) + 1);
  labels = labels.map((l) => l !== base(l) && byBase.get(base(l)) > 1 ? base(l) : l);
  const counts2 = /* @__PURE__ */ new Map();
  for (const l of labels) counts2.set(l, (counts2.get(l) ?? 0) + 1);
  return list([...counts2].map(([l, c]) => {
    if (c === 1) return nameInSentence(l);
    const base2 = nameInSentence(l).replace(/^the /, "");
    const m = /^(.*?)(\\s*\\(.*\\))?$/.exec(base2);
    return \`the \${NUMBERS[c] ?? c} \${plural(m[1])}\${m[2] ?? ""}\`;
  }));
}
var list = (xs) => xs.length <= 1 ? xs.join("") : \`\${xs.slice(0, -1).join(", ")} and \${xs[xs.length - 1]}\`;
function foldPhrase(angle) {
  const a = Math.abs(angle);
  if (angle < 0) return a >= 179 ? "all the way back, printed sides together" : Math.abs(a - 90) < 0.5 ? "back to a right angle" : \`back by \${Math.round(a)}\\xB0\`;
  if (a >= 179) return "all the way in, flat against the panel it folds from";
  if (Math.abs(a - 90) < 0.5) return "in to a right angle";
  return \`in by \${Math.round(a)}\\xB0\`;
}
function stepGuide(p) {
  const byId = new Map(p.panels.map((x) => [x.id, x]));
  const pieceById = new Map(p.pieces.map((x) => [x.id, x]));
  const chain = (id) => {
    const out = [];
    let cur2 = byId.get(id);
    while (cur2) {
      out.push(cur2);
      cur2 = cur2.parent ? byId.get(cur2.parent) : void 0;
    }
    return out;
  };
  const meetStep = (a, b) => {
    const ca = chain(a), cb = chain(b);
    const ids = new Set(cb.map((x) => x.id));
    const lca = ca.find((x) => ids.has(x.id));
    const upTo = (c) => lca ? c.slice(0, c.findIndex((x) => x.id === lca.id)) : c;
    let s = 0;
    for (const x of [...upTo(ca), ...upTo(cb)]) if (x.parent) s = Math.max(s, x.step ?? 1);
    if (!lca) for (const pc of [byId.get(a)?.piece, byId.get(b)?.piece]) {
      const piece = pc ? pieceById.get(pc) : void 0;
      if (piece?.pose) s = Math.max(s, piece.poseStep ?? p.steps.length);
    }
    return s;
  };
  const glueAt = /* @__PURE__ */ new Map();
  for (const g of p.glue) {
    const flap = byId.get(g.flap), target2 = byId.get(g.target);
    if (!flap || !target2) continue;
    const s = Math.max(1, meetStep(g.flap, g.target));
    const side = (flap.layer ?? 0) > (target2.layer ?? 0) ? "the inside of " : (flap.layer ?? 0) < (target2.layer ?? 0) ? "the outside of " : "";
    const k = \`\${flap.label}|\${side}\`;
    const m = glueAt.get(s) ?? /* @__PURE__ */ new Map();
    const e = m.get(k) ?? { flaps: [], targets: [] };
    e.flaps.push(flap.label);
    if (!e.targets.includes(target2.label)) e.targets.push(target2.label);
    m.set(k, e);
    glueAt.set(s, m);
  }
  const glueLines = (n) => [...glueAt.get(n)?.entries() ?? []].map(([k, e]) => {
    const side = k.split("|")[1];
    return \`Glue \${groupNames(e.flaps)} to \${side}\${list(e.targets.map(nameInSentence))}.\`;
  });
  const cues = stepCues(p);
  const nameOf = (id) => byId.get(id)?.label ?? id;
  return p.steps.map((st) => {
    const cue = cues[st.n - 1];
    const moving = p.panels.filter((x) => x.parent && (x.step ?? 1) === st.n);
    const overOf = (x) => {
      const ids = cue.covers.filter((c) => c.panel === x.id && byId.get(c.over)?.piece === x.piece).map((c) => c.over);
      return ids.length ? \`, over \${groupNames(ids.map(nameOf))}\` : "";
    };
    const groups = /* @__PURE__ */ new Map();
    for (const x of moving) {
      const k = foldPhrase(x.angle ?? 0) + overOf(x);
      groups.set(k, [...groups.get(k) ?? [], x]);
    }
    const actions = [];
    for (const [phrase, xs] of groups) actions.push(\`Fold \${groupNames(xs.map((x) => x.label))} \${phrase}.\`);
    const tucked = cue.tucks.filter((t) => byId.get(t.panel)?.role === "tuck" && byId.get(t.panel)?.piece === byId.get(t.into)?.piece);
    const intoGroups = /* @__PURE__ */ new Map();
    for (const t of tucked) intoGroups.set(t.into, [...intoGroups.get(t.into) ?? [], t.panel]);
    for (const [into, flaps] of intoGroups) {
      const wall = nameInSentence(nameOf(into));
      actions.push(\`Slide \${groupNames([...new Set(flaps)].map(nameOf))} inside \${wall}, so \${wall} stays on the outside.\`);
    }
    actions.push(...glueLines(st.n));
    const pieces = p.pieces.filter((x) => x.pose && (x.poseStep ?? p.steps.length) === st.n);
    const pieceLabel = (id) => nameInSentence(pieceById.get(id)?.label ?? id);
    for (const piece of pieces) {
      const over = new Set(cue.covers.filter((c) => byId.get(c.panel)?.piece === piece.id && byId.get(c.over)?.piece !== piece.id).map((c) => byId.get(c.over).piece));
      const into = new Set(cue.tucks.filter((c) => byId.get(c.panel)?.piece === piece.id && byId.get(c.into)?.piece !== piece.id).map((c) => byId.get(c.into).piece));
      for (const o of over) actions.push(\`Slide \${pieceLabel(piece.id)} over \${pieceLabel(o)}.\`);
      for (const o of into) if (!over.has(o)) actions.push(\`Slide \${pieceLabel(piece.id)} inside \${pieceLabel(o)}.\`);
    }
    return { n: st.n, title: st.label, actions, moving: moving.map((x) => x.id), pieces: pieces.map((x) => x.id), tucked: [...new Set(tucked.map((t) => t.panel))] };
  });
}

// viewer/main.ts
var DATA = window.__FOLD__;
var P = DATA.pattern;
var T = P.material.thickness;
var FINISHES = {
  kraft: { out: 12884074, inn: 13609856, edge: 9398853, grain: 0.1, rough: 0.92 },
  white: { out: 15987180, inn: 14999250, edge: 13617080, grain: 0.035, rough: 0.78 },
  black: { out: 2368551, inn: 13483935, edge: 3025962, grain: 0.05, rough: 0.6 }
};
var fin = FINISHES[P.material.finish] ?? FINISHES.kraft;
function fiberTexture(base, amount) {
  const s = 512;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const g = c.getContext("2d");
  const col = new THREE.Color(base);
  g.fillStyle = \`#\${col.getHexString()}\`;
  g.fillRect(0, 0, s, s);
  const img = g.getImageData(0, 0, s, s);
  let seed = 7;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (rnd() - 0.5) * 255 * amount * 0.55;
    img.data[i] += n;
    img.data[i + 1] += n;
    img.data[i + 2] += n;
  }
  g.putImageData(img, 0, 0);
  g.globalAlpha = amount * 1.6;
  for (let i = 0; i < 1400; i++) {
    const x = rnd() * s, y = rnd() * s, len = 4 + rnd() * 16, a = rnd() * Math.PI;
    const dark = rnd() < 0.55;
    g.strokeStyle = dark ? "rgba(60,40,20,0.5)" : "rgba(255,245,230,0.5)";
    g.lineWidth = 0.4 + rnd() * 0.6;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
var host = document.getElementById("stage");
var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(host.clientWidth, host.clientHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.92;
renderer.outputColorSpace = THREE.SRGBColorSpace;
host.appendChild(renderer.domElement);
var scene = new THREE.Scene();
var pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.38;
var camera = new THREE.PerspectiveCamera(32, host.clientWidth / host.clientHeight, 1, 2e4);
var controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.maxPolarAngle = Math.PI * 0.495;
var hemi = new THREE.HemisphereLight(16775922, 13616308, 0.55);
scene.add(hemi);
var sun = new THREE.DirectionalLight(16775407, 2.6);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.radius = 6;
sun.shadow.bias = -4e-4;
sun.shadow.normalBias = 0.6;
scene.add(sun, sun.target);
var rim = new THREE.DirectionalLight(16773600, 0.6);
scene.add(rim);
var fill = new THREE.DirectionalLight(16775923, 0);
scene.add(fill, fill.target);
var ground = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShadowMaterial({ opacity: 0.16 }));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);
var matOut = new THREE.MeshStandardMaterial({ color: 16777215, map: fiberTexture(fin.out, fin.grain), roughness: fin.rough, metalness: 0 });
var matIn = new THREE.MeshStandardMaterial({ color: 16777215, map: fiberTexture(fin.inn, fin.grain * 0.9), roughness: 0.95, metalness: 0 });
var matEdge = new THREE.MeshStandardMaterial({ color: fin.edge, roughness: 0.95, metalness: 0 });
var FOLD_BLUE = 1742031;
var hi = (m, base) => {
  const c = m.clone();
  c.emissive = new THREE.Color(base);
  c.emissiveIntensity = P.material.finish === "black" ? 0.12 : 0.16;
  return c;
};
var HI = [hi(matOut, fin.out), hi(matIn, fin.inn), matEdge];
var NORMAL = [matOut, matIn, matEdge];
function slab(panel) {
  const o = panel.outline;
  const z0 = -(panel.layer ?? 0) * (T * 1.02);
  const z1 = z0 - T;
  const idx = earcut(o.flat());
  const pos = [], nor = [], uv = [];
  const groups = [];
  const uvs = 1 / 120;
  let start = 0;
  for (let k = 0; k < idx.length; k += 3) for (const j of [idx[k], idx[k + 1], idx[k + 2]]) {
    pos.push(o[j][0], o[j][1], z0);
    nor.push(0, 0, 1);
    uv.push(o[j][0] * uvs, o[j][1] * uvs);
  }
  groups.push([start, idx.length, 0]);
  start += idx.length;
  for (let k = 0; k < idx.length; k += 3) for (const j of [idx[k + 2], idx[k + 1], idx[k]]) {
    pos.push(o[j][0], o[j][1], z1);
    nor.push(0, 0, -1);
    uv.push(o[j][0] * uvs, o[j][1] * uvs);
  }
  groups.push([start, idx.length, 1]);
  start += idx.length;
  let n = 0;
  for (let i = 0; i < o.length; i++) {
    const a = o[i], b = o[(i + 1) % o.length];
    const ex = b[0] - a[0], ey = b[1] - a[1];
    const l = Math.hypot(ex, ey) || 1;
    const nx = ey / l, ny = -ex / l;
    const quad = [[a, z0], [b, z0], [b, z1], [a, z0], [b, z1], [a, z1]];
    for (const [p, z] of quad) {
      pos.push(p[0], p[1], z);
      nor.push(nx, ny, 0);
      uv.push(0, 0);
      n++;
    }
  }
  groups.push([start, n, 2]);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  for (const [s, c, m] of groups) g.addGroup(s, c, m);
  return g;
}
var root = new THREE.Group();
scene.add(root);
var MAP = new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, -1, 0, 0, 1, 0, 0, 0, 0, 0, 1);
var meshes = /* @__PURE__ */ new Map();
var creaseLines = [];
var outlines = /* @__PURE__ */ new Map();
var edgeLineMat = new THREE.LineBasicMaterial({ color: 3811866, transparent: true, opacity: P.material.finish === "black" ? 0.5 : 0.16 });
var creaseMat = new THREE.LineBasicMaterial({ color: 5981746, transparent: true, opacity: 0.35 });
var edgeHiMat = new THREE.LineBasicMaterial({ color: FOLD_BLUE, transparent: true, opacity: 0.75 });
var highlighted = /* @__PURE__ */ new Set();
for (const panel of P.panels) {
  const mesh = new THREE.Mesh(slab(panel), [matOut, matIn, matEdge]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.matrixAutoUpdate = false;
  root.add(mesh);
  meshes.set(panel.id, mesh);
  {
    const z = -(panel.layer ?? 0) * (T * 1.02) + 0.03;
    const pts = panel.outline.map((q) => new THREE.Vector3(q[0], q[1], z));
    const g = new THREE.BufferGeometry().setFromPoints([...pts, pts[0]]);
    const edge = new THREE.Line(g, edgeLineMat);
    edge.matrixAutoUpdate = false;
    root.add(edge);
    outlines.set(panel.id, edge);
  }
  if (panel.hinge) {
    const z = -(panel.layer ?? 0) * T + 0.06;
    const g = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(panel.hinge.a[0], panel.hinge.a[1], z),
      new THREE.Vector3(panel.hinge.b[0], panel.hinge.b[1], z)
    ]);
    const line = new THREE.LineSegments(g, creaseMat.clone());
    line.matrixAutoUpdate = false;
    root.add(line);
    creaseLines.push({ line, panel });
  }
}
var ARROW_DRAW_MS = 520;
var GHOST_OPACITY = 0.38;
var CUES = stepCues(P);
var cueRoot = new THREE.Group();
cueRoot.matrixAutoUpdate = false;
scene.add(cueRoot);
function flatArrow(path, reach, onTop = false) {
  let len = 0;
  for (let i = 1; i < path.length; i++) len += path[i].distanceTo(path[i - 1]);
  if (len < 4) return null;
  const w = Math.max(1.5, Math.min(3.4, 0.48 * Math.sqrt(reach)));
  const headLen = Math.min(w * 3.4, len * 0.4), headW = w * 2.7;
  const curve = new THREE.CatmullRomCurve3(path);
  const t0 = Math.min(0.06, 3 / len), t1 = 1 - headLen / len;
  const N = 60;
  const C = [], TAN = [], HALF = [];
  for (let i = 0; i <= N; i++) {
    const t = t0 + (t1 - t0) * i / N;
    C.push(curve.getPointAt(t));
    TAN.push(curve.getTangentAt(t));
    HALF.push(w / 2 * (0.35 + 0.65 * Math.min(1, i / N / 0.25)));
  }
  const tip = curve.getPointAt(1);
  const idx = [];
  for (let i = 1; i <= N; i++) {
    const a = (i - 1) * 2;
    idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  const body = new THREE.BufferGeometry();
  body.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array((N + 1) * 6), 3));
  body.setIndex(idx);
  const head = new THREE.BufferGeometry();
  head.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(9), 3));
  const edgeB = new THREE.BufferGeometry();
  edgeB.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array((2 * N + 2) * 3), 3));
  const edgeH = new THREE.BufferGeometry();
  edgeH.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(15), 3));
  const fill2 = new THREE.MeshBasicMaterial({ color: 16513265, side: THREE.DoubleSide, transparent: true, opacity: 0, depthTest: !onTop });
  const ink = new THREE.LineBasicMaterial({ color: 1516831, transparent: true, opacity: 0, depthTest: !onTop });
  const bodyMesh = new THREE.Mesh(body, fill2), headMesh = new THREE.Mesh(head, fill2);
  const edgeBody = new THREE.Line(edgeB, ink), edgeHead = new THREE.Line(edgeH, ink);
  const group = new THREE.Group();
  for (const o of [bodyMesh, headMesh, edgeBody, edgeHead]) {
    o.renderOrder = onTop ? 7 : 3;
    o.frustumCulled = false;
    group.add(o);
  }
  group.visible = false;
  const s = new THREE.Vector3(), v = new THREE.Vector3();
  const side = (c, tan, eye) => {
    s.crossVectors(tan, v.subVectors(eye, c));
    if (s.lengthSq() < 1e-9) s.set(1, 0, 0);
    return s.normalize();
  };
  return {
    group,
    fill: fill2,
    ink,
    geos: [body, head, edgeB, edgeH],
    /** Turn the band toward the eye (given in the arrow's own frame). */
    face(eye) {
      const bp = body.attributes.position, ep = edgeB.attributes.position;
      for (let i = 0; i <= N; i++) {
        side(C[i], TAN[i], eye);
        const h = HALF[i];
        bp.setXYZ(2 * i, C[i].x + s.x * h, C[i].y + s.y * h, C[i].z + s.z * h);
        bp.setXYZ(2 * i + 1, C[i].x - s.x * h, C[i].y - s.y * h, C[i].z - s.z * h);
        ep.setXYZ(N - i, C[i].x + s.x * h, C[i].y + s.y * h, C[i].z + s.z * h);
        ep.setXYZ(N + 1 + i, C[i].x - s.x * h, C[i].y - s.y * h, C[i].z - s.z * h);
      }
      bp.needsUpdate = ep.needsUpdate = true;
      side(C[N], TAN[N], eye);
      const hl = C[N].clone().addScaledVector(s, headW / 2), hr = C[N].clone().addScaledVector(s, -headW / 2);
      const hp = head.attributes.position, eh = edgeH.attributes.position;
      hp.setXYZ(0, hl.x, hl.y, hl.z);
      hp.setXYZ(1, hr.x, hr.y, hr.z);
      hp.setXYZ(2, tip.x, tip.y, tip.z);
      const l = C[N].clone().addScaledVector(s, HALF[N]), r2 = C[N].clone().addScaledVector(s, -HALF[N]);
      for (const [k, q] of [l, hl, tip, hr, r2].entries()) eh.setXYZ(k, q.x, q.y, q.z);
      hp.needsUpdate = eh.needsUpdate = true;
    },
    /** Show the first share of the arrow (0..1), head last. */
    reveal(k) {
      const n = Math.max(0, Math.min(N, Math.round(N * k)));
      body.setDrawRange(0, n * 6);
      edgeB.setDrawRange(N - n, 2 * n + 2);
      headMesh.visible = edgeHead.visible = k >= 0.999;
    },
    setOpacity(o) {
      fill2.opacity = o;
      ink.opacity = 0.9 * o;
    }
  };
}
var arrows = /* @__PURE__ */ new Map();
for (const cue of CUES) {
  const list2 = [];
  for (const a of cue.arrows) {
    const arrow = flatArrow(a.path.map((q) => new THREE.Vector3(q[0], q[1], q[2])), a.reach, a.kind === "slide");
    if (!arrow) continue;
    cueRoot.add(arrow.group);
    list2.push(arrow);
  }
  arrows.set(cue.n, list2);
}
var xrayFill = new THREE.MeshBasicMaterial({ color: FOLD_BLUE, transparent: true, opacity: 0.3, depthTest: false, depthWrite: false });
var xrayLine = new THREE.LineDashedMaterial({ color: 880547, dashSize: 2.2, gapSize: 1.6, transparent: true, opacity: 0.95, depthTest: false, depthWrite: false });
var xrays = /* @__PURE__ */ new Map();
for (const cue of CUES) for (const id of cue.xray) {
  if (xrays.has(id)) continue;
  const fill2 = new THREE.Mesh(meshes.get(id).geometry, xrayFill);
  const line = new THREE.Line(outlines.get(id).geometry, xrayLine);
  line.computeLineDistances();
  for (const o of [fill2, line]) {
    o.matrixAutoUpdate = false;
    o.renderOrder = 6;
    o.visible = false;
    root.add(o);
  }
  xrays.set(id, { fill: fill2, line });
}
var GHOST = [16183783, 15788250, 14274495].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, metalness: 0, transparent: true, opacity: GHOST_OPACITY, depthWrite: false }));
var ghostEdgeMat = new THREE.LineBasicMaterial({ color: 2759696, transparent: true, opacity: 0.85, depthWrite: false });
var ghosted = /* @__PURE__ */ new Set();
var revealT0 = -1e9;
var cuesLive = false;
function cueWeight(x, s) {
  const a = x - (s - 1);
  if (a <= -0.02 || a >= 1.1) return 0;
  return Math.min(Math.min(1, (a + 0.02) / 0.1), a <= 0.92 ? 1 : Math.max(0, 1 - (a - 0.92) / 0.18));
}
function applyMaterials() {
  for (const panel of P.panels) {
    const id = panel.id, mesh = meshes.get(id), ghost = ghosted.has(id), on = highlighted.has(id);
    mesh.material = ghost ? GHOST : on ? HI : NORMAL;
    mesh.renderOrder = ghost ? 2 : 0;
    mesh.castShadow = !ghost;
    outlines.get(id).material = on ? edgeHiMat : ghost ? ghostEdgeMat : edgeLineMat;
  }
}
function updateCues(x) {
  const now = performance.now();
  const ghost = /* @__PURE__ */ new Set();
  let gw = 0, xw = 0;
  const xrayOn = /* @__PURE__ */ new Set();
  for (const cue of CUES) {
    let w = 0, reveal = 1;
    if (mode === "steps") {
      if (cue.n === cur) {
        w = 1;
        reveal = Math.max(0, Math.min(1, (now - revealT0) / ARROW_DRAW_MS));
      }
    } else if (playing || x > 1e-3 && x < STEPS - 1e-3) w = cueWeight(x, cue.n);
    for (const a of arrows.get(cue.n) ?? []) {
      a.group.visible = w > 0.01;
      a.setOpacity(w);
      a.reveal(1 - Math.pow(1 - reveal, 3));
    }
    if (w > 0.01) {
      for (const id of cue.ghost) {
        ghost.add(id);
        gw = Math.max(gw, w);
      }
      for (const id of cue.xray) {
        xrayOn.add(id);
        xw = Math.max(xw, w);
      }
    }
  }
  for (const [id, o] of xrays) {
    const on = xrayOn.has(id);
    o.fill.visible = o.line.visible = on;
    if (!on) continue;
    const m = meshes.get(id).matrix;
    o.fill.matrix.copy(m);
    o.line.matrix.copy(m);
    o.fill.matrixWorldNeedsUpdate = o.line.matrixWorldNeedsUpdate = true;
  }
  xrayFill.opacity = 0.3 * xw;
  xrayLine.opacity = 0.95 * xw;
  for (const m of GHOST) m.opacity = 1 - (1 - GHOST_OPACITY) * gw;
  if (ghost.size !== ghosted.size || [...ghost].some((id) => !ghosted.has(id))) {
    ghosted = ghost;
    applyMaterials();
  }
}
function withArrows(box) {
  if (mode !== "steps" || !cur) return box;
  if (CUES[cur - 1]?.arrows.some((a) => a.kind === "slide")) {
    const b2 = box.clone();
    for (const a of CUES[cur - 1].arrows) for (const q of a.path) b2.expandByPoint(new THREE.Vector3(q[0], q[1], q[2]).applyMatrix4(cueRoot.matrix));
    return b2;
  }
  const b = new THREE.Box3();
  const v = new THREE.Vector3();
  for (const id of highlighted) {
    const mesh = meshes.get(id), panel = P.panels.find((x) => x.id === id);
    if (!mesh || !panel) continue;
    for (const q of panel.outline) b.expandByPoint(v.set(q[0], q[1], 0).applyMatrix4(mesh.matrix));
  }
  for (const a of CUES[cur - 1]?.arrows ?? []) for (const q of a.path) b.expandByPoint(v.set(q[0], q[1], q[2]).applyMatrix4(cueRoot.matrix));
  if (b.isEmpty()) return box;
  const full = box.clone().union(b).getSize(new THREE.Vector3()).length();
  const size = b.getSize(new THREE.Vector3()).length();
  const want = Math.min(full, Math.max(size * 1.5, full * 0.45));
  if (size < want) {
    const c = b.getCenter(new THREE.Vector3());
    const k = want / Math.max(size, 1e-3);
    b.min.sub(c).multiplyScalar(k).add(c);
    b.max.sub(c).multiplyScalar(k).add(c);
    b.min.y = Math.max(b.min.y, 0);
  }
  return b;
}
var toM4 = (a) => new THREE.Matrix4().set(a.r[0], a.r[1], a.r[2], a.t[0], a.r[3], a.r[4], a.r[5], a.t[1], a.r[6], a.r[7], a.r[8], a.t[2], 0, 0, 0, 1);
var ease = (x) => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
var STEPS = P.steps.length;
var tmp = new THREE.Vector3();
function pose(u2) {
  const tr = transforms(P, stepState(P, u2, ease));
  let minY = Infinity;
  const mats = /* @__PURE__ */ new Map();
  for (const panel of P.panels) {
    const m = new THREE.Matrix4().multiplyMatrices(MAP, toM4(tr.get(panel.id)));
    mats.set(panel.id, m);
    for (const q of panel.outline) for (const z of [0, -T * (1 + (panel.layer ?? 0))]) {
      tmp.set(q[0], q[1], z).applyMatrix4(m);
      if (tmp.y < minY) minY = tmp.y;
    }
  }
  const lift = new THREE.Matrix4().makeTranslation(0, -minY, 0);
  cueRoot.matrix.multiplyMatrices(lift, MAP);
  cueRoot.matrixWorldNeedsUpdate = true;
  const box = new THREE.Box3();
  for (const panel of P.panels) {
    const m = new THREE.Matrix4().multiplyMatrices(lift, mats.get(panel.id));
    const mesh = meshes.get(panel.id);
    mesh.matrix.copy(m);
    mesh.matrixWorldNeedsUpdate = true;
    const ol = outlines.get(panel.id);
    ol.matrix.copy(m);
    ol.matrixWorldNeedsUpdate = true;
    for (const q of panel.outline) box.expandByPoint(tmp.set(q[0], q[1], 0).applyMatrix4(m));
  }
  for (const { line, panel } of creaseLines) {
    const parent = panel.parent ? meshes.get(panel.parent) : null;
    line.matrix.copy(parent ? parent.matrix : meshes.get(panel.id).matrix);
    line.matrixWorldNeedsUpdate = true;
    const k = Math.min(1, u2 - ((panel.step ?? 1) - 1));
    const mat = line.material;
    if (highlighted.has(panel.id)) {
      mat.color.setHex(FOLD_BLUE);
      mat.opacity = 1;
    } else {
      mat.color.setHex(5981746);
      mat.opacity = 0.4 - 0.26 * Math.max(0, Math.min(1, k));
    }
  }
  if (cuesLive) updateCues(u2);
  return box;
}
var finalBox = pose(STEPS);
var flatBox = pose(0);
var frontId = P.view?.front;
function frontDir() {
  pose(STEPS);
  const m = frontId ? meshes.get(frontId).matrix : null;
  const n = new THREE.Vector3(0, 0, 1);
  if (m) n.transformDirection(m);
  n.y = 0;
  if (n.lengthSq() < 1e-6) n.set(0, 0, 1);
  return n.normalize();
}
var FRONT = frontDir();
var SIDE = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), FRONT).normalize();
var VIEW_DIR = FRONT.clone().multiplyScalar(1).add(SIDE.clone().multiplyScalar(-0.62)).add(new THREE.Vector3(0, 0.78, 0)).normalize();
var insets = { top: 150, bottom: 150 };
function measureInsets() {
  const H = host.clientHeight;
  const head = document.querySelector("header")?.getBoundingClientRect();
  const tr = document.querySelector(".top-right")?.getBoundingClientRect();
  const panel = document.getElementById(document.body.classList.contains("mode-steps") ? "guide" : "dock-el")?.getBoundingClientRect() ?? document.querySelector(".dock")?.getBoundingClientRect();
  insets.top = Math.max(head?.bottom ?? 0, tr?.bottom ?? 0) + 8;
  insets.bottom = panel && panel.height ? H - panel.top + 8 : 120;
  camera.setViewOffset(host.clientWidth, H, 0, (insets.bottom - insets.top) / 2, host.clientWidth, H);
}
var fitDistance = (box, dir = VIEW_DIR) => {
  const c = box.getCenter(new THREE.Vector3());
  const f = dir.clone().normalize();
  const r2 = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), f).normalize();
  const up = new THREE.Vector3().crossVectors(f, r2);
  const H = host.clientHeight;
  const usable = Math.max(0.35, (H - insets.top - insets.bottom - 40) / H);
  const tanV = Math.tan(camera.fov * Math.PI / 180 / 2) * usable;
  const tanH = Math.tan(camera.fov * Math.PI / 180 / 2) * camera.aspect * 0.82;
  let d = 1;
  for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
    const v = new THREE.Vector3(x, y, z).sub(c);
    d = Math.max(d, Math.abs(v.dot(r2)) / tanH + v.dot(f), Math.abs(v.dot(up)) / tanV + v.dot(f));
  }
  return d * 1.04;
};
var target = new THREE.Vector3();
var viewDir = VIEW_DIR.clone();
var desiredTarget = new THREE.Vector3();
var desiredDist = 0;
var userMoved = false;
controls.addEventListener("start", () => {
  userMoved = true;
});
function placeLights(box) {
  const c = box.getCenter(new THREE.Vector3());
  const r2 = Math.max(60, box.getSize(new THREE.Vector3()).length());
  const d = r2 * 2.2;
  sun.position.copy(c).add(FRONT.clone().multiplyScalar(0.35 * d)).add(SIDE.clone().multiplyScalar(-0.75 * d)).add(new THREE.Vector3(0, 1.25 * d, 0));
  sun.target.position.copy(c);
  const cam = sun.shadow.camera;
  cam.left = cam.bottom = -r2 * 1.2;
  cam.right = cam.top = r2 * 1.2;
  cam.near = 1;
  cam.far = d * 4;
  cam.updateProjectionMatrix();
  rim.position.copy(c).add(FRONT.clone().multiplyScalar(-d)).add(SIDE.clone().multiplyScalar(d)).add(new THREE.Vector3(0, 0.5 * d, 0));
  ground.scale.set(r2 * 12, r2 * 12, 1);
  ground.position.set(c.x, 0, c.z);
}
measureInsets();
var both = flatBox.clone().union(finalBox);
placeLights(both);
{
  const c = flatBox.getCenter(new THREE.Vector3());
  target.copy(c);
  camera.position.copy(c).add(VIEW_DIR.clone().multiplyScalar(fitDistance(flatBox) * 0.92));
  controls.target.copy(target);
}
var u = 0;
var playing = false;
var last = performance.now();
var SPEED = 1 / 1.05;
var holdUntil = 0;
var $ = (id) => document.getElementById(id);
var scrub = $("scrub");
scrub.max = String(STEPS);
var stepLabel = $("step-label");
var stepCount = $("step-count");
var playBtn = $("play");
var ticks = $("ticks");
for (let i = 1; i < STEPS; i++) {
  const s = document.createElement("span");
  s.style.left = \`\${i / STEPS * 100}%\`;
  ticks.appendChild(s);
}
function setPlaying(p) {
  playing = p;
  playBtn.classList.toggle("on", p);
  playBtn.setAttribute("aria-label", p ? "Pause" : "Play");
  if (p && u >= STEPS - 1e-3) u = 0;
  last = performance.now();
}
playBtn.addEventListener("click", () => setPlaying(!playing));
scrub.addEventListener("input", () => {
  setPlaying(false);
  u = Number(scrub.value);
});
$("to-flat").addEventListener("click", () => {
  setPlaying(false);
  u = 0;
});
$("to-folded").addEventListener("click", () => {
  setPlaying(false);
  u = STEPS;
});
window.addEventListener("keydown", (e) => {
  if (mode === "steps") {
    if (e.code === "ArrowRight" || e.code === "Space" || e.code === "Enter") {
      e.preventDefault();
      goStep(cur + 1);
    }
    if (e.code === "ArrowLeft") {
      e.preventDefault();
      goStep(cur - 1);
    }
    return;
  }
  if (e.code === "Space") {
    e.preventDefault();
    setPlaying(!playing);
  }
  if (e.code === "ArrowRight") {
    setPlaying(false);
    u = Math.min(STEPS, Math.floor(u + 1e-6) + 1);
  }
  if (e.code === "ArrowLeft") {
    setPlaying(false);
    u = Math.max(0, Math.ceil(u - 1e-6) - 1);
  }
});
var GUIDE = stepGuide(P);
var mode = "play";
var cur = 0;
cuesLive = true;
var anim = null;
var gCount = $("g-count");
var gTitle = $("g-title");
var gActions = $("g-actions");
var gDots = $("g-dots");
var gPrev = $("g-prev");
var gNext = $("g-next");
for (let i = 0; i <= STEPS; i++) {
  const b = document.createElement("button");
  b.setAttribute("aria-label", i === 0 ? "Start" : \`Step \${i}\`);
  b.addEventListener("click", () => goStep(i, true));
  gDots.appendChild(b);
}
function setHighlight(ids) {
  highlighted = new Set(ids);
  applyMaterials();
}
function renderGuide() {
  const g = cur > 0 ? GUIDE[cur - 1] : null;
  gCount.textContent = cur === 0 ? \`Before you start \\xB7 \${STEPS} steps\` : \`Step \${cur} of \${STEPS}\`;
  gTitle.textContent = g ? g.title : "Cut it out";
  gActions.replaceChildren(...(g ? g.actions : [FLAT_INSTRUCTION]).map((a) => {
    const li = document.createElement("li");
    li.textContent = a;
    return li;
  }));
  [...gDots.children].forEach((d, i) => {
    d.classList.toggle("done", i < cur);
    d.classList.toggle("now", i === cur);
  });
  gPrev.disabled = cur === 0;
  gNext.disabled = cur === STEPS;
  gNext.textContent = cur === 0 ? "Start" : cur === STEPS ? "Done" : "Next";
  measureInsets();
}
function goStep(n, replay = false) {
  n = Math.max(0, Math.min(STEPS, n));
  if (n === cur && !replay) return;
  const forward = n === cur + 1 || n === cur && n > 0;
  cur = n;
  const end = n;
  revealT0 = forward ? performance.now() : -1e9;
  if (forward && n > 0) anim = { u0: n - 1, u1: end, t0: performance.now() + (arrows.get(n)?.length ? ARROW_DRAW_MS * 0.8 : 0), dur: 1250 };
  else {
    anim = null;
    u = end;
  }
  setHighlight(n > 0 ? [...GUIDE[n - 1].moving, ...GUIDE[n - 1].tucked, ...P.panels.filter((x) => GUIDE[n - 1].pieces.includes(x.piece)).map((x) => x.id)] : []);
  aimAt(n);
  userMoved = false;
  renderGuide();
}
function aimAt(n) {
  viewDir.copy(VIEW_DIR);
  if (n === 0 || !highlighted.size) return;
  const box = pose(n);
  const c = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3()).length();
  const m = new THREE.Vector3();
  const nrm = new THREE.Vector3(), axis = new THREE.Vector3();
  const base0 = new THREE.Vector3(VIEW_DIR.x, 0, VIEW_DIR.z).normalize();
  let k = 0, faces = 0;
  for (const id of highlighted) {
    const mesh = meshes.get(id);
    mesh.geometry.computeBoundingSphere();
    m.add(mesh.geometry.boundingSphere.center.clone().applyMatrix4(mesh.matrix));
    k++;
    const panel = P.panels.find((x) => x.id === id);
    if (CUES[n - 1]?.xray.includes(id)) continue;
    nrm.add(new THREE.Vector3(0, 0, 1).transformDirection(mesh.matrix));
    faces++;
    if (panel.hinge) {
      const d = new THREE.Vector3(panel.hinge.b[0] - panel.hinge.a[0], panel.hinge.b[1] - panel.hinge.a[1], 0).transformDirection(mesh.matrix);
      d.y = 0;
      if (d.dot(base0) < 0) d.negate();
      axis.add(d);
    }
  }
  m.divideScalar(k).sub(c);
  const base = base0.clone();
  const hn = new THREE.Vector3(nrm.x, 0, nrm.z);
  if (faces && hn.length() > 0.5 * faces && Math.abs(nrm.y) < hn.length() * 1.5) {
    const ax = axis.length() > 0.3 ? axis.normalize().multiplyScalar(0.75) : new THREE.Vector3();
    const dir2 = hn.normalize().add(ax).add(base.multiplyScalar(0.28)).normalize();
    dir2.y = (CUES[n - 1]?.xray.length ?? 0) > 0 ? 0.58 : 0.24;
    viewDir.copy(dir2.normalize());
    pose(u);
    return;
  }
  const h = new THREE.Vector3(m.x, 0, m.z);
  if (h.length() < size * 0.12) {
    pose(u);
    return;
  }
  h.normalize();
  const dir = base.multiplyScalar(0.45).add(h.multiplyScalar(0.9)).normalize();
  dir.y = m.y > size * 0.15 ? 0.95 : 0.62;
  viewDir.copy(dir.normalize());
  pose(u);
}
function setMode(m) {
  mode = m;
  document.body.classList.toggle("mode-steps", m === "steps");
  $("mode-play").classList.toggle("on", m === "play");
  $("mode-steps").classList.toggle("on", m === "steps");
  $("mode-play").setAttribute("aria-pressed", String(m === "play"));
  $("mode-steps").setAttribute("aria-pressed", String(m === "steps"));
  setPlaying(false);
  if (m === "steps") {
    cur = Math.max(0, Math.min(STEPS, Math.round(u)));
    anim = null;
    u = cur;
    setHighlight(cur > 0 ? [...GUIDE[cur - 1].moving, ...GUIDE[cur - 1].tucked] : []);
    aimAt(cur);
    renderGuide();
  } else {
    setHighlight([]);
    viewDir.copy(VIEW_DIR);
  }
  measureInsets();
}
$("mode-play").addEventListener("click", () => setMode("play"));
$("mode-steps").addEventListener("click", () => setMode("steps"));
gPrev.addEventListener("click", () => goStep(cur - 1));
gNext.addEventListener("click", () => goStep(cur + 1));
$("g-replay").addEventListener("click", () => goStep(cur, true));
function updateUi() {
  scrub.value = String(u);
  scrub.style.setProperty("--p", \`\${u / STEPS * 100}%\`);
  const i = Math.min(STEPS, Math.max(1, Math.ceil(u - 1e-6) || 1));
  const done = u >= STEPS - 1e-3;
  stepCount.textContent = u <= 1e-3 ? "Flat" : done ? "Done" : \`\${i} / \${STEPS}\`;
  stepLabel.textContent = u <= 1e-3 ? "Cut out, printed side down" : done ? "Assembled" : P.steps[i - 1].label;
}
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1e3);
  last = now;
  if (mode === "play" && playing && now > holdUntil) {
    u = Math.min(STEPS, u + dt * SPEED);
    if (u >= STEPS) setPlaying(false);
  }
  if (mode === "steps" && anim) {
    const k = Math.max(0, Math.min(1, (now - anim.t0) / anim.dur));
    u = anim.u0 + (anim.u1 - anim.u0) * k;
    if (k >= 1) anim = null;
  }
  const box = withArrows(pose(u));
  if (!userMoved) {
    desiredTarget = box.getCenter(new THREE.Vector3());
    desiredDist = fitDistance(box, viewDir);
    const k = 1 - Math.pow(15e-4, dt);
    target.lerp(desiredTarget, k);
    const curDir = camera.position.clone().sub(controls.target).normalize();
    const curDist = camera.position.distanceTo(controls.target);
    const dist = curDist + (desiredDist - curDist) * k;
    controls.target.copy(target);
    camera.position.copy(target).add(curDir.lerp(viewDir, k * 0.5).normalize().multiplyScalar(dist));
  }
  fill.intensity += ((mode === "steps" ? 0.85 : 0) - fill.intensity) * Math.min(1, dt * 6);
  fill.position.copy(camera.position);
  fill.target.position.copy(controls.target);
  controls.update();
  {
    const eye = camera.position.clone().applyMatrix4(cueRoot.matrix.clone().invert());
    for (const list2 of arrows.values()) for (const a of list2) if (a.group.visible) a.face(eye);
  }
  updateUi();
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
function resize() {
  renderer.setSize(host.clientWidth, host.clientHeight);
  camera.aspect = host.clientWidth / host.clientHeight;
  measureInsets();
  camera.updateProjectionMatrix();
}
window.addEventListener("resize", resize);
var r = DATA.report;
var badge = $("badge");
badge.classList.add(r.ok ? "ok" : "bad");
$("badge-text").textContent = r.ok ? \`Folds correctly \\xB7 \${r.checks.length} checks\` : r.summary;
var checksEl = $("checks");
for (const c of r.checks) {
  const li = document.createElement("li");
  li.className = c.passed ? "pass" : "fail";
  li.innerHTML = \`<span class="mark">\${c.passed ? "\\u2713" : "\\u2715"}</span><span class="cn"></span><span class="cd"></span>\`;
  li.querySelector(".cn").textContent = c.name;
  li.querySelector(".cd").textContent = c.detail;
  checksEl.appendChild(li);
}
for (const i of r.issues) {
  const li = document.createElement("li");
  li.className = i.severity === "error" ? "fail" : "warn";
  li.innerHTML = \`<span class="mark">\${i.severity === "error" ? "\\u2715" : "!"}</span><span class="cn"></span>\`;
  li.querySelector(".cn").textContent = i.message;
  checksEl.appendChild(li);
}
badge.addEventListener("click", () => document.body.classList.toggle("show-checks"));
$("dieline-btn").addEventListener("click", () => document.body.classList.toggle("show-dieline"));
$("dieline-close").addEventListener("click", () => document.body.classList.remove("show-dieline"));
$("dieline-art").innerHTML = DATA.svg.replace(/^<\\?xml[^>]*>/, "").replace(/<svg([^>]*?) width="[^"]*" height="[^"]*"/, "<svg$1");
var download = (name, text, type) => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
};
$("dl-svg").addEventListener("click", () => download(\`\${DATA.slug}.svg\`, DATA.svg, "image/svg+xml"));
$("dl-dxf").addEventListener("click", () => download(\`\${DATA.slug}.dxf\`, DATA.dxf, "application/dxf"));
var params = new URLSearchParams(location.search);
if (params.has("u")) u = Math.max(0, Math.min(STEPS, Number(params.get("u"))));
if (params.has("dieline")) document.body.classList.add("show-dieline");
if (params.has("checks")) document.body.classList.add("show-checks");
window.__setU = (x) => {
  u = x;
  userMoved = false;
};
window.__snapCamera = () => {
  const box = pose(u);
  target.copy(box.getCenter(new THREE.Vector3()));
  controls.target.copy(target);
  camera.position.copy(target).add(viewDir.clone().multiplyScalar(fitDistance(box, viewDir)));
};
if (params.has("u")) window.__snapCamera();
window.__goStep = (n) => {
  if (mode !== "steps") setMode("steps");
  goStep(n, true);
  anim = null;
  u = n;
};
requestAnimationFrame(frame);
if (params.get("mode") === "steps") {
  setMode("steps");
  if (params.has("step")) {
    const n = Math.max(0, Math.min(STEPS, Math.round(Number(params.get("step")))));
    goStep(n, true);
    anim = null;
    u = n;
  }
} else if (!params.has("u") && !params.has("still")) setTimeout(() => setPlaying(true), 900);
`;var kr=e=>Buffer.from(e.replace(/-/g,"+").replace(/_/g,"/"),"base64");function Mr(e){let n=new URL(e.url).searchParams;if(n.get("c"))return Wi(n.get("c"));let t;try{if(n.get("z")){let i=n.get("z");if(i.length>6e4)throw new Error("Pattern too large for a link.");t=Hn(JSON.parse(Sr(kr(i),{maxOutputLength:2e6}).toString("utf8")))}else{let i=n.get("p")?JSON.parse(n.get("p")):{};t=Nn(n.get("t")??"reverse-tuck-end",i)}}catch(i){let r=i instanceof it?i.errors.join(" "):i.message;return new Response(`Cannot build this pattern: ${r}`,{status:400,headers:{"content-type":"text/plain; charset=utf-8"}})}let o=Fn(t,Lt(t),{viewerModule:Er});return new Response(o,{status:200,headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=3600"}})}function Wi(e){let n;try{if(e.length>6e4)throw new Error("Card too large for a link.");let t=JSON.parse(Sr(kr(e),{maxOutputLength:5e5}).toString("utf8")),{pattern:o,report:i}=eo(t);n=ln(o,i,{viewerModule:wr})}catch(t){let o=t instanceof je?t.errors.join(" "):t.message;return new Response(`Cannot build this card: ${o}`,{status:400,headers:{"content-type":"text/plain; charset=utf-8"}})}return new Response(n,{status:200,headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=3600"}})}var Dc=e=>Mr(e);export{Dc as GET};
