import{d as s,f as v}from"./timer-display-q999qslq.js";const b=`<section class="timer" aria-label="공용 타이머">\r
  <div class="timer-header">\r
    <span>공용 타이머</span>\r
    <span role="status" data-timer-status>시작 대기</span>\r
  </div>\r
  <output class="timer-time" role="timer" aria-label="남은 시간" data-timer-time>05:00</output>\r
  <div class="timer-controls">\r
    <button type="button" class="button primary" data-timer-toggle>시작</button>\r
    <button type="button" class="button secondary" data-timer-reset>초기화</button>\r
  </div>\r
</section>\r
`;function y(p){const c=document.createElement("template");c.innerHTML=b;const e=c.content,l=e.querySelector("[data-timer-time]"),r=e.querySelector("[data-timer-status]"),n=e.querySelector("[data-timer-toggle]"),f=e.querySelector("[data-timer-reset]");let t=s,m=0,a;function i(){const d=v(t);l.value!==d&&(l.value=d)}function o(){window.clearInterval(a),a=void 0}function u(){t=Math.max(0,m-performance.now()),i(),!(t>0)&&(o(),n.textContent="다시 시작",r.textContent="시간 종료")}return n.addEventListener("click",()=>{if(a!==void 0){if(u(),t===0)return;o(),n.textContent="계속",r.textContent="일시정지";return}t===0&&(t=s),m=performance.now()+t,a=window.setInterval(u,100),n.textContent="일시정지",r.textContent="진행 중",i()}),f.addEventListener("click",()=>{o(),t=s,n.textContent="시작",r.textContent="시작 대기",i()}),p.append(e),o}export{y as m};
