// fold-engine hosted server. Built from src/ and remote/src/ by `npm run build`.
var ko=Object.create;var Jn=Object.defineProperty;var Eo=Object.getOwnPropertyDescriptor;var $o=Object.getOwnPropertyNames;var So=Object.getPrototypeOf,Mo=Object.prototype.hasOwnProperty;var Kn=(t,n)=>()=>{try{return n||t((n={exports:{}}).exports,n),n.exports}catch(e){throw n=0,e}};var Po=(t,n,e,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let s of $o(n))!Mo.call(t,s)&&s!==e&&Jn(t,s,{get:()=>n[s],enumerable:!(r=Eo(n,s))||r.enumerable});return t};var nn=(t,n,e)=>(e=t!=null?ko(So(t)):{},Po(n||!t||!t.__esModule?Jn(e,"default",{value:t,enumerable:!0}):e,t));var tr=Kn((sn,an)=>{/**
 * splaytree v3.2.4
 * Fast Splay tree for Node and browser
 *
 * @author Alexander Milevski <alex@milevski.co>
 * @license MIT
 * @preserve
 */(function(t,n){typeof sn=="object"&&typeof an<"u"?an.exports=n():typeof define=="function"&&define.amd?define([],n):(t=typeof globalThis<"u"?globalThis:t||self,t.SplayTree=n())})(sn,function(){var t=class{constructor(p,f){this.next=null,this.key=p,this.data=f,this.left=null,this.right=null}};function n(p,f){return p>f?1:p<f?-1:0}function e(p,f,x){let w=new t(null,null),k=w,$=w;for(;;){let b=x(p,f.key);if(b<0){if(f.left===null)break;if(x(p,f.left.key)<0){let A=f.left;if(f.left=A.right,A.right=f,f=A,f.left===null)break}$.left=f,$=f,f=f.left}else if(b>0){if(f.right===null)break;if(x(p,f.right.key)>0){let A=f.right;if(f.right=A.left,A.left=f,f=A,f.right===null)break}k.right=f,k=f,f=f.right}else break}return k.right=f.left,$.left=f.right,f.left=w.right,f.right=w.left,f}function r(p,f,x,w){let k=new t(p,f);if(x===null)return k.left=k.right=null,k;x=e(p,x,w);let $=w(p,x.key);return $<0?(k.left=x.left,k.right=x,x.left=null):$>=0&&(k.right=x.right,k.left=x,x.right=null),k}function s(p,f,x){let w=null,k=null;if(f){f=e(p,f,x);let $=x(f.key,p);$===0?(w=f.left,k=f.right):$<0?(k=f.right,f.right=null,w=f):(w=f.left,f.left=null,k=f)}return{left:w,right:k}}function o(p,f,x){return f===null?p:(p===null||(f=e(p.key,f,x),f.left=p),f)}function i(p,f,x,w,k){if(p){w(`${f}${x?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 "}${k(p)}
`);let $=f+(x?"    ":"\u2502   ");p.left&&i(p.left,$,!1,w,k),p.right&&i(p.right,$,!0,w,k)}}var a=class{constructor(p=n){this._root=null,this._size=0,this._comparator=p}insert(p,f){return this._size++,this._root=r(p,f,this._root,this._comparator)}add(p,f){let x=new t(p,f);this._root===null&&(x.left=x.right=null,this._size++,this._root=x);let w=this._comparator,k=e(p,this._root,w),$=w(p,k.key);return $===0?this._root=k:($<0?(x.left=k.left,x.right=k,k.left=null):$>0&&(x.right=k.right,x.left=k,k.right=null),this._size++,this._root=x),this._root}remove(p){this._root=this._remove(p,this._root,this._comparator)}_remove(p,f,x){let w;return f===null?null:(f=e(p,f,x),x(p,f.key)===0?(f.left===null?w=f.right:(w=e(p,f.left,x),w.right=f.right),this._size--,w):f)}pop(){let p=this._root;if(p){for(;p.left;)p=p.left;return this._root=e(p.key,this._root,this._comparator),this._root=this._remove(p.key,this._root,this._comparator),{key:p.key,data:p.data}}return null}findStatic(p){let f=this._root,x=this._comparator;for(;f;){let w=x(p,f.key);if(w===0)return f;f=w<0?f.left:f.right}return null}find(p){return this._root&&(this._root=e(p,this._root,this._comparator),this._comparator(p,this._root.key)!==0)?null:this._root}contains(p){let f=this._root,x=this._comparator;for(;f;){let w=x(p,f.key);if(w===0)return!0;f=w<0?f.left:f.right}return!1}forEach(p,f){let x=this._root,w=[],k=!1;for(;!k;)x===null?w.length===0?k=!0:(x=w.pop(),p.call(f,x),x=x.right):(w.push(x),x=x.left);return this}range(p,f,x,w){let k=[],$=this._comparator,b=this._root,A;for(;k.length!==0||b;)if(b)k.push(b),b=b.left;else{if(b=k.pop(),A=$(b.key,f),A>0)break;if($(b.key,p)>=0&&x.call(w,b))return this;b=b.right}return this}keys(){let p=[];return this.forEach(({key:f})=>{p.push(f)}),p}values(){let p=[];return this.forEach(({data:f})=>{p.push(f)}),p}min(){return this._root?this.minNode(this._root).key:null}max(){return this._root?this.maxNode(this._root).key:null}minNode(p=this._root){if(p)for(;p.left;)p=p.left;return p}maxNode(p=this._root){if(p)for(;p.right;)p=p.right;return p}at(p){let f=this._root,x=!1,w=0,k=[];for(;!x;)if(f)k.push(f),f=f.left;else if(k.length>0){if(f=k.pop(),w===p)return f;w++,f=f.right}else x=!0;return null}next(p){let f=this._root,x=null;if(p.right){for(x=p.right;x.left;)x=x.left;return x}let w=this._comparator;for(;f;){let k=w(p.key,f.key);if(k===0)break;k<0?(x=f,f=f.left):f=f.right}return x}prev(p){let f=this._root,x=null;if(p.left!==null){for(x=p.left;x.right;)x=x.right;return x}let w=this._comparator;for(;f;){let k=w(p.key,f.key);if(k===0)break;k<0?f=f.left:(x=f,f=f.right)}return x}clear(){return this._root=null,this._size=0,this}toList(){return h(this._root)}load(p,f=[],x=!1){let w=p.length,k=this._comparator;if(x&&g(p,f,0,w-1,k),this._root===null)this._root=l(p,f,0,w),this._size=w;else{let $=m(this.toList(),d(p,f),k);w=this._size+w,this._root=u({head:$},0,w),this._size=w}return this}isEmpty(){return this._root===null}get size(){return this._size}get root(){return this._root}toString(p=f=>String(f.key)){let f=[];return i(this._root,"",!0,x=>f.push(x),p),f.join("")}update(p,f,x){let w=this._comparator;this._root===null?this._size++:(this._root=e(p,this._root,w),w(p,this._root.key)!==0&&this._size++);let{left:k,right:$}=s(p,this._root,w);w(p,f)<0?$=r(f,x,$,w):k=r(f,x,k,w),this._root=o(k,$,w)}split(p){return s(p,this._root,this._comparator)}*[Symbol.iterator](){let p=this._root,f=[],x=!1;for(;!x;)p===null?f.length===0?x=!0:(p=f.pop(),yield p,p=p.right):(f.push(p),p=p.left)}};function l(p,f,x,w){let k=w-x;if(k>0){let $=x+Math.floor(k/2),b=p[$],A=f[$],_=new t(b,A);return _.left=l(p,f,x,$),_.right=l(p,f,$+1,w),_}return null}function d(p,f){let x=new t(null,null),w=x;for(let k=0;k<p.length;k++)w=w.next=new t(p[k],f[k]);return w.next=null,x.next}function h(p){let f=p,x=[],w=!1,k=new t(null,null),$=k;for(;!w;)f?(x.push(f),f=f.left):x.length>0?(f=$=$.next=x.pop(),f=f.right):w=!0;return $.next=null,k.next}function u(p,f,x){let w=x-f;if(w>0){let k=f+Math.floor(w/2),$=u(p,f,k),b=p.head;return b.left=$,p.head=p.head.next,b.right=u(p,k+1,x),b}return null}function m(p,f,x){let w=new t(null,null),k=w,$=p,b=f;for(;$!==null&&b!==null;)x($.key,b.key)<0?(k.next=$,$=$.next):(k.next=b,b=b.next),k=k.next;return $===null?b!==null&&(k.next=b):k.next=$,w.next}function g(p,f,x,w,k){if(x>=w)return;let $=p[x+w>>1],b=x-1,A=w+1;for(;;){do b++;while(k(p[b],$)<0);do A--;while(k(p[A],$)>0);if(b>=A)break;let _=p[b];p[b]=p[A],p[A]=_,_=f[b],f[b]=f[A],f[A]=_}g(p,f,x,A,k),g(p,f,A+1,w,k)}return a})});var Ot=Kn((Us,dr)=>{"use strict";var Ao=tr();function To(t){return t&&typeof t=="object"&&"default"in t?t:{default:t}}var gn=To(Ao),dt=(t,n)=>t.ll.x<=n.x&&n.x<=t.ur.x&&t.ll.y<=n.y&&n.y<=t.ur.y,cn=(t,n)=>{if(n.ur.x<t.ll.x||t.ur.x<n.ll.x||n.ur.y<t.ll.y||t.ur.y<n.ll.y)return null;let e=t.ll.x<n.ll.x?n.ll.x:t.ll.x,r=t.ur.x<n.ur.x?t.ur.x:n.ur.x,s=t.ll.y<n.ll.y?n.ll.y:t.ll.y,o=t.ur.y<n.ur.y?t.ur.y:n.ur.y;return{ll:{x:e,y:s},ur:{x:r,y:o}}},ze=Number.EPSILON;ze===void 0&&(ze=Math.pow(2,-52));var Ro=ze*ze,nr=(t,n)=>{if(-ze<t&&t<ze&&-ze<n&&n<ze)return 0;let e=t-n;return e*e<Ro*t*n?0:t<n?-1:1},pn=class{constructor(){this.reset()}reset(){this.xRounder=new It,this.yRounder=new It}round(n,e){return{x:this.xRounder.round(n),y:this.yRounder.round(e)}}},It=class{constructor(){this.tree=new gn.default,this.round(0)}round(n){let e=this.tree.add(n),r=this.tree.prev(e);if(r!==null&&nr(e.key,r.key)===0)return this.tree.remove(n),r.key;let s=this.tree.next(e);return s!==null&&nr(e.key,s.key)===0?(this.tree.remove(n),s.key):n}},ut=new pn,Ve=11102230246251565e-32,pe=134217729,Vo=(3+8*Ve)*Ve;function ln(t,n,e,r,s){let o,i,a,l,d=n[0],h=r[0],u=0,m=0;h>d==h>-d?(o=d,d=n[++u]):(o=h,h=r[++m]);let g=0;if(u<t&&m<e)for(h>d==h>-d?(i=d+o,a=o-(i-d),d=n[++u]):(i=h+o,a=o-(i-h),h=r[++m]),o=i,a!==0&&(s[g++]=a);u<t&&m<e;)h>d==h>-d?(i=o+d,l=i-o,a=o-(i-l)+(d-l),d=n[++u]):(i=o+h,l=i-o,a=o-(i-l)+(h-l),h=r[++m]),o=i,a!==0&&(s[g++]=a);for(;u<t;)i=o+d,l=i-o,a=o-(i-l)+(d-l),d=n[++u],o=i,a!==0&&(s[g++]=a);for(;m<e;)i=o+h,l=i-o,a=o-(i-l)+(h-l),h=r[++m],o=i,a!==0&&(s[g++]=a);return(o!==0||g===0)&&(s[g++]=o),g}function _o(t,n){let e=n[0];for(let r=1;r<t;r++)e+=n[r];return e}function ht(t){return new Float64Array(t)}var Io=(3+16*Ve)*Ve,Bo=(2+12*Ve)*Ve,Lo=(9+64*Ve)*Ve*Ve,Xe=ht(4),rr=ht(8),or=ht(12),sr=ht(16),ue=ht(4);function No(t,n,e,r,s,o,i){let a,l,d,h,u,m,g,p,f,x,w,k,$,b,A,_,D,B,H=t-s,Z=e-s,G=n-o,S=r-o;b=H*S,m=pe*H,g=m-(m-H),p=H-g,m=pe*S,f=m-(m-S),x=S-f,A=p*x-(b-g*f-p*f-g*x),_=G*Z,m=pe*G,g=m-(m-G),p=G-g,m=pe*Z,f=m-(m-Z),x=Z-f,D=p*x-(_-g*f-p*f-g*x),w=A-D,u=A-w,Xe[0]=A-(w+u)+(u-D),k=b+w,u=k-b,$=b-(k-u)+(w-u),w=$-_,u=$-w,Xe[1]=$-(w+u)+(u-_),B=k+w,u=B-k,Xe[2]=k-(B-u)+(w-u),Xe[3]=B;let q=_o(4,Xe),Y=Bo*i;if(q>=Y||-q>=Y||(u=t-H,a=t-(H+u)+(u-s),u=e-Z,d=e-(Z+u)+(u-s),u=n-G,l=n-(G+u)+(u-o),u=r-S,h=r-(S+u)+(u-o),a===0&&l===0&&d===0&&h===0)||(Y=Lo*i+Vo*Math.abs(q),q+=H*h+S*a-(G*d+Z*l),q>=Y||-q>=Y))return q;b=a*S,m=pe*a,g=m-(m-a),p=a-g,m=pe*S,f=m-(m-S),x=S-f,A=p*x-(b-g*f-p*f-g*x),_=l*Z,m=pe*l,g=m-(m-l),p=l-g,m=pe*Z,f=m-(m-Z),x=Z-f,D=p*x-(_-g*f-p*f-g*x),w=A-D,u=A-w,ue[0]=A-(w+u)+(u-D),k=b+w,u=k-b,$=b-(k-u)+(w-u),w=$-_,u=$-w,ue[1]=$-(w+u)+(u-_),B=k+w,u=B-k,ue[2]=k-(B-u)+(w-u),ue[3]=B;let X=ln(4,Xe,4,ue,rr);b=H*h,m=pe*H,g=m-(m-H),p=H-g,m=pe*h,f=m-(m-h),x=h-f,A=p*x-(b-g*f-p*f-g*x),_=G*d,m=pe*G,g=m-(m-G),p=G-g,m=pe*d,f=m-(m-d),x=d-f,D=p*x-(_-g*f-p*f-g*x),w=A-D,u=A-w,ue[0]=A-(w+u)+(u-D),k=b+w,u=k-b,$=b-(k-u)+(w-u),w=$-_,u=$-w,ue[1]=$-(w+u)+(u-_),B=k+w,u=B-k,ue[2]=k-(B-u)+(w-u),ue[3]=B;let W=ln(X,rr,4,ue,or);b=a*h,m=pe*a,g=m-(m-a),p=a-g,m=pe*h,f=m-(m-h),x=h-f,A=p*x-(b-g*f-p*f-g*x),_=l*d,m=pe*l,g=m-(m-l),p=l-g,m=pe*d,f=m-(m-d),x=d-f,D=p*x-(_-g*f-p*f-g*x),w=A-D,u=A-w,ue[0]=A-(w+u)+(u-D),k=b+w,u=k-b,$=b-(k-u)+(w-u),w=$-_,u=$-w,ue[1]=$-(w+u)+(u-_),B=k+w,u=B-k,ue[2]=k-(B-u)+(w-u),ue[3]=B;let ne=ln(W,or,4,ue,sr);return sr[ne-1]}function zo(t,n,e,r,s,o){let i=(n-o)*(e-s),a=(t-s)*(r-o),l=i-a,d=Math.abs(i+a);return Math.abs(l)>=Io*d?l:-No(t,n,e,r,s,o,d)}var _t=(t,n)=>t.x*n.y-t.y*n.x,pr=(t,n)=>t.x*n.x+t.y*n.y,ir=(t,n,e)=>{let r=zo(t.x,t.y,n.x,n.y,e.x,e.y);return r>0?-1:r<0?1:0},Bt=t=>Math.sqrt(pr(t,t)),Oo=(t,n,e)=>{let r={x:n.x-t.x,y:n.y-t.y},s={x:e.x-t.x,y:e.y-t.y};return _t(s,r)/Bt(s)/Bt(r)},Co=(t,n,e)=>{let r={x:n.x-t.x,y:n.y-t.y},s={x:e.x-t.x,y:e.y-t.y};return pr(s,r)/Bt(s)/Bt(r)},ar=(t,n,e)=>n.y===0?null:{x:t.x+n.x/n.y*(e-t.y),y:e},lr=(t,n,e)=>n.x===0?null:{x:e,y:t.y+n.y/n.x*(e-t.x)},Fo=(t,n,e,r)=>{if(n.x===0)return lr(e,r,t.x);if(r.x===0)return lr(t,n,e.x);if(n.y===0)return ar(e,r,t.y);if(r.y===0)return ar(t,n,e.y);let s=_t(n,r);if(s==0)return null;let o={x:e.x-t.x,y:e.y-t.y},i=_t(o,n)/s,a=_t(o,r)/s,l=t.x+a*n.x,d=e.x+i*r.x,h=t.y+a*n.y,u=e.y+i*r.y,m=(l+d)/2,g=(h+u)/2;return{x:m,y:g}},be=class t{static compare(n,e){let r=t.comparePoints(n.point,e.point);return r!==0?r:(n.point!==e.point&&n.link(e),n.isLeft!==e.isLeft?n.isLeft?1:-1:We.compare(n.segment,e.segment))}static comparePoints(n,e){return n.x<e.x?-1:n.x>e.x?1:n.y<e.y?-1:n.y>e.y?1:0}constructor(n,e){n.events===void 0?n.events=[this]:n.events.push(this),this.point=n,this.isLeft=e}link(n){if(n.point===this.point)throw new Error("Tried to link already linked events");let e=n.point.events;for(let r=0,s=e.length;r<s;r++){let o=e[r];this.point.events.push(o),o.point=this.point}this.checkForConsuming()}checkForConsuming(){let n=this.point.events.length;for(let e=0;e<n;e++){let r=this.point.events[e];if(r.segment.consumedBy===void 0)for(let s=e+1;s<n;s++){let o=this.point.events[s];o.consumedBy===void 0&&r.otherSE.point.events===o.otherSE.point.events&&r.segment.consume(o.segment)}}}getAvailableLinkedEvents(){let n=[];for(let e=0,r=this.point.events.length;e<r;e++){let s=this.point.events[e];s!==this&&!s.segment.ringOut&&s.segment.isInResult()&&n.push(s)}return n}getLeftmostComparator(n){let e=new Map,r=s=>{let o=s.otherSE;e.set(s,{sine:Oo(this.point,n.point,o.point),cosine:Co(this.point,n.point,o.point)})};return(s,o)=>{e.has(s)||r(s),e.has(o)||r(o);let{sine:i,cosine:a}=e.get(s),{sine:l,cosine:d}=e.get(o);return i>=0&&l>=0?a<d?1:a>d?-1:0:i<0&&l<0?a<d?-1:a>d?1:0:l<i?-1:l>i?1:0}}},Do=0,We=class t{static compare(n,e){let r=n.leftSE.point.x,s=e.leftSE.point.x,o=n.rightSE.point.x,i=e.rightSE.point.x;if(i<r)return 1;if(o<s)return-1;let a=n.leftSE.point.y,l=e.leftSE.point.y,d=n.rightSE.point.y,h=e.rightSE.point.y;if(r<s){if(l<a&&l<d)return 1;if(l>a&&l>d)return-1;let u=n.comparePoint(e.leftSE.point);if(u<0)return 1;if(u>0)return-1;let m=e.comparePoint(n.rightSE.point);return m!==0?m:-1}if(r>s){if(a<l&&a<h)return-1;if(a>l&&a>h)return 1;let u=e.comparePoint(n.leftSE.point);if(u!==0)return u;let m=n.comparePoint(e.rightSE.point);return m<0?1:m>0?-1:1}if(a<l)return-1;if(a>l)return 1;if(o<i){let u=e.comparePoint(n.rightSE.point);if(u!==0)return u}if(o>i){let u=n.comparePoint(e.rightSE.point);if(u<0)return 1;if(u>0)return-1}if(o!==i){let u=d-a,m=o-r,g=h-l,p=i-s;if(u>m&&g<p)return 1;if(u<m&&g>p)return-1}return o>i?1:o<i||d<h?-1:d>h?1:n.id<e.id?-1:n.id>e.id?1:0}constructor(n,e,r,s){this.id=++Do,this.leftSE=n,n.segment=this,n.otherSE=e,this.rightSE=e,e.segment=this,e.otherSE=n,this.rings=r,this.windings=s}static fromRing(n,e,r){let s,o,i,a=be.comparePoints(n,e);if(a<0)s=n,o=e,i=1;else if(a>0)s=e,o=n,i=-1;else throw new Error(`Tried to create degenerate segment at [${n.x}, ${n.y}]`);let l=new be(s,!0),d=new be(o,!1);return new t(l,d,[r],[i])}replaceRightSE(n){this.rightSE=n,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let n=this.leftSE.point.y,e=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:n<e?n:e},ur:{x:this.rightSE.point.x,y:n>e?n:e}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(n){return n.x===this.leftSE.point.x&&n.y===this.leftSE.point.y||n.x===this.rightSE.point.x&&n.y===this.rightSE.point.y}comparePoint(n){if(this.isAnEndpoint(n))return 0;let e=this.leftSE.point,r=this.rightSE.point,s=this.vector();if(e.x===r.x)return n.x===e.x?0:n.x<e.x?1:-1;let o=(n.y-e.y)/s.y,i=e.x+o*s.x;if(n.x===i)return 0;let a=(n.x-e.x)/s.x,l=e.y+a*s.y;return n.y===l?0:n.y<l?-1:1}getIntersection(n){let e=this.bbox(),r=n.bbox(),s=cn(e,r);if(s===null)return null;let o=this.leftSE.point,i=this.rightSE.point,a=n.leftSE.point,l=n.rightSE.point,d=dt(e,a)&&this.comparePoint(a)===0,h=dt(r,o)&&n.comparePoint(o)===0,u=dt(e,l)&&this.comparePoint(l)===0,m=dt(r,i)&&n.comparePoint(i)===0;if(h&&d)return m&&!u?i:!m&&u?l:null;if(h)return u&&o.x===l.x&&o.y===l.y?null:o;if(d)return m&&i.x===a.x&&i.y===a.y?null:a;if(m&&u)return null;if(m)return i;if(u)return l;let g=Fo(o,this.vector(),a,n.vector());return g===null||!dt(s,g)?null:ut.round(g.x,g.y)}split(n){let e=[],r=n.events!==void 0,s=new be(n,!0),o=new be(n,!1),i=this.rightSE;this.replaceRightSE(o),e.push(o),e.push(s);let a=new t(s,i,this.rings.slice(),this.windings.slice());return be.comparePoints(a.leftSE.point,a.rightSE.point)>0&&a.swapEvents(),be.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),r&&(s.checkForConsuming(),o.checkForConsuming()),e}swapEvents(){let n=this.rightSE;this.rightSE=this.leftSE,this.leftSE=n,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let e=0,r=this.windings.length;e<r;e++)this.windings[e]*=-1}consume(n){let e=this,r=n;for(;e.consumedBy;)e=e.consumedBy;for(;r.consumedBy;)r=r.consumedBy;let s=t.compare(e,r);if(s!==0){if(s>0){let o=e;e=r,r=o}if(e.prev===r){let o=e;e=r,r=o}for(let o=0,i=r.rings.length;o<i;o++){let a=r.rings[o],l=r.windings[o],d=e.rings.indexOf(a);d===-1?(e.rings.push(a),e.windings.push(l)):e.windings[d]+=l}r.rings=null,r.windings=null,r.consumedBy=e,r.leftSE.consumedBy=e.leftSE,r.rightSE.consumedBy=e.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let n=this.prev.consumedBy||this.prev;this._beforeState=n.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let n=this.beforeState();this._afterState={rings:n.rings.slice(0),windings:n.windings.slice(0),multiPolys:[]};let e=this._afterState.rings,r=this._afterState.windings,s=this._afterState.multiPolys;for(let a=0,l=this.rings.length;a<l;a++){let d=this.rings[a],h=this.windings[a],u=e.indexOf(d);u===-1?(e.push(d),r.push(h)):r[u]+=h}let o=[],i=[];for(let a=0,l=e.length;a<l;a++){if(r[a]===0)continue;let d=e[a],h=d.poly;if(i.indexOf(h)===-1)if(d.isExterior)o.push(h);else{i.indexOf(h)===-1&&i.push(h);let u=o.indexOf(d.poly);u!==-1&&o.splice(u,1)}}for(let a=0,l=o.length;a<l;a++){let d=o[a].multiPoly;s.indexOf(d)===-1&&s.push(d)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let n=this.beforeState().multiPolys,e=this.afterState().multiPolys;switch(Ee.type){case"union":{let r=n.length===0,s=e.length===0;this._isInResult=r!==s;break}case"intersection":{let r,s;n.length<e.length?(r=n.length,s=e.length):(r=e.length,s=n.length),this._isInResult=s===Ee.numMultiPolys&&r<s;break}case"xor":{let r=Math.abs(n.length-e.length);this._isInResult=r%2===1;break}case"difference":{let r=s=>s.length===1&&s[0].isSubject;this._isInResult=r(n)!==r(e);break}default:throw new Error(`Unrecognized operation type found ${Ee.type}`)}return this._isInResult}},Lt=class{constructor(n,e,r){if(!Array.isArray(n)||n.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=e,this.isExterior=r,this.segments=[],typeof n[0][0]!="number"||typeof n[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let s=ut.round(n[0][0],n[0][1]);this.bbox={ll:{x:s.x,y:s.y},ur:{x:s.x,y:s.y}};let o=s;for(let i=1,a=n.length;i<a;i++){if(typeof n[i][0]!="number"||typeof n[i][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let l=ut.round(n[i][0],n[i][1]);l.x===o.x&&l.y===o.y||(this.segments.push(We.fromRing(o,l,this)),l.x<this.bbox.ll.x&&(this.bbox.ll.x=l.x),l.y<this.bbox.ll.y&&(this.bbox.ll.y=l.y),l.x>this.bbox.ur.x&&(this.bbox.ur.x=l.x),l.y>this.bbox.ur.y&&(this.bbox.ur.y=l.y),o=l)}(s.x!==o.x||s.y!==o.y)&&this.segments.push(We.fromRing(o,s,this))}getSweepEvents(){let n=[];for(let e=0,r=this.segments.length;e<r;e++){let s=this.segments[e];n.push(s.leftSE),n.push(s.rightSE)}return n}},dn=class{constructor(n,e){if(!Array.isArray(n))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new Lt(n[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let r=1,s=n.length;r<s;r++){let o=new Lt(n[r],this,!1);o.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=o.bbox.ll.x),o.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=o.bbox.ll.y),o.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=o.bbox.ur.x),o.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=o.bbox.ur.y),this.interiorRings.push(o)}this.multiPoly=e}getSweepEvents(){let n=this.exteriorRing.getSweepEvents();for(let e=0,r=this.interiorRings.length;e<r;e++){let s=this.interiorRings[e].getSweepEvents();for(let o=0,i=s.length;o<i;o++)n.push(s[o])}return n}},Nt=class{constructor(n,e){if(!Array.isArray(n))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof n[0][0][0]=="number"&&(n=[n])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let r=0,s=n.length;r<s;r++){let o=new dn(n[r],this);o.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=o.bbox.ll.x),o.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=o.bbox.ll.y),o.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=o.bbox.ur.x),o.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=o.bbox.ur.y),this.polys.push(o)}this.isSubject=e}getSweepEvents(){let n=[];for(let e=0,r=this.polys.length;e<r;e++){let s=this.polys[e].getSweepEvents();for(let o=0,i=s.length;o<i;o++)n.push(s[o])}return n}},un=class t{static factory(n){let e=[];for(let r=0,s=n.length;r<s;r++){let o=n[r];if(!o.isInResult()||o.ringOut)continue;let i=null,a=o.leftSE,l=o.rightSE,d=[a],h=a.point,u=[];for(;i=a,a=l,d.push(a),a.point!==h;)for(;;){let m=a.getAvailableLinkedEvents();if(m.length===0){let f=d[0].point,x=d[d.length-1].point;throw new Error(`Unable to complete output ring starting at [${f.x}, ${f.y}]. Last matching segment found ends at [${x.x}, ${x.y}].`)}if(m.length===1){l=m[0].otherSE;break}let g=null;for(let f=0,x=u.length;f<x;f++)if(u[f].point===a.point){g=f;break}if(g!==null){let f=u.splice(g)[0],x=d.splice(f.index);x.unshift(x[0].otherSE),e.push(new t(x.reverse()));continue}u.push({index:d.length,point:a.point});let p=a.getLeftmostComparator(i);l=m.sort(p)[0].otherSE;break}e.push(new t(d))}return e}constructor(n){this.events=n;for(let e=0,r=n.length;e<r;e++)n[e].segment.ringOut=this;this.poly=null}getGeom(){let n=this.events[0].point,e=[n];for(let d=1,h=this.events.length-1;d<h;d++){let u=this.events[d].point,m=this.events[d+1].point;ir(u,n,m)!==0&&(e.push(u),n=u)}if(e.length===1)return null;let r=e[0],s=e[1];ir(r,n,s)===0&&e.shift(),e.push(e[0]);let o=this.isExteriorRing()?1:-1,i=this.isExteriorRing()?0:e.length-1,a=this.isExteriorRing()?e.length:-1,l=[];for(let d=i;d!=a;d+=o)l.push([e[d].x,e[d].y]);return l}isExteriorRing(){if(this._isExteriorRing===void 0){let n=this.enclosingRing();this._isExteriorRing=n?!n.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let n=this.events[0];for(let s=1,o=this.events.length;s<o;s++){let i=this.events[s];be.compare(n,i)>0&&(n=i)}let e=n.segment.prevInResult(),r=e?e.prevInResult():null;for(;;){if(!e)return null;if(!r)return e.ringOut;if(r.ringOut!==e.ringOut)return r.ringOut.enclosingRing()!==e.ringOut?e.ringOut:e.ringOut.enclosingRing();e=r.prevInResult(),r=e?e.prevInResult():null}}},zt=class{constructor(n){this.exteriorRing=n,n.poly=this,this.interiorRings=[]}addInterior(n){this.interiorRings.push(n),n.poly=this}getGeom(){let n=[this.exteriorRing.getGeom()];if(n[0]===null)return null;for(let e=0,r=this.interiorRings.length;e<r;e++){let s=this.interiorRings[e].getGeom();s!==null&&n.push(s)}return n}},hn=class{constructor(n){this.rings=n,this.polys=this._composePolys(n)}getGeom(){let n=[];for(let e=0,r=this.polys.length;e<r;e++){let s=this.polys[e].getGeom();s!==null&&n.push(s)}return n}_composePolys(n){let e=[];for(let r=0,s=n.length;r<s;r++){let o=n[r];if(!o.poly)if(o.isExteriorRing())e.push(new zt(o));else{let i=o.enclosingRing();i.poly||e.push(new zt(i)),i.poly.addInterior(o)}}return e}},fn=class{constructor(n){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:We.compare;this.queue=n,this.tree=new gn.default(e),this.segments=[]}process(n){let e=n.segment,r=[];if(n.consumedBy)return n.isLeft?this.queue.remove(n.otherSE):this.tree.remove(e),r;let s=n.isLeft?this.tree.add(e):this.tree.find(e);if(!s)throw new Error(`Unable to find segment #${e.id} [${e.leftSE.point.x}, ${e.leftSE.point.y}] -> [${e.rightSE.point.x}, ${e.rightSE.point.y}] in SweepLine tree.`);let o=s,i=s,a,l;for(;a===void 0;)o=this.tree.prev(o),o===null?a=null:o.key.consumedBy===void 0&&(a=o.key);for(;l===void 0;)i=this.tree.next(i),i===null?l=null:i.key.consumedBy===void 0&&(l=i.key);if(n.isLeft){let d=null;if(a){let u=a.getIntersection(e);if(u!==null&&(e.isAnEndpoint(u)||(d=u),!a.isAnEndpoint(u))){let m=this._splitSafely(a,u);for(let g=0,p=m.length;g<p;g++)r.push(m[g])}}let h=null;if(l){let u=l.getIntersection(e);if(u!==null&&(e.isAnEndpoint(u)||(h=u),!l.isAnEndpoint(u))){let m=this._splitSafely(l,u);for(let g=0,p=m.length;g<p;g++)r.push(m[g])}}if(d!==null||h!==null){let u=null;d===null?u=h:h===null?u=d:u=be.comparePoints(d,h)<=0?d:h,this.queue.remove(e.rightSE),r.push(e.rightSE);let m=e.split(u);for(let g=0,p=m.length;g<p;g++)r.push(m[g])}r.length>0?(this.tree.remove(e),r.push(n)):(this.segments.push(e),e.prev=a)}else{if(a&&l){let d=a.getIntersection(l);if(d!==null){if(!a.isAnEndpoint(d)){let h=this._splitSafely(a,d);for(let u=0,m=h.length;u<m;u++)r.push(h[u])}if(!l.isAnEndpoint(d)){let h=this._splitSafely(l,d);for(let u=0,m=h.length;u<m;u++)r.push(h[u])}}}this.tree.remove(e)}return r}_splitSafely(n,e){this.tree.remove(n);let r=n.rightSE;this.queue.remove(r);let s=n.split(e);return s.push(r),n.consumedBy===void 0&&this.tree.add(n),s}},cr=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,Ho=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6,mn=class{run(n,e,r){Ee.type=n,ut.reset();let s=[new Nt(e,!0)];for(let u=0,m=r.length;u<m;u++)s.push(new Nt(r[u],!1));if(Ee.numMultiPolys=s.length,Ee.type==="difference"){let u=s[0],m=1;for(;m<s.length;)cn(s[m].bbox,u.bbox)!==null?m++:s.splice(m,1)}if(Ee.type==="intersection")for(let u=0,m=s.length;u<m;u++){let g=s[u];for(let p=u+1,f=s.length;p<f;p++)if(cn(g.bbox,s[p].bbox)===null)return[]}let o=new gn.default(be.compare);for(let u=0,m=s.length;u<m;u++){let g=s[u].getSweepEvents();for(let p=0,f=g.length;p<f;p++)if(o.insert(g[p]),o.size>cr)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let i=new fn(o),a=o.size,l=o.pop();for(;l;){let u=l.key;if(o.size===a){let g=u.segment;throw new Error(`Unable to pop() ${u.isLeft?"left":"right"} SweepEvent [${u.point.x}, ${u.point.y}] from segment #${g.id} [${g.leftSE.point.x}, ${g.leftSE.point.y}] -> [${g.rightSE.point.x}, ${g.rightSE.point.y}] from queue.`)}if(o.size>cr)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(i.segments.length>Ho)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let m=i.process(u);for(let g=0,p=m.length;g<p;g++){let f=m[g];f.consumedBy===void 0&&o.insert(f)}a=o.size,l=o.pop()}ut.reset();let d=un.factory(i.segments);return new hn(d).getGeom()}},Ee=new mn,jo=function(t){for(var n=arguments.length,e=new Array(n>1?n-1:0),r=1;r<n;r++)e[r-1]=arguments[r];return Ee.run("union",t,e)},Yo=function(t){for(var n=arguments.length,e=new Array(n>1?n-1:0),r=1;r<n;r++)e[r-1]=arguments[r];return Ee.run("intersection",t,e)},Uo=function(t){for(var n=arguments.length,e=new Array(n>1?n-1:0),r=1;r<n;r++)e[r-1]=arguments[r];return Ee.run("xor",t,e)},qo=function(t){for(var n=arguments.length,e=new Array(n>1?n-1:0),r=1;r<n;r++)e[r-1]=arguments[r];return Ee.run("difference",t,e)},Go={union:jo,intersection:Yo,xor:Uo,difference:qo};dr.exports=Go});import{deflateRawSync as nc,inflateRawSync as go}from"node:zlib";var j=(t,n)=>[t[0]-n[0],t[1]-n[1]],ee=(t,n)=>[t[0]+n[0],t[1]+n[1]],K=(t,n)=>[t[0]*n,t[1]*n],ve=(t,n)=>t[0]*n[0]+t[1]*n[1],se=(t,n)=>t[0]*n[1]-t[1]*n[0],rn=t=>Math.hypot(t[0],t[1]),ae=(t,n)=>rn(j(t,n)),ce=t=>{let n=rn(t);return n<1e-6?[0,0]:[t[0]/n,t[1]/n]},oe=(t,n)=>[t[0]-n[0],t[1]-n[1],t[2]-n[2]],Qn=(t,n)=>[t[0]+n[0],t[1]+n[1],t[2]+n[2]],on=(t,n)=>[t[0]*n,t[1]*n,t[2]*n],ie=(t,n)=>t[0]*n[0]+t[1]*n[1]+t[2]*n[2],le=(t,n)=>[t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0]],Le=t=>Math.hypot(t[0],t[1],t[2]),Me=(t,n)=>Le(oe(t,n)),pt=t=>{let n=Le(t);return n<1e-6?[0,0,0]:[t[0]/n,t[1]/n,t[2]/n]},Te={r:[1,0,0,0,1,0,0,0,1],t:[0,0,0]};function xe(t,n){let e=t.r;return[e[0]*n[0]+e[1]*n[1]+e[2]*n[2]+t.t[0],e[3]*n[0]+e[4]*n[1]+e[5]*n[2]+t.t[1],e[6]*n[0]+e[7]*n[1]+e[8]*n[2]+t.t[2]]}function er(t,n){let e=t.r;return[e[0]*n[0]+e[1]*n[1]+e[2]*n[2],e[3]*n[0]+e[4]*n[1]+e[5]*n[2],e[6]*n[0]+e[7]*n[1]+e[8]*n[2]]}function Re(t,n){let e=t.r,r=n.r;return{r:[e[0]*r[0]+e[1]*r[3]+e[2]*r[6],e[0]*r[1]+e[1]*r[4]+e[2]*r[7],e[0]*r[2]+e[1]*r[5]+e[2]*r[8],e[3]*r[0]+e[4]*r[3]+e[5]*r[6],e[3]*r[1]+e[4]*r[4]+e[5]*r[7],e[3]*r[2]+e[4]*r[5]+e[5]*r[8],e[6]*r[0]+e[7]*r[3]+e[8]*r[6],e[6]*r[1]+e[7]*r[4]+e[8]*r[7],e[6]*r[2]+e[7]*r[5]+e[8]*r[8]],t:xe(t,n.t)}}function Ne(t,n,e){let[r,s,o]=pt(n),i=Math.cos(e),a=Math.sin(e),l=1-i,d=[i+r*r*l,r*s*l-o*a,r*o*l+s*a,s*r*l+o*a,i+s*s*l,s*o*l-r*a,o*r*l-s*a,o*s*l+r*a,i+o*o*l],h=xe({r:d,t:[0,0,0]},t);return{r:d,t:oe(t,h)}}function Vt(t){return{r:[1,0,0,0,1,0,0,0,1],t}}var ke=(t,n=0)=>[t[0],t[1],n];var jt=nn(Ot(),1);var gt=new Set,xn=[],bn=!1,gr=0,$n=0;function Sn(t,n,e=2){let r=n&&n.length,s=r?n[0]*e:t.length;gt.size&&gt.clear(),gr=$n=0;let o=xr(t,0,s,e,!0),i=[];if(!o||o.next===o.prev)return i;let a=0,l=0,d=0;if(r&&(o=Qo(t,n,o,e)),t.length>80*e){a=t[0],l=t[1];let h=a,u=l;for(let m=e;m<s;m+=e){let g=t[m],p=t[m+1];g<a&&(a=g),p<l&&(l=p),g>h&&(h=g),p>u&&(u=p)}d=Math.max(h-a,u-l),d=d!==0?32767/d:0}for(ur(o,i,a,l,d);xn.length;)ur(xn.pop(),i,a,l,d);return i}function xr(t,n,e,r,s){let o=null,i=us(t,n,e,r);if(gr+=s?Math.abs(i):-Math.abs(i),s===i>0)for(let a=n;a<e;a+=r)o=mr(a/r|0,t[a],t[a+1],o);else for(let a=e-r;a>=n;a-=r)o=mr(a/r|0,t[a],t[a+1],o);return o&&xt(o,o.next)&&(yt(o),o=o.next),o}function He(t,n=t){let e=n===t,r=t,s;do s=!1,r!==r.next&&(gt.size===0||!gt.has(r))&&(xt(r,r.next)||te(r.prev,r,r.next)===0)?((e||r===n)&&(n=r.prev),bn=!0,yt(r),r=r.prev,s=!0):(e||r!==n)&&(r=r.next,s=!e);while(s||r!==n);return n}function ur(t,n,e,r,s){s&&is(t,e,r,s);let o=t,i=!1,a=s?Xo(t):!1,l=0;for(;t.prev!==t.next;){let d=t.prev,h=t.next,u=te(d,t,h);if(u<0&&(a||(s?Zo(t,e,r,s):Wo(t)))){n.push(d.i,t.i,h.i),l-=u,yt(t),t=h,o=h;continue}if(a=!1,t=h,t===o){if(bn=!1,t=He(t),bn){o=t;continue}if(!i){t=Jo(t,n),o=t,i=!0;continue}Ko(t);break}}$n+=l}function Xo(t){let n=t;do{if(te(n.prev,n,n.next)>=0)return!1;n=n.next}while(n!==t);return!0}function Wo(t){let n=t.prev,e=t,r=t.next,s=n.x,o=e.x,i=r.x,a=n.y,l=e.y,d=r.y,h=Math.min(s,o,i),u=Math.min(a,l,d),m=Math.max(s,o,i),g=Math.max(a,l,d),p=r.next;for(;p!==n;){if(p.x>=h&&p.x<=m&&p.y>=u&&p.y<=g&&!(s===p.x&&a===p.y)&&Ht(s,a,o,l,i,d,p.x,p.y)&&te(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Zo(t,n,e,r){let s=t.prev,o=t,i=t.next,a=s.x,l=o.x,d=i.x,h=s.y,u=o.y,m=i.y,g=Math.min(a,l,d),p=Math.min(h,u,m),f=Math.max(a,l,d),x=Math.max(h,u,m),w=kn(g,p,n,e,r),k=kn(f,x,n,e,r),$=t.prevZ;for(;$&&$.z>=w;){if($.x>=g&&$.x<=f&&$.y>=p&&$.y<=x&&$!==i&&!(a===$.x&&h===$.y)&&Ht(a,h,l,u,d,m,$.x,$.y)&&te($.prev,$,$.next)>=0)return!1;$=$.prevZ}let b=t.nextZ;for(;b&&b.z<=k;){if(b.x>=g&&b.x<=f&&b.y>=p&&b.y<=x&&b!==i&&!(a===b.x&&h===b.y)&&Ht(a,h,l,u,d,m,b.x,b.y)&&te(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Jo(t,n){let e=t,r=!1;do{let s=e.prev,o=e.next.next;wr(s,e,e.next,o,!1)&&bt(s,o)&&bt(o,s)&&(n.push(s.i,e.i,o.i),$n+=Math.abs(te(s,e,o)),yt(e),yt(e.next),e=t=o,r=!0),e=e.next}while(e!==t);return r?He(e):e}function Ko(t){let n=t;do{let e=n.next.next;for(;e!==n.prev;){if(n.i!==e.i&&cs(n,e)){let r=vr(n,e);n=He(n,n.next),r=He(r,r.next),xn.push(r,n);return}e=e.next}n=n.next}while(n!==t)}var yn=!1;function Qo(t,n,e,r){let s=[];for(let o=0,i=n.length;o<i;o++){let a=n[o]*r,l=o<i-1?n[o+1]*r:t.length,d=xr(t,a,l,r,!1);d===d.next&&gt.add(d),s.push(ls(d))}s.sort(es),ns(t.length/r,n.length),yr(e,e),yn=!0;for(let o=0;o<s.length;o++)e=ts(s[o],e);return yn=!1,He(e)}function es(t,n){return t.x-n.x||t.y-n.y||(t.next.y-t.y)/(t.next.x-t.x)-(n.next.y-n.y)/(n.next.x-n.x)}function ts(t,n){let e=os(t,n);if(!e)return n;let r=vr(e,t),s=r.next;yr(e,s.next),He(r.prev,r);let o=e.prev;return te(o,e,t)===0&&(o.x-e.x)*(t.x-e.x)+(o.y-e.y)*(t.y-e.y)<0?e:He(e,e.next)}var br=16,re=new Float64Array(0),Dt=0,wn=[],vn=[];function ns(t,n){let e=Math.ceil((t+2*n)/br)+n+2;re.length<e*4&&(re=new Float64Array(e*4)),Dt=0}function yr(t,n){let e=t;do{let r=Dt++;wn[r]=e;let s=e.x,o=e.y,i=e.x,a=e.y,l=0;do{let h=e.next;e.z=r,h.x<s&&(s=h.x),h.x>i&&(i=h.x),h.y<o&&(o=h.y),h.y>a&&(a=h.y),e=h}while(++l<br&&e!==n);vn[r]=e;let d=r*4;re[d]=s,re[d+1]=o,re[d+2]=i,re[d+3]=a}while(e!==n)}function rs(t,n){let e=t.z*4;n.x<re[e]&&(re[e]=n.x),n.y<re[e+1]&&(re[e+1]=n.y),n.x>re[e+2]&&(re[e+2]=n.x),n.y>re[e+3]&&(re[e+3]=n.y)}function hr(t){let n=vn[t];for(;n.prev.next!==n;)n=n.next;return vn[t]=n,n}function fr(t){let n=wn[t];for(;n.prev.next!==n;)n=n.next;return wn[t]=n,n}function os(t,n){let e=n,r=t.x,s=t.y,o=-1/0,i;if(xt(t,e))return e;for(let m=0,g=0;m<Dt;m++,g+=4){if(s<re[g+1]||s>re[g+3]||re[g]>r||re[g+2]<=o)continue;let p=hr(m);e=fr(m);do{if(xt(t,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>o&&(o=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==p)}if(!i)return null;let a=i.x,l=i.y,d=Math.min(s,l),h=Math.max(s,l),u=1/0;for(let m=0,g=0;m<Dt;m++,g+=4){if(re[g+2]<a||re[g]>r||re[g+3]<d||re[g+1]>h)continue;let p=hr(m);e=fr(m);do{if(r>=e.x&&e.x>=a&&r!==e.x&&Ht(s<l?r:o,s,a,l,s<l?o:r,s,e.x,e.y)){let f=Math.abs(s-e.y)/(r-e.x);(bt(e,t)||e.y===s&&e.next.y===s&&e.next.x>r)&&(f<u||f===u&&(e.x>i.x||e.x===i.x&&ss(i,e)))&&(i=e,u=f)}e=e.next}while(e!==p)}return i}function ss(t,n){return te(t.prev,t,n.prev)<0&&te(n.next,t,t.next)<0}var me=[],Ze=[],De=new Uint32Array(0),ft=new Uint32Array(0),mt=new Uint32Array(256);function is(t,n,e,r){let s=t,o=0;do s.z=kn(s.x,s.y,n,e,r),me[o++]=s,s=s.next;while(s!==t);as(o);let i=null;for(let a=0;a<o;a++){let l=me[a];l.prevZ=i,i&&(i.nextZ=l),i=l}i.nextZ=null,me.fill(null,0,o),Ze.fill(null,0,o)}function as(t){if(t<=32){for(let n=1;n<t;n++){let e=me[n],r=e.z,s=n-1;for(;s>=0&&me[s].z>r;)me[s+1]=me[s],s--;me[s+1]=e}return}De.length<t&&(De=new Uint32Array(t),ft=new Uint32Array(t),Ze=new Array(t));for(let n=0;n<t;n++)De[n]=me[n].z;Ct(t,me,De,Ze,ft,0),Ct(t,Ze,ft,me,De,8),Ct(t,me,De,Ze,ft,16),Ct(t,Ze,ft,me,De,24)}function Ct(t,n,e,r,s,o){mt.fill(0);for(let a=0;a<t;a++)mt[e[a]>>>o&255]++;let i=0;for(let a=0;a<256;a++){let l=mt[a];mt[a]=i,i+=l}for(let a=0;a<t;a++){let l=e[a],d=mt[l>>>o&255]++;r[d]=n[a],s[d]=l}}function kn(t,n,e,r,s){return t=(t-e)*s|0,n=(n-r)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t|n<<1}function ls(t){let n=t,e=t;do(n.x<e.x||n.x===e.x&&n.y<e.y)&&(e=n),n=n.next;while(n!==t);return e}function Ht(t,n,e,r,s,o,i,a){return(s-i)*(n-a)>=(t-i)*(o-a)&&(t-i)*(r-a)>=(e-i)*(n-a)&&(e-i)*(o-a)>=(s-i)*(r-a)}function cs(t,n){let e=xt(t,n)&&te(t.prev,t,t.next)>0&&te(n.prev,n,n.next)>0;return t.next.i!==n.i&&(e||bt(t,n)&&bt(n,t)&&(te(t.prev,t,n.prev)!==0||te(t,n.prev,n)!==0))&&!ps(t,n)&&(e||ds(t,n))}function te(t,n,e){return(n.y-t.y)*(e.x-n.x)-(n.x-t.x)*(e.y-n.y)}function xt(t,n){return t.x===n.x&&t.y===n.y}function wr(t,n,e,r,s=!0){let o=te(t,n,e),i=te(t,n,r),a=te(e,r,t),l=te(e,r,n);return(o>0&&i<0||o<0&&i>0)&&(a>0&&l<0||a<0&&l>0)?!0:s?!!(o===0&&Ft(t,e,n)||i===0&&Ft(t,r,n)||a===0&&Ft(e,t,r)||l===0&&Ft(e,n,r)):!1}function Ft(t,n,e){return n.x<=Math.max(t.x,e.x)&&n.x>=Math.min(t.x,e.x)&&n.y<=Math.max(t.y,e.y)&&n.y>=Math.min(t.y,e.y)}function ps(t,n){let e=Math.min(t.x,n.x),r=Math.max(t.x,n.x),s=Math.min(t.y,n.y),o=Math.max(t.y,n.y),i=t;do{let a=i.next;if(i.x>r&&a.x>r||i.x<e&&a.x<e||i.y>o&&a.y>o||i.y<s&&a.y<s){i=a;continue}if(i.i!==t.i&&a.i!==t.i&&i.i!==n.i&&a.i!==n.i&&wr(i,a,t,n))return!0;i=a}while(i!==t);return!1}function bt(t,n){return te(t.prev,t,t.next)<0?te(t,n,t.next)>=0&&te(t,t.prev,n)>=0:te(t,n,t.prev)<0||te(t,t.next,n)<0}function ds(t,n){let e=t,r=!1,s=(t.x+n.x)/2,o=(t.y+n.y)/2;do{let i=e.next;e.y>o!=i.y>o&&s<(i.x-e.x)*(o-e.y)/(i.y-e.y)+e.x&&(r=!r),e=i}while(e!==t);return r}function vr(t,n){let e=En(t.i,t.x,t.y),r=En(n.i,n.x,n.y),s=t.next,o=n.prev;return t.next=n,n.prev=t,e.next=s,s.prev=e,r.next=e,e.prev=r,o.next=r,r.prev=o,r}function mr(t,n,e,r){let s=En(t,n,e);return r?(s.next=r.next,s.prev=r,r.next.prev=s,r.next=s):(s.prev=s,s.next=s),s}function yt(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ),yn&&rs(t.prev,t.next)}function En(t,n,e){return{i:t,x:n,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function us(t,n,e,r){let s=t[n+1],o=0;for(let i=n,a=e-r;i<e;i+=r)o+=(t[a]-t[i])*(t[i+1]-s+(t[a+1]-s)),a=i;return o}function Yt(t){let n=0;for(let e=0;e<t.length;e++){let r=t[e],s=t[(e+1)%t.length];n+=r[0]*s[1]-s[0]*r[1]}return n/2}var he=t=>Math.abs(Yt(t));function Pn(t){return Yt(t)<0?[...t].reverse():t}function Ut(t){let n=0,e=0,r=0;for(let s=0;s<t.length;s++){let o=t[s],i=t[(s+1)%t.length],a=o[0]*i[1]-i[0]*o[1];n+=(o[0]+i[0])*a,e+=(o[1]+i[1])*a,r+=a}if(Math.abs(r)<1e-6){let s=t.reduce((o,i)=>ee(o,i),[0,0]);return K(s,1/t.length)}return[n/(3*r),e/(3*r)]}function ge(t){let n=1/0,e=1/0,r=-1/0,s=-1/0;for(let[o,i]of t)o<n&&(n=o),i<e&&(e=i),o>r&&(r=o),i>s&&(s=i);return{minX:n,minY:e,maxX:r,maxY:s,w:r-n,h:s-e}}function wt(t,n,e){let r=j(e,n),s=ve(r,r);if(s<1e-6)return ae(t,n);let o=Math.max(0,Math.min(1,ve(j(t,n),r)/s));return ae(t,ee(n,K(r,o)))}function Je(t,n,e,r=.001){for(let s=0;s<t.length;s++){let o=t[s],i=t[(s+1)%t.length];if(wt(n,o,i)<r&&wt(e,o,i)<r)return!0}return!1}function hs(t){let n=0;for(let e=0;e<t.length;e++){let r=t[e],s=t[(e+1)%t.length],o=t[(e+2)%t.length],i=se(j(s,r),j(o,s));if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}function kt(t){let n=t.length;for(let e=0;e<n;e++){let r=t[e],s=t[(e+1)%n];for(let o=e+2;o<n;o++){if(e===0&&o===n-1)continue;let i=t[o],a=t[(o+1)%n];if(fs(r,s,i,a))return!1}}return!0}function fs(t,n,e,r){let s=se(j(n,t),j(e,t)),o=se(j(n,t),j(r,t)),i=se(j(r,e),j(t,e)),a=se(j(r,e),j(n,e));return s*o<-1e-9&&i*a<-1e-9}function Et(t,n){let e=Pn(qt(t));if(!hs(e)){let i=Ut(e),a=Math.max(...e.map(d=>ae(d,i))),l=Math.max(0,1-n/Math.max(a,1e-6));return e.map(d=>ee(i,K(j(d,i),l)))}let r=e.length,s=[];for(let i=0;i<r;i++){let a=e[i],l=e[(i+1)%r],d=ce(j(l,a)),h=[-d[1],d[0]];s.push({o:ee(a,K(h,n)),u:d})}let o=[];for(let i=0;i<r;i++){let a=s[(i-1+r)%r],l=s[i],d=se(a.u,l.u);if(Math.abs(d)<1e-9){o.push(l.o);continue}let h=se(j(l.o,a.o),l.u)/d;o.push(ee(a.o,K(a.u,h)))}return Yt(o)>0?o:[]}function qt(t,n=1e-7){let e=[];for(let r of t)e.length&&ae(e[e.length-1],r)<n||e.push(r);return e.length>1&&ae(e[0],e[e.length-1])<n&&e.pop(),e}var kr=t=>Math.round(t*1e5)/1e5,vt=t=>{let n=t.map(e=>[kr(e[0]),kr(e[1])]);return[[[...n,n[0]]]]};function An(t){let n=0;for(let e of t)e.forEach((r,s)=>{let o=r.slice(0,-1);n+=(s===0?1:-1)*he(o)});return n}function $t(t,n){try{return An(jt.default.intersection(vt(t),vt(n)))}catch{return 0}}function St(t,n){try{return An(jt.default.difference(vt(t),vt(n)))}catch{return he(t)}}function Er(t){if(!t.length)return 0;try{let[n,...e]=t.map(vt);return An(jt.default.union(n,...e))}catch{return t.reduce((n,e)=>n+he(e),0)}}function Mt(t){return Sn(t.flat())}var je="fold-engine/pattern@1";var Ye=(t,n,e,r)=>[[t,n],[e,n],[e,r],[t,r]];function Tn(t,n,e,r=6){if(e<=0)return t;let s=t.length,o=[];for(let i=0;i<s;i++){let a=t[i];if(!n.includes(i)){o.push(a);continue}let l=t[(i-1+s)%s],d=t[(i+1)%s],h=ce(j(l,a)),u=ce(j(d,a)),m=Math.max(-1,Math.min(1,ve(h,u))),g=Math.acos(m);if(g<.001||Math.abs(g-Math.PI)<.001){o.push(a);continue}let p=g/2,f=e/Math.tan(p),x=.49*Math.min(ae(l,a),ae(d,a)),w=e;f>x&&(f=x,w=f*Math.tan(p));let k=ce(ee(h,u)),$=ee(a,K(k,w/Math.sin(p))),b=ee(a,K(h,f)),A=ee(a,K(u,f)),_=Math.atan2(b[1]-$[1],b[0]-$[0]),B=Math.atan2(A[1]-$[1],A[0]-$[0])-_;for(;B>Math.PI;)B-=2*Math.PI;for(;B<-Math.PI;)B+=2*Math.PI;o.push(b);for(let H=1;H<r;H++){let Z=_+B*H/r;o.push([$[0]+w*Math.cos(Z),$[1]+w*Math.sin(Z)])}o.push(A)}return qt(o)}function _e(t,n,e,r,s={}){let o=ce(j(n,t)),i=ce(e),a=ee(t,K(o,s.insetA??0)),l=j(n,K(o,s.insetB??0)),d=ee(j(l,K(o,s.taperB??0)),K(i,r)),h=ee(ee(a,K(o,s.taperA??0)),K(i,r)),u=[a,l,d,h];return s.radius&&(u=Tn(u,[2,3],s.radius)),{outline:u,hinge:{a,b:l}}}function $r(t,n,e,r){let s=ce(j(n,t)),o=ce(e),i=ae(t,n),a=i/(2*Math.tan(Math.PI/r)),l=K(ee(t,n),.5),d=ee(l,K(o,a)),h=i/(2*Math.sin(Math.PI/r)),u=[];for(let m=0;m<r;m++){let g=-Math.PI/2-Math.PI/r+m*2*Math.PI/r,p=h*Math.cos(g),f=h*Math.sin(g);u.push(ee(d,ee(K(s,p),K(o,f))))}return{outline:u,center:d,apothem:a}}var $e=class{panels=[];seams=[];glue=[];pieces=[];steps=[];expect={};notes=[];add(n){let e={...n,outline:Pn(qt(n.outline))};if(this.panels.some(r=>r.id===e.id))throw new Error(`Duplicate panel id ${e.id}`);return this.panels.push(e),e}get(n){let e=this.panels.find(r=>r.id===n);if(!e)throw new Error(`No panel ${n}`);return e}step(n){let e=this.steps.length+1;return this.steps.push({n:e,label:n}),e}finish(n,e,r,s,o){return{format:je,name:n,template:e,params:r,units:"mm",material:s,panels:this.panels,seams:this.seams,glue:this.glue,pieces:this.pieces,steps:this.steps,expect:this.expect,view:o,notes:this.notes.length?this.notes:void 0}}};function Ke(t){let{b:n,piece:e,prefix:r,height:s,y0:o}=t,i=[],a=t.x0;for(let g of t.widths)i.push(a),a+=g;let l=t.widths.map((g,p)=>`${r}${p}`),d=t.widths.length,h=(g,p)=>{let f=i[g],x=i[g]+t.widths[g],w;if(p!==void 0){let k=p<g?f:x;w={a:[k,o],b:[k,o+s]}}n.add({id:l[g],label:t.labels[g],role:"wall",piece:e,outline:Ye(f,o,x,o+s),parent:p!==void 0?l[p]:void 0,hinge:w,angle:p!==void 0?t.angle:void 0,step:p!==void 0?t.stepWalls:void 0})};h(t.root);for(let g=t.root-1;g>=0;g--)h(g,g+1);for(let g=t.root+1;g<d;g++)h(g,g-1);let u=_e([i[0],o+s],[i[0],o],[-1,0],t.glueWidth,{taperA:t.glueTaper,taperB:t.glueTaper});n.add({id:`${r}glue`,label:"Glue flap",role:"glue",piece:e,outline:u.outline,parent:l[0],hinge:u.hinge,angle:t.angle,step:t.stepGlue,layer:1}),n.glue.push({flap:`${r}glue`,target:l[d-1]});let m=i[d-1]+t.widths[d-1];return n.seams.push({label:"Closing corner",a:{panel:l[d-1],a:[m,o],b:[m,o+s]},b:{panel:l[0],a:[i[0],o],b:[i[0],o+s]}}),{xs:i,ids:l,right:m}}function Qe(t){let{b:n,piece:e,prefix:r,x0:s,y0:o,a:i,bb:a,t:l}=t,d=t.labels??{},h=`${r}base`;n.add({id:h,label:d.base??"Base",role:"base",piece:e,outline:Ye(s,o,s+i,o+a)}),n.add({id:`${r}front`,label:d.front??"Front",role:"wall",piece:e,outline:Ye(s,o-t.hFront,s+i,o),parent:h,hinge:{a:[s,o],b:[s+i,o]},angle:90,step:t.stepWalls});let u=Ye(s,o+a,s+i,o+a+t.hBack);t.backRadius&&(u=Tn(u,[2,3],t.backRadius)),n.add({id:`${r}back`,label:d.back??"Back",role:"wall",piece:e,outline:u,parent:h,hinge:{a:[s,o+a],b:[s+i,o+a]},angle:90,step:t.stepWalls});let m=t.hSide,g=t.slopedSides?t.hFront:m,p=m,f=[[s,o],[s,o+a],[s-p,o+a],[s-g,o]],x=[[s+i,o],[s+i+g,o],[s+i+p,o+a],[s+i,o+a]];for(let[w,k,$]of[["left",f,-1],["right",x,1]]){let b=`${r}${w}`;n.add({id:b,label:(w==="left"?d.left:d.right)??(w==="left"?"Left side":"Right side"),role:"wall",piece:e,outline:k,parent:h,hinge:{a:[s+($>0?i:0),o],b:[s+($>0?i:0),o+a]},angle:90,step:t.stepWalls});let A=s+($>0?i:0),_=Math.min(t.glueWidth,i*.45),D=Math.min(_*.5,4),B=l*1.5,H=[A,o],Z=[A+$*g,o],G=_e(H,Z,[0,-1],_,{insetB:B,taperB:D,taperA:0});n.add({id:`${b}-glueF`,label:"Corner glue flap",role:"glue",piece:e,outline:G.outline,parent:b,hinge:G.hinge,angle:90,step:t.stepFlaps,layer:1}),n.glue.push({flap:`${b}-glueF`,target:`${r}front`});let S=[A,o+a],q=[A+$*p,o+a],Y=_e(S,q,[0,1],_,{insetB:B,taperB:D,taperA:0});n.add({id:`${b}-glueB`,label:"Corner glue flap",role:"glue",piece:e,outline:Y.outline,parent:b,hinge:Y.hinge,angle:90,step:t.stepFlaps,layer:1}),n.glue.push({flap:`${b}-glueB`,target:`${r}back`})}return{base:h,cx:s+i/2,cy:o+a/2}}var Sr=[{name:"thickness",type:"number",unit:"mm",default:.4,min:.1,max:3,description:"Board thickness (caliper). Paper 0.1, cardstock 0.3, folding carton 0.4-0.6, E-flute 1.5."},{name:"finish",type:"enum",default:"kraft",options:["kraft","white","black"],description:"Board colour, used by the 3D preview."}];function Mr(t,n={}){let e=[...t.params,...Sr],r={},s=[],o=new Set(e.map(i=>i.name));for(let i of Object.keys(n))o.has(i)||s.push(`Unknown parameter "${i}" for ${t.id}. Known: ${[...o].join(", ")}.`);for(let i of e){let a=n[i.name];if(a==null||a===""){r[i.name]=i.default;continue}if(i.type==="enum"){let d=String(a);i.options.includes(d)||s.push(`${i.name} must be one of ${i.options.join(", ")} (got "${d}").`),r[i.name]=d;continue}let l=Number(a);if(!Number.isFinite(l)){s.push(`${i.name} must be a number (got "${a}").`);continue}i.type==="integer"&&!Number.isInteger(l)&&s.push(`${i.name} must be a whole number (got ${l}).`),i.min!==void 0&&l<i.min&&s.push(`${i.name} = ${l}${i.unit??""} is below the minimum ${i.min}${i.unit??""}.`),i.max!==void 0&&l>i.max&&s.push(`${i.name} = ${l}${i.unit??""} is above the maximum ${i.max}${i.unit??""}.`),r[i.name]=l}return{values:r,errors:s}}var Q=(t,n)=>Number(t[n]),Ie=(t,n,e)=>Number(t[n])>0?Number(t[n]):e,L=t=>Math.round(t*10)/10;var Pr=[{name:"length",type:"number",unit:"mm",default:60,min:10,max:600,description:"Inside length: width of the front panel."},{name:"width",type:"number",unit:"mm",default:40,min:10,max:600,description:"Inside width: depth from front to back."},{name:"height",type:"number",unit:"mm",default:100,min:10,max:800,description:"Inside height."},{name:"tuck",type:"number",unit:"mm",default:0,min:0,max:200,description:"Tuck flap depth. 0 = auto (about a third of the width, 8 to 25 mm)."},{name:"glue",type:"number",unit:"mm",default:0,min:0,max:60,description:"Glue flap width. 0 = auto (12 to 15 mm)."},{name:"dust",type:"number",unit:"mm",default:0,min:0,max:300,description:"Dust flap depth. 0 = auto (about 40% of the length)."}];function Ar(t,n,e){let r=e.thickness,s=Q(n,"length"),o=Q(n,"width"),i=Q(n,"height"),a=s+r,l=o+r,d=i+r,h=t==="straight"?(d-2)/2:d-2,u=Ie(n,"tuck",Math.min(h*.9,Math.max(8,Math.min(25,l*.35)))),m=Ie(n,"glue",Math.min(l*.85,Math.max(10,Math.min(15,Math.min(a,l)*.3)))),g=Ie(n,"dust",Math.min(a*.4,l*1.2,60)),p=new $e,f="box",x=p.step("Fold the glue flap in"),w=p.step("Fold the walls and glue the tube"),k=p.step("Fold the bottom dust flaps in"),$=p.step("Bend the bottom tuck flap"),b=p.step("Close the bottom"),A=p.step("Fold the top dust flaps in"),_=p.step("Bend the top tuck flap"),D=p.step("Close the top"),B=p.step("Stand it up"),H=Ke({b:p,piece:f,prefix:"w",x0:0,y0:0,widths:[a,l,a,l],labels:["Front","Left side","Back","Right side"],height:d,root:2,angle:90,glueWidth:m,glueTaper:Math.min(m*.5,5),stepGlue:x,stepWalls:w}),[Z,G,S,q]=H.xs,Y="w0",X="w2",W="w1",ne="w3",J=Math.min(u*.45,6),c=r*1.5;p.add({id:"lidTop",label:"Top lid",role:"lid",piece:f,outline:Ye(S,d,S+a,d+l),parent:X,hinge:{a:[S,d],b:[S+a,d]},angle:90,step:D});let v=_e([S,d+l],[S+a,d+l],[0,1],u,{insetA:c,insetB:c,taperA:1,taperB:1,radius:J});p.add({id:"tuckTop",label:"Top tuck flap",role:"tuck",piece:f,outline:v.outline,parent:"lidTop",hinge:v.hinge,angle:90,step:_,layer:1});let y=t==="reverse"?Z:S,E=t==="reverse"?Y:X;p.add({id:"lidBot",label:"Bottom lid",role:"lid",piece:f,outline:Ye(y,-l,y+a,0),parent:E,hinge:{a:[y,0],b:[y+a,0]},angle:90,step:b});let M=_e([y,-l],[y+a,-l],[0,-1],u,{insetA:c,insetB:c,taperA:1,taperB:1,radius:J});p.add({id:"tuckBot",label:"Bottom tuck flap",role:"tuck",piece:f,outline:M.outline,parent:"lidBot",hinge:M.hinge,angle:90,step:$,layer:1});let T=Math.min(g*.45,l*.3),R=(z,I,N,U,F,fe)=>{let Se=U?d:0,we=U?[0,1]:[0,-1],Ae=[N,Se],lt=[N+l,Se],Fe=F===fe,Ge=_e(Ae,lt,we,g,{insetA:Fe?c:r*.5,insetB:Fe?r*.5:c,taperA:Fe?T:T*.35,taperB:Fe?T*.35:T,radius:Math.min(g*.25,4)});p.add({id:z,label:`${U?"Top":"Bottom"} dust flap (${I})`,role:"dust",piece:f,outline:Ge.outline,parent:I==="left"?W:ne,hinge:Ge.hinge,angle:90,step:U?A:k,layer:1})},V=t==="straight";R("dustTopL","left",G,!0,!0,!0),R("dustTopR","right",q,!0,!1,!0),R("dustBotL","left",G,!1,!0,V),R("dustBotR","right",q,!1,!1,V),p.pieces.push({id:f,label:"Box",root:X,poseStep:B,pose:{axis:[1,0,0],pivot:[S+a/2,0,0],angle:-90,translate:[0,0,0]}}),p.expect[f]={bbox:[a,l,d],faces:6},p.notes.push(`Inside ${L(s)} \xD7 ${L(o)} \xD7 ${L(i)} mm (panels add ${r} mm for the board). Tuck ${L(u)} mm, glue flap ${L(m)} mm, dust flaps ${L(g)} mm.`);let C=t==="reverse"?"Reverse tuck end box":"Straight tuck end box";return p.finish(`${C} ${L(s)}\xD7${L(o)}\xD7${L(i)} mm`,t==="reverse"?"reverse-tuck-end":"straight-tuck-end",{...n},e,{front:Y,caption:`Inside ${L(s)} \xD7 ${L(o)} \xD7 ${L(i)} mm`})}var Tr={id:"reverse-tuck-end",name:"Reverse tuck end box",summary:"The classic retail carton: a glued tube with a tuck lid at each end, top lid hinged on the back and bottom lid on the front.",useFor:"Cosmetics, candles, tea, small electronics, soap: any light product in a rectangular carton. The most common folding carton.",params:[...Pr],build:(t,n)=>Ar("reverse",t,n)},Rr={id:"straight-tuck-end",name:"Straight tuck end box",summary:"Like the reverse tuck end, but both lids are hinged on the back panel so they open the same way.",useFor:"Cartons with a window or print on the front that must not be cut by a lid fold, and boxes opened from the front at both ends.",params:[...Pr],build:(t,n)=>Ar("straight",t,n)};var Vr={id:"tray",name:"Open tray",summary:"A base with four walls, corners held by glue flaps on the inside. No lid.",useFor:"Trays, desk organisers, sorting boxes, plant pot trays, inserts that go inside another box.",params:[{name:"length",type:"number",unit:"mm",default:160,min:10,max:800,description:"Inside length (front width)."},{name:"width",type:"number",unit:"mm",default:110,min:10,max:800,description:"Inside width (front to back)."},{name:"height",type:"number",unit:"mm",default:40,min:5,max:400,description:"Inside height of the walls."},{name:"glue",type:"number",unit:"mm",default:0,min:0,max:80,description:"Corner flap width. 0 = auto."}],build(t,n){let e=n.thickness,r=Q(t,"length"),s=Q(t,"width"),o=Q(t,"height"),i=r+e,a=s+e,l=o+e,d=Ie(t,"glue",Math.max(10,Math.min(20,l*.6,i*.3,a*.3))),h=new $e,u=h.step("Fold the corner flaps"),m=h.step("Raise the walls and glue the corners");return Qe({b:h,piece:"tray",prefix:"",x0:0,y0:0,a:i,bb:a,hFront:l,hBack:l,hSide:l,t:e,glueWidth:d,stepFlaps:u,stepWalls:m}),h.pieces.push({id:"tray",label:"Tray",root:"base"}),h.expect.tray={bbox:[i,a,l],faces:5},h.notes.push(`Inside ${L(r)} \xD7 ${L(s)} \xD7 ${L(o)} mm. Corner flaps ${L(d)} mm.`),h.finish(`Open tray ${L(r)}\xD7${L(s)}\xD7${L(o)} mm`,"tray",{...t},n,{front:"front",caption:`Inside ${L(r)} \xD7 ${L(s)} \xD7 ${L(o)} mm`})}},_r={id:"telescope",name:"Box with lid (telescope)",summary:"Two trays: a base and a slightly larger lid that slides over it. Two pieces of board.",useFor:"Gift boxes, shoe boxes, jewellery, puzzles, keepsakes: anything that should open by lifting a lid.",params:[{name:"length",type:"number",unit:"mm",default:120,min:10,max:800,description:"Inside length of the base."},{name:"width",type:"number",unit:"mm",default:120,min:10,max:800,description:"Inside width of the base."},{name:"height",type:"number",unit:"mm",default:60,min:5,max:400,description:"Inside height of the base."},{name:"lidDepth",type:"number",unit:"mm",default:0,min:0,max:400,description:"Lid wall height. 0 = auto (about 40% of the height). Equal to height for a full-depth lid."},{name:"clearance",type:"number",unit:"mm",default:.5,min:0,max:5,description:"Play between the base and the lid on each side."}],build(t,n){let e=n.thickness,r=Q(t,"length"),s=Q(t,"width"),o=Q(t,"height"),i=Q(t,"clearance"),a=r+e,l=s+e,d=o+e,h=Ie(t,"lidDepth",Math.max(12,d*.4)),u=a+2*e+2*i,m=l+2*e+2*i,g=new $e,p=Math.max(10,Math.min(20,d*.6,a*.3,l*.3)),f=Math.max(8,Math.min(20,h*.6,u*.3,m*.3)),x=g.step("Fold the base corner flaps"),w=g.step("Raise the base walls"),k=g.step("Fold the lid corner flaps"),$=g.step("Raise the lid walls"),b=g.step("Put the lid on"),A=Qe({b:g,piece:"base",prefix:"b-",x0:0,y0:0,a,bb:l,hFront:d,hBack:d,hSide:d,t:e,glueWidth:p,stepFlaps:x,stepWalls:w,labels:{base:"Base bottom"}}),D=a+d+8+h+f,B=Qe({b:g,piece:"lid",prefix:"l-",x0:D,y0:(l-m)/2,a:u,bb:m,hFront:h,hBack:h,hSide:h,t:e,glueWidth:f,stepFlaps:k,stepWalls:$,labels:{base:"Lid top",front:"Lid front",back:"Lid back",left:"Lid left",right:"Lid right"}});return g.pieces.push({id:"base",label:"Base",root:"b-base"}),g.pieces.push({id:"lid",label:"Lid",root:"l-base",poseStep:b,pose:{axis:[1,0,0],pivot:[B.cx,B.cy,0],angle:180,translate:[A.cx-B.cx,A.cy-B.cy,-(d+e)],lift:30,approach:[0,0,-(h+25)]}}),g.expect.base={bbox:[a,l,d],faces:5},g.expect.lid={bbox:[u,m,h],faces:5},g.notes.push(`Base inside ${L(r)} \xD7 ${L(s)} \xD7 ${L(o)} mm. Lid inside ${L(u-e)} \xD7 ${L(m-e)} \xD7 ${L(h-e)} mm with ${i} mm play.`),g.finish(`Box with lid ${L(r)}\xD7${L(s)}\xD7${L(o)} mm`,"telescope",{...t},n,{front:"b-front",caption:`Inside ${L(r)} \xD7 ${L(s)} \xD7 ${L(o)} mm`})}},Ir={id:"drawer",name:"Drawer box (matchbox)",summary:"A tray that slides inside a glued sleeve. Two pieces of board.",useFor:"Matchbox-style packaging, card decks, jewellery, chocolates, small kits, premium unboxing.",params:[{name:"length",type:"number",unit:"mm",default:110,min:15,max:600,description:"Inside length of the tray (the sliding direction)."},{name:"width",type:"number",unit:"mm",default:70,min:10,max:600,description:"Inside width of the tray."},{name:"height",type:"number",unit:"mm",default:30,min:5,max:300,description:"Inside height of the tray."},{name:"clearance",type:"number",unit:"mm",default:.6,min:0,max:5,description:"Play between the tray and the sleeve on each side."},{name:"open",type:"number",unit:"%",default:40,min:0,max:90,description:"How far the drawer is pulled out in the preview."}],build(t,n){let e=n.thickness,r=Q(t,"length"),s=Q(t,"width"),o=Q(t,"height"),i=Q(t,"clearance"),a=s+e,l=r+e,d=o+e,h=new $e,u=Math.max(10,Math.min(18,d*.6,a*.3)),m=h.step("Fold the tray corner flaps"),g=h.step("Raise the tray walls"),p=h.step("Fold the sleeve glue flap"),f=h.step("Fold the sleeve and glue it"),x=h.step("Slide the tray in"),w=Qe({b:h,piece:"tray",prefix:"t-",x0:0,y0:0,a,bb:l,hFront:d,hBack:d,hSide:d,t:e,glueWidth:u,stepFlaps:m,stepWalls:g,labels:{base:"Tray bottom",front:"Tray front",back:"Tray back",left:"Tray left",right:"Tray right"}}),k=a+2*e+2*i,$=d+2*e+2*i,b=l,A=Math.min($*.85,Math.max(10,Math.min(15,k*.3))),_=a+d+10+A+8,B=Ke({b:h,piece:"sleeve",prefix:"s",x0:_,y0:0,widths:[k,$,k,$],labels:["Sleeve top","Sleeve side","Sleeve bottom","Sleeve side"],height:b,root:2,angle:90,glueWidth:A,glueTaper:Math.min(A*.5,5),stepGlue:p,stepWalls:f}).xs[2]+k/2,H=Q(t,"open")/100*l;return h.pieces.push({id:"tray",label:"Tray",root:"t-base"}),h.pieces.push({id:"sleeve",label:"Sleeve",root:"s2",poseStep:x,pose:{axis:[0,0,1],pivot:[B,b/2,0],angle:0,translate:[w.cx-B,H,e+i],lift:$+20,approach:[0,l+15-H,0]}}),h.expect.tray={bbox:[a,l,d],faces:5},h.expect.sleeve={bbox:[k,$,b],faces:4},h.notes.push(`Tray inside ${L(s)} \xD7 ${L(r)} \xD7 ${L(o)} mm. Sleeve inside ${L(k-e)} \xD7 ${L($-e)} mm, ${i} mm play.`),h.finish(`Drawer box ${L(r)}\xD7${L(s)}\xD7${L(o)} mm`,"drawer",{...t},n,{front:"t-front",caption:`Drawer inside ${L(r)} \xD7 ${L(s)} \xD7 ${L(o)} mm`})}},Br={id:"display",name:"Counter display",summary:"An open tray with a low front, sloped sides and a tall back with a rounded header for a logo.",useFor:"Point-of-sale displays, product stands on a counter, card or flyer holders, shelf-ready trays.",params:[{name:"length",type:"number",unit:"mm",default:160,min:30,max:800,description:"Inside length (front width)."},{name:"width",type:"number",unit:"mm",default:90,min:20,max:800,description:"Inside depth, front to back."},{name:"front",type:"number",unit:"mm",default:40,min:5,max:400,description:"Front wall height."},{name:"back",type:"number",unit:"mm",default:90,min:10,max:600,description:"Back wall height where the sides meet it."},{name:"header",type:"number",unit:"mm",default:60,min:0,max:600,description:"Extra height of the back panel above the sides (the header for a logo)."}],build(t,n){let e=n.thickness,r=Q(t,"length"),s=Q(t,"width"),o=Q(t,"front")+e,i=Q(t,"back")+e,a=Q(t,"header"),l=r+e,d=s+e,h=new $e,u=Math.max(10,Math.min(20,o*.6,l*.25,d*.3)),m=h.step("Fold the corner flaps"),g=h.step("Raise the walls and glue the corners");return Qe({b:h,piece:"display",prefix:"",x0:0,y0:0,a:l,bb:d,hFront:o,hBack:i+a,hSide:i,slopedSides:!0,t:e,glueWidth:u,stepFlaps:m,stepWalls:g,backRadius:a>0?Math.min(a*.5,l*.15,30):0,labels:{back:"Back and header"}}),h.pieces.push({id:"display",label:"Display",root:"base"}),h.expect.display={bbox:[l,d,Math.max(o,i+a)]},h.notes.push(`Inside ${L(r)} \xD7 ${L(s)} mm, front ${L(o-e)} mm, back ${L(i-e)} mm, header ${L(a)} mm.`),h.finish(`Counter display ${L(r)}\xD7${L(s)} mm`,"display",{...t},n,{front:"front",caption:`Inside ${L(r)} \xD7 ${L(s)} mm, front ${L(o-e)} mm, back ${L(i-e)} mm`})}};var Lr={id:"prism",name:"Prism box (hexagon, octagon...)",summary:"A tube with 3 to 12 sides closed by a polygon lid with a tuck flap at each end.",useFor:"Hexagonal gift boxes, candle and tea tins replacements, eye-catching retail packaging, triangle boxes for chocolate bars.",params:[{name:"sides",type:"integer",default:6,min:3,max:12,description:"Number of sides."},{name:"diameter",type:"number",unit:"mm",default:70,min:10,max:600,description:"Inside width measured across two flat sides (for an odd number of sides: twice the inside apothem)."},{name:"height",type:"number",unit:"mm",default:90,min:10,max:800,description:"Inside height."},{name:"tuck",type:"number",unit:"mm",default:0,min:0,max:200,description:"Tuck flap depth. 0 = auto."}],build(t,n){let e=n.thickness,r=Q(t,"sides"),s=Q(t,"diameter"),o=Q(t,"height"),a=2*((s+e)/2)*Math.tan(Math.PI/r),l=o+e,d=Ie(t,"tuck",Math.min((l-2)/2*.9,Math.max(8,Math.min(25,a*.45,l*.3)))),h=Math.min(a*.85,Math.max(8,Math.min(15,a*.35))),u=new $e,m=u.step("Fold the glue flap in"),g=u.step("Fold the walls and glue the tube"),p=u.step("Bend the bottom tuck flap"),f=u.step("Close the bottom"),x=u.step("Bend the top tuck flap"),w=u.step("Close the top"),k=u.step("Stand it up"),$=Math.floor(r/2),A=Ke({b:u,piece:"box",prefix:"w",x0:0,y0:0,widths:Array(r).fill(a),labels:Array.from({length:r},(B,H)=>`Side ${H+1}`),height:l,root:$,angle:360/r,glueWidth:h,glueTaper:Math.min(h*.5,4,a*.2),stepGlue:m,stepWalls:g}).xs[$],_=Math.min(e*1.5,a*.2),D=(B,H)=>{let Z=H?l:0,G=[A,Z],S=[A+a,Z],Y=$r(G,S,H?[0,1]:[0,-1],r);u.add({id:B,label:H?"Top lid":"Bottom lid",role:"lid",piece:"box",outline:Y.outline,parent:`w${$}`,hinge:{a:G,b:S},angle:90,step:H?w:f});let X=Math.floor(r/2),W=Y.outline[X],ne=Y.outline[(X+1)%r],J=K(ee(W,ne),.5),c=ce(j(J,Y.center)),v=_e(W,ne,c,d,{insetA:_,insetB:_,taperA:Math.min(2,a*.05),taperB:Math.min(2,a*.05),radius:Math.min(d*.4,5)});u.add({id:`${B}-tuck`,label:H?"Top tuck flap":"Bottom tuck flap",role:"tuck",piece:"box",outline:v.outline,parent:B,hinge:v.hinge,angle:90,step:H?x:p,layer:2})};return D("lidTop",!0),D("lidBot",!1),u.pieces.push({id:"box",label:"Box",root:`w${$}`,poseStep:k,pose:{axis:[1,0,0],pivot:[A+a/2,0,0],angle:-90,translate:[0,0,0]}}),u.notes.push(`${r} sides of ${L(a)} mm, inside ${L(s)} mm across flats, ${L(o)} mm high. Tuck ${L(d)} mm.`),u.finish(`${r}-sided prism box ${L(s)}\xD7${L(o)} mm`,"prism",{...t},n,{front:`w${$}`,caption:`${r} sides \xB7 ${L(s)} mm across \xB7 ${L(o)} mm high`})}};var Gt=[Tr,Rr,Vr,_r,Ir,Lr,Br];function ms(t){let n=Gt.find(e=>e.id===t);if(!n)throw new Error(`Unknown template "${t}". Available: ${Gt.map(e=>e.id).join(", ")}.`);return n}var et=class extends Error{constructor(e){super(e.join(" "));this.errors=e}errors};function Rn(t,n={}){let e=ms(t),{values:r,errors:s}=Mr(e,n);if(s.length)throw new et(s);let o={name:"board",thickness:Number(r.thickness),finish:r.finish};return e.build(r,o)}var Or={fold:()=>1,pose:()=>0},Xt={fold:()=>1,pose:()=>1};function Vn(t){let n=new Map(t.panels.map(o=>[o.id,o])),e=[],r=new Set,s=(o,i)=>{if(!r.has(o.id)){if(i.has(o.id))throw new Error(`Fold tree has a cycle at panel "${o.id}"`);if(i.add(o.id),o.parent){let a=n.get(o.parent);if(!a)throw new Error(`Panel "${o.id}" folds from unknown panel "${o.parent}"`);s(a,i)}r.add(o.id),e.push(o)}};for(let o of t.panels)s(o,new Set);return e}function gs(t,n){if(!t.hinge||!n)return Te;let{a:e,b:r}=t.hinge,s=xs(t.outline),o=se(j(r,e),j(s,e)),i=-Math.sign(o)*n*Math.PI/180;return Ne(ke(e),[r[0]-e[0],r[1]-e[1],0],i)}function xs(t){let n=0,e=0;for(let r of t)n+=r[0],e+=r[1];return[n/t.length,e/t.length]}function bs(t,n){let e=t.pose;if(!e||n<=0)return Te;let r=e.translate;if(e.approach){let a=[r[0]+e.approach[0],r[1]+e.approach[1],r[2]+e.approach[2]];if(n<.6){let h=Nr(n/.6),u=Ne(e.pivot,e.axis,h*e.angle*Math.PI/180),m=(e.lift??0)*Math.sin(Math.PI*h);return Re(Vt([a[0]*h,a[1]*h,a[2]*h-m]),u)}let l=Nr((n-.6)/(1-.6)),d=Ne(e.pivot,e.axis,e.angle*Math.PI/180);return Re(Vt([a[0]+(r[0]-a[0])*l,a[1]+(r[1]-a[1])*l,a[2]+(r[2]-a[2])*l]),d)}let s=Ne(e.pivot,e.axis,n*e.angle*Math.PI/180),o=(e.lift??0)*Math.sin(Math.PI*n);return Re(Vt([r[0]*n,r[1]*n,r[2]*n-o]),s)}var Nr=t=>t*t*(3-2*t);function Wt(t,n=Xt){let e=new Map;for(let o of Vn(t)){if(!o.parent){e.set(o.id,Te);continue}let i=e.get(o.parent),a=(o.angle??0)*zr(n.fold(o));e.set(o.id,Re(i,gs(o,a)))}let r=new Map(t.pieces.map(o=>[o.id,o])),s=new Map;for(let o of t.panels){let i=r.get(o.piece),a=i?bs(i,zr(n.pose(i))):Te;s.set(o.id,Re(a,e.get(o.id)))}return s}function Cr(t){return er(t,[0,0,1])}var zr=t=>t<0?0:t>1?1:t;var _n=.001;function ys(t,n){let e=j(t.b,t.a),r=ve(e,e);if(r<1e-12)return null;let s=Math.sqrt(r),o=Math.abs(se(e,j(n.a,t.a)))/s,i=Math.abs(se(e,j(n.b,t.a)))/s;if(o>_n||i>_n)return null;let a=ve(j(n.a,t.a),e)/r,l=ve(j(n.b,t.a),e)/r;a>l&&([a,l]=[l,a]);let d=Math.max(0,a),h=Math.min(1,l);return h-d>_n/s?[d,h]:null}function Fr(t,n){let e=[[0,1]];for(let s of n){let o=ys(t,s);if(!o)continue;let i=[];for(let[a,l]of e){if(o[1]<=a||o[0]>=l){i.push([a,l]);continue}o[0]>a&&i.push([a,o[0]]),o[1]<l&&i.push([o[1],l])}if(e=i,!e.length)break}let r=j(t.b,t.a);return e.filter(([s,o])=>(o-s)*Math.hypot(r[0],r[1])>.01).map(([s,o])=>({a:ee(t.a,K(r,s)),b:ee(t.a,K(r,o))}))}function Be(t){let n=[];for(let e of t.panels)if(!(!e.hinge||!e.parent))for(let r of e.hinge.segments??[e.hinge])n.push({a:r.a,b:r.b,panel:e.id,angle:e.angle??0});for(let e of t.links??[])n.push({a:e.a,b:e.b,panel:e.panel,angle:e.angle});return n}function Oe(t,n){let e=t.panels.filter(i=>!n||i.piece===n),r=new Set(e.map(i=>i.id)),s=Be(t).filter(i=>r.has(i.panel)),o=[];for(let i of e)for(let a of[i.outline,...i.holes??[]])for(let l=0;l<a.length;l++){let d={a:a[l],b:a[(l+1)%a.length]};for(let h of Fr(d,s))o.push(...Fr(h,o))}return o}var Dr=t=>`${t[0].toFixed(2)},${t[1].toFixed(2)}`;function Hr(t){let n=new Set(t.map((s,o)=>o)),e=new Map;t.forEach((s,o)=>{for(let i of[s.a,s.b]){let a=Dr(i);e.has(a)||e.set(a,[]),e.get(a).push(o)}});let r=[];for(;n.size;){let s=n.values().next().value;n.delete(s);let o=[t[s].a,t[s].b];for(let i of[1,-1])for(;;){let a=i===1?o[o.length-1]:o[0],l=(e.get(Dr(a))??[]).find(u=>n.has(u));if(l===void 0)break;n.delete(l);let d=t[l],h=ae(d.a,a)<.02?d.b:d.a;i===1?o.push(h):o.unshift(h)}r.push(o)}return r}function tt(t){return t.reduce((n,e)=>n+ae(e.a,e.b),0)}var rt={A4:[210,297],A3:[297,420],A2:[420,594],letter:[215.9,279.4],tabloid:[279.4,431.8],"cricut-12x12":[304.8,304.8],"cricut-12x24":[304.8,609.6],"silhouette-12x12":[304.8,304.8]};function jr(t){let n=Math.abs(t[0])<.9?[1,0,0]:[0,1,0],e=pt(le(t,n));return[e,le(t,e)]}function Zt(t,n,e,r){return t.map(s=>{let o=oe(s,n);return[ie(o,e),ie(o,r)]})}function Yr(t,n,e){let r=oe(e,n),s=ie(r,r);if(s<1e-12)return Me(t,n);let o=Math.max(0,Math.min(1,ie(oe(t,n),r)/s));return Me(t,Qn(n,on(r,o)))}function Ur(t,n,e,r,s){let o=oe(n,t),i=oe(r,e),a=oe(s,e),l=le(o,a),d=ie(i,l);if(Math.abs(d)<1e-9)return!1;let h=1/d,u=oe(t,e),m=h*ie(u,l);if(m<1e-6||m>1-1e-6)return!1;let g=le(u,i),p=h*ie(o,g);if(p<1e-6||m+p>1-1e-6)return!1;let f=h*ie(a,g);return f>1e-6&&f<1-1e-6}function ws(t,n){for(let e=0;e<3;e++)if(Ur(t[e],t[(e+1)%3],n[0],n[1],n[2]))return!0;for(let e=0;e<3;e++)if(Ur(n[e],n[(e+1)%3],t[0],t[1],t[2]))return!0;return!1}function vs(t){if(!t.hinge)return 1/0;let{a:n,b:e}=t.hinge,r=ce(j(e,n));return Math.max(...t.outline.map(s=>Math.abs(se(r,j(s,n)))))}function ks(t){let n=1/0;for(let e=0;e<t.length;e++){let r=t[e],s=t[(e+1)%t.length];if(ae(r,s)<1)continue;let o=ce(j(s,r)),i=Math.max(...t.map(a=>Math.abs(se(o,j(a,r)))));n=Math.min(n,i)}return n}function Pt(t,n={}){let e=n.tolerance??Math.max(.3,t.material.thickness*.75),r=[],s=[],o=c=>r.push(c),i=(c,v,y)=>{let E=r.slice(v).filter(M=>M.severity==="error").length;s.push({name:c,passed:E===0,detail:E?`${E} problem${E>1?"s":""}`:y()})},a=new Map(t.panels.map(c=>[c.id,c])),l=c=>a.get(c)?.label??c,d=t.material.thickness,h=r.length,u=new Set;for(let c of t.panels)u.has(c.id)&&o({severity:"error",code:"DUPLICATE_ID",message:`Two panels are called "${c.id}".`,panels:[c.id]}),u.add(c.id),c.outline.length<3||he(c.outline)<1?o({severity:"error",code:"PANEL_DEGENERATE",message:`${c.label} has no area.`,panels:[c.id]}):kt(c.outline)||o({severity:"error",code:"PANEL_SELF_INTERSECTS",message:`${c.label}'s outline crosses itself.`,panels:[c.id],fix:"List the outline points in order around the panel."}),c.parent&&!c.hinge&&o({severity:"error",code:"HINGE_MISSING",message:`${c.label} folds from ${l(c.parent)} but has no fold line.`,panels:[c.id]}),c.angle!==void 0&&Math.abs(c.angle)>180&&o({severity:"error",code:"ANGLE_RANGE",message:`${c.label} folds by ${c.angle}\xB0; a fold is between -180\xB0 and 180\xB0.`,panels:[c.id]}),c.parent&&a.get(c.parent)&&a.get(c.parent).piece!==c.piece&&o({severity:"error",code:"PIECE_MISMATCH",message:`${c.label} folds from a panel of another piece.`,panels:[c.id,c.parent]});for(let c of t.pieces){let v=t.panels.filter(y=>y.piece===c.id&&!y.parent);v.length!==1?o({severity:"error",code:"PIECE_ROOTS",message:`Piece "${c.label}" has ${v.length} panels that fold from nothing; it needs exactly one (its root). Separate parts of the same board must be joined by a fold.`,panels:v.map(y=>y.id)}):v[0].id!==c.root&&o({severity:"warning",code:"PIECE_ROOT_NAME",message:`Piece "${c.label}" says its root is "${c.root}" but the panel without a parent is "${v[0].id}".`})}for(let c of t.panels)t.pieces.some(v=>v.id===c.piece)||o({severity:"error",code:"UNKNOWN_PIECE",message:`${c.label} belongs to unknown piece "${c.piece}".`,panels:[c.id]});try{Vn(t)}catch(c){o({severity:"error",code:"FOLD_TREE",message:c.message})}if(i("Pattern structure",h,()=>`${t.panels.length} panels in ${t.pieces.length} piece${t.pieces.length>1?"s":""}`),r.some(c=>c.severity==="error"))return W();h=r.length;for(let c of t.panels){if(!c.hinge||!c.parent)continue;let v=a.get(c.parent),{a:y,b:E}=c.hinge;ae(y,E)<1&&o({severity:"error",code:"HINGE_SHORT",message:`The fold between ${c.label} and ${v.label} is shorter than 1 mm.`,panels:[c.id]}),Je(c.outline,y,E,.01)||o({severity:"error",code:"HINGE_NOT_ON_PANEL",message:`The fold line of ${c.label} is not along one of its edges.`,panels:[c.id],fix:"Make the hinge segment one edge of the panel outline."}),Je(v.outline,y,E,.01)||o({severity:"error",code:"HINGE_NOT_ON_PARENT",message:`${c.label} folds along a line that is not an edge of ${v.label}.`,panels:[c.id,v.id],fix:"The two panels must touch along the fold line."})}i("Fold lines on panel edges",h,()=>`${t.panels.filter(c=>c.parent).length} folds`),h=r.length;let m=t.panels.map(c=>ge(c.outline));for(let c=0;c<t.panels.length;c++)for(let v=c+1;v<t.panels.length;v++){let y=m[c],E=m[v];if(y.maxX<=E.minX||E.maxX<=y.minX||y.maxY<=E.minY||E.maxY<=y.minY)continue;let M=$t(t.panels[c].outline,t.panels[v].outline);M>.5&&o({severity:"error",code:"FLAT_OVERLAP",message:`${t.panels[c].label} and ${t.panels[v].label} overlap by ${M.toFixed(1)} mm\xB2 on the flat sheet, so they cannot be cut from one board.`,panels:[t.panels[c].id,t.panels[v].id],value:M,fix:"Shrink or taper one of them, or move the flap to another edge."})}i("No overlap on the flat sheet",h,()=>"every panel has its own board");let g=t.panels.flatMap(c=>c.outline),p=ge(g),f=p.w,x=p.h;if(n.sheet){let c=Array.isArray(n.sheet)?n.sheet:rt[n.sheet];if(!c)o({severity:"warning",code:"UNKNOWN_SHEET",message:`Unknown sheet "${n.sheet}". Known: ${Object.keys(rt).join(", ")}.`});else{h=r.length;let v=5,y=(E,M)=>E+2*v<=c[0]&&M+2*v<=c[1]||E+2*v<=c[1]&&M+2*v<=c[0];if(!y(f,x)){let E=t.pieces.every(M=>{let T=ge(t.panels.filter(R=>R.piece===M.id).flatMap(R=>R.outline));return y(T.w,T.h)});o({severity:E&&t.pieces.length>1?"warning":"error",code:"SHEET_TOO_SMALL",message:`The layout is ${f.toFixed(0)} \xD7 ${x.toFixed(0)} mm and does not fit on ${Array.isArray(n.sheet)?"the sheet":n.sheet} (${c[0]} \xD7 ${c[1]} mm) with a 5 mm margin.`+(E&&t.pieces.length>1?" Each piece fits on its own sheet.":""),value:Math.max(f,x),fix:E&&t.pieces.length>1?"Cut each piece on its own sheet.":"Use a bigger sheet or make the box smaller."})}i(`Fits the ${Array.isArray(n.sheet)?"sheet":n.sheet} sheet`,h,()=>`${f.toFixed(0)} \xD7 ${x.toFixed(0)} mm`)}}for(let c of t.panels){let v=vs(c);c.role==="glue"&&v<8&&o({severity:"warning",code:"GLUE_FLAP_NARROW",message:`${c.label} is only ${v.toFixed(1)} mm wide; glue flaps under 8 mm tend to peel.`,panels:[c.id],value:v}),c.role==="tuck"&&v<7&&o({severity:"warning",code:"TUCK_SHORT",message:`${c.label} is only ${v.toFixed(1)} mm deep and may not hold the lid shut.`,panels:[c.id],value:v});let y=ks(c.outline);y<Math.max(3,4*d)&&o({severity:"warning",code:"FEATURE_TOO_SMALL",message:`${c.label} is only ${y.toFixed(1)} mm across, too thin to cut and fold cleanly in ${d} mm board.`,panels:[c.id],value:y})}let w,k;try{w=Wt(t,Xt),k=Wt(t,Or)}catch(c){return o({severity:"error",code:"FOLD_FAILED",message:c.message}),W()}let $=(c,v)=>{let y=c.outline.map(C=>xe(v,ke(C))),E=Cr(v),M=Mt(c.outline),T=[];for(let C=0;C<M.length;C+=3)T.push([y[M[C]],y[M[C+1]],y[M[C+2]]]);let R=[1/0,1/0,1/0],V=[-1/0,-1/0,-1/0];for(let C of y)for(let z=0;z<3;z++)R[z]=Math.min(R[z],C[z]),V[z]=Math.max(V[z],C[z]);return{panel:c,pts:y,normal:E,tris:T,min:R,max:V}},b=new Map(t.panels.map(c=>[c.id,$(c,w.get(c.id))])),A=new Map(t.panels.map(c=>[c.id,$(c,k.get(c.id))])),_=(c,v,y,E=w)=>[xe(E.get(c),ke(v)),xe(E.get(c),ke(y))];h=r.length;for(let c of t.seams){if(!a.has(c.a.panel)||!a.has(c.b.panel)){o({severity:"error",code:"SEAM_UNKNOWN_PANEL",message:`Seam "${c.label}" refers to an unknown panel.`});continue}let[v,y]=_(c.a.panel,c.a.a,c.a.b),[E,M]=_(c.b.panel,c.b.a,c.b.b),T=Math.min(Math.max(Me(v,E),Me(y,M)),Math.max(Me(v,M),Me(y,E)));T>e&&o({severity:"error",code:"SEAM_GAP",message:`${c.label}: ${l(c.a.panel)} and ${l(c.b.panel)} miss each other by ${T.toFixed(1)} mm once folded.`,panels:[c.a.panel,c.b.panel],value:T,fix:"Check panel widths and fold angles: around a tube the fold angles must add up to 360\xB0."})}i("Edges meet once folded",h,()=>`${t.seams.length} seam${t.seams.length===1?"":"s"} closed`),h=r.length;let D=0,B=new Set;for(let c of t.glue){B.add(`${c.flap}|${c.target}`),B.add(`${c.target}|${c.flap}`);let v=b.get(c.flap),y=b.get(c.target);if(!v||!y){o({severity:"error",code:"GLUE_UNKNOWN_PANEL",message:`A glue joint refers to an unknown panel (${c.flap} \u2192 ${c.target}).`});continue}let E=Le(le(v.normal,y.normal)),M=Math.max(...v.pts.map(U=>Math.abs(ie(oe(U,y.pts[0]),y.normal))));if(E>.02||M>e){o({severity:"error",code:"GLUE_NOT_FLAT",message:`${v.panel.label} does not lie flat against ${y.panel.label} once folded (${M.toFixed(1)} mm off).`,panels:[c.flap,c.target],value:M,fix:"Check which panel the flap is glued to and the fold angles on the way."});continue}let[T,R]=jr(y.normal),V=Zt(v.pts,y.pts[0],T,R),C=Zt(y.pts,y.pts[0],T,R),z=St(V,C),I=he(V),N=I-z;D+=N,z>Math.max(1,I*.03)&&o({severity:"error",code:"GLUE_OVERHANG",message:`${(100*z/I).toFixed(0)}% of ${v.panel.label} sticks out past ${y.panel.label}.`,panels:[c.flap,c.target],value:z,fix:"Make the flap narrower or shorter, or taper its ends."})}i("Glue flaps land on their panel",h,()=>`${t.glue.length} joint${t.glue.length===1?"":"s"}, ${(D/100).toFixed(1)} cm\xB2 of glue`),h=r.length;let H=t.panels.filter(c=>c.role==="wall");for(let c of t.panels.filter(v=>v.role==="lid")){let v=b.get(c.id);for(let y=0;y<c.outline.length;y++){let E=c.outline[y],M=c.outline[(y+1)%c.outline.length];if(c.hinge&&wt(E,c.hinge.a,c.hinge.b)<.01&&wt(M,c.hinge.a,c.hinge.b)<.01)continue;let[T,R]=_(c.id,E,M),V=1/0;for(let C of H.filter(z=>z.piece===c.piece)){let z=b.get(C.id).pts;for(let I=0;I<z.length;I++){let N=z[I],U=z[(I+1)%z.length];V=Math.min(V,Math.max(Yr(T,N,U),Yr(R,N,U)))}}V>e&&o({severity:"error",code:"LID_GAP",message:`An edge of ${c.label} is ${V.toFixed(1)} mm away from the top of the walls once closed.`,panels:[c.id],value:V,fix:"The lid must have the same size and shape as the opening of the walls."})}}i("Lids fit the opening",h,()=>{let c=t.panels.filter(v=>v.role==="lid").length;return`${c} lid${c===1?"":"s"} checked`}),h=r.length;let Z=Math.min(.2,d*.5),G=new Map,S=c=>{if(!G.has(c.panel.id)){let v=Et(c.panel.outline,Z),y=w.get(c.panel.id),E=v.map(R=>xe(y,ke(R))),M=v.length>=3?Mt(v):[],T=[];for(let R=0;R<M.length;R+=3)T.push([E[M[R]],E[M[R+1]],E[M[R+2]]]);G.set(c.panel.id,T)}return G.get(c.panel.id)},q=0,Y=[...b.values()];for(let c=0;c<Y.length;c++)for(let v=c+1;v<Y.length;v++){let y=Y[c],E=Y[v];if(y.panel.parent===E.panel.id||E.panel.parent===y.panel.id)continue;let M=!1;for(let V=0;V<3;V++)(y.max[V]<E.min[V]-.01||E.max[V]<y.min[V]-.01)&&(M=!0);if(M)continue;if(Le(le(y.normal,E.normal))<.001){if(Math.abs(ie(oe(E.pts[0],y.pts[0]),y.normal))>.05)continue;let[C,z]=jr(y.normal),I=$t(Zt(y.pts,y.pts[0],C,z),Zt(E.pts,y.pts[0],C,z));if(I<1||B.has(`${y.panel.id}|${E.panel.id}`))continue;(y.panel.layer??0)===(E.panel.layer??0)?o({severity:"error",code:"OVERLAP_SAME_LAYER",message:`${y.panel.label} and ${E.panel.label} end up in the same place (${I.toFixed(0)} mm\xB2 overlap) without one going under the other.`,panels:[y.panel.id,E.panel.id],value:I,fix:(()=>{let N=(E.panel.step??0)>=(y.panel.step??0)?E.panel:y.panel;return`Make them shorter so they do not overlap, or put ${N.label} (it folds in last) further inside: layer ${(N.layer??0)+1}.`})()}):q++;continue}let R=!1;for(let V of S(y)){for(let C of S(E))if(ws(V,C)){R=!0;break}if(R)break}R&&o({severity:"error",code:"COLLISION",message:`${y.panel.label} goes through ${E.panel.label} once folded.`,panels:[y.panel.id,E.panel.id],fix:Es(y.panel,E.panel)})}i("Nothing goes through anything",h,()=>`${q} stacked pair${q===1?"":"s"} in the right order`),h=r.length;let X=[];for(let c of t.pieces){let v=[...A.values()].filter(I=>I.panel.piece===c.id),y=v.filter(I=>qr.has(I.panel.role)),E=y.length?y:v,M=[1/0,1/0,1/0],T=[-1/0,-1/0,-1/0];for(let I of E)for(let N=0;N<3;N++)M[N]=Math.min(M[N],I.min[N]),T[N]=Math.max(T[N],I.max[N]);for(let I of v){if(qr.has(I.panel.role))continue;let N=0;for(let U of I.pts)for(let F=0;F<3;F++)N=Math.max(N,M[F]-U[F],U[F]-T[F]);if(N>e){let U=I.panel.role==="tuck"?"TUCK_TOO_LONG":I.panel.role==="glue"?"GLUE_FLAP_TOO_BIG":"FLAP_STICKS_OUT";o({severity:"error",code:U,message:`${I.panel.label} sticks ${N.toFixed(1)} mm out of the box once folded.`,panels:[I.panel.id],value:N,fix:`Make it at least ${Math.ceil(N+1)} mm shorter.`})}}let R=[0,1,2].map(I=>T[I]-M[I]),V=0;for(let I=0;I<3;I++)for(let N of[M[I],T[I]]){let U=E.filter(we=>we.pts.every(Ae=>Math.abs(Ae[I]-N)<.05));if(!U.length)continue;let F=[0,1,2].filter(we=>we!==I),fe=U.map(we=>we.pts.map(Ae=>[Ae[F[0]],Ae[F[1]]])),Se=R[F[0]]*R[F[1]];Se>0&&Er(fe)>=Se*.97&&V++}let C=I=>I.map(N=>Math.round(N*10)/10);X.push({piece:c.id,label:c.label,size:C(R),outside:C(R.map(I=>I+d)),inside:C(R.map(I=>I-d)),facesClosed:V});let z=t.expect?.[c.id];if(z?.bbox){let I=[...R].sort((F,fe)=>F-fe),N=[...z.bbox].sort((F,fe)=>F-fe),U=Math.max(...I.map((F,fe)=>Math.abs(F-N[fe])));U>Math.max(e,.005*N[2])&&o({severity:"error",code:"SIZE_MISMATCH",message:`${c.label} folds to ${I.map(F=>F.toFixed(1)).join(" \xD7 ")} mm instead of ${N.map(F=>F.toFixed(1)).join(" \xD7 ")} mm.`,value:U})}z?.faces!==void 0&&V<z.faces&&o({severity:"error",code:"NOT_CLOSED",message:`${c.label} has ${V} closed side${V===1?"":"s"} out of the ${z.faces} it should have: there is a gap.`,value:V,fix:"A lid or wall is smaller than the side it should cover."})}return i("Folded size and closed sides",h,()=>X.map(c=>{let v=t.expect?.[c.piece],y=v?.bbox||v?.faces!==void 0?"":" (no size or closed sides given, so only measured)";return`${c.label}: ${c.inside.join(" \xD7 ")} mm inside${v?.faces!==void 0?`, ${c.facesClosed} closed sides`:""}${y}`}).join("; ")),W();function W(){let c=Oe(t),v=r.filter(R=>R.severity==="error").length,y=r.filter(R=>R.severity==="warning").length,E=v===0,M=t.panels.flatMap(R=>R.outline),T=M.length?ge(M):{w:0,h:0};return{ok:E,summary:E?`Folds correctly: ${s.length} checks passed${y?`, ${y} warning${y>1?"s":""}`:""}.`:`${v} problem${v>1?"s":""} found${y?` and ${y} warning${y>1?"s":""}`:""}. Fix them and check again.`,checks:s,issues:r,measurements:{sheet:{width:nt(T.w),height:nt(T.h)},boardArea:nt(t.panels.reduce((R,V)=>R+he(V.outline),0)),cutLength:nt(tt(c)),creaseLength:nt(tt(Be(t))),glueArea:nt(ne()),panels:t.panels.length,pieces:J()}}}function ne(){try{return D}catch{return 0}}function J(){try{return X}catch{return[]}}}var nt=t=>Math.round(t*10)/10,qr=new Set(["wall","base","lid","header"]);function Es(t,n){let e=[t.role,n.role];return e.includes("tuck")?"The tuck flap is probably too long for the box height: make it shorter.":e.includes("dust")?"Dust flaps are probably too deep or too wide: make them smaller or taper their ends.":e.includes("glue")?"Taper the glue flap ends so they clear the neighbouring flaps.":"Check the fold angles and panel sizes."}var $s={print:{cut:"#111111",crease:"#2563eb",reverse:"#dc2626",width:.3,dash:"3 2",rdash:"5 1.5 1 1.5"},cricut:{cut:"#000000",crease:"#2563eb",reverse:"#2563eb",width:.25,dash:"",rdash:""},laser:{cut:"#ff0000",crease:"#0000ff",reverse:"#0000ff",width:.01,dash:"",rdash:""}},O=t=>(Math.round(t*1e3)/1e3).toString(),At=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Ue(t,n={}){let e=n.profile??"print",r=$s[e],s=n.margin??10,o=t.panels.flatMap(b=>b.outline),i=ge(o),a=e==="print"?16:0,l=i.w+2*s,d=i.h+2*s+a,h=b=>b-i.minX+s,u=b=>i.maxY-b+s,m=b=>`${O(h(b[0]))},${O(u(b[1]))}`,g=b=>{let A=b.length>2&&Math.hypot(b[0][0]-b[b.length-1][0],b[0][1]-b[b.length-1][1])<.02;return(A?b.slice(0,-1):b).map((D,B)=>`${B?"L":"M"}${m(D)}`).join("")+(A?"Z":"")},p=[];if(p.push('<?xml version="1.0" encoding="UTF-8"?>'),p.push(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="${O(l)}mm" height="${O(d)}mm" viewBox="0 0 ${O(l)} ${O(d)}">`),p.push(`<title>${At(t.name)}</title>`),p.push(`<desc>Made with fold-engine. Units: millimetres. ${t.kind==="card"?"Card":"Board"} ${t.material.thickness} mm. Cut on the solid lines, fold on the dashed lines.</desc>`),e==="print"){p.push('<defs><pattern id="glue" width="2.5" height="2.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="2.5" stroke="#9ca3af" stroke-width="0.35"/></pattern></defs>'),p.push('<g id="glue-areas" inkscape:groupmode="layer" inkscape:label="Glue">');for(let b of t.panels.filter(A=>A.role==="glue"))p.push(`<path d="${g([...b.outline,b.outline[0]])}" fill="url(#glue)" stroke="none"/>`);p.push("</g>")}let f=t.pieces.map(b=>b.id);p.push(`<g id="cut" inkscape:groupmode="layer" inkscape:label="Cut" fill="none" stroke="${r.cut}" stroke-width="${r.width}" stroke-linejoin="round" stroke-linecap="round">`);for(let b of f)for(let A of Hr(Oe(t,b)))p.push(`<path d="${g(A)}"/>`);p.push("</g>");let x=Be(t),w=t.kind==="card",k=w?x.filter(b=>b.angle<0):x.filter(b=>b.angle>=0),$=w?x.filter(b=>b.angle>=0):x.filter(b=>b.angle<0);p.push(`<g id="crease" inkscape:groupmode="layer" inkscape:label="${w?"Valley fold (score)":"Fold (score)"}" fill="none" stroke="${r.crease}" stroke-width="${r.width}"${r.dash?` stroke-dasharray="${r.dash}"`:""}>`);for(let b of k)p.push(`<path d="M${m(b.a)}L${m(b.b)}"/>`);if(p.push("</g>"),$.length){p.push(`<g id="crease-reverse" inkscape:groupmode="layer" inkscape:label="${w?"Mountain fold (score)":"Reverse fold"}" fill="none" stroke="${r.reverse}" stroke-width="${r.width}"${r.rdash?` stroke-dasharray="${r.rdash}"`:""}>`);for(let b of $)p.push(`<path d="M${m(b.a)}L${m(b.b)}"/>`);p.push("</g>")}if(w&&e==="print"){p.push('<g id="glue-marks" inkscape:groupmode="layer" inkscape:label="Glue tab positions" fill="none" stroke="#9ca3af" stroke-width="0.25" stroke-dasharray="1 1">');for(let A of t.marks??[])p.push(`<path d="${g([...A.outline,A.outline[0]])}"/>`);p.push("</g>"),p.push('<g id="labels" inkscape:groupmode="layer" inkscape:label="Labels" font-family="Helvetica, Arial, sans-serif" fill="#6b7280" text-anchor="middle">');for(let A of t.pieces.filter(_=>_.id!=="card")){let _=t.panels.filter(B=>B.piece===A.id).flatMap(B=>B.outline);if(!_.length)continue;let D=ge(_);p.push(`<text x="${O(h(D.minX+D.w/2))}" y="${O(u(D.minY)+4.5)}" font-size="2.8">${At(A.label)} \xB7 glue the tabs on the marks</text>`)}for(let A of t.panels.filter(_=>_.role==="glue")){let _=Ut(A.outline);p.push(`<text x="${O(h(_[0]))}" y="${O(u(_[1])+.8)}" font-size="2.2">glue</text>`)}let b=d-a+6;p.push(`<text x="${O(s)}" y="${O(b)}" font-size="3.2" text-anchor="start" fill="#111111">${At(t.name)}</text>`),p.push('<g font-size="2.6" text-anchor="start">'),p.push(`<line x1="${O(s)}" y1="${O(b+5)}" x2="${O(s+8)}" y2="${O(b+5)}" stroke="${r.cut}" stroke-width="0.3"/><text x="${O(s+10)}" y="${O(b+5.9)}">cut</text>`),p.push(`<line x1="${O(s+20)}" y1="${O(b+5)}" x2="${O(s+28)}" y2="${O(b+5)}" stroke="${r.crease}" stroke-width="0.3" stroke-dasharray="${r.dash}"/><text x="${O(s+30)}" y="${O(b+5.9)}">valley fold</text>`),p.push(`<line x1="${O(s+52)}" y1="${O(b+5)}" x2="${O(s+60)}" y2="${O(b+5)}" stroke="${r.reverse}" stroke-width="0.3" stroke-dasharray="${r.rdash}"/><text x="${O(s+62)}" y="${O(b+5.9)}">mountain fold (seen from the printed side)</text>`),p.push(`<text x="${O(s+126)}" y="${O(b+5.9)}">${i.w.toFixed(0)} \xD7 ${i.h.toFixed(0)} mm \xB7 ${t.material.thickness} mm card</text>`),p.push("</g></g>")}if(e==="print"&&!w){p.push('<g id="labels" inkscape:groupmode="layer" inkscape:label="Labels" font-family="Helvetica, Arial, sans-serif" fill="#6b7280" text-anchor="middle">');for(let A of t.panels){let _=he(A.outline);if(_<250)continue;let D=Ut(A.outline),B=Math.max(2,Math.min(4,Math.sqrt(_)/9)),H=A.role==="glue"?"glue":A.label;p.push(`<text x="${O(h(D[0]))}" y="${O(u(D[1])+B*.35)}" font-size="${O(B)}">${At(H)}</text>`)}let b=d-a+6;p.push(`<text x="${O(s)}" y="${O(b)}" font-size="3.2" text-anchor="start" fill="#111111">${At(t.name)}</text>`),p.push('<g font-size="2.6" text-anchor="start">'),p.push(`<line x1="${O(s)}" y1="${O(b+5)}" x2="${O(s+8)}" y2="${O(b+5)}" stroke="${r.cut}" stroke-width="0.3"/><text x="${O(s+10)}" y="${O(b+5.9)}">cut</text>`),p.push(`<line x1="${O(s+22)}" y1="${O(b+5)}" x2="${O(s+30)}" y2="${O(b+5)}" stroke="${r.crease}" stroke-width="0.3" stroke-dasharray="${r.dash}"/><text x="${O(s+32)}" y="${O(b+5.9)}">fold away from you (printed side up)</text>`),p.push(`<rect x="${O(s+92)}" y="${O(b+3.5)}" width="8" height="3" fill="url(#glue)"/><text x="${O(s+102)}" y="${O(b+5.9)}">glue</text>`),p.push(`<text x="${O(s+116)}" y="${O(b+5.9)}">${i.w.toFixed(0)} \xD7 ${i.h.toFixed(0)} mm \xB7 board ${t.material.thickness} mm</text>`),p.push("</g></g>")}return p.push("</svg>"),p.join(`
`)}function qe(t){let n=[],e=(s,o)=>n.push(s,typeof o=="number"?(Math.round(o*1e4)/1e4).toString():o);e(0,"SECTION"),e(2,"HEADER"),e(9,"$ACADVER"),e(1,"AC1009"),e(9,"$INSUNITS"),e(70,4),e(0,"ENDSEC"),e(0,"SECTION"),e(2,"TABLES"),e(0,"TABLE"),e(2,"LAYER"),e(70,3);for(let[s,o]of[["CUT",1],["CREASE",5],["REVERSE_CREASE",3]])e(0,"LAYER"),e(2,s),e(70,0),e(62,o),e(6,"CONTINUOUS");e(0,"ENDTAB"),e(0,"ENDSEC"),e(0,"SECTION"),e(2,"ENTITIES");let r=(s,o,i)=>{e(0,"LINE"),e(8,s),e(10,o[0]),e(20,o[1]),e(30,0),e(11,i[0]),e(21,i[1]),e(31,0)};for(let s of Oe(t))r("CUT",s.a,s.b);for(let s of Be(t))r(s.angle<0?"REVERSE_CREASE":"CREASE",s.a,s.b);return e(0,"ENDSEC"),e(0,"EOF"),n.join(`
`)+`
`}import{readFileSync as Gr,existsSync as Xr}from"node:fs";import{fileURLToPath as Ss}from"node:url";import{dirname as Ms,join as ot}from"node:path";var st=Ms(Ss(import.meta.url)),Ps="0.188.0";function In(t,n="viewer"){if(t)return Wr(t);for(let e of[ot(st,`${n}.js`),ot(st,`../${n}.js`),ot(st,`../../dist/${n}.js`)])if(Xr(e))return`<script>${Gr(e,"utf8").replace(/<\/script/gi,"<\\/script")}</script>`;for(let e of[ot(st,`${n}.esm.js`),ot(st,`../server/${n}.esm.js`),ot(st,`../../server/${n}.esm.js`)])if(Xr(e))return Wr(Gr(e,"utf8"));throw new Error("The 3D viewer is missing. Run `npm run build` first.")}function Wr(t){let n=`https://cdn.jsdelivr.net/npm/three@${Ps}`,e={imports:{three:`${n}/build/three.module.js`,"three/examples/jsm/":`${n}/examples/jsm/`}};return`<script type="importmap">${JSON.stringify(e)}</script>
<script type="module">${t.replace(/<\/script/gi,"<\\/script")}</script>`}var Pe=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),Bn=t=>JSON.stringify(t).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029");function it(t){return t.replace(/×/g,"x").toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g,"").trim().replace(/[\s_]+/g,"-").replace(/-+/g,"-").slice(0,60)||"pattern"}function Ln(t,n,e={}){let r=n.measurements.pieces[0],o=[t.view?.caption??(r?`Inside ${r.inside.map(a=>Math.round(a)).join(" \xD7 ")} mm`:""),`${t.material.thickness} mm ${t.material.finish} board`,`${t.panels.length} panels`,t.pieces.length>1?`${t.pieces.length} pieces`:""].filter(Boolean).join("  \xB7  "),i={pattern:t,report:n,svg:Ue(t,{profile:"print"}),dxf:qe(t),slug:it(t.name)};return`<!DOCTYPE html>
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
  <div class="sub">${Pe(o)}</div>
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
<script>window.__FOLD__ = ${Bn(i)};</script>
${In(e.viewerModule)}
</body>
</html>`}function Nn(t){if(!t||typeof t!="object")throw new Error("A pattern must be a JSON object.");if(!Array.isArray(t.panels)||!t.panels.length)throw new Error("A pattern needs a non-empty `panels` array.");let n={format:je,name:String(t.name??"Custom pattern"),template:t.template,params:t.params,units:"mm",material:{name:t.material?.name??"board",thickness:Number(t.material?.thickness??.4),finish:t.material?.finish??"kraft"},panels:t.panels.map((e,r)=>{if(!Array.isArray(e.outline))throw new Error(`Panel ${e.id??r} needs an \`outline\` array of [x, y] points.`);return{role:"wall",piece:"main",label:e.id??`Panel ${r+1}`,...e}}),seams:t.seams??[],glue:t.glue??[],pieces:t.pieces??[],steps:t.steps??[],expect:t.expect,view:t.view};if(!n.pieces.length){let e=[...new Set(n.panels.map(r=>r.piece))];n.pieces=e.map(r=>({id:r,label:r,root:n.panels.find(s=>s.piece===r&&!s.parent)?.id??""}))}if(!n.steps.length){let e=Math.max(1,...n.panels.map(r=>r.step??1));n.steps=Array.from({length:e},(r,s)=>({n:s+1,label:`Step ${s+1}`})),n.panels.forEach(r=>{r.parent&&!r.step&&(r.step=1)})}return n}var co=nn(Ot(),1);var Qr=nn(Ot(),1),Kt=4,zn=t=>Math.round(t*100)/100,P=(t,n)=>[zn(t),zn(n)];function eo(t,n,e,r){let s=Math.max(Kt,n*.06),o=s,i=n-s,a=i-o,l=n/2;if(e<=.5||a<4)return[];switch(t){case"gable":return[P(o,0),P(l,e),P(i,0)];case"arch":{let d=[P(o,0)],h=a/2;for(let u=1;u<20;u++){let m=Math.PI-Math.PI*u/20;d.push(P(l+h*Math.cos(m),e*Math.sin(m)))}return d.push(P(i,0)),d}case"tiers":{let d=e/3,h=a,u=a*.68,m=a*.36;return[P(l-h/2,0),P(l-h/2,d),P(l-u/2,d),P(l-u/2,2*d),P(l-m/2,2*d),P(l-m/2,3*d),P(l+m/2,3*d),P(l+m/2,2*d),P(l+u/2,2*d),P(l+u/2,d),P(l+h/2,d),P(l+h/2,0)]}case"spire":{let d=Math.max(5,a*.42),h=e*.42;return[P(l-d/2,0),P(l-d/2,h),P(l,e),P(l+d/2,h),P(l+d/2,0)]}case"crenels":{let d=e*.45,h=Math.max(3,Math.round(a/9)|1),u=a/h,m=[P(o,0)];for(let g=0;g<h;g++){let p=o+g*u,f=p+u,x=g%2===0;m.push(P(p,x?e:d),P(f,x?e:d))}return m.push(P(i,0)),m}case"sawtooth":{let d=Math.max(2,Math.round(a/14)),h=a/d,u=[P(o,0)];for(let m=0;m<d;m++){let g=o+m*h;u.push(P(g,e),P(g+h,e*.25))}return u.push(P(i,0)),u}case"custom":return(r??[]).map(d=>P(d[0],d[1]));default:return[]}}function to(t,n,e){if(t==="flat"||t==="custom")return 0;let r=e-3,s=t==="spire"?n*.9:t==="crenels"?Math.min(9,n*.25):t==="sawtooth"?n*.22:t==="tiers"?n*.45:n*.38;return zn(Math.max(0,Math.min(r,s)))}function no(t,n,e,r){return[P(t,n),P(e,n),P(e,r),P(t,r)]}function Zr(t,n,e,r){let s=e-t,o=s/2,i=r-o;if(i<=n+.5)return no(t,n,e,r);let a=[P(t,n),P(e,n),P(e,i)];for(let l=1;l<10;l++){let d=Math.PI*l/10;a.push(P(t+o+o*Math.cos(d),i+o*Math.sin(d)))}return a.push(P(t,i)),a}function Ts(t,n,e,r=18){let s=[];for(let o=0;o<r;o++){let i=2*Math.PI*o/r;s.push(P(t+e*Math.cos(i),n+e*Math.sin(i)))}return s}function ro(t,n,e){let r=[],s=Math.max(3,t*.14),o=Math.max(3,n*.08),i=Math.max(3,n*.08),a=0;if(e.door){let d=Math.min(Math.max(6,t*.24),t-2*s),h=Math.min(n*.32,22);if(d>=4&&h>=6){let u=(t-d)/2;r.push(Zr(u,2,u+d,2+h)),a=2+h,i=a+Math.max(3,n*.06)}}let l=e.windows;if(l&&l.rows>0&&l.cols>0){let d=(t-2*s)/l.cols,h=(n-i-o)/l.rows,u=Math.min(d*.58,d-2.5),m=Math.min(h*.62,h-2.5);if(u>=2&&m>=2)for(let g=0;g<l.rows;g++)for(let p=0;p<l.cols;p++){let f=s+d*(p+.5),x=i+h*(g+.5);l.shape==="round"?r.push(Ts(f,x,Math.min(u,m)/2)):l.shape==="arched"?r.push(Zr(f-u/2,x-m/2,f+u/2,x+m/2)):r.push(no(f-u/2,x-m/2,f+u/2,x+m/2))}}return r}function Rs(t,n){let e=n[n.length-1],r=n.slice(0,-1).reverse().map(([s,o])=>P(-s,o));return[P(-t,0),P(t,0),...n.slice(0,-1),P(0,e[1]),...r]}function Jt(t,n,e,r,s,o,i=4){let a=[P(t+s/2,.5),P(t+s/2,e)],l=r-e;for(let h=0;h<i;h++){let u=e+l*.86*h/i,m=n*(1-.62*h/i);if(a.push(P(t+m,u)),h<i-1){let g=n*(1-.62*(h+1)/i);a.push(P(t+g*.42,e+l*.86*(h+1)/i))}}a.push(P(t,r));let d=a.slice(0,-1).reverse().map(([h,u])=>P(2*t-h,u));return[...a,...d]}function Jr(t,n){let e=[P(-t,0),P(t,0)];for(let r=0;r<=16;r++){let s=t-2*t*r/16;e.push(P(s,n*(.35+.65*Math.sin(Math.PI*r/16))))}return e}function Kr(t){let[n,...e]=t.map(i=>[i]),r=Qr.default.union(n,...e),s=[],o=-1;for(let i of r){let a=i[0].slice(0,-1),l=Math.abs(so(a));l>o&&(o=l,s=a)}return On(s.map(([i,a])=>P(i,a)))}function oo(t,n,e,r){let s=n/2;switch(t){case"tree":{let o=Math.min(8,e*.1);return Kr([Jr(s,o),Jt(0,s*.96,o+e*.07,e,Math.max(5,n*.12),o)])}case"forest":{let o=Math.min(10,e*.13);return Kr([Jr(s,o),Jt(s*.58,s*.4,o+e*.04,e*.66,Math.max(4,n*.07),o,3),Jt(-s*.6,s*.38,o+e*.04,e*.76,Math.max(4,n*.07),o,3),Jt(0,s*.5,o+e*.05,e,Math.max(5,n*.08),o,4)])}case"mountains":return[P(-s,0),P(s,0),P(s,e*.3),P(s*.78,e*.5),P(s*.6,e*.42),P(s*.36,e*.7),P(s*.24,e*.64),P(0,e),P(-s*.16,e*.84),P(-s*.26,e*.88),P(-s*.46,e*.56),P(-s*.62,e*.64),P(-s*.82,e*.4),P(-s,e*.28)];case"heart":{let i=[];for(let h=0;h<72;h++){let u=2*Math.PI*h/72;i.push([16*Math.pow(Math.sin(u),3),13*Math.cos(u)-5*Math.cos(2*u)-2*Math.cos(3*u)-Math.cos(4*u)])}let a=-6.5,l=11.8,d=[];for(let h=0;h<72;h++){let u=i[h],m=i[(h+1)%72],g=u[1]>=a,p=m[1]>=a;if(g&&d.push(u),g!==p){let f=(a-u[1])/(m[1]-u[1]);d.push([u[0]+f*(m[0]-u[0]),a])}}return On(d.map(([h,u])=>P(h*s/16,(u-a)*e/(l-a))))}case"house":{let o=s*.8,i=e*.56,a=u=>i+(e-i)*(1-Math.abs(u)/s),l=s*.42,d=s*.64,h=a(l)+(e-i)*.14;return[P(-o,0),P(o,0),P(o,i),P(s,i),P(d,a(d)),P(d,h),P(l,h),P(l,a(l)),P(0,e),P(-s,i),P(-o,i)]}case"castle":{let o=e*.74,i=s*.32,a=e*.46,l=s*.3,d=Math.min(5,e*.06),h=e*.8;return Rs(s,[P(s,o),P(s-i/3,o),P(s-i/3,o-d),P(s-2*i/3,o-d),P(s-2*i/3,o),P(s-i,o),P(s-i,a),P(l,a),P(l,h),P(0,e)])}case"custom":return On((r??[]).map(o=>P(o[0],o[1])));default:return[P(-s,0),P(s,0),P(s,e),P(-s,e)]}}function so(t){let n=0;for(let e=0;e<t.length;e++){let r=t[e],s=t[(e+1)%t.length];n+=r[0]*s[1]-s[0]*r[1]}return n/2}function On(t){return so(t)<0?[...t].reverse():t}var Ce=class extends Error{constructor(e){super(e.join(" "));this.errors=e}errors},po={width:150,depth:105,thickness:.3,color:"#f5f1e8"},Fn=["flat","gable","arch","tiers","spire","crenels","sawtooth","custom"],Dn=["tree","forest","mountains","heart","house","castle","rect","custom"],io={tree:"#5d8a5e",forest:"#3f6b4c",mountains:"#7189a8",heart:"#cf4a52",house:"#c98a5b",castle:"#a3a7ad",rect:"#e0be63",custom:"#8b7bb5"},Cn=1.5,de=t=>typeof t=="number"&&Number.isFinite(t),ye=t=>Math.round(t*100)/100;function uo(t){let n=[],e=t??{};if(typeof e!="object"||Array.isArray(e))throw new Ce(["A card must be a JSON object with `card` and `elements`."]);let r={...po,...e.card??{}};for(let o of["width","depth","thickness"])(!de(r[o])||r[o]<=0)&&n.push(`card.${o} must be a positive number of mm (got ${JSON.stringify(r[o])}).`);de(r.width)&&(r.width<60||r.width>600)&&n.push(`card.width = ${r.width} mm: use 60 to 600 mm.`),de(r.depth)&&(r.depth<40||r.depth>400)&&n.push(`card.depth = ${r.depth} mm: use 40 to 400 mm.`),de(r.thickness)&&r.thickness>1.2&&n.push(`card.thickness = ${r.thickness} mm is too thick to fold a pop-up; use 0.2 to 0.5 mm cardstock.`),(!Array.isArray(e.elements)||!e.elements.length)&&n.push("A card needs a non-empty `elements` array (steps and V-folds)."),Array.isArray(e.elements)&&e.elements.length>24&&n.push(`${e.elements.length} elements is too many for one card (24 at most).`);let s=[];if((Array.isArray(e.elements)?e.elements:[]).forEach((o,i)=>{let a=`elements[${i}]`;if(!o||typeof o!="object"){n.push(`${a} must be an object.`);return}if(o.type==="step"){for(let h of["x","width","depth","height"])de(o[h])||n.push(`${a} (step) needs a number \`${h}\` in mm.`);for(let h of["width","depth","height"])de(o[h])&&o[h]<=0&&n.push(`${a}.${h} must be positive.`);let l=o.roof??"flat";Fn.includes(l)||n.push(`${a}.roof must be one of ${Fn.join(", ")} (got "${l}").`),l==="custom"&&!ao(o.roofPoints)&&n.push(`${a}.roofPoints must be a list of [u, v] points for a custom roof.`),o.windows!==void 0&&(!de(o.windows?.rows)||!de(o.windows?.cols)||o.windows.rows<0||o.windows.cols<0||o.windows.rows>12||o.windows.cols>12)&&n.push(`${a}.windows must be {"rows": 0-12, "cols": 0-12}.`);let d={type:"step",x:o.x,width:o.width,depth:o.depth,height:o.height,roof:l,roofHeight:de(o.roofHeight)&&o.roofHeight>0?o.roofHeight:l==="custom"?0:to(l,o.width,o.depth),...o.roofPoints?{roofPoints:o.roofPoints}:{},...o.windows?{windows:{rows:Math.round(o.windows.rows),cols:Math.round(o.windows.cols),shape:o.windows.shape??"square"}}:{},door:!!o.door,label:o.label?String(o.label):`Block ${s.filter(h=>h.type==="step").length+1}`,...o.color?{color:String(o.color)}:{}};s.push(d)}else if(o.type==="vfold"){for(let h of["at","width","height"])de(o[h])||n.push(`${a} (vfold) needs a number \`${h}\` in mm.`);for(let h of["width","height"])de(o[h])&&o[h]<=0&&n.push(`${a}.${h} must be positive.`);let l=o.shape??"rect";Dn.includes(l)||n.push(`${a}.shape must be one of ${Dn.join(", ")} (got "${l}").`),l==="custom"&&!ao(o.points)&&n.push(`${a}.points must be a list of [x, y] points for a custom shape.`),o.angle!==void 0&&!de(o.angle)&&n.push(`${a}.angle must be a number of degrees.`);let d={type:"vfold",at:o.at,angle:de(o.angle)?o.angle:45,width:o.width,height:o.height,shape:l,...o.points?{points:o.points}:{},tab:de(o.tab)&&o.tab>0?o.tab:9,label:o.label?String(o.label):`${Vs(l)} ${s.filter(h=>h.type==="vfold").length+1}`,color:o.color?String(o.color):io[l]??io.custom};s.push(d)}else n.push(`${a}.type must be "step" (cut from the card, stands at 90\xB0) or "vfold" (glued piece, stands at 180\xB0); got ${JSON.stringify(o.type)}.`)}),n.length)throw new Ce(n);return{name:e.name?String(e.name):"Pop-up card",card:r,elements:s}}var Vs=t=>t.charAt(0).toUpperCase()+t.slice(1),ao=t=>Array.isArray(t)&&t.length>=3&&t.length<=400&&t.every(n=>Array.isArray(n)&&n.length===2&&de(n[0])&&de(n[1]));function Hn(t){let n=uo(t),e=n.card.width,r=n.card.depth,s=n.card.thickness,o=n.card.color,i=n.elements.map((S,q)=>({e:S,i:q})).filter(S=>S.e.type==="step"),a=n.elements.map((S,q)=>({e:S,i:q})).filter(S=>S.e.type==="vfold"),l=i.length?90:180,d=[],h=[],u=[],m={},g={},p={},f=[],x=l===90?"Floor page":"Right page",w=l===90?"Back page":"Left page",k=[...i].sort((S,q)=>S.e.x-q.e.x),$=[[0,-r],[e,-r],[e,0]];for(let{e:S}of[...k].reverse())$.push([S.x+S.width,0],[S.x+S.width,-S.depth],[S.x,-S.depth],[S.x,0]);$.push([0,0]);let b=[[0,0]];for(let{e:S}of k)b.push([S.x,0],[S.x,S.height],[S.x+S.width,S.height],[S.x+S.width,0]);b.push([e,0],[e,r],[0,r]);let A=[],_=0;for(let{e:S}of k)S.x>_+.01&&A.push({a:[_,0],b:[S.x,0]}),_=Math.max(_,S.x+S.width);e>_+.01&&A.push({a:[_,0],b:[e,0]}),d.push({id:"page-1",label:x,role:"base",piece:"card",outline:at($)}),d.push({id:"page-2",label:w,role:"base",piece:"card",outline:at(b),parent:"page-1",hinge:{a:[0,0],b:[e,0],segments:A},angle:-180,step:1}),m["page-1"]={kind:"base"},m["page-2"]={kind:"turn",axisY:0,k:1},g["page-1"]=g["page-2"]=o,p["page-1"]=p["page-2"]=-1;for(let{e:S,i:q}of i){let Y=S.x,X=S.x+S.width,W=S.depth,ne=S.height,J=ne-W,c=eo(S.roof??"flat",S.width,S.roofHeight??0,S.roofPoints),v=[[Y,-W],[X,-W],[X,J]];for(let[V,C]of[...c].reverse())v.push([Y+V,J+C]);v.push([Y,J]);let y=[[Y,J]];for(let[V,C]of c)y.push([Y+V,J+C]);y.push([X,J],[X,ne],[Y,ne]);let E=ro(S.width,ne,{windows:S.windows,door:S.door}).map(V=>V.map(([C,z])=>[ye(Y+C),ye(-W+z)])),M=`step-${q}-front`,T=`step-${q}-top`,R=c.length?[{a:[Y,J],b:[Y+c[0][0],J]},{a:[Y+c[c.length-1][0],J],b:[X,J]}].filter(V=>V.b[0]-V.a[0]>.01):void 0;d.push({id:M,label:`${S.label} front`,role:"wall",piece:"card",outline:at(v),parent:"page-1",hinge:{a:[Y,-W],b:[X,-W]},angle:-90,step:1,...E.length?{holes:E}:{}}),d.push({id:T,label:`${S.label} top`,role:"wall",piece:"card",outline:at(y),parent:M,hinge:{a:[Y,J],b:[X,J],...R?{segments:R}:{}},angle:90,step:1}),h.push({label:`${S.label} back fold`,panel:T,other:"page-2",a:[Y,ne],b:[X,ne],angle:-90}),m[M]={kind:"turn",parent:void 0,axisY:-W,k:1},m[T]={kind:"turn",parent:M,axisY:J,k:-1},g[M]=g[T]=S.color??o,p[M]=p[T]=q}let D=e+18,B=r,H=0;for(let{e:S,i:q}of a){let Y=(S.angle??45)*Math.PI/180,X=Math.sin(Y),W=Math.cos(Y),ne=S.tab??9,J=ne,c=oo(S.shape??"rect",S.width,S.height,S.points),v=lo(c,1),y=lo(c,-1),E=S.width/2;B-S.height-J<-r&&B<r&&(D+=H+14,B=r,H=0);let M=[ye(D+E),ye(B-S.height)];B=B-S.height-J-17,H=Math.max(H,S.width);let T=F=>[ye(F[0]+M[0]),ye(F[1]+M[1])],R=jn(v??[],y??[]),V=Qt(v??[],1),C=Qt(y??[],-1),z=F=>`v-${q}-${F}`,I=`v-${q}`,N=z("right"),U=z("left");v&&d.push({id:N,label:`${S.label} right half`,role:"wall",piece:I,outline:at(v.map(T))}),y&&d.push({id:U,label:`${S.label} left half`,role:"wall",piece:I,outline:at(y.map(T)),parent:N,hinge:{a:T([0,0]),b:T([0,Math.max(R,.01)])},angle:120,step:1}),m[N]={kind:"vfold",part:"right",origin:M,at:S.at,angle:S.angle??45},m[U]={kind:"vfold",part:"left",origin:M,at:S.at,angle:S.angle??45};for(let F of[1,-1]){let fe=F===1?V:C,Se=Math.max(5,Math.min(ne,(fe-6-Cn/X)/(.7+W/X))),we=Cn/X,Ae=(Se*W+Cn)/X,lt=fe,Fe=fe-Se*.7,Ge=[[Ae,-Se],[Fe,-Se],[lt,0],[we,0]].map(([Tt,Rt])=>[ye(F*Tt),ye(Rt)]),yo=Fe-Ae>1&&lt-we>2,ct=z(F===1?"tab-right":"tab-left"),wo=F===1?Ge:[...Ge].reverse();if(yo){d.push({id:ct,label:`${S.label} ${F===1?"right":"left"} tab`,role:"glue",piece:I,outline:wo.map(T),parent:F===1?N:U,hinge:{a:T([F*we,0]),b:T([F*lt,0])},angle:90,step:1}),m[ct]={kind:"vfold",part:F===1?"tab-right":"tab-left",origin:M,at:S.at,angle:S.angle??45},f.push({panel:ct,target:F===1?"page-1":"page-2"});let Tt=F===1?[W,-X]:[W,X],Rt=F===1?[X,W]:[X,-W],vo=Ge.map(([Wn,Zn])=>[ye(S.at+Math.abs(Wn)*Tt[0]+-Zn*Rt[0]),ye(Math.abs(Wn)*Tt[1]+-Zn*Rt[1])]);u.push({outline:vo,label:F===1?`${S.label}`:void 0}),g[ct]=S.color,p[ct]=q}}g[N]=g[U]=S.color,p[N]=p[U]=q}let Z={spec:n,width:e,depth:r,display:l,motions:m,glued:f,colors:g,element:p},G=n.name??"Pop-up card";return{format:je,kind:"card",name:G,template:"popup-card",params:n,units:"mm",material:{name:"cardstock",thickness:s,finish:"white"},panels:d,seams:[],glue:f.map(S=>({flap:S.panel,target:S.target})),pieces:[{id:"card",label:"Card",root:"page-1"},...a.map(({e:S,i:q})=>({id:`v-${q}`,label:S.label,root:`v-${q}-right`}))],steps:[{n:1,label:"Open the card"}],links:h,marks:u,card:Z,view:{caption:`${e} \xD7 ${2*r} mm open, ${e} \xD7 ${r} mm closed \xB7 seen at ${l}\xB0`}}}function at(t){let n=[];for(let r of t){let s=n[n.length-1];(!s||Math.hypot(r[0]-s[0],r[1]-s[1])>1e-6)&&n.push(r)}for(;n.length>1&&Math.hypot(n[0][0]-n[n.length-1][0],n[0][1]-n[n.length-1][1])<1e-6;)n.pop();let e=[];for(let r=0;r<n.length;r++){let s=n[(r-1+n.length)%n.length],o=n[r],i=n[(r+1)%n.length],a=(o[0]-s[0])*(i[1]-o[1])-(o[1]-s[1])*(i[0]-o[0]);Math.abs(a)>1e-7&&e.push(o)}return e}function lo(t,n){let r=n===1?[[0,-1e5],[1e5,-1e5],[1e5,1e5],[0,1e5]]:[[-1e5,-1e5],[0,-1e5],[0,1e5],[-1e5,1e5]];try{let s=co.default.intersection([t],[r]);return s.length!==1||s[0].length!==1?null:s[0][0].slice(0,-1).map(([i,a])=>[ye(i),ye(a)])}catch{return null}}function jn(t,n){let e=r=>{let s=0;for(let o=0;o<r.length;o++){let i=r[o],a=r[(o+1)%r.length];Math.abs(i[0])<1e-6&&Math.abs(a[0])<1e-6&&(s=Math.max(s,i[1],a[1]))}return s};return Math.min(e(t),e(n))}function Qt(t,n){let e=0;for(let r=0;r<t.length;r++){let s=t[r],o=t[(r+1)%t.length];if(Math.abs(s[1])<1e-6&&Math.abs(o[1])<1e-6){let i=Math.min(n*s[0],n*o[0]),a=Math.max(n*s[0],n*o[0]);i<.01&&(e=Math.max(e,a))}}return e}function Yn(t,n){let e=t.card;if(!e)throw new Error("This pattern is not a pop-up card.");let s=(180-Math.max(0,Math.min(180,n)))*Math.PI/180,o=new Map,i=Ne([0,0,0],[1,0,0],s),a=(l,d=new Set)=>{let h=o.get(l);if(h)return h;if(d.has(l))throw new Error(`Card motion loops at ${l}`);d.add(l);let u=e.motions[l],m=Te;if(!u||u.kind==="base")m=Te;else if(u.kind==="turn"){let g=u.parent?a(u.parent,d):Te;m=Re(g,Ne([0,u.axisY,0],[1,0,0],u.k*s))}else m=Is(u,s,i);return o.set(l,m),m};for(let l of t.panels)a(l.id);return o}function en(t,n,e,r,s){let o=[t[0],n[0],e[0],t[1],n[1],e[1],t[2],n[2],e[2]],i=[o[0]*s[0]+o[1]*s[1],o[3]*s[0]+o[4]*s[1],o[6]*s[0]+o[7]*s[1]];return{r:o,t:[r[0]-i[0],r[1]-i[1],r[2]-i[2]]}}function _s(t,n){let e=t*Math.PI/180,r=Math.sin(e),s=Math.cos(e),o=[s,-r,0],i=[s,r*Math.cos(n),r*Math.sin(n)],a=le(o,i);return Le(a)<1e-9?[-r,-s,0]:pt(a)}function Is(t,n,e){let r=t.angle*Math.PI/180,s=Math.sin(r),o=Math.cos(r),i=[t.at,0,0],a=[o,-s,0],l=[o,s*Math.cos(n),s*Math.sin(n)],d=_s(t.angle,n),h=u=>[-u[0],-u[1],-u[2]];switch(t.part){case"right":return en(a,d,le(a,d),i,t.origin);case"left":{let u=h(l);return en(u,d,le(u,d),i,t.origin)}case"tab-right":{let m=h([s,o,0]);return en(a,m,le(a,m),i,t.origin)}case"tab-left":{let u=[o,s,0],m=[s,-o,0],g=h(u),p=h(m);return Re(e,en(g,p,le(g,p),i,t.origin))}}}var Un=Array.from({length:44},(t,n)=>4+n*4).concat([180]);function ho(t,n,e,r,s){let o=oe(n,t),i=oe(r,e),a=oe(s,e),l=le(o,a),d=ie(i,l);if(Math.abs(d)<1e-9)return!1;let h=1/d,u=oe(t,e),m=h*ie(u,l);if(m<1e-6||m>1-1e-6)return!1;let g=le(u,i),p=h*ie(o,g);if(p<1e-6||m+p>1-1e-6)return!1;let f=h*ie(a,g);return f>1e-6&&f<1-1e-6}var Bs=(t,n)=>{for(let e=0;e<3;e++)if(ho(t[e],t[(e+1)%3],n[0],n[1],n[2]))return!0;for(let e=0;e<3;e++)if(ho(n[e],n[(e+1)%3],t[0],t[1],t[2]))return!0;return!1};function qn(t,n={}){let e=t.card,r=e.width,s=e.depth,o=t.material.thickness,i=[],a=[],l=c=>i.push(c),d=(c,v,y)=>{let E=i.slice(v).filter(M=>M.severity==="error").length;a.push({name:c,passed:E===0,detail:E?`${E} problem${E>1?"s":""}`:y()})},h=new Map(t.panels.map(c=>[c.id,c])),m=e.spec.elements,g=c=>m[c]?.label??`element ${c+1}`,p=i.length,f=m.map((c,v)=>({e:c,i:v})).filter(c=>c.e.type==="step"),x=[...f].sort((c,v)=>c.e.x-v.e.x);for(let{e:c,i:v}of f){let y=g(v);c.x<5&&l({severity:"error",code:"STEP_AT_EDGE",message:`${y} starts ${c.x.toFixed(1)} mm from the card's left edge; the paper left there is too thin to hold the card together.`,value:c.x,fix:"Keep at least 5 mm between a block and the card's edge: move it right."}),c.x+c.width>r-5&&l({severity:"error",code:"STEP_AT_EDGE",message:`${y} ends ${(r-c.x-c.width).toFixed(1)} mm from the card's right edge (the card is ${r} mm wide).`,value:r-c.x-c.width,fix:"Keep at least 5 mm between a block and the card's edge: move it left or make it narrower."}),c.depth>s-6&&l({severity:"error",code:"STEP_TOO_DEEP",message:`${y} is ${c.depth} mm deep, so its cut runs almost to the edge of the ${s} mm page.`,value:c.depth,fix:`Make it at most ${s-6} mm deep.`}),c.height>s-6&&l({severity:"error",code:"STEP_TOO_TALL",message:`${y} is ${c.height} mm tall, so its cut runs almost to the edge of the ${s} mm page.`,value:c.height,fix:`Make it at most ${s-6} mm tall.`}),c.width<8&&l({severity:"warning",code:"STEP_NARROW",message:`${y} is only ${c.width} mm wide and will be flimsy.`,value:c.width,fix:"Make blocks at least 8 mm wide."}),(c.depth<5||c.height<5)&&l({severity:"warning",code:"STEP_SMALL",message:`${y} is ${c.depth} mm deep and ${c.height} mm tall; under 5 mm it barely shows.`,fix:"Make depth and height at least 5 mm."});let E=c.roofHeight??0;E>c.depth-3&&l({severity:"error",code:"ROOF_TOO_TALL",message:`${y}'s roof is ${E} mm tall but the block is only ${c.depth} mm deep, so the roof would be cut out of the back page.`,value:E,fix:`Make the roof at most ${Math.max(0,c.depth-3)} mm tall, or make the block deeper.`});let M=h.get(`step-${v}-top`),T=M?.hinge?.segments??(M?.hinge?[M.hinge]:[]),R=T.length?T[0].b[0]-T[0].a[0]:0,V=T.length>1?T[T.length-1].b[0]-T[T.length-1].a[0]:R;M&&(T.length<(c.roof&&c.roof!=="flat"?2:1)||Math.min(R,V)<Kt-.5)&&l({severity:"error",code:"ROOF_LEAVES_NO_FOLD",message:`${y}'s roof is so wide that the block's top is held by only ${Math.max(0,Math.min(R,V)).toFixed(1)} mm of fold on one side.`,fix:`Leave at least ${Kt} mm of fold on each side of the roof.`})}for(let c=1;c<x.length;c++){let v=x[c-1],y=x[c],E=y.e.x-(v.e.x+v.e.width);E<0?l({severity:"error",code:"STEPS_OVERLAP",message:`${g(v.i)} and ${g(y.i)} overlap by ${(-E).toFixed(1)} mm along the spine.`,value:-E,fix:`Move ${g(y.i)} to x = ${(v.e.x+v.e.width+4).toFixed(0)} mm or more.`}):E<3&&l({severity:"error",code:"STEPS_TOO_CLOSE",message:`Only ${E.toFixed(1)} mm of paper between ${g(v.i)} and ${g(y.i)}: it will tear.`,value:E,fix:"Leave at least 3 mm between blocks, or join them into one wider block."})}let w=m.map((c,v)=>({e:c,i:v})).filter(c=>c.e.type==="vfold");for(let{e:c,i:v}of w){let y=g(v),E=c.angle??45;(E<15||E>80)&&l({severity:"error",code:"VFOLD_ANGLE",message:`${y} is glued at ${E}\xB0 to the spine; a V-fold needs 15\xB0 to 80\xB0.`,value:E,fix:"Use 30\xB0 to 60\xB0: smaller angles open wider and stand more upright."}),(c.at<2||c.at>r-2)&&l({severity:"error",code:"VFOLD_OFF_SPINE",message:`${y} sits at ${c.at} mm along a ${r} mm spine.`,value:c.at,fix:"Put `at` inside the card."});let M=h.get(`v-${v}-right`),T=h.get(`v-${v}-left`);if(!M||!T){l({severity:"error",code:"VFOLD_SHAPE_SPLIT",message:`${y}'s shape falls apart into several pieces when it is split along its centre fold.`,fix:"The shape must be one outline that crosses x = 0 from the base up."});continue}let R=e.motions[M.id].origin,V=z=>z.map(([I,N])=>[I-R[0],N-R[1]]),C=jn(V(M.outline),V(T.outline));C<Math.min(15,c.height*.4)&&l({severity:"error",code:"VFOLD_RIDGE_SHORT",message:`${y}'s centre fold is only ${C.toFixed(1)} mm long, so it will not stand up straight.`,value:C,fix:"The shape must be solid along its centre line from the base up."});for(let[z,I]of[["right",M],["left",T]]){let N=Qt(V(I.outline),z==="right"?1:-1),U=h.get(`v-${v}-tab-${z}`),F=U?Math.abs(U.hinge.b[0]-U.hinge.a[0]):0;(!U||F<10)&&l({severity:"error",code:"VFOLD_TAB_SHORT",message:U?`${y}'s ${z} half is glued along only ${F.toFixed(1)} mm.`:`${y}'s ${z} half is too narrow at its base (${N.toFixed(1)} mm from the centre fold) to take a glue tab.`,value:F,fix:"Widen the bottom of the shape or the whole piece so each half has at least 15 mm of base from the centre fold."})}(c.tab??9)<6&&l({severity:"warning",code:"VFOLD_TAB_NARROW",message:`${y}'s glue tabs are ${c.tab} mm deep; under 6 mm they tend to peel.`,value:c.tab})}if(d("Paper rules",p,()=>[f.length?`${f.length} block${f.length===1?"":"s"}`:"",w.length?`${w.length} V-fold${w.length===1?"":"s"}`:""].filter(Boolean).join(", ")+(f.length?", at least 3 mm of paper between cuts":", glue tabs long enough")),i.some(c=>c.code==="STEPS_OVERLAP")||f.some(({e:c})=>c.x<0||c.x+c.width>r||c.depth>=s||c.height>=s))return J();p=i.length;for(let c of t.panels)if(c.outline.length<3||he(c.outline)<1?l({severity:"error",code:"PANEL_DEGENERATE",message:`${c.label} has no area.`,panels:[c.id]}):kt(c.outline)||l({severity:"error",code:"PANEL_SELF_INTERSECTS",message:`${c.label}'s outline crosses itself.`,panels:[c.id],fix:"For a custom shape, list the points in order around it."}),c.hinge&&c.parent){let v=h.get(c.parent);for(let y of c.hinge.segments??[c.hinge])(!Je(c.outline,y.a,y.b,.02)||!Je(v.outline,y.a,y.b,.02))&&l({severity:"error",code:"HINGE_NOT_ON_PANEL",message:`The fold between ${c.label} and ${v.label} does not run along both of their edges.`,panels:[c.id,v.id]})}let $=t.panels.map(c=>ge(c.outline));for(let c=0;c<t.panels.length;c++)for(let v=c+1;v<t.panels.length;v++){let y=$[c],E=$[v];if(y.maxX<=E.minX||E.maxX<=y.minX||y.maxY<=E.minY||E.maxY<=y.minY)continue;let M=$t(t.panels[c].outline,t.panels[v].outline);M>.5&&l({severity:"error",code:"FLAT_OVERLAP",message:`${t.panels[c].label} and ${t.panels[v].label} overlap by ${M.toFixed(1)} mm\xB2 on the flat sheet.`,panels:[t.panels[c].id,t.panels[v].id],value:M,fix:"Check that every block is inside the card and that custom roofs and shapes stay inside their own area."})}for(let c of t.panels)for(let v of c.holes??[])St(v,Et(c.outline,2))>.3&&l({severity:"error",code:"WINDOW_AT_EDGE",message:`A window in ${c.label} is closer than 2 mm to its edge.`,panels:[c.id],fix:"Use fewer windows or a bigger face."});for(let c of t.marks??[]){let v=(c.outline[0][1]+c.outline[1][1]+c.outline[2][1])/3<0?h.get("page-1"):h.get("page-2"),y=St(c.outline,v.outline);y>1&&l({severity:"error",code:"TAB_OFF_PAGE",message:`A glue tab of ${c.label??"a V-fold"} lands ${y.toFixed(0)} mm\xB2 off the paper (over a cut-out or past the page edge).`,value:y,fix:"Move the V-fold along the spine, away from the blocks, or make it smaller."})}d("Flat layout",p,()=>`${t.panels.length} panels, no overlap`+((t.marks??[]).length?`, ${(t.marks??[]).length} glue tabs land on the paper`:"")+(t.panels.some(c=>c.holes?.length)?", windows clear of the edges":""));let b=ge(t.panels.filter(c=>c.piece==="card").flatMap(c=>c.outline)),A=n.sheet??"A4",_=Array.isArray(A)?A:rt[A];if(_){p=i.length;let c=(y,E)=>y+10<=_[0]&&E+10<=_[1]||y+10<=_[1]&&E+10<=_[0];c(b.w,b.h)||l({severity:"error",code:"SHEET_TOO_SMALL",message:`The open card is ${b.w.toFixed(0)} \xD7 ${b.h.toFixed(0)} mm and does not fit on ${Array.isArray(A)?"the sheet":A} (${_[0]} \xD7 ${_[1]} mm) with a 5 mm margin.`,fix:"Use a bigger sheet or a smaller card."});let v=ge(t.panels.flatMap(y=>y.outline));c(b.w,b.h)&&!c(v.w,v.h)&&l({severity:"info",code:"PIECES_ON_SECOND_SHEET",message:"The V-fold pieces do not fit beside the card: cut them from a second sheet."}),d(`Fits on ${Array.isArray(A)?"the sheet":A}`,p,()=>`card ${b.w.toFixed(0)} \xD7 ${b.h.toFixed(0)} mm open`)}if(i.some(c=>c.severity==="error"&&["PANEL_DEGENERATE","PANEL_SELF_INTERSECTS","VFOLD_SHAPE_SPLIT"].includes(c.code)))return J();p=i.length;let D=c=>{let v=Yn(t,c);return{T:v,at:(y,E)=>xe(v.get(y),ke(E))}},B=0,H=0;for(let c of Un){let{T:v,at:y}=D(c);for(let E of t.panels)if(E.hinge&&E.parent)for(let M of[E.hinge.a,E.hinge.b]){let T=Me(y(E.id,M),y(E.parent,M));T>B&&(B=T,H=c)}for(let E of t.links??[])for(let M of[E.a,E.b]){let T=Me(y(E.panel,M),y(E.other,M));T>B&&(B=T,H=c)}for(let E of e.glued){let M=v.get(E.target),T=[M.r[2],M.r[5],M.r[8]],R=M.t;for(let V of h.get(E.panel).outline){let C=y(E.panel,V),z=Math.abs(ie(oe(C,R),T));z>B&&(B=z,H=c)}}}B>.05&&l({severity:"error",code:"PAPER_TEARS",message:`The paper would stretch by ${B.toFixed(2)} mm at ${H}\xB0: the pieces cannot move together.`,value:B}),d("Moves as one piece of paper",p,()=>`every fold and glue tab holds from closed to flat (${Un.length} angles)`),p=i.length;let Z=new Set,G=(c,v)=>{Z.add(`${c}|${v}`),Z.add(`${v}|${c}`)};for(let c of t.panels)c.parent&&G(c.id,c.parent);for(let c of t.links??[])G(c.panel,c.other);for(let c of e.glued)G(c.panel,c.target);for(let{i:c}of w)G(`v-${c}-right`,"page-2"),G(`v-${c}-left`,"page-1"),G(`v-${c}-tab-left`,`v-${c}-right`),G(`v-${c}-tab-right`,`v-${c}-left`);let S=.6,q=new Map(t.panels.map(c=>{let v=Et(c.outline,S),y=v.length>=3?Mt(v):[];return[c.id,{ins:v,idx:y}]})),Y=new Set;for(let c of Un){let{T:v}=D(c),y=t.panels.map(E=>{let{ins:M,idx:T}=q.get(E.id),R=v.get(E.id),V=M.map(N=>xe(R,ke(N))),C=[];for(let N=0;N<T.length;N+=3)C.push([V[T[N]],V[T[N+1]],V[T[N+2]]]);let z=[1/0,1/0,1/0],I=[-1/0,-1/0,-1/0];for(let N of V)for(let U=0;U<3;U++)z[U]=Math.min(z[U],N[U]),I[U]=Math.max(I[U],N[U]);return{panel:E,pts:V,tris:C,min:z,max:I}});for(let E=0;E<y.length;E++)for(let M=E+1;M<y.length;M++){let T=y[E],R=y[M],V=`${T.panel.id}|${R.panel.id}`;if(Z.has(V)||Y.has(V))continue;let C=!1;for(let I=0;I<3;I++)(T.max[I]<R.min[I]||R.max[I]<T.min[I])&&(C=!0);if(C)continue;let z=!1;for(let I of T.tris){for(let N of R.tris)if(Bs(I,N)){z=!0;break}if(z)break}z&&(Y.add(V),l({severity:"error",code:"COLLISION",message:`${T.panel.label} runs into ${R.panel.label} when the card is open at ${c}\xB0.`,panels:[T.panel.id,R.panel.id],value:c,fix:Ls(t,T.panel,R.panel)}))}}d("Nothing collides while it opens and closes",p,()=>"checked every 4\xB0 from 4\xB0 to 180\xB0"),p=i.length;{let{at:c}=D(0),v=new Map;for(let y of t.panels){let E=e.element[y.id];if(!(E<0))for(let M of y.outline){let T=c(y.id,M),R=Math.max(-T[0],T[0]-r,-s-T[1],T[1]);R>(v.get(E)??0)&&v.set(E,R)}}for(let[y,E]of v){if(E<=.3)continue;let M=m[y],T=M.type==="step"?`Depth + height + roof must be at most ${s} mm on this ${s} mm page (now ${(M.depth+M.height+(M.roofHeight??0)).toFixed(0)} mm): lower the block or its roof, or make it shallower.`:`Make it about ${Math.ceil(E+2)} mm shorter, or move it ${Math.ceil(E+2)} mm away from the edge it crosses, or glue it at a different angle.`;l({severity:"error",code:"STICKS_OUT",message:`${g(y)} sticks ${E.toFixed(1)} mm out of the card when it is closed.`,value:E,fix:T})}}d("Closes flat inside the card",p,()=>`everything stays inside the ${r} \xD7 ${s} mm closed card`);let X=D(e.display),W=0,ne=0;for(let c of t.panels)if(!(e.element[c.id]<0))for(let v of c.outline){let y=X.at(c.id,v);e.display===180?W=Math.max(W,y[2]):(W=Math.max(W,y[2]),ne=Math.max(ne,-y[1]))}return f.length&&w.length&&l({severity:"info",code:"MIXED_ANGLES",message:"This card mixes blocks (they stand at 90\xB0 and lie flat at 180\xB0) with V-folds (they stand best at 180\xB0). It is shown at 90\xB0."}),a.push({name:"Stands up when open",passed:!0,detail:e.display===90?`blocks stand up to ${W.toFixed(0)} mm tall and ${ne.toFixed(0)} mm out from the back page at 90\xB0`:`stands ${W.toFixed(0)} mm tall when the card is open flat`}),J();function J(){let c=i.filter(V=>V.severity==="error").length,v=i.filter(V=>V.severity==="warning").length,y=c===0,E=ge(t.panels.flatMap(V=>V.outline)),M=Oe(t),T=t.panels.filter(V=>V.role==="glue").reduce((V,C)=>V+he(C.outline),0),R=V=>Math.round(V*10)/10;return{ok:y,summary:y?`Opens and closes correctly: ${a.length} checks passed${v?`, ${v} warning${v>1?"s":""}`:""}.`:`${c} problem${c>1?"s":""} found${v?` and ${v} warning${v>1?"s":""}`:""}. Fix them and check again.`,checks:a,issues:i,measurements:{sheet:{width:R(E.w),height:R(E.h)},boardArea:R(t.panels.reduce((V,C)=>V+he(C.outline)-(C.holes??[]).reduce((z,I)=>z+he(I),0),0)),cutLength:R(tt(M)),creaseLength:R(tt(Be(t))),glueArea:R(T),panels:t.panels.length,pieces:[]}}}}function Ls(t,n,e){let r=t.card.element[n.id],s=t.card.element[e.id];return r>=0&&s>=0&&r!==s?"Move one of them further along the spine, make it smaller, or give both V-folds the same angle (V-folds with the same angle move in parallel and never meet).":"Make the piece smaller or move it along the spine."}function tn(t,n,e={}){let r=t.card,s=r.spec.elements.filter(d=>d.type==="step").length,o=r.spec.elements.length-s,i=[s?`${s} cut-out block${s>1?"s":""}`:"",o?`${o} V-fold${o>1?"s":""}`:""].filter(Boolean).join(" and "),a=`${r.width} \xD7 ${r.depth} mm closed \xB7 ${i} \xB7 seen at ${r.display}\xB0`,l={pattern:t,report:n,svg:Ue(t,{profile:"print"}),dxf:qe(t),slug:it(t.name)};return`<!DOCTYPE html>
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
  <div class="dl-head"><div><h2>Dieline</h2><p>${Pe(`${n.measurements.sheet.width} \xD7 ${n.measurements.sheet.height} mm \xB7 cut ${Math.round(n.measurements.cutLength)} mm \xB7 fold ${Math.round(n.measurements.creaseLength)} mm.`)} ${o?"Glue each V-fold's tabs on the dotted marks, printed side down.":"Cut the solid lines, score the folds, then fold the card in half and push each block forward."}</p></div><button id="dieline-close" aria-label="Close">\u2715</button></div>
  <div id="dieline-art"></div>
  <div class="dl-foot"><button id="dl-svg" class="primary">Download SVG</button><button id="dl-dxf">Download DXF</button></div>
</aside>
<script>window.__CARD__ = ${Bn(l)};</script>
${In(e.viewerModule,"card-viewer")}
</body>
</html>`}var Gn={"old-town":{summary:"Kirigami street cut from one sheet: five houses with spire, gables, stepped roof, saw-tooth roof and windows. Stands at 90\xB0.",spec:{name:"Old town",card:{width:150,depth:105},elements:[{type:"step",x:10,width:20,depth:24,height:54,roof:"spire",windows:{rows:4,cols:2},label:"Church"},{type:"step",x:34,width:26,depth:18,height:34,roof:"gable",windows:{rows:2,cols:2},door:!0,label:"Bakery"},{type:"step",x:64,width:24,depth:28,height:58,roof:"tiers",windows:{rows:5,cols:2},label:"Town hall"},{type:"step",x:92,width:22,depth:20,height:40,roof:"arch",windows:{rows:3,cols:2,shape:"arched"},label:"Chapel"},{type:"step",x:118,width:22,depth:22,height:30,roof:"sawtooth",windows:{rows:2,cols:2},door:!0,label:"Workshop"}]}},castle:{summary:"Kirigami castle: a crenellated keep with an arched door between two spired towers. Stands at 90\xB0.",spec:{name:"Castle",card:{width:150,depth:105},elements:[{type:"step",x:22,width:20,depth:30,height:56,roof:"spire",windows:{rows:3,cols:1,shape:"arched"},label:"West tower"},{type:"step",x:46,width:58,depth:22,height:42,roof:"crenels",roofHeight:8,windows:{rows:1,cols:4,shape:"arched"},door:!0,label:"Keep"},{type:"step",x:108,width:20,depth:30,height:56,roof:"spire",windows:{rows:3,cols:1,shape:"arched"},label:"East tower"}]}},forest:{summary:"Three V-folds glued across the spine: a mountain range at the back, a forest in the middle, a fir tree in front. Stands when the card is open flat (180\xB0).",spec:{name:"Into the forest",card:{width:150,depth:105,color:"#f3eee4"},elements:[{type:"vfold",at:118,angle:60,width:110,height:62,shape:"mountains",label:"Mountains"},{type:"vfold",at:76,angle:60,width:92,height:54,shape:"forest",label:"Forest"},{type:"vfold",at:38,angle:60,width:52,height:34,shape:"tree",label:"Fir tree"}]}},love:{summary:"A big heart standing in the middle of the card with a small one in front of it. Stands when the card is open flat (180\xB0).",spec:{name:"With love",card:{width:150,depth:105,color:"#f7f1ea"},elements:[{type:"vfold",at:92,angle:70,width:96,height:76,shape:"heart",label:"Big heart"},{type:"vfold",at:40,angle:70,width:56,height:36,shape:"heart",color:"#e2838a",label:"Small heart"}]}}};function Xn(t,n={}){let e=Hn(t);return{pattern:e,report:qn(e,n)}}var ql={type:"string",enum:Object.keys(Gn),description:"Start from an example card instead of writing one."};var Gl={type:"string",description:`Sheet the layout must fit: ${Object.keys(rt).join(", ")}, or "WxH" in mm (e.g. "500x700").`};var Xl={type:"string",enum:Gt.map(t=>t.id),description:"Template id from list_box_templates."};var Wl=["Design your own box, tray, sleeve, gift box or any folded shape when no template fits, and have the engine fold it in 3D and check it.","Describe the flat net panel by panel, as you would draw it on paper: the first panel lies flat (width and height); every other panel folds `on` a panel, along one of its `edge`s (top, bottom, left, right as drawn on the sheet), reaches `height` mm from that fold and folds by `fold` degrees.","The engine computes the exact outlines, folds the net and runs every check (flat overlap, glue flaps, lids, collisions, size, closed sides, edges that should meet) and lists the open edges and each panel's edge names.","Read the result: if it is NOT READY or cannot be built, change the net as the messages say and call again. Most boxes need 2-4 rounds.","Give `steps` with one short sentence each: they become the step-by-step assembly guide in the 3D preview and in the result.",'Example (open tray 80 x 60 x 30 mm): {"name": "Tray", "size": [80, 60, 30], "closedSides": 5, "panels": [{"id": "base", "width": 80, "height": 60}, {"id": "front", "on": "base", "edge": "bottom", "height": 30}, {"id": "back", "on": "base", "edge": "top", "height": 30}, {"id": "left", "on": "base", "edge": "left", "height": 30}, {"id": "right", "on": "base", "edge": "right", "height": 30}, {"id": "lf", "label": "Corner flap", "on": "left", "edge": "bottom", "height": 14, "insetEnd": 0.6, "taperEnd": 4, "glueTo": "front"}, ...], "steps": [{"say": "Fold the corner flaps in", "folds": ["lf", ...]}, {"say": "Raise the walls and glue the corners", "folds": ["front", "back", "left", "right"]}]}'].join(" ");var fo=`// fold-engine 3D pop-up card preview. Built from viewer/card.ts. three.js is loaded by the page's import map.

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

// src/instructions.ts
var FLAT_INSTRUCTION = 'Cut out the pattern, crease every fold line and lay it printed side down. Each fold below goes "in", toward the unprinted side that becomes the inside, unless it says "back".';
function nameInSentence(label) {
  const l = /^[A-Z][a-z]/.test(label) ? label[0].toLowerCase() + label.slice(1) : label;
  return /^(the|a|an)\\s/i.test(l) || /\\d$/.test(l) ? l : \`the \${l}\`;
}
var plural = (w) => /(s|x|ch|sh)$/.test(w) ? \`\${w}es\` : /[^aeiou]y$/.test(w) ? \`\${w.slice(0, -1)}ies\` : \`\${w}s\`;
var NUMBERS = ["", "", "two", "three", "four", "five", "six", "seven", "eight"];
function groupNames(labels) {
  const counts2 = /* @__PURE__ */ new Map();
  for (const l of labels) counts2.set(l, (counts2.get(l) ?? 0) + 1);
  return list([...counts2].map(([l, c]) => {
    if (c === 1) return nameInSentence(l);
    const base = nameInSentence(l).replace(/^the /, "");
    const m = /^(.*?)(\\s*\\(.*\\))?$/.exec(base);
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
  return p.steps.map((st) => {
    const moving = p.panels.filter((x) => x.parent && (x.step ?? 1) === st.n);
    const groups = /* @__PURE__ */ new Map();
    for (const x of moving) {
      const k = foldPhrase(x.angle ?? 0);
      groups.set(k, [...groups.get(k) ?? [], x]);
    }
    const actions = [];
    for (const [phrase, xs] of groups) actions.push(\`Fold \${groupNames(xs.map((x) => x.label))} \${phrase}.\`);
    actions.push(...glueLines(st.n));
    const pieces = p.pieces.filter((x) => x.pose && (x.poseStep ?? p.steps.length) === st.n);
    return { n: st.n, title: st.label, actions, moving: moving.map((x) => x.id), pieces: pieces.map((x) => x.id) };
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
    const mat = line.material;
    if (highlighted.has(panel.id)) {
      mat.color.setHex(FOLD_BLUE);
      mat.opacity = 1;
    } else {
      mat.color.setHex(5981746);
      mat.opacity = 0.4 - 0.26 * Math.max(0, Math.min(1, k));
    }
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
  for (const panel of P.panels) {
    const on = highlighted.has(panel.id);
    meshes.get(panel.id).material = on ? HI : NORMAL;
    outlines.get(panel.id).material = on ? edgeHiMat : edgeLineMat;
  }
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
  if (forward && n > 0) anim = { u0: n - 1, u1: end, t0: performance.now(), dur: 1150 };
  else {
    anim = null;
    u = end;
  }
  setHighlight(n > 0 ? [...GUIDE[n - 1].moving, ...P.panels.filter((x) => GUIDE[n - 1].pieces.includes(x.piece)).map((x) => x.id)] : []);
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
  let k = 0;
  for (const id of highlighted) {
    const mesh = meshes.get(id);
    mesh.geometry.computeBoundingSphere();
    m.add(mesh.geometry.boundingSphere.center.clone().applyMatrix4(mesh.matrix));
    k++;
  }
  m.divideScalar(k).sub(c);
  const h = new THREE.Vector3(m.x, 0, m.z);
  if (h.length() < size * 0.12) return;
  h.normalize();
  const base = new THREE.Vector3(VIEW_DIR.x, 0, VIEW_DIR.z).normalize();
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
    setHighlight(cur > 0 ? GUIDE[cur - 1].moving : []);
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
    const k = Math.min(1, (now - anim.t0) / anim.dur);
    u = anim.u0 + (anim.u1 - anim.u0) * k;
    if (k >= 1) anim = null;
  }
  const box = pose(u);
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
`;var xo=t=>Buffer.from(t.replace(/-/g,"+").replace(/_/g,"/"),"base64");function bo(t){let n=new URL(t.url).searchParams;if(n.get("c"))return Cs(n.get("c"));let e;try{if(n.get("z")){let s=n.get("z");if(s.length>6e4)throw new Error("Pattern too large for a link.");e=Nn(JSON.parse(go(xo(s),{maxOutputLength:2e6}).toString("utf8")))}else{let s=n.get("p")?JSON.parse(n.get("p")):{};e=Rn(n.get("t")??"reverse-tuck-end",s)}}catch(s){let o=s instanceof et?s.errors.join(" "):s.message;return new Response(`Cannot build this pattern: ${o}`,{status:400,headers:{"content-type":"text/plain; charset=utf-8"}})}let r=Ln(e,Pt(e),{viewerModule:mo});return new Response(r,{status:200,headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=3600"}})}function Cs(t){let n;try{if(t.length>6e4)throw new Error("Card too large for a link.");let e=JSON.parse(go(xo(t),{maxOutputLength:5e5}).toString("utf8")),{pattern:r,report:s}=Xn(e);n=tn(r,s,{viewerModule:fo})}catch(e){let r=e instanceof Ce?e.errors.join(" "):e.message;return new Response(`Cannot build this card: ${r}`,{status:400,headers:{"content-type":"text/plain; charset=utf-8"}})}return new Response(n,{status:200,headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=3600"}})}var mc=t=>bo(t);export{mc as GET};
