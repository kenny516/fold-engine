// fold-engine hosted server. Built from src/ and remote/src/ by `npm run build`.
var ko=Object.create;var Wn=Object.defineProperty;var Eo=Object.getOwnPropertyDescriptor;var So=Object.getOwnPropertyNames;var $o=Object.getPrototypeOf,Mo=Object.prototype.hasOwnProperty;var Zn=(t,n)=>()=>{try{return n||t((n={exports:{}}).exports,n),n.exports}catch(e){throw n=0,e}};var Ao=(t,n,e,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let s of So(n))!Mo.call(t,s)&&s!==e&&Wn(t,s,{get:()=>n[s],enumerable:!(r=Eo(n,s))||r.enumerable});return t};var Qt=(t,n,e)=>(e=t!=null?ko($o(t)):{},Ao(n||!t||!t.__esModule?Wn(e,"default",{value:t,enumerable:!0}):e,t));var er=Zn((tn,nn)=>{/**
 * splaytree v3.2.4
 * Fast Splay tree for Node and browser
 *
 * @author Alexander Milevski <alex@milevski.co>
 * @license MIT
 * @preserve
 */(function(t,n){typeof tn=="object"&&typeof nn<"u"?nn.exports=n():typeof define=="function"&&define.amd?define([],n):(t=typeof globalThis<"u"?globalThis:t||self,t.SplayTree=n())})(tn,function(){var t=class{constructor(p,f){this.next=null,this.key=p,this.data=f,this.left=null,this.right=null}};function n(p,f){return p>f?1:p<f?-1:0}function e(p,f,x){let w=new t(null,null),k=w,S=w;for(;;){let b=x(p,f.key);if(b<0){if(f.left===null)break;if(x(p,f.left.key)<0){let P=f.left;if(f.left=P.right,P.right=f,f=P,f.left===null)break}S.left=f,S=f,f=f.left}else if(b>0){if(f.right===null)break;if(x(p,f.right.key)>0){let P=f.right;if(f.right=P.left,P.left=f,f=P,f.right===null)break}k.right=f,k=f,f=f.right}else break}return k.right=f.left,S.left=f.right,f.left=w.right,f.right=w.left,f}function r(p,f,x,w){let k=new t(p,f);if(x===null)return k.left=k.right=null,k;x=e(p,x,w);let S=w(p,x.key);return S<0?(k.left=x.left,k.right=x,x.left=null):S>=0&&(k.right=x.right,k.left=x,x.right=null),k}function s(p,f,x){let w=null,k=null;if(f){f=e(p,f,x);let S=x(f.key,p);S===0?(w=f.left,k=f.right):S<0?(k=f.right,f.right=null,w=f):(w=f.left,f.left=null,k=f)}return{left:w,right:k}}function o(p,f,x){return f===null?p:(p===null||(f=e(p.key,f,x),f.left=p),f)}function i(p,f,x,w,k){if(p){w(`${f}${x?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 "}${k(p)}
`);let S=f+(x?"    ":"\u2502   ");p.left&&i(p.left,S,!1,w,k),p.right&&i(p.right,S,!0,w,k)}}var a=class{constructor(p=n){this._root=null,this._size=0,this._comparator=p}insert(p,f){return this._size++,this._root=r(p,f,this._root,this._comparator)}add(p,f){let x=new t(p,f);this._root===null&&(x.left=x.right=null,this._size++,this._root=x);let w=this._comparator,k=e(p,this._root,w),S=w(p,k.key);return S===0?this._root=k:(S<0?(x.left=k.left,x.right=k,k.left=null):S>0&&(x.right=k.right,x.left=k,k.right=null),this._size++,this._root=x),this._root}remove(p){this._root=this._remove(p,this._root,this._comparator)}_remove(p,f,x){let w;return f===null?null:(f=e(p,f,x),x(p,f.key)===0?(f.left===null?w=f.right:(w=e(p,f.left,x),w.right=f.right),this._size--,w):f)}pop(){let p=this._root;if(p){for(;p.left;)p=p.left;return this._root=e(p.key,this._root,this._comparator),this._root=this._remove(p.key,this._root,this._comparator),{key:p.key,data:p.data}}return null}findStatic(p){let f=this._root,x=this._comparator;for(;f;){let w=x(p,f.key);if(w===0)return f;f=w<0?f.left:f.right}return null}find(p){return this._root&&(this._root=e(p,this._root,this._comparator),this._comparator(p,this._root.key)!==0)?null:this._root}contains(p){let f=this._root,x=this._comparator;for(;f;){let w=x(p,f.key);if(w===0)return!0;f=w<0?f.left:f.right}return!1}forEach(p,f){let x=this._root,w=[],k=!1;for(;!k;)x===null?w.length===0?k=!0:(x=w.pop(),p.call(f,x),x=x.right):(w.push(x),x=x.left);return this}range(p,f,x,w){let k=[],S=this._comparator,b=this._root,P;for(;k.length!==0||b;)if(b)k.push(b),b=b.left;else{if(b=k.pop(),P=S(b.key,f),P>0)break;if(S(b.key,p)>=0&&x.call(w,b))return this;b=b.right}return this}keys(){let p=[];return this.forEach(({key:f})=>{p.push(f)}),p}values(){let p=[];return this.forEach(({data:f})=>{p.push(f)}),p}min(){return this._root?this.minNode(this._root).key:null}max(){return this._root?this.maxNode(this._root).key:null}minNode(p=this._root){if(p)for(;p.left;)p=p.left;return p}maxNode(p=this._root){if(p)for(;p.right;)p=p.right;return p}at(p){let f=this._root,x=!1,w=0,k=[];for(;!x;)if(f)k.push(f),f=f.left;else if(k.length>0){if(f=k.pop(),w===p)return f;w++,f=f.right}else x=!0;return null}next(p){let f=this._root,x=null;if(p.right){for(x=p.right;x.left;)x=x.left;return x}let w=this._comparator;for(;f;){let k=w(p.key,f.key);if(k===0)break;k<0?(x=f,f=f.left):f=f.right}return x}prev(p){let f=this._root,x=null;if(p.left!==null){for(x=p.left;x.right;)x=x.right;return x}let w=this._comparator;for(;f;){let k=w(p.key,f.key);if(k===0)break;k<0?f=f.left:(x=f,f=f.right)}return x}clear(){return this._root=null,this._size=0,this}toList(){return h(this._root)}load(p,f=[],x=!1){let w=p.length,k=this._comparator;if(x&&g(p,f,0,w-1,k),this._root===null)this._root=l(p,f,0,w),this._size=w;else{let S=m(this.toList(),u(p,f),k);w=this._size+w,this._root=d({head:S},0,w),this._size=w}return this}isEmpty(){return this._root===null}get size(){return this._size}get root(){return this._root}toString(p=f=>String(f.key)){let f=[];return i(this._root,"",!0,x=>f.push(x),p),f.join("")}update(p,f,x){let w=this._comparator;this._root===null?this._size++:(this._root=e(p,this._root,w),w(p,this._root.key)!==0&&this._size++);let{left:k,right:S}=s(p,this._root,w);w(p,f)<0?S=r(f,x,S,w):k=r(f,x,k,w),this._root=o(k,S,w)}split(p){return s(p,this._root,this._comparator)}*[Symbol.iterator](){let p=this._root,f=[],x=!1;for(;!x;)p===null?f.length===0?x=!0:(p=f.pop(),yield p,p=p.right):(f.push(p),p=p.left)}};function l(p,f,x,w){let k=w-x;if(k>0){let S=x+Math.floor(k/2),b=p[S],P=f[S],V=new t(b,P);return V.left=l(p,f,x,S),V.right=l(p,f,S+1,w),V}return null}function u(p,f){let x=new t(null,null),w=x;for(let k=0;k<p.length;k++)w=w.next=new t(p[k],f[k]);return w.next=null,x.next}function h(p){let f=p,x=[],w=!1,k=new t(null,null),S=k;for(;!w;)f?(x.push(f),f=f.left):x.length>0?(f=S=S.next=x.pop(),f=f.right):w=!0;return S.next=null,k.next}function d(p,f,x){let w=x-f;if(w>0){let k=f+Math.floor(w/2),S=d(p,f,k),b=p.head;return b.left=S,p.head=p.head.next,b.right=d(p,k+1,x),b}return null}function m(p,f,x){let w=new t(null,null),k=w,S=p,b=f;for(;S!==null&&b!==null;)x(S.key,b.key)<0?(k.next=S,S=S.next):(k.next=b,b=b.next),k=k.next;return S===null?b!==null&&(k.next=b):k.next=S,w.next}function g(p,f,x,w,k){if(x>=w)return;let S=p[x+w>>1],b=x-1,P=w+1;for(;;){do b++;while(k(p[b],S)<0);do P--;while(k(p[P],S)>0);if(b>=P)break;let V=p[b];p[b]=p[P],p[P]=V,V=f[b],f[b]=f[P],f[P]=V}g(p,f,x,P,k),g(p,f,P+1,w,k)}return a})});var zt=Zn((Ys,pr)=>{"use strict";var Po=er();function To(t){return t&&typeof t=="object"&&"default"in t?t:{default:t}}var dn=To(Po),ut=(t,n)=>t.ll.x<=n.x&&n.x<=t.ur.x&&t.ll.y<=n.y&&n.y<=t.ur.y,on=(t,n)=>{if(n.ur.x<t.ll.x||t.ur.x<n.ll.x||n.ur.y<t.ll.y||t.ur.y<n.ll.y)return null;let e=t.ll.x<n.ll.x?n.ll.x:t.ll.x,r=t.ur.x<n.ur.x?t.ur.x:n.ur.x,s=t.ll.y<n.ll.y?n.ll.y:t.ll.y,o=t.ur.y<n.ur.y?t.ur.y:n.ur.y;return{ll:{x:e,y:s},ur:{x:r,y:o}}},ze=Number.EPSILON;ze===void 0&&(ze=Math.pow(2,-52));var Ro=ze*ze,tr=(t,n)=>{if(-ze<t&&t<ze&&-ze<n&&n<ze)return 0;let e=t-n;return e*e<Ro*t*n?0:t<n?-1:1},sn=class{constructor(){this.reset()}reset(){this.xRounder=new Bt,this.yRounder=new Bt}round(n,e){return{x:this.xRounder.round(n),y:this.yRounder.round(e)}}},Bt=class{constructor(){this.tree=new dn.default,this.round(0)}round(n){let e=this.tree.add(n),r=this.tree.prev(e);if(r!==null&&tr(e.key,r.key)===0)return this.tree.remove(n),r.key;let s=this.tree.next(e);return s!==null&&tr(e.key,s.key)===0?(this.tree.remove(n),s.key):n}},dt=new sn,Be=11102230246251565e-32,ce=134217729,Bo=(3+8*Be)*Be;function rn(t,n,e,r,s){let o,i,a,l,u=n[0],h=r[0],d=0,m=0;h>u==h>-u?(o=u,u=n[++d]):(o=h,h=r[++m]);let g=0;if(d<t&&m<e)for(h>u==h>-u?(i=u+o,a=o-(i-u),u=n[++d]):(i=h+o,a=o-(i-h),h=r[++m]),o=i,a!==0&&(s[g++]=a);d<t&&m<e;)h>u==h>-u?(i=o+u,l=i-o,a=o-(i-l)+(u-l),u=n[++d]):(i=o+h,l=i-o,a=o-(i-l)+(h-l),h=r[++m]),o=i,a!==0&&(s[g++]=a);for(;d<t;)i=o+u,l=i-o,a=o-(i-l)+(u-l),u=n[++d],o=i,a!==0&&(s[g++]=a);for(;m<e;)i=o+h,l=i-o,a=o-(i-l)+(h-l),h=r[++m],o=i,a!==0&&(s[g++]=a);return(o!==0||g===0)&&(s[g++]=o),g}function Vo(t,n){let e=n[0];for(let r=1;r<t;r++)e+=n[r];return e}function ht(t){return new Float64Array(t)}var _o=(3+16*Be)*Be,Io=(2+12*Be)*Be,Lo=(9+64*Be)*Be*Be,Xe=ht(4),nr=ht(8),rr=ht(12),or=ht(16),de=ht(4);function zo(t,n,e,r,s,o,i){let a,l,u,h,d,m,g,p,f,x,w,k,S,b,P,V,H,I,D=t-s,Z=e-s,X=n-o,$=r-o;b=D*$,m=ce*D,g=m-(m-D),p=D-g,m=ce*$,f=m-(m-$),x=$-f,P=p*x-(b-g*f-p*f-g*x),V=X*Z,m=ce*X,g=m-(m-X),p=X-g,m=ce*Z,f=m-(m-Z),x=Z-f,H=p*x-(V-g*f-p*f-g*x),w=P-H,d=P-w,Xe[0]=P-(w+d)+(d-H),k=b+w,d=k-b,S=b-(k-d)+(w-d),w=S-V,d=S-w,Xe[1]=S-(w+d)+(d-V),I=k+w,d=I-k,Xe[2]=k-(I-d)+(w-d),Xe[3]=I;let U=Vo(4,Xe),j=Io*i;if(U>=j||-U>=j||(d=t-D,a=t-(D+d)+(d-s),d=e-Z,u=e-(Z+d)+(d-s),d=n-X,l=n-(X+d)+(d-o),d=r-$,h=r-($+d)+(d-o),a===0&&l===0&&u===0&&h===0)||(j=Lo*i+Bo*Math.abs(U),U+=D*h+$*a-(X*u+Z*l),U>=j||-U>=j))return U;b=a*$,m=ce*a,g=m-(m-a),p=a-g,m=ce*$,f=m-(m-$),x=$-f,P=p*x-(b-g*f-p*f-g*x),V=l*Z,m=ce*l,g=m-(m-l),p=l-g,m=ce*Z,f=m-(m-Z),x=Z-f,H=p*x-(V-g*f-p*f-g*x),w=P-H,d=P-w,de[0]=P-(w+d)+(d-H),k=b+w,d=k-b,S=b-(k-d)+(w-d),w=S-V,d=S-w,de[1]=S-(w+d)+(d-V),I=k+w,d=I-k,de[2]=k-(I-d)+(w-d),de[3]=I;let G=rn(4,Xe,4,de,nr);b=D*h,m=ce*D,g=m-(m-D),p=D-g,m=ce*h,f=m-(m-h),x=h-f,P=p*x-(b-g*f-p*f-g*x),V=X*u,m=ce*X,g=m-(m-X),p=X-g,m=ce*u,f=m-(m-u),x=u-f,H=p*x-(V-g*f-p*f-g*x),w=P-H,d=P-w,de[0]=P-(w+d)+(d-H),k=b+w,d=k-b,S=b-(k-d)+(w-d),w=S-V,d=S-w,de[1]=S-(w+d)+(d-V),I=k+w,d=I-k,de[2]=k-(I-d)+(w-d),de[3]=I;let W=rn(G,nr,4,de,rr);b=a*h,m=ce*a,g=m-(m-a),p=a-g,m=ce*h,f=m-(m-h),x=h-f,P=p*x-(b-g*f-p*f-g*x),V=l*u,m=ce*l,g=m-(m-l),p=l-g,m=ce*u,f=m-(m-u),x=u-f,H=p*x-(V-g*f-p*f-g*x),w=P-H,d=P-w,de[0]=P-(w+d)+(d-H),k=b+w,d=k-b,S=b-(k-d)+(w-d),w=S-V,d=S-w,de[1]=S-(w+d)+(d-V),I=k+w,d=I-k,de[2]=k-(I-d)+(w-d),de[3]=I;let ne=rn(W,rr,4,de,or);return or[ne-1]}function No(t,n,e,r,s,o){let i=(n-o)*(e-s),a=(t-s)*(r-o),l=i-a,u=Math.abs(i+a);return Math.abs(l)>=_o*u?l:-zo(t,n,e,r,s,o,u)}var Rt=(t,n)=>t.x*n.y-t.y*n.x,cr=(t,n)=>t.x*n.x+t.y*n.y,sr=(t,n,e)=>{let r=No(t.x,t.y,n.x,n.y,e.x,e.y);return r>0?-1:r<0?1:0},Vt=t=>Math.sqrt(cr(t,t)),Oo=(t,n,e)=>{let r={x:n.x-t.x,y:n.y-t.y},s={x:e.x-t.x,y:e.y-t.y};return Rt(s,r)/Vt(s)/Vt(r)},Fo=(t,n,e)=>{let r={x:n.x-t.x,y:n.y-t.y},s={x:e.x-t.x,y:e.y-t.y};return cr(s,r)/Vt(s)/Vt(r)},ir=(t,n,e)=>n.y===0?null:{x:t.x+n.x/n.y*(e-t.y),y:e},ar=(t,n,e)=>n.x===0?null:{x:e,y:t.y+n.y/n.x*(e-t.x)},Co=(t,n,e,r)=>{if(n.x===0)return ar(e,r,t.x);if(r.x===0)return ar(t,n,e.x);if(n.y===0)return ir(e,r,t.y);if(r.y===0)return ir(t,n,e.y);let s=Rt(n,r);if(s==0)return null;let o={x:e.x-t.x,y:e.y-t.y},i=Rt(o,n)/s,a=Rt(o,r)/s,l=t.x+a*n.x,u=e.x+i*r.x,h=t.y+a*n.y,d=e.y+i*r.y,m=(l+u)/2,g=(h+d)/2;return{x:m,y:g}},xe=class t{static compare(n,e){let r=t.comparePoints(n.point,e.point);return r!==0?r:(n.point!==e.point&&n.link(e),n.isLeft!==e.isLeft?n.isLeft?1:-1:Ge.compare(n.segment,e.segment))}static comparePoints(n,e){return n.x<e.x?-1:n.x>e.x?1:n.y<e.y?-1:n.y>e.y?1:0}constructor(n,e){n.events===void 0?n.events=[this]:n.events.push(this),this.point=n,this.isLeft=e}link(n){if(n.point===this.point)throw new Error("Tried to link already linked events");let e=n.point.events;for(let r=0,s=e.length;r<s;r++){let o=e[r];this.point.events.push(o),o.point=this.point}this.checkForConsuming()}checkForConsuming(){let n=this.point.events.length;for(let e=0;e<n;e++){let r=this.point.events[e];if(r.segment.consumedBy===void 0)for(let s=e+1;s<n;s++){let o=this.point.events[s];o.consumedBy===void 0&&r.otherSE.point.events===o.otherSE.point.events&&r.segment.consume(o.segment)}}}getAvailableLinkedEvents(){let n=[];for(let e=0,r=this.point.events.length;e<r;e++){let s=this.point.events[e];s!==this&&!s.segment.ringOut&&s.segment.isInResult()&&n.push(s)}return n}getLeftmostComparator(n){let e=new Map,r=s=>{let o=s.otherSE;e.set(s,{sine:Oo(this.point,n.point,o.point),cosine:Fo(this.point,n.point,o.point)})};return(s,o)=>{e.has(s)||r(s),e.has(o)||r(o);let{sine:i,cosine:a}=e.get(s),{sine:l,cosine:u}=e.get(o);return i>=0&&l>=0?a<u?1:a>u?-1:0:i<0&&l<0?a<u?-1:a>u?1:0:l<i?-1:l>i?1:0}}},Ho=0,Ge=class t{static compare(n,e){let r=n.leftSE.point.x,s=e.leftSE.point.x,o=n.rightSE.point.x,i=e.rightSE.point.x;if(i<r)return 1;if(o<s)return-1;let a=n.leftSE.point.y,l=e.leftSE.point.y,u=n.rightSE.point.y,h=e.rightSE.point.y;if(r<s){if(l<a&&l<u)return 1;if(l>a&&l>u)return-1;let d=n.comparePoint(e.leftSE.point);if(d<0)return 1;if(d>0)return-1;let m=e.comparePoint(n.rightSE.point);return m!==0?m:-1}if(r>s){if(a<l&&a<h)return-1;if(a>l&&a>h)return 1;let d=e.comparePoint(n.leftSE.point);if(d!==0)return d;let m=n.comparePoint(e.rightSE.point);return m<0?1:m>0?-1:1}if(a<l)return-1;if(a>l)return 1;if(o<i){let d=e.comparePoint(n.rightSE.point);if(d!==0)return d}if(o>i){let d=n.comparePoint(e.rightSE.point);if(d<0)return 1;if(d>0)return-1}if(o!==i){let d=u-a,m=o-r,g=h-l,p=i-s;if(d>m&&g<p)return 1;if(d<m&&g>p)return-1}return o>i?1:o<i||u<h?-1:u>h?1:n.id<e.id?-1:n.id>e.id?1:0}constructor(n,e,r,s){this.id=++Ho,this.leftSE=n,n.segment=this,n.otherSE=e,this.rightSE=e,e.segment=this,e.otherSE=n,this.rings=r,this.windings=s}static fromRing(n,e,r){let s,o,i,a=xe.comparePoints(n,e);if(a<0)s=n,o=e,i=1;else if(a>0)s=e,o=n,i=-1;else throw new Error(`Tried to create degenerate segment at [${n.x}, ${n.y}]`);let l=new xe(s,!0),u=new xe(o,!1);return new t(l,u,[r],[i])}replaceRightSE(n){this.rightSE=n,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let n=this.leftSE.point.y,e=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:n<e?n:e},ur:{x:this.rightSE.point.x,y:n>e?n:e}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(n){return n.x===this.leftSE.point.x&&n.y===this.leftSE.point.y||n.x===this.rightSE.point.x&&n.y===this.rightSE.point.y}comparePoint(n){if(this.isAnEndpoint(n))return 0;let e=this.leftSE.point,r=this.rightSE.point,s=this.vector();if(e.x===r.x)return n.x===e.x?0:n.x<e.x?1:-1;let o=(n.y-e.y)/s.y,i=e.x+o*s.x;if(n.x===i)return 0;let a=(n.x-e.x)/s.x,l=e.y+a*s.y;return n.y===l?0:n.y<l?-1:1}getIntersection(n){let e=this.bbox(),r=n.bbox(),s=on(e,r);if(s===null)return null;let o=this.leftSE.point,i=this.rightSE.point,a=n.leftSE.point,l=n.rightSE.point,u=ut(e,a)&&this.comparePoint(a)===0,h=ut(r,o)&&n.comparePoint(o)===0,d=ut(e,l)&&this.comparePoint(l)===0,m=ut(r,i)&&n.comparePoint(i)===0;if(h&&u)return m&&!d?i:!m&&d?l:null;if(h)return d&&o.x===l.x&&o.y===l.y?null:o;if(u)return m&&i.x===a.x&&i.y===a.y?null:a;if(m&&d)return null;if(m)return i;if(d)return l;let g=Co(o,this.vector(),a,n.vector());return g===null||!ut(s,g)?null:dt.round(g.x,g.y)}split(n){let e=[],r=n.events!==void 0,s=new xe(n,!0),o=new xe(n,!1),i=this.rightSE;this.replaceRightSE(o),e.push(o),e.push(s);let a=new t(s,i,this.rings.slice(),this.windings.slice());return xe.comparePoints(a.leftSE.point,a.rightSE.point)>0&&a.swapEvents(),xe.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),r&&(s.checkForConsuming(),o.checkForConsuming()),e}swapEvents(){let n=this.rightSE;this.rightSE=this.leftSE,this.leftSE=n,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let e=0,r=this.windings.length;e<r;e++)this.windings[e]*=-1}consume(n){let e=this,r=n;for(;e.consumedBy;)e=e.consumedBy;for(;r.consumedBy;)r=r.consumedBy;let s=t.compare(e,r);if(s!==0){if(s>0){let o=e;e=r,r=o}if(e.prev===r){let o=e;e=r,r=o}for(let o=0,i=r.rings.length;o<i;o++){let a=r.rings[o],l=r.windings[o],u=e.rings.indexOf(a);u===-1?(e.rings.push(a),e.windings.push(l)):e.windings[u]+=l}r.rings=null,r.windings=null,r.consumedBy=e,r.leftSE.consumedBy=e.leftSE,r.rightSE.consumedBy=e.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let n=this.prev.consumedBy||this.prev;this._beforeState=n.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let n=this.beforeState();this._afterState={rings:n.rings.slice(0),windings:n.windings.slice(0),multiPolys:[]};let e=this._afterState.rings,r=this._afterState.windings,s=this._afterState.multiPolys;for(let a=0,l=this.rings.length;a<l;a++){let u=this.rings[a],h=this.windings[a],d=e.indexOf(u);d===-1?(e.push(u),r.push(h)):r[d]+=h}let o=[],i=[];for(let a=0,l=e.length;a<l;a++){if(r[a]===0)continue;let u=e[a],h=u.poly;if(i.indexOf(h)===-1)if(u.isExterior)o.push(h);else{i.indexOf(h)===-1&&i.push(h);let d=o.indexOf(u.poly);d!==-1&&o.splice(d,1)}}for(let a=0,l=o.length;a<l;a++){let u=o[a].multiPoly;s.indexOf(u)===-1&&s.push(u)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let n=this.beforeState().multiPolys,e=this.afterState().multiPolys;switch(ve.type){case"union":{let r=n.length===0,s=e.length===0;this._isInResult=r!==s;break}case"intersection":{let r,s;n.length<e.length?(r=n.length,s=e.length):(r=e.length,s=n.length),this._isInResult=s===ve.numMultiPolys&&r<s;break}case"xor":{let r=Math.abs(n.length-e.length);this._isInResult=r%2===1;break}case"difference":{let r=s=>s.length===1&&s[0].isSubject;this._isInResult=r(n)!==r(e);break}default:throw new Error(`Unrecognized operation type found ${ve.type}`)}return this._isInResult}},_t=class{constructor(n,e,r){if(!Array.isArray(n)||n.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=e,this.isExterior=r,this.segments=[],typeof n[0][0]!="number"||typeof n[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let s=dt.round(n[0][0],n[0][1]);this.bbox={ll:{x:s.x,y:s.y},ur:{x:s.x,y:s.y}};let o=s;for(let i=1,a=n.length;i<a;i++){if(typeof n[i][0]!="number"||typeof n[i][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let l=dt.round(n[i][0],n[i][1]);l.x===o.x&&l.y===o.y||(this.segments.push(Ge.fromRing(o,l,this)),l.x<this.bbox.ll.x&&(this.bbox.ll.x=l.x),l.y<this.bbox.ll.y&&(this.bbox.ll.y=l.y),l.x>this.bbox.ur.x&&(this.bbox.ur.x=l.x),l.y>this.bbox.ur.y&&(this.bbox.ur.y=l.y),o=l)}(s.x!==o.x||s.y!==o.y)&&this.segments.push(Ge.fromRing(o,s,this))}getSweepEvents(){let n=[];for(let e=0,r=this.segments.length;e<r;e++){let s=this.segments[e];n.push(s.leftSE),n.push(s.rightSE)}return n}},an=class{constructor(n,e){if(!Array.isArray(n))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new _t(n[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let r=1,s=n.length;r<s;r++){let o=new _t(n[r],this,!1);o.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=o.bbox.ll.x),o.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=o.bbox.ll.y),o.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=o.bbox.ur.x),o.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=o.bbox.ur.y),this.interiorRings.push(o)}this.multiPoly=e}getSweepEvents(){let n=this.exteriorRing.getSweepEvents();for(let e=0,r=this.interiorRings.length;e<r;e++){let s=this.interiorRings[e].getSweepEvents();for(let o=0,i=s.length;o<i;o++)n.push(s[o])}return n}},It=class{constructor(n,e){if(!Array.isArray(n))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof n[0][0][0]=="number"&&(n=[n])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let r=0,s=n.length;r<s;r++){let o=new an(n[r],this);o.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=o.bbox.ll.x),o.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=o.bbox.ll.y),o.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=o.bbox.ur.x),o.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=o.bbox.ur.y),this.polys.push(o)}this.isSubject=e}getSweepEvents(){let n=[];for(let e=0,r=this.polys.length;e<r;e++){let s=this.polys[e].getSweepEvents();for(let o=0,i=s.length;o<i;o++)n.push(s[o])}return n}},ln=class t{static factory(n){let e=[];for(let r=0,s=n.length;r<s;r++){let o=n[r];if(!o.isInResult()||o.ringOut)continue;let i=null,a=o.leftSE,l=o.rightSE,u=[a],h=a.point,d=[];for(;i=a,a=l,u.push(a),a.point!==h;)for(;;){let m=a.getAvailableLinkedEvents();if(m.length===0){let f=u[0].point,x=u[u.length-1].point;throw new Error(`Unable to complete output ring starting at [${f.x}, ${f.y}]. Last matching segment found ends at [${x.x}, ${x.y}].`)}if(m.length===1){l=m[0].otherSE;break}let g=null;for(let f=0,x=d.length;f<x;f++)if(d[f].point===a.point){g=f;break}if(g!==null){let f=d.splice(g)[0],x=u.splice(f.index);x.unshift(x[0].otherSE),e.push(new t(x.reverse()));continue}d.push({index:u.length,point:a.point});let p=a.getLeftmostComparator(i);l=m.sort(p)[0].otherSE;break}e.push(new t(u))}return e}constructor(n){this.events=n;for(let e=0,r=n.length;e<r;e++)n[e].segment.ringOut=this;this.poly=null}getGeom(){let n=this.events[0].point,e=[n];for(let u=1,h=this.events.length-1;u<h;u++){let d=this.events[u].point,m=this.events[u+1].point;sr(d,n,m)!==0&&(e.push(d),n=d)}if(e.length===1)return null;let r=e[0],s=e[1];sr(r,n,s)===0&&e.shift(),e.push(e[0]);let o=this.isExteriorRing()?1:-1,i=this.isExteriorRing()?0:e.length-1,a=this.isExteriorRing()?e.length:-1,l=[];for(let u=i;u!=a;u+=o)l.push([e[u].x,e[u].y]);return l}isExteriorRing(){if(this._isExteriorRing===void 0){let n=this.enclosingRing();this._isExteriorRing=n?!n.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let n=this.events[0];for(let s=1,o=this.events.length;s<o;s++){let i=this.events[s];xe.compare(n,i)>0&&(n=i)}let e=n.segment.prevInResult(),r=e?e.prevInResult():null;for(;;){if(!e)return null;if(!r)return e.ringOut;if(r.ringOut!==e.ringOut)return r.ringOut.enclosingRing()!==e.ringOut?e.ringOut:e.ringOut.enclosingRing();e=r.prevInResult(),r=e?e.prevInResult():null}}},Lt=class{constructor(n){this.exteriorRing=n,n.poly=this,this.interiorRings=[]}addInterior(n){this.interiorRings.push(n),n.poly=this}getGeom(){let n=[this.exteriorRing.getGeom()];if(n[0]===null)return null;for(let e=0,r=this.interiorRings.length;e<r;e++){let s=this.interiorRings[e].getGeom();s!==null&&n.push(s)}return n}},cn=class{constructor(n){this.rings=n,this.polys=this._composePolys(n)}getGeom(){let n=[];for(let e=0,r=this.polys.length;e<r;e++){let s=this.polys[e].getGeom();s!==null&&n.push(s)}return n}_composePolys(n){let e=[];for(let r=0,s=n.length;r<s;r++){let o=n[r];if(!o.poly)if(o.isExteriorRing())e.push(new Lt(o));else{let i=o.enclosingRing();i.poly||e.push(new Lt(i)),i.poly.addInterior(o)}}return e}},pn=class{constructor(n){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:Ge.compare;this.queue=n,this.tree=new dn.default(e),this.segments=[]}process(n){let e=n.segment,r=[];if(n.consumedBy)return n.isLeft?this.queue.remove(n.otherSE):this.tree.remove(e),r;let s=n.isLeft?this.tree.add(e):this.tree.find(e);if(!s)throw new Error(`Unable to find segment #${e.id} [${e.leftSE.point.x}, ${e.leftSE.point.y}] -> [${e.rightSE.point.x}, ${e.rightSE.point.y}] in SweepLine tree.`);let o=s,i=s,a,l;for(;a===void 0;)o=this.tree.prev(o),o===null?a=null:o.key.consumedBy===void 0&&(a=o.key);for(;l===void 0;)i=this.tree.next(i),i===null?l=null:i.key.consumedBy===void 0&&(l=i.key);if(n.isLeft){let u=null;if(a){let d=a.getIntersection(e);if(d!==null&&(e.isAnEndpoint(d)||(u=d),!a.isAnEndpoint(d))){let m=this._splitSafely(a,d);for(let g=0,p=m.length;g<p;g++)r.push(m[g])}}let h=null;if(l){let d=l.getIntersection(e);if(d!==null&&(e.isAnEndpoint(d)||(h=d),!l.isAnEndpoint(d))){let m=this._splitSafely(l,d);for(let g=0,p=m.length;g<p;g++)r.push(m[g])}}if(u!==null||h!==null){let d=null;u===null?d=h:h===null?d=u:d=xe.comparePoints(u,h)<=0?u:h,this.queue.remove(e.rightSE),r.push(e.rightSE);let m=e.split(d);for(let g=0,p=m.length;g<p;g++)r.push(m[g])}r.length>0?(this.tree.remove(e),r.push(n)):(this.segments.push(e),e.prev=a)}else{if(a&&l){let u=a.getIntersection(l);if(u!==null){if(!a.isAnEndpoint(u)){let h=this._splitSafely(a,u);for(let d=0,m=h.length;d<m;d++)r.push(h[d])}if(!l.isAnEndpoint(u)){let h=this._splitSafely(l,u);for(let d=0,m=h.length;d<m;d++)r.push(h[d])}}}this.tree.remove(e)}return r}_splitSafely(n,e){this.tree.remove(n);let r=n.rightSE;this.queue.remove(r);let s=n.split(e);return s.push(r),n.consumedBy===void 0&&this.tree.add(n),s}},lr=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,Do=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6,un=class{run(n,e,r){ve.type=n,dt.reset();let s=[new It(e,!0)];for(let d=0,m=r.length;d<m;d++)s.push(new It(r[d],!1));if(ve.numMultiPolys=s.length,ve.type==="difference"){let d=s[0],m=1;for(;m<s.length;)on(s[m].bbox,d.bbox)!==null?m++:s.splice(m,1)}if(ve.type==="intersection")for(let d=0,m=s.length;d<m;d++){let g=s[d];for(let p=d+1,f=s.length;p<f;p++)if(on(g.bbox,s[p].bbox)===null)return[]}let o=new dn.default(xe.compare);for(let d=0,m=s.length;d<m;d++){let g=s[d].getSweepEvents();for(let p=0,f=g.length;p<f;p++)if(o.insert(g[p]),o.size>lr)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let i=new pn(o),a=o.size,l=o.pop();for(;l;){let d=l.key;if(o.size===a){let g=d.segment;throw new Error(`Unable to pop() ${d.isLeft?"left":"right"} SweepEvent [${d.point.x}, ${d.point.y}] from segment #${g.id} [${g.leftSE.point.x}, ${g.leftSE.point.y}] -> [${g.rightSE.point.x}, ${g.rightSE.point.y}] from queue.`)}if(o.size>lr)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(i.segments.length>Do)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let m=i.process(d);for(let g=0,p=m.length;g<p;g++){let f=m[g];f.consumedBy===void 0&&o.insert(f)}a=o.size,l=o.pop()}dt.reset();let u=ln.factory(i.segments);return new cn(u).getGeom()}},ve=new un,jo=function(t){for(var n=arguments.length,e=new Array(n>1?n-1:0),r=1;r<n;r++)e[r-1]=arguments[r];return ve.run("union",t,e)},Yo=function(t){for(var n=arguments.length,e=new Array(n>1?n-1:0),r=1;r<n;r++)e[r-1]=arguments[r];return ve.run("intersection",t,e)},qo=function(t){for(var n=arguments.length,e=new Array(n>1?n-1:0),r=1;r<n;r++)e[r-1]=arguments[r];return ve.run("xor",t,e)},Uo=function(t){for(var n=arguments.length,e=new Array(n>1?n-1:0),r=1;r<n;r++)e[r-1]=arguments[r];return ve.run("difference",t,e)},Xo={union:jo,intersection:Yo,xor:qo,difference:Uo};pr.exports=Xo});import{deflateRawSync as Ml,inflateRawSync as go}from"node:zlib";var q=(t,n)=>[t[0]-n[0],t[1]-n[1]],ee=(t,n)=>[t[0]+n[0],t[1]+n[1]],Q=(t,n)=>[t[0]*n,t[1]*n],Pe=(t,n)=>t[0]*n[0]+t[1]*n[1],ie=(t,n)=>t[0]*n[1]-t[1]*n[0],en=t=>Math.hypot(t[0],t[1]),ae=(t,n)=>en(q(t,n)),ue=t=>{let n=en(t);return n<1e-6?[0,0]:[t[0]/n,t[1]/n]},oe=(t,n)=>[t[0]-n[0],t[1]-n[1],t[2]-n[2]],Jn=(t,n)=>[t[0]+n[0],t[1]+n[1],t[2]+n[2]],Kn=(t,n)=>[t[0]*n,t[1]*n,t[2]*n],se=(t,n)=>t[0]*n[0]+t[1]*n[1]+t[2]*n[2],le=(t,n)=>[t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0]],Ce=t=>Math.hypot(t[0],t[1],t[2]),Se=(t,n)=>Ce(oe(t,n)),pt=t=>{let n=Ce(t);return n<1e-6?[0,0,0]:[t[0]/n,t[1]/n,t[2]/n]},Te={r:[1,0,0,0,1,0,0,0,1],t:[0,0,0]};function we(t,n){let e=t.r;return[e[0]*n[0]+e[1]*n[1]+e[2]*n[2]+t.t[0],e[3]*n[0]+e[4]*n[1]+e[5]*n[2]+t.t[1],e[6]*n[0]+e[7]*n[1]+e[8]*n[2]+t.t[2]]}function Qn(t,n){let e=t.r;return[e[0]*n[0]+e[1]*n[1]+e[2]*n[2],e[3]*n[0]+e[4]*n[1]+e[5]*n[2],e[6]*n[0]+e[7]*n[1]+e[8]*n[2]]}function Re(t,n){let e=t.r,r=n.r;return{r:[e[0]*r[0]+e[1]*r[3]+e[2]*r[6],e[0]*r[1]+e[1]*r[4]+e[2]*r[7],e[0]*r[2]+e[1]*r[5]+e[2]*r[8],e[3]*r[0]+e[4]*r[3]+e[5]*r[6],e[3]*r[1]+e[4]*r[4]+e[5]*r[7],e[3]*r[2]+e[4]*r[5]+e[5]*r[8],e[6]*r[0]+e[7]*r[3]+e[8]*r[6],e[6]*r[1]+e[7]*r[4]+e[8]*r[7],e[6]*r[2]+e[7]*r[5]+e[8]*r[8]],t:we(t,n.t)}}function Le(t,n,e){let[r,s,o]=pt(n),i=Math.cos(e),a=Math.sin(e),l=1-i,u=[i+r*r*l,r*s*l-o*a,r*o*l+s*a,s*r*l+o*a,i+s*s*l,s*o*l-r*a,o*r*l-s*a,o*s*l+r*a,i+o*o*l],h=we({r:u,t:[0,0,0]},t);return{r:u,t:oe(t,h)}}function Tt(t){return{r:[1,0,0,0,1,0,0,0,1],t}}var $e=(t,n=0)=>[t[0],t[1],n];var Ht=Qt(zt(),1);var gt=new Set,hn=[],fn=!1,mr=0,wn=0;function vn(t,n,e=2){let r=n&&n.length,s=r?n[0]*e:t.length;gt.size&&gt.clear(),mr=wn=0;let o=gr(t,0,s,e,!0),i=[];if(!o||o.next===o.prev)return i;let a=0,l=0,u=0;if(r&&(o=Qo(t,n,o,e)),t.length>80*e){a=t[0],l=t[1];let h=a,d=l;for(let m=e;m<s;m+=e){let g=t[m],p=t[m+1];g<a&&(a=g),p<l&&(l=p),g>h&&(h=g),p>d&&(d=p)}u=Math.max(h-a,d-l),u=u!==0?32767/u:0}for(ur(o,i,a,l,u);hn.length;)ur(hn.pop(),i,a,l,u);return i}function gr(t,n,e,r,s){let o=null,i=ds(t,n,e,r);if(mr+=s?Math.abs(i):-Math.abs(i),s===i>0)for(let a=n;a<e;a+=r)o=fr(a/r|0,t[a],t[a+1],o);else for(let a=e-r;a>=n;a-=r)o=fr(a/r|0,t[a],t[a+1],o);return o&&xt(o,o.next)&&(yt(o),o=o.next),o}function De(t,n=t){let e=n===t,r=t,s;do s=!1,r!==r.next&&(gt.size===0||!gt.has(r))&&(xt(r,r.next)||te(r.prev,r,r.next)===0)?((e||r===n)&&(n=r.prev),fn=!0,yt(r),r=r.prev,s=!0):(e||r!==n)&&(r=r.next,s=!e);while(s||r!==n);return n}function ur(t,n,e,r,s){s&&is(t,e,r,s);let o=t,i=!1,a=s?Go(t):!1,l=0;for(;t.prev!==t.next;){let u=t.prev,h=t.next,d=te(u,t,h);if(d<0&&(a||(s?Zo(t,e,r,s):Wo(t)))){n.push(u.i,t.i,h.i),l-=d,yt(t),t=h,o=h;continue}if(a=!1,t=h,t===o){if(fn=!1,t=De(t),fn){o=t;continue}if(!i){t=Jo(t,n),o=t,i=!0;continue}Ko(t);break}}wn+=l}function Go(t){let n=t;do{if(te(n.prev,n,n.next)>=0)return!1;n=n.next}while(n!==t);return!0}function Wo(t){let n=t.prev,e=t,r=t.next,s=n.x,o=e.x,i=r.x,a=n.y,l=e.y,u=r.y,h=Math.min(s,o,i),d=Math.min(a,l,u),m=Math.max(s,o,i),g=Math.max(a,l,u),p=r.next;for(;p!==n;){if(p.x>=h&&p.x<=m&&p.y>=d&&p.y<=g&&!(s===p.x&&a===p.y)&&Ct(s,a,o,l,i,u,p.x,p.y)&&te(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Zo(t,n,e,r){let s=t.prev,o=t,i=t.next,a=s.x,l=o.x,u=i.x,h=s.y,d=o.y,m=i.y,g=Math.min(a,l,u),p=Math.min(h,d,m),f=Math.max(a,l,u),x=Math.max(h,d,m),w=bn(g,p,n,e,r),k=bn(f,x,n,e,r),S=t.prevZ;for(;S&&S.z>=w;){if(S.x>=g&&S.x<=f&&S.y>=p&&S.y<=x&&S!==i&&!(a===S.x&&h===S.y)&&Ct(a,h,l,d,u,m,S.x,S.y)&&te(S.prev,S,S.next)>=0)return!1;S=S.prevZ}let b=t.nextZ;for(;b&&b.z<=k;){if(b.x>=g&&b.x<=f&&b.y>=p&&b.y<=x&&b!==i&&!(a===b.x&&h===b.y)&&Ct(a,h,l,d,u,m,b.x,b.y)&&te(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Jo(t,n){let e=t,r=!1;do{let s=e.prev,o=e.next.next;yr(s,e,e.next,o,!1)&&bt(s,o)&&bt(o,s)&&(n.push(s.i,e.i,o.i),wn+=Math.abs(te(s,e,o)),yt(e),yt(e.next),e=t=o,r=!0),e=e.next}while(e!==t);return r?De(e):e}function Ko(t){let n=t;do{let e=n.next.next;for(;e!==n.prev;){if(n.i!==e.i&&cs(n,e)){let r=wr(n,e);n=De(n,n.next),r=De(r,r.next),hn.push(r,n);return}e=e.next}n=n.next}while(n!==t)}var mn=!1;function Qo(t,n,e,r){let s=[];for(let o=0,i=n.length;o<i;o++){let a=n[o]*r,l=o<i-1?n[o+1]*r:t.length,u=gr(t,a,l,r,!1);u===u.next&&gt.add(u),s.push(ls(u))}s.sort(es),ns(t.length/r,n.length),br(e,e),mn=!0;for(let o=0;o<s.length;o++)e=ts(s[o],e);return mn=!1,De(e)}function es(t,n){return t.x-n.x||t.y-n.y||(t.next.y-t.y)/(t.next.x-t.x)-(n.next.y-n.y)/(n.next.x-n.x)}function ts(t,n){let e=os(t,n);if(!e)return n;let r=wr(e,t),s=r.next;br(e,s.next),De(r.prev,r);let o=e.prev;return te(o,e,t)===0&&(o.x-e.x)*(t.x-e.x)+(o.y-e.y)*(t.y-e.y)<0?e:De(e,e.next)}var xr=16,re=new Float64Array(0),Ft=0,gn=[],xn=[];function ns(t,n){let e=Math.ceil((t+2*n)/xr)+n+2;re.length<e*4&&(re=new Float64Array(e*4)),Ft=0}function br(t,n){let e=t;do{let r=Ft++;gn[r]=e;let s=e.x,o=e.y,i=e.x,a=e.y,l=0;do{let h=e.next;e.z=r,h.x<s&&(s=h.x),h.x>i&&(i=h.x),h.y<o&&(o=h.y),h.y>a&&(a=h.y),e=h}while(++l<xr&&e!==n);xn[r]=e;let u=r*4;re[u]=s,re[u+1]=o,re[u+2]=i,re[u+3]=a}while(e!==n)}function rs(t,n){let e=t.z*4;n.x<re[e]&&(re[e]=n.x),n.y<re[e+1]&&(re[e+1]=n.y),n.x>re[e+2]&&(re[e+2]=n.x),n.y>re[e+3]&&(re[e+3]=n.y)}function dr(t){let n=xn[t];for(;n.prev.next!==n;)n=n.next;return xn[t]=n,n}function hr(t){let n=gn[t];for(;n.prev.next!==n;)n=n.next;return gn[t]=n,n}function os(t,n){let e=n,r=t.x,s=t.y,o=-1/0,i;if(xt(t,e))return e;for(let m=0,g=0;m<Ft;m++,g+=4){if(s<re[g+1]||s>re[g+3]||re[g]>r||re[g+2]<=o)continue;let p=dr(m);e=hr(m);do{if(xt(t,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>o&&(o=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==p)}if(!i)return null;let a=i.x,l=i.y,u=Math.min(s,l),h=Math.max(s,l),d=1/0;for(let m=0,g=0;m<Ft;m++,g+=4){if(re[g+2]<a||re[g]>r||re[g+3]<u||re[g+1]>h)continue;let p=dr(m);e=hr(m);do{if(r>=e.x&&e.x>=a&&r!==e.x&&Ct(s<l?r:o,s,a,l,s<l?o:r,s,e.x,e.y)){let f=Math.abs(s-e.y)/(r-e.x);(bt(e,t)||e.y===s&&e.next.y===s&&e.next.x>r)&&(f<d||f===d&&(e.x>i.x||e.x===i.x&&ss(i,e)))&&(i=e,d=f)}e=e.next}while(e!==p)}return i}function ss(t,n){return te(t.prev,t,n.prev)<0&&te(n.next,t,t.next)<0}var me=[],We=[],He=new Uint32Array(0),ft=new Uint32Array(0),mt=new Uint32Array(256);function is(t,n,e,r){let s=t,o=0;do s.z=bn(s.x,s.y,n,e,r),me[o++]=s,s=s.next;while(s!==t);as(o);let i=null;for(let a=0;a<o;a++){let l=me[a];l.prevZ=i,i&&(i.nextZ=l),i=l}i.nextZ=null,me.fill(null,0,o),We.fill(null,0,o)}function as(t){if(t<=32){for(let n=1;n<t;n++){let e=me[n],r=e.z,s=n-1;for(;s>=0&&me[s].z>r;)me[s+1]=me[s],s--;me[s+1]=e}return}He.length<t&&(He=new Uint32Array(t),ft=new Uint32Array(t),We=new Array(t));for(let n=0;n<t;n++)He[n]=me[n].z;Nt(t,me,He,We,ft,0),Nt(t,We,ft,me,He,8),Nt(t,me,He,We,ft,16),Nt(t,We,ft,me,He,24)}function Nt(t,n,e,r,s,o){mt.fill(0);for(let a=0;a<t;a++)mt[e[a]>>>o&255]++;let i=0;for(let a=0;a<256;a++){let l=mt[a];mt[a]=i,i+=l}for(let a=0;a<t;a++){let l=e[a],u=mt[l>>>o&255]++;r[u]=n[a],s[u]=l}}function bn(t,n,e,r,s){return t=(t-e)*s|0,n=(n-r)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t|n<<1}function ls(t){let n=t,e=t;do(n.x<e.x||n.x===e.x&&n.y<e.y)&&(e=n),n=n.next;while(n!==t);return e}function Ct(t,n,e,r,s,o,i,a){return(s-i)*(n-a)>=(t-i)*(o-a)&&(t-i)*(r-a)>=(e-i)*(n-a)&&(e-i)*(o-a)>=(s-i)*(r-a)}function cs(t,n){let e=xt(t,n)&&te(t.prev,t,t.next)>0&&te(n.prev,n,n.next)>0;return t.next.i!==n.i&&(e||bt(t,n)&&bt(n,t)&&(te(t.prev,t,n.prev)!==0||te(t,n.prev,n)!==0))&&!ps(t,n)&&(e||us(t,n))}function te(t,n,e){return(n.y-t.y)*(e.x-n.x)-(n.x-t.x)*(e.y-n.y)}function xt(t,n){return t.x===n.x&&t.y===n.y}function yr(t,n,e,r,s=!0){let o=te(t,n,e),i=te(t,n,r),a=te(e,r,t),l=te(e,r,n);return(o>0&&i<0||o<0&&i>0)&&(a>0&&l<0||a<0&&l>0)?!0:s?!!(o===0&&Ot(t,e,n)||i===0&&Ot(t,r,n)||a===0&&Ot(e,t,r)||l===0&&Ot(e,n,r)):!1}function Ot(t,n,e){return n.x<=Math.max(t.x,e.x)&&n.x>=Math.min(t.x,e.x)&&n.y<=Math.max(t.y,e.y)&&n.y>=Math.min(t.y,e.y)}function ps(t,n){let e=Math.min(t.x,n.x),r=Math.max(t.x,n.x),s=Math.min(t.y,n.y),o=Math.max(t.y,n.y),i=t;do{let a=i.next;if(i.x>r&&a.x>r||i.x<e&&a.x<e||i.y>o&&a.y>o||i.y<s&&a.y<s){i=a;continue}if(i.i!==t.i&&a.i!==t.i&&i.i!==n.i&&a.i!==n.i&&yr(i,a,t,n))return!0;i=a}while(i!==t);return!1}function bt(t,n){return te(t.prev,t,t.next)<0?te(t,n,t.next)>=0&&te(t,t.prev,n)>=0:te(t,n,t.prev)<0||te(t,t.next,n)<0}function us(t,n){let e=t,r=!1,s=(t.x+n.x)/2,o=(t.y+n.y)/2;do{let i=e.next;e.y>o!=i.y>o&&s<(i.x-e.x)*(o-e.y)/(i.y-e.y)+e.x&&(r=!r),e=i}while(e!==t);return r}function wr(t,n){let e=yn(t.i,t.x,t.y),r=yn(n.i,n.x,n.y),s=t.next,o=n.prev;return t.next=n,n.prev=t,e.next=s,s.prev=e,r.next=e,e.prev=r,o.next=r,r.prev=o,r}function fr(t,n,e,r){let s=yn(t,n,e);return r?(s.next=r.next,s.prev=r,r.next.prev=s,r.next=s):(s.prev=s,s.next=s),s}function yt(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ),mn&&rs(t.prev,t.next)}function yn(t,n,e){return{i:t,x:n,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function ds(t,n,e,r){let s=t[n+1],o=0;for(let i=n,a=e-r;i<e;i+=r)o+=(t[a]-t[i])*(t[i+1]-s+(t[a+1]-s)),a=i;return o}function En(t){let n=0;for(let e=0;e<t.length;e++){let r=t[e],s=t[(e+1)%t.length];n+=r[0]*s[1]-s[0]*r[1]}return n/2}var he=t=>Math.abs(En(t));function Sn(t){return En(t)<0?[...t].reverse():t}function Dt(t){let n=0,e=0,r=0;for(let s=0;s<t.length;s++){let o=t[s],i=t[(s+1)%t.length],a=o[0]*i[1]-i[0]*o[1];n+=(o[0]+i[0])*a,e+=(o[1]+i[1])*a,r+=a}if(Math.abs(r)<1e-6){let s=t.reduce((o,i)=>ee(o,i),[0,0]);return Q(s,1/t.length)}return[n/(3*r),e/(3*r)]}function ge(t){let n=1/0,e=1/0,r=-1/0,s=-1/0;for(let[o,i]of t)o<n&&(n=o),i<e&&(e=i),o>r&&(r=o),i>s&&(s=i);return{minX:n,minY:e,maxX:r,maxY:s,w:r-n,h:s-e}}function wt(t,n,e){let r=q(e,n),s=Pe(r,r);if(s<1e-6)return ae(t,n);let o=Math.max(0,Math.min(1,Pe(q(t,n),r)/s));return ae(t,ee(n,Q(r,o)))}function Ze(t,n,e,r=.001){for(let s=0;s<t.length;s++){let o=t[s],i=t[(s+1)%t.length];if(wt(n,o,i)<r&&wt(e,o,i)<r)return!0}return!1}function hs(t){let n=0;for(let e=0;e<t.length;e++){let r=t[e],s=t[(e+1)%t.length],o=t[(e+2)%t.length],i=ie(q(s,r),q(o,s));if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}function jt(t){let n=t.length;for(let e=0;e<n;e++){let r=t[e],s=t[(e+1)%n];for(let o=e+2;o<n;o++){if(e===0&&o===n-1)continue;let i=t[o],a=t[(o+1)%n];if(fs(r,s,i,a))return!1}}return!0}function fs(t,n,e,r){let s=ie(q(n,t),q(e,t)),o=ie(q(n,t),q(r,t)),i=ie(q(r,e),q(t,e)),a=ie(q(r,e),q(n,e));return s*o<-1e-9&&i*a<-1e-9}function kt(t,n){let e=Sn(Yt(t));if(!hs(e)){let i=Dt(e),a=Math.max(...e.map(u=>ae(u,i))),l=Math.max(0,1-n/Math.max(a,1e-6));return e.map(u=>ee(i,Q(q(u,i),l)))}let r=e.length,s=[];for(let i=0;i<r;i++){let a=e[i],l=e[(i+1)%r],u=ue(q(l,a)),h=[-u[1],u[0]];s.push({o:ee(a,Q(h,n)),u})}let o=[];for(let i=0;i<r;i++){let a=s[(i-1+r)%r],l=s[i],u=ie(a.u,l.u);if(Math.abs(u)<1e-9){o.push(l.o);continue}let h=ie(q(l.o,a.o),l.u)/u;o.push(ee(a.o,Q(a.u,h)))}return En(o)>0?o:[]}function Yt(t,n=1e-7){let e=[];for(let r of t)e.length&&ae(e[e.length-1],r)<n||e.push(r);return e.length>1&&ae(e[0],e[e.length-1])<n&&e.pop(),e}var vr=t=>Math.round(t*1e5)/1e5,vt=t=>{let n=t.map(e=>[vr(e[0]),vr(e[1])]);return[[[...n,n[0]]]]};function $n(t){let n=0;for(let e of t)e.forEach((r,s)=>{let o=r.slice(0,-1);n+=(s===0?1:-1)*he(o)});return n}function Et(t,n){try{return $n(Ht.default.intersection(vt(t),vt(n)))}catch{return 0}}function St(t,n){try{return $n(Ht.default.difference(vt(t),vt(n)))}catch{return he(t)}}function kr(t){if(!t.length)return 0;try{let[n,...e]=t.map(vt);return $n(Ht.default.union(n,...e))}catch{return t.reduce((n,e)=>n+he(e),0)}}function $t(t){return vn(t.flat())}var Je="fold-engine/pattern@1";var je=(t,n,e,r)=>[[t,n],[e,n],[e,r],[t,r]];function Er(t,n,e,r=6){if(e<=0)return t;let s=t.length,o=[];for(let i=0;i<s;i++){let a=t[i];if(!n.includes(i)){o.push(a);continue}let l=t[(i-1+s)%s],u=t[(i+1)%s],h=ue(q(l,a)),d=ue(q(u,a)),m=Math.max(-1,Math.min(1,Pe(h,d))),g=Math.acos(m);if(g<.001||Math.abs(g-Math.PI)<.001){o.push(a);continue}let p=g/2,f=e/Math.tan(p),x=.49*Math.min(ae(l,a),ae(u,a)),w=e;f>x&&(f=x,w=f*Math.tan(p));let k=ue(ee(h,d)),S=ee(a,Q(k,w/Math.sin(p))),b=ee(a,Q(h,f)),P=ee(a,Q(d,f)),V=Math.atan2(b[1]-S[1],b[0]-S[0]),I=Math.atan2(P[1]-S[1],P[0]-S[0])-V;for(;I>Math.PI;)I-=2*Math.PI;for(;I<-Math.PI;)I+=2*Math.PI;o.push(b);for(let D=1;D<r;D++){let Z=V+I*D/r;o.push([S[0]+w*Math.cos(Z),S[1]+w*Math.sin(Z)])}o.push(P)}return Yt(o)}function Ve(t,n,e,r,s={}){let o=ue(q(n,t)),i=ue(e),a=ee(t,Q(o,s.insetA??0)),l=q(n,Q(o,s.insetB??0)),u=ee(q(l,Q(o,s.taperB??0)),Q(i,r)),h=ee(ee(a,Q(o,s.taperA??0)),Q(i,r)),d=[a,l,u,h];return s.radius&&(d=Er(d,[2,3],s.radius)),{outline:d,hinge:{a,b:l}}}function Sr(t,n,e,r){let s=ue(q(n,t)),o=ue(e),i=ae(t,n),a=i/(2*Math.tan(Math.PI/r)),l=Q(ee(t,n),.5),u=ee(l,Q(o,a)),h=i/(2*Math.sin(Math.PI/r)),d=[];for(let m=0;m<r;m++){let g=-Math.PI/2-Math.PI/r+m*2*Math.PI/r,p=h*Math.cos(g),f=h*Math.sin(g);d.push(ee(u,ee(Q(s,p),Q(o,f))))}return{outline:d,center:u,apothem:a}}var ke=class{panels=[];seams=[];glue=[];pieces=[];steps=[];expect={};notes=[];add(n){let e={...n,outline:Sn(Yt(n.outline))};if(this.panels.some(r=>r.id===e.id))throw new Error(`Duplicate panel id ${e.id}`);return this.panels.push(e),e}get(n){let e=this.panels.find(r=>r.id===n);if(!e)throw new Error(`No panel ${n}`);return e}step(n){let e=this.steps.length+1;return this.steps.push({n:e,label:n}),e}finish(n,e,r,s,o){return{format:Je,name:n,template:e,params:r,units:"mm",material:s,panels:this.panels,seams:this.seams,glue:this.glue,pieces:this.pieces,steps:this.steps,expect:this.expect,view:o,notes:this.notes.length?this.notes:void 0}}};function Ke(t){let{b:n,piece:e,prefix:r,height:s,y0:o}=t,i=[],a=t.x0;for(let g of t.widths)i.push(a),a+=g;let l=t.widths.map((g,p)=>`${r}${p}`),u=t.widths.length,h=(g,p)=>{let f=i[g],x=i[g]+t.widths[g],w;if(p!==void 0){let k=p<g?f:x;w={a:[k,o],b:[k,o+s]}}n.add({id:l[g],label:t.labels[g],role:"wall",piece:e,outline:je(f,o,x,o+s),parent:p!==void 0?l[p]:void 0,hinge:w,angle:p!==void 0?t.angle:void 0,step:p!==void 0?t.stepWalls:void 0})};h(t.root);for(let g=t.root-1;g>=0;g--)h(g,g+1);for(let g=t.root+1;g<u;g++)h(g,g-1);let d=Ve([i[0],o+s],[i[0],o],[-1,0],t.glueWidth,{taperA:t.glueTaper,taperB:t.glueTaper});n.add({id:`${r}glue`,label:"Glue flap",role:"glue",piece:e,outline:d.outline,parent:l[0],hinge:d.hinge,angle:t.angle,step:t.stepGlue,layer:1}),n.glue.push({flap:`${r}glue`,target:l[u-1]});let m=i[u-1]+t.widths[u-1];return n.seams.push({label:"Closing corner",a:{panel:l[u-1],a:[m,o],b:[m,o+s]},b:{panel:l[0],a:[i[0],o],b:[i[0],o+s]}}),{xs:i,ids:l,right:m}}function Qe(t){let{b:n,piece:e,prefix:r,x0:s,y0:o,a:i,bb:a,t:l}=t,u=t.labels??{},h=`${r}base`;n.add({id:h,label:u.base??"Base",role:"base",piece:e,outline:je(s,o,s+i,o+a)}),n.add({id:`${r}front`,label:u.front??"Front",role:"wall",piece:e,outline:je(s,o-t.hFront,s+i,o),parent:h,hinge:{a:[s,o],b:[s+i,o]},angle:90,step:t.stepWalls});let d=je(s,o+a,s+i,o+a+t.hBack);t.backRadius&&(d=Er(d,[2,3],t.backRadius)),n.add({id:`${r}back`,label:u.back??"Back",role:"wall",piece:e,outline:d,parent:h,hinge:{a:[s,o+a],b:[s+i,o+a]},angle:90,step:t.stepWalls});let m=t.hSide,g=t.slopedSides?t.hFront:m,p=m,f=[[s,o],[s,o+a],[s-p,o+a],[s-g,o]],x=[[s+i,o],[s+i+g,o],[s+i+p,o+a],[s+i,o+a]];for(let[w,k,S]of[["left",f,-1],["right",x,1]]){let b=`${r}${w}`;n.add({id:b,label:(w==="left"?u.left:u.right)??(w==="left"?"Left side":"Right side"),role:"wall",piece:e,outline:k,parent:h,hinge:{a:[s+(S>0?i:0),o],b:[s+(S>0?i:0),o+a]},angle:90,step:t.stepWalls});let P=s+(S>0?i:0),V=Math.min(t.glueWidth,i*.45),H=Math.min(V*.5,4),I=l*1.5,D=[P,o],Z=[P+S*g,o],X=Ve(D,Z,[0,-1],V,{insetB:I,taperB:H,taperA:0});n.add({id:`${b}-glueF`,label:"Corner glue flap",role:"glue",piece:e,outline:X.outline,parent:b,hinge:X.hinge,angle:90,step:t.stepFlaps,layer:1}),n.glue.push({flap:`${b}-glueF`,target:`${r}front`});let $=[P,o+a],U=[P+S*p,o+a],j=Ve($,U,[0,1],V,{insetB:I,taperB:H,taperA:0});n.add({id:`${b}-glueB`,label:"Corner glue flap",role:"glue",piece:e,outline:j.outline,parent:b,hinge:j.hinge,angle:90,step:t.stepFlaps,layer:1}),n.glue.push({flap:`${b}-glueB`,target:`${r}back`})}return{base:h,cx:s+i/2,cy:o+a/2}}var $r=[{name:"thickness",type:"number",unit:"mm",default:.4,min:.1,max:3,description:"Board thickness (caliper). Paper 0.1, cardstock 0.3, folding carton 0.4-0.6, E-flute 1.5."},{name:"finish",type:"enum",default:"kraft",options:["kraft","white","black"],description:"Board colour, used by the 3D preview."}];function Mr(t,n={}){let e=[...t.params,...$r],r={},s=[],o=new Set(e.map(i=>i.name));for(let i of Object.keys(n))o.has(i)||s.push(`Unknown parameter "${i}" for ${t.id}. Known: ${[...o].join(", ")}.`);for(let i of e){let a=n[i.name];if(a==null||a===""){r[i.name]=i.default;continue}if(i.type==="enum"){let u=String(a);i.options.includes(u)||s.push(`${i.name} must be one of ${i.options.join(", ")} (got "${u}").`),r[i.name]=u;continue}let l=Number(a);if(!Number.isFinite(l)){s.push(`${i.name} must be a number (got "${a}").`);continue}i.type==="integer"&&!Number.isInteger(l)&&s.push(`${i.name} must be a whole number (got ${l}).`),i.min!==void 0&&l<i.min&&s.push(`${i.name} = ${l}${i.unit??""} is below the minimum ${i.min}${i.unit??""}.`),i.max!==void 0&&l>i.max&&s.push(`${i.name} = ${l}${i.unit??""} is above the maximum ${i.max}${i.unit??""}.`),r[i.name]=l}return{values:r,errors:s}}var K=(t,n)=>Number(t[n]),_e=(t,n,e)=>Number(t[n])>0?Number(t[n]):e,L=t=>Math.round(t*10)/10;var Ar=[{name:"length",type:"number",unit:"mm",default:60,min:10,max:600,description:"Inside length: width of the front panel."},{name:"width",type:"number",unit:"mm",default:40,min:10,max:600,description:"Inside width: depth from front to back."},{name:"height",type:"number",unit:"mm",default:100,min:10,max:800,description:"Inside height."},{name:"tuck",type:"number",unit:"mm",default:0,min:0,max:200,description:"Tuck flap depth. 0 = auto (about a third of the width, 8 to 25 mm)."},{name:"glue",type:"number",unit:"mm",default:0,min:0,max:60,description:"Glue flap width. 0 = auto (12 to 15 mm)."},{name:"dust",type:"number",unit:"mm",default:0,min:0,max:300,description:"Dust flap depth. 0 = auto (about 40% of the length)."}];function Pr(t,n,e){let r=e.thickness,s=K(n,"length"),o=K(n,"width"),i=K(n,"height"),a=s+r,l=o+r,u=i+r,h=t==="straight"?(u-2)/2:u-2,d=_e(n,"tuck",Math.min(h*.9,Math.max(8,Math.min(25,l*.35)))),m=_e(n,"glue",Math.min(l*.85,Math.max(10,Math.min(15,Math.min(a,l)*.3)))),g=_e(n,"dust",Math.min(a*.4,l*1.2,60)),p=new ke,f="box",x=p.step("Fold the glue flap in"),w=p.step("Fold the walls and glue the tube"),k=p.step("Fold the bottom dust flaps in"),S=p.step("Bend the bottom tuck flap"),b=p.step("Close the bottom"),P=p.step("Fold the top dust flaps in"),V=p.step("Bend the top tuck flap"),H=p.step("Close the top"),I=p.step("Stand it up"),D=Ke({b:p,piece:f,prefix:"w",x0:0,y0:0,widths:[a,l,a,l],labels:["Front","Left side","Back","Right side"],height:u,root:2,angle:90,glueWidth:m,glueTaper:Math.min(m*.5,5),stepGlue:x,stepWalls:w}),[Z,X,$,U]=D.xs,j="w0",G="w2",W="w1",ne="w3",J=Math.min(d*.45,6),c=r*1.5;p.add({id:"lidTop",label:"Top lid",role:"lid",piece:f,outline:je($,u,$+a,u+l),parent:G,hinge:{a:[$,u],b:[$+a,u]},angle:90,step:H});let v=Ve([$,u+l],[$+a,u+l],[0,1],d,{insetA:c,insetB:c,taperA:1,taperB:1,radius:J});p.add({id:"tuckTop",label:"Top tuck flap",role:"tuck",piece:f,outline:v.outline,parent:"lidTop",hinge:v.hinge,angle:90,step:V,layer:1});let y=t==="reverse"?Z:$,E=t==="reverse"?j:G;p.add({id:"lidBot",label:"Bottom lid",role:"lid",piece:f,outline:je(y,-l,y+a,0),parent:E,hinge:{a:[y,0],b:[y+a,0]},angle:90,step:b});let M=Ve([y,-l],[y+a,-l],[0,-1],d,{insetA:c,insetB:c,taperA:1,taperB:1,radius:J});p.add({id:"tuckBot",label:"Bottom tuck flap",role:"tuck",piece:f,outline:M.outline,parent:"lidBot",hinge:M.hinge,angle:90,step:S,layer:1});let T=Math.min(g*.45,l*.3),R=(z,_,N,Y,C,fe)=>{let Ee=Y?u:0,ye=Y?[0,1]:[0,-1],Ae=[N,Ee],lt=[N+l,Ee],Fe=C===fe,Ue=Ve(Ae,lt,ye,g,{insetA:Fe?c:r*.5,insetB:Fe?r*.5:c,taperA:Fe?T:T*.35,taperB:Fe?T*.35:T,radius:Math.min(g*.25,4)});p.add({id:z,label:`${Y?"Top":"Bottom"} dust flap (${_})`,role:"dust",piece:f,outline:Ue.outline,parent:_==="left"?W:ne,hinge:Ue.hinge,angle:90,step:Y?P:k,layer:1})},B=t==="straight";R("dustTopL","left",X,!0,!0,!0),R("dustTopR","right",U,!0,!1,!0),R("dustBotL","left",X,!1,!0,B),R("dustBotR","right",U,!1,!1,B),p.pieces.push({id:f,label:"Box",root:G,poseStep:I,pose:{axis:[1,0,0],pivot:[$+a/2,0,0],angle:-90,translate:[0,0,0]}}),p.expect[f]={bbox:[a,l,u],faces:6},p.notes.push(`Inside ${L(s)} \xD7 ${L(o)} \xD7 ${L(i)} mm (panels add ${r} mm for the board). Tuck ${L(d)} mm, glue flap ${L(m)} mm, dust flaps ${L(g)} mm.`);let F=t==="reverse"?"Reverse tuck end box":"Straight tuck end box";return p.finish(`${F} ${L(s)}\xD7${L(o)}\xD7${L(i)} mm`,t==="reverse"?"reverse-tuck-end":"straight-tuck-end",{...n},e,{front:j,caption:`Inside ${L(s)} \xD7 ${L(o)} \xD7 ${L(i)} mm`})}var Tr={id:"reverse-tuck-end",name:"Reverse tuck end box",summary:"The classic retail carton: a glued tube with a tuck lid at each end, top lid hinged on the back and bottom lid on the front.",useFor:"Cosmetics, candles, tea, small electronics, soap: any light product in a rectangular carton. The most common folding carton.",params:[...Ar],build:(t,n)=>Pr("reverse",t,n)},Rr={id:"straight-tuck-end",name:"Straight tuck end box",summary:"Like the reverse tuck end, but both lids are hinged on the back panel so they open the same way.",useFor:"Cartons with a window or print on the front that must not be cut by a lid fold, and boxes opened from the front at both ends.",params:[...Ar],build:(t,n)=>Pr("straight",t,n)};var Br={id:"tray",name:"Open tray",summary:"A base with four walls, corners held by glue flaps on the inside. No lid.",useFor:"Trays, desk organisers, sorting boxes, plant pot trays, inserts that go inside another box.",params:[{name:"length",type:"number",unit:"mm",default:160,min:10,max:800,description:"Inside length (front width)."},{name:"width",type:"number",unit:"mm",default:110,min:10,max:800,description:"Inside width (front to back)."},{name:"height",type:"number",unit:"mm",default:40,min:5,max:400,description:"Inside height of the walls."},{name:"glue",type:"number",unit:"mm",default:0,min:0,max:80,description:"Corner flap width. 0 = auto."}],build(t,n){let e=n.thickness,r=K(t,"length"),s=K(t,"width"),o=K(t,"height"),i=r+e,a=s+e,l=o+e,u=_e(t,"glue",Math.max(10,Math.min(20,l*.6,i*.3,a*.3))),h=new ke,d=h.step("Fold the corner flaps"),m=h.step("Raise the walls and glue the corners");return Qe({b:h,piece:"tray",prefix:"",x0:0,y0:0,a:i,bb:a,hFront:l,hBack:l,hSide:l,t:e,glueWidth:u,stepFlaps:d,stepWalls:m}),h.pieces.push({id:"tray",label:"Tray",root:"base"}),h.expect.tray={bbox:[i,a,l],faces:5},h.notes.push(`Inside ${L(r)} \xD7 ${L(s)} \xD7 ${L(o)} mm. Corner flaps ${L(u)} mm.`),h.finish(`Open tray ${L(r)}\xD7${L(s)}\xD7${L(o)} mm`,"tray",{...t},n,{front:"front",caption:`Inside ${L(r)} \xD7 ${L(s)} \xD7 ${L(o)} mm`})}},Vr={id:"telescope",name:"Box with lid (telescope)",summary:"Two trays: a base and a slightly larger lid that slides over it. Two pieces of board.",useFor:"Gift boxes, shoe boxes, jewellery, puzzles, keepsakes: anything that should open by lifting a lid.",params:[{name:"length",type:"number",unit:"mm",default:120,min:10,max:800,description:"Inside length of the base."},{name:"width",type:"number",unit:"mm",default:120,min:10,max:800,description:"Inside width of the base."},{name:"height",type:"number",unit:"mm",default:60,min:5,max:400,description:"Inside height of the base."},{name:"lidDepth",type:"number",unit:"mm",default:0,min:0,max:400,description:"Lid wall height. 0 = auto (about 40% of the height). Equal to height for a full-depth lid."},{name:"clearance",type:"number",unit:"mm",default:.5,min:0,max:5,description:"Play between the base and the lid on each side."}],build(t,n){let e=n.thickness,r=K(t,"length"),s=K(t,"width"),o=K(t,"height"),i=K(t,"clearance"),a=r+e,l=s+e,u=o+e,h=_e(t,"lidDepth",Math.max(12,u*.4)),d=a+2*e+2*i,m=l+2*e+2*i,g=new ke,p=Math.max(10,Math.min(20,u*.6,a*.3,l*.3)),f=Math.max(8,Math.min(20,h*.6,d*.3,m*.3)),x=g.step("Fold the base corner flaps"),w=g.step("Raise the base walls"),k=g.step("Fold the lid corner flaps"),S=g.step("Raise the lid walls"),b=g.step("Put the lid on"),P=Qe({b:g,piece:"base",prefix:"b-",x0:0,y0:0,a,bb:l,hFront:u,hBack:u,hSide:u,t:e,glueWidth:p,stepFlaps:x,stepWalls:w,labels:{base:"Base bottom"}}),H=a+u+8+h+f,I=Qe({b:g,piece:"lid",prefix:"l-",x0:H,y0:(l-m)/2,a:d,bb:m,hFront:h,hBack:h,hSide:h,t:e,glueWidth:f,stepFlaps:k,stepWalls:S,labels:{base:"Lid top",front:"Lid front",back:"Lid back",left:"Lid left",right:"Lid right"}});return g.pieces.push({id:"base",label:"Base",root:"b-base"}),g.pieces.push({id:"lid",label:"Lid",root:"l-base",poseStep:b,pose:{axis:[1,0,0],pivot:[I.cx,I.cy,0],angle:180,translate:[P.cx-I.cx,P.cy-I.cy,-(u+e)],lift:30,approach:[0,0,-(h+25)]}}),g.expect.base={bbox:[a,l,u],faces:5},g.expect.lid={bbox:[d,m,h],faces:5},g.notes.push(`Base inside ${L(r)} \xD7 ${L(s)} \xD7 ${L(o)} mm. Lid inside ${L(d-e)} \xD7 ${L(m-e)} \xD7 ${L(h-e)} mm with ${i} mm play.`),g.finish(`Box with lid ${L(r)}\xD7${L(s)}\xD7${L(o)} mm`,"telescope",{...t},n,{front:"b-front",caption:`Inside ${L(r)} \xD7 ${L(s)} \xD7 ${L(o)} mm`})}},_r={id:"drawer",name:"Drawer box (matchbox)",summary:"A tray that slides inside a glued sleeve. Two pieces of board.",useFor:"Matchbox-style packaging, card decks, jewellery, chocolates, small kits, premium unboxing.",params:[{name:"length",type:"number",unit:"mm",default:110,min:15,max:600,description:"Inside length of the tray (the sliding direction)."},{name:"width",type:"number",unit:"mm",default:70,min:10,max:600,description:"Inside width of the tray."},{name:"height",type:"number",unit:"mm",default:30,min:5,max:300,description:"Inside height of the tray."},{name:"clearance",type:"number",unit:"mm",default:.6,min:0,max:5,description:"Play between the tray and the sleeve on each side."},{name:"open",type:"number",unit:"%",default:40,min:0,max:90,description:"How far the drawer is pulled out in the preview."}],build(t,n){let e=n.thickness,r=K(t,"length"),s=K(t,"width"),o=K(t,"height"),i=K(t,"clearance"),a=s+e,l=r+e,u=o+e,h=new ke,d=Math.max(10,Math.min(18,u*.6,a*.3)),m=h.step("Fold the tray corner flaps"),g=h.step("Raise the tray walls"),p=h.step("Fold the sleeve glue flap"),f=h.step("Fold the sleeve and glue it"),x=h.step("Slide the tray in"),w=Qe({b:h,piece:"tray",prefix:"t-",x0:0,y0:0,a,bb:l,hFront:u,hBack:u,hSide:u,t:e,glueWidth:d,stepFlaps:m,stepWalls:g,labels:{base:"Tray bottom",front:"Tray front",back:"Tray back",left:"Tray left",right:"Tray right"}}),k=a+2*e+2*i,S=u+2*e+2*i,b=l,P=Math.min(S*.85,Math.max(10,Math.min(15,k*.3))),V=a+u+10+P+8,I=Ke({b:h,piece:"sleeve",prefix:"s",x0:V,y0:0,widths:[k,S,k,S],labels:["Sleeve top","Sleeve side","Sleeve bottom","Sleeve side"],height:b,root:2,angle:90,glueWidth:P,glueTaper:Math.min(P*.5,5),stepGlue:p,stepWalls:f}).xs[2]+k/2,D=K(t,"open")/100*l;return h.pieces.push({id:"tray",label:"Tray",root:"t-base"}),h.pieces.push({id:"sleeve",label:"Sleeve",root:"s2",poseStep:x,pose:{axis:[0,0,1],pivot:[I,b/2,0],angle:0,translate:[w.cx-I,D,e+i],lift:S+20,approach:[0,l+15-D,0]}}),h.expect.tray={bbox:[a,l,u],faces:5},h.expect.sleeve={bbox:[k,S,b],faces:4},h.notes.push(`Tray inside ${L(s)} \xD7 ${L(r)} \xD7 ${L(o)} mm. Sleeve inside ${L(k-e)} \xD7 ${L(S-e)} mm, ${i} mm play.`),h.finish(`Drawer box ${L(r)}\xD7${L(s)}\xD7${L(o)} mm`,"drawer",{...t},n,{front:"t-front",caption:`Drawer inside ${L(r)} \xD7 ${L(s)} \xD7 ${L(o)} mm`})}},Ir={id:"display",name:"Counter display",summary:"An open tray with a low front, sloped sides and a tall back with a rounded header for a logo.",useFor:"Point-of-sale displays, product stands on a counter, card or flyer holders, shelf-ready trays.",params:[{name:"length",type:"number",unit:"mm",default:160,min:30,max:800,description:"Inside length (front width)."},{name:"width",type:"number",unit:"mm",default:90,min:20,max:800,description:"Inside depth, front to back."},{name:"front",type:"number",unit:"mm",default:40,min:5,max:400,description:"Front wall height."},{name:"back",type:"number",unit:"mm",default:90,min:10,max:600,description:"Back wall height where the sides meet it."},{name:"header",type:"number",unit:"mm",default:60,min:0,max:600,description:"Extra height of the back panel above the sides (the header for a logo)."}],build(t,n){let e=n.thickness,r=K(t,"length"),s=K(t,"width"),o=K(t,"front")+e,i=K(t,"back")+e,a=K(t,"header"),l=r+e,u=s+e,h=new ke,d=Math.max(10,Math.min(20,o*.6,l*.25,u*.3)),m=h.step("Fold the corner flaps"),g=h.step("Raise the walls and glue the corners");return Qe({b:h,piece:"display",prefix:"",x0:0,y0:0,a:l,bb:u,hFront:o,hBack:i+a,hSide:i,slopedSides:!0,t:e,glueWidth:d,stepFlaps:m,stepWalls:g,backRadius:a>0?Math.min(a*.5,l*.15,30):0,labels:{back:"Back and header"}}),h.pieces.push({id:"display",label:"Display",root:"base"}),h.expect.display={bbox:[l,u,Math.max(o,i+a)]},h.notes.push(`Inside ${L(r)} \xD7 ${L(s)} mm, front ${L(o-e)} mm, back ${L(i-e)} mm, header ${L(a)} mm.`),h.finish(`Counter display ${L(r)}\xD7${L(s)} mm`,"display",{...t},n,{front:"front",caption:`Inside ${L(r)} \xD7 ${L(s)} mm, front ${L(o-e)} mm, back ${L(i-e)} mm`})}};var Lr={id:"prism",name:"Prism box (hexagon, octagon...)",summary:"A tube with 3 to 12 sides closed by a polygon lid with a tuck flap at each end.",useFor:"Hexagonal gift boxes, candle and tea tins replacements, eye-catching retail packaging, triangle boxes for chocolate bars.",params:[{name:"sides",type:"integer",default:6,min:3,max:12,description:"Number of sides."},{name:"diameter",type:"number",unit:"mm",default:70,min:10,max:600,description:"Inside width measured across two flat sides (for an odd number of sides: twice the inside apothem)."},{name:"height",type:"number",unit:"mm",default:90,min:10,max:800,description:"Inside height."},{name:"tuck",type:"number",unit:"mm",default:0,min:0,max:200,description:"Tuck flap depth. 0 = auto."}],build(t,n){let e=n.thickness,r=K(t,"sides"),s=K(t,"diameter"),o=K(t,"height"),a=2*((s+e)/2)*Math.tan(Math.PI/r),l=o+e,u=_e(t,"tuck",Math.min((l-2)/2*.9,Math.max(8,Math.min(25,a*.45,l*.3)))),h=Math.min(a*.85,Math.max(8,Math.min(15,a*.35))),d=new ke,m=d.step("Fold the glue flap in"),g=d.step("Fold the walls and glue the tube"),p=d.step("Bend the bottom tuck flap"),f=d.step("Close the bottom"),x=d.step("Bend the top tuck flap"),w=d.step("Close the top"),k=d.step("Stand it up"),S=Math.floor(r/2),P=Ke({b:d,piece:"box",prefix:"w",x0:0,y0:0,widths:Array(r).fill(a),labels:Array.from({length:r},(I,D)=>`Side ${D+1}`),height:l,root:S,angle:360/r,glueWidth:h,glueTaper:Math.min(h*.5,4,a*.2),stepGlue:m,stepWalls:g}).xs[S],V=Math.min(e*1.5,a*.2),H=(I,D)=>{let Z=D?l:0,X=[P,Z],$=[P+a,Z],j=Sr(X,$,D?[0,1]:[0,-1],r);d.add({id:I,label:D?"Top lid":"Bottom lid",role:"lid",piece:"box",outline:j.outline,parent:`w${S}`,hinge:{a:X,b:$},angle:90,step:D?w:f});let G=Math.floor(r/2),W=j.outline[G],ne=j.outline[(G+1)%r],J=Q(ee(W,ne),.5),c=ue(q(J,j.center)),v=Ve(W,ne,c,u,{insetA:V,insetB:V,taperA:Math.min(2,a*.05),taperB:Math.min(2,a*.05),radius:Math.min(u*.4,5)});d.add({id:`${I}-tuck`,label:D?"Top tuck flap":"Bottom tuck flap",role:"tuck",piece:"box",outline:v.outline,parent:I,hinge:v.hinge,angle:90,step:D?x:p,layer:2})};return H("lidTop",!0),H("lidBot",!1),d.pieces.push({id:"box",label:"Box",root:`w${S}`,poseStep:k,pose:{axis:[1,0,0],pivot:[P+a/2,0,0],angle:-90,translate:[0,0,0]}}),d.notes.push(`${r} sides of ${L(a)} mm, inside ${L(s)} mm across flats, ${L(o)} mm high. Tuck ${L(u)} mm.`),d.finish(`${r}-sided prism box ${L(s)}\xD7${L(o)} mm`,"prism",{...t},n,{front:`w${S}`,caption:`${r} sides \xB7 ${L(s)} mm across \xB7 ${L(o)} mm high`})}};var qt=[Tr,Rr,Br,Vr,_r,Lr,Ir];function ms(t){let n=qt.find(e=>e.id===t);if(!n)throw new Error(`Unknown template "${t}". Available: ${qt.map(e=>e.id).join(", ")}.`);return n}var et=class extends Error{constructor(e){super(e.join(" "));this.errors=e}errors};function Mn(t,n={}){let e=ms(t),{values:r,errors:s}=Mr(e,n);if(s.length)throw new et(s);let o={name:"board",thickness:Number(r.thickness),finish:r.finish};return e.build(r,o)}var Or={fold:()=>1,pose:()=>0},An={fold:()=>1,pose:()=>1};function Pn(t){let n=new Map(t.panels.map(o=>[o.id,o])),e=[],r=new Set,s=(o,i)=>{if(!r.has(o.id)){if(i.has(o.id))throw new Error(`Fold tree has a cycle at panel "${o.id}"`);if(i.add(o.id),o.parent){let a=n.get(o.parent);if(!a)throw new Error(`Panel "${o.id}" folds from unknown panel "${o.parent}"`);s(a,i)}r.add(o.id),e.push(o)}};for(let o of t.panels)s(o,new Set);return e}function gs(t,n){if(!t.hinge||!n)return Te;let{a:e,b:r}=t.hinge,s=xs(t.outline),o=ie(q(r,e),q(s,e)),i=-Math.sign(o)*n*Math.PI/180;return Le($e(e),[r[0]-e[0],r[1]-e[1],0],i)}function xs(t){let n=0,e=0;for(let r of t)n+=r[0],e+=r[1];return[n/t.length,e/t.length]}function bs(t,n){let e=t.pose;if(!e||n<=0)return Te;let r=e.translate;if(e.approach){let a=[r[0]+e.approach[0],r[1]+e.approach[1],r[2]+e.approach[2]];if(n<.6){let h=zr(n/.6),d=Le(e.pivot,e.axis,h*e.angle*Math.PI/180),m=(e.lift??0)*Math.sin(Math.PI*h);return Re(Tt([a[0]*h,a[1]*h,a[2]*h-m]),d)}let l=zr((n-.6)/(1-.6)),u=Le(e.pivot,e.axis,e.angle*Math.PI/180);return Re(Tt([a[0]+(r[0]-a[0])*l,a[1]+(r[1]-a[1])*l,a[2]+(r[2]-a[2])*l]),u)}let s=Le(e.pivot,e.axis,n*e.angle*Math.PI/180),o=(e.lift??0)*Math.sin(Math.PI*n);return Re(Tt([r[0]*n,r[1]*n,r[2]*n-o]),s)}var zr=t=>t*t*(3-2*t);function Tn(t,n=An){let e=new Map;for(let o of Pn(t)){if(!o.parent){e.set(o.id,Te);continue}let i=e.get(o.parent),a=(o.angle??0)*Nr(n.fold(o));e.set(o.id,Re(i,gs(o,a)))}let r=new Map(t.pieces.map(o=>[o.id,o])),s=new Map;for(let o of t.panels){let i=r.get(o.piece),a=i?bs(i,Nr(n.pose(i))):Te;s.set(o.id,Re(a,e.get(o.id)))}return s}function Fr(t){return Qn(t,[0,0,1])}var Nr=t=>t<0?0:t>1?1:t;var Rn=.001;function ys(t,n){let e=q(t.b,t.a),r=Pe(e,e);if(r<1e-12)return null;let s=Math.sqrt(r),o=Math.abs(ie(e,q(n.a,t.a)))/s,i=Math.abs(ie(e,q(n.b,t.a)))/s;if(o>Rn||i>Rn)return null;let a=Pe(q(n.a,t.a),e)/r,l=Pe(q(n.b,t.a),e)/r;a>l&&([a,l]=[l,a]);let u=Math.max(0,a),h=Math.min(1,l);return h-u>Rn/s?[u,h]:null}function Cr(t,n){let e=[[0,1]];for(let s of n){let o=ys(t,s);if(!o)continue;let i=[];for(let[a,l]of e){if(o[1]<=a||o[0]>=l){i.push([a,l]);continue}o[0]>a&&i.push([a,o[0]]),o[1]<l&&i.push([o[1],l])}if(e=i,!e.length)break}let r=q(t.b,t.a);return e.filter(([s,o])=>(o-s)*Math.hypot(r[0],r[1])>.01).map(([s,o])=>({a:ee(t.a,Q(r,s)),b:ee(t.a,Q(r,o))}))}function Ie(t){let n=[];for(let e of t.panels)if(!(!e.hinge||!e.parent))for(let r of e.hinge.segments??[e.hinge])n.push({a:r.a,b:r.b,panel:e.id,angle:e.angle??0});for(let e of t.links??[])n.push({a:e.a,b:e.b,panel:e.panel,angle:e.angle});return n}function Ne(t,n){let e=t.panels.filter(i=>!n||i.piece===n),r=new Set(e.map(i=>i.id)),s=Ie(t).filter(i=>r.has(i.panel)),o=[];for(let i of e)for(let a of[i.outline,...i.holes??[]])for(let l=0;l<a.length;l++){let u={a:a[l],b:a[(l+1)%a.length]};for(let h of Cr(u,s))o.push(...Cr(h,o))}return o}var Hr=t=>`${t[0].toFixed(2)},${t[1].toFixed(2)}`;function Dr(t){let n=new Set(t.map((s,o)=>o)),e=new Map;t.forEach((s,o)=>{for(let i of[s.a,s.b]){let a=Hr(i);e.has(a)||e.set(a,[]),e.get(a).push(o)}});let r=[];for(;n.size;){let s=n.values().next().value;n.delete(s);let o=[t[s].a,t[s].b];for(let i of[1,-1])for(;;){let a=i===1?o[o.length-1]:o[0],l=(e.get(Hr(a))??[]).find(d=>n.has(d));if(l===void 0)break;n.delete(l);let u=t[l],h=ae(u.a,a)<.02?u.b:u.a;i===1?o.push(h):o.unshift(h)}r.push(o)}return r}function tt(t){return t.reduce((n,e)=>n+ae(e.a,e.b),0)}var rt={A4:[210,297],A3:[297,420],A2:[420,594],letter:[215.9,279.4],tabloid:[279.4,431.8],"cricut-12x12":[304.8,304.8],"cricut-12x24":[304.8,609.6],"silhouette-12x12":[304.8,304.8]};function jr(t){let n=Math.abs(t[0])<.9?[1,0,0]:[0,1,0],e=pt(le(t,n));return[e,le(t,e)]}function Ut(t,n,e,r){return t.map(s=>{let o=oe(s,n);return[se(o,e),se(o,r)]})}function Yr(t,n,e){let r=oe(e,n),s=se(r,r);if(s<1e-12)return Se(t,n);let o=Math.max(0,Math.min(1,se(oe(t,n),r)/s));return Se(t,Jn(n,Kn(r,o)))}function qr(t,n,e,r,s){let o=oe(n,t),i=oe(r,e),a=oe(s,e),l=le(o,a),u=se(i,l);if(Math.abs(u)<1e-9)return!1;let h=1/u,d=oe(t,e),m=h*se(d,l);if(m<1e-6||m>1-1e-6)return!1;let g=le(d,i),p=h*se(o,g);if(p<1e-6||m+p>1-1e-6)return!1;let f=h*se(a,g);return f>1e-6&&f<1-1e-6}function ws(t,n){for(let e=0;e<3;e++)if(qr(t[e],t[(e+1)%3],n[0],n[1],n[2]))return!0;for(let e=0;e<3;e++)if(qr(n[e],n[(e+1)%3],t[0],t[1],t[2]))return!0;return!1}function vs(t){if(!t.hinge)return 1/0;let{a:n,b:e}=t.hinge,r=ue(q(e,n));return Math.max(...t.outline.map(s=>Math.abs(ie(r,q(s,n)))))}function ks(t){let n=1/0;for(let e=0;e<t.length;e++){let r=t[e],s=t[(e+1)%t.length];if(ae(r,s)<1)continue;let o=ue(q(s,r)),i=Math.max(...t.map(a=>Math.abs(ie(o,q(a,r)))));n=Math.min(n,i)}return n}function Xt(t,n={}){let e=n.tolerance??Math.max(.3,t.material.thickness*.75),r=[],s=[],o=c=>r.push(c),i=(c,v,y)=>{let E=r.slice(v).filter(M=>M.severity==="error").length;s.push({name:c,passed:E===0,detail:E?`${E} problem${E>1?"s":""}`:y()})},a=new Map(t.panels.map(c=>[c.id,c])),l=c=>a.get(c)?.label??c,u=t.material.thickness,h=r.length,d=new Set;for(let c of t.panels)d.has(c.id)&&o({severity:"error",code:"DUPLICATE_ID",message:`Two panels are called "${c.id}".`,panels:[c.id]}),d.add(c.id),c.outline.length<3||he(c.outline)<1?o({severity:"error",code:"PANEL_DEGENERATE",message:`${c.label} has no area.`,panels:[c.id]}):jt(c.outline)||o({severity:"error",code:"PANEL_SELF_INTERSECTS",message:`${c.label}'s outline crosses itself.`,panels:[c.id],fix:"List the outline points in order around the panel."}),c.parent&&!c.hinge&&o({severity:"error",code:"HINGE_MISSING",message:`${c.label} folds from ${l(c.parent)} but has no fold line.`,panels:[c.id]}),c.angle!==void 0&&Math.abs(c.angle)>180&&o({severity:"error",code:"ANGLE_RANGE",message:`${c.label} folds by ${c.angle}\xB0; a fold is between -180\xB0 and 180\xB0.`,panels:[c.id]}),c.parent&&a.get(c.parent)&&a.get(c.parent).piece!==c.piece&&o({severity:"error",code:"PIECE_MISMATCH",message:`${c.label} folds from a panel of another piece.`,panels:[c.id,c.parent]});for(let c of t.pieces){let v=t.panels.filter(y=>y.piece===c.id&&!y.parent);v.length!==1?o({severity:"error",code:"PIECE_ROOTS",message:`Piece "${c.label}" has ${v.length} panels that fold from nothing; it needs exactly one (its root). Separate parts of the same board must be joined by a fold.`,panels:v.map(y=>y.id)}):v[0].id!==c.root&&o({severity:"warning",code:"PIECE_ROOT_NAME",message:`Piece "${c.label}" says its root is "${c.root}" but the panel without a parent is "${v[0].id}".`})}for(let c of t.panels)t.pieces.some(v=>v.id===c.piece)||o({severity:"error",code:"UNKNOWN_PIECE",message:`${c.label} belongs to unknown piece "${c.piece}".`,panels:[c.id]});try{Pn(t)}catch(c){o({severity:"error",code:"FOLD_TREE",message:c.message})}if(i("Pattern structure",h,()=>`${t.panels.length} panels in ${t.pieces.length} piece${t.pieces.length>1?"s":""}`),r.some(c=>c.severity==="error"))return W();h=r.length;for(let c of t.panels){if(!c.hinge||!c.parent)continue;let v=a.get(c.parent),{a:y,b:E}=c.hinge;ae(y,E)<1&&o({severity:"error",code:"HINGE_SHORT",message:`The fold between ${c.label} and ${v.label} is shorter than 1 mm.`,panels:[c.id]}),Ze(c.outline,y,E,.01)||o({severity:"error",code:"HINGE_NOT_ON_PANEL",message:`The fold line of ${c.label} is not along one of its edges.`,panels:[c.id],fix:"Make the hinge segment one edge of the panel outline."}),Ze(v.outline,y,E,.01)||o({severity:"error",code:"HINGE_NOT_ON_PARENT",message:`${c.label} folds along a line that is not an edge of ${v.label}.`,panels:[c.id,v.id],fix:"The two panels must touch along the fold line."})}i("Fold lines on panel edges",h,()=>`${t.panels.filter(c=>c.parent).length} folds`),h=r.length;let m=t.panels.map(c=>ge(c.outline));for(let c=0;c<t.panels.length;c++)for(let v=c+1;v<t.panels.length;v++){let y=m[c],E=m[v];if(y.maxX<=E.minX||E.maxX<=y.minX||y.maxY<=E.minY||E.maxY<=y.minY)continue;let M=Et(t.panels[c].outline,t.panels[v].outline);M>.5&&o({severity:"error",code:"FLAT_OVERLAP",message:`${t.panels[c].label} and ${t.panels[v].label} overlap by ${M.toFixed(1)} mm\xB2 on the flat sheet, so they cannot be cut from one board.`,panels:[t.panels[c].id,t.panels[v].id],value:M,fix:"Shrink or taper one of them, or move the flap to another edge."})}i("No overlap on the flat sheet",h,()=>"every panel has its own board");let g=t.panels.flatMap(c=>c.outline),p=ge(g),f=p.w,x=p.h;if(n.sheet){let c=Array.isArray(n.sheet)?n.sheet:rt[n.sheet];if(!c)o({severity:"warning",code:"UNKNOWN_SHEET",message:`Unknown sheet "${n.sheet}". Known: ${Object.keys(rt).join(", ")}.`});else{h=r.length;let v=5,y=(E,M)=>E+2*v<=c[0]&&M+2*v<=c[1]||E+2*v<=c[1]&&M+2*v<=c[0];if(!y(f,x)){let E=t.pieces.every(M=>{let T=ge(t.panels.filter(R=>R.piece===M.id).flatMap(R=>R.outline));return y(T.w,T.h)});o({severity:E&&t.pieces.length>1?"warning":"error",code:"SHEET_TOO_SMALL",message:`The layout is ${f.toFixed(0)} \xD7 ${x.toFixed(0)} mm and does not fit on ${Array.isArray(n.sheet)?"the sheet":n.sheet} (${c[0]} \xD7 ${c[1]} mm) with a 5 mm margin.`+(E&&t.pieces.length>1?" Each piece fits on its own sheet.":""),value:Math.max(f,x),fix:E&&t.pieces.length>1?"Cut each piece on its own sheet.":"Use a bigger sheet or make the box smaller."})}i(`Fits the ${Array.isArray(n.sheet)?"sheet":n.sheet} sheet`,h,()=>`${f.toFixed(0)} \xD7 ${x.toFixed(0)} mm`)}}for(let c of t.panels){let v=vs(c);c.role==="glue"&&v<8&&o({severity:"warning",code:"GLUE_FLAP_NARROW",message:`${c.label} is only ${v.toFixed(1)} mm wide; glue flaps under 8 mm tend to peel.`,panels:[c.id],value:v}),c.role==="tuck"&&v<7&&o({severity:"warning",code:"TUCK_SHORT",message:`${c.label} is only ${v.toFixed(1)} mm deep and may not hold the lid shut.`,panels:[c.id],value:v});let y=ks(c.outline);y<Math.max(3,4*u)&&o({severity:"warning",code:"FEATURE_TOO_SMALL",message:`${c.label} is only ${y.toFixed(1)} mm across, too thin to cut and fold cleanly in ${u} mm board.`,panels:[c.id],value:y})}let w,k;try{w=Tn(t,An),k=Tn(t,Or)}catch(c){return o({severity:"error",code:"FOLD_FAILED",message:c.message}),W()}let S=(c,v)=>{let y=c.outline.map(F=>we(v,$e(F))),E=Fr(v),M=$t(c.outline),T=[];for(let F=0;F<M.length;F+=3)T.push([y[M[F]],y[M[F+1]],y[M[F+2]]]);let R=[1/0,1/0,1/0],B=[-1/0,-1/0,-1/0];for(let F of y)for(let z=0;z<3;z++)R[z]=Math.min(R[z],F[z]),B[z]=Math.max(B[z],F[z]);return{panel:c,pts:y,normal:E,tris:T,min:R,max:B}},b=new Map(t.panels.map(c=>[c.id,S(c,w.get(c.id))])),P=new Map(t.panels.map(c=>[c.id,S(c,k.get(c.id))])),V=(c,v,y,E=w)=>[we(E.get(c),$e(v)),we(E.get(c),$e(y))];h=r.length;for(let c of t.seams){if(!a.has(c.a.panel)||!a.has(c.b.panel)){o({severity:"error",code:"SEAM_UNKNOWN_PANEL",message:`Seam "${c.label}" refers to an unknown panel.`});continue}let[v,y]=V(c.a.panel,c.a.a,c.a.b),[E,M]=V(c.b.panel,c.b.a,c.b.b),T=Math.min(Math.max(Se(v,E),Se(y,M)),Math.max(Se(v,M),Se(y,E)));T>e&&o({severity:"error",code:"SEAM_GAP",message:`${c.label}: ${l(c.a.panel)} and ${l(c.b.panel)} miss each other by ${T.toFixed(1)} mm once folded.`,panels:[c.a.panel,c.b.panel],value:T,fix:"Check panel widths and fold angles: around a tube the fold angles must add up to 360\xB0."})}i("Edges meet once folded",h,()=>`${t.seams.length} seam${t.seams.length===1?"":"s"} closed`),h=r.length;let H=0,I=new Set;for(let c of t.glue){I.add(`${c.flap}|${c.target}`),I.add(`${c.target}|${c.flap}`);let v=b.get(c.flap),y=b.get(c.target);if(!v||!y){o({severity:"error",code:"GLUE_UNKNOWN_PANEL",message:`A glue joint refers to an unknown panel (${c.flap} \u2192 ${c.target}).`});continue}let E=Ce(le(v.normal,y.normal)),M=Math.max(...v.pts.map(Y=>Math.abs(se(oe(Y,y.pts[0]),y.normal))));if(E>.02||M>e){o({severity:"error",code:"GLUE_NOT_FLAT",message:`${v.panel.label} does not lie flat against ${y.panel.label} once folded (${M.toFixed(1)} mm off).`,panels:[c.flap,c.target],value:M,fix:"Check which panel the flap is glued to and the fold angles on the way."});continue}let[T,R]=jr(y.normal),B=Ut(v.pts,y.pts[0],T,R),F=Ut(y.pts,y.pts[0],T,R),z=St(B,F),_=he(B),N=_-z;H+=N,z>Math.max(1,_*.03)&&o({severity:"error",code:"GLUE_OVERHANG",message:`${(100*z/_).toFixed(0)}% of ${v.panel.label} sticks out past ${y.panel.label}.`,panels:[c.flap,c.target],value:z,fix:"Make the flap narrower or shorter, or taper its ends."})}i("Glue flaps land on their panel",h,()=>`${t.glue.length} joint${t.glue.length===1?"":"s"}, ${(H/100).toFixed(1)} cm\xB2 of glue`),h=r.length;let D=t.panels.filter(c=>c.role==="wall");for(let c of t.panels.filter(v=>v.role==="lid")){let v=b.get(c.id);for(let y=0;y<c.outline.length;y++){let E=c.outline[y],M=c.outline[(y+1)%c.outline.length];if(c.hinge&&wt(E,c.hinge.a,c.hinge.b)<.01&&wt(M,c.hinge.a,c.hinge.b)<.01)continue;let[T,R]=V(c.id,E,M),B=1/0;for(let F of D.filter(z=>z.piece===c.piece)){let z=b.get(F.id).pts;for(let _=0;_<z.length;_++){let N=z[_],Y=z[(_+1)%z.length];B=Math.min(B,Math.max(Yr(T,N,Y),Yr(R,N,Y)))}}B>e&&o({severity:"error",code:"LID_GAP",message:`An edge of ${c.label} is ${B.toFixed(1)} mm away from the top of the walls once closed.`,panels:[c.id],value:B,fix:"The lid must have the same size and shape as the opening of the walls."})}}i("Lids fit the opening",h,()=>`${t.panels.filter(c=>c.role==="lid").length} lids checked`),h=r.length;let Z=Math.min(.2,u*.5),X=new Map,$=c=>{if(!X.has(c.panel.id)){let v=kt(c.panel.outline,Z),y=w.get(c.panel.id),E=v.map(R=>we(y,$e(R))),M=v.length>=3?$t(v):[],T=[];for(let R=0;R<M.length;R+=3)T.push([E[M[R]],E[M[R+1]],E[M[R+2]]]);X.set(c.panel.id,T)}return X.get(c.panel.id)},U=0,j=[...b.values()];for(let c=0;c<j.length;c++)for(let v=c+1;v<j.length;v++){let y=j[c],E=j[v];if(y.panel.parent===E.panel.id||E.panel.parent===y.panel.id)continue;let M=!1;for(let B=0;B<3;B++)(y.max[B]<E.min[B]-.01||E.max[B]<y.min[B]-.01)&&(M=!0);if(M)continue;if(Ce(le(y.normal,E.normal))<.001){if(Math.abs(se(oe(E.pts[0],y.pts[0]),y.normal))>.05)continue;let[F,z]=jr(y.normal),_=Et(Ut(y.pts,y.pts[0],F,z),Ut(E.pts,y.pts[0],F,z));if(_<1||I.has(`${y.panel.id}|${E.panel.id}`))continue;(y.panel.layer??0)===(E.panel.layer??0)?o({severity:"error",code:"OVERLAP_SAME_LAYER",message:`${y.panel.label} and ${E.panel.label} end up in the same place (${_.toFixed(0)} mm\xB2 overlap) without one going under the other.`,panels:[y.panel.id,E.panel.id],value:_,fix:"Make them shorter so they do not overlap, or give one a higher layer so it tucks under the other."}):U++;continue}let R=!1;for(let B of $(y)){for(let F of $(E))if(ws(B,F)){R=!0;break}if(R)break}R&&o({severity:"error",code:"COLLISION",message:`${y.panel.label} goes through ${E.panel.label} once folded.`,panels:[y.panel.id,E.panel.id],fix:Es(y.panel,E.panel)})}i("Nothing goes through anything",h,()=>`${U} stacked pair${U===1?"":"s"} in the right order`),h=r.length;let G=[];for(let c of t.pieces){let v=[...P.values()].filter(_=>_.panel.piece===c.id),y=v.filter(_=>Ur.has(_.panel.role)),E=y.length?y:v,M=[1/0,1/0,1/0],T=[-1/0,-1/0,-1/0];for(let _ of E)for(let N=0;N<3;N++)M[N]=Math.min(M[N],_.min[N]),T[N]=Math.max(T[N],_.max[N]);for(let _ of v){if(Ur.has(_.panel.role))continue;let N=0;for(let Y of _.pts)for(let C=0;C<3;C++)N=Math.max(N,M[C]-Y[C],Y[C]-T[C]);if(N>e){let Y=_.panel.role==="tuck"?"TUCK_TOO_LONG":_.panel.role==="glue"?"GLUE_FLAP_TOO_BIG":"FLAP_STICKS_OUT";o({severity:"error",code:Y,message:`${_.panel.label} sticks ${N.toFixed(1)} mm out of the box once folded.`,panels:[_.panel.id],value:N,fix:`Make it at least ${Math.ceil(N+1)} mm shorter.`})}}let R=[0,1,2].map(_=>T[_]-M[_]),B=0;for(let _=0;_<3;_++)for(let N of[M[_],T[_]]){let Y=E.filter(ye=>ye.pts.every(Ae=>Math.abs(Ae[_]-N)<.05));if(!Y.length)continue;let C=[0,1,2].filter(ye=>ye!==_),fe=Y.map(ye=>ye.pts.map(Ae=>[Ae[C[0]],Ae[C[1]]])),Ee=R[C[0]]*R[C[1]];Ee>0&&kr(fe)>=Ee*.97&&B++}let F=_=>_.map(N=>Math.round(N*10)/10);G.push({piece:c.id,label:c.label,size:F(R),outside:F(R.map(_=>_+u)),inside:F(R.map(_=>_-u)),facesClosed:B});let z=t.expect?.[c.id];if(z?.bbox){let _=[...R].sort((C,fe)=>C-fe),N=[...z.bbox].sort((C,fe)=>C-fe),Y=Math.max(..._.map((C,fe)=>Math.abs(C-N[fe])));Y>Math.max(e,.005*N[2])&&o({severity:"error",code:"SIZE_MISMATCH",message:`${c.label} folds to ${_.map(C=>C.toFixed(1)).join(" \xD7 ")} mm instead of ${N.map(C=>C.toFixed(1)).join(" \xD7 ")} mm.`,value:Y})}z?.faces!==void 0&&B<z.faces&&o({severity:"error",code:"NOT_CLOSED",message:`${c.label} has ${B} closed side${B===1?"":"s"} out of the ${z.faces} it should have: there is a gap.`,value:B,fix:"A lid or wall is smaller than the side it should cover."})}return i("Folded size and closed sides",h,()=>G.map(c=>`${c.label} ${c.inside.join(" \xD7 ")} mm inside`+(t.expect?.[c.piece]?.faces!==void 0?`, ${c.facesClosed} closed sides`:"")).join("; ")),W();function W(){let c=Ne(t),v=r.filter(R=>R.severity==="error").length,y=r.filter(R=>R.severity==="warning").length,E=v===0,M=t.panels.flatMap(R=>R.outline),T=M.length?ge(M):{w:0,h:0};return{ok:E,summary:E?`Folds correctly: ${s.length} checks passed${y?`, ${y} warning${y>1?"s":""}`:""}.`:`${v} problem${v>1?"s":""} found${y?` and ${y} warning${y>1?"s":""}`:""}. Fix them and check again.`,checks:s,issues:r,measurements:{sheet:{width:nt(T.w),height:nt(T.h)},boardArea:nt(t.panels.reduce((R,B)=>R+he(B.outline),0)),cutLength:nt(tt(c)),creaseLength:nt(tt(Ie(t))),glueArea:nt(ne()),panels:t.panels.length,pieces:J()}}}function ne(){try{return H}catch{return 0}}function J(){try{return G}catch{return[]}}}var nt=t=>Math.round(t*10)/10,Ur=new Set(["wall","base","lid","header"]);function Es(t,n){let e=[t.role,n.role];return e.includes("tuck")?"The tuck flap is probably too long for the box height: make it shorter.":e.includes("dust")?"Dust flaps are probably too deep or too wide: make them smaller or taper their ends.":e.includes("glue")?"Taper the glue flap ends so they clear the neighbouring flaps.":"Check the fold angles and panel sizes."}var Ss={print:{cut:"#111111",crease:"#2563eb",reverse:"#dc2626",width:.3,dash:"3 2",rdash:"5 1.5 1 1.5"},cricut:{cut:"#000000",crease:"#2563eb",reverse:"#2563eb",width:.25,dash:"",rdash:""},laser:{cut:"#ff0000",crease:"#0000ff",reverse:"#0000ff",width:.01,dash:"",rdash:""}},O=t=>(Math.round(t*1e3)/1e3).toString(),Mt=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Ye(t,n={}){let e=n.profile??"print",r=Ss[e],s=n.margin??10,o=t.panels.flatMap(b=>b.outline),i=ge(o),a=e==="print"?16:0,l=i.w+2*s,u=i.h+2*s+a,h=b=>b-i.minX+s,d=b=>i.maxY-b+s,m=b=>`${O(h(b[0]))},${O(d(b[1]))}`,g=b=>{let P=b.length>2&&Math.hypot(b[0][0]-b[b.length-1][0],b[0][1]-b[b.length-1][1])<.02;return(P?b.slice(0,-1):b).map((H,I)=>`${I?"L":"M"}${m(H)}`).join("")+(P?"Z":"")},p=[];if(p.push('<?xml version="1.0" encoding="UTF-8"?>'),p.push(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="${O(l)}mm" height="${O(u)}mm" viewBox="0 0 ${O(l)} ${O(u)}">`),p.push(`<title>${Mt(t.name)}</title>`),p.push(`<desc>Made with fold-engine. Units: millimetres. ${t.kind==="card"?"Card":"Board"} ${t.material.thickness} mm. Cut on the solid lines, fold on the dashed lines.</desc>`),e==="print"){p.push('<defs><pattern id="glue" width="2.5" height="2.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="2.5" stroke="#9ca3af" stroke-width="0.35"/></pattern></defs>'),p.push('<g id="glue-areas" inkscape:groupmode="layer" inkscape:label="Glue">');for(let b of t.panels.filter(P=>P.role==="glue"))p.push(`<path d="${g([...b.outline,b.outline[0]])}" fill="url(#glue)" stroke="none"/>`);p.push("</g>")}let f=t.pieces.map(b=>b.id);p.push(`<g id="cut" inkscape:groupmode="layer" inkscape:label="Cut" fill="none" stroke="${r.cut}" stroke-width="${r.width}" stroke-linejoin="round" stroke-linecap="round">`);for(let b of f)for(let P of Dr(Ne(t,b)))p.push(`<path d="${g(P)}"/>`);p.push("</g>");let x=Ie(t),w=t.kind==="card",k=w?x.filter(b=>b.angle<0):x.filter(b=>b.angle>=0),S=w?x.filter(b=>b.angle>=0):x.filter(b=>b.angle<0);p.push(`<g id="crease" inkscape:groupmode="layer" inkscape:label="${w?"Valley fold (score)":"Fold (score)"}" fill="none" stroke="${r.crease}" stroke-width="${r.width}"${r.dash?` stroke-dasharray="${r.dash}"`:""}>`);for(let b of k)p.push(`<path d="M${m(b.a)}L${m(b.b)}"/>`);if(p.push("</g>"),S.length){p.push(`<g id="crease-reverse" inkscape:groupmode="layer" inkscape:label="${w?"Mountain fold (score)":"Reverse fold"}" fill="none" stroke="${r.reverse}" stroke-width="${r.width}"${r.rdash?` stroke-dasharray="${r.rdash}"`:""}>`);for(let b of S)p.push(`<path d="M${m(b.a)}L${m(b.b)}"/>`);p.push("</g>")}if(w&&e==="print"){p.push('<g id="glue-marks" inkscape:groupmode="layer" inkscape:label="Glue tab positions" fill="none" stroke="#9ca3af" stroke-width="0.25" stroke-dasharray="1 1">');for(let P of t.marks??[])p.push(`<path d="${g([...P.outline,P.outline[0]])}"/>`);p.push("</g>"),p.push('<g id="labels" inkscape:groupmode="layer" inkscape:label="Labels" font-family="Helvetica, Arial, sans-serif" fill="#6b7280" text-anchor="middle">');for(let P of t.pieces.filter(V=>V.id!=="card")){let V=t.panels.filter(I=>I.piece===P.id).flatMap(I=>I.outline);if(!V.length)continue;let H=ge(V);p.push(`<text x="${O(h(H.minX+H.w/2))}" y="${O(d(H.minY)+4.5)}" font-size="2.8">${Mt(P.label)} \xB7 glue the tabs on the marks</text>`)}for(let P of t.panels.filter(V=>V.role==="glue")){let V=Dt(P.outline);p.push(`<text x="${O(h(V[0]))}" y="${O(d(V[1])+.8)}" font-size="2.2">glue</text>`)}let b=u-a+6;p.push(`<text x="${O(s)}" y="${O(b)}" font-size="3.2" text-anchor="start" fill="#111111">${Mt(t.name)}</text>`),p.push('<g font-size="2.6" text-anchor="start">'),p.push(`<line x1="${O(s)}" y1="${O(b+5)}" x2="${O(s+8)}" y2="${O(b+5)}" stroke="${r.cut}" stroke-width="0.3"/><text x="${O(s+10)}" y="${O(b+5.9)}">cut</text>`),p.push(`<line x1="${O(s+20)}" y1="${O(b+5)}" x2="${O(s+28)}" y2="${O(b+5)}" stroke="${r.crease}" stroke-width="0.3" stroke-dasharray="${r.dash}"/><text x="${O(s+30)}" y="${O(b+5.9)}">valley fold</text>`),p.push(`<line x1="${O(s+52)}" y1="${O(b+5)}" x2="${O(s+60)}" y2="${O(b+5)}" stroke="${r.reverse}" stroke-width="0.3" stroke-dasharray="${r.rdash}"/><text x="${O(s+62)}" y="${O(b+5.9)}">mountain fold (seen from the printed side)</text>`),p.push(`<text x="${O(s+126)}" y="${O(b+5.9)}">${i.w.toFixed(0)} \xD7 ${i.h.toFixed(0)} mm \xB7 ${t.material.thickness} mm card</text>`),p.push("</g></g>")}if(e==="print"&&!w){p.push('<g id="labels" inkscape:groupmode="layer" inkscape:label="Labels" font-family="Helvetica, Arial, sans-serif" fill="#6b7280" text-anchor="middle">');for(let P of t.panels){let V=he(P.outline);if(V<250)continue;let H=Dt(P.outline),I=Math.max(2,Math.min(4,Math.sqrt(V)/9)),D=P.role==="glue"?"glue":P.label;p.push(`<text x="${O(h(H[0]))}" y="${O(d(H[1])+I*.35)}" font-size="${O(I)}">${Mt(D)}</text>`)}let b=u-a+6;p.push(`<text x="${O(s)}" y="${O(b)}" font-size="3.2" text-anchor="start" fill="#111111">${Mt(t.name)}</text>`),p.push('<g font-size="2.6" text-anchor="start">'),p.push(`<line x1="${O(s)}" y1="${O(b+5)}" x2="${O(s+8)}" y2="${O(b+5)}" stroke="${r.cut}" stroke-width="0.3"/><text x="${O(s+10)}" y="${O(b+5.9)}">cut</text>`),p.push(`<line x1="${O(s+22)}" y1="${O(b+5)}" x2="${O(s+30)}" y2="${O(b+5)}" stroke="${r.crease}" stroke-width="0.3" stroke-dasharray="${r.dash}"/><text x="${O(s+32)}" y="${O(b+5.9)}">fold away from you (printed side up)</text>`),p.push(`<rect x="${O(s+92)}" y="${O(b+3.5)}" width="8" height="3" fill="url(#glue)"/><text x="${O(s+102)}" y="${O(b+5.9)}">glue</text>`),p.push(`<text x="${O(s+116)}" y="${O(b+5.9)}">${i.w.toFixed(0)} \xD7 ${i.h.toFixed(0)} mm \xB7 board ${t.material.thickness} mm</text>`),p.push("</g></g>")}return p.push("</svg>"),p.join(`
`)}function qe(t){let n=[],e=(s,o)=>n.push(s,typeof o=="number"?(Math.round(o*1e4)/1e4).toString():o);e(0,"SECTION"),e(2,"HEADER"),e(9,"$ACADVER"),e(1,"AC1009"),e(9,"$INSUNITS"),e(70,4),e(0,"ENDSEC"),e(0,"SECTION"),e(2,"TABLES"),e(0,"TABLE"),e(2,"LAYER"),e(70,3);for(let[s,o]of[["CUT",1],["CREASE",5],["REVERSE_CREASE",3]])e(0,"LAYER"),e(2,s),e(70,0),e(62,o),e(6,"CONTINUOUS");e(0,"ENDTAB"),e(0,"ENDSEC"),e(0,"SECTION"),e(2,"ENTITIES");let r=(s,o,i)=>{e(0,"LINE"),e(8,s),e(10,o[0]),e(20,o[1]),e(30,0),e(11,i[0]),e(21,i[1]),e(31,0)};for(let s of Ne(t))r("CUT",s.a,s.b);for(let s of Ie(t))r(s.angle<0?"REVERSE_CREASE":"CREASE",s.a,s.b);return e(0,"ENDSEC"),e(0,"EOF"),n.join(`
`)+`
`}import{readFileSync as Xr,existsSync as Gr}from"node:fs";import{fileURLToPath as $s}from"node:url";import{dirname as Ms,join as ot}from"node:path";var st=Ms($s(import.meta.url)),As="0.188.0";function Bn(t,n="viewer"){if(t)return Wr(t);for(let e of[ot(st,`${n}.js`),ot(st,`../${n}.js`),ot(st,`../../dist/${n}.js`)])if(Gr(e))return`<script>${Xr(e,"utf8").replace(/<\/script/gi,"<\\/script")}</script>`;for(let e of[ot(st,`${n}.esm.js`),ot(st,`../server/${n}.esm.js`),ot(st,`../../server/${n}.esm.js`)])if(Gr(e))return Wr(Xr(e,"utf8"));throw new Error("The 3D viewer is missing. Run `npm run build` first.")}function Wr(t){let n=`https://cdn.jsdelivr.net/npm/three@${As}`,e={imports:{three:`${n}/build/three.module.js`,"three/examples/jsm/":`${n}/examples/jsm/`}};return`<script type="importmap">${JSON.stringify(e)}</script>
<script type="module">${t.replace(/<\/script/gi,"<\\/script")}</script>`}var Me=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),Vn=t=>JSON.stringify(t).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029");function it(t){return t.replace(/×/g,"x").toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g,"").trim().replace(/[\s_]+/g,"-").replace(/-+/g,"-").slice(0,60)||"pattern"}function _n(t,n,e={}){let r=n.measurements.pieces[0],o=[t.view?.caption??(r?`Inside ${r.inside.map(a=>Math.round(a)).join(" \xD7 ")} mm`:""),`${t.material.thickness} mm ${t.material.finish} board`,`${t.panels.length} panels`,t.pieces.length>1?`${t.pieces.length} pieces`:""].filter(Boolean).join("  \xB7  "),i={pattern:t,report:n,svg:Ye(t,{profile:"print"}),dxf:qe(t),slug:it(t.name)};return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${Me(t.name)}</title>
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
@media (max-width: 700px) { header { left: 20px; top: 20px; max-width: 70vw; } h1 { font-size: 22px; } .top-right { right: 16px; top: 18px; } .hint { display: none; } .sub { white-space: normal; } }
</style>
</head>
<body>
<div id="stage"></div>
<header>
  <div class="eyebrow">Fold engine \xB7 ${Me(t.template??"custom pattern")}</div>
  <h1>${Me(t.name)}</h1>
  <div class="sub">${Me(o)}</div>
</header>
<div class="top-right">
  <button id="badge" class="pill"><span class="dot"></span><span id="badge-text"></span></button>
  <button id="dieline-btn" class="pill">Dieline</button>
</div>
<div id="checks-pop"><ul id="checks"></ul></div>
<div class="dock">
  <button id="play" aria-label="Play"><svg class="i-play" viewBox="0 0 16 16"><path d="M4 2.5v11l9.5-5.5z" fill="currentColor"/></svg><svg class="i-pause" viewBox="0 0 16 16"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor"/></svg></button>
  <div><div class="meta"><span id="step-count"></span><span id="step-label"></span></div><div class="track"><div id="ticks"></div><input id="scrub" type="range" min="0" step="0.001" value="0"></div></div>
  <div class="seg"><button id="to-flat">Flat</button><button id="to-folded">Folded</button></div>
</div>
<div class="hint">Drag to orbit \xB7 scroll to zoom \xB7 space to play</div>
<aside id="dieline">
  <div class="dl-head"><div><h2>Dieline</h2><p>${Me(`${n.measurements.sheet.width} \xD7 ${n.measurements.sheet.height} mm \xB7 cut ${Math.round(n.measurements.cutLength)} mm \xB7 fold ${Math.round(n.measurements.creaseLength)} mm`)}</p></div><button id="dieline-close" aria-label="Close">\u2715</button></div>
  <div id="dieline-art"></div>
  <div class="dl-foot"><button id="dl-svg" class="primary">Download SVG</button><button id="dl-dxf">Download DXF</button></div>
</aside>
<script>window.__FOLD__ = ${Vn(i)};</script>
${Bn(e.viewerModule)}
</body>
</html>`}function In(t){if(!t||typeof t!="object")throw new Error("A pattern must be a JSON object.");if(!Array.isArray(t.panels)||!t.panels.length)throw new Error("A pattern needs a non-empty `panels` array.");let n={format:Je,name:String(t.name??"Custom pattern"),template:t.template,params:t.params,units:"mm",material:{name:t.material?.name??"board",thickness:Number(t.material?.thickness??.4),finish:t.material?.finish??"kraft"},panels:t.panels.map((e,r)=>{if(!Array.isArray(e.outline))throw new Error(`Panel ${e.id??r} needs an \`outline\` array of [x, y] points.`);return{role:"wall",piece:"main",label:e.id??`Panel ${r+1}`,...e}}),seams:t.seams??[],glue:t.glue??[],pieces:t.pieces??[],steps:t.steps??[],expect:t.expect,view:t.view};if(!n.pieces.length){let e=[...new Set(n.panels.map(r=>r.piece))];n.pieces=e.map(r=>({id:r,label:r,root:n.panels.find(s=>s.piece===r&&!s.parent)?.id??""}))}if(!n.steps.length){let e=Math.max(1,...n.panels.map(r=>r.step??1));n.steps=Array.from({length:e},(r,s)=>({n:s+1,label:`Step ${s+1}`})),n.panels.forEach(r=>{r.parent&&!r.step&&(r.step=1)})}return n}var co=Qt(zt(),1);var Qr=Qt(zt(),1),Wt=4,Ln=t=>Math.round(t*100)/100,A=(t,n)=>[Ln(t),Ln(n)];function eo(t,n,e,r){let s=Math.max(Wt,n*.06),o=s,i=n-s,a=i-o,l=n/2;if(e<=.5||a<4)return[];switch(t){case"gable":return[A(o,0),A(l,e),A(i,0)];case"arch":{let u=[A(o,0)],h=a/2;for(let d=1;d<20;d++){let m=Math.PI-Math.PI*d/20;u.push(A(l+h*Math.cos(m),e*Math.sin(m)))}return u.push(A(i,0)),u}case"tiers":{let u=e/3,h=a,d=a*.68,m=a*.36;return[A(l-h/2,0),A(l-h/2,u),A(l-d/2,u),A(l-d/2,2*u),A(l-m/2,2*u),A(l-m/2,3*u),A(l+m/2,3*u),A(l+m/2,2*u),A(l+d/2,2*u),A(l+d/2,u),A(l+h/2,u),A(l+h/2,0)]}case"spire":{let u=Math.max(5,a*.42),h=e*.42;return[A(l-u/2,0),A(l-u/2,h),A(l,e),A(l+u/2,h),A(l+u/2,0)]}case"crenels":{let u=e*.45,h=Math.max(3,Math.round(a/9)|1),d=a/h,m=[A(o,0)];for(let g=0;g<h;g++){let p=o+g*d,f=p+d,x=g%2===0;m.push(A(p,x?e:u),A(f,x?e:u))}return m.push(A(i,0)),m}case"sawtooth":{let u=Math.max(2,Math.round(a/14)),h=a/u,d=[A(o,0)];for(let m=0;m<u;m++){let g=o+m*h;d.push(A(g,e),A(g+h,e*.25))}return d.push(A(i,0)),d}case"custom":return(r??[]).map(u=>A(u[0],u[1]));default:return[]}}function to(t,n,e){if(t==="flat"||t==="custom")return 0;let r=e-3,s=t==="spire"?n*.9:t==="crenels"?Math.min(9,n*.25):t==="sawtooth"?n*.22:t==="tiers"?n*.45:n*.38;return Ln(Math.max(0,Math.min(r,s)))}function no(t,n,e,r){return[A(t,n),A(e,n),A(e,r),A(t,r)]}function Zr(t,n,e,r){let s=e-t,o=s/2,i=r-o;if(i<=n+.5)return no(t,n,e,r);let a=[A(t,n),A(e,n),A(e,i)];for(let l=1;l<10;l++){let u=Math.PI*l/10;a.push(A(t+o+o*Math.cos(u),i+o*Math.sin(u)))}return a.push(A(t,i)),a}function Ps(t,n,e,r=18){let s=[];for(let o=0;o<r;o++){let i=2*Math.PI*o/r;s.push(A(t+e*Math.cos(i),n+e*Math.sin(i)))}return s}function ro(t,n,e){let r=[],s=Math.max(3,t*.14),o=Math.max(3,n*.08),i=Math.max(3,n*.08),a=0;if(e.door){let u=Math.min(Math.max(6,t*.24),t-2*s),h=Math.min(n*.32,22);if(u>=4&&h>=6){let d=(t-u)/2;r.push(Zr(d,2,d+u,2+h)),a=2+h,i=a+Math.max(3,n*.06)}}let l=e.windows;if(l&&l.rows>0&&l.cols>0){let u=(t-2*s)/l.cols,h=(n-i-o)/l.rows,d=Math.min(u*.58,u-2.5),m=Math.min(h*.62,h-2.5);if(d>=2&&m>=2)for(let g=0;g<l.rows;g++)for(let p=0;p<l.cols;p++){let f=s+u*(p+.5),x=i+h*(g+.5);l.shape==="round"?r.push(Ps(f,x,Math.min(d,m)/2)):l.shape==="arched"?r.push(Zr(f-d/2,x-m/2,f+d/2,x+m/2)):r.push(no(f-d/2,x-m/2,f+d/2,x+m/2))}}return r}function Ts(t,n){let e=n[n.length-1],r=n.slice(0,-1).reverse().map(([s,o])=>A(-s,o));return[A(-t,0),A(t,0),...n.slice(0,-1),A(0,e[1]),...r]}function Gt(t,n,e,r,s,o,i=4){let a=[A(t+s/2,.5),A(t+s/2,e)],l=r-e;for(let h=0;h<i;h++){let d=e+l*.86*h/i,m=n*(1-.62*h/i);if(a.push(A(t+m,d)),h<i-1){let g=n*(1-.62*(h+1)/i);a.push(A(t+g*.42,e+l*.86*(h+1)/i))}}a.push(A(t,r));let u=a.slice(0,-1).reverse().map(([h,d])=>A(2*t-h,d));return[...a,...u]}function Jr(t,n){let e=[A(-t,0),A(t,0)];for(let r=0;r<=16;r++){let s=t-2*t*r/16;e.push(A(s,n*(.35+.65*Math.sin(Math.PI*r/16))))}return e}function Kr(t){let[n,...e]=t.map(i=>[i]),r=Qr.default.union(n,...e),s=[],o=-1;for(let i of r){let a=i[0].slice(0,-1),l=Math.abs(so(a));l>o&&(o=l,s=a)}return zn(s.map(([i,a])=>A(i,a)))}function oo(t,n,e,r){let s=n/2;switch(t){case"tree":{let o=Math.min(8,e*.1);return Kr([Jr(s,o),Gt(0,s*.96,o+e*.07,e,Math.max(5,n*.12),o)])}case"forest":{let o=Math.min(10,e*.13);return Kr([Jr(s,o),Gt(s*.58,s*.4,o+e*.04,e*.66,Math.max(4,n*.07),o,3),Gt(-s*.6,s*.38,o+e*.04,e*.76,Math.max(4,n*.07),o,3),Gt(0,s*.5,o+e*.05,e,Math.max(5,n*.08),o,4)])}case"mountains":return[A(-s,0),A(s,0),A(s,e*.3),A(s*.78,e*.5),A(s*.6,e*.42),A(s*.36,e*.7),A(s*.24,e*.64),A(0,e),A(-s*.16,e*.84),A(-s*.26,e*.88),A(-s*.46,e*.56),A(-s*.62,e*.64),A(-s*.82,e*.4),A(-s,e*.28)];case"heart":{let i=[];for(let h=0;h<72;h++){let d=2*Math.PI*h/72;i.push([16*Math.pow(Math.sin(d),3),13*Math.cos(d)-5*Math.cos(2*d)-2*Math.cos(3*d)-Math.cos(4*d)])}let a=-6.5,l=11.8,u=[];for(let h=0;h<72;h++){let d=i[h],m=i[(h+1)%72],g=d[1]>=a,p=m[1]>=a;if(g&&u.push(d),g!==p){let f=(a-d[1])/(m[1]-d[1]);u.push([d[0]+f*(m[0]-d[0]),a])}}return zn(u.map(([h,d])=>A(h*s/16,(d-a)*e/(l-a))))}case"house":{let o=s*.8,i=e*.56,a=d=>i+(e-i)*(1-Math.abs(d)/s),l=s*.42,u=s*.64,h=a(l)+(e-i)*.14;return[A(-o,0),A(o,0),A(o,i),A(s,i),A(u,a(u)),A(u,h),A(l,h),A(l,a(l)),A(0,e),A(-s,i),A(-o,i)]}case"castle":{let o=e*.74,i=s*.32,a=e*.46,l=s*.3,u=Math.min(5,e*.06),h=e*.8;return Ts(s,[A(s,o),A(s-i/3,o),A(s-i/3,o-u),A(s-2*i/3,o-u),A(s-2*i/3,o),A(s-i,o),A(s-i,a),A(l,a),A(l,h),A(0,e)])}case"custom":return zn((r??[]).map(o=>A(o[0],o[1])));default:return[A(-s,0),A(s,0),A(s,e),A(-s,e)]}}function so(t){let n=0;for(let e=0;e<t.length;e++){let r=t[e],s=t[(e+1)%t.length];n+=r[0]*s[1]-s[0]*r[1]}return n/2}function zn(t){return so(t)<0?[...t].reverse():t}var Oe=class extends Error{constructor(e){super(e.join(" "));this.errors=e}errors},po={width:150,depth:105,thickness:.3,color:"#f5f1e8"},On=["flat","gable","arch","tiers","spire","crenels","sawtooth","custom"],Fn=["tree","forest","mountains","heart","house","castle","rect","custom"],io={tree:"#5d8a5e",forest:"#3f6b4c",mountains:"#7189a8",heart:"#cf4a52",house:"#c98a5b",castle:"#a3a7ad",rect:"#e0be63",custom:"#8b7bb5"},Nn=1.5,pe=t=>typeof t=="number"&&Number.isFinite(t),be=t=>Math.round(t*100)/100;function uo(t){let n=[],e=t??{};if(typeof e!="object"||Array.isArray(e))throw new Oe(["A card must be a JSON object with `card` and `elements`."]);let r={...po,...e.card??{}};for(let o of["width","depth","thickness"])(!pe(r[o])||r[o]<=0)&&n.push(`card.${o} must be a positive number of mm (got ${JSON.stringify(r[o])}).`);pe(r.width)&&(r.width<60||r.width>600)&&n.push(`card.width = ${r.width} mm: use 60 to 600 mm.`),pe(r.depth)&&(r.depth<40||r.depth>400)&&n.push(`card.depth = ${r.depth} mm: use 40 to 400 mm.`),pe(r.thickness)&&r.thickness>1.2&&n.push(`card.thickness = ${r.thickness} mm is too thick to fold a pop-up; use 0.2 to 0.5 mm cardstock.`),(!Array.isArray(e.elements)||!e.elements.length)&&n.push("A card needs a non-empty `elements` array (steps and V-folds)."),Array.isArray(e.elements)&&e.elements.length>24&&n.push(`${e.elements.length} elements is too many for one card (24 at most).`);let s=[];if((Array.isArray(e.elements)?e.elements:[]).forEach((o,i)=>{let a=`elements[${i}]`;if(!o||typeof o!="object"){n.push(`${a} must be an object.`);return}if(o.type==="step"){for(let h of["x","width","depth","height"])pe(o[h])||n.push(`${a} (step) needs a number \`${h}\` in mm.`);for(let h of["width","depth","height"])pe(o[h])&&o[h]<=0&&n.push(`${a}.${h} must be positive.`);let l=o.roof??"flat";On.includes(l)||n.push(`${a}.roof must be one of ${On.join(", ")} (got "${l}").`),l==="custom"&&!ao(o.roofPoints)&&n.push(`${a}.roofPoints must be a list of [u, v] points for a custom roof.`),o.windows!==void 0&&(!pe(o.windows?.rows)||!pe(o.windows?.cols)||o.windows.rows<0||o.windows.cols<0||o.windows.rows>12||o.windows.cols>12)&&n.push(`${a}.windows must be {"rows": 0-12, "cols": 0-12}.`);let u={type:"step",x:o.x,width:o.width,depth:o.depth,height:o.height,roof:l,roofHeight:pe(o.roofHeight)&&o.roofHeight>0?o.roofHeight:l==="custom"?0:to(l,o.width,o.depth),...o.roofPoints?{roofPoints:o.roofPoints}:{},...o.windows?{windows:{rows:Math.round(o.windows.rows),cols:Math.round(o.windows.cols),shape:o.windows.shape??"square"}}:{},door:!!o.door,label:o.label?String(o.label):`Block ${s.filter(h=>h.type==="step").length+1}`,...o.color?{color:String(o.color)}:{}};s.push(u)}else if(o.type==="vfold"){for(let h of["at","width","height"])pe(o[h])||n.push(`${a} (vfold) needs a number \`${h}\` in mm.`);for(let h of["width","height"])pe(o[h])&&o[h]<=0&&n.push(`${a}.${h} must be positive.`);let l=o.shape??"rect";Fn.includes(l)||n.push(`${a}.shape must be one of ${Fn.join(", ")} (got "${l}").`),l==="custom"&&!ao(o.points)&&n.push(`${a}.points must be a list of [x, y] points for a custom shape.`),o.angle!==void 0&&!pe(o.angle)&&n.push(`${a}.angle must be a number of degrees.`);let u={type:"vfold",at:o.at,angle:pe(o.angle)?o.angle:45,width:o.width,height:o.height,shape:l,...o.points?{points:o.points}:{},tab:pe(o.tab)&&o.tab>0?o.tab:9,label:o.label?String(o.label):`${Rs(l)} ${s.filter(h=>h.type==="vfold").length+1}`,color:o.color?String(o.color):io[l]??io.custom};s.push(u)}else n.push(`${a}.type must be "step" (cut from the card, stands at 90\xB0) or "vfold" (glued piece, stands at 180\xB0); got ${JSON.stringify(o.type)}.`)}),n.length)throw new Oe(n);return{name:e.name?String(e.name):"Pop-up card",card:r,elements:s}}var Rs=t=>t.charAt(0).toUpperCase()+t.slice(1),ao=t=>Array.isArray(t)&&t.length>=3&&t.length<=400&&t.every(n=>Array.isArray(n)&&n.length===2&&pe(n[0])&&pe(n[1]));function Cn(t){let n=uo(t),e=n.card.width,r=n.card.depth,s=n.card.thickness,o=n.card.color,i=n.elements.map(($,U)=>({e:$,i:U})).filter($=>$.e.type==="step"),a=n.elements.map(($,U)=>({e:$,i:U})).filter($=>$.e.type==="vfold"),l=i.length?90:180,u=[],h=[],d=[],m={},g={},p={},f=[],x=l===90?"Floor page":"Right page",w=l===90?"Back page":"Left page",k=[...i].sort(($,U)=>$.e.x-U.e.x),S=[[0,-r],[e,-r],[e,0]];for(let{e:$}of[...k].reverse())S.push([$.x+$.width,0],[$.x+$.width,-$.depth],[$.x,-$.depth],[$.x,0]);S.push([0,0]);let b=[[0,0]];for(let{e:$}of k)b.push([$.x,0],[$.x,$.height],[$.x+$.width,$.height],[$.x+$.width,0]);b.push([e,0],[e,r],[0,r]);let P=[],V=0;for(let{e:$}of k)$.x>V+.01&&P.push({a:[V,0],b:[$.x,0]}),V=Math.max(V,$.x+$.width);e>V+.01&&P.push({a:[V,0],b:[e,0]}),u.push({id:"page-1",label:x,role:"base",piece:"card",outline:at(S)}),u.push({id:"page-2",label:w,role:"base",piece:"card",outline:at(b),parent:"page-1",hinge:{a:[0,0],b:[e,0],segments:P},angle:-180,step:1}),m["page-1"]={kind:"base"},m["page-2"]={kind:"turn",axisY:0,k:1},g["page-1"]=g["page-2"]=o,p["page-1"]=p["page-2"]=-1;for(let{e:$,i:U}of i){let j=$.x,G=$.x+$.width,W=$.depth,ne=$.height,J=ne-W,c=eo($.roof??"flat",$.width,$.roofHeight??0,$.roofPoints),v=[[j,-W],[G,-W],[G,J]];for(let[B,F]of[...c].reverse())v.push([j+B,J+F]);v.push([j,J]);let y=[[j,J]];for(let[B,F]of c)y.push([j+B,J+F]);y.push([G,J],[G,ne],[j,ne]);let E=ro($.width,ne,{windows:$.windows,door:$.door}).map(B=>B.map(([F,z])=>[be(j+F),be(-W+z)])),M=`step-${U}-front`,T=`step-${U}-top`,R=c.length?[{a:[j,J],b:[j+c[0][0],J]},{a:[j+c[c.length-1][0],J],b:[G,J]}].filter(B=>B.b[0]-B.a[0]>.01):void 0;u.push({id:M,label:`${$.label} front`,role:"wall",piece:"card",outline:at(v),parent:"page-1",hinge:{a:[j,-W],b:[G,-W]},angle:-90,step:1,...E.length?{holes:E}:{}}),u.push({id:T,label:`${$.label} top`,role:"wall",piece:"card",outline:at(y),parent:M,hinge:{a:[j,J],b:[G,J],...R?{segments:R}:{}},angle:90,step:1}),h.push({label:`${$.label} back fold`,panel:T,other:"page-2",a:[j,ne],b:[G,ne],angle:-90}),m[M]={kind:"turn",parent:void 0,axisY:-W,k:1},m[T]={kind:"turn",parent:M,axisY:J,k:-1},g[M]=g[T]=$.color??o,p[M]=p[T]=U}let H=e+18,I=r,D=0;for(let{e:$,i:U}of a){let j=($.angle??45)*Math.PI/180,G=Math.sin(j),W=Math.cos(j),ne=$.tab??9,J=ne,c=oo($.shape??"rect",$.width,$.height,$.points),v=lo(c,1),y=lo(c,-1),E=$.width/2;I-$.height-J<-r&&I<r&&(H+=D+14,I=r,D=0);let M=[be(H+E),be(I-$.height)];I=I-$.height-J-17,D=Math.max(D,$.width);let T=C=>[be(C[0]+M[0]),be(C[1]+M[1])],R=Hn(v??[],y??[]),B=Zt(v??[],1),F=Zt(y??[],-1),z=C=>`v-${U}-${C}`,_=`v-${U}`,N=z("right"),Y=z("left");v&&u.push({id:N,label:`${$.label} right half`,role:"wall",piece:_,outline:at(v.map(T))}),y&&u.push({id:Y,label:`${$.label} left half`,role:"wall",piece:_,outline:at(y.map(T)),parent:N,hinge:{a:T([0,0]),b:T([0,Math.max(R,.01)])},angle:120,step:1}),m[N]={kind:"vfold",part:"right",origin:M,at:$.at,angle:$.angle??45},m[Y]={kind:"vfold",part:"left",origin:M,at:$.at,angle:$.angle??45};for(let C of[1,-1]){let fe=C===1?B:F,Ee=Math.max(5,Math.min(ne,(fe-6-Nn/G)/(.7+W/G))),ye=Nn/G,Ae=(Ee*W+Nn)/G,lt=fe,Fe=fe-Ee*.7,Ue=[[Ae,-Ee],[Fe,-Ee],[lt,0],[ye,0]].map(([At,Pt])=>[be(C*At),be(Pt)]),yo=Fe-Ae>1&&lt-ye>2,ct=z(C===1?"tab-right":"tab-left"),wo=C===1?Ue:[...Ue].reverse();if(yo){u.push({id:ct,label:`${$.label} ${C===1?"right":"left"} tab`,role:"glue",piece:_,outline:wo.map(T),parent:C===1?N:Y,hinge:{a:T([C*ye,0]),b:T([C*lt,0])},angle:90,step:1}),m[ct]={kind:"vfold",part:C===1?"tab-right":"tab-left",origin:M,at:$.at,angle:$.angle??45},f.push({panel:ct,target:C===1?"page-1":"page-2"});let At=C===1?[W,-G]:[W,G],Pt=C===1?[G,W]:[G,-W],vo=Ue.map(([Xn,Gn])=>[be($.at+Math.abs(Xn)*At[0]+-Gn*Pt[0]),be(Math.abs(Xn)*At[1]+-Gn*Pt[1])]);d.push({outline:vo,label:C===1?`${$.label}`:void 0}),g[ct]=$.color,p[ct]=U}}g[N]=g[Y]=$.color,p[N]=p[Y]=U}let Z={spec:n,width:e,depth:r,display:l,motions:m,glued:f,colors:g,element:p},X=n.name??"Pop-up card";return{format:Je,kind:"card",name:X,template:"popup-card",params:n,units:"mm",material:{name:"cardstock",thickness:s,finish:"white"},panels:u,seams:[],glue:f.map($=>({flap:$.panel,target:$.target})),pieces:[{id:"card",label:"Card",root:"page-1"},...a.map(({e:$,i:U})=>({id:`v-${U}`,label:$.label,root:`v-${U}-right`}))],steps:[{n:1,label:"Open the card"}],links:h,marks:d,card:Z,view:{caption:`${e} \xD7 ${2*r} mm open, ${e} \xD7 ${r} mm closed \xB7 seen at ${l}\xB0`}}}function at(t){let n=[];for(let r of t){let s=n[n.length-1];(!s||Math.hypot(r[0]-s[0],r[1]-s[1])>1e-6)&&n.push(r)}for(;n.length>1&&Math.hypot(n[0][0]-n[n.length-1][0],n[0][1]-n[n.length-1][1])<1e-6;)n.pop();let e=[];for(let r=0;r<n.length;r++){let s=n[(r-1+n.length)%n.length],o=n[r],i=n[(r+1)%n.length],a=(o[0]-s[0])*(i[1]-o[1])-(o[1]-s[1])*(i[0]-o[0]);Math.abs(a)>1e-7&&e.push(o)}return e}function lo(t,n){let r=n===1?[[0,-1e5],[1e5,-1e5],[1e5,1e5],[0,1e5]]:[[-1e5,-1e5],[0,-1e5],[0,1e5],[-1e5,1e5]];try{let s=co.default.intersection([t],[r]);return s.length!==1||s[0].length!==1?null:s[0][0].slice(0,-1).map(([i,a])=>[be(i),be(a)])}catch{return null}}function Hn(t,n){let e=r=>{let s=0;for(let o=0;o<r.length;o++){let i=r[o],a=r[(o+1)%r.length];Math.abs(i[0])<1e-6&&Math.abs(a[0])<1e-6&&(s=Math.max(s,i[1],a[1]))}return s};return Math.min(e(t),e(n))}function Zt(t,n){let e=0;for(let r=0;r<t.length;r++){let s=t[r],o=t[(r+1)%t.length];if(Math.abs(s[1])<1e-6&&Math.abs(o[1])<1e-6){let i=Math.min(n*s[0],n*o[0]),a=Math.max(n*s[0],n*o[0]);i<.01&&(e=Math.max(e,a))}}return e}function Dn(t,n){let e=t.card;if(!e)throw new Error("This pattern is not a pop-up card.");let s=(180-Math.max(0,Math.min(180,n)))*Math.PI/180,o=new Map,i=Le([0,0,0],[1,0,0],s),a=(l,u=new Set)=>{let h=o.get(l);if(h)return h;if(u.has(l))throw new Error(`Card motion loops at ${l}`);u.add(l);let d=e.motions[l],m=Te;if(!d||d.kind==="base")m=Te;else if(d.kind==="turn"){let g=d.parent?a(d.parent,u):Te;m=Re(g,Le([0,d.axisY,0],[1,0,0],d.k*s))}else m=Vs(d,s,i);return o.set(l,m),m};for(let l of t.panels)a(l.id);return o}function Jt(t,n,e,r,s){let o=[t[0],n[0],e[0],t[1],n[1],e[1],t[2],n[2],e[2]],i=[o[0]*s[0]+o[1]*s[1],o[3]*s[0]+o[4]*s[1],o[6]*s[0]+o[7]*s[1]];return{r:o,t:[r[0]-i[0],r[1]-i[1],r[2]-i[2]]}}function Bs(t,n){let e=t*Math.PI/180,r=Math.sin(e),s=Math.cos(e),o=[s,-r,0],i=[s,r*Math.cos(n),r*Math.sin(n)],a=le(o,i);return Ce(a)<1e-9?[-r,-s,0]:pt(a)}function Vs(t,n,e){let r=t.angle*Math.PI/180,s=Math.sin(r),o=Math.cos(r),i=[t.at,0,0],a=[o,-s,0],l=[o,s*Math.cos(n),s*Math.sin(n)],u=Bs(t.angle,n),h=d=>[-d[0],-d[1],-d[2]];switch(t.part){case"right":return Jt(a,u,le(a,u),i,t.origin);case"left":{let d=h(l);return Jt(d,u,le(d,u),i,t.origin)}case"tab-right":{let m=h([s,o,0]);return Jt(a,m,le(a,m),i,t.origin)}case"tab-left":{let d=[o,s,0],m=[s,-o,0],g=h(d),p=h(m);return Re(e,Jt(g,p,le(g,p),i,t.origin))}}}var jn=Array.from({length:44},(t,n)=>4+n*4).concat([180]);function ho(t,n,e,r,s){let o=oe(n,t),i=oe(r,e),a=oe(s,e),l=le(o,a),u=se(i,l);if(Math.abs(u)<1e-9)return!1;let h=1/u,d=oe(t,e),m=h*se(d,l);if(m<1e-6||m>1-1e-6)return!1;let g=le(d,i),p=h*se(o,g);if(p<1e-6||m+p>1-1e-6)return!1;let f=h*se(a,g);return f>1e-6&&f<1-1e-6}var _s=(t,n)=>{for(let e=0;e<3;e++)if(ho(t[e],t[(e+1)%3],n[0],n[1],n[2]))return!0;for(let e=0;e<3;e++)if(ho(n[e],n[(e+1)%3],t[0],t[1],t[2]))return!0;return!1};function Yn(t,n={}){let e=t.card,r=e.width,s=e.depth,o=t.material.thickness,i=[],a=[],l=c=>i.push(c),u=(c,v,y)=>{let E=i.slice(v).filter(M=>M.severity==="error").length;a.push({name:c,passed:E===0,detail:E?`${E} problem${E>1?"s":""}`:y()})},h=new Map(t.panels.map(c=>[c.id,c])),m=e.spec.elements,g=c=>m[c]?.label??`element ${c+1}`,p=i.length,f=m.map((c,v)=>({e:c,i:v})).filter(c=>c.e.type==="step"),x=[...f].sort((c,v)=>c.e.x-v.e.x);for(let{e:c,i:v}of f){let y=g(v);c.x<5&&l({severity:"error",code:"STEP_AT_EDGE",message:`${y} starts ${c.x.toFixed(1)} mm from the card's left edge; the paper left there is too thin to hold the card together.`,value:c.x,fix:"Keep at least 5 mm between a block and the card's edge: move it right."}),c.x+c.width>r-5&&l({severity:"error",code:"STEP_AT_EDGE",message:`${y} ends ${(r-c.x-c.width).toFixed(1)} mm from the card's right edge (the card is ${r} mm wide).`,value:r-c.x-c.width,fix:"Keep at least 5 mm between a block and the card's edge: move it left or make it narrower."}),c.depth>s-6&&l({severity:"error",code:"STEP_TOO_DEEP",message:`${y} is ${c.depth} mm deep, so its cut runs almost to the edge of the ${s} mm page.`,value:c.depth,fix:`Make it at most ${s-6} mm deep.`}),c.height>s-6&&l({severity:"error",code:"STEP_TOO_TALL",message:`${y} is ${c.height} mm tall, so its cut runs almost to the edge of the ${s} mm page.`,value:c.height,fix:`Make it at most ${s-6} mm tall.`}),c.width<8&&l({severity:"warning",code:"STEP_NARROW",message:`${y} is only ${c.width} mm wide and will be flimsy.`,value:c.width,fix:"Make blocks at least 8 mm wide."}),(c.depth<5||c.height<5)&&l({severity:"warning",code:"STEP_SMALL",message:`${y} is ${c.depth} mm deep and ${c.height} mm tall; under 5 mm it barely shows.`,fix:"Make depth and height at least 5 mm."});let E=c.roofHeight??0;E>c.depth-3&&l({severity:"error",code:"ROOF_TOO_TALL",message:`${y}'s roof is ${E} mm tall but the block is only ${c.depth} mm deep, so the roof would be cut out of the back page.`,value:E,fix:`Make the roof at most ${Math.max(0,c.depth-3)} mm tall, or make the block deeper.`});let M=h.get(`step-${v}-top`),T=M?.hinge?.segments??(M?.hinge?[M.hinge]:[]),R=T.length?T[0].b[0]-T[0].a[0]:0,B=T.length>1?T[T.length-1].b[0]-T[T.length-1].a[0]:R;M&&(T.length<(c.roof&&c.roof!=="flat"?2:1)||Math.min(R,B)<Wt-.5)&&l({severity:"error",code:"ROOF_LEAVES_NO_FOLD",message:`${y}'s roof is so wide that the block's top is held by only ${Math.max(0,Math.min(R,B)).toFixed(1)} mm of fold on one side.`,fix:`Leave at least ${Wt} mm of fold on each side of the roof.`})}for(let c=1;c<x.length;c++){let v=x[c-1],y=x[c],E=y.e.x-(v.e.x+v.e.width);E<0?l({severity:"error",code:"STEPS_OVERLAP",message:`${g(v.i)} and ${g(y.i)} overlap by ${(-E).toFixed(1)} mm along the spine.`,value:-E,fix:`Move ${g(y.i)} to x = ${(v.e.x+v.e.width+4).toFixed(0)} mm or more.`}):E<3&&l({severity:"error",code:"STEPS_TOO_CLOSE",message:`Only ${E.toFixed(1)} mm of paper between ${g(v.i)} and ${g(y.i)}: it will tear.`,value:E,fix:"Leave at least 3 mm between blocks, or join them into one wider block."})}let w=m.map((c,v)=>({e:c,i:v})).filter(c=>c.e.type==="vfold");for(let{e:c,i:v}of w){let y=g(v),E=c.angle??45;(E<15||E>80)&&l({severity:"error",code:"VFOLD_ANGLE",message:`${y} is glued at ${E}\xB0 to the spine; a V-fold needs 15\xB0 to 80\xB0.`,value:E,fix:"Use 30\xB0 to 60\xB0: smaller angles open wider and stand more upright."}),(c.at<2||c.at>r-2)&&l({severity:"error",code:"VFOLD_OFF_SPINE",message:`${y} sits at ${c.at} mm along a ${r} mm spine.`,value:c.at,fix:"Put `at` inside the card."});let M=h.get(`v-${v}-right`),T=h.get(`v-${v}-left`);if(!M||!T){l({severity:"error",code:"VFOLD_SHAPE_SPLIT",message:`${y}'s shape falls apart into several pieces when it is split along its centre fold.`,fix:"The shape must be one outline that crosses x = 0 from the base up."});continue}let R=e.motions[M.id].origin,B=z=>z.map(([_,N])=>[_-R[0],N-R[1]]),F=Hn(B(M.outline),B(T.outline));F<Math.min(15,c.height*.4)&&l({severity:"error",code:"VFOLD_RIDGE_SHORT",message:`${y}'s centre fold is only ${F.toFixed(1)} mm long, so it will not stand up straight.`,value:F,fix:"The shape must be solid along its centre line from the base up."});for(let[z,_]of[["right",M],["left",T]]){let N=Zt(B(_.outline),z==="right"?1:-1),Y=h.get(`v-${v}-tab-${z}`),C=Y?Math.abs(Y.hinge.b[0]-Y.hinge.a[0]):0;(!Y||C<10)&&l({severity:"error",code:"VFOLD_TAB_SHORT",message:Y?`${y}'s ${z} half is glued along only ${C.toFixed(1)} mm.`:`${y}'s ${z} half is too narrow at its base (${N.toFixed(1)} mm from the centre fold) to take a glue tab.`,value:C,fix:"Widen the bottom of the shape or the whole piece so each half has at least 15 mm of base from the centre fold."})}(c.tab??9)<6&&l({severity:"warning",code:"VFOLD_TAB_NARROW",message:`${y}'s glue tabs are ${c.tab} mm deep; under 6 mm they tend to peel.`,value:c.tab})}if(u("Paper rules",p,()=>[f.length?`${f.length} block${f.length===1?"":"s"}`:"",w.length?`${w.length} V-fold${w.length===1?"":"s"}`:""].filter(Boolean).join(", ")+(f.length?", at least 3 mm of paper between cuts":", glue tabs long enough")),i.some(c=>c.code==="STEPS_OVERLAP")||f.some(({e:c})=>c.x<0||c.x+c.width>r||c.depth>=s||c.height>=s))return J();p=i.length;for(let c of t.panels)if(c.outline.length<3||he(c.outline)<1?l({severity:"error",code:"PANEL_DEGENERATE",message:`${c.label} has no area.`,panels:[c.id]}):jt(c.outline)||l({severity:"error",code:"PANEL_SELF_INTERSECTS",message:`${c.label}'s outline crosses itself.`,panels:[c.id],fix:"For a custom shape, list the points in order around it."}),c.hinge&&c.parent){let v=h.get(c.parent);for(let y of c.hinge.segments??[c.hinge])(!Ze(c.outline,y.a,y.b,.02)||!Ze(v.outline,y.a,y.b,.02))&&l({severity:"error",code:"HINGE_NOT_ON_PANEL",message:`The fold between ${c.label} and ${v.label} does not run along both of their edges.`,panels:[c.id,v.id]})}let S=t.panels.map(c=>ge(c.outline));for(let c=0;c<t.panels.length;c++)for(let v=c+1;v<t.panels.length;v++){let y=S[c],E=S[v];if(y.maxX<=E.minX||E.maxX<=y.minX||y.maxY<=E.minY||E.maxY<=y.minY)continue;let M=Et(t.panels[c].outline,t.panels[v].outline);M>.5&&l({severity:"error",code:"FLAT_OVERLAP",message:`${t.panels[c].label} and ${t.panels[v].label} overlap by ${M.toFixed(1)} mm\xB2 on the flat sheet.`,panels:[t.panels[c].id,t.panels[v].id],value:M,fix:"Check that every block is inside the card and that custom roofs and shapes stay inside their own area."})}for(let c of t.panels)for(let v of c.holes??[])St(v,kt(c.outline,2))>.3&&l({severity:"error",code:"WINDOW_AT_EDGE",message:`A window in ${c.label} is closer than 2 mm to its edge.`,panels:[c.id],fix:"Use fewer windows or a bigger face."});for(let c of t.marks??[]){let v=(c.outline[0][1]+c.outline[1][1]+c.outline[2][1])/3<0?h.get("page-1"):h.get("page-2"),y=St(c.outline,v.outline);y>1&&l({severity:"error",code:"TAB_OFF_PAGE",message:`A glue tab of ${c.label??"a V-fold"} lands ${y.toFixed(0)} mm\xB2 off the paper (over a cut-out or past the page edge).`,value:y,fix:"Move the V-fold along the spine, away from the blocks, or make it smaller."})}u("Flat layout",p,()=>`${t.panels.length} panels, no overlap`+((t.marks??[]).length?`, ${(t.marks??[]).length} glue tabs land on the paper`:"")+(t.panels.some(c=>c.holes?.length)?", windows clear of the edges":""));let b=ge(t.panels.filter(c=>c.piece==="card").flatMap(c=>c.outline)),P=n.sheet??"A4",V=Array.isArray(P)?P:rt[P];if(V){p=i.length;let c=(y,E)=>y+10<=V[0]&&E+10<=V[1]||y+10<=V[1]&&E+10<=V[0];c(b.w,b.h)||l({severity:"error",code:"SHEET_TOO_SMALL",message:`The open card is ${b.w.toFixed(0)} \xD7 ${b.h.toFixed(0)} mm and does not fit on ${Array.isArray(P)?"the sheet":P} (${V[0]} \xD7 ${V[1]} mm) with a 5 mm margin.`,fix:"Use a bigger sheet or a smaller card."});let v=ge(t.panels.flatMap(y=>y.outline));c(b.w,b.h)&&!c(v.w,v.h)&&l({severity:"info",code:"PIECES_ON_SECOND_SHEET",message:"The V-fold pieces do not fit beside the card: cut them from a second sheet."}),u(`Fits on ${Array.isArray(P)?"the sheet":P}`,p,()=>`card ${b.w.toFixed(0)} \xD7 ${b.h.toFixed(0)} mm open`)}if(i.some(c=>c.severity==="error"&&["PANEL_DEGENERATE","PANEL_SELF_INTERSECTS","VFOLD_SHAPE_SPLIT"].includes(c.code)))return J();p=i.length;let H=c=>{let v=Dn(t,c);return{T:v,at:(y,E)=>we(v.get(y),$e(E))}},I=0,D=0;for(let c of jn){let{T:v,at:y}=H(c);for(let E of t.panels)if(E.hinge&&E.parent)for(let M of[E.hinge.a,E.hinge.b]){let T=Se(y(E.id,M),y(E.parent,M));T>I&&(I=T,D=c)}for(let E of t.links??[])for(let M of[E.a,E.b]){let T=Se(y(E.panel,M),y(E.other,M));T>I&&(I=T,D=c)}for(let E of e.glued){let M=v.get(E.target),T=[M.r[2],M.r[5],M.r[8]],R=M.t;for(let B of h.get(E.panel).outline){let F=y(E.panel,B),z=Math.abs(se(oe(F,R),T));z>I&&(I=z,D=c)}}}I>.05&&l({severity:"error",code:"PAPER_TEARS",message:`The paper would stretch by ${I.toFixed(2)} mm at ${D}\xB0: the pieces cannot move together.`,value:I}),u("Moves as one piece of paper",p,()=>`every fold and glue tab holds from closed to flat (${jn.length} angles)`),p=i.length;let Z=new Set,X=(c,v)=>{Z.add(`${c}|${v}`),Z.add(`${v}|${c}`)};for(let c of t.panels)c.parent&&X(c.id,c.parent);for(let c of t.links??[])X(c.panel,c.other);for(let c of e.glued)X(c.panel,c.target);for(let{i:c}of w)X(`v-${c}-right`,"page-2"),X(`v-${c}-left`,"page-1"),X(`v-${c}-tab-left`,`v-${c}-right`),X(`v-${c}-tab-right`,`v-${c}-left`);let $=.6,U=new Map(t.panels.map(c=>{let v=kt(c.outline,$),y=v.length>=3?$t(v):[];return[c.id,{ins:v,idx:y}]})),j=new Set;for(let c of jn){let{T:v}=H(c),y=t.panels.map(E=>{let{ins:M,idx:T}=U.get(E.id),R=v.get(E.id),B=M.map(N=>we(R,$e(N))),F=[];for(let N=0;N<T.length;N+=3)F.push([B[T[N]],B[T[N+1]],B[T[N+2]]]);let z=[1/0,1/0,1/0],_=[-1/0,-1/0,-1/0];for(let N of B)for(let Y=0;Y<3;Y++)z[Y]=Math.min(z[Y],N[Y]),_[Y]=Math.max(_[Y],N[Y]);return{panel:E,pts:B,tris:F,min:z,max:_}});for(let E=0;E<y.length;E++)for(let M=E+1;M<y.length;M++){let T=y[E],R=y[M],B=`${T.panel.id}|${R.panel.id}`;if(Z.has(B)||j.has(B))continue;let F=!1;for(let _=0;_<3;_++)(T.max[_]<R.min[_]||R.max[_]<T.min[_])&&(F=!0);if(F)continue;let z=!1;for(let _ of T.tris){for(let N of R.tris)if(_s(_,N)){z=!0;break}if(z)break}z&&(j.add(B),l({severity:"error",code:"COLLISION",message:`${T.panel.label} runs into ${R.panel.label} when the card is open at ${c}\xB0.`,panels:[T.panel.id,R.panel.id],value:c,fix:Is(t,T.panel,R.panel)}))}}u("Nothing collides while it opens and closes",p,()=>"checked every 4\xB0 from 4\xB0 to 180\xB0"),p=i.length;{let{at:c}=H(0),v=new Map;for(let y of t.panels){let E=e.element[y.id];if(!(E<0))for(let M of y.outline){let T=c(y.id,M),R=Math.max(-T[0],T[0]-r,-s-T[1],T[1]);R>(v.get(E)??0)&&v.set(E,R)}}for(let[y,E]of v){if(E<=.3)continue;let M=m[y],T=M.type==="step"?`Depth + height + roof must be at most ${s} mm on this ${s} mm page (now ${(M.depth+M.height+(M.roofHeight??0)).toFixed(0)} mm): lower the block or its roof, or make it shallower.`:`Make it about ${Math.ceil(E+2)} mm shorter, or move it ${Math.ceil(E+2)} mm away from the edge it crosses, or glue it at a different angle.`;l({severity:"error",code:"STICKS_OUT",message:`${g(y)} sticks ${E.toFixed(1)} mm out of the card when it is closed.`,value:E,fix:T})}}u("Closes flat inside the card",p,()=>`everything stays inside the ${r} \xD7 ${s} mm closed card`);let G=H(e.display),W=0,ne=0;for(let c of t.panels)if(!(e.element[c.id]<0))for(let v of c.outline){let y=G.at(c.id,v);e.display===180?W=Math.max(W,y[2]):(W=Math.max(W,y[2]),ne=Math.max(ne,-y[1]))}return f.length&&w.length&&l({severity:"info",code:"MIXED_ANGLES",message:"This card mixes blocks (they stand at 90\xB0 and lie flat at 180\xB0) with V-folds (they stand best at 180\xB0). It is shown at 90\xB0."}),a.push({name:"Stands up when open",passed:!0,detail:e.display===90?`blocks stand up to ${W.toFixed(0)} mm tall and ${ne.toFixed(0)} mm out from the back page at 90\xB0`:`stands ${W.toFixed(0)} mm tall when the card is open flat`}),J();function J(){let c=i.filter(B=>B.severity==="error").length,v=i.filter(B=>B.severity==="warning").length,y=c===0,E=ge(t.panels.flatMap(B=>B.outline)),M=Ne(t),T=t.panels.filter(B=>B.role==="glue").reduce((B,F)=>B+he(F.outline),0),R=B=>Math.round(B*10)/10;return{ok:y,summary:y?`Opens and closes correctly: ${a.length} checks passed${v?`, ${v} warning${v>1?"s":""}`:""}.`:`${c} problem${c>1?"s":""} found${v?` and ${v} warning${v>1?"s":""}`:""}. Fix them and check again.`,checks:a,issues:i,measurements:{sheet:{width:R(E.w),height:R(E.h)},boardArea:R(t.panels.reduce((B,F)=>B+he(F.outline)-(F.holes??[]).reduce((z,_)=>z+he(_),0),0)),cutLength:R(tt(M)),creaseLength:R(tt(Ie(t))),glueArea:R(T),panels:t.panels.length,pieces:[]}}}}function Is(t,n,e){let r=t.card.element[n.id],s=t.card.element[e.id];return r>=0&&s>=0&&r!==s?"Move one of them further along the spine, make it smaller, or give both V-folds the same angle (V-folds with the same angle move in parallel and never meet).":"Make the piece smaller or move it along the spine."}function Kt(t,n,e={}){let r=t.card,s=r.spec.elements.filter(u=>u.type==="step").length,o=r.spec.elements.length-s,i=[s?`${s} cut-out block${s>1?"s":""}`:"",o?`${o} V-fold${o>1?"s":""}`:""].filter(Boolean).join(" and "),a=`${r.width} \xD7 ${r.depth} mm closed \xB7 ${i} \xB7 seen at ${r.display}\xB0`,l={pattern:t,report:n,svg:Ye(t,{profile:"print"}),dxf:qe(t),slug:it(t.name)};return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${Me(t.name)}</title>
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
  <h1>${Me(t.name)}</h1>
  <div class="sub">${Me(a)}</div>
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
  <div class="dl-head"><div><h2>Dieline</h2><p>${Me(`${n.measurements.sheet.width} \xD7 ${n.measurements.sheet.height} mm \xB7 cut ${Math.round(n.measurements.cutLength)} mm \xB7 fold ${Math.round(n.measurements.creaseLength)} mm.`)} ${o?"Glue each V-fold's tabs on the dotted marks, printed side down.":"Cut the solid lines, score the folds, then fold the card in half and push each block forward."}</p></div><button id="dieline-close" aria-label="Close">\u2715</button></div>
  <div id="dieline-art"></div>
  <div class="dl-foot"><button id="dl-svg" class="primary">Download SVG</button><button id="dl-dxf">Download DXF</button></div>
</aside>
<script>window.__CARD__ = ${Vn(l)};</script>
${Bn(e.viewerModule,"card-viewer")}
</body>
</html>`}var qn={"old-town":{summary:"Kirigami street cut from one sheet: five houses with spire, gables, stepped roof, saw-tooth roof and windows. Stands at 90\xB0.",spec:{name:"Old town",card:{width:150,depth:105},elements:[{type:"step",x:10,width:20,depth:24,height:54,roof:"spire",windows:{rows:4,cols:2},label:"Church"},{type:"step",x:34,width:26,depth:18,height:34,roof:"gable",windows:{rows:2,cols:2},door:!0,label:"Bakery"},{type:"step",x:64,width:24,depth:28,height:58,roof:"tiers",windows:{rows:5,cols:2},label:"Town hall"},{type:"step",x:92,width:22,depth:20,height:40,roof:"arch",windows:{rows:3,cols:2,shape:"arched"},label:"Chapel"},{type:"step",x:118,width:22,depth:22,height:30,roof:"sawtooth",windows:{rows:2,cols:2},door:!0,label:"Workshop"}]}},castle:{summary:"Kirigami castle: a crenellated keep with an arched door between two spired towers. Stands at 90\xB0.",spec:{name:"Castle",card:{width:150,depth:105},elements:[{type:"step",x:22,width:20,depth:30,height:56,roof:"spire",windows:{rows:3,cols:1,shape:"arched"},label:"West tower"},{type:"step",x:46,width:58,depth:22,height:42,roof:"crenels",roofHeight:8,windows:{rows:1,cols:4,shape:"arched"},door:!0,label:"Keep"},{type:"step",x:108,width:20,depth:30,height:56,roof:"spire",windows:{rows:3,cols:1,shape:"arched"},label:"East tower"}]}},forest:{summary:"Three V-folds glued across the spine: a mountain range at the back, a forest in the middle, a fir tree in front. Stands when the card is open flat (180\xB0).",spec:{name:"Into the forest",card:{width:150,depth:105,color:"#f3eee4"},elements:[{type:"vfold",at:118,angle:60,width:110,height:62,shape:"mountains",label:"Mountains"},{type:"vfold",at:76,angle:60,width:92,height:54,shape:"forest",label:"Forest"},{type:"vfold",at:38,angle:60,width:52,height:34,shape:"tree",label:"Fir tree"}]}},love:{summary:"A big heart standing in the middle of the card with a small one in front of it. Stands when the card is open flat (180\xB0).",spec:{name:"With love",card:{width:150,depth:105,color:"#f7f1ea"},elements:[{type:"vfold",at:92,angle:70,width:96,height:76,shape:"heart",label:"Big heart"},{type:"vfold",at:40,angle:70,width:56,height:36,shape:"heart",color:"#e2838a",label:"Small heart"}]}}};function Un(t,n={}){let e=Cn(t);return{pattern:e,report:Yn(e,n)}}var xl={type:"string",enum:Object.keys(qn),description:"Start from an example card instead of writing one."};var bl={type:"string",description:`Sheet the layout must fit: ${Object.keys(rt).join(", ")}, or "WxH" in mm (e.g. "500x700").`};var yl={type:"string",enum:qt.map(t=>t.id),description:"Template id from list_box_templates."};var fo=`// fold-engine 3D pop-up card preview. Built from viewer/card.ts. three.js is loaded by the page's import map.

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
`;var mo=`// fold-engine 3D fold preview. Built from viewer/main.ts. three.js is loaded by the page's import map.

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
    const list = (
      /** @type {Node} */
      linkedList(data, start, end, dim, false)
    );
    if (list === list.next) steiners.add(list);
    queue.push(getLeftmost(list));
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
var sub2 = (a, b) => [a[0] - b[0], a[1] - b[1]];
var cross2 = (a, b) => a[0] * b[1] - a[1] * b[0];
var sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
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
var ground = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShadowMaterial({ opacity: 0.16 }));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);
var matOut = new THREE.MeshStandardMaterial({ color: 16777215, map: fiberTexture(fin.out, fin.grain), roughness: fin.rough, metalness: 0 });
var matIn = new THREE.MeshStandardMaterial({ color: 16777215, map: fiberTexture(fin.inn, fin.grain * 0.9), roughness: 0.95, metalness: 0 });
var matEdge = new THREE.MeshStandardMaterial({ color: fin.edge, roughness: 0.95, metalness: 0 });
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
    line.material.opacity = 0.4 - 0.26 * Math.max(0, Math.min(1, k));
  }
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
var fitDistance = (box, dir = VIEW_DIR) => {
  const c = box.getCenter(new THREE.Vector3());
  const f = dir.clone().normalize();
  const r2 = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), f).normalize();
  const up = new THREE.Vector3().crossVectors(f, r2);
  const H = host.clientHeight;
  const usable = Math.max(0.4, (H - 300) / H);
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
  if (playing && now > holdUntil) {
    u = Math.min(STEPS, u + dt * SPEED);
    if (u >= STEPS) setPlaying(false);
  }
  const box = pose(u);
  if (!userMoved) {
    desiredTarget = box.getCenter(new THREE.Vector3());
    desiredDist = fitDistance(box);
    const k = 1 - Math.pow(15e-4, dt);
    target.lerp(desiredTarget, k);
    const curDir = camera.position.clone().sub(controls.target).normalize();
    const curDist = camera.position.distanceTo(controls.target);
    const dist = curDist + (desiredDist - curDist) * k;
    controls.target.copy(target);
    camera.position.copy(target).add(curDir.lerp(VIEW_DIR, k * 0.5).normalize().multiplyScalar(dist));
  }
  controls.update();
  updateUi();
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
function resize() {
  renderer.setSize(host.clientWidth, host.clientHeight);
  camera.aspect = host.clientWidth / host.clientHeight;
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
  camera.position.copy(target).add(VIEW_DIR.clone().multiplyScalar(fitDistance(box)));
};
if (params.has("u")) window.__snapCamera();
requestAnimationFrame(frame);
if (!params.has("u") && !params.has("still")) setTimeout(() => setPlaying(true), 900);
`;var xo=t=>Buffer.from(t.replace(/-/g,"+").replace(/_/g,"/"),"base64");function bo(t){let n=new URL(t.url).searchParams;if(n.get("c"))return Os(n.get("c"));let e;try{if(n.get("z")){let s=n.get("z");if(s.length>6e4)throw new Error("Pattern too large for a link.");e=In(JSON.parse(go(xo(s),{maxOutputLength:2e6}).toString("utf8")))}else{let s=n.get("p")?JSON.parse(n.get("p")):{};e=Mn(n.get("t")??"reverse-tuck-end",s)}}catch(s){let o=s instanceof et?s.errors.join(" "):s.message;return new Response(`Cannot build this pattern: ${o}`,{status:400,headers:{"content-type":"text/plain; charset=utf-8"}})}let r=_n(e,Xt(e),{viewerModule:mo});return new Response(r,{status:200,headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=3600"}})}function Os(t){let n;try{if(t.length>6e4)throw new Error("Card too large for a link.");let e=JSON.parse(go(xo(t),{maxOutputLength:5e5}).toString("utf8")),{pattern:r,report:s}=Un(e);n=Kt(r,s,{viewerModule:fo})}catch(e){let r=e instanceof Oe?e.errors.join(" "):e.message;return new Response(`Cannot build this card: ${r}`,{status:400,headers:{"content-type":"text/plain; charset=utf-8"}})}return new Response(n,{status:200,headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=3600"}})}var Fl=t=>bo(t);export{Fl as GET};
