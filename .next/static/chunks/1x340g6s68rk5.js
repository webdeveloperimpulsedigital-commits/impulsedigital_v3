(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,32590,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(46835),e=a.i(29870),f=a.i(94008);a.s(["default",0,({categoryFilter:a,data:g,hero:h})=>{let i=(0,c.useRef)(null),j=a?(g||[]).filter(b=>b.category===a):g||[];return(0,c.useLayoutEffect)(()=>{window.scrollTo({top:0,left:0,behavior:"instant"}),document.documentElement.scrollTop=0,document.body.scrollTop=0,window.globalLenis&&window.globalLenis.scrollTo("top",{immediate:!0,force:!0})},[a]),(0,c.useEffect)(()=>{document.body.classList.add("services-index-page");let a=(0,e.f)({primary:document.querySelector(".aww3-hero-title"),supporting:document.querySelector(".aww3-hero-desc")});return()=>{a(),document.body.classList.remove("services-index-page")}},[]),(0,f.f)((a,b)=>{if(!i.current)return;let c=document.querySelector(".aww3-main-content");c&&(a.to(document.body,{backgroundColor:"#000000",scrollTrigger:{trigger:c,start:"top bottom",end:"top top",scrub:!0}}),window.particlesMaterial&&a.fromTo(window.particlesMaterial,{opacity:.6},{opacity:0,scrollTrigger:{trigger:c,start:"top 80%",end:"top 20%",scrub:!0}})),i.current.querySelectorAll(".aww3-category-section").forEach(b=>{let c=b.querySelector(".aww3-section-header"),d=b.querySelectorAll(".aww3-stripe-item"),e=a.timeline({scrollTrigger:{trigger:b,start:"top 85%"}});c&&e.fromTo(c,{y:40,opacity:0},{y:0,opacity:1,duration:.8,ease:"power3.out"},0),d.length&&e.fromTo(d,{y:60,opacity:0},{y:0,opacity:1,duration:.8,stagger:.05,ease:"back.out(1.2)"},.2)}),i.current.querySelectorAll(".text-fill").forEach(b=>{a.to(b,{backgroundPositionX:"0%",ease:"none",scrollTrigger:{trigger:b,scrub:1,start:"top 85%",end:"top 20%"}})});let d=setTimeout(()=>{b.refresh()},150);return()=>{clearTimeout(d),a.to(document.body,{backgroundColor:"#020018",duration:0}),window.particlesMaterial&&a.to(window.particlesMaterial,{opacity:.6,duration:0}),b.getAll().forEach(a=>{a.trigger&&a.trigger.closest&&a.trigger.closest(".aww3-wrapper")&&a.kill()})}},[]),(0,b.jsxs)("main",{id:"main-content",className:"aww3-wrapper",ref:i,children:[(0,b.jsxs)("section",{className:"aww3-hero",children:[(0,b.jsx)("div",{className:"aww3-container",children:(0,b.jsxs)("div",{className:"aww3-hero-content",children:[(0,b.jsx)("h1",{className:"aww3-hero-title hero-copy-reveal",children:a?(0,b.jsxs)(b.Fragment,{children:[a.split(" ")[0]," ",(0,b.jsx)("br",{className:"aww3-mobile-break"}),(0,b.jsx)("span",{style:{color:"#aa3bff"},children:a.substring(a.indexOf(" ")+1)})]}):(0,b.jsxs)(b.Fragment,{children:[h?.titleBefore||"Beyond"," ",(0,b.jsx)("br",{className:"aww3-mobile-break"}),(0,b.jsx)("span",{style:{color:"#aa3bff"},children:h?.titleAccent||"Execution."})]})}),(0,b.jsx)("p",{className:"aww3-hero-desc hero-copy-reveal",children:a?j[0]?.description:h?.description||"We architect intelligent growth systems. Explore our comprehensive suite of AI-native marketing, search dominance, and elite brand infrastructure."})]})}),(0,b.jsxs)("div",{className:"aww3-scroll-indicator",children:[(0,b.jsx)("span",{children:"Scroll to explore"}),(0,b.jsx)("div",{className:"aww3-scroll-line"})]})]}),(0,b.jsx)("div",{className:"aww3-main-content",children:j.map((a,c)=>(0,b.jsx)("section",{className:"aww3-category-section",children:(0,b.jsxs)("div",{className:"aww3-container",children:[(0,b.jsxs)("div",{className:"aww3-section-header",children:[(0,b.jsxs)("div",{className:"aww3-header-left",children:[(0,b.jsxs)("div",{className:"aww3-cat-num",children:["0",c+1]}),(0,b.jsx)("h2",{className:"aww3-cat-title text-fill","data-text":a.category,children:a.category})]}),(0,b.jsx)("div",{className:"aww3-header-right",children:(0,b.jsx)("p",{className:"aww3-cat-desc",children:a.description})})]}),(0,b.jsx)("div",{className:"aww3-bento-grid",children:a.items.map((a,c)=>(0,b.jsxs)(d.default,{href:a.path,className:`aww3-bento-item ${2===a.span?"bento-span-2":""}`,"data-cursor":"VIEW",onMouseMove:a=>{let b=a.currentTarget.getBoundingClientRect(),c=a.clientX-b.left,d=a.clientY-b.top;a.currentTarget.style.setProperty("--mouse-x",`${c}px`),a.currentTarget.style.setProperty("--mouse-y",`${d}px`);let e=b.width/2,f=b.height/2;a.currentTarget.style.setProperty("--rotate-x",`${-((d-f)/f*8)}deg`),a.currentTarget.style.setProperty("--rotate-y",`${(c-e)/e*8}deg`)},onMouseLeave:a=>{a.currentTarget.style.setProperty("--rotate-x","0deg"),a.currentTarget.style.setProperty("--rotate-y","0deg")},children:[(0,b.jsxs)("div",{className:"aww3-bento-bg",children:[(0,b.jsx)("svg",{className:"aww3-bento-logo",viewBox:"801 344 274 272",xmlns:"http://www.w3.org/2000/svg",children:(0,b.jsx)("path",{className:"aww3-bento-path",d:"M1014.2,569.56c1.74-38.31.87-92.29-14.17-126.43-4.45-10.09-11.39-18.02-21.2-22.92-19.98-9.99-55.06-15.74-77.2-15.78l-54.99-.1c-11.88-.02-22.87-4.01-24.19-14.77-1.4-11.46,9.4-19.23,20.5-20.7,37.6-5.01,74.9-7.39,112.77-5.34,18.7,1.01,36.2,3.78,53.65,9.6,17.16,5.73,29.66,17.62,35.66,34.79s8.71,34.06,9.87,52.44c2.45,39.04-.02,77.43-5.33,116.08-1.52,11.09-10.07,21.87-21.85,19.47-10.45-2.12-14.04-14.54-13.51-26.33Z",fill:"none",stroke:"#aa3bff",strokeWidth:"6",strokeLinecap:"round",strokeLinejoin:"round"})}),(0,b.jsx)("div",{className:"aww3-bento-overlay"})]}),(0,b.jsxs)("div",{className:"aww3-bento-content",children:[(0,b.jsxs)("div",{className:"aww3-bento-top",children:[(0,b.jsx)("div",{className:"aww3-bento-index",children:(c+1).toString().padStart(2,"0")}),(0,b.jsx)("div",{className:"aww3-bento-icon",children:(0,b.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[(0,b.jsx)("path",{d:"M5 19L19 5",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),(0,b.jsx)("path",{d:"M7 5H19V17",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})]})})]}),(0,b.jsxs)("div",{className:"aww3-bento-bottom",children:[(0,b.jsx)("h3",{className:"aww3-bento-title",children:a.title}),(0,b.jsx)("p",{className:"aww3-bento-desc",children:a.desc})]})]})]},`bento-${c}`))})]})},c))}),(0,b.jsx)("style",{children:`
        /* Global & Reset */
        .aww3-wrapper {
          color: #fff;
          position: relative;
          z-index: 2;
          overflow: clip;
          padding-bottom: 12rem;
        }

        .aww3-container {
          max-width: 1500px;
          margin: 0 auto;
          padding: 0 4vw;
          width: 100%;
        }

        /* Immersive Hero */
        .aww3-hero {
          height: 100vh;
          min-height: 800px;
          display: flex;
          align-items: center;
          position: relative;
        }



        .aww3-hero-content {
          max-width: 1000px;
          margin: 0 auto;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .aww3-hero-title {
          font-family: var(--font-heading, sans-serif);
          font-size: clamp(3.5rem, 8vw, 8rem);
          font-weight: 800;
          letter-spacing: -0.05em;
          line-height: 0.95;
          margin-bottom: 2rem;
          text-transform: uppercase;
          color: #fff;
        }

        .aww3-mobile-break {
          display: none;
        }

        .aww3-hero-title .char {
          display: inline-block;
        }

        .aww3-hero-desc {
          font-size: clamp(1.2rem, 2vw, 1.8rem);
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.6);
          max-width: 800px;
          font-weight: 300;
          letter-spacing: -0.01em;
        }

        .aww3-scroll-indicator {
          position: absolute;
          bottom: 4rem;
          left: 4vw;
          display: flex;
          align-items: center;
          gap: 1.5rem;
          font-family: var(--font-mono, monospace);
          font-size: 0.8rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.4);
        }

        .aww3-scroll-line {
          width: 60px;
          height: 1px;
          background: rgba(255,255,255,0.2);
          position: relative;
          overflow: hidden;
        }

        .aww3-scroll-line::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          width: 100%;
          background: #aa3bff;
          transform: translateX(-100%);
          animation: aww3-scroll-draw 2s infinite cubic-bezier(0.65, 0, 0.35, 1);
        }

        @keyframes aww3-scroll-draw {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(0); }
          100% { transform: translateX(100%); }
        }

        /* Category Header */
        .aww3-category-section {
          padding: 8rem 0;
          position: relative;
          border-top: 1px solid rgba(255,255,255,0.05);
        }

        .aww3-section-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 4rem;
          margin-bottom: 5rem;
        }

        .aww3-header-left {
          flex: 1;
        }

        .aww3-cat-num {
          font-family: var(--font-mono, monospace);
          font-size: clamp(2rem, 4vw, 4rem);
          line-height: 1;
          color: transparent;
          -webkit-text-stroke: 1px rgba(255,255,255,0.15);
          margin-bottom: 1rem;
          font-weight: 300;
        }

        .aww3-cat-title {
          font-family: var(--font-heading, sans-serif);
          font-size: clamp(2.5rem, 4vw, 4.5rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.1;
        }

        .aww3-cat-title.text-fill {
          background: linear-gradient(to right, #ffffff 50%, rgba(255, 255, 255, 0.1) 50%);
          background-size: 200% 100%;
          background-position: 100% 0;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
        }

        .aww3-header-right {
          flex: 0 0 450px;
        }

        .aww3-cat-desc {
          font-size: clamp(1.1rem, 1.2vw, 1.3rem);
          line-height: 1.6;
          color: rgba(255,255,255,0.5);
        }

        /* Premium Visual Bento Grid */
        .aww3-bento-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .aww3-bento-item {
          position: relative;
          display: flex;
          flex-direction: column;
          text-decoration: none;
          color: #fff;
          border-radius: 1.5rem;
          min-height: 420px;
          border: 1px solid rgba(255,255,255,0.04);
          background: rgba(3, 1, 20, 0.4);
          transform: perspective(1200px) rotateX(var(--rotate-x, 0deg)) rotateY(var(--rotate-y, 0deg)) translateZ(0);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s;
          will-change: transform;
        }

        .aww3-bento-item::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 1px;
          background: radial-gradient(
            600px circle at var(--mouse-x, 0) var(--mouse-y, 0),
            rgba(170, 59, 255, 0.6),
            transparent 40%
          );
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
          z-index: 10;
          opacity: 0;
          transition: opacity 0.4s;
        }

        .aww3-bento-item::after {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: radial-gradient(
            600px circle at var(--mouse-x, 0) var(--mouse-y, 0),
            rgba(170, 59, 255, 0.15),
            transparent 40%
          );
          z-index: -1;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.4s;
        }

        .aww3-bento-item:hover {
          border-color: rgba(255,255,255,0.0);
        }

        .aww3-bento-item:hover::before,
        .aww3-bento-item:hover::after {
          opacity: 1;
        }

        .aww3-bento-item.bento-span-2 {
          grid-column: span 2;
        }

        .aww3-bento-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
          border-radius: inherit;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
        }

        .aww3-bento-logo {
          width: 140%;
          height: 140%;
          opacity: 0.03;
          transform: translate(calc(var(--mouse-x, 0px) * 0.02 - 10px), calc(var(--mouse-y, 0px) * 0.02 - 10px)) scale(0.85) rotate(-10deg);
          transition: transform 0.1s ease-out, opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .aww3-bento-path {
          stroke-dasharray: 2000;
          stroke-dashoffset: 2000;
          transition: stroke-dashoffset 1.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .aww3-bento-overlay {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: linear-gradient(to top, rgba(3, 1, 20, 0.95) 0%, rgba(3, 1, 20, 0.3) 100%);
          transition: background 0.6s ease;
          pointer-events: none;
        }

        .aww3-bento-item:hover .aww3-bento-logo {
          opacity: 0.18;
          transform: translate(calc(var(--mouse-x, 0px) * 0.04 - 20px), calc(var(--mouse-y, 0px) * 0.04 - 20px)) scale(1) rotate(0deg);
        }

        .aww3-bento-item:hover .aww3-bento-path {
          stroke-dashoffset: 0;
        }

        .aww3-bento-item:hover .aww3-bento-overlay {
          background: linear-gradient(to top, rgba(170, 59, 255, 0.15) 0%, rgba(3, 1, 20, 0.1) 100%);
        }

        .aww3-bento-content {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 2.5rem;
          height: 100%;
          box-sizing: border-box;
        }

        .aww3-bento-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .aww3-bento-index {
          font-family: var(--font-mono, monospace);
          font-size: 1.2rem;
          color: rgba(255,255,255,0.7);
        }

        .aww3-bento-icon {
          width: 54px;
          height: 54px;
          border-radius: 50%;
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .aww3-bento-icon svg {
          width: 22px;
          height: 22px;
          color: #fff;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .aww3-bento-item:hover .aww3-bento-icon {
          background: #fff;
          transform: scale(1.1);
        }

        .aww3-bento-item:hover .aww3-bento-icon svg {
          color: #000;
          transform: rotate(45deg);
        }

        .aww3-bento-title {
          font-family: var(--font-heading, sans-serif);
          font-size: clamp(2rem, 3vw, 3rem);
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: 1.1;
          margin-bottom: 1rem;
          text-shadow: 0 2px 10px rgba(0,0,0,0.5);
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .aww3-bento-item:hover .aww3-bento-title {
          transform: translateX(10px);
        }

        .aww3-bento-desc {
          font-size: 1.2rem;
          line-height: 1.5;
          color: rgba(255,255,255,0.85);
          margin: 0;
          max-width: 90%;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .aww3-section-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 2rem;
          }
          .aww3-header-right {
            flex: none;
            width: 100%;
          }
        }

        @media (max-width: 768px) {
          .aww3-hero {
            padding-top: 8rem;
            height: auto;
            min-height: 70vh;
          }
          .aww3-hero-title {
            font-size: clamp(2.8rem, 12vw, 4.5rem);
            margin-bottom: 1.5rem;
            line-height: 1.1;
          }
          .aww3-mobile-break {
            display: block;
          }
          .aww3-hero-desc {
            font-size: 1.1rem;
          }
          .aww3-scroll-indicator {
            display: none;
          }
          .aww3-category-section {
            padding: 3rem 0;
          }
          .aww3-section-header {
            margin-bottom: 2.5rem;
            padding-bottom: 1.5rem;
            gap: 1rem;
          }
          .aww3-bento-grid {
            grid-template-columns: 1fr;
          }
          .aww3-bento-item.bento-span-2 {
            grid-column: span 1;
          }
          .aww3-bento-item {
            min-height: 380px;
          }
          .aww3-bento-content {
            padding: 1.8rem;
          }
          .aww3-bento-title {
            font-size: 2.4rem;
          }
        }
      `})]})}])},94008,a=>{var b=a.i(71645);a.s(["f",0,function(a,c=[],d=!1){(0,b.useEffect)(()=>{let b,c=!1,e=()=>{let e=window.gsap,f=window.ScrollTrigger,g=window.SplitType;e&&f&&(!d||g)&&!c&&(c=!0,b=a(e,f,g))};return e(),window.addEventListener("impulse:animations-ready",e),()=>{window.removeEventListener("impulse:animations-ready",e),b&&b()}},c)}])},29870,a=>{let b=a=>(Array.isArray(a)?a:[a]).filter(a=>a instanceof HTMLElement);a.s(["f",0,({primary:a,supporting:c,actions:d})=>{let e=[{elements:b(a),delay:0},{elements:b(c),delay:120},{elements:b(d),delay:220}],f=e.flatMap(({elements:a})=>a),g=0,h=!1;return(async()=>{window.innerWidth<=768||h||(g=window.requestAnimationFrame(()=>{e.forEach(({elements:a,delay:b})=>{a.forEach((a,c)=>{a.style.setProperty("--hero-copy-delay",`${b+70*c}ms`),a.classList.add("hero-copy-reveal-active")})})}))})(),()=>{h=!0,g&&window.cancelAnimationFrame(g),f.forEach(a=>{a.classList.remove("hero-copy-reveal-active"),a.style.removeProperty("--hero-copy-delay")})}}])}]);})()