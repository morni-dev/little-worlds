export const layouts = {
  editorial: {name:'Editorial portfolio',layout:'Use a considered grid, a strong focal point, clear typography, and generous negative space.',caption:'Editorial: one strong visual focal point, with projects arranged in a clear hierarchy.'},
  playful: {name:'Playful exploration',layout:'Turn sections into discoverable, clickable objects with meaningful feedback. Avoid distracting engagement gimmicks.',caption:'Playful: each project is a doorway. Try clicking a little card below.'},
  journal: {name:'Conversational journal',layout:'Use dated, conversational entries to connect personal experiences, projects, and discoveries.',caption:'Journal: tell your story as a natural conversation that unfolds over time.'}
} as const;
export const palettes = {
  mint: {name:'Sea glass',hex:'#80B6AD',bg:'#FCFEFC',ink:'#254C46',button:'#8eada9'},
  cream: {name:'Warm sand',hex:'#B88E6D',bg:'#FFF9F1',ink:'#644C3A',button:'#c7a482'},
  lilac: {name:'Soft lilac',hex:'#A5A0C4',bg:'#FBF9FF',ink:'#4D496B',button:'#a5a3bd'},
  ink: {name:'Forest ink',hex:'#9ABFB2',bg:'#243B35',ink:'#F2F6ED',button:'#34514a'}
} as const;
export const resources = {
  framer:{name:'Framer Gallery',url:'https://www.framer.com/community/gallery/',tip:'Study page hierarchy, typography, layout and rhythm from a few suitable sites.'},
  awwwards:{name:'Awwwards',url:'https://www.awwwards.com/',tip:'Look at purposeful creative interactions and scroll storytelling; do not clone original sites.'},
  recent:{name:'Recent',url:'https://recent.design/websites',tip:'Collect a cohesive moodboard and identify repeated details in typography, color and composition.'},
  thrine:{name:'Thrine',url:'https://thrine.app/',tip:'Consider an editable 3D scene only if it makes the content clearer. Check the template and embed license.'},
  reactbits:{name:'React Bits',url:'https://reactbits.dev/',tip:'Inspect live component previews; adapt a suitable animation only if compatible with the chosen stack, and check license terms.'}
} as const;
export type Layout = keyof typeof layouts;
export type Palette = keyof typeof palettes;
export type ResourceKey = keyof typeof resources;
export type Device = 'desktop'|'mobile';
export const sectionOptions=['About','Work','Notes','Contact','Inspiration','Timeline'] as const;
export type Section = typeof sectionOptions[number];
export interface Design {
  name:string; identity:string; purpose:string; layout:Layout; palette:Palette;
  accentOverride:string|null; sections:Section[]; motion:string; reference:string;
}
export const initialDesign:Design = {
  name:'A Corner of Curiosity',
  identity:'I collect ideas, find beauty in the everyday, and make things out of curiosity.',
  purpose:'Portfolio',layout:'editorial',palette:'mint',accentOverride:null,
  sections:['About','Work','Notes'],motion:'Gentle fades and movement',reference:''
};
export const accents = [
  ['Sea glass','#80B6AD'],['Powder blue','#7EA9D6'],['Butter yellow','#E9C66B'],['Dusty rose','#D990AD'],['Sage green','#99AD84'],['Apricot','#ECA57F'],['Slate blue','#8B9CB3'],['Lilac','#A5A0C4'],['Terracotta','#B47458'],['Deep teal','#406D67']
] as const;
export const accent = (design:Design) => design.accentOverride || palettes[design.palette].hex;
export function normalizeHex(value:string):string|null{
  const v=value.trim().replace(/^#?/,'#');
  return /^#[0-9a-f]{6}$/i.test(v) ? v.toUpperCase() : null;
}
export function accentText(hex:string){
  const rgb=hex.slice(1).match(/.{2}/g)!.map(x=>parseInt(x,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
  return (.2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2])>.179?'#1D2725':'#FFFFFF';
}
export function makeBrief(d:Design, selected:ResourceKey[]){
  const name=d.name.trim()||'My personal website', identity=d.identity.trim()||'I will supply personal details later.', c=palettes[d.palette];
  const reference = d.layout==='editorial'?'Trevor Noah’s editorial organization https://www.trevornoah.com/':d.layout==='playful'?'Nate Parrott’s playful exploration https://nateparrott.com/':'Sasi’s conversational timeline https://sasi.codes/';
  const chosen=Object.keys(resources).filter((key):key is ResourceKey=>selected.includes(key as ResourceKey)).map(key=>resources[key]);
  return [
    'Design and implement a real, functional personal website using Codex or a coding assistant available to me. Do not stop at a static mockup or a description.',
    '', 'SITE PURPOSE','Name: '+name,'Purpose: '+d.purpose,'Personal voice and content: '+identity,
    '', 'ART DIRECTION','Layout: '+layouts[d.layout].name+'. '+layouts[d.layout].layout,
    'Palette: '+c.name+'; background '+c.bg+'; accent '+accent(d)+'; text '+c.ink+'. Maintain accessible contrast.',
    'Keep a clear focal point, consistent typographic hierarchy and generous breathing room. Avoid generic cards, oversized headings, decorative gradients, and distracting effects.',
    'Reference: '+reference+'. Learn from structure and interaction; do not reproduce their original designs.',
    '', 'FUNCTIONAL REQUIREMENTS','Include: '+(d.sections.length?d.sections.join(', '):'a concise personal homepage')+'.',
    'Interaction: '+d.motion+'. Support keyboard navigation, mobile layouts, and reduced motion.',
    'Use only my supplied or licensed assets. If none are available, use original, replaceable visual placeholders. Never invent personal accomplishments.',
    '', 'WORKFLOW','If installed, read $design-taste-frontend and $pinterest. Compare a few Pinterest references and translate observations into specific design choices. Build a responsive website.',
    'Test every navigation element, button, and editable interaction at desktop and mobile sizes. Fix overflow and errors. Prepare a local or private hosted preview (Sites if available) and provide the result for my review; do not make it public without asking.',
    chosen.length?'\nCURATED DESIGN REFERENCES\n'+chosen.map(r=>'- '+r.name+' ('+r.url+'): '+r.tip).join('\n')+'\nBorrow principles, not entire designs. Use authorized assets and support reduced motion.':'',
    d.reference.trim()?'\nADDITIONAL REFERENCES / REQUIREMENTS\n'+d.reference.trim():''
  ].join('\n');
}
