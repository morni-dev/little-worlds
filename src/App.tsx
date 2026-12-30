import {useEffect,useState} from 'react';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {ReferenceGallery} from './components/ReferenceGallery';
import {Inspiration} from './components/Inspiration';
import {ResourceLibrary} from './components/ResourceLibrary';
import {DesignStudio} from './components/DesignStudio';
import {PromptWorkshop} from './components/PromptWorkshop';
import {Guide} from './components/Guide';
import {Checklist} from './components/Checklist';
import {Closing} from './components/Closing';
import {Footer} from './components/Footer';
import {initialDesign,makeBrief,type Design,type Layout,type ResourceKey} from './model';

function useMotion(){
  useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const targets=[...document.querySelectorAll('.manifesto > div,.section-head,.case-grid,.inspiration-layout > div,.resource-grid,.resource-bottom,.studio-layout,.prompt-section > div,.steps,.checklist > div,.closing .wrap')];
    const toy=document.querySelector('.case-art.playful');
    if(!('IntersectionObserver'in window)){toy?.classList.add('tiles-in');return;}
    const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('reveal-in');observer.unobserve(entry.target);}});},{threshold:.08,rootMargin:'0px 0px -25px 0px'});
    targets.forEach(node=>{if(node.getBoundingClientRect().top>=innerHeight*.95){node.classList.add('reveal-ready');observer.observe(node);}});
    const playful=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){toy?.classList.add('tiles-in');playful.disconnect();}},{threshold:.35});
    if(toy)playful.observe(toy);
    return ()=>{observer.disconnect();playful.disconnect();};
  },[]);
}

export function App(){
  const [design,setDesign]=useState<Design>(initialDesign);
  const [selected,setSelected]=useState<ResourceKey[]>([]);
  const [edited,setEdited]=useState<string|null>(null);
  useMotion();
  const update=(changes:Partial<Design>)=>setDesign(prev=>({...prev,...changes}));
  const chooseLayout=(layout:Layout)=>{
    update({layout});requestAnimationFrame(()=>{document.getElementById('atelier')?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});document.querySelector<HTMLButtonElement>('[data-style="'+layout+'"]')?.focus({preventScroll:true});});
  }
  const toggleResource=(key:ResourceKey)=>setSelected(prev=>prev.includes(key)?prev.filter(x=>x!==key):[...prev,key]);
  return <><Header/><main id="top"><Hero/><ReferenceGallery onSelect={chooseLayout}/><Inspiration/><ResourceLibrary selected={selected} dirty={edited!==null} onToggle={toggleResource}/><DesignStudio design={design} onChange={update}/><PromptWorkshop design={design} onChange={update} output={edited??makeBrief(design,selected)} onEdit={setEdited} onRegenerate={()=>setEdited(null)}/><Guide/><Checklist/><Closing/></main><Footer/></>;
}
