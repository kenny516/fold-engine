// fold-engine hosted server. Built from src/ and remote/src/ by `npm run build`.
var Er=Object.create;var dn=Object.defineProperty;var kr=Object.getOwnPropertyDescriptor;var Sr=Object.getOwnPropertyNames;var Mr=Object.getPrototypeOf,$r=Object.prototype.hasOwnProperty;var mn=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};var Pr=(t,e,n,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Sr(e))!$r.call(t,i)&&i!==n&&dn(t,i,{get:()=>e[i],enumerable:!(r=kr(e,i))||r.enumerable});return t};var Tr=(t,e,n)=>(n=t!=null?Er(Mr(t)):{},Pr(e||!t||!t.__esModule?dn(n,"default",{value:t,enumerable:!0}):n,t));var yn=mn((Tt,At)=>{/**
 * splaytree v3.2.4
 * Fast Splay tree for Node and browser
 *
 * @author Alexander Milevski <alex@milevski.co>
 * @license MIT
 * @preserve
 */(function(t,e){typeof Tt=="object"&&typeof At<"u"?At.exports=e():typeof define=="function"&&define.amd?define([],e):(t=typeof globalThis<"u"?globalThis:t||self,t.SplayTree=e())})(Tt,function(){var t=class{constructor(l,p){this.next=null,this.key=l,this.data=p,this.left=null,this.right=null}};function e(l,p){return l>p?1:l<p?-1:0}function n(l,p,b){let y=new t(null,null),g=y,v=y;for(;;){let w=b(l,p.key);if(w<0){if(p.left===null)break;if(b(l,p.left.key)<0){let S=p.left;if(p.left=S.right,S.right=p,p=S,p.left===null)break}v.left=p,v=p,p=p.left}else if(w>0){if(p.right===null)break;if(b(l,p.right.key)>0){let S=p.right;if(p.right=S.left,S.left=p,p=S,p.right===null)break}g.right=p,g=p,p=p.right}else break}return g.right=p.left,v.left=p.right,p.left=y.right,p.right=y.left,p}function r(l,p,b,y){let g=new t(l,p);if(b===null)return g.left=g.right=null,g;b=n(l,b,y);let v=y(l,b.key);return v<0?(g.left=b.left,g.right=b,b.left=null):v>=0&&(g.right=b.right,g.left=b,b.right=null),g}function i(l,p,b){let y=null,g=null;if(p){p=n(l,p,b);let v=b(p.key,l);v===0?(y=p.left,g=p.right):v<0?(g=p.right,p.right=null,y=p):(y=p.left,p.left=null,g=p)}return{left:y,right:g}}function o(l,p,b){return p===null?l:(l===null||(p=n(l.key,p,b),p.left=l),p)}function s(l,p,b,y,g){if(l){y(`${p}${b?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 "}${g(l)}
`);let v=p+(b?"    ":"\u2502   ");l.left&&s(l.left,v,!1,y,g),l.right&&s(l.right,v,!0,y,g)}}var a=class{constructor(l=e){this._root=null,this._size=0,this._comparator=l}insert(l,p){return this._size++,this._root=r(l,p,this._root,this._comparator)}add(l,p){let b=new t(l,p);this._root===null&&(b.left=b.right=null,this._size++,this._root=b);let y=this._comparator,g=n(l,this._root,y),v=y(l,g.key);return v===0?this._root=g:(v<0?(b.left=g.left,b.right=g,g.left=null):v>0&&(b.right=g.right,b.left=g,g.right=null),this._size++,this._root=b),this._root}remove(l){this._root=this._remove(l,this._root,this._comparator)}_remove(l,p,b){let y;return p===null?null:(p=n(l,p,b),b(l,p.key)===0?(p.left===null?y=p.right:(y=n(l,p.left,b),y.right=p.right),this._size--,y):p)}pop(){let l=this._root;if(l){for(;l.left;)l=l.left;return this._root=n(l.key,this._root,this._comparator),this._root=this._remove(l.key,this._root,this._comparator),{key:l.key,data:l.data}}return null}findStatic(l){let p=this._root,b=this._comparator;for(;p;){let y=b(l,p.key);if(y===0)return p;p=y<0?p.left:p.right}return null}find(l){return this._root&&(this._root=n(l,this._root,this._comparator),this._comparator(l,this._root.key)!==0)?null:this._root}contains(l){let p=this._root,b=this._comparator;for(;p;){let y=b(l,p.key);if(y===0)return!0;p=y<0?p.left:p.right}return!1}forEach(l,p){let b=this._root,y=[],g=!1;for(;!g;)b===null?y.length===0?g=!0:(b=y.pop(),l.call(p,b),b=b.right):(y.push(b),b=b.left);return this}range(l,p,b,y){let g=[],v=this._comparator,w=this._root,S;for(;g.length!==0||w;)if(w)g.push(w),w=w.left;else{if(w=g.pop(),S=v(w.key,p),S>0)break;if(v(w.key,l)>=0&&b.call(y,w))return this;w=w.right}return this}keys(){let l=[];return this.forEach(({key:p})=>{l.push(p)}),l}values(){let l=[];return this.forEach(({data:p})=>{l.push(p)}),l}min(){return this._root?this.minNode(this._root).key:null}max(){return this._root?this.maxNode(this._root).key:null}minNode(l=this._root){if(l)for(;l.left;)l=l.left;return l}maxNode(l=this._root){if(l)for(;l.right;)l=l.right;return l}at(l){let p=this._root,b=!1,y=0,g=[];for(;!b;)if(p)g.push(p),p=p.left;else if(g.length>0){if(p=g.pop(),y===l)return p;y++,p=p.right}else b=!0;return null}next(l){let p=this._root,b=null;if(l.right){for(b=l.right;b.left;)b=b.left;return b}let y=this._comparator;for(;p;){let g=y(l.key,p.key);if(g===0)break;g<0?(b=p,p=p.left):p=p.right}return b}prev(l){let p=this._root,b=null;if(l.left!==null){for(b=l.left;b.right;)b=b.right;return b}let y=this._comparator;for(;p;){let g=y(l.key,p.key);if(g===0)break;g<0?p=p.left:(b=p,p=p.right)}return b}clear(){return this._root=null,this._size=0,this}toList(){return h(this._root)}load(l,p=[],b=!1){let y=l.length,g=this._comparator;if(b&&x(l,p,0,y-1,g),this._root===null)this._root=c(l,p,0,y),this._size=y;else{let v=m(this.toList(),f(l,p),g);y=this._size+y,this._root=u({head:v},0,y),this._size=y}return this}isEmpty(){return this._root===null}get size(){return this._size}get root(){return this._root}toString(l=p=>String(p.key)){let p=[];return s(this._root,"",!0,b=>p.push(b),l),p.join("")}update(l,p,b){let y=this._comparator;this._root===null?this._size++:(this._root=n(l,this._root,y),y(l,this._root.key)!==0&&this._size++);let{left:g,right:v}=i(l,this._root,y);y(l,p)<0?v=r(p,b,v,y):g=r(p,b,g,y),this._root=o(g,v,y)}split(l){return i(l,this._root,this._comparator)}*[Symbol.iterator](){let l=this._root,p=[],b=!1;for(;!b;)l===null?p.length===0?b=!0:(l=p.pop(),yield l,l=l.right):(p.push(l),l=l.left)}};function c(l,p,b,y){let g=y-b;if(g>0){let v=b+Math.floor(g/2),w=l[v],S=p[v],P=new t(w,S);return P.left=c(l,p,b,v),P.right=c(l,p,v+1,y),P}return null}function f(l,p){let b=new t(null,null),y=b;for(let g=0;g<l.length;g++)y=y.next=new t(l[g],p[g]);return y.next=null,b.next}function h(l){let p=l,b=[],y=!1,g=new t(null,null),v=g;for(;!y;)p?(b.push(p),p=p.left):b.length>0?(p=v=v.next=b.pop(),p=p.right):y=!0;return v.next=null,g.next}function u(l,p,b){let y=b-p;if(y>0){let g=p+Math.floor(y/2),v=u(l,p,g),w=l.head;return w.left=v,l.head=l.head.next,w.right=u(l,g+1,b),w}return null}function m(l,p,b){let y=new t(null,null),g=y,v=l,w=p;for(;v!==null&&w!==null;)b(v.key,w.key)<0?(g.next=v,v=v.next):(g.next=w,w=w.next),g=g.next;return v===null?w!==null&&(g.next=w):g.next=v,y.next}function x(l,p,b,y,g){if(b>=y)return;let v=l[b+y>>1],w=b-1,S=y+1;for(;;){do w++;while(g(l[w],v)<0);do S--;while(g(l[S],v)>0);if(w>=S)break;let P=l[w];l[w]=l[S],l[S]=P,P=p[w],p[w]=p[S],p[S]=P}x(l,p,b,S,g),x(l,p,S+1,y,g)}return a})});var Rn=mn((Co,An)=>{"use strict";var Ar=yn();function Rr(t){return t&&typeof t=="object"&&"default"in t?t:{default:t}}var zt=Rr(Ar),Ge=(t,e)=>t.ll.x<=e.x&&e.x<=t.ur.x&&t.ll.y<=e.y&&e.y<=t.ur.y,It=(t,e)=>{if(e.ur.x<t.ll.x||t.ur.x<e.ll.x||e.ur.y<t.ll.y||t.ur.y<e.ll.y)return null;let n=t.ll.x<e.ll.x?e.ll.x:t.ll.x,r=t.ur.x<e.ur.x?t.ur.x:e.ur.x,i=t.ll.y<e.ll.y?e.ll.y:t.ll.y,o=t.ur.y<e.ur.y?t.ur.y:e.ur.y;return{ll:{x:n,y:i},ur:{x:r,y:o}}},ve=Number.EPSILON;ve===void 0&&(ve=Math.pow(2,-52));var Ir=ve*ve,vn=(t,e)=>{if(-ve<t&&t<ve&&-ve<e&&e<ve)return 0;let n=t-e;return n*n<Ir*t*e?0:t<e?-1:1},Bt=class{constructor(){this.reset()}reset(){this.xRounder=new lt,this.yRounder=new lt}round(e,n){return{x:this.xRounder.round(e),y:this.yRounder.round(n)}}},lt=class{constructor(){this.tree=new zt.default,this.round(0)}round(e){let n=this.tree.add(e),r=this.tree.prev(n);if(r!==null&&vn(n.key,r.key)===0)return this.tree.remove(e),r.key;let i=this.tree.next(n);return i!==null&&vn(n.key,i.key)===0?(this.tree.remove(e),i.key):e}},We=new Bt,de=11102230246251565e-32,te=134217729,Br=(3+8*de)*de;function Rt(t,e,n,r,i){let o,s,a,c,f=e[0],h=r[0],u=0,m=0;h>f==h>-f?(o=f,f=e[++u]):(o=h,h=r[++m]);let x=0;if(u<t&&m<n)for(h>f==h>-f?(s=f+o,a=o-(s-f),f=e[++u]):(s=h+o,a=o-(s-h),h=r[++m]),o=s,a!==0&&(i[x++]=a);u<t&&m<n;)h>f==h>-f?(s=o+f,c=s-o,a=o-(s-c)+(f-c),f=e[++u]):(s=o+h,c=s-o,a=o-(s-c)+(h-c),h=r[++m]),o=s,a!==0&&(i[x++]=a);for(;u<t;)s=o+f,c=s-o,a=o-(s-c)+(f-c),f=e[++u],o=s,a!==0&&(i[x++]=a);for(;m<n;)s=o+h,c=s-o,a=o-(s-c)+(h-c),h=r[++m],o=s,a!==0&&(i[x++]=a);return(o!==0||x===0)&&(i[x++]=o),x}function _r(t,e){let n=e[0];for(let r=1;r<t;r++)n+=e[r];return n}function Xe(t){return new Float64Array(t)}var Vr=(3+16*de)*de,Lr=(2+12*de)*de,Fr=(9+64*de)*de*de,Be=Xe(4),wn=Xe(8),En=Xe(12),kn=Xe(16),re=Xe(4);function Nr(t,e,n,r,i,o,s){let a,c,f,h,u,m,x,l,p,b,y,g,v,w,S,P,z,R,V=t-i,q=n-i,Y=e-o,C=r-o;w=V*C,m=te*V,x=m-(m-V),l=V-x,m=te*C,p=m-(m-C),b=C-p,S=l*b-(w-x*p-l*p-x*b),P=Y*q,m=te*Y,x=m-(m-Y),l=Y-x,m=te*q,p=m-(m-q),b=q-p,z=l*b-(P-x*p-l*p-x*b),y=S-z,u=S-y,Be[0]=S-(y+u)+(u-z),g=w+y,u=g-w,v=w-(g-u)+(y-u),y=v-P,u=v-y,Be[1]=v-(y+u)+(u-P),R=g+y,u=R-g,Be[2]=g-(R-u)+(y-u),Be[3]=R;let K=_r(4,Be),Z=Lr*s;if(K>=Z||-K>=Z||(u=t-V,a=t-(V+u)+(u-i),u=n-q,f=n-(q+u)+(u-i),u=e-Y,c=e-(Y+u)+(u-o),u=r-C,h=r-(C+u)+(u-o),a===0&&c===0&&f===0&&h===0)||(Z=Fr*s+Br*Math.abs(K),K+=V*h+C*a-(Y*f+q*c),K>=Z||-K>=Z))return K;w=a*C,m=te*a,x=m-(m-a),l=a-x,m=te*C,p=m-(m-C),b=C-p,S=l*b-(w-x*p-l*p-x*b),P=c*q,m=te*c,x=m-(m-c),l=c-x,m=te*q,p=m-(m-q),b=q-p,z=l*b-(P-x*p-l*p-x*b),y=S-z,u=S-y,re[0]=S-(y+u)+(u-z),g=w+y,u=g-w,v=w-(g-u)+(y-u),y=v-P,u=v-y,re[1]=v-(y+u)+(u-P),R=g+y,u=R-g,re[2]=g-(R-u)+(y-u),re[3]=R;let ie=Rt(4,Be,4,re,wn);w=V*h,m=te*V,x=m-(m-V),l=V-x,m=te*h,p=m-(m-h),b=h-p,S=l*b-(w-x*p-l*p-x*b),P=Y*f,m=te*Y,x=m-(m-Y),l=Y-x,m=te*f,p=m-(m-f),b=f-p,z=l*b-(P-x*p-l*p-x*b),y=S-z,u=S-y,re[0]=S-(y+u)+(u-z),g=w+y,u=g-w,v=w-(g-u)+(y-u),y=v-P,u=v-y,re[1]=v-(y+u)+(u-P),R=g+y,u=R-g,re[2]=g-(R-u)+(y-u),re[3]=R;let ue=Rt(ie,wn,4,re,En);w=a*h,m=te*a,x=m-(m-a),l=a-x,m=te*h,p=m-(m-h),b=h-p,S=l*b-(w-x*p-l*p-x*b),P=c*f,m=te*c,x=m-(m-c),l=c-x,m=te*f,p=m-(m-f),b=f-p,z=l*b-(P-x*p-l*p-x*b),y=S-z,u=S-y,re[0]=S-(y+u)+(u-z),g=w+y,u=g-w,v=w-(g-u)+(y-u),y=v-P,u=v-y,re[1]=v-(y+u)+(u-P),R=g+y,u=R-g,re[2]=g-(R-u)+(y-u),re[3]=R;let be=Rt(ue,En,4,re,kn);return kn[be-1]}function zr(t,e,n,r,i,o){let s=(e-o)*(n-i),a=(t-i)*(r-o),c=s-a,f=Math.abs(s+a);return Math.abs(c)>=Vr*f?c:-Nr(t,e,n,r,i,o,f)}var at=(t,e)=>t.x*e.y-t.y*e.x,Tn=(t,e)=>t.x*e.x+t.y*e.y,Sn=(t,e,n)=>{let r=zr(t.x,t.y,e.x,e.y,n.x,n.y);return r>0?-1:r<0?1:0},ct=t=>Math.sqrt(Tn(t,t)),Or=(t,e,n)=>{let r={x:e.x-t.x,y:e.y-t.y},i={x:n.x-t.x,y:n.y-t.y};return at(i,r)/ct(i)/ct(r)},Cr=(t,e,n)=>{let r={x:e.x-t.x,y:e.y-t.y},i={x:n.x-t.x,y:n.y-t.y};return Tn(i,r)/ct(i)/ct(r)},Mn=(t,e,n)=>e.y===0?null:{x:t.x+e.x/e.y*(n-t.y),y:n},$n=(t,e,n)=>e.x===0?null:{x:n,y:t.y+e.y/e.x*(n-t.x)},jr=(t,e,n,r)=>{if(e.x===0)return $n(n,r,t.x);if(r.x===0)return $n(t,e,n.x);if(e.y===0)return Mn(n,r,t.y);if(r.y===0)return Mn(t,e,n.y);let i=at(e,r);if(i==0)return null;let o={x:n.x-t.x,y:n.y-t.y},s=at(o,e)/i,a=at(o,r)/i,c=t.x+a*e.x,f=n.x+s*r.x,h=t.y+a*e.y,u=n.y+s*r.y,m=(c+f)/2,x=(h+u)/2;return{x:m,y:x}},ae=class t{static compare(e,n){let r=t.comparePoints(e.point,n.point);return r!==0?r:(e.point!==n.point&&e.link(n),e.isLeft!==n.isLeft?e.isLeft?1:-1:_e.compare(e.segment,n.segment))}static comparePoints(e,n){return e.x<n.x?-1:e.x>n.x?1:e.y<n.y?-1:e.y>n.y?1:0}constructor(e,n){e.events===void 0?e.events=[this]:e.events.push(this),this.point=e,this.isLeft=n}link(e){if(e.point===this.point)throw new Error("Tried to link already linked events");let n=e.point.events;for(let r=0,i=n.length;r<i;r++){let o=n[r];this.point.events.push(o),o.point=this.point}this.checkForConsuming()}checkForConsuming(){let e=this.point.events.length;for(let n=0;n<e;n++){let r=this.point.events[n];if(r.segment.consumedBy===void 0)for(let i=n+1;i<e;i++){let o=this.point.events[i];o.consumedBy===void 0&&r.otherSE.point.events===o.otherSE.point.events&&r.segment.consume(o.segment)}}}getAvailableLinkedEvents(){let e=[];for(let n=0,r=this.point.events.length;n<r;n++){let i=this.point.events[n];i!==this&&!i.segment.ringOut&&i.segment.isInResult()&&e.push(i)}return e}getLeftmostComparator(e){let n=new Map,r=i=>{let o=i.otherSE;n.set(i,{sine:Or(this.point,e.point,o.point),cosine:Cr(this.point,e.point,o.point)})};return(i,o)=>{n.has(i)||r(i),n.has(o)||r(o);let{sine:s,cosine:a}=n.get(i),{sine:c,cosine:f}=n.get(o);return s>=0&&c>=0?a<f?1:a>f?-1:0:s<0&&c<0?a<f?-1:a>f?1:0:c<s?-1:c>s?1:0}}},Hr=0,_e=class t{static compare(e,n){let r=e.leftSE.point.x,i=n.leftSE.point.x,o=e.rightSE.point.x,s=n.rightSE.point.x;if(s<r)return 1;if(o<i)return-1;let a=e.leftSE.point.y,c=n.leftSE.point.y,f=e.rightSE.point.y,h=n.rightSE.point.y;if(r<i){if(c<a&&c<f)return 1;if(c>a&&c>f)return-1;let u=e.comparePoint(n.leftSE.point);if(u<0)return 1;if(u>0)return-1;let m=n.comparePoint(e.rightSE.point);return m!==0?m:-1}if(r>i){if(a<c&&a<h)return-1;if(a>c&&a>h)return 1;let u=n.comparePoint(e.leftSE.point);if(u!==0)return u;let m=e.comparePoint(n.rightSE.point);return m<0?1:m>0?-1:1}if(a<c)return-1;if(a>c)return 1;if(o<s){let u=n.comparePoint(e.rightSE.point);if(u!==0)return u}if(o>s){let u=e.comparePoint(n.rightSE.point);if(u<0)return 1;if(u>0)return-1}if(o!==s){let u=f-a,m=o-r,x=h-c,l=s-i;if(u>m&&x<l)return 1;if(u<m&&x>l)return-1}return o>s?1:o<s||f<h?-1:f>h?1:e.id<n.id?-1:e.id>n.id?1:0}constructor(e,n,r,i){this.id=++Hr,this.leftSE=e,e.segment=this,e.otherSE=n,this.rightSE=n,n.segment=this,n.otherSE=e,this.rings=r,this.windings=i}static fromRing(e,n,r){let i,o,s,a=ae.comparePoints(e,n);if(a<0)i=e,o=n,s=1;else if(a>0)i=n,o=e,s=-1;else throw new Error(`Tried to create degenerate segment at [${e.x}, ${e.y}]`);let c=new ae(i,!0),f=new ae(o,!1);return new t(c,f,[r],[s])}replaceRightSE(e){this.rightSE=e,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let e=this.leftSE.point.y,n=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:e<n?e:n},ur:{x:this.rightSE.point.x,y:e>n?e:n}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(e){return e.x===this.leftSE.point.x&&e.y===this.leftSE.point.y||e.x===this.rightSE.point.x&&e.y===this.rightSE.point.y}comparePoint(e){if(this.isAnEndpoint(e))return 0;let n=this.leftSE.point,r=this.rightSE.point,i=this.vector();if(n.x===r.x)return e.x===n.x?0:e.x<n.x?1:-1;let o=(e.y-n.y)/i.y,s=n.x+o*i.x;if(e.x===s)return 0;let a=(e.x-n.x)/i.x,c=n.y+a*i.y;return e.y===c?0:e.y<c?-1:1}getIntersection(e){let n=this.bbox(),r=e.bbox(),i=It(n,r);if(i===null)return null;let o=this.leftSE.point,s=this.rightSE.point,a=e.leftSE.point,c=e.rightSE.point,f=Ge(n,a)&&this.comparePoint(a)===0,h=Ge(r,o)&&e.comparePoint(o)===0,u=Ge(n,c)&&this.comparePoint(c)===0,m=Ge(r,s)&&e.comparePoint(s)===0;if(h&&f)return m&&!u?s:!m&&u?c:null;if(h)return u&&o.x===c.x&&o.y===c.y?null:o;if(f)return m&&s.x===a.x&&s.y===a.y?null:a;if(m&&u)return null;if(m)return s;if(u)return c;let x=jr(o,this.vector(),a,e.vector());return x===null||!Ge(i,x)?null:We.round(x.x,x.y)}split(e){let n=[],r=e.events!==void 0,i=new ae(e,!0),o=new ae(e,!1),s=this.rightSE;this.replaceRightSE(o),n.push(o),n.push(i);let a=new t(i,s,this.rings.slice(),this.windings.slice());return ae.comparePoints(a.leftSE.point,a.rightSE.point)>0&&a.swapEvents(),ae.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),r&&(i.checkForConsuming(),o.checkForConsuming()),n}swapEvents(){let e=this.rightSE;this.rightSE=this.leftSE,this.leftSE=e,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let n=0,r=this.windings.length;n<r;n++)this.windings[n]*=-1}consume(e){let n=this,r=e;for(;n.consumedBy;)n=n.consumedBy;for(;r.consumedBy;)r=r.consumedBy;let i=t.compare(n,r);if(i!==0){if(i>0){let o=n;n=r,r=o}if(n.prev===r){let o=n;n=r,r=o}for(let o=0,s=r.rings.length;o<s;o++){let a=r.rings[o],c=r.windings[o],f=n.rings.indexOf(a);f===-1?(n.rings.push(a),n.windings.push(c)):n.windings[f]+=c}r.rings=null,r.windings=null,r.consumedBy=n,r.leftSE.consumedBy=n.leftSE,r.rightSE.consumedBy=n.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let e=this.prev.consumedBy||this.prev;this._beforeState=e.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let e=this.beforeState();this._afterState={rings:e.rings.slice(0),windings:e.windings.slice(0),multiPolys:[]};let n=this._afterState.rings,r=this._afterState.windings,i=this._afterState.multiPolys;for(let a=0,c=this.rings.length;a<c;a++){let f=this.rings[a],h=this.windings[a],u=n.indexOf(f);u===-1?(n.push(f),r.push(h)):r[u]+=h}let o=[],s=[];for(let a=0,c=n.length;a<c;a++){if(r[a]===0)continue;let f=n[a],h=f.poly;if(s.indexOf(h)===-1)if(f.isExterior)o.push(h);else{s.indexOf(h)===-1&&s.push(h);let u=o.indexOf(f.poly);u!==-1&&o.splice(u,1)}}for(let a=0,c=o.length;a<c;a++){let f=o[a].multiPoly;i.indexOf(f)===-1&&i.push(f)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let e=this.beforeState().multiPolys,n=this.afterState().multiPolys;switch(ce.type){case"union":{let r=e.length===0,i=n.length===0;this._isInResult=r!==i;break}case"intersection":{let r,i;e.length<n.length?(r=e.length,i=n.length):(r=n.length,i=e.length),this._isInResult=i===ce.numMultiPolys&&r<i;break}case"xor":{let r=Math.abs(e.length-n.length);this._isInResult=r%2===1;break}case"difference":{let r=i=>i.length===1&&i[0].isSubject;this._isInResult=r(e)!==r(n);break}default:throw new Error(`Unrecognized operation type found ${ce.type}`)}return this._isInResult}},pt=class{constructor(e,n,r){if(!Array.isArray(e)||e.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=n,this.isExterior=r,this.segments=[],typeof e[0][0]!="number"||typeof e[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let i=We.round(e[0][0],e[0][1]);this.bbox={ll:{x:i.x,y:i.y},ur:{x:i.x,y:i.y}};let o=i;for(let s=1,a=e.length;s<a;s++){if(typeof e[s][0]!="number"||typeof e[s][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let c=We.round(e[s][0],e[s][1]);c.x===o.x&&c.y===o.y||(this.segments.push(_e.fromRing(o,c,this)),c.x<this.bbox.ll.x&&(this.bbox.ll.x=c.x),c.y<this.bbox.ll.y&&(this.bbox.ll.y=c.y),c.x>this.bbox.ur.x&&(this.bbox.ur.x=c.x),c.y>this.bbox.ur.y&&(this.bbox.ur.y=c.y),o=c)}(i.x!==o.x||i.y!==o.y)&&this.segments.push(_e.fromRing(o,i,this))}getSweepEvents(){let e=[];for(let n=0,r=this.segments.length;n<r;n++){let i=this.segments[n];e.push(i.leftSE),e.push(i.rightSE)}return e}},_t=class{constructor(e,n){if(!Array.isArray(e))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new pt(e[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let r=1,i=e.length;r<i;r++){let o=new pt(e[r],this,!1);o.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=o.bbox.ll.x),o.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=o.bbox.ll.y),o.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=o.bbox.ur.x),o.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=o.bbox.ur.y),this.interiorRings.push(o)}this.multiPoly=n}getSweepEvents(){let e=this.exteriorRing.getSweepEvents();for(let n=0,r=this.interiorRings.length;n<r;n++){let i=this.interiorRings[n].getSweepEvents();for(let o=0,s=i.length;o<s;o++)e.push(i[o])}return e}},ut=class{constructor(e,n){if(!Array.isArray(e))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof e[0][0][0]=="number"&&(e=[e])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let r=0,i=e.length;r<i;r++){let o=new _t(e[r],this);o.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=o.bbox.ll.x),o.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=o.bbox.ll.y),o.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=o.bbox.ur.x),o.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=o.bbox.ur.y),this.polys.push(o)}this.isSubject=n}getSweepEvents(){let e=[];for(let n=0,r=this.polys.length;n<r;n++){let i=this.polys[n].getSweepEvents();for(let o=0,s=i.length;o<s;o++)e.push(i[o])}return e}},Vt=class t{static factory(e){let n=[];for(let r=0,i=e.length;r<i;r++){let o=e[r];if(!o.isInResult()||o.ringOut)continue;let s=null,a=o.leftSE,c=o.rightSE,f=[a],h=a.point,u=[];for(;s=a,a=c,f.push(a),a.point!==h;)for(;;){let m=a.getAvailableLinkedEvents();if(m.length===0){let p=f[0].point,b=f[f.length-1].point;throw new Error(`Unable to complete output ring starting at [${p.x}, ${p.y}]. Last matching segment found ends at [${b.x}, ${b.y}].`)}if(m.length===1){c=m[0].otherSE;break}let x=null;for(let p=0,b=u.length;p<b;p++)if(u[p].point===a.point){x=p;break}if(x!==null){let p=u.splice(x)[0],b=f.splice(p.index);b.unshift(b[0].otherSE),n.push(new t(b.reverse()));continue}u.push({index:f.length,point:a.point});let l=a.getLeftmostComparator(s);c=m.sort(l)[0].otherSE;break}n.push(new t(f))}return n}constructor(e){this.events=e;for(let n=0,r=e.length;n<r;n++)e[n].segment.ringOut=this;this.poly=null}getGeom(){let e=this.events[0].point,n=[e];for(let f=1,h=this.events.length-1;f<h;f++){let u=this.events[f].point,m=this.events[f+1].point;Sn(u,e,m)!==0&&(n.push(u),e=u)}if(n.length===1)return null;let r=n[0],i=n[1];Sn(r,e,i)===0&&n.shift(),n.push(n[0]);let o=this.isExteriorRing()?1:-1,s=this.isExteriorRing()?0:n.length-1,a=this.isExteriorRing()?n.length:-1,c=[];for(let f=s;f!=a;f+=o)c.push([n[f].x,n[f].y]);return c}isExteriorRing(){if(this._isExteriorRing===void 0){let e=this.enclosingRing();this._isExteriorRing=e?!e.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let e=this.events[0];for(let i=1,o=this.events.length;i<o;i++){let s=this.events[i];ae.compare(e,s)>0&&(e=s)}let n=e.segment.prevInResult(),r=n?n.prevInResult():null;for(;;){if(!n)return null;if(!r)return n.ringOut;if(r.ringOut!==n.ringOut)return r.ringOut.enclosingRing()!==n.ringOut?n.ringOut:n.ringOut.enclosingRing();n=r.prevInResult(),r=n?n.prevInResult():null}}},ft=class{constructor(e){this.exteriorRing=e,e.poly=this,this.interiorRings=[]}addInterior(e){this.interiorRings.push(e),e.poly=this}getGeom(){let e=[this.exteriorRing.getGeom()];if(e[0]===null)return null;for(let n=0,r=this.interiorRings.length;n<r;n++){let i=this.interiorRings[n].getGeom();i!==null&&e.push(i)}return e}},Lt=class{constructor(e){this.rings=e,this.polys=this._composePolys(e)}getGeom(){let e=[];for(let n=0,r=this.polys.length;n<r;n++){let i=this.polys[n].getGeom();i!==null&&e.push(i)}return e}_composePolys(e){let n=[];for(let r=0,i=e.length;r<i;r++){let o=e[r];if(!o.poly)if(o.isExteriorRing())n.push(new ft(o));else{let s=o.enclosingRing();s.poly||n.push(new ft(s)),s.poly.addInterior(o)}}return n}},Ft=class{constructor(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:_e.compare;this.queue=e,this.tree=new zt.default(n),this.segments=[]}process(e){let n=e.segment,r=[];if(e.consumedBy)return e.isLeft?this.queue.remove(e.otherSE):this.tree.remove(n),r;let i=e.isLeft?this.tree.add(n):this.tree.find(n);if(!i)throw new Error(`Unable to find segment #${n.id} [${n.leftSE.point.x}, ${n.leftSE.point.y}] -> [${n.rightSE.point.x}, ${n.rightSE.point.y}] in SweepLine tree.`);let o=i,s=i,a,c;for(;a===void 0;)o=this.tree.prev(o),o===null?a=null:o.key.consumedBy===void 0&&(a=o.key);for(;c===void 0;)s=this.tree.next(s),s===null?c=null:s.key.consumedBy===void 0&&(c=s.key);if(e.isLeft){let f=null;if(a){let u=a.getIntersection(n);if(u!==null&&(n.isAnEndpoint(u)||(f=u),!a.isAnEndpoint(u))){let m=this._splitSafely(a,u);for(let x=0,l=m.length;x<l;x++)r.push(m[x])}}let h=null;if(c){let u=c.getIntersection(n);if(u!==null&&(n.isAnEndpoint(u)||(h=u),!c.isAnEndpoint(u))){let m=this._splitSafely(c,u);for(let x=0,l=m.length;x<l;x++)r.push(m[x])}}if(f!==null||h!==null){let u=null;f===null?u=h:h===null?u=f:u=ae.comparePoints(f,h)<=0?f:h,this.queue.remove(n.rightSE),r.push(n.rightSE);let m=n.split(u);for(let x=0,l=m.length;x<l;x++)r.push(m[x])}r.length>0?(this.tree.remove(n),r.push(e)):(this.segments.push(n),n.prev=a)}else{if(a&&c){let f=a.getIntersection(c);if(f!==null){if(!a.isAnEndpoint(f)){let h=this._splitSafely(a,f);for(let u=0,m=h.length;u<m;u++)r.push(h[u])}if(!c.isAnEndpoint(f)){let h=this._splitSafely(c,f);for(let u=0,m=h.length;u<m;u++)r.push(h[u])}}}this.tree.remove(n)}return r}_splitSafely(e,n){this.tree.remove(e);let r=e.rightSE;this.queue.remove(r);let i=e.split(n);return i.push(r),e.consumedBy===void 0&&this.tree.add(e),i}},Pn=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,Dr=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6,Nt=class{run(e,n,r){ce.type=e,We.reset();let i=[new ut(n,!0)];for(let u=0,m=r.length;u<m;u++)i.push(new ut(r[u],!1));if(ce.numMultiPolys=i.length,ce.type==="difference"){let u=i[0],m=1;for(;m<i.length;)It(i[m].bbox,u.bbox)!==null?m++:i.splice(m,1)}if(ce.type==="intersection")for(let u=0,m=i.length;u<m;u++){let x=i[u];for(let l=u+1,p=i.length;l<p;l++)if(It(x.bbox,i[l].bbox)===null)return[]}let o=new zt.default(ae.compare);for(let u=0,m=i.length;u<m;u++){let x=i[u].getSweepEvents();for(let l=0,p=x.length;l<p;l++)if(o.insert(x[l]),o.size>Pn)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let s=new Ft(o),a=o.size,c=o.pop();for(;c;){let u=c.key;if(o.size===a){let x=u.segment;throw new Error(`Unable to pop() ${u.isLeft?"left":"right"} SweepEvent [${u.point.x}, ${u.point.y}] from segment #${x.id} [${x.leftSE.point.x}, ${x.leftSE.point.y}] -> [${x.rightSE.point.x}, ${x.rightSE.point.y}] from queue.`)}if(o.size>Pn)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(s.segments.length>Dr)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let m=s.process(u);for(let x=0,l=m.length;x<l;x++){let p=m[x];p.consumedBy===void 0&&o.insert(p)}a=o.size,c=o.pop()}We.reset();let f=Vt.factory(s.segments);return new Lt(f).getGeom()}},ce=new Nt,Yr=function(t){for(var e=arguments.length,n=new Array(e>1?e-1:0),r=1;r<e;r++)n[r-1]=arguments[r];return ce.run("union",t,n)},Ur=function(t){for(var e=arguments.length,n=new Array(e>1?e-1:0),r=1;r<e;r++)n[r-1]=arguments[r];return ce.run("intersection",t,n)},qr=function(t){for(var e=arguments.length,n=new Array(e>1?e-1:0),r=1;r<e;r++)n[r-1]=arguments[r];return ce.run("xor",t,n)},Gr=function(t){for(var e=arguments.length,n=new Array(e>1?e-1:0),r=1;r<e;r++)n[r-1]=arguments[r];return ce.run("difference",t,n)},Wr={union:Yr,intersection:Ur,xor:qr,difference:Gr};An.exports=Wr});import{deflateRawSync as _s,inflateRawSync as _o}from"node:zlib";var B=(t,e)=>[t[0]-e[0],t[1]-e[1]],U=(t,e)=>[t[0]+e[0],t[1]+e[1]],D=(t,e)=>[t[0]*e,t[1]*e],he=(t,e)=>t[0]*e[0]+t[1]*e[1],Q=(t,e)=>t[0]*e[1]-t[1]*e[0],$t=t=>Math.hypot(t[0],t[1]),ee=(t,e)=>$t(B(t,e)),ne=t=>{let e=$t(t);return e<1e-6?[0,0]:[t[0]/e,t[1]/e]},se=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],gn=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],xn=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],le=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],Ee=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],Ye=t=>Math.hypot(t[0],t[1],t[2]),ke=(t,e)=>Ye(se(t,e)),Pt=t=>{let e=Ye(t);return e<1e-6?[0,0,0]:[t[0]/e,t[1]/e,t[2]/e]},Ue={r:[1,0,0,0,1,0,0,0,1],t:[0,0,0]};function ye(t,e){let n=t.r;return[n[0]*e[0]+n[1]*e[1]+n[2]*e[2]+t.t[0],n[3]*e[0]+n[4]*e[1]+n[5]*e[2]+t.t[1],n[6]*e[0]+n[7]*e[1]+n[8]*e[2]+t.t[2]]}function bn(t,e){let n=t.r;return[n[0]*e[0]+n[1]*e[1]+n[2]*e[2],n[3]*e[0]+n[4]*e[1]+n[5]*e[2],n[6]*e[0]+n[7]*e[1]+n[8]*e[2]]}function Ie(t,e){let n=t.r,r=e.r;return{r:[n[0]*r[0]+n[1]*r[3]+n[2]*r[6],n[0]*r[1]+n[1]*r[4]+n[2]*r[7],n[0]*r[2]+n[1]*r[5]+n[2]*r[8],n[3]*r[0]+n[4]*r[3]+n[5]*r[6],n[3]*r[1]+n[4]*r[4]+n[5]*r[7],n[3]*r[2]+n[4]*r[5]+n[5]*r[8],n[6]*r[0]+n[7]*r[3]+n[8]*r[6],n[6]*r[1]+n[7]*r[4]+n[8]*r[7],n[6]*r[2]+n[7]*r[5]+n[8]*r[8]],t:ye(t,e.t)}}function qe(t,e,n){let[r,i,o]=Pt(e),s=Math.cos(n),a=Math.sin(n),c=1-s,f=[s+r*r*c,r*i*c-o*a,r*o*c+i*a,i*r*c+o*a,s+i*i*c,i*o*c-r*a,o*r*c-i*a,o*i*c+r*a,s+o*o*c],h=ye({r:f,t:[0,0,0]},t);return{r:f,t:se(t,h)}}function st(t){return{r:[1,0,0,0,1,0,0,0,1],t}}var Se=(t,e=0)=>[t[0],t[1],e];var xt=Tr(Rn(),1);var Ke=new Set,Ot=[],Ct=!1,Ln=0,qt=0;function Gt(t,e,n=2){let r=e&&e.length,i=r?e[0]*n:t.length;Ke.size&&Ke.clear(),Ln=qt=0;let o=Fn(t,0,i,n,!0),s=[];if(!o||o.next===o.prev)return s;let a=0,c=0,f=0;if(r&&(o=eo(t,e,o,n)),t.length>80*n){a=t[0],c=t[1];let h=a,u=c;for(let m=n;m<i;m+=n){let x=t[m],l=t[m+1];x<a&&(a=x),l<c&&(c=l),x>h&&(h=x),l>u&&(u=l)}f=Math.max(h-a,u-c),f=f!==0?32767/f:0}for(In(o,s,a,c,f);Ot.length;)In(Ot.pop(),s,a,c,f);return s}function Fn(t,e,n,r,i){let o=null,s=ho(t,e,n,r);if(Ln+=i?Math.abs(s):-Math.abs(s),i===s>0)for(let a=e;a<n;a+=r)o=Vn(a/r|0,t[a],t[a+1],o);else for(let a=n-r;a>=e;a-=r)o=Vn(a/r|0,t[a],t[a+1],o);return o&&Qe(o,o.next)&&(tt(o),o=o.next),o}function $e(t,e=t){let n=e===t,r=t,i;do i=!1,r!==r.next&&(Ke.size===0||!Ke.has(r))&&(Qe(r,r.next)||W(r.prev,r,r.next)===0)?((n||r===e)&&(e=r.prev),Ct=!0,tt(r),r=r.prev,i=!0):(n||r!==e)&&(r=r.next,i=!n);while(i||r!==e);return e}function In(t,e,n,r,i){i&&ao(t,n,r,i);let o=t,s=!1,a=i?Xr(t):!1,c=0;for(;t.prev!==t.next;){let f=t.prev,h=t.next,u=W(f,t,h);if(u<0&&(a||(i?Jr(t,n,r,i):Zr(t)))){e.push(f.i,t.i,h.i),c-=u,tt(t),t=h,o=h;continue}if(a=!1,t=h,t===o){if(Ct=!1,t=$e(t),Ct){o=t;continue}if(!s){t=Kr(t,e),o=t,s=!0;continue}Qr(t);break}}qt+=c}function Xr(t){let e=t;do{if(W(e.prev,e,e.next)>=0)return!1;e=e.next}while(e!==t);return!0}function Zr(t){let e=t.prev,n=t,r=t.next,i=e.x,o=n.x,s=r.x,a=e.y,c=n.y,f=r.y,h=Math.min(i,o,s),u=Math.min(a,c,f),m=Math.max(i,o,s),x=Math.max(a,c,f),l=r.next;for(;l!==e;){if(l.x>=h&&l.x<=m&&l.y>=u&&l.y<=x&&!(i===l.x&&a===l.y)&&gt(i,a,o,c,s,f,l.x,l.y)&&W(l.prev,l,l.next)>=0)return!1;l=l.next}return!0}function Jr(t,e,n,r){let i=t.prev,o=t,s=t.next,a=i.x,c=o.x,f=s.x,h=i.y,u=o.y,m=s.y,x=Math.min(a,c,f),l=Math.min(h,u,m),p=Math.max(a,c,f),b=Math.max(h,u,m),y=Yt(x,l,e,n,r),g=Yt(p,b,e,n,r),v=t.prevZ;for(;v&&v.z>=y;){if(v.x>=x&&v.x<=p&&v.y>=l&&v.y<=b&&v!==s&&!(a===v.x&&h===v.y)&&gt(a,h,c,u,f,m,v.x,v.y)&&W(v.prev,v,v.next)>=0)return!1;v=v.prevZ}let w=t.nextZ;for(;w&&w.z<=g;){if(w.x>=x&&w.x<=p&&w.y>=l&&w.y<=b&&w!==s&&!(a===w.x&&h===w.y)&&gt(a,h,c,u,f,m,w.x,w.y)&&W(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Kr(t,e){let n=t,r=!1;do{let i=n.prev,o=n.next.next;On(i,n,n.next,o,!1)&&et(i,o)&&et(o,i)&&(e.push(i.i,n.i,o.i),qt+=Math.abs(W(i,n,o)),tt(n),tt(n.next),n=t=o,r=!0),n=n.next}while(n!==t);return r?$e(n):n}function Qr(t){let e=t;do{let n=e.next.next;for(;n!==e.prev;){if(e.i!==n.i&&po(e,n)){let r=Cn(e,n);e=$e(e,e.next),r=$e(r,r.next),Ot.push(r,e);return}n=n.next}e=e.next}while(e!==t)}var jt=!1;function eo(t,e,n,r){let i=[];for(let o=0,s=e.length;o<s;o++){let a=e[o]*r,c=o<s-1?e[o+1]*r:t.length,f=Fn(t,a,c,r,!1);f===f.next&&Ke.add(f),i.push(co(f))}i.sort(to),ro(t.length/r,e.length),zn(n,n),jt=!0;for(let o=0;o<i.length;o++)n=no(i[o],n);return jt=!1,$e(n)}function to(t,e){return t.x-e.x||t.y-e.y||(t.next.y-t.y)/(t.next.x-t.x)-(e.next.y-e.y)/(e.next.x-e.x)}function no(t,e){let n=io(t,e);if(!n)return e;let r=Cn(n,t),i=r.next;zn(n,i.next),$e(r.prev,r);let o=n.prev;return W(o,n,t)===0&&(o.x-n.x)*(t.x-n.x)+(o.y-n.y)*(t.y-n.y)<0?n:$e(n,n.next)}var Nn=16,X=new Float64Array(0),mt=0,Ht=[],Dt=[];function ro(t,e){let n=Math.ceil((t+2*e)/Nn)+e+2;X.length<n*4&&(X=new Float64Array(n*4)),mt=0}function zn(t,e){let n=t;do{let r=mt++;Ht[r]=n;let i=n.x,o=n.y,s=n.x,a=n.y,c=0;do{let h=n.next;n.z=r,h.x<i&&(i=h.x),h.x>s&&(s=h.x),h.y<o&&(o=h.y),h.y>a&&(a=h.y),n=h}while(++c<Nn&&n!==e);Dt[r]=n;let f=r*4;X[f]=i,X[f+1]=o,X[f+2]=s,X[f+3]=a}while(n!==e)}function oo(t,e){let n=t.z*4;e.x<X[n]&&(X[n]=e.x),e.y<X[n+1]&&(X[n+1]=e.y),e.x>X[n+2]&&(X[n+2]=e.x),e.y>X[n+3]&&(X[n+3]=e.y)}function Bn(t){let e=Dt[t];for(;e.prev.next!==e;)e=e.next;return Dt[t]=e,e}function _n(t){let e=Ht[t];for(;e.prev.next!==e;)e=e.next;return Ht[t]=e,e}function io(t,e){let n=e,r=t.x,i=t.y,o=-1/0,s;if(Qe(t,n))return n;for(let m=0,x=0;m<mt;m++,x+=4){if(i<X[x+1]||i>X[x+3]||X[x]>r||X[x+2]<=o)continue;let l=Bn(m);n=_n(m);do{if(Qe(t,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let p=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(p<=r&&p>o&&(o=p,s=n.x<n.next.x?n:n.next,p===r))return s}n=n.next}while(n!==l)}if(!s)return null;let a=s.x,c=s.y,f=Math.min(i,c),h=Math.max(i,c),u=1/0;for(let m=0,x=0;m<mt;m++,x+=4){if(X[x+2]<a||X[x]>r||X[x+3]<f||X[x+1]>h)continue;let l=Bn(m);n=_n(m);do{if(r>=n.x&&n.x>=a&&r!==n.x&&gt(i<c?r:o,i,a,c,i<c?o:r,i,n.x,n.y)){let p=Math.abs(i-n.y)/(r-n.x);(et(n,t)||n.y===i&&n.next.y===i&&n.next.x>r)&&(p<u||p===u&&(n.x>s.x||n.x===s.x&&so(s,n)))&&(s=n,u=p)}n=n.next}while(n!==l)}return s}function so(t,e){return W(t.prev,t,e.prev)<0&&W(e.next,t,t.next)<0}var oe=[],Ve=[],Me=new Uint32Array(0),Ze=new Uint32Array(0),Je=new Uint32Array(256);function ao(t,e,n,r){let i=t,o=0;do i.z=Yt(i.x,i.y,e,n,r),oe[o++]=i,i=i.next;while(i!==t);lo(o);let s=null;for(let a=0;a<o;a++){let c=oe[a];c.prevZ=s,s&&(s.nextZ=c),s=c}s.nextZ=null,oe.fill(null,0,o),Ve.fill(null,0,o)}function lo(t){if(t<=32){for(let e=1;e<t;e++){let n=oe[e],r=n.z,i=e-1;for(;i>=0&&oe[i].z>r;)oe[i+1]=oe[i],i--;oe[i+1]=n}return}Me.length<t&&(Me=new Uint32Array(t),Ze=new Uint32Array(t),Ve=new Array(t));for(let e=0;e<t;e++)Me[e]=oe[e].z;ht(t,oe,Me,Ve,Ze,0),ht(t,Ve,Ze,oe,Me,8),ht(t,oe,Me,Ve,Ze,16),ht(t,Ve,Ze,oe,Me,24)}function ht(t,e,n,r,i,o){Je.fill(0);for(let a=0;a<t;a++)Je[n[a]>>>o&255]++;let s=0;for(let a=0;a<256;a++){let c=Je[a];Je[a]=s,s+=c}for(let a=0;a<t;a++){let c=n[a],f=Je[c>>>o&255]++;r[f]=e[a],i[f]=c}}function Yt(t,e,n,r,i){return t=(t-n)*i|0,e=(e-r)*i|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function co(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function gt(t,e,n,r,i,o,s,a){return(i-s)*(e-a)>=(t-s)*(o-a)&&(t-s)*(r-a)>=(n-s)*(e-a)&&(n-s)*(o-a)>=(i-s)*(r-a)}function po(t,e){let n=Qe(t,e)&&W(t.prev,t,t.next)>0&&W(e.prev,e,e.next)>0;return t.next.i!==e.i&&(n||et(t,e)&&et(e,t)&&(W(t.prev,t,e.prev)!==0||W(t,e.prev,e)!==0))&&!uo(t,e)&&(n||fo(t,e))}function W(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Qe(t,e){return t.x===e.x&&t.y===e.y}function On(t,e,n,r,i=!0){let o=W(t,e,n),s=W(t,e,r),a=W(n,r,t),c=W(n,r,e);return(o>0&&s<0||o<0&&s>0)&&(a>0&&c<0||a<0&&c>0)?!0:i?!!(o===0&&dt(t,n,e)||s===0&&dt(t,r,e)||a===0&&dt(n,t,r)||c===0&&dt(n,e,r)):!1}function dt(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function uo(t,e){let n=Math.min(t.x,e.x),r=Math.max(t.x,e.x),i=Math.min(t.y,e.y),o=Math.max(t.y,e.y),s=t;do{let a=s.next;if(s.x>r&&a.x>r||s.x<n&&a.x<n||s.y>o&&a.y>o||s.y<i&&a.y<i){s=a;continue}if(s.i!==t.i&&a.i!==t.i&&s.i!==e.i&&a.i!==e.i&&On(s,a,t,e))return!0;s=a}while(s!==t);return!1}function et(t,e){return W(t.prev,t,t.next)<0?W(t,e,t.next)>=0&&W(t,t.prev,e)>=0:W(t,e,t.prev)<0||W(t,t.next,e)<0}function fo(t,e){let n=t,r=!1,i=(t.x+e.x)/2,o=(t.y+e.y)/2;do{let s=n.next;n.y>o!=s.y>o&&i<(s.x-n.x)*(o-n.y)/(s.y-n.y)+n.x&&(r=!r),n=s}while(n!==t);return r}function Cn(t,e){let n=Ut(t.i,t.x,t.y),r=Ut(e.i,e.x,e.y),i=t.next,o=e.prev;return t.next=e,e.prev=t,n.next=i,i.prev=n,r.next=n,n.prev=r,o.next=r,r.prev=o,r}function Vn(t,e,n,r){let i=Ut(t,e,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function tt(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ),jt&&oo(t.prev,t.next)}function Ut(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function ho(t,e,n,r){let i=t[e+1],o=0;for(let s=e,a=n-r;s<n;s+=r)o+=(t[a]-t[s])*(t[s+1]-i+(t[a+1]-i)),a=s;return o}function Xt(t){let e=0;for(let n=0;n<t.length;n++){let r=t[n],i=t[(n+1)%t.length];e+=r[0]*i[1]-i[0]*r[1]}return e/2}var me=t=>Math.abs(Xt(t));function Zt(t){return Xt(t)<0?[...t].reverse():t}function Jt(t){let e=0,n=0,r=0;for(let i=0;i<t.length;i++){let o=t[i],s=t[(i+1)%t.length],a=o[0]*s[1]-s[0]*o[1];e+=(o[0]+s[0])*a,n+=(o[1]+s[1])*a,r+=a}if(Math.abs(r)<1e-6){let i=t.reduce((o,s)=>U(o,s),[0,0]);return D(i,1/t.length)}return[e/(3*r),n/(3*r)]}function Pe(t){let e=1/0,n=1/0,r=-1/0,i=-1/0;for(let[o,s]of t)o<e&&(e=o),s<n&&(n=s),o>r&&(r=o),s>i&&(i=s);return{minX:e,minY:n,maxX:r,maxY:i,w:r-e,h:i-n}}function nt(t,e,n){let r=B(n,e),i=he(r,r);if(i<1e-6)return ee(t,e);let o=Math.max(0,Math.min(1,he(B(t,e),r)/i));return ee(t,U(e,D(r,o)))}function Kt(t,e,n,r=.001){for(let i=0;i<t.length;i++){let o=t[i],s=t[(i+1)%t.length];if(nt(e,o,s)<r&&nt(n,o,s)<r)return!0}return!1}function mo(t){let e=0;for(let n=0;n<t.length;n++){let r=t[n],i=t[(n+1)%t.length],o=t[(n+2)%t.length],s=Q(B(i,r),B(o,i));if(!(Math.abs(s)<1e-9)){if(e===0)e=Math.sign(s);else if(Math.sign(s)!==e)return!1}}return!0}function Hn(t){let e=t.length;for(let n=0;n<e;n++){let r=t[n],i=t[(n+1)%e];for(let o=n+2;o<e;o++){if(n===0&&o===e-1)continue;let s=t[o],a=t[(o+1)%e];if(go(r,i,s,a))return!1}}return!0}function go(t,e,n,r){let i=Q(B(e,t),B(n,t)),o=Q(B(e,t),B(r,t)),s=Q(B(r,n),B(t,n)),a=Q(B(r,n),B(e,n));return i*o<-1e-9&&s*a<-1e-9}function Dn(t,e){let n=Zt(bt(t));if(!mo(n)){let s=Jt(n),a=Math.max(...n.map(f=>ee(f,s))),c=Math.max(0,1-e/Math.max(a,1e-6));return n.map(f=>U(s,D(B(f,s),c)))}let r=n.length,i=[];for(let s=0;s<r;s++){let a=n[s],c=n[(s+1)%r],f=ne(B(c,a)),h=[-f[1],f[0]];i.push({o:U(a,D(h,e)),u:f})}let o=[];for(let s=0;s<r;s++){let a=i[(s-1+r)%r],c=i[s],f=Q(a.u,c.u);if(Math.abs(f)<1e-9){o.push(c.o);continue}let h=Q(B(c.o,a.o),c.u)/f;o.push(U(a.o,D(a.u,h)))}return Xt(o)>0?o:[]}function bt(t,e=1e-7){let n=[];for(let r of t)n.length&&ee(n[n.length-1],r)<e||n.push(r);return n.length>1&&ee(n[0],n[n.length-1])<e&&n.pop(),n}var jn=t=>Math.round(t*1e5)/1e5,rt=t=>{let e=t.map(n=>[jn(n[0]),jn(n[1])]);return[[[...e,e[0]]]]};function Qt(t){let e=0;for(let n of t)n.forEach((r,i)=>{let o=r.slice(0,-1);e+=(i===0?1:-1)*me(o)});return e}function en(t,e){try{return Qt(xt.default.intersection(rt(t),rt(e)))}catch{return 0}}function Yn(t,e){try{return Qt(xt.default.difference(rt(t),rt(e)))}catch{return me(t)}}function Un(t){if(!t.length)return 0;try{let[e,...n]=t.map(rt);return Qt(xt.default.union(e,...n))}catch{return t.reduce((e,n)=>e+me(n),0)}}function tn(t){return Gt(t.flat())}var yt="fold-engine/pattern@1";var Te=(t,e,n,r)=>[[t,e],[n,e],[n,r],[t,r]];function qn(t,e,n,r=6){if(n<=0)return t;let i=t.length,o=[];for(let s=0;s<i;s++){let a=t[s];if(!e.includes(s)){o.push(a);continue}let c=t[(s-1+i)%i],f=t[(s+1)%i],h=ne(B(c,a)),u=ne(B(f,a)),m=Math.max(-1,Math.min(1,he(h,u))),x=Math.acos(m);if(x<.001||Math.abs(x-Math.PI)<.001){o.push(a);continue}let l=x/2,p=n/Math.tan(l),b=.49*Math.min(ee(c,a),ee(f,a)),y=n;p>b&&(p=b,y=p*Math.tan(l));let g=ne(U(h,u)),v=U(a,D(g,y/Math.sin(l))),w=U(a,D(h,p)),S=U(a,D(u,p)),P=Math.atan2(w[1]-v[1],w[0]-v[0]),R=Math.atan2(S[1]-v[1],S[0]-v[0])-P;for(;R>Math.PI;)R-=2*Math.PI;for(;R<-Math.PI;)R+=2*Math.PI;o.push(w);for(let V=1;V<r;V++){let q=P+R*V/r;o.push([v[0]+y*Math.cos(q),v[1]+y*Math.sin(q)])}o.push(S)}return bt(o)}function ge(t,e,n,r,i={}){let o=ne(B(e,t)),s=ne(n),a=U(t,D(o,i.insetA??0)),c=B(e,D(o,i.insetB??0)),f=U(B(c,D(o,i.taperB??0)),D(s,r)),h=U(U(a,D(o,i.taperA??0)),D(s,r)),u=[a,c,f,h];return i.radius&&(u=qn(u,[2,3],i.radius)),{outline:u,hinge:{a,b:c}}}function Gn(t,e,n,r){let i=ne(B(e,t)),o=ne(n),s=ee(t,e),a=s/(2*Math.tan(Math.PI/r)),c=D(U(t,e),.5),f=U(c,D(o,a)),h=s/(2*Math.sin(Math.PI/r)),u=[];for(let m=0;m<r;m++){let x=-Math.PI/2-Math.PI/r+m*2*Math.PI/r,l=h*Math.cos(x),p=h*Math.sin(x);u.push(U(f,U(D(i,l),D(o,p))))}return{outline:u,center:f,apothem:a}}var pe=class{panels=[];seams=[];glue=[];pieces=[];steps=[];expect={};notes=[];add(e){let n={...e,outline:Zt(bt(e.outline))};if(this.panels.some(r=>r.id===n.id))throw new Error(`Duplicate panel id ${n.id}`);return this.panels.push(n),n}get(e){let n=this.panels.find(r=>r.id===e);if(!n)throw new Error(`No panel ${e}`);return n}step(e){let n=this.steps.length+1;return this.steps.push({n,label:e}),n}finish(e,n,r,i,o){return{format:yt,name:e,template:n,params:r,units:"mm",material:i,panels:this.panels,seams:this.seams,glue:this.glue,pieces:this.pieces,steps:this.steps,expect:this.expect,view:o,notes:this.notes.length?this.notes:void 0}}};function Le(t){let{b:e,piece:n,prefix:r,height:i,y0:o}=t,s=[],a=t.x0;for(let x of t.widths)s.push(a),a+=x;let c=t.widths.map((x,l)=>`${r}${l}`),f=t.widths.length,h=(x,l)=>{let p=s[x],b=s[x]+t.widths[x],y;if(l!==void 0){let g=l<x?p:b;y={a:[g,o],b:[g,o+i]}}e.add({id:c[x],label:t.labels[x],role:"wall",piece:n,outline:Te(p,o,b,o+i),parent:l!==void 0?c[l]:void 0,hinge:y,angle:l!==void 0?t.angle:void 0,step:l!==void 0?t.stepWalls:void 0})};h(t.root);for(let x=t.root-1;x>=0;x--)h(x,x+1);for(let x=t.root+1;x<f;x++)h(x,x-1);let u=ge([s[0],o+i],[s[0],o],[-1,0],t.glueWidth,{taperA:t.glueTaper,taperB:t.glueTaper});e.add({id:`${r}glue`,label:"Glue flap",role:"glue",piece:n,outline:u.outline,parent:c[0],hinge:u.hinge,angle:t.angle,step:t.stepGlue,layer:1}),e.glue.push({flap:`${r}glue`,target:c[f-1]});let m=s[f-1]+t.widths[f-1];return e.seams.push({label:"Closing corner",a:{panel:c[f-1],a:[m,o],b:[m,o+i]},b:{panel:c[0],a:[s[0],o],b:[s[0],o+i]}}),{xs:s,ids:c,right:m}}function Fe(t){let{b:e,piece:n,prefix:r,x0:i,y0:o,a:s,bb:a,t:c}=t,f=t.labels??{},h=`${r}base`;e.add({id:h,label:f.base??"Base",role:"base",piece:n,outline:Te(i,o,i+s,o+a)}),e.add({id:`${r}front`,label:f.front??"Front",role:"wall",piece:n,outline:Te(i,o-t.hFront,i+s,o),parent:h,hinge:{a:[i,o],b:[i+s,o]},angle:90,step:t.stepWalls});let u=Te(i,o+a,i+s,o+a+t.hBack);t.backRadius&&(u=qn(u,[2,3],t.backRadius)),e.add({id:`${r}back`,label:f.back??"Back",role:"wall",piece:n,outline:u,parent:h,hinge:{a:[i,o+a],b:[i+s,o+a]},angle:90,step:t.stepWalls});let m=t.hSide,x=t.slopedSides?t.hFront:m,l=m,p=[[i,o],[i,o+a],[i-l,o+a],[i-x,o]],b=[[i+s,o],[i+s+x,o],[i+s+l,o+a],[i+s,o+a]];for(let[y,g,v]of[["left",p,-1],["right",b,1]]){let w=`${r}${y}`;e.add({id:w,label:(y==="left"?f.left:f.right)??(y==="left"?"Left side":"Right side"),role:"wall",piece:n,outline:g,parent:h,hinge:{a:[i+(v>0?s:0),o],b:[i+(v>0?s:0),o+a]},angle:90,step:t.stepWalls});let S=i+(v>0?s:0),P=Math.min(t.glueWidth,s*.45),z=Math.min(P*.5,4),R=c*1.5,V=[S,o],q=[S+v*x,o],Y=ge(V,q,[0,-1],P,{insetB:R,taperB:z,taperA:0});e.add({id:`${w}-glueF`,label:"Corner glue flap",role:"glue",piece:n,outline:Y.outline,parent:w,hinge:Y.hinge,angle:90,step:t.stepFlaps,layer:1}),e.glue.push({flap:`${w}-glueF`,target:`${r}front`});let C=[S,o+a],K=[S+v*l,o+a],Z=ge(C,K,[0,1],P,{insetB:R,taperB:z,taperA:0});e.add({id:`${w}-glueB`,label:"Corner glue flap",role:"glue",piece:n,outline:Z.outline,parent:w,hinge:Z.hinge,angle:90,step:t.stepFlaps,layer:1}),e.glue.push({flap:`${w}-glueB`,target:`${r}back`})}return{base:h,cx:i+s/2,cy:o+a/2}}var Wn=[{name:"thickness",type:"number",unit:"mm",default:.4,min:.1,max:3,description:"Board thickness (caliper). Paper 0.1, cardstock 0.3, folding carton 0.4-0.6, E-flute 1.5."},{name:"finish",type:"enum",default:"kraft",options:["kraft","white","black"],description:"Board colour, used by the 3D preview."}];function Xn(t,e={}){let n=[...t.params,...Wn],r={},i=[],o=new Set(n.map(s=>s.name));for(let s of Object.keys(e))o.has(s)||i.push(`Unknown parameter "${s}" for ${t.id}. Known: ${[...o].join(", ")}.`);for(let s of n){let a=e[s.name];if(a==null||a===""){r[s.name]=s.default;continue}if(s.type==="enum"){let f=String(a);s.options.includes(f)||i.push(`${s.name} must be one of ${s.options.join(", ")} (got "${f}").`),r[s.name]=f;continue}let c=Number(a);if(!Number.isFinite(c)){i.push(`${s.name} must be a number (got "${a}").`);continue}s.type==="integer"&&!Number.isInteger(c)&&i.push(`${s.name} must be a whole number (got ${c}).`),s.min!==void 0&&c<s.min&&i.push(`${s.name} = ${c}${s.unit??""} is below the minimum ${s.min}${s.unit??""}.`),s.max!==void 0&&c>s.max&&i.push(`${s.name} = ${c}${s.unit??""} is above the maximum ${s.max}${s.unit??""}.`),r[s.name]=c}return{values:r,errors:i}}var j=(t,e)=>Number(t[e]),xe=(t,e,n)=>Number(t[e])>0?Number(t[e]):n,M=t=>Math.round(t*10)/10;var Zn=[{name:"length",type:"number",unit:"mm",default:60,min:10,max:600,description:"Inside length: width of the front panel."},{name:"width",type:"number",unit:"mm",default:40,min:10,max:600,description:"Inside width: depth from front to back."},{name:"height",type:"number",unit:"mm",default:100,min:10,max:800,description:"Inside height."},{name:"tuck",type:"number",unit:"mm",default:0,min:0,max:200,description:"Tuck flap depth. 0 = auto (about a third of the width, 8 to 25 mm)."},{name:"glue",type:"number",unit:"mm",default:0,min:0,max:60,description:"Glue flap width. 0 = auto (12 to 15 mm)."},{name:"dust",type:"number",unit:"mm",default:0,min:0,max:300,description:"Dust flap depth. 0 = auto (about 40% of the length)."}];function Jn(t,e,n){let r=n.thickness,i=j(e,"length"),o=j(e,"width"),s=j(e,"height"),a=i+r,c=o+r,f=s+r,h=t==="straight"?(f-2)/2:f-2,u=xe(e,"tuck",Math.min(h*.9,Math.max(8,Math.min(25,c*.35)))),m=xe(e,"glue",Math.min(c*.85,Math.max(10,Math.min(15,Math.min(a,c)*.3)))),x=xe(e,"dust",Math.min(a*.4,c*1.2,60)),l=new pe,p="box",b=l.step("Fold the glue flap in"),y=l.step("Fold the walls and glue the tube"),g=l.step("Fold the bottom dust flaps in"),v=l.step("Bend the bottom tuck flap"),w=l.step("Close the bottom"),S=l.step("Fold the top dust flaps in"),P=l.step("Bend the top tuck flap"),z=l.step("Close the top"),R=l.step("Stand it up"),V=Le({b:l,piece:p,prefix:"w",x0:0,y0:0,widths:[a,c,a,c],labels:["Front","Left side","Back","Right side"],height:f,root:2,angle:90,glueWidth:m,glueTaper:Math.min(m*.5,5),stepGlue:b,stepWalls:y}),[q,Y,C,K]=V.xs,Z="w0",ie="w2",ue="w1",be="w3",Ae=Math.min(u*.45,6),d=r*1.5;l.add({id:"lidTop",label:"Top lid",role:"lid",piece:p,outline:Te(C,f,C+a,f+c),parent:ie,hinge:{a:[C,f],b:[C+a,f]},angle:90,step:z});let k=ge([C,f+c],[C+a,f+c],[0,1],u,{insetA:d,insetB:d,taperA:1,taperB:1,radius:Ae});l.add({id:"tuckTop",label:"Top tuck flap",role:"tuck",piece:p,outline:k.outline,parent:"lidTop",hinge:k.hinge,angle:90,step:P,layer:1});let E=t==="reverse"?q:C,$=t==="reverse"?Z:ie;l.add({id:"lidBot",label:"Bottom lid",role:"lid",piece:p,outline:Te(E,-c,E+a,0),parent:$,hinge:{a:[E,0],b:[E+a,0]},angle:90,step:w});let A=ge([E,-c],[E+a,-c],[0,-1],u,{insetA:d,insetB:d,taperA:1,taperB:1,radius:Ae});l.add({id:"tuckBot",label:"Bottom tuck flap",role:"tuck",piece:p,outline:A.outline,parent:"lidBot",hinge:A.hinge,angle:90,step:v,layer:1});let L=Math.min(x*.45,c*.3),I=(F,T,N,J,G,fe)=>{let De=J?f:0,we=J?[0,1]:[0,-1],Re=[N,De],wr=[N+c,De],it=G===fe,hn=ge(Re,wr,we,x,{insetA:it?d:r*.5,insetB:it?r*.5:d,taperA:it?L:L*.35,taperB:it?L*.35:L,radius:Math.min(x*.25,4)});l.add({id:F,label:`${J?"Top":"Bottom"} dust flap (${T})`,role:"dust",piece:p,outline:hn.outline,parent:T==="left"?ue:be,hinge:hn.hinge,angle:90,step:J?S:g,layer:1})},_=t==="straight";I("dustTopL","left",Y,!0,!0,!0),I("dustTopR","right",K,!0,!1,!0),I("dustBotL","left",Y,!1,!0,_),I("dustBotR","right",K,!1,!1,_),l.pieces.push({id:p,label:"Box",root:ie,poseStep:R,pose:{axis:[1,0,0],pivot:[C+a/2,0,0],angle:-90,translate:[0,0,0]}}),l.expect[p]={bbox:[a,c,f],faces:6},l.notes.push(`Inside ${M(i)} \xD7 ${M(o)} \xD7 ${M(s)} mm (panels add ${r} mm for the board). Tuck ${M(u)} mm, glue flap ${M(m)} mm, dust flaps ${M(x)} mm.`);let H=t==="reverse"?"Reverse tuck end box":"Straight tuck end box";return l.finish(`${H} ${M(i)}\xD7${M(o)}\xD7${M(s)} mm`,t==="reverse"?"reverse-tuck-end":"straight-tuck-end",{...e},n,{front:Z,caption:`Inside ${M(i)} \xD7 ${M(o)} \xD7 ${M(s)} mm`})}var Kn={id:"reverse-tuck-end",name:"Reverse tuck end box",summary:"The classic retail carton: a glued tube with a tuck lid at each end, top lid hinged on the back and bottom lid on the front.",useFor:"Cosmetics, candles, tea, small electronics, soap: any light product in a rectangular carton. The most common folding carton.",params:[...Zn],build:(t,e)=>Jn("reverse",t,e)},Qn={id:"straight-tuck-end",name:"Straight tuck end box",summary:"Like the reverse tuck end, but both lids are hinged on the back panel so they open the same way.",useFor:"Cartons with a window or print on the front that must not be cut by a lid fold, and boxes opened from the front at both ends.",params:[...Zn],build:(t,e)=>Jn("straight",t,e)};var er={id:"tray",name:"Open tray",summary:"A base with four walls, corners held by glue flaps on the inside. No lid.",useFor:"Trays, desk organisers, sorting boxes, plant pot trays, inserts that go inside another box.",params:[{name:"length",type:"number",unit:"mm",default:160,min:10,max:800,description:"Inside length (front width)."},{name:"width",type:"number",unit:"mm",default:110,min:10,max:800,description:"Inside width (front to back)."},{name:"height",type:"number",unit:"mm",default:40,min:5,max:400,description:"Inside height of the walls."},{name:"glue",type:"number",unit:"mm",default:0,min:0,max:80,description:"Corner flap width. 0 = auto."}],build(t,e){let n=e.thickness,r=j(t,"length"),i=j(t,"width"),o=j(t,"height"),s=r+n,a=i+n,c=o+n,f=xe(t,"glue",Math.max(10,Math.min(20,c*.6,s*.3,a*.3))),h=new pe,u=h.step("Fold the corner flaps"),m=h.step("Raise the walls and glue the corners");return Fe({b:h,piece:"tray",prefix:"",x0:0,y0:0,a:s,bb:a,hFront:c,hBack:c,hSide:c,t:n,glueWidth:f,stepFlaps:u,stepWalls:m}),h.pieces.push({id:"tray",label:"Tray",root:"base"}),h.expect.tray={bbox:[s,a,c],faces:5},h.notes.push(`Inside ${M(r)} \xD7 ${M(i)} \xD7 ${M(o)} mm. Corner flaps ${M(f)} mm.`),h.finish(`Open tray ${M(r)}\xD7${M(i)}\xD7${M(o)} mm`,"tray",{...t},e,{front:"front",caption:`Inside ${M(r)} \xD7 ${M(i)} \xD7 ${M(o)} mm`})}},tr={id:"telescope",name:"Box with lid (telescope)",summary:"Two trays: a base and a slightly larger lid that slides over it. Two pieces of board.",useFor:"Gift boxes, shoe boxes, jewellery, puzzles, keepsakes: anything that should open by lifting a lid.",params:[{name:"length",type:"number",unit:"mm",default:120,min:10,max:800,description:"Inside length of the base."},{name:"width",type:"number",unit:"mm",default:120,min:10,max:800,description:"Inside width of the base."},{name:"height",type:"number",unit:"mm",default:60,min:5,max:400,description:"Inside height of the base."},{name:"lidDepth",type:"number",unit:"mm",default:0,min:0,max:400,description:"Lid wall height. 0 = auto (about 40% of the height). Equal to height for a full-depth lid."},{name:"clearance",type:"number",unit:"mm",default:.5,min:0,max:5,description:"Play between the base and the lid on each side."}],build(t,e){let n=e.thickness,r=j(t,"length"),i=j(t,"width"),o=j(t,"height"),s=j(t,"clearance"),a=r+n,c=i+n,f=o+n,h=xe(t,"lidDepth",Math.max(12,f*.4)),u=a+2*n+2*s,m=c+2*n+2*s,x=new pe,l=Math.max(10,Math.min(20,f*.6,a*.3,c*.3)),p=Math.max(8,Math.min(20,h*.6,u*.3,m*.3)),b=x.step("Fold the base corner flaps"),y=x.step("Raise the base walls"),g=x.step("Fold the lid corner flaps"),v=x.step("Raise the lid walls"),w=x.step("Put the lid on"),S=Fe({b:x,piece:"base",prefix:"b-",x0:0,y0:0,a,bb:c,hFront:f,hBack:f,hSide:f,t:n,glueWidth:l,stepFlaps:b,stepWalls:y,labels:{base:"Base bottom"}}),z=a+f+8+h+p,R=Fe({b:x,piece:"lid",prefix:"l-",x0:z,y0:(c-m)/2,a:u,bb:m,hFront:h,hBack:h,hSide:h,t:n,glueWidth:p,stepFlaps:g,stepWalls:v,labels:{base:"Lid top",front:"Lid front",back:"Lid back",left:"Lid left",right:"Lid right"}});return x.pieces.push({id:"base",label:"Base",root:"b-base"}),x.pieces.push({id:"lid",label:"Lid",root:"l-base",poseStep:w,pose:{axis:[1,0,0],pivot:[R.cx,R.cy,0],angle:180,translate:[S.cx-R.cx,S.cy-R.cy,-(f+n)],lift:30,approach:[0,0,-(h+25)]}}),x.expect.base={bbox:[a,c,f],faces:5},x.expect.lid={bbox:[u,m,h],faces:5},x.notes.push(`Base inside ${M(r)} \xD7 ${M(i)} \xD7 ${M(o)} mm. Lid inside ${M(u-n)} \xD7 ${M(m-n)} \xD7 ${M(h-n)} mm with ${s} mm play.`),x.finish(`Box with lid ${M(r)}\xD7${M(i)}\xD7${M(o)} mm`,"telescope",{...t},e,{front:"b-front",caption:`Inside ${M(r)} \xD7 ${M(i)} \xD7 ${M(o)} mm`})}},nr={id:"drawer",name:"Drawer box (matchbox)",summary:"A tray that slides inside a glued sleeve. Two pieces of board.",useFor:"Matchbox-style packaging, card decks, jewellery, chocolates, small kits, premium unboxing.",params:[{name:"length",type:"number",unit:"mm",default:110,min:15,max:600,description:"Inside length of the tray (the sliding direction)."},{name:"width",type:"number",unit:"mm",default:70,min:10,max:600,description:"Inside width of the tray."},{name:"height",type:"number",unit:"mm",default:30,min:5,max:300,description:"Inside height of the tray."},{name:"clearance",type:"number",unit:"mm",default:.6,min:0,max:5,description:"Play between the tray and the sleeve on each side."},{name:"open",type:"number",unit:"%",default:40,min:0,max:90,description:"How far the drawer is pulled out in the preview."}],build(t,e){let n=e.thickness,r=j(t,"length"),i=j(t,"width"),o=j(t,"height"),s=j(t,"clearance"),a=i+n,c=r+n,f=o+n,h=new pe,u=Math.max(10,Math.min(18,f*.6,a*.3)),m=h.step("Fold the tray corner flaps"),x=h.step("Raise the tray walls"),l=h.step("Fold the sleeve glue flap"),p=h.step("Fold the sleeve and glue it"),b=h.step("Slide the tray in"),y=Fe({b:h,piece:"tray",prefix:"t-",x0:0,y0:0,a,bb:c,hFront:f,hBack:f,hSide:f,t:n,glueWidth:u,stepFlaps:m,stepWalls:x,labels:{base:"Tray bottom",front:"Tray front",back:"Tray back",left:"Tray left",right:"Tray right"}}),g=a+2*n+2*s,v=f+2*n+2*s,w=c,S=Math.min(v*.85,Math.max(10,Math.min(15,g*.3))),P=a+f+10+S+8,R=Le({b:h,piece:"sleeve",prefix:"s",x0:P,y0:0,widths:[g,v,g,v],labels:["Sleeve top","Sleeve side","Sleeve bottom","Sleeve side"],height:w,root:2,angle:90,glueWidth:S,glueTaper:Math.min(S*.5,5),stepGlue:l,stepWalls:p}).xs[2]+g/2,V=j(t,"open")/100*c;return h.pieces.push({id:"tray",label:"Tray",root:"t-base"}),h.pieces.push({id:"sleeve",label:"Sleeve",root:"s2",poseStep:b,pose:{axis:[0,0,1],pivot:[R,w/2,0],angle:0,translate:[y.cx-R,V,n+s],lift:v+20,approach:[0,c+15-V,0]}}),h.expect.tray={bbox:[a,c,f],faces:5},h.expect.sleeve={bbox:[g,v,w],faces:4},h.notes.push(`Tray inside ${M(i)} \xD7 ${M(r)} \xD7 ${M(o)} mm. Sleeve inside ${M(g-n)} \xD7 ${M(v-n)} mm, ${s} mm play.`),h.finish(`Drawer box ${M(r)}\xD7${M(i)}\xD7${M(o)} mm`,"drawer",{...t},e,{front:"t-front",caption:`Drawer inside ${M(r)} \xD7 ${M(i)} \xD7 ${M(o)} mm`})}},rr={id:"display",name:"Counter display",summary:"An open tray with a low front, sloped sides and a tall back with a rounded header for a logo.",useFor:"Point-of-sale displays, product stands on a counter, card or flyer holders, shelf-ready trays.",params:[{name:"length",type:"number",unit:"mm",default:160,min:30,max:800,description:"Inside length (front width)."},{name:"width",type:"number",unit:"mm",default:90,min:20,max:800,description:"Inside depth, front to back."},{name:"front",type:"number",unit:"mm",default:40,min:5,max:400,description:"Front wall height."},{name:"back",type:"number",unit:"mm",default:90,min:10,max:600,description:"Back wall height where the sides meet it."},{name:"header",type:"number",unit:"mm",default:60,min:0,max:600,description:"Extra height of the back panel above the sides (the header for a logo)."}],build(t,e){let n=e.thickness,r=j(t,"length"),i=j(t,"width"),o=j(t,"front")+n,s=j(t,"back")+n,a=j(t,"header"),c=r+n,f=i+n,h=new pe,u=Math.max(10,Math.min(20,o*.6,c*.25,f*.3)),m=h.step("Fold the corner flaps"),x=h.step("Raise the walls and glue the corners");return Fe({b:h,piece:"display",prefix:"",x0:0,y0:0,a:c,bb:f,hFront:o,hBack:s+a,hSide:s,slopedSides:!0,t:n,glueWidth:u,stepFlaps:m,stepWalls:x,backRadius:a>0?Math.min(a*.5,c*.15,30):0,labels:{back:"Back and header"}}),h.pieces.push({id:"display",label:"Display",root:"base"}),h.expect.display={bbox:[c,f,Math.max(o,s+a)]},h.notes.push(`Inside ${M(r)} \xD7 ${M(i)} mm, front ${M(o-n)} mm, back ${M(s-n)} mm, header ${M(a)} mm.`),h.finish(`Counter display ${M(r)}\xD7${M(i)} mm`,"display",{...t},e,{front:"front",caption:`Inside ${M(r)} \xD7 ${M(i)} mm, front ${M(o-n)} mm, back ${M(s-n)} mm`})}};var or={id:"prism",name:"Prism box (hexagon, octagon...)",summary:"A tube with 3 to 12 sides closed by a polygon lid with a tuck flap at each end.",useFor:"Hexagonal gift boxes, candle and tea tins replacements, eye-catching retail packaging, triangle boxes for chocolate bars.",params:[{name:"sides",type:"integer",default:6,min:3,max:12,description:"Number of sides."},{name:"diameter",type:"number",unit:"mm",default:70,min:10,max:600,description:"Inside width measured across two flat sides (for an odd number of sides: twice the inside apothem)."},{name:"height",type:"number",unit:"mm",default:90,min:10,max:800,description:"Inside height."},{name:"tuck",type:"number",unit:"mm",default:0,min:0,max:200,description:"Tuck flap depth. 0 = auto."}],build(t,e){let n=e.thickness,r=j(t,"sides"),i=j(t,"diameter"),o=j(t,"height"),a=2*((i+n)/2)*Math.tan(Math.PI/r),c=o+n,f=xe(t,"tuck",Math.min((c-2)/2*.9,Math.max(8,Math.min(25,a*.45,c*.3)))),h=Math.min(a*.85,Math.max(8,Math.min(15,a*.35))),u=new pe,m=u.step("Fold the glue flap in"),x=u.step("Fold the walls and glue the tube"),l=u.step("Bend the bottom tuck flap"),p=u.step("Close the bottom"),b=u.step("Bend the top tuck flap"),y=u.step("Close the top"),g=u.step("Stand it up"),v=Math.floor(r/2),S=Le({b:u,piece:"box",prefix:"w",x0:0,y0:0,widths:Array(r).fill(a),labels:Array.from({length:r},(R,V)=>`Side ${V+1}`),height:c,root:v,angle:360/r,glueWidth:h,glueTaper:Math.min(h*.5,4,a*.2),stepGlue:m,stepWalls:x}).xs[v],P=Math.min(n*1.5,a*.2),z=(R,V)=>{let q=V?c:0,Y=[S,q],C=[S+a,q],Z=Gn(Y,C,V?[0,1]:[0,-1],r);u.add({id:R,label:V?"Top lid":"Bottom lid",role:"lid",piece:"box",outline:Z.outline,parent:`w${v}`,hinge:{a:Y,b:C},angle:90,step:V?y:p});let ie=Math.floor(r/2),ue=Z.outline[ie],be=Z.outline[(ie+1)%r],Ae=D(U(ue,be),.5),d=ne(B(Ae,Z.center)),k=ge(ue,be,d,f,{insetA:P,insetB:P,taperA:Math.min(2,a*.05),taperB:Math.min(2,a*.05),radius:Math.min(f*.4,5)});u.add({id:`${R}-tuck`,label:V?"Top tuck flap":"Bottom tuck flap",role:"tuck",piece:"box",outline:k.outline,parent:R,hinge:k.hinge,angle:90,step:V?b:l,layer:2})};return z("lidTop",!0),z("lidBot",!1),u.pieces.push({id:"box",label:"Box",root:`w${v}`,poseStep:g,pose:{axis:[1,0,0],pivot:[S+a/2,0,0],angle:-90,translate:[0,0,0]}}),u.notes.push(`${r} sides of ${M(a)} mm, inside ${M(i)} mm across flats, ${M(o)} mm high. Tuck ${M(f)} mm.`),u.finish(`${r}-sided prism box ${M(i)}\xD7${M(o)} mm`,"prism",{...t},e,{front:`w${v}`,caption:`${r} sides \xB7 ${M(i)} mm across \xB7 ${M(o)} mm high`})}};var vt=[Kn,Qn,er,tr,nr,or,rr];function xo(t){let e=vt.find(n=>n.id===t);if(!e)throw new Error(`Unknown template "${t}". Available: ${vt.map(n=>n.id).join(", ")}.`);return e}var Ne=class extends Error{constructor(n){super(n.join(" "));this.errors=n}errors};function nn(t,e={}){let n=xo(t),{values:r,errors:i}=Xn(n,e);if(i.length)throw new Ne(i);let o={name:"board",thickness:Number(r.thickness),finish:r.finish};return n.build(r,o)}var ar={fold:()=>1,pose:()=>0},rn={fold:()=>1,pose:()=>1};function on(t){let e=new Map(t.panels.map(o=>[o.id,o])),n=[],r=new Set,i=(o,s)=>{if(!r.has(o.id)){if(s.has(o.id))throw new Error(`Fold tree has a cycle at panel "${o.id}"`);if(s.add(o.id),o.parent){let a=e.get(o.parent);if(!a)throw new Error(`Panel "${o.id}" folds from unknown panel "${o.parent}"`);i(a,s)}r.add(o.id),n.push(o)}};for(let o of t.panels)i(o,new Set);return n}function bo(t,e){if(!t.hinge||!e)return Ue;let{a:n,b:r}=t.hinge,i=yo(t.outline),o=Q(B(r,n),B(i,n)),s=-Math.sign(o)*e*Math.PI/180;return qe(Se(n),[r[0]-n[0],r[1]-n[1],0],s)}function yo(t){let e=0,n=0;for(let r of t)e+=r[0],n+=r[1];return[e/t.length,n/t.length]}function vo(t,e){let n=t.pose;if(!n||e<=0)return Ue;let r=n.translate;if(n.approach){let a=[r[0]+n.approach[0],r[1]+n.approach[1],r[2]+n.approach[2]];if(e<.6){let h=ir(e/.6),u=qe(n.pivot,n.axis,h*n.angle*Math.PI/180),m=(n.lift??0)*Math.sin(Math.PI*h);return Ie(st([a[0]*h,a[1]*h,a[2]*h-m]),u)}let c=ir((e-.6)/(1-.6)),f=qe(n.pivot,n.axis,n.angle*Math.PI/180);return Ie(st([a[0]+(r[0]-a[0])*c,a[1]+(r[1]-a[1])*c,a[2]+(r[2]-a[2])*c]),f)}let i=qe(n.pivot,n.axis,e*n.angle*Math.PI/180),o=(n.lift??0)*Math.sin(Math.PI*e);return Ie(st([r[0]*e,r[1]*e,r[2]*e-o]),i)}var ir=t=>t*t*(3-2*t);function sn(t,e=rn){let n=new Map;for(let o of on(t)){if(!o.parent){n.set(o.id,Ue);continue}let s=n.get(o.parent),a=(o.angle??0)*sr(e.fold(o));n.set(o.id,Ie(s,bo(o,a)))}let r=new Map(t.pieces.map(o=>[o.id,o])),i=new Map;for(let o of t.panels){let s=r.get(o.piece),a=s?vo(s,sr(e.pose(s))):Ue;i.set(o.id,Ie(a,n.get(o.id)))}return i}function lr(t){return bn(t,[0,0,1])}var sr=t=>t<0?0:t>1?1:t;var an=.001;function wo(t,e){let n=B(t.b,t.a),r=he(n,n);if(r<1e-12)return null;let i=Math.sqrt(r),o=Math.abs(Q(n,B(e.a,t.a)))/i,s=Math.abs(Q(n,B(e.b,t.a)))/i;if(o>an||s>an)return null;let a=he(B(e.a,t.a),n)/r,c=he(B(e.b,t.a),n)/r;a>c&&([a,c]=[c,a]);let f=Math.max(0,a),h=Math.min(1,c);return h-f>an/i?[f,h]:null}function cr(t,e){let n=[[0,1]];for(let i of e){let o=wo(t,i);if(!o)continue;let s=[];for(let[a,c]of n){if(o[1]<=a||o[0]>=c){s.push([a,c]);continue}o[0]>a&&s.push([a,o[0]]),o[1]<c&&s.push([o[1],c])}if(n=s,!n.length)break}let r=B(t.b,t.a);return n.filter(([i,o])=>(o-i)*Math.hypot(r[0],r[1])>.01).map(([i,o])=>({a:U(t.a,D(r,i)),b:U(t.a,D(r,o))}))}function ze(t){return t.panels.filter(e=>e.hinge&&e.parent).map(e=>({a:e.hinge.a,b:e.hinge.b,panel:e.id,angle:e.angle??0}))}function Oe(t,e){let n=t.panels.filter(o=>!e||o.piece===e),r=n.filter(o=>o.hinge&&o.parent).map(o=>o.hinge),i=[];for(let o of n){let s=o.outline;for(let a=0;a<s.length;a++){let c={a:s[a],b:s[(a+1)%s.length]};for(let f of cr(c,r))i.push(...cr(f,i))}}return i}var pr=t=>`${t[0].toFixed(2)},${t[1].toFixed(2)}`;function ur(t){let e=new Set(t.map((i,o)=>o)),n=new Map;t.forEach((i,o)=>{for(let s of[i.a,i.b]){let a=pr(s);n.has(a)||n.set(a,[]),n.get(a).push(o)}});let r=[];for(;e.size;){let i=e.values().next().value;e.delete(i);let o=[t[i].a,t[i].b];for(let s of[1,-1])for(;;){let a=s===1?o[o.length-1]:o[0],c=(n.get(pr(a))??[]).find(u=>e.has(u));if(c===void 0)break;e.delete(c);let f=t[c],h=ee(f.a,a)<.02?f.b:f.a;s===1?o.push(h):o.unshift(h)}r.push(o)}return r}function ln(t){return t.reduce((e,n)=>e+ee(n.a,n.b),0)}var Et={A4:[210,297],A3:[297,420],A2:[420,594],letter:[215.9,279.4],tabloid:[279.4,431.8],"cricut-12x12":[304.8,304.8],"cricut-12x24":[304.8,609.6],"silhouette-12x12":[304.8,304.8]};function fr(t){let e=Math.abs(t[0])<.9?[1,0,0]:[0,1,0],n=Pt(Ee(t,e));return[n,Ee(t,n)]}function wt(t,e,n,r){return t.map(i=>{let o=se(i,e);return[le(o,n),le(o,r)]})}function hr(t,e,n){let r=se(n,e),i=le(r,r);if(i<1e-12)return ke(t,e);let o=Math.max(0,Math.min(1,le(se(t,e),r)/i));return ke(t,gn(e,xn(r,o)))}function dr(t,e,n,r,i){let o=se(e,t),s=se(r,n),a=se(i,n),c=Ee(o,a),f=le(s,c);if(Math.abs(f)<1e-9)return!1;let h=1/f,u=se(t,n),m=h*le(u,c);if(m<1e-6||m>1-1e-6)return!1;let x=Ee(u,s),l=h*le(o,x);if(l<1e-6||m+l>1-1e-6)return!1;let p=h*le(a,x);return p>1e-6&&p<1-1e-6}function Eo(t,e){for(let n=0;n<3;n++)if(dr(t[n],t[(n+1)%3],e[0],e[1],e[2]))return!0;for(let n=0;n<3;n++)if(dr(e[n],e[(n+1)%3],t[0],t[1],t[2]))return!0;return!1}function ko(t){if(!t.hinge)return 1/0;let{a:e,b:n}=t.hinge,r=ne(B(n,e));return Math.max(...t.outline.map(i=>Math.abs(Q(r,B(i,e)))))}function So(t){let e=1/0;for(let n=0;n<t.length;n++){let r=t[n],i=t[(n+1)%t.length];if(ee(r,i)<1)continue;let o=ne(B(i,r)),s=Math.max(...t.map(a=>Math.abs(Q(o,B(a,r)))));e=Math.min(e,s)}return e}function kt(t,e={}){let n=e.tolerance??Math.max(.3,t.material.thickness*.75),r=[],i=[],o=d=>r.push(d),s=(d,k,E)=>{let $=r.slice(k).filter(A=>A.severity==="error").length;i.push({name:d,passed:$===0,detail:$?`${$} problem${$>1?"s":""}`:E()})},a=new Map(t.panels.map(d=>[d.id,d])),c=d=>a.get(d)?.label??d,f=t.material.thickness,h=r.length,u=new Set;for(let d of t.panels)u.has(d.id)&&o({severity:"error",code:"DUPLICATE_ID",message:`Two panels are called "${d.id}".`,panels:[d.id]}),u.add(d.id),d.outline.length<3||me(d.outline)<1?o({severity:"error",code:"PANEL_DEGENERATE",message:`${d.label} has no area.`,panels:[d.id]}):Hn(d.outline)||o({severity:"error",code:"PANEL_SELF_INTERSECTS",message:`${d.label}'s outline crosses itself.`,panels:[d.id],fix:"List the outline points in order around the panel."}),d.parent&&!d.hinge&&o({severity:"error",code:"HINGE_MISSING",message:`${d.label} folds from ${c(d.parent)} but has no fold line.`,panels:[d.id]}),d.angle!==void 0&&Math.abs(d.angle)>180&&o({severity:"error",code:"ANGLE_RANGE",message:`${d.label} folds by ${d.angle}\xB0; a fold is between -180\xB0 and 180\xB0.`,panels:[d.id]}),d.parent&&a.get(d.parent)&&a.get(d.parent).piece!==d.piece&&o({severity:"error",code:"PIECE_MISMATCH",message:`${d.label} folds from a panel of another piece.`,panels:[d.id,d.parent]});for(let d of t.pieces){let k=t.panels.filter(E=>E.piece===d.id&&!E.parent);k.length!==1?o({severity:"error",code:"PIECE_ROOTS",message:`Piece "${d.label}" has ${k.length} panels that fold from nothing; it needs exactly one (its root). Separate parts of the same board must be joined by a fold.`,panels:k.map(E=>E.id)}):k[0].id!==d.root&&o({severity:"warning",code:"PIECE_ROOT_NAME",message:`Piece "${d.label}" says its root is "${d.root}" but the panel without a parent is "${k[0].id}".`})}for(let d of t.panels)t.pieces.some(k=>k.id===d.piece)||o({severity:"error",code:"UNKNOWN_PIECE",message:`${d.label} belongs to unknown piece "${d.piece}".`,panels:[d.id]});try{on(t)}catch(d){o({severity:"error",code:"FOLD_TREE",message:d.message})}if(s("Pattern structure",h,()=>`${t.panels.length} panels in ${t.pieces.length} piece${t.pieces.length>1?"s":""}`),r.some(d=>d.severity==="error"))return ue();h=r.length;for(let d of t.panels){if(!d.hinge||!d.parent)continue;let k=a.get(d.parent),{a:E,b:$}=d.hinge;ee(E,$)<1&&o({severity:"error",code:"HINGE_SHORT",message:`The fold between ${d.label} and ${k.label} is shorter than 1 mm.`,panels:[d.id]}),Kt(d.outline,E,$,.01)||o({severity:"error",code:"HINGE_NOT_ON_PANEL",message:`The fold line of ${d.label} is not along one of its edges.`,panels:[d.id],fix:"Make the hinge segment one edge of the panel outline."}),Kt(k.outline,E,$,.01)||o({severity:"error",code:"HINGE_NOT_ON_PARENT",message:`${d.label} folds along a line that is not an edge of ${k.label}.`,panels:[d.id,k.id],fix:"The two panels must touch along the fold line."})}s("Fold lines on panel edges",h,()=>`${t.panels.filter(d=>d.parent).length} folds`),h=r.length;let m=t.panels.map(d=>Pe(d.outline));for(let d=0;d<t.panels.length;d++)for(let k=d+1;k<t.panels.length;k++){let E=m[d],$=m[k];if(E.maxX<=$.minX||$.maxX<=E.minX||E.maxY<=$.minY||$.maxY<=E.minY)continue;let A=en(t.panels[d].outline,t.panels[k].outline);A>.5&&o({severity:"error",code:"FLAT_OVERLAP",message:`${t.panels[d].label} and ${t.panels[k].label} overlap by ${A.toFixed(1)} mm\xB2 on the flat sheet, so they cannot be cut from one board.`,panels:[t.panels[d].id,t.panels[k].id],value:A,fix:"Shrink or taper one of them, or move the flap to another edge."})}s("No overlap on the flat sheet",h,()=>"every panel has its own board");let x=t.panels.flatMap(d=>d.outline),l=Pe(x),p=l.w,b=l.h;if(e.sheet){let d=Array.isArray(e.sheet)?e.sheet:Et[e.sheet];if(!d)o({severity:"warning",code:"UNKNOWN_SHEET",message:`Unknown sheet "${e.sheet}". Known: ${Object.keys(Et).join(", ")}.`});else{h=r.length;let k=5,E=($,A)=>$+2*k<=d[0]&&A+2*k<=d[1]||$+2*k<=d[1]&&A+2*k<=d[0];if(!E(p,b)){let $=t.pieces.every(A=>{let L=Pe(t.panels.filter(I=>I.piece===A.id).flatMap(I=>I.outline));return E(L.w,L.h)});o({severity:$&&t.pieces.length>1?"warning":"error",code:"SHEET_TOO_SMALL",message:`The layout is ${p.toFixed(0)} \xD7 ${b.toFixed(0)} mm and does not fit on ${Array.isArray(e.sheet)?"the sheet":e.sheet} (${d[0]} \xD7 ${d[1]} mm) with a 5 mm margin.`+($&&t.pieces.length>1?" Each piece fits on its own sheet.":""),value:Math.max(p,b),fix:$&&t.pieces.length>1?"Cut each piece on its own sheet.":"Use a bigger sheet or make the box smaller."})}s(`Fits the ${Array.isArray(e.sheet)?"sheet":e.sheet} sheet`,h,()=>`${p.toFixed(0)} \xD7 ${b.toFixed(0)} mm`)}}for(let d of t.panels){let k=ko(d);d.role==="glue"&&k<8&&o({severity:"warning",code:"GLUE_FLAP_NARROW",message:`${d.label} is only ${k.toFixed(1)} mm wide; glue flaps under 8 mm tend to peel.`,panels:[d.id],value:k}),d.role==="tuck"&&k<7&&o({severity:"warning",code:"TUCK_SHORT",message:`${d.label} is only ${k.toFixed(1)} mm deep and may not hold the lid shut.`,panels:[d.id],value:k});let E=So(d.outline);E<Math.max(3,4*f)&&o({severity:"warning",code:"FEATURE_TOO_SMALL",message:`${d.label} is only ${E.toFixed(1)} mm across, too thin to cut and fold cleanly in ${f} mm board.`,panels:[d.id],value:E})}let y,g;try{y=sn(t,rn),g=sn(t,ar)}catch(d){return o({severity:"error",code:"FOLD_FAILED",message:d.message}),ue()}let v=(d,k)=>{let E=d.outline.map(H=>ye(k,Se(H))),$=lr(k),A=tn(d.outline),L=[];for(let H=0;H<A.length;H+=3)L.push([E[A[H]],E[A[H+1]],E[A[H+2]]]);let I=[1/0,1/0,1/0],_=[-1/0,-1/0,-1/0];for(let H of E)for(let F=0;F<3;F++)I[F]=Math.min(I[F],H[F]),_[F]=Math.max(_[F],H[F]);return{panel:d,pts:E,normal:$,tris:L,min:I,max:_}},w=new Map(t.panels.map(d=>[d.id,v(d,y.get(d.id))])),S=new Map(t.panels.map(d=>[d.id,v(d,g.get(d.id))])),P=(d,k,E,$=y)=>[ye($.get(d),Se(k)),ye($.get(d),Se(E))];h=r.length;for(let d of t.seams){if(!a.has(d.a.panel)||!a.has(d.b.panel)){o({severity:"error",code:"SEAM_UNKNOWN_PANEL",message:`Seam "${d.label}" refers to an unknown panel.`});continue}let[k,E]=P(d.a.panel,d.a.a,d.a.b),[$,A]=P(d.b.panel,d.b.a,d.b.b),L=Math.min(Math.max(ke(k,$),ke(E,A)),Math.max(ke(k,A),ke(E,$)));L>n&&o({severity:"error",code:"SEAM_GAP",message:`${d.label}: ${c(d.a.panel)} and ${c(d.b.panel)} miss each other by ${L.toFixed(1)} mm once folded.`,panels:[d.a.panel,d.b.panel],value:L,fix:"Check panel widths and fold angles: around a tube the fold angles must add up to 360\xB0."})}s("Edges meet once folded",h,()=>`${t.seams.length} seam${t.seams.length===1?"":"s"} closed`),h=r.length;let z=0,R=new Set;for(let d of t.glue){R.add(`${d.flap}|${d.target}`),R.add(`${d.target}|${d.flap}`);let k=w.get(d.flap),E=w.get(d.target);if(!k||!E){o({severity:"error",code:"GLUE_UNKNOWN_PANEL",message:`A glue joint refers to an unknown panel (${d.flap} \u2192 ${d.target}).`});continue}let $=Ye(Ee(k.normal,E.normal)),A=Math.max(...k.pts.map(J=>Math.abs(le(se(J,E.pts[0]),E.normal))));if($>.02||A>n){o({severity:"error",code:"GLUE_NOT_FLAT",message:`${k.panel.label} does not lie flat against ${E.panel.label} once folded (${A.toFixed(1)} mm off).`,panels:[d.flap,d.target],value:A,fix:"Check which panel the flap is glued to and the fold angles on the way."});continue}let[L,I]=fr(E.normal),_=wt(k.pts,E.pts[0],L,I),H=wt(E.pts,E.pts[0],L,I),F=Yn(_,H),T=me(_),N=T-F;z+=N,F>Math.max(1,T*.03)&&o({severity:"error",code:"GLUE_OVERHANG",message:`${(100*F/T).toFixed(0)}% of ${k.panel.label} sticks out past ${E.panel.label}.`,panels:[d.flap,d.target],value:F,fix:"Make the flap narrower or shorter, or taper its ends."})}s("Glue flaps land on their panel",h,()=>`${t.glue.length} joint${t.glue.length===1?"":"s"}, ${(z/100).toFixed(1)} cm\xB2 of glue`),h=r.length;let V=t.panels.filter(d=>d.role==="wall");for(let d of t.panels.filter(k=>k.role==="lid")){let k=w.get(d.id);for(let E=0;E<d.outline.length;E++){let $=d.outline[E],A=d.outline[(E+1)%d.outline.length];if(d.hinge&&nt($,d.hinge.a,d.hinge.b)<.01&&nt(A,d.hinge.a,d.hinge.b)<.01)continue;let[L,I]=P(d.id,$,A),_=1/0;for(let H of V.filter(F=>F.piece===d.piece)){let F=w.get(H.id).pts;for(let T=0;T<F.length;T++){let N=F[T],J=F[(T+1)%F.length];_=Math.min(_,Math.max(hr(L,N,J),hr(I,N,J)))}}_>n&&o({severity:"error",code:"LID_GAP",message:`An edge of ${d.label} is ${_.toFixed(1)} mm away from the top of the walls once closed.`,panels:[d.id],value:_,fix:"The lid must have the same size and shape as the opening of the walls."})}}s("Lids fit the opening",h,()=>`${t.panels.filter(d=>d.role==="lid").length} lids checked`),h=r.length;let q=Math.min(.2,f*.5),Y=new Map,C=d=>{if(!Y.has(d.panel.id)){let k=Dn(d.panel.outline,q),E=y.get(d.panel.id),$=k.map(I=>ye(E,Se(I))),A=k.length>=3?tn(k):[],L=[];for(let I=0;I<A.length;I+=3)L.push([$[A[I]],$[A[I+1]],$[A[I+2]]]);Y.set(d.panel.id,L)}return Y.get(d.panel.id)},K=0,Z=[...w.values()];for(let d=0;d<Z.length;d++)for(let k=d+1;k<Z.length;k++){let E=Z[d],$=Z[k];if(E.panel.parent===$.panel.id||$.panel.parent===E.panel.id)continue;let A=!1;for(let _=0;_<3;_++)(E.max[_]<$.min[_]-.01||$.max[_]<E.min[_]-.01)&&(A=!0);if(A)continue;if(Ye(Ee(E.normal,$.normal))<.001){if(Math.abs(le(se($.pts[0],E.pts[0]),E.normal))>.05)continue;let[H,F]=fr(E.normal),T=en(wt(E.pts,E.pts[0],H,F),wt($.pts,E.pts[0],H,F));if(T<1||R.has(`${E.panel.id}|${$.panel.id}`))continue;(E.panel.layer??0)===($.panel.layer??0)?o({severity:"error",code:"OVERLAP_SAME_LAYER",message:`${E.panel.label} and ${$.panel.label} end up in the same place (${T.toFixed(0)} mm\xB2 overlap) without one going under the other.`,panels:[E.panel.id,$.panel.id],value:T,fix:"Make them shorter so they do not overlap, or give one a higher layer so it tucks under the other."}):K++;continue}let I=!1;for(let _ of C(E)){for(let H of C($))if(Eo(_,H)){I=!0;break}if(I)break}I&&o({severity:"error",code:"COLLISION",message:`${E.panel.label} goes through ${$.panel.label} once folded.`,panels:[E.panel.id,$.panel.id],fix:Mo(E.panel,$.panel)})}s("Nothing goes through anything",h,()=>`${K} stacked pair${K===1?"":"s"} in the right order`),h=r.length;let ie=[];for(let d of t.pieces){let k=[...S.values()].filter(T=>T.panel.piece===d.id),E=k.filter(T=>mr.has(T.panel.role)),$=E.length?E:k,A=[1/0,1/0,1/0],L=[-1/0,-1/0,-1/0];for(let T of $)for(let N=0;N<3;N++)A[N]=Math.min(A[N],T.min[N]),L[N]=Math.max(L[N],T.max[N]);for(let T of k){if(mr.has(T.panel.role))continue;let N=0;for(let J of T.pts)for(let G=0;G<3;G++)N=Math.max(N,A[G]-J[G],J[G]-L[G]);if(N>n){let J=T.panel.role==="tuck"?"TUCK_TOO_LONG":T.panel.role==="glue"?"GLUE_FLAP_TOO_BIG":"FLAP_STICKS_OUT";o({severity:"error",code:J,message:`${T.panel.label} sticks ${N.toFixed(1)} mm out of the box once folded.`,panels:[T.panel.id],value:N,fix:`Make it at least ${Math.ceil(N+1)} mm shorter.`})}}let I=[0,1,2].map(T=>L[T]-A[T]),_=0;for(let T=0;T<3;T++)for(let N of[A[T],L[T]]){let J=$.filter(we=>we.pts.every(Re=>Math.abs(Re[T]-N)<.05));if(!J.length)continue;let G=[0,1,2].filter(we=>we!==T),fe=J.map(we=>we.pts.map(Re=>[Re[G[0]],Re[G[1]]])),De=I[G[0]]*I[G[1]];De>0&&Un(fe)>=De*.97&&_++}let H=T=>T.map(N=>Math.round(N*10)/10);ie.push({piece:d.id,label:d.label,size:H(I),outside:H(I.map(T=>T+f)),inside:H(I.map(T=>T-f)),facesClosed:_});let F=t.expect?.[d.id];if(F?.bbox){let T=[...I].sort((G,fe)=>G-fe),N=[...F.bbox].sort((G,fe)=>G-fe),J=Math.max(...T.map((G,fe)=>Math.abs(G-N[fe])));J>Math.max(n,.005*N[2])&&o({severity:"error",code:"SIZE_MISMATCH",message:`${d.label} folds to ${T.map(G=>G.toFixed(1)).join(" \xD7 ")} mm instead of ${N.map(G=>G.toFixed(1)).join(" \xD7 ")} mm.`,value:J})}F?.faces!==void 0&&_<F.faces&&o({severity:"error",code:"NOT_CLOSED",message:`${d.label} has ${_} closed side${_===1?"":"s"} out of the ${F.faces} it should have: there is a gap.`,value:_,fix:"A lid or wall is smaller than the side it should cover."})}return s("Folded size and closed sides",h,()=>ie.map(d=>`${d.label} ${d.inside.join(" \xD7 ")} mm inside`+(t.expect?.[d.piece]?.faces!==void 0?`, ${d.facesClosed} closed sides`:"")).join("; ")),ue();function ue(){let d=Oe(t),k=r.filter(I=>I.severity==="error").length,E=r.filter(I=>I.severity==="warning").length,$=k===0,A=t.panels.flatMap(I=>I.outline),L=A.length?Pe(A):{w:0,h:0};return{ok:$,summary:$?`Folds correctly: ${i.length} checks passed${E?`, ${E} warning${E>1?"s":""}`:""}.`:`${k} problem${k>1?"s":""} found${E?` and ${E} warning${E>1?"s":""}`:""}. Fix them and check again.`,checks:i,issues:r,measurements:{sheet:{width:Ce(L.w),height:Ce(L.h)},boardArea:Ce(t.panels.reduce((I,_)=>I+me(_.outline),0)),cutLength:Ce(ln(d)),creaseLength:Ce(ln(ze(t))),glueArea:Ce(be()),panels:t.panels.length,pieces:Ae()}}}function be(){try{return z}catch{return 0}}function Ae(){try{return ie}catch{return[]}}}var Ce=t=>Math.round(t*10)/10,mr=new Set(["wall","base","lid","header"]);function Mo(t,e){let n=[t.role,e.role];return n.includes("tuck")?"The tuck flap is probably too long for the box height: make it shorter.":n.includes("dust")?"Dust flaps are probably too deep or too wide: make them smaller or taper their ends.":n.includes("glue")?"Taper the glue flap ends so they clear the neighbouring flaps.":"Check the fold angles and panel sizes."}var $o={print:{cut:"#111111",crease:"#2563eb",reverse:"#dc2626",width:.3,dash:"3 2",rdash:"5 1.5 1 1.5"},cricut:{cut:"#000000",crease:"#2563eb",reverse:"#2563eb",width:.25,dash:"",rdash:""},laser:{cut:"#ff0000",crease:"#0000ff",reverse:"#0000ff",width:.01,dash:"",rdash:""}},O=t=>(Math.round(t*1e3)/1e3).toString(),cn=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function St(t,e={}){let n=e.profile??"print",r=$o[n],i=e.margin??10,o=t.panels.flatMap(g=>g.outline),s=Pe(o),a=n==="print"?16:0,c=s.w+2*i,f=s.h+2*i+a,h=g=>g-s.minX+i,u=g=>s.maxY-g+i,m=g=>`${O(h(g[0]))},${O(u(g[1]))}`,x=g=>{let v=g.length>2&&Math.hypot(g[0][0]-g[g.length-1][0],g[0][1]-g[g.length-1][1])<.02;return(v?g.slice(0,-1):g).map((S,P)=>`${P?"L":"M"}${m(S)}`).join("")+(v?"Z":"")},l=[];if(l.push('<?xml version="1.0" encoding="UTF-8"?>'),l.push(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="${O(c)}mm" height="${O(f)}mm" viewBox="0 0 ${O(c)} ${O(f)}">`),l.push(`<title>${cn(t.name)}</title>`),l.push(`<desc>Made with fold-engine. Units: millimetres. Board ${t.material.thickness} mm. Cut on the solid lines, fold on the dashed lines.</desc>`),n==="print"){l.push('<defs><pattern id="glue" width="2.5" height="2.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="2.5" stroke="#9ca3af" stroke-width="0.35"/></pattern></defs>'),l.push('<g id="glue-areas" inkscape:groupmode="layer" inkscape:label="Glue">');for(let g of t.panels.filter(v=>v.role==="glue"))l.push(`<path d="${x([...g.outline,g.outline[0]])}" fill="url(#glue)" stroke="none"/>`);l.push("</g>")}let p=t.pieces.map(g=>g.id);l.push(`<g id="cut" inkscape:groupmode="layer" inkscape:label="Cut" fill="none" stroke="${r.cut}" stroke-width="${r.width}" stroke-linejoin="round" stroke-linecap="round">`);for(let g of p)for(let v of ur(Oe(t,g)))l.push(`<path d="${x(v)}"/>`);l.push("</g>");let b=ze(t);l.push(`<g id="crease" inkscape:groupmode="layer" inkscape:label="Fold (score)" fill="none" stroke="${r.crease}" stroke-width="${r.width}"${r.dash?` stroke-dasharray="${r.dash}"`:""}>`);for(let g of b.filter(v=>v.angle>=0))l.push(`<path d="M${m(g.a)}L${m(g.b)}"/>`);l.push("</g>");let y=b.filter(g=>g.angle<0);if(y.length){l.push(`<g id="crease-reverse" inkscape:groupmode="layer" inkscape:label="Reverse fold" fill="none" stroke="${r.reverse}" stroke-width="${r.width}"${r.rdash?` stroke-dasharray="${r.rdash}"`:""}>`);for(let g of y)l.push(`<path d="M${m(g.a)}L${m(g.b)}"/>`);l.push("</g>")}if(n==="print"){l.push('<g id="labels" inkscape:groupmode="layer" inkscape:label="Labels" font-family="Helvetica, Arial, sans-serif" fill="#6b7280" text-anchor="middle">');for(let v of t.panels){let w=me(v.outline);if(w<250)continue;let S=Jt(v.outline),P=Math.max(2,Math.min(4,Math.sqrt(w)/9)),z=v.role==="glue"?"glue":v.label;l.push(`<text x="${O(h(S[0]))}" y="${O(u(S[1])+P*.35)}" font-size="${O(P)}">${cn(z)}</text>`)}let g=f-a+6;l.push(`<text x="${O(i)}" y="${O(g)}" font-size="3.2" text-anchor="start" fill="#111111">${cn(t.name)}</text>`),l.push('<g font-size="2.6" text-anchor="start">'),l.push(`<line x1="${O(i)}" y1="${O(g+5)}" x2="${O(i+8)}" y2="${O(g+5)}" stroke="${r.cut}" stroke-width="0.3"/><text x="${O(i+10)}" y="${O(g+5.9)}">cut</text>`),l.push(`<line x1="${O(i+22)}" y1="${O(g+5)}" x2="${O(i+30)}" y2="${O(g+5)}" stroke="${r.crease}" stroke-width="0.3" stroke-dasharray="${r.dash}"/><text x="${O(i+32)}" y="${O(g+5.9)}">fold away from you (printed side up)</text>`),l.push(`<rect x="${O(i+92)}" y="${O(g+3.5)}" width="8" height="3" fill="url(#glue)"/><text x="${O(i+102)}" y="${O(g+5.9)}">glue</text>`),l.push(`<text x="${O(i+116)}" y="${O(g+5.9)}">${s.w.toFixed(0)} \xD7 ${s.h.toFixed(0)} mm \xB7 board ${t.material.thickness} mm</text>`),l.push("</g></g>")}return l.push("</svg>"),l.join(`
`)}function Mt(t){let e=[],n=(i,o)=>e.push(i,typeof o=="number"?(Math.round(o*1e4)/1e4).toString():o);n(0,"SECTION"),n(2,"HEADER"),n(9,"$ACADVER"),n(1,"AC1009"),n(9,"$INSUNITS"),n(70,4),n(0,"ENDSEC"),n(0,"SECTION"),n(2,"TABLES"),n(0,"TABLE"),n(2,"LAYER"),n(70,3);for(let[i,o]of[["CUT",1],["CREASE",5],["REVERSE_CREASE",3]])n(0,"LAYER"),n(2,i),n(70,0),n(62,o),n(6,"CONTINUOUS");n(0,"ENDTAB"),n(0,"ENDSEC"),n(0,"SECTION"),n(2,"ENTITIES");let r=(i,o,s)=>{n(0,"LINE"),n(8,i),n(10,o[0]),n(20,o[1]),n(30,0),n(11,s[0]),n(21,s[1]),n(31,0)};for(let i of Oe(t))r("CUT",i.a,i.b);for(let i of ze(t))r(i.angle<0?"REVERSE_CREASE":"CREASE",i.a,i.b);return n(0,"ENDSEC"),n(0,"EOF"),e.join(`
`)+`
`}import{readFileSync as gr,existsSync as xr}from"node:fs";import{fileURLToPath as Po}from"node:url";import{dirname as To,join as je}from"node:path";var He=To(Po(import.meta.url)),Ao="0.188.0";function Ro(t){if(t)return br(t);for(let e of[je(He,"viewer.js"),je(He,"../viewer.js"),je(He,"../../dist/viewer.js")])if(xr(e))return`<script>${gr(e,"utf8").replace(/<\/script/gi,"<\\/script")}</script>`;for(let e of[je(He,"viewer.esm.js"),je(He,"../server/viewer.esm.js"),je(He,"../../server/viewer.esm.js")])if(xr(e))return br(gr(e,"utf8"));throw new Error("The 3D viewer is missing. Run `npm run build` first.")}function br(t){let e=`https://cdn.jsdelivr.net/npm/three@${Ao}`,n={imports:{three:`${e}/build/three.module.js`,"three/examples/jsm/":`${e}/examples/jsm/`}};return`<script type="importmap">${JSON.stringify(n)}</script>
<script type="module">${t.replace(/<\/script/gi,"<\\/script")}</script>`}var ot=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),Io=t=>JSON.stringify(t).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029");function pn(t){return t.replace(/×/g,"x").toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g,"").trim().replace(/[\s_]+/g,"-").replace(/-+/g,"-").slice(0,60)||"pattern"}function un(t,e,n={}){let r=e.measurements.pieces[0],o=[t.view?.caption??(r?`Inside ${r.inside.map(a=>Math.round(a)).join(" \xD7 ")} mm`:""),`${t.material.thickness} mm ${t.material.finish} board`,`${t.panels.length} panels`,t.pieces.length>1?`${t.pieces.length} pieces`:""].filter(Boolean).join("  \xB7  "),s={pattern:t,report:e,svg:St(t,{profile:"print"}),dxf:Mt(t),slug:pn(t.name)};return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${ot(t.name)}</title>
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
  <div class="eyebrow">Fold engine \xB7 ${ot(t.template??"custom pattern")}</div>
  <h1>${ot(t.name)}</h1>
  <div class="sub">${ot(o)}</div>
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
  <div class="dl-head"><div><h2>Dieline</h2><p>${ot(`${e.measurements.sheet.width} \xD7 ${e.measurements.sheet.height} mm \xB7 cut ${Math.round(e.measurements.cutLength)} mm \xB7 fold ${Math.round(e.measurements.creaseLength)} mm`)}</p></div><button id="dieline-close" aria-label="Close">\u2715</button></div>
  <div id="dieline-art"></div>
  <div class="dl-foot"><button id="dl-svg" class="primary">Download SVG</button><button id="dl-dxf">Download DXF</button></div>
</aside>
<script>window.__FOLD__ = ${Io(s)};</script>
${Ro(n.viewerModule)}
</body>
</html>`}function fn(t){if(!t||typeof t!="object")throw new Error("A pattern must be a JSON object.");if(!Array.isArray(t.panels)||!t.panels.length)throw new Error("A pattern needs a non-empty `panels` array.");let e={format:yt,name:String(t.name??"Custom pattern"),template:t.template,params:t.params,units:"mm",material:{name:t.material?.name??"board",thickness:Number(t.material?.thickness??.4),finish:t.material?.finish??"kraft"},panels:t.panels.map((n,r)=>{if(!Array.isArray(n.outline))throw new Error(`Panel ${n.id??r} needs an \`outline\` array of [x, y] points.`);return{role:"wall",piece:"main",label:n.id??`Panel ${r+1}`,...n}}),seams:t.seams??[],glue:t.glue??[],pieces:t.pieces??[],steps:t.steps??[],expect:t.expect,view:t.view};if(!e.pieces.length){let n=[...new Set(e.panels.map(r=>r.piece))];e.pieces=n.map(r=>({id:r,label:r,root:e.panels.find(i=>i.piece===r&&!i.parent)?.id??""}))}if(!e.steps.length){let n=Math.max(1,...e.panels.map(r=>r.step??1));e.steps=Array.from({length:n},(r,i)=>({n:i+1,label:`Step ${i+1}`})),e.panels.forEach(r=>{r.parent&&!r.step&&(r.step=1)})}return e}var $s={type:"string",description:`Sheet the layout must fit: ${Object.keys(Et).join(", ")}, or "WxH" in mm (e.g. "500x700").`};var Ps={type:"string",enum:vt.map(t=>t.id),description:"Template id from list_box_templates."};var yr=`// fold-engine 3D fold preview. Built from viewer/main.ts. three.js is loaded by the page's import map.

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
`;var Vo=t=>Buffer.from(t.replace(/-/g,"+").replace(/_/g,"/"),"base64");function vr(t){let e=new URL(t.url).searchParams,n;try{if(e.get("z")){let i=e.get("z");if(i.length>6e4)throw new Error("Pattern too large for a link.");n=fn(JSON.parse(_o(Vo(i),{maxOutputLength:2e6}).toString("utf8")))}else{let i=e.get("p")?JSON.parse(e.get("p")):{};n=nn(e.get("t")??"reverse-tuck-end",i)}}catch(i){let o=i instanceof Ne?i.errors.join(" "):i.message;return new Response(`Cannot build this pattern: ${o}`,{status:400,headers:{"content-type":"text/plain; charset=utf-8"}})}let r=un(n,kt(n),{viewerModule:yr});return new Response(r,{status:200,headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=3600"}})}var Ys=t=>vr(t);export{Ys as GET};
