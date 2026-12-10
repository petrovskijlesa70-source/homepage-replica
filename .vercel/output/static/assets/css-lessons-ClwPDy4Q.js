import{n as e,t}from"./rolldown-runtime-Dl_DZoUm.js";var n=t((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var C=Array.isArray;function w(){}var T={H:null,A:null,T:null,S:null},E=Object.prototype.hasOwnProperty;function D(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function O(e,t){return D(e.type,t,e.props)}function k(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function A(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var j=/\/+/g;function M(e,t){return typeof e==`object`&&e&&e.key!=null?A(``+e.key):t.toString(36)}function N(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(w,w):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function P(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,P(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+M(e,0):a,C(o)?(i=``,c!=null&&(i=c.replace(j,`$&/`)+`/`),P(o,r,i,``,function(e){return e})):o!=null&&(k(o)&&(o=O(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(j,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(C(e))for(var u=0;u<e.length;u++)a=e[u],s=l+M(a,u),c+=P(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+M(a,u++),c+=P(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return P(N(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function F(e,t,n){if(e==null)return e;var r=[],i=0;return P(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function I(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var L=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function R(e){var t=T.T,n={};n.types=t===null?null:t.types,T.T=n;try{var r=e(),i=T.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(w,L)}catch(e){L(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),T.T=t}}function z(e){var t=T.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else R(z.bind(null,e))}var B={map:F,forEach:function(e,t,n){F(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return F(e,function(){t++}),t},toArray:function(e){return F(e,function(e){return e})||[]},only:function(e){if(!k(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=B,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return T.H.useMemoCache(e)}},e.addTransitionType=z,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!E.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return D(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)E.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return D(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=k,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:I}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=R,e.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},e.use=function(e){return T.H.use(e)},e.useActionState=function(e,t,n){return T.H.useActionState(e,t,n)},e.useCallback=function(e,t){return T.H.useCallback(e,t)},e.useContext=function(e){return T.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return T.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return T.H.useEffect(e,t)},e.useEffectEvent=function(e){return T.H.useEffectEvent(e)},e.useId=function(){return T.H.useId()},e.useImperativeHandle=function(e,t,n){return T.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return T.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return T.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return T.H.useMemo(e,t)},e.useOptimistic=function(e,t){return T.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return T.H.useReducer(e,t,n)},e.useRef=function(e){return T.H.useRef(e)},e.useState=function(e){return T.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return T.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return T.H.useTransition()},e.version=`19.3.1`})),r=t(((e,t)=>{t.exports=n()})),i=t((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),a=t(((e,t)=>{t.exports=i()})),o=e(r()),s=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),c=e=>e.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase(),l=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase()),u=e=>{let t=l(e);return t.charAt(0).toUpperCase()+t.slice(1)},d={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeLinejoin:`round`},f=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0;return!1},p=(0,o.forwardRef)(({color:e=`currentColor`,size:t=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:i=``,children:a,iconNode:c,...l},u)=>(0,o.createElement)(`svg`,{ref:u,...d,width:t,height:t,stroke:e,strokeWidth:r?Number(n)*24/Number(t):n,className:s(`lucide`,i),...!a&&!f(l)&&{"aria-hidden":`true`},...l},[...c.map(([e,t])=>(0,o.createElement)(e,t)),...Array.isArray(a)?a:[a]])),m=(e,t)=>{let n=(0,o.forwardRef)(({className:n,...r},i)=>(0,o.createElement)(p,{ref:i,iconNode:t,className:s(`lucide-${c(u(e))}`,`lucide-${e}`,n),...r}));return n.displayName=u(e),n},h=m(`check`,[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]),g=m(`file-code-corner`,[[`path`,{d:`M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35`,key:`1wthlu`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`m5 16-3 3 3 3`,key:`331omg`}],[`path`,{d:`m9 22 3-3-3-3`,key:`lsp7cz`}]]),_=m(`lightbulb`,[[`path`,{d:`M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5`,key:`1gvzjb`}],[`path`,{d:`M9 18h6`,key:`x1upvd`}],[`path`,{d:`M10 22h4`,key:`ceow96`}]]),v=m(`link-2`,[[`path`,{d:`M9 17H7A5 5 0 0 1 7 7h2`,key:`8i5ue5`}],[`path`,{d:`M15 7h2a5 5 0 1 1 0 10h-2`,key:`1b9ql8`}],[`line`,{x1:`8`,x2:`16`,y1:`12`,y2:`12`,key:`1jonct`}]]),y=m(`palette`,[[`path`,{d:`M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z`,key:`e79jfc`}],[`circle`,{cx:`13.5`,cy:`6.5`,r:`.5`,fill:`currentColor`,key:`1okk4w`}],[`circle`,{cx:`17.5`,cy:`10.5`,r:`.5`,fill:`currentColor`,key:`f64h9f`}],[`circle`,{cx:`6.5`,cy:`12.5`,r:`.5`,fill:`currentColor`,key:`qy21gx`}],[`circle`,{cx:`8.5`,cy:`7.5`,r:`.5`,fill:`currentColor`,key:`fotxhn`}]]),b=m(`target`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`circle`,{cx:`12`,cy:`12`,r:`6`,key:`1vlfrh`}],[`circle`,{cx:`12`,cy:`12`,r:`2`,key:`1c9p78`}]]),x=a(),S={practice:[{id:`lesson-css-01-practice-first-rule`,title:`Оформи главный заголовок`,description:`Добавь CSS-правило, которое изменит цвет заголовка страницы.`,requirements:[`Добавь на страницу заголовок <h1> с текстом.`,`Создай элемент <style> и помести его внутрь документа.`,`Задай для h1 свойство color со значением navy.`],placeholder:`<!-- Добавь заголовок и правило CSS для него -->`,solution:`<style>
h1 {
  color: navy;
}
</style>
<h1>Моя страница</h1>`,hint:`Правило CSS записывается так: селектор, фигурные скобки и пары свойство: значение.`,checks:[{type:`element`,selector:`style`,error:`Добавь элемент <style> с CSS-правилом.`},{type:`heading`,heading:`h1`,error:`Добавь заголовок <h1>.`},{type:`styleRule`,selector:`h1`,property:`color`,value:`navy`,error:`Задай для h1 свойство color со значением navy.`}]},{id:`lesson-css-01-practice-page-rules`,title:`Добавь оформление текста`,description:`Оформи заголовок и абзац с помощью двух CSS-правил.`,requirements:[`Добавь заголовок <h1> и абзац <p>.`,`Внутри <style> создай отдельное правило для h1 и для p.`,`Задай заголовку цвет teal, а абзацу размер шрифта 18px.`],placeholder:`<!-- Добавь заголовок, абзац и два правила CSS -->`,solution:`<style>
h1 {
  color: teal;
}

p {
  font-size: 18px;
}
</style>
<h1>Моё увлечение</h1>
<p>Я люблю читать и узнавать новое.</p>`,hint:`У каждого селектора должны быть собственные фигурные скобки и CSS-свойства.`,checks:[{type:`element`,selector:`style`,error:`Добавь элемент <style>.`},{type:`heading`,heading:`h1`,error:`Добавь заголовок <h1>.`},{type:`paragraphs`,count:1,minLength:8,error:`Добавь описывающий абзац <p>.`},{type:`styleRule`,selector:`h1`,property:`color`,value:`teal`,error:`Добавь правило h1 с цветом teal.`},{type:`styleRule`,selector:`p`,property:`font-size`,value:`18px`,error:`Задай для абзаца размер шрифта 18px.`}]},{id:`lesson-css-01-practice-full-page`,title:`Собери страницу с CSS`,description:`Создай полный HTML-документ и добавь к нему несколько CSS-правил.`,requirements:[`Начни документ с <!doctype html> и добавь <html lang="ru">.`,`Внутри <head> размести title и элемент <style>.`,`Внутри <body> добавь заголовок и абзац.`,`Задай для body светлый фон, а для h1 цвет darkgreen.`],placeholder:`<!-- Собери HTML-страницу с CSS-оформлением -->`,solution:`<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Страница с оформлением</title>
    <style>
body {
  background-color: #f0f8f0;
}

h1 {
  color: darkgreen;
}
    </style>
  </head>
  <body>
    <h1>Мой сад</h1>
    <p>Я выращиваю цветы и зелень.</p>
  </body>
</html>`,hint:`Настройки CSS помести в <style> внутри <head>, а видимые элементы — в <body>.`,checks:[{type:`doctype`,error:`Добавь <!doctype html> в начало документа.`},{type:`rootLang`,lang:`ru`,error:`Укажи lang="ru" у элемента <html>.`},{type:`headBody`,error:`Добавь в документ разделы <head> и <body>.`},{type:`element`,selector:`style`,error:`Добавь элемент <style> внутрь <head>.`},{type:`title`,text:`Страница с оформлением`,error:`Добавь подходящий title.`},{type:`heading`,heading:`h1`,error:`Добавь заголовок страницы в <body>.`},{type:`paragraphs`,count:1,minLength:8,error:`Добавь описание в абзаце <p>.`},{type:`styleRule`,selector:`body`,property:`background-color`,value:`#f0f8f0`,error:`Задай для body светлый фон #f0f8f0.`},{type:`styleRule`,selector:`h1`,property:`color`,value:`darkgreen`,error:`Задай для h1 цвет darkgreen.`}]}],homework:[{id:`lesson-css-01-homework-profile`,title:`Оформи страницу профиля`,description:`Создай HTML-документ профиля и добавь к его элементам CSS-оформление.`,requirements:[`Добавь полный документ с <!doctype html> и <html lang="ru">.`,`Внутри <head> укажи кодировку, title и элемент <style>.`,`Внутри <body> создай заголовок и два абзаца о себе.`,`Задай заголовку цвет purple, а абзацам размер шрифта 17px.`],placeholder:`<!-- Создай страницу профиля и оформи её через CSS -->`,solution:`<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <title>Мой профиль</title>
    <style>
h1 {
  color: purple;
}

p {
  font-size: 17px;
}
    </style>
  </head>
  <body>
    <h1>Обо мне</h1>
    <p>Меня зовут Аня, я учусь создавать сайты.</p>
    <p>В свободное время я люблю рисовать.</p>
  </body>
</html>`,checks:[{type:`doctype`,error:`Добавь объявление <!doctype html>.`},{type:`rootLang`,lang:`ru`,error:`Укажи язык документа: lang="ru".`},{type:`headBody`,error:`Добавь разделы <head> и <body>.`},{type:`element`,selector:`style`,error:`Добавь правила CSS в элемент <style>.`},{type:`title`,text:`Мой профиль`,error:`Задай название вкладки «Мой профиль».`},{type:`heading`,heading:`h1`,error:`Добавь заголовок профиля <h1>.`},{type:`paragraphs`,count:2,minLength:8,error:`Добавь два абзаца о себе.`},{type:`styleRule`,selector:`h1`,property:`color`,value:`purple`,error:`Оформи заголовок цветом purple.`},{type:`styleRule`,selector:`p`,property:`font-size`,value:`17px`,error:`Задай абзацам размер шрифта 17px.`}]},{id:`lesson-css-01-homework-recipe`,title:`Сделай карточку рецепта`,description:`Подготовь страницу с рецептом и выдели CSS-правилом её название и описание.`,requirements:[`Добавь полный HTML-документ на русском языке.`,`Добавь в <head> заголовок вкладки и блок <style>.`,`В <body> размести название рецепта и описание.`,`Окрась h1 в firebrick, а для body задай цвет фона #fff8f0.`],placeholder:`<!-- Собери страницу рецепта и добавь CSS-оформление -->`,solution:`<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <title>Любимый рецепт</title>
    <style>
body {
  background-color: #fff8f0;
}

h1 {
  color: firebrick;
}
    </style>
  </head>
  <body>
    <h1>Яблочный пирог</h1>
    <p>Для пирога нужны яблоки, мука и немного корицы.</p>
  </body>
</html>`,checks:[{type:`doctype`,error:`Добавь <!doctype html> в начале.`},{type:`rootLang`,lang:`ru`,error:`Укажи lang="ru" у <html>.`},{type:`headBody`,error:`Структура должна содержать <head> и <body>.`},{type:`element`,selector:`style`,error:`Добавь <style> с правилами оформления.`},{type:`title`,text:`Любимый рецепт`,error:`Задай title «Любимый рецепт».`},{type:`heading`,heading:`h1`,error:`Добавь заголовок с названием рецепта.`},{type:`paragraphs`,count:1,minLength:8,error:`Добавь описание рецепта в <p>.`},{type:`styleRule`,selector:`body`,property:`background-color`,value:`#fff8f0`,error:`Задай фону страницы цвет #fff8f0.`},{type:`styleRule`,selector:`h1`,property:`color`,value:`firebrick`,error:`Окрась заголовок в firebrick.`}]},{id:`lesson-css-01-homework-hobby`,title:`Страница о любимом занятии`,description:`Сверстай небольшую страницу о хобби и самостоятельно подбери для неё стиль.`,requirements:[`Создай полный HTML-документ с языком ru.`,`Добавь title и CSS-блок <style> в раздел <head>.`,`В разделе <body> расскажи о хобби с помощью заголовка и двух абзацев.`,`Используй правило для h1 с color и правило для p с font-size.`],placeholder:`<!-- Сделай страницу о хобби и оформи её собственными цветами -->`,solution:`<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <title>Моё хобби</title>
    <style>
h1 {
  color: royalblue;
}

p {
  font-size: 18px;
}
    </style>
  </head>
  <body>
    <h1>Я люблю фотографировать</h1>
    <p>На прогулках я снимаю природу и городские улицы.</p>
    <p>Потом выбираю лучшие снимки и делюсь ими с друзьями.</p>
  </body>
</html>`,checks:[{type:`doctype`,error:`Начни документ с <!doctype html>.`},{type:`rootLang`,lang:`ru`,error:`Добавь к <html> атрибут lang="ru".`},{type:`headBody`,error:`Добавь отдельные разделы <head> и <body>.`},{type:`element`,selector:`style`,error:`Добавь блок CSS <style>.`},{type:`title`,text:`Моё хобби`,error:`Задай title «Моё хобби».`},{type:`heading`,heading:`h1`,error:`Добавь заголовок о выбранном хобби.`},{type:`paragraphs`,count:2,minLength:8,error:`Добавь два абзаца о хобби.`},{type:`styleRule`,selector:`h1`,property:`color`,error:`Добавь CSS-правило с селектором h1 и свойством color.`},{type:`styleRule`,selector:`p`,property:`font-size`,error:`Добавь CSS-правило с селектором p и свойством font-size.`}]}]};function C(){return(0,x.jsxs)(`article`,{className:`lesson-theory`,children:[(0,x.jsxs)(`section`,{className:`lesson-theory-section`,children:[(0,x.jsxs)(`div`,{className:`lesson-theory-heading`,children:[(0,x.jsx)(`span`,{className:`lesson-theory-icon`,children:(0,x.jsx)(y,{className:`h-4 w-4`})}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`span`,{className:`lesson-theory-kicker`,children:`БЛОК 2 · HTML + CSS`}),(0,x.jsx)(`h2`,{children:`Зачем странице CSS`})]})]}),(0,x.jsxs)(`div`,{className:`lesson-theory-card`,children:[(0,x.jsx)(`p`,{children:`HTML задаёт структуру страницы и смысл её элементов, а CSS управляет внешним видом: цветами, размерами текста, отступами и расположением. Чтобы браузер применил оформление, CSS нужно подключить к HTML-документу.`}),(0,x.jsxs)(`div`,{className:`lesson-code`,children:[(0,x.jsxs)(`div`,{className:`lesson-code-header`,children:[(0,x.jsx)(`span`,{children:`HTML и стиль в одном документе`}),(0,x.jsx)(`span`,{children:`HTML + CSS`})]}),(0,x.jsx)(`pre`,{children:(0,x.jsx)(`code`,{children:`<head>
  <style>
    h1 {
      color: royalblue;
    }
  </style>
</head>
<body>
  <h1>Моя страница</h1>
</body>`})})]}),(0,x.jsxs)(`p`,{children:[`Элемент `,(0,x.jsx)(`code`,{children:`<style>`}),` содержит CSS-код. Когда браузер встречает его в документе, правила применяются к подходящим HTML-элементам. Для небольших примеров удобно хранить стиль прямо в HTML.`]}),(0,x.jsxs)(`div`,{className:`lesson-theory-note`,children:[(0,x.jsx)(_,{className:`h-4 w-4`}),(0,x.jsx)(`p`,{children:`HTML и CSS решают разные задачи: не добавляй в HTML элементы только ради их цвета или размера — опиши оформление правилом CSS.`})]})]})]}),(0,x.jsxs)(`section`,{className:`lesson-theory-section`,children:[(0,x.jsxs)(`div`,{className:`lesson-theory-heading`,children:[(0,x.jsx)(`span`,{className:`lesson-theory-icon`,children:(0,x.jsx)(g,{className:`h-4 w-4`})}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`span`,{className:`lesson-theory-kicker`,children:`ПРАВИЛО CSS`}),(0,x.jsx)(`h2`,{children:`Селектор, свойство и значение`})]})]}),(0,x.jsxs)(`div`,{className:`lesson-theory-card`,children:[(0,x.jsxs)(`p`,{children:[`CSS-правило начинается с селектора — он выбирает элементы HTML. В фигурных скобках записывают свойства и их значения. Например, селектор `,(0,x.jsx)(`code`,{children:`h1`}),` выбирает заголовки первого уровня, а `,(0,x.jsx)(`code`,{children:`color`}),` задаёт цвет текста.`]}),(0,x.jsxs)(`div`,{className:`lesson-code lesson-code-compact`,children:[(0,x.jsxs)(`div`,{className:`lesson-code-header`,children:[(0,x.jsx)(`span`,{children:`Части правила`}),(0,x.jsx)(`span`,{children:`CSS`})]}),(0,x.jsx)(`pre`,{children:(0,x.jsx)(`code`,{children:`h1 {
  color: royalblue;
  font-size: 32px;
}`})})]}),(0,x.jsxs)(`div`,{className:`lesson-concept-list`,children:[(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`code`,{children:`h1`}),(0,x.jsx)(`p`,{children:`Селектор: выбирает заголовки первого уровня.`})]}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`code`,{children:`color`}),(0,x.jsx)(`p`,{children:`Свойство, которое отвечает за цвет текста.`})]}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`code`,{children:`royalblue`}),(0,x.jsx)(`p`,{children:`Значение свойства — выбранный цвет.`})]})]}),(0,x.jsx)(`p`,{children:`После каждого свойства ставят двоеточие, а в конце объявления — точку с запятой. Фигурные скобки объединяют объявления одного правила. Несколько свойств можно записать для одного селектора.`})]})]}),(0,x.jsxs)(`section`,{className:`lesson-theory-section`,children:[(0,x.jsxs)(`div`,{className:`lesson-theory-heading`,children:[(0,x.jsx)(`span`,{className:`lesson-theory-icon`,children:(0,x.jsx)(v,{className:`h-4 w-4`})}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`span`,{className:`lesson-theory-kicker`,children:`ПОДКЛЮЧЕНИЕ ФАЙЛА`}),(0,x.jsx)(`h2`,{children:`Внешняя таблица стилей`})]})]}),(0,x.jsxs)(`div`,{className:`lesson-theory-card`,children:[(0,x.jsxs)(`p`,{children:[`В проектах обычно хранят стили в отдельном файле с расширением `,(0,x.jsx)(`code`,{children:`.css`}),`. Чтобы подключить его, в `,(0,x.jsx)(`code`,{children:`<head>`}),` добавляют одиночный элемент`,` `,(0,x.jsx)(`code`,{children:`<link>`}),`.`]}),(0,x.jsxs)(`div`,{className:`lesson-code lesson-code-compact`,children:[(0,x.jsxs)(`div`,{className:`lesson-code-header`,children:[(0,x.jsx)(`span`,{children:`Подключение файла styles.css`}),(0,x.jsx)(`span`,{children:`HTML`})]}),(0,x.jsx)(`pre`,{children:(0,x.jsx)(`code`,{children:`<head>
  <link rel="stylesheet" href="styles.css">
</head>`})})]}),(0,x.jsxs)(`div`,{className:`lesson-concept-list`,children:[(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`code`,{children:`rel="stylesheet"`}),(0,x.jsx)(`p`,{children:`Сообщает браузеру, что подключённый файл содержит таблицу стилей.`})]}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`code`,{children:`href="styles.css"`}),(0,x.jsx)(`p`,{children:`Задаёт путь к CSS-файлу относительно HTML-документа.`})]})]}),(0,x.jsxs)(`div`,{className:`lesson-theory-takeaway`,children:[(0,x.jsx)(`strong`,{children:`Запомни`}),(0,x.jsxs)(`p`,{children:[`Для небольшого примера можно использовать `,(0,x.jsx)(`code`,{children:`<style>`}),`, а для сайта с несколькими страницами удобнее подключить общий CSS-файл через`,` `,(0,x.jsx)(`code`,{children:`<link>`}),`.`]})]})]})]}),(0,x.jsxs)(`section`,{className:`lesson-theory-section`,children:[(0,x.jsxs)(`div`,{className:`lesson-theory-heading`,children:[(0,x.jsx)(`span`,{className:`lesson-theory-icon`,children:(0,x.jsx)(h,{className:`h-4 w-4`})}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`span`,{className:`lesson-theory-kicker`,children:`ПРОВЕРКА`}),(0,x.jsx)(`h2`,{children:`Убедись, что стиль подключён`})]})]}),(0,x.jsxs)(`div`,{className:`lesson-theory-card`,children:[(0,x.jsx)(`p`,{children:`Если оформление не появилось, проверь несколько вещей:`}),(0,x.jsxs)(`div`,{className:`lesson-concept-list`,children:[(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`code`,{children:`style внутри документа`}),(0,x.jsx)(`p`,{children:`Проверь, что CSS находится в элементе style или подключённом файле.`})]}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`code`,{children:`селектор совпадает`}),(0,x.jsx)(`p`,{children:`Селектор должен выбирать существующий элемент, например h1 или p.`})]}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`code`,{children:`свойства записаны верно`}),(0,x.jsx)(`p`,{children:`Проверь двоеточие, точку с запятой и фигурные скобки.`})]})]}),(0,x.jsxs)(`div`,{className:`lesson-theory-takeaway`,children:[(0,x.jsx)(`strong`,{children:`Попробуй сам`}),(0,x.jsxs)(`p`,{children:[`Добавь правило для заголовка и измени значение `,(0,x.jsx)(`code`,{children:`color`}),`. Затем создай отдельное правило для абзаца и задай ему другое свойство.`]})]})]})]})]})}var w={practice:[{id:`lesson-css-02-practice-element-selector`,title:`Оформи заголовки`,description:`Используй селектор по названию HTML-тега, чтобы оформить все заголовки h2.`,requirements:[`Добавь в документ блок <style> и элемент <h2> с текстом.`,`Создай CSS-правило с селектором h2.`,`Задай заголовкам цвет crimson.`],placeholder:`<!-- Добавь h2 и CSS-правило для его оформления -->`,solution:`<style>
h2 {
  color: crimson;
}
</style>
<h2>Мои заметки</h2>`,hint:`Для выбора элементов по названию тега достаточно написать его имя перед фигурными скобками.`,checks:[{type:`element`,selector:`style`,error:`Добавь блок <style>.`},{type:`element`,selector:`h2`,error:`Добавь заголовок <h2>.`},{type:`styleRule`,selector:`h2`,property:`color`,value:`crimson`,error:`Создай правило h2 и задай color: crimson.`}]},{id:`lesson-css-02-practice-class-selector`,title:`Выдели важную мысль`,description:`Примени класс, чтобы одинаково оформить выбранные абзацы.`,requirements:[`Добавь два абзаца и назначь одному из них class="highlight".`,`В блоке <style> создай правило для селектора .highlight.`,`Задай выделенному элементу фон #fff2cc.`],placeholder:`<!-- Добавь абзацы и выдели один классом highlight -->`,solution:`<style>
.highlight {
  background-color: #fff2cc;
}
</style>
<p>Обычный абзац.</p>
<p class="highlight">Это важная мысль.</p>`,hint:`В HTML класс записывают в атрибуте class, а в CSS перед его именем ставят точку.`,checks:[{type:`element`,selector:`style`,error:`Добавь блок <style>.`},{type:`paragraphs`,count:2,minLength:5,error:`Добавь два абзаца.`},{type:`attribute`,selector:`p.highlight`,name:`class`,value:`highlight`,error:`Назначь одному абзацу class="highlight".`},{type:`styleRule`,selector:`.highlight`,property:`background-color`,value:`#fff2cc`,error:`Создай правило .highlight с фоном #fff2cc.`}]},{id:`lesson-css-02-practice-id-and-group`,title:`Собери страницу с разными селекторами`,description:`Оформи уникальный заголовок по id, а заголовки и абзацы — общим правилом.`,requirements:[`Добавь полный HTML-документ с заголовком id="page-title", заголовком h2 и абзацем.`,`Создай правило #page-title со свойством color: navy.`,`Создай общее правило h2, p со свойством font-family: Arial.`],placeholder:`<!-- Создай страницу и добавь правила для id и группы селекторов -->`,solution:`<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <title>Мои заметки</title>
    <style>
#page-title {
  color: navy;
}

h2, p {
  font-family: Arial;
}
    </style>
  </head>
  <body>
    <h1 id="page-title">Мои заметки</h1>
    <h2>Планы</h2>
    <p>Сегодня я изучаю CSS-селекторы.</p>
  </body>
</html>`,hint:`Для id поставь перед именем решётку. Несколько селекторов можно перечислить через запятую.`,checks:[{type:`doctype`,error:`Добавь <!doctype html>.`},{type:`rootLang`,lang:`ru`,error:`Укажи lang="ru" у <html>.`},{type:`headBody`,error:`Добавь разделы <head> и <body>.`},{type:`element`,selector:`style`,error:`Добавь блок <style>.`},{type:`title`,text:`Мои заметки`,error:`Добавь title «Мои заметки».`},{type:`attribute`,selector:`h1`,name:`id`,value:`page-title`,error:`Добавь к h1 атрибут id="page-title".`},{type:`element`,selector:`h2`,error:`Добавь подзаголовок <h2>.`},{type:`paragraphs`,count:1,minLength:8,error:`Добавь абзац с текстом.`},{type:`styleRule`,selector:`#page-title`,property:`color`,value:`navy`,error:`Создай правило #page-title с цветом navy.`},{type:`styleRule`,selector:`h2`,property:`font-family`,value:`Arial`,error:`Добавь общее правило h2, p со шрифтом Arial.`}]}],homework:[{id:`lesson-css-02-homework-profile`,title:`Оформи карточку профиля`,description:`Используй классы, чтобы выделить имя и описание в карточке профиля.`,requirements:[`Создай полный HTML-документ с заголовком и двумя абзацами.`,`Назначь заголовку класс profile-name, а одному абзацу — profile-bio.`,`Задай для .profile-name цвет darkslateblue, а для .profile-bio размер шрифта 18px.`],placeholder:`<!-- Создай страницу профиля с двумя CSS-классами -->`,solution:`<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <title>Мой профиль</title>
    <style>
.profile-name {
  color: darkslateblue;
}

.profile-bio {
  font-size: 18px;
}
    </style>
  </head>
  <body>
    <h1 class="profile-name">Аня</h1>
    <p class="profile-bio">Я учусь создавать сайты и люблю рисовать.</p>
    <p>Это моя страница профиля.</p>
  </body>
</html>`,checks:[{type:`doctype`,error:`Добавь объявление <!doctype html>.`},{type:`rootLang`,lang:`ru`,error:`Укажи lang="ru".`},{type:`headBody`,error:`Добавь разделы <head> и <body>.`},{type:`element`,selector:`style`,error:`Добавь CSS-блок <style>.`},{type:`title`,text:`Мой профиль`,error:`Задай title «Мой профиль».`},{type:`attribute`,selector:`h1`,name:`class`,value:`profile-name`,error:`Назначь заголовку class="profile-name".`},{type:`attribute`,selector:`p.profile-bio`,name:`class`,value:`profile-bio`,error:`Назначь абзацу class="profile-bio".`},{type:`paragraphs`,count:2,minLength:8,error:`Добавь два абзаца.`},{type:`styleRule`,selector:`.profile-name`,property:`color`,value:`darkslateblue`,error:`Окрась .profile-name в darkslateblue.`},{type:`styleRule`,selector:`.profile-bio`,property:`font-size`,value:`18px`,error:`Задай для .profile-bio размер шрифта 18px.`}]},{id:`lesson-css-02-homework-menu`,title:`Стилизуй меню кафе`,description:`Примени групповой селектор, чтобы одинаково оформить пункты меню.`,requirements:[`Создай полный HTML-документ с заголовком и двумя абзацами меню.`,`Добавь правило h1, p и задай ему цвет saddlebrown.`,`Добавь правило для id="special" с фоном #fff0d9.`],placeholder:`<!-- Создай меню и используй групповой селектор и id -->`,solution:`<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <title>Меню кафе</title>
    <style>
h1, p {
  color: saddlebrown;
}

#special {
  background-color: #fff0d9;
}
    </style>
  </head>
  <body>
    <h1>Меню кафе</h1>
    <p>Какао с молоком — 180 рублей.</p>
    <p id="special">Фирменный пирог — 220 рублей.</p>
  </body>
</html>`,checks:[{type:`doctype`,error:`Начни с <!doctype html>.`},{type:`rootLang`,lang:`ru`,error:`Укажи lang="ru".`},{type:`headBody`,error:`Добавь структуру <head> и <body>.`},{type:`element`,selector:`style`,error:`Добавь блок <style>.`},{type:`title`,text:`Меню кафе`,error:`Задай title «Меню кафе».`},{type:`heading`,heading:`h1`,error:`Добавь заголовок меню.`},{type:`paragraphs`,count:2,minLength:8,error:`Добавь два пункта меню.`},{type:`attribute`,selector:`p#special`,name:`id`,value:`special`,error:`Назначь фирменному блюду id="special".`},{type:`styleRule`,selector:`h1`,property:`color`,value:`saddlebrown`,error:`Создай групповое правило h1, p с цветом saddlebrown.`},{type:`styleRule`,selector:`#special`,property:`background-color`,value:`#fff0d9`,error:`Задай для #special фон #fff0d9.`}]},{id:`lesson-css-02-homework-reading`,title:`Собери страницу для чтения`,description:`Оформи заметки о книге с помощью селекторов по тегу, классу и id.`,requirements:[`Добавь полный документ с заголовком, подзаголовком, абзацем и выделенной заметкой.`,`Задай цвет #2f4f4f для h1 и h2 общим правилом.`,`Задай для .book-note курсивный стиль, а для #page-title нижнее подчёркивание.`],placeholder:`<!-- Создай заметку о книге и примени три вида селекторов -->`,solution:`<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <title>Книжная заметка</title>
    <style>
h1, h2 {
  color: #2f4f4f;
}

.book-note {
  font-style: italic;
}

#page-title {
  text-decoration: underline;
}
    </style>
  </head>
  <body>
    <h1 id="page-title">Книжная заметка</h1>
    <h2>Маленький принц</h2>
    <p>Это история о дружбе и заботе.</p>
    <p class="book-note">«Зорко одно лишь сердце».</p>
  </body>
</html>`,checks:[{type:`doctype`,error:`Добавь <!doctype html>.`},{type:`rootLang`,lang:`ru`,error:`Укажи lang="ru".`},{type:`headBody`,error:`Добавь разделы <head> и <body>.`},{type:`element`,selector:`style`,error:`Добавь блок CSS <style>.`},{type:`title`,text:`Книжная заметка`,error:`Добавь title «Книжная заметка».`},{type:`attribute`,selector:`h1`,name:`id`,value:`page-title`,error:`Назначь заголовку id="page-title".`},{type:`element`,selector:`h2`,error:`Добавь подзаголовок <h2>.`},{type:`paragraphs`,count:2,minLength:8,error:`Добавь описание и заметку.`},{type:`attribute`,selector:`p.book-note`,name:`class`,value:`book-note`,error:`Назначь цитате class="book-note".`},{type:`styleRule`,selector:`h1`,property:`color`,value:`#2f4f4f`,error:`Создай групповое правило h1, h2 с цветом #2f4f4f.`},{type:`styleRule`,selector:`.book-note`,property:`font-style`,value:`italic`,error:`Задай для .book-note курсивное начертание.`},{type:`styleRule`,selector:`#page-title`,property:`text-decoration`,value:`underline`,error:`Подчеркни заголовок правилом #page-title.`}]}]};function T(){return(0,x.jsxs)(`article`,{className:`lesson-theory`,children:[(0,x.jsxs)(`section`,{className:`lesson-theory-section`,children:[(0,x.jsxs)(`div`,{className:`lesson-theory-heading`,children:[(0,x.jsx)(`span`,{className:`lesson-theory-icon`,children:(0,x.jsx)(b,{className:`h-4 w-4`})}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`span`,{className:`lesson-theory-kicker`,children:`БЛОК 2 · HTML + CSS`}),(0,x.jsx)(`h2`,{children:`Как CSS находит элементы`})]})]}),(0,x.jsxs)(`div`,{className:`lesson-theory-card`,children:[(0,x.jsx)(`p`,{children:`Селектор — это часть CSS-правила, которая указывает, к каким HTML-элементам применить оформление. Можно выбрать все элементы определённого типа, отдельную группу с классом или один уникальный элемент по идентификатору.`}),(0,x.jsxs)(`div`,{className:`lesson-code`,children:[(0,x.jsxs)(`div`,{className:`lesson-code-header`,children:[(0,x.jsx)(`span`,{children:`Три способа выбрать элементы`}),(0,x.jsx)(`span`,{children:`CSS`})]}),(0,x.jsx)(`pre`,{children:(0,x.jsx)(`code`,{children:`p {
  color: #333;
}

.important {
  color: crimson;
}

#page-title {
  color: navy;
}`})})]}),(0,x.jsxs)(`p`,{children:[`В первом примере селектор `,(0,x.jsx)(`code`,{children:`p`}),` выбирает все абзацы. Точка перед`,` `,(0,x.jsx)(`code`,{children:`.important`}),` обозначает класс, а решётка перед `,(0,x.jsx)(`code`,{children:`#page-title`}),` — идентификатор.`]}),(0,x.jsxs)(`div`,{className:`lesson-theory-note`,children:[(0,x.jsx)(_,{className:`h-4 w-4`}),(0,x.jsxs)(`p`,{children:[`В HTML атрибуты пишутся без точки и решётки: `,(0,x.jsx)(`code`,{children:`class="important"`}),` и`,` `,(0,x.jsx)(`code`,{children:`id="page-title"`}),`. Эти символы нужны перед именами только в CSS-селекторах.`]})]})]})]}),(0,x.jsxs)(`section`,{className:`lesson-theory-section`,children:[(0,x.jsxs)(`div`,{className:`lesson-theory-heading`,children:[(0,x.jsx)(`span`,{className:`lesson-theory-icon`,children:(0,x.jsx)(g,{className:`h-4 w-4`})}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`span`,{className:`lesson-theory-kicker`,children:`КЛАСС И ИДЕНТИФИКАТОР`}),(0,x.jsx)(`h2`,{children:`Класс для группы, id для одного элемента`})]})]}),(0,x.jsxs)(`div`,{className:`lesson-theory-card`,children:[(0,x.jsxs)(`p`,{children:[`Класс удобно назначать нескольким элементам с общим оформлением. Имя класса в HTML-атрибуте `,(0,x.jsx)(`code`,{children:`class`}),` может повторяться, а CSS-селектор класса начинается с точки.`]}),(0,x.jsxs)(`div`,{className:`lesson-code lesson-code-compact`,children:[(0,x.jsxs)(`div`,{className:`lesson-code-header`,children:[(0,x.jsx)(`span`,{children:`Один класс у нескольких элементов`}),(0,x.jsx)(`span`,{children:`HTML + CSS`})]}),(0,x.jsx)(`pre`,{children:(0,x.jsx)(`code`,{children:`<p class="note">Первая заметка</p>
<p class="note">Вторая заметка</p>

<style>
  .note {
    background-color: #fff2cc;
  }
</style>`})})]}),(0,x.jsxs)(`p`,{children:[`Идентификатор `,(0,x.jsx)(`code`,{children:`id`}),` предназначен для уникального элемента на странице. В HTML указывают, например, `,(0,x.jsx)(`code`,{children:`id="main-title"`}),`, а соответствующее CSS-правило записывают с решёткой: `,(0,x.jsx)(`code`,{children:`#main-title`}),`.`]}),(0,x.jsxs)(`div`,{className:`lesson-theory-takeaway`,children:[(0,x.jsx)(`strong`,{children:`Как выбрать?`}),(0,x.jsx)(`p`,{children:`Если одинаковое оформление нужно нескольким элементам — используй класс. Для одного особого элемента подойдёт уникальный id. Имена классов и id чувствительны к регистру: написание в HTML и CSS должно совпадать.`})]})]})]}),(0,x.jsxs)(`section`,{className:`lesson-theory-section`,children:[(0,x.jsxs)(`div`,{className:`lesson-theory-heading`,children:[(0,x.jsx)(`span`,{className:`lesson-theory-icon`,children:(0,x.jsx)(h,{className:`h-4 w-4`})}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`span`,{className:`lesson-theory-kicker`,children:`КОМБИНАЦИИ СЕЛЕКТОРОВ`}),(0,x.jsx)(`h2`,{children:`Общие правила для нескольких элементов`})]})]}),(0,x.jsxs)(`div`,{className:`lesson-theory-card`,children:[(0,x.jsx)(`p`,{children:`Если нескольким типам элементов нужны одинаковые свойства, перечисли селекторы через запятую. Одно правило применится ко всем перечисленным группам.`}),(0,x.jsxs)(`div`,{className:`lesson-code lesson-code-compact`,children:[(0,x.jsxs)(`div`,{className:`lesson-code-header`,children:[(0,x.jsx)(`span`,{children:`Заголовки одного цвета`}),(0,x.jsx)(`span`,{children:`CSS`})]}),(0,x.jsx)(`pre`,{children:(0,x.jsx)(`code`,{children:`h1, h2 {
  color: #2f4f4f;
}`})})]}),(0,x.jsxs)(`p`,{children:[`Пробел между селекторами задаёт вложенный выбор. Например, `,(0,x.jsx)(`code`,{children:`.card p`}),` выбирает абзацы, расположенные внутри элемента с классом `,(0,x.jsx)(`code`,{children:`card`}),`. В отличие от списка через запятую, здесь выбираются не все абзацы, а только подходящие потомки.`]}),(0,x.jsxs)(`div`,{className:`lesson-theory-takeaway`,children:[(0,x.jsx)(`strong`,{children:`Проверь перед запуском`}),(0,x.jsx)(`p`,{children:`Сверь имена классов и id в HTML и CSS, не забудь точку у класса и решётку у id. Для общего правила используй запятую между селекторами.`})]})]})]})]})}export{y as a,g as c,a as d,r as f,S as i,h as l,w as n,v as o,C as r,_ as s,T as t,m as u};