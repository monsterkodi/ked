var dna, DROPS, flips, HELIX, rain, SCRIPTS, wave, WAVE

import flip from "./flip.js"

SCRIPTS = [[0x1000,0x1020],[0x0c15,0x0c39],[0x0b15,0x0b39],[0x0d9a,0x0dc6]]
DROPS = [{div:1,tail:2},{div:2,tail:1},{div:3,tail:0}]
WAVE = {period:12,strands:[{dir:1,gap:8,phase:0,trail:4}]}
HELIX = {period:12,strands:[{dir:1,gap:8,phase:0,trail:4},{dir:1,gap:8,phase:Math.PI,trail:4}]}
wave = flip.bake(12,8,function (f, i)
{
    return flip.track(WAVE,f,i)
})
dna = flip.bake(12,8,function (f, i)
{
    return flip.track(HELIX,f,i)
})
rain = flip.bake(3,40,function (f, s)
{
    return flip.rain(f,s,DROPS)
})
flips = {equalizer:{render:'equalizer',glyph:{seq:'▁▂▃▄▅▆▇█'},color:{seq:['tail','tail','tail','body','body','body','head','head'],order:'clamp'}},tide:{render:'tide',glyph:{seq:' ▏▎▍▌▋▊▉█'}},crazy:{glyph:{seq:SCRIPTS,filter:/^[\p{L}\p{So}]$/u,order:'random',speed:0.25,phase:1,pick:24},color:{seq:['head','body'],by:'edge',order:'clamp'}},wave:{glyph:{seq:wave.glyph,pick:'cell'},color:{seq:wave.level,pick:'cell'}},dna:{glyph:{seq:dna.glyph,pick:'cell'},color:{seq:dna.level,pick:'cell'}},rain:{glyph:{seq:rain.glyph[0],speed:[0.75,1],phase:'random'},color:{seq:rain.level,speed:[0.75,1],phase:'random',pick:'round'}},wag:{glyph:{seq:['ᘎᘏ','ᘚᘛ','ᘜᘝ','ᘞᘟᘠ','ᘗᘘᘙ'],pick:'cell',order:'flipflop',speed:0.25,phase:'random'},color:{seq:['head','body'],by:'edge',order:'clamp'}},geez:{glyph:{seq:['ዠዡዢዣዤዥዦዧ','ተቱቲታቴትቶ','ቸቹቺቻቼቿቾ'],pick:'cell',order:'flipflop',speed:0.3,phase:'random'},color:{seq:['head','body','tail'],fade:4,order:'flipflop',speed:0.3,phase:'random'}},orbit:{glyph:{seq:'⊕⊗⊛⊝⊜⊘⊖',speed:0.2,phase:1},color:{seq:['head','body'],by:'edge',order:'clamp'}},ember:{glyph:{seq:'✳'},color:{seq:['head','tail'],fade:12,order:'flipflop',phase:2}}}
export default flips;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmxpcHMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvZmxpcHMua29kZSJdLCJtYXBwaW5ncyI6Ijs7T0FBTSxXQUFBOztBQUVOLFlBQVksT0FBTyxTQUFTLE9BQU8sU0FBUyxPQUFPLFNBQVMsT0FBTztBQUNuRSxVQUFZLElBQUksRUFBRSxLQUFLLElBQUksSUFBSSxFQUFFLEtBQUssSUFBSSxJQUFJLEVBQUUsS0FBSztBQUNyRCxRQUFVLE9BQU8sR0FBRyxVQUFVLElBQUksRUFBRSxJQUFJLEVBQUUsTUFBTSxFQUFFLE1BQU07QUFDeEQsU0FBVSxPQUFPLEdBQUcsVUFBVSxJQUFJLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxNQUFNLElBQUksSUFBSSxFQUFFLElBQUksRUFBRSxNQUFNLEtBQUssR0FBRyxNQUFNO0FBRTVGLE9BQU8sS0FBSyxLQUFLLEdBQUcsWUFBSSxHQUFFOztXQUFNLEtBQUssTUFBTSxLQUFLLEVBQUU7O0FBQ2xELE1BQU8sS0FBSyxLQUFLLEdBQUcsWUFBSSxHQUFFOztXQUFNLEtBQUssTUFBTSxNQUFNLEVBQUU7O0FBQ25ELE9BQU8sS0FBSyxLQUFLLEVBQUcsYUFBSSxHQUFFOztXQUFNLEtBQUssS0FBSyxFQUFFLEVBQUU7O0FBRTlDLFNBRUksV0FDSSxPQUFRLFlBQ1IsT0FBUSxJQUFJLFlBQ1osT0FBUSxLQUFLLE9BQU8sT0FBTyxPQUFPLE9BQU8sT0FBTyxPQUFPLE9BQU8sUUFBUSxNQUFNLFVBRWhGLE1BQ0ksT0FBUSxPQUNSLE9BQVEsSUFBSSxjQUVoQixPQUNJLE9BQVEsSUFBSSxRQUFRLE9BQU8sbUJBQW1CLE1BQU0sU0FBUyxNQUFNLEtBQUssTUFBTSxFQUFFLEtBQUssSUFDckYsT0FBUSxLQUFLLE9BQU8sUUFBUSxHQUFHLE9BQU8sTUFBTSxVQUVoRCxNQUNJLE9BQVEsSUFBSSxLQUFLLE1BQU0sS0FBSyxRQUM1QixPQUFRLElBQUksS0FBSyxNQUFNLEtBQUssU0FFaEMsS0FDSSxPQUFRLElBQUksSUFBSSxNQUFNLEtBQUssUUFDM0IsT0FBUSxJQUFJLElBQUksTUFBTSxLQUFLLFNBRS9CLE1BQ0ksT0FBUSxJQUFJLEtBQUssTUFBTSxHQUFHLE9BQU8sS0FBSyxHQUFHLE1BQU0sVUFDL0MsT0FBUSxJQUFJLEtBQUssTUFBUyxPQUFPLEtBQUssR0FBRyxNQUFNLFNBQVMsS0FBSyxVQUVqRSxLQUNJLE9BQVEsS0FBSyxLQUFLLEtBQUssS0FBSyxNQUFNLE9BQU8sS0FBSyxPQUFPLE1BQU0sV0FBVyxNQUFNLEtBQUssTUFBTSxVQUN2RixPQUFRLEtBQUssT0FBTyxRQUFRLEdBQUcsT0FBTyxNQUFNLFVBRWhELE1BQ0ksT0FBUSxLQUFLLFdBQVcsVUFBVSxXQUFXLEtBQUssT0FBTyxNQUFNLFdBQVcsTUFBTSxJQUFJLE1BQU0sVUFDMUYsT0FBUSxLQUFLLE9BQU8sT0FBTyxRQUFRLEtBQUssRUFBRSxNQUFNLFdBQVcsTUFBTSxJQUFJLE1BQU0sV0FFL0UsT0FDSSxPQUFRLElBQUksVUFBVSxNQUFNLElBQUksTUFBTSxHQUN0QyxPQUFRLEtBQUssT0FBTyxRQUFRLEdBQUcsT0FBTyxNQUFNLFVBRWhELE9BQ0ksT0FBUSxJQUFJLEtBQ1osT0FBUSxLQUFLLE9BQU8sUUFBUSxLQUFLLEdBQUcsTUFBTSxXQUFXLE1BQU07ZUFFNUQifQ==
