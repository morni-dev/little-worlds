import {useRef,useState} from 'react';
import type {Design} from '../model';
export function PromptWorkshop({design,onChange,output,onEdit,onRegenerate}:{design:Design;onChange:(changes:Partial<Design>)=>void;output:string;onEdit:(value:string)=>void;onRegenerate:()=>void}){
  const [status,setStatus]=useState('');
  const textarea=useRef<HTMLTextAreaElement>(null);
  async function copy(){
    try{await navigator.clipboard.writeText(output);setStatus('Copied! Paste your brief into Codex.');}
    catch{textarea.current?.focus();textarea.current?.select();try{setStatus(document.execCommand('copy')?'Copied.':'Text selected. Press Ctrl+C or long-press to copy.');}catch{setStatus('Text selected. Press Ctrl+C or long-press to copy.');}}
  }
  function download(){
    const url=URL.createObjectURL(new Blob([output],{type:'text/plain;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='my-personal-website-brief.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);setStatus('Your brief is ready to download.');
  }
  return <section className="prompt-section wrap" id="prompt"><div><p className="section-kicker">The prompt workshop</p><h2>A clearer brief.<br/>A more personal result.</h2><p>Your choices become a detailed design brief. Edit the result, then copy it into Codex. This generator runs locally in your browser.</p><label className="field-title" htmlFor="reference">Extra references or requirements (optional)</label><textarea id="reference" rows={3} placeholder="e.g. a pale blue poster on Pinterest; no glass effects; expandable project cards." value={design.reference} onChange={e=>onChange({reference:e.target.value})}/><div className="prompt-actions"><button id="generate" className="button" onClick={()=>{onRegenerate();setStatus('Your brief has been updated.');}}>Regenerate</button><button id="copy" className="outline" onClick={copy}>Copy brief</button></div><p className="status" id="status" aria-live="polite">{status}</p></div><div className="prompt-sheet"><div className="sheet-head"><span>YOUR DESIGN BRIEF</span><span>Editable</span></div><label className="sr" htmlFor="output">Generated Codex brief</label><textarea ref={textarea} id="output" rows={16} spellCheck={false} value={output} onChange={e=>{onEdit(e.target.value);setStatus('Your edits are preserved. Regenerate to replace them.');}}/><button id="download" className="download" onClick={download}>Download .txt</button></div></section>
}
