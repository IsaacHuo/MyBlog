import{T as Ta,c as ba,s as Ra,t as _a,e as ya,l as Ea,j as $t,$ as Ca,u as Aa,z as qt,X as Zt,f as jt,m as Oa,P as fe,h as Fa,p as Kt,a as at,S as La,b as za,k as Da,V as Xa,d as ka,M as Na,J as Ia,g as Ya,K as U,i as Ua,n as Ba,o as Wa,q as Ga}from"./three-book-helpers.js";import{createTextures as Ha}from"../pages.js";const J={MONO_MAGAZINE_FRAME:{left:-.34,right:1.22,bottom:-1.2,top:1.2}},$a={monoMagazinePatternSource:"/zhibi/book-paper-grain.webp"};async function Ka(_,{onPageChange:Q=()=>{}}={}){const q=await Ha(Ta,{mobile:!0}),M=document.createElement("canvas");M.width=M.height=1,M.getContext("2d").fillStyle="#fcfcf9",M.getContext("2d").fillRect(0,0,1,1);const Ee=Array(26).fill(M);q.textures.forEach((F,X)=>{Ee[14+X]=F.image});let P;try{await new Promise((F,X)=>{P=qa(_,Ee,14,{contentCount:q.textures.length,onPageChange:Q,onOpeningReady:F,onLoadError:X})})}catch(F){throw P?.dispose(),q.dispose(),F}const ee=P.dispose;let y=!1;return P.dispose=()=>{y||(y=!0,ee(),q.dispose(),M.width=M.height=1)},P}function qa(_,Q,q=0,M={}){const P=M.contentCount;let ee=!0,y=null,F=!1,X=0,rt="",te=null,B=!1,W=ba(_,"mobile"),A=new AbortController,ae=null,nt=!1,ot=!1,G=!1,H=!1,lt=!1,Z=()=>{},it=null,st=null,h=Q.length,L={startTime:.22,firstFlipTime:1.4,fastestFlipTime:1,speedUpSheets:7,firstGapShare:.16,fastestGapShare:.1,moveSlopPx:40},k={turnFraction:1.2,progressSmoothTime:.9,commitProgress:.1,clickSlopPx:5,claimSteepness:1.6,claimAfterPx:4,fallTime:1.3,fallTimeExponent:.5},Vt=1.2,Jt=.8,Qt=35,ea=.05,Ce={tiltDeg:8,flipTimeMin:.95,flipTimeMax:1.08},x={spineOpenStartDeg:100,spineOpenEndDeg:190,spineOpenPower:4,coneEvenPower:6,coverTopRadius:.04,backTopRadius:.18,coverBottomRadius:.01,backBottomRadius:.05,radiusSpacingClump:7.5,radiusSpacingSeed:41.5,fallDelayPages:15,fallDurationPages:3},j={midLeadPower:2,midBow:2,midBowFlatFrom:.3,midBowFlatTo:.8,midRollScale:2.5},S={liftHeight:.08,liftPeakX:.4,liftEdgeDrop:.5,liftShutShare:.67,liftDepthFalloff:.5,coneTaper:-.6,renderDepth:3},ta=.02,ct={clump:1.6,seed:41},T=[],v=[],c=Math.min(Math.max(Math.trunc(q),0),Math.max(h-1,0)),Ae=[],w=!0,ue=0,Oe=new Ra,aa=J.MONO_MAGAZINE_FRAME.top-J.MONO_MAGAZINE_FRAME.bottom,ft=(J.MONO_MAGAZINE_FRAME.left+J.MONO_MAGAZINE_FRAME.right)/2,ut=(J.MONO_MAGAZINE_FRAME.bottom+J.MONO_MAGAZINE_FRAME.top)/2,N=new _a(40,2,1.5,4.5);N.position.set(ft,ut,3.1),N.lookAt(ft,ut,0);let g=new ya({antialias:!0,alpha:!0});g.shadowMap.enabled=!0,g.shadowMap.type=Ea,g.shadowMap.autoUpdate=!1,g.shadowMap.needsUpdate=!0;let p=g.domElement;p.dataset.magazineLayer="",_.dataset.magazineOpeningReady="false",_.appendChild(p),p.style.setProperty("-webkit-touch-callout","none"),p.style.setProperty("-webkit-user-select","none"),p.style.setProperty("user-select","none"),p.classList.add("book-canvas");let I=new $t;Oe.add(I);let pe=new $t;Oe.add(pe);let ra=new Ca("#ffffff","#a1aeaf",1.7);pe.add(ra);let E=new Aa("#ffffff",2);E.position.set(.689,-1.15,2.15),E.castShadow=!0,E.shadow.mapSize.set(2048,2048),E.shadow.camera.left=-1.1,E.shadow.camera.right=1.1,E.shadow.camera.top=.8,E.shadow.camera.bottom=-.8,E.shadow.camera.near=1,E.shadow.camera.far=10,E.shadow.bias=-.001,pe.add(E),pe.add(E.target);let pt=g.capabilities.getMaxAnisotropy(),Fe=new qt(new Uint8Array([0,0,0,255]),1,1);Fe.needsUpdate=!0;let re=new qt(new Uint8Array([252,252,249,255]),1,1);re.colorSpace=Zt,re.needsUpdate=!0;let dt=`

    const float SHEET_ASPECT         = 1.377;
    const float NORMAL_EPSILON     = 0.02;

    const float PATTERN_SIZE       = 1.46;
    const float TEXTURE_COLOR      = 0.17;
    const float PATTERN_ROUGHNESS  = 0.33;
    const float PAPER_TRANSPARENCY = 0.3;
    const float INK_GLOSS          = 0.33;
    const float SHADOW_OFFSET_X    = -0.004;
    const float SHADOW_OPACITY     = 0.400;
`,ht="getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] )",mt=jt.lights_fragment_begin.replace(ht,`mix( 1.0, ${ht}, SHADOW_OPACITY )`);mt===jt.lights_fragment_begin&&console.warn("magazine shadowOpacity: three's lights chunk changed, shadows stay full");let gt=new Oa(1,1.377,64,88.128);function vt(e,t){let a=43758.5453*Math.sin(12.9898*e+78.233*t);return a-Math.floor(a)}gt.deleteAttribute("normal");let Le=[];(function(){let e=[];for(let s=0;s<h-1;s++)e.push(Math.pow(vt(s+1,x.radiusSpacingSeed),x.radiusSpacingClump));let t=e.reduce((s,u)=>s+u,0),a=1/e.length;Le=[0];let l=0;for(let s of e){let u=t>0?s/t:a;l+=.1*a+.9*u,Le.push(l)}})();let de=[];function he(e){let t=Math.min(Math.floor(e),h);if(t>=h)return h;let a=de[t];return a+(de[t+1]-a)*(e-t)}let ze=[];for(let e=0;e<h;e++)ze.push(Math.pow(vt(e+1,ct.seed+.5),ct.clump));let wt=ze.reduce((e,t)=>e+t,0);de=[0];let xt=0;for(let e of ze)xt+=wt>0?e/wt*h:1,de.push(xt);function De(e){return Math.min(Math.max(e-(h-1),0),1)}function St(e){return $((De(e)-.6)/.4)}function $(e){let t=Math.min(Math.max(e,0),1);return t*t*(3-2*t)}function Mt(e){if(e<=1e-6)return 1;let t=l=>{let s=1-Math.min(l/S.liftPeakX,1);return e*Math.sqrt(1-s*s)*(1-S.liftEdgeDrop*$((l-S.liftPeakX)/(1-S.liftPeakX)))},a=0;for(let l=0;l<6;l++){let s=Math.pow(l/6,2),u=Math.pow((l+1)/6,2);a+=Math.hypot(u-s,t(u)-t(s))}return Math.max(2-a,.5)}function Xe(e){let t=1/(1+e*S.liftDepthFalloff);return S.liftHeight*t*(1-.002*e)}function ke(){let e=(t,a)=>t+(a-t)*Math.random();return{tiltDeg:e(-8,Ce.tiltDeg),flipTime:e(Ce.flipTimeMin,Ce.flipTimeMax)}}function Ne(e){for(let t=0;t<v.length;t++)if(v[t].sheet===e)return!0;return!1}function Pt(e){return Ne(e)||d!==null&&d.sheet===e}let na=new fe,Tt=new Wa,bt=new at,Rt=new Ga(new fe(0,0,1),0),Ie=new fe;function Ye(e,t){let a=p.getBoundingClientRect();return bt.set((e-a.left)/a.width*2-1,-(2*((t-a.top)/a.height))+1),Tt.setFromCamera(bt,N),Rt.constant=-I.position.z,Tt.ray.intersectPlane(Rt,Ie)?{x:Ie.x-I.position.x,y:Ie.y-I.position.y}:null}function me(e,t,a){!t||(e.grabXTarget=Math.min(Math.abs(t.x),1),e.grabYTarget=Math.max(-1,Math.min(1,t.y/.6885)),a&&(e.grabX=e.grabXTarget,e.grabY=e.grabYTarget))}let C=null,d=null;function _t(e,t=k.clickSlopPx){if(!C)return!1;let a=e.clientX-C.x,l=e.clientY-C.y;return a*a+l*l>t*t}let m=null;function z(){m&&(clearTimeout(m.timer),m=null)}function Ue(e,t,a){return e+(t-e)*Math.min(a/L.speedUpSheets,1)}function yt(){let e,t;if(!m)return;if(m.forward?c>=14+P-1:c<=14){z();return}if(m.fired||(m.fired=!0,d=null),!((t=T[(e=m.forward)?c:c-1])?(He(t,e),Ne(t)||(t.wobble=ke()),me(t,Ye(m.x,m.y),!0),Be(t,e,+!!e,Ue(L.firstFlipTime,L.fastestFlipTime,m.count)),!0):z())||!m)return;let a=Ue(L.firstFlipTime,L.fastestFlipTime,m.count)*Ue(L.firstGapShare,L.fastestGapShare,m.count);m.count++,m.timer=setTimeout(yt,1e3*a)}function Be(e,t,a,l=Vt){var s;let u,b,R;Et(t,a),s=l*e.wobble.flipTime,b=1e3*s*Math.max(.2,Math.abs(a-(u=e.flipProgress))),(R=v.findIndex(n=>n.sheet===e))!==-1&&v.splice(R,1),v.push({sheet:e,fromProgress:u,toProgress:a,startTime:performance.now(),duration:b})}function Et(e,t){let a=0;e&&t===1?a=1:e||t!==0||(a=-1),c=U.clamp(c+a,14,14+P-1),F||(y=null),ve(),w=!0,oe()}function ne(){if(te!==null){try{p.releasePointerCapture(te)}catch{}te=null}}function We(e={type:"pointercancel",pointerId:te}){var t,a;let l,s,u,b,R,n;if(z(),!d){C=null,ne();return}let r=d,i=_t(e);if(d=null,C=null,ne(),!i&&e.type!=="pointercancel")return void Be(r.sheet,r.forward,+!!r.forward);let f=e.type==="pointercancel"?+!r.forward:(l=(r.forward?r.progress-r.base:r.base-r.progress)>=k.commitProgress,+(r.forward===l));Et(r.forward,f),t=r.sheet,a=f===1?r.speed:-r.speed,u=Math.max(Math.abs(f-(s=t.flipProgress)),.001),b=k.fallTime*t.wobble.flipTime*Math.pow(u,k.fallTimeExponent),R=U.clamp(a*b/u,0,2),(n=v.findIndex(o=>o.sheet===t))!==-1&&v.splice(n,1),v.push({sheet:t,fromProgress:s,toProgress:f,startTime:performance.now(),duration:1e3*b,launch:R})}p.addEventListener("pointermove",e=>{if(m&&_t(e,m.fired?L.moveSlopPx:void 0)&&z(),d){let t=e.clientX-C.x;d.progress=U.clamp(d.base-t/d.rectWidth/k.turnFraction,0,1),me(d.sheet,Ye(e.clientX,e.clientY),!1),w=!0}},{signal:A.signal}),p.addEventListener("pointerdown",e=>{var t,a,l,s;let u,b,R,n;if(e.button!==0)return;let r=(R=T[(b=e.clientX>=(t=p.getBoundingClientRect(),u=na.copy(I.position).project(N).x,t.left+(.5*u+.5)*t.width))?c:c-1])?{sheet:R,forward:b}:null;if(!r||!H||_.dataset.magazineState!=="ready"||r.forward&&c>=14+P-1||!r.forward&&c<=14)return;He(r.sheet,r.forward);let i=r.sheet;Ne(i)||(i.wobble=ke()),me(i,Ye(e.clientX,e.clientY),!0),(n=v.findIndex(f=>f.sheet===i))!==-1&&v.splice(n,1),C={x:e.clientX,y:e.clientY},d={sheet:i,forward:r.forward,base:i.flipProgress,progress:i.flipProgress,rectWidth:p.getBoundingClientRect().width,speed:0},a=e.clientX,l=e.clientY,s=r.forward,z(),m={forward:s,x:a,y:l,count:0,fired:!1,timer:setTimeout(yt,1e3*L.startTime)},p.setPointerCapture(e.pointerId),te=e.pointerId,w=!0},{signal:A.signal}),p.addEventListener("pointerup",We,{signal:A.signal}),p.addEventListener("pointercancel",We,{signal:A.signal});let O=null;function ge(e){let t=performance.now();for(let n=v.length-1;n>=0;n--){let r=v[n];r.sheet.flipProgress=(function(i,f){var o;let K,le,D=Math.min(Math.max((f-i.startTime)/i.duration,0),1),ie=i.launch===void 0?.5*(1-Math.cos((1-Math.pow(1-D,Jt))*Math.PI)):(o=i.launch,((le=(K=D*D)*D)-2*K+D)*o+(3*K-2*le));return i.fromProgress+(i.toProgress-i.fromProgress)*ie})(r,t),t>=r.startTime+r.duration&&(v.splice(n,1),w=!0)}if(!v.length&&!d&&(X=U.clamp(c-14,0,P-1),oe(),Ft()),h&&!(c<h)&&!v.length&&!d){for(let n of(c=0,ve(),T))n.flipProgress=0;w=!0}let a=ue?Math.min((e-ue)/1e3,.1):1/60;ue=e,(function(n){if(!d)return;let r=d.sheet,i=1-Math.pow(.01,n/k.progressSmoothTime),f=(d.progress-r.flipProgress)*i;r.flipProgress+=f,d.speed=n>0?f/n:0})(a);let l=v.length>0||d!==null,s=1-Math.pow(.001,a/ea);for(let n=0;n<T.length;n++){let r=T[n];for(let f of["grabX","grabY"]){let o=r[f+"Target"]-r[f];1e-4>Math.abs(o)?r[f]=r[f+"Target"]:(r[f]+=o*s,l=!0)}let i=r.index<c;if(!Pt(r)){let f=+!!i;r.flipProgress!==f&&(r.flipProgress=f,w=!0)}}if(!l&&!w)return;let u=0;for(let n of T)u+=n.flipProgress;for(let n of T)(function(r,i){var f,o,K;let le,D,ie,$e,we,xe,qe,Ze,je,Y=r.sheetUniforms,Ke=r.flipProgress,Ve=he(i),la=(le=Math.min(he(i)/Math.max(1,h-1),1),(x.spineOpenStartDeg+(x.spineOpenEndDeg-x.spineOpenStartDeg)*Math.pow(le,x.spineOpenPower))*Math.PI/180),Se=St(i),ia=+(De(i)>=1),zt=Math.max((f=r.index,(D=Math.min(Math.max((Ve-(f+1)-x.fallDelayPages)/Math.max(x.fallDurationPages,.001),0),1))*D*(3-2*D)),Se),sa=(o=r.index,ie=Le[o],$e=1-zt,we=x.coverTopRadius+(x.backTopRadius-x.coverTopRadius)*ie,xe=x.coverBottomRadius+(x.backBottomRadius-x.coverBottomRadius)*ie,qe=Math.pow(h?Math.min(Ve/h,1):0,x.coneEvenPower),Ze=(we+xe)/2,{top:(we+(Ze-we)*qe)*$e,bottom:(xe+(Ze-xe)*qe)*$e}),Me=zt>=1,ca=h?he(i)/h:0,fa=Math.max(0,h-i),ua=Me?fa+r.index:Math.max(0,r.index-i),pa=Me?Math.max((K=r.index,(je=Math.min(Math.max(Ve-(K+1)-x.fallDelayPages-x.fallDurationPages,0),1))*je*(3-2*je)),ia):(1-Ke)*(1-Se),Je=S.liftShutShare+(1-S.liftShutShare)*ca,Dt=Xe(ua)*(Me?S.liftShutShare:Je),Xt=(Dt+(Xe(r.index)*S.liftShutShare-Dt)*Se)*pa;Y.uPileLift.value.set(S.liftPeakX,Xt,S.liftEdgeDrop);let da=Je+(S.liftShutShare-Je)*Se,ha=Xe(0)*Math.max(da,.001);Y.uConeTaper.value=S.coneTaper*Xt/ha;let ma=1-.5*Math.max(r.grabY,0)*r.grabX,ga=r.grabY*(.5+.5*r.grabX)*Qt+r.wobble.tiltDeg;if(Me){Y.uCone.value.set(0,1,0),Y.uTailBend.value=0;let Pe=2*Ke*Math.PI;Y.uFlipRotation.value.set(Math.cos(Pe),Math.sin(Pe))}else(function(Pe,Te,Qe,It,Yt){let V=Pe.sheetUniforms,se=2*Math.PI*(1-Math.pow(1-Te,j.midLeadPower)),va=2*Math.PI*Te,et=Math.min(se,Qe),be=se-et,wa=be/Math.max(2*Math.PI-Qe,.001),Ut=1+(j.midRollScale-1)*(1-$(wa)),tt=Math.max(It.top*Ut,1e-4),ce=Math.max(-.999,Math.min(.999,(It.bottom*Ut-tt)/1.377)),Re=Ma=>{let Ht=Math.max(1e-5,tt+(.6885-Ma)*ce),Pa=Math.max(-1.5,Math.min(1.5,ce*be));return 1e-4>Math.abs(ce)?Ht*be:Ht*Math.tan(Pa)/ce},Bt=Yt+(Math.atan2(Re(-.6885)-Re(.6885),1.377)-Yt)*$(Te),_e=Math.cos(Bt),ye=Math.sin(Bt),Wt=Math.max(Re(.6885)*_e+.6885*ye,Re(-.6885)*_e-.6885*ye),xa=_e+.6885*Math.abs(ye)-Wt,Gt=1-$(se/Qe);V.uPileLift.value.y*=Gt,V.uConeTaper.value*=Gt,V.uCone.value.set(ce,tt,be),V.uTailCurl.value.set(_e,ye,Wt,Math.max(xa,.001));let Sa=1-$((Te-j.midBowFlatFrom)/(j.midBowFlatTo-j.midBowFlatFrom));V.uTailBend.value=Math.max(j.midBow*Sa*Math.min(va-se,0),-se),V.uFlipRotation.value.set(Math.cos(et),Math.sin(et))})(r,Ke,la,sa,ga*ma*Math.PI/180);let kt=Y.uPileLift.value.y,Nt=Y.uConeTaper.value;Y.uPileReach.value.set(Mt(kt*(1-.5*Nt)),Mt(kt*(1+.5*Nt)))})(n,u);let b=De(u)>0;for(let n of T)n.mesh.visible=b||n.index<=c+S.renderDepth||Pt(n),n.mesh.renderOrder=n.index<c?c-1-n.index:n.index-c;let R=$(h>1?he(u)/(h-1):0)*(1-St(u));I.position.x=ta*R,I.position.z=-.05*R,g.shadowMap.needsUpdate=!0,g.render(Oe,N),nt&&ot&&W.mark("first-useful-frame"),w=!1}function Ge(){let e=p.clientWidth,t=p.clientHeight;if(!e||!t)return;N.fov=2*Math.atan(aa/2/3.1)*180/Math.PI,N.aspect=e/t,N.updateProjectionMatrix();let a=Math.sqrt(15e6/(e*t));g.setPixelRatio(Math.min(1.2*devicePixelRatio*(M.canvasResolutionScale??1),4,a)),g.setSize(e,t,!1),w=!0}p.addEventListener("touchstart",e=>{let t=e.touches[0];O=e.touches.length===1?{x:t.clientX,y:t.clientY,claimed:!1}:null},{passive:!0,signal:A.signal}),p.addEventListener("touchmove",e=>{if(!O||e.touches.length!==1)return;if(O.claimed){e.cancelable&&e.preventDefault();return}if(!e.cancelable){O=null;return}let t=e.touches[0],a=Math.abs(t.clientX-O.x),l=Math.abs(t.clientY-O.y);!(a<k.claimAfterPx)&&l<a*k.claimSteepness&&(O.claimed=!0,e.preventDefault())},{passive:!1,signal:A.signal}),Ge();let Ct=new ResizeObserver(Ge);function He(e,t){let a=Ba(e.index,Q.length,t,!0);ae.prioritize(a).catch(()=>{})}function At(){!H||G||g.getContext().isContextLost()||(w=!0,ge(performance.now()),_.dataset.magazineState="ready",_.dataset.magazineOpeningReady="true",M.onOpeningReady?.(p),Z())}Ct.observe(p),p.addEventListener("webglcontextlost",e=>{e.preventDefault(),_.dataset.magazineState="recovering",z(),d=null,C=null,g.setAnimationLoop(null)},{signal:A.signal}),p.addEventListener("webglcontextrestored",At,{signal:A.signal});for(let e=0;e<h;e++){let t=(function(a,l,s){let u={uPileLift:{value:new fe(1,0,0)},uPileReach:{value:new at(1,1)},uConeTaper:{value:0},uTailCurl:{value:new La(1,0,1,1)},uTailBend:{value:0},uCone:{value:new fe(0,1,0)},uFlipRotation:{value:new at(1,0)},uPatternTex:{value:Fe},uBackMap:{value:l}},b=`
        ${dt}

        uniform vec3 uPileLift;
        uniform float uConeTaper;
        uniform vec2 uPileReach;
        uniform vec4 uTailCurl;
        uniform float uTailBend;
        uniform vec3 uCone;
        uniform vec2 uFlipRotation;
        uniform sampler2D uBackMap;
        varying vec2 vGrainUv;

        float _restLift(float x) {
            float liftT = 1.0 - min(x / uPileLift.x, 1.0);
            float fall = uPileLift.z * smoothstep(uPileLift.x, 1.0, x);
            return uPileLift.y * sqrt(1.0 - liftT * liftT) * (1.0 - fall);
        }

        vec3 _coneWrap(
            float flatSheetX,
            float flatSheetY,
            float spread,
            float topR,
            float maxWrap
        ) {
            float apexY   = SHEET_ASPECT * 0.5;
            float rowR    = max(1e-5, topR + (apexY - flatSheetY) * spread);
            float cosCone = sqrt(max(0.0, 1.0 - spread * spread));

            float slant = flatSheetX * spread / rowR;
            float lean  = abs(slant) < 1e-3 ? 1.0 - slant * slant / 3.0
                                            : atan(slant) / slant;
            float wrap  = (flatSheetX / rowR) * lean;

            vec3 rolledAt;
            if (wrap <= maxWrap) {
                float reachR = length(vec2(rowR, flatSheetX * spread));
                rolledAt = vec3(
                    reachR * sin(wrap),
                    flatSheetY + spread * (reachR * (1.0 - cos(wrap))
                        - flatSheetX * flatSheetX / (rowR + reachR)),
                    reachR * cosCone * (1.0 - cos(wrap))
                );
            } else {
                float capFan = spread * maxWrap;
                float capSin = abs(capFan) < 1e-3 ? 1.0 - capFan * capFan / 6.0
                                                  : sin(capFan) / capFan;
                float capVers = abs(capFan) < 1e-3
                    ? capFan * (0.5 - capFan * capFan / 24.0)
                    : (1.0 - cos(capFan)) / capFan;

                float along = flatSheetX * spread * sin(capFan) + rowR * cos(capFan);
                float past  = flatSheetX * cos(capFan) - rowR * maxWrap * capSin;
                float lift  = along * (1.0 - cos(maxWrap)) + past * sin(maxWrap);

                rolledAt = vec3(
                    along * sin(maxWrap) + past * cos(maxWrap),
                    flatSheetY + rowR * maxWrap * capVers
                        - flatSheetX * sin(capFan) + spread * lift,
                    cosCone * lift
                );
            }

            return rolledAt;
        }

        vec3 _sheetShape(float flatSheetX, float flatSheetY) {
            return _coneWrap(flatSheetX, flatSheetY, uCone.x, uCone.y, uCone.z);
        }

        vec3 _pileShape(float u, float t) {
            float row = t / SHEET_ASPECT;
            float taper = 1.0 + uConeTaper * row;
            float x = u * mix(uPileReach.x, uPileReach.y, row + 0.5);
            return vec3(x, t, _restLift(x) * taper);
        }

        vec3 _tailCurl(vec2 p) {
            float cosTilt = uTailCurl.x;
            float sinTilt = uTailCurl.y;
            float along = p.x * cosTilt + p.y * sinTilt;
            float across = -p.x * sinTilt + p.y * cosTilt;
            float beyond = max(0.0, along - uTailCurl.z);
            float angle = beyond / uTailCurl.w * uTailBend;
            float sinc = abs(angle) < 1e-4 ? 1.0 : sin(angle) / angle;
            float versine = abs(angle) < 1e-4 ? 0.0 : (1.0 - cos(angle)) / angle;
            float curledAlong = along - beyond + beyond * sinc;
            return vec3(
                curledAlong * cosTilt - across * sinTilt,
                curledAlong * sinTilt + across * cosTilt,
                beyond * versine
            );
        }

        vec3 _spunAboutSpine(vec3 shape, float pileLift) {
            float px = shape.x;
            float py = shape.y;
            float pz = shape.z + pileLift;

            float cosRot = uFlipRotation.x;
            float sinRot = uFlipRotation.y;

            float x = px * cosRot - pz * sinRot;
            float y = py;
            float z = px * sinRot + pz * cosRot;

            return vec3(x, y, z);
        }

        vec3 _computeSheetPosition(vec2 uv) {
            vec3 pile = _pileShape(uv.x, (uv.y - 0.5) * SHEET_ASPECT);
            // laid on the roll, the free part bowed back past it
            vec3 curled = _tailCurl(pile.xy);
            vec3 shape = _sheetShape(curled.x, curled.y);
            if (curled.z != 0.0) {
                vec3 alongX = _sheetShape(curled.x + 1e-3, curled.y) - shape;
                vec3 alongY = _sheetShape(curled.x, curled.y + 1e-3) - shape;
                shape += normalize(cross(alongX, alongY)) * curled.z;
            }
            return _spunAboutSpine(shape, pile.z);
        }

        vec3 _transformedSheetPosition;
    `,R=`
        float epsilon = NORMAL_EPSILON;
        vec2 du = vec2(epsilon, epsilon / SHEET_ASPECT);

        vec3 sheetP  = _computeSheetPosition(uv);
        vec3 sheetPx = _computeSheetPosition(uv + vec2(du.x, 0.0));
        vec3 sheetPy = _computeSheetPosition(uv + vec2(0.0, du.y));

        vec3 surfaceNormal = normalize(cross(sheetPx - sheetP, sheetPy - sheetP));

        _transformedSheetPosition = sheetP;
    `,n=`
        _transformedSheetPosition = _computeSheetPosition(uv);
    `,r=new Fa({map:a,side:Kt,metalness:.17,roughness:.5});r.onBeforeCompile=o=>{Object.assign(o.uniforms,u),o.vertexShader=b+o.vertexShader,o.vertexShader=o.vertexShader.replace("#include <beginnormal_vertex>",`
            #include <beginnormal_vertex>
            {
                ${R}
                objectNormal = surfaceNormal;
            }
            `),o.vertexShader=o.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = _transformedSheetPosition;
            vGrainUv = uv;`),o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_begin>",mt),o.fragmentShader=o.fragmentShader.replace("#include <normal_fragment_begin>",`
            vec3 normal = normalize(vNormal);
            float faceDirection = normal.z >= 0.0 ? 1.0 : -1.0;
            normal *= faceDirection;
            vec3 nonPerturbedNormal = normal;
            `),o.fragmentShader=dt+`uniform sampler2D uBackMap;
uniform sampler2D uPatternTex;
varying vec2 vGrainUv;
`+o.fragmentShader,o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
            float inkAmount = 0.0;
            #ifdef USE_MAP
                vec2 flippedUv = vec2(1.0 - vMapUv.x, vMapUv.y);
                vec4 frontColor = texture2D(map, vMapUv);
                vec4 backColor  = texture2D(uBackMap, flippedUv);
                vec4 faceColor  = gl_FrontFacing ? frontColor : backColor;
                vec4 otherColor = gl_FrontFacing ? backColor  : frontColor;
                vec4 sheetColor = faceColor;
                sheetColor.rgb *= mix(vec3(1.0), otherColor.rgb, PAPER_TRANSPARENCY);
                diffuseColor *= sheetColor;
                inkAmount = 1.0 - dot(faceColor.rgb, vec3(0.299, 0.587, 0.114));
            #endif
            `),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
            #include <roughnessmap_fragment>
            roughnessFactor *= mix(1., 0., inkAmount * INK_GLOSS);
            float pattern = texture2D(uPatternTex, vGrainUv * PATTERN_SIZE * vec2(1.0, SHEET_ASPECT)).r;
            pattern = 2. * pow(pattern, 7.);
            roughnessFactor = clamp(mix(roughnessFactor, 1.0, clamp(pattern * PATTERN_ROUGHNESS, 0.0, 1.0)), 0.0, 1.0);
            `),o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
            #include <opaque_fragment>
            gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.), pattern * TEXTURE_COLOR);
            `)};let i=new za({depthPacking:Da,side:Kt});i.onBeforeCompile=o=>{Object.assign(o.uniforms,u),o.vertexShader=b+o.vertexShader,o.vertexShader=o.vertexShader.replace("#include <begin_vertex>",`
            ${n}
            vec3 transformed = _transformedSheetPosition - vec3(SHADOW_OFFSET_X, 0., 0.);
            `)};let f=new Xa(gt,r);return f.customDepthMaterial=i,f.castShadow=!0,f.receiveShadow=!0,{mesh:f,sheetUniforms:u,flipProgress:+(s<c),index:s,grabX:1,grabXTarget:1,grabY:0,grabYTarget:0,wobble:{tiltDeg:0,flipTime:1}}})(re,re,e);T.push(t),I.add(t.mesh)}function ve(){let e=Ua(c,h,S.renderDepth);return W.window(e),ae?.setWindow(e),e}Z=()=>{ee&&lt&&H&&!document.hidden&&!g.getContext().isContextLost()?(ue=0,w=!0,g.setAnimationLoop(ge)):g.setAnimationLoop(null)},document.addEventListener("visibilitychange",Z,{signal:A.signal}),(st=new IntersectionObserver(e=>{lt=e[e.length-1].isIntersecting,Z()},{rootMargin:"50% 0px"})).observe(_),_.dataset.magazineState="preparing",W.mark("scene-initialized");let Ot=ve();ae=ka({count:h,window:Ot,load:(e,t)=>(W.mark("image-loaded",e),Promise.resolve(Q[e])),attach:function(e,t){if(G)return;let a=new Na(t);a.colorSpace=Zt,a.anisotropy=pt,a.needsUpdate=!0;try{g.initTexture(a)}catch(s){throw a.dispose(),s}Ae[e]?.dispose(),Ae[e]=a;let l=T[e];l&&(l.mesh.material.map=a,l.mesh.material.needsUpdate=!0),w=!0},onEvent:W.mark,onProgress:e=>{nt=e.visible,W.progress(e),w=!0},onError:(e,t)=>{M.onPageError?.(`Page ${e+1}: ${String(t)}`),console.warn(`sheet side ${e+1} failed to load`,t)}}),Promise.all([new Promise(e=>{if(G)return e();new Ia().load($a.monoMagazinePatternSource,t=>{if(G)return t.dispose(),e();for(let a of(it=t,t.wrapS=t.wrapT=Ya,t.anisotropy=pt,T))a.sheetUniforms.uPatternTex.value=t;g.initTexture(t),w=!0,e()},void 0,t=>{console.warn("magazine pattern failed to load",t),e()})}).then(()=>{ot=!0,W.mark("grain-settled"),w=!0}),ae.ensure(Ot.visible)]).then(()=>{G||(H=!0,At())}).catch(e=>{G||(_.dataset.magazineState="error",M.onLoadError?.(e))});const oa=()=>{if(!B){B=!0,ne(),d=C=O=null;for(let e of(G=!0,ae.dispose(),z(),A.abort(),Ct.disconnect(),st?.disconnect(),g.setAnimationLoop(null),T))e.mesh.geometry.dispose(),e.mesh.material.dispose(),e.mesh.customDepthMaterial.dispose();for(let e of Ae)e?.dispose();it?.dispose(),Fe.dispose(),re.dispose(),g.dispose(),p.remove()}};function oe(){const e=U.clamp((y??c)-14,0,P-1),t={current:X,wanted:e},a=`${t.current}:${t.wanted}`;a!==rt&&(rt=a,M.onPageChange?.(t))}function Ft(){if(!H||y===null||v.length||d||m)return;if(c===y){y=null,oe();return}const e=c<y,t=T[e?c:c-1];t&&(He(t,e),t.wobble=ke(),me(t,{x:1,y:0},!0),F=!0,Be(t,e,+e),F=!1,w=!0)}function Lt(){d?We({type:"pointercancel"}):(z(),C=null,ne()),O=null}return{canvas:p,get current(){return X},get wanted(){return U.clamp((y??c)-14,0,P-1)},setPage(e){if(B)return;const t=U.clamp(Math.trunc(e),0,P-1);z(),ne(),d=null,C=null,O=null,v.length=0,y=null,c=14+t,X=t;for(const a of T)a.flipProgress=+(a.index<c),a.grabX=a.grabXTarget=1,a.grabY=a.grabYTarget=0;ve(),w=!0,oe(),H&&ge(performance.now())},goTo(e){B||(Lt(),y=14+U.clamp(Math.trunc(e),0,P-1),oe(),Ft(),Z())},setActive(e){B||(ee=!!e,ee||Lt(),Z())},resize(){B||Ge()},render(){B||(w=!0,H&&ge(performance.now()))},dispose:oa}}export{Ka as createBookRenderer};
