// @vitest-environment jsdom
import {afterEach,beforeEach,describe,expect,it,vi} from 'vitest';
import {cleanup,fireEvent,render,screen,within,waitFor} from '@testing-library/react';
import {App} from './App';

beforeEach(()=>{
  localStorage.clear();
  Object.defineProperty(window,'matchMedia',{configurable:true,value:vi.fn(()=>({matches:true,addListener:vi.fn(),removeListener:vi.fn()}))});
});
afterEach(()=>{cleanup();vi.restoreAllMocks();});
const output=()=>document.getElementById('output') as HTMLTextAreaElement;
const preview=()=>document.getElementById('preview')!;
describe('Little Worlds interactive application',()=>{
  it('loads original default and updates real preview as the user types',()=>{
    render(<App/>);
    expect(preview().className).toContain('theme-mint');
    fireEvent.change(screen.getByLabelText('Site name'),{target:{value:'My Little World'}});
    fireEvent.change(screen.getByLabelText('Your story'),{target:{value:'A home for my projects'}});
    expect(within(preview()).getByRole('heading',{name:'My Little World'})).not.toBeNull();
    expect(within(preview()).getByText('A home for my projects')).not.toBeNull();
    expect(output().value).toContain('My Little World');
  });
  it('changes layout, palette, independent color and mobile preview',()=>{
    render(<App/>);
    fireEvent.click(screen.getByRole('button',{name:'Playful'}));
    fireEvent.click(screen.getByRole('button',{name:'Warm sand'}));
    fireEvent.click(screen.getByRole('button',{name:'Powder blue · #7EA9D6'}));
    expect(preview().className).toContain('layout-playful');
    expect(preview().className).toContain('theme-cream');
    expect(preview().style.getPropertyValue('--paccent')).toBe('#7EA9D6');
    expect(output().value).toContain('Warm sand; background #FFF9F1; accent #7EA9D6');
    const input=screen.getByLabelText('Custom hex color');
    fireEvent.change(input,{target:{value:'508dce'}});
    fireEvent.keyDown(input,{key:'Enter'});
    expect(preview().style.getPropertyValue('--paccent')).toBe('#508DCE');
    fireEvent.click(screen.getByRole('button',{name:'Mobile'}));
    expect(preview().className).toContain('mobile');
    fireEvent.click(screen.getByRole('button',{name:'Reset'}));
    expect(preview().style.getPropertyValue('--paccent')).toBe('#B88E6D');
  });
  it('adds selected sections and interactive card responses',()=>{
    render(<App/>);
    fireEvent.click(screen.getByRole('checkbox',{name:'Inspiration'}));
    expect(within(preview()).getAllByRole('button')).toHaveLength(4);
    fireEvent.click(within(preview()).getByRole('button',{name:'Inspiration Explore'}));
    expect(within(preview()).getByText(/Inspiration — replace/)).not.toBeNull();
    expect(output().value).toContain('About, Work, Notes, Inspiration');
  });
  it('updates reference selection but does not overwrite manual prompt edits',()=>{
    render(<App/>);
    fireEvent.click(document.querySelector('[data-resource="framer"]')!);
    expect(output().value).toContain('Framer Gallery');
    fireEvent.change(output(),{target:{value:'My custom text'}});
    fireEvent.change(screen.getByLabelText('Extra references or requirements (optional)'),{target:{value:'Expandable cards'}});
    fireEvent.click(document.querySelector('[data-resource="reactbits"]')!);
    expect(output().value).toBe('My custom text');
    fireEvent.click(screen.getByRole('button',{name:'Regenerate'}));
    expect(output().value).toContain('Expandable cards');
    expect(output().value).toContain('React Bits');
  });
  it('copies and downloads generated prompt',async()=>{
    const writeText=vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText}});
    Object.defineProperty(URL,'createObjectURL',{configurable:true,value:vi.fn(()=> 'blob:little-worlds')});
    Object.defineProperty(URL,'revokeObjectURL',{configurable:true,value:vi.fn()});
    const click=vi.spyOn(HTMLAnchorElement.prototype,'click').mockImplementation(()=>{});
    render(<App/>);
    fireEvent.click(screen.getByRole('button',{name:'Copy brief'}));
    await waitFor(()=>expect(writeText).toHaveBeenCalledWith(output().value));
    await screen.findByText('Copied! Paste your brief into Codex.');
    fireEvent.click(screen.getByRole('button',{name:'Download .txt'}));
    expect(click).toHaveBeenCalled();
  });
  it('persists checklist locally',()=>{
    const {unmount}=render(<App/>);
    fireEvent.click(document.querySelector('[data-review="mobile"]')!);
    expect(document.getElementById('complete-count')?.textContent).toBe('1 / 5');
    unmount();render(<App/>);
    expect((document.querySelector('[data-review="mobile"]') as HTMLInputElement).checked).toBe(true);
  });
});
