// Vygenerováno z aplikace skolni_pomocnik (lib/core) skriptem rozbor/sestavit.sh, neupravovat ručně.
globalThis.self ??= globalThis;
(function dartProgram(){function copyProperties(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
b[q]=a[q]}}function mixinPropertiesHard(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
if(!b.hasOwnProperty(q)){b[q]=a[q]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var s=function(){}
s.prototype={p:{}}
var r=new s()
if(!(Object.getPrototypeOf(r)&&Object.getPrototypeOf(r).p===s.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var q=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(q))return true}}catch(p){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var s=Object.create(b.prototype)
copyProperties(a.prototype,s)
a.prototype=s}}function inheritMany(a,b){for(var s=0;s<b.length;s++){inherit(b[s],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){var r=d()
if(a[b]!==s){A.kA(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.e(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.fH(b)
return new s(c,this)}:function(){if(s===null)s=A.fH(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.fH(a).prototype
return s}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var s=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var r=staticTearOffGetter(s)
a[b]=r}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var s=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var r=instanceTearOffGetter(c,s)
a[b]=r}function setOrUpdateInterceptorsByTag(a){var s=v.interceptorsByTag
if(!s){v.interceptorsByTag=a
return}copyProperties(a,s)}function setOrUpdateLeafTags(a){var s=v.leafTags
if(!s){v.leafTags=a
return}copyProperties(a,s)}function updateTypes(a){var s=v.types
var r=s.length
s.push.apply(s,a)
return r}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var s=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},r=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:s(0,0,null,["$0"],0),_instance_1u:s(0,1,null,["$1"],0),_instance_2u:s(0,2,null,["$2"],0),_instance_0i:s(1,0,null,["$0"],0),_instance_1i:s(1,1,null,["$1"],0),_instance_2i:s(1,2,null,["$2"],0),_static_0:r(0,null,["$0"],0),_static_1:r(1,null,["$1"],0),_static_2:r(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
iM(a,b){if(a<0||a>4294967295)throw A.h(A.av(a,0,4294967295,"length",null))
return J.iO(new Array(a),b)},
iN(a,b){if(a<0)throw A.h(A.bX("Length must be a non-negative integer: "+a))
return A.e(new Array(a),b.h("v<0>"))},
h4(a,b){if(a<0)throw A.h(A.bX("Length must be a non-negative integer: "+a))
return A.e(new Array(a),b.h("v<0>"))},
iO(a,b){var s=A.e(a,b.h("v<0>"))
s.$flags=1
return s},
iP(a,b){var s=t.c
return J.iw(s.a(a),s.a(b))},
h5(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
iQ(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.h5(r))break;++b}return b},
iR(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.h5(q))break}return b},
b5(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.br.prototype
return J.cd.prototype}if(typeof a=="string")return J.aG.prototype
if(a==null)return J.bs.prototype
if(typeof a=="boolean")return J.cc.prototype
if(Array.isArray(a))return J.v.prototype
if(typeof a=="function")return J.bt.prototype
if(typeof a=="object"){if(a instanceof A.y){return a}else{return J.bh.prototype}}if(!(a instanceof A.y))return J.aA.prototype
return a},
hY(a){if(a==null)return a
if(Array.isArray(a))return J.v.prototype
if(!(a instanceof A.y))return J.aA.prototype
return a},
hZ(a){if(typeof a=="string")return J.aG.prototype
if(a==null)return a
if(Array.isArray(a))return J.v.prototype
if(!(a instanceof A.y))return J.aA.prototype
return a},
kj(a){if(typeof a=="number")return J.be.prototype
if(typeof a=="string")return J.aG.prototype
if(a==null)return a
if(!(a instanceof A.y))return J.aA.prototype
return a},
kk(a){if(typeof a=="string")return J.aG.prototype
if(a==null)return a
if(!(a instanceof A.y))return J.aA.prototype
return a},
as(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.b5(a).F(a,b)},
fR(a,b){return J.kk(a).I(a,b)},
iw(a,b){return J.kj(a).B(a,b)},
fS(a,b){return J.hY(a).U(a,b)},
a2(a){return J.b5(a).gC(a)},
aE(a){return J.hY(a).gp(a)},
b9(a){return J.hZ(a).gq(a)},
ix(a){return J.b5(a).gZ(a)},
aN(a){return J.b5(a).i(a)},
c9:function c9(){},
cc:function cc(){},
bs:function bs(){},
bh:function bh(){},
aH:function aH(){},
dI:function dI(){},
aA:function aA(){},
bt:function bt(){},
v:function v(a){this.$ti=a},
cb:function cb(){},
dy:function dy(a){this.$ti=a},
aO:function aO(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
be:function be(){},
br:function br(){},
cd:function cd(){},
aG:function aG(){}},A={fs:function fs(){},
h8(a){return new A.cg("Field '"+a+"' has been assigned during initialization.")},
ax(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
eg(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
fI(a){var s,r
for(s=$.a6.length,r=0;r<s;++r)if(a===$.a6[r])return!0
return!1},
iV(a,b,c,d){if(t.O.b(a))return new A.aQ(a,b,c.h("@<0>").a5(d).h("aQ<1,2>"))
return new A.a3(a,b,c.h("@<0>").a5(d).h("a3<1,2>"))},
eh(a,b,c){A.dJ(b,"takeCount")
if(t.O.b(a))return new A.bq(a,b,c.h("bq<0>"))
return new A.b_(a,b,c.h("b_<0>"))},
ca(){return new A.bH("No element")},
cg:function cg(a){this.a=a},
e6:function e6(){},
A:function A(){},
w:function w(){},
aK:function aK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
aW:function aW(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
a3:function a3(a,b,c){this.a=a
this.b=b
this.$ti=c},
aQ:function aQ(a,b,c){this.a=a
this.b=b
this.$ti=c},
bz:function bz(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
u:function u(a,b,c){this.a=a
this.b=b
this.$ti=c},
o:function o(a,b,c){this.a=a
this.b=b
this.$ti=c},
b0:function b0(a,b,c){this.a=a
this.b=b
this.$ti=c},
b_:function b_(a,b,c){this.a=a
this.b=b
this.$ti=c},
bq:function bq(a,b,c){this.a=a
this.b=b
this.$ti=c},
bI:function bI(a,b,c){this.a=a
this.b=b
this.$ti=c},
ad:function ad(a,b){this.a=a
this.$ti=b},
bM:function bM(a,b){this.a=a
this.$ti=b},
bE:function bE(a,b){this.a=a
this.$ti=b},
iG(){throw A.h(A.hm("Cannot modify constant Set"))},
i7(a){var s=A.i6(a)
if(s!=null)return s
return"minified:"+a},
r(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.aN(a)
return s},
bB(a){var s,r=$.hb
if(r==null)r=$.hb=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
hc(a,b){var s,r=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(r==null)return null
if(3>=r.length)return A.a(r,3)
s=r[3]
if(s!=null)return parseInt(a,10)
if(r[2]!=null)return parseInt(a,16)
return null},
cm(a){var s,r,q,p
if(a instanceof A.y)return A.a5(A.cD(a),null)
s=J.b5(a)
if(s===B.T||s===B.U||t.ak.b(a)){r=B.R(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.a5(A.cD(a),null)},
hd(a){var s,r,q
if(a==null||typeof a=="number"||A.fF(a))return J.aN(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aF)return a.i(0)
if(a instanceof A.ap)return a.b0(!0)
s=$.iu()
for(r=0;r<1;++r){q=s[r].c6(a)
if(q!=null)return q}return"Instance of '"+A.cm(a)+"'"},
Q(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.c.aY(s,10)|55296)>>>0,s&1023|56320)}}throw A.h(A.av(a,0,1114111,null,null))},
he(a,b,c,d,e,f,g,h,i){var s,r,q,p=b-1
if(0<=a&&a<100){a+=400
p-=4800}s=B.c.a2(h,1000)
g+=B.c.T(h-s,1000)
r=i?Date.UTC(a,p,c,d,e,f,g):new Date(a,p,c,d,e,f,g).valueOf()
q=!0
if(!isNaN(r))if(!(r<-864e13))if(!(r>864e13))q=r===864e13&&s!==0
if(q)return null
return r},
a_(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
i(a){return a.c?A.a_(a).getUTCFullYear()+0:A.a_(a).getFullYear()+0},
l(a){return a.c?A.a_(a).getUTCMonth()+1:A.a_(a).getMonth()+1},
k(a){return a.c?A.a_(a).getUTCDate()+0:A.a_(a).getDate()+0},
V(a){return a.c?A.a_(a).getUTCHours()+0:A.a_(a).getHours()+0},
W(a){return a.c?A.a_(a).getUTCMinutes()+0:A.a_(a).getMinutes()+0},
iY(a){return a.c?A.a_(a).getUTCSeconds()+0:A.a_(a).getSeconds()+0},
iX(a){return a.c?A.a_(a).getUTCMilliseconds()+0:A.a_(a).getMilliseconds()+0},
ao(a){return B.c.a2((a.c?A.a_(a).getUTCDay()+0:A.a_(a).getDay()+0)+6,7)+1},
a(a,b){if(a==null)J.b9(a)
throw A.h(A.eF(a,b))},
eF(a,b){var s,r="index"
if(!A.hJ(b))return new A.at(!0,b,r,null)
s=J.b9(a)
if(b<0||b>=s)return A.fr(b,s,a,r)
return A.hf(b,r)},
k6(a){return new A.at(!0,a,null,null)},
h(a){return A.R(a,new Error())},
R(a,b){var s
if(a==null)a=new A.bJ()
b.dartException=a
s=A.kB
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
kB(){return J.aN(this.dartException)},
bW(a,b){throw A.R(a,b==null?new Error():b)},
fm(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.bW(A.jy(a,b,c),s)},
jy(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t.j.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.bK("'"+s+"': Cannot "+o+" "+l+k+n)},
t(a){throw A.h(A.ag(a))},
az(a){var s,r,q,p,o,n
a=A.i2(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.e([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.ek(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
el(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
hl(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
ft(a,b){var s=b==null,r=s?null:b.method
return new A.ce(a,r,s?null:b.receiver)},
i8(a){if(a==null)return new A.dH(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.b7(a,a.dartException)
return A.k5(a)},
b7(a,b){if(t.D.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
k5(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.c.aY(r,16)&8191)===10)switch(q){case 438:return A.b7(a,A.ft(A.r(s)+" (Error "+q+")",null))
case 445:case 5007:A.r(s)
return A.b7(a,new A.bA())}}if(a instanceof TypeError){p=$.ih()
o=$.ii()
n=$.ij()
m=$.ik()
l=$.io()
k=$.ip()
j=$.im()
$.il()
i=$.ir()
h=$.iq()
g=p.P(s)
if(g!=null)return A.b7(a,A.ft(A.D(s),g))
else{g=o.P(s)
if(g!=null){g.method="call"
return A.b7(a,A.ft(A.D(s),g))}else if(n.P(s)!=null||m.P(s)!=null||l.P(s)!=null||k.P(s)!=null||j.P(s)!=null||m.P(s)!=null||i.P(s)!=null||h.P(s)!=null){A.D(s)
return A.b7(a,new A.bA())}}return A.b7(a,new A.ct(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.bG()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.b7(a,new A.at(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.bG()
return a},
fJ(a){if(a==null)return J.a2(a)
if(typeof a=="object")return A.bB(a)
return J.a2(a)},
k9(a){if(typeof a=="number")return B.A.gC(a)
if(a instanceof A.cC)return A.bB(a)
if(a instanceof A.ap)return a.gC(a)
return A.fJ(a)},
kf(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.n(0,a[s],a[r])}return b},
kg(a,b){var s,r=a.length
for(s=0;s<r;++s)b.j(0,a[s])
return b},
jI(a,b,c,d,e,f){t.Z.a(a)
switch(A.aq(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.h(new A.en("Unsupported number of arguments for wrapped closure"))},
ka(a,b){var s=a.$identity
if(!!s)return s
s=A.kb(a,b)
a.$identity=s
return s},
kb(a,b){var s
switch(b){case 0:s=a.$0
break
case 1:s=a.$1
break
case 2:s=a.$2
break
case 3:s=a.$3
break
case 4:s=a.$4
break
default:s=null}if(s!=null)return s.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.jI)},
iF(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.cq().constructor.prototype):Object.create(new A.ba(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.fX(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.iB(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.fX(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
iB(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.h("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.iz)}throw A.h("Error in functionType of tearoff")},
iC(a,b,c,d){var s=A.fW
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
fX(a,b,c,d){if(c)return A.iE(a,b,d)
return A.iC(b.length,d,a,b)},
iD(a,b,c,d){var s=A.fW,r=A.iA
switch(b?-1:a){case 0:throw A.h(new A.co("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
iE(a,b,c){var s,r
if($.fU==null)$.fU=A.fT("interceptor")
if($.fV==null)$.fV=A.fT("receiver")
s=b.length
r=A.iD(s,c,a,b)
return r},
fH(a){return A.iF(a)},
iz(a,b){return A.bV(v.typeUniverse,A.cD(a.a),b)},
fW(a){return a.a},
iA(a){return a.b},
fT(a){var s,r,q,p=new A.ba("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.h(A.bX("Field name "+a+" not found."))},
i_(a){return v.getIsolateTag(a)},
je(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.a(b,s)
if(!J.as(r,b[s]))return!1}return!0},
kd(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
h6(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.h(A.bd("Illegal RegExp pattern ("+String(o)+")",a))},
kt(a,b,c){var s
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.bg){s=B.b.a4(a,c)
return b.b.test(s)}else return!J.fR(b,B.b.a4(a,c)).gN(0)},
hV(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
kw(a,b,c,d){var s=b.aO(a,d)
if(s==null)return a
return A.ky(a,s.b.index,s.gL(),c)},
i2(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
kv(a,b,c){var s,r=b.gaT()
r.lastIndex=0
s=a.replace(r,A.hV(c))
return s},
jV(a){var s=a.l(0,0)
s.toString
return s},
hQ(a){return a},
ku(a,b,c,d){var s,r,q,p,o,n,m
if(c==null)c=A.jU()
for(s=b.I(0,a),s=new A.a4(s.a,s.b,s.c),r=t.F,q=0,p="";s.k();){o=s.d
if(o==null)o=r.a(o)
n=o.b
m=n.index
p=p+A.r(A.hQ(B.b.u(a,q,m)))+A.r(c.$1(o))
q=m+n[0].length}s=p+A.r(A.hQ(B.b.a4(a,q)))
return s.charCodeAt(0)==0?s:s},
kx(a,b,c,d){return d===0?a.replace(b.b,A.hV(c)):A.kw(a,b,c,d)},
ky(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
J:function J(a,b){this.a=a
this.b=b},
H:function H(a){this.a=a},
bp:function bp(){},
ah:function ah(a,b,c){this.a=a
this.b=b
this.$ti=c},
bN:function bN(a,b){this.a=a
this.$ti=b},
aB:function aB(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bb:function bb(){},
a9:function a9(a,b,c){this.a=a
this.b=b
this.$ti=c},
aS:function aS(a,b){this.a=a
this.$ti=b},
bF:function bF(){},
ek:function ek(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bA:function bA(){},
ce:function ce(a,b,c){this.a=a
this.b=b
this.c=c},
ct:function ct(a){this.a=a},
dH:function dH(a){this.a=a},
aF:function aF(){},
c_:function c_(){},
c0:function c0(){},
cs:function cs(){},
cq:function cq(){},
ba:function ba(a,b){this.a=a
this.b=b},
co:function co(a){this.a=a},
au:function au(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dD:function dD(a,b){this.a=a
this.b=b
this.c=null},
aU:function aU(a,b){this.a=a
this.$ti=b},
bx:function bx(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
dE:function dE(a,b){this.a=a
this.$ti=b},
aV:function aV(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aT:function aT(a,b){this.a=a
this.$ti=b},
bw:function bw(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bu:function bu(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
ap:function ap(){},
bj:function bj(){},
bk:function bk(){},
bg:function bg(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
bO:function bO(a){this.b=a},
cu:function cu(a,b,c){this.a=a
this.b=b
this.c=c},
a4:function a4(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
cr:function cr(a,b){this.a=a
this.c=b},
cA:function cA(a,b,c){this.a=a
this.b=b
this.c=c},
cB:function cB(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
fy(a,b){var s=b.c
return s==null?b.c=A.bT(a,"h1",[b.x]):s},
hh(a){var s=a.w
if(s===6||s===7)return A.hh(a.x)
return s===11||s===12},
j_(a){return a.as},
ks(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
ar(a){return A.et(v.typeUniverse,a,!1)},
b3(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.b3(a1,s,a3,a4)
if(r===s)return a2
return A.hu(a1,r,!0)
case 7:s=a2.x
r=A.b3(a1,s,a3,a4)
if(r===s)return a2
return A.ht(a1,r,!0)
case 8:q=a2.y
p=A.bm(a1,q,a3,a4)
if(p===q)return a2
return A.bT(a1,a2.x,p)
case 9:o=a2.x
n=A.b3(a1,o,a3,a4)
m=a2.y
l=A.bm(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.fB(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.bm(a1,j,a3,a4)
if(i===j)return a2
return A.hv(a1,k,i)
case 11:h=a2.x
g=A.b3(a1,h,a3,a4)
f=a2.y
e=A.k1(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.hs(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.bm(a1,d,a3,a4)
o=a2.x
n=A.b3(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.fC(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.h(A.bZ("Attempted to substitute unexpected RTI kind "+a0))}},
bm(a,b,c,d){var s,r,q,p,o=b.length,n=A.eu(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.b3(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
k2(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.eu(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.b3(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
k1(a,b,c,d){var s,r=b.a,q=A.bm(a,r,c,d),p=b.b,o=A.bm(a,p,c,d),n=b.c,m=A.k2(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.cw()
s.a=q
s.b=o
s.c=m
return s},
e(a,b){a[v.arrayRti]=b
return a},
hT(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.km(s)
return a.$S()}return null},
kn(a,b){var s
if(A.hh(b))if(a instanceof A.aF){s=A.hT(a)
if(s!=null)return s}return A.cD(a)},
cD(a){if(a instanceof A.y)return A.z(a)
if(Array.isArray(a))return A.p(a)
return A.fE(J.b5(a))},
p(a){var s=a[v.arrayRti],r=t.o
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
z(a){var s=a.$ti
return s!=null?s:A.fE(a)},
fE(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.jG(a,s)},
jG(a,b){var s=a instanceof A.aF?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.jm(v.typeUniverse,s.name)
b.$ccache=r
return r},
km(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.et(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
kl(a){return A.b4(A.z(a))},
fG(a){var s
if(a instanceof A.ap)return A.ke(a.$r,a.ap())
s=a instanceof A.aF?A.hT(a):null
if(s!=null)return s
if(t.dm.b(a))return J.ix(a).a
if(Array.isArray(a))return A.p(a)
return A.cD(a)},
b4(a){var s=a.r
return s==null?a.r=new A.cC(a):s},
ke(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.a(q,0)
s=A.bV(v.typeUniverse,A.fG(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.hx(v.typeUniverse,s,A.fG(q[r]))}return A.bV(v.typeUniverse,s,a)},
kC(a){return A.b4(A.et(v.typeUniverse,a,!1))},
jF(a){var s=this
s.b=A.k0(s)
return s.b(a)},
k0(a){var s,r,q,p,o
if(a===t.K)return A.jO
if(A.b6(a))return A.jS
s=a.w
if(s===6)return A.jD
if(s===1)return A.hL
if(s===7)return A.jJ
r=A.k_(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.b6)){a.f="$i"+q
if(q==="S")return A.jM
if(a===t.m)return A.jL
return A.jR}}else if(s===10){p=A.kd(a.x,a.y)
o=p==null?A.hL:p
return o==null?A.fD(o):o}return A.jB},
k_(a){if(a.w===8){if(a===t.S)return A.hJ
if(a===t.i||a===t.H)return A.jN
if(a===t.N)return A.jQ
if(a===t.y)return A.fF}return null},
jE(a){var s=this,r=A.jA
if(A.b6(s))r=A.ju
else if(s===t.K)r=A.fD
else if(A.bo(s)){r=A.jC
if(s===t.h6)r=A.hB
else if(s===t.A)r=A.al
else if(s===t.fQ)r=A.jp
else if(s===t.cg)r=A.hD
else if(s===t.cD)r=A.jr
else if(s===t.an)r=A.jt}else if(s===t.S)r=A.aq
else if(s===t.N)r=A.D
else if(s===t.y)r=A.jo
else if(s===t.H)r=A.hC
else if(s===t.i)r=A.jq
else if(s===t.m)r=A.js
s.a=r
return s.a(a)},
jB(a){var s=this
if(a==null)return A.bo(s)
return A.ko(v.typeUniverse,A.kn(a,s),s)},
jD(a){if(a==null)return!0
return this.x.b(a)},
jR(a){var s,r=this
if(a==null)return A.bo(r)
s=r.f
if(a instanceof A.y)return!!a[s]
return!!J.b5(a)[s]},
jM(a){var s,r=this
if(a==null)return A.bo(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.y)return!!a[s]
return!!J.b5(a)[s]},
jL(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.y)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
hK(a){if(typeof a=="object"){if(a instanceof A.y)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
jA(a){var s=this
if(a==null){if(A.bo(s))return a}else if(s.b(a))return a
throw A.R(A.hF(a,s),new Error())},
jC(a){var s=this
if(a==null||s.b(a))return a
throw A.R(A.hF(a,s),new Error())},
hF(a,b){return new A.bR("TypeError: "+A.hn(a,A.a5(b,null)))},
hn(a,b){return A.c6(a)+": type '"+A.a5(A.fG(a),null)+"' is not a subtype of type '"+b+"'"},
ae(a,b){return new A.bR("TypeError: "+A.hn(a,b))},
jJ(a){var s=this
return s.x.b(a)||A.fy(v.typeUniverse,s).b(a)},
jO(a){return a!=null},
fD(a){if(a!=null)return a
throw A.R(A.ae(a,"Object"),new Error())},
jS(a){return!0},
ju(a){return a},
hL(a){return!1},
fF(a){return!0===a||!1===a},
jo(a){if(!0===a)return!0
if(!1===a)return!1
throw A.R(A.ae(a,"bool"),new Error())},
jp(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.R(A.ae(a,"bool?"),new Error())},
jq(a){if(typeof a=="number")return a
throw A.R(A.ae(a,"double"),new Error())},
jr(a){if(typeof a=="number")return a
if(a==null)return a
throw A.R(A.ae(a,"double?"),new Error())},
hJ(a){return typeof a=="number"&&Math.floor(a)===a},
aq(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.R(A.ae(a,"int"),new Error())},
hB(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.R(A.ae(a,"int?"),new Error())},
jN(a){return typeof a=="number"},
hC(a){if(typeof a=="number")return a
throw A.R(A.ae(a,"num"),new Error())},
hD(a){if(typeof a=="number")return a
if(a==null)return a
throw A.R(A.ae(a,"num?"),new Error())},
jQ(a){return typeof a=="string"},
D(a){if(typeof a=="string")return a
throw A.R(A.ae(a,"String"),new Error())},
al(a){if(typeof a=="string")return a
if(a==null)return a
throw A.R(A.ae(a,"String?"),new Error())},
js(a){if(A.hK(a))return a
throw A.R(A.ae(a,"JSObject"),new Error())},
jt(a){if(a==null)return a
if(A.hK(a))return a
throw A.R(A.ae(a,"JSObject?"),new Error())},
hO(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.a5(a[q],b)
return s},
jZ(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.hO(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.a5(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
hG(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.e([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.a.j(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.a(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.a5(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.a5(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.a5(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.a5(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.a5(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
a5(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.a5(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.a5(a.x,b)+">"
if(l===8){p=A.k4(a.x)
o=a.y
return o.length>0?p+("<"+A.hO(o,b)+">"):p}if(l===10)return A.jZ(a,b)
if(l===11)return A.hG(a,b,null)
if(l===12)return A.hG(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
k4(a){var s=A.i6(a)
if(s!=null)return s
return"minified:"+a},
jn(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
jm(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.et(a,b,!1)
else if(typeof m=="number"){s=m
r=A.bU(a,5,"#")
q=A.eu(s)
for(p=0;p<s;++p)q[p]=r
o=A.bT(a,b,q)
n[b]=o
return o}else return m},
jl(a,b){return A.hy(a.tR,b)},
jk(a,b){return A.hy(a.eT,b)},
et(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.hw(a,null,b,!1)
r.set(b,s)
return s},
bV(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.hw(a,b,c,!0)
q.set(c,r)
return r},
hx(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.fB(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
hw(a,b,c,d){return A.jc(A.j6(a,b,c,d))},
aM(a,b){b.a=A.jE
b.b=A.jF
return b},
bU(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.ak(null,null)
s.w=b
s.as=c
r=A.aM(a,s)
a.eC.set(c,r)
return r},
hu(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.ji(a,b,r,c)
a.eC.set(r,s)
return s},
ji(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.b6(b))if(!(b===t.a||b===t.T))if(s!==6)r=s===7&&A.bo(b.x)
if(r)return b
else if(s===1)return t.a}q=new A.ak(null,null)
q.w=6
q.x=b
q.as=c
return A.aM(a,q)},
ht(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.jg(a,b,r,c)
a.eC.set(r,s)
return s},
jg(a,b,c,d){var s,r
if(d){s=b.w
if(A.b6(b)||b===t.K)return b
else if(s===1)return A.bT(a,"h1",[b])
else if(b===t.a||b===t.T)return t.eH}r=new A.ak(null,null)
r.w=7
r.x=b
r.as=c
return A.aM(a,r)},
jj(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.ak(null,null)
s.w=13
s.x=b
s.as=q
r=A.aM(a,s)
a.eC.set(q,r)
return r},
bS(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
jf(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
bT(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.bS(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.ak(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.aM(a,r)
a.eC.set(p,q)
return q},
fB(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.bS(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.ak(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.aM(a,o)
a.eC.set(q,n)
return n},
hv(a,b,c){var s,r,q="+"+(b+"("+A.bS(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.ak(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.aM(a,s)
a.eC.set(q,r)
return r},
hs(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.bS(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.bS(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.jf(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.ak(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.aM(a,p)
a.eC.set(r,o)
return o},
fC(a,b,c,d){var s,r=b.as+("<"+A.bS(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.jh(a,b,c,r,d)
a.eC.set(r,s)
return s},
jh(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.eu(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.b3(a,b,r,0)
m=A.bm(a,c,r,0)
return A.fC(a,n,m,c!==m)}}l=new A.ak(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.aM(a,l)},
j6(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
jc(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.j8(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.hp(a,r,l,k,!1)
else if(q===46)r=A.hp(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.b2(a.u,a.e,k.pop()))
break
case 94:k.push(A.jj(a.u,k.pop()))
break
case 35:k.push(A.bU(a.u,5,"#"))
break
case 64:k.push(A.bU(a.u,2,"@"))
break
case 126:k.push(A.bU(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.ja(a,k)
break
case 38:A.j9(a,k)
break
case 63:p=a.u
k.push(A.hu(p,A.b2(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.ht(p,A.b2(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.j7(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.hq(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.jd(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-2)
break
case 43:n=l.indexOf("(",r)
k.push(l.substring(r,n))
k.push(-4)
k.push(a.p)
a.p=k.length
r=n+1
break
default:throw"Bad character "+q}}}m=k.pop()
return A.b2(a.u,a.e,m)},
j8(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
hp(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.jn(s,o.x)[p]
if(n==null)A.bW('No "'+p+'" in "'+A.j_(o)+'"')
d.push(A.bV(s,o,n))}else d.push(p)
return m},
ja(a,b){var s,r=a.u,q=A.ho(a,b),p=b.pop()
if(typeof p=="string")b.push(A.bT(r,p,q))
else{s=A.b2(r,a.e,p)
switch(s.w){case 11:b.push(A.fC(r,s,q,a.n))
break
default:b.push(A.fB(r,s,q))
break}}},
j7(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.ho(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.b2(p,a.e,o)
q=new A.cw()
q.a=s
q.b=n
q.c=m
b.push(A.hs(p,r,q))
return
case-4:b.push(A.hv(p,b.pop(),s))
return
default:throw A.h(A.bZ("Unexpected state under `()`: "+A.r(o)))}},
j9(a,b){var s=b.pop()
if(0===s){b.push(A.bU(a.u,1,"0&"))
return}if(1===s){b.push(A.bU(a.u,4,"1&"))
return}throw A.h(A.bZ("Unexpected extended operation "+A.r(s)))},
ho(a,b){var s=b.splice(a.p)
A.hq(a.u,a.e,s)
a.p=b.pop()
return s},
b2(a,b,c){if(typeof c=="string")return A.bT(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.jb(a,b,c)}else return c},
hq(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.b2(a,b,c[s])},
jd(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.b2(a,b,c[s])},
jb(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.h(A.bZ("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.h(A.bZ("Bad index "+c+" for "+b.i(0)))},
ko(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.O(a,b,null,c,null)
r.set(c,s)}return s},
O(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.b6(d))return!0
s=b.w
if(s===4)return!0
if(A.b6(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.O(a,c[b.x],c,d,e))return!0
q=d.w
p=t.a
if(b===p||b===t.T){if(q===7)return A.O(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.O(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.O(a,b.x,c,d,e))return!1
return A.O(a,A.fy(a,b),c,d,e)}if(s===6)return A.O(a,p,c,d,e)&&A.O(a,b.x,c,d,e)
if(q===7){if(A.O(a,b,c,d.x,e))return!0
return A.O(a,b,c,A.fy(a,d),e)}if(q===6)return A.O(a,b,c,p,e)||A.O(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.gT)return!0
if(q===12){if(b===t.W)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.O(a,j,c,i,e)||!A.O(a,i,e,j,c))return!1}return A.hI(a,b.x,c,d.x,e)}if(q===11){if(b===t.W)return!0
if(p)return!1
return A.hI(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.jK(a,b,c,d,e)}if(o&&q===10)return A.jP(a,b,c,d,e)
return!1},
hI(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.O(a3,a4.x,a5,a6.x,a7))return!1
s=a4.y
r=a6.y
q=s.a
p=r.a
o=q.length
n=p.length
if(o>n)return!1
m=n-o
l=s.b
k=r.b
j=l.length
i=k.length
if(o+j<n+i)return!1
for(h=0;h<o;++h){g=q[h]
if(!A.O(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.O(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.O(a3,k[h],a7,g,a5))return!1}f=s.c
e=r.c
d=f.length
c=e.length
for(b=0,a=0;a<c;a+=3){a0=e[a]
for(;;){if(b>=d)return!1
a1=f[b]
b+=3
if(a0<a1)return!1
a2=f[b-2]
if(a1<a0){if(a2)return!1
continue}g=e[a+1]
if(a2&&!g)return!1
g=f[b-1]
if(!A.O(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
jK(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.bV(a,b,r[o])
return A.hA(a,p,null,c,d.y,e)}return A.hA(a,b.y,null,c,d.y,e)},
hA(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.O(a,b[s],d,e[s],f))return!1
return!0},
jP(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.O(a,r[s],c,q[s],e))return!1
return!0},
bo(a){var s=a.w,r=!0
if(!(a===t.a||a===t.T))if(!A.b6(a))if(s!==6)r=s===7&&A.bo(a.x)
return r},
b6(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
hy(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
eu(a){return a>0?new Array(a):v.typeUniverse.sEA},
ak:function ak(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
cw:function cw(){this.c=this.b=this.a=null},
cC:function cC(a){this.a=a},
cv:function cv(){},
bR:function bR(a){this.a=a},
hr(a,b,c){return 0},
bQ:function bQ(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bl:function bl(a,b){this.a=a
this.$ti=b},
ch(a,b,c){return b.h("@<0>").a5(c).h("fu<1,2>").a(A.kf(a,new A.au(b.h("@<0>").a5(c).h("au<1,2>"))))},
bi(a,b){return new A.au(a.h("@<0>").a5(b).h("au<1,2>"))},
iU(a){return new A.aC(a.h("aC<0>"))},
by(a){return new A.aC(a.h("aC<0>"))},
dF(a,b){return b.h("h9<0>").a(A.kg(a,new A.aC(b.h("aC<0>"))))},
fA(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
ab(a,b){var s=a.gp(a)
if(s.k())return s.gm()
return null},
h2(a,b){var s,r=J.aE(a.a),q=new A.b0(r,a.b,a.$ti.h("b0<1>"))
if(!q.k())return null
do s=r.gm()
while(q.k())
return s},
aI(a){var s,r
if(A.fI(a))return"{...}"
s=new A.aZ("")
try{r={}
B.a.j($.a6,a)
s.a+="{"
r.a=!0
a.a0(0,new A.dG(r,s))
s.a+="}"}finally{if(0>=$.a6.length)return A.a($.a6,-1)
$.a6.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
aC:function aC(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
cz:function cz(a){this.a=a
this.b=null},
b1:function b1(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
U:function U(){},
dG:function dG(a,b){this.a=a
this.b=b},
aw:function aw(){},
bP:function bP(){},
jX(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.i8(r)
q=A.bd(String(s),null)
throw A.h(q)}q=A.ev(p)
return q},
ev(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.cx(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.ev(a[s])
return a},
h7(a,b,c){return new A.bv(a,b)},
jx(a){return a.R()},
j4(a,b){return new A.eo(a,[],A.kc())},
j5(a,b,c){var s,r=new A.aZ(""),q=A.j4(r,b)
q.ai(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
cx:function cx(a,b){this.a=a
this.b=b
this.c=null},
cy:function cy(a){this.a=a},
c1:function c1(){},
c3:function c3(){},
bv:function bv(a,b){this.a=a
this.b=b},
cf:function cf(a,b){this.a=a
this.b=b},
dz:function dz(){},
dB:function dB(a){this.b=a},
dA:function dA(a){this.a=a},
ep:function ep(){},
eq:function eq(a,b){this.a=a
this.b=b},
eo:function eo(a,b,c){this.c=a
this.a=b
this.b=c},
I(a){var s=A.hc(a,null)
if(s!=null)return s
throw A.h(A.bd(a,null))},
fv(a,b,c,d){var s,r=c?J.iN(a,d):J.iM(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
ci(a,b,c){var s,r,q=A.e([],c.h("v<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.t)(a),++r)B.a.j(q,c.a(a[r]))
if(b)return q
q.$flags=1
return q},
q(a,b){var s,r
if(Array.isArray(a))return A.e(a.slice(0),b.h("v<0>"))
s=A.e([],b.h("v<0>"))
for(r=J.aE(a);r.k();)B.a.j(s,r.gm())
return s},
ha(a,b){var s=A.ci(a,!1,b)
s.$flags=3
return s},
B(a,b,c){return new A.bg(a,A.h6(a,c,b,!1,!1,""))},
hj(a,b,c){var s=J.aE(b)
if(!s.k())return a
if(c.length===0){do a+=A.r(s.gm())
while(s.k())}else{a+=A.r(s.gm())
while(s.k())a=a+c+A.r(s.gm())}return a},
fZ(a,b){var s="microsecond"
if(b<0||b>999)throw A.h(A.av(b,0,999,s,null))
if(a<-864e13||a>864e13)throw A.h(A.av(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.h(A.iy(b,s,"Time including microseconds is outside valid range"))
return a},
iH(a,b,c,d,e,f,g,h,i){var s=A.he(a,b,c,d,e,f,g,h,i)
if(s==null)return null
return new A.F(A.fZ(s,h),h,i)},
j(a,b,c,d,e){var s=A.he(a,b,c,d,e,0,0,0,!0)
return new A.F(s==null?new A.cG(a,b,c,d,e,0,0,0).$0():s,0,!0)},
h_(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=$.ia().ad(a)
if(c!=null){s=new A.cH()
r=c.b
if(1>=r.length)return A.a(r,1)
q=r[1]
q.toString
p=A.I(q)
if(2>=r.length)return A.a(r,2)
q=r[2]
q.toString
o=A.I(q)
if(3>=r.length)return A.a(r,3)
q=r[3]
q.toString
n=A.I(q)
if(4>=r.length)return A.a(r,4)
m=s.$1(r[4])
if(5>=r.length)return A.a(r,5)
l=s.$1(r[5])
if(6>=r.length)return A.a(r,6)
k=s.$1(r[6])
if(7>=r.length)return A.a(r,7)
j=new A.cI().$1(r[7])
i=B.c.T(j,1000)
q=r.length
if(8>=q)return A.a(r,8)
h=r[8]!=null
if(h){if(9>=q)return A.a(r,9)
g=r[9]
if(g!=null){f=g==="-"?-1:1
if(10>=q)return A.a(r,10)
q=r[10]
q.toString
e=A.I(q)
if(11>=r.length)return A.a(r,11)
l-=f*(s.$1(r[11])+60*e)}}d=A.iH(p,o,n,m,l,k,i,j%1000,h)
if(d==null)throw A.h(A.bd("Time out of range",a))
return d}else throw A.h(A.bd("Invalid date format",a))},
iI(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
fY(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
c4(a){if(a>=10)return""+a
return"0"+a},
c5(a,b,c,d,e){return new A.aP(c+1000*d+6e7*e+36e8*b+864e8*a)},
c6(a){if(typeof a=="number"||A.fF(a)||a==null)return J.aN(a)
if(typeof a=="string")return JSON.stringify(a)
return A.hd(a)},
bZ(a){return new A.bY(a)},
bX(a){return new A.at(!1,null,null,a)},
iy(a,b,c){return new A.at(!0,a,b,c)},
hf(a,b){return new A.bC(null,null,!0,a,b,"Value not in range")},
av(a,b,c,d,e){return new A.bC(b,c,!0,a,d,"Invalid value")},
fw(a,b,c){if(0>a||a>c)throw A.h(A.av(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.h(A.av(b,a,c,"end",null))
return b}return c},
dJ(a,b){if(a<0)throw A.h(A.av(a,0,null,b,null))
return a},
fr(a,b,c,d){return new A.c8(b,!0,a,d,"Index out of range")},
hm(a){return new A.bK(a)},
hi(a){return new A.bH(a)},
ag(a){return new A.c2(a)},
bd(a,b){return new A.dx(a,b)},
iL(a,b,c){var s,r
if(A.fI(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.e([],t.s)
B.a.j($.a6,a)
try{A.jT(a,s)}finally{if(0>=$.a6.length)return A.a($.a6,-1)
$.a6.pop()}r=A.hj(b,t.hf.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
h3(a,b,c){var s,r
if(A.fI(a))return b+"..."+c
s=new A.aZ(b)
B.a.j($.a6,a)
try{r=s
r.a=A.hj(r.a,a,", ")}finally{if(0>=$.a6.length)return A.a($.a6,-1)
$.a6.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
jT(a,b){var s,r,q,p,o,n,m,l=a.gp(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.k())return
s=A.r(l.gm())
B.a.j(b,s)
k+=s.length+2;++j}if(!l.k()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gm();++j
if(!l.k()){if(j<=4){B.a.j(b,A.r(p))
return}r=A.r(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gm();++j
for(;l.k();p=o,o=n){n=l.gm();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.a.j(b,"...")
return}}q=A.r(p)
r=A.r(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.j(b,m)
B.a.j(b,q)
B.a.j(b,r)},
cj(a,b,c,d){var s
if(B.i===c){s=J.a2(a)
b=J.a2(b)
return A.eg(A.ax(A.ax($.cF(),s),b))}if(B.i===d){s=J.a2(a)
b=J.a2(b)
c=J.a2(c)
return A.eg(A.ax(A.ax(A.ax($.cF(),s),b),c))}s=J.a2(a)
b=J.a2(b)
c=J.a2(c)
d=J.a2(d)
d=A.eg(A.ax(A.ax(A.ax(A.ax($.cF(),s),b),c),d))
return d},
iW(a){var s,r,q=$.cF()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.t)(a),++r)q=A.ax(q,J.a2(a[r]))
return A.eg(q)},
jw(a,b){return 65536+((a&1023)<<10)+(b&1023)},
cG:function cG(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
F:function F(a,b,c){this.a=a
this.b=b
this.c=c},
cH:function cH(){},
cI:function cI(){},
aP:function aP(a){this.a=a},
em:function em(){},
E:function E(){},
bY:function bY(a){this.a=a},
bJ:function bJ(){},
at:function at(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bC:function bC(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
c8:function c8(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
bK:function bK(a){this.a=a},
bH:function bH(a){this.a=a},
c2:function c2(a){this.a=a},
ck:function ck(){},
bG:function bG(){},
en:function en(a){this.a=a},
dx:function dx(a,b){this.a=a
this.b=b},
c:function c(){},
aj:function aj(a,b,c){this.a=a
this.b=b
this.$ti=c},
aX:function aX(){},
y:function y(){},
cn:function cn(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
aZ:function aZ(a){this.a=a},
hz(){var s=t.n
return new A.N(A.e([],s),A.e([],s),A.e([],t.d))},
P(a){return A.B("(?<![a-z0-9#])(?:"+a+")(?![a-z0-9#])",!0,!1)},
h0(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=A.e([],t.d)
for(s=$.ig(),r=t.F,q=0;q<19;++q){p=s[q].a
o=p[0]
n=p[1]
m=p[2]
l=p[3]
k=p[4]
for(p=o.I(0,a),p=new A.a4(p.a,p.b,p.c);p.k();){j=p.d
if(j==null)j=r.a(j)
if(B.a.v(g,new A.dd(j)))continue
i=j.b
h=i.index
B.a.j(g,new A.K(h,h+i[0].length,n,m,l,k))}}for(s=$.ib().I(0,a),s=new A.a4(s.a,s.b,s.c);s.k();){j=s.d
if(j==null)j=r.a(j)
if(B.a.v(g,new A.de(j)))continue
p=j.b
i=p.index
B.a.j(g,new A.K(i,i+p[0].length,B.d,!1,!1,null))}B.a.H(g,new A.df())
return g},
bc(a){var s,r,q,p,o,n,m,l,k,j
if(a.length===0)return null
for(s=A.p(a),r=s.h("f(1)"),s=s.h("o<1>"),q=s.h("c.E"),p=0;p<5;++p){o=B.Z[p]
n={}
m=A.q(new A.o(a,r.a(new A.d2(o)),s),q)
n.a=m
if(m.length===0)continue
q=A.p(m)
l=q.h("o<1>")
k=A.q(new A.o(m,q.h("f(1)").a(new A.d3()),l),l.h("c.E"))
if(k.length!==0){n.a=k
q=k}else q=m
if(o===B.d){j=A.ab(new A.o(a,r.a(new A.d4()),s),t.Q)
if(j!=null&&j.a<B.a.gA(q).a)return j}return B.a.a_(q,new A.d5(),new A.d6(n))}return null},
iK(a,b){return a==null||b==null||A.aI(a.R())===A.aI(b.R())},
iJ(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null
for(s=A.p(a0),r=s.c,s=s.h("aK<1>"),q=s.h("m?(w.E)"),p=s.h("u<w.E,m?>"),o=t.x,n=t.h,m=t.b9,l=t.bn,k=t.aV,j=t.Q,i=t.E,h=0;h<a0.length;++h){g=a0[h]
if(g.f==null){f=h>0?a0[h-1].f:a
g.f=f
if(f==null){f=h+1
e=new A.aK(a0,f,a,s)
e.aj(a0,f,a,r)
g.sc7(A.ab(new A.ad(new A.u(e,q.a(new A.d_()),p),o),n))}}f=g.c
if(A.bc(f)==null&&g.d!=null){e=A.e([],i)
if(h>0){d=h-1
if(!(d<a0.length))return A.a(a0,d)
e.push(a0[d])}d=h+1
c=new A.aK(a0,d,a,s)
c.aj(a0,d,a,r)
B.a.D(e,c)
b=A.ab(new A.ad(new A.u(e,m.a(new A.d0()),l),k),j)
if(b!=null)B.a.j(f,new A.K(-1,-1,b.c,b.d,!1,b.f))}}},
aY:function aY(a){this.a=a},
K:function K(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
T:function T(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
aD:function aD(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
N:function N(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.r=_.f=_.e=_.d=null},
es:function es(a,b,c){this.a=a
this.b=b
this.c=c},
c7:function c7(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=$
_.e=c},
dw:function dw(){},
d8:function d8(a,b,c){this.a=a
this.b=b
this.c=c},
d7:function d7(a){this.a=a},
d1:function d1(){},
dd:function dd(a){this.a=a},
de:function de(a){this.a=a},
df:function df(){},
d2:function d2(a){this.a=a},
d3:function d3(){},
d4:function d4(){},
d5:function d5(){},
d6:function d6(a){this.a=a},
d9:function d9(a){this.a=a},
ds:function ds(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dt:function dt(a){this.a=a},
du:function du(a){this.a=a},
dv:function dv(a){this.a=a},
dg:function dg(a){this.a=a},
dh:function dh(){},
di:function di(a){this.a=a},
dj:function dj(a){this.a=a},
dk:function dk(a,b){this.a=a
this.b=b},
dl:function dl(a,b){this.a=a
this.b=b},
dm:function dm(a,b){this.a=a
this.b=b},
dn:function dn(a,b){this.a=a
this.b=b},
dp:function dp(a){this.a=a},
dq:function dq(a){this.a=a},
dr:function dr(a){this.a=a},
cL:function cL(a){this.a=a},
cM:function cM(a){this.a=a},
cN:function cN(a,b){this.a=a
this.b=b},
cO:function cO(){},
cP:function cP(){},
cJ:function cJ(a){this.a=a},
cK:function cK(a){this.a=a},
cQ:function cQ(){},
cR:function cR(a){this.a=a},
cS:function cS(){},
cT:function cT(a){this.a=a},
cU:function cU(a,b){this.a=a
this.b=b},
cW:function cW(){},
cZ:function cZ(a,b){this.a=a
this.b=b},
cX:function cX(a,b){this.a=a
this.b=b},
cY:function cY(){},
d_:function d_(){},
d0:function d0(){},
cV:function cV(a,b){this.a=a
this.b=b},
da:function da(){},
db:function db(){},
dc:function dc(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
kr(a){var s
A:{if(B.d===a){s="Test"
break A}if(B.j===a){s="Projekt"
break A}if(B.h===a||B.u===a||B.q===a){s="\xdakol"
break A}s=null}return s},
kp(a){var s
switch(a.a){case 0:s="Test"
break
case 1:s="\xdakol"
break
case 2:s="Odevzd\xe1n\xed"
break
case 3:s="Projekt"
break
case 4:s="Jin\xe9"
break
default:s=null}return s},
am:function am(a,b){this.a=a
this.b=b},
a1:function a1(a,b,c){this.c=a
this.a=b
this.b=c},
m:function m(a,b,c,d,e,f,g,h,i,j){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j},
aJ:function aJ(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
a7(a,b){return A.j(A.i(a),A.l(a),A.k(a)+b,A.V(a),A.W(a))},
i0(a){return B.b.M(B.c.i(A.i(a)),4,"0")+"-"+B.b.M(B.c.i(A.l(a)),2,"0")+"-"+B.b.M(B.c.i(A.k(a)),2,"0")},
i4(a){var s,r,q,p=new A.fn(a),o=!a.ag(p.$2(3,2))&&a.ag(p.$2(10,3))
p=A.i0(a)
s=B.b.M(B.c.i(A.V(a)),2,"0")
r=B.b.M(B.c.i(A.W(a)),2,"0")
q=o?2:1
return p+"T"+s+":"+r+":00+0"+q+":00"},
fl(a){return A.j(A.i(a),A.l(a),A.k(a),0,0).V(0-A.c5(A.ao(a)-1,0,0,0,0).a)},
bn(a){var s=A.ao(a)-1
if(!(s>=0&&s<7))return A.a(B.B,s)
return B.B[s]+" "+A.k(a)+". "+A.l(a)+". "+A.i(a)},
i1(a){var s,r,q,p,o=a==null?null:A.B("^(\\d{1,2}):(\\d{2})$",!0,!1).ad(B.b.E(a))
if(o==null)return null
s=o.b
if(1>=s.length)return A.a(s,1)
r=s[1]
r.toString
q=A.I(r)
if(2>=s.length)return A.a(s,2)
s=s[2]
s.toString
p=A.I(s)
return q>23||p>59?null:new A.J(q,p)},
fn:function fn(a){this.a=a},
hk(a,b){var s
t.U.a(a)
A.al(b)
s=a.b
return new A.n(A.j(A.i(s),A.l(s),A.k(s),0,0),s,a.c,a,b)},
iZ(a,b){var s,r=t._
r.a(a)
r.a(b)
r=a.b
if(r==null)r=a.a
s=b.b
return r.B(0,s==null?b.a:s)},
hg(a,b){var s,r,q,p,o,n,m,l=a.f,k=a.r
if(l==null)return null
if(k==null){if(l<1||l>31)return null
for(s=b.a,r=b.b,q=0;q<12;++q){p=A.j(A.i(b),A.l(b)+q,l,0,0)
if(A.k(p)===l){o=p.a
if(o>=s)o=o===s&&p.b<r
else o=!0
o=!o}else o=!1
if(o)return p}return null}s=new A.dS(k,l)
n=a.w
if(n!=null)return s.$1(n<100?n+2000:n)
m=s.$1(A.i(b))
if(m!=null&&!m.ag(b))return m
return s.$1(A.i(b)+1)},
n:function n(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
bD:function bD(a,b){this.a=a
this.b=b},
x:function x(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
dK:function dK(a){this.a=a},
dR:function dR(){},
dT:function dT(a){this.a=a},
dV:function dV(a){this.a=a},
dW:function dW(){},
dP:function dP(a){this.a=a},
dQ:function dQ(a){this.a=a},
dU:function dU(){},
dS:function dS(a,b){this.a=a
this.b=b},
dL:function dL(a){this.a=a},
dM:function dM(){},
dN:function dN(a){this.a=a},
dO:function dO(a){this.a=a},
iT(a){var s,r,q,p=new A.dC(),o=A.al(a.l(0,"den")),n=B.a.ae(B.v,o==null?"":o),m=n<0?null:n+1
if(m==null)throw A.h(A.bd("Neplatn\xfd den: "+A.r(a.l(0,"den")),null))
o=p.$1(A.D(a.l(0,"od")))
s=p.$1(A.D(a.l(0,"do")))
r=A.D(a.l(0,"predmet"))
A.al(a.l(0,"ucebna"))
A.al(a.l(0,"ucitel"))
switch(a.l(0,"tyden")){case"lichy":q=B.av
break
case"sudy":q=B.aw
break
default:q=B.M
break}return new A.ai(m,o,s,r.toUpperCase(),q)},
iS(a,b,c){return new A.L(a,b,c)},
j3(a){var s,r,q,p,o,n
A.al(a.l(0,"zkratka"))
s=A.D(a.l(0,"jmeno"))
r=t.g
q=r.a(a.l(0,"predmety"))
if(q==null)q=B.m
p=t.N
q=A.ci(q,!0,p)
o=A.p(q)
n=o.h("u<1,b>")
q=A.q(new A.u(q,o.h("b(1)").a(new A.ei()),n),n.h("w.E"))
r=r.a(a.l(0,"tvary"))
return new A.Y(s,q,A.ci(r==null?B.m:r,!0,p))},
fz(a){var s=A.h_(a)
return A.j(A.i(s),A.l(s),A.k(s),0,0)},
j0(a){var s,r,q=t.P.a(B.p.aA(a,null)),p=A.fz(A.D(q.l(0,"konec_skolniho_roku"))),o=t.j.a(q.l(0,"hodiny")),n=A.p(o),m=n.h("u<1,ai>")
o=A.q(new A.u(o,n.h("ai(1)").a(new A.dX()),m),m.h("w.E"))
n=t.g
m=n.a(q.l(0,"volno"))
if(m==null)m=B.m
s=A.p(m)
r=s.h("u<1,aa>")
m=A.q(new A.u(m,s.h("aa(1)").a(new A.dY()),r),r.h("w.E"))
n=n.a(q.l(0,"ucitele"))
if(n==null)n=B.m
s=A.p(n)
r=s.h("u<1,Y>")
n=A.q(new A.u(n,s.h("Y(1)").a(new A.dZ()),r),r.h("w.E"))
return new A.cp(p,o,m,n)},
bL:function bL(a,b){this.a=a
this.b=b},
ai:function ai(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.r=e},
dC:function dC(){},
L:function L(a,b,c){this.a=a
this.b=b
this.c=c},
Y:function Y(a,b,c){this.b=a
this.c=b
this.d=c},
ei:function ei(){},
ej:function ej(a){this.a=a},
aa:function aa(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cp:function cp(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dX:function dX(){},
dY:function dY(){},
dZ:function dZ(){},
e3:function e3(){},
e4:function e4(){},
e5:function e5(a){this.a=a},
e0:function e0(){},
e_:function e_(a){this.a=a},
e1:function e1(){},
e2:function e2(a){this.a=a},
j2(a){var s=t.j.a(t.P.a(B.p.aA(a,null)).l(0,"predmety")),r=A.p(s),q=r.h("u<1,aL>")
s=A.q(new A.u(s,r.h("aL(1)").a(new A.e8()),q),q.h("w.E"))
return new A.e7(s)},
aL:function aL(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
ef:function ef(a){this.a=a},
X:function X(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
e7:function e7(a){this.a=a
this.b=$},
e8:function e8(){},
ec:function ec(a){this.a=a},
ed:function ed(a){this.a=a},
ea:function ea(a){this.a=a},
eb:function eb(){},
ee:function ee(){},
e9:function e9(){},
Z(a){var s,r
A.D(a)
s=$.hN.l(0,a)
if(s!=null)return s
r=A.jW(a)
if($.fo)$.hN.n(0,a,r)
return r},
jW(a){var s,r,q,p,o
for(s=new A.cn(a),r="";s.k();r=o){q=A.Q(s.d)
p=q.toLowerCase()
o=B.a9.l(0,p)
if(o==null)o=p.length===q.length?p:q
o=r+o}return r.charCodeAt(0)==0?r:r},
b8(a){var s,r=$.hR.l(0,a)
if(r!=null)return r
s=A.k3(a)
if($.fo)$.hR.n(0,a,A.ha(s,t.q))
return s},
k3(a){var s=$.iv().I(0,a),r=A.z(s)
r=A.iV(s,r.h("a0(c.E)").a(new A.ey()),r.h("c.E"),t.q)
s=A.q(r,A.z(r).h("c.E"))
return s},
k8(a,b){var s,r=a.length,q=b.length,p=r<q?r:q,o=0
for(;;){if(o<p){if(!(o<r))return A.a(a,o)
if(!(o<q))return A.a(b,o)
s=a.charCodeAt(o)===b.charCodeAt(o)}else s=!1
if(!s)break;++o}return o},
fM(a,b,c){var s,r,q
if(a===b)return!0
s=a.length
r=b.length
if(s>r+c)return!1
if(r<4)return!1
if(r===4)return s<=6&&B.b.G(a,b)
q=r-2
q=q>5?q:5
return A.k8(a,b)>=q},
a0:function a0(a,b,c){this.a=a
this.b=b
this.c=c},
ey:function ey(){},
ex(a){var s=A.hc(a,null)
if(s==null)s=B.D.l(0,a)
return s==null?1:s},
hM(a){var s,r,q
for(s=B.E.gO(),s=s.gp(s),r="";s.k();){q=s.gm()
if(B.b.G(a,q)&&q.length>r.length)r=q}s=B.E.l(0,r)
s.toString
return s},
hH(a){if(B.b.G(a,"vanoc")||B.b.G(a,"nov"))return"vanocni"
if(B.b.G(a,"jarn"))return"jarni"
if(B.b.G(a,"pololet"))return"pololetni"
if(B.b.G(a,"velikonoc"))return"velikonocni"
if(B.b.G(a,"podzim"))return"podzimni"
if(B.b.G(a,"letn")||B.b.G(a,"hlavn"))return"letni"
return"nejblizsi"},
hW(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=A.e([],t.u),c=new A.ff(d),b=new A.eG(a1,c,d),a=new A.fe(),a0=new A.fi()
b.$2("(?:(?:nejpozdeji|hned|uz|az|asi|tak|behem|termin)\\s+)*(?:(?:v|ve|na|do|od|ode|o|k|ke|pro|pres|dne)\\s+)?(\\d{4})-(\\d{1,2})-(\\d{1,2})\\b",new A.eJ(a))
b.$3$page("(?:(?:nejpozdeji|hned|uz|az|asi|tak|behem|termin)\\s+)*(?:(?:v|ve|na|do|od|ode|o|k|ke|pro|pres|dne)\\s+)?(\\d{1,2})\\.\\s?(\\d{1,2})\\.(?:\\s?(\\d{4}|\\d{2})(?![\\d.:/]))?",new A.eK(a,a0),!0)
b.$3$page("(?:(?:nejpozdeji|hned|uz|az|asi|tak|behem|termin)\\s+)*(?:(?:v|ve|na|do|od|ode|o|k|ke|pro|pres|dne)\\s+)?(\\d{1,2})/(\\d{1,2})(?:/(\\d{4}|\\d{2}))?(?![\\d/])",new A.eL(a,a0),!0)
b.$2("(?:(?:nejpozdeji|hned|uz|az|asi|tak|behem|termin)\\s+)*(?:(?:v|ve|na|do|od|ode|o|k|ke|pro|pres|dne)\\s+)?(\\d{1,2})\\.?\\s*(led(?:en|na)|unora?|brez(?:en|na)|dub(?:en|na)|kvet(?:en|na)|cervence?|cerve?na?|srp(?:en|na)|zari|rij(?:en|na)|listopadu?|prosin(?:ec|ce))\\b(?:\\s+(\\d{4}))?",new A.eW(a,a0))
b.$2("(?:(?:nejpozdeji|hned|uz|az|asi|tak|behem|termin)\\s+)*(?:(?:v|ve|na|do|od|ode|o|k|ke|pro|pres|dne)\\s+)?(?:(dvacateho|tricateho)\\s+)?("+B.w.gO().Y(0,"|")+")\\s+(led(?:en|na)|unora?|brez(?:en|na)|dub(?:en|na)|kvet(?:en|na)|cervence?|cerve?na?|srp(?:en|na)|zari|rij(?:en|na)|listopadu?|prosin(?:ec|ce))\\b",new A.f6(a))
s=new A.eH(a1,c,d)
s.$2("(?:(?:v|ve|od|do|na|k|ke)\\s+)?(\\d{1,2}):(\\d{2})(?![\\d.:])(?:\\s+(?:rano|dopoledne|odpoledne|vecer))?",new A.f8())
s.$2("(?:v|ve|od)\\s+(\\d{1,2})\\.(\\d{2})(?![\\d.:])(?:\\s+(?:rano|dopoledne|odpoledne|vecer))?",new A.f9())
s.$2("(?:v|ve|od)\\s+(\\d{1,2})(?:\\s*(hod\\w*|h)\\b)?(?![.:/\\d])(\\s+(?:rano|dopoledne|odpoledne|vecer))?",new A.fa(a1,a2))
b.$3$page("(?:(?:nejpozdeji|hned|uz|az|asi|tak|behem|termin)\\s+)*(?:(?:v|ve|na|do|od|ode|o|k|ke|pro|pres|dne)\\s+)?(\\d{1,2})\\.(\\d{1,2})(?![\\d.:/])",new A.fb(a),!0)
b.$2("(?:v\\s+)?(?:posledni\\s+hodin\\w*\\s+)?(?:(?:tesne|jeste|do|hned)\\s+)?pred\\s+(vanoc\\w*(?:\\s+prazdnin\\w*)?|novem\\s+roce|novym\\s+rokem|novy\\s+rok|(?:jarn|podzimn|letn|hlavn|pololetn|velikonocn)\\w*(?:\\s+prazdnin\\w*)?|pololet\\w*|velikonoc\\w*|podzim\\w*|prazdnin\\w*|svatk\\w*|svatc\\w*|volnu|volnem)",new A.fc())
b.$2("(?:(prvni|druh\\w+|treti)\\s+hodin\\w*\\s+)?(?:(?:hned|az)\\s+)?po\\s+(vanoc\\w*(?:\\s+prazdnin\\w*)?|novem\\s+roce|novym\\s+rokem|novy\\s+rok|(?:jarn|podzimn|letn|hlavn|pololetn|velikonocn)\\w*(?:\\s+prazdnin\\w*)?|pololet\\w*|velikonoc\\w*|podzim\\w*|prazdnin\\w*|svatk\\w*|svatc\\w*|volnu|volnem)",new A.fd())
b.$2("(?:(?:nejpozdeji|hned|uz|az|asi|tak|behem|termin)\\s+)*(?:(?:v|ve|na|do|od|ode|o|k|ke|pro|pres|dne)\\s+)?(?:prespristi)\\s+hodin\\w*",new A.eM())
b.$2("za\\s+"+$.fO()+"\\s+hodin\\w*",new A.eN())
b.$2("(?:(?:nejpozdeji|hned|uz|az|asi|tak|behem|termin)\\s+)*(?:(?:v|ve|na|do|od|ode|o|k|ke|pro|pres|dne)\\s+)?(?:dalsi|pristi)\\s+hodin\\w*|na\\s+hodinu\\b|(?:na\\s+)?priste\\b(?:\\s+na\\s+hodinu\\b)?",new A.eO())
b.$2("(?:(?:nejpozdeji|hned|uz|az|asi|tak|behem|termin)\\s+)*(?:(?:v|ve|na|do|od|ode|o|k|ke|pro|pres|dne)\\s+)?(?:pozitr\\w*|pozejtr\\w*)(?:\\s+(?:rano|dopoledne|odpoledne|vecer))?",new A.eP())
b.$2("(?:(?:nejpozdeji|hned|uz|az|asi|tak|behem|termin)\\s+)*(?:(?:v|ve|na|do|od|ode|o|k|ke|pro|pres|dne)\\s+)?(?:zitr\\w*|zejtr\\w*)(?:\\s+(?:rano|dopoledne|odpoledne|vecer))?",new A.eQ())
b.$2("(?:(?:nejpozdeji|hned|uz|az|asi|tak|behem|termin)\\s+)*(?:(?:v|ve|na|do|od|ode|o|k|ke|pro|pres|dne)\\s+)?(?:dnes|dneska|dnesni\\w*|dnesk\\w*)\\b(?:\\s+(?:rano|dopoledne|odpoledne|vecer))?",new A.eR())
r=new A.fh()
b.$2("(?:(?:nejpozdeji|hned|uz|az|asi|tak|behem|termin)\\s+)*(?:(?:v|ve|na|do|od|ode|o|k|ke|pro|pres|dne)\\s+)?(?:(pristi\\w*|dalsi\\w*|tent\\w*|tuto|tuhle|toto|tohle|tuhl\\w*|teto|nejblizsi\\w*)\\s+)?(pondel(?:i|ka|ku|kem|ek|ni|nim)|uter(?:y|ek|ka|ku|ni|nim|ym)|stred(?:a|u|y|e|ou|ecni|ecnim)|ctvrt(?:ek|ka|ku|kem|ecni|ecnim)|pat(?:ek|ku|kem|ecni|ecnim)|sobot(?:a|u|y|e|ou|ni)|nedel(?:e|i|ni))\\b(\\s+za\\s+tyden)?(?:\\s+(?:rano|dopoledne|odpoledne|vecer))?",new A.eS(r))
b.$2("(?:nejpozdeji\\s+|uz\\s+|az\\s+)?(?:v|ve|na|do|pristi)\\s+(po|ut|st|ct|pa|so|ne)\\b(?!\\s+(?:vanoc|prazdn|jarn|obed))\\.?",new A.eT(r))
for(q=["^\\s*(ut|st|ct|pa)\\b\\.?","\\b(ut|ct|pa)\\s*$"],p=q.length,o=0;o<p;++o){n=A.B(q[o],!0,!0).ad(a1)
if(n!=null){m=n.b
l=m.index
m=c.$2(l,l+m[0].length)}else m=!1
if(m){m=n.b
l=m.index
k=m[0].length
if(1>=m.length)return A.a(m,1)
m=m[1]
m.toString
B.a.j(d,new A.M(l,l+k,r.$1(m),null))}}b.$2("(?:do|pred)\\s+(?:konce?\\s+tydne|vikend\\w*)|(?:na\\s+)?kon\\w+\\s+tydne",new A.eU())
b.$2("po\\s+vikendu",new A.eV())
b.$2("(?:o|pres|na)\\s+vikend\\w*",new A.eX())
q=$.fO()
p="za\\s+"+q
b.$2(p+"\\s+(?:dni|dny|den|dnu)\\b",new A.eY())
b.$2("do\\s+"+q+"\\s+(?:dni|dnu)\\b",new A.eZ())
b.$2(p+"\\s+tyd\\w*",new A.f_())
b.$2("(?:(?:nejpozdeji|hned|uz|az|asi|tak|behem|termin)\\s+)*(?:(?:v|ve|na|do|od|ode|o|k|ke|pro|pres|dne)\\s+)?(?:prespristi\\w*)\\s+tyd\\w*",new A.f0())
b.$2("za\\s+mesic",new A.f1())
b.$2("za\\s+tyden|do\\s+tydne|(?:(?:nejpozdeji|hned|uz|az|asi|tak|behem|termin)\\s+)*(?:(?:v|ve|na|do|od|ode|o|k|ke|pro|pres|dne)\\s+)?(?:pristi\\w*|dalsi\\w*)\\s+tyd\\w*",new A.f2())
b.$2("(?:jeste\\s+)?(?:(?:nejpozdeji|hned|uz|az|asi|tak|behem|termin)\\s+)*(?:(?:v|ve|na|do|od|ode|o|k|ke|pro|pres|dne)\\s+)?(?:tent\\w*|tohoto|tomto|tomhle|tohohle)\\s+tyd\\w*",new A.f3())
for(q=A.B("(?<![a-z0-9#.])(?:((?:nejpozdeji\\s+|az\\s+)?(?:na|do|od|dne))\\s+)?(\\d{1,2})(?:\\.(?:teho)?|\\s?teho)(?![\\d.:])",!0,!1).I(0,a1),q=new A.a4(q.a,q.b,q.c),p=a1.length,m=t.F;q.k();){n=q.d
l=(n==null?m.a(n):n).b
k=l.index
j=k+l[0].length
if(!c.$2(k,j))continue
i=$.fP()
h=B.b.u(a1,0,k)
if(i.b.test(h))continue
if(2>=l.length)return A.a(l,2)
l=l[2]
l.toString
g=a.$2(A.I(l),null)
if(g==null)continue
f=j
for(;;){if(f<p){if(!(f>=0))return A.a(a1,f)
l=a1[f]===" "}else l=!1
if(!l)break;++f}if(f<p){l=A.B("[a-z0-9]",!0,!1)
if(!(f>=0&&f<p))return A.a(a1,f)
i=a1[f]
e=!l.b.test(i)}else e=!0
if(e||a2.$1(f))B.a.j(d,new A.M(k,j,g,null))}b.$3$vague("(?:nekdy\\s+)?(?:zacatkem|koncem|pulkou|v\\s+pulce|na\\s+zacatku|na\\s+konci|v|ve|behem)\\s+(?:ledn[ua]|unor[ua]|brezn[ua]|dubn[ua]|kvetn[ua]|cervn[ua]|cervenc[ie]|zari|rijn[ua]|listopadu|prosinc[ie])\\b",new A.f4(),!0)
b.$3$vague("(?:nekdy|brzy|brzo|casem)\\b",new A.f5(),!0)
B.a.H(d,new A.f7())
return d},
k7(a){var s,r,q,p,o,n,m=null,l=a.$ti,k=t.x,j=A.q(new A.ad(new A.a3(a,l.h("m?(1)").a(new A.ez()),l.h("a3<1,m?>")),k),k.h("c.E")),i=A.ab(new A.ad(new A.a3(a,l.h("b?(1)").a(new A.eA()),l.h("a3<1,b?>")),t.eJ),t.N)
if(j.length===0)return B.an
l=new A.eE(i)
k=A.p(j)
s=k.h("f(1)")
k=k.h("o<1>")
r=k.h("c.E")
q=A.q(new A.o(j,s.a(new A.eB()),k),r)
if(q.length!==0)return new A.J(l.$1(B.a.gA(q)),q.length>1)
p=A.q(new A.o(j,s.a(new A.eC()),k),r)
o=A.q(new A.o(j,s.a(new A.eD()),k),r)
if(p.length!==0){n=B.a.gA(p)
if(o.length!==0){k=n.e
k=(k==null?0:k)===0}else k=!1
if(k){k=B.a.gA(o).b
if(k==null)k=0
n=new A.m(B.l,m,m,n.d,k,m,m,m,m,m)}k=j.length
s=p.length
r=o.length
l=l.$1(n)
return new A.J(l,p.length>1||k-s-r>0)}return new A.J(l.$1(B.a.gA(j)),j.length>1)},
M:function M(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ff:function ff(a){this.a=a},
fg:function fg(a,b){this.a=a
this.b=b},
eG:function eG(a,b,c){this.a=a
this.b=b
this.c=c},
fe:function fe(){},
fi:function fi(){},
eJ:function eJ(a){this.a=a},
eK:function eK(a,b){this.a=a
this.b=b},
eL:function eL(a,b){this.a=a
this.b=b},
eW:function eW(a,b){this.a=a
this.b=b},
f6:function f6(a){this.a=a},
eH:function eH(a,b,c){this.a=a
this.b=b
this.c=c},
eI:function eI(){},
f8:function f8(){},
f9:function f9(){},
fa:function fa(a,b){this.a=a
this.b=b},
fb:function fb(a){this.a=a},
fc:function fc(){},
fd:function fd(){},
eM:function eM(){},
eN:function eN(){},
eO:function eO(){},
eP:function eP(){},
eQ:function eQ(){},
eR:function eR(){},
fh:function fh(){},
eS:function eS(a){this.a=a},
eT:function eT(a){this.a=a},
eU:function eU(){},
eV:function eV(){},
eX:function eX(){},
eY:function eY(){},
eZ:function eZ(){},
f_:function f_(){},
f0:function f0(){},
f1:function f1(){},
f2:function f2(){},
f3:function f3(){},
f4:function f4(){},
f5:function f5(){},
f7:function f7(){},
ez:function ez(){},
eA:function eA(){},
eE:function eE(a){this.a=a},
eB:function eB(){},
eC:function eC(){},
eD:function eD(){},
hE(a){var s=a.length
if(s===0)s=a
else{if(0>=s)return A.a(a,0)
s=a[0].toUpperCase()+B.b.a4(a,1)}return s},
ki(a,b){var s,r,q,p,o,n,m,l,k
for(s=b.a,r=s.length,q=t.gQ,p=t.aY,o=a,n=0;n<s.length;s.length===r||(0,A.t)(s),++n){m=s[n].c
if(A.Z(m).length===0)l=""
else{k=A.Z(m)
if(0>=k.length)return A.a(k,0)
l=k[0]}if((B.J.t(0,l)?"ze":"z")!=="ze")continue
o=A.ku(o,A.B("(^|\\s)([zZ]) ("+A.i2(m)+")\\b",!0,!1),p.a(q.a(new A.fj())),null)}return o},
hS(a,b){var s,r,q,p,o,n,m,l=B.b.E(a.d)
if(l.length!==0)return A.ki(l,b)
s=b.b2(a.a)
r=B.b.E(a.f)
q=r.length===0
p=q?"":" \u2013 "+r
if(s==null){o=a.c
switch(o.a){case 0:q=a.e
q=(q==null?"Test":q)+p
break
case 3:q=a.e
q=(q==null?"Projekt":q)+p
break
case 2:q="Odevzdat"+p
break
default:q=q?A.kp(o):A.hE(r)
break}return q}n=s.c
m=s.gbU()
switch(a.c.a){case 0:q=a.e
q=(q==null?"Test":q)+" "+m+" "+n+p
break
case 1:q="D\xda "+m+" "+n+p
break
case 2:q=q?"Odevzdat \u2013 "+n:"Odevzdat "+r+" \u2013 "+n
break
case 3:q=a.e
q=q==null?"Projekt \u2013 "+n+p:q+" "+m+" "+n+p
break
case 4:q=q?n:A.hE(r)+" ("+n+")"
break
default:q=null}return q},
fj:function fj(){},
i3(a,b,c){var s,r,q,p=$.is().c_(a),o=$.fq().c4(a),n=A.e([],t.aX)
for(s=t.fF,r=0;r<p.length;++r){q=p[r]
n.push(A.jY(q,o,b,r<c.length?s.a(c[r]):null))}return n},
jY(a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,c=a3==null,b=A.al(c?d:a3.l(0,"predmet")),a=b==null
if(!a){s=b.length===0
r=s?d:b
q=a0.w
p=A.p(q)
o=p.h("o<1>")
q=A.q(new A.o(q,p.h("f(1)").a(new A.ew()),o),o.h("c.E"))
n=a0.bQ(s,r,"",q)}else n=a0
if(n.b==null&&a1.length===1)n=n.bN(B.a.gJ(B.b.a3(B.b.E(B.a.gA(a1).b),A.B("\\s+",!0,!1))))
m=$.it().c1(n,a2)
l=A.hB(c?d:a3.l(0,"termin"))
if(l!=null&&l<m.c.length){c=m.c
if(l>>>0!==l||l>=c.length)return A.a(c,l)
k=c[l]}else k=m.b
c=n.a
s=c==null
j=s?m.f:c
if(j==null)if(k==null)j=d
else{c=k.d
c=c==null?d:c.a.d
j=c}c=s&&j!=null?n.bP(j,""):n
s=$.fp()
c=A.hS(c,s)
r=B.b.E(n.f)
s=s.b2(j)
s=s==null?d:s.d
q=A.kr(n.c)
if(k==null)p=d
else{p=A.i0(k.a)
o=k.b
i=o==null
o=i?d:A.i4(o)
if(i)i=d
else{i=k.c
i.toString
i=A.i4(i)}i=A.ch(["datum",p,"od",o,"do",i,"popis",k.ga6()],t.N,t.A)
p=i}o=A.e([],t.s)
for(i=m.c,h=i.length,g=0;g<i.length;i.length===h||(0,A.t)(i),++g){f=i[g]
e=f.e
o.push(e==null?f.ga6():f.ga6()+" ("+e+")")}a=m.e&&j==null&&a
i=t.N
h=A.q(m.d,i)
if(B.a.t(n.w,"ucitel"))h.push("P\u0159edm\u011bt a u\u010ditel se neshoduj\xed.")
return A.ch(["nazev",c,"tema",r,"predmet",j,"strankaPredmetu",s,"stitek",q,"termin",p,"moznosti",o,"chybiPredmet",a,"upozorneni",h],i,t.X)},
kq(){var s,r,q,p,o,n,m,l,k
$.fo=!0
s=A.j(2027,1,4,16,0)
for(r=0;r<36;++r)A.i3(B.a0[r],s,B.a2)
$.fo=!1
q=v.G
p=A.e([],t.gE)
for(o=$.fp().a,n=o.length,m=t.N,r=0;r<o.length;o.length===n||(0,A.t)(o),++r){l=o[r]
p.push(A.ch(["kod",l.a,"nazev",l.b],m,m))}q.predmetyVety=B.p.b4(p,null)
p=new A.fk()
if(typeof p=="function")A.bW(A.bX("Attempting to rewrap a JS function."))
k=function(a,b){return function(c,d,e){return a(b,c,d,e,arguments.length)}}(A.jv,p)
k[$.fN()]=p
q.rozborVety=k},
ew:function ew(){},
fk:function fk(){},
i6(a){return v.mangledGlobalNames[a]},
kA(a){throw A.R(A.h8(a),new Error())},
fL(){throw A.R(A.h8(""),new Error())},
jv(a,b,c,d,e){t.Z.a(a)
A.aq(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
i5(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a1.length,a=b+1,a0=J.h4(a,t.bW)
for(s=a2.length,r=s+1,q=t.S,p=0;p<a;++p)a0[p]=A.fv(r,0,!1,q)
for(o=0;o<=b;++o){if(!(o<a0.length))return A.a(a0,o)
B.a.n(a0[o],0,o)}for(n=0;n<=s;++n){if(0>=a0.length)return A.a(a0,0)
B.a.n(a0[0],n,n)}for(o=1;o<=b;++o)for(r=o>1,q=o-1,m=o-2,n=1;n<=s;++n){l=a1[q]
k=n-1
j=a2[k]
i=a0.length
if(!(q<i))return A.a(a0,q)
h=a0[q]
g=h.length
if(!(k<g))return A.a(h,k)
f=h[k]
e=f+(l===j?0:1)
if(!(n<g))return A.a(h,n)
d=h[n]+1
if(d<e)e=d
if(!(o<i))return A.a(a0,o)
h=a0[o]
if(!(k<h.length))return A.a(h,k)
d=h[k]+1
if(d<e)e=d
k=!1
if(r)if(n>1){g=n-2
if(l===a2[g]){if(!(m>=0))return A.a(a1,m)
if(a1[m]===j){if(!(m<i))return A.a(a0,m)
l=a0[m]
if(!(g<l.length))return A.a(l,g)
g=l[g]+1<e
l=g}else l=k}else l=k}else l=k
else l=k
if(l){if(!(m>=0&&m<i))return A.a(a0,m)
l=a0[m]
k=n-2
if(!(k>=0&&k<l.length))return A.a(l,k)
e=l[k]+1}B.a.n(h,n,e)}if(!a3){if(!(b<a0.length))return A.a(a0,b)
b=a0[b]
if(!(s<b.length))return A.a(b,s)
return b[s]}if(!(b<a0.length))return A.a(a0,b)
b=a0[b]
r=b.length
if(!(s<r))return A.a(b,s)
c=b[s]
for(n=s-3;n<s;++n){if(n>=1){if(!(n<r))return A.a(b,n)
q=b[n]<c}else q=!1
if(q){if(!(n>=0&&n<r))return A.a(b,n)
c=b[n]}}return c},
hP(a,b){var s,r,q,p=a.length
if(0>=p)return A.a(a,0)
s=a[0]
r=b.length
if(0>=r)return A.a(b,0)
q=b[0]
if(s!==q)p=p>1&&r>1&&s===b[1]&&a[1]===q
else p=!0
return p},
kh(a){var s,r,q,p,o,n,m,l,k,j,i=a.length
if(i<3||B.b.t(a,A.B("[0-9#]",!0,!1)))return null
if(B.a.t(B.C,a)||B.K.t(0,a))return null
for(s=t.s,r=null,q=99,p=0;p<63;++p){o=B.C[p]
n=o.length
if(Math.abs(n-i)>2||!A.hP(a,o))continue
m=A.i5(o,a,!1)
if(m>(n>=8?2:1)||m>=q)continue
l=n<=4
k=!1
if(l)if(i===n){k=A.e(o.split(""),s)
B.a.aJ(k)
k=B.a.b7(k)
j=A.e(a.split(""),s)
B.a.aJ(j)
j=k!==B.a.b7(j)
k=j}if(k)continue
if(i>n&&l&&!A.jz(o,a))continue
q=m
r=o}return r},
jz(a,b){var s,r,q,p
for(s=b.length,r=1;r<s;++r){if(b[r]===b[r-1]){q=A.fw(r,r+1,s)
p=b.substring(0,r)+b.substring(q)===a}else p=!1
if(p)return!0}return!1},
hX(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=a.length
if(i<5||B.K.t(0,a))return null
for(s=new A.aT(b,A.z(b).h("aT<1,2>")).gp(0),r=null,q=99,p=!1;s.k();){o=s.d
n=o.a
m=n.length
if(m<c||!A.hP(a,n))continue
l=B.b.u(n,0,m-1)
k=l.length
if(i<k-1||i>m+3)continue
j=A.i5(l,a,!0)
if(j>(k>=7?2:1))continue
if(j<q){q=j
r=n
p=!1}else if(j===q&&b.l(0,r)!==o.b)p=!0}return p?null:r}},B={}
var w=[A,J,B]
var $={}
A.fs.prototype={}
J.c9.prototype={
F(a,b){return a===b},
gC(a){return A.bB(a)},
i(a){return"Instance of '"+A.cm(a)+"'"},
gZ(a){return A.b4(A.fE(this))}}
J.cc.prototype={
i(a){return String(a)},
gC(a){return a?519018:218159},
gZ(a){return A.b4(t.y)},
$iay:1,
$if:1}
J.bs.prototype={
F(a,b){return null==b},
i(a){return"null"},
gC(a){return 0},
$iay:1}
J.bh.prototype={$ibf:1}
J.aH.prototype={
gC(a){return 0},
i(a){return String(a)}}
J.dI.prototype={}
J.aA.prototype={}
J.bt.prototype={
i(a){var s=a[$.i9()]
if(s==null)s=a[$.fN()]
if(s==null)return this.bf(a)
return"JavaScript function for "+J.aN(s)},
$iaR:1}
J.v.prototype={
j(a,b){A.p(a).c.a(b)
a.$flags&1&&A.fm(a,29)
a.push(b)},
D(a,b){var s
A.p(a).h("c<1>").a(b)
a.$flags&1&&A.fm(a,"addAll",2)
if(Array.isArray(b)){this.bh(a,b)
return}for(s=J.aE(b);s.k();)a.push(s.gm())},
bh(a,b){var s,r
t.o.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.h(A.ag(a))
for(r=0;r<s;++r)a.push(b[r])},
Y(a,b){var s,r=A.fv(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.n(r,s,A.r(a[s]))
return r.join(b)},
b7(a){return this.Y(a,"")},
a_(a,b,c){var s,r,q,p=A.p(a)
p.h("f(1)").a(b)
p.h("1()?").a(c)
s=a.length
for(r=0;r<s;++r){q=a[r]
if(b.$1(q))return q
if(a.length!==s)throw A.h(A.ag(a))}if(c!=null)return c.$0()
throw A.h(A.ca())},
U(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
gA(a){if(a.length>0)return a[0]
throw A.h(A.ca())},
gJ(a){var s=a.length
if(s>0)return a[s-1]
throw A.h(A.ca())},
v(a,b){var s,r
A.p(a).h("f(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.h(A.ag(a))}return!1},
ac(a,b){var s,r
A.p(a).h("f(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.h(A.ag(a))}return!0},
H(a,b){var s,r,q,p,o,n=A.p(a)
n.h("d(1,1)?").a(b)
a.$flags&2&&A.fm(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.jH()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.cb()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.ka(b,2))
if(p>0)this.bA(a,p)},
aJ(a){return this.H(a,null)},
bA(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
ae(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s){if(!(s<a.length))return A.a(a,s)
if(J.as(a[s],b))return s}return-1},
t(a,b){var s
for(s=0;s<a.length;++s)if(J.as(a[s],b))return!0
return!1},
i(a){return A.h3(a,"[","]")},
gp(a){return new J.aO(a,a.length,A.p(a).h("aO<1>"))},
gC(a){return A.bB(a)},
gq(a){return a.length},
l(a,b){A.aq(b)
if(!(b>=0&&b<a.length))throw A.h(A.eF(a,b))
return a[b]},
n(a,b,c){A.p(a).c.a(c)
a.$flags&2&&A.fm(a)
if(!(b>=0&&b<a.length))throw A.h(A.eF(a,b))
a[b]=c},
$iA:1,
$ic:1,
$iS:1}
J.cb.prototype={
c6(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.cm(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.dy.prototype={}
J.aO.prototype={
gm(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.t(q)
throw A.h(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iC:1}
J.be.prototype={
B(a,b){var s
A.hC(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gaF(b)
if(this.gaF(a)===s)return 0
if(this.gaF(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gaF(a){return a===0?1/a<0:a<0},
b3(a,b,c){if(B.c.B(b,c)>0)throw A.h(A.k6(b))
if(this.B(a,b)<0)return b
if(this.B(a,c)>0)return c
return a},
i(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gC(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
a2(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
T(a,b){return(a|0)===a?a/b|0:this.bF(a,b)},
bF(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.h(A.hm("Result of truncating division is "+A.r(s)+": "+A.r(a)+" ~/ "+b))},
aY(a,b){var s
if(a>0)s=this.bD(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
bD(a,b){return b>31?0:a>>>b},
gZ(a){return A.b4(t.H)},
$ia8:1,
$iaf:1}
J.br.prototype={
gZ(a){return A.b4(t.S)},
$iay:1,
$id:1}
J.cd.prototype={
gZ(a){return A.b4(t.i)},
$iay:1}
J.aG.prototype={
aw(a,b,c){var s=b.length
if(c>s)throw A.h(A.av(c,0,s,null,null))
return new A.cA(b,a,c)},
I(a,b){return this.aw(a,b,0)},
a3(a,b){var s
if(typeof b=="string")return A.e(a.split(b),t.s)
else{if(b instanceof A.bg){s=b.e
s=!(s==null?b.e=b.bm():s)}else s=!1
if(s)return A.e(a.split(b.b),t.s)
else return this.bo(a,b)}},
bo(a,b){var s,r,q,p,o,n,m=A.e([],t.s)
for(s=J.fR(b,a),s=s.gp(s),r=0,q=1;s.k();){p=s.gm()
o=p.gaK()
n=p.gL()
q=n-o
if(q===0&&r===o)continue
B.a.j(m,this.u(a,r,o))
r=n}if(r<a.length||q>0)B.a.j(m,this.a4(a,r))
return m},
G(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
u(a,b,c){return a.substring(b,A.fw(b,c,a.length))},
a4(a,b){return this.u(a,b,null)},
E(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.iQ(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.iR(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
aI(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.h(B.S)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
M(a,b,c){var s=b-a.length
if(s<=0)return a
return this.aI(c,s)+a},
ae(a,b){var s=a.indexOf(b,0)
return s},
t(a,b){return A.kt(a,b,0)},
B(a,b){var s
A.D(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
i(a){return a},
gC(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gZ(a){return A.b4(t.N)},
gq(a){return a.length},
l(a,b){A.aq(b)
if(!(b>=0&&b<a.length))throw A.h(A.eF(a,b))
return a[b]},
$iay:1,
$ia8:1,
$icl:1,
$ib:1}
A.cg.prototype={
i(a){return"LateInitializationError: "+this.a}}
A.e6.prototype={}
A.A.prototype={}
A.w.prototype={
gp(a){var s=this
return new A.aW(s,s.gq(s),A.z(s).h("aW<w.E>"))},
gN(a){return this.gq(this)===0},
c5(a){var s,r=this,q=A.iU(A.z(r).h("w.E"))
for(s=0;s<r.gq(r);++s)q.j(0,r.U(0,s))
return q}}
A.aK.prototype={
aj(a,b,c,d){var s,r=this.b
A.dJ(r,"start")
s=this.c
if(s!=null){A.dJ(s,"end")
if(r>s)throw A.h(A.av(r,0,s,"start",null))}},
gbp(){var s=J.b9(this.a),r=this.c
if(r==null||r>s)return s
return r},
gbE(){var s=J.b9(this.a),r=this.b
if(r>s)return s
return r},
gq(a){var s,r=J.b9(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
U(a,b){var s=this,r=s.gbE()+b
if(b<0||r>=s.gbp())throw A.h(A.fr(b,s.gq(0),s,"index"))
return J.fS(s.a,r)}}
A.aW.prototype={
gm(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s,r=this,q=r.a,p=q.gq(q)
if(r.b!==p)throw A.h(A.ag(q))
s=r.c
if(s>=p){r.d=null
return!1}r.d=q.U(0,s);++r.c
return!0},
$iC:1}
A.a3.prototype={
gp(a){return new A.bz(J.aE(this.a),this.b,A.z(this).h("bz<1,2>"))},
gq(a){return J.b9(this.a)}}
A.aQ.prototype={$iA:1}
A.bz.prototype={
k(){var s=this,r=s.b
if(r.k()){s.a=s.c.$1(r.gm())
return!0}s.a=null
return!1},
gm(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iC:1}
A.u.prototype={
gq(a){return J.b9(this.a)},
U(a,b){return this.b.$1(J.fS(this.a,b))}}
A.o.prototype={
gp(a){return new A.b0(J.aE(this.a),this.b,this.$ti.h("b0<1>"))}}
A.b0.prototype={
k(){var s,r
for(s=this.a,r=this.b;s.k();)if(r.$1(s.gm()))return!0
return!1},
gm(){return this.a.gm()},
$iC:1}
A.b_.prototype={
gp(a){var s=this.a
return new A.bI(s.gp(s),this.b,A.z(this).h("bI<1>"))}}
A.bq.prototype={
gq(a){var s=this.a,r=s.gq(s)
s=this.b
if(r>s)return s
return r},
$iA:1}
A.bI.prototype={
k(){if(--this.b>=0)return this.a.k()
this.b=-1
return!1},
gm(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gm()},
$iC:1}
A.ad.prototype={
gp(a){return new A.bM(J.aE(this.a),this.$ti.h("bM<1>"))}}
A.bM.prototype={
k(){var s,r
for(s=this.a,r=this.$ti.c;s.k();)if(r.b(s.gm()))return!0
return!1},
gm(){return this.$ti.c.a(this.a.gm())},
$iC:1}
A.bE.prototype={
gq(a){return this.a.length},
U(a,b){var s=this.a,r=s.length,q=r-1-b
if(!(q>=0&&q<r))return A.a(s,q)
return s[q]}}
A.J.prototype={$r:"+(1,2)",$s:1}
A.H.prototype={$r:"+(1,2,3,4,5)",$s:2}
A.bp.prototype={
gN(a){return this.gq(this)===0},
i(a){return A.aI(this)},
$iac:1}
A.ah.prototype={
gq(a){return this.b.length},
gaR(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
az(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
l(a,b){if(!this.az(b))return null
return this.b[this.a[b]]},
a0(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gaR()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gO(){return new A.bN(this.gaR(),this.$ti.h("bN<1>"))}}
A.bN.prototype={
gq(a){return this.a.length},
gp(a){var s=this.a
return new A.aB(s,s.length,this.$ti.h("aB<1>"))}}
A.aB.prototype={
gm(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iC:1}
A.bb.prototype={
j(a,b){A.z(this).c.a(b)
A.iG()}}
A.a9.prototype={
gq(a){return this.b},
gp(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.aB(s,s.length,r.$ti.h("aB<1>"))},
t(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.aS.prototype={
gq(a){return this.a.length},
gp(a){var s=this.a
return new A.aB(s,s.length,this.$ti.h("aB<1>"))},
bt(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.bu(o.$ti.h("bu<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.t)(s),++q){p=s[q]
n.n(0,p,p)}o.$map=n}return n},
t(a,b){return this.bt().az(b)}}
A.bF.prototype={}
A.ek.prototype={
P(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
if(p==null)return null
s=Object.create(null)
r=q.b
if(r!==-1)s.arguments=p[r+1]
r=q.c
if(r!==-1)s.argumentsExpr=p[r+1]
r=q.d
if(r!==-1)s.expr=p[r+1]
r=q.e
if(r!==-1)s.method=p[r+1]
r=q.f
if(r!==-1)s.receiver=p[r+1]
return s}}
A.bA.prototype={
i(a){return"Null check operator used on a null value"}}
A.ce.prototype={
i(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.ct.prototype={
i(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.dH.prototype={
i(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.aF.prototype={
i(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.i7(r==null?"unknown":r)+"'"},
$iaR:1,
gca(){return this},
$C:"$1",
$R:1,
$D:null}
A.c_.prototype={$C:"$0",$R:0}
A.c0.prototype={$C:"$2",$R:2}
A.cs.prototype={}
A.cq.prototype={
i(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.i7(s)+"'"}}
A.ba.prototype={
F(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.ba))return!1
return this.$_target===b.$_target&&this.a===b.a},
gC(a){return(A.fJ(this.a)^A.bB(this.$_target))>>>0},
i(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.cm(this.a)+"'")}}
A.co.prototype={
i(a){return"RuntimeError: "+this.a}}
A.au.prototype={
gq(a){return this.a},
gN(a){return this.a===0},
gO(){return new A.aU(this,A.z(this).h("aU<1>"))},
az(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.bX(a)},
bX(a){var s=this.d
if(s==null)return!1
return this.af(this.aQ(s,a),a)>=0},
l(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.bY(b)},
bY(a){var s,r,q=this.d
if(q==null)return null
s=this.aQ(q,a)
r=this.af(s,a)
if(r<0)return null
return s[r].b},
n(a,b,c){var s,r,q,p,o,n,m=this,l=A.z(m)
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"){s=m.b
m.aL(s==null?m.b=m.aq():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=m.c
m.aL(r==null?m.c=m.aq():r,b,c)}else{q=m.d
if(q==null)q=m.d=m.aq()
p=m.aD(b)
o=q[p]
if(o==null)q[p]=[m.ar(b,c)]
else{n=m.af(o,b)
if(n>=0)o[n].b=c
else o.push(m.ar(b,c))}}},
a0(a,b){var s,r,q=this
A.z(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.h(A.ag(q))
s=s.c}},
aL(a,b,c){var s,r=A.z(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.ar(b,c)
else s.b=c},
ar(a,b){var s=this,r=A.z(s),q=new A.dD(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else s.f=s.f.c=q;++s.a
s.r=s.r+1&1073741823
return q},
aD(a){return J.a2(a)&1073741823},
aQ(a,b){return a[this.aD(b)]},
af(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.as(a[r].a,b))return r
return-1},
i(a){return A.aI(this)},
aq(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ifu:1}
A.dD.prototype={}
A.aU.prototype={
gq(a){return this.a.a},
gN(a){return this.a.a===0},
gp(a){var s=this.a
return new A.bx(s,s.r,s.e,this.$ti.h("bx<1>"))}}
A.bx.prototype={
gm(){return this.d},
k(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.h(A.ag(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iC:1}
A.dE.prototype={
gq(a){return this.a.a},
gp(a){var s=this.a
return new A.aV(s,s.r,s.e,this.$ti.h("aV<1>"))}}
A.aV.prototype={
gm(){return this.d},
k(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.h(A.ag(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iC:1}
A.aT.prototype={
gq(a){return this.a.a},
gp(a){var s=this.a
return new A.bw(s,s.r,s.e,this.$ti.h("bw<1,2>"))}}
A.bw.prototype={
gm(){var s=this.d
s.toString
return s},
k(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.h(A.ag(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.aj(s.a,s.b,r.$ti.h("aj<1,2>"))
r.c=s.c
return!0}},
$iC:1}
A.bu.prototype={
aD(a){return A.k9(a)&1073741823},
af(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.as(a[r].a,b))return r
return-1}}
A.ap.prototype={
i(a){return this.b0(!1)},
b0(a){var s,r,q,p,o,n=this.br(),m=this.ap(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.hd(o):l+A.r(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
br(){var s,r=this.$s
while($.er.length<=r)B.a.j($.er,null)
s=$.er[r]
if(s==null){s=this.bl()
B.a.n($.er,r,s)}return s},
bl(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.h4(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.n(j,q,r[s])}}return A.ha(j,k)}}
A.bj.prototype={
ap(){return[this.a,this.b]},
F(a,b){if(b==null)return!1
return b instanceof A.bj&&this.$s===b.$s&&J.as(this.a,b.a)&&J.as(this.b,b.b)},
gC(a){return A.cj(this.$s,this.a,this.b,B.i)}}
A.bk.prototype={
ap(){return this.a},
F(a,b){if(b==null)return!1
return b instanceof A.bk&&this.$s===b.$s&&A.je(this.a,b.a)},
gC(a){return A.cj(this.$s,A.iW(this.a),B.i,B.i)}}
A.bg.prototype={
i(a){return"RegExp/"+this.a+"/"+this.b.flags},
gaT(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.h6(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
bm(){var s,r=this.a
if(!B.b.t(r,"("))return!1
s=this.b.unicode?"u":""
return new RegExp("(?:)|"+r,s).exec("").length>1},
ad(a){var s=this.b.exec(a)
if(s==null)return null
return new A.bO(s)},
aw(a,b,c){var s=b.length
if(c>s)throw A.h(A.av(c,0,s,null,null))
return new A.cu(this,b,c)},
I(a,b){return this.aw(0,b,0)},
aO(a,b){var s,r=this.gaT()
if(r==null)r=A.fD(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.bO(s)},
$icl:1,
$ifx:1}
A.bO.prototype={
gaK(){return this.b.index},
gL(){var s=this.b
return s.index+s[0].length},
l(a,b){var s
A.aq(b)
s=this.b
if(!(b<s.length))return A.a(s,b)
return s[b]},
$ian:1,
$iG:1}
A.cu.prototype={
gp(a){return new A.a4(this.a,this.b,this.c)}}
A.a4.prototype={
gm(){var s=this.d
return s==null?t.F.a(s):s},
k(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.aO(l,s)
if(p!=null){m.d=p
o=p.gL()
if(p.b.index===o){s=!1
if(q.b.unicode){q=m.c
n=q+1
if(n<r){if(!(q>=0&&q<r))return A.a(l,q)
q=l.charCodeAt(q)
if(q>=55296&&q<=56319){if(!(n>=0))return A.a(l,n)
s=l.charCodeAt(n)
s=s>=56320&&s<=57343}}}o=(s?o+1:o)+1}m.c=o
return!0}}m.b=m.d=null
return!1},
$iC:1}
A.cr.prototype={
gL(){return this.a+this.c.length},
l(a,b){A.aq(b)
if(b!==0)throw A.h(A.hf(b,null))
return this.c},
$ian:1,
gaK(){return this.a}}
A.cA.prototype={
gp(a){return new A.cB(this.a,this.b,this.c)}}
A.cB.prototype={
k(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.cr(s,o)
q.c=r===q.c?r+1:r
return!0},
gm(){var s=this.d
s.toString
return s},
$iC:1}
A.ak.prototype={
h(a){return A.bV(v.typeUniverse,this,a)},
a5(a){return A.hx(v.typeUniverse,this,a)}}
A.cw.prototype={}
A.cC.prototype={
i(a){return A.a5(this.a,null)}}
A.cv.prototype={
i(a){return this.a}}
A.bR.prototype={}
A.bQ.prototype={
gm(){var s=this.b
return s==null?this.$ti.c.a(s):s},
bC(a,b){var s,r,q
a=A.aq(a)
b=b
s=this.a
for(;;)try{r=s(this,a,b)
return r}catch(q){b=q
a=1}},
k(){var s,r,q,p,o=this,n=null,m=0
for(;;){s=o.d
if(s!=null)try{if(s.k()){o.b=s.gm()
return!0}else o.d=null}catch(r){n=r
m=1
o.d=null}q=o.bC(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.hr
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=0
n=null
continue}if(2===q){m=0
n=null
continue}if(3===q){n=o.c
o.c=null
p=o.e
if(p==null||p.length===0){o.b=null
o.a=A.hr
throw n
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=1
continue}throw A.h(A.hi("sync*"))}return!1},
cc(a){var s,r,q=this
if(a instanceof A.bl){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.j(r,q.a)
q.a=s
return 2}else{q.d=J.aE(a)
return 2}},
$iC:1}
A.bl.prototype={
gp(a){return new A.bQ(this.a(),this.$ti.h("bQ<1>"))}}
A.aC.prototype={
gp(a){var s=this,r=new A.b1(s,s.r,A.z(s).h("b1<1>"))
r.c=s.e
return r},
gq(a){return this.a},
t(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.L.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.L.a(r[b])!=null}else return this.bn(b)},
bn(a){var s=this.d
if(s==null)return!1
return this.aP(s[this.aN(a)],a)>=0},
gA(a){var s=this.e
if(s==null)throw A.h(A.hi("No elements"))
return A.z(this).c.a(s.a)},
j(a,b){var s,r,q=this
A.z(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.aM(s==null?q.b=A.fA():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.aM(r==null?q.c=A.fA():r,b)}else return q.bg(b)},
bg(a){var s,r,q,p=this
A.z(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.fA()
r=p.aN(a)
q=s[r]
if(q==null)s[r]=[p.al(a)]
else{if(p.aP(q,a)>=0)return!1
q.push(p.al(a))}return!0},
aM(a,b){A.z(this).c.a(b)
if(t.L.a(a[b])!=null)return!1
a[b]=this.al(b)
return!0},
al(a){var s=this,r=new A.cz(A.z(s).c.a(a))
if(s.e==null)s.e=s.f=r
else s.f=s.f.b=r;++s.a
s.r=s.r+1&1073741823
return r},
aN(a){return J.a2(a)&1073741823},
aP(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.as(a[r].a,b))return r
return-1},
$ih9:1}
A.cz.prototype={}
A.b1.prototype={
gm(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.h(A.ag(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iC:1}
A.U.prototype={
a0(a,b){var s,r,q,p=A.z(this)
p.h("~(U.K,U.V)").a(b)
for(s=this.gO(),s=s.gp(s),p=p.h("U.V");s.k();){r=s.gm()
q=this.l(0,r)
b.$2(r,q==null?p.a(q):q)}},
gq(a){var s=this.gO()
return s.gq(s)},
gN(a){var s=this.gO()
return s.gN(s)},
i(a){return A.aI(this)},
$iac:1}
A.dG.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.r(a)
r.a=(r.a+=s)+": "
s=A.r(b)
r.a+=s},
$S:23}
A.aw.prototype={
D(a,b){var s
for(s=J.aE(A.z(this).h("c<1>").a(b));s.k();)this.j(0,s.gm())},
bM(a){var s
for(s=a.gp(a);s.k();)if(!this.t(0,s.gm()))return!1
return!0},
i(a){return A.h3(this,"{","}")},
$iA:1,
$ic:1}
A.bP.prototype={}
A.cx.prototype={
l(a,b){var s,r=this.b
if(r==null)return this.c.l(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.bz(b):s}},
gq(a){return this.b==null?this.c.a:this.a7().length},
gN(a){return this.gq(0)===0},
gO(){if(this.b==null){var s=this.c
return new A.aU(s,A.z(s).h("aU<1>"))}return new A.cy(this)},
a0(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.a0(0,b)
s=o.a7()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.ev(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.h(A.ag(o))}},
a7(){var s=t.g.a(this.c)
if(s==null)s=this.c=A.e(Object.keys(this.a),t.s)
return s},
bz(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.ev(this.a[a])
return this.b[a]=s}}
A.cy.prototype={
gq(a){return this.a.gq(0)},
U(a,b){var s=this.a
if(s.b==null)s=s.gO().U(0,b)
else{s=s.a7()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=s[b]}return s},
gp(a){var s=this.a
if(s.b==null){s=s.gO()
s=s.gp(s)}else{s=s.a7()
s=new J.aO(s,s.length,A.p(s).h("aO<1>"))}return s}}
A.c1.prototype={}
A.c3.prototype={}
A.bv.prototype={
i(a){var s=A.c6(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.cf.prototype={
i(a){return"Cyclic error in JSON stringify"}}
A.dz.prototype={
aA(a,b){var s=A.jX(a,this.gbR().a)
return s},
b4(a,b){var s=A.j5(a,this.gbS().b,null)
return s},
gbS(){return B.W},
gbR(){return B.V}}
A.dB.prototype={}
A.dA.prototype={}
A.ep.prototype={
bd(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.b.u(a,r,q)
r=q+1
o=A.Q(92)
s.a+=o
o=A.Q(117)
s.a+=o
o=A.Q(100)
s.a+=o
o=p>>>8&15
o=A.Q(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.Q(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.Q(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.b.u(a,r,q)
r=q+1
o=A.Q(92)
s.a+=o
switch(p){case 8:o=A.Q(98)
s.a+=o
break
case 9:o=A.Q(116)
s.a+=o
break
case 10:o=A.Q(110)
s.a+=o
break
case 12:o=A.Q(102)
s.a+=o
break
case 13:o=A.Q(114)
s.a+=o
break
default:o=A.Q(117)
s.a+=o
o=A.Q(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.Q(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.Q(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.b.u(a,r,q)
r=q+1
o=A.Q(92)
s.a+=o
o=A.Q(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.b.u(a,r,m)},
ak(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.h(new A.cf(a,null))}B.a.j(s,a)},
ai(a){var s,r,q,p,o=this
if(o.bc(a))return
o.ak(a)
try{s=o.b.$1(a)
if(!o.bc(s)){q=A.h7(a,null,o.gaW())
throw A.h(q)}q=o.a
if(0>=q.length)return A.a(q,-1)
q.pop()}catch(p){r=A.i8(p)
q=A.h7(a,r,o.gaW())
throw A.h(q)}},
bc(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.A.i(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.bd(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.ak(a)
q.c8(a)
s=q.a
if(0>=s.length)return A.a(s,-1)
s.pop()
return!0}else if(t.eO.b(a)){q.ak(a)
r=q.c9(a)
s=q.a
if(0>=s.length)return A.a(s,-1)
s.pop()
return r}else return!1},
c8(a){var s,r,q=this.c
q.a+="["
s=a.length
if(s!==0){if(0>=s)return A.a(a,0)
this.ai(a[0])
for(r=1;r<a.length;++r){q.a+=","
this.ai(a[r])}}q.a+="]"},
c9(a){var s,r,q,p,o,n,m=this,l={}
if(a.gN(a)){m.c.a+="{}"
return!0}s=a.gq(a)*2
r=A.fv(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.a0(0,new A.eq(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.bd(A.D(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.a(r,n)
m.ai(r[n])}p.a+="}"
return!0}}
A.eq.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.a.n(s,r.a++,a)
B.a.n(s,r.a++,b)},
$S:23}
A.eo.prototype={
gaW(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.cG.prototype={
$0(){var s=this
return A.bW(A.bX("("+s.a+", "+s.b+", "+s.c+", "+s.d+", "+s.e+", "+s.f+", "+s.r+", "+s.w+")"))},
$S:56}
A.F.prototype={
V(a){var s=1000,r=B.c.a2(a,s),q=B.c.T(a-r,s),p=this.b+r,o=B.c.a2(p,s)
return new A.F(A.fZ(this.a+B.c.T(p-o,s)+q,o),o,this.c)},
F(a,b){if(b==null)return!1
return b instanceof A.F&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gC(a){return A.cj(this.a,this.b,B.i,B.i)},
ag(a){var s=this.a,r=a.a
if(s>=r)s=s===r&&this.b<a.b
else s=!0
return s},
X(a){var s=this.a,r=a.a
if(s<=r)s=s===r&&this.b>a.b
else s=!0
return s},
B(a,b){var s
t.e.a(b)
s=B.c.B(this.a,b.a)
if(s!==0)return s
return B.c.B(this.b,b.b)},
i(a){var s=this,r=A.iI(A.i(s)),q=A.c4(A.l(s)),p=A.c4(A.k(s)),o=A.c4(A.V(s)),n=A.c4(A.W(s)),m=A.c4(A.iY(s)),l=A.fY(A.iX(s)),k=s.b,j=k===0?"":A.fY(k)
k=r+"-"+q
if(s.c)return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j},
$ia8:1}
A.cH.prototype={
$1(a){if(a==null)return 0
return A.I(a)},
$S:13}
A.cI.prototype={
$1(a){var s,r,q
if(a==null)return 0
for(s=a.length,r=0,q=0;q<6;++q){r*=10
if(q<s){if(!(q<s))return A.a(a,q)
r+=a.charCodeAt(q)^48}}return r},
$S:13}
A.aP.prototype={
F(a,b){if(b==null)return!1
return b instanceof A.aP&&this.a===b.a},
gC(a){return B.c.gC(this.a)},
B(a,b){return B.c.B(this.a,t.B.a(b).a)},
i(a){var s,r,q,p,o,n=this.a,m=B.c.T(n,36e8),l=n%36e8
if(n<0){m=0-m
n=0-l
s="-"}else{n=l
s=""}r=B.c.T(n,6e7)
n%=6e7
q=r<10?"0":""
p=B.c.T(n,1e6)
o=p<10?"0":""
return s+m+":"+q+r+":"+o+p+"."+B.b.M(B.c.i(n%1e6),6,"0")},
$ia8:1}
A.em.prototype={
i(a){return this.a8()}}
A.E.prototype={}
A.bY.prototype={
i(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.c6(s)
return"Assertion failed"}}
A.bJ.prototype={}
A.at.prototype={
gan(){return"Invalid argument"+(!this.a?"(s)":"")},
gam(){return""},
i(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+p,n=s.gan()+q+o
if(!s.a)return n
return n+s.gam()+": "+A.c6(s.gaE())},
gaE(){return this.b}}
A.bC.prototype={
gaE(){return A.hD(this.b)},
gan(){return"RangeError"},
gam(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.r(q):""
else if(q==null)s=": Not greater than or equal to "+A.r(r)
else if(q>r)s=": Not in inclusive range "+A.r(r)+".."+A.r(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.r(r)
return s}}
A.c8.prototype={
gaE(){return A.aq(this.b)},
gan(){return"RangeError"},
gam(){if(A.aq(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gq(a){return this.f}}
A.bK.prototype={
i(a){return"Unsupported operation: "+this.a}}
A.bH.prototype={
i(a){return"Bad state: "+this.a}}
A.c2.prototype={
i(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.c6(s)+"."}}
A.ck.prototype={
i(a){return"Out of Memory"},
$iE:1}
A.bG.prototype={
i(a){return"Stack Overflow"},
$iE:1}
A.en.prototype={
i(a){return"Exception: "+this.a}}
A.dx.prototype={
i(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException",q=this.b
if(typeof q=="string"){if(q.length>78)q=B.b.u(q,0,75)+"..."
return r+"\n"+q}else return r}}
A.c.prototype={
Y(a,b){var s,r,q=this.gp(this)
if(!q.k())return""
s=J.aN(q.gm())
if(!q.k())return s
if(b.length===0){r=s
do r+=J.aN(q.gm())
while(q.k())}else{r=s
do r=r+b+J.aN(q.gm())
while(q.k())}return r.charCodeAt(0)==0?r:r},
v(a,b){var s
A.z(this).h("f(c.E)").a(b)
for(s=this.gp(this);s.k();)if(b.$1(s.gm()))return!0
return!1},
gq(a){var s,r=this.gp(this)
for(s=0;r.k();)++s
return s},
gN(a){return!this.gp(this).k()},
a_(a,b,c){var s,r=A.z(this)
r.h("f(c.E)").a(b)
r.h("c.E()?").a(c)
for(r=this.gp(this);r.k();){s=r.gm()
if(b.$1(s))return s}r=c.$0()
return r},
U(a,b){var s,r
A.dJ(b,"index")
s=this.gp(this)
for(r=b;s.k();){if(r===0)return s.gm();--r}throw A.h(A.fr(b,b-r,this,"index"))},
i(a){return A.iL(this,"(",")")}}
A.aj.prototype={
i(a){return"MapEntry("+A.r(this.a)+": "+A.r(this.b)+")"}}
A.aX.prototype={
gC(a){return A.y.prototype.gC.call(this,0)},
i(a){return"null"}}
A.y.prototype={$iy:1,
F(a,b){return this===b},
gC(a){return A.bB(this)},
i(a){return"Instance of '"+A.cm(this)+"'"},
gZ(a){return A.kl(this)},
toString(){return this.i(this)}}
A.cn.prototype={
gm(){return this.d},
k(){var s,r,q,p=this,o=p.b=p.c,n=p.a,m=n.length
if(o===m){p.d=-1
return!1}if(!(o<m))return A.a(n,o)
s=n.charCodeAt(o)
r=o+1
if((s&64512)===55296&&r<m){if(!(r<m))return A.a(n,r)
q=n.charCodeAt(r)
if((q&64512)===56320){p.c=r+1
p.d=A.jw(s,q)
return!0}}p.c=r
p.d=s
return!0},
$iC:1}
A.aZ.prototype={
gq(a){return this.a.length},
i(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$ij1:1}
A.aY.prototype={}
A.K.prototype={}
A.T.prototype={}
A.aD.prototype={}
A.N.prototype={
sc7(a){this.f=t.ec.a(a)}}
A.es.prototype={
ba(a,b){var s,r=this.c,q=r.length
if(!(a>=0&&a<q))return A.a(r,a)
s=r[a]
if(!(b>=0&&b<q))return A.a(r,b)
return B.b.u(this.a,s,r[b])}}
A.c7.prototype={
c_(a){var s=this.c0(a),r=A.p(s),q=r.h("u<1,aJ>")
s=A.q(new A.u(s,r.h("aJ(1)").a(new A.dw()),q),q.h("w.E"))
return s},
c0(a){var s,r,q,p=this,o=p.by(a),n=p.bu(o,p.bL(o))
A.iJ(n)
s=A.e([],t.G)
for(r=n.length,q=0;q<n.length;n.length===r||(0,A.t)(n),++q)s.push(p.bq(o,n[q]))
return s},
gbi(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.c
if(h===$){s=t.N
s=A.bi(s,s)
for(r=i.a.a,q=r.length,p=0;p<r.length;r.length===q||(0,A.t)(r),++p){o=r[p]
for(n=o.e,m=n.length,l=o.a,k=0;k<n.length;n.length===m||(0,A.t)(n),++k){j=n[k]
if(A.Z(j).length>=5&&!B.b.t(A.Z(j),A.B("[^a-z]",!0,!1)))s.n(0,A.Z(j),l)}}i.c!==$&&A.fL()
i.c=s
h=s}return h},
gbI(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.d
if(h===$){s=t.N
r=A.bi(s,s)
for(q=i.b,p=q.length,o=0;o<q.length;q.length===p||(0,A.t)(q),++o){n=q[o]
for(m=n.b,l=A.dF([B.a.gJ(B.b.a3(B.b.E(m),A.B("\\s+",!0,!1)))],s),l.D(0,n.d),k=l.$ti,j=new A.b1(l,l.r,k.h("b1<1>")),j.c=l.e,k=k.c;j.k();){l=j.d
if(l==null)l=k.a(l)
if(A.Z(l).length>=6)r.n(0,A.Z(l),m)}}i.d!==$&&A.fL()
i.d=r
h=r}return h},
by(b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=this,a8={},a9=A.Z(b0)
a8.a=a9
for(s=$.id().I(0,a9),s=new A.a4(s.a,s.b,s.c),r=t.F;s.k();){q=s.d
if(q==null)q=r.a(q)
p=a8.a
o=q.b
n=o.index
o=n+o[0].length
m=B.b.aI("\x01",o-n)
l=A.fw(n,o,p.length)
a8.a=p.substring(0,n)+m+p.substring(l)}k=A.b8(a8.a)
s=a7.a
j=s.bT(a8.a).a!==0
r=A.by(t.S)
for(s=s.aB(a8.a,!0),p=s.length,i=0;i<s.length;s.length===p||(0,A.t)(s),++i){h=s[i]
for(o=k.length,n=h.b,m=h.c,g=0;g<k.length;k.length===o||(0,A.t)(k),++g){f=k[g]
e=f.b
if(e>=n&&f.c<=m)r.j(0,e)}}d=new A.aZ("")
c=A.e([],t.Y)
a8.b=0
b=new A.d8(a8,d,c)
for(s=a7.b,a=0;a<k.length;++a){a0=k[a]
p=a0.b
b.$1(p)
a1=a0.a
if(!r.t(0,p)&&!B.a.v(s,new A.d7(a0))&&!a7.bw(a1)){if(a>0){o=a-1
if(!(o<k.length))return A.a(k,o)
a2=k[o].a}else a2=""
a3=B.H.t(0,a2)
a4=a3||B.x.t(0,a2)
o=A.kh(a1)
if(o==null)if(!j||a4){o=a7.gbi()
o=A.hX(a1,o,a3?5:6)}else o=null
if(o==null){o=a===0||B.L.t(0,a2)?A.hX(a1,a7.gbI(),5):null
a5=o}else a5=o
if(a5==null)a5=a1}else a5=a1
if(a5===a1)b.$1(a0.c)
else{for(o=a5.length,n=a1.length,m=n-1,a6=0;a6<o;++a6){d.a+=a5[a6]
B.a.j(c,p+(a6<n?a6:m))}a8.b=a0.c}}b.$1(a8.a.length)
B.a.j(c,b0.length)
s=d.a
return new A.es(b0,s.charCodeAt(0)==0?s:s,c)},
bw(a){return A.h0(a).length!==0||A.hW(a,new A.d1()).length!==0},
aZ(a){var s=this.b,r=A.p(s)
return A.ab(new A.o(s,r.h("f(1)").a(new A.d9(t.q.a(a))),r.h("o<1>")),t.k)},
bL(d0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=this,c4=d0.b,c5=A.b8(c4),c6=A.h0(c4),c7=c3.a.b5(c4),c8=A.hW(c4,new A.ds(c3,c5,c6,c7)),c9=A.e(c8.slice(0),A.p(c8))
for(c8=c7.length,s=0;s<c7.length;c7.length===c8||(0,A.t)(c7),++s){r=c7[s]
q=A.B("(?<![a-z0-9])(?:na\\s+)?(?:dalsi|pristi|nejblizsi)\\s+$",!0,!1).ad(B.b.u(c4,0,r.b))
if(q!=null&&B.a.ac(c9,new A.dg(q))){p=q.b
o=p.index
B.a.j(c9,new A.M(o,o+p[0].length,B.Q,null))}}B.a.H(c9,new A.dh())
c3.e=c9
n=A.e([],t.n)
for(c8=$.ie().I(0,c4),c8=new A.a4(c8.a,c8.b,c8.c),p=t.F,m=0;c8.k();){q=c8.d
if(q==null)q=p.a(q)
if(B.a.v(c9,new A.di(q)))continue
if(B.a.v(c6,new A.dj(q)))continue
o=q.b
l=o.index
B.a.j(n,new A.J(m,l))
m=l+o[0].length}B.a.j(n,new A.J(m,c4.length))
k=A.e([],t.gi)
for(c8=n.length,p=A.p(c6),o=p.h("f(1)"),p=p.h("o<1>"),l=p.h("c.E"),j=A.p(c9),i=j.h("f(1)"),j=j.h("o<1>"),h=A.p(c5),g=h.h("f(1)"),f=h.h("o<1>"),e=c3.gbG(),d=h.h("Y?(1)"),h=h.h("a3<1,Y?>"),c=t.hc,b=t.k,a=t.Q,a0=t.Y,s=0;s<n.length;n.length===c8||(0,A.t)(n),++s){a1=n[s]
a2=a1.a
a3=a1.b
if(B.b.E(B.b.u(c4,a2,a3)).length===0)continue
a4=c3.bj(c4,c5,c7,c9,c6,a2,a3)
a5=A.e([a2],a0)
for(a6=1;a6<a4.length;++a6){a7=a4[a6-1]
a8=a4[a6]
a9=new A.o(c9,i.a(new A.dk(a7,a8)),j)
b0=B.a.v(c9,new A.dl(a5,a7))
b1=A.ab(new A.o(c6,o.a(new A.dm(a7,a8)),p),a)
b2=B.a.v(c6,new A.dn(a5,a7))
b3=a8.b
if(b1!=null&&b2)b3=b1.a
a1=!1
if(!a9.gN(0))if(b0){b4=a9.gp(0)
if(!b4.k())A.bW(A.ca())
a1=b4.gm().a<b3}if(a1){b4=a9.gp(0)
if(!b4.k())A.bW(A.ca())
b3=b4.gm().a}B.a.j(a5,b3)}B.a.j(a5,a3)
for(a6=0;b5=a6+1,a1=a5.length,b5<a1;a6=b5){b6={}
b7=b6.a=b6.b=null
if(!(a6<a1))return A.a(a5,a6)
b8=a5[a6]
b9=a5[b5]
b6.b=b8
b6.a=b9
a1=i.a(new A.dp(b6))
c0=A.ab(new A.ad(new A.a3(new A.o(c5,g.a(new A.dq(b6)),f),d.a(e),h),c),b)
c1=b6.b
c2=b6.a
if(a6<a4.length)b7=a4[a6]
a1=A.k7(new A.o(c9,a1,j))
b6=A.q(new A.o(c6,o.a(new A.dr(b6)),p),l)
B.a.j(k,new A.aD(c1,c2,b7,a1.a,c0,b6))}}return k},
bj(a6,a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
t.p.a(a7)
t.ee.a(a8)
t.cV.a(a9)
t.eL.a(b0)
s=t.ga
r=A.e([],s)
for(q=a8.length,p=A.p(a7),o=p.h("f(1)"),p=p.h("o<1>"),n=t.q,m=0;m<a8.length;a8.length===q||(0,A.t)(a8),++m){l=a8[m]
k=l.b
if(k<b1||l.c>b2)continue
if(B.a.v(a9,new A.cL(l)))continue
if(B.a.v(b0,new A.cM(l)))continue
j=A.h2(new A.o(a7,o.a(new A.cN(l,b1)),p),n)
i=j==null
h=i?"":B.b.u(a6,j.c,k)
g=!i&&B.b.E(h).length===0&&B.x.t(0,j.a)
i=l.c
f=B.b.u(a6,k,i)
e=l.a
if(g)k=j.b
d=g&&B.H.t(0,j.a)
B.a.j(r,new A.T(e,k,i,d,e.bZ(f)))}if(r.length===0)return r
B.a.H(r,new A.cO())
c=A.e([],s)
for(q=r.length,m=0;m<r.length;r.length===q||(0,A.t)(r),++m){b=r[m]
if(c.length===0||b.b>=B.a.gJ(c).c)B.a.j(c,b)}q=t.h1
a=A.q(new A.o(c,t.eY.a(new A.cP()),q),q.h("c.E"))
a0=A.e([],s)
a1=new A.cJ(a0)
if(a.length!==0){a1.$1(B.a.a_(a,new A.cQ(),new A.cR(a)))
for(s=a.length,m=0;m<a.length;a.length===s||(0,A.t)(a),++m){b=a[m]
if(b.b>B.a.gA(a0).b&&!b.e)a1.$1(b)}}else{a2={}
a3=B.a.a_(c,new A.cS(),new A.cT(c))
B.a.j(a0,a3)
a2.a=a3.c
for(s=c.length,m=0;m<c.length;c.length===s||(0,A.t)(c),++m){b=c[m]
q=b.b
p=a2.a
if(q<p)continue
a4=B.b.u(a6,p,q)
a5=B.a.v(b0,new A.cU(a2,b))
if(!b.e)q=B.b.E(a4).length===0||a5
else q=!1
if(q){a1.$1(b)
a2.a=b.c}}}return a0},
bu(b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null
t.a0.a(b4)
s=A.e([],t.E)
r=new A.cW()
q=new A.cZ(s,r)
for(p=b4.length,o=t.f3,n=t.n,m=t.d,l=t.d1,k=t.cl,j=t.I,i=b2,h=0;h<b4.length;b4.length===p||(0,A.t)(b4),++h){g=b4[h]
f=g.f
e=A.bc(f)
d=e==null?b2:e.c
c=g.c
if(i==null){i=q.$1(g)
continue}e=A.bc(i.c)
b=e==null?b2:e.c
e=d==null
a=!e
a0=a&&b!=null&&d!==b
if(c!=null){f=i.d
a1=!1
if(f!=null)if(f.a!==c.a.a)if(!c.d)if(g.d==null)if(e)f=c.e||b1.bJ(b3,i).length!==0
else f=a1
else f=a1
else f=a1
else f=a1
else f=a1
if(f){B.a.j(i.a,new A.J(g.a,g.b))
continue}f=!1
if(i.d==null)if(i.f==null||g.d==null)if(!a0)if(!a||b==null||b1.aa(b3,i).length===0)f=!a||b1.aa(b3,i).length===0
if(f){r.$2(i,g)
continue}a2=A.h2(new A.o(s,l.a(new A.cX(c,g)),k),j)
f=a2==null
if(f)a3=b2
else{e=A.bc(a2.c)
a3=e==null?b2:e.c}if(!f)f=!a||a3==null||d===a3
else f=!1
if(f){r.$2(a2,g)
i=a2
continue}i=q.$1(g)
continue}a=g.d
if(a!=null){a1=i.f
a4=!(a1==null||A.aI(a1.R())===A.aI(a.R()))}else a4=!1
a5=B.a.v(f,new A.cY())
f=g.e
a=f==null
if(!a){a1=i.r
a6=a1!=null&&f.b!==a1.b}else a6=!1
a7=a0&&a5&&A.dF([d,b],o).bM(B.ar)
if(a4||a6||a7){a8=new A.N(A.e([],n),A.e([],n),A.e([],m))
r.$2(a8,g)
a9=b1.aa(b3,a8)
if(!e||a9.length!==0||a6){b0=i.d
i=q.$1(g)
f=!1
if(!a6)if(a)if(a5)f=a7||a9.length===0
if(f)i.d=b0
continue}}r.$2(i,g)}return s},
bq(a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=null,a3=A.e([],t.s),a4=A.bc(a8.c),a5=a4==null,a6=a5?a2:a4.c
if(a6==null)a6=B.h
s=a8.d
r=s==null?a2:s.a
q=a8.r
if(r==null&&!a5&&a6!==B.q){s=A.by(t.N)
for(p=a8.a,o=p.length,n=a1.a,m=a7.b,l=q==null,k=!l,j=0;j<p.length;p.length===o||(0,A.t)(p),++j){i=p[j]
h=i.a
for(i=n.aB(B.b.u(m,h,i.b),!0),g=i.length,f=0;f<i.length;i.length===g||(0,A.t)(i),++f){e=i[f]
if(e.d)d=(!k||B.a.t(q.c,e.a.a.toUpperCase()))&&a1.bs(a8,h+e.b,h+e.c)
else d=!1
if(d)s.j(0,e.a.a)}}if(s.a===1)r=s.gA(0)
else{s=!1
if(l){p=a4.c
if(p!==B.q)s=p!==B.h||a4.d}if(s)B.a.j(a3,"predmet")}}c=a8.f
if(c==null)c=B.aJ
if(c.a===B.N)B.a.j(a3,"kdy")
b=a1.b1(a7,a8,r)
a=a8.e
if(b.length===0&&a!=null&&a.e){s=a7.ba(a.b,a.c)
p=A.B("^(?:z|ze|do|na|v|ve|pro|u)\\s+",!1,!1)
b=A.kx(s,p,"",0)}s=q==null?a2:B.a.gJ(B.b.a3(B.b.E(q.b),A.B("\\s+",!0,!1)))
a0=new A.aJ(r,s,a6,"",a5?a2:a4.f,b,c,a3)
a5=a0.bO(A.hS(a0,a1.a))
return new A.aY(a5)},
bs(a,b,c){return B.a.ac(this.e,new A.cV(c,b))},
bJ(a,b){var s,r,q,p,o,n,m,l=b.e,k=l==null?null:l.c
if(k==null)k=0
s=A.hz()
s.d=b.d
s.r=b.r
B.a.D(s.c,b.c)
B.a.D(s.b,b.b)
for(l=b.a,r=l.length,q=s.a,p=0;p<l.length;l.length===r||(0,A.t)(l),++p){o=l[p]
n=o.a
m=o.b
if(m>k)B.a.j(q,new A.J(n>k?n:k,m))}return this.aa(a,s)},
b1(b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=b0.b,a5=b1.d!=null||b1.r!=null||b2!=null,a6=b1.c,a7=A.bc(a6),a8=t.l,a9=A.q(b1.b,a8)
for(s=this.e,r=s.length,q=0;q<s.length;s.length===r||(0,A.t)(s),++q){p=s[q]
a9.push(new A.J(p.a,p.b))}for(s=a6.length,r=a7==null,o=!a5,q=0;q<a6.length;a6.length===s||(0,A.t)(a6),++q){n=a6[q]
m=n.a
l=!1
if(m>=0)if(!n.e){k=n.c
if(k===(r?null:a7.c)||k===B.h||k===B.d)l=n.d||!o||k===B.d}if(l)a9.push(new A.J(m,n.b))}a6=b1.r
if(a6!=null)B.a.D(a9,this.bH(a4,a6))
B.a.H(a9,new A.da())
a6=A.q(b1.a,a8)
B.a.H(a6,new A.db())
j=A.e([],t.n)
for(a8=a6.length,q=0;q<a6.length;a6.length===a8||(0,A.t)(a6),++q){i=a6[q]
s=!1
if(j.length!==0){r=i.a
if(!B.b.t(B.b.u(a4,B.a.gJ(j).b,r),A.B("[\\n\\r]",!0,!1))){s=A.B("^[^a-z0-9]*(?:\\b(?:a|i|plus|potom|pak)\\b)?[^a-z0-9]*$",!0,!1)
r=B.b.u(a4,B.a.gJ(j).b,r)
s=s.b.test(r)}}if(s)B.a.n(j,j.length-1,new A.J(B.a.gJ(j).a,i.b))
else B.a.j(j,i)}a6=t.s
h=A.e([],a6)
g=A.e([],a6)
for(a6=j.length,a8=b0.a,s=b0.c,r=t.F,q=0;q<j.length;j.length===a6||(0,A.t)(j),++q){f={}
o=j[q]
e=o.a
d=o.b
for(o=A.B("\x01+",!0,!1).I(0,B.b.u(a4,e,d)),o=new A.a4(o.a,o.b,o.c);o.k();){c=o.d
m=(c==null?r.a(c):c).b
l=m.index
k=e+l
m=e+(l+m[0].length)
l=s.length
if(!(k>=0&&k<l))return A.a(s,k)
k=s[k]
if(!(m>=0&&m<l))return A.a(s,m)
b=B.b.u(a8,k,s[m])
a=B.b.E(B.b.u(b,1,b.length-1))
if(a.length!==0)B.a.j(h,a)}f.a=e
a0=new A.dc(f,this,b0,a5,g)
for(o=a9.length,m=e,a1=0;a1<a9.length;a9.length===o||(0,A.t)(a9),++a1){l=a9[a1]
a2=l.a
a3=l.b
if(a3<=m||a2>=d)continue
a0.$1(a2)
f.a=a3
m=a3}a0.$1(d)}return B.a.Y(h.length!==0?h:g,", ")},
aa(a,b){return this.b1(a,b,null)},
bH(a,b){var s,r,q,p,o=A.b8(a),n=A.e([],t.n)
for(s=0;s<o.length;++s){if(!b.ah(o[s].a))continue
if(s>0){r=s-1
if(!(r<o.length))return A.a(o,r)
q=B.L.t(0,o[r].a)}else q=!1
r=o.length
if(q){p=s-1
if(!(p>=0&&p<r))return A.a(o,p)
p=o[p].b}else{if(!(s<r))return A.a(o,s)
p=o[s].b}if(!(s<r))return A.a(o,s)
B.a.j(n,new A.J(p,o[s].c))}return n},
bK(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=a.b
for(s=c,r=b;r<s;){q=B.b.u(f,r,s)
p=$.ic().I(0,q)
o=A.q(p,A.z(p).h("c.E"))
if(o.length!==0){p=B.a.gA(o).b
n=p.index
if(n===0)r+=n+p[0].length
else s=r+n
continue}m=A.b8(q)
if(m.length===0)break
l=B.a.gA(m)
k=B.a.gJ(m)
p=l.c
n=q.length
if(p<n){if(!(p>=0))return A.a(q,p)
j=q[p]==="."}else j=!1
i=!1
if(l.b===0)if(!j){h=l.a
if(B.I.t(0,h)||B.aq.t(0,h))i=!(d&&h==="do")}if(i){r+=p
continue}if(k.c===n&&B.I.t(0,k.a)){s=r+k.b
continue}break}if(r<s){p=A.B("[a-z0-9\x01]",!0,!1)
n=B.b.u(f,r,s)
p=!p.b.test(n)}else p=!0
if(p)return""
p=B.b.E(a.ba(r,s))
n=A.B("\\s+",!0,!1)
g=A.kv(p,n," ")
if(B.b.G(g,"(")&&B.b.ae(g,")")===g.length-1)g=B.b.E(B.b.u(g,1,g.length-1))
p=A.B("^\\d+$",!0,!1)
return p.b.test(g)?"":g}}
A.dw.prototype={
$1(a){return t.hh.a(a).a},
$S:54}
A.d8.prototype={
$1(a){var s,r,q,p,o
for(s=this.a,r=this.b,q=this.c;p=s.b,p<a;++s.b){o=s.a
if(!(p>=0&&p<o.length))return A.a(o,p)
r.a+=o[p]
B.a.j(q,p)}},
$S:18}
A.d7.prototype={
$1(a){return t.k.a(a).ah(this.a.a)},
$S:11}
A.d1.prototype={
$1(a){return!1},
$S:17}
A.dd.prototype={
$1(a){var s
t.Q.a(a)
s=this.a
return s.b.index<a.b&&s.gL()>a.a},
$S:1}
A.de.prototype={
$1(a){var s
t.Q.a(a)
s=this.a
return s.b.index<a.b&&s.gL()>a.a},
$S:1}
A.df.prototype={
$2(a,b){var s=t.Q
return B.c.B(s.a(a).a,s.a(b).a)},
$S:63}
A.d2.prototype={
$1(a){return t.Q.a(a).c===this.a},
$S:1}
A.d3.prototype={
$1(a){return t.Q.a(a).d},
$S:1}
A.d4.prototype={
$1(a){t.Q.a(a)
return a.c===B.h&&a.d},
$S:1}
A.d5.prototype={
$1(a){return t.Q.a(a).f!=null},
$S:1}
A.d6.prototype={
$0(){return B.a.gA(this.a.a)},
$S:62}
A.d9.prototype={
$1(a){return t.k.a(a).ah(this.a.a)},
$S:11}
A.ds.prototype={
$1(a){var s=this,r=s.b,q=A.p(r),p=A.ab(new A.o(r,q.h("f(1)").a(new A.dt(a)),q.h("o<1>")),t.q)
if(p==null)return!1
r=p.a
return B.x.t(0,r)||B.at.t(0,r)||B.a.v(s.c,new A.du(a))||B.a.v(s.d,new A.dv(a))||s.a.aZ(p)!=null},
$S:17}
A.dt.prototype={
$1(a){return t.q.a(a).b===this.a},
$S:8}
A.du.prototype={
$1(a){var s
t.Q.a(a)
if(a.a===this.a)s=!a.e||a.c!==B.h
else s=!1
return s},
$S:1}
A.dv.prototype={
$1(a){return t.r.a(a).b===this.a},
$S:6}
A.dg.prototype={
$1(a){var s
t.R.a(a)
s=this.a
return a.b<=s.b.index||a.a>=s.gL()},
$S:2}
A.dh.prototype={
$2(a,b){var s=t.R
return B.c.B(s.a(a).a,s.a(b).a)},
$S:16}
A.di.prototype={
$1(a){var s
t.R.a(a)
s=this.a
return s.b.index<a.b&&s.gL()>a.a},
$S:2}
A.dj.prototype={
$1(a){var s
t.Q.a(a)
s=this.a
return s.b.index<a.b&&s.gL()>a.a},
$S:1}
A.dk.prototype={
$1(a){t.R.a(a)
return a.a>=this.a.c&&a.b<=this.b.b},
$S:2}
A.dl.prototype={
$1(a){t.R.a(a)
return a.c!=null&&a.a>=B.a.gJ(this.a)&&a.b<=this.b.b},
$S:2}
A.dm.prototype={
$1(a){t.Q.a(a)
return a.d&&a.a>=this.a.c&&a.b<=this.b.b},
$S:1}
A.dn.prototype={
$1(a){t.Q.a(a)
return a.a>=B.a.gJ(this.a)&&a.b<=this.b.b},
$S:1}
A.dp.prototype={
$1(a){var s
t.R.a(a)
s=this.a
return a.a>=s.b&&a.b<=s.a},
$S:2}
A.dq.prototype={
$1(a){var s
t.q.a(a)
s=this.a
return a.b>=s.b&&a.c<=s.a},
$S:8}
A.dr.prototype={
$1(a){var s
t.Q.a(a)
s=this.a
return a.a>=s.b&&a.b<=s.a},
$S:1}
A.cL.prototype={
$1(a){var s
t.R.a(a)
s=this.a
return s.b<a.b&&s.c>a.a},
$S:2}
A.cM.prototype={
$1(a){var s
t.Q.a(a)
s=this.a
return s.b<a.b&&s.c>a.a},
$S:1}
A.cN.prototype={
$1(a){t.q.a(a)
return a.c<=this.a.b&&a.b>=this.b},
$S:8}
A.cO.prototype={
$2(a,b){var s,r=t.b
r.a(a)
r.a(b)
r=a.b
s=b.b
return r!==s?B.c.B(r,s):B.c.B(b.c,a.c)},
$S:51}
A.cP.prototype={
$1(a){return t.b.a(a).d},
$S:7}
A.cJ.prototype={
$1(a){var s=this.a
if(B.a.ac(s,new A.cK(a)))B.a.j(s,a)},
$S:39}
A.cK.prototype={
$1(a){return t.b.a(a).a.a!==this.a.a.a},
$S:7}
A.cQ.prototype={
$1(a){return!t.b.a(a).e},
$S:7}
A.cR.prototype={
$0(){return B.a.gA(this.a)},
$S:19}
A.cS.prototype={
$1(a){return!t.b.a(a).e},
$S:7}
A.cT.prototype={
$0(){return B.a.gA(this.a)},
$S:19}
A.cU.prototype={
$1(a){t.Q.a(a)
return a.a>=this.a.a&&a.b<=this.b.b},
$S:1}
A.cW.prototype={
$2(a,b){var s
B.a.j(a.a,new A.J(b.a,b.b))
B.a.D(a.c,b.f)
if(a.f==null)a.f=b.d
if(a.r==null)a.r=b.e
s=b.c
if(s!=null){if(a.d==null)a.d=s.a
if(a.e==null)a.e=s
B.a.j(a.b,new A.J(s.b,s.c))}},
$S:35}
A.cZ.prototype={
$1(a){var s=A.hz()
B.a.j(this.a,s)
this.b.$2(s,a)
return s},
$S:32}
A.cX.prototype={
$1(a){var s
t.I.a(a)
s=a.d
s=s==null?null:s.a
return s===this.a.a.a&&A.iK(a.f,this.b.d)},
$S:28}
A.cY.prototype={
$1(a){return t.Q.a(a).d},
$S:1}
A.d_.prototype={
$1(a){return t.I.a(a).f},
$S:27}
A.d0.prototype={
$1(a){return A.bc(t.I.a(a).c)},
$S:34}
A.cV.prototype={
$1(a){t.R.a(a)
return this.a<=a.a||this.b>=a.b},
$S:2}
A.da.prototype={
$2(a,b){var s=t.l
return B.c.B(s.a(a).a,s.a(b).a)},
$S:24}
A.db.prototype={
$2(a,b){var s=t.l
return B.c.B(s.a(a).a,s.a(b).a)},
$S:24}
A.dc.prototype={
$1(a){var s,r=this,q=r.a.a
if(a>q){s=r.b.bK(r.c,q,a,!r.d)
if(s.length!==0)B.a.j(r.e,s)}},
$S:18}
A.am.prototype={
a8(){return"ItemType."+this.b}}
A.a1.prototype={
a8(){return"WhenKind."+this.b}}
A.m.prototype={
R(){var s=this,r=s.a,q=A.ch(["typ",r.c],t.N,t.z)
switch(r.a){case 1:case 4:case 5:q.n(0,"pocet",s.b)
break
case 2:q.n(0,"dny",s.c)
break
case 3:r=s.d
r=(r==null?1:r)-1
if(!(r>=0&&r<7))return A.a(B.v,r)
q.n(0,"den",B.v[r])
r=s.e
q.n(0,"posun_tydnu",r==null?0:r)
break
case 7:q.n(0,"den",s.f)
q.n(0,"mesic",s.r)
q.n(0,"rok",s.w)
break
case 8:q.n(0,"volno",s.y)
r=s.b
q.n(0,"pocet",r==null?1:r)
break
case 9:q.n(0,"volno",s.y)
break
default:break}r=s.x
if(r!=null)q.n(0,"cas",r)
return q},
i(a){return A.aI(this.R())}}
A.aJ.prototype={
ab(a,b,c,d,e){var s,r,q,p,o,n=this
t.bk.a(e)
if(a)s=null
else s=b==null?n.a:b
r=c==null?n.b:c
q=d==null?n.d:d
p=n.e
o=e==null?n.w:e
return new A.aJ(s,r,n.c,q,p,n.f,n.r,o)},
bQ(a,b,c,d){return this.ab(a,b,null,c,d)},
bN(a){return this.ab(!1,null,a,null,null)},
bP(a,b){return this.ab(!1,a,null,b,null)},
bO(a){return this.ab(!1,null,null,a,null)},
R(){var s=this
return A.ch(["predmet",s.a,"ucitel",s.b,"typ",s.c.b,"nazev",s.d,"popis",s.f,"kdy",s.r.R(),"nejasnosti",s.w],t.N,t.z)},
i(a){return A.aI(this.R())}}
A.fn.prototype={
$2(a,b){var s=A.j(A.i(this.a),a,31,b,0)
return s.V(0-A.c5(B.c.a2(A.ao(s),7),0,0,0,0).a)},
$S:25}
A.n.prototype={
ga6(){var s,r,q,p=A.bn(this.a),o=this.b
if(o==null)s="cel\xfd den"
else{r=B.b.M(B.c.i(A.W(o)),2,"0")
q=this.c
q.toString
s=""+A.V(o)+":"+r+"\u2013"+(""+A.V(q)+":"+B.b.M(B.c.i(A.W(q)),2,"0"))}return p+" \xb7 "+s},
F(a,b){if(b==null)return!1
return b instanceof A.n&&b.a.F(0,this.a)&&J.as(b.b,this.b)&&J.as(b.c,this.c)},
gC(a){return A.cj(this.a,this.b,this.c,B.i)},
i(a){var s=this.e
return s==null?this.ga6():this.ga6()+" ("+s+")"}}
A.bD.prototype={
a8(){return"ResolveStatus."+this.b}}
A.x.prototype={
i(a){var s=this
return"Resolution("+s.a.i(0)+", "+A.r(s.f)+", "+A.r(s.b)+", alt="+A.r(s.c)+", warn="+A.r(s.d)+", needsSubject="+s.e+")"}}
A.dK.prototype={
c1(a,b){var s,r,q,p,o,n,m,l,k,j,i=this,h=a.a,g=h==null?null:h.toUpperCase()
h=i.a
s=h.c3(a.b)
r=t.s
q=A.e([],r)
p=g==null
if(!p&&s!=null&&!B.a.t(s.c,g.toUpperCase()))B.a.j(q,s.b+" neu\u010d\xed "+g+" (u\u010d\xed "+B.a.Y(s.c,", ")+").")
if(p&&s!=null){p=s.c
o=A.p(p)
n=o.h("o<1>")
p=A.q(new A.o(p,o.h("f(1)").a(h.gbW()),n),n.h("c.E"))
p.$flags=1
m=p
p=m.length
if(p===1)g=B.a.gA(m)
else if(p>1){h=a.r
h=i.ao(i.bB(s,m,h,b),h,null,b)
return new A.x(h.a,h.b,h.c,h.d,h.e,h.f,s)}}p=g==null
if(!p&&!h.b6(g)){h=a.r
l=i.au(h,b)
r=A.e(["P\u0159edm\u011bt "+g+" nen\xed v rozvrhu."],r)
B.a.D(r,l.d)
return i.ao(new A.x(B.e,l.b,l.c,r,!0,null,s),h,g,b)}h=a.r
l=p?i.au(h,b):i.aX(g,h,b)
if(p)k=B.a.t(a.w,"predmet")||l.e
else k=!1
j=k&&l.a===B.f?B.e:l.a
if(q.length!==0&&j===B.f)j=B.o
r=A.q(q,t.N)
B.a.D(r,l.d)
return i.ao(new A.x(j,l.b,l.c,r,k,g,s),h,g,b)},
bB(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
t.dy.a(b)
s=A.bi(t.N,t.aH)
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.t)(b),++q){p=b[q]
s.n(0,p,this.aX(p,a0,a1))}o=B.a.gJ(B.b.a3(B.b.E(a.b),A.B("\\s+",!0,!1)))
if(B.as.t(0,a0.a)){r=s.$ti.h("aT<1,2>")
n=r.h("o<c.E>")
m=A.q(new A.o(new A.aT(s,r),r.h("f(c.E)").a(new A.dR()),n),n.h("c.E"))
s=m.length
if(s===1)return new A.x(B.f,B.a.gA(m).b.b,B.a.gA(m).b.c,B.k,!1,B.a.gA(m).a,c)
if(s>1){r=A.by(t._)
for(n=t.f,q=0;q<m.length;m.length===s||(0,A.t)(m),++q){l=m[q]
k=A.e([],n)
j=l.b
i=j.b
if(i!=null)k.push(i)
B.a.D(k,j.c)
r.D(0,k)}s=A.q(r,r.$ti.c)
B.a.H(s,A.fK())
return new A.x(B.e,c,s,A.e([o+" ten den u\u010d\xed v\xedc p\u0159edm\u011bt\u016f \u2013 vyber hodinu."],t.s),!1,c,c)}s=this.au(a0,a1).b
h=s==null?c:s.a
if(h==null)h=A.j(A.i(a1),A.l(a1),A.k(a1),0,0)
g=A.by(t._)
for(s=b.length,r=this.a,n=t.U,k=a1.a,j=a1.b,q=0;q<b.length;b.length===s||(0,A.t)(b),++q){p=b[q]
f=r.bb(p,h)
if(f!=null){i=f.b
e=i.a
if(e<=k)i=e===k&&i.b>j
else i=!0}else i=!1
if(i){i=f.b
g.j(0,new A.n(A.j(A.i(i),A.l(i),A.k(i),0,0),i,f.c,f,"hodina p\u0159ed"))}d=A.ab(r.W(p,A.j(A.i(h),A.l(h),A.k(h)+1,A.V(h),A.W(h))),n)
if(d!=null){i=d.b
g.j(0,new A.n(A.j(A.i(i),A.l(i),A.k(i),0,0),i,d.c,d,"hodina po"))}}s=A.q(g,g.$ti.c)
B.a.H(s,A.fK())
B.a.j(s,new A.n(A.j(A.i(h),A.l(h),A.k(h),0,0),c,c,c,"celodenn\xed polo\u017eka"))
return new A.x(B.e,c,s,A.e([o+" "+A.bn(h)+" neu\u010d\xed \u2013 vyber hodinu."],t.s),!1,c,c)}r=A.by(t._)
for(s=new A.aV(s,s.r,s.e,s.$ti.h("aV<2>"));s.k();){n=s.d
k=n.b
if(k!=null)r.j(0,k)
else{n=n.c
k=A.p(n)
j=new A.aK(n,0,1,k.h("aK<1>"))
j.aj(n,0,1,k.c)
r.D(0,j)}}g=A.q(r,r.$ti.c)
B.a.H(g,A.fK())
return new A.x(B.e,c,g,A.e([o+" u\u010d\xed "+B.a.Y(b,", ")+" \u2013 vyber p\u0159edm\u011bt."],t.s),!1,c,c)},
aX(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=null,a="\u017d\xe1dn\xe1 dal\u0161\xed hodina ",a0="nejblizsi",a1="Takov\xe9 volno nenalezeno.",a2=A.j(A.i(a5),A.l(a5),A.k(a5),0,0)
switch(a4.a.a){case 0:return c.aV(a3,a5,1)
case 1:s=a4.b
return c.aV(a3,a5,B.c.b3(s==null?1:s,1,100))
case 2:s=a4.c
r=s==null
q=A.a7(a2,r?0:s)
return c.a9(a3,q,a5,(r?0:s)===0)
case 3:p=a4.d
if(p==null)return c.K(a3,a5,"Nezn\xe1m\xfd den v t\xfddnu.")
s=a4.e
if((s==null?0:s)>=1){r=A.fl(a5)
s.toString
return c.bx(a3,A.a7(r,7*s+p-1),a5)}for(s=c.a,o=0;o<=7;++o){q=A.j(A.i(a2),A.l(a2),A.k(a2)+o,A.V(a2),A.W(a2))
if(A.ao(q)!==p)continue
r=o===0
if(r){n=s.S(a3,q)
m=A.p(n)
if(!new A.o(n,m.h("f(1)").a(new A.dT(a5)),m.h("o<1>")).gp(0).k())continue}return c.a9(a3,q,a5,r)}return c.K(a3,a5,"Den se nepoda\u0159ilo ur\u010dit.")
case 4:s=a4.b
q=A.a7(a2,s==null?0:s)
r=c.a
l=r.S(a3,q)
if(l.length!==0)return c.av(l,B.a.gA(l))
k=A.ab(r.W(a3,A.a7(q,1)),t.U)
if(k==null)return c.K(a3,a5,a+a3+".")
r=k.b
n=A.j(A.i(r),A.l(r),A.k(r),0,0)
m=k.c
return new A.x(B.o,new A.n(n,r,m,k,b),A.e([new A.n(A.j(A.i(r),A.l(r),A.k(r),0,0),r,m,k,b),new A.n(A.j(A.i(q),A.l(q),A.k(q),0,0),b,b,b,"p\u0159esn\u011b za "+A.r(s)+" dn\xed")],t.f),A.e([A.bn(q)+" "+c.aU(a3,q)+", vybr\xe1na nejbli\u017e\u0161\xed dal\u0161\xed hodina."],t.s),!1,b,b)
case 5:j=a4.b
if(j==null)j=1
if(j<=0)return c.b_(a3,a5)
i=A.a7(A.fl(a5),7*j)
for(s=c.a,h=0;h<7;++h){l=s.S(a3,A.j(A.i(i),A.l(i),A.k(i)+h,A.V(i),A.W(i)))
if(l.length!==0){s=B.a.gA(l)
t.w.a(l)
r=s.b
n=A.j(A.i(r),A.l(r),A.k(r),0,0)
m=A.p(l)
g=m.h("u<1,n>")
m=A.q(new A.u(l,m.h("n(1)").a(A.cE()),g),g.h("w.E"))
return new A.x(B.f,new A.n(n,r,s.c,s,b),m,B.k,!1,b,b)}}k=A.ab(s.W(a3,A.a7(i,7)),t.U)
if(k==null)return c.K(a3,a5,a+a3+".")
s=k.b
r=A.j(A.i(s),A.l(s),A.k(s),0,0)
n=k.c
return new A.x(B.o,new A.n(r,s,n,k,b),A.e([new A.n(A.j(A.i(s),A.l(s),A.k(s),0,0),s,n,k,b)],t.f),A.e(["V t\xfddnu od "+A.bn(i)+" hodina "+a3+" nen\xed"+c.bv(i)+", vybr\xe1na nejbli\u017e\u0161\xed dal\u0161\xed."],t.s),!1,b,b)
case 6:return c.b_(a3,a5)
case 7:q=A.hg(a4,a2)
if(q==null){s=a4.r
return c.K(a3,a5,"Neplatn\xe9 datum "+A.r(a4.f)+". "+A.r(s==null?"":s))}return c.a9(a3,q,a5,q.F(0,a2))
case 8:s=c.a
r=a4.y
f=s.b9(r==null?a0:r,a2)
if(f==null)return c.K(a3,a5,a1)
r=a4.b
j=B.c.b3(r==null?1:r,1,50)
s=s.W(a3,f.b.V(8634e7))
s=A.eh(s,j+2,s.$ti.h("c.E"))
l=A.q(s,A.z(s).h("c.E"))
s=l.length
if(s<j)return c.K(a3,a5,"Hodina "+a3+" po volnu nenalezena.")
r=j-1
if(!(r>=0))return A.a(l,r)
r=l[r]
s=r.b
n=A.j(A.i(s),A.l(s),A.k(s),0,0)
m=A.p(l)
g=m.h("u<1,n>")
m=A.q(new A.u(l,m.h("n(1)").a(A.cE()),g),g.h("w.E"))
return new A.x(B.f,new A.n(n,s,r.c,r,b),m,B.k,!1,b,b)
case 9:s=c.a
r=a4.y
f=s.aG(r==null?a0:r,a2,!0)
if(f==null)return c.K(a3,a5,a1)
e=s.aH(a3,f.a,200)
if(e==null||!e.b.X(a5))return c.K(a3,a5,"P\u0159ed volnem ("+f.c+") u\u017e hodina "+a3+" nen\xed.")
r=e.b
d=s.aH(a3,r,30)
s=A.j(A.i(r),A.l(r),A.k(r),0,0)
n=e.c
m=A.e([new A.n(A.j(A.i(r),A.l(r),A.k(r),0,0),r,n,e,b)],t.f)
if(d!=null&&d.b.X(a5)){g=d.b
m.push(new A.n(A.j(A.i(g),A.l(g),A.k(g),0,0),g,d.c,d,b))}return new A.x(B.f,new A.n(s,r,n,e,b),m,B.k,!1,b,b)
case 10:return c.K(a3,a5,"Kdy? Vyber term\xedn.")}},
aV(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=null
A.aq(c)
s=this.a
r=s.W(a,b)
r=A.eh(r,c+2,r.$ti.h("c.E"))
q=A.q(r,A.z(r).h("c.E"))
r=q.length
if(r<c)return this.K(a,b,"Hodina "+a+" nenalezena.")
p=c-1
if(!(p>=0))return A.a(q,p)
o=q[p]
p=o.b
n=s.S(a,A.j(A.i(p),A.l(p),A.k(p),0,0))
s=A.j(A.i(p),A.l(p),A.k(p),0,0)
r=A.by(t._)
for(m=n.length,l=0;l<n.length;n.length===m||(0,A.t)(n),++l){k=n[l]
j=k.b
r.j(0,new A.n(A.j(A.i(j),A.l(j),A.k(j),0,0),j,k.c,k,i))}for(m=q.length,l=0;l<q.length;q.length===m||(0,A.t)(q),++l){k=q[l]
j=k.b
r.j(0,new A.n(A.j(A.i(j),A.l(j),A.k(j),0,0),j,k.c,k,i))}r=A.q(r,r.$ti.c)
return new A.x(B.f,new A.n(s,p,o.c,o,i),r,B.k,!1,i,i)},
b_(a,b){var s,r,q=A.a7(A.fl(b),6),p=this.a,o=p.aC(a,b,7).a_(0,new A.dV(q),new A.dW())
if(o!==$.fQ()){s=o.b
return this.av(p.S(a,A.j(A.i(s),A.l(s),A.k(s),0,0)),o)}p=p.W(a,b)
p=A.eh(p,3,p.$ti.h("c.E"))
r=A.q(p,A.z(p).h("c.E"))
p=A.p(r)
s=p.h("u<1,n>")
p=A.q(new A.u(r,p.h("n(1)").a(A.cE()),s),s.h("w.E"))
return new A.x(B.e,null,p,A.e(["Tento t\xfdden u\u017e hodina "+a+" nen\xed."],t.s),!1,null,null)},
a9(a,b,c,d){var s,r,q,p,o=null,n=this.a,m=n.S(a,b)
if(m.length!==0){s=B.a.gA(m)
return this.av(m,d?B.a.a_(m,new A.dP(c),new A.dQ(m)):s)}r=n.bb(a,b)
q=A.ab(n.W(a,A.a7(b,1)),t.U)
n=A.e([],t.f)
if(r!=null&&r.b.X(c)){p=r.b
n.push(new A.n(A.j(A.i(p),A.l(p),A.k(p),0,0),p,r.c,r,"nejbli\u017e\u0161\xed hodina p\u0159ed"))}if(q!=null){p=q.b
n.push(new A.n(A.j(A.i(p),A.l(p),A.k(p),0,0),p,q.c,q,"nejbli\u017e\u0161\xed hodina po"))}n.push(new A.n(A.j(A.i(b),A.l(b),A.k(b),0,0),o,o,o,"celodenn\xed polo\u017eka"))
return new A.x(B.e,o,n,A.e([A.bn(b)+" "+this.aU(a,b)+"."],t.s),!1,o,o)},
bx(a,b,c){return this.a9(a,b,c,!1)},
av(a,b){var s,r,q,p
t.w.a(a)
s=b.b
r=A.j(A.i(s),A.l(s),A.k(s),0,0)
q=A.p(a)
p=q.h("u<1,n>")
q=A.q(new A.u(a,q.h("n(1)").a(A.cE()),p),p.h("w.E"))
return new A.x(B.f,new A.n(r,s,b.c,b,null),q,B.k,!1,null,null)},
K(a,b,c){var s,r,q=this.a.W(a,b)
q=A.eh(q,3,q.$ti.h("c.E"))
s=A.q(q,A.z(q).h("c.E"))
q=A.p(s)
r=q.h("u<1,n>")
q=A.q(new A.u(s,q.h("n(1)").a(A.cE()),r),r.h("w.E"))
return new A.x(B.e,null,q,A.e([c],t.s),!1,null,null)},
aU(a,b){var s=this.a.a1(b)
if(s!=null)return"je volno ("+s.c+")"
return"nen\xed hodina "+a},
bv(a){var s,r,q
for(s=this.a,r=0;r<7;++r){q=s.a1(A.j(A.i(a),A.l(a),A.k(a)+r,A.V(a),A.W(a)))
if(q!=null)return" ("+q.c+")"}return""},
au(a,b){var s,r,q,p,o,n,m,l,k="nejblizsi",j=A.j(A.i(b),A.l(b),A.k(b),0,0),i=new A.dU()
switch(a.a.a){case 0:case 1:return B.G
case 2:s=a.c
return i.$1(A.a7(j,s==null?0:s))
case 3:r=a.d
if(r==null)r=A.ao(j)
s=a.e
if((s==null?0:s)>=1){q=A.fl(b)
s.toString
return i.$1(A.a7(q,7*s+r-1))}for(p=1;p<=7;++p){o=A.j(A.i(j),A.l(j),A.k(j)+p,A.V(j),A.W(j))
if(A.ao(o)===r)return i.$1(o)}return B.G
case 4:s=a.b
return i.$1(A.a7(j,s==null?0:s))
case 5:s=a.b
return i.$1(A.a7(j,7*(s==null?1:s)))
case 6:return B.ao
case 7:o=A.hg(a,j)
if(o==null){s=a.r
return new A.x(B.e,null,B.n,A.e(["Neplatn\xe9 datum "+A.r(a.f)+". "+A.r(s==null?"":s)],t.s),!1,null,null)}return i.$1(o)
case 8:s=this.a
q=a.y
n=s.b9(q==null?k:q,j)
if(n==null)return B.F
o=A.a7(n.b,1)
q=a.b
m=q==null
l=1
for(;;){if(!(l<(m?1:q)))break
if(A.ao(o)<=5&&s.a1(o)==null)++l
o=A.j(A.i(o),A.l(o),A.k(o)+1,A.V(o),A.W(o))}for(;;){if(!!(A.ao(o)<=5&&s.a1(o)==null))break
o=A.j(A.i(o),A.l(o),A.k(o)+1,A.V(o),A.W(o))}return i.$1(o)
case 9:s=this.a
q=a.y
n=s.aG(q==null?k:q,j,!0)
if(n==null)return B.F
o=A.a7(n.a,-1)
for(;;){if(!!(A.ao(o)<=5&&s.a1(o)==null))break
o=A.j(A.i(o),A.l(o),A.k(o)+-1,A.V(o),A.W(o))}return i.$1(o)
case 10:return B.ap}},
ao(a,b,c,d){var s,r,q,p,o,n=null,m=a.b,l=a.a,k=A.q(a.d,t.N),j=a.c,i=A.i1(b.x)
if(i!=null){s=m==null?n:m.a
if(s==null)s=j.length!==0?B.a.gJ(j).a:n
if(s!=null){r=s.V(A.c5(0,i.a,0,0,i.b).a)
if(c==null)q=n
else{p=this.a.S(c,s)
o=A.p(p)
q=A.ab(new A.o(p,o.h("f(1)").a(new A.dL(r)),o.h("o<1>")),t.U)}if(q!=null){p=q.b
m=new A.n(A.j(A.i(p),A.l(p),A.k(p),0,0),p,q.c,q,n)}else{p=r.V(27e8)
m=new A.n(A.j(A.i(r),A.l(r),A.k(r),0,0),r,p,n,"zadan\xfd \u010das")}if(l===B.e&&!a.e)l=k.length===0?B.f:B.o
p=A.dF([m],t._)
p.D(0,j)
j=A.q(p,p.$ti.c)}}p=A.e([],t.ey)
o=m==null
if(!o)p.push(m.a)
if(o){o=A.p(j)
B.a.D(p,new A.u(j,o.h("F(1)").a(new A.dM()),o.h("u<1,F>")))}if(B.a.v(p,new A.dN(d))){B.a.j(k,"Term\xedn je v minulosti.")
if(l===B.f)l=B.o}if(B.a.v(p,new A.dO(this))){B.a.j(k,"Term\xedn je mimo \u0161koln\xed rok (kon\u010d\xed "+A.bn(this.a.a)+").")
if(l===B.f)l=B.o}return new A.x(l,m,j,k,a.e,a.f,a.r)}}
A.dR.prototype={
$1(a){return t.J.a(a).b.a===B.f},
$S:26}
A.dT.prototype={
$1(a){return t.U.a(a).b.X(this.a)},
$S:5}
A.dV.prototype={
$1(a){var s=t.U.a(a).b
return!A.j(A.i(s),A.l(s),A.k(s),0,0).X(this.a)},
$S:5}
A.dW.prototype={
$0(){return $.fQ()},
$S:22}
A.dP.prototype={
$1(a){return t.U.a(a).b.X(this.a)},
$S:5}
A.dQ.prototype={
$0(){return B.a.gA(this.a)},
$S:22}
A.dU.prototype={
$1(a){var s=null
return new A.x(B.f,new A.n(A.j(A.i(a),A.l(a),A.k(a),0,0),s,s,s,s),B.n,B.k,!1,s,s)},
$S:29}
A.dS.prototype={
$1(a){var s,r=this.a,q=!0
if(r>=1)if(r<=12){q=this.b
q=q<1||q>31}if(q)return null
q=this.b
s=A.j(a,r,q,0,0)
return A.l(s)===r&&A.k(s)===q?s:null},
$S:30}
A.dL.prototype={
$1(a){return t.U.a(a).b.F(0,this.a)},
$S:5}
A.dM.prototype={
$1(a){return t._.a(a).a},
$S:31}
A.dN.prototype={
$1(a){var s=this.a
return t.e.a(a).ag(A.j(A.i(s),A.l(s),A.k(s),0,0))},
$S:21}
A.dO.prototype={
$1(a){return t.e.a(a).X(this.a.a.a)},
$S:21}
A.bL.prototype={
a8(){return"WeekParity."+this.b}}
A.ai.prototype={
c2(a){var s
switch(this.r.a){case 0:s=!0
break
case 1:s=(a&1)===1
break
case 2:s=(a&1)===0
break
default:s=null}return s}}
A.dC.prototype={
$1(a){var s=A.i1(a)
if(s==null)throw A.h(A.bd("Neplatn\xfd \u010das hodiny: "+a,null))
return s.a*60+s.b},
$S:33}
A.L.prototype={
F(a,b){if(b==null)return!1
return b instanceof A.L&&b.b.F(0,this.b)&&b.a.d===this.a.d},
gC(a){return A.cj(this.b,this.a.d,B.i,B.i)},
i(a){var s=this.b,r=this.c
return this.a.d+" "+A.bn(s)+" "+(""+A.V(s)+":"+B.b.M(B.c.i(A.W(s)),2,"0"))+"\u2013"+(""+A.V(r)+":"+B.b.M(B.c.i(A.W(r)),2,"0"))}}
A.Y.prototype={
ah(a){var s,r=A.Z(A.D(a)),q=A.dF([B.a.gJ(B.b.a3(B.b.E(this.b),A.B("\\s+",!0,!1)))],t.N)
q.D(0,this.d)
s=q.$ti
return new A.aQ(q,s.h("b(1)").a(A.kz()),s.h("aQ<1,b>")).v(0,new A.ej(r))}}
A.ei.prototype={
$1(a){return A.D(a).toUpperCase()},
$S:20}
A.ej.prototype={
$1(a){return A.fM(this.a,A.D(a),4)},
$S:4}
A.aa.prototype={}
A.cp.prototype={
c3(a){var s,r,q,p,o,n
if(a==null||B.b.E(a).length===0)return null
s=A.b8(A.Z(a))
r=A.p(s)
q=r.h("u<1,b>")
p=A.q(new A.u(s,r.h("b(1)").a(new A.e3()),q),q.h("w.E"))
for(s=this.d,r=s.length,o=0;o<s.length;s.length===r||(0,A.t)(s),++o){n=s[o]
if(B.a.v(p,n.gb8()))return n}return null},
c4(a){var s=A.b8(A.Z(a)),r=A.p(s),q=r.h("u<1,b>"),p=A.q(new A.u(s,r.h("b(1)").a(new A.e4()),q),q.h("w.E"))
s=this.d
r=A.p(s)
q=r.h("o<1>")
s=A.q(new A.o(s,r.h("f(1)").a(new A.e5(p)),q),q.h("c.E"))
return s},
aG(a,b,c){var s,r,q,p,o,n,m,l,k,j=A.q(this.c,t.v)
B.a.H(j,new A.e0())
for(s=j.length,r=b.a,q=a==="nejblizsi",p=b.b,o=0;o<s;++o){n=j[o]
if(q){m=n.d
l=m!=="svatek"&&m!=="bakalari"}else l=n.d===a
if(!l)continue
if(c){m=n.a
k=m.a
if(k<=r)m=k===r&&m.b>p
else m=!0}else{m=n.b
k=m.a
if(k>=r)m=k===r&&m.b<p
else m=!0
m=!m}if(m)return n}return null},
b9(a,b){return this.aG(a,b,!1)},
a1(a){var s,r,q,p,o,n,m,l
for(s=this.c,r=s.length,q=0;q<s.length;s.length===r||(0,A.t)(s),++q){p=s[q]
o=A.j(A.i(a),A.l(a),A.k(a),0,0)
n=p.a
m=o.a
l=n.a
if(m>=l)n=m===l&&o.b<n.b
else n=!0
if(!n){n=p.b
l=n.a
if(m<=l)n=m===l&&o.b>n.b
else n=!0
n=!n}else n=!1
if(n)return p}return null},
b6(a){return B.a.v(this.b,new A.e_(A.D(a)))},
be(a){var s,r,q,p,o,n,m,l=A.j(A.i(a),A.l(a),A.k(a),0,0)
B.a8.l(0,l)
if(this.a1(l)!=null)return B.a3
s=A.j(A.i(l),A.l(l),A.k(l),0,0).V(A.c5(4-A.ao(l),0,0,0,0).a)
r=A.j(A.i(s),1,1,0,0)
q=B.c.T(B.c.T(A.c5(0,0,s.b-r.b,s.a-r.a,0).a,864e8),7)+1
p=A.e([],t.C)
for(r=this.b,o=r.length,n=0;n<r.length;r.length===o||(0,A.t)(r),++n){m=r[n]
if(m.a!==A.ao(l)||!m.c2(q))continue
B.a.j(p,new A.L(m,l.V(6e7*m.b),l.V(6e7*m.c)))}B.a.H(p,new A.e1())
return p},
S(a,b){var s=this.be(b),r=A.p(s),q=r.h("o<1>")
s=A.q(new A.o(s,r.h("f(1)").a(new A.e2(a)),q),q.h("c.E"))
return s},
aC(a,b,c){return new A.bl(this.bV(a,b,c),t.a7)},
W(a,b){return this.aC(a,b,400)},
bV(a,b,c){var s=this
return function(){var r=a,q=b,p=c
var o=0,n=1,m=[],l,k,j,i,h,g,f,e,d,a0
return function $async$aC(a1,a2,a3){if(a2===1){m.push(a3)
o=n}for(;;)switch(o){case 0:a0=A.j(A.i(q),A.l(q),A.k(q),0,0)
l=q.a,k=q.b,j=0
case 2:if(!(j<=p)){o=4
break}i=s.S(r,a0),h=i.length,g=0
case 5:if(!(g<i.length)){o=7
break}f=i[g]
e=f.b
d=e.a
if(d<=l)e=d===l&&e.b>k
else e=!0
o=e?8:9
break
case 8:o=10
return a1.b=f,1
case 10:case 9:case 6:i.length===h||(0,A.t)(i),++g
o=5
break
case 7:a0=A.j(A.i(a0),A.l(a0),A.k(a0)+1,A.V(a0),A.W(a0))
case 3:++j
o=2
break
case 4:return 0
case 1:return a1.c=m.at(-1),3}}}},
aH(a,b,c){var s,r,q,p,o,n,m,l,k,j=A.j(A.i(b),A.l(b),A.k(b),0,0)
for(s=b.a,r=b.b,q=0;q<=c;++q){p=this.S(a,j)
o=A.p(p).h("bE<1>")
n=new A.bE(p,o)
for(p=new A.aW(n,n.gq(0),o.h("aW<w.E>")),o=o.h("w.E");p.k();){m=p.d
if(m==null)m=o.a(m)
l=m.b
k=l.a
if(k>=s)l=k===s&&l.b<r
else l=!0
if(l)return m}j=A.j(A.i(j),A.l(j),A.k(j)+-1,A.V(j),A.W(j))}return null},
bb(a,b){return this.aH(a,b,60)}}
A.dX.prototype={
$1(a){return A.iT(t.P.a(a))},
$S:36}
A.dY.prototype={
$1(a){var s=J.hZ(a),r=A.fz(A.D(s.l(a,"od"))),q=A.fz(A.D(s.l(a,"do"))),p=A.al(s.l(a,"nazev"))
if(p==null)p="Volno"
s=A.al(s.l(a,"druh"))
return new A.aa(r,q,p,s==null?"":s)},
$S:37}
A.dZ.prototype={
$1(a){return A.j3(t.P.a(a))},
$S:38}
A.e3.prototype={
$1(a){return t.q.a(a).a},
$S:10}
A.e4.prototype={
$1(a){return t.q.a(a).a},
$S:10}
A.e5.prototype={
$1(a){return B.a.v(this.a,t.k.a(a).gb8())},
$S:11}
A.e0.prototype={
$2(a,b){var s=t.v
return s.a(a).a.B(0,s.a(b).a)},
$S:40}
A.e_.prototype={
$1(a){return t.bH.a(a).d===this.a.toUpperCase()},
$S:41}
A.e1.prototype={
$2(a,b){var s=t.U
return s.a(a).b.B(0,s.a(b).b)},
$S:42}
A.e2.prototype={
$1(a){return t.U.a(a).a.d===this.a.toUpperCase()},
$S:5}
A.aL.prototype={
R(){var s,r=this,q=A.bi(t.N,t.z)
q.n(0,"kod",r.a)
q.n(0,"nazev",r.b)
q.n(0,"zobrazeni",r.c)
q.n(0,"notion",r.d)
s=r.r
if(s.length!==0)q.n(0,"popis",s)
q.n(0,"aliasy",r.e)
q.n(0,"temata",r.f)
return q},
bZ(a){return B.a.v(this.f,new A.ef(a))},
gbU(){var s,r=this.c
if(A.Z(r).length===0)s=""
else{r=A.Z(r)
if(0>=r.length)return A.a(r,0)
s=r[0]}return B.J.t(0,s)?"ze":"z"}}
A.ef.prototype={
$1(a){return A.fM(this.a,A.Z(A.D(a)),4)},
$S:4}
A.X.prototype={}
A.e7.prototype={
gbk(){var s,r,q,p,o,n=this,m=n.b
if(m===$){s=A.bi(t.N,t.fA)
for(r=n.a,q=r.length,p=0;p<r.length;r.length===q||(0,A.t)(r),++p){o=r[p]
s.n(0,o.a.toUpperCase(),o)}n.b!==$&&A.fL()
n.b=s
m=s}return m},
b2(a){return a==null?null:this.gbk().l(0,B.b.E(a).toUpperCase())},
aB(a,b){var s,r,q,p,o,n,m=A.b8(A.Z(a)),l=t.V,k=A.e([],l),j=A.e([],l)
for(l=this.a,s=l.length,r=0;r<l.length;l.length===s||(0,A.t)(l),++r){q=l[r]
for(p=q.e,o=p.length,n=0;n<p.length;p.length===o||(0,A.t)(p),++n)B.a.D(k,this.aS(m,p[n],q,!1))
for(p=q.f,o=p.length,n=0;n<p.length;p.length===o||(0,A.t)(p),++n)B.a.D(j,this.aS(m,p[n],q,!0))}l=A.q(new A.o(k,t.cL.a(new A.ea(new A.ec(j))),t.bp),t.r)
if(b)B.a.D(l,j)
B.a.H(l,new A.eb())
return l},
b5(a){return this.aB(a,!1)},
bT(a){var s=this.b5(a),r=A.p(s)
return new A.u(s,r.h("b(1)").a(new A.ee()),r.h("u<1,b>")).c5(0)},
aS(a,b,c,d){var s,r,q,p,o,n,m,l
t.p.a(a)
s=A.b8(A.Z(b))
r=A.p(s)
q=r.h("u<1,b>")
p=A.q(new A.u(s,r.h("b(1)").a(new A.e9()),q),q.h("w.E"))
if(p.length===0)return B.a4
o=A.e([],t.V)
for(n=0;n+p.length<=a.length;++n){l=0
for(;;){if(!(l<p.length)){m=!0
break}s=n+l
if(!(s<a.length))return A.a(a,s)
s=a[s]
r=p[l]
q=r.length<=7?2:4
if(!A.fM(s.a,r,q)){m=!1
break}++l}if(m){s=a.length
if(!(n<s))return A.a(a,n)
r=a[n]
q=n+p.length-1
if(!(q>=0&&q<s))return A.a(a,q)
B.a.j(o,new A.X(c,r.b,a[q].c,d))}}return o}}
A.e8.prototype={
$1(a){var s,r,q,p,o,n,m
t.P.a(a)
s=A.D(a.l(0,"kod"))
r=A.D(a.l(0,"nazev"))
q=A.al(a.l(0,"zobrazeni"))
if(q==null)q=A.D(a.l(0,"kod"))
p=A.al(a.l(0,"notion"))
if(p==null)p=A.D(a.l(0,"kod"))
o=t.g
n=o.a(a.l(0,"aliasy"))
if(n==null)n=B.m
m=t.N
n=A.ci(n,!0,m)
o=o.a(a.l(0,"temata"))
o=A.ci(o==null?B.m:o,!0,m)
m=A.al(a.l(0,"popis"))
return new A.aL(s,r,q,p,n,o,m==null?"":m)},
$S:43}
A.ec.prototype={
$1(a){return B.a.v(this.a,new A.ed(a))},
$S:6}
A.ed.prototype={
$1(a){var s,r,q,p
t.r.a(a)
s=this.a
if(a.a.a!==s.a.a){r=a.c
q=a.b
p=s.c
s=s.b
s=r-q>p-s&&q<=s&&r>=p}else s=!1
return s},
$S:6}
A.ea.prototype={
$1(a){return!this.a.$1(t.r.a(a))},
$S:6}
A.eb.prototype={
$2(a,b){var s=t.r
return B.c.B(s.a(a).b,s.a(b).b)},
$S:44}
A.ee.prototype={
$1(a){return t.r.a(a).a.a},
$S:68}
A.e9.prototype={
$1(a){return t.q.a(a).a},
$S:10}
A.a0.prototype={
i(a){return this.a}}
A.ey.prototype={
$1(a){var s,r
t.F.a(a)
s=a.b
if(0>=s.length)return A.a(s,0)
r=s[0]
r.toString
return new A.a0(r,s.index,a.gL())},
$S:46}
A.M.prototype={}
A.ff.prototype={
$2(a,b){return B.a.ac(this.a,new A.fg(b,a))},
$S:47}
A.fg.prototype={
$1(a){t.R.a(a)
return this.a<=a.a||this.b>=a.b},
$S:2}
A.eG.prototype={
$4$page$vague(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h
t.bE.a(b)
for(s=this.a,r=A.B("(?<![a-z0-9#])"+a,!0,!1).I(0,s),r=new A.a4(r.a,r.b,r.c),q=this.c,p=this.b,o=t.F,n=!d;r.k();){m=r.d
if(m==null)m=o.a(m)
l=m.b
k=l.index
l=k+l[0].length
if(!p.$2(k,l))continue
if(c){j=$.fP()
i=B.b.u(s,0,k)
j=j.b.test(i)}else j=!1
if(j)continue
h=b.$1(m)
if(h==null&&n)continue
B.a.j(q,new A.M(k,l,h,null))}},
$2(a,b){return this.$4$page$vague(a,b,!1,!1)},
$3$page(a,b,c){return this.$4$page$vague(a,b,c,!1)},
$3$vague(a,b,c){return this.$4$page$vague(a,b,!1,c)},
$S:48}
A.fe.prototype={
$3(a,b,c){var s=null,r=!0
if(a>=1)if(a<=31)if(b!=null)r=b<1||b>12
else r=!1
return r?s:new A.m(B.y,s,s,s,s,a,b,c,s,s)},
$2(a,b){return this.$3(a,b,null)},
$S:49}
A.fi.prototype={
$1(a){return a==null?null:A.I(a)},
$S:50}
A.eJ.prototype={
$1(a){var s,r,q=a.b
if(3>=q.length)return A.a(q,3)
s=q[3]
s.toString
s=A.I(s)
if(2>=q.length)return A.a(q,2)
r=q[2]
r.toString
r=A.I(r)
if(1>=q.length)return A.a(q,1)
q=q[1]
q.toString
return this.a.$3(s,r,A.I(q))},
$S:3}
A.eK.prototype={
$1(a){var s,r,q=a.b
if(1>=q.length)return A.a(q,1)
s=q[1]
s.toString
s=A.I(s)
if(2>=q.length)return A.a(q,2)
r=q[2]
r.toString
r=A.I(r)
if(3>=q.length)return A.a(q,3)
return this.a.$3(s,r,this.b.$1(q[3]))},
$S:3}
A.eL.prototype={
$1(a){var s,r,q=a.b
if(1>=q.length)return A.a(q,1)
s=q[1]
s.toString
s=A.I(s)
if(2>=q.length)return A.a(q,2)
r=q[2]
r.toString
r=A.I(r)
if(3>=q.length)return A.a(q,3)
return this.a.$3(s,r,this.b.$1(q[3]))},
$S:3}
A.eW.prototype={
$1(a){var s,r,q=a.b
if(1>=q.length)return A.a(q,1)
s=q[1]
s.toString
s=A.I(s)
if(2>=q.length)return A.a(q,2)
r=q[2]
r.toString
r=A.hM(r)
if(3>=q.length)return A.a(q,3)
return this.a.$3(s,r,this.b.$1(q[3]))},
$S:3}
A.f6.prototype={
$1(a){var s,r,q=a.b
if(1>=q.length)return A.a(q,1)
s=B.w.l(0,q[1])
if(s==null)s=0
if(2>=q.length)return A.a(q,2)
r=q[2]
r.toString
r=B.w.l(0,r)
r.toString
if(3>=q.length)return A.a(q,3)
q=q[3]
q.toString
return this.a.$2(s+r,A.hM(q))},
$S:3}
A.eH.prototype={
$2(a,b){var s,r,q,p,o,n,m,l,k
t.b2.a(b)
for(s=A.B("(?<![a-z0-9#])"+a,!0,!1).I(0,this.a),s=new A.a4(s.a,s.b,s.c),r=this.c,q=this.b,p=t.F;s.k();){o=s.d
if(o==null)o=p.a(o)
n=o.b
m=n.index
n=m+n[0].length
if(!q.$2(m,n))continue
l=b.$1(o)
if(l==null||l.a>23||l.b>59)continue
k=new A.eI()
B.a.j(r,new A.M(m,n,null,A.r(k.$1(l.a))+":"+A.r(k.$1(l.b))))}},
$S:52}
A.eI.prototype={
$1(a){return B.b.M(B.c.i(a),2,"0")},
$S:53}
A.f8.prototype={
$1(a){var s,r=a.b
if(1>=r.length)return A.a(r,1)
s=r[1]
s.toString
s=A.I(s)
if(2>=r.length)return A.a(r,2)
r=r[2]
r.toString
return new A.J(s,A.I(r))},
$S:15}
A.f9.prototype={
$1(a){var s,r=a.b
if(1>=r.length)return A.a(r,1)
s=r[1]
s.toString
s=A.I(s)
if(2>=r.length)return A.a(r,2)
r=r[2]
r.toString
return new A.J(s,A.I(r))},
$S:15}
A.fa.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=a.b
if(1>=k.length)return A.a(k,1)
s=k[1]
s.toString
r=A.I(s)
if(r<1)return null
q=a.gL()
s=this.a
p=s.length
for(;;){if(q<p){if(!(q>=0))return A.a(s,q)
o=s[q]===" "}else o=!1
if(!o)break;++q}o=k.length
if(2>=o)return A.a(k,2)
if(k[2]==null){if(3>=o)return A.a(k,3)
n=k[3]!=null}else n=!0
if(q<p){o=A.B("[a-z0-9]",!0,!1)
if(!(q>=0&&q<p))return A.a(s,q)
s=s[q]
m=!o.b.test(s)}else m=!0
if(!n&&!m&&!this.b.$1(q))return null
if(3>=k.length)return A.a(k,3)
k=k[3]
s=k
if(!B.b.t(s==null?"":s,"rano")){k=k
l=B.b.t(k==null?"":k,"dopol")}else l=!0
return new A.J(r<7&&!l?r+12:r,0)},
$S:55}
A.fb.prototype={
$1(a){var s,r=a.b
if(1>=r.length)return A.a(r,1)
s=r[1]
s.toString
s=A.I(s)
if(2>=r.length)return A.a(r,2)
r=r[2]
r.toString
return this.a.$2(s,A.I(r))},
$S:3}
A.fc.prototype={
$1(a){var s=null,r=a.b
if(1>=r.length)return A.a(r,1)
r=r[1]
r.toString
return new A.m(B.az,s,s,s,s,s,s,s,s,A.hH(r))},
$S:0}
A.fd.prototype={
$1(a){var s,r=null,q=a.b,p=q.length
if(1>=p)return A.a(q,1)
s=q[1]
if(s==null)s=""
if(2>=p)return A.a(q,2)
q=q[2]
q.toString
q=A.hH(q)
if(B.b.G(s,"druh"))p=2
else p=s==="treti"?3:1
return new A.m(B.ay,p,r,r,r,r,r,r,r,q)},
$S:0}
A.eM.prototype={
$1(a){return B.aL},
$S:0}
A.eN.prototype={
$1(a){var s=null,r=a.b
if(1>=r.length)return A.a(r,1)
r=r[1]
r.toString
return new A.m(B.P,A.ex(r),s,s,s,s,s,s,s,s)},
$S:0}
A.eO.prototype={
$1(a){return B.Q},
$S:0}
A.eP.prototype={
$1(a){return B.aI},
$S:0}
A.eQ.prototype={
$1(a){return B.aA},
$S:0}
A.eR.prototype={
$1(a){return B.aC},
$S:0}
A.fh.prototype={
$2$next(a,b){var s=null,r=B.a.ae(B.a7,B.b.u(a,0,2)),q=b?1:0
return new A.m(B.l,s,s,r+1,q,s,s,s,s,s)},
$1(a){return this.$2$next(a,!1)},
$S:57}
A.eS.prototype={
$1(a){var s,r,q=a.b,p=q.length
if(2>=p)return A.a(q,2)
s=q[2]
s.toString
r=q[1]
if(!B.b.G(r==null?"":r,"pristi")){if(3>=p)return A.a(q,3)
q=q[3]!=null}else q=!0
return this.a.$2$next(s,q)},
$S:0}
A.eT.prototype={
$1(a){var s,r=a.b
if(1>=r.length)return A.a(r,1)
s=r[1]
s.toString
r=r[0]
r.toString
return this.a.$2$next(s,B.b.G(r,"pristi"))},
$S:0}
A.eU.prototype={
$1(a){return B.aF},
$S:0}
A.eV.prototype={
$1(a){return B.aG},
$S:0}
A.eX.prototype={
$1(a){return B.aE},
$S:0}
A.eY.prototype={
$1(a){var s=null,r=a.b
if(1>=r.length)return A.a(r,1)
r=r[1]
r.toString
return new A.m(B.z,A.ex(r),s,s,s,s,s,s,s,s)},
$S:0}
A.eZ.prototype={
$1(a){var s=null,r=a.b
if(1>=r.length)return A.a(r,1)
r=r[1]
r.toString
return new A.m(B.z,A.ex(r),s,s,s,s,s,s,s,s)},
$S:0}
A.f_.prototype={
$1(a){var s=null,r=a.b
if(1>=r.length)return A.a(r,1)
r=r[1]
r.toString
return new A.m(B.r,A.ex(r),s,s,s,s,s,s,s,s)},
$S:0}
A.f0.prototype={
$1(a){return B.aD},
$S:0}
A.f1.prototype={
$1(a){return B.aB},
$S:0}
A.f2.prototype={
$1(a){return B.aK},
$S:0}
A.f3.prototype={
$1(a){return B.aH},
$S:0}
A.f4.prototype={
$1(a){return null},
$S:14}
A.f5.prototype={
$1(a){return null},
$S:14}
A.f7.prototype={
$2(a,b){var s=t.R
return B.c.B(s.a(a).a,s.a(b).a)},
$S:16}
A.ez.prototype={
$1(a){return t.R.a(a).c},
$S:59}
A.eA.prototype={
$1(a){return t.R.a(a).d},
$S:60}
A.eE.prototype={
$1(a){var s=this.a
if(s==null)s=a
else s=new A.m(a.a,a.b,a.c,a.d,a.e,a.f,a.r,a.w,s,a.y)
return s},
$S:61}
A.eB.prototype={
$1(a){return t.h.a(a).a===B.y},
$S:9}
A.eC.prototype={
$1(a){return t.h.a(a).a===B.l},
$S:9}
A.eD.prototype={
$1(a){var s=t.h.a(a).a
return s===B.r||s===B.O},
$S:9}
A.fj.prototype={
$1(a){return A.r(a.l(0,1))+A.r(a.l(0,2))+"e "+A.r(a.l(0,3))},
$S:12}
A.ew.prototype={
$1(a){return A.D(a)!=="predmet"},
$S:4}
A.fk.prototype={
$3(a,b,c){A.D(a)
A.D(b)
A.D(c)
return B.p.b4(A.i3(a,A.h_(b+"Z"),t.j.a(B.p.aA(c,null))),null)},
$S:64};(function aliases(){var s=J.aH.prototype
s.bf=s.i})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._static_1,q=hunkHelpers._instance_1u,p=hunkHelpers.installStaticTearOff
s(J,"jH","iP",65)
r(A,"jU","jV",12)
r(A,"kc","jx",66)
q(A.c7.prototype,"gbG","aZ",58)
p(A,"cE",1,null,["$2$note","$1"],["hk",function(a){return A.hk(a,null)}],67,0)
s(A,"fK","iZ",45)
q(A.Y.prototype,"gb8","ah",4)
q(A.cp.prototype,"gbW","b6",4)
r(A,"kz","Z",20)})();(function inheritance(){var s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.y,null)
r(A.y,[A.fs,J.c9,A.bF,J.aO,A.E,A.e6,A.c,A.aW,A.bz,A.b0,A.bI,A.bM,A.ap,A.bp,A.aB,A.aw,A.ek,A.dH,A.aF,A.U,A.dD,A.bx,A.aV,A.bw,A.bg,A.bO,A.a4,A.cr,A.cB,A.ak,A.cw,A.cC,A.bQ,A.cz,A.b1,A.c1,A.c3,A.ep,A.F,A.aP,A.em,A.ck,A.bG,A.en,A.dx,A.aj,A.aX,A.cn,A.aZ,A.aY,A.K,A.T,A.aD,A.N,A.es,A.c7,A.m,A.aJ,A.n,A.x,A.dK,A.ai,A.L,A.Y,A.aa,A.cp,A.aL,A.X,A.e7,A.a0,A.M])
r(J.c9,[J.cc,J.bs,J.bh,J.be,J.aG])
r(J.bh,[J.aH,J.v])
r(J.aH,[J.dI,J.aA,J.bt])
s(J.cb,A.bF)
s(J.dy,J.v)
r(J.be,[J.br,J.cd])
r(A.E,[A.cg,A.bJ,A.ce,A.ct,A.co,A.cv,A.bv,A.bY,A.at,A.bK,A.bH,A.c2])
r(A.c,[A.A,A.a3,A.o,A.b_,A.ad,A.bN,A.cu,A.cA,A.bl])
r(A.A,[A.w,A.aU,A.dE,A.aT])
r(A.w,[A.aK,A.u,A.bE,A.cy])
s(A.aQ,A.a3)
s(A.bq,A.b_)
r(A.ap,[A.bj,A.bk])
s(A.J,A.bj)
s(A.H,A.bk)
s(A.ah,A.bp)
r(A.aw,[A.bb,A.bP])
r(A.bb,[A.a9,A.aS])
s(A.bA,A.bJ)
r(A.aF,[A.c_,A.c0,A.cs,A.cH,A.cI,A.dw,A.d8,A.d7,A.d1,A.dd,A.de,A.d2,A.d3,A.d4,A.d5,A.d9,A.ds,A.dt,A.du,A.dv,A.dg,A.di,A.dj,A.dk,A.dl,A.dm,A.dn,A.dp,A.dq,A.dr,A.cL,A.cM,A.cN,A.cP,A.cJ,A.cK,A.cQ,A.cS,A.cU,A.cZ,A.cX,A.cY,A.d_,A.d0,A.cV,A.dc,A.dR,A.dT,A.dV,A.dP,A.dU,A.dS,A.dL,A.dM,A.dN,A.dO,A.dC,A.ei,A.ej,A.dX,A.dY,A.dZ,A.e3,A.e4,A.e5,A.e_,A.e2,A.ef,A.e8,A.ec,A.ed,A.ea,A.ee,A.e9,A.ey,A.fg,A.eG,A.fe,A.fi,A.eJ,A.eK,A.eL,A.eW,A.f6,A.eI,A.f8,A.f9,A.fa,A.fb,A.fc,A.fd,A.eM,A.eN,A.eO,A.eP,A.eQ,A.eR,A.fh,A.eS,A.eT,A.eU,A.eV,A.eX,A.eY,A.eZ,A.f_,A.f0,A.f1,A.f2,A.f3,A.f4,A.f5,A.ez,A.eA,A.eE,A.eB,A.eC,A.eD,A.fj,A.ew,A.fk])
r(A.cs,[A.cq,A.ba])
r(A.U,[A.au,A.cx])
s(A.bu,A.au)
s(A.bR,A.cv)
s(A.aC,A.bP)
r(A.c0,[A.dG,A.eq,A.df,A.dh,A.cO,A.cW,A.da,A.db,A.fn,A.e0,A.e1,A.eb,A.ff,A.eH,A.f7])
s(A.cf,A.bv)
s(A.dz,A.c1)
r(A.c3,[A.dB,A.dA])
s(A.eo,A.ep)
r(A.c_,[A.cG,A.d6,A.cR,A.cT,A.dW,A.dQ])
r(A.at,[A.bC,A.c8])
r(A.em,[A.am,A.a1,A.bD,A.bL])})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{d:"int",hU:"double",af:"num",b:"String",f:"bool",aX:"Null",S:"List",y:"Object",ac:"Map",bf:"JSObject"},mangledNames:{},types:["m(G)","f(K)","f(M)","m?(G)","f(b)","f(L)","f(X)","f(T)","f(a0)","f(m)","b(a0)","f(Y)","b(an)","d(b?)","aX(G)","+(d,d)(G)","d(M,M)","f(d)","~(d)","T()","b(b)","f(F)","L()","~(y?,y?)","d(+(d,d),+(d,d))","F(d,d)","f(aj<b,x>)","m?(N)","f(N)","x(F)","F?(d)","F(n)","N(aD)","d(b)","K?(N)","~(N,aD)","ai(@)","aa(@)","Y(@)","~(T)","d(aa,aa)","f(ai)","d(L,L)","aL(@)","d(X,X)","d(n,n)","a0(G)","f(d,d)","~(b,m?(G){page:f,vague:f})","m?(d,d?[d?])","d?(b?)","d(T,T)","~(b,+(d,d)?(G))","b(d)","aJ(aY)","+(d,d)?(G)","0&()","m(b{next:f})","Y?(a0)","m?(M)","b?(M)","m(m)","K()","d(K,K)","b(b,b,b)","d(@,@)","@(@)","n(L{note:b?})","b(X)"],arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.J&&a.b(c.a)&&b.b(c.b),"5;":a=>b=>b instanceof A.H&&A.ks(a,b.a)}}
A.jl(v.typeUniverse,JSON.parse('{"bt":"aH","dI":"aH","aA":"aH","cc":{"f":[],"ay":[]},"bs":{"ay":[]},"bh":{"bf":[]},"aH":{"bf":[]},"v":{"S":["1"],"A":["1"],"bf":[],"c":["1"]},"cb":{"bF":[]},"dy":{"v":["1"],"S":["1"],"A":["1"],"bf":[],"c":["1"]},"aO":{"C":["1"]},"be":{"af":[],"a8":["af"]},"br":{"d":[],"af":[],"a8":["af"],"ay":[]},"cd":{"af":[],"a8":["af"],"ay":[]},"aG":{"b":[],"a8":["b"],"cl":[],"ay":[]},"cg":{"E":[]},"A":{"c":["1"]},"w":{"A":["1"],"c":["1"]},"aK":{"w":["1"],"A":["1"],"c":["1"],"w.E":"1","c.E":"1"},"aW":{"C":["1"]},"a3":{"c":["2"],"c.E":"2"},"aQ":{"a3":["1","2"],"A":["2"],"c":["2"],"c.E":"2"},"bz":{"C":["2"]},"u":{"w":["2"],"A":["2"],"c":["2"],"w.E":"2","c.E":"2"},"o":{"c":["1"],"c.E":"1"},"b0":{"C":["1"]},"b_":{"c":["1"],"c.E":"1"},"bq":{"b_":["1"],"A":["1"],"c":["1"],"c.E":"1"},"bI":{"C":["1"]},"ad":{"c":["1"],"c.E":"1"},"bM":{"C":["1"]},"bE":{"w":["1"],"A":["1"],"c":["1"],"w.E":"1","c.E":"1"},"J":{"bj":[],"ap":[]},"H":{"bk":[],"ap":[]},"bp":{"ac":["1","2"]},"ah":{"bp":["1","2"],"ac":["1","2"]},"bN":{"c":["1"],"c.E":"1"},"aB":{"C":["1"]},"bb":{"aw":["1"],"A":["1"],"c":["1"]},"a9":{"bb":["1"],"aw":["1"],"A":["1"],"c":["1"]},"aS":{"bb":["1"],"aw":["1"],"A":["1"],"c":["1"]},"bA":{"E":[]},"ce":{"E":[]},"ct":{"E":[]},"aF":{"aR":[]},"c_":{"aR":[]},"c0":{"aR":[]},"cs":{"aR":[]},"cq":{"aR":[]},"ba":{"aR":[]},"co":{"E":[]},"au":{"U":["1","2"],"fu":["1","2"],"ac":["1","2"],"U.K":"1","U.V":"2"},"aU":{"A":["1"],"c":["1"],"c.E":"1"},"bx":{"C":["1"]},"dE":{"A":["1"],"c":["1"],"c.E":"1"},"aV":{"C":["1"]},"aT":{"A":["aj<1,2>"],"c":["aj<1,2>"],"c.E":"aj<1,2>"},"bw":{"C":["aj<1,2>"]},"bu":{"au":["1","2"],"U":["1","2"],"fu":["1","2"],"ac":["1","2"],"U.K":"1","U.V":"2"},"bj":{"ap":[]},"bk":{"ap":[]},"bg":{"fx":[],"cl":[]},"bO":{"G":[],"an":[]},"cu":{"c":["G"],"c.E":"G"},"a4":{"C":["G"]},"cr":{"an":[]},"cA":{"c":["an"],"c.E":"an"},"cB":{"C":["an"]},"cv":{"E":[]},"bR":{"E":[]},"bQ":{"C":["1"]},"bl":{"c":["1"],"c.E":"1"},"aC":{"aw":["1"],"h9":["1"],"A":["1"],"c":["1"]},"b1":{"C":["1"]},"U":{"ac":["1","2"]},"aw":{"A":["1"],"c":["1"]},"bP":{"aw":["1"],"A":["1"],"c":["1"]},"cx":{"U":["b","@"],"ac":["b","@"],"U.K":"b","U.V":"@"},"cy":{"w":["b"],"A":["b"],"c":["b"],"w.E":"b","c.E":"b"},"bv":{"E":[]},"cf":{"E":[]},"F":{"a8":["F"]},"aP":{"a8":["aP"]},"d":{"af":[],"a8":["af"]},"S":{"A":["1"],"c":["1"]},"af":{"a8":["af"]},"fx":{"cl":[]},"G":{"an":[]},"b":{"a8":["b"],"cl":[]},"bY":{"E":[]},"bJ":{"E":[]},"at":{"E":[]},"bC":{"E":[]},"c8":{"E":[]},"bK":{"E":[]},"bH":{"E":[]},"c2":{"E":[]},"ck":{"E":[]},"bG":{"E":[]},"cn":{"C":["d"]},"aZ":{"j1":[]}}'))
A.jk(v.typeUniverse,JSON.parse('{"A":1,"bP":1,"c1":2,"c3":2}'))
var u={o:"po pr\xe1zdnin\xe1ch p\xedsemka z \u010de\u0161tiny romantismus",k:"pristi stredu pisemka z databazi, SQL joiny",j:"za dv\u011b hodiny elektra zkou\u0161en\xed z kondenzatoru",l:"z\xedtra test z matiky a do p\xe1tku \xfakol do n\u011bm\u010diny cvi\u010den\xed 5"}
var t=(function rtii(){var s=A.ar
return{c:s("a8<@>"),t:s("ah<b,d>"),M:s("a9<b>"),e:s("F"),B:s("aP"),O:s("A<@>"),D:s("E"),Z:s("aR"),v:s("aa"),f3:s("am"),hf:s("c<@>"),ey:s("v<F>"),C:s("v<L>"),gE:s("v<ac<b,b>>"),aX:s("v<ac<b,y?>>"),n:s("v<+(d,d)>"),G:s("v<aY>"),s:s("v<b>"),V:s("v<X>"),f:s("v<n>"),u:s("v<M>"),ga:s("v<T>"),d:s("v<K>"),gi:s("v<aD>"),E:s("v<N>"),o:s("v<@>"),Y:s("v<d>"),T:s("bs"),m:s("bf"),W:s("bt"),bH:s("ai"),U:s("L"),w:s("S<L>"),dy:s("S<b>"),ee:s("S<X>"),cV:s("S<M>"),p:s("S<a0>"),eL:s("S<K>"),a0:s("S<aD>"),j:s("S<@>"),bW:s("S<d>"),J:s("aj<b,x>"),P:s("ac<b,@>"),eO:s("ac<@,@>"),bn:s("u<N,K?>"),a:s("aX"),K:s("y"),gT:s("kL"),bQ:s("+()"),l:s("+(d,d)"),F:s("G"),aH:s("x"),hh:s("aY"),N:s("b"),gQ:s("b(an)"),fA:s("aL"),r:s("X"),k:s("Y"),_:s("n"),R:s("M"),q:s("a0"),dm:s("ay"),ak:s("aA"),h:s("m"),bp:s("o<X>"),h1:s("o<T>"),cl:s("o<N>"),eJ:s("ad<b>"),hc:s("ad<Y>"),x:s("ad<m>"),aV:s("ad<K>"),b:s("T"),a7:s("bl<L>"),Q:s("K"),I:s("N"),y:s("f"),cL:s("f(X)"),eY:s("f(T)"),d1:s("f(N)"),i:s("hU"),z:s("@"),S:s("d"),eH:s("h1<aX>?"),an:s("bf?"),bk:s("S<b>?"),g:s("S<@>?"),fF:s("ac<@,@>?"),X:s("y?"),b2:s("+(d,d)?(G)"),A:s("b?"),aY:s("b(an)?"),ec:s("m?"),bE:s("m?(G)"),L:s("cz?"),b9:s("K?(N)"),fQ:s("f?"),cD:s("hU?"),h6:s("d?"),cg:s("af?"),H:s("af"),cA:s("~(b,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.T=J.c9.prototype
B.a=J.v.prototype
B.c=J.br.prototype
B.A=J.be.prototype
B.b=J.aG.prototype
B.U=J.bh.prototype
B.R=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.p=new A.dz()
B.S=new A.ck()
B.i=new A.e6()
B.d=new A.am(0,"test")
B.h=new A.am(1,"ukol")
B.u=new A.am(2,"odevzdat")
B.j=new A.am(3,"projekt")
B.q=new A.am(4,"jine")
B.V=new A.dA(null)
B.W=new A.dB(null)
B.M=new A.bL(0,"any")
B.X=new A.ai(1,0,0,"",B.M)
B.B=s(["po","\xfat","st","\u010dt","p\xe1","so","ne"],t.s)
B.Z=s([B.u,B.d,B.j,B.h,B.q],A.ar("v<am>"))
B.v=s(["pondeli","utery","streda","ctvrtek","patek","sobota","nedele"],t.s)
B.C=s(["zitra","zejtra","pozitri","pozejtri","dneska","pondeli","utery","streda","stredu","stredy","ctvrtek","ctvrtka","ctvrtku","patek","patku","sobota","sobotu","nedele","nedeli","pristi","priste","prespristi","dalsi","hodina","hodinu","hodiny","tyden","tydne","tydny","tydnu","prazdninach","prazdninami","vanocich","vanoci","vanoce","jarnich","velikonocich","test","testu","pisemka","pisemku","pisemky","piseme","zkouseni","ctvrtletka","ctvrtletku","proverka","diktat","ukol","ukoly","domaci","odevzdat","odevzdani","projekt","referat","prezentace","prezentaci","cviceni","prinest","precist","vypracovat","dodelat","udelat"],t.s)
B.a0=s(["dal\u0161\xed hodinu PSI p\xed\u0161u test z DHCP",u.l,"ve st\u0159edu p\xed\u0161eme u Rollera","odevzdat refer\xe1t z ob\u010danky 15.1.","test z DHCP",'za t\xfdden projekt z webovek "formul\xe1\u0159"',u.o,u.j,"\xfakol",u.k,"dnes odevzdat protokol z elektra v 10:45","ctvrtletka z anglictny","dal\u0161\xed hodinu PSI p\xed\u0161u test z DHCP",u.l,"ve st\u0159edu p\xed\u0161eme u Rollera","odevzdat refer\xe1t z ob\u010danky 15.1.","test z DHCP",'za t\xfdden projekt z webovek "formul\xe1\u0159"',u.o,u.j,"\xfakol",u.k,"dnes odevzdat protokol z elektra v 10:45","ctvrtletka z anglictny","dal\u0161\xed hodinu PSI p\xed\u0161u test z DHCP",u.l,"ve st\u0159edu p\xed\u0161eme u Rollera","odevzdat refer\xe1t z ob\u010danky 15.1.","test z DHCP",'za t\xfdden projekt z webovek "formul\xe1\u0159"',u.o,u.j,"\xfakol",u.k,"dnes odevzdat protokol z elektra v 10:45","ctvrtletka z anglictny"],t.s)
B.a3=s([],t.C)
B.k=s([],t.s)
B.a4=s([],t.V)
B.n=s([],t.f)
B.a5=s([],t.u)
B.m=s([],t.o)
B.a2=s([],A.ar("v<y?>"))
B.a7=s(["po","ut","st","ct","pa","so","ne"],t.s)
B.aa={jeden:0,jednu:1,jedna:2,jedno:3,dva:4,dve:5,tri:6,ctyri:7,pet:8,sest:9,sedm:10,osm:11,devet:12,deset:13,jedenact:14,dvanact:15,trinact:16,ctrnact:17,patnact:18,dvacet:19,tricet:20}
B.D=new A.ah(B.aa,[1,1,1,1,2,2,3,4,5,6,7,8,9,10,11,12,13,14,15,20,30],t.t)
B.al={led:0,unor:1,brez:2,dub:3,kvet:4,cerven:5,cervn:6,cervenc:7,srp:8,zari:9,rij:10,listopad:11,prosin:12}
B.E=new A.ah(B.al,[1,2,3,4,5,6,6,7,8,9,10,11,12],t.t)
B.ae={}
B.a8=new A.ah(B.ae,[],A.ar("ah<F,S<L>>"))
B.ah={prvniho:0,druheho:1,tretiho:2,ctvrteho:3,pateho:4,sesteho:5,sedmeho:6,osmeho:7,devateho:8,desateho:9,jedenacteho:10,dvanacteho:11,trinacteho:12,ctrnacteho:13,patnacteho:14,sestnacteho:15,sedmnacteho:16,osmnacteho:17,devatenacteho:18,dvacateho:19,tricateho:20}
B.w=new A.ah(B.ah,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30],t.t)
B.af={"\xe1":0,"\u010d":1,"\u010f":2,"\xe9":3,"\u011b":4,"\xed":5,"\u0148":6,"\xf3":7,"\u0159":8,"\u0161":9,"\u0165":10,"\xfa":11,"\u016f":12,"\xfd":13,"\u017e":14,"\xe4":15,"\xf6":16,"\xfc":17,"\u013a":18,"\u013e":19,"\u0155":20,"\xf4":21}
B.a9=new A.ah(B.af,["a","c","d","e","e","i","n","o","r","s","t","u","u","y","z","a","o","u","l","l","r","o"],A.ar("ah<b,b>"))
B.an=new A.J(null,!1)
B.e=new A.bD(2,"needsInput")
B.Y=s(["Takov\xe9 volno nenalezeno."],t.s)
B.F=new A.x(B.e,null,B.n,B.Y,!1,null,null)
B.a1=s(["Kter\xfd den tento t\xfdden?"],t.s)
B.ao=new A.x(B.e,null,B.n,B.a1,!1,null,null)
B.a_=s(["Kdy? Vyber datum."],t.s)
B.ap=new A.x(B.e,null,B.n,B.a_,!1,null,null)
B.a6=s(["Bez p\u0159edm\u011btu nelze ur\u010dit hodinu."],t.s)
B.G=new A.x(B.e,null,B.n,B.a6,!0,null,null)
B.f=new A.bD(0,"ok")
B.o=new A.bD(1,"warning")
B.ad={tema:0,tematu:1,temata:2,latka:3,latku:4,ohledne:5}
B.aq=new A.a9(B.ad,6,t.M)
B.ak={z:0,ze:1,do:2,pro:3}
B.H=new A.a9(B.ak,4,t.M)
B.ar=new A.aS([B.d,B.h],A.ar("aS<y?>"))
B.ai={a:0,i:1,ale:2,tak:3,takze:4,taky:5,take:6,pak:7,potom:8,jeste:9,uz:10,hele:11,hej:12,ahoj:13,prej:14,pry:15,ze:16,prosim:17,mam:18,mame:19,mas:20,musim:21,musime:22,mel:23,budu:24,budem:25,budeme:26,bude:27,budou:28,bych:29,je:30,jsou:31,to:32,tam:33,tu:34,nas:35,nam:36,mi:37,me:38,si:39,se:40,rikal:41,rikala:42,rekl:43,rekla:44,pripomen:45,pripomenout:46,nezapomen:47,nezapomenout:48,nezapomenu:49,chce:50,chteji:51,dostali:52,dostal:53,zadal:54,zadala:55,dal:56,dala:57,psat:58,vecer:59,rano:60,odpoledne:61,dopoledne:62,nejpozdeji:63,asi:64,mozna:65,snad:66,nejaky:67,nejaka:68,nejakou:69,nejake:70,velky:71,velka:72,velkou:73,maly:74,mala:75,malou:76,pan:77,pani:78,ucitel:79,ucitelka:80,predmet:81,predmetu:82,hodina:83,hodinu:84,hodine:85,dulezite:86,pozor:87,na:88,z:89,o:90,u:91,k:92,ke:93,od:94,v:95,ve:96,do:97,za:98,pro:99,s:100}
B.I=new A.a9(B.ai,101,t.M)
B.aj={s:0,z:1}
B.J=new A.a9(B.aj,2,t.M)
B.ag={text:0,texty:1,textu:2,tesat:3,teste:4,tese:5,teze:6,cesta:7,cesty:8,cestu:9,ceste:10,cestou:11,ceske:12,cesky:13,matka:14,matky:15,matku:16,matce:17,matkou:18,matek:19,stred:20,stredni:21,stredova:22,stredove:23,strelu:24,strecha:25,strechu:26,pasek:27,pater:28,patere:29,patro:30,patra:31,paty:32,pata:33,patri:34,pisen:35,pisne:36,pismo:37,pisma:38,pismeno:39,pismena:40,piseme:41,ukon:42,ukony:43,ukaz:44,ukazky:45,tydnem:46,hodne:47,hodnota:48,hodnoty:49,hodnotu:50,hodnot:51,projekce:52,projekci:53,priprava:54,prist:55,pristup:56,pristupy:57,prostudovat:58,delat:59,dodat:60,dodavat:61,udelam:62,udaj:63,udaje:64,sobe:65,soboty:66,nemec:67,nemci:68,nemcu:69,elektrarna:70,elektrarny:71,elektrarnu:72,elektrarne:73,program:74,programy:75,programu:76,graf:77,grafy:78,grafu:79,grafem:80,literal:81,literaly:82,litera:83,mapa:84,mapy:85,praze:86,prace:87,praci:88,praha:89,prahy:90,pravo:91,prava:92,operace:93,operaci:94,opera:95,opery:96,operator:97,operatory:98,elektron:99,elektrony:100,elektronu:101,domacnost:102,komponent:103,ekolog:104,ekologie:105,ekologii:106,ekonom:107,obcan:108,obcane:109,obcanu:110,obcansky:111,obcanske:112,obcanska:113,mluvnici:114,anglie:115,anglii:116,anglicky:117,anglicke:118,anglican:119,nemecko:120,nemecky:121,hardcore:122,kyberneticky:123,kyberneticka:124,slova:125,slovo:126}
B.K=new A.a9(B.ag,127,t.M)
B.t=new A.a1("relativni_den",2,"relativniDen")
B.l=new A.a1("den_v_tydnu",3,"denVTydnu")
B.y=new A.a1("datum",7,"datum")
B.z=new A.a1("za_dny",4,"zaDny")
B.as=new A.aS([B.t,B.l,B.y,B.z],A.ar("aS<a1>"))
B.am={a:0,bude:1,je:2,mame:3,mam:4,k:5,od:6}
B.at=new A.a9(B.am,7,t.M)
B.ac={z:0,ze:1,do:2,pro:3,v:4,ve:5,na:6,u:7}
B.x=new A.a9(B.ac,8,t.M)
B.ab={u:0,pro:1,od:2,k:3,ke:4,s:5}
B.L=new A.a9(B.ab,6,t.M)
B.au=A.kC("y")
B.av=new A.bL(1,"odd")
B.aw=new A.bL(2,"even")
B.N=new A.a1("neurceno",10,"neurceno")
B.ay=new A.a1("po_volnu",8,"poVolnu")
B.az=new A.a1("pred_volnem",9,"predVolnem")
B.O=new A.a1("tento_tyden",6,"tentoTyden")
B.P=new A.a1("za_hodin",1,"zaHodin")
B.r=new A.a1("za_tydny",5,"zaTydny")
B.aA=new A.m(B.t,null,1,null,null,null,null,null,null,null)
B.aB=new A.m(B.r,4,null,null,null,null,null,null,null,null)
B.aC=new A.m(B.t,null,0,null,null,null,null,null,null,null)
B.aD=new A.m(B.r,2,null,null,null,null,null,null,null,null)
B.aE=new A.m(B.l,null,null,6,0,null,null,null,null,null)
B.ax=new A.a1("dalsi_hodina",0,"dalsiHodina")
B.Q=new A.m(B.ax,null,null,null,null,null,null,null,null,null)
B.aF=new A.m(B.l,null,null,5,0,null,null,null,null,null)
B.aG=new A.m(B.l,null,null,1,0,null,null,null,null,null)
B.aH=new A.m(B.O,null,null,null,null,null,null,null,null,null)
B.aI=new A.m(B.t,null,2,null,null,null,null,null,null,null)
B.aJ=new A.m(B.N,null,null,null,null,null,null,null,null,null)
B.aK=new A.m(B.r,1,null,null,null,null,null,null,null,null)
B.aL=new A.m(B.P,2,null,null,null,null,null,null,null,null)})();(function staticFields(){$.a6=A.e([],A.ar("v<y>"))
$.hb=null
$.fV=null
$.fU=null
$.er=A.e([],A.ar("v<S<y>?>"))
$.fo=!1
$.hN=function(){var s=t.N
return A.bi(s,s)}()
$.hR=A.bi(t.N,t.p)})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"kE","i9",()=>A.i_("_$dart_dartClosure"))
s($,"kD","fN",()=>A.i_("_$dart_dartClosure_dartJSInterop"))
s($,"l1","iu",()=>A.e([new J.cb()],A.ar("v<bF>")))
s($,"kM","ih",()=>A.az(A.el({
toString:function(){return"$receiver$"}})))
s($,"kN","ii",()=>A.az(A.el({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"kO","ij",()=>A.az(A.el(null)))
s($,"kP","ik",()=>A.az(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"kS","io",()=>A.az(A.el(void 0)))
s($,"kT","ip",()=>A.az(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"kR","im",()=>A.az(A.hl(null)))
s($,"kQ","il",()=>A.az(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"kV","ir",()=>A.az(A.hl(void 0)))
s($,"kU","iq",()=>A.az(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"kF","ia",()=>A.B("^([+-]?\\d{4,6})-?(\\d\\d)-?(\\d\\d)(?:[ T](\\d\\d)(?::?(\\d\\d)(?::?(\\d\\d)(?:[.,](\\d+))?)?)?( ?[zZ]| ?([-+])(\\d\\d)(?::?(\\d\\d))?)?)?$",!0,!1))
s($,"kX","cF",()=>A.fJ(B.au))
s($,"kI","id",()=>A.B('["\u201e\u201c\u201d\xab\xbb]([^"\u201e\u201c\u201d\xab\xbb]*)["\u201e\u201c\u201d\xab\xbb]',!0,!1))
s($,"kK","ig",()=>A.e([new A.H([A.P("(?:termin\\s+)?odevzd\\w*|deadline|poslat(?:\\s+ucitel\\w*)?|posilat|odeslat"),B.u,!1,!1,null]),new A.H([A.P("ctvrt+letk\\w*|ctvrtletni(?:\\s+(?:prac\\w*|pisemk\\w*))?|ctvrletk\\w*"),B.d,!0,!1,"\u010ctvrtletka"]),new A.H([A.P("pololetk[auy]|pololetni\\s+(?:prac\\w*|pisemk\\w*|test\\w*)"),B.d,!0,!1,"Pololetn\xed p\xedsemka"]),new A.H([A.P("slohovk\\w*|slohov\\w+\\s+prac\\w*"),B.d,!0,!1,"Slohovka"]),new A.H([A.P("(?:pisemn\\w+\\s+)?zkous(?:en|k)\\w*|(?:ustni\\s+)zkous(?:en|k)\\w*|ustni"),B.d,!0,!1,"Zkou\u0161en\xed"]),new A.H([A.P("pisemk\\w*|pisemn\\w+\\s+prac\\w*|pisemne"),B.d,!0,!1,"P\xedsemka"]),new A.H([A.P("proverk\\w*"),B.d,!0,!1,"Prov\u011brka"]),new A.H([A.P("diktat\\w*"),B.d,!0,!1,"Dikt\xe1t"]),new A.H([A.P("test(?:u|y|em|ik|iku|iky|ech|um)?|kviz\\w*|opakovani\\s+na\\s+znamku"),B.d,!0,!1,null]),new A.H([A.P("(?:bud\\w+\\s+)?(?:pis(?:u|em|eme|es|e|ou|ete)|(?:vy)?zkous(?:et|i|ej|eji|ime))"),B.d,!1,!1,null]),new A.H([A.P("referat\\w*"),B.j,!0,!1,"Refer\xe1t"]),new A.H([A.P("prezentac\\w*|(?:od)?prezentovat"),B.j,!0,!1,"Prezentace"]),new A.H([A.P("seminark\\w*|seminarn\\w+\\s+prac\\w*|semestralk\\w*"),B.j,!0,!1,"Semin\xe1rka"]),new A.H([A.P("rocnikov\\w+\\s+prac\\w*"),B.j,!0,!1,"Ro\u010dn\xedkov\xe1 pr\xe1ce"]),new A.H([A.P("projekt(?:u|y|em|ik|iku)?"),B.j,!0,!1,null]),new A.H([A.P("du|domac\\w+\\s+ukol\\w*|ukol\\w*|domaci"),B.h,!0,!1,null]),new A.H([A.P("(?:na|do)?ucit(?:\\s+se)?|nauc(?:te)?\\s+se|(?:pre|do)cist|preci\\w*|prinest|prines(?:te)?|donest|dones(?:te)?|vzit(?:\\s+(?:si|s\\s+sebou))?|(?:do|u|pre)delat|dokoncit|(?:do|u)delej(?:te)?|(?:na|do|o|vy|pre)psat|(?:na|do)kreslit|vypracovat|vyplnit|pripravit(?:\\s+(?:si|se))?|(?:s|vy|do)pocitat|(?:z)?opakovat(?:\\s+si)?|procvicit|prostudovat|(?:na)?programovat|vytvorit|vytisknout|(?:s|do)tahnout"),B.h,!1,!1,null]),new A.H([A.P("cviceni|cvic|cv|pracovni\\s+list\\w*|workbook|slovicka?"),B.h,!1,!0,null]),new A.H([A.P("exkurz\\w*|foceni|platb\\w*|zaplatit|vylet\\w*|besed\\w*|divadl\\w*|tridni\\w*\\s+schuzk\\w*"),B.q,!1,!0,null])],A.ar("v<+(fx,am,f,f,b?)>")))
s($,"kG","ib",()=>A.P("(?:bud\\w+\\s+)?psat"))
s($,"kJ","ie",()=>A.B("\\s*[;\\n\\r]+\\s*|\\s*,(?!\\d)\\s*|(?<=[a-z]{4})[.!?]+\\s+(?!\\d)|\\s+(?:a|i|plus|\\+|&|potom|pak)\\s+",!0,!1))
s($,"kH","ic",()=>A.B("^[\\s,.;:!?\u2013\\-+&]+|[\\s,;:!?\u2013\\-+&]+$|(?<!\\.)\\.$",!0,!1))
s($,"l3","fQ",()=>A.iS(B.X,A.j(1970,1,1,0,0),A.j(1970,1,1,0,0)))
s($,"l4","iv",()=>A.B("[a-z0-9#]+",!0,!1))
s($,"kY","fO",()=>"(\\d{1,3}|"+B.D.gO().Y(0,"|")+")")
s($,"kZ","fP",()=>A.B("(?:^|[^a-z])(?:s|str|strana|strany|strane|cv|cvic|cviceni|uloha|ulohu|ulohy|priklad|priklady|pr|kap|kapitola|kapitolu|kapitoly|lekce|lekci|unit|bod|body|verze|otazky|otazka|otazku|c|cislo|tab|obr|workbook|wb|sb)\\.?\\s*(?:[\\d/]+[a-z]?\\s*(?:[-\u2013,]|a)\\s*)*$",!0,!1))
s($,"l2","fq",()=>A.j0('{"konec_skolniho_roku": "2027-06-30", "ucitele": [{"zkratka": "Cm", "jmeno": "Libor \u010camek", "predmety": ["VWA", "PRG", "PGR"], "tvary": ["\u010damek", "\u010damka", "\u010damkovi", "\u010damkem"]}, {"zkratka": "Bu", "jmeno": "Jana Bure\u0161ov\xe1", "predmety": ["CJL"], "tvary": ["bure\u0161ov\xe1", "bure\u0161ov\xe9", "bure\u0161ovou"]}, {"zkratka": "Cs", "jmeno": "Vojt\u011bch \u010castul\xedk", "predmety": ["ANJ"], "tvary": ["\u010dastul\xedk", "\u010dastul\xedka", "\u010dastul\xedkovi", "\u010dastul\xedkem"]}, {"zkratka": "Ro", "jmeno": "Vladim\xedr Roller", "predmety": ["PSI", "OSY"], "tvary": ["roller", "rollera", "rollerovi", "rollerem"]}, {"zkratka": "Hm", "jmeno": "Martin He\u0159m\xe1nek", "predmety": ["ELE"], "tvary": ["he\u0159m\xe1nek", "he\u0159m\xe1nka", "he\u0159m\xe1nkovi", "he\u0159m\xe1nkem"]}, {"zkratka": "Hs", "jmeno": "Vladislava Heglasov\xe1", "predmety": ["NEJ"], "tvary": ["heglasov\xe1", "heglasov\xe9", "heglasovou"]}, {"zkratka": "Vo", "jmeno": "Petr Voj\u010din\xe1k", "predmety": ["CIT"], "tvary": ["voj\u010din\xe1k", "voj\u010din\xe1ka", "voj\u010din\xe1kovi", "voj\u010din\xe1kem"]}, {"zkratka": "Hk", "jmeno": "Tom\xe1\u0161 Havelka", "predmety": ["MAT"], "tvary": ["havelka", "havelky", "havelkovi", "havelkou"]}, {"zkratka": "Ab", "jmeno": "Aneta Abbrentov\xe1", "predmety": ["OBN"], "tvary": ["abbrentov\xe1", "abbrentov\xe9", "abbrentovou"]}, {"zkratka": "Iv", "jmeno": "Jitka Ivanov\xe1", "predmety": ["EKO"], "tvary": ["ivanov\xe1", "ivanov\xe9", "ivanovou"]}, {"zkratka": "Jb", "jmeno": "Ivo Jambor", "predmety": ["TVZ"], "tvary": ["jambor", "jambora", "jamborovi", "jamborem"]}, {"zkratka": "Ck", "jmeno": "\u0160t\u011bp\xe1n \u010cul\xedk", "predmety": ["PRA"], "tvary": ["\u010dul\xedk", "\u010dul\xedka", "\u010dul\xedkovi", "\u010dul\xedkem"]}, {"zkratka": "Ho", "jmeno": "Radim Hol\xedk", "predmety": ["PRA"], "tvary": ["hol\xedk", "hol\xedka", "hol\xedkovi", "hol\xedkem"]}, {"zkratka": "Sl", "jmeno": "Petr Solovsk\xfd", "predmety": ["PRA"], "tvary": ["solovsk\xfd", "solovsk\xe9ho", "solovsk\xe9mu", "solovsk\xfdm"]}, {"zkratka": "Gp", "jmeno": "Petra G\xe1likov\xe1", "predmety": ["ZDB"], "tvary": ["g\xe1likov\xe1", "g\xe1likov\xe9", "g\xe1likovou"]}, {"zkratka": "Hb", "jmeno": "Vlastimil Hru\u0161ka", "predmety": ["HW", "KYB"], "tvary": ["hru\u0161ka", "hru\u0161ky", "hru\u0161kovi", "hru\u0161kou"]}], "hodiny": [{"den": "pondeli", "od": "08:00", "do": "09:35", "predmet": "VWA", "ucebna": "IT42", "ucitel": "Libor \u010camek"}, {"den": "pondeli", "od": "09:45", "do": "10:30", "predmet": "HW", "ucebna": "U46", "ucitel": "Vlastimil Hru\u0161ka"}, {"den": "pondeli", "od": "10:45", "do": "11:30", "predmet": "KYB", "ucebna": "IT42", "ucitel": "Vlastimil Hru\u0161ka"}, {"den": "pondeli", "od": "11:35", "do": "12:20", "predmet": "CJL", "ucebna": "U46", "ucitel": "Jana Bure\u0161ov\xe1"}, {"den": "pondeli", "od": "12:25", "do": "13:10", "predmet": "ANJ", "ucebna": "U46", "ucitel": "Vojt\u011bch \u010castul\xedk"}, {"den": "pondeli", "od": "13:15", "do": "14:00", "predmet": "OSY", "ucebna": "IT32", "ucitel": "Vladim\xedr Roller"}, {"den": "utery", "od": "08:00", "do": "08:45", "predmet": "ELE", "ucebna": "U46", "ucitel": "Martin He\u0159m\xe1nek"}, {"den": "utery", "od": "08:50", "do": "09:35", "predmet": "NEJ", "ucebna": "U12", "ucitel": "Vladislava Heglasov\xe1"}, {"den": "utery", "od": "09:45", "do": "10:30", "predmet": "CIT", "ucebna": "U46", "ucitel": "Petr Voj\u010din\xe1k"}, {"den": "utery", "od": "10:45", "do": "11:30", "predmet": "CJL", "ucebna": "U46", "ucitel": "Jana Bure\u0161ov\xe1"}, {"den": "utery", "od": "11:35", "do": "12:20", "predmet": "ANJ", "ucebna": "U35", "ucitel": "Vojt\u011bch \u010castul\xedk"}, {"den": "streda", "od": "08:00", "do": "08:45", "predmet": "MAT", "ucebna": "U46", "ucitel": "Tom\xe1\u0161 Havelka"}, {"den": "streda", "od": "08:50", "do": "09:35", "predmet": "PSI", "ucebna": "U46", "ucitel": "Vladim\xedr Roller"}, {"den": "streda", "od": "09:45", "do": "11:30", "predmet": "PRG", "ucebna": "IT42", "ucitel": "Libor \u010camek"}, {"den": "streda", "od": "11:35", "do": "12:20", "predmet": "PSI", "ucebna": "MUL", "ucitel": "Vladim\xedr Roller"}, {"den": "streda", "od": "13:15", "do": "14:50", "predmet": "TVZ", "ucebna": "TS2 / BA", "ucitel": "Ivo Jambor"}, {"den": "ctvrtek", "od": "08:00", "do": "08:45", "predmet": "CJL", "ucebna": "U46", "ucitel": "Jana Bure\u0161ov\xe1"}, {"den": "ctvrtek", "od": "08:50", "do": "09:35", "predmet": "OBN", "ucebna": "U46", "ucitel": "Aneta Abbrentov\xe1"}, {"den": "ctvrtek", "od": "09:45", "do": "10:30", "predmet": "MAT", "ucebna": "U46", "ucitel": "Tom\xe1\u0161 Havelka"}, {"den": "ctvrtek", "od": "10:45", "do": "11:30", "predmet": "ANJ", "ucebna": "U12", "ucitel": "Vojt\u011bch \u010castul\xedk"}, {"den": "patek", "od": "08:00", "do": "09:35", "predmet": "PGR", "ucebna": "IT41", "ucitel": "Libor \u010camek", "tyden": "lichy"}, {"den": "patek", "od": "08:00", "do": "09:35", "predmet": "ZDB", "ucebna": "CNC", "ucitel": "Petra G\xe1likov\xe1", "tyden": "sudy"}, {"den": "patek", "od": "09:45", "do": "10:30", "predmet": "MAT", "ucebna": "U46", "ucitel": "Tom\xe1\u0161 Havelka"}, {"den": "patek", "od": "10:45", "do": "11:30", "predmet": "EKO", "ucebna": "U46", "ucitel": "Jitka Ivanov\xe1"}, {"den": "patek", "od": "11:35", "do": "12:20", "predmet": "NEJ", "ucebna": "U13", "ucitel": "Vladislava Heglasov\xe1"}, {"den": "patek", "od": "12:25", "do": "14:00", "predmet": "PRA", "ucebna": "D\xedlny DI1\u2013DI3", "ucitel": "\u0160t\u011bp\xe1n \u010cul\xedk / Radim Hol\xedk / Petr Solovsk\xfd (skupina se m\u011bn\xed)"}], "tyden_parita": "ISO \u010d\xedslo t\xfddne: lich\xe9 = lichy, sud\xe9 = sudy (ov\u011b\u0159eno: p\xe1 11. 12. 2026 = t\xfdden 50 = ZDB)", "volno": [{"od": "2026-10-29", "do": "2026-10-30", "nazev": "Podzimn\xed pr\xe1zdniny", "druh": "podzimni"}, {"od": "2026-12-23", "do": "2027-01-03", "nazev": "V\xe1no\u010dn\xed pr\xe1zdniny", "druh": "vanocni"}, {"od": "2027-01-29", "do": "2027-01-29", "nazev": "Pololetn\xed pr\xe1zdniny", "druh": "pololetni"}, {"od": "2027-02-08", "do": "2027-02-14", "nazev": "Jarn\xed pr\xe1zdniny", "druh": "jarni"}, {"od": "2027-03-25", "do": "2027-03-25", "nazev": "Velikono\u010dn\xed pr\xe1zdniny", "druh": "velikonocni"}, {"od": "2027-03-26", "do": "2027-03-26", "nazev": "Velk\xfd p\xe1tek", "druh": "svatek"}, {"od": "2027-03-29", "do": "2027-03-29", "nazev": "Velikono\u010dn\xed pond\u011bl\xed", "druh": "svatek"}, {"od": "2027-05-01", "do": "2027-05-01", "nazev": "Sv\xe1tek pr\xe1ce", "druh": "svatek"}, {"od": "2027-05-08", "do": "2027-05-08", "nazev": "Den v\xedt\u011bzstv\xed", "druh": "svatek"}, {"od": "2027-07-01", "do": "2027-08-31", "nazev": "Hlavn\xed pr\xe1zdniny", "druh": "letni"}]}'))
s($,"kW","fp",()=>A.j2('{"predmety": [{"kod": "VWA", "nazev": "V\xfdvoj webov\xfdch aplikac\xed", "zobrazeni": "VWA", "notion": "VWA", "popis": "tvorba webov\xfdch str\xe1nek a aplikac\xed, vzhled str\xe1nky, formul\xe1\u0159e, navigace, server", "aliasy": ["vwa", "weby", "webovky", "webov\xfd aplikace", "webov\xe9 aplikace", "v\xfdvoj webu", "html", "css", "javascript", "flask", "web", "webu", "webov\xfd v\xfdvoj"], "temata": ["frontend", "backend", "bootstrap", "jinja", "html", "css", "javascript", "flask", "formul\xe1\u0159"]}, {"kod": "HW", "nazev": "Hardware", "zobrazeni": "HW", "notion": "HW", "popis": "sou\u010d\xe1stky po\u010d\xedta\u010de: procesory, pam\u011bti, z\xe1kladn\xed desky, disky, chlazen\xed, sloty, monitory", "aliasy": ["hw", "hardware", "hardwaru", "hardw\xe9r", "h\xe1rdv\xe9r", "komponenty", "hardv\xe9r"], "temata": ["procesor", "z\xe1kladn\xed deska", "zdroj", "ram", "pevn\xfd disk", "grafick\xe1 karta", "grafick\xe9 karty", "grafickou kartu", "monitor", "monitory", "wifi", "nfc", "rfid", "komponenty", "chlazen\xed", "raid", "ssd", "sb\u011brnice"]}, {"kod": "KYB", "nazev": "Kybernetick\xe1 bezpe\u010dnost", "zobrazeni": "KYB", "notion": "KYB", "popis": "viry a \xfatoky, \u0161ifrov\xe1n\xed a kryptografie, hesla, podvody, ochrana dat", "aliasy": ["kyb", "kyber", "kyberbezpe\u010dnost", "kybernetika", "kyberka", "kybez", "bezpe\u010dnost", "kybezu"], "temata": ["opr\xe1vn\u011bn\xed k soubor\u016fm", "phishing", "malware", "\u0161ifrov\xe1n\xed", "firewall", "hesla", "\xfatoky", "phishingu", "vernamova \u0161ifra", "\u0161ifry", "antivirus", "soci\xe1ln\xed in\u017een\xfdrstv\xed"]}, {"kod": "CJL", "nazev": "\u010cesk\xfd jazyk a literatura", "zobrazeni": "\u010cJL", "notion": "\u010cJL", "popis": "\u010de\u0161t\xed i sv\u011btov\xed spisovatel\xe9, knihy a b\xe1sn\u011b, liter\xe1rn\xed sm\u011bry, pravopis, slovn\xed druhy, v\u011btn\xfd rozbor, sloh", "aliasy": ["\u010dj", "cj", "\u010djl", "cjl", "\u010de\u0161tina", "\u010de\u0161tinu", "\u010de\u0161tiny", "\u010destina", "literatura", "literatury", "liter", "sloh", "mluvnice", "gramatika", "\u010de\u0161tin\u011b", "\u010dej\xe1k", "literatu\u0159e"], "temata": ["b\xe1se\u0148", "b\xe1sn\u011b", "rozbor", "\u010dten\xe1\u0159sk\xfd den\xedk", "pov\xeddka", "rom\xe1n", "vyjmenovan\xe1 slova", "literatura", "sloh", "mluvnice", "gramatika", "romantismus", "baroko", "pravopis", "v\u011btn\xfd rozbor", "\u010dten\xe1\u0159\xe1k"]}, {"kod": "ANJ", "nazev": "Anglick\xfd jazyk", "zobrazeni": "ANJ", "notion": "AJ", "popis": "anglick\xe1 slov\xed\u010dka, gramatika a \u010dasy, texty a zad\xe1n\xed v angli\u010dtin\u011b", "aliasy": ["aj", "anj", "angli\u010dtina", "angli\u010dtinu", "angli\u010dtiny", "anglina", "angl", "english", "slov\xed\u010dka z aj", "angli\u010dtin\u011b", "\xe1jina", "angli\u010dtin\xe1\u0159", "engli\u0161"], "temata": ["present perfect", "past simple", "irregular verbs", "p\u0159edp\u0159\xedtomn\xfd \u010das", "podm\xednkov\xe9 v\u011bty"]}, {"kod": "OSY", "nazev": "Opera\u010dn\xed syst\xe9my", "zobrazeni": "OSY", "notion": "OSY", "popis": "Windows a Linux, souborov\xe9 syst\xe9my, disky a odd\xedly, procesy a slu\u017eby, p\u0159\xedkazov\xfd \u0159\xe1dek a skripty", "aliasy": ["osy", "opera\u010dn\xed syst\xe9my", "opera\u010dn\xedch syst\xe9m\u016f", "opera\u010dky", "oper\xe1ky", "os", "opera\u010dn\xedch"], "temata": ["linux", "windows", "uefi", "bios", "bash", "termin\xe1l", "p\u0159\xedkazov\xe1 \u0159\xe1dka", "powershell", "opr\xe1vn\u011bn\xed soubor\u016f", "registry", "p\u0159\xedkazov\xfd \u0159\xe1dek", "u\u017eivatelsk\xe9 \xfa\u010dty", "procesy"]}, {"kod": "ELE", "nazev": "Elektronika / Elektrotechnika", "zobrazeni": "ELE", "notion": "ELE", "popis": "elektrick\xe9 obvody, proud a nap\u011bt\xed, odpory, kondenz\xe1tory, c\xedvky, diody, tranzistory", "aliasy": ["ele", "elektro", "elektronika", "elektroniky", "elektrotechnika", "elektrotechniky", "elektrina", "elekt\u0159ina", "elektra", "elektru"], "temata": ["ohm\u016fv z\xe1kon", "rezistor", "kondenz\xe1tor", "dioda", "tranzistor", "nap\u011bt\xed", "proud"]}, {"kod": "NEJ", "nazev": "N\u011bmeck\xfd jazyk", "zobrazeni": "NEJ", "notion": "NEJ", "popis": "n\u011bmeck\xe1 slov\xed\u010dka a gramatika, texty a zad\xe1n\xed v n\u011bm\u010din\u011b", "aliasy": ["nj", "nej", "n\u011bm\u010dina", "n\u011bm\u010dinu", "n\u011bm\u010diny", "nemcina", "n\u011bmec", "n\u011bm\u010do\u0161", "n\u011bm\u010din\u011b", "deutsch"], "temata": ["perfektum", "deutsch"]}, {"kod": "MAT", "nazev": "Matematika", "zobrazeni": "MAT", "notion": "MAT", "popis": "po\u010d\xedt\xe1n\xed, rovnice, funkce a grafy, geometrie, kombinatorika, pravd\u011bpodobnost", "aliasy": ["mat", "matika", "matiky", "matiku", "matematika", "matematiky", "mata", "matice"], "temata": ["integr\xe1l", "integr\xe1ly", "rovnice", "rovnic", "nerovnice", "funkce", "goniometrie", "logaritmy", "derivace", "kvadratick\xe9", "limity", "goniometrick\xe9", "posloupnosti", "troj\xfaheln\xedk", "v\xfdrazy", "mocniny"]}, {"kod": "PSI", "nazev": "Po\u010d\xedta\u010dov\xe9 s\xedt\u011b", "zobrazeni": "PSI", "notion": "PSI", "popis": "IP adresy a masky, sm\u011brov\xe1n\xed, p\u0159ep\xedna\u010de, s\xed\u0165ov\xe9 protokoly, kabely, Wi-Fi s\xedt\u011b", "aliasy": ["psi", "s\xedt\u011b", "s\xedt\xed", "site", "siti", "po\u010d\xedta\u010dov\xe9 s\xedt\u011b", "po\u010d\xedta\u010dov\xfdch s\xedt\xed", "cisco", "s\xed\u0165ovka", "s\xed\u0165", "s\xedt\xedch", "s\xedt\xedm"], "temata": ["dhcp", "dns", "subnetting", "ip adresy", "ip adres", "ipv4", "ipv6", "router", "switch", "vlan", "osi model", "tcp", "udp", "nat", "trunk", "mac adresy", "cisco", "sm\u011brov\xe1n\xed", "ospf"]}, {"kod": "PRG", "nazev": "Programov\xe1n\xed", "zobrazeni": "PRG", "notion": "PRG", "popis": "psan\xed program\u016f, prom\u011bnn\xe9, cykly, funkce, seznamy a slovn\xedky, v\xfdjimky, t\u0159\xeddy", "aliasy": ["prg", "programov\xe1n\xed", "programko", "programovani", "python", "c#", "k\xf3dov\xe1n\xed", "programku", "progr"], "temata": ["cykly", "funkce v pythonu", "algoritmy", "t\u0159\xeddy", "oop", "pole", "python", "c#", "d\u011bdi\u010dnost", "prom\u011bnn\xe9", "rekurze", "funkce"]}, {"kod": "OBN", "nazev": "Ob\u010dansk\xe1 nauka", "zobrazeni": "OBN", "notion": "OBN", "popis": "st\xe1t a politika, volby, \xfastava, prezident, parlament, Evropsk\xe1 unie, pr\xe1va, spole\u010dnost", "aliasy": ["obn", "ob\u010danka", "ob\u010danky", "obcanka", "ob\u010dansk\xe1 nauka", "ob\u010dansk\xe9 nauky", "ob\u010dance"], "temata": ["volby", "\xfastava", "parlament", "st\xe1t", "politika", "demokracie", "lidsk\xe1 pr\xe1va"]}, {"kod": "PGR", "nazev": "Po\u010d\xedta\u010dov\xe1 grafika", "zobrazeni": "PGR", "notion": "PGR", "popis": "obr\xe1zky, fotky, loga, plak\xe1ty, vektorov\xe1 a rastrov\xe1 grafika, barevn\xe9 modely", "aliasy": ["pgr", "grafika", "grafiky", "grafiku", "po\u010d\xedta\u010dov\xe1 grafika", "po\u010d\xedta\u010dov\xe9 grafiky", "photoshop", "gimp", "grafice"], "temata": ["logo", "vektorov\xe1", "rastrov\xe1", "inkscape", "barevn\xe9 modely", "photoshop", "gimp"]}, {"kod": "EKO", "nazev": "Ekonomika", "zobrazeni": "EKO", "notion": "EKO", "popis": "trh, nab\xeddka a popt\xe1vka, podnik\xe1n\xed, mzdy, dan\u011b, banky, \xfa\u010detnictv\xed", "aliasy": ["eko", "ekonomika", "ekonomiky", "ekonomiku", "ekonomie", "ekonomka", "\xfa\u010detnictv\xed", "ekonomice", "\xfa\u010dto"], "temata": ["dan\u011b", "inflace", "popt\xe1vka", "nab\xeddka", "podnik\xe1n\xed", "mzda", "\xfa\u010detnictv\xed", "banky", "marketing"]}, {"kod": "PRA", "nazev": "Praxe", "zobrazeni": "PRA", "notion": "PRA", "popis": "pr\xe1ce v d\xedln\u011b, n\xe1\u0159ad\xed, pilov\xe1n\xed, sva\u0159ov\xe1n\xed, p\xe1jen\xed, pracovn\xed oble\u010den\xed", "aliasy": ["pra", "praxe", "praxi", "d\xedlny", "d\xedlen", "dilny", "d\xedlna", "prax\xedch", "d\xedln\xe1ch", "d\xedlnu"], "temata": ["pracovn\xed oble\u010den\xed", "p\xe1jen\xed", "pilov\xe1n\xed", "sva\u0159ov\xe1n\xed"]}, {"kod": "CIT", "nazev": "\u010c\xedslicov\xe1 technika", "zobrazeni": "CIT", "notion": "CIT", "popis": "\u010d\xedseln\xe9 soustavy a p\u0159evody, logick\xe9 funkce a hradla, s\u010d\xedta\u010dky, klopn\xe9 obvody, \u010d\xedta\u010de", "aliasy": ["cit", "\u010d\xedslicov\xe1 technika", "\u010d\xedslicov\xe9 techniky", "\u010d\xedslicovka", "\u010d\xedslicovky", "logick\xe9 obvody", "hradla", "\u010d\xedslicov\xe1", "\u010d\xedslicovce"], "temata": ["karnaughova mapa", "booleova algebra", "klopn\xe9 obvody", "dvojkov\xe1 soustava", "hradla", "logick\xe9 obvody", "karnaughovy mapy"]}, {"kod": "ZDB", "nazev": "Zpracov\xe1n\xed dat, datab\xe1zov\xe9 syst\xe9my", "zobrazeni": "ZDB", "notion": "ZDB", "popis": "n\xe1vrh datab\xe1ze, tabulky a vazby mezi nimi, kl\xed\u010de, dotazy SQL", "aliasy": ["zdb", "datab\xe1ze", "datab\xe1z\xed", "datab\xe1z\xedch", "databazi", "datab\xe1zovky", "datab\xe1zov\xe9 syst\xe9my", "zpracov\xe1n\xed dat", "sql", "db", "datab\xe1zky", "dbs"], "temata": ["select", "dotazy", "dotaz\u016f", "tabulky", "er diagram", "normalizace", "join", "sql", "er diagramy", "mysql"]}, {"kod": "TVZ", "nazev": "T\u011blesn\xe1 v\xfdchova a zdrav\xed", "zobrazeni": "TVZ", "notion": "TVZ", "popis": "sport, b\u011bh, skoky, posilov\xe1n\xed, m\xed\u010dov\xe9 hry", "aliasy": ["tvz", "tv", "t\u011blocvik", "t\u011blocviku", "telocvik", "t\u011bl\xe1k", "t\u011bl\xe1ku", "t\u011blesn\xe1", "t\u011blesn\xe9 v\xfdchovy", "t\u011blo"], "temata": ["cooper\u016fv test", "\u0161plh", "p\u0159eskok", "kliky"]}]}'))
s($,"l_","is",()=>new A.c7($.fp(),$.fq().d,B.a5))
s($,"l0","it",()=>new A.dK($.fq()))})();(function nativeSupport(){!function(){var s=function(a){var m={}
m[a]=1
return Object.keys(hunkHelpers.convertToFastObject(m))[0]}
v.getIsolateTag=function(a){return s("___dart_"+a+v.isolateTag)}
var r="___dart_isolate_tags_"
var q=Object[r]||(Object[r]=Object.create(null))
var p="_ZxYxX"
for(var o=0;;o++){var n=s(p+"_"+o+"_")
if(!(n in q)){q[n]=1
v.isolateTag=n
break}}}()
hunkHelpers.setOrUpdateInterceptorsByTag({})
hunkHelpers.setOrUpdateLeafTags({})})()
Function.prototype.$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.kq
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()