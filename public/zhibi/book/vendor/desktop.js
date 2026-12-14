import{c as yt,s as mt,t as Lt,e as Ct,l as Dt,j as Rt,$ as kt,u as Nt,m as vt,r as zt,V as St,z as xt,X as wt,E as Ut,v as Ae,Z as Ot,a as ve,L as Xt,w as Bt,x as Pt,I as Gt,y as Ht,o as Zt,q as Yt,P as Tt,h as Wt,p as _t,b as Jt,k as $t,d as jt,M as qt,J as Kt,g as Vt,A as Qt,K as q,B as er,n as tr,T as rr}from"./three-book-helpers.js";import{createTextures as ar,pages as nr}from"../pages.js";const or=function(T,K,E={}){let H=yt(T,"desktop"),_=new AbortController,W=null,D=!1,oe=!1,R=!1,J=!1,te=!1,M=()=>{},$=null,Ye=null,V=Math.ceil(K.length/2),re=E.firstSheet??0,ae=E.lastSheet??V,Ie=!0,ie=null,le=0,We=0,O={angleMaxDeg:45,curlArc:.88,curlArcJitter:.2,curlAngleJitter:.3,curlTiltJitterDeg:6,cornerRollMax:2.3,directionSmoothTime:.4,settleEpsilon:1e-4,curveSmoothTime:.5},se={progress:.03,smoothTime:2,gapToSheetAbove:.1},N={startTime:.22,firstFlipTime:1.2,fastestFlipTime:.5,speedUpSheets:20,firstGapShare:.15,fastestGapShare:.05,moveSlopPx:40},Q={turnFraction:.8,progressSmoothTime:.9,fallTime:1,fallTimeExponent:.5,landingSpeed:.5,commitProgress:.2,clickSlopPx:5},xe={flipTime:.85,followArcGainMin:1,followArcGainMax:1.08},x=[],A=[],p=E.initialSheet??Math.min(7,V),Ee=[],m=!0,ce=0,we=new mt,Z=new Lt(40,1.44753,1.5,4.5);Z.position.set(0,0,2.99),Z.lookAt(0,0,0);let v=new Ct({antialias:!0,alpha:!0});v.shadowMap.enabled=!0,v.shadowMap.type=Dt,v.shadowMap.autoUpdate=!1,v.shadowMap.needsUpdate=!0;let I=v.domElement;I.className="book-canvas",I.setAttribute("aria-hidden","true"),I.dataset.magazineLayer="",T.dataset.magazineOpeningReady="false",T.appendChild(I);let F=document.createElement("div");F.className="book-hit-area",F.dataset.magazineHitArea="",F.style.cssText="position:absolute;inset:0 0 0 50%;pointer-events:auto;touch-action:pan-y pinch-zoom",T.appendChild(F),T.style.setProperty("-webkit-touch-callout","none"),T.style.setProperty("-webkit-user-select","none"),T.style.setProperty("user-select","none");let Pe=new Rt;we.add(Pe);let Mt=new kt("#ffffff","#a1aeaf",1.5);Pe.add(Mt);let X=new Nt("#ffffff",2);X.position.set(-3.5,1.3,4.1),X.castShadow=!0,X.shadow.mapSize.set(2048,2048),X.shadow.camera.left=-.8,X.shadow.camera.right=1,X.shadow.camera.top=.85,X.shadow.camera.bottom=-1.05,X.shadow.camera.near=1.5,X.shadow.camera.far=6.6,X.shadow.bias=-.001,Pe.add(X),Pe.add(X.target);let Je=new vt(6.25,6.25),$e=new zt({opacity:.15}),be=new St(Je,$e);be.position.z=-1e-5,be.receiveShadow=!0,we.add(be);let je=v.capabilities.getMaxAnisotropy(),Fe=new xt(new Uint8Array([0,0,0,255]),1,1);Fe.needsUpdate=!0;let ue=new xt(new Uint8Array([252,252,249,255]),1,1);ue.colorSpace=wt,ue.needsUpdate=!0;let ye=`

    const float SHEET_ASPECT         = 1.377;
    const float NORMAL_EPSILON     = 0.03;

    const float LIFT_MAX_X         = 0.14;
    const float LIFT_MAX_Z         = 0.04;
    const float LIFT_DIP_X         = 0.58;
    const float LIFT_DIP_Z         = 0.035;
    const float LIFT_MID_X         = 0.72;
    const float LIFT_MID_Z         = 0.04;
    const float LIFT_EDGE_Z        = 0.03;

    const float DEFORM             = 0.13;
    const float DEFORM_SCALE       = 1.2;
    const float DEFORM_SEED        = 46.0;

    const float PATTERN_SIZE       = 1.46;
    const float TEXTURE_COLOR      = 0.17;
    const float PATTERN_ROUGHNESS  = 0.33;
    const float PAPER_TRANSPARENCY = 0.04;
    const float INK_GLOSS          = 0.33;
    const float SHADOW_OFFSET_X    = 0.004;
`,At=`
    float _hash(vec2 point) { return fract(sin(dot(point, vec2(127.1, 311.7))) * 43758.5453); }
    float _valueNoise(vec2 point) {
        vec2 cell = floor(point), fr = fract(point), blend = smoothstep(0.0, 1.0, fr);
        return mix(mix(_hash(cell), _hash(cell + vec2(1,0)), blend.x),
                   mix(_hash(cell + vec2(0,1)), _hash(cell + vec2(1,1)), blend.x), blend.y);
    }
    float _fbmNoise(vec2 point) {
        float value = 0.0, amplitude = 0.5;
        for (int octave = 0; octave < 3; octave++) { value += amplitude * _valueNoise(point); amplitude *= 0.5; point *= 2.0; }
        return value;
    }
    float _rawNoise(vec2 uv) {
        float flatSheetX = uv.x;
        float flatSheetY = (uv.y - 0.5) * SHEET_ASPECT;
        vec2 seedOffset = vec2(DEFORM_SEED * 13.37, DEFORM_SEED * 7.77);
        return _fbmNoise(vec2(flatSheetX, flatSheetY) / DEFORM_SCALE + seedOffset);
    }
`;function qe(e,t,r){let a=e.getAttribute("aNoise"),o=a?a.array:new Float32Array(3*t);for(let s=0;s<t;s++)r(s,o);return a?a.needsUpdate=!0:e.setAttribute("aNoise",new Ae(o,3)),e}function Ke(e,t){return qe(e,t,(r,a)=>{a[3*r]=a[3*r+1]=a[3*r+2]=.5})}let Te=(function(e){let t=e.attributes.uv.count,r=Math.ceil(t/512);if(!v.getContext().getExtension("EXT_color_buffer_float"))return Ke(e,t);let a=new Float32Array(t);for(let n=0;n<t;n++)a[n]=n;let o=new Ut;o.setAttribute("position",new Ae(e.attributes.position.array,3)),o.setAttribute("uv",new Ae(e.attributes.uv.array,2)),o.setAttribute("aIndex",new Ae(a,1));let s=new Ot({uniforms:{uTargetSize:{value:new ve(512,r)}},vertexShader:`
            attribute float aIndex;
            uniform vec2 uTargetSize;
            varying vec2 vBakeUv;
            void main() {
                float px = mod(aIndex, uTargetSize.x);
                float py = floor(aIndex / uTargetSize.x);
                gl_Position = vec4((vec2(px, py) + 0.5) / uTargetSize * 2.0 - 1.0, 0.0, 1.0);
                gl_PointSize = 1.0;
                vBakeUv = uv;
            }
        `,fragmentShader:`
            precision highp float;
            varying vec2 vBakeUv;
            ${ye}
            ${At}
            void main() {
                vec2 du = vec2(NORMAL_EPSILON, NORMAL_EPSILON / SHEET_ASPECT);
                gl_FragColor = vec4(
                    _rawNoise(vBakeUv),
                    _rawNoise(vBakeUv + vec2(du.x, 0.0)),
                    _rawNoise(vBakeUv + vec2(0.0, du.y)),
                    1.0);
            }
        `}),i=new Xt(o,s);i.frustumCulled=!1;let h=new mt().add(i),S=new Bt(512,r,{type:Gt,minFilter:Pt,magFilter:Pt,depthBuffer:!1,stencilBuffer:!1}),g=v.getRenderTarget();v.setRenderTarget(S),v.render(h,new Ht);let u=new Float32Array(512*r*4);v.readRenderTargetPixels(S,0,0,512,r,u),v.setRenderTarget(g),S.dispose(),s.dispose(),o.dispose();let f=!0;for(let n=0;n<4*Math.min(t,64)&&f;n++)u[n]!==0&&(f=!1);return f?(console.warn("[magazine] float readback came back empty — rendering sheets unwrinkled"),Ke(e,t)):qe(e,t,(n,c)=>{c[3*n]=u[4*n],c[3*n+1]=u[4*n+1],c[3*n+2]=u[4*n+2]})})(new vt(1,1.377,64,88.128));function Le(e,t){return .31+.69*(V>1?(e+(V-1-2*e)*(1-t))/(V-1):1)}function de(e){for(let t=0;t<A.length;t++)if(A[t].sheetIndex===e)return!0;return!1}Te.deleteAttribute("normal");let Ve=new Zt,Qe=new ve,It=new Yt(new Tt(0,0,1),0),fe=new Tt;function et(e){let t=Math.abs(e)*Math.PI/180,r=1-.6885*Math.sin(t),a=Math.cos(t)/r;return O.cornerRollMax/(Math.PI*a)}let he=-1;function ge(e,t,r){let a,o=x[r].wobble,s=(a=I.getBoundingClientRect(),Qe.set((e-a.left)/a.width*2-1,-(2*((t-a.top)/a.height))+1),Ve.setFromCamera(Qe,Z),Ve.ray.intersectPlane(It,fe)?{angle:Math.atan2(fe.y,fe.x),distanceFromSpine:Math.hypot(fe.x,fe.y)}:null),i=(function(u){let f=x[he];if(f&&he!==u&&de(he))return(f.direction>0?f.flipProgress>.5:f.flipProgress<.5)?void 0:f.curveTarget})(r),h=0;if(s){let u=180*s.angle/Math.PI;u>90&&(u=180-u),u<-90&&(u=-180-u);let f=1-o.angle*O.curlAngleJitter;h=q.clamp(-(u/90)*O.angleMaxDeg*s.distanceFromSpine*f+o.tilt*O.curlTiltJitterDeg,-45,O.angleMaxDeg)}let S=et(h);if(!i){let u=1-o.arc*O.curlArcJitter;return{curlArc:Math.min(O.curlArc*u,S),curlAngleDeg:h}}h=q.clamp(h,Math.min(0,i.curlAngleDeg),Math.max(0,i.curlAngleDeg));let g=q.lerp(xe.followArcGainMin,xe.followArcGainMax,o.arc);return{curlArc:q.clamp(i.curlArc*g,i.curlArc,et(h)),curlAngleDeg:h}}function tt(e){let t=I.getBoundingClientRect(),r=e-t.left>=t.width/2;return(r?p>=ae:p<=re)?null:{sheetIndex:r?p:p-1,forward:r}}let Ce=0,rt=0,ee=!1,j=-1,B=null,d=null,at="";function nt(e,t=Q.clickSlopPx){return B&&(e.clientX-B.x)**2+(e.clientY-B.y)**2>t*t}let P=null;function Y(){P&&(clearTimeout(P.timer),P=null)}function pe(e,t,r){return e+(t-e)*Math.min(r/N.speedUpSheets,1)}function ot(){if(!P)return;P.fired||(P.fired=!0,d=null);let e=pe(N.firstFlipTime,N.fastestFlipTime,P.count)*pe(N.firstGapShare,N.fastestGapShare,P.count);(function(){let t=P.forward;if(t?p>=ae:p<=re)return Y(),!1;let r=t?p:p-1,a=x[r];Ne(r,t);let o=P.count===0?a.curveTarget:ge(P.x,P.y,r);return me(a,o,!0),a.direction=t?1:-1,De(r,t,+!!t,pe(N.firstFlipTime,N.fastestFlipTime,P.count)),!0})()&&(P.count++,P.timer=setTimeout(ot,1e3*e))}function me(e,t,r){e.curveTarget.curlArc=t.curlArc,e.curveTarget.curlAngleDeg=t.curlAngleDeg,r&&(e.curve.curlArc=t.curlArc,e.curve.curlAngleDeg=t.curlAngleDeg)}let Et=["curlArc","curlAngleDeg"];function it(e,t){he=e,x[e].wobble={arc:Math.random(),angle:Math.random(),tilt:2*Math.random()-1},p=t===1?e+1:e,ze(),E.onSheetChange?.(p),m=!0,w()}function De(e,t,r,a=xe.flipTime){let o,s,i;it(e,r),s=1e3*a*Math.max(.2,Math.abs(r-(o=x[e].flipProgress))),(i=A.findIndex(h=>h.sheetIndex===e))!==-1&&A.splice(i,1),A.push({sheetIndex:e,fromProgress:o,toProgress:r,direction:t?1:-1,startTime:performance.now()+0,duration:s})}function lt(e){var t,r,a;let o,s,i,h,S;if(ne(),Y(),!d){B=null;return}let g=d,u=nt(e),f=e.type==="pointercancel";d=null,B=null;try{F.releasePointerCapture(e.pointerId)}catch{}if(!u&&!f)return void De(g.sheetIndex,g.forward,+!!g.forward);let n=f?+!g.forward:(o=(g.forward?g.progress-g.base:g.base-g.progress)>=Q.commitProgress,+(g.forward===o));it(g.sheetIndex,n),t=g.sheetIndex,r=g.forward?1:-1,a=n===1?g.speed:-g.speed,i=Math.max(Math.abs(n-(s=x[t].flipProgress)),.001),h=Q.fallTime*Math.pow(i,Q.fallTimeExponent),(S=A.findIndex(c=>c.sheetIndex===t))!==-1&&A.splice(S,1),A.push({sheetIndex:t,fromProgress:s,toProgress:n,direction:r,startTime:performance.now(),duration:1e3*h,launch:q.clamp(a*h/i,0,2)})}function ne(){if(ie!==null){try{F.hasPointerCapture(ie)&&F.releasePointerCapture(ie)}catch{}ie=null}}function w(){!le&&!R&&J&&te&&Ie&&!document.hidden&&!v.getContext().isContextLost()&&(le=requestAnimationFrame(e=>{le=0,_e(e)}))}function Re(){cancelAnimationFrame(le),le=0,ce=0}function _e(e){let t,r,a,o,s=performance.now();for(let c=A.length-1;c>=0;c--){let l=A[c],G=x[l.sheetIndex];G.flipProgress=(function(y,L){var z,b;let U,C,k=Math.min(Math.max((L-y.startTime)/y.duration,0),1),Me=y.launch===void 0?.5*(1-Math.cos(k*Math.PI)):(z=y.launch,b=Q.landingSpeed,((C=(U=k*k)*k)-2*U+k)*z+(3*U-2*C)+(C-U)*b);return y.fromProgress+(y.toProgress-y.fromProgress)*Me})(l,s),G.direction=l.direction,s>=l.startTime+l.duration&&(A.splice(c,1),m=!0,w())}let i=ce?Math.min((e-ce)/1e3,.1):1/60;ce=e;let h=1-Math.pow(.001,i/O.directionSmoothTime);(function(c){if(!d)return;let l=x[d.sheetIndex],G=1-Math.pow(.01,c/Q.progressSmoothTime),y=(d.progress-l.flipProgress)*G;l.flipProgress+=y,d.speed=c>0?y/c:0,me(l,d.targetCurve,!1)})(i);let S=A.length>0||d!==null,g=1-Math.pow(.001,i/se.smoothTime),u=1-Math.pow(.001,i/O.curveSmoothTime),f=!ee||d||P?null:tt(Ce),n=j;(j=f&&J&&!de(f.sheetIndex)?f.sheetIndex:-1)!==-1&&me(x[j],ge(Ce,rt,j),j!==n);for(let c=0;c<x.length;c++){let l=x[c];if(!de(c)&&!(d&&d.sheetIndex===c)){let L=c===j,z=c>=p?0:1,b=L?z===0?se.progress:1-se.progress:z,U=b-l.flipProgress;Math.abs(U)<O.settleEpsilon?l.flipProgress!==b&&(l.flipProgress=b,m=!0,w()):(l.flipProgress+=U*g,S=!0);let C=x[z===0?c-1:c+1];if(C){let k=z===0?Math.min(l.flipProgress,Math.max(0,C.flipProgress-se.gapToSheetAbove)):Math.max(l.flipProgress,Math.min(1,C.flipProgress+se.gapToSheetAbove));k!==l.flipProgress&&(l.flipProgress=k,S=!0)}l.direction=z===1&&l.flipProgress!==z?-1:1,l.directionSmooth=l.direction}let G=l.stackLiftBase+l.stackLiftSpan*l.flipProgress,y=l.direction-l.directionSmooth;Math.abs(y)<O.settleEpsilon?l.directionSmooth!==l.direction&&(l.directionSmooth=l.direction,m=!0,w()):(l.directionSmooth+=y*h,S=!0),(function(L,z){let b=O.settleEpsilon,U=!1;for(let C of Et){let k=L.curveTarget[C]-L.curve[C];Math.abs(k)<b?L.curve[C]=L.curveTarget[C]:(L.curve[C]+=k*z,U=!0)}return U})(l,u)&&(S=!0),(function(L,z){let b=L.sheetUniforms,U=L.curve,C=L.directionSmooth,k=L.flipProgress*Math.PI,Me=Math.sin(L.flipProgress*Math.PI)*Math.PI*U.curlArc,Ue=U.curlAngleDeg*Math.PI/180,ft=Math.cos(Ue),Oe=Math.sin(Ue),Xe=1-.6885*Math.sin(Math.abs(Ue)),ht=1-Xe,Ft=.6885*Math.sign(Oe),gt=Math.max(0,ft+Oe*Ft-ht),Be=gt/Xe*Me,pt=k+.5*C*(gt*(1e-4>Math.abs(Be)?0:(1-Math.cos(Be))/Be));b.uFlipProgress.value=L.flipProgress,b.uWrinkleSide.value=-Math.cos(k),b.uDirection.value=C,b.uStackLift.value=z,b.uBendAngle.value=Me,b.uFold.value.set(ft,Oe),b.uCurl.value.set(ht,Xe),b.uFlipRotation.value.set(Math.cos(pt),Math.sin(pt))})(l,G)}if(t=A.length>0||d!==null||P!==null,r=p===re&&!t,a=p===ae&&!t,(o=r?"0 0 0 50%":a?"0 50% 0 0":"0")!==at&&(at=o,F.style.inset=o),S||m){for(let c=0;c<x.length;c++){let l=x[c].mesh,G=c>=p?c-p:p-1-c,y=G<3||de(c)||d!==null&&d.sheetIndex===c;l.castShadow!==y&&(l.castShadow=y),l.renderOrder=G}v.shadowMap.needsUpdate=!0,E.onBeforeRender?.(),v.render(we,Z),We++,D&&oe&&(H.mark("first-useful-frame"),E.onRender?.(I)),m=!1}(S||m||A.length||d||P)&&w()}function ke(){let e=I.clientWidth,t=I.clientHeight;if(!e||!t)return;Z.aspect=e/t,Z.updateProjectionMatrix();let r=Math.sqrt(15e6/(e*t));v.setPixelRatio(Math.min(devicePixelRatio*(E.canvasResolutionScale??1),4,r)),v.setSize(e,t,!1),E.onResolution?.({width:I.width,height:I.height,pixelRatio:v.getPixelRatio()}),m=!0,w()}F.addEventListener("pointermove",e=>{if(P&&nt(e,P.fired?N.moveSlopPx:void 0)&&Y(),d){let t=e.clientX-B.x;d.progress=q.clamp(d.base-t/d.rectWidth/Q.turnFraction,0,1),d.targetCurve=ge(e.clientX,e.clientY,d.sheetIndex),m=!0,w();return}Ce=e.clientX,rt=e.clientY,ee=!0,m=!0,w()},{signal:_.signal}),F.addEventListener("pointerleave",()=>{ee=!1,m=!0,w()},{signal:_.signal}),F.addEventListener("pointerdown",e=>{var t,r,a,o;let s;if(e.button!==0)return;let i=tt(e.clientX);if(!i||!J||T.dataset.magazineState!=="ready")return;Ne(i.sheetIndex,i.forward);let h=x[i.sheetIndex];de(i.sheetIndex)||me(h,ge(e.clientX,e.clientY,i.sheetIndex),!0),t=i.sheetIndex,(s=A.findIndex(S=>S.sheetIndex===t))!==-1&&A.splice(s,1),B={x:e.clientX,y:e.clientY},d={sheetIndex:i.sheetIndex,forward:i.forward,base:h.flipProgress,progress:h.flipProgress,rectWidth:I.getBoundingClientRect().width,targetCurve:{...h.curveTarget},speed:0},h.direction=i.forward?1:-1,r=e.clientX,a=e.clientY,o=i.forward,Y(),P={forward:o,x:r,y:a,count:0,fired:!1,timer:setTimeout(ot,1e3*N.startTime)},ie=e.pointerId,F.setPointerCapture(e.pointerId),m=!0,w()},{signal:_.signal}),F.addEventListener("pointerup",lt,{signal:_.signal}),F.addEventListener("pointercancel",lt,{signal:_.signal}),ke();let st=new ResizeObserver(ke);function Ne(e,t){let r=tr(2*e,K.length,t,!1);W.prioritize(r).catch(()=>{})}function ct(){!J||R||v.getContext().isContextLost()||(m=!0,w(),_e(performance.now()),T.dataset.magazineState="ready",T.dataset.magazineOpeningReady="true",E.onOpeningReady?.(I),M())}st.observe(I),I.addEventListener("webglcontextlost",e=>{e.preventDefault(),T.dataset.magazineState="recovering",Y(),d=null,B=null,Re()},{signal:_.signal}),I.addEventListener("webglcontextrestored",ct,{signal:_.signal});for(let e=0;e<V;e++){let t=(function(r,a,o){let s={uDirection:{value:1},uStackLift:{value:1},uFlipProgress:{value:0},uWrinkleSide:{value:-1},uBendAngle:{value:0},uFold:{value:new ve(1,0)},uCurl:{value:new ve(0,1)},uFlipRotation:{value:new ve(1,0)},uPatternTex:{value:Fe},uBackMap:{value:a}},i=`
        ${ye}

        uniform float uFlipProgress;
        uniform float uWrinkleSide;
        uniform float uBendAngle;
        uniform vec2 uFold;
        uniform vec2 uCurl;
        uniform vec2 uFlipRotation;
        uniform float uDirection;
        uniform float uStackLift;
        uniform sampler2D uBackMap;
        varying vec2 vGrainUv;

        attribute vec3 aNoise;

        const float PI      = 3.14159265;
        const float HALF_PI = 1.57079633;

        vec3 _computeSheetPosition(vec2 uv, float rawNoise) {
            float flatSheetX = uv.x;
            float flatSheetY = (uv.y - 0.5) * SHEET_ASPECT;

            float wrinkle = mix(rawNoise, 1.0 - rawNoise, uFlipProgress) - .5;
            wrinkle *= smoothstep(0.0, 0.35, uv.x);
            wrinkle *= DEFORM;
            wrinkle *= uStackLift;

            float restingLift;
            if (uv.x <= LIFT_MAX_X) {
                restingLift = LIFT_MAX_Z * sin(uv.x / LIFT_MAX_X * HALF_PI);
            } else if (uv.x <= LIFT_DIP_X) {
                restingLift = mix(LIFT_MAX_Z, LIFT_DIP_Z, smoothstep(LIFT_MAX_X, LIFT_DIP_X, uv.x));
            } else if (uv.x <= LIFT_MID_X) {
                restingLift = mix(LIFT_DIP_Z, LIFT_MID_Z, smoothstep(LIFT_DIP_X, LIFT_MID_X, uv.x));
            } else {
                float t = (uv.x - LIFT_MID_X) / (1.0 - LIFT_MID_X);
                float edgeLift = LIFT_EDGE_Z;
                restingLift = mix(LIFT_MID_Z, edgeLift, 1.0 - cos(t * HALF_PI));
            }
            restingLift *= uStackLift;

            float cosFold = uFold.x;
            float sinFold = uFold.y;
            float localU =  flatSheetX * cosFold + flatSheetY * sinFold;
            float localV = -flatSheetX * sinFold + flatSheetY * cosFold;

            float curlStart  = uCurl.x;
            float curlLength = uCurl.y;

            float beyondCurl = max(0.0, localU - curlStart);
            float curlNorm   = beyondCurl / curlLength;

            float cylinderAngle  = curlNorm * uBendAngle;
            float sinc    = abs(cylinderAngle) < 1e-4 ? 1.0 : sin(cylinderAngle) / cylinderAngle;
            float versine = abs(cylinderAngle) < 1e-4 ? 0.0 : (1.0 - cos(cylinderAngle)) / cylinderAngle;
            float curvedLocal    = beyondCurl * sinc;
            float curvedZ        = -uDirection * beyondCurl * versine;
            float curledU        = localU - beyondCurl + curvedLocal;

            float px = curledU * cosFold - localV * sinFold;
            float py = curledU * sinFold + localV * cosFold;
            float pz = curvedZ;

            float cosRot = uFlipRotation.x;
            float sinRot = uFlipRotation.y;

            float x = px * cosRot - pz * sinRot;
            float y = py;
            float z = px * sinRot + pz * cosRot;

            z += restingLift;
            vec3 p = vec3(x, y, z);

            p.z += uWrinkleSide * wrinkle;

            return p;
        }

        vec3 _transformedSheetPosition;
    `,h=`
        float epsilon = NORMAL_EPSILON;
        vec2 du = vec2(epsilon, epsilon / SHEET_ASPECT);

        vec3 sheetP  = _computeSheetPosition(uv,                       aNoise.x);
        vec3 sheetPx = _computeSheetPosition(uv + vec2(du.x, 0.0),      aNoise.y);
        vec3 sheetPy = _computeSheetPosition(uv + vec2(0.0, du.y),      aNoise.z);

        vec3 surfaceNormal = normalize(cross(sheetPx - sheetP, sheetPy - sheetP));

        _transformedSheetPosition = sheetP;
    `,S=`
        _transformedSheetPosition = _computeSheetPosition(uv, aNoise.x);
    `,g=new Wt({map:r,side:_t,metalness:.17,roughness:.5});g.onBeforeCompile=n=>{Object.assign(n.uniforms,s),n.vertexShader=i+n.vertexShader,n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>",`
            #include <beginnormal_vertex>
            {
                ${h}
                objectNormal = surfaceNormal;
            }
            `),n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = _transformedSheetPosition;
            vGrainUv = uv;`),n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>",`
            vec3 normal = normalize(vNormal);
            float faceDirection = normal.z >= 0.0 ? 1.0 : -1.0;
            normal *= faceDirection;
            vec3 nonPerturbedNormal = normal;
            `),n.fragmentShader=ye+`uniform sampler2D uBackMap;
uniform sampler2D uPatternTex;
varying vec2 vGrainUv;
`+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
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
            `),n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`
            #include <roughnessmap_fragment>
            roughnessFactor *= mix(1., 0., inkAmount * INK_GLOSS);
            float pattern = texture2D(uPatternTex, vGrainUv * PATTERN_SIZE * vec2(1.0, SHEET_ASPECT)).r;
            pattern = 2. * pow(pattern, 7.);
            roughnessFactor = clamp(mix(roughnessFactor, 1.0, clamp(pattern * PATTERN_ROUGHNESS, 0.0, 1.0)), 0.0, 1.0);
            `),n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
            #include <opaque_fragment>
            gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.), pattern * TEXTURE_COLOR);
            `)},E.onSheetMaterial?.(g,o,v.capabilities.isWebGL2);let u=new Jt({depthPacking:$t,side:_t});u.onBeforeCompile=n=>{Object.assign(n.uniforms,s),n.vertexShader=i+n.vertexShader,n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`
            ${S}
            vec3 transformed = _transformedSheetPosition - vec3(SHADOW_OFFSET_X, 0., 0.);
            `)};let f=new St(Te,g);return f.customDepthMaterial=u,f.castShadow=!0,f.receiveShadow=!0,{mesh:f,sheetUniforms:s,frontTex:r,flipProgress:+(o<p),direction:1,directionSmooth:1,curve:{curlArc:0,curlAngleDeg:0},curveTarget:{curlArc:0,curlAngleDeg:0},wobble:{arc:.5,angle:.5,tilt:0},stackLiftBase:Le(o,0),stackLiftSpan:Le(o,1)-Le(o,0)}})(ue,ue,e);x.push(t),we.add(t.mesh)}function ze(){let e=er(p,K.length);return H.window(e),W?.setWindow(e),e}M=()=>{te&&J&&Ie&&!document.hidden&&!v.getContext().isContextLost()?(ce=0,m=!0,w(),w()):(Y(),ne(),d=null,B=null,ee=!1,Re())},document.addEventListener("visibilitychange",M,{signal:_.signal}),window.addEventListener("scroll",()=>{ee&&(m=!0,w())},{passive:!0,signal:_.signal}),window.addEventListener("blur",()=>{Y(),ne(),d=null,B=null,ee=!1,m=!0,w()},{signal:_.signal}),(Ye=new IntersectionObserver(e=>{te=e[e.length-1].isIntersecting,M()},{rootMargin:"50% 0px"})).observe(T),T.dataset.magazineState="preparing",H.mark("scene-initialized");let ut=ze();W=jt({count:K.length,window:ut,load:(e,t)=>Promise.resolve(K[e]),attach:function(e,t){if(R)return;let r=new qt(t);r.colorSpace=wt,r.anisotropy=je,E.onPageTexture?.(r,e),r.needsUpdate=!0;try{v.initTexture(r)}catch(o){throw r.dispose(),o}Ee[e]?.dispose(),Ee[e]=r;let a=x[e>>1];e%2==0?(a.mesh.material.map=r,a.mesh.material.needsUpdate=!0):a.sheetUniforms.uBackMap.value=r,m=!0,w()},onEvent:H.mark,onProgress:e=>{D=e.visible,H.progress(e),m=!0,w()},onError:(e,t)=>{E.onPageError?.(`Page ${e+1}: ${String(t)}`),console.warn(`sheet side ${e+1} failed to load`,t)}});let dt=new Promise(e=>{if(R)return e();new Kt().load("/zhibi/book-paper-grain.webp",t=>{if(R)return t.dispose(),e();for(let r of($=t,t.wrapS=t.wrapT=Vt,t.anisotropy=je,x))r.sheetUniforms.uPatternTex.value=t;v.initTexture(t),m=!0,w(),e()},void 0,t=>{console.warn("magazine pattern failed to load",t),e()})}).then(()=>{oe=!0,H.mark("grain-settled"),m=!0,w()});return Promise.all([dt,W.ensure(ut.visible)]).then(()=>{R||(J=!0,ct())}).catch(e=>{R||(T.dataset.magazineState="error",E.onLoadError?.(e))}),Promise.all([dt,W.done]).then(()=>{R||E.onReady?.(()=>{R||(m=!0,w(),_e(performance.now()))})}),bt();function bt(){const e=()=>{for(let a of(R=!0,W.dispose(),Y(),ne(),_.abort(),st.disconnect(),Ye?.disconnect(),Re(),x))a.mesh.geometry.dispose(),a.mesh.material.dispose(),a.mesh.customDepthMaterial.dispose();for(let a of Ee)a?.dispose();$?.dispose(),Fe.dispose(),ue.dispose(),Je.dispose(),$e.dispose(),v.dispose(),F.remove(),I.remove()};function t(a){Y(),ne(),d=null,B=null,A.length=0,p=q.clamp(Math.round(a),re,ae);for(let o=0;o<x.length;o++){const s=x[o];s.flipProgress=+(o<p),s.direction=1,s.directionSmooth=1,s.curve.curlArc=s.curveTarget.curlArc=0,s.curve.curlAngleDeg=s.curveTarget.curlAngleDeg=0}he=-1,j=-1,ee=!1,ze(),E.onSheetChange?.(p),m=!0,w()}function r(a){const o=q.clamp(Math.round(a),re,ae);if(o===p)return;Y(),ne(),d=null,B=null;const s=p,i=o>p,h=Math.abs(o-p),S=I.getBoundingClientRect();let g=0;for(let u=0;u<h;u++){const f=i?s+u:s-u-1,n=x[f];Ne(f,i),me(n,ge(S.left+S.width*(i?.83:.17),S.top+S.height*.7,f),!0),n.direction=i?1:-1;const c=h===1?xe.flipTime:pe(N.firstFlipTime,N.fastestFlipTime,u);De(f,i,+i,c);const l=A.find(G=>G.sheetIndex===f);l&&(l.startTime+=g),g+=1e3*c*pe(N.firstGapShare,N.fastestGapShare,u)}m=!0,w()}return{canvas:I,hitArea:F,setSheet:t,goToSheet:r,setActive(a){Ie=!!a,M()},resize(){ke()},render(){!R&&J&&(m=!0,_e(performance.now()))},get physicalSheet(){return p},getDiagnostics(){return{threeRevision:Qt,sheetCount:V,physicalSheet:p,firstSheet:re,lastSheet:ae,activeTurns:A.length,dragging:!!d,hoveredSheet:j,renderCount:We,vertexCount:Te.attributes.position.count,noiseCount:Te.attributes.aNoise.count,camera:{fov:Z.fov,z:Z.position.z,near:Z.near,far:Z.far},lighting:{hemisphere:1.5,directional:2,directionalPosition:[-3.5,1.3,4.1]},material:{metalness:.17,roughness:.5},sheets:x.map(a=>({progress:a.flipProgress,direction:a.directionSmooth,stackLift:a.sheetUniforms.uStackLift.value,curlArc:a.curve.curlArc,curlAngleDeg:a.curve.curlAngleDeg,castShadow:a.mesh.castShadow}))}},dispose:e}}},ir=14,Se=7,lr=Se*2-1,Ze=nr.length-2,Ge=T=>Math.max(0,Math.min(Ze,(T-Se)*2)),He=T=>Se+Math.floor(Math.max(0,Math.min(Ze,T))/2);async function ur(T,{onPageChange:K,...E}={}){const H=await ar(rr),_=document.createElement("canvas");_.width=_.height=1,_.getContext("2d").fillStyle="#fcfcf9",_.getContext("2d").fillRect(0,0,1,1);const W=Array.from({length:ir*2},()=>_);H.textures.forEach((M,$)=>{W[lr+$]=M.image});let D,oe,R;const J=new Promise((M,$)=>{oe=M,R=$});try{D=or(T,W,{...E,initialSheet:Se,firstSheet:Se,lastSheet:He(Ze),onSheetChange(M){const $=Ge(M);K?.({current:$,wanted:$})},onOpeningReady:oe,onLoadError:R}),await J}catch(M){throw D?.dispose(),H.dispose(),M}let te=!1;return{canvas:D.canvas,setPage(M){D.setSheet(He(M))},goTo(M){D.goToSheet(He(M))},setActive(M){D.setActive(M)},resize(){D.resize()},render(){D.render()},get current(){return Ge(D.physicalSheet)},get wanted(){return Ge(D.physicalSheet)},getDiagnostics(){return D.getDiagnostics()},dispose(){te||(te=!0,D.dispose(),H.dispose(),_.width=_.height=1)}}}export{ur as createBookRenderer};
