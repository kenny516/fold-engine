// fold-engine hosted server. Built from src/ and remote/src/ by `npm run build`.
var Er=Object.create;var Jn=Object.defineProperty;var Sr=Object.getOwnPropertyDescriptor;var kr=Object.getOwnPropertyNames;var Mr=Object.getPrototypeOf,$r=Object.prototype.hasOwnProperty;var Kn=(t,n)=>()=>{try{return n||t((n={exports:{}}).exports,n),n.exports}catch(e){throw n=0,e}};var Pr=(t,n,e,o)=>{if(n&&typeof n=="object"||typeof n=="function")for(let i of kr(n))!$r.call(t,i)&&i!==e&&Jn(t,i,{get:()=>n[i],enumerable:!(o=Sr(n,i))||o.enumerable});return t};var on=(t,n,e)=>(e=t!=null?Er(Mr(t)):{},Pr(n||!t||!t.__esModule?Jn(e,"default",{value:t,enumerable:!0}):e,t));var to=Kn((an,ln)=>{/**
 * splaytree v3.2.4
 * Fast Splay tree for Node and browser
 *
 * @author Alexander Milevski <alex@milevski.co>
 * @license MIT
 * @preserve
 */(function(t,n){typeof an=="object"&&typeof ln<"u"?ln.exports=n():typeof define=="function"&&define.amd?define([],n):(t=typeof globalThis<"u"?globalThis:t||self,t.SplayTree=n())})(an,function(){var t=class{constructor(p,f){this.next=null,this.key=p,this.data=f,this.left=null,this.right=null}};function n(p,f){return p>f?1:p<f?-1:0}function e(p,f,x){let v=new t(null,null),E=v,k=v;for(;;){let b=x(p,f.key);if(b<0){if(f.left===null)break;if(x(p,f.left.key)<0){let _=f.left;if(f.left=_.right,_.right=f,f=_,f.left===null)break}k.left=f,k=f,f=f.left}else if(b>0){if(f.right===null)break;if(x(p,f.right.key)>0){let _=f.right;if(f.right=_.left,_.left=f,f=_,f.right===null)break}E.right=f,E=f,f=f.right}else break}return E.right=f.left,k.left=f.right,f.left=v.right,f.right=v.left,f}function o(p,f,x,v){let E=new t(p,f);if(x===null)return E.left=E.right=null,E;x=e(p,x,v);let k=v(p,x.key);return k<0?(E.left=x.left,E.right=x,x.left=null):k>=0&&(E.right=x.right,E.left=x,x.right=null),E}function i(p,f,x){let v=null,E=null;if(f){f=e(p,f,x);let k=x(f.key,p);k===0?(v=f.left,E=f.right):k<0?(E=f.right,f.right=null,v=f):(v=f.left,f.left=null,E=f)}return{left:v,right:E}}function r(p,f,x){return f===null?p:(p===null||(f=e(p.key,f,x),f.left=p),f)}function s(p,f,x,v,E){if(p){v(`${f}${x?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 "}${E(p)}
`);let k=f+(x?"    ":"\u2502   ");p.left&&s(p.left,k,!1,v,E),p.right&&s(p.right,k,!0,v,E)}}var a=class{constructor(p=n){this._root=null,this._size=0,this._comparator=p}insert(p,f){return this._size++,this._root=o(p,f,this._root,this._comparator)}add(p,f){let x=new t(p,f);this._root===null&&(x.left=x.right=null,this._size++,this._root=x);let v=this._comparator,E=e(p,this._root,v),k=v(p,E.key);return k===0?this._root=E:(k<0?(x.left=E.left,x.right=E,E.left=null):k>0&&(x.right=E.right,x.left=E,E.right=null),this._size++,this._root=x),this._root}remove(p){this._root=this._remove(p,this._root,this._comparator)}_remove(p,f,x){let v;return f===null?null:(f=e(p,f,x),x(p,f.key)===0?(f.left===null?v=f.right:(v=e(p,f.left,x),v.right=f.right),this._size--,v):f)}pop(){let p=this._root;if(p){for(;p.left;)p=p.left;return this._root=e(p.key,this._root,this._comparator),this._root=this._remove(p.key,this._root,this._comparator),{key:p.key,data:p.data}}return null}findStatic(p){let f=this._root,x=this._comparator;for(;f;){let v=x(p,f.key);if(v===0)return f;f=v<0?f.left:f.right}return null}find(p){return this._root&&(this._root=e(p,this._root,this._comparator),this._comparator(p,this._root.key)!==0)?null:this._root}contains(p){let f=this._root,x=this._comparator;for(;f;){let v=x(p,f.key);if(v===0)return!0;f=v<0?f.left:f.right}return!1}forEach(p,f){let x=this._root,v=[],E=!1;for(;!E;)x===null?v.length===0?E=!0:(x=v.pop(),p.call(f,x),x=x.right):(v.push(x),x=x.left);return this}range(p,f,x,v){let E=[],k=this._comparator,b=this._root,_;for(;E.length!==0||b;)if(b)E.push(b),b=b.left;else{if(b=E.pop(),_=k(b.key,f),_>0)break;if(k(b.key,p)>=0&&x.call(v,b))return this;b=b.right}return this}keys(){let p=[];return this.forEach(({key:f})=>{p.push(f)}),p}values(){let p=[];return this.forEach(({data:f})=>{p.push(f)}),p}min(){return this._root?this.minNode(this._root).key:null}max(){return this._root?this.maxNode(this._root).key:null}minNode(p=this._root){if(p)for(;p.left;)p=p.left;return p}maxNode(p=this._root){if(p)for(;p.right;)p=p.right;return p}at(p){let f=this._root,x=!1,v=0,E=[];for(;!x;)if(f)E.push(f),f=f.left;else if(E.length>0){if(f=E.pop(),v===p)return f;v++,f=f.right}else x=!0;return null}next(p){let f=this._root,x=null;if(p.right){for(x=p.right;x.left;)x=x.left;return x}let v=this._comparator;for(;f;){let E=v(p.key,f.key);if(E===0)break;E<0?(x=f,f=f.left):f=f.right}return x}prev(p){let f=this._root,x=null;if(p.left!==null){for(x=p.left;x.right;)x=x.right;return x}let v=this._comparator;for(;f;){let E=v(p.key,f.key);if(E===0)break;E<0?f=f.left:(x=f,f=f.right)}return x}clear(){return this._root=null,this._size=0,this}toList(){return h(this._root)}load(p,f=[],x=!1){let v=p.length,E=this._comparator;if(x&&g(p,f,0,v-1,E),this._root===null)this._root=l(p,f,0,v),this._size=v;else{let k=m(this.toList(),u(p,f),E);v=this._size+v,this._root=d({head:k},0,v),this._size=v}return this}isEmpty(){return this._root===null}get size(){return this._size}get root(){return this._root}toString(p=f=>String(f.key)){let f=[];return s(this._root,"",!0,x=>f.push(x),p),f.join("")}update(p,f,x){let v=this._comparator;this._root===null?this._size++:(this._root=e(p,this._root,v),v(p,this._root.key)!==0&&this._size++);let{left:E,right:k}=i(p,this._root,v);v(p,f)<0?k=o(f,x,k,v):E=o(f,x,E,v),this._root=r(E,k,v)}split(p){return i(p,this._root,this._comparator)}*[Symbol.iterator](){let p=this._root,f=[],x=!1;for(;!x;)p===null?f.length===0?x=!0:(p=f.pop(),yield p,p=p.right):(f.push(p),p=p.left)}};function l(p,f,x,v){let E=v-x;if(E>0){let k=x+Math.floor(E/2),b=p[k],_=f[k],I=new t(b,_);return I.left=l(p,f,x,k),I.right=l(p,f,k+1,v),I}return null}function u(p,f){let x=new t(null,null),v=x;for(let E=0;E<p.length;E++)v=v.next=new t(p[E],f[E]);return v.next=null,x.next}function h(p){let f=p,x=[],v=!1,E=new t(null,null),k=E;for(;!v;)f?(x.push(f),f=f.left):x.length>0?(f=k=k.next=x.pop(),f=f.right):v=!0;return k.next=null,E.next}function d(p,f,x){let v=x-f;if(v>0){let E=f+Math.floor(v/2),k=d(p,f,E),b=p.head;return b.left=k,p.head=p.head.next,b.right=d(p,E+1,x),b}return null}function m(p,f,x){let v=new t(null,null),E=v,k=p,b=f;for(;k!==null&&b!==null;)x(k.key,b.key)<0?(E.next=k,k=k.next):(E.next=b,b=b.next),E=E.next;return k===null?b!==null&&(E.next=b):E.next=k,v.next}function g(p,f,x,v,E){if(x>=v)return;let k=p[x+v>>1],b=x-1,_=v+1;for(;;){do b++;while(E(p[b],k)<0);do _--;while(E(p[_],k)>0);if(b>=_)break;let I=p[b];p[b]=p[_],p[_]=I,I=f[b],f[b]=f[_],f[_]=I}g(p,f,x,_,E),g(p,f,_+1,v,E)}return a})});var Ft=Kn((qi,uo)=>{"use strict";var _r=to();function Ar(t){return t&&typeof t=="object"&&"default"in t?t:{default:t}}var xn=Ar(_r),ut=(t,n)=>t.ll.x<=n.x&&n.x<=t.ur.x&&t.ll.y<=n.y&&n.y<=t.ur.y,pn=(t,n)=>{if(n.ur.x<t.ll.x||t.ur.x<n.ll.x||n.ur.y<t.ll.y||t.ur.y<n.ll.y)return null;let e=t.ll.x<n.ll.x?n.ll.x:t.ll.x,o=t.ur.x<n.ur.x?t.ur.x:n.ur.x,i=t.ll.y<n.ll.y?n.ll.y:t.ll.y,r=t.ur.y<n.ur.y?t.ur.y:n.ur.y;return{ll:{x:e,y:i},ur:{x:o,y:r}}},Oe=Number.EPSILON;Oe===void 0&&(Oe=Math.pow(2,-52));var Tr=Oe*Oe,no=(t,n)=>{if(-Oe<t&&t<Oe&&-Oe<n&&n<Oe)return 0;let e=t-n;return e*e<Tr*t*n?0:t<n?-1:1},un=class{constructor(){this.reset()}reset(){this.xRounder=new Vt,this.yRounder=new Vt}round(n,e){return{x:this.xRounder.round(n),y:this.yRounder.round(e)}}},Vt=class{constructor(){this.tree=new xn.default,this.round(0)}round(n){let e=this.tree.add(n),o=this.tree.prev(e);if(o!==null&&no(e.key,o.key)===0)return this.tree.remove(n),o.key;let i=this.tree.next(e);return i!==null&&no(e.key,i.key)===0?(this.tree.remove(n),i.key):n}},dt=new un,Re=11102230246251565e-32,pe=134217729,Rr=(3+8*Re)*Re;function cn(t,n,e,o,i){let r,s,a,l,u=n[0],h=o[0],d=0,m=0;h>u==h>-u?(r=u,u=n[++d]):(r=h,h=o[++m]);let g=0;if(d<t&&m<e)for(h>u==h>-u?(s=u+r,a=r-(s-u),u=n[++d]):(s=h+r,a=r-(s-h),h=o[++m]),r=s,a!==0&&(i[g++]=a);d<t&&m<e;)h>u==h>-u?(s=r+u,l=s-r,a=r-(s-l)+(u-l),u=n[++d]):(s=r+h,l=s-r,a=r-(s-l)+(h-l),h=o[++m]),r=s,a!==0&&(i[g++]=a);for(;d<t;)s=r+u,l=s-r,a=r-(s-l)+(u-l),u=n[++d],r=s,a!==0&&(i[g++]=a);for(;m<e;)s=r+h,l=s-r,a=r-(s-l)+(h-l),h=o[++m],r=s,a!==0&&(i[g++]=a);return(r!==0||g===0)&&(i[g++]=r),g}function Ir(t,n){let e=n[0];for(let o=1;o<t;o++)e+=n[o];return e}function ht(t){return new Float64Array(t)}var Br=(3+16*Re)*Re,Lr=(2+12*Re)*Re,Nr=(9+64*Re)*Re*Re,Xe=ht(4),oo=ht(8),ro=ht(12),io=ht(16),de=ht(4);function Vr(t,n,e,o,i,r,s){let a,l,u,h,d,m,g,p,f,x,v,E,k,b,_,I,F,L,H=t-i,Q=e-i,U=n-r,M=o-r;b=H*M,m=pe*H,g=m-(m-H),p=H-g,m=pe*M,f=m-(m-M),x=M-f,_=p*x-(b-g*f-p*f-g*x),I=U*Q,m=pe*U,g=m-(m-U),p=U-g,m=pe*Q,f=m-(m-Q),x=Q-f,F=p*x-(I-g*f-p*f-g*x),v=_-F,d=_-v,Xe[0]=_-(v+d)+(d-F),E=b+v,d=E-b,k=b-(E-d)+(v-d),v=k-I,d=k-v,Xe[1]=k-(v+d)+(d-I),L=E+v,d=L-E,Xe[2]=E-(L-d)+(v-d),Xe[3]=L;let G=Ir(4,Xe),Y=Lr*s;if(G>=Y||-G>=Y||(d=t-H,a=t-(H+d)+(d-i),d=e-Q,u=e-(Q+d)+(d-i),d=n-U,l=n-(U+d)+(d-r),d=o-M,h=o-(M+d)+(d-r),a===0&&l===0&&u===0&&h===0)||(Y=Nr*s+Rr*Math.abs(G),G+=H*h+M*a-(U*u+Q*l),G>=Y||-G>=Y))return G;b=a*M,m=pe*a,g=m-(m-a),p=a-g,m=pe*M,f=m-(m-M),x=M-f,_=p*x-(b-g*f-p*f-g*x),I=l*Q,m=pe*l,g=m-(m-l),p=l-g,m=pe*Q,f=m-(m-Q),x=Q-f,F=p*x-(I-g*f-p*f-g*x),v=_-F,d=_-v,de[0]=_-(v+d)+(d-F),E=b+v,d=E-b,k=b-(E-d)+(v-d),v=k-I,d=k-v,de[1]=k-(v+d)+(d-I),L=E+v,d=L-E,de[2]=E-(L-d)+(v-d),de[3]=L;let X=cn(4,Xe,4,de,oo);b=H*h,m=pe*H,g=m-(m-H),p=H-g,m=pe*h,f=m-(m-h),x=h-f,_=p*x-(b-g*f-p*f-g*x),I=U*u,m=pe*U,g=m-(m-U),p=U-g,m=pe*u,f=m-(m-u),x=u-f,F=p*x-(I-g*f-p*f-g*x),v=_-F,d=_-v,de[0]=_-(v+d)+(d-F),E=b+v,d=E-b,k=b-(E-d)+(v-d),v=k-I,d=k-v,de[1]=k-(v+d)+(d-I),L=E+v,d=L-E,de[2]=E-(L-d)+(v-d),de[3]=L;let W=cn(X,oo,4,de,ro);b=a*h,m=pe*a,g=m-(m-a),p=a-g,m=pe*h,f=m-(m-h),x=h-f,_=p*x-(b-g*f-p*f-g*x),I=l*u,m=pe*l,g=m-(m-l),p=l-g,m=pe*u,f=m-(m-u),x=u-f,F=p*x-(I-g*f-p*f-g*x),v=_-F,d=_-v,de[0]=_-(v+d)+(d-F),E=b+v,d=E-b,k=b-(E-d)+(v-d),v=k-I,d=k-v,de[1]=k-(v+d)+(d-I),L=E+v,d=L-E,de[2]=E-(L-d)+(v-d),de[3]=L;let ne=cn(W,ro,4,de,io);return io[ne-1]}function Or(t,n,e,o,i,r){let s=(n-r)*(e-i),a=(t-i)*(o-r),l=s-a,u=Math.abs(s+a);return Math.abs(l)>=Br*u?l:-Vr(t,n,e,o,i,r,u)}var Nt=(t,n)=>t.x*n.y-t.y*n.x,po=(t,n)=>t.x*n.x+t.y*n.y,so=(t,n,e)=>{let o=Or(t.x,t.y,n.x,n.y,e.x,e.y);return o>0?-1:o<0?1:0},Ot=t=>Math.sqrt(po(t,t)),Cr=(t,n,e)=>{let o={x:n.x-t.x,y:n.y-t.y},i={x:e.x-t.x,y:e.y-t.y};return Nt(i,o)/Ot(i)/Ot(o)},zr=(t,n,e)=>{let o={x:n.x-t.x,y:n.y-t.y},i={x:e.x-t.x,y:e.y-t.y};return po(i,o)/Ot(i)/Ot(o)},ao=(t,n,e)=>n.y===0?null:{x:t.x+n.x/n.y*(e-t.y),y:e},lo=(t,n,e)=>n.x===0?null:{x:e,y:t.y+n.y/n.x*(e-t.x)},jr=(t,n,e,o)=>{if(n.x===0)return lo(e,o,t.x);if(o.x===0)return lo(t,n,e.x);if(n.y===0)return ao(e,o,t.y);if(o.y===0)return ao(t,n,e.y);let i=Nt(n,o);if(i==0)return null;let r={x:e.x-t.x,y:e.y-t.y},s=Nt(r,n)/i,a=Nt(r,o)/i,l=t.x+a*n.x,u=e.x+s*o.x,h=t.y+a*n.y,d=e.y+s*o.y,m=(l+u)/2,g=(h+d)/2;return{x:m,y:g}},ye=class t{static compare(n,e){let o=t.comparePoints(n.point,e.point);return o!==0?o:(n.point!==e.point&&n.link(e),n.isLeft!==e.isLeft?n.isLeft?1:-1:We.compare(n.segment,e.segment))}static comparePoints(n,e){return n.x<e.x?-1:n.x>e.x?1:n.y<e.y?-1:n.y>e.y?1:0}constructor(n,e){n.events===void 0?n.events=[this]:n.events.push(this),this.point=n,this.isLeft=e}link(n){if(n.point===this.point)throw new Error("Tried to link already linked events");let e=n.point.events;for(let o=0,i=e.length;o<i;o++){let r=e[o];this.point.events.push(r),r.point=this.point}this.checkForConsuming()}checkForConsuming(){let n=this.point.events.length;for(let e=0;e<n;e++){let o=this.point.events[e];if(o.segment.consumedBy===void 0)for(let i=e+1;i<n;i++){let r=this.point.events[i];r.consumedBy===void 0&&o.otherSE.point.events===r.otherSE.point.events&&o.segment.consume(r.segment)}}}getAvailableLinkedEvents(){let n=[];for(let e=0,o=this.point.events.length;e<o;e++){let i=this.point.events[e];i!==this&&!i.segment.ringOut&&i.segment.isInResult()&&n.push(i)}return n}getLeftmostComparator(n){let e=new Map,o=i=>{let r=i.otherSE;e.set(i,{sine:Cr(this.point,n.point,r.point),cosine:zr(this.point,n.point,r.point)})};return(i,r)=>{e.has(i)||o(i),e.has(r)||o(r);let{sine:s,cosine:a}=e.get(i),{sine:l,cosine:u}=e.get(r);return s>=0&&l>=0?a<u?1:a>u?-1:0:s<0&&l<0?a<u?-1:a>u?1:0:l<s?-1:l>s?1:0}}},Fr=0,We=class t{static compare(n,e){let o=n.leftSE.point.x,i=e.leftSE.point.x,r=n.rightSE.point.x,s=e.rightSE.point.x;if(s<o)return 1;if(r<i)return-1;let a=n.leftSE.point.y,l=e.leftSE.point.y,u=n.rightSE.point.y,h=e.rightSE.point.y;if(o<i){if(l<a&&l<u)return 1;if(l>a&&l>u)return-1;let d=n.comparePoint(e.leftSE.point);if(d<0)return 1;if(d>0)return-1;let m=e.comparePoint(n.rightSE.point);return m!==0?m:-1}if(o>i){if(a<l&&a<h)return-1;if(a>l&&a>h)return 1;let d=e.comparePoint(n.leftSE.point);if(d!==0)return d;let m=n.comparePoint(e.rightSE.point);return m<0?1:m>0?-1:1}if(a<l)return-1;if(a>l)return 1;if(r<s){let d=e.comparePoint(n.rightSE.point);if(d!==0)return d}if(r>s){let d=n.comparePoint(e.rightSE.point);if(d<0)return 1;if(d>0)return-1}if(r!==s){let d=u-a,m=r-o,g=h-l,p=s-i;if(d>m&&g<p)return 1;if(d<m&&g>p)return-1}return r>s?1:r<s||u<h?-1:u>h?1:n.id<e.id?-1:n.id>e.id?1:0}constructor(n,e,o,i){this.id=++Fr,this.leftSE=n,n.segment=this,n.otherSE=e,this.rightSE=e,e.segment=this,e.otherSE=n,this.rings=o,this.windings=i}static fromRing(n,e,o){let i,r,s,a=ye.comparePoints(n,e);if(a<0)i=n,r=e,s=1;else if(a>0)i=e,r=n,s=-1;else throw new Error(`Tried to create degenerate segment at [${n.x}, ${n.y}]`);let l=new ye(i,!0),u=new ye(r,!1);return new t(l,u,[o],[s])}replaceRightSE(n){this.rightSE=n,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let n=this.leftSE.point.y,e=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:n<e?n:e},ur:{x:this.rightSE.point.x,y:n>e?n:e}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(n){return n.x===this.leftSE.point.x&&n.y===this.leftSE.point.y||n.x===this.rightSE.point.x&&n.y===this.rightSE.point.y}comparePoint(n){if(this.isAnEndpoint(n))return 0;let e=this.leftSE.point,o=this.rightSE.point,i=this.vector();if(e.x===o.x)return n.x===e.x?0:n.x<e.x?1:-1;let r=(n.y-e.y)/i.y,s=e.x+r*i.x;if(n.x===s)return 0;let a=(n.x-e.x)/i.x,l=e.y+a*i.y;return n.y===l?0:n.y<l?-1:1}getIntersection(n){let e=this.bbox(),o=n.bbox(),i=pn(e,o);if(i===null)return null;let r=this.leftSE.point,s=this.rightSE.point,a=n.leftSE.point,l=n.rightSE.point,u=ut(e,a)&&this.comparePoint(a)===0,h=ut(o,r)&&n.comparePoint(r)===0,d=ut(e,l)&&this.comparePoint(l)===0,m=ut(o,s)&&n.comparePoint(s)===0;if(h&&u)return m&&!d?s:!m&&d?l:null;if(h)return d&&r.x===l.x&&r.y===l.y?null:r;if(u)return m&&s.x===a.x&&s.y===a.y?null:a;if(m&&d)return null;if(m)return s;if(d)return l;let g=jr(r,this.vector(),a,n.vector());return g===null||!ut(i,g)?null:dt.round(g.x,g.y)}split(n){let e=[],o=n.events!==void 0,i=new ye(n,!0),r=new ye(n,!1),s=this.rightSE;this.replaceRightSE(r),e.push(r),e.push(i);let a=new t(i,s,this.rings.slice(),this.windings.slice());return ye.comparePoints(a.leftSE.point,a.rightSE.point)>0&&a.swapEvents(),ye.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),o&&(i.checkForConsuming(),r.checkForConsuming()),e}swapEvents(){let n=this.rightSE;this.rightSE=this.leftSE,this.leftSE=n,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let e=0,o=this.windings.length;e<o;e++)this.windings[e]*=-1}consume(n){let e=this,o=n;for(;e.consumedBy;)e=e.consumedBy;for(;o.consumedBy;)o=o.consumedBy;let i=t.compare(e,o);if(i!==0){if(i>0){let r=e;e=o,o=r}if(e.prev===o){let r=e;e=o,o=r}for(let r=0,s=o.rings.length;r<s;r++){let a=o.rings[r],l=o.windings[r],u=e.rings.indexOf(a);u===-1?(e.rings.push(a),e.windings.push(l)):e.windings[u]+=l}o.rings=null,o.windings=null,o.consumedBy=e,o.leftSE.consumedBy=e.leftSE,o.rightSE.consumedBy=e.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let n=this.prev.consumedBy||this.prev;this._beforeState=n.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let n=this.beforeState();this._afterState={rings:n.rings.slice(0),windings:n.windings.slice(0),multiPolys:[]};let e=this._afterState.rings,o=this._afterState.windings,i=this._afterState.multiPolys;for(let a=0,l=this.rings.length;a<l;a++){let u=this.rings[a],h=this.windings[a],d=e.indexOf(u);d===-1?(e.push(u),o.push(h)):o[d]+=h}let r=[],s=[];for(let a=0,l=e.length;a<l;a++){if(o[a]===0)continue;let u=e[a],h=u.poly;if(s.indexOf(h)===-1)if(u.isExterior)r.push(h);else{s.indexOf(h)===-1&&s.push(h);let d=r.indexOf(u.poly);d!==-1&&r.splice(d,1)}}for(let a=0,l=r.length;a<l;a++){let u=r[a].multiPoly;i.indexOf(u)===-1&&i.push(u)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let n=this.beforeState().multiPolys,e=this.afterState().multiPolys;switch(Se.type){case"union":{let o=n.length===0,i=e.length===0;this._isInResult=o!==i;break}case"intersection":{let o,i;n.length<e.length?(o=n.length,i=e.length):(o=e.length,i=n.length),this._isInResult=i===Se.numMultiPolys&&o<i;break}case"xor":{let o=Math.abs(n.length-e.length);this._isInResult=o%2===1;break}case"difference":{let o=i=>i.length===1&&i[0].isSubject;this._isInResult=o(n)!==o(e);break}default:throw new Error(`Unrecognized operation type found ${Se.type}`)}return this._isInResult}},Ct=class{constructor(n,e,o){if(!Array.isArray(n)||n.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=e,this.isExterior=o,this.segments=[],typeof n[0][0]!="number"||typeof n[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let i=dt.round(n[0][0],n[0][1]);this.bbox={ll:{x:i.x,y:i.y},ur:{x:i.x,y:i.y}};let r=i;for(let s=1,a=n.length;s<a;s++){if(typeof n[s][0]!="number"||typeof n[s][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let l=dt.round(n[s][0],n[s][1]);l.x===r.x&&l.y===r.y||(this.segments.push(We.fromRing(r,l,this)),l.x<this.bbox.ll.x&&(this.bbox.ll.x=l.x),l.y<this.bbox.ll.y&&(this.bbox.ll.y=l.y),l.x>this.bbox.ur.x&&(this.bbox.ur.x=l.x),l.y>this.bbox.ur.y&&(this.bbox.ur.y=l.y),r=l)}(i.x!==r.x||i.y!==r.y)&&this.segments.push(We.fromRing(r,i,this))}getSweepEvents(){let n=[];for(let e=0,o=this.segments.length;e<o;e++){let i=this.segments[e];n.push(i.leftSE),n.push(i.rightSE)}return n}},dn=class{constructor(n,e){if(!Array.isArray(n))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new Ct(n[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let o=1,i=n.length;o<i;o++){let r=new Ct(n[o],this,!1);r.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=r.bbox.ll.x),r.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=r.bbox.ll.y),r.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=r.bbox.ur.x),r.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=r.bbox.ur.y),this.interiorRings.push(r)}this.multiPoly=e}getSweepEvents(){let n=this.exteriorRing.getSweepEvents();for(let e=0,o=this.interiorRings.length;e<o;e++){let i=this.interiorRings[e].getSweepEvents();for(let r=0,s=i.length;r<s;r++)n.push(i[r])}return n}},zt=class{constructor(n,e){if(!Array.isArray(n))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof n[0][0][0]=="number"&&(n=[n])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let o=0,i=n.length;o<i;o++){let r=new dn(n[o],this);r.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=r.bbox.ll.x),r.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=r.bbox.ll.y),r.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=r.bbox.ur.x),r.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=r.bbox.ur.y),this.polys.push(r)}this.isSubject=e}getSweepEvents(){let n=[];for(let e=0,o=this.polys.length;e<o;e++){let i=this.polys[e].getSweepEvents();for(let r=0,s=i.length;r<s;r++)n.push(i[r])}return n}},hn=class t{static factory(n){let e=[];for(let o=0,i=n.length;o<i;o++){let r=n[o];if(!r.isInResult()||r.ringOut)continue;let s=null,a=r.leftSE,l=r.rightSE,u=[a],h=a.point,d=[];for(;s=a,a=l,u.push(a),a.point!==h;)for(;;){let m=a.getAvailableLinkedEvents();if(m.length===0){let f=u[0].point,x=u[u.length-1].point;throw new Error(`Unable to complete output ring starting at [${f.x}, ${f.y}]. Last matching segment found ends at [${x.x}, ${x.y}].`)}if(m.length===1){l=m[0].otherSE;break}let g=null;for(let f=0,x=d.length;f<x;f++)if(d[f].point===a.point){g=f;break}if(g!==null){let f=d.splice(g)[0],x=u.splice(f.index);x.unshift(x[0].otherSE),e.push(new t(x.reverse()));continue}d.push({index:u.length,point:a.point});let p=a.getLeftmostComparator(s);l=m.sort(p)[0].otherSE;break}e.push(new t(u))}return e}constructor(n){this.events=n;for(let e=0,o=n.length;e<o;e++)n[e].segment.ringOut=this;this.poly=null}getGeom(){let n=this.events[0].point,e=[n];for(let u=1,h=this.events.length-1;u<h;u++){let d=this.events[u].point,m=this.events[u+1].point;so(d,n,m)!==0&&(e.push(d),n=d)}if(e.length===1)return null;let o=e[0],i=e[1];so(o,n,i)===0&&e.shift(),e.push(e[0]);let r=this.isExteriorRing()?1:-1,s=this.isExteriorRing()?0:e.length-1,a=this.isExteriorRing()?e.length:-1,l=[];for(let u=s;u!=a;u+=r)l.push([e[u].x,e[u].y]);return l}isExteriorRing(){if(this._isExteriorRing===void 0){let n=this.enclosingRing();this._isExteriorRing=n?!n.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let n=this.events[0];for(let i=1,r=this.events.length;i<r;i++){let s=this.events[i];ye.compare(n,s)>0&&(n=s)}let e=n.segment.prevInResult(),o=e?e.prevInResult():null;for(;;){if(!e)return null;if(!o)return e.ringOut;if(o.ringOut!==e.ringOut)return o.ringOut.enclosingRing()!==e.ringOut?e.ringOut:e.ringOut.enclosingRing();e=o.prevInResult(),o=e?e.prevInResult():null}}},jt=class{constructor(n){this.exteriorRing=n,n.poly=this,this.interiorRings=[]}addInterior(n){this.interiorRings.push(n),n.poly=this}getGeom(){let n=[this.exteriorRing.getGeom()];if(n[0]===null)return null;for(let e=0,o=this.interiorRings.length;e<o;e++){let i=this.interiorRings[e].getGeom();i!==null&&n.push(i)}return n}},fn=class{constructor(n){this.rings=n,this.polys=this._composePolys(n)}getGeom(){let n=[];for(let e=0,o=this.polys.length;e<o;e++){let i=this.polys[e].getGeom();i!==null&&n.push(i)}return n}_composePolys(n){let e=[];for(let o=0,i=n.length;o<i;o++){let r=n[o];if(!r.poly)if(r.isExteriorRing())e.push(new jt(r));else{let s=r.enclosingRing();s.poly||e.push(new jt(s)),s.poly.addInterior(r)}}return e}},mn=class{constructor(n){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:We.compare;this.queue=n,this.tree=new xn.default(e),this.segments=[]}process(n){let e=n.segment,o=[];if(n.consumedBy)return n.isLeft?this.queue.remove(n.otherSE):this.tree.remove(e),o;let i=n.isLeft?this.tree.add(e):this.tree.find(e);if(!i)throw new Error(`Unable to find segment #${e.id} [${e.leftSE.point.x}, ${e.leftSE.point.y}] -> [${e.rightSE.point.x}, ${e.rightSE.point.y}] in SweepLine tree.`);let r=i,s=i,a,l;for(;a===void 0;)r=this.tree.prev(r),r===null?a=null:r.key.consumedBy===void 0&&(a=r.key);for(;l===void 0;)s=this.tree.next(s),s===null?l=null:s.key.consumedBy===void 0&&(l=s.key);if(n.isLeft){let u=null;if(a){let d=a.getIntersection(e);if(d!==null&&(e.isAnEndpoint(d)||(u=d),!a.isAnEndpoint(d))){let m=this._splitSafely(a,d);for(let g=0,p=m.length;g<p;g++)o.push(m[g])}}let h=null;if(l){let d=l.getIntersection(e);if(d!==null&&(e.isAnEndpoint(d)||(h=d),!l.isAnEndpoint(d))){let m=this._splitSafely(l,d);for(let g=0,p=m.length;g<p;g++)o.push(m[g])}}if(u!==null||h!==null){let d=null;u===null?d=h:h===null?d=u:d=ye.comparePoints(u,h)<=0?u:h,this.queue.remove(e.rightSE),o.push(e.rightSE);let m=e.split(d);for(let g=0,p=m.length;g<p;g++)o.push(m[g])}o.length>0?(this.tree.remove(e),o.push(n)):(this.segments.push(e),e.prev=a)}else{if(a&&l){let u=a.getIntersection(l);if(u!==null){if(!a.isAnEndpoint(u)){let h=this._splitSafely(a,u);for(let d=0,m=h.length;d<m;d++)o.push(h[d])}if(!l.isAnEndpoint(u)){let h=this._splitSafely(l,u);for(let d=0,m=h.length;d<m;d++)o.push(h[d])}}}this.tree.remove(e)}return o}_splitSafely(n,e){this.tree.remove(n);let o=n.rightSE;this.queue.remove(o);let i=n.split(e);return i.push(o),n.consumedBy===void 0&&this.tree.add(n),i}},co=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,Hr=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6,gn=class{run(n,e,o){Se.type=n,dt.reset();let i=[new zt(e,!0)];for(let d=0,m=o.length;d<m;d++)i.push(new zt(o[d],!1));if(Se.numMultiPolys=i.length,Se.type==="difference"){let d=i[0],m=1;for(;m<i.length;)pn(i[m].bbox,d.bbox)!==null?m++:i.splice(m,1)}if(Se.type==="intersection")for(let d=0,m=i.length;d<m;d++){let g=i[d];for(let p=d+1,f=i.length;p<f;p++)if(pn(g.bbox,i[p].bbox)===null)return[]}let r=new xn.default(ye.compare);for(let d=0,m=i.length;d<m;d++){let g=i[d].getSweepEvents();for(let p=0,f=g.length;p<f;p++)if(r.insert(g[p]),r.size>co)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let s=new mn(r),a=r.size,l=r.pop();for(;l;){let d=l.key;if(r.size===a){let g=d.segment;throw new Error(`Unable to pop() ${d.isLeft?"left":"right"} SweepEvent [${d.point.x}, ${d.point.y}] from segment #${g.id} [${g.leftSE.point.x}, ${g.leftSE.point.y}] -> [${g.rightSE.point.x}, ${g.rightSE.point.y}] from queue.`)}if(r.size>co)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(s.segments.length>Hr)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let m=s.process(d);for(let g=0,p=m.length;g<p;g++){let f=m[g];f.consumedBy===void 0&&r.insert(f)}a=r.size,l=r.pop()}dt.reset();let u=hn.factory(s.segments);return new fn(u).getGeom()}},Se=new gn,Dr=function(t){for(var n=arguments.length,e=new Array(n>1?n-1:0),o=1;o<n;o++)e[o-1]=arguments[o];return Se.run("union",t,e)},Yr=function(t){for(var n=arguments.length,e=new Array(n>1?n-1:0),o=1;o<n;o++)e[o-1]=arguments[o];return Se.run("intersection",t,e)},qr=function(t){for(var n=arguments.length,e=new Array(n>1?n-1:0),o=1;o<n;o++)e[o-1]=arguments[o];return Se.run("xor",t,e)},Gr=function(t){for(var n=arguments.length,e=new Array(n>1?n-1:0),o=1;o<n;o++)e[o-1]=arguments[o];return Se.run("difference",t,e)},Ur={union:Dr,intersection:Yr,xor:qr,difference:Gr};uo.exports=Ur});import{deflateRawSync as dc,inflateRawSync as gr}from"node:zlib";var D=(t,n)=>[t[0]-n[0],t[1]-n[1]],ee=(t,n)=>[t[0]+n[0],t[1]+n[1]],J=(t,n)=>[t[0]*n,t[1]*n],Ee=(t,n)=>t[0]*n[0]+t[1]*n[1],ie=(t,n)=>t[0]*n[1]-t[1]*n[0],Bt=t=>Math.hypot(t[0],t[1]),ae=(t,n)=>Bt(D(t,n)),ce=t=>{let n=Bt(t);return n<1e-6?[0,0]:[t[0]/n,t[1]/n]},re=(t,n)=>[t[0]-n[0],t[1]-n[1],t[2]-n[2]],eo=(t,n)=>[t[0]+n[0],t[1]+n[1],t[2]+n[2]],rn=(t,n)=>[t[0]*n,t[1]*n,t[2]*n],se=(t,n)=>t[0]*n[0]+t[1]*n[1]+t[2]*n[2],le=(t,n)=>[t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0]],Ne=t=>Math.hypot(t[0],t[1],t[2]),$e=(t,n)=>Ne(re(t,n)),pt=t=>{let n=Ne(t);return n<1e-6?[0,0,0]:[t[0]/n,t[1]/n,t[2]/n]},Ae={r:[1,0,0,0,1,0,0,0,1],t:[0,0,0]};function me(t,n){let e=t.r;return[e[0]*n[0]+e[1]*n[1]+e[2]*n[2]+t.t[0],e[3]*n[0]+e[4]*n[1]+e[5]*n[2]+t.t[1],e[6]*n[0]+e[7]*n[1]+e[8]*n[2]+t.t[2]]}function sn(t,n){let e=t.r;return[e[0]*n[0]+e[1]*n[1]+e[2]*n[2],e[3]*n[0]+e[4]*n[1]+e[5]*n[2],e[6]*n[0]+e[7]*n[1]+e[8]*n[2]]}function Te(t,n){let e=t.r,o=n.r;return{r:[e[0]*o[0]+e[1]*o[3]+e[2]*o[6],e[0]*o[1]+e[1]*o[4]+e[2]*o[7],e[0]*o[2]+e[1]*o[5]+e[2]*o[8],e[3]*o[0]+e[4]*o[3]+e[5]*o[6],e[3]*o[1]+e[4]*o[4]+e[5]*o[7],e[3]*o[2]+e[4]*o[5]+e[5]*o[8],e[6]*o[0]+e[7]*o[3]+e[8]*o[6],e[6]*o[1]+e[7]*o[4]+e[8]*o[7],e[6]*o[2]+e[7]*o[5]+e[8]*o[8]],t:me(t,n.t)}}function Ve(t,n,e){let[o,i,r]=pt(n),s=Math.cos(e),a=Math.sin(e),l=1-s,u=[s+o*o*l,o*i*l-r*a,o*r*l+i*a,i*o*l+r*a,s+i*i*l,i*r*l-o*a,r*o*l-i*a,r*i*l+o*a,s+r*r*l],h=me({r:u,t:[0,0,0]},t);return{r:u,t:re(t,h)}}function Lt(t){return{r:[1,0,0,0,1,0,0,0,1],t}}var be=(t,n=0)=>[t[0],t[1],n];var Gt=on(Ft(),1);var gt=new Set,bn=[],yn=!1,xo=0,Mn=0;function $n(t,n,e=2){let o=n&&n.length,i=o?n[0]*e:t.length;gt.size&&gt.clear(),xo=Mn=0;let r=bo(t,0,i,e,!0),s=[];if(!r||r.next===r.prev)return s;let a=0,l=0,u=0;if(o&&(r=Kr(t,n,r,e)),t.length>80*e){a=t[0],l=t[1];let h=a,d=l;for(let m=e;m<i;m+=e){let g=t[m],p=t[m+1];g<a&&(a=g),p<l&&(l=p),g>h&&(h=g),p>d&&(d=p)}u=Math.max(h-a,d-l),u=u!==0?32767/u:0}for(ho(r,s,a,l,u);bn.length;)ho(bn.pop(),s,a,l,u);return s}function bo(t,n,e,o,i){let r=null,s=di(t,n,e,o);if(xo+=i?Math.abs(s):-Math.abs(s),i===s>0)for(let a=n;a<e;a+=o)r=go(a/o|0,t[a],t[a+1],r);else for(let a=e-o;a>=n;a-=o)r=go(a/o|0,t[a],t[a+1],r);return r&&xt(r,r.next)&&(yt(r),r=r.next),r}function He(t,n=t){let e=n===t,o=t,i;do i=!1,o!==o.next&&(gt.size===0||!gt.has(o))&&(xt(o,o.next)||te(o.prev,o,o.next)===0)?((e||o===n)&&(n=o.prev),yn=!0,yt(o),o=o.prev,i=!0):(e||o!==n)&&(o=o.next,i=!e);while(i||o!==n);return n}function ho(t,n,e,o,i){i&&si(t,e,o,i);let r=t,s=!1,a=i?Xr(t):!1,l=0;for(;t.prev!==t.next;){let u=t.prev,h=t.next,d=te(u,t,h);if(d<0&&(a||(i?Qr(t,e,o,i):Wr(t)))){n.push(u.i,t.i,h.i),l-=d,yt(t),t=h,r=h;continue}if(a=!1,t=h,t===r){if(yn=!1,t=He(t),yn){r=t;continue}if(!s){t=Zr(t,n),r=t,s=!0;continue}Jr(t);break}}Mn+=l}function Xr(t){let n=t;do{if(te(n.prev,n,n.next)>=0)return!1;n=n.next}while(n!==t);return!0}function Wr(t){let n=t.prev,e=t,o=t.next,i=n.x,r=e.x,s=o.x,a=n.y,l=e.y,u=o.y,h=Math.min(i,r,s),d=Math.min(a,l,u),m=Math.max(i,r,s),g=Math.max(a,l,u),p=o.next;for(;p!==n;){if(p.x>=h&&p.x<=m&&p.y>=d&&p.y<=g&&!(i===p.x&&a===p.y)&&qt(i,a,r,l,s,u,p.x,p.y)&&te(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Qr(t,n,e,o){let i=t.prev,r=t,s=t.next,a=i.x,l=r.x,u=s.x,h=i.y,d=r.y,m=s.y,g=Math.min(a,l,u),p=Math.min(h,d,m),f=Math.max(a,l,u),x=Math.max(h,d,m),v=Sn(g,p,n,e,o),E=Sn(f,x,n,e,o),k=t.prevZ;for(;k&&k.z>=v;){if(k.x>=g&&k.x<=f&&k.y>=p&&k.y<=x&&k!==s&&!(a===k.x&&h===k.y)&&qt(a,h,l,d,u,m,k.x,k.y)&&te(k.prev,k,k.next)>=0)return!1;k=k.prevZ}let b=t.nextZ;for(;b&&b.z<=E;){if(b.x>=g&&b.x<=f&&b.y>=p&&b.y<=x&&b!==s&&!(a===b.x&&h===b.y)&&qt(a,h,l,d,u,m,b.x,b.y)&&te(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Zr(t,n){let e=t,o=!1;do{let i=e.prev,r=e.next.next;wo(i,e,e.next,r,!1)&&bt(i,r)&&bt(r,i)&&(n.push(i.i,e.i,r.i),Mn+=Math.abs(te(i,e,r)),yt(e),yt(e.next),e=t=r,o=!0),e=e.next}while(e!==t);return o?He(e):e}function Jr(t){let n=t;do{let e=n.next.next;for(;e!==n.prev;){if(n.i!==e.i&&ci(n,e)){let o=Eo(n,e);n=He(n,n.next),o=He(o,o.next),bn.push(o,n);return}e=e.next}n=n.next}while(n!==t)}var vn=!1;function Kr(t,n,e,o){let i=[];for(let r=0,s=n.length;r<s;r++){let a=n[r]*o,l=r<s-1?n[r+1]*o:t.length,u=bo(t,a,l,o,!1);u===u.next&&gt.add(u),i.push(li(u))}i.sort(ei),ni(t.length/o,n.length),vo(e,e),vn=!0;for(let r=0;r<i.length;r++)e=ti(i[r],e);return vn=!1,He(e)}function ei(t,n){return t.x-n.x||t.y-n.y||(t.next.y-t.y)/(t.next.x-t.x)-(n.next.y-n.y)/(n.next.x-n.x)}function ti(t,n){let e=ri(t,n);if(!e)return n;let o=Eo(e,t),i=o.next;vo(e,i.next),He(o.prev,o);let r=e.prev;return te(r,e,t)===0&&(r.x-e.x)*(t.x-e.x)+(r.y-e.y)*(t.y-e.y)<0?e:He(e,e.next)}var yo=16,oe=new Float64Array(0),Yt=0,wn=[],En=[];function ni(t,n){let e=Math.ceil((t+2*n)/yo)+n+2;oe.length<e*4&&(oe=new Float64Array(e*4)),Yt=0}function vo(t,n){let e=t;do{let o=Yt++;wn[o]=e;let i=e.x,r=e.y,s=e.x,a=e.y,l=0;do{let h=e.next;e.z=o,h.x<i&&(i=h.x),h.x>s&&(s=h.x),h.y<r&&(r=h.y),h.y>a&&(a=h.y),e=h}while(++l<yo&&e!==n);En[o]=e;let u=o*4;oe[u]=i,oe[u+1]=r,oe[u+2]=s,oe[u+3]=a}while(e!==n)}function oi(t,n){let e=t.z*4;n.x<oe[e]&&(oe[e]=n.x),n.y<oe[e+1]&&(oe[e+1]=n.y),n.x>oe[e+2]&&(oe[e+2]=n.x),n.y>oe[e+3]&&(oe[e+3]=n.y)}function fo(t){let n=En[t];for(;n.prev.next!==n;)n=n.next;return En[t]=n,n}function mo(t){let n=wn[t];for(;n.prev.next!==n;)n=n.next;return wn[t]=n,n}function ri(t,n){let e=n,o=t.x,i=t.y,r=-1/0,s;if(xt(t,e))return e;for(let m=0,g=0;m<Yt;m++,g+=4){if(i<oe[g+1]||i>oe[g+3]||oe[g]>o||oe[g+2]<=r)continue;let p=fo(m);e=mo(m);do{if(xt(t,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=o&&f>r&&(r=f,s=e.x<e.next.x?e:e.next,f===o))return s}e=e.next}while(e!==p)}if(!s)return null;let a=s.x,l=s.y,u=Math.min(i,l),h=Math.max(i,l),d=1/0;for(let m=0,g=0;m<Yt;m++,g+=4){if(oe[g+2]<a||oe[g]>o||oe[g+3]<u||oe[g+1]>h)continue;let p=fo(m);e=mo(m);do{if(o>=e.x&&e.x>=a&&o!==e.x&&qt(i<l?o:r,i,a,l,i<l?r:o,i,e.x,e.y)){let f=Math.abs(i-e.y)/(o-e.x);(bt(e,t)||e.y===i&&e.next.y===i&&e.next.x>o)&&(f<d||f===d&&(e.x>s.x||e.x===s.x&&ii(s,e)))&&(s=e,d=f)}e=e.next}while(e!==p)}return s}function ii(t,n){return te(t.prev,t,n.prev)<0&&te(n.next,t,t.next)<0}var ge=[],Qe=[],Fe=new Uint32Array(0),ft=new Uint32Array(0),mt=new Uint32Array(256);function si(t,n,e,o){let i=t,r=0;do i.z=Sn(i.x,i.y,n,e,o),ge[r++]=i,i=i.next;while(i!==t);ai(r);let s=null;for(let a=0;a<r;a++){let l=ge[a];l.prevZ=s,s&&(s.nextZ=l),s=l}s.nextZ=null,ge.fill(null,0,r),Qe.fill(null,0,r)}function ai(t){if(t<=32){for(let n=1;n<t;n++){let e=ge[n],o=e.z,i=n-1;for(;i>=0&&ge[i].z>o;)ge[i+1]=ge[i],i--;ge[i+1]=e}return}Fe.length<t&&(Fe=new Uint32Array(t),ft=new Uint32Array(t),Qe=new Array(t));for(let n=0;n<t;n++)Fe[n]=ge[n].z;Ht(t,ge,Fe,Qe,ft,0),Ht(t,Qe,ft,ge,Fe,8),Ht(t,ge,Fe,Qe,ft,16),Ht(t,Qe,ft,ge,Fe,24)}function Ht(t,n,e,o,i,r){mt.fill(0);for(let a=0;a<t;a++)mt[e[a]>>>r&255]++;let s=0;for(let a=0;a<256;a++){let l=mt[a];mt[a]=s,s+=l}for(let a=0;a<t;a++){let l=e[a],u=mt[l>>>r&255]++;o[u]=n[a],i[u]=l}}function Sn(t,n,e,o,i){return t=(t-e)*i|0,n=(n-o)*i|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t|n<<1}function li(t){let n=t,e=t;do(n.x<e.x||n.x===e.x&&n.y<e.y)&&(e=n),n=n.next;while(n!==t);return e}function qt(t,n,e,o,i,r,s,a){return(i-s)*(n-a)>=(t-s)*(r-a)&&(t-s)*(o-a)>=(e-s)*(n-a)&&(e-s)*(r-a)>=(i-s)*(o-a)}function ci(t,n){let e=xt(t,n)&&te(t.prev,t,t.next)>0&&te(n.prev,n,n.next)>0;return t.next.i!==n.i&&(e||bt(t,n)&&bt(n,t)&&(te(t.prev,t,n.prev)!==0||te(t,n.prev,n)!==0))&&!pi(t,n)&&(e||ui(t,n))}function te(t,n,e){return(n.y-t.y)*(e.x-n.x)-(n.x-t.x)*(e.y-n.y)}function xt(t,n){return t.x===n.x&&t.y===n.y}function wo(t,n,e,o,i=!0){let r=te(t,n,e),s=te(t,n,o),a=te(e,o,t),l=te(e,o,n);return(r>0&&s<0||r<0&&s>0)&&(a>0&&l<0||a<0&&l>0)?!0:i?!!(r===0&&Dt(t,e,n)||s===0&&Dt(t,o,n)||a===0&&Dt(e,t,o)||l===0&&Dt(e,n,o)):!1}function Dt(t,n,e){return n.x<=Math.max(t.x,e.x)&&n.x>=Math.min(t.x,e.x)&&n.y<=Math.max(t.y,e.y)&&n.y>=Math.min(t.y,e.y)}function pi(t,n){let e=Math.min(t.x,n.x),o=Math.max(t.x,n.x),i=Math.min(t.y,n.y),r=Math.max(t.y,n.y),s=t;do{let a=s.next;if(s.x>o&&a.x>o||s.x<e&&a.x<e||s.y>r&&a.y>r||s.y<i&&a.y<i){s=a;continue}if(s.i!==t.i&&a.i!==t.i&&s.i!==n.i&&a.i!==n.i&&wo(s,a,t,n))return!0;s=a}while(s!==t);return!1}function bt(t,n){return te(t.prev,t,t.next)<0?te(t,n,t.next)>=0&&te(t,t.prev,n)>=0:te(t,n,t.prev)<0||te(t,t.next,n)<0}function ui(t,n){let e=t,o=!1,i=(t.x+n.x)/2,r=(t.y+n.y)/2;do{let s=e.next;e.y>r!=s.y>r&&i<(s.x-e.x)*(r-e.y)/(s.y-e.y)+e.x&&(o=!o),e=s}while(e!==t);return o}function Eo(t,n){let e=kn(t.i,t.x,t.y),o=kn(n.i,n.x,n.y),i=t.next,r=n.prev;return t.next=n,n.prev=t,e.next=i,i.prev=e,o.next=e,e.prev=o,r.next=o,o.prev=r,o}function go(t,n,e,o){let i=kn(t,n,e);return o?(i.next=o.next,i.prev=o,o.next.prev=i,o.next=i):(i.prev=i,i.next=i),i}function yt(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ),vn&&oi(t.prev,t.next)}function kn(t,n,e){return{i:t,x:n,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function di(t,n,e,o){let i=t[n+1],r=0;for(let s=n,a=e-o;s<e;s+=o)r+=(t[a]-t[s])*(t[s+1]-i+(t[a+1]-i)),a=s;return r}function Ut(t){let n=0;for(let e=0;e<t.length;e++){let o=t[e],i=t[(e+1)%t.length];n+=o[0]*i[1]-i[0]*o[1]}return n/2}var he=t=>Math.abs(Ut(t));function _n(t){return Ut(t)<0?[...t].reverse():t}function Et(t){let n=0,e=0,o=0;for(let i=0;i<t.length;i++){let r=t[i],s=t[(i+1)%t.length],a=r[0]*s[1]-s[0]*r[1];n+=(r[0]+s[0])*a,e+=(r[1]+s[1])*a,o+=a}if(Math.abs(o)<1e-6){let i=t.reduce((r,s)=>ee(r,s),[0,0]);return J(i,1/t.length)}return[n/(3*o),e/(3*o)]}function xe(t){let n=1/0,e=1/0,o=-1/0,i=-1/0;for(let[r,s]of t)r<n&&(n=r),s<e&&(e=s),r>o&&(o=r),s>i&&(i=s);return{minX:n,minY:e,maxX:o,maxY:i,w:o-n,h:i-e}}function vt(t,n,e){let o=D(e,n),i=Ee(o,o);if(i<1e-6)return ae(t,n);let r=Math.max(0,Math.min(1,Ee(D(t,n),o)/i));return ae(t,ee(n,J(o,r)))}function Ze(t,n,e,o=.001){for(let i=0;i<t.length;i++){let r=t[i],s=t[(i+1)%t.length];if(vt(n,r,s)<o&&vt(e,r,s)<o)return!0}return!1}function hi(t){let n=0;for(let e=0;e<t.length;e++){let o=t[e],i=t[(e+1)%t.length],r=t[(e+2)%t.length],s=ie(D(i,o),D(r,i));if(!(Math.abs(s)<1e-9)){if(n===0)n=Math.sign(s);else if(Math.sign(s)!==n)return!1}}return!0}function St(t){let n=t.length;for(let e=0;e<n;e++){let o=t[e],i=t[(e+1)%n];for(let r=e+2;r<n;r++){if(e===0&&r===n-1)continue;let s=t[r],a=t[(r+1)%n];if(fi(o,i,s,a))return!1}}return!0}function fi(t,n,e,o){let i=ie(D(n,t),D(e,t)),r=ie(D(n,t),D(o,t)),s=ie(D(o,e),D(t,e)),a=ie(D(o,e),D(n,e));return i*r<-1e-9&&s*a<-1e-9}function kt(t,n){let e=_n(Xt(t));if(!hi(e)){let s=Et(e),a=Math.max(...e.map(u=>ae(u,s))),l=Math.max(0,1-n/Math.max(a,1e-6));return e.map(u=>ee(s,J(D(u,s),l)))}let o=e.length,i=[];for(let s=0;s<o;s++){let a=e[s],l=e[(s+1)%o],u=ce(D(l,a)),h=[-u[1],u[0]];i.push({o:ee(a,J(h,n)),u})}let r=[];for(let s=0;s<o;s++){let a=i[(s-1+o)%o],l=i[s],u=ie(a.u,l.u);if(Math.abs(u)<1e-9){r.push(l.o);continue}let h=ie(D(l.o,a.o),l.u)/u;r.push(ee(a.o,J(a.u,h)))}return Ut(r)>0?r:[]}function Xt(t,n=1e-7){let e=[];for(let o of t)e.length&&ae(e[e.length-1],o)<n||e.push(o);return e.length>1&&ae(e[0],e[e.length-1])<n&&e.pop(),e}var So=t=>Math.round(t*1e5)/1e5,wt=t=>{let n=t.map(e=>[So(e[0]),So(e[1])]);return[[[...n,n[0]]]]};function An(t){let n=0;for(let e of t)e.forEach((o,i)=>{let r=o.slice(0,-1);n+=(i===0?1:-1)*he(r)});return n}function Mt(t,n){try{return An(Gt.default.intersection(wt(t),wt(n)))}catch{return 0}}function $t(t,n){try{return An(Gt.default.difference(wt(t),wt(n)))}catch{return he(t)}}function ko(t){if(!t.length)return 0;try{let[n,...e]=t.map(wt);return An(Gt.default.union(n,...e))}catch{return t.reduce((n,e)=>n+he(e),0)}}function Pt(t){return $n(t.flat())}var De="fold-engine/pattern@1";var Ye=(t,n,e,o)=>[[t,n],[e,n],[e,o],[t,o]];function Tn(t,n,e,o=6){if(e<=0)return t;let i=t.length,r=[];for(let s=0;s<i;s++){let a=t[s];if(!n.includes(s)){r.push(a);continue}let l=t[(s-1+i)%i],u=t[(s+1)%i],h=ce(D(l,a)),d=ce(D(u,a)),m=Math.max(-1,Math.min(1,Ee(h,d))),g=Math.acos(m);if(g<.001||Math.abs(g-Math.PI)<.001){r.push(a);continue}let p=g/2,f=e/Math.tan(p),x=.49*Math.min(ae(l,a),ae(u,a)),v=e;f>x&&(f=x,v=f*Math.tan(p));let E=ce(ee(h,d)),k=ee(a,J(E,v/Math.sin(p))),b=ee(a,J(h,f)),_=ee(a,J(d,f)),I=Math.atan2(b[1]-k[1],b[0]-k[0]),L=Math.atan2(_[1]-k[1],_[0]-k[0])-I;for(;L>Math.PI;)L-=2*Math.PI;for(;L<-Math.PI;)L+=2*Math.PI;r.push(b);for(let H=1;H<o;H++){let Q=I+L*H/o;r.push([k[0]+v*Math.cos(Q),k[1]+v*Math.sin(Q)])}r.push(_)}return Xt(r)}function Ie(t,n,e,o,i={}){let r=ce(D(n,t)),s=ce(e),a=ee(t,J(r,i.insetA??0)),l=D(n,J(r,i.insetB??0)),u=ee(D(l,J(r,i.taperB??0)),J(s,o)),h=ee(ee(a,J(r,i.taperA??0)),J(s,o)),d=[a,l,u,h];return i.radius&&(d=Tn(d,[2,3],i.radius)),{outline:d,hinge:{a,b:l}}}function Mo(t,n,e,o){let i=ce(D(n,t)),r=ce(e),s=ae(t,n),a=s/(2*Math.tan(Math.PI/o)),l=J(ee(t,n),.5),u=ee(l,J(r,a)),h=s/(2*Math.sin(Math.PI/o)),d=[];for(let m=0;m<o;m++){let g=-Math.PI/2-Math.PI/o+m*2*Math.PI/o,p=h*Math.cos(g),f=h*Math.sin(g);d.push(ee(u,ee(J(i,p),J(r,f))))}return{outline:d,center:u,apothem:a}}var ke=class{panels=[];seams=[];glue=[];pieces=[];steps=[];expect={};notes=[];add(n){let e={...n,outline:_n(Xt(n.outline))};if(this.panels.some(o=>o.id===e.id))throw new Error(`Duplicate panel id ${e.id}`);return this.panels.push(e),e}get(n){let e=this.panels.find(o=>o.id===n);if(!e)throw new Error(`No panel ${n}`);return e}step(n){let e=this.steps.length+1;return this.steps.push({n:e,label:n}),e}finish(n,e,o,i,r){return{format:De,name:n,template:e,params:o,units:"mm",material:i,panels:this.panels,seams:this.seams,glue:this.glue,pieces:this.pieces,steps:this.steps,expect:this.expect,view:r,notes:this.notes.length?this.notes:void 0}}};function Je(t){let{b:n,piece:e,prefix:o,height:i,y0:r}=t,s=[],a=t.x0;for(let g of t.widths)s.push(a),a+=g;let l=t.widths.map((g,p)=>`${o}${p}`),u=t.widths.length,h=(g,p)=>{let f=s[g],x=s[g]+t.widths[g],v;if(p!==void 0){let E=p<g?f:x;v={a:[E,r],b:[E,r+i]}}n.add({id:l[g],label:t.labels[g],role:"wall",piece:e,outline:Ye(f,r,x,r+i),parent:p!==void 0?l[p]:void 0,hinge:v,angle:p!==void 0?t.angle:void 0,step:p!==void 0?t.stepWalls:void 0})};h(t.root);for(let g=t.root-1;g>=0;g--)h(g,g+1);for(let g=t.root+1;g<u;g++)h(g,g-1);let d=Ie([s[0],r+i],[s[0],r],[-1,0],t.glueWidth,{taperA:t.glueTaper,taperB:t.glueTaper});n.add({id:`${o}glue`,label:"Glue flap",role:"glue",piece:e,outline:d.outline,parent:l[0],hinge:d.hinge,angle:t.angle,step:t.stepGlue,layer:1}),n.glue.push({flap:`${o}glue`,target:l[u-1]});let m=s[u-1]+t.widths[u-1];return n.seams.push({label:"Closing corner",a:{panel:l[u-1],a:[m,r],b:[m,r+i]},b:{panel:l[0],a:[s[0],r],b:[s[0],r+i]}}),{xs:s,ids:l,right:m}}function Ke(t){let{b:n,piece:e,prefix:o,x0:i,y0:r,a:s,bb:a,t:l}=t,u=t.labels??{},h=`${o}base`;n.add({id:h,label:u.base??"Base",role:"base",piece:e,outline:Ye(i,r,i+s,r+a)}),n.add({id:`${o}front`,label:u.front??"Front",role:"wall",piece:e,outline:Ye(i,r-t.hFront,i+s,r),parent:h,hinge:{a:[i,r],b:[i+s,r]},angle:90,step:t.stepWalls});let d=Ye(i,r+a,i+s,r+a+t.hBack);t.backRadius&&(d=Tn(d,[2,3],t.backRadius)),n.add({id:`${o}back`,label:u.back??"Back",role:"wall",piece:e,outline:d,parent:h,hinge:{a:[i,r+a],b:[i+s,r+a]},angle:90,step:t.stepWalls});let m=t.hSide,g=t.slopedSides?t.hFront:m,p=m,f=[[i,r],[i,r+a],[i-p,r+a],[i-g,r]],x=[[i+s,r],[i+s+g,r],[i+s+p,r+a],[i+s,r+a]];for(let[v,E,k]of[["left",f,-1],["right",x,1]]){let b=`${o}${v}`;n.add({id:b,label:(v==="left"?u.left:u.right)??(v==="left"?"Left side":"Right side"),role:"wall",piece:e,outline:E,parent:h,hinge:{a:[i+(k>0?s:0),r],b:[i+(k>0?s:0),r+a]},angle:90,step:t.stepWalls});let _=i+(k>0?s:0),I=Math.min(t.glueWidth,s*.45),F=Math.min(I*.5,4),L=l*1.5,H=[_,r],Q=[_+k*g,r],U=Ie(H,Q,[0,-1],I,{insetB:L,taperB:F,taperA:0});n.add({id:`${b}-glueF`,label:"Corner glue flap",role:"glue",piece:e,outline:U.outline,parent:b,hinge:U.hinge,angle:90,step:t.stepFlaps,layer:1}),n.glue.push({flap:`${b}-glueF`,target:`${o}front`});let M=[_,r+a],G=[_+k*p,r+a],Y=Ie(M,G,[0,1],I,{insetB:L,taperB:F,taperA:0});n.add({id:`${b}-glueB`,label:"Corner glue flap",role:"glue",piece:e,outline:Y.outline,parent:b,hinge:Y.hinge,angle:90,step:t.stepFlaps,layer:1}),n.glue.push({flap:`${b}-glueB`,target:`${o}back`})}return{base:h,cx:i+s/2,cy:r+a/2}}var $o=[{name:"thickness",type:"number",unit:"mm",default:.4,min:.1,max:3,description:"Board thickness (caliper). Paper 0.1, cardstock 0.3, folding carton 0.4-0.6, E-flute 1.5."},{name:"finish",type:"enum",default:"kraft",options:["kraft","white","black"],description:"Board colour, used by the 3D preview."}];function Po(t,n={}){let e=[...t.params,...$o],o={},i=[],r=new Set(e.map(s=>s.name));for(let s of Object.keys(n))r.has(s)||i.push(`Unknown parameter "${s}" for ${t.id}. Known: ${[...r].join(", ")}.`);for(let s of e){let a=n[s.name];if(a==null||a===""){o[s.name]=s.default;continue}if(s.type==="enum"){let u=String(a);s.options.includes(u)||i.push(`${s.name} must be one of ${s.options.join(", ")} (got "${u}").`),o[s.name]=u;continue}let l=Number(a);if(!Number.isFinite(l)){i.push(`${s.name} must be a number (got "${a}").`);continue}s.type==="integer"&&!Number.isInteger(l)&&i.push(`${s.name} must be a whole number (got ${l}).`),s.min!==void 0&&l<s.min&&i.push(`${s.name} = ${l}${s.unit??""} is below the minimum ${s.min}${s.unit??""}.`),s.max!==void 0&&l>s.max&&i.push(`${s.name} = ${l}${s.unit??""} is above the maximum ${s.max}${s.unit??""}.`),o[s.name]=l}return{values:o,errors:i}}var K=(t,n)=>Number(t[n]),Be=(t,n,e)=>Number(t[n])>0?Number(t[n]):e,N=t=>Math.round(t*10)/10;var _o=[{name:"length",type:"number",unit:"mm",default:60,min:10,max:600,description:"Inside length: width of the front panel."},{name:"width",type:"number",unit:"mm",default:40,min:10,max:600,description:"Inside width: depth from front to back."},{name:"height",type:"number",unit:"mm",default:100,min:10,max:800,description:"Inside height."},{name:"tuck",type:"number",unit:"mm",default:0,min:0,max:200,description:"Tuck flap depth. 0 = auto (about a third of the width, 8 to 25 mm)."},{name:"glue",type:"number",unit:"mm",default:0,min:0,max:60,description:"Glue flap width. 0 = auto (12 to 15 mm)."},{name:"dust",type:"number",unit:"mm",default:0,min:0,max:300,description:"Dust flap depth. 0 = auto (about 40% of the length)."}];function Ao(t,n,e){let o=e.thickness,i=K(n,"length"),r=K(n,"width"),s=K(n,"height"),a=i+o,l=r+o,u=s+o,h=t==="straight"?(u-2)/2:u-2,d=Be(n,"tuck",Math.min(h*.9,Math.max(8,Math.min(25,l*.35)))),m=Be(n,"glue",Math.min(l*.85,Math.max(10,Math.min(15,Math.min(a,l)*.3)))),g=Be(n,"dust",Math.min(a*.4,l*1.2,60)),p=new ke,f="box",x=p.step("Fold the glue flap in"),v=p.step("Fold the walls and glue the tube"),E=p.step("Fold the bottom dust flaps in"),k=p.step("Bend the bottom tuck flap"),b=p.step("Close the bottom"),_=p.step("Fold the top dust flaps in"),I=p.step("Bend the top tuck flap"),F=p.step("Close the top"),L=p.step("Stand it up"),H=Je({b:p,piece:f,prefix:"w",x0:0,y0:0,widths:[a,l,a,l],labels:["Front","Left side","Back","Right side"],height:u,root:2,angle:90,glueWidth:m,glueTaper:Math.min(m*.5,5),stepGlue:x,stepWalls:v}),[Q,U,M,G]=H.xs,Y="w0",X="w2",W="w1",ne="w3",Z=Math.min(d*.45,6),c=o*1.5;p.add({id:"lidTop",label:"Top lid",role:"lid",piece:f,outline:Ye(M,u,M+a,u+l),parent:X,hinge:{a:[M,u],b:[M+a,u]},angle:90,step:F});let w=Ie([M,u+l],[M+a,u+l],[0,1],d,{insetA:c,insetB:c,taperA:1,taperB:1,radius:Z});p.add({id:"tuckTop",label:"Top tuck flap",role:"tuck",piece:f,outline:w.outline,parent:"lidTop",hinge:w.hinge,angle:90,step:I,layer:1});let y=t==="reverse"?Q:M,S=t==="reverse"?Y:X;p.add({id:"lidBot",label:"Bottom lid",role:"lid",piece:f,outline:Ye(y,-l,y+a,0),parent:S,hinge:{a:[y,0],b:[y+a,0]},angle:90,step:b});let $=Ie([y,-l],[y+a,-l],[0,-1],d,{insetA:c,insetB:c,taperA:1,taperB:1,radius:Z});p.add({id:"tuckBot",label:"Bottom tuck flap",role:"tuck",piece:f,outline:$.outline,parent:"lidBot",hinge:$.hinge,angle:90,step:k,layer:1});let A=Math.min(g*.45,l*.3),T=(O,B,V,q,j,fe)=>{let Me=q?u:0,we=q?[0,1]:[0,-1],_e=[V,Me],lt=[V+l,Me],je=j===fe,Ue=Ie(_e,lt,we,g,{insetA:je?c:o*.5,insetB:je?o*.5:c,taperA:je?A:A*.35,taperB:je?A*.35:A,radius:Math.min(g*.25,4)});p.add({id:O,label:`${q?"Top":"Bottom"} dust flap (${B})`,role:"dust",piece:f,outline:Ue.outline,parent:B==="left"?W:ne,hinge:Ue.hinge,angle:90,step:q?_:E,layer:1})},R=t==="straight";T("dustTopL","left",U,!0,!0,!0),T("dustTopR","right",G,!0,!1,!0),T("dustBotL","left",U,!1,!0,R),T("dustBotR","right",G,!1,!1,R),p.pieces.push({id:f,label:"Box",root:X,poseStep:L,pose:{axis:[1,0,0],pivot:[M+a/2,0,0],angle:-90,translate:[0,0,0]}}),p.expect[f]={bbox:[a,l,u],faces:6},p.notes.push(`Inside ${N(i)} \xD7 ${N(r)} \xD7 ${N(s)} mm (panels add ${o} mm for the board). Tuck ${N(d)} mm, glue flap ${N(m)} mm, dust flaps ${N(g)} mm.`);let z=t==="reverse"?"Reverse tuck end box":"Straight tuck end box";return p.finish(`${z} ${N(i)}\xD7${N(r)}\xD7${N(s)} mm`,t==="reverse"?"reverse-tuck-end":"straight-tuck-end",{...n},e,{front:Y,caption:`Inside ${N(i)} \xD7 ${N(r)} \xD7 ${N(s)} mm`})}var To={id:"reverse-tuck-end",name:"Reverse tuck end box",summary:"The classic retail carton: a glued tube with a tuck lid at each end, top lid hinged on the back and bottom lid on the front.",useFor:"Cosmetics, candles, tea, small electronics, soap: any light product in a rectangular carton. The most common folding carton.",params:[..._o],build:(t,n)=>Ao("reverse",t,n)},Ro={id:"straight-tuck-end",name:"Straight tuck end box",summary:"Like the reverse tuck end, but both lids are hinged on the back panel so they open the same way.",useFor:"Cartons with a window or print on the front that must not be cut by a lid fold, and boxes opened from the front at both ends.",params:[..._o],build:(t,n)=>Ao("straight",t,n)};var Io={id:"tray",name:"Open tray",summary:"A base with four walls, corners held by glue flaps on the inside. No lid.",useFor:"Trays, desk organisers, sorting boxes, plant pot trays, inserts that go inside another box.",params:[{name:"length",type:"number",unit:"mm",default:160,min:10,max:800,description:"Inside length (front width)."},{name:"width",type:"number",unit:"mm",default:110,min:10,max:800,description:"Inside width (front to back)."},{name:"height",type:"number",unit:"mm",default:40,min:5,max:400,description:"Inside height of the walls."},{name:"glue",type:"number",unit:"mm",default:0,min:0,max:80,description:"Corner flap width. 0 = auto."}],build(t,n){let e=n.thickness,o=K(t,"length"),i=K(t,"width"),r=K(t,"height"),s=o+e,a=i+e,l=r+e,u=Be(t,"glue",Math.max(10,Math.min(20,l*.6,s*.3,a*.3))),h=new ke,d=h.step("Fold the corner flaps"),m=h.step("Raise the walls and glue the corners");return Ke({b:h,piece:"tray",prefix:"",x0:0,y0:0,a:s,bb:a,hFront:l,hBack:l,hSide:l,t:e,glueWidth:u,stepFlaps:d,stepWalls:m}),h.pieces.push({id:"tray",label:"Tray",root:"base"}),h.expect.tray={bbox:[s,a,l],faces:5},h.notes.push(`Inside ${N(o)} \xD7 ${N(i)} \xD7 ${N(r)} mm. Corner flaps ${N(u)} mm.`),h.finish(`Open tray ${N(o)}\xD7${N(i)}\xD7${N(r)} mm`,"tray",{...t},n,{front:"front",caption:`Inside ${N(o)} \xD7 ${N(i)} \xD7 ${N(r)} mm`})}},Bo={id:"telescope",name:"Box with lid (telescope)",summary:"Two trays: a base and a slightly larger lid that slides over it. Two pieces of board.",useFor:"Gift boxes, shoe boxes, jewellery, puzzles, keepsakes: anything that should open by lifting a lid.",params:[{name:"length",type:"number",unit:"mm",default:120,min:10,max:800,description:"Inside length of the base."},{name:"width",type:"number",unit:"mm",default:120,min:10,max:800,description:"Inside width of the base."},{name:"height",type:"number",unit:"mm",default:60,min:5,max:400,description:"Inside height of the base."},{name:"lidDepth",type:"number",unit:"mm",default:0,min:0,max:400,description:"Lid wall height. 0 = auto (about 40% of the height). Equal to height for a full-depth lid."},{name:"clearance",type:"number",unit:"mm",default:.5,min:0,max:5,description:"Play between the base and the lid on each side."}],build(t,n){let e=n.thickness,o=K(t,"length"),i=K(t,"width"),r=K(t,"height"),s=K(t,"clearance"),a=o+e,l=i+e,u=r+e,h=Be(t,"lidDepth",Math.max(12,u*.4)),d=a+2*e+2*s,m=l+2*e+2*s,g=new ke,p=Math.max(10,Math.min(20,u*.6,a*.3,l*.3)),f=Math.max(8,Math.min(20,h*.6,d*.3,m*.3)),x=g.step("Fold the base corner flaps"),v=g.step("Raise the base walls"),E=g.step("Fold the lid corner flaps"),k=g.step("Raise the lid walls"),b=g.step("Put the lid on"),_=Ke({b:g,piece:"base",prefix:"b-",x0:0,y0:0,a,bb:l,hFront:u,hBack:u,hSide:u,t:e,glueWidth:p,stepFlaps:x,stepWalls:v,labels:{base:"Base bottom"}}),F=a+u+8+h+f,L=Ke({b:g,piece:"lid",prefix:"l-",x0:F,y0:(l-m)/2,a:d,bb:m,hFront:h,hBack:h,hSide:h,t:e,glueWidth:f,stepFlaps:E,stepWalls:k,labels:{base:"Lid top",front:"Lid front",back:"Lid back",left:"Lid left",right:"Lid right"}});return g.pieces.push({id:"base",label:"Base",root:"b-base"}),g.pieces.push({id:"lid",label:"Lid",root:"l-base",poseStep:b,pose:{axis:[1,0,0],pivot:[L.cx,L.cy,0],angle:180,translate:[_.cx-L.cx,_.cy-L.cy,-(u+e)],lift:30,approach:[0,0,-(h+25)]}}),g.expect.base={bbox:[a,l,u],faces:5},g.expect.lid={bbox:[d,m,h],faces:5},g.notes.push(`Base inside ${N(o)} \xD7 ${N(i)} \xD7 ${N(r)} mm. Lid inside ${N(d-e)} \xD7 ${N(m-e)} \xD7 ${N(h-e)} mm with ${s} mm play.`),g.finish(`Box with lid ${N(o)}\xD7${N(i)}\xD7${N(r)} mm`,"telescope",{...t},n,{front:"b-front",caption:`Inside ${N(o)} \xD7 ${N(i)} \xD7 ${N(r)} mm`})}},Lo={id:"drawer",name:"Drawer box (matchbox)",summary:"A tray that slides inside a glued sleeve. Two pieces of board.",useFor:"Matchbox-style packaging, card decks, jewellery, chocolates, small kits, premium unboxing.",params:[{name:"length",type:"number",unit:"mm",default:110,min:15,max:600,description:"Inside length of the tray (the sliding direction)."},{name:"width",type:"number",unit:"mm",default:70,min:10,max:600,description:"Inside width of the tray."},{name:"height",type:"number",unit:"mm",default:30,min:5,max:300,description:"Inside height of the tray."},{name:"clearance",type:"number",unit:"mm",default:.6,min:0,max:5,description:"Play between the tray and the sleeve on each side."},{name:"open",type:"number",unit:"%",default:40,min:0,max:90,description:"How far the drawer is pulled out in the preview."}],build(t,n){let e=n.thickness,o=K(t,"length"),i=K(t,"width"),r=K(t,"height"),s=K(t,"clearance"),a=i+e,l=o+e,u=r+e,h=new ke,d=Math.max(10,Math.min(18,u*.6,a*.3)),m=h.step("Fold the tray corner flaps"),g=h.step("Raise the tray walls"),p=h.step("Fold the sleeve glue flap"),f=h.step("Fold the sleeve and glue it"),x=h.step("Slide the tray in"),v=Ke({b:h,piece:"tray",prefix:"t-",x0:0,y0:0,a,bb:l,hFront:u,hBack:u,hSide:u,t:e,glueWidth:d,stepFlaps:m,stepWalls:g,labels:{base:"Tray bottom",front:"Tray front",back:"Tray back",left:"Tray left",right:"Tray right"}}),E=a+2*e+2*s,k=u+2*e+2*s,b=l,_=Math.min(k*.85,Math.max(10,Math.min(15,E*.3))),I=a+u+10+_+8,L=Je({b:h,piece:"sleeve",prefix:"s",x0:I,y0:0,widths:[E,k,E,k],labels:["Sleeve top","Sleeve side","Sleeve bottom","Sleeve side"],height:b,root:2,angle:90,glueWidth:_,glueTaper:Math.min(_*.5,5),stepGlue:p,stepWalls:f}).xs[2]+E/2,H=K(t,"open")/100*l;return h.pieces.push({id:"tray",label:"Tray",root:"t-base"}),h.pieces.push({id:"sleeve",label:"Sleeve",root:"s2",poseStep:x,pose:{axis:[0,0,1],pivot:[L,b/2,0],angle:0,translate:[v.cx-L,H,e+s],lift:k+20,approach:[0,l+15-H,0]}}),h.expect.tray={bbox:[a,l,u],faces:5},h.expect.sleeve={bbox:[E,k,b],faces:4},h.notes.push(`Tray inside ${N(i)} \xD7 ${N(o)} \xD7 ${N(r)} mm. Sleeve inside ${N(E-e)} \xD7 ${N(k-e)} mm, ${s} mm play.`),h.finish(`Drawer box ${N(o)}\xD7${N(i)}\xD7${N(r)} mm`,"drawer",{...t},n,{front:"t-front",caption:`Drawer inside ${N(o)} \xD7 ${N(i)} \xD7 ${N(r)} mm`})}},No={id:"display",name:"Counter display",summary:"An open tray with a low front, sloped sides and a tall back with a rounded header for a logo.",useFor:"Point-of-sale displays, product stands on a counter, card or flyer holders, shelf-ready trays.",params:[{name:"length",type:"number",unit:"mm",default:160,min:30,max:800,description:"Inside length (front width)."},{name:"width",type:"number",unit:"mm",default:90,min:20,max:800,description:"Inside depth, front to back."},{name:"front",type:"number",unit:"mm",default:40,min:5,max:400,description:"Front wall height."},{name:"back",type:"number",unit:"mm",default:90,min:10,max:600,description:"Back wall height where the sides meet it."},{name:"header",type:"number",unit:"mm",default:60,min:0,max:600,description:"Extra height of the back panel above the sides (the header for a logo)."}],build(t,n){let e=n.thickness,o=K(t,"length"),i=K(t,"width"),r=K(t,"front")+e,s=K(t,"back")+e,a=K(t,"header"),l=o+e,u=i+e,h=new ke,d=Math.max(10,Math.min(20,r*.6,l*.25,u*.3)),m=h.step("Fold the corner flaps"),g=h.step("Raise the walls and glue the corners");return Ke({b:h,piece:"display",prefix:"",x0:0,y0:0,a:l,bb:u,hFront:r,hBack:s+a,hSide:s,slopedSides:!0,t:e,glueWidth:d,stepFlaps:m,stepWalls:g,backRadius:a>0?Math.min(a*.5,l*.15,30):0,labels:{back:"Back and header"}}),h.pieces.push({id:"display",label:"Display",root:"base"}),h.expect.display={bbox:[l,u,Math.max(r,s+a)]},h.notes.push(`Inside ${N(o)} \xD7 ${N(i)} mm, front ${N(r-e)} mm, back ${N(s-e)} mm, header ${N(a)} mm.`),h.finish(`Counter display ${N(o)}\xD7${N(i)} mm`,"display",{...t},n,{front:"front",caption:`Inside ${N(o)} \xD7 ${N(i)} mm, front ${N(r-e)} mm, back ${N(s-e)} mm`})}};var Vo={id:"prism",name:"Prism box (hexagon, octagon...)",summary:"A tube with 3 to 12 sides closed by a polygon lid with a tuck flap at each end.",useFor:"Hexagonal gift boxes, candle and tea tins replacements, eye-catching retail packaging, triangle boxes for chocolate bars.",params:[{name:"sides",type:"integer",default:6,min:3,max:12,description:"Number of sides."},{name:"diameter",type:"number",unit:"mm",default:70,min:10,max:600,description:"Inside width measured across two flat sides (for an odd number of sides: twice the inside apothem)."},{name:"height",type:"number",unit:"mm",default:90,min:10,max:800,description:"Inside height."},{name:"tuck",type:"number",unit:"mm",default:0,min:0,max:200,description:"Tuck flap depth. 0 = auto."}],build(t,n){let e=n.thickness,o=K(t,"sides"),i=K(t,"diameter"),r=K(t,"height"),a=2*((i+e)/2)*Math.tan(Math.PI/o),l=r+e,u=Be(t,"tuck",Math.min((l-2)/2*.9,Math.max(8,Math.min(25,a*.45,l*.3)))),h=Math.min(a*.85,Math.max(8,Math.min(15,a*.35))),d=new ke,m=d.step("Fold the glue flap in"),g=d.step("Fold the walls and glue the tube"),p=d.step("Bend the bottom tuck flap"),f=d.step("Close the bottom"),x=d.step("Bend the top tuck flap"),v=d.step("Close the top"),E=d.step("Stand it up"),k=Math.floor(o/2),_=Je({b:d,piece:"box",prefix:"w",x0:0,y0:0,widths:Array(o).fill(a),labels:Array.from({length:o},(L,H)=>`Side ${H+1}`),height:l,root:k,angle:360/o,glueWidth:h,glueTaper:Math.min(h*.5,4,a*.2),stepGlue:m,stepWalls:g}).xs[k],I=Math.min(e*1.5,a*.2),F=(L,H)=>{let Q=H?l:0,U=[_,Q],M=[_+a,Q],Y=Mo(U,M,H?[0,1]:[0,-1],o);d.add({id:L,label:H?"Top lid":"Bottom lid",role:"lid",piece:"box",outline:Y.outline,parent:`w${k}`,hinge:{a:U,b:M},angle:90,step:H?v:f});let X=Math.floor(o/2),W=Y.outline[X],ne=Y.outline[(X+1)%o],Z=J(ee(W,ne),.5),c=ce(D(Z,Y.center)),w=Ie(W,ne,c,u,{insetA:I,insetB:I,taperA:Math.min(2,a*.05),taperB:Math.min(2,a*.05),radius:Math.min(u*.4,5)});d.add({id:`${L}-tuck`,label:H?"Top tuck flap":"Bottom tuck flap",role:"tuck",piece:"box",outline:w.outline,parent:L,hinge:w.hinge,angle:90,step:H?x:p,layer:2})};return F("lidTop",!0),F("lidBot",!1),d.pieces.push({id:"box",label:"Box",root:`w${k}`,poseStep:E,pose:{axis:[1,0,0],pivot:[_+a/2,0,0],angle:-90,translate:[0,0,0]}}),d.notes.push(`${o} sides of ${N(a)} mm, inside ${N(i)} mm across flats, ${N(r)} mm high. Tuck ${N(u)} mm.`),d.finish(`${o}-sided prism box ${N(i)}\xD7${N(r)} mm`,"prism",{...t},n,{front:`w${k}`,caption:`${o} sides \xB7 ${N(i)} mm across \xB7 ${N(r)} mm high`})}};var Wt=[To,Ro,Io,Bo,Lo,Vo,No];function mi(t){let n=Wt.find(e=>e.id===t);if(!n)throw new Error(`Unknown template "${t}". Available: ${Wt.map(e=>e.id).join(", ")}.`);return n}var et=class extends Error{constructor(e){super(e.join(" "));this.errors=e}errors};function Rn(t,n={}){let e=mi(t),{values:o,errors:i}=Po(e,n);if(i.length)throw new et(i);let r={name:"board",thickness:Number(o.thickness),finish:o.finish};return e.build(o,r)}var zo={fold:()=>1,pose:()=>0},Qt={fold:()=>1,pose:()=>1};function In(t){let n=new Map(t.panels.map(r=>[r.id,r])),e=[],o=new Set,i=(r,s)=>{if(!o.has(r.id)){if(s.has(r.id))throw new Error(`Fold tree has a cycle at panel "${r.id}"`);if(s.add(r.id),r.parent){let a=n.get(r.parent);if(!a)throw new Error(`Panel "${r.id}" folds from unknown panel "${r.parent}"`);i(a,s)}o.add(r.id),e.push(r)}};for(let r of t.panels)i(r,new Set);return e}function gi(t,n){if(!t.hinge||!n)return Ae;let{a:e,b:o}=t.hinge,i=xi(t.outline),r=ie(D(o,e),D(i,e)),s=-Math.sign(r)*n*Math.PI/180;return Ve(be(e),[o[0]-e[0],o[1]-e[1],0],s)}function xi(t){let n=0,e=0;for(let o of t)n+=o[0],e+=o[1];return[n/t.length,e/t.length]}function bi(t,n){let e=t.pose;if(!e||n<=0)return Ae;let o=e.translate;if(e.approach){let a=[o[0]+e.approach[0],o[1]+e.approach[1],o[2]+e.approach[2]];if(n<.6){let h=Oo(n/.6),d=Ve(e.pivot,e.axis,h*e.angle*Math.PI/180),m=(e.lift??0)*Math.sin(Math.PI*h);return Te(Lt([a[0]*h,a[1]*h,a[2]*h-m]),d)}let l=Oo((n-.6)/(1-.6)),u=Ve(e.pivot,e.axis,e.angle*Math.PI/180);return Te(Lt([a[0]+(o[0]-a[0])*l,a[1]+(o[1]-a[1])*l,a[2]+(o[2]-a[2])*l]),u)}let i=Ve(e.pivot,e.axis,n*e.angle*Math.PI/180),r=(e.lift??0)*Math.sin(Math.PI*n);return Te(Lt([o[0]*n,o[1]*n,o[2]*n-r]),i)}var Oo=t=>t*t*(3-2*t);function _t(t,n=Qt){let e=new Map;for(let r of In(t)){if(!r.parent){e.set(r.id,Ae);continue}let s=e.get(r.parent),a=(r.angle??0)*Co(n.fold(r));e.set(r.id,Te(s,gi(r,a)))}let o=new Map(t.pieces.map(r=>[r.id,r])),i=new Map;for(let r of t.panels){let s=o.get(r.piece),a=s?bi(s,Co(n.pose(s))):Ae;i.set(r.id,Te(a,e.get(r.id)))}return i}function jo(t){return sn(t,[0,0,1])}var Co=t=>t<0?0:t>1?1:t;var Bn=.001;function yi(t,n){let e=D(t.b,t.a),o=Ee(e,e);if(o<1e-12)return null;let i=Math.sqrt(o),r=Math.abs(ie(e,D(n.a,t.a)))/i,s=Math.abs(ie(e,D(n.b,t.a)))/i;if(r>Bn||s>Bn)return null;let a=Ee(D(n.a,t.a),e)/o,l=Ee(D(n.b,t.a),e)/o;a>l&&([a,l]=[l,a]);let u=Math.max(0,a),h=Math.min(1,l);return h-u>Bn/i?[u,h]:null}function Fo(t,n){let e=[[0,1]];for(let i of n){let r=yi(t,i);if(!r)continue;let s=[];for(let[a,l]of e){if(r[1]<=a||r[0]>=l){s.push([a,l]);continue}r[0]>a&&s.push([a,r[0]]),r[1]<l&&s.push([r[1],l])}if(e=s,!e.length)break}let o=D(t.b,t.a);return e.filter(([i,r])=>(r-i)*Math.hypot(o[0],o[1])>.01).map(([i,r])=>({a:ee(t.a,J(o,i)),b:ee(t.a,J(o,r))}))}function Le(t){let n=[];for(let e of t.panels)if(!(!e.hinge||!e.parent))for(let o of e.hinge.segments??[e.hinge])n.push({a:o.a,b:o.b,panel:e.id,angle:e.angle??0});for(let e of t.links??[])n.push({a:e.a,b:e.b,panel:e.panel,angle:e.angle});return n}function Ce(t,n){let e=t.panels.filter(s=>!n||s.piece===n),o=new Set(e.map(s=>s.id)),i=Le(t).filter(s=>o.has(s.panel)),r=[];for(let s of e)for(let a of[s.outline,...s.holes??[]])for(let l=0;l<a.length;l++){let u={a:a[l],b:a[(l+1)%a.length]};for(let h of Fo(u,i))r.push(...Fo(h,r))}return r}var Ho=t=>`${t[0].toFixed(2)},${t[1].toFixed(2)}`;function Do(t){let n=new Set(t.map((i,r)=>r)),e=new Map;t.forEach((i,r)=>{for(let s of[i.a,i.b]){let a=Ho(s);e.has(a)||e.set(a,[]),e.get(a).push(r)}});let o=[];for(;n.size;){let i=n.values().next().value;n.delete(i);let r=[t[i].a,t[i].b];for(let s of[1,-1])for(;;){let a=s===1?r[r.length-1]:r[0],l=(e.get(Ho(a))??[]).find(d=>n.has(d));if(l===void 0)break;n.delete(l);let u=t[l],h=ae(u.a,a)<.02?u.b:u.a;s===1?r.push(h):r.unshift(h)}o.push(r)}return o}function tt(t){return t.reduce((n,e)=>n+ae(e.a,e.b),0)}var ot={A4:[210,297],A3:[297,420],A2:[420,594],letter:[215.9,279.4],tabloid:[279.4,431.8],"cricut-12x12":[304.8,304.8],"cricut-12x24":[304.8,609.6],"silhouette-12x12":[304.8,304.8]};function Yo(t){let n=Math.abs(t[0])<.9?[1,0,0]:[0,1,0],e=pt(le(t,n));return[e,le(t,e)]}function Zt(t,n,e,o){return t.map(i=>{let r=re(i,n);return[se(r,e),se(r,o)]})}function qo(t,n,e){let o=re(e,n),i=se(o,o);if(i<1e-12)return $e(t,n);let r=Math.max(0,Math.min(1,se(re(t,n),o)/i));return $e(t,eo(n,rn(o,r)))}function Go(t,n,e,o,i){let r=re(n,t),s=re(o,e),a=re(i,e),l=le(r,a),u=se(s,l);if(Math.abs(u)<1e-9)return!1;let h=1/u,d=re(t,e),m=h*se(d,l);if(m<1e-6||m>1-1e-6)return!1;let g=le(d,s),p=h*se(r,g);if(p<1e-6||m+p>1-1e-6)return!1;let f=h*se(a,g);return f>1e-6&&f<1-1e-6}function vi(t,n){for(let e=0;e<3;e++)if(Go(t[e],t[(e+1)%3],n[0],n[1],n[2]))return!0;for(let e=0;e<3;e++)if(Go(n[e],n[(e+1)%3],t[0],t[1],t[2]))return!0;return!1}function wi(t){if(!t.hinge)return 1/0;let{a:n,b:e}=t.hinge,o=ce(D(e,n));return Math.max(...t.outline.map(i=>Math.abs(ie(o,D(i,n)))))}function Ei(t){let n=1/0;for(let e=0;e<t.length;e++){let o=t[e],i=t[(e+1)%t.length];if(ae(o,i)<1)continue;let r=ce(D(i,o)),s=Math.max(...t.map(a=>Math.abs(ie(r,D(a,o)))));n=Math.min(n,s)}return n}function At(t,n={}){let e=n.tolerance??Math.max(.3,t.material.thickness*.75),o=[],i=[],r=c=>o.push(c),s=(c,w,y)=>{let S=o.slice(w).filter($=>$.severity==="error").length;i.push({name:c,passed:S===0,detail:S?`${S} problem${S>1?"s":""}`:y()})},a=new Map(t.panels.map(c=>[c.id,c])),l=c=>a.get(c)?.label??c,u=t.material.thickness,h=o.length,d=new Set;for(let c of t.panels)d.has(c.id)&&r({severity:"error",code:"DUPLICATE_ID",message:`Two panels are called "${c.id}".`,panels:[c.id]}),d.add(c.id),c.outline.length<3||he(c.outline)<1?r({severity:"error",code:"PANEL_DEGENERATE",message:`${c.label} has no area.`,panels:[c.id]}):St(c.outline)||r({severity:"error",code:"PANEL_SELF_INTERSECTS",message:`${c.label}'s outline crosses itself.`,panels:[c.id],fix:"List the outline points in order around the panel."}),c.parent&&!c.hinge&&r({severity:"error",code:"HINGE_MISSING",message:`${c.label} folds from ${l(c.parent)} but has no fold line.`,panels:[c.id]}),c.angle!==void 0&&Math.abs(c.angle)>180&&r({severity:"error",code:"ANGLE_RANGE",message:`${c.label} folds by ${c.angle}\xB0; a fold is between -180\xB0 and 180\xB0.`,panels:[c.id]}),c.parent&&a.get(c.parent)&&a.get(c.parent).piece!==c.piece&&r({severity:"error",code:"PIECE_MISMATCH",message:`${c.label} folds from a panel of another piece.`,panels:[c.id,c.parent]});for(let c of t.pieces){let w=t.panels.filter(y=>y.piece===c.id&&!y.parent);w.length!==1?r({severity:"error",code:"PIECE_ROOTS",message:`Piece "${c.label}" has ${w.length} panels that fold from nothing; it needs exactly one (its root). Separate parts of the same board must be joined by a fold.`,panels:w.map(y=>y.id)}):w[0].id!==c.root&&r({severity:"warning",code:"PIECE_ROOT_NAME",message:`Piece "${c.label}" says its root is "${c.root}" but the panel without a parent is "${w[0].id}".`})}for(let c of t.panels)t.pieces.some(w=>w.id===c.piece)||r({severity:"error",code:"UNKNOWN_PIECE",message:`${c.label} belongs to unknown piece "${c.piece}".`,panels:[c.id]});try{In(t)}catch(c){r({severity:"error",code:"FOLD_TREE",message:c.message})}if(s("Pattern structure",h,()=>`${t.panels.length} panels in ${t.pieces.length} piece${t.pieces.length>1?"s":""}`),o.some(c=>c.severity==="error"))return W();h=o.length;for(let c of t.panels){if(!c.hinge||!c.parent)continue;let w=a.get(c.parent),{a:y,b:S}=c.hinge;ae(y,S)<1&&r({severity:"error",code:"HINGE_SHORT",message:`The fold between ${c.label} and ${w.label} is shorter than 1 mm.`,panels:[c.id]}),Ze(c.outline,y,S,.01)||r({severity:"error",code:"HINGE_NOT_ON_PANEL",message:`The fold line of ${c.label} is not along one of its edges.`,panels:[c.id],fix:"Make the hinge segment one edge of the panel outline."}),Ze(w.outline,y,S,.01)||r({severity:"error",code:"HINGE_NOT_ON_PARENT",message:`${c.label} folds along a line that is not an edge of ${w.label}.`,panels:[c.id,w.id],fix:"The two panels must touch along the fold line."})}s("Fold lines on panel edges",h,()=>`${t.panels.filter(c=>c.parent).length} folds`),h=o.length;let m=t.panels.map(c=>xe(c.outline));for(let c=0;c<t.panels.length;c++)for(let w=c+1;w<t.panels.length;w++){let y=m[c],S=m[w];if(y.maxX<=S.minX||S.maxX<=y.minX||y.maxY<=S.minY||S.maxY<=y.minY)continue;let $=Mt(t.panels[c].outline,t.panels[w].outline);$>.5&&r({severity:"error",code:"FLAT_OVERLAP",message:`${t.panels[c].label} and ${t.panels[w].label} overlap by ${$.toFixed(1)} mm\xB2 on the flat sheet, so they cannot be cut from one board.`,panels:[t.panels[c].id,t.panels[w].id],value:$,fix:"Shrink or taper one of them, or move the flap to another edge."})}s("No overlap on the flat sheet",h,()=>"every panel has its own board");let g=t.panels.flatMap(c=>c.outline),p=xe(g),f=p.w,x=p.h;if(n.sheet){let c=Array.isArray(n.sheet)?n.sheet:ot[n.sheet];if(!c)r({severity:"warning",code:"UNKNOWN_SHEET",message:`Unknown sheet "${n.sheet}". Known: ${Object.keys(ot).join(", ")}.`});else{h=o.length;let w=5,y=(S,$)=>S+2*w<=c[0]&&$+2*w<=c[1]||S+2*w<=c[1]&&$+2*w<=c[0];if(!y(f,x)){let S=t.pieces.every($=>{let A=xe(t.panels.filter(T=>T.piece===$.id).flatMap(T=>T.outline));return y(A.w,A.h)});r({severity:S&&t.pieces.length>1?"warning":"error",code:"SHEET_TOO_SMALL",message:`The layout is ${f.toFixed(0)} \xD7 ${x.toFixed(0)} mm and does not fit on ${Array.isArray(n.sheet)?"the sheet":n.sheet} (${c[0]} \xD7 ${c[1]} mm) with a 5 mm margin.`+(S&&t.pieces.length>1?" Each piece fits on its own sheet.":""),value:Math.max(f,x),fix:S&&t.pieces.length>1?"Cut each piece on its own sheet.":"Use a bigger sheet or make the box smaller."})}s(`Fits the ${Array.isArray(n.sheet)?"sheet":n.sheet} sheet`,h,()=>`${f.toFixed(0)} \xD7 ${x.toFixed(0)} mm`)}}for(let c of t.panels){let w=wi(c);c.role==="glue"&&w<8&&r({severity:"warning",code:"GLUE_FLAP_NARROW",message:`${c.label} is only ${w.toFixed(1)} mm wide; glue flaps under 8 mm tend to peel.`,panels:[c.id],value:w}),c.role==="tuck"&&w<7&&r({severity:"warning",code:"TUCK_SHORT",message:`${c.label} is only ${w.toFixed(1)} mm deep and may not hold the lid shut.`,panels:[c.id],value:w});let y=Ei(c.outline);y<Math.max(3,4*u)&&r({severity:"warning",code:"FEATURE_TOO_SMALL",message:`${c.label} is only ${y.toFixed(1)} mm across, too thin to cut and fold cleanly in ${u} mm board.`,panels:[c.id],value:y})}let v,E;try{v=_t(t,Qt),E=_t(t,zo)}catch(c){return r({severity:"error",code:"FOLD_FAILED",message:c.message}),W()}let k=(c,w)=>{let y=c.outline.map(z=>me(w,be(z))),S=jo(w),$=Pt(c.outline),A=[];for(let z=0;z<$.length;z+=3)A.push([y[$[z]],y[$[z+1]],y[$[z+2]]]);let T=[1/0,1/0,1/0],R=[-1/0,-1/0,-1/0];for(let z of y)for(let O=0;O<3;O++)T[O]=Math.min(T[O],z[O]),R[O]=Math.max(R[O],z[O]);return{panel:c,pts:y,normal:S,tris:A,min:T,max:R}},b=new Map(t.panels.map(c=>[c.id,k(c,v.get(c.id))])),_=new Map(t.panels.map(c=>[c.id,k(c,E.get(c.id))])),I=(c,w,y,S=v)=>[me(S.get(c),be(w)),me(S.get(c),be(y))];h=o.length;for(let c of t.seams){if(!a.has(c.a.panel)||!a.has(c.b.panel)){r({severity:"error",code:"SEAM_UNKNOWN_PANEL",message:`Seam "${c.label}" refers to an unknown panel.`});continue}let[w,y]=I(c.a.panel,c.a.a,c.a.b),[S,$]=I(c.b.panel,c.b.a,c.b.b),A=Math.min(Math.max($e(w,S),$e(y,$)),Math.max($e(w,$),$e(y,S)));A>e&&r({severity:"error",code:"SEAM_GAP",message:`${c.label}: ${l(c.a.panel)} and ${l(c.b.panel)} miss each other by ${A.toFixed(1)} mm once folded.`,panels:[c.a.panel,c.b.panel],value:A,fix:"Check panel widths and fold angles: around a tube the fold angles must add up to 360\xB0."})}s("Edges meet once folded",h,()=>`${t.seams.length} seam${t.seams.length===1?"":"s"} closed`),h=o.length;let F=0,L=new Set;for(let c of t.glue){L.add(`${c.flap}|${c.target}`),L.add(`${c.target}|${c.flap}`);let w=b.get(c.flap),y=b.get(c.target);if(!w||!y){r({severity:"error",code:"GLUE_UNKNOWN_PANEL",message:`A glue joint refers to an unknown panel (${c.flap} \u2192 ${c.target}).`});continue}let S=Ne(le(w.normal,y.normal)),$=Math.max(...w.pts.map(q=>Math.abs(se(re(q,y.pts[0]),y.normal))));if(S>.02||$>e){r({severity:"error",code:"GLUE_NOT_FLAT",message:`${w.panel.label} does not lie flat against ${y.panel.label} once folded (${$.toFixed(1)} mm off).`,panels:[c.flap,c.target],value:$,fix:"Check which panel the flap is glued to and the fold angles on the way."});continue}let[A,T]=Yo(y.normal),R=Zt(w.pts,y.pts[0],A,T),z=Zt(y.pts,y.pts[0],A,T),O=$t(R,z),B=he(R),V=B-O;F+=V,O>Math.max(1,B*.03)&&r({severity:"error",code:"GLUE_OVERHANG",message:`${(100*O/B).toFixed(0)}% of ${w.panel.label} sticks out past ${y.panel.label}.`,panels:[c.flap,c.target],value:O,fix:"Make the flap narrower or shorter, or taper its ends."})}s("Glue flaps land on their panel",h,()=>`${t.glue.length} joint${t.glue.length===1?"":"s"}, ${(F/100).toFixed(1)} cm\xB2 of glue`),h=o.length;let H=t.panels.filter(c=>c.role==="wall");for(let c of t.panels.filter(w=>w.role==="lid")){let w=b.get(c.id);for(let y=0;y<c.outline.length;y++){let S=c.outline[y],$=c.outline[(y+1)%c.outline.length];if(c.hinge&&vt(S,c.hinge.a,c.hinge.b)<.01&&vt($,c.hinge.a,c.hinge.b)<.01)continue;let[A,T]=I(c.id,S,$),R=1/0;for(let z of H.filter(O=>O.piece===c.piece)){let O=b.get(z.id).pts;for(let B=0;B<O.length;B++){let V=O[B],q=O[(B+1)%O.length];R=Math.min(R,Math.max(qo(A,V,q),qo(T,V,q)))}}R>e&&r({severity:"error",code:"LID_GAP",message:`An edge of ${c.label} is ${R.toFixed(1)} mm away from the top of the walls once closed.`,panels:[c.id],value:R,fix:"The lid must have the same size and shape as the opening of the walls."})}}s("Lids fit the opening",h,()=>{let c=t.panels.filter(w=>w.role==="lid").length;return`${c} lid${c===1?"":"s"} checked`}),h=o.length;let Q=Math.min(.2,u*.5),U=new Map,M=c=>{if(!U.has(c.panel.id)){let w=kt(c.panel.outline,Q),y=v.get(c.panel.id),S=w.map(T=>me(y,be(T))),$=w.length>=3?Pt(w):[],A=[];for(let T=0;T<$.length;T+=3)A.push([S[$[T]],S[$[T+1]],S[$[T+2]]]);U.set(c.panel.id,A)}return U.get(c.panel.id)},G=0,Y=[...b.values()];for(let c=0;c<Y.length;c++)for(let w=c+1;w<Y.length;w++){let y=Y[c],S=Y[w];if(y.panel.parent===S.panel.id||S.panel.parent===y.panel.id)continue;let $=!1;for(let R=0;R<3;R++)(y.max[R]<S.min[R]-.01||S.max[R]<y.min[R]-.01)&&($=!0);if($)continue;if(Ne(le(y.normal,S.normal))<.001){if(Math.abs(se(re(S.pts[0],y.pts[0]),y.normal))>.05)continue;let[z,O]=Yo(y.normal),B=Mt(Zt(y.pts,y.pts[0],z,O),Zt(S.pts,y.pts[0],z,O));if(B<1||L.has(`${y.panel.id}|${S.panel.id}`))continue;(y.panel.layer??0)===(S.panel.layer??0)?r({severity:"error",code:"OVERLAP_SAME_LAYER",message:`${y.panel.label} and ${S.panel.label} end up in the same place (${B.toFixed(0)} mm\xB2 overlap) without one going under the other.`,panels:[y.panel.id,S.panel.id],value:B,fix:(()=>{let V=(S.panel.step??0)>=(y.panel.step??0)?S.panel:y.panel;return`Make them shorter so they do not overlap, or put ${V.label} (it folds in last) further inside: layer ${(V.layer??0)+1}.`})()}):G++;continue}let T=!1;for(let R of M(y)){for(let z of M(S))if(vi(R,z)){T=!0;break}if(T)break}T&&r({severity:"error",code:"COLLISION",message:`${y.panel.label} goes through ${S.panel.label} once folded.`,panels:[y.panel.id,S.panel.id],fix:Si(y.panel,S.panel)})}s("Nothing goes through anything",h,()=>`${G} stacked pair${G===1?"":"s"} in the right order`),h=o.length;let X=[];for(let c of t.pieces){let w=[..._.values()].filter(B=>B.panel.piece===c.id),y=w.filter(B=>Uo.has(B.panel.role)),S=y.length?y:w,$=[1/0,1/0,1/0],A=[-1/0,-1/0,-1/0];for(let B of S)for(let V=0;V<3;V++)$[V]=Math.min($[V],B.min[V]),A[V]=Math.max(A[V],B.max[V]);for(let B of w){if(Uo.has(B.panel.role))continue;let V=0;for(let q of B.pts)for(let j=0;j<3;j++)V=Math.max(V,$[j]-q[j],q[j]-A[j]);if(V>e){let q=B.panel.role==="tuck"?"TUCK_TOO_LONG":B.panel.role==="glue"?"GLUE_FLAP_TOO_BIG":"FLAP_STICKS_OUT";r({severity:"error",code:q,message:`${B.panel.label} sticks ${V.toFixed(1)} mm out of the box once folded.`,panels:[B.panel.id],value:V,fix:`Make it at least ${Math.ceil(V+1)} mm shorter.`})}}let T=[0,1,2].map(B=>A[B]-$[B]),R=0;for(let B=0;B<3;B++)for(let V of[$[B],A[B]]){let q=S.filter(we=>we.pts.every(_e=>Math.abs(_e[B]-V)<.05));if(!q.length)continue;let j=[0,1,2].filter(we=>we!==B),fe=q.map(we=>we.pts.map(_e=>[_e[j[0]],_e[j[1]]])),Me=T[j[0]]*T[j[1]];Me>0&&ko(fe)>=Me*.97&&R++}let z=B=>B.map(V=>Math.round(V*10)/10);X.push({piece:c.id,label:c.label,size:z(T),outside:z(T.map(B=>B+u)),inside:z(T.map(B=>B-u)),facesClosed:R});let O=t.expect?.[c.id];if(O?.bbox){let B=[...T].sort((j,fe)=>j-fe),V=[...O.bbox].sort((j,fe)=>j-fe),q=Math.max(...B.map((j,fe)=>Math.abs(j-V[fe])));q>Math.max(e,.005*V[2])&&r({severity:"error",code:"SIZE_MISMATCH",message:`${c.label} folds to ${B.map(j=>j.toFixed(1)).join(" \xD7 ")} mm instead of ${V.map(j=>j.toFixed(1)).join(" \xD7 ")} mm.`,value:q})}O?.faces!==void 0&&R<O.faces&&r({severity:"error",code:"NOT_CLOSED",message:`${c.label} has ${R} closed side${R===1?"":"s"} out of the ${O.faces} it should have: there is a gap.`,value:R,fix:"A lid or wall is smaller than the side it should cover."})}return s("Folded size and closed sides",h,()=>X.map(c=>{let w=t.expect?.[c.piece],y=w?.bbox||w?.faces!==void 0?"":" (no size or closed sides given, so only measured)";return`${c.label}: ${c.inside.join(" \xD7 ")} mm inside${w?.faces!==void 0?`, ${c.facesClosed} closed sides`:""}${y}`}).join("; ")),W();function W(){let c=Ce(t),w=o.filter(T=>T.severity==="error").length,y=o.filter(T=>T.severity==="warning").length,S=w===0,$=t.panels.flatMap(T=>T.outline),A=$.length?xe($):{w:0,h:0};return{ok:S,summary:S?`Folds correctly: ${i.length} checks passed${y?`, ${y} warning${y>1?"s":""}`:""}.`:`${w} problem${w>1?"s":""} found${y?` and ${y} warning${y>1?"s":""}`:""}. Fix them and check again.`,checks:i,issues:o,measurements:{sheet:{width:nt(A.w),height:nt(A.h)},boardArea:nt(t.panels.reduce((T,R)=>T+he(R.outline),0)),cutLength:nt(tt(c)),creaseLength:nt(tt(Le(t))),glueArea:nt(ne()),panels:t.panels.length,pieces:Z()}}}function ne(){try{return F}catch{return 0}}function Z(){try{return X}catch{return[]}}}var nt=t=>Math.round(t*10)/10,Uo=new Set(["wall","base","lid","header"]);function Si(t,n){let e=[t.role,n.role];return e.includes("tuck")?"The tuck flap is probably too long for the box height: make it shorter.":e.includes("dust")?"Dust flaps are probably too deep or too wide: make them smaller or taper their ends.":e.includes("glue")?"Taper the glue flap ends so they clear the neighbouring flaps.":"Check the fold angles and panel sizes."}var ki={print:{cut:"#111111",crease:"#2563eb",reverse:"#dc2626",width:.3,dash:"3 2",rdash:"5 1.5 1 1.5"},cricut:{cut:"#000000",crease:"#2563eb",reverse:"#2563eb",width:.25,dash:"",rdash:""},laser:{cut:"#ff0000",crease:"#0000ff",reverse:"#0000ff",width:.01,dash:"",rdash:""}},C=t=>(Math.round(t*1e3)/1e3).toString(),Tt=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function qe(t,n={}){let e=n.profile??"print",o=ki[e],i=n.margin??10,r=t.panels.flatMap(b=>b.outline),s=xe(r),a=e==="print"?16:0,l=s.w+2*i,u=s.h+2*i+a,h=b=>b-s.minX+i,d=b=>s.maxY-b+i,m=b=>`${C(h(b[0]))},${C(d(b[1]))}`,g=b=>{let _=b.length>2&&Math.hypot(b[0][0]-b[b.length-1][0],b[0][1]-b[b.length-1][1])<.02;return(_?b.slice(0,-1):b).map((F,L)=>`${L?"L":"M"}${m(F)}`).join("")+(_?"Z":"")},p=[];if(p.push('<?xml version="1.0" encoding="UTF-8"?>'),p.push(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="${C(l)}mm" height="${C(u)}mm" viewBox="0 0 ${C(l)} ${C(u)}">`),p.push(`<title>${Tt(t.name)}</title>`),p.push(`<desc>Made with fold-engine. Units: millimetres. ${t.kind==="card"?"Card":"Board"} ${t.material.thickness} mm. Cut on the solid lines, fold on the dashed lines.</desc>`),e==="print"){p.push('<defs><pattern id="glue" width="2.5" height="2.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="2.5" stroke="#9ca3af" stroke-width="0.35"/></pattern></defs>'),p.push('<g id="glue-areas" inkscape:groupmode="layer" inkscape:label="Glue">');for(let b of t.panels.filter(_=>_.role==="glue"))p.push(`<path d="${g([...b.outline,b.outline[0]])}" fill="url(#glue)" stroke="none"/>`);p.push("</g>")}let f=t.pieces.map(b=>b.id);p.push(`<g id="cut" inkscape:groupmode="layer" inkscape:label="Cut" fill="none" stroke="${o.cut}" stroke-width="${o.width}" stroke-linejoin="round" stroke-linecap="round">`);for(let b of f)for(let _ of Do(Ce(t,b)))p.push(`<path d="${g(_)}"/>`);p.push("</g>");let x=Le(t),v=t.kind==="card",E=v?x.filter(b=>b.angle<0):x.filter(b=>b.angle>=0),k=v?x.filter(b=>b.angle>=0):x.filter(b=>b.angle<0);p.push(`<g id="crease" inkscape:groupmode="layer" inkscape:label="${v?"Valley fold (score)":"Fold (score)"}" fill="none" stroke="${o.crease}" stroke-width="${o.width}"${o.dash?` stroke-dasharray="${o.dash}"`:""}>`);for(let b of E)p.push(`<path d="M${m(b.a)}L${m(b.b)}"/>`);if(p.push("</g>"),k.length){p.push(`<g id="crease-reverse" inkscape:groupmode="layer" inkscape:label="${v?"Mountain fold (score)":"Reverse fold"}" fill="none" stroke="${o.reverse}" stroke-width="${o.width}"${o.rdash?` stroke-dasharray="${o.rdash}"`:""}>`);for(let b of k)p.push(`<path d="M${m(b.a)}L${m(b.b)}"/>`);p.push("</g>")}if(v&&e==="print"){p.push('<g id="glue-marks" inkscape:groupmode="layer" inkscape:label="Glue tab positions" fill="none" stroke="#9ca3af" stroke-width="0.25" stroke-dasharray="1 1">');for(let _ of t.marks??[])p.push(`<path d="${g([..._.outline,_.outline[0]])}"/>`);p.push("</g>"),p.push('<g id="labels" inkscape:groupmode="layer" inkscape:label="Labels" font-family="Helvetica, Arial, sans-serif" fill="#6b7280" text-anchor="middle">');for(let _ of t.pieces.filter(I=>I.id!=="card")){let I=t.panels.filter(L=>L.piece===_.id).flatMap(L=>L.outline);if(!I.length)continue;let F=xe(I);p.push(`<text x="${C(h(F.minX+F.w/2))}" y="${C(d(F.minY)+4.5)}" font-size="2.8">${Tt(_.label)} \xB7 glue the tabs on the marks</text>`)}for(let _ of t.panels.filter(I=>I.role==="glue")){let I=Et(_.outline);p.push(`<text x="${C(h(I[0]))}" y="${C(d(I[1])+.8)}" font-size="2.2">glue</text>`)}let b=u-a+6;p.push(`<text x="${C(i)}" y="${C(b)}" font-size="3.2" text-anchor="start" fill="#111111">${Tt(t.name)}</text>`),p.push('<g font-size="2.6" text-anchor="start">'),p.push(`<line x1="${C(i)}" y1="${C(b+5)}" x2="${C(i+8)}" y2="${C(b+5)}" stroke="${o.cut}" stroke-width="0.3"/><text x="${C(i+10)}" y="${C(b+5.9)}">cut</text>`),p.push(`<line x1="${C(i+20)}" y1="${C(b+5)}" x2="${C(i+28)}" y2="${C(b+5)}" stroke="${o.crease}" stroke-width="0.3" stroke-dasharray="${o.dash}"/><text x="${C(i+30)}" y="${C(b+5.9)}">valley fold</text>`),p.push(`<line x1="${C(i+52)}" y1="${C(b+5)}" x2="${C(i+60)}" y2="${C(b+5)}" stroke="${o.reverse}" stroke-width="0.3" stroke-dasharray="${o.rdash}"/><text x="${C(i+62)}" y="${C(b+5.9)}">mountain fold (seen from the printed side)</text>`),p.push(`<text x="${C(i+126)}" y="${C(b+5.9)}">${s.w.toFixed(0)} \xD7 ${s.h.toFixed(0)} mm \xB7 ${t.material.thickness} mm card</text>`),p.push("</g></g>")}if(e==="print"&&!v){p.push('<g id="labels" inkscape:groupmode="layer" inkscape:label="Labels" font-family="Helvetica, Arial, sans-serif" fill="#6b7280" text-anchor="middle">');for(let _ of t.panels){let I=he(_.outline);if(I<250)continue;let F=Et(_.outline),L=Math.max(2,Math.min(4,Math.sqrt(I)/9)),H=_.role==="glue"?"glue":_.label;p.push(`<text x="${C(h(F[0]))}" y="${C(d(F[1])+L*.35)}" font-size="${C(L)}">${Tt(H)}</text>`)}let b=u-a+6;p.push(`<text x="${C(i)}" y="${C(b)}" font-size="3.2" text-anchor="start" fill="#111111">${Tt(t.name)}</text>`),p.push('<g font-size="2.6" text-anchor="start">'),p.push(`<line x1="${C(i)}" y1="${C(b+5)}" x2="${C(i+8)}" y2="${C(b+5)}" stroke="${o.cut}" stroke-width="0.3"/><text x="${C(i+10)}" y="${C(b+5.9)}">cut</text>`),p.push(`<line x1="${C(i+22)}" y1="${C(b+5)}" x2="${C(i+30)}" y2="${C(b+5)}" stroke="${o.crease}" stroke-width="0.3" stroke-dasharray="${o.dash}"/><text x="${C(i+32)}" y="${C(b+5.9)}">fold away from you (printed side up)</text>`),p.push(`<rect x="${C(i+92)}" y="${C(b+3.5)}" width="8" height="3" fill="url(#glue)"/><text x="${C(i+102)}" y="${C(b+5.9)}">glue</text>`),p.push(`<text x="${C(i+116)}" y="${C(b+5.9)}">${s.w.toFixed(0)} \xD7 ${s.h.toFixed(0)} mm \xB7 board ${t.material.thickness} mm</text>`),p.push("</g></g>")}return p.push("</svg>"),p.join(`
`)}function Ge(t){let n=[],e=(i,r)=>n.push(i,typeof r=="number"?(Math.round(r*1e4)/1e4).toString():r);e(0,"SECTION"),e(2,"HEADER"),e(9,"$ACADVER"),e(1,"AC1009"),e(9,"$INSUNITS"),e(70,4),e(0,"ENDSEC"),e(0,"SECTION"),e(2,"TABLES"),e(0,"TABLE"),e(2,"LAYER"),e(70,3);for(let[i,r]of[["CUT",1],["CREASE",5],["REVERSE_CREASE",3]])e(0,"LAYER"),e(2,i),e(70,0),e(62,r),e(6,"CONTINUOUS");e(0,"ENDTAB"),e(0,"ENDSEC"),e(0,"SECTION"),e(2,"ENTITIES");let o=(i,r,s)=>{e(0,"LINE"),e(8,i),e(10,r[0]),e(20,r[1]),e(30,0),e(11,s[0]),e(21,s[1]),e(31,0)};for(let i of Ce(t))o("CUT",i.a,i.b);for(let i of Le(t))o(i.angle<0?"REVERSE_CREASE":"CREASE",i.a,i.b);return e(0,"ENDSEC"),e(0,"EOF"),n.join(`
`)+`
`}import{readFileSync as Xo,existsSync as Wo}from"node:fs";import{fileURLToPath as Mi}from"node:url";import{dirname as $i,join as rt}from"node:path";var it=$i(Mi(import.meta.url)),Pi="0.188.0";function Ln(t,n="viewer"){if(t)return Qo(t);for(let e of[rt(it,`${n}.js`),rt(it,`../${n}.js`),rt(it,`../../dist/${n}.js`)])if(Wo(e))return`<script>${Xo(e,"utf8").replace(/<\/script/gi,"<\\/script")}</script>`;for(let e of[rt(it,`${n}.esm.js`),rt(it,`../server/${n}.esm.js`),rt(it,`../../server/${n}.esm.js`)])if(Wo(e))return Qo(Xo(e,"utf8"));throw new Error("The 3D viewer is missing. Run `npm run build` first.")}function Qo(t){let n=`https://cdn.jsdelivr.net/npm/three@${Pi}`,e={imports:{three:`${n}/build/three.module.js`,"three/examples/jsm/":`${n}/examples/jsm/`}};return`<script type="importmap">${JSON.stringify(e)}</script>
<script type="module">${t.replace(/<\/script/gi,"<\\/script")}</script>`}var Pe=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),Nn=t=>JSON.stringify(t).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029");function st(t){return t.replace(/×/g,"x").toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g,"").trim().replace(/[\s_]+/g,"-").replace(/-+/g,"-").slice(0,60)||"pattern"}function Vn(t,n,e={}){let o=n.measurements.pieces[0],r=[t.view?.caption??(o?`Inside ${o.inside.map(a=>Math.round(a)).join(" \xD7 ")} mm`:""),`${t.material.thickness} mm ${t.material.finish} board`,`${t.panels.length} panels`,t.pieces.length>1?`${t.pieces.length} pieces`:""].filter(Boolean).join("  \xB7  "),s={pattern:t,report:n,svg:qe(t,{profile:"print"}),dxf:Ge(t),slug:st(t.name)};return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${Pe(t.name)}</title>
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
  <div class="eyebrow">Fold engine \xB7 ${Pe(t.template??"custom pattern")}</div>
  <h1>${Pe(t.name)}</h1>
  <div class="sub">${Pe(r)}</div>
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
  <div class="dl-head"><div><h2>Dieline</h2><p>${Pe(`${n.measurements.sheet.width} \xD7 ${n.measurements.sheet.height} mm \xB7 cut ${Math.round(n.measurements.cutLength)} mm \xB7 fold ${Math.round(n.measurements.creaseLength)} mm`)}</p></div><button id="dieline-close" aria-label="Close">\u2715</button></div>
  <div id="dieline-art"></div>
  <div class="dl-foot"><button id="dl-svg" class="primary">Download SVG</button><button id="dl-dxf">Download DXF</button></div>
</aside>
<script>window.__FOLD__ = ${Nn(s)};</script>
${Ln(e.viewerModule)}
</body>
</html>`}function On(t){if(!t||typeof t!="object")throw new Error("A pattern must be a JSON object.");if(!Array.isArray(t.panels)||!t.panels.length)throw new Error("A pattern needs a non-empty `panels` array.");let n={format:De,name:String(t.name??"Custom pattern"),template:t.template,params:t.params,units:"mm",material:{name:t.material?.name??"board",thickness:Number(t.material?.thickness??.4),finish:t.material?.finish??"kraft"},panels:t.panels.map((e,o)=>{if(!Array.isArray(e.outline))throw new Error(`Panel ${e.id??o} needs an \`outline\` array of [x, y] points.`);return{role:"wall",piece:"main",label:e.id??`Panel ${o+1}`,...e}}),seams:t.seams??[],glue:t.glue??[],pieces:t.pieces??[],steps:t.steps??[],expect:t.expect,view:t.view};if(!n.pieces.length){let e=[...new Set(n.panels.map(o=>o.piece))];n.pieces=e.map(o=>({id:o,label:o,root:n.panels.find(i=>i.piece===o&&!i.parent)?.id??""}))}if(!n.steps.length){let e=Math.max(1,...n.panels.map(o=>o.step??1));n.steps=Array.from({length:e},(o,i)=>({n:i+1,label:`Step ${i+1}`})),n.panels.forEach(o=>{o.parent&&!o.step&&(o.step=1)})}return n}var pr=on(Ft(),1);var er=on(Ft(),1),Kt=4,Cn=t=>Math.round(t*100)/100,P=(t,n)=>[Cn(t),Cn(n)];function tr(t,n,e,o){let i=Math.max(Kt,n*.06),r=i,s=n-i,a=s-r,l=n/2;if(e<=.5||a<4)return[];switch(t){case"gable":return[P(r,0),P(l,e),P(s,0)];case"arch":{let u=[P(r,0)],h=a/2;for(let d=1;d<20;d++){let m=Math.PI-Math.PI*d/20;u.push(P(l+h*Math.cos(m),e*Math.sin(m)))}return u.push(P(s,0)),u}case"tiers":{let u=e/3,h=a,d=a*.68,m=a*.36;return[P(l-h/2,0),P(l-h/2,u),P(l-d/2,u),P(l-d/2,2*u),P(l-m/2,2*u),P(l-m/2,3*u),P(l+m/2,3*u),P(l+m/2,2*u),P(l+d/2,2*u),P(l+d/2,u),P(l+h/2,u),P(l+h/2,0)]}case"spire":{let u=Math.max(5,a*.42),h=e*.42;return[P(l-u/2,0),P(l-u/2,h),P(l,e),P(l+u/2,h),P(l+u/2,0)]}case"crenels":{let u=e*.45,h=Math.max(3,Math.round(a/9)|1),d=a/h,m=[P(r,0)];for(let g=0;g<h;g++){let p=r+g*d,f=p+d,x=g%2===0;m.push(P(p,x?e:u),P(f,x?e:u))}return m.push(P(s,0)),m}case"sawtooth":{let u=Math.max(2,Math.round(a/14)),h=a/u,d=[P(r,0)];for(let m=0;m<u;m++){let g=r+m*h;d.push(P(g,e),P(g+h,e*.25))}return d.push(P(s,0)),d}case"custom":return(o??[]).map(u=>P(u[0],u[1]));default:return[]}}function nr(t,n,e){if(t==="flat"||t==="custom")return 0;let o=e-3,i=t==="spire"?n*.9:t==="crenels"?Math.min(9,n*.25):t==="sawtooth"?n*.22:t==="tiers"?n*.45:n*.38;return Cn(Math.max(0,Math.min(o,i)))}function or(t,n,e,o){return[P(t,n),P(e,n),P(e,o),P(t,o)]}function Zo(t,n,e,o){let i=e-t,r=i/2,s=o-r;if(s<=n+.5)return or(t,n,e,o);let a=[P(t,n),P(e,n),P(e,s)];for(let l=1;l<10;l++){let u=Math.PI*l/10;a.push(P(t+r+r*Math.cos(u),s+r*Math.sin(u)))}return a.push(P(t,s)),a}function Ai(t,n,e,o=18){let i=[];for(let r=0;r<o;r++){let s=2*Math.PI*r/o;i.push(P(t+e*Math.cos(s),n+e*Math.sin(s)))}return i}function rr(t,n,e){let o=[],i=Math.max(3,t*.14),r=Math.max(3,n*.08),s=Math.max(3,n*.08),a=0;if(e.door){let u=Math.min(Math.max(6,t*.24),t-2*i),h=Math.min(n*.32,22);if(u>=4&&h>=6){let d=(t-u)/2;o.push(Zo(d,2,d+u,2+h)),a=2+h,s=a+Math.max(3,n*.06)}}let l=e.windows;if(l&&l.rows>0&&l.cols>0){let u=(t-2*i)/l.cols,h=(n-s-r)/l.rows,d=Math.min(u*.58,u-2.5),m=Math.min(h*.62,h-2.5);if(d>=2&&m>=2)for(let g=0;g<l.rows;g++)for(let p=0;p<l.cols;p++){let f=i+u*(p+.5),x=s+h*(g+.5);l.shape==="round"?o.push(Ai(f,x,Math.min(d,m)/2)):l.shape==="arched"?o.push(Zo(f-d/2,x-m/2,f+d/2,x+m/2)):o.push(or(f-d/2,x-m/2,f+d/2,x+m/2))}}return o}function Ti(t,n){let e=n[n.length-1],o=n.slice(0,-1).reverse().map(([i,r])=>P(-i,r));return[P(-t,0),P(t,0),...n.slice(0,-1),P(0,e[1]),...o]}function Jt(t,n,e,o,i,r,s=4){let a=[P(t+i/2,.5),P(t+i/2,e)],l=o-e;for(let h=0;h<s;h++){let d=e+l*.86*h/s,m=n*(1-.62*h/s);if(a.push(P(t+m,d)),h<s-1){let g=n*(1-.62*(h+1)/s);a.push(P(t+g*.42,e+l*.86*(h+1)/s))}}a.push(P(t,o));let u=a.slice(0,-1).reverse().map(([h,d])=>P(2*t-h,d));return[...a,...u]}function Jo(t,n){let e=[P(-t,0),P(t,0)];for(let o=0;o<=16;o++){let i=t-2*t*o/16;e.push(P(i,n*(.35+.65*Math.sin(Math.PI*o/16))))}return e}function Ko(t){let[n,...e]=t.map(s=>[s]),o=er.default.union(n,...e),i=[],r=-1;for(let s of o){let a=s[0].slice(0,-1),l=Math.abs(sr(a));l>r&&(r=l,i=a)}return zn(i.map(([s,a])=>P(s,a)))}function ir(t,n,e,o){let i=n/2;switch(t){case"tree":{let r=Math.min(8,e*.1);return Ko([Jo(i,r),Jt(0,i*.96,r+e*.07,e,Math.max(5,n*.12),r)])}case"forest":{let r=Math.min(10,e*.13);return Ko([Jo(i,r),Jt(i*.58,i*.4,r+e*.04,e*.66,Math.max(4,n*.07),r,3),Jt(-i*.6,i*.38,r+e*.04,e*.76,Math.max(4,n*.07),r,3),Jt(0,i*.5,r+e*.05,e,Math.max(5,n*.08),r,4)])}case"mountains":return[P(-i,0),P(i,0),P(i,e*.3),P(i*.78,e*.5),P(i*.6,e*.42),P(i*.36,e*.7),P(i*.24,e*.64),P(0,e),P(-i*.16,e*.84),P(-i*.26,e*.88),P(-i*.46,e*.56),P(-i*.62,e*.64),P(-i*.82,e*.4),P(-i,e*.28)];case"heart":{let s=[];for(let h=0;h<72;h++){let d=2*Math.PI*h/72;s.push([16*Math.pow(Math.sin(d),3),13*Math.cos(d)-5*Math.cos(2*d)-2*Math.cos(3*d)-Math.cos(4*d)])}let a=-6.5,l=11.8,u=[];for(let h=0;h<72;h++){let d=s[h],m=s[(h+1)%72],g=d[1]>=a,p=m[1]>=a;if(g&&u.push(d),g!==p){let f=(a-d[1])/(m[1]-d[1]);u.push([d[0]+f*(m[0]-d[0]),a])}}return zn(u.map(([h,d])=>P(h*i/16,(d-a)*e/(l-a))))}case"house":{let r=i*.8,s=e*.56,a=d=>s+(e-s)*(1-Math.abs(d)/i),l=i*.42,u=i*.64,h=a(l)+(e-s)*.14;return[P(-r,0),P(r,0),P(r,s),P(i,s),P(u,a(u)),P(u,h),P(l,h),P(l,a(l)),P(0,e),P(-i,s),P(-r,s)]}case"castle":{let r=e*.74,s=i*.32,a=e*.46,l=i*.3,u=Math.min(5,e*.06),h=e*.8;return Ti(i,[P(i,r),P(i-s/3,r),P(i-s/3,r-u),P(i-2*s/3,r-u),P(i-2*s/3,r),P(i-s,r),P(i-s,a),P(l,a),P(l,h),P(0,e)])}case"custom":return zn((o??[]).map(r=>P(r[0],r[1])));default:return[P(-i,0),P(i,0),P(i,e),P(-i,e)]}}function sr(t){let n=0;for(let e=0;e<t.length;e++){let o=t[e],i=t[(e+1)%t.length];n+=o[0]*i[1]-i[0]*o[1]}return n/2}function zn(t){return sr(t)<0?[...t].reverse():t}var ze=class extends Error{constructor(e){super(e.join(" "));this.errors=e}errors},ur={width:150,depth:105,thickness:.3,color:"#f5f1e8"},Fn=["flat","gable","arch","tiers","spire","crenels","sawtooth","custom"],Hn=["tree","forest","mountains","heart","house","castle","rect","custom"],ar={tree:"#5d8a5e",forest:"#3f6b4c",mountains:"#7189a8",heart:"#cf4a52",house:"#c98a5b",castle:"#a3a7ad",rect:"#e0be63",custom:"#8b7bb5"},jn=1.5,ue=t=>typeof t=="number"&&Number.isFinite(t),ve=t=>Math.round(t*100)/100;function dr(t){let n=[],e=t??{};if(typeof e!="object"||Array.isArray(e))throw new ze(["A card must be a JSON object with `card` and `elements`."]);let o={...ur,...e.card??{}};for(let r of["width","depth","thickness"])(!ue(o[r])||o[r]<=0)&&n.push(`card.${r} must be a positive number of mm (got ${JSON.stringify(o[r])}).`);ue(o.width)&&(o.width<60||o.width>600)&&n.push(`card.width = ${o.width} mm: use 60 to 600 mm.`),ue(o.depth)&&(o.depth<40||o.depth>400)&&n.push(`card.depth = ${o.depth} mm: use 40 to 400 mm.`),ue(o.thickness)&&o.thickness>1.2&&n.push(`card.thickness = ${o.thickness} mm is too thick to fold a pop-up; use 0.2 to 0.5 mm cardstock.`),(!Array.isArray(e.elements)||!e.elements.length)&&n.push("A card needs a non-empty `elements` array (steps and V-folds)."),Array.isArray(e.elements)&&e.elements.length>24&&n.push(`${e.elements.length} elements is too many for one card (24 at most).`);let i=[];if((Array.isArray(e.elements)?e.elements:[]).forEach((r,s)=>{let a=`elements[${s}]`;if(!r||typeof r!="object"){n.push(`${a} must be an object.`);return}if(r.type==="step"){for(let h of["x","width","depth","height"])ue(r[h])||n.push(`${a} (step) needs a number \`${h}\` in mm.`);for(let h of["width","depth","height"])ue(r[h])&&r[h]<=0&&n.push(`${a}.${h} must be positive.`);let l=r.roof??"flat";Fn.includes(l)||n.push(`${a}.roof must be one of ${Fn.join(", ")} (got "${l}").`),l==="custom"&&!lr(r.roofPoints)&&n.push(`${a}.roofPoints must be a list of [u, v] points for a custom roof.`),r.windows!==void 0&&(!ue(r.windows?.rows)||!ue(r.windows?.cols)||r.windows.rows<0||r.windows.cols<0||r.windows.rows>12||r.windows.cols>12)&&n.push(`${a}.windows must be {"rows": 0-12, "cols": 0-12}.`);let u={type:"step",x:r.x,width:r.width,depth:r.depth,height:r.height,roof:l,roofHeight:ue(r.roofHeight)&&r.roofHeight>0?r.roofHeight:l==="custom"?0:nr(l,r.width,r.depth),...r.roofPoints?{roofPoints:r.roofPoints}:{},...r.windows?{windows:{rows:Math.round(r.windows.rows),cols:Math.round(r.windows.cols),shape:r.windows.shape??"square"}}:{},door:!!r.door,label:r.label?String(r.label):`Block ${i.filter(h=>h.type==="step").length+1}`,...r.color?{color:String(r.color)}:{}};i.push(u)}else if(r.type==="vfold"){for(let h of["at","width","height"])ue(r[h])||n.push(`${a} (vfold) needs a number \`${h}\` in mm.`);for(let h of["width","height"])ue(r[h])&&r[h]<=0&&n.push(`${a}.${h} must be positive.`);let l=r.shape??"rect";Hn.includes(l)||n.push(`${a}.shape must be one of ${Hn.join(", ")} (got "${l}").`),l==="custom"&&!lr(r.points)&&n.push(`${a}.points must be a list of [x, y] points for a custom shape.`),r.angle!==void 0&&!ue(r.angle)&&n.push(`${a}.angle must be a number of degrees.`);let u={type:"vfold",at:r.at,angle:ue(r.angle)?r.angle:45,width:r.width,height:r.height,shape:l,...r.points?{points:r.points}:{},tab:ue(r.tab)&&r.tab>0?r.tab:9,label:r.label?String(r.label):`${Ri(l)} ${i.filter(h=>h.type==="vfold").length+1}`,color:r.color?String(r.color):ar[l]??ar.custom};i.push(u)}else n.push(`${a}.type must be "step" (cut from the card, stands at 90\xB0) or "vfold" (glued piece, stands at 180\xB0); got ${JSON.stringify(r.type)}.`)}),n.length)throw new ze(n);return{name:e.name?String(e.name):"Pop-up card",card:o,elements:i}}var Ri=t=>t.charAt(0).toUpperCase()+t.slice(1),lr=t=>Array.isArray(t)&&t.length>=3&&t.length<=400&&t.every(n=>Array.isArray(n)&&n.length===2&&ue(n[0])&&ue(n[1]));function Dn(t){let n=dr(t),e=n.card.width,o=n.card.depth,i=n.card.thickness,r=n.card.color,s=n.elements.map((M,G)=>({e:M,i:G})).filter(M=>M.e.type==="step"),a=n.elements.map((M,G)=>({e:M,i:G})).filter(M=>M.e.type==="vfold"),l=s.length?90:180,u=[],h=[],d=[],m={},g={},p={},f=[],x=l===90?"Floor page":"Right page",v=l===90?"Back page":"Left page",E=[...s].sort((M,G)=>M.e.x-G.e.x),k=[[0,-o],[e,-o],[e,0]];for(let{e:M}of[...E].reverse())k.push([M.x+M.width,0],[M.x+M.width,-M.depth],[M.x,-M.depth],[M.x,0]);k.push([0,0]);let b=[[0,0]];for(let{e:M}of E)b.push([M.x,0],[M.x,M.height],[M.x+M.width,M.height],[M.x+M.width,0]);b.push([e,0],[e,o],[0,o]);let _=[],I=0;for(let{e:M}of E)M.x>I+.01&&_.push({a:[I,0],b:[M.x,0]}),I=Math.max(I,M.x+M.width);e>I+.01&&_.push({a:[I,0],b:[e,0]}),u.push({id:"page-1",label:x,role:"base",piece:"card",outline:at(k)}),u.push({id:"page-2",label:v,role:"base",piece:"card",outline:at(b),parent:"page-1",hinge:{a:[0,0],b:[e,0],segments:_},angle:-180,step:1}),m["page-1"]={kind:"base"},m["page-2"]={kind:"turn",axisY:0,k:1},g["page-1"]=g["page-2"]=r,p["page-1"]=p["page-2"]=-1;for(let{e:M,i:G}of s){let Y=M.x,X=M.x+M.width,W=M.depth,ne=M.height,Z=ne-W,c=tr(M.roof??"flat",M.width,M.roofHeight??0,M.roofPoints),w=[[Y,-W],[X,-W],[X,Z]];for(let[R,z]of[...c].reverse())w.push([Y+R,Z+z]);w.push([Y,Z]);let y=[[Y,Z]];for(let[R,z]of c)y.push([Y+R,Z+z]);y.push([X,Z],[X,ne],[Y,ne]);let S=rr(M.width,ne,{windows:M.windows,door:M.door}).map(R=>R.map(([z,O])=>[ve(Y+z),ve(-W+O)])),$=`step-${G}-front`,A=`step-${G}-top`,T=c.length?[{a:[Y,Z],b:[Y+c[0][0],Z]},{a:[Y+c[c.length-1][0],Z],b:[X,Z]}].filter(R=>R.b[0]-R.a[0]>.01):void 0;u.push({id:$,label:`${M.label} front`,role:"wall",piece:"card",outline:at(w),parent:"page-1",hinge:{a:[Y,-W],b:[X,-W]},angle:-90,step:1,...S.length?{holes:S}:{}}),u.push({id:A,label:`${M.label} top`,role:"wall",piece:"card",outline:at(y),parent:$,hinge:{a:[Y,Z],b:[X,Z],...T?{segments:T}:{}},angle:90,step:1}),h.push({label:`${M.label} back fold`,panel:A,other:"page-2",a:[Y,ne],b:[X,ne],angle:-90}),m[$]={kind:"turn",parent:void 0,axisY:-W,k:1},m[A]={kind:"turn",parent:$,axisY:Z,k:-1},g[$]=g[A]=M.color??r,p[$]=p[A]=G}let F=e+18,L=o,H=0;for(let{e:M,i:G}of a){let Y=(M.angle??45)*Math.PI/180,X=Math.sin(Y),W=Math.cos(Y),ne=M.tab??9,Z=ne,c=ir(M.shape??"rect",M.width,M.height,M.points),w=cr(c,1),y=cr(c,-1),S=M.width/2;L-M.height-Z<-o&&L<o&&(F+=H+14,L=o,H=0);let $=[ve(F+S),ve(L-M.height)];L=L-M.height-Z-17,H=Math.max(H,M.width);let A=j=>[ve(j[0]+$[0]),ve(j[1]+$[1])],T=Yn(w??[],y??[]),R=en(w??[],1),z=en(y??[],-1),O=j=>`v-${G}-${j}`,B=`v-${G}`,V=O("right"),q=O("left");w&&u.push({id:V,label:`${M.label} right half`,role:"wall",piece:B,outline:at(w.map(A))}),y&&u.push({id:q,label:`${M.label} left half`,role:"wall",piece:B,outline:at(y.map(A)),parent:V,hinge:{a:A([0,0]),b:A([0,Math.max(T,.01)])},angle:120,step:1}),m[V]={kind:"vfold",part:"right",origin:$,at:M.at,angle:M.angle??45},m[q]={kind:"vfold",part:"left",origin:$,at:M.at,angle:M.angle??45};for(let j of[1,-1]){let fe=j===1?R:z,Me=Math.max(5,Math.min(ne,(fe-6-jn/X)/(.7+W/X))),we=jn/X,_e=(Me*W+jn)/X,lt=fe,je=fe-Me*.7,Ue=[[_e,-Me],[je,-Me],[lt,0],[we,0]].map(([Rt,It])=>[ve(j*Rt),ve(It)]),yr=je-_e>1&&lt-we>2,ct=O(j===1?"tab-right":"tab-left"),vr=j===1?Ue:[...Ue].reverse();if(yr){u.push({id:ct,label:`${M.label} ${j===1?"right":"left"} tab`,role:"glue",piece:B,outline:vr.map(A),parent:j===1?V:q,hinge:{a:A([j*we,0]),b:A([j*lt,0])},angle:90,step:1}),m[ct]={kind:"vfold",part:j===1?"tab-right":"tab-left",origin:$,at:M.at,angle:M.angle??45},f.push({panel:ct,target:j===1?"page-1":"page-2"});let Rt=j===1?[W,-X]:[W,X],It=j===1?[X,W]:[X,-W],wr=Ue.map(([Qn,Zn])=>[ve(M.at+Math.abs(Qn)*Rt[0]+-Zn*It[0]),ve(Math.abs(Qn)*Rt[1]+-Zn*It[1])]);d.push({outline:wr,label:j===1?`${M.label}`:void 0}),g[ct]=M.color,p[ct]=G}}g[V]=g[q]=M.color,p[V]=p[q]=G}let Q={spec:n,width:e,depth:o,display:l,motions:m,glued:f,colors:g,element:p},U=n.name??"Pop-up card";return{format:De,kind:"card",name:U,template:"popup-card",params:n,units:"mm",material:{name:"cardstock",thickness:i,finish:"white"},panels:u,seams:[],glue:f.map(M=>({flap:M.panel,target:M.target})),pieces:[{id:"card",label:"Card",root:"page-1"},...a.map(({e:M,i:G})=>({id:`v-${G}`,label:M.label,root:`v-${G}-right`}))],steps:[{n:1,label:"Open the card"}],links:h,marks:d,card:Q,view:{caption:`${e} \xD7 ${2*o} mm open, ${e} \xD7 ${o} mm closed \xB7 seen at ${l}\xB0`}}}function at(t){let n=[];for(let o of t){let i=n[n.length-1];(!i||Math.hypot(o[0]-i[0],o[1]-i[1])>1e-6)&&n.push(o)}for(;n.length>1&&Math.hypot(n[0][0]-n[n.length-1][0],n[0][1]-n[n.length-1][1])<1e-6;)n.pop();let e=[];for(let o=0;o<n.length;o++){let i=n[(o-1+n.length)%n.length],r=n[o],s=n[(o+1)%n.length],a=(r[0]-i[0])*(s[1]-r[1])-(r[1]-i[1])*(s[0]-r[0]);Math.abs(a)>1e-7&&e.push(r)}return e}function cr(t,n){let o=n===1?[[0,-1e5],[1e5,-1e5],[1e5,1e5],[0,1e5]]:[[-1e5,-1e5],[0,-1e5],[0,1e5],[-1e5,1e5]];try{let i=pr.default.intersection([t],[o]);return i.length!==1||i[0].length!==1?null:i[0][0].slice(0,-1).map(([s,a])=>[ve(s),ve(a)])}catch{return null}}function Yn(t,n){let e=o=>{let i=0;for(let r=0;r<o.length;r++){let s=o[r],a=o[(r+1)%o.length];Math.abs(s[0])<1e-6&&Math.abs(a[0])<1e-6&&(i=Math.max(i,s[1],a[1]))}return i};return Math.min(e(t),e(n))}function en(t,n){let e=0;for(let o=0;o<t.length;o++){let i=t[o],r=t[(o+1)%t.length];if(Math.abs(i[1])<1e-6&&Math.abs(r[1])<1e-6){let s=Math.min(n*i[0],n*r[0]),a=Math.max(n*i[0],n*r[0]);s<.01&&(e=Math.max(e,a))}}return e}function qn(t,n){let e=t.card;if(!e)throw new Error("This pattern is not a pop-up card.");let i=(180-Math.max(0,Math.min(180,n)))*Math.PI/180,r=new Map,s=Ve([0,0,0],[1,0,0],i),a=(l,u=new Set)=>{let h=r.get(l);if(h)return h;if(u.has(l))throw new Error(`Card motion loops at ${l}`);u.add(l);let d=e.motions[l],m=Ae;if(!d||d.kind==="base")m=Ae;else if(d.kind==="turn"){let g=d.parent?a(d.parent,u):Ae;m=Te(g,Ve([0,d.axisY,0],[1,0,0],d.k*i))}else m=Bi(d,i,s);return r.set(l,m),m};for(let l of t.panels)a(l.id);return r}function tn(t,n,e,o,i){let r=[t[0],n[0],e[0],t[1],n[1],e[1],t[2],n[2],e[2]],s=[r[0]*i[0]+r[1]*i[1],r[3]*i[0]+r[4]*i[1],r[6]*i[0]+r[7]*i[1]];return{r,t:[o[0]-s[0],o[1]-s[1],o[2]-s[2]]}}function Ii(t,n){let e=t*Math.PI/180,o=Math.sin(e),i=Math.cos(e),r=[i,-o,0],s=[i,o*Math.cos(n),o*Math.sin(n)],a=le(r,s);return Ne(a)<1e-9?[-o,-i,0]:pt(a)}function Bi(t,n,e){let o=t.angle*Math.PI/180,i=Math.sin(o),r=Math.cos(o),s=[t.at,0,0],a=[r,-i,0],l=[r,i*Math.cos(n),i*Math.sin(n)],u=Ii(t.angle,n),h=d=>[-d[0],-d[1],-d[2]];switch(t.part){case"right":return tn(a,u,le(a,u),s,t.origin);case"left":{let d=h(l);return tn(d,u,le(d,u),s,t.origin)}case"tab-right":{let m=h([i,r,0]);return tn(a,m,le(a,m),s,t.origin)}case"tab-left":{let d=[r,i,0],m=[i,-r,0],g=h(d),p=h(m);return Te(e,tn(g,p,le(g,p),s,t.origin))}}}var Gn=Array.from({length:44},(t,n)=>4+n*4).concat([180]);function hr(t,n,e,o,i){let r=re(n,t),s=re(o,e),a=re(i,e),l=le(r,a),u=se(s,l);if(Math.abs(u)<1e-9)return!1;let h=1/u,d=re(t,e),m=h*se(d,l);if(m<1e-6||m>1-1e-6)return!1;let g=le(d,s),p=h*se(r,g);if(p<1e-6||m+p>1-1e-6)return!1;let f=h*se(a,g);return f>1e-6&&f<1-1e-6}var Li=(t,n)=>{for(let e=0;e<3;e++)if(hr(t[e],t[(e+1)%3],n[0],n[1],n[2]))return!0;for(let e=0;e<3;e++)if(hr(n[e],n[(e+1)%3],t[0],t[1],t[2]))return!0;return!1};function Un(t,n={}){let e=t.card,o=e.width,i=e.depth,r=t.material.thickness,s=[],a=[],l=c=>s.push(c),u=(c,w,y)=>{let S=s.slice(w).filter($=>$.severity==="error").length;a.push({name:c,passed:S===0,detail:S?`${S} problem${S>1?"s":""}`:y()})},h=new Map(t.panels.map(c=>[c.id,c])),m=e.spec.elements,g=c=>m[c]?.label??`element ${c+1}`,p=s.length,f=m.map((c,w)=>({e:c,i:w})).filter(c=>c.e.type==="step"),x=[...f].sort((c,w)=>c.e.x-w.e.x);for(let{e:c,i:w}of f){let y=g(w);c.x<5&&l({severity:"error",code:"STEP_AT_EDGE",message:`${y} starts ${c.x.toFixed(1)} mm from the card's left edge; the paper left there is too thin to hold the card together.`,value:c.x,fix:"Keep at least 5 mm between a block and the card's edge: move it right."}),c.x+c.width>o-5&&l({severity:"error",code:"STEP_AT_EDGE",message:`${y} ends ${(o-c.x-c.width).toFixed(1)} mm from the card's right edge (the card is ${o} mm wide).`,value:o-c.x-c.width,fix:"Keep at least 5 mm between a block and the card's edge: move it left or make it narrower."}),c.depth>i-6&&l({severity:"error",code:"STEP_TOO_DEEP",message:`${y} is ${c.depth} mm deep, so its cut runs almost to the edge of the ${i} mm page.`,value:c.depth,fix:`Make it at most ${i-6} mm deep.`}),c.height>i-6&&l({severity:"error",code:"STEP_TOO_TALL",message:`${y} is ${c.height} mm tall, so its cut runs almost to the edge of the ${i} mm page.`,value:c.height,fix:`Make it at most ${i-6} mm tall.`}),c.width<8&&l({severity:"warning",code:"STEP_NARROW",message:`${y} is only ${c.width} mm wide and will be flimsy.`,value:c.width,fix:"Make blocks at least 8 mm wide."}),(c.depth<5||c.height<5)&&l({severity:"warning",code:"STEP_SMALL",message:`${y} is ${c.depth} mm deep and ${c.height} mm tall; under 5 mm it barely shows.`,fix:"Make depth and height at least 5 mm."});let S=c.roofHeight??0;S>c.depth-3&&l({severity:"error",code:"ROOF_TOO_TALL",message:`${y}'s roof is ${S} mm tall but the block is only ${c.depth} mm deep, so the roof would be cut out of the back page.`,value:S,fix:`Make the roof at most ${Math.max(0,c.depth-3)} mm tall, or make the block deeper.`});let $=h.get(`step-${w}-top`),A=$?.hinge?.segments??($?.hinge?[$.hinge]:[]),T=A.length?A[0].b[0]-A[0].a[0]:0,R=A.length>1?A[A.length-1].b[0]-A[A.length-1].a[0]:T;$&&(A.length<(c.roof&&c.roof!=="flat"?2:1)||Math.min(T,R)<Kt-.5)&&l({severity:"error",code:"ROOF_LEAVES_NO_FOLD",message:`${y}'s roof is so wide that the block's top is held by only ${Math.max(0,Math.min(T,R)).toFixed(1)} mm of fold on one side.`,fix:`Leave at least ${Kt} mm of fold on each side of the roof.`})}for(let c=1;c<x.length;c++){let w=x[c-1],y=x[c],S=y.e.x-(w.e.x+w.e.width);S<0?l({severity:"error",code:"STEPS_OVERLAP",message:`${g(w.i)} and ${g(y.i)} overlap by ${(-S).toFixed(1)} mm along the spine.`,value:-S,fix:`Move ${g(y.i)} to x = ${(w.e.x+w.e.width+4).toFixed(0)} mm or more.`}):S<3&&l({severity:"error",code:"STEPS_TOO_CLOSE",message:`Only ${S.toFixed(1)} mm of paper between ${g(w.i)} and ${g(y.i)}: it will tear.`,value:S,fix:"Leave at least 3 mm between blocks, or join them into one wider block."})}let v=m.map((c,w)=>({e:c,i:w})).filter(c=>c.e.type==="vfold");for(let{e:c,i:w}of v){let y=g(w),S=c.angle??45;(S<15||S>80)&&l({severity:"error",code:"VFOLD_ANGLE",message:`${y} is glued at ${S}\xB0 to the spine; a V-fold needs 15\xB0 to 80\xB0.`,value:S,fix:"Use 30\xB0 to 60\xB0: smaller angles open wider and stand more upright."}),(c.at<2||c.at>o-2)&&l({severity:"error",code:"VFOLD_OFF_SPINE",message:`${y} sits at ${c.at} mm along a ${o} mm spine.`,value:c.at,fix:"Put `at` inside the card."});let $=h.get(`v-${w}-right`),A=h.get(`v-${w}-left`);if(!$||!A){l({severity:"error",code:"VFOLD_SHAPE_SPLIT",message:`${y}'s shape falls apart into several pieces when it is split along its centre fold.`,fix:"The shape must be one outline that crosses x = 0 from the base up."});continue}let T=e.motions[$.id].origin,R=O=>O.map(([B,V])=>[B-T[0],V-T[1]]),z=Yn(R($.outline),R(A.outline));z<Math.min(15,c.height*.4)&&l({severity:"error",code:"VFOLD_RIDGE_SHORT",message:`${y}'s centre fold is only ${z.toFixed(1)} mm long, so it will not stand up straight.`,value:z,fix:"The shape must be solid along its centre line from the base up."});for(let[O,B]of[["right",$],["left",A]]){let V=en(R(B.outline),O==="right"?1:-1),q=h.get(`v-${w}-tab-${O}`),j=q?Math.abs(q.hinge.b[0]-q.hinge.a[0]):0;(!q||j<10)&&l({severity:"error",code:"VFOLD_TAB_SHORT",message:q?`${y}'s ${O} half is glued along only ${j.toFixed(1)} mm.`:`${y}'s ${O} half is too narrow at its base (${V.toFixed(1)} mm from the centre fold) to take a glue tab.`,value:j,fix:"Widen the bottom of the shape or the whole piece so each half has at least 15 mm of base from the centre fold."})}(c.tab??9)<6&&l({severity:"warning",code:"VFOLD_TAB_NARROW",message:`${y}'s glue tabs are ${c.tab} mm deep; under 6 mm they tend to peel.`,value:c.tab})}if(u("Paper rules",p,()=>[f.length?`${f.length} block${f.length===1?"":"s"}`:"",v.length?`${v.length} V-fold${v.length===1?"":"s"}`:""].filter(Boolean).join(", ")+(f.length?", at least 3 mm of paper between cuts":", glue tabs long enough")),s.some(c=>c.code==="STEPS_OVERLAP")||f.some(({e:c})=>c.x<0||c.x+c.width>o||c.depth>=i||c.height>=i))return Z();p=s.length;for(let c of t.panels)if(c.outline.length<3||he(c.outline)<1?l({severity:"error",code:"PANEL_DEGENERATE",message:`${c.label} has no area.`,panels:[c.id]}):St(c.outline)||l({severity:"error",code:"PANEL_SELF_INTERSECTS",message:`${c.label}'s outline crosses itself.`,panels:[c.id],fix:"For a custom shape, list the points in order around it."}),c.hinge&&c.parent){let w=h.get(c.parent);for(let y of c.hinge.segments??[c.hinge])(!Ze(c.outline,y.a,y.b,.02)||!Ze(w.outline,y.a,y.b,.02))&&l({severity:"error",code:"HINGE_NOT_ON_PANEL",message:`The fold between ${c.label} and ${w.label} does not run along both of their edges.`,panels:[c.id,w.id]})}let k=t.panels.map(c=>xe(c.outline));for(let c=0;c<t.panels.length;c++)for(let w=c+1;w<t.panels.length;w++){let y=k[c],S=k[w];if(y.maxX<=S.minX||S.maxX<=y.minX||y.maxY<=S.minY||S.maxY<=y.minY)continue;let $=Mt(t.panels[c].outline,t.panels[w].outline);$>.5&&l({severity:"error",code:"FLAT_OVERLAP",message:`${t.panels[c].label} and ${t.panels[w].label} overlap by ${$.toFixed(1)} mm\xB2 on the flat sheet.`,panels:[t.panels[c].id,t.panels[w].id],value:$,fix:"Check that every block is inside the card and that custom roofs and shapes stay inside their own area."})}for(let c of t.panels)for(let w of c.holes??[])$t(w,kt(c.outline,2))>.3&&l({severity:"error",code:"WINDOW_AT_EDGE",message:`A window in ${c.label} is closer than 2 mm to its edge.`,panels:[c.id],fix:"Use fewer windows or a bigger face."});for(let c of t.marks??[]){let w=(c.outline[0][1]+c.outline[1][1]+c.outline[2][1])/3<0?h.get("page-1"):h.get("page-2"),y=$t(c.outline,w.outline);y>1&&l({severity:"error",code:"TAB_OFF_PAGE",message:`A glue tab of ${c.label??"a V-fold"} lands ${y.toFixed(0)} mm\xB2 off the paper (over a cut-out or past the page edge).`,value:y,fix:"Move the V-fold along the spine, away from the blocks, or make it smaller."})}u("Flat layout",p,()=>`${t.panels.length} panels, no overlap`+((t.marks??[]).length?`, ${(t.marks??[]).length} glue tabs land on the paper`:"")+(t.panels.some(c=>c.holes?.length)?", windows clear of the edges":""));let b=xe(t.panels.filter(c=>c.piece==="card").flatMap(c=>c.outline)),_=n.sheet??"A4",I=Array.isArray(_)?_:ot[_];if(I){p=s.length;let c=(y,S)=>y+10<=I[0]&&S+10<=I[1]||y+10<=I[1]&&S+10<=I[0];c(b.w,b.h)||l({severity:"error",code:"SHEET_TOO_SMALL",message:`The open card is ${b.w.toFixed(0)} \xD7 ${b.h.toFixed(0)} mm and does not fit on ${Array.isArray(_)?"the sheet":_} (${I[0]} \xD7 ${I[1]} mm) with a 5 mm margin.`,fix:"Use a bigger sheet or a smaller card."});let w=xe(t.panels.flatMap(y=>y.outline));c(b.w,b.h)&&!c(w.w,w.h)&&l({severity:"info",code:"PIECES_ON_SECOND_SHEET",message:"The V-fold pieces do not fit beside the card: cut them from a second sheet."}),u(`Fits on ${Array.isArray(_)?"the sheet":_}`,p,()=>`card ${b.w.toFixed(0)} \xD7 ${b.h.toFixed(0)} mm open`)}if(s.some(c=>c.severity==="error"&&["PANEL_DEGENERATE","PANEL_SELF_INTERSECTS","VFOLD_SHAPE_SPLIT"].includes(c.code)))return Z();p=s.length;let F=c=>{let w=qn(t,c);return{T:w,at:(y,S)=>me(w.get(y),be(S))}},L=0,H=0;for(let c of Gn){let{T:w,at:y}=F(c);for(let S of t.panels)if(S.hinge&&S.parent)for(let $ of[S.hinge.a,S.hinge.b]){let A=$e(y(S.id,$),y(S.parent,$));A>L&&(L=A,H=c)}for(let S of t.links??[])for(let $ of[S.a,S.b]){let A=$e(y(S.panel,$),y(S.other,$));A>L&&(L=A,H=c)}for(let S of e.glued){let $=w.get(S.target),A=[$.r[2],$.r[5],$.r[8]],T=$.t;for(let R of h.get(S.panel).outline){let z=y(S.panel,R),O=Math.abs(se(re(z,T),A));O>L&&(L=O,H=c)}}}L>.05&&l({severity:"error",code:"PAPER_TEARS",message:`The paper would stretch by ${L.toFixed(2)} mm at ${H}\xB0: the pieces cannot move together.`,value:L}),u("Moves as one piece of paper",p,()=>`every fold and glue tab holds from closed to flat (${Gn.length} angles)`),p=s.length;let Q=new Set,U=(c,w)=>{Q.add(`${c}|${w}`),Q.add(`${w}|${c}`)};for(let c of t.panels)c.parent&&U(c.id,c.parent);for(let c of t.links??[])U(c.panel,c.other);for(let c of e.glued)U(c.panel,c.target);for(let{i:c}of v)U(`v-${c}-right`,"page-2"),U(`v-${c}-left`,"page-1"),U(`v-${c}-tab-left`,`v-${c}-right`),U(`v-${c}-tab-right`,`v-${c}-left`);let M=.6,G=new Map(t.panels.map(c=>{let w=kt(c.outline,M),y=w.length>=3?Pt(w):[];return[c.id,{ins:w,idx:y}]})),Y=new Set;for(let c of Gn){let{T:w}=F(c),y=t.panels.map(S=>{let{ins:$,idx:A}=G.get(S.id),T=w.get(S.id),R=$.map(V=>me(T,be(V))),z=[];for(let V=0;V<A.length;V+=3)z.push([R[A[V]],R[A[V+1]],R[A[V+2]]]);let O=[1/0,1/0,1/0],B=[-1/0,-1/0,-1/0];for(let V of R)for(let q=0;q<3;q++)O[q]=Math.min(O[q],V[q]),B[q]=Math.max(B[q],V[q]);return{panel:S,pts:R,tris:z,min:O,max:B}});for(let S=0;S<y.length;S++)for(let $=S+1;$<y.length;$++){let A=y[S],T=y[$],R=`${A.panel.id}|${T.panel.id}`;if(Q.has(R)||Y.has(R))continue;let z=!1;for(let B=0;B<3;B++)(A.max[B]<T.min[B]||T.max[B]<A.min[B])&&(z=!0);if(z)continue;let O=!1;for(let B of A.tris){for(let V of T.tris)if(Li(B,V)){O=!0;break}if(O)break}O&&(Y.add(R),l({severity:"error",code:"COLLISION",message:`${A.panel.label} runs into ${T.panel.label} when the card is open at ${c}\xB0.`,panels:[A.panel.id,T.panel.id],value:c,fix:Ni(t,A.panel,T.panel)}))}}u("Nothing collides while it opens and closes",p,()=>"checked every 4\xB0 from 4\xB0 to 180\xB0"),p=s.length;{let{at:c}=F(0),w=new Map;for(let y of t.panels){let S=e.element[y.id];if(!(S<0))for(let $ of y.outline){let A=c(y.id,$),T=Math.max(-A[0],A[0]-o,-i-A[1],A[1]);T>(w.get(S)??0)&&w.set(S,T)}}for(let[y,S]of w){if(S<=.3)continue;let $=m[y],A=$.type==="step"?`Depth + height + roof must be at most ${i} mm on this ${i} mm page (now ${($.depth+$.height+($.roofHeight??0)).toFixed(0)} mm): lower the block or its roof, or make it shallower.`:`Make it about ${Math.ceil(S+2)} mm shorter, or move it ${Math.ceil(S+2)} mm away from the edge it crosses, or glue it at a different angle.`;l({severity:"error",code:"STICKS_OUT",message:`${g(y)} sticks ${S.toFixed(1)} mm out of the card when it is closed.`,value:S,fix:A})}}u("Closes flat inside the card",p,()=>`everything stays inside the ${o} \xD7 ${i} mm closed card`);let X=F(e.display),W=0,ne=0;for(let c of t.panels)if(!(e.element[c.id]<0))for(let w of c.outline){let y=X.at(c.id,w);e.display===180?W=Math.max(W,y[2]):(W=Math.max(W,y[2]),ne=Math.max(ne,-y[1]))}return f.length&&v.length&&l({severity:"info",code:"MIXED_ANGLES",message:"This card mixes blocks (they stand at 90\xB0 and lie flat at 180\xB0) with V-folds (they stand best at 180\xB0). It is shown at 90\xB0."}),a.push({name:"Stands up when open",passed:!0,detail:e.display===90?`blocks stand up to ${W.toFixed(0)} mm tall and ${ne.toFixed(0)} mm out from the back page at 90\xB0`:`stands ${W.toFixed(0)} mm tall when the card is open flat`}),Z();function Z(){let c=s.filter(R=>R.severity==="error").length,w=s.filter(R=>R.severity==="warning").length,y=c===0,S=xe(t.panels.flatMap(R=>R.outline)),$=Ce(t),A=t.panels.filter(R=>R.role==="glue").reduce((R,z)=>R+he(z.outline),0),T=R=>Math.round(R*10)/10;return{ok:y,summary:y?`Opens and closes correctly: ${a.length} checks passed${w?`, ${w} warning${w>1?"s":""}`:""}.`:`${c} problem${c>1?"s":""} found${w?` and ${w} warning${w>1?"s":""}`:""}. Fix them and check again.`,checks:a,issues:s,measurements:{sheet:{width:T(S.w),height:T(S.h)},boardArea:T(t.panels.reduce((R,z)=>R+he(z.outline)-(z.holes??[]).reduce((O,B)=>O+he(B),0),0)),cutLength:T(tt($)),creaseLength:T(tt(Le(t))),glueArea:T(A),panels:t.panels.length,pieces:[]}}}}function Ni(t,n,e){let o=t.card.element[n.id],i=t.card.element[e.id];return o>=0&&i>=0&&o!==i?"Move one of them further along the spine, make it smaller, or give both V-folds the same angle (V-folds with the same angle move in parallel and never meet).":"Make the piece smaller or move it along the spine."}function nn(t,n,e={}){let o=t.card,i=o.spec.elements.filter(u=>u.type==="step").length,r=o.spec.elements.length-i,s=[i?`${i} cut-out block${i>1?"s":""}`:"",r?`${r} V-fold${r>1?"s":""}`:""].filter(Boolean).join(" and "),a=`${o.width} \xD7 ${o.depth} mm closed \xB7 ${s} \xB7 seen at ${o.display}\xB0`,l={pattern:t,report:n,svg:qe(t,{profile:"print"}),dxf:Ge(t),slug:st(t.name)};return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${Pe(t.name)}</title>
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
  <h1>${Pe(t.name)}</h1>
  <div class="sub">${Pe(a)}</div>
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
  <div class="dl-head"><div><h2>Dieline</h2><p>${Pe(`${n.measurements.sheet.width} \xD7 ${n.measurements.sheet.height} mm \xB7 cut ${Math.round(n.measurements.cutLength)} mm \xB7 fold ${Math.round(n.measurements.creaseLength)} mm.`)} ${r?"Glue each V-fold's tabs on the dotted marks, printed side down.":"Cut the solid lines, score the folds, then fold the card in half and push each block forward."}</p></div><button id="dieline-close" aria-label="Close">\u2715</button></div>
  <div id="dieline-art"></div>
  <div class="dl-foot"><button id="dl-svg" class="primary">Download SVG</button><button id="dl-dxf">Download DXF</button></div>
</aside>
<script>window.__CARD__ = ${Nn(l)};</script>
${Ln(e.viewerModule,"card-viewer")}
</body>
</html>`}var Xn={"old-town":{summary:"Kirigami street cut from one sheet: five houses with spire, gables, stepped roof, saw-tooth roof and windows. Stands at 90\xB0.",spec:{name:"Old town",card:{width:150,depth:105},elements:[{type:"step",x:10,width:20,depth:24,height:54,roof:"spire",windows:{rows:4,cols:2},label:"Church"},{type:"step",x:34,width:26,depth:18,height:34,roof:"gable",windows:{rows:2,cols:2},door:!0,label:"Bakery"},{type:"step",x:64,width:24,depth:28,height:58,roof:"tiers",windows:{rows:5,cols:2},label:"Town hall"},{type:"step",x:92,width:22,depth:20,height:40,roof:"arch",windows:{rows:3,cols:2,shape:"arched"},label:"Chapel"},{type:"step",x:118,width:22,depth:22,height:30,roof:"sawtooth",windows:{rows:2,cols:2},door:!0,label:"Workshop"}]}},castle:{summary:"Kirigami castle: a crenellated keep with an arched door between two spired towers. Stands at 90\xB0.",spec:{name:"Castle",card:{width:150,depth:105},elements:[{type:"step",x:22,width:20,depth:30,height:56,roof:"spire",windows:{rows:3,cols:1,shape:"arched"},label:"West tower"},{type:"step",x:46,width:58,depth:22,height:42,roof:"crenels",roofHeight:8,windows:{rows:1,cols:4,shape:"arched"},door:!0,label:"Keep"},{type:"step",x:108,width:20,depth:30,height:56,roof:"spire",windows:{rows:3,cols:1,shape:"arched"},label:"East tower"}]}},forest:{summary:"Three V-folds glued across the spine: a mountain range at the back, a forest in the middle, a fir tree in front. Stands when the card is open flat (180\xB0).",spec:{name:"Into the forest",card:{width:150,depth:105,color:"#f3eee4"},elements:[{type:"vfold",at:118,angle:60,width:110,height:62,shape:"mountains",label:"Mountains"},{type:"vfold",at:76,angle:60,width:92,height:54,shape:"forest",label:"Forest"},{type:"vfold",at:38,angle:60,width:52,height:34,shape:"tree",label:"Fir tree"}]}},love:{summary:"A big heart standing in the middle of the card with a small one in front of it. Stands when the card is open flat (180\xB0).",spec:{name:"With love",card:{width:150,depth:105,color:"#f7f1ea"},elements:[{type:"vfold",at:92,angle:70,width:96,height:76,shape:"heart",label:"Big heart"},{type:"vfold",at:40,angle:70,width:56,height:36,shape:"heart",color:"#e2838a",label:"Small heart"}]}}};function Wn(t,n={}){let e=Dn(t);return{pattern:e,report:Un(e,n)}}var nc={type:"string",enum:Object.keys(Xn),description:"Start from an example card instead of writing one."};var oc={type:"string",description:`Sheet the layout must fit: ${Object.keys(ot).join(", ")}, or "WxH" in mm (e.g. "500x700").`};var rc={type:"string",enum:Wt.map(t=>t.id),description:"Template id from list_box_templates."};var ic=["Design your own box, tray, sleeve, gift box or any folded shape when no template fits, and have the engine fold it in 3D and check it.","Describe the flat net panel by panel, as you would draw it on paper: the first panel lies flat (width and height); every other panel folds `on` a panel, along one of its `edge`s (top, bottom, left, right as drawn on the sheet), reaches `height` mm from that fold and folds by `fold` degrees.","The engine computes the exact outlines, folds the net and runs every check (flat overlap, glue flaps, lids, collisions, size, closed sides, edges that should meet) and lists the open edges and each panel's edge names.","Read the result: if it is NOT READY or cannot be built, change the net as the messages say and call again. Most boxes need 2-4 rounds.","Give `steps` with one short sentence each: they become the step-by-step assembly guide in the 3D preview and in the result.",'Example (open tray 80 x 60 x 30 mm): {"name": "Tray", "size": [80, 60, 30], "closedSides": 5, "panels": [{"id": "base", "width": 80, "height": 60}, {"id": "front", "on": "base", "edge": "bottom", "height": 30}, {"id": "back", "on": "base", "edge": "top", "height": 30}, {"id": "left", "on": "base", "edge": "left", "height": 30}, {"id": "right", "on": "base", "edge": "right", "height": 30}, {"id": "lf", "label": "Corner flap", "on": "left", "edge": "bottom", "height": 14, "insetEnd": 0.6, "taperEnd": 4, "glueTo": "front"}, ...], "steps": [{"say": "Fold the corner flaps in", "folds": ["lf", ...]}, {"say": "Raise the walls and glue the corners", "folds": ["front", "back", "left", "right"]}]}'].join(" ");var fr=`// fold-engine 3D pop-up card preview. Built from viewer/card.ts. three.js is loaded by the page's import map.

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
`;var mr=`// fold-engine 3D fold preview. Built from viewer/main.ts. three.js is loaded by the page's import map.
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
`;var xr=t=>Buffer.from(t.replace(/-/g,"+").replace(/_/g,"/"),"base64");function br(t){let n=new URL(t.url).searchParams;if(n.get("c"))return zi(n.get("c"));let e;try{if(n.get("z")){let i=n.get("z");if(i.length>6e4)throw new Error("Pattern too large for a link.");e=On(JSON.parse(gr(xr(i),{maxOutputLength:2e6}).toString("utf8")))}else{let i=n.get("p")?JSON.parse(n.get("p")):{};e=Rn(n.get("t")??"reverse-tuck-end",i)}}catch(i){let r=i instanceof et?i.errors.join(" "):i.message;return new Response(`Cannot build this pattern: ${r}`,{status:400,headers:{"content-type":"text/plain; charset=utf-8"}})}let o=Vn(e,At(e),{viewerModule:mr});return new Response(o,{status:200,headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=3600"}})}function zi(t){let n;try{if(t.length>6e4)throw new Error("Card too large for a link.");let e=JSON.parse(gr(xr(t),{maxOutputLength:5e5}).toString("utf8")),{pattern:o,report:i}=Wn(e);n=nn(o,i,{viewerModule:fr})}catch(e){let o=e instanceof ze?e.errors.join(" "):e.message;return new Response(`Cannot build this card: ${o}`,{status:400,headers:{"content-type":"text/plain; charset=utf-8"}})}return new Response(n,{status:200,headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=3600"}})}var Mc=t=>br(t);export{Mc as GET};
