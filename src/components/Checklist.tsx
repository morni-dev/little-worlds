import {useEffect,useState} from 'react';
const items=[
  ['purpose','Within three seconds, I know whose site this is and what I can find.'],
  ['focus','Each section has a clear focal point that the headline does not overpower.'],
  ['mobile','It is easy to read and tap on mobile, without horizontal scrolling.'],
  ['motion','Motion supports understanding; the site still works without animation.'],
  ['privacy','All imagery is licensed or original, and private details stay private.']
] as const;
const STORAGE='little-worlds-checklist-v1';
function loadChecks():boolean[]{try{const val=JSON.parse(localStorage.getItem(STORAGE)||'[]');return items.map((_,i)=>Array.isArray(val)&&val[i]===true);}catch{return items.map(()=>false);}}
export function Checklist(){
  const [checks,setChecks]=useState(loadChecks);
  useEffect(()=>{try{localStorage.setItem(STORAGE,JSON.stringify(checks));}catch{}},[checks]);
  const count=checks.filter(Boolean).length;
  return <section className="checklist wrap"><div><p className="section-kicker">Before you publish</p><h2>A final look with fresh eyes.</h2><p>Five practical checks for a thoughtful website. Your checklist is saved in this browser only.</p></div><div className="checklist-items">{items.map(([key,label],i)=><label key={key}><input type="checkbox" data-review={key} checked={checks[i]} onChange={()=>setChecks(prev=>prev.map((v,j)=>i===j?!v:v))}/> {label}</label>)}<div className="progress"><span id="complete-count">{count} / {items.length}</span><i><b id="progress-bar" style={{width:count/items.length*100+'%'}}/></i></div></div></section>
}
