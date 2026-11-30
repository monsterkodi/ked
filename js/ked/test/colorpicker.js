var toExport = {}
var _k_ = {k: { f:(r,g,b)=>'\x1b[38;5;'+(16+36*r+6*g+b)+'m', F:(r,g,b)=>'\x1b[48;5;'+(16+36*r+6*g+b)+'m', r:(i)=>(i<6)&&_k_.k.f(i,0,0)||_k_.k.f(5,i-5,i-5), R:(i)=>(i<6)&&_k_.k.F(i,0,0)||_k_.k.F(5,i-5,i-5), g:(i)=>(i<6)&&_k_.k.f(0,i,0)||_k_.k.f(i-5,5,i-5), G:(i)=>(i<6)&&_k_.k.F(0,i,0)||_k_.k.F(i-5,5,i-5), b:(i)=>(i<6)&&_k_.k.f(0,0,i)||_k_.k.f(i-5,i-5,5), B:(i)=>(i<6)&&_k_.k.F(0,0,i)||_k_.k.F(i-5,i-5,5), y:(i)=>(i<6)&&_k_.k.f(i,i,0)||_k_.k.f(5,5,i-5), Y:(i)=>(i<6)&&_k_.k.F(i,i,0)||_k_.k.F(5,5,i-5), m:(i)=>(i<6)&&_k_.k.f(i,0,i)||_k_.k.f(5,i-5,5), M:(i)=>(i<6)&&_k_.k.F(i,0,i)||_k_.k.F(5,i-5,5), c:(i)=>(i<6)&&_k_.k.f(0,i,i)||_k_.k.f(i-5,5,5), C:(i)=>(i<6)&&_k_.k.F(0,i,i)||_k_.k.F(i-5,5,5), w:(i)=>'\x1b[38;5;'+(232+(i-1)*3)+'m', W:(i)=>'\x1b[48;5;'+(232+(i-1)*3+2)+'m', wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close, F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')), B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}};_k_.r5=_k_.k.F256(_k_.k.r(5));_k_.g5=_k_.k.F256(_k_.k.g(5));_k_.G5=_k_.k.B256(_k_.k.G(5))

var changes, data, e, funcol, h, hex, ked, lines, m, newLines, oldLines, onSelected, palette, picker, radio, spans

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let sds = kxk.sds

import harness from "../util/harness.js"

import state from "../edit/state.js"
import editor from "../edit/editor.js"

import belt from "../edit/tool/belt.js"
import colorspans from "../edit/tool/colorspans.js"

import color from "../theme/color.js"
import theme from "../theme/theme.js"

import mapview from "../view/editor/mapview.js"

ked = await harness.ked()
funcol = ked.funcol
picker = ked.funcol.colorpicker
palette = picker.paletteView
radio = picker.radio
toExport["colorpicker"] = async function ()
{
    await section("slider", async function ()
    {
        funcol.showColorpicker(['#ff0000'])
        picker.layout(0,0,30,9)
        picker.onMouse({type:'press',cell:[11,3],button:'left',count:1})
        compare(picker.hue.getValue(),133)
        funcol.showColorpicker(['#ff0000'])
        picker.layout(0,0,30,9)
        picker.onMouse({type:'press',cell:[5,3],button:'left',count:1})
        compare(picker.hue.getValue(),53)
        picker.onMouse({type:'drag',cell:[15,5],button:'left',count:1})
        compare(picker.hue.getValue(),187)
        picker.onMouse({type:'release',cell:[15,5],button:'left',count:1})
    })
}
toExport["colorpicker"]._section_ = true
toExport["colorpicker palette"] = async function ()
{
    await section("palette", async function ()
    {
        funcol.showColorpicker(['#ff0000'])
        picker.palette = []
        picker.paletteMax = 8
        picker.syncPalette()
        compare(picker.palette,[])
        compare(picker.pickerHeight(),9)
        compare(picker.paletteMax,8)
        picker.addCurrentColor()
        picker.addCurrentColor()
        compare(picker.palette,['#ff0000'])
        picker.paletteMax = 3
        var list = ['#ff0000','#00ff00','#0000ff']
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            hex = list[_a_]
            picker.setHex(hex)
            picker.addCurrentColor()
        }
        picker.setHex('#ffffff')
        picker.addCurrentColor()
        compare(picker.palette,['#00ff00','#0000ff','#ffffff'])
        picker.paletteMax = 8
    })
    await section("height", async function ()
    {
        picker.palette = []
        compare(picker.pickerHeight(),9)
        picker.setHex('#ff0000')
        picker.addCurrentColor()
        compare(picker.pickerHeight(),11)
    })
    await section("enter", async function ()
    {
        picker.palette = []
        picker.setHex('#ff0000')
        picker.addCurrentColor()
        picker.setHex('#00ff00')
        picker.paletteView.setSelectedIndex(0)
        picker.paletteView.grabFocus()
        picker.onKey('return',{type:'press',combo:'return',char:''})
        compare(picker.hex(),'#ff0000')
    })
    await section("focus ring", async function ()
    {
        picker.palette = []
        picker.syncPalette()
        compare(picker.focusRing.includes(picker.paletteView),false)
        picker.setHex('#ff0000')
        picker.addCurrentColor()
        picker.layout(0,0,30,11)
        picker.draw()
        compare(picker.focusRing.includes(picker.paletteView),true)
        picker.palette = []
        picker.syncPalette()
    })
}
toExport["colorpicker palette"]._section_ = true
toExport["colorspans"] = async function ()
{
    await section("overlay", async function ()
    {
        lines = [['a','b','c','d','e']]
        compare(colorspans.overlay([],[[1,0,4,0]],'#f00',lines),[[1,0,4,'#f00']])
        spans = [[0,0,5,'#00f']]
        compare(colorspans.overlay(spans,[[2,0,3,0]],'#f00',lines),[[0,0,2,'#00f'],[2,0,3,'#f00'],[3,0,5,'#00f']])
        lines = [['a','b','c','d','e'],['a','b','c','d','e'],['a','b','c','d','e']]
        compare(colorspans.overlay([],[[2,0,3,2]],'#f00',lines),[[2,0,5,'#f00'],[0,1,5,'#f00'],[0,2,3,'#f00']])
    })
    await section("adjust", async function ()
    {
        oldLines = [['a','b','c','d']]
        newLines = [['a','b','X','c','d']]
        compare(colorspans.adjust([[0,0,4,'#f00']],oldLines,newLines),[[0,0,5,'#f00']])
        compare(colorspans.adjust([[2,0,4,'#f00']],oldLines,newLines),[[3,0,5,'#f00']])
        oldLines = [['a','b','c','d','e']]
        newLines = [['a','b','e']]
        compare(colorspans.adjust([[0,0,5,'#f00']],oldLines,newLines),[[0,0,3,'#f00']])
        oldLines = [['a'],['b'],['c']]
        newLines = [['a'],['x'],['b'],['c']]
        compare(colorspans.adjust([[0,1,1,'#f00'],[0,2,1,'#0f0']],oldLines,newLines),[[0,2,1,'#f00'],[0,3,1,'#0f0']])
        oldLines = [['a'],['x'],['b'],['c']]
        newLines = [['a'],['b'],['c']]
        compare(colorspans.adjust([[0,2,1,'#f00'],[0,3,1,'#0f0']],oldLines,newLines),[[0,1,1,'#f00'],[0,2,1,'#0f0']])
    })
    await section("normalize", async function ()
    {
        compare(colorspans.normalize([[0,0,2,'#f00'],[2,0,4,'#f00'],[5,0,6,'#0f0']]),[[0,0,4,'#f00'],[5,0,6,'#0f0']])
    })
    await section("clear", async function ()
    {
        compare(colorspans.clear([[0,0,5,'#00f'],[6,0,9,'#00f']],[[2,0,7,0]]),[[0,0,2,'#00f'],[7,0,9,'#00f']])
    })
    await section("colorAtPos", async function ()
    {
        spans = [[1,2,4,'#f00'],[6,2,9,'#0f0']]
        compare(colorspans.colorAtPos(spans,[2,2]),'#f00')
        compare(colorspans.colorAtPos(spans,[5,2]),null)
        compare(colorspans.colorAtPos(spans,[6,2]),'#0f0')
    })
}
toExport["colorspans"]._section_ = true
toExport["colorstate"] = async function ()
{
    await section("map preview", async function ()
    {
        h = new harness({cols:20,rows:5})
        e = new editor(h.screen,'test_color_map',[])
        e.layout(0,0,20,5)
        e.state.loadLines(['abcdef'])
        m = new mapview(h.screen,e.state)
        m.setSyntaxSegls('txt',e.state.s.lines)
        m.setColors({fg:[[1,0,2,'#00ff00']],bg:[]})
        data = Buffer.alloc(120)
        m.imageForLine(data,e.state.s.lines[0],0)
        compare(data[6],0)
        compare(data[7],255)
        compare(data[8],0)
    })
}
toExport["colorstate"]._section_ = true
toExport["palette"] = async function ()
{
    await section("cells", async function ()
    {
        palette.layout(0,0,20,1)
        palette.setColors(['#ff0000','#00ff00'])
        palette.draw()
        compare(ked.screen.get_bg(5,0),[255,0,0])
        compare(ked.screen.get_bg(15,0),[0,255,0])
        palette.setColors(['#ff0000','#00ff00','#0000ff'])
        palette.draw()
        compare(ked.screen.row(0).includes('#ff0000'),false)
        compare(ked.screen.row(0).includes('#00ff00'),false)
        compare(ked.screen.row(0).includes('#0000ff'),false)
        palette.layout(0,0,10,1)
        palette.setColors(['#ff0000','#00ff00'])
        palette.draw()
        compare(ked.screen.row(0).includes('#ff0000'),false)
        compare(ked.screen.row(0).includes('#00ff00'),false)
    })
    await section("edges", async function ()
    {
        palette.layout(0,0,20,1)
        palette.setColors(['#ff0000'])
        palette.draw()
        compare(ked.screen.get_char(0,0),'◖')
        compare(ked.screen.get_char(19,0),'◗')
        palette.cells.fill_rect(0,0,-1,-1,' ',null,[1,2,3])
        palette.setColors([])
        palette.draw()
        compare(palette.options.length,0)
        compare(ked.screen.get_bg(0,0),[1,2,3])
    })
}
toExport["palette"]._section_ = true
toExport["radio"] = async function ()
{
    await section("options", async function ()
    {
        radio.layout(0,0,20,1)
        radio.setOptions([{color:[255,255,255],label:'#ffffff'}])
        radio.setSelectedIndex(0)
        radio.draw()
        compare(ked.screen.row(0).includes('#ffffff'),true)
        compare(ked.screen.get_char(0,0),'◖')
        compare(ked.screen.get_char(19,0),'◗')
        compare(ked.screen.get_bg(10,0),[255,255,255])
        radio.setOptions([{color:[255,255,255],label:'#ffffff'},{color:[0,0,255],label:'#0000ff'}])
        radio.draw()
        compare(ked.screen.row(0).includes('#ffffff'),true)
        compare(ked.screen.row(0).includes('#0000ff'),false)
        compare(ked.screen.get_bg(2,0),[255,255,255])
        compare(ked.screen.get_bg(17,0),[0,0,255])
        radio.setSelectedIndex(1)
        compare(radio.selectedIndex,1)
        radio.draw()
        compare(ked.screen.row(0).includes('#ffffff'),false)
        compare(ked.screen.row(0).includes('#0000ff'),true)
    })
    await section("select", async function ()
    {
        funcol.showColorpicker(['#ffffff','#0000ff'])
        compare(radio.selectedIndex,0)
        changes = []
        onSelected = function (idx)
        {
            return changes.push(idx)
        }
        radio.on('selected',onSelected)
        radio.select(0)
        radio.select(1)
        radio.select(1)
        radio.removeListener('selected',onSelected)
        compare(radio.selectedIndex,1)
        compare(changes,[1])
    })
    await section("focus", async function ()
    {
        funcol.showColorpicker(['#ffffff','#0000ff'])
        radio.layout(0,0,20,1)
        radio.setSelectedIndex(1)
        radio.grabFocus()
        radio.draw()
        compare(ked.screen.row(0).includes('●#0000ff●'),true)
    })
}
toExport["radio"]._section_ = true
toExport["color"] = async function ()
{
    await section("hex", async function ()
    {
        compare(color.hex([0,0,0]),'#000000')
        compare(color.hex([0,255,0]),'#00ff00')
        compare(color.hex([255,255,0]),'#ffff00')
        compare(color.hex('#ffff00'),'#ffff00')
    })
    await section("darken", async function ()
    {
        compare(color.darken(color.values('ffff00'),1),color.values('#ffff00'))
        compare(color.darken(color.values('ffff00'),0.9),color.values('#e5e500'))
        compare(color.darken(color.values('ffff00'),0.8),color.values('#cccc00'))
        compare(color.darken(color.values('ffff00'),0.7),color.values('#b2b200'))
        compare(color.darken(color.values('ffff00'),0.6),color.values('#999900'))
        compare(color.darken(color.values('ffff00')),color.values('#7f7f00'))
        compare(color.darken(color.values('ffff00'),0.4),color.values('#666600'))
        compare(color.darken(color.values('ffff00'),0.3),color.values('#4c4c00'))
        compare(color.darken(color.values('ffff00'),0.2),color.values('#333300'))
        compare(color.darken(color.values('ffff00'),0.1),color.values('#191900'))
        compare(color.darken(color.values('ffff00'),0),color.values('#000000'))
    })
    await section("colorSeglsForText", async function ()
    {
        compare(belt.colorSeglsForText("hello\nworld"),[[],kseg.segls("hello\nworld")])
        compare(belt.colorSeglsForText(_k_.r5("red")),[[[{x:0,fg:[255,0,0],w:3}]],kseg.segls("red")])
        compare(belt.colorSeglsForText(_k_.r5("red") + _k_.g5("green")),[[[{x:0,fg:[255,0,0],w:3},{x:3,fg:[0,255,0],w:5}]],kseg.segls("redgreen")])
        compare(belt.colorSeglsForText(_k_.G5(_k_.r5("redOnGreen"))),[[[{x:0,bg:[0,255,0],w:10},{x:0,fg:[255,0,0],w:10}]],kseg.segls("redOnGreen")])
        compare(belt.colorSeglsForText(color.bg_rgb([12,123,234]) + ("bgrgb")),[[[{x:0,bg:[12,123,234]}]],kseg.segls("bgrgb")])
        compare(belt.colorSeglsForText(color.fg_rgb([12,123,234]) + ("fgrgb")),[[[{x:0,fg:[12,123,234]}]],kseg.segls("fgrgb")])
        compare(belt.colorSeglsForText(color.bg_rgb([12,123,234]) + color.fg_rgb([12,123,234]) + ("rgb")),[[[{x:0,bg:[12,123,234]},{x:0,fg:[12,123,234]}]],kseg.segls("rgb")])
        compare(belt.colorSeglsForText(`▸ ${color.fg_rgb([255,255,0,0])}${color.fg_rgb()} ms`),[[[{x:2,fg:[255,255,0],w:1}]],kseg.segls("▸  ms")])
    })
    await section("adjustForBackground", async function ()
    {
        compare(color.adjustForBackground([255,255,0],[0,0,0]),[255,255,0])
        compare(color.adjustForBackground([255,255,0],[200,200,0]),[76,77,0])
        compare(color.adjustForBackground([255,255,255],[170,170,170]),[51,51,51])
    })
}
toExport["color"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29sb3JwaWNrZXIuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvY29sb3JwaWNrZXIua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FDVSxVQUFBO0lBQVc7SUFBSzs7T0FDTCxjQUFkOztPQUNjLFlBQWQ7T0FBb0IsYUFBcEI7O09BQ2MsV0FBVDtPQUFjLGlCQUFkOztPQUNTLFlBQWQ7T0FBb0IsWUFBcEI7O09BQ2MsY0FBVDs7QUFFWixZQUFRLFFBQVE7QUFFaEIsU0FBUyxJQUFJO0FBQ2IsU0FBUyxJQUFJLE9BQU87QUFFcEIsVUFBVSxPQUFPO0FBQ2pCLFFBQVUsT0FBTzs7Ozs7UUFNVCxPQUFPLGlCQUFpQjtRQUN4QixPQUFPLE9BQU8sRUFBRSxFQUFFLEdBQUc7UUFFckIsT0FBTyxTQUFRLEtBQUssUUFBUSxNQUFNLEdBQUcsR0FBRyxPQUFPLE9BQU8sTUFBTTtRQUN0QyxRQUF0QixPQUFPLElBQUksV0FBYTtRQUV4QixPQUFPLGlCQUFpQjtRQUN4QixPQUFPLE9BQU8sRUFBRSxFQUFFLEdBQUc7UUFFckIsT0FBTyxTQUFRLEtBQUssUUFBUSxNQUFNLEVBQUUsR0FBRyxPQUFPLE9BQU8sTUFBTTtRQUNyQyxRQUF0QixPQUFPLElBQUksV0FBYTtRQUV4QixPQUFPLFNBQVEsS0FBSyxPQUFPLE1BQU0sR0FBRyxHQUFHLE9BQU8sT0FBTyxNQUFNO1FBQ3JDLFFBQXRCLE9BQU8sSUFBSSxXQUFhO1FBRXhCLE9BQU8sU0FBUSxLQUFLLFVBQVUsTUFBTSxHQUFHLEdBQUcsT0FBTyxPQUFPLE1BQU07Ozs7Ozs7O1FBTTlELE9BQU8saUJBQWlCO1FBQ3hCLE9BQU87UUFDUCxPQUFPLGFBQWE7UUFDcEIsT0FBTztRQUVRLFFBQWYsT0FBTztRQUNlLFFBQXRCLE9BQU8sZUFBaUI7UUFDTixRQUFsQixPQUFPLFdBQWE7UUFFcEIsT0FBTztRQUNQLE9BQU87UUFFUSxRQUFmLE9BQU8sU0FBVztRQUVsQixPQUFPLGFBQWE7b0JBRVIsVUFBVSxVQUFVOzs7WUFBNUI7WUFDQSxPQUFPLE9BQU87WUFDZCxPQUFPOztRQUVYLE9BQU8sT0FBTztRQUNkLE9BQU87UUFFUSxRQUFmLE9BQU8sU0FBVyxVQUFVLFVBQVU7UUFFdEMsT0FBTyxhQUFhOzs7O1FBSXBCLE9BQU87UUFDZSxRQUF0QixPQUFPLGVBQWlCO1FBRXhCLE9BQU8sT0FBTztRQUNkLE9BQU87UUFFZSxRQUF0QixPQUFPLGVBQWlCOzs7O1FBSXhCLE9BQU87UUFDUCxPQUFPLE9BQU87UUFDZCxPQUFPO1FBRVAsT0FBTyxPQUFPO1FBRWQsT0FBTyxZQUFZLGlCQUFpQjtRQUNwQyxPQUFPLFlBQVk7UUFFbkIsT0FBTyxNQUFNLFVBQVMsS0FBSyxRQUFRLE1BQU0sU0FBUyxLQUFLO1FBRTFDLFFBQWIsT0FBTyxNQUFROzs7O1FBSWYsT0FBTztRQUNQLE9BQU87UUFFdUMsUUFBOUMsT0FBTyxVQUFVLFNBQVMsT0FBTyxhQUFlO1FBRWhELE9BQU8sT0FBTztRQUNkLE9BQU87UUFFUCxPQUFPLE9BQU8sRUFBRSxFQUFFLEdBQUc7UUFDckIsT0FBTztRQUV1QyxRQUE5QyxPQUFPLFVBQVUsU0FBUyxPQUFPLGFBQWU7UUFFaEQsT0FBTztRQUNQLE9BQU87Ozs7Ozs7O1FBTVAsVUFBVSxJQUFJLElBQUksSUFBSSxJQUFJO1FBRXFCLFFBQS9DLFdBQVcsYUFBYSxFQUFFLEVBQUUsRUFBRSxJQUFJLE9BQU8sU0FBVSxFQUFFLEVBQUUsRUFBRTtRQUV6RCxVQUFVLEVBQUUsRUFBRSxFQUFFO1FBQ2tDLFFBQWxELFdBQVcsUUFBUSxRQUFRLEVBQUUsRUFBRSxFQUFFLElBQUksT0FBTyxTQUFVLEVBQUUsRUFBRSxFQUFFLFNBQVMsRUFBRSxFQUFFLEVBQUUsU0FBUyxFQUFFLEVBQUUsRUFBRTtRQUUxRixVQUFVLElBQUksSUFBSSxJQUFJLElBQUksTUFBTSxJQUFJLElBQUksSUFBSSxJQUFJLE1BQU0sSUFBSSxJQUFJLElBQUksSUFBSTtRQUV2QixRQUEvQyxXQUFXLGFBQWEsRUFBRSxFQUFFLEVBQUUsSUFBSSxPQUFPLFNBQVUsRUFBRSxFQUFFLEVBQUUsU0FBUyxFQUFFLEVBQUUsRUFBRSxTQUFTLEVBQUUsRUFBRSxFQUFFOzs7O1FBSXZGLGFBQWEsSUFBSSxJQUFJLElBQUk7UUFDekIsYUFBYSxJQUFJLElBQUksSUFBSSxJQUFJO1FBRXdCLFFBQXJELFdBQVcsU0FBUyxFQUFFLEVBQUUsRUFBRSxTQUFTLFNBQVMsWUFBYSxFQUFFLEVBQUUsRUFBRTtRQUNWLFFBQXJELFdBQVcsU0FBUyxFQUFFLEVBQUUsRUFBRSxTQUFTLFNBQVMsWUFBYSxFQUFFLEVBQUUsRUFBRTtRQUUvRCxhQUFhLElBQUksSUFBSSxJQUFJLElBQUk7UUFDN0IsYUFBYSxJQUFJLElBQUk7UUFFZ0MsUUFBckQsV0FBVyxTQUFTLEVBQUUsRUFBRSxFQUFFLFNBQVMsU0FBUyxZQUFhLEVBQUUsRUFBRSxFQUFFO1FBRS9ELGFBQWEsTUFBTSxNQUFNO1FBQ3pCLGFBQWEsTUFBTSxNQUFNLE1BQU07UUFFcUMsUUFBcEUsV0FBVyxTQUFTLEVBQUUsRUFBRSxFQUFFLFNBQVMsRUFBRSxFQUFFLEVBQUUsU0FBUyxTQUFTLFlBQWEsRUFBRSxFQUFFLEVBQUUsU0FBUyxFQUFFLEVBQUUsRUFBRTtRQUU3RixhQUFhLE1BQU0sTUFBTSxNQUFNO1FBQy9CLGFBQWEsTUFBTSxNQUFNO1FBRTJDLFFBQXBFLFdBQVcsU0FBUyxFQUFFLEVBQUUsRUFBRSxTQUFTLEVBQUUsRUFBRSxFQUFFLFNBQVMsU0FBUyxZQUFhLEVBQUUsRUFBRSxFQUFFLFNBQVMsRUFBRSxFQUFFLEVBQUU7Ozs7UUFJekIsUUFBcEUsV0FBVyxZQUFZLEVBQUUsRUFBRSxFQUFFLFNBQVMsRUFBRSxFQUFFLEVBQUUsU0FBUyxFQUFFLEVBQUUsRUFBRSxZQUFhLEVBQUUsRUFBRSxFQUFFLFNBQVMsRUFBRSxFQUFFLEVBQUU7Ozs7UUFJaEMsUUFBN0QsV0FBVyxRQUFRLEVBQUUsRUFBRSxFQUFFLFNBQVMsRUFBRSxFQUFFLEVBQUUsV0FBVyxFQUFFLEVBQUUsRUFBRSxPQUFRLEVBQUUsRUFBRSxFQUFFLFNBQVMsRUFBRSxFQUFFLEVBQUU7Ozs7UUFJdEYsVUFBVSxFQUFFLEVBQUUsRUFBRSxTQUFTLEVBQUUsRUFBRSxFQUFFO1FBRUcsUUFBbEMsV0FBVyxXQUFXLE9BQU8sRUFBRSxJQUFLO1FBQ0YsUUFBbEMsV0FBVyxXQUFXLE9BQU8sRUFBRSxJQUFLO1FBQ0YsUUFBbEMsV0FBVyxXQUFXLE9BQU8sRUFBRSxJQUFLOzs7Ozs7OztRQU1wQyxRQUFRLFNBQVEsS0FBSyxHQUFHLEtBQUs7UUFDN0IsUUFBUSxPQUFPLEVBQUUsT0FBTztRQUV4QixFQUFFLE9BQU8sRUFBRSxFQUFFLEdBQUc7UUFDaEIsRUFBRSxNQUFNLFdBQVc7UUFFbkIsUUFBUSxRQUFRLEVBQUUsT0FBTyxFQUFFO1FBQzNCLEVBQUUsZUFBZSxNQUFNLEVBQUUsTUFBTSxFQUFFO1FBQ2pDLEVBQUUsV0FDRSxLQUFNLEVBQUUsRUFBRSxFQUFFLFlBQ1o7UUFFSixPQUFPLE9BQU8sTUFBTTtRQUNwQixFQUFFLGFBQWEsS0FBSyxFQUFFLE1BQU0sRUFBRSxNQUFNLEdBQUc7UUFFL0IsUUFBUixLQUFLLEdBQUs7UUFDRixRQUFSLEtBQUssR0FBSztRQUNGLFFBQVIsS0FBSyxHQUFLOzs7Ozs7OztRQU1WLFFBQVEsT0FBTyxFQUFFLEVBQUUsR0FBRztRQUN0QixRQUFRLFdBQVcsVUFBVTtRQUM3QixRQUFRO1FBRWdCLFFBQXhCLElBQUksT0FBTyxPQUFPLEVBQUUsSUFBTyxJQUFJLEVBQUU7UUFDVCxRQUF4QixJQUFJLE9BQU8sT0FBTyxHQUFHLElBQU0sRUFBRSxJQUFJO1FBRWpDLFFBQVEsV0FBVyxVQUFVLFVBQVU7UUFDdkMsUUFBUTtRQUU4QixRQUF0QyxJQUFJLE9BQU8sSUFBSSxHQUFHLFNBQVMsV0FBYTtRQUNGLFFBQXRDLElBQUksT0FBTyxJQUFJLEdBQUcsU0FBUyxXQUFhO1FBQ0YsUUFBdEMsSUFBSSxPQUFPLElBQUksR0FBRyxTQUFTLFdBQWE7UUFFeEMsUUFBUSxPQUFPLEVBQUUsRUFBRSxHQUFHO1FBQ3RCLFFBQVEsV0FBVyxVQUFVO1FBQzdCLFFBQVE7UUFFOEIsUUFBdEMsSUFBSSxPQUFPLElBQUksR0FBRyxTQUFTLFdBQWE7UUFDRixRQUF0QyxJQUFJLE9BQU8sSUFBSSxHQUFHLFNBQVMsV0FBYTs7OztRQUl4QyxRQUFRLE9BQU8sRUFBRSxFQUFFLEdBQUc7UUFDdEIsUUFBUSxXQUFXO1FBQ25CLFFBQVE7UUFFa0IsUUFBMUIsSUFBSSxPQUFPLFNBQVMsRUFBRSxHQUFNO1FBQ0YsUUFBMUIsSUFBSSxPQUFPLFNBQVMsR0FBRyxHQUFLO1FBRTVCLFFBQVEsTUFBTSxVQUFVLEVBQUUsRUFBRSxHQUFHLEdBQUcsSUFBSSxNQUFNLEVBQUUsRUFBRTtRQUNoRCxRQUFRO1FBQ1IsUUFBUTtRQUVlLFFBQXZCLFFBQVEsUUFBUSxPQUFTO1FBQ0YsUUFBdkIsSUFBSSxPQUFPLE9BQU8sRUFBRSxJQUFNLEVBQUUsRUFBRTs7Ozs7Ozs7UUFNOUIsTUFBTSxPQUFPLEVBQUUsRUFBRSxHQUFHO1FBQ3BCLE1BQU0sYUFBYSxPQUFRLElBQUksSUFBSSxLQUFLLE1BQU87UUFDL0MsTUFBTSxpQkFBaUI7UUFDdkIsTUFBTTtRQUVnQyxRQUF0QyxJQUFJLE9BQU8sSUFBSSxHQUFHLFNBQVMsV0FBYTtRQUNkLFFBQTFCLElBQUksT0FBTyxTQUFTLEVBQUUsR0FBTTtRQUNGLFFBQTFCLElBQUksT0FBTyxTQUFTLEdBQUcsR0FBSztRQUNGLFFBQTFCLElBQUksT0FBTyxPQUFPLEdBQUcsSUFBUSxJQUFJLElBQUk7UUFFckMsTUFBTSxhQUFhLE9BQVEsSUFBSSxJQUFJLEtBQUssTUFBTyxZQUFZLE9BQVEsRUFBRSxFQUFFLEtBQUssTUFBTztRQUNuRixNQUFNO1FBRWdDLFFBQXRDLElBQUksT0FBTyxJQUFJLEdBQUcsU0FBUyxXQUFhO1FBQ0YsUUFBdEMsSUFBSSxPQUFPLElBQUksR0FBRyxTQUFTLFdBQWE7UUFDaEIsUUFBeEIsSUFBSSxPQUFPLE9BQU8sRUFBRSxJQUFPLElBQUksSUFBSTtRQUNYLFFBQXhCLElBQUksT0FBTyxPQUFPLEdBQUcsSUFBTSxFQUFFLEVBQUU7UUFFL0IsTUFBTSxpQkFBaUI7UUFDSCxRQUFwQixNQUFNLGNBQWdCO1FBQ3RCLE1BQU07UUFFZ0MsUUFBdEMsSUFBSSxPQUFPLElBQUksR0FBRyxTQUFTLFdBQWE7UUFDRixRQUF0QyxJQUFJLE9BQU8sSUFBSSxHQUFHLFNBQVMsV0FBYTs7OztRQUl4QyxPQUFPLGlCQUFpQixVQUFVO1FBQ2QsUUFBcEIsTUFBTSxjQUFnQjtRQUV0QjtRQUNBLHVCQUFjOzttQkFBUSxRQUFRLEtBQUs7O1FBQ25DLE1BQU0sR0FBRyxXQUFXO1FBRXBCLE1BQU0sT0FBTztRQUNiLE1BQU0sT0FBTztRQUNiLE1BQU0sT0FBTztRQUViLE1BQU0sZUFBZSxXQUFXO1FBRVosUUFBcEIsTUFBTSxjQUFnQjtRQUNkLFFBQVIsU0FBVzs7OztRQUlYLE9BQU8saUJBQWlCLFVBQVU7UUFDbEMsTUFBTSxPQUFPLEVBQUUsRUFBRSxHQUFHO1FBQ3BCLE1BQU0saUJBQWlCO1FBQ3ZCLE1BQU07UUFDTixNQUFNO1FBRWtDLFFBQXhDLElBQUksT0FBTyxJQUFJLEdBQUcsU0FBUyxhQUFlOzs7Ozs7OztRQU1wQixRQUF0QixNQUFNLEtBQUssRUFBRSxFQUFFLElBQVM7UUFDRixRQUF0QixNQUFNLEtBQUssRUFBRSxJQUFJLElBQU87UUFDRixRQUF0QixNQUFNLEtBQUssSUFBSSxJQUFJLElBQUs7UUFFRixRQUF0QixNQUFNLElBQUksV0FBYzs7OztRQUlpQixRQUF6QyxNQUFNLE9BQU8sTUFBTSxPQUFPLFVBQVUsR0FBTyxNQUFNLE9BQU87UUFDZixRQUF6QyxNQUFNLE9BQU8sTUFBTSxPQUFPLFVBQVUsS0FBTyxNQUFNLE9BQU87UUFDZixRQUF6QyxNQUFNLE9BQU8sTUFBTSxPQUFPLFVBQVUsS0FBTyxNQUFNLE9BQU87UUFDZixRQUF6QyxNQUFNLE9BQU8sTUFBTSxPQUFPLFVBQVUsS0FBTyxNQUFNLE9BQU87UUFDZixRQUF6QyxNQUFNLE9BQU8sTUFBTSxPQUFPLFVBQVUsS0FBTyxNQUFNLE9BQU87UUFDZixRQUF6QyxNQUFNLE9BQU8sTUFBTSxPQUFPLFdBQWlCLE1BQU0sT0FBTztRQUNmLFFBQXpDLE1BQU0sT0FBTyxNQUFNLE9BQU8sVUFBVSxLQUFPLE1BQU0sT0FBTztRQUNmLFFBQXpDLE1BQU0sT0FBTyxNQUFNLE9BQU8sVUFBVSxLQUFPLE1BQU0sT0FBTztRQUNmLFFBQXpDLE1BQU0sT0FBTyxNQUFNLE9BQU8sVUFBVSxLQUFPLE1BQU0sT0FBTztRQUNmLFFBQXpDLE1BQU0sT0FBTyxNQUFNLE9BQU8sVUFBVSxLQUFPLE1BQU0sT0FBTztRQUNmLFFBQXpDLE1BQU0sT0FBTyxNQUFNLE9BQU8sVUFBVSxHQUFPLE1BQU0sT0FBTzs7OztRQUlsQixRQUF0QyxLQUFLLGtCQUFrQixvQkFBcUIsS0FBSyxNQUFNO1FBQ3RCLFFBQWpDLEtBQUssa0JBQWtCLE9BQUcsWUFBWSxFQUFFLEVBQUUsSUFBSSxJQUFJLEVBQUUsR0FBRyxFQUFFLEtBQUksS0FBSyxNQUFNO1FBQ3pCLFFBQS9DLEtBQUssa0JBQWtCLE9BQUcsU0FBUyxPQUFHLGNBQWUsRUFBRSxFQUFFLElBQUksSUFBSSxFQUFFLEdBQUcsRUFBRSxJQUFJLEVBQUUsRUFBRSxJQUFJLEVBQUUsSUFBSSxHQUFHLEVBQUUsS0FBSyxLQUFLLE1BQU07UUFDbkUsUUFBNUMsS0FBSyxrQkFBa0IsT0FBRyxPQUFHLG9CQUFxQixFQUFFLEVBQUUsSUFBSSxFQUFFLElBQUksR0FBRyxFQUFFLEtBQUksRUFBRSxFQUFFLElBQUksSUFBSSxFQUFFLEdBQUcsRUFBRSxNQUFNLEtBQUssTUFBTTtRQUVqRCxRQUE1RCxLQUFLLGtCQUFrQixNQUFNLFFBQVEsR0FBRyxJQUFJLFNBQU8sY0FBZSxFQUFFLEVBQUUsSUFBSSxHQUFHLElBQUksUUFBUSxLQUFLLE1BQU07UUFDeEMsUUFBNUQsS0FBSyxrQkFBa0IsTUFBTSxRQUFRLEdBQUcsSUFBSSxTQUFPLGNBQWUsRUFBRSxFQUFFLElBQUksR0FBRyxJQUFJLFFBQVEsS0FBSyxNQUFNO1FBQ2YsUUFBckYsS0FBSyxrQkFBa0IsTUFBTSxRQUFRLEdBQUcsSUFBSSxRQUFNLE1BQU0sUUFBUSxHQUFHLElBQUksU0FBTyxZQUFhLEVBQUUsRUFBRSxJQUFJLEdBQUcsSUFBSSxPQUFPLEVBQUUsRUFBRSxJQUFJLEdBQUcsSUFBSSxRQUFRLEtBQUssTUFBTTtRQUVyRSxRQUE5RSxLQUFLLHVCQUF1QixNQUFNLFFBQVEsSUFBSSxJQUFJLEVBQUMsT0FBTyxNQUFNLG1CQUFvQixFQUFFLEVBQUUsSUFBSSxJQUFJLElBQUksR0FBRyxFQUFFLEtBQUssS0FBSyxNQUFNOzs7O1FBSW5FLFFBQXRELE1BQU0scUJBQXFCLElBQUksSUFBSSxJQUFJLEVBQUUsRUFBRSxLQUFjLElBQUksSUFBSTtRQUNYLFFBQXRELE1BQU0scUJBQXFCLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxLQUFVLEdBQUcsR0FBRztRQUNULFFBQXRELE1BQU0scUJBQXFCLElBQUksSUFBSSxNQUFNLElBQUksSUFBSSxPQUFRLEdBQUcsR0FBRyJ9
//# sourceURL=../../../kode/ked/test/colorpicker.kode
