"use strict";var f=function(e,r){return function(){try{return r||e((r={exports:{}}).exports,r),r.exports}catch(i){throw (r=0, i)}};};var x=f(function(F,G){
var l=require('@stdlib/math-base-assert-is-nanf/dist'),R=require('@stdlib/math-base-special-floor/dist'),p=require('@stdlib/blas-ext-base-sindex-of-greater-than-equal/dist').ndarray;function _(e,r,i,u,n){var v,t,O,a,q,d,o,s;if(e<=0)return-1;if(d=i[n],o=i[n+(e-1)*u],l(d)||l(o))return p(e,r,i,u,n);if(d>=o)return r<=d?0:-1;for(a=0,q=e;a<q;){if(t=a+R((q-a)/2),s=i[n+t*u],l(s))return O=n+a*u,v=p(e-a,r,i,u,O),v<0?v:v+a;r<=s?q=t:a=t+1}return a===e?-1:a}G.exports=_
});var h=f(function(H,T){
var m=require('@stdlib/strided-base-stride2offset/dist'),w=x();function b(e,r,i,u){return w(e,r,i,u,m(e,u))}T.exports=b
});var j=f(function(I,c){
var g=require('@stdlib/utils-define-nonenumerable-read-only-property/dist'),S=h(),k=x();g(S,"ndarray",k);c.exports=S
});var z=require("path").join,A=require('@stdlib/utils-try-require/dist'),B=require('@stdlib/assert-is-error/dist'),C=j(),y,E=A(z(__dirname,"./native.js"));B(E)?y=C:y=E;module.exports=y;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
