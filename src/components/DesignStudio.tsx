import {useEffect,useRef,useState,type CSSProperties} from 'react';
import {accent,accentText,accents,layouts,normalizeHex,palettes,sectionOptions,type Design,type Device,type Layout,type Palette,type Section} from '../model';

const layoutNames:Record<Layout,string>={editorial:'Editorial',playful:'Playful',journal:'Journal'};
const layoutMarks:Record<Layout,React.ReactNode>={
  editorial:<span className="mini-editorial"><i/><b/><small/></span>,
  playful:<span className="mini-playful"><i/><i/><i/><i/></span>,
  journal:<span className="mini-journal"><i/><i/><i/></span>
};
function Preview({design,device}:{design:Design;device:Device}){
  const [detail,setDetail]=useState<Section|null>(null);
  const box=useRef<HTMLDivElement>(null);
  useEffect(()=>setDetail(null),[design.name,design.identity,design.layout,design.sections,design.palette,design.accentOverride,device]);
  useEffect(()=>{
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches) box.current?.animate?.([{opacity:.72,transform:'translateY(5px) scale(.99)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:320,easing:'cubic-bezier(.2,.7,.2,1)'});
  },[design.layout,design.palette]);
  const name=design.name.trim()||'My personal website';
  const identity=design.identity.trim()||'A space for my work and ideas.';
  const activeAccent=accent(design);
  return <div ref={box} id="preview" className={'preview-window theme-'+design.palette+' layout-'+design.layout+(device==='mobile'?' mobile':'')} style={{'--paccent':activeAccent,'--paccentText':accentText(activeAccent)} as CSSProperties} aria-label="Live website preview">
    <div className="pv-bar"><i/><i/><i/><span>my personal website</span></div>
    <div className="pv-content">
      <div className="pv-nav"><b>{name}</b><div>{design.sections.map(s=><a key={s} href="#preview" onClick={e=>{e.preventDefault();setDetail(s);}}>{s}</a>)}</div></div>
      <div className="pv-hero motion-in"><div><h3>{name}</h3><p>{identity}</p></div><div className="pv-visual"><img src={import.meta.env.BASE_URL+'fern.png'} alt="Fern specimen, example artwork"/></div></div>
      <div className="pv-items">{design.sections.map(s=><button key={s} type="button" className="pv-tile" onClick={()=>setDetail(s)}><b>{s}</b><small>{design.layout==='journal'?'A little entry':'Explore'}</small></button>)}{!design.sections.length&&<p className="pv-detail">Choose a section to add navigation and content.</p>}</div>
      <p className="pv-detail" aria-live="polite">{detail?detail+' — replace this example with your own real content when you build your site.':'Try clicking a navigation item or project card.'}</p>
    </div>
  </div>
}
export function DesignStudio({design,onChange}:{design:Design;onChange:(changes:Partial<Design>)=>void}){
  const [device,setDevice]=useState<Device>('desktop');
  const activeAccent=accent(design);
  const [hex,setHex]=useState(activeAccent);
  const [error,setError]=useState('');
  useEffect(()=>{setHex(activeAccent);setError('');},[activeAccent]);
  function acceptHex(){const normalized=normalizeHex(hex);if(normalized){if(normalized!==activeAccent)onChange({accentOverride:normalized});setHex(normalized);setError('');}else{setHex(activeAccent);setError('Enter a six-digit hex color, e.g. #80B6AD.');}}
  function toggleSection(section:Section){onChange({sections:sectionOptions.filter(s=>s===section?!design.sections.includes(s):design.sections.includes(s))});}
  return <section className="studio wrap" id="atelier">
    <div className="section-head"><div><p className="section-kicker">The design studio</p><h2>Find the shape<br/>of your little world.</h2></div><p>Choose how you want to express yourself. See your design change as you make each choice.</p></div>
    <div className="studio-layout"><div className="form-panel">
      <label className="field-title" htmlFor="name">Site name</label><input id="name" maxLength={35} value={design.name} placeholder="e.g. A Corner of Curiosity" onChange={e=>onChange({name:e.target.value})}/>
      <label className="field-title" htmlFor="identity">Your story</label><textarea id="identity" rows={3} maxLength={280} value={design.identity} placeholder="Your interests, projects, and the ideas you want to share" onChange={e=>onChange({identity:e.target.value})}/>
      <label className="field-title" htmlFor="purpose">Purpose</label><select id="purpose" value={design.purpose} onChange={e=>onChange({purpose:e.target.value})}><option value="Portfolio">Portfolio — show my work</option><option value="Blog">Blog — collect my thoughts</option><option value="Homepage">Homepage — introduce myself</option><option value="Lab">Lab — share experiments</option></select>
      <fieldset><legend>Layout</legend><div className="style-options">{(Object.keys(layouts) as Layout[]).map(k=><button key={k} type="button" data-style={k} aria-pressed={design.layout===k} onClick={()=>onChange({layout:k})}>{layoutMarks[k]}{layoutNames[k]}</button>)}</div></fieldset>
      <fieldset><legend>Palette</legend><div className="colors">{(Object.keys(palettes) as Palette[]).map(k=><button key={k} type="button" data-color={k} aria-label={palettes[k].name} aria-pressed={design.palette===k} style={{'--swatch':palettes[k].button} as CSSProperties} onClick={()=>onChange({palette:k})}/>)}</div><span id="color-label">{palettes[design.palette].name}</span></fieldset>
      <fieldset className="accent-field"><legend>Accent color</legend><p className="accent-help">Choose a single accent without changing your palette or layout.</p>
      <div className="accent-swatches" aria-label="Accent colors">{accents.map(([name,color])=><button key={color} type="button" data-accent={color} aria-label={name+' · '+color} title={name+' · '+color} aria-pressed={design.accentOverride===color} style={{'--swatch':color} as CSSProperties} onClick={()=>onChange({accentOverride:color})}/>)}</div>
      <div className="custom-accent"><label htmlFor="accent-picker" className="custom-picker-label"><input type="color" id="accent-picker" value={activeAccent.toLowerCase()} aria-label="Choose a custom accent color" onChange={e=>onChange({accentOverride:e.target.value.toUpperCase()})}/><span>Custom</span></label><label className="sr" htmlFor="accent-hex">Custom hex color</label><input type="text" id="accent-hex" maxLength={7} value={hex} placeholder="#80B6AD" pattern="#[0-9A-Fa-f]{6}" onChange={e=>setHex(e.target.value)} onBlur={acceptHex} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();acceptHex();}}}/><button type="button" id="reset-accent" onClick={()=>{onChange({accentOverride:null});setHex(palettes[design.palette].hex);setError('');}}>Reset</button></div>
      <p id="accent-status" className="accent-current" aria-live="polite">{error||(design.accentOverride?'Custom accent':'Using palette accent')+' · '+activeAccent}</p></fieldset>
      <fieldset><legend>Pages and sections</legend><div className="checks">{sectionOptions.map(s=><label key={s}><input type="checkbox" value={s} checked={design.sections.includes(s)} onChange={()=>toggleSection(s)}/> {s}</label>)}</div></fieldset>
      <label className="field-title" htmlFor="motion">Interaction</label><select id="motion" value={design.motion} onChange={e=>onChange({motion:e.target.value})}><option value="Gentle fades and movement">Gentle fades</option><option value="Explorable cards with clear feedback">Click to explore</option><option value="Reveal on scroll without interrupting reading">Reveal on scroll</option><option value="Static-first, no required animation">Quiet and static</option></select>
      <a href="#prompt" className="button full">Create my design brief</a>
    </div>
    <div className="preview-panel"><div className="preview-label"><span>LIVE PREVIEW</span><div className="device-switch">{(['desktop','mobile'] as Device[]).map(d=><button key={d} data-device={d} aria-pressed={device===d} onClick={()=>setDevice(d)}>{d==='desktop'?'Desktop':'Mobile'}</button>)}</div></div><div className="preview-canvas"><Preview design={design} device={device}/></div><p id="preview-caption" className="caption">{layouts[design.layout].caption}</p></div></div>
  </section>;
}
