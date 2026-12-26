var V=class extends Error{code;log;constructor(e,t,n){super(t),this.name=`BrainchopError`,this.code=e,this.log=n}};function ae(e){return e===`16chan18cls`?`mindmap-fast`:e}var oe={mindgrab:16,"mindgrab-fast":8,"mindmap-fast":16,"16chan18cls":16,mindmap:24,mindsnap:24},se=0x8000000,i=1e4,a=1e4;function o(e,t,n,r){if(!(t>0)||!Number.isFinite(t))return e;let i,a=!1,o=Promise.resolve(e).then(e=>{if(a&&r)try{r(e)}catch{}return e});o.catch(()=>{});let s=new Promise((e,r)=>{i=setTimeout(()=>{a=!0,r(n())},t)});return Promise.race([o,s]).finally(()=>{i!==void 0&&clearTimeout(i)})}function s(e=`mindmap-fast`){let t=oe[e]??16;return 65536*(t>=16?t/2:t)*80*4}function c(e){return 16777216*oe[e]*2}c(`16chan18cls`);var l=e=>`${Math.round(e/1048576)} MiB`,u=/SwiftShader|llvmpipe|lavapipe|softpipe|Software|Basic Render/i;async function d(e=`mindmap-fast`,t){if(typeof navigator>`u`||!navigator.gpu)return{supported:!1,reasons:[`navigator.gpu is undefined: either this browser has no WebGPU, or the page is not a secure context. about:blank and file:// are NOT secure contexts and look exactly like a browser without WebGPU; serve over https or localhost.`]};let n=t?.timeoutMs??i,r;try{r=await o(navigator.gpu.requestAdapter({powerPreference:`high-performance`}),n,()=>new V(`no-adapter`,`requestAdapter timed out after ${n} ms`))}catch(e){let t=e instanceof Error?e.message:String(e),n=/timed out/i.test(t);return{supported:!1,timedOut:n,reasons:[n?t:`requestAdapter failed: ${t}`]}}if(!r)return{supported:!1,reasons:[`requestAdapter returned null`]};let a=[],c=r.features.has(`shader-f16`),d=r.features.has(`subgroups`),{maxBufferSize:f,maxStorageBufferBindingSize:p}=r.limits,m=se;p<m&&a.push(`maxStorageBufferBindingSize is ${l(p)}, but WebGPU V4 requires at least ${l(m)}`),f<m&&a.push(`maxBufferSize is ${l(f)}, but WebGPU V4 requires at least ${l(m)}`);let h=Math.min(f,p)<s(e),g=r.info,_=!!(g?.isFallbackAdapter??r.isFallbackAdapter)||u.test(`${g?.vendor} ${g?.architecture} ${g?.description}`);return{supported:a.length===0,reasons:a,maxBufferSize:f,maxStorageBufferBindingSize:p,hasShaderF16:c,hasSubgroups:d,lowMemoryRequired:h,software:_}}async function f(e=`mindmap-fast`,t){if(typeof navigator>`u`||!navigator.gpu)throw new V(`no-webgpu`,`navigator.gpu is undefined: either this browser has no WebGPU, or the page is not a secure context (https or localhost)`);let n=t?.timeoutMs??i,r=t?.timeoutMs??a,s;try{s=await o(navigator.gpu.requestAdapter({powerPreference:`high-performance`}),n,()=>new V(`no-adapter`,`requestAdapter timed out after ${n} ms; the GPU process may be unresponsive`))}catch(e){throw e instanceof V?e:new V(`no-adapter`,`requestAdapter failed: ${e instanceof Error?e.message:String(e)}`)}if(!s)throw new V(`no-adapter`,`requestAdapter returned null`);let{maxBufferSize:c,maxStorageBufferBindingSize:u}=s.limits,d=se;if(u<d||c<d)throw new V(`device-too-small`,`this device allows ${l(u)} per storage binding and ${l(c)} per buffer, but WebGPU V4 needs at least ${l(d)}`);let f=[];s.features.has(`shader-f16`)&&f.push(`shader-f16`),s.features.has(`subgroups`)&&f.push(`subgroups`);let p=[`maxBufferSize`,`maxStorageBufferBindingSize`,`maxStorageBuffersPerShaderStage`,`maxUniformBufferBindingSize`,`maxComputeInvocationsPerWorkgroup`,`maxComputeWorkgroupSizeX`,`maxComputeWorkgroupSizeY`,`maxComputeWorkgroupSizeZ`,`maxComputeWorkgroupStorageSize`,`maxComputeWorkgroupsPerDimension`],m={},h=s.limits,g;for(let e of p){let t=h[e];typeof t==`number`&&Number.isFinite(t)&&(m[e]=t)}try{g=await o(s.requestDevice({requiredFeatures:f,requiredLimits:m}),r,()=>new V(`initialization-failed`,`requestDevice timed out after ${r} ms; the GPU process may be unresponsive`),e=>{e&&typeof e.destroy==`function`&&e.destroy()})}catch(e){throw e instanceof V?e:new V(`initialization-failed`,`requestDevice failed: ${e instanceof Error?e.message:String(e)}`)}if(!g)throw new V(`initialization-failed`,`requestDevice returned null`);let _=g;return _.__adapterInfo=s.info??null,_.__isLost=!1,g.lost&&typeof g.lost.then==`function`&&g.lost.then(()=>{_.__isLost=!0}).catch(()=>{}),g}function p(e){return c(e)*2}p(`16chan18cls`);var m=256,h=m*m*m*4*2,g=2048,_=e=>`${Math.round(e/1048576)} MiB`;function v(){let e=typeof OffscreenCanvas<`u`&&typeof document>`u`?new OffscreenCanvas(1,1):typeof document<`u`?document.createElement(`canvas`):null;return e?e.getContext(`webgl2`,{alpha:!1,depth:!1,stencil:!1,antialias:!1,preserveDrawingBuffer:!1,powerPreference:`high-performance`}):null}function y(e=`16chan18cls`){let t=v();if(!t)return{supported:!1,reasons:[`a webgl2 context could not be created; this browser is either too old or has WebGL disabled or blocklisted`]};let n=[],r=t.getExtension(`WEBGL_debug_renderer_info`),i=r?t.getParameter(r.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER),a=u.test(i)||!r&&void 0,o=t.getExtension(`EXT_color_buffer_float`);o||n.push(`this device lacks EXT_color_buffer_float, which the kernels require in order to render into float textures`);let s=t.getParameter(t.MAX_3D_TEXTURE_SIZE),l=t.getParameter(t.MAX_DRAW_BUFFERS),d=t.getParameter(t.MAX_COLOR_ATTACHMENTS),f=t.getParameter(t.MAX_TEXTURE_SIZE),y=t.getParameter(t.MAX_VIEWPORT_DIMS);s<m&&n.push(`MAX_3D_TEXTURE_SIZE is ${s}, but the model needs ${m}`);let b=c(e)/h,x;if((l<b||d<b)&&n.push(`this device allows ${l} draw buffers and ${d} colour attachments, but ${e} writes ${b} at once`),(f<g||y[0]<g||y[1]<g)&&n.push(`MAX_TEXTURE_SIZE is ${f} and MAX_VIEWPORT_DIMS ${y[0]}x${y[1]}, but the label texture is ${g}x${g}`),o&&s>=m){for(;t.getError()!==t.NO_ERROR;);let r=t.createTexture();t.bindTexture(t.TEXTURE_3D,r),t.texStorage3D(t.TEXTURE_3D,1,t.RGBA16F,m,m,m),x=t.getError()===t.NO_ERROR&&!t.isContextLost(),t.deleteTexture(r),x||n.push(`this device could not allocate even one ${_(h)} activation plane; a ${e} run needs ${_(p(e))} of them`)}return t.getExtension(`WEBGL_lose_context`)?.loseContext(),{supported:n.length===0,reasons:n,renderer:i,software:a,max3dTextureSize:s,maxDrawBuffers:l,maxColorAttachments:d,maxTextureSize:f,allocates:x}}function b(e){e.getExtension(`WEBGL_lose_context`)?.loseContext()}function x(){let e=v();if(!e)throw new V(`no-webgpu`,`a webgl2 context could not be created; this browser is either too old or has WebGL disabled or blocklisted`);if(!e.getExtension(`EXT_color_buffer_float`))throw new V(`no-f16`,`this device lacks EXT_color_buffer_float, which the segmentation kernels require in order to render into float textures`);let t=e.getParameter(e.MAX_3D_TEXTURE_SIZE);if(t<m)throw new V(`device-too-small`,`this device allows 3D textures up to ${t}, but the model needs ${m}`);return e}var S=/GL context was lost|WebGL2 context was lost|GL error 0x0507|GL error 0x9242|GL_CONTEXT_LOST|CONTEXT_LOST/i,C=/webgl2:|WebGL2 context was lost|GL context was lost|GL error|GL_CONTEXT_LOST|0x0507|0x9242|CONTEXT_LOST/i;function w(e){return!e||typeof e!=`object`?!0:e.code===`bad-input`||e.code===`unsupported-option`?!1:e.code===`initialization-failed`||typeof e.message==`string`&&C.test(e.message)||Array.isArray(e.log)&&e.log.some(e=>C.test(e))?!0:typeof e.code!=`string`}var T=/found no brain|segmentation is empty|excessively fragmented|tissue prior contains non-finite|tissue prior is empty|failed to load .* weights|fetching weights for/i,E=/device(?:\s+was|\s+is)?\s+lost|device-lost|device\s+destroyed|gpu\s+reset|engine\s+reset|\btdr\b|instance\s+dropped|could\s+not\s+acquire\s+fresh\s+gpudevice|safe-mode\s+retry\s+aborted|map\s*async\s+was\s+not\s+successful|out[- ]of[- ]memory|\boom\b|allocation\s+failed|failed\s+to\s+allocate|exceeds\s+device\s+limit|maxbuffersize|maxstoragebufferbinding|requestadapter|requestdevice|webgpu\s+inference\s+did\s+not\s+finish|gpu\s+device\s+may\s+have\s+been\s+lost|webgpu\s+micro-probe/i;function D(e){if(!e||typeof e!=`object`||e.code===`bad-input`||e.code===`unsupported-option`)return!1;let t=typeof e.message==`string`?e.message:``,n=Array.isArray(e.log)?e.log:[];return T.test(t)||n.some(e=>T.test(e))?!1:!!(e.oomError||e.webgpuFailureKind||e.code===`no-webgpu`||e.code===`no-adapter`||e.code===`device-too-small`||e.code===`initialization-failed`||E.test(t)||n.some(e=>E.test(e)))}var O=!1,k=!1,A=null;function j(){return{webgpuUnhealthy:O,webgl2Unhealthy:k}}function M(e,t=!0){let n=O,r=k;e.webgpuUnhealthy!==void 0&&(O=e.webgpuUnhealthy),e.webgl2Unhealthy!==void 0&&(k=e.webgl2Unhealthy),t&&A&&(n!==O||r!==k)&&A({webgpuUnhealthy:O,webgl2Unhealthy:k})}var N=[31,139];async function P(e,t){let n=e.buffer,r=n instanceof ArrayBuffer&&!n.resizable?e:new Uint8Array(e),i=new Blob([r]).stream().pipeThrough(t);return new Uint8Array(await new Response(i).arrayBuffer())}async function F(e){if(typeof DecompressionStream>`u`)throw new V(`bad-input`,`the input is gzipped but this environment has no DecompressionStream; decompress it before calling, or pass an uncompressed NIfTI`);return P(e,new DecompressionStream(`gzip`))}async function I(e){if(typeof CompressionStream>`u`)throw new V(`bad-input`,`gzip output was requested but this environment has no CompressionStream`);return P(e,new CompressionStream(`gzip`))}var L={mindgrab:()=>new URL(`/deface/assets/mindgrab-CH7iqY8a.bin`,``+import.meta.url).href},R={webgl2:{mindgrab:()=>import(`./brainchop-mindgrab-gl-BiIoEPHi.js`)},cpu:{mindgrab:()=>import(`./brainchop-mindgrab-__k8XAQz.js`)}},z=12e4,B=12e4,ee=9e5,te={webgl2:`-gl`,cpu:``},ne=/* @__PURE__ */ new Map;function re(e,t){let n=t.endsWith(`/`)?t:`${t}/`,r=typeof location<`u`?location.href:`file:///`,i=new URL(`${n}${e.replace(`./`,``)}`,r);if(typeof location<`u`){if(location.origin===`null`)throw new V(`unsupported-option`,`assetPath cannot be used from an opaque origin (file:// or a sandboxed iframe); serve the page over http(s)`);if(i.origin!==location.origin)throw new V(`unsupported-option`,`assetPath must be same-origin; ${i.origin} is not ${location.origin}`)}return i.href}async function ie(e){let t=[],n=n=>{t.push(n),e.onLog?.(n)},r,i=new Promise(e=>{r=e}),a,o={noInitialRun:!0,thisProgram:`brainchop-${ae(e.model)}`,print:n,printErr:n,onExit:e=>r(e)};e.backend===`webgl2`&&(o.preinitializedWebGLContext=e.glContext);let s=e.timeoutMs??(e.backend===`cpu`?ee:z),c=Math.min(s,B),[l,u]=function(e,t,n){let r=ae(t),i=n?re(`brainchop-${r}${te[e]}.js`,n):`${e}/${r}`,a=ne.get(i);if(!a){let o=R[e][t]??R[e][r];a=(n?import(
/* @vite-ignore */
i):o()).then(e=>e.default),ne.set(i,a),a.catch(()=>{ne.get(i)===a&&ne.delete(i)})}return[i,a]}(e.backend,e.model,e.assetPath),d=!1,f=await Promise.race([u.then(e=>e(o)),new Promise((n,r)=>{a=setTimeout(()=>{d=!0,r(new V(`initialization-failed`,`the ${e.model} module did not finish initialising within ${c} ms`,t))},c)})]).finally(()=>{clearTimeout(a),d&&ne.get(l)===u&&ne.delete(l)});if(e.backend===`webgl2`){if(!f.specialHTMLTargets)throw new V(`inference-failed`,`this WebGL2 module was built without specialHTMLTargets exported; rebuild it with the flags in src/Makefile`,t);f.specialHTMLTargets[`#brainchop-webgl2`]=e.glContext.canvas}f.FS.writeFile(`/in.nii`,e.input);let p=performance.now();try{f.callMain([...e.args,`-backend`,e.backend,`-o`,`/out.nii`,`/in.nii`])}catch(e){e&&typeof e.status==`number`?r(e.status):(n(`threw: ${e instanceof Error?e.stack??e.message:String(e)}`),r(-1))}let m=e.backend===`webgl2`?await i:await Promise.race([i,new Promise((n,r)=>{a=setTimeout(()=>r(new V(`inference-failed`,`the ${e.model} module did not finish within ${s} ms; `+(e.backend===`cpu`?`this machine may simply be slower than the limit allows`:`the GPU device may have been lost`),t)),s)})]).finally(()=>clearTimeout(a)),h=performance.now()-p;if(e.backend===`webgl2`&&(e.glContext?.isContextLost()||(t??[]).some(e=>S.test(e))))throw new V(`inference-failed`,`the WebGL2 context was lost while running ${e.model}; the GPU or its driver reset. Any output from this run is meaningless.`,t);if(m!==0)throw new V(`inference-failed`,`the ${e.model} module exited with status ${m}`,t);let g=e.primaryOutput??`/out.nii`;if(!f.FS.analyzePath(g).exists)throw new V(`inference-failed`,`the ${e.model} module exited cleanly but wrote no output`,t);let _=/* @__PURE__ */ new Map;for(let t of e.extraOutputs??[])f.FS.analyzePath(t).exists&&_.set(t,f.FS.readFile(t));return{image:f.FS.readFile(g),extras:_,elapsedMs:h}}var e={R:[0,255],G:[0,255],B:[0,255],labels:[`background`,`brain mask`]},t={R:[0,255],G:[0,255],B:[0,255],labels:[`background`,`brain mask`]},n={R:[0,245,205,120,196,220,230,0,122,236,12,204,42,119,220,103,255,165],G:[0,245,62,18,58,248,148,118,186,13,48,182,204,159,216,255,165,42],B:[0,245,78,134,250,164,34,14,220,176,255,142,164,176,20,255,0,42],labels:[`Unknown`,`Cerebral-White-Matter`,`Cerebral-Cortex`,`Lateral-Ventricle`,`Inferior-Lateral-Ventricle`,`Cerebellum-White-Matter`,`Cerebellum-Cortex`,`Thalamus`,`Caudate`,`Putamen`,`Pallidum`,`3rd-Ventricle`,`4th-Ventricle`,`Brain-Stem`,`Hippocampus`,`Amygdala`,`Accumbens-area`,`VentralDC`]},r={mindgrab:e,"mindgrab-fast":t,"mindmap-fast":n,"16chan18cls":n,mindmap:{R:[0,245,205,120,196,220,230,0,122,236,12,204,42,119,220,103,255,165],G:[0,245,62,18,58,248,148,118,186,13,48,182,204,159,216,255,165,42],B:[0,245,78,134,250,164,34,14,220,176,255,142,164,176,20,255,0,42],labels:[`Unknown`,`Cerebral-White-Matter`,`Cerebral-Cortex`,`Lateral-Ventricle`,`Inferior-Lateral-Ventricle`,`Cerebellum-White-Matter`,`Cerebellum-Cortex`,`Thalamus`,`Caudate`,`Putamen`,`Pallidum`,`3rd-Ventricle`,`4th-Ventricle`,`Brain-Stem`,`Hippocampus`,`Amygdala`,`Accumbens-area`,`VentralDC`]},mindsnap:{R:[0,25,125,100,220,220,180,220,180,140,20,35,225,200,160,20,60,220,20,220,120,220,220,60,160,80,75,20,20,140,80,100,70,150,255,25,125,100,220,220,180,220,180,140,20,35,225,200,160,20,60,220,20,220,120,220,220,60,160,80,75,20,20,140,80,100,70,150,255,0,0,122,122,236,236,12,13,220,220,103,103,255,255,165,165,245,245,120,196,120,196,204,42,60,119,220,220,230,230,0,0,0,0,0],G:[0,100,100,25,20,20,220,60,40,20,30,75,140,35,100,220,220,180,100,60,100,20,180,20,140,20,50,220,180,220,160,0,70,150,192,100,100,25,20,20,220,60,40,20,30,75,140,35,100,220,220,180,100,60,100,20,180,20,140,20,50,220,180,220,160,0,70,150,192,118,118,186,186,13,13,48,48,216,216,255,255,165,165,42,42,245,245,18,58,18,58,182,204,60,159,248,248,148,148,0,0,0,0,0],B:[0,40,160,0,100,10,140,220,120,140,140,50,140,75,50,60,60,140,50,20,60,20,220,220,180,140,125,160,140,220,20,100,70,200,32,40,160,0,100,10,140,220,120,140,140,50,140,75,50,60,60,140,50,20,60,20,220,220,180,140,125,160,140,220,20,100,70,200,32,14,14,220,220,176,176,255,255,20,20,255,255,0,0,42,42,245,245,134,250,134,250,142,164,60,176,164,164,34,34,64,112,160,208,255],labels:/* @__PURE__ */ `BG.ctx-lh-bankssts.ctx-lh-caudalanteriorcingulate.ctx-lh-caudalmiddlefrontal.ctx-lh-cuneus.ctx-lh-entorhinal.ctx-lh-fusiform.ctx-lh-inferiorparietal.ctx-lh-inferiortemporal.ctx-lh-isthmuscingulate.ctx-lh-lateraloccipital.ctx-lh-lateralorbitofrontal.ctx-lh-lingual.ctx-lh-medialorbitofrontal.ctx-lh-middletemporal.ctx-lh-parahippocampal.ctx-lh-paracentral.ctx-lh-parsopercularis.ctx-lh-parsorbitalis.ctx-lh-parstriangularis.ctx-lh-pericalcarine.ctx-lh-postcentral.ctx-lh-posteriorcingulate.ctx-lh-precentral.ctx-lh-precuneus.ctx-lh-rostralanteriorcingulate.ctx-lh-rostralmiddlefrontal.ctx-lh-superiorfrontal.ctx-lh-superiorparietal.ctx-lh-superiortemporal.ctx-lh-supramarginal.ctx-lh-frontalpole.ctx-lh-temporalpole.ctx-lh-transversetemporal.ctx-lh-insula.ctx-rh-bankssts.ctx-rh-caudalanteriorcingulate.ctx-rh-caudalmiddlefrontal.ctx-rh-cuneus.ctx-rh-entorhinal.ctx-rh-fusiform.ctx-rh-inferiorparietal.ctx-rh-inferiortemporal.ctx-rh-isthmuscingulate.ctx-rh-lateraloccipital.ctx-rh-lateralorbitofrontal.ctx-rh-lingual.ctx-rh-medialorbitofrontal.ctx-rh-middletemporal.ctx-rh-parahippocampal.ctx-rh-paracentral.ctx-rh-parsopercularis.ctx-rh-parsorbitalis.ctx-rh-parstriangularis.ctx-rh-pericalcarine.ctx-rh-postcentral.ctx-rh-posteriorcingulate.ctx-rh-precentral.ctx-rh-precuneus.ctx-rh-rostralanteriorcingulate.ctx-rh-rostralmiddlefrontal.ctx-rh-superiorfrontal.ctx-rh-superiorparietal.ctx-rh-superiortemporal.ctx-rh-supramarginal.ctx-rh-frontalpole.ctx-rh-temporalpole.ctx-rh-transversetemporal.ctx-rh-insula.Left-Thalamus-Proper*.Right-Thalamus-Proper*.Left-Caudate.Right-Caudate.Left-Putamen.Right-Putamen.Left-Pallidum.Right-Pallidum.Left-Hippocampus.Right-Hippocampus.Left-Amygdala.Right-Amygdala.Left-Accumbens-area.Right-Accumbens-area.Left-VentralDC.Right-VentralDC.Left-Cerebral-White-Matter.Right-Cerebral-White-Matter.Left-Lateral-Ventricle.Left-Inf-Lat-Vent.Right-Lateral-Ventricle.Right-Inf-Lat-Vent.3rd-Ventricle.4th-Ventricle.CSF.Brain-Stem.Left-Cerebellum-White-Matter.Right-Cerebellum-White-Matter.Left-Cerebellum-Cortex.Right-Cerebellum-Cortex.CC_Posterior.CC_Mid_Posterior.CC_Central.CC_Mid_Anterior.CC_Anterior`.split(`.`)}},H=348,ce=352,U=0,le=1002,W={UINT8:2,INT16:4,INT32:8,FLOAT32:16,FLOAT64:64,INT8:256,UINT16:512,UINT32:768,INT64:1024,UINT64:1280};function ue(e){switch(e){case W.UINT8:case W.INT8:return 1;case W.INT16:case W.UINT16:return 2;case W.INT32:case W.UINT32:case W.FLOAT32:return 4;case W.FLOAT64:case W.INT64:case W.UINT64:return 8;default:return 0}}function de(e){if(!e||e.length<16)return!1;for(let t=0;t<16;t++)if(!Number.isFinite(e[t]))return!1;let t=e[0]*(e[5]*e[10]-e[6]*e[9])-e[1]*(e[4]*e[10]-e[6]*e[8])+e[2]*(e[4]*e[9]-e[5]*e[8]);return Number.isFinite(t)&&Math.abs(t)>=1e-6}function et(e){let t=0;for(let n=0;n<3;n++){let r=Math.abs(e[n])+Math.abs(e[3+n])+Math.abs(e[6+n]);r>t&&(t=r)}return t}function tt(e){let t=0;for(let n=0;n<3;n++){let r=n*3,i=Math.abs(e[r])+Math.abs(e[r+1])+Math.abs(e[r+2]);i>t&&(t=i)}return t}function nt(e){let t=e[4]*e[8]-e[5]*e[7],n=-(e[3]*e[8]-e[5]*e[6]),r=e[3]*e[7]-e[4]*e[6],i=e[0]*t+e[1]*n+e[2]*r;if(!Number.isFinite(i)||Math.abs(i)<1e-18)return null;let a=1/i;return[t*a,-(e[1]*e[8]-e[2]*e[7])*a,(e[1]*e[5]-e[2]*e[4])*a,n*a,(e[0]*e[8]-e[2]*e[6])*a,-(e[0]*e[5]-e[2]*e[3])*a,r*a,-(e[0]*e[7]-e[1]*e[6])*a,(e[0]*e[4]-e[1]*e[3])*a]}function rt(e){let t=e instanceof Uint8Array?e:new Uint8Array(e);if(t.byteLength<ce)throw Error(`Invalid NIfTI-1 input: expected at least ${ce} bytes, got ${t.byteLength}`);let n=new DataView(t.buffer,t.byteOffset,t.byteLength),r=n.getInt32(0,!0),i=n.getInt32(0,!1),a;if(r===H)a=!0;else if(i===H)a=!1;else throw Error(`Invalid NIfTI-1 header: sizeof_hdr is ${r} (expected ${H})`);let o=String.fromCharCode(t[344],t[345],t[346],t[347]);if(o!==`n+1\0`)throw Error(`Unsupported NIfTI-1 magic '${o.replace(/\0/g,`\\0`)}'; expected single-file 'n+1\\0'`);let s=Array(8);for(let e=0;e<8;e++)s[e]=n.getInt16(40+e*2,a);let c=s[1],l=s[2],u=s[3],d=s[0]>=4&&s[4]>0?s[4]:1;if(c<1||l<1||u<1||d!==1)throw Error(`NIfTI-1 input must be a scalar 3D image; got dims=[${s.slice(0,5).join(`, `)}]`);let f=n.getInt16(68,a),p=n.getInt16(70,a),m=n.getInt16(72,a),h=Array(8);for(let e=0;e<8;e++)h[e]=n.getFloat32(76+e*4,a);let g=Math.floor(n.getFloat32(108,a)),_=g>=ce?g:ce,v=n.getFloat32(112,a),y=n.getFloat32(116,a),b=n.getFloat32(124,a),x=n.getFloat32(128,a),S=n.getInt16(252,a),C=n.getInt16(254,a),w=n.getFloat32(256,a),T=n.getFloat32(260,a),E=n.getFloat32(264,a),D=n.getFloat32(268,a),O=n.getFloat32(272,a),k=n.getFloat32(276,a),A=[n.getFloat32(280,a),n.getFloat32(284,a),n.getFloat32(288,a),n.getFloat32(292,a)],j=[n.getFloat32(296,a),n.getFloat32(300,a),n.getFloat32(304,a),n.getFloat32(308,a)],M=[n.getFloat32(312,a),n.getFloat32(316,a),n.getFloat32(320,a),n.getFloat32(324,a)],N=Math.abs(h[1])||1,P=Math.abs(h[2])||1,F=Math.abs(h[3])||1,I=[N,0,0,0,0,P,0,0,0,0,F,0,0,0,0,1],L=h[0]<0?-1:1,R=S>0?function(e,t,n,r,i,a,o,s,c,l){let u=e,d=t,f=n,p=1-(u*u+d*d+f*f);if(p<1e-7){let e=Math.sqrt(u*u+d*d+f*f);if(e>0){let t=1/e;u*=t,d*=t,f*=t}p=0}else p=Math.sqrt(p);let m=o>0?o:1,h=s>0?s:1,g=c>0?c:1;return l<0&&(g=-g),[(p*p+u*u-d*d-f*f)*m,2*(u*d-p*f)*h,2*(u*f+p*d)*g,r,2*(u*d+p*f)*m,(p*p+d*d-u*u-f*f)*h,2*(d*f-p*u)*g,i,2*(u*f-p*d)*m,2*(d*f+p*u)*h,(p*p+f*f-d*d-u*u)*g,a,0,0,0,1]}(w,T,E,D,O,k,N,P,F,L):I.slice(),z=C>0?[...A,...j,...M,0,0,0,1]:R.slice(),B=S>C?R:z,ee=S>C?z:R,te=de(B)?B.slice():ee.slice(),ne=function(e,t,n,r,i){let a=ue(r);if(!a)throw Error(`Unsupported NIfTI-1 datatype code: ${r}`);let o=n*a;if(t+o>e.byteLength)throw Error(`NIfTI-1 data truncated: need ${t+o} bytes, got ${e.byteLength}`);if(i){let i=!(e.byteOffset+t&a-1),s=i?e.buffer:e.slice(t,t+o).buffer,c=i?e.byteOffset+t:0;switch(r){case W.UINT8:return new Uint8Array(s,c,n);case W.INT8:return new Int8Array(s,c,n);case W.INT16:return new Int16Array(s,c,n);case W.UINT16:return new Uint16Array(s,c,n);case W.INT32:return new Int32Array(s,c,n);case W.UINT32:return new Uint32Array(s,c,n);case W.FLOAT32:return new Float32Array(s,c,n);case W.FLOAT64:return new Float64Array(s,c,n);case W.INT64:return new BigInt64Array(s,c,n);case W.UINT64:return new BigUint64Array(s,c,n)}}let s=new DataView(e.buffer,e.byteOffset+t,o);switch(r){case W.UINT8:return e.subarray(t,t+n);case W.INT8:return new Int8Array(e.slice(t,t+n).buffer);case W.INT16:{let e=new Int16Array(n);for(let t=0;t<n;t++)e[t]=s.getInt16(t*2,!1);return e}case W.UINT16:{let e=new Uint16Array(n);for(let t=0;t<n;t++)e[t]=s.getUint16(t*2,!1);return e}case W.INT32:{let e=new Int32Array(n);for(let t=0;t<n;t++)e[t]=s.getInt32(t*4,!1);return e}case W.UINT32:{let e=new Uint32Array(n);for(let t=0;t<n;t++)e[t]=s.getUint32(t*4,!1);return e}case W.FLOAT32:{let e=new Float32Array(n);for(let t=0;t<n;t++)e[t]=s.getFloat32(t*4,!1);return e}case W.FLOAT64:{let e=new Float64Array(n);for(let t=0;t<n;t++)e[t]=s.getFloat64(t*8,!1);return e}case W.INT64:{let e=new BigInt64Array(n);for(let t=0;t<n;t++)e[t]=s.getBigInt64(t*8,!1);return e}case W.UINT64:{let e=new BigUint64Array(n);for(let t=0;t<n;t++)e[t]=s.getBigUint64(t*8,!1);return e}default:throw Error(`Unsupported NIfTI-1 datatype code: ${r}`)}}(t,_,c*l*u,p,a),re=new Uint8Array(ce);return re.set(t.subarray(0,H),0),{header:{dims:s,pixDims:h,datatypeCode:p,numBitsPerVoxel:m,voxOffset:_,sclSlope:v,sclInter:y,calMin:x,calMax:b,intentCode:f,qformCode:S,sformCode:C,quaternB:w,quaternC:T,quaternD:E,qoffsetX:D,qoffsetY:O,qoffsetZ:k,qtoXyz:R,stoXyz:z,affine:te,littleEndian:a,rawHeader:re},data:ne}}function it(e,t,n,r,i){if(function(e){switch(e){case W.UINT8:case W.INT8:case W.UINT16:case W.INT16:case W.UINT32:case W.INT32:case W.INT64:case W.UINT64:return!0;default:return!1}}(t)){let t=Number.isFinite(n)&&n!==0,a=t&&n<0,o=t?n:1,s=t&&Number.isFinite(r)?r:0;if(e instanceof BigInt64Array||e instanceof BigUint64Array){let t=e instanceof BigInt64Array?new BigInt64Array(e):new BigUint64Array(e);if(t.length>0){let e=t[0];if(a)for(let n=1;n<t.length;n++)t[n]>e&&(e=t[n]);else for(let n=1;n<t.length;n++)t[n]<e&&(e=t[n]);for(let n=0;n<t.length;n++)i[n]===0&&(t[n]=e)}return{data:t,sclSlope:o,sclInter:s}}let c=e.length,l=new e.constructor(c);if(c>0){let t=e[0];if(a)for(let n=1;n<c;n++)e[n]>t&&(t=e[n]);else if(e instanceof Uint8Array||e instanceof Uint16Array||e instanceof Uint32Array){if(t!==0)for(let n=1;n<c;n++){let r=e[n];if(r<t&&(t=r)===0)break}}else for(let n=1;n<c;n++)e[n]<t&&(t=e[n]);if(t!==0&&l.fill(t),!(i.byteOffset&3)&&c>=4){let t=c>>>2,n=new Uint32Array(i.buffer,i.byteOffset,t);for(let r=0;r<t;r++){if(n[r]===0)continue;let t=r<<2;i[t]!==0&&(l[t]=e[t]),i[t+1]!==0&&(l[t+1]=e[t+1]),i[t+2]!==0&&(l[t+2]=e[t+2]),i[t+3]!==0&&(l[t+3]=e[t+3])}for(let n=t<<2;n<c;n++)i[n]!==0&&(l[n]=e[n])}else for(let t=0;t<c;t++)i[t]!==0&&(l[t]=e[t])}return{data:l,sclSlope:o,sclInter:s}}let a=function(e,t,n){let r=e.length,i=new Float32Array(r),a=Number.isFinite(t)&&t!==0,o=a?t:1,s=a&&Number.isFinite(n)?n:0,c=e instanceof BigInt64Array||e instanceof BigUint64Array,l=0;for(let t=0;t<r;t++){let n=c?Number(e[t]):e[t],r=Math.fround(n*o+s);Number.isFinite(r)?(i[t]=r,l++):i[t]=0}if(l===0)throw Error(`Input volume has no finite voxels`);return i}(e,n,r),o=1/0;for(let e=0;e<a.length;e++)a[e]<o&&(o=a[e]);for(let e=0;e<a.length;e++)i[e]===0&&(a[e]=o);return{data:function(e,t){let n=e.length;switch(t){case W.UINT8:{let t=new Uint8Array(n);for(let r=0;r<n;r++)t[r]=at(e[r],0,255);return t}case W.INT8:{let t=new Int8Array(n);for(let r=0;r<n;r++)t[r]=at(e[r],-128,127);return t}case W.INT16:{let t=new Int16Array(n);for(let r=0;r<n;r++)t[r]=at(e[r],-32768,32767);return t}case W.UINT16:{let t=new Uint16Array(n);for(let r=0;r<n;r++)t[r]=at(e[r],0,65535);return t}case W.INT32:{let t=new Int32Array(n);for(let r=0;r<n;r++)t[r]=at(e[r],-0x80000000,0x7fffffff);return t}case W.UINT32:{let t=new Uint32Array(n);for(let r=0;r<n;r++)t[r]=at(e[r],0,0xffffffff);return t}case W.FLOAT32:return e;case W.FLOAT64:{let t=new Float64Array(n);for(let r=0;r<n;r++)t[r]=e[r];return t}case W.INT64:{let t=new BigInt64Array(n);for(let r=0;r<n;r++){let n=e[r];t[r]=n>=-0x8000000000000000?n<0x8000000000000000?BigInt(Math.round(n)):9223372036854775807n:-9223372036854775808n}return t}case W.UINT64:{let t=new BigUint64Array(n);for(let r=0;r<n;r++){let n=e[r];t[r]=n>0?n<0x10000000000000000?BigInt(Math.round(n)):18446744073709551615n:0n}return t}default:throw Error(`Unsupported output NIfTI datatype code: ${t}`)}}(a,t),sclSlope:1,sclInter:0}}function at(e,t,n){return e>=t?e<=n?Math.round(e):n:t}function ot(e,t,n={}){let r=n.datatypeCode??e?.datatypeCode??W.UINT8,i=ue(r);if(!i)throw Error(`Unsupported NIfTI-1 datatype code: ${r}`);let a=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),o=new Uint8Array(ce+a.byteLength);e&&e.littleEndian&&e.rawHeader.byteLength>=H&&o.set(e.rawHeader.subarray(0,H),0);let s=new DataView(o.buffer);s.setInt32(0,H,!0);let c=n.dims?[3,n.dims[0],n.dims[1],n.dims[2],1,1,1,1]:e?[3,e.dims[1],e.dims[2],e.dims[3],1,1,1,1]:[3,1,1,1,1,1,1,1];for(let e=0;e<8;e++)s.setInt16(40+e*2,c[e],!0);let l=n.intentCode??e?.intentCode??U;s.setFloat32(56,0,!0),s.setFloat32(60,0,!0),s.setFloat32(64,0,!0),s.setInt16(68,l,!0),s.setInt16(70,r,!0),s.setInt16(72,i*8,!0);let u=e?e.pixDims.slice():[1,1,1,1,1,0,0,0];n.pixDims&&(u[1]=n.pixDims[0],u[2]=n.pixDims[1],u[3]=n.pixDims[2]);for(let e=0;e<8;e++)s.setFloat32(76+e*4,u[e]??0,!0);if(s.setFloat32(108,ce,!0),s.setFloat32(112,n.sclSlope??e?.sclSlope??1,!0),s.setFloat32(116,n.sclInter??e?.sclInter??0,!0),s.setFloat32(124,n.calMax??e?.calMax??0,!0),s.setFloat32(128,n.calMin??e?.calMin??0,!0),o.fill(0,328,344),n.descrip!==void 0){o.fill(0,148,228);for(let e=0;e<Math.min(80,n.descrip.length);e++)o[148+e]=n.descrip.charCodeAt(e)&127}let d=n.affine??(e&&!e.littleEndian?e.stoXyz:null);if(d){let t=n.sformCode??n.qformCode??Math.max(e?.qformCode??0,e?.sformCode??0,1);s.setInt16(252,n.qformCode??t,!0),s.setInt16(254,n.sformCode??t,!0);let r=function(e){let t=e[3],n=e[7],r=e[11],i=e[0],a=e[1],o=e[2],s=e[4],c=e[5],l=e[6],u=e[8],d=e[9],f=e[10],p=Math.sqrt(i*i+s*s+u*u),m=Math.sqrt(a*a+c*c+d*d),h=Math.sqrt(o*o+l*l+f*f);p===0&&(i=1,u=s=0,p=1),m===0&&(c=1,d=a=0,m=1),h===0&&(f=1,l=o=0,h=1);let g=p,_=m,v=h;i/=p,s/=p,u/=p,a/=m,c/=m,d/=m,o/=h,l/=h,f/=h;let y=function(e){let t=e.slice(),n=et(t);if(n===0)return t;let r=tt(t);for(let e=0;e<64;e++){let e=nt(t);if(!e)break;let i=et(e),a=tt(e),o=Math.sqrt(Math.sqrt(i*a/(n*r))),s=.5*o,c=.5/o,l=0,u=Array(9);for(let n=0;n<3;n++)for(let r=0;r<3;r++){let i=n*3+r,a=s*t[i]+c*e[r*3+n];l+=Math.abs(a-t[i]),u[i]=a}if(t=u,l<1e-12)break;n=et(t),r=tt(t)}return t}([i,a,o,s,c,l,u,d,f]);i=y[0],a=y[1],o=y[2],s=y[3],c=y[4],l=y[5],u=y[6],d=y[7],f=y[8];let b=i*c*f-i*d*l-s*a*f+s*d*o+u*a*l-u*c*o,x=1;b<=0&&(x=-1,o=-o,l=-l,f=-f);let S=i+c+f+1,C,w,T;if(S>.5)S=.5*Math.sqrt(S),C=.25*(d-l)/S,w=.25*(o-u)/S,T=.25*(s-a)/S;else{let e=1+i-(c+f),t=1+c-(i+f),n=1+f-(i+c);e>1?(C=.5*Math.sqrt(e),w=.25*(a+s)/C,T=.25*(o+u)/C,S=.25*(d-l)/C):t>1?(w=.5*Math.sqrt(t),C=.25*(a+s)/w,T=.25*(l+d)/w,S=.25*(o-u)/w):(T=.5*Math.sqrt(n),C=.25*(o+u)/T,w=.25*(l+d)/T,S=.25*(s-a)/T),S<0&&(C=-C,w=-w,T=-T)}return{quaternB:C,quaternC:w,quaternD:T,qoffsetX:t,qoffsetY:n,qoffsetZ:r,dx:g,dy:_,dz:v,qfac:x}}(d);s.setFloat32(76,r.qfac,!0),s.setFloat32(80,n.preservePixDims?n.preservePixDims[0]:r.dx,!0),s.setFloat32(84,n.preservePixDims?n.preservePixDims[1]:r.dy,!0),s.setFloat32(88,n.preservePixDims?n.preservePixDims[2]:r.dz,!0),s.setFloat32(256,r.quaternB,!0),s.setFloat32(260,r.quaternC,!0),s.setFloat32(264,r.quaternD,!0),s.setFloat32(268,r.qoffsetX,!0),s.setFloat32(272,r.qoffsetY,!0),s.setFloat32(276,r.qoffsetZ,!0);for(let e=0;e<4;e++)s.setFloat32(280+e*4,d[e],!0);for(let e=0;e<4;e++)s.setFloat32(296+e*4,d[4+e],!0);for(let e=0;e<4;e++)s.setFloat32(312+e*4,d[8+e],!0)}else if(e&&!e.littleEndian){s.setInt16(252,e.qformCode,!0),s.setInt16(254,e.sformCode,!0),s.setFloat32(256,e.quaternB,!0),s.setFloat32(260,e.quaternC,!0),s.setFloat32(264,e.quaternD,!0),s.setFloat32(268,e.qoffsetX,!0),s.setFloat32(272,e.qoffsetY,!0),s.setFloat32(276,e.qoffsetZ,!0);for(let t=0;t<4;t++)s.setFloat32(280+t*4,e.stoXyz[t],!0);for(let t=0;t<4;t++)s.setFloat32(296+t*4,e.stoXyz[4+t],!0);for(let t=0;t<4;t++)s.setFloat32(312+t*4,e.stoXyz[8+t],!0)}return o[344]=110,o[345]=43,o[346]=49,o[347]=0,o[348]=0,o[349]=0,o[350]=0,o[351]=0,o.set(a,ce),o}var st=/* @__PURE__ */ new WeakMap;async function ct(e){let t=st.get(e);if(t!==void 0)return t;let n=new Uint8Array(e.byteLength);n.set(e);let r=await globalThis.crypto.subtle.digest(`SHA-256`,n.buffer),i=new Uint8Array(r,0,4),a=Array.from(i,e=>e.toString(16).padStart(2,`0`)).join(``);return st.set(e,a),a}var G=256,lt=G*G,K=G*lt,ut=.999,dt=.98;function en(e){let t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=o*d-s*u,m=-(a*d-s*l),h=a*u-o*l,g=t*p+n*m+r*h;if(!Number.isFinite(g)||Math.abs(g)<1e-12)throw Error(`Cannot conform volume: singular affine transform.`);let _=1/g,v=p*_,y=-(n*d-r*u)*_,b=(n*s-r*o)*_,x=m*_,S=(t*d-r*l)*_,C=-(t*s-r*a)*_,w=h*_,T=-(t*u-n*l)*_,E=(t*o-n*a)*_;return[v,y,b,-(v*i+y*c+b*f),x,S,C,-(x*i+S*c+C*f),w,T,E,-(w*i+T*c+E*f),0,0,0,1]}function tn(e,t){let n=Array(16);for(let r=0;r<3;r++){let i=r*4,a=e[i],o=e[i+1],s=e[i+2],c=e[i+3];n[i]=a*t[0]+o*t[4]+s*t[8],n[i+1]=a*t[1]+o*t[5]+s*t[9],n[i+2]=a*t[2]+o*t[6]+s*t[10],n[i+3]=a*t[3]+o*t[7]+s*t[11]+c}return n[12]=0,n[13]=0,n[14]=0,n[15]=1,n}function nn(e,t,n,r,i=!1){let a=e*.5,o=t*.5,s=n*.5,c=r[0]*a+r[1]*o+r[2]*s+r[3],l=r[4]*a+r[5]*o+r[6]*s+r[7],u=r[8]*a+r[9]*o+r[10]*s+r[11],d=G*.5;return i?[1,0,0,c-d,0,1,0,l-d,0,0,1,u-d,0,0,0,1]:[-1,0,0,c+d,0,0,1,l-d,0,-1,0,u+d,0,0,0,1]}function rn(e,t,n,r){if(e!==G||t!==G||n!==G)return!1;for(let e=0;e<3;e++){let t=e*4,n=Math.abs(r[t+3]);for(let i=0;i<3;i++)n+=Math.abs(r[t+i]-+(e===i))*(G-1);if(n>=.001)return!1}return!0}function q(e,t,n){let r=n*(e-t);return r<=0?0:r>=255?255:Math.fround(r)}function an(e,t,n,r,i,a){let o=n,s=!1;o<0&&100*a/t<2&&(o=0,s=!0);let c=Math.fround((r-o)/1e3);if(!(c>0))return{n:t,rawMin:n,rawMax:r,srcMin:o,nz:i,flooredNegative:s,binSize:0,hist:null};let l=1/c,u=/* @__PURE__ */ new Uint32Array(1e3);for(let n=0;n<t;n++){let t=Math.fround((e[n]-o)*l),r=t<=0?0:t>=999?999:t|0;u[r]++}return{n:t,rawMin:n,rawMax:r,srcMin:o,nz:i,flooredNegative:s,binSize:c,hist:u}}function on(e,t=ut){if(!e.hist||!(e.binSize>0))return{srcMin:e.srcMin,srcMax:e.rawMax,scale:1,flooredNegative:e.flooredNegative,degenerate:!0};let n=Math.max(0,Math.min(1,1-t)),r=e.n-Math.floor(n*e.nz),i=0,a=0;for(;a<999&&!((i+=e.hist[a])+e.hist[a+1]>=r);a++);let o=Math.fround(a*e.binSize+e.srcMin),s=e.srcMin===o?1:Math.fround(255/(o-e.srcMin));return{srcMin:e.srcMin,srcMax:o,scale:s,flooredNegative:e.flooredNegative,degenerate:!1}}function sn(e,t,n){if(n<=0)return[1,0];if(t===0){let t=Math.floor(e);return t>=0&&t<n?[0,G-1]:[1,0]}let r=-e/t,i=(n-e)/t;if(r>i){let e=r;r=i,i=e}let a=Math.max(0,Math.floor(r)-1),o=Math.min(G-1,Math.ceil(i)+1);for(;a<=o;){let r=Math.floor(a*t+e);if(r>=0&&r<n)break;a++}for(;o>=a;){let r=Math.floor(o*t+e);if(r>=0&&r<n)break;o--}return[a,o]}function cn(e,t,n,r,i,a,o,s,c){if(o<=0||s<=0||c<=0)return[1,0];let l=0,u=G-1;if(r===0){let t=Math.floor(e);if(t<0||t>=o)return[1,0]}else{let t=-e/r,n=(o-e)/r;if(t>n){let e=t;t=n,n=e}let i=Math.floor(t)-1,a=Math.ceil(n)+1;if(i>l&&(l=i),a<u&&(u=a),l>u)return[1,0]}if(i===0){let e=Math.floor(t);if(e<0||e>=s)return[1,0]}else{let e=-t/i,n=(s-t)/i;if(e>n){let t=e;e=n,n=t}let r=Math.floor(e)-1,a=Math.ceil(n)+1;if(r>l&&(l=r),a<u&&(u=a),l>u)return[1,0]}if(a===0){let e=Math.floor(n);if(e<0||e>=c)return[1,0]}else{let e=-n/a,t=(c-n)/a;if(e>t){let n=e;e=t,t=n}let r=Math.floor(e)-1,i=Math.ceil(t)+1;if(r>l&&(l=r),i<u&&(u=i),l>u)return[1,0]}for(;l<=u;){let u=Math.floor(l*r+e),d=Math.floor(l*i+t),f=Math.floor(l*a+n);if(u>=0&&u<o&&d>=0&&d<s&&f>=0&&f<c)break;l++}for(;u>=l;){let l=Math.floor(u*r+e),d=Math.floor(u*i+t),f=Math.floor(u*a+n);if(l>=0&&l<o&&d>=0&&d<s&&f>=0&&f<c)break;u--}return[l,u]}function ln(e,t,n,r,i,a,o,s,c){let l=0;s!==0&&(o?a.fill(1/255*s):(l=Math.min(255,Math.max(0,Math.round(s))))!==0&&a.fill(l));let u=i[0],d=i[1],f=i[2],p=i[3],m=i[4],h=i[5],g=i[6],_=i[7],v=i[8],y=i[9],b=i[10],x=i[11],S=t*n,C=t-1,w=n-1,T=r-1,E=0;if(!o&&m===0&&v===0){for(let n=0;n<G;n++){let r=n*lt,i=n*f+p,o=n*g+_,s=n*b+x;for(let n=0;n<G;n++){let l=n*h+o,f=Math.floor(l);if(f<0||f>=w)continue;let p=n*y+s,m=Math.floor(p);if(m<0||m>=T)continue;let g=n*d+i,[_,v]=sn(g,u,C);if(_>v)continue;let b=l-f,x=p-m,D=1-b,O=1-x,k=f*t+m*S,A=k+t,j=k+S,M=j+t,N=r+n*G+_;for(let t=_;t<=v;t++,N++){let n=t*u+g,r=Math.floor(n),i=n-r,o=1-i,s=e[k+r]*o+e[k+r+1]*i,l=e[A+r]*o+e[A+r+1]*i,d=e[j+r]*o+e[j+r+1]*i,f=e[M+r]*o+e[M+r+1]*i,p=Math.fround((s*D+l*b)*O+(d*D+f*b)*x),m=p<=0?0:p>=255?255:p+.5|0;a[N]=m,c[m]++}E+=v-_+1}}c[l]+=K-E}else if(!o&&u===0&&v===0){for(let n=0;n<G;n++){let r=n*lt,i=n*f+p,o=n*g+_,s=n*b+x;for(let n=0;n<G;n++){let l=n*d+i,u=Math.floor(l);if(u<0||u>=C)continue;let f=n*y+s,p=Math.floor(f);if(p<0||p>=T)continue;let g=n*h+o,[_,v]=sn(g,m,w);if(_>v)continue;let b=l-u,x=1-b,D=f-p,O=1-D,k=u+p*S,A=k+S,j=r+n*G+_;for(let n=_;n<=v;n++,j++){let r=n*m+g,i=Math.floor(r),o=r-i,s=1-o,l=i*t,u=k+l,d=A+l,f=e[u]*x+e[u+1]*b,p=e[u+t]*x+e[u+t+1]*b,h=e[d]*x+e[d+1]*b,_=e[d+t]*x+e[d+t+1]*b,v=Math.fround((f*s+p*o)*O+(h*s+_*o)*D),y=v<=0?0:v>=255?255:v+.5|0;a[j]=y,c[y]++}E+=v-_+1}}c[l]+=K-E}else if(!o&&u===0&&m===0){for(let n=0;n<G;n++){let r=n*lt,i=n*f+p,o=n*g+_,s=n*b+x;for(let n=0;n<G;n++){let l=n*d+i,u=Math.floor(l);if(u<0||u>=C)continue;let f=n*h+o,p=Math.floor(f);if(p<0||p>=w)continue;let m=n*y+s,[g,_]=sn(m,v,T);if(g>_)continue;let b=l-u,x=1-b,D=f-p,O=1-D,k=u+p*t,A=k+t,j=r+n*G+g;for(let t=g;t<=_;t++,j++){let n=t*v+m,r=Math.floor(n),i=n-r,o=1-i,s=r*S,l=s+S,u=e[k+s]*x+e[k+s+1]*b,d=e[A+s]*x+e[A+s+1]*b,f=e[k+l]*x+e[k+l+1]*b,p=e[A+l]*x+e[A+l+1]*b,h=Math.fround((u*O+d*D)*o+(f*O+p*D)*i),g=h<=0?0:h>=255?255:h+.5|0;a[j]=g,c[g]++}E+=_-g+1}}c[l]+=K-E}else{for(let n=0;n<G;n++){let r=n*lt,i=n*f+p,s=n*g+_,l=n*b+x;for(let n=0;n<G;n++){let f=n*d+i,p=n*h+s,g=n*y+l,[_,b]=cn(f,p,g,u,m,v,C,w,T);if(_>b)continue;let x=r+n*G+_;for(let n=_;n<=b;n++,x++){let r=n*u+f,i=n*m+p,s=n*v+g,l=Math.floor(r),d=Math.floor(i),h=Math.floor(s),_=r-l,y=i-d,b=s-h,C=1-_,w=1-y,T=1-b,E=l+d*t+h*S,D=e[E]*C+e[E+1]*_,O=e[E+t]*C+e[E+t+1]*_,k=e[E+S]*C+e[E+S+1]*_,A=e[E+t+S]*C+e[E+t+S+1]*_,j=(D*w+O*y)*T+(k*w+A*y)*b;if(o)a[x]=j<=0?0:j>=255?1:j*.00392156862745098;else{let e=Math.fround(j),t=e<=0?0:e>=255?255:e+.5|0;a[x]=t,c[t]++}}E+=b-_+1}}o||(c[l]+=K-E)}}var un=/* @__PURE__ */ new Uint32Array(1024),dn=/* @__PURE__ */ new Uint16Array(65536);function er(e,t,n,r){let i=0;for(let a=t;a<n;a++){let t=e[a];t===0?i++:(r[t&255]++,r[256+(t>>>8&255)]++,r[512+(t>>>16&255)]++,r[768+(t>>>24)]++)}return i}function tr(e,t,n,r){let i=0;for(let a=t;a<n;a++){let t=e[a];t===0?i++:(r[t&65535]++,r[t>>>16]++)}return i}function nr(e,t,n,r,i){for(let a=r;a<i;a++){let r=e[a];r!==0&&(t[a]=(n[r&65535]|n[r>>>16]<<16)>>>0)}}function rr(e,t,n,r,i){for(let a=r;a<i;a++){let r=e[a];t[a]=(n[r&65535]|n[r>>>16]<<16)>>>0}}function ir({img:e,datatypeCode:t,dims:n,affine:r,sclSlope:i=1,sclInter:a=0,toRAS:o=!1,isLinear:s=!0,asFloat32:c=!1,fHigh:l=ut,inferenceFHigh:u=null,ct:d=!1,comply:f=!1,rejectConstant:p=!1}){let m=n[1]|0,h=n[2]|0,g=n[3]|0;if(m<1||h<1||g<1)throw Error(`Invalid input volume dimensions: [${m}, ${h}, ${g}]`);let _=Array.isArray(r[0])?r.flat():Array.from(r);if(!function(e){if(!e||e.length<16)return!1;for(let t=0;t<16;t++)if(!Number.isFinite(e[t]))return!1;return Math.abs(e[0]*(e[5]*e[10]-e[6]*e[9])-e[1]*(e[4]*e[10]-e[6]*e[8])+e[2]*(e[4]*e[9]-e[5]*e[8]))>=1e-6}(_))throw Error(`Cannot conform volume: invalid or singular affine matrix.`);let v=function(e,t){if(!(e instanceof ArrayBuffer))return e;switch(t){case 2:return new Uint8Array(e);case 4:return new Int16Array(e);case 8:return new Int32Array(e);case 16:return new Float32Array(e);case 64:return new Float64Array(e);case 256:return new Int8Array(e);case 512:return new Uint16Array(e);case 768:return new Uint32Array(e);case 1024:return new BigInt64Array(e);case 1280:return new BigUint64Array(e);default:return new Float32Array(e)}}(e,t),y=m*h*g;if(!v||v.length<y)throw Error(`Input buffer length (${v?v.length:0}) is smaller than ${m}x${h}x${g}`);let b=Number.isFinite(i)&&i!==0,x=b?i:1,S=b&&Number.isFinite(a)?a:0,C=v instanceof Uint8Array||v instanceof Uint8ClampedArray||v instanceof Int8Array,w=v instanceof Uint16Array||v instanceof Int16Array;if(!f&&(C&&y>=256||w&&y>=16384)){let e=C?256:65536,t=v instanceof Int8Array||v instanceof Int16Array,n=e>>1,r=C?v instanceof Uint8Array?v:new Uint8Array(v.buffer,v.byteOffset,y):v instanceof Uint16Array?v:new Uint16Array(v.buffer,v.byteOffset,y),i=C?function(e,t){let n=/* @__PURE__ */ new Uint32Array(256),r=0;if(!(e.byteOffset&3)&&t>=64){un.fill(0);let i=t>>>2,a=new Uint32Array(e.buffer,e.byteOffset,i),o=0;for(let e=0;e<i;e+=16384)o+=er(a,e,e+16384<i?e+16384:i,un);for(let e=0;e<256;e++)n[e]=un[e]+un[256+e]+un[512+e]+un[768+e];n[0]+=o*4,r=i<<2}for(;r<t;r++)n[e[r]]++;return n}(r,y):function(e,t){let n=/* @__PURE__ */ new Uint32Array(65536),r=0;if(!(e.byteOffset&3)&&t>=64){let i=t>>>1,a=new Uint32Array(e.buffer,e.byteOffset,i),o=0;for(let e=0;e<i;e+=16384)o+=tr(a,e,e+16384<i?e+16384:i,n);n[0]+=o*2,r=i<<1}for(;r<t;r++)n[e[r]]++;return n}(r,y),a=new Float32Array(e),f=0,b=1/0,w=-1/0,T=1/0,E=-1/0,D=0,O=0;for(let r=0;r<e;r++){let o=i[r];if(o===0)continue;let s=t&&r>=n?r-e:r,c=s*x+S,l;if(Number.isFinite(c)?(f+=o,s<b&&(b=s),s>w&&(w=s),l=Math.fround(c),Number.isFinite(l)||(l=0)):l=0,d){let e=(l>-1e3?l:-1e3)+1e3,t=e-900;l=Math.fround(e+(t<=0?0:t>=200?200:t)*9)}a[r]=l,l<T&&(T=l),l>E&&(E=l),(l>=1e-15||l<=-1e-15)&&(D+=o),l<0&&(O+=o)}if(f===0)throw Error(p?`brainchop-core: input has no finite voxels`:`Input volume contains no finite voxel values.`);if(p&&b===w)throw Error(`brainchop-core: input image is constant (all ${f} finite voxels equal ${b}; zero contrast)`);let k=T,A=!1;k<0&&100*O/y<2&&(k=0,A=!0);let j=Math.fround((E-k)/1e3),M=null;if(j>0){M=/* @__PURE__ */ new Uint32Array(1e3);let t=1/j;for(let n=0;n<e;n++){let e=i[n];if(e===0)continue;let r=Math.fround((a[n]-k)*t),o=r<=0?0:r>=999?999:r|0;M[o]+=e}}let N={n:y,rawMin:T,rawMax:E,srcMin:k,nz:D,flooredNegative:A,binSize:j>0?j:0,hist:M},P=on(N,l),F=u!=null&&!c?on(N,u):null,I=!(!F||P.degenerate||F.scale===P.scale),L=nn(m,h,g,_,o),R=tn(en(_),L),z=rn(m,h,g,R);return{mode:`lut`,raw:v,codeView:r,codeHist:i,codeToVal:a,numCodes:e,nx:m,ny:h,nz:g,nvox:y,slope:x,inter:S,hasScaling:x!==1||S!==0,ct:d,comply:!1,isLinear:s,asFloat32:c,inferenceFHigh:u,stats:N,displayInfo:P,inferInfo:F,needDualOutput:I,outAffine:L,outToIn:R,sameGrid:z}}let T=new Float32Array(y),E=v instanceof BigInt64Array||v instanceof BigUint64Array,D=0,O=1/0,k=-1/0,A=1/0,j=-1/0,M=0,N=0;if(E)for(let e=0;e<y;e++){let t=Number(v[e]),n=t*x+S,r=0;if(Number.isFinite(n)&&(D++,t<O&&(O=t),t>k&&(k=t),r=Math.fround(n),Number.isFinite(r)||(r=0)),d){let e=(r>-1e3?r:-1e3)+1e3,t=e-900;r=Math.fround(e+(t<=0?0:t>=200?200:t)*9)}T[e]=r,r<A&&(A=r),r>j&&(j=r),(r>=1e-15||r<=-1e-15)&&M++,r<0&&N++}else if(x===1&&S===0)for(let e=0;e<y;e++){let t=v[e],n=0;if(Number.isFinite(t)&&(D++,t<O&&(O=t),t>k&&(k=t),n=Math.fround(t),Number.isFinite(n)||(n=0)),d){let e=(n>-1e3?n:-1e3)+1e3,t=e-900;n=Math.fround(e+(t<=0?0:t>=200?200:t)*9)}T[e]=n,n<A&&(A=n),n>j&&(j=n),(n>=1e-15||n<=-1e-15)&&M++,n<0&&N++}else for(let e=0;e<y;e++){let t=v[e],n=t*x+S,r=0;if(Number.isFinite(n)&&(D++,t<O&&(O=t),t>k&&(k=t),r=Math.fround(n),Number.isFinite(r)||(r=0)),d){let e=(r>-1e3?r:-1e3)+1e3,t=e-900;r=Math.fround(e+(t<=0?0:t>=200?200:t)*9)}T[e]=r,r<A&&(A=r),r>j&&(j=r),(r>=1e-15||r<=-1e-15)&&M++,r<0&&N++}if(D===0)throw Error(p?`brainchop-core: input has no finite voxels`:`Input volume contains no finite voxel values.`);if(p&&O===k)throw Error(`brainchop-core: input image is constant (all ${D} finite voxels equal ${O}; zero contrast)`);if(f){(function(e){let t=e.length;if(t===0)return;let n=1/0,r=0;for(let i=0;i<t;i++){let t=e[i];Number.isFinite(t)||(t=0,e[i]=0),t<n&&(n=t),t<0&&r++}n<0&&100*r/t<2&&(n=0);for(let r=0;r<t;r++){let t=e[r]-n;e[r]=t<=0?0:t>=255?255:Math.fround(t)}})(T);let e=nn(m,h,g,_,!0),t=tn(en(_),e);if(!rn(m,h,g,t)){let e=new Float32Array(K),n=T[0];for(let e=1;e<T.length;e++)T[e]<n&&(n=T[e]);n!==0&&e.fill(n);let r=t[0],i=t[1],a=t[2],o=t[3],s=t[4],c=t[5],l=t[6],u=t[7],d=t[8],f=t[9],p=t[10],_=t[11],v=m*h,y=m-1,b=h-1,x=g-1;for(let t=0;t<G;t++){let n=t*lt,h=t*a+o,g=t*l+u,S=t*p+_;for(let t=0;t<G;t++){let a=t*i+h,o=t*c+g,l=t*f+S,[u,p]=cn(a,o,l,r,s,d,y,b,x);if(u>p)continue;let _=n+t*G+u;for(let t=u;t<=p;t++,_++){let n=t*r+a,i=t*s+o,c=t*d+l,u=Math.floor(n),f=Math.floor(i),p=Math.floor(c),h=n-u,g=i-f,y=c-p,b=1-h,x=1-g,S=1-y,C=u+f*m+p*v,w=T[C]*b+T[C+1]*h,E=T[C+m]*b+T[C+m+1]*h,D=T[C+v]*b+T[C+v+1]*h,O=T[C+m+v]*b+T[C+m+v+1]*h;e[_]=(w*x+E*g)*S+(D*x+O*g)*y}}}T=e}g=h=m=G,_=e}let P=f?function(e){let t=e.length;if(t===0)return{n:0,rawMin:0,rawMax:0,srcMin:0,nz:0,flooredNegative:!1,binSize:0,hist:null};let n=1/0,r=-1/0,i=0,a=0;for(let o=0;o<t;o++){let t=e[o];Number.isFinite(t)||(t=0,e[o]=0),t<n&&(n=t),t>r&&(r=t),(t>=1e-15||t<=-1e-15)&&i++,t<0&&a++}return an(e,t,n,r,i,a)}(T):an(T,y,A,j,M,N),F=on(P,l),I=u!=null&&!c?on(P,u):null,L=!(!I||F.degenerate||I.scale===F.scale),R=nn(m,h,g,_,o),z=tn(en(_),R),B=rn(m,h,g,z);return{mode:`float`,vol:T,nx:m,ny:h,nz:g,nvox:T.length,slope:1,inter:0,hasScaling:!1,ct:!1,comply:f,isLinear:s,asFloat32:c,inferenceFHigh:u,stats:P,displayInfo:F,inferInfo:I,needDualOutput:L,outAffine:R,outToIn:z,sameGrid:B}}function ar(e,t,n,r,i,a,o){let s={img:e,hist:r,dims:[3,G,G,G,1,1,1,1],pixDims:[1,1,1,1,1,0,0,0],affine:t,datatypeCode:n?16:2,bitsPerVoxel:n?32:8,sclSlope:1,sclInter:0,calMin:0,calMax:0};return i!=null&&(s.inferenceImg=a,s.inferenceHist=o),s}function or(e){return function(e){let{nx:t,ny:n,nz:r,isLinear:i,asFloat32:a,inferenceFHigh:o,stats:s,displayInfo:c,inferInfo:l,needDualOutput:u,outAffine:d,outToIn:f,sameGrid:p}=e,m=a?new Float32Array(K):new Uint8Array(K),h=a?null:/* @__PURE__ */ new Uint32Array(256),g=null,_=null;if(e.mode===`lut`&&!u){let{codeView:s,codeHist:l,codeToVal:u,numCodes:g}=e,_=1/0;if(c.degenerate)for(let e=0;e<g;e++){if(l[e]===0)continue;let t=u[e],n=t<=0?0:t>=255?255:t;u[e]=n,n<_&&(_=n)}else{let e=c.srcMin,t=c.scale;for(let n=0;n<g;n++){if(l[n]===0)continue;let r=t*(u[n]-e),i=r<=0?0:r>=255?255:Math.fround(r);u[n]=i,i<_&&(_=i)}}if(Number.isFinite(_)||(_=0),p){if(a){let e=new Float32Array(g);for(let t=0;t<g;t++)l[t]!==0&&(e[t]=u[t]*(1/255));for(let t=0;t<K;t++)m[t]=e[s[t]]}else{let t=new Uint8Array(g),n=g===256&&!(e.raw instanceof Int8Array);for(let e=0;e<g;e++){let r=l[e];if(r===0)continue;let i=u[e],a=i<=0?0:i>=255?255:Math.round(i);t[e]=a,h[a]+=r,a!==e&&(n=!1)}n?m.set(s.subarray(0,K)):g===256?function(e,t,n,r){let i=0;if(!(e.byteOffset&3)&&!(t.byteOffset&3)&&r>=65536){for(let e=0;e<256;e++){let t=n[e]<<8,r=e<<8;for(let e=0;e<256;e++)dn[r+e]=t|n[e]}let a=r>>>2,o=new Uint32Array(e.buffer,e.byteOffset,a),s=new Uint32Array(t.buffer,t.byteOffset,a);if(n[0]===0)for(let e=0;e<a;e+=16384)nr(o,s,dn,e,e+16384<a?e+16384:a);else for(let e=0;e<a;e+=16384)rr(o,s,dn,e,e+16384<a?e+16384:a);i=a<<2}for(;i<r;i++)t[i]=n[e[i]]}(s,m,t,K):function(e,t,n,r){for(let i=0;i<r;i+=16384){let a=i+16384<r?i+16384:r;for(let r=i;r<a;r++)t[r]=n[e[r]]}}(s,m,t,K)}}else if(i){if(a||e.nvox<=4194304){let i=new Float32Array(e.nvox);for(let t=0;t<e.nvox;t++)i[t]=u[s[t]];ln(i,t,n,r,f,m,a,_,h)}else{let e=s,i=u,a=t,o=n,c=r,l=f,d=_,p=h,g=Math.min(255,Math.max(0,Math.round(d)));g!==0&&m.fill(g);let v=l[0],y=l[1],b=l[2],x=l[3],S=l[4],C=l[5],w=l[6],T=l[7],E=l[8],D=l[9],O=l[10],k=l[11],A=a*o,j=a-1,M=o-1,N=c-1,P=0;for(let t=0;t<G;t++){let n=t*lt,r=t*b+x,o=t*w+T,s=t*O+k;for(let t=0;t<G;t++){let c=t*y+r,l=t*C+o,u=t*D+s,[d,f]=cn(c,l,u,v,S,E,j,M,N);if(d>f)continue;let h=n+t*G+d;for(let t=d;t<=f;t++,h++){let n=t*v+c,r=t*S+l,o=t*E+u,s=Math.floor(n),d=Math.floor(r),f=Math.floor(o),g=n-s,_=r-d,y=o-f,b=1-g,x=1-_,C=1-y,w=s+d*a+f*A,T=i[e[w]]*b+i[e[w+1]]*g,D=i[e[w+a]]*b+i[e[w+a+1]]*g,O=i[e[w+A]]*b+i[e[w+A+1]]*g,k=i[e[w+a+A]]*b+i[e[w+a+A+1]]*g,j=(T*x+D*_)*C+(O*x+k*_)*y,M=Math.fround(j),N=M<=0?0:M>=255?255:M+.5|0;m[h]=N,p[N]++}P+=f-d+1}}p[g]+=K-P}}else{let e=0;_!==0&&(a?m.fill(1/255*_):(e=Math.min(255,Math.max(0,Math.round(_))))!==0&&m.fill(e));let i=f[0],o=f[1],c=f[2],l=f[3],d=f[4],p=f[5],g=f[6],v=f[7],y=f[8],b=f[9],x=f[10],S=f[11],C=t*n,w=0,T=0;for(let e=0;e<G;e++){let f=e*c+l,_=e*g+v,E=e*x+S;for(let e=0;e<G;e++){let c=e*o+f,l=e*p+_,g=e*b+E;for(let e=0;e<G;e++,w++){let o=Math.round(e*i+c),f=Math.round(e*d+l),p=Math.round(e*y+g);if(o<0||f<0||p<0||o>=t||f>=n||p>=r)continue;let _=u[s[o+f*t+p*C]];if(a)m[w]=_<=0?0:_>=255?1:_*.00392156862745098;else{let e=_<=0?0:_>=255?255:Math.floor(_+.5);m[w]=e,h[e]++}T++}}}a||(h[e]+=K-T)}return ar(m,d,a,h,o,null,null)}let v=e.vol;if(!v){v=new Float32Array(e.nvox);let{codeView:t,codeToVal:n}=e;for(let r=0;r<e.nvox;r++)v[r]=n[t[r]]}if(u){g=new Uint8Array(K),_=/* @__PURE__ */ new Uint32Array(256);let e=c.srcMin,a=c.scale,o=l.scale;if(p)for(let t=0;t<K;t++){let n=v[t],r=q(n,e,a),i=r<=0?0:r>=255?255:Math.round(r);m[t]=i,h[i]++;let s=q(n,e,o),c=s<=0?0:s>=255?255:Math.round(s);g[t]=c,_[c]++}else{let c=q(s.rawMin,e,a),l=c===0?0:Math.min(255,Math.max(0,Math.round(c)));l!==0&&m.fill(l);let u=q(s.rawMin,e,o),d=u===0?0:Math.min(255,Math.max(0,Math.round(u)));d!==0&&g.fill(d);let p=f[0],y=f[1],b=f[2],x=f[3],S=f[4],C=f[5],w=f[6],T=f[7],E=f[8],D=f[9],O=f[10],k=f[11],A=t*n,j=t-1,M=n-1,N=r-1,P=0;if(i)for(let n=0;n<G;n++){let r=n*lt,i=n*b+x,s=n*w+T,c=n*O+k;for(let n=0;n<G;n++){let l=n*y+i,u=n*C+s,d=n*D+c,[f,b]=cn(l,u,d,p,S,E,j,M,N);if(f>b)continue;let x=r+n*G+f;for(let n=f;n<=b;n++,x++){let r=n*p+l,i=n*S+u,s=n*E+d,c=Math.floor(r),f=Math.floor(i),y=Math.floor(s),b=c+f*t+y*A,C=v[b],w=v[b+1],T=v[b+t],D=v[b+t+1],O=v[b+A],k=v[b+A+1],j=v[b+t+A],M=v[b+t+A+1];if(C<=e&&w<=e&&T<=e&&D<=e&&O<=e&&k<=e&&j<=e&&M<=e){m[x]=0,g[x]=0,h[0]++,_[0]++;continue}let N=r-c,P=i-f,F=s-y,I=1-N,L=1-P,R=1-F,z=q(C,e,a)*I+q(w,e,a)*N,B=q(T,e,a)*I+q(D,e,a)*N,ee=q(O,e,a)*I+q(k,e,a)*N,te=q(j,e,a)*I+q(M,e,a)*N,ne=Math.fround((z*L+B*P)*R+(ee*L+te*P)*F),re=ne<=0?0:ne>=255?255:ne+.5|0;m[x]=re,h[re]++;let ie=q(C,e,o)*I+q(w,e,o)*N,V=q(T,e,o)*I+q(D,e,o)*N,ae=q(O,e,o)*I+q(k,e,o)*N,oe=q(j,e,o)*I+q(M,e,o)*N,se=Math.fround((ie*L+V*P)*R+(ae*L+oe*P)*F),H=se<=0?0:se>=255?255:se+.5|0;g[x]=H,_[H]++}P+=b-f+1}}else{let i=0;for(let s=0;s<G;s++){let c=s*b+x,l=s*w+T,u=s*O+k;for(let s=0;s<G;s++){let d=s*y+c,f=s*C+l,b=s*D+u;for(let s=0;s<G;s++,i++){let c=Math.round(s*p+d),l=Math.round(s*S+f),u=Math.round(s*E+b);if(c<0||l<0||u<0||c>=t||l>=n||u>=r)continue;let y=v[c+l*t+u*A],x=q(y,e,a),C=x<=0?0:x>=255?255:x+.5|0;m[i]=C,h[C]++;let w=q(y,e,o),T=w<=0?0:w>=255?255:w+.5|0;g[i]=T,_[T]++,P++}}}}h[l]+=K-P,_[d]+=K-P}}else{let e=function(e,t){let n=e.length,r=1/0;if(t.degenerate){for(let t=0;t<n;t++){let n=e[t],i=n<=0?0:n>=255?255:n;e[t]=i,i<r&&(r=i)}return n>0?r:0}let{srcMin:i,scale:a}=t;for(let t=0;t<n;t++){let n=a*(e[t]-i),o=n<=0?0:n>=255?255:n;e[t]=o,o<r&&(r=o)}return n>0?Math.fround(r):0}(v,c);if(p){if(a)for(let e=0;e<K;e++)m[e]=v[e]*(1/255);else for(let e=0;e<K;e++){let t=v[e],n=t<=0?0:t>=255?255:Math.round(t);m[e]=n,h[n]++}}else if(i)ln(v,t,n,r,f,m,a,e,h);else{let i=0;e!==0&&(a?m.fill(1/255*e):(i=Math.min(255,Math.max(0,Math.round(e))))!==0&&m.fill(i));let o=f[0],s=f[1],c=f[2],l=f[3],u=f[4],d=f[5],p=f[6],g=f[7],_=f[8],y=f[9],b=f[10],x=f[11],S=t*n,C=0,w=0;for(let e=0;e<G;e++){let i=e*c+l,f=e*p+g,T=e*b+x;for(let e=0;e<G;e++){let c=e*s+i,l=e*d+f,p=e*y+T;for(let e=0;e<G;e++,C++){let i=Math.round(e*o+c),s=Math.round(e*u+l),d=Math.round(e*_+p);if(i<0||s<0||d<0||i>=t||s>=n||d>=r)continue;let f=v[i+s*t+d*S];if(a)m[C]=f<=0?0:f>=255?1:f*.00392156862745098;else{let e=f<=0?0:f>=255?255:Math.floor(f+.5);m[C]=e,h[e]++}w++}}}a||(h[i]+=K-w)}}return ar(m,d,a,h,o,g,_)}(ir(e))}function sr(e){let t=Array.isArray(e[0])?[e[0][0],e[0][1],e[0][2],e[0][3],e[1][0],e[1][1],e[1][2],e[1][3],e[2][0],e[2][1],e[2][2],e[2][3],0,0,0,1]:e,n=t[0],r=t[1],i=t[2],a=t[3],o=t[4],s=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],p=t[11],m=s*f-c*d,h=-(o*f-c*u),g=o*d-s*u,_=n*m+r*h+i*g;if(!Number.isFinite(_)||Math.abs(_)<1e-12)return null;let v=1/_,y=m*v,b=-(r*f-i*d)*v,x=(r*c-i*s)*v,S=h*v,C=(n*f-i*u)*v,w=-(n*c-i*o)*v,T=g*v,E=-(n*d-r*u)*v,D=(n*s-r*o)*v;return[y,b,x,-(y*a+b*l+x*p),S,C,w,-(S*a+C*l+w*p),T,E,D,-(T*a+E*l+D*p),0,0,0,1]}function cr(e,t){let n=Array.isArray(e[0])?e.flat():e,r=Array.isArray(t[0])?t.flat():t,i=Array(16);for(let e=0;e<3;e++){let t=e*4,a=n[t],o=n[t+1],s=n[t+2],c=n[t+3];i[t]=a*r[0]+o*r[4]+s*r[8],i[t+1]=a*r[1]+o*r[5]+s*r[9],i[t+2]=a*r[2]+o*r[6]+s*r[10],i[t+3]=a*r[3]+o*r[7]+s*r[11]+c}return i[12]=0,i[13]=0,i[14]=0,i[15]=1,i}var lr={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function ur(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=0,m=f-1;if(Math.abs(r)<1e-12){if(e<o||e>s)return[1,0]}else{let t=(o-e)/r,n=(s-e)/r;if(t>n){let e=t;t=n,n=e}let i=Math.ceil(t),a=Math.floor(n);if(i>p&&(p=i),a<m&&(m=a),p>m)return[1,0]}if(Math.abs(i)<1e-12){if(t<c||t>l)return[1,0]}else{let e=(c-t)/i,n=(l-t)/i;if(e>n){let t=e;e=n,n=t}let r=Math.ceil(e),a=Math.floor(n);if(r>p&&(p=r),a<m&&(m=a),p>m)return[1,0]}if(Math.abs(a)<1e-12){if(n<u||n>d)return[1,0]}else{let e=(u-n)/a,t=(d-n)/a;if(e>t){let n=e;e=t,t=n}let r=Math.ceil(e),i=Math.floor(t);if(r>p&&(p=r),i<m&&(m=i),p>m)return[1,0]}return[p,m]}function dr({srcImg:e,srcDims:t,srcAffine:n,dstDims:r,dstAffine:i,isLabel:a,isProbability:o=!1,dstTypedArrayKind:s=`Uint8Array`,labelOutputType:c=`int16`,labelLut:l=null}){let[u,d,f]=r,[p,m,h]=t,g=Array.isArray(i[0])?i:[i.slice(0,4),i.slice(4,8),i.slice(8,12),[0,0,0,1]],_=sr(n);if(!_)throw Error(`Segmentation affine is not invertible`);let v=e=>((e,t)=>[e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3],e[4]*t[0]+e[5]*t[1]+e[6]*t[2]+e[7],e[8]*t[0]+e[9]*t[1]+e[10]*t[2]+e[11]])(_,((e,t)=>[e[0][0]*t[0]+e[0][1]*t[1]+e[0][2]*t[2]+e[0][3],e[1][0]*t[0]+e[1][1]*t[1]+e[1][2]*t[2]+e[1][3],e[2][0]*t[0]+e[2][1]*t[1]+e[2][2]*t[2]+e[2][3]])(g,e)),y=v([0,0,0]),b=v([1,0,0]).map((e,t)=>e-y[t]),x=v([0,1,0]).map((e,t)=>e-y[t]),S=v([0,0,1]).map((e,t)=>e-y[t]),C=u*d*f,w=u*d,T=p*m,E=b[0],D=b[1],O=b[2],k=x[0],A=x[1],j=x[2],M=S[0],N=S[1],P=S[2],F=y[0],I=y[1],L=y[2],R=(t,n,r)=>t>=0&&t<p&&n>=0&&n<m&&r>=0&&r<h?e[t+n*p+r*T]:0,{minX:z,maxX:B,minY:ee,maxY:te,minZ:ne,maxZ:re}=function(e,t,n,r,i){let a=t,o=-1,s=n,c=-1,l=r,u=-1;if((e instanceof Uint8Array||e instanceof Uint8ClampedArray)&&!(e.byteOffset&3)&&!(t&3)&&e.byteLength>=i*r){let d=new Uint32Array(e.buffer,e.byteOffset,i*r>>>2),f=t>>>2,p=f*n;for(let e=0;e<r;e++){let t=!1,r=e*p;for(let e=0;e<n;e++){let n=!1,i=r+e*f;for(let e=0;e<f;e++)if(d[i+e]!==0){n=!0;let t=e<<2;t<a&&(a=t),t+3>o&&(o=t+3)}n&&(t=!0,e<s&&(s=e),e>c&&(c=e))}t&&(e<l&&(l=e),e>u&&(u=e))}o>=t&&(o=t-1)}else for(let d=0;d<r;d++){let r=!1,f=d*i;for(let i=0;i<n;i++){let n=!1,l=f+i*t;for(let r=0;r<t;r++)e[l+r]!==0&&(n=!0,r<a&&(a=r),r>o&&(o=r));n&&(r=!0,i<s&&(s=i),i>c&&(c=i))}r&&(d<l&&(l=d),d>u&&(u=d))}return{minX:a,maxX:o,minY:s,maxY:c,minZ:l,maxZ:u}}(e,p,m,h,T),ie=B>=z;if(a){let t=e=>{let t=Math.sqrt(e[0]*e[0]+e[1]*e[1]+e[2]*e[2]);if(t<=1.5001)return[0];let n=t<=3.5001?4:t<=5.5001?6:8,r=Array(n);for(let e=0;e<n/2;e++){let t=(e+.5)/n;r[2*e]=-t,r[2*e+1]=t}return r},n=t(b),r=t(x),i=t(S),a=n.length*r.length*i.length,o=c===`uint8`?new Uint8Array(C):new Int16Array(C),s=l?l.length:0,g=l&&s>0?l[0]:0;g!==0&&o.fill(g);let _=0,v=0;if(a===1){if(ie){let t=16384,n=z-1,r=B+1,i=ee-1,a=te+1,c=ne-1,g=re+1,y=p-1,b=m-1,x=h-1,S=/* @__PURE__ */ new Float64Array(8),C=/* @__PURE__ */ new Float64Array(8),ie=/* @__PURE__ */ new Float64Array(8),V=/* @__PURE__ */ new Float64Array(8);for(let z=0;z<f;z++){let f=z*w,B=F+z*M,ee=I+z*N,te=L+z*P;for(let w=0;w<d;w++){let d=B+w*k,M=ee+w*A,N=te+w*j,[P,F]=ur(d,M,N,E,D,O,n,r,i,a,c,g,u);if(P>F)continue;let I=f+w*u+P;for(let n=P;n<=F;n++,I++){let r=d+n*E,i=M+n*D,a=N+n*O,c=Math.floor(r),u=Math.floor(i),f=Math.floor(a),g,w,k,A,j,P,F,L,z;if(!(c<-1||u<-1||f<-1||c>=p||u>=m||f>=h)){if(v++,c>=0&&c<y&&u>=0&&u<b&&f>=0&&f<x){let t=c+u*p+f*T;g=e[t],w=e[t+1],k=e[t+p],A=e[t+p+1],j=e[t+T],P=e[t+T+1],F=e[t+T+p],L=e[t+T+p+1]}else g=R(c,u,f),w=R(c+1,u,f),k=R(c,u+1,f),A=R(c+1,u+1,f),j=R(c,u,f+1),P=R(c+1,u,f+1),F=R(c,u+1,f+1),L=R(c+1,u+1,f+1);if(g===w&&g===k&&g===A&&g===j&&g===P&&g===F&&g===L)z=g;else{let e=r-c,n=i-u,o=a-f,s=Math.floor(e*t+.5),l=Math.floor(n*t+.5),d=Math.floor(o*t+.5);if(s<0?s=0:s>t&&(s=t),l<0?l=0:l>t&&(l=t),d<0?d=0:d>t&&(d=t),(s|l|d)===0)z=g;else{let r=t-s,i=t-l,a=t-d,c=r*i,u=s*i,f=r*l,p=s*l;S[0]=g,S[1]=w,S[2]=k,S[3]=A,S[4]=j,S[5]=P,S[6]=F,S[7]=L,C[0]=c*a,C[1]=u*a,C[2]=f*a,C[3]=p*a,C[4]=c*d,C[5]=u*d,C[6]=f*d,C[7]=p*d;let m=e>=.5|(n>=.5?2:0)|(o>=.5?4:0);ie[0]=S[m],V[0]=C[m];let h=1;for(let e=0;e<8;e++){if(e===m)continue;let t=C[e];if(t===0)continue;let n=S[e],r=0;for(;r<h&&ie[r]!==n;)r++;r===h?(ie[h]=n,V[h]=t,h++):V[r]+=t}let _=0,v=V[0];for(let e=1;e<h;e++)V[e]>v&&(v=V[e],_=e);z=ie[_]}}l&&z>=0&&z<s&&(z=l[z]),z>_&&(_=z),o[I]=z}}}}}}else if(ie){let t=new Float64Array(a),c=new Float64Array(a),g=new Float64Array(a),y=0,b=0,x=0,S=0;for(let e=0;e<n.length;e++){let a=n[e];for(let e=0;e<r.length;e++){let n=r[e];for(let e=0;e<i.length;e++,S++){let r=i[e],o=a*E+n*k+r*M,s=a*D+n*A+r*N,l=a*O+n*j+r*P;t[S]=o,c[S]=s,g[S]=l;let u=Math.abs(o),d=Math.abs(s),f=Math.abs(l);u>y&&(y=u),d>b&&(b=d),f>x&&(x=f)}}}let C=z-y-.75,R=B+y+.75,ie=ee-b-.75,V=te+b+.75,ae=ne-x-.75,oe=re+x+.75,se=new Int32Array(a),H=new Int32Array(a);for(let n=0;n<f;n++){let r=n*w;for(let i=0;i<d;i++){let d=F+i*k+n*M,f=I+i*A+n*N,S=L+i*j+n*P,[w,ce]=ur(d,f,S,E,D,O,C,R,ie,V,ae,oe,u);if(w>ce)continue;let U=d,le=f,W=S;for(let e=0;e<w;e++)U+=E,le+=D,W+=O;let ue=r+i*u+w;for(let n=w;n<=ce;n++,ue++){let n=Math.floor(U-y+.5),r=Math.floor(U+y+.5),i=Math.floor(le-b+.5),u=Math.floor(le+b+.5),d=Math.floor(W-x+.5),f=Math.floor(W+x+.5);if(r<z||n>B||u<ee||i>te||f<ne||d>re){U+=E,le+=D,W+=O;continue}v++;let S,C=n>=0&&r<p&&i>=0&&u<m&&d>=0&&f<h;if(C&&r-n<=2&&u-i<=2&&f-d<=2){let o=e[n+i*p+d*T],s=!0;e:for(let t=d;t<=f;t++){let a=t*T;for(let t=i;t<=u;t++){let i=a+t*p;for(let t=n;t<=r;t++)if(e[i+t]!==o){s=!1;break e}}}if(s)S=o;else{let n=0;for(let r=0;r<a;r++){let i=Math.floor(U+t[r]+.5),a=Math.floor(le+c[r]+.5),o=Math.floor(W+g[r]+.5),s=e[i+a*p+o*T],l=-1;for(let e=0;e<n;e++)if(se[e]===s){l=e;break}l<0?(se[n]=s,H[n]=1,n++):H[l]++}S=se[0];let r=H[0];for(let e=1;e<n;e++)H[e]>r&&(r=H[e],S=se[e])}}else if(C){let n=0;for(let r=0;r<a;r++){let i=Math.floor(U+t[r]+.5),a=Math.floor(le+c[r]+.5),o=Math.floor(W+g[r]+.5),s=e[i+a*p+o*T],l=-1;for(let e=0;e<n;e++)if(se[e]===s){l=e;break}l<0?(se[n]=s,H[n]=1,n++):H[l]++}S=se[0];let r=H[0];for(let e=1;e<n;e++)H[e]>r&&(r=H[e],S=se[e])}else{let n=0;for(let r=0;r<a;r++){let i=Math.floor(U+t[r]+.5),a=Math.floor(le+c[r]+.5),o=Math.floor(W+g[r]+.5),s=i>=0&&i<p&&a>=0&&a<m&&o>=0&&o<h?e[i+a*p+o*T]:0,l=-1;for(let e=0;e<n;e++)if(se[e]===s){l=e;break}l<0?(se[n]=s,H[n]=1,n++):H[l]++}S=se[0];let r=H[0];for(let e=1;e<n;e++)H[e]>r&&(r=H[e],S=se[e])}l&&S>=0&&S<s&&(S=l[S]),S>_&&(_=S),o[ue]=S,U+=E,le+=D,W+=O}}}}return v<C&&g>_&&(_=g),{img:o,hdrPatch:{datatypeCode:c===`uint8`?2:4,numBitsPerVoxel:c===`uint8`?8:16,scl_slope:1,scl_inter:0,cal_min:0,cal_max:c===`uint8`?0:_,intent_code:1002}}}let V=lr[s]||Uint8Array,ae=o?255:1,oe=o?new Uint8Array(C):new V(C);if(o){if(ie){let t=z-1.25,n=B+1.25,r=ee-1.25,i=te+1.25,a=ne-1.25,o=re+1.25,s=p-1,c=m-1,l=h-1;for(let m=0;m<f;m++){let f=m*w;for(let h=0;h<d;h++){let d=F+h*k+m*M,g=I+h*A+m*N,_=L+h*j+m*P,[v,y]=ur(d,g,_,E,D,O,t,n,r,i,a,o,u);if(v>y)continue;let b=d,x=g,S=_;for(let e=0;e<v;e++)b+=E,x+=D,S+=O;let C=f+h*u+v;for(let t=v;t<=y;t++,C++){let t=Math.floor(b),n=Math.floor(x),r=Math.floor(S),i,a,o,u,d,f,m,h;if(t>=0&&t<s&&n>=0&&n<c&&r>=0&&r<l){let s=t+n*p+r*T;i=e[s],a=e[s+1],o=e[s+p],u=e[s+p+1],d=e[s+T],f=e[s+T+1],m=e[s+T+p],h=e[s+T+p+1]}else i=R(t,n,r),a=R(t+1,n,r),o=R(t,n+1,r),u=R(t+1,n+1,r),d=R(t,n,r+1),f=R(t+1,n,r+1),m=R(t,n+1,r+1),h=R(t+1,n+1,r+1);if(i!==0||a!==0||o!==0||u!==0||d!==0||f!==0||m!==0||h!==0){let e=b-t,s=x-n,c=S-r,l=i+e*(a-i),p=o+e*(u-o),g=d+e*(f-d),_=m+e*(h-m),v=l+s*(p-l),y=v+c*(g+s*(_-g)-v);y>0?y>1&&(y=1):y=0,oe[C]=Math.floor(y*255+.5)}b+=E,x+=D,S+=O}}}}}else if(ie){let t=z-.75,n=B+.75,r=ee-.75,i=te+.75,a=ne-.75,o=re+.75;for(let s=0;s<f;s++){let c=s*w;for(let l=0;l<d;l++){let d=F+l*k+s*M,f=I+l*A+s*N,g=L+l*j+s*P,[_,v]=ur(d,f,g,E,D,O,t,n,r,i,a,o,u);if(_>v)continue;let y=d,b=f,x=g;for(let e=0;e<_;e++)y+=E,b+=D,x+=O;let S=c+l*u+_;for(let t=_;t<=v;t++,S++){let t=Math.round(y),n=Math.round(b),r=Math.round(x);t>=0&&t<p&&n>=0&&n<m&&r>=0&&r<h&&(oe[S]=e[t+n*p+r*T]),y+=E,b+=D,x+=O}}}}return{img:oe,hdrPatch:o?{datatypeCode:2,numBitsPerVoxel:8,cal_min:0,cal_max:1,scl_slope:1/ae,scl_inter:0}:{scl_slope:1,scl_inter:0}}}var ei=/* @__PURE__ */ new WeakMap,ti=class{getLabelMeta(e){return ei.get(e)||null}idx(e,t,n,r){return n*r[0]*r[1]+t*r[0]+e}check_previous_slice(e,t,n,r,i,a,o,s,c,l){let u=0;if(!i)return 0;let d=e[this.idx(n,r,i,a)];if(o>=6){let o=this.idx(n,r,i-1,a);d===e[o]&&(c[u++]=t[o])}if(o>=18){if(n){let o=this.idx(n-1,r,i-1,a);d===e[o]&&(c[u++]=t[o])}if(r){let o=this.idx(n,r-1,i-1,a);d===e[o]&&(c[u++]=t[o])}if(n<a[0]-1){let o=this.idx(n+1,r,i-1,a);d===e[o]&&(c[u++]=t[o])}if(r<a[1]-1){let o=this.idx(n,r+1,i-1,a);d===e[o]&&(c[u++]=t[o])}}if(o===26){if(n&&r){let o=this.idx(n-1,r-1,i-1,a);d===e[o]&&(c[u++]=t[o])}if(n<a[0]-1&&r){let o=this.idx(n+1,r-1,i-1,a);d===e[o]&&(c[u++]=t[o])}if(n&&r<a[1]-1){let o=this.idx(n-1,r+1,i-1,a);d===e[o]&&(c[u++]=t[o])}if(n<a[0]-1&&r<a[1]-1){let o=this.idx(n+1,r+1,i-1,a);d===e[o]&&(c[u++]=t[o])}}return u?(this.fill_tratab(s,c,u,l),c[0]):0}do_initial_labelling(e,t,n,r=null){let i=t[0]|0,a=t[1]|0,o=t[2]|0,s=i*a,c=s*o,l=1,u=8192,d=n===6&&r&&r.tt&&r.tt.length>=u?r.tt:new Uint32Array(u),f=d.length,p;if(n===6&&r&&r.il&&r.il.length===c){if(p=r.il,r.dirty)p.fill(0);else if(r.runs&&r.runLen>0){let e=r.runs,t=r.runLen;for(let n=0;n<t;n+=2){let r=e[n],i=e[n+1];for(;n+2<t&&e[n+2]===i;)n+=2,i=e[n+1];p.fill(0,r,i)}}}else p=new Uint32Array(c),n===6&&r&&(r.il=p,r.runs=null,r.runLen=0,r.dirty=!1);if(n===6){r&&(r.dirty=!0);let t=(e instanceof Uint8Array||e instanceof Uint8ClampedArray)&&!(e.byteOffset&3)&&!(i&3)&&e.length>=c?new Uint32Array(e.buffer,e.byteOffset,c>>2):null,n=r&&r.runs?r.runs:/* @__PURE__ */ new Uint32Array(16384),m=n.length,h=0,g=-1,_=-1,v=o,y=-1;for(let r=0;r<o;r++){let o=r*s;for(let c=0;c<a;c++){let a=o+c*i,b=0;if(t){let e=a+i>>2,n=a>>2;for(;n<e&&t[n]===0;)n++;if(n===e)continue;b=(n<<2)-a}for(;b<i;){if(t)for(;!(b&3)&&b+4<=i&&t[a+b>>2]===0;)b+=4;for(;b<i&&e[a+b]===0;)b++;if(b>=i)break;let o=a+b,x=e[o];for(b++;b<i&&e[a+b]===x;)b++;let S=a+b;if(h+2>m){m<<=1;let e=new Uint32Array(m);e.set(n),n=e}n[h++]=o,n[h++]=S,g<0&&(g=o,v=r),_=S-1,y=r;let C=0;if(r>0){let t=0;for(let n=o-s,r=S-s;n<r;n++)if(e[n]===x){let e=p[n];if(e!==t){t=e;let n=e;for(;d[n-1]!==n;)d[n-1]=d[d[n-1]-1],n=d[n-1];C===0?C=n:n!==C&&(n<C?(d[C-1]=n,C=n):d[n-1]=C)}}}if(c>0){let t=0;for(let n=o-i,r=S-i;n<r;n++)if(e[n]===x){let e=p[n];if(e!==t){t=e;let n=e;for(;d[n-1]!==n;)d[n-1]=d[d[n-1]-1],n=d[n-1];C===0?C=n:n!==C&&(n<C?(d[C-1]=n,C=n):d[n-1]=C)}}}if(C===0){if(C=l,l>=f){f+=u;let e=new Uint32Array(f);e.set(d),d=e}d[l-1]=l,l++}p.fill(C,o,S)}}}for(let e=0;e<l-1;e++){let t=d[e];d[e]=t===e+1?t:d[t-1]}return r&&(r.tt=d,r.runs=n,r.runLen=h,r.dirty=!1),this._lastInitialRange={conn:6,fgStart:g,fgEnd:_,minSl:v,maxSl:y,runs:n,runLen:h},[l-1,d,p]}let m=/* @__PURE__ */ new Uint32Array(32),h=/* @__PURE__ */ new Uint32Array(32),g=/* @__PURE__ */ new Uint32Array(27);for(let r=0;r<o;r++)for(let o=0;o<a;o++)for(let a=0;a<i;a++){let s=0,c=e[this.idx(a,o,r,t)];if(c!==0){if(g[0]=this.check_previous_slice(e,p,a,o,r,t,n,d,m,h),g[0]&&(s+=1),n>=6){if(a){let n=this.idx(a-1,o,r,t);c===e[n]&&(g[s++]=p[n])}if(o){let n=this.idx(a,o-1,r,t);c===e[n]&&(g[s++]=p[n])}}if(n>=18){if(o&&a){let n=this.idx(a-1,o-1,r,t);c===e[n]&&(g[s++]=p[n])}if(o&&a<i-1){let n=this.idx(a+1,o-1,r,t);c===e[n]&&(g[s++]=p[n])}}if(s)p[this.idx(a,o,r,t)]=g[0],this.fill_tratab(d,g,s,h);else{if(p[this.idx(a,o,r,t)]=l,l>=f){f+=u;let e=new Uint32Array(f);e.set(d),d=e}d[l-1]=l,l++}}}for(let e=0;e<l-1;e++){let t=e;for(;d[t]!==t+1;)t=d[t]-1;d[e]=t+1}return this._lastInitialRange=null,[l-1,d,p]}fill_tratab(e,t,n,r){let i=0x7fffffff;for(let a=0;a<n;a++){let n=t[a];for(;e[n-1]!==n;)n=e[n-1];r[a]=n,i=Math.min(i,n)}for(let t=0;t<n;t++)e[r[t]-1]=i}translate_labels(e,t,n,r,i=null,a=null){let o=t[0]*t[1]*t[2];if(a&&(r===0||a.fgStart<0))return i&&(this._lastMeta={conn:a.conn,cl:0,fgStart:0,fgEnd:-1,minSl:0,maxSl:-1,ls2bw:/* @__PURE__ */ new Uint32Array(1),sumls:/* @__PURE__ */ new Uint32Array(1),distinctFgClasses:0,bw:i}),[0,e];let s=0;for(let e=0;e<r;e++)n[e]>s&&(s=n[e]);let c=new Uint32Array(s+1),l=i&&a?new Uint32Array(r+1):null,u=i&&a?new Uint32Array(r+1):null,d=a?a.fgStart:0,f=a?a.fgEnd:o-1,p=0;if(a&&a.runs){let t=a.runs,r=a.runLen;for(let a=0;a<r;a+=2){let r=t[a],o=t[a+1],s=n[e[r]-1],d=c[s];d||(d=p+=1,c[s]=d,l&&(l[d]=i[r])),e.fill(d,r,o),u&&(u[d]+=o-r)}}else for(let t=d;t<=f;t++){let r=e[t];if(r){let a=n[r-1],o=c[a];o||(o=p+=1,c[a]=o,l&&(l[o]=i[t])),e[t]=o,u&&u[o]++}}if(i&&a){let e=l.slice(0,p+1),t=u.slice(0,p+1),n=0;if(p>0){let t=e[1];n=1;for(let r=2;r<=p;r++)if(e[r]!==t){n=2;break}}this._lastMeta={conn:a.conn,cl:p,fgStart:a.fgStart,fgEnd:a.fgEnd,minSl:a.minSl,maxSl:a.maxSl,runs:a.runs,runLen:a.runLen,ls2bw:e,sumls:t,distinctFgClasses:n,bw:i}}return[p,e]}neighbor_winners(e,t,n,r,i=null,a=null){let o=t[0],s=t[1],c=t[2],l=o*s,u=!!(a&&i),d=0,f=0;for(let e=1;e<=r;e++){let t=n[e];t?t>f&&(f=t):d++}if(d===0)return u&&console.log(`[relabel] 0/0 suppressed components resolved within their own class family (0 fell back to the unrestricted neighbour vote)`),new Uint32Array(r+1);let p=ei.get(e),m=p&&p.cl===r&&e.length===l*c;if(m&&p.runs&&f>0&&f<=255&&d*(f+1)<=4194304){let t=f+1,d=new Uint32Array(r+1),m=0;for(let e=1;e<=r;e++)n[e]||(d[e]=++m);let h=new Uint32Array(m*t),g=u?new Int32Array(r+1).fill(-1):null,_=p.runs,v=p.runLen;for(let r=0;r<v;r+=2){let f=_[r],p=e[f],m=d[p];if(m===0)continue;let v=_[r+1];u&&g[p]<0&&(g[p]=a(i[f]));let y=(m-1)*t,b=f/l|0,x=f-b*l,S=x/o|0,C=x-S*o;for(let t=f;t<v;t++,C++){let r;C>0&&(r=n[e[t-1]])&&h[y+r]++,C<o-1&&(r=n[e[t+1]])&&h[y+r]++,S>0&&(r=n[e[t-o]])&&h[y+r]++,S<s-1&&(r=n[e[t+o]])&&h[y+r]++,b>0&&(r=n[e[t-l]])&&h[y+r]++,b<c-1&&(r=n[e[t+l]])&&h[y+r]++}}let y=new Uint32Array(r+1),b=0,x=0;for(let e=1;e<=r;e++){let n=d[e];if(n===0)continue;let r=(n-1)*t,i=!1;for(let e=1;e<=f;e++)if(h[r+e]>0){i=!0;break}if(!i)continue;x++;let o=u?g[e]:0,s=0,c=0;if(o>0){for(let e=1;e<=f;e++){let t=h[r+e];t>c&&a(e)===o&&(c=t,s=e)}s&&b++}if(!s)for(let e=1;e<=f;e++){let t=h[r+e];t>c&&(c=t,s=e)}y[e]=s}return u&&console.log(`[relabel] ${b}/${x} suppressed components resolved within their own class family (${x-b} fell back to the unrestricted neighbour vote)`),y}let h=u?new Int32Array(r+1).fill(-1):null,g=/* @__PURE__ */ new Map,_=(e,t)=>{let n=g.get(e);n||(n=/* @__PURE__ */ new Map,g.set(e,n)),n.set(t,(n.get(t)||0)+1)};if(m&&p.runs){let t=p.runs,r=p.runLen;for(let d=0;d<r;d+=2){let r=t[d],f=t[d+1],p=r/l|0,m=r-p*l,g=m/o|0,v=m-g*o;for(let t=r;t<f;t++,v++){let r=e[t],d;n[r]||(u&&h[r]<0&&(h[r]=a(i[t])),v>0&&(d=n[e[t-1]])&&_(r,d),v<o-1&&(d=n[e[t+1]])&&_(r,d),g>0&&(d=n[e[t-o]])&&_(r,d),g<s-1&&(d=n[e[t+o]])&&_(r,d),p>0&&(d=n[e[t-l]])&&_(r,d),p<c-1&&(d=n[e[t+l]])&&_(r,d))}}}else{let t=m?p.minSl:0,r=m?p.maxSl:c-1,d=t*l;for(let f=t;f<=r;f++)for(let t=0;t<s;t++)for(let r=0;r<o;r++,d++){let p=e[d],m;p===0||n[p]||(u&&h[p]<0&&(h[p]=a(i[d])),r>0&&(m=n[e[d-1]])&&_(p,m),r<o-1&&(m=n[e[d+1]])&&_(p,m),t>0&&(m=n[e[d-o]])&&_(p,m),t<s-1&&(m=n[e[d+o]])&&_(p,m),f>0&&(m=n[e[d-l]])&&_(p,m),f<c-1&&(m=n[e[d+l]])&&_(p,m))}}let v=new Uint32Array(r+1).fill(0),y=0;for(let[e,t]of g){let n=u?h[e]:0,r=0,i=0;if(n>0){for(let[e,o]of t)a(e)===n&&(o>i||o===i&&(r===0||e<r))&&(i=o,r=e);r&&y++}if(!r)for(let[e,n]of t)(n>i||n===i&&(r===0||e<r))&&(i=n,r=e);v[e]=r}return u&&console.log(`[relabel] ${y}/${g.size} suppressed components resolved within their own class family (${g.size-y} fell back to the unrestricted neighbour vote)`),v}finalize_volume(e,t,n,r,i,a=null,o=null,s=!1){let c=e.length,l=i?this.neighbor_winners(e,t,n,r,a,o):null,u=l?new Uint32Array(r+1):n,d=0;for(let e=1;e<=r;e++){let t=n[e];l&&(t||=l[e],u[e]=t),t>d&&(d=t)}let f=ei.get(e),p=f&&f.cl===r&&f.ls2bw.length===r+1&&f.fgEnd<c,m=0;if(p&&f.runs){let t=f.runs,n=f.runLen;for(let e=1;e<=r;e++)f.sumls[e]>0&&u[e]>m&&(m=u[e]);if(f.bw===a&&a instanceof Uint8Array&&d<=255){let i=new Uint8Array(r+1),o=!1;for(let e=1;e<=r;e++)f.sumls[e]>0&&u[e]!==f.ls2bw[e]&&(i[e]=1,o=!0);let c=s?a:a.slice();if(o)for(let r=0;r<n;r+=2){let n=t[r],a=e[n];i[a]&&c.fill(u[a],n,t[r+1])}return[m,c]}let i=a instanceof Uint8Array&&d<=255?new Uint8Array(c):new Uint32Array(c);for(let r=0;r<n;r+=2){let n=t[r],a=u[e[n]];a&&i.fill(a,n,t[r+1])}return[m,i]}let h=a instanceof Uint8Array&&d<=255?new Uint8Array(c):new Uint32Array(c);if(p){if(f.fgStart>=0&&f.fgEnd>=f.fgStart)for(let t=f.fgStart;t<=f.fgEnd;t++){let n=e[t];if(n!==0){let e=u[n];e&&(h[t]=e,e>m&&(m=e))}}}else for(let t=0;t<c;t++){let n=e[t];if(n!==0){let e=u[n];e&&(h[t]=e,e>m&&(m=e))}}return[m,h]}diagnose_components(e,t,n,r,i={}){let a=i.topN??50,o=i.minSize??1,s=i.label??`diag`,c=r[0],l=r[1],u=r[2],d=c*l,f=new Uint32Array(t+1),p=new Uint32Array(t+1);for(let t=0;t<e.length;t++){let r=n[t];r&&(f[r]=e[t],p[r]++)}let m=/* @__PURE__ */ new Map,h=new Uint32Array(t+1),g=new Uint32Array(t+1),_=(e,t)=>{let n=m.get(e);n||(n=/* @__PURE__ */ new Map,m.set(e,n)),n.set(t,(n.get(t)||0)+1)};for(let e=0;e<u;e++)for(let t=0;t<l;t++)for(let r=0;r<c;r++){let i=e*d+t*c+r,a=n[i];if(!a)continue;let o=f[a],s=e=>{let t=n[e];if(t===a)return;g[a]++;let r=t?f[t]:0;r===0?h[a]++:r!==o&&_(a,r)};r>0&&s(i-1),r<c-1&&s(i+1),t>0&&s(i-c),t<l-1&&s(i+c),e>0&&s(i-d),e<u-1&&s(i+d)}let v=/* @__PURE__ */ new Map,y=/* @__PURE__ */ new Map;for(let e=1;e<=t;e++){let t=f[e];v.set(t,(v.get(t)||0)+1),(!y.has(t)||p[e]>y.get(t))&&y.set(t,p[e])}let b=[];for(let e=1;e<=t;e++){if(p[e]<o)continue;let t=f[e],n=m.get(e),r=0,i=0,a=0;if(n)for(let[e,t]of n)a+=t,t>i&&(i=t,r=e);let s=g[e]||1;b.push({comp:e,class:t,size:p[e],largestOfClass:p[e]===y.get(t)?`Y`:`n`,compsInClass:v.get(t),domNeighbor:r,domFracForeign:a?+(i/a).toFixed(2):0,domFracBoundary:+(i/s).toFixed(2),bgFrac:+(h[e]/s).toFixed(2)})}b.sort((e,t)=>t.domFracForeign-e.domFracForeign||t.size-e.size);let x=(e,t)=>{let n=t.map(t=>Math.max(t.h.length,...e.map(e=>String(e[t.k]).length))),r=e=>e.map((e,t)=>String(e).padStart(n[t])).join(`  `);return[r(t.map(e=>e.h)),...e.map(e=>r(t.map(t=>e[t.k])))].join(`
`)};console.log(`[${s}] total components=${t}, distinct classes=${v.size}
[${s}] island candidates (encF≈1 + small size + lrg=n ⇒ swallowed island):
`+x(b.slice(0,a),[{k:`comp`,h:`comp`},{k:`class`,h:`class`},{k:`size`,h:`size`},{k:`largestOfClass`,h:`lrg`},{k:`compsInClass`,h:`nComp`},{k:`domNeighbor`,h:`domNbr`},{k:`domFracForeign`,h:`encF`},{k:`domFracBoundary`,h:`encB`},{k:`bgFrac`,h:`bgF`}]));let S=[...v.entries()].map(([e,t])=>({class:e,components:t,maxCompSize:y.get(e)})).sort((e,t)=>t.components-e.components);return console.log(`[${s}] per-class component counts (components=1 ⇒ fully connected):
`+x(S.slice(0,30),[{k:`class`,h:`class`},{k:`components`,h:`comps`},{k:`maxCompSize`,h:`maxSize`}])),b}_collectComponentStats(e,t,n){let r=ei.get(n);if(r&&r.cl===t&&r.bw===e&&n.length===e.length)return[r.ls2bw,r.sumls];let i=e.length,a=new Uint32Array(t+1),o=new Uint32Array(t+1);for(let t=0;t<i;t++){let r=n[t];r>0&&(a[r]=e[t],o[r]++)}return[a,o]}_buildKeptMap(e,t,n,r,i){let a=new Uint32Array(n+1),o=0;for(let t=1;t<=n;t++)e[t]>o&&(o=e[t]);let s=r===`all`;if(o<=65535){let c=new Uint32Array(o+1),l=new Uint32Array(o+1);for(let o=1;o<=n;o++){let n=e[o];if(n!==0){if(s||r&&r.has&&r.has(n)){let e=t[o];(!l[n]||(i?e>=c[n]:e>c[n]))&&(c[n]=e,l[n]=o)}else a[o]=n}}for(let e=1;e<=o;e++){let t=l[e];t>0&&(a[t]=e)}}else{let o=/* @__PURE__ */ new Map;for(let c=1;c<=n;c++){let n=e[c];if(n!==0){if(s||r&&r.has&&r.has(n)){let e=t[c],r=o.get(n);(!r||(i?e>=r.sz:e>r.sz))&&o.set(n,{c,sz:e})}else a[c]=n}}for(let[e,{c:t}]of o)a[t]=e}return a}largest_original_cluster_labels(e,t,n,r=null,i=!1,a=null,o=!1){let[s,c]=this._collectComponentStats(e,t,n),l=this._buildKeptMap(s,c,t,`all`,!0);return this.finalize_volume(n,r,l,t,i,e,a,o)}filter_clusters(e,t,n,r,i=null,a=!1,o=null,s=!1){let[c,l]=this._collectComponentStats(e,t,n),u=this._buildKeptMap(c,l,t,r,!1);return this.finalize_volume(n,i,u,t,a,e,o,s)}filter_clusters_by_ratio(e,t,n,r,i=null,a=!1,o=null){let s=e.length,c=new Uint32Array(t+1).fill(0),l=new Uint32Array(t+1).fill(0);for(let t=0;t<s;t++){let r=n[t];r>0&&(c[r]===0&&(c[r]=e[t]),l[r]++)}let u=/* @__PURE__ */ new Map;for(let e=1;e<=t;e++){let t=c[e],n=l[e];(!u.has(t)||n>u.get(t))&&u.set(t,n)}let d=new Uint8Array(t+1).fill(0);for(let e=1;e<=t;e++){let t=c[e];l[e]>=(u.get(t)||0)*r&&(d[e]=1)}let f=new Uint32Array(t+1).fill(0);for(let e=1;e<=t;e++)d[e]&&(f[e]=c[e]);return this.finalize_volume(n,i,f,t,a,e,o)}_binaryComponentsFromLabels(e,t,n,r,i=!1){let a=r[0]|0,o=r[1]|0,s=r[2]|0,c=a*o,l=ei.get(n),u=l&&l.cl===t&&n.length===c*s&&(!i||l.bw===e);if(u&&l.conn===6&&l.distinctFgClasses<=1){let e=new Uint32Array(t+1),n=0,r=0;for(let i=1;i<=t;i++){e[i]=i;let t=l.sumls[i];t>0&&t>=r&&(r=t,n=i)}return{parent:e,compSize:l.sumls,compClass:i?l.ls2bw:null,bestRoot:n}}let d=u?l.sumls:new Uint32Array(t+1),f=u?i?l.ls2bw:null:i?new Uint32Array(t+1):null,p=new Uint32Array(t+1);for(let e=1;e<=t;e++)p[e]=e;if(u&&l.conn===6&&l.runs&&l.bw===e){let t=(e,t)=>{for(;p[e]!==e;)p[e]=p[p[e]],e=p[e];for(;p[t]!==t;)p[t]=p[p[t]],t=p[t];e!==t&&(e<t?p[t]=e:p[e]=t)},r=l.runs,i=l.runLen;for(let o=0;o<i;o+=2){let i=r[o],s=r[o+1],l=e[i],u=n[i],d=i/c|0,f=i-d*c,p=f/a|0;if(f-p*a>0&&e[i-1]!==0&&t(u,n[i-1]),p>0){let r=0;for(let o=i-a,c=s-a;o<c;o++){let i=e[o];if(i!==0&&i!==l){let e=n[o];e!==r&&(r=e,t(u,e))}}}if(d>0){let r=0;for(let a=i-c,o=s-c;a<o;a++){let i=e[a];if(i!==0&&i!==l){let e=n[a];e!==r&&(r=e,t(u,e))}}}}}else{let t=u?l.minSl:0,r=u?l.maxSl:s-1,i=t*c;for(let s=t;s<=r;s++)for(let t=0;t<o;t++)for(let r=0;r<a;r++,i++){let o=n[i];if(o===0)continue;u||(d[o]++,f&&f[o]===0&&(f[o]=e[i]));let l=o;for(;p[l]!==l;)p[l]=p[p[l]],l=p[l];if(s>0){let e=n[i-c];if(e!==0&&e!==o){let t=e;for(;p[t]!==t;)p[t]=p[p[t]],t=p[t];l!==t&&(l<t?p[t]=l:(p[l]=t,l=t))}}if(t>0){let e=n[i-a];if(e!==0&&e!==o){let t=e;for(;p[t]!==t;)p[t]=p[p[t]],t=p[t];l!==t&&(l<t?p[t]=l:(p[l]=t,l=t))}}if(r>0){let e=n[i-1];if(e!==0&&e!==o){let t=e;for(;p[t]!==t;)p[t]=p[p[t]],t=p[t];l!==t&&(l<t?p[t]=l:p[l]=t)}}}}let m=new Uint32Array(t+1);for(let e=1;e<=t;e++){let t=e;for(;p[t]!==t;)t=p[t];p[e]=t,m[t]+=d[e]}let h=0,g=0;for(let e=1;e<=t;e++){let t=m[e];t>0&&t>=g&&(g=t,h=e)}return{parent:p,compSize:d,compClass:f,bestRoot:h}}applyLargestBinaryMaskInPlace(e,t,n,r){let i=e.length;if(t===0)return e.fill(0),e;let a=ei.get(n),o=a&&a.cl===t&&n.length===i;if(o&&a.conn===6&&a.distinctFgClasses<=1){let r=0,o=0;for(let e=1;e<=t;e++){let t=a.sumls[e];t>0&&t>=o&&(o=t,r=e)}if(a.runs&&a.bw===e){if(t>1){let t=a.runs,i=a.runLen;for(let a=0;a<i;a+=2){let i=t[a],o=t[a+1];for(let t=i;t<o;t++)n[t]!==r&&(e[t]=0)}}return e}if(a.fgStart>0&&e.fill(0,0,a.fgStart),a.fgEnd>=a.fgStart){for(let t=a.fgStart;t<=a.fgEnd;t++)n[t]!==r&&(e[t]=0);a.fgEnd+1<i&&e.fill(0,a.fgEnd+1)}else e.fill(0);return e}let{parent:s,bestRoot:c}=this._binaryComponentsFromLabels(e,t,n,r,!1);if(o&&a.runs&&a.bw===e){let t=a.runs,r=a.runLen;for(let i=0;i<r;i+=2){let r=t[i],a=t[i+1];for(let t=r;t<a;t++)s[n[t]]!==c&&(e[t]=0)}return e}if(o&&a.fgEnd>=a.fgStart){a.fgStart>0&&e.fill(0,0,a.fgStart);for(let t=a.fgStart;t<=a.fgEnd;t++){let r=n[t];(r===0||s[r]!==c)&&(e[t]=0)}a.fgEnd+1<i&&e.fill(0,a.fgEnd+1)}else for(let t=0;t<i;t++){let r=n[t];(r===0||s[r]!==c)&&(e[t]=0)}return e}filterHierarchicalFromLabels(e,t,n,r,i=`all`,a=!0,o=!1,s=null,c=!1){if(t===0)return[0,e instanceof Uint8Array?c?e:new Uint8Array(e.length):new Uint32Array(e.length)];let{parent:l,compSize:u,compClass:d,bestRoot:f}=this._binaryComponentsFromLabels(e,t,n,r,!0),p=new Uint32Array(t+1);for(let e=1;e<=t;e++)l[e]===f&&(p[e]=d[e]);let m=this._buildKeptMap(p,u,t,i,a);return this.finalize_volume(n,r,m,t,o,e,s,c)}filter18ClassFromLabels(e,t,n,r,i,a=!1,o=null,s=!1){return this.filterHierarchicalFromLabels(e,t,n,r,i,!1,a,o,s)}bwlabel(e,t,n=26,r=!1,i=!1,a=null){let o=Date.now(),s=t[0]*t[1]*t[2],c;if(![6,18,26].includes(n))return console.log(`bwlabel: conn must be 6, 18 or 26.`),[0,new Uint32Array(s)];if(t[0]<2||t[1]<2||t[2]<1)return console.log(`bwlabel: img must be 2 or 3-dimensional`),[0,new Uint32Array(s)];if(r){c=new Uint8Array(s);for(let t=0;t<s;t++)e[t]!==0&&(c[t]=1)}else e instanceof Uint8Array||e instanceof Uint8ClampedArray||e instanceof Uint16Array||e instanceof Uint32Array||e instanceof Int8Array||e instanceof Int16Array||e instanceof Int32Array?e.length===s?c=e:(c=new Uint32Array(s)).set(e.subarray(0,s)):(c=new Uint32Array(s)).set(e);this._lastInitialRange=null,this._lastMeta=null;let[l,u,d]=this.do_initial_labelling(c,t,n,a);u===void 0&&(u=/* @__PURE__ */ new Uint32Array);let[f,p]=this.translate_labels(d,t,u,l,c,this._lastInitialRange);if(this._lastMeta&&ei.set(p,this._lastMeta),console.log(n+` neighbor clustering into `+f+` regions in `+(Date.now()-o)+`ms`),i){let[e,t]=this.largest_original_cluster_labels(c,f,p);return[e,t]}return[f,p]}filter_clusters_by_rank(e,t,n,r,i=0,a=null,o=!1,s=null,c=!1,l=null){let u=e.length,d=new Uint32Array(t+1).fill(0),f=new Uint32Array(t+1).fill(0),p=s!=null&&Array.isArray(a)&&a.length===3,m=p?a[0]:0,h=p?a[1]:0,g=p?new Int32Array(t+1).fill(0x7fffffff):null,_=p?new Int32Array(t+1).fill(-1):null,v=p?new Int32Array(t+1).fill(0x7fffffff):null,y=p?new Int32Array(t+1).fill(-1):null,b=p?new Int32Array(t+1).fill(0x7fffffff):null,x=p?new Int32Array(t+1).fill(-1):null;for(let t=0;t<u;t++){let r=n[t];if(r>0&&(d[r]===0&&(d[r]=e[t]),f[r]++,p)){let e=t%m,n=t/m|0,i=n%h,a=n/h|0;e<g[r]&&(g[r]=e),e>_[r]&&(_[r]=e),i<v[r]&&(v[r]=i),i>y[r]&&(y[r]=i),a<b[r]&&(b[r]=a),a>x[r]&&(x[r]=a)}}let S=null,C=0;if(p){let e=-1;for(let n=1;n<=t;n++)f[n]>e&&(e=f[n],C=n);let r=Math.max(2,Math.ceil(s)+4),i=m*h,a=new Int16Array(u).fill(-1),o=[];for(let e=0;e<u;e++)n[e]===C&&(a[e]=0,o.push(e));for(let e=1;e<=r&&o.length;e++){let t=[];for(let n=0;n<o.length;n++){let r=o[n],s=r%m,c=(r/m|0)%h;s>0&&a[r-1]===-1&&(a[r-1]=e,t.push(r-1)),s<m-1&&a[r+1]===-1&&(a[r+1]=e,t.push(r+1)),c>0&&a[r-m]===-1&&(a[r-m]=e,t.push(r-m)),c<h-1&&a[r+m]===-1&&(a[r+m]=e,t.push(r+m)),r-i>=0&&a[r-i]===-1&&(a[r-i]=e,t.push(r-i)),r+i<u&&a[r+i]===-1&&(a[r+i]=e,t.push(r+i))}o=t}let l=r+1;S=new Float64Array(t+1).fill(l);for(let e=0;e<u;e++){let t=n[e];if(t>0&&t!==C){let n=a[e]>=0?a[e]:l;n<S[t]&&(S[t]=n)}}c&&console.log(`[rank-filter] brain comp=${C} size=${e} bbox A[${g[C]},${_[C]}] B[${v[C]},${y[C]}] C[${b[C]},${x[C]}] | maxGap=${s} scan=${r}`)}let w=/* @__PURE__ */ new Map;for(let e=1;e<=t;e++){let t=d[e],n=f[e];w.has(t)||w.set(t,[]),w.get(t).push({i:e,size:n})}let T=new Uint8Array(t+1).fill(0);for(let[e,t]of w.entries()){t.sort((e,t)=>t.size-e.size);let n=t.length?t[0].size:0,a=i>0?n*i:0,o=Math.min(t.length,r);for(let n=0;n<o;n++){let r=t[n];if(r.size<a){c&&n>0&&console.log(`[rank-filter] class ${e} #${n}: size=${r.size} DROP (below ${(i*100).toFixed(0)}% floor)`);break}if(n>0&&p){let t=S[r.i],i=t<=s;if(c&&console.log(`[rank-filter] class ${e} #${n}: size=${r.size} surfDist=${t} -> ${i?`KEEP`:`DROP (too far)`}`),!i)continue}T[r.i]=1}}let E=new Uint32Array(t+1).fill(0);for(let e=1;e<=t;e++)T[e]&&(E[e]=d[e]);return this.finalize_volume(n,a,E,t,o,e,l)}},J={rowHead:null,runX0:null,runX1:null,parent:null,size:null,keep:null};function ni(e,t,n,r){let i=n;for(;e[i]!==i;)e[i]=e[e[i]],i=e[i];let a=r;for(;e[a]!==a;)e[a]=e[e[a]],a=e[a];return i===a?i:i<a?(e[a]=i,t[i]+=t[a],i):(e[i]=a,t[a]+=t[i],a)}function Y(e,t,n=!1){let r=t[0]|0,i=t[1]|0,a=t[2]|0,o=r*i,s=o*a;if(r<1||i<1||a<1||s<1||e.length<s)return e;let c=i*a,l=J.rowHead;(!l||l.length<c+1)&&(l=new Uint32Array(c+1),J.rowHead=l);let u=J.runX0?J.runX0.length:0,d=J.runX0,f=J.runX1,p=J.parent,m=J.size;u<16384&&(u=16384,d=new Uint32Array(u),f=new Uint32Array(u),p=new Uint32Array(u),m=new Uint32Array(u),J.runX0=d,J.runX1=f,J.parent=p,J.size=m);let h=(e instanceof Uint8Array||e instanceof Uint8ClampedArray)&&!(e.byteOffset&3)&&!(r&3)&&e.byteLength>=s?new Uint32Array(e.buffer,e.byteOffset,s>>>2):null,g=0;l[0]=1;for(let t=0;t<a;t++){let n=t*o;for(let a=0;a<i;a++){let o=t*i+a,s=n+a*r,c=0;if(h){let e=s>>>2,t=s+r>>>2;for(;e<t&&h[e]===0;)e++;if(e===t){l[o+1]=g+1;continue}c=(e<<2)-s}else{for(;c+8<=r&&!(e[s+c]>0)&&!(e[s+c+1]>0)&&!(e[s+c+2]>0)&&!(e[s+c+3]>0)&&!(e[s+c+4]>0)&&!(e[s+c+5]>0)&&!(e[s+c+6]>0)&&!(e[s+c+7]>0);)c+=8;for(;c<r&&!(e[s+c]>0);)c++;if(c>=r){l[o+1]=g+1;continue}}let _=0,v=0;if(a>0){let e=o-1;_=l[e],v=l[e+1]}let y=0,b=0,x=0,S=0,C=0,w=0;if(t>0){let e=o-i;x=l[e],S=l[e+1],a>0&&(y=l[e-1],b=l[e]),a+1<i&&(C=l[e+1],w=l[e+2])}for(;c<r;){if(h){for(;!(c&3)&&c+4<=r&&h[s+c>>>2]===0;)c+=4;for(;c<r&&e[s+c]===0;)c++}else{for(;c+4<=r&&!(e[s+c]>0)&&!(e[s+c+1]>0)&&!(e[s+c+2]>0)&&!(e[s+c+3]>0);)c+=4;for(;c<r&&!(e[s+c]>0);)c++}if(c>=r)break;let t=c;if(c++,h)for(;c<r&&e[s+c]!==0;)c++;else for(;c<r&&e[s+c]>0;)c++;let n=c,i=++g;if(i>=u){u<<=1;let e=new Uint32Array(u),t=new Uint32Array(u),n=new Uint32Array(u),r=new Uint32Array(u);e.set(d),t.set(f),n.set(p),r.set(m),d=e,f=t,p=n,m=r,J.runX0=d,J.runX1=f,J.parent=p,J.size=m}d[i]=t,f[i]=n,p[i]=i,m[i]=n-t;let a=i;if(_<v){for(;_<v&&f[_]<t;)_++;let e=_;for(;e<v&&d[e]<=n;)a=ni(p,m,a,e),e++;e>_+1&&(_=e-1)}if(y<b){for(;y<b&&f[y]<t;)y++;let e=y;for(;e<b&&d[e]<=n;)a=ni(p,m,a,e),e++;e>y+1&&(y=e-1)}if(x<S){for(;x<S&&f[x]<t;)x++;let e=x;for(;e<S&&d[e]<=n;)a=ni(p,m,a,e),e++;e>x+1&&(x=e-1)}if(C<w){for(;C<w&&f[C]<t;)C++;let e=C;for(;e<w&&d[e]<=n;)a=ni(p,m,a,e),e++;e>C+1&&(C=e-1)}}l[o+1]=g+1}}if(g===0)return e;let _=0,v=0,y=0;for(let e=1;e<=g;e++)p[e]===e&&(y++,m[e]>v&&(v=m[e],_=e));if(y===1&&!n)return e;let b=J.keep;(!b||b.length<g+1)&&(b=new Uint8Array(Math.max(u,g+1)),J.keep=b);for(let e=1;e<=g;e++){let t=p[e];b[e]=t===e?+(e===_):b[t]}if(n)for(let t=0;t<c;t++){let n=l[t],i=l[t+1];if(n===i)continue;let a=t*r;for(let t=n;t<i;t++)e.fill(b[t],a+d[t],a+f[t])}else for(let t=0;t<c;t++){let n=l[t],i=l[t+1];if(n===i)continue;let a=t*r;for(let t=n;t<i;t++)b[t]||e.fill(0,a+d[t],a+f[t])}return e}function ri(e,t,n){if(t===n)return 1/0;let r=(e[n]+n*n-(e[t]+t*t))/(2*n-2*t);return Number.isNaN(r)?1/0:r}function ii(e,t,n,r,i,a){let o=n>0?n:1;if(o!==1){let n=1/(o*o);for(let r=0;r<t;r++)e[r]*=n}let s=0;a[0]=0,i[0]=-1/0,i[1]=1/0;for(let n=1;n<t;n++){let t=ri(e,a[s],n);for(;s>0&&t<=i[s];)s--,t=ri(e,a[s],n);s++,a[s]=n,i[s]=t,i[s+1]=1/0}s=0;for(let n=0;n<t;n++){for(;i[s+1]<n;)s++;let t=n-a[s];r[n]=t*t+e[a[s]]}let c=o*o;for(let n=0;n<t;n++)e[n]=r[n]*c}function ai(e,t,n,r,i,a){let o=t[0]|0,s=t[1]|0,c=t[2]|0;if(!(a>0)||o<2||s<2||c<1)return e;let l=o*s,u=l*c,d=new Float32Array(u),f=Math.max(o,s,c),p=new Float32Array(f),m=new Float32Array(f+2),h=new Float32Array(f+2),g=new Int32Array(f+2);for(let t=0;t<u;t++)d[t]=e[t]>0?0:1/0;let _=Math.abs(n)||1,v=Math.abs(r)||1,y=Math.abs(i)||1;for(let e=0;e<c;e++)for(let t=0;t<s;t++){let n=e*l+t*o;for(let e=0;e<o;e++)p[e]=d[n+e];ii(p,o,_,m,h,g);for(let e=0;e<o;e++)d[n+e]=p[e]}for(let e=0;e<c;e++){let t=e*l;for(let e=0;e<o;e++){for(let n=0;n<s;n++)p[n]=d[t+n*o+e];ii(p,s,v,m,h,g);for(let n=0;n<s;n++)d[t+n*o+e]=p[n]}}for(let e=0;e<s;e++){let t=e*o;for(let e=0;e<o;e++){let n=t+e;for(let e=0;e<c;e++)p[e]=d[e*l+n];ii(p,c,y,m,h,g);for(let e=0;e<c;e++)d[e*l+n]=p[e]}}for(let t=0;t<u;t++)e[t]=+(e[t]>0||Math.sqrt(d[t])<a);return e}function oi(e){if(!e?.length)throw Error(`Segmentation volume is empty.`);let t=0;if((e instanceof Uint8Array||e instanceof Uint8ClampedArray)&&!(e.byteOffset&3)&&e.length>=4){let n=e.length>>2,r=new Uint32Array(e.buffer,e.byteOffset,n);for(let e=0;e<n;e++){let n=r[e];n!==0&&(n&255&&t++,n&65280&&t++,n&0xff0000&&t++,n&0xff000000&&t++)}for(let r=n<<2;r<e.length;r++)e[r]!==0&&t++}else if(e instanceof Uint8Array||e instanceof Uint8ClampedArray||e instanceof Uint16Array||e instanceof Uint32Array)for(let n=0;n<e.length;n++)e[n]!==0&&t++;else for(let n=0;n<e.length;n++){let r=e[n];if(!Number.isFinite(r)||r<0)throw Error(`Segmentation contains an invalid label at voxel ${n}: ${r}.`);r!==0&&t++}if(t===0)throw Error(`Segmentation volume contains no foreground labels.`);if(t>e.length*.95)throw Error(`Segmentation fills ${(100*t/e.length).toFixed(1)}% of the volume; GPU output is unusable.`)}function si(e,t=.05,n=.95,r=null){let i=e.length;if(i===0)return{qmin:0,qmax:0};if(e instanceof Uint8Array||e instanceof Uint8ClampedArray){let a;if(r instanceof Uint32Array&&r.length===256)a=r;else{a=/* @__PURE__ */ new Uint32Array(256);for(let t=0;t<i;t++)a[e[t]]++}let o=(e,r)=>{let i=Math.max(0,Math.min(r-1,Math.floor(r*t))),o=Math.max(0,Math.min(r-1,Math.ceil(r*n)-1)),s=0,c=0,l=0,u=!1,d=!1;for(let t=e;t<256;t++){let e=a[t];if(e!==0&&(s+=e,!u&&s>i&&(c=t,u=!0),!d&&s>o&&(l=t,d=!0),u&&d))break}return{qmin:c,qmax:l}},{qmin:s,qmax:c}=o(0,i);return c<=s&&a[0]<i&&({qmin:s,qmax:c}=o(1,i-a[0]),c<=s&&c>0&&(s=0)),{qmin:s,qmax:c}}let a=Math.min(1e5,i),o=Math.max(0,Math.min(a-1,Math.floor(a*t))),s=Math.max(0,Math.min(a-1,Math.ceil(a*n)-1)),c=new Float64Array(a);if(a>=i)c.set(e);else{let t=.5;for(let n=0;n<a;n++)(t+=.6180339887498949)>=1&&--t,c[n]=e[Math.floor(t*i)]}return c.sort(),{qmin:c[o],qmax:c[s]}}function ci(e,t=.02,n=.98,r=null){let i=e.length,a;if(i===0)return{qmin:0,qmax:0};if(r instanceof Uint32Array&&r.length===256)a=r;else{a=/* @__PURE__ */ new Uint32Array(256);for(let t=0;t<i;t++)a[e[t]]++}let o=/* @__PURE__ */ new Float64Array(256),s=0;for(let e=0;e<256;e++)s+=a[e],o[e]=s;let c=(e,t,n)=>{let r=n*(t-1),i=Math.floor(r),a=r-i,o=0;for(;o<255&&e[o]<=i;)o++;let s=o;for(;s<255&&e[s]<=i+1;)s++;return a<.5?o+(s-o)*a:s-(s-o)*(1-a)},l=c(o,i,t),u=c(o,i,n);if(u<=l&&a[0]<i){let e=/* @__PURE__ */ new Float64Array(256),r=a[0];for(let t=1;t<256;t++)e[t]=o[t]-r;let s=i-r;l=c(e,s,t),(u=c(e,s,n))<=l&&u>0&&(l=0)}return{qmin:l,qmax:u}}function li(e,t,n){let r=e.length,i=new Float32Array(r);if(e instanceof Uint8Array||e instanceof Uint8ClampedArray){let a=/* @__PURE__ */ new Float32Array(256);for(let e=0;e<256;e++)a[e]=(e-t)/n;for(let t=0;t<r;t++)i[t]=a[e[t]];return i}for(let a=0;a<r;a++)i[a]=(e[a]-t)/n;return i}function ui(e,t=[256,256,256],n=[2,1,0]){return function(e,t,n,r){let i=t[0]|0,a=t[1]|0,o=t[2]|0,s=i*a*o,c=new r(s);if(n[0]===2&&n[1]===1&&n[2]===0&&s===e.length){let t=a*o,n=a*i;for(let r=0;r<a;r++){let a=r*o,s=r*i;for(let r=0;r<i;r+=16){let l=Math.min(r+16,i);for(let i=0;i<o;i+=16){let u=Math.min(i+16,o);for(let o=r;o<l;o++){let r=o*t+a+i,l=i*n+s+o;for(let t=i;t<u;t++,r++,l+=n)c[l]=e[r]}}}}return c}let l=[i,a,o],u=[l[n[0]],l[n[1]],l[n[2]]],d=[a*o,o,1],f=d[n[0]],p=d[n[1]],m=d[n[2]],h=0;for(let t=0;t<u[0];t++){let n=t*f;for(let t=0;t<u[1];t++){let r=n+t*p;for(let t=0;t<u[2];t++,h++)c[h]=e[r+t*m]}}return c}(e,t,n,Float32Array)}var di=1e-8,ea=.55;function ta(e,t,n){return Math.max(t,Math.min(n,e))}function na(e,t,n,r){let i=e.length,a=n===256&&r===256,o=new Uint32Array(t),s=n*r,c=0,l=0,u=0,d=0;for(let t=0;t<i;t++){if(e[t]!==1)continue;d++;let f=c;o[c++]=t,e[t]=2;for(let t=f;t<c;t++){let l=o[t],u=a?l&255:l%n,d=a?l>>>8&255:Math.floor(l/n)%r;u>0&&e[l-1]===1&&(e[l-1]=2,o[c++]=l-1),u+1<n&&e[l+1]===1&&(e[l+1]=2,o[c++]=l+1),d>0&&e[l-n]===1&&(e[l-n]=2,o[c++]=l-n),d+1<r&&e[l+n]===1&&(e[l+n]=2,o[c++]=l+n),l>=s&&e[l-s]===1&&(e[l-s]=2,o[c++]=l-s),l+s<i&&e[l+s]===1&&(e[l+s]=2,o[c++]=l+s)}c-f>=u-l&&(l=f,u=c)}return{queue:o,tail:c,bestStart:l,bestEnd:u,componentCount:d}}function ra([e,t,n],r,{minSupport:i,priorPower:a},o=null){let s=!!(o&&i>0&&i<=1),c=0;for(let a=0;a<r.length;a++){if(s&&o[a]!==2)continue;let l=Math.max(0,e[a])+Math.max(0,t[a])+Math.max(0,n[a]);Math.min(l,1)>=i&&Number.isFinite(r[a])&&c++}let l=new Uint32Array(c),u=new Float64Array(c),d=c*36<=192*2**20?c:0,f=new Float64Array(d),p=new Float64Array(d),m=new Float64Array(d);for(let c=0,h=0;c<r.length;c++){if(s&&o[c]!==2)continue;let g=Math.max(0,e[c]),_=Math.max(0,t[c]),v=Math.max(0,n[c]),y=g+_+v,b=Math.min(y,1);if(b>=i&&Number.isFinite(r[c])){if(l[h]=c,u[h]=+r[c],d){let e=v/y,t=g/y,n=_/y;f[h]=e>ea?b*e**+a:0,p[h]=t>ea?b*t**+a:0,m[h]=n>ea?b*n**+a:0}h++}}return{indices:l,values:u,weightCsf:f,weightGm:p,weightWm:m,volumes:[e,t,n]}}function ia([e,t,n],r,i,a){let o=Math.max(0,e[r]),s=Math.max(0,t[r]),c=Math.max(0,n[r]),l=o+s+c,u=Math.min(l,1),d=c/l,f=o/l,p=s/l;a[0]=d>ea?u*d**+i:0,a[1]=f>ea?u*f**+i:0,a[2]=p>ea?u*p**+i:0}function aa({indices:e,values:t,weightCsf:n,weightGm:r,weightWm:i,volumes:a},{minSeparation:o,sigmaFloor:s,priorPower:c},l=!1){let u=n.length===0?/* @__PURE__ */ new Float64Array(3):null,d=/* @__PURE__ */ new Float64Array(3),f=/* @__PURE__ */ new Float64Array(3);for(let o=0;o<t.length;o++){let s=t[o];u&&ia(a,e[o],c,u);let l=u?u[0]:n[o],p=u?u[1]:r[o],m=u?u[2]:i[o];d[0]+=l*s,f[0]+=l,d[1]+=p*s,f[1]+=p,d[2]+=m*s,f[2]+=m}if(f.some(e=>e<100))return{applied:!1,reason:`too few high-confidence tissue voxels`};let p=Array.from(d,(e,t)=>e/f[t]);if(!(p[0]+o<p[1]&&p[1]+o<p[2]))return{applied:!1,reason:`implausible T1 tissue ordering (${p.map(e=>e.toFixed(3)).join(`, `)})`};if(l)return{applied:!0,means:p};let m=/* @__PURE__ */ new Float64Array(3);for(let o=0;o<t.length;o++){let s=t[o];u&&ia(a,e[o],c,u);let l=u?u[0]:n[o],d=u?u[1]:r[o],f=u?u[2]:i[o],h=s-p[0],g=s-p[1],_=s-p[2];m[0]+=l*h*h,m[1]+=d*g*g,m[2]+=f*_*_}return{applied:!0,means:p,sigmas:Array.from(m,(e,t)=>Math.sqrt(Math.max(s*s,e/f[t])))}}function oa(e,t,n,r,i,a){let o=e.length,s=new Float32Array(o),c=new Uint8Array(o);for(let n=0;n<o;n++)t[n]>1&&(s[n]=e[n]/t[n],c[n]=1);for(let e=0;e<a;e++){let e=new Float32Array(o),t=new Uint8Array(o);for(let a=0;a<i;a++)for(let o=0;o<r;o++)for(let l=0;l<n;l++){let u=0,d=0;for(let e=-1;e<=1;e++){let t=a+e;if(!(t<0||t>=i))for(let e=-1;e<=1;e++){let i=o+e;if(!(i<0||i>=r))for(let e=-1;e<=1;e++){let a=l+e;if(a<0||a>=n)continue;let o=(t*r+i)*n+a;c[o]&&(u+=s[o],d++)}}}let f=(a*r+o)*n+l;d>0&&(e[f]=u/d,t[f]=1)}s=e,c=t}return s}function sa(e,t,n,r,{minSupport:i,block:a,smoothingPasses:o},s=null){let[c,l,u]=e,[d,f,p]=n,m=!!(s&&i>0&&i<=1),h=Math.ceil(d/a),g=Math.ceil(f/a),_=Math.ceil(p/a),v=h*g*_,y=new Float64Array(v),b=new Float64Array(v),[x,S,C]=r,w=d*f;for(let e=0;e<p;e++){let n=Math.floor(e/a);for(let r=0;r<f;r++){let o=Math.floor(r/a),f=e*w+r*d,p=(n*g+o)*h;for(let e=0;e<d;e++,f++){if(m&&s[f]!==2)continue;let n=Math.max(0,c[f]),r=Math.max(0,l[f]),o=Math.max(0,u[f]),d=n+r+o,h=Math.min(d,1);if(!(h>=i)||!Number.isFinite(t[f]))continue;let g=n/d,_=r/d,v=o/d,w=v*x+g*S+_*C,T=h*(v*v+g*g+_*_),E=p+Math.floor(e/a);y[E]+=T*(t[f]-w),b[E]+=T}}}let T=oa(y,b,h,g,_,o),E=(e,t)=>{let n=new Int32Array(e),r=new Int32Array(e),i=new Float32Array(e);for(let o=0;o<e;o++){let e=ta((o+.5)/a-.5,0,t-1);n[o]=Math.floor(e),r[o]=Math.min(n[o]+1,t-1),i[o]=e-n[o]}return{low:n,high:r,t:i}},D=E(d,h),O=E(f,g),k=E(p,_),A=d===256&&f===256;return e=>{let t,n,r;if(A)r=e>>>16,n=e>>>8&255,t=e&255;else{r=Math.floor(e/w);let i=e-r*w;n=Math.floor(i/d),t=i-n*d}let i=D.low[t],a=D.high[t],o=D.t[t],s=(k.low[r]*g+O.low[n])*h,c=(k.low[r]*g+O.high[n])*h,l=(k.high[r]*g+O.low[n])*h,u=(k.high[r]*g+O.high[n])*h,f=T[s+i]+(T[s+a]-T[s+i])*o,p=T[c+i]+(T[c+a]-T[c+i])*o,m=T[l+i]+(T[l+a]-T[l+i])*o,_=T[u+i]+(T[u+a]-T[u+i])*o,v=O.t[n],y=f+(p-f)*v;return y+(m+(_-m)*v-y)*k.t[r]}}function ca(e,t,n,r){let i=(e-t)/n;return-.5*i*i-r}function la(e,t,n,r={}){let{catLiteMinSupport:i=.03,catLitePurePriorPower:a=3,catLiteMinMeanSeparation:o=.035,catLiteSigmaFloor:s=.025,catLiteBiasBlockSize:c=16,catLiteBiasSmoothPasses:l=3,catLitePriorStrength:u=.8,catLiteIntensityStrength:d=.75,catLiteMixelPrior:f=.35,catLiteCsfWmMixelPrior:p=6,catLiteSpatialWeight:m=.25}=r,h={priorPower:a,minSupport:i,minSeparation:o,sigmaFloor:s},[g,_,v]=n,y=i>0&&i<=1,{componentCount:b,removedVoxels:x,supportMask:S}=function(e,t,n){let[r,i,a]=e,o=r.length,s=new Uint8Array(o),c=0;for(let e=0;e<o;e++)Math.max(0,r[e])+Math.max(0,i[e])+Math.max(0,a[e])>=n&&(s[e]=1,c++);let[l,u,d]=t;if(l<2||u<2||d<1)return{componentCount:0,removedVoxels:0,supportMask:s};let{queue:f,tail:p,bestStart:m,bestEnd:h,componentCount:g}=na(s,c,l,u),_=0;if(g>1)for(let e=0;e<p;e++){if(e>=m&&e<h)continue;let t=f[e];r[t]=0,i[t]=0,a[t]=0,s[t]=0,_++}return{componentCount:g,removedVoxels:_,supportMask:s}}(e,n,i),C={componentCount:b,removedVoxels:x},w=ra(e,t,h,S),T=aa(w,h,!0);if(!T.applied)return{tissues:e,stats:T};let E=sa(e,t,n,T.means,{minSupport:i,block:c,smoothingPasses:l},S);for(let e=0;e<w.indices.length;e++){let n=w.indices[e];w.values[e]=t[n]-E(n)}let D=aa(w,h);if(!D.applied)return{tissues:e,stats:D};w.indices=w.weightCsf=w.weightGm=w.weightWm=null;let[O,k,A]=D.means,[j,M,N]=D.sigmas,[P,F,I]=e,L=g*_,R=[[new Float32Array(L),new Float32Array(L),new Float32Array(L)],[new Float32Array(L),new Float32Array(L),new Float32Array(L)]],z=.5*(O+k),B=.5*(k+A),ee=.5*(O+A),te=Math.sqrt((k-O)**2/12+.5*(j**2+M**2)),ne=Math.sqrt((A-k)**2/12+.5*(M**2+N**2)),re=Math.sqrt((A-O)**2/12+.5*(j**2+N**2)),ie=Math.log(j),V=Math.log(M),ae=Math.log(N),oe=Math.log(te),se=Math.log(ne),H=Math.log(re),ce=0;for(let e=0;e<v;e++){let n=R[e&1],r=n[0],a=n[1],o=n[2];r.fill(0),a.fill(0),o.fill(0);for(let n=0;n<_;n++){let s=n*g,c=e*L+s;for(let l=0;l<g;l++,c++,s++){if(y&&S[c]!==2)continue;let h=Math.max(0,P[c]),b=Math.max(0,F[c]),x=Math.max(0,I[c]),C=h+b+x,T=Math.min(C,1);if(!(T>=i)||!Number.isFinite(t[c]))continue;let E=h/C,D=b/C,R=x/C;if(m>0){let t=0,r=0,i=0,a=0;if(l>0){let e=c-1,n=Math.max(0,P[e]),o=Math.max(0,F[e]),s=Math.max(0,I[e]),l=n+o+s;l>di&&(t+=n/l,r+=o/l,i+=s/l,a++)}if(l+1<g){let e=c+1,n=Math.max(0,P[e]),o=Math.max(0,F[e]),s=Math.max(0,I[e]),l=n+o+s;l>di&&(t+=n/l,r+=o/l,i+=s/l,a++)}if(n>0){let e=c-g,n=Math.max(0,P[e]),o=Math.max(0,F[e]),s=Math.max(0,I[e]),l=n+o+s;l>di&&(t+=n/l,r+=o/l,i+=s/l,a++)}if(n+1<_){let e=c+g,n=Math.max(0,P[e]),o=Math.max(0,F[e]),s=Math.max(0,I[e]),l=n+o+s;l>di&&(t+=n/l,r+=o/l,i+=s/l,a++)}if(e>0){let e=c-L,n=Math.max(0,P[e]),o=Math.max(0,F[e]),s=Math.max(0,I[e]),l=n+o+s;l>di&&(t+=n/l,r+=o/l,i+=s/l,a++)}if(e+1<v){let e=c+L,n=Math.max(0,P[e]),o=Math.max(0,F[e]),s=Math.max(0,I[e]),l=n+o+s;l>di&&(t+=n/l,r+=o/l,i+=s/l,a++)}if(a){let e=1-m;E=e*E+m*t/a,D=e*D+m*r/a,R=e*R+m*i/a}}let U=w.values[ce++],le=u*Math.log(R+di)+d*ca(U,O,j,ie),W=u*Math.log(E+di)+d*ca(U,k,M,V),ue=u*Math.log(D+di)+d*ca(U,A,N,ae),de=u*Math.log(f*2*Math.sqrt(R*E)+di)+d*ca(U,z,te,oe),et=u*Math.log(f*2*Math.sqrt(E*D)+di)+d*ca(U,B,ne,se),tt=u*Math.log(p*2*Math.sqrt(R*D)*(1-E)**2+di)+d*ca(U,ee,re,H),nt=Math.max(le,W,ue,de,et,tt),rt=Math.exp(le-nt),it=Math.exp(W-nt),at=Math.exp(ue-nt),ot=Math.exp(de-nt),st=Math.exp(et-nt),ct=Math.exp(tt-nt),G=rt+it+at+ot+st+ct,lt=ta((U-O)/(k-O),0,1),K=ta((A-U)/(A-k),0,1),ut=ta((U-O)/(A-O),0,1),dt=(it+ot*lt+st*K)/G,en=(at+st*(1-K)+ct*ut)/G,tn=(rt+ot*(1-lt)+ct*(1-ut))/G,nn=Math.min(R,D),rn=ta((nn-E)/(nn+di),0,1),q=(1-ta(4*R*D,0,1)*rn)**2;r[s]=ta(dt*T*q,0,1);let an=(1-dt*q)/Math.max(en+tn,di);a[s]=ta(en*an*T,0,1),o[s]=ta(tn*an*T,0,1)}}if(e>0){let t=R[e-1&1],n=(e-1)*L;P.set(t[0],n),F.set(t[1],n),I.set(t[2],n)}}if(v>0){let e=R[v-1&1],t=(v-1)*L;P.set(e[0],t),F.set(e[1],t),I.set(e[2],t)}return{tissues:e,stats:{applied:!0,tissueMeans:{csf:O,gray:k,white:A},tissueSigmas:{csf:j,gray:M,white:N},supportCleanup:C}}}var ua=`v1`,da=`brainchop:webgpu-v4-profile:`,eo=2592e6,to=16384,no=4,ro=2,io=no*64*ro,ao=16,oo=120,so=140,co=220,lo=550,uo=450,es=64,ts=8,ns=es+2*ts,rs=24,is=12,as=6,os=9*rs*3*as,ss=os/2,cs=/* @__PURE__ */ new Map,ls=/* @__PURE__ */ new WeakMap,us=/* @__PURE__ */ new WeakMap,ds=null,ec=null,tc=1e4,nc=1e4,rc=2e3,ic=/\b(?:nvidia|geforce|rtx|gtx|quadro|tesla|amd|radeon|ryzen|intel|arc|uhd|iris|apple|qualcomm|adreno|arm|mali|immortalis|powervr|microsoft|swiftshader|llvmpipe|mesa)\b/i;function ac(e=null){ds=e&&typeof e==`object`?{...e}:null}function oc(e){return e?.navigator??globalThis.navigator}function sc(e){return!!(e&&(`userAgent`in e||`platform`in e||`navigator`in e))}function cc(e){if(e&&`storage`in e)return e.storage;try{if(typeof window>`u`&&typeof process<`u`&&process?.versions?.node){let e=Object.getOwnPropertyDescriptor(globalThis,`localStorage`);if(!e||typeof e.get==`function`)return null}return globalThis.localStorage??null}catch{return null}}function lc(e){if(e&&typeof e.search==`string`)return e.search;try{let e=globalThis.location?.search||``;if(e)return e}catch{}return typeof ds?.search==`string`?ds.search:``}function uc(e,t,n,r=null){if(!(t>0)||!Number.isFinite(t))return e;let i,a=!1,o=Promise.resolve(e).then(e=>{if(a&&typeof r==`function`)try{r(e)}catch{}return e});o.catch(()=>{});let s=new Promise((e,r)=>{i=setTimeout(()=>{a=!0,r(n())},t)});return Promise.race([o,s]).finally(()=>{clearTimeout(i)})}function dc(e){return typeof e?.now==`function`?e.now():typeof globalThis.performance?.now==`function`?globalThis.performance.now():Date.now()}function el(e){return typeof e?.wallNow==`function`?e.wallNow():Date.now()}function tl(e,t=void 0){let n=String(t??globalThis.navigator?.userAgentData?.platform??globalThis.navigator?.platform??``),r=String(e||``);return/Linux/i.test(n)&&!/Android/i.test(n)&&/\bMesa\b/i.test(r)&&/\bIntel\b/i.test(r)&&/\b(?:WHL|KBL|CFL|SKL|CML)\b/i.test(r)}function nl(e){let t=String(e||``).trim().toLowerCase();return t===`single`||t===`pipelined`||t===`paced`||t===`calibrate`?t:t===`chunked`?`paced`:``}function rl(e=void 0){let t=e;if(t===void 0)try{t=globalThis.location?.search||``}catch{t=``}let n={mode:``,exec:``,disableSubgroups:!1};if(!t)return n;try{let e=new URLSearchParams(t),r=(e.get(`webgpuMode`)||``).trim().toLowerCase();r===`low-memory`||r===`lowmem`||r===`low_memory`||r===`128m`?n.mode=`low-memory`:r===`standard`||r===`std`?n.mode=`standard`:r===`recalibrate`||r===`reset`?n.mode=`recalibrate`:r===`probe`&&(n.mode=`probe`),n.exec=nl(e.get(`webgpuExec`));let i=(e.get(`disableSubgroups`)||``).trim().toLowerCase();n.disableSubgroups=i===`1`||i===`true`||i===`yes`}catch{}return n}function il(e,t=null){if(!e)return``;if(typeof e.__glRenderer==`string`)return e.__glRenderer;let n=``;try{let e=oc(t),r=!!(e&&/Firefox/i.test(e.userAgent||``)),i=(globalThis.OffscreenCanvas===void 0?globalThis.document===void 0?null:globalThis.document.createElement(`canvas`):new globalThis.OffscreenCanvas(1,1))?.getContext?.(`webgl2`,{powerPreference:`high-performance`});if(i){if(r)n=String(i.getParameter(i.RENDERER)||``);else{let e=i.getExtension(`WEBGL_debug_renderer_info`);n=String((e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER))||``)}i.getExtension(`WEBGL_lose_context`)?.loseContext()}}catch{}return e.__glRenderer=n,n}function al(e,t=null){let n=e?.__adapterInfo||e?.adapterInfo||{},r=String(n.vendor||``).trim().toLowerCase(),i=String(n.architecture||``).trim().toLowerCase(),a=oc(t),o=String(t?.userAgent??a?.userAgent??``),s=String(t?.platform??a?.userAgentData?.platform??a?.platform??``),c=t&&`maxTouchPoints`in t?Number(t.maxTouchPoints)||0:t?.navigator&&`maxTouchPoints`in t.navigator?Number(t.navigator.maxTouchPoints)||0:sc(t)?0:typeof a?.maxTouchPoints==`number`?a.maxTouchPoints:typeof ds?.maxTouchPoints==`number`?ds.maxTouchPoints:0,l=/Android/i.test(o)||/Android/i.test(s),u=!l&&((t&&`isIOS`in t?!!t.isIOS:sc(t)?!1:ds&&`isIOS`in ds?!!ds.isIOS:!1)||/^iOS$/i.test(s.trim())||/iPhone|iPad|iPod|\b(?:CriOS|FxiOS|EdgiOS|OPiOS)\b/i.test(`${s} ${o}`)||/Macintosh|MacIntel/i.test(`${s} ${o}`)&&c>1),d=!l&&!u&&(r===`apple`||/Mac/i.test(`${s} ${o}`)&&![`intel`,`amd`,`nvidia`,`microsoft`].includes(r)),f=!d&&!u&&!l&&(/Win/i.test(s)||/Windows/i.test(o)),p=!d&&!u&&!f&&!l&&(/Linux/i.test(s)||/Linux/i.test(o)),m=typeof e?.__glRenderer==`string`?e.__glRenderer:!d&&!u&&!r&&!t?.skipGlProbe?il(e,t):``,h=`${n.device||``} ${n.description||``} ${m}`.trim(),g=r||(/\bintel\b/i.test(m)?`intel`:/\bmicrosoft\b|\bbasic render\b/i.test(m)?`microsoft`:/\bnvidia\b/i.test(m)?`nvidia`:/\bamd\b|\bradeon\b/i.test(m)?`amd`:``),_=f&&(g===`microsoft`||g===`intel`&&!/\bArc\b/i.test(h)&&(/^gen-(9|11|12lp)/i.test(i)||/(?:UHD|HD)\s+Graphics|Iris(?:\(R\))?\s*(?:Plus|Xe)|Pentium|Celeron/i.test(h))),v=p&&(r===`intel`&&/^gen-9/i.test(i)||tl(m,s||`Linux`)||tl(n.description||``,s||`Linux`)||g===`intel`&&/\b(?:WHL|KBL|CFL|SKL|CML|UHD\s+Graphics\s+6[0-3]0|HD\s+Graphics\s+(?:5[0-3]0|6[0-3]0))\b/i.test(h)),y=`${r} ${i} ${n.device||``} ${n.description||``} ${m}`.trim(),b=!d&&!u&&(y===``||/^(?:brave|unknown|generic|webgl|webgpu|default|\s)+$/i.test(y)||/,\s*or similar\b/i.test(y)||!ic.test(y)&&!/^gen-\d/i.test(i));return{os:u?`ios`:d?`apple`:f?`windows`:l?`android`:p?`linux`:`other`,vendor:g,arch:i,desc:h,glRenderer:m,isIOS:u,isApple:d,isWindows:f,isLinux:p,isAndroid:l,isWindowsSharedIgpu:_,isLinuxIntelGen9:v,isMaskedGpu:b}}function ol(e,t=null,n=null){let r=t||al(e,n),i=e?.limits||{},a=e?.__adapterInfo||e?.adapterInfo||{},o=Number(i.maxStorageBufferBindingSize||0),s=Number(i.maxBufferSize||0),c=+!!e?.features?.has?.(`shader-f16`),l=e?.features?.has?.(`subgroups`)?`${a.subgroupMinSize|0}-${a.subgroupMaxSize|0}`:`none`,u=([a.vendor||``,a.architecture||``,a.device||``,a.description||``,r.glRenderer||``].map(e=>String(e).trim().toLowerCase().replace(/\s+/g,` `)).filter(Boolean).join(`/`)||`masked`).slice(0,96);return[ua,r.os,`sb=${o}`,`mb=${s}`,`f16=${c}`,`sg=${l}`,u].join(`|`)}function sl(e){return`${da}${e}`}function cl(e){return e?(e.__v4Calib instanceof Map||(e.__v4Calib=/* @__PURE__ */ new Map),e.__v4Calib):null}function ll(e,t){return!e||typeof e!=`object`||e.version!==ua||typeof e.ts!=`number`||!Number.isFinite(e.ts)?!1:t-e.ts<=eo}function ul(e,t,n=null){let r=el(n),i=cl(e),a=i?.get(t);if(ll(a,r))return a;let o=cc(n),s=!1;if(o&&typeof o.getItem==`function`)try{let e=o.getItem(t);if(s=!0,e){let n=JSON.parse(e);if(ll(n,r))return i?.set(t,n),n}}catch{}if(!s){let e=cs.get(t);if(ll(e,r))return i?.set(t,e),e}return null}function dl(e,t,n,r=null){let i={version:ua,ts:el(r),...n};cl(e)?.set(t,i);let a=cc(r),o=!1;if(a&&typeof a.setItem==`function`)try{a.setItem(t,JSON.stringify(i)),o=!0}catch{}if(o||cs.set(t,i),ec&&!(r&&`storage`in r))try{ec({action:`write`,storageKey:t,payload:i})}catch{}return i}function eu(e,t=null,n=null){let r=t||(e?sl(ol(e,null,n)):null);if(e&&(e.__v4Calib instanceof Map&&(r?e.__v4Calib.delete(r):e.__v4Calib.clear()),delete e.__v4WinCalibrated,delete e.__v4WinFast,delete e.__v4MsPerStrip,delete e.__v4Recalibrated,delete e.__v4ProbeDone),r){cs.delete(r);let e=cc(n);if(e&&typeof e.removeItem==`function`)try{e.removeItem(r)}catch{}}else cs.clear();if(ec&&!(n&&`storage`in n))try{ec({action:`clear`,storageKey:r})}catch{}}function tu(e=null){let t=el(e),n={},r=cc(e),i=!1;if(r&&typeof r.length==`number`&&typeof r.key==`function`&&typeof r.getItem==`function`)try{let e=r.length;i=!0;for(let i=0;i<e;i++){let e=r.key(i);if(typeof e==`string`&&e.startsWith(da))try{let i=r.getItem(e);if(!i)continue;let a=JSON.parse(i);ll(a,t)&&(n[e]=a)}catch{}}}catch{}if(!i)for(let[e,r]of cs.entries())e.startsWith(da)&&ll(r,t)&&(n[e]=r);return n}function nu(e,t=null){if(!e||typeof e!=`object`)return 0;let n=el(t),r=cc(t),i=0;for(let[t,a]of Object.entries(e)){if(typeof t!=`string`||!t.startsWith(da)||!ll(a,n))continue;let e=!1;if(r&&typeof r.getItem==`function`&&typeof r.setItem==`function`)try{let i=null,o=r.getItem(t);if(o)try{i=JSON.parse(o)}catch{i=null}(!ll(i,n)||a.ts>=i.ts)&&r.setItem(t,JSON.stringify(a)),e=!0}catch{}if(!e){let e=cs.get(t);(!ll(e,n)||a.ts>=e.ts)&&cs.set(t,a)}i++}return i}function ru(e,t=`device-lost`,n=null){if(!e)return null;let r=sl(ol(e,al(e,n),n));return dl(e,r,{...ul(e,r,n)||{},safeMode:`low-memory-paced`,safeModeReason:t},n)}function iu(e){return!Number.isFinite(e)||e>=lo?`very-slow`:e>=co?`moderate`:`fast`}async function au(e,t){let n=ls.get(e);n||(n=/* @__PURE__ */ new Map,ls.set(e,n));let r=t?`f16`:`f32`,i=n.get(r);return i||(i=(async()=>{let n=function(e){let t=is*ns,n=is*es,r=(e,t)=>Array.from({length:e},(e,n)=>t(n)).join(``);if(e){let e=()=>{let e=``;for(let t=0;t<as;t+=2){let n=t*4,r=t/2;e+=`      {
        let wp0 = w_eff_u[wbu + ${r}u];
        let wp1 = w_eff_u[wbu + ${3+r}u];
        let wp2 = w_eff_u[wbu + ${6+r}u];
        let w0a = u4_lo(wp0);
        let w0b = u4_hi(wp0);
        let w1a = u4_lo(wp1);
        let w1b = u4_hi(wp1);
        let w2a = u4_lo(wp2);
        let w2b = u4_hi(wp2);
        a_${n}     = fma(vn, vec4<f16>(w0a.x), fma(vc, vec4<f16>(w1a.x), fma(vp, vec4<f16>(w2a.x), a_${n})));
        a_${n+1} = fma(vn, vec4<f16>(w0a.y), fma(vc, vec4<f16>(w1a.y), fma(vp, vec4<f16>(w2a.y), a_${n+1})));
        a_${n+2} = fma(vn, vec4<f16>(w0a.z), fma(vc, vec4<f16>(w1a.z), fma(vp, vec4<f16>(w2a.z), a_${n+2})));
        a_${n+3} = fma(vn, vec4<f16>(w0a.w), fma(vc, vec4<f16>(w1a.w), fma(vp, vec4<f16>(w2a.w), a_${n+3})));
        a_${n+4} = fma(vn, vec4<f16>(w0b.x), fma(vc, vec4<f16>(w1b.x), fma(vp, vec4<f16>(w2b.x), a_${n+4})));
        a_${n+5} = fma(vn, vec4<f16>(w0b.y), fma(vc, vec4<f16>(w1b.y), fma(vp, vec4<f16>(w2b.y), a_${n+5})));
        a_${n+6} = fma(vn, vec4<f16>(w0b.z), fma(vc, vec4<f16>(w1b.z), fma(vp, vec4<f16>(w2b.z), a_${n+6})));
        a_${n+7} = fma(vn, vec4<f16>(w0b.w), fma(vc, vec4<f16>(w1b.w), fma(vp, vec4<f16>(w2b.w), a_${n+7})));
      }
`}return e},i=(t,n)=>`    for (var ic : u32 = 0u; ic < ${is}u; ic = ic + 1u) {
      let base = row_off + ic * ${ns}u;
      let uL = ${t}[base - 2u];
      let uN = ${t}[base - 1u];
      let uC = ${t}[base];
      let uP = ${t}[base + 1u];
      let uR = ${t}[base + 2u];
      let u_neg = (uL >> 24u) | (uN << 8u);
      let u_pos = (uP >> 8u) | (uR << 24u);
      let vn = vec4<f16>(vec2<f16>(unpack2x16float(((u_neg & 0x00FF00FFu) << 2u) | 0x3C003C00u)), vec2<f16>(unpack2x16float(((u_neg >> 6u) & 0x03FC03FCu) | 0x3C003C00u))) - vec4<f16>(1.02734375h);
      let vc = vec4<f16>(vec2<f16>(unpack2x16float(((uC & 0x00FF00FFu) << 2u) | 0x3C003C00u)), vec2<f16>(unpack2x16float(((uC >> 6u) & 0x03FC03FCu) | 0x3C003C00u))) - vec4<f16>(1.02734375h);
      let vp = vec4<f16>(vec2<f16>(unpack2x16float(((u_pos & 0x00FF00FFu) << 2u) | 0x3C003C00u)), vec2<f16>(unpack2x16float(((u_pos >> 6u) & 0x03FC03FCu) | 0x3C003C00u))) - vec4<f16>(1.02734375h);
      let wbu = wbu_tap + (${n}u + ic) * 9u;
${e()}    }
`;return`enable f16;
@group(0) @binding(0) var<storage, read> act8_0 : array<u32>;
@group(0) @binding(1) var<storage, read> act8_1 : array<u32>;
@group(0) @binding(2) var<storage, read_write> y8_0 : array<u32>;
@group(0) @binding(3) var<storage, read_write> y8_1 : array<u32>;
@group(0) @binding(4) var<uniform> w_eff_u : array<vec4<u32>, ${ss}>;

fn u4_lo(p : vec4<u32>) -> vec4<f16> {
  return vec4<f16>(vec2<f16>(unpack2x16float(p.x)), vec2<f16>(unpack2x16float(p.y)));
}
fn u4_hi(p : vec4<u32>) -> vec4<f16> {
  return vec4<f16>(vec2<f16>(unpack2x16float(p.z)), vec2<f16>(unpack2x16float(p.w)));
}

@compute @workgroup_size(64, 4, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let x4 = lid.x;
  let x_pad = x4 + ${ts}u;
  let y = (wid.y * 4u + lid.y) & 255u;
  let z = wid.z & ${no-1}u;
${r(rs,e=>`  var a_${e} = vec4<f16>(0.0h);
`)}
  for (var tap_yz : u32 = 0u; tap_yz < 9u; tap_yz = tap_yz + 1u) {
    let dz = tap_yz / 3u;
    let dy = tap_yz - dz * 3u;
    let z_src = (z + dz + ${no-1}u) & ${no-1}u;
    let y_src = (y + dy * 5u + 251u) & 255u;
    let row_off = (z_src * 256u + y_src) * ${t}u + x_pad;
    let wbu_tap = tap_yz * 216u;
${i(`act8_0`,0)}${i(`act8_1`,is)}  }

  let y_base = (z * 256u + y) * ${n}u + x4;
${r(is,e=>`  y8_0[y_base + ${e*es}u] = pack4x8unorm(vec4<f32>(a_${e}) * 0.5 + vec4<f32>(0.5));
`)}${r(is,e=>`  y8_1[y_base + ${e*es}u] = pack4x8unorm(vec4<f32>(a_${e+is}) * 0.5 + vec4<f32>(0.5));
`)}
}`}let i=(e,i,a)=>{let o=i*4,s=(e,t)=>`    for (var ic : u32 = 0u; ic < ${is}u; ic = ic + 1u) {
      let base = row_off + ic * ${ns}u;
      let uL = ${e}[base - 2u];
      let uN = ${e}[base - 1u];
      let uC = ${e}[base];
      let uP = ${e}[base + 1u];
      let uR = ${e}[base + 2u];
      let u_neg = (uL >> 24u) | (uN << 8u);
      let u_pos = (uP >> 8u) | (uR << 24u);
      let vn = unpack4x8unorm(u_neg) - vec4<f32>(0.02745098);
      let vc = unpack4x8unorm(uC) - vec4<f32>(0.02745098);
      let vp = unpack4x8unorm(u_pos) - vec4<f32>(0.02745098);
      let wb = wb_tap + (${t}u + ic) * ${3*as}u;
${r(3,e=>{let t=i+e,n=o+e*4;return`      {
        let w0 = w_eff[wb + ${t}u];
        let w1 = w_eff[wb + ${as+t}u];
        let w2 = w_eff[wb + ${2*as+t}u];
        a_${n}     = fma(vn, vec4<f32>(w0.x), fma(vc, vec4<f32>(w1.x), fma(vp, vec4<f32>(w2.x), a_${n})));
        a_${n+1} = fma(vn, vec4<f32>(w0.y), fma(vc, vec4<f32>(w1.y), fma(vp, vec4<f32>(w2.y), a_${n+1})));
        a_${n+2} = fma(vn, vec4<f32>(w0.z), fma(vc, vec4<f32>(w1.z), fma(vp, vec4<f32>(w2.z), a_${n+2})));
        a_${n+3} = fma(vn, vec4<f32>(w0.w), fma(vc, vec4<f32>(w1.w), fma(vp, vec4<f32>(w2.w), a_${n+3})));
      }
`})}    }
`;return`@compute @workgroup_size(64, 4, 1)
fn ${e}(@builtin(local_invocation_id) lid : vec3<u32>,
                @builtin(workgroup_id) wid : vec3<u32>) {
  let x4 = lid.x;
  let x_pad = x4 + ${ts}u;
  let y = (wid.y * 4u + lid.y) & 255u;
  let z = wid.z & ${no-1}u;
${r(is,e=>`  var a_${o+e} = vec4<f32>(0.0);
`)}
  for (var tap_yz : u32 = 0u; tap_yz < 9u; tap_yz = tap_yz + 1u) {
    let dz = tap_yz / 3u;
    let dy = tap_yz - dz * 3u;
    let z_src = (z + dz + ${no-1}u) & ${no-1}u;
    let y_src = (y + dy * 5u + 251u) & 255u;
    let row_off = (z_src * 256u + y_src) * ${t}u + x_pad;
    let wb_tap = tap_yz * ${rs*3*as}u;
${s(`act8_0`,0)}${s(`act8_1`,is)}  }

  let y_base = (z * 256u + y) * ${n}u + x4;
${r(is,e=>`  ${a}[y_base + ${e*es}u] = pack4x8unorm(a_${o+e} * 0.5 + vec4<f32>(0.5));
`)}
}`};return`@group(0) @binding(0) var<storage, read> act8_0 : array<u32>;
@group(0) @binding(1) var<storage, read> act8_1 : array<u32>;
@group(0) @binding(2) var<storage, read_write> y8_0 : array<u32>;
@group(0) @binding(3) var<storage, read_write> y8_1 : array<u32>;
@group(0) @binding(4) var<storage, read> w_eff : array<vec4<f32>>;

${i(`main_lo`,0,`y8_0`)}

${i(`main_hi`,3,`y8_1`)}`}(t),r=e.createShaderModule({code:n});if(t){let t=await e.createComputePipelineAsync({layout:`auto`,compute:{module:r,entryPoint:`main`}});return{main:t,bgl:t.getBindGroupLayout(0)}}let i=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:`read-only-storage`}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:`read-only-storage`}},{binding:2,visibility:GPUShaderStage.COMPUTE,buffer:{type:`storage`}},{binding:3,visibility:GPUShaderStage.COMPUTE,buffer:{type:`storage`}},{binding:4,visibility:GPUShaderStage.COMPUTE,buffer:{type:`read-only-storage`}}]}),a=e.createPipelineLayout({bindGroupLayouts:[i]}),[o,s]=await Promise.all([e.createComputePipelineAsync({layout:a,compute:{module:r,entryPoint:`main_lo`}}),e.createComputePipelineAsync({layout:a,compute:{module:r,entryPoint:`main_hi`}})]);return{lo:o,hi:s,bgl:i}})().catch(e=>{throw n.delete(r),e}),n.set(r,i)),i}async function ou(e,t={}){let n=t?.env||null;if(typeof t?.runProbe==`function`){let n=await t.runProbe(e),r=Math.max(.1,Number(n?.probeMs??n)||.1),i=Number.isFinite(n?.estFullLayerMs)?n.estFullLayerMs:to/io*r,a=n?.tier||iu(i);return{probeMs:r,warmupMs:Number(n?.warmupMs??0),estFullLayerMs:i,msPerStrip24:i/to,tier:a,abortedEarly:!!n?.abortedEarly}}let r=us.get(e);if(r)return r;let i=(async()=>{let r=t.hasF16===void 0?!!e?.features?.has?.(`shader-f16`):!!t.hasF16,i=GPUBufferUsage.STORAGE,a=GPUBufferUsage.COPY_DST,o=GPUBufferUsage.UNIFORM,s=no*256*is*ns*4,c=no*256*is*es*4,l=r?ss*16:os*16,u=[],d=typeof e.pushErrorScope==`function`&&typeof e.popErrorScope==`function`,f=!1;d&&(e.pushErrorScope(`out-of-memory`),f=!0);try{let t=await au(e,r),d=(t,n)=>{let r=e.createBuffer({size:t,usage:n});return u.push(r),r},p=d(s,i),m=d(s,i),h=d(c,i),g=d(c,i),_=d(l,(r?o:i)|a);if(r){let t=new Uint32Array(ss*4);t.fill(0xa11f211f),e.queue.writeBuffer(_,0,t)}else{let t=new Float32Array(os*4);for(let e=0;e<t.length;e++)t[e]=e&1?-.01:.01;e.queue.writeBuffer(_,0,t)}let v=e.createBindGroup({layout:t.bgl,entries:[{binding:0,resource:{buffer:p}},{binding:1,resource:{buffer:m}},{binding:2,resource:{buffer:h}},{binding:3,resource:{buffer:g}},{binding:4,resource:{buffer:_}}]}),y=(e,n,i,a)=>{for(let o=0;o<a;o++)if(r){let r=e.beginComputePass();r.setPipeline(t.main),r.setBindGroup(0,v),r.dispatchWorkgroups(1,n,i),r.end()}else{let r=e.beginComputePass();r.setPipeline(t.lo),r.setBindGroup(0,v),r.dispatchWorkgroups(1,n,i),r.end();let a=e.beginComputePass();a.setPipeline(t.hi),a.setBindGroup(0,v),a.dispatchWorkgroups(1,n,i),a.end()}},b=n?.probeTimeoutMs??nc,x=n?.errorScopeTimeoutMs??rc,S=()=>uc(e.queue.onSubmittedWorkDone(),b,()=>/* @__PURE__ */ Error(`WebGPU micro-probe timed out after ${b} ms`)),C=e.createCommandEncoder();y(C,ao,1,1);let w=dc(n);e.queue.submit([C.finish()]),await S();let T=Math.max(.1,dc(n)-w),E;if(T>=oo){let e=to/ao*T;E={probeMs:T,warmupMs:T,estFullLayerMs:e,msPerStrip24:e/to,tier:`very-slow`,abortedEarly:!0}}else{let t=async()=>{let t=e.createCommandEncoder();y(t,64,no,ro);let r=dc(n);return e.queue.submit([t.finish()]),await S(),Math.max(.1,dc(n)-r)},r=await t(),i=r>=so?r:await t(),a=Math.min(r,i),o=to/io*a,s=iu(o);E={probeMs:a,warmupMs:T,estFullLayerMs:o,msPerStrip24:o/to,tier:s,abortedEarly:!1}}if(f){f=!1;let t=await uc(e.popErrorScope(),x,()=>/* @__PURE__ */ Error(`WebGPU popErrorScope timed out`)).catch(()=>null);if(t){let e=/* @__PURE__ */ Error(`WebGPU micro-probe out of memory: ${t.message||`allocation failed`}`);throw e.oomError=t,e}}return E}finally{for(let e of u)try{e.destroy()}catch{}if(f&&(f=!1,!e.__isLost))try{await uc(e.popErrorScope(),n?.errorScopeTimeoutMs??rc,()=>/* @__PURE__ */ Error(`WebGPU popErrorScope timed out`))}catch{}}})().finally(()=>{us.delete(e)});return us.set(e,i),i}function su(e){let t=Math.floor(e/1048576);return t<=128?`limit<=128M`:`limit<=${t}M`}function cu(e,t){let n=Math.max(8,Number(t)||24)/24,r=Math.max(.35,Math.min(1,n*n));return Math.max(.005,Math.min(2,e*r))}function lu(e){return e.chan===15||Array.isArray(e.dilations)&&e.dilations.length>=25}async function uu(e,t,n=null,r={}){let i=r?.env||null,a=al(e,i),o=ol(e,a,i),s=sl(o),c=e?.limits||{},l=Math.min(c.maxStorageBufferBindingSize??1/0,c.maxBufferSize??1/0),u=t.cs>=8&&t.cs%4==0,d=Number(r.actBytes??0),f=Number(r.outBufBytes??0),p=(d>l||f>l)&&u,m=rl(lc(i)),h=nl(n?.webgpuExecMode)||m.exec,g=n?.forceLowMem128===!0?!0:n?.forceLowMem128===!1?!1:m.mode===`low-memory`||m.mode!==`standard`&&null,_=!!(m.mode===`low-memory`||m.mode===`standard`||m.exec||n?.__v4PlanReasonOverride===`url-override`),v=n?.forceProbe===!0||m.mode===`probe`&&!e?.__v4ProbeDone;m.mode!==`recalibrate`&&m.mode!==`probe`&&n?.recalibrate!==!0||e?.__v4Recalibrated||(eu(e,s,i),e&&(e.__v4Recalibrated=!0));let y=({layout:t,execMode:n,reason:r,tier:i=null,probeMs:c=null,estFullLayerMs:l=null,msPerStrip:d=null,fromCache:f=!1,safeMode:m=!1})=>{let h=p||t===`LowMem128`&&u?`LowMem128`:`std`,g=h===`std`&&(n===`paced`||n===`calibrate`);return e&&Number.isFinite(d)&&(e.__v4MsPerStrip=d),{layout:h,execMode:n,chunkableStd:g,reason:r,tier:i,probeMs:c,estFullLayerMs:l,msPerStrip:d,fromCache:f,safeMode:m,fingerprint:o,storageKey:s,platform:a}};if(n?.__v4PlanReasonOverride===`safe-mode-retry`)return y({layout:u?`LowMem128`:`std`,execMode:`paced`,reason:`safe-mode-retry`,safeMode:!0});let b=v?null:ul(e,s,i);if(!v&&(g!==null||h!==``)){let e=`std`,n=``;p?(e=`LowMem128`,n=su(l)):g===!0?e=u?`LowMem128`:`std`:g===!1?e=`std`:a.isIOS&&u?(e=`LowMem128`,n=`ios`):a.isWindowsSharedIgpu&&t.cs>=24&&u?(e=`LowMem128`,n=`hint:win-igpu`):a.isLinuxIntelGen9&&lu(t)&&u?(e=`LowMem128`,n=`hint:intel-gen9`):b?.safeMode===`low-memory-paced`&&u?(e=`LowMem128`,n=`cached-safe-mode`):b?.tier===`very-slow`&&u&&(e=`LowMem128`,n=`cached-probe`);let r=h;r||=g===!0?`paced`:a.isApple?`single`:a.isIOS||a.isWindowsSharedIgpu||a.isLinuxIntelGen9?`paced`:`pipelined`;let i=p&&g===!1?su(l):_?`url-override`:n||`override`;return y({layout:e,execMode:r,reason:i,tier:b?.tier??null,probeMs:b?.probeMs??null,estFullLayerMs:b?.estFullLayerMs??null,msPerStrip:b?.msPerStrip24?cu(b.msPerStrip24,t.cs):null,fromCache:!!b,safeMode:b?.safeMode===`low-memory-paced`})}if(a.isApple&&!v)return b?.safeMode===`low-memory-paced`?y({layout:u?`LowMem128`:`std`,execMode:`paced`,reason:`cached-safe-mode`,fromCache:!0,safeMode:!0}):y({layout:p?`LowMem128`:`std`,execMode:`single`,reason:p?su(l):`apple`});if(a.isIOS&&!v)return b?.safeMode===`low-memory-paced`?y({layout:u?`LowMem128`:`std`,execMode:`paced`,reason:`cached-safe-mode`,fromCache:!0,safeMode:!0}):y({layout:u?`LowMem128`:`std`,execMode:`paced`,reason:p?`ios:${su(l)}`:`ios`});if(!v&&b?.safeMode===`low-memory-paced`)return a.isWindows&&e&&(e.__v4WinCalibrated=!0,e.__v4WinFast=!1),y({layout:u?`LowMem128`:`std`,execMode:`paced`,reason:`cached-safe-mode`,tier:b.tier??`very-slow`,probeMs:b.probeMs??null,estFullLayerMs:b.estFullLayerMs??null,msPerStrip:b.msPerStrip24?cu(b.msPerStrip24,t.cs):null,fromCache:!0,safeMode:!0});if(!v&&a.isLinuxIntelGen9)return y({layout:p||lu(t)&&u?`LowMem128`:`std`,execMode:`paced`,reason:p?su(l):`hint:intel-gen9`});if(!v&&a.isWindowsSharedIgpu)return e&&(e.__v4WinCalibrated=!0,e.__v4WinFast=!1),y({layout:p||t.cs>=24&&u?`LowMem128`:`std`,execMode:`paced`,reason:p?su(l):`hint:win-igpu`});let x=!v&&b&&b.tier&&Number.isFinite(b.estFullLayerMs)?b:null,S=!!x;if(!x)try{let t=await ou(e,{hasF16:r.hasF16,runProbe:r.runProbe,env:i});x=dl(e,s,{tier:t.tier,probeMs:Number(t.probeMs.toFixed(2)),estFullLayerMs:Number(t.estFullLayerMs.toFixed(1)),msPerStrip24:t.msPerStrip24,safeMode:null,safeModeReason:null},i),e&&(e.__v4ProbeDone=!0),S=!1}catch(t){let n=td(t,e,!!e?.__isLost);if(n===`device-lost`)throw t;let r=n===`oom`?`very-slow`:`moderate`;x={tier:r,probeMs:null,estFullLayerMs:r===`very-slow`?lo:co,msPerStrip24:(r===`very-slow`?lo:co)/to},S=!1}a.isWindows&&e&&(e.__v4WinCalibrated=!0,e.__v4WinFast=x.tier===`fast`);let C=Number(x.estFullLayerMs),w=!!(a.isMaskedGpu&&x.tier===`moderate`&&C>=uo&&(t.cs>=24||lu(t))),T=p||u&&(x.tier===`very-slow`||w),E=h||(x.tier===`fast`?`pipelined`:`paced`),D;return D=p?su(l):S?`cached-probe`:Number.isFinite(x.probeMs)?`probe:${Number(x.probeMs).toFixed(1)}ms`:`probe:fallback`,y({layout:T?`LowMem128`:`std`,execMode:E,reason:D,tier:x.tier,probeMs:x.probeMs??null,estFullLayerMs:Number.isFinite(C)?C:null,msPerStrip:Number.isFinite(x.msPerStrip24)?cu(x.msPerStrip24,t.cs):null,fromCache:S,safeMode:!1})}function du(e,t=null){let n=t?` | ${t.chan}ch(cs=${t.cs})/${t.dilations?.length??`?`}L`:``,r=e?.subgroupMode?` sg=${e.subgroupMode}${e.subgroupRange&&e.subgroupRange!==`none`?`(${e.subgroupRange})`:``}`:``,i=Number.isFinite(e?.estFullLayerMs)?` | est24ch=${Math.round(e.estFullLayerMs)}ms(${e.tier})`:``;return`[WebGPU-V4] layout=${e.layout} exec=${e.execMode} reason=${e.reason}${r}${i}${n}`}async function ed(e,t=50){if(!e)return!1;if(e.__isLost)return!0;if(!e.lost||typeof e.lost.then!=`function`)return!1;let n;return Promise.race([e.lost.then(t=>(e.__isLost=!0,t?.reason!==`destroyed`)).catch(()=>!!e.__isLost),new Promise(r=>{n=setTimeout(()=>r(!!e.__isLost),t)})]).finally(()=>{clearTimeout(n)})}function td(e,t=null,n=!1){if(n||t?.__isLost)return`device-lost`;if(e?.oomError)return`oom`;let r=String(e?.message||e||``);return/\bdevice(?:\s+was|\s+is)?\s+lost\b|gpu\s+reset|engine\s+reset|\btdr\b|instance\s+dropped|device\s+destroyed|map\s*async\s+was\s+not\s+successful|could\s+not\s+acquire\s+fresh\s+gpudevice|request(?:adapter|device)\s+timed\s+out|gpu\s+device\s+may\s+have\s+been\s+lost|webgpu\s+micro-probe\s+timed\s+out/i.test(r)?`device-lost`:/out[- ]of[- ]memory|\boom\b|allocation\s+failed|failed\s+to\s+allocate|exceeds\s+device\s+limit|binding\s+size|maxbuffersize|maxstoragebufferbinding/i.test(r)?`oom`:null}async function nd({device:e,modelEntry:t,runAttempt:n,requestFreshDevice:r,onRetry:i=null,freshDeviceTimeoutMs:a=void 0,env:o=null}){try{return await n(e,t,{isRetry:!1})}catch(s){let c=!!t?.quantize8Bit,l=td(s,e,await ed(e,o?.lostWaitMs??50)),u=e?.__v4LastPlan||null,d=u?.layout===`LowMem128`&&u?.execMode===`paced`||t?.forceLowMem128===!0&&nl(t?.webgpuExecMode)===`paced`,f=rl(lc(o)).mode===`standard`||t?.forceLowMem128===!1;if(!c||!l||d||f||typeof r!=`function`)throw s;ru(e,l,o);let p=a??o?.freshDeviceTimeoutMs??tc,m=null,h=null;try{m=await uc(Promise.resolve().then(()=>r({failedDevice:e,failureKind:l,error:s})),p,()=>/* @__PURE__ */ Error(`requestFreshDevice timed out after ${p} ms`),e=>{e&&typeof e.destroy==`function`&&e.destroy()})}catch(e){h=e}if(!m||m.__isLost){let e=h?`${h instanceof Error?h.message:String(h)}; original: ${s?.message||s}`:`${s?.message||s}`,t=/* @__PURE__ */ Error(`WebGPU safe-mode retry aborted: could not acquire fresh GPUDevice after ${l} (${e})`);throw t.priorWebGpuError=s,t.webgpuFailureKind=l,t}let g={...t,forceLowMem128:!0,webgpuExecMode:`paced`,__v4PlanReasonOverride:`safe-mode-retry`};i?.({failureKind:l,error:s,retryEntry:g,freshDevice:m});try{return await n(m,g,{isRetry:!0})}catch(e){throw e&&typeof e==`object`&&(e.priorWebGpuError=s,`webgpuFailureKind`in e||(e.webgpuFailureKind=l)),e}}}function rd(e){let t=e&32768?-1:1,n=(e&31744)>>10,r=e&1023;return n===0?t*2**-14*(r/1024):n===31?r?NaN:t*(1/0):t*2**(n-15)*(1+r/1024)}var id={mindgrab:{chan:15,nhidden:25,nclass:2,hasAffine:!1,weightFloats:146237},"mindgrab-fast":{chan:8,nhidden:13,nclass:2,hasAffine:!0,weightFloats:21906},"mindmap-fast":{chan:16,nhidden:13,nclass:18,hasAffine:!0,weightFloats:87218},mindmap:{chan:24,nhidden:13,nclass:18,hasAffine:!0,weightFloats:195522},mindsnap:{chan:24,nhidden:13,nclass:104,hasAffine:!0,weightFloats:197672}};function ad(e,t={}){let{convs:n,affines:r,classifier:i}=e,a=n[0].outC,o=Math.ceil(a/4)*4,s=n.some(e=>e.bias),c={chan:a,cs:o,planes:o/4,nclass:i?i.outC:0,nhidden:n.length-1,norm:r.length?`gn`:s?`none`:`gn`,affine:r.length>0,convBias:s,classifierBias:!!(i&&i.bias),centeredVariance:!1,eps:1e-5,...t};if(c.nclass>256)throw Error(`classifier has ${c.nclass} classes; the RGBA8 label texture holds at most 256`);if(!c.activation)throw Error("descriptor needs an explicit `activation`");if(!c.dilations)throw Error("descriptor needs an explicit `dilations` array");if(c.dilations.length!==n.length)throw Error(`descriptor has ${c.dilations.length} dilations for ${n.length} convs`);return c}var od=[1,3,5,7,13,19,31,19,13,7,5,3,1],sd={"mindgrab-fast":{dilations:od,activation:`gelu_tanh`,fullVolume:!0},"mindmap-fast":{dilations:od,activation:`gelu_tanh`,fullVolume:!0},"16chan18cls":{dilations:od,activation:`gelu_tanh`,fullVolume:!0},mindmap:{dilations:od,activation:`gelu_tanh`,fullVolume:!0},mindsnap:{dilations:od,activation:`gelu_tanh`,fullVolume:!0},model16chan18cls:{dilations:od,activation:`gelu_tanh`,fullVolume:!0},model24chan18cls_gdice_prio:{dilations:od,activation:`gelu_tanh`,fullVolume:!0},model6chan3cls:{dilations:od,activation:`gelu_tanh`,fullVolume:!0},model24chan104cls_synth:{dilations:od,activation:`gelu_tanh`,fullVolume:!0},model24chan104cls_infant_refit_synth:{dilations:od,activation:`gelu_tanh`,fullVolume:!0},model24chan104cls_v3_repbn:{dilations:od,activation:`gelu_tanh`,fullVolume:!0},model24chan50cls:{dilations:od,activation:`gelu_tanh`,fullVolume:!0},model32chan18cls:{dilations:od,activation:`gelu_tanh`,fullVolume:!1},mindgrab:{dilations:[16,8,4,2,1,16,8,4,2,1,16,8,4,2,1,16,8,4,2,1,16,8,4,2,1],activation:`gelu_tanh`,fullVolume:!0},model5_gw_ae:{dilations:[1,2,4,8,16,8,4,2,1],activation:`relu`,fullVolume:!0},model11_gw_ae:{dilations:[1,2,4,8,4,2,2,1],activation:`relu`,noSafetensors:!0,fullVolume:!0},model30chan18cls:{dilations:[1,2,4,8,16,8,4,2,1],activation:`elu`,fullVolume:!0},model30chan50cls:{dilations:[1,2,4,8,16,8,4,2,1],activation:`elu`,fullVolume:!0}},cd={grayMatter:[2,6,8,9,14,15,16],whiteMatter:[1,5,13],mixedGrayWhite:[7,10,17],csf:[3,4,11,12]};function ld(e,t,n,r,i){let a=Number(e[t]??n);if(!Number.isFinite(a)||a<r||a>i)throw Error(`${t} must be between ${r} and ${i}, got ${e[t]}`);return a}function ud(e,t,n){let r=0;for(let i of e||[]){if(!Number.isInteger(i)||i<0||i>=t||i>=32)throw Error(`Invalid ${n} tissue label ${i} for ${t} classes`);r=(r|1<<i)>>>0}return r}function dd(e,t,n,r,i,a){let[o,s,c]=n,l=o*s,u=i.length-1>>1;for(let n=0;n<c;n++)for(let d=0;d<s;d++)for(let f=0;f<o;f++){let p=n*l+d*o+f,m=r===1?f:r===o?d:n,h=r===1?o:r===o?s:c,g=0;for(let t=-u;t<=u;t++){let n=m+t;n<0||n>=h||(g+=i[t+u]*e[p+t*r])}t[p]=g/a}}var ef=256,tf=ef*ef*ef,nf=tf>>>5,rf=nf*4,af=tf>>>2,of=af+nf,sf=tf>>>1,cf=/* @__PURE__ */ new WeakMap;function lf(e){let t=cf.get(e);return t||(t=(async()=>{let t=async(t,n,r,i)=>{let a=e.createShaderModule({label:t,code:n}),o=e.createBindGroupLayout({entries:i.map((e,t)=>({binding:t,visibility:GPUShaderStage.COMPUTE,buffer:{type:e}}))});return{pipe:await e.createComputePipelineAsync({layout:e.createPipelineLayout({bindGroupLayouts:[o]}),compute:{module:a,entryPoint:r}}),bgl:o}},[n,r,i,a,o]=await Promise.all([t(`cat_support`,`
struct SupParams { minSupport : f32, pad0 : u32, pad1 : u32, pad2 : u32 };
@group(0) @binding(0) var<storage, read> gm : array<f32>;
@group(0) @binding(1) var<storage, read> wm : array<f32>;
@group(0) @binding(2) var<storage, read> csf : array<f32>;
@group(0) @binding(3) var<storage, read_write> maskOut : array<u32>;
@group(0) @binding(4) var<storage, read_write> flags : array<atomic<u32>, 4>;
@group(0) @binding(5) var<uniform> p : SupParams;
var<workgroup> wMask : array<atomic<u32>, 8>;
var<workgroup> wf : array<atomic<u32>, 4>;
fn is_nonfinite(v : f32) -> bool { return (bitcast<u32>(v) & 0x7F800000u) == 0x7F800000u; }
@compute @workgroup_size(256, 1, 1)
fn main(@builtin(local_invocation_index) li : u32, @builtin(workgroup_id) wid : vec3<u32>) {
  if (li < 8u) { atomicStore(&wMask[li], 0u); }
  if (li < 4u) { atomicStore(&wf[li], 0u); }
  workgroupBarrier();
  let row = wid.y * 256u + wid.x;
  let i = row * 256u + li;
  let g = gm[i]; let w = wm[i]; let c = csf[i];
  if (is_nonfinite(g) || is_nonfinite(w) || is_nonfinite(c)) { atomicOr(&wf[0], 1u); }
  if (g > 0.0) { atomicOr(&wf[1], 1u); }
  if (w > 0.0) { atomicOr(&wf[2], 1u); }
  if (c > 0.0) { atomicOr(&wf[3], 1u); }
  if (max(g, 0.0) + max(w, 0.0) + max(c, 0.0) >= p.minSupport) {
    atomicOr(&wMask[li >> 5u], 1u << (li & 31u));
  }
  workgroupBarrier();
  if (li < 8u) { maskOut[row * 8u + li] = atomicLoad(&wMask[li]); }
  if (li < 4u) {
    let v = atomicLoad(&wf[li]);
    if (v != 0u) { atomicOr(&flags[li], v); }
  }
}`,`main`,[`read-only-storage`,`read-only-storage`,`read-only-storage`,`storage`,`storage`,`uniform`]),t(`cat_stats`,`
struct StatsParams {
  normOffset : f32, invNormRange : f32, mode : u32, priorPower : f32,
  muCsf : f32, muGm : f32, muWm : f32, pad0 : u32,
};
@group(0) @binding(0) var<storage, read> gm : array<f32>;
@group(0) @binding(1) var<storage, read> wm : array<f32>;
@group(0) @binding(2) var<storage, read> csf : array<f32>;
@group(0) @binding(3) var<storage, read_write> supBuf : array<u32>;
@group(0) @binding(4) var<uniform> p : StatsParams;
${uf}
var<workgroup> sh : array<vec4<f32>, 256>;
var<workgroup> sh2 : array<vec2<f32>, 256>;
@compute @workgroup_size(256, 1, 1)
fn main(@builtin(local_invocation_index) x : u32, @builtin(workgroup_id) wid : vec3<u32>) {
  let z = wid.x;
  let zOff = z * 65536u;
  var s0 : f32 = 0.0; var s1 : f32 = 0.0; var s2 : f32 = 0.0;
  var w0 : f32 = 0.0; var w1 : f32 = 0.0; var w2 : f32 = 0.0;
  let cubic = abs(p.priorPower - 3.0) < 1e-5;
  for (var y : u32 = 0u; y < 256u; y++) {
    let i = zOff + y * 256u + x;
    let mWord = supBuf[${af}u + (i >> 5u)];
    if ((mWord & (1u << (i & 31u))) == 0u) { continue; }
    let g = max(gm[i], 0.0); let w = max(wm[i], 0.0); let c = max(csf[i], 0.0);
    let raw = g + w + c;
    let sup = min(raw, 1.0);
    let invRaw = 1.0 / raw;
    let pc = c * invRaw; let pg = g * invRaw; let pw = w * invRaw;
    let wc = select(0.0, sup * select(pow(pc, p.priorPower), pc * pc * pc, cubic), pc > 0.55);
    let wg = select(0.0, sup * select(pow(pg, p.priorPower), pg * pg * pg, cubic), pg > 0.55);
    let ww = select(0.0, sup * select(pow(pw, p.priorPower), pw * pw * pw, cubic), pw > 0.55);
    var val = load_intensity(i, p.normOffset, p.invNormRange);
    if (p.mode != 0u) { val -= sample_bias(x, y, z); }
    if (p.mode == 2u) {
      let dc = val - p.muCsf; let dg = val - p.muGm; let dw = val - p.muWm;
      s0 += wc * dc * dc; s1 += wg * dg * dg; s2 += ww * dw * dw;
    } else {
      s0 += wc * val; s1 += wg * val; s2 += ww * val;
      w0 += wc; w1 += wg; w2 += ww;
    }
  }
  sh[x] = vec4<f32>(s0, s1, s2, w0);
  sh2[x] = vec2<f32>(w1, w2);
  workgroupBarrier();
  for (var st : u32 = 128u; st > 0u; st >>= 1u) {
    if (x < st) {
      sh[x] += sh[x + st];
      sh2[x] += sh2[x + st];
    }
    workgroupBarrier();
  }
  if (x == 0u) {
    let outBase = ${of+4096}u + z * 6u;
    let a = sh[0]; let b = sh2[0];
    supBuf[outBase + 0u] = bitcast<u32>(a.x);
    supBuf[outBase + 1u] = bitcast<u32>(a.y);
    supBuf[outBase + 2u] = bitcast<u32>(a.z);
    supBuf[outBase + 3u] = bitcast<u32>(a.w);
    supBuf[outBase + 4u] = bitcast<u32>(b.x);
    supBuf[outBase + 5u] = bitcast<u32>(b.y);
  }
}`,`main`,[`read-only-storage`,`read-only-storage`,`read-only-storage`,`storage`,`uniform`]),t(`cat_bias`,`
struct BiasParams {
  normOffset : f32, invNormRange : f32, muCsf : f32, muGm : f32,
  muWm : f32, pad0 : u32, pad1 : u32, pad2 : u32,
};
@group(0) @binding(0) var<storage, read> gm : array<f32>;
@group(0) @binding(1) var<storage, read> wm : array<f32>;
@group(0) @binding(2) var<storage, read> csf : array<f32>;
@group(0) @binding(3) var<storage, read_write> supBuf : array<u32>;
@group(0) @binding(4) var<uniform> p : BiasParams;
${uf}
var<workgroup> sh : array<vec2<f32>, 256>;
@compute @workgroup_size(16, 16, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(local_invocation_index) li : u32,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let x = wid.x * 16u + lid.x;
  let y = wid.y * 16u + lid.y;
  let z0 = wid.z * 16u;
  var sum : f32 = 0.0;
  var wt : f32 = 0.0;
  for (var dz : u32 = 0u; dz < 16u; dz++) {
    let i = ((z0 + dz) * 256u + y) * 256u + x;
    let mWord = supBuf[${af}u + (i >> 5u)];
    if ((mWord & (1u << (i & 31u))) == 0u) { continue; }
    let g = max(gm[i], 0.0); let w = max(wm[i], 0.0); let c = max(csf[i], 0.0);
    let raw = g + w + c;
    let sup = min(raw, 1.0);
    let invRaw = 1.0 / raw;
    let pg = g * invRaw; let pw = w * invRaw; let pc = c * invRaw;
    let expected = pc * p.muCsf + pg * p.muGm + pw * p.muWm;
    let conf = sup * (pc * pc + pg * pg + pw * pw);
    let val = load_intensity(i, p.normOffset, p.invNormRange);
    sum += conf * (val - expected);
    wt += conf;
  }
  sh[li] = vec2<f32>(sum, wt);
  workgroupBarrier();
  for (var st : u32 = 128u; st > 0u; st >>= 1u) {
    if (li < st) { sh[li] += sh[li + st]; }
    workgroupBarrier();
  }
  if (li == 0u) {
    let cell = (wid.z * 16u + wid.y) * 16u + wid.x;
    let outOff = ${of}u + cell * 2u;
    supBuf[outOff] = bitcast<u32>(sh[0].x);
    supBuf[outOff + 1u] = bitcast<u32>(sh[0].y);
  }
}`,`main`,[`read-only-storage`,`read-only-storage`,`read-only-storage`,`storage`,`uniform`]),t(`cat_eval`,`
struct EvalParams {
  normOffset : f32, invNormRange : f32, minSupport : f32, spatialWeight : f32,
  priorStrength : f32, mixel2 : f32, cw2 : f32, muCsf : f32,
  muGm : f32, muWm : f32, mixGcMean : f32, mixGwMean : f32,
  mixCwMean : f32, kCsf : f32, kGm : f32, kWm : f32,
  kGc : f32, kGw : f32, kCw : f32, cLogCsf : f32,
  cLogGm : f32, cLogWm : f32, cLogGc : f32, cLogGw : f32,
  cLogCw : f32, invMuGmCsf : f32, invMuWmGm : f32, invMuWmCsf : f32,
  zStart : u32, pad0 : u32, pad1 : u32, pad2 : u32,
};
@group(0) @binding(0) var<storage, read> gm : array<f32>;
@group(0) @binding(1) var<storage, read> wm : array<f32>;
@group(0) @binding(2) var<storage, read> csf : array<f32>;
@group(0) @binding(3) var<storage, read_write> supBuf : array<u32>;
@group(0) @binding(4) var<storage, read_write> gmWmOut : array<u32>;
@group(0) @binding(5) var<uniform> p : EvalParams;
${uf}
fn in_mask(i : u32) -> bool {
  return (supBuf[${af}u + (i >> 5u)] & (1u << (i & 31u))) != 0u;
}
fn load_nb(j : u32) -> vec4<f32> {
  let g = max(gm[j], 0.0); let w = max(wm[j], 0.0); let c = max(csf[j], 0.0);
  let raw = g + w + c;
  // Voxels >= minSupport outside the kept mask belonged to removed components.
  if (!(raw > 1e-8) || (raw >= p.minSupport && !in_mask(j))) { return vec4<f32>(0.0); }
  let inv = 1.0 / raw;
  return vec4<f32>(g * inv, w * inv, c * inv, 1.0);
}
fn eval_voxel(x : u32, y : u32, z : u32, i : u32) -> vec3<f32> {
  if (!in_mask(i)) { return vec3<f32>(0.0); }
  let g = max(gm[i], 0.0); let w = max(wm[i], 0.0); let c = max(csf[i], 0.0);
  let raw = g + w + c;
  let sup = min(raw, 1.0);
  let invRaw = 1.0 / raw;
  var pg = g * invRaw; var pw = w * invRaw; var pc = c * invRaw;
  if (p.spatialWeight > 0.0) {
    var acc = vec4<f32>(0.0);
    if (x > 0u) { acc += load_nb(i - 1u); }
    if (x < 255u) { acc += load_nb(i + 1u); }
    if (y > 0u) { acc += load_nb(i - 256u); }
    if (y < 255u) { acc += load_nb(i + 256u); }
    if (z > 0u) { acc += load_nb(i - 65536u); }
    if (z < 255u) { acc += load_nb(i + 65536u); }
    if (acc.w > 0.0) {
      let keep = 1.0 - p.spatialWeight;
      let sw = p.spatialWeight / acc.w;
      pg = keep * pg + sw * acc.x;
      pw = keep * pw + sw * acc.y;
      pc = keep * pc + sw * acc.z;
    }
  }
  let val = load_intensity(i, p.normOffset, p.invNormRange) - sample_bias(x, y, z);
  let dCsf = val - p.muCsf; let dGm = val - p.muGm; let dWm = val - p.muWm;
  let dGc = val - p.mixGcMean; let dGw = val - p.mixGwMean; let dCw = val - p.mixCwMean;
  let oneMinusPg = 1.0 - pg;
  let logCsf = p.priorStrength * log(pc + 1e-8) + p.kCsf * dCsf * dCsf + p.cLogCsf;
  let logGm  = p.priorStrength * log(pg + 1e-8) + p.kGm  * dGm  * dGm  + p.cLogGm;
  let logWm  = p.priorStrength * log(pw + 1e-8) + p.kWm  * dWm  * dWm  + p.cLogWm;
  let logGc  = p.priorStrength * log(p.mixel2 * sqrt(pc * pg) + 1e-8) + p.kGc * dGc * dGc + p.cLogGc;
  let logGw  = p.priorStrength * log(p.mixel2 * sqrt(pg * pw) + 1e-8) + p.kGw * dGw * dGw + p.cLogGw;
  let logCw  = p.priorStrength * log(p.cw2 * sqrt(pc * pw) * oneMinusPg * oneMinusPg + 1e-8) + p.kCw * dCw * dCw + p.cLogCw;
  let mx = max(max(max(logCsf, logGm), max(logWm, logGc)), max(logGw, logCw));
  let pureCsf = exp(logCsf - mx);
  let pureGm  = exp(logGm  - mx);
  let pureWm  = exp(logWm  - mx);
  let mixGc   = exp(logGc  - mx);
  let mixGw   = exp(logGw  - mx);
  let mixCw   = exp(logCw  - mx);
  let invTot = 1.0 / (pureCsf + pureGm + pureWm + mixGc + mixGw + mixCw);
  let gmInGc = clamp(dCsf * p.invMuGmCsf, 0.0, 1.0);
  let gmInGw = clamp((p.muWm - val) * p.invMuWmGm, 0.0, 1.0);
  let wmInCw = clamp(dCsf * p.invMuWmCsf, 0.0, 1.0);
  let gmFrac  = (pureGm  + mixGc * gmInGc + mixGw * gmInGw) * invTot;
  let wmFrac  = (pureWm  + mixGw * (1.0 - gmInGw) + mixCw * wmInCw) * invTot;
  let csfFrac = (pureCsf + mixGc * (1.0 - gmInGc) + mixCw * (1.0 - wmInCw)) * invTot;
  let csfWmMin = min(pc, pw);
  let csfWmDom = clamp((csfWmMin - pg) / (csfWmMin + 1e-8), 0.0, 1.0);
  let csfWmCon = clamp(4.0 * pc * pw, 0.0, 1.0);
  let tg = 1.0 - csfWmCon * csfWmDom;
  let topoGate = tg * tg;
  let gmOut = clamp(gmFrac * sup * topoGate, 0.0, 1.0);
  let restScale = (1.0 - gmFrac * topoGate) / max(wmFrac + csfFrac, 1e-8);
  let wmOut = clamp(wmFrac * restScale * sup, 0.0, 1.0);
  let csfOut = clamp(csfFrac * restScale * sup, 0.0, 1.0);
  return vec3<f32>(gmOut, wmOut, csfOut);
}
@compute @workgroup_size(64, 4, 1)
fn main(@builtin(global_invocation_id) g : vec3<u32>) {
  let x0 = g.x * 2u;
  let y = g.y;
  let z = p.zStart + g.z;
  let i0 = (z * 256u + y) * 256u + x0;
  let t0 = eval_voxel(x0, y, z, i0);
  let t1 = eval_voxel(x0 + 1u, y, z, i0 + 1u);
  gmWmOut[i0] = pack2x16unorm(vec2<f32>(t0.x, t0.y));
  gmWmOut[i0 + 1u] = pack2x16unorm(vec2<f32>(t1.x, t1.y));
  supBuf[${sf}u + (i0 >> 1u)] = pack2x16unorm(vec2<f32>(t0.z, t1.z));
}`,`main`,[`read-only-storage`,`read-only-storage`,`read-only-storage`,`storage`,`storage`,`uniform`]),t(`cat_reslice_u8`,`
struct ResliceParams {
  o0 : f32, o1 : f32, o2 : f32, pad0 : f32,
  ex0 : f32, ex1 : f32, ex2 : f32, pad1 : f32,
  ey0 : f32, ey1 : f32, ey2 : f32, pad2 : f32,
  ez0 : f32, ez1 : f32, ez2 : f32, pad3 : f32,
  nx : u32, ny : u32, kStart : u32, kCount : u32,
};
@group(0) @binding(0) var<storage, read> gmWmIn : array<u32>;
@group(0) @binding(1) var<storage, read> supBuf : array<u32>;
@group(0) @binding(2) var<storage, read_write> rgbaOut : array<u32>;
@group(0) @binding(3) var<uniform> p : ResliceParams;
fn sample_t(x : i32, y : i32, z : i32) -> vec3<f32> {
  if (x < 0 || x >= 256 || y < 0 || y >= 256 || z < 0 || z >= 256) { return vec3<f32>(0.0); }
  let i = (u32(z) * 256u + u32(y)) * 256u + u32(x);
  let gw = unpack2x16unorm(gmWmIn[i]);
  let cp = unpack2x16unorm(supBuf[${sf}u + (i >> 1u)]);
  let c = select(cp.y, cp.x, (i & 1u) == 0u);
  return vec3<f32>(gw.x, gw.y, c);
}
@compute @workgroup_size(64, 1, 1)
fn main(@builtin(global_invocation_id) g : vec3<u32>) {
  if (g.x >= p.nx || g.y >= p.ny || g.z >= p.kCount) { return; }
  let fi = f32(g.x); let fj = f32(g.y); let fk = f32(p.kStart + g.z);
  let bx = p.o0 + fi * p.ex0 + fj * p.ey0 + fk * p.ez0;
  let by = p.o1 + fi * p.ex1 + fj * p.ey1 + fk * p.ez1;
  let bz = p.o2 + fi * p.ex2 + fj * p.ey2 + fk * p.ez2;
  let x0 = i32(floor(bx)); let y0 = i32(floor(by)); let z0 = i32(floor(bz));
  var out = 0u;
  if (x0 >= -1 && x0 < 256 && y0 >= -1 && y0 < 256 && z0 >= -1 && z0 < 256) {
    let fx = bx - f32(x0); let fy = by - f32(y0); let fz = bz - f32(z0);
    let v000 = sample_t(x0, y0, z0); let v100 = sample_t(x0 + 1, y0, z0);
    let v010 = sample_t(x0, y0 + 1, z0); let v110 = sample_t(x0 + 1, y0 + 1, z0);
    let v001 = sample_t(x0, y0, z0 + 1); let v101 = sample_t(x0 + 1, y0, z0 + 1);
    let v011 = sample_t(x0, y0 + 1, z0 + 1); let v111 = sample_t(x0 + 1, y0 + 1, z0 + 1);
    let y0z0 = v000 + fx * (v100 - v000);
    let y1z0 = v010 + fx * (v110 - v010);
    let y0z1 = v001 + fx * (v101 - v001);
    let y1z1 = v011 + fx * (v111 - v011);
    let z0v = y0z0 + fy * (y1z0 - y0z0);
    let z1v = y0z1 + fy * (y1z1 - y0z1);
    let v = clamp(z0v + fz * (z1v - z0v), vec3<f32>(0.0), vec3<f32>(1.0));
    out = pack4x8unorm(vec4<f32>(v.x, v.y, v.z, min(v.x + v.y, 1.0)));
  }
  rgbaOut[(g.z * p.ny + g.y) * p.nx + g.x] = out;
}`,`main`,[`read-only-storage`,`read-only-storage`,`storage`,`uniform`])]);return{pSupport:n,pStats:r,pBias:i,pEval:a,pReslice:o}})().catch(t=>{throw cf.delete(e),t}),cf.set(e,t),t)}var uf=`
fn load_intensity(i : u32, normOffset : f32, invNormRange : f32) -> f32 {
  let word = supBuf[i >> 2u];
  let byteVal = (word >> ((i & 3u) * 8u)) & 255u;
  return (f32(byteVal) - normOffset) * invNormRange;
}
fn sample_bias(x : u32, y : u32, z : u32) -> f32 {
  let gx = clamp((f32(x) + 0.5) * 0.0625 - 0.5, 0.0, 15.0);
  let gy = clamp((f32(y) + 0.5) * 0.0625 - 0.5, 0.0, 15.0);
  let gz = clamp((f32(z) + 0.5) * 0.0625 - 0.5, 0.0, 15.0);
  let x0 = u32(floor(gx)); let x1 = min(x0 + 1u, 15u); let tx = gx - f32(x0);
  let y0 = u32(floor(gy)); let y1 = min(y0 + 1u, 15u); let ty = gy - f32(y0);
  let z0 = u32(floor(gz)); let z1 = min(z0 + 1u, 15u); let tz = gz - f32(z0);
  let base = ${of}u;
  let r00 = base + (z0 * 16u + y0) * 16u;
  let r01 = base + (z0 * 16u + y1) * 16u;
  let r10 = base + (z1 * 16u + y0) * 16u;
  let r11 = base + (z1 * 16u + y1) * 16u;
  let v000 = bitcast<f32>(supBuf[r00 + x0]); let v100 = bitcast<f32>(supBuf[r00 + x1]);
  let v010 = bitcast<f32>(supBuf[r01 + x0]); let v110 = bitcast<f32>(supBuf[r01 + x1]);
  let v001 = bitcast<f32>(supBuf[r10 + x0]); let v101 = bitcast<f32>(supBuf[r10 + x1]);
  let v011 = bitcast<f32>(supBuf[r11 + x0]); let v111 = bitcast<f32>(supBuf[r11 + x1]);
  let z0y0 = v000 + (v100 - v000) * tx;
  let z0y1 = v010 + (v110 - v010) * tx;
  let z1y0 = v001 + (v101 - v001) * tx;
  let z1y1 = v011 + (v111 - v011) * tx;
  let z0v = z0y0 + (z0y1 - z0y0) * ty;
  let z1v = z1y0 + (z1y1 - z1y0) * ty;
  return z0v + (z1v - z0v) * tz;
}
`;function df(e){let t=new Uint8Array(tf),n=0;for(let r=0;r<nf;r++)for(let i=e[r];i!==0;i&=i-1)t[(r<<5)+31-Math.clz32(i&-i)]=1,n++;let{queue:r,bestStart:i,bestEnd:a}=na(t,n,ef,ef);e.fill(0);let o=ef,s=-1,c=ef,l=-1,u=ef,d=-1;for(let t=i;t<a;t++){let n=r[t];e[n>>>5]|=1<<(n&31);let i=n&255,a=n>>>8&255,f=n>>>16;i<u&&(u=i),i>d&&(d=i),a<c&&(c=a),a>l&&(l=a),f<o&&(o=f),f>s&&(s=f)}return[[u,d],[c,l],[o,s]]}function ep(e,t,n){let r=t[11],i=r;for(let n=0;n<3;n++){let a=t[8+n]*(e[n][0]-1.25),o=t[8+n]*(e[n][1]+1.25);r+=Math.min(a,o),i+=Math.max(a,o)}return[Math.max(0,Math.floor(r)),Math.min(n-1,Math.ceil(i))]}async function tp({device:e,enc:t,gmBuf:n,wmBuf:r,csfBuf:i,supBuf:a,scratchBuf:o,readbackBuf:s,conformedImg:c,normOffset:l,normRange:u,options:d,dims:[f,p,m],dstToSrc:h,srcToDst:g,paced:_=!1,yieldAfterChunk:v=null}){let{catLiteMinSupport:y,catLitePurePriorPower:b,catLiteMinMeanSeparation:x,catLiteSigmaFloor:S,catLiteBiasSmoothPasses:C,catLitePriorStrength:w,catLiteIntensityStrength:T,catLiteMixelPrior:E,catLiteCsfWmMixelPrior:D,catLiteSpatialWeight:O}=d,k;try{k=await lf(e)}catch(n){return console.warn(`[WebGPU-V4] GPU tissue fit unavailable, using CPU: ${n?.message??n}`),e.queue.submit([t.finish()]),null}let A=GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST,j=e.createBuffer({size:128,usage:A}),M=e=>({buffer:e,offset:0,size:tf*4}),N=(t,n)=>e.createBindGroup({layout:t,entries:n.map((e,t)=>({binding:t,resource:e}))}),P=async()=>{_&&v&&await v()};try{let d=/* @__PURE__ */ new ArrayBuffer(16);new Float32Array(d)[0]=y,e.queue.writeBuffer(j,0,d),t.clearBuffer(o,rf,16);{let e=t.beginComputePass();e.setPipeline(k.pSupport.pipe),e.setBindGroup(0,N(k.pSupport.bgl,[M(n),M(r),M(i),{buffer:o,offset:0,size:rf},{buffer:o,offset:rf,size:16},{buffer:j,offset:0,size:16}])),e.dispatchWorkgroups(256,256,1),e.end()}t.copyBufferToBuffer(o,0,s,0,rf+16),e.queue.submit([t.finish()]),await s.mapAsync(GPUMapMode.READ,0,rf+16);let v=s.getMappedRange(0,rf+16),A=new Uint32Array(v,0,nf).slice(),[F,I,L,R]=new Uint32Array(v,rf,4),z=!F&&I&&L&&R;if(s.unmap(),!z)return null;let B=df(A);e.queue.writeBuffer(a,0,c,0,tf),e.queue.writeBuffer(a,af*4,A);let ee=1/u,te=N(k.pStats.bgl,[M(n),M(r),M(i),M(a),{buffer:j,offset:0,size:32}]),ne=async(t,n=[0,0,0])=>{let r=/* @__PURE__ */ new ArrayBuffer(32),i=new Float32Array(r),o=new Uint32Array(r);i[0]=l,i[1]=ee,o[2]=t,i[3]=b,i.set(n,4),e.queue.writeBuffer(j,0,r);let c=e.createCommandEncoder(),u=c.beginComputePass();u.setPipeline(k.pStats.pipe),u.setBindGroup(0,te),u.dispatchWorkgroups(ef,1,1),u.end();let d=ef*6*4;c.copyBufferToBuffer(a,(of+4096)*4,s,0,d),e.queue.submit([c.finish()]),await s.mapAsync(GPUMapMode.READ,0,d);let f=new Float32Array(s.getMappedRange(0,d)),p=[0,0,0],m=[0,0,0];for(let e=0;e<ef;e++){let t=e*6;p[0]+=f[t],p[1]+=f[t+1],p[2]+=f[t+2],m[0]+=f[t+3],m[1]+=f[t+4],m[2]+=f[t+5]}return s.unmap(),{sums:p,wts:m}},re=({sums:e,wts:t})=>{if(t.some(e=>e<100))return null;let n=e.map((e,n)=>e/t[n]);return n[0]+x<n[1]&&n[1]+x<n[2]?n:null},ie=re(await ne(0));if(!ie)return null;{let t=/* @__PURE__ */ new ArrayBuffer(32),o=new Float32Array(t);o[0]=l,o[1]=ee,o.set(ie,2),e.queue.writeBuffer(j,0,t);let c=e.createCommandEncoder(),u=c.beginComputePass();u.setPipeline(k.pBias.pipe),u.setBindGroup(0,N(k.pBias.bgl,[M(n),M(r),M(i),M(a),{buffer:j,offset:0,size:32}])),u.dispatchWorkgroups(16,16,16),u.end(),c.copyBufferToBuffer(a,of*4,s,0,32768),e.queue.submit([c.finish()]),await s.mapAsync(GPUMapMode.READ,0,32768);let d=new Float32Array(s.getMappedRange(0,32768)),f=Float32Array.from({length:4096},(e,t)=>d[2*t]),p=Float32Array.from({length:4096},(e,t)=>d[2*t+1]);s.unmap(),e.queue.writeBuffer(a,of*4,oa(f,p,16,16,16,C))}let V=await ne(1),ae=re(V);if(!ae)return null;let oe=await ne(2,ae),se=[0,1,2].map(e=>Math.sqrt(Math.max(S*S,oe.sums[e]/V.wts[e]))),[H,ce,U]=ae,[le,W,ue]=se,de=.5*(H+ce),et=.5*(ce+U),tt=.5*(H+U),nt=Math.sqrt((ce-H)**2/12+.5*(le**2+W**2)),rt=Math.sqrt((U-ce)**2/12+.5*(W**2+ue**2)),it=Math.sqrt((U-H)**2/12+.5*(le**2+ue**2)),at=e=>T*(-.5/(e*e)),ot=e=>-T*Math.log(e),st=/* @__PURE__ */ new ArrayBuffer(128);new Float32Array(st,0,28).set([l,ee,y,O,w,E*2,D*2,H,ce,U,de,et,tt,at(le),at(W),at(ue),at(nt),at(rt),at(it),ot(le),ot(W),ot(ue),ot(nt),ot(rt),ot(it),1/(ce-H),1/(U-ce),1/(U-H)]);let ct=new Uint32Array(st),G=N(k.pEval.bgl,[M(n),M(r),M(i),M(a),M(o),{buffer:j,offset:0,size:128}]),lt=_?64:ef;for(let t=0;t<ef;t+=lt){let n=Math.min(lt,ef-t);ct[28]=t,e.queue.writeBuffer(j,0,st);let r=e.createCommandEncoder(),i=r.beginComputePass();i.setPipeline(k.pEval.pipe),i.setBindGroup(0,G),i.dispatchWorkgroups(2,64,n),i.end(),e.queue.submit([r.finish()]),_&&(await e.queue.onSubmittedWorkDone(),await P())}let K=f*p*m,ut=[0,1,2,3].map(()=>new Uint8Array(K)),[dt,en,tn,nn]=ut,[rn,q]=ep(B,g,m),an=f*p,on=Math.max(1,Math.floor((_?Math.min(tf,4194304):tf)/an)),sn=N(k.pReslice.bgl,[M(o),M(a),M(n),{buffer:j,offset:0,size:80}]);for(let t=rn;t<=q;t+=on){let r=Math.min(on,q-t+1),i=/* @__PURE__ */ new ArrayBuffer(80),a=new Float32Array(i),o=new Uint32Array(i);[3,0,1,2].forEach((e,t)=>{for(let n=0;n<3;n++)a[t*4+n]=h[n*4+e]}),o[16]=f,o[17]=p,o[18]=t,o[19]=r,e.queue.writeBuffer(j,0,i);let c=e.createCommandEncoder(),l=c.beginComputePass();l.setPipeline(k.pReslice.pipe),l.setBindGroup(0,sn),l.dispatchWorkgroups(Math.ceil(f/64),p,r),l.end();let u=r*an,d=u*4;c.copyBufferToBuffer(n,0,s,0,d),e.queue.submit([c.finish()]),await s.mapAsync(GPUMapMode.READ,0,d);let m=new Uint8Array(s.getMappedRange(0,d)),g=t*an;for(let e=0,t=u*4;e<t;e+=4,g++)dt[g]=m[e],en[g]=m[e+1],tn[g]=m[e+2],nn[g]=m[e+3];s.unmap(),_&&t+on<=q&&await P()}return ut.catLiteStats={applied:!0,tissueMeans:{csf:H,gray:ce,white:U},tissueSigmas:{csf:le,gray:W,white:ue}},ut}finally{j.destroy()}}var X=256,Z=64,np=8,rp=Z+2*np,ip=rp*4,Q=X*64,ap=X*X*2,op=1024,sp=op*8,cp=[1,3,5,7,13,19,31,19,13,7,5,3,1],$=(e,t)=>Array.from({length:e},(e,n)=>t(n)).join(``),lp=280,up=150,dp=55,em=112,tm=0;function nm(e,t){let n=Math.floor(e/4),r=e%4,i=r===0?n:n+1,a=r*8,o=r===0?0:32-a;return(e&63|(i&15)<<6|(n&15)<<10|(a&31)<<14|(o&31)<<19|!!t<<24)>>>0}function rm(e){switch(e){case`sg32`:return`subgroups32`;case`sg64`:return`subgroups64-bf`;case`sg32_64`:return`subgroups32-64`;case`sg_small`:return`subgroups8-32`;default:return`shared-8KiB`}}function im(){return new Promise(typeof requestAnimationFrame==`function`?e=>{let t=!1,n=()=>{t||(t=!0,e())},r=setTimeout(n,16);requestAnimationFrame(()=>{clearTimeout(r),setTimeout(n,0)})}:e=>setTimeout(e,0))}function am(e,t,n){let r=t,i=null,a=null,o=performance.now(),s=performance.now();return{submitChunk:async function(t,c,l,{forceUiYield:u=!1,emitTick:d=!0}={}){i&&=(await i,null);let f=performance.now();e.queue.submit([t.finish()]);let p=e.createCommandEncoder(),m=e.queue.onSubmittedWorkDone().then(()=>{let t=performance.now(),n=Math.max(0,t-Math.max(f,o));t>o&&(o=t),c>=256&&n>.2&&(r=Math.max(.005,Math.min(2,.7*r+n/c*.3)),e.__v4MsPerStrip=r)});i=a,a=m,d&&n&&n(l);let h=performance.now();return(u||h-s>=dp)&&(await im(),s=performance.now()),p},waitBeforeFinalSubmit:async function(){i&&=(await i,null)},getMsPerStrip:()=>r,setMsPerStrip:t=>{r=Math.max(.005,Math.min(2,t)),e.__v4MsPerStrip=r,o=performance.now()}}}function om(e,t,n){let r=e.isFull?Q:e.mainStrips.length,i=e.isFull||!e.extStrips?0:e.extStrips.length,a=t+1<n?e.isFull?Q:e.normStrips?e.normStrips.length:0:0,o=Math.max(16,Math.round(a*.12));return t===0?{convWork:Math.max(64,Math.round(r*.12)),normWork:o}:{convWork:r+i,normWork:o}}function sm(e,t){let n=0;for(let r=0;r<t;r++){let i=om(e.layers[r],r,t);n+=i.convWork+i.normWork}let r=e.clsSkipped?e.clsStrips.length:Q;return n+=Math.max(64,Math.round(r*.2)),Math.max(1,n)}var cm=/* @__PURE__ */ new Float32Array(1),lm=new Uint32Array(cm.buffer);function um(e){cm[0]=e;let t=lm[0],n=t>>>16&32768,r=t>>>23&255,i=t&8388607;if(r===255)return n|31744|(i?512:0);let a=r-127+15;return a<=0?a<-10?n:(i=(i|8388608)>>>1-a,n|i+4096>>>13):a>=31?n|31744:n|Math.min(31744,(a<<10)+(i+4096>>>13))}var dm=/* @__PURE__ */ new Map,eh=12,th=/* @__PURE__ */ new WeakMap,nh=/* @__PURE__ */ new WeakMap,rh=/* @__PURE__ */ new WeakMap;function ih(e,t){let n=e.get(t);return n||(n=/* @__PURE__ */ new Map,e.set(t,n)),n}function ah(e,t,n){let r=e.get(t);return r||(r=n().catch(n=>{throw e.delete(t),n}),e.set(t,r)),r}function oh(e,t){let n=0;return{alloc:(r,i)=>{let a=Math.max(16,Math.ceil(r/16)*16),o=e.createBuffer({size:a,usage:i});return t.push(o),n+=a,o},getBytes:()=>n,resetBytes:()=>{n=0}}}var sh=/* @__PURE__ */ new WeakMap;function ch(e){let t=e?sh.get(e):null;if(t){sh.delete(e),t.inUse=!1;for(let e of t.buffers)e.destroy();t.buffers.length=0}}function lh(e,t,n){let r=sh.get(e);if(r){if(r.key===t&&!r.inUse)return r.inUse=!0,r;if(r.inUse)return{key:t,...n(),inUse:!0,pooled:!1};sh.delete(e);for(let e of r.buffers)e.destroy();r.buffers.length=0}let i={key:t,...n(),inUse:!0,pooled:!0};return sh.set(e,i),i}function uh(e,t,n){return e.createShaderModule({label:t,code:n})}async function dh(e,t,n,r,i){let a=e.createBindGroupLayout({entries:i.map((e,t)=>typeof e==`string`?{binding:t,visibility:GPUShaderStage.COMPUTE,buffer:{type:e}}:{binding:t,visibility:GPUShaderStage.COMPUTE,buffer:e})});try{return{bgl:a,pipe:await e.createComputePipelineAsync({label:t,layout:e.createPipelineLayout({bindGroupLayouts:[a]}),compute:{module:n,entryPoint:r}})}}catch(e){if(n?.getCompilationInfo){let e=await n.getCompilationInfo().catch(()=>null),r=e?e.messages.filter(e=>e.type===`error`):[];if(r.length)throw Error(`meshnet_fast_v4 [${t}] WGSL error: `+r.map(e=>`L${e.lineNum}:${e.linePos} ${e.message}`).join(` | `))}throw e}}function eg(e,t){let n=t?`enable f16;
`:``,r=t?`f16`:`f32`,i=`vec4<${r}>`;return e?`${n}
@group(0) @binding(0) var<storage, read> raw_u32 : array<u32>;
@group(0) @binding(1) var<storage, read_write> inp_4 : array<${i}>;
@group(0) @binding(2) var<uniform> lut : array<vec4<f32>, 64>;

var<workgroup> sh : array<f32, 32u * 33u>;

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let t = lid.y * 8u + lid.x;
  let X0 = wid.x * 32u;
  let Y = wid.y;
  let Z0 = wid.z * 32u;

  let z4 = t & 7u;
  let xOff = t >> 3u;
  let zBase = z4 * 4u;
  for (var s : u32 = 0u; s < 4u; s = s + 1u) {
    let xLoc = s * 8u + xOff;
    let w = raw_u32[((X0 + xLoc) * 256u + Y) * 64u + wid.z * 8u + z4];
    let b0 = w & 0xffu;
    let b1 = (w >> 8u) & 0xffu;
    let b2 = (w >> 16u) & 0xffu;
    let b3 = (w >> 24u) & 0xffu;
    sh[(zBase + 0u) * 33u + xLoc] = lut[b0 >> 2u][b0 & 3u];
    sh[(zBase + 1u) * 33u + xLoc] = lut[b1 >> 2u][b1 & 3u];
    sh[(zBase + 2u) * 33u + xLoc] = lut[b2 >> 2u][b2 & 3u];
    sh[(zBase + 3u) * 33u + xLoc] = lut[b3 >> 2u][b3 & 3u];
  }
  workgroupBarrier();

  let x4Loc = t & 7u;
  let zOff = t >> 3u;
  let xBase = x4Loc * 4u;
  let dstX4 = ${np}u + wid.x * 8u + x4Loc;
  for (var s : u32 = 0u; s < 4u; s = s + 1u) {
    let zLoc = s * 8u + zOff;
    let r = zLoc * 33u + xBase;
    inp_4[((Z0 + zLoc) * 256u + Y) * ${rp}u + dstX4] =
      ${i}(${r}(sh[r]), ${r}(sh[r + 1u]), ${r}(sh[r + 2u]), ${r}(sh[r + 3u]));
  }
}`:`${n}
@group(0) @binding(0) var<storage, read> raw_f32 : array<f32>;
@group(0) @binding(1) var<storage, read_write> inp_4 : array<${i}>;
@group(0) @binding(2) var<uniform> params : vec4<f32>;

var<workgroup> sh : array<f32, 32u * 33u>;

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let t = lid.y * 8u + lid.x;
  let X0 = wid.x * 32u;
  let Y = wid.y;
  let Z0 = wid.z * 32u;

  let zLoc = t & 31u;
  let xOff = t >> 5u;
  for (var s : u32 = 0u; s < 16u; s = s + 1u) {
    let xLoc = s * 2u + xOff;
    let v = raw_f32[((X0 + xLoc) * 256u + Y) * 256u + (Z0 + zLoc)];
    sh[zLoc * 33u + xLoc] = select((v - params.x) / params.y, 0.0, v == params.x);
  }
  workgroupBarrier();

  let x4Loc = t & 7u;
  let zOff = t >> 3u;
  let xBase = x4Loc * 4u;
  let dstX4 = ${np}u + wid.x * 8u + x4Loc;
  for (var s : u32 = 0u; s < 4u; s = s + 1u) {
    let zl = s * 8u + zOff;
    let r = zl * 33u + xBase;
    inp_4[((Z0 + zl) * 256u + Y) * ${rp}u + dstX4] =
      ${i}(${r}(sh[r]), ${r}(sh[r + 1u]), ${r}(sh[r + 2u]), ${r}(sh[r + 3u]));
  }
}`}function tg(){return`
@group(0) @binding(0) var<storage, read> src_u32 : array<u32>;
@group(0) @binding(1) var<storage, read_write> dst_u32 : array<u32>;

var<workgroup> sh : array<u32, 32u * 33u>;

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let t = lid.y * 8u + lid.x;
  let X0 = wid.x * 32u;
  let Y = wid.y;
  let Z0 = wid.z * 32u;

  let x4Loc = t & 7u;
  let zOff = t >> 3u;
  let xBase = x4Loc * 4u;
  for (var s : u32 = 0u; s < 4u; s = s + 1u) {
    let zLoc = s * 8u + zOff;
    let w = src_u32[((Z0 + zLoc) * 256u + Y) * 64u + wid.x * 8u + x4Loc];
    let r = zLoc * 33u + xBase;
    sh[r + 0u] = w & 0xffu;
    sh[r + 1u] = (w >> 8u) & 0xffu;
    sh[r + 2u] = (w >> 16u) & 0xffu;
    sh[r + 3u] = (w >> 24u) & 0xffu;
  }
  workgroupBarrier();

  let z4Loc = t & 7u;
  let xOff = t >> 3u;
  let zBase = z4Loc * 4u;
  for (var s : u32 = 0u; s < 4u; s = s + 1u) {
    let xLoc = s * 8u + xOff;
    let b0 = sh[(zBase + 0u) * 33u + xLoc];
    let b1 = sh[(zBase + 1u) * 33u + xLoc];
    let b2 = sh[(zBase + 2u) * 33u + xLoc];
    let b3 = sh[(zBase + 3u) * 33u + xLoc];
    dst_u32[((X0 + xLoc) * 256u + Y) * 64u + wid.z * 8u + z4Loc] =
      b0 | (b1 << 8u) | (b2 << 16u) | (b3 << 24u);
  }
}`}function ng(){return`
@group(0) @binding(0) var<storage, read> src_u32 : array<u32>;
@group(0) @binding(1) var<storage, read_write> dst_bits : array<u32>;

var<workgroup> sh : array<u32, 32u * 33u>;

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let t = lid.y * 8u + lid.x;
  let X0 = wid.x * 32u;
  let Y = wid.y;
  let Z0 = wid.z * 32u;

  let x4Loc = t & 7u;
  let zOff = t >> 3u;
  let xBase = x4Loc * 4u;
  for (var s : u32 = 0u; s < 4u; s = s + 1u) {
    let zLoc = s * 8u + zOff;
    let w = src_u32[((Z0 + zLoc) * 256u + Y) * 64u + wid.x * 8u + x4Loc];
    let r = zLoc * 33u + xBase;
    sh[r + 0u] = u32((w & 0xffu) != 0u);
    sh[r + 1u] = u32(((w >> 8u) & 0xffu) != 0u);
    sh[r + 2u] = u32(((w >> 16u) & 0xffu) != 0u);
    sh[r + 3u] = u32(((w >> 24u) & 0xffu) != 0u);
  }
  workgroupBarrier();

  if (t < 32u) {
    var packed : u32 = 0u;
    for (var zLoc : u32 = 0u; zLoc < 32u; zLoc = zLoc + 1u) {
      packed = packed | (sh[zLoc * 33u + t] << zLoc);
    }
    dst_bits[((X0 + t) * 256u + Y) * 8u + wid.z] = packed;
  }
}`}var rg=(()=>{let e=/* @__PURE__ */ new Uint8Array(64);for(let t=0;t<16;t++)e[t*4+0]=t&1,e[t*4+1]=t>>>1&1,e[t*4+2]=t>>>2&1,e[t*4+3]=t>>>3&1;return new Uint32Array(e.buffer)})();function ig(){return`
@group(0) @binding(0) var<storage, read> src_u32 : array<u32>;
@group(0) @binding(1) var<storage, read_write> dst_bits : array<u32>;

@compute @workgroup_size(256, 1, 1)
fn main(@builtin(global_invocation_id) gid : vec3<u32>) {
  let idx = gid.y * 65536u + gid.x;
  let base = idx * 8u;
  var packed : u32 = 0u;
  for (var k : u32 = 0u; k < 8u; k = k + 1u) {
    let w = src_u32[base + k];
    let b = k * 4u;
    packed = packed
      | (u32((w & 0xffu) != 0u) << b)
      | (u32(((w >> 8u) & 0xffu) != 0u) << (b + 1u))
      | (u32(((w >> 16u) & 0xffu) != 0u) << (b + 2u))
      | (u32(((w >> 24u) & 0xffu) != 0u) << (b + 3u));
  }
  dst_bits[idx] = packed;
}`}function ag(){return`
@group(0) @binding(0) var<storage, read> src_f32 : array<f32>;
@group(0) @binding(1) var<storage, read_write> dst_f32 : array<f32>;

var<workgroup> sh : array<f32, 32u * 33u>;

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let t = lid.y * 8u + lid.x;
  let X0 = wid.x * 32u;
  let Y = wid.y;
  let Z0 = wid.z * 32u;

  let xLoc = t & 31u;
  let zOff = t >> 5u;
  for (var s : u32 = 0u; s < 16u; s = s + 1u) {
    let zLoc = s * 2u + zOff;
    sh[zLoc * 33u + xLoc] = src_f32[((Z0 + zLoc) * 256u + Y) * 256u + (X0 + xLoc)];
  }
  workgroupBarrier();

  let zLoc = t & 31u;
  let xOff = t >> 5u;
  for (var s : u32 = 0u; s < 16u; s = s + 1u) {
    let xl = s * 2u + xOff;
    dst_f32[((X0 + xl) * 256u + Y) * 256u + (Z0 + zLoc)] = sh[zLoc * 33u + xl];
  }
}`}function og(){return`
@group(0) @binding(0) var<storage, read> packedSrc : array<u32>;
@group(0) @binding(1) var<storage, read_write> outA : array<f32>;
@group(0) @binding(2) var<storage, read_write> outB : array<f32>;

@compute @workgroup_size(256, 1, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let idx = wid.y * 65536u + wid.x * 256u + lid.x;
  let w = packedSrc[idx];
  let inv = 1.0 / 65535.0;
  outA[idx] = f32(w & 0xffffu) * inv;
  outB[idx] = f32(w >> 16u) * inv;
}`}function sg(){return`
struct BlurParams {
  axis : u32,
  radius : u32,
  weightSum : f32,
  supPow : f32,
  k : array<vec4<f32>, 8>,
};
@group(0) @binding(0) var<storage, read> src : array<f32>;
@group(0) @binding(1) var<storage, read_write> dst : array<f32>;
@group(0) @binding(2) var<storage, read> sup : array<f32>;
@group(0) @binding(3) var<uniform> p : BlurParams;

fn blurSample(idx : u32, x : u32, y : u32, z : u32) -> f32 {
  var coord : i32 = i32(x);
  var stride : i32 = 1;
  if (p.axis == 1u) {
    coord = i32(y);
    stride = 256;
  } else if (p.axis == 2u) {
    coord = i32(z);
    stride = 65536;
  }
  let rad = i32(p.radius);
  var sum : f32 = 0.0;
  for (var o : i32 = -rad; o <= rad; o = o + 1) {
    let c = coord + o;
    if (c >= 0 && c < 256) {
      let kIdx = u32(o + rad);
      let w = p.k[kIdx >> 2u][kIdx & 3u];
      sum = sum + src[u32(i32(idx) + o * stride)] * w;
    }
  }
  return sum / p.weightSum;
}

@compute @workgroup_size(64, 4, 1)
fn blur_axis(@builtin(local_invocation_id) lid : vec3<u32>,
             @builtin(workgroup_id) wid : vec3<u32>) {
  let x = wid.x * 64u + lid.x;
  let y = wid.y * 4u + lid.y;
  let z = wid.z;
  let idx = (z * 256u + y) * 256u + x;
  dst[idx] = blurSample(idx, x, y, z);
}

@compute @workgroup_size(64, 4, 1)
fn blur_z_gate(@builtin(local_invocation_id) lid : vec3<u32>,
               @builtin(workgroup_id) wid : vec3<u32>) {
  let x = wid.x * 64u + lid.x;
  let y = wid.y * 4u + lid.y;
  let z = wid.z;
  let idx = (z * 256u + y) * 256u + x;
  let blurred = blurSample(idx, x, y, z);
  let sv = clamp(sup[idx], 0.0, 1.0);
  var gate : f32 = 0.0;
  if (sv > 0.0) {
    gate = select(pow(sv, p.supPow), sv, p.supPow == 1.0);
  }
  dst[idx] = clamp(blurred * gate, 0.0, 1.0);
}`}async function cg(e,t,n,r,i){let a=ih(rh,e),o=a.get(t);return o||(o=(async()=>dh(e,t,uh(e,t,n()),r,i))().catch(e=>{throw a.delete(t),e}),a.set(t,o)),o}function lg(e,t,n,r,i){t.fill(0);let a=X*X*X;if(!(i&&e[0]===r&&e[a-1]===r))return{hasBgSkip:!1};if(n.fill(0),(e instanceof Uint8Array||e instanceof Uint8ClampedArray)&&!(e.byteOffset&3)&&Number.isInteger(r)&&r>=0&&r<=255){let t=new Uint32Array(e.buffer,e.byteOffset,a>>>2),i=new Uint32Array(n.buffer,n.byteOffset,X*X>>>2),o=(r&255)*16843009>>>0,s=0;for(let e=0;e<X;e++)for(let e=0;e<16384;e++)i[e]|=t[s++]^o}else{let t=0,i=X*X;for(let a=0;a<X;a++)for(let a=0;a<i;a++,t++)e[t]!==r&&(n[a]=1)}let o=0;for(let e=0;e<X;e++){let r=e*X;for(let i=0;i<X;i++)n[r+i]!==0&&(t[i*X+e]=1,o++)}return o===0||o>=6e4?{hasBgSkip:!1}:{hasBgSkip:!0}}function ug(e){return e?`${e.grayMask}_${e.whiteMask}_${e.mixedGrayWhiteMask??0}_${e.csfMask}_${e.temperature}_${e.supportTemperature}`:`seg`}async function dg(e,t,n,r,i,a,o,{includeCls:s=!0,sequential:c=!1,shouldAbort:l=null}={}){let u=ih(nh,e),d=+!!r,f=i||`none`,p=+!!o.useUniformWeff,m=(t,n,r,i)=>dh(e,t,n,r,i),h=[`storage`,`storage`,`storage`,`storage`],g=[`read-only-storage`,`storage`,`storage`,`storage`,`storage`,`storage`,`read-only-storage`,`storage`,`uniform`,`uniform`,`uniform`],_=[`read-only-storage`,`read-only-storage`,`storage`,`storage`,`read-only-storage`,`uniform`],v=[`storage`,`storage`,`storage`,`storage`,`read-only-storage`,`read-only-storage`,{type:`uniform`,hasDynamicOffset:!0,minBindingSize:32}],y=[`storage`,`storage`,`storage`,`storage`,`read-only-storage`,`read-only-storage`,`read-only-storage`,`uniform`],b=[`read-only-storage`,`read-only-storage`,`read-only-storage`,`read-only-storage`,`storage`,`storage`,o.useUniformWeff?`uniform`:`read-only-storage`,`read-only-storage`,{type:`uniform`,hasDynamicOffset:!0,minBindingSize:32}],x=[`read-only-storage`,`read-only-storage`,`read-only-storage`,`read-only-storage`,`read-only-storage`,`read-only-storage`,`read-only-storage`,`storage`,`uniform`,`uniform`,`uniform`],S=`128|init|${t.cs}|${t.activation}|${d}`,C=`128|conv0|${t.cs}|${t.dilations[0]}|${t.norm}|${d}|${f}`,w=`128|prep|${t.chan}|${t.cs}|${t.activation}|${t.norm}|${d}`,T=`128|flush|${t.cs}|${d}`,E=`128|norm|${t.cs}|${t.activation}|${t.norm}|${d}|a4`,D=`128|conv|${t.chan}|${t.cs}|${t.activation}|${t.norm}|${p}|${d}|${f}`,O=`128|cls|${t.chan}|${t.cs}|${t.nclass}|${n?.clsK4??0}|${o.numConvs}|${t.activation}|${t.norm}|${d}|${ug(a)}|c2`,k=()=>ah(u,S,()=>{let t=uh(e,`init_act8_128`,o.initActWgsl());return m(`init_act8_128`,t,`main`,h)}),A=()=>ah(u,C,async()=>{let t=uh(e,`conv0_128`,o.conv0Wgsl()),n=await Promise.all(o.halfPass0?[m(`conv0_128_lo`,t,`main_lo`,g),m(`conv0_128_hi`,t,`main_hi`,g),m(`conv0_128_bg_lo`,t,`main_bg_lo`,g),m(`conv0_128_bg_hi`,t,`main_bg_hi`,g)]:[m(`conv0_128`,t,`main`,g),m(`conv0_128_bg`,t,`main_bg`,g)]);return o.halfPass0?{lo:n[0],hi:n[1],bgLo:n[2],bgHi:n[3]}:{main:n[0],bg:n[1]}}),j=()=>ah(u,w,async()=>{let t=uh(e,`prep_128`,o.prepWgsl()),[n,r]=await Promise.all([m(`moments_finish_128`,t,`moments_finish`,_),m(`prep_weff_128`,t,`prep_weff`,_)]);return{pMomFin:n,pPrepW:r}}),M=()=>ah(u,T,()=>{let t=uh(e,`flush_128`,o.flushWgsl());return m(`flush_stage_128`,t,`main`,v)}),N=()=>ah(u,E,async()=>{let t=uh(e,`norm_128`,o.normWgsl()),[n,r]=await Promise.all([m(`norm_quant8_128`,t,`main`,y),m(`norm_halo_fill_128`,t,`norm_halo_fill`,y)]);return{pNorm:n,pNormHalo:r}}),P=()=>s?ah(u,O,()=>{let t=uh(e,`cls_128`,o.clsWgsl());return m(`classify_v4_128`,t,`main`,x)}):Promise.resolve(null),F=()=>ah(u,D,async()=>{let t=uh(e,`conv_128`,o.convWgsl());if(o.halfPassConv){let[e,n,r,i,a,o]=await Promise.all([m(`conv_128_lo`,t,`main_lo`,b),m(`conv_128_hi`,t,`main_hi`,b),m(`conv_128_ext_lo`,t,`main_ext_lo`,b),m(`conv_128_ext_hi`,t,`main_ext_hi`,b),m(`conv_128_bg_lo`,t,`main_bg_lo`,b),m(`conv_128_bg_hi`,t,`main_bg_hi`,b)]);return{lo:e,hi:n,extLo:r,extHi:i,bgLo:a,bgHi:o}}let[n,r,i]=await Promise.all([m(`conv_128`,t,`main`,b),m(`conv_128_ext`,t,`main_ext`,b),m(`conv_128_bg`,t,`main_bg`,b)]);return{main:n,ext:r,bg:i}});if(c){for(let e of[k,j,M,N,A,F,P]){if(l?.())return null;await e()}return null}let[I,L,R,z,B,ee,te]=await Promise.all([k(),A(),j(),M(),N(),P(),F()]);return{pInit:I,pMomFin:R.pMomFin,pPrepW:R.pPrepW,pFlush:z,pNorm:B.pNorm,pNormHalo:B.pNormHalo,pCls:ee,pConv0:L,pConv:te}}async function e_(e,t,n,r,i,a,o,s,{includeCls:c=!0,sequential:l=!1,shouldAbort:u=null}={}){let d=ih(nh,e),f=+!!r,p=i||`none`,m=+!!a,h=+!!s.useUniformWeff,g=+!!s.chunkableStd,_=(t,n,r,i)=>dh(e,t,n,r,i),v=[`storage`,`storage`],y=[`read-only-storage`,`storage`,`storage`,`read-only-storage`,`read-only-storage`,`storage`,`storage`,`read-only-storage`,`uniform`],b=[`read-only-storage`,`read-only-storage`,`storage`,`storage`,`storage`,`storage`,`read-only-storage`,`uniform`],x=[`storage`,`storage`,`read-only-storage`,`read-only-storage`,`read-only-storage`,`read-only-storage`,`read-only-storage`,`read-only-storage`,`uniform`],S=[`read-only-storage`,`read-only-storage`,`storage`,`storage`,`storage`,`storage`,s.useUniformWeff?`uniform`:`read-only-storage`,`read-only-storage`,s.chunkableStd?{type:`uniform`,hasDynamicOffset:!0,minBindingSize:32}:`uniform`],C=[`read-only-storage`,`read-only-storage`,`read-only-storage`,`read-only-storage`,`read-only-storage`,`read-only-storage`,`storage`,`read-only-storage`,`uniform`],w=`std|init|${t.cs}|${t.activation}|${f}|${m}`,T=`std|conv0|${t.cs}|${t.dilations[0]}|${t.norm}|${f}|${p}|${m}`,E=`std|prep|${t.chan}|${t.cs}|${t.activation}|${t.norm}|${f}|${m}`,D=`std|norm|${t.cs}|${t.activation}|${t.norm}|${f}|${m}|h16s`,O=`std|conv|${t.chan}|${t.cs}|${t.activation}|${t.norm}|${h}|${f}|${p}|${m}${g?`|chk1`:``}`,k=`std|cls|${t.chan}|${t.cs}|${t.nclass}|${n?.clsK4??0}|${t.activation}|${t.norm}|${f}|${m}|${ug(o)}|c2`,A=()=>ah(d,w,()=>{let t=uh(e,`init_act8`,s.initActWgsl());return _(`init_act8`,t,`main`,v)}),j=()=>ah(d,T,async()=>{let t=uh(e,`conv0`,s.conv0Wgsl()),n=await Promise.all(s.halfPass0?[_(`conv0_lo`,t,`main_lo`,y),_(`conv0_hi`,t,`main_hi`,y),_(`conv0_bg_lo`,t,`main_bg_lo`,y),_(`conv0_bg_hi`,t,`main_bg_hi`,y)]:[_(`conv0`,t,`main`,y),_(`conv0_bg`,t,`main_bg`,y)]);return s.halfPass0?{lo:n[0],hi:n[1],bgLo:n[2],bgHi:n[3]}:{main:n[0],bg:n[1]}}),M=()=>ah(d,E,async()=>{let t=uh(e,`prep`,s.prepWgsl()),[n,r]=await Promise.all([_(`moments_finish`,t,`moments_finish`,b),_(`prep_weff`,t,`prep_weff`,b)]);return{pMomFin:n,pPrepW:r}}),N=()=>ah(d,D,async()=>{let t=uh(e,`norm`,s.normWgsl()),[n,r]=await Promise.all([_(`norm_quant8`,t,`main`,x),_(`norm_halo_fill`,t,`norm_halo_fill`,x)]);return{pNorm:n,pNormHalo:r}}),P=()=>c?ah(d,k,()=>{let t=uh(e,`cls`,s.clsWgsl());return _(`classify_v4`,t,`main`,C)}):Promise.resolve(null),F=()=>ah(d,O,async()=>{let t=uh(e,`conv`,s.convWgsl());if(s.halfPassConv){let[e,n,r,i]=await Promise.all([_(`conv_lo`,t,`main_lo`,S),_(`conv_hi`,t,`main_hi`,S),_(`conv_ext_lo`,t,`main_ext_lo`,S),_(`conv_ext_hi`,t,`main_ext_hi`,S)]);return{lo:e,hi:n,extLo:r,extHi:i}}let[n,r]=await Promise.all([_(`conv`,t,`main`,S),_(`conv_ext`,t,`main_ext`,S)]);return{main:n,ext:r}});if(l){for(let e of[A,M,N,j,F,P]){if(u?.())return null;await e()}return null}let[I,L,R,z,B,ee]=await Promise.all([A(),j(),M(),N(),P(),F()]);return{pInit:I,pMomFin:R.pMomFin,pPrepW:R.pPrepW,pNorm:z.pNorm,pNormHalo:z.pNormHalo,pCls:B,pConv0:L,pConv:ee}}function t_(e,t,n,r,i){n.fill(0);let a=i&&e[0]===0&&e[e.length-1]===0,o=0,s=0;if(!a){if(r)for(let n=0;n<X;n++){let r=n*X*ip;for(let n=0;n<X;n++){let i=r+n*ip+32;for(let n=0;n<X;n++,s++,i++){let n=e[s];t[i]=n===0?0:um(n)}}}else for(let n=0;n<X;n++){let r=n*X*ip;for(let i=0;i<X;i++){let a=n*X*X+i*X;t.set(e.subarray(a,a+X),r+i*ip+32)}}return{hasBgSkip:!1}}for(let i=0;i<X;i++){let a=i*X*ip;for(let c=0;c<X;c++){let l=!1,u=a+c*ip+32;for(let n=0;n<X;n++,s++,u++){let n=e[s];n===0?t[u]=0:(t[u]=r?um(n):n,l=!0)}l&&(n[i*X+c]=1,o++)}}return o===0||o>=6e4?{hasBgSkip:!1}:{hasBgSkip:!0}}var n_=new Uint8Array(X*X),r_=new Uint8Array(X*X),i_=new Uint8Array(X*X),a_=new Uint8Array(X*X),o_=new Int32Array(X+1),s_=new Uint32Array(X*X);function c_(e,t,n){n.fill(0);for(let r=0;r<X;r++){let i=r*X,a=r-t,o=r+t;for(let r=0;r<X;r++){if(!e[i+r])continue;let s=r-t,c=r+t;if(a>=0){let e=a*X;s>=0&&(n[e+s]=1),n[e+r]=1,c<X&&(n[e+c]=1)}if(s>=0&&(n[i+s]=1),n[i+r]=1,c<X&&(n[i+c]=1),o>=0&&o<X){let e=o*X;s>=0&&(n[e+s]=1),n[e+r]=1,c<X&&(n[e+c]=1)}}}return n}function l_(e,t){t.fill(0);for(let n=0;n<X;n++){let r=n*X,i=n*64;for(let n=0;n<64;n++)if(e[i+n]){let e=r+(n<<2);t[e]=1,t[e+1]=1,t[e+2]=1,t[e+3]=1}}return t}function u_(e){let t=0;for(let n=0;n<Q;n++)t+=e[n];let n=new Uint32Array(t),r=0;for(let t=0;t<X;t++){let i=t*64;for(let a=0;a<64;a++)e[i+a]&&(n[r++]=t<<8|a)}return n}function d_(e){let t=0;for(let n=0;n<e.length;n++)t+=e[n];return t}var e1=function(e){let t=new Uint8Array(Q);if(e===1024)for(let e=0;e<32;e++)for(let n=0;n<32;n++){let r=e*8+(e*3+n*5&7),i=n*2+(e+n&1);t[r*64+i]=1}else if(e===512)for(let e=0;e<32;e++)for(let n=0;n<16;n++){let r=e*8+(e*3+n*5&7),i=n*4+(e+n*3&3);t[r*64+i]=1}else for(let e=0;e<16;e++)for(let n=0;n<16;n++){let r=e*16+(e*7+n*3&15),i=n*4+(e+n*3&3);t[r*64+i]=1}return t}(op);function t1(e,t,n,r){let i=n.length,a=()=>({isFull:!0,mode:`full`,writtenMask:null,computedMask:null,mainStrips:null,extStrips:null,nMomExt:0,normStrips:null,haloRows:null,bgStrip:null,extWeight:0});if(!r||!t.hasBgSkip)return{clsSkipped:!1,clsStrips:null,layers:Array.from({length:i},a)};let o=function(e){let t=new Uint8Array(Q);for(let n=0;n<X;n++){let r=n*X,i=n*64;for(let n=0;n<64;n++){let a=r+(n<<2);e[a]|e[a+1]|e[a+2]|e[a+3]&&(t[i+n]=1)}}return t}(function(e,t,n){let r=a_,i=o_;r.fill(0),n.fill(0),i[0]=0;for(let n=0;n<X;n++){let a=n*X;for(let t=0;t<X;t++)i[t+1]=i[t]+e[a+t];for(let e=0;e<X;e++)i[Math.min(X-1,e+t)+1]-i[Math.max(0,e-t)]>0&&(r[a+e]=1)}for(let e=0;e<X;e++){for(let t=0;t<X;t++)i[t+1]=i[t]+r[t*X+e];for(let r=0;r<X;r++)i[Math.min(X-1,r+t)+1]-i[Math.max(0,r-t)]>0&&(n[r*X+e]=1)}return n}(e,3,n_)),s=d_(o)<15800,c=s?u_(o):null,l=Array(i),u=null;for(let t=0;t<i;t++){let r=n[t],i=t&1?r_:n_,a=c_(t===0?e:u,r,i);if(t>0)for(let e=0;e<X;e++){let t=e<r||e>=X-r,n=e*X;for(let e=0;e<X;e++)(t||e<r||e>=X-r)&&(a[n+e]=1)}u=a;let o=new Uint8Array(Q);for(let e=0;e<X;e++){let t=e*X,n=e*64;for(let e=0;e<64;e++){let r=t+(e<<2);a[r]|a[r+1]|a[r+2]|a[r+3]||(o[n+e]=1)}}l[t]=o}let d=Array(i).fill(null);d[i-1]=o;let f=s&&i>=4&&n[i-1]<=2,p=Array(i).fill(null),m=Array(i).fill(null),h=Array(i).fill(null);if(f){let e=e1,t=d[i-1],n=new Uint8Array(Q),r=0;for(let i=0;i<Q;i++)e[i]&&!t[i]&&(n[i]=1,r++);r>0&&r<=op&&d_(t)+r<=15360&&(p[i-1]=n,m[i-1]=new Uint8Array(Q),h[i-1]=e)}let g=Array(i);for(let e=0;e<i;e++){let t=d_(l[e]),n=Q-t,r=p[e]!==null,o=r?d_(d[e])+d_(p[e]):1/0;if(t>=512&&n<=o){let n=new Uint8Array(Q),r=-1;for(let t=0;t<Q;t++)l[e][t]?r<0&&(r=t):n[t]=1;let i=n.slice();i[r]=1;let a={z:r>>>6,yWg:r&63,packed:r>>>6<<8|r&63},o=u_(n);g[e]={isFull:!1,mode:`rpure`,writtenMask:n,computedMask:i,mainStrips:o,extStrips:e===0?null:new Uint32Array([a.packed]),nMomExt:e===0?0:1,normStrips:o,haloRows:null,bgStrip:a,extWeight:t}}else if(r&&o<=15360){let t=d[e],n=p[e],r=m[e],o=h[e],s=u_(t),c=[],l=[];for(let e=0;e<X;e++){let t=e*64;for(let r=0;r<64;r++){let i=t+r;if(!n[i])continue;let a=e<<8|r;o[i]?c.push(a):l.push(a)}}let u=c.length;if(u===0){g[e]=a();continue}let f=new Uint32Array(c.length+l.length);f.set(c,0),f.set(l,c.length);let _=new Uint8Array(Q),v=new Uint8Array(Q);for(let e=0;e<Q;e++)_[e]=t[e]|r[e],v[e]=t[e]|n[e];g[e]={isFull:!1,mode:`bwd`,writtenMask:_,computedMask:v,mainStrips:s,extStrips:f,nMomExt:u,normStrips:e+1<i?u_(_):null,haloRows:null,bgStrip:null,extWeight:(Q-s.length)/u}}else g[e]=a()}for(let e=i-2;e>=0;e--)g[e].mode===`bwd`&&g[e+1].mode!==`bwd`&&(g[e]=a());for(let e=0;e<i-1;e++){let t=g[e];if(t.mode!==`rpure`)continue;let r=g[e+1],i=l_(t.writtenMask,i_),a=0;if(r.isFull)for(let e=0;e<X;e++){let t=e*X;for(let n=0;n<X;n++)i[t+n]||(s_[a++]=e<<8|n)}else{let t=c_(l_(r.computedMask,n_),n[e+1],r_);for(let e=0;e<X;e++){let n=e*X;for(let r=0;r<X;r++)t[n+r]&&!i[n+r]&&(s_[a++]=e<<8|r)}}a>0&&(t.haloRows=s_.slice(0,a))}return{clsSkipped:s,clsStrips:c,layers:g}}function n1(e,t=!1){if(t){if(e===`gelu_tanh`)return`fn act4(x : vec4<f32>) -> vec4<f32> {
  let u = clamp(vec4<f32>(0.7978845608028654) * (x + vec4<f32>(0.044715) * x * x * x), vec4<f32>(-9.0), vec4<f32>(9.0));
  return vec4<f32>(0.5) * x * (vec4<f32>(1.0) + tanh(u));
}`;if(e===`relu`)return`fn act4(x : vec4<f32>) -> vec4<f32> { return max(x, vec4<f32>(0.0)); }`;if(e===`elu`)return`fn act4(x : vec4<f32>) -> vec4<f32> { return select(exp(clamp(x, vec4<f32>(-20.0), vec4<f32>(0.0))) - vec4<f32>(1.0), x, x >= vec4<f32>(0.0)); }`;throw Error(`meshnet_fast_v4: unsupported activation '${e}'`)}if(e===`gelu_tanh`)return`fn act(x : f32) -> f32 {
  let u = clamp(0.7978845608028654 * (x + 0.044715 * x * x * x), -9.0, 9.0);
  return 0.5 * x * (1.0 + tanh(u));
}`;if(e===`relu`)return`fn act(x : f32) -> f32 { return max(x, 0.0); }`;if(e===`elu`)return`fn act(x : f32) -> f32 { return select(exp(clamp(x, -20.0, 0.0)) - 1.0, x, x >= 0.0); }`;throw Error(`meshnet_fast_v4: unsupported activation '${e}'`)}function r1(e){return e===`gelu_tanh`?{uZeroInt:32,uZeroFloat:32/255,uZeroWord:538976288,sterbenzSub:`18.0h`,zeroBin:32}:e===`relu`?{uZeroInt:0,uZeroFloat:0,uZeroWord:0,sterbenzSub:`1.0h`,zeroBin:0}:{uZeroInt:32,uZeroFloat:32/255,uZeroWord:538976288,sterbenzSub:`1.125h`,zeroBin:32}}function i1(e,t,n=`a * inv_qs`){return t?`pack4x8unorm((sign(${n}) * sqrt(abs(${n})) + vec4<f32>(${e.zeroBin.toFixed(1)})) * (1.0 / 255.0))`:`pack4x8unorm((${n} + vec4<f32>(${e.zeroBin.toFixed(1)})) * (1.0 / 255.0))`}function a1(e,t,n,r,i){return i?n?`
          let ${e}_u = vec4<f16>(vec2<f16>(unpack2x16float(((${t} & 0x00FF00FFu) << 2u) | 0x4C004C00u)), vec2<f16>(unpack2x16float(((${t} >> 6u) & 0x03FC03FCu) | 0x4C004C00u))) - vec4<f16>(${r.sterbenzSub});
          let ${e} = ${e}_u * abs(${e}_u);`:`
          let ${e}_u = (unpack4x8unorm(${t}) - vec4<f32>(${r.uZeroFloat})) * 15.9375;
          let ${e} = ${e}_u * abs(${e}_u);`:n?`
          let ${e} = vec4<f16>(vec2<f16>(unpack2x16float(((${t} & 0x00FF00FFu) << 2u) | 0x3C003C00u)), vec2<f16>(unpack2x16float(((${t} >> 6u) & 0x03FC03FCu) | 0x3C003C00u))) - vec4<f16>(${r.sterbenzSub});`:`
          let ${e} = unpack4x8unorm(${t}) - vec4<f32>(${r.uZeroFloat});`}function o1({chan:e,clsK4:t,nclass:n,V4:r,suf:i,readBiasStmt:a,biasExpr:o,probCfg:s}){let c=`    var acc0 = ${r}(0.0${i});
    var acc1 = ${r}(0.0${i});
    var acc2 = ${r}(0.0${i});
    var acc3 = ${r}(0.0${i});
    for (var c : u32 = 0u; c < ${e}u; c = c + 1u) {
      let wv = w16_4[w_cls + c * ${t}u + k4];
      let f = feat[c];
      acc0 = fma(f, ${r}(wv.x), acc0);
      acc1 = fma(f, ${r}(wv.y), acc1);
      acc2 = fma(f, ${r}(wv.z), acc2);
      acc3 = fma(f, ${r}(wv.w), acc3);
    }
    let k_base = k4 * 4u;
${a}`;if(!s&&t===1&&n===2)return`  var acc0 = ${r}(0.0${i});
  var acc1 = ${r}(0.0${i});
  for (var c : u32 = 0u; c < ${e}u; c = c + 1u) {
    let wv = w16_4[w_cls + c];
    let f = feat[c];
    acc0 = fma(f, ${r}(wv.x), acc0);
    acc1 = fma(f, ${r}(wv.y), acc1);
  }
  let k4 : u32 = 0u;
  let k_base : u32 = 0u;
${a}
  var best_v = vec4<f32>(-1.0e29);
  var best_k = vec4<u32>(0u);
  let l0 = vec4<f32>(acc0) + vec4<f32>(${o(0)});
  let m0 = l0 > best_v;
  best_v = select(best_v, l0, m0);
  best_k = select(best_k, vec4<u32>(0u), m0);
  let l1 = vec4<f32>(acc1) + vec4<f32>(${o(1)});
  let m1 = l1 > best_v;
  best_k = select(best_k, vec4<u32>(1u), m1);

  labels8[row_idx * ${Z}u + x4] = best_k.x | (best_k.y << 8u) | (best_k.z << 16u) | (best_k.w << 24u);`;if(!s)return`  var best_v = vec4<f32>(-1.0e29);
  var best_k = vec4<u32>(0u);

  for (var k4 : u32 = 0u; k4 < ${t}u; k4 = k4 + 1u) {
${c}
${$(4,e=>`    let l${e} = vec4<f32>(acc${e}) + vec4<f32>(${o(e)});
    let m${e} = l${e} > best_v;
    best_v = select(best_v, l${e}, m${e});
    best_k = select(best_k, vec4<u32>(k_base + ${e}u), m${e});
`)}  }

  labels8[row_idx * ${Z}u + x4] = best_k.x | (best_k.y << 8u) | (best_k.z << 16u) | (best_k.w << 24u);`;let l=`f32(${(1/Math.max(s.temperature,1e-6)).toExponential(8)})`,u=`f32(${(1/Math.max(s.supportTemperature,1e-6)).toExponential(8)})`,d=s.temperature===s.supportTemperature;return`  var max_v = vec4<f32>(-1.0e29);
  for (var k4 : u32 = 0u; k4 < ${t}u; k4 = k4 + 1u) {
${c}
${$(4,e=>`    if (k_base + ${e}u < ${n}u) {
      max_v = max(max_v, vec4<f32>(acc${e}) + vec4<f32>(${o(e)}));
    }
`)}  }

  var denom = vec4<f32>(0.0);
  var sup_denom = vec4<f32>(0.0);
  var bg_w = vec4<f32>(0.0);
  var gm_num = vec4<f32>(0.0);
  var wm_num = vec4<f32>(0.0);
  var csf_num = vec4<f32>(0.0);
  for (var k4 : u32 = 0u; k4 < ${t}u; k4 = k4 + 1u) {
${c}
${$(4,e=>`    let k${e} = k_base + ${e}u;
    if (k${e} < ${n}u) {
      let l${e} = vec4<f32>(acc${e}) + vec4<f32>(${o(e)});
      let v${e} = exp(clamp((l${e} - max_v) * ${l}, vec4<f32>(-80.0), vec4<f32>(0.0)));
      let s${e} = ${d?`v${e}`:`exp(clamp((l${e} - max_v) * ${u}, vec4<f32>(-80.0), vec4<f32>(0.0)))`};
      denom = denom + v${e};
      sup_denom = sup_denom + s${e};
      if (k${e} == 0u) { bg_w = s${e}; }
      let bit${e} = 1u << k${e};
      if ((${s.grayMask}u & bit${e}) != 0u) { gm_num = gm_num + v${e}; }
      if ((${s.whiteMask}u & bit${e}) != 0u) { wm_num = wm_num + v${e}; }
      if ((${s.mixedGrayWhiteMask??0}u & bit${e}) != 0u) { let hv${e} = v${e} * 0.5; gm_num = gm_num + hv${e}; wm_num = wm_num + hv${e}; }
      if ((${s.csfMask}u & bit${e}) != 0u) { csf_num = csf_num + v${e}; }
    }
`)}  }

  let inv_den = vec4<f32>(1.0) / max(denom, vec4<f32>(1.0e-20));
  let gm = clamp(gm_num * inv_den, vec4<f32>(0.0), vec4<f32>(1.0));
  let wm = clamp(wm_num * inv_den, vec4<f32>(0.0), vec4<f32>(1.0));
  let csf = clamp(csf_num * inv_den, vec4<f32>(0.0), vec4<f32>(1.0));
  let sup = clamp(vec4<f32>(1.0) - bg_w / max(sup_denom, vec4<f32>(1.0e-20)), vec4<f32>(0.0), vec4<f32>(1.0));
  let vox_base = row_idx * ${X}u + x4 * 4u;
  if (cp.pad0 == 0u) {
    labels8[vox_base]      = pack2x16unorm(vec2<f32>(gm.x, wm.x));
    labels8[vox_base + 1u] = pack2x16unorm(vec2<f32>(gm.y, wm.y));
    labels8[vox_base + 2u] = pack2x16unorm(vec2<f32>(gm.z, wm.z));
    labels8[vox_base + 3u] = pack2x16unorm(vec2<f32>(gm.w, wm.w));
  } else {
    labels8[vox_base]      = pack2x16unorm(vec2<f32>(csf.x, sup.x));
    labels8[vox_base + 1u] = pack2x16unorm(vec2<f32>(csf.y, sup.y));
    labels8[vox_base + 2u] = pack2x16unorm(vec2<f32>(csf.z, sup.z));
    labels8[vox_base + 3u] = pack2x16unorm(vec2<f32>(csf.w, sup.w));
  }`}function s1({device:e,hasF16:t,nvox:n,nclass:r=0,outBufBytes:i,inpBuf:a,act8_0:o,labels8Buf:s,readbackBuf:c,pInit:l,bgInit:u,pCls:d,bgCls:f,clsUbo:p,packed:m,modelEntry:h,probCfg:g,canGpuProb:_,probSlots:v,ownedBuffers:y,mkBuf:b}){let x=!1,S=!1,C=!1,w=!1,T=new Uint8Array(X*X),E=null,D=null,O=null,k=null,A=null,j=null,M=(t,n)=>e.createBindGroup({layout:t,entries:n.map((e,t)=>({binding:t,resource:e&&e.buffer?e:{buffer:e}}))});function N(){if(!E){let r=t?`prep_in_u8_f16`:`prep_in_u8_f32`;E=(async()=>{let{bgl:i,pipe:o}=await cg(e,r,()=>eg(!0,t),`main`,[`read-only-storage`,`storage`,`uniform`]);if(w)return null;let c=b(1024,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST);return{pipe:o,ubo:c,lutF32:/* @__PURE__ */ new Float32Array(256),bg:M(i,[{buffer:s,offset:0,size:n},a,c]),lastOffset:NaN,lastRange:NaN,lastClamp:null}})().catch(e=>{throw E=null,e})}return E}function P(){return O||=(async()=>{let{bgl:t,pipe:r}=await cg(e,`transpose_u8_v4`,tg,`main`,[`read-only-storage`,`storage`]);return w?null:{pipe:r,bg:M(t,[{buffer:s,offset:0,size:n},{buffer:a,offset:0,size:n}])}})().catch(e=>{throw O=null,e})}function F(){return k||=(async()=>{let{bgl:t,pipe:r}=await cg(e,`transpose_bitpack_u8_v4`,ng,`main`,[`read-only-storage`,`storage`]);if(w)return null;let i=n>>>3;return{pipe:r,bg:M(t,[{buffer:s,offset:0,size:n},{buffer:a,offset:0,size:i}]),packedBytes:i}})().catch(e=>{throw k=null,e})}function I(){return j||=(async()=>{let[t,n,r,a]=await Promise.all([cg(e,`prob_unpack_two`,og,`main`,[`read-only-storage`,`storage`,`storage`]),cg(e,`prob_blur_axis`,sg,`blur_axis`,[`read-only-storage`,`storage`,`read-only-storage`,`uniform`]),cg(e,`prob_blur_z_gate`,sg,`blur_z_gate`,[`read-only-storage`,`storage`,`read-only-storage`,`uniform`]),cg(e,`transpose_f32`,ag,`main`,[`read-only-storage`,`storage`])]);if(w)return null;let o=GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST,c=b(144,o),l=b(144,o),u=b(144,o),d=e=>({buffer:e,offset:0,size:i}),f=M(t.bgl,[d(v.pass0HoldBuf),d(v.y0),d(v.y1)]),p=M(t.bgl,[d(s),d(v.b),d(v.sup)]),m=[v.y0,v.y1,v.b].map(e=>({buf:e,bgBlurX:M(n.bgl,[d(e),d(s),d(v.sup),c]),bgBlurY:M(n.bgl,[d(s),d(e),d(v.sup),l]),bgBlurZ:M(r.bgl,[d(e),d(s),d(v.sup),u]),bgTranspose:M(a.bgl,[d(s),d(e)])}));return{pUnpack:t.pipe,pBlurAxis:n.pipe,pBlurZGate:r.pipe,pTransposeF32:a.pipe,bgUnpack0:f,bgUnpack1:p,tissues:m,uboX:c,uboY:l,uboZ:u,uboScratch:/* @__PURE__ */ new ArrayBuffer(144),lastBlurKey:null}})().catch(e=>{throw j=null,e})}return{prepareInput:async function({volume:r,ioOpts:c,useCone:d,padInputHost:f,headRowHost:p,hasF16Flag:m}){if(c?.gpuNativeInput){let h=c.normOffset??0,g=c.normRange||1,_=r instanceof Uint8Array||r instanceof Uint8ClampedArray,v=i>=n*4||o.size>=n*4;if(_){let t=lg(r,p,T,h,d),i=await N(),o=!!c.normClamp;if(i.lastOffset!==h||i.lastRange!==g||i.lastClamp!==o){for(let e=0;e<256;e++){let t=e===h?0:(e-h)/g;o&&(t>0?t>1&&(t=1):t=0),i.lutF32[e]=t}e.queue.writeBuffer(i.ubo,0,i.lutF32),i.lastOffset=h,i.lastRange=g,i.lastClamp=o}return e.queue.writeBuffer(s,0,r,0,n),{info:t,runPrePasses(e,t){(!S||C)&&(e.clearBuffer(a),S=!0,C=!1);let n=e.beginComputePass();if(n.setPipeline(i.pipe),n.setBindGroup(0,i.bg),n.dispatchWorkgroups(8,X,8),n.end(),t.push(`preprocess`),x){let n=e.beginComputePass();n.setPipeline(l.pipe),n.setBindGroup(0,u),n.dispatchWorkgroups(1,X,X),n.end(),t.push(`preprocess`),x=!1}}}}if(v){let c=lg(r,p,T,h,d),f=await function(){if(!D){let r=t?`prep_in_f32_f16`:`prep_in_f32_f32`;D=(async()=>{let{bgl:c,pipe:l}=await cg(e,r,()=>eg(!1,t),`main`,[`read-only-storage`,`storage`,`uniform`]);if(w)return null;let u=b(16,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST);return{pipe:l,ubo:u,f32Tmp:/* @__PURE__ */ new Float32Array(4),bgLabels:i>=n*4?M(c,[{buffer:s,offset:0,size:n*4},a,u]):null,bgAct0:o.size>=n*4?M(c,[{buffer:o,offset:0,size:n*4},a,u]):null}})().catch(e=>{throw D=null,e})}return D}(),m=!(i>=n*4),_=m?o:s,v=m?f.bgAct0:f.bgLabels,y=r instanceof Float32Array?r:Float32Array.from(r);return f.f32Tmp[0]=h,f.f32Tmp[1]=g,f.f32Tmp[2]=0,f.f32Tmp[3]=0,e.queue.writeBuffer(f.ubo,0,f.f32Tmp),e.queue.writeBuffer(_,0,y,0,n),{info:c,runPrePasses(e,t){(!S||C)&&(e.clearBuffer(a),S=!0,C=!1);let n=e.beginComputePass();if(n.setPipeline(f.pipe),n.setBindGroup(0,v),n.dispatchWorkgroups(8,X,8),n.end(),t.push(`preprocess`),x||m){let n=e.beginComputePass();n.setPipeline(l.pipe),n.setBindGroup(0,u),n.dispatchWorkgroups(1,X,X),n.end(),t.push(`preprocess`),x=!1}}}}let y=new Float32Array(n);for(let e=0;e<n;e++){let t=r[e];y[e]=t===h?0:(t-h)/g}let E=t_(ui(y,[X,X,X],[2,1,0]),f,p,m,d);return e.queue.writeBuffer(a,0,f),S=!0,C=!1,{info:E,runPrePasses(e,t){if(x){let n=e.beginComputePass();n.setPipeline(l.pipe),n.setBindGroup(0,u),n.dispatchWorkgroups(1,X,X),n.end(),t.push(`preprocess`),x=!1}}}}let h=t_(r,f,p,m,d);return e.queue.writeBuffer(a,0,f),S=!0,C=!1,{info:h,runPrePasses(e,t){if(x){let n=e.beginComputePass();n.setPipeline(l.pipe),n.setBindGroup(0,u),n.dispatchWorkgroups(1,X,X),n.end(),t.push(`preprocess`),x=!1}}}},finishAndReadback:async function({enc:t,schedule:o,passCategories:l,u4Tmp:u,ioOpts:y,paced:b=!1,onProgress:S=null}){let T=o.clsSkipped?o.clsStrips.length:X;if(!g){u[0]=m.clsVec4Off,u[1]=m.clsBiasOff,u[2]=+!o.clsSkipped,u[3]=0,e.queue.writeBuffer(p,0,u);{let e=t.beginComputePass();e.setPipeline(d.pipe),e.setBindGroup(0,f),T>0&&e.dispatchWorkgroups(1,o.clsSkipped?1:64,T),e.end(),l.push(`classify`)}if(y?.gpuNativeOutput){if(r===2){let r=await F(),i=t.beginComputePass();i.setPipeline(r.pipe),i.setBindGroup(0,r.bg),i.dispatchWorkgroups(8,X,8),i.end(),l.push(`postprocess`),C=!0,t.copyBufferToBuffer(a,0,c,0,r.packedBytes),e.queue.submit([t.finish()]),await c.mapAsync(GPUMapMode.READ,0,r.packedBytes);let o=function(e,t){let n=new Uint8Array(t),r=t>>>5;if(r>0){let t=new Uint32Array(n.buffer,0,r<<3);for(let n=0;n<r;n++){let r=e[n];if(r===0)continue;let i=n<<3;t[i]=rg[r&15],t[i+1]=rg[r>>>4&15],t[i+2]=rg[r>>>8&15],t[i+3]=rg[r>>>12&15],t[i+4]=rg[r>>>16&15],t[i+5]=rg[r>>>20&15],t[i+6]=rg[r>>>24&15],t[i+7]=rg[r>>>28]}}let i=t&31;if(i>0){let t=e[r]>>>0,a=r<<5;for(let e=0;e<i;e++)n[a+e]=t>>>e&1}return n}(new Uint32Array(c.getMappedRange(0,r.packedBytes)),n);return c.unmap(),b&&S&&S(1,``),[o]}let i=await P(),o=t.beginComputePass();o.setPipeline(i.pipe),o.setBindGroup(0,i.bg),o.dispatchWorkgroups(8,X,8),o.end(),l.push(`postprocess`),C=!0,t.copyBufferToBuffer(a,0,c,0,n),e.queue.submit([t.finish()]),await c.mapAsync(GPUMapMode.READ);let s=new Uint8Array(c.getMappedRange()).slice();return c.unmap(),b&&S&&S(1,``),[s]}if(r===2){let r=await(A||=(async()=>{let{bgl:t,pipe:r}=await cg(e,`bitpack_linear_u8_v4`,ig,`main`,[`read-only-storage`,`storage`]);if(w)return null;let i=n>>>3;return{pipe:r,bg:M(t,[{buffer:s,offset:0,size:n},{buffer:a,offset:0,size:i}]),packedBytes:i}})().catch(e=>{throw A=null,e})),i=t.beginComputePass();i.setPipeline(r.pipe),i.setBindGroup(0,r.bg),i.dispatchWorkgroups(256,8,1),i.end(),l.push(`postprocess`),C=!0,t.copyBufferToBuffer(a,0,c,0,r.packedBytes),e.queue.submit([t.finish()]),await c.mapAsync(GPUMapMode.READ,0,r.packedBytes);let o=function(e,t){let n=new Float32Array(t),r=t>>>5;for(let t=0;t<r;t++){let r=e[t];if(r===0)continue;let i=t<<5;for(;r!==0;){let e=r&-r;n[i+(31-Math.clz32(e))]=1,r^=e}}let i=t&31;if(i>0){let t=e[r]>>>0,a=r<<5;for(let e=0;e<i;e++)t>>>e&1&&(n[a+e]=1)}return n}(new Uint32Array(c.getMappedRange(0,r.packedBytes)),n);return c.unmap(),b&&S&&S(1,``),[o]}t.copyBufferToBuffer(s,0,c,0,i),e.queue.submit([t.finish()]),await c.mapAsync(GPUMapMode.READ);let h=new Uint8Array(c.getMappedRange()),g=new Float32Array(n);for(let e=0;e<n;e++)g[e]=h[e];return c.unmap(),b&&S&&S(1,``),[g]}if(_){let n=await I();u[0]=m.clsVec4Off,u[1]=m.clsBiasOff,u[2]=+!o.clsSkipped,u[3]=0,e.queue.writeBuffer(p,0,u),u[3]=1,e.queue.writeBuffer(v.clsUbo1,0,u);{let e=t.beginComputePass();e.setPipeline(d.pipe),e.setBindGroup(0,f),T>0&&e.dispatchWorkgroups(1,o.clsSkipped?1:64,T),e.end(),l.push(`classify`)}t.copyBufferToBuffer(s,0,v.pass0HoldBuf,0,i),o.clsSkipped&&t.clearBuffer(s,0,i);{let e=t.beginComputePass();e.setPipeline(d.pipe),e.setBindGroup(0,v.bgCls1),T>0&&e.dispatchWorkgroups(1,o.clsSkipped?1:64,T),e.end(),l.push(`classify`)}x=!0;let r=`${g.sigma}|${g.supportPower}`,a=g.sigma>0,h=a?Math.max(1,Math.round(3*g.sigma)):0;if(n.lastBlurKey!==r){let t=new Uint32Array(n.uboScratch),i=new Float32Array(n.uboScratch);i.fill(0);let o=1;if(a){o=0;for(let e=-h;e<=h;e++){let t=Math.exp(-.5*e*e/(g.sigma*g.sigma));i[4+e+h]=t,o+=t}}else i[4]=1;t[1]=h,i[2]=o,t[0]=0,i[3]=1,e.queue.writeBuffer(n.uboX,0,n.uboScratch),t[0]=1,e.queue.writeBuffer(n.uboY,0,n.uboScratch),t[0]=2,i[3]=g.supportPower,e.queue.writeBuffer(n.uboZ,0,n.uboScratch),n.lastBlurKey=r}{let e=t.beginComputePass();e.setPipeline(n.pUnpack),e.setBindGroup(0,n.bgUnpack0),e.dispatchWorkgroups(256,256,1),e.end(),l.push(`postprocess`);let r=t.beginComputePass();r.setPipeline(n.pUnpack),r.setBindGroup(0,n.bgUnpack1),r.dispatchWorkgroups(256,256,1),r.end(),l.push(`postprocess`)}b&&(e.queue.submit([t.finish()]),await e.queue.onSubmittedWorkDone(),S&&S(.992,``),await im(),t=e.createCommandEncoder());let _=!!y?.gpuNativeOutput;for(let r=0;r<3;r++){let o=n.tissues[r];if(a){let e=t.beginComputePass();e.setPipeline(n.pBlurAxis),e.setBindGroup(0,o.bgBlurX),e.dispatchWorkgroups(4,64,X),e.end(),l.push(`postprocess`);let r=t.beginComputePass();r.setPipeline(n.pBlurAxis),r.setBindGroup(0,o.bgBlurY),r.dispatchWorkgroups(4,64,X),r.end(),l.push(`postprocess`)}let c=t.beginComputePass();if(c.setPipeline(n.pBlurZGate),c.setBindGroup(0,o.bgBlurZ),c.dispatchWorkgroups(4,64,X),c.end(),l.push(`postprocess`),_){let e=t.beginComputePass();e.setPipeline(n.pTransposeF32),e.setBindGroup(0,o.bgTranspose),e.dispatchWorkgroups(8,X,8),e.end(),l.push(`postprocess`)}else r<2&&t.copyBufferToBuffer(s,0,o.buf,0,i);b&&(e.queue.submit([t.finish()]),await e.queue.onSubmittedWorkDone(),await im(),t=e.createCommandEncoder())}if(_&&y?.catLite){let n=await tp({device:e,enc:t,gmBuf:v.y0,wmBuf:v.y1,csfBuf:v.b,supBuf:v.sup,scratchBuf:s,readbackBuf:c,normOffset:y.normOffset,normRange:y.normRange,paced:b,yieldAfterChunk:im,...y.catLite});if(n)return b&&S&&S(1,``),n;t=e.createCommandEncoder()}let C=_?[v.y0,v.y1,v.b]:[v.y0,v.y1,s];t.copyBufferToBuffer(C[0],0,c,0,i),e.queue.submit([t.finish()]),await c.mapAsync(GPUMapMode.READ);let w=new Float32Array(c.getMappedRange()).slice();c.unmap();let E=async t=>{let n=e.createCommandEncoder();n.copyBufferToBuffer(t,0,c,0,i),e.queue.submit([n.finish()]),await c.mapAsync(GPUMapMode.READ);let r=new Float32Array(c.getMappedRange()).slice();return c.unmap(),r},D=await E(C[1]),O=await E(C[2]);return b&&S&&S(1,``),[w,D,O]}u[0]=m.clsVec4Off,u[1]=m.clsBiasOff,u[2]=+!o.clsSkipped,u[3]=0,e.queue.writeBuffer(p,0,u);{let e=t.beginComputePass();e.setPipeline(d.pipe),e.setBindGroup(0,f),T>0&&e.dispatchWorkgroups(1,o.clsSkipped?1:64,T),e.end(),l.push(`classify`),t.copyBufferToBuffer(s,0,c,0,i)}e.queue.submit([t.finish()]),await c.mapAsync(GPUMapMode.READ);let E=1/65535,D=new Uint16Array(c.getMappedRange()),O=new Float32Array(n),k=new Float32Array(n);for(let e=0;e<n;e++)O[e]=D[e*2]*E,k[e]=D[e*2+1]*E;c.unmap(),u[3]=1,e.queue.writeBuffer(p,0,u);let j=e.createCommandEncoder();o.clsSkipped&&j.clearBuffer(s,0,i);let N=j.beginComputePass();N.setPipeline(d.pipe),N.setBindGroup(0,f),T>0&&N.dispatchWorkgroups(1,o.clsSkipped?1:64,T),N.end(),l.push(`classify`),j.copyBufferToBuffer(s,0,c,0,i),e.queue.submit([j.finish()]),await c.mapAsync(GPUMapMode.READ);let L=new Uint16Array(c.getMappedRange()),R=new Float32Array(n),z=new Float32Array(n);for(let e=0;e<n;e++)R[e]=L[e*2]*E,z[e]=L[e*2+1]*E;c.unmap();let B=function(e,t,n,r){let[i,a,o]=n,s=i*a*o;if(!Array.isArray(e)||e.length!==3||e.some(e=>e.length!==s)||t.length!==s)throw Error(`Native WebGL2 tissue-prior dimensions do not match`);let c=ld(r,`partialVolumeSigma`,0,0,2),l=ld(r,`brainSupportPower`,1,1e-6,1e6),u=null,d=null,f=1;if(c>0){let e=Math.max(1,Math.round(3*c));d=new Float32Array(e*2+1),f=0;for(let t=-e;t<=e;t++){let n=Math.exp(-.5*t*t/(c*c));d[t+e]=n,f+=n}u=new Float32Array(s)}for(let r of e){let e=r;d&&(dd(r,u,n,1,d,f),dd(u,r,n,i,d,f),dd(r,u,n,i*a,d,f),e=u);for(let n=0;n<s;n++){let i=Math.max(0,Math.min(1,t[n]))**+l;r[n]=Math.max(0,Math.min(1,e[n]*i))}}return e}([O,k,R],z,[X,X,X],h);return y?.gpuNativeOutput?B.map(e=>ui(e,[X,X,X],[2,1,0])):B},warmupIoPipelines:function(){g?_&&I().catch(()=>{}):(N().catch(()=>{}),r===2?F().catch(()=>{}):P().catch(()=>{}))},dispose:function(){w=!0}}}function c1(e,t){if(e===`sg32`)return{decls:``,entryArgs:``,add:e=>`subgroupAdd(${e})`,min:e=>`subgroupMin(${e})`,max:e=>`subgroupMax(${e})`};let n=(t,n)=>{let r=e=>t===`+`?`  x = x + subgroupShuffleXor(x, ${e}u);`:`  x = ${t}(x, subgroupShuffleXor(x, ${e}u));`;return e===`sg64`?`fn ${n}(v : f32) -> f32 {
  var x = v;
${r(1)}
${r(2)}
${r(4)}
${r(8)}
${r(16)}
  return x;
}
`:`fn ${n}(v : f32, sg_size : u32) -> f32 {
  if (sg_size == 32u) { return ${t===`+`?`subgroupAdd`:t===`min`?`subgroupMin`:`subgroupMax`}(v); }
  var x = v;
${r(1)}
${r(2)}
${r(4)}
${r(8)}
${r(16)}
  return x;
}
`},r=(t===`none`?``:n(`+`,`sg32_add`))+n(`min`,`sg32_min`)+n(`max`,`sg32_max`);return e===`sg64`?{decls:r,entryArgs:``,add:e=>`sg32_add(${e})`,min:e=>`sg32_min(${e})`,max:e=>`sg32_max(${e})`}:{decls:r,entryArgs:`,
             @builtin(subgroup_size) sg_size : u32`,add:e=>`sg32_add(${e}, sg_size)`,min:e=>`sg32_min(${e}, sg_size)`,max:e=>`sg32_max(${e}, sg_size)`}}function l1({V4:e,sw:t,norm:n,writeMomFn:r,momParams:i,momArgs:a}){let o=n===`none`;return`var<workgroup> sh_sg  : array<${o?`vec2<f32>`:`vec4<f32>`}, 128>;
var<workgroup> sh_res : array<vec2<f32>, 32>;
${r}${o?`struct Sg32PackOut {
  q : u32,
  mv : vec4<f32>,
};
fn sg32_pack1(a : ${e}) -> Sg32PackOut {
  let f = vec4<f32>(a${t});
  let mn = subgroupMin(min(min(f.x, f.y), min(f.z, f.w)));
  let mx = subgroupMax(max(max(f.x, f.y), max(f.z, f.w)));
  let sp = mx - mn;
  return Sg32PackOut(
    pack4x8unorm((f - vec4<f32>(mn)) * select(0.0, 1.0 / sp, sp > 1e-7)),
    vec4<f32>(0.0, 0.0, mn, sp)
  );
}
`:`struct Sg32PackOut {
  q : u32,
  mv : vec4<f32>,
};
fn sg32_pack1(a : ${e}) -> Sg32PackOut {
  let f = vec4<f32>(a${t});
  let s = subgroupAdd(f.x + f.y + f.z + f.w);
  let q = subgroupAdd(dot(f, f));
  let mn = subgroupMin(min(min(f.x, f.y), min(f.z, f.w)));
  let mx = subgroupMax(max(max(f.x, f.y), max(f.z, f.w)));
  let sp = mx - mn;
  return Sg32PackOut(
    pack4x8unorm((f - vec4<f32>(mn)) * select(0.0, 1.0 / sp, sp > 1e-7)),
    vec4<f32>(s, q, mn, sp)
  );
}
`}${o?`fn sg_sub_reduce(a : ${e}) -> vec2<f32> {
  let f = vec4<f32>(a${t});
  let mn = subgroupMin(min(min(f.x, f.y), min(f.z, f.w)));
  let mx = subgroupMax(max(max(f.x, f.y), max(f.z, f.w)));
  return vec2<f32>(mn, mx);
}
`:`fn sg_sub_reduce(a : ${e}) -> vec4<f32> {
  let f = vec4<f32>(a${t});
  let s = subgroupAdd(f.x + f.y + f.z + f.w);
  let q = subgroupAdd(dot(f, f));
  let mn = subgroupMin(min(min(f.x, f.y), min(f.z, f.w)));
  let mx = subgroupMax(max(max(f.x, f.y), max(f.z, f.w)));
  return vec4<f32>(s, q, mn, mx);
}
`}fn reduce_pack4_sg(
  a0 : ${e}, a1 : ${e}, a2 : ${e}, a3 : ${e},
  h : u32, slane : u32, sg_size : u32, sg_id : u32,
  c_base : u32, c_lane : u32, ep_mv : ptr<function, vec4<f32>>, ${i}
) -> vec4<u32> {
  var out_q : vec4<u32>;
  if (sg_size == 32u) {
    let p0 = sg32_pack1(a0);
    let p1 = sg32_pack1(a1);
    let p2 = sg32_pack1(a2);
    let p3 = sg32_pack1(a3);
    var mv = *ep_mv;
    mv = select(mv, p0.mv, slane == c_lane + 0u);
    mv = select(mv, p1.mv, slane == c_lane + 1u);
    mv = select(mv, p2.mv, slane == c_lane + 2u);
    mv = select(mv, p3.mv, slane == c_lane + 3u);
    *ep_mv = mv;
    out_q = vec4<u32>(p0.q, p1.q, p2.q, p3.q);
  } else {
    let b0 = (h * 4u) * 4u + (slane / sg_size);
    let s0 = sg_sub_reduce(a0);
    let s1 = sg_sub_reduce(a1);
    let s2 = sg_sub_reduce(a2);
    let s3 = sg_sub_reduce(a3);
    if (sg_id == 0u) {
      sh_sg[b0 + 0u] = s0;
      sh_sg[b0 + 4u] = s1;
      sh_sg[b0 + 8u] = s2;
      sh_sg[b0 + 12u] = s3;
    }
    workgroupBarrier();
    if (slane < 4u) {
      let rb = (h * 4u + slane) * 4u;
${o?`      let p0 = sh_sg[rb];
      let p1 = sh_sg[rb + 1u];
      var rmn = min(p0.x, p1.x);
      var rmx = max(p0.y, p1.y);
      if (sg_size == 8u) {
        let p2 = sh_sg[rb + 2u];
        let p3 = sh_sg[rb + 3u];
        rmn = min(rmn, min(p2.x, p3.x));
        rmx = max(rmx, max(p2.y, p3.y));
      }
      let sp = rmx - rmn;
      sh_res[h * 4u + slane] = vec2<f32>(rmn, select(0.0, 1.0 / sp, sp > 1e-7));
      write_mom(c_base + slane, vec4<f32>(0.0, 0.0, rmn, sp), ${a});`:`      let p0 = sh_sg[rb];
      let p1 = sh_sg[rb + 1u];
      var rs = p0.x + p1.x;
      var rq = p0.y + p1.y;
      var rmn = min(p0.z, p1.z);
      var rmx = max(p0.w, p1.w);
      if (sg_size == 8u) {
        let p2 = sh_sg[rb + 2u];
        let p3 = sh_sg[rb + 3u];
        rs += p2.x + p3.x;
        rq += p2.y + p3.y;
        rmn = min(rmn, min(p2.z, p3.z));
        rmx = max(rmx, max(p2.w, p3.w));
      }
      let sp = rmx - rmn;
      sh_res[h * 4u + slane] = vec2<f32>(rmn, select(0.0, 1.0 / sp, sp > 1e-7));
      write_mom(c_base + slane, vec4<f32>(rs, rq, rmn, sp), ${a});`}
    }
    workgroupBarrier();
    let r0 = sh_res[h * 4u + 0u];
    let r1 = sh_res[h * 4u + 1u];
    let r2 = sh_res[h * 4u + 2u];
    let r3 = sh_res[h * 4u + 3u];
    out_q = vec4<u32>(
      pack4x8unorm((vec4<f32>(a0${t}) - vec4<f32>(r0.x)) * r0.y),
      pack4x8unorm((vec4<f32>(a1${t}) - vec4<f32>(r1.x)) * r1.y),
      pack4x8unorm((vec4<f32>(a2${t}) - vec4<f32>(r2.x)) * r2.y),
      pack4x8unorm((vec4<f32>(a3${t}) - vec4<f32>(r3.x)) * r3.y)
    );
  }
  return out_q;
}
`}async function u1(e,t,n,r,i,a,o,s){let c=X*X*X,l=o?c*4:c,u=t.dilations.length,d=t.cs/4,f=X*X*d*rp*4,p=(64*X+4)*t.cs*Z*4,m=(t.cs*2+4+(ap+sp)*t.cs)*16,h=e.limits||{},g=Math.min(h.maxStorageBufferBindingSize??1/0,h.maxBufferSize??1/0);if(f>g||p>g||m>g||l>g){let e=Math.ceil(Math.max(f,p,m,l)/1048576);throw Error(`meshnet_fast_v4: LowMem128 max buffer (${e} MiB) exceeds device limit (${g>>>20} MiB)`)}let _=function(e){let{cs:t,chan:n,nclass:r,clsK4:i,dilations:a,activation:o,norm:s,hasF16:c,subgroupMode:l=`none`,numConvs:u,probCfg:d}=e,f=t/4,p=t/2,m=t/4,h=f*rp,g=t*Z,_=t*2+4,v=_+ap*t,y=(4*t*u+i*4)/4,b=9*t*3*m,x=b,S=b+m,C=c&&m%2==0&&S*8<=65536,w=r1(o),T=o===`gelu_tanh`,E=c?`enable f16;
`:``,D=c&&l!==`none`,O=D?`enable subgroups;
`:``,k=c?`f16`:`f32`,A=c?`h`:`f`,j=`vec4<${k}>`,M=T||c?256:255,N=e=>{let n=e?`.xzyw`:``,r=(e,t,n)=>e===`stage_bg`?`stage[s_bg_base + ${t*Z}u] = ${n};`:e===`stage`?`stage[s_row_base + ${t*Z}u] = ${n};`:`if (use_act) { act8_${Math.floor(t/f)}[a_row_base + ${t%f*rp}u] = ${n}; } else { stage[s_row_base + ${t*Z}u] = ${n}; }`;if(D&&(l===`sg32`||l===`sg64`||l===`sg32_64`)){let e=c1(l,s);return{decls:e.decls,entryArgs:e.entryArgs,localHeader:``,emit:({accVar:i,cStart:a,cEnd:o,hrExpr:c,storeMode:l,momOffExpr:u,alsoWriteMomMain:d=!1,writeY8Expr:f=`true`})=>{let p=o-a,m=Math.ceil(p/32),h=f===`true`,g=$(m,e=>`  var ep_mv_${e} = vec4<f32>(0.0);
`);h||(g+=`  let ep_write_y8 = ${f};
`),g+=$(p,t=>{let o=a+t,c=Math.floor(t/32),u=t&31,d=r(l,o,`pack4x8unorm((f - vec4<f32>(lmn)) * inv)`),f=h?`    ${d}`:`    if (ep_write_y8) {
      ${d}
    }`;return s===`none`?`  {
    let f = vec4<f32>(${i}.v_${t}${n});
    let lmn = ${e.min(`min(min(f.x, f.y), min(f.z, f.w))`)};
    let lmx = ${e.max(`max(max(f.x, f.y), max(f.z, f.w))`)};
    let sp = lmx - lmn;
    let inv = select(0.0, 1.0 / sp, sp > 1e-7);
${f}
    ep_mv_${c} = select(ep_mv_${c}, vec4<f32>(0.0, 0.0, lmn, sp), slane == ${u}u);
  }
`:`  {
    let f = vec4<f32>(${i}.v_${t}${n});
    let ls = ${e.add(`f.x + f.y + f.z + f.w`)};
    let lq = ${e.add(`dot(f, f)`)};
    let lmn = ${e.min(`min(min(f.x, f.y), min(f.z, f.w))`)};
    let lmx = ${e.max(`max(max(f.x, f.y), max(f.z, f.w))`)};
    let sp = lmx - lmn;
    let inv = select(0.0, 1.0 / sp, sp > 1e-7);
${f}
    ep_mv_${c} = select(ep_mv_${c}, vec4<f32>(ls, lq, lmn, sp), slane == ${u}u);
  }
`});for(let e=0;e<m;e++){let n=a+e*32,r=Math.min(32,p-e*32);g+=`  if (slane < ${r}u) {
    let ep_c = ${n}u + slane;
    mom[${u} + (${c}) * ${t}u + ep_c] = ep_mv_${e};
    ${d?`mom[${_}u + (row_idx * 2u + sg) * ${t}u + ep_c] = ep_mv_${e};`:``}
  }
`}return g}}}if(D&&l===`sg_small`)return{decls:l1({V4:j,sw:n,norm:s,writeMomFn:`fn write_mom(c_out : u32, mv : vec4<f32>, mom_off : u32, main_off : u32, also_main : bool) {
  mom[mom_off + c_out] = mv;
  if (also_main) {
    mom[main_off + c_out] = mv;
  }
}
`,momParams:`mom_off : u32, main_off : u32, also_main : bool`,momArgs:`mom_off, main_off, also_main`}),entryArgs:`,
             @builtin(subgroup_size) sg_size : u32,
             @builtin(subgroup_invocation_id) sg_id : u32`,localHeader:`  let h = lid.y * 2u + sg;
`,emit:({accVar:e,cStart:n,cEnd:i,hrExpr:a,storeMode:o,momOffExpr:s,alsoWriteMomMain:c=!1,writeY8Expr:l=`true`})=>{let u=i-n,d=Math.ceil(u/32),f=l===`true`,p=`  let ep_mom_off = ${s} + (${a}) * ${t}u;
  let ep_main_off = ${c?`${_}u + (row_idx * 2u + sg) * ${t}u`:`0u`};
`;p+=$(d,e=>`  var ep_mv_${e} = vec4<f32>(0.0);
`),f||(p+=`  let ep_write_y8 = ${l};
`);for(let t=0;t<u;t+=4){let i=n+t,a=Math.floor(t/32),s=t&31,l=`      ${r(o,i,`qw.x`)}
      ${r(o,i+1,`qw.y`)}
      ${r(o,i+2,`qw.z`)}
      ${r(o,i+3,`qw.w`)}`,u=f?l.replace(/^ {6}/gm,`    `):`    if (ep_write_y8) {
${l}
    }`;p+=`  {
    let qw = reduce_pack4_sg(${e}.v_${t}, ${e}.v_${t+1}, ${e}.v_${t+2}, ${e}.v_${t+3}, h, slane, sg_size, sg_id, ${i}u, ${s}u, &ep_mv_${a}, ep_mom_off, ep_main_off, ${c});
${u}
  }
`}for(let e=0;e<d;e++){let t=n+e*32,r=Math.min(32,u-e*32);p+=`  if (sg_size == 32u && slane < ${r}u) {
    write_mom(${t}u + slane, ep_mv_${e}, ep_mom_off, ep_main_off, ${c});
  }
`}return p}};let i=`    let c_out = c_base + slane;
    mom[mom_off + c_out] = mv;
    if (also_main) {
      mom[main_off + c_out] = mv;
    }`;if(s===`none`&&c){let e=$(31,e=>`    {
      let m = sh_mm[rb + ${e+1}u];
      rmn = min(rmn, m.x);
      rmx = max(rmx, m.y);
    }
`);return{decls:`var<workgroup> sh_mm  : array<vec2<f16>, 1024>;
var<workgroup> sh_res : array<vec2<f32>, 32>;
fn vec_mm16(a : vec4<f16>) -> vec2<f16> {
  return vec2<f16>(min(min(a.x, a.y), min(a.z, a.w)), max(max(a.x, a.y), max(a.z, a.w)));
}
fn reduce_pack4(
  a0 : ${j}, a1 : ${j}, a2 : ${j}, a3 : ${j},
  h : u32, slane : u32, c_base : u32, mom_off : u32, main_off : u32, also_main : bool
) -> vec4<u32> {
  let b0 = (h * 4u) * 32u + slane;
  sh_mm[b0]       = vec_mm16(a0);
  sh_mm[b0 + 32u] = vec_mm16(a1);
  sh_mm[b0 + 64u] = vec_mm16(a2);
  sh_mm[b0 + 96u] = vec_mm16(a3);
  workgroupBarrier();
  if (slane < 4u) {
    let rb = (h * 4u + slane) * 32u;
    let m0 = sh_mm[rb];
    var rmn : f16 = m0.x;
    var rmx : f16 = m0.y;
${e}    let fmn = f32(rmn);
    let sp = f32(rmx) - fmn;
    sh_res[h * 4u + slane] = vec2<f32>(fmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(0.0, 0.0, fmn, sp);
${i}
  }
  workgroupBarrier();
  let f0 = vec4<f32>(a0${n});
  let f1 = vec4<f32>(a1${n});
  let f2 = vec4<f32>(a2${n});
  let f3 = vec4<f32>(a3${n});
  let r0 = sh_res[h * 4u + 0u];
  let r1 = sh_res[h * 4u + 1u];
  let r2 = sh_res[h * 4u + 2u];
  let r3 = sh_res[h * 4u + 3u];
  return vec4<u32>(
    pack4x8unorm((f0 - vec4<f32>(r0.x)) * r0.y),
    pack4x8unorm((f1 - vec4<f32>(r1.x)) * r1.y),
    pack4x8unorm((f2 - vec4<f32>(r2.x)) * r2.y),
    pack4x8unorm((f3 - vec4<f32>(r3.x)) * r3.y)
  );
}
`,localHeader:`  let h = lid.y * 2u + sg;
`,emit:({accVar:e,cStart:n,cEnd:i,hrExpr:a,storeMode:o,momOffExpr:s,alsoWriteMomMain:c=!1,writeY8Expr:l=`true`})=>{let u=`  let ep_mom_off = ${s} + (${a}) * ${t}u;
  let ep_main_off = ${c?`${_}u + (row_idx * 2u + sg) * ${t}u`:`0u`};
`;for(let t=0;t<i-n;t+=4){let i=n+t;u+=`  {
    let qw = reduce_pack4(${e}.v_${t}, ${e}.v_${t+1}, ${e}.v_${t+2}, ${e}.v_${t+3}, h, slane, ${i}u, ep_mom_off, ep_main_off, ${c});
    if (${l}) {
      ${r(o,i,`qw.x`)}
      ${r(o,i+1,`qw.y`)}
      ${r(o,i+2,`qw.z`)}
      ${r(o,i+3,`qw.w`)}
    }
  }
`}return u}}}if(s===`none`){let e=$(32,e=>`    {
      let m = sh_mm[rb + ${e}u];
      rmn = min(rmn, m.x);
      rmx = max(rmx, m.y);
    }
`);return{decls:`var<workgroup> sh_mm  : array<vec2<f32>, 1024>;
var<workgroup> sh_res : array<vec2<f32>, 32>;
fn vec_mm(f : vec4<f32>) -> vec2<f32> {
  return vec2<f32>(min(min(f.x, f.y), min(f.z, f.w)), max(max(f.x, f.y), max(f.z, f.w)));
}
fn reduce_pack4(
  a0 : ${j}, a1 : ${j}, a2 : ${j}, a3 : ${j},
  h : u32, slane : u32, c_base : u32, mom_off : u32, main_off : u32, also_main : bool
) -> vec4<u32> {
  let f0 = vec4<f32>(a0${n});
  let f1 = vec4<f32>(a1${n});
  let f2 = vec4<f32>(a2${n});
  let f3 = vec4<f32>(a3${n});
  let b0 = (h * 4u) * 32u + slane;
  sh_mm[b0]       = vec_mm(f0);
  sh_mm[b0 + 32u] = vec_mm(f1);
  sh_mm[b0 + 64u] = vec_mm(f2);
  sh_mm[b0 + 96u] = vec_mm(f3);
  workgroupBarrier();
  if (slane < 4u) {
    let rb = (h * 4u + slane) * 32u;
    var rmn : f32 = 3.0e38;
    var rmx : f32 = -3.0e38;
${e}    let sp = rmx - rmn;
    sh_res[h * 4u + slane] = vec2<f32>(rmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(0.0, 0.0, rmn, sp);
${i}
  }
  workgroupBarrier();
  let r0 = sh_res[h * 4u + 0u];
  let r1 = sh_res[h * 4u + 1u];
  let r2 = sh_res[h * 4u + 2u];
  let r3 = sh_res[h * 4u + 3u];
  return vec4<u32>(
    pack4x8unorm((f0 - vec4<f32>(r0.x)) * r0.y),
    pack4x8unorm((f1 - vec4<f32>(r1.x)) * r1.y),
    pack4x8unorm((f2 - vec4<f32>(r2.x)) * r2.y),
    pack4x8unorm((f3 - vec4<f32>(r3.x)) * r3.y)
  );
}
`,localHeader:`  let h = lid.y * 2u + sg;
`,emit:({accVar:e,cStart:n,cEnd:i,hrExpr:a,storeMode:o,momOffExpr:s,alsoWriteMomMain:c=!1,writeY8Expr:l=`true`})=>{let u=`  let ep_mom_off = ${s} + (${a}) * ${t}u;
  let ep_main_off = ${c?`${_}u + (row_idx * 2u + sg) * ${t}u`:`0u`};
`;for(let t=0;t<i-n;t+=4){let i=n+t;u+=`  {
    let qw = reduce_pack4(${e}.v_${t}, ${e}.v_${t+1}, ${e}.v_${t+2}, ${e}.v_${t+3}, h, slane, ${i}u, ep_mom_off, ep_main_off, ${c});
    if (${l}) {
      ${r(o,i,`qw.x`)}
      ${r(o,i+1,`qw.y`)}
      ${r(o,i+2,`qw.z`)}
      ${r(o,i+3,`qw.w`)}
    }
  }
`}return u}}}if(c){let e=$(31,e=>{let t=e+1;return`    {
      let s = sh_sq[rb + ${t}u];
      let m = sh_mm[rb + ${t}u];
      rs += s.x;
      rq += s.y;
      rmn = min(rmn, m.x);
      rmx = max(rmx, m.y);
    }
`});return{decls:`var<workgroup> sh_sq  : array<vec2<f32>, 1024>;
var<workgroup> sh_mm  : array<vec2<f16>, 1024>;
var<workgroup> sh_res : array<vec2<f32>, 32>;
fn vec_mm16(a : vec4<f16>) -> vec2<f16> {
  return vec2<f16>(min(min(a.x, a.y), min(a.z, a.w)), max(max(a.x, a.y), max(a.z, a.w)));
}
fn reduce_pack4(
  a0 : ${j}, a1 : ${j}, a2 : ${j}, a3 : ${j},
  h : u32, slane : u32, c_base : u32, mom_off : u32, main_off : u32, also_main : bool
) -> vec4<u32> {
  let f0 = vec4<f32>(a0${n});
  let f1 = vec4<f32>(a1${n});
  let f2 = vec4<f32>(a2${n});
  let f3 = vec4<f32>(a3${n});
  let b0 = (h * 4u) * 32u + slane;
  sh_sq[b0]       = vec2<f32>(f0.x + f0.y + f0.z + f0.w, dot(f0, f0));
  sh_sq[b0 + 32u] = vec2<f32>(f1.x + f1.y + f1.z + f1.w, dot(f1, f1));
  sh_sq[b0 + 64u] = vec2<f32>(f2.x + f2.y + f2.z + f2.w, dot(f2, f2));
  sh_sq[b0 + 96u] = vec2<f32>(f3.x + f3.y + f3.z + f3.w, dot(f3, f3));
  sh_mm[b0]       = vec_mm16(a0);
  sh_mm[b0 + 32u] = vec_mm16(a1);
  sh_mm[b0 + 64u] = vec_mm16(a2);
  sh_mm[b0 + 96u] = vec_mm16(a3);
  workgroupBarrier();
  if (slane < 4u) {
    let rb = (h * 4u + slane) * 32u;
    let s0 = sh_sq[rb];
    let m0 = sh_mm[rb];
    var rs : f32 = s0.x;
    var rq : f32 = s0.y;
    var rmn : f16 = m0.x;
    var rmx : f16 = m0.y;
${e}    let fmn = f32(rmn);
    let sp = f32(rmx) - fmn;
    sh_res[h * 4u + slane] = vec2<f32>(fmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(rs, rq, fmn, sp);
${i}
  }
  workgroupBarrier();
  let r0 = sh_res[h * 4u + 0u];
  let r1 = sh_res[h * 4u + 1u];
  let r2 = sh_res[h * 4u + 2u];
  let r3 = sh_res[h * 4u + 3u];
  return vec4<u32>(
    pack4x8unorm((f0 - vec4<f32>(r0.x)) * r0.y),
    pack4x8unorm((f1 - vec4<f32>(r1.x)) * r1.y),
    pack4x8unorm((f2 - vec4<f32>(r2.x)) * r2.y),
    pack4x8unorm((f3 - vec4<f32>(r3.x)) * r3.y)
  );
}
`,localHeader:`  let h = lid.y * 2u + sg;
`,emit:({accVar:e,cStart:n,cEnd:i,hrExpr:a,storeMode:o,momOffExpr:s,alsoWriteMomMain:c=!1,writeY8Expr:l=`true`})=>{let u=`  let ep_mom_off = ${s} + (${a}) * ${t}u;
  let ep_main_off = ${c?`${_}u + (row_idx * 2u + sg) * ${t}u`:`0u`};
`;for(let t=0;t<i-n;t+=4){let i=n+t;u+=`  {
    let qw = reduce_pack4(${e}.v_${t}, ${e}.v_${t+1}, ${e}.v_${t+2}, ${e}.v_${t+3}, h, slane, ${i}u, ep_mom_off, ep_main_off, ${c});
    if (${l}) {
      ${r(o,i,`qw.x`)}
      ${r(o,i+1,`qw.y`)}
      ${r(o,i+2,`qw.z`)}
      ${r(o,i+3,`qw.w`)}
    }
  }
`}return u}}}let a=$(32,e=>`    {
      let s = sh_sq[rb + ${e}u];
      let m = sh_mm[rb + ${e}u];
      rs += s.x;
      rq += s.y;
      rmn = min(rmn, m.x);
      rmx = max(rmx, m.y);
    }
`);return{decls:`var<workgroup> sh_sq  : array<vec2<f32>, 512>;
var<workgroup> sh_mm  : array<vec2<f32>, 512>;
var<workgroup> sh_res : array<vec2<f32>, 16>;
fn vec_mm(f : vec4<f32>) -> vec2<f32> {
  return vec2<f32>(min(min(f.x, f.y), min(f.z, f.w)), max(max(f.x, f.y), max(f.z, f.w)));
}
fn reduce_pack2(
  a0 : ${j}, a1 : ${j},
  h : u32, slane : u32, c_base : u32, mom_off : u32, main_off : u32, also_main : bool
) -> vec2<u32> {
  let f0 = vec4<f32>(a0${n});
  let f1 = vec4<f32>(a1${n});
  let b0 = (h * 2u) * 32u + slane;
  sh_sq[b0]       = vec2<f32>(f0.x + f0.y + f0.z + f0.w, dot(f0, f0));
  sh_sq[b0 + 32u] = vec2<f32>(f1.x + f1.y + f1.z + f1.w, dot(f1, f1));
  sh_mm[b0]       = vec_mm(f0);
  sh_mm[b0 + 32u] = vec_mm(f1);
  workgroupBarrier();
  if (slane < 2u) {
    let rb = (h * 2u + slane) * 32u;
    var rs : f32 = 0.0;
    var rq : f32 = 0.0;
    var rmn : f32 = 3.0e38;
    var rmx : f32 = -3.0e38;
${a}    let sp = rmx - rmn;
    sh_res[h * 2u + slane] = vec2<f32>(rmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(rs, rq, rmn, sp);
${i}
  }
  workgroupBarrier();
  let r0 = sh_res[h * 2u + 0u];
  let r1 = sh_res[h * 2u + 1u];
  return vec2<u32>(
    pack4x8unorm((f0 - vec4<f32>(r0.x)) * r0.y),
    pack4x8unorm((f1 - vec4<f32>(r1.x)) * r1.y)
  );
}
`,localHeader:`  let h = lid.y * 2u + sg;
`,emit:({accVar:e,cStart:n,cEnd:i,hrExpr:a,storeMode:o,momOffExpr:s,alsoWriteMomMain:c=!1,writeY8Expr:l=`true`})=>{let u=`  let ep_mom_off = ${s} + (${a}) * ${t}u;
  let ep_main_off = ${c?`${_}u + (row_idx * 2u + sg) * ${t}u`:`0u`};
`;for(let t=0;t<i-n;t+=2){let i=n+t;u+=`  {
    let qw = reduce_pack2(${e}.v_${t}, ${e}.v_${t+1}, h, slane, ${i}u, ep_mom_off, ep_main_off, ${c});
    if (${l}) {
      ${r(o,i,`qw.x`)}
      ${r(o,i+1,`qw.y`)}
    }
  }
`}return u}}},P=()=>`
@group(0) @binding(0) var<storage, read_write> act0 : array<u32>;
@group(0) @binding(1) var<storage, read_write> act1 : array<u32>;
@group(0) @binding(2) var<storage, read_write> act2 : array<u32>;
@group(0) @binding(3) var<storage, read_write> act3 : array<u32>;
@compute @workgroup_size(${rp}, 1, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let row_base = (wid.z * 256u + wid.y) * ${h}u + lid.x;
  let val = ${w.uZeroWord}u;
  for (var c : u32 = 0u; c < ${f}u; c = c + 1u) {
    let idx = row_base + c * ${rp}u;
    act0[idx] = val;
    act1[idx] = val;
    act2[idx] = val;
    act3[idx] = val;
  }
}`,F=a[0],I=!c&&t>=16,L=()=>{let e=N(!1),n=(e,t)=>{let n=e/4;return $(t/4-n,e=>{let t=n+e,r=t*4;return`          {
            let w0 = w16_4[wb + ${t}u];
            let w1 = w16_4[wb + ${m+t}u];
            let w2 = w16_4[wb + ${2*m+t}u];
            a_${r}     = fma(vn, ${j}(w0.x), fma(vc, ${j}(w1.x), fma(vp, ${j}(w2.x), a_${r})));
            a_${r+1} = fma(vn, ${j}(w0.y), fma(vc, ${j}(w1.y), fma(vp, ${j}(w2.y), a_${r+1})));
            a_${r+2} = fma(vn, ${j}(w0.z), fma(vc, ${j}(w1.z), fma(vp, ${j}(w2.z), a_${r+2})));
            a_${r+3} = fma(vn, ${j}(w0.w), fma(vc, ${j}(w1.w), fma(vp, ${j}(w2.w), a_${r+3})));
          }
`})},r=Math.floor(F/4),i=F%4,a=``;a=i===0?`
        let vn = inp_4[base - ${r}u];
        let vc = inp_4[base];
        let vp = inp_4[base + ${r}u];`:r===0&&i===1?`
        let vL = inp_4[base - 1u];
        let vc = inp_4[base];
        let vR = inp_4[base + 1u];
        let vn = ${j}(vL.w, vc.xyz);
        let vp = ${j}(vc.yzw, vR.x);`:i===1?`
        let vL = inp_4[base - ${r+1}u];
        let vN = inp_4[base - ${r}u];
        let vc = inp_4[base];
        let vP = inp_4[base + ${r}u];
        let vR = inp_4[base + ${r+1}u];
        let vn = ${j}(vL.w, vN.xyz);
        let vp = ${j}(vP.yzw, vR.x);`:i===2?`
        let vL = inp_4[base - ${r+1}u];
        let vN = ${r===0?`inp_4[base]`:`inp_4[base - ${r}u]`};
        let vc = ${r===0?`vN`:`inp_4[base]`};
        let vP = ${r===0?`vN`:`inp_4[base + ${r}u]`};
        let vR = inp_4[base + ${r+1}u];
        let vn = ${j}(vL.zw, vN.xy);
        let vp = ${j}(vP.zw, vR.xy);`:`
        let vL = inp_4[base - ${r+1}u];
        let vN = ${r===0?`inp_4[base]`:`inp_4[base - ${r}u]`};
        let vc = ${r===0?`vN`:`inp_4[base]`};
        let vP = ${r===0?`vN`:`inp_4[base + ${r}u]`};
        let vR = inp_4[base + ${r+1}u];
        let vn = ${j}(vL.yzw, vN.x);
        let vp = ${j}(vP.w, vR.xyz);`;let o=(e,r,i,o)=>{let c=o-i,l=$(c,e=>`  v_${e} : ${j},
`),u=$(c,e=>{let n=i+e;if(s===`none`){let e=3*t+n;return`  var a_${n} = ${j}(${k}(qmeta_u[${e>>>2}u][${e&3}u]));
`}return`  var a_${n} = ${j}(0.0${A});
`}),d=Array.from({length:c},(e,t)=>`a_${i+t}`).join(`, `);return`struct ${r} {
${l}};
fn ${e}(y : i32, z : i32, x_pad : u32) -> ${r} {
${u}  var tap_yz : u32 = 0u;
  for (var dz : i32 = -1; dz <= 1; dz = dz + 1) {
    let sz = z + dz * ${F};
    for (var dy : i32 = -1; dy <= 1; dy = dy + 1) {
      let sy = y + dy * ${F};
      if ((u32(sz) | u32(sy)) < 256u) {
        let base = (u32(sz) * 256u + u32(sy)) * ${rp}u + x_pad;
${a}
        let wb = tap_yz * ${3*m}u;
${n(i,o)}
      }
      tap_yz = tap_yz + 1u;
    }
  }
  return ${r}(${d});
}
`},c=(t,n,r,i,a)=>{let o=a?`  let y = i32(p0.bg_y0 + lid.y);
  let z = i32(p0.bg_z0);`:`  var y : i32;
  var z : i32;
  if (p0.is_full != 0u) {
    y = i32(wid.y * 4u + lid.y);
    z = i32(wid.z);
  } else {
    let pk = strips0_u[wid.z >> 2u][wid.z & 3u];
    y = i32((pk & 255u) * 4u + lid.y);
    z = i32(pk >> 8u);
  }`,s=a?`lid.y * 2u + sg`:`row_idx * 2u + sg`,c=a?`${v}u`:`${_}u`,l=a?`  let s_bg_base = (16384u + lid.y) * ${g}u + lid.x;`:`  let row_idx = u32(z) * 256u + u32(y);
  let use_act = u32(z) < 192u;
  let a_row_base = row_idx * ${h}u + x_pad;
  let s_row_base = ((u32(z) & 63u) * 256u + u32(y)) * ${g}u + lid.x;`;return`
@compute @workgroup_size(256, 1, 1)
fn ${t}(@builtin(local_invocation_index) lidx : u32,
             @builtin(workgroup_id) wid : vec3<u32>${e.entryArgs||``}) {
  let lid = vec3<u32>(lidx & 63u, lidx >> 6u, 0u);
  let sg = lid.x >> 5u;
  let slane = lid.x & 31u;
${e.localHeader}  let x_pad = lid.x + ${np}u;
${o}
  let acc = ${n}(y, z, x_pad);
${l}
${e.emit({accVar:`acc`,cStart:r,cEnd:i,hrExpr:s,storeMode:a?`stage_bg`:`conv0_split`,momOffExpr:c})}}`},l=I?o(`run_conv0_lo`,`Conv0AccLo`,0,p)+o(`run_conv0_hi`,`Conv0AccHi`,p,t)+c(`main_lo`,`run_conv0_lo`,0,p,!1)+c(`main_hi`,`run_conv0_hi`,p,t,!1)+c(`main_bg_lo`,`run_conv0_lo`,0,p,!0)+c(`main_bg_hi`,`run_conv0_hi`,p,t,!0):o(`run_conv0`,`Conv0Acc`,0,t)+c(`main`,`run_conv0`,0,t,!1)+c(`main_bg`,`run_conv0`,0,t,!0);return`${E}${O}
struct Params0 {
  is_full : u32,
  bg_y0 : u32,
  bg_z0 : u32,
  pad0 : u32,
};
@group(0) @binding(0) var<storage, read> inp_4 : array<${j}>;
@group(0) @binding(1) var<storage, read_write> act8_0 : array<u32>;
@group(0) @binding(2) var<storage, read_write> act8_1 : array<u32>;
@group(0) @binding(3) var<storage, read_write> act8_2 : array<u32>;
@group(0) @binding(4) var<storage, read_write> act8_3 : array<u32>;
@group(0) @binding(5) var<storage, read_write> stage : array<u32>;
@group(0) @binding(6) var<storage, read> w16_4 : array<${j}>;
@group(0) @binding(7) var<storage, read_write> mom : array<vec4<f32>>;
@group(0) @binding(8) var<uniform> qmeta_u : array<vec4<f32>, ${t}>;
@group(0) @binding(9) var<uniform> strips0_u : array<vec4<u32>, 4096>;
@group(0) @binding(10) var<uniform> p0 : Params0;
${e.decls}${l}`},R=()=>`${E}
${n1(o)}
struct PrepParams {
  meta_off : u32,
  next_w_vec4_off : u32,
  next_meta_off : u32,
  has_next : u32,
  is_first : u32,
  is_full : u32,
  n_main_strips : u32,
  n_ext_hr : u32,
  ext_weight : f32,
  pad0 : u32,
  pad1 : u32,
  pad2 : u32,
};
@group(0) @binding(0) var<storage, read> w16_4 : array<${j}>;
@group(0) @binding(1) var<storage, read> qmeta : array<f32>;
@group(0) @binding(2) var<storage, read_write> mom : array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> w_eff : array<${j}>;
@group(0) @binding(4) var<storage, read> main_strips : array<u32>;
@group(0) @binding(5) var<uniform> pp : PrepParams;

${s===`gn`?`var<workgroup> fin_s  : array<f32, 256>;
var<workgroup> fin_q  : array<f32, 256>;
var<workgroup> fin_es : array<f32, 256>;
var<workgroup> fin_eq : array<f32, 256>;
`:``}var<workgroup> fin_mn : array<f32, 256>;
var<workgroup> fin_mx : array<f32, 256>;

@compute @workgroup_size(256, 1, 1)
fn moments_finish(@builtin(local_invocation_index) lid : u32,
                  @builtin(workgroup_id) wid : vec3<u32>) {
  let c = wid.x;
${s===`gn`?`  var s : f32 = 0.0;
  var q : f32 = 0.0;
  var es : f32 = 0.0;
  var eq : f32 = 0.0;
`:``}  var mn : f32 = 3.0e38;
  var mx : f32 = -3.0e38;
  if (pp.is_full != 0u) {
    for (var hr : u32 = lid; hr < ${ap}u; hr = hr + 256u) {
      let v = mom[${_}u + hr * ${t}u + c];
${s===`gn`?`      s  += v.x;
      q  += v.y;
`:``}      mn  = min(mn, v.z);
      mx  = max(mx, v.z + v.w);
    }
  } else {
    for (var si : u32 = lid; si < pp.n_main_strips; si = si + 256u) {
      let pk = main_strips[si];
      let base_hr = ((pk >> 8u) * 256u + (pk & 255u) * 4u) * 2u;
      for (var h : u32 = 0u; h < 8u; h = h + 1u) {
        let v = mom[${_}u + (base_hr + h) * ${t}u + c];
${s===`gn`?`        s  += v.x;
        q  += v.y;
`:``}        mn  = min(mn, v.z);
        mx  = max(mx, v.z + v.w);
      }
    }
    if (pp.is_first != 0u) {
      mn = min(mn, 0.0);
      mx = max(mx, 0.0);
    } else if (pp.n_ext_hr > 0u) {
      for (var e : u32 = lid; e < pp.n_ext_hr; e = e + 256u) {
        let v = mom[${v}u + e * ${t}u + c];
${s===`gn`?`        es += v.x;
        eq += v.y;
`:``}        mn  = min(mn, v.z);
        mx  = max(mx, v.z + v.w);
      }
    }
  }
${s===`gn`?`  fin_s[lid]  = s;
  fin_q[lid]  = q;
  fin_es[lid] = es;
  fin_eq[lid] = eq;
`:``}  fin_mn[lid] = mn;
  fin_mx[lid] = mx;
  workgroupBarrier();
  for (var stride : u32 = 128u; stride > 0u; stride = stride >> 1u) {
    if (lid < stride) {
${s===`gn`?`      fin_s[lid]  += fin_s[lid + stride];
      fin_q[lid]  += fin_q[lid + stride];
      fin_es[lid] += fin_es[lid + stride];
      fin_eq[lid] += fin_eq[lid + stride];
`:``}      fin_mn[lid]  = min(fin_mn[lid], fin_mn[lid + stride]);
      fin_mx[lid]  = max(fin_mx[lid], fin_mx[lid + stride]);
    }
    workgroupBarrier();
  }
  if (lid == 0u) {
    let mbase = pp.meta_off;
    let gamma = qmeta[mbase + c];
    let beta  = qmeta[mbase + ${t}u + c];
    let eps_base = qmeta[mbase + ${2*t}u + c];
    let q_prev = select(mom[${t*2}u].x, 1.0, pp.is_first != 0u);
    let eff_eps = eps_base / (q_prev * q_prev);
${s===`gn`?`    let total_s = fin_s[0] + pp.ext_weight * fin_es[0];
    let total_q = fin_q[0] + pp.ext_weight * fin_eq[0];
    let mean = total_s / 16777216.0;
    let varr = max(total_q / 16777216.0 - mean * mean, 0.0);
    let inv_std = inverseSqrt(varr + eff_eps);
`:`    let mean : f32 = 0.0;
    let inv_std : f32 = 1.0;
`}    let scale = inv_std * gamma;
    let shift = beta - mean * scale;
    let u_lo = fin_mn[0] * scale + shift;
    let u_hi = fin_mx[0] * scale + shift;
    let vmax = max(0.25, max(act(u_lo), act(u_hi)));
    ${o===`gelu_tanh`?`
    let qs = select(max(vmax / (223.0 * 223.0), 0.1705 / (32.0 * 32.0)), 1.0, c >= ${n}u);
    `:o===`relu`?`
    let qs = select(max(vmax / 255.0, 1e-6), 1.0, c >= ${n}u);
    `:`
    let qs = select(max(vmax / 223.0, 1.0 / 32.0), 1.0, c >= ${n}u);
    `}
    let sb = c * 2u;
    mom[sb]      = vec4<f32>(mean, inv_std, qs, 1.0 / qs);
    mom[sb + 1u] = vec4<f32>(scale, shift, 0.0, 0.0);
  }
}

@compute @workgroup_size(256, 1, 1)
fn prep_weff(@builtin(local_invocation_index) lid : u32) {
  if (pp.has_next == 0u) { return; }
  var q_ref : f32 = 1e-6;
  for (var ic : u32 = 0u; ic < ${n}u; ic = ic + 1u) {
    let qs = mom[ic * 2u].z;
    q_ref = max(q_ref, ${M.toFixed(1)} * qs);
  }
  ${s===`none`?`q_ref = 1.0;`:``}
  if (lid == 0u) {
    mom[${t*2}u] = vec4<f32>(q_ref, 0.0, 0.0, 0.0);
  }
  let scale_num = ${M.toFixed(1)} / q_ref;
  for (var idx : u32 = lid; idx < ${b}u; idx = idx + 256u) {
    let ic = (idx / ${3*m}u) % ${t}u;
    let qs = mom[ic * 2u].z;
    w_eff[idx] = w16_4[pp.next_w_vec4_off + idx] * ${k}(qs * scale_num);
  }
  if (lid < ${m}u) {
    ${s===`none`?`
    let mb = pp.next_meta_off + ${3*t}u + lid * 4u;
    w_eff[${x}u + lid] = ${j}(${k}(qmeta[mb]), ${k}(qmeta[mb + 1u]), ${k}(qmeta[mb + 2u]), ${k}(qmeta[mb + 3u]));
    `:`
    w_eff[${x}u + lid] = ${j}(0.0${A});
    `}
  }
}`,z=()=>`
struct BandFlushParams {
  is_full : u32,
  z_start : u32,
  strip_off : u32,
  pad0 : u32,
  pad1 : u32,
  pad2 : u32,
  pad3 : u32,
  pad4 : u32,
};
@group(0) @binding(0) var<storage, read_write> act8_0 : array<u32>;
@group(0) @binding(1) var<storage, read_write> act8_1 : array<u32>;
@group(0) @binding(2) var<storage, read_write> act8_2 : array<u32>;
@group(0) @binding(3) var<storage, read_write> act8_3 : array<u32>;
@group(0) @binding(4) var<storage, read> stage : array<u32>;
@group(0) @binding(5) var<storage, read> strips : array<u32>;
@group(0) @binding(6) var<uniform> fp : BandFlushParams;

@compute @workgroup_size(64, 4, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let x4 = lid.x;
  let x_pad = x4 + ${np}u;
  var y : u32;
  var z : u32;
  if (fp.is_full != 0u) {
    y = wid.y * 4u + lid.y;
    z = fp.z_start + wid.z;
  } else {
    let pk = strips[fp.strip_off + wid.z] & 0xFFFFu;
    y = (pk & 255u) * 4u + lid.y;
    z = pk >> 8u;
  }
  let a_base = (z * 256u + y) * ${h}u + x_pad;
  let s_base = ((z & 63u) * 256u + y) * ${g}u + x4;
  for (var c : u32 = 0u; c < ${f}u; c = c + 1u) {
    let a_off = a_base + c * ${rp}u;
    act8_0[a_off] = stage[s_base + c * ${Z}u];
    act8_1[a_off] = stage[s_base + (${f}u + c) * ${Z}u];
    act8_2[a_off] = stage[s_base + (${2*f}u + c) * ${Z}u];
    act8_3[a_off] = stage[s_base + (${3*f}u + c) * ${Z}u];
  }
}`,B=i1(w,T,`aq`),ee=(e,t)=>{let n=e*f;return`
  for (var cl : u32 = 0u; cl < ${f}u; cl = cl + 1u) {
    let c = ${n}u + cl;
    let inv_qs = mom[c * 2u].w;
    let st = mom[c * 2u + 1u];
    let rm = mom[mom_base + c];
    let q_word = ${t?`stage[s_bg_base + c * ${Z}u]`:`select(stage[s_base + c * ${Z}u], act8_${e}[a_base + cl * ${rp}u], use_act)`};
    let yv = unpack4x8unorm(q_word) * rm.w + vec4<f32>(rm.z);
    let aq = act4(yv * st.x + vec4<f32>(st.y)) * inv_qs;
    act8_${e}[a_base + cl * ${rp}u] = ${B};
  }`},te=()=>`${n1(o,!0)}
struct NormParams {
  is_full : u32,
  bg_row : u32,
  halo_off : u32,
  n_halo : u32,
};
@group(0) @binding(0) var<storage, read_write> act8_0 : array<u32>;
@group(0) @binding(1) var<storage, read_write> act8_1 : array<u32>;
@group(0) @binding(2) var<storage, read_write> act8_2 : array<u32>;
@group(0) @binding(3) var<storage, read_write> act8_3 : array<u32>;
@group(0) @binding(4) var<storage, read> stage : array<u32>;
@group(0) @binding(5) var<storage, read> mom : array<vec4<f32>>;
@group(0) @binding(6) var<storage, read> norm_aux : array<u32>;
@group(0) @binding(7) var<uniform> np : NormParams;

@compute @workgroup_size(64, 4, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let x4 = lid.x;
  let sg = x4 >> 5u;
  let x_pad = x4 + ${np}u;
  var y : u32;
  var z : u32;
  if (np.is_full != 0u) {
    y = wid.y * 4u + lid.y;
    z = wid.z;
  } else {
    let pk = norm_aux[wid.z];
    y = (pk & 255u) * 4u + lid.y;
    z = pk >> 8u;
  }
  let row_idx = z * 256u + y;
  let use_act = z < 192u;
  let a_base = row_idx * ${h}u + x_pad;
  let s_base = ((z & 63u) * 256u + y) * ${g}u + x4;
  let mom_base = ${_}u + (row_idx * 2u + sg) * ${t}u;
${$(4,e=>ee(e,!1))}
}

@compute @workgroup_size(64, 4, 1)
fn norm_halo_fill(@builtin(local_invocation_id) lid : vec3<u32>,
                  @builtin(workgroup_id) wid : vec3<u32>) {
  let idx = wid.y * 4u + lid.y;
  if (idx >= np.n_halo) { return; }
  let x4 = lid.x;
  let sg = x4 >> 5u;
  let x_pad = x4 + ${np}u;
  let s_bg_base = 16384u * ${g}u + x4;
  let mom_base = ${v}u + sg * ${t}u;
  let dst_row = norm_aux[np.halo_off + idx];
  let a_base = dst_row * ${h}u + x_pad;
${$(4,e=>ee(e,!0))}
}`,ne=()=>{let e=!c&&t>=16,n=N(c),r=(e,t)=>a1(e,t,c,w,T),i=e=>`
          let uL = ${e}[base - off0];
          let uN = ${e}[base - off1];
          let uC = ${e}[base];
          let uP = ${e}[base + off1];
          let uR = ${e}[base + off0];
          let u_neg = (uL >> sh_l) | (uN << sh_r);
          let u_pos = (uP >> sh_r) | (uR << sh_l);`+r(`vn`,`u_neg`)+r(`vc`,`uC`)+r(`vp`,`u_pos`),a=(e,t)=>{let n=e/4,r=t/4;if(C){let e=m/2,t=m,i=``;for(let a=n;a<r;a+=2){let n=a*4,r=a/2;i+=`          {
            let wp0 = w_eff_u[wbu + ${r}u];
            let wp1 = w_eff_u[wbu + ${e+r}u];
            let wp2 = w_eff_u[wbu + ${t+r}u];
            let w0a = u4_lo(wp0);
            let w0b = u4_hi(wp0);
            let w1a = u4_lo(wp1);
            let w1b = u4_hi(wp1);
            let w2a = u4_lo(wp2);
            let w2b = u4_hi(wp2);
            a_${n}     = fma(vn, vec4<f16>(w0a.x), fma(vc, vec4<f16>(w1a.x), fma(vp, vec4<f16>(w2a.x), a_${n})));
            a_${n+1} = fma(vn, vec4<f16>(w0a.y), fma(vc, vec4<f16>(w1a.y), fma(vp, vec4<f16>(w2a.y), a_${n+1})));
            a_${n+2} = fma(vn, vec4<f16>(w0a.z), fma(vc, vec4<f16>(w1a.z), fma(vp, vec4<f16>(w2a.z), a_${n+2})));
            a_${n+3} = fma(vn, vec4<f16>(w0a.w), fma(vc, vec4<f16>(w1a.w), fma(vp, vec4<f16>(w2a.w), a_${n+3})));
            a_${n+4} = fma(vn, vec4<f16>(w0b.x), fma(vc, vec4<f16>(w1b.x), fma(vp, vec4<f16>(w2b.x), a_${n+4})));
            a_${n+5} = fma(vn, vec4<f16>(w0b.y), fma(vc, vec4<f16>(w1b.y), fma(vp, vec4<f16>(w2b.y), a_${n+5})));
            a_${n+6} = fma(vn, vec4<f16>(w0b.z), fma(vc, vec4<f16>(w1b.z), fma(vp, vec4<f16>(w2b.z), a_${n+6})));
            a_${n+7} = fma(vn, vec4<f16>(w0b.w), fma(vc, vec4<f16>(w1b.w), fma(vp, vec4<f16>(w2b.w), a_${n+7})));
          }
`}return i}return $(r-n,e=>{let t=n+e,r=t*4;return`          {
            let w0 = w_eff[wb + ${t}u];
            let w1 = w_eff[wb + ${m+t}u];
            let w2 = w_eff[wb + ${2*m+t}u];
            a_${r}     = fma(vn, ${j}(w0.x), fma(vc, ${j}(w1.x), fma(vp, ${j}(w2.x), a_${r})));
            a_${r+1} = fma(vn, ${j}(w0.y), fma(vc, ${j}(w1.y), fma(vp, ${j}(w2.y), a_${r+1})));
            a_${r+2} = fma(vn, ${j}(w0.z), fma(vc, ${j}(w1.z), fma(vp, ${j}(w2.z), a_${r+2})));
            a_${r+3} = fma(vn, ${j}(w0.w), fma(vc, ${j}(w1.w), fma(vp, ${j}(w2.w), a_${r+3})));
          }
`})},o=(e,t,n)=>{let r=e*f,o=`(${f}u + cp.pad0)`;return C?`        for (var ic : u32 = 0u; ic < ${o}; ic = ic + 1u) {
          let base = row_off + ic * ${rp}u;
${i(`act8_${e}`)}
          let wbu = wbu_tap + ${r?`(${r}u + ic)`:`ic`} * ${3*m/2}u;
${a(t,n)}
        }
`:`        for (var ic : u32 = 0u; ic < ${o}; ic = ic + 1u) {
          let base = row_off + ic * ${rp}u;
${i(`act8_${e}`)}
          let wb = wb_tap + ${r?`(${r}u + ic)`:`ic`} * ${3*m}u;
${a(t,n)}
        }
`},l=(e,n,r,i)=>{let a=i-r,c=$(a,e=>`  v_${e} : ${j},
`),l=$(a,e=>{let t=r+e;if(s===`none`){let e=t>>>2,n=[`x`,`y`,`z`,`w`][t&3];if(C){let r=x+e>>>1,i=x+e&1?`u4_hi`:`u4_lo`;return`  var a_${t} = ${j}(${i}(w_eff_u[${r}u]).${n});
`}return`  var a_${t} = ${j}(w_eff[${x+e}u].${n});
`}return`  var a_${t} = ${j}(0.0${A});
`}),u=C?`        let wbu_tap = tap_yz * ${t*3*m/2}u;
`:`        let wb_tap = tap_yz * ${t*3*m}u;
`,d=Array.from({length:a},(e,t)=>`a_${r+t}`).join(`, `);return`struct ${n} {
${c}};
fn ${e}(y : i32, z : i32, x_pad : u32, dp : u32) -> ${n} {
${l}  let d_step = i32(dp & 63u);
  let off0 = (dp >> 6u) & 15u;
  let off1 = (dp >> 10u) & 15u;
  let sh_r = (dp >> 14u) & 31u;
  let sh_l = (dp >> 19u) & 31u;
  var tap_yz : u32 = 0u;
  for (var dz : i32 = -1; dz <= 1; dz = dz + 1) {
    let sz = z + dz * d_step;
    for (var dy : i32 = -1; dy <= 1; dy = dy + 1) {
      let sy = y + dy * d_step;
      if ((u32(sz) | u32(sy)) < 256u) {
        let row_off = (u32(sz) * 256u + u32(sy)) * ${h}u + x_pad;
${u}${$(4,e=>o(e,r,i))}      }
      tap_yz = tap_yz + 1u;
    }
  }
  return ${n}(${d});
}
`},u=(e,t,r,i,a)=>{let o=``;o=a===`bg`?`
  let y = i32(cp.bg_y0 + lid.y);
  let z = i32(cp.bg_z0);`:a===`ext`?`
  let pk_full = strips[cp.ext_off + wid.z];
  let ext_orig = pk_full >> 16u;
  let pk = pk_full & 0xFFFFu;
  let y = i32((pk & 255u) * 4u + lid.y);
  let z = i32(pk >> 8u);`:`
  var y : i32;
  var z : i32;
  if (cp.is_full != 0u) {
    y = i32(wid.y * 4u + lid.y);
    z = i32(cp.z_start + wid.z);
  } else {
    let pk = strips[cp.strip_off + wid.z] & 0xFFFFu;
    y = i32((pk & 255u) * 4u + lid.y);
    z = i32(pk >> 8u);
  }`;let s=a===`bg`?`lid.y * 2u + sg`:a===`ext`?`ext_orig * 8u + lid.y * 2u + sg`:`row_idx * 2u + sg`,c=a===`main`?`${_}u`:`${v}u`,l=a===`bg`?`stage_bg`:`stage`,u=a===`main`?`true`:`(((dp >> 24u) & 1u) != 0u)`,d=a===`bg`?`  let row_idx = u32(z) * 256u + u32(y);
  let s_bg_base = (16384u + lid.y) * ${g}u + x4;`:`  let row_idx = u32(z) * 256u + u32(y);
  let s_row_base = ((u32(z) & 63u) * 256u + u32(y)) * ${g}u + x4;`;return`
@compute @workgroup_size(256, 1, 1)
fn ${e}(@builtin(local_invocation_index) lidx : u32,
             @builtin(workgroup_id) wid : vec3<u32>${n.entryArgs||``}) {
  let lid = vec3<u32>(lidx & 63u, lidx >> 6u, 0u);
  let x4 = lid.x;
  let sg = x4 >> 5u;
  let slane = x4 & 31u;
${n.localHeader}  let x_pad = x4 + ${np}u;
${o}
  let dp = cp.d_pack;
  let acc = ${t}(y, z, x_pad, dp);
${d}
${n.emit({accVar:`acc`,cStart:r,cEnd:i,hrExpr:s,storeMode:l,momOffExpr:c,alsoWriteMomMain:a!==`main`,writeY8Expr:u})}}`},d=e?l(`run_conv_lo`,`ConvAccLo`,0,p)+l(`run_conv_hi`,`ConvAccHi`,p,t)+u(`main_lo`,`run_conv_lo`,0,p,`main`)+u(`main_hi`,`run_conv_hi`,p,t,`main`)+u(`main_ext_lo`,`run_conv_lo`,0,p,`ext`)+u(`main_ext_hi`,`run_conv_hi`,p,t,`ext`)+u(`main_bg_lo`,`run_conv_lo`,0,p,`bg`)+u(`main_bg_hi`,`run_conv_hi`,p,t,`bg`):l(`run_conv`,`ConvAcc`,0,t)+u(`main`,`run_conv`,0,t,`main`)+u(`main_ext`,`run_conv`,0,t,`ext`)+u(`main_bg`,`run_conv`,0,t,`bg`),y=C?`fn u4_lo(u : vec4<u32>) -> vec4<f16> {
  return vec4<f16>(vec2<f16>(unpack2x16float(u.x)), vec2<f16>(unpack2x16float(u.y)));
}
fn u4_hi(u : vec4<u32>) -> vec4<f16> {
  return vec4<f16>(vec2<f16>(unpack2x16float(u.z)), vec2<f16>(unpack2x16float(u.w)));
}
@group(0) @binding(6) var<uniform> w_eff_u : array<vec4<u32>, ${Math.ceil(S/2)}>;`:`@group(0) @binding(6) var<storage, read> w_eff : array<${j}>;`;return`${E}${O}
struct BandConvParams {
  is_full : u32,
  z_start : u32,
  strip_off : u32,
  ext_off : u32,
  d_pack : u32,
  bg_y0 : u32,
  bg_z0 : u32,
  pad0 : u32,
};
@group(0) @binding(0) var<storage, read> act8_0 : array<u32>;
@group(0) @binding(1) var<storage, read> act8_1 : array<u32>;
@group(0) @binding(2) var<storage, read> act8_2 : array<u32>;
@group(0) @binding(3) var<storage, read> act8_3 : array<u32>;
@group(0) @binding(4) var<storage, read_write> stage : array<u32>;
@group(0) @binding(5) var<storage, read_write> mom : array<vec4<f32>>;
${y}
@group(0) @binding(7) var<storage, read> strips : array<u32>;
@group(0) @binding(8) var<uniform> cp : BandConvParams;
${n.decls}${d}`},re=e=>{let t=e*f;return`
  for (var cl : u32 = 0u; cl < ${f}u; cl = cl + 1u) {
    let c = ${t}u + cl;
    if (c < ${n}u) {
      let st = mom[c * 2u + 1u];
      let rm = mom[mom_base + c];
      let q_word = select(stage[s_base + c * ${Z}u], act8_${e}[a_base + cl * ${rp}u], use_act);
      let yv = unpack4x8unorm(q_word) * rm.w + vec4<f32>(rm.z);
      feat[c] = ${j}(act4(yv * st.x + vec4<f32>(st.y)));
    }
  }`};return{initActWgsl:P,conv0Wgsl:L,prepWgsl:R,flushWgsl:z,normWgsl:te,convWgsl:ne,clsWgsl:()=>`${E}
${n1(o,!0)}
struct ClsParams {
  w_vec4_off : u32,
  bias_off : u32,
  is_full : u32,
  pad0 : u32,
};
@group(0) @binding(0) var<storage, read> act8_0 : array<u32>;
@group(0) @binding(1) var<storage, read> act8_1 : array<u32>;
@group(0) @binding(2) var<storage, read> act8_2 : array<u32>;
@group(0) @binding(3) var<storage, read> act8_3 : array<u32>;
@group(0) @binding(4) var<storage, read> stage : array<u32>;
@group(0) @binding(5) var<storage, read> w16_4 : array<${j}>;
@group(0) @binding(6) var<storage, read> mom : array<vec4<f32>>;
@group(0) @binding(7) var<storage, read_write> labels8 : array<u32>;
@group(0) @binding(8) var<uniform> qmeta_u : array<vec4<f32>, ${y}>;
@group(0) @binding(9) var<uniform> cls_strips_u : array<vec4<u32>, 4096>;
@group(0) @binding(10) var<uniform> cp : ClsParams;

@compute @workgroup_size(64, 4, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let x4 = lid.x;
  let sg = x4 >> 5u;
  var y : u32;
  var z : u32;
  if (cp.is_full != 0u) {
    y = wid.y * 4u + lid.y;
    z = wid.z;
  } else {
    let pk = cls_strips_u[wid.z >> 2u][wid.z & 3u];
    y = (pk & 255u) * 4u + lid.y;
    z = pk >> 8u;
  }
  let row_idx = z * 256u + y;
  let use_act = z < 192u;
  let a_base = row_idx * ${h}u + x4 + ${np}u;
  let s_base = ((z & 63u) * 256u + y) * ${g}u + x4;
  let mom_base = ${_}u + (row_idx * 2u + sg) * ${t}u;

  var feat : array<${j}, ${n}>;
${$(4,e=>re(e))}

  let w_cls = cp.w_vec4_off;
  let b_vec4 = cp.bias_off >> 2u;
${o1({chan:n,clsK4:i,nclass:r,V4:j,suf:A,readBiasStmt:`    let bv = qmeta_u[b_vec4 + k4];`,biasExpr:e=>`bv.${[`x`,`y`,`z`,`w`][e]}`,probCfg:d})}
}`,qmetaVec4Len:y,numConvs:u,totalWEffVec4s:S,useUniformWeff:C,csQ:f,halfPass0:I,halfPassConv:!c&&t>=16}}({cs:t.cs,chan:t.chan,nclass:t.nclass,clsK4:n.clsK4,dilations:t.dilations,activation:t.activation,norm:t.norm,hasF16:r,subgroupMode:i,numConvs:u,probCfg:o});console.log(`[WebGPU-V4-128M] ${t.chan}ch(cs=${t.cs})/${t.nclass}cls (${u} convs, ${t.activation}, norm=${t.norm}${o?`, prob=3`:``}) | ${r?`f16+sterbenz`:`f32`} | ${rm(i)} | ZYCX-4Q+64slice | maxBuf=${(Math.max(f,p,m,l)/1048576).toFixed(1)} MiB`);let v=GPUBufferUsage.STORAGE,y=GPUBufferUsage.UNIFORM,b=GPUBufferUsage.COPY_DST,x=GPUBufferUsage.COPY_SRC,S=X*X*ip,C=S*(r?2:4),w=r?Math.ceil(_.totalWEffVec4s/2)*16:_.totalWEffVec4s*16,T=!!(o&&f>=l),E=!o&&t.nclass===2&&t.cs===8?c>>>3:l,D=lh(e,`128|${t.cs}|${+!!r}|${l}|${E}|${+!!T}`,()=>{let t=[],n=oh(e,t),r=n.alloc;return{buffers:t,named:{inpBuf:r(C,v|b|x),act8_0:r(f,v|b|x),act8_1:r(f,v|b|x),act8_2:r(f,v|b|x),act8_3:r(f,v|b|x),stageBuf:r(p,v),momBuf:r(m,v),labels8Buf:r(l,v|b|x),readbackBuf:r(E,GPUBufferUsage.MAP_READ|b),probPackTmpBuf:T?r(l,v|b|x):null},bytes:n.getBytes()}}),{inpBuf:O,act8_0:k,act8_1:A,act8_2:j,act8_3:M,stageBuf:N,momBuf:P,labels8Buf:F,readbackBuf:I,probPackTmpBuf:L}=D.named,R=[],z=oh(e,R),B=z.alloc,ee=B(r?n.wF16.byteLength:n.wF32.byteLength,v|b),te=B(n.qmetaF32.byteLength,v|y|b),ne=B(w,_.useUniformWeff?v|y:v),re=t.norm===`gn`&&!a?.disableConeSkip,ie=B(Q*4,y|b),V=B(Q*4,y|b),ae=Array.from({length:u},()=>B(re?Q*4:16,v|b)),oe=Array.from({length:u-1},()=>B(re?(Q+X*X)*4:16,v|b)),se=B(16,y|b),H=B(16,y|b),ce=Array.from({length:u},()=>B(48,y|b)),U=Array.from({length:u-1},()=>B(16,y|b)),le=Math.max(256,h.minUniformBufferOffsetAlignment||256),W=le>>>2,ue=Math.max(1,(u-1)*20),de=B(ue*le,y|b),et=new Uint32Array(ue*W),tt;e.queue.writeBuffer(ee,0,r?n.wF16:n.wF32),e.queue.writeBuffer(te,0,n.qmetaF32);try{tt=await dg(e,t,n,r,i,o,_)}catch(t){for(let e of R)e.destroy();if(R.length=0,D.pooled)sh.get(e)===D&&ch(e);else{for(let e of D.buffers)e.destroy();D.buffers.length=0}throw t}let{pInit:nt,pMomFin:rt,pPrepW:it,pFlush:at,pNorm:ot,pNormHalo:st,pCls:ct,pConv0:G,pConv:lt}=tt,K=(t,n)=>e.createBindGroup({layout:t,entries:n.map((e,t)=>({binding:t,resource:e&&e.buffer?e:{buffer:e}}))}),ut=K(nt.bgl,[k,A,j,M]);{let t=e.createCommandEncoder(),n=t.beginComputePass();n.setPipeline(nt.pipe),n.setBindGroup(0,ut),n.dispatchWorkgroups(1,X,X),n.end(),e.queue.submit([t.finish()])}let dt=K((_.halfPass0?G.lo:G.main).bgl,[O,k,A,j,M,N,ee,P,{buffer:te,offset:0,size:t.cs*16},ie,se]),en=K(ct.bgl,[k,A,j,M,N,ee,P,F,te,V,H]),tn=T?B(16,y|b):null,nn=T?K(ct.bgl,[k,A,j,M,N,ee,P,F,te,V,tn]):null,rn=s1({device:e,hasF16:r,nvox:c,nclass:t.nclass,outBufBytes:l,inpBuf:O,act8_0:k,labels8Buf:F,readbackBuf:I,pInit:nt,bgInit:ut,pCls:ct,bgCls:en,clsUbo:H,packed:n,modelEntry:a,probCfg:o,canGpuProb:T,probSlots:T?{clsUbo1:tn,bgCls1:nn,pass0HoldBuf:L,y0:k,y1:A,b:j,sup:M}:null,ownedBuffers:R,mkBuf:B}),q=ce.map((e,t)=>K(rt.bgl,[ee,te,P,ne,ae[t],e])),an=U.map((e,t)=>K(ot.bgl,[k,A,j,M,N,P,oe[t],e])),on={buffer:de,offset:0,size:32},sn=Array.from({length:u},(e,t)=>t===0?null:K(at.bgl,[k,A,j,M,N,ae[t],on])),cn=_.halfPassConv?lt.lo:lt.main,ln=Array.from({length:u},(e,t)=>t===0?null:K(cn.bgl,[k,A,j,M,N,P,ne,ae[t],on])),un=r?new Uint16Array(S):new Float32Array(S),dn=new Uint8Array(X*X),er=new Uint32Array(Q),tr=new Uint32Array(Q+X*X),nr=/* @__PURE__ */ new Uint32Array(12),rr=new Float32Array(nr.buffer),ir=/* @__PURE__ */ new Uint32Array(4),ar=(e,t,n,r,i,a,o,s)=>{let c=e*W;et[c]=+!!t,et[c+1]=n,et[c+2]=r,et[c+3]=i,et[c+4]=a,et[c+5]=o,et[c+6]=s,et[c+7]=0};async function or(i,o){if(i.length!==c)throw Error(`meshnet_fast_v4 expected ${c} voxels, got ${i.length}`);let d=t.norm===`gn`&&!a?.disableConeSkip,f=await rn.prepareInput({volume:i,ioOpts:o,useCone:d,padInputHost:un,headRowHost:dn,hasF16Flag:r}),p=f.info,m=t1(dn,p,t.dilations,d),h=Array(u);for(let n=0;n<u;n++){let r=m.layers[n],i=r.isFull?Q:r.mainStrips.length,a=r.isFull||!r.extStrips?0:r.extStrips.length,o=r.haloRows?r.haloRows.length:0;if(n===0){!r.isFull&&i>0&&(er.set(r.mainStrips,0),e.queue.writeBuffer(ie,0,er.subarray(0,i)),e.queue.writeBuffer(ae[0],0,er.subarray(0,i))),h[0]={L:r,nMain:i,nExt:a,nHalo:o};continue}let s=/* @__PURE__ */ new Uint32Array(8),c=/* @__PURE__ */ new Uint32Array(8),l=/* @__PURE__ */ new Uint32Array(8),d=/* @__PURE__ */ new Uint32Array(8);if(!r.isFull){if(i>0){er.set(r.mainStrips,0);for(let e=0;e<i;e++)c[r.mainStrips[e]>>>13]++;let e=0;for(let t=0;t<8;t++)s[t]=e,e+=c[t]}if(r.mode===`bwd`&&a>0){let t=Array.from({length:8},()=>[]);for(let e=0;e<a;e++){let n=r.extStrips[e];t[n>>>13].push((e&65535)<<16|n)}let o=i;for(let e=0;e<8;e++){l[e]=o;let n=t[e];d[e]=n.length;for(let e=0;e<n.length;e++)er[o++]=n[e]}e.queue.writeBuffer(ae[n],0,er.subarray(0,i+a))}else i>0&&e.queue.writeBuffer(ae[n],0,er.subarray(0,i))}let f=r.mode===`rpure`&&o>0||r.mode===`bwd`&&n+1<u,p=nm(t.dilations[n],f),g=(n-1)*20,_=r.bgStrip?r.bgStrip.yWg*4:0,v=r.bgStrip?r.bgStrip.z:0;for(let e=0;e<8;e++)ar(g+e,r.isFull,e*32,s[e],l[e],p,_,v);for(let e=0;e<6;e++)ar(g+8+e,r.isFull,e*32,s[e],0,0,0,0),ar(g+14+e,!1,e*32,l[e],0,0,0,0);h[n]={L:r,nMain:i,nExt:a,nHalo:o,mainCount:c,extCount:d,layerBaseSlot:g}}u>1&&e.queue.writeBuffer(de,0,et);let g=s.execMode===`calibrate`&&e.__v4WinCalibrated?e.__v4WinFast?`pipelined`:`paced`:s.execMode,v=[];if(g===`single`){let r=e.createCommandEncoder();f.runPrePasses(r,v),m.clsSkipped&&(r.clearBuffer(F,0,l),m.clsStrips.length>0&&e.queue.writeBuffer(V,0,m.clsStrips));for(let i=0;i<u;i++){let a=h[i],{L:o,nMain:s,nHalo:c}=a,l=o.nMomExt||0,d=o.isFull?Q:o.normStrips?o.normStrips.length:0;if(i===0){let t=o.isFull?64:1,n=o.isFull?X:s,i=!!(o.bgStrip&&c>0);if(ir[0]=+!!o.isFull,ir[1]=o.bgStrip?o.bgStrip.yWg*4:0,ir[2]=o.bgStrip?o.bgStrip.z:0,ir[3]=0,e.queue.writeBuffer(se,0,ir),_.halfPass0)for(let[e,a]of[[G.lo,G.bgLo],[G.hi,G.bgHi]]){let o=r.beginComputePass();o.setBindGroup(0,dt),n>0&&(o.setPipeline(e.pipe),o.dispatchWorkgroups(1,t,n)),i&&(o.setPipeline(a.pipe),o.dispatchWorkgroups(1,1,1)),o.end(),v.push(`conv0`)}else{let e=r.beginComputePass();e.setBindGroup(0,dt),n>0&&(e.setPipeline(G.main.pipe),e.dispatchWorkgroups(1,t,n)),i&&(e.setPipeline(G.bg.pipe),e.dispatchWorkgroups(1,1,1)),e.end(),v.push(`conv0`)}}else{let e=lt,t=ln[i],n=sn[i],{mainCount:s,extCount:c,layerBaseSlot:l}=a,u=o.mode===`rpure`&&!!o.bgStrip;for(let i=0;i<8;i++){if(i>=2){let e=i-2,t=o.isFull||s[e]>0,a=!o.isFull&&o.mode===`bwd`&&c[e]>0;if(t||a){let i=r.beginComputePass();i.setPipeline(at.pipe),t&&(i.setBindGroup(0,n,[(l+8+e)*le]),i.dispatchWorkgroups(1,o.isFull?64:1,o.isFull?32:s[e])),a&&(i.setBindGroup(0,n,[(l+14+e)*le]),i.dispatchWorkgroups(1,1,c[e])),i.end(),v.push(`flushStage`)}}let a=o.isFull||s[i]>0,d=!o.isFull&&o.mode===`bwd`&&c[i]>0,f=i===0&&u;if(!a&&!d&&!f)continue;let p=[(l+i)*le],m=o.isFull?64:1,h=o.isFull?32:s[i];if(_.halfPassConv)for(let[n,o,s]of[[e.lo,e.extLo,e.bgLo],[e.hi,e.extHi,e.bgHi]]){let e=r.beginComputePass();e.setBindGroup(0,t,p),a&&(e.setPipeline(n.pipe),e.dispatchWorkgroups(1,m,h)),d&&(e.setPipeline(o.pipe),e.dispatchWorkgroups(1,1,c[i])),f&&(e.setPipeline(s.pipe),e.dispatchWorkgroups(1,1,1)),e.end(),v.push(`convHidden`)}else{let n=r.beginComputePass();n.setBindGroup(0,t,p),a&&(n.setPipeline(e.main.pipe),n.dispatchWorkgroups(1,m,h)),d&&(n.setPipeline(e.ext.pipe),n.dispatchWorkgroups(1,1,c[i])),f&&(n.setPipeline(e.bg.pipe),n.dispatchWorkgroups(1,1,1)),n.end(),v.push(`convHidden`)}}}let f=i+1<u?n.w0Vec4s+i*n.hiddenVec4PerLayer:0;nr[0]=i*n.metaStride,nr[1]=f,nr[2]=(i+1)*n.metaStride,nr[3]=+(i+1<u),nr[4]=+(i===0),nr[5]=+!!o.isFull,nr[6]=s,nr[7]=l*8,rr[8]=o.extWeight||0,nr[9]=0,nr[10]=0,nr[11]=0,e.queue.writeBuffer(ce[i],0,nr);{let e=r.beginComputePass();e.setBindGroup(0,q[i]),e.setPipeline(rt.pipe),e.dispatchWorkgroups(t.cs,1,1),e.end(),v.push(`momentsPrep`)}if(i+1<u){{let e=r.beginComputePass();e.setBindGroup(0,q[i]),e.setPipeline(it.pipe),e.dispatchWorkgroups(1,1,1),e.end(),v.push(`momentsPrep`)}let t=o.isFull?0:d;if((t>0||c>0)&&(t>0&&tr.set(o.normStrips,0),c>0&&tr.set(o.haloRows,t),e.queue.writeBuffer(oe[i],0,tr.subarray(0,t+c))),ir[0]=+!!o.isFull,ir[1]=o.bgStrip?o.bgStrip.z*X+o.bgStrip.yWg*4:0,ir[2]=t,ir[3]=c,e.queue.writeBuffer(U[i],0,ir),o.isFull||d>0||c>0){let e=r.beginComputePass();e.setBindGroup(0,an[i]),(o.isFull||d>0)&&(e.setPipeline(ot.pipe),e.dispatchWorkgroups(1,o.isFull?64:1,o.isFull?X:d)),c>0&&(e.setPipeline(st.pipe),e.dispatchWorkgroups(1,Math.ceil(c/4),1)),e.end(),v.push(`normHalo`)}}}return or.__passCategories=v,rn.finishAndReadback({enc:r,schedule:m,passCategories:v,u4Tmp:ir,ioOpts:o})}let y=al(e),b=typeof o?.onProgress==`function`?o.onProgress:null,x=sm(m,u),S=0,C=-1,w=e=>{if(!b)return;let t=Math.min(.99,S/x),n=``;e>=0&&e!==C&&(C=e,n=`Layer ${e+1}/${u}`),b(t,n)},T=am(e,s.msPerStrip||e.__v4MsPerStrip||.12,w),E=e.createCommandEncoder();f.runPrePasses(E,v),m.clsSkipped&&(E.clearBuffer(F,0,l),m.clsStrips.length>0&&e.queue.writeBuffer(V,0,m.clsStrips));for(let r=0;r<u;r++){let i=h[r],{L:a,nMain:o,nHalo:s}=i,c=a.nMomExt||0,l=a.isFull?Q:a.normStrips?a.normStrips.length:0,d=om(a,r,u);if(r===0){let t=a.isFull?64:1,n=a.isFull?X:o,r=!!(a.bgStrip&&s>0);if(ir[0]=+!!a.isFull,ir[1]=a.bgStrip?a.bgStrip.yWg*4:0,ir[2]=a.bgStrip?a.bgStrip.z:0,ir[3]=0,e.queue.writeBuffer(se,0,ir),_.halfPass0)for(let[e,i]of[[G.lo,G.bgLo],[G.hi,G.bgHi]]){let a=E.beginComputePass();a.setBindGroup(0,dt),n>0&&(a.setPipeline(e.pipe),a.dispatchWorkgroups(1,t,n)),r&&(a.setPipeline(i.pipe),a.dispatchWorkgroups(1,1,1)),a.end(),v.push(`conv0`)}else{let e=E.beginComputePass();e.setBindGroup(0,dt),n>0&&(e.setPipeline(G.main.pipe),e.dispatchWorkgroups(1,t,n)),r&&(e.setPipeline(G.bg.pipe),e.dispatchWorkgroups(1,1,1)),e.end(),v.push(`conv0`)}g===`calibrate`?(e.queue.submit([E.finish()]),E=e.createCommandEncoder()):g===`paced`&&(S+=d.convWork,E=await T.submitChunk(E,d.convWork,0,{forceUiYield:!0}))}else{let t=lt,n=ln[r],o=sn[r],{mainCount:s,extCount:c,layerBaseSlot:l}=i,u=a.mode===`rpure`&&!!a.bgStrip,d=0;for(let i=0;i<8;i++){if(i>=2){let e=i-2,t=a.isFull||s[e]>0,n=!a.isFull&&a.mode===`bwd`&&c[e]>0;if(t||n){let r=E.beginComputePass();r.setPipeline(at.pipe),t&&(r.setBindGroup(0,o,[(l+8+e)*le]),r.dispatchWorkgroups(1,a.isFull?64:1,a.isFull?32:s[e])),n&&(r.setBindGroup(0,o,[(l+14+e)*le]),r.dispatchWorkgroups(1,1,c[e])),r.end(),v.push(`flushStage`)}}let f=a.isFull||s[i]>0,p=!a.isFull&&a.mode===`bwd`&&c[i]>0,m=i===0&&u;if(f||p||m){let e=[(l+i)*le],r=a.isFull?64:1,o=a.isFull?32:s[i];if(_.halfPassConv)for(let[a,s,l]of[[t.lo,t.extLo,t.bgLo],[t.hi,t.extHi,t.bgHi]]){let t=E.beginComputePass();t.setBindGroup(0,n,e),f&&(t.setPipeline(a.pipe),t.dispatchWorkgroups(1,r,o)),p&&(t.setPipeline(s.pipe),t.dispatchWorkgroups(1,1,c[i])),m&&(t.setPipeline(l.pipe),t.dispatchWorkgroups(1,1,1)),t.end(),v.push(`convHidden`)}else{let a=E.beginComputePass();a.setBindGroup(0,n,e),f&&(a.setPipeline(t.main.pipe),a.dispatchWorkgroups(1,r,o)),p&&(a.setPipeline(t.ext.pipe),a.dispatchWorkgroups(1,1,c[i])),m&&(a.setPipeline(t.bg.pipe),a.dispatchWorkgroups(1,1,1)),a.end(),v.push(`convHidden`)}d+=(f?a.isFull?2048:s[i]:0)+(p?c[i]:0)}if(g===`calibrate`&&(d>=512||i===7&&d>0)){let t=performance.now();e.queue.submit([E.finish()]),await e.queue.onSubmittedWorkDone();let n=performance.now()-t;if(E=e.createCommandEncoder(),S+=d,d>=512){let t=n/d,i=t*Q;e.__v4WinCalibrated=!0,T.setMsPerStrip(t),!y.isWindowsSharedIgpu&&i<lp?(e.__v4WinFast=!0,g=`pipelined`,console.log(`[WebGPU-V4-128M] Windows GPU calibration: estFullLayer=${i.toFixed(1)}ms -> unthrottled pipelined mode`)):(e.__v4WinFast=!1,g=`paced`,console.log(`[WebGPU-V4-128M] Windows GPU calibration: estFullLayer=${i.toFixed(1)}ms -> TDR-safe 2-in-flight paced mode`),w(r))}d=0}else g===`paced`&&d>0&&(d*T.getMsPerStrip()>=up*.75||i===7)&&(S+=d,E=await T.submitChunk(E,d,r),d=0)}}let f=r+1<u?n.w0Vec4s+r*n.hiddenVec4PerLayer:0;nr[0]=r*n.metaStride,nr[1]=f,nr[2]=(r+1)*n.metaStride,nr[3]=+(r+1<u),nr[4]=+(r===0),nr[5]=+!!a.isFull,nr[6]=o,nr[7]=c*8,rr[8]=a.extWeight||0,nr[9]=0,nr[10]=0,nr[11]=0,e.queue.writeBuffer(ce[r],0,nr);{let e=E.beginComputePass();e.setBindGroup(0,q[r]),e.setPipeline(rt.pipe),e.dispatchWorkgroups(t.cs,1,1),e.end(),v.push(`momentsPrep`)}if(r+1<u){{let e=E.beginComputePass();e.setBindGroup(0,q[r]),e.setPipeline(it.pipe),e.dispatchWorkgroups(1,1,1),e.end(),v.push(`momentsPrep`)}let t=a.isFull?0:l;if((t>0||s>0)&&(t>0&&tr.set(a.normStrips,0),s>0&&tr.set(a.haloRows,t),e.queue.writeBuffer(oe[r],0,tr.subarray(0,t+s))),ir[0]=+!!a.isFull,ir[1]=a.bgStrip?a.bgStrip.z*X+a.bgStrip.yWg*4:0,ir[2]=t,ir[3]=s,e.queue.writeBuffer(U[r],0,ir),a.isFull||l>0||s>0){let e=E.beginComputePass();e.setBindGroup(0,an[r]),(a.isFull||l>0)&&(e.setPipeline(ot.pipe),e.dispatchWorkgroups(1,a.isFull?64:1,a.isFull?X:l)),s>0&&(e.setPipeline(st.pipe),e.dispatchWorkgroups(1,Math.ceil(s/4),1)),e.end(),v.push(`normHalo`)}}g===`pipelined`?(e.queue.submit([E.finish()]),E=e.createCommandEncoder()):g===`calibrate`?(e.queue.submit([E.finish()]),await e.queue.onSubmittedWorkDone(),E=e.createCommandEncoder(),S+=(r===0?d.convWork:0)+d.normWork,r===u-1&&!e.__v4WinCalibrated&&(e.__v4WinCalibrated=!0,e.__v4WinFast=!y.isWindowsSharedIgpu)):(S+=d.normWork,E=await T.submitChunk(E,d.normWork,r))}return g===`paced`&&await T.waitBeforeFinalSubmit(),or.__passCategories=v,rn.finishAndReadback({enc:E,schedule:m,passCategories:v,u4Tmp:ir,ioOpts:o,paced:g===`paced`,onProgress:b})}return rn.warmupIoPipelines(),or.dispose=({keepSharedWorkspace:t=!1}={})=>{rn.dispose();for(let e of R)e.destroy();if(R.length=0,z.resetBytes(),D.pooled)t?D.inUse=!1:sh.get(e)===D&&ch(e);else{for(let e of D.buffers)e.destroy();D.buffers.length=0}},or.gpuBytes=()=>D.bytes+z.getBytes(),or.__passCategories=[],or.__coneInfo=()=>({paddedVox:S,actMiB:f/1048576,mode:`LowMem128`}),or.__v4Plan=()=>s,or.kernels=`v4-int8`,or}async function d1(e,t,n,r={}){tm++;try{return await e0(e,t,n,r)}finally{tm--}}async function e0(e,t,n,r={}){let i=t instanceof Uint8Array?t:new Uint8Array(t),a=`${r?.modelBinModel??``}|${r?.activation??``}|${r?.dilations?r.dilations.join(`,`):``}|${r?.classifierBias?JSON.stringify(r.classifierBias):``}`,o=th.get(i),s=o?.get(a);if(!s){let e=function(e){let t=[],n=[],r=[];for(let[n,i]of Object.entries(e)){if(n===`__metadata__`)continue;let e=n.match(/^m\.model\.(\d+)\.(weight|bias)$/);if(!e)continue;let a=Number(e[1]),o=e[2]===`weight`;if(i.shape.length===5){let[e,n,r,o,s]=i.shape,c={idx:a,outC:e,inC:n,kd:r,kh:o,kw:s,is1x1:r===1&&o===1&&s===1,w:i.data,bias:null},l=t.find(e=>e.idx===a);l?Object.assign(l,c):t.push(c)}else i.shape.length===1&&r.push({idx:a,isW:o,data:i.data,len:i.shape[0]})}t.sort((e,t)=>e.idx-t.idx);for(let e of r){let r=t.find(t=>t.idx===e.idx);if(r&&!e.isW){r.bias=e.data;continue}if(r&&e.isW)continue;let i=n.find(t=>t.idx===e.idx);i||(i={idx:e.idx,scale:null,bias:null},n.push(i)),e.isW?i.scale=e.data:i.bias=e.data}n.sort((e,t)=>e.idx-t.idx);let i=null;return t.length&&t[t.length-1].is1x1&&(i=t.pop()),{convs:t,affines:n,classifier:i}}(r?.modelBinModel?function(e,t){let n=t===`16chan18cls`||t===`model16chan18cls`?`mindmap-fast`:t===`mindgrab_fast`?`mindgrab-fast`:t,r=Object.hasOwn(id,n)?id[n]:null,i;if(!r)throw Error(`parseModelBin: unknown model '${t}'; expected one of ${Object.keys(id).join(`, `)}`);if(e instanceof ArrayBuffer)i=new Uint8Array(e);else if(ArrayBuffer.isView(e))i=new Uint8Array(e.buffer,e.byteOffset,e.byteLength);else throw Error(`parseModelBin: expected an ArrayBuffer or ArrayBufferView`);let a=r.weightFloats*4;if(i.byteLength!==a)throw Error(`parseModelBin(${n}): expected ${a} bytes (${r.weightFloats} floats), got ${i.byteLength}`);let o=i.byteOffset&3?new Float32Array(i.slice().buffer):new Float32Array(i.buffer,i.byteOffset,r.weightFloats),s={},c=0;for(let e=0;e<r.nhidden;e++){let t=e===0?1:r.chan,i=r.chan,a=27*t*i,l=new Float32Array(a);for(let e=0;e<i;e++)for(let n=0;n<t;n++){let r=(e*t+n)*27;for(let a=0;a<27;a++)l[r+a]=o[c+(a*t+n)*i+e]}if(c+=a,s[`m.model.${e*3}.weight`]={dtype:`F32`,shape:[i,t,3,3,3],data:l},r.hasAffine){let t=new Float32Array(i);for(let r=0;r<i;r++)for(let a=0;a<i;a++){let s=o[c+r*i+a];if(r===a)t[a]=s;else if(s!==0)throw Error(`parseModelBin(${n}): non-diagonal affine weight at layer ${e} [${r},${a}] = ${s}`)}c+=i*i;let r=new Float32Array(i);for(let e=0;e<i;e++)r[e]=o[c+e];c+=i,s[`m.model.${e*3+1}.weight`]={dtype:`F32`,shape:[i],data:t},s[`m.model.${e*3+1}.bias`]={dtype:`F32`,shape:[i],data:r}}}let l=r.nhidden*3,u=r.chan*r.nclass,d=new Float32Array(u);for(let e=0;e<r.nclass;e++)for(let t=0;t<r.chan;t++)d[e*r.chan+t]=o[c+t*r.nclass+e];c+=u;let f=new Float32Array(r.nclass);for(let e=0;e<r.nclass;e++)f[e]=o[c+e];if((c+=r.nclass)!==r.weightFloats)throw Error(`parseModelBin(${n}): parsed ${c} floats, expected ${r.weightFloats}`);return s[`m.model.${l}.weight`]={dtype:`F32`,shape:[r.nclass,r.chan,1,1,1],data:d},s[`m.model.${l}.bias`]={dtype:`F32`,shape:[r.nclass],data:f},s}(i,r.modelBinModel):function(e){let t=new DataView(e),n=Number(t.getBigUint64(0,!0)),r=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,n))),i=8+n,a={};for(let[t,n]of Object.entries(r)){if(t===`__metadata__`){a.__metadata__=n;continue}let[r,o]=n.data_offsets,s=n.shape.reduce((e,t)=>e*t,1),c;if(n.dtype===`F32`)c=new Float32Array(e.slice(i+r,i+o));else if(n.dtype===`F16`){let t=new Uint16Array(e.slice(i+r,i+o));c=new Float32Array(s);for(let e=0;e<s;e++)c[e]=rd(t[e])}else if(n.dtype===`BF16`){let t=new Uint16Array(e.slice(i+r,i+o));c=new Float32Array(s);let n=/* @__PURE__ */ new Uint32Array(1),a=new Float32Array(n.buffer);for(let e=0;e<s;e++)n[0]=t[e]<<16,c[e]=a[0]}else throw Error(`safetensors: unsupported dtype ${n.dtype} for tensor '${t}'`);if(c.length!==s)throw Error(`safetensors: tensor '${t}' has ${c.length} values, shape says ${s}`);a[t]={dtype:n.dtype,shape:n.shape,data:c}}return a}(i.buffer.slice(i.byteOffset,i.byteOffset+i.byteLength)));r?.classifierBias&&e.classifier&&(e.classifier.bias=Float32Array.from(r.classifierBias));let t=function(e){let t=function(e){if(e?.modelBinModel&&Object.hasOwn(sd,e.modelBinModel))return e.modelBinModel;if(e?.model&&Object.hasOwn(sd,e.model))return e.model;let t=String(e?.path||``).match(/\/models\/([^/]+)\//);return t?t[1]:null}(e);if(!t)return null;let n=sd[t];return!n||n.noSafetensors?null:{name:t,...n}}(r),n=r?.dilations||t?.dilations||(e.convs.length===25?[16,8,4,2,1,16,8,4,2,1,16,8,4,2,1,16,8,4,2,1,16,8,4,2,1]:e.convs.length===9?[1,2,4,8,16,8,4,2,1]:cp),c=r?.activation||t?.activation||(e.affines.length||e.convs.length>=13?`gelu_tanh`:`relu`),l=e.convs[0].outC,u=ad(e,{nx:X,ny:X,nz:X,cs:l>8?Math.ceil(l/8)*8:Math.ceil(l/4)*4,activation:c,dilations:n});s={desc:e,d:u,packed:function(e,t,n,r){let i=r?.classifierBias?JSON.stringify(r.classifierBias):``,a=`${function(e){let t=0x811c9dc5,n=0x9e3779b9,r=e.byteLength>>>2;if(e.byteOffset&3)for(let i=0;i<r*4;i+=4){let r=e[i]|e[i+1]<<8|e[i+2]<<16|e[i+3]<<24;t=Math.imul(t^r,16777619)>>>0,n=Math.imul(n^(r<<13|r>>>19),0x85ebca6b)>>>0}else{let i=new Uint32Array(e.buffer,e.byteOffset,r);for(let e=0;e<i.length;e++){let r=i[e];t=Math.imul(t^r,16777619)>>>0,n=Math.imul(n^(r<<13|r>>>19),0x85ebca6b)>>>0}}for(let n=r*4;n<e.byteLength;n++)t=Math.imul(t^e[n],16777619)>>>0;return`${e.byteLength}_${t.toString(16)}_${n.toString(16)}`}(e)}|${n.chan}|${n.cs}|${n.nclass}|${n.norm}|${n.eps}|${i}`;if(dm.has(a)){let e=dm.get(a);return dm.delete(a),dm.set(a,e),e}let o=function(e,t){let n=t.chan,r=t.cs,i=r/4,a=t.nclass,o=Math.ceil(a/4),{convs:s,affines:c,classifier:l}=e,u=s.length,d=27*i,f=9*r*3*i,p=r*o,m=(d+(u-1)*f+p)*4,h=new Float32Array(m),g=4*r,_=u*g,v=new Float32Array(_+o*4),y=(e,r,i)=>{if(t.norm!==`gn`||r>=n)return 1;let a=s[e],o=i*27,c=r*o,l=0;for(let e=0;e<o;e++)l+=Math.abs(a.w[c+e]);return Math.max(l/16,1e-6)};for(let e=0;e<s[0].outC;e++){let n=y(0,e,s[0].inC),i=1/n;for(let t=0;t<27;t++)h[t*r+e]=s[0].w[e*27+t]*i;v[2*r+e]=t.eps/(n*n),s[0].bias&&(v[3*r+e]=s[0].bias[e])}for(let e=s[0].outC;e<r;e++)v[2*r+e]=t.eps;for(let e=1;e<u;e++){let n=s[e],a=(d+(e-1)*f)*4,o=e*g;for(let s=0;s<n.outC;s++){let c=y(e,s,n.inC),l=1/c,u=s>>>2,d=s&3;for(let e=0;e<9;e++)for(let t=0;t<n.inC;t++)for(let o=0;o<3;o++){let c=e*3+o,f=a+(((e*r+t)*3+o)*i+u)*4+d;h[f]=n.w[(s*n.inC+t)*27+c]*l}v[o+2*r+s]=t.eps/(c*c),n.bias&&(v[o+3*r+s]=n.bias[s])}for(let e=n.outC;e<r;e++)v[o+2*r+e]=t.eps}for(let e=0;e<u;e++){let i=e*g,a=c[e];for(let e=0;e<n;e++)t.norm===`gn`?(v[i+e]=a?.scale?a.scale[e]:1,v[i+r+e]=a?.bias?a.bias[e]:0):(v[i+e]=1,v[i+r+e]=0)}let b=d+(u-1)*f,x=b*4;for(let e=0;e<n;e++)for(let t=0;t<a;t++)h[x+e*o*4+t]=l.w[t*l.inC+e];for(let e=0;e<o*4;e++)v[_+e]=e<a?l.bias?l.bias[e]:0:-1e30;return{wF32:h,wF16:function(e){let t=new Uint16Array(e.length);for(let n=0;n<e.length;n++)t[n]=um(e[n]);return t}(h),qmetaF32:v,w0Vec4s:d,hiddenVec4PerLayer:f,clsVec4Off:b,clsBiasOff:_,metaStride:g,clsK4:o}}(t,n);if(dm.size>=eh){let e=dm.keys().next().value;dm.delete(e)}return dm.set(a,o),o}(i,e,u,r)},o||(o=/* @__PURE__ */ new Map,th.set(i,o)),o.set(a,s)}let{d:c,packed:l}=s,u=r?.outputType===`probability`?function(e,t){if(!Number.isInteger(t)||t<2||t>32)throw Error(`Native WebGL2 grouped probabilities require 2..32 classes, got ${t}`);let n={...cd,...e.probabilityGroups||{}};return{temperature:ld(e,`softmaxTemperature`,1,1e-6,1e6),supportTemperature:ld(e,`brainSupportTemperature`,1,1e-6,1e6),supportPower:ld(e,`brainSupportPower`,1,1e-6,1e6),sigma:ld(e,`partialVolumeSigma`,0,0,2),grayMask:ud(n.grayMatter,t,`gray-matter`),whiteMask:ud(n.whiteMatter,t,`white-matter`),mixedGrayWhiteMask:ud(n.mixedGrayWhite,t,`mixed-gray-white`),csfMask:ud(n.csf,t,`CSF`)}}(r,c.nclass):null,d=!!e.features?.has?.(`shader-f16`)&&!r?.disableF16,f=function(e,t){if(!e?.features?.has?.(`subgroups`)||t?.disableSubgroups)return`none`;if(t?.forceSubgroupMode)return t.forceSubgroupMode;let n=e.__adapterInfo||e.adapterInfo||{},r=n.subgroupMinSize|0,i=n.subgroupMaxSize|0;return r===32&&i===32?`sg32`:r===64&&i===64?`sg64`:r>=32&&i<=64?`sg32_64`:r>=8&&i<=32?`sg_small`:`none`}(e,r),p=X*X*X,m=u?p*4:p,h=c.cs>=16,g=h?c.cs/2:c.cs,_=X*X*g*rp*4,v=X*X*g*Z*4,y=e.limits||{},b=Math.min(y.maxStorageBufferBindingSize??1/0,y.maxBufferSize??1/0),x=await uu(e,c,r,{actBytes:_,outBufBytes:m,hasF16:d}),S=e.__adapterInfo||e.adapterInfo||{},C=S.subgroupMinSize|0,w=S.subgroupMaxSize|0;if(x.subgroupMode=rm(d?f:`none`),x.subgroupRange=e.features?.has?.(`subgroups`)&&C>0&&w>0?`${C}-${w}`:`none`,e.__v4LastPlan=x,console.info(du(x,c)),x.layout===`LowMem128`&&c.cs>=8&&c.cs%4==0)return u1(e,c,l,d,f,r,u,x);if(_>b||m>b){let e=Math.max(_,m)>>>20;throw Error(`meshnet_fast_v4: buffer (${e} MiB) exceeds device limit (${b>>>20} MiB)`)}let T=x.chunkableStd,E=function(e){let{cs:t,chan:n,nclass:r,clsK4:i,dilations:a,activation:o,norm:s,hasF16:c,subgroupMode:l=`none`,splitHalves:u,probCfg:d,chunkableStd:f=!1}=e,p=t/4,m=u?t/2:t,h=m*rp,g=m*Z,_=9*t*3*p,v=_,y=_+p,b=c&&p%2==0&&y*8<=65536,x=r1(o),S=o===`gelu_tanh`,C=c?`enable f16;
`:``,w=c&&l!==`none`,T=w?`enable subgroups;
`:``,E=c?`f16`:`f32`,D=c?`h`:`f`,O=`vec4<${E}>`,k=S||c?256:255,A=e=>{let n=e?`.xzyw`:``,r=(e,t,n)=>u&&t>=m?`y8_1[${e} + ${(t-m)*Z}u] = ${n};`:`y8_0[${e} + ${t*Z}u] = ${n};`;if(w&&(l===`sg32`||l===`sg64`||l===`sg32_64`)){let e=c1(l,s);return{decls:e.decls,entryArgs:e.entryArgs,localHeader:``,emit:({accVar:i,cStart:a,cEnd:o,hrExpr:c,yRowExpr:l,momMode:u,writeY8Expr:d=`true`})=>{let f=o-a,p=Math.ceil(f/32),m=d===`true`,h=$(p,e=>`  var ep_mv_${e} = vec4<f32>(0.0);
`);m||(h+=`  let ep_write_y8 = ${d};
`),h+=$(f,t=>{let o=a+t,c=Math.floor(t/32),u=t&31,d=r(l,o,`pack4x8unorm((f - vec4<f32>(lmn)) * inv)`),f=m?`    ${d}`:`    if (ep_write_y8) {
      ${d}
    }`;return s===`none`?`  {
    let f = vec4<f32>(${i}.v_${t}${n});
    let lmn = ${e.min(`min(min(f.x, f.y), min(f.z, f.w))`)};
    let lmx = ${e.max(`max(max(f.x, f.y), max(f.z, f.w))`)};
    let sp = lmx - lmn;
    let inv = select(0.0, 1.0 / sp, sp > 1e-7);
${f}
    ep_mv_${c} = select(ep_mv_${c}, vec4<f32>(0.0, 0.0, lmn, sp), slane == ${u}u);
  }
`:`  {
    let f = vec4<f32>(${i}.v_${t}${n});
    let ls = ${e.add(`f.x + f.y + f.z + f.w`)};
    let lq = ${e.add(`dot(f, f)`)};
    let lmn = ${e.min(`min(min(f.x, f.y), min(f.z, f.w))`)};
    let lmx = ${e.max(`max(max(f.x, f.y), max(f.z, f.w))`)};
    let sp = lmx - lmn;
    let inv = select(0.0, 1.0 / sp, sp > 1e-7);
${f}
    ep_mv_${c} = select(ep_mv_${c}, vec4<f32>(ls, lq, lmn, sp), slane == ${u}u);
  }
`});for(let e=0;e<p;e++){let n=a+e*32,r=Math.min(32,f-e*32),i=u===`ext_and_main`?`mom_ext[(${c}) * ${t}u + ep_c] = ep_mv_${e};
    mom_main[(row_idx * 2u + sg) * ${t}u + ep_c] = ep_mv_${e};`:u===`ext_only`?`mom_ext[(${c}) * ${t}u + ep_c] = ep_mv_${e};`:`mom_main[(${c}) * ${t}u + ep_c] = ep_mv_${e};`;h+=`  if (slane < ${r}u) {
    let ep_c = ${n}u + slane;
    ${i}
  }
`}return h}}}if(w&&l===`sg_small`)return{decls:l1({V4:O,sw:n,norm:s,writeMomFn:`fn write_mom(c_out : u32, mv : vec4<f32>, ext_off : u32, main_off : u32, mom_mode : u32) {
  if (mom_mode == 0u) {
    mom_main[main_off + c_out] = mv;
  } else if (mom_mode == 1u) {
    mom_ext[ext_off + c_out] = mv;
    mom_main[main_off + c_out] = mv;
  } else {
    mom_ext[ext_off + c_out] = mv;
  }
}
`,momParams:`ext_off : u32, main_off : u32, mom_mode : u32`,momArgs:`ext_off, main_off, mom_mode`}),entryArgs:`,
             @builtin(subgroup_size) sg_size : u32,
             @builtin(subgroup_invocation_id) sg_id : u32`,localHeader:`  let h = lid.y * 2u + sg;
`,emit:({accVar:e,cStart:n,cEnd:i,hrExpr:a,yRowExpr:o,momMode:s,writeY8Expr:c=`true`})=>{let l=i-n,u=Math.ceil(l/32),d=c===`true`,f=s===`ext_and_main`?`1u`:s===`ext_only`?`2u`:`0u`,p=`  let ep_ext_off = ${s===`main`?`0u`:`(${a}) * ${t}u`};
  let ep_main_off = ${s===`ext_only`?`0u`:`(row_idx * 2u + sg) * ${t}u`};
`;p+=$(u,e=>`  var ep_mv_${e} = vec4<f32>(0.0);
`),d||(p+=`  let ep_write_y8 = ${c};
`);for(let t=0;t<l;t+=4){let i=n+t,a=Math.floor(t/32),s=t&31,c=`      ${r(o,i,`qw.x`)}
      ${r(o,i+1,`qw.y`)}
      ${r(o,i+2,`qw.z`)}
      ${r(o,i+3,`qw.w`)}`,l=d?c.replace(/^ {6}/gm,`    `):`    if (ep_write_y8) {
${c}
    }`;p+=`  {
    let qw = reduce_pack4_sg(${e}.v_${t}, ${e}.v_${t+1}, ${e}.v_${t+2}, ${e}.v_${t+3}, h, slane, sg_size, sg_id, ${i}u, ${s}u, &ep_mv_${a}, ep_ext_off, ep_main_off, ${f});
${l}
  }
`}for(let e=0;e<u;e++){let t=n+e*32,r=Math.min(32,l-e*32);p+=`  if (sg_size == 32u && slane < ${r}u) {
    write_mom(${t}u + slane, ep_mv_${e}, ep_ext_off, ep_main_off, ${f});
  }
`}return p}};let i=`    let c_out = c_base + slane;
    if (mom_mode == 0u) {
      mom_main[main_off + c_out] = mv;
    } else if (mom_mode == 1u) {
      mom_ext[ext_off + c_out] = mv;
      mom_main[main_off + c_out] = mv;
    } else {
      mom_ext[ext_off + c_out] = mv;
    }`;if(s===`none`&&c){let e=$(31,e=>`    {
      let m = sh_mm[rb + ${e+1}u];
      rmn = min(rmn, m.x);
      rmx = max(rmx, m.y);
    }
`);return{decls:`var<workgroup> sh_mm  : array<vec2<f16>, 1024>;
var<workgroup> sh_res : array<vec2<f32>, 32>;
fn vec_mm16(a : vec4<f16>) -> vec2<f16> {
  return vec2<f16>(min(min(a.x, a.y), min(a.z, a.w)), max(max(a.x, a.y), max(a.z, a.w)));
}
fn reduce_pack4(
  a0 : ${O}, a1 : ${O}, a2 : ${O}, a3 : ${O},
  h : u32, slane : u32, c_base : u32, ext_off : u32, main_off : u32, mom_mode : u32
) -> vec4<u32> {
  let b0 = (h * 4u) * 32u + slane;
  sh_mm[b0]       = vec_mm16(a0);
  sh_mm[b0 + 32u] = vec_mm16(a1);
  sh_mm[b0 + 64u] = vec_mm16(a2);
  sh_mm[b0 + 96u] = vec_mm16(a3);
  workgroupBarrier();
  if (slane < 4u) {
    let rb = (h * 4u + slane) * 32u;
    let m0 = sh_mm[rb];
    var rmn : f16 = m0.x;
    var rmx : f16 = m0.y;
${e}    let fmn = f32(rmn);
    let sp = f32(rmx) - fmn;
    sh_res[h * 4u + slane] = vec2<f32>(fmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(0.0, 0.0, fmn, sp);
${i}
  }
  workgroupBarrier();
  let f0 = vec4<f32>(a0${n});
  let f1 = vec4<f32>(a1${n});
  let f2 = vec4<f32>(a2${n});
  let f3 = vec4<f32>(a3${n});
  let r0 = sh_res[h * 4u + 0u];
  let r1 = sh_res[h * 4u + 1u];
  let r2 = sh_res[h * 4u + 2u];
  let r3 = sh_res[h * 4u + 3u];
  return vec4<u32>(
    pack4x8unorm((f0 - vec4<f32>(r0.x)) * r0.y),
    pack4x8unorm((f1 - vec4<f32>(r1.x)) * r1.y),
    pack4x8unorm((f2 - vec4<f32>(r2.x)) * r2.y),
    pack4x8unorm((f3 - vec4<f32>(r3.x)) * r3.y)
  );
}
`,localHeader:`  let h = lid.y * 2u + sg;
`,emit:({accVar:e,cStart:n,cEnd:i,hrExpr:a,yRowExpr:o,momMode:s,writeY8Expr:c=`true`})=>{let l=s===`ext_and_main`?`1u`:s===`ext_only`?`2u`:`0u`,u=`  let ep_ext_off = ${s===`main`?`0u`:`(${a}) * ${t}u`};
  let ep_main_off = ${s===`ext_only`?`0u`:`(row_idx * 2u + sg) * ${t}u`};
`;for(let t=0;t<i-n;t+=4){let i=n+t;u+=`  {
    let qw = reduce_pack4(${e}.v_${t}, ${e}.v_${t+1}, ${e}.v_${t+2}, ${e}.v_${t+3}, h, slane, ${i}u, ep_ext_off, ep_main_off, ${l});
    if (${c}) {
      ${r(o,i,`qw.x`)}
      ${r(o,i+1,`qw.y`)}
      ${r(o,i+2,`qw.z`)}
      ${r(o,i+3,`qw.w`)}
    }
  }
`}return u}}}if(s===`none`){let e=$(32,e=>`    {
      let m = sh_mm[rb + ${e}u];
      rmn = min(rmn, m.x);
      rmx = max(rmx, m.y);
    }
`);return{decls:`var<workgroup> sh_mm  : array<vec2<f32>, 1024>;
var<workgroup> sh_res : array<vec2<f32>, 32>;
fn vec_mm(f : vec4<f32>) -> vec2<f32> {
  return vec2<f32>(min(min(f.x, f.y), min(f.z, f.w)), max(max(f.x, f.y), max(f.z, f.w)));
}
fn reduce_pack4(
  a0 : ${O}, a1 : ${O}, a2 : ${O}, a3 : ${O},
  h : u32, slane : u32, c_base : u32, ext_off : u32, main_off : u32, mom_mode : u32
) -> vec4<u32> {
  let f0 = vec4<f32>(a0${n});
  let f1 = vec4<f32>(a1${n});
  let f2 = vec4<f32>(a2${n});
  let f3 = vec4<f32>(a3${n});
  let b0 = (h * 4u) * 32u + slane;
  sh_mm[b0]       = vec_mm(f0);
  sh_mm[b0 + 32u] = vec_mm(f1);
  sh_mm[b0 + 64u] = vec_mm(f2);
  sh_mm[b0 + 96u] = vec_mm(f3);
  workgroupBarrier();
  if (slane < 4u) {
    let rb = (h * 4u + slane) * 32u;
    var rmn : f32 = 3.0e38;
    var rmx : f32 = -3.0e38;
${e}    let sp = rmx - rmn;
    sh_res[h * 4u + slane] = vec2<f32>(rmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(0.0, 0.0, rmn, sp);
${i}
  }
  workgroupBarrier();
  let r0 = sh_res[h * 4u + 0u];
  let r1 = sh_res[h * 4u + 1u];
  let r2 = sh_res[h * 4u + 2u];
  let r3 = sh_res[h * 4u + 3u];
  return vec4<u32>(
    pack4x8unorm((f0 - vec4<f32>(r0.x)) * r0.y),
    pack4x8unorm((f1 - vec4<f32>(r1.x)) * r1.y),
    pack4x8unorm((f2 - vec4<f32>(r2.x)) * r2.y),
    pack4x8unorm((f3 - vec4<f32>(r3.x)) * r3.y)
  );
}
`,localHeader:`  let h = lid.y * 2u + sg;
`,emit:({accVar:e,cStart:n,cEnd:i,hrExpr:a,yRowExpr:o,momMode:s,writeY8Expr:c=`true`})=>{let l=s===`ext_and_main`?`1u`:s===`ext_only`?`2u`:`0u`,u=`  let ep_ext_off = ${s===`main`?`0u`:`(${a}) * ${t}u`};
  let ep_main_off = ${s===`ext_only`?`0u`:`(row_idx * 2u + sg) * ${t}u`};
`;for(let t=0;t<i-n;t+=4){let i=n+t;u+=`  {
    let qw = reduce_pack4(${e}.v_${t}, ${e}.v_${t+1}, ${e}.v_${t+2}, ${e}.v_${t+3}, h, slane, ${i}u, ep_ext_off, ep_main_off, ${l});
    if (${c}) {
      ${r(o,i,`qw.x`)}
      ${r(o,i+1,`qw.y`)}
      ${r(o,i+2,`qw.z`)}
      ${r(o,i+3,`qw.w`)}
    }
  }
`}return u}}}if(c){let e=$(31,e=>{let t=e+1;return`    {
      let s = sh_sq[rb + ${t}u];
      let m = sh_mm[rb + ${t}u];
      rs += s.x;
      rq += s.y;
      rmn = min(rmn, m.x);
      rmx = max(rmx, m.y);
    }
`});return{decls:`var<workgroup> sh_sq  : array<vec2<f32>, 1024>;
var<workgroup> sh_mm  : array<vec2<f16>, 1024>;
var<workgroup> sh_res : array<vec2<f32>, 32>;
fn vec_mm16(a : vec4<f16>) -> vec2<f16> {
  return vec2<f16>(min(min(a.x, a.y), min(a.z, a.w)), max(max(a.x, a.y), max(a.z, a.w)));
}
fn reduce_pack4(
  a0 : ${O}, a1 : ${O}, a2 : ${O}, a3 : ${O},
  h : u32, slane : u32, c_base : u32, ext_off : u32, main_off : u32, mom_mode : u32
) -> vec4<u32> {
  let f0 = vec4<f32>(a0${n});
  let f1 = vec4<f32>(a1${n});
  let f2 = vec4<f32>(a2${n});
  let f3 = vec4<f32>(a3${n});
  let b0 = (h * 4u) * 32u + slane;
  sh_sq[b0]       = vec2<f32>(f0.x + f0.y + f0.z + f0.w, dot(f0, f0));
  sh_sq[b0 + 32u] = vec2<f32>(f1.x + f1.y + f1.z + f1.w, dot(f1, f1));
  sh_sq[b0 + 64u] = vec2<f32>(f2.x + f2.y + f2.z + f2.w, dot(f2, f2));
  sh_sq[b0 + 96u] = vec2<f32>(f3.x + f3.y + f3.z + f3.w, dot(f3, f3));
  sh_mm[b0]       = vec_mm16(a0);
  sh_mm[b0 + 32u] = vec_mm16(a1);
  sh_mm[b0 + 64u] = vec_mm16(a2);
  sh_mm[b0 + 96u] = vec_mm16(a3);
  workgroupBarrier();
  if (slane < 4u) {
    let rb = (h * 4u + slane) * 32u;
    let s0 = sh_sq[rb];
    let m0 = sh_mm[rb];
    var rs : f32 = s0.x;
    var rq : f32 = s0.y;
    var rmn : f16 = m0.x;
    var rmx : f16 = m0.y;
${e}    let fmn = f32(rmn);
    let sp = f32(rmx) - fmn;
    sh_res[h * 4u + slane] = vec2<f32>(fmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(rs, rq, fmn, sp);
${i}
  }
  workgroupBarrier();
  let r0 = sh_res[h * 4u + 0u];
  let r1 = sh_res[h * 4u + 1u];
  let r2 = sh_res[h * 4u + 2u];
  let r3 = sh_res[h * 4u + 3u];
  return vec4<u32>(
    pack4x8unorm((f0 - vec4<f32>(r0.x)) * r0.y),
    pack4x8unorm((f1 - vec4<f32>(r1.x)) * r1.y),
    pack4x8unorm((f2 - vec4<f32>(r2.x)) * r2.y),
    pack4x8unorm((f3 - vec4<f32>(r3.x)) * r3.y)
  );
}
`,localHeader:`  let h = lid.y * 2u + sg;
`,emit:({accVar:e,cStart:n,cEnd:i,hrExpr:a,yRowExpr:o,momMode:s,writeY8Expr:c=`true`})=>{let l=s===`ext_and_main`?`1u`:s===`ext_only`?`2u`:`0u`,u=`  let ep_ext_off = ${s===`main`?`0u`:`(${a}) * ${t}u`};
  let ep_main_off = ${s===`ext_only`?`0u`:`(row_idx * 2u + sg) * ${t}u`};
`;for(let t=0;t<i-n;t+=4){let i=n+t;u+=`  {
    let qw = reduce_pack4(${e}.v_${t}, ${e}.v_${t+1}, ${e}.v_${t+2}, ${e}.v_${t+3}, h, slane, ${i}u, ep_ext_off, ep_main_off, ${l});
    if (${c}) {
      ${r(o,i,`qw.x`)}
      ${r(o,i+1,`qw.y`)}
      ${r(o,i+2,`qw.z`)}
      ${r(o,i+3,`qw.w`)}
    }
  }
`}return u}}}let a=$(32,e=>`    {
      let s = sh_sq[rb + ${e}u];
      let m = sh_mm[rb + ${e}u];
      rs += s.x;
      rq += s.y;
      rmn = min(rmn, m.x);
      rmx = max(rmx, m.y);
    }
`);return{decls:`var<workgroup> sh_sq  : array<vec2<f32>, 512>;
var<workgroup> sh_mm  : array<vec2<f32>, 512>;
var<workgroup> sh_res : array<vec2<f32>, 16>;
fn vec_mm(f : vec4<f32>) -> vec2<f32> {
  return vec2<f32>(min(min(f.x, f.y), min(f.z, f.w)), max(max(f.x, f.y), max(f.z, f.w)));
}
fn reduce_pack2(
  a0 : ${O}, a1 : ${O},
  h : u32, slane : u32, c_base : u32, ext_off : u32, main_off : u32, mom_mode : u32
) -> vec2<u32> {
  let f0 = vec4<f32>(a0${n});
  let f1 = vec4<f32>(a1${n});
  let b0 = (h * 2u) * 32u + slane;
  sh_sq[b0]       = vec2<f32>(f0.x + f0.y + f0.z + f0.w, dot(f0, f0));
  sh_sq[b0 + 32u] = vec2<f32>(f1.x + f1.y + f1.z + f1.w, dot(f1, f1));
  sh_mm[b0]       = vec_mm(f0);
  sh_mm[b0 + 32u] = vec_mm(f1);
  workgroupBarrier();
  if (slane < 2u) {
    let rb = (h * 2u + slane) * 32u;
    var rs : f32 = 0.0;
    var rq : f32 = 0.0;
    var rmn : f32 = 3.0e38;
    var rmx : f32 = -3.0e38;
${a}    let sp = rmx - rmn;
    sh_res[h * 2u + slane] = vec2<f32>(rmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(rs, rq, rmn, sp);
${i}
  }
  workgroupBarrier();
  let r0 = sh_res[h * 2u + 0u];
  let r1 = sh_res[h * 2u + 1u];
  return vec2<u32>(
    pack4x8unorm((f0 - vec4<f32>(r0.x)) * r0.y),
    pack4x8unorm((f1 - vec4<f32>(r1.x)) * r1.y)
  );
}
`,localHeader:`  let h = lid.y * 2u + sg;
`,emit:({accVar:e,cStart:n,cEnd:i,hrExpr:a,yRowExpr:o,momMode:s,writeY8Expr:c=`true`})=>{let l=s===`ext_and_main`?`1u`:s===`ext_only`?`2u`:`0u`,u=`  let ep_ext_off = ${s===`main`?`0u`:`(${a}) * ${t}u`};
  let ep_main_off = ${s===`ext_only`?`0u`:`(row_idx * 2u + sg) * ${t}u`};
`;for(let t=0;t<i-n;t+=2){let i=n+t;u+=`  {
    let qw = reduce_pack2(${e}.v_${t}, ${e}.v_${t+1}, h, slane, ${i}u, ep_ext_off, ep_main_off, ${l});
    if (${c}) {
      ${r(o,i,`qw.x`)}
      ${r(o,i+1,`qw.y`)}
    }
  }
`}return u}}},j=()=>`
@group(0) @binding(0) var<storage, read_write> act0 : array<u32>;
@group(0) @binding(1) var<storage, read_write> act1 : array<u32>;
@compute @workgroup_size(${rp}, 1, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let row_base = (wid.z * 256u + wid.y) * ${h}u + lid.x;
  let val = ${x.uZeroWord}u;
  for (var c : u32 = 0u; c < ${m}u; c = c + 1u) {
    let idx = row_base + c * ${rp}u;
    act0[idx] = val;
    ${u?`act1[idx] = val;`:``}
  }
}`,M=a[0],N=()=>{let e=!c&&u,n=A(!1),r=(e,t)=>{let n=e/4;return $(t/4-n,e=>{let t=n+e,r=t*4;return`          {
            let w0 = w16_4[wb + ${t}u];
            let w1 = w16_4[wb + ${p+t}u];
            let w2 = w16_4[wb + ${2*p+t}u];
            a_${r}     = fma(vn, ${O}(w0.x), fma(vc, ${O}(w1.x), fma(vp, ${O}(w2.x), a_${r})));
            a_${r+1} = fma(vn, ${O}(w0.y), fma(vc, ${O}(w1.y), fma(vp, ${O}(w2.y), a_${r+1})));
            a_${r+2} = fma(vn, ${O}(w0.z), fma(vc, ${O}(w1.z), fma(vp, ${O}(w2.z), a_${r+2})));
            a_${r+3} = fma(vn, ${O}(w0.w), fma(vc, ${O}(w1.w), fma(vp, ${O}(w2.w), a_${r+3})));
          }
`})},i=Math.floor(M/4),a=M%4,o=``;o=a===0?`
        let vn = inp_4[base - ${i}u];
        let vc = inp_4[base];
        let vp = inp_4[base + ${i}u];`:i===0&&a===1?`
        let vL = inp_4[base - 1u];
        let vc = inp_4[base];
        let vR = inp_4[base + 1u];
        let vn = ${O}(vL.w, vc.xyz);
        let vp = ${O}(vc.yzw, vR.x);`:a===1?`
        let vL = inp_4[base - ${i+1}u];
        let vN = inp_4[base - ${i}u];
        let vc = inp_4[base];
        let vP = inp_4[base + ${i}u];
        let vR = inp_4[base + ${i+1}u];
        let vn = ${O}(vL.w, vN.xyz);
        let vp = ${O}(vP.yzw, vR.x);`:a===2?`
        let vL = inp_4[base - ${i+1}u];
        let vN = ${i===0?`inp_4[base]`:`inp_4[base - ${i}u]`};
        let vc = ${i===0?`vN`:`inp_4[base]`};
        let vP = ${i===0?`vN`:`inp_4[base + ${i}u]`};
        let vR = inp_4[base + ${i+1}u];
        let vn = ${O}(vL.zw, vN.xy);
        let vp = ${O}(vP.zw, vR.xy);`:`
        let vL = inp_4[base - ${i+1}u];
        let vN = ${i===0?`inp_4[base]`:`inp_4[base - ${i}u]`};
        let vc = ${i===0?`vN`:`inp_4[base]`};
        let vP = ${i===0?`vN`:`inp_4[base + ${i}u]`};
        let vR = inp_4[base + ${i+1}u];
        let vn = ${O}(vL.yzw, vN.x);
        let vp = ${O}(vP.w, vR.xyz);`;let l=(e,n,i,a)=>{let c=a-i,l=$(c,e=>`  v_${e} : ${O},
`),u=$(c,e=>{let n=i+e;return s===`none`?`  var a_${n} = ${O}(${E}(qmeta[${3*t+n}u]));
`:`  var a_${n} = ${O}(0.0${D});
`}),d=Array.from({length:c},(e,t)=>`a_${i+t}`).join(`, `);return`struct ${n} {
${l}};
fn ${e}(y : i32, z : i32, x_pad : u32) -> ${n} {
${u}  var tap_yz : u32 = 0u;
  for (var dz : i32 = -1; dz <= 1; dz = dz + 1) {
    let sz = z + dz * ${M};
    for (var dy : i32 = -1; dy <= 1; dy = dy + 1) {
      let sy = y + dy * ${M};
      if ((u32(sz) | u32(sy)) < 256u) {
        let base = (u32(sz) * 256u + u32(sy)) * ${rp}u + x_pad;
${o}
        let wb = tap_yz * ${3*p}u;
${r(i,a)}
      }
      tap_yz = tap_yz + 1u;
    }
  }
  return ${n}(${d});
}
`},d=(e,t,r,i,a)=>{let o=a?`  let y = i32(p0.bg_y0 + lid.y);
  let z = i32(p0.bg_z0);`:`  var y : i32;
  var z : i32;
  if (p0.is_full != 0u) {
    y = i32(wid.y * 4u + lid.y);
    z = i32(wid.z);
  } else {
    let pk = strips0[wid.z];
    y = i32((pk & 255u) * 4u + lid.y);
    z = i32(pk >> 8u);
  }`,s=a?`lid.y * 2u + sg`:`row_idx * 2u + sg`;return`
@compute @workgroup_size(256, 1, 1)
fn ${e}(@builtin(local_invocation_index) lidx : u32,
             @builtin(workgroup_id) wid : vec3<u32>${n.entryArgs||``}) {
  let lid = vec3<u32>(lidx & 63u, lidx >> 6u, 0u);
  let sg = lid.x >> 5u;
  let slane = lid.x & 31u;
${n.localHeader}  let x_pad = lid.x + ${np}u;
${o}
  let acc = ${t}(y, z, x_pad);
  let row_idx = u32(z) * 256u + u32(y);
  let y_row_base = row_idx * ${g}u + lid.x;
${n.emit({accVar:`acc`,cStart:r,cEnd:i,hrExpr:s,yRowExpr:`y_row_base`,momMode:a?`ext_only`:`main`})}}`},f=e?l(`run_conv0_lo`,`Conv0AccLo`,0,m)+l(`run_conv0_hi`,`Conv0AccHi`,m,t)+d(`main_lo`,`run_conv0_lo`,0,m,!1)+d(`main_hi`,`run_conv0_hi`,m,t,!1)+d(`main_bg_lo`,`run_conv0_lo`,0,m,!0)+d(`main_bg_hi`,`run_conv0_hi`,m,t,!0):l(`run_conv0`,`Conv0Acc`,0,t)+d(`main`,`run_conv0`,0,t,!1)+d(`main_bg`,`run_conv0`,0,t,!0);return`${C}${T}
struct Params0 {
  is_full : u32,
  bg_y0 : u32,
  bg_z0 : u32,
  pad0 : u32,
};
@group(0) @binding(0) var<storage, read> inp_4 : array<${O}>;
@group(0) @binding(1) var<storage, read_write> y8_0 : array<u32>;
@group(0) @binding(2) var<storage, read_write> y8_1 : array<u32>;
@group(0) @binding(3) var<storage, read> w16_4 : array<${O}>;
@group(0) @binding(4) var<storage, read> qmeta : array<f32>;
@group(0) @binding(5) var<storage, read_write> mom_main : array<vec4<f32>>;
@group(0) @binding(6) var<storage, read_write> mom_ext : array<vec4<f32>>;
@group(0) @binding(7) var<storage, read> strips0 : array<u32>;
@group(0) @binding(8) var<uniform> p0 : Params0;
${n.decls}${f}`},P=()=>`${C}
${n1(o)}
struct PrepParams {
  meta_off : u32,
  next_w_vec4_off : u32,
  next_meta_off : u32,
  has_next : u32,
  is_first : u32,
  is_full : u32,
  n_main_strips : u32,
  n_ext_hr : u32,
  ext_weight : f32,
  pad0 : u32,
  pad1 : u32,
  pad2 : u32,
};
@group(0) @binding(0) var<storage, read> w16_4 : array<${O}>;
@group(0) @binding(1) var<storage, read> qmeta : array<f32>;
@group(0) @binding(2) var<storage, read_write> mom_main : array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> mom_ext : array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> mom_stats : array<vec4<f32>>;
@group(0) @binding(5) var<storage, read_write> w_eff : array<${O}>;
@group(0) @binding(6) var<storage, read> main_strips : array<u32>;
@group(0) @binding(7) var<uniform> pp : PrepParams;

${s===`gn`?`var<workgroup> fin_s  : array<f32, 256>;
var<workgroup> fin_q  : array<f32, 256>;
var<workgroup> fin_es : array<f32, 256>;
var<workgroup> fin_eq : array<f32, 256>;
`:``}var<workgroup> fin_mn : array<f32, 256>;
var<workgroup> fin_mx : array<f32, 256>;

@compute @workgroup_size(256, 1, 1)
fn moments_finish(@builtin(local_invocation_index) lid : u32,
                  @builtin(workgroup_id) wid : vec3<u32>) {
  let c = wid.x;
${s===`gn`?`  var s : f32 = 0.0;
  var q : f32 = 0.0;
  var es : f32 = 0.0;
  var eq : f32 = 0.0;
`:``}  var mn : f32 = 3.0e38;
  var mx : f32 = -3.0e38;
  if (pp.is_full != 0u) {
    for (var hr : u32 = lid; hr < ${ap}u; hr = hr + 256u) {
      let v = mom_main[hr * ${t}u + c];
${s===`gn`?`      s  += v.x;
      q  += v.y;
`:``}      mn  = min(mn, v.z);
      mx  = max(mx, v.z + v.w);
    }
  } else {
    for (var si : u32 = lid; si < pp.n_main_strips; si = si + 256u) {
      let pk = main_strips[si];
      let base_hr = ((pk >> 8u) * 256u + (pk & 255u) * 4u) * 2u;
      for (var h : u32 = 0u; h < 8u; h = h + 1u) {
        let v = mom_main[(base_hr + h) * ${t}u + c];
${s===`gn`?`        s  += v.x;
        q  += v.y;
`:``}        mn  = min(mn, v.z);
        mx  = max(mx, v.z + v.w);
      }
    }
    if (pp.is_first != 0u) {
      mn = min(mn, 0.0);
      mx = max(mx, 0.0);
    } else if (pp.n_ext_hr > 0u) {
      for (var e : u32 = lid; e < pp.n_ext_hr; e = e + 256u) {
        let v = mom_ext[e * ${t}u + c];
${s===`gn`?`        es += v.x;
        eq += v.y;
`:``}        mn  = min(mn, v.z);
        mx  = max(mx, v.z + v.w);
      }
    }
  }
${s===`gn`?`  fin_s[lid]  = s;
  fin_q[lid]  = q;
  fin_es[lid] = es;
  fin_eq[lid] = eq;
`:``}  fin_mn[lid] = mn;
  fin_mx[lid] = mx;
  workgroupBarrier();
  for (var stride : u32 = 128u; stride > 0u; stride = stride >> 1u) {
    if (lid < stride) {
${s===`gn`?`      fin_s[lid]  += fin_s[lid + stride];
      fin_q[lid]  += fin_q[lid + stride];
      fin_es[lid] += fin_es[lid + stride];
      fin_eq[lid] += fin_eq[lid + stride];
`:``}      fin_mn[lid]  = min(fin_mn[lid], fin_mn[lid + stride]);
      fin_mx[lid]  = max(fin_mx[lid], fin_mx[lid + stride]);
    }
    workgroupBarrier();
  }
  if (lid == 0u) {
    let mbase = pp.meta_off;
    let gamma = qmeta[mbase + c];
    let beta  = qmeta[mbase + ${t}u + c];
    let eps_base = qmeta[mbase + ${2*t}u + c];
    let q_prev = select(mom_stats[${t*2}u].x, 1.0, pp.is_first != 0u);
    let eff_eps = eps_base / (q_prev * q_prev);
${s===`gn`?`    let total_s = fin_s[0] + pp.ext_weight * fin_es[0];
    let total_q = fin_q[0] + pp.ext_weight * fin_eq[0];
    let mean = total_s / 16777216.0;
    let varr = max(total_q / 16777216.0 - mean * mean, 0.0);
    let inv_std = inverseSqrt(varr + eff_eps);
`:`    let mean : f32 = 0.0;
    let inv_std : f32 = 1.0;
`}    let scale = inv_std * gamma;
    let shift = beta - mean * scale;
    let u_lo = fin_mn[0] * scale + shift;
    let u_hi = fin_mx[0] * scale + shift;
    let vmax = max(0.25, max(act(u_lo), act(u_hi)));
    ${o===`gelu_tanh`?`
    let qs = select(max(vmax / (223.0 * 223.0), 0.1705 / (32.0 * 32.0)), 1.0, c >= ${n}u);
    `:o===`relu`?`
    let qs = select(max(vmax / 255.0, 1e-6), 1.0, c >= ${n}u);
    `:`
    let qs = select(max(vmax / 223.0, 1.0 / 32.0), 1.0, c >= ${n}u);
    `}
    let sb = c * 2u;
    mom_stats[sb]      = vec4<f32>(mean, inv_std, qs, 1.0 / qs);
    mom_stats[sb + 1u] = vec4<f32>(scale, shift, 0.0, 0.0);
  }
}

@compute @workgroup_size(256, 1, 1)
fn prep_weff(@builtin(local_invocation_index) lid : u32) {
  if (pp.has_next == 0u) { return; }
  var q_ref : f32 = 1e-6;
  for (var ic : u32 = 0u; ic < ${n}u; ic = ic + 1u) {
    let qs = mom_stats[ic * 2u].z;
    q_ref = max(q_ref, ${k.toFixed(1)} * qs);
  }
  ${s===`none`?`q_ref = 1.0;`:``}
  if (lid == 0u) {
    mom_stats[${t*2}u] = vec4<f32>(q_ref, 0.0, 0.0, 0.0);
  }
  let scale_num = ${k.toFixed(1)} / q_ref;
  for (var idx : u32 = lid; idx < ${_}u; idx = idx + 256u) {
    let ic = (idx / ${3*p}u) % ${t}u;
    let qs = mom_stats[ic * 2u].z;
    w_eff[idx] = w16_4[pp.next_w_vec4_off + idx] * ${E}(qs * scale_num);
  }
  if (lid < ${p}u) {
    ${s===`none`?`
    let mb = pp.next_meta_off + ${3*t}u + lid * 4u;
    w_eff[${v}u + lid] = ${O}(${E}(qmeta[mb]), ${E}(qmeta[mb + 1u]), ${E}(qmeta[mb + 2u]), ${E}(qmeta[mb + 3u]));
    `:`
    w_eff[${v}u + lid] = ${O}(0.0${D});
    `}
  }
}`,F=t<=32,I=F?16:4,L=i1(x,S,`aq`);return{initActWgsl:j,conv0Wgsl:N,prepWgsl:P,normWgsl:()=>`${n1(o,!0)}
struct NormParams {
  is_full : u32,
  bg_row : u32,
  halo_off : u32,
  n_halo : u32,
};
@group(0) @binding(0) var<storage, read_write> act8_0 : array<u32>;
@group(0) @binding(1) var<storage, read_write> act8_1 : array<u32>;
@group(0) @binding(2) var<storage, read> y8_0 : array<u32>;
@group(0) @binding(3) var<storage, read> y8_1 : array<u32>;
@group(0) @binding(4) var<storage, read> mom_main : array<vec4<f32>>;
@group(0) @binding(5) var<storage, read> mom_ext : array<vec4<f32>>;
@group(0) @binding(6) var<storage, read> mom_stats : array<vec4<f32>>;
@group(0) @binding(7) var<storage, read> norm_aux : array<u32>;
@group(0) @binding(8) var<uniform> np : NormParams;

${F?`var<workgroup> sh_st : array<vec4<f32>, ${t}>;
var<workgroup> sh_rm : array<vec2<f32>, ${8*t}>;

@compute @workgroup_size(256, 1, 1)
fn main(@builtin(local_invocation_index) lidx : u32,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let x4 = lidx & 63u;
  let ly = lidx >> 6u;
  let sg = x4 >> 5u;
  let x_pad = x4 + ${np}u;
  var y0 : u32;
  var z : u32;
  if (np.is_full != 0u) {
    y0 = wid.y * 4u;
    z = wid.z;
  } else {
    let pk = norm_aux[wid.z];
    y0 = (pk & 255u) * 4u;
    z = pk >> 8u;
  }
  let row0 = z * 256u + y0;
  if (lidx < ${t}u) {
    let st = mom_stats[lidx * 2u + 1u];
    sh_st[lidx] = vec4<f32>(st.x, st.y, mom_stats[lidx * 2u].w, 0.0);
  }
  if (lidx < ${8*t}u) {
    let rm = mom_main[(row0 * 2u) * ${t}u + lidx];
    sh_rm[lidx] = vec2<f32>(rm.z, rm.w);
  }
  workgroupBarrier();

  let row_idx = row0 + ly;
  let y_base = row_idx * ${g}u + x4;
  let a_base = row_idx * ${h}u + x_pad;
  let rm_base = (ly * 2u + sg) * ${t}u;

  for (var c : u32 = 0u; c < ${m}u; c = c + 1u) {
    let st = sh_st[c];
    let rm = sh_rm[rm_base + c];
    let yv = unpack4x8unorm(y8_0[y_base + c * ${Z}u]) * rm.y + vec4<f32>(rm.x);
    let aq = act4(yv * st.x + vec4<f32>(st.y)) * st.z;
    act8_0[a_base + c * ${rp}u] = ${L};
  }
  ${u?`
  for (var c : u32 = 0u; c < ${m}u; c = c + 1u) {
    let cg = ${m}u + c;
    let st = sh_st[cg];
    let rm = sh_rm[rm_base + cg];
    let yv = unpack4x8unorm(y8_1[y_base + c * ${Z}u]) * rm.y + vec4<f32>(rm.x);
    let aq = act4(yv * st.x + vec4<f32>(st.y)) * st.z;
    act8_1[a_base + c * ${rp}u] = ${L};
  }`:``}
}`:`@compute @workgroup_size(64, 4, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let x4 = lid.x;
  let sg = x4 >> 5u;
  let x_pad = x4 + ${np}u;
  var y : u32;
  var z : u32;
  if (np.is_full != 0u) {
    y = wid.y * 4u + lid.y;
    z = wid.z;
  } else {
    let pk = norm_aux[wid.z];
    y = (pk & 255u) * 4u + lid.y;
    z = pk >> 8u;
  }
  let row_idx = z * 256u + y;
  let hr = row_idx * 2u + sg;
  let y_base = row_idx * ${g}u + x4;
  let a_base = row_idx * ${h}u + x_pad;
  let mom_base = hr * ${t}u;

  for (var c : u32 = 0u; c < ${m}u; c = c + 1u) {
    let inv_qs = mom_stats[c * 2u].w;
    let st = mom_stats[c * 2u + 1u];
    let rm = mom_main[mom_base + c];
    let yv = unpack4x8unorm(y8_0[y_base + c * ${Z}u]) * rm.w + vec4<f32>(rm.z);
    let aq = act4(yv * st.x + vec4<f32>(st.y)) * inv_qs;
    act8_0[a_base + c * ${rp}u] = ${L};
  }
  ${u?`
  for (var c : u32 = 0u; c < ${m}u; c = c + 1u) {
    let cg = ${m}u + c;
    let inv_qs = mom_stats[cg * 2u].w;
    let st = mom_stats[cg * 2u + 1u];
    let rm = mom_main[mom_base + cg];
    let yv = unpack4x8unorm(y8_1[y_base + c * ${Z}u]) * rm.w + vec4<f32>(rm.z);
    let aq = act4(yv * st.x + vec4<f32>(st.y)) * inv_qs;
    act8_1[a_base + c * ${rp}u] = ${L};
  }`:``}
}`}

${F?`var<workgroup> sh_bg0 : array<u32, ${m*Z}>;
${u?`var<workgroup> sh_bg1 : array<u32, ${m*Z}>;
`:``}
@compute @workgroup_size(64, 4, 1)
fn norm_halo_fill(@builtin(local_invocation_id) lid : vec3<u32>,
                  @builtin(workgroup_id) wid : vec3<u32>) {
  let x4 = lid.x;
  let sg = x4 >> 5u;
  let y_base = np.bg_row * ${g}u + x4;
  let mom_base = sg * ${t}u;
  for (var c : u32 = lid.y; c < ${m}u; c = c + 4u) {
    let inv_qs = mom_stats[c * 2u].w;
    let st = mom_stats[c * 2u + 1u];
    let rm = mom_ext[mom_base + c];
    let yv = unpack4x8unorm(y8_0[y_base + c * ${Z}u]) * rm.w + vec4<f32>(rm.z);
    let aq = act4(yv * st.x + vec4<f32>(st.y)) * inv_qs;
    sh_bg0[c * ${Z}u + x4] = ${L};
  }
  ${u?`
  for (var c : u32 = lid.y; c < ${m}u; c = c + 4u) {
    let cg = ${m}u + c;
    let inv_qs = mom_stats[cg * 2u].w;
    let st = mom_stats[cg * 2u + 1u];
    let rm = mom_ext[mom_base + cg];
    let yv = unpack4x8unorm(y8_1[y_base + c * ${Z}u]) * rm.w + vec4<f32>(rm.z);
    let aq = act4(yv * st.x + vec4<f32>(st.y)) * inv_qs;
    sh_bg1[c * ${Z}u + x4] = ${L};
  }`:``}
  workgroupBarrier();

  let base_idx = wid.y * 16u + lid.y;
  let x_pad = x4 + ${np}u;
  for (var r : u32 = 0u; r < 4u; r = r + 1u) {
    let idx = base_idx + r * 4u;
    if (idx < np.n_halo) {
      let dst_row = norm_aux[np.halo_off + idx];
      let a_base = dst_row * ${h}u + x_pad;
      for (var c : u32 = 0u; c < ${m}u; c = c + 1u) {
        act8_0[a_base + c * ${rp}u] = sh_bg0[c * ${Z}u + x4];
      }
      ${u?`
      for (var c : u32 = 0u; c < ${m}u; c = c + 1u) {
        act8_1[a_base + c * ${rp}u] = sh_bg1[c * ${Z}u + x4];
      }`:``}
    }
  }
}`:`@compute @workgroup_size(64, 4, 1)
fn norm_halo_fill(@builtin(local_invocation_id) lid : vec3<u32>,
                  @builtin(workgroup_id) wid : vec3<u32>) {
  let idx = wid.y * 4u + lid.y;
  if (idx >= np.n_halo) { return; }
  let x4 = lid.x;
  let sg = x4 >> 5u;
  let x_pad = x4 + ${np}u;
  let y_base = np.bg_row * ${g}u + x4;
  let mom_base = sg * ${t}u;
  let dst_row = norm_aux[np.halo_off + idx];
  let a_base = dst_row * ${h}u + x_pad;

  for (var c : u32 = 0u; c < ${m}u; c = c + 1u) {
    let inv_qs = mom_stats[c * 2u].w;
    let st = mom_stats[c * 2u + 1u];
    let rm = mom_ext[mom_base + c];
    let yv = unpack4x8unorm(y8_0[y_base + c * ${Z}u]) * rm.w + vec4<f32>(rm.z);
    let aq = act4(yv * st.x + vec4<f32>(st.y)) * inv_qs;
    act8_0[a_base + c * ${rp}u] = ${L};
  }
  ${u?`
  for (var c : u32 = 0u; c < ${m}u; c = c + 1u) {
    let cg = ${m}u + c;
    let inv_qs = mom_stats[cg * 2u].w;
    let st = mom_stats[cg * 2u + 1u];
    let rm = mom_ext[mom_base + cg];
    let yv = unpack4x8unorm(y8_1[y_base + c * ${Z}u]) * rm.w + vec4<f32>(rm.z);
    let aq = act4(yv * st.x + vec4<f32>(st.y)) * inv_qs;
    act8_1[a_base + c * ${rp}u] = ${L};
  }`:``}
}`}`,convWgsl:()=>{let e=!c&&u,n=A(c),r=(e,t)=>a1(e,t,c,x,S),i=e=>`
          let uL = ${e}[base - off0];
          let uN = ${e}[base - off1];
          let uC = ${e}[base];
          let uP = ${e}[base + off1];
          let uR = ${e}[base + off0];
          let u_neg = (uL >> sh_l) | (uN << sh_r);
          let u_pos = (uP >> sh_r) | (uR << sh_l);`+r(`vn`,`u_neg`)+r(`vc`,`uC`)+r(`vp`,`u_pos`),a=(e,t)=>{let n=e/4,r=t/4;if(b){let e=p/2,t=p,i=``;for(let a=n;a<r;a+=2){let n=a*4,r=a/2;i+=`          {
            let wp0 = w_eff_u[wbu + ${r}u];
            let wp1 = w_eff_u[wbu + ${e+r}u];
            let wp2 = w_eff_u[wbu + ${t+r}u];
            let w0a = u4_lo(wp0);
            let w0b = u4_hi(wp0);
            let w1a = u4_lo(wp1);
            let w1b = u4_hi(wp1);
            let w2a = u4_lo(wp2);
            let w2b = u4_hi(wp2);
            a_${n}     = fma(vn, vec4<f16>(w0a.x), fma(vc, vec4<f16>(w1a.x), fma(vp, vec4<f16>(w2a.x), a_${n})));
            a_${n+1} = fma(vn, vec4<f16>(w0a.y), fma(vc, vec4<f16>(w1a.y), fma(vp, vec4<f16>(w2a.y), a_${n+1})));
            a_${n+2} = fma(vn, vec4<f16>(w0a.z), fma(vc, vec4<f16>(w1a.z), fma(vp, vec4<f16>(w2a.z), a_${n+2})));
            a_${n+3} = fma(vn, vec4<f16>(w0a.w), fma(vc, vec4<f16>(w1a.w), fma(vp, vec4<f16>(w2a.w), a_${n+3})));
            a_${n+4} = fma(vn, vec4<f16>(w0b.x), fma(vc, vec4<f16>(w1b.x), fma(vp, vec4<f16>(w2b.x), a_${n+4})));
            a_${n+5} = fma(vn, vec4<f16>(w0b.y), fma(vc, vec4<f16>(w1b.y), fma(vp, vec4<f16>(w2b.y), a_${n+5})));
            a_${n+6} = fma(vn, vec4<f16>(w0b.z), fma(vc, vec4<f16>(w1b.z), fma(vp, vec4<f16>(w2b.z), a_${n+6})));
            a_${n+7} = fma(vn, vec4<f16>(w0b.w), fma(vc, vec4<f16>(w1b.w), fma(vp, vec4<f16>(w2b.w), a_${n+7})));
          }
`}return i}return $(r-n,e=>{let t=n+e,r=t*4;return`          {
            let w0 = w_eff[wb + ${t}u];
            let w1 = w_eff[wb + ${p+t}u];
            let w2 = w_eff[wb + ${2*p+t}u];
            a_${r}     = fma(vn, ${O}(w0.x), fma(vc, ${O}(w1.x), fma(vp, ${O}(w2.x), a_${r})));
            a_${r+1} = fma(vn, ${O}(w0.y), fma(vc, ${O}(w1.y), fma(vp, ${O}(w2.y), a_${r+1})));
            a_${r+2} = fma(vn, ${O}(w0.z), fma(vc, ${O}(w1.z), fma(vp, ${O}(w2.z), a_${r+2})));
            a_${r+3} = fma(vn, ${O}(w0.w), fma(vc, ${O}(w1.w), fma(vp, ${O}(w2.w), a_${r+3})));
          }
`})},o=(e,n,r,o)=>{let c=o-r,l=$(c,e=>`  v_${e} : ${O},
`),d=$(c,e=>{let t=r+e;if(s===`none`){let e=t>>>2,n=[`x`,`y`,`z`,`w`][t&3];if(b){let r=v+e>>>1,i=v+e&1?`u4_hi`:`u4_lo`;return`  var a_${t} = ${O}(${i}(w_eff_u[${r}u]).${n});
`}return`  var a_${t} = ${O}(w_eff[${v+e}u].${n});
`}return`  var a_${t} = ${O}(0.0${D});
`}),f=m<=8?`(${m}u + cp.pad0)`:`${m}u`,g=b?`        let wbu_tap = tap_yz * ${t*3*p/2}u;
        for (var ic : u32 = 0u; ic < ${f}; ic = ic + 1u) {
          let base = row_off + ic * ${rp}u;
${i(`act8_0`)}
          let wbu = wbu_tap + ic * ${3*p/2}u;
${a(r,o)}
        }`:`        let wb_tap = tap_yz * ${t*3*p}u;
        for (var ic : u32 = 0u; ic < ${f}; ic = ic + 1u) {
          let base = row_off + ic * ${rp}u;
${i(`act8_0`)}
          let wb = wb_tap + ic * ${3*p}u;
${a(r,o)}
        }`,_=b?`        for (var ic : u32 = 0u; ic < ${f}; ic = ic + 1u) {
          let base = row_off + ic * ${rp}u;
${i(`act8_1`)}
          let wbu = wbu_tap + (${m}u + ic) * ${3*p/2}u;
${a(r,o)}
        }`:`        for (var ic : u32 = 0u; ic < ${f}; ic = ic + 1u) {
          let base = row_off + ic * ${rp}u;
${i(`act8_1`)}
          let wb = wb_tap + (${m}u + ic) * ${3*p}u;
${a(r,o)}
        }`,y=Array.from({length:c},(e,t)=>`a_${r+t}`).join(`, `);return`struct ${n} {
${l}};
fn ${e}(y : i32, z : i32, x_pad : u32, dp : u32) -> ${n} {
${d}  let d_step = i32(dp & 63u);
  let off0 = (dp >> 6u) & 15u;
  let off1 = (dp >> 10u) & 15u;
  let sh_r = (dp >> 14u) & 31u;
  let sh_l = (dp >> 19u) & 31u;
  var tap_yz : u32 = 0u;
  for (var dz : i32 = -1; dz <= 1; dz = dz + 1) {
    let sz = z + dz * d_step;
    for (var dy : i32 = -1; dy <= 1; dy = dy + 1) {
      let sy = y + dy * d_step;
      if ((u32(sz) | u32(sy)) < 256u) {
        let row_off = (u32(sz) * 256u + u32(sy)) * ${h}u + x_pad;
${g}
        ${u?_:``}
      }
      tap_yz = tap_yz + 1u;
    }
  }
  return ${n}(${y});
}
`},l=(e,t,r,i,a)=>{let o=a?f?`
  let ext_i = cp.ext_base + wid.z;
  let pk = strips[cp.ext_off + ext_i];
  let y = i32((pk & 255u) * 4u + lid.y);
  let z = i32(pk >> 8u);`:`
  let pk = strips[cp.ext_off + wid.z];
  let y = i32((pk & 255u) * 4u + lid.y);
  let z = i32(pk >> 8u);`:f?`
  var y : i32;
  var z : i32;
  if (cp.is_full != 0u) {
    y = i32(wid.y * 4u + lid.y);
    z = i32(cp.main_off + wid.z);
  } else {
    let pk = strips[cp.main_off + wid.z];
    y = i32((pk & 255u) * 4u + lid.y);
    z = i32(pk >> 8u);
  }`:`
  var y : i32;
  var z : i32;
  if (cp.is_full != 0u) {
    y = i32(wid.y * 4u + lid.y);
    z = i32(wid.z);
  } else {
    let pk = strips[wid.z];
    y = i32((pk & 255u) * 4u + lid.y);
    z = i32(pk >> 8u);
  }`,s=a?f?`ext_i * 8u + lid.y * 2u + sg`:`wid.z * 8u + lid.y * 2u + sg`:`row_idx * 2u + sg`,c=a?`(((dp >> 24u) & 1u) != 0u)`:`true`;return`
@compute @workgroup_size(256, 1, 1)
fn ${e}(@builtin(local_invocation_index) lidx : u32,
             @builtin(workgroup_id) wid : vec3<u32>${n.entryArgs||``}) {
  let lid = vec3<u32>(lidx & 63u, lidx >> 6u, 0u);
  let x4 = lid.x;
  let sg = x4 >> 5u;
  let slane = x4 & 31u;
${n.localHeader}  let x_pad = x4 + ${np}u;
${o}
  let dp = cp.d_pack;
  let acc = ${t}(y, z, x_pad, dp);
  let row_idx = u32(z) * 256u + u32(y);
  let y_row_base = row_idx * ${g}u + x4;
${n.emit({accVar:`acc`,cStart:r,cEnd:i,hrExpr:s,yRowExpr:`y_row_base`,momMode:a?`ext_and_main`:`main`,writeY8Expr:c})}}`},d=e?o(`run_conv_lo`,`ConvAccLo`,0,m)+o(`run_conv_hi`,`ConvAccHi`,m,t)+l(`main_lo`,`run_conv_lo`,0,m,!1)+l(`main_hi`,`run_conv_hi`,m,t,!1)+l(`main_ext_lo`,`run_conv_lo`,0,m,!0)+l(`main_ext_hi`,`run_conv_hi`,m,t,!0):o(`run_conv`,`ConvAcc`,0,t)+l(`main`,`run_conv`,0,t,!1)+l(`main_ext`,`run_conv`,0,t,!0),_=b?`fn u4_lo(u : vec4<u32>) -> vec4<f16> {
  return vec4<f16>(vec2<f16>(unpack2x16float(u.x)), vec2<f16>(unpack2x16float(u.y)));
}
fn u4_hi(u : vec4<u32>) -> vec4<f16> {
  return vec4<f16>(vec2<f16>(unpack2x16float(u.z)), vec2<f16>(unpack2x16float(u.w)));
}
@group(0) @binding(6) var<uniform> w_eff_u : array<vec4<u32>, ${Math.ceil(y/2)}>;`:`@group(0) @binding(6) var<storage, read> w_eff : array<${O}>;`;return`${C}${T}
${f?`struct ConvParams {
  is_full : u32,
  ext_off : u32,
  d_pack : u32,
  pad0 : u32,
  main_off : u32,
  ext_base : u32,
  pad1 : u32,
  pad2 : u32,
};`:`struct ConvParams {
  is_full : u32,
  ext_off : u32,
  d_pack : u32,
  pad0 : u32,
};`}
@group(0) @binding(0) var<storage, read> act8_0 : array<u32>;
@group(0) @binding(1) var<storage, read> act8_1 : array<u32>;
@group(0) @binding(2) var<storage, read_write> y8_0 : array<u32>;
@group(0) @binding(3) var<storage, read_write> y8_1 : array<u32>;
@group(0) @binding(4) var<storage, read_write> mom_main : array<vec4<f32>>;
@group(0) @binding(5) var<storage, read_write> mom_ext : array<vec4<f32>>;
${_}
@group(0) @binding(7) var<storage, read> strips : array<u32>;
@group(0) @binding(8) var<uniform> cp : ConvParams;
${n.decls}${d}`},clsWgsl:()=>`${C}
${n1(o,!0)}
struct ClsParams {
  w_vec4_off : u32,
  bias_off : u32,
  is_full : u32,
  pad0 : u32,
};
@group(0) @binding(0) var<storage, read> y8_0 : array<u32>;
@group(0) @binding(1) var<storage, read> y8_1 : array<u32>;
@group(0) @binding(2) var<storage, read> w16_4 : array<${O}>;
@group(0) @binding(3) var<storage, read> qmeta : array<f32>;
@group(0) @binding(4) var<storage, read> mom_main : array<vec4<f32>>;
@group(0) @binding(5) var<storage, read> mom_stats : array<vec4<f32>>;
@group(0) @binding(6) var<storage, read_write> labels8 : array<u32>;
@group(0) @binding(7) var<storage, read> cls_strips : array<u32>;
@group(0) @binding(8) var<uniform> cp : ClsParams;

@compute @workgroup_size(64, 4, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let x4 = lid.x;
  let sg = x4 >> 5u;
  var y : u32;
  var z : u32;
  if (cp.is_full != 0u) {
    y = wid.y * 4u + lid.y;
    z = wid.z;
  } else {
    let pk = cls_strips[wid.z];
    y = (pk & 255u) * 4u + lid.y;
    z = pk >> 8u;
  }
  let row_idx = z * 256u + y;
  let hr = row_idx * 2u + sg;
  let y_base = row_idx * ${g}u + x4;
  let mom_base = hr * ${t}u;

  var feat : array<${O}, ${n}>;
  for (var c : u32 = 0u; c < ${n}u; c = c + 1u) {
    let st = mom_stats[c * 2u + 1u];
    let rm = mom_main[mom_base + c];
    ${u?`
    let in_hi = c >= ${m}u;
    let c_loc = select(c, c - ${m}u, in_hi);
    let idx4 = y_base + c_loc * ${Z}u;
    let q_word = select(y8_0[idx4], y8_1[idx4], in_hi);
    `:`
    let q_word = y8_0[y_base + c * ${Z}u];
    `}
    let yv = unpack4x8unorm(q_word) * rm.w + vec4<f32>(rm.z);
    feat[c] = ${O}(act4(yv * st.x + vec4<f32>(st.y)));
  }

  let w_cls = cp.w_vec4_off;
  let m_cls = cp.bias_off;
${o1({chan:n,clsK4:i,nclass:r,V4:O,suf:D,readBiasStmt:``,biasExpr:e=>`qmeta[m_cls + k_base + ${e}u]`,probCfg:d})}
}`,totalWEffVec4s:y,useUniformWeff:b,csHalf:m,haloRowsPerWg:I,chunkableStd:f,halfPass0:!c&&u,halfPassConv:!c&&u}}({cs:c.cs,chan:c.chan,nclass:c.nclass,clsK4:l.clsK4,dilations:c.dilations,activation:c.activation,norm:c.norm,hasF16:d,subgroupMode:f,splitHalves:h,probCfg:u,chunkableStd:T});console.log(`[WebGPU-V4] ${c.chan}ch(cs=${c.cs})/${c.nclass}cls (${c.dilations.length} convs, ${c.activation}, norm=${c.norm}${u?`, prob=3`:``}) | ${d?`f16+sterbenz`:`f32`} | ${rm(f)} | ZYCX-pad80 | maxBuf=${(Math.max(_,m)/1048576).toFixed(1)} MiB`);let D=GPUBufferUsage.STORAGE,O=GPUBufferUsage.COPY_DST,k=GPUBufferUsage.COPY_SRC,A=X*X*ip,j=A*(d?2:4),M=ap*c.cs*16,N=sp*c.cs*16,P=(c.cs*2+4)*16,F=d?Math.ceil(E.totalWEffVec4s/2)*16:E.totalWEffVec4s*16,I=!u&&c.nclass===2&&c.cs===8?p>>>3:m,L=lh(e,`std|${c.cs}|${+!!h}|${+!!d}|${m}|${I}`,()=>{let t=[],n=oh(e,t),r=n.alloc;return{buffers:t,named:{inpBuf:r(j,D|O|k),act8_0:r(_,D|O|k),act8_1:r(h?_:16,D|O|k),y8_0:r(v,D|O|k),y8_1:r(h?v:16,D|O|k),momMainBuf:r(M,D),momExtBuf:r(N,D),momStatsBuf:r(P,D),labels8Buf:r(m,D|O|k),readbackBuf:r(I,GPUBufferUsage.MAP_READ|O)},bytes:n.getBytes()}}),{inpBuf:R,act8_0:z,act8_1:B,y8_0:ee,y8_1:te,momMainBuf:ne,momExtBuf:re,momStatsBuf:ie,labels8Buf:V,readbackBuf:ae}=L.named,oe=[],se=oh(e,oe),H=se.alloc,ce=H(d?l.wF16.byteLength:l.wF32.byteLength,D|O),U=H(l.qmetaF32.byteLength,D|O),le=H(F,E.useUniformWeff?D|GPUBufferUsage.UNIFORM:D),W=c.dilations.length,ue=c.norm===`gn`&&!r?.disableConeSkip,de=Array.from({length:W},()=>H(ue?Q*4:16,D|O)),et=Array.from({length:W-1},()=>H(ue?(Q+X*X)*4:16,D|O)),tt=H(ue?Q*4:16,D|O),nt=H(16,GPUBufferUsage.UNIFORM|O),rt=H(16,GPUBufferUsage.UNIFORM|O),it=Array.from({length:W},()=>H(48,GPUBufferUsage.UNIFORM|O)),at=Array.from({length:W-1},()=>H(16,GPUBufferUsage.UNIFORM|O)),ot=Math.max(256,y.minUniformBufferOffsetAlignment||256),st=ot>>>2,ct=E.chunkableStd?Math.max(1,(W-1)*em):0,G=E.chunkableStd?H(ct*ot,GPUBufferUsage.UNIFORM|O):null,lt=E.chunkableStd?new Uint32Array(ct*st):null,K=E.chunkableStd?null:Array.from({length:W},()=>H(16,GPUBufferUsage.UNIFORM|O)),ut;e.queue.writeBuffer(ce,0,d?l.wF16:l.wF32),e.queue.writeBuffer(U,0,l.qmetaF32);try{ut=await e_(e,c,l,d,f,h,u,E)}catch(t){for(let e of oe)e.destroy();if(oe.length=0,L.pooled)sh.get(e)===L&&ch(e);else{for(let e of L.buffers)e.destroy();L.buffers.length=0}throw t}let{pInit:dt,pMomFin:en,pPrepW:tn,pNorm:nn,pNormHalo:rn,pCls:q,pConv0:an,pConv:on}=ut,sn=(t,n)=>e.createBindGroup({layout:t,entries:n.map((e,t)=>({binding:t,resource:e&&e.buffer?e:{buffer:e}}))}),cn=sn(dt.bgl,[z,B]);{let t=e.createCommandEncoder(),n=t.beginComputePass();n.setPipeline(dt.pipe),n.setBindGroup(0,cn),n.dispatchWorkgroups(1,X,X),n.end(),e.queue.submit([t.finish()])}let ln=sn((E.halfPass0?an.lo:an.main).bgl,[R,ee,te,ce,U,ne,re,de[0],nt]),un=sn(q.bgl,[ee,te,ce,U,ne,ie,V,tt,rt]),dn=!!(u&&h&&_>=m&&v>=m),er=dn?H(16,GPUBufferUsage.UNIFORM|O):null,tr=dn?sn(q.bgl,[ee,te,ce,U,ne,ie,V,tt,er]):null,nr=s1({device:e,hasF16:d,nvox:p,nclass:c.nclass,outBufBytes:m,inpBuf:R,act8_0:z,labels8Buf:V,readbackBuf:ae,pInit:dt,bgInit:cn,pCls:q,bgCls:un,clsUbo:rt,packed:l,modelEntry:r,probCfg:u,canGpuProb:dn,probSlots:dn?{clsUbo1:er,bgCls1:tr,pass0HoldBuf:z,y0:ee,y1:te,b:B,sup:z}:null,ownedBuffers:oe,mkBuf:H}),rr=it.map((e,t)=>sn(en.bgl,[ce,U,ne,re,ie,le,de[t],e])),ir=at.map((e,t)=>sn(nn.bgl,[z,B,ee,te,ne,re,ie,et[t],e])),ar=E.chunkableStd?{buffer:G,offset:0,size:32}:null,or=E.halfPassConv?on.lo:on.main,sr=Array.from({length:W},(e,t)=>t===0?null:sn(or.bgl,[z,B,ee,te,ne,re,le,de[t],E.chunkableStd?ar:K[t]])),cr=(e,t,n,r,i,a)=>{let o=e*st;lt[o]=+!!t,lt[o+1]=n,lt[o+2]=r,lt[o+3]=0,lt[o+4]=i,lt[o+5]=a,lt[o+6]=0,lt[o+7]=0},lr=(e,t,n,r,i,a,o,s)=>{if(!(a<=0&&o<=0)){if(E.halfPassConv){{let c=e.beginComputePass();r?c.setBindGroup(0,n,r):c.setBindGroup(0,n),a>0&&(c.setPipeline(t.lo.pipe),c.dispatchWorkgroups(1,i,a)),o>0&&(c.setPipeline(t.extLo.pipe),c.dispatchWorkgroups(1,1,o)),c.end(),s.push(`convHidden`)}{let c=e.beginComputePass();r?c.setBindGroup(0,n,r):c.setBindGroup(0,n),a>0&&(c.setPipeline(t.hi.pipe),c.dispatchWorkgroups(1,i,a)),o>0&&(c.setPipeline(t.extHi.pipe),c.dispatchWorkgroups(1,1,o)),c.end(),s.push(`convHidden`)}}else{let c=e.beginComputePass();r?c.setBindGroup(0,n,r):c.setBindGroup(0,n),a>0&&(c.setPipeline(t.main.pipe),c.dispatchWorkgroups(1,i,a)),o>0&&(c.setPipeline(t.ext.pipe),c.dispatchWorkgroups(1,1,o)),c.end(),s.push(`convHidden`)}}},ur=d?new Uint16Array(A):new Float32Array(A),dr=new Uint8Array(X*X),ei=new Uint32Array(Q),ti=new Uint32Array(Q+X*X),J=/* @__PURE__ */ new Uint32Array(12),ni=new Float32Array(J.buffer),Y=/* @__PURE__ */ new Uint32Array(4);async function ri(t,n){if(t.length!==p)throw Error(`meshnet_fast_v4 expected ${p} voxels, got ${t.length}`);let i=c.norm===`gn`&&!r?.disableConeSkip,a=await nr.prepareInput({volume:t,ioOpts:n,useCone:i,padInputHost:ur,headRowHost:dr,hasF16Flag:d}),o=a.info,s=t1(dr,o,c.dilations,i),u=x.execMode===`calibrate`&&e.__v4WinCalibrated?e.__v4WinFast?`pipelined`:`paced`:x.execMode,f=[];if(u===`single`&&!E.chunkableStd){let t=e.createCommandEncoder();a.runPrePasses(t,f),s.clsSkipped&&(t.clearBuffer(V,0,m),s.clsStrips.length>0&&e.queue.writeBuffer(tt,0,s.clsStrips));for(let n=0;n<W;n++){let r=s.layers[n],i=r.isFull?Q:r.mainStrips.length,a=r.isFull||!r.extStrips?0:r.extStrips.length,o=r.nMomExt||0,u=r.haloRows?r.haloRows.length:0,d=r.isFull?Q:r.normStrips?r.normStrips.length:0;if(!r.isFull&&(i>0||a>0)&&(i>0&&ei.set(r.mainStrips,0),a>0&&ei.set(r.extStrips,i),e.queue.writeBuffer(de[n],0,ei.subarray(0,i+a))),n===0){let n=r.isFull?64:1,a=r.isFull?X:i,o=!!(r.bgStrip&&u>0);if(Y[0]=+!!r.isFull,Y[1]=r.bgStrip?r.bgStrip.yWg*4:0,Y[2]=r.bgStrip?r.bgStrip.z:0,Y[3]=0,e.queue.writeBuffer(nt,0,Y),E.halfPass0){{let e=t.beginComputePass();e.setBindGroup(0,ln),a>0&&(e.setPipeline(an.lo.pipe),e.dispatchWorkgroups(1,n,a)),o&&(e.setPipeline(an.bgLo.pipe),e.dispatchWorkgroups(1,1,1)),e.end(),f.push(`conv0`)}{let e=t.beginComputePass();e.setBindGroup(0,ln),a>0&&(e.setPipeline(an.hi.pipe),e.dispatchWorkgroups(1,n,a)),o&&(e.setPipeline(an.bgHi.pipe),e.dispatchWorkgroups(1,1,1)),e.end(),f.push(`conv0`)}}else{let e=t.beginComputePass();e.setBindGroup(0,ln),a>0&&(e.setPipeline(an.main.pipe),e.dispatchWorkgroups(1,n,a)),o&&(e.setPipeline(an.bg.pipe),e.dispatchWorkgroups(1,1,1)),e.end(),f.push(`conv0`)}}else{let o=c.dilations[n],s=sr[n],l=r.isFull?64:1,d=r.isFull?X:i,p=r.mode===`rpure`&&u>0||r.mode===`bwd`&&n+1<W;Y[0]=+!!r.isFull,Y[1]=i,Y[2]=nm(o,p),Y[3]=0,e.queue.writeBuffer(K[n],0,Y),lr(t,on,s,null,l,d,a,f)}let p=n+1<W?l.w0Vec4s+n*l.hiddenVec4PerLayer:0;J[0]=n*l.metaStride,J[1]=p,J[2]=(n+1)*l.metaStride,J[3]=+(n+1<W),J[4]=+(n===0),J[5]=+!!r.isFull,J[6]=i,J[7]=o*8,ni[8]=r.extWeight||0,J[9]=0,J[10]=0,J[11]=0,e.queue.writeBuffer(it[n],0,J);{let e=t.beginComputePass();e.setBindGroup(0,rr[n]),e.setPipeline(en.pipe),e.dispatchWorkgroups(c.cs,1,1),e.end(),f.push(`momentsPrep`)}if(n+1<W){{let e=t.beginComputePass();e.setBindGroup(0,rr[n]),e.setPipeline(tn.pipe),e.dispatchWorkgroups(1,1,1),e.end(),f.push(`momentsPrep`)}let i=r.isFull?0:d;if((i>0||u>0)&&(i>0&&ti.set(r.normStrips,0),u>0&&ti.set(r.haloRows,i),e.queue.writeBuffer(et[n],0,ti.subarray(0,i+u))),Y[0]=+!!r.isFull,Y[1]=r.bgStrip?r.bgStrip.z*X+r.bgStrip.yWg*4:0,Y[2]=i,Y[3]=u,e.queue.writeBuffer(at[n],0,Y),r.isFull||d>0||u>0){let e=t.beginComputePass();e.setBindGroup(0,ir[n]),(r.isFull||d>0)&&(e.setPipeline(nn.pipe),e.dispatchWorkgroups(1,r.isFull?64:1,r.isFull?X:d)),u>0&&(e.setPipeline(rn.pipe),e.dispatchWorkgroups(1,Math.ceil(u/E.haloRowsPerWg),1)),e.end(),f.push(`normHalo`)}}}return ri.__passCategories=f,nr.finishAndReadback({enc:t,schedule:s,passCategories:f,u4Tmp:Y,ioOpts:n})}let h=al(e),g=typeof n?.onProgress==`function`?n.onProgress:null,_=sm(s,W),v=0,y=-1,b=e=>{if(!g)return;let t=Math.min(.99,v/_),n=``;e>=0&&e!==y&&(y=e,n=`Layer ${e+1}/${W}`),g(t,n)},S=am(e,x.msPerStrip||e.__v4MsPerStrip||.12,b),C=e.createCommandEncoder();a.runPrePasses(C,f),s.clsSkipped&&(C.clearBuffer(V,0,m),s.clsStrips.length>0&&e.queue.writeBuffer(tt,0,s.clsStrips));for(let t=0;t<W;t++){let n=s.layers[t],r=n.isFull?Q:n.mainStrips.length,i=n.isFull||!n.extStrips?0:n.extStrips.length,a=n.nMomExt||0,o=n.haloRows?n.haloRows.length:0,d=n.isFull?Q:n.normStrips?n.normStrips.length:0,p=om(n,t,W);if(!n.isFull&&(r>0||i>0)&&(r>0&&ei.set(n.mainStrips,0),i>0&&ei.set(n.extStrips,r),e.queue.writeBuffer(de[t],0,ei.subarray(0,r+i))),t===0){let t=n.isFull?64:1,i=n.isFull?X:r,a=!!(n.bgStrip&&o>0);if(Y[0]=+!!n.isFull,Y[1]=n.bgStrip?n.bgStrip.yWg*4:0,Y[2]=n.bgStrip?n.bgStrip.z:0,Y[3]=0,e.queue.writeBuffer(nt,0,Y),E.halfPass0){{let e=C.beginComputePass();e.setBindGroup(0,ln),i>0&&(e.setPipeline(an.lo.pipe),e.dispatchWorkgroups(1,t,i)),a&&(e.setPipeline(an.bgLo.pipe),e.dispatchWorkgroups(1,1,1)),e.end(),f.push(`conv0`)}{let e=C.beginComputePass();e.setBindGroup(0,ln),i>0&&(e.setPipeline(an.hi.pipe),e.dispatchWorkgroups(1,t,i)),a&&(e.setPipeline(an.bgHi.pipe),e.dispatchWorkgroups(1,1,1)),e.end(),f.push(`conv0`)}}else{let e=C.beginComputePass();e.setBindGroup(0,ln),i>0&&(e.setPipeline(an.main.pipe),e.dispatchWorkgroups(1,t,i)),a&&(e.setPipeline(an.bg.pipe),e.dispatchWorkgroups(1,1,1)),e.end(),f.push(`conv0`)}u===`calibrate`?(e.queue.submit([C.finish()]),C=e.createCommandEncoder()):u===`paced`&&(v+=p.convWork,C=await S.submitChunk(C,p.convWork,0,{forceUiYield:!0}))}else{let a=c.dilations[t],s=sr[t],l=n.isFull?64:1,d=n.isFull?X:r,p=nm(a,n.mode===`rpure`&&o>0||n.mode===`bwd`&&t+1<W);if(!E.chunkableStd)Y[0]=+!!n.isFull,Y[1]=r,Y[2]=p,Y[3]=0,e.queue.writeBuffer(K[t],0,Y),lr(C,on,s,null,l,d,i,f);else if(u===`pipelined`||u===`single`){let a=(t-1)*em;cr(a,n.isFull,r,p,0,0),e.queue.writeBuffer(G,a*ot,lt.subarray(a*st,(a+1)*st)),lr(C,on,s,[a*ot],l,d,i,f)}else{let a=(t-1)*em,o=u===`calibrate`?1024:Math.max(256,Math.min(4096,Math.round(up/Math.max(.005,S.getMsPerStrip())))),c=[],l=0;if(n.isFull){let e=Math.max(4,Math.min(64,Math.round(o/64)));for(let t=0;t<X;t+=e){let n=Math.min(e,X-t),i=a+l++;cr(i,!0,r,p,t,0),c.push({slotIdx:i,mainY:64,mainCountZ:n,extCountZ:0,strips:n*64})}}else{let e=Math.max(256,o);for(let t=0;t<r;t+=e){let n=Math.min(e,r-t),i=a+l++;cr(i,!1,r,p,t,0),c.push({slotIdx:i,mainY:1,mainCountZ:n,extCountZ:0,strips:n})}let t=Math.max(256,o);for(let e=0;e<i;e+=t){let n=Math.min(t,i-e),o=a+l++;cr(o,!1,r,p,0,e),c.push({slotIdx:o,mainY:1,mainCountZ:0,extCountZ:n,strips:n})}}l>0&&e.queue.writeBuffer(G,a*ot,lt.subarray(a*st,(a+l)*st));let d=0;for(let n=0;n<c.length;n++){let r=c[n];if(lr(C,on,s,[r.slotIdx*ot],r.mainY,r.mainCountZ,r.extCountZ,f),u===`pipelined`)continue;d+=r.strips;let i=n===c.length-1;if(u===`calibrate`&&(d>=512||i&&d>0)){let n=performance.now();e.queue.submit([C.finish()]),await e.queue.onSubmittedWorkDone();let r=performance.now()-n;if(C=e.createCommandEncoder(),v+=d,d>=512){let n=r/d,i=n*Q;e.__v4WinCalibrated=!0,S.setMsPerStrip(n),!h.isWindowsSharedIgpu&&i<lp?(e.__v4WinFast=!0,u=`pipelined`,console.log(`[WebGPU-V4] Windows GPU calibration: estFullLayer=${i.toFixed(1)}ms -> unthrottled pipelined mode`)):(e.__v4WinFast=!1,u=`paced`,console.log(`[WebGPU-V4] Windows GPU calibration: estFullLayer=${i.toFixed(1)}ms -> TDR-safe 2-in-flight paced mode`),b(t))}d=0}else u===`paced`&&(v+=d,C=await S.submitChunk(C,d,t),d=0)}}}let m=t+1<W?l.w0Vec4s+t*l.hiddenVec4PerLayer:0;J[0]=t*l.metaStride,J[1]=m,J[2]=(t+1)*l.metaStride,J[3]=+(t+1<W),J[4]=+(t===0),J[5]=+!!n.isFull,J[6]=r,J[7]=a*8,ni[8]=n.extWeight||0,J[9]=0,J[10]=0,J[11]=0,e.queue.writeBuffer(it[t],0,J);{let e=C.beginComputePass();e.setBindGroup(0,rr[t]),e.setPipeline(en.pipe),e.dispatchWorkgroups(c.cs,1,1),e.end(),f.push(`momentsPrep`)}if(t+1<W){{let e=C.beginComputePass();e.setBindGroup(0,rr[t]),e.setPipeline(tn.pipe),e.dispatchWorkgroups(1,1,1),e.end(),f.push(`momentsPrep`)}let r=n.isFull?0:d;if((r>0||o>0)&&(r>0&&ti.set(n.normStrips,0),o>0&&ti.set(n.haloRows,r),e.queue.writeBuffer(et[t],0,ti.subarray(0,r+o))),Y[0]=+!!n.isFull,Y[1]=n.bgStrip?n.bgStrip.z*X+n.bgStrip.yWg*4:0,Y[2]=r,Y[3]=o,e.queue.writeBuffer(at[t],0,Y),n.isFull||d>0||o>0){let e=C.beginComputePass();e.setBindGroup(0,ir[t]),(n.isFull||d>0)&&(e.setPipeline(nn.pipe),e.dispatchWorkgroups(1,n.isFull?64:1,n.isFull?X:d)),o>0&&(e.setPipeline(rn.pipe),e.dispatchWorkgroups(1,Math.ceil(o/E.haloRowsPerWg),1)),e.end(),f.push(`normHalo`)}}if(u===`pipelined`)e.queue.submit([C.finish()]),C=e.createCommandEncoder();else if(u===`calibrate`)e.queue.submit([C.finish()]),await e.queue.onSubmittedWorkDone(),C=e.createCommandEncoder(),v+=(t===0||!E.chunkableStd?p.convWork:0)+p.normWork,t===W-1&&!e.__v4WinCalibrated&&(e.__v4WinCalibrated=!0,e.__v4WinFast=!h.isWindowsSharedIgpu);else if(u!==`single`){let e=(!E.chunkableStd&&t>0?p.convWork:0)+p.normWork;v+=e,C=await S.submitChunk(C,e,t)}}return u===`paced`&&await S.waitBeforeFinalSubmit(),ri.__passCategories=f,nr.finishAndReadback({enc:C,schedule:s,passCategories:f,u4Tmp:Y,ioOpts:n,paced:u===`paced`,onProgress:g})}return nr.warmupIoPipelines(),ri.dispose=({keepSharedWorkspace:t=!1}={})=>{nr.dispose();for(let e of oe)e.destroy();if(oe.length=0,se.resetBytes(),L.pooled)t?L.inUse=!1:sh.get(e)===L&&ch(e);else{for(let e of L.buffers)e.destroy();L.buffers.length=0}},ri.gpuBytes=()=>L.bytes+se.getBytes(),ri.__passCategories=[],ri.__coneInfo=()=>({paddedVox:A,actMiB:_/1048576}),ri.__v4Plan=()=>x,ri.kernels=`v4-int8`,ri}var t0=`1.2.3`,n0=[256,256,256],r0=16777216,i0=12e4,a0=12e4,o0=2e3,s0=/* @__PURE__ */ new Set([1,2,5,6,13]),c0=e=>e>=1&&e<=34?1:e>=35&&e<=68?2:0,l0={outputType:`probability`,softmaxTemperature:2,brainSupportTemperature:1,brainSupportPower:1,partialVolumeSigma:.65,probabilityGroups:{grayMatter:[2,6,8,9,14,15,16],whiteMatter:[1,5,13],mixedGrayWhite:[7,10,17],csf:[3,4,11,12]}},u0={catLitePurePriorPower:3,catLitePriorStrength:.8,catLiteIntensityStrength:.75,catLiteMixelPrior:.35,catLiteCsfWmMixelPrior:6,catLiteSpatialWeight:.25,catLiteMinSupport:.03,catLiteMinMeanSeparation:.035,catLiteSigmaFloor:.025,catLiteBiasBlockSize:16,catLiteBiasSmoothPasses:3},d0=5,ev=/* @__PURE__ */ new Map,tv=/* @__PURE__ */ new Map,nv=6e4,rv=null,iv=/* @__PURE__ */ new WeakMap,av=/* @__PURE__ */ new WeakSet,ov=/* @__PURE__ */ new Set,sv={il:null,tt:null,runs:null,runLen:0,dirty:!1};function cv(e){let t=iv.get(e);t!==void 0&&(clearTimeout(t),iv.delete(e))}function lv(e){if(e){cv(e),ov.delete(e);try{ch(e)}catch{}}}function uv(e){cv(e),ov.add(e),!av.has(e)&&e.lost&&typeof e.lost.then==`function`&&(av.add(e),e.lost.then(()=>{lv(e),rv===e&&(rv=null)}).catch(()=>{}));let t=setTimeout(()=>{lv(e)},nv);typeof t.unref==`function`&&t.unref(),iv.set(e,t)}function dv(){for(let e of Array.from(ov))lv(e);rv&&ny(rv),sv.il=null,sv.tt=null,sv.runs=null,sv.runLen=0,sv.dirty=!1,J.rowHead=null,J.runX0=null,J.runX1=null,J.parent=null,J.size=null,J.keep=null}async function ey(e,t){if(e.__isLost||typeof e.popErrorScope!=`function`)return null;let n,r=Promise.resolve().then(()=>e.popErrorScope());r.catch(()=>{});try{return await Promise.race([r,new Promise(e=>{n=setTimeout(()=>e(null),Math.max(1,t))})])}catch{return null}finally{n!==void 0&&clearTimeout(n)}}async function ty(e,t){if(rv&&!rv.__isLost)return rv;rv=null;let n=await f(e,t===void 0?void 0:{timeoutMs:t});return rv=n,n}function ny(e){if(e){if(lv(e),!e.__isLost)try{e.destroy()}catch{}rv===e&&(rv=null)}}async function ry(e,t,n,r){let i=function(e,t){let n=ae(e);if(t)return re(`models/${n}.bin`,t);let r=L[e]??L[n];if(!r)throw new V(`unsupported-option`,`${e} is not in this entry point; import '@brainchop/core' or '@brainchop/core/${e}'`);return r()}(e,t),a=ev.get(i);if(a)return ev.delete(i),ev.set(i,a),a;let o=tv.get(i);o||(o=(async()=>{let e=await fetch(i);if(!e.ok)throw Error(`HTTP ${e.status}: ${e.statusText}`);let t=new Uint8Array(await e.arrayBuffer());for(ev.set(i,t);ev.size>d0;){let e=ev.keys().next().value;e!==void 0&&ev.delete(e)}return t})().finally(()=>{tv.delete(i)}),tv.set(i,o));let s;try{return await Promise.race([o,new Promise((t,a)=>{s=setTimeout(()=>{a(new V(`initialization-failed`,`fetching weights for ${e} (${i}) timed out after ${n} ms`,r))},n)})])}catch(t){throw t instanceof V?t:new V(`initialization-failed`,`failed to load ${e} weights from ${i}: ${t instanceof Error?t.message:String(t)}`,r)}finally{clearTimeout(s)}}function iy(e){return[[e[0],e[1],e[2],e[3]],[e[4],e[5],e[6],e[7]],[e[8],e[9],e[10],e[11]],[0,0,0,1]]}function ay(e,t,n,r){if(e[0]!==n[0]||e[1]!==n[1]||e[2]!==n[2])return!1;let i=sr(t);if(!i)return!1;let a=cr(i,r);for(let e=0;e<3;e++){let t=e*4,r=Math.abs(a[t+3]);for(let i=0;i<3;i++)r+=Math.abs(a[t+i]-+(e===i))*(n[i]-1);if(r>=.001)return!1}return!0}function oy(e){let t=0;return(n,r,i)=>{if(!e)return;let a=Math.max(t,Math.max(0,Math.min(1,Number.isFinite(r)?r:0)));t=a;let o={stage:n,progress:a};i?.layer!==void 0&&(o.layer=i.layer),i?.totalLayers!==void 0&&(o.totalLayers=i.totalLayers),i?.message!==void 0&&(o.message=i.message),e(o)}}async function sy(e){let{canonical:t,model:n,weightBytes:r,conformedImg:i,normOffset:o,normRange:s,normClamp:c,tissueMode:l,catLite:u,device:d,webgpuMode:f,disableSubgroups:p,timeoutMs:m,log:h,record:g,reportProgress:_}=e,v=!d,y=Math.min(a,Math.max(50,Math.floor(m/3))),b=d??await ty(n,y),x=function(e,t,n,r){let i={model:e,modelBinModel:e,quantize8Bit:!0,enableTranspose:!0,...r?l0:{}};return n&&(i.disableSubgroups=!0),t===`low-memory`?(i.forceLowMem128=!0,i.webgpuExecMode=`paced`,i.__v4PlanReasonOverride=`override`):t===`standard`?(i.forceLowMem128=!1,i.__v4PlanReasonOverride=`override`):t===`recalibrate`&&(i.recalibrate=!0),i}(t,f,p,l),S=t===`mindgrab`?25:13,C=async(e,a)=>{cv(e);let d=e,f=typeof e.pushErrorScope==`function`&&typeof e.popErrorScope==`function`,p=!1,v=null,y,b=!1,x=!1,C=!1;f&&(e.pushErrorScope(`out-of-memory`),p=!0);try{let f=(async()=>{_(`load`,.12,{message:`Setting up WebGPU V4 for ${t}`}),v=await d1(e,r,void 0,a);let n=typeof v.__v4Plan==`function`?v.__v4Plan():null;n&&g(du(n)),_(`inference`,.3,{layer:0,totalLayers:S,message:l?`Estimating tissue priors`:`Running ${t} inference`});let d=await v(i,{gpuNativeInput:!0,gpuNativeOutput:!0,normOffset:o,normRange:s,normClamp:c,catLite:u,onProgress:(e,t)=>{let n=Math.max(0,Math.min(1,Number(e)||0)),r=typeof t==`string`?/^Layer (\d+)\/(\d+)$/.exec(t):null;_(`inference`,.3+.55*n,{layer:r?Number(r[1]):void 0,totalLayers:r?Number(r[2]):S,message:t||void 0})}});return _(`inference`,.85,{layer:S,totalLayers:S,message:`Inference complete`}),d})();f.catch(()=>{});let w=[f,new Promise((e,t)=>{y=setTimeout(()=>{x=!0,t(new V(`inference-failed`,`the ${n} WebGPU inference did not finish within ${m} ms; the GPU device may have been lost`,h))},m)})];e.lost&&typeof e.lost.then==`function`&&w.push(new Promise((n,r)=>{e.lost.then(e=>{d.__isLost=!0,C||r(/* @__PURE__ */ Error(`GPU device was lost during ${t} inference (${e?.message||e?.reason||`unknown`})`))}).catch(()=>{})}));let T=await Promise.race(w);if(C=!0,p){p=!1;let t=await ey(e,Math.min(o0,m));if(t){let e=/* @__PURE__ */ Error(`WebGPU out of memory (${t.message||`allocation failed`})`);throw e.oomError=t,e}}return b=!0,{outputs:T,device:e}}catch(t){if(C=!0,p&&(p=!1,!x&&!d.__isLost)){let n=await ey(e,Math.min(o0,m));n&&t&&typeof t==`object`&&!(`oomError`in t)&&(t.oomError=n)}throw t}finally{C=!0,clearTimeout(y),x&&(d.__isLost=!0);let t=b&&!l,n=v;if(n)try{n.dispose({keepSharedWorkspace:t})}catch{}t?uv(e):lv(e)}};try{return await nd({device:b,modelEntry:x,freshDeviceTimeoutMs:y,runAttempt:(e,t)=>C(e,t),requestFreshDevice:v?async({failedDevice:e})=>{ny(e);try{return await ty(n,y)}catch{return null}}:null,onRetry:({failureKind:e,error:t})=>{let n=`[WebGPU-V4] ${e} during inference (${t instanceof Error?t.message:String(t)}); retrying once in LowMem128 + paced`;g(n),_(`load`,.14,{message:`Retrying in low-memory WebGPU mode`})}})}catch(e){if(v&&(rv&&ny(rv),b!==rv&&ny(b)),e instanceof V)throw e;let t=e instanceof Error?e.message:String(e);throw g(`brainchop-core: webgpu inference error: ${t}`),new V(`inference-failed`,t,h)}}function cy(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++){let r=e[n];r>0?r>1&&(r=1):r=0,t[n]=Math.floor(r*255+.5)}return t}function ly(e){let t=e.length,n=0;if(!(e.byteOffset&3)&&t>=4){let r=t>>>2,i=new Uint32Array(e.buffer,e.byteOffset,r);for(let e=0;e<r;e++)if(i[e]!==0)return!0;n=r<<2}for(let r=n;r<t;r++)if(e[r]!==0)return!0;return!1}function uy(e,t,n,r){let i=0;for(let a=0;a<e.length;a++){let o=e[a];if(!Number.isFinite(o)){let e=`brainchop-core: ${t} tissue prior contains non-finite value at voxel ${a}`;throw r(e),new V(`inference-failed`,e,n)}i+=o}if(!(i>0)){let e=`brainchop-core: ${t} tissue prior is empty (all zeros)`;throw r(e),new V(`inference-failed`,e,n)}}async function dy(e){let t=performance.now(),n=[],r=t=>{n.push(t),e.onLog?.(t)},i=oy(e.onProgress),a=ae(e.model),o=e.timeoutMs??i0,s=Math.min(o,a0);i(`load`,0,{message:`Loading ${a} weights`}),e.noTurbo&&r(`[WebGPU-V4] running pure-JS V4 engine for ${a}`);let c=ry(e.model,e.assetPath,s,n),l,u;try{l=rt(e.input)}catch(e){throw await c.catch(()=>{}),new V(`bad-input`,e instanceof Error?e.message:String(e),n)}i(`conform`,.15,{message:`Conforming volume to 256^3`});try{u=or({img:l.data,datatypeCode:l.header.datatypeCode,dims:l.header.dims,affine:l.header.affine,sclSlope:l.header.sclSlope,sclInter:l.header.sclInter,toRAS:!1,isLinear:!0,asFloat32:!1,fHigh:dt,ct:!!e.ct,comply:!!e.comply,rejectConstant:!0})}catch(e){throw await c.catch(()=>{}),new V(`bad-input`,e instanceof Error?e.message:String(e),n)}let d=u.img,f,p,m;if(i(`conform`,.25),i(`preprocess`,.25,{message:`Computing intensity quantiles`}),a===`mindgrab`||a===`mindgrab-fast`){let{qmin:e,qmax:t}=ci(d,.02,.98,u.hist);f=e;let n=t-e+.001;p=n>0?n:1,m=!0}else{let{qmin:e,qmax:t}=si(d,.05,.95,u.hist);f=e;let n=t-e;p=n>0?n:1,m=!1}i(`preprocess`,.3);let h=await c,g=`brainchop ${t0} ${a}/${await ct(h)} webgpu`,{outputs:_,device:v}=await sy({canonical:a,model:e.model,weightBytes:h,conformedImg:d,normOffset:f,normRange:p,normClamp:m,tissueMode:!1,device:e.device,webgpuMode:e.webgpuMode,disableSubgroups:e.disableSubgroups,timeoutMs:o,log:n,record:r,reportProgress:i});try{let o=_[0];if(!o||o.length!==r0){let e=`brainchop-core: unexpected WebGPU output length (${o?.length??0})`;throw r(e),new V(`inference-failed`,e,n)}let s=o instanceof Uint8Array?o:new Uint8Array(o);i(`postprocess`,.85,{message:`Post-processing segmentation`});let c=[l.header.dims[1],l.header.dims[2],l.header.dims[3]],d,f;if(a===`mindgrab`||a===`mindgrab-fast`){if(!ly(s)){let e=`${a}: the network found no brain; check the input contrast`;throw r(e),new V(`inference-failed`,e,n)}if(Y(s,n0,!0),e.borderMm&&e.borderMm>0&&ai(s,n0,1,1,1,e.borderMm),i(`reslice`,.93,{message:`Applying brain mask in native space`}),!de(l.header.stoXyz)){let e=`brainchop-core: cannot reslice to the input grid; its sform is not a usable spatial transform`;throw r(e),new V(`bad-input`,e,n)}let o,d;o=ay(n0,u.affine,c,l.header.stoXyz)?s:dr({srcImg:s,srcDims:n0,srcAffine:iy(u.affine),dstDims:c,dstAffine:iy(l.header.stoXyz),isLabel:!1,isProbability:!1,dstTypedArrayKind:`Uint8Array`}).img,(e.mask||e.borderMm!==void 0)&&(d=ot(l.header,o,{datatypeCode:W.UINT8,sclSlope:1,sclInter:0,calMin:0,calMax:0,intentCode:le,descrip:g}));let f=it(l.data,l.header.datatypeCode,l.header.sclSlope,l.header.sclInter,o),p=ot(l.header,f.data,{datatypeCode:l.header.datatypeCode,sclSlope:f.sclSlope,sclInter:f.sclInter,descrip:g}),m=performance.now()-t;return i(`complete`,1,{message:`Done`}),{image:p,mask:d,elapsedMs:m}}if(!ly(s)){let e=`brainchop-core: categorical foreground is 0/${r0} voxels; segmentation is empty`;throw r(e),new V(`inference-failed`,e,n)}try{oi(s)}catch(e){let t=e instanceof Error?e.message:String(e);throw r(`brainchop-core: ${t}`),new V(`inference-failed`,t,n)}if(e.legacyCleanup){let[e]=new ti().bwlabel(s,n0,6,!1,!1,sv),t=Math.max(1e5,Math.floor(r0*.01));if(e>t){let i=`brainchop-core: categorical segmentation is excessively fragmented (${e} six-connected regions, cap ${t})`;throw r(i),new V(`inference-failed`,i,n)}d=Y(s,n0,!1)}else{let e=new ti,[t,i]=e.bwlabel(s,n0,6,!1,!1,sv),o=Math.max(1e5,Math.floor(r0*.01));if(t>o){let e=`brainchop-core: categorical segmentation is excessively fragmented (${t} six-connected regions, cap ${o})`;throw r(e),new V(`inference-failed`,e,n)}if(a===`mindsnap`){let[,n]=e.filterHierarchicalFromLabels(s,t,i,n0,`all`,!0,!0,c0,!0);d=n instanceof Uint8Array?n:new Uint8Array(n)}else{let[,n]=e.filter18ClassFromLabels(s,t,i,n0,s0,!0,null,!0);d=n instanceof Uint8Array?n:new Uint8Array(n)}}if(i(`reslice`,.93,{message:e.saveConform?`Encoding conformed NIfTI`:`Reslicing labels to native space`}),e.saveConform)f=ot(l.header,d,{dims:n0,pixDims:[1,1,1],affine:u.affine,datatypeCode:W.UINT8,sclSlope:1,sclInter:0,calMin:0,calMax:0,intentCode:le,descrip:g});else{if(!de(l.header.stoXyz)){let e=`brainchop-core: cannot reslice to the input grid; its sform is not a usable spatial transform`;throw r(e),new V(`bad-input`,e,n)}let e;e=ay(n0,u.affine,c,l.header.stoXyz)?d:dr({srcImg:d,srcDims:n0,srcAffine:iy(u.affine),dstDims:c,dstAffine:iy(l.header.stoXyz),isLabel:!0,labelOutputType:`uint8`}).img,f=ot(l.header,e,{dims:c,affine:l.header.stoXyz,preservePixDims:[l.header.pixDims[1],l.header.pixDims[2],l.header.pixDims[3]],datatypeCode:W.UINT8,sclSlope:1,sclInter:0,calMin:0,calMax:0,intentCode:le,descrip:g})}let p=performance.now()-t;return i(`complete`,1,{message:`Done`}),{image:f,elapsedMs:p}}catch(e){throw lv(v),e}}async function e2(e){let t=performance.now(),n=[],r=t=>{n.push(t),e.onLog?.(t)},i=oy(e.onProgress),a=ae(e.model),o=e.timeoutMs??i0,s=Math.min(o,a0);i(`load`,0,{message:`Loading ${a} weights`});let c=ry(e.model,e.assetPath,s,n),l;try{l=rt(e.input)}catch(e){throw await c.catch(()=>{}),new V(`bad-input`,e instanceof Error?e.message:String(e),n)}i(`conform`,.15,{message:`Conforming volume to 256^3`});let u,d,f;try{let t=or({img:l.data,datatypeCode:l.header.datatypeCode,dims:l.header.dims,affine:l.header.affine,sclSlope:l.header.sclSlope,sclInter:l.header.sclInter,toRAS:!1,isLinear:!0,asFloat32:!1,fHigh:dt,ct:!!e.ct,comply:!!e.comply,rejectConstant:!0});u=t.affine,d=t.img,f=t.hist}catch(e){throw await c.catch(()=>{}),new V(`bad-input`,e instanceof Error?e.message:String(e),n)}i(`conform`,.25),i(`preprocess`,.25,{message:`Computing intensity quantiles`});let{qmin:p,qmax:m}=si(d,.05,.95,f);f=null;let h=p,g=m-p>0?m-p:1;i(`preprocess`,.3);let _=[l.header.dims[1],l.header.dims[2],l.header.dims[3]];if(!e.saveConform&&!de(l.header.stoXyz)){await c.catch(()=>{});let e=`brainchop-core: cannot reslice to the input grid; its sform is not a usable spatial transform`;throw r(e),new V(`bad-input`,e,n)}let v=e.saveConform||ay(n0,u,_,l.header.stoXyz),y=v?n0:_,b=v?[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]:cr(sr(u),l.header.stoXyz),x=y[0]*y[1]<=r0,S=await c,C=`brainchop ${t0} ${a}/${await ct(S)} webgpu pve`,{outputs:w,device:T}=await sy({canonical:a,model:e.model,weightBytes:S,conformedImg:d,normOffset:h,normRange:g,normClamp:!1,tissueMode:!0,catLite:x?{conformedImg:d,options:u0,dims:y,dstToSrc:b,srcToDst:sr(b)}:void 0,device:e.device,webgpuMode:e.webgpuMode,disableSubgroups:e.disableSubgroups,timeoutMs:o,log:n,record:r,reportProgress:i});lv(T);try{let a=e=>{e.applied&&e.tissueMeans&&e.tissueSigmas?r(`[PVE] means CSF=${e.tissueMeans.csf.toFixed(3)} GM=${e.tissueMeans.gray.toFixed(3)} WM=${e.tissueMeans.white.toFixed(3)}; sigmas CSF=${e.tissueSigmas.csf.toFixed(3)} GM=${e.tissueSigmas.gray.toFixed(3)} WM=${e.tissueSigmas.white.toFixed(3)}`):r(`[PVE] skipped: ${e.reason??`unknown`}`)},o=t=>ot(l.header,t,{...e.saveConform?{dims:n0,pixDims:[1,1,1],affine:u}:{dims:_,affine:l.header.stoXyz,preservePixDims:[l.header.pixDims[1],l.header.pixDims[2],l.header.pixDims[3]]},datatypeCode:W.UINT8,sclSlope:1/255,sclInter:0,calMin:0,calMax:1,intentCode:U,descrip:C});if(w.catLiteStats){a(w.catLiteStats),i(`reslice`,.93,{message:`Encoding tissue maps`}),d=null;let e=()=>o(w.shift()),n=e(),r=e(),s=e(),c=e(),l=performance.now()-t;return i(`complete`,1,{message:`Done`}),{gm:n,wm:r,csf:s,brain:c,elapsedMs:l}}if(w.length!==3){let e=`brainchop-core: PVE expected 3 tissue priors, got ${w.length}`;throw r(e),new V(`inference-failed`,e,n)}let s=w.map(e=>e instanceof Float32Array?e:Float32Array.from(e));w.length=0,uy(s[0],`GM`,n,r),uy(s[1],`WM`,n,r),uy(s[2],`CSF`,n,r),i(`postprocess`,.85,{message:`Fitting partial-volume tissues`});let c=li(d,h,g);d=null;let{tissues:f,stats:p}=la(s,c,n0,u0);c=null,a(p);let m=f[0],y=f[1],b=f[2];f.length=0,s.length=0,i(`reslice`,.93,{message:e.saveConform?`Encoding conformed tissue maps`:`Reslicing tissue maps to native space`});let x=e=>o(v?cy(e):dr({srcImg:e,srcDims:n0,srcAffine:iy(u),dstDims:_,dstAffine:iy(l.header.stoXyz),isLabel:!1,isProbability:!0}).img),S=x(b);b=null;let T=x(m),E=x(y);for(let e=0;e<r0;e++)m[e]=m[e]+y[e];y=null;let D=x(m);m=null;let O=performance.now()-t;return i(`complete`,1,{message:`Done`}),{gm:T,wm:E,csf:S,brain:D,elapsedMs:O}}catch(e){throw lv(T),e}}var t2={mindgrab:{name:`mindgrab`,colormap:r.mindgrab,description:`skull stripping in any modality`,outputKind:`mask`,capabilities:{ct:!0,comply:!0,saveConform:!1,mask:!0,border:!0}},"mindgrab-fast":{name:`mindgrab-fast`,colormap:r[`mindgrab-fast`],description:`fast lightweight skull stripping in any modality`,outputKind:`mask`,capabilities:{ct:!0,comply:!0,saveConform:!1,mask:!0,border:!0}},"mindmap-fast":{name:`mindmap-fast`,colormap:r[`mindmap-fast`],description:`fast lightweight 18-class cortical and subcortical segmentation`,outputKind:`labels`,capabilities:{ct:!0,comply:!0,saveConform:!0,mask:!1,border:!1}},"16chan18cls":{name:`16chan18cls`,colormap:r[`16chan18cls`],description:`fast lightweight 18-class segmentation (alias for mindmap-fast)`,outputKind:`labels`,capabilities:{ct:!0,comply:!0,saveConform:!0,mask:!1,border:!1}},mindmap:{name:`mindmap`,colormap:r.mindmap,description:`18-class cortical and subcortical segmentation`,outputKind:`labels`,capabilities:{ct:!0,comply:!0,saveConform:!0,mask:!1,border:!1}},mindsnap:{name:`mindsnap`,colormap:r.mindsnap,description:`104-class Desikan-Killiany parcellation`,outputKind:`labels`,capabilities:{ct:!0,comply:!0,saveConform:!0,mask:!1,border:!1}}};function n2(e,t,n){throw new V(`unsupported-option`,`${e} does not support \`${t}\`: ${n}`)}var r2=12e4,i2=null,a2=Promise.resolve();function o2(){let e=i2;if(i2=null,e){e.idleTimer!==null&&clearTimeout(e.idleTimer),e.worker.onmessage=null,e.worker.onerror=null,e.worker.onmessageerror=null;try{e.worker.terminate()}catch{}}}function s2(e){e.idleTimer!==null&&clearTimeout(e.idleTimer);let t=setTimeout(()=>{i2===e&&o2()},r2);typeof t.unref==`function`&&t.unref(),e.idleTimer=t}async function c2(e,t,n=!1){if(typeof Worker>`u`)throw new V(`unsupported-option`,`this environment has no Worker; run with worker: false`);let r=t.assetPath?`custom:${re(`./worker-mindgrab.js`,t.assetPath)}`:`bundled`,i=async()=>{if(i2&&i2.key!==r&&o2(),!i2){let e=t.assetPath?new Worker(re(`./worker-mindgrab.js`,t.assetPath),{type:`module`}):new Worker(self.location.href,{type:`module`});i2={key:r,worker:e,idleTimer:null}}let i=i2;i.idleTimer!==null&&(clearTimeout(i.idleTimer),i.idleTimer=null);let{worker:a}=i,{device:o,glContext:s,onLog:c,onProgress:l,worker:u,...d}=t;d.assetPath!==void 0&&(d.assetPath=re(``,d.assetPath));let f,p=!1;try{return await new Promise((r,i)=>{a.onmessage=e=>{let t=e.data;t.type===`log`?c?.(t.line):t.type===`progress`?l?.(t.event):t.type===`profile-cache`?t.action===`write`&&t.storageKey&&t.payload?nu({[t.storageKey]:t.payload}):t.action===`clear`&&eu(null,t.storageKey??null):t.type===`backend-health`?M({webgpuUnhealthy:!!t.webgpuUnhealthy,webgl2Unhealthy:!!t.webgl2Unhealthy},!1):t.type===`done`?r({image:t.image,mask:t.mask,tissues:t.tissues,elapsedMs:t.elapsedMs,backend:t.backend}):(t.resetWorker&&(p=!0),i(new V(t.code,t.message,t.log)))},a.onerror=e=>{p=!0,i(new V(`inference-failed`,`the segmentation worker failed to start or threw: ${e.message??`unknown`}`))},a.onmessageerror=()=>{p=!0,i(new V(`inference-failed`,`the segmentation worker sent a message that could not be deserialized`))};let o=t.backend&&t.backend!==`auto`?t.backend:null,s=t.timeoutMs??(o&&o!==`cpu`?125e3:ee);f=setTimeout(()=>{p=!0,i(new V(`inference-failed`,`the segmentation did not finish within ${s} ms`))},s);let u=j(),m={maxTouchPoints:typeof navigator<`u`&&typeof navigator.maxTouchPoints==`number`?navigator.maxTouchPoints:void 0,search:typeof location<`u`&&location.search||``,profileCache:tu(),webgpuUnhealthy:u.webgpuUnhealthy,webgl2Unhealthy:u.webgl2Unhealthy};a.postMessage({input:e,options:d,tissueMode:n,hostContext:m})})}finally{if(clearTimeout(f),p){if(i2===i)o2();else try{a.terminate()}catch{}}else i2===i&&(a.onmessage=null,a.onerror=null,a.onmessageerror=null,s2(i))}},a=a2.then(i,i);return a2=a.then(()=>{},()=>{}),a}function l2(e){let t=d2(),{webgl2Unhealthy:n}=j(),r=n&&t.supported?null:y(e.model);if(r&&r.supported&&r.software===!1)try{return{acquired:{backend:`webgl2`,glContext:x(),ownsContext:!0},gl:r,cpu:t}}catch(e){if(t.supported)return M({webgl2Unhealthy:!0}),{acquired:{backend:`cpu`,ownsContext:!1},gl:r,cpu:t};throw e}if(t.supported)return{acquired:{backend:`cpu`,ownsContext:!1},gl:r,cpu:t};if(r&&r.supported&&!r.software)try{return{acquired:{backend:`webgl2`,glContext:x(),ownsContext:!0},gl:r,cpu:t}}catch{return{acquired:null,gl:r,cpu:t}}return{acquired:null,gl:r,cpu:t}}async function u2(e){let t=e.backend&&e.backend!==`auto`?e.backend:null;if(e.device&&t&&t!==`webgpu`)throw new V(`unsupported-option`,`backend: '${t}' was requested but a GPUDevice was supplied; a device selects the webgpu backend. Drop the device, or drop the backend.`);if(e.glContext&&t&&t!==`webgl2`)throw new V(`unsupported-option`,`backend: '${t}' was requested but a WebGL2RenderingContext was supplied; a context selects the webgl2 backend. Drop the glContext, or drop the backend.`);if(e.device){let t=se,{maxStorageBufferBindingSize:n,maxBufferSize:r}=e.device.limits;if(n<t||r<t)throw new V(`device-too-small`,`the supplied device allows ${Math.round(n/1048576)} MiB per storage binding and ${Math.round(r/1048576)} MiB per buffer, but WebGPU V4 needs at least ${Math.round(t/1048576)} MiB. Acquire one with acquireDevice('${e.model}').`);return{backend:`webgpu`,device:e.device,ownsContext:!1}}if(e.glContext)return{backend:`webgl2`,glContext:e.glContext,ownsContext:!1};let n=e.timeoutMs===void 0?i:Math.min(e.timeoutMs,i),r=e.backend??`auto`;if(r===`webgpu`){let t=await d(e.model,{timeoutMs:n});if(!t.supported){if(t.timedOut)throw new V(`no-adapter`,t.reasons[0]??`requestAdapter timed out`);await f(e.model,{timeoutMs:n})}return{backend:`webgpu`,ownsContext:!1}}if(r===`webgl2`)return{backend:`webgl2`,glContext:x(),ownsContext:!0};if(r===`cpu`){let e=d2();if(!e.supported)throw new V(`no-webgpu`,`the cpu backend cannot run here: ${e.reasons.join(`; `)}`);return{backend:`cpu`,ownsContext:!1}}let a=null;if(!j().webgpuUnhealthy){if((a=await d(e.model,{timeoutMs:n})).supported&&!a.software)return{backend:`webgpu`,ownsContext:!1};a.timedOut&&M({webgpuUnhealthy:!0})}let{acquired:o,gl:s,cpu:c}=l2(e);if(o)return o;let l=`a software rasteriser, too slow and unreliable to run; make the page cross-origin isolated so the cpu backend can`;throw new V(`no-webgpu`,`no backend can run here.
  WebGPU: ${a?a.supported?l:a.reasons.join(`; `):`previously failed on this device`}
  WebGL2: ${s?s.supported?l:s.reasons.join(`; `):`previously failed on this device`}
  CPU:    ${c.reasons.join(`; `)}`)}function d2(){let e=[];return typeof SharedArrayBuffer>`u`?e.push(`this environment has no SharedArrayBuffer`):globalThis.crossOriginIsolated!==!0&&e.push(`this page is not cross-origin isolated; serve it with Cross-Origin-Opener-Policy: same-origin and Cross-Origin-Embedder-Policy: require-corp`),{supported:e.length===0,reasons:e}}async function e4(e,t){return n4(e,t,!1)}async function t4(e,t){let n=await n4(e,t,!0);if(!n.tissues)throw new V(`inference-failed`,`missing tissue outputs`);return{tissues:n.tissues,elapsedMs:n.elapsedMs,backend:n.backend,ranInWorker:n.ranInWorker}}async function n4(e,t,n){let r=e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength);if(r.byteLength===0)throw new V(`bad-input`,`the input is empty`);let{args:i,maskPath:a}=function(e){let t=Object.hasOwn(t2,e.model)?t2[e.model]:void 0;if(!t)throw new V(`unsupported-option`,`unknown model '${e.model}'; expected one of ${Object.keys(t2).join(`, `)}`);let n=ae(e.model);if(!e.assetPath&&!Object.hasOwn(L,e.model)&&!Object.hasOwn(L,n))throw new V(`unsupported-option`,`${e.model} is not in this entry point; import '@brainchop/core' or '@brainchop/core/${e.model}'`);let r=[],i;if(e.ct&&r.push(`--ct`),e.comply&&r.push(`--comply`),e.legacyCleanup&&(t.outputKind!==`labels`&&n2(e.model,`legacyCleanup`,`this compatibility option is only for label models`),r.push(`--legacy-cleanup`)),e.saveConform&&(t.capabilities.saveConform||n2(e.model,`saveConform`,`its output is the input image with non-brain voxels floored, so it is inherently in the input space`),r.push(`--save-conform`)),e.borderMm!==void 0&&!t.capabilities.border&&n2(e.model,`borderMm`,`a mask border is only meaningful for a mask model`),e.mask&&!t.capabilities.mask&&n2(e.model,`mask`,`a brain mask is only meaningful for a mask model`),(e.mask||e.borderMm!==void 0)&&(i=`/mask.nii`,r.push(`--mask`,i)),e.borderMm!==void 0){if(!Number.isFinite(e.borderMm)||e.borderMm<0)throw new V(`unsupported-option`,`borderMm must be a non-negative number, got ${e.borderMm}`);r.push(`--border`,String(e.borderMm))}return{args:r,maskPath:i}}(t);if(n&&((ae(t.model)!==`mindmap`||t.mask||t.borderMm||t.legacyCleanup)&&n2(t.model,`tissue fractions`,`partial-volume tissue fractions are supported only for mindmap without mask or categorical cleanup options`),i.push(`--pve`)),t.worker&&(t.device||t.glContext))throw new V(`unsupported-option`,`worker cannot be combined with device or glContext: a GPUDevice and a WebGL2RenderingContext belong to the thread that created them and cannot cross into a worker`);if(t.worker){let e=await c2(r,t,n),i={image:e.image,elapsedMs:e.elapsedMs,backend:e.backend,ranInWorker:!0};return e.mask&&(i.mask=e.mask),e.tissues&&(i.tissues=e.tissues),i}let o=r.length>=2&&r[0]===N[0]&&r[1]===N[1],s=o?await F(r):r,c=t.gzipOutput??o,l=!t.device&&!t.glContext&&(!t.backend||t.backend===`auto`),{backend:u,device:d,glContext:f,ownsContext:p}=await u2(t),m=async e=>{let t=c?await I(e):e;return t.byteOffset===0&&t.byteLength===t.buffer.byteLength&&(typeof SharedArrayBuffer>`u`||!(t.buffer instanceof SharedArrayBuffer))?t.buffer:t.slice().buffer};if(u===`webgpu`){let e={model:t.model,input:s,device:d,ct:t.ct,comply:t.comply,saveConform:t.saveConform,legacyCleanup:t.legacyCleanup,noTurbo:t.noTurbo,mask:t.mask,borderMm:t.borderMm,assetPath:t.assetPath,timeoutMs:t.timeoutMs,webgpuMode:t.webgpuMode,disableSubgroups:t.disableSubgroups,onLog:t.onLog,onProgress:t.onProgress};try{if(n){let t=await e2(e),[n,r,i,a]=await Promise.all([m(t.gm),m(t.wm),m(t.csf),m(t.brain)]);return{image:n,tissues:{gm:n,wm:r,csf:i,brain:a},elapsedMs:t.elapsedMs,backend:`webgpu`,ranInWorker:!1}}let t=await dy(e),r={image:await m(t.image),elapsedMs:t.elapsedMs,backend:`webgpu`,ranInWorker:!1};return t.mask&&(r.mask=await m(t.mask)),r}catch(e){if(l&&D(e)){M({webgpuUnhealthy:!0}),dv();let n=null;try{n=l2(t)}catch{n=null}if(n?.acquired){let r=e instanceof Error?e.message:String(e),i=n.acquired.backend,a=i===`webgl2`?`WebGL2`:`threaded CPU`;t.onLog?.(`webgpu failed (${r}); falling back to ${a} backend`),t.onProgress?.({stage:`load`,progress:0,message:i===`webgl2`?`WebGPU unavailable — switching to WebGL2`:`WebGPU unavailable — switching to CPU`}),u=i,d=void 0,f=n.acquired.glContext,p=n.acquired.ownsContext}else throw e}else throw e}}let h=async(e,r,o=!1)=>{t.onProgress?.({stage:`load`,progress:0,message:`Loading ${e} module`});let c=!1;try{return await ie({model:t.model,backend:e,glContext:r,input:s,args:t.noTurbo?[...i,`--no-turbo`]:i,primaryOutput:n?`/out_gm.nii`:void 0,extraOutputs:n?[`/out_wm.nii`,`/out_csf.nii`,`/out_brain.nii`]:a?[a]:[],assetPath:t.assetPath,timeoutMs:t.timeoutMs,onLog:n=>{t.onLog?.(n),!c&&/using\s+(cpu|webgl2)\s+backend/i.test(n)&&(c=!0,t.onProgress?.({stage:`inference`,progress:.15,message:`Running ${t.model} (${e})`}))}})}finally{o&&r&&b(r)}},g=u,_;try{_=await h(u,f,p)}catch(e){if(l&&u===`webgl2`&&w(e)&&d2().supported){M({webgl2Unhealthy:!0});let n=e instanceof Error?e.message:String(e);t.onLog?.(`webgl2 failed (${n}); falling back to threaded CPU backend`),t.onProgress?.({stage:`load`,progress:0,message:`WebGL2 unavailable — switching to CPU`}),g=`cpu`,_=await h(`cpu`)}else throw e}t.onProgress?.({stage:`complete`,progress:1,message:`Done`});let v={image:await m(_.image),elapsedMs:_.elapsedMs,backend:g,ranInWorker:!1},y=a?_.extras.get(a):void 0;if(y&&(v.mask=await m(y)),n){let e=_.extras.get(`/out_wm.nii`),t=_.extras.get(`/out_csf.nii`),n=_.extras.get(`/out_brain.nii`);if(!e||!t||!n)throw new V(`inference-failed`,`missing WM/CSF/brain output`);v.tissues={gm:v.image,wm:await m(e),csf:await m(t),brain:await m(n)}}return v}var r4=(e,t=[])=>self.postMessage(e,t);(function(e=null){ec=typeof e==`function`?e:null})(({action:e,storageKey:t,payload:n})=>{r4({type:`profile-cache`,action:e,storageKey:t,payload:n})}),function(e){A=e}(({webgpuUnhealthy:e,webgl2Unhealthy:t})=>{r4({type:`backend-health`,webgpuUnhealthy:e,webgl2Unhealthy:t})}),self.onmessage=async e=>{try{let t=e.data.hostContext;t&&(ac({maxTouchPoints:t.maxTouchPoints,search:t.search}),t.profileCache&&nu(t.profileCache),M({webgpuUnhealthy:!!t.webgpuUnhealthy,webgl2Unhealthy:!!t.webgl2Unhealthy},!1));let n={...e.data.options,onLog:e=>r4({type:`log`,line:e}),onProgress:e=>r4({type:`progress`,event:e})},r=e.data.tissueMode?await t4(e.data.input,n):null,i=r?{...r,image:r.tissues.gm,mask:void 0}:await e4(e.data.input,n),a=[i.image];i.mask&&a.push(i.mask),r&&a.push(r.tissues.wm,r.tissues.csf,r.tissues.brain),r4({type:`done`,image:i.image,mask:i.mask,tissues:r?.tissues,elapsedMs:i.elapsedMs,backend:i.backend},a)}catch(e){let t=e,n=D(e)||w(e);if(n)try{dv()}catch{}r4({type:`error`,code:t&&t.code||`inference-failed`,message:t&&t.message||String(e),log:t&&t.log,resetWorker:n})}};