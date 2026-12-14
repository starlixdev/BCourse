'use strict';
const $ = id => document.getElementById(id);
const courseId = document.body.dataset.course || 'boxing';
let saved = {};
try { saved = JSON.parse(localStorage.getItem('bcourse-v1') || '{}') || {}; } catch { saved = {}; }
if (typeof saved !== 'object' || Array.isArray(saved)) saved = {};
// Keep legacy local data, but lesson content comes only from lessons.js.
const state = {...saved,done:Array.isArray(saved.done)?[...new Set(saved.done.filter(id=>typeof id==='string'))]:[],sidebarCollapsed:saved.sidebarCollapsed===true,language:courseI18n.normalizeLanguage(saved.language)};
let current = 0, toastTimer;
function t(key,values){return courseI18n.t(state.language,key,values,courseId);}
function persist() {try {localStorage.setItem('bcourse-v1',JSON.stringify(state));return true;}catch{toast(t('storageFailed'));return false;}}
function toast(message){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),3000);}
function localizedLesson(index){return lessons[index]?courseI18n.localizeLesson(lessons[index],state.language):null;}
function lesson(){return localizedLesson(current);}
function applyLanguage(){
  document.documentElement.lang=state.language;
  for(const [attribute,target] of [['data-i18n','textContent'],['data-i18n-label','aria-label'],['data-i18n-content','content']]){
    document.querySelectorAll('['+attribute+']').forEach(element=>{
      const text=t(element.getAttribute(attribute));
      if(target==='textContent')element.textContent=text;else element.setAttribute(target,text);
    });
  }
  const button=$('language-toggle');button.textContent=state.language==='en'?'EN':'PT-BR';
  button.lang=state.language;button.title=t('switchLanguage');button.setAttribute('aria-label',t('switchLanguage'));
  $('brand-source').alt=t('logoDescription');
}
function setLanguage(language){
  state.language=courseI18n.normalizeLanguage(language);
  applyLanguage();persist();render({preserveVideos:true});syncSidebar();
}
function createCompletionIcon(){
  const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
  icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('class','nav-check');icon.setAttribute('aria-hidden','true');
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d','M5 12l4 4L19 6');icon.append(path);return icon;
}
function updateNav(){
  hideLessonTooltip();
  $('lessons').replaceChildren(...lessons.map((_,index)=>{const item=localizedLesson(index);const button=document.createElement('button');button.className='nav-item'+(index===current?' active':'')+(state.done.includes(item.id)?' completed':'');button.setAttribute('aria-current',index===current?'page':'false');const title=item.title;button.setAttribute('aria-label',title+(state.done.includes(item.id)?t('completed'):''));button.dataset.lessonTitle=title;const mark=document.createElement('span');mark.className='nav-mark';mark.setAttribute('aria-hidden','true');if(state.done.includes(item.id))mark.append(createCompletionIcon());const text=document.createElement('span');text.className='nav-text';text.textContent=title.toLocaleUpperCase(state.language);button.append(mark,text);button.onclick=()=>navigate(index);button.onmouseenter=()=>showLessonTooltip(button);button.onmouseleave=hideLessonTooltip;button.onfocus=()=>showLessonTooltip(button);button.onblur=hideLessonTooltip;return button;}));
  const completed=lessons.filter(item=>state.done.includes(item.id)).length;
  const percent=Math.round(completed/lessons.length*100);$('percent').textContent=percent+'%';$('progress-fill').style.width=percent+'%';$('count').textContent=t('completedCount',{done:completed,total:lessons.length});
  scheduleRailRefresh();
}
function navigate(index){location.hash=lessons[index].id;closeMenu();if(index===current)render();else window.scrollTo({top:0,behavior:'instant'});}
function renderLessonSteps(){
  for(const [id,index,label] of [['previous',current-1,'previous'],['next',current+1,'next']]){
    const button=$(id),item=localizedLesson(index);button.disabled=!item;
    const caption=document.createElement('span');caption.className='step-label';caption.textContent=t(item?label:(id==='previous'?'courseStart':'courseEnd'));
    const title=document.createElement('strong');title.textContent=item?item.title:t(id==='previous'?'firstChapter':'lastChapter');
    button.replaceChildren(caption,title);
  }
}
function renderList(id,items,emptyMessage){
  const list=$(id);const values=Array.isArray(items)?items.filter(value=>typeof value==='string'&&value.trim()):[];
  list.replaceChildren(...values.map(text=>{const li=document.createElement('li');li.textContent=text;return li;}));
  list.hidden=!values.length;$(id+'-empty').hidden=!!values.length;$(id+'-empty').textContent=emptyMessage;
}
function render(options={}){
  const hash=location.hash.slice(1);current=Math.max(0,lessons.findIndex(l=>l.id===hash));const item=lesson();
  $('lesson-title').textContent=item.title;document.title=item.title+' | B Course';$('intro-text').textContent=item.intro;
  renderList('focus-list',item.focus,t('emptyFocus'));
  renderList('mistakes-list',item.mistakes,t('emptyMistakes'));
  $('content-draft').hidden=item.draft===false;
  $('lesson-position').textContent=t('chapterPosition',{current:current+1,total:lessons.length});
  const navScroll=$('lessons').scrollTop;
  renderLessonSteps();updateNav();renderVideos(options.preserveVideos===true);
  if(options.preserveVideos)$('lessons').scrollTop=navScroll;
}
function videoSource(value){
  try{
    const url=new URL(value,location.href);if(!['https:','http:'].includes(url.protocol))return null;
    const local=url.origin===location.origin;if(!local&&url.protocol!=='https:')return null;
    const host=url.hostname.replace(/^www\./,'');let id;
    if(host==='youtu.be')id=url.pathname.slice(1);
    if(['youtube.com','m.youtube.com','youtube-nocookie.com'].includes(host)){id=url.searchParams.get('v');if(!id&&/^\/(embed|shorts)\//.test(url.pathname))id=url.pathname.split('/')[2];}
    if(id&&/^[\w-]{11}$/.test(id)){
      const seconds=value=>{
        if(!value)return 0;
        if(/^\d+$/.test(value))return Number(value);
        const match=/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(value);
        return match?Number(match[1]||0)*3600+Number(match[2]||0)*60+Number(match[3]||0):0;
      };
      const start=seconds(url.searchParams.get('start')||url.searchParams.get('t'));
      const end=seconds(url.searchParams.get('end'));
      const options=new URLSearchParams();
      if(Number.isSafeInteger(start)&&start>0)options.set('start',start);
      if(Number.isSafeInteger(end)&&end>start)options.set('end',end);
      return{type:'iframe',url:'https://www.youtube-nocookie.com/embed/'+id+(options.size?'?'+options:'')};
    }
    if(['vimeo.com','player.vimeo.com'].includes(host)){const v=url.pathname.split('/').filter(Boolean).pop();if(/^\d+$/.test(v))return{type:'iframe',url:'https://player.vimeo.com/video/'+v};}
    if(/\.(mp4|webm|ogg)$/i.test(url.pathname))return{type:'video',url:url.href};
    return null;
  }catch{return null;}
}
function renderVideos(preserve=false){
  const item=lesson(),container=$('lesson-videos');
  const videos=Array.isArray(item.videos)?item.videos:[];
  // Language changes update labels in place, retaining video playback and focus.
  if(preserve&&videos.length&&container.children.length===videos.length){
    videos.forEach((video,index)=>updateVideoText(container.children[index],video,index));return;
  }
  container.replaceChildren();
  if(!videos.length){
    const area=document.createElement('div');area.className='video-area';
    const empty=document.createElement('div');empty.className='video-empty';
    const title=document.createElement('h3');title.textContent=t('videosPreparing');
    const description=document.createElement('p');description.textContent=t('videosPreparingDescription');
    empty.append(title,description);area.append(empty);container.append(area);return;
  }
  videos.forEach((entry,index)=>{
    const video=entry&&typeof entry==='object'?entry:{};
    const figure=document.createElement('figure');figure.className='lesson-video';
    const label=video.title||t('video',{number:index+1});
    if(video.title||videos.length>1){const title=document.createElement('h3');title.textContent=label;figure.append(title);}
    const area=document.createElement('div');area.className='video-area has-video';
    const caption=document.createElement('figcaption');caption.className='video-caption';caption.textContent=video.caption||'';caption.hidden=!video.caption;
    const source=typeof video.src==='string'?videoSource(video.src):null;
    if(source){
      const media=document.createElement(source.type);media.src=source.url;
      if(source.type==='iframe'){media.title=item.title+' — '+label;media.allow='fullscreen; picture-in-picture; encrypted-media';media.allowFullscreen=true;media.loading='lazy';media.referrerPolicy='strict-origin-when-cross-origin';}
      else{media.setAttribute('aria-label',item.title+' — '+label);media.controls=true;media.playsInline=true;media.preload='metadata';media.addEventListener('error',()=>{caption.hidden=false;caption.classList.add('video-failed');caption.textContent=t('videoFailed');});}
      area.append(media);
      if(source.type==='iframe'){
        const watch=document.createElement('a');watch.href=video.src;watch.target='_blank';watch.rel='noopener noreferrer';
        watch.textContent=t(source.url.includes('youtube-nocookie.com')?'openYouTube':'openVimeo');
        if(video.caption)caption.append(document.createTextNode(' · '));caption.append(watch);caption.hidden=false;
      }
    }else{
      area.classList.remove('has-video');const message=document.createElement('p');message.className='video-unavailable';message.textContent=t('videoUnavailable');area.append(message);
    }
    figure.append(area,caption);container.append(figure);
  });
}
function updateVideoText(figure,video,index){
  const label=video.title||t('video',{number:index+1});
  const title=figure.querySelector('h3');if(title)title.textContent=label;
  const media=figure.querySelector('iframe,video');
  if(media){if(media.tagName==='IFRAME')media.title=lesson().title+' — '+label;else media.setAttribute('aria-label',lesson().title+' — '+label);}
  const unavailable=figure.querySelector('.video-unavailable');if(unavailable)unavailable.textContent=t('videoUnavailable');
  const caption=figure.querySelector('figcaption'),watch=caption.querySelector('a');
  const failed=caption.classList.contains('video-failed');
  caption.textContent=failed?t('videoFailed'):video.caption||'';caption.hidden=!caption.textContent&&!watch;
  if(watch){watch.textContent=t(media.src.includes('youtube-nocookie.com')?'openYouTube':'openVimeo');if(video.caption)caption.append(document.createTextNode(' · '));caption.append(watch);}
}
$('previous').onclick=()=>{if(current>0)navigate(current-1);};$('next').onclick=()=>{if(current<lessons.length-1)navigate(current+1);};
function closeMenu(){$('sidebar').classList.remove('open');$('scrim').classList.remove('visible');$('menu').setAttribute('aria-expanded','false');}
const desktopSidebar = window.matchMedia('(min-width: 761px)');
let railRefreshFrame=0;
function updateRailScrollButtons(){
  const nav=$('lessons');
  const enabled=state.sidebarCollapsed&&desktopSidebar.matches&&$('sidebar-lessons').classList.contains('has-overflow');
  $('rail-scroll-up').hidden=!enabled||nav.scrollTop<=1;
  $('rail-scroll-down').hidden=!enabled||nav.scrollTop+nav.clientHeight>=nav.scrollHeight-1;
}
function refreshRailOverflow(){
  const wrapper=$('sidebar-lessons'),nav=$('lessons'),last=nav.lastElementChild;
  const compact=state.sidebarCollapsed&&desktopSidebar.matches;
  // Compare the actual list extent with the full space, before reserving arrow
  // rows. This also lets the arrows disappear again when the viewport grows.
  const contentHeight=compact&&last?last.offsetTop+last.offsetHeight+(parseFloat(getComputedStyle(last).marginBottom)||0):0;
  wrapper.classList.toggle('has-overflow',compact&&contentHeight>wrapper.clientHeight+1);
  updateRailScrollButtons();
}
function scheduleRailRefresh(){
  if(railRefreshFrame)return;
  railRefreshFrame=requestAnimationFrame(()=>{railRefreshFrame=0;refreshRailOverflow();});
}
function scrollRail(direction){
  const nav=$('lessons');hideLessonTooltip();
  nav.scrollBy({top:direction*Math.max(52,Math.floor(nav.clientHeight*.75)),behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
}
$('rail-scroll-up').onclick=()=>scrollRail(-1);
$('rail-scroll-down').onclick=()=>scrollRail(1);
$('lessons').addEventListener('scroll',()=>{hideLessonTooltip();updateRailScrollButtons();},{passive:true});
new ResizeObserver(scheduleRailRefresh).observe($('sidebar-lessons'));
window.addEventListener('resize',scheduleRailRefresh);
function hideLessonTooltip(){ $('lesson-tooltip').hidden=true;document.querySelectorAll('.nav-item[aria-describedby]').forEach(button=>button.removeAttribute('aria-describedby')); }
function showLessonTooltip(button){
  if(!state.sidebarCollapsed||!desktopSidebar.matches)return;
  const tooltip=$('lesson-tooltip');tooltip.textContent=button.dataset.lessonTitle;tooltip.hidden=false;
  const rect=button.getBoundingClientRect();tooltip.style.left=(rect.right+12)+'px';tooltip.style.top=Math.max(8,Math.min(window.innerHeight-tooltip.offsetHeight-8,rect.top+(rect.height-tooltip.offsetHeight)/2))+'px';
  button.setAttribute('aria-describedby','lesson-tooltip');
}
function syncSidebar(){
  const collapsed=state.sidebarCollapsed&&desktopSidebar.matches;
  document.body.classList.toggle('sidebar-collapsed',collapsed);
  $('sidebar-toggle').setAttribute('aria-expanded',String(!collapsed));
  $('brand-toggle').setAttribute('aria-label',t(collapsed?'expandMenu':'openFirstChapter'));
  if(collapsed)$('brand-toggle').setAttribute('aria-expanded','false');else $('brand-toggle').removeAttribute('aria-expanded');
  hideLessonTooltip();
  scheduleRailRefresh();
}
function setSidebarCollapsed(collapsed){state.sidebarCollapsed=collapsed;persist();syncSidebar();if(collapsed)$('brand-toggle').focus();else $('sidebar-toggle').focus();}
// Draw the existing logo at the actual display density, trimming transparent
// margins and reducing in stages so fine edges survive the compact layout.
function renderBrandArtwork(){
  const image=$('brand-source');if(!image.complete||!image.naturalWidth)return;
  try{
    const source=document.createElement('canvas');source.width=image.naturalWidth;source.height=image.naturalHeight;
    const context=source.getContext('2d',{willReadFrequently:true});context.drawImage(image,0,0);
    const pixels=context.getImageData(0,0,source.width,source.height).data;
    let left=source.width,top=source.height,right=0,bottom=0;
    for(let y=0;y<source.height;y++)for(let x=0;x<source.width;x++)if(pixels[(y*source.width+x)*4+3]>16){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}
    if(right<=left||bottom<=top)return;
    left=Math.max(0,left-2);top=Math.max(0,top-2);right=Math.min(source.width,right+3);bottom=Math.min(source.height,bottom+3);
    const crop=document.createElement('canvas');crop.width=right-left;crop.height=bottom-top;crop.getContext('2d').drawImage(source,left,top,crop.width,crop.height,0,0,crop.width,crop.height);
    const density=Math.min(3,window.devicePixelRatio||1);
    for(const [id,width,height] of [['brand-art-full',144,120],['brand-art-compact',64,54]]){
      const canvas=$(id);canvas.width=Math.round(width*density);canvas.height=Math.round(height*density);
      const scale=Math.min(canvas.width/crop.width,canvas.height/crop.height);
      const targetWidth=Math.round(crop.width*scale),targetHeight=Math.round(crop.height*scale);
      let stage=crop;
      while(stage.width/2>targetWidth){const next=document.createElement('canvas');next.width=Math.ceil(stage.width/2);next.height=Math.ceil(stage.height/2);const c=next.getContext('2d');c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(stage,0,0,next.width,next.height);stage=next;}
      const output=canvas.getContext('2d');output.imageSmoothingEnabled=true;output.imageSmoothingQuality='high';output.drawImage(stage,Math.round((canvas.width-targetWidth)/2),Math.round((canvas.height-targetHeight)/2),targetWidth,targetHeight);
    }
    $('brand-toggle').classList.add('artwork-ready');
  }catch{ /* Keep the original image visible if canvas rendering is unavailable. */ }
}
$('brand-source').addEventListener('load',renderBrandArtwork);renderBrandArtwork();
let brandDensity=window.devicePixelRatio;
window.addEventListener('resize',()=>{if(window.devicePixelRatio!==brandDensity){brandDensity=window.devicePixelRatio;renderBrandArtwork();}});
$('sidebar-toggle').onclick=()=>setSidebarCollapsed(true);
$('brand-toggle').onclick=()=>{if(state.sidebarCollapsed&&desktopSidebar.matches)setSidebarCollapsed(false);else navigate(0);};
desktopSidebar.addEventListener('change',()=>{closeMenu();syncSidebar();});
$('sidebar').addEventListener('scroll',hideLessonTooltip);window.addEventListener('resize',hideLessonTooltip);
applyLanguage();syncSidebar();
requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.add('sidebar-ready')));
$('menu').onclick=()=>{const open=$('sidebar').classList.toggle('open');$('scrim').classList.toggle('visible',open);$('menu').setAttribute('aria-expanded',String(open));};$('scrim').onclick=closeMenu;
$('language-toggle').onclick=()=>setLanguage(state.language==='en'?'pt-BR':'en');
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
window.addEventListener('hashchange',render);render();
