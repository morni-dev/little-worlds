import {describe,it,expect} from 'vitest';
import {accent,initialDesign,makeBrief,normalizeHex} from './model';
describe('design model',()=>{
 it('uses original mint theme and user sections',()=>{
   const brief=makeBrief(initialDesign,[]);
   expect(brief).toContain('Sea glass');
   expect(brief).toContain('About, Work, Notes');
   expect(brief).toContain('A Corner of Curiosity');
 });
 it('changes the accent independently from the palette',()=>{
   const d={...initialDesign,palette:'cream' as const,accentOverride:'#508DCE'};
   expect(accent(d)).toBe('#508DCE');
   expect(makeBrief(d,[])).toContain('Warm sand; background #FFF9F1; accent #508DCE');
 });
 it('normalizes custom colors and rejects incomplete colors',()=>{
   expect(normalizeHex('a5a0c4')).toBe('#A5A0C4');
   expect(normalizeHex('#z10000')).toBeNull();
 });
 it('includes chosen resources and optional requirements',()=>{
   const brief=makeBrief({...initialDesign,reference:'Expandable project cards'},['framer','reactbits']);
   expect(brief).toContain('Framer Gallery');
   expect(brief).toContain('React Bits');
   expect(brief).not.toContain('Thrine');
   expect(brief).toContain('Expandable project cards');
 });
});
