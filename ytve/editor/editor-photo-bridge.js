(function(){var g,aa="function"==typeof Object.defineProperties?Object.defineProperty:function(a,b,c){if(c.get||c.set)throw new TypeError("ES3 does not support getters and setters.");a!=Array.prototype&&a!=Object.prototype&&(a[b]=c.value)},ba="undefined"!=typeof window&&window===this?this:"undefined"!=typeof global&&null!=global?global:this;
function ca(a,b){if(b){for(var c=ba,d=a.split("."),e=0;e<d.length-1;e++){var f=d[e];f in c||(c[f]={});c=c[f]}d=d[d.length-1];e=c[d];f=b(e);f!=e&&null!=f&&aa(c,d,{configurable:!0,writable:!0,value:f})}}
ca("String.prototype.startsWith",function(a){return a?a:function(a,c){var b;if(null==this)throw new TypeError("The 'this' value for String.prototype.startsWith must not be null or undefined");if(a instanceof RegExp)throw new TypeError("First argument to String.prototype.startsWith must not be a regular expression");b=this+"";a+="";for(var e=b.length,f=a.length,h=Math.max(0,Math.min(c|0,b.length)),k=0;k<f&&h<e;)if(b[h++]!=a[k++])return!1;return k>=f}});
ca("Reflect.apply",function(a){if(a)return a;var b=Function.prototype.apply;return function(a,d,e){return b.call(a,d,e)}});
ca("Reflect.construct",function(a){return a?a:function(a,c,d){void 0===d&&(d=a);d=Object.create(d.prototype||Object.prototype);return Reflect.apply(a,d,c)||d}});
var n=this;function p(a){return void 0!==a}
function r(a,b,c){a=a.split(".");c=c||n;a[0]in c||!c.execScript||c.execScript("var "+a[0]);for(var d;a.length&&(d=a.shift());)!a.length&&p(b)?c[d]=b:c[d]&&c[d]!==Object.prototype[d]?c=c[d]:c=c[d]={}}
function t(a,b){for(var c=a.split("."),d=b||n,e;e=c.shift();)if(null!=d[e])d=d[e];else return null;return d}
function da(){}
function ea(a){a.Ad=void 0;a.ba=function(){return a.Ad?a.Ad:a.Ad=new a}}
function fa(a){var b=typeof a;if("object"==b)if(a){if(a instanceof Array)return"array";if(a instanceof Object)return b;var c=Object.prototype.toString.call(a);if("[object Window]"==c)return"object";if("[object Array]"==c||"number"==typeof a.length&&"undefined"!=typeof a.splice&&"undefined"!=typeof a.propertyIsEnumerable&&!a.propertyIsEnumerable("splice"))return"array";if("[object Function]"==c||"undefined"!=typeof a.call&&"undefined"!=typeof a.propertyIsEnumerable&&!a.propertyIsEnumerable("call"))return"function"}else return"null";
else if("function"==b&&"undefined"==typeof a.call)return"object";return b}
function u(a){return"array"==fa(a)}
function ga(a){var b=fa(a);return"array"==b||"object"==b&&"number"==typeof a.length}
function v(a){return"string"==typeof a}
function ha(a){return"number"==typeof a}
function ia(a){return"function"==fa(a)}
function ja(a){var b=typeof a;return"object"==b&&null!=a||"function"==b}
function ka(a){return a[la]||(a[la]=++ma)}
var la="closure_uid_"+(1E9*Math.random()>>>0),ma=0;function na(a,b,c){return a.call.apply(a.bind,arguments)}
function oa(a,b,c){if(!a)throw Error();if(2<arguments.length){var d=Array.prototype.slice.call(arguments,2);return function(){var c=Array.prototype.slice.call(arguments);Array.prototype.unshift.apply(c,d);return a.apply(b,c)}}return function(){return a.apply(b,arguments)}}
function w(a,b,c){Function.prototype.bind&&-1!=Function.prototype.bind.toString().indexOf("native code")?w=na:w=oa;return w.apply(null,arguments)}
function pa(a,b){var c=Array.prototype.slice.call(arguments,1);return function(){var b=c.slice();b.push.apply(b,arguments);return a.apply(this,b)}}
var qa=Date.now||function(){return+new Date};
function ra(a,b){b&&(a=a.replace(/\{\$([^}]+)}/g,function(a,d){return null!=b&&d in b?b[d]:a}));
return a}
function x(a,b){function c(){}
c.prototype=b.prototype;a.m=b.prototype;a.prototype=new c;a.prototype.constructor=a;a.Kh=function(a,c,f){for(var d=Array(arguments.length-2),e=2;e<arguments.length;e++)d[e-2]=arguments[e];return b.prototype[c].apply(a,d)}}
;function sa(a){if(!a)return"";a=a.split("#")[0].split("?")[0];a=a.toLowerCase();0==a.indexOf("//")&&(a=window.location.protocol+a);/^[\w\-]*:\/\//.test(a)||(a=window.location.href);var b=a.substring(a.indexOf("://")+3),c=b.indexOf("/");-1!=c&&(b=b.substring(0,c));a=a.substring(0,a.indexOf("://"));if("http"!==a&&"https"!==a&&"chrome-extension"!==a&&"file"!==a&&"android-app"!==a&&"chrome-search"!==a)throw Error("Invalid URI scheme in origin");var c="",d=b.indexOf(":");if(-1!=d){var e=b.substring(d+
1),b=b.substring(0,d);if("http"===a&&"80"!==e||"https"===a&&"443"!==e)c=":"+e}return a+"://"+b+c}
;function ta(){function a(){e[0]=1732584193;e[1]=4023233417;e[2]=2562383102;e[3]=271733878;e[4]=3285377520;q=m=0}
function b(a){for(var b=h,c=0;64>c;c+=4)b[c/4]=a[c]<<24|a[c+1]<<16|a[c+2]<<8|a[c+3];for(c=16;80>c;c++)a=b[c-3]^b[c-8]^b[c-14]^b[c-16],b[c]=(a<<1|a>>>31)&4294967295;a=e[0];for(var d=e[1],f=e[2],k=e[3],l=e[4],m,q,c=0;80>c;c++)40>c?20>c?(m=k^d&(f^k),q=1518500249):(m=d^f^k,q=1859775393):60>c?(m=d&f|k&(d|f),q=2400959708):(m=d^f^k,q=3395469782),m=((a<<5|a>>>27)&4294967295)+m+l+q+b[c]&4294967295,l=k,k=f,f=(d<<30|d>>>2)&4294967295,d=a,a=m;e[0]=e[0]+a&4294967295;e[1]=e[1]+d&4294967295;e[2]=e[2]+f&4294967295;
e[3]=e[3]+k&4294967295;e[4]=e[4]+l&4294967295}
function c(a,c){if("string"===typeof a){a=unescape(encodeURIComponent(a));for(var d=[],e=0,h=a.length;e<h;++e)d.push(a.charCodeAt(e));a=d}c||(c=a.length);d=0;if(0==m)for(;d+64<c;)b(a.slice(d,d+64)),d+=64,q+=64;for(;d<c;)if(f[m++]=a[d++],q++,64==m)for(m=0,b(f);d+64<c;)b(a.slice(d,d+64)),d+=64,q+=64}
function d(){var a=[],d=8*q;56>m?c(k,56-m):c(k,64-(m-56));for(var h=63;56<=h;h--)f[h]=d&255,d>>>=8;b(f);for(h=d=0;5>h;h++)for(var l=24;0<=l;l-=8)a[d++]=e[h]>>l&255;return a}
for(var e=[],f=[],h=[],k=[128],l=1;64>l;++l)k[l]=0;var m,q;a();return{reset:a,update:c,digest:d,qf:function(){for(var a=d(),b="",c=0;c<a.length;c++)b+="0123456789ABCDEF".charAt(Math.floor(a[c]/16))+"0123456789ABCDEF".charAt(a[c]%16);return b}}}
;var ua;function va(a,b,c){this.h=c;this.g=a;this.i=b;this.f=0;this.b=null}
va.prototype.get=function(){var a;0<this.f?(this.f--,a=this.b,this.b=a.next,a.next=null):a=this.g();return a};
va.prototype.put=function(a){this.i(a);this.f<this.h&&(this.f++,a.next=this.b,this.b=a)};var wa={aliceblue:"#f0f8ff",antiquewhite:"#faebd7",aqua:"#00ffff",aquamarine:"#7fffd4",azure:"#f0ffff",beige:"#f5f5dc",bisque:"#ffe4c4",black:"#000000",blanchedalmond:"#ffebcd",blue:"#0000ff",blueviolet:"#8a2be2",brown:"#a52a2a",burlywood:"#deb887",cadetblue:"#5f9ea0",chartreuse:"#7fff00",chocolate:"#d2691e",coral:"#ff7f50",cornflowerblue:"#6495ed",cornsilk:"#fff8dc",crimson:"#dc143c",cyan:"#00ffff",darkblue:"#00008b",darkcyan:"#008b8b",darkgoldenrod:"#b8860b",darkgray:"#a9a9a9",darkgreen:"#006400",
darkgrey:"#a9a9a9",darkkhaki:"#bdb76b",darkmagenta:"#8b008b",darkolivegreen:"#556b2f",darkorange:"#ff8c00",darkorchid:"#9932cc",darkred:"#8b0000",darksalmon:"#e9967a",darkseagreen:"#8fbc8f",darkslateblue:"#483d8b",darkslategray:"#2f4f4f",darkslategrey:"#2f4f4f",darkturquoise:"#00ced1",darkviolet:"#9400d3",deeppink:"#ff1493",deepskyblue:"#00bfff",dimgray:"#696969",dimgrey:"#696969",dodgerblue:"#1e90ff",firebrick:"#b22222",floralwhite:"#fffaf0",forestgreen:"#228b22",fuchsia:"#ff00ff",gainsboro:"#dcdcdc",
ghostwhite:"#f8f8ff",gold:"#ffd700",goldenrod:"#daa520",gray:"#808080",green:"#008000",greenyellow:"#adff2f",grey:"#808080",honeydew:"#f0fff0",hotpink:"#ff69b4",indianred:"#cd5c5c",indigo:"#4b0082",ivory:"#fffff0",khaki:"#f0e68c",lavender:"#e6e6fa",lavenderblush:"#fff0f5",lawngreen:"#7cfc00",lemonchiffon:"#fffacd",lightblue:"#add8e6",lightcoral:"#f08080",lightcyan:"#e0ffff",lightgoldenrodyellow:"#fafad2",lightgray:"#d3d3d3",lightgreen:"#90ee90",lightgrey:"#d3d3d3",lightpink:"#ffb6c1",lightsalmon:"#ffa07a",
lightseagreen:"#20b2aa",lightskyblue:"#87cefa",lightslategray:"#778899",lightslategrey:"#778899",lightsteelblue:"#b0c4de",lightyellow:"#ffffe0",lime:"#00ff00",limegreen:"#32cd32",linen:"#faf0e6",magenta:"#ff00ff",maroon:"#800000",mediumaquamarine:"#66cdaa",mediumblue:"#0000cd",mediumorchid:"#ba55d3",mediumpurple:"#9370db",mediumseagreen:"#3cb371",mediumslateblue:"#7b68ee",mediumspringgreen:"#00fa9a",mediumturquoise:"#48d1cc",mediumvioletred:"#c71585",midnightblue:"#191970",mintcream:"#f5fffa",mistyrose:"#ffe4e1",
moccasin:"#ffe4b5",navajowhite:"#ffdead",navy:"#000080",oldlace:"#fdf5e6",olive:"#808000",olivedrab:"#6b8e23",orange:"#ffa500",orangered:"#ff4500",orchid:"#da70d6",palegoldenrod:"#eee8aa",palegreen:"#98fb98",paleturquoise:"#afeeee",palevioletred:"#db7093",papayawhip:"#ffefd5",peachpuff:"#ffdab9",peru:"#cd853f",pink:"#ffc0cb",plum:"#dda0dd",powderblue:"#b0e0e6",purple:"#800080",red:"#ff0000",rosybrown:"#bc8f8f",royalblue:"#4169e1",saddlebrown:"#8b4513",salmon:"#fa8072",sandybrown:"#f4a460",seagreen:"#2e8b57",
seashell:"#fff5ee",sienna:"#a0522d",silver:"#c0c0c0",skyblue:"#87ceeb",slateblue:"#6a5acd",slategray:"#708090",slategrey:"#708090",snow:"#fffafa",springgreen:"#00ff7f",steelblue:"#4682b4",tan:"#d2b48c",teal:"#008080",thistle:"#d8bfd8",tomato:"#ff6347",turquoise:"#40e0d0",violet:"#ee82ee",wheat:"#f5deb3",white:"#ffffff",whitesmoke:"#f5f5f5",yellow:"#ffff00",yellowgreen:"#9acd32"};var xa;var ya=function(a){return function(){return a}}(null);
function za(a){return a}
;function Aa(a){return eval("("+a+")")}
function Ba(a){var b=[];Ca(new Da,a,b);return b.join("")}
function Da(){}
function Ca(a,b,c){if(null==b)c.push("null");else{if("object"==typeof b){if(u(b)){var d=b;b=d.length;c.push("[");for(var e="",f=0;f<b;f++)c.push(e),e=d[f],Ca(a,e,c),e=",";c.push("]");return}if(b instanceof String||b instanceof Number||b instanceof Boolean)b=b.valueOf();else{c.push("{");f="";for(d in b)Object.prototype.hasOwnProperty.call(b,d)&&(e=b[d],"function"!=typeof e&&(c.push(f),Ea(d,c),c.push(":"),Ca(a,e,c),f=","));c.push("}");return}}switch(typeof b){case "string":Ea(b,c);break;case "number":c.push(isFinite(b)&&
!isNaN(b)?String(b):"null");break;case "boolean":c.push(String(b));break;case "function":c.push("null");break;default:throw Error("Unknown type: "+typeof b);}}}
var Fa={'"':'\\"',"\\":"\\\\","/":"\\/","\b":"\\b","\f":"\\f","\n":"\\n","\r":"\\r","\t":"\\t","\x0B":"\\u000b"},Ga=/\uffff/.test("\uffff")?/[\\\"\x00-\x1f\x7f-\uffff]/g:/[\\\"\x00-\x1f\x7f-\xff]/g;function Ea(a,b){b.push('"',a.replace(Ga,function(a){var b=Fa[a];b||(b="\\u"+(a.charCodeAt(0)|65536).toString(16).substr(1),Fa[a]=b);return b}),'"')}
;function Ha(a,b){this.width=a;this.height=b}
g=Ha.prototype;g.clone=function(){return new Ha(this.width,this.height)};
g.lf=function(){return this.width*this.height};
g.aspectRatio=function(){return this.width/this.height};
g.isEmpty=function(){return!this.lf()};
g.ceil=function(){this.width=Math.ceil(this.width);this.height=Math.ceil(this.height);return this};
g.floor=function(){this.width=Math.floor(this.width);this.height=Math.floor(this.height);return this};
g.round=function(){this.width=Math.round(this.width);this.height=Math.round(this.height);return this};function Ia(a,b,c){for(var d in a)b.call(c,a[d],d,a)}
function Ja(a,b){var c={},d;for(d in a)b.call(void 0,a[d],d,a)&&(c[d]=a[d]);return c}
function Ka(a,b,c){var d={},e;for(e in a)d[e]=b.call(c,a[e],e,a);return d}
function La(a,b){for(var c in a)if(b.call(void 0,a[c],c,a))return!0;return!1}
function Ma(a){var b=0,c;for(c in a)b++;return b}
function Na(a){var b=[],c=0,d;for(d in a)b[c++]=a[d];return b}
function Oa(a){var b=[],c=0,d;for(d in a)b[c++]=d;return b}
function Pa(a,b){return null!==a&&b in a}
function Qa(a){var b=Ra,c;for(c in b)if(a.call(void 0,b[c],c,b))return c}
function Sa(a){for(var b in a)return!1;return!0}
function Ta(a){for(var b in a)delete a[b]}
function Ua(a,b,c){if(null!==a&&b in a)throw Error('The object already contains the key "'+b+'"');a[b]=c}
function Va(a,b,c){return null!==a&&b in a?a[b]:c}
function Wa(a){var b={},c;for(c in a)b[c]=a[c];return b}
function Xa(a){var b=fa(a);if("object"==b||"array"==b){if(ia(a.clone))return a.clone();var b="array"==b?[]:{},c;for(c in a)b[c]=Xa(a[c]);return b}return a}
var Ya="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function Za(a,b){for(var c,d,e=1;e<arguments.length;e++){d=arguments[e];for(c in d)a[c]=d[c];for(var f=0;f<Ya.length;f++)c=Ya[f],Object.prototype.hasOwnProperty.call(d,c)&&(a[c]=d[c])}}
function $a(a){var b=arguments.length;if(1==b&&u(arguments[0]))return $a.apply(null,arguments[0]);for(var c={},d=0;d<b;d++)c[arguments[d]]=!0;return c}
;function ab(a){ab[" "](a);return a}
ab[" "]=da;function bb(a,b){try{return ab(a[b]),!0}catch(c){}return!1}
function cb(a,b){var c=db;return Object.prototype.hasOwnProperty.call(c,a)?c[a]:c[a]=b(a)}
;function eb(){}
;function fb(a,b){var c=a.length-b.length;return 0<=c&&a.indexOf(b,c)==c}
function gb(a,b){for(var c=a.split("%s"),d="",e=Array.prototype.slice.call(arguments,1);e.length&&1<c.length;)d+=c.shift()+e.shift();return d+c.join("%s")}
var hb=String.prototype.trim?function(a){return a.trim()}:function(a){return a.replace(/^[\s\xa0]+|[\s\xa0]+$/g,"")};
function ib(a){return decodeURIComponent(a.replace(/\+/g," "))}
function jb(a){if(!kb.test(a))return a;-1!=a.indexOf("&")&&(a=a.replace(lb,"&amp;"));-1!=a.indexOf("<")&&(a=a.replace(mb,"&lt;"));-1!=a.indexOf(">")&&(a=a.replace(nb,"&gt;"));-1!=a.indexOf('"')&&(a=a.replace(ob,"&quot;"));-1!=a.indexOf("'")&&(a=a.replace(pb,"&#39;"));-1!=a.indexOf("\x00")&&(a=a.replace(qb,"&#0;"));return a}
var lb=/&/g,mb=/</g,nb=/>/g,ob=/"/g,pb=/'/g,qb=/\x00/g,kb=/[\x00&<>"']/;function rb(a){return-1!=a.indexOf("&")?"document"in n?sb(a):tb(a):a}
function sb(a){var b={"&amp;":"&","&lt;":"<","&gt;":">","&quot;":'"'},c;c=n.document.createElement("div");return a.replace(ub,function(a,e){var d=b[a];if(d)return d;if("#"==e.charAt(0)){var h=Number("0"+e.substr(1));isNaN(h)||(d=String.fromCharCode(h))}d||(c.innerHTML=a+" ",d=c.firstChild.nodeValue.slice(0,-1));return b[a]=d})}
function tb(a){return a.replace(/&([^;]+);/g,function(a,c){switch(c){case "amp":return"&";case "lt":return"<";case "gt":return">";case "quot":return'"';default:if("#"==c.charAt(0)){var b=Number("0"+c.substr(1));if(!isNaN(b))return String.fromCharCode(b)}return a}})}
var ub=/&([^;\s<&]+);?/g,vb=String.prototype.repeat?function(a,b){return a.repeat(b)}:function(a,b){return Array(b+1).join(a)};
function wb(){return Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^qa()).toString(36)}
function xb(a,b){return a<b?-1:a>b?1:0}
function yb(a){for(var b=0,c=0;c<a.length;++c)b=31*b+a.charCodeAt(c)>>>0;return b}
function zb(a){return String(a).replace(/\-([a-z])/g,function(a,c){return c.toUpperCase()})}
function Ab(a){var b=v(void 0)?"undefined".replace(/([-()\[\]{}+?*.$\^|,:#<!\\])/g,"\\$1").replace(/\x08/g,"\\x08"):"\\s";return a.replace(new RegExp("(^"+(b?"|["+b+"]+":"")+")([a-z])","g"),function(a,b,e){return b+e.toUpperCase()})}
;function Bb(){}
ea(Bb);Bb.prototype.b=0;function y(a,b){return a?a.dataset?a.dataset[Cb(b)]:a.getAttribute("data-"+b):null}
var Db={};function Cb(a){return Db[a]||(Db[a]=String(a).replace(/\-([a-z])/g,function(a,c){return c.toUpperCase()}))}
function Eb(a,b){return a?a.dataset?Cb(b)in a.dataset:a.hasAttribute?!!a.hasAttribute("data-"+b):!!a.getAttribute("data-"+b):!1}
function Fb(a){a&&(a.dataset?delete a.dataset[Cb("current-selection")]:a.removeAttribute("data-current-selection"))}
function Gb(a,b,c){a&&(a.dataset?a.dataset[Cb(b)]=String(c):a.setAttribute("data-"+b,c))}
;var Hb={stopImmediatePropagation:1,stopPropagation:1,preventMouseEvent:1,preventManipulation:1,preventDefault:1,layerX:1,layerY:1,screenX:1,screenY:1,scale:1,rotation:1,webkitMovementX:1,webkitMovementY:1};
function Ib(a){this.type="";this.state=this.source=this.data=this.currentTarget=this.relatedTarget=this.target=null;this.charCode=this.keyCode=0;this.shiftKey=this.ctrlKey=this.altKey=!1;this.clientY=this.clientX=0;this.changedTouches=this.touches=null;if(a=a||window.event){this.event=a;for(var b in a)b in Hb||(this[b]=a[b]);(b=a.target||a.srcElement)&&3==b.nodeType&&(b=b.parentNode);this.target=b;if(b=a.relatedTarget)try{b=b.nodeName?b:null}catch(c){b=null}else"mouseover"==this.type?b=a.fromElement:
"mouseout"==this.type&&(b=a.toElement);this.relatedTarget=b;this.clientX=void 0!=a.clientX?a.clientX:a.pageX;this.clientY=void 0!=a.clientY?a.clientY:a.pageY;this.keyCode=a.keyCode?a.keyCode:a.which;this.charCode=a.charCode||("keypress"==this.type?this.keyCode:0);this.altKey=a.altKey;this.ctrlKey=a.ctrlKey;this.shiftKey=a.shiftKey}}
Ib.prototype.preventDefault=function(){this.event&&(this.event.returnValue=!1,this.event.preventDefault&&this.event.preventDefault())};
Ib.prototype.stopPropagation=function(){this.event&&(this.event.cancelBubble=!0,this.event.stopPropagation&&this.event.stopPropagation())};
Ib.prototype.stopImmediatePropagation=function(){this.event&&(this.event.cancelBubble=!0,this.event.stopImmediatePropagation&&this.event.stopImmediatePropagation())};var Jb=window.performance&&window.performance.timing&&window.performance.now?function(){return window.performance.timing.navigationStart+window.performance.now()}:function(){return(new Date).getTime()},Kb="Microsoft Internet Explorer"==navigator.appName;
function Lb(a,b){if(1<b.length)a[b[0]]=b[1];else{var c=b[0],d;for(d in c)a[d]=c[d]}}
;function Mb(){}
;var Nb=p(XMLHttpRequest)?function(){return new XMLHttpRequest}:p(ActiveXObject)?function(){return new ActiveXObject("Microsoft.XMLHTTP")}:null;
function Ob(){if(!Nb)return null;var a=Nb();return"open"in a?a:null}
;function Pb(a){this.topic=a}
Pb.prototype.toString=function(){return this.topic};var Qb=window.performance||window.mozPerformance||window.msPerformance||window.webkitPerformance||{};function Rb(a){this.g=a||2E4;this.pb=1;this.b=this.f=null}
Rb.prototype.get=function(){return this.pb};
Rb.prototype.play=function(a){var b=qa();if(null!=this.f&&null!=this.b&&a>this.b&&b>this.f){var c=b-this.f,d=(a-this.b)/c;2>d&&.5<d&&(c=Math.min(1,c/this.g),this.pb=this.pb*(1-c)+d*c)}this.f=b;this.b=a};
function Sb(a){a.f=null;a.b=null}
;function Tb(a){this.action=a;this.wfv=!1}
;function Ub(){this.L=this.L;this.wb=this.wb}
Ub.prototype.L=!1;Ub.prototype.dispose=function(){this.L||(this.L=!0,this.G())};
function Vb(a,b){Wb(a,pa(Xb,b))}
function Wb(a,b){a.L?p(void 0)?b.call(void 0):b():(a.wb||(a.wb=[]),a.wb.push(p(void 0)?w(b,void 0):b))}
Ub.prototype.G=function(){if(this.wb)for(;this.wb.length;)this.wb.shift()()};
function Xb(a){a&&"function"==typeof a.dispose&&a.dispose()}
function Yb(a){for(var b=0,c=arguments.length;b<c;++b){var d=arguments[b];ga(d)?Yb.apply(null,d):Xb(d)}}
;(function(){for(var a=["ms","moz","webkit","o"],b=0,c;c=a[b]&&!n.requestAnimationFrame;++b)n.requestAnimationFrame=n[c+"RequestAnimationFrame"],n.cancelAnimationFrame=n[c+"CancelAnimationFrame"]||n[c+"CancelRequestAnimationFrame"];if(!n.requestAnimationFrame){var d=0;n.requestAnimationFrame=function(a){var b=(new Date).getTime(),c=Math.max(0,16-(b-d));d=b+c;return n.setTimeout(function(){a(b+c)},c)};
n.cancelAnimationFrame||(n.cancelAnimationFrame=function(a){clearTimeout(a)})}})();
var Zb=[[],[]],$b=0,ac=!1,bc=0;function cc(a,b){var c=bc++,d={fg:{id:c,eb:a.measure,context:b},lg:{id:c,eb:a.kg,context:b},state:{},args:void 0,Lc:!1};return function(){0<arguments.length?(d.args||(d.args=[]),d.args.length=0,d.args.push.apply(d.args,arguments),d.args.push(d.state)):d.args&&0!=d.args.length?(d.args[0]=d.state,d.args.length=1):d.args=[d.state];d.Lc||(d.Lc=!0,Zb[$b].push(d));ac||(ac=!0,window.requestAnimationFrame(dc))}}
function dc(){ac=!1;var a=Zb[$b],b=a.length;$b=($b+1)%2;for(var c,d=0;d<b;++d){c=a[d];var e=c.fg;c.Lc=!1;e.eb&&e.eb.apply(e.context,c.args)}for(d=0;d<b;++d)c=a[d],e=c.lg,c.Lc=!1,e.eb&&e.eb.apply(e.context,c.args),c.state={};a.length=0}
;var fc="closure_listenable_"+(1E6*Math.random()|0);function gc(a){return!(!a||!a[fc])}
var hc=0;var ic;a:{var jc=n.navigator;if(jc){var kc=jc.userAgent;if(kc){ic=kc;break a}}ic=""}function z(a){return-1!=ic.indexOf(a)}
;function lc(a){this.b=a||{cookie:""}}
g=lc.prototype;g.isEnabled=function(){return navigator.cookieEnabled};
g.set=function(a,b,c,d,e,f){if(/[;=\s]/.test(a))throw Error('Invalid cookie name "'+a+'"');if(/[;\r\n]/.test(b))throw Error('Invalid cookie value "'+b+'"');p(c)||(c=-1);e=e?";domain="+e:"";d=d?";path="+d:"";f=f?";secure":"";c=0>c?"":0==c?";expires="+(new Date(1970,1,1)).toUTCString():";expires="+(new Date(qa()+1E3*c)).toUTCString();this.b.cookie=a+"="+b+e+d+c+f};
g.get=function(a,b){for(var c=a+"=",d=(this.b.cookie||"").split(";"),e=0,f;e<d.length;e++){f=hb(d[e]);if(0==f.lastIndexOf(c,0))return f.substr(c.length);if(f==a)return""}return b};
g.remove=function(a,b,c){var d=p(this.get(a));this.set(a,"",0,b,c);return d};
g.xa=function(){return mc(this).keys};
g.X=function(){return mc(this).values};
g.isEmpty=function(){return!this.b.cookie};
g.wa=function(){return this.b.cookie?(this.b.cookie||"").split(";").length:0};
g.cc=function(a){for(var b=mc(this).values,c=0;c<b.length;c++)if(b[c]==a)return!0;return!1};
g.clear=function(){for(var a=mc(this).keys,b=a.length-1;0<=b;b--)this.remove(a[b])};
function mc(a){a=(a.b.cookie||"").split(";");for(var b=[],c=[],d,e,f=0;f<a.length;f++)e=hb(a[f]),d=e.indexOf("="),-1==d?(b.push(""),c.push(e)):(b.push(e.substring(0,d)),c.push(e.substring(d+1)));return{keys:b,values:c}}
var nc=new lc("undefined"==typeof document?null:document);nc.f=3950;var oc=window.yt&&window.yt.config_||window.ytcfg&&window.ytcfg.data_||{};r("yt.config_",oc,void 0);function pc(a){Lb(oc,arguments)}
function B(a,b){return a in oc?oc[a]:b}
function qc(a){return B(a,void 0)}
;function rc(a){a=a||{};this.url=a.url||"";this.urlV9As2=a.url_v9as2||"";this.args=a.args||Wa(sc);this.assets=a.assets||{};this.attrs=a.attrs||Wa(tc);this.params=a.params||Wa(uc);this.minVersion=a.min_version||"8.0.0";this.fallback=a.fallback||null;this.fallbackMessage=a.fallbackMessage||null;this.html5=!!a.html5;this.disable=a.disable||{};this.loaded=!!a.loaded;this.messages=a.messages||{}}
var sc={enablejsapi:1},tc={},uc={allowscriptaccess:"always",allowfullscreen:"true",bgcolor:"#000000"};function vc(a){a instanceof rc||(a=new rc(a));return a}
rc.prototype.clone=function(){var a=new rc,b;for(b in this)if(this.hasOwnProperty(b)){var c=this[b];"object"==fa(c)?a[b]=Wa(c):a[b]=c}return a};var wc={"api.invalidparam":2,auth:150,"drm.auth":150,"heartbeat.net":150,"heartbeat.servererror":150,"heartbeat.stop":150,"html5.unsupportedads":5,"fmt.noneavailable":5,"fmt.decode":5,"fmt.unplayable":5,"html5.missingapi":5,"html5.unsupportedlive":5,"drm.unavailable":5};function xc(a,b){Tb.call(this,"set-drive-options");this.appId=a;this.appOrigin=b}
x(xc,Tb);function yc(a){Tb.call(this,"visibility");this.visible=a}
x(yc,Tb);function zc(a){return a[a.length-1]}
var Ac=Array.prototype.indexOf?function(a,b,c){return Array.prototype.indexOf.call(a,b,c)}:function(a,b,c){c=null==c?0:0>c?Math.max(0,a.length+c):c;
if(v(a))return v(b)&&1==b.length?a.indexOf(b,c):-1;for(;c<a.length;c++)if(c in a&&a[c]===b)return c;return-1},Bc=Array.prototype.lastIndexOf?function(a,b,c){return Array.prototype.lastIndexOf.call(a,b,null==c?a.length-1:c)}:function(a,b,c){c=null==c?a.length-1:c;
0>c&&(c=Math.max(0,a.length+c));if(v(a))return v(b)&&1==b.length?a.lastIndexOf(b,c):-1;for(;0<=c;c--)if(c in a&&a[c]===b)return c;return-1},D=Array.prototype.forEach?function(a,b,c){Array.prototype.forEach.call(a,b,c)}:function(a,b,c){for(var d=a.length,e=v(a)?a.split(""):a,f=0;f<d;f++)f in e&&b.call(c,e[f],f,a)},Cc=Array.prototype.filter?function(a,b,c){return Array.prototype.filter.call(a,b,c)}:function(a,b,c){for(var d=a.length,e=[],f=0,h=v(a)?a.split(""):a,k=0;k<d;k++)if(k in h){var l=h[k];
b.call(c,l,k,a)&&(e[f++]=l)}return e},Dc=Array.prototype.map?function(a,b,c){return Array.prototype.map.call(a,b,c)}:function(a,b,c){for(var d=a.length,e=Array(d),f=v(a)?a.split(""):a,h=0;h<d;h++)h in f&&(e[h]=b.call(c,f[h],h,a));
return e},Ec=Array.prototype.every?function(a,b,c){return Array.prototype.every.call(a,b,c)}:function(a,b,c){for(var d=a.length,e=v(a)?a.split(""):a,f=0;f<d;f++)if(f in e&&!b.call(c,e[f],f,a))return!1;
return!0};
function Fc(a,b,c){b=Gc(a,b,c);return 0>b?null:v(a)?a.charAt(b):a[b]}
function Gc(a,b,c){for(var d=a.length,e=v(a)?a.split(""):a,f=0;f<d;f++)if(f in e&&b.call(c,e[f],f,a))return f;return-1}
function Hc(a){var b=v(a)?a.split(""):a;for(a=a.length-1;0<=a;a--)if(a in b&&za.call(void 0,b[a]))return a;return-1}
function E(a,b){return 0<=Ac(a,b)}
function Ic(a){if(!u(a))for(var b=a.length-1;0<=b;b--)delete a[b];a.length=0}
function Jc(a,b){var c=Ac(a,b),d;(d=0<=c)&&Kc(a,c);return d}
function Kc(a,b){Array.prototype.splice.call(a,b,1)}
function Lc(a){return Array.prototype.concat.apply([],arguments)}
function Mc(a){var b=a.length;if(0<b){for(var c=Array(b),d=0;d<b;d++)c[d]=a[d];return c}return[]}
function Nc(a,b){for(var c=1;c<arguments.length;c++){var d=arguments[c];if(ga(d)){var e=a.length||0,f=d.length||0;a.length=e+f;for(var h=0;h<f;h++)a[e+h]=d[h]}else a.push(d)}}
function Oc(a,b,c,d){Array.prototype.splice.apply(a,Pc(arguments,1))}
function Pc(a,b,c){return 2>=arguments.length?Array.prototype.slice.call(a,b):Array.prototype.slice.call(a,b,c)}
function Qc(a,b){for(var c=0,d=a.length,e;c<d;){var f=c+d>>1,h;h=b.call(void 0,a[f],f,a);0<h?c=f+1:(d=f,e=!h)}return e?c:~c}
function Rc(a,b){a.sort(b||Sc)}
function Sc(a,b){return a>b?1:a<b?-1:0}
function Tc(a){for(var b=[],c=0;c<arguments.length;c++){var d=arguments[c];if(u(d))for(var e=0;e<d.length;e+=8192)for(var f=Tc.apply(null,Pc(d,e,e+8192)),h=0;h<f.length;h++)b.push(f[h]);else b.push(d)}return b}
;function Uc(){this.f=this.b=null}
var Wc=new va(function(){return new Vc},function(a){a.reset()},100);
Uc.prototype.remove=function(){var a=null;this.b&&(a=this.b,this.b=this.b.next,this.b||(this.f=null),a.next=null);return a};
function Vc(){this.next=this.scope=this.eb=null}
Vc.prototype.set=function(a,b){this.eb=a;this.scope=b;this.next=null};
Vc.prototype.reset=function(){this.next=this.scope=this.eb=null};function Xc(a,b){this.type=a;this.currentTarget=this.target=b;this.defaultPrevented=this.f=!1;this.Ve=!0}
Xc.prototype.stopPropagation=function(){this.f=!0};
Xc.prototype.preventDefault=function(){this.defaultPrevented=!0;this.Ve=!1};
function Yc(a){a.stopPropagation()}
;function Zc(a,b,c,d,e){this.listener=a;this.b=null;this.src=b;this.type=c;this.capture=!!d;this.Jc=e;this.key=++hc;this.Xb=this.uc=!1}
function $c(a){a.Xb=!0;a.listener=null;a.b=null;a.src=null;a.Jc=null}
;function ad(a,b){this.start=a<b?a:b;this.end=a<b?b:a}
ad.prototype.clone=function(){return new ad(this.start,this.end)};function bd(){this.b="";this.f=cd}
bd.prototype.nc=!0;bd.prototype.jc=function(){return this.b};
bd.prototype.toString=function(){return"Const{"+this.b+"}"};
function dd(a){return a instanceof bd&&a.constructor===bd&&a.f===cd?a.b:"type_error:Const"}
var cd={};function ed(a){var b=new bd;b.b=a;return b}
ed("");var fd=/^(?:([^:/?#.]+):)?(?:\/\/(?:([^/?#]*)@)?([^/#?]*?)(?::([0-9]+))?(?=[/#?]|$))?([^?#]+)?(?:\?([^#]*))?(?:#([\s\S]*))?$/;function gd(a){return a.match(fd)}
function hd(a){return a?decodeURI(a):a}
function id(a,b){if(a)for(var c=a.split("&"),d=0;d<c.length;d++){var e=c[d].indexOf("="),f,h=null;0<=e?(f=c[d].substring(0,e),h=c[d].substring(e+1)):f=c[d];b(f,h?ib(h):"")}}
function jd(a){if(a[1]){var b=a[0],c=b.indexOf("#");0<=c&&(a.push(b.substr(c)),a[0]=b=b.substr(0,c));c=b.indexOf("?");0>c?a[1]="?":c==b.length-1&&(a[1]=void 0)}return a.join("")}
function kd(a,b,c){if(u(b))for(var d=0;d<b.length;d++)kd(a,String(b[d]),c);else null!=b&&c.push("&",a,""===b?"":"=",encodeURIComponent(String(b)))}
function ld(a,b){for(var c in b)kd(c,b[c],a);return a}
var md=/#|$/;function nd(a,b){var c=t("yt.logging.errors.log");c?c(a,b,void 0,void 0,void 0):(c=B("ERRORS",[]),c.push([a,b,void 0,void 0,void 0]),pc("ERRORS",c))}
function od(a){return a&&window.yterr?function(){try{return a.apply(this,arguments)}catch(b){nd(b)}}:a}
;function pd(a){return B("EXPERIMENT_FLAGS",{})[a]}
;var qd=window.yt&&window.yt.msgs_||window.ytcfg&&window.ytcfg.msgs||{};r("yt.msgs_",qd,void 0);ra=function(a,b){b=void 0===b?{}:b;var c=a in qd?qd[a]:a,d;for(d in b)var e=(""+b[d]).replace(/\$/g,"$$$$"),c=c.replace(new RegExp("\\{\\$"+d+"\\}","gi"),e),c=c.replace(new RegExp("\\$"+d,"gi"),e);return c};
function rd(a,b){b=void 0===b?{}:b;var c=a in qd?qd[a]:void 0,c=c||"",d={},e;for(e in b)d.Vc=e,c=c.replace(new RegExp("\\$"+d.Vc,"gi"),function(a){return function(){return b[a.Vc]}}(d)),d={Vc:d.Vc};
return c}
function sd(a){Lb(qd,arguments)}
;function td(a,b,c){c.context&&c.context.capabilities&&(c=c.context.capabilities,c.snapshot||c.golden)&&(a="vix");return"/youtubei/"+a+"/"+b}
;function ud(a,b,c){var d=[],e=[];if(1==(u(c)?2:1))return e=[b,a],D(d,function(a){e.push(a)}),vd(e.join(" "));
var f=[],h=[];D(c,function(a){h.push(a.key);f.push(a.value)});
c=Math.floor((new Date).getTime()/1E3);e=0==f.length?[c,b,a]:[f.join(":"),c,b,a];D(d,function(a){e.push(a)});
a=vd(e.join(" "));a=[c,a];0==h.length||a.push(h.join(""));return a.join("_")}
function vd(a){var b=ta();b.update(a);return b.qf().toLowerCase()}
;function wd(a){this.b=a;this.f={}}
function xd(a){var b=Ja(a.f,function(a){return null!==a}),b=Sa(b)?null:b;
a=[a.b,a.g,b];b=Hc(a);return a=a.slice(0,b+1)}
wd.prototype.toString=function(){var a=xd(this);return"("+Dc(a,function(a){return Ba(a)}).join(",")+")"};
wd.prototype.getId=function(){return this.b};function yd(a){if(a.classList)return a.classList;a=a.className;return v(a)&&a.match(/\S+/g)||[]}
function F(a,b){return a.classList?a.classList.contains(b):E(yd(a),b)}
function G(a,b){a.classList?a.classList.add(b):F(a,b)||(a.className+=0<a.className.length?" "+b:b)}
function zd(a,b){if(a.classList)D(b,function(b){G(a,b)});
else{var c={};D(yd(a),function(a){c[a]=!0});
D(b,function(a){c[a]=!0});
a.className="";for(var d in c)a.className+=0<a.className.length?" "+d:d}}
function H(a,b){a.classList?a.classList.remove(b):F(a,b)&&(a.className=Cc(yd(a),function(a){return a!=b}).join(" "))}
function Ad(a,b){a.classList?D(b,function(b){H(a,b)}):a.className=Cc(yd(a),function(a){return!E(b,a)}).join(" ")}
function Bd(a,b,c){c?G(a,b):H(a,b)}
function Cd(a,b,c){F(a,b)&&(H(a,b),G(a,c))}
function Dd(a,b){var c=!F(a,b);Bd(a,b,c)}
function Ed(a,b,c){H(a,b);G(a,c)}
;function Fd(a){this.src=a;this.b={};this.f=0}
function Gd(a,b,c,d,e,f){var h=b.toString();b=a.b[h];b||(b=a.b[h]=[],a.f++);var k=Hd(b,c,e,f);-1<k?(a=b[k],d||(a.uc=!1)):(a=new Zc(c,a.src,h,!!e,f),a.uc=d,b.push(a));return a}
Fd.prototype.remove=function(a,b,c,d){a=a.toString();if(!(a in this.b))return!1;var e=this.b[a];b=Hd(e,b,c,d);return-1<b?($c(e[b]),Kc(e,b),0==e.length&&(delete this.b[a],this.f--),!0):!1};
function Id(a,b){var c=b.type;if(!(c in a.b))return!1;var d=Jc(a.b[c],b);d&&($c(b),0==a.b[c].length&&(delete a.b[c],a.f--));return d}
Fd.prototype.gc=function(a,b,c,d){a=this.b[a.toString()];var e=-1;a&&(e=Hd(a,b,c,d));return-1<e?a[e]:null};
Fd.prototype.hasListener=function(a,b){var c=p(a),d=c?a.toString():"",e=p(b);return La(this.b,function(a){for(var f=0;f<a.length;++f)if(!(c&&a[f].type!=d||e&&a[f].capture!=b))return!0;return!1})};
function Hd(a,b,c,d){for(var e=0;e<a.length;++e){var f=a[e];if(!f.Xb&&f.listener==b&&f.capture==!!c&&f.Jc==d)return e}return-1}
;function Jd(){this.b="";this.f=Kd}
Jd.prototype.nc=!0;Jd.prototype.jc=function(){return this.b};
Jd.prototype.yd=!0;Jd.prototype.zc=function(){return 1};
function Ld(a){if(a instanceof Jd&&a.constructor===Jd&&a.f===Kd)return a.b;fa(a);return"type_error:TrustedResourceUrl"}
var Kd={};function Md(a){var b=new Jd;b.b=a;return b}
;function Nd(){return(z("Chrome")||z("CriOS"))&&!z("Edge")}
;function Od(a,b,c){return Math.min(Math.max(a,b),c)}
;function Pd(a){return a.wa&&"function"==typeof a.wa?a.wa():ga(a)||v(a)?a.length:Ma(a)}
function Qd(a){if(a.X&&"function"==typeof a.X)return a.X();if(v(a))return a.split("");if(ga(a)){for(var b=[],c=a.length,d=0;d<c;d++)b.push(a[d]);return b}return Na(a)}
function Rd(a){if(a.xa&&"function"==typeof a.xa)return a.xa();if(!a.X||"function"!=typeof a.X){if(ga(a)||v(a)){var b=[];a=a.length;for(var c=0;c<a;c++)b.push(c);return b}return Oa(a)}}
function Sd(a,b,c){if(a.forEach&&"function"==typeof a.forEach)a.forEach(b,c);else if(ga(a)||v(a))D(a,b,c);else for(var d=Rd(a),e=Qd(a),f=e.length,h=0;h<f;h++)b.call(c,e[h],d&&d[h],a)}
function Td(a,b){if("function"==typeof a.every)return a.every(b,void 0);if(ga(a)||v(a))return Ec(a,b,void 0);for(var c=Rd(a),d=Qd(a),e=d.length,f=0;f<e;f++)if(!b.call(void 0,d[f],c&&c[f],a))return!1;return!0}
;function Ud(){this.b=B("ALT_PREF_COOKIE_NAME","PREF");var a=nc.get(""+this.b,void 0);if(a)for(var a=unescape(a).split("&"),b=0;b<a.length;b++){var c=a[b].split("="),d=c[0];(c=c[1])&&(Vd[d]=c.toString())}}
ea(Ud);var Vd=t("yt.prefs.UserPrefs.prefs_")||{};r("yt.prefs.UserPrefs.prefs_",Vd,void 0);function Wd(a){if(/^f([1-9][0-9]*)$/.test(a))throw Error("ExpectedRegexMatch: "+a);}
function Xd(a){if(!/^\w+$/.test(a))throw Error("ExpectedRegexMismatch: "+a);}
Ud.prototype.get=function(a,b){Xd(a);Wd(a);var c=void 0!==Vd[a]?Vd[a].toString():null;return null!=c?c:b?b:""};
Ud.prototype.set=function(a,b){Xd(a);Wd(a);if(null==b)throw Error("ExpectedNotNull");Vd[a]=b.toString()};
Ud.prototype.remove=function(a){Xd(a);Wd(a);delete Vd[a]};
Ud.prototype.clear=function(){Vd={}};function Yd(a,b){this.version=a;this.args=b}
;function Zd(a,b){ia(a)&&(a=od(a));return window.setTimeout(a,b)}
;function $d(a){"?"==a.charAt(0)&&(a=a.substr(1));a=a.split("&");for(var b={},c=0,d=a.length;c<d;c++){var e=a[c].split("=");if(1==e.length&&e[0]||2==e.length){var f=ib(e[0]||""),e=ib(e[1]||"");f in b?u(b[f])?Nc(b[f],e):b[f]=[b[f],e]:b[f]=e}}return b}
function ae(a,b){var c=a.split("#",2);a=c[0];var c=1<c.length?"#"+c[1]:"",d=a.split("?",2);a=d[0];var d=$d(d[1]||""),e;for(e in b)d[e]=b[e];return jd(ld([a],d))+c}
function be(a){a=ld([],a);a[0]="";return a.join("")}
;var ce=qa().toString();function de(a,b){this.end=b;this.start=Math.min(this.end,a)}
function ee(a){Rc(a,function(a,b){return a.start-b.start});
for(var b=a.length,c=[],d=0;d<b;){for(var e=a[d].start,f=a[d].end,d=d+1;d<b&&a[d].start<=f;)f=Math.max(f,a[d].end),d++;c.push(new de(e,f))}return c}
function fe(a,b){var c=[];b=ee(b);D(b,function(b){(b=a.start>b.end||b.start>a.end?null:new de(Math.max(a.start,b.start),Math.min(a.end,b.end)))&&c.push(b)});
return ee(c)}
;function ge(a,b){return a instanceof he||a instanceof ie?a:u(a)?new he(b,a):ja(a)?new ie(b,a):a}
function je(a){var b=fa(a);"object"==b&&(b=fa(a.S));return b}
function ke(a){var b={};Ia(a,function(a){b[a]=[]});
return b}
function le(){this.b={}}
function me(a,b,c){a=a.b[b];for(b=0;b<a.length;b++)a[b](c)}
le.prototype.addListener=function(a,b){this.b[a].push(b)};
le.prototype.Wb=function(){for(var a in this.b)this.b[a]=[]};
function ne(a){this.f=a;this.i="fbx"+ka(this);this.h={}}
x(ne,le);function oe(a){me(a.f,"beforeChange",!0)}
function pe(a){var b=new qe(a);re(a,b);me(a.f,"changed",!0)}
function re(a,b){me(a,"objectChanged",b);Ia(a.h,function(a){a.getId()!=b.b&&re(a,b)},a)}
ne.prototype.getId=function(){return this.i};
function se(a,b){b instanceof ne&&(b.h[a.getId()]=a)}
function te(a,b){b instanceof ne&&delete b.h[a.getId()]}
function ue(){}
function qe(a){this.b=a.getId()}
x(qe,ue);function ve(a,b,c){this.b=Pc(a,b,b+c)}
ve.prototype.size=function(){return this.b.length};
ve.prototype.get=function(a){return this.b[a]};
function we(a,b){this.b=a;this.f=b}
x(we,ue);we.prototype.X=function(){return this.f};
function xe(a,b,c){this.qg=b;this.mg=c}
x(xe,ue);function he(a,b){ne.call(this,a);this.S=[];b&&(this.S=Dc(b,function(a){return ge(a,this.f)},this),D(this.S,function(a){se(this,a)},this));
this.b=ke(ye)}
x(he,ne);var ye={Fh:"valuesAdded",Gh:"valuesRemoved",Hh:"valuesSet",hf:"objectChanged"};g=he.prototype;g.size=function(){return this.S.length};
g.isEmpty=function(){return 0==this.S.length};
function ze(a,b,c){oe(a);c=ge(c,a.f);se(a,c);Oc(a.S,b,0,c);me(a,"valuesAdded",new we(b,new ve(a.S,b,1)));pe(a)}
g.clear=function(){oe(this);var a=this.size(),a=new we(0,new ve(this.S,0,a));D(this.S,function(a){te(this,a)},this);
Ic(this.S);me(this,"valuesRemoved",a);pe(this)};
g.le=function(a){return je(this.S[a])};
g.get=function(a){return this.S[a]};
g.set=function(a,b){oe(this);var c=new ve(this.S,a,1),d=ge(b,this.f);se(this,d);this.S[a]=d;me(this,"valuesSet",new xe(0,c,new ve(this.S,a,1)));pe(this)};
g.remove=function(a){oe(this);var b=new we(a,new ve(this.S,a,1));te(this,this.S[a]);Kc(this.S,a);me(this,"valuesRemoved",b);pe(this)};
function Ae(a,b,c){this.rb=a;this.pg=b;this.Gd=c}
x(Ae,ue);function ie(a,b){ne.call(this,a);this.S={};this.g=0;b&&(this.S=Ka(b,function(a){this.g++;return ge(a,this.f)},this),Ia(this.S,function(a){se(this,a)},this));
this.b=ke(Be)}
x(ie,ne);var Be={Ih:"valueChanged",hf:"objectChanged"};g=ie.prototype;g.size=function(){return this.g};
g.isEmpty=function(){return 0==this.g};
g.le=function(a){return je(this.S[a])};
g.get=function(a){return this.S[a]};
g.put=function(a,b){oe(this);var c=this.S[a];p(c)||(c=null,this.g++);var d=ge(b,this.f);se(this,d);c=new Ae(a,c,d);this.S[a]=d;me(this,"valueChanged",c);pe(this)};
g.remove=function(a){oe(this);var b=this.S[a];te(this,b);var c=new Ae(a,b,null);delete this.S[a];p(b)&&this.g--;me(this,"valueChanged",c);pe(this)};
g.clear=function(){for(var a in this.S)this.remove(a)};
g.xa=function(){return Oa(this.S)};
function Ce(){this.f=new ie(this);this.b=ke(De)}
x(Ce,le);var De={Ah:"beforeChange",Bh:"changed"};Ce.prototype.create=function(a){switch(a){case "List":return new he(this);case "Map":return new ie(this)}return null};function Ee(a,b){var c={};Fe(c,a,b);return c}
function Fe(a,b,c){Ta(a);Za(a,b);(c=b.effects||c[a.type])&&(a.effects=Dc(c,function(a){return Xa(a)}));
"start_ms"in a&&"end_ms"in a||(a.start_ms=0,a.end_ms=b.length_ms);a.role="clip"}
;function Ge(a,b){E([0,1,2,3],b)||(b=1);var c=Math.pow(10,3-b);a=Math.floor(a/c)*c;var d=Math.floor(a/36E5);a-=36E5*d;var e=Math.floor(a/6E4);a-=6E4*e;var f=Math.floor(a/1E3),c=d?d+":":"",d=(d&&10>e?"0"+e:e)+":",e=10>f?"0"+f:f,h="";b&&(f=a-1E3*f,f=p(void 0)?f.toFixed(void 0):String(f),h=f.indexOf("."),-1==h&&(h=f.length),h=vb("0",Math.max(0,3-h))+f,h="."+h.substring(0,b));return c+d+e+h}
;function He(a){this.b=a}
function Ie(a){a=Dc(a.docs,function(a){return"album"==a.type?Dc(a.children,function(a){return"photo"==a.type?new He(a.id):null}):"photo"==a.type?new He(a.id):null});
a=Tc(a);return a=Cc(a,function(a){return null!=a})}
He.prototype.getId=function(){return this.b};function Je(){var a=[],b=sa(String(n.location.href)),c=n.__OVERRIDE_SID;null==c&&(c=(new lc(document)).get("SID"));if(c&&(b=(c=0==b.indexOf("https:")||0==b.indexOf("chrome-extension:"))?n.__SAPISID:n.__APISID,null==b&&(b=(new lc(document)).get(c?"SAPISID":"APISID")),b)){var c=c?"SAPISIDHASH":"APISIDHASH",d=String(n.location.href);return d&&b&&c?[c,ud(sa(d),b,a||null)].join(" "):null}return null}
;function Ke(){wd.call(this,"image-search")}
x(Ke,wd);function Le(){wd.call(this,"maps")}
x(Le,wd);function Me(){wd.call(this,"photo-albums")}
x(Me,wd);function Ne(){wd.call(this,"photos")}
x(Ne,wd);function Oe(){wd.call(this,"photo-upload")}
x(Oe,wd);function Pe(){wd.call(this,"url")}
x(Pe,wd);function Qe(){wd.call(this,"video-search")}
x(Qe,wd);function Re(){wd.call(this,"web")}
x(Re,wd);function Se(a){n.setTimeout(function(){throw a;},0)}
var Te;
function Ue(){var a=n.MessageChannel;"undefined"===typeof a&&"undefined"!==typeof window&&window.postMessage&&window.addEventListener&&!z("Presto")&&(a=function(){var a=document.createElement("IFRAME");a.style.display="none";a.src="";document.documentElement.appendChild(a);var b=a.contentWindow,a=b.document;a.open();a.write("");a.close();var c="callImmediate"+Math.random(),d="file:"==b.location.protocol?"*":b.location.protocol+"//"+b.location.host,a=w(function(a){if(("*"==d||a.origin==d)&&a.data==
c)this.port1.onmessage()},this);
b.addEventListener("message",a,!1);this.port1={};this.port2={postMessage:function(){b.postMessage(c,d)}}});
if("undefined"!==typeof a&&!z("Trident")&&!z("MSIE")){var b=new a,c={},d=c;b.port1.onmessage=function(){if(p(c.next)){c=c.next;var a=c.Zd;c.Zd=null;a()}};
return function(a){d.next={Zd:a};d=d.next;b.port2.postMessage(0)}}return"undefined"!==typeof document&&"onreadystatechange"in document.createElement("SCRIPT")?function(a){var b=document.createElement("SCRIPT");
b.onreadystatechange=function(){b.onreadystatechange=null;b.parentNode.removeChild(b);b=null;a();a=null};
document.documentElement.appendChild(b)}:function(a){n.setTimeout(a,0)}}
;function Ve(a){var b={};a=String(a);var c="#"==a.charAt(0)?a:"#"+a;if(We.test(c))return b.xd=Xe(c),b.type="hex",b;a:{var d=a.match(Ye);if(d){var c=Number(d[1]),e=Number(d[2]),d=Number(d[3]);if(0<=c&&255>=c&&0<=e&&255>=e&&0<=d&&255>=d){c=[c,e,d];break a}}c=[]}if(c.length){e=c[0];a=c[1];c=c[2];e=Number(e);a=Number(a);c=Number(c);if(e!=(e&255)||a!=(a&255)||c!=(c&255))throw Error('"('+e+","+a+","+c+'") is not a valid RGB color');e=Ze(e.toString(16));a=Ze(a.toString(16));c=Ze(c.toString(16));b.xd="#"+
e+a+c;b.type="rgb";return b}if(wa&&(c=wa[a.toLowerCase()]))return b.xd=c,b.type="named",b;throw Error(a+" is not a valid color string");}
var $e=/#(.)(.)(.)/;function Xe(a){if(!We.test(a))throw Error("'"+a+"' is not a valid hex color");4==a.length&&(a=a.replace($e,"#$1$1$2$2$3$3"));return a.toLowerCase()}
var We=/^#(?:[0-9a-f]{3}){1,2}$/i,Ye=/^(?:rgb)?\((0|[1-9]\d{0,2}),\s?(0|[1-9]\d{0,2}),\s?(0|[1-9]\d{0,2})\)$/i;function Ze(a){return 1==a.length?"0"+a:a}
;function af(){this.b="";this.f=bf}
af.prototype.nc=!0;af.prototype.jc=function(){return this.b};
af.prototype.yd=!0;af.prototype.zc=function(){return 1};
function cf(a){if(a instanceof af&&a.constructor===af&&a.f===bf)return a.b;fa(a);return"type_error:SafeUrl"}
var df=/^(?:(?:https?|mailto|ftp):|[^&:/?#]*(?:[/?#]|$))/i;function ef(a){if(a instanceof af)return a;a=a.nc?a.jc():String(a);df.test(a)||(a="about:invalid#zClosurez");return ff(a)}
var bf={};function ff(a){var b=new af;b.b=a;return b}
ff("about:blank");var gf="StopIteration"in n?n.StopIteration:{message:"StopIteration",stack:""};function hf(){}
hf.prototype.next=function(){throw gf;};
hf.prototype.lb=function(){return this};
function jf(a){if(a instanceof hf)return a;if("function"==typeof a.lb)return a.lb(!1);if(ga(a)){var b=0,c=new hf;c.next=function(){for(;;){if(b>=a.length)throw gf;if(b in a)return a[b++];b++}};
return c}throw Error("Not implemented");}
function kf(a,b){if(ga(a))try{D(a,b,void 0)}catch(c){if(c!==gf)throw c;}else{a=jf(a);try{for(;;)b.call(void 0,a.next(),void 0,a)}catch(c){if(c!==gf)throw c;}}}
function lf(a){if(ga(a))return Mc(a);a=jf(a);var b=[];kf(a,function(a){b.push(a)});
return b}
function mf(a){try{return jf(a).next()}catch(b){if(b!=gf)throw b;return null}}
;function I(a,b){this.b=p(a)?a:0;this.f=p(b)?b:0}
g=I.prototype;g.clone=function(){return new I(this.b,this.f)};
g.equals=function(a){return a instanceof I&&(this==a?!0:this&&a?this.b==a.b&&this.f==a.f:!1)};
function nf(a,b){return new I(a.b-b.b,a.f-b.f)}
g.ceil=function(){this.b=Math.ceil(this.b);this.f=Math.ceil(this.f);return this};
g.floor=function(){this.b=Math.floor(this.b);this.f=Math.floor(this.f);return this};
g.round=function(){this.b=Math.round(this.b);this.f=Math.round(this.f);return this};var of={};var pf=z("Opera"),J=z("Trident")||z("MSIE"),qf=z("Edge"),rf=qf||J,sf=z("Gecko")&&!(-1!=ic.toLowerCase().indexOf("webkit")&&!z("Edge"))&&!(z("Trident")||z("MSIE"))&&!z("Edge"),tf=-1!=ic.toLowerCase().indexOf("webkit")&&!z("Edge"),uf=z("Macintosh"),vf=z("Linux")||z("CrOS");function wf(){var a=n.document;return a?a.documentMode:void 0}
var xf;a:{var yf="",zf=function(){var a=ic;if(sf)return/rv\:([^\);]+)(\)|;)/.exec(a);if(qf)return/Edge\/([\d\.]+)/.exec(a);if(J)return/\b(?:MSIE|rv)[: ]([^\);]+)(\)|;)/.exec(a);if(tf)return/WebKit\/(\S+)/.exec(a);if(pf)return/(?:Version)[ \/]?(\S+)/.exec(a)}();
zf&&(yf=zf?zf[1]:"");if(J){var Af=wf();if(null!=Af&&Af>parseFloat(yf)){xf=String(Af);break a}}xf=yf}var Bf=xf,db={};
function L(a){return cb(a,function(){for(var b=0,c=hb(String(Bf)).split("."),d=hb(String(a)).split("."),e=Math.max(c.length,d.length),f=0;0==b&&f<e;f++){var h=c[f]||"",k=d[f]||"";do{h=/(\d*)(\D*)(.*)/.exec(h)||["","","",""];k=/(\d*)(\D*)(.*)/.exec(k)||["","","",""];if(0==h[0].length&&0==k[0].length)break;b=xb(0==h[1].length?0:parseInt(h[1],10),0==k[1].length?0:parseInt(k[1],10))||xb(0==h[2].length,0==k[2].length)||xb(h[2],k[2]);h=h[3];k=k[3]}while(0==b)}return 0<=b})}
function Cf(a){return Number(Df)>=a}
var Ef;var Ff=n.document;Ef=Ff&&J?wf()||("CSS1Compat"==Ff.compatMode?parseInt(Bf,10):5):void 0;var Df=Ef;function Gf(){var a=Hf,b=5E3;isNaN(b)&&(b=void 0);var c=t("yt.scheduler.instance.addJob");return c?c(a,0,b):void 0===b?(a(),NaN):Zd(a,b||0)}
;function If(a,b){Yd.call(this,1,arguments)}
x(If,Yd);var Jf=new Pb("timing-sent");var Kf=["SLOMO","STEP_PRINTING","TIMELAPSE"],Lf={},Mf={},Nf="TITLE BANNER BLUR_TEXT COMET_TEXT ENERGY_TEXT FADE_TEXT SLIDE_TEXT ZOOM_TEXT".split(" "),Of=["COMET_TEXT","ENERGY_TEXT"];function Pf(a){return"original"==a.role&&"synthetic-video"==a.type}
function Qf(a,b){return Fc(a.effects,function(a){return a.id==b})}
function Rf(a){return Fc(a.effects,Sf)}
function Sf(a){return E(Nf,a.id)}
function Tf(a,b,c){var d=Qf(a,b),e;for(e in d.parameters)delete d.parameters[e];for(e in c)d.parameters[e]=c[e];E(Kf,b)&&Uf(a)}
function Uf(a){var b=Qf(a,"SLOMO"),c=Qf(a,"STEP_PRINTING"),d=Qf(a,"TIMELAPSE"),e=1;b&&b.enabled&&(e*=b.parameters.speed);c&&c.enabled&&(e*=c.parameters.speed);d&&d.enabled&&(e*=d.parameters.speed);a.duration_scale=1/e}
;function Vf(a){return a instanceof ie?Wf(a):a instanceof he?Xf(a):a}
function Xf(a){for(var b=[],c=0;c<a.size();c++)b.push(Vf(a.get(c)));return b}
function Wf(a){var b={};D(a.xa(),function(c){b[c]=Vf(a.get(c))});
return b}
function Yf(a,b,c){b=b[a];var d=c.get(a);switch(c.le(a)){case "object":if(ja(b)&&!u(b))return Zf(b,d),!0;break;case "array":if(u(b)){a=Math.min(b.length,d.size());for(c=0;c<a;c++)if(!Yf(c,b,d)){var e=b[c];d.get(c)!=e&&d.set(c,e)}for(;d.size()<b.length;)a=b[d.size()],ze(d,d.size(),a);for(;d.size()>b.length;)d.remove(d.size()-1);return!0}}return!1}
function Zf(a,b){var c={};D(b.xa(),function(d){d in a?c[d]=!0:b.remove(d)});
for(var d in a)Pa(b.S,d)||b.put(d,a[d]);for(d in c)if(!Yf(d,a,b)){var e=a[d];b.get(d)!=e&&b.put(d,e)}}
function $f(a){D(a.xa(),function(b){if(b!=a.get(b).getId()){var c=a.get(b);a.remove(b);a.put(c.getId(),c)}})}
;function ag(a){this.f=v(a)?new wd(a):a;this.b=[];this.g={}}
function bg(a){switch(a){case "image-search":return new Ke;case "maps":return new Le;case "photos":return new Ne;case "url":return new Pe;case "video-search":return new Qe;case "web":return new Re}return new wd(a)}
function cg(a){return"("+Dc(a.b,function(a){return a.toString()}).join(",")+")"}
function dg(a){a=Ja(a.g,function(a){return null!==a});
return(a=Sa(a)?null:a)?Ba(Ka(a,function(a){return a.toString()})):""}
ag.prototype.toString=function(){if(this.f){var a=["{root:",this.f.toString(),",items:",cg(this)],b=dg(this);b&&(a.push(",options:"),a.push(b));a.push("}");return a.join("")}return cg(this)};function eg(a){fg||gg();hg||(fg(),hg=!0);var b=ig,c=Wc.get();c.set(a,void 0);b.f?b.f.next=c:b.b=c;b.f=c}
var fg;function gg(){if(-1!=String(n.Promise).indexOf("[native code]")){var a=n.Promise.resolve(void 0);fg=function(){a.then(jg)}}else fg=function(){var a=jg;
!ia(n.setImmediate)||n.Window&&n.Window.prototype&&!z("Edge")&&n.Window.prototype.setImmediate==n.setImmediate?(Te||(Te=Ue()),Te(a)):n.setImmediate(a)}}
var hg=!1,ig=new Uc;function jg(){for(var a;a=ig.remove();){try{a.eb.call(a.scope)}catch(b){Se(b)}Wc.put(a)}hg=!1}
;var kg=!J||Cf(9),lg=!sf&&!J||J&&Cf(9)||sf&&L("1.9.1"),mg=J&&!L("9");var ng=!J||Cf(9),og=!J||Cf(9),pg=J&&!L("9");!tf||L("528");sf&&L("1.9b")||J&&L("8")||pf&&L("9.5")||tf&&L("528");sf&&!L("8")||J&&L("9");function qg(a,b,c,d,e,f){if(!(J||qf||tf&&L("525")))return!0;if(uf&&e)return rg(a);if(e&&!d)return!1;ha(b)&&(b=sg(b));e=17==b||18==b||uf&&91==b;if((!c||uf)&&e||uf&&16==b&&(d||f))return!1;if((tf||qf)&&d&&c)switch(a){case 220:case 219:case 221:case 192:case 186:case 189:case 187:case 188:case 190:case 191:case 192:case 222:return!1}if(J&&d&&b==a)return!1;switch(a){case 13:return!0;case 27:return!(tf||qf)}return rg(a)}
function rg(a){if(48<=a&&57>=a||96<=a&&106>=a||65<=a&&90>=a||(tf||qf)&&0==a)return!0;switch(a){case 32:case 43:case 63:case 64:case 107:case 109:case 110:case 111:case 186:case 59:case 189:case 187:case 61:case 188:case 190:case 191:case 192:case 222:case 219:case 220:case 221:return!0;default:return!1}}
function sg(a){if(sf)a=tg(a);else if(uf&&tf)switch(a){case 93:a=91}return a}
function tg(a){switch(a){case 61:return 187;case 59:return 186;case 173:return 189;case 224:return 91;case 0:return 224;default:return a}}
;function ug(){this.b="";this.g=vg;this.f=null}
ug.prototype.yd=!0;ug.prototype.zc=function(){return this.f};
ug.prototype.nc=!0;ug.prototype.jc=function(){return this.b};
function wg(a){if(a instanceof ug&&a.constructor===ug&&a.g===vg)return a.b;fa(a);return"type_error:SafeHtml"}
function xg(a){function b(a){if(u(a))D(a,b);else{var e;a instanceof ug?e=a:(e=null,a.yd&&(e=a.zc()),a=jb(a.nc?a.jc():String(a)),e=yg(a,e));d+=wg(e);e=e.zc();0==c?c=e:0!=e&&c!=e&&(c=null)}}
var c=0,d="";D(arguments,b);return yg(d,c)}
var vg={};function yg(a,b){var c=new ug;c.b=a;c.f=b;return c}
yg("<!DOCTYPE html>",0);var zg=yg("",0),Ag=yg("<br>",0);function Bg(a,b,c,d){this.top=a;this.right=b;this.bottom=c;this.left=d}
g=Bg.prototype;g.Ka=function(){return this.right-this.left};
g.getHeight=function(){return this.bottom-this.top};
g.clone=function(){return new Bg(this.top,this.right,this.bottom,this.left)};
g.contains=function(a){return this&&a?a instanceof Bg?a.left>=this.left&&a.right<=this.right&&a.top>=this.top&&a.bottom<=this.bottom:a.b>=this.left&&a.b<=this.right&&a.f>=this.top&&a.f<=this.bottom:!1};
g.ceil=function(){this.top=Math.ceil(this.top);this.right=Math.ceil(this.right);this.bottom=Math.ceil(this.bottom);this.left=Math.ceil(this.left);return this};
g.floor=function(){this.top=Math.floor(this.top);this.right=Math.floor(this.right);this.bottom=Math.floor(this.bottom);this.left=Math.floor(this.left);return this};
g.round=function(){this.top=Math.round(this.top);this.right=Math.round(this.right);this.bottom=Math.round(this.bottom);this.left=Math.round(this.left);return this};function Cg(){}
x(Cg,eb);Cg.prototype.wa=function(){var a=0;kf(this.lb(!0),function(){a++});
return a};
Cg.prototype.clear=function(){var a=lf(this.lb(!0)),b=this;D(a,function(a){b.remove(a)})};function Dg(a,b){this.f={};this.b=[];this.h=this.g=0;var c=arguments.length;if(1<c){if(c%2)throw Error("Uneven number of arguments");for(var d=0;d<c;d+=2)this.set(arguments[d],arguments[d+1])}else if(a){a instanceof Dg?(c=a.xa(),d=a.X()):(c=Oa(a),d=Na(a));for(var e=0;e<c.length;e++)this.set(c[e],d[e])}}
g=Dg.prototype;g.wa=function(){return this.g};
g.X=function(){Eg(this);for(var a=[],b=0;b<this.b.length;b++)a.push(this.f[this.b[b]]);return a};
g.xa=function(){Eg(this);return this.b.concat()};
g.cc=function(a){for(var b=0;b<this.b.length;b++){var c=this.b[b];if(Fg(this.f,c)&&this.f[c]==a)return!0}return!1};
g.equals=function(a,b){if(this===a)return!0;if(this.g!=a.wa())return!1;var c=b||Gg;Eg(this);for(var d,e=0;d=this.b[e];e++)if(!c(this.get(d),a.get(d)))return!1;return!0};
function Gg(a,b){return a===b}
g.isEmpty=function(){return 0==this.g};
g.clear=function(){this.f={};this.h=this.g=this.b.length=0};
g.remove=function(a){return Fg(this.f,a)?(delete this.f[a],this.g--,this.h++,this.b.length>2*this.g&&Eg(this),!0):!1};
function Eg(a){if(a.g!=a.b.length){for(var b=0,c=0;b<a.b.length;){var d=a.b[b];Fg(a.f,d)&&(a.b[c++]=d);b++}a.b.length=c}if(a.g!=a.b.length){for(var e={},c=b=0;b<a.b.length;)d=a.b[b],Fg(e,d)||(a.b[c++]=d,e[d]=1),b++;a.b.length=c}}
g.get=function(a,b){return Fg(this.f,a)?this.f[a]:b};
g.set=function(a,b){Fg(this.f,a)||(this.g++,this.b.push(a),this.h++);this.f[a]=b};
g.forEach=function(a,b){for(var c=this.xa(),d=0;d<c.length;d++){var e=c[d],f=this.get(e);a.call(b,f,e,this)}};
g.clone=function(){return new Dg(this)};
g.lb=function(a){Eg(this);var b=0,c=this.h,d=this,e=new hf;e.next=function(){if(c!=d.h)throw Error("The map has changed since the iterator was created");if(b>=d.b.length)throw gf;var e=d.b[b++];return a?e:d.f[e]};
return e};
function Fg(a,b){return Object.prototype.hasOwnProperty.call(a,b)}
;var Hg=z("Firefox"),Ig=Nd();function Jg(){this.g=this.f=this.b=0;this.h="";var a=t("window.navigator.plugins"),b=t("window.navigator.mimeTypes"),a=a&&a["Shockwave Flash"],b=b&&b["application/x-shockwave-flash"],b=a&&b&&b.enabledPlugin&&a.description||"";if(a=b){var c=a.indexOf("Shockwave Flash");0<=c&&(a=a.substr(c+15));for(var c=a.split(" "),d="",a="",e=0,f=c.length;e<f;e++)if(d)if(a)break;else a=c[e];else d=c[e];d=d.split(".");c=parseInt(d[0],10)||0;d=parseInt(d[1],10)||0;e=0;if("r"==a.charAt(0)||"d"==a.charAt(0))e=parseInt(a.substr(1),
10)||0;a=[c,d,e]}else a=[0,0,0];this.h=b;b=a;this.b=b[0];this.f=b[1];this.g=b[2];if(0>=this.b){var h,k,l,m;if(Kb)try{h=new ActiveXObject("ShockwaveFlash.ShockwaveFlash")}catch(q){h=null}else l=document.body,m=document.createElement("object"),m.setAttribute("type","application/x-shockwave-flash"),h=l.appendChild(m);if(h&&"GetVariable"in h)try{k=h.GetVariable("$version")}catch(q){k=""}l&&m&&l.removeChild(m);(h=k||"")?(h=h.split(" ")[1].split(","),h=[parseInt(h[0],10)||0,parseInt(h[1],10)||0,parseInt(h[2],
10)||0]):h=[0,0,0];this.b=h[0];this.f=h[1];this.g=h[2]}}
ea(Jg);function Kg(a,b,c,d){b="string"==typeof b?b.split("."):[b,c,d];b[0]=parseInt(b[0],10)||0;b[1]=parseInt(b[1],10)||0;b[2]=parseInt(b[2],10)||0;return a.b>b[0]||a.b==b[0]&&a.f>b[1]||a.b==b[0]&&a.f==b[1]&&a.g>=b[2]}
;var Lg;var Mg=ic,Mg=Mg.toLowerCase();if(-1!=Mg.indexOf("android")){var Ng=Mg.match(/android\D*(\d\.\d)[^\;|\)]*[\;\)]/);if(Ng)Lg=Number(Ng[1]);else{var Og={cupcake:1.5,donut:1.6,eclair:2,froyo:2.2,gingerbread:2.3,honeycomb:3,"ice cream sandwich":4,jellybean:4.1,kitkat:4.4,lollipop:5.1,marshmallow:6,nougat:7.1},Pg=Mg.match("("+Oa(Og).join("|")+")");Lg=Pg?Og[Pg[0]]:0}}else Lg=void 0;function Qg(a,b,c){try{var d=a.f;d.put("compound_op_level",d.get("compound_op_level")+1);b.call(c)}finally{d.put("compound_op_level",d.get("compound_op_level")-1)}}
function Rg(a){this.V=a;a=this.V.f;Pa(a.S,"blockTracks")||a.put("blockTracks",{});Pa(a.S,"compound_op_level")||a.put("compound_op_level",0);this.f=a.get("blockTracks");this.b={};D(this.f.xa(),function(a){this.b[a]=new Sg(this.f.get(a),this.V)},this);
this.f.addListener("valueChanged",w(this.g,this))}
Rg.prototype.g=function(a){var b=a.Gd;null!==b?this.b[a.rb]=new Sg(b,this.V):delete this.b[a.rb]};
function Tg(){var a=Ug;Vg.V.f.addListener("valueChanged",function(b){"compound_op_level"==b.rb&&0==b.Gd&&a.call(void 0)})}
Rg.prototype.Qa=function(a){return this.b[a]};
function Sg(a,b){this.V=b;this.fa=a;this.b=this.f=null;this.Lb={};for(var c=0;c<a.size();c++){var d=a.get(c),e=Wg(this,d);this.Lb[d.getId()]=e}this.fa.addListener("valuesAdded",w(function(a){Xg(this,a.X())},this));
this.fa.addListener("valuesRemoved",w(function(a){Yg(this,a.X())},this));
this.fa.addListener("valuesSet",w(function(a){Yg(this,a.qg);Xg(this,a.mg)},this))}
function Yg(a,b){a.f=null;a.b=null;for(var c=0,d=b.size();c<d;c++){var e=b.get(c).getId();a.Lb[e].b=null;delete a.Lb[e]}}
function Xg(a,b){a.f=null;a.b=null;for(var c=0,d=b.size();c<d;c++){var e=b.get(c),f=Wg(a,e);a.Lb[e.getId()]=f}}
function Wg(a,b){switch(b.get("type")){case "transition":return new Zg(b,a,a.V);case "audio":case "video":return new $g(b,a,a.V);case "image":case "bigstore-image":case "synthetic-video":return new ah(b,a,a.V);default:return null}}
function bh(a,b,c){ze(a.fa,b,c)}
function ch(a,b){var c;if(b){c=b.getId();if(!a.f){a.f={};for(var d=0;d<a.fa.size();d++)a.f[a.fa.get(d).getId()]=d}c=a.f[c];c=p(c)?c:-1}else c=-1;return c}
Sg.prototype.sc=function(a){var b={};D(arguments,function(a){a&&dh(a,function(a){if(!(a.getId()in b)){var c=a.Na,d;if(a.Na){d=a.Na;for(var h=a.ha()+a.getDuration(),k=0;d;){k+=d.getDuration();if(.1>h-k)break;d=eh(a.Na.b,d)}}else d=null;var h=a.getId(),k=a.ha(),l;l=d;var m=a.Na;l=a.fb()-fh(a.Qa(),m,l);b[h]={Aa:a,na:c,Fb:k,qa:d,Ob:l}}})});
return b};
function gh(a,b,c){Ia(c,function(a){a.na==b?(a.na=eh(this,b),a.Fb=0,a.qa==b&&(a.qa=a.na,a.Ob=a.Fb)):a.qa==b&&(a.qa=hh(this,b),a.qa&&(a.Ob=a.qa.getDuration()))},a)}
function ih(a,b){Ia(b,function(a){if(a.na){if(!a.na.Qa()){a.na=this.N(ch(this,a.na));var b=a.Aa.getId();a.Aa=a.na.f[b]}if(a.Fb>a.na.getDuration()&&(a.na=eh(this,a.na),a.Fb=0,!a.na)){jh(a.Aa.Na,a.Aa);return}!a.qa||ch(this,a.na)>ch(this,a.qa)?(a.qa=a.na,a.Ob=a.qa.getDuration()):a.qa.Qa()||(a.qa=this.N(ch(this,a.qa)));a.Ob>a.qa.getDuration()&&(a.Ob=a.qa.getDuration());b=fh(this,a.na,a.qa)-a.Fb+a.Ob;if(.1>=b)jh(a.Aa.Na,a.Aa);else{if(a.na!=a.Aa.Na){jh(a.Aa.Na,a.Aa);var c=a.Aa.I;c.Wb();a.na.I.get("attachments").put(c.getId(),
c)}a.Aa.ha()!=a.Fb&&a.Aa.Xe(a.Fb);a.Aa.getDuration()!=b&&a.Aa.ad(b)}}},a)}
function kh(a,b){b&&b.sa()&&b.Qa()&&!lh(a,b)&&(mh(a,hh(a,b)),nh(a,eh(a,b)))}
function lh(a,b){if(!b)return!0;var c=0,d=hh(a,b);d&&(c=Math.min(c,d.getDuration()));(d=eh(a,b))&&(c=Math.min(c,d.getDuration()));if(0<=c)return!0;c=b.getDuration()+c;d=!0;300>c&&(c=300,d=!1);b.Md(c);return d}
function mh(a,b){if(!oh(b)){var c=hh(a,b);lh(a,c)||mh(a,hh(a,c))}}
function nh(a,b){if(!oh(b)){var c=eh(a,b);lh(a,c)||nh(a,eh(a,c))}}
function oh(a){return!a||0<=a.getDuration()?!0:a.Md(0)}
function ph(a,b,c){var d=hh(a,c);if("transition"==b.type){var e=null;d&&d.sa()?e=d:c&&c.sa()&&(e=c);if(e)return Qg(a.V,function(){b=Wa(b);var a=Wf(e.I);b.start_ms=a.start_ms;b.end_ms=a.end_ms;b.length_ms=a.length_ms;b.attachments=a.attachments;e.Qc(b)},a),e}var f;
f=c?ch(a,c):a.fa.size();var h;Qg(a.V,function(){var a=this.sc(c,d),e;e=b;var m=this.V.create("Map");m.put("x",e);e=m.get("x");bh(this,f,e);h=this.Lb[e.getId()];kh(this,d);kh(this,h);kh(this,c);ih(this,a)},a);
return h}
function qh(a,b,c,d){b&&c&&b.sa()&&c.sa()&&(b=b.getDuration()>c.getDuration()?b:c,gh(a,b,d),d=ch(a,b),a.fa.remove(d))}
function rh(a,b){Qg(a.V,function(){var a=eh(this,b),d=this.sc(b,a);if(!b.sa()){var e=hh(this,b);qh(this,e,a,d)}gh(this,b,d);a=ch(this,b);this.fa.remove(a);ih(this,d)},a)}
function sh(a,b,c,d){c=Math.round(c);d=Math.round(d);Qg(a.V,function(){var a=hh(this,b),f=eh(this,b),h=this.sc(b,f,a);b.cd(c,d);kh(this,a);kh(this,b);kh(this,f);ih(this,h)},a)}
function th(a,b){var c=uh;a.getDuration();Qg(c.V,function(){var c=Wf(a.I),e=a.I.get("start_ms")+b,f=hh(this,a);f&&f.sa()&&(e+=f.getDuration());c.attachments={};a.Mc()?(c.start_ms=0,c.end_ms-=b,c.length_ms-=b):c.start_ms=e;a.I.put("end_ms",e);a.Mc()&&a.I.put("length_ms",e);bh(this,ch(this,a)+1,c);var h=eh(this,a);vh(a,function(c){c.ha()>=b&&(jh(a,c),c=c.I,c.Wb(),c.put("relative_start_ms",c.get("relative_start_ms")-b),h.I.get("attachments").put(c.getId(),c))},this)},c)}
function wh(a,b,c){if(b==c)return b;var d=ch(a,b),e;Qg(a.V,function(){var a=this.sc(b,eh(this,b),hh(this,b),c,c?eh(this,c):null,hh(this,c)),h=hh(this,b),k=eh(this,b);this.fa.remove(d);var l;l=c?ch(this,c):this.fa.size();b.I.Wb();bh(this,l,b.I);e=this.N(ch(this,b));qh(this,h,k,a);l=hh(this,e);var m=eh(this,e);if(e.sa()){if(l&&l.sa()){gh(this,l,a);var q=ch(this,l);this.fa.remove(q)}m&&m.sa()&&(gh(this,m,a),q=ch(this,m),this.fa.remove(q))}kh(this,h);kh(this,k);kh(this,l);kh(this,e);kh(this,m);ih(this,
a)},a);
return e}
Sg.prototype.getDuration=function(){return 0==this.size()?0:hh(this).Pa()};
function fh(a,b,c){for(var d=0;b!=c;)d+=b.getDuration(),b=eh(a,b);return d}
Sg.prototype.N=function(a){return 0>a||a>=this.size()?null:this.Lb[this.fa.get(a).getId()]};
function hh(a,b){var c=ch(a,b);return a.N((-1==c?a.size():c)-1)}
function eh(a,b){var c=ch(a,b);return a.N(c+1)}
Sg.prototype.size=function(){return this.fa.size()};
function xh(a,b){this.V=b;this.I=a}
g=xh.prototype;g.getId=function(){return this.I.getId()};
g.Qc=function(a){Qg(this.V,function(){Zf(a,this.I)},this)};
g.ic=function(){return yh(-Infinity,this.fb())};
g.hc=function(){return yh(this.ha(),Infinity)};
function yh(a,b){return a>b?null:new ad(a,b)}
function zh(a,b){return b+a.va()-a.ha()}
function Ah(a,b){return b-a.va()+a.ha()}
g.Xd=function(a){return Ah(this,a)};
g.Yd=function(a){return Ah(this,a)};
function Bh(a,b,c){this.b=b;xh.call(this,a,c);Pa(this.I.S,"attachments")||this.I.put("attachments",{});var d=this.I.get("attachments");$f(d);this.f={};D(d.xa(),function(a){this.f[a]=new Ch(d.get(a),this,this.V)},this);
d.addListener("valueChanged",w(this.mf,this));this.I.addListener("valueChanged",w(this.eh,this))}
x(Bh,xh);g=Bh.prototype;g.mf=function(a){var b=a.rb,c=a.pg;a=a.Gd;c?(c.getId(),this.f[b].Na=null,delete this.f[b]):a&&(a.getId(),this.f[b]=new Ch(a,this,this.V))};
g.eh=function(a){if("start_ms"==a.rb||"end_ms"==a.rb)this.b.b=null};
g.Qa=function(){return this.b};
g.Qc=function(a){Qg(this.V,function(){Zf(a,this.I);kh(this.Qa(),this)},this)};
g.Cc=function(){return this.I.get("end_ms")-this.I.get("start_ms")};
g.ad=function(a){var b=this.ha();this.bd(b,b+a)};
g.Xe=function(a){this.bd(a,this.fb())};
g.bd=function(a,b){sh(this.b,this,a,b)};
g.Md=function(a){this.cd(0,a);return!0};
g.va=function(){var a=this.b,b=ch(a,this);a.size();if(!a.b){a.b=[];for(var c=0,d=0;d<a.fa.size();d++)a.b[d]=c,c+=a.N(d).getDuration()}return a.b[b]};
g.Pa=function(){return this.va()+this.getDuration()};
g.ec=function(){var a=this.ic();return a?yh(zh(this,a.start),zh(this,a.end)):null};
g.dc=function(){var a=this.hc();return a?yh(zh(this,a.start),zh(this,a.end)):null};
function jh(a,b){a.I.get("attachments").remove(b.getId())}
function vh(a,b,c){Ia(a.f,b,c)}
function dh(a,b){for(var c=a,d=0;;){vh(c,function(a){.1<a.ha()+a.getDuration()-d&&b(a)},a);
c=hh(a.b,c);if(!c)break;d+=c.getDuration()}}
function Dh(a,b,c){Bh.call(this,a,b,c)}
x(Dh,Bh);g=Dh.prototype;g.sa=function(){return!1};
g.Mc=function(){return!1};
g.getDuration=function(){return this.Cc()-(Eh(this)+Fh(this))};
function Eh(a){return(a=hh(a.b,a))&&a.sa()?Gh(a):0}
function Fh(a){return(a=eh(a.b,a))&&a.sa()?Gh(a):0}
g.Xd=function(a){return Ah(this,a)-Eh(this)};
g.Yd=function(a){return Ah(this,a)+Fh(this)};
function ah(a,b,c){Bh.call(this,a,b,c)}
x(ah,Dh);ah.prototype.Mc=function(){return!0};
ah.prototype.ha=function(){return Eh(this)};
ah.prototype.fb=function(){return this.Cc()-Fh(this)};
ah.prototype.cd=function(a,b){var c=b-a+(Eh(this)+Fh(this));Qg(this.V,function(){this.I.put("end_ms",c);this.I.put("length_ms",c)},this)};
function $g(a,b,c){Bh.call(this,a,b,c)}
x($g,Dh);g=$g.prototype;g.Cc=function(){return Hh(this)*(this.I.get("end_ms")-this.I.get("start_ms"))};
g.ha=function(){var a=Hh(this);return this.I.get("start_ms")*a+Eh(this)};
g.fb=function(){var a=Hh(this);return this.I.get("end_ms")*a-Fh(this)};
g.ic=function(){return yh(Eh(this),this.fb())};
g.hc=function(){var a=Hh(this);return yh(this.ha(),this.I.get("length_ms")*a-Fh(this))};
function Ih(a,b,c){var d=Hh(a);b=Math.round(b/d);c=Math.round(c/d);b=Math.max(b,0);c=Math.min(c,a.I.get("length_ms"));Qg(a.V,function(){this.I.put("start_ms",b);this.I.put("end_ms",c)},a)}
g.cd=function(a,b){Ih(this,a-Eh(this),b+Fh(this))};
g.Md=function(a){var b=!0;Qg(this.V,function(){var c=this.hc();if(c){var d=this.ha()+a;d>c.end?(d=c.end,b=!1):d<c.start&&(d=c.start,b=!1);d=Math.round(d/Hh(this));this.I.put("end_ms",d+Fh(this))}else b=!1;b||(c=this.fb()-a,b=!0,(d=this.ic())?(c<d.start?(c=d.start,b=!1):c>d.end&&(c=d.end,b=!1),c=Math.round(c/Hh(this)),this.I.put("start_ms",c-Eh(this))):b=!1)},this);
return b};
function Hh(a){return a.I.get("duration_scale")||1}
function Zg(a,b,c){Bh.call(this,a,b,c)}
x(Zg,Bh);g=Zg.prototype;g.sa=function(){return!0};
g.getDuration=function(){return this.Cc()};
g.ha=function(){return 0};
g.fb=function(){return this.getDuration()};
function Jh(a){var b=Infinity,c=hh(a.b,a);c&&(b=Math.min(b,c.getDuration()));(a=eh(a.b,a))&&(b=Math.min(b,a.getDuration()));return b}
function Gh(a){return a.I.get("half_overlap")?Math.round(a.getDuration()/2):a.getDuration()}
g.ic=function(){return yh(-Jh(this),this.getDuration()-300)};
g.hc=function(){return yh(300,this.getDuration()+Jh(this))};
g.cd=function(a,b){var c=b-a;Qg(this.V,function(){this.I.put("end_ms",c);this.I.put("length_ms",c)},this)};
function Ch(a,b,c){xh.call(this,a,c);this.Na=b}
x(Ch,xh);g=Ch.prototype;g.getDuration=function(){return this.I.get("duration_ms")};
g.ha=function(){return this.I.get("relative_start_ms")};
g.fb=function(){return this.ha()+this.getDuration()};
g.ad=function(a){this.I.put("duration_ms",Math.round(a))};
g.Xe=function(a){a=Math.round(a);Qg(this.V,function(){var b=this.ha()-a;this.I.put("relative_start_ms",a);this.ad(this.getDuration()+b)},this)};
g.bd=function(a,b){a=Math.round(a);b=Math.round(b);Qg(this.V,function(){this.I.put("relative_start_ms",a);this.ad(b-a)},this)};
g.va=function(){return this.Na.va()+this.ha()};
g.Pa=function(){return this.va()+this.getDuration()};
g.ic=function(){var a=this.ec();return a?yh(Ah(this,a.start),Ah(this,a.end)):null};
g.hc=function(){var a=this.dc();return a?yh(Ah(this,a.start),Ah(this,a.end)):null};
g.ec=function(){return yh(0,this.Pa())};
g.dc=function(){return yh(this.va(),this.Qa().getDuration())};
g.Qa=function(){return this.Na.Qa()};var Kh=!J&&!(z("Safari")&&!(Nd()||z("Coast")||z("Opera")||z("Edge")||z("Silk")||z("Android")));function Lh(a,b){return Kh&&a.dataset?b in a.dataset?a.dataset[b]:null:a.getAttribute("data-"+String(b).replace(/([A-Z])/g,"-$1").toLowerCase())}
;function Mh(a,b){var c;c=b instanceof af?b:ef(b);a.href=cf(c)}
;function Nh(a,b){Xc.call(this,a?a.type:"");this.relatedTarget=this.currentTarget=this.target=null;this.button=this.screenY=this.screenX=this.clientY=this.clientX=this.w=0;this.key="";this.charCode=this.keyCode=0;this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1;this.state=null;this.L=!1;this.b=null;a&&this.init(a,b)}
x(Nh,Xc);var Oh=[1,4,2];
Nh.prototype.init=function(a,b){var c=this.type=a.type,d=a.changedTouches?a.changedTouches[0]:null;this.target=a.target||a.srcElement;this.currentTarget=b;var e=a.relatedTarget;e?sf&&(bb(e,"nodeName")||(e=null)):"mouseover"==c?e=a.fromElement:"mouseout"==c&&(e=a.toElement);this.relatedTarget=e;null===d?(this.w=tf||void 0!==a.offsetX?a.offsetX:a.layerX,this.clientX=void 0!==a.clientX?a.clientX:a.pageX,this.clientY=void 0!==a.clientY?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||
0):(this.clientX=void 0!==d.clientX?d.clientX:d.pageX,this.clientY=void 0!==d.clientY?d.clientY:d.pageY,this.screenX=d.screenX||0,this.screenY=d.screenY||0);this.button=a.button;this.keyCode=a.keyCode||0;this.key=a.key||"";this.charCode=a.charCode||("keypress"==c?a.keyCode:0);this.ctrlKey=a.ctrlKey;this.altKey=a.altKey;this.shiftKey=a.shiftKey;this.metaKey=a.metaKey;this.L=uf?a.metaKey:a.ctrlKey;this.state=a.state;this.b=a;a.defaultPrevented&&this.preventDefault()};
function Ph(a){return(ng?0==a.b.button:"click"==a.type?!0:!!(a.b.button&Oh[0]))&&!(tf&&uf&&a.ctrlKey)}
Nh.prototype.stopPropagation=function(){Nh.m.stopPropagation.call(this);this.b.stopPropagation?this.b.stopPropagation():this.b.cancelBubble=!0};
Nh.prototype.preventDefault=function(){Nh.m.preventDefault.call(this);var a=this.b;if(a.preventDefault)a.preventDefault();else if(a.returnValue=!1,pg)try{if(a.ctrlKey||112<=a.keyCode&&123>=a.keyCode)a.keyCode=-1}catch(b){}};function Qh(a){Rh();return yg(a,null)}
function Sh(a){Rh();return Md(a)}
var Rh=da;function Th(a,b,c,d){this.left=a;this.top=b;this.width=c;this.height=d}
g=Th.prototype;g.clone=function(){return new Th(this.left,this.top,this.width,this.height)};
g.contains=function(a){return a instanceof I?a.b>=this.left&&a.b<=this.left+this.width&&a.f>=this.top&&a.f<=this.top+this.height:this.left<=a.left&&this.left+this.width>=a.left+a.width&&this.top<=a.top&&this.top+this.height>=a.top+a.height};
g.ceil=function(){this.left=Math.ceil(this.left);this.top=Math.ceil(this.top);this.width=Math.ceil(this.width);this.height=Math.ceil(this.height);return this};
g.floor=function(){this.left=Math.floor(this.left);this.top=Math.floor(this.top);this.width=Math.floor(this.width);this.height=Math.floor(this.height);return this};
g.round=function(){this.left=Math.round(this.left);this.top=Math.round(this.top);this.width=Math.round(this.width);this.height=Math.round(this.height);return this};function N(a){Ub.call(this);this.i=1;this.g=[];this.h=0;this.b=[];this.f={};this.w=!!a}
x(N,Ub);g=N.prototype;g.subscribe=function(a,b,c){var d=this.f[a];d||(d=this.f[a]=[]);var e=this.i;this.b[e]=a;this.b[e+1]=b;this.b[e+2]=c;this.i=e+3;d.push(e);return e};
function Uh(a,b){var c=!1,d=a.subscribe("ROOT_MENU_REMOVED",function(a){c||(c=!0,this.Zb(d),b.apply(void 0,arguments))},a)}
function Vh(a,b,c){if(b=a.f[b]){var d=a.b;(b=Fc(b,function(a){return d[a+1]==c&&void 0==d[a+2]}))&&a.Zb(b)}}
g.Zb=function(a){var b=this.b[a];if(b){var c=this.f[b];0!=this.h?(this.g.push(a),this.b[a+1]=da):(c&&Jc(c,a),delete this.b[a],delete this.b[a+1],delete this.b[a+2])}return!!b};
g.Eb=function(a,b){var c=this.f[a];if(c){for(var d=Array(arguments.length-1),e=1,f=arguments.length;e<f;e++)d[e-1]=arguments[e];if(this.w)for(e=0;e<c.length;e++){var h=c[e];Wh(this.b[h+1],this.b[h+2],d)}else{this.h++;try{for(e=0,f=c.length;e<f;e++)h=c[e],this.b[h+1].apply(this.b[h+2],d)}finally{if(this.h--,0<this.g.length&&0==this.h)for(;c=this.g.pop();)this.Zb(c)}}return 0!=e}return!1};
function Wh(a,b,c){eg(function(){a.apply(b,c)})}
g.clear=function(a){if(a){var b=this.f[a];b&&(D(b,this.Zb,this),delete this.f[a])}else this.b.length=0,this.f={}};
g.wa=function(a){if(a){var b=this.f[a];return b?b.length:0}a=0;for(b in this.f)a+=this.wa(b);return a};
g.G=function(){N.m.G.call(this);this.clear();this.g.length=0};function Xh(a){this.b=a}
x(Xh,Cg);g=Xh.prototype;g.isAvailable=function(){if(!this.b)return!1;try{return this.b.setItem("__sak","1"),this.b.removeItem("__sak"),!0}catch(a){return!1}};
g.set=function(a,b){try{this.b.setItem(a,b)}catch(c){if(0==this.b.length)throw"Storage mechanism: Storage disabled";throw"Storage mechanism: Quota exceeded";}};
g.get=function(a){a=this.b.getItem(a);if(!v(a)&&null!==a)throw"Storage mechanism: Invalid value was encountered";return a};
g.remove=function(a){this.b.removeItem(a)};
g.wa=function(){return this.b.length};
g.lb=function(a){var b=0,c=this.b,d=new hf;d.next=function(){if(b>=c.length)throw gf;var d=c.key(b++);if(a)return d;d=c.getItem(d);if(!v(d))throw"Storage mechanism: Invalid value was encountered";return d};
return d};
g.clear=function(){this.b.clear()};
g.key=function(a){return this.b.key(a)};function Yh(a){this.b=new Dg;if(a){a=Qd(a);for(var b=a.length,c=0;c<b;c++){var d=a[c];this.b.set(Zh(d),d)}}}
function Zh(a){var b=typeof a;return"object"==b&&a||"function"==b?"o"+ka(a):b.substr(0,1)+a}
g=Yh.prototype;g.wa=function(){return this.b.wa()};
g.remove=function(a){return this.b.remove(Zh(a))};
g.clear=function(){this.b.clear()};
g.isEmpty=function(){return this.b.isEmpty()};
g.contains=function(a){a=Zh(a);return Fg(this.b.f,a)};
g.X=function(){return this.b.X()};
g.clone=function(){return new Yh(this)};
g.equals=function(a){return this.wa()==Pd(a)&&$h(this,a)};
function $h(a,b){var c=Pd(b);if(a.wa()>c)return!1;!(b instanceof Yh)&&5<c&&(b=new Yh(b));return Td(a,function(a){var c=b;if(c.contains&&"function"==typeof c.contains)a=c.contains(a);else if(c.cc&&"function"==typeof c.cc)a=c.cc(a);else if(ga(c)||v(c))a=E(c,a);else a:{for(var d in c)if(c[d]==a){a=!0;break a}a=!1}return a})}
g.lb=function(){return this.b.lb(!1)};function ai(a,b){this.b=this.L=this.h="";this.w=null;this.u=this.g="";this.i=!1;var c;a instanceof ai?(this.i=p(b)?b:a.i,bi(this,a.h),this.L=a.L,this.b=a.b,ci(this,a.w),di(this,a.g),ei(this,a.f.clone()),fi(this,a.u)):a&&(c=gd(String(a)))?(this.i=!!b,bi(this,c[1]||"",!0),this.L=gi(c[2]||""),this.b=gi(c[3]||"",!0),ci(this,c[4]),di(this,c[5]||"",!0),ei(this,c[6]||"",!0),fi(this,c[7]||"",!0)):(this.i=!!b,this.f=new hi(null,0,this.i))}
ai.prototype.toString=function(){var a=[],b=this.h;b&&a.push(ii(b,ji,!0),":");var c=this.b;if(c||"file"==b)a.push("//"),(b=this.L)&&a.push(ii(b,ji,!0),"@"),a.push(encodeURIComponent(String(c)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),c=this.w,null!=c&&a.push(":",String(c));if(c=this.g)this.b&&"/"!=c.charAt(0)&&a.push("/"),a.push(ii(c,"/"==c.charAt(0)?ki:li,!0));(c=this.f.toString())&&a.push("?",c);(c=this.u)&&a.push("#",ii(c,mi));return a.join("")};
ai.prototype.resolve=function(a){var b=this.clone(),c=!!a.h;c?bi(b,a.h):c=!!a.L;c?b.L=a.L:c=!!a.b;c?b.b=a.b:c=null!=a.w;var d=a.g;if(c)ci(b,a.w);else if(c=!!a.g){if("/"!=d.charAt(0))if(this.b&&!this.g)d="/"+d;else{var e=b.g.lastIndexOf("/");-1!=e&&(d=b.g.substr(0,e+1)+d)}e=d;if(".."==e||"."==e)d="";else if(-1!=e.indexOf("./")||-1!=e.indexOf("/.")){for(var d=0==e.lastIndexOf("/",0),e=e.split("/"),f=[],h=0;h<e.length;){var k=e[h++];"."==k?d&&h==e.length&&f.push(""):".."==k?((1<f.length||1==f.length&&
""!=f[0])&&f.pop(),d&&h==e.length&&f.push("")):(f.push(k),d=!0)}d=f.join("/")}else d=e}c?di(b,d):c=""!==a.f.toString();c?ei(b,a.f.clone()):c=!!a.u;c&&fi(b,a.u);return b};
ai.prototype.clone=function(){return new ai(this)};
function bi(a,b,c){a.h=c?gi(b,!0):b;a.h&&(a.h=a.h.replace(/:$/,""))}
function ci(a,b){if(b){b=Number(b);if(isNaN(b)||0>b)throw Error("Bad port number "+b);a.w=b}else a.w=null}
function di(a,b,c){a.g=c?gi(b,!0):b;return a}
function ei(a,b,c){b instanceof hi?(a.f=b,ni(a.f,a.i)):(c||(b=ii(b,oi)),a.f=new hi(b,0,a.i));return a}
function pi(a,b,c){a.f.set(b,c);return a}
function qi(a,b){return a.f.get(b)}
function fi(a,b,c){a.u=c?gi(b):b;return a}
function ri(a){return a instanceof ai?a.clone():new ai(a,void 0)}
function gi(a,b){return a?b?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}
function ii(a,b,c){return v(a)?(a=encodeURI(a).replace(b,ti),c&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}
function ti(a){a=a.charCodeAt(0);return"%"+(a>>4&15).toString(16)+(a&15).toString(16)}
var ji=/[#\/\?@]/g,li=/[\#\?:]/g,ki=/[\#\?]/g,oi=/[\#\?@]/g,mi=/#/g;function hi(a,b,c){this.f=this.b=null;this.g=a||null;this.h=!!c}
function ui(a){a.b||(a.b=new Dg,a.f=0,a.g&&id(a.g,function(b,c){vi(a,ib(b),c)}))}
g=hi.prototype;g.wa=function(){ui(this);return this.f};
function vi(a,b,c){ui(a);a.g=null;b=wi(a,b);var d=a.b.get(b);d||a.b.set(b,d=[]);d.push(c);a.f=a.f+1}
g.remove=function(a){ui(this);a=wi(this,a);return Fg(this.b.f,a)?(this.g=null,this.f=this.f-this.b.get(a).length,this.b.remove(a)):!1};
g.clear=function(){this.b=this.g=null;this.f=0};
g.isEmpty=function(){ui(this);return 0==this.f};
function xi(a,b){ui(a);b=wi(a,b);return Fg(a.b.f,b)}
g.cc=function(a){var b=this.X();return E(b,a)};
g.xa=function(){ui(this);for(var a=this.b.X(),b=this.b.xa(),c=[],d=0;d<b.length;d++)for(var e=a[d],f=0;f<e.length;f++)c.push(b[d]);return c};
g.X=function(a){ui(this);var b=[];if(v(a))xi(this,a)&&(b=Lc(b,this.b.get(wi(this,a))));else{a=this.b.X();for(var c=0;c<a.length;c++)b=Lc(b,a[c])}return b};
g.set=function(a,b){ui(this);this.g=null;a=wi(this,a);xi(this,a)&&(this.f=this.f-this.b.get(a).length);this.b.set(a,[b]);this.f=this.f+1;return this};
g.get=function(a,b){var c=a?this.X(a):[];return 0<c.length?String(c[0]):b};
g.toString=function(){if(this.g)return this.g;if(!this.b)return"";for(var a=[],b=this.b.xa(),c=0;c<b.length;c++)for(var d=b[c],e=encodeURIComponent(String(d)),d=this.X(d),f=0;f<d.length;f++){var h=e;""!==d[f]&&(h+="="+encodeURIComponent(String(d[f])));a.push(h)}return this.g=a.join("&")};
g.clone=function(){var a=new hi;a.g=this.g;this.b&&(a.b=this.b.clone(),a.f=this.f);return a};
function wi(a,b){var c=String(b);a.h&&(c=c.toLowerCase());return c}
function ni(a,b){b&&!a.h&&(ui(a),a.g=null,a.b.forEach(function(a,b){var c=b.toLowerCase();b!=c&&(this.remove(b),this.remove(c),0<a.length&&(this.g=null,this.b.set(wi(this,c),Mc(a)),this.f=this.f+a.length))},a));
a.h=b}
g.extend=function(a){for(var b=0;b<arguments.length;b++)Sd(arguments[b],function(a,b){vi(this,b,a)},this)};var yi;var zi=ic,Ai=zi.match(/\((iPad|iPhone|iPod)( Simulator)?;/);if(!Ai||2>Ai.length)yi=void 0;else{var Bi=zi.match(/\((iPad|iPhone|iPod)( Simulator)?; (U; )?CPU (iPhone )?OS (\d+_\d)[_ ]/);yi=Bi&&6==Bi.length?Number(Bi[5].replace("_",".")):0}0<=yi&&0<=ic.search("Safari")&&ic.search("Version");function Ci(a){return a?new Di(Ei(a)):xa||(xa=new Di)}
function O(a){return v(a)?document.getElementById(a):a}
function Fi(a){var b=document;return v(a)?b.getElementById(a):a}
function Gi(a,b){var c=b||document;return c.querySelectorAll&&c.querySelector?c.querySelectorAll("."+a):P("*",a,b)}
function Q(a,b){var c=b||document,d=null;c.getElementsByClassName?d=c.getElementsByClassName(a)[0]:c.querySelectorAll&&c.querySelector?d=c.querySelector("."+a):d=P("*",a,b)[0];return d||null}
function P(a,b,c){var d=document;c=c||d;a=a&&"*"!=a?String(a).toUpperCase():"";if(c.querySelectorAll&&c.querySelector&&(a||b))return c.querySelectorAll(a+(b?"."+b:""));if(b&&c.getElementsByClassName){c=c.getElementsByClassName(b);if(a){for(var d={},e=0,f=0,h;h=c[f];f++)a==h.nodeName&&(d[e++]=h);d.length=e;return d}return c}c=c.getElementsByTagName(a||"*");if(b){d={};for(f=e=0;h=c[f];f++)a=h.className,"function"==typeof a.split&&E(a.split(/\s+/),b)&&(d[e++]=h);d.length=e;return d}return c}
function Hi(a,b){Ia(b,function(b,d){"style"==d?a.style.cssText=b:"class"==d?a.className=b:"for"==d?a.htmlFor=b:Ii.hasOwnProperty(d)?a.setAttribute(Ii[d],b):0==d.lastIndexOf("aria-",0)||0==d.lastIndexOf("data-",0)?a.setAttribute(d,b):a[d]=b})}
var Ii={cellpadding:"cellPadding",cellspacing:"cellSpacing",colspan:"colSpan",frameborder:"frameBorder",height:"height",maxlength:"maxLength",nonce:"nonce",role:"role",rowspan:"rowSpan",type:"type",usemap:"useMap",valign:"vAlign",width:"width"};function Ji(a){a=(a||window).document;a=Ki(a)?a.documentElement:a.body;return new Ha(a.clientWidth,a.clientHeight)}
function Li(a){var b=Mi(a);a=a.parentWindow||a.defaultView;return J&&L("10")&&a.pageYOffset!=b.scrollTop?new I(b.scrollLeft,b.scrollTop):new I(a.pageXOffset||b.scrollLeft,a.pageYOffset||b.scrollTop)}
function Mi(a){return a.scrollingElement?a.scrollingElement:!tf&&Ki(a)?a.documentElement:a.body||a.documentElement}
function Ni(a){return a?a.parentWindow||a.defaultView:window}
function Oi(a,b,c){return Pi(document,arguments)}
function Pi(a,b){var c=String(b[0]),d=b[1];if(!kg&&d&&(d.name||d.type)){c=["<",c];d.name&&c.push(' name="',jb(d.name),'"');if(d.type){c.push(' type="',jb(d.type),'"');var e={};Za(e,d);delete e.type;d=e}c.push(">");c=c.join("")}c=a.createElement(c);d&&(v(d)?c.className=d:u(d)?c.className=d.join(" "):Hi(c,d));2<b.length&&Qi(a,c,b,2);return c}
function Qi(a,b,c,d){function e(c){c&&b.appendChild(v(c)?a.createTextNode(c):c)}
for(;d<c.length;d++){var f=c[d];!ga(f)||ja(f)&&0<f.nodeType?e(f):D(Ri(f)?Mc(f):f,e)}}
function Si(a){var b=document,c=b.createElement("DIV");J?(a=xg(Ag,a),c.innerHTML=wg(a),c.removeChild(c.firstChild)):c.innerHTML=wg(a);if(1==c.childNodes.length)c=c.removeChild(c.firstChild);else{for(b=b.createDocumentFragment();c.firstChild;)b.appendChild(c.firstChild);c=b}return c}
function Ki(a){return"CSS1Compat"==a.compatMode}
function Ti(a,b){Qi(Ei(a),a,arguments,1)}
function Ui(a){for(var b;b=a.firstChild;)a.removeChild(b)}
function Vi(a,b){b.parentNode&&b.parentNode.insertBefore(a,b.nextSibling)}
function Wi(a){return a&&a.parentNode?a.parentNode.removeChild(a):null}
function Xi(a){return lg&&void 0!=a.children?a.children:Cc(a.childNodes,function(a){return 1==a.nodeType})}
function Yi(a){return p(a.firstElementChild)?a.firstElementChild:Zi(a.firstChild,!0)}
function $i(a){return p(a.nextElementSibling)?a.nextElementSibling:Zi(a.nextSibling,!0)}
function aj(a){return p(a.previousElementSibling)?a.previousElementSibling:Zi(a.previousSibling,!1)}
function Zi(a,b){for(;a&&1!=a.nodeType;)a=b?a.nextSibling:a.previousSibling;return a}
function bj(a){if(!a)return null;if(a.firstChild)return a.firstChild;for(;a&&!a.nextSibling;)a=a.parentNode;return a?a.nextSibling:null}
function cj(a){if(!a)return null;if(!a.previousSibling)return a.parentNode;for(a=a.previousSibling;a&&a.lastChild;)a=a.lastChild;return a}
function dj(a){return ja(a)&&1==a.nodeType}
function ej(a,b){if(!a||!b)return!1;if(a.contains&&1==b.nodeType)return a==b||a.contains(b);if("undefined"!=typeof a.compareDocumentPosition)return a==b||!!(a.compareDocumentPosition(b)&16);for(;b&&a!=b;)b=b.parentNode;return b==a}
function Ei(a){return 9==a.nodeType?a:a.ownerDocument||a.document}
function fj(a,b){if("textContent"in a)a.textContent=b;else if(3==a.nodeType)a.data=b;else if(a.firstChild&&3==a.firstChild.nodeType){for(;a.lastChild!=a.firstChild;)a.removeChild(a.lastChild);a.firstChild.data=b}else Ui(a),a.appendChild(Ei(a).createTextNode(String(b)))}
function gj(a,b){var c=[];return hj(a,b,c,!0)?c[0]:void 0}
function ij(a,b){var c=[];hj(a,b,c,!1);return c}
function hj(a,b,c,d){if(null!=a)for(a=a.firstChild;a;){if(b(a)&&(c.push(a),d)||hj(a,b,c,d))return!0;a=a.nextSibling}return!1}
var jj={SCRIPT:1,STYLE:1,HEAD:1,IFRAME:1,OBJECT:1},kj={IMG:" ",BR:"\n"};function lj(a){return mj(a)&&nj(a)}
function oj(a,b){b?a.tabIndex=0:(a.tabIndex=-1,a.removeAttribute("tabIndex"))}
function pj(a){var b;if((b="A"==a.tagName||"INPUT"==a.tagName||"TEXTAREA"==a.tagName||"SELECT"==a.tagName||"BUTTON"==a.tagName?!a.disabled&&(!mj(a)||nj(a)):lj(a))&&J){var c;!ia(a.getBoundingClientRect)||J&&null==a.parentElement?c={height:a.offsetHeight,width:a.offsetWidth}:c=a.getBoundingClientRect();a=null!=c&&0<c.height&&0<c.width}else a=b;return a}
function mj(a){return J&&!L("9")?(a=a.getAttributeNode("tabindex"),null!=a&&a.specified):a.hasAttribute("tabindex")}
function nj(a){a=a.tabIndex;return ha(a)&&0<=a&&32768>a}
function qj(a){if(mg&&null!==a&&"innerText"in a)a=a.innerText.replace(/(\r\n|\r|\n)/g,"\n");else{var b=[];rj(a,b,!0);a=b.join("")}a=a.replace(/ \xAD /g," ").replace(/\xAD/g,"");a=a.replace(/\u200B/g,"");mg||(a=a.replace(/ +/g," "));" "!=a&&(a=a.replace(/^\s*/,""));return a}
function rj(a,b,c){if(!(a.nodeName in jj))if(3==a.nodeType)c?b.push(String(a.nodeValue).replace(/(\r\n|\r|\n)/g,"")):b.push(a.nodeValue);else if(a.nodeName in kj)b.push(kj[a.nodeName]);else for(a=a.firstChild;a;)rj(a,b,c),a=a.nextSibling}
function Ri(a){if(a&&"number"==typeof a.length){if(ja(a))return"function"==typeof a.item||"string"==typeof a.item;if(ia(a))return"function"==typeof a.item}return!1}
function sj(a,b,c,d){if(!b&&!c)return null;var e=b?String(b).toUpperCase():null;return tj(a,function(a){return(!e||a.nodeName==e)&&(!c||v(a.className)&&E(a.className.split(/\s+/),c))},!0,d)}
function S(a,b){return sj(a,null,b,void 0)}
function tj(a,b,c,d){a&&!c&&(a=a.parentNode);for(c=0;a&&(null==d||c<=d);){if(b(a))return a;a=a.parentNode;c++}return null}
function Di(a){this.b=a||n.document||document}
g=Di.prototype;g.l=function(a){return v(a)?this.b.getElementById(a):a};
g.getElementsByTagName=function(a,b){return(b||this.b).getElementsByTagName(String(a))};
g.M=function(a,b,c){return Pi(this.b,arguments)};
g.createElement=function(a){return this.b.createElement(String(a))};
function uj(a){a=a.b;return a.parentWindow||a.defaultView}
g.appendChild=function(a,b){a.appendChild(b)};
g.ne=Wi;g.xf=Xi;g.isElement=dj;g.contains=ej;var vj="closure_lm_"+(1E6*Math.random()|0),wj={},xj=0;function T(a,b,c,d,e){if(u(b)){for(var f=0;f<b.length;f++)T(a,b[f],c,d,e);return null}c=yj(c);return gc(a)?a.H(b,c,d,e):zj(a,b,c,!1,d,e)}
function zj(a,b,c,d,e,f){if(!b)throw Error("Invalid event type");var h=!!e,k=Aj(a);k||(a[vj]=k=new Fd(a));c=Gd(k,b,c,d,e,f);if(c.b)return c;d=Bj();c.b=d;d.src=a;d.listener=c;if(a.addEventListener)a.addEventListener(b.toString(),d,h);else if(a.attachEvent)a.attachEvent(Cj(b.toString()),d);else throw Error("addEventListener and attachEvent are unavailable.");xj++;return c}
function Bj(){var a=Dj,b=og?function(c){return a.call(b.src,b.listener,c)}:function(c){c=a.call(b.src,b.listener,c);
if(!c)return c};
return b}
function Ej(a,b,c,d,e){if(u(b)){for(var f=0;f<b.length;f++)Ej(a,b[f],c,d,e);return null}c=yj(c);return gc(a)?a.Ie(b,c,d,e):zj(a,b,c,!0,d,e)}
function Fj(a,b,c,d,e){if(u(b))for(var f=0;f<b.length;f++)Fj(a,b[f],c,d,e);else c=yj(c),gc(a)?a.Va(b,c,d,e):a&&(a=Aj(a))&&(b=a.gc(b,c,!!d,e))&&Gj(b)}
function Gj(a){if(ha(a)||!a||a.Xb)return!1;var b=a.src;if(gc(b))return Id(b.Ya,a);var c=a.type,d=a.b;b.removeEventListener?b.removeEventListener(c,d,a.capture):b.detachEvent&&b.detachEvent(Cj(c),d);xj--;(c=Aj(b))?(Id(c,a),0==c.f&&(c.src=null,b[vj]=null)):$c(a);return!0}
function Cj(a){return a in wj?wj[a]:wj[a]="on"+a}
function Hj(a,b,c,d){var e=!0;if(a=Aj(a))if(b=a.b[b.toString()])for(b=b.concat(),a=0;a<b.length;a++){var f=b[a];f&&f.capture==c&&!f.Xb&&(f=Ij(f,d),e=e&&!1!==f)}return e}
function Ij(a,b){var c=a.listener,d=a.Jc||a.src;a.uc&&Gj(a);return c.call(d,b)}
function Dj(a,b){if(a.Xb)return!0;if(!og){var c=b||t("window.event"),d=new Nh(c,this),e=!0;if(!(0>c.keyCode||void 0!=c.returnValue)){a:{var f=!1;if(0==c.keyCode)try{c.keyCode=-1;break a}catch(l){f=!0}if(f||void 0==c.returnValue)c.returnValue=!0}c=[];for(f=d.currentTarget;f;f=f.parentNode)c.push(f);for(var f=a.type,h=c.length-1;!d.f&&0<=h;h--){d.currentTarget=c[h];var k=Hj(c[h],f,!0,d),e=e&&k}for(h=0;!d.f&&h<c.length;h++)d.currentTarget=c[h],k=Hj(c[h],f,!1,d),e=e&&k}return e}return Ij(a,new Nh(b,this))}
function Aj(a){a=a[vj];return a instanceof Fd?a:null}
var Jj="__closure_events_fn_"+(1E9*Math.random()>>>0);function yj(a){if(ia(a))return a;a[Jj]||(a[Jj]=function(b){return a.handleEvent(b)});
return a[Jj]}
;function Kj(){var a=null;try{a=window.localStorage||null}catch(b){}this.b=a}
x(Kj,Xh);function Lj(){var a=null;try{a=window.sessionStorage||null}catch(b){}this.b=a}
x(Lj,Xh);var Mj=t("ytPubsubPubsubInstance")||t("yt.pubsub.instance_")||new N;N.prototype.subscribe=N.prototype.subscribe;N.prototype.unsubscribeByKey=N.prototype.Zb;N.prototype.publish=N.prototype.Eb;N.prototype.clear=N.prototype.clear;r("yt.pubsub.instance_",Mj,void 0);r("ytPubsubPubsubInstance",Mj,void 0);var Nj=t("ytPubsubPubsubSubscribedKeys")||t("yt.pubsub.subscribedKeys_")||{};r("yt.pubsub.subscribedKeys_",Nj,void 0);r("ytPubsubPubsubSubscribedKeys",Nj,void 0);
var Oj=t("ytPubsubPubsubTopicToKeys")||t("yt.pubsub.topicToKeys_")||{};r("yt.pubsub.topicToKeys_",Oj,void 0);r("ytPubsubPubsubTopicToKeys",Oj,void 0);var Pj=t("ytPubsubPubsubIsSynchronous")||t("yt.pubsub.isSynchronous_")||{};r("yt.pubsub.isSynchronous_",Pj,void 0);r("ytPubsubPubsubIsSynchronous",Pj,void 0);function Qj(){return t("ytPubsubPubsubInstance")||t("yt.pubsub.instance_")}
function Rj(a){Oj[a]&&(a=Oj[a],D(a,function(a){Nj[a]&&delete Nj[a]}),a.length=0)}
function Sj(a){var b=Qj();if(b)if(b.clear(a),a)Rj(a);else for(var c in Oj)Rj(c)}
function Tj(a,b){var c=Qj();c&&c.publish.apply(c,arguments)}
function Uj(a,b,c){var d=Qj();if(d){var e=d.subscribe(a,function(){var d=arguments,h;h=function(){Nj[e]&&b.apply(c||window,d)};
try{Pj[a]?h():Zd(h,0)}catch(k){nd(k)}},c);
Nj[e]=!0;Oj[a]||(Oj[a]=[]);Oj[a].push(e);return e}return 0}
function Vj(a,b){Pj[a]=!0;var c=Qj();c&&c.publish.apply(c,arguments);Pj[a]=!1}
function Wj(a){var b=Qj();b&&(ha(a)?a=[a]:v(a)&&(a=[parseInt(a,10)]),D(a,function(a){b.unsubscribeByKey(a);delete Nj[a]}))}
;var Xj=t("ytPubsub2Pubsub2Instance")||new N;N.prototype.subscribe=N.prototype.subscribe;N.prototype.unsubscribeByKey=N.prototype.Zb;N.prototype.publish=N.prototype.Eb;N.prototype.clear=N.prototype.clear;r("ytPubsub2Pubsub2Instance",Xj,void 0);var Yj=t("ytPubsub2Pubsub2SubscribedKeys")||{};r("ytPubsub2Pubsub2SubscribedKeys",Yj,void 0);var Zj=t("ytPubsub2Pubsub2TopicToKeys")||{};r("ytPubsub2Pubsub2TopicToKeys",Zj,void 0);var ak=t("ytPubsub2Pubsub2IsAsync")||{};r("ytPubsub2Pubsub2IsAsync",ak,void 0);
r("ytPubsub2Pubsub2SkipSubKey",null,void 0);function bk(a){var b=t("ytPubsub2Pubsub2Instance");b&&b.publish.call(b,Jf.toString(),Jf,a)}
function ck(a){var b=t("ytPubsub2Pubsub2Instance");b&&(ha(a)&&(a=[a]),D(a,function(a){b.unsubscribeByKey(a);delete Yj[a]}))}
;function dk(a){this.L=a||"https://docs.google.com/picker";this.f=new ag}
dk.prototype.f=null;function ek(a,b){a.f.b.push(v(b)?bg(b):b);return a}
;var fk=Md(dd(ed("//www-onepick-opensocial.googleusercontent.com/gadgets/js/rpc.js?c=1&container=onepick"))),gk=Md(dd(ed("//apis.google.com/js/rpc.js")));function hk(a){a=a&&uj(a)||window;return a.gadgets&&a.gadgets.rpc}
var ik=null;function jk(a,b){var c=b&&uj(b)||window;if(hk(b))a();else if(ik)ik.push(a);else var d=ik=[a],e=c.setInterval(function(){if(hk(b)){c.clearInterval(e);for(var a=0;a<d.length;a++)d[a]();ik=null}},100)}
;var kk;$a("A AREA BUTTON HEAD INPUT LINK MENU META OPTGROUP OPTION PROGRESS STYLE SELECT SOURCE TEXTAREA TITLE TRACK".split(" "));function lk(a,b){b?a.setAttribute("role",b):a.removeAttribute("role")}
function mk(a,b,c){u(c)&&(c=c.join(" "));var d="aria-"+b;""===c||void 0==c?(ua||(ua={atomic:!1,autocomplete:"none",dropeffect:"none",haspopup:!1,live:"off",multiline:!1,multiselectable:!1,orientation:"vertical",readonly:!1,relevant:"additions text",required:!1,sort:"none",busy:!1,disabled:!1,hidden:!1,invalid:"false"}),c=ua,b in c?a.setAttribute(d,c[b]):a.removeAttribute(d)):a.setAttribute(d,c)}
function nk(a,b){var c=a.getAttribute("aria-"+b);return null==c||void 0==c?"":String(c)}
function ok(a){var b=nk(a,"activedescendant");return Ei(a).getElementById(b)}
function pk(a,b){var c="";b&&(c=b.id);mk(a,"activedescendant",c)}
;function qk(a){var b=a.type;if(!p(b))return null;switch(b.toLowerCase()){case "checkbox":case "radio":return a.checked?a.value:null;case "select-one":return b=a.selectedIndex,0<=b?a.options[b].value:null;case "select-multiple":for(var b=[],c,d=0;c=a.options[d];d++)c.selected&&b.push(c.value);return b.length?b:null;default:return p(a.value)?a.value:null}}
;var rk=J?'javascript:""':"about:blank";function sk(a,b,c,d,e){this.b=!!b;this.node=null;this.f=0;this.i=!1;this.h=!c;a&&tk(this,a,d);this.g=void 0!=e?e:this.f||0;this.b&&(this.g*=-1)}
x(sk,hf);function tk(a,b,c){if(a.node=b)a.f=ha(c)?c:1!=a.node.nodeType?0:a.b?-1:1;ha(void 0)&&(a.g=void 0)}
sk.prototype.clone=function(){return new sk(this.node,this.b,!this.h,this.f,this.g)};
sk.prototype.next=function(){var a;if(this.i){if(!this.node||this.h&&0==this.g)throw gf;a=this.node;var b=this.b?-1:1;if(this.f==b){var c=this.b?a.lastChild:a.firstChild;c?tk(this,c):tk(this,a,-1*b)}else(c=this.b?a.previousSibling:a.nextSibling)?tk(this,c):tk(this,a.parentNode,-1*b);this.g+=this.f*(this.b?-1:1)}else this.i=!0;a=this.node;if(!this.node)throw gf;return a};
sk.prototype.equals=function(a){return a.node==this.node&&(!this.node||a.f==this.f)};
sk.prototype.splice=function(a){var b=this.node,c=this.b?1:-1;this.f==c&&(this.f=-1*c,this.g+=this.f*(this.b?-1:1));this.b=!this.b;sk.prototype.next.call(this);this.b=!this.b;for(var c=ga(arguments[0])?arguments[0]:arguments,d=c.length-1;0<=d;d--)Vi(c[d],b);Wi(b)};function uk(a){Ub.call(this);this.f=a;this.b={}}
x(uk,Ub);var vk=[];g=uk.prototype;g.H=function(a,b,c,d){u(b)||(b&&(vk[0]=b.toString()),b=vk);for(var e=0;e<b.length;e++){var f=T(a,b[e],c||this.handleEvent,d||!1,this.f||this);if(!f)break;this.b[f.key]=f}return this};
g.Ie=function(a,b,c,d){return wk(this,a,b,c,d)};
function wk(a,b,c,d,e,f){if(u(c))for(var h=0;h<c.length;h++)wk(a,b,c[h],d,e,f);else{b=Ej(b,c,d||a.handleEvent,e,f||a.f||a);if(!b)return a;a.b[b.key]=b}return a}
g.Va=function(a,b,c,d,e){if(u(b))for(var f=0;f<b.length;f++)this.Va(a,b[f],c,d,e);else c=c||this.handleEvent,e=e||this.f||this,c=yj(c),d=!!d,b=gc(a)?a.gc(b,c,d,e):a?(a=Aj(a))?a.gc(b,c,d,e):null:null,b&&(Gj(b),delete this.b[b.key]);return this};
function xk(a){Ia(a.b,function(a,c){this.b.hasOwnProperty(c)&&Gj(a)},a);
a.b={}}
g.G=function(){uk.m.G.call(this);xk(this)};
g.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented");};function U(){Ub.call(this);this.Ya=new Fd(this);this.kf=this;this.Uc=null}
x(U,Ub);U.prototype[fc]=!0;g=U.prototype;g.dd=function(a){this.Uc=a};
g.addEventListener=function(a,b,c,d){T(this,a,b,c,d)};
g.removeEventListener=function(a,b,c,d){Fj(this,a,b,c,d)};
g.dispatchEvent=function(a){var b,c=this.Uc;if(c){b=[];for(var d=1;c;c=c.Uc)b.push(c),++d}c=this.kf;d=a.type||a;if(v(a))a=new Xc(a,c);else if(a instanceof Xc)a.target=a.target||c;else{var e=a;a=new Xc(d,c);Za(a,e)}var e=!0,f;if(b)for(var h=b.length-1;!a.f&&0<=h;h--)f=a.currentTarget=b[h],e=yk(f,d,!0,a)&&e;a.f||(f=a.currentTarget=c,e=yk(f,d,!0,a)&&e,a.f||(e=yk(f,d,!1,a)&&e));if(b)for(h=0;!a.f&&h<b.length;h++)f=a.currentTarget=b[h],e=yk(f,d,!1,a)&&e;return e};
g.G=function(){U.m.G.call(this);this.Wb();this.Uc=null};
g.H=function(a,b,c,d){return Gd(this.Ya,String(a),b,!1,c,d)};
g.Ie=function(a,b,c,d){return Gd(this.Ya,String(a),b,!0,c,d)};
g.Va=function(a,b,c,d){return this.Ya.remove(String(a),b,c,d)};
g.Wb=function(a){var b;if(this.Ya){b=this.Ya;a=a&&a.toString();var c=0,d;for(d in b.b)if(!a||d==a){for(var e=b.b[d],f=0;f<e.length;f++)++c,$c(e[f]);delete b.b[d];b.f--}b=c}else b=0;return b};
function yk(a,b,c,d){b=a.Ya.b[String(b)];if(!b)return!0;b=b.concat();for(var e=!0,f=0;f<b.length;++f){var h=b[f];if(h&&!h.Xb&&h.capture==c){var k=h.listener,l=h.Jc||h.src;h.uc&&Id(a.Ya,h);e=!1!==k.call(l,d)&&e}}return e&&0!=d.Ve}
g.gc=function(a,b,c,d){return this.Ya.gc(String(a),b,c,d)};
g.hasListener=function(a,b){return this.Ya.hasListener(p(a)?String(a):void 0,b)};function zk(a,b,c){if(v(b))(b=Ak(a,b))&&(a.style[b]=c);else for(var d in b){c=a;var e=b[d],f=Ak(c,d);f&&(c.style[f]=e)}}
var Bk={};function Ak(a,b){var c=Bk[b];if(!c){var d=zb(b),c=d;void 0===a.style[d]&&(d=(tf?"Webkit":sf?"Moz":J?"ms":pf?"O":null)+Ab(d),void 0!==a.style[d]&&(c=d));Bk[b]=c}return c}
function Ck(a,b){var c=Ei(a);return c.defaultView&&c.defaultView.getComputedStyle&&(c=c.defaultView.getComputedStyle(a,null))?c[b]||c.getPropertyValue(b)||"":""}
function Dk(a,b){return Ck(a,b)||(a.currentStyle?a.currentStyle[b]:null)||a.style&&a.style[b]}
function Ek(a){return Dk(a,"position")}
function Fk(a,b,c){var d;b instanceof I?(d=b.b,b=b.f):(d=b,b=c);a.style.left=Gk(d,!1);a.style.top=Gk(b,!1)}
function Hk(a){return new I(a.offsetLeft,a.offsetTop)}
function Ik(a){var b;try{b=a.getBoundingClientRect()}catch(c){return{left:0,top:0,right:0,bottom:0}}J&&a.ownerDocument.body&&(a=a.ownerDocument,b.left-=a.documentElement.clientLeft+a.body.clientLeft,b.top-=a.documentElement.clientTop+a.body.clientTop);return b}
function Jk(a){if(J&&!Cf(8))return a.offsetParent;var b=Ei(a),c=Dk(a,"position"),d="fixed"==c||"absolute"==c;for(a=a.parentNode;a&&a!=b;a=a.parentNode)if(11==a.nodeType&&a.host&&(a=a.host),c=Dk(a,"position"),d=d&&"static"==c&&a!=b.documentElement&&a!=b.body,!d&&(a.scrollWidth>a.clientWidth||a.scrollHeight>a.clientHeight||"fixed"==c||"absolute"==c||"relative"==c))return a;return null}
function Kk(a){for(var b=new Bg(0,Infinity,Infinity,0),c=Ci(a),d=c.b.body,e=c.b.documentElement,f=Mi(c.b);a=Jk(a);)if(!(J&&0==a.clientWidth||tf&&0==a.clientHeight&&a==d)&&a!=d&&a!=e&&"visible"!=Dk(a,"overflow")){var h=Lk(a),k=new I(a.clientLeft,a.clientTop);h.b+=k.b;h.f+=k.f;b.top=Math.max(b.top,h.f);b.right=Math.min(b.right,h.b+a.clientWidth);b.bottom=Math.min(b.bottom,h.f+a.clientHeight);b.left=Math.max(b.left,h.b)}d=f.scrollLeft;f=f.scrollTop;b.left=Math.max(b.left,d);b.top=Math.max(b.top,f);c=
Ji(uj(c));b.right=Math.min(b.right,d+c.width);b.bottom=Math.min(b.bottom,f+c.height);return 0<=b.top&&0<=b.left&&b.bottom>b.top&&b.right>b.left?b:null}
function Lk(a){var b=Ei(a),c=new I(0,0),d;d=b?Ei(b):document;d=!J||Cf(9)||Ki(Ci(d).b)?d.documentElement:d.body;if(a==d)return c;a=Ik(a);b=Li(Ci(b).b);c.b=a.left+b.b;c.f=a.top+b.f;return c}
function Mk(a,b){var c=Nk(a),d=Nk(b);return new I(c.b-d.b,c.f-d.f)}
function Ok(a){a=Ik(a);return new I(a.left,a.top)}
function Nk(a){if(1==a.nodeType)return Ok(a);a=a.changedTouches?a.changedTouches[0]:a;return new I(a.clientX,a.clientY)}
function Pk(a,b,c){if(b instanceof Ha)c=b.height,b=b.width;else if(void 0==c)throw Error("missing height argument");Qk(a,b);a.style.height=Gk(c,!0)}
function Gk(a,b){"number"==typeof a&&(a=(b?Math.round(a):a)+"px");return a}
function Qk(a,b){a.style.width=Gk(b,!0)}
function Rk(a){var b=Sk;if("none"!=Dk(a,"display"))return b(a);var c=a.style,d=c.display,e=c.visibility,f=c.position;c.visibility="hidden";c.position="absolute";c.display="inline";a=b(a);c.display=d;c.position=f;c.visibility=e;return a}
function Sk(a){var b=a.offsetWidth,c=a.offsetHeight,d=tf&&!b&&!c;return p(b)&&!d||!a.getBoundingClientRect?new Ha(b,c):(a=Ik(a),new Ha(a.right-a.left,a.bottom-a.top))}
function Tk(a){var b=Lk(a);a=Rk(a);return new Th(b.b,b.f,a.width,a.height)}
function Uk(a,b){var c=a.style;"opacity"in c?c.opacity=b:"MozOpacity"in c?c.MozOpacity=b:"filter"in c&&(c.filter=""===b?"":"alpha(opacity="+100*Number(b)+")")}
function V(a,b){a.style.display=b?"":"none"}
function Vk(a){return"rtl"==Dk(a,"direction")}
var Wk=sf?"MozUserSelect":tf||qf?"WebkitUserSelect":null;function Xk(a,b){var c=b?null:a.getElementsByTagName("*");if(Wk){var d="none";a.style&&(a.style[Wk]=d);if(c)for(var e=0,f;f=c[e];e++)f.style&&(f.style[Wk]=d)}else if(J||pf)if(d="on",a.setAttribute("unselectable",d),c)for(e=0;f=c[e];e++)f.setAttribute("unselectable",d)}
function Yk(a,b){if(/^\d+px?$/.test(b))return parseInt(b,10);var c=a.style.left,d=a.runtimeStyle.left;a.runtimeStyle.left=a.currentStyle.left;a.style.left=b;var e=a.style.pixelLeft;a.style.left=c;a.runtimeStyle.left=d;return+e}
function Zk(a,b){var c=a.currentStyle?a.currentStyle[b]:null;return c?Yk(a,c):0}
function $k(a,b){if(J){var c=Zk(a,b+"Left"),d=Zk(a,b+"Right"),e=Zk(a,b+"Top"),f=Zk(a,b+"Bottom");return new Bg(e,d,f,c)}c=Ck(a,b+"Left");d=Ck(a,b+"Right");e=Ck(a,b+"Top");f=Ck(a,b+"Bottom");return new Bg(parseFloat(e),parseFloat(d),parseFloat(f),parseFloat(c))}
function al(a){return $k(a,"margin")}
var bl={thin:2,medium:4,thick:6};function cl(a,b){if("none"==(a.currentStyle?a.currentStyle[b+"Style"]:null))return 0;var c=a.currentStyle?a.currentStyle[b+"Width"]:null;return c in bl?bl[c]:Yk(a,c)}
function dl(a){if(J&&!Cf(9)){var b=cl(a,"borderLeft"),c=cl(a,"borderRight"),d=cl(a,"borderTop");a=cl(a,"borderBottom");return new Bg(d,c,a,b)}b=Ck(a,"borderLeftWidth");c=Ck(a,"borderRightWidth");d=Ck(a,"borderTopWidth");a=Ck(a,"borderBottomWidth");return new Bg(parseFloat(d),parseFloat(c),parseFloat(a),parseFloat(b))}
;var el=0,fl=t("yt.dom.dom.getNextId")||function(){return++el};
r("yt.dom.dom.getNextId",fl,void 0);function gl(a,b,c){a=P(a,b,c);return a.length?a[0]:null}
function hl(a){var b=a.__yt_uid_key;b||(b=fl(),a.__yt_uid_key=b);return b}
function il(a,b){a=O(a);b=O(b);return!!tj(a,function(a){return a===b},!0,void 0)}
;var jl={log_event:"events",log_interaction:"interactions"},kl={},ll={},ml=0,nl=t("yt.logging.transport.logPayloadsQueue_")||{};r("yt.logging.transport.logPayloadsQueue_",nl,void 0);var ol=t("yt.logging.transport.tokensToCttTargetIds_")||{};r("yt.logging.transport.tokensToCttTargetIds_",ol,void 0);
function pl(){window.clearTimeout(ml);if(!Sa(nl)){for(var a in nl){var b=kl[a];if(!b){var c=ll[a];if(!c)continue;b=new c;kl[a]=b}var c=void 0,d=a,e=jl[d];for(c in nl[d]){var f=b.b,f={client:{hl:f.Pf,gl:f.Of,clientName:f.Nf,clientVersion:f.innertubeContextClientVersion}};B("DELEGATED_SESSION_ID")&&(f.user={onBehalfOfUser:B("DELEGATED_SESSION_ID")});f={context:f};f[e]=ql(d,c);f.requestTimeMs=Math.round(Jb());var h=ol[c];if(h)a:{var k,l=f,m=c;if(h.videoId)k="VIDEO";else if(h.playlistId)k="PLAYLIST";
else break a;l.credentialTransferTokenTargetId=h;l.context=l.context||{};l.context.user=l.context.user||{};l.context.user.credentialTransferTokens=[{token:m,scope:k}]}delete ol[c];rl(b,d,f)}delete nl[a]}Sa(nl)||sl()}}
function sl(){window.clearTimeout(ml);ml=Zd(pl,B("LOGGING_BATCH_TIMEOUT",1E4))}
function ql(a,b){b||(b="");nl[a]=nl[a]||{};nl[a][b]=nl[a][b]||[];return nl[a][b]}
;var tl=/\.vflset|-vfl[a-zA-Z0-9_+=-]+/,ul=/-[a-zA-Z]{2,3}_[a-zA-Z]{2,3}(?=(\/|$))/;function vl(a,b){var c=wl(a),d=document.getElementById(c),e=d&&y(d,"loaded"),f=d&&!e;if(e)b&&b();else{if(b){var e=Uj(c,b),h=""+ka(b);xl[h]=e}f||(d=yl(a,c,function(){y(d,"loaded")||(Gb(d,"loaded","true"),Tj(c),Zd(pa(Sj,c),0))}))}}
function yl(a,b,c){var d=document.createElement("script");d.id=b;d.onload=function(){c&&setTimeout(c,0)};
d.onreadystatechange=function(){switch(d.readyState){case "loaded":case "complete":d.onload()}};
d.src=a;a=document.getElementsByTagName("head")[0]||document.body;a.insertBefore(d,a.firstChild);return d}
function wl(a){var b=document.createElement("a");Mh(b,a);a=b.href.replace(/^[a-zA-Z]+:\/\//,"//");return"js-"+yb(a)}
var xl={};function zl(a,b){if(window.spf){var c="";if(a){var d=a.indexOf("jsbin/"),e=a.lastIndexOf(".js"),f=d+6;-1<d&&-1<e&&e>f&&(c=a.substring(f,e),c=c.replace(tl,""),c=c.replace(ul,""),c=c.replace("debug-",""),c=c.replace("tracing-",""))}spf.script.load(a,c,b)}else vl(a,b)}
;var Al=/cssbin\/(?:debug-)?([a-zA-Z0-9_-]+?)(?:-2x|-web|-rtl|-vfl|.css)/;function Bl(a){if(window.spf){var b=a.match(Al);spf.style.load(a,b?b[1]:"",void 0)}else Cl(a)}
function Cl(a){var b=Dl(a),c=document.getElementById(b),d=c&&y(c,"loaded");d||c&&!d||(c=El(a,b,function(){y(c,"loaded")||(Gb(c,"loaded","true"),Tj(b),Zd(pa(Sj,b),0))}))}
function El(a,b,c){var d=document.createElement("link");d.id=b;d.onload=function(){c&&setTimeout(c,0)};
a=Sh(a);d.rel="stylesheet";d.href=Ld(a);(document.getElementsByTagName("head")[0]||document.body).appendChild(d);return d}
function Dl(a){var b=document.createElement("a");Mh(b,a);a=b.href.replace(/^[a-zA-Z]+:\/\//,"//");return"css-"+yb(a)}
;(new Kj).isAvailable();(new Lj).isAvailable();function Fl(a,b){this.f=a;this.b=null;var c=b||null;c||(c=Gl(this.f));c=gb("__%s__","("+c.join("|")+")");this.b=new RegExp(c,"g");this.g={}}
var Hl=/__([a-z]+(?:_[a-z]+)*)__/g;function Gl(a){var b=[],c={};a.replace(Hl,function(a,e){e in c||(c[e]=!0,b.push(e))});
return b}
function Il(a,b,c){var d=w(function(a,d){c&&(d=c(d));return jb(b[d]||this.g[d]||"")},a);
return a.f.replace(a.b,d)}
;function Jl(a){dk.call(this,a)}
x(Jl,dk);function Kl(a,b,c,d){sk.call(this,a,b,c,null,d)}
x(Kl,sk);Kl.prototype.next=function(){do Kl.m.next.call(this);while(-1==this.f);return this.node};function Ll(a){U.call(this);this.j=a;a=J?"focusout":"blur";this.b=T(this.j,J?"focusin":"focus",this,!J);this.f=T(this.j,a,this,!J)}
x(Ll,U);Ll.prototype.handleEvent=function(a){var b=new Nh(a.b);b.type="focusin"==a.type||"focus"==a.type?"focusin":"focusout";this.dispatchEvent(b)};
Ll.prototype.G=function(){Ll.m.G.call(this);Gj(this.b);Gj(this.f);delete this.j};function Ml(a,b){U.call(this);a&&Nl(this,a,b)}
x(Ml,U);g=Ml.prototype;g.j=null;g.Nc=null;g.Bd=null;g.Oc=null;g.Ha=-1;g.ob=-1;g.hd=!1;
var Ol={3:13,12:144,63232:38,63233:40,63234:37,63235:39,63236:112,63237:113,63238:114,63239:115,63240:116,63241:117,63242:118,63243:119,63244:120,63245:121,63246:122,63247:123,63248:44,63272:46,63273:36,63275:35,63276:33,63277:34,63289:144,63302:45},Pl={Up:38,Down:40,Left:37,Right:39,Enter:13,F1:112,F2:113,F3:114,F4:115,F5:116,F6:117,F7:118,F8:119,F9:120,F10:121,F11:122,F12:123,"U+007F":46,Home:36,End:35,PageUp:33,PageDown:34,Insert:45},Ql=J||qf||tf&&L("525"),Rl=uf&&sf;g=Ml.prototype;
g.yf=function(a){if(tf||qf)if(17==this.Ha&&!a.ctrlKey||18==this.Ha&&!a.altKey||uf&&91==this.Ha&&!a.metaKey)this.ob=this.Ha=-1;-1==this.Ha&&(a.ctrlKey&&17!=a.keyCode?this.Ha=17:a.altKey&&18!=a.keyCode?this.Ha=18:a.metaKey&&91!=a.keyCode&&(this.Ha=91));Ql&&!qg(a.keyCode,this.Ha,a.shiftKey,a.ctrlKey,a.altKey,a.metaKey)?this.handleEvent(a):(this.ob=sg(a.keyCode),Rl&&(this.hd=a.altKey))};
g.Ef=function(a){this.ob=this.Ha=-1;this.hd=a.altKey};
g.handleEvent=function(a){var b=a.b,c,d,e=b.altKey;J&&"keypress"==a.type?(c=this.ob,d=13!=c&&27!=c?b.keyCode:0):(tf||qf)&&"keypress"==a.type?(c=this.ob,d=0<=b.charCode&&63232>b.charCode&&rg(c)?b.charCode:0):pf&&!tf?(c=this.ob,d=rg(c)?b.keyCode:0):(c=b.keyCode||this.ob,d=b.charCode||0,Rl&&(e=this.hd),uf&&63==d&&224==c&&(c=191));var f=c=sg(c);c?63232<=c&&c in Ol?f=Ol[c]:25==c&&a.shiftKey&&(f=9):b.keyIdentifier&&b.keyIdentifier in Pl&&(f=Pl[b.keyIdentifier]);a=f==this.Ha;this.Ha=f;b=new Sl(f,d,a,b);
b.altKey=e;this.dispatchEvent(b)};
g.l=function(){return this.j};
function Nl(a,b,c){a.Oc&&Tl(a);a.j=b;a.Nc=T(a.j,"keypress",a,c);a.Bd=T(a.j,"keydown",a.yf,c,a);a.Oc=T(a.j,"keyup",a.Ef,c,a)}
function Tl(a){a.Nc&&(Gj(a.Nc),Gj(a.Bd),Gj(a.Oc),a.Nc=null,a.Bd=null,a.Oc=null);a.j=null;a.Ha=-1;a.ob=-1}
g.G=function(){Ml.m.G.call(this);Tl(this)};
function Sl(a,b,c,d){Nh.call(this,d);this.type="key";this.keyCode=a;this.charCode=b;this.repeat=c}
x(Sl,Nh);function Ul(a,b){U.call(this);this.j=a;var c=dj(this.j)?this.j:this.j?this.j.body:null;this.h=!!c&&Vk(c);this.b=T(this.j,sf?"DOMMouseScroll":"mousewheel",this,b)}
x(Ul,U);Ul.prototype.handleEvent=function(a){var b=0,c=0,d=a.b;"mousewheel"==d.type?(a=Vl(-d.wheelDelta),p(d.wheelDeltaX)?(b=Vl(-d.wheelDeltaX),c=Vl(-d.wheelDeltaY)):c=a):(a=d.detail,100<a?a=3:-100>a&&(a=-3),p(d.axis)&&d.axis===d.HORIZONTAL_AXIS?b=a:c=a);ha(this.f)&&(b=Od(b,-this.f,this.f));ha(this.g)&&(c=Od(c,-this.g,this.g));this.h&&(b=-b);b=new Wl(a,d,b,c);this.dispatchEvent(b)};
function Vl(a){return tf&&(uf||vf)&&0!=a%40?a:a/40}
Ul.prototype.G=function(){Ul.m.G.call(this);Gj(this.b);this.b=null};
function Wl(a,b,c,d){Nh.call(this,b);this.type="mousewheel";this.detail=a;this.deltaX=c;this.deltaY=d}
x(Wl,Nh);function Xl(){U.call(this);this.b=0;this.endTime=this.startTime=null}
x(Xl,U);Xl.prototype.w=function(){this.ua("begin")};
Xl.prototype.h=function(){this.ua("end")};
Xl.prototype.Rb=function(){this.ua("finish")};
Xl.prototype.ua=function(a){this.dispatchEvent(a)};function Yl(a,b){U.call(this);this.f=a||1;this.b=b||n;this.g=w(this.ah,this);this.h=qa()}
x(Yl,U);g=Yl.prototype;g.enabled=!1;g.Za=null;g.ah=function(){if(this.enabled){var a=qa()-this.h;0<a&&a<.8*this.f?this.Za=this.b.setTimeout(this.g,this.f-a):(this.Za&&(this.b.clearTimeout(this.Za),this.Za=null),this.dispatchEvent("tick"),this.enabled&&(this.Za=this.b.setTimeout(this.g,this.f),this.h=qa()))}};
g.start=function(){this.enabled=!0;this.Za||(this.Za=this.b.setTimeout(this.g,this.f),this.h=qa())};
g.stop=function(){this.enabled=!1;this.Za&&(this.b.clearTimeout(this.Za),this.Za=null)};
g.G=function(){Yl.m.G.call(this);this.stop();delete this.b};
function Zl(a,b,c){if(ia(a))c&&(a=w(a,c));else if(a&&"function"==typeof a.handleEvent)a=w(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(b)?-1:n.setTimeout(a,b||0)}
;function $l(a){U.call(this);this.b=a||Ci();this.Da=am;this.Z=null;this.ga=!1;this.j=null;this.P=void 0;this.i=this.w=this.h=null;this.xb=!1}
x($l,U);$l.prototype.Kb=Bb.ba();var am=null;function bm(a,b){switch(a){case 1:return b?"disable":"enable";case 2:return b?"highlight":"unhighlight";case 4:return b?"activate":"deactivate";case 8:return b?"select":"unselect";case 16:return b?"check":"uncheck";case 32:return b?"focus":"blur";case 64:return b?"open":"close"}throw Error("Invalid component state");}
g=$l.prototype;g.getId=function(){return this.Z||(this.Z=":"+(this.Kb.b++).toString(36))};
function cm(a,b){if(a.h&&a.h.i){var c=a.h.i,d=a.Z;d in c&&delete c[d];Ua(a.h.i,b,a)}a.Z=b}
g.l=function(){return this.j};
function W(a){a.P||(a.P=new uk(a));return a.P}
function dm(a,b){if(a==b)throw Error("Unable to set parent component");var c;if(c=b&&a.h&&a.Z){c=a.h;var d=a.Z;c=c.i&&d?Va(c.i,d)||null:null}if(c&&a.h!=b)throw Error("Unable to set parent component");a.h=b;$l.m.dd.call(a,b)}
g.dd=function(a){if(this.h&&this.h!=a)throw Error("Method not supported");$l.m.dd.call(this,a)};
g.M=function(){this.j=this.b.createElement("DIV")};
g.hb=function(a){if(this.ga)throw Error("Component already rendered");this.j||this.M();a?a.insertBefore(this.j,null):this.b.b.body.appendChild(this.j);this.h&&!this.h.ga||this.da()};
function em(a,b){if(a.ga)throw Error("Component already rendered");if(b&&a.Dc(b)){a.xb=!0;var c=Ei(b);a.b&&a.b.b==c||(a.b=Ci(b));a.ja(b);a.da()}else throw Error("Invalid element to decorate");}
g.Dc=function(){return!0};
g.ja=function(a){this.j=a};
g.da=function(){this.ga=!0;fm(this,function(a){!a.ga&&a.l()&&a.da()})};
g.ka=function(){fm(this,function(a){a.ga&&a.ka()});
this.P&&xk(this.P);this.ga=!1};
g.G=function(){this.ga&&this.ka();this.P&&(this.P.dispose(),delete this.P);fm(this,function(a){a.dispose()});
!this.xb&&this.j&&Wi(this.j);this.h=this.j=this.i=this.w=null;$l.m.G.call(this)};
g.mb=function(){return this.j};
function fm(a,b){a.w&&D(a.w,b,void 0)}
g.removeChild=function(a,b){if(a){var c=v(a)?a:a.getId();a=this.i&&c?Va(this.i,c)||null:null;if(c&&a){var d=this.i;c in d&&delete d[c];Jc(this.w,a);b&&(a.ka(),a.j&&Wi(a.j));dm(a,null)}}if(!a)throw Error("Child is not in parent component");return a};function gm(a,b){this.j=a;this.f=b}
;function hm(a){U.call(this);this.f=[];im(this,a)}
x(hm,U);hm.prototype.b=null;hm.prototype.g=null;function im(a,b){b&&(D(b,function(a){jm(this,a,!1)},a),Nc(a.f,b))}
hm.prototype.clear=function(){Ic(this.f);this.b=null};
hm.prototype.G=function(){hm.m.G.call(this);delete this.f;this.b=null};
function jm(a,b,c){b&&("function"==typeof a.g?a.g(b,c):"function"==typeof b.Nd&&b.Nd(c))}
;function km(){return!1}
function lm(){return null}
;function mm(){return parseInt(B("DCLKSTAT",0),10)}
;var Ra=t("ytEventsEventsListeners")||{};r("ytEventsEventsListeners",Ra,void 0);var nm=t("ytEventsEventsCounter")||{count:0};r("ytEventsEventsCounter",nm,void 0);function om(a,b,c,d){d=void 0===d?!1:d;a.addEventListener&&("mouseenter"!=b||"onmouseenter"in document?"mouseleave"!=b||"onmouseenter"in document?"mousewheel"==b&&"MozBoxSizing"in document.documentElement.style&&(b="MozMousePixelScroll"):b="mouseout":b="mouseover");return Qa(function(e){return e[0]==a&&e[1]==b&&e[2]==c&&e[4]==!!d})}
function X(a,b,c,d){d=void 0===d?!1:d;if(!a||!a.addEventListener&&!a.attachEvent)return"";var e=om(a,b,c,d);if(e)return e;var e=++nm.count+"",f=!("mouseenter"!=b&&"mouseleave"!=b||!a.addEventListener||"onmouseenter"in document),h;h=f?function(d){d=new Ib(d);if(!tj(d.relatedTarget,function(b){return b==a},!0))return d.currentTarget=a,d.type=b,c.call(a,d)}:function(b){b=new Ib(b);
b.currentTarget=a;return c.call(a,b)};
h=od(h);a.addEventListener?("mouseenter"==b&&f?b="mouseover":"mouseleave"==b&&f?b="mouseout":"mousewheel"==b&&"MozBoxSizing"in document.documentElement.style&&(b="MozMousePixelScroll"),a.addEventListener(b,h,d)):a.attachEvent("on"+b,h);Ra[e]=[a,b,c,h,d];return e}
function pm(a,b,c){var d=a||document;X(d,"click",function(a){var e=tj(a.target,function(a){return a===d||c(a)},!0);
e&&e!==d&&!e.disabled&&(a.currentTarget=e,b.call(e,a))})}
function qm(a,b,c){pm(a,b,function(a){return F(a,c)})}
function rm(a,b,c){pm(a,b,function(a){return"button"===a.nodeName.toLowerCase()&&(!c||F(a,c))})}
function sm(a){if(document.createEvent){var b=document.createEvent("HTMLEvents");b.initEvent("click",!0,!0);a.dispatchEvent(b)}else b=document.createEventObject(),a.fireEvent("onclick",b)}
function tm(a){a=a||window.event;a=a.target||a.srcElement;3==a.nodeType&&(a=a.parentNode);return a}
function um(a){a&&("string"==typeof a&&(a=[a]),D(a,function(a){if(a in Ra){var b=Ra[a],d=b[0],e=b[1],f=b[3],b=b[4];d.removeEventListener?d.removeEventListener(e,f,b):d.detachEvent&&d.detachEvent("on"+e,f);delete Ra[a]}}))}
;var vm={"X-Goog-Visitor-Id":"SANDBOXED_VISITOR_ID","X-YouTube-Client-Name":"INNERTUBE_CONTEXT_CLIENT_NAME","X-YouTube-Client-Version":"INNERTUBE_CONTEXT_CLIENT_VERSION","X-Youtube-Identity-Token":"ID_TOKEN","X-YouTube-Page-CL":"PAGE_CL","X-YouTube-Page-Label":"PAGE_BUILD_LABEL","X-YouTube-Variants-Checksum":"VARIANTS_CHECKSUM"};
function wm(a,b){b=void 0===b?{}:b;var c=void 0;c=window.location.href;var d=gd(a)[1]||null,e=hd(gd(a)[3]||null);d&&e?(d=c,c=gd(a),d=gd(d),c=c[3]==d[3]&&c[1]==d[1]&&c[4]==d[4]):c=e?hd(gd(c)[3]||null)==e&&(Number(gd(c)[4]||null)||null)==(Number(gd(a)[4]||null)||null):!0;for(var f in vm){if((e=d=B(vm[f]))&&!(e=c)){var h=a,e=f,k=B("CORS_HEADER_WHITELIST")||{};e=(h=hd(gd(h)[3]||null))?(k=k[h])?E(k,e):!1:!0}e&&(b[f]=d)}return b}
function xm(a,b){var c=B("XSRF_FIELD_NAME",void 0),d;b.headers&&(d=b.headers["Content-Type"]);return!b.Mh&&(!hd(gd(a)[3]||null)||b.withCredentials||hd(gd(a)[3]||null)==document.location.hostname)&&"POST"==b.method&&(!d||"application/x-www-form-urlencoded"==d)&&!(b.kb&&b.kb[c])}
function ym(a,b){var c=b.format||"JSON";b.Nh&&(a=document.location.protocol+"//"+document.location.hostname+(document.location.port?":"+document.location.port:"")+a);var d=B("XSRF_FIELD_NAME",void 0),e=B("XSRF_TOKEN",void 0),f=b.Rd;f&&(f[d]&&delete f[d],a=ae(a,f||{}));var h=b.postBody||"",f=b.kb;xm(a,b)&&(f||(f={}),f[d]=e);f&&v(h)&&(d=$d(h),Za(d,f),h=b.Te&&"JSON"==b.Te?JSON.stringify(d):be(d));var k=!1,l,m=zm(a,function(a){if(!k){k=!0;l&&window.clearTimeout(l);var d;a:switch(a&&"status"in a?a.status:
-1){case 200:case 201:case 202:case 203:case 204:case 205:case 206:case 304:d=!0;break a;default:d=!1}var e=null;if(d||400<=a.status&&500>a.status)e=Am(c,a,b.Lh);if(d)a:if(204==a.status)d=!0;else{switch(c){case "XML":d=0==parseInt(e&&e.return_code,10);break a;case "RAW":d=!0;break a}d=!!e}var e=e||{},f=b.context||n;d?b.Tb&&b.Tb.call(f,a,e):b.onError&&b.onError.call(f,a,e);b.Rb&&b.Rb.call(f,a,e)}},b.method,h,b.headers,b.responseType,b.withCredentials);
b.Jd&&0<b.timeout&&(l=Zd(function(){k||(k=!0,m.abort(),window.clearTimeout(l),b.Jd.call(b.context||n,m))},b.timeout))}
function Am(a,b,c){var d=null;switch(a){case "JSON":a=b.responseText;b=b.getResponseHeader("Content-Type")||"";a&&0<=b.indexOf("json")&&(d=Aa(a));break;case "XML":if(b=(b=b.responseXML)?Bm(b):null)d={},D(b.getElementsByTagName("*"),function(a){d[a.tagName]=Cm(a)})}c&&Dm(d);
return d}
function Dm(a){if(ja(a))for(var b in a)if("html_content"==b||fb(b,"_html")){var c=b,d;ed("HTML that is escaped and sanitized server-side and passed through yt.net.ajax");d=yg(a[b],null);a[c]=d}else Dm(a[b])}
function Bm(a){return a?(a=("responseXML"in a?a.responseXML:a).getElementsByTagName("root"))&&0<a.length?a[0]:null:null}
function Cm(a){var b="";D(a.childNodes,function(a){b+=a.nodeValue});
return b}
function Em(a,b){b.method="POST";b.kb||(b.kb={});ym(a,b)}
function zm(a,b,c,d,e,f,h){function k(){4==(l&&"readyState"in l?l.readyState:0)&&b&&od(b)(l)}
c=void 0===c?"GET":c;d=void 0===d?"":d;var l=Ob();if(!l)return null;"onloadend"in l?l.addEventListener("loadend",k,!1):l.onreadystatechange=k;l.open(c,a,!0);f&&(l.responseType=f);h&&(l.withCredentials=!0);c="POST"==c;if(e=wm(a,e))for(var m in e)l.setRequestHeader(m,e[m]),"content-type"==m.toLowerCase()&&(c=!1);c&&l.setRequestHeader("Content-Type","application/x-www-form-urlencoded");l.send(d);return l}
;var Fm=['video/mp4; codecs="avc1.42001E, mp4a.40.2"','video/webm; codecs="vp8.0, vorbis"'],Gm=['audio/mp4; codecs="mp4a.40.2"'];function Hm(a,b){this.b=O(a);var c=O(this.b).innerHTML,c=c.replace(/^\s*(\x3c!--\s*)?/,""),c=c.replace(/(\s*--\x3e)?\s*$/,"");this.f=new Fl(c,b)}
function Im(a,b,c){a=Il(a.f,b,c);a=a.replace(/^[\s\xa0]+/,"");b=String(a.substr(0,3)).toLowerCase();(b=0==("<tr"<b?-1:"<tr"==b?0:1))&&(a="<table><tbody>"+a+"</tbody></table>");a=Si(Qh(a));b&&(a=Yi(Yi(a)));return a}
;var Jm=null;function Km(a){T(a,"click",Yc)}
function Lm(){Mm()}
function Mm(){Jm&&(Jm.Qb(),Jm=null)}
function Nm(a){a!=Jm&&Mm();Jm=a;a.Sb()}
;function Om(a,b){this.j=a;this.h=b;this.f=gl("input",null,a);var c=gl("form",null,a),d=Q("search-icon",a);if(!this.f||!c)throw Error("missing elements for Searchfield");d&&T(d,"click",w(this.b,this));T(c,"submit",w(this.g,this))}
Om.prototype.g=function(a){a.preventDefault();a.stopPropagation();this.b()};
Om.prototype.b=function(){var a=qk(this.f);this.h(a)};
Om.prototype.l=function(){return this.j};function Pm(a){Xc.call(this,"d",a);this.end=this.start=null;this.i=this.h=this.b=this.g=-1}
x(Pm,Xc);function Qm(a,b,c,d){a.start?(a.start.F=Math.min(a.start.F,b.F),a.start.J=Math.min(a.start.J,b.J),a.start.D=Math.min(a.start.D,b.D)):a.start=Rm(b);a.end?(a.end.F=Math.max(a.end.F,c.F),a.end.J=Math.max(a.end.J,c.J),a.end.D=Math.max(a.end.D,c.D)):a.end=Rm(c);d&&(a.end.F=Math.max(a.end.F,d.F),a.end.J=Math.max(a.end.J,d.J),a.end.D=Math.max(a.end.D,d.D))}
function Sm(a,b,c){a.g=0>a.g?b:Math.min(b,a.g);a.b=Math.max(a.b,c)}
function Tm(){U.call(this);this.f=0;this.b=[];this.h=[];this.K=[{D:0,F:0,J:0,Oa:0}];this.w=[0];this.u=[];this.i=null}
x(Tm,U);function Rm(a){return{F:a.F,J:a.J,D:a.D}}
function Um(a,b,c){return{F:a.F+(b.F-a.F)*c,J:a.J+(b.J-a.J)*c,D:a.D+(b.D-a.D)*c}}
function Vm(a,b){a.length>b&&Oc(a,b,a.length-b)}
function Wm(a,b,c){var d=b||0;null!=a.i&&a.i>=d&&(a.i=null);var e=a.w[d],f=Xm(a,e in a.K?a.K[e].F:0),h=a.K[a.K.length-1];b=new Pm(a);c&&Sm(b,d,a.b.length);for(c=d;c<a.b.length;++c){var d=a.K[e],k=a.b[c],l=k.getDuration(),k={F:d.F+l,J:d.J+l,D:d.D+k.Ka(a.f),Oa:c+1},d=Ym(a,c,d,k,e,f,b),e=d.Ze,f=d.ng,k=d.nf;Zm(a,++e,k,b);a.w[k.Oa]=e}d=Ym(a,a.b.length,a.K[e],null,e,f,b);e=d.Ze;f=e+1;a.K.length>f&&Qm(b,a.K[e],h);Vm(a.K,f);Vm(a.w,a.b.length+1);Vm(a.u,a.h.length);b.b=Math.min(b.b,a.b.length);for(e=b.g;e<
b.b;++e)a.b[e].Tc(e);b.start&&a.dispatchEvent(b)}
function Ym(a,b,c,d,e,f,h){for(var k=a.h[f],l=0,m=0;k&&(null==d||k.b()<d.F);){var q=k.b(),A=k.getDuration(),C=!1;q!=c.F?(q={F:q,J:c.J+(q-c.F)+l,D:c.D+(d?(d.D-c.D)*(q-c.F)/(d.F-c.F):(q-c.F)*a.f)+m,Oa:b},C|=Zm(a,++e,q,h)):q=c;a.u[f]=e;k=Math.max(k.Bc(),A*a.f);q={F:q.F,J:q.J+A,D:q.D+k,Oa:b};if(C|=Zm(a,++e,q,h))C=h,q=f,0>C.h?(C.h=q,C.i=q+1):(C.h=Math.min(q,C.h),C.i=Math.max(C.i,q+1));l+=A;m+=k;f++;k=a.h[f]}d&&(d.J+=l,d.D+=m);return{Ze:e,ng:f,nf:d}}
function Zm(a,b,c,d){var e=b in a.K?a.K[b]:null,f=a.K[b-1];a.K[b]=c;var h=!(null==e?null==c:null!=c&&e.F==c.F&&e.J==c.J&&e.D==c.D);h&&(f.Oa==c.Oa?Sm(d,f.Oa,f.Oa+1):Sm(d,f.Oa,c.Oa),b+1 in a.K&&(e=a.K[b+1]),Qm(d,f,c,e));return h}
function $m(a,b){if(null==a.i||a.i>b)a.i=b}
function an(a,b){D(a.b,b,void 0)}
g=Tm.prototype;g.update=function(){Wm(this,this.i,!0)};
g.ke=function(a){return{start:this.K[this.w[a]].D,end:this.K[this.w[a+1]].D}};
function bn(a,b){D(a.h,b,void 0)}
function Xm(a,b){var c=cn(a,b);return 0>c?-c-1:c}
function cn(a,b){return Qc(a.h,function(a){return Sc(b,a.b())})}
g.clear=function(){this.b=[];this.h=[];Wm(this,0,!0)};
g.Ud=function(a){this.f!=a&&(this.f=a,Wm(this))};
function dn(a){return Math.max(a.f,.01)}
g.getDuration=function(){return this.K[this.K.length-1].F};
g.Ka=function(){return this.K[this.K.length-1].D};
g.Bc=function(){var a=0;an(this,function(b){a+=b.Bc()});
bn(this,function(b){a+=b.Bc()});
return a};
function en(a,b){var c=Qc(a.K,b);return 0>c?-c-2:c}
function fn(a,b){return en(a,function(a){return Sc(b,a.F)})}
function gn(a,b){return en(a,function(a){return Sc(b,a.J)})}
function hn(a,b){return en(a,function(a){return Sc(b,a.D)})}
function jn(a,b){var c=fn(a,b),d,e;0<=c&&c+1<a.K.length?(d=a.K[c],c=a.K[c+1],e=c.F-d.F,e=0<e?(b-d.F)/e:0):(e=dn(a),d=0>c?a.K[0]:a.K[a.K.length-1],c={F:d.F+1,J:d.J+1,D:d.D+e},e=b-d.F);return Um(d,c,e)}
function kn(a,b){var c=gn(a,b),d,e;0<=c&&c+1<a.K.length?(d=a.K[c],c=a.K[c+1],e=c.J-d.J,e=0<e?(b-d.J)/e:0):(e=dn(a),d=0>c?a.K[0]:a.K[a.K.length-1],c={F:d.F+1,J:d.J+1,D:d.D+e},e=b-d.J);return Um(d,c,e)}
function ln(a,b){var c=gn(a,b)+1;return c in a.K?Rm(a.K[c]):null}
function mn(a,b,c,d){var e=gn(a,b);for((0>e||a.K[e].J<b)&&++e;e<a.K.length&&!c.call(d,Rm(a.K[e]),e);++e);}
g.Jb=function(a){var b=hn(this,a),c;if(0<=b&&b+1<this.K.length){c=this.K[b];var b=this.K[b+1],d=b.D-c.D;a=0<d?(a-c.D)/d:0}else d=dn(this),c=0>b?this.K[0]:this.K[this.K.length-1],b={F:c.F+1/d,J:c.J+1/d,D:c.D+1},a-=c.D;return Um(c,b,a).F};
g.ea=function(a){return jn(this,a).D};function nn(a,b){var c;a:{for(c=b.target;c;){if(1==c.nodeType){var d=Dk(c,"overflowY");if("auto"==d||"scroll"==d)break a}c=c.parentNode}c=null}if(!c||!ej(a,c)||c.scrollHeight==c.clientHeight||0<b.deltaY&&1>=Math.abs(c.scrollTop-(c.scrollHeight-c.clientHeight))||0>b.deltaY&&0==c.scrollTop)b.preventDefault(),b.stopPropagation()}
;function on(a,b,c){Ub.call(this);this.b=a;this.g=b||0;this.f=c;this.Bb=w(this.wf,this)}
x(on,Ub);g=on.prototype;g.kc=0;g.G=function(){on.m.G.call(this);this.stop();delete this.b;delete this.f};
g.start=function(a){this.stop();this.kc=Zl(this.Bb,p(a)?a:this.g)};
g.stop=function(){this.isActive()&&n.clearTimeout(this.kc);this.kc=0};
g.isActive=function(){return 0!=this.kc};
g.wf=function(){this.kc=0;this.b&&this.b.call(this.f)};function pn(a,b,c){U.call(this);this.target=a;this.handle=b||a;this.b=c||new Th(NaN,NaN,NaN,NaN);this.u=Ei(a);this.h=new uk(this);Vb(this,this.h);this.deltaY=this.deltaX=this.aa=this.Z=this.screenY=this.screenX=this.clientY=this.clientX=0;this.w=!1;this.C=0;this.A=!1;T(this.handle,["touchstart","mousedown"],this.gb,!1,this)}
x(pn,U);var qn=n.document&&n.document.documentElement&&!!n.document.documentElement.setCapture&&!!n.document.releaseCapture;function rn(a,b){a.b=b||new Th(NaN,NaN,NaN,NaN)}
g=pn.prototype;g.G=function(){pn.m.G.call(this);Fj(this.handle,["touchstart","mousedown"],this.gb,!1,this);xk(this.h);qn&&this.u.releaseCapture();this.handle=this.target=null};
function sn(a){p(a.W)||(a.W=Vk(a.target));return a.W}
g.gb=function(a){var b="mousedown"==a.type;if(this.w||b&&!Ph(a))this.dispatchEvent("earlycancel");else{if(0==this.C)if(this.dispatchEvent(new tn("start",this,a.clientX,a.clientY)))this.w=!0,b&&a.preventDefault();else return;else b&&a.preventDefault();var b=this.u,c=b.documentElement,d=!qn;this.h.H(b,["touchmove","mousemove"],this.Jf,d);this.h.H(b,["touchend","mouseup"],this.Pb,d);qn?(c.setCapture(!1),this.h.H(c,"losecapture",this.Pb)):this.h.H(Ni(b),"blur",this.Pb);this.B&&this.h.H(this.B,"scroll",
this.Re,d);this.clientX=this.Z=a.clientX;this.clientY=this.aa=a.clientY;this.screenX=a.screenX;this.screenY=a.screenY;this.A?(a=this.target,b=a.offsetLeft,c=a.offsetParent,c||"fixed"!=Ek(a)||(c=Ei(a).documentElement),c?(sf?(d=dl(c),b+=d.left):Cf(8)&&!Cf(9)&&(d=dl(c),b-=d.left),a=Vk(c)?c.clientWidth-(b+a.offsetWidth):b):a=b):a=this.target.offsetLeft;this.deltaX=a;this.deltaY=this.target.offsetTop;this.T=Li(Ci(this.u).b)}};
g.Pb=function(a,b){xk(this.h);qn&&this.u.releaseCapture();this.w?(this.w=!1,this.dispatchEvent(new tn("end",this,a.clientX,a.clientY,0,un(this,this.deltaX),vn(this,this.deltaY),b||"touchcancel"==a.type))):this.dispatchEvent("earlycancel")};
g.Jf=function(a){var b=(this.A&&sn(this)?-1:1)*(a.clientX-this.clientX),c=a.clientY-this.clientY;this.clientX=a.clientX;this.clientY=a.clientY;this.screenX=a.screenX;this.screenY=a.screenY;if(!this.w){var d=this.Z-this.clientX,e=this.aa-this.clientY;if(d*d+e*e>this.C)if(this.dispatchEvent(new tn("start",this,a.clientX,a.clientY)))this.w=!0;else{this.L||this.Pb(a);return}}c=wn(this,b,c);b=c.b;c=c.f;this.w&&this.dispatchEvent(new tn("beforedrag",this,a.clientX,a.clientY,0,b,c))&&(xn(this,a,b,c),a.preventDefault())};
function wn(a,b,c){var d=Li(Ci(a.u).b);b+=d.b-a.T.b;c+=d.f-a.T.f;a.T=d;a.deltaX+=b;a.deltaY+=c;return new I(un(a,a.deltaX),vn(a,a.deltaY))}
g.Re=function(a){var b=wn(this,0,0);a.clientX=this.clientX;a.clientY=this.clientY;xn(this,a,b.b,b.f)};
function xn(a,b,c,d){a.wc(c,d);a.dispatchEvent(new tn("drag",a,b.clientX,b.clientY,0,c,d))}
function un(a,b){var c=a.b,d=isNaN(c.left)?null:c.left,c=isNaN(c.width)?0:c.width;return Math.min(null!=d?d+c:Infinity,Math.max(null!=d?d:-Infinity,b))}
function vn(a,b){var c=a.b,d=isNaN(c.top)?null:c.top,c=isNaN(c.height)?0:c.height;return Math.min(null!=d?d+c:Infinity,Math.max(null!=d?d:-Infinity,b))}
g.wc=function(a,b){this.A&&sn(this)?this.target.style.right=a+"px":this.target.style.left=a+"px";this.target.style.top=b+"px"};
function tn(a,b,c,d,e,f,h,k){Xc.call(this,a);this.clientX=c;this.clientY=d;this.left=p(f)?f:b.deltaX;this.top=p(h)?h:b.deltaY;this.b=b;this.g=!!k}
x(tn,Xc);function yn(a,b,c,d,e,f,h){var k,l;if(k=c.offsetParent){var m="HTML"==k.tagName||"BODY"==k.tagName;m&&"static"==Ek(k)||(l=Lk(k),m||(m=(m=Vk(k))&&sf?-k.scrollLeft:!m||rf&&L("8")||"visible"==Dk(k,"overflowX")?k.scrollLeft:k.scrollWidth-k.clientWidth-k.scrollLeft,l=nf(l,new I(m,k.scrollTop))))}k=l||new I;l=Tk(a);if(m=Kk(a)){var q=new Th(m.left,m.top,m.right-m.left,m.bottom-m.top),m=Math.max(l.left,q.left),A=Math.min(l.left+l.width,q.left+q.width);if(m<=A){var C=Math.max(l.top,q.top),q=Math.min(l.top+
l.height,q.top+q.height);C<=q&&(l.left=m,l.top=C,l.width=A-m,l.height=q-C)}}m=Ci(a);C=Ci(c);if(m.b!=C.b){A=m.b.body;var C=uj(C),q=new I(0,0),M=Ni(Ei(A));if(bb(M,"parent")){var R=A;do{var ec=M==C?Lk(R):Ok(R);q.b+=ec.b;q.f+=ec.f}while(M&&M!=C&&M!=M.parent&&(R=M.frameElement)&&(M=M.parent))}A=nf(q,Lk(A));!J||Cf(9)||Ki(m.b)||(A=nf(A,Li(m.b)));l.left+=A.b;l.top+=A.f}a=zn(a,b);b=l.left;a&4?b+=l.width:a&2&&(b+=l.width/2);b=new I(b,l.top+(a&1?l.height:0));b=nf(b,k);e&&(b.b+=(a&4?-1:1)*e.b,b.f+=(a&1?-1:1)*
e.f);var K;h&&(K=Kk(c))&&(K.top-=k.f,K.right-=k.b,K.bottom-=k.f,K.left-=k.b);e=K;K=b.clone();b=zn(c,d);d=Rk(c);a=d.clone();K=K.clone();a=a.clone();k=0;if(f||0!=b)b&4?K.b-=a.width+(f?f.right:0):b&2?K.b-=a.width/2:f&&(K.b+=f.left),b&1?K.f-=a.height+(f?f.bottom:0):f&&(K.f+=f.top);h&&(e?(f=K,b=a,k=0,65==(h&65)&&(f.b<e.left||f.b>=e.right)&&(h&=-2),132==(h&132)&&(f.f<e.top||f.f>=e.bottom)&&(h&=-5),f.b<e.left&&h&1&&(f.b=e.left,k|=1),h&16&&(l=f.b,f.b<e.left&&(f.b=e.left,k|=4),f.b+b.width>e.right&&(b.width=
Math.min(e.right-f.b,l+b.width-e.left),b.width=Math.max(b.width,0),k|=4)),f.b+b.width>e.right&&h&1&&(f.b=Math.max(e.right-b.width,e.left),k|=1),h&2&&(k|=(f.b<e.left?16:0)|(f.b+b.width>e.right?32:0)),f.f<e.top&&h&4&&(f.f=e.top,k|=2),h&32&&(l=f.f,f.f<e.top&&(f.f=e.top,k|=8),f.f+b.height>e.bottom&&(b.height=Math.min(e.bottom-f.f,l+b.height-e.top),b.height=Math.max(b.height,0),k|=8)),f.f+b.height>e.bottom&&h&4&&(f.f=Math.max(e.bottom-b.height,e.top),k|=2),h&8&&(k|=(f.f<e.top?64:0)|(f.f+b.height>e.bottom?
128:0)),h=k):h=256,k=h);f=new Th(0,0,0,0);f.left=K.b;f.top=K.f;f.width=a.width;f.height=a.height;h=k;h&496||(Fk(c,new I(f.left,f.top)),a=new Ha(f.width,f.height),d==a||d&&a&&d.width==a.width&&d.height==a.height||(f=a,e=Ki(Ci(Ei(c)).b),!J||L("10")||e&&L("8")?(c=c.style,sf?c.MozBoxSizing="border-box":tf?c.WebkitBoxSizing="border-box":c.boxSizing="border-box",c.width=Math.max(f.width,0)+"px",c.height=Math.max(f.height,0)+"px"):(d=c.style,e?(e=$k(c,"padding"),c=dl(c),d.pixelWidth=f.width-c.left-e.left-
e.right-c.right,d.pixelHeight=f.height-c.top-e.top-e.bottom-c.bottom):(d.pixelWidth=f.width,d.pixelHeight=f.height))));return h}
function zn(a,b){return(b&8&&Vk(a)?b^4:b)&-9}
;function An(){}
var Bn;ea(An);var Cn={button:"pressed",checkbox:"checked",menuitem:"selected",menuitemcheckbox:"checked",menuitemradio:"checked",radio:"checked",tab:"selected",treeitem:"selected"};g=An.prototype;g.M=function(a){return a.b.M("DIV",Dn(this,a).join(" "),a.ab)};
function En(a,b,c){if(a=a.l?a.l():a){var d=[b];J&&!L("7")&&(d=Fn(yd(a),b),d.push(b));(c?zd:Ad)(a,d)}}
g.pe=function(){return!0};
g.qe=function(a,b){b.id&&cm(a,b.id);b&&b.firstChild?a.Yb(b.firstChild.nextSibling?Mc(b.childNodes):b.firstChild):a.Yb(null);var c=0,d=this.la(),e=this.la(),f=!1,h=!1,k=!1,l=Mc(yd(b));D(l,function(a){f||a!=d?h||a!=e?c|=Gn(this,a):h=!0:(f=!0,e==d&&(h=!0));1==Gn(this,a)&&lj(b)&&oj(b,!1)},this);
a.ra=c;f||(l.push(d),e==d&&(h=!0));h||l.push(e);var m=a.sd;m&&l.push.apply(l,m);if(J&&!L("7")){var q=Fn(l);0<q.length&&(l.push.apply(l,q),k=!0)}if(!f||!h||m||k)b.className=l.join(" ");return b};
function Hn(a,b){var c;if(a.Ma&32&&(c=a.l())){if(!b&&a.ra&32){try{c.blur()}catch(d){}a.ra&32&&a.ye()}lj(c)!=b&&oj(c,b)}}
function In(a,b,c){Bn||(Bn={1:"disabled",8:"selected",16:"checked",64:"expanded"});b=Bn[b];var d=a.getAttribute("role")||null;d&&(d=Cn[d]||b,b="checked"==b||"selected"==b?d:b);b&&mk(a,b,c)}
g.re=function(a,b){if(a&&(Ui(a),b))if(v(b))fj(a,b);else{var c=function(b){if(b){var c=Ei(a);a.appendChild(v(b)?c.createTextNode(b):b)}};
u(b)?D(b,c):!ga(b)||"nodeType"in b?c(b):D(Mc(b),c)}};
g.la=function(){return"goog-control"};
function Dn(a,b){var c=a.la(),d=[c],e=a.la();e!=c&&d.push(e);c=b.ra;for(e=[];c;){var f=c&-c;e.push(Jn(a,f));c&=~f}d.push.apply(d,e);(c=b.sd)&&d.push.apply(d,c);J&&!L("7")&&d.push.apply(d,Fn(d));return d}
function Fn(a,b){var c=[];b&&(a=Lc(a,[b]));D([],function(d){!Ec(d,pa(E,a))||b&&!E(d,b)||c.push(d.join("_"))});
return c}
function Jn(a,b){a.b||Kn(a);return a.b[b]}
function Gn(a,b){if(!a.f){a.b||Kn(a);var c=a.b,d={},e;for(e in c)d[c[e]]=e;a.f=d}c=parseInt(a.f[b],10);return isNaN(c)?0:c}
function Kn(a){var b=a.la();b.replace(/\xa0|\s/g," ");a.b={1:b+"-disabled",2:b+"-hover",4:b+"-active",8:b+"-selected",16:b+"-checked",32:b+"-focused",64:b+"-open"}}
;function Ln(){U.call(this)}
x(Ln,U);g=Ln.prototype;g.Gb=0;g.Ta=0;g.Ia=100;g.Fa=0;g.Ua=1;g.Ba=!1;g.Db=!1;function Mn(a,b){b=Nn(a,b);a.Gb!=b&&(a.Gb=b+a.Fa>a.Ia?a.Ia-a.Fa:b<a.Ta?a.Ta:b,a.Ba||a.Db||a.dispatchEvent("change"))}
function On(a){return Nn(a,a.Gb)}
function Pn(a,b){b=Nn(a,b);a.Fa!=b&&(a.Fa=0>b?0:a.Gb+b>a.Ia?a.Ia-a.Gb:b,a.Ba||a.Db||a.dispatchEvent("change"))}
function Qn(a){var b=a.Fa;return null==a.Ua?b:Math.round(b/a.Ua)*a.Ua}
function Rn(a,b){if(a.Ta!=b){var c=a.Ba;a.Ba=!0;a.Ta=b;b+a.Fa>a.Ia&&(a.Fa=a.Ia-a.Ta);b>a.Gb&&Mn(a,b);b>a.Ia&&(a.Fa=0,Sn(a,b),Mn(a,b));a.Ba=c;a.Ba||a.Db||a.dispatchEvent("change")}}
function Sn(a,b){b=Nn(a,b);if(a.Ia!=b){var c=a.Ba;a.Ba=!0;a.Ia=b;b<a.Gb+a.Fa&&Mn(a,b-a.Fa);b<a.Ta&&(a.Fa=0,Rn(a,b),Mn(a,a.Ia));b<a.Ta+a.Fa&&(a.Fa=a.Ia-a.Ta);a.Ba=c;a.Ba||a.Db||a.dispatchEvent("change")}}
function Nn(a,b){return null==a.Ua?b:a.Ta+Math.round((b-a.Ta)/a.Ua)*a.Ua}
;var Tn={},Un=0;function Vn(a){a||(a={apiaryHost:qc("APIARY_HOST"),Jh:qc("APIARY_HOST_FIRSTPARTY"),gapiHintOverride:!!B("GAPI_HINT_OVERRIDE",void 0),gapiHintParams:qc("GAPI_HINT_PARAMS"),innertubeApiKey:qc("INNERTUBE_API_KEY"),innertubeApiVersion:qc("INNERTUBE_API_VERSION"),Nf:B("INNERTUBE_CONTEXT_CLIENT_NAME","WEB"),innertubeContextClientVersion:qc("INNERTUBE_CONTEXT_CLIENT_VERSION"),Pf:qc("INNERTUBE_CONTEXT_HL"),Of:qc("INNERTUBE_CONTEXT_GL"),xhrApiaryHost:qc("XHR_APIARY_HOST"),Qf:qc("INNERTUBE_HOST_OVERRIDE")});
this.b=a}
function rl(a,b,c){var d={};B("VISITOR_DATA")||nd(Error("Missing VISITOR_DATA when sending innertube request."));var e={headers:{"Content-Type":"application/json","X-Goog-Visitor-Id":B("VISITOR_DATA","")},kb:c,Te:"JSON",Jd:d.Jd,Tb:function(a,b){d.Tb&&d.Tb(b)},
onError:function(a,b){if(d.onError)d.onError(b)},
timeout:d.timeout,withCredentials:!0},f=Je();f&&(e.headers.Authorization=f,e.headers["X-Goog-AuthUser"]=B("SESSION_INDEX",0));f=a.b.xhrApiaryHost;f.startsWith("http")||(f="//"+f);pd("youtubei_for_web")&&(f="");var h=a.b.Qf;h&&(f=h);Em(""+f+td(a.b.innertubeApiVersion,b,c)+"?alt=json&key="+a.b.innertubeApiKey,e)}
;var Wn={},Xn=0;function Yn(a,b){a&&(B("USE_NET_AJAX_FOR_PING_TRANSPORT",!1)?zm(a,b):Zn(a,b))}
function Zn(a,b){var c=new Image,d=""+Xn++;Wn[d]=c;c.onload=c.onerror=function(){b&&Wn[d]&&b();delete Wn[d]};
c.src=a}
;function $n(a,b){(a=O(a))&&a.style&&(V(a,b),Bd(a,"hid",!b))}
function ao(a){return(a=O(a))?"none"!=a.style.display&&!F(a,"hid"):!1}
function bo(a){D(arguments,function(a){!ga(a)||a instanceof Element?$n(a,!0):D(a,function(a){bo(a)})})}
function co(a){D(arguments,function(a){!ga(a)||a instanceof Element?$n(a,!1):D(a,function(a){co(a)})})}
;var eo={},fo="ontouchstart"in document;function go(a,b,c){var d;switch(a){case "mouseover":case "mouseout":d=3;break;case "mouseenter":case "mouseleave":d=9}return tj(c,function(a){return F(a,b)},!0,d)}
function ho(a){var b="mouseover"==a.type&&"mouseenter"in eo||"mouseout"==a.type&&"mouseleave"in eo,c=a.type in eo||b;if("HTML"!=a.target.tagName&&c){if(b){var b="mouseover"==a.type?"mouseenter":"mouseleave",c=eo[b],d;for(d in c.f){var e=go(b,d,a.target);e&&!tj(a.relatedTarget,function(a){return a==e},!0)&&c.Eb(d,e,b,a)}}if(b=eo[a.type])for(d in b.f)(e=go(a.type,d,a.target))&&b.Eb(d,e,a.type,a)}}
X(document,"blur",ho,!0);X(document,"change",ho,!0);X(document,"click",ho);X(document,"focus",ho,!0);X(document,"mouseover",ho);X(document,"mouseout",ho);X(document,"mousedown",ho);X(document,"keydown",ho);X(document,"keyup",ho);X(document,"keypress",ho);X(document,"cut",ho);X(document,"paste",ho);fo&&(X(document,"touchstart",ho),X(document,"touchend",ho),X(document,"touchcancel",ho));function io(){if(null==t("_lact",window)){var a=parseInt(B("LACT"),10),a=isFinite(a)?qa()-Math.max(a,0):-1;r("_lact",a,window);-1==a&&jo();X(document,"keydown",jo);X(document,"keyup",jo);X(document,"mousedown",jo);X(document,"mouseup",jo);Uj("page-mouse",jo);Uj("page-scroll",jo);Uj("page-resize",jo)}}
function jo(){null==t("_lact",window)&&(io(),t("_lact",window));var a=qa();r("_lact",a,window);Tj("USER_ACTIVE")}
function ko(){var a=t("_lact",window);return null==a?-1:Math.max(qa()-a,0)}
;function lo(a){Tm.call(this);this.g=a}
x(lo,Tm);function mo(a){for(var b=0;b<a.b.length;b++)a.b[b].Tc(b)}
g=lo.prototype;g.Ka=function(){var a=this.b.length;return 0==a?0:this.ea(this.b[a-1].N().Pa())};
g.Jb=function(a){var b=this.g.getDuration(),c=this.g.Ka();return a>c?b+3/dn(this)*(a-c):this.g.Jb(a)};
g.ea=function(a){var b=this.g.getDuration(),c=this.g.Ka();return a>b?c+(a-b)/(3/dn(this)):this.g.ea(a)};
g.ke=function(a){var b={};b.start=this.ea(this.b[a].N().va());b.end=this.ea(this.b[a].N().Pa());return b};
g.Ud=function(a){this.f!=a&&(this.f=a,this.update(),mo(this))};function no(a,b,c,d,e,f,h,k,l){function m(a,c){a in b&&(q[c]=b[a])}
var q={};b=b||{};m("query","q");m("keyword","kw");m("reserved_keyword","rkw");m("title","t");m("artist","ar");m("album","al");m("genre","g");m("instrument","it");m("mood","mo");m("favorites","fav");m("monetized","ads");m("featured","ft");m("downloadable","dl");m("min_length","minl");m("max_length","maxl");m("section","s");m("category","cat");m("audio_revshare","arev");m("min_license_type","minlt");m("max_license_type","maxlt");m("continuation_token","ct");q.mr=c?c:20;q.si=d||0;q.qid=a;q.sh=!!e;a=
{format:"JSON",method:"GET",context:l,Rd:q};f&&(a.Tb=f);h&&(a.Rb=h);k&&(a.onError=k);ym("/audioswap_ajax?action_get_tracks=1",a)}
function oo(a){var b=1E3*a.len;return{type:"audio",id:a.streamid,fp_ref_id:a.fp_ref_id,vid:a.vid||null,asset_id:a.asset_id||null,isrc:a.isrc||null,length_ms:b,start_ms:0,end_ms:b,title:rb(a.title),flvurl:a.flvurl,album_art_url:a.album_art_url||null,artist:rb(a.artist||""),album:rb(a.album||""),genre:rb(a.display_genre||""),label:rb(a.label||""),category:rb(a.display_category||""),monetized:!!a.monetized,mood:rb(a.display_mood||""),popularity:a.popularity_percentile||0,genre_value:a.genre||"",mood_value:a.mood||
"",category_value:a.category||"",license_type:a.license_type||0,favorite:!!a.favorite,downloaded:!!a.downloaded,revshare:!!a.revshare}}
function po(a,b,c,d,e){this.B=a;this.w=c||null;this.f={};this.u=b;this.P=d||50;this.O=!!e;this.g=!1;this.h=-1;this.L=!1;this.b=[]}
function qo(a){a.L=!0;a.h++;no(a.h,a.f,a.P,a.b.length,a.O,a.C,a.A,a.i,a)}
po.prototype.C=function(a,b){if(!b)this.i(0,b);else if(b.qid==this.h)if("tracks"in b){var c=b.tracks;this.b=Lc(c,this.b);this.B(c,this.b);this.g=!!b.has_more;b.continuation_token&&(this.f.continuation_token=b.continuation_token)}else this.i(0,b)};
po.prototype.A=function(a,b){b&&b.qid==this.h&&(this.L=!1)};
po.prototype.i=function(a,b){if(this.w){var c=!1;b&&(c=Va(b,"rate_limited",!1));this.w(c)}};function ro(a,b,c){this.b=O(a);this.media=b;this.C=c;this.B=[];this.w=!1}
ro.prototype.dispose=function(){D(this.B,um);this.G()};
ro.prototype.G=function(){};
function so(a,b,c,d){a.C&&!a.w&&a.C(a.media,b,c,d)}
function Y(a,b,c,d){b=X(b,c,w(d,a));a.B.push(b)}
ro.prototype.l=function(a,b){return Q(a,b||this.b)};function to(a,b){$l.call(this);var c=b||{};this.Y=a;this.sb=[];this.B=new uk(this);this.g=c.ig||10;this.cg=c.ag||5;this.Cd=c.Vf||10;this.Tf=null!=c.He?c.He:!0;this.Yf=null!=c.Xf?c.Xf:!0;this.Zf=null!=c.Wf?c.Wf:!0;this.Uf=null!=c.Sf?c.Sf:!0;this.Xg=null!=c.We?c.We:4;this.Zc=c.Wg||uo;this.Ed=c.Oh||!1}
x(to,$l);var uo=[1,2,3,5,10,15,30,60,120,180,300,600,900,1800,3600,7200,10800,14400,18E3];g=to.prototype;g.M=function(){this.ja(this.b.M("DIV","timeline-ruler"))};
g.ja=function(a){to.m.ja.call(this,a);a=this.Y;vo(this,Rm(this.Y.K[0]),Rm(a.K[a.K.length-1]))};
g.G=function(){Ui(this.l());to.m.G.call(this)};
g.da=function(){to.m.da.call(this);this.B.H(this.Y,"d",this.Lg)};
g.ka=function(){to.m.ka.call(this);xk(this.B)};
g.Lg=function(a){a.start&&a.end&&vo(this,a.start,a.end)};
function wo(a,b,c){if(c<a.g)return-1;if(a.Zc.length){var d=b*a.g*a.Cd/c/1E3;b=Qc(a.Zc,function(a){return d<=a?0:1});
return 0<=b?1E3*a.Zc[b]/a.Cd:-1}a=c/a.g;a=Math.pow(2,Math.floor(Math.log(a)/Math.log(2)));return b/a}
function xo(a,b,c,d,e){e=Oi("DIV",e);var f=Oi("DIV","base");e.appendChild(f);a=a.Y.ea(b);e.style.left=100*(a-c)/d+"%";return e}
function yo(a,b,c,d){var e=Oi("DIV","rulabel");fj(e,Ge(b,b%1E3?1:0));a=a.Y.ea(b);e.style.left=100*(a-c)/d+"%";return e}
function vo(a,b,c){var d=a.j;a.f||(a.f=Oi("DIV","hline"),Ti(d,a.f));a.f.style.left="0px";Qk(a.f,a.Y.Ka());a.A||(a.A=xo(a,0,0,1,"mtick"),Ti(d,a.A),a.Ed&&Ti(d,xo(a,0,0,1,"stick")));a.u||(a.u=yo(a,0,0,1),Ti(d,a.u));var e=b;(b=ln(a.Y,e.J))&&mn(a.Y,b.J,function(a,b){if(a.J>c.J)return!0;var f=wo(this,a.J-e.J,a.D-e.D),h=b-1,k=this.sb[h];if(k&&k.Zg==f&&k.start.F==e.F&&k.end.F==a.F&&k.start.J==e.J&&k.end.J==a.J)k.element&&(f=a.D-e.D,k.element.style.left=e.D+"px",Qk(k.element,f));else{k&&k.element&&Wi(k.element);
k=null;if(e.F!=a.F&&a.D>e.D){var A=this.Zf,C=this.Uf;b<this.Y.K.length-1&&(A=this.Yf,C=this.Tf);var k=e,M=Oi("DIV","section"),R=a.D-k.D+1;M.style.left=k.D+"px";Qk(M,R);if(!(k.F>a.F)){if(0<R&&0<f){var ec,K;this.Zc.length?(ec=Math.floor((k.F+f)/f),K=ec*f):(ec=1,K=k.F+f);for(var hs=a.F;K<hs;K+=f){0==ec%this.cg?(Ti(M,xo(this,K,k.D,R,"mtick")),this.Ed&&Ti(M,xo(this,K,k.D,R,"stick"))):Ti(M,xo(this,K,k.D,R,"stick"));if(0==ec%this.Cd){var si=f*this.Xg;(!si||K-k.F>=si&&a.F-K>=si)&&Ti(M,yo(this,K,k.D,R))}ec++}}A&&
(Ti(M,xo(this,a.F,k.D,R,"mtick")),this.Ed&&Ti(M,xo(this,a.F,k.D,R,"stick")));C&&Ti(M,yo(this,a.F,k.D,R))}k=M;Ti(d,k)}this.sb[h]={element:k,start:e,end:a,Zg:f}}e=a},a);
b=a.Y.K.length-1;if(a.sb.length>b){for(var f=b;f<a.sb.length;f++)a.sb[f].element&&Wi(a.sb[f].element);Oc(a.sb,b,a.sb.length-b)}}
;function zo(){U.call(this);this.i=[];this.Da=[];this.P=[];this.O=this.T=this.R=!1}
x(zo,U);function Ao(a,b){a.Da.push(b);b.T=!0;a.R=!0}
g=zo.prototype;g.init=function(){if(!this.O){for(var a,b=0;a=this.i[b];b++)Bo(this,a);this.O=!0}};
function Bo(a,b){a.R&&(T(b.element,"mousedown",b.w,!1,b),a.Z&&G(b.element,a.Z));a.T&&a.W&&G(b.element,a.W)}
function Co(a,b){a.R&&(Fj(b.element,"mousedown",b.w,!1,b),a.Z&&H(b.element,a.Z));a.T&&a.W&&H(b.element,a.W);b.dispose()}
g.od=function(a,b){var c=Lk(a),d=al(a);c.b-=2*(d.left||0);c.f-=2*(d.top||0);b.style.position="absolute";b.style.left=c.b+"px";b.style.top=c.f+"px";return new pn(b)};
g.oe=function(a){var b=a.g?null:this.u;if(b&&b.g){var c=a.clientX;a=a.clientY;var d=Li(Ci(this.A).b),e=c+d.b,d=a+d.f,f;this.B&&(f=this.B(b.f,b.b,e,d));this.dispatchEvent(new Do("drag",0,this.b,0,b.f,0,c,a));b.g.dispatchEvent(new Do("drop",0,this.b,0,b.f,0,c,a,0,0,f))}this.dispatchEvent(new Do("dragend",0,this.b,0,b?b.f:void 0));Fj(this.g,"drag",this.Le,!1,this);Fj(this.g,"end",this.oe,!1,this);Fj(Ei(this.b.b).body,"selectstart",this.bf);for(b=0;c=this.P[b];b++)Fj(c.j,"scroll",this.fe,!1,this),c.b=
[];this.g.dispose();Wi(this.A);delete this.b;delete this.A;delete this.g;delete this.C;delete this.u};
g.Le=function(a){var b,c=Li(Ci(this.A).b);b=new I(a.clientX+c.b,a.clientY+c.f);var c=b.b,d=b.f,e=this.u;this.dispatchEvent(new Do("drag",0,this.b,0,e?e.f:void 0,0,a.clientX,a.clientY));var f;if(e){this.B&&e.g&&(f=this.B(e.f,e.b,c,d));if(e.b.contains(b)&&f==this.aa)return;e.g&&(this.dispatchEvent(new Do("dragout",0,this.b,0,e.f)),e.g.dispatchEvent(new Do("dragout",0,this.b,0,e.f,0,void 0,void 0,0,0,this.aa)));this.aa=f;this.u=null}if(this.h.contains(b)){a:{for(var h=0;e=this.C[h];h++)if(e.b.contains(b))if(e.h){if(e.h.f.contains(b)){b=
e;break a}}else{b=e;break a}b=null}if((e=this.u=b)&&e.g)this.B&&(f=this.B(e.f,e.b,c,d)),c=new Do("dragover",0,this.b,0,e.f),c.oc=f,this.dispatchEvent(c),e.g.dispatchEvent(new Do("dragover",0,this.b,0,e.f,0,a.clientX,a.clientY,0,0,f));else if(!e){this.f||(this.f=new Eo(this.h.clone()));a=this.f.b;a.top=this.h.top;a.right=this.h.right;a.bottom=this.h.bottom;a.left=this.h.left;for(f=0;e=this.C[f];f++)b=e.b,e.h&&(e=e.h.f,b=new Bg(Math.max(b.top,e.top),Math.min(b.right,e.right),Math.min(b.bottom,e.bottom),
Math.max(b.left,e.left))),e=null,c>=b.right?e=b.right>a.left?b.right:a.left:c<b.left&&(e=b.left<a.right?b.left:a.right),h=null,d>=b.bottom?h=b.bottom>a.top?b.bottom:a.top:d<b.top&&(h=b.top<a.bottom?b.top:a.bottom),null===e||null===h||(Math.abs(e-c)>Math.abs(h-d)?h=null:e=null),null!==e?e<=c?a.left=e:a.right=e:null!==h&&(h<=d?a.top=h:a.bottom=h);this.u=10<=(a.right-a.left)*(a.bottom-a.top)?this.f:null}}};
g.bf=function(){return!1};
g.fe=function(a){for(var b=0,c;c=this.P[b];b++)if(a.target==c.j){var d=c.h-c.j.scrollTop,e=c.g-c.j.scrollLeft;c.h=c.j.scrollTop;c.g=c.j.scrollLeft;this.f&&this.u==this.f&&(0<d?this.f.b.top+=d:this.f.b.bottom+=d,0<e?this.f.b.left+=e:this.f.b.right+=e);for(var f=0,h;h=c.b[f];f++)h=h.b,h.top+=d,h.left+=e,h.bottom+=d,h.right+=e,Fo(this,h)}this.g.Re(a)};
g.ge=function(a){a:{for(var b=a.cloneNode(!0),c=(a||document).getElementsByTagName("TEXTAREA"),d=(b||document).getElementsByTagName("TEXTAREA"),e=0;e<c.length;e++)d[e].value=c[e].value;switch(a.tagName){case "TR":a=Oi("TABLE",null,Oi("TBODY",null,b));break a;case "TD":case "TH":a=Oi("TABLE",null,Oi("TBODY",null,Oi("TR",null,b)));break a;case "TEXTAREA":b.value=a.value;default:a=b}}this.za&&G(a,this.za);return a};
function Fo(a,b){if(1==a.C.length)a.h=new Bg(b.top,b.right,b.bottom,b.left);else{var c=a.h;c.left=Math.min(b.left,c.left);c.right=Math.max(b.right,c.right);c.top=Math.min(b.top,c.top);c.bottom=Math.max(b.bottom,c.bottom)}}
g.G=function(){zo.m.G.call(this);for(var a,b=0;a=this.i[b];b++)Co(this,a);this.i.length=0};
function Do(a,b,c,d,e,f,h,k,l,m,q){Xc.call(this,a);this.xc=c;this.rd=e;this.clientX=h;this.clientY=k;this.oc=q}
x(Do,Xc);function Go(a,b){U.call(this);this.element=O(a);this.data=b;this.g=null;this.f=new uk(this);Vb(this,this.f);this.b=null;if(!this.element)throw Error("Invalid argument");}
x(Go,U);Go.prototype.i=function(a){return a};
Go.prototype.w=function(a){if(Ph(a)){var b=this.i(a.target);b&&(this.f.H(b,"mousemove",this.u,!1).H(b,"mouseout",this.u,!1),this.f.H(Ei(b),"mouseup",this.A,!0),this.b=b,this.h=new I(a.clientX,a.clientY))}};
Go.prototype.u=function(a){var b=this.b,b="mouseout"==a.type&&a.target==b;if(5<Math.abs(a.clientX-this.h.b)+Math.abs(a.clientY-this.h.f)||b)if(xk(this.f),b=this.g,!b.b)if(b.b=this,0==b.dispatchEvent(new Do("dragstart",0,b.b,0,void 0,0,void 0,void 0,0,0,void 0)))b.b=null;else{var c=this.b;b.A=b.ge(c);var d=Ei(c);d.body.appendChild(b.A);b.g=b.od(c,b.A,a);b.g.B=b.Wa;T(b.g,"drag",b.Le,!1,b);T(b.g,"end",b.oe,!1,b);T(d.body,"selectstart",b.bf);b.C=[];for(d=0;c=b.Da[d];d++)for(var e,f=0;e=c.i[f];f++)for(var h=
b,k=c,l=[e.element],m=0;m<l.length;m++){var q=l[m],A,C=q;A=Lk(C);C=Rk(C);A=new Bg(A.f,A.b+C.width,A.f+C.height,A.b);h.C.push(new Eo(A,k,e,q));Fo(h,A)}b.h||(b.h=new Bg(0,0,0,0));for(d=0;c=b.P[d];d++)c.b=[],c.g=c.j.scrollLeft,c.h=c.j.scrollTop,f=Lk(c.j),h=Rk(c.j),c.f=new Bg(f.f,f.b+h.width,f.f+h.height,f.b);for(d=0;h=b.C[d];d++)for(f=0;c=b.P[f];f++)ej(c.j,h.j)&&(c.b.push(h),h.h=c);b.u=null;for(d=0;c=b.P[d];d++)T(c.j,"scroll",b.fe,!1,b);b.g.gb(a);a.preventDefault()}a.preventDefault()};
Go.prototype.A=function(){xk(this.f);delete this.h;this.b=null};
function Eo(a,b,c,d){this.b=a;this.g=b;this.f=c;this.j=d||null;this.h=null}
;var Ho={},Io=null;function Jo(a){a=ka(a);delete Ho[a];Sa(Ho)&&Io&&Io.stop()}
function Ko(){Io||(Io=new on(function(){Lo()},20));
var a=Io;a.isActive()||a.start()}
function Lo(){var a=qa();Ia(Ho,function(b){Mo(b,a)});
Sa(Ho)||Ko()}
;function No(a,b,c){$l.call(this,c);if(!b){b=this.constructor;for(var d;b;){d=ka(b);if(d=of[d])break;b=b.m?b.m.constructor:null}b=d?ia(d.ba)?d.ba():new d:null}this.f=b;this.Yb(p(a)?a:null)}
x(No,$l);g=No.prototype;g.ab=null;g.ra=0;g.Ma=39;g.jd=255;g.Od=0;g.te=!0;g.sd=null;g.M=function(){var a=this.f.M(this);this.j=a;Xk(a,!J&&!pf);this.isVisible()||(V(a,!1),a&&mk(a,"hidden",!0))};
g.mb=function(){return this.l()};
g.Dc=function(a){return this.f.pe(a)};
g.ja=function(a){this.j=a=this.f.qe(this,a);Xk(a,!J&&!pf);this.te="none"!=a.style.display};
g.da=function(){No.m.da.call(this);var a=this.j;this.isVisible()||mk(a,"hidden",!this.isVisible());this.isEnabled()||In(a,1,!this.isEnabled());this.Ma&8&&In(a,8,this.isSelected());this.Ma&16&&In(a,16,this.isChecked());this.Ma&64&&In(a,64,!!(this.ra&64));a=this.f;null==this.Da&&(this.Da=Vk(this.ga?this.j:this.b.b.body));this.Da&&En(this.l(),a.la()+"-rtl",!0);this.isEnabled()&&Hn(this,this.isVisible());if(this.Ma&-2){var a=W(this),b=this.l();a.H(b,"mouseover",this.wd).H(b,"mousedown",this.Ic).H(b,"mouseup",
this.Be).H(b,"mouseout",this.Hf);this.ze!=da&&a.H(b,"contextmenu",this.ze);J&&(L(9)||a.H(b,"dblclick",this.Cf),this.B||(this.B=new Oo(this),Vb(this,this.B)));this.Ma&32&&(a=this.l())&&(b=this.ca||(this.ca=new Ml),Nl(b,a),W(this).H(b,"key",this.se).H(a,"focus",this.Df).H(a,"blur",this.ye))}};
g.ka=function(){No.m.ka.call(this);this.ca&&Tl(this.ca);this.isVisible()&&this.isEnabled()&&Hn(this,!1)};
g.G=function(){No.m.G.call(this);this.ca&&(this.ca.dispose(),delete this.ca);delete this.f;this.B=this.sd=this.ab=null};
g.Yb=function(a){this.ab=a};
g.isVisible=function(){return this.te};
g.isEnabled=function(){return!(this.ra&1)};
g.isHighlighted=function(){return!!(this.ra&2)};
g.tb=function(a){Po(this,2,a)&&Qo(this,2,a)};
g.isActive=function(){return!!(this.ra&4)};
function Ro(a,b){Po(a,4,b)&&Qo(a,4,b)}
g.isSelected=function(){return!!(this.ra&8)};
g.Nd=function(a){Po(this,8,a)&&Qo(this,8,a)};
g.isChecked=function(){return!!(this.ra&16)};
function Qo(a,b,c,d){if(!d&&1==b)b=!c,c=a.h,c&&"function"==typeof c.isEnabled&&!c.isEnabled()||!Po(a,1,!b)||(b||(Ro(a,!1),a.tb(!1)),a.isVisible()&&Hn(a,b),Qo(a,1,!b,!0));else if(a.Ma&b&&c!=!!(a.ra&b)){var e=a.f;if(d=a.l())(e=Jn(e,b))&&En(a,e,c),In(d,b,c);a.ra=c?a.ra|b:a.ra&~b}}
function So(a,b){return!!(a.jd&b)&&!!(a.Ma&b)}
function Po(a,b,c){return!!(a.Ma&b)&&!!(a.ra&b)!=c&&(!(a.Od&b)||a.dispatchEvent(bm(b,c)))&&!a.L}
g.wd=function(a){(!a.relatedTarget||!ej(this.l(),a.relatedTarget))&&this.dispatchEvent("enter")&&this.isEnabled()&&So(this,2)&&this.tb(!0)};
g.Hf=function(a){a.relatedTarget&&ej(this.l(),a.relatedTarget)||!this.dispatchEvent("leave")||(So(this,4)&&Ro(this,!1),So(this,2)&&this.tb(!1))};
g.ze=da;g.Ic=function(a){if(this.isEnabled()&&(So(this,2)&&this.tb(!0),Ph(a))){So(this,4)&&Ro(this,!0);var b;if(b=this.f){var c;b=this.Ma&32&&(c=this.l())?lj(c):!1}b&&this.l().focus()}Ph(a)&&a.preventDefault()};
g.Be=function(a){this.isEnabled()&&(So(this,2)&&this.tb(!0),this.isActive()&&this.Ub(a)&&So(this,4)&&Ro(this,!1))};
g.Cf=function(a){this.isEnabled()&&this.Ub(a)};
g.Ub=function(a){if(So(this,16)){var b=!this.isChecked();Po(this,16,b)&&Qo(this,16,b)}So(this,8)&&this.Nd(!0);So(this,64)&&(b=!(this.ra&64),Po(this,64,b)&&Qo(this,64,b));b=new Xc("action",this);a&&(b.altKey=a.altKey,b.ctrlKey=a.ctrlKey,b.metaKey=a.metaKey,b.shiftKey=a.shiftKey,b.L=a.L);return this.dispatchEvent(b)};
g.Df=function(){So(this,32)&&Po(this,32,!0)&&Qo(this,32,!0)};
g.ye=function(){So(this,4)&&Ro(this,!1);So(this,32)&&Po(this,32,!1)&&Qo(this,32,!1)};
g.se=function(a){return this.isVisible()&&this.isEnabled()&&13==a.keyCode&&this.Ub(a)?(a.preventDefault(),a.stopPropagation(),!0):!1};
if(!ia(No))throw Error("Invalid component class "+No);if(!ia(An))throw Error("Invalid renderer class "+An);var To=ka(No);of[To]=An;function Uo(){return new No(null)}
if(!ia(Uo))throw Error("Invalid decorator function "+Uo);function Oo(a){Ub.call(this);this.f=a;this.b=!1;this.g=new uk(this);Vb(this,this.g);a=this.f.j;this.g.H(a,"mousedown",this.i).H(a,"mouseup",this.w).H(a,"click",this.h)}
x(Oo,Ub);var Vo=!J||Cf(9);Oo.prototype.i=function(){this.b=!1};
Oo.prototype.w=function(){this.b=!0};
function Wo(a,b){if(!Vo)return a.button=0,a.type=b,a;var c=document.createEvent("MouseEvents");c.initMouseEvent(b,a.bubbles,a.cancelable,a.view||null,a.detail,a.screenX,a.screenY,a.clientX,a.clientY,a.ctrlKey,a.altKey,a.shiftKey,a.metaKey,0,a.relatedTarget||null);return c}
Oo.prototype.h=function(a){if(this.b)this.b=!1;else{var b=a.b,c=b.button,d=b.type,e=Wo(b,"mousedown");this.f.Ic(new Nh(e,a.currentTarget));e=Wo(b,"mouseup");this.f.Be(new Nh(e,a.currentTarget));Vo||(b.button=c,b.type=d)}};
Oo.prototype.G=function(){this.f=null;Oo.m.G.call(this)};function Xo(a,b){$l.call(this,b);this.Ab=!!a;this.A=null;this.za=cc({kg:this.Yc},this)}
x(Xo,$l);g=Xo.prototype;g.vd=null;g.Hc=!1;g.Ea=null;g.pa=null;g.Sa=null;g.ud=!1;g.lc=function(){return"goog-modalpopup"};
g.fc=function(){return this.Ea};
g.M=function(){Xo.m.M.call(this);var a=this.l(),b=hb(this.lc()).split(" ");zd(a,b);oj(a,!0);V(a,!1);Yo(this);Zo(this)};
function Yo(a){if(a.Ab&&!a.pa){var b;b=a.b.M("IFRAME",{frameborder:0,style:"border:0;vertical-align:bottom;",src:rk});a.pa=b;a.pa.className=a.lc()+"-bg";V(a.pa,!1);Uk(a.pa,0)}a.Ea||(a.Ea=a.b.M("DIV",a.lc()+"-bg"),V(a.Ea,!1))}
function Zo(a){a.Sa||(a.Sa=a.b.createElement("SPAN"),V(a.Sa,!1),oj(a.Sa,!0),a.Sa.style.position="absolute")}
g.we=function(){this.ud=!1};
g.Dc=function(a){return!!a&&"DIV"==a.tagName};
g.ja=function(a){Xo.m.ja.call(this,a);a=hb(this.lc()).split(" ");zd(this.l(),a);Yo(this);Zo(this);oj(this.l(),!0);V(this.l(),!1)};
g.da=function(){if(this.pa){var a=this.l();a.parentNode&&a.parentNode.insertBefore(this.pa,a)}a=this.l();a.parentNode&&a.parentNode.insertBefore(this.Ea,a);Xo.m.da.call(this);Vi(this.Sa,this.l());this.vd=new Ll(this.b.b);W(this).H(this.vd,"focusin",this.Bg);$o(this,!1)};
g.ka=function(){this.isVisible()&&this.Ga(!1);Xb(this.vd);Xo.m.ka.call(this);Wi(this.pa);Wi(this.Ea);Wi(this.Sa)};
g.Ga=function(a){if(a!=this.Hc)if(this.C&&this.C.stop(),this.R&&this.R.stop(),this.B&&this.B.stop(),this.O&&this.O.stop(),this.ga&&$o(this,a),a){if(this.dispatchEvent("beforeshow")){try{this.A=this.b.b.activeElement}catch(e){}this.Yc();this.Gc();W(this).H(uj(this.b),"resize",this.Yc).H(uj(this.b),"orientationchange",this.za);ap(this,!0);this.focus();this.Hc=!0;this.C&&this.R?(Ej(this.C,"end",this.Fc,!1,this),this.R.play(),this.C.play()):this.Fc()}}else if(this.dispatchEvent("beforehide")){W(this).Va(uj(this.b),
"resize",this.Yc).Va(uj(this.b),"orientationchange",this.za);this.Hc=!1;this.B&&this.O?(Ej(this.B,"end",this.Ec,!1,this),this.O.play(),this.B.play()):this.Ec();a:{try{var b=this.b,c=b.b.body,d=b.b.activeElement||c;if(!this.A||this.A==c){this.A=null;break a}(d==c||b.contains(this.l(),d))&&this.A.focus()}catch(e){}this.A=null}}};
function $o(a,b){a.T||(a.T=new gm(a.j,a.b));var c=a.T;if(b){c.b||(c.b=[]);for(var d=c.f.xf(c.f.b.body),e=0;e<d.length;e++){var f=d[e];f==c.j||nk(f,"hidden")||(mk(f,"hidden",!0),c.b.push(f))}}else if(c.b){for(e=0;e<c.b.length;e++)c.b[e].removeAttribute("aria-hidden");c.b=null}}
function ap(a,b){a.pa&&V(a.pa,b);a.Ea&&V(a.Ea,b);V(a.l(),b);V(a.Sa,b)}
g.Fc=function(){this.dispatchEvent("show")};
g.Ec=function(){ap(this,!1);this.dispatchEvent("hide")};
g.isVisible=function(){return this.Hc};
g.focus=function(){this.ie()};
g.Yc=function(){this.pa&&V(this.pa,!1);this.Ea&&V(this.Ea,!1);var a=this.b.b,b=Ji(Ni(a)||window),c=Math.max(b.width,Math.max(a.body.scrollWidth,a.documentElement.scrollWidth)),a=Math.max(b.height,Math.max(a.body.scrollHeight,a.documentElement.scrollHeight));this.pa&&(V(this.pa,!0),Pk(this.pa,c,a));this.Ea&&(V(this.Ea,!0),Pk(this.Ea,c,a))};
g.Gc=function(){var a=Ni(this.b.b)||window;if("fixed"==Ek(this.l()))var b=0,c=0;else c=Li(this.b.b),b=c.b,c=c.f;var d=Rk(this.l()),a=Ji(a),b=Math.max(b+a.width/2-d.width/2,0),c=Math.max(c+a.height/2-d.height/2,0);Fk(this.l(),b,c);Fk(this.Sa,b,c)};
g.Bg=function(a){this.ud?this.we():a.target==this.Sa&&Zl(this.ie,0,this)};
g.ie=function(){try{J&&this.b.b.body.focus(),this.l().focus()}catch(a){}};
g.G=function(){Xb(this.C);this.C=null;Xb(this.B);this.B=null;Xb(this.R);this.R=null;Xb(this.O);this.O=null;Xo.m.G.call(this)};function bp(){}
x(bp,An);ea(bp);var cp=0;g=bp.prototype;g.M=function(a){var b=Dn(this,a);a=a.b.M("DIV",b?b.join(" "):null,dp(this,a.ab,a.La,a.b));lk(a,"grid");return a};
function dp(a,b,c,d){for(var e=[],f=0,h=0;f<c.height;f++){for(var k=[],l=0;l<c.width;l++){var m=b&&b[h++];k.push(ep(a,m,d))}e.push(fp(a,k,d))}a=d.M("TABLE",a.la()+"-table",d.M("TBODY",a.la()+"-body",e));a.cellSpacing="0";a.cellPadding="0";return a}
function fp(a,b,c){a=c.M("TR",a.la()+"-row",b);lk(a,"row");return a}
function ep(a,b,c){a=c.M("TD",{"class":a.la()+"-cell",id:a.la()+"-cell-"+cp++},b);lk(a,"gridcell");mk(a,"selected",!1);if(!qj(a)&&!nk(a,"label")){var d;b=new Kl(a);for(c="";!c&&(d=mf(b));)1==d.nodeType&&(c=nk(d,"label")||d.title);(d=c)&&mk(a,"label",d)}return a}
g.pe=function(){return!1};
g.qe=function(){return null};
g.re=function(a,b){if(a){var c=P("TBODY",this.la()+"-body",a)[0];if(c){var d=0;D(c.rows,function(a){D(a.cells,function(a){Ui(a);if(b){var c=b[d++];c&&a.appendChild(c)}})});
if(d<b.length){for(var e=[],f=Ci(a),h=c.rows[0].cells.length;d<b.length;){var k=b[d++];e.push(ep(this,k,f));e.length==h&&(k=fp(this,e,f),c.appendChild(k),e.length=0)}if(0<e.length){for(;e.length<h;)e.push(ep(this,"",f));k=fp(this,e,f);c.appendChild(k)}}}Xk(a,sf)}};
function gp(a,b,c){for(b=b.l();c&&1==c.nodeType&&c!=b;){if("TD"==c.tagName&&F(c,a.la()+"-cell"))return c.firstChild;c=c.parentNode}return null}
g.la=function(){return"goog-palette"};function hp(a,b,c){var d={};d.eventTimeMs=Math.round(c||Jb());d[a]=b;pd("web_gel_lact")&&(d.context={lastActivityMs:ko()});ll.log_event=Vn;a=ql("log_event");a.push(d);d=Number(pd("web_logging_max_batch")||0)||20;a.length>=d?pl():sl()}
;function ip(a){this.i=a;this.w={};this.u=[];this.A=[]}
g=ip.prototype;g.Ra=function(a){return S(a,Z(this))};
function Z(a,b){return"yt-uix"+(a.i?"-"+a.i:"")+(b?"-"+b:"")}
g.unregister=function(){Wj(this.u);this.u.length=0;ck(this.A);this.A.length=0};
g.init=da;g.dispose=da;function jp(a,b,c){a.u.push(Uj(b,c,a))}
function kp(a,b,c,d){d=Z(a,d);var e=w(c,a);b in eo||(eo[b]=new N);eo[b].subscribe(d,e);a.w[c]=e}
function lp(a,b,c,d){if(b in eo){var e=eo[b];Vh(e,Z(a,d),a.w[c]);0>=e.wa()&&(e.dispose(),delete eo[b])}delete a.w[c]}
g.tc=function(a,b,c){var d=this.U(a,b);if(d&&(d=t(d))){var e=Pc(arguments,2);Oc(e,0,0,a);d.apply(null,e)}};
g.U=function(a,b){return y(a,b)};function mp(){}
function np(a,b,c,d,e,f){var h={};e&&(h.feature=e);Ia(f||{},function(a,b){h[b]=a});
h["action_"+a]=1;c["action_"+a]=1;c[B("XSRF_FIELD_NAME")]=B("XSRF_TOKEN");c.o=B("CREATOR_CONTEXT","U");a={format:"JSON",headers:{"Content-Type":"application/json"},method:"POST",postBody:Ba(c),Rd:h,Tb:function(a,c){b(c)},
onError:function(a){var b=a&&"status"in a?a.status:-1;a=a.responseText||rd(503==b?"AJAX_REQUEST_503":"AJAX_REQUEST_FAILED");mp(a);Yn(["/gen_204?a=editor_ajax&err=",b,"&url=",escape("/editor_ajax")].join(""));d&&d()}};
ym("/editor_ajax",a)}
var op={};function pp(a,b,c,d,e){var f=op[a]||0,f=f+1;b={q:b,p:c,lt:a,qid:f};op[a]=f;np("videos",function(b){b.qid==op[a]&&d(b)},b,e)}
function qp(a,b){var c=rp(sp());c.pid=a;np("add_images",b,c)}
function tp(a,b){np("delete_project",a,rp(up),b)}
function vp(a,b,c,d){var e={};b&&(e.clone_project_id=b,e.hide_project=!!c);np("new_project",a,e,d)}
function wp(a,b,c){var d=rp(up);d.title=a;np("rename_project",b,d,c)}
var xp={};function yp(a,b,c,d,e,f,h,k){a=zp(a,b);var l=h||"preview";l in xp||(xp[l]=0);xp[l]+=1;a.qid=xp[l];a.preview_mode=f||"normal";Za(a,rp(d));a.update=e?"1":"0";a.project_hash=-1;np("preview",function(a){a.qid==xp[l]&&c(a)},a,k)}
function Ap(a,b,c,d,e){a=zp(a,[]);c&&(a.times=c);d&&(a.width=d);e&&(a.height=e);a.use_unedited=!1;a.qid=0;np("thumbnail",b,a,null,void 0,void 0)}
function Bp(a,b,c,d,e){var f=up;a=zp(a,b);f&&Za(a,rp(f));a.title=c;np("publish",d,a,e)}
function zp(a,b){var c={vc:Dc(a,Cp),ac:Dc(b,Cp)};0==a.length&&1==b.length&&(c.ac[0].title=b[0].title||"",c.ac[0].artist=b[0].artist||"");return c}
function Cp(a){var b={type:a.type,id:a.id,start_ms:a.start_ms,end_ms:a.end_ms,length_ms:a.length_ms,effects:Dp(a.effects)};a.image_type&&(b.image_type=a.image_type);a.position&&(b.position=a.position);return b}
function Dp(a){if(!a)return[];var b=[];D(a,function(a){a.enabled&&b.push({id:a.id,parameters:Wa(a.parameters)})});
return b}
function rp(a){return{encrypted_project_id:a}}
;function Ep(a,b){pn.call(this,a,b);this.i=this.b=this.O=this.R=this.P=this.f=null}
x(Ep,pn);Ep.prototype.gb=function(a){Ep.m.gb.call(this,a);a.preventDefault();a.stopPropagation();a=F(this.handle,"right-trimmer")?"right":"left";G(this.target,"thumb-trimming-"+a);G(Fp(this),"trimming");this.g=this.target["data-thumb"];this.P=this.g.Ac();this.Da=this.target["data-block"];this.R=this.g.f;this.O=this.g.C;this.f=S(this.target,"scroll-content");this.g.gd()};
function Fp(a){return S(a.target,"editor-timeline")}
Ep.prototype.N=function(){return this.Da};
Ep.prototype.wc=function(){if(this.b){this.displayTime(Gp(this));var a=Fp(this),b=Mk(this.handle,a).b;if(0>b){var c=a.scrollLeft;a.scrollLeft+=b;a=c-a.scrollLeft;a>b&&(this.f.style.marginLeft=al(this.f).left+(a-b)+"px");this.i+=b}else{var c=Rk(this.handle).width,d=Rk(a).width-c;if(b>d){var b=b-d,d=al(this.f),d=Rk(this.f).width+d.left,c=Mk(this.handle,this.f).b+c,e=$k(this.f,"padding");c>d&&(this.f.style.paddingRight=e.right+(c-d)+"px");a.scrollLeft+=b;this.i+=b}}}};
Ep.prototype.Pb=function(a,b){Ep.m.Pb.call(this,a,b);Ad(this.target,["thumb-trimming-left","thumb-trimming-right"]);Ad(Fp(this),["trimming","nudging"]);b?this.g.md():this.g.fd();this.i=this.b=this.O=this.R=this.f=null};
function Gp(a){var b=a.g.Td(a.clientX-a.Z+a.i);return b<a.b.start?a.b.start:b>a.b.end?a.b.end:b}
function Hp(a,b){Ep.call(this,a,b)}
x(Hp,Ep);Hp.prototype.gb=function(a){Hp.m.gb.call(this,a);this.b=this.N().ec();this.b.end-=this.P;this.b.end=Math.max(this.b.end,this.b.start);this.i=this.R};
Hp.prototype.displayTime=function(a){this.g.Nb(a)};
function Ip(a,b){Ep.call(this,a,b)}
x(Ip,Ep);Ip.prototype.gb=function(a){Ip.m.gb.call(this,a);this.b=this.N().dc();this.b.start+=this.P;this.b.start=Math.min(this.b.end,this.b.start);this.i=this.O};
Ip.prototype.displayTime=function(a){this.g.Mb(a)};function Jp(a,b,c,d){ro.call(this,a,b,d);this.b&&(this.g=c,this.i=this.media.effects[c].id,(this.f=this.l("effect-card-apply"))&&Y(this,this.f,"click",w(this.h,this,!0)),(a=this.l("effect-card-thumbnail"))&&Y(this,a,"click",w(this.h,this,!1)),(a=this.l("effect-card-reconfigure"))&&Y(this,a,"click",w(this.L,this,!1)),this.vb())}
x(Jp,ro);Jp.prototype.h=function(){this.media.effects[this.g].enabled=!this.media.effects[this.g].enabled;this.vb();so(this,this.i,!0)};
Jp.prototype.L=function(){};
Jp.prototype.vb=function(){this.media.effects[this.g].enabled?(G(this.b,"enabled"),G(this.f,"yt-uix-button-toggled")):(H(this.b,"enabled"),H(this.f,"yt-uix-button-toggled"))};function Kp(a,b,c){ro.call(this,a,b,c);this.f={};this.f.Ye=this.l("side-by-side-checkbox");this.f.Ye.checked="sxs"==this.media.preview_mode;a=this.l("side-by-side-checkbox");J&&!L(9)?(Y(this,a,"click",this.g),(a=sj(a,"LABEL"))&&Y(this,a,"click",this.g)):Y(this,a,"change",this.g)}
x(Kp,ro);Kp.prototype.g=function(){this.media.preview_mode=this.f.Ye.checked?"sxs":"normal";so(this,"preview_mode",!0)};function Lp(a,b,c){ro.call(this,a,b,c);this.b&&(this.f=Q("text-overlay-checkbox",this.b),this.h=b.type,this.g=Rf(b),this.f&&(this.f.checked=this.g.enabled,Y(this,this.f,"change",this.i)))}
x(Lp,ro);Lp.prototype.G=function(){};
Lp.prototype.i=function(a){a=a.target.checked;"synthetic-video"!=this.h&&(this.g.enabled=a,this.f&&(this.f.checked=a));so(this,this.g.id,!0)};function Mp(a,b,c,d){this.f=Mc(Gi("menu-tab",a));this.g=Mc(Gi("menu-body",a));this.i=Lc(this.f,this.g);this.h=b||null;this.b=null;this.L=!!c;d&&1>=this.f.length&&co.apply(null,this.f);qm(a,w(this.w,this),"menu-tab")}
Mp.prototype.w=function(a){a=S(a.target||a.currentTarget,"menu-tab");Np(this,a)};
function Op(a,b){var c=y(b,"tab")||"";return Fc(a.g,function(a){return(y(a,"tab")||"")==c},a)}
function Np(a,b){if((b=O(b))&&b!=a.b){var c=Op(a,b);if(c||!a.L)Pp(a),a.b=b,G(b,"selected"),c&&G(c,"selected"),a.h&&a.h(b,c)}}
function Pp(a){D(a.i,function(a){H(a,"selected")},a);
a.b=null}
;function Qp(a,b,c,d){Xl.call(this);if(!u(a)||!u(b))throw Error("Start and end parameters must be arrays");if(a.length!=b.length)throw Error("Start and end points must be the same length");this.u=a;this.O=b;this.duration=c;this.B=d;this.f=[];this.i=!1;this.progress=this.C=0;this.A=null}
x(Qp,Xl);g=Qp.prototype;g.play=function(a){if(a||0==this.b)this.progress=0,this.f=this.u;else if(1==this.b)return!1;Jo(this);this.startTime=a=qa();-1==this.b&&(this.startTime-=this.duration*this.progress);this.endTime=this.startTime+this.duration;this.A=this.startTime;this.progress||this.w();this.ua("play");-1==this.b&&this.ua("resume");this.b=1;var b=ka(this);b in Ho||(Ho[b]=this);Ko();Mo(this,a);return!0};
g.stop=function(a){Jo(this);this.b=0;a&&(this.progress=1);Rp(this,this.progress);this.ua("stop");this.h()};
g.G=function(){0==this.b||this.stop(!1);this.ua("destroy");Qp.m.G.call(this)};
function Mo(a,b){b<a.startTime&&(a.endTime=b+a.endTime-a.startTime,a.startTime=b);a.progress=(b-a.startTime)/(a.endTime-a.startTime);1<a.progress&&(a.progress=1);a.C=1E3/(b-a.A);a.A=b;Rp(a,a.progress);1==a.progress?(a.b=0,Jo(a),a.Rb(),a.h()):1==a.b&&a.Hd()}
function Rp(a,b){ia(a.B)&&(b=a.B(b));a.f=Array(a.u.length);for(var c=0;c<a.u.length;c++)a.f[c]=(a.O[c]-a.u[c])*b+a.u[c]}
g.Hd=function(){this.ua("animate")};
g.ua=function(a){this.dispatchEvent(new Sp(a,this))};
function Sp(a,b){Xc.call(this,a);this.duration=b.duration;this.progress=b.progress;this.fps=b.C;this.state=b.b}
x(Sp,Xc);function Tp(){zo.call(this)}
x(Tp,zo);Tp.prototype.w=function(a,b){var c=new Go(a,b);c.g=this;this.i.push(c);this.O&&Bo(this,c)};
function Up(a,b){b=O(b);for(var c,d=0;c=a.i[d];d++)if(c.element==b){a.i.splice(d,1);Co(a,c);break}}
;function Vp(a,b,c){Xo.call(this,b,c);this.g=a||"modal-dialog";this.f=Wp(Wp(new Xp,Yp,!0),Zp,!1,!0)}
x(Vp,Xo);g=Vp.prototype;g.he=!0;g.mc=!0;g.Je=!0;g.qc=.5;g.Qd="";g.nb=null;g.ue=!1;g.Ca=null;g.ya=null;g.ed=null;g.ta=null;g.Cb=null;g.ia=null;g.lc=function(){return this.g};
g.setTitle=function(a){this.Qd=a;this.ya&&fj(this.ya,a)};
g.mb=function(){this.l()||this.hb();return this.Cb};
function $p(a){a.l()||a.hb();return a.l()}
g.fc=function(){this.l()||this.hb();return Vp.m.fc.call(this)};
function aq(a,b){a.qc=b;if(a.l()){var c=a.fc();c&&Uk(c,a.qc)}}
function bq(a,b){var c=hb(a.g+"-title-draggable").split(" ");a.l()&&(b?zd(a.Ca,c):Ad(a.Ca,c));b&&!a.nb?(a.nb=new pn(a.l(),a.Ca),zd(a.Ca,c),T(a.nb,"start",a.Yg,!1,a)):!b&&a.nb&&(a.nb.dispose(),a.nb=null)}
g.M=function(){Vp.m.M.call(this);var a=this.l(),b=this.b;this.Ca=b.M("DIV",this.g+"-title",this.ya=b.M("SPAN",{className:this.g+"-title-text",id:this.getId()},this.Qd),this.ta=b.M("SPAN",this.g+"-title-close"));Ti(a,this.Ca,this.Cb=b.M("DIV",this.g+"-content"),this.ia=b.M("DIV",this.g+"-buttons"));lk(this.ya,"heading");lk(this.ta,"button");oj(this.ta,!0);mk(this.ta,"label",cq);this.ed=this.ya.id;lk(a,"dialog");mk(a,"labelledby",this.ed||"");V(this.ta,this.mc);this.f&&(a=this.f,a.j=this.ia,dq(a));
V(this.ia,!!this.f);aq(this,this.qc)};
g.ja=function(a){Vp.m.ja.call(this,a);a=this.l();var b=this.g+"-content";this.Cb=P(null,b,a)[0];this.Cb||(this.Cb=this.b.M("DIV",b),a.appendChild(this.Cb));var b=this.g+"-title",c=this.g+"-title-text",d=this.g+"-title-close";(this.Ca=P(null,b,a)[0])?(this.ya=P(null,c,this.Ca)[0],this.ta=P(null,d,this.Ca)[0]):(this.Ca=this.b.M("DIV",b),a.insertBefore(this.Ca,this.Cb));this.ya?(this.Qd=qj(this.ya),this.ya.id||(this.ya.id=this.getId())):(this.ya=Oi("SPAN",{className:c,id:this.getId()}),this.Ca.appendChild(this.ya));
this.ed=this.ya.id;mk(a,"labelledby",this.ed||"");this.ta||(this.ta=this.b.M("SPAN",d),this.Ca.appendChild(this.ta));V(this.ta,this.mc);b=this.g+"-buttons";if(this.ia=P(null,b,a)[0]){if(a=this.f=new Xp(this.b),(b=this.ia)&&1==b.nodeType){a.j=b;for(var b=(a.j||document).getElementsByTagName("BUTTON"),c=0,e,f;d=b[c];c++)if(e=d.name||d.id,f=qj(d)||d.value,e){var h=0==c;a.set(e,f,h,"cancel"==d.name);h&&G(d,"goog-buttonset-default")}}}else this.ia=this.b.M("DIV",b),a.appendChild(this.ia),this.f&&(a=this.f,
a.j=this.ia,dq(a)),V(this.ia,!!this.f);aq(this,this.qc)};
g.da=function(){Vp.m.da.call(this);W(this).H(this.l(),"keydown",this.Rc).H(this.l(),"keypress",this.Rc);W(this).H(this.ia,"click",this.zf);bq(this,!0);W(this).H(this.ta,"click",this.Pg);var a=this.l();lk(a,"dialog");""!==this.ya.id&&mk(a,"labelledby",this.ya.id);if(!this.Je){this.Je=!1;if(this.ga){var a=this.b,b=this.fc();a.ne(this.pa);a.ne(b)}this.isVisible()&&$o(this,!1)}};
g.ka=function(){this.isVisible()&&this.Ga(!1);bq(this,!1);Vp.m.ka.call(this)};
g.Ga=function(a){a!=this.isVisible()&&(this.ga||this.hb(),Vp.m.Ga.call(this,a))};
g.Fc=function(){Vp.m.Fc.call(this);this.dispatchEvent("aftershow")};
g.Ec=function(){Vp.m.Ec.call(this);this.dispatchEvent("afterhide");this.ue&&this.dispose()};
g.Yg=function(){var a=this.b.b,b=Ji(Ni(a)||window),c=Math.max(a.body.scrollWidth,b.width),a=Math.max(a.body.scrollHeight,b.height),d=Rk(this.l());"fixed"==Ek(this.l())?rn(this.nb,new Th(0,0,Math.max(0,b.width-d.width),Math.max(0,b.height-d.height))):rn(this.nb,new Th(0,0,c-d.width,a-d.height))};
g.Pg=function(){eq(this)};
function eq(a){if(a.mc){var b=a.f,c=b&&b.ld;c?(b=b.get(c),a.dispatchEvent(new fq(c,b))&&a.Ga(!1)):a.Ga(!1)}}
g.G=function(){this.ia=this.ta=null;Vp.m.G.call(this)};
g.zf=function(a){a:{for(a=a.target;null!=a&&a!=this.ia;){if("BUTTON"==a.tagName)break a;a=a.parentNode}a=null}if(a&&!a.disabled){a=a.name;var b=this.f.get(a);this.dispatchEvent(new fq(a,b))&&this.Ga(!1)}};
g.Rc=function(a){var b=!1,c=!1,d=this.f,e=a.target;if("keydown"==a.type)if(this.he&&27==a.keyCode){var f=d&&d.ld,e="SELECT"==e.tagName&&!e.disabled;f&&!e?(c=!0,b=d.get(f),b=this.dispatchEvent(new fq(f,b))):e||(b=!0)}else{if(9==a.keyCode&&a.shiftKey&&e==this.l()){this.ud=!0;try{this.Sa.focus()}catch(q){}Zl(this.we,0,this)}}else if(13==a.keyCode){if("BUTTON"==e.tagName&&!e.disabled)f=e.name;else if(e==this.ta)eq(this);else if(d){var h=d.pd,k;if(k=h)a:{k=(d.j||document).getElementsByTagName("BUTTON");
for(var l=0,m;m=k[l];l++)if(m.name==h||m.id==h){k=m;break a}k=null}e=("TEXTAREA"==e.tagName||"SELECT"==e.tagName||"A"==e.tagName)&&!e.disabled;!k||k.disabled||e||(f=h)}f&&d&&(c=!0,b=this.dispatchEvent(new fq(f,String(d.get(f)))))}else e==this.ta&&32==a.keyCode&&eq(this);if(b||c)a.stopPropagation(),a.preventDefault();b&&this.Ga(!1)};
function fq(a,b){this.type="dialogselect";this.key=a;this.caption=b}
x(fq,Xc);function Xp(a){a||Ci();Dg.call(this)}
x(Xp,Dg);g=Xp.prototype;g.pd=null;g.j=null;g.ld=null;g.set=function(a,b,c,d){Dg.prototype.set.call(this,a,b);c&&(this.pd=a);d&&(this.ld=a);return this};
function Wp(a,b,c,d){return a.set(b.key,b.caption,c,d)}
function dq(a){if(a.j){a.j.innerHTML=wg(zg);var b=Ci(a.j);a.forEach(function(a,d){var c=b.M("BUTTON",{name:d},a);d==this.pd&&(c.className="goog-buttonset-default");this.j.appendChild(c)},a)}}
g.l=function(){return this.j};
var gq=ra("OK"),hq=ra("Cancel"),iq=ra("Yes"),jq=ra("No"),kq=ra("Save"),lq=ra("Continue"),cq=ra("Close"),Yp={key:"ok",caption:gq},Zp={key:"cancel",caption:hq},mq={key:"yes",caption:iq},nq={key:"no",caption:jq},oq={key:"save",caption:kq},pq={key:"continue",caption:lq};"undefined"!=typeof document&&(Wp(new Xp,Yp,!0,!0),Wp(Wp(new Xp,Yp,!0),Zp,!1,!0),Wp(Wp(new Xp,mq,!0),nq,!1,!0),Wp(Wp(Wp(new Xp,mq),nq,!0),Zp,!1,!0),Wp(Wp(Wp(new Xp,pq),oq),Zp,!0,!0));function qq(a,b,c){No.call(this,a,b||bp.ba(),c);this.jd&=-89;this.g=new rq;this.g.dd(this);this.C=-1}
x(qq,No);g=qq.prototype;g.La=null;g.ib=-1;g.ma=null;g.G=function(){qq.m.G.call(this);this.ma&&(this.ma.dispose(),this.ma=null);this.La=null;this.g.dispose()};
g.Yb=function(a){qq.m.Yb.call(this,a);sq(this);this.ma?(this.ma.clear(),im(this.ma,a)):(this.ma=new hm(a),a=w(this.Af,this),this.ma.g=a,W(this).H(this.ma,"select",this.Mf));this.ib=-1};
g.wd=function(a){qq.m.wd.call(this,a);var b=gp(this.f,this,a.target);b&&a.relatedTarget&&ej(b,a.relatedTarget)||b==tq(this)||(a=this.ab,uq(this,a&&b?Ac(a,b):-1))};
g.Ic=function(a){qq.m.Ic.call(this,a);if(this.isActive()&&(a=gp(this.f,this,a.target),a!=tq(this))){var b=this.ab;uq(this,b&&a?Ac(b,a):-1)}};
g.Ub=function(a){var b=tq(this);if(b){if(a&&(this.ma&&this.ma.b?"mouseup"!=a.type||gp(this.f,this,a.target):1)&&this.ma){var c=this.ma;b!=c.b&&(jm(c,c.b,!1),c.b=b,jm(c,b,!0));c.dispatchEvent("select")}return qq.m.Ub.call(this,a)}return!1};
g.se=function(a){var b=this.ab,b=b?b.length:0,c=this.La.width;if(0==b||!this.isEnabled())return!1;if(13==a.keyCode||32==a.keyCode)return this.Ub(a);if(36==a.keyCode)return uq(this,0),!0;if(35==a.keyCode)return uq(this,b-1),!0;var d;if(0>this.ib)if(this.ma){d=this.ma;var e=d.b;d=e?Ac(d.f,e):-1}else d=-1;else d=this.ib;switch(a.keyCode){case 37:if(-1==d||0==d)d=b;uq(this,d-1);a.preventDefault();return!0;case 39:return d==b-1&&(d=-1),uq(this,d+1),a.preventDefault(),!0;case 38:-1==d&&(d=b+c-1);if(d>=
c)return uq(this,d-c),a.preventDefault(),!0;break;case 40:if(-1==d&&(d=-c),d<b-c)return uq(this,d+c),a.preventDefault(),!0}return!1};
g.Mf=function(){};
function vq(a,b){if(a.l())throw Error("Component already rendered");a.La=ha(b)?new Ha(b,void 0):b;sq(a)}
function tq(a){var b=a.ab;return b&&b[a.ib]}
function uq(a,b){b!=a.ib&&(wq(a,a.ib,!1),a.C=a.ib,a.ib=b,wq(a,b,!0),a.dispatchEvent("f"))}
function wq(a,b,c){if(a.l()){var d=a.ab;if(d&&0<=b&&b<d.length){var e;e=(e=tq(a))?e.parentNode:null;a.g.l()!=e&&(a.g.j=e);e=a.g;e.tb(c);e.isHighlighted()==c&&(b=d[b])&&(b=b?b.parentNode:null,Bd(b,a.f.la()+"-cell-hover",c),c?mk(a.j,"activedescendant",b.id):b.id==nk(a.j,"activedescendant")&&a.j.removeAttribute("aria-activedescendant"))}}}
g.tb=function(a){a&&-1==this.ib?uq(this,-1<this.C?this.C:0):a||uq(this,-1);qq.m.tb.call(this,a)};
g.Af=function(a,b){if(this.l()&&a){var c=a.parentNode;Bd(c,this.f.la()+"-cell-selected",b);mk(c,"selected",b)}};
function sq(a){var b=a.ab;if(b)if(a.La&&a.La.width){if(b=Math.ceil(b.length/a.La.width),!ha(a.La.height)||a.La.height<b)a.La.height=b}else b=Math.ceil(Math.sqrt(b.length)),a.La=new Ha(b,b);else a.La=new Ha(0,0)}
function rq(){No.call(this,null);this.Od|=2}
x(rq,No);var xq=t("yt.logging.latency.usageStats_")||{};r("yt.logging.latency.usageStats_",xq,void 0);var yq=0;
function zq(a){xq[a]=xq[a]||{count:0};var b=xq[a];b.count++;b.time=Jb();yq||(yq=Gf());if(10<b.count){if(11==b.count){b=Error("CSI data exceeded logging limit with key: "+a);a={name:B("INNERTUBE_CONTEXT_CLIENT_NAME",1),version:qc("INNERTUBE_CONTEXT_CLIENT_VERSION")};var c=window&&window.yterr||void 0||!1;if(b&&c&&!(5<=Un)){var c=b.stacktrace,d=b.columnNumber;var e=t("window.location.href");if(v(b))b={message:b,name:"Unknown error",lineNumber:"Not available",fileName:e,stack:"Not available"};else{var f,
h,k=!1;try{f=b.lineNumber||b.line||"Not available"}catch(q){f="Not available",k=!0}try{h=b.fileName||b.filename||b.sourceURL||n.$googDebugFname||e}catch(q){h="Not available",k=!0}b=!k&&b.lineNumber&&b.fileName&&b.stack&&b.message&&b.name?b:{message:b.message||"Not available",name:b.name||"UnknownError",lineNumber:f,fileName:h,stack:b.stack||"Not available"}}c=c||b.stack;f=b.lineNumber.toString();isNaN(f)||isNaN(d)||(f=f+":"+d);if(!(Tn[b.message]||0<=c.indexOf("/YouTubeCenter.js")||0<=c.indexOf("/mytube.js"))){h=
b.fileName;f={Rd:{a:"logerror",t:"jserror",type:b.name,msg:b.message.substr(0,1E3),line:f,level:"ERROR"},kb:{url:B("PAGE_NAME",window.location.href),file:h},method:"POST"};c&&(f.kb.stack=c);for(var l in a)f.kb["client."+l]=a[l];if(l=B("LATEST_ECATCHER_SERVICE_TRACKING_PARAMS",void 0))for(var m in l)f.kb[m]=l[m];ym("/error_204",f);Tn[b.message]=!0;Un++}}}return!0}return!1}
function Hf(){var a=Jb(),b;for(b in xq)6E4<a-xq[b].time&&delete xq[b];yq=0}
;function Aq(a){Ub.call(this);this.b=[];this.f=a||this}
x(Aq,Ub);function Bq(a,b,c,d){d=od(w(d,a.f));d={target:b,name:c,kd:d};b.addEventListener(c,d.kd,void 0);a.b.push(d)}
Aq.prototype.Va=function(a){for(var b=0;b<this.b.length;b++)if(this.b[b]==a){this.b.splice(b,1);a.target.removeEventListener(a.name,a.kd);break}};
function Cq(a){for(;a.b.length;){var b=a.b.pop();b.target.removeEventListener(b.name,b.kd)}}
Aq.prototype.G=function(){Cq(this);Aq.m.G.call(this)};function Dq(a){ip.call(this,a);this.g=null}
x(Dq,ip);g=Dq.prototype;g.Ra=function(a){var b=ip.prototype.Ra.call(this,a);return b?b:a};
g.register=function(){jp(this,"yt-uix-kbd-nav-move-out-done",this.Hb)};
g.dispose=function(){Dq.m.dispose.call(this);this.g&&this.Hb(this.g)};
g.U=function(a,b){var c=Dq.m.U.call(this,a,b);return c?c:(c=Dq.m.U.call(this,a,"card-config"))&&(c=t(c))&&c[b]?c[b]:null};
g.show=function(a){var b=this.Ra(a);if(b){G(b,Z(this,"active"));var c=Eq(this,a,b);if(c){c.cardTargetNode=a;c.cardRootNode=b;Fq(this,a,c);var d=Z(this,"card-visible"),e=this.U(a,"card-delegate-show")&&this.U(b,"card-action");this.tc(b,"card-action",a);this.g=a;co(c);Zd(w(function(){e||(bo(c),Tj("yt-uix-card-show",b,a,c));Gq(c);G(c,d);Tj("yt-uix-kbd-nav-move-in-to",c)},this),10)}}};
function Eq(a,b,c){var d=c||b,e=Z(a,"card");c=Hq(a,d);var f=O(Z(a,"card")+hl(d));if(f)return a=Q(Z(a,"card-body"),f),ej(a,c)||(Wi(c),a.appendChild(c)),f;f=document.createElement("div");f.id=Z(a,"card")+hl(d);f.className=e;(d=a.U(d,"card-class"))&&zd(f,d.split(/\s+/));d=document.createElement("div");d.className=Z(a,"card-border");b=a.U(b,"orientation")||"horizontal";e=document.createElement("div");e.className="yt-uix-card-border-arrow yt-uix-card-border-arrow-"+b;var h=document.createElement("div");
h.className=Z(a,"card-body");a=document.createElement("div");a.className="yt-uix-card-body-arrow yt-uix-card-body-arrow-"+b;Wi(c);h.appendChild(c);d.appendChild(a);d.appendChild(h);f.appendChild(e);f.appendChild(d);document.body.appendChild(f);return f}
function Fq(a,b,c){var d=a.U(b,"orientation")||"horizontal",e=Q(Z(a,"anchor"),b)||b,f=a.U(b,"position"),h=!!a.U(b,"force-position"),k=a.U(b,"position-fixed"),d="horizontal"==d,l="bottomright"==f||"bottomleft"==f,m="topright"==f||"bottomright"==f,q,A;m&&l?(A=13,q=8):m&&!l?(A=12,q=9):!m&&l?(A=9,q=12):(A=8,q=13);var C=Vk(document.body),f=Vk(b);C!=f&&(A^=4);var M;d?(f=b.offsetHeight/2-12,M=new I(-12,b.offsetHeight+6)):(f=b.offsetWidth/2-6,M=new I(b.offsetWidth+6,-12));var R=Rk(c),f=Math.min(f,(d?R.height:
R.width)-24-6);6>f&&(f=6,d?M.f+=12-b.offsetHeight/2:M.b+=12-b.offsetWidth/2);R=null;h||(R=10);b=Z(a,"card-flip");a=Z(a,"card-reverse");Bd(c,b,m);Bd(c,a,l);R=yn(e,A,c,q,M,null,R);!h&&R&&(R&48&&(m=!m,A^=4,q^=4),R&192&&(l=!l,A^=1,q^=1),Bd(c,b,m),Bd(c,a,l),yn(e,A,c,q,M));k&&(e=parseInt(c.style.top,10),h=Li(document).f,zk(c,"position","fixed"),zk(c,"top",e-h+"px"));C&&(c.style.right="",e=Tk(c),e.left=e.left||parseInt(c.style.left,10),h=Ji(),c.style.left="",c.style.right=h.width-e.left-e.width+"px");e=
Q("yt-uix-card-body-arrow",c);h=Q("yt-uix-card-border-arrow",c);d=d?l?"top":"bottom":!C&&m||C&&!m?"left":"right";e.setAttribute("style","");h.setAttribute("style","");e.style[d]=f+"px";h.style[d]=f+"px";l=Q("yt-uix-card-arrow",c);m=Q("yt-uix-card-arrow-background",c);l&&m&&(c="right"==d?Rk(c).width-f-13:f+11,f=c/Math.sqrt(2),l.style.left=c+"px",l.style.marginLeft="1px",m.style.marginLeft=-f+"px",m.style.marginTop=f+"px")}
g.Hb=function(a){if(a=this.Ra(a)){var b=O(Z(this,"card")+hl(a));b&&(H(a,Z(this,"active")),H(b,Z(this,"card-visible")),co(b),this.g=null,b.cardTargetNode=null,b.cardRootNode=null,b.cardMask&&(Wi(b.cardMask),b.cardMask=null))}};
g.bh=function(a,b){var c=this.Ra(a);if(c){if(b){var d=Hq(this,c);if(!d)return;b instanceof ug?d.innerHTML=wg(b):fj(d,b)}F(c,Z(this,"active"))&&(c=Eq(this,a,c),Fq(this,a,c),bo(c),Gq(c))}};
g.isActive=function(a){return(a=this.Ra(a))?F(a,Z(this,"active")):!1};
function Hq(a,b){var c=b.cardContentNode;if(!c){var d=Z(a,"content"),e=Z(a,"card-content");(c=(c=a.U(b,"card-id"))?O(c):Q(d,b))||(c=document.createElement("div"));Ed(c,d,e);b.cardContentNode=c}return c}
function Gq(a){var b=a.cardMask;b||(b=document.createElement("iframe"),b.src='javascript:""',zd(b,["yt-uix-card-iframe-mask"]),a.cardMask=b);b.style.position=a.style.position;b.style.top=a.style.top;b.style.left=a.offsetLeft+"px";b.style.height=a.clientHeight+"px";b.style.width=a.clientWidth+"px";document.body.appendChild(b)}
;function Iq(){ip.call(this,"kbd-nav")}
var Jq;x(Iq,ip);ea(Iq);g=Iq.prototype;g.register=function(){kp(this,"keydown",this.ef);jp(this,"yt-uix-kbd-nav-move-in",this.Me);jp(this,"yt-uix-kbd-nav-move-in-to",this.jg);jp(this,"yt-uix-kbd-move-next",this.Ne);jp(this,"yt-uix-kbd-nav-move-to",this.yc)};
g.unregister=function(){lp(this,"keydown",this.ef);um(Jq)};
g.ef=function(a,b,c){var d=c.keyCode;if(a=S(a,Z(this)))switch(d){case 13:case 32:this.Me(a);break;case 27:c.preventDefault();c.stopImmediatePropagation();a:{for(c=Lh(a,"kbdNavMoveOut");!c;){c=S(a.parentElement,Z(this));if(!c)break a;c=Lh(c,"kbdNavMoveOut")}c=O(c);this.yc(c);Tj("yt-uix-kbd-nav-move-out-done",c)}break;case 40:case 38:if((b=c.target)&&F(a,Z(this,"list")))switch(d){case 40:this.Ne(b,a);break;case 38:d=document.activeElement==a,a=Kq(a),b=a.indexOf(b),0>b&&!d||(b=d?a.length-1:(a.length+
b-1)%a.length,a[b].focus(),Lq(this,a[b]))}c.preventDefault()}};
g.Me=function(a){var b=Lh(a,"kbdNavMoveIn"),b=O(b);Mq(this,a,b);this.yc(b)};
g.jg=function(a){var b;a:{var c=document;try{b=c&&c.activeElement;break a}catch(d){}b=null}Mq(this,b,a);this.yc(a)};
g.yc=function(a){if(a)if(pj(a))a.focus();else{var b=gj(a,function(a){return dj(a)?pj(a):!1});
b?b.focus():(a.setAttribute("tabindex","-1"),a.focus())}};
function Mq(a,b,c){b&&c&&(G(c,Z(a)),a=b.id,a||(a="kbd-nav-"+Math.floor(1E6*Math.random()+1),b.id=a),b=a,Kh&&c.dataset?c.dataset.kbdNavMoveOut=b:c.setAttribute("data-"+"kbdNavMoveOut".replace(/([A-Z])/g,"-$1").toLowerCase(),b))}
g.Ne=function(a,b){var c=document.activeElement==b,d=Kq(b),e=d.indexOf(a);0>e&&!c||(c=c?0:(e+1)%d.length,d[c].focus(),Lq(this,d[c]))};
function Lq(a,b){if(b){var c=sj(b,"LI");c&&(G(c,Z(a,"highlight")),Jq=X(b,"blur",w(function(a){H(a,Z(this,"highlight"));um(Jq)},a,c)))}}
function Kq(a){if("UL"!=a.tagName.toUpperCase())return[];a=Cc(Xi(a),function(a){return"LI"==a.tagName.toUpperCase()});
return Cc(Dc(a,function(a){return ao(a)?gj(a,function(a){return dj(a)?pj(a):!1}):!1}),function(a){return!!a})}
;function Nq(){ip.call(this,"tabs")}
x(Nq,ip);ea(Nq);Nq.prototype.register=function(){kp(this,"click",this.b,"tab");kp(this,"keydown",this.f,"tab")};
Nq.prototype.unregister=function(){lp(this,"click",this.b,"tab");lp(this,"keydown",this.f,"tab");Nq.m.unregister.call(this)};
Nq.prototype.b=function(a){if(!F(a,"disabled")){var b=this.Ra(a),c=Z(this,"selected"),d=this.U(b,"uix-tabs-selected-extra-class");if(b=Q(c,b)){var e=Oq(this,b);H(b,c);d&&H(b,d);co(e)}b=Oq(this,a);G(a,c);d&&G(a,d);bo(b);Tj("yt-uix-tabs-after-shown",a,b)}};
Nq.prototype.f=function(a,b,c){13==c.keyCode&&this.b(a)};
function Oq(a,b){var c=a.U(b,"uix-tabs-target-id");return O(c)}
;var Pq=window.yt&&window.yt.uix&&window.yt.uix.widgets_||{};r("yt.uix.widgets_",Pq,void 0);function Qq(a){a=a.ba();var b=Z(a);b in Pq||(a.register(),jp(a,"yt-uix-init-"+b,a.init),jp(a,"yt-uix-dispose-"+b,a.dispose),Pq[b]=a)}
;var Rq;function Sq(a){var b=O("error-msg");b&&("<"==a.charAt(0)?(fj(b,""),a=a.replace(/.*<body>/m,""),a=a.replace(/<\/body>.*/m,""),a=Si(Qh(hb(a))),b.appendChild(a)):-1!=a.indexOf("\n")?(fj(b,""),a=Oi("PRE",null,[a]),b.appendChild(a)):fj(b,a),$n(b.parentNode,!0))}
function Tq(){var a=O("error-msg");a&&$n(a.parentNode,!1)}
function Uq(a){Tj("editor-tab-select",a.id)}
function Vq(a){var b=S(a,"yt-uix-button-group");Wq(b);G(a,"yt-uix-button-active")}
function Wq(a){D(P("BUTTON","yt-uix-button",a),function(a){H(a,"yt-uix-button-active")})}
var Xq="artist contributor_image_url framestrip_url genre id label thumb_url title".split(" ");function Yq(a){return new Hm(a,Xq)}
function Zq(a,b){var c=a.media,d=Q("editor-thumb-time",a);c&&d&&(c=(c.end_ms-c.start_ms)*(c.duration_scale||1),c=Ge(c,b),fj(d,c))}
function $q(){var a=O("mediapicker-infobox");Ed(a,"infobox-visible","mediapicker-visible");D(Gi("infobox",a),function(a){H(a,"infobox-shown")})}
;function ar(a,b,c){Vp.call(this,a,b,c)}
x(ar,Vp);function br(){Xl.call(this);this.f=[]}
x(br,Xl);function cr(a,b){E(a.f,b)||(a.f.push(b),T(b,"finish",a.i,!1,a))}
br.prototype.remove=function(a){Jc(this.f,a)&&Fj(a,"finish",this.i,!1,this)};
br.prototype.G=function(){D(this.f,function(a){a.dispose()});
this.f.length=0;br.m.G.call(this)};
function dr(){br.call(this);this.g=0}
x(dr,br);dr.prototype.play=function(a){if(0==this.f.length)return!1;if(a||0==this.b)this.g=0,this.w();else if(1==this.b)return!1;this.ua("play");-1==this.b&&this.ua("resume");var b=-1==this.b&&!a;this.startTime=qa();this.endTime=null;this.b=1;D(this.f,function(c){b&&-1!=c.b||c.play(a)});
return!0};
dr.prototype.stop=function(a){D(this.f,function(b){0==b.b||b.stop(a)});
this.b=0;this.endTime=qa();this.ua("stop");this.h()};
dr.prototype.i=function(){this.g++;this.g==this.f.length&&(this.endTime=qa(),this.b=0,this.Rb(),this.h())};
function er(){br.call(this);this.g=0}
x(er,br);er.prototype.play=function(a){if(0==this.f.length)return!1;if(a||0==this.b)this.g<this.f.length&&0!=this.f[this.g].b&&this.f[this.g].stop(!1),this.g=0,this.w();else if(1==this.b)return!1;this.ua("play");-1==this.b&&this.ua("resume");this.startTime=qa();this.endTime=null;this.b=1;this.f[this.g].play(a);return!0};
er.prototype.stop=function(a){this.b=0;this.endTime=qa();if(a)for(a=this.g;a<this.f.length;++a){var b=this.f[a];0==b.b&&b.play();0==b.b||b.stop(!0)}else this.g<this.f.length&&this.f[this.g].stop(!1);this.ua("stop");this.h()};
er.prototype.i=function(){1==this.b&&(this.g++,this.g<this.f.length?this.f[this.g].play():(this.endTime=qa(),this.b=0,this.Rb(),this.h()))};function fr(a,b,c,d,e){Qp.call(this,b,c,d,e);this.element=a}
x(fr,Qp);fr.prototype.g=da;fr.prototype.Hd=function(){this.g();fr.m.Hd.call(this)};
fr.prototype.h=function(){this.g();fr.m.h.call(this)};
fr.prototype.w=function(){this.g();fr.m.w.call(this)};
function gr(a,b,c,d,e){if(2!=b.length||2!=c.length)throw Error("Start and end points must be 2D");fr.apply(this,arguments)}
x(gr,fr);gr.prototype.g=function(){var a;if(a=this.i)p(this.P)||(this.P=Vk(this.element)),a=this.P;this.element.style[a?"right":"left"]=Math.round(this.f[0])+"px";this.element.style.top=Math.round(this.f[1])+"px"};
function hr(a,b,c,d,e){if(2!=b.length||2!=c.length)throw Error("Start and end points must be 2D");fr.apply(this,arguments)}
x(hr,fr);hr.prototype.g=function(){if(this.i){var a=this.element,b=Math.round(this.f[0]),b=Math.max(b,0);Vk(a)?sf?a.scrollLeft=-b:rf&&L("8")?a.scrollLeft=b:a.scrollLeft=a.scrollWidth-b-a.clientWidth:a.scrollLeft=b}else this.element.scrollLeft=Math.round(this.f[0]);this.element.scrollTop=Math.round(this.f[1])};
function ir(a,b,c,d,e){fr.call(this,a,[b],[c],d,e)}
x(ir,fr);ir.prototype.g=function(){this.element.style.width=Math.round(this.f[0])+"px"};function jr(a,b,c){this.A=a||[];qq.call(this,null,b||bp.ba(),c);kr(this,this.A)}
x(jr,qq);jr.prototype.u=null;function kr(a,b){a.A=b;a.u=null;var c=lr(a);a.f.re(a.l(),c);a.Yb(c)}
function lr(a){return Dc(a.A,function(a,c){var b=this.b.M("DIV",{"class":this.f.la()+"-colorswatch",style:"background-color:"+a}),e;this.u&&this.u[c]?e=this.u[c]:"#"==a.charAt(0)?(e=Xe(a),e="RGB ("+[parseInt(e.substr(1,2),16),parseInt(e.substr(3,2),16),parseInt(e.substr(5,2),16)].join(", ")+")"):e=a;b.title=e;return b},a)}
;var mr={vc:!0},nr={ad_at:"adType",cpn:"clientPlaybackNonce",csn:"clientScreenNonce",is_nav:"isNavigation",yt_lt:"loadType",yt_ad:"isMonetized",yt_ad_pr:"prerollAllowed",yt_red:"isRedSubscriber",yt_vis:"isVisible",docid:"videoId",plid:"videoId"},or="ap c cver ei yt_fss yt_li".split(" "),pr=["isNavigation","isMonetized","prerollAllowed","isRedSubscriber","isVisible"],qr=w(Qb.clearResourceTimings||Qb.webkitClearResourceTimings||Qb.mozClearResourceTimings||Qb.msClearResourceTimings||Qb.oClearResourceTimings||
da,Qb);function rr(){var a=sr().info.yt_lt="hot_bg";tr().info_yt_lt=a;if(pd("csi_on_gel"))if("yt_lt"in nr){var b={},c=nr.yt_lt;E(pr,c)&&(a=!!a);b[c]=a;a=ur();c=Object.keys(b).join("");zq("info_"+c+"_"+a)||(b.clientActionNonce=a,hp("latencyActionInfo",b))}else E(or,"yt_lt")||nd(Error("Unknown label yt_lt logged with GEL CSI."))}
function vr(){var a=wr();if(a.aft)return a.aft;for(var b=B("TIMING_AFT_KEYS",["ol"]),c=b.length,d=0;d<c;d++){var e=a[b[d]];if(e)return e}return NaN}
function xr(){if(!pd("csi_on_gel")){var a=wr(),b=sr().info,c=a._start,d;for(d in a)if(0==d.lastIndexOf("_",0)&&u(a[d])){var e=d.slice(1);if(e in mr){var f=Dc(a[d],function(a){return Math.round(a-c)});
b["all_"+e]=f.join()}delete a[d]}e=!!b.ap;if(f=t("yt.timing.reportbuilder_")){if(f=f(a,b,void 0))yr(f,e),zr(void 0),qr(),Ar(!1,void 0),B("TIMING_ACTION")&&pc("PREVIOUS_ACTION",B("TIMING_ACTION")),pc("TIMING_ACTION","")}else{var h=B("CSI_SERVICE_NAME","youtube"),f={v:2,s:h,action:B("TIMING_ACTION",void 0)},k=b.srt;void 0!==a.srt&&delete b.srt;if(b.h5jse){var l=window.location.protocol+t("ytplayer.config.assets.js");(l=Qb.getEntriesByName?Qb.getEntriesByName(l)[0]:null)?b.h5jse=Math.round(b.h5jse-l.responseEnd):
delete b.h5jse}a.aft=vr();Br()&&"youtube"==h&&(rr(),h=a.vc,l=a.pbs,delete a.aft,b.aft=Math.round(l-h));for(var m in b)"_"!=m.charAt(0)&&(f[m]=b[m]);a.ps=Jb();b={};m=[];for(d in a)"_"!=d.charAt(0)&&(h=Math.round(a[d]-c),b[d]=h,m.push(d+"."+h));f.rt=m.join(",");(a=t("ytdebug.logTiming"))&&a(f,b);yr(f,e,void 0);bk(new If(b.aft+(k||0),void 0))}}}
function yr(a,b,c){if(pd("debug_csi_data")){var d=t("yt.timing.csiData");d||(d=[],r("yt.timing.csiData",d,void 0));d.push({page:location.href,time:new Date,args:a})}var d="",e;for(e in a)d+="&"+e+"="+a[e];a="/csi_204?"+d.substring(1);if(window.navigator&&window.navigator.sendBeacon&&b)try{window.navigator&&window.navigator.sendBeacon&&window.navigator.sendBeacon(a,"")||Yn(a,void 0)}catch(f){Yn(a,void 0)}else Yn(a);Ar(!0,c)}
function ur(){var a=sr().nonce;if(!a){var b;a:{if(window.crypto&&window.crypto.getRandomValues)try{var c=Array(16),d=new Uint8Array(16);window.crypto.getRandomValues(d);for(a=0;a<c.length;a++)c[a]=d[a];b=c;break a}catch(e){}b=Array(16);for(c=0;16>c;c++){d=qa();for(a=0;a<d%23;a++)b[c]=Math.random();b[c]=Math.floor(256*Math.random())}if(ce)for(c=1,d=0;d<ce.length;d++)b[c%16]=b[c%16]^b[(c-1)%16]/4^ce.charCodeAt(d),c++}c=[];for(d=0;d<b.length;d++)c.push("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-_".charAt(b[d]&
63));a=c.join("");sr().nonce=a}return a}
function wr(){return sr().tick}
function tr(){var a=sr();"gel"in a||(a.gel={});return a.gel}
function sr(){return t("ytcsi.data_")||zr(void 0)}
function zr(a){var b={tick:{},info:{}};r("ytcsi."+(a||"")+"data_",b,void 0);return b}
function Ar(a,b){r("yt.timing."+(b||"")+"pingSent_",a,void 0)}
function Br(){var a=wr(),b=a.pbr,c=a.vc,a=a.pbs;return b&&c&&a&&b<c&&c<a&&1==sr().info.yt_pvis}
;function Cr(a,b,c){ro.call(this,a,b,c);D(P("BUTTON",null,this.b),function(a){Y(this,a,"click",this.g)},this);
this.f=Qf(b,"ROTATE");this.vb()}
x(Cr,ro);Cr.prototype.g=function(a){a=sj(a.target,"BUTTON");var b=parseFloat(y(a,"relative-rotate"));b?Dr(this,b,!0):(b=parseFloat(y(a,"absolute-rotate")),Dr(this,b,!1))};
function Dr(a,b,c){b=parseInt(b,10);c&&(b+=parseInt(a.f.parameters.degrees,10));b%=360;b=0>360*b?b+360:b;a.f.parameters.degrees=b;a.f.enabled=0!=b;a.vb();so(a,"ROTATE",!0)}
Cr.prototype.vb=function(){var a=Q("rotate-"+parseInt(this.f.parameters.degrees,10),this.b);a?Vq(a):Wq(this.b)};var Er,Fr=null,Gr=null,Hr=null,Ir=null,Jr=null,Kr=null,Lr={},Mr=["left","middle","right"];function Nr(a,b){a=O(a);Go.call(this,a,b);this.B=Gi("subtarget",a)}
x(Nr,Go);Nr.prototype.i=function(a){return tj(a,function(a){return a.media},!0)};
function Or(a,b,c){return Fc(a.B,function(a){a=Tk(a);return b>=a.left&&b<a.left+a.width&&c>=a.top&&c<a.top+a.height},a)}
function Pr(a,b,c,d){return Or(a,c,d)}
function Qr(){zo.call(this)}
x(Qr,Tp);Qr.prototype.w=function(a,b){var c=new Nr(a,b);c.g=this;this.i.push(c);this.O&&Bo(this,c)};
Qr.prototype.ge=function(a){a=a.media;var b=Lr[a&&a.type];return b?Im(b,a):null};
Qr.prototype.od=function(a,b,c){if(J&&!L("9"))return Qr.m.od.call(this,a,b,c);"audio"==a.media.type&&Pk(b,Rk(c.currentTarget));a=Rk(b);b.style.position="absolute";b.style.left=c.b.pageX-a.width/2+"px";b.style.top=c.b.pageY-a.height/2+"px";return new pn(b)};
function Rr(){D(["video","image","audio","effect"],function(a){var b=Yq(a+"-drag-template");Lr[a]=b});
Lr["synthetic-video"]=Lr.effect;Lr.transition=Lr.effect;Fr=new Qr;Gr=new Qr;Hr=new Qr;Ir=new Qr;Jr=new Qr;Kr=new Qr;Ao(Fr,Hr);Ao(Fr,Ir);Ao(Fr,Kr);Ao(Gr,Hr);Ao(Gr,Ir);Ao(Hr,Hr);Ao(Hr,Ir);Ao(Ir,Hr);Ao(Ir,Ir);Ao(Jr,Kr);Ao(Kr,Kr);Sr(Fr,!1);Sr(Gr,!1);Sr(Hr,!0);Sr(Ir,!0);Sr(Jr,!1);Sr(Kr,!0)}
function Sr(a,b){a&&(a.init(),a.B=Pr,T(a,"dragstart",Tr),T(a,"dragend",Ur),b&&(T(a,"dragover",Vr),T(a,"dragout",Wr),T(a,"drop",Xr)))}
function Tr(a){G(a.xc.element,"drag-from")}
function Ur(a){H(a.xc.element,"drag-from")}
function Vr(a){var b=a.rd.element;a=Yr(a);zd(b,a)}
function Wr(a){a=a.rd.element;var b=yd(a),b=Cc(b,function(a){return 0==a.lastIndexOf("drag-",0)});
Ad(a,b)}
function Yr(a){var b=a.xc.element.media,c=b.role,d=b.type;"original"==c&&"synthetic-video"==d&&(d=Rf(b)?"text":"effect");var e=["drag-over","drag-"+c,"drag-"+d];a.oc&&D(Mr,function(b){F(a.oc,b)&&e.push("drag-"+b)});
return e}
function Xr(a){Wr(a);var b=null;a.oc&&(b=Fc(yd(a.oc),pa(E,Mr)));Er(a.xc.element,a.rd.element,b)}
function Zr(a){"video"==a.media.type?Fr.w(a):Gr.w(a)}
function $r(a){a.media&&"video"==a.media.type?Hr.w(a):Ir.w(a)}
function as(a){a.media&&"video"==a.media.type?Up(Hr,a):Up(Ir,a)}
;function bs(a,b,c,d,e,f){Vp.call(this,f?f+" picker modal-dialog":"picker modal-dialog",!0,c);c=a.search(md);b:{for(f=0;0<=(f=a.indexOf("protocol",f))&&f<c;){var h=a.charCodeAt(f-1);if(38==h||63==h)if(h=a.charCodeAt(f+8),!h||61==h||38==h||35==h)break b;f+=9}f=-1}if(!(0>f)){h=a.indexOf("&",f);if(0>h||h>c)h=c;f+=9;ib(a.substr(f,h-f))}this.u=wb();this.W=wb();c=pi(pi(new ai(a),"rpctoken",this.W),"rpcService",this.u);bi(c,"https");this.qb=c.toString();this.jb&&(this.jb.src=this.qb);this.zb=d;this.yb=e;
p(void 0)?d=void 0:p(d)||p(e)?d=!0:(d=qi(ri(a),"hostId"),kk||(kk=new Yh("DocVerse fusiontables geo geowiki gm gmail-gadget gws hotpot jointly presentations pwa sites templates trix trix-copy-sheet webstore".split(" "))),d=!kk.contains(d));this.Wa=d;b&&(qi(ri(a),"hostId"),b="true"==qi(ri(this.qb),"grugl")?gk:fk,d=this.b,hk(d)||(d=d||Ci(document),e=d.createElement("script"),e.src=Ld(b),e.type="text/javascript",d.b.body.appendChild(e)));b=null;d=a.indexOf("/picker?");-1<d?b=a.substring(0,d+8-1):fb(a,
"/picker")&&(b=a);b&&this.setRelayUrl(b+"/resources/rpc_relay.html");this.he=!1;this.f=null;this.ia&&(this.f?(a=this.f,a.j=this.ia,dq(a)):this.ia.innerHTML=wg(zg),V(this.ia,!!this.f))}
x(bs,ar);g=bs.prototype;g.qb="";g.jb=null;g.Wc=!1;g.Se=!1;g.Bb=da;g.da=function(){bs.m.da.call(this);var a=this.fc(),b=W(this),c=new Ul(a);Vb(b,c);b.H(c,"mousewheel",w(nn,void 0,a)).H(a,"scroll",w(nn,void 0,a))};
g.hb=function(a){bs.m.hb.call(this,a);this.jb=this.b.M("IFRAME",{id:this.u,name:this.u,"class":"picker-frame",src:cs(this),onload:w(this.Tg,this),frameBorder:"0"});this.mb().appendChild(this.jb);G(this.l(),"picker-dialog");this.jb.src=this.qb;ds(this,w(function(a){a.setAuthToken(this.u,this.W)},this));
(a=qi(ri(this.qb),"title"))&&this.setTitle(a)};
function cs(a){return J&&L("7")&&0==a.qb.lastIndexOf("https",0)?"https://about:blank":rk}
g.Tg=function(){this.jb.src!=cs(this)&&(this.Wc=!0,W(this).Va(uj(this.b),"keydown",this.Kd),oj(this.jb,!0),this.isVisible()&&this.focus())};
g.Kd=function(a){27==a.keyCode&&(this.Ga(!1),this.Bb({action:"cancel"}),a.stopPropagation(),a.preventDefault())};
function ds(a,b){var c=a.b;jk(function(){b(uj(c).gadgets.rpc)},c)}
function es(a,b){a.Bb=b;ds(a,w(function(a){a.register(this.u,w(this.Ug,this))},a))}
g.Ug=function(a){var b=a.action;"loaded"==b&&(this.Se=!0,fs(this,new yc(this.isVisible())),gs(this),this.mc=!1,this.ta&&V(this.ta,this.mc));"picked"!=b&&"cancel"!=b||this.Ga(!1);this.Bb(a)};
function gs(a){a.aa&&fs(a,new xc(a.aa,window.location.protocol+"//"+window.location.host))}
g.setRelayUrl=function(a){ds(this,w(function(b){b.setRelayUrl(this.u,a)},this))};
function fs(a,b){ds(a,w(function(a){a.call(this.u,"picker",null,b)},a))}
g.Ld=function(){var a=Ni(this.b.b)||window;if("true"==qi(ri(this.qb),"shadeDialog")){var b=al($p(this)),c=Ji(a),a=c.width-80,c=c.height-40;b&&(a-=b.left?b.left:0,a-=b.right?b.right:0,c-=b.top?b.top:0,c-=b.bottom?b.bottom:0);a=new Ha(0<a?a:0,0<c?c:0)}else{var b=this.zb,d;b?(b=Math.max(320,Math.min(1051,b)),c=this.yb,c||(c=Ji(a),c=.85*c.height),d=Math.max(320,Math.min(650,c))):(c=Ji(a),b=.618*c.width,d=b<c.height?Math.round(Math.max(320,Math.min(650,.85*b))):Math.round(Math.max(320,Math.min(650,.85*
c.height))),b=Math.round(d/.618));c=Ji(a);b=Math.min(b,Math.max(c.width,320));d=Math.min(d,Math.max(c.height,320));a=new Ha(b,d)}Pk(this.mb(),a);this.Gc()};
g.Gc=function(){if("true"==qi(ri(this.qb),"shadeDialog")){var a=Rk(this.l()),a=Math.floor(Ji(uj(this.b)).width/2-a.width/2),b=al($p(this));if(b){var c;c=0+(b.left?b.left:0);c+=b.right?b.right:0;a=Math.floor(a-c/2)}a=0<a?a:0;b=Li(this.b.b).f;Fk(this.l(),a,b)}else bs.m.Gc.call(this)};
g.Ga=function(a){if(a!=this.isVisible()&&this.Wa){var b=uj(this.b);a?(this.Ld(),W(this).H(b,"resize",this.Ld),this.Wc||W(this).H(b,"keydown",this.Kd)):(W(this).Va(b,"resize",this.Ld),this.Wc||W(this).Va(b,"keydown",this.Kd))}bs.m.Ga.call(this,a);fs(this,new yc(a))};
g.focus=function(){bs.m.focus.call(this);if(this.jb&&this.Wc)try{this.jb.focus()}catch(a){}};function is(a,b){$l.call(this,a);this.f=b||null;W(this).H(this,"action",this.ug)}
x(is,$l);g=is.prototype;g.Dc=function(){return!1};
g.da=function(){is.m.da.call(this);this.f&&this.f.hb(this.l());this.l().unselectable="on"};
g.G=function(){is.m.G.call(this);this.f&&(this.f.dispose(),this.f=null)};
g.focus=function(){this.f&&this.f.l().focus()};
g.ug=function(a){a.stopPropagation();this.dispatchEvent("change")};
function js(a,b){var c=new jr(b,null,a.b);vq(c,5);c.Ma|=32;var d=a.w?a.w.length:0;if(c.ga&&!a.ga)throw Error("Component already rendered");if(0>d||d>(a.w?a.w.length:0))throw Error("Child component index out of bounds");a.i&&a.w||(a.i={},a.w=[]);if(c.h==a){var e=c.getId();a.i[e]=c;Jc(a.w,c)}else Ua(a.i,c.getId(),c);dm(c,a);Oc(a.w,d,0,c);c.ga&&a.ga&&c.h==a?(e=a.mb(),d=e.childNodes[d]||null,d!=c.l()&&e.insertBefore(c.l(),d)):a.ga&&!c.ga&&c.j&&c.j.parentNode&&1==c.j.parentNode.nodeType&&c.da();a.f=c;
a.ga&&a.f.hb(a.l())}
var ks="#ffffff #cccccc #c0c0c0 #999999 #666666 #333333 #000000 #ffcccc #ff6666 #ff0000 #cc0000 #990000 #660000 #330000 #ffcc99 #ff9966 #ff9900 #ff6600 #cc6600 #993300 #663300 #ffff99 #ffff66 #ffcc66 #ffcc33 #cc9933 #996633 #663333 #ffffcc #ffff33 #ffff00 #ffcc00 #999900 #666600 #333300 #99ff99 #66ff99 #33ff33 #33cc00 #009900 #006600 #003300 #99ffff #33ffff #66cccc #00cccc #339999 #336666 #003333 #ccffff #66ffff #33ccff #3366ff #3333ff #000099 #000066 #ccccff #9999ff #6666cc #6633ff #6600cc #333399 #330099 #ffccff #ff99ff #cc66cc #cc33cc #993399 #663366 #330033".split(" ");function ls(a,b){$l.call(this,a);this.f=new Ln;this.zb=b||ya;T(this.f,"change",this.Ce,!1,this)}
x(ls,$l);g=ls.prototype;g.Kc=!1;g.Fd=!1;g.Xa=10;g.Ke=0;g.M=function(){ls.m.M.call(this);var a=this.b.M("DIV","goog-slider-horizontal");this.ja(a)};
g.ja=function(a){ls.m.ja.call(this,a);G(a,"goog-slider-horizontal");a=this.l();var b=P(null,"goog-slider-thumb",a)[0];b||(b=this.b.M("DIV","goog-slider-thumb"),lk(b,"button"),a.appendChild(b));this.g=this.A=b;lk(this.l(),"slider");ms(this)};
g.da=function(){ls.m.da.call(this);this.u=new pn(this.g);this.C=new pn(this.A);this.u.A=!1;this.C.A=!1;this.u.wc=this.C.wc=da;this.ca=new Ml(this.l());W(this).H(this.u,"beforedrag",this.xe).H(this.C,"beforedrag",this.xe).H(this.u,["start","end"],this.De).H(this.C,["start","end"],this.De).H(this.ca,"key",this.Bf).H(this.l(),"click",this.Ae).H(this.l(),"mousedown",this.Ae);this.W||(this.W=new Ul(this.l()));W(this).H(this.W,"mousewheel",this.If);this.l().tabIndex=0;ns(this)};
g.ka=function(){ls.m.ka.call(this);Yb(this.u,this.C,this.ca,this.W)};
g.xe=function(a){var b=a.b==this.u?this.g:this.A,c;c=a.left/(this.l().clientWidth-b.offsetWidth)*(os(this)-ps(this))+ps(this);c=a.b==this.u?Math.min(Math.max(c,ps(this)),On(this.f)+Qn(this.f)):Math.min(Math.max(c,On(this.f)),os(this));qs(this,b,c)};
g.De=function(a){var b="start"==a.type;Bd(this.l(),"goog-slider-dragging",b);Bd(a.target.handle,"goog-slider-thumb-dragging",b);a=a.b==this.u;b?(this.dispatchEvent("k"),this.dispatchEvent(a?"g":"i")):(this.dispatchEvent("l"),this.dispatchEvent(a?"h":"j"))};
g.Bf=function(a){var b=!0;switch(a.keyCode){case 36:rs(this,ps(this));break;case 35:rs(this,os(this));break;case 33:ss(this,this.Xa);break;case 34:ss(this,-this.Xa);break;case 37:var c=-1;ss(this,a.shiftKey?c*this.Xa:c*this.ub);break;case 40:ss(this,a.shiftKey?-this.Xa:-this.ub);break;case 39:c=1;ss(this,a.shiftKey?c*this.Xa:c*this.ub);break;case 38:ss(this,a.shiftKey?this.Xa:this.ub);break;default:b=!1}b&&a.preventDefault()};
g.Ae=function(a){this.l().focus&&this.l().focus();var b=a.target;ej(this.g,b)||ej(this.A,b)||(b="click"==a.type,b&&qa()<this.Ke+1E3||(b||(this.Ke=qa()),this.Fd?rs(this,ts(this,a)):(this.Pd(a),this.T=us(this,ts(this,a)),this.yb=this.za>this.T.offsetLeft+this.T.offsetWidth,a=Ei(this.l()),W(this).H(a,"mouseup",this.af,!0).H(this.l(),"mousemove",this.Pd),this.O||(this.O=new Yl(200),W(this).H(this.O,"tick",this.Ee)),this.Ee(),this.O.start())))};
g.If=function(a){ss(this,(0<a.detail?-1:1)*this.ub);a.preventDefault()};
g.Ee=function(){var a,b=this.za,c=this.T.offsetLeft;this.yb?b>c+this.T.offsetWidth&&(a=vs(this,this.T)+this.Xa):b<c&&(a=vs(this,this.T)-this.Xa);p(a)&&qs(this,this.T,a)};
g.af=function(){this.O&&this.O.stop();var a=Ei(this.l());W(this).Va(a,"mouseup",this.af,!0).Va(this.l(),"mousemove",this.Pd)};
g.Pd=function(a){this.za=Mk(a,this.l()).b};
function ts(a,b){var c=ps(a),d=os(a),e=a.g.offsetWidth,f=a.l().clientWidth-e,e=Mk(b,a.l()).b-e/2;return(d-c)*e/f+c}
function vs(a,b){if(b==a.g)return On(a.f);if(b==a.A)return On(a.f)+Qn(a.f);throw Error("Illegal thumb element. Neither minThumb nor maxThumb");}
function ss(a,b){Math.abs(b)<a.f.Ua&&(b=(0<b?1:0>b?-1:b)*a.f.Ua);var c=vs(a,a.g)+b,d=vs(a,a.A)+b,c=Od(c,ps(a),os(a)-0),d=Od(d,ps(a)+0,os(a));ws(a,c,d-c)}
function qs(a,b,c){var d=Nn(a.f,c);c=b==a.g?d:On(a.f);b=b==a.A?d:On(a.f)+Qn(a.f);c>=ps(a)&&b>=c+0&&os(a)>=b&&ws(a,c,b-c)}
function ws(a,b,c){ps(a)<=b&&b<=os(a)-c&&0<=c&&c<=os(a)-b&&(b!=On(a.f)||c!=Qn(a.f))&&(a.f.Db=!0,Pn(a.f,0),Mn(a.f,b),Pn(a.f,c),a.f.Db=!1,a.Ce())}
function ps(a){a=a.f;return Nn(a,a.Ta)}
function os(a){a=a.f;return Nn(a,a.Ia)}
function us(a,b){return b<=On(a.f)+Qn(a.f)/2?a.g:a.A}
g.Ce=function(){ns(this);ms(this);this.dispatchEvent("change")};
function ns(a){var b;if(a.g&&!a.Kc){b=xs(a,vs(a,a.g));var c=xs(a,vs(a,a.A));a.g.style.left=b.b+"px";a.A.style.left=c.b+"px";a.B&&(b=ys(b.b,c.b,a.g.offsetWidth),a.B.style.left=b.offset+"px",a.B.style.width=b.size+"px")}}
function ys(a,b,c){var d=Math.ceil(c/2);return{offset:a+d,size:Math.max(b-a+c-2*d,0)}}
function xs(a,b){var c=new I;if(a.g){var d=ps(a),e=os(a);c.b=Math.round((b==d&&d==e?0:(b-d)/(e-d))*(a.l().clientWidth-a.g.offsetWidth));c.f=a.g.offsetTop}return c}
function rs(a,b){b=Od(b,ps(a),os(a));a.Kc&&(a.aa.stop(!0),a.aa.dispose());var c=new dr,d=us(a,b),e=On(a.f),f=Qn(a.f),h=vs(a,d),k=xs(a,h),l=a.f.Ua;Math.abs(b-h)<l&&(b=Od(h+(b>h?l:-l),ps(a),os(a)));qs(a,d,b);h=xs(a,vs(a,d));k=new gr(d,[k.b,k.f],[h.b,d.offsetTop],100);k.i=!1;cr(c,k);a.B&&(k=xs(a,e),l=xs(a,e+f),e=k,f=l,d==a.g?e=h:f=h,d=ys(k.b,l.b,a.g.offsetWidth),e=ys(e.b,f.b,a.g.offsetWidth),h=new gr(a.B,[d.offset,a.B.offsetTop],[e.offset,a.B.offsetTop],100),d=new ir(a.B,d.size,e.size,100),h.i=!1,d.i=
!1,cr(c,h),cr(c,d));a.aa=c;W(a).H(c,"end",a.rf);a.Kc=!0;c.play(!1)}
g.rf=function(){this.Kc=!1;this.dispatchEvent("m")};
g.G=function(){ls.m.G.call(this);this.O&&this.O.dispose();delete this.O;this.aa&&this.aa.dispose();delete this.aa;delete this.g;delete this.A;this.B&&delete this.B;this.f.dispose();delete this.f;this.ca&&(this.ca.dispose(),delete this.ca);this.W&&(this.W.dispose(),delete this.W);this.u&&(this.u.dispose(),delete this.u);this.C&&(this.C.dispose(),delete this.C)};
g.ub=1;function ms(a){var b=a.l();b&&(mk(b,"valuemin",ps(a)),mk(b,"valuemax",os(a)),mk(b,"valuenow",On(a.f)),mk(b,"valuetext",a.zb(On(a.f))||""))}
g.isEnabled=function(){return!0};function zs(a,b){Ub.call(this);this.w=this.i=a;this.Z=b;this.A=!1;this.f={};this.Wa=this.T=null;this.W=new N;Vb(this,this.W);this.h={};this.C=this.xb=this.g=this.bc=this.b=null;this.aa=!1;this.P=this.u=this.B=this.R=null;this.Kb={};this.jf=["onReady"];this.Da=new Aq(this);Vb(this,this.Da);this.zb=null;this.Vd=NaN;this.za={};As(this);this.bb("onDetailedError",w(this.Eg,this));this.bb("onTabOrderChange",w(this.pf,this));this.bb("onTabAnnounce",w(this.Wd,this));this.bb("WATCH_LATER_VIDEO_ADDED",w(this.Ig,
this));this.bb("WATCH_LATER_VIDEO_REMOVED",w(this.Jg,this));Hg||(this.bb("onMouseWheelCapture",w(this.Cg,this)),this.bb("onMouseWheelRelease",w(this.Dg,this)));this.bb("onAdAnnounce",w(this.Wd,this));this.O=new Aq(this);Vb(this,this.O);this.Ab=!1;this.yb=null}
x(zs,Ub);var Bs=["drm.unavailable","fmt.noneavailable","html5.missingapi","html5.unsupportedads","html5.unsupportedlive"];g=zs.prototype;g.getId=function(){return this.Z};
g.Sd=function(a,b){this.L||(Cs(this,a),Ds(this,b),this.A&&Es(this))};
function Cs(a,b){a.bc=b;a.b=b.clone();a.g=a.b.attrs.id||a.g;"video-player"==a.g&&(a.g=a.Z,a.b.attrs.id=a.Z);a.w.id==a.g&&(a.g+="-player",a.b.attrs.id=a.g);a.b.args.enablejsapi="1";a.b.args.playerapiid=a.Z;a.xb||(a.xb=Fs(a,a.b.args.jsapicallback||"onYouTubePlayerReady"));a.b.args.jsapicallback=null;var c=a.b.attrs.width;c&&Qk(a.w,Number(c)||c);if(c=a.b.attrs.height)a.w.style.height=Gk(Number(c)||c,!0)}
g.sf=function(){return this.bc};
function Es(a){a.b.loaded||(a.b.loaded=!0,"0"!=a.b.args.autoplay?a.f.loadVideoByPlayerVars(a.b.args):a.f.cueVideoByPlayerVars(a.b.args))}
function Gs(a){if(!p(a.b.disable.flash)){var b=a.b.disable,c;c=Kg(Jg.ba(),a.b.minVersion);b.flash=!c}return!a.b.disable.flash}
function Hs(a,b){if((!b||(5!=(wc[b.errorCode]||5)?0:-1!=Bs.indexOf(b.errorCode)))&&Gs(a)){var c=Is(a);c&&c.stopVideo&&c.stopVideo();var d=a.b;c&&c.getUpdatedConfigurationData&&(c=c.getUpdatedConfigurationData(),d=vc(c));d.args.autoplay=1;d.args.html5_unavailable="1";Cs(a,d);Ds(a,"flash")}}
function Ds(a,b){if(!a.L){if(!b){var c;if(!(c=!a.b.html5&&Gs(a))){if(!p(a.b.disable.html5)){var d;c=!0;void 0!=a.b.args.deviceHasDisplay&&(c=a.b.args.deviceHasDisplay);if(2.2==Lg)d=!0;else{a:{var e=c;c=t("yt.player.utils.videoElement_");c||(c=document.createElement("VIDEO"),r("yt.player.utils.videoElement_",c,void 0));try{if(c.canPlayType)for(var e=e?Fm:Gm,f=0;f<e.length;f++)if(c.canPlayType(e[f])){d=null;break a}d="fmt.noneavailable"}catch(h){d="html5.missingapi"}}d=!d}d&&(d=Js(a)||a.b.assets.js);
a.b.disable.html5=!d;d||(a.b.args.html5_unavailable="1")}c=!!a.b.disable.html5}b=c?Gs(a)?"flash":"unsupported":"html5"}("flash"==b?a.fh:a.gh).call(a)}}
function Js(a){var b=!0,c=Is(a);c&&a.b&&(a=a.b,b=y(c,"version")==a.assets.js);return b&&!!t("yt.player.Application.create")}
g.gh=function(){if(!this.aa){var a=Js(this);if(a&&"html5"==Ks(this))this.C="html5",this.A||this.Vb();else if(Ls(this),this.C="html5",a&&this.B)this.i.appendChild(this.B),this.Vb();else{this.b.loaded=!0;var b=!1;this.R=w(function(){b=!0;var a=this.i,d=this.b.clone();t("yt.player.Application.create")(a,d);this.Vb()},this);
this.aa=!0;a?this.R():(zl(this.b.assets.js,this.R),Bl(this.b.assets.css),Ms(this)&&!b&&r("yt.player.Application.create",null,void 0))}}};
g.fh=function(){var a=this.b.clone();if(!this.u){var b=Is(this);b&&(this.u=document.createElement("SPAN"),this.u.tabIndex=0,Bq(this.Da,this.u,"focus",this.Oe),this.P=document.createElement("SPAN"),this.P.tabIndex=0,Bq(this.Da,this.P,"focus",this.Oe),b.parentNode&&b.parentNode.insertBefore(this.u,b),Vi(this.P,b))}a.attrs.width=a.attrs.width||"100%";a.attrs.height=a.attrs.height||"100%";if("flash"==Ks(this))this.C="flash",this.A||this.Vb();else{Ls(this);this.C="flash";this.b.loaded=!0;var b=Jg.ba(),
c=(-1<b.h.indexOf("Gnash")&&-1==b.h.indexOf("AVM2")||9==b.b&&1==b.f||9==b.b&&0==b.f&&1==b.g?0:9<=b.b)||-1<navigator.userAgent.indexOf("Sony/COM2")&&!Kg(b,9,1,58)?a.url:a.urlV9As2;window!=window.top&&document.referrer&&(a.args.framer=document.referrer.substring(0,128));b=this.i;if(c){var b=v(b)?Fi(b):b,d=Wa(a.attrs);d.tabindex=0;var e=Wa(a.params);e.flashvars=be(a.args);if(Kb){d.classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000";e.movie=c;var a=document.createElement("object"),f;for(f in d)a.setAttribute(f,
d[f]);for(var h in e)f=document.createElement("param"),f.setAttribute("name",h),f.setAttribute("value",e[h]),a.appendChild(f)}else{d.type="application/x-shockwave-flash";d.src=c;a=document.createElement("embed");a.setAttribute("name",d.id);for(var k in d)a.setAttribute(k,d[k]);for(var l in e)a.setAttribute(l,e[l])}h=document.createElement("div");h.appendChild(a);b.innerHTML=h.innerHTML}this.Vb()}};
g.Oe=function(){Is(this).focus()};
function Is(a){var b=O(a.g);!b&&a.w&&a.w.querySelector&&(b=a.w.querySelector("#"+a.g));return b}
g.Vb=function(){if(!this.L){var a=Is(this),b=!1;try{a&&a.getApiInterface&&a.getApiInterface()&&(b=!0)}catch(f){}if(b)if(this.aa=!1,a.isNotServable&&a.isNotServable(this.b.args.video_id))Hs(this);else{As(this);this.A=!0;a=Is(this);a.addEventListener&&(this.T=Ns(this,a,"addEventListener"));a.removeEventListener&&(this.Wa=Ns(this,a,"removeEventListener"));for(var b=a.getApiInterface(),b=b.concat(a.getInternalApiInterface()),c=0;c<b.length;c++){var d=b[c];this.f[d]||(this.f[d]=Ns(this,a,d))}for(var e in this.h)this.T(e,
this.h[e]);Es(this);this.xb&&this.xb(this.f);this.W.Eb("onReady",this.f)}else this.Vd=Zd(w(this.Vb,this),50)}};
function Ns(a,b,c){var d=b[c];return function(){try{return a.zb=null,d.apply(b,arguments)}catch(e){"Bad NPObject as private data!"!=e.message&&"sendAbandonmentPing"!=c&&(e.message+=" ("+c+")",a.zb=e,nd(e,"WARNING"))}}}
function As(a){a.A=!1;if(a.Wa)for(var b in a.h)a.Wa(b,a.h[b]);for(var c in a.za)window.clearTimeout(parseInt(c,10));a.za={};a.T=null;a.Wa=null;for(var d in a.f)a.f[d]=null;a.f.addEventListener=w(a.bb,a);a.f.removeEventListener=w(a.Vg,a);a.f.destroy=w(a.dispose,a);a.f.getLastError=w(a.tf,a);a.f.getPlayerType=w(a.uf,a);a.f.getCurrentVideoConfig=w(a.sf,a);a.f.loadNewVideoConfig=w(a.Sd,a);a.f.isReady=w(a.Rf,a)}
g.Rf=function(){return this.A};
g.bb=function(a,b){if(!this.L){var c=Fs(this,b);if(c){if(!E(this.jf,a)&&!this.h[a]){var d=Os(this,a);this.T&&this.T(a,d)}this.W.subscribe(a,c);"onReady"==a&&this.A&&Zd(pa(c,this.f),0)}}};
g.Vg=function(a,b){if(!this.L){var c=Fs(this,b);c&&Vh(this.W,a,c)}};
function Fs(a,b){var c=b;if("string"==typeof b){if(a.Kb[b])return a.Kb[b];c=function(){var a=t(b);a&&a.apply(n,arguments)};
a.Kb[b]=c}return c?c:null}
function Os(a,b){var c="ytPlayer"+b+a.Z;a.h[b]=c;n[c]=function(c){var d=Zd(function(){if(!a.L){a.W.Eb(b,c);var e=a.za,h=String(d);h in e&&delete e[h]}},0);
Ua(a.za,String(d),!0)};
return c}
g.pf=function(a){a=a?cj:bj;for(var b=a(document.activeElement);b&&(1!=b.nodeType||b==this.u||b==this.P||(b.focus(),b!=document.activeElement));)b=a(b)};
g.Wd=function(a){Tj("a11y-announce",a)};
g.Eg=function(a){Hs(this,a)};
g.Ig=function(a){Tj("WATCH_LATER_VIDEO_ADDED",a)};
g.Jg=function(a){Tj("WATCH_LATER_VIDEO_REMOVED",a)};
g.Cg=function(){this.Ab||(Ig?(this.yb=Li(document),Bq(this.O,window,"scroll",this.Sg),Bq(this.O,this.i,"touchmove",this.Qg)):(Bq(this.O,this.i,"mousewheel",this.Qe),Bq(this.O,this.i,"wheel",this.Qe)),this.Ab=!0)};
g.Dg=function(){Cq(this.O);this.Ab=!1};
g.Qe=function(a){a=a||window.event;a.returnValue=!1;a.preventDefault&&a.preventDefault()};
g.Sg=function(){window.scrollTo(this.yb.b,this.yb.f)};
g.Qg=function(a){a.preventDefault()};
g.uf=function(){return this.C||Ks(this)};
g.tf=function(){return this.zb};
function Ks(a){return(a=Is(a))?"div"==a.tagName.toLowerCase()?"html5":"flash":null}
function Ls(a){var b="dcp";Qb.mark&&(0==b.lastIndexOf("mark_",0)||(b="mark_"+b),Qb.mark(b));var b=wr(),c=Jb();b.dcp&&(b._dcp=b._dcp||[b.dcp],b._dcp.push(c));b.dcp=c;tr().tick_dcp=void 0;Jb();pd("csi_on_gel")?(b=ur(),zq("tick_dcp_"+b)||hp("latencyActionTicked",{tickName:"dcp",clientActionNonce:b},void 0),b=!0):b=!1;if(!b&&!t("yt.timing.pingSent_")&&(c=B("TIMING_ACTION",void 0),b=wr(),t("yt.timing.ready_")&&c&&b._start&&vr())){var c=!0,d=B("TIMING_WAIT",[]);if(d.length)for(var e=0,f=d.length;e<f;++e)if(!(d[e]in
b)){c=!1;break}c&&xr()}a.cancel();As(a);a.C=null;a.b&&(a.b.loaded=!1);b=Is(a);"html5"==Ks(a)?Js(a)||!Ms(a)?a.B=b:(b&&b.destroy&&b.destroy(),a.B=null):b&&b.destroy&&b.destroy();Ui(a.i);Cq(a.Da);a.u=null;a.P=null}
g.cancel=function(){if(this.R){var a=this.R;this.b.assets.js&&a&&(a=""+ka(a),(a=xl[a])&&Wj(a))}window.clearTimeout(this.Vd);this.aa=!1};
g.G=function(){Ls(this);if(this.B&&this.b)try{this.B.destroy()}catch(b){nd(b)}this.Kb=null;for(var a in this.h)n[this.h[a]]=null;this.bc=this.b=this.f=null;delete this.i;delete this.w;zs.m.G.call(this)};
function Ms(a){return a.b&&a.b.args&&a.b.args.fflags?-1!=a.b.args.fflags.indexOf("player_destroy_old_version=true"):!1}
;function Ps(a){var b,c,d;b=void 0===b?{}:b;c=void 0===c?"":c;d=void 0===d?window:d;d=d.location;a=jd(ld([a],b))+c;a=a instanceof af?a:ef(a);d.href=cf(a)}
function Qs(a,b,c){b=void 0===b?{}:b;c=void 0===c?!1:c;var d=B("EVENT_ID");d&&(b.ei||(b.ei=d));if(b){var d=a,e=B("VALID_SESSION_TEMPDATA_DOMAINS",[]),f=hd(gd(window.location.href)[3]||null);f&&e.push(f);f=hd(gd(d)[3]||null);if(E(e,f)||!f&&0==d.lastIndexOf("/",0))if(pd("autoescape_tempdata_url")&&(e=document.createElement("a"),Mh(e,d),d=e.href),d){var f=gd(d),d=f[5],e=f[6],f=f[7],h="";d&&(h+=d);e&&(h+="?"+e);f&&(h+="#"+f);d=h;e=d.indexOf("#");if(d=0>e?d:d.substr(0,e)){if(b.itct||b.ved)(e=b.csn)||(e=
qc("client-screen-nonce"))||(e=qc("EVENT_ID")),b.csn=e;d="ST-"+yb(d).toString(36);e=b?be(b):"";nc.set(""+d,e,5,"/","youtube.com");b&&(b=b.itct||b.ved,d=t("yt.logging.screen.storeParentElement"),b&&d&&d(new Mb))}}}if(c)return!1;(window.ytspf||{}).enabled?spf.navigate(a):Ps(a);return!0}
;function Rs(a,b,c,d,e){$l.call(this);this.Y=a;this.f=b;this.f.addEventListener("onStateChange",w(this.Hg,this));this.f.addEventListener("onVideoProgress",w(this.Rg,this));this.aa=c||0;this.za=d||0;this.u=null;this.T=!1;this.g=this.cb=null;this.pb=new Rb;this.O=null;this.R=!1;this.C=-1;this.A=Q("timeline-playhead-time",this.mb());this.B=null;this.W=!!e}
x(Rs,$l);g=Rs.prototype;g.M=function(){this.ja(this.b.M("DIV","timeline-playhead"))};
g.ja=function(a){Rs.m.ja.call(this,a);co(this.l())};
g.da=function(){Rs.m.da.call(this);this.g=new pn(this.l());this.g.C=Math.pow(5,2);this.u&&(this.g.B=this.u);Ss(this);var a=W(this);a.H(this.g,"start",this.xg);a.H(this.g,"end",this.wg);a.H(this.g,"drag",this.yg);W(this).H(this.Y,"d",this.Mg)};
g.ka=function(){Rs.m.ka.call(this);xk(W(this))};
g.show=function(){this.R=!1;this.Ib()};
g.Ib=function(){var a=this.f.getPlayerState?this.f.getPlayerState():null,b=Ts(this);Us(this,a,b,!1);Ss(this)};
function Vs(a,b){var c=a.Y.Jb(b),c=Math.min(a.Y.getDuration()-1E3,c),c=Math.max(0,c);a.f.seekTo(c/1E3,!0);Zl(a.Ib,200,a);Ws(a,c)}
function Ts(a,b){return 0==(void 0!=b?b:a.C)&&a.f.getDuration?1E3*a.f.getDuration()+1E3:a.f.getCurrentTime?1E3*a.f.getCurrentTime():null}
g.Mg=function(){this.Ib()};
g.Hg=function(a){try{var b;0==this.C&&1==a?b=0:(b=Ts(this,a),2==a&&Zl(this.Ib,200,this));this.C=a;Us(this,a,b,!0)}catch(c){throw c;}};
g.Rg=function(a){try{Us(this,this.C,1E3*a,!0)}catch(b){throw b;}};
g.xg=function(){Xs(this);this.W&&this.f.pauseVideo()};
g.wg=function(a){a.g?this.Ib():Vs(this,a.left)};
g.yg=function(){var a=this.Y.Jb(Hk(this.l()).b);Ws(this,a);if(this.W){var b=w(function(){this.f.seekTo(a/1E3,!0);this.B=null},this);
null!=this.B&&n.clearTimeout(this.B);this.B=Zl(b,100)}};
function Ys(a,b){var c=Xm(a.Y,b-300);return(c=a.Y.h[c])&&c.b()<b+300?c:null}
function Us(a,b,c,d){var e=a.l();if(null==c||null==b||a.R)co(e),Xs(a),a.O=null;else{bo(e);switch(b){case 1:c=(b=Ys(a,c))?b.b():c;Zs(a,c);if(a.u){b=a.u;var f=a.l();d=b||Mi(document);var h=Lk(f),k=Lk(d),l=dl(d);d==Mi(document)?(e=h.b-d.scrollLeft,h=h.f-d.scrollTop,J&&!Cf(10)&&(e+=l.left,h+=l.top)):(e=h.b-k.b-l.left,h=h.f-k.f-l.top);var f=Sk(f),l=d.clientHeight-f.height,k=d.scrollLeft,m=d.scrollTop,k=k+(e-(d.clientWidth-f.width)/2),e=new I(k,m+(h-l/2));d=e.b+a.aa;e=e.f+a.za;a.T?(new hr(b,[b.scrollLeft,
b.scrollTop],[d,e],500)).play():(b.scrollLeft=d,b.scrollTop=e)}break;case 2:if(0>c)break;b=c;d=Ys(a,b);e=null;a.f.ivTimedPausePercentage&&(e=a.f.ivTimedPausePercentage());d&&null!=e&&100>e?Zs(a,d.b(),e*d.getDuration()/100):(b=d?d.b():b,$s(a,b,!1));break;case -1:case 3:case 5:0<=c&&$s(a,c,d);break;case 0:$s(a,a.Y.getDuration(),d)}Ws(a,c)}}
function Zs(a,b,c){var d=jn(a.Y,b);c&&(d=kn(a.Y,d.J+c));var e=d.J,f=ln(a.Y,d.J);if(f){null!=c?Sb(a.pb):a.pb.play(b);Xs(a);a.cb=new er;var h=!0,k=a.l(),l=d;a.O=l.D;mn(a.Y,f.J,function(a){if(null==c&&h&&a.F==l.F)return l=a,!1;var b=(a.J-l.J)/this.pb.get();cr(this.cb,new gr(k,[l.D,0],[a.D,0],b));h=!1;if(1E4<a.J-e)return!0;l=a},a);
a.cb.play()}else $s(a,b,!1)}
function $s(a,b,c){Sb(a.pb);Xs(a);b=a.Y.ea(b);c?(c=Hk(a.l()).b,a.cb=new er,cr(a.cb,new gr(a.l(),[c,0],[b,0],100)),a.cb.play()):a.l().style.left=b+"px";a.O=b}
function Xs(a){a.cb&&a.cb.stop(!1);a.cb=null}
function Ss(a){rn(a.g,new Th(0,0,a.Y.Ka(),0))}
function Ws(a,b){if(a.A){var c=Ge(b,0);fj(a.A,c);c=Rk(a.A).width;0<c&&(c=-c/2+"px",a.A.style.left!=c&&(a.A.style.left=c))}}
;function at(a){dk.call(this,a);this.b=new ai(this.L);pi(this.b,"protocol","gadgets");(a=window.location.origin)||(a=window.location.protocol+"//"+window.location.host);a&&pi(this.b,"origin",a);this.g=[]}
x(at,Jl);function bt(a,b){pi(a.b,b,"true");return a}
g=at.prototype;g.getHeight=function(){return this.h};
g.getRelayUrl=function(){return qi(this.b,"relayUrl")};
g.Ka=function(){return this.i};
g.setRelayUrl=function(a){pi(this.b,"relayUrl",a);return this};
g.setTitle=function(a){pi(this.b,"title",a);return this};function ct(a,b){ls.call(this,a,b);Pn(this.f,0)}
x(ct,ls);var dt={},et="player_uid_"+(1E9*Math.random()>>>0);function ft(a,b){a=v(a)?Fi(a):a;b=vc(b);var c=et+"_"+ka(a),d=dt[c];if(d)return d.Sd(b),d.f;d=new zs(a,c);dt[c]=d;Tj("player-added",d.f);Wb(d,pa(gt,d));Zd(function(){d.Sd(b)},0);
return d.f}
function gt(a){dt[a.getId()]=null}
function ht(a){a=O(a);if(!a)return null;var b=et+"_"+ka(a),c=dt[b];c||(c=new zs(a,b),dt[b]=c);return c.f}
;function it(){ip.call(this,"button");this.b=null;this.g=[];this.f={}}
x(it,ip);ea(it);g=it.prototype;g.register=function(){kp(this,"click",this.ae);kp(this,"keydown",this.Fe);kp(this,"keypress",this.Ge);jp(this,"page-scroll",this.Kf)};
g.unregister=function(){lp(this,"click",this.ae);lp(this,"keydown",this.Fe);lp(this,"keypress",this.Ge);this.b&&jt(this,this.b);this.f={};it.m.unregister.call(this)};
g.ae=function(a){a&&!a.disabled&&(kt(this,a),this.click(a))};
g.Fe=function(a,b,c){if(!(c.altKey||c.ctrlKey||c.shiftKey)&&(b=lt(this,a))){var d=function(a){var b="";a.tagName&&(b=a.tagName.toLowerCase());return"ul"==b||"table"==b},e;
d(b)?e=b:e=gj(b,d);if(e){e=e.tagName.toLowerCase();var f;"ul"==e?f=this.hg:"table"==e&&(f=this.gg);f&&mt(this,a,b,c,w(f,this))}}};
g.Kf=function(){var a=this.f;if(0!=Ma(a))for(var b in a){var c=a[b],d=nt(this,c);if(void 0==d||void 0==c)break;ot(this,d,c,!0)}};
function mt(a,b,c,d,e){var f=ao(c),h=9==d.keyCode;h||32==d.keyCode||13==d.keyCode?(d=pt(a,c))?(b=Yi(d),"a"==b.tagName.toLowerCase()?Ps(b.href):sm(b)):h&&jt(a,b):f?27==d.keyCode?(pt(a,c),jt(a,b)):e(b,c,d):(a=F(b,Z(a,"reverse"))?38:40,d.keyCode==a&&(sm(b),d.preventDefault()))}
g.Ge=function(a,b,c){c.altKey||c.ctrlKey||c.shiftKey||(a=lt(this,a),ao(a)&&c.preventDefault())};
function pt(a,b){var c=Z(a,"menu-item-highlight"),d=Q(c,b);d&&H(d,c);return d}
function qt(a,b,c){G(c,Z(a,"menu-item-highlight"));var d=c.getAttribute("id");d||(d=Z(a,"item-id-"+ka(c)),c.setAttribute("id",d));b.setAttribute("aria-activedescendant",d)}
g.gg=function(a,b,c){var d=pt(this,b);if(d){var e=gl("table",null,b);b=gl("tr",null,e);e=P("td",null,e);d=rt(d,e,P("td",null,b).length,c);-1!=d&&(qt(this,a,e[d]),c.preventDefault())}};
g.hg=function(a,b,c){if(40==c.keyCode||38==c.keyCode){var d=pt(this,b);d&&(b=Cc(P("li",null,b),ao),qt(this,a,b[rt(d,b,1,c)]),c.preventDefault())}};
function rt(a,b,c,d){var e=b.length;a=Ac(b,a);if(-1==a)if(38==d.keyCode)a=e-c;else{if(37==d.keyCode||38==d.keyCode||40==d.keyCode)a=0}else 39==d.keyCode?(a%c==c-1&&(a-=c),a+=1):37==d.keyCode?(0==a%c&&(a+=c),--a):38==d.keyCode?(a<c&&(a+=e),a-=c):40==d.keyCode&&(a>=e-c&&(a-=e),a+=c);return a}
function st(a,b){var c=b.iframeMask;c||(c=document.createElement("iframe"),c.src='javascript:""',c.className=Z(a,"menu-mask"),co(c),b.iframeMask=c);return c}
function ot(a,b,c,d){var e=S(b,Z(a,"group")),f=!!a.U(b,"button-menu-ignore-group"),e=e&&!f?e:b,f=9,h=8,k=Tk(b);if(F(b,Z(a,"reverse"))){f=8;h=9;k=k.top+"px";try{c.style.maxHeight=k}catch(q){}}F(b,"flip")&&(F(b,Z(a,"reverse"))?(f=12,h=13):(f=13,h=12));var l;a.U(b,"button-has-sibling-menu")?l=Jk(e):a.U(b,"button-menu-root-container")&&(l=tt(a,b));J&&!L("8")&&(l=null);var m;l&&(m=Tk(l),m=new Bg(-m.top,m.left,m.top,-m.left));l=new I(0,1);F(b,Z(a,"center-menu"))&&(l.b-=Math.round((Rk(c).width-Rk(b).width)/
2));d&&(l.f+=Li(document).f);if(a=st(a,b))b=Rk(c),a.style.width=b.width+"px",a.style.height=b.height+"px",yn(e,f,a,h,l,m,197),d&&zk(a,"position","fixed");yn(e,f,c,h,l,m,197)}
function tt(a,b){if(a.U(b,"button-menu-root-container")){var c=a.U(b,"button-menu-root-container");return S(b,c)}return document.body}
g.df=function(a){if(a){var b=lt(this,a);if(b){a.setAttribute("aria-pressed","true");a.setAttribute("aria-expanded","true");b.originalParentNode=b.parentNode;b.activeButtonNode=a;b.parentNode.removeChild(b);var c;this.U(a,"button-has-sibling-menu")?c=a.parentNode:c=tt(this,a);c.appendChild(b);b.style.minWidth=a.offsetWidth-2+"px";var d=st(this,a);d&&c.appendChild(d);(c=!!this.U(a,"button-menu-fixed"))&&(this.f[hl(a).toString()]=b);ot(this,a,b,c);Vj("yt-uix-button-menu-before-show",a,b);bo(b);d&&bo(d);
this.tc(a,"button-menu-action",!0);G(a,Z(this,"active"));b=w(this.cf,this,a,!1);d=w(this.cf,this,a,!0);c=w(this.dh,this,a,void 0);this.b&&lt(this,this.b)==lt(this,a)||this.b&&jt(this,this.b);Tj("yt-uix-button-menu-show",a);um(this.g);this.g=[X(document,"click",d),X(document,"contextmenu",b),X(window,"resize",c)];this.b=a}}};
function jt(a,b){if(b){var c=lt(a,b);if(c){a.b=null;b.setAttribute("aria-pressed","false");b.setAttribute("aria-expanded","false");b.removeAttribute("aria-activedescendant");co(c);a.tc(b,"button-menu-action",!1);var d=st(a,b),e=hl(c).toString();delete a.f[e];Zd(function(){d&&d.parentNode&&(co(d),d.parentNode.removeChild(d));c.originalParentNode&&(c.parentNode.removeChild(c),c.originalParentNode.appendChild(c),c.originalParentNode=null,c.activeButtonNode=null)},1)}var e=S(b,Z(a,"group")),f=[Z(a,"active")];
e&&f.push(Z(a,"group-active"));Ad(b,f);Tj("yt-uix-button-menu-hide",b);um(a.g);a.g.length=0}}
g.dh=function(a,b){var c=lt(this,a);if(c){b&&(b instanceof ug?c.innerHTML=wg(b):fj(c,b));var d=!!this.U(a,"button-menu-fixed");ot(this,a,c,d)}};
function nt(a,b){return S(b.activeButtonNode||b.parentNode,Z(a))}
g.cf=function(a,b,c){c=tm(c);var d=S(c,Z(this));if(d){var d=lt(this,d),e=lt(this,a);if(d==e)return}var d=S(c,Z(this,"menu")),e=d==lt(this,a),f=F(c,Z(this,"menu-item")),h=F(c,Z(this,"menu-close"));if(!d||e&&(f||h))jt(this,a),d&&b&&this.U(a,"button-menu-indicate-selected")&&((a=Q(Z(this,"content"),a))&&fj(a,qj(c)),ut(this,d,c))};
function ut(a,b,c){var d=Z(a,"menu-item-selected");D(Gi(d,b),function(a){H(a,d)});
G(c.parentNode,d)}
function lt(a,b){if(!b.widgetMenu){var c=a.U(b,"button-menu-id"),c=c&&O(c),d=Z(a,"menu");c?zd(c,[d,Z(a,"menu-external")]):c=Q(d,b);b.widgetMenu=c}return b.widgetMenu}
g.isToggled=function(a){return F(a,Z(this,"toggled"))};
function kt(a,b){if(a.U(b,"button-toggle")){var c=S(b,Z(a,"group")),d=Z(a,"toggled"),e=F(b,d);if(c&&a.U(c,"button-toggle-group")){var f=a.U(c,"button-toggle-group");D(Gi(Z(a),c),function(a){a!=b||"optional"==f&&e?(H(a,d),a.removeAttribute("aria-pressed")):(G(b,d),a.setAttribute("aria-pressed","true"))})}else e?b.removeAttribute("aria-pressed"):b.setAttribute("aria-pressed","true"),Dd(b,d)}}
g.click=function(a){if(lt(this,a)){var b=lt(this,a);if(b){var c=nt(this,b);c&&c!=a?(jt(this,c),Zd(w(this.df,this,a),1)):ao(b)?jt(this,a):this.df(a)}a.focus()}this.tc(a,"button-action")};var vt=t("yt.abuse.botguardInitialized")||km;r("yt.abuse.botguardInitialized",vt,void 0);var wt=t("yt.abuse.invokeBotguard")||lm;r("yt.abuse.invokeBotguard",wt,void 0);var xt=t("yt.abuse.dclkstatus.checkDclkStatus")||mm;r("yt.abuse.dclkstatus.checkDclkStatus",xt,void 0);var zt=t("yt.player.exports.navigate")||Qs;r("yt.player.exports.navigate",zt,void 0);var At=t("yt.player.embed")||ft;r("yt.player.embed",At,void 0);var Bt=t("yt.player.getPlayerByElement")||ht;r("yt.player.getPlayerByElement",Bt,void 0);
var Ct=t("yt.util.activity.init")||io;r("yt.util.activity.init",Ct,void 0);var Dt=t("yt.util.activity.getTimeSinceActive")||ko;r("yt.util.activity.getTimeSinceActive",Dt,void 0);var Et=t("yt.util.activity.setTimestamp")||jo;r("yt.util.activity.setTimestamp",Et,void 0);function Ft(){ip.call(this,"menu");this.f=this.b=null;this.g={};this.L={};this.h=null}
x(Ft,ip);ea(Ft);function Gt(a){var b=Ft.ba();if(F(a,Z(b)))return a;var c=b.Ra(a);return c?c:S(a,Z(b,"content"))==b.b?b.f:null}
g=Ft.prototype;g.register=function(){kp(this,"click",this.ff);kp(this,"mouseenter",this.Ff);jp(this,"page-scroll",this.Lf);jp(this,"yt-uix-kbd-nav-move-out-done",function(a){a=this.Ra(a);Ht(this,a)});
this.h=new N};
g.unregister=function(){lp(this,"click",this.ff);this.f=this.b=null;um(Tc(Na(this.g)));this.g={};Ia(this.L,function(a){Wi(a)},this);
this.L={};Xb(this.h);this.h=null;Ft.m.unregister.call(this)};
g.ff=function(a,b,c){a&&(b=It(this,a),!b.disabled&&il(c.target,b)&&Jt(this,a))};
g.Ff=function(a,b,c){a&&F(a,Z(this,"hover"))&&il(c.target,It(this,a))&&Jt(this,a,!0)};
g.Lf=function(){this.b&&this.f&&Kt(this,this.f,this.b)};
function Kt(a,b,c){var d=Lt(a,b);d&&Pk(d,Rk(c));if(c==a.b){var e=9,f=8;F(b,Z(a,"reversed"))&&(e^=1,f^=1);F(b,Z(a,"flipped"))&&(e^=4,f^=4);a=new I(0,1);d&&yn(b,e,d,f,a,null,197);yn(b,e,c,f,a,null,197)}}
function Jt(a,b,c){Mt(a,b)&&!c?Ht(a,b):(Nt(a,b),!a.b||il(b,a.b)?a.gf(b):Uh(a.h,w(a.gf,a,b)))}
g.gf=function(a){if(a){var b=Ot(this,a);if(b){Vj("yt-uix-menu-before-show",a,b);this.b?il(a,this.b)||Ht(this,this.f):(this.f=a,this.b=b,F(a,Z(this,"sibling-content"))||(Wi(b),document.body.appendChild(b)),b.style.minWidth=It(this,a).offsetWidth-2+"px");var c=Lt(this,a);c&&Vi(c,b);H(b,Z(this,"content-hidden"));Kt(this,a,b);zd(It(this,a),[Z(this,"trigger-selected"),"yt-uix-button-toggled"]);Tj("yt-uix-menu-show",a);Pt(b);Qt(this,a);Tj("yt-uix-kbd-nav-move-in-to",b);var d=w(this.hh,this,a),e=w(this.dg,
this,a),c=ka(a).toString();this.g[c]=[X(b,"click",e),X(document,"click",d)];F(a,Z(this,"indicate-selected"))&&(d=w(this.eg,this,a),this.g[c].push(X(b,"click",d)));F(a,Z(this,"hover"))&&(a=w(this.Gf,this,a),this.g[c].push(X(document,"mousemove",a)))}}};
g.Gf=function(a,b){var c=tm(b);c&&(il(c,It(this,a))||Rt(this,c)||St(this,a))};
g.hh=function(a,b){var c=tm(b);if(c){if(Rt(this,c)){var d=S(c,Z(this,"content")),e=sj(c,"LI");e&&d&&ej(d,e)&&Vj("yt-uix-menu-item-clicked",c);c=S(c,Z(this,"close-on-select"));if(!c)return;d=Gt(c)}Ht(this,d||a)}};
function Nt(a,b){if(b){var c=S(b,Z(a,"content"));c&&D(Gi(Z(a),c),function(a){!il(a,b)&&Mt(this,a)&&St(this,a)},a)}}
function Ht(a,b){if(b){var c=[];c.push(b);var d=Ot(a,b);d&&(d=Gi(Z(a),d),d=Mc(d),c=c.concat(d),D(c,function(a){Mt(this,a)&&St(this,a)},a))}}
function St(a,b){if(b){var c=Ot(a,b);Ad(It(a,b),[Z(a,"trigger-selected"),"yt-uix-button-toggled"]);G(c,Z(a,"content-hidden"));var d=Ot(a,b);d&&Hi(d,{"aria-expanded":"false"});(d=Lt(a,b))&&d.parentNode&&Wi(d);c&&c==a.b&&(a.f.appendChild(c),a.b=null,a.f=null,a.h&&a.h.Eb("ROOT_MENU_REMOVED"));Tj("yt-uix-menu-hide",b);c=ka(b).toString();um(a.g[c]);delete a.g[c]}}
g.dg=function(a,b){var c=tm(b);c&&Tt(this,a,c)};
g.eg=function(a,b){var c=tm(b);if(c){var d=It(this,a);if(d&&(c=sj(c,"LI")))if(c=qj(c).trim(),d.hasChildNodes()){var e=it.ba();(d=Q(Z(e,"content"),d))&&fj(d,c)}else fj(d,c)}};
function Qt(a,b){var c=Ot(a,b);if(c){D(c.children,function(a){"LI"==a.tagName&&Hi(a,{role:"menuitem"})});
Hi(c,{"aria-expanded":"true"});var d=c.id;d||(d="aria-menu-id-"+ka(c),c.id=d);(c=It(a,b))&&Hi(c,{"aria-controls":d})}}
function Tt(a,b,c){var d=Ot(a,b);d&&F(b,Z(a,"checked"))&&(a=sj(c,"LI"))&&(a=Q("yt-ui-menu-item-checked-hid",a))&&(D(Gi("yt-ui-menu-item-checked",d),function(a){Cd(a,"yt-ui-menu-item-checked","yt-ui-menu-item-checked-hid")}),Cd(a,"yt-ui-menu-item-checked-hid","yt-ui-menu-item-checked"))}
function Mt(a,b){var c=Ot(a,b);return c?!F(c,Z(a,"content-hidden")):!1}
function Pt(a){D(P("UL",null,a),function(a){a.tabIndex=0;var b=Iq.ba();zd(a,[Z(b),Z(b,"list")])})}
function Ot(a,b){var c=y(b,"menu-content-id");return c&&(c=O(c))?(zd(c,[Z(a,"content"),Z(a,"content-external")]),c):b==a.f?a.b:Q(Z(a,"content"),b)}
function Lt(a,b){var c=ka(b).toString(),d=a.L[c];if(!d){d=document.createElement("IFRAME");d.src='javascript:""';var e=[Z(a,"mask")];D(yd(b),function(a){e.push(a+"-mask")});
zd(d,e);a.L[c]=d}return d||null}
function It(a,b){return Q(Z(a,"trigger"),b)}
function Rt(a,b){return il(b,a.b)||il(b,a.f)}
;var Ut={};function Vt(){var a=Wt;Ut={};var b=B("VIDEO_EDITOR_SWF_URL",void 0),c=B("VIDEO_EDITOR_SWF_ARGS",void 0);D(B("VIDEO_EDITOR_PLAYER_LIST",void 0),function(d){Ut[d]=new Xt(d,b,c[d],a)})}
function Yt(){var a=Ut.preview;return a&&a.ready?a:null}
function Zt(a){Ia(Ut,function(b,c){c!=a&&b.ready&&(b.b.pauseVideo(),b.dispatchEvent(new $t(0)))})}
function Xt(a,b,c,d,e,f,h){U.call(this);this.u=null;this.i=0;this.A=a;this.B=c;d&&(this.u=d);this.ready=!1;this.f=[];this.g=[];e?this.h=e:this.h=O(a+"-player");this.h&&(d=new rc,d.disable.html5=!0,d.url=b,d.minVersion=f||"10",d.attrs.id=a+"-swf",e||(d.attrs.width=this.h.clientWidth,d.attrs.height=this.h.clientHeight),Kb&&(d.params.wmode="opaque"),Za(d.args,c),d.args.playerapiid=a,null!=h&&(d.args.autoplay=h?"1":"0"),(a=Jg.ba())&&Kg(a,9)?(this.b=ft(this.h,d)||null,this.b.addEventListener("onReady",
w(this.Fg,this))):H(this.h.querySelector(".no-flash-error"),"hid"))}
x(Xt,U);g=Xt.prototype;g.Fg=function(){this.b.addEventListener("onCueRangeExit",w(this.vg,this));this.b.addEventListener("onStateChange",w(this.Ng,this));Zl(w(this.Gg,this),100)};
g.Gg=function(){this.ready=!0;this.u&&this.u(this)};
function au(a,b,c){Zt(a.A);if(a.w!=b)return a.w=b,!1;a.b.seekTo(c,!0);a.b.playVideo();return!0}
function bu(a,b,c){au(a,b.fmt_stream_map,c||0)||(c&&(b.start=c/1E3),b.length_seconds?a.b.loadVideoByPlayerVars(b):a.reset());a.dispatchEvent(new $t(0))}
g.play=function(){this.b.playVideo()};
g.reset=function(){this.w="";cu(this);this.g=[];this.b.cueVideoByPlayerVars(this.B)};
g.show=function(a){if(a=a&&!!O("yt-editor-project-menu")){if(1<this.i){--this.i;return}this.i=0}else{if(0<this.i){++this.i;return}this.i=1}Bd(this.h,"hidden-player",!a)};
g.vg=function(a){if(1==this.b.getPlayerState()){var b=1E3*this.b.getCurrentTime(),c=du(this,b);if(!(1>Math.abs(b-c))){var d=Gc(this.g,function(b){return b.id==a});
0>d?this.b.seekTo(c):b<this.g[d].endMs-200||(d==this.g.length-1?eu(this,this.g[d].endMs):this.b.seekTo(this.g[d+1].startMs/1E3,!0))}}};
g.Ng=function(a){if(1==a&&(Zt(this.A),this.g.length)){var b=1E3*this.b.getCurrentTime(),c=du(this,b);c!=b&&this.b.seekTo(c/1E3)}this.dispatchEvent(new $t(a))};
function du(a,b){if(!a.g.length)return b;var c=Fc(a.g,function(a){return a.endMs>b});
return b=c?Math.max(b,c.startMs):a.g[0].startMs}
function fu(a,b){cu(a);var c=new de(0,1E3*a.b.getDuration());b=fe(c,b);1<b.length&&(b=ee(b));a.g=Dc(b,function(a){return new gu(a.start,a.end)});
hu(a)}
function hu(a){D(a.g,function(a){this.b.addCueRange(a.id,a.startMs/1E3,a.endMs/1E3,26367)},a)}
function cu(a){D(a.g,function(a){this.b.removeCueRange(a.id)},a)}
function eu(a,b){a.b.pauseVideo();a.b.seekTo(b/1E3,!0);a.b.pauseVideo()}
function iu(a,b){0<a.f.length&&zc(a.f).Pc(a);a.f.push(b)}
function ju(a,b){var c=Bc(a.f,b);0<=c&&Kc(a.f,c);0<a.f.length&&c==a.f.length&&zc(a.f).Xc(a)}
g.G=function(){this.b.destroy();Xt.m.G.call(this)};
function $t(a){Xc.call(this,"n");this.state=a}
x($t,Xc);function gu(a,b){var c=(new Date).getMilliseconds();this.id=c=c+("-"+a+"-"+b+"-")+Math.round(1E3*Math.random());this.startMs=Math.max(0,a);this.endMs=Math.max(a,b)}
;function ku(a,b){ct.call(this,b);this.R=new Yl(a);this.Wa=!1;W(this).H(this,"change",this.bc);W(this).H(this.R,"tick",this.Ab)}
x(ku,ct);ku.prototype.G=function(){ku.m.G.call(this);this.R.dispose();delete this.R};
ku.prototype.Ja=function(){this.R.enabled&&(this.dispatchEvent("commit"),this.R.stop())};
ku.prototype.bc=function(){this.Wa&&this.R.stop();this.R.start()};
ku.prototype.Ab=function(){this.dispatchEvent("commit");this.R.stop()};function lu(a){$l.call(this);this.g=new uk(this);this.f=new ct;this.f.Fd=!0;this.A=a||null}
x(lu,$l);g=lu.prototype;g.ja=function(a){lu.m.ja.call(this,a);em(this.f,Q("goog-slider-horizontal",a));this.u=Q("slider-readout",a)};
g.da=function(){lu.m.da.call(this);var a=this.l();this.g.H(a,"focus",this.th,!0);this.ca=new Ml(a);this.g.H(this.ca,"key",this.rh);this.g.H(this.f,"change",this.uh);var b=Q("slider-left-icon",a);b&&this.g.H(b,"click",this.vh);(a=Q("slider-right-icon",a))&&this.g.H(a,"click",this.wh);mu(this)};
g.ka=function(){lu.m.ka.call(this);xk(this.g)};
g.uh=function(){mu(this);this.dispatchEvent("change")};
g.vh=function(){ss(this.f,-1*this.f.ub)};
g.wh=function(){ss(this.f,1*this.f.ub)};
g.th=function(a){var b=this.l();b!=a.target&&b.focus();a.stopPropagation()};
g.rh=function(a){this.f.ca.dispatchEvent(a)};
function mu(a){if(null!=a.u){var b;a.A&&(b=rd(a.A,{value:On(a.f.f)}),fj(a.u,b))}}
;function nu(){Dq.call(this,"clickcard");this.b={};this.f={}}
x(nu,Dq);ea(nu);g=nu.prototype;g.register=function(){nu.m.register.call(this);kp(this,"click",this.ce,"target");kp(this,"click",this.be,"close")};
g.unregister=function(){nu.m.unregister.call(this);lp(this,"click",this.ce,"target");lp(this,"click",this.be,"close");for(var a in this.b)um(this.b[a]);this.b={};for(a in this.f)um(this.f[a]);this.f={}};
g.ce=function(a,b,c){c.preventDefault();b=sj(c.target,"button");b&&b.disabled||(a=(b=this.U(a,"card-target"))?Fi(b):a,b=this.Ra(a),this.U(b,"disabled")||(F(b,Z(this,"active"))?(this.Hb(a),H(b,Z(this,"active"))):(this.show(a),G(b,Z(this,"active")))))};
g.show=function(a){nu.m.show.call(this,a);var b=this.Ra(a),c=ka(a).toString();if(!y(b,"click-outside-persists")){if(this.b[c])return;var b=X(document,"click",w(this.de,this,a)),d=X(window,"blur",w(this.de,this,a));this.b[c]=[b,d]}a=X(window,"resize",w(this.bh,this,a,void 0));this.f[c]=a};
g.Hb=function(a){nu.m.Hb.call(this,a);a=ka(a).toString();var b=this.b[a];b&&(um(b),this.b[a]=null);if(b=this.f[a])um(b),delete this.f[a]};
g.de=function(a,b){var c="yt-uix"+(this.i?"-"+this.i:"")+"-card",d=null;b.target&&(d=S(b.target,c)||S(Gt(b.target),c));(d=d||S(document.activeElement,c)||S(Gt(document.activeElement),c))||this.Hb(a)};
g.be=function(a){(a=S(a,Z(this,"card")))&&(a=a.cardTargetNode)&&this.Hb(a)};function ou(a,b,c){U.call(this);this.f=a;this.C=[];var d=Number(y(a,"minimum")),e=Number(y(a,"maximum"));this.i=1;this.h=0;Eb(a,"scale")&&(this.i=Number(y(a,"scale")));Eb(a,"offset")&&(this.h=Number(y(a,"offset")));var f=Q("horizontal-slider",a);this.g="rtl"==document.body.getAttribute("dir");this.u=d+e;var h=new ku(1E3);h.Wa=!0;em(h,f);h.Xa=1;Rn(h.f,d);Sn(h.f,e);c=Math.round((c-this.h)/this.i);this.b=h;pu(this,this.g?this.u-c:c);this.w=!1;qu(this,h,"commit",this.lh);qu(this,h,"change",this.kh);(c=
Q("slider-left-icon",a))&&qu(this,c,"click",this.mh);(c=Q("slider-right-icon",a))&&qu(this,c,"click",this.nh);qu(this,a,"focus",this.jh,!0);this.ca=new Ml(a);qu(this,this.ca,"key",this.ih);this.A=Q("slider-readout",a);(this.B=b)&&this.A&&ru(this)}
x(ou,U);g=ou.prototype;g.dispose=function(){D(this.C,Gj);this.b.dispose();this.ca.dispose();delete this.ca};
function su(a){var b=On(a.b.f);return a.g?a.u-b:b}
function tu(a,b){b=Math.round((b-a.h)/a.i);pu(a,a.g?a.u-b:b)}
function uu(a){return su(a)*a.i+a.h}
g.Ja=function(){this.b.Ja()};
function pu(a,b){var c=a.f.style.display;a.f.style.display="block";var d=a.b;qs(d,d.g,b);a.f.style.display=c}
function qu(a,b,c,d,e){b=T(b,c,w(d,a),e);a.C.push(b)}
g.lh=function(){this.w&&(this.dispatchEvent("commit"),this.w=!1)};
g.kh=function(){ru(this);this.w=!0;this.dispatchEvent("change")};
g.mh=function(){pu(this,this.g?os(this.b):ps(this.b));this.b.Ja()};
g.nh=function(){pu(this,this.g?ps(this.b):os(this.b));this.b.Ja()};
g.jh=function(a){this.f!=a.target&&this.f.focus();a.stopPropagation()};
g.ih=function(a){this.b.ca.dispatchEvent(a)};
function ru(a){if(null!=a.A){var b;a.B&&(b=su(a),b=rd(a.B,{position:b,sign:0<b?"+":"",value:uu(a)}),fj(a.A,b))}}
;function vu(){var a={};D(["video","image","audio","synthetic-video","transition"],function(b){a[b]=Yq(b+"-clip-template")});
this.b=a}
ea(vu);function wu(a,b,c){U.call(this);this.M(a);this.vf=c}
x(wu,U);g=wu.prototype;g.M=function(a){var b=Wf(a.I),c=vu.ba();this.j=Im(c.b[b.is_soundtrack?"audio":b.type],b);oj(this.j,!0);this.j["data-block"]=a;this.j.media=b;this.j["data-thumb"]=this;this.j.id=a.getId();T(this.j,"click",this.sg,!1,this);this.ca=new Ml(this.j);T(this.ca,"key",this.Rc,!1,this);D(P("button",null,this.j),Km)};
g.Rc=function(a){var b=!0;switch(a.keyCode){case 27:Mm();break;case 37:xu(aj(this.j));break;case 39:xu($i(this.j));break;case 46:this.dispatchEvent("r");break;default:b=!1}b&&(a.stopPropagation(),a.preventDefault())};
function xu(a){a&&"data-thumb"in a&&Nm(a["data-thumb"])}
g.sg=function(a){a.stopPropagation();Nm(this)};
g.Sb=function(){this.j.focus();this.isSelected()||(G(this.j,"selected"),G(Q("editor-timeline"),"selected-clip"),yu(this),this.ee(),this.dispatchEvent("p"))};
g.Qb=function(){this.nd();this.j.blur();H(this.j,"selected");H(Q("editor-timeline"),"selected-clip");this.dispatchEvent("q")};
g.Id=function(){this.isSelected()&&this==Jm&&Mm();this.nd();Wi(this.j);var a=this.j;if(a)if(gc(a))a.Wb(void 0);else if(a=Aj(a)){var b=0,c;for(c in a.b)for(var d=a.b[c].concat(),e=0;e<d.length;++e)Gj(d[e])&&++b}this.ca.dispose();this.j=null};
g.isSelected=function(){return F(this.j,"selected")};
g.Ac=function(){return 0};
g.ee=function(){};
g.nd=function(){};
g.Dd=function(){this.j.media=Wf(this.N().I);this.dispatchEvent("o")};
g.update=function(){Zq(this.j,0);yu(this);zu(this)};
g.l=function(){return this.j};
g.N=function(){return this.j["data-block"]};
function Au(a){return a.j.media.duration_scale||1}
function Bu(a){return Math.round(Au(a)*a.j.media.start_ms)}
function Cu(a){return Math.round(Au(a)*a.j.media.end_ms)}
function zu(a){var b=a.j.media,c=gl("SPAN","badges",a.j);if(b&&c){var d=["SOLID_COLOR","VOLUME_LEVEL"];a=["trim","effects","rotate","push"];Ad(c,a);G(c,"none");"video"!=b.type&&"audio"!=b.type||0==b.start_ms&&b.end_ms==b.length_ms||G(c,"trim");D(b.effects,function(a){var b=a.id;a.enabled&&(Sf(a)?G(c,"text"):"ROTATE"==b?G(c,"rotate"):E(d,b)||G(c,"effects"))});
D(a,function(a){F(c,a)&&H(c,"none")})}}
function yu(a){var b=a.j;a=b.media;var c=a.duration_scale||1,d=Q("start-time",Q("left-trimmer",b)),b=Q("end-time",Q("right-trimmer",b));if(a&&d&&b){var e=a.start_ms*c,e=Ge(e,2);fj(d,e);a=a.end_ms*c;a=Ge(a,2);fj(b,a)}}
function Du(a,b,c){wu.call(this,a,0,c);this.C=this.f=0;this.u=!1;this.oa=b;this.g=this.i=this.B=0}
x(Du,wu);g=Du.prototype;g.Sb=function(){this.isSelected()||(this.B=this.Ka(this.oa.f));Du.m.Sb.call(this)};
g.Qb=function(){Du.m.Qb.call(this);this.B=0};
g.M=function(a){Du.m.M.call(this,a);a=Du.prototype.og;var b=Q("left-trimmer",this.j),c=1E3/Number(B("TRIMMING_FPS"));if(b){new Hp(this.j,b);var d=Q("nudge-left",b);d&&T(d,"click",w(a,this,-c,"start"));(d=Q("nudge-right",b))&&T(d,"click",w(a,this,c,"start"))}if(b=Q("right-trimmer",this.j))new Ip(this.j,b),(d=Q("nudge-left",b))&&T(d,"click",w(a,this,-c,"end")),(d=Q("nudge-right",b))&&T(d,"click",w(a,this,c,"end"))};
g.getDuration=function(){return this.N().getDuration()};
g.Bc=function(){return 0};
g.Ka=function(a){return this.isSelected()?this.B:Math.max(this.td(),this.getDuration()*a)};
g.Tc=function(a){a=this.oa.ke(a);Eu(this,a.start,a.end)};
g.Dd=function(){var a=this.j.media,b=this.N().I;this.u|=a.id!=b.get("id")||a.type!=b.get("type")||a.title!=b.get("title");Du.m.Dd.call(this)};
g.update=function(){if(this.u){var a=this.j;this.M(this.N());as(a);var b=a.parentNode;b&&b.replaceChild(this.j,a);$r(this.j);this.u=!1}Du.m.update.call(this)};
g.pc=function(a){var b=this.N().va();if(a<b)return this.oa.ea(b)+(a-b)*dn(this.oa);b=this.N().Pa();return a>b?this.oa.ea(b)+(a-b)*dn(this.oa):this.oa.ea(a)};
g.Td=function(a){var b=this.N().va(),c=this.oa.ea(b);if(a<c)return b+(a-c)/dn(this.oa);b=this.N().Pa();c=this.oa.ea(b);return a>c?b+(a-c)/dn(this.oa):this.oa.Jb(a)};
g.gd=function(){this.i=this.N().va();this.g=this.N().Pa()};
g.Nb=function(a){this.i=a;Eu(this,this.pc(a),this.C);var b=Au(this);a=Math.round(this.N().Xd(a)/b);0>a?(this.j.media.start_ms=0,this.j.media.end_ms=this.N().getDuration()-a,this.N().Mc()&&(this.j.media.length_ms=this.j.media.end_ms)):this.j.media.start_ms=a;Zq(this.j,void 0);yu(this)};
g.Mb=function(a){this.g=a;Eu(this,this.f,this.pc(a));var b=Au(this);this.j.media.end_ms=Math.round(this.N().Yd(a))/b;Zq(this.j,void 0);yu(this)};
function Fu(a,b){var c=Yt(),d=Bu(a),e=Cu(a);"start"==b?eu(c,d):"end"==b&&eu(c,e);fu(c,[new de(d,e)])}
g.fd=function(){var a=S(this.j,"scroll-content");a.style.marginLeft="";a.style.paddingRight="";if(this.i!=this.N().va()||this.g!=this.N().Pa()){var a=this.N(),b=this.g;a.bd(Ah(a,this.i),Ah(a,b))}this.g=this.i=0};
g.md=function(){var a=this.N();this.j.media.start_ms=a.I.get("start_ms");this.j.media.end_ms=a.I.get("end_ms");Eu(this,this.oa.ea(a.va()),this.oa.ea(a.Pa()));Zq(this.j,0);yu(this)};
g.og=function(a,b){var c=this.N();G(Q("editor-timeline"),"nudging");this.gd();if("start"==b){var d=c.ec().start,e=c.ec().end,f=a+this.i;f<=e&&f>=d&&this.g-f>=this.Ac()&&this.Nb(f)}"end"==b&&(d=c.dc().start,c=c.dc().end,e=a+this.g,e<=c&&e>=d&&e-this.i>=this.Ac()&&this.Mb(this.g+a));this.fd()};
function Eu(a,b,c){a.f=b;a.C=c;c-=b;a.j.style.left=b+"px";a.j.style.width=c+"px";a.isSelected()&&(a.B=c)}
function Gu(a,b,c){Du.call(this,a,b,c)}
x(Gu,Du);g=Gu.prototype;g.Pc=function(){};
g.Xc=function(){};
g.td=function(){return 120};
g.ee=function(){Yt()&&(iu(Yt(),this),Hu(this))};
g.nd=function(){var a=Yt();a&&ju(a,this)};
g.update=function(){Gu.m.update.call(this);Hu(this);this.Ue()};
function Hu(a){var b=a.j.media,c=Yt();b&&c&&(c.reset(),yp(a.me(),a.je(),w(a.Kg,a),a.vf(),!1,b.preview_mode,"clip_preview"))}
g.Kg=function(a){var b=Yt();if(b&&0<b.f.length&&zc(b.f)===this){var c=Bu(this),d=Cu(this),e=a.trim_flashvars;e&&!Sa(e)?(bu(b,e,c),fu(b,[new de(c,d)])):bu(b,a.flashvars)}};
g.me=function(){return[this.j.media]};
g.je=function(){return[]};
g.Ue=function(){if(this.j.media){var a=gl("IMG","clip-thumb",Q("editor-thumb-body",this.l()));if(a){var b=[this.N().getDuration()/2];Ap([this.j.media],function(b){a.style.backgroundImage="url('"+b.thumb_url+"')";a.style.backgroundPosition="0"},b)}}};
function Iu(a,b,c){Du.call(this,a,b,c)}
x(Iu,Gu);g=Iu.prototype;g.td=function(){return 0};
g.Td=function(a){return this.oa.Jb(a)};
g.pc=function(a){return this.oa.ea(a)};
g.Ac=function(){return 500};
g.M=function(a){Iu.m.M.call(this,a);a=this.j;a.media.is_soundtrack&&D(Gi("audio-artist",a),Wi)};
g.Ue=function(){};
g.me=function(){return[]};
g.je=function(){return[this.j.media]};
g.Nb=function(a){Iu.m.Nb.call(this,a);Fu(this,"start")};
g.Mb=function(a){Iu.m.Mb.call(this,a);Fu(this,"end")};
function Ju(a,b,c){Du.call(this,a,b,c)}
x(Ju,Du);Ju.prototype.M=function(a){Ju.m.M.call(this,a);(a=Q("transition-property-panel-"+this.j.media.label))&&0==Xi(a).length&&(a=Q("transition-settings",this.j))&&V(a,!1)};
Ju.prototype.td=function(){return 56};
function Ku(a,b,c){Du.call(this,a,b,c);this.h=0;this.W=this.P=-1;this.A=!0}
x(Ku,Gu);var Lu=[8,16,32];g=Ku.prototype;g.Pc=function(){};
g.Xc=function(){};
g.Sb=function(){this.isSelected()||Mu(this);Ku.m.Sb.call(this)};
g.Qb=function(){Nu(this);Ku.m.Qb.call(this)};
g.M=function(a){Ku.m.M.call(this,a);this.b=Q("thumb-strip",this.l());this.Z=y(this.b,"frame-strip");this.w=parseInt(y(this.b,"frame-count"),10);this.T=parseInt(y(this.b,"frame-height"),10)};
g.update=function(){Ku.m.update.call(this);this.A=!0;Ou(this)};
g.Tc=function(a){Ku.m.Tc.call(this,a);Ou(this)};
g.gd=function(){Ku.m.gd.call(this);this.aa=this.f};
g.Nb=function(a){var b=Q("trim-thumb-strip",this.l());Ku.m.Nb.call(this,a);b.style.left=this.R-this.f+"px";Fu(this,"start")};
g.Mb=function(a){Ku.m.Mb.call(this,a);Fu(this,"end")};
g.fd=function(){this.R+=this.aa-this.f;Ku.m.fd.call(this)};
g.md=function(){Ku.m.md.call(this);Nu(this);this.h=0;Ou(this)};
function Mu(a){var b=Rk(a.b).width/a.h,c=Q("trim-thumb-strip",a.l()),d=a.N(),e=a.pc(zh(d,0)),f=a.N().I.get("length_ms")*Au(a),f=a.pc(zh(d,f));c.style.left=-a.f+"px";a.R=0;for(var e=a.f-Math.ceil((a.f-e)/b)*b,f=Math.ceil((f-e)/b),h=b+"px",k=0;k<f;k++){var l=a.Td(e+b/2),l=Ah(d,l);Pu(a,c,l,e+"px",h);e+=b}V(a.b,!1)}
function Nu(a){V(a.b,!0);Ui(Q("trim-thumb-strip",a.l()))}
function Qu(a,b,c){if(!(a.O>=b)){for(var d=a.N().I.get("length_ms"),e=d*Au(a)/b,f=[],h=0;h<b;h++)f.push(e*h);var k=a.l().clientHeight,e=Math.round(16*k/9),h=Ee(a.j.media,{});h.start_ms=0;h.end_ms=d;d=w(function(a){if(f.length==this.O){var b=document.createElement("IMG");b.className="framestrip-prefetch";b.src=a.thumb_url;b.onload=w(function(){this.j&&(this.O=0,this.A=!1,this.Z='url("'+a.thumb_url+'")',this.T=k,this.w=f.length,H(this.j,"framestrip-updating"),this.isSelected()&&(Nu(this),Mu(this)),
c())},this);
this.b.appendChild(b)}},a);
a.O=b;G(a.j,"framestrip-updating");Ap([h],d,f,e,k)}}
function Ou(a){var b=Rk(a.b).width;if(0!=b){var b=Math.ceil(b/120),c=a.N().ha(),d=a.N().fb();if(b!=a.h||c!=a.P||d!=a.W||a.A){a.h=b;a.P=c;a.W=d;b=w(function(){var a=0,b=100/this.h,c=this.N().getDuration()/this.h,d=b+"%",l=this.P+c/2;Ui(this.b);for(var m=0;m<this.h;m++)Pu(this,this.b,l,a+"%",d),a+=b,l+=c},a);
c=a.h;for(d=0;d<Lu.length;d++)if(c<Lu[d]||d==Lu.length-1){c=Lu[d];break}(c>a.w||a.A)&&Qu(a,c,b);b()}}}
function Pu(a,b,c,d,e){var f=a.N().I.get("length_ms");if(0!=f){var f=f*Au(a),h=Oi("SPAN","thumb");h.style.left=d;h.style.width=e;h.style.backgroundImage=a.Z;c=Math.floor(c/f*a.w);c=Math.max(0,Math.min(a.w-1,c));h.style.backgroundPosition="50% -"+c*a.T+"px";b.appendChild(h)}}
var Ru={audio:Iu,video:Ku,image:Gu,"synthetic-video":Gu,transition:Ju};function Su(a,b,c,d){ro.call(this,a,b,d);this.f=b.effects[c].parameters;this.g={};this.i={};this.A={};this.L={};this.h={};this.u={};Tu(this);Uu(this);Vu(this);Wu(this);Xu(this);Yu(this)}
x(Su,ro);function Tu(a){D(P(null,"property-slider",a.b),function(a){var b=y(a,"property-name");if(b){var d=y(a,"readout")||"$scaledValue",e="PROPERTY-SLIDER-"+b;sd(e,d);a=new ou(Q("editor-slider",a),e,parseFloat(this.f[b])||0);this.g[b]=a;Y(this,a,"change",this.ph);Y(this,a,"commit",this.qh)}},a)}
function Uu(a){D(P(null,"property-button-group",a.b),function(a){var b=y(a,"property-name");if(b){this.u[b]=a;var d=P("BUTTON",null,a),e=this.f[b];Wq(a);D(d,function(a){e&&a.getAttribute("data-value")==e&&Vq(a);Y(this,a,"click",this.oh)},this)}},a)}
function Vu(a){D(P("BUTTON","effect-color-picker",a.b),function(a){var b=y(a,"property-name");if(b){var d=this.f[b],e=Q("effect-color-picker-list-item",a),f=new is(void 0);f.f||js(f,[]);vq(f.f,7);f.f?kr(f.f,ks):js(f,ks);f.hb(e);Y(this,f,"change",this.tg);this.A[b]=a;this.i[b]=f;Zu(f,d)}},a)}
function Yu(a){D(P("TEXTAREA","effect-property-textarea",a.b),function(a){var b=y(a,"property-name");b&&(Y(this,a,"keyup",this.Sc),Y(this,a,"cut",this.Sc),Y(this,a,"paste",this.Sc),Y(this,a,"mouseup",this.Sc),a.value=this.f[b],this.h[b]=new Yl(1E3),Y(this,this.h[b],"tick",pa(this.Og,b,a)))},a)}
function Wu(a){D(P("BUTTON","effect-property-menu",a.b),function(a){var b=y(a,"property-name");if(b){var d=this.f[b];a=P("SPAN","effect-property-menu-item",a);this.L[b]=Mc(a);D(a,function(a){Y(this,a,"click",this.zg);d==y(a,"value")&&$u(a)},this)}},a)}
function Xu(a){var b=it.ba();D(P("BUTTON","effect-boolean-toggle",a.b),function(a){var c=y(a,"property-name");c&&(c=!!this.f[c],Y(this,a,"click",this.rg),(c&&!b.isToggled(a)||!c&&b.isToggled(a))&&kt(b,a))},a)}
g=Su.prototype;g.G=function(){for(var a in this.g)this.g[a].dispose(),delete this.g[a];for(a in this.i)this.i[a].dispose(),delete this.i[a];for(a in this.h)this.h[a].dispose(),delete this.h[a]};
g.Ja=function(){for(var a in this.g)this.g[a].Ja();for(a in this.h)this.h[a].dispatchEvent("tick")};
g.vb=function(){for(var a in this.g)tu(this.g[a],this.f[a]),this.g[a].Ja();for(a in this.i)Zu(this.i[a],this.f[a]);for(a in this.L)D(this.L[a],function(b){this.f[a]==y(b,"value")&&$u(b)},this);
for(a in this.u)D(P("BUTTON",null,this.u[a]),function(b){this.f[a]==y(b,"value")&&Vq(b)},this)};
g.Sc=function(a){a=a.target;var b=y(a,"property-name");b&&(so(this,b,!1,a.value),b=this.h[b],b.enabled&&b.stop(),b.start(),b=y(a,"max-lines"),a=!!b&&a.value.split("\n").length>b,(b=Q("text-warning-span",this.b))&&$n(b,a))};
g.Og=function(a,b,c){c=c.target;av(this,a,b.value);c.stop()};
g.ph=function(a){a=a.target;var b=sj(a.f,"DIV","property-slider");(b=y(b,"property-name"))&&so(this,b,!1,uu(a))};
g.qh=function(a){a=a.target;var b=sj(a.f,"DIV","property-slider");(b=y(b,"property-name"))&&av(this,b,uu(a))};
g.tg=function(a){a=a.target;var b;if(a.f){var c;c=a.f;if(c=c.ma?c.ma.b:null){var d=c.style[zb("background-color")];c="undefined"!==typeof d?d:c.style[Ak(c,"background-color")]||"";b:{if(c)try{b=Ve(c).xd;break b}catch(e){}b=null}}else b=null}else b=null;(c=sj(a.mb(),"UL","effect-color-picker-menu"))&&(c=y(c,"property-name"))&&b&&(av(this,c,b),Zu(a,b),jt(it.ba(),this.A[c]))};
function Zu(a,b){var c=it.ba(),d;d=a.mb();if(c=(d=S(d,Z(c,"menu")))&&nt(c,d))if(c=Q("color-picker-icon",c))c.style.backgroundColor=b}
g.oh=function(a){var b=a.target;a=sj(b,"BUTTON");Vq(a);b=sj(b,"SPAN","property-button-group");(b=y(b,"property-name"))&&av(this,b,y(a,"value"))};
g.rg=function(a){var b=a.currentTarget;a=it.ba().isToggled(b);(b=y(b,"property-name"))&&av(this,b,a?"false":"true")};
g.zg=function(a){a=a.currentTarget;var b=y(a,"property-name"),c=y(a,"value");b&&(av(this,b,c),$u(a))};
function $u(a){var b=it.ba(),c=S(a,Z(b,"menu"));if(b=c&&nt(b,c))(b=Q("yt-uix-button-content",b))&&fj(b,qj(a)),(c=Q("yt-uix-button-menu-item-selected",c))&&H(c,"yt-uix-button-menu-item-selected"),G(a.parentNode,"yt-uix-button-menu-item-selected")}
function av(a,b,c){a.f[b]=c;so(a,b,!0,c)}
;function bv(a,b,c){a=Q("editor-slider",a);ro.call(this,a,b,c);this.i=a;this.g=Qf(b,"VOLUME_LEVEL");var d=b.type||"";b=this.i;c=Number(y(b,"maximum"));var d=B("VOLUME_BOUNDS")[d]||{},e=Number(d.min)||0;Gb(b,"scale",((Number(d.max)||1)-e)/c);Gb(b,"offset",e);this.f=new ou(a,"",Number(this.g.parameters.volume_level));this.f.b.Fd=!0;Y(this,this.f,"commit",this.h)}
x(bv,ro);bv.prototype.G=function(){this.f.dispose();this.f=null};
bv.prototype.h=function(){var a=uu(this.f);this.g.enabled=!0;this.g.parameters.volume_level=a;so(this,"VOLUME_LEVEL",!0)};function cv(a,b,c){ro.call(this,a,b,c);this.b&&(this.effects={},this.h={},this.A={},this.L={},this.f={},this.g={},D(Gi("effect-properties-panel",this.b),function(a){var b=y(a,"effect-id");this.A[b]=a;var c=a.className,d=a.style.display;$n(a,!0);var k=Gc(this.media.effects,function(a){return a.id==b});
this.f[b]=new Su(a,this.media,k,w(this.u,this,b));a.className=c;a.style.display=d},this),D(P("INPUT","effect-enable",this.b),function(a){var c=a.getAttribute("effectid");
c&&(this.h[c]=a,this.effects[c]=Qf(b,c),dv(this,c,this.effects[c].enabled),J&&!L(9)?(Y(this,a,"click",this.i),(a=sj(a,"LABEL"))&&Y(this,a,"click",this.i)):Y(this,a,"change",this.i))},this))}
x(cv,ro);cv.prototype.G=function(){for(var a in this.f)this.f[a].dispose(),delete this.f[a]};
cv.prototype.i=function(a){a=a.target;var b=a.getAttribute("effectid");dv(this,b,a.checked);a.checked?this.g[b]?Tf(this.media,b,this.g[b]):"KEN_BURNS"!=b&&Tf(this.media,b,Mf[b]):(this.g[b]=Wa(this.effects[b].parameters),Tf(this.media,b,Lf[b]));this.w=!0;this.f[b]&&this.f[b].vb();this.w=!1;so(this,b,!0)};
cv.prototype.u=function(a,b,c,d,e){dv(this,a,ev(this,a,c,e));d&&E(Kf,a)&&Uf(this.media);so(this,a,d)};
function dv(a,b,c){var d=a.L[b];d&&Bd(d,"enabled",c);a.effects[b].enabled=c;a.h[b].checked=c;E(Kf,b)&&(c&&D(Kf,function(a){a!=b&&this.effects[a]&&this.effects[a].enabled&&(this.effects[a].enabled=!1,this.h[a].checked=!1,this.g[a]=Wa(this.effects[a].parameters),Tf(this.media,a,Lf[a]),this.f[a].vb())},a),Uf(a.media))}
function ev(a,b,c,d){a=a.effects[b];switch(b){case "BRIGHTNESS_CONTRAST":if("brightness"==c)return 0!=d||0!=a.parameters.contrast;if("contrast"==c)return 0!=d||0!=a.parameters.brightness;break;case "STABILIZE":return.99>d;case "SATURATION":return 1.01<d||.99>d;case "CONTRAST":case "COLORTEMP":return 0!=d;case "SHARPEN":case "FILL_LIGHT":return 0<d;case "SLOMO":return 1>d;case "TIMELAPSE":return 1<d;case "STEP_PRINTING":return 1<=d;case "BASS_TREBLE":if("bass_level"==c)return 0!=d||0!=a.parameters.treble_level;
if("treble_level"==c)return 0!=d||0!=a.parameters.bass_level;break;case "PAN":return 50!=d}return"fade"==c?100>d:!0}
cv.prototype.Ja=function(){for(var a in this.f)this.f[a].Ja()};var fv;function gv(a){this.b=O(a);this.P=this.i=this.f=this.g=null;T(Q("close-button",this.b),"click",Lm)}
var hv=null;g=gv.prototype;g.show=function(a){hv&&iv(hv);hv=this;this.C=a;this.g=this.C.l();this.f=this.g.media;this.i=this.g.media.type;this.f.is_soundtrack&&(this.i="audio");jv(this,!0);(a=gl(null,"infobox-title",this.b))&&fj(a,this.f.title);this.zd();G(this.b,"infobox-shown")};
g.zd=function(){};
function iv(a){if(a==hv){var b;(b=Rq.b)&&b.id&&(a.f.current_tab=b.id);hv=null;a.qd();H(a.b,"infobox-shown");jv(a,!1);a.C=null;a.g=null;a.f=null}}
g.qd=function(){};
function jv(a,b){b?a.P=T(a.C,"o",w(a.Ag,a)):(Gj(a.P),a.P=null)}
g.Pe=function(a,b,c){this.f&&c&&(jv(this,!1),this.g.media=this.f,fv(this.g),jv(this,!0))};
g.Ag=function(){var a=this.C;iv(this);this.show(a)};
function kv(){gv.call(this,"clip-infobox");this.mode="quick-fixes-tab";this.w=this.A=this.filters=this.effects=this.B=this.L=null;this.O=0;this.u={};this.h={}}
x(kv,gv);ea(kv);function lv(a,b){var c=kv.ba();c.mode=b;c.show(a)}
kv.prototype.zd=function(){var a=this.f;if(a){var b=w(this.Pe,this);this.L=new Kp("infobox-options",a,b);var c=a.type;G(this.b,this.i+"-media");if("video"==c||"image"==c)Np(Rq,"quick-fixes-tab"),this.B=new Cr("rotate-buttons",a,b),this.effects=new cv("effects-select",a,b),this.filters=new cv("filters-select",a,b);Np(Rq,"text-overlay-tab");for(var d=a.effects,e=P("DIV","text-property-panel",this.b),f=0;f<d.length;++f){var h=d[f],k=h.id;if(Sf(h)||h.enabled&&"SOLID_COLOR"==k)if(h=Fc(e,function(a){return k==
y(a,"effect-id")}))$n(h,!0),this.u[k]=new Su(h,a,f,b)}"video"!=c&&"image"!=c||D(Gi("effect-card",O("filters-select")),function(c){var d=y(c,"effect-id"),e=Gc(a.effects,function(a){return a.id==d});
this.h[d]=new Jp(c,a,e,b)},this);
if("audio"==c||"video"==c)Np(Rq,"audio-effects-tab"),this.A=new bv(O("audio-controls"),a,b),new cv("audio-effects",a,b);"audio"!=c&&(this.w=new Lp("text-overlay",a,b));Np(Rq,this.mode)}};
kv.prototype.qd=function(){this.effects&&this.effects.Ja();this.filters&&this.filters.Ja();this.L&&this.L.dispose();this.B&&this.B.dispose();this.effects&&this.effects.dispose();this.A&&this.A.dispose();this.filters&&this.filters.dispose();this.w&&this.w.dispose();this.O&&Wj(this.O);H(this.b,this.i+"-media");this.w=this.filters=this.A=this.effects=this.B=this.L=null;this.O=0;for(var a in this.u)this.u[a].dispose(),delete this.u[a];for(a in this.h)this.h[a].dispose(),delete this.h[a];D(P("DIV","text-property-panel",
this.b),function(a){$n(a,!1)})};
function mv(){gv.call(this,"transition-infobox")}
x(mv,gv);ea(mv);mv.prototype.zd=function(){var a=this.f.label,b=gl("IMG","transition-icon",this.b);b&&G(b,a);if(a=gl("DIV","transition-property-panel-"+a,this.b))$n(a,!0),this.h=new Su(a,this.f,0,w(this.Pe,this))};
mv.prototype.qd=function(){this.h&&(this.h.Ja(),this.h.dispose());this.h=null;var a=this.f.label,b=gl("IMG","transition-icon",this.b);b&&H(b,a);(a=gl("DIV","transition-property-panel-"+a,this.b))&&$n(a,!1)};var nv,ov,pv,uh,Vg,qv,rv,sv=0,tv=0,uv=null,vv=!1,wv={},xv=null,yv=null,zv=null,Av=!0,Bv=!0;function Cv(){}
Cv.prototype.Pc=function(){Bv=!0;if(xv){var a=xv;a.R=!0;co(a.l());a.Ib()}Dv(!0)};
Cv.prototype.Xc=function(){xv&&xv.show()};
var Ev=new Cv,Fv=null;function Gv(){var a=Q("scroll-content",Hv()),b=ov.Ka(),c=pv.Ka(),d=Iv(),e=Jv();a.style.width=Math.max(b,c)+"px";d.style.left=b+"px";e.style.left=c+"px";a=pv;b=a.g.getDuration();for(c=0;c<a.b.length;c++){var d=Q("audio-overflow-mask",a.b[c].l()),f=a.b[c].N().va(),e=a.b[c].N().Pa();e<=b?e=f=a.ea(f):(f=f>=b?a.ea(f):a.ea(b),e=a.ea(e));d.style.width=e-f+"px";d.style.right="0"}}
function Kv(){Mm();var a=Hv(),b=xv?xv.O:0,c=Rk(a).width,d=a.scrollLeft;null!=b&&b>=d&&b<=d+c?(c=b-d,d=b):(c/=2,d=a.scrollLeft+c);d=ov.Jb(d);b=On(yv.f.f);ov.Ud(b);pv.Ud(b);d=ov.ea(d);a.scrollLeft=d-c;a=Ud.ba();a.set("edzm",b);var a=a.b,c=[],e;for(e in Vd)c.push(e+"="+escape(Vd[e]));nc.set(""+a,c.join("&"),63072E3,"/","youtube.com")}
function Lv(a){zv=a;iu(a,Ev);xv&&(xv.dispose(),xv=null);var b=Q("timeline-playhead",void 0);b&&(xv=new Rs(ov,a.b,null,null,!0),em(xv,b),a=Hv(),b=xv,b.u=a,b.T=!0,b.g&&(b.g.B=b.u),xv.Ib(),T(a,"click",Mv));Nv()}
function Mv(a){Ph(a)&&uh.getDuration()&&(a=a.w+Mk(a.target,Q("scroll-content",Hv())).b,Vs(xv,a))}
function Ov(a){Qg(Vg.V,function(){for(var b=a.videos,c=uh,d=rv,e=0;e<b.length;++e)Pv(b[e],c);b=a.audios;for(e=0;e<b.length;++e)Pv(b[e],d)},void 0)}
function Qv(a,b){if(a){var c=new Ce;Vg=new Rg(c);c=(qv=c.f).get("blockTracks");Pa(c.S,"videos")||c.put("videos",[]);Pa(c.S,"audios")||c.put("audios",[]);uh=Vg.Qa("videos");rv=Vg.Qa("audios");nv=a;Ov(a);for(var d=qv.get("blockTracks"),e=d.get("videos"),c=0;c<e.size();c++)Rv(c);for(c=0;c<e.size();c++)Sv(c);d=d.get("audios");for(c=0;c<d.size();c++)Tv(c);for(c=0;c<d.size();c++)Uv(c);c=qv.get("blockTracks");c.get("videos").addListener("valuesAdded",Vv);c.get("videos").addListener("valuesRemoved",Wv);c.get("audios").addListener("valuesAdded",
Xv);c.get("audios").addListener("valuesRemoved",Yv);Vg.V.addListener("beforeChange",Zv);Tg();vv=a.owner_viewing?!1:!0;b||Ug()}}
function Hv(){return Q("editor-timeline")}
function $v(){return Q("timeline-video-clips",Hv())}
function aw(){return Q("timeline-audio-clips",Hv())}
function bw(){function a(a){return!!a.media}
var b=aw();D(ij($v(),a),function(a){as(a);Wi(a)});
D(ij(b,a),function(a){Up(Kr,a);Wi(a)});
ov.clear();pv.clear();Bv=Av=!0;zv&&(zv.f=[],iu(zv,Ev))}
function cw(a){var b=Xf(uh.fa);a||(b=Cc(b,function(a){return"transition"!=a.type}));
return b}
function dw(a,b){return tj(a,function(a){return b&&("ghost-video"==a.id||"ghost-audio"==a.id)||!!a.media},!0)}
function ew(a){if(!a)return null;a=dw(a,!0);return"ghost-video"==a.id||"ghost-audio"==a.id?null:a["data-block"]}
function fw(a){return document.getElementById(a.getId())}
function gw(a,b,c){if(!vv){Mm();var d=rv,e=uh,f=hw(b)?d:e,h=a.media,k=h.role,l=h.type,m=!1,q,A;"right"==c&&(b=$i(b)?$i(b):iw(b)?Iv():Jv());var C;a:{C=a;var M=b;if(iw(C)){C=dw(C);var M=dw(M,!0),R;(R=C==M)||(C=dw(C,!0),R=M==$i(C));if(R){C=!1;break a}}C=!0}if(C){C=ew(a);a=ew(b);if(f==d)"audio"==l?"clip"==k?A=wh(d,C,a):q=Pv(h,d,a):"video"==l&&"original"==k&&(q=Pv(h,d,a));else if(m=Pf(h)&&!!Rf(h),b=b?b.media:null,m&&b&&("video"==b.type||"image"==b.type)&&"middle"==c){c=Wf(a.I);e=h.effects;k=e[e.length-
1];if(e=(q=Sf(k))?Rf(c):Qf(c,k.id))q&&"synthetic-video"==c.type&&(c.title=h.title),c.label=h.label,(h=Qf(c,"SOLID_COLOR"))&&(h.enabled=!E(Of,k.id)),e.id=k.id,h=e.parameters,e.parameters=Xa(k.parameters),e.enabled&&Za(e.parameters,h),h=k.id,(k=B("VIDEO_EDITOR_EFFECT_PROPERTIES",void 0))&&k[h]&&(h=k[h].constraints)&&h.min_length_ms&&(h=Math.max(c.end_ms,c.start_ms+h.min_length_ms),c.end_ms="synthetic-video"==c.type?c.length_ms=h:Math.min(h,c.length_ms)),e.enabled=!0;a.Qc(c);q=fw(a.I)}else"original"==
k?q=Pv(h,e,a):A=wh(e,C,a);!q&&A&&(q=fw(A.I));q&&((A=q["data-thumb"])&&Nm(A),A&&m&&lv(A,"text-overlay-tab"))}}}
function iw(a){return ej($v(),a)||a==Iv()}
function hw(a){return ej(aw(),a)||a==Jv()}
function Pv(a,b,c){var d=rv;if(vv)return null;var e=Ee(a,uv);a&&"video"==a.type&&d==b&&(e.is_soundtrack=!0);b==d&&(a=Qf(e,"VOLUME_LEVEL"))&&(a.enabled=!0);b=ph(b,e,c);return fw(b.I)}
function jw(a){if(!vv){Mm();a=dw(a).media;var b=null;if("transition"==a.type){for(var c=!1,d=0;d<uh.size();d++){var e=uh.N(d),f=e.sa();if(!f&&!c){b=e;break}c=f}if(!b&&c){Sq(rd("TOO_MANY_TRANSITIONS"));return}}c=uh;"audio"==a.type&&(c=rv);(b=Pv(a,c,b))&&(b=b["data-thumb"])&&Pf(a)&&Rf(a)&&lv(b,"text-overlay-tab")}}
function kw(a){if(!vv){Mm();var b=ew(a);iw(a)?rh(uh,b):hw(a)&&rh(rv,b)}}
function Ug(){if(0==Vg.V.f.get("compound_op_level")){for(var a in wv){var b=document.getElementById(a);b&&b["data-thumb"].update()}wv={};ov.update();pv.update();a=cw(!0);var c=cw(!1),b=Xf(rv.fa);0<sv&&Bd($v(),"full",c.length>=sv);Bd(aw(),"full",b.length>=tv);Av?(c=zv,lw()&&c.reset(),mw(),nw("EDITOR_SAVING_CHANGES",!1),yp(a,b,ow,sp(),!0,null,null,pw),Av=!1):Bv&&Nv();Bd(Hv(),"non-empty-timeline",0!=a.length);Bd(Hv(),"non-empty-audio-timeline",0!=b.length)}}
function ow(a){Fv=a.flashvars;Nv();var b=a.save_restrictions.message;Tq();b&&Sq(b);a&&a.save_successful?nw("EDITOR_SAVE_SUCCESSFUL",!1):pw()}
function pw(){nw("EDITOR_SAVE_FAILED",!0)}
function nw(a,b){var c=O("save-changes-message");c&&(rd(a),Bd(c,"failed",b),fj(c,rd(a)))}
function Nv(){var a=Fv,b=zv,c=lw();a&&c&&(cu(b),b.g=[],bu(b,a),Bv=!1);mw()}
function lw(){var a=zv;return!!(a&&a.ready&&0<a.f.length&&zc(a.f)===Ev)}
function mw(){if(lw()){var a=cw(!1);Dv(a&&0<a.length)}}
function Dv(a){zv&&Bd(zv.h,"hidden-player",!a)}
function qw(a){a?(a=dw(a),ew(a).Qc(a.media)):Ug()}
function rw(a){0<a&&$m(ov,a-1);$m(ov,a);a<ov.b.length-1&&$m(ov,a+1)}
function sw(a,b,c,d){b=b.N(a);var e=sp,f=Wf(b.I),h=f.type;f.is_soundtrack&&(h="audio");d=new Ru[h](b,d,e);T(d,"p",tw);T(d,"q",uw);T(d,"r",vw);e=d.l();c.insertBefore(e,c.childNodes[a]||null);wv[e.id]=!0;a=b.I;a.addListener("objectChanged",pa(ww,d));a.addListener("valueChanged",pa(xw,d));return d}
function Vv(a){a.X().size();a=a.b;Rv(a);D([a-1,a,a+1],Sv);Ug()}
function Xv(a){a.X().size();Tv(a.b);Ug()}
function Rv(a){var b=sw(a,uh,$v(),ov),c=b.l(),d=ov;Oc(d.b,a,0,b);$m(d,a);rw(a);mo(pv);$r(c)}
function Tv(a){var b=sw(a,rv,aw(),pv),c=b.l(),d=pv;Oc(d.b,a,0,b);$m(d,a);mo(pv);Kr.w(c)}
function Wv(a){a.X().size();var b=fw(a.X().get(0));as(b);if(b=b["data-thumb"])Fj(b,"p",tw),Fj(b,"q",uw),Fj(b,"r",vw),b.Id(),b==Jm&&(Jm=null);a=a.b;b=ov;Kc(b.b,a);$m(b,a);rw(a);mo(pv);Ug();D([a-1,a],Sv)}
function Yv(a){a.X().size();var b=fw(a.X().get(0));Up(Kr,b);if(b=b["data-thumb"])Fj(b,"p",tw),Fj(b,"q",uw),b.Id(),b==Jm&&(Jm=null);a=a.b;b=pv;Kc(b.b,a);$m(b,a);mo(pv);Ug();D([a-1,a],Uv)}
function ww(a){a.Dd();wv[a.l().id]=!0;Ug()}
function xw(a,b){if("start_ms"==b.rb||"end_ms"==b.rb){if(a.oa==ov){var c=ch(uh,a.N());rw(c)}mo(pv)}}
function Zv(){Av=!0}
function Iv(){return document.getElementById("ghost-video")}
function Jv(){return document.getElementById("ghost-audio")}
function Sv(a){yw(a,Iv(),uh)}
function Uv(a){yw(a,Jv(),rv)}
function yw(a,b,c){var d=[];if(a!=c.size()){b=c.N(a);if(!b)return;b=fw(b.I)}var e=c.N(a-1);e&&e.sa()&&d.push("after-transition");(a=c.N(a+1))&&a.sa()&&d.push("before-transition");Ad(b,["before-transition","after-transition"]);zd(b,d)}
function sp(){return nv.id}
function tw(a){a=a.target;Ed(O("mediapicker-infobox"),"mediapicker-visible","infobox-visible");var b=a.l().media,c=b.type,d=b.current_tab||"quick-fixes-tab",b=b.is_soundtrack;"video"==c&&!b||"image"==c?lv(a,d):"audio"==c||b?lv(a,"audio-effects-tab"):"synthetic-video"==c?lv(a,"text-overlay-tab"):"transition"==c&&mv.ba().show(a)}
function uw(){$q();hv&&iv(hv);qw()}
function vw(a){kw(a.target.l())}
function zw(){var a=zv;if(a&&a.ready&&(a=1E3*a.b.getCurrentTime())){var b;b=ov;var c=fn(b,a);b=c in b.K?b.K[c].Oa:-1;0>b||(b=ov.b[b].N(),E(["video","image"],Wf(b.I).type)&&(a-=b.va(),th(b,a)))}}
;var Aw,Bw,Cw,Dw,Ew,Fw,Gw,Hw,Iw={Ch:"track",Eh:"video",TEXT:"text",xh:"cc",Dh:"transition",yh:"genre",zh:"images"};function Jw(){}
Jw.prototype.Pc=function(){};
Jw.prototype.Xc=function(){};
var Kw=new Jw;function Lw(a){this.b=a}
Lw.prototype.Sb=function(){var a=Yt();cu(a);a.g=[];G(this.b,"selected")};
Lw.prototype.Qb=function(){ju(Yt(),Kw);H(this.b,"selected");qw()};
Lw.prototype.Id=function(){};
function Mw(){Qq(Nq);Aw=Nw("video");Cw=Nw("cc");O("text-tab-body")&&(Bw=Yq("text-original-template"),Ow());Gw=new po(Pw,{section:"music"},Qw,20);O("audio-tab-body")&&(Dw=Yq("audio-original-template"),Rw({}),D(Gi("audio-filter-menu"),function(a){qm(a,Sw,"audio-filter-item")}));
O("images-tab-body")&&(Ew=Yq("image-original-template"),Tw());D(Gi("mediapicker-load-photos"),function(a){X(a,"click",Uw)});
O("transition-tab-body")&&(Fw=Yq("transition-original-template"),Vw());D(Na(Iw),Ww);new Om(O("audio-search-input"),Xw);Yw()}
function Nw(a){var b=O(a+"-tab-body");if(b){var c=Yq(a+"-original-template");Zw(a,1);if(a=Q("video-thumblist",b))X(a,"keydown",$w),X(a,"focus",ax),X(a,"blur",bx);return c}return null}
function Yw(){var a=O("audio-media-list");rm(a,cx,"audio-preview");rm(a,dx,"audio-add");var a=O("video-media-list"),b=O("cc-media-list"),c=[a,b,O("images-media-list"),O("transition-media-list"),O("text-media-list")];D([a,b],function(a){rm(a,ex,"thumb-play")});
D(c,function(a){rm(a,dx,"thumb-add")})}
function fx(a){return a&&a.currentTarget?tj(a.currentTarget,function(a){return a.media}):null}
function cx(a){(a=fx(a))&&gx(a)}
function dx(a){var b=fx(a);b&&jw(b);a.stopPropagation();a.preventDefault()}
function ex(a){(a=fx(a))&&hx(a)}
function hx(a){var b=Yt();iu(b,Kw);Nm(a.selectable);a=a.media.id;b.w==a&&1==b.b.getPlayerState()?b.b.pauseVideo():au(b,a,0)||(b.w=a,b.b.loadVideoById(a));b.dispatchEvent(new $t(0))}
function Xw(a){Rw({query:a})}
function Ww(a){var b=O(a+"-search-input");b&&new Om(b,function(b){ix(a);Zw(a,1,b)})}
function jx(a){switch(a){case "video":return O("video-media-list");case "images":return O("images-media-list");case "text":return O("text-media-list");case "cc":return O("cc-media-list");case "track":return O("audio-media-list");case "transition":return O("transition-media-list");default:var b=it.ba();return(a=O(a+"-button"))?lt(b,a):null}}
function kx(a){switch(a){case "video":return Aw;case "text":return Bw;case "cc":return Cw;default:return null}}
function lx(a,b){a.is_loading=!1;Ad(a,["loading","no-results","idle"]);var c=S(a,"menu-body");c&&Ad(c,["loading","no-results","idle"]);var d=void 0;"no results"==b?d="no-results":"idle"==b?d="idle":"loading"==b&&(a.is_loading=!0,d="loading");d&&(G(a,d),c&&G(c,d))}
function ix(a){a=jx(a);var b=gl("ul",null,a),c=Gi("template",b);Ui(b);D(c,function(a){b.appendChild(a)});
Fb(a)}
function mx(a){var b=jx(a);b.next_page&&!b.is_loading&&Zw(a,b.next_page,b.query)}
function Zw(a,b,c){var d=c||"",e=jx(a),f=gj(e,function(a){return a instanceof Element&&F(a,"scroll-content")});
lx(e,"loading");nx(a,b,d,function(b){Yn(b.prefetch_url);for(var c=b.videos||[],h=O(a+"-thumblist"),m=!Q("video-original",h),q=0;q<c.length;q+=1){var A=c[q];A.role="original";A=ox(kx(a),A);h&&m&&0==q&&pk(h,A)}h=b.current_page||0;b=b.num_pages||0;e.next_page=h<b?h+1:0;e.query=d;0==b||0==c.length?lx(e,"no results"):lx(e,"has results");0<c.length&&f.scrollHeight<=e.clientHeight&&mx(a)})}
function nx(a,b,c,d){var e=jx(a);lx(e,"loading");pp(a,c,b,d,function(){lx(e,"idle")})}
function Ow(){var a=Bw;D(B("VIDEO_EDITOR_TEXT_MEDIA",void 0),function(b){b.role="original";px(a,b,Zr)})}
function Vw(){var a=Fw;D(B("VIDEO_EDITOR_TRANSITIONS",void 0),function(b){b.role="original";px(a,b,Zr)})}
function Pw(a,b){D(a,function(a){var b=oo(a);b.role="original";px(Dw,b,function(b){Zq(b,0);Jr.w(b);a.monetized&&G(b,"monetized")})});
qx(b)}
function Sw(a){var b=a.target;a=y(b,"filter-type");var c=y(b,"filter-value")||"",b=y(b,"selection-text")||"";"genre"==a&&(fj(Q("yt-uix-button-content",O("genre-button")),b),Rw({genre:c}))}
function Rw(a){var b=Gw;if((a||b.g)&&!b.L){a&&ix("track");var c=jx("track");lx(c,"loading");a?(b.g=!1,b.b=[],b.f={},Za(b.f,a,b.u),qo(b)):b.g&&qo(b)}}
function qx(a){var b=jx("track");lx(b,0==a.length?"no results":"has results")}
function Qw(){var a=jx("track");lx(a,"idle")}
function gx(a){var b=Yt(),c=a.media;b&&b.ready&&c&&"audio"==c.type&&(Nm(a.selectable),iu(b,Kw),yp([],[c],function(a){0<b.f.length&&zc(b.f)===Kw&&bu(b,a.trim_flashvars)},sp(),!1,null,"mediapicker_preview"))}
function px(a,b,c){var d=Im(a,b,void 0);a.b.parentNode.appendChild(d);d.media=b;d.selectable=new Lw(d);return c(d)}
function ox(a,b){return px(a,b,function(a){Zq(a,0);Zr(a);var c=gl("SPAN","badges",a);Ed(c,b.published?"none":"published",b.published?"published":"none");return a})}
function Uw(){var a=B("ONE_PICK_URL"),a=new at(a);pi(a.b,"hostId","yt-mediapicker");var b=B("GAPI_LOCALE");b&&pi(a.b,"hl",b);(b=B("SESSION_INDEX"))&&pi(a.b,"authuser",b);(b=B("DELEGATED_SESSION_ID"))&&pi(a.b,"groupId",b);a=a.setTitle(rd("EDITOR_ONE_PICK_TITLE"));a.i=800;a.h=600;b=new Ne;b.f.selectAlbum=!0;a=ek(ek(ek(a,b),new Me),new Oe);a.g.push(["album",{}]);a.Bb=rx;a=bt(bt(a,"multiselectEnabled"),"mineOnly");pi(a.b,"ui",2);a.getRelayUrl()||a.setRelayUrl(di(fi(ei(ri(window.location.href),void 0),
""),"//s.ytimg.com/yts/favicon-vflz7uhzw.ico").toString());if(qi(a.b,"minimal"))throw Error("use buildMinimal to build minimal picker");a.g.length&&pi(a.b,"pp",Ba(a.g));b=pi(a.b,"nav",cg(a.f)).clone();b=new bs(b.toString(),!0,null,a.i,a.h,"");b.ue=!1;b.aa=a.w;b.Se&&gs(b);es(b,a.Bb);Hw=b;Hw.Ga(!0)}
function rx(a){if("picked"==a.action){a=Ie(a);for(var b=[],c=0;c<a.length;++c)b.push(a[c].b);0<b.length&&sx(b)}}
function sx(a){var b=jx("images");lx(b,"loading");qp(a,function(a){tx(a.images)})}
function Tw(){var a=jx("images");lx(a,"loading");np("get_images",function(a){tx(a.images)},rp(sp()))}
function tx(a){for(var b=0;b<a.length;++b){var c=a[b];c.role="original";px(Ew,c,Zr)}a=jx("images");0<Gi("image-original",a).length?lx(a,"has results"):lx(a,"no results")}
function $w(a){var b=a.target,c=ok(b);if(c)switch(a.keyCode){case 37:case 39:var d=37==a.keyCode?aj(c):$i(c);d&&F(d,"video-original")&&(H(c,"selected"),pk(b,d),G(d,"selected"));a.stopPropagation();a.preventDefault();break;case 32:hx(c);a.stopPropagation();a.preventDefault();break;case 13:case 107:case 43:jw(c),a.stopPropagation(),a.preventDefault()}}
function ax(a){(a=ok(a.target))&&G(a,"selected")}
function bx(a){(a=ok(a.target))&&H(a,"selected")}
;var up="",ux=0,vx=!1;function wx(){var a=O("video-title"),b;X(a,"focus",function(){b=hb(a.value);a.select()});
X(a,"blur",function(){var c=hb(a.value);c!=b&&wp(c,function(a){var b=a.project,c=b.id;xx(function(a){a["project-id"]==c&&fj(Q("project-menu-item-title",a),b.description)})},function(){vx&&Tq()})})}
function yx(){0>=ux?(O("video-title").disabled=!0,zx(null),vv=!0,Ax(!0),ux=1):++ux}
function Bx(){1>=ux?(O("video-title").disabled=!1,zx(up),vv=!1,Ax(!1),ux=0):--ux}
function Ax(a){var b=O("annotation-link");b&&(gl("BUTTON",null,b).disabled=a)}
function Cx(){F(Q("project-menu-new"),"disabled")||confirm(rd("NEW_PROJECT_CONFIRM"))&&Dx()}
function Dx(a,b){yx();bw();var c=nv;vp(function(a){Ps(a.project.url)},a,b,function(){Bx();
Qv(c,!0)})}
function Ex(a){(a=tm(a).parentNode["project-url"])&&Ps(a)}
function Fx(){if(confirm(rd("DELETE_PROJECT_CONFIRM"))){yx();bw();var a=nv;tp(function(a){Ps(a.project.url)},function(){Bx();
Qv(a,!0)})}}
function Gx(){var a=B("VIDEO_EDITOR_PROJECT_LIST",void 0),b=O("project-menu-project-list");Ui(b);var c=new Hm(Fi("project-menu-item-template"),["title","status","age","display_class","project_id"]);D(a,function(a){var b=O("project-menu-project-list"),d=a.description,h;h=a.display_class;h="published"==h?rd("EDITOR_PROJECT_PUBLISHED"):"processing"==h?rd("EDITOR_PROJECT_PROCESSING"):"failed"==h?rd("EDITOR_PROJECT_FAILED"):"unpublished"==h?rd("EDITOR_PROJECT_UNPUBLISHED"):"";d=Im(c,{title:d,status:h,
display_class:a.display_class,age:a.age,project_id:a.id});b.appendChild(d);b={};b["project-id"]=a.id;a.url&&(b["project-url"]=a.url);Hi(d,b)});
qm(b,Hx,"project-menu-remix-button")}
function Hx(a){var b=S(a.target,"project-menu-remix-button");a=y(b,"project-id");b=F(b,"project-menu-reopen");Dx(a,b)}
function zx(a){xx(function(b){b["project-id"]==a?G(b,"selected"):H(b,"selected")})}
function xx(a){var b=O("project-menu-project-list");b&&D(P("li",null,b),a)}
;function Wt(a){"preview"==a.A&&Lv&&Lv(a)}
;Qq(nu);
r("yt.www.editor.init",function(){mp=Sq;Rr();var a=B("VIDEO_EDITOR_EFFECT_PROPERTIES",void 0),b;for(b in a){var c=a[b];Lf[b]=c.default_parameters;Mf[b]=c.initial_on_parameters}sv=B("VIDEO_EDITOR_MAX_VIDEO_CLIPS",void 0);tv=B("VIDEO_EDITOR_MAX_AUDIO_CLIPS",void 0);uv=B("VIDEO_EDITOR_DEFAULT_EFFECTS",void 0);$r(Iv());Kr.w(Jv());Er=gw;fv=qw;ov=new Tm;T(ov,"d",Gv);pv=new lo(ov);T(pv,"d",Gv);(a=Q("timeline-ruler",void 0))&&em(new to(ov,{ig:100,ag:5,Vf:1,He:!0,We:.5,Wg:[]}),a);if(b=Q("timeline-zoomslider")){a=new lu;
em(a,b);c=a.f.f;if(null!=c.Ua){c.Ua=null;var d=c.Ba;c.Ba=!0;Sn(c,Nn(c,c.Ia));Pn(c,Qn(c));Mn(c,On(c));c.Ba=d;c.Ba||c.Db||c.dispatchEvent("change")}Rn(a.f.f,0);Sn(a.f.f,.1);a.f.ub=.005;a.f.Xa=.02;T(a,"change",Kv);Km(b);yv=a;b=Ud.ba().get("edzm");""!=b&&(a=a.f,qs(a,a.g,parseFloat(b)))}T(Q("split-button",void 0),"click",zw);Vt();new Mp(O("mediapicker"),Uq);Rq=new Mp(O("infobox-container"),Uq);if(a=O("yt-editor-project-menu"))(b=Q("project-menu-new",a))&&X(b,"click",Cx),(a=Q("project-menu-delete",a))&&
X(a,"click",Fx);if(a=O("project-menu-project-list"))X(a,"click",Ex),Gx();wx();b=B("VIDEO_EDITOR_PROJECT",void 0);a=b.id;zx(a);up=a;O("video-title").value=b.description;if(b=O("annotation-link"))b.project_id.value=a;Bx();Qv(B("VIDEO_EDITOR_PROJECT",void 0));T(O("storyboard"),"click",Lm);Mw()},void 0);
r("yt.www.editor.removeClipElement",kw,void 0);r("yt.www.editor.onMediaListScroll",function(a,b){if(2>=(a.scrollHeight-a.scrollTop)/a.clientHeight)switch(b){case "video":case "cc":mx(b);break;case "track":Rw()}},void 0);
r("yt.www.editor.onMenuToggle",function(a,b){var c=Yt();c&&c.show(!b)},void 0);
r("yt.www.editor.publishVideo",function(){Mm();var a=cw(!0),b=Xf(rv.fa),c=hb(O("video-title").value);Bp(a,b,c,function(a){Ps(a.next_url)},function(){vx=!1});
vx=!0},void 0);window.archivePhotoAdd=function(images){tx(images);};}).call(this);
