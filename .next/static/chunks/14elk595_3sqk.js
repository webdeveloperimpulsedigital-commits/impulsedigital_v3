(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,46035,a=>{var b=a.i(43476);a.s(["f",0,()=>(0,b.jsxs)("div",{className:"svc-handoff","aria-hidden":"true",children:[(0,b.jsx)("div",{className:"svc-handoff-line"}),(0,b.jsx)("div",{className:"svc-handoff-mark",children:(0,b.jsx)("svg",{viewBox:"801 344 274 272",children:(0,b.jsx)("use",{href:"#impulse-mark"})})})]})])},88495,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(18566),e=a.i(46835),f=a.i(7170),g=a.i(52482),h=a.i(62059),i=a.i(46035),j=a.i(51800),k=a.i(30133),l=a.i(63971),m=a.i(40871);function n(a,b=8e3){let c,d=window;if(d.gsap&&d.ScrollTrigger)return a(d.gsap,d.ScrollTrigger)||(()=>{});let e=!1,f=setInterval(()=>{e?clearInterval(f):d.gsap&&d.ScrollTrigger&&(clearInterval(f),c=a(d.gsap,d.ScrollTrigger))},80),g=setTimeout(()=>clearInterval(f),b);return()=>{e=!0,clearInterval(f),clearTimeout(g),c&&c()}}let o=({data:a})=>((0,c.useEffect)(()=>n((a,b)=>{let c=[],d=document.querySelectorAll(".svc-problem-gaps li");return d.length&&(a.set(d,{opacity:0,x:-16}),c.push(b.create({trigger:".svc-problem-gaps",start:"top 65%",once:!0,onEnter:()=>{d.forEach((b,c)=>{a.to(b,{opacity:.85,x:0,duration:.5,delay:.18*c,ease:"power2.out",onStart:()=>{setTimeout(()=>b.classList.add("struck"),200)}})})}}))),()=>c.forEach(a=>a.kill())}),[]),(0,b.jsx)("section",{className:"svc-problem",id:"warp-start",children:(0,b.jsx)("div",{className:"container",children:(0,b.jsxs)("div",{className:"svc-problem-grid",children:[(0,b.jsx)("div",{children:(0,b.jsx)("h2",{className:"svc-h2 split-text",style:{marginBottom:0},dangerouslySetInnerHTML:{__html:a.title}})}),(0,b.jsxs)("div",{className:"svc-problem-body",children:[Array.isArray(a.intro)?a.intro.map((a,c)=>(0,b.jsx)("p",{children:a},c)):(0,b.jsx)("p",{children:a.intro}),a.pivot&&(0,b.jsx)("p",{className:"pivot",children:a.pivot}),a.gaps&&a.gaps.length>0&&(0,b.jsx)("ul",{className:"svc-problem-gaps",children:a.gaps.map((c,d)=>(0,b.jsxs)("li",{children:["none"!==a.gapIconSvg&&(0,b.jsx)("span",{className:"gap-mark",children:a.gapIconSvg?(0,b.jsx)("svg",{viewBox:a.gapIconViewBox||"0 0 24 24",dangerouslySetInnerHTML:{__html:a.gapIconSvg}}):(0,b.jsx)("svg",{viewBox:"801 344 274 272",children:(0,b.jsx)("use",{href:"#impulse-mark"})})}),(0,b.jsx)("span",{className:"gap-text",children:c})]},d))}),a.outro&&a.outro.map((a,c)=>"string"==typeof a?(0,b.jsx)("p",{dangerouslySetInnerHTML:{__html:a}},c):(0,b.jsx)("p",{className:a.className,dangerouslySetInnerHTML:{__html:a.text}},c))]})]})})})),p=({data:a})=>(0,b.jsx)("section",{className:"svc-section glass-panel",children:(0,b.jsxs)("div",{className:"container",children:[(0,b.jsx)("h2",{className:"svc-h2 split-text",style:{marginBottom:"2.5rem"},dangerouslySetInnerHTML:{__html:a.title}}),(0,b.jsx)("p",{className:"split-text",style:{fontSize:"clamp(1rem, 1.3vw, 1.3rem)",maxWidth:"860px",marginBottom:"3rem",opacity:.8},dangerouslySetInnerHTML:{__html:a.intro}}),(0,b.jsx)("div",{style:{display:"flex",flexDirection:"column",gap:"1.2rem",marginBottom:"3rem"},children:a.lines.map((a,c)=>(0,b.jsx)("p",{className:"split-text",style:{fontSize:"clamp(1.6rem, 2.4vw, 2.8rem)",fontFamily:"var(--font-heading)",fontWeight:600,lineHeight:1.2},children:a},c))}),(0,b.jsx)("p",{className:"split-text",style:{fontSize:"clamp(1rem, 1.3vw, 1.3rem)",color:"var(--impulse-violet)",fontStyle:"italic"},children:a.outro})]})}),q=({data:a})=>((0,c.useEffect)(()=>{let a=document.querySelector(".plain-english-section"),b=[],c=null;a&&(!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&"IntersectionObserver"in window?(c=new IntersectionObserver(d=>{d.some(a=>a.isIntersecting)&&(a.classList.add("is-copy-visible"),b.push(window.setTimeout(()=>a.classList.add("is-struck"),725)),b.push(window.setTimeout(()=>a.classList.add("is-highlighted"),2145)),c?.disconnect())},{rootMargin:"0px 0px -18%",threshold:.2})).observe(a):a.classList.add("is-copy-visible","is-struck","is-highlighted"));let d=n((a,b)=>{let c=document.querySelectorAll(".svc-vs-step");c.length&&(a.set(c,{opacity:0,x:-16}),b.create({trigger:".svc-vs-pipeline",start:"top 65%",once:!0,onEnter:()=>{c.forEach((b,c)=>{a.to(b,{opacity:1,x:0,duration:.6,delay:.22*c,ease:"power3.out",onStart:()=>{setTimeout(()=>b.classList.add("lit"),250)}})})}}))});return()=>{c?.disconnect(),b.forEach(a=>window.clearTimeout(a)),d()}},[]),(0,b.jsx)("section",{className:"svc-vs plain-english-section",children:(0,b.jsxs)("div",{className:"container",children:[(0,b.jsx)("h2",{className:"svc-h2 split-text",style:{fontSize:"clamp(2rem, 3.2vw, 3.8rem)"},children:a.title}),(0,b.jsxs)("div",{className:"svc-vs-stack",children:[(0,b.jsxs)("div",{className:"svc-vs-line plain-english-copy line-quiet",children:[(0,b.jsx)("div",{className:"svc-vs-label",children:a.leftLabel}),(0,b.jsx)("div",{className:"svc-vs-statement",style:{whiteSpace:"normal",wordBreak:"break-word"},children:(0,b.jsx)("span",{className:"plain-english-mark plain-english-mark--strike svc-vs-strike",children:a.leftStrike})})]}),(0,b.jsxs)("div",{className:"svc-vs-line plain-english-copy",children:[(0,b.jsx)("div",{className:"svc-vs-label",children:a.rightLabel}),(0,b.jsxs)("div",{className:"svc-vs-statement-loud",style:{whiteSpace:"normal",wordBreak:"break-word"},children:[(0,b.jsx)("span",{dangerouslySetInnerHTML:{__html:a.rightText}}),(0,b.jsx)("span",{className:"plain-english-mark plain-english-mark--highlight svc-vs-highlight",dangerouslySetInnerHTML:{__html:a.rightHighlight}}),"."]})]}),a.steps&&a.steps.length>0&&(0,b.jsx)("div",{className:"svc-vs-pipeline",children:a.steps.map((a,c)=>(0,b.jsxs)("div",{className:"svc-vs-step",children:[(0,b.jsx)("div",{className:"step-marker",children:(0,b.jsx)("span",{className:"step-dot"})}),(0,b.jsxs)("div",{className:"step-content",children:[(0,b.jsx)("span",{className:"step-num",children:a.num}),(0,b.jsx)("span",{className:"step-label",dangerouslySetInnerHTML:{__html:a.text}})]})]},c))}),(0,b.jsx)("p",{className:"svc-vs-closing",dangerouslySetInnerHTML:{__html:a.closing}})]})]})})),r=({data:a})=>((0,c.useEffect)(()=>n((a,b)=>{let c=document.querySelectorAll(".svc-use-card");c.length&&(a.set(c,{opacity:0,y:40}),b.create({trigger:".svc-uses-grid",start:"top 65%",once:!0,onEnter:()=>{a.to(c,{opacity:1,y:0,duration:.8,stagger:.12,ease:"power3.out"})}}))}),[]),(0,b.jsx)("section",{className:"svc-uses glass-panel",id:"use-cases",children:(0,b.jsxs)("div",{className:"container",children:[(0,b.jsx)("h2",{className:"svc-h2 split-text",dangerouslySetInnerHTML:{__html:a.title}}),(0,b.jsx)("div",{className:"svc-uses-grid",children:a.cards.map((a,c)=>(0,b.jsxs)("div",{className:"svc-use-card","data-cursor":a.link?"VIEW":"DEFAULT",children:[(0,b.jsx)("div",{className:"svc-use-corner",children:(0,b.jsx)("svg",{viewBox:"801 344 274 272",children:(0,b.jsx)("use",{href:"#impulse-mark"})})}),(0,b.jsx)("h3",{className:"svc-use-title",children:a.title}),(0,b.jsx)("p",{className:"svc-use-body",children:a.body}),(0,b.jsx)("div",{className:"svc-use-outcome",dangerouslySetInnerHTML:{__html:a.outcome}}),a.link&&(0,b.jsx)("div",{style:{marginTop:"2rem"},children:(0,b.jsxs)(e.default,{href:a.link,className:"btn","data-cursor":"VIEW",children:[(0,b.jsx)("span",{className:"btn-text",children:"Know More"}),(0,b.jsx)("div",{className:"btn-fill"})]})})]},c))})]})})),s=({data:a})=>(0,b.jsx)("section",{className:`svc-section glass-panel ${a.customClass||""}`,children:(0,b.jsxs)("div",{className:"container",children:[(0,b.jsxs)("div",{className:"svc-systems-grid",children:[(0,b.jsxs)("div",{className:"svc-systems-intro",children:[(0,b.jsx)("h2",{className:"svc-h2 split-text",style:{marginBottom:"2.5rem"},dangerouslySetInnerHTML:{__html:a.title}}),a.paragraphs&&a.paragraphs.map((a,c)=>(0,b.jsx)("p",{children:a},c)),a.closer&&(0,b.jsx)("p",{className:"closer",children:a.closer})]}),(0,b.jsxs)("div",{children:[a.pillsHeading&&(0,b.jsx)("p",{style:{fontSize:"0.75rem",color:"var(--impulse-violet)",fontWeight:700,letterSpacing:"4px",textTransform:"uppercase",marginBottom:"1.5rem"},children:a.pillsHeading}),(0,b.jsx)("div",{className:"svc-systems-pills",children:a.pills&&a.pills.map((a,c)=>(0,b.jsx)("div",{className:"svc-system-pill",children:"string"==typeof a?a:(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("strong",{children:a.label}),(0,b.jsx)("span",{children:a.desc})]})},c))})]})]}),a.punchline&&(0,b.jsxs)("h3",{className:"svc-guard-punchline",children:[(0,b.jsx)("span",{className:"svc-guard-punchline-line",children:(0,b.jsx)("span",{className:"inner",children:a.punchline[0]})}),(0,b.jsx)("span",{className:"svc-guard-punchline-line",children:(0,b.jsx)("span",{className:"inner accent",style:{color:"var(--impulse-violet)"},children:a.punchline[1]})})]})]})}),t=({data:a})=>(0,b.jsx)("section",{className:"svc-guardrails",children:(0,b.jsxs)("div",{className:"container",children:[(0,b.jsx)("h2",{className:"svc-h2 split-text",dangerouslySetInnerHTML:{__html:a.title}}),(0,b.jsx)("div",{className:"svc-guard-intro",children:"string"==typeof a.intro?(0,b.jsx)("div",{dangerouslySetInnerHTML:{__html:a.intro}}):(0,b.jsx)("p",{children:a.intro})}),(0,b.jsx)("div",{className:"svc-guard-list",children:a.rows.map((a,c)=>(0,b.jsxs)("div",{className:"svc-guard-row",children:[(0,b.jsx)("span",{className:"mark-glyph",children:(0,b.jsx)("svg",{viewBox:"801 344 274 272",children:(0,b.jsx)("use",{href:"#impulse-mark"})})}),(0,b.jsx)("div",{className:"svc-guard-title",children:a.title}),(0,b.jsx)("div",{className:"svc-guard-desc",children:a.desc})]},c))}),(0,b.jsxs)("h3",{className:"svc-guard-punchline",children:[(0,b.jsx)("span",{className:"svc-guard-punchline-line",style:a.punchlineLine1Style,children:(0,b.jsx)("span",{className:"inner",dangerouslySetInnerHTML:{__html:a.punchlineLine1}})}),(0,b.jsx)("span",{className:"svc-guard-punchline-line",style:a.punchlineLine2Style,children:(0,b.jsx)("span",{className:"inner accent",style:{color:"var(--impulse-violet)"},dangerouslySetInnerHTML:{__html:a.punchlineLine2}})}),a.punchlineLine3&&(0,b.jsx)("span",{className:"svc-guard-punchline-line",style:a.punchlineLine3Style,children:(0,b.jsx)("span",{className:"inner accent",style:{color:"var(--impulse-violet)"},dangerouslySetInnerHTML:{__html:a.punchlineLine3}})})]})]})}),u=({data:a})=>{let d=c.default.useRef(null);return(0,c.useEffect)(()=>n((a,b)=>{let c=a.context(()=>{a.utils.toArray(".scrub-container .text-fill").forEach(b=>{a.to(b,{backgroundPositionX:"0%",ease:"none",scrollTrigger:{trigger:b,scrub:1,start:"top 80%",end:"top 20%"}})}),a.utils.toArray(".scrub-item").forEach(c=>{let d=c.querySelector(".service-mark-svg-path"),e=c.querySelector(".service-num"),f=c.querySelector(".scrub-title"),g=c.querySelector(".scrub-desc");if(e){if(d){let b=d.getTotalLength();a.set(d,{strokeDasharray:b,strokeDashoffset:b})}a.set([e,f],{opacity:0,y:28}),a.set(g,{opacity:0,y:28}),b.create({trigger:c,start:"top 76%",once:!0,onEnter:()=>{let b=a.timeline();b.to(f,{opacity:1,y:0,duration:.55,ease:"power3.out"}).to(g,{opacity:.8,y:0,duration:.5,ease:"power3.out"},"-=0.32").to(e,{opacity:1,y:0,duration:.45,ease:"power3.out"},"-=0.3"),d&&b.to(d,{strokeDashoffset:0,duration:1.15,ease:"power2.inOut"},"+=0.2")}})}}),setTimeout(()=>{b.refresh()},500)},d);return()=>c.revert()}),[]),(0,b.jsx)("section",{className:"services glass-panel",id:"process",ref:d,children:(0,b.jsxs)("div",{className:"container",children:[(0,b.jsx)("h2",{className:"section-heading split-text",children:a.title}),(0,b.jsx)("div",{className:"scrub-container",children:a.steps.map((a,c)=>(0,b.jsxs)("div",{className:"scrub-item",children:[(0,b.jsxs)("div",{className:"scrub-left",children:[(0,b.jsx)("div",{className:"service-mark-draw","aria-hidden":"true",children:(0,b.jsx)("svg",{viewBox:"801 344 274 272",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:(0,b.jsx)("path",{className:"service-mark-svg-path",d:"M1014.2,569.56c1.74-38.31.87-92.29-14.17-126.43-4.45-10.09-11.39-18.02-21.2-22.92-19.98-9.99-55.06-15.74-77.2-15.78l-54.99-.1c-11.88-.02-22.87-4.01-24.19-14.77-1.4-11.46,9.4-19.23,20.5-20.7,37.6-5.01,74.9-7.39,112.77-5.34,18.7,1.01,36.2,3.78,53.65,9.6,17.16,5.73,29.66,17.62,35.66,34.79s8.71,34.06,9.87,52.44c2.45,39.04-.02,77.43-5.33,116.08-1.52,11.09-10.07,21.87-21.85,19.47-10.45-2.12-14.04-14.54-13.51-26.33Z",fill:"none",stroke:"#543D98",strokeWidth:"12",strokeLinecap:"round",strokeLinejoin:"round"})})}),(0,b.jsx)("span",{className:"service-num",children:a.num})]}),(0,b.jsxs)("div",{className:"scrub-right",children:[(0,b.jsx)("h3",{className:"scrub-title text-fill","data-text":a.title,children:a.title}),(0,b.jsx)("p",{className:"scrub-desc",dangerouslySetInnerHTML:{__html:a.desc}})]})]},c))}),a.footer&&(0,b.jsx)("div",{style:{textAlign:"center",maxWidth:"800px",margin:"5rem auto 0",paddingTop:"4rem",borderTop:"1px solid rgba(255,255,255,0.08)"},children:a.footer.split("\n\n").map((a,c)=>(0,b.jsx)("p",{style:0===c?{fontSize:"1.25rem",lineHeight:1.6,color:"var(--soft-grey)",marginBottom:"1rem",opacity:.85}:{fontSize:"1.4rem",lineHeight:1.5,color:"var(--white)",fontFamily:"var(--font-heading)",fontWeight:600},children:a},c))})]})})},v=({data:a})=>((0,c.useEffect)(()=>n((a,b)=>{let c=document.querySelectorAll(".svc-fit-list li");c.length&&(a.set(c,{opacity:0,x:-12}),b.create({trigger:".svc-fit-list",start:"top 65%",once:!0,onEnter:()=>{a.to(c,{opacity:1,x:0,duration:.5,stagger:.1,ease:"power2.out"})}}))}),[]),(0,b.jsx)("section",{className:"svc-fit",children:(0,b.jsx)("div",{className:"container",children:(0,b.jsxs)("div",{className:"svc-fit-grid",children:[(0,b.jsxs)("div",{children:[(0,b.jsx)("h2",{className:"svc-h2 split-text",dangerouslySetInnerHTML:{__html:a.title}}),a.closer&&(0,b.jsx)("p",{className:"svc-fit-closer",children:a.closer})]}),(0,b.jsx)("ul",{className:"svc-fit-list",children:a.list.map((a,c)=>(0,b.jsx)("li",{dangerouslySetInnerHTML:{__html:a}},c))})]})})})),w=({data:a})=>((0,c.useEffect)(()=>n((a,b)=>{let c=document.querySelector(".svc-final-cta-path");if(c){let d=c.getTotalLength();a.set(c,{strokeDasharray:d,strokeDashoffset:d}),b.create({trigger:".svc-final-cta",start:"top 70%",once:!0,onEnter:()=>{a.to(c,{strokeDashoffset:0,duration:3.2,ease:"power2.inOut"})}})}}),[]),(0,b.jsxs)("section",{className:"svc-final-cta glass-panel",children:[(0,b.jsx)("div",{className:"svc-final-cta-mark","aria-hidden":"true",children:(0,b.jsx)("svg",{viewBox:"801 344 274 272",xmlns:"http://www.w3.org/2000/svg",children:(0,b.jsx)("path",{className:"svc-final-cta-path",d:"M1014.2,569.56c1.74-38.31.87-92.29-14.17-126.43-4.45-10.09-11.39-18.02-21.2-22.92-19.98-9.99-55.06-15.74-77.2-15.78l-54.99-.1c-11.88-.02-22.87-4.01-24.19-14.77-1.4-11.46,9.4-19.23,20.5-20.7,37.6-5.01,74.9-7.39,112.77-5.34,18.7,1.01,36.2,3.78,53.65,9.6,17.16,5.73,29.66,17.62,35.66,34.79s8.71,34.06,9.87,52.44c2.45,39.04-.02,77.43-5.33,116.08-1.52,11.09-10.07,21.87-21.85,19.47-10.45-2.12-14.04-14.54-13.51-26.33Z",fill:"none"})})}),(0,b.jsx)("style",{children:`
        @media (max-width: 768px) {
          .svc-final-cta { padding: 3rem 0 3rem !important; }
          .svc-final-cta h2 { font-size: 2.2rem !important; margin-bottom: 1.2rem !important; }
          .svc-final-cta-body { font-size: 0.95rem !important; margin-bottom: 2rem !important; }
          .svc-final-cta-mark { width: 95vw !important; height: 95vw !important; top: 50% !important; transform: translate(-50%, -50%) !important; transform-origin: center !important; }
        }
      `}),(0,b.jsxs)("div",{className:"container",children:[(a.headingFontSize||a.headingLineHeight)&&(0,b.jsx)("style",{children:`.svc-final-cta .svc-final-cta-heading { ${a.headingFontSize?`font-size: ${a.headingFontSize} !important;`:""} ${a.headingLineHeight?`line-height: ${a.headingLineHeight} !important;`:""} }`}),(0,b.jsx)("h2",{className:"split-text svc-final-cta-heading",dangerouslySetInnerHTML:{__html:a.titleParts?`${a.titleParts[0]}<span style="color: var(--impulse-violet);">${a.accent}</span>`:a.title||""}}),(0,b.jsx)("p",{className:"svc-final-cta-body",children:a.body}),(0,b.jsxs)("div",{className:"svc-final-cta-actions",children:[(a.buttons||[]).map((a,c)=>(0,b.jsxs)("a",{href:a.link||a.url||"#",className:`btn ${a.primary?"btn-primary":""}`,"data-cursor":a.cursor||"START",children:[(0,b.jsx)("span",{className:"btn-text",dangerouslySetInnerHTML:{__html:a.text}}),(0,b.jsx)("div",{className:"btn-fill"})]},c)),!a.buttons&&a.btnText&&(0,b.jsxs)("a",{href:a.btnUrl||"#",className:"btn btn-primary","data-cursor":"START",children:[(0,b.jsx)("span",{className:"btn-text",children:a.btnText}),(0,b.jsx)("div",{className:"btn-fill"})]})]}),(0,b.jsx)("p",{className:"svc-final-cta-footnote",children:a.footnote})]})]})),x=({data:a})=>{let[e,h]=c.default.useState(null),i=(0,d.usePathname)(),j="/ae"===i||!!i?.startsWith("/ae/");return(0,b.jsxs)(b.Fragment,{children:[a&&a.items&&a.items.length>0&&(0,b.jsx)(g.f,{data:(0,f.P)(a,j),id:"service-faq-schema"}),(0,b.jsx)("section",{className:"faq glass-panel",id:"faq",children:(0,b.jsxs)("div",{className:"container",children:[(0,b.jsx)("h2",{className:"section-heading split-text",children:a.title}),(0,b.jsx)("div",{className:"accordion",children:a.items.map((a,c)=>{let d=e===c;return(0,b.jsxs)("div",{className:`acc-item ${d?"active":""}`,children:[(0,b.jsxs)("div",{className:"acc-header",style:{cursor:"pointer"},onClick:()=>{h(e===c?null:c),setTimeout(()=>{let{ScrollTrigger:a}=window;a&&a.refresh()},350)},children:[(0,b.jsx)("h3",{children:j?a.q.replace(/\bMumbai\b/g,"Dubai").replace(/\bmumbai\b/g,"dubai"):a.q}),(0,b.jsx)("span",{className:"acc-icon",style:{transform:d?"rotate(45deg)":"none",transition:"transform 0.3s"},children:"+"})]}),(0,b.jsx)("div",{className:"acc-content",style:{maxHeight:d?"1000px":"0px",overflow:"hidden",transition:"max-height 0.4s ease"},children:(0,b.jsx)("p",{dangerouslySetInnerHTML:{__html:j?a.a.replace(/\bMumbai\b/g,"Dubai").replace(/\bmumbai\b/g,"dubai"):a.a}})})]},c)})})]})})]})};function y(a,b="",c=0,d=""){let e="number"==typeof a?a:parseFloat(String(a??"0")),f="number"==typeof c?c:parseInt(String(c??"0"),10);if(Number.isNaN(e))return`${d||""}0${b||""}`;let g=f>0?e.toFixed(f):Math.round(e).toLocaleString("en-US");return`${d||""}${g}${b||""}`}let z=({data:a})=>((0,c.useEffect)(()=>{let a=[],b=n((b,c)=>{let d=document.querySelector(".svc-stats-grid"),e=document.querySelectorAll(".svc-stat");d&&e.length&&(b.set(e,{opacity:0,y:32}),c.create({trigger:d,start:"top 55%",once:!0,onEnter:()=>{b.to(e,{opacity:1,y:0,duration:.8,stagger:.15,ease:"power3.out"})}})),document.querySelectorAll("[data-stat-target]").forEach(c=>{let d=parseFloat(c.getAttribute("data-stat-target")||"0"),e=c.getAttribute("data-stat-prefix")||"",f=c.getAttribute("data-stat-suffix")||"",g=parseInt(c.getAttribute("data-stat-decimals")||"0",10),h=new IntersectionObserver(a=>{a.forEach(a=>{if(!a.isIntersecting)return;let i={v:0};c.textContent=y(0,f,g,e),b.to(i,{v:d,duration:2,ease:"power3.out",onUpdate:()=>{c.textContent=y(i.v,f,g,e)},onComplete:()=>{c.textContent=y(d,f,g,e)}}),h.unobserve(c)})},{threshold:.4});h.observe(c),a.push(h)})});return()=>{b(),a.forEach(a=>a.disconnect())}},[]),(0,b.jsx)("section",{className:"svc-stats",id:"warp-start",children:(0,b.jsxs)("div",{className:"container",children:[(0,b.jsx)("h2",{className:"svc-h2 split-text",dangerouslySetInnerHTML:{__html:a.title}}),(0,b.jsx)("div",{className:"svc-stats-grid",children:a.metrics.map((a,c)=>(0,b.jsxs)("div",{className:"svc-stat",children:[(0,b.jsx)("div",{className:"svc-stat-mark mark-glyph",children:(0,b.jsx)("svg",{viewBox:"801 344 274 272",children:(0,b.jsx)("use",{href:"#impulse-mark"})})}),(0,b.jsx)("div",{className:"svc-stat-number","data-stat-target":a.target,"data-stat-prefix":a.prefix||"","data-stat-suffix":a.suffix,"data-stat-decimals":a.decimals,children:y(a.target,a.suffix,a.decimals,a.prefix)}),(0,b.jsx)("p",{className:"svc-stat-desc",children:a.desc})]},c))}),(0,b.jsx)("p",{className:"svc-stats-footnote",children:a.footnote})]})}));a.s(["A",0,q,"F",0,({data:a})=>((0,c.useEffect)(()=>n((a,b)=>{let c=document.querySelectorAll(".svc-text-list-wrapper .svc-fit-list li");c.length&&(a.set(c,{opacity:0,x:-12}),b.create({trigger:".svc-text-list-wrapper",start:"top 65%",once:!0,onEnter:()=>{a.to(c,{opacity:1,x:0,duration:.5,stagger:.1,ease:"power2.out"})}}))}),[]),(0,b.jsx)("section",{className:"svc-fit svc-text-list-wrapper",children:(0,b.jsx)("div",{className:"container",children:(0,b.jsxs)("div",{className:"svc-fit-grid",children:[(0,b.jsxs)("div",{children:[(0,b.jsx)("h2",{className:"svc-h2 split-text",dangerouslySetInnerHTML:{__html:a.title}}),a.intro&&a.intro.split("\n").map((a,c)=>(0,b.jsx)("p",{style:{color:"var(--impulse-violet)",fontWeight:600,marginTop:0===c?"1rem":"0.5rem",fontSize:"1.1rem"},dangerouslySetInnerHTML:{__html:a}},c))]}),(0,b.jsxs)("div",{children:[(0,b.jsx)("ul",{className:"svc-fit-list",children:a.list.map((a,c)=>(0,b.jsx)("li",{dangerouslySetInnerHTML:{__html:a}},c))}),a.outro&&(0,b.jsx)("div",{className:"svc-fit-closer",style:{marginTop:"3rem"},children:a.outro.split("\n").map((a,c)=>(0,b.jsx)("p",{dangerouslySetInnerHTML:{__html:a}},c))})]})]})})})),"V",0,t,"W",0,x,"X",0,r,"i",0,v,"l",0,w,"r",0,z,"s",0,({data:a})=>((0,m.f)(),(0,c.useEffect)(()=>n((a,b)=>{let c=window.SplitType;c&&setTimeout(()=>{document.querySelectorAll(".split-text:not(.initialized)").forEach(b=>{b.classList.add("initialized");let d=new c(b,{types:"lines, words"});d.lines&&d.lines.forEach(a=>{let b=document.createElement("div");b.classList.add("line-wrapper"),a.parentNode?.insertBefore(b,a),b.appendChild(a)}),d.words&&d.words.length&&a.fromTo(d.words,{yPercent:120,opacity:0},{scrollTrigger:{trigger:b,start:"top 75%",toggleActions:"play none none reverse"},yPercent:0,opacity:1,duration:.8,stagger:.015,ease:"power4.out"})}),b.refresh()},100)}),[a]),(0,b.jsxs)("main",{id:"main-content",children:[(0,b.jsx)(h.f,{headlineHtml:a.hero.headlineHtml,headlineParts:a.hero.headlineParts,headlineAccent:a.hero.headlineAccent,description:a.hero.description,buttons:a.hero.buttons}),(0,b.jsx)(i.f,{}),a.stats&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(z,{data:a.stats}),(0,b.jsx)(i.f,{})]}),a.problem&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(o,{data:a.problem}),(0,b.jsx)(i.f,{})]}),a.largeTextSection&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(p,{data:a.largeTextSection}),(0,b.jsx)(i.f,{})]}),a.vs&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(q,{data:a.vs}),(0,b.jsx)(i.f,{})]}),a.uses&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(r,{data:a.uses}),(0,b.jsx)(i.f,{})]}),a.whenToUse&&!a.whenToUseAfterGuardrails&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(s,{data:a.whenToUse}),(0,b.jsx)(i.f,{})]}),a.guardrails&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(t,{data:a.guardrails}),(0,b.jsx)(i.f,{})]}),a.whenToUse&&a.whenToUseAfterGuardrails&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(s,{data:a.whenToUse}),(0,b.jsx)(i.f,{})]}),a.process&&(0,b.jsx)(b.Fragment,{children:(0,b.jsx)(u,{data:a.process})}),(0,b.jsx)(j.f,{title:a.logosTitle}),(0,b.jsx)(i.f,{}),a.fit&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(v,{data:a.fit}),(0,b.jsx)(i.f,{})]}),a.finalCta&&(0,b.jsx)(w,{data:a.finalCta}),(0,b.jsx)(k.f,{}),a.contactTitle&&(0,b.jsx)(l.f,{title:a.contactTitle}),a.faq&&(0,b.jsx)(x,{data:a.faq})]})),"t",0,u,"x",0,o,"z",0,s])},15634,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(62059),e=a.i(46035),f=a.i(51800),g=a.i(30133),h=a.i(63971),i=a.i(40871),j=a.i(94008),k=a.i(88495);let l=["Reels & Shorts","Training Modules","Employer Branding","YouTube Videos","LinkedIn Ads","Website Banners","Multilingual Updates","Digital Ads","Internal Communication","Product Explainers","Sales Decks"],m=[{"--chip-left-desktop":"50%","--chip-top-desktop":"5%"},{"--chip-left-desktop":"74%","--chip-top-desktop":"12%"},{"--chip-left-desktop":"91%","--chip-top-desktop":"31%"},{"--chip-left-desktop":"94%","--chip-top-desktop":"56%"},{"--chip-left-desktop":"84%","--chip-top-desktop":"79%"},{"--chip-left-desktop":"62%","--chip-top-desktop":"93%"},{"--chip-left-desktop":"37%","--chip-top-desktop":"93%"},{"--chip-left-desktop":"16%","--chip-top-desktop":"79%"},{"--chip-left-desktop":"5%","--chip-top-desktop":"56%"},{"--chip-left-desktop":"9%","--chip-top-desktop":"31%"},{"--chip-left-desktop":"25%","--chip-top-desktop":"12%"}];a.s(["default",0,({data:a})=>((0,i.f)(),(0,c.useEffect)(()=>{let a=document.createElement("style");a.textContent=`
      .svc-problem-gaps .gap-text::after {
        top: 100% !important;
        height: 2px !important;
      }
      .ai-video-orbit .svc-channel-chip {
        --chip-left: var(--chip-left-desktop);
        --chip-top: var(--chip-top-desktop);
      }
      .ai-video-signal-rail-stage {
        display: none;
      }
      @media (max-width: 768px) {
        .ai-video-channels .container {
          width: min(100% - 2rem, 1120px);
        }
        .ai-video-channels .svc-channels-intro {
          margin-bottom: 2.25rem;
        }
        .ai-video-channels-orbit-stage {
          display: none !important;
        }
        body.ai-video-production-page .scroll-to-top {
          display: none !important;
        }
        .ai-video-signal-rail-stage {
          --rail-x: 34px;
          --card-offset: 86px;
          display: block;
          position: relative;
          width: 100%;
          margin: 3rem auto 0;
          padding: 4.5rem 0 0;
          overflow: visible;
        }
        .ai-video-signal-brand {
          position: absolute;
          top: 0;
          left: calc(var(--rail-x) - 31px);
          width: 62px;
          height: 62px;
          border: 1px solid rgba(168, 130, 255, 0.72);
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: rgba(4, 0, 24, 0.86);
          box-shadow: 0 0 0 rgba(138, 92, 246, 0);
          opacity: 0;
          transform: scale(0.92);
          transition: opacity 350ms ease, transform 350ms ease, box-shadow 350ms ease;
          z-index: 4;
        }
        .ai-video-signal-brand svg {
          width: 36px;
          height: 36px;
          display: block;
        }
        .ai-video-signal-brand path {
          fill: none;
          stroke: rgba(245, 239, 255, 0.96);
          stroke-width: 20;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .ai-video-signal-brand.is-visible,
        .ai-video-signal-rail-stage.is-reduced .ai-video-signal-brand {
          opacity: 1;
          transform: scale(1);
          box-shadow: 0 0 22px rgba(138, 92, 246, 0.62);
        }
        .ai-video-signal-brand.is-pulsing {
          transform: scale(1.08);
          box-shadow: 0 0 34px rgba(187, 156, 255, 0.86);
        }
        .ai-video-signal-rail-line {
          position: absolute;
          top: 3.5rem;
          bottom: 0.65rem;
          left: var(--rail-x);
          width: 2px;
          border-radius: 999px;
          background: linear-gradient(180deg, rgba(222, 205, 255, 0.98), rgba(138, 92, 246, 0.88) 48%, rgba(93, 40, 220, 0.18));
          box-shadow: 0 0 16px rgba(138, 92, 246, 0.45);
          transform: scaleY(0);
          transform-origin: top;
          opacity: 0;
          transition: opacity 220ms ease, transform 500ms ease;
          z-index: 1;
        }
        .ai-video-signal-rail-line.is-visible,
        .ai-video-signal-rail-stage.is-reduced .ai-video-signal-rail-line {
          opacity: 1;
          transform: scaleY(1);
        }
        .ai-video-signal-list {
          position: relative;
          display: grid;
          gap: 0.95rem;
          margin: 0;
          padding: 0;
          list-style: none;
          z-index: 2;
        }
        .ai-video-signal-item {
          position: relative;
          margin-left: var(--card-offset);
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 300ms ease, transform 300ms ease;
        }
        .ai-video-signal-item.is-visible,
        .ai-video-signal-rail-stage.is-reduced .ai-video-signal-item {
          opacity: 1;
          transform: translateY(0);
        }
        .ai-video-signal-connector {
          position: absolute;
          top: 50%;
          left: calc(var(--rail-x) - var(--card-offset));
          width: calc(var(--card-offset) - var(--rail-x));
          height: 2px;
          transform: translateY(-50%);
          border-radius: 999px;
          background: rgba(138, 92, 246, 0.34);
          box-shadow: 0 0 0 rgba(138, 92, 246, 0);
          transition: background 180ms ease, box-shadow 180ms ease;
        }
        .ai-video-signal-connector::before {
          content: "";
          position: absolute;
          left: -5px;
          top: 50%;
          width: 10px;
          height: 10px;
          border: 2px solid rgba(229, 217, 255, 0.86);
          border-radius: 50%;
          background: #050014;
          box-shadow: 0 0 14px rgba(138, 92, 246, 0.58);
          transform: translateY(-50%);
        }
        .ai-video-signal-item.is-active .ai-video-signal-connector {
          background: rgba(208, 187, 255, 0.95);
          box-shadow: 0 0 18px rgba(138, 92, 246, 0.82);
        }
        .ai-video-signal-card {
          min-height: 72px;
          width: 100%;
          display: flex;
          align-items: center;
          padding: 1rem 1rem;
          border: 1px solid rgba(138, 92, 246, 0.34);
          border-radius: 8px;
          background: rgba(3, 0, 20, 0.98);
          box-shadow: inset 0 0 26px rgba(28, 11, 71, 0.2);
          color: var(--white);
          font-family: var(--font-body);
          font-size: clamp(0.88rem, 3.8vw, 1rem);
          font-weight: 650;
          letter-spacing: 0;
          line-height: 1.35;
          transition: border-color 180ms ease, box-shadow 180ms ease, background 180ms ease;
        }
        .ai-video-signal-item.is-active .ai-video-signal-card {
          border-color: rgba(201, 178, 255, 0.92);
          box-shadow: 0 0 20px rgba(138, 92, 246, 0.28), inset 0 0 28px rgba(95, 50, 195, 0.22);
          background: rgba(8, 2, 30, 0.98);
        }
        .ai-video-signal-dot {
          position: absolute;
          top: 0;
          left: 0;
          width: 11px;
          height: 11px;
          border-radius: 50%;
          background: #f5efff;
          box-shadow: 0 0 14px rgba(168, 130, 255, 1), 0 0 26px rgba(138, 92, 246, 0.72);
          opacity: 0;
          pointer-events: none;
          transform: translate3d(var(--rail-x), 0, 0);
          z-index: 5;
        }
        .ai-video-signal-rail-stage.is-complete .ai-video-signal-rail-line {
          box-shadow: 0 0 18px rgba(138, 92, 246, 0.5);
        }
      }
      @media (max-width: 768px) and (prefers-reduced-motion: reduce) {
        .ai-video-signal-brand,
        .ai-video-signal-rail-line,
        .ai-video-signal-item,
        .ai-video-signal-card,
        .ai-video-signal-connector {
          transition: none !important;
          animation: none !important;
        }
        .ai-video-signal-dot {
          display: none !important;
        }
      }
      @media (max-width: 380px) {
        .ai-video-signal-rail-stage {
          --rail-x: 27px;
          --card-offset: 72px;
        }
        .ai-video-signal-brand {
          left: calc(var(--rail-x) - 27px);
          width: 54px;
          height: 54px;
        }
        .ai-video-signal-brand svg {
          width: 31px;
          height: 31px;
        }
        .ai-video-signal-card {
          padding: 0.9rem 0.85rem;
        }
      }
    `,document.head.appendChild(a),document.body.classList.add("ai-video-production-page");let b=window.matchMedia("(max-width: 768px)").matches,c=window.matchMedia("(prefers-reduced-motion: reduce)").matches,d=document.getElementById("ai-video-signal-rail"),e=null,f=!1,g=null,h=()=>{},i=null,j=!1,k=0,l=null,m=[],n=null,o=[],p=a=>new Promise(b=>{let c=window.setTimeout(b,a);o.push(c)});return d&&b&&(c?d.classList.add("is-reduced","is-complete"):(h=()=>{g||(g=window.requestAnimationFrame(()=>{g=null;let a=d.getBoundingClientRect(),b=Math.min(.68*window.innerHeight,620);a.top<=b&&a.bottom>0&&(e?.disconnect(),d.classList.contains("is-running")||(g&&(window.cancelAnimationFrame(g),g=null),window.removeEventListener("scroll",h),window.removeEventListener("resize",h),(async()=>{if(!d||d.classList.contains("is-running"))return;let a=d.querySelector(".ai-video-signal-brand"),b=d.querySelector(".ai-video-signal-rail-line"),c=d.querySelector(".ai-video-signal-dot"),e=[...d.querySelectorAll("[data-signal-card]")];if(!a||!b||!c||!e.length||(d.classList.add("is-running"),a.classList.add("is-visible"),await p(180),f)||(b.classList.add("is-visible"),await p(180),f))return;let g=()=>{if(n=null,f)return;let b=m.shift();b&&(b=>{if(b.classList.contains("is-visible"))return;b.classList.add("is-visible","is-active"),l=b,k+=1;let g=window.setTimeout(()=>b.classList.remove("is-active"),260);o.push(g),k>=e.length&&(i?.disconnect(),(async(a,b)=>{j||!l||(j=!0,await p(120),f||(await (async(a,b,c)=>{let e=a.querySelector(".ai-video-signal-card");if(!e)return void await p(520);let g=d.getBoundingClientRect(),h=e.getBoundingClientRect(),i=c.getBoundingClientRect(),j=parseFloat(getComputedStyle(d).getPropertyValue("--rail-x"))||34,k=h.top-g.top+h.height/2,l=i.top-g.top+i.height/2,m=h.left-g.left-5;b.style.transition="none",b.style.opacity="0",b.style.transform=`translate3d(${m}px, ${k}px, 0)`,b.getBoundingClientRect(),b.style.opacity="1",b.style.transition="transform 160ms ease-out, opacity 100ms ease-out",b.style.transform=`translate3d(${j-5}px, ${k}px, 0)`,await p(160),f||(b.style.transition="transform 420ms cubic-bezier(0.33, 0, 0.2, 1), opacity 120ms ease-out",b.style.transform=`translate3d(${j-5}px, ${l}px, 0)`,await p(420),b.style.opacity="0",await p(70))})(l,a,b),f||(b.classList.add("is-pulsing"),await p(220),b.classList.remove("is-pulsing"),d?.classList.add("is-complete"))))})(c,a))})(b),m.length&&(n=window.setTimeout(g,90),o.push(n))},h=a=>{!(a.classList.contains("is-visible")||m.includes(a))&&(m.push(a),n||(n=window.setTimeout(g,60),o.push(n)))};i=new IntersectionObserver(a=>{a.forEach(a=>{a.isIntersecting&&h(a.target)})},{rootMargin:"0px 0px -12% 0px",threshold:.12}),e.forEach(a=>{i?.observe(a);let b=a.getBoundingClientRect();b.top<=.88*window.innerHeight&&b.bottom>0&&h(a)})})()))}))},(e=new IntersectionObserver((a,b)=>{a.forEach(a=>{a.isIntersecting&&(b.disconnect(),h())})},{rootMargin:"0px 0px -8% 0px",threshold:.01})).observe(d),window.addEventListener("scroll",h,{passive:!0}),window.addEventListener("resize",h),h())),()=>{document.head.contains(a)&&document.head.removeChild(a),document.body.classList.remove("ai-video-production-page"),f=!0,o.forEach(a=>clearTimeout(a)),m=[],n=null,g&&window.cancelAnimationFrame(g),window.removeEventListener("scroll",h),window.removeEventListener("resize",h),e&&e.disconnect(),i&&i.disconnect()}},[]),(0,j.f)((a,b)=>{let c,d,e=[],f=(a,b="",c=0)=>{let d="number"==typeof a?a:parseFloat(String(a??"0")),e="number"==typeof c?c:parseInt(String(c??"0"),10);if(Number.isNaN(d))return`0${b||""}`;let f=e>0?d.toFixed(e):Math.round(d).toLocaleString("en-US");return`${f}${b||""}`},g=document.querySelector(".svc-stats-grid"),h=document.querySelectorAll(".svc-stat");if(g&&h.length){a.set(h,{opacity:0,y:32});let c=b.create({trigger:g,start:"top 70%",once:!0,onEnter:()=>{h.forEach(a=>{let b=a.querySelector("[data-stat-target]");if(!b)return;let c=b.getAttribute("data-stat-suffix")||"",d=parseInt(b.getAttribute("data-stat-decimals")||"0",10);b.textContent=f(0,c,d)}),a.to(h,{opacity:1,y:0,duration:.8,stagger:.15,ease:"power3.out",onComplete:()=>{h.forEach(b=>{let c=b.querySelector("[data-stat-target]");if(!c)return;let d=parseFloat(c.getAttribute("data-stat-target")||"0"),e=c.getAttribute("data-stat-suffix")||"",g=parseInt(c.getAttribute("data-stat-decimals")||"0",10),h={v:0};a.to(h,{v:d,duration:2.2,ease:"power3.out",delay:.1,onUpdate:()=>{c.textContent=f(h.v,e,g)},onComplete:()=>{c.textContent=f(d,e,g)}})})}})}});e.push(c)}let i=document.querySelectorAll(".svc-problem-gaps li");if(i.length){let c=b.create({trigger:".svc-problem-gaps",start:"top 65%",once:!0,onEnter:()=>{i.forEach((b,c)=>{a.to(b,{opacity:.85,x:0,duration:.5,delay:.18*c,ease:"power2.out",onStart:()=>{setTimeout(()=>b.classList.add("struck"),200)}})})}});e.push(c)}let j=document.getElementById("channels-stage"),k=document.getElementById("channels-orbit-lines"),l=document.querySelector(".svc-channels-center"),m=l?l.querySelector("path"):null,n=null,o=!1,p=null,q=()=>{};if(!window.matchMedia("(max-width: 768px)").matches&&j&&k&&l&&m){let b=[],e=0,f=0,g=80,h=()=>{a.fromTo(m,{strokeWidth:6,stroke:"rgba(138, 92, 246, 0.85)"},{strokeWidth:11,stroke:"rgba(220, 200, 255, 1)",duration:.18,yoyo:!0,repeat:1,ease:"power2.out"})},i=()=>{if(!b.length)return;let c=Math.floor(Math.random()*b.length),d=b[c],e=document.createElementNS("http://www.w3.org/2000/svg","circle");e.setAttribute("cx",String(d.x)),e.setAttribute("cy",String(d.y)),e.setAttribute("r","4.5"),e.setAttribute("class","svc-channels-pulse"),k.appendChild(e),a.timeline({onComplete:()=>e.remove()}).fromTo(e,{opacity:0,attr:{r:2}},{opacity:1,attr:{r:5},duration:.35,ease:"power2.out"}).to(e,{attr:{cx:d.tx,cy:d.ty},duration:1.3,ease:"power2.in"},0).to(e,{opacity:0,attr:{r:2},duration:.2,ease:"power2.in"},"-=0.18").add(h,"-=0.18")};(q=()=>{let a=j.getBoundingClientRect();k.setAttribute("viewBox",`0 0 ${a.width} ${a.height}`),e=a.width/2,f=a.height/2;let c=l.getBoundingClientRect();g=.46*Math.min(c.width,c.height),b=[...j.querySelectorAll(".svc-channel-chip")].map(b=>{let c=b.getBoundingClientRect(),d=c.left-a.left+c.width/2,h=c.top-a.top+c.height/2,i=e-d,j=f-h,k=Math.sqrt(i*i+j*j)||1,l=d+(k-g)/k*i,m=h+(k-g)/k*j;return{x:d,y:h,tx:l,ty:m}}),k.querySelectorAll("line").forEach(a=>a.remove()),b.forEach(a=>{let b=document.createElementNS("http://www.w3.org/2000/svg","line");b.setAttribute("x1",a.x),b.setAttribute("y1",a.y),b.setAttribute("x2",a.tx),b.setAttribute("y2",a.ty),k.appendChild(b)})})(),c=setTimeout(q,250),d=setTimeout(q,800),window.addEventListener("resize",q),(p=new IntersectionObserver(b=>{b.forEach(b=>{b.isIntersecting?o||(o=!0,a.fromTo(m,{opacity:.15,strokeWidth:4},{opacity:1,strokeWidth:6,duration:1.6,ease:"power2.out"}),n=setInterval(i,380)):(o=!1,n&&(clearInterval(n),n=null))})},{threshold:.2})).observe(j),a.set(m,{opacity:.15})}return()=>{window.removeEventListener("resize",q),n&&clearInterval(n),clearTimeout(c),clearTimeout(d),p&&p.disconnect(),e.forEach(a=>a.kill())}},[]),(0,b.jsxs)("main",{id:"main-content",children:[(0,b.jsx)(d.f,{headlineParts:a.hero.headlineParts,headlineAccent:a.hero.headlineAccent,description:a.hero.description,buttons:a.hero.buttons}),(0,b.jsx)("section",{className:"svc-stats",id:"warp-start",children:(0,b.jsxs)("div",{className:"container",children:[(0,b.jsx)("h2",{className:"svc-h2 split-text",children:a.stats.title}),(0,b.jsx)("div",{className:"svc-stats-grid",children:a.stats.metrics.map((a,c)=>(0,b.jsxs)("div",{className:"svc-stat",children:[(0,b.jsx)("div",{className:"svc-stat-mark mark-glyph",children:(0,b.jsx)("svg",{viewBox:"801 344 274 272",children:(0,b.jsx)("use",{href:"#impulse-mark"})})}),(0,b.jsx)("div",{className:"svc-stat-number","data-stat-target":a.target,"data-stat-suffix":a.suffix,"data-stat-decimals":a.decimals,children:(()=>{let b="number"==typeof a.target?a.target:parseFloat(String(a.target??"0")),c="number"==typeof a.decimals?a.decimals:parseInt(String(a.decimals??"0"),10);if(Number.isNaN(b))return`0${a.suffix||""}`;let d=c>0?b.toFixed(c):Math.round(b).toLocaleString("en-US");return`${d}${a.suffix||""}`})()}),(0,b.jsx)("p",{className:"svc-stat-desc",children:a.desc})]},c))}),(0,b.jsx)("p",{className:"svc-stats-footnote",children:a.stats.footnote})]})}),(0,b.jsx)(e.f,{}),(0,b.jsx)(k.x,{data:a.problem}),(0,b.jsx)(e.f,{}),(0,b.jsx)(k.A,{data:a.vs}),(0,b.jsx)(e.f,{}),(0,b.jsx)(k.X,{data:a.uses}),(0,b.jsx)(e.f,{}),(0,b.jsx)("section",{className:"svc-channels ai-video-channels",children:(0,b.jsxs)("div",{className:"container",children:[(0,b.jsx)("h2",{className:"svc-h2 split-text",children:"Built for the Screens People Actually Watch"}),(0,b.jsx)("p",{className:"svc-channels-intro",children:"AI-led videos can be created and adapted for:"}),(0,b.jsxs)("div",{className:"svc-channels-stage ai-video-channels-orbit-stage",id:"channels-stage",children:[(0,b.jsx)("svg",{className:"svc-channels-orbit-svg",id:"channels-orbit-lines","aria-hidden":"true"}),(0,b.jsx)("div",{className:"svc-channels-center","aria-hidden":"true",children:(0,b.jsx)("svg",{viewBox:"801 344 274 272",xmlns:"http://www.w3.org/2000/svg",children:(0,b.jsx)("path",{d:"M1014.2,569.56c1.74-38.31.87-92.29-14.17-126.43-4.45-10.09-11.39-18.02-21.2-22.92-19.98-9.99-55.06-15.74-77.2-15.78l-54.99-.1c-11.88-.02-22.87-4.01-24.19-14.77-1.4-11.46,9.4-19.23,20.5-20.7,37.6-5.01,74.9-7.39,112.77-5.34,18.7,1.01,36.2,3.78,53.65,9.6,17.16,5.73,29.66,17.62,35.66,34.79s8.71,34.06,9.87,52.44c2.45,39.04-.02,77.43-5.33,116.08-1.52,11.09-10.07,21.87-21.85,19.47-10.45-2.12-14.04-14.54-13.51-26.33Z"})})}),(0,b.jsx)("div",{className:"svc-channels-orbit ai-video-orbit",children:l.map((a,c)=>(0,b.jsx)("span",{className:"svc-channel-chip",style:m[c],children:a},a))})]}),(0,b.jsxs)("div",{className:"ai-video-signal-rail-stage",id:"ai-video-signal-rail",children:[(0,b.jsx)("div",{className:"ai-video-signal-brand","aria-hidden":"true",children:(0,b.jsx)("svg",{viewBox:"801 344 274 272",xmlns:"http://www.w3.org/2000/svg",children:(0,b.jsx)("path",{d:"M1014.2,569.56c1.74-38.31.87-92.29-14.17-126.43-4.45-10.09-11.39-18.02-21.2-22.92-19.98-9.99-55.06-15.74-77.2-15.78l-54.99-.1c-11.88-.02-22.87-4.01-24.19-14.77-1.4-11.46,9.4-19.23,20.5-20.7,37.6-5.01,74.9-7.39,112.77-5.34,18.7,1.01,36.2,3.78,53.65,9.6,17.16,5.73,29.66,17.62,35.66,34.79s8.71,34.06,9.87,52.44c2.45,39.04-.02,77.43-5.33,116.08-1.52,11.09-10.07,21.87-21.85,19.47-10.45-2.12-14.04-14.54-13.51-26.33Z"})})}),(0,b.jsx)("div",{className:"ai-video-signal-rail-line","aria-hidden":"true"}),(0,b.jsx)("ol",{className:"ai-video-signal-list",children:l.map(a=>(0,b.jsxs)("li",{className:"ai-video-signal-item","data-signal-card":!0,children:[(0,b.jsx)("span",{className:"ai-video-signal-connector","aria-hidden":"true"}),(0,b.jsx)("div",{className:"ai-video-signal-card",children:a})]},a))}),(0,b.jsx)("span",{className:"ai-video-signal-dot","aria-hidden":"true"})]}),(0,b.jsxs)("p",{style:{textAlign:"center",color:"var(--soft-grey)",fontSize:"1.15rem",marginTop:"3rem",fontStyle:"italic"},children:["One idea can become a film, a teaser, a vertical cut, an internal video, and an ad asset.",(0,b.jsx)("br",{}),"That is where AI starts creating scale."]})]})}),(0,b.jsx)(e.f,{}),(0,b.jsx)(k.V,{data:a.guardrails}),(0,b.jsx)(e.f,{}),(0,b.jsx)(k.t,{data:a.process}),(0,b.jsx)(f.f,{title:"Trusted by Brands Expecting AI Production Quality"}),(0,b.jsx)(g.f,{}),(0,b.jsx)(e.f,{}),(0,b.jsx)(k.i,{data:a.fit}),(0,b.jsx)(e.f,{}),(0,b.jsx)(k.l,{data:a.finalCta}),(0,b.jsx)(h.f,{}),(0,b.jsx)(k.W,{data:a.faq})]}))])},94008,a=>{var b=a.i(71645);a.s(["f",0,function(a,c=[],d=!1){(0,b.useEffect)(()=>{let b,c=!1,e=()=>{let e=window.gsap,f=window.ScrollTrigger,g=window.SplitType;e&&f&&(!d||g)&&!c&&(c=!0,b=a(e,f,g))};return e(),window.addEventListener("impulse:animations-ready",e),()=>{window.removeEventListener("impulse:animations-ready",e),b&&b()}},c)}])},40871,a=>{var b=a.i(71645),c=a.i(94008);a.s(["f",0,function(a="#hero"){(0,b.useEffect)(()=>(document.body.classList.add("service-page"),()=>{document.body.classList.remove("service-page")}),[]),(0,c.f)((b,c)=>{let d,e=document.querySelector(a);e||(e=document.querySelector("main")||document.body);let f=[],g=c.create({trigger:e,start:"top -5%",end:"top -30%",scrub:!0,animation:b.to(document.body,{backgroundColor:"#000000",immediateRender:!1,overwrite:"auto"})});f.push(g);let h=0,i=null,j=!1,k=()=>{if(j)return;let{particlesMaterial:a}=window;a&&b&&c?(b.killTweensOf(a),b.set(a,{opacity:.6}),i=c.create({trigger:e,start:"top -5%",end:"top -30%",scrub:!0,animation:b.to(a,{opacity:0,immediateRender:!1,overwrite:"auto"})}),f.push(i)):h<100&&(h++,d=window.setTimeout(k,50))};return k(),()=>{j=!0,d&&window.clearTimeout(d),f.forEach(a=>a.kill()),b.killTweensOf(document.body),b.set(document.body,{clearProps:"backgroundColor"});let{particlesMaterial:a}=window;a&&(b.killTweensOf(a),b.set(a,{opacity:.6}))}},[a])}])}]);})()