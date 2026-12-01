'use strict';
const assets=Array.from({length:52},(_,i)=>'slides/'+String(i+1).padStart(2,'0')+'.webp'), labels=["AI로 만드는 콘텐츠 교육", "안전한 AI 콘텐츠 만들기", "강사 소개: 교육과 연구", "강사 소개: 학습 환경 구축", "강사 소개: 창작 작업", "강사 소개: 프로젝트 활동", "강사 소개: EPOCK 2026", "오늘의 강의와 참고 자료", "AI 저작권 윤리를 이야기하는 이유", "AI 콘텐츠와 관련 법", "저작권의 기본 이해", "저작권의 종류", "저작권의 보호 대상", "AI 콘텐츠 관련 법 한눈에 보기", "관련 법 비교", "관련 법 QR 자료", "AI기본법", "AI 생성물 표시 관련 기준", "AI기본법 적용 범위와 해석", "소상공인 사례 ①", "소상공인 사례 ②", "표시·광고법", "표시·광고의 유형", "신의성실 원칙", "저작권과 상표권 비교", "AI 결과물 사용 시 유의 사항", "그 밖에 알아 둘 법", "AI 도구 이용약관", "AI 콘텐츠 저작권·상표권 위반 사례", "위반 사례 유형", "저작권 보호 대상 다시 보기", "신야구 캐릭터 사례", "신야구 캐릭터 판결", "부토와 미피 캐릭터 사례", "미피의 저작물성", "부토와 미피의 실질적 유사성", "부토·미피 사례 판결 자료", "AI 생성 콘텐츠 검증하기", "검증하는 방법", "검증 체크리스트 한눈에 보기", "검증 ① 사실과 진정성", "검증 ② 브랜드 일치", "검증 ③ AI 오류", "검증 ④ 문화와 지역", "검증 ⑤ 권리와 윤리", "검증 ⑤ 권리와 윤리: 최종 점검", "검증의 책임", "마무리","AI 저작권 분쟁 6개 사례","중고도서 구매와 AI 학습","해적판 도서 분쟁과 집단합의","공정이용·합의·상업 이용허락 구분과 표준계약서"], sections=[[1, "도입 · 강사 소개"], [10, "6-1 · AI 콘텐츠와 관련 법"], [29, "6-2 · 저작권·상표권 위반 사례"], [38, "6-3 · AI 생성 콘텐츠 검증하기"], [49, "보충 · ICOTEC 2026 저작권 분쟁 사례"]];
const $=s=>document.querySelector(s), pg=$('#page'), stage=$('.stage'), drawer=$('#drawer'), menu=$('#menu');
const supplemental=[49,50,51,52];
const flow=[...Array.from({length:31},(_,i)=>i+1),...supplemental,...Array.from({length:17},(_,i)=>i+32)];
let current=1, touch=null;
function move(delta){const i=Math.min(flow.length-1,Math.max(0,flow.indexOf(current)+delta));show(flow[i]);}
const areas={7:[
 {url:'https://www.instagram.com/dalhan9art/',name:'달항아 인스타그램',xy:[3,67,17,28]},
 {url:'https://6ixhours.com/epock/',name:'EPOCK 작품 링크',xy:[78,66,20,30]}
],16:[
 {url:'https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1031810723',name:'AI기본법 공식 조문 보기',xy:[13,32,20,28]},
 {url:'https://law.go.kr/LSW/lsInfoP.do?lsId=002011',name:'표시·광고법 공식 원문 보기',xy:[40,32,20,28]},
 {url:'https://library.copyright.or.kr/userInfo.do/10220/contents/7522278',name:'저작권 분쟁 예방 안내서 보기',xy:[67,32,20,28]}
],
50:[{"url":"https://assets-us-01.kc-usercontent.com/1eeb16db-4934-006e-40a6-38fa91285ebb/4cf4aba9-070f-48cd-b713-f52c20fe3975/Dkt.%20231%20-%20Order%20on%20Fair%20Use.pdf","name":"공정이용 결정 원문 ↗","xy":[10.5,95,35,4.3],"visible":true},{"url":"https://www.copyright.gov/fair-use/summaries/Bartz-v-Anthropic-PBC-787-F-Supp-3d-1007-ND-Cal-2025.pdf","name":"미국 저작권청 요약 ↗","xy":[47,95,35,4.3],"visible":true}],
51:[{"url":"https://assets-us-01.kc-usercontent.com/1eeb16db-4934-006e-40a6-38fa91285ebb/36cce252-a32c-4cbb-a624-31dd8ac9574c/2026-07-20%20Order%20Granting%20Final%20_dckt%20680_0_.pdf","name":"합의 승인 결정 원문 ↗","xy":[10.5,95,35,4.3],"visible":true},{"url":"https://www.anthropiccopyrightsettlement.com/","name":"공식 합의 안내 ↗","xy":[47,95,35,4.3],"visible":true}],
52:[{"url":"https://www.mcst.go.kr/site/s_notice/press/pressView.jsp?pMenuCD=0302000000&pSeq=22865","name":"문체부 계약서 초안 공개 ↗","xy":[10.5,95,35,4.3],"visible":true},{"url":"https://www.copyright.or.kr/notify/notice/view.do?brdctsno=56152","name":"표준계약서 초안 2종 ↗","xy":[47,95,35,4.3],"visible":true}]};
function makeHotspots(n){
 const el=$('#hotspots');el.replaceChildren();
 for(const {url,name,xy,visible} of areas[n]||[]){
  const a=document.createElement('a');a.className=visible?'hotspot case-source':'hotspot';if(visible)a.textContent=name;a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',name);a.title=name;
  ['left','top','width','height'].forEach((k,i)=>a.style[k]=xy[i]+'%');el.append(a);
 }
}
function fromHash(){return Number(location.hash.match(/^#slide-(\d+)$/)?.[1]||1);}
function show(n,update=true){
 current=Math.max(1,Math.min(assets.length,n));const label=labels[current-1];
 if(pg.getAttribute('src')!==assets[current-1])pg.src=assets[current-1];pg.alt=current+'쪽 슬라이드: '+label+({49:'. 기사, 사진, 일러스트, 음악, 도서, 캐릭터의 분쟁 사례. 학습데이터 확보와 학습, 생성 결과를 나누어 봅니다.',50:'. 구매한 종이책의 내부 스캔과 해적판 전자책 보관은 미국 법원에서 다르게 판단했습니다.',51:'. 2026년 7월 20일 미국 법원이 15억 달러 집단합의를 최종 승인했습니다. 실제 지급액은 청구와 배분에 따라 달라질 수 있습니다.'}[current]||(current===52?'. 유료 AI 도구의 상업 이용 허용과 제3자 저작권은 별개입니다. 표준계약서 초안 다음으로 캐릭터 저작권 판례를 살펴봅니다.':''));
 $('#status').textContent=label+' ('+current+' / '+assets.length+')';$('#counter').textContent=current+' / '+assets.length;
 const position=flow.indexOf(current);$('#prev').disabled=position===0;$('#next').disabled=position===flow.length-1;
 $('#chapterLabel').textContent=sections.filter(s=>s[0]<=current).at(-1)[1];
 $('#progress').style.width=((position+1)/flow.length*100)+'%';$('#jumpPage').value=current;
 makeHotspots(current);
 const hash='#slide-'+current;if(update&&location.hash!==hash){history.replaceState(null,'',hash);}
 let next=assets[flow[position+1]-1];if(next&&!navigator.connection?.saveData){const warm=()=>{if(assets[flow[flow.indexOf(current)+1]-1]===next){const img=new Image();img.src=next;}}; if(typeof requestIdleCallback==='function')requestIdleCallback(warm,{timeout:1200});else setTimeout(warm,250);}
}
function setHeight(){const cs=getComputedStyle(stage);const h=stage.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);stage.style.setProperty('--available',Math.max(0,h)+'px');}
new ResizeObserver(setHeight).observe(stage);setHeight();
function wireDialog(el,btn,slide){
 const close=()=>{if(!el.open||el.classList.contains('is-closing'))return;
  if(slide&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   el.classList.add('is-closing');setTimeout(()=>{el.close();el.classList.remove('is-closing');},200);
  }else{el.close();}
 };
 btn.addEventListener('click',()=>{if(!el.open){el.showModal();btn.setAttribute('aria-expanded','true');el.querySelector('.x').focus();}});
 el.querySelector('.x').addEventListener('click',close);
 el.addEventListener('cancel',e=>{e.preventDefault();close();});
 el.addEventListener('click',e=>{if(e.target!==el)return;
  const r=el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();
 });
 el.addEventListener('close',()=>{btn.setAttribute('aria-expanded','false');btn.focus();});
 return close;
}
const closeDrawer=wireDialog(drawer,menu,true);
sections.forEach(([n,label])=>{const a=document.createElement('a');a.href='#slide-'+n;a.textContent=String(n).padStart(2,'0')+'　'+label;a.addEventListener('click',e=>{e.preventDefault();show(n);closeDrawer();});$('#chapters').append(a);});
$('#jump').addEventListener('submit',e=>{e.preventDefault();const n=Number($('#jumpPage').value);if(Number.isInteger(n)&&n>=1&&n<=assets.length){show(n);closeDrawer();}});
$('#prev').addEventListener('click',()=>move(-1));$('#next').addEventListener('click',()=>move(1));
const full=$('#full');if(!document.fullscreenEnabled)full.hidden=true;
async function toggleFull(){try{if(document.fullscreenElement){await document.exitFullscreen();}else if(document.fullscreenEnabled){await document.documentElement.requestFullscreen();}}catch{ }}
full.addEventListener('click',toggleFull);document.addEventListener('fullscreenchange',()=>{full.textContent=document.fullscreenElement?'전체 화면 끄기':'전체 화면';});
window.addEventListener('hashchange',()=>show(fromHash(),false));
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||drawer.open||e.target.matches('input,textarea,select,[contenteditable]'))return;
 if(e.code==='Space'&&e.target.closest('button,a'))return;
 if(['ArrowRight','PageDown','ArrowLeft','PageUp','Home','End','Space','KeyF'].includes(e.code)){
  e.preventDefault();if(e.code==='KeyF'){toggleFull();return;}
  if(e.code==='Home')show(1);else if(e.code==='End')show(flow.at(-1));
  else move(['ArrowLeft','PageUp'].includes(e.code)||(e.code==='Space'&&e.shiftKey)?-1:1);
 }
});
stage.addEventListener('touchstart',e=>{const t=e.changedTouches[0];touch=[t.clientX,t.clientY];},{passive:true});
stage.addEventListener('touchend',e=>{if(!touch)return;const t=e.changedTouches[0], dx=t.clientX-touch[0],dy=t.clientY-touch[1];touch=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)move(dx>0?-1:1);},{passive:true});
show(fromHash(),false);
