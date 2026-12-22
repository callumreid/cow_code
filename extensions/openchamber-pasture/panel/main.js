(()=>{var st="openchamber.sdk";var co="data-oc-scrolling",lc=`
:root {
  /* Quiet at rest like the app's own thumbs; hover gives a clear grab target. */
  --oc-scrollbar-thumb: color-mix(in srgb, var(--oc-muted, currentColor) 18%, transparent);
  --oc-scrollbar-thumb-hover: color-mix(in srgb, var(--oc-muted, currentColor) 36%, transparent);
  scrollbar-gutter: stable;
}
* {
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}
:hover, [${co}] {
  scrollbar-color: var(--oc-scrollbar-thumb) transparent;
}
/* Chromium's standard scrollbar properties otherwise override its pseudo-elements. */
@supports selector(::-webkit-scrollbar) {
  *, :hover, [${co}] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [${co}]::-webkit-scrollbar-thumb { background: var(--oc-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--oc-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [${co}] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
`;function uc(n){let e=n.documentElement;if(e.hasAttribute("data-oc-scrollbar-activity"))return;e.setAttribute("data-oc-scrollbar-activity","");let t=new WeakMap;n.addEventListener("scroll",i=>{let s=i.target===n?e:i.target;if(!(s instanceof Element))return;s.hasAttribute("data-oc-scrolling")||s.setAttribute("data-oc-scrolling","");let r=t.get(s);r!==void 0&&clearTimeout(r),t.set(s,setTimeout(()=>{t.delete(s),s.removeAttribute("data-oc-scrolling")},1e3))},{capture:!0,passive:!0})}var Hm=`(${uc.toString()})(document);`;var Fh=n=>{let e=[],t=0,i=0;return{push:s=>{for(e.push(s),i+=s.length;i-t>n&&e.length>1;){let r=e.shift();i-=r?.length??0,t=0}},pull:s=>{let r=0;for(;r<s.length&&e.length>0;){let o=e[0],a=Math.min(s.length-r,o.length-t);s.set(o.subarray(t,t+a),r),r+=a,t+=a,t>=o.length&&(e.shift(),i-=o.length,t=0)}s.fill(0,r)},clear:()=>{e.length=0,t=0,i=0},get size(){return i-t}}};var Vh=/^[a-z][a-z0-9-]{0,39}$/;var Bh=n=>Object(n)===n&&!Array.isArray(n),hc=(n,e)=>Object.keys(n).every(t=>e.includes(t)),zh=n=>String(n)===n&&n.length>=1&&n.length<=60,Gh=n=>String(n)===n&&n.length>=1&&n.length<=80,Wh=n=>{if(!Array.isArray(n)||n.length>4)return!1;let e=new Set;for(let t of n){if(!Bh(t)||!Vh.test(t.id)||!zh(t.label)||t.disabled!==void 0&&t.disabled!==!0&&t.disabled!==!1||e.has(t.id))return!1;if(e.add(t.id),t.kind==="button"){if(!hc(t,["kind","id","label","disabled"]))return!1;continue}if(t.kind!=="select"||!hc(t,["kind","id","label","value","options","disabled"])||!Gh(t.value)||!Array.isArray(t.options)||t.options.length<1||t.options.length>16)return!1;let i=new Set;for(let s of t.options){if(!Bh(s)||!hc(s,["value","label"])||!Gh(s.value)||!zh(s.label)||i.has(s.value))return!1;i.add(s.value)}if(!i.has(t.value))return!1}return!0};var Bm=1024*1024;var Xh=["{id}","{segment}","{segments+}"];var pv=new Set(Xh);var $h=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var gv=new Set($h);var dc=n=>"bytes"in n?n.bytes.byteLength:n.content.length,qh=(n,e)=>{if(n.path!==e.path||n.readOnly!==e.readOnly)return!1;if(n.encoding==="text"||e.encoding==="text")return n.encoding==="text"&&e.encoding==="text"&&n.content===e.content;if(n.bytes.byteLength!==e.bytes.byteLength)return!1;for(let t=0;t<n.bytes.byteLength;t+=1)if(n.bytes[t]!==e.bytes[t])return!1;return!0};var Yh=/^[A-Za-z0-9_-]{1,80}$/;var Kh=["left","right","top","bottom"];var Zh=(n,e=0,t={remaining:16e3})=>{if(--t.remaining<0||e>=32)return!1;if(n===null)return!0;let i=Array.isArray(n)?n:Object(n)===n?Object.values(n):[];for(let s of i)if(!Zh(s,e+1,t))return!1;return!0},fc=n=>{if(n===null||n===!0||n===!1)return!0;if(Array.isArray(n))return Object.keys(n).every(e=>/^(0|[1-9]\d*)$/.test(e)&&Number(e)<n.length)&&n.every(fc);if(Object(n)===n){let e=Object.getPrototypeOf(n);return(e===null||e===Object.prototype)&&Object.values(n).every(fc)}return String(n)===n||Number.isFinite(n)},pc=n=>{try{return String(n.id)!==n.id||!Yh.test(n.id)||!Number.isFinite(n.anchor.x)||Math.abs(n.anchor.x)>1e5||!Number.isFinite(n.anchor.y)||Math.abs(n.anchor.y)>1e5||!Number.isFinite(n.anchor.width)||!Number.isFinite(n.anchor.height)||n.anchor.width<=0||n.anchor.height<=0||n.anchor.width>1e5||n.anchor.height>1e5||!Number.isInteger(n.width)||n.width<160||n.width>640||!Number.isInteger(n.height)||n.height<48||n.height>480||n.side!==void 0&&!Kh.includes(n.side)||n.focus!==void 0&&n.focus!==!0&&n.focus!==!1||!Zh(n.data)||!fc(n.data)?!1:JSON.stringify(n.data).length<=16e3}catch{return!1}};var gc=2e3;var jh=["file","directory","other","missing"],_c=n=>!!(n&&"sessionId"in n),Ec=n=>!!(n&&"sent"in n&&!("sessionId"in n));var Qh=/^[0-9a-f]{7,64}$/i,xc=n=>Qh.test(n),lo=500,uo=32e3,ed=16e3,td=128,nd=200,id=2e3,sd=16e3,rd=80,od=200,ad=16e3;var cd=2e3;var yc=2e4,ho=1024,fo=2e6;var po=64e3,mo=8e3,Sc=4e3;var Tc=96e4,zm=60*6e4;var ld=999,ud=1e4,mr=500,hd=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],dd=["stopped","starting","ready","failed"],Gm=new Set(hd),fd=n=>Gm.has(n),pd=n=>n&&fd(n)?n:"HOST_REJECTED",ds=n=>n===void 0?!1:n===null||n===!0||n===!1||String(n)===n?!0:Number(n)===n?Number.isFinite(n):Array.isArray(n)?n.every(ds):Object(n)===n?Object.values(n).every(ds):!1,md=n=>ds(n)&&JSON.stringify(n).length<=ad,Jh=n=>n?.trim().slice(0,od)??"",fs=n=>{let e=n.id.trim().slice(0,td),t=n.title.trim().slice(0,nd),i=n.url.trim().slice(0,id),s=n.text?.trim().slice(0,sd),r=n.author?.trim().slice(0,rd),o=n.kind==="pull"?"pull":"issue",a={providerId:n.providerId.trim(),id:e,title:t||e,url:i,kind:o};if(s&&(a.text=s),r&&(a.author=r),o==="pull"){let l=Jh(n.branches?.head),c=Jh(n.branches?.base);l&&c&&(a.branches={head:l,base:c})}return md(n.data)&&(a.data=n.data),a},vc=n=>{let e=fs(n);return n.projectId&&(e.projectId=n.projectId),n.navigation&&(e.navigation=n.navigation),n.worktree&&(e.worktree=n.worktree),e},Mc=n=>{let e={text:n.text.trim().slice(0,ed)};return n.send&&(e.send=!0),e},bc=n=>n===null||!Number.isFinite(n)?null:Math.min(ld,Math.max(0,Math.round(n))),Ac=n=>Number.isFinite(n)?Math.min(ud,Math.max(0,Math.ceil(n))):0;var ps=n=>n.length>0&&n.length<=ho&&!n.includes("\0")&&!n.includes("\\");var go=n=>!n.startsWith("/")||n.includes("\0")||n.includes("\\")||n.includes("://")||n.length>cd?!1:!n.split("/").some(t=>t==="."||t===".."),Vm=new Set(dd),wc=n=>!!(n&&"status"in n&&Vm.has(String(n.status))&&!("body"in n)),_o=n=>!!(n&&"status"in n&&"body"in n&&Number.isInteger(n.status)),Rc=n=>!!(n&&"content"in n&&String(n.content)===n.content),Cc=n=>!!(n&&"written"in n&&n.written===!0),Ic=n=>!!(n&&"entries"in n&&Array.isArray(n.entries)),Wm=new Set(jh),Pc=n=>!!(n&&"kind"in n&&"size"in n&&Wm.has(String(n.kind))&&Number.isFinite(n.size)),Oc=n=>!!(n&&"text"in n&&String(n.text)===n.text&&!("status"in n)),Xm=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),$m=n=>Object(n)===n?n:null,mc=n=>String(n)===n&&n.length>0,qm=n=>{if(!mc(n.id))return null;if(n.ok===!0){let e={channel:st,v:1,type:"result",id:n.id,ok:!0};return Object(n.payload)===n.payload&&(e.payload=n.payload),e}return n.ok===!1&&mc(n.error)?{channel:st,v:1,type:"result",id:n.id,ok:!1,error:n.error,code:pd(mc(n.code)?n.code:void 0)}:null},Uc=n=>{let e=$m(n);return!e||e.channel!==st||e.v!==1?null:e.type==="result"?qm(e):!Xm.has(String(e.type))||Object(e.payload)!==e.payload?null:e};var gd=n=>"key"in n&&"metaKey"in n&&"ctrlKey"in n,Ym=n=>(n.metaKey||n.ctrlKey)&&!n.altKey&&!n.shiftKey&&n.key.toLowerCase()==="s",Be=class extends Error{code;constructor(e,t){super(t),this.name="HostRequestError",this.code=e}},_d=()=>Promise.reject(new Be("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Eo=()=>Promise.reject(new Be("BAD_PATH",`File path must be 1 to ${ho} characters without NUL or backslash.`)),xo=n=>{if(n!==void 0){if(Object(n)!==n||Array.isArray(n)||n.scope!==void 0&&n.scope!=="instance"&&n.scope!=="device")throw new Be("HOST_REJECTED",'Storage scope must be "instance" or "device".');return n.scope==="device"?"device":void 0}},$e=n=>(n.value+=1,`oc-${n.value}`),Hc=(n={})=>{let e=n.target??("window"in globalThis?window:null);if(!e)throw new Be("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let t=n.acceptSource??(M=>M===e.parent),i=n.requestTimeoutMs??yc,s=new Set,r=new Set,o=new Set,a=new Set,l=new Set,c=new Set,u=new Set,h=new Set,f=new Set,d=new Set,m=new Set,_=new Set,g=[],p=null,y=null,x=new Set,E=new Set,D=null,A=null,U=!1,O=new Map,T=new Map,S=new Map,P=!1,H={value:0},L=null,F=null,q=!1,G=!1,ie=null,K=null,Ee=M=>M?{sessionId:M.id,phase:M.busy?"started":"completed"}:null,me=M=>{e.parent.postMessage(M,"*")},Te=()=>{P||e.parent===e||_.size===0||L?.features?.lateGenerateResults!==!0||me({channel:st,v:1,type:"generate-late-listen"})},Ae=(M,C)=>{for(let se of M)try{se(C)}catch(Q){console.error(Q)}},nt=M=>{if(!(M instanceof MessageEvent)||!t(M.source))return;let C=Uc(M.data);if(!C)return;if(C.type==="workspace"){let Q=T.get(C.payload.subscriptionId);Q&&Ae([Q],C.payload.snapshot);return}if(C.type==="shells"){let Q=S.get(C.payload.subscriptionId);Q&&Ae([Q],C.payload.snapshot);return}if(C.type==="microphone-audio"){K?.queue.push(C.payload.samples);return}if(C.type==="microphone-ended"){let Q=K;if(!Q)return;K=null,Q.release(),Ae(Q.endedListeners,C.payload.reason);return}if(C.type==="ready"){L=C.payload,F=Ee(C.payload.session),Ae(s,C.payload),Ae(r,C.payload.directory),Ae(o,C.payload.session),F&&Ae(a,F),Ae(l,C.payload.connection),Ae(c,C.payload.settings),Ae(u,C.payload.item),C.payload.block&&Ae(h,C.payload.block),Te();return}if(C.type==="service-event"){Ae(f,C.payload);return}if(C.type==="generate-late"){_.size===0?g.push(C.payload):Ae(_,C.payload);return}if(C.type==="directory"){L&&(L={...L,directory:C.payload.directory}),Ae(r,C.payload.directory);return}if(C.type==="session"){L&&(L={...L,session:C.payload.session}),C.payload.session?F?.sessionId!==C.payload.session.id&&(F=Ee(C.payload.session)):F=null,Ae(o,C.payload.session);return}if(C.type==="session-lifecycle"){F=C.payload,Ae(a,C.payload);return}if(C.type==="connection"){L&&(L={...L,connection:C.payload.connection}),Ae(l,C.payload.connection);return}if(C.type==="settings"){L&&(L={...L,settings:C.payload.settings}),Ae(c,C.payload.settings);return}if(C.type==="item"){L&&(L={...L,item:C.payload.item}),Ae(u,C.payload.item);return}if(C.type==="status-control-event"){Ae(d,C.payload);return}if(C.type==="popover-closed"){Ae(m,C.payload);return}if(C.type==="action"){let Q=Re=>{P||me({channel:st,v:1,type:"action-result",id:C.id,payload:Re})},ce=y;if(!ce){Q({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>ce(C.payload)).then(()=>Q({ok:!0}),Re=>{let re=(Re instanceof Error?Re.message:String(Re)).trim();Q({ok:!1,error:(re||"Action failed.").slice(0,mr)})});return}if(C.type==="file-open"){let Q=C.payload;if(A&&qh(A,Q))return;A=Q,Ae(x,C.payload);return}if(C.type==="file-saved"){Ae(E,C.payload.version);return}if(C.type==="file-snapshot"){let Q=re=>{P||me({channel:st,v:1,type:"file-snapshot-result",id:C.id,payload:re})},ce=re=>Q({error:(re.trim()||"Could not read the edited file.").slice(0,mr)}),Re=D;if(!Re){ce("This extension does not edit files.");return}Promise.resolve().then(()=>Re(C.payload.purpose)).then(re=>{if(dc(re)>2e7){ce(`The file is over ${2e7} ${"bytes"in re?"bytes":"characters"}.`);return}if(re.version.length>256){ce(`The snapshot version is over ${256} characters.`);return}Q({snapshot:"bytes"in re?{bytes:re.bytes,version:re.version}:{content:re.content,version:re.version}})},re=>ce(re instanceof Error?re.message:String(re)));return}if(C.type==="resolve"){let Q=Re=>{me({channel:st,v:1,type:"resolve-result",id:C.id,payload:Re})},ce=p;if(!ce){Q({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>ce(C.payload)).then(Re=>Q({item:Re?fs(Re):null}),Re=>{let re=(Re instanceof Error?Re.message:String(Re)).trim();Q({error:(re||"Command failed.").slice(0,mr)})});return}let se=O.get(C.id);if(se){if(clearTimeout(se.timer),O.delete(C.id),C.ok){se.resolve(C.payload);return}se.reject(new Be(C.code,C.error))}};e.addEventListener("message",nt),me({channel:st,v:1,type:"hello"});let ee=(M,C=i)=>P||e.parent===e?Promise.reject(new Be("HOST_UNAVAILABLE","No host frame. This page is not in an iframe.")):new Promise((se,Q)=>{let ce=setTimeout(()=>{O.delete(M.id),Q(new Be("HOST_TIMEOUT","Host did not answer in time."))},C);O.set(M.id,{resolve:se,reject:Q,timer:ce}),me(M)}),ae=M=>ee(M).then(()=>{}),_e={channel:st,v:1},ge=M=>{!P&&e.parent!==e&&me(M)},ke=()=>ge({..._e,type:"file-save"}),We=()=>{!P&&e.parent!==e&&me({..._e,type:"microphone-close",id:$e(H)})},ze=async()=>{if(K)throw new Be("HOST_REJECTED","The microphone is already open in this frame.");if(L?.features?.microphone!==!0)throw new Be("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let M=globalThis.AudioContext;if(typeof M!="function")throw new Be("UNSUPPORTED","This frame has no Web Audio.");let C=new M;if(C.sampleRate<8e3||C.sampleRate>192e3)throw C.close().catch(()=>{}),new Be("UNSUPPORTED",`Audio at ${C.sampleRate} Hz is not supported.`);let se=C.state==="suspended"?C.resume().catch(()=>{}):void 0,Q=Fh(Math.round(C.sampleRate/4)),ce=C.createScriptProcessor(1024,1,1);ce.onaudioprocess=Ie=>Q.pull(Ie.outputBuffer.getChannelData(0));let Re=C.createMediaStreamDestination();ce.connect(Re);let re=new Set,Se={queue:Q,endedListeners:re,release:()=>{ce.onaudioprocess=null,ce.disconnect(),Q.clear();for(let Ie of Re.stream.getTracks())Ie.stop();C.close().catch(()=>{})}};K=Se;try{let Ie=await ee({..._e,type:"microphone-open",id:$e(H),payload:{sampleRate:C.sampleRate}},12e4);if(!Ie||!("opened"in Ie)||Ie.opened!==!0)throw new Be("HOST_REJECTED","Host did not open the microphone.");if(await se,K!==Se)throw new Be("DISCONNECTED","The microphone closed while it was opening.")}catch(Ie){throw K===Se&&(K=null),Se.release(),We(),Ie}return{stream:Re.stream,close:()=>{K===Se&&(K=null,Se.release(),We())},onEnded:Ie=>(re.add(Ie),()=>{re.delete(Ie)})}},je=M=>{!gd(M)||!Ym(M)||(M.preventDefault(),ke())},oe=M=>{!gd(M)||M.key!=="Escape"||L?.surface!=="popover"||!L.popover||(M.preventDefault(),Y(L.popover.id,"escape").catch(()=>{}))},fe=()=>{let M=L?.surface==="popover"?L.popover:void 0;if(!M)return;let C=q||G;ie!==C&&(ie=C,ne(M.id,C).catch(()=>{}))},k=()=>{L?.surface!=="popover"||q||(q=!0,fe())},Pe=M=>{L?.surface!=="popover"||M.relatedTarget!==null||!q||(q=!1,fe())},ue=()=>{L?.surface!=="popover"||G||(G=!0,fe())},be=()=>{L?.surface!=="popover"||!G||(G=!1,fe())},pe=(M,C=1024)=>{if(!M.trim()||M.length>C)throw new Be("HOST_REJECTED",`Identity must contain 1 to ${C} characters.`)},Fe=async M=>{M.kind!=="projects"&&pe(M.projectId);let C=await ee({..._e,type:"workspace-read",id:$e(H),payload:M});if(!C||!("kind"in C)||!("state"in C)||C.kind!==M.kind)throw new Be("HOST_REJECTED","Host did not return workspace data.");return C},ve=async(M,C)=>{M.kind!=="projects"&&pe(M.projectId);let se=$e(H);T.set(se,C);try{await ae({..._e,type:"workspace-subscribe",id:$e(H),payload:{subscriptionId:se,query:M}})}catch(Q){throw T.delete(se),P||me({..._e,type:"workspace-unsubscribe",id:$e(H),payload:{subscriptionId:se}}),Q}return()=>{!T.delete(se)||P||me({..._e,type:"workspace-unsubscribe",id:$e(H),payload:{subscriptionId:se}})}},I=async(M,C)=>{M.kind==="session"&&pe(M.sessionId),M.kind==="project"&&pe(M.projectId);let se=$e(H);S.set(se,C);try{await ae({..._e,type:"shells-subscribe",id:$e(H),payload:{subscriptionId:se,scope:M}})}catch(Q){throw S.delete(se),P||me({..._e,type:"shells-unsubscribe",id:$e(H),payload:{subscriptionId:se}}),Q}return()=>{!S.delete(se)||P||me({..._e,type:"shells-unsubscribe",id:$e(H),payload:{subscriptionId:se}})}},v=async M=>{if("key"in M&&(M.key.length===0||M.key.length>128))throw new Be("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(M.op==="set"&&!ds(M.value))throw new Be("HOST_REJECTED","Storage values must be JSON.");if(M.op==="set"&&new TextEncoder().encode(JSON.stringify(M.value)).length>65536)throw new Be("HOST_REJECTED","Storage value exceeds 64 KiB.");if(M.scope==="device"&&L?.features?.deviceStorage!==!0)throw new Be("UNSUPPORTED","This host does not support device storage.");let C=await ee({..._e,type:"storage",id:$e(H),payload:M});if(!C||!("storage"in C)||C.op!==M.op)throw new Be("HOST_REJECTED","Host did not return storage data.");return C},Y=(M,C)=>L?.features?.popovers!==!0&&!(L?.surface==="popover"&&L.popover?.id===M)?Promise.reject(new Be("UNSUPPORTED","This host does not support popovers.")):ae({..._e,type:"popover-close",id:$e(H),payload:C?{id:M,reason:C}:{id:M}}),ne=(M,C)=>L?.features?.popovers!==!0&&!(L?.surface==="popover"&&L.popover?.id===M)?Promise.reject(new Be("UNSUPPORTED","This host does not support popovers.")):ae({..._e,type:"popover-anchor",id:$e(H),payload:{id:M,active:C}});return e.addEventListener("keydown",oe,!0),e.addEventListener("pointerover",k),e.addEventListener("pointermove",k),e.addEventListener("pointerout",Pe),e.addEventListener("focus",ue),e.addEventListener("blur",be),{onAction:M=>(y=M,()=>{y===M&&(y=null)}),listProjects:async()=>{let M=await Fe({kind:"projects"});if(M.kind!=="projects")throw new Be("HOST_REJECTED","Expected projects.");return M},listWorktrees:async M=>{let C=await Fe({kind:"worktrees",projectId:M});if(C.kind!=="worktrees")throw new Be("HOST_REJECTED","Expected worktrees.");return C},listSessions:async M=>{let C=await Fe({kind:"sessions",projectId:M});if(C.kind!=="sessions")throw new Be("HOST_REJECTED","Expected sessions.");return C},onProjects:M=>ve({kind:"projects"},C=>{C.kind==="projects"&&M(C)}),onWorktrees:(M,C)=>ve({kind:"worktrees",projectId:M},se=>{se.kind==="worktrees"&&C(se)}),onSessions:(M,C)=>ve({kind:"sessions",projectId:M},se=>{se.kind==="sessions"&&C(se)}),onRunningShells:(M,C)=>I(M,C),readShellOutput:async(M,C)=>{pe(M,128);let se=C?.cursor;if(se!==void 0&&(!Number.isInteger(se)||se<0))throw new Be("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let Q=C?.tailBytes;if(Q!==void 0&&(!Number.isInteger(Q)||Q<1||Q>65536))throw new Be("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${65536}.`);let Re=await ee({..._e,type:"shell-output",id:$e(H),payload:{shellId:M,cursor:se,tailBytes:Q}});if(!Re||typeof Re.output!="string"||!Number.isFinite(Re.cursor))throw new Be("HOST_REJECTED","Host did not return shell output.");return Re},stopShell:async M=>{if(pe(M,128),(await ee({..._e,type:"shell-stop",id:$e(H),payload:{shellId:M}}))?.stopped!==!0)throw new Be("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async M=>{pe(M),await ae({..._e,type:"open-session",id:$e(H),payload:{sessionId:M}})},storage:{get:async(M,C)=>{let se=xo(C),Q={op:"get",key:M};se&&(Q.scope=se);let ce=await v(Q);return ce.op==="get"&&ce.found?ce.value:void 0},set:async(M,C,se)=>{let Q=xo(se),ce={op:"set",key:M,value:C};Q&&(ce.scope=Q),await v(ce)},delete:async(M,C)=>{let se=xo(C),Q={op:"delete",key:M};se&&(Q.scope=se),await v(Q)},keys:async M=>{let C=xo(M),se={op:"keys"};C&&(se.scope=C);let Q=await v(se);if(Q.op!=="keys")throw new Be("HOST_REJECTED","Expected storage keys.");return Q.keys}},onReady:M=>(s.add(M),L&&M(L),()=>{s.delete(M)}),onDirectory:M=>(r.add(M),L&&M(L.directory),()=>{r.delete(M)}),onSession:M=>(o.add(M),L&&M(L.session),()=>{o.delete(M)}),onSessionLifecycle:M=>(a.add(M),F&&M(F),()=>{a.delete(M)}),onConnection:M=>(l.add(M),L&&M(L.connection),()=>{l.delete(M)}),onSettings:M=>(c.add(M),L&&M(L.settings),()=>{c.delete(M)}),onItem:M=>(u.add(M),L&&M(L.item),()=>{u.delete(M)}),onBlock:M=>(h.add(M),L?.block&&M(L.block),()=>{h.delete(M)}),onServiceEvent:M=>(f.add(M),()=>{f.delete(M)}),onStatusControl:M=>(d.add(M),()=>{d.delete(M)}),onPopoverClosed:M=>(m.add(M),()=>{m.delete(M)}),setStatusControls:M=>L?.features?.statusControls!==!0?Promise.reject(new Be("UNSUPPORTED","This host does not support status controls.")):Wh(M)?ae({..._e,type:"status-controls",id:$e(H),payload:{controls:M}}):Promise.reject(new Be("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options.")),openPopover:M=>L?.features?.popovers!==!0?Promise.reject(new Be("UNSUPPORTED","This host does not support popovers.")):pc(M)?ae({..._e,type:"popover-open",id:$e(H),payload:M}):Promise.reject(new Be("HOST_REJECTED","Popover requests need bounded geometry and JSON data.")),closePopover:Y,setPopoverAnchorActive:ne,onResolve:M=>(p=M,()=>{p===M&&(p=null)}),toast:M=>{let C=M.message.trim();return!C||C.length>lo?Promise.reject(new Be("HOST_REJECTED",`Toast message must contain 1 to ${lo} characters.`)):M.copy&&M.copy!==!0&&(!M.copy.text.length||M.copy.text.length>uo)?Promise.reject(new Be("HOST_REJECTED",`Toast copy text must contain 1 to ${uo} characters.`)):ae({channel:st,v:1,type:"toast",id:$e(H),payload:{...M,message:C}})},openUrl:M=>ae({channel:st,v:1,type:"open-url",id:$e(H),payload:{url:M}}),openCommit:M=>xc(M)?ae({channel:st,v:1,type:"open-commit",id:$e(H),payload:{sha:M}}):Promise.reject(new Be("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),answerBlock:M=>ae({channel:st,v:1,type:"block-answer",id:$e(H),payload:{text:M.trim().slice(0,gc)}}),openSurface:M=>ae({channel:st,v:1,type:"open-surface",id:$e(H),payload:{surfaceId:M}}),writeClipboard:M=>ae({channel:st,v:1,type:"clipboard-write",id:$e(H),payload:{text:M}}),compose:M=>ae({channel:st,v:1,type:"compose",id:$e(H),payload:M}),attach:M=>ae({channel:st,v:1,type:"attach",id:$e(H),payload:fs(M)}),startSession:async M=>{M.projectId!==void 0&&pe(M.projectId);let C=M.worktree;C&&C!==!0&&(C.kind==="existing"?pe(C.directory):(C.name!==void 0&&pe(C.name,200),C.baseBranch!==void 0&&pe(C.baseBranch,200)));let se=await ee({channel:st,v:1,type:"start-session",id:$e(H),payload:vc(M)},n.requestTimeoutMs??18e4);if(!_c(se))throw new Be("HOST_REJECTED","Host did not return a session.");return se},prompt:M=>ee({channel:st,v:1,type:"prompt",id:$e(H),payload:Mc(M)}).then(C=>{if(!Ec(C))throw new Be("HOST_REJECTED","Host did not return a prompt result.");return C}),sessionLink:M=>ae({channel:st,v:1,type:"session-link",id:$e(H),payload:fs(M)}),close:()=>ae({channel:st,v:1,type:"close",id:$e(H)}),oauthStart:()=>ae({channel:st,v:1,type:"oauth-start",id:$e(H)}),oauthDisconnect:()=>ae({channel:st,v:1,type:"oauth-disconnect",id:$e(H)}),request:M=>(go(M.path)?ee({channel:st,v:1,type:"request",id:$e(H),payload:M}):_d()).then(C=>{if(!_o(C))throw new Be("HOST_REJECTED","Host request result was empty.");return C}),serviceRequest:M=>(go(M.path)?ee({channel:st,v:1,type:"service-request",id:$e(H),payload:M}):_d()).then(C=>{if(!_o(C))throw new Be("HOST_REJECTED","Host service request result was empty.");return C}),serviceStatus:()=>ee({channel:st,v:1,type:"service-status",id:$e(H)}).then(M=>{if(!wc(M))throw new Be("HOST_REJECTED","Host did not return service status.");return M}),readFile:M=>(ps(M)?ee({channel:st,v:1,type:"file-read",id:$e(H),payload:{path:M}}):Eo()).then(C=>{if(!Rc(C))throw new Be("HOST_REJECTED","Host did not return file content.");return C}),writeFile:(M,C)=>ps(M)?C.length>fo?Promise.reject(new Be("FILE_TOO_LARGE",`Content is over ${fo} characters.`)):ee({channel:st,v:1,type:"file-write",id:$e(H),payload:{path:M,content:C}}).then(se=>{if(!Cc(se))throw new Be("HOST_REJECTED","Host did not confirm the write.");return se}):Eo(),listDir:M=>(ps(M)?ee({channel:st,v:1,type:"file-list",id:$e(H),payload:{path:M}}):Eo()).then(C=>{if(!Ic(C))throw new Be("HOST_REJECTED","Host did not return directory entries.");return C}),stat:M=>(ps(M)?ee({channel:st,v:1,type:"file-stat",id:$e(H),payload:{path:M}}):Eo()).then(C=>{if(!Pc(C))throw new Be("HOST_REJECTED","Host did not return file status.");return C}),generate:M=>{let C=M.prompt.trim(),se=M.system?.trim();if(C.length===0||C.length>po)return Promise.reject(new Be("HOST_REJECTED",`Prompt must be 1 to ${po} characters.`));if(se!==void 0&&(se.length===0||se.length>mo))return Promise.reject(new Be("HOST_REJECTED",`System prompt must be 1 to ${mo} characters.`));let Q=M.maxOutputTokens===void 0?void 0:Math.min(Sc,Math.max(1,Math.floor(M.maxOutputTokens)));if(Q!==void 0&&!Number.isFinite(Q))return Promise.reject(new Be("HOST_REJECTED","maxOutputTokens must be a number."));let ce={prompt:C};return se!==void 0&&(ce.system=se),Q!==void 0&&(ce.maxOutputTokens=Q),ee({channel:st,v:1,type:"generate",id:$e(H),payload:ce},n.requestTimeoutMs??Tc).then(Re=>{if(!Oc(Re))throw new Be("HOST_REJECTED","Host did not return generated text.");return Re})},onLateGenerateResult:M=>{_.add(M);for(let C of g.splice(0))Ae([M],C);return Te(),()=>{_.delete(M)}},openMicrophone:ze,setBadge:M=>ae({channel:st,v:1,type:"badge",id:$e(H),payload:{count:bc(M)}}),setHeight:M=>ae({channel:st,v:1,type:"resize",id:$e(H),payload:{height:Ac(M)}}),onFileOpen:M=>(x.add(M),U||(U=!0,e.addEventListener("keydown",je,!0)),A&&M(A),()=>{x.delete(M)}),onFileSnapshot:M=>(D=M,()=>{D===M&&(D=null)}),onFileSaved:M=>(E.add(M),()=>{E.delete(M)}),reportFileChange:M=>ge({..._e,type:"file-change",payload:{dirty:M.dirty,edited:M.edited}}),requestFileSave:ke,reportFileUnsupported:()=>ge({..._e,type:"file-unsupported"}),dispose:()=>{for(let M of T.keys())me({..._e,type:"workspace-unsubscribe",id:$e(H),payload:{subscriptionId:M}});T.clear();for(let M of S.keys())me({..._e,type:"shells-unsubscribe",id:$e(H),payload:{subscriptionId:M}});S.clear(),K&&(We(),K.release(),K=null),P=!0,p=null,y=null,D=null,x.clear(),E.clear(),U&&e.removeEventListener("keydown",je,!0),e.removeEventListener("message",nt),e.removeEventListener("keydown",oe,!0),e.removeEventListener("pointerover",k),e.removeEventListener("pointermove",k),e.removeEventListener("pointerout",Pe),e.removeEventListener("focus",ue),e.removeEventListener("blur",be);for(let M of O.values())clearTimeout(M.timer),M.reject(new Be("HOST_UNAVAILABLE","Host client was disposed."));O.clear(),s.clear(),r.clear(),o.clear(),a.clear(),l.clear(),c.clear(),u.clear(),h.clear(),f.clear(),d.clear(),m.clear(),_.clear(),g.length=0}}};var vd=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Uv=new Set(vd);var Km=10*6e4;var Zm=10*6e4;var Jm=10*6e4;var jm=10*6e4;var Md=["none","agent","user"];var Nv=new Set(Md);var Qm=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],eg=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],bd=(n,e)=>{e.style.colorScheme=n.mode;for(let[t,i]of Qm)e.style.setProperty(t,n.tokens[i]);for(let[t,i,s]of eg){let r=n.tokens[s]??"";e.style.setProperty(t,r),e.style.setProperty(i,r)}e.style.setProperty("font-family",n.tokens.font),e.style.setProperty("font-size",n.tokens.fontSize??"0.875rem"),e.style.setProperty("line-height","1.45"),e.style.setProperty("color",n.tokens.foreground)},Fc=(n,e)=>{bd(n.theme,e),e.dataset&&(e.dataset.ocSurface=n.surface,e.dataset.ocTheme=n.theme.mode)};var tg={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},Mt=(n,e)=>`var(--${n}, var(--oc-${tg[n]}, ${e}))`,Vn=Mt("surface-background","transparent"),So=Mt("surface-elevated","transparent"),ms=Mt("surface-elevated-foreground","inherit"),ln=Mt("surface-foreground","inherit"),wt=Mt("surface-muted-foreground","gray"),ng=Mt("surface-muted","transparent"),ki=Mt("interactive-border","currentColor"),nn=Mt("interactive-hover","transparent"),Hi=Mt("interactive-active","transparent"),Bc=Mt("interactive-selection","transparent"),zc=Mt("interactive-selection-foreground","inherit"),Gn=Mt("primary","currentColor"),Gc=Mt("primary-text","inherit"),Vc=Mt("error-text","inherit"),ig=Mt("font-sans","inherit"),Wc=Mt("font-mono","monospace"),Cd=Mt("radius","9px"),Xc=`calc(${Cd} - 2px)`,Ad=`calc(${Cd} - 4px)`,Rt=(n,e,t="transparent")=>`color-mix(in srgb, ${n} ${e}%, ${t})`,wd=`background-image: linear-gradient(${nn}, ${nn});`,$c=(n,e="0.5px")=>`box-shadow: inset 0 0 0 ${e} ${n}, var(--oc-sdk-field-lift);`,qc="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Rd="box-shadow: var(--oc-sdk-lit);",Yc=`inset 0 0.5px 0 0 ${Rt(ln,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,sg=`
:root {
  --oc-sdk-edge: ${Rt(ln,16)};
  --oc-sdk-field-bg: ${So};
  --oc-sdk-raised-bg: ${Vn};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${Rt(ln,14)};
  --oc-sdk-field-bg: ${Rt(Vn,50,So)};
  --oc-sdk-raised-bg: ${So};
  --oc-sdk-field-lift: ${Yc};
  --oc-sdk-raised-lift: ${Yc};
  --oc-sdk-lit: ${Yc};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,yo=n=>{let e=Mt(`status-${n}`,"currentColor");return`
.oc-sdk[data-tone="${n}"], .oc-sdk [data-tone="${n}"] { --oc-sdk-tone: ${e}; --oc-sdk-tone-text: ${Mt(`${n}-text`,"inherit")}; }`},de=n=>`calc(${n}rem / 14)`,rg=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${de(8)}; height: ${de(32)}; padding: 0 ${de(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${de(6)}; height: ${de(28)}; padding: 0 ${de(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${de(4)}; height: ${de(24)}; padding: 0 ${de(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${de(14)}; height: ${de(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${de(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${de(32)}; padding: 0 ${de(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${de(8)} ${de(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${de(34)}; padding-right: ${de(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${de(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${de(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${de(24)}; height: ${de(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${de(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${de(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${de(28)}; padding: 0 ${de(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${de(2)}; min-width: ${de(160)}; max-width: calc(100vw - ${de(16)}); max-height: min(${de(320)}, calc(100vh - ${de(16)})); overflow: auto; padding: ${de(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${de(2)} ${de(2)} ${de(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${de(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${de(8)}; width: 100%; padding: ${de(6)} ${de(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${de(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${de(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${de(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${de(14)}; height: ${de(14)}; margin-top: ${de(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${de(36)}; height: ${de(20)}; --oc-sdk-thumb-travel: ${de(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${de(2)}; left: ${de(2)}; width: ${de(16)}; height: ${de(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${de(2)}; padding: ${de(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${de(6)}; height: ${de(28)}; padding: 0 ${de(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${de(1)} ${de(6)}; font-size: ${de(11)}; font-weight: 500; line-height: ${de(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${de(8)}; width: 100%; padding: ${de(6)} ${de(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${de(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${de(16)} ${de(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${de(4)}; padding: ${de(40)} ${de(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${de(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${de(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${de(16)}; height: ${de(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${de(12)}; height: ${de(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${de(12)}; padding: ${de(8)} ${de(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${de(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${de(8)}; width: 100%; margin: ${de(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${de(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${de(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${de(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${de(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${de(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${de(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${de(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${de(36)}; height: ${de(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${de(44)}; }
  .oc-sdk-check { min-height: ${de(36)}; padding: ${de(8)} 0; }
}
`,Id=`${sg}
.oc-sdk { color: ${ln}; font-family: ${ig}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${wd} }
.oc-sdk-mono { font-family: ${Wc}; }
.oc-sdk-muted { color: ${wt}; }
${yo("success")}${yo("warning")}${yo("error")}${yo("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Gn}; --oc-sdk-tone-text: ${Gc}; }

.oc-sdk-btn { border-radius: ${Xc}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Ad}; }
.oc-sdk-btn[data-variant="default"] { color: ${Gc}; background: ${Rt(Gn,10,Vn)}; border-color: ${Rt(Gn,12)}; ${Rd} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${Rt(Gn,16,Vn)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${Rt(Gn,22,Vn)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${ng}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${nn}, ${nn}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${Hi}, ${Hi}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${ms}; ${qc} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${nn}, ${nn}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${Hi}, ${Hi}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${nn}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${Hi}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${Mt("status-error","red")}; color: ${Vc}; background: ${Rt("var(--oc-sdk-tone)",7,Vn)}; border-color: ${Rt("var(--oc-sdk-tone)",12)}; ${Rd} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${Rt("var(--oc-sdk-tone)",9,Vn)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${Rt("var(--oc-sdk-tone)",11,Vn)}; box-shadow: none; }

.oc-sdk-field-note { color: ${wt}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Vc}; }
.oc-sdk-input { border-radius: ${Xc}; background: var(--oc-sdk-field-bg); color: ${ms}; ${$c("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${wt}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${nn}, ${nn}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${$c(Rt(ln,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${$c(Mt("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Wc}; }

.oc-sdk-search-icon { color: ${wt}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${Gn}; }
.oc-sdk-search-clear { border-radius: ${Ad}; color: ${wt}; }
.oc-sdk-search-clear:hover { background: ${nn}; color: ${ln}; }

.oc-sdk-trigger { border-radius: ${Xc}; background: var(--oc-sdk-raised-bg); color: ${ms}; ${qc} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${nn}, ${nn}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${Hi}, ${Hi}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${wt}; }
.oc-sdk-trigger-chevron { color: ${wt}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${ms}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${So}; background-clip: padding-box; color: ${ms}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${nn}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Bc}; color: ${zc}; }
.oc-sdk-option-check { color: ${ln}; }
.oc-sdk-option[data-destructive="true"] { color: ${Vc}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${Rt(Mt("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${wt}; }
.oc-sdk-popup-empty { color: ${wt}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${ki}; border-radius: 4px; color: ${ln}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${Rt(ln,60,ki)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${ki}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Vn}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${Gn}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${wd} }
.oc-sdk-check-desc { color: ${wt}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${Rt(ln,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${wt}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${ln}; }
.oc-sdk-tab[aria-selected="true"] { color: ${zc}; background: ${Bc}; border-color: ${ki}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${ms}; background: var(--oc-sdk-raised-bg); ${qc} }
.oc-sdk-tab-count { color: ${wt}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${Rt(ln,6)}; color: ${wt}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${Rt("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${nn}; }
.oc-sdk-row[aria-selected="true"] { background: ${Bc}; color: ${zc}; }
.oc-sdk-row-lead { font-family: ${Wc}; color: ${wt}; }
.oc-sdk-row-sub { color: ${wt}; }
.oc-sdk-row-meta { color: ${wt}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${wt}; }

.oc-sdk-empty-body { color: ${wt}; }

.oc-sdk-spinner { color: ${wt}; }
.oc-sdk-spinner-ring { border-color: ${ki}; border-top-color: ${Gn}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${Rt("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${wt}; }

.oc-sdk-separator { color: ${wt}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${Rt(ki,40)}; }

.oc-sdk-progress-label { color: ${wt}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${Rt(ln,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Gn}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${Mt("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${Mt("success-text","inherit")}; }

.oc-sdk-text a { color: ${Gc}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${Rt(ki,60)}; }
`,$t=`
${lc}
${rg}
${Id}`;var Pd="oc-sdk-ui-style",gs=n=>{for(;n.firstChild;)n.removeChild(n.firstChild)},qt=n=>{let e=document.getElementById(Pd);if(e instanceof HTMLStyleElement){e.textContent!==n&&(e.textContent=n);return}uc(document);let t=document.createElement("style");t.id=Pd,t.textContent=n,document.head.appendChild(t)},Nt=(n,e)=>{let t=document.createElement(n);return e&&(t.className=e),t},gi=n=>{let e=Nt("button",n);return e.type="button",e};var _s=(n,e="vertical")=>{let[t,i]=e==="vertical"?["ArrowDown","ArrowUp"]:["ArrowRight","ArrowLeft"];return n.key===t||n.ctrlKey&&n.key.toLowerCase()==="n"?"next":n.key===i||n.ctrlKey&&n.key.toLowerCase()==="p"?"previous":n.key==="Home"?"first":n.key==="End"?"last":null},Es=(n,e,t)=>{let i=n.filter(l=>!l.disabled);if(i.length===0)return null;let s=i[0],r=i[i.length-1];if(t==="first"||!s||!r)return s?.id??null;if(t==="last")return r.id;let o=i.findIndex(l=>l.id===e);return o===-1?t==="next"?s.id:r.id:i[Math.min(i.length-1,Math.max(0,o+(t==="next"?1:-1)))]?.id??null};var Kc=(n,e)=>{qt($t);let t=e,i=Nt("div","oc-sdk oc-sdk-tabs");i.setAttribute("role","tablist"),n.append(i);let s=()=>{gs(i),i.dataset.track=t.trackBackground?"true":"false";for(let o of t.items){let a=gi("oc-sdk-tab");a.setAttribute("role","tab");let l=o.id===t.activeId;a.setAttribute("aria-selected",l?"true":"false"),a.tabIndex=l?0:-1,a.dataset.id=o.id;let c=Nt("span");if(c.textContent=o.label,a.append(c),o.count!==void 0){let u=Nt("span","oc-sdk-tab-count");u.textContent=String(o.count),a.append(u)}a.addEventListener("click",()=>{o.id!==t.activeId&&t.onChange(o.id)}),i.append(a)}},r=o=>{let a=_s(o,"horizontal");if(!a)return;let l=Es(t.items,t.activeId,a);if(l&&l!==t.activeId){o.preventDefault(),t.onChange(l);let c=i.querySelector(`[data-id="${CSS.escape(l)}"]`);c instanceof HTMLElement&&c.focus()}};return i.addEventListener("keydown",r),s(),{update:o=>{t={...t,...o},s()},dispose:()=>{i.removeEventListener("keydown",r),i.remove()}}};var ts={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ug=0,Od=1,hg=2;var qf=1,ju=2,Zn=3,Ai=0,sn=1,Wt=2,Mi=0,ks=1,ei=2,Ud=3,Ld=4,dg=5,$i=100,fg=101,pg=102,mg=103,gg=104,_g=200,Eg=201,xg=202,yg=203,Il=204,Pl=205,Sg=206,Tg=207,vg=208,Mg=209,bg=210,Ag=211,wg=212,Rg=213,Cg=214,Ol=0,Ul=1,Ll=2,zs=3,Nl=4,Dl=5,kl=6,Hl=7,Yf=0,Ig=1,Pg=2,bi=0,Og=1,Ug=2,Lg=3,Qu=4,Ng=5,Dg=6,kg=7;var Kf=300,Gs=301,Vs=302,Fl=303,Bl=304,ka=306,Ws=1e3,Jn=1001,zl=1002,dn=1003,Hg=1004;var vo=1005;var Ln=1006,Jc=1007;var Ki=1008;var ti=1009,Zf=1010,Jf=1011,Or=1012,eh=1013,Zi=1014,Nn=1015,Xr=1016,th=1017,nh=1018,Xs=1020,jf=35902,Qf=1021,ep=1022,wn=1023,tp=1024,np=1025,Hs=1026,$s=1027,ih=1028,sh=1029,ip=1030,rh=1031;var oh=1033,Jo=33776,jo=33777,Qo=33778,ea=33779,Gl=35840,Vl=35841,Wl=35842,Xl=35843,$l=36196,ql=37492,Yl=37496,Kl=37808,Zl=37809,Jl=37810,jl=37811,Ql=37812,eu=37813,tu=37814,nu=37815,iu=37816,su=37817,ru=37818,ou=37819,au=37820,cu=37821,ta=36492,lu=36494,uu=36495,sp=36283,hu=36284,du=36285,fu=36286;var na=2300,pu=2301,jc=2302,Nd=2400,Dd=2401,kd=2402;var Fg=3200,Bg=3201;var rp=0,zg=1,vi="",Ot="srgb",js="srgb-linear",Ha="linear",pt="srgb";var xs=7680;var Hd=519,Gg=512,Vg=513,Wg=514,op=515,Xg=516,$g=517,qg=518,Yg=519,Fd=35044;var Bd="300 es",jn=2e3,ia=2001,ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zd=1234567,Ar=Math.PI/180,Ur=180/Math.PI;function is(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function Lt(n,e,t){return Math.max(e,Math.min(t,n))}function ah(n,e){return(n%e+e)%e}function Kg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Zg(n,e,t){return n!==e?(t-n)/(e-n):0}function wr(n,e,t){return(1-t)*n+t*e}function Jg(n,e,t,i){return wr(n,e,1-Math.exp(-t*i))}function jg(n,e=1){return e-Math.abs(ah(n,e*2)-e)}function Qg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function e0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function t0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function n0(n,e){return n+Math.random()*(e-n)}function i0(n){return n*(.5-Math.random())}function s0(n){n!==void 0&&(zd=n);let e=zd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function r0(n){return n*Ar}function o0(n){return n*Ur}function a0(n){return(n&n-1)===0&&n!==0}function c0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function l0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function u0(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ls(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Qt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Fa={DEG2RAD:Ar,RAD2DEG:Ur,generateUUID:is,clamp:Lt,euclideanModulo:ah,mapLinear:Kg,inverseLerp:Zg,lerp:wr,damp:Jg,pingpong:jg,smoothstep:Qg,smootherstep:e0,randInt:t0,randFloat:n0,randFloatSpread:i0,seededRandom:s0,degToRad:r0,radToDeg:o0,isPowerOfTwo:a0,ceilPowerOfTwo:c0,floorPowerOfTwo:l0,setQuaternionFromProperEuler:u0,normalize:Qt,denormalize:Ls},le=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],m=i[8],_=s[0],g=s[3],p=s[6],y=s[1],x=s[4],E=s[7],D=s[2],A=s[5],U=s[8];return r[0]=o*_+a*y+l*D,r[3]=o*g+a*x+l*A,r[6]=o*p+a*E+l*U,r[1]=c*_+u*y+h*D,r[4]=c*g+u*x+h*A,r[7]=c*p+u*E+h*U,r[2]=f*_+d*y+m*D,r[5]=f*g+d*x+m*A,r[8]=f*p+d*E+m*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,m=t*h+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=h*_,e[1]=(s*c-u*i)*_,e[2]=(a*i-s*o)*_,e[3]=f*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Qc.makeScale(e,t)),this}rotate(e){return this.premultiply(Qc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qc=new Je;function ap(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function h0(){let n=sa("canvas");return n.style.display="block",n}var Gd={};function Mr(n){n in Gd||(Gd[n]=!0,console.warn(n))}function d0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function f0(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function p0(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var lt={enabled:!0,workingColorSpace:js,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===pt&&(n.r=Qn(n.r),n.g=Qn(n.g),n.b=Qn(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===pt&&(n.r=Fs(n.r),n.g=Fs(n.g),n.b=Fs(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===vi?Ha:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Qn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vd=[.64,.33,.3,.6,.15,.06],Wd=[.2126,.7152,.0722],Xd=[.3127,.329],$d=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);lt.define({[js]:{primaries:Vd,whitePoint:Xd,transfer:Ha,toXYZ:$d,fromXYZ:qd,luminanceCoefficients:Wd,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:Vd,whitePoint:Xd,transfer:pt,toXYZ:$d,fromXYZ:qd,luminanceCoefficients:Wd,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}});var ys,mu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ys===void 0&&(ys=sa("canvas")),ys.width=e.width,ys.height=e.height;let i=ys.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ys}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qn(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Qn(t[i]/255)*255):t[i]=Qn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},m0=0,ra=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(el(s[o].image)):r.push(el(s[o]))}else r=el(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function el(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?mu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var g0=0,rn=class n extends ni{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Jn,s=Jn,r=Ln,o=Ki,a=wn,l=ti,c=n.DEFAULT_ANISOTROPY,u=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=is(),this.name="",this.source=new ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ws:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case zl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ws:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case zl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Kf;rn.DEFAULT_ANISOTROPY=1;var mt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,E=(d+1)/2,D=(p+1)/2,A=(u+f)/4,U=(h+_)/4,O=(m+g)/4;return x>E&&x>D?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=A/i,r=U/i):E>D?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=A/s,r=O/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=U/r,s=O/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-_)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gu=class extends ni{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new rn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ra(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends gu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},oa=class extends rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _u=class extends rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=_;return}if(h!==_||l!==f||c!==d||u!==m){let g=1-a,p=l*f+c*d+u*m+h*_,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let D=Math.sqrt(x),A=Math.atan2(D,p*y);g=Math.sin(g*A)/D,a=Math.sin(a*A)/D}let E=a*y;if(l=l*g+f*E,c=c*g+d*E,u=u*g+m*E,h=h*g+_*E,g===1-a){let D=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=D,c*=D,u*=D,h*=D}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*d-c*f,e[t+1]=l*m+u*f+c*h-a*d,e[t+2]=c*m+u*d+a*f-l*h,e[t+3]=u*m-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return tl.copy(this).projectOnVector(e),this.sub(tl)}reflect(e){return this.sub(tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tl=new N,Yd=new zt,si=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mo.copy(i.boundingBox)),Mo.applyMatrix4(e.matrixWorld),this.union(Mo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_r),bo.subVectors(this.max,_r),Ss.subVectors(e.a,_r),Ts.subVectors(e.b,_r),vs.subVectors(e.c,_r),_i.subVectors(Ts,Ss),Ei.subVectors(vs,Ts),Fi.subVectors(Ss,vs);let t=[0,-_i.z,_i.y,0,-Ei.z,Ei.y,0,-Fi.z,Fi.y,_i.z,0,-_i.x,Ei.z,0,-Ei.x,Fi.z,0,-Fi.x,-_i.y,_i.x,0,-Ei.y,Ei.x,0,-Fi.y,Fi.x,0];return!nl(t,Ss,Ts,vs,bo)||(t=[1,0,0,0,1,0,0,0,1],!nl(t,Ss,Ts,vs,bo))?!1:(Ao.crossVectors(_i,Ei),t=[Ao.x,Ao.y,Ao.z],nl(t,Ss,Ts,vs,bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Xn=[new N,new N,new N,new N,new N,new N,new N,new N],vn=new N,Mo=new si,Ss=new N,Ts=new N,vs=new N,_i=new N,Ei=new N,Fi=new N,_r=new N,bo=new N,Ao=new N,Bi=new N;function nl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Bi.fromArray(n,r);let a=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),l=e.dot(Bi),c=t.dot(Bi),u=i.dot(Bi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var _0=new si,Er=new N,il=new N,wi=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):_0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Er.subVectors(e,this.center);let t=Er.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Er,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Er.copy(e.center).add(il)),this.expandByPoint(Er.copy(e.center).sub(il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},$n=new N,sl=new N,wo=new N,xi=new N,rl=new N,Ro=new N,ol=new N,Ji=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){sl.copy(e).add(t).multiplyScalar(.5),wo.copy(t).sub(e).normalize(),xi.copy(this.origin).sub(sl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(wo),a=xi.dot(this.direction),l=-xi.dot(wo),c=xi.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*l-a,f=o*a-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(sl).addScaledVector(wo,f),d}intersectSphere(e,t){$n.subVectors(e.center,this.origin);let i=$n.dot(this.direction),s=$n.dot($n)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,i,s,r){rl.subVectors(t,e),Ro.subVectors(i,e),ol.crossVectors(rl,Ro);let o=this.direction.dot(ol),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xi.subVectors(this.origin,e);let l=a*this.direction.dot(Ro.crossVectors(xi,Ro));if(l<0)return null;let c=a*this.direction.dot(rl.cross(xi));if(c<0||l+c>o)return null;let u=-a*xi.dot(ol);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class n{constructor(e,t,i,s,r,o,a,l,c,u,h,f,d,m,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,f,d,m,_,g)}set(e,t,i,s,r,o,a,l,c,u,h,f,d,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ms.setFromMatrixColumn(e,0).length(),r=1/Ms.setFromMatrixColumn(e,1).length(),o=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,m=c*u,_=c*h;t[0]=f+_*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,m=c*u,_=c*h;t[0]=f-_*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,_=a*h;t[0]=l*u,t[4]=m*c-d,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=_-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+m,t[10]=f-_*h}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(E0,e,x0)}lookAt(e,t,i){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),yi.crossVectors(i,un),yi.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),yi.crossVectors(i,un)),yi.normalize(),Co.crossVectors(un,yi),s[0]=yi.x,s[4]=Co.x,s[8]=un.x,s[1]=yi.y,s[5]=Co.y,s[9]=un.y,s[2]=yi.z,s[6]=Co.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],m=i[2],_=i[6],g=i[10],p=i[14],y=i[3],x=i[7],E=i[11],D=i[15],A=s[0],U=s[4],O=s[8],T=s[12],S=s[1],P=s[5],H=s[9],L=s[13],F=s[2],q=s[6],G=s[10],ie=s[14],K=s[3],Ee=s[7],me=s[11],Te=s[15];return r[0]=o*A+a*S+l*F+c*K,r[4]=o*U+a*P+l*q+c*Ee,r[8]=o*O+a*H+l*G+c*me,r[12]=o*T+a*L+l*ie+c*Te,r[1]=u*A+h*S+f*F+d*K,r[5]=u*U+h*P+f*q+d*Ee,r[9]=u*O+h*H+f*G+d*me,r[13]=u*T+h*L+f*ie+d*Te,r[2]=m*A+_*S+g*F+p*K,r[6]=m*U+_*P+g*q+p*Ee,r[10]=m*O+_*H+g*G+p*me,r[14]=m*T+_*L+g*ie+p*Te,r[3]=y*A+x*S+E*F+D*K,r[7]=y*U+x*P+E*q+D*Ee,r[11]=y*O+x*H+E*G+D*me,r[15]=y*T+x*L+E*ie+D*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+r*l*h-s*c*h-r*a*f+i*c*f+s*a*d-i*l*d)+_*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+g*(+t*c*h-t*a*d-r*o*h+i*o*d+r*a*u-i*c*u)+p*(-s*a*u-t*l*h+t*a*f+s*o*h-i*o*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],_=e[13],g=e[14],p=e[15],y=h*g*c-_*f*c+_*l*d-a*g*d-h*l*p+a*f*p,x=m*f*c-u*g*c-m*l*d+o*g*d+u*l*p-o*f*p,E=u*_*c-m*h*c+m*a*d-o*_*d-u*a*p+o*h*p,D=m*h*l-u*_*l-m*a*f+o*_*f+u*a*g-o*h*g,A=t*y+i*x+s*E+r*D;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/A;return e[0]=y*U,e[1]=(_*f*r-h*g*r-_*s*d+i*g*d+h*s*p-i*f*p)*U,e[2]=(a*g*r-_*l*r+_*s*c-i*g*c-a*s*p+i*l*p)*U,e[3]=(h*l*r-a*f*r-h*s*c+i*f*c+a*s*d-i*l*d)*U,e[4]=x*U,e[5]=(u*g*r-m*f*r+m*s*d-t*g*d-u*s*p+t*f*p)*U,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*U,e[7]=(o*f*r-u*l*r+u*s*c-t*f*c-o*s*d+t*l*d)*U,e[8]=E*U,e[9]=(m*h*r-u*_*r-m*i*d+t*_*d+u*i*p-t*h*p)*U,e[10]=(o*_*r-m*a*r+m*i*c-t*_*c-o*i*p+t*a*p)*U,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*d-t*a*d)*U,e[12]=D*U,e[13]=(u*_*s-m*h*s+m*i*f-t*_*f-u*i*g+t*h*g)*U,e[14]=(m*a*s-o*_*s-m*i*l+t*_*l+o*i*g-t*a*g)*U,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*f+t*a*f)*U,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,m=r*h,_=o*u,g=o*h,p=a*h,y=l*c,x=l*u,E=l*h,D=i.x,A=i.y,U=i.z;return s[0]=(1-(_+p))*D,s[1]=(d+E)*D,s[2]=(m-x)*D,s[3]=0,s[4]=(d-E)*A,s[5]=(1-(f+p))*A,s[6]=(g+y)*A,s[7]=0,s[8]=(m+x)*U,s[9]=(g-y)*U,s[10]=(1-(f+_))*U,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),a=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Mn.copy(this);let c=1/r,u=1/o,h=1/a;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=u,Mn.elements[5]*=u,Mn.elements[6]*=u,Mn.elements[8]*=h,Mn.elements[9]*=h,Mn.elements[10]*=h,t.setFromRotationMatrix(Mn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=jn){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),d,m;if(a===jn)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===ia)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=jn){let l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(o-r),f=(t+e)*c,d=(i+s)*u,m,_;if(a===jn)m=(o+r)*h,_=-2*h;else if(a===ia)m=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ms=new N,Mn=new at,E0=new N(0,0,0),x0=new N(1,1,1),yi=new N,Co=new N,un=new N,Kd=new at,Zd=new zt,Dn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zd.setFromEuler(this),this.setFromQuaternion(Zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},y0=0,Jd=new N,bs=new zt,qn=new at,Io=new N,xr=new N,S0=new N,T0=new zt,jd=new N(1,0,0),Qd=new N(0,1,0),ef=new N(0,0,1),tf={type:"added"},v0={type:"removed"},As={type:"childadded",child:null},al={type:"childremoved",child:null},Jt=class n extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new Dn,i=new zt,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new Je}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(jd,e)}rotateY(e){return this.rotateOnAxis(Qd,e)}rotateZ(e){return this.rotateOnAxis(ef,e)}translateOnAxis(e,t){return Jd.copy(e).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jd,e)}translateY(e){return this.translateOnAxis(Qd,e)}translateZ(e){return this.translateOnAxis(ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Io.copy(e):Io.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(xr,Io,this.up):qn.lookAt(Io,xr,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(qn),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tf),As.child=e,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(v0),al.child=e,this.dispatchEvent(al),al.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tf),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,S0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,T0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Jt.DEFAULT_UP=new N(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new N,Yn=new N,cl=new N,Kn=new N,ws=new N,Rs=new N,nf=new N,ll=new N,ul=new N,hl=new N,dl=new mt,fl=new mt,pl=new mt,qi=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),bn.subVectors(e,t),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){bn.subVectors(s,t),Yn.subVectors(i,t),cl.subVectors(e,t);let o=bn.dot(bn),a=bn.dot(Yn),l=bn.dot(cl),c=Yn.dot(Yn),u=Yn.dot(cl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(o,Kn.y),l.addScaledVector(a,Kn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return dl.setScalar(0),fl.setScalar(0),pl.setScalar(0),dl.fromBufferAttribute(e,t),fl.fromBufferAttribute(e,i),pl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(dl,r.x),o.addScaledVector(fl,r.y),o.addScaledVector(pl,r.z),o}static isFrontFacing(e,t,i,s){return bn.subVectors(i,t),Yn.subVectors(e,t),bn.cross(Yn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),bn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ws.subVectors(s,i),Rs.subVectors(r,i),ll.subVectors(e,i);let l=ws.dot(ll),c=Rs.dot(ll);if(l<=0&&c<=0)return t.copy(i);ul.subVectors(e,s);let u=ws.dot(ul),h=Rs.dot(ul);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(ws,o);hl.subVectors(e,r);let d=ws.dot(hl),m=Rs.dot(hl);if(m>=0&&d<=m)return t.copy(r);let _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Rs,a);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return nf.subVectors(r,s),a=(h-u)/(h-u+(d-m)),t.copy(s).addScaledVector(nf,a);let p=1/(g+_+f);return o=_*p,a=f*p,t.copy(i).addScaledVector(ws,o).addScaledVector(Rs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Po={h:0,s:0,l:0};function ml(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=ah(e,1),t=Lt(t,0,1),i=Lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ml(o,r,e+1/3),this.g=ml(o,r,e),this.b=ml(o,r,e-1/3)}return lt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ot){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let i=cp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return lt.fromWorkingColorSpace(Kt.copy(this),e),Math.round(Lt(Kt.r*255,0,255))*65536+Math.round(Lt(Kt.g*255,0,255))*256+Math.round(Lt(Kt.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(Kt.copy(this),t);let i=Kt.r,s=Kt.g,r=Kt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Ot){lt.fromWorkingColorSpace(Kt.copy(this),e);let t=Kt.r,i=Kt.g,s=Kt.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Po);let i=wr(Si.h,Po.h,t),s=wr(Si.s,Po.s,t),r=wr(Si.l,Po.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new Oe;Oe.NAMES=cp;var M0=0,Ri=class extends ni{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=is(),this.name="",this.blending=ks,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Pl,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(i.blending=this.blending),this.side!==Ai&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Il&&(i.blendSrc=this.blendSrc),this.blendDst!==Pl&&(i.blendDst=this.blendDst),this.blendEquation!==$i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},It=class extends Ri{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Yf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new N,Oo=new le,Ct=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Fd,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Oo.fromBufferAttribute(this,t),Oo.applyMatrix3(e),this.setXY(t,Oo.x,Oo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ls(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Qt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ls(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ls(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ls(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ls(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),s=Qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),s=Qt(s,this.array),r=Qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fd&&(e.usage=this.usage),e}};var aa=class extends Ct{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ca=class extends Ct{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ke=class extends Ct{constructor(e,t,i){super(new Float32Array(e),t,i)}},b0=0,_n=new at,gl=new Jt,Cs=new N,hn=new si,yr=new si,Bt=new N,xt=class n extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ap(e)?ca:aa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,i){return _n.makeTranslation(e,t,i),this.applyMatrix4(_n),this}scale(e,t,i){return _n.makeScale(e,t,i),this.applyMatrix4(_n),this}lookAt(e){return gl.lookAt(e),gl.updateMatrix(),this.applyMatrix4(gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];yr.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(hn.min,yr.min),hn.expandByPoint(Bt),Bt.addVectors(hn.max,yr.max),hn.expandByPoint(Bt)):(hn.expandByPoint(yr.min),hn.expandByPoint(yr.max))}hn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Bt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Bt.fromBufferAttribute(a,c),l&&(Cs.fromBufferAttribute(e,c),Bt.add(Cs)),s=Math.max(s,i.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let O=0;O<i.count;O++)a[O]=new N,l[O]=new N;let c=new N,u=new N,h=new N,f=new le,d=new le,m=new le,_=new N,g=new N;function p(O,T,S){c.fromBufferAttribute(i,O),u.fromBufferAttribute(i,T),h.fromBufferAttribute(i,S),f.fromBufferAttribute(r,O),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,S),u.sub(c),h.sub(c),d.sub(f),m.sub(f);let P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(P),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(P),a[O].add(_),a[T].add(_),a[S].add(_),l[O].add(g),l[T].add(g),l[S].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let O=0,T=y.length;O<T;++O){let S=y[O],P=S.start,H=S.count;for(let L=P,F=P+H;L<F;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let x=new N,E=new N,D=new N,A=new N;function U(O){D.fromBufferAttribute(s,O),A.copy(D);let T=a[O];x.copy(T),x.sub(D.multiplyScalar(D.dot(T))).normalize(),E.crossVectors(A,T);let P=E.dot(l[O])<0?-1:1;o.setXYZW(O,x.x,x.y,x.z,P)}for(let O=0,T=y.length;O<T;++O){let S=y[O],P=S.start,H=S.count;for(let L=P,F=P+H;L<F;L+=3)U(e.getX(L+0)),U(e.getX(L+1)),U(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let p=0;p<u;p++)f[m++]=c[d++]}return new Ct(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sf=new at,zi=new Ji,Uo=new wi,rf=new N,Lo=new N,No=new N,Do=new N,_l=new N,ko=new N,of=new N,Ho=new N,Z=class extends Jt{constructor(e=new xt,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(_l.fromBufferAttribute(h,e),o?ko.addScaledVector(_l,u):ko.addScaledVector(_l.sub(t),u))}t.add(ko)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Uo.copy(i.boundingSphere),Uo.applyMatrix4(r),zi.copy(e.ray).recast(e.near),!(Uo.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Uo,rf)===null||zi.origin.distanceToSquared(rf)>(e.far-e.near)**2))&&(sf.copy(r).invert(),zi.copy(e.ray).applyMatrix4(sf),!(i.boundingBox!==null&&zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let E=y,D=x;E<D;E+=3){let A=a.getX(E),U=a.getX(E+1),O=a.getX(E+2);s=Fo(this,p,e,i,c,u,h,A,U,O),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let y=a.getX(g),x=a.getX(g+1),E=a.getX(g+2);s=Fo(this,o,e,i,c,u,h,y,x,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let E=y,D=x;E<D;E+=3){let A=E,U=E+1,O=E+2;s=Fo(this,p,e,i,c,u,h,A,U,O),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let y=g,x=g+1,E=g+2;s=Fo(this,o,e,i,c,u,h,y,x,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function A0(n,e,t,i,s,r,o,a){let l;if(e.side===sn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ai,a),l===null)return null;Ho.copy(a),Ho.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ho);return c<t.near||c>t.far?null:{distance:c,point:Ho.clone(),object:n}}function Fo(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Lo),n.getVertexPosition(l,No),n.getVertexPosition(c,Do);let u=A0(n,e,t,i,Lo,No,Do,of);if(u){let h=new N;qi.getBarycoord(of,Lo,No,Do,h),s&&(u.uv=qi.getInterpolatedAttribute(s,a,l,c,h,new le)),r&&(u.uv1=qi.getInterpolatedAttribute(r,a,l,c,h,new le)),o&&(u.normal=qi.getInterpolatedAttribute(o,a,l,c,h,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};qi.getNormal(Lo,No,Do,f.normal),u.face=f,u.barycoord=h}return u}var ct=class n extends xt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(h,2));function m(_,g,p,y,x,E,D,A,U,O,T){let S=E/U,P=D/O,H=E/2,L=D/2,F=A/2,q=U+1,G=O+1,ie=0,K=0,Ee=new N;for(let me=0;me<G;me++){let Te=me*P-L;for(let Ae=0;Ae<q;Ae++){let nt=Ae*S-H;Ee[_]=nt*y,Ee[g]=Te*x,Ee[p]=F,c.push(Ee.x,Ee.y,Ee.z),Ee[_]=0,Ee[g]=0,Ee[p]=A>0?1:-1,u.push(Ee.x,Ee.y,Ee.z),h.push(Ae/U),h.push(1-me/O),ie+=1}}for(let me=0;me<O;me++)for(let Te=0;Te<U;Te++){let Ae=f+Te+q*me,nt=f+Te+q*(me+1),ee=f+(Te+1)+q*(me+1),ae=f+(Te+1)+q*me;l.push(Ae,nt,ae),l.push(nt,ee,ae),K+=6}a.addGroup(d,K,T),d+=K,f+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function en(n){let e={};for(let t=0;t<n.length;t++){let i=qs(n[t]);for(let s in i)e[s]=i[s]}return e}function w0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function lp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var R0={clone:qs,merge:en},C0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends Ri{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C0,this.fragmentShader=I0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=w0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},la=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new N,af=new le,cf=new le,Zt=class extends la{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,af,cf),t.subVectors(cf,af)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ar*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Is=-90,Ps=1,Eu=class extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(Is,Ps,e,t);s.layers=this.layers,this.add(s);let r=new Zt(Is,Ps,e,t);r.layers=this.layers,this.add(r);let o=new Zt(Is,Ps,e,t);o.layers=this.layers,this.add(o);let a=new Zt(Is,Ps,e,t);a.layers=this.layers,this.add(a);let l=new Zt(Is,Ps,e,t);l.layers=this.layers,this.add(l);let c=new Zt(Is,Ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ua=class extends rn{constructor(e,t,i,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Gs,super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xu=class extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ua(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ln}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ct(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:Mi});r.uniforms.tEquirect.value=t;let o=new Z(s,r),a=t.minFilter;return t.minFilter===Ki&&(t.minFilter=Ln),new Eu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},El=new N,P0=new N,O0=new Je,An=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=El.subVectors(i,t).cross(P0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(El),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||O0.getNormalMatrix(e),s=this.coplanarPoint(El).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new wi,Bo=new N,Nr=class{constructor(e=new An,t=new An,i=new An,s=new An,r=new An,o=new An){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=jn){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],d=s[8],m=s[9],_=s[10],g=s[11],p=s[12],y=s[13],x=s[14],E=s[15];if(i[0].setComponents(l-r,f-c,g-d,E-p).normalize(),i[1].setComponents(l+r,f+c,g+d,E+p).normalize(),i[2].setComponents(l+o,f+u,g+m,E+y).normalize(),i[3].setComponents(l-o,f-u,g-m,E-y).normalize(),i[4].setComponents(l-a,f-h,g-_,E-x).normalize(),t===jn)i[5].setComponents(l+a,f+h,g+_,E+x).normalize();else if(t===ia)i[5].setComponents(a,h,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Bo.x=s.normal.x>0?e.max.x:e.min.x,Bo.y=s.normal.y>0?e.max.y:e.min.y,Bo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function up(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function U0(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],_=h[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let _=h[d];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ri=class n extends xt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],m=[],_=[],g=[];for(let p=0;p<u;p++){let y=p*f-o;for(let x=0;x<c;x++){let E=x*h-r;m.push(E,-y,0),_.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let x=y+c*p,E=y+c*(p+1),D=y+1+c*(p+1),A=y+1+c*p;d.push(x,E,A),d.push(E,D,A)}this.setIndex(d),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},L0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,D0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT )
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN )
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,V0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,q0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Y0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,e_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,t_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,n_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,i_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,s_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,r_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,o_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u_="gl_FragColor = linearToOutputTexel( gl_FragColor );",h_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,f_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,p_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,m_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,__=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,T_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,A_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,w_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,O_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,U_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,L_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,N_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,V_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Y_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Z_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,j_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,iE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,aE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,lE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;

		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,gE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_E=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,EE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,xE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,SE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,TE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,vE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ME=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,AE=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,wE=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,RE=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;

				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;

				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;

		#else

			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );

		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,CE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,IE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,PE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,OE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,UE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,LE=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,BE=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zE=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,GE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,VE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XE=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$E=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,YE=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KE=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ZE=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,JE=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,jE=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,QE=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ex=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,tx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ix=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,sx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ox=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ax=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,cx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ux=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,hx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qe={alphahash_fragment:L0,alphahash_pars_fragment:N0,alphamap_fragment:D0,alphamap_pars_fragment:k0,alphatest_fragment:H0,alphatest_pars_fragment:F0,aomap_fragment:B0,aomap_pars_fragment:z0,batching_pars_vertex:G0,batching_vertex:V0,begin_vertex:W0,beginnormal_vertex:X0,bsdfs:$0,iridescence_fragment:q0,bumpmap_pars_fragment:Y0,clipping_planes_fragment:K0,clipping_planes_pars_fragment:Z0,clipping_planes_pars_vertex:J0,clipping_planes_vertex:j0,color_fragment:Q0,color_pars_fragment:e_,color_pars_vertex:t_,color_vertex:n_,common:i_,cube_uv_reflection_fragment:s_,defaultnormal_vertex:r_,displacementmap_pars_vertex:o_,displacementmap_vertex:a_,emissivemap_fragment:c_,emissivemap_pars_fragment:l_,colorspace_fragment:u_,colorspace_pars_fragment:h_,envmap_fragment:d_,envmap_common_pars_fragment:f_,envmap_pars_fragment:p_,envmap_pars_vertex:m_,envmap_physical_pars_fragment:A_,envmap_vertex:g_,fog_vertex:__,fog_pars_vertex:E_,fog_fragment:x_,fog_pars_fragment:y_,gradientmap_pars_fragment:S_,lightmap_pars_fragment:T_,lights_lambert_fragment:v_,lights_lambert_pars_fragment:M_,lights_pars_begin:b_,lights_toon_fragment:w_,lights_toon_pars_fragment:R_,lights_phong_fragment:C_,lights_phong_pars_fragment:I_,lights_physical_fragment:P_,lights_physical_pars_fragment:O_,lights_fragment_begin:U_,lights_fragment_maps:L_,lights_fragment_end:N_,logdepthbuf_fragment:D_,logdepthbuf_pars_fragment:k_,logdepthbuf_pars_vertex:H_,logdepthbuf_vertex:F_,map_fragment:B_,map_pars_fragment:z_,map_particle_fragment:G_,map_particle_pars_fragment:V_,metalnessmap_fragment:W_,metalnessmap_pars_fragment:X_,morphinstance_vertex:$_,morphcolor_vertex:q_,morphnormal_vertex:Y_,morphtarget_pars_vertex:K_,morphtarget_vertex:Z_,normal_fragment_begin:J_,normal_fragment_maps:j_,normal_pars_fragment:Q_,normal_pars_vertex:eE,normal_vertex:tE,normalmap_pars_fragment:nE,clearcoat_normal_fragment_begin:iE,clearcoat_normal_fragment_maps:sE,clearcoat_pars_fragment:rE,iridescence_pars_fragment:oE,opaque_fragment:aE,packing:cE,premultiplied_alpha_fragment:lE,project_vertex:uE,dithering_fragment:hE,dithering_pars_fragment:dE,roughnessmap_fragment:fE,roughnessmap_pars_fragment:pE,shadowmap_pars_fragment:mE,shadowmap_pars_vertex:gE,shadowmap_vertex:_E,shadowmask_pars_fragment:EE,skinbase_vertex:xE,skinning_pars_vertex:yE,skinning_vertex:SE,skinnormal_vertex:TE,specularmap_fragment:vE,specularmap_pars_fragment:ME,tonemapping_fragment:bE,tonemapping_pars_fragment:AE,transmission_fragment:wE,transmission_pars_fragment:RE,uv_pars_fragment:CE,uv_pars_vertex:IE,uv_vertex:PE,worldpos_vertex:OE,background_vert:UE,background_frag:LE,backgroundCube_vert:NE,backgroundCube_frag:DE,cube_vert:kE,cube_frag:HE,depth_vert:FE,depth_frag:BE,distanceRGBA_vert:zE,distanceRGBA_frag:GE,equirect_vert:VE,equirect_frag:WE,linedashed_vert:XE,linedashed_frag:$E,meshbasic_vert:qE,meshbasic_frag:YE,meshlambert_vert:KE,meshlambert_frag:ZE,meshmatcap_vert:JE,meshmatcap_frag:jE,meshnormal_vert:QE,meshnormal_frag:ex,meshphong_vert:tx,meshphong_frag:nx,meshphysical_vert:ix,meshphysical_frag:sx,meshtoon_vert:rx,meshtoon_frag:ox,points_vert:ax,points_frag:cx,shadow_vert:lx,shadow_frag:ux,sprite_vert:hx,sprite_frag:dx},ye={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Un={basic:{uniforms:en([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:en([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:en([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:en([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:en([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:en([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:en([ye.points,ye.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:en([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:en([ye.common,ye.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:en([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:en([ye.sprite,ye.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:en([ye.common,ye.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:en([ye.lights,ye.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Un.physical={uniforms:en([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var zo={r:0,b:0,g:0},Vi=new Dn,fx=new at;function px(n,e,t,i,s,r,o){let a=new Oe(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function _(y){let x=!1,E=m(y);E===null?p(a,l):E&&E.isColor&&(p(E,1),x=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,x){let E=m(x);E&&(E.isCubeTexture||E.mapping===ka)?(u===void 0&&(u=new Z(new ct(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:qs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,A,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Vi.copy(x.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(fx.makeRotationFromEuler(Vi)),u.material.toneMapped=lt.getTransfer(E.colorSpace)!==pt,(h!==E||f!==E.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Z(new ri(2,2),new kn({name:"BackgroundMaterial",uniforms:qs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=lt.getTransfer(E.colorSpace)!==pt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(zo,lp(n)),i.buffers.color.setClear(zo.r,zo.g,zo.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:_,addToRenderList:g}}function mx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(S,P,H,L,F){let q=!1,G=h(L,H,P);r!==G&&(r=G,c(r.object)),q=d(S,L,H,F),q&&m(S,L,H,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,E(S,P,H,L),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,P,H){let L=H.wireframe===!0,F=i[S.id];F===void 0&&(F={},i[S.id]=F);let q=F[P.id];q===void 0&&(q={},F[P.id]=q);let G=q[L];return G===void 0&&(G=f(l()),q[L]=G),G}function f(S){let P=[],H=[],L=[];for(let F=0;F<t;F++)P[F]=0,H[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:H,attributeDivisors:L,object:S,attributes:{},index:null}}function d(S,P,H,L){let F=r.attributes,q=P.attributes,G=0,ie=H.getAttributes();for(let K in ie)if(ie[K].location>=0){let me=F[K],Te=q[K];if(Te===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(Te=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(Te=S.instanceColor)),me===void 0||me.attribute!==Te||Te&&me.data!==Te.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function m(S,P,H,L){let F={},q=P.attributes,G=0,ie=H.getAttributes();for(let K in ie)if(ie[K].location>=0){let me=q[K];me===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(me=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(me=S.instanceColor));let Te={};Te.attribute=me,me&&me.data&&(Te.data=me.data),F[K]=Te,G++}r.attributes=F,r.attributesNum=G,r.index=L}function _(){let S=r.newAttributes;for(let P=0,H=S.length;P<H;P++)S[P]=0}function g(S){p(S,0)}function p(S,P){let H=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;H[S]=1,L[S]===0&&(n.enableVertexAttribArray(S),L[S]=1),F[S]!==P&&(n.vertexAttribDivisor(S,P),F[S]=P)}function y(){let S=r.newAttributes,P=r.enabledAttributes;for(let H=0,L=P.length;H<L;H++)P[H]!==S[H]&&(n.disableVertexAttribArray(H),P[H]=0)}function x(S,P,H,L,F,q,G){G===!0?n.vertexAttribIPointer(S,P,H,F,q):n.vertexAttribPointer(S,P,H,L,F,q)}function E(S,P,H,L){_();let F=L.attributes,q=H.getAttributes(),G=P.defaultAttributeValues;for(let ie in q){let K=q[ie];if(K.location>=0){let Ee=F[ie];if(Ee===void 0&&(ie==="instanceMatrix"&&S.instanceMatrix&&(Ee=S.instanceMatrix),ie==="instanceColor"&&S.instanceColor&&(Ee=S.instanceColor)),Ee!==void 0){let me=Ee.normalized,Te=Ee.itemSize,Ae=e.get(Ee);if(Ae===void 0)continue;let nt=Ae.buffer,ee=Ae.type,ae=Ae.bytesPerElement,_e=ee===n.INT||ee===n.UNSIGNED_INT||Ee.gpuType===eh;if(Ee.isInterleavedBufferAttribute){let ge=Ee.data,ke=ge.stride,We=Ee.offset;if(ge.isInstancedInterleavedBuffer){for(let ze=0;ze<K.locationSize;ze++)p(K.location+ze,ge.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ze=0;ze<K.locationSize;ze++)g(K.location+ze);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let ze=0;ze<K.locationSize;ze++)x(K.location+ze,Te/K.locationSize,ee,me,ke*ae,(We+Te/K.locationSize*ze)*ae,_e)}else{if(Ee.isInstancedBufferAttribute){for(let ge=0;ge<K.locationSize;ge++)p(K.location+ge,Ee.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let ge=0;ge<K.locationSize;ge++)g(K.location+ge);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let ge=0;ge<K.locationSize;ge++)x(K.location+ge,Te/K.locationSize,ee,me,Te*ae,Te/K.locationSize*ge*ae,_e)}}else if(G!==void 0){let me=G[ie];if(me!==void 0)switch(me.length){case 2:n.vertexAttrib2fv(K.location,me);break;case 3:n.vertexAttrib3fv(K.location,me);break;case 4:n.vertexAttrib4fv(K.location,me);break;default:n.vertexAttrib1fv(K.location,me)}}}}y()}function D(){O();for(let S in i){let P=i[S];for(let H in P){let L=P[H];for(let F in L)u(L[F].object),delete L[F];delete P[H]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let P=i[S.id];for(let H in P){let L=P[H];for(let F in L)u(L[F].object),delete L[F];delete P[H]}delete i[S.id]}function U(S){for(let P in i){let H=i[P];if(H[S.id]===void 0)continue;let L=H[S.id];for(let F in L)u(L[F].object),delete L[F];delete H[S.id]}}function O(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:T,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfProgram:U,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function gx(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,i,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_]*f[_];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function _x(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(U){return!(U!==wn&&i.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(U){let O=U===Xr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==ti&&i.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Nn&&!O)}function l(U){if(U==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:E,vertexTextures:D,maxSamples:A}}function Ex(n){let e=this,t=null,i=0,s=!1,r=!1,o=new An,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let y=r?0:i,x=y*4,E=p.clippingState||null;l.value=E,E=u(m,f,x,d);for(let D=0;D!==x;++D)E[D]=t[D];p.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,m){let _=h!==null?h.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,E=d;x!==_;++x,E+=4)o.copy(h[x]).applyMatrix4(y,a),o.normal.toArray(g,E),g[E+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function xx(n){let e=new WeakMap;function t(o,a){return a===Fl?o.mapping=Gs:a===Bl&&(o.mapping=Vs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fl||a===Bl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new xu(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var ha=class extends la{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ns=4,lf=[.125,.215,.35,.446,.526,.582],Yi=20,xl=new ha,uf=new Oe,yl=null,Sl=0,Tl=0,vl=!1,Xi=(1+Math.sqrt(5))/2,Os=1/Xi,hf=[new N(-Xi,Os,0),new N(Xi,Os,0),new N(-Os,0,Xi),new N(Os,0,Xi),new N(0,Xi,-Os),new N(0,Xi,Os),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],da=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){yl=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yl,Sl,Tl),this._renderer.xr.enabled=vl,e.scissorTest=!1,Go(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Gs||e.mapping===Vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yl=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Xr,format:wn,colorSpace:js,depthBuffer:!1},s=df(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=df(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yx(r)),this._blurMaterial=Sx(r,e,t)}return s}_compileMaterial(e){let t=new Z(this._lodPlanes[0],e);this._renderer.compile(t,xl)}_sceneToCubeUV(e,t,i,s){let a=new Zt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(uf),u.toneMapping=bi,u.autoClear=!1;let d=new It({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new Z(new ct,d),_=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,_=!0):(d.color.copy(uf),_=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;Go(s,y*x,p>2?x:0,x,x),u.setRenderTarget(s),_&&u.render(m,a),u.render(e,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Gs||e.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ff());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Z(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Go(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,xl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=hf[(s-r-1)%hf.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Z(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Yi-1),_=r/m,g=isFinite(r)?1+Math.floor(u*_):Yi;g>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Yi}`);let p=[],y=0;for(let U=0;U<Yi;++U){let O=U/_,T=Math.exp(-O*O/2);p.push(T),U===0?y+=T:U<g&&(y+=2*T)}for(let U=0;U<p.length;U++)p[U]=p[U]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-i;let E=this._sizeLods[s],D=3*E*(s>x-Ns?s-x+Ns:0),A=4*(this._cubeSize-E);Go(t,D,A,3*E,2*E),l.setRenderTarget(t),l.render(h,xl)}};function yx(n){let e=[],t=[],i=[],s=n,r=n-Ns+1+lf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Ns?l=lf[o-n+Ns-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,_=3,g=2,p=1,y=new Float32Array(_*m*d),x=new Float32Array(g*m*d),E=new Float32Array(p*m*d);for(let A=0;A<d;A++){let U=A%3*2/3-1,O=A>2?0:-1,T=[U,O,0,U+2/3,O,0,U+2/3,O+1,0,U,O,0,U+2/3,O+1,0,U,O+1,0];y.set(T,_*m*A),x.set(f,g*m*A);let S=[A,A,A,A,A,A];E.set(S,p*m*A)}let D=new xt;D.setAttribute("position",new Ct(y,_)),D.setAttribute("uv",new Ct(x,g)),D.setAttribute("faceIndex",new Ct(E,p)),e.push(D),s>Ns&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function df(n,e,t){let i=new ii(n,e,t);return i.texture.mapping=ka,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Go(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Sx(n,e,t){let i=new Float32Array(Yi),s=new N(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function ff(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function pf(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function ch(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Tx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Fl||l===Bl,u=l===Gs||l===Vs;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new da(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new da(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function vx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Mr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Mx(n,e,t,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let _=f.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)e.remove(_[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let m in f)e.update(f[m],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let m in d){let _=d[m];for(let g=0,p=_.length;g<p;g++)e.update(_[g],n.ARRAY_BUFFER)}}function c(h){let f=[],d=h.index,m=h.attributes.position,_=0;if(d!==null){let y=d.array;_=d.version;for(let x=0,E=y.length;x<E;x+=3){let D=y[x+0],A=y[x+1],U=y[x+2];f.push(D,A,A,U,U,D)}}else if(m!==void 0){let y=m.array;_=m.version;for(let x=0,E=y.length/3-1;x<E;x+=3){let D=x+0,A=x+1,U=x+2;f.push(D,A,A,U,U,D)}}else return;let g=new(ap(f)?ca:aa)(f,1);g.version=_;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function bx(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function c(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),t.update(d,i,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function h(f,d,m,_){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,_,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*_[y];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Ax(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function wx(n,e,t){let i=new WeakMap,s=new mt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let T=function(){U.dispose(),i.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],x=0;d===!0&&(x=1),m===!0&&(x=2),_===!0&&(x=3);let E=a.attributes.position.count*x,D=1;E>e.maxTextureSize&&(D=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let A=new Float32Array(E*D*4*h),U=new oa(A,E,D,h);U.type=Nn,U.needsUpdate=!0;let O=x*4;for(let S=0;S<h;S++){let P=g[S],H=p[S],L=y[S],F=E*D*4*S;for(let q=0;q<P.count;q++){let G=q*O;d===!0&&(s.fromBufferAttribute(P,q),A[F+G+0]=s.x,A[F+G+1]=s.y,A[F+G+2]=s.z,A[F+G+3]=0),m===!0&&(s.fromBufferAttribute(H,q),A[F+G+4]=s.x,A[F+G+5]=s.y,A[F+G+6]=s.z,A[F+G+7]=0),_===!0&&(s.fromBufferAttribute(L,q),A[F+G+8]=s.x,A[F+G+9]=s.y,A[F+G+10]=s.z,A[F+G+11]=L.itemSize===4?s.w:1)}}f={count:h,texture:U,size:new le(E,D)},i.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Rx(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var fa=class extends rn{constructor(e,t,i,s,r,o,a,l,c,u=Hs){if(u!==Hs&&u!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Hs&&(i=Zi),i===void 0&&u===$s&&(i=Xs),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:dn,this.minFilter=l!==void 0?l:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},hp=new rn,mf=new fa(1,1),dp=new oa,fp=new _u,pp=new ua,gf=[],_f=[],Ef=new Float32Array(16),xf=new Float32Array(9),yf=new Float32Array(4);function Qs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=gf[s];if(r===void 0&&(r=new Float32Array(s),gf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Dt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ba(n,e){let t=_f[e];t===void 0&&(t=new Int32Array(e),_f[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Cx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ix(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function Px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function Ox(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function Ux(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Dt(t,i))return;yf.set(i),n.uniformMatrix2fv(this.addr,!1,yf),kt(t,i)}}function Lx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Dt(t,i))return;xf.set(i),n.uniformMatrix3fv(this.addr,!1,xf),kt(t,i)}}function Nx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Dt(t,i))return;Ef.set(i),n.uniformMatrix4fv(this.addr,!1,Ef),kt(t,i)}}function Dx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function kx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function Hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function Fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function Bx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function zx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function Gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function Vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function Wx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(mf.compareFunction=op,r=mf):r=hp,t.setTexture2D(e||r,s)}function Xx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||fp,s)}function $x(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||pp,s)}function qx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||dp,s)}function Yx(n){switch(n){case 5126:return Cx;case 35664:return Ix;case 35665:return Px;case 35666:return Ox;case 35674:return Ux;case 35675:return Lx;case 35676:return Nx;case 5124:case 35670:return Dx;case 35667:case 35671:return kx;case 35668:case 35672:return Hx;case 35669:case 35673:return Fx;case 5125:return Bx;case 36294:return zx;case 36295:return Gx;case 36296:return Vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return qx}}function Kx(n,e){n.uniform1fv(this.addr,e)}function Zx(n,e){let t=Qs(e,this.size,2);n.uniform2fv(this.addr,t)}function Jx(n,e){let t=Qs(e,this.size,3);n.uniform3fv(this.addr,t)}function jx(n,e){let t=Qs(e,this.size,4);n.uniform4fv(this.addr,t)}function Qx(n,e){let t=Qs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ey(n,e){let t=Qs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ty(n,e){let t=Qs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ny(n,e){n.uniform1iv(this.addr,e)}function iy(n,e){n.uniform2iv(this.addr,e)}function sy(n,e){n.uniform3iv(this.addr,e)}function ry(n,e){n.uniform4iv(this.addr,e)}function oy(n,e){n.uniform1uiv(this.addr,e)}function ay(n,e){n.uniform2uiv(this.addr,e)}function cy(n,e){n.uniform3uiv(this.addr,e)}function ly(n,e){n.uniform4uiv(this.addr,e)}function uy(n,e,t){let i=this.cache,s=e.length,r=Ba(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||hp,r[o])}function hy(n,e,t){let i=this.cache,s=e.length,r=Ba(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||fp,r[o])}function dy(n,e,t){let i=this.cache,s=e.length,r=Ba(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||pp,r[o])}function fy(n,e,t){let i=this.cache,s=e.length,r=Ba(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||dp,r[o])}function py(n){switch(n){case 5126:return Kx;case 35664:return Zx;case 35665:return Jx;case 35666:return jx;case 35674:return Qx;case 35675:return ey;case 35676:return ty;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return sy;case 35669:case 35673:return ry;case 5125:return oy;case 36294:return ay;case 36295:return cy;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return uy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return fy}}var yu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Yx(t.type)}},Su=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=py(t.type)}},Tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Ml=/(\w+)(\])?(\[|\.)?/g;function Sf(n,e){n.seq.push(e),n.map[e.id]=e}function my(n,e,t){let i=n.name,s=i.length;for(Ml.lastIndex=0;;){let r=Ml.exec(i),o=Ml.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Sf(t,c===void 0?new yu(a,n,e):new Su(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Tu(a),Sf(t,h)),t=h}}}var Bs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);my(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Tf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var gy=37297,_y=0;function Ey(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var vf=new Je;function xy(n){lt._getMatrix(vf,lt.workingColorSpace,n);let e=`mat3( ${vf.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case Ha:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Mf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Ey(n.getShaderSource(e),o)}else return s}function yy(n,e){let t=xy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Sy(n,e){let t;switch(e){case Og:t="Linear";break;case Ug:t="Reinhard";break;case Lg:t="Cineon";break;case Qu:t="ACESFilmic";break;case Dg:t="AgX";break;case kg:t="Neutral";break;case Ng:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vo=new N;function Ty(){lt.getLuminanceCoefficients(Vo);let n=Vo.x.toFixed(4),e=Vo.y.toFixed(4),t=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function My(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function by(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function br(n){return n!==""}function bf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Af(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(n){return n.replace(Ay,Ry)}var wy=new Map;function Ry(n,e){let t=Qe[e];if(t===void 0){let i=wy.get(e);if(i!==void 0)t=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return vu(t)}var Cy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wf(n){return n.replace(Cy,Iy)}function Iy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Py(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===qf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ju?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function Oy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Gs:case Vs:e="ENVMAP_TYPE_CUBE";break;case ka:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Uy(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Vs:e="ENVMAP_MODE_REFRACTION";break}return e}function Ly(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yf:e="ENVMAP_BLENDING_MULTIPLY";break;case Ig:e="ENVMAP_BLENDING_MIX";break;case Pg:e="ENVMAP_BLENDING_ADD";break}return e}function Ny(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Dy(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Py(t),c=Oy(t),u=Uy(t),h=Ly(t),f=Ny(t),d=vy(t),m=My(r),_=s.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(br).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(br).join(`
`),p.length>0&&(p+=`
`)):(g=[Rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),p=[Rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==bi?Sy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,yy("linearToOutputTexel",t.outputColorSpace),Ty(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(br).join(`
`)),o=vu(o),o=bf(o,t),o=Af(o,t),a=vu(a),a=bf(a,t),a=Af(a,t),o=wf(o),a=wf(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=y+g+o,E=y+p+a,D=Tf(s,s.VERTEX_SHADER,x),A=Tf(s,s.FRAGMENT_SHADER,E);s.attachShader(_,D),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function U(P){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(_).trim(),L=s.getShaderInfoLog(D).trim(),F=s.getShaderInfoLog(A).trim(),q=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,D,A);else{let ie=Mf(s,D,"vertex"),K=Mf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+ie+`
`+K)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(L===""||F==="")&&(G=!1);G&&(P.diagnostics={runnable:q,programLog:H,vertexShader:{log:L,prefix:g},fragmentShader:{log:F,prefix:p}})}s.deleteShader(D),s.deleteShader(A),O=new Bs(s,_),T=by(s,_)}let O;this.getUniforms=function(){return O===void 0&&U(this),O};let T;this.getAttributes=function(){return T===void 0&&U(this),T};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,gy)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_y++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=A,this}var ky=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new bu(e),t.set(e,i)),i}},bu=class{constructor(e){this.id=ky++,this.code=e,this.usedTimes=0}};function Hy(n,e,t,i,s,r,o){let a=new Lr,l=new Mu,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,S,P,H,L){let F=H.fog,q=L.geometry,G=T.isMeshStandardMaterial?H.environment:null,ie=(T.isMeshStandardMaterial?t:e).get(T.envMap||G),K=ie&&ie.mapping===ka?ie.image.height:null,Ee=m[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let me=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Te=me!==void 0?me.length:0,Ae=0;q.morphAttributes.position!==void 0&&(Ae=1),q.morphAttributes.normal!==void 0&&(Ae=2),q.morphAttributes.color!==void 0&&(Ae=3);let nt,ee,ae,_e;if(Ee){let tt=Un[Ee];nt=tt.vertexShader,ee=tt.fragmentShader}else nt=T.vertexShader,ee=T.fragmentShader,l.update(T),ae=l.getVertexShaderID(T),_e=l.getFragmentShaderID(T);let ge=n.getRenderTarget(),ke=n.state.buffers.depth.getReversed(),We=L.isInstancedMesh===!0,ze=L.isBatchedMesh===!0,je=!!T.map,oe=!!T.matcap,fe=!!ie,k=!!T.aoMap,Pe=!!T.lightMap,ue=!!T.bumpMap,be=!!T.normalMap,pe=!!T.displacementMap,Fe=!!T.emissiveMap,ve=!!T.metalnessMap,I=!!T.roughnessMap,v=T.anisotropy>0,Y=T.clearcoat>0,ne=T.dispersion>0,M=T.iridescence>0,C=T.sheen>0,se=T.transmission>0,Q=v&&!!T.anisotropyMap,ce=Y&&!!T.clearcoatMap,Re=Y&&!!T.clearcoatNormalMap,re=Y&&!!T.clearcoatRoughnessMap,Se=M&&!!T.iridescenceMap,Ie=M&&!!T.iridescenceThicknessMap,Ge=C&&!!T.sheenColorMap,Ce=C&&!!T.sheenRoughnessMap,it=!!T.specularMap,R=!!T.specularColorMap,z=!!T.specularIntensityMap,b=se&&!!T.transmissionMap,B=se&&!!T.thicknessMap,V=!!T.gradientMap,$=!!T.alphaMap,te=T.alphaTest>0,he=!!T.alphaHash,Xe=!!T.extensions,qe=bi;T.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(qe=n.toneMapping);let rt={shaderID:Ee,shaderType:T.type,shaderName:T.name,vertexShader:nt,fragmentShader:ee,defines:T.defines,customVertexShaderID:ae,customFragmentShaderID:_e,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:ze,batchingColor:ze&&L._colorsTexture!==null,instancing:We,instancingColor:We&&L.instanceColor!==null,instancingMorph:We&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ge===null?n.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:js,alphaToCoverage:!!T.alphaToCoverage,map:je,matcap:oe,envMap:fe,envMapMode:fe&&ie.mapping,envMapCubeUVHeight:K,aoMap:k,lightMap:Pe,bumpMap:ue,normalMap:be,displacementMap:f&&pe,emissiveMap:Fe,normalMapObjectSpace:be&&T.normalMapType===zg,normalMapTangentSpace:be&&T.normalMapType===rp,metalnessMap:ve,roughnessMap:I,anisotropy:v,anisotropyMap:Q,clearcoat:Y,clearcoatMap:ce,clearcoatNormalMap:Re,clearcoatRoughnessMap:re,dispersion:ne,iridescence:M,iridescenceMap:Se,iridescenceThicknessMap:Ie,sheen:C,sheenColorMap:Ge,sheenRoughnessMap:Ce,specularMap:it,specularColorMap:R,specularIntensityMap:z,transmission:se,transmissionMap:b,thicknessMap:B,gradientMap:V,opaque:T.transparent===!1&&T.blending===ks&&T.alphaToCoverage===!1,alphaMap:$,alphaTest:te,alphaHash:he,combine:T.combine,mapUv:je&&_(T.map.channel),aoMapUv:k&&_(T.aoMap.channel),lightMapUv:Pe&&_(T.lightMap.channel),bumpMapUv:ue&&_(T.bumpMap.channel),normalMapUv:be&&_(T.normalMap.channel),displacementMapUv:pe&&_(T.displacementMap.channel),emissiveMapUv:Fe&&_(T.emissiveMap.channel),metalnessMapUv:ve&&_(T.metalnessMap.channel),roughnessMapUv:I&&_(T.roughnessMap.channel),anisotropyMapUv:Q&&_(T.anisotropyMap.channel),clearcoatMapUv:ce&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:Re&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&_(T.sheenRoughnessMap.channel),specularMapUv:it&&_(T.specularMap.channel),specularColorMapUv:R&&_(T.specularColorMap.channel),specularIntensityMapUv:z&&_(T.specularIntensityMap.channel),transmissionMapUv:b&&_(T.transmissionMap.channel),thicknessMapUv:B&&_(T.thicknessMap.channel),alphaMapUv:$&&_(T.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(be||v),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!q.attributes.uv&&(je||$),fog:!!F,useFog:T.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ke,skinning:L.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Ae,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:je&&T.map.isVideoTexture===!0&&lt.getTransfer(T.map.colorSpace)===pt,decodeVideoTextureEmissive:Fe&&T.emissiveMap.isVideoTexture===!0&&lt.getTransfer(T.emissiveMap.colorSpace)===pt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Wt,flipSided:T.side===sn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Xe&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&T.extensions.multiDraw===!0||ze)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return rt.vertexUv1s=c.has(1),rt.vertexUv2s=c.has(2),rt.vertexUv3s=c.has(3),c.clear(),rt}function p(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let P in T.defines)S.push(P),S.push(T.defines[P]);return T.isRawShaderMaterial===!1&&(y(S,T),x(S,T),S.push(n.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function y(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function x(T,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),T.push(a.mask)}function E(T){let S=m[T.type],P;if(S){let H=Un[S];P=R0.clone(H.uniforms)}else P=T.uniforms;return P}function D(T,S){let P;for(let H=0,L=u.length;H<L;H++){let F=u[H];if(F.cacheKey===S){P=F,++P.usedTimes;break}}return P===void 0&&(P=new Dy(n,S,T,r),u.push(P)),P}function A(T){if(--T.usedTimes===0){let S=u.indexOf(T);u[S]=u[u.length-1],u.pop(),T.destroy()}}function U(T){l.remove(T)}function O(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:E,acquireProgram:D,releaseProgram:A,releaseShaderCache:U,programs:u,dispose:O}}function Fy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function By(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Cf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function If(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,d,m,_,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:_,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=_,p.group=g),e++,p}function a(h,f,d,m,_,g){let p=o(h,f,d,m,_,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(h,f,d,m,_,g){let p=o(h,f,d,m,_,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||By),i.length>1&&i.sort(f||Cf),s.length>1&&s.sort(f||Cf)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function zy(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new If,n.set(i,[o])):s>=r.length?(o=new If,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Gy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Oe};break;case"SpotLight":t={position:new N,direction:new N,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function Vy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Wy=0;function Xy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $y(n){let e=new Gy,t=Vy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new at,o=new at;function a(c){let u=0,h=0,f=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,y=0,x=0,E=0,D=0,A=0,U=0;c.sort(Xy);for(let T=0,S=c.length;T<S;T++){let P=c[T],H=P.color,L=P.intensity,F=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=H.r*L,h+=H.g*L,f+=H.b*L;else if(P.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(P.sh.coefficients[G],L);U++}else if(P.isDirectionalLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ie=P.shadow,K=t.get(P);K.shadowIntensity=ie.intensity,K.shadowBias=ie.bias,K.shadowNormalBias=ie.normalBias,K.shadowRadius=ie.radius,K.shadowMapSize=ie.mapSize,i.directionalShadow[d]=K,i.directionalShadowMap[d]=q,i.directionalShadowMatrix[d]=P.shadow.matrix,y++}i.directional[d]=G,d++}else if(P.isSpotLight){let G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(H).multiplyScalar(L),G.distance=F,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[_]=G;let ie=P.shadow;if(P.map&&(i.spotLightMap[D]=P.map,D++,ie.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[_]=ie.matrix,P.castShadow){let K=t.get(P);K.shadowIntensity=ie.intensity,K.shadowBias=ie.bias,K.shadowNormalBias=ie.normalBias,K.shadowRadius=ie.radius,K.shadowMapSize=ie.mapSize,i.spotShadow[_]=K,i.spotShadowMap[_]=q,E++}_++}else if(P.isRectAreaLight){let G=e.get(P);G.color.copy(H).multiplyScalar(L),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=G,g++}else if(P.isPointLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let ie=P.shadow,K=t.get(P);K.shadowIntensity=ie.intensity,K.shadowBias=ie.bias,K.shadowNormalBias=ie.normalBias,K.shadowRadius=ie.radius,K.shadowMapSize=ie.mapSize,K.shadowCameraNear=ie.camera.near,K.shadowCameraFar=ie.camera.far,i.pointShadow[m]=K,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=P.shadow.matrix,x++}i.point[m]=G,m++}else if(P.isHemisphereLight){let G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(L),G.groundColor.copy(P.groundColor).multiplyScalar(L),i.hemi[p]=G,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let O=i.hash;(O.directionalLength!==d||O.pointLength!==m||O.spotLength!==_||O.rectAreaLength!==g||O.hemiLength!==p||O.numDirectionalShadows!==y||O.numPointShadows!==x||O.numSpotShadows!==E||O.numSpotMaps!==D||O.numLightProbes!==U)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=E+D-A,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=U,O.directionalLength=d,O.pointLength=m,O.spotLength=_,O.rectAreaLength=g,O.hemiLength=p,O.numDirectionalShadows=y,O.numPointShadows=x,O.numSpotShadows=E,O.numSpotMaps=D,O.numLightProbes=U,i.version=Wy++)}function l(c,u){let h=0,f=0,d=0,m=0,_=0,g=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let x=c[p];if(x.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),h++}else if(x.isSpotLight){let E=i.spot[d];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let E=i.rectArea[m];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){let E=i.hemi[_];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function Pf(n){let e=new $y(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function qy(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Pf(n),e.set(s,[a])):r>=o.length?(a=new Pf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Au=class extends Ri{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wu=class extends Ri{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ky=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Zy(n,e,t){let i=new Nr,s=new le,r=new le,o=new mt,a=new Au({depthPacking:Bg}),l=new wu,c={},u=t.maxTextureSize,h={[Ai]:sn,[sn]:Ai,[Wt]:Wt},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Yy,fragmentShader:Ky}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new xt;m.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Z(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qf;let p=this.type;this.render=function(A,U,O){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let T=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Mi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let L=p!==Zn&&this.type===Zn,F=p===Zn&&this.type!==Zn;for(let q=0,G=A.length;q<G;q++){let ie=A[q],K=ie.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let Ee=K.getFrameExtents();if(s.multiply(Ee),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Ee.x),s.x=r.x*Ee.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Ee.y),s.y=r.y*Ee.y,K.mapSize.y=r.y)),K.map===null||L===!0||F===!0){let Te=this.type!==Zn?{minFilter:dn,magFilter:dn}:{};K.map!==null&&K.map.dispose(),K.map=new ii(s.x,s.y,Te),K.map.texture.name=ie.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let me=K.getViewportCount();for(let Te=0;Te<me;Te++){let Ae=K.getViewport(Te);o.set(r.x*Ae.x,r.y*Ae.y,r.x*Ae.z,r.y*Ae.w),H.viewport(o),K.updateMatrices(ie,Te),i=K.getFrustum(),E(U,O,K.camera,ie,this.type)}K.isPointLightShadow!==!0&&this.type===Zn&&y(K,O),K.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(T,S,P)};function y(A,U){let O=e.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ii(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(U,null,O,f,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(U,null,O,d,_,null)}function x(A,U,O,T){let S=null,P=O.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)S=P;else if(S=O.isPointLight===!0?l:a,n.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let H=S.uuid,L=U.uuid,F=c[H];F===void 0&&(F={},c[H]=F);let q=F[L];q===void 0&&(q=S.clone(),F[L]=q,U.addEventListener("dispose",D)),S=q}if(S.visible=U.visible,S.wireframe=U.wireframe,T===Zn?S.side=U.shadowSide!==null?U.shadowSide:U.side:S.side=U.shadowSide!==null?U.shadowSide:h[U.side],S.alphaMap=U.alphaMap,S.alphaTest=U.alphaTest,S.map=U.map,S.clipShadows=U.clipShadows,S.clippingPlanes=U.clippingPlanes,S.clipIntersection=U.clipIntersection,S.displacementMap=U.displacementMap,S.displacementScale=U.displacementScale,S.displacementBias=U.displacementBias,S.wireframeLinewidth=U.wireframeLinewidth,S.linewidth=U.linewidth,O.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let H=n.properties.get(S);H.light=O}return S}function E(A,U,O,T,S){if(A.visible===!1)return;if(A.layers.test(U.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Zn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,A.matrixWorld);let L=e.update(A),F=A.material;if(Array.isArray(F)){let q=L.groups;for(let G=0,ie=q.length;G<ie;G++){let K=q[G],Ee=F[K.materialIndex];if(Ee&&Ee.visible){let me=x(A,Ee,T,S);A.onBeforeShadow(n,A,U,O,L,me,K),n.renderBufferDirect(O,null,L,me,A,K),A.onAfterShadow(n,A,U,O,L,me,K)}}}else if(F.visible){let q=x(A,F,T,S);A.onBeforeShadow(n,A,U,O,L,q,null),n.renderBufferDirect(O,null,L,q,A,null),A.onAfterShadow(n,A,U,O,L,q,null)}}let H=A.children;for(let L=0,F=H.length;L<F;L++)E(H[L],U,O,T,S)}function D(A){A.target.removeEventListener("dispose",D);for(let O in c){let T=c[O],S=A.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var Jy={[Ol]:Ul,[Ll]:kl,[Nl]:Hl,[zs]:Dl,[Ul]:Ol,[kl]:Ll,[Hl]:Nl,[Dl]:zs};function jy(n,e){function t(){let b=!1,B=new mt,V=null,$=new mt(0,0,0,0);return{setMask:function(te){V!==te&&!b&&(n.colorMask(te,te,te,te),V=te)},setLocked:function(te){b=te},setClear:function(te,he,Xe,qe,rt){rt===!0&&(te*=qe,he*=qe,Xe*=qe),B.set(te,he,Xe,qe),$.equals(B)===!1&&(n.clearColor(te,he,Xe,qe),$.copy(B))},reset:function(){b=!1,V=null,$.set(-1,0,0,0)}}}function i(){let b=!1,B=!1,V=null,$=null,te=null;return{setReversed:function(he){if(B!==he){let Xe=e.get("EXT_clip_control");B?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);let qe=te;te=null,this.setClear(qe)}B=he},getReversed:function(){return B},setTest:function(he){he?ge(n.DEPTH_TEST):ke(n.DEPTH_TEST)},setMask:function(he){V!==he&&!b&&(n.depthMask(he),V=he)},setFunc:function(he){if(B&&(he=Jy[he]),$!==he){switch(he){case Ol:n.depthFunc(n.NEVER);break;case Ul:n.depthFunc(n.ALWAYS);break;case Ll:n.depthFunc(n.LESS);break;case zs:n.depthFunc(n.LEQUAL);break;case Nl:n.depthFunc(n.EQUAL);break;case Dl:n.depthFunc(n.GEQUAL);break;case kl:n.depthFunc(n.GREATER);break;case Hl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}$=he}},setLocked:function(he){b=he},setClear:function(he){te!==he&&(B&&(he=1-he),n.clearDepth(he),te=he)},reset:function(){b=!1,V=null,$=null,te=null,B=!1}}}function s(){let b=!1,B=null,V=null,$=null,te=null,he=null,Xe=null,qe=null,rt=null;return{setTest:function(tt){b||(tt?ge(n.STENCIL_TEST):ke(n.STENCIL_TEST))},setMask:function(tt){B!==tt&&!b&&(n.stencilMask(tt),B=tt)},setFunc:function(tt,Vt,Ft){(V!==tt||$!==Vt||te!==Ft)&&(n.stencilFunc(tt,Vt,Ft),V=tt,$=Vt,te=Ft)},setOp:function(tt,Vt,Ft){(he!==tt||Xe!==Vt||qe!==Ft)&&(n.stencilOp(tt,Vt,Ft),he=tt,Xe=Vt,qe=Ft)},setLocked:function(tt){b=tt},setClear:function(tt){rt!==tt&&(n.clearStencil(tt),rt=tt)},reset:function(){b=!1,B=null,V=null,$=null,te=null,he=null,Xe=null,qe=null,rt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,y=null,x=null,E=null,D=null,A=null,U=new Oe(0,0,0),O=0,T=!1,S=null,P=null,H=null,L=null,F=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ie=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=ie>=1):K.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=ie>=2);let Ee=null,me={},Te=n.getParameter(n.SCISSOR_BOX),Ae=n.getParameter(n.VIEWPORT),nt=new mt().fromArray(Te),ee=new mt().fromArray(Ae);function ae(b,B,V,$){let te=new Uint8Array(4),he=n.createTexture();n.bindTexture(b,he),n.texParameteri(b,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(b,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<V;Xe++)b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY?n.texImage3D(B,0,n.RGBA,1,1,$,0,n.RGBA,n.UNSIGNED_BYTE,te):n.texImage2D(B+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,te);return he}let _e={};_e[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),_e[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_e[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(n.DEPTH_TEST),o.setFunc(zs),ue(!1),be(Od),ge(n.CULL_FACE),k(Mi);function ge(b){u[b]!==!0&&(n.enable(b),u[b]=!0)}function ke(b){u[b]!==!1&&(n.disable(b),u[b]=!1)}function We(b,B){return h[b]!==B?(n.bindFramebuffer(b,B),h[b]=B,b===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=B),b===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=B),!0):!1}function ze(b,B){let V=d,$=!1;if(b){V=f.get(B),V===void 0&&(V=[],f.set(B,V));let te=b.textures;if(V.length!==te.length||V[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Xe=te.length;he<Xe;he++)V[he]=n.COLOR_ATTACHMENT0+he;V.length=te.length,$=!0}}else V[0]!==n.BACK&&(V[0]=n.BACK,$=!0);$&&n.drawBuffers(V)}function je(b){return m!==b?(n.useProgram(b),m=b,!0):!1}let oe={[$i]:n.FUNC_ADD,[fg]:n.FUNC_SUBTRACT,[pg]:n.FUNC_REVERSE_SUBTRACT};oe[mg]=n.MIN,oe[gg]=n.MAX;let fe={[_g]:n.ZERO,[Eg]:n.ONE,[xg]:n.SRC_COLOR,[Il]:n.SRC_ALPHA,[bg]:n.SRC_ALPHA_SATURATE,[vg]:n.DST_COLOR,[Sg]:n.DST_ALPHA,[yg]:n.ONE_MINUS_SRC_COLOR,[Pl]:n.ONE_MINUS_SRC_ALPHA,[Mg]:n.ONE_MINUS_DST_COLOR,[Tg]:n.ONE_MINUS_DST_ALPHA,[Ag]:n.CONSTANT_COLOR,[wg]:n.ONE_MINUS_CONSTANT_COLOR,[Rg]:n.CONSTANT_ALPHA,[Cg]:n.ONE_MINUS_CONSTANT_ALPHA};function k(b,B,V,$,te,he,Xe,qe,rt,tt){if(b===Mi){_===!0&&(ke(n.BLEND),_=!1);return}if(_===!1&&(ge(n.BLEND),_=!0),b!==dg){if(b!==g||tt!==T){if((p!==$i||E!==$i)&&(n.blendEquation(n.FUNC_ADD),p=$i,E=$i),tt)switch(b){case ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ei:n.blendFunc(n.ONE,n.ONE);break;case Ud:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ld:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}else switch(b){case ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ei:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ud:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ld:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}y=null,x=null,D=null,A=null,U.set(0,0,0),O=0,g=b,T=tt}return}te=te||B,he=he||V,Xe=Xe||$,(B!==p||te!==E)&&(n.blendEquationSeparate(oe[B],oe[te]),p=B,E=te),(V!==y||$!==x||he!==D||Xe!==A)&&(n.blendFuncSeparate(fe[V],fe[$],fe[he],fe[Xe]),y=V,x=$,D=he,A=Xe),(qe.equals(U)===!1||rt!==O)&&(n.blendColor(qe.r,qe.g,qe.b,rt),U.copy(qe),O=rt),g=b,T=!1}function Pe(b,B){b.side===Wt?ke(n.CULL_FACE):ge(n.CULL_FACE);let V=b.side===sn;B&&(V=!V),ue(V),b.blending===ks&&b.transparent===!1?k(Mi):k(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),o.setFunc(b.depthFunc),o.setTest(b.depthTest),o.setMask(b.depthWrite),r.setMask(b.colorWrite);let $=b.stencilWrite;a.setTest($),$&&(a.setMask(b.stencilWriteMask),a.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),a.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),Fe(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function ue(b){S!==b&&(b?n.frontFace(n.CW):n.frontFace(n.CCW),S=b)}function be(b){b!==ug?(ge(n.CULL_FACE),b!==P&&(b===Od?n.cullFace(n.BACK):b===hg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ke(n.CULL_FACE),P=b}function pe(b){b!==H&&(G&&n.lineWidth(b),H=b)}function Fe(b,B,V){b?(ge(n.POLYGON_OFFSET_FILL),(L!==B||F!==V)&&(n.polygonOffset(B,V),L=B,F=V)):ke(n.POLYGON_OFFSET_FILL)}function ve(b){b?ge(n.SCISSOR_TEST):ke(n.SCISSOR_TEST)}function I(b){b===void 0&&(b=n.TEXTURE0+q-1),Ee!==b&&(n.activeTexture(b),Ee=b)}function v(b,B,V){V===void 0&&(Ee===null?V=n.TEXTURE0+q-1:V=Ee);let $=me[V];$===void 0&&($={type:void 0,texture:void 0},me[V]=$),($.type!==b||$.texture!==B)&&(Ee!==V&&(n.activeTexture(V),Ee=V),n.bindTexture(b,B||_e[b]),$.type=b,$.texture=B)}function Y(){let b=me[Ee];b!==void 0&&b.type!==void 0&&(n.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function ne(){try{n.compressedTexImage2D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function M(){try{n.compressedTexImage3D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function C(){try{n.texSubImage2D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function se(){try{n.texSubImage3D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Q(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function ce(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Re(){try{n.texStorage2D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function re(){try{n.texStorage3D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Se(){try{n.texImage2D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Ie(){try{n.texImage3D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Ge(b){nt.equals(b)===!1&&(n.scissor(b.x,b.y,b.z,b.w),nt.copy(b))}function Ce(b){ee.equals(b)===!1&&(n.viewport(b.x,b.y,b.z,b.w),ee.copy(b))}function it(b,B){let V=c.get(B);V===void 0&&(V=new WeakMap,c.set(B,V));let $=V.get(b);$===void 0&&($=n.getUniformBlockIndex(B,b.name),V.set(b,$))}function R(b,B){let $=c.get(B).get(b);l.get(B)!==$&&(n.uniformBlockBinding(B,$,b.__bindingPointIndex),l.set(B,$))}function z(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Ee=null,me={},h={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,y=null,x=null,E=null,D=null,A=null,U=new Oe(0,0,0),O=0,T=!1,S=null,P=null,H=null,L=null,F=null,nt.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ge,disable:ke,bindFramebuffer:We,drawBuffers:ze,useProgram:je,setBlending:k,setMaterial:Pe,setFlipSided:ue,setCullFace:be,setLineWidth:pe,setPolygonOffset:Fe,setScissorTest:ve,activeTexture:I,bindTexture:v,unbindTexture:Y,compressedTexImage2D:ne,compressedTexImage3D:M,texImage2D:Se,texImage3D:Ie,updateUBOMapping:it,uniformBlockBinding:R,texStorage2D:Re,texStorage3D:re,texSubImage2D:C,texSubImage3D:se,compressedTexSubImage2D:Q,compressedTexSubImage3D:ce,scissor:Ge,viewport:Ce,reset:z}}function Of(n,e,t,i){let s=Qy(i);switch(t){case Qf:return n*e;case tp:return n*e;case np:return n*e*2;case ih:return n*e/s.components*s.byteLength;case sh:return n*e/s.components*s.byteLength;case ip:return n*e*2/s.components*s.byteLength;case rh:return n*e*2/s.components*s.byteLength;case ep:return n*e*3/s.components*s.byteLength;case wn:return n*e*4/s.components*s.byteLength;case oh:return n*e*4/s.components*s.byteLength;case Jo:case jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qo:case ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vl:case Xl:return Math.max(n,16)*Math.max(e,8)/4;case Gl:case Wl:return Math.max(n,8)*Math.max(e,8)/2;case $l:case ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case jl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case eu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case tu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case nu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case iu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case su:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ru:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ou:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case au:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case cu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ta:case lu:case uu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case sp:case hu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case du:case fu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qy(n){switch(n){case ti:case Zf:return{byteLength:1,components:1};case Or:case Jf:case Xr:return{byteLength:2,components:1};case th:case nh:return{byteLength:2,components:4};case Zi:case eh:case Nn:return{byteLength:4,components:1};case jf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function eS(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,v){return d?new OffscreenCanvas(I,v):sa("canvas")}function _(I,v,Y){let ne=1,M=ve(I);if((M.width>Y||M.height>Y)&&(ne=Y/Math.max(M.width,M.height)),ne<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let C=Math.floor(ne*M.width),se=Math.floor(ne*M.height);h===void 0&&(h=m(C,se));let Q=v?m(C,se):h;return Q.width=C,Q.height=se,Q.getContext("2d").drawImage(I,0,0,C,se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+C+"x"+se+")."),Q}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(I,v,Y,ne,M=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let C=v;if(v===n.RED&&(Y===n.FLOAT&&(C=n.R32F),Y===n.HALF_FLOAT&&(C=n.R16F),Y===n.UNSIGNED_BYTE&&(C=n.R8)),v===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(C=n.R8UI),Y===n.UNSIGNED_SHORT&&(C=n.R16UI),Y===n.UNSIGNED_INT&&(C=n.R32UI),Y===n.BYTE&&(C=n.R8I),Y===n.SHORT&&(C=n.R16I),Y===n.INT&&(C=n.R32I)),v===n.RG&&(Y===n.FLOAT&&(C=n.RG32F),Y===n.HALF_FLOAT&&(C=n.RG16F),Y===n.UNSIGNED_BYTE&&(C=n.RG8)),v===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(C=n.RG8UI),Y===n.UNSIGNED_SHORT&&(C=n.RG16UI),Y===n.UNSIGNED_INT&&(C=n.RG32UI),Y===n.BYTE&&(C=n.RG8I),Y===n.SHORT&&(C=n.RG16I),Y===n.INT&&(C=n.RG32I)),v===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(C=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(C=n.RGB16UI),Y===n.UNSIGNED_INT&&(C=n.RGB32UI),Y===n.BYTE&&(C=n.RGB8I),Y===n.SHORT&&(C=n.RGB16I),Y===n.INT&&(C=n.RGB32I)),v===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(C=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(C=n.RGBA16UI),Y===n.UNSIGNED_INT&&(C=n.RGBA32UI),Y===n.BYTE&&(C=n.RGBA8I),Y===n.SHORT&&(C=n.RGBA16I),Y===n.INT&&(C=n.RGBA32I)),v===n.RGB&&Y===n.UNSIGNED_INT_5_9_9_9_REV&&(C=n.RGB9_E5),v===n.RGBA){let se=M?Ha:lt.getTransfer(ne);Y===n.FLOAT&&(C=n.RGBA32F),Y===n.HALF_FLOAT&&(C=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(C=se===pt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(C=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(C=n.RGB5_A1)}return(C===n.R16F||C===n.R32F||C===n.RG16F||C===n.RG32F||C===n.RGBA16F||C===n.RGBA32F)&&e.get("EXT_color_buffer_float"),C}function E(I,v){let Y;return I?v===null||v===Zi||v===Xs?Y=n.DEPTH24_STENCIL8:v===Nn?Y=n.DEPTH32F_STENCIL8:v===Or&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Zi||v===Xs?Y=n.DEPTH_COMPONENT24:v===Nn?Y=n.DEPTH_COMPONENT32F:v===Or&&(Y=n.DEPTH_COMPONENT16),Y}function D(I,v){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==dn&&I.minFilter!==Ln?Math.log2(Math.max(v.width,v.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?v.mipmaps.length:1}function A(I){let v=I.target;v.removeEventListener("dispose",A),O(v),v.isVideoTexture&&u.delete(v)}function U(I){let v=I.target;v.removeEventListener("dispose",U),S(v)}function O(I){let v=i.get(I);if(v.__webglInit===void 0)return;let Y=I.source,ne=f.get(Y);if(ne){let M=ne[v.__cacheKey];M.usedTimes--,M.usedTimes===0&&T(I),Object.keys(ne).length===0&&f.delete(Y)}i.remove(I)}function T(I){let v=i.get(I);n.deleteTexture(v.__webglTexture);let Y=I.source,ne=f.get(Y);delete ne[v.__cacheKey],o.memory.textures--}function S(I){let v=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(v.__webglFramebuffer[ne]))for(let M=0;M<v.__webglFramebuffer[ne].length;M++)n.deleteFramebuffer(v.__webglFramebuffer[ne][M]);else n.deleteFramebuffer(v.__webglFramebuffer[ne]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[ne])}else{if(Array.isArray(v.__webglFramebuffer))for(let ne=0;ne<v.__webglFramebuffer.length;ne++)n.deleteFramebuffer(v.__webglFramebuffer[ne]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ne=0;ne<v.__webglColorRenderbuffer.length;ne++)v.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[ne]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Y=I.textures;for(let ne=0,M=Y.length;ne<M;ne++){let C=i.get(Y[ne]);C.__webglTexture&&(n.deleteTexture(C.__webglTexture),o.memory.textures--),i.remove(Y[ne])}i.remove(I)}let P=0;function H(){P=0}function L(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function F(I){let v=[];return v.push(I.wrapS),v.push(I.wrapT),v.push(I.wrapR||0),v.push(I.magFilter),v.push(I.minFilter),v.push(I.anisotropy),v.push(I.internalFormat),v.push(I.format),v.push(I.type),v.push(I.generateMipmaps),v.push(I.premultiplyAlpha),v.push(I.flipY),v.push(I.unpackAlignment),v.push(I.colorSpace),v.join()}function q(I,v){let Y=i.get(I);if(I.isVideoTexture&&pe(I),I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){let ne=I.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(Y,I,v);return}}t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+v)}function G(I,v){let Y=i.get(I);if(I.version>0&&Y.__version!==I.version){ee(Y,I,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+v)}function ie(I,v){let Y=i.get(I);if(I.version>0&&Y.__version!==I.version){ee(Y,I,v);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+v)}function K(I,v){let Y=i.get(I);if(I.version>0&&Y.__version!==I.version){ae(Y,I,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+v)}let Ee={[Ws]:n.REPEAT,[Jn]:n.CLAMP_TO_EDGE,[zl]:n.MIRRORED_REPEAT},me={[dn]:n.NEAREST,[Hg]:n.NEAREST_MIPMAP_NEAREST,[vo]:n.NEAREST_MIPMAP_LINEAR,[Ln]:n.LINEAR,[Jc]:n.LINEAR_MIPMAP_NEAREST,[Ki]:n.LINEAR_MIPMAP_LINEAR},Te={[Gg]:n.NEVER,[Yg]:n.ALWAYS,[Vg]:n.LESS,[op]:n.LEQUAL,[Wg]:n.EQUAL,[qg]:n.GEQUAL,[Xg]:n.GREATER,[$g]:n.NOTEQUAL};function Ae(I,v){if(v.type===Nn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Ln||v.magFilter===Jc||v.magFilter===vo||v.magFilter===Ki||v.minFilter===Ln||v.minFilter===Jc||v.minFilter===vo||v.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Ee[v.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Ee[v.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Ee[v.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,me[v.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,me[v.minFilter]),v.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Te[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===dn||v.minFilter!==vo&&v.minFilter!==Ki||v.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function nt(I,v){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,v.addEventListener("dispose",A));let ne=v.source,M=f.get(ne);M===void 0&&(M={},f.set(ne,M));let C=F(v);if(C!==I.__cacheKey){M[C]===void 0&&(M[C]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),M[C].usedTimes++;let se=M[I.__cacheKey];se!==void 0&&(M[I.__cacheKey].usedTimes--,se.usedTimes===0&&T(v)),I.__cacheKey=C,I.__webglTexture=M[C].texture}return Y}function ee(I,v,Y){let ne=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ne=n.TEXTURE_3D);let M=nt(I,v),C=v.source;t.bindTexture(ne,I.__webglTexture,n.TEXTURE0+Y);let se=i.get(C);if(C.version!==se.__version||M===!0){t.activeTexture(n.TEXTURE0+Y);let Q=lt.getPrimaries(lt.workingColorSpace),ce=v.colorSpace===vi?null:lt.getPrimaries(v.colorSpace),Re=v.colorSpace===vi||Q===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let re=_(v.image,!1,s.maxTextureSize);re=Fe(v,re);let Se=r.convert(v.format,v.colorSpace),Ie=r.convert(v.type),Ge=x(v.internalFormat,Se,Ie,v.colorSpace,v.isVideoTexture);Ae(ne,v);let Ce,it=v.mipmaps,R=v.isVideoTexture!==!0,z=se.__version===void 0||M===!0,b=C.dataReady,B=D(v,re);if(v.isDepthTexture)Ge=E(v.format===$s,v.type),z&&(R?t.texStorage2D(n.TEXTURE_2D,1,Ge,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Ge,re.width,re.height,0,Se,Ie,null));else if(v.isDataTexture)if(it.length>0){R&&z&&t.texStorage2D(n.TEXTURE_2D,B,Ge,it[0].width,it[0].height);for(let V=0,$=it.length;V<$;V++)Ce=it[V],R?b&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,Ce.width,Ce.height,Se,Ie,Ce.data):t.texImage2D(n.TEXTURE_2D,V,Ge,Ce.width,Ce.height,0,Se,Ie,Ce.data);v.generateMipmaps=!1}else R?(z&&t.texStorage2D(n.TEXTURE_2D,B,Ge,re.width,re.height),b&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re.width,re.height,Se,Ie,re.data)):t.texImage2D(n.TEXTURE_2D,0,Ge,re.width,re.height,0,Se,Ie,re.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){R&&z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,B,Ge,it[0].width,it[0].height,re.depth);for(let V=0,$=it.length;V<$;V++)if(Ce=it[V],v.format!==wn)if(Se!==null)if(R){if(b)if(v.layerUpdates.size>0){let te=Of(Ce.width,Ce.height,v.format,v.type);for(let he of v.layerUpdates){let Xe=Ce.data.subarray(he*te/Ce.data.BYTES_PER_ELEMENT,(he+1)*te/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,he,Ce.width,Ce.height,1,Se,Xe)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,Ce.width,Ce.height,re.depth,Se,Ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,V,Ge,Ce.width,Ce.height,re.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?b&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,Ce.width,Ce.height,re.depth,Se,Ie,Ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,V,Ge,Ce.width,Ce.height,re.depth,0,Se,Ie,Ce.data)}else{R&&z&&t.texStorage2D(n.TEXTURE_2D,B,Ge,it[0].width,it[0].height);for(let V=0,$=it.length;V<$;V++)Ce=it[V],v.format!==wn?Se!==null?R?b&&t.compressedTexSubImage2D(n.TEXTURE_2D,V,0,0,Ce.width,Ce.height,Se,Ce.data):t.compressedTexImage2D(n.TEXTURE_2D,V,Ge,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?b&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,Ce.width,Ce.height,Se,Ie,Ce.data):t.texImage2D(n.TEXTURE_2D,V,Ge,Ce.width,Ce.height,0,Se,Ie,Ce.data)}else if(v.isDataArrayTexture)if(R){if(z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,B,Ge,re.width,re.height,re.depth),b)if(v.layerUpdates.size>0){let V=Of(re.width,re.height,v.format,v.type);for(let $ of v.layerUpdates){let te=re.data.subarray($*V/re.data.BYTES_PER_ELEMENT,($+1)*V/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,re.width,re.height,1,Se,Ie,te)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Se,Ie,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ge,re.width,re.height,re.depth,0,Se,Ie,re.data);else if(v.isData3DTexture)R?(z&&t.texStorage3D(n.TEXTURE_3D,B,Ge,re.width,re.height,re.depth),b&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Se,Ie,re.data)):t.texImage3D(n.TEXTURE_3D,0,Ge,re.width,re.height,re.depth,0,Se,Ie,re.data);else if(v.isFramebufferTexture){if(z)if(R)t.texStorage2D(n.TEXTURE_2D,B,Ge,re.width,re.height);else{let V=re.width,$=re.height;for(let te=0;te<B;te++)t.texImage2D(n.TEXTURE_2D,te,Ge,V,$,0,Se,Ie,null),V>>=1,$>>=1}}else if(it.length>0){if(R&&z){let V=ve(it[0]);t.texStorage2D(n.TEXTURE_2D,B,Ge,V.width,V.height)}for(let V=0,$=it.length;V<$;V++)Ce=it[V],R?b&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,Se,Ie,Ce):t.texImage2D(n.TEXTURE_2D,V,Ge,Se,Ie,Ce);v.generateMipmaps=!1}else if(R){if(z){let V=ve(re);t.texStorage2D(n.TEXTURE_2D,B,Ge,V.width,V.height)}b&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,Ie,re)}else t.texImage2D(n.TEXTURE_2D,0,Ge,Se,Ie,re);g(v)&&p(ne),se.__version=C.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function ae(I,v,Y){if(v.image.length!==6)return;let ne=nt(I,v),M=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+Y);let C=i.get(M);if(M.version!==C.__version||ne===!0){t.activeTexture(n.TEXTURE0+Y);let se=lt.getPrimaries(lt.workingColorSpace),Q=v.colorSpace===vi?null:lt.getPrimaries(v.colorSpace),ce=v.colorSpace===vi||se===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Re=v.isCompressedTexture||v.image[0].isCompressedTexture,re=v.image[0]&&v.image[0].isDataTexture,Se=[];for(let $=0;$<6;$++)!Re&&!re?Se[$]=_(v.image[$],!0,s.maxCubemapSize):Se[$]=re?v.image[$].image:v.image[$],Se[$]=Fe(v,Se[$]);let Ie=Se[0],Ge=r.convert(v.format,v.colorSpace),Ce=r.convert(v.type),it=x(v.internalFormat,Ge,Ce,v.colorSpace),R=v.isVideoTexture!==!0,z=C.__version===void 0||ne===!0,b=M.dataReady,B=D(v,Ie);Ae(n.TEXTURE_CUBE_MAP,v);let V;if(Re){R&&z&&t.texStorage2D(n.TEXTURE_CUBE_MAP,B,it,Ie.width,Ie.height);for(let $=0;$<6;$++){V=Se[$].mipmaps;for(let te=0;te<V.length;te++){let he=V[te];v.format!==wn?Ge!==null?R?b&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,te,0,0,he.width,he.height,Ge,he.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,te,it,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?b&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,te,0,0,he.width,he.height,Ge,Ce,he.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,te,it,he.width,he.height,0,Ge,Ce,he.data)}}}else{if(V=v.mipmaps,R&&z){V.length>0&&B++;let $=ve(Se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,B,it,$.width,$.height)}for(let $=0;$<6;$++)if(re){R?b&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Se[$].width,Se[$].height,Ge,Ce,Se[$].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,it,Se[$].width,Se[$].height,0,Ge,Ce,Se[$].data);for(let te=0;te<V.length;te++){let Xe=V[te].image[$].image;R?b&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,te+1,0,0,Xe.width,Xe.height,Ge,Ce,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,te+1,it,Xe.width,Xe.height,0,Ge,Ce,Xe.data)}}else{R?b&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ge,Ce,Se[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,it,Ge,Ce,Se[$]);for(let te=0;te<V.length;te++){let he=V[te];R?b&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,te+1,0,0,Ge,Ce,he.image[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,te+1,it,Ge,Ce,he.image[$])}}}g(v)&&p(n.TEXTURE_CUBE_MAP),C.__version=M.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function _e(I,v,Y,ne,M,C){let se=r.convert(Y.format,Y.colorSpace),Q=r.convert(Y.type),ce=x(Y.internalFormat,se,Q,Y.colorSpace),Re=i.get(v),re=i.get(Y);if(re.__renderTarget=v,!Re.__hasExternalTextures){let Se=Math.max(1,v.width>>C),Ie=Math.max(1,v.height>>C);M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY?t.texImage3D(M,C,ce,Se,Ie,v.depth,0,se,Q,null):t.texImage2D(M,C,ce,Se,Ie,0,se,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),be(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,M,re.__webglTexture,0,ue(v)):(M===n.TEXTURE_2D||M>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,M,re.__webglTexture,C),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(I,v,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,I),v.depthBuffer){let ne=v.depthTexture,M=ne&&ne.isDepthTexture?ne.type:null,C=E(v.stencilBuffer,M),se=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=ue(v);be(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Q,C,v.width,v.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,C,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,C,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,I)}else{let ne=v.textures;for(let M=0;M<ne.length;M++){let C=ne[M],se=r.convert(C.format,C.colorSpace),Q=r.convert(C.type),ce=x(C.internalFormat,se,Q,C.colorSpace),Re=ue(v);Y&&be(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,ce,v.width,v.height):be(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re,ce,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ce,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(I,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=i.get(v.depthTexture);ne.__renderTarget=v,(!ne.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),q(v.depthTexture,0);let M=ne.__webglTexture,C=ue(v);if(v.depthTexture.format===Hs)be(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,M,0,C):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,M,0);else if(v.depthTexture.format===$s)be(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,M,0,C):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,M,0);else throw new Error("Unknown depthTexture format")}function We(I){let v=i.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==I.depthTexture){let ne=I.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ne){let M=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ne.removeEventListener("dispose",M)};ne.addEventListener("dispose",M),v.__depthDisposeCallback=M}v.__boundDepthTexture=ne}if(I.depthTexture&&!v.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");ke(v.__webglFramebuffer,I)}else if(Y){v.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[ne]),v.__webglDepthbuffer[ne]===void 0)v.__webglDepthbuffer[ne]=n.createRenderbuffer(),ge(v.__webglDepthbuffer[ne],I,!1);else{let M=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,C=v.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,C),n.framebufferRenderbuffer(n.FRAMEBUFFER,M,n.RENDERBUFFER,C)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),ge(v.__webglDepthbuffer,I,!1);else{let ne=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,M=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,M),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,M)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(I,v,Y){let ne=i.get(I);v!==void 0&&_e(ne.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&We(I)}function je(I){let v=I.texture,Y=i.get(I),ne=i.get(v);I.addEventListener("dispose",U);let M=I.textures,C=I.isWebGLCubeRenderTarget===!0,se=M.length>1;if(se||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=v.version,o.memory.textures++),C){Y.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(v.mipmaps&&v.mipmaps.length>0){Y.__webglFramebuffer[Q]=[];for(let ce=0;ce<v.mipmaps.length;ce++)Y.__webglFramebuffer[Q][ce]=n.createFramebuffer()}else Y.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Q=0;Q<v.mipmaps.length;Q++)Y.__webglFramebuffer[Q]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(se)for(let Q=0,ce=M.length;Q<ce;Q++){let Re=i.get(M[Q]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&be(I)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Q=0;Q<M.length;Q++){let ce=M[Q];Y.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[Q]);let Re=r.convert(ce.format,ce.colorSpace),re=r.convert(ce.type),Se=x(ce.internalFormat,Re,re,ce.colorSpace,I.isXRRenderTarget===!0),Ie=ue(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,Se,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,Y.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(Y.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(C){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),Ae(n.TEXTURE_CUBE_MAP,v);for(let Q=0;Q<6;Q++)if(v.mipmaps&&v.mipmaps.length>0)for(let ce=0;ce<v.mipmaps.length;ce++)_e(Y.__webglFramebuffer[Q][ce],I,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce);else _e(Y.__webglFramebuffer[Q],I,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);g(v)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){for(let Q=0,ce=M.length;Q<ce;Q++){let Re=M[Q],re=i.get(Re);t.bindTexture(n.TEXTURE_2D,re.__webglTexture),Ae(n.TEXTURE_2D,Re),_e(Y.__webglFramebuffer,I,Re,n.COLOR_ATTACHMENT0+Q,n.TEXTURE_2D,0),g(Re)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,ne.__webglTexture),Ae(Q,v),v.mipmaps&&v.mipmaps.length>0)for(let ce=0;ce<v.mipmaps.length;ce++)_e(Y.__webglFramebuffer[ce],I,v,n.COLOR_ATTACHMENT0,Q,ce);else _e(Y.__webglFramebuffer,I,v,n.COLOR_ATTACHMENT0,Q,0);g(v)&&p(Q),t.unbindTexture()}I.depthBuffer&&We(I)}function oe(I){let v=I.textures;for(let Y=0,ne=v.length;Y<ne;Y++){let M=v[Y];if(g(M)){let C=y(I),se=i.get(M).__webglTexture;t.bindTexture(C,se),p(C),t.unbindTexture()}}}let fe=[],k=[];function Pe(I){if(I.samples>0){if(be(I)===!1){let v=I.textures,Y=I.width,ne=I.height,M=n.COLOR_BUFFER_BIT,C=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=i.get(I),Q=v.length>1;if(Q)for(let ce=0;ce<v.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let ce=0;ce<v.length;ce++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(M|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(M|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,se.__webglColorRenderbuffer[ce]);let Re=i.get(v[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Re,0)}n.blitFramebuffer(0,0,Y,ne,0,0,Y,ne,M,n.NEAREST),l===!0&&(fe.length=0,k.length=0,fe.push(n.COLOR_ATTACHMENT0+ce),I.depthBuffer&&I.resolveDepthBuffer===!1&&(fe.push(C),k.push(C),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let ce=0;ce<v.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,se.__webglColorRenderbuffer[ce]);let Re=i.get(v[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,Re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let v=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function ue(I){return Math.min(s.maxSamples,I.samples)}function be(I){let v=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function pe(I){let v=o.render.frame;u.get(I)!==v&&(u.set(I,v),I.update())}function Fe(I,v){let Y=I.colorSpace,ne=I.format,M=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==js&&Y!==vi&&(lt.getTransfer(Y)===pt?(ne!==wn||M!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),v}function ve(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=H,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=ie,this.setTextureCube=K,this.rebindTextures=ze,this.setupRenderTarget=je,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=be}function tS(n,e){function t(i,s=vi){let r,o=lt.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===th)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zf)return n.BYTE;if(i===Jf)return n.SHORT;if(i===Or)return n.UNSIGNED_SHORT;if(i===eh)return n.INT;if(i===Zi)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===Xr)return n.HALF_FLOAT;if(i===Qf)return n.ALPHA;if(i===ep)return n.RGB;if(i===wn)return n.RGBA;if(i===tp)return n.LUMINANCE;if(i===np)return n.LUMINANCE_ALPHA;if(i===Hs)return n.DEPTH_COMPONENT;if(i===$s)return n.DEPTH_STENCIL;if(i===ih)return n.RED;if(i===sh)return n.RED_INTEGER;if(i===ip)return n.RG;if(i===rh)return n.RG_INTEGER;if(i===oh)return n.RGBA_INTEGER;if(i===Jo||i===jo||i===Qo||i===ea)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gl||i===Vl||i===Wl||i===Xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$l||i===ql||i===Yl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$l||i===ql)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Kl||i===Zl||i===Jl||i===jl||i===Ql||i===eu||i===tu||i===nu||i===iu||i===su||i===ru||i===ou||i===au||i===cu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ql)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===eu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===iu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===su)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ru)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ou)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===au)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ta||i===lu||i===uu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ta)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sp||i===hu||i===du||i===fu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ta)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===du)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ru=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ue=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},nS={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nS)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ue;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},iS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new rn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new kn({vertexShader:iS,fragmentShader:sS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Z(new ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Iu=class extends ni{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null,_=new Cu,g=t.getContextAttributes(),p=null,y=null,x=[],E=[],D=new le,A=null,U=new Zt;U.viewport=new mt;let O=new Zt;O.viewport=new mt;let T=[U,O],S=new Ru,P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ae=x[ee];return ae===void 0&&(ae=new Rr,x[ee]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(ee){let ae=x[ee];return ae===void 0&&(ae=new Rr,x[ee]=ae),ae.getGripSpace()},this.getHand=function(ee){let ae=x[ee];return ae===void 0&&(ae=new Rr,x[ee]=ae),ae.getHandSpace()};function L(ee){let ae=E.indexOf(ee.inputSource);if(ae===-1)return;let _e=x[ae];_e!==void 0&&(_e.update(ee.inputSource,ee.frame,c||o),_e.dispatchEvent({type:ee.type,data:ee.inputSource}))}function F(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",q);for(let ee=0;ee<x.length;ee++){let ae=E[ee];ae!==null&&(E[ee]=null,x[ee].disconnect(ae))}P=null,H=null,_.reset(),e.setRenderTarget(p),d=null,f=null,h=null,s=null,y=null,nt.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",F),s.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0){let ae={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ii(d.framebufferWidth,d.framebufferHeight,{format:wn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ae=null,_e=null,ge=null;g.depth&&(ge=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=g.stencil?$s:Hs,_e=g.stencil?Xs:Zi);let ke={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(ke),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new ii(f.textureWidth,f.textureHeight,{format:wn,type:ti,depthTexture:new fa(f.textureWidth,f.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(ee){for(let ae=0;ae<ee.removed.length;ae++){let _e=ee.removed[ae],ge=E.indexOf(_e);ge>=0&&(E[ge]=null,x[ge].disconnect(_e))}for(let ae=0;ae<ee.added.length;ae++){let _e=ee.added[ae],ge=E.indexOf(_e);if(ge===-1){for(let We=0;We<x.length;We++)if(We>=E.length){E.push(_e),ge=We;break}else if(E[We]===null){E[We]=_e,ge=We;break}if(ge===-1)break}let ke=x[ge];ke&&ke.connect(_e)}}let G=new N,ie=new N;function K(ee,ae,_e){G.setFromMatrixPosition(ae.matrixWorld),ie.setFromMatrixPosition(_e.matrixWorld);let ge=G.distanceTo(ie),ke=ae.projectionMatrix.elements,We=_e.projectionMatrix.elements,ze=ke[14]/(ke[10]-1),je=ke[14]/(ke[10]+1),oe=(ke[9]+1)/ke[5],fe=(ke[9]-1)/ke[5],k=(ke[8]-1)/ke[0],Pe=(We[8]+1)/We[0],ue=ze*k,be=ze*Pe,pe=ge/(-k+Pe),Fe=pe*-k;if(ae.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Fe),ee.translateZ(pe),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),ke[10]===-1)ee.projectionMatrix.copy(ae.projectionMatrix),ee.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let ve=ze+pe,I=je+pe,v=ue-Fe,Y=be+(ge-Fe),ne=oe*je/I*ve,M=fe*je/I*ve;ee.projectionMatrix.makePerspective(v,Y,ne,M,ve,I),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function Ee(ee,ae){ae===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ae.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let ae=ee.near,_e=ee.far;_.texture!==null&&(_.depthNear>0&&(ae=_.depthNear),_.depthFar>0&&(_e=_.depthFar)),S.near=O.near=U.near=ae,S.far=O.far=U.far=_e,(P!==S.near||H!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,H=S.far),U.layers.mask=ee.layers.mask|2,O.layers.mask=ee.layers.mask|4,S.layers.mask=U.layers.mask|O.layers.mask;let ge=ee.parent,ke=S.cameras;Ee(S,ge);for(let We=0;We<ke.length;We++)Ee(ke[We],ge);ke.length===2?K(S,U,O):S.projectionMatrix.copy(U.projectionMatrix),me(ee,S,ge)};function me(ee,ae,_e){_e===null?ee.matrix.copy(ae.matrixWorld):(ee.matrix.copy(_e.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ae.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ae.projectionMatrix),ee.projectionMatrixInverse.copy(ae.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Ur*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ee){l=ee,f!==null&&(f.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let Te=null;function Ae(ee,ae){if(u=ae.getViewerPose(c||o),m=ae,u!==null){let _e=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ge=!1;_e.length!==S.cameras.length&&(S.cameras.length=0,ge=!0);for(let We=0;We<_e.length;We++){let ze=_e[We],je=null;if(d!==null)je=d.getViewport(ze);else{let fe=h.getViewSubImage(f,ze);je=fe.viewport,We===0&&(e.setRenderTargetTextures(y,fe.colorTexture,f.ignoreDepthValues?void 0:fe.depthStencilTexture),e.setRenderTarget(y))}let oe=T[We];oe===void 0&&(oe=new Zt,oe.layers.enable(We),oe.viewport=new mt,T[We]=oe),oe.matrix.fromArray(ze.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(ze.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(je.x,je.y,je.width,je.height),We===0&&(S.matrix.copy(oe.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ge===!0&&S.cameras.push(oe)}let ke=s.enabledFeatures;if(ke&&ke.includes("depth-sensing")){let We=h.getDepthInformation(_e[0]);We&&We.isValid&&We.texture&&_.init(e,We,s.renderState)}}for(let _e=0;_e<x.length;_e++){let ge=E[_e],ke=x[_e];ge!==null&&ke!==void 0&&ke.update(ge,ae,c||o)}Te&&Te(ee,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),m=null}let nt=new up;nt.setAnimationLoop(Ae),this.setAnimationLoop=function(ee){Te=ee},this.dispose=function(){}}},Wi=new Dn,rS=new at;function oS(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,lp(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,x,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,E)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===sn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===sn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),x=y.envMap,E=y.envMapRotation;x&&(g.envMap.value=x,Wi.copy(E),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),g.envMapRotation.value.setFromMatrix4(rS.makeRotationFromEuler(Wi)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function aS(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){let E=x.program;i.uniformBlockBinding(y,E)}function c(y,x){let E=s[y.id];E===void 0&&(m(y),E=u(y),s[y.id]=E,y.addEventListener("dispose",g));let D=x.program;i.updateUBOMapping(y,D);let A=e.render.frame;r[y.id]!==A&&(f(y),r[y.id]=A)}function u(y){let x=h();y.__bindingPointIndex=x;let E=n.createBuffer(),D=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,D,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,E),E}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let x=s[y.id],E=y.uniforms,D=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let A=0,U=E.length;A<U;A++){let O=Array.isArray(E[A])?E[A]:[E[A]];for(let T=0,S=O.length;T<S;T++){let P=O[T];if(d(P,A,T,D)===!0){let H=P.__offset,L=Array.isArray(P.value)?P.value:[P.value],F=0;for(let q=0;q<L.length;q++){let G=L[q],ie=_(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,H+F,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,F),F+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,x,E,D){let A=y.value,U=x+"_"+E;if(D[U]===void 0)return typeof A=="number"||typeof A=="boolean"?D[U]=A:D[U]=A.clone(),!0;{let O=D[U];if(typeof A=="number"||typeof A=="boolean"){if(O!==A)return D[U]=A,!0}else if(O.equals(A)===!1)return O.copy(A),!0}return!1}function m(y){let x=y.uniforms,E=0,D=16;for(let U=0,O=x.length;U<O;U++){let T=Array.isArray(x[U])?x[U]:[x[U]];for(let S=0,P=T.length;S<P;S++){let H=T[S],L=Array.isArray(H.value)?H.value:[H.value];for(let F=0,q=L.length;F<q;F++){let G=L[F],ie=_(G),K=E%D,Ee=K%ie.boundary,me=K+Ee;E+=Ee,me!==0&&D-me<ie.storage&&(E+=D-me),H.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=E,E+=ie.storage}}}let A=E%D;return A>0&&(E+=D-A),y.__size=E,y.__cache={},this}function _(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){let x=y.target;x.removeEventListener("dispose",g);let E=o.indexOf(x.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var pa=class{constructor(e={}){let{canvas:t=h0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ot,this.toneMapping=bi,this.toneMappingExposure=1;let E=this,D=!1,A=0,U=0,O=null,T=-1,S=null,P=new mt,H=new mt,L=null,F=new Oe(0),q=0,G=t.width,ie=t.height,K=1,Ee=null,me=null,Te=new mt(0,0,G,ie),Ae=new mt(0,0,G,ie),nt=!1,ee=new Nr,ae=!1,_e=!1,ge=new at,ke=new at,We=new N,ze=new mt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function fe(){return O===null?K:1}let k=i;function Pe(w,W){return t.getContext(w,W)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",te,!1),t.addEventListener("webglcontextcreationerror",he,!1),k===null){let W="webgl2";if(k=Pe(W,w),k===null)throw Pe(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ue,be,pe,Fe,ve,I,v,Y,ne,M,C,se,Q,ce,Re,re,Se,Ie,Ge,Ce,it,R,z,b;function B(){ue=new vx(k),ue.init(),R=new tS(k,ue),be=new _x(k,ue,e,R),pe=new jy(k,ue),be.reverseDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),Fe=new Ax(k),ve=new Fy,I=new eS(k,ue,pe,ve,be,R,Fe),v=new xx(E),Y=new Tx(E),ne=new U0(k),z=new mx(k,ne),M=new Mx(k,ne,Fe,z),C=new Rx(k,M,ne,Fe),Ge=new wx(k,be,I),re=new Ex(ve),se=new Hy(E,v,Y,ue,be,z,re),Q=new oS(E,ve),ce=new zy,Re=new qy(ue),Ie=new px(E,v,Y,pe,C,d,l),Se=new Zy(E,C,be),b=new aS(k,Fe,be,pe),Ce=new gx(k,ue,Fe),it=new bx(k,ue,Fe),Fe.programs=se.programs,E.capabilities=be,E.extensions=ue,E.properties=ve,E.renderLists=ce,E.shadowMap=Se,E.state=pe,E.info=Fe}B();let V=new Iu(E,k);this.xr=V,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let w=ue.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ue.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(w){w!==void 0&&(K=w,this.setSize(G,ie,!1))},this.getSize=function(w){return w.set(G,ie)},this.setSize=function(w,W,J=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,ie=W,t.width=Math.floor(w*K),t.height=Math.floor(W*K),J===!0&&(t.style.width=w+"px",t.style.height=W+"px"),this.setViewport(0,0,w,W)},this.getDrawingBufferSize=function(w){return w.set(G*K,ie*K).floor()},this.setDrawingBufferSize=function(w,W,J){G=w,ie=W,K=J,t.width=Math.floor(w*J),t.height=Math.floor(W*J),this.setViewport(0,0,w,W)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(Te)},this.setViewport=function(w,W,J,j){w.isVector4?Te.set(w.x,w.y,w.z,w.w):Te.set(w,W,J,j),pe.viewport(P.copy(Te).multiplyScalar(K).round())},this.getScissor=function(w){return w.copy(Ae)},this.setScissor=function(w,W,J,j){w.isVector4?Ae.set(w.x,w.y,w.z,w.w):Ae.set(w,W,J,j),pe.scissor(H.copy(Ae).multiplyScalar(K).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(w){pe.setScissorTest(nt=w)},this.setOpaqueSort=function(w){Ee=w},this.setTransparentSort=function(w){me=w},this.getClearColor=function(w){return w.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor.apply(Ie,arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha.apply(Ie,arguments)},this.clear=function(w=!0,W=!0,J=!0){let j=0;if(w){let X=!1;if(O!==null){let xe=O.texture.format;X=xe===oh||xe===rh||xe===sh}if(X){let xe=O.texture.type,we=xe===ti||xe===Zi||xe===Or||xe===Xs||xe===th||xe===nh,Le=Ie.getClearColor(),Ne=Ie.getClearAlpha(),Ye=Le.r,Ze=Le.g,De=Le.b;we?(m[0]=Ye,m[1]=Ze,m[2]=De,m[3]=Ne,k.clearBufferuiv(k.COLOR,0,m)):(_[0]=Ye,_[1]=Ze,_[2]=De,_[3]=Ne,k.clearBufferiv(k.COLOR,0,_))}else j|=k.COLOR_BUFFER_BIT}W&&(j|=k.DEPTH_BUFFER_BIT),J&&(j|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",te,!1),t.removeEventListener("webglcontextcreationerror",he,!1),ce.dispose(),Re.dispose(),ve.dispose(),v.dispose(),Y.dispose(),C.dispose(),z.dispose(),b.dispose(),se.dispose(),V.dispose(),V.removeEventListener("sessionstart",dr),V.removeEventListener("sessionend",Oh),Di.stop()};function $(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function te(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let w=Fe.autoReset,W=Se.enabled,J=Se.autoUpdate,j=Se.needsUpdate,X=Se.type;B(),Fe.autoReset=w,Se.enabled=W,Se.autoUpdate=J,Se.needsUpdate=j,Se.type=X}function he(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Xe(w){let W=w.target;W.removeEventListener("dispose",Xe),qe(W)}function qe(w){rt(w),ve.remove(w)}function rt(w){let W=ve.get(w).programs;W!==void 0&&(W.forEach(function(J){se.releaseProgram(J)}),w.isShaderMaterial&&se.releaseShaderCache(w))}this.renderBufferDirect=function(w,W,J,j,X,xe){W===null&&(W=je);let we=X.isMesh&&X.matrixWorld.determinant()<0,Le=Nm(w,W,J,j,X);pe.setMaterial(j,we);let Ne=J.index,Ye=1;if(j.wireframe===!0){if(Ne=M.getWireframeAttribute(J),Ne===void 0)return;Ye=2}let Ze=J.drawRange,De=J.attributes.position,ut=Ze.start*Ye,Et=(Ze.start+Ze.count)*Ye;xe!==null&&(ut=Math.max(ut,xe.start*Ye),Et=Math.min(Et,(xe.start+xe.count)*Ye)),Ne!==null?(ut=Math.max(ut,0),Et=Math.min(Et,Ne.count)):De!=null&&(ut=Math.max(ut,0),Et=Math.min(Et,De.count));let St=Et-ut;if(St<0||St===1/0)return;z.setup(X,j,Le,J,Ne);let tn,dt=Ce;if(Ne!==null&&(tn=ne.get(Ne),dt=it,dt.setIndex(tn)),X.isMesh)j.wireframe===!0?(pe.setLineWidth(j.wireframeLinewidth*fe()),dt.setMode(k.LINES)):dt.setMode(k.TRIANGLES);else if(X.isLine){let He=j.linewidth;He===void 0&&(He=1),pe.setLineWidth(He*fe()),X.isLineSegments?dt.setMode(k.LINES):X.isLineLoop?dt.setMode(k.LINE_LOOP):dt.setMode(k.LINE_STRIP)}else X.isPoints?dt.setMode(k.POINTS):X.isSprite&&dt.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)dt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))dt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let He=X._multiDrawStarts,zn=X._multiDrawCounts,ft=X._multiDrawCount,Tn=Ne?ne.get(Ne).bytesPerElement:1,hs=ve.get(j).currentProgram.getUniforms();for(let cn=0;cn<ft;cn++)hs.setValue(k,"_gl_DrawID",cn),dt.render(He[cn]/Tn,zn[cn])}else if(X.isInstancedMesh)dt.renderInstances(ut,St,X.count);else if(J.isInstancedBufferGeometry){let He=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,zn=Math.min(J.instanceCount,He);dt.renderInstances(ut,St,zn)}else dt.render(ut,St)};function tt(w,W,J){w.transparent===!0&&w.side===Wt&&w.forceSinglePass===!1?(w.side=sn,w.needsUpdate=!0,ao(w,W,J),w.side=Ai,w.needsUpdate=!0,ao(w,W,J),w.side=Wt):ao(w,W,J)}this.compile=function(w,W,J=null){J===null&&(J=w),p=Re.get(J),p.init(W),x.push(p),J.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),w!==J&&w.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let j=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xe=X.material;if(xe)if(Array.isArray(xe))for(let we=0;we<xe.length;we++){let Le=xe[we];tt(Le,J,X),j.add(Le)}else tt(xe,J,X),j.add(xe)}),x.pop(),p=null,j},this.compileAsync=function(w,W,J=null){let j=this.compile(w,W,J);return new Promise(X=>{function xe(){if(j.forEach(function(we){ve.get(we).currentProgram.isReady()&&j.delete(we)}),j.size===0){X(w);return}setTimeout(xe,10)}ue.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Vt=null;function Ft(w){Vt&&Vt(w)}function dr(){Di.stop()}function Oh(){Di.start()}let Di=new up;Di.setAnimationLoop(Ft),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(w){Vt=w,V.setAnimationLoop(w),w===null?Di.stop():Di.start()},V.addEventListener("sessionstart",dr),V.addEventListener("sessionend",Oh),this.render=function(w,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(W),W=V.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,W,O),p=Re.get(w,x.length),p.init(W),x.push(p),ke.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ee.setFromProjectionMatrix(ke),_e=this.localClippingEnabled,ae=re.init(this.clippingPlanes,_e),g=ce.get(w,y.length),g.init(),y.push(g),V.enabled===!0&&V.isPresenting===!0){let xe=E.xr.getDepthSensingMesh();xe!==null&&cc(xe,W,-1/0,E.sortObjects)}cc(w,W,0,E.sortObjects),g.finish(),E.sortObjects===!0&&g.sort(Ee,me),oe=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,oe&&Ie.addToRenderList(g,w),this.info.render.frame++,ae===!0&&re.beginShadows();let J=p.state.shadowsArray;Se.render(J,w,W),ae===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,X=g.transmissive;if(p.setupLights(),W.isArrayCamera){let xe=W.cameras;if(X.length>0)for(let we=0,Le=xe.length;we<Le;we++){let Ne=xe[we];Lh(j,X,w,Ne)}oe&&Ie.render(w);for(let we=0,Le=xe.length;we<Le;we++){let Ne=xe[we];Uh(g,w,Ne,Ne.viewport)}}else X.length>0&&Lh(j,X,w,W),oe&&Ie.render(w),Uh(g,w,W);O!==null&&(I.updateMultisampleRenderTarget(O),I.updateRenderTargetMipmap(O)),w.isScene===!0&&w.onAfterRender(E,w,W),z.resetDefaultState(),T=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],ae===!0&&re.setGlobalState(E.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function cc(w,W,J,j){if(w.visible===!1)return;if(w.layers.test(W.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(W);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ee.intersectsSprite(w)){j&&ze.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ke);let we=C.update(w),Le=w.material;Le.visible&&g.push(w,we,Le,J,ze.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ee.intersectsObject(w))){let we=C.update(w),Le=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ze.copy(w.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),ze.copy(we.boundingSphere.center)),ze.applyMatrix4(w.matrixWorld).applyMatrix4(ke)),Array.isArray(Le)){let Ne=we.groups;for(let Ye=0,Ze=Ne.length;Ye<Ze;Ye++){let De=Ne[Ye],ut=Le[De.materialIndex];ut&&ut.visible&&g.push(w,we,ut,J,ze.z,De)}}else Le.visible&&g.push(w,we,Le,J,ze.z,null)}}let xe=w.children;for(let we=0,Le=xe.length;we<Le;we++)cc(xe[we],W,J,j)}function Uh(w,W,J,j){let X=w.opaque,xe=w.transmissive,we=w.transparent;p.setupLightsView(J),ae===!0&&re.setGlobalState(E.clippingPlanes,J),j&&pe.viewport(P.copy(j)),X.length>0&&oo(X,W,J),xe.length>0&&oo(xe,W,J),we.length>0&&oo(we,W,J),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Lh(w,W,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new ii(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?Xr:ti,minFilter:Ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let xe=p.state.transmissionRenderTarget[j.id],we=j.viewport||P;xe.setSize(we.z,we.w);let Le=E.getRenderTarget();E.setRenderTarget(xe),E.getClearColor(F),q=E.getClearAlpha(),q<1&&E.setClearColor(16777215,.5),E.clear(),oe&&Ie.render(J);let Ne=E.toneMapping;E.toneMapping=bi;let Ye=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),ae===!0&&re.setGlobalState(E.clippingPlanes,j),oo(w,J,j),I.updateMultisampleRenderTarget(xe),I.updateRenderTargetMipmap(xe),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let De=0,ut=W.length;De<ut;De++){let Et=W[De],St=Et.object,tn=Et.geometry,dt=Et.material,He=Et.group;if(dt.side===Wt&&St.layers.test(j.layers)){let zn=dt.side;dt.side=sn,dt.needsUpdate=!0,Nh(St,J,j,tn,dt,He),dt.side=zn,dt.needsUpdate=!0,Ze=!0}}Ze===!0&&(I.updateMultisampleRenderTarget(xe),I.updateRenderTargetMipmap(xe))}E.setRenderTarget(Le),E.setClearColor(F,q),Ye!==void 0&&(j.viewport=Ye),E.toneMapping=Ne}function oo(w,W,J){let j=W.isScene===!0?W.overrideMaterial:null;for(let X=0,xe=w.length;X<xe;X++){let we=w[X],Le=we.object,Ne=we.geometry,Ye=j===null?we.material:j,Ze=we.group;Le.layers.test(J.layers)&&Nh(Le,W,J,Ne,Ye,Ze)}}function Nh(w,W,J,j,X,xe){w.onBeforeRender(E,W,J,j,X,xe),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(E,W,J,j,w,xe),X.transparent===!0&&X.side===Wt&&X.forceSinglePass===!1?(X.side=sn,X.needsUpdate=!0,E.renderBufferDirect(J,W,j,X,w,xe),X.side=Ai,X.needsUpdate=!0,E.renderBufferDirect(J,W,j,X,w,xe),X.side=Wt):E.renderBufferDirect(J,W,j,X,w,xe),w.onAfterRender(E,W,J,j,X,xe)}function ao(w,W,J){W.isScene!==!0&&(W=je);let j=ve.get(w),X=p.state.lights,xe=p.state.shadowsArray,we=X.state.version,Le=se.getParameters(w,X.state,xe,W,J),Ne=se.getProgramCacheKey(Le),Ye=j.programs;j.environment=w.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(w.isMeshStandardMaterial?Y:v).get(w.envMap||j.environment),j.envMapRotation=j.environment!==null&&w.envMap===null?W.environmentRotation:w.envMapRotation,Ye===void 0&&(w.addEventListener("dispose",Xe),Ye=new Map,j.programs=Ye);let Ze=Ye.get(Ne);if(Ze!==void 0){if(j.currentProgram===Ze&&j.lightsStateVersion===we)return kh(w,Le),Ze}else Le.uniforms=se.getUniforms(w),w.onBeforeCompile(Le,E),Ze=se.acquireProgram(Le,Ne),Ye.set(Ne,Ze),j.uniforms=Le.uniforms;let De=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(De.clippingPlanes=re.uniform),kh(w,Le),j.needsLights=km(w),j.lightsStateVersion=we,j.needsLights&&(De.ambientLightColor.value=X.state.ambient,De.lightProbe.value=X.state.probe,De.directionalLights.value=X.state.directional,De.directionalLightShadows.value=X.state.directionalShadow,De.spotLights.value=X.state.spot,De.spotLightShadows.value=X.state.spotShadow,De.rectAreaLights.value=X.state.rectArea,De.ltc_1.value=X.state.rectAreaLTC1,De.ltc_2.value=X.state.rectAreaLTC2,De.pointLights.value=X.state.point,De.pointLightShadows.value=X.state.pointShadow,De.hemisphereLights.value=X.state.hemi,De.directionalShadowMap.value=X.state.directionalShadowMap,De.directionalShadowMatrix.value=X.state.directionalShadowMatrix,De.spotShadowMap.value=X.state.spotShadowMap,De.spotLightMatrix.value=X.state.spotLightMatrix,De.spotLightMap.value=X.state.spotLightMap,De.pointShadowMap.value=X.state.pointShadowMap,De.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=Ze,j.uniformsList=null,Ze}function Dh(w){if(w.uniformsList===null){let W=w.currentProgram.getUniforms();w.uniformsList=Bs.seqWithValue(W.seq,w.uniforms)}return w.uniformsList}function kh(w,W){let J=ve.get(w);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function Nm(w,W,J,j,X){W.isScene!==!0&&(W=je),I.resetTextureUnits();let xe=W.fog,we=j.isMeshStandardMaterial?W.environment:null,Le=O===null?E.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:js,Ne=(j.isMeshStandardMaterial?Y:v).get(j.envMap||we),Ye=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ze=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),De=!!J.morphAttributes.position,ut=!!J.morphAttributes.normal,Et=!!J.morphAttributes.color,St=bi;j.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(St=E.toneMapping);let tn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,dt=tn!==void 0?tn.length:0,He=ve.get(j),zn=p.state.lights;if(ae===!0&&(_e===!0||w!==S)){let gn=w===S&&j.id===T;re.setState(j,w,gn)}let ft=!1;j.version===He.__version?(He.needsLights&&He.lightsStateVersion!==zn.state.version||He.outputColorSpace!==Le||X.isBatchedMesh&&He.batching===!1||!X.isBatchedMesh&&He.batching===!0||X.isBatchedMesh&&He.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&He.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&He.instancing===!1||!X.isInstancedMesh&&He.instancing===!0||X.isSkinnedMesh&&He.skinning===!1||!X.isSkinnedMesh&&He.skinning===!0||X.isInstancedMesh&&He.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&He.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&He.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&He.instancingMorph===!1&&X.morphTexture!==null||He.envMap!==Ne||j.fog===!0&&He.fog!==xe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==re.numPlanes||He.numIntersection!==re.numIntersection)||He.vertexAlphas!==Ye||He.vertexTangents!==Ze||He.morphTargets!==De||He.morphNormals!==ut||He.morphColors!==Et||He.toneMapping!==St||He.morphTargetsCount!==dt)&&(ft=!0):(ft=!0,He.__version=j.version);let Tn=He.currentProgram;ft===!0&&(Tn=ao(j,W,X));let hs=!1,cn=!1,fr=!1,Tt=Tn.getUniforms(),On=He.uniforms;if(pe.useProgram(Tn.program)&&(hs=!0,cn=!0,fr=!0),j.id!==T&&(T=j.id,cn=!0),hs||S!==w){pe.buffers.depth.getReversed()?(ge.copy(w.projectionMatrix),f0(ge),p0(ge),Tt.setValue(k,"projectionMatrix",ge)):Tt.setValue(k,"projectionMatrix",w.projectionMatrix),Tt.setValue(k,"viewMatrix",w.matrixWorldInverse);let pi=Tt.map.cameraPosition;pi!==void 0&&pi.setValue(k,We.setFromMatrixPosition(w.matrixWorld)),be.logarithmicDepthBuffer&&Tt.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Tt.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,cn=!0,fr=!0)}if(X.isSkinnedMesh){Tt.setOptional(k,X,"bindMatrix"),Tt.setOptional(k,X,"bindMatrixInverse");let gn=X.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Tt.setValue(k,"boneTexture",gn.boneTexture,I))}X.isBatchedMesh&&(Tt.setOptional(k,X,"batchingTexture"),Tt.setValue(k,"batchingTexture",X._matricesTexture,I),Tt.setOptional(k,X,"batchingIdTexture"),Tt.setValue(k,"batchingIdTexture",X._indirectTexture,I),Tt.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&Tt.setValue(k,"batchingColorTexture",X._colorsTexture,I));let pr=J.morphAttributes;if((pr.position!==void 0||pr.normal!==void 0||pr.color!==void 0)&&Ge.update(X,J,Tn),(cn||He.receiveShadow!==X.receiveShadow)&&(He.receiveShadow=X.receiveShadow,Tt.setValue(k,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(On.envMap.value=Ne,On.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&W.environment!==null&&(On.envMapIntensity.value=W.environmentIntensity),cn&&(Tt.setValue(k,"toneMappingExposure",E.toneMappingExposure),He.needsLights&&Dm(On,fr),xe&&j.fog===!0&&Q.refreshFogUniforms(On,xe),Q.refreshMaterialUniforms(On,j,K,ie,p.state.transmissionRenderTarget[w.id]),Bs.upload(k,Dh(He),On,I)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Bs.upload(k,Dh(He),On,I),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Tt.setValue(k,"center",X.center),Tt.setValue(k,"modelViewMatrix",X.modelViewMatrix),Tt.setValue(k,"normalMatrix",X.normalMatrix),Tt.setValue(k,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let gn=j.uniformsGroups;for(let pi=0,mi=gn.length;pi<mi;pi++){let Hh=gn[pi];b.update(Hh,Tn),b.bind(Hh,Tn)}}return Tn}function Dm(w,W){w.ambientLightColor.needsUpdate=W,w.lightProbe.needsUpdate=W,w.directionalLights.needsUpdate=W,w.directionalLightShadows.needsUpdate=W,w.pointLights.needsUpdate=W,w.pointLightShadows.needsUpdate=W,w.spotLights.needsUpdate=W,w.spotLightShadows.needsUpdate=W,w.rectAreaLights.needsUpdate=W,w.hemisphereLights.needsUpdate=W}function km(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(w,W,J){ve.get(w.texture).__webglTexture=W,ve.get(w.depthTexture).__webglTexture=J;let j=ve.get(w);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=J===void 0,j.__autoAllocateDepthBuffer||ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,W){let J=ve.get(w);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(w,W=0,J=0){O=w,A=W,U=J;let j=!0,X=null,xe=!1,we=!1;if(w){let Ne=ve.get(w);if(Ne.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(k.FRAMEBUFFER,null),j=!1;else if(Ne.__webglFramebuffer===void 0)I.setupRenderTarget(w);else if(Ne.__hasExternalTextures)I.rebindTextures(w,ve.get(w.texture).__webglTexture,ve.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let De=w.depthTexture;if(Ne.__boundDepthTexture!==De){if(De!==null&&ve.has(De)&&(w.width!==De.image.width||w.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(w)}}let Ye=w.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(we=!0);let Ze=ve.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ze[W])?X=Ze[W][J]:X=Ze[W],xe=!0):w.samples>0&&I.useMultisampledRTT(w)===!1?X=ve.get(w).__webglMultisampledFramebuffer:Array.isArray(Ze)?X=Ze[J]:X=Ze,P.copy(w.viewport),H.copy(w.scissor),L=w.scissorTest}else P.copy(Te).multiplyScalar(K).floor(),H.copy(Ae).multiplyScalar(K).floor(),L=nt;if(pe.bindFramebuffer(k.FRAMEBUFFER,X)&&j&&pe.drawBuffers(w,X),pe.viewport(P),pe.scissor(H),pe.setScissorTest(L),xe){let Ne=ve.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ne.__webglTexture,J)}else if(we){let Ne=ve.get(w.texture),Ye=W||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ne.__webglTexture,J||0,Ye)}T=-1},this.readRenderTargetPixels=function(w,W,J,j,X,xe,we){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&we!==void 0&&(Le=Le[we]),Le){pe.bindFramebuffer(k.FRAMEBUFFER,Le);try{let Ne=w.texture,Ye=Ne.format,Ze=Ne.type;if(!be.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=w.width-j&&J>=0&&J<=w.height-X&&k.readPixels(W,J,j,X,R.convert(Ye),R.convert(Ze),xe)}finally{let Ne=O!==null?ve.get(O).__webglFramebuffer:null;pe.bindFramebuffer(k.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(w,W,J,j,X,xe,we){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&we!==void 0&&(Le=Le[we]),Le){let Ne=w.texture,Ye=Ne.format,Ze=Ne.type;if(!be.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=w.width-j&&J>=0&&J<=w.height-X){pe.bindFramebuffer(k.FRAMEBUFFER,Le);let De=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,De),k.bufferData(k.PIXEL_PACK_BUFFER,xe.byteLength,k.STREAM_READ),k.readPixels(W,J,j,X,R.convert(Ye),R.convert(Ze),0);let ut=O!==null?ve.get(O).__webglFramebuffer:null;pe.bindFramebuffer(k.FRAMEBUFFER,ut);let Et=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await d0(k,Et,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,De),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,xe),k.deleteBuffer(De),k.deleteSync(Et),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,W=null,J=0){w.isTexture!==!0&&(Mr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1]);let j=Math.pow(2,-J),X=Math.floor(w.image.width*j),xe=Math.floor(w.image.height*j),we=W!==null?W.x:0,Le=W!==null?W.y:0;I.setTexture2D(w,0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,we,Le,X,xe),pe.unbindTexture()},this.copyTextureToTexture=function(w,W,J=null,j=null,X=0){w.isTexture!==!0&&(Mr("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,w=arguments[1],W=arguments[2],X=arguments[3]||0,J=null);let xe,we,Le,Ne,Ye,Ze,De,ut,Et,St=w.isCompressedTexture?w.mipmaps[X]:w.image;J!==null?(xe=J.max.x-J.min.x,we=J.max.y-J.min.y,Le=J.isBox3?J.max.z-J.min.z:1,Ne=J.min.x,Ye=J.min.y,Ze=J.isBox3?J.min.z:0):(xe=St.width,we=St.height,Le=St.depth||1,Ne=0,Ye=0,Ze=0),j!==null?(De=j.x,ut=j.y,Et=j.z):(De=0,ut=0,Et=0);let tn=R.convert(W.format),dt=R.convert(W.type),He;W.isData3DTexture?(I.setTexture3D(W,0),He=k.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(I.setTexture2DArray(W,0),He=k.TEXTURE_2D_ARRAY):(I.setTexture2D(W,0),He=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,W.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,W.unpackAlignment);let zn=k.getParameter(k.UNPACK_ROW_LENGTH),ft=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Tn=k.getParameter(k.UNPACK_SKIP_PIXELS),hs=k.getParameter(k.UNPACK_SKIP_ROWS),cn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,St.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,St.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ne),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ye),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ze);let fr=w.isDataArrayTexture||w.isData3DTexture,Tt=W.isDataArrayTexture||W.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let On=ve.get(w),pr=ve.get(W),gn=ve.get(On.__renderTarget),pi=ve.get(pr.__renderTarget);pe.bindFramebuffer(k.READ_FRAMEBUFFER,gn.__webglFramebuffer),pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,pi.__webglFramebuffer);for(let mi=0;mi<Le;mi++)fr&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ve.get(w).__webglTexture,X,Ze+mi),w.isDepthTexture?(Tt&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ve.get(W).__webglTexture,X,Et+mi),k.blitFramebuffer(Ne,Ye,xe,we,De,ut,xe,we,k.DEPTH_BUFFER_BIT,k.NEAREST)):Tt?k.copyTexSubImage3D(He,X,De,ut,Et+mi,Ne,Ye,xe,we):k.copyTexSubImage2D(He,X,De,ut,Et+mi,Ne,Ye,xe,we);pe.bindFramebuffer(k.READ_FRAMEBUFFER,null),pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Tt?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(He,X,De,ut,Et,xe,we,Le,tn,dt,St.data):W.isCompressedArrayTexture?k.compressedTexSubImage3D(He,X,De,ut,Et,xe,we,Le,tn,St.data):k.texSubImage3D(He,X,De,ut,Et,xe,we,Le,tn,dt,St):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,X,De,ut,xe,we,tn,dt,St.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,X,De,ut,St.width,St.height,tn,St.data):k.texSubImage2D(k.TEXTURE_2D,X,De,ut,xe,we,tn,dt,St);k.pixelStorei(k.UNPACK_ROW_LENGTH,zn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ft),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Tn),k.pixelStorei(k.UNPACK_SKIP_ROWS,hs),k.pixelStorei(k.UNPACK_SKIP_IMAGES,cn),X===0&&W.generateMipmaps&&k.generateMipmap(He),pe.unbindTexture()},this.copyTextureToTexture3D=function(w,W,J=null,j=null,X=0){return w.isTexture!==!0&&(Mr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,j=arguments[1]||null,w=arguments[2],W=arguments[3],X=arguments[4]||0),Mr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,W,J,j,X)},this.initRenderTarget=function(w){ve.get(w).__webglFramebuffer===void 0&&I.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?I.setTextureCube(w,0):w.isData3DTexture?I.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?I.setTexture2DArray(w,0):I.setTexture2D(w,0),pe.unbindTexture()},this.resetState=function(){A=0,U=0,O=null,pe.reset(),z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var ma=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ga=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Pu=class extends rn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=dn,u=dn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dr=class extends Ct{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Us=new at,Uf=new at,Wo=[],Lf=new si,cS=new at,Sr=new Z,Tr=new wi,oi=class extends Z{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,cS)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Us),Lf.copy(e.boundingBox).applyMatrix4(Us),this.boundingBox.union(Lf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Us),Tr.copy(e.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Tr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(i),e.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),Uf.multiplyMatrices(i,Us),Sr.matrixWorld=Uf,Sr.raycast(e,Wo);for(let o=0,a=Wo.length;o<a;o++){let l=Wo[o];l.instanceId=r,l.object=this,t.push(l)}Wo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Pu(new Float32Array(s*this.count),s,this.count,ih,Nn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ai=class extends Ri{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nf=new at,Ou=new Ji,Xo=new wi,$o=new N,Ci=class extends Jt{constructor(e=new xt,t=new ai){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=r,e.ray.intersectsSphere(Xo)===!1)return;Nf.copy(s).invert(),Ou.copy(e.ray).applyMatrix4(Nf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,_=d;m<_;m++){let g=c.getX(m);$o.fromBufferAttribute(h,g),Df($o,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,_=d;m<_;m++)$o.fromBufferAttribute(h,m),Df($o,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Df(n,e,t,i,s,r,o){let a=Ou.distanceSqToPoint(n);if(a<t){let l=new N;Ou.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ci=class extends rn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new le:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new N,s=[],r=[],o=[],a=new N,l=new at;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Lt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Lt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},kr=class extends En{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new le){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Uu=class extends kr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function lh(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var qo=new N,bl=new lh,Al=new lh,wl=new lh,Hn=class extends En{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(qo.subVectors(s[0],s[1]).add(s[0]),c=qo);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=qo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),bl.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,_,g),Al.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,_,g),wl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,_,g)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Al.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),wl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(bl.calc(l),Al.calc(l),wl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function kf(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function lS(n,e){let t=1-n;return t*t*e}function uS(n,e){return 2*(1-n)*n*e}function hS(n,e){return n*n*e}function Cr(n,e,t,i){return lS(n,e)+uS(n,t)+hS(n,i)}function dS(n,e){let t=1-n;return t*t*t*e}function fS(n,e){let t=1-n;return 3*t*t*n*e}function pS(n,e){return 3*(1-n)*n*n*e}function mS(n,e){return n*n*n*e}function Ir(n,e,t,i,s){return dS(n,e)+fS(n,t)+pS(n,i)+mS(n,s)}var _a=class extends En{constructor(e=new le,t=new le,i=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new le){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ir(e,s.x,r.x,o.x,a.x),Ir(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lu=class extends En{constructor(e=new N,t=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ir(e,s.x,r.x,o.x,a.x),Ir(e,s.y,r.y,o.y,a.y),Ir(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ea=class extends En{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nu=class extends En{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends En{constructor(e=new le,t=new le,i=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new le){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Cr(e,s.x,r.x,o.x),Cr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends En{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Cr(e,s.x,r.x,o.x),Cr(e,s.y,r.y,o.y),Cr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(kf(a,l.x,c.x,u.x,h.x),kf(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},Ta=Object.freeze({__proto__:null,ArcCurve:Uu,CatmullRomCurve3:Hn,CubicBezierCurve:_a,CubicBezierCurve3:Lu,EllipseCurve:kr,LineCurve:Ea,LineCurve3:Nu,QuadraticBezierCurve:xa,QuadraticBezierCurve3:ya,SplineCurve:Sa}),Du=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ta[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ta[s.type]().fromJSON(s))}return this}},Hr=class extends Du{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ea(this.currentPoint.clone(),new le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new xa(this.currentPoint.clone(),new le(e,t),new le(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new _a(this.currentPoint.clone(),new le(e,t),new le(i,s),new le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Sa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new kr(e,t,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fr=class n extends xt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Lt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new N,f=new le,d=new N,m=new N,_=new N,g=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(m)}for(let y=0;y<=t;y++){let x=i+y*u*s,E=Math.sin(x),D=Math.cos(x);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*E,h.y=e[A].y,h.z=e[A].x*D,o.push(h.x,h.y,h.z),f.x=y/t,f.y=A/(e.length-1),a.push(f.x,f.y);let U=l[3*A+0]*E,O=l[3*A+1],T=l[3*A+0]*D;c.push(U,O,T)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let E=x+y*e.length,D=E,A=E+e.length,U=E+e.length+1,O=E+1;r.push(D,A,O),r.push(U,O,A)}this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Xt=class n extends Fr{constructor(e=1,t=1,i=4,s=8){let r=new Hr;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},xn=class n extends xt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new N,u=new le;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},et=class n extends xt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,_=[],g=i/2,p=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function y(){let E=new N,D=new N,A=0,U=(t-e)/i;for(let O=0;O<=r;O++){let T=[],S=O/r,P=S*(t-e)+e;for(let H=0;H<=s;H++){let L=H/s,F=L*l+a,q=Math.sin(F),G=Math.cos(F);D.x=P*q,D.y=-S*i+g,D.z=P*G,h.push(D.x,D.y,D.z),E.set(q,U,G).normalize(),f.push(E.x,E.y,E.z),d.push(L,1-S),T.push(m++)}_.push(T)}for(let O=0;O<s;O++)for(let T=0;T<r;T++){let S=_[T][O],P=_[T+1][O],H=_[T+1][O+1],L=_[T][O+1];(e>0||T!==0)&&(u.push(S,P,L),A+=3),(t>0||T!==r-1)&&(u.push(P,H,L),A+=3)}c.addGroup(p,A,0),p+=A}function x(E){let D=m,A=new le,U=new N,O=0,T=E===!0?e:t,S=E===!0?1:-1;for(let H=1;H<=s;H++)h.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),m++;let P=m;for(let H=0;H<=s;H++){let F=H/s*l+a,q=Math.cos(F),G=Math.sin(F);U.x=T*G,U.y=g*S,U.z=T*q,h.push(U.x,U.y,U.z),f.push(0,S,0),A.x=q*.5+.5,A.y=G*.5*S+.5,d.push(A.x,A.y),m++}for(let H=0;H<s;H++){let L=D+H,F=P+H;E===!0?u.push(F,F+1,L):u.push(F+1,F,L),O+=3}c.addGroup(p,O,E===!0?1:2),p+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jt=class n extends et{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},va=class n extends xt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let x=new N,E=new N,D=new N;for(let A=0;A<t.length;A+=3)d(t[A+0],x),d(t[A+1],E),d(t[A+2],D),l(x,E,D,y)}function l(y,x,E,D){let A=D+1,U=[];for(let O=0;O<=A;O++){U[O]=[];let T=y.clone().lerp(E,O/A),S=x.clone().lerp(E,O/A),P=A-O;for(let H=0;H<=P;H++)H===0&&O===A?U[O][H]=T:U[O][H]=T.clone().lerp(S,H/P)}for(let O=0;O<A;O++)for(let T=0;T<2*(A-O)-1;T++){let S=Math.floor(T/2);T%2===0?(f(U[O][S+1]),f(U[O+1][S]),f(U[O][S])):(f(U[O][S+1]),f(U[O+1][S+1]),f(U[O+1][S]))}}function c(y){let x=new N;for(let E=0;E<r.length;E+=3)x.x=r[E+0],x.y=r[E+1],x.z=r[E+2],x.normalize().multiplyScalar(y),r[E+0]=x.x,r[E+1]=x.y,r[E+2]=x.z}function u(){let y=new N;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let E=g(y)/2/Math.PI+.5,D=p(y)/Math.PI+.5;o.push(E,1-D)}m(),h()}function h(){for(let y=0;y<o.length;y+=6){let x=o[y+0],E=o[y+2],D=o[y+4],A=Math.max(x,E,D),U=Math.min(x,E,D);A>.9&&U<.1&&(x<.2&&(o[y+0]+=1),E<.2&&(o[y+2]+=1),D<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,x){let E=y*3;x.x=e[E+0],x.y=e[E+1],x.z=e[E+2]}function m(){let y=new N,x=new N,E=new N,D=new N,A=new le,U=new le,O=new le;for(let T=0,S=0;T<r.length;T+=9,S+=6){y.set(r[T+0],r[T+1],r[T+2]),x.set(r[T+3],r[T+4],r[T+5]),E.set(r[T+6],r[T+7],r[T+8]),A.set(o[S+0],o[S+1]),U.set(o[S+2],o[S+3]),O.set(o[S+4],o[S+5]),D.copy(y).add(x).add(E).divideScalar(3);let P=g(D);_(A,S+0,y,P),_(U,S+2,x,P),_(O,S+4,E,P)}}function _(y,x,E,D){D<0&&y.x===1&&(o[x]=y.x-1),E.x===0&&E.z===0&&(o[x]=D/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Ma=class n extends va{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Br=class extends Hr{constructor(e){super(e),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Hr().fromJSON(s))}return this}},gS={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=mp(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,f,d;if(i&&(r=SS(n,e,r,t)),n.length>80*t){a=c=n[0],l=u=n[1];for(let m=t;m<s;m+=t)h=n[m],f=n[m+1],h<a&&(a=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);d=Math.max(c-a,u-l),d=d!==0?32767/d:0}return zr(r,o,t,a,l,d,0),o}};function mp(n,e,t,i,s){let r,o;if(s===OS(n,e,t,i)>0)for(r=e;r<t;r+=i)o=Hf(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=Hf(r,n[r],n[r+1],o);return o&&za(o,o.next)&&(Vr(o),o=o.next),o}function ji(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(za(t,t.next)||At(t.prev,t,t.next)===0)){if(Vr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function zr(n,e,t,i,s,r,o){if(!n)return;!o&&r&&AS(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?ES(n,i,s,r):_S(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Vr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=xS(ji(n),e,t),zr(n,e,t,i,s,r,2)):o===2&&yS(n,e,t,i,s,r):zr(ji(n),e,t,i,s,r,1);break}}}function _S(n){let e=n.prev,t=n,i=n.next;if(At(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&Ds(s,a,r,l,o,c,m.x,m.y)&&At(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ES(n,e,t,i){let s=n.prev,r=n,o=n.next;if(At(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,m=u<h?u<f?u:f:h<f?h:f,_=a>l?a>c?a:c:l>c?l:c,g=u>h?u>f?u:f:h>f?h:f,p=ku(d,m,e,t,i),y=ku(_,g,e,t,i),x=n.prevZ,E=n.nextZ;for(;x&&x.z>=p&&E&&E.z<=y;){if(x.x>=d&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Ds(a,u,l,h,c,f,x.x,x.y)&&At(x.prev,x,x.next)>=0||(x=x.prevZ,E.x>=d&&E.x<=_&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&Ds(a,u,l,h,c,f,E.x,E.y)&&At(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Ds(a,u,l,h,c,f,x.x,x.y)&&At(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;E&&E.z<=y;){if(E.x>=d&&E.x<=_&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&Ds(a,u,l,h,c,f,E.x,E.y)&&At(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function xS(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!za(s,r)&&gp(s,i,i.next,r)&&Gr(s,r)&&Gr(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Vr(i),Vr(i.next),i=n=r),i=i.next}while(i!==n);return ji(i)}function yS(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&CS(o,a)){let l=_p(o,a);o=ji(o,o.next),l=ji(l,l.next),zr(o,e,t,i,s,r,0),zr(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function SS(n,e,t,i){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=mp(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(RS(c));for(s.sort(TS),r=0;r<s.length;r++)t=vS(s[r],t);return t}function TS(n,e){return n.x-e.x}function vS(n,e){let t=MS(n,e);if(!t)return e;let i=_p(t,n);return ji(i,i.next),ji(t,t.next)}function MS(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Ds(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),Gr(t,n)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&bS(s,t)))&&(s=t,u=h)),t=t.next;while(t!==a);return s}function bS(n,e){return At(n.prev,n,e.prev)<0&&At(e.next,n,n.next)<0}function AS(n,e,t,i){let s=n;do s.z===0&&(s.z=ku(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,wS(s)}function wS(n){let e,t,i,s,r,o,a,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(o>1);return n}function ku(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function RS(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ds(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function CS(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!IS(n,e)&&(Gr(n,e)&&Gr(e,n)&&PS(n,e)&&(At(n.prev,n,e.prev)||At(n,e.prev,e))||za(n,e)&&At(n.prev,n,n.next)>0&&At(e.prev,e,e.next)>0)}function At(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function za(n,e){return n.x===e.x&&n.y===e.y}function gp(n,e,t,i){let s=Ko(At(n,e,t)),r=Ko(At(n,e,i)),o=Ko(At(t,i,n)),a=Ko(At(t,i,e));return!!(s!==r&&o!==a||s===0&&Yo(n,t,e)||r===0&&Yo(n,i,e)||o===0&&Yo(t,n,i)||a===0&&Yo(t,e,i))}function Yo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ko(n){return n>0?1:n<0?-1:0}function IS(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&gp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Gr(n,e){return At(n.prev,n,n.next)<0?At(n,e,n.next)>=0&&At(n,n.prev,e)>=0:At(n,e,n.prev)<0||At(n,n.next,e)<0}function PS(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function _p(n,e){let t=new Hu(n.i,n.x,n.y),i=new Hu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Hf(n,e,t,i){let s=new Hu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Vr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Hu(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function OS(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Pr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Ff(e),Bf(i,e);let o=e.length;t.forEach(Ff);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Bf(i,t[l]);let a=gS.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ff(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Bf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ba=class n extends xt{constructor(e=new Br([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:US,x,E=!1,D,A,U,O;p&&(x=p.getSpacedPoints(u),E=!0,f=!1,D=p.computeFrenetFrames(u,!1),A=new N,U=new N,O=new N),f||(g=0,d=0,m=0,_=0);let T=a.extractPoints(c),S=T.shape,P=T.holes;if(!Pr.isClockWise(S)){S=S.reverse();for(let oe=0,fe=P.length;oe<fe;oe++){let k=P[oe];Pr.isClockWise(k)&&(P[oe]=k.reverse())}}let L=Pr.triangulateShape(S,P),F=S;for(let oe=0,fe=P.length;oe<fe;oe++){let k=P[oe];S=S.concat(k)}function q(oe,fe,k){return fe||console.error("THREE.ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(fe,k)}let G=S.length,ie=L.length;function K(oe,fe,k){let Pe,ue,be,pe=oe.x-fe.x,Fe=oe.y-fe.y,ve=k.x-oe.x,I=k.y-oe.y,v=pe*pe+Fe*Fe,Y=pe*I-Fe*ve;if(Math.abs(Y)>Number.EPSILON){let ne=Math.sqrt(v),M=Math.sqrt(ve*ve+I*I),C=fe.x-Fe/ne,se=fe.y+pe/ne,Q=k.x-I/M,ce=k.y+ve/M,Re=((Q-C)*I-(ce-se)*ve)/(pe*I-Fe*ve);Pe=C+pe*Re-oe.x,ue=se+Fe*Re-oe.y;let re=Pe*Pe+ue*ue;if(re<=2)return new le(Pe,ue);be=Math.sqrt(re/2)}else{let ne=!1;pe>Number.EPSILON?ve>Number.EPSILON&&(ne=!0):pe<-Number.EPSILON?ve<-Number.EPSILON&&(ne=!0):Math.sign(Fe)===Math.sign(I)&&(ne=!0),ne?(Pe=-Fe,ue=pe,be=Math.sqrt(v)):(Pe=pe,ue=Fe,be=Math.sqrt(v/2))}return new le(Pe/be,ue/be)}let Ee=[];for(let oe=0,fe=F.length,k=fe-1,Pe=oe+1;oe<fe;oe++,k++,Pe++)k===fe&&(k=0),Pe===fe&&(Pe=0),Ee[oe]=K(F[oe],F[k],F[Pe]);let me=[],Te,Ae=Ee.concat();for(let oe=0,fe=P.length;oe<fe;oe++){let k=P[oe];Te=[];for(let Pe=0,ue=k.length,be=ue-1,pe=Pe+1;Pe<ue;Pe++,be++,pe++)be===ue&&(be=0),pe===ue&&(pe=0),Te[Pe]=K(k[Pe],k[be],k[pe]);me.push(Te),Ae=Ae.concat(Te)}for(let oe=0;oe<g;oe++){let fe=oe/g,k=d*Math.cos(fe*Math.PI/2),Pe=m*Math.sin(fe*Math.PI/2)+_;for(let ue=0,be=F.length;ue<be;ue++){let pe=q(F[ue],Ee[ue],Pe);ge(pe.x,pe.y,-k)}for(let ue=0,be=P.length;ue<be;ue++){let pe=P[ue];Te=me[ue];for(let Fe=0,ve=pe.length;Fe<ve;Fe++){let I=q(pe[Fe],Te[Fe],Pe);ge(I.x,I.y,-k)}}}let nt=m+_;for(let oe=0;oe<G;oe++){let fe=f?q(S[oe],Ae[oe],nt):S[oe];E?(U.copy(D.normals[0]).multiplyScalar(fe.x),A.copy(D.binormals[0]).multiplyScalar(fe.y),O.copy(x[0]).add(U).add(A),ge(O.x,O.y,O.z)):ge(fe.x,fe.y,0)}for(let oe=1;oe<=u;oe++)for(let fe=0;fe<G;fe++){let k=f?q(S[fe],Ae[fe],nt):S[fe];E?(U.copy(D.normals[oe]).multiplyScalar(k.x),A.copy(D.binormals[oe]).multiplyScalar(k.y),O.copy(x[oe]).add(U).add(A),ge(O.x,O.y,O.z)):ge(k.x,k.y,h/u*oe)}for(let oe=g-1;oe>=0;oe--){let fe=oe/g,k=d*Math.cos(fe*Math.PI/2),Pe=m*Math.sin(fe*Math.PI/2)+_;for(let ue=0,be=F.length;ue<be;ue++){let pe=q(F[ue],Ee[ue],Pe);ge(pe.x,pe.y,h+k)}for(let ue=0,be=P.length;ue<be;ue++){let pe=P[ue];Te=me[ue];for(let Fe=0,ve=pe.length;Fe<ve;Fe++){let I=q(pe[Fe],Te[Fe],Pe);E?ge(I.x,I.y+x[u-1].y,x[u-1].x+k):ge(I.x,I.y,h+k)}}}ee(),ae();function ee(){let oe=s.length/3;if(f){let fe=0,k=G*fe;for(let Pe=0;Pe<ie;Pe++){let ue=L[Pe];ke(ue[2]+k,ue[1]+k,ue[0]+k)}fe=u+g*2,k=G*fe;for(let Pe=0;Pe<ie;Pe++){let ue=L[Pe];ke(ue[0]+k,ue[1]+k,ue[2]+k)}}else{for(let fe=0;fe<ie;fe++){let k=L[fe];ke(k[2],k[1],k[0])}for(let fe=0;fe<ie;fe++){let k=L[fe];ke(k[0]+G*u,k[1]+G*u,k[2]+G*u)}}i.addGroup(oe,s.length/3-oe,0)}function ae(){let oe=s.length/3,fe=0;_e(F,fe),fe+=F.length;for(let k=0,Pe=P.length;k<Pe;k++){let ue=P[k];_e(ue,fe),fe+=ue.length}i.addGroup(oe,s.length/3-oe,1)}function _e(oe,fe){let k=oe.length;for(;--k>=0;){let Pe=k,ue=k-1;ue<0&&(ue=oe.length-1);for(let be=0,pe=u+g*2;be<pe;be++){let Fe=G*be,ve=G*(be+1),I=fe+Pe+Fe,v=fe+ue+Fe,Y=fe+ue+ve,ne=fe+Pe+ve;We(I,v,Y,ne)}}}function ge(oe,fe,k){l.push(oe),l.push(fe),l.push(k)}function ke(oe,fe,k){ze(oe),ze(fe),ze(k);let Pe=s.length/3,ue=y.generateTopUV(i,s,Pe-3,Pe-2,Pe-1);je(ue[0]),je(ue[1]),je(ue[2])}function We(oe,fe,k,Pe){ze(oe),ze(fe),ze(Pe),ze(fe),ze(k),ze(Pe);let ue=s.length/3,be=y.generateSideWallUV(i,s,ue-6,ue-3,ue-2,ue-1);je(be[0]),je(be[1]),je(be[3]),je(be[1]),je(be[2]),je(be[3])}function ze(oe){s.push(l[oe*3+0]),s.push(l[oe*3+1]),s.push(l[oe*3+2])}function je(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return LS(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ta[s.type]().fromJSON(s)),new n(i,e.options)}},US={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new le(r,o),new le(a,l),new le(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],_=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new le(o,1-l),new le(c,1-h),new le(f,1-m),new le(_,1-p)]:[new le(a,1-l),new le(u,1-h),new le(d,1-m),new le(g,1-p)]}};function LS(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Aa=class n extends va{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var wa=class n extends xt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new N,m=new le;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let p=r+g/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,u.push(m.x,m.y)}h+=f}for(let _=0;_<s;_++){let g=_*(i+1);for(let p=0;p<i;p++){let y=p+g,x=y,E=y+i+1,D=y+i+2,A=y+1;a.push(x,E,A),a.push(E,D,A)}}this.setIndex(a),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Me=class n extends xt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new N,f=new N,d=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){let y=[],x=p/i,E=0;p===0&&o===0?E=.5/t:p===i&&l===Math.PI&&(E=-.5/t);for(let D=0;D<=t;D++){let A=D/t;h.x=-e*Math.cos(s+A*r)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(s+A*r)*Math.sin(o+x*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),g.push(A+E,1-x),y.push(c++)}u.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){let x=u[p][y+1],E=u[p][y],D=u[p+1][y],A=u[p+1][y+1];(p!==0||o>0)&&d.push(x,E,A),(p!==i-1||l<Math.PI)&&d.push(E,D,A)}this.setIndex(d),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ys=class n extends xt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new N,h=new N,f=new N;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let _=m/s*r,g=d/i*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(_),h.y=(e+t*Math.cos(g))*Math.sin(_),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let _=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,y=(s+1)*d+m;o.push(_,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var li=class n extends xt{constructor(e=new ya(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new le,u=new N,h=[],f=[],d=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function _(){for(let x=0;x<t;x++)g(x);g(r===!1?t:0),y(),p()}function g(x){u=e.getPointAt(x/t,u);let E=o.normals[x],D=o.binormals[x];for(let A=0;A<=s;A++){let U=A/s*Math.PI*2,O=Math.sin(U),T=-Math.cos(U);l.x=T*E.x+O*D.x,l.y=T*E.y+O*D.y,l.z=T*E.z+O*D.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let E=1;E<=s;E++){let D=(s+1)*(x-1)+(E-1),A=(s+1)*x+(E-1),U=(s+1)*x+E,O=(s+1)*(x-1)+E;m.push(D,A,O),m.push(A,U,O)}}function y(){for(let x=0;x<=t;x++)for(let E=0;E<=s;E++)c.x=x/t,c.y=E/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ta[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ve=class extends Ri{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rp,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ks=class extends Ve{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Zo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function NS(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Zs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fu=class extends Zs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nd,endingEnd:Nd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dd:r=e,a=2*t-i;break;case kd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Dd:o=e,l=2*i-t;break;case kd:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),_=m*m,g=_*m,p=-f*g+2*f*_-f*m,y=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,x=(-1-d)*g+(1.5+d)*_+.5*m,E=d*g-d*_;for(let D=0;D!==a;++D)r[D]=p*o[u+D]+y*o[c+D]+x*o[l+D]+E*o[h+D];return r}},Bu=class extends Zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},zu=class extends Zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zo(t,this.TimeBufferType),this.values=Zo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Zo(e.times,Array),values:Zo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new zu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case na:t=this.InterpolantFactoryMethodDiscrete;break;case pu:t=this.InterpolantFactoryMethodLinear;break;case jc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return pu;case this.InterpolantFactoryMethodSmooth:return jc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&NS(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===jc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,f=h-i,d=h+i;for(let m=0;m!==i;++m){let _=t[h+m];if(_!==t[f+m]||_!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=pu;var Qi=class extends Rn{constructor(e,t,i){super(e,t,i)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=na;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gu=class extends Rn{};Gu.prototype.ValueTypeName="color";var Vu=class extends Rn{};Vu.prototype.ValueTypeName="number";var Wu=class extends Zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)zt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ra=class extends Rn{InterpolantFactoryMethodLinear(e){return new Wu(this.times,this.values,this.getValueSize(),e)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Rn{constructor(e,t,i){super(e,t,i)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=na;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Xu=class extends Rn{};Xu.prototype.ValueTypeName="vector";var $u=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null}}},DS=new $u,qu=class{constructor(e){this.manager=e!==void 0?e:DS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};qu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Js=class extends Jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ca=class extends Js{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Rl=new at,zf=new N,Gf=new N,Ia=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;zf.setFromMatrixPosition(e.matrixWorld),t.position.copy(zf),Gf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gf),t.updateMatrixWorld(),Rl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Rl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Vf=new at,vr=new N,Cl=new N,Yu=class extends Ia{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),vr.setFromMatrixPosition(e.matrixWorld),i.position.copy(vr),Cl.copy(i.position),Cl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Cl),i.updateMatrixWorld(),s.makeTranslation(-vr.x,-vr.y,-vr.z),Vf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vf)}},Pa=class extends Js{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Yu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ku=class extends Ia{constructor(){super(new ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oa=class extends Js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Ku}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ua=class extends Js{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var La=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Wf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Wf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Wf(){return performance.now()}var uh="\\[\\]\\.:\\/",kS=new RegExp("["+uh+"]","g"),hh="[^"+uh+"]",HS="[^"+uh.replace("\\.","")+"]",FS=/((?:WC+[\/:])*)/.source.replace("WC",hh),BS=/(WCOD+)?/.source.replace("WCOD",HS),zS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),GS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),VS=new RegExp("^"+FS+BS+zS+GS+"$"),WS=["material","materials","bones","map"],Zu=class{constructor(e,t,i){let s=i||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kS,"")}static parseTrackName(e){let t=VS.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);WS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Zu;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bP=new Float32Array(1);var Xf=new at,Na=class{constructor(e,t,i=0,s=1/0){this.ray=new Ji(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xf),this}intersectObject(e,t=!0,i=[]){return Ju(e,this,i,t),i.sort($f),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ju(e[s],this,i,t);return i.sort($f),i}};function $f(n,e){return n.distance-e.distance}function Ju(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Ju(r[o],e,t,!0)}}var Wr=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Lt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Da=class extends ni{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ep={type:"change"},fh={type:"start"},yp={type:"end"},Ga=new Ji,xp=new An,XS=Math.cos(70*Fa.DEG2RAD),Ht=new N,on=2*Math.PI,gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},dh=1e-6,Va=class extends Da{constructor(e,t=null){super(e,t),this.state=gt.NONE,this.enabled=!0,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ts.ROTATE,MIDDLE:ts.DOLLY,RIGHT:ts.PAN},this.touches={ONE:ns.ROTATE,TWO:ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new zt,this._lastTargetPosition=new N,this._quat=new zt().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Wr,this._sphericalDelta=new Wr,this._scale=1,this._panOffset=new N,this._rotateStart=new le,this._rotateEnd=new le,this._rotateDelta=new le,this._panStart=new le,this._panEnd=new le,this._panDelta=new le,this._dollyStart=new le,this._dollyEnd=new le,this._dollyDelta=new le,this._dollyDirection=new N,this._mouse=new le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=qS.bind(this),this._onPointerDown=$S.bind(this),this._onPointerUp=YS.bind(this),this._onContextMenu=tT.bind(this),this._onMouseWheel=JS.bind(this),this._onKeyDown=jS.bind(this),this._onTouchStart=QS.bind(this),this._onTouchMove=eT.bind(this),this._onMouseDown=KS.bind(this),this._onMouseMove=ZS.bind(this),this._interceptControlDown=nT.bind(this),this._interceptControlUp=iT.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ep),this.update(),this.state=gt.NONE}update(e=null){let t=this.object.position;Ht.copy(t).sub(this.target),Ht.applyQuaternion(this._quat),this._spherical.setFromVector3(Ht),this.autoRotate&&this.state===gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=on:i>Math.PI&&(i-=on),s<-Math.PI?s+=on:s>Math.PI&&(s-=on),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ht.setFromSpherical(this._spherical),Ht.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ht),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ht.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ht.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ga.origin.copy(this.object.position),Ga.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ga.direction))<XS?this.object.lookAt(this.target):(xp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ga.intersectPlane(xp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>dh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>dh||this._lastTargetPosition.distanceToSquared(this.target)>dh?(this.dispatchEvent(Ep),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?on/60*this.autoRotateSpeed*e:on/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ht.setFromMatrixColumn(t,0),Ht.multiplyScalar(-e),this._panOffset.add(Ht)}_panUp(e,t){this.screenSpacePanning===!0?Ht.setFromMatrixColumn(t,1):(Ht.setFromMatrixColumn(t,0),Ht.crossVectors(this.object.up,Ht)),Ht.multiplyScalar(e),this._panOffset.add(Ht)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ht.copy(s).sub(this.target);let r=Ht.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(on*this._rotateDelta.x/t.clientHeight),this._rotateUp(on*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(on*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-on*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(on*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-on*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(on*this._rotateDelta.x/t.clientHeight),this._rotateUp(on*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function $S(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function qS(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function YS(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yp),this.state=gt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function KS(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ts.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=gt.DOLLY;break;case ts.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=gt.ROTATE}break;case ts.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=gt.PAN}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(fh)}function ZS(n){switch(this.state){case gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function JS(n){this.enabled===!1||this.enableZoom===!1||this.state!==gt.NONE||(n.preventDefault(),this.dispatchEvent(fh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(yp))}function jS(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function QS(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ns.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=gt.TOUCH_ROTATE;break;case ns.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=gt.TOUCH_PAN;break;default:this.state=gt.NONE}break;case 2:switch(this.touches.TWO){case ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=gt.TOUCH_DOLLY_PAN;break;case ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=gt.TOUCH_DOLLY_ROTATE;break;default:this.state=gt.NONE}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(fh)}function eT(n){switch(this._trackPointer(n),this.state){case gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=gt.NONE}}function tT(n){this.enabled!==!1&&n.preventDefault()}function nT(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function iT(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Cn(n){let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619)>>>0;return e>>>0}function yt(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var fn=[{id:"draft",name:"Drafts",rect:{x0:-46,x1:-24,z0:6,z1:28}},{id:"awaiting",name:"Awaiting review",rect:{x0:-22.6,x1:-.6,z0:6,z1:28}},{id:"changes",name:"Changes requested",rect:{x0:.8,x1:22.8,z0:6,z1:28}},{id:"ready",name:"Ready to merge",rect:{x0:24.2,x1:46.2,z0:6,z1:28}},{id:"merged",name:"Merged",rect:{x0:-46,x1:46.2,z0:-34,z1:3}}];function $r(n){return fn.find(e=>e.id===n)??fn[fn.length-1]}function Sp(n){let{rect:e}=$r(n);return{x:(e.x0+e.x1)/2,z:(e.z0+e.z1)/2}}var ss=["#e5484d","#f76b15","#ffc53d","#8e4ec6","#0090ff","#12a594","#e93d82","#00a2c7","#3e63dd","#d6409f","#f4f4f4","#8d6e63","#ff8fab","#7dd3fc","#a3e635","#1c1c1c"];function Tp(n){let e=[...new Set(n)].sort(),t=new Set,i=new Map;for(let s of e){let r=Cn(s)%ss.length;for(let o=0;o<ss.length&&t.has(r);o++)r=(r+1)%ss.length;t.add(r),i.set(s,ss[r])}return i}var vp=n=>Math.max(0,ss.indexOf(n));var Ii=512,Xa=256,ph=16,rs=32,er=Ii/rs,Wa=Math.PI*2,ht={muzzle:0,dark:1,horn:2,white:3,brass:4,udder:5,body:6,face:7,hoof:8,nose:9,tuft:10,hornTip:11,brassDark:12},mh=n=>er+n;function wp(n){let e=n%er,t=Math.floor(n/er),i=(e+.5)/er,s=Xa+ph+t*rs+rs/2;return[i,1-s/Ii]}var gh=1-Xa/Ii;function Mp(n,e,t,i){let s=[],r=6+Math.floor(n()*5);for(let o=0;o<r;o++)s.push({x:e+(n()-.5)*i*.9,y:t+(n()-.5)*i*.55,rx:i*(.28+n()*.34),ry:i*(.2+n()*.3),rot:n()*Math.PI});return s}function bp(n,e,t,i){n.fillStyle=e;for(let s of t)n.beginPath(),n.ellipse(s.x+i,s.y,s.rx,s.ry,s.rot,0,Wa),n.fill()}function sT(n,e,t){let i=Ii,s=Xa;n.fillStyle=e.body,n.fillRect(0,0,i,s+ph);let r=e.patch??e.body,o=c=>{for(let u of[-i,0,i])c(u)};if(e.pattern==="patches"){let c=6+Math.floor(t()*5);for(let u=0;u<c;u++){let h=Mp(t,t()*i,t()*s,55+t()*80);o(f=>bp(n,r,h,f))}}else if(e.pattern==="belt"){let c=s*.36,u=s*.6,h=n.createLinearGradient(0,c-10,0,u+10);h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(.08,r),h.addColorStop(.92,r),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.fillRect(0,c-10,i,u-c+20)}else if(e.pattern==="backstripe")n.fillStyle=r,n.fillRect(i*.43,0,i*.14,s),n.fillRect(0,0,i*.05,s),n.fillRect(i*.95,0,i*.05,s);else if(e.pattern==="roan"){for(let c=0;c<520;c++){n.globalAlpha=.45+t()*.55,n.fillStyle=r;let u=t()*i,h=t()*s,f=1.5+t()*5;o(d=>{n.beginPath(),n.arc(u+d,h,f,0,Wa),n.fill()})}n.globalAlpha=1}else if(e.pattern==="nguni"){let c=3+Math.floor(t()*3),u=[];for(let h=0;h<c;h++){let f=t()*i,d=t()*s;u.push([f,d]);let m=Mp(t,f,d,70+t()*90);o(_=>bp(n,r,m,_))}for(let h=0;h<900;h++){let[f,d]=u[Math.floor(t()*u.length)],m=t()<.65,_=m?f+(t()-.5)*220:t()*i,g=m?d+(t()-.5)*140:t()*s,p=1.5+t()*(m?9:4);n.globalAlpha=.7+t()*.3,n.fillStyle=r,o(y=>{n.beginPath(),n.ellipse(_+y,g,p,p*(.6+t()*.6),t()*Math.PI,0,Wa),n.fill()})}n.globalAlpha=1}else if(e.pattern==="whiteface")for(let[c,u]of[[0,i*.07],[i*.93,i*.07]]){let h=n.createLinearGradient(c,0,c+u,0);h.addColorStop(0,c===0?r:"rgba(0,0,0,0)"),h.addColorStop(1,c===0?"rgba(0,0,0,0)":r),n.fillStyle=h,n.fillRect(c,0,u,s)}n.globalAlpha=e.shaggy?.14:.07;let a=e.shaggy?3200:1800;for(let c=0;c<a;c++)n.fillStyle=t()>.5?"#000000":"#ffffff",n.fillRect(t()*i,t()*s,e.shaggy?2:1,3+t()*(e.shaggy?10:5));n.globalAlpha=1;let l=n.createLinearGradient(0,0,i,0);l.addColorStop(0,"rgba(0,0,0,0.32)"),l.addColorStop(.2,"rgba(0,0,0,0.06)"),l.addColorStop(.5,"rgba(255,255,255,0.05)"),l.addColorStop(.8,"rgba(0,0,0,0.06)"),l.addColorStop(1,"rgba(0,0,0,0.32)"),n.fillStyle=l,n.fillRect(0,0,i,s)}function an(n,e,t){let i=e%er,s=Math.floor(e/er);n.fillStyle=t,n.fillRect(i*rs,Xa+ph+s*rs,rs,rs)}function rT(n,e){let t=new Oe(n);return t.multiplyScalar(1-e),`#${t.getHexString()}`}function oT(n){let e=document.createElement("canvas");e.width=Ii,e.height=Ii;let t=e.getContext("2d");t.fillStyle=n.body,t.fillRect(0,0,Ii,Ii),sT(t,n,yt(Cn(n.id)));let i=new Oe(n.body).getHSL({h:0,s:0,l:0}).l>.5;an(t,ht.muzzle,n.muzzle),an(t,ht.dark,"#1d1917"),an(t,ht.horn,i?"#d9ccb4":"#e6dac3"),an(t,ht.white,"#ffffff"),an(t,ht.brass,"#d4a63a"),an(t,ht.udder,"#efb8ae"),an(t,ht.body,n.body),an(t,ht.face,n.pattern==="whiteface"?n.patch??n.body:n.body),an(t,ht.hoof,"#2a221f"),an(t,ht.nose,rT(n.muzzle,.45)),an(t,ht.tuft,i?"#3a312c":"#15120f"),an(t,ht.hornTip,"#3d342c"),an(t,ht.brassDark,"#8a6a1f"),ss.forEach((r,o)=>an(t,mh(o),r));let s=new ci(e);return s.colorSpace=Ot,s.wrapS=Ws,s.wrapT=Jn,s.anisotropy=4,s}var Ap=new Map;function Rp(n){let e=Ap.get(n.id);return e||(e=oT(n),Ap.set(n.id,e)),e}function Cp(){let n=document.createElement("canvas");n.width=1024,n.height=1024;let e=n.getContext("2d"),t=yt(7);e.fillStyle="#5fae4a",e.fillRect(0,0,1024,1024);let i=["#56a443","#6ab854","#4f9c3f","#73bf5a","#62ab4b","#7cc463"];for(let r=0;r<700;r++)e.fillStyle=i[Math.floor(t()*i.length)],e.globalAlpha=.25+t()*.35,e.beginPath(),e.ellipse(t()*1024,t()*1024,18+t()*70,10+t()*40,t()*Math.PI,0,Wa),e.fill();e.globalAlpha=.22;for(let r=0;r<9e3;r++)e.fillStyle=t()>.5?"#3f8a33":"#9ad77c",e.fillRect(t()*1024,t()*1024,2,3+t()*5);e.globalAlpha=1;let s=new ci(n);return s.colorSpace=Ot,s.wrapS=s.wrapT=Ws,s.repeat.set(7,7),s.anisotropy=8,s}function qr(n){let e=n.canvas.getContext("2d"),{width:t,height:i}=n.canvas;e.fillStyle="#c9a26b",e.fillRect(0,0,t,i);let s=yt(Cn(n.name));e.strokeStyle="rgba(120, 80, 40, 0.18)",e.lineWidth=2;for(let r=0;r<26;r++){let o=s()*i;e.beginPath(),e.moveTo(0,o),e.bezierCurveTo(t*.3,o+(s()-.5)*18,t*.7,o+(s()-.5)*18,t,o+(s()-.5)*10),e.stroke()}e.strokeStyle="#8a6238",e.lineWidth=14,e.strokeRect(7,7,t-14,i-14),e.fillStyle="#3b2a1a",e.textAlign="center",e.textBaseline="middle",e.font="bold 58px 'Nunito', 'Helvetica Neue', Helvetica, Arial, sans-serif",e.fillText(n.name,t/2,i*.38,t-60),e.font="600 40px 'Nunito', 'Helvetica Neue', Helvetica, Arial, sans-serif",e.fillText(`${n.count} cow${n.count===1?"":"s"}`,t/2,i*.74),n.texture.needsUpdate=!0}function Pp(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new xt,c=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Ip(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);let m=Ip(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function Ip(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Ct(o,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let _=u.getComponent(f,m);a.setComponent(f+h,m,_)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var Yr=1.7,Up=.6,_h=.93,In=_h+Up*.78,qa=n=>(In+Up*.9)*n,Lp=n=>(In+1.05)*n;function Gt(n,e){let[t,i]=wp(e),s=n.attributes.uv;for(let r=0;r<s.count;r++)s.setXY(r,t,i);return n}function tr(n,e,t=1,i=0){let s=n.attributes.uv;for(let r=0;r<s.count;r++){let o=Math.min(1,Math.max(0,s.getY(r)*t+i));s.setXY(r,s.getX(r)+e,gh+o*(1-gh))}return n}function Np(n,e){let t=new zt().setFromUnitVectors(new N(0,1,0),e.clone().normalize());return n.applyQuaternion(t)}function Op(n){let t=[[0,0],[.3,.015],[.47,.07],[.55,.17],[.585,.32],[.6,.5],[.595,.66],[.565,.8],[.49,.92],[.32,.98],[0,1]].map(([r,o])=>new le(r,o*Yr)),i=new Fr(t,30);i.rotateX(Math.PI/2),i.translate(0,0,-Yr/2);let s=i.attributes.position;for(let r=0;r<s.count;r++){let o=s.getY(r),a=s.getZ(r),l=o>0?o*.86:o*1.08;o<0&&a>.2&&(l-=(a-.2)*.06),s.setY(r,l)}return i.computeVertexNormals(),i.translate(0,In,0),tr(i,n)}function Eh(){let n=new N(0,In+.16,Yr/2-.14),e=new N(0,In+.5,Yr/2+.36),t=e.clone().sub(n),i=t.length();return{base:n,tip:e,direction:t.normalize(),length:i}}function aT(n){let{base:e,direction:t,length:i}=Eh(),s=new et(.21,.34,i+.2,16,1,!1);return s.translate(0,(i+.2)/2-.1,0),Np(s,t),s.translate(e.x,e.y,e.z),tr(s,n,.35,.6)}function cT(n){let{base:e,direction:t,length:i}=Eh(),s=new et(.33,.345,.15,22,1,!0);Np(s,t);let r=e.clone().addScaledVector(t,i*.5);s.translate(r.x,r.y,r.z),Gt(s,mh(n));let o=new et(.062,.095,.15,4,1,!1);o.rotateY(Math.PI/4),o.translate(0,r.y-.42,r.z+.12),Gt(o,ht.brass);let a=new Ys(.032,.011,6,12);a.translate(0,r.y-.33,r.z+.12),Gt(a,ht.brassDark);let l=new Me(.02,6,5);return l.translate(0,r.y-.51,r.z+.12),Gt(l,ht.brassDark),[s,o,a,l]}function lT(n){let e=new Me(.34,16,12);return e.scale(.95,.85,1.3),e.translate(0,In+.4,.42),tr(e,n)}function uT(n){let e=new Me(.16,12,8);return e.scale(.75,1.5,1.6),e.translate(0,In-.42,.72),tr(e,n)}function hT(){let n=new Me(.27,14,10);n.scale(1.1,.7,1.05),n.translate(0,In-.56,-.42),Gt(n,ht.udder);let e=[-.1,.1].map(t=>{let i=new Xt(.028,.08,4,8);return i.translate(t,In-.76,-.42),Gt(i,ht.udder)});return[n,...e]}var dT={short:{points:[[.2,.32,-.02],[.36,.4,.03],[.47,.52,.16],[.5,.66,.3]],base:.075,tip:.022},long:{points:[[.2,.32,-.02],[.5,.45,.02],[.78,.7,.12],[.9,1.05,.3]],base:.08,tip:.02},huge:{points:[[.2,.3,-.02],[.7,.4,.02],[1.35,.5,.12],[1.85,.72,.36]],base:.09,tip:.022},lyre:{points:[[.2,.32,-.02],[.55,.65,0],[.85,1.25,.08],[.95,1.85,.25]],base:.16,tip:.04}};function fT(n,e){let t=dT[n],i=new Hn(t.points.map(([u,h,f])=>new N(u*e,h,f))),s=16,r=9,o=new li(i,s,t.base,r,!1),a=o.attributes.position;for(let u=0;u<=s;u++){let h=u/s,f=i.getPointAt(h),d=(t.base+(t.tip-t.base)*Math.pow(h,.85))/t.base;for(let m=0;m<=r;m++){let _=u*(r+1)+m;a.setXYZ(_,f.x+(a.getX(_)-f.x)*d,f.y+(a.getY(_)-f.y)*d,f.z+(a.getZ(_)-f.z)*d)}}o.computeVertexNormals(),Gt(o,ht.horn);let l=i.getPointAt(1),c=new Me(t.tip*1.05,8,6);return c.translate(l.x,l.y,l.z),Gt(c,ht.hornTip),[o,c]}function pT(n,e){let t=[],i=n.pattern==="patches"||n.pattern==="roan"||n.pattern==="solid"||n.pattern==="nguni",s=a=>n.pattern==="whiteface"?Gt(a,ht.face):i?tr(a,e+.37,.5,.25):Gt(a,ht.body),r=new Me(.3,22,16);r.scale(1.2,1.05,1.55),r.translate(0,.06,.12),t.push(s(r));let o=new Xt(.19,.24,6,16);o.rotateX(Math.PI/2),o.translate(0,-.08,.5),t.push(Gt(o,ht.muzzle));for(let a of[-1,1]){let l=new Me(.032,8,6);l.scale(1,.8,1),l.translate(a*.085,-.06,.735),t.push(Gt(l,ht.nose));let c=new Me(.078,12,10);c.translate(a*.31,.1,.22),t.push(Gt(c,ht.dark));let u=new Me(.024,8,6);u.translate(a*.35,.135,.265),t.push(Gt(u,ht.white));let h=new Me(.16,12,8);n.ears==="droop"?(h.scale(1.6,.3,.7),h.translate(a*.2,0,0),h.rotateZ(a*-1.1),h.translate(a*.3,.16,-.05)):(h.scale(1.35,.32,.75),h.translate(a*.14,0,0),h.rotateZ(a*.45),h.translate(a*.3,.2,-.05)),t.push(s(h)),n.horns!=="none"&&t.push(...fT(n.horns,a))}if(n.shaggy){let a=new Me(.2,14,10);a.scale(1.5,.55,1.05),a.translate(0,.3,.2),t.push(s(a))}return t}function mT(n,e){let t=n.pattern==="belt"||n.pattern==="backstripe",i=l=>t?Gt(l,ht.body):tr(l,e+.12,.3,.1),s=new et(.115,.095,.47,12);s.translate(0,-.235,0);let r=new Me(.1,10,8);r.translate(0,-.47,0);let o=new et(.09,.075,.38,12);o.translate(0,-.66,.012);let a=new et(.095,.11,.1,12);return a.translate(0,-_h+.05,.012),[i(s),i(r),i(o),Gt(a,ht.hoof)]}function gT(){let n=new Hn([new N(0,0,0),new N(0,-.22,-.1),new N(0,-.5,-.1),new N(0,-.72,-.03)]),e=new li(n,10,.036,7,!1);Gt(e,ht.body);let t=new Me(.078,10,8);return t.scale(1,1.5,1),t.translate(0,-.8,-.02),Gt(t,ht.tuft),[e,t]}function $a(n){let e=Pp(n,!1);for(let t of n)t.dispose();if(!e)throw new Error("could not merge cow parts");return e}function Dp(n){let e=n.breed,i=yt(n.seed)(),s=new Ve({map:Rp(e),roughness:.92,metalness:0}),r=new Ue,o=new Ue;o.scale.setScalar(e.size),r.add(o);let a=[],l=(m,_)=>{let g=new Z(m,s);return g.castShadow=_,g.userData.cowID=n.id,a.push(g),g},c=[Op(i),aT(i),...cT(n.collar)];if(e.shaggy){let m=Op(i+.5);m.scale(1.05,1.05,1.01),m.translate(0,-In*.05,0),c.push(m)}e.hump&&c.push(lT(i),uT(i)),e.dairy&&c.push(...hT()),o.add(l($a(c),!0));let{tip:u}=Eh(),h=new Ue;h.position.copy(u),h.add(l($a(pT(e,i)),!0)),o.add(h);let f=[];for(let[m,_]of[[-.26,.52],[.26,.52],[-.27,-.56],[.27,-.56]]){let g=new Ue;g.position.set(m,_h,_),g.add(l($a(mT(e,i)),!1)),o.add(g),f.push(g)}let d=new Ue;return d.position.set(0,In+.3,-Yr/2-.02),d.add(l($a(gT()),!1)),o.add(d),{group:r,rig:o,head:h,headRest:u.clone(),legs:f,tail:d,meshes:a,materials:[s]}}function xh(n){for(let e of n.meshes)e.geometry.dispose();for(let e of n.materials)e.dispose()}var _T="wolf:",ET=n=>`${_T}${n.id}`;function kp(n){return{id:ET(n),name:"Wolf",kind:"wolf",blurb:n.name,body:"#5d6166",patch:"#a8abae",eyes:"#e8c34a",size:.9,ears:"point",legs:"regular",speed:6}}var Kr="kobi",yh=[{id:Kr,name:"Kobi",kind:"farmer",blurb:"The farmer. Walks the fences. Do not click.",body:"#1c1c1c",eyes:"#1d1917",size:1,ears:"up",legs:"regular",speed:1.6},{id:"moon",name:"Moon",kind:"dog",blurb:"Kobi's queen. Blue coat, blue eyes, does NOT want to go on a walk.",body:"#5b5652",eyes:"#a9bcc8",size:.9,ears:"floppy",legs:"regular",speed:3.4,follows:Kr},{id:"bean",name:"Bean",kind:"dog",blurb:"Best dog in the office. Sits like a person. Famous for the bean lean.",body:"#e6d7bd",patch:"#f7f2ea",eyes:"#4a2e1c",size:.76,ears:"up",legs:"regular",speed:3,follows:Kr},{id:"waffles",name:"Waffles",kind:"dog",blurb:"Mallory's prince. Cocker spaniel, 21 pounds, every photo a renaissance painting.",body:"#e2cba0",patch:"#efe0c2",eyes:"#2b1d14",size:.52,ears:"long",legs:"regular",speed:3.6,fluffy:!0},{id:"felix",name:"Felix",kind:"cat",blurb:"Office cat, north corner. Profoundly masculine.",body:"#141414",eyes:"#7bd389",size:.58,ears:"point",legs:"regular",speed:2.8},{id:"haru",name:"Haru",kind:"cat",blurb:"Office cat, south corner. It's her desk now.",body:"#181818",eyes:"#f0c419",size:.52,ears:"point",legs:"regular",speed:3.2},{id:"casper",name:"Casper",kind:"dog",blurb:"\u{1F43E} \u{1F499}",body:"#fff7ed",patch:"#fffdfa",eyes:"#80cfff",size:.82,ears:"up",legs:"regular",speed:3.5}],Ya={id:"john-pork",name:"John Pork",kind:"pig",blurb:"John Pork is calling. Do not answer.",body:"#f2b7b0",eyes:"#1d1917",size:1,ears:"up",legs:"regular",speed:0};var Ka=["Get back to work.","Those PRs won't review themselves.","I'm not paying you to click on me.","Cows to move. Comments to resolve. Chop chop.","Ship it. Then we'll talk.","You've got three unresolved threads and you're poking a farmer?","Queues are lookin' healthy. Your PR isn't."];var Za=5,Pi=(()=>{let n=Math.min(...fn.map(o=>o.rect.x0))-Za,e=Math.max(...fn.map(o=>o.rect.x1))+Za,t=Math.min(...fn.map(o=>o.rect.z0))-Za,i=Math.max(...fn.map(o=>o.rect.z1))+Za,s=e-n,r=i-t;return{x0:n,x1:e,z0:t,z1:i,width:s,depth:r,length:2*(s+r)}})(),Fn=n=>(n%Pi.length+Pi.length)%Pi.length;function Ja(n,e=0){let{x0:t,x1:i,z0:s,z1:r,width:o,depth:a}=Pi,l=Fn(n);return l<o?{x:t+l,z:r+e,heading:Math.atan2(1,0),side:"front"}:(l-=o,l<a?{x:i+e,z:r-l,heading:Math.atan2(0,-1),side:"right"}:(l-=a,l<o?{x:i-l,z:s-e,heading:Math.atan2(-1,0),side:"back"}:(l-=o,{x:t-e,z:s+l,heading:Math.atan2(0,1),side:"left"})))}function Hp(n){switch(n){case"front":return Math.atan2(0,-1);case"right":return Math.atan2(-1,0);case"back":return Math.atan2(0,1);default:return Math.atan2(1,0)}}var nr=Math.PI*2,zp=4,Gp=.72,_t=(n,e=.9)=>new Ve({color:n,roughness:e,metalness:0}),Fp=(n,e)=>Fn(e-n+Pi.length/2)-Pi.length/2;function os(n,e,t){let i=(e-n+Math.PI)%nr-Math.PI;return i<-Math.PI&&(i+=nr),n+i*Math.min(1,t)}function ui(n){return n.castShadow=!0,n}function xT(n){let e=n.id==="casper",t=new Ue,i=new Ue;i.scale.setScalar(n.size),t.add(i);let s=_t(n.body),r=_t(n.patch??n.body),o=_t("#1d1917",.7),a=n.legs==="short"?.42:Gp,l=a+.34,c=e?new Me(.46,32,36).scale(1,2.05,1):new Xt(.42,n.legs==="short"?1.25:1.05,6,14),u=ui(new Z(c,s));if(u.rotation.x=Math.PI/2,u.position.y=l,n.fluffy&&u.scale.set(1.2,1.2,1),i.add(u),n.fluffy){let y=new Z(new Me(.5,12,10),s);y.scale.set(1.05,.7,1.15),y.position.set(0,l-.28,-.05),i.add(y)}if(n.patch){let y=new Z(new Me(.3,12,10),r);y.scale.set(1,.85,.6),y.position.set(0,l-.14,.62),i.add(y)}let h=new Ue;h.position.set(0,l+.36,.82),i.add(h);let f=ui(new Z(new Me(.38,e?32:16,e?24:12),s));if(e){let y=_t("#ffffff");y.vertexColors=!0;let x=s.color,E=new Oe("#ac9083"),D=new Oe("#67473c"),A=new Oe("#bd7949"),U=[],O=c.attributes.position;for(let P=0;P<O.count;P++){let H=O.getX(P),L=O.getY(P),F=O.getZ(P),q=.08*Math.sin(13*L+6*H)+.06*Math.cos(15*F-8*H),G=L<-.6+q&&F<-.12||Math.hypot(L+.12,F+.26-H*.3)<.17+q,ie=L<-.35+q&&F<.13||L<.32+q&&F<-.17+q;U.push(...(G?D:ie?E:x).toArray())}u.geometry.setAttribute("color",new Ke(U,3)),u.material=y;let T=[],S=f.geometry.attributes.position;for(let P=0;P<S.count;P++){let H=S.getX(P),L=S.getY(P),F=Math.abs(H)<.09||L>.29||L<-.25||S.getZ(P)<-.17,q=L<.03-.5*Math.abs(H)?A:H>0?D:E;T.push(...(F?x:q).toArray())}f.geometry.setAttribute("color",new Ke(T,3)),f.material=y}if(n.fluffy&&f.scale.set(1.15,1.15,1.05),h.add(f),n.fluffy){let y=new Z(new Me(.24,10,8),s);y.scale.set(1.1,.7,1),y.position.set(0,.32,-.02),h.add(y)}let d=e?new Me(.18,12,10).scale(1,.8,1.3):new ct(.34,.26,.36),m=new Z(d,n.patch?r:s);m.position.set(0,-.1,.38),h.add(m);let _=new Z(new Me(.075,8,6),e?_t("#784942"):o);_.position.set(0,-.03,.57),h.add(_);for(let y of[-1,1]){if(e){let D=new Z(new Me(.061,16,10).scale(1,.78,.26),_t(n.eyes,.4));D.position.set(y*.17,.085,.325),D.quaternion.setFromUnitVectors(new N(0,0,1),D.position.clone().normalize());let A=new Z(new Me(.036,12,8).scale(1,1,.24),o);A.position.set(-y*.006,0,.013),D.add(A);let U=new Z(new xn(.01,8),new It({color:"#ffffff"}));U.position.set(-.013,.014,.009),A.add(U),h.add(D);let O=new Z(new jt(.16,.32,4),_t(y>0?"#aa8d7e":"#795d55"));O.position.set(y*.29,.27,0),O.rotation.z=y>0?-.72:2.25,O.rotation.y=Math.PI/4,h.add(O);continue}let x=new Z(new Me(.07,8,6),_t(n.eyes,.4));x.position.set(y*.16,.1,.3),h.add(x);let E=new Z(new Me(.19,10,8),s);n.ears==="long"?(E.scale.set(.75,1.7,.55),E.position.set(y*.4,-.12,-.04),E.rotation.z=y*.18):n.ears==="floppy"?(E.scale.set(.55,1,.35),E.position.set(y*.36,-.02,-.02),E.rotation.z=y*.35):(E.scale.set(.5,.95,.35),E.position.set(y*.26,.4,-.06),E.rotation.z=y*-.45,E.rotation.x=-.35),h.add(E)}let g=[];for(let[y,x]of[[-.2,.4],[.2,.4],[-.2,-.42],[.2,-.42]]){let E=new Ue;E.position.set(y,a,x);let D=new Z(new et(.09,.08,a,8),s);D.position.y=-a/2,E.add(D);let A=new Z(new Me(.1,8,6),n.patch?r:s);A.position.set(0,-a+.04,.04),E.add(A),i.add(E),g.push(E)}let p=new Ue;if(e){p.position.set(0,l+.14,-.88);let y=new Z(new Me(.1,10,8),_t("#aa8d7e"));y.position.set(0,.04,-.07),p.add(y)}else{p.position.set(0,l+.22,-.62);let y=n.fluffy?.3:.6,x=new Z(new et(.04,.06,y,6),s);x.position.set(0,y*.36,-y*.27),x.rotation.x=-.75,p.add(x)}return i.add(p),{group:t,rig:i,head:h,legs:g,arms:[],tail:p,brows:[],top:l+.95}}function yT(n){let e=new Ue,t=new Ue;t.scale.setScalar(n.size),e.add(t);let i=_t(n.body,.85),s=_t("#d98a8a"),r=.55,o=r+.3,a=ui(new Z(new Xt(.34,1.05,6,14),i));a.rotation.x=Math.PI/2,a.position.y=o,t.add(a);let l=new Ue;l.position.set(0,o+.3,.74),t.add(l),l.add(ui(new Z(new Me(.34,16,12),i)));let c=new Z(new Me(.16,10,8),i);c.scale.set(1.2,.7,.8),c.position.set(0,-.1,.26),l.add(c);let u=new Z(new Me(.04,6,5),s);u.position.set(0,-.05,.38),l.add(u);for(let m of[-1,1]){let _=new Z(new Me(.075,10,8),_t(n.eyes,.3));_.position.set(m*.14,.07,.27),l.add(_);let g=new Z(new Me(.03,6,5),_t("#111111",.3));g.scale.set(.5,1.4,1),g.position.set(m*.14,.07,.335),l.add(g);let p=new Z(new jt(.13,.3,4),i);p.position.set(m*.19,.36,-.02),p.rotation.z=m*-.35,p.rotation.y=Math.PI/4,l.add(p)}let h=[];for(let[m,_]of[[-.16,.36],[.16,.36],[-.16,-.38],[.16,-.38]]){let g=new Ue;g.position.set(m,r,_);let p=new Z(new et(.07,.06,r,8),i);p.position.y=-r/2,g.add(p),t.add(g),h.push(g)}let f=new Ue;f.position.set(0,o+.12,-.55);let d=new Hn([new N(0,0,0),new N(0,.3,-.35),new N(0,.75,-.45),new N(0,1,-.25)]);return f.add(new Z(new li(d,10,.045,6,!1),i)),t.add(f),{group:e,rig:t,head:l,legs:h,arms:[],tail:f,brows:[],top:o+.9}}function ST(n){let e=new Ue,t=new Ue;t.scale.setScalar(n.size),e.add(t);let i=_t(n.body,.95),s=_t(n.patch??n.body,.95),r=_t("#141414",.6),o=.82,a=o+.36,l=ui(new Z(new Xt(.38,1.35,6,14),i));l.rotation.x=Math.PI/2,l.position.y=a,t.add(l);let c=new Z(new Xt(.26,1,4,10),s);c.rotation.x=Math.PI/2,c.position.set(0,a-.2,.05),t.add(c);let u=new Z(new Me(.44,12,10),i);u.scale.set(1.05,.95,.8),u.position.set(0,a+.08,.62),t.add(u);let h=new Ue;h.position.set(0,a+.34,1),t.add(h),h.add(ui(new Z(new Me(.33,16,12),i)));let f=new Z(new ct(.24,.2,.5),i);f.position.set(0,-.08,.42),h.add(f);let d=new Z(new ct(.2,.1,.42),s);d.position.set(0,-.17,.38),h.add(d);let m=new Z(new Me(.06,8,6),r);m.position.set(0,-.02,.68),h.add(m);for(let x of[-1,1]){let E=new Z(new Me(.06,8,6),_t(n.eyes,.3));E.position.set(x*.15,.1,.25),h.add(E);let D=new Z(new Me(.028,6,5),r);D.position.set(x*.15,.1,.305),h.add(D);let A=new Z(new jt(.12,.34,5),i);A.position.set(x*.18,.36,-.06),A.rotation.z=x*-.3,h.add(A)}let _=[];for(let[x,E]of[[-.2,.5],[.2,.5],[-.2,-.52],[.2,-.52]]){let D=new Ue;D.position.set(x,o,E);let A=new Z(new et(.085,.07,o,8),i);A.position.y=-o/2,D.add(A);let U=new Z(new Me(.09,8,6),r);U.position.set(0,-o+.04,.04),D.add(U),t.add(D),_.push(D)}let g=new Ue;g.position.set(0,a+.12,-.75);let p=new Z(new Xt(.1,.55,4,8),i);p.position.set(0,-.28,-.22),p.rotation.x=.7,g.add(p);let y=new Z(new Me(.09,8,6),s);return y.position.set(0,-.55,-.42),g.add(y),t.add(g),{group:e,rig:t,head:h,legs:_,arms:[],tail:g,brows:[],top:a+.95}}function TT(n){let e=new Ue,t=new Ue;e.add(t);let i=_t(n.body),s=_t("#6b4a2d"),r=_t("#111111",.6),o=_t("#e8b892"),a=_t("#d9b660",1),l=_t("#1d1917",.7),c=_t("#8a6238",1),u=_t("#9aa0a6",.4),h=[];for(let S of[-1,1]){let P=new Ue;P.position.set(S*.17,1.02,0);let H=ui(new Z(new et(.14,.12,1,10),s));H.position.y=-.5,P.add(H);let L=new Z(new ct(.26,.16,.44),r);L.position.set(0,-.96,.08),P.add(L),t.add(P),h.push(P)}let f=ui(new Z(new Xt(.36,.55,6,14),i));f.position.y=1.55,t.add(f);let d=new Z(new Me(.3,12,10),i);d.scale.set(1.1,.6,.8),d.position.set(0,1.98,-.16),t.add(d);let m=[];for(let S of[-1,1]){let P=new Ue;P.position.set(S*.46,1.86,0);let H=new Z(new Xt(.11,.62,4,10),i);H.position.y=-.42,P.add(H);let L=new Z(new Me(.11,8,6),o);if(L.position.y=-.86,P.add(L),S>0){let F=new Ue;F.position.set(.05,-.86,.05);let q=new Z(new et(.03,.03,2.1,6),c);q.position.y=.35,F.add(q);for(let ie of[-.11,0,.11]){let K=new Z(new et(.014,.008,.36,5),u);K.position.set(ie,1.58,0),F.add(K)}let G=new Z(new ct(.28,.04,.04),u);G.position.y=1.4,F.add(G),P.add(F)}t.add(P),m.push(P)}let _=new Ue;_.position.set(0,2.28,0),t.add(_),_.add(ui(new Z(new Me(.31,16,12),o)));let g=[];for(let S of[-1,1]){let P=new Z(new Me(.045,8,6),l);P.position.set(S*.11,.04,.28),_.add(P);let H=new Z(new ct(.13,.03,.03),l);H.position.set(S*.11,.14,.28),_.add(H),g.push(H)}let p=new Z(new ct(.14,.025,.03),l);p.position.set(0,-.12,.29),_.add(p);let y=new Z(new Ys(.075,.014,6,12,Math.PI),l);y.position.set(0,-.17,.29),y.visible=!1,_.add(y);let x=_t("#161616",.8),E=new Z(new Me(.33,16,12,0,nr,0,Math.PI/2),x);E.position.y=.06,_.add(E);let D=new Z(new et(.335,.335,.06,16),x);D.position.y=.06,_.add(D);let A=new Z(new ct(.34,.03,.3),x);A.position.set(0,.05,.4),A.rotation.x=.12,_.add(A);let U=new Z(new ct(.14,.1,.02),_t("#d9d4c7",.7));U.position.set(0,.2,.31),_.add(U);let O=new Z(new Me(.12,10,8),l);O.scale.set(1.1,.7,.6),O.position.set(0,-.22,.24),_.add(O);let T=new Z(new Me(.29,14,10,0,nr,Math.PI*.62,Math.PI*.2),_t("#3a2f28",.9));return T.position.y=.04,T.scale.set(1.03,1.03,1.03),_.add(T),{group:e,rig:t,head:_,legs:h,arms:m,brows:g,smile:p,frown:y,top:2.85}}function Bp(n,e){let t=zp-e,i=Math.max(0,Math.min(1,t/.85,e/.85)),s=i*i*(3-2*i),r=Math.sin(t*10)*s*s,o=Math.PI*s+.5*r,a=n.rig.scale.x,l=Gp+.34,c=l*Math.cos(o),u=Math.max(.49,c+.2*Math.abs(Math.sin(o)));n.rig.rotation.z=o,n.rig.position.x=a*(l*Math.sin(o)+.12*r),n.rig.position.y=a*(u-c),n.head.position.y=l+.36-.44*s,n.head.rotation.x=.55*s,n.head.rotation.y=-.35*r;for(let[h,f]of n.legs.entries())f.rotation.x=s*(.35+.5*Math.sin(t*14+h*Math.PI))}function Vp(n){let e=new Ue;n.add(e);let t=new Map,i=-1;function s(c,u){let h=yt(Cn(c.id)),f=c.kind==="dog"?xT(c):c.kind==="cat"?yT(c):c.kind==="wolf"?ST(c):TT(c);f.rig.traverse(_=>{_.userData.critterID=c.id}),e.add(f.group);let d=c.kind==="wolf",m={spec:c,parts:f,s:Fn(Pi.length/yh.length*u+h()*8),dir:h()<.5?1:-1,offset:(d?1.8:.6)+h()*(d?1.6:1.4),offsetTarget:0,speed:c.speed,cruise:c.speed,mode:"go",timer:2+h()*6,phase:h()*nr,gait:h()*nr,heading:0,hop:0,grump:0,gap:0,whim:0,chaseUntil:0,x:0,z:0,rand:h};return m.offsetTarget=m.offset,c.kind==="farmer"&&(m.dir=1),t.set(c.id,m),a(m,0),m.heading=Ja(m.s).heading+(m.dir>0?0:Math.PI),f.group.position.set(m.x,0,m.z),f.group.rotation.y=m.heading,m}function r(c){let u=t.get(c);u&&(e.remove(u.parts.group),u.parts.group.traverse(h=>{let f=h;f.geometry&&f.geometry.dispose();let d=f.material;if(d)for(let m of Array.isArray(d)?d:[d])m.dispose()}),t.delete(c))}yh.forEach((c,u)=>s(c,u));let o=0;for(let c of t.values()){if(!c.spec.follows)continue;let u=t.get(c.spec.follows);u&&(c.gap=2.6+o*2.2,o++,c.s=Fn(u.s-u.dir*c.gap),c.dir=u.dir,c.offset=u.offset+.8+o*.5,c.offsetTarget=c.offset)}function a(c,u){let h=Ja(c.s,c.offset);return c.x=h.x,c.z=h.z,c.dir>0?h.heading:h.heading+Math.PI}function l(c,u,h,f){let{parts:d,spec:m}=c;if(c.timer-=u,c.hop=Math.max(0,c.hop-u*2.2),c.rand()<u*.3&&(c.offsetTarget=m.kind==="wolf"?1.6+c.rand()*2:.5+c.rand()*(m.kind==="farmer"?1:2.2)),c.mode!=="roll"&&(c.offset+=(c.offsetTarget-c.offset)*Math.min(1,u*.8)),c.mode==="flee"){c.speed=m.speed*2.6,c.s=Fn(c.s+c.dir*c.speed*u),c.offsetTarget=3.5;let y=a(c,u);c.heading=os(c.heading,y,u*6),c.gait+=u*16;let x=Math.sin(c.gait)*.8;d.legs[0].rotation.x=x,d.legs[3].rotation.x=x,d.legs[1].rotation.x=-x,d.legs[2].rotation.x=-x,d.rig.position.y=Math.abs(Math.sin(c.gait))*.14,d.tail&&(d.tail.rotation.x=.9);let E=Math.max(0,Math.min(1,c.timer/1.2));d.rig.scale.setScalar(m.size*(.4+.6*E)),d.group.position.set(c.x,0,c.z),d.group.rotation.y=c.heading,c.timer<=0&&r(m.id);return}let _=c.chasing?t.get(c.chasing):void 0;if(c.chasing&&(!_||h>c.chaseUntil)&&(c.chasing=void 0,c.mode="go",c.timer=1),_&&c.chasing){c.mode="chase";let y=Fp(c.s,_.s);c.speed=m.speed*2.6,c.dir=y>=0?1:-1,c.s=Fn(c.s+c.dir*Math.min(Math.abs(y)-1.5>0?c.speed*u:0,Math.abs(y))),c.offset+=(_.offset-c.offset)*Math.min(1,u*2);let x=a(c,u);c.heading=os(c.heading,x,u*6),c.gait+=u*14;let E=Math.sin(c.gait)*.75;d.legs[0].rotation.x=E,d.legs[3].rotation.x=E,d.legs[1].rotation.x=-E,d.legs[2].rotation.x=-E,d.rig.position.y=Math.abs(Math.sin(c.gait))*.12,d.head.rotation.x=Math.sin(h*12)*.12,d.tail&&(d.tail.rotation.y=Math.sin(h*22)*.5),d.group.position.set(c.x,0,c.z),d.group.rotation.y=c.heading;return}let g=m.follows?t.get(m.follows):void 0;if(g&&c.mode!=="grumpy"){c.timer<=0&&(c.whim=c.rand()<.3?-(2+c.rand()*4):(c.rand()-.5)*2,c.timer=2+c.rand()*5);let y=Fn(g.s-g.dir*(c.gap+c.whim)),x=Fp(c.s,y),E=Math.abs(x),D=g.mode!=="go";if(E>(D?.6:.35)){c.mode="go";let A=Math.min(m.speed*2.4,.9+E*1.4);c.speed+=(A-c.speed)*Math.min(1,u*3);let U=Math.sign(x)*Math.min(E,c.speed*u);c.s=Fn(c.s+U),c.dir=x>=0?1:-1;let O=a(c,u);c.heading=os(c.heading,O,u*5),c.gait+=u*(4+c.speed*2.2);let T=Math.sin(c.gait)*.6;d.legs[0].rotation.x=T,d.legs[3].rotation.x=T,d.legs[1].rotation.x=-T,d.legs[2].rotation.x=-T,d.rig.position.y=Math.abs(Math.sin(c.gait))*(.05+c.speed*.02),d.head.rotation.x=Math.sin(c.gait)*.08,d.head.rotation.y=Math.sin(h*1.3+c.phase)*.2}else{c.mode="rest",c.speed=0,a(c,u);let A=Math.atan2(g.x-c.x,g.z-c.z);c.heading=os(c.heading,A,u*3);for(let U of d.legs)U.rotation.x*=1-Math.min(1,u*6);d.rig.position.y+=(0-d.rig.position.y)*Math.min(1,u*6),d.rig.rotation.z=m.id==="bean"?Math.sin(h*.6+c.phase)*.12:0,d.head.rotation.x+=(-.1-d.head.rotation.x)*Math.min(1,u*3),d.head.rotation.y=Math.sin(h*.9+c.phase)*.4}}else if(c.mode==="go"){c.speed+=(c.cruise-c.speed)*Math.min(1,u*1.5),c.s=Fn(c.s+c.dir*c.speed*u);let y=a(c,u);c.heading=os(c.heading,y,u*4),c.gait+=u*(m.kind==="farmer"?5.5:4+c.speed*2.2);let x=Math.sin(c.gait)*(m.kind==="farmer"?.45:.6);if(m.kind==="farmer")d.legs[0].rotation.x=x,d.legs[1].rotation.x=-x,d.arms[0].rotation.x=-x*.6,d.arms[1].rotation.x=x*.25,d.rig.position.y=Math.abs(Math.sin(c.gait))*.03,d.head.rotation.y=Math.sin(h*.8+c.phase)*.25;else{d.legs[0].rotation.x=x,d.legs[3].rotation.x=x,d.legs[1].rotation.x=-x,d.legs[2].rotation.x=-x;let E=m.kind==="dog"?.06+c.speed*.02:.03;d.rig.position.y=Math.abs(Math.sin(c.gait))*E,d.head.rotation.x=Math.sin(c.gait)*.08,d.head.rotation.y=Math.sin(h*1.3+c.phase)*.2}if(c.timer<=0){let E=c.rand();m.kind==="farmer"?(c.mode="inspect",c.timer=3+c.rand()*4):m.id==="casper"&&E<.16&&c.hop===0?(c.mode="roll",c.timer=zp):E<.35?(c.mode="rest",c.timer=1.5+c.rand()*4):E<.6?(c.cruise=m.speed*(1.8+c.rand()),c.timer=1.5+c.rand()*2):E<.75?(c.dir=c.dir>0?-1:1,c.cruise=m.speed,c.timer=2+c.rand()*5):(c.cruise=m.speed*(.6+c.rand()*.6),c.timer=3+c.rand()*6)}}else{c.speed=0;for(let y of d.legs)y.rotation.x*=1-Math.min(1,u*6);for(let y of d.arms)y.rotation.x*=1-Math.min(1,u*6);if(d.rig.position.y+=(0-d.rig.position.y)*Math.min(1,u*6),c.mode==="roll")Bp(d,c.timer);else if(c.mode==="inspect"){let y=Ja(c.s).side;c.heading=os(c.heading,Hp(y),u*3),d.head.rotation.y=Math.sin(h*.9+c.phase)*.5}else if(c.mode==="grumpy"){let y=Math.atan2(f.position.x-c.x,f.position.z-c.z);c.heading=os(c.heading,y,u*5),d.head.rotation.y=0,d.head.rotation.x=-.08}else m.kind==="wolf"?(d.head.rotation.x+=(-.85-d.head.rotation.x)*Math.min(1,u*4),d.head.rotation.y=0):(d.head.rotation.x+=(m.kind==="cat"?.15:-.1-d.head.rotation.x)*Math.min(1,u*3),d.head.rotation.y=Math.sin(h*.7+c.phase)*.5);c.timer<=0&&(c.mode="go",c.cruise=m.speed,c.timer=(m.kind==="farmer"?8:3)+c.rand()*8,d.head.rotation.x=0)}if(c.grump=c.mode==="grumpy"?Math.min(1,c.grump+u*6):Math.max(0,c.grump-u*3),d.brows.length&&(d.brows[0].rotation.z=-.55*c.grump,d.brows[1].rotation.z=.55*c.grump,d.brows[0].position.y=.14-.05*c.grump,d.brows[1].position.y=.14-.05*c.grump,d.smile&&(d.smile.visible=c.grump<.5),d.frown&&(d.frown.visible=c.grump>=.5),c.mode==="grumpy"?(d.arms[0].rotation.x=-1.3*c.grump,d.arms[1].rotation.x=-1.3*c.grump,d.arms[0].rotation.z=.9*c.grump,d.arms[1].rotation.z=-.9*c.grump):(d.arms[0].rotation.z*=1-Math.min(1,u*6),d.arms[1].rotation.z*=1-Math.min(1,u*6))),d.tail){let y=m.kind==="dog"?Math.sin(h*(c.mode==="go"?16:9)+c.phase)*.55:Math.sin(h*1.8+c.phase)*.35;d.tail.rotation.y=y,m.kind==="cat"&&(d.tail.rotation.x=Math.sin(h*1.1+c.phase)*.15)}let p=Math.sin(Math.min(1,c.hop)*Math.PI)*(m.kind==="farmer"?0:.9);d.group.position.set(c.x,p,c.z),d.group.rotation.y=c.heading}return{root:e,tick(c,u,h){for(let f of t.values())l(f,c,u,h)},setWolves(c){let u=new Map(c.map(d=>[d.id,d])),h=["bean","moon"].map(d=>t.get(d)).filter(d=>!!d&&!d.chasing);for(let[d,m]of t){if(m.spec.kind!=="wolf"||u.has(d)||m.mode==="flee")continue;m.mode="flee",m.timer=5;let _=h.shift();_&&(_.chasing=d,_.chaseUntil=Number.POSITIVE_INFINITY,_.hop=1)}let f=0;for(let d of c)t.has(d.id)||s(d,f),f++},poke(c){let u=t.get(c);if(u){if(u.spec.id===Kr){u.mode="grumpy",u.timer=4.5;let h=Math.floor(u.rand()*Ka.length);return h===i&&(h=(h+1)%Ka.length),i=h,Ka[h]}u.mode==="roll"&&Bp(u.parts,0),u.hop=1,u.mode!=="go"&&(u.mode="go",u.timer=3+u.rand()*4),u.cruise=u.spec.speed*2}},position(c){let u=t.get(c);if(u)return{x:u.x,y:u.parts.top*u.spec.size+u.parts.group.position.y,z:u.z}},dispose(){n.remove(e),e.traverse(c=>{let u=c;u.geometry&&u.geometry.dispose();let h=u.material;if(h)for(let f of Array.isArray(h)?h:[h])f.dispose()})}}}var Sh=3.6,Wp=25,vT=(n,e)=>new It({color:n,transparent:!0,opacity:e,depthWrite:!1,blending:ei});function Xp(n,e,t){let i=new Ue,s=[],r=[["#ff2d12",.55,1],["#ff8a1f",.8,.72],["#ffe066",.95,.42]];for(let a=0;a<9;a++){let l=(t()-.5)*.9*n,c=(t()-.5)*1.6*n,u=e*(.7+t()*.5);for(let[h,f,d]of r){let m=new Z(new jt(.22*n*d,.95*n*d,7),vT(h,f));m.position.set(l,u,c),i.add(m),s.push({mesh:m,phase:t()*Math.PI*2,base:u})}}let o=new Ve({color:"#5a5652",transparent:!0,opacity:.55,roughness:1,depthWrite:!1});return{group:i,tongues:s,puffs:[],smokeMaterial:o,lastPuff:-1}}function $p(n,e,t,i,s,r,o){n.group.visible=i>.02;for(let a of n.tongues){let l=.75+.35*Math.sin(e*13+a.phase)+.2*Math.sin(e*29+a.phase*1.7);a.mesh.scale.set(i*(.8+.2*l),i*l,i*(.8+.2*l)),a.mesh.position.y=a.base+Math.sin(e*9+a.phase)*.06*r,a.mesh.rotation.z=Math.sin(e*7+a.phase)*.18,a.mesh.rotation.x=Math.cos(e*6+a.phase)*.14}if(s&&e-n.lastPuff>.28){n.lastPuff=e;let a=new Z(new Me(.22*r,8,6),n.smokeMaterial);a.position.set((o()-.5)*.6*r,r*1.3,(o()-.5)*.8*r),n.group.add(a),n.puffs.push({mesh:a,born:e,drift:(o()-.5)*.6})}for(let a of[...n.puffs]){let l=e-a.born;if(l>2.6){n.group.remove(a.mesh),a.mesh.geometry.dispose(),n.puffs.splice(n.puffs.indexOf(a),1);continue}a.mesh.position.y+=t*(1.1+l*.4)*r,a.mesh.position.x+=t*a.drift;let c=1+l*1.1;a.mesh.scale.setScalar(c)}n.smokeMaterial.opacity=.5}function qp(n){for(let e of n.tongues)e.mesh.geometry.dispose(),e.mesh.material.dispose();for(let e of n.puffs)e.mesh.geometry.dispose();n.smokeMaterial.dispose()}function Yp(n,e,t,i){let s=new Z(new xn(1.1*t,20),new It({color:"#1a1410",transparent:!0,opacity:.55,depthWrite:!1}));return s.rotation.x=-Math.PI/2,s.position.set(n,.025,e),{mesh:s,born:i}}function Kp(n,e){let t=e-n.born,i=n.mesh.material;return i.opacity=.55*Math.max(0,1-t/Wp),t<Wp}function Zp(){let n=new Ve({color:"#f2c9a8",roughness:.85}),e=new Ue,t=new Z(new Xt(.95,1.2,6,14),n);t.rotation.x=Math.PI/2,t.scale.set(1.1,.42,1),t.castShadow=!0,e.add(t);let i=new Z(new et(1.15,1.05,3.2,16),new Ve({color:"#f7f5ef",roughness:.9}));i.position.set(0,1.8,-.6),e.add(i);let s=new Z(new et(1.25,1.25,.5,16),new Ve({color:"#3b5bdb",roughness:.8}));s.position.set(0,.45,-.6),e.add(s);let r=[];for(let l=0;l<4;l++){let c=new Ue;c.position.set(-.78+l*.52,-.05,1.1);let u=new Z(new Xt(.24,1.2,4,10),n);u.rotation.x=Math.PI/2,u.position.z=.7,u.castShadow=!0,c.add(u),e.add(c),r.push(c)}let o=new Ue;o.position.set(1.15,-.05,.1);let a=new Z(new Xt(.27,1,4,10),n);return a.rotation.z=-Math.PI/2,a.position.x=.6,a.castShadow=!0,o.add(a),e.add(o),e.scale.setScalar(2.1),e.visible=!1,{group:e,fingers:r,thumb:o}}function ir(n,e){for(let t of n.fingers)t.rotation.x=.25+e*1.05;n.thumb.rotation.z=-.1-e*.9}var ja=7;function Jp(){let n=new Ue,e=new Ve({color:"#c9ced6",roughness:.35,metalness:.85}),t=new Ve({color:"#5a6070",roughness:.5,metalness:.7}),i=new Z(new Me(3.2,28,10),e);i.scale.set(1,.22,1),i.castShadow=!0,n.add(i);let s=new Z(new et(1.6,1.1,.5,20),t);s.position.y=-.5,n.add(s);let r=new Z(new Me(1.35,20,12,0,Math.PI*2,0,Math.PI/2),new Ks({color:"#8fd8ff",roughness:.05,metalness:0,transmission:.6,transparent:!0,opacity:.85,thickness:.5}));r.position.y=.55,n.add(r);let o=new Z(new Me(.42,12,10),new Ve({color:"#7fd66b",roughness:.8}));o.scale.set(.8,1.1,.8),o.position.y=.85,n.add(o);for(let u of[-1,1]){let h=new Z(new Me(.11,8,6),new It({color:"#111111"}));h.scale.set(.7,1.4,.6),h.position.set(u*.16,1.02,.34),n.add(h)}let a=[];for(let u=0;u<12;u++){let h=u/12*Math.PI*2,f=new Z(new Me(.16,8,6),new It({color:"#ffd166"}));f.position.set(Math.cos(h)*2.55,-.18,Math.sin(h)*2.55),n.add(f),a.push(f)}let l=new It({color:"#9ef7c8",transparent:!0,opacity:0,depthWrite:!1,side:Wt,blending:ei}),c=new Z(new jt(2.4,1,24,1,!0),l);return c.geometry.translate(0,-.5,0),c.position.y=-.7,n.add(c),n.visible=!1,{group:n,beam:c,beamMaterial:l,lights:a,disc:i,hover:ja}}function jp(n,e,t,i){n.group.rotation.y=e*.6,n.lights.forEach((s,r)=>{let o=(Math.sin(e*6-r*.55)+1)/2;s.material.color.setHSL(.13,1,.45+o*.35)}),n.beam.scale.set(1,Math.max(.01,t),1),n.beamMaterial.opacity=.32*i*(.85+.15*Math.sin(e*9)),n.beam.visible=i>.01,n.beam.rotation.y=-n.group.rotation.y}var sr={name:"San Francisco",lat:37.7749,lon:-122.4194,timeZone:"America/Los_Angeles"},pn=Math.PI/180;function im(n,e=sr.lat,t=sr.lon){let i=n.getTime(),r=(i/864e5+24405875e-1-2451545)/36525,o=(280.46646+r*(36000.76983+r*3032e-7))%360,l=(357.52911+r*(35999.05029-1537e-7*r))*pn,c=Math.sin(l)*(1.914602-r*(.004817+14e-6*r))+Math.sin(2*l)*(.019993-101e-6*r)+Math.sin(3*l)*289e-6,u=o+c,h=125.04-1934.136*r,f=u-.00569-.00478*Math.sin(h*pn),m=23+(26+(21.448-r*(46.815+r*(59e-5-r*.001813)))/60)/60+.00256*Math.cos(h*pn),_=Math.asin(Math.sin(m*pn)*Math.sin(f*pn)),g=Math.tan(m/2*pn)**2,p=.016708634-r*(42037e-9+1267e-10*r),y=4*(180/Math.PI)*(g*Math.sin(2*o*pn)-2*p*Math.sin(l)+4*p*g*Math.sin(l)*Math.cos(2*o*pn)-.5*g*g*Math.sin(4*o*pn)-1.25*p*p*Math.sin(2*l)),D=((i%864e5/6e4+y+4*t)%1440+1440)%1440/4-180;D<-180&&(D+=360);let A=e*pn,U=D*pn,O=Math.sin(A)*Math.sin(_)+Math.cos(A)*Math.cos(_)*Math.cos(U),T=Math.acos(Math.max(-1,Math.min(1,O))),S,P=Math.cos(A)*Math.sin(T);if(Math.abs(P)<1e-9)S=180;else{let H=(Math.sin(A)*Math.cos(T)-Math.sin(_))/P;S=Math.acos(Math.max(-1,Math.min(1,H)))/pn,S=D>0?(S+180)%360:(540-S)%360}return{altitude:90-T/pn,azimuth:S}}function sm(n,e=Date.now()){let t=n?.current;if(!t||typeof t!="object")return null;let i=c=>typeof t[c]=="number"?t[c]:null,s=i("weather_code")??0,r=i("rain")??0,o=i("snowfall")??0,a=i("precipitation")??0,l=o>0||s>=71&&s<=77||s===85||s===86;return{cloudCover:Math.max(0,Math.min(1,(i("cloud_cover")??0)/100)),precipitation:l?"snow":r>0||a>0||s>=51&&s<=67||s>=80&&s<=82||s>=95?"rain":"none",intensity:Math.max(0,a,r,o*10),fog:s===45||s===48,thunder:s>=95,temperatureF:i("temperature_2m"),windKph:i("wind_speed_10m")??0,code:s,fetchedAt:e}}var Zr=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t],Oi=([n,e,t])=>`#${[n,e,t].map(i=>Math.round(Math.max(0,Math.min(255,i))).toString(16).padStart(2,"0")).join("")}`,Qp=[11,18,42],em=[58,63,122],tm=[243,168,106],MT=[169,216,245],nm=[24,30,58],Th=[255,196,136],bT=[191,224,245];function rm(n){let e=i=>Math.max(0,Math.min(1,i));if(n<=-12)return{sky:Oi(Qp),horizon:Oi(nm),sunColor:"#9fb4ff",sunIntensity:.12,ambient:.12,stars:1};if(n<=0){let i=e((n+12)/12);return{sky:Oi(Zr(Qp,em,i)),horizon:Oi(Zr(nm,Th,i*.8)),sunColor:"#ff9a5c",sunIntensity:.12+.5*i,ambient:.12+.18*i,stars:1-i}}if(n<=10){let i=e(n/10);return{sky:Oi(Zr(em,tm,i)),horizon:Oi(Th),sunColor:"#ffb070",sunIntensity:.6+1*i,ambient:.3+.25*i,stars:0}}let t=e((n-10)/30);return{sky:Oi(Zr(tm,MT,t)),horizon:Oi(Zr(Th,bT,t)),sunColor:t<1?"#ffe0b8":"#fff4dc",sunIntensity:1.6+.6*t,ambient:.55+.4*t,stars:0}}var AT=210;function om(n,e,t=AT){let i=n*Math.PI/180,s=e*Math.PI/180;return new N(Math.sin(s)*Math.cos(i)*t,Math.sin(i)*t,-Math.cos(s)*Math.cos(i)*t)}function wT(n){let t=new Float32Array(7800),i=new Float32Array(2600),s=yt(131);for(let l=0;l<2600;l++)t.set([(s()-.5)*140,s()*40,(s()-.5)*100+4],l*3),i[l]=.7+s()*.6;let r=new xt;r.setAttribute("position",new Ct(t,3));let o=new ai({color:"#cfe3ff",size:.35,sizeAttenuation:!0,transparent:!0,opacity:0,depthWrite:!1}),a=new Ci(r,o);return a.frustumCulled=!1,a.visible=!1,n.add(a),{points:a,velocities:i,material:o,kind:"none"}}function am(n){let{scene:e,sun:t,moon:i,light:s,hemisphere:r,ambient:o,stars:a,clouds:l,cloudMaterial:c}=n,u=wT(e),h=e.fog,f=e.background,d={altitude:45,azimuth:180,weather:null},m=1,_=0,g=0,p=()=>{let y=rm(d.altitude),x=d.weather,E=x?.cloudCover??.15,D=x?Math.max(E*.55,x.precipitation!=="none"?.6:0,x.fog?.5:0):0,A=new Oe(y.sky),U=new Oe(y.horizon),O=new Oe(d.altitude>0?"#8b949c":"#151a26");A.lerp(O,D),U.lerp(O,D*.8),f.copy(A),h.color.copy(U),h.near=x?.fog?30:130,h.far=x?.fog?120:280;let T=om(d.altitude,d.azimuth);t.position.copy(T),t.visible=d.altitude>-3,t.material.color.set(d.altitude<8?"#ffb86b":"#fff1a8");let S=om(Math.max(15,-d.altitude),(d.azimuth+180)%360);i.position.copy(S),i.visible=d.altitude<2;let P=d.altitude>-2?T:S;s.position.copy(P.clone().normalize().multiplyScalar(90)),s.position.y=Math.max(s.position.y,12),s.color.set(y.sunColor),s.intensity=y.sunIntensity*(1-D*.7),r.intensity=y.ambient*(1-D*.3),r.color.copy(A).lerp(new Oe("#ffffff"),.3),o.intensity=.12+y.ambient*.18,a.material.opacity=y.stars*(1-E);let H=Math.round(2+E*(l.length-2));l.forEach((q,G)=>{q.visible=G<H});let L=new Oe(d.altitude>0?"#ffffff":"#3a3f52").lerp(new Oe(d.altitude>0?"#8e959e":"#22262f"),D);c.color.copy(L),c.emissive.copy(L),c.emissiveIntensity=d.altitude>0?.3*(1-D):.05;let F=x?.precipitation??"none";g=F==="none"?0:Math.min(1,.35+(x?.intensity??0)*.5),u.kind=F,u.material.color.set(F==="snow"?"#ffffff":"#cfe3ff"),u.material.size=F==="snow"?.55:.35,m=.5+(x?.windKph??0)/20};return{set(y){d=y,p()},tick(y,x){if(_+=(g-_)*Math.min(1,x*.8),u.points.visible=_>.01,u.material.opacity=.75*_,!u.points.visible)return;let E=u.points.geometry.attributes.position,D=u.kind==="snow"?4:42,A=u.kind==="snow"?1.6:.4;for(let U=0;U<E.count;U++){let O=E.getY(U)-D*u.velocities[U]*x,T=E.getX(U)+Math.sin(y*1.3+U)*A*x+m*x*(u.kind==="snow"?.6:2);O<0&&(O=38+Math.random()*4,T=(Math.random()-.5)*140),T>72&&(T=-72),E.setXY(U,T,O)}E.needsUpdate=!0},dispose(){u.points.geometry.dispose(),u.material.dispose()}}}function cm(n){let e=new Ue,t=yt(415),i=new Z(new ri(700,90),new Ve({color:"#3b7fb5",roughness:.25,metalness:.1}));i.rotation.x=-Math.PI/2,i.position.set(0,.05,-200),e.add(i);let s=new Ve({color:"#6b8a5c",roughness:1});for(let[O,T,S,P]of[[-260,-290,220,40],[-60,-300,260,34],[170,-295,240,44],[-200,-250,80,22]]){let H=new Z(new Me(1,20,12),s);H.scale.set(S/2,P,S/3),H.position.set(O,-2,T),e.add(H)}let r=new Ve({color:"#8fa6bb",roughness:.4,metalness:.5}),o=new Ve({color:"#c9c4b8",roughness:.9}),a=new Ve({color:"#e8e4dc",roughness:.9}),l=new Ue;for(let O=0;O<34;O++){let T=5+t()*9,S=10+t()*30,P=new Z(new ct(T,S,T),t()<.5?r:o);P.position.set((t()-.5)*150,S/2,(t()-.5)*40),l.add(P)}let c=new Z(new et(4.6,6,78,18),r);c.position.set(12,39,-6),l.add(c);let u=new Z(new et(3.6,4.6,6,18),new Ve({color:"#dfe8f0",roughness:.3,emissive:"#9fc7ff",emissiveIntensity:.25}));u.position.set(12,81,-6),l.add(u);let h=new Z(new jt(7,62,4),a);h.rotation.y=Math.PI/4,h.position.set(-22,31,4),l.add(h);let f=new Z(new et(.4,.9,12,6),a);f.position.set(-22,66,4),l.add(f);let d=new Z(new Me(16,16,10),s);d.scale.set(1.6,.55,1.2),d.position.set(-62,0,8),l.add(d);let m=new Z(new et(2.2,2.6,22,14),a);m.position.set(-62,19,8),l.add(m),l.position.set(70,0,-262),e.add(l);let _=new Z(new Me(40,18,12),s);_.scale.set(1.5,.45,1),_.position.set(-30,-4,-270),e.add(_);let g=new Ve({color:"#d9d4cb",roughness:.6});for(let O of[-5,0,5]){let T=new Z(new et(.5,1,50,6),g);T.position.set(-30+O,39,-270),e.add(T)}for(let O of[40,52,62]){let T=new Z(new ct(14,.8,.8),g);T.position.set(-30,O,-270),e.add(T)}let p=new Ve({color:"#c0472b",roughness:.7}),y=new Ue,x=150,E=16,D=62,A=new Z(new ct(x+60,1.6,8),p);A.position.y=E,y.add(A);for(let O of[-x/2,x/2]){for(let T of[-3,3]){let S=new Z(new ct(3,D,2.4),p);S.position.set(O,D/2,T),y.add(S)}for(let T of[E+14,E+30,D-4]){let S=new Z(new ct(3.4,2.6,8.4),p);S.position.set(O,T,0),y.add(S)}}let U=(O,T,S,P,H)=>{let L=[];for(let F=0;F<=24;F++){let q=F/24,G=O+(T-O)*q,ie=S+(P-S)*q-Math.sin(q*Math.PI)*H;L.push(new N(G,ie,0))}return L};for(let O of[-3.6,3.6])for(let[T,S,P,H,L]of[[-x/2,x/2,D,D,D-E-4],[-x/2-30,-x/2,E+2,D,0],[x/2,x/2+30,D,E+2,0]]){let F=new Z(new li(new Hn(U(T,S,P,H,L)),32,.45,5,!1),p);F.position.z=O,y.add(F);for(let q=1;q<24;q+=2){let G=U(T,S,P,H,L)[q];if(G.y-E<2)continue;let ie=new Z(new et(.16,.16,G.y-E,4),p);ie.position.set(G.x,E+(G.y-E)/2,O),y.add(ie)}}return y.position.set(-150,0,-235),y.rotation.y=.35,e.add(y),e.traverse(O=>{let T=O;T.isMesh&&(T.castShadow=!1,T.receiveShadow=!1)}),n.add(e),e}var Sn=4.6,hi=4.4,Jr=["#ff4fd8","#4fe3ff","#ffe14f","#7dff5a","#ff7a4f","#b14fff"];function RT(){let n=document.createElement("canvas");n.width=128,n.height=64;let e=n.getContext("2d"),t=yt(88);e.fillStyle="#1a1c22",e.fillRect(0,0,128,64);for(let s=0;s<64;s+=4)for(let r=0;r<128;r+=4)e.fillStyle=`hsl(${205+t()*30}, 18%, ${50+t()*45}%)`,e.fillRect(r,s,3.3,3.3);let i=new ci(n);return i.colorSpace=Ot,i}function lm(n){let{barn:e,width:t,depth:i,wall:s,dark:r,trim:o}=n,a=yt(2026),l=[];for(let L of[-1,1]){let F=new Ue;F.position.set(L*Sn/2,0,i/2+.1);let q=new Z(new ct(Sn/2,hi,.16),r);q.position.set(-L*Sn/4,hi/2,0),q.castShadow=!0,F.add(q);let G=new Z(new ct(Math.hypot(Sn/2,hi)-.6,.28,.1),o);G.position.set(-L*Sn/4,hi/2,.13),G.rotation.z=-L*Math.atan2(hi,Sn/2),F.add(G),e.add(F),l.push(F)}let c=new Ue;c.visible=!1,e.add(c);let u=new N(0,s-1.1,-.4),h=new Z(new et(.03,.03,1,6),new Ve({color:"#8a8a8a"}));h.position.set(u.x,u.y+1.05,u.z),c.add(h);let f=RT(),d=new Z(new Me(.62,24,16),new Ve({map:f,metalness:.9,roughness:.3,emissive:"#ffffff",emissiveMap:f,emissiveIntensity:.4}));d.position.copy(u),c.add(d);let m=new Ue;m.position.copy(u),c.add(m);let _=[];Jr.slice(0,5).forEach((L,F)=>{let q=new jt(1.4,6,18,1,!0);q.translate(0,-3,0);let G=new It({color:L,transparent:!0,opacity:.2,depthWrite:!1,side:Wt,blending:ei}),ie=new Z(q,G);ie.rotation.x=.55+F%2*.25;let K=new Ue;K.rotation.y=F/5*Math.PI*2,K.add(ie),m.add(K),_.push(G)});let g=new Pa("#ffffff",0,40,2);g.position.copy(u),c.add(g);let p=280,y=new Float32Array(p*3),x=new Float32Array(p*3),E=[],D=new Float32Array(p),A=0;for(;A<p;){let L=(a()-.5)*(t-1),F=-i/2+.5+a()*(i+9);if(F>i/2&&Math.abs(L)>Sn/2+(F-i/2)*.55)continue;y.set([L,.09,F],A*3);let G=new Oe(Jr[Math.floor(a()*Jr.length)]);E.push(G),x.set([G.r,G.g,G.b],A*3),D[A]=a()*Math.PI*2,A++}let U=new xt;U.setAttribute("position",new Ct(y,3));let O=new Ct(x,3);U.setAttribute("color",O);let T=new Ci(U,new ai({size:.42,vertexColors:!0,transparent:!0,opacity:.85,depthWrite:!1,blending:ei,sizeAttenuation:!0}));c.add(T);let S=[];for(let L=0;L<=14;L++){let F=new Oe(Jr[L%Jr.length]),q=new It({color:F}),G=new Z(new Me(.15,8,6),q);G.position.set(-7+L,s+.25-Math.abs(Math.sin(L*.9))*.22,i/2+.45),c.add(G),S.push({material:q,base:F})}let P=0,H=0;return{set(L){P=L?1:0,L&&(c.visible=!0)},on:()=>P===1,tick(L,F){H+=(P-H)*Math.min(1,F*1.6),P===0&&H<.01&&(H=0,c.visible=!1);let q=H*H*(3-2*H);if(l[0].rotation.y=-q*1.9,l[1].rotation.y=q*1.9,!!c.visible){d.rotation.y=L*.9,m.rotation.y=L*.55,g.intensity=140*q,g.color.setHSL(L*.1%1,.9,.6),_.forEach((G,ie)=>{G.opacity=q*(.14+.1*(.5+.5*Math.sin(L*3+ie)))}),T.material.opacity=.9*q;for(let G=0;G<p;G++){let ie=.25+.75*(.5+.5*Math.sin(L*4+D[G]));O.setXYZ(G,E[G].r*ie,E[G].g*ie,E[G].b*ie)}O.needsUpdate=!0,S.forEach(({material:G,base:ie},K)=>{G.color.copy(ie).multiplyScalar(.3+.7*(.5+.5*Math.sin(L*5-K*.7)))})}}}}var as=Math.PI*2,vt={x:-30,z:-19,rx:6,rz:4};function rr(n,e,t=1.5){let i=(n-vt.x)/(vt.rx+t),s=(e-vt.z)/(vt.rz+t);return i*i+s*s<1}function CT(n){let e=new Z(new ri(360,360),new Ve({map:Cp(),roughness:1,metalness:0}));e.rotation.x=-Math.PI/2,e.receiveShadow=!0,n.add(e)}function IT(){let i=new Oe("#5aa848"),s=new Oe("#b6ec98"),r=[],o=[],a=[],l=[],c=[];for(let h=0;h<=4;h++){let f=h/4,d=.07*(1-f)/2+.003,m=f*f*.14,_=i.clone().lerp(s,f);for(let g of[-d,d])r.push(g,f*.55,m),o.push(_.r,_.g,_.b),a.push(0,1,0),l.push(g>0?1:0,f)}for(let h=0;h<4;h++){let f=h*2;c.push(f,f+1,f+2,f+1,f+3,f+2)}let u=new xt;return u.setAttribute("position",new Ke(r,3)),u.setAttribute("color",new Ke(o,3)),u.setAttribute("normal",new Ke(a,3)),u.setAttribute("uv",new Ke(l,2)),u.setIndex(c),u}function PT(n,e){let t=new Ve({vertexColors:!0,side:Wt,roughness:1});t.onBeforeCompile=f=>{f.uniforms.uTime=e.uTime,f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float bladeT = position.y / 0.55;
        float sway = sin(uTime * 1.6 + instanceMatrix[3][0] * 0.35 + instanceMatrix[3][2] * 0.27) * 0.6 + sin(uTime * 2.9 + instanceMatrix[3][2] * 0.7 + instanceMatrix[3][0] * 0.11) * 0.3;
        transformed.x += sway * 0.13 * bladeT * bladeT;`)};let i=9e3,s=new oi(IT(),t,i),r=yt(11),o=new at,a=new N,l=new zt,c=new N,u=new N(0,1,0),h=0;for(;h<i;){let f=(r()-.5)*124,d=(r()-.5)*86;if(rr(f,d,.5))continue;a.set(f,0,d),l.setFromAxisAngle(u,r()*as);let m=.7+r()*.9;c.set(m,m*(.8+r()*.6),m),o.compose(a,l,c),s.setMatrixAt(h,o),h++}s.receiveShadow=!0,s.frustumCulled=!1,n.add(s)}function OT(n){let e=new Me(.085,7,6),t=new Ve({roughness:.8}),i=700,s=new oi(e,t,i),r=yt(23),o=["#ff7eb6","#ffd166","#ffffff","#c58cff","#ff9f66","#fff4a8"].map(c=>new Oe(c)),a=new at,l=0;for(;l<i;){let c=(r()-.5)*120,u=(r()-.5)*82,h=o[Math.floor(r()*o.length)],f=2+Math.floor(r()*5);for(let d=0;d<f&&l<i;d++){let m=c+(r()-.5)*2.4,_=u+(r()-.5)*2.4;rr(m,_,.5)||(a.makeTranslation(m,.2+r()*.15,_),s.setMatrixAt(l,a),s.setColorAt(l,h),l++)}}n.add(s)}function UT(n){let e=new Z(new xn(1,48),new Ve({color:"#d3c19a",roughness:1}));e.rotation.x=-Math.PI/2,e.position.set(vt.x,.015,vt.z),e.scale.set(vt.rx+1,vt.rz+1,1),n.add(e);let t=new Z(new xn(1,48),new Ks({color:"#3f9fda",roughness:.08,metalness:.05,clearcoat:1,clearcoatRoughness:.1}));t.rotation.x=-Math.PI/2,t.position.set(vt.x,.03,vt.z),t.scale.set(vt.rx,vt.rz,1),n.add(t);let i=new Ve({color:"#3f9a3a",roughness:.9}),s=yt(61);for(let r=0;r<5;r++){let o=new Z(new xn(.42+s()*.25,18,.3,as-.6),i);o.rotation.x=-Math.PI/2,o.rotation.z=s()*as;let a=s()*as,l=.35+s()*.45;o.position.set(vt.x+Math.cos(a)*vt.rx*l,.045,vt.z+Math.sin(a)*vt.rz*l),n.add(o)}}function LT(n){let e=new Ve({color:"#6f4a2c",roughness:1}),t=["#3e8f3a","#4ca046","#2f7a2e","#5aae4f"].map(r=>new Ve({color:r,roughness:.9})),i=yt(31),s=[[-57,-28],[-56,0],[-57,18],[56,-24],[57,6],[56,20],[-40,-44],[-18,-46],[0,-44],[48,-42],[-52,-40],[60,-36],[34,-46]];for(let[r,o]of s){let a=new Ue,l=2.6+i()*1.8,c=new Z(new et(.22,.42,l,9),e);c.position.y=l/2,c.castShadow=!0,a.add(c);let u=4+Math.floor(i()*3);for(let h=0;h<u;h++){let f=1.5+i()*1.5,d=new Z(new Aa(f,2),t[Math.floor(i()*t.length)]),m=i()*as,_=h===0?0:.9+i()*1.2;d.position.set(Math.cos(m)*_,l+f*.55+(h===0?.8:i()*1.2),Math.sin(m)*_),d.castShadow=!0,a.add(d)}a.position.set(r,0,o),a.rotation.y=i()*as,n.add(a)}}function NT(n){let e=new Ve({color:"#9a9a92",roughness:1}),t=yt(41),i=[[-12,-8],[30,-26],[8,-28],[-40,-4],[40,-12],[-2,-16],[20,-6]];for(let[s,r]of i){let o=new Z(new Ma(.5+t()*.7,1),e);o.position.set(s,.2,r),o.scale.set(1+t()*.6,.6+t()*.4,1+t()*.6),o.rotation.set(t(),t(),t()),o.castShadow=!0,o.receiveShadow=!0,n.add(o)}}function DT(n){let e=new Ve({color:"#9c6f3a",roughness:.95}),t=3,i=[],s=[],r=new N(0,1,0);for(let l of fn){let{x0:c,x1:u,z0:h,z1:f}=l.rect,d=[{from:[c,h],to:[u,h]},{from:[c,f],to:[u,f]},{from:[c,h],to:[c,f]},{from:[u,h],to:[u,f]}];for(let m of d){let _=m.to[0]-m.from[0],g=m.to[1]-m.from[1],p=Math.hypot(_,g),y=Math.max(1,Math.round(p/t)),x=p/y,E=Math.atan2(g,_),D=new zt().setFromAxisAngle(r,-E);for(let A=0;A<=y;A++){let U=A/y;if(i.push(new at().makeTranslation(m.from[0]+_*U,.57,m.from[1]+g*U)),A===y)continue;let O=m.from[0]+_*(U+.5/y),T=m.from[1]+g*(U+.5/y);for(let S of[.45,.85])s.push(new at().compose(new N(O,S,T),D,new N(x/t,1,1)))}}}let o=new oi(new ct(.2,1.15,.2),e,i.length);i.forEach((l,c)=>o.setMatrixAt(c,l));let a=new oi(new ct(t,.09,.07),e,s.length);s.forEach((l,c)=>a.setMatrixAt(c,l)),o.castShadow=!0,a.castShadow=!0,n.add(o,a)}function kT(n){let e=new Map,t=new Ve({color:"#8a6238",roughness:1});for(let i of fn){let s=document.createElement("canvas");s.width=512,s.height=176;let r=new ci(s);r.colorSpace=Ot;let o={canvas:s,texture:r,name:i.name,count:0};qr(o);let a=new Ue,l=new Z(new ct(6.4,2.2,.18),[t,t,t,t,new Ve({map:r,roughness:.9}),t]);l.position.y=2.6,l.castShadow=!0,a.add(l);for(let c of[-2.6,2.6]){let u=new Z(new ct(.22,2.4,.22),t);u.position.set(c,1.2,-.12),a.add(u)}a.position.set(i.rect.x0+3.9,0,i.rect.z1+1.35),n.add(a),e.set(i.id,o)}return e}function HT(n){let e=new Ve({color:"#ffffff",roughness:1,emissive:"#ffffff",emissiveIntensity:.3}),t=yt(53),i=[];for(let s=0;s<14;s++){let r=new Ue,o=4+Math.floor(t()*4);for(let a=0;a<o;a++){let l=1.8+t()*2.2,c=new Z(new Me(l,16,12),e);c.position.set(a*2.4-o,t()*.8,(t()-.5)*2.2),c.scale.y=.72,r.add(c)}r.position.set((t()-.5)*200,26+t()*12,-40-t()*80),r.userData.speed=.35+t()*.5,n.add(r),i.push(r)}return{clouds:i,material:e}}function FT(n){n.background=new Oe("#a9d8f5"),n.fog=new ma("#bfe0f5",130,280);let e=new Z(new Me(7,20,20),new It({color:"#fff1a8",fog:!1}));e.position.set(90,80,-120),n.add(e);let t=new Z(new Me(5,20,20),new It({color:"#e8ecf5",fog:!1}));t.visible=!1,n.add(t);let i=new Ca("#cfe9ff","#4f8a3a",.95);n.add(i);let s=new Oa("#fff4dc",2.2);s.position.set(40,60,30),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.camera.left=-75,s.shadow.camera.right=75,s.shadow.camera.top=75,s.shadow.camera.bottom=-75,s.shadow.camera.near=5,s.shadow.camera.far=200,s.shadow.bias=-8e-4,s.shadow.normalBias=.02,n.add(s);let r=new Ua("#ffffff",.22);return n.add(r),{sun:e,moon:t,light:s,hemisphere:i,ambient:r}}function BT(n){let e=new Ve({color:"#a83a2e",roughness:.9}),t=new Ve({color:"#f2ede4",roughness:.9}),i=new Ve({color:"#4a3630",roughness:.95}),s=new Ve({color:"#3a2320",roughness:1}),r=new Ue,o=15,a=10,l=6,c=new Ve({color:"#5a3a28",roughness:1}),u=.4,h=(L,F,q,G,ie,K,Ee)=>{let me=[e,e,e,e,e,e];me[Ee]=c;let Te=new Z(new ct(L,F,q),me);Te.position.set(G,ie,K),Te.castShadow=!0,Te.receiveShadow=!0,r.add(Te)};h(u,l,a,-o/2+u/2,l/2,0,0),h(u,l,a,o/2-u/2,l/2,0,1),h(o,l,u,0,l/2,-a/2+u/2,4);let f=(o-Sn)/2;h(f,l,u,-(Sn/2+f/2),l/2,a/2-u/2,5),h(f,l,u,Sn/2+f/2,l/2,a/2-u/2,5),h(Sn,l-hi,u,0,hi+(l-hi)/2,a/2-u/2,5);let d=new Z(new ri(o-u,a-u),c);d.rotation.x=-Math.PI/2,d.position.y=.04,d.receiveShadow=!0,r.add(d);let m=new Br;m.moveTo(-o/2,l),m.lineTo(o/2,l),m.lineTo(0,l+4.2),m.closePath();let _=new Z(new ba(m,{depth:a,bevelEnabled:!1}),e);_.position.z=-a/2,_.castShadow=!0,r.add(_);let g=Math.atan2(4.2,o/2),p=Math.hypot(4.2,o/2)+.6;for(let L of[-1,1]){let F=new Z(new ct(p,.28,a+1),i);F.position.set(L*o/4,l+2.15,0),F.rotation.z=-L*g,F.castShadow=!0,r.add(F)}let y=lm({barn:r,width:o,depth:a,wall:l,dark:s,trim:t}),x=new Z(new ct(5,.3,.14),t);x.position.set(0,4.5,a/2+.2),r.add(x);let E=new Z(new ct(1.6,1.6,.2),t);E.position.set(0,l+1.6,a/2+.05),r.add(E);let D=new Z(new ct(1.2,1.2,.22),s);D.position.set(0,l+1.6,a/2+.06),r.add(D);let A=new Ue,U=new Ve({color:Ya.body,roughness:.85}),O=new Z(new Me(.42,16,12),U);O.scale.set(1.15,1,.95),A.add(O);let T=new Z(new et(.2,.17,.22,12),new Ve({color:"#e69a94",roughness:.8}));T.rotation.x=Math.PI/2,T.position.set(0,-.08,.42),A.add(T);for(let L of[-1,1]){let F=new Z(new Me(.04,6,5),new Ve({color:"#7a3a3a"}));F.position.set(L*.07,-.08,.53),A.add(F);let q=new Z(new Me(.06,8,6),new Ve({color:Ya.eyes,roughness:.4}));q.position.set(L*.17,.08,.36),A.add(q);let G=new Z(new jt(.14,.3,4),U);G.position.set(L*.3,.42,0),G.rotation.z=L*-.5,A.add(G)}let S=new Z(new et(.42,.5,.5,12),new Ve({color:"#2b2b2b",roughness:.9}));S.position.y=-.6,A.add(S),A.traverse(L=>{L.userData.critterID=Ya.id}),A.position.set(0,l+1.6-1.7,a/2-.4),r.add(A);for(let L of[-1,1]){let F=new Z(new ct(.35,l,.35),t);F.position.set(L*o/2,l/2,a/2),r.add(F)}return r.position.set(20,0,-48),r.rotation.y=-.12,n.add(r),{pork:A,party:y,windowY:l+1.6,hiddenY:l+1.6-1.7};let P=new Ve({color:"#d9b45e",roughness:1}),H=new et(1,1,1.7,18);H.rotateZ(Math.PI/2);for(let[L,F,q,G]of[[7,1,-42,.2],[4.6,1,-42.6,-.3],[5.8,2.7,-42.3,0],[36,1,-44,1.2]]){let ie=new Z(H,P);ie.position.set(L,F,q),ie.rotation.y=G,ie.castShadow=!0,n.add(ie)}}function um(n){let e={uTime:{value:0}},t=FT(n);CT(n),PT(n,e),OT(n),UT(n),LT(n),NT(n),DT(n);let i=BT(n);cm(n);let s=kT(n),r=yt(777),o=90+r()*120,a=-1,l=m=>{if(a<0){if(m<o)return;a=m}let _=m-a,g=_<1?_:_<6?1:_<7?7-_:-1;if(g<0){a=-1,o=m+240+r()*360,i.pork.position.y=i.hiddenY;return}let p=g*g*(3-2*g);i.pork.position.y=i.hiddenY+(i.windowY-i.hiddenY)*p,i.pork.rotation.y=_>1&&_<6?Math.sin((_-1)*1.6)*.45:0},c=new N,{clouds:u,material:h}=HT(n),f=zT(n),d=am({scene:n,...t,stars:f,clouds:u,cloudMaterial:h});return{signs:s,clouds:u,sky:d,porkPosition(){return i.pork.getWorldPosition(c).clone().add(new N(0,.7,0))},party:i.party,tick(m,_){e.uTime.value=m,d.tick(m,_),l(m),i.party.tick(m,_)}}}function zT(n){let e=yt(97),t=900,i=new Float32Array(t*3);for(let a=0;a<t;a++){let l=(5+e()*80)*Math.PI/180,c=e()*as;i.set([Math.sin(c)*Math.cos(l)*320,Math.sin(l)*320,-Math.cos(c)*Math.cos(l)*320],a*3)}let s=new xt;s.setAttribute("position",new Ct(i,3));let r=new ai({color:"#ffffff",size:1.6,sizeAttenuation:!0,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),o=new Ci(s,r);return o.frustumCulled=!1,n.add(o),o}var Pn=(n,e,t,i,s,r)=>({position:new N(n,e,t),target:new N(i,s,r)}),hm=45,dm=5;function jr(n,e){let t=Sp(n),{rect:i}=fn.find(u=>u.id===n),s=n==="merged",r=s?46:26,o=s?26:15,a=e*.55,l=e*-.35,c=i.z1+(s?8:4);return{hold:s?26:20,from:Pn(t.x+Math.sin(a)*r,o,c+Math.cos(a)*r*.8,t.x,1,t.z),to:Pn(t.x+Math.sin(l)*r*.85,o*.85,c+Math.cos(l)*r*.7,t.x,1,t.z-2)}}function GT(){return[{hold:28,from:Pn(-30,44,88,0,1,0),to:Pn(30,40,84,0,1,-4)},jr("draft",1),jr("awaiting",-1),{hold:30,from:Pn(-58,6,40,-20,2,10),to:Pn(58,7,40,20,2,10)},jr("changes",1),jr("ready",-1),jr("merged",1),{hold:24,from:Pn(-20,14,-2,20,5,-48),to:Pn(30,18,8,20,5,-48)},{hold:26,from:Pn(60,38,70,0,1,0),to:Pn(-40,46,90,0,1,2)}]}function fm(n,e){let t=GT(),i=!1,s=-1,r="transition",o=0,a=0,l=Pn(0,0,0,0,0,0),c=h=>h*h*(3-2*h),u=h=>{s=h%t.length,r="transition",o=0,l.position.copy(n.position),l.target.copy(e.target)};return{get enabled(){return i},setEnabled(h){i=h,a=h?hm:0,s=-1},interrupt(){a=0,s=-1},tick(h){if(!i)return!1;if(a<hm)return a+=h,!1;s<0&&u(Math.floor(Math.random()*t.length));let f=t[s];if(o+=h,r==="transition"){let d=c(Math.min(1,o/dm));n.position.lerpVectors(l.position,f.from.position,d),e.target.lerpVectors(l.target,f.from.target,d),o>=dm&&(r="hold",o=0)}else{let d=c(Math.min(1,o/f.hold));n.position.lerpVectors(f.from.position,f.to.position,d),e.target.lerpVectors(f.from.target,f.to.target,d),o>=f.hold&&u(s+1)}return n.lookAt(e.target),!0}}}var VT=900,mm=10,Qa=1.2,pm=.7,WT=7.8,XT=mm,$T=mm+.6,qT=9;function gm(n){let e=VT,t=e,i,s=c=>c*c*(3-2*c),r=c=>{!i||i.stage===c||(i.stage=c,n.onStage(c))},o=c=>{i={t:0,stage:void 0,forced:c,falls:new Map},r("title")},a=()=>{if(i){for(let c of n.cows())c.parts.group.position.y=0,c.parts.group.rotation.x=0,c.parts.group.rotation.z=0;i.falls.clear(),r("restore")}},l=()=>{i&&(r(void 0),i=void 0,t=e)};return{setEvery(c){e=Math.max(0,c),t=e},trigger(){i||o(!0)},active:()=>!!i,tick(c,u){if(!i){if(!u||e<=0)return;t-=c,t<=0&&o(!1);return}if(!u&&!i.forced&&i.stage!=="restore"){a(),l();return}i.t+=c;let h=i.t;if(h>=$T){l();return}if(h>=XT){i.stage!=="restore"&&a();return}if(h>=WT?r("fade"):h>=Qa&&r("flip"),h<Qa)return;let f=Math.PI*s(Math.min(1,(h-Qa)/pm));n.camera.lookAt(n.target),n.camera.rotateZ(f);let d=Qa+pm*.6;for(let m of n.cows()){let _=i.falls.get(m);_||(_={start:Math.max(h,d+m.rand()*1.6),spinX:(m.rand()-.5)*2.4,spinZ:(m.rand()-.5)*2.4},i.falls.set(m,_));let g=h-_.start;if(g<=0)continue;let p=m.parts.group;p.position.y=.5*qT*g*g,p.rotation.x=_.spinX*g,p.rotation.z=_.spinZ*g}}}}var or=Math.PI*2,di=34,ec=11,YT=8,_m=10,Em=400,Qr=n=>n*n*(3-2*n);function vh(n,e,t){let i=(e-n+Math.PI)%or-Math.PI;return i<-Math.PI&&(i+=or),n+i*Math.min(1,t)}function tc(n,e,t=1.8){let{rect:i}=$r(n);for(let s=0;s<20;s++){let r=i.x0+t+e()*(i.x1-i.x0-t*2),o=i.z0+t+e()*(i.z1-i.z0-t*2);if(!rr(r,o))return{x:r,z:o}}return{x:(i.x0+i.x1)/2,z:(i.z0+i.z1)/2}}function xm(n,e){let t=new pa({canvas:n,antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),t.outputColorSpace=Ot,t.toneMapping=Qu,t.toneMappingExposure=1.05,t.shadowMap.enabled=!0,t.shadowMap.type=ju;let i=new ga,s=um(i),r=Zp();i.add(r.group);let o=Jp();i.add(o.group);let a=0,l=_m,c=Math.floor(Math.random()*_m),u=()=>l>0&&a++%l===c%l?"ufo":"hand",h=Vp(i),f=new Zt(42,1,.1,500);f.position.set(0,42,80);let d=new Va(f,n);d.target.set(0,.8,2),d.enableDamping=!0,d.dampingFactor=.08,d.minDistance=6,d.maxDistance=140,d.maxPolarAngle=Math.PI*.47,d.enablePan=!0,d.update();let m=new Ue;i.add(m);let _=new Map,g,p,y=!1,x=[],E,D=new oi(new xn(1,24),new It({color:"#000000",transparent:!0,opacity:.17,depthWrite:!1}),Em);D.frustumCulled=!1,D.count=0,i.add(D);let A=new Z(new wa(1.05,1.24,48),new It({color:"#ffd166",transparent:!0,opacity:.9,side:Wt,depthWrite:!1}));A.rotation.x=-Math.PI/2,A.position.y=.035,A.visible=!1,i.add(A);let U=new le(2,2),O=!1,T={x:0,y:0},S=new Na,P,H,L=!1,F=fm(f,d),q=gm({camera:f,target:d.target,cows:()=>_.values(),onStage:R=>e.onUpsidedown?.(R)});d.addEventListener("start",()=>{L=!0,F.interrupt()});let G=()=>{if(L)return;let R=54,z=Fa.degToRad(f.fov/2),b=Math.min(d.maxDistance,Math.max(70,R/(Math.tan(z)*f.aspect))),B=f.position.clone().sub(d.target).normalize();f.position.copy(d.target).addScaledVector(B,b),d.update()},ie=()=>{let R=n.parentElement,z=Math.max(1,R?.clientWidth??n.clientWidth),b=Math.max(1,R?.clientHeight??n.clientHeight);t.setSize(z,b,!1),f.aspect=z/b,f.updateProjectionMatrix(),G()};ie();let K=new ResizeObserver(()=>ie());n.parentElement&&K.observe(n.parentElement);let Ee=R=>{let z=n.getBoundingClientRect();U.set((R.clientX-z.left)/z.width*2-1,-((R.clientY-z.top)/z.height)*2+1),T={x:R.clientX,y:R.clientY},O=!0},me=R=>Ee(R),Te=()=>{O=!1,P!==void 0&&(P=void 0,n.style.cursor="",e.onHover(void 0,T.x,T.y))},Ae=R=>{Ee(R),H={x:R.clientX,y:R.clientY,at:performance.now()}},nt=R=>{if(!H)return;let z=Math.hypot(R.clientX-H.x,R.clientY-H.y),b=performance.now()-H.at<450;H=void 0,!(z>6||!b)&&(Ee(R),e.onSelect(ae()))},ee=R=>{Ee(R);let z=ae();z?.kind==="cow"&&e.onOpen(z.id)};n.addEventListener("pointermove",me),n.addEventListener("pointerleave",Te),n.addEventListener("pointerdown",Ae),n.addEventListener("pointerup",nt),n.addEventListener("dblclick",ee);function ae(){S.setFromCamera(U,f);let R=S.intersectObjects([m,h.root],!0);for(let z of R){let b=z.object.userData.cowID;if(b){let V=_.get(b);return V&&!V.hidden&&!V.burning?{kind:"cow",id:b}:void 0}let B=z.object.userData.critterID;if(B)return{kind:"critter",id:B}}}function _e(R){let{rect:z}=$r(R.pen);for(let b=0;b<12;b++){let B=R.rand()*or,V=3+R.rand()*8,$=Math.max(z.x0+1.8,Math.min(z.x1-1.8,R.x+Math.sin(B)*V)),te=Math.max(z.z0+1.8,Math.min(z.z1-1.8,R.z+Math.cos(B)*V));if(!rr($,te))return{x:$,z:te}}return tc(R.pen,R.rand)}function ge(R){let z=!!p&&!p.has(R.spec.author);if(z!==R.dimmed){R.dimmed=z;for(let b of R.parts.materials)b.color.setScalar(z?.42:1)}}function ke(R,z){let b=yt(R.seed^2654435769),B=Dp(R),{x:V,z:$}=tc(R.pen,b),te={spec:R,parts:B,pen:R.pen,x:V,z:$,heading:b()*or,target:{x:V,z:$},mode:b()<.5?"graze":"idle",timer:1+b()*6,walkPhase:b()*or,phase:b()*or,lift:0,graze:0,selected:R.id===g,carried:!1,hidden:z,leaving:!1,dimmed:!1,rand:b};return B.group.visible=!z,B.group.position.set(V,0,$),B.group.rotation.y=te.heading,m.add(B.group),_.set(R.id,te),ge(te),te}function We(R){R.burning&&(R.parts.group.remove(R.burning.fire.group),qp(R.burning.fire),R.burning=void 0),m.remove(R.parts.group),xh(R.parts),_.delete(R.spec.id)}function ze(R,z,b){let B=R.parts;B.legs.forEach((V,$)=>{V.rotation.x=Math.sin(z*2.3+$*1.3+R.phase)*.3*b,V.rotation.z=Math.sin(z*1.9+$*.8)*.14*b}),B.rig.rotation.x=-.14*b,B.head.rotation.x=.12*b,B.head.rotation.y=Math.sin(z*.9+R.phase)*.15*b,B.tail.rotation.x=Math.sin(z*3+R.phase)*.35}function je(R,z){let b=R.parts,B=R.mode==="graze"?1:0;R.graze+=(B-R.graze)*Math.min(1,z*3);let V=Qr(R.graze);return b.head.position.set(b.headRest.x,b.headRest.y-.36*V,b.headRest.z+.12*V),V}let oe=[];function fe(R,z,b){let B=R.burning,V=R.parts,$=R.spec.breed.size;B.t+=z;let te=B.t,he=Math.min(1,te/.5),Xe=Math.min(1,Math.max(0,(te-.4)/1.8)),qe=Math.min(1,Math.max(0,(te-2.4)/.8)),rt=Math.min(1,Math.max(0,(te-3.1)/.5)),tt=he*(1-.6*qe)*(1-rt);$p(B.fire,b,z,tt,te>.7&&te<3.3,$,R.rand);for(let Ft of V.materials)Ft.color.setScalar(1-.85*Xe),Ft.emissive.set("#ff6a00"),Ft.emissiveIntensity=.45*tt*(1-.55*Xe)*(.7+.3*Math.sin(b*17));let Vt=(1-qe)*he;if(V.rig.position.x=Math.sin(b*31)*.04*Vt,V.rig.position.y=-qe*.9*$+Math.abs(Math.sin(b*23))*.05*Vt,V.rig.scale.set($*(1+.15*qe),$*(1-.65*qe),$),V.rig.rotation.z=qe*.35,V.legs.forEach((Ft,dr)=>{Ft.rotation.x=Math.sin(b*19+dr*1.7)*.35*Vt+qe*(dr<2?1.1:-1.1)}),V.head.rotation.x=-.6*Vt+.8*qe,V.tail.rotation.z=Math.sin(b*25)*.6*Vt,V.group.position.set(R.x,0,R.z),te>=Sh){let Ft=Yp(R.x,R.z,$,b);i.add(Ft.mesh),oe.push(Ft),We(R)}}function k(R,z,b){let B=R.parts;if(R.hidden)return;if(R.burning)return fe(R,z,b);let V=R.spec.breed.size;if(R.carried){ze(R,b,1),B.group.position.set(R.x,0,R.z),B.group.rotation.y=R.heading;return}if(R.spec.queued&&!R.selected){R.lift=Math.min(1,R.lift+z*.8);let te=Qr(R.lift);B.rig.position.y=te*(1.4+V*.3)+Math.sin(b*1.4+R.phase)*.12*te,B.rig.rotation.x=-.05*te,R.heading+=z*.9*te,ze(R,b,te*.6),R.mode="idle",je(R,z),B.group.position.set(R.x,0,R.z),B.group.rotation.y=R.heading;return}R.lift=R.selected?Math.min(1,R.lift+z*1.5):Math.max(0,R.lift-z*1.3);let $=Qr(R.lift);if(R.lift>.02){if(B.rig.position.y=$*(2.3+V*.5)+(R.selected?Math.sin(b*1.7+R.phase)*.08:0),ze(R,b,$),R.mode="idle",je(R,z),R.selected){let te=Math.atan2(f.position.x-R.x,f.position.z-R.z);R.heading=vh(R.heading,te,z*1.2)}B.group.position.set(R.x,0,R.z),B.group.rotation.y=R.heading;return}if(B.rig.position.y=0,B.rig.rotation.x=0,R.timer-=z,R.mode==="walk"){let te=R.target.x-R.x,he=R.target.z-R.z;if(Math.hypot(te,he)<.5||R.timer<=0)R.mode=R.rand()<.72?"graze":"idle",R.timer=3+R.rand()*7;else{R.heading=vh(R.heading,Math.atan2(te,he),z*2.2);let qe=1.15*(.85+V*.15);R.x+=Math.sin(R.heading)*qe*z,R.z+=Math.cos(R.heading)*qe*z,R.walkPhase+=z*7.5;let rt=Math.sin(R.walkPhase)*.5;B.legs[0].rotation.x=rt,B.legs[3].rotation.x=rt,B.legs[1].rotation.x=-rt,B.legs[2].rotation.x=-rt,B.rig.position.y=Math.abs(Math.sin(R.walkPhase))*.035,B.head.rotation.x=.08+Math.sin(R.walkPhase)*.05,B.head.rotation.y=0,B.tail.rotation.z=Math.sin(b*2.2+R.phase)*.2}}else if(R.mode==="graze"){B.head.rotation.x+=(.95-B.head.rotation.x)*Math.min(1,z*3),B.head.rotation.y=Math.sin(b*2.6+R.phase)*.06,B.tail.rotation.z=Math.sin(b*1.6+R.phase)*.25;for(let te of B.legs)te.rotation.x*=1-Math.min(1,z*6);R.timer<=0&&(R.mode="walk",R.target=_e(R),R.timer=5+R.rand()*8)}else{B.head.rotation.x+=(0-B.head.rotation.x)*Math.min(1,z*3),B.head.rotation.y=Math.sin(b*.7+R.phase)*.45,B.tail.rotation.z=Math.sin(b*1.4+R.phase)*.25;for(let te of B.legs)te.rotation.x*=1-Math.min(1,z*6);R.timer<=0&&(R.mode="walk",R.target=_e(R),R.timer=5+R.rand()*8)}je(R,z),Pe(R),B.group.position.set(R.x,0,R.z),B.group.rotation.y=R.heading}function Pe(R){let{rect:z}=$r(R.pen);if(R.x=Math.max(z.x0+1.2,Math.min(z.x1-1.2,R.x)),R.z=Math.max(z.z0+1.2,Math.min(z.z1-1.2,R.z)),!rr(R.x,R.z,1.2))return;let b=(R.x-vt.x)/(vt.rx+1.4),B=(R.z-vt.z)/(vt.rz+1.4),V=Math.hypot(b,B)||.001;R.x=vt.x+b/V*(vt.rx+1.4),R.z=vt.z+B/V*(vt.rz+1.4),R.mode==="walk"&&(R.target=_e(R))}function ue(){let R=[..._.values()].filter(z=>!z.hidden&&!z.carried&&!z.burning);for(let z=0;z<R.length;z++)for(let b=z+1;b<R.length;b++){let B=R[z],V=R[b];if(B.pen!==V.pen)continue;let $=V.x-B.x,te=V.z-B.z,he=(B.spec.breed.size+V.spec.breed.size)*1.05,Xe=Math.hypot($,te)||.001;if(Xe>=he)continue;let qe=(he-Xe)/2*.5,rt=$/Xe,tt=te/Xe;B.lift<.02&&(B.x-=rt*qe,B.z-=tt*qe),V.lift<.02&&(V.x+=rt*qe,V.z+=tt*qe)}}let be=new at,pe=new zt().setFromAxisAngle(new N(1,0,0),-Math.PI/2),Fe=new N,ve=new N;function I(){let R=0;for(let b of _.values()){if(R>=Em)break;let B=b.spec.breed.size,V=b.hidden?0:b.carried?.55:b.burning?Math.max(0,1-b.burning.t/Sh):1-Qr(b.lift)*.35;Fe.set(b.x,.02,b.z),ve.setScalar(.95*B*V),be.compose(Fe,pe,ve),D.setMatrixAt(R++,be)}D.count=R,D.instanceMatrix.needsUpdate=!0;let z=g?_.get(g):void 0;A.visible=!!z&&!z.hidden&&!z.carried,z&&(A.position.set(z.x,.035,z.z),A.scale.setScalar(z.spec.breed.size))}let v={descend:1.1,grab:.35,lift:.8,travel:2,lower:.8,release:.35,ascend:1,"carry-up":1.4,"carry-down":1.4},Y=()=>E?.vehicle==="ufo"?o.group:r.group;function ne(R,z,b){E?.vehicle==="ufo"?o.group.position.set(R,z+ja,b):r.group.position.set(R,z,b)}let M=()=>{let R=Y().position;return{x:R.x,y:E?.vehicle==="ufo"?R.y-ja:R.y,z:R.z}};function C(R){R.carried=!0,R.selected=!1,R.lift=0;let z=M();R.x=z.x,R.z=z.z,R.parts.rig.position.y=Math.max(0,z.y-qa(R.spec.breed.size)),E?.vehicle==="ufo"&&(R.heading+=.9*se)}let se=0;function Q(){for(;!E&&x.length;){let R=x.shift(),z=_.get(R.id);if(z){if(R.kind==="move"){if(z.pendingPen!==R.to)continue;let b=tc(R.to,z.rand);E={transfer:R,phase:"descend",vehicle:u(),t:0,from:{x:z.x,z:z.z},to:b,cow:z},ne(z.x,di,z.z),ir(r,0)}else if(R.kind==="arrive"){let b={x:z.x,z:z.z};E={transfer:R,phase:"carry-down",vehicle:u(),t:0,from:b,to:b,cow:z},ne(b.x,di,b.z),ir(r,1),z.hidden=!1,z.parts.group.visible=!0,C(z),e.onCarry?.(z.spec.id)}else{if(!z.leaving)continue;E={transfer:R,phase:"descend",vehicle:u(),t:0,from:{x:z.x,z:z.z},to:{x:z.x,z:z.z},cow:z},ne(z.x,di,z.z),ir(r,0)}r.group.visible=E.vehicle==="hand",o.group.visible=E.vehicle==="ufo"}}}function ce(){r.group.visible=!1,o.group.visible=!1,E=void 0,Q()}function Re(R,z){if(!E)return;se=R;let b=E,B=b.cow,V=B.spec.breed.size,$=qa(V);b.t+=R;let te=Math.min(1,b.t/v[b.phase]),he=Qr(te);if(b.vehicle==="ufo"){let rt=b.phase==="grab"?he:b.phase==="release"?1-he:b.phase==="descend"||b.phase==="ascend"||b.phase==="carry-down"||b.phase==="carry-up"?.35:1;jp(o,z,o.group.position.y-.7,rt)}switch(b.phase){case"descend":ne(b.from.x,di+($-di)*he,b.from.z);break;case"grab":ir(r,he),te>=1&&(C(B),e.onCarry?.(B.spec.id));break;case"lift":ne(b.from.x,$+(ec-$)*he,b.from.z);break;case"travel":{let rt=b.from.x+(b.to.x-b.from.x)*he,tt=b.from.z+(b.to.z-b.from.z)*he;ne(rt,ec+Math.sin(te*Math.PI)*3,tt),B.heading=vh(B.heading,Math.atan2(b.to.x-b.from.x,b.to.z-b.from.z),R*2);break}case"lower":ne(b.to.x,ec+($-ec)*he,b.to.z);break;case"release":ir(r,1-he),te>=1&&(B.carried=!1,B.x=b.to.x,B.z=b.to.z,B.parts.rig.position.y=0,b.transfer.kind==="move"&&(B.pen=b.transfer.to,B.pendingPen=void 0),B.mode="idle",B.timer=1.5+B.rand()*3,B.target=_e(B));break;case"ascend":{let rt=M();ne(rt.x,$+(di-$)*he,rt.z);break}case"carry-up":if(ne(b.from.x,$+(di+6-$)*he,b.from.z),te>=1){We(B),ce();return}break;case"carry-down":ne(b.to.x,di+($-di)*he,b.to.z);break}if(B.carried&&C(B),te<1)return;b.t=0;let qe=(b.transfer.kind==="move"?{descend:"grab",grab:"lift",lift:"travel",travel:"lower",lower:"release",release:"ascend",ascend:"done"}:b.transfer.kind==="arrive"?{"carry-down":"release",release:"ascend",ascend:"done"}:{descend:"grab",grab:"carry-up"})[b.phase];if(!qe||qe==="done"){ce();return}if(qe==="travel"){let rt=Math.hypot(b.to.x-b.from.x,b.to.z-b.from.z);v.travel=Math.min(3,Math.max(1.1,rt/16))}b.phase=qe}let re=new La,Se=0,Ie=0,Ge=new N;function Ce(){Ie=requestAnimationFrame(Ce);let R=Math.min(.05,re.getDelta()),z=re.elapsedTime;Se++,Re(R,z);for(let B of _.values())k(B,R,z);Se%3===0&&_.size>1&&ue(),h.tick(R,z,f);for(let B of[...oe])Kp(B,z)||(i.remove(B.mesh),B.mesh.geometry.dispose(),B.mesh.material.dispose(),oe.splice(oe.indexOf(B),1));I(),s.tick(z,R);for(let B of s.clouds)B.position.x+=B.userData.speed*R,B.position.x>120&&(B.position.x=-120);let b=F.tick(R,z);if(b||d.update(),q.tick(R,b),O&&Se%2===0){let B=ae();(B?.id!==P?.id||B?.kind!==P?.kind)&&(P=B,n.style.cursor=B?"pointer":"",e.onHover(B,T.x,T.y))}t.render(i,f)}Ce();function it(R){let z=new Map;for(let b of R)z.set(b.pen,(z.get(b.pen)??0)+1);for(let[b,B]of s.signs){let V=z.get(b)??0;B.count!==V&&(B.count=V,qr(B))}}return{setCows(R,z){let b=new Map(R.map($=>[$.id,$])),B=[];for(let[$,te]of _)!b.has($)&&!te.leaving&&B.push({kind:"depart",id:$});for(let $ of R){let te=_.get($.id);if(!te)B.push({kind:"arrive",id:$.id});else{if(te.burning)continue;te.leaving=!1,te.spec=$,te.pen!==$.pen&&te.pendingPen!==$.pen&&B.push({kind:"move",id:$.id,to:$.pen})}}let V=z&&y&&B.length>0&&B.length<=YT;for(let $ of B)if($.kind==="depart"){let te=_.get($.id);V&&!te.hidden?(te.leaving=!0,x.push($)):(E?.cow===te&&ce(),We(te))}else if($.kind==="arrive")ke(b.get($.id),V),V&&x.push($);else{let te=_.get($.id);if(V||E?.cow===te)te.pendingPen=$.to,x.push($);else{te.pen=$.to,te.pendingPen=void 0;let he=tc($.to,te.rand);te.x=he.x,te.z=he.z,te.target=he}}y=!0,it(R);for(let $ of _.values())ge($);Q()},setSign(R,z){let b=s.signs.get(R);!b||b.name===z||(b.name=z,qr(b))},select(R){g=R;for(let z of _.values())z.selected=z.spec.id===R&&!z.carried&&!z.burning},burn(R){let z=_.get(R);if(!z||z.hidden||z.burning)return!1;E?.cow===z&&ce(),z.carried=!1,z.selected=!1,z.lift=0,z.leaving=!0,z.pendingPen=void 0;let b=Xp(z.spec.breed.size,qa(z.spec.breed.size)*.95,z.rand);return z.parts.group.add(b.group),z.burning={t:0,fire:b},e.onBurn?.(R),!0},setFilter(R){p=R;for(let z of _.values())ge(z)},screenPosition(R){let z=_.get(R);if(z){if(z.hidden)return;Ge.set(z.x,z.parts.rig.position.y+Lp(z.spec.breed.size),z.z)}else if(R==="john-pork")Ge.copy(s.porkPosition());else{let b=h.position(R);if(!b)return;Ge.set(b.x,b.y,b.z)}if(Ge.project(f),!(Ge.z>1))return{x:(Ge.x+1)/2*n.clientWidth,y:(1-Ge.y)/2*n.clientHeight}},poke(R){return h.poke(R)},setWolves(R){h.setWolves(R.map(kp))},setUfoOdds(R){l=Math.max(0,Math.floor(R))},setSky(R){s.sky.set(R)},setTour(R){F.setEnabled(R)},setParty(R){s.party.set(R)},setUpsidedownEvery(R){q.setEvery(R)},upsidedownNow(){q.trigger()},setCamera(R,z){L=!0,f.position.set(...R),d.target.set(...z),d.update()},focus(R,z=14){let b=_.get(R),B=b?{x:b.x,y:b.parts.rig.position.y+.9*b.spec.breed.size,z:b.z}:h.position(R);if(!B)return!1;L=!0;let V=f.position.clone().sub(d.target).normalize();return d.target.set(B.x,B.y*.6,B.z),f.position.copy(d.target).addScaledVector(V,Math.max(d.minDistance,z)),d.update(),!0},dispose(){cancelAnimationFrame(Ie),K.disconnect(),n.removeEventListener("pointermove",me),n.removeEventListener("pointerleave",Te),n.removeEventListener("pointerdown",Ae),n.removeEventListener("pointerup",nt),n.removeEventListener("dblclick",ee),d.dispose(),h.dispose(),s.sky.dispose();for(let R of oe)R.mesh.geometry.dispose(),R.mesh.material.dispose();for(let R of _.values())xh(R.parts);_.clear(),i.traverse(R=>{let z=R;z.geometry&&z.geometry.dispose()}),t.dispose()}}}var ym=[{id:"hereford",name:"Hereford",body:"#a3492b",patch:"#f6f1e6",pattern:"whiteface",horns:"short",ears:"up",size:1,muzzle:"#e8c9b8"},{id:"belted-galloway",name:"Belted Galloway",body:"#1c1b1b",patch:"#f3efe4",pattern:"belt",horns:"none",shaggy:!0,ears:"up",size:.95,muzzle:"#2a2727"},{id:"brahman",name:"Brahman",body:"#c9c7c2",pattern:"solid",horns:"short",hump:!0,ears:"droop",size:1.05,muzzle:"#4a4442"},{id:"angus",name:"Angus",body:"#151515",pattern:"solid",horns:"none",ears:"up",size:1,muzzle:"#2b2727"},{id:"holstein",name:"Holstein",body:"#f5f2ec",patch:"#171717",pattern:"patches",horns:"none",ears:"up",size:1.05,muzzle:"#d9a8a0",dairy:!0},{id:"jersey",name:"Jersey",body:"#c58a4b",pattern:"solid",horns:"none",ears:"up",size:.9,muzzle:"#3a2a22",dairy:!0},{id:"highland",name:"Highland",body:"#c8722f",pattern:"solid",horns:"long",shaggy:!0,ears:"up",size:.95,muzzle:"#7a4a2c"},{id:"guernsey",name:"Guernsey",body:"#f3e6cd",patch:"#c8873c",pattern:"patches",horns:"none",ears:"up",size:1,muzzle:"#d8b09a",dairy:!0},{id:"texas-longhorn",name:"Texas Longhorn",body:"#8b5a3c",patch:"#f0e6d8",pattern:"roan",horns:"huge",ears:"up",size:1.05,muzzle:"#5a3a2a"},{id:"charolais",name:"Charolais",body:"#efe4cf",pattern:"solid",horns:"short",ears:"up",size:1.15,muzzle:"#d8b8a0"},{id:"simmental",name:"Simmental",body:"#f4efe6",patch:"#b5572e",pattern:"patches",horns:"short",ears:"up",size:1.1,muzzle:"#e0b8a8"},{id:"limousin",name:"Limousin",body:"#c98b4a",pattern:"solid",horns:"none",ears:"up",size:1.05,muzzle:"#e0c2a0"},{id:"ayrshire",name:"Ayrshire",body:"#f4efe6",patch:"#8e3b2a",pattern:"patches",horns:"long",ears:"up",size:1,muzzle:"#d8a898",dairy:!0},{id:"dexter",name:"Dexter",body:"#241b18",pattern:"solid",horns:"short",ears:"up",size:.7,muzzle:"#3a2a24"},{id:"wagyu",name:"Wagyu",body:"#101011",pattern:"solid",horns:"short",ears:"up",size:1,muzzle:"#2a2626"},{id:"zebu",name:"Zebu",body:"#d8d2c8",pattern:"solid",horns:"short",hump:!0,ears:"droop",size:.8,muzzle:"#5a5250"},{id:"galloway",name:"Galloway",body:"#1f1f1f",pattern:"solid",horns:"none",shaggy:!0,ears:"up",size:.95,muzzle:"#333030"},{id:"shorthorn",name:"Shorthorn",body:"#b45a3c",patch:"#f4ece2",pattern:"roan",horns:"short",ears:"up",size:1.05,muzzle:"#e8c0b0"},{id:"brown-swiss",name:"Brown Swiss",body:"#8f8073",pattern:"solid",horns:"none",ears:"up",size:1.1,muzzle:"#d8cfc4",dairy:!0},{id:"chianina",name:"Chianina",body:"#f7f4ee",pattern:"solid",horns:"short",ears:"up",size:1.25,muzzle:"#3a3535"},{id:"watusi",name:"Ankole-Watusi",body:"#7a3b2a",patch:"#f2e8dc",pattern:"patches",horns:"lyre",ears:"up",size:1.1,muzzle:"#4a2a20"},{id:"pinzgauer",name:"Pinzgauer",body:"#8a4a34",patch:"#f4efe6",pattern:"backstripe",horns:"short",ears:"up",size:1.05,muzzle:"#e0b8a8"},{id:"dutch-belted",name:"Dutch Belted",body:"#1c1c1c",patch:"#f5f2ec",pattern:"belt",horns:"none",ears:"up",size:1,muzzle:"#2c2828",dairy:!0},{id:"gloucester",name:"Gloucester",body:"#3a2a24",patch:"#f4efe6",pattern:"backstripe",horns:"long",ears:"up",size:1,muzzle:"#4a3a34"},{id:"red-poll",name:"Red Poll",body:"#9c3f2c",pattern:"solid",horns:"none",ears:"up",size:.95,muzzle:"#d8a090"},{id:"normande",name:"Normande",body:"#f2ece2",patch:"#7b4a37",pattern:"patches",horns:"short",ears:"up",size:1.05,muzzle:"#d8b0a0",dairy:!0},{id:"murray-grey",name:"Murray Grey",body:"#9a9aa0",pattern:"solid",horns:"none",ears:"up",size:1,muzzle:"#3a3a40"},{id:"white-park",name:"White Park",body:"#f6f4ef",patch:"#1a1a1a",pattern:"solid",horns:"long",ears:"up",size:1.05,muzzle:"#1a1a1a"},{id:"speckle-park",name:"Speckle Park",body:"#f4f1ec",patch:"#1e1e1e",pattern:"roan",horns:"none",ears:"up",size:1,muzzle:"#2a2a2a"},{id:"nguni",name:"Nguni",body:"#f4efe4",patch:"#3a2a22",pattern:"nguni",horns:"long",ears:"up",size:.95,muzzle:"#3a2a22"},{id:"nguni-red",name:"Nguni",body:"#efe6d6",patch:"#8e4a2c",pattern:"nguni",horns:"long",ears:"up",size:.95,muzzle:"#5a3a2a"},{id:"fleckvieh",name:"Fleckvieh",body:"#f6efe4",patch:"#c96a3f",pattern:"patches",horns:"none",ears:"up",size:1.1,muzzle:"#e4bcac",dairy:!0}];function Mh(n){return ym[Cn(`${n.repo}#${n.number}`)%ym.length]}var Sm=n=>Cn(`${n.number}:${n.repo}`);async function Tm(){let n=new URL("https://api.open-meteo.com/v1/forecast");n.searchParams.set("latitude",String(sr.lat)),n.searchParams.set("longitude",String(sr.lon)),n.searchParams.set("current","temperature_2m,weather_code,cloud_cover,precipitation,rain,snowfall,wind_speed_10m"),n.searchParams.set("temperature_unit","fahrenheit"),n.searchParams.set("timezone",sr.timeZone);let e=await fetch(n,{signal:AbortSignal.timeout(8e3)});return e.ok?sm(await e.json()):null}var KT=`query PastureOpen($query: String!, $cursor: String) {
  prs: search(query: $query, type: ISSUE, first: 100, after: $cursor) {
    issueCount pageInfo { hasNextPage endCursor }
    nodes { ... on PullRequest {
      number title url isDraft createdAt updatedAt reviewDecision mergeStateStatus
      isInMergeQueue mergeQueueEntry { position }
      repository { nameWithOwner isArchived } author { login }
      reviewRequests(first: 10) { totalCount }
      latestReviews(first: 10) { nodes { state submittedAt } }
      timelineItems(last: 5, itemTypes: [REVIEW_REQUESTED_EVENT]) {
        nodes { ... on ReviewRequestedEvent { createdAt } }
      }
      reviewThreads(first: 100) { nodes { isResolved } pageInfo { hasNextPage } }
      commits(last: 1) { nodes { commit { committedDate statusCheckRollup { state } } } }
    } }
  }
}`,ZT=`query PastureMerged($query: String!, $cursor: String) {
  prs: search(query: $query, type: ISSUE, first: 100, after: $cursor) {
    issueCount pageInfo { hasNextPage endCursor }
    nodes { ... on PullRequest {
      number title url updatedAt mergedAt repository { nameWithOwner isArchived } author { login }
    } }
  }
}`;function JT(n){let e=n.repository.nameWithOwner,t=n.reviewThreads,i=t?.nodes.filter(g=>!g.isResolved).length??0,s=!t||t.pageInfo.hasNextPage,r=n.commits?.nodes[0]?.commit.statusCheckRollup?.state,o=r==="FAILURE"||r==="ERROR",a=r==="PENDING"||r==="EXPECTED",l=!!n.isInMergeQueue||!!n.mergeQueueEntry,c=(n.latestReviews?.nodes??[]).filter(g=>g.state==="CHANGES_REQUESTED").map(g=>Date.parse(g.submittedAt)||0),u=Math.max(0,...c),h=Math.max(0,...(n.timelineItems?.nodes??[]).map(g=>Date.parse(g.createdAt??"")||0)),f=Date.parse(n.commits?.nodes[0]?.commit.committedDate??"")||0,d=u>0&&(h>u||!!n.reviewRequests?.totalCount&&f>u),m=[l?n.mergeQueueEntry?.position?`Queue #${n.mergeQueueEntry.position}`:"In merge queue":"",o?"Checks failing":a?"Checks running":r==="SUCCESS"?"Checks passed":"No reported checks",n.reviewDecision==="APPROVED"?"Approved":n.reviewDecision==="CHANGES_REQUESTED"?"Changes requested":n.reviewDecision==="REVIEW_REQUIRED"?"Needs approval":"No review decision reported",t?i?`${i} unresolved`:"No unresolved comments in loaded threads":"Review threads unavailable",s?"Review threads incomplete":"",n.mergeStateStatus==="BEHIND"?"Behind base":n.mergeStateStatus==="DIRTY"?"Merge conflicts":""].filter(Boolean),_=n.mergedAt?{pen:"merged",label:"Merged",tone:"muted"}:n.isDraft?{pen:"draft",label:"Draft",tone:"muted"}:l?{pen:"ready",label:"In merge queue",tone:"success"}:n.reviewDecision==="CHANGES_REQUESTED"?{pen:"changes",label:d?"Re-review requested":"Changes requested",tone:"error"}:o?{pen:"awaiting",label:"Checks failing",tone:"error"}:i?{pen:"awaiting",label:"Unresolved comments",tone:"warning"}:s?{pen:"awaiting",label:"Review details incomplete",tone:"warning"}:a?{pen:"awaiting",label:"Checks running",tone:"warning"}:n.mergeStateStatus==="DIRTY"?{pen:"awaiting",label:"Merge conflicts",tone:"error"}:n.mergeStateStatus==="BEHIND"?{pen:"awaiting",label:"Behind base",tone:"warning"}:n.reviewDecision!=="APPROVED"?{pen:"awaiting",label:"Awaiting review",tone:"warning"}:n.mergeStateStatus==="CLEAN"&&(!r||r==="SUCCESS")?{pen:"ready",label:"Ready to merge",tone:"success"}:n.mergeStateStatus==="BLOCKED"?{pen:"awaiting",label:"Merge blocked",tone:"warning"}:{pen:"awaiting",label:"Merge status unavailable",tone:"warning"};return{id:`${e}#${n.number}`,repo:e,number:n.number,title:n.title,url:n.url,author:n.author?.login??"unknown",pen:_.pen,label:_.label,tone:_.tone,detail:n.mergedAt?`Merged ${new Date(n.mergedAt).toLocaleString()}`:m.join(" \xB7 "),updatedAt:n.updatedAt??n.mergedAt??"",mergedAt:n.mergedAt??void 0,queued:l}}async function nc(n,e,t=!1){let i=new Map,s=new Set,r=null,o=0,a=!1;for(let l=0;l<10;l++){let c=await n(t?ZT:KT,{query:e,cursor:r});if(c.status!==200)throw new Error(`GitHub returned HTTP ${c.status}`);let u=JSON.parse(c.body);if(u.errors?.length)throw new Error(u.errors.map(f=>f.message).join("; "));let h=u.data?.prs;if(!h||!Array.isArray(h.nodes)||!h.pageInfo||typeof h.issueCount!="number")throw new Error("GitHub returned incomplete search data");o=h.issueCount;for(let f of h.nodes){if(!f?.repository?.nameWithOwner||!f.number||!f.url||!f.title){a=!0;continue}if(f.repository.isArchived)continue;let d=JT(f);i.set(d.id,d)}if(!h.pageInfo.hasNextPage)return{pulls:[...i.values()],total:o,incomplete:a||o>1e3};if(r=h.pageInfo.endCursor,!r||s.has(r))throw new Error("GitHub did not provide the next search page");s.add(r)}return{pulls:[...i.values()],total:o,incomplete:!0}}function vm(n){let e=new Map;for(let t of n)e.set(t.repo,[...e.get(t.repo)??[],t]);return[...e.entries()].sort(([t],[i])=>t.localeCompare(i)).map(([t,i])=>({repo:t,pulls:i.sort((s,r)=>(r.mergedAt??r.updatedAt).localeCompare(s.mergedAt??s.updatedAt)||r.number-s.number)}))}var Pt=n=>document.getElementById(n),so=Hc(),cr=Pt("status"),ic=Pt("tip"),jT=Pt("detail"),ur=Pt("history"),Ni=new Map,bm=15*6e4,Li,fi=!1,Mm,oc=0,ar=0,rc=!1,sc=!1,Bn="pasture",mn,no,Ui,lr=!1,eo=!1,cs="",Ah=0,Ch=0,Am=0,ls="",io="",bh=!1,to=!1,wm=Kc(Pt("view-tabs"),{items:[{id:"pasture",label:"Pasture"},{id:"list",label:"PR list"}],activeId:Bn,trackBackground:!0,onChange(n){Bn=n,wm.update({activeId:Bn}),Pt("field").hidden=Bn!=="pasture",Pt("field-help").hidden=Bn!=="pasture",Pt("tour").hidden=Bn!=="pasture",Pt("list").hidden=Bn!=="list",Ph()}});so.onReady(n=>Fc(n,document.documentElement));var us=xm(Pt("scene"),{onHover(n){let e=n?.kind==="cow"?Ni.get(n.id):void 0;ic.hidden=!e,ic.textContent=e?`${e.title} \xB7 ${e.id} \xB7 ${e.detail}`:""},onSelect(n){if(n?.kind==="critter"){let e=us.poke(n.id);e&&(ic.hidden=!1,ic.textContent=e);return}hr(n?.id)},onOpen(n){Im(n)}}),QT=10*6e4,Rm=null;function Ih(){let n=im(new Date);us.setSky({altitude:n.altitude,azimuth:n.azimuth,weather:Rm})}async function Cm(){let n=await Tm().catch(()=>null);n&&(Rm=n,Ih())}Ih();Cm();var ev=window.setInterval(Ih,3e4),tv=window.setInterval(()=>void Cm(),QT);function hr(n){Li=n,us.select(n);let e=n?Ni.get(n):void 0;jT.hidden=!e,e&&(Pt("title").textContent=e.title,Pt("meta").textContent=`${e.id} \xB7 ${e.author} \xB7 ${e.pen}`,Pt("explanation").textContent=e.detail)}async function Im(n){let e=n?Ni.get(n):void 0;e&&await Pm(e)}async function Pm(n){await so.openUrl(n.url).catch(()=>{cr.textContent="Could not open the PR in OpenChamber."})}var wh=async(n,e)=>so.request({method:"POST",path:"/graphql",body:JSON.stringify({query:n,variables:e})});function Om(n){return new Date(Date.now()-n*864e5).toISOString().slice(0,10)}function Ph(){if(!fi){cr.textContent="Connect a GitHub token in Settings \u2192 Integrations \u2192 Pasture GitHub.";return}if(!mn){cr.textContent=ls||"Loading your pull requests\u2026";return}let n=[ls?`Open PR refresh failed; showing the last successful results. ${ls}`:`${mn.pulls.length} open \xB7 updated ${new Date(Am).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}`,mn.incomplete?"Some open PRs could not be loaded; GitHub search may be limited.":"",Bn==="pasture"&&io?`Recent merges could not be refreshed. ${io}`:"",Bn==="pasture"&&no?.incomplete?"Some recent merges could not be loaded.":"",Bn==="pasture"&&mn.pulls.length+(no?.pulls.length??0)>150?"The field shows up to 150 cows; the PR list shows open PRs separately.":""].filter(Boolean);cr.textContent=n.join(" \xB7 ")}function nv(n){let e=Date.now()-Date.parse(n);return Number.isFinite(e)?e<6e4?"just now":e<36e5?`${Math.floor(e/6e4)}m ago`:e<864e5?`${Math.floor(e/36e5)}h ago`:`${Math.floor(e/864e5)}d ago`:""}function Um(n,e,t){let i=document.activeElement instanceof HTMLElement&&n.contains(document.activeElement)?document.activeElement.dataset.prId:void 0;if(n.replaceChildren(),!e.length){let s=document.createElement("p");s.className="empty",s.textContent=t,n.append(s);return}for(let s of vm(e)){let r=document.createElement("section");r.className="repo";let o=document.createElement("h3");o.className="repo-heading",o.textContent=s.repo;let a=document.createElement("span");a.className="repo-count",a.textContent=String(s.pulls.length),o.append(a);let l=document.createElement("div");l.className="rows";for(let c of s.pulls){let u=document.createElement("button");u.type="button",u.className="pr-row",u.dataset.prId=c.id,u.addEventListener("click",()=>void Pm(c));let h=document.createElement("span");h.className="pr-state",h.dataset.tone=c.tone,h.textContent=c.label;let f=document.createElement("span");f.className="pr-main";let d=document.createElement("span");d.className="pr-name";let m=document.createElement("span");m.className="pr-number",m.textContent=`#${c.number}`,d.append(m,document.createTextNode(c.title));let _=document.createElement("span");_.className="pr-detail",_.textContent=c.detail,f.append(d,_);let g=document.createElement("span");g.className="pr-time",g.textContent=nv(c.mergedAt??c.updatedAt),(c.mergedAt??c.updatedAt)&&(g.title=new Date(c.mergedAt??c.updatedAt).toLocaleString()),u.append(h,f,g),l.append(u)}r.append(o,l),n.append(r)}i&&[...n.querySelectorAll(".pr-row")].find(s=>s.dataset.prId===i)?.focus({preventScroll:!0})}function Lm(){Pt("open-count").textContent=mn?`${mn.pulls.length} open \xB7 newest updates first`:"",Um(Pt("open-list"),mn?.pulls??[],fi?ls&&!mn?"Could not load your PRs. Use Refresh to try again.":mn?"No open pull requests.":"Loading your pull requests\u2026":"Connect Pasture GitHub in Settings \u2192 Integrations to see your PRs.")}function Rh(){Pt("history-count").textContent=lr?" \xB7 refreshing\u2026":Ui?` \xB7 ${Ui.pulls.length}`:"";let n=Pt("history-list");Um(n,Ui?.pulls??[],lr?"Loading recent merges\u2026":cs?`Could not load recent merges. ${cs} Use Refresh to try again.`:"No pull requests merged in the last 30 days.");let e=[cs&&Ui?`Refresh failed; showing the last successful results. ${cs}`:"",Ui?.incomplete?"Some merges could not be loaded; GitHub search may be limited.":""].filter(Boolean).join(" ");if(e){let t=document.createElement("p");t.className="empty",t.textContent=e,n.prepend(t)}}async function ac(){if(!fi)return;if(bh){to=!0;return}bh=!0;let n=++oc;cr.textContent=rc?"Refreshing GitHub\u2026":"Loading your pull requests\u2026";try{let[e,t]=await Promise.allSettled([nc(wh,"is:pr is:open author:@me archived:false sort:updated-desc"),nc(wh,`is:pr is:merged author:@me merged:>=${Om(7)} sort:updated-desc`,!0)]);if(n!==oc)return;if(e.status==="fulfilled"?(mn=e.value,Am=Date.now(),ls=""):ls=e.reason instanceof Error?e.reason.message:"Please check your connection.",t.status==="fulfilled"?(no=t.value,io=""):io=t.reason instanceof Error?t.reason.message:"Please check your connection.",mn){let i=[...mn.pulls,...no?.pulls??[]].slice(0,150);Ni.clear();for(let r of i)Ni.set(r.id,r);let s=Tp(i.map(r=>r.author));us.setCows(i.map(r=>({id:r.id,breed:Mh(r),seed:Sm(r),pen:r.pen,author:r.author,collar:vp(s.get(r.author)??""),queued:r.queued})),rc),Li&&!Ni.has(Li)?hr(void 0):Li&&hr(Li),rc=!0}Ph(),Lm()}finally{bh=!1,to&&fi&&(to=!1,ac())}}async function ro(n=!1){if(!fi||Ui&&!n&&Date.now()-Ah<bm)return;if(lr){n&&(eo=!0);return}let e=++ar;lr=!0,Ch=Date.now(),cs="",Rh();try{let i=await nc(wh,`is:pr is:merged author:@me merged:>=${Om(30)} sort:updated-desc`,!0);if(e!==ar)return;Ui=i,Ah=Date.now()}catch(i){if(e!==ar)return;cs=i instanceof Error?i.message:"Please check your connection."}if(e!==ar)return;lr=!1,Rh();let t=eo;eo=!1,t&&fi&&ur.open&&ro(!0)}Pt("refresh").onclick=()=>{ac(),ur.open&&ro(!0)};ur.addEventListener("toggle",()=>{ur.open&&ro()});Pt("tour").onclick=n=>{sc=!sc,us.setTour(sc),n.currentTarget.setAttribute("aria-pressed",String(sc))};Pt("down").onclick=()=>hr(void 0);Pt("open").onclick=()=>void Im(Li);Pt("moo").onclick=()=>{let n=Li?Ni.get(Li):void 0;if(!n)return;let e=new Audio("moo.mp3");e.preservesPitch=!1,e.playbackRate=Math.min(1.5,Math.max(.7,1.05/Math.max(.6,Mh(n).size))),e.play().catch(()=>{cr.textContent="Sound could not be played in this panel."})};window.addEventListener("keydown",n=>{n.key==="Escape"&&hr(void 0)});so.onConnection(n=>{let e=JSON.stringify(n);Mm!==e&&(Mm=e,oc++,ar++,fi=n.connected,Ni.clear(),us.setCows([],!1),hr(void 0),rc=!1,mn=void 0,no=void 0,Ui=void 0,lr=!1,eo=!1,cs="",Ah=0,Ch=0,ls="",io="",to=!1,Ph(),Lm(),Rh(),fi&&(ac(),ur.open&&ro()))});var iv=window.setInterval(()=>{ac(),ur.open&&Date.now()-Ch>=bm&&ro(!0)},6e4);window.addEventListener("pagehide",()=>{fi=!1,to=!1,eo=!1,oc++,ar++,clearInterval(iv),clearInterval(ev),clearInterval(tv),us.dispose(),wm.dispose(),so.dispose()},{once:!0});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
