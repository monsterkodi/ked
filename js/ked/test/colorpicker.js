var toExport = {}
var _k_ = {k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}};_k_.r5=_k_.k.F256(_k_.k.r(5));_k_.g5=_k_.k.F256(_k_.k.g(5));_k_.G5=_k_.k.B256(_k_.k.G(5))

var changes, data, editor, funcol, hex, lines, mapscr, newLines, oldLines, onSelected, palette, picker, radio, spans

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let sds = kxk.sds

import harness from "../util/harness.js"

import state from "../edit/state.js"

import belt from "../edit/tool/belt.js"
import colorspans from "../edit/tool/colorspans.js"

import color from "../theme/color.js"
import theme from "../theme/theme.js"

funcol = ked.funcol
picker = ked.funcol.colorpicker
editor = ked.editor
mapscr = ked.editor.mapscr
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
    await section("decorate", async function ()
    {
        editor.setup({text:'xyz uvw',selections:[[0,0,3,0]]})
        funcol.showColorpicker()
        picker.setHex('#00ff00',0)
        picker.submit()
        compare(editor.state.s.sue,[{x:0,y:0,value:[31,3,1,'#00ff00']}])
        editor.setup({text:'xyz uvw',selections:[[0,0,3,0]]})
        funcol.showColorpicker()
        picker.setHex('#00ff00',0)
        picker.setHex('#112233',1)
        picker.submit()
        compare(editor.state.s.sue,[{x:0,y:0,value:[33,3,1,'#00ff00','#112233']}])
    })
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
        picker.layout(0,0,30,11)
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
    await section("colorspans", async function ()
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
            oldLines = [['字','a','b']]
            newLines = [['字','🌾','a','b']]
            compare(colorspans.adjust([[1,0,3,'#f00']],oldLines,newLines),[[2,0,4,'#f00']])
            compare(colorspans.adjust([[0,0,3,'#f00']],oldLines,newLines),[[0,0,4,'#f00']])
            compare(colorspans.adjust([[2,0,3,'#f00']],newLines,oldLines),[[1,0,2,'#f00']])
            compare(colorspans.overlay([],[[1,0,9,0]],'#f00',oldLines),[[1,0,3,'#f00']])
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
    })
    await section("map preview", async function ()
    {
        editor.state.loadLines(['abcdef'])
        editor.state.s = editor.state.s.set('colors',{fg:[[1,0,2,'#00ff00']],bg:[]})
        data = Buffer.alloc(120)
        mapscr.imageForLine(data,editor.state.s.lines[0],0)
        editor.state.s = editor.state.s.set('colors',{fg:[],bg:[]})
        compare(data[6],0)
        compare(data[7],255)
        compare(data[8],0)
        editor.state.loadLines([''])
    })
    await section("palette", async function ()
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
            compare(palette.items.length,0)
            compare(ked.screen.get_bg(0,0),[1,2,3])
        })
    })
    await section("radio", async function ()
    {
        await section("options", async function ()
        {
            radio.layout(0,0,20,1)
            radio.setItems([{color:[255,255,255],label:'#ffffff'}])
            radio.setSelectedIndex(0)
            radio.draw()
            compare(ked.screen.row(0).includes('#ffffff'),true)
            compare(ked.screen.get_char(0,0),'◖')
            compare(ked.screen.get_char(19,0),'◗')
            compare(ked.screen.get_bg(10,0),[255,255,255])
            radio.setItems([{color:[255,255,255],label:'#ffffff'},{color:[0,0,255],label:'#0000ff'}])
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
            funcol.colorpicker.hide()
        })
    })
    await section("cleanup", async function ()
    {
        funcol.close()
        editor.setup()
    })
}
toExport["colorpicker"]._section_ = true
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
        compare(belt.colorSeglsForText(_k_.G5(_k_.r5("redOnGreen"))),[[[{x:0,bg:[12,60,16],w:10},{x:0,fg:[255,0,0],w:10}]],kseg.segls("redOnGreen")])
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29sb3JwaWNrZXIuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvY29sb3JwaWNrZXIua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FDVSxVQUFBO0lBQVc7SUFBSzs7T0FDTCxjQUFkOztPQUNjLFlBQWQ7O09BQ2MsV0FBVDtPQUFjLGlCQUFkOztPQUNTLFlBQWQ7T0FBb0IsWUFBcEI7O0FBRVAsU0FBVSxJQUFJO0FBQ2QsU0FBVSxJQUFJLE9BQU87QUFDckIsU0FBVSxJQUFJO0FBQ2QsU0FBVSxJQUFJLE9BQU87QUFDckIsVUFBVSxPQUFPO0FBQ2pCLFFBQVUsT0FBTzs7Ozs7UUFNVCxPQUFPLGlCQUFpQjtRQUN4QixPQUFPLE9BQU8sRUFBRSxFQUFFLEdBQUc7UUFFckIsT0FBTyxTQUFRLEtBQUssUUFBUSxNQUFNLEdBQUcsR0FBRyxPQUFPLE9BQU8sTUFBTTtRQUN0QyxRQUF0QixPQUFPLElBQUksV0FBYTtRQUV4QixPQUFPLGlCQUFpQjtRQUN4QixPQUFPLE9BQU8sRUFBRSxFQUFFLEdBQUc7UUFFckIsT0FBTyxTQUFRLEtBQUssUUFBUSxNQUFNLEVBQUUsR0FBRyxPQUFPLE9BQU8sTUFBTTtRQUNyQyxRQUF0QixPQUFPLElBQUksV0FBYTtRQUV4QixPQUFPLFNBQVEsS0FBSyxPQUFPLE1BQU0sR0FBRyxHQUFHLE9BQU8sT0FBTyxNQUFNO1FBQ3JDLFFBQXRCLE9BQU8sSUFBSSxXQUFhO1FBRXhCLE9BQU8sU0FBUSxLQUFLLFVBQVUsTUFBTSxHQUFHLEdBQUcsT0FBTyxPQUFPLE1BQU07Ozs7UUFJOUQsT0FBTyxPQUFNLEtBQUssVUFBVSxhQUFhLEVBQUUsRUFBRSxFQUFFO1FBQy9DLE9BQU87UUFDUCxPQUFPLE9BQU8sVUFBVTtRQUN4QixPQUFPO1FBRVksUUFBbkIsT0FBTyxNQUFNLEVBQUUsTUFBUSxFQUFFLEVBQUUsRUFBRSxFQUFFLE9BQU8sR0FBRyxFQUFFLEVBQUU7UUFFN0MsT0FBTyxPQUFNLEtBQUssVUFBVSxhQUFhLEVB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
