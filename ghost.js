var w="https://night-pass-apex.daniel91132.chatgpt.site",v="https://daniel91132-art.github.io";var C=/^[A-Za-z0-9_-]{21}[AQgw]$/;var f=12*(1+Math.ceil(9e3)),q=4*Math.ceil(f/3)+128;function T(t,o){if(!Number.isSafeInteger(o)||o<=0||!Array.isArray(t)||t.length<8||t.length%4||t.length/4*12>f||!t.every(Number.isSafeInteger)||t[0]!==0||t[1]!==0||t[2]!==0||t[3]!==0||t.at(-3)!==o*100)return!1;for(let n=4;n<t.length;n+=4){let e=t[n],s=e-t[n-4],r=t[n+1]-t[n-3],a=n===t.length-4;if(s<=0||e>72e3||!a&&e%8||r<0||r>s*150+1||s>8&&r!==0||Math.abs(t[n+2])>3460||Math.abs(t[n+3])>3200)return!1}return!0}function A(t,o){if(!T(t,o))return null;let n=new Uint8Array(t.length/4*12),e=new DataView(n.buffer);for(let s=0,r=0;s<t.length;s+=4,r+=12)e.setUint32(r,t[s],!0),e.setUint32(r+4,t[s+1],!0),e.setInt16(r+8,t[s+2],!0),e.setInt16(r+10,t[s+3],!0);return n}function H(t,o){if(!(t instanceof Uint8Array)||t.length>f||t.length%12)return null;let n=new DataView(t.buffer,t.byteOffset,t.byteLength),e=[];for(let s=0;s<t.length;s+=12)e.push(n.getUint32(s,!0),n.getUint32(s+4,!0),n.getInt16(s+8,!0),n.getInt16(s+10,!0));return T(e,o)?e:null}function y(t){let o="";for(let n=0;n<t.length;n+=8192)o+=String.fromCharCode(...t.subarray(n,n+8192));return btoa(o)}function M(t){return y(t).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}var B=`#ghostSheet{
 --pad:clamp(18px,5vw,26px);color:#fff9f0;background:#101727;
 width:min(420px,92vw);margin:auto;padding:0;overflow:auto;overscroll-behavior:contain;
 max-height:calc(94dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom));
 border:1px solid #adc8f447;border-radius:14px;box-shadow:0 20px 90px #000b;
 text-align:left;touch-action:pan-y
}
#ghostSheet::backdrop{background:#030719a8;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
#ghostSheet button{outline-offset:2px;font-weight:800;border-radius:7px;min-height:46px}
#ghostSheet button:disabled{opacity:.58;cursor:wait}
#ghostSheet button:enabled:hover{filter:brightness(1.1)}
#ghostSheet .ghHero{
 position:relative;background:linear-gradient(180deg,#060c1c66,#05081800 26%,#0a132ac9 72%,#101727 100%),var(--photo) center 51%/cover;
 padding:18px var(--pad) 0;height:clamp(166px,28vh,222px);display:flex;flex-direction:column;justify-content:flex-end;
 text-shadow:0 2px 7px #010411
}
#ghostSheet .ghBrand{margin-bottom:auto;font:italic 900 17px/1.25 Logo,sans-serif;letter-spacing:.035em}
#ghostSheet .ghBrand i{font-size:.8em;color:#80fff4;letter-spacing:.1em;margin-left:3px}
#ghostSheet .ghTrack{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 12px}
#ghostSheet .ghTrack b{font-size:1.1rem;letter-spacing:.05em}
#ghostSheet .ghTrack span{font-size:14px;font-weight:700;color:#c7f7ff}
#ghostSheet .ghHero strong{font:italic 900 clamp(42px,12.4vw,60px)/1.18 Logo,sans-serif;letter-spacing:.005em}
#ghostSheet .ghClose{display:grid;place-items:center;position:absolute;right:10px;top:9px;width:44px;min-height:44px;background:#07101caa;border:1px solid #d9ecff55}
#ghostSheet .ghBody{padding:20px var(--pad) var(--pad)}
#ghostSheet h2{font-size:1.2rem;letter-spacing:.035em;line-height:1.45;margin:0 0 7px}
#ghostSheet p{margin:0;font-size:1rem;line-height:1.65;color:#cad5e8}
#ghostSheet .ghMessage{margin-top:10px;color:#87fff3;font-size:.94rem}
#ghostSheet .ghMessage:empty{display:none}
#ghostSheet input{height:46px;font:400 16px system-ui;background:#080e1c;color:#e2f7ff;border:1px solid #c8e2ff55;border-radius:6px;padding:6px 10px;user-select:text;-webkit-user-select:text;-webkit-touch-callout:default;touch-action:auto}
#ghostSheet input::selection{background:#97eeff;color:#061c2d}
#ghostSheet .ghActions{margin-top:18px;display:flex;gap:10px}
#ghostSheet .ghActions button{flex:1 0 auto;background:#ff7848;color:#1c1011;font-size:1rem;line-height:1.2;padding:0 10px}
#ghostSheet .ghActions .ghSend{background:#293854;color:white}
#ghostSheet .ghRemove{display:block;color:#dfecff;background:transparent;font-size:.92rem;margin:10px auto -10px}
@media(max-height:490px){
 #ghostSheet{width:min(690px,94vw)}
 #ghostSheet[open]{display:grid;grid-template-columns:39% 61%}
 #ghostSheet .ghHero{height:auto;min-height:100%;padding:18px}
 #ghostSheet .ghHero strong{font-size:clamp(29px,5vw,44px);padding-bottom:18px}
 #ghostSheet .ghClose{top:7px;right:7px}
 #ghostSheet .ghBrand{max-width:calc(100% - 48px)}
 #ghostSheet .ghBody{padding:14px 18px}
 #ghostSheet .ghActions{margin-top:13px}
 #ghostSheet .ghRemove{margin-top:4px}
}
@media(max-width:560px) and (max-height:490px){
 #ghostSheet[open]{display:block}
 #ghostSheet .ghHero{min-height:0;height:125px;padding:14px 18px 0}
 #ghostSheet .ghHero strong{padding:0}
}
`;var z=w+"/api/ghosts/",L=v+"/night-pass-apex/",P={mode:"cors",cache:"no-store",referrerPolicy:"no-referrer",credentials:"omit",redirect:"error"},I=new WeakMap;async function W(t,o,n,e,s){let r=e?"./art/apex01.bin":z+t+"/"+o,a=await fetch(r,{...P,signal:s});if(a.status===404||a.status===410)return null;if(!a.ok||Number(a.headers.get("Content-Length"))>f)throw Error("ghost");return H(new Uint8Array(await a.arrayBuffer()),n)}async function U(t,o,n=!1){let e=new AbortController,s=setTimeout(()=>e.abort(),1e4);try{let r=await fetch(z+t+(n?"/remove":""),{...P,method:"POST",signal:e.signal,headers:{"Content-Type":"text/plain;charset=UTF-8"},body:JSON.stringify(o)});if(!r.ok)throw Error(String(r.status));if(n)return;let{token:a,expires:h}=await r.json();if(typeof a!="string"||!C.test(a)||!Number.isSafeInteger(h))throw Error();return{url:L+"?track="+t+"&g="+a,expires:h}}finally{clearTimeout(s)}}function j(){let t=document.createElement("style");t.textContent=B,document.head.append(t);let o=document.createElement("dialog");return o.id="ghostSheet",o.lang="zh-Hant",o.setAttribute("aria-labelledby","ghostTitle"),o.setAttribute("aria-describedby","ghostPolicy"),o.innerHTML=`
  <div class="ghHero">
    <div class="ghBrand">NIGHT PASS <i>APEX</i></div>
    <div class="ghTrack"><b></b><span></span></div>
    <strong></strong>
    <button type="button" class="ghClose" aria-label="\u95DC\u9589\u5206\u4EAB"><svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" stroke-width="2"><path d="m4 4 12 12m0-12L4 16"/></svg></button>
  </div>
  <div class="ghBody">
    <h2 id="ghostTitle">\u5206\u4EAB\u8ECA\u5F71</h2>
    <p id="ghostPolicy"></p>
    <input id="ghostUrl" aria-label="\u6311\u6230\u9023\u7D50" type="text" readonly hidden>
    <p role="status" class="ghMessage"></p>
    <div class="ghActions">
      <button type="button" class="ghCreate">\u5EFA\u7ACB\u6311\u6230\u9023\u7D50</button>
      <button type="button" class="ghCopy" hidden>\u8907\u88FD\u9023\u7D50</button>
      <button type="button" class="ghSend" hidden>\u5206\u4EAB\u7D66\u670B\u53CB</button>
    </div>
    <button type="button" class="ghRemove" hidden>\u505C\u7528\u9023\u7D50</button>
  </div>`,document.body.append(o),o}function G(t){let o=new Date((t+28800)*1e3);return o.getUTCMonth()+1+" \u6708 "+o.getUTCDate()+" \u65E5 "+o.toISOString().slice(11,16)}function X(t,o,n){let e=I.get(o);(!e||e.link?.expires*1e3<=Date.now())&&(e={busy:!1},I.set(o,e));let s=document.getElementById("ghostSheet")||j(),r=i=>s.querySelector(i),a=r("#ghostPolicy"),h=r("input"),E=r(".ghMessage"),N=r("h2"),b=r(".ghSend"),p=r(".ghCopy"),c=r(".ghCreate"),x=r(".ghRemove"),k=r(".ghClose");r(".ghHero").style.setProperty("--photo",'url("./art/track/'+t.id+'.webp")'),r(".ghTrack b").textContent=t.name,r(".ghTrack span").textContent=t.plan.length+" \u5F4E\u3000/\u3000"+(o.length/1e3).toFixed(2)+" KM",r(".ghHero strong").textContent=n;let m=o.duration>600,d=!1,l=()=>s.open&&e.render===g;function g(){let i=e.link;N.textContent=i?"\u628A\u9019\u4E00\u8D9F\u50B3\u7D66\u670B\u53CB":"\u9080\u670B\u53CB\u8FFD\u4F60\u7684\u8ECA\u5F71",h.value=i?.url||"",E.textContent=e.message||"",c.hidden=!!i||m,c.disabled=e.busy,c.textContent=e.busy?"\u6B63\u5728\u5EFA\u7ACB\u2026":"\u5EFA\u7ACB\u6311\u6230\u9023\u7D50",p.hidden=h.hidden=x.hidden=!i,b.hidden=!i||!navigator.share,x.disabled=b.disabled=p.disabled=e.busy,x.textContent=e.busy?"\u6B63\u5728\u505C\u7528\u2026":d?"\u78BA\u8A8D\u505C\u7528\u9019\u500B\u9023\u7D50":"\u505C\u7528\u9023\u7D50",a.textContent=m?"\u55AE\u8D9F\u8D85\u904E 10 \u5206\u9418\uFF0C\u7121\u6CD5\u5EFA\u7ACB\u6311\u6230\u9023\u7D50\u3002\u4F60\u4ECD\u53EF\u4F7F\u7528\u91CD\u64AD\u8207\u7DF4\u7FD2\u3002":i?"\u670B\u53CB\u6703\u5728 GitHub \u7248\u6311\u6230\u3002\u6709\u6548\u81F3 "+G(i.expires)+"\uFF08\u53F0\u5317\u6642\u9593\uFF09\u3002\u96E2\u958B\u9019\u8D9F\u524D\u53EF\u505C\u7528\u9023\u7D50\u3002":"\u5EFA\u7ACB\u5F8C\u53EA\u6703\u4E0A\u50B3\u9019\u8D9F\u7684\u8CFD\u9053\u3001\u8D70\u7DDA\u548C\u6642\u9593\u3002\u62FF\u5230\u9023\u7D50\u7684\u4EBA\u90FD\u80FD\u5728 "+1209600/86400+" \u5929\u5167\u6311\u6230\u3002"}e.render=g;let S=()=>{h.focus(),h.select(),h.setSelectionRange(0,h.value.length)};function u(i){d=!1,e.message=i,l()&&g()}h.onclick=S,k.onclick=()=>s.close(),s.onclose=()=>{e.render===g&&(e.render=null)},c.onclick=async()=>{if(!(e.busy||e.link||m)){e.busy=!0,u("");try{let i=A(o.data,o.length);if(!i)throw Error("400");e.key??=M(crypto.getRandomValues(new Uint8Array(16))),e.link=await U(t.id,{key:e.key,line:y(i)})}catch(i){e.message=i.message==="429"?"\u73FE\u5728\u5206\u4EAB\u7684\u4EBA\u8F03\u591A\uFF0C\u8ACB\u7A0D\u5F8C\u91CD\u8A66\u3002":i.message==="400"?"\u9019\u8D9F\u8D70\u7DDA\u7121\u6CD5\u5206\u4EAB\uFF0C\u8ACB\u518D\u8DD1\u4E00\u6B21\u3002":"\u5EFA\u7ACB\u5931\u6557\uFF0C\u8ACB\u6AA2\u67E5\u7DB2\u8DEF\u5F8C\u91CD\u8A66\u3002"}finally{e.busy=!1,e.render?.(),l()&&e.link&&p.focus()}}},p.onclick=async()=>{let i=e.link;try{await navigator.clipboard.writeText(i.url),l()&&i===e.link&&u("\u9023\u7D50\u5DF2\u8907\u88FD\uFF0C\u53EF\u4EE5\u8CBC\u7D66\u670B\u53CB\u4E86\u3002")}catch{l()&&i===e.link&&(u("\u5DF2\u9078\u53D6\u9023\u7D50\uFF0C\u8ACB\u76F4\u63A5\u8907\u88FD\u3002"),S())}},b.onclick=async()=>{try{await navigator.share({title:"\u591C\u5CE0 NIGHT PASS",text:t.name+"\uFF0C"+n+"\u3002\u4F60\u80FD\u6BD4\u6211\u5FEB\u55CE\uFF1F",url:e.link.url})}catch(i){l()&&i.name!=="AbortError"&&u("\u66AB\u6642\u7121\u6CD5\u5206\u4EAB\uFF0C\u8ACB\u7528\u300C\u8907\u88FD\u9023\u7D50\u300D\u3002")}},x.onclick=async()=>{if(!(e.busy||!e.link)){if(!d){d=!0,e.message="\u505C\u7528\u5F8C\uFF0C\u670B\u53CB\u7121\u6CD5\u518D\u7528\u9019\u500B\u9023\u7D50\u8F09\u5165\u8ECA\u5F71\u3002",g();return}d=!1,e.busy=!0,u("");try{await U(t.id,{key:e.key},!0),e.link=e.key=null,e.message="\u9023\u7D50\u5DF2\u505C\u7528\u3002"}catch{e.message="\u6C92\u6709\u78BA\u8A8D\u505C\u7528\uFF0C\u8ACB\u6AA2\u67E5\u7DB2\u8DEF\u5F8C\u91CD\u8A66\u3002"}finally{e.busy=!1,e.render?.(),l()&&!e.link&&c.focus()}}},e.busy||(e.message=""),g(),s.showModal(),(e.busy||m?k:e.link?p:c).focus({preventScroll:!0}),s.scrollTop=0}export{W as receive,X as share};
