"use strict";
(() => {
  const data=window.LESSON_02_DATA,config=window.LESSON_02_AUDIO||{clips:{},dialogues:{}};
  const $=selector=>document.querySelector(selector);
  const escape=value=>String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const speakerIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></svg>';
  const sentenceMap=new Map(data.dialogues.flatMap(d=>d.lines.map((line,index)=>[line.id,{line,dialogue:d,index}])));
  const fullAudio=$("#lesson-audio"),feedback=$("#audio-feedback");
  function normalizeClip(value){
    const clip=typeof value==="string"?{src:value}:value;
    if(!clip||typeof clip.src!=="string"||!clip.src.trim())return null;
    const start=clip.start===undefined?0:clip.start,end=clip.end;
    if(!Number.isFinite(start)||start<0||(end!==undefined&&(!Number.isFinite(end)||end<=start)))return null;
    return {src:clip.src,start,...(end!==undefined?{end}:{})};
  }
  function getClip(id){
    const direct=normalizeClip((config.clips||{})[id]);
    if(direct)return direct;
    const item=sentenceMap.get(id);
    if(!item)return null;
    const recording=(config.dialogues||{})[item.dialogue.id],cue=recording?.cues?.[item.index];
    if(!cue||cue.end===undefined)return null;
    return normalizeClip({src:recording.src,...cue});
  }
  function getDialogueQueue(id){
    const d=data.dialogues.find(d=>d.id===id),recording=(config.dialogues||{})[id];
    const full=normalizeClip(recording?.src);
    if(full)return [{...full,id,dialogue:d,cues:recording.cues||[]}];
    const clips=d.lines.map(line=>{const clip=getClip(line.id);return clip?{...clip,id:line.id}:null;});
    return clips.every(Boolean)?clips:[];
  }
  function audioButton(id,label,classes=""){
    const available=Boolean(getClip(id));
    return `<button type="button" class="speak-button ${classes}" data-clip="${escape(id)}" data-label="${escape(label)}" aria-label="Play recording: ${escape(label)}" aria-pressed="false" title="${available?"Play this recording":"Recording coming soon"}"${available?"":" disabled"}>${speakerIcon}</button>`;
  }
  function ruby(line){
    let index=0;
    return [...line.zh].map(char=>/[\u3400-\u9fff]/u.test(char)?`<ruby>${escape(char)}<rt class="study-pinyin">${escape(line.py[index++])}</rt></ruby>`:escape(char)).join("");
  }
  function wordRow(word){
    return `<tr><th scope="row" lang="zh-Hans">${escape(word.zh)}${word.extra?'<small class="extra-word-label">Extra expression</small>':""}</th><td class="phrase-pinyin study-pinyin">${escape(word.py)}</td><td class="phrase-english study-english">${escape(word.en)}${word.parts?`<small class="word-parts">${escape(word.parts)}</small>`:""}</td><td>${audioButton(word.id,word.zh)}</td></tr>`;
  }
  $("#vocabulary-list").innerHTML=data.words.map(wordRow).join("");
  $("#country-list").innerHTML=data.countries.map(wordRow).join("");
  $("#dialogue-list").innerHTML=data.dialogues.map((d,index)=>{
    const available=getDialogueQueue(d.id).length>0;
    return `<article class="dialogue" aria-labelledby="${d.id}-title"><p class="textbook-page">Textbook p. ${d.page}</p><div class="dialogue-heading"><h3 id="${d.id}-title"><span class="dialogue-number">${String(index+1).padStart(2,"0")}</span>${escape(d.title)}</h3><button type="button" class="dialogue-play" data-dialogue="${d.id}" data-label="${escape(d.title)}" aria-label="Play whole dialogue: ${escape(d.title)}" aria-pressed="false" title="${available?"Play the whole conversation":"Recording coming soon"}"${available?"":" disabled"}>${speakerIcon}<span>Play whole dialogue</span></button></div><p class="dialogue-context">${escape(d.intro)}</p><ol class="dialogue-lines">${d.lines.map(line=>`<li class="dialogue-line" data-line="${line.id}"><div><span class="speaker">${escape(line.speaker)}</span><p class="sentence-chinese" lang="zh-Hans">${ruby(line)}</p><p class="sentence-english study-english">${escape(line.en)}</p></div>${audioButton(line.id,line.zh)}</li>`).join("")}</ol>${d.alternative?`<div class="alternative-reply"><p class="alternative-label">Another everyday reply to 对不起</p><div class="alternative-content"><p class="sentence-chinese" lang="zh-Hans">${ruby(d.alternative)}</p><p class="sentence-english study-english">${escape(d.alternative.en)}</p>${audioButton(d.alternative.id,d.alternative.zh)}</div></div>`:""}</article>`;
  }).join("");
  $("#practice-list").innerHTML=data.exercises.map((item,index)=>`<li><p id="exercise-${index}">${escape(item.q)}</p><details><summary aria-describedby="exercise-${index}"><span class="show-label">Show answer</span><span class="hide-label">Hide answer</span></summary>${item.answers.map(a=>`<div class="answer"><strong${/[\u3400-\u9fff]/u.test(a.zh)?' lang="zh-Hans"':""}>${escape(a.zh)}</strong><span>${escape(a.py)}</span>${a.audio?audioButton(a.audio,a.zh,"answer-audio"):""}</div>`).join("")}</details></li>`).join("");

  document.querySelectorAll("[data-study]").forEach(input=>input.addEventListener("change",()=>{
    const section=input.closest(".study-section"),type=input.dataset.study;
    section.classList.toggle(`hide-${type}`,!input.checked);
    section.querySelectorAll(`.study-${type}`).forEach(element=>{
      if(input.checked)element.removeAttribute("aria-hidden");else element.setAttribute("aria-hidden","true");
    });
  }));
  const sidebar=$("#lesson-sidebar"),panelToggle=$("#lesson-panel-toggle");
  function setPanel(open){
    document.documentElement.classList.toggle("lessons-hidden",!open);sidebar.inert=!open;
    panelToggle.setAttribute("aria-expanded",String(open));panelToggle.querySelector(".toggle-label").textContent=open?"Hide lessons":"Show lessons";
    try{localStorage.setItem("lesson-panel-open",String(open));}catch{}
  }
  let open=true;try{open=localStorage.getItem("lesson-panel-open")!=="false";}catch{}
  setPanel(open);panelToggle.addEventListener("click",()=>setPanel(panelToggle.getAttribute("aria-expanded")!=="true"));

  const player=new Audio();player.preload="none";
  let session=null,generation=0;
  function markLine(id){document.querySelectorAll("[data-line]").forEach(line=>line.classList.toggle("is-playing",line.dataset.line===id));}
  function setPlayingUI(playing){
    if(!session)return;
    session.button.classList.toggle("is-playing",playing);session.button.setAttribute("aria-pressed",String(playing));
    session.button.setAttribute("aria-label",`${playing?"Pause":"Play"} recording: ${session.label}`);
    const span=session.button.querySelector("span");if(span)span.textContent=playing?"Pause dialogue":"Play whole dialogue";
  }
  function stop(){
    generation++;player.onloadedmetadata=null;player.pause();
    if(session){setPlayingUI(false);session=null;}
    markLine(null);
  }
  function fail(){stop();feedback.textContent="This recording could not be played. Please try again.";}
  function playItem(index){
    if(!session)return;
    const token=++generation;session.index=index;
    const clip=session.queue[index];
    player.pause();player.src=clip.src;markLine(clip.dialogue?null:clip.id);
    player.onloadedmetadata=()=>{
      if(!session||token!==generation)return;
      if(clip.start>0)player.currentTime=clip.start;
      player.play().then(()=>{if(session&&token===generation){setPlayingUI(true);feedback.textContent=`Playing ${session.label}.`;}}).catch(error=>{if(token===generation&&error.name!=="AbortError")fail();});
    };
    player.load();
  }
  function next(){
    if(!session)return;
    if(session.index+1<session.queue.length)playItem(session.index+1);
    else{stop();feedback.textContent="Recording finished.";}
  }
  player.addEventListener("timeupdate",()=>{
    if(!session)return;
    const clip=session.queue[session.index];
    if(clip.end!==undefined&&player.currentTime>=clip.end){next();return;}
    if(clip.dialogue){
      const index=clip.cues.findIndex(cue=>cue&&Number.isFinite(cue.start)&&Number.isFinite(cue.end)&&player.currentTime>=cue.start&&player.currentTime<cue.end);
      markLine(index>=0?clip.dialogue.lines[index]?.id:null);
    }
  });
  player.addEventListener("ended",next);player.addEventListener("error",()=>{if(session)fail();});
  document.addEventListener("click",event=>{
    const button=event.target.closest("[data-clip],[data-dialogue]");if(!button||button.disabled)return;
    if(session?.button===button){
      if(player.paused){fullAudio.pause();const token=generation;player.play().then(()=>{if(session&&generation===token){setPlayingUI(true);feedback.textContent=`Playing ${session.label}.`;}}).catch(fail);}
      else{player.pause();setPlayingUI(false);feedback.textContent="Recording paused.";}
      return;
    }
    stop();fullAudio.pause();
    const queue=button.dataset.dialogue?getDialogueQueue(button.dataset.dialogue):[{...getClip(button.dataset.clip),id:button.dataset.clip}];
    if(!queue.length||!queue[0].src)return;
    session={button,queue,index:0,label:button.dataset.label};playItem(0);
  });
  const courseRecording=normalizeClip(config.fullLesson);
  if(courseRecording){
    fullAudio.src=courseRecording.src;fullAudio.hidden=false;$("#full-audio-status").textContent="Full lesson recording";
    fullAudio.addEventListener("play",()=>{stop();feedback.textContent="Playing the full lesson.";});
    fullAudio.addEventListener("error",()=>{$("#full-audio-status").textContent="The lesson recording could not be loaded. Please try again.";});
  }
  if([...data.words,...data.countries].every(word=>getClip(word.id)))$("#vocabulary .recording-note").hidden=true;
  if(data.dialogues.every(d=>getDialogueQueue(d.id).length&&d.lines.every(line=>getClip(line.id))))$("#dialogues .recording-note").hidden=true;
  window.addEventListener("pagehide",()=>{stop();fullAudio.pause();});
})();
