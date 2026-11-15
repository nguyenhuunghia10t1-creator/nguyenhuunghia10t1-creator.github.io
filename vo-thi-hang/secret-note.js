import {createParticleLetter} from './particle-letter.js?v=20261013-garden1';

// The caller supplies decrypted text from memory. No private copy belongs here.
export function createSecretNote({root,canvas,copy,close,reducedMotion=false,onClose=()=>{}}) {
  let active=false, effect=null, generation=0;
  const hide=()=>{
    if(!active)return;
    active=false;generation++;
    effect?.stop();root.hidden=true;root.dataset.phase='idle';
    copy.replaceChildren();onClose();
  };
  const native=text=>{
    copy.replaceChildren();
    const paragraph=document.createElement('p');
    paragraph.className='secret-native';paragraph.textContent=text.normalize('NFC');
    copy.append(paragraph);copy.style.opacity='1';root.dataset.phase='reading';
  };
  let currentText='';
  try{
    effect=createParticleLetter({canvas,copy,reducedMotion,readDurationMs:7000,
      onComplete:hide,onPhase:({phase})=>{root.dataset.phase=phase;},
      onError:()=>{if(active)native(currentText);}});
  }catch{/* Native text and the close control remain usable without canvas. */}
  close.addEventListener('click',hide);
  const escape=event=>{if(active&&event.key==='Escape'){event.preventDefault();hide();}};
  document.addEventListener('keydown',escape);
  return {
    async show(text){
      if(typeof text!=='string'||!text.trim())return;
      currentText=text;active=true;root.hidden=false;
      const token=++generation;
      close.focus({preventScroll:true});
      if(!effect){native(text);return;}
      try{await effect.start(text);}catch{if(active&&token===generation)native(text);}
    },
    hide,
    setReducedMotion(value){effect?.setReducedMotion(value);},
    getState(){return {open:active,phase:root.dataset.phase||'idle'};},
    dispose(){hide();effect?.dispose();document.removeEventListener('keydown',escape);close.removeEventListener('click',hide);currentText='';}
  };
}
