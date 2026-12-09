var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var back, base, baseAfter, bases, before, bg, blockArea, browsemap, bx, by, count, csz, cx, data, drawn, editor, gx, i, id, id0, id2, indentOf, indents, ink, j, keyRoundTrip, kodeLines, kodeScales, li, lines, mapscr, n, old, out, pixels, placedAt, placements, plain, plainSetup, press, quickmap, rect, removals, remove, results, runScale, saved, savedConfig, scale, scaledLine, scaledSetup, scales, screen, scroll, send, setup, state, text, upAndBack, uploads, ups, vx, w, wanted, x, xx, y, yy

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post

import theme from "../theme/theme.js"

import harness from "../util/harness.js"
import config from "../util/config.js"

import vterm from "../view/screen/vterm.js"

import squares from "../util/img/squares.js"

editor = ked.editor
setup = editor.setup
state = editor.state
gx = editor.cells.x
screen = ked.screen
scroll = editor.scroll
csz = ked.screen.t.cellsz
mapscr = editor.mapscr
quickmap = ked.quicky.choices.mapscr
browsemap = ked.browse.choices.mapscr
pixels = [ked.screen.cols * csz[0],ked.screen.rows * csz[1]]

count = function (out, part)
{
    return out.split(part).length - 1
}

drawn = function (draw)
{
    screen.t.out = []
    draw()
    return screen.t.written()
}

vx = function (x)
{
    state.setMainCursor(x,0)
    return state.s.view[0]
}

runScale = function (sel, steps = 2, clear = true)
{
    var i

    state.setSelections(sel)
    for (i = 0; i < steps; i++)
    {
        state.stepScales(1)
    }
    if (clear)
    {
        return state.setSelections([])
    }
}

blockArea = function ()
{
    var r, rows, x

    rows = []
    for (r = 0; r < 3; r++)
    {
        rows.push((function () { var r_a_ = []; for (x = 3; x < 12; x++)  { r_a_.push([screen.get_char(gx + x,r),screen.get_fg(gx + x,r),screen.get_bg(gx + x,r)])  } return r_a_ }).bind(this)())
    }
    return rows
}

placements = function ()
{
    return new vterm(ked.screen.t.cols(),ked.screen.t.rows()).feed(ked.screen.t.written()).placements()
}

placedAt = function (x, y)
{
    return placements().some(function (img)
    {
        return img.x === x && img.y === y
    })
}
toExport["scale"] = async function ()
{
    await section("markdown headings scale by level", async function ()
    {
        setup({ext:'md',scales:{md:{h1:3,h2:2}},lines:['# One','## Two','### Three','#### Four','text']})
        compare(state.lineHeight(0),3)
        compare(state.lineHeight(1),2)
        compare(state.lineHeight(2),1)
        compare(state.lineHeight(3),1)
        compare(state.lineHeight(4),1)
    })
    await section("headings in other files keep their size", async function ()
    {
        setup({ext:'kode',lines:['# One','## Two']})
        compare(state.lineHeight(0),1)
        compare(state.lineHeight(1),1)
    })
    await section("the configured scales change or disable the scaling", async function ()
    {
        setup({ext:'md',lines:['# one','## two','### three','#### four','##### five']})
        state.applyScales({enable:true,md:{h1:6,h2:5,h3:4,h4:3,h5:2}})
        compare(state.lineHeight(0),6)
        compare(state.lineHeight(1),5)
        compare(state.lineHeight(2),4)
        compare(state.lineHeight(3),3)
        compare(state.lineHeight(4),2)
        state.applyScales({enable:false})
        compare(state.lineHeight(0),1)
        compare(state.lineHeight(1),1)
        state.applyScales({})
        compare(state.lineHeight(0),1)
        compare(state.lineHeight(1),1)
        state.applyScales({enable:true,md:{h1:9}})
        compare(state.lineHeight(0),7)
    })
    await section("rowOfLine and lineAtRow", async function ()
    {
        setup({ext:'md',scales:{md:{h1:3,h2:2}},lines:['# One','a','## Two','b']})
        compare(state.rowOfLine(0),0)
        compare(state.rowOfLine(1),3)
        compare(state.rowOfLine(2),4)
        compare(state.rowOfLine(3),6)
        compare(editor.posCell(2,0),[6,0])
        compare(editor.posCell(3,2),[6,4])
        compare(editor.posCell(1,3),[1,6])
        compare(editor.screenCells(0,1,3),[[3,0,3],[6,0,3]])
        compare(editor.screenCells(2,2,4),[[4,4,2],[6,4,2]])
        compare(editor.screenCells(1,0,5),[[0,3,1]])
        compare(state.lineAtRow(0),0)
        compare(state.lineAtRow(2),0)
        compare(state.lineAtRow(3),1)
        compare(state.lineAtRow(4),2)
        compare(state.lineAtRow(5),2)
        compare(state.lineAtRow(6),3)
        compare(state.lineAtRow(7),3)
    })
    await section("lines above the view have negative rows", async function ()
    {
        setup({lines:['a','b','c','d','e','f'],view:[0,4]})
        compare(state.rowOfLine(4),0)
        compare(state.rowOfLine(3),-1)
        compare(state.rowOfLine(1),-3)
    })
    await section("highlights and cursors above the view", async function ()
    {
        setup({layout:[0,0,49,10],view:[0,8],hl:[[0,4,4,4],[0,10,4,10]],init:true,lines:(function () { var r_b_ = []; for (i = 0; i < 20; i++)  { r_b_.push((`line ${i}`))  } return r_b_ }).bind(this)()})
        compare(ked.screen.get_bg(gx,2),theme.highlight.bg)
        compare(ked.screen.get_bg(gx,4),theme.editor.bg)
        setup({view:[0,8],cursors:[[[0,10],[0,4]],{adjust:false}]})
        compare(editor.isCursorVisible([0,4]),false)
        compare(editor.isCursorVisible([0,10]),true)
        compare(ked.screen.c[4][gx].mark,undefined)
        compare(ked.screen.c[2][gx].mark,'multi')
    })
    await section("posForCell", async function ()
    {
        setup({ext:'md',scales:{md:{h1:3,h2:2}},lines:['# One','a','## Two']})
        compare(state.posForCell(0,0),[0,0])
        compare(state.posForCell(2,0),[0,0])
        compare(state.posForCell(3,0),[1,0])
        compare(state.posForCell(5,0),[1,0])
        compare(state.posForCell(6,0),[2,0])
        compare(state.posForCell(0,3),[0,1])
        compare(state.posForCell(3,3),[3,1])
        compare(state.posForCell(0,4),[0,2])
        compare(state.posForCell(1,4),[0,2])
        compare(state.posForCell(3,4),[1,2])
        compare(state.posForCell(6,4),[3,2])
    })
    await section("md", async function ()
    {
        await section("heading", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,49,10],lines:['# One','a','## Two','b']})
            compare(ked.screen.get_char(gx,0),ked.screen.scaled_char('#',3,1))
            compare(ked.screen.get_char(gx + 3,0),ked.screen.scaled_char(' ',3,1))
            compare(ked.screen.get_char(gx + 6,0),ked.screen.scaled_char('O',3,1))
            compare(ked.screen.get_char(gx + 12,0),ked.screen.scaled_char('e',3,1))
            compare(ked.screen.get_char(gx,3),'a')
            compare(ked.screen.get_char(gx,4),ked.screen.scaled_char('#',2,1))
            compare(ked.screen.get_char(gx + 2,4),ked.screen.scaled_char('#',2,1))
            compare(ked.screen.get_char(gx + 6,4),ked.screen.scaled_char('T',2,1))
            compare(ked.screen.get_char(gx,6),'b')
        })
        await section("a scaled character at the right edge", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,20,6],lines:['# abc'],hide:'mapscr'})
            compare(editor.cells.cols,15)
            compare(ked.screen.get_char(gx + 12,0),ked.screen.scaled_char('c',3,1))
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,19,6],init:true})
            compare(editor.cells.cols,14)
            compare(ked.screen.get_char(gx + 12,0),' ')
        })
        await section("the cursor sits on the scaled line", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,49,10],lines:['# One','## Two','text'],mc:[0,1]})
            compare(ked.screen.c[3][gx].mark,'main')
        })
        await section("horizontal scrolling", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8],lines:['# abc','abc'],view:[0,0],hide:'mapscr'})
            compare(ked.screen.get_char(gx + 6,0),ked.screen.scaled_char('a',3,1))
            compare(ked.screen.get_char(gx + 1,3),'b')
            compare(editor.cells.cols,20)
            setup({ext:'md',scales:{md:{h1:3,h2:2}},view:[1,0]})
            compare(ked.screen.get_char(gx + 5,0),ked.screen.scaled_char('a',3,1))
            compare(ked.screen.get_char(gx,3),'b')
            compare(state.posForCell(0,0),[0,0])
            compare(state.posForCell(5,0),[2,0])
            setup({ext:'md',scales:{md:{h1:3,h2:2}},cursors:[[[2,0]],{main:0,adjust:false}]})
            compare(ked.screen.c[0][gx + 5].mark,'main')
            compare(editor.isCursorVisible([2,0]),true)
            setup({ext:'md',scales:{md:{h1:3,h2:2}},view:[0,0],cursors:[[[10,0]],{main:0,adjust:true}]})
            compare(state.s.view[0],10)
        })
        await section("the block rectangle of the previous frame is erased", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8],lines:['# big','a','b','c','d','e','f','g','h'],view:[0,0],init:true})
            compare(ked.screen.renderString().startsWith('\x1b[H'),true)
            state.scrollView('down')
            editor.draw()
            compare(ked.screen.renderString().startsWith(`\x1b[1;${gx + 1}H\x1b[15X\x1b[2;${gx + 1}H\x1b[15X\x1b[3;${gx + 1}H\x1b[15X\x1b[H`),true)
        })
    })
    await section("a popup over a scaled line erases the block under it", async function ()
    {
        setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,45,12],mc:[2,0],init:true,lines:['fu','# funky1','# funky2'],func:function ()
        {
            return editor.complete.complete()
        }})
        compare(ked.screen.renderString().startsWith(`\x1b[2;${gx + 1}H\x1b[11X`),true)
        compare(ked.screen.get_char(gx + 11,1),' ')
    })
    await section("a cleared rectangle never leaves half a block", async function ()
    {
        var list = [2,6,10,14,18]
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            cx = list[_c_]
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,45,12],mc:[cx,0],init:true,lines:['fu  fu  fu  fu  fu','# funky1','# funky2'],func:function ()
            {
                return editor.complete.complete()
            }})
            rect = ked.screen.eraseRects[0]
            var list1 = _k_.list(ked.screen.frameBlocks)
            for (var _d_ = 0; _d_ < list1.length; _d_++)
            {
                bx = list1[_d_][0]
                by = list1[_d_][1]
                scale = list1[_d_][2]
                w = list1[_d_][3]
                if (bx > rect[2])
                {
                    continue
                }
                if (bx + scale * w - 1 < rect[0])
                {
                    continue
                }
                if (by > rect[3])
                {
                    continue
                }
                if (by + scale - 1 < rect[1])
                {
                    continue
                }
                for (xx = bx; xx <= bx + scale * w - 1; xx++)
                {
                    for (yy = by; yy <= by + scale - 1; yy++)
                    {
                        compare((!_k_.empty(ked.screen.get_char(xx,yy))),true)
                    }
                }
            }
        }
        editor.complete.hide()
    })
    await section("the buffer height is measured in display rows", async function ()
    {
        setup({ext:'md',scales:{md:{h1:3,h2:2}},lines:['# a','b','## c','d']})
        compare(state.totalRows(),7)
        compare(state.rowsBeforeLine(0),0)
        compare(state.rowsBeforeLine(1),3)
        compare(state.rowsBeforeLine(2),4)
        compare(state.rowsBeforeLine(3),6)
        compare(state.rowsBeforeLine(4),7)
        compare(state.lineAtAbsoluteRow(0),0)
        compare(state.lineAtAbsoluteRow(2),0)
        compare(state.lineAtAbsoluteRow(3),1)
        compare(state.lineAtAbsoluteRow(4),2)
        compare(state.lineAtAbsoluteRow(5),2)
        compare(state.lineAtAbsoluteRow(6),3)
        compare(state.lineAtAbsoluteRow(99),3)
        state.setView([0,2])
        compare(state.viewTopRow(),4)
        compare(state.rowOfLine(3),2)
        compare(state.rowOfLine(0),-4)
        state.syntax.setExt('txt')
        compare(state.totalRows(),4)
        state.syntax.setExt('md')
        compare(state.totalRows(),7)
    })
    await section("the scroll offset moves the view inside a line", async function ()
    {
        setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,3],lines:['# a','b','## c','d'],view:[0,0]})
        state.setScrollTop(2)
        compare(state.viewTopRow(),2)
        compare(state.rowOfLine(0),-2)
        compare(state.rowOfLine(1),1)
        compare(state.rowOfLine(2),2)
        state.setScrollTop(4)
        compare(state.s.view[1],2)
        compare(state.s.scrollOffset,0)
    })
    await section("the wheel scrolls a scaled line one row at a time", async function ()
    {
        setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,3],lines:['# abc','a','b','c'],view:[0,0]})
        state.scrollView('down')
        compare(state.viewTopRow(),1)
        compare(state.s.view[1],0)
        compare(state.rowOfLine(1),2)
        state.scrollView('down')
        compare(state.viewTopRow(),2)
        compare(state.rowOfLine(1),1)
        state.scrollView('down')
        compare(state.viewTopRow(),3)
        compare(state.s.view[1],1)
        compare(state.rowOfLine(1),0)
    })
    await section("squares tilesInRect", async function ()
    {
        squares.csz = [10,20]
        compare(squares.tilesInRect(0,0,10,10),[[0,0,0,0,10,10]])
        compare(squares.tilesInRect(5,5,5,5),[[0,0,5,5,5,5]])
        compare(squares.tilesInRect(15,15,5,10),[[1,0,5,15,5,5],[1,1,5,0,5,5]])
        compare(squares.tilesInRect(10,15,10,30),[[1,0,0,15,10,5],[1,1,0,0,10,20],[1,2,0,0,10,5]])
        compare(squares.tilesInRect(5,0,15,10),[[0,0,5,0,5,10],[1,0,0,0,10,10]])
        compare(squares.tilesInRect(15,0,15,10),[[1,0,5,0,5,10],[2,0,0,0,10,10]])
        compare(squares.tilesInRect(5,5,25,15),[[0,0,5,5,5,15],[1,0,0,5,10,15],[2,0,0,5,10,15]])
        compare(squares.tilesInRect(15,25,15,15),[[1,1,5,5,5,15],[2,1,0,5,10,15]])
        compare(squares.tilesInRect(0,0,25,25),[[0,0,0,0,10,20],[1,0,0,0,10,20],[2,0,0,0,5,20],[0,1,0,0,10,5],[1,1,0,0,10,5],[2,1,0,0,5,5]])
    })
    await section("cursor margins take rows or screen percentages", async function ()
    {
        setup({hide:'mapscr',layout:[0,0,45,20]})
        compare(state.marginValue(7,3),7)
        compare(state.marginValue(0,3),0)
        compare(state.marginValue('25%',3),5)
        compare(state.marginValue('50%',3),10)
        compare(state.marginValue(null,3),3)
        saved = config.data
        config.data = {cursor:{topOffset:3,bottomOffset:'25%'}}
        compare(state.viewMargin('topOffset',7),3)
        compare(state.viewMargin('bottomOffset',7),5)
        config.data = saved
    })
    await section("screen", async function ()
    {
        await section("scaled_char", async function ()
        {
            compare(screen.scaled_char('x',2,1),'\x1b]66;s=2:w=1;x\x07')
            compare(screen.scaled_char('🌈',3,2),'\x1b]66;s=3:w=2;🌈\x07')
        })
        await section("add_scaled", async function ()
        {
            screen.init()
            compare(screen.add_scaled(0,0,'x',null,null,2),2)
            compare(screen.get_char(0,0),'\x1b]66;s=2:w=1;x\x07')
            compare(screen.get_char(1,0),null)
            compare(screen.get_char(0,1),'\x1b[2C')
            compare(screen.get_char(1,1),null)
            compare(screen.add_scaled(5,0,'🌈',null,null,2),4)
            compare(screen.get_char(5,0),'\x1b]66;s=2:w=2;🌈\x07')
            compare(screen.get_char(6,0),null)
            compare(screen.get_char(5,1),'\x1b[4C')
            compare(screen.get_char(8,1),null)
        })
        await section("erase_scaled", async function ()
        {
            screen.init()
            screen.renderString()
            screen.set(2,3,'X',null,null)
            screen.set_bg(2,3,[7,8,9])
            screen.erase_scaled(2,3,5,3)
            compare(screen.get_char(2,3),' ')
            compare(screen.get_bg(2,3),[7,8,9])
            compare(screen.renderString().startsWith("\x1b[4;3H\x1b[4X"),true)
        })
        await section("erase_blocks", async function ()
        {
            screen.init()
            screen.add_scaled(3,0,'B',null,null,3)
            compare(screen.isBlock(3,0),true)
            compare(screen.isBlock(5,2),true)
            screen.erase_scaled(3,2,5,2)
            compare(screen.isBlock(3,0),false)
            compare(screen.isBlock(5,2),false)
            compare(screen.get_char(3,0),' ')
            screen.init()
            screen.add_scaled(3,0,'B',null,null,3)
            screen.add_scaled(12,0,'C',null,null,3)
            screen.erase_blocks(5,2,5,2,false)
            compare(screen.isBlock(3,0),false)
            compare(screen.frameBlocks.length,2)
            screen.erase_blocks(5,2,5,2)
            compare(screen.frameBlocks.length,1)
            compare(screen.isBlock(12,0),true)
            screen.init()
            screen.add_scaled(3,0,'A',null,null,3)
            screen.add_scaled(6,0,'B',null,null,3)
            screen.erase_blocks(5,1,7,1)
            screen.add_scaled(5,1,'X',null,null,3)
            compare(screen.get_char(3,0),' ')
            compare(screen.get_char(6,0),' ')
            compare(screen.isBlock(5,1),true)
            compare(screen.isBlock(3,0),false)
            compare(screen.isBlock(6,0),false)
        })
    })
    await section("scrollbar", async function ()
    {
        await section("knob", async function ()
        {
            lines = (function () { var r_e_ = []; for (i = 0; i < 20; i++)  { r_e_.push('text')  } return r_e_ }).bind(this)()
            lines[5] = '# h1'
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,45,10],hide:'mapscr',lines:lines})
            compare(scroll.isActive(),true)
            compare(scroll.knobHeight(csz),90)
            compare(scroll.knobOffset(csz),0)
            setup({ext:'md',scales:{md:{h1:3,h2:2}},view:[0,state.maxViewLine()]})
            compare(scroll.knobOffset(csz),110)
            compare((scroll.knobOffset(csz) + scroll.knobHeight(csz)),200)
            setup({lines:['a','b','c']})
            compare(scroll.isActive(),false)
            compare(scroll.knobHeight(csz),0)
            compare(scroll.knobOffset(csz),0)
        })
        await section("clicking reaches the last display rows", async function ()
        {
            lines = (function () { var r_f_ = []; for (i = 0; i < 20; i++)  { r_f_.push('text')  } return r_f_ }).bind(this)()
            lines.push('# h1')
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,45,10],hide:'mapscr',lines:lines,view:[0,0]})
            scroll.scrollToPixel([0,180])
            compare(state.s.view[1],state.maxViewLine())
            compare(state.s.view[1],13)
        })
    })
    await section("view", async function ()
    {
        await section("the view scrolls so a tall line fits", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,6],hide:'mapscr',mc:[0,6],lines:['a','b','c','d','e','f','# h1']})
            compare(state.s.view[1],3)
        })
        await section("a scaled line needs a larger horizontal offset", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8],hide:'mapscr',mc:[20,0],lines:['# a long heading line']})
            compare(state.s.view[0],40)
        })
        await section("the view travels behind the last visible character", async function ()
        {
            setup({layout:[0,0,15,4],hide:'mapscr',lines:['abcdefghijkl']})
            compare(vx(9),0)
            compare(vx(10),0)
            compare(vx(11),1)
            compare(vx(12),2)
            compare(vx(8),0)
            compare(vx(1),0)
        })
        await section("a scaled cursor travels behind the last cell too", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,17,4],hide:'mapscr',lines:['# abcdef']})
            compare(vx(4),0)
            compare(vx(5),3)
            compare(vx(1),0)
        })
        await section("cursor offset", async function ()
        {
            saved = config.data
            config.data = {cursor:{leftOffset:0}}
            setup({layout:[0,0,15,4],hide:'mapscr',lines:['abcdefghijkl']})
            compare(vx(12),2)
            compare(vx(8),2)
            compare(vx(2),2)
            compare(vx(1),0)
            config.data = {cursor:{rightOffset:2,leftOffset:3}}
            setup({lines:['abcdefghijklmnopqrstuv']})
            compare(vx(8),0)
            compare(vx(9),1)
            compare(vx(12),4)
            compare(vx(7),4)
            compare(vx(6),0)
            compare(vx(15),7)
            compare(vx(10),7)
            compare(vx(9),6)
            config.data = saved
        })
        await section("a short file with a tall line scrolls to its end", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,6],hide:'mapscr',lines:['# h1','a','b','c','d']})
            compare(state.maxViewLine(),1)
            state.scrollView('down',3)
            compare(state.s.view[1],1)
            setup({ext:'md',scales:{md:{h1:3,h2:2}},mc:[0,6],lines:['# h1','a','b','c','d','e','f']})
            compare(state.maxViewLine(),1)
            compare(state.s.view[1],1)
        })
        await section("the gutter numbers a scaled line on its first row", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,35,10],hide:'mapscr',lines:['# One','a','b']})
            compare(screen.row(0).startsWith('   1 '),true)
            compare(screen.row(1).slice(0,gx).trim(),'')
            compare(screen.row(2).slice(0,gx).trim(),'')
            compare(screen.row(3).startsWith('   2 '),true)
            compare(screen.row(4).startsWith('   3 '),true)
        })
        await section("a cut top line is blanked while the rest moves", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8],hide:'mapscr',lines:['# abc','a','b','c','d','e','f','g','h','i','j']})
            compare(screen.get_char(gx,0),screen.scaled_char('#',3,1))
            compare(screen.get_char(gx,3),'a')
            setup({ext:'md',scales:{md:{h1:3,h2:2}},func:function ()
            {
                return state.setScrollTop(1)
            }})
            compare(screen.get_char(gx,0),' ')
            compare(screen.get_char(gx,1),' ')
            compare(screen.get_char(gx,2),'a')
            compare(screen.get_char(gx,3),'b')
            setup({ext:'md',scales:{md:{h1:3,h2:2}},func:function ()
            {
                return state.setScrollTop(2)
            }})
            compare(screen.get_char(gx,0),' ')
            compare(screen.get_char(gx,1),'a')
            compare(screen.get_char(gx,2),'b')
            setup({ext:'md',scales:{md:{h1:3,h2:2}},func:function ()
            {
                return state.setScrollTop(3)
            }})
            compare(screen.get_char(gx,0),'a')
            compare(screen.get_char(gx,1),'b')
        })
        await section("layout keeps the row offset", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8],hide:'mapscr',lines:['# abc','a','b','c','d','e','f','g','h','i','j'],func:function ()
            {
                return state.setScrollTop(1)
            }})
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8]})
            compare(state.viewTopRow(),1)
            compare(state.s.scrollOffset,1)
        })
        await section("moving the cursor into view clears the scroll offset", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8],hide:'mapscr',lines:['# abc','a','b','c','d','e','f','g','h','i','j'],func:function ()
            {
                return state.setScrollTop(1)
            }})
            setup({ext:'md',scales:{md:{h1:3,h2:2}},mc:[0,0]})
            compare(state.viewTopRow(),0)
            compare(editor.isCursorVisible([0,0]),true)
        })
        await section("entering a scaled line at the margin scrolls one row", async function ()
        {
            saved = config.data
            config.data = {cursor:{topOffset:2,bottomOffset:10}}
            lines = (function () { var r_10_ = []; for (i = 0; i < 20; i++)  { r_10_.push('text')  } return r_10_ }).bind(this)()
            lines[9] = '# h'
            setup({ext:'md',scales:{md:{h1:7}},layout:[0,0,25,20],hide:'mapscr',lines:lines,view:[0,0],cursors:[[[0,9]],{main:0,adjust:{policy:'move',mc:[0,8]}}]})
            compare(state.viewTopRow(),1)
            compare(state.s.view[1],1)
            compare(state.s.scrollOffset,0)
            compare(state.rowOfLine(9),8)
            compare(editor.isCursorVisible([0,9]),true)
            config.data = saved
        })
        await section("a cursor scroll uses the row offset, not a line jump", async function ()
        {
            saved = config.data
            config.data = {cursor:{topOffset:2,bottomOffset:2}}
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,10],hide:'mapscr',view:[0,0],lines:['# h','a','b','c','d','e','f','g','h','i','j'],cursors:[[[0,7]],{main:0,adjust:{policy:'move',mc:[0,6]}}]})
            compare(state.s.view[1],0)
            compare(state.s.scrollOffset,1)
            compare(state.viewTopRow(),1)
            compare(screen.get_char(gx,0),' ')
            compare(screen.get_char(gx,1),' ')
            compare(screen.get_char(gx,2),'a')
            config.data = saved
        })
    })
    await section("runs", async function ()
    {
        await section("a sue scale run grows upwards from its line", async function ()
        {
            setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaa','bbb','xx BIG yy'],func:function ()
            {
                return runScale([[3,2,6,2]])
            }})
            compare(screen.get_char(gx + 3,0).includes(']66;s=3'),true)
            compare(screen.get_char(gx + 4,0),null)
            compare(screen.get_char(gx + 9,0).includes(']66;s=3'),true)
            compare(screen.get_char(gx + 3,2),"\x1b[3C")
            compare(screen.get_char(gx + 12,2),' ')
        })
        await section("a wide character in a run starts at its cell", async function ()
        {
            setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaa','bbb','xx 🧑‍🌾 yy'],func:function ()
            {
                return runScale([[3,2,4,2]])
            }})
            compare(screen.get_char(gx + 3,0).includes(']66;s=3:w=2;🧑‍🌾'),true)
            compare(screen.get_char(gx + 10,2),'y')
            setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaa','bbb','x 字 🧑‍🌾 yy'],func:function ()
            {
                return runScale([[4,2,5,2]])
            }})
            compare(screen.get_char(gx + 5,0).includes(']66;s=3:w=2;🧑‍🌾'),true)
            compare(screen.get_char(gx + 12,2),'y')
        })
        await section("a run below removes the glyphs it overlaps", async function ()
        {
            setup({layout:[0,0,45,10],hide:'mapscr',init:true,mc:[0,8],lines:['x','x','abcdef','x','x','1234🧑‍🌾','x','x','x'],func:function ()
            {
                return state.loadSue([{x:0,y:2,value:[41,-1,1,3]},{x:6,y:2,value:[99,-1,1,41]},{x:4,y:5,value:[41,-1,1,6]},{x:5,y:5,value:[99,-1,1,41]}])
            }})
            compare(screen.get_char(gx + 0,0).includes(']66;s=3:w=1;a'),true)
            compare(screen.get_char(gx + 3,0),' ')
            compare(screen.get_char(gx + 3,1),' ')
            compare(screen.get_char(gx + 3,2),' ')
            compare(screen.get_char(gx + 4,0).includes(']66;s=6:w=2;🧑‍🌾'),true)
            compare(screen.get_char(gx + 16,0),' ')
            compare(screen.get_char(gx + 17,2),' ')
            compare(screen.get_char(gx + 0,1),'\x1b[3C')
        })
        await section("a run does not shift the syntax after it", async function ()
        {
            setup({ext:'kode',layout:[0,0,65,10],hide:'mapscr',mc:[0,8],init:true,lines:["x = 'hi' # note"]})
            plain = screen.get_fg(gx + 14,0)
            setup({ext:'kode',init:true,func:function ()
            {
                return runScale([[0,0,1,0]],1)
            }})
            compare(screen.get_fg(gx + 15,0),plain)
        })
        await section("a colour after a run lands on its grapheme", async function ()
        {
            setup({layout:[0,0,45,10],hide:'mapscr',mc:[0,8],init:true,lines:['aa FOO bb'],func:function ()
            {
                runScale([[3,0,6,0]],1)
                return state.setSue(7,0,[31,2,1,'#ff0000'])
            }})
            compare(screen.get_fg(gx + 9,0),[255,255,255])
            compare(screen.get_fg(gx + 10,0),[255,0,0])
            compare(screen.get_fg(gx + 11,0),[255,0,0])
        })
        await section("a cursor in a run grows with it, at both ends", async function ()
        {
            setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaa','bbb','xx BIG yy'],func:function ()
            {
                return runScale([[3,2,6,2]])
            }})
            compare(editor.cursorRunScale([2,2]),1)
            compare(editor.cursorRunScale([3,2]),3)
            compare(editor.cursorRunScale([4,2]),3)
            compare(editor.cursorRunScale([6,2]),3)
            compare(editor.cursorRunScale([7,2]),1)
            compare(editor.cursorRowAndScale([3,2]),[0,3])
            compare(editor.cursorRowAndScale([5,2]),[0,3])
            setup({init:true,cursors:[[5,2]]})
            compare(screen.c[0][gx + 9].mark,'main')
            setup({init:true,cursors:[[3,2]]})
            compare(screen.c[0][gx + 3].mark,'main')
        })
        await section("typing at the start of a run is drawn in the run", async function ()
        {
            setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaa','bbb','xx BIG yy'],func:function ()
            {
                runScale([[3,2,6,2]])
                state.setMainCursor(3,2)
                return state.insert('X')
            }})
            compare(screen.get_char(gx + 3,0).includes(']66;s=3'),true)
            compare(screen.get_char(gx + 6,0).includes(']66;s=3'),true)
        })
        await section("cursors past the end of a line are drawn there", async function ()
        {
            setup({layout:[0,0,45,8],hide:'mapscr',init:true,lines:['abcdef','ab','abcd'],cursors:[[[5,0],[5,1],[5,2]],{main:0}]})
            compare(screen.c[0][gx + 5].mark,'main')
            compare(screen.c[1][gx + 5].mark,'multi')
            compare(screen.c[2][gx + 5].mark,'multi')
            compare(screen.c[1][gx + 2].mark,undefined)
            compare(screen.c[2][gx + 4].mark,undefined)
        })
        await section("a selection over a run shows on the scaled text", async function ()
        {
            setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaa','bbb','xx BIG yy'],func:function ()
            {
                return runScale([[3,2,6,2]],2,false)
            }})
            compare(screen.get_bg(gx + 3,0),editor.color.selection.span)
            compare(screen.get_bg(gx + 9,0),editor.color.selection.span)
        })
        await section("every cell of a block belongs to the block", async function ()
        {
            setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaaaaaaa','bbb','xx BIG yy'],func:function ()
            {
                return runScale([[3,2,6,2]])
            }})
            compare(editor.cells.isScaled(3,0),true)
            compare(editor.cells.isScaled(4,0),true)
            compare(editor.cells.isScaled(5,0),true)
            compare(editor.cells.isScaled(6,0),true)
            compare(editor.cells.isScaled(8,0),true)
            compare(editor.cells.isScaled(3,1),true)
            compare(editor.cells.isScaled(12,0),false)
            compare(editor.cells.isScaled(3,3),false)
        })
        await section("completion is skipped when a run follows the cursor", async function ()
        {
            setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aa FOO bb'],func:function ()
            {
                return runScale([[3,0,6,0]],1)
            }})
            setup({cursors:[[6,0]]})
            compare(editor.complete.hasScaledTextAfterCursor(),false)
            setup({cursors:[[5,0]]})
            compare(editor.complete.hasScaledTextAfterCursor(),true)
            setup({cursors:[[2,0]]})
            compare(editor.complete.hasScaledTextAfterCursor(),true)
            setup({cursors:[[7,0]]})
            compare(editor.complete.hasScaledTextAfterCursor(),false)
        })
        await section("covered lines", async function ()
        {
            await section("a selection skips the block", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,cursors:[[0,2]],lines:['aaaaaaaa','bbb','xx BIG yy'],func:function ()
                {
                    return runScale([[3,2,6,2]])
                }})
                before = blockArea()
                setup({init:true,func:function ()
                {
                    return state.setSelections([[0,0,8,0]])
                }})
                compare(blockArea(),before)
            })
            await section("a colour does not paint the block", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaaaaaaa','bbb','xx BIG yy'],func:function ()
                {
                    return runScale([[3,2,6,2]])
                }})
                before = blockArea()
                setup({init:true,func:function ()
                {
                    return state.setSue(3,0,[32,6,1,'#00ff00'])
                }})
                compare(blockArea(),before)
            })
            await section("a highlight skips the block", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaaaaaaa','bbb','xx BIG yy'],func:function ()
                {
                    return runScale([[3,2,6,2]])
                }})
                before = blockArea()
                setup({init:true,hl:[[0,0,8,0]]})
                compare(blockArea(),before)
            })
            await section("a yank flash skips the block", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaaaaaaa','bbb','xx BIG yy'],func:function ()
                {
                    return runScale([[3,2,6,2]])
                }})
                before = blockArea()
                setup({init:true,func:function ()
                {
                    return state.novim.yankFlash = [[0,0,8,0]]
                }})
                compare(blockArea(),before)
            })
        })
        await section("the blocks of a scaled line", async function ()
        {
            await section("a selection reaches them", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaaa','bbbb'],mc:[0,0],stepScales:2,selections:[[0,0,2,0]],func:function ()
                {
                    return state.setCursors([[0,1]])
                }})
                compare(screen.get_bg(gx + 0,0),editor.color.selection.span)
                compare(screen.get_bg(gx + 1,0),editor.color.selection.span)
                compare(screen.get_bg(gx + 3,0),editor.color.selection.span)
                compare(screen.get_bg(gx + 6,0),editor.color.bg)
            })
            await section("a background fills them", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaaa','bbbb'],mc:[0,0],stepScales:2,func:function ()
                {
                    state.setSue(0,0,[32,2,1,'#00ff00'])
                    return state.setCursors([[0,1]])
                }})
                compare(screen.get_bg(gx + 0,0),[0,255,0])
                compare(screen.get_bg(gx + 1,0),[0,255,0])
                compare(screen.get_bg(gx + 3,0),[0,255,0])
                compare(screen.get_bg(gx + 6,0),editor.color.bg)
            })
            await section("a colour reaches them", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaaa','bbbb'],mc:[0,0],stepScales:2,func:function ()
                {
                    state.setSue(0,0,[31,4,1,'#ff0000'])
                    return state.setCursors([[0,1]])
                }})
                compare(screen.get_fg(gx + 0,0),[255,0,0])
                compare(screen.get_fg(gx + 3,0),[255,0,0])
                compare(screen.get_fg(gx + 6,0),[255,0,0])
                compare(screen.get_fg(gx + 9,0),[255,0,0])
            })
            await section("a yank flash reaches them", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaaa','bbbb'],mc:[0,0],stepScales:2,func:function ()
                {
                    state.setCursors([[0,1]])
                    return state.novim.yankFlash = [[0,0,4,0]]
                }})
                compare(screen.get_bg(gx + 0,0),editor.color.yank)
                compare(screen.get_bg(gx + 3,0),editor.color.yank)
                compare(screen.get_bg(gx + 6,0),editor.color.yank)
            })
            await section("a highlight reaches them", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaaa','bbbb'],mc:[0,0],stepScales:2,func:function ()
                {
                    state.setCursors([[0,1]])
                    return state.setHighlights([[0,0,2]])
                }})
                compare(screen.get_bg(gx + 0,0),editor.color.highlight.bg)
                compare(screen.get_bg(gx + 3,0),editor.color.highlight.bg)
                compare(screen.get_bg(gx + 6,0),editor.color.bg)
                compare(screen.c[0][gx].mark,'highlight')
            })
        })
        await section("the blocks of a run", async function ()
        {
            await section("a selection reaches them", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['a','b','c','xx BIG yy'],func:function ()
                {
                    runScale([[3,3,6,3]],2,false)
                    return state.setCursors([[0,2]])
                }})
                compare(screen.get_bg(gx + 3,1),editor.color.selection.span)
                compare(screen.get_bg(gx + 4,1),editor.color.selection.span)
                compare(screen.get_bg(gx + 6,1),editor.color.selection.span)
            })
            await section("a colour reaches them", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['a','b','c','xx BIG yy'],func:function ()
                {
                    runScale([[3,3,6,3]])
                    state.setCursors([[0,2]])
                    return state.setSue(3,3,[32,3,1,'#00ff00'])
                }})
                compare(screen.get_bg(gx + 3,1),[0,255,0])
                compare(screen.get_bg(gx + 4,1),[0,255,0])
                compare(screen.get_bg(gx + 6,1),[0,255,0])
                compare(screen.get_bg(gx + 7,1),[0,255,0])
                compare(screen.get_bg(gx + 9,1),[0,255,0])
            })
            await section("a yank flash reaches them", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['a','b','c','xx BIG yy'],func:function ()
                {
                    runScale([[3,3,6,3]])
                    state.setCursors([[0,2]])
                    return state.novim.yankFlash = [[3,3,6,3]]
                }})
                compare(screen.get_bg(gx + 3,1),editor.color.yank)
                compare(screen.get_bg(gx + 4,1),editor.color.yank)
                compare(screen.get_bg(gx + 6,1),editor.color.yank)
                compare(screen.get_bg(gx + 9,1),editor.color.yank)
            })
            await section("a highlight reaches them", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['a','b','c','xx BIG yy'],func:function ()
                {
                    runScale([[3,3,6,3]])
                    state.setCursors([[0,2]])
                    return state.setHighlights([[3,3,6]])
                }})
                compare(screen.get_bg(gx + 3,1),editor.color.highlight.bg)
                compare(screen.get_bg(gx + 4,1),editor.color.highlight.bg)
                compare(screen.get_bg(gx + 6,1),editor.color.highlight.bg)
                compare(screen.get_bg(gx + 1,2),editor.color.bg)
            })
        })
        await section("the cells of plain lines", async function ()
        {
            await section("a background covers its columns", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaaaaa','bbbb'],func:function ()
                {
                    state.setSue(1,0,[33,3,1,'#ff0000','#00ff00'])
                    return state.setCursors([[0,1]])
                }})
                compare(screen.get_bg(gx + 0,0),editor.color.bg)
                compare(screen.get_bg(gx + 1,0),[0,255,0])
                compare(screen.get_bg(gx + 3,0),[0,255,0])
                compare(screen.get_fg(gx + 3,0),[255,0,0])
                compare(screen.get_bg(gx + 4,0),editor.color.bg)
                compare(screen.get_fg(gx + 4,0),screen.get_fg(gx + 0,0))
            })
            await section("a background is clipped by the view", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['a'.repeat(80),'bbbb'],func:function ()
                {
                    state.setSue(1,0,[32,6,1,'#00ff00'])
                    state.setCursors([[0,1]])
                    return state.setView([3,0])
                }})
                compare(screen.get_bg(gx + 0,0),[0,255,0])
                compare(screen.get_bg(gx + 3,0),[0,255,0])
                compare(screen.get_bg(gx + 4,0),editor.color.bg)
            })
            await section("a background ends with its line", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaa','bbbb'],func:function ()
                {
                    state.setSue(1,0,[32,9,1,'#00ff00'])
                    return state.setCursors([[0,1]])
                }})
                compare(screen.get_bg(gx + 2,0),[0,255,0])
                compare(screen.get_bg(gx + 3,0),editor.color.empty)
            })
        })
    })
}
toExport["scale"]._section_ = true
toExport["scaled indent"] = async function ()
{
    text = function (li)
    {
        return kseg.str(state.s.lines[li])
    }
    savedConfig = null
    scaledSetup = function (on, lines = ['a','b'])
    {
        savedConfig = (savedConfig != null ? savedConfig : config.data)
        config.data = {indent:{scaled:on}}
        setup({lines:lines,mc:[0,0],hide:'mapscr'})
        return state.stepScales(1)
    }
    plainSetup = function (on, lines, mc = [0,0])
    {
        savedConfig = (savedConfig != null ? savedConfig : config.data)
        config.data = {indent:{scaled:on}}
        return setup({lines:lines,mc:mc,hide:'mapscr'})
    }
    await section("stepping a line scale rescales its indent", async function ()
    {
        plainSetup(true,['        a','b'],[8,0])
        state.stepScales(1)
        compare(text(0),'    a')
        compare(state.mainCursor(),[4,0])
        compare(state.lineScale(0),2)
        state.stepScales(-1)
        compare(text(0),'        a')
        compare(state.mainCursor(),[8,0])
        compare(state.lineScale(0),1)
    })
    indents = [0,1,2,3,5,6,7,9,11,13]
    upAndBack = function (n, ups, downs, how)
    {
        plainSetup(true,[_k_.lpad(n) + 'a','b'])
        for (i = 0; i < ups; i++)
        {
            state.stepScales(1)
        }
        for (i = 0; i < downs; i++)
        {
            state.stepScales(-1)
        }
        if (how === 'clear')
        {
            state.clearScales()
        }
        return text(0).length - 1
    }
    await section("six upscales and six downscales return to the start", async function ()
    {
        compare(indents.map(function (n)
        {
            return upAndBack(n,6,6)
        }),indents)
    })
    await section("any partial way up and down returns to the start", async function ()
    {
        compare(indents.map(function (n)
        {
            return upAndBack(n,3,3)
        }),indents)
        compare(indents.map(function (n)
        {
            return upAndBack(n,5,2)
        }),indents.map(function (n)
        {
            return upAndBack(n,3,0)
        }))
    })
    await section("clearing equals stepping down", async function ()
    {
        compare(indents.map(function (n)
        {
            return upAndBack(n,6,0,'clear')
        }),indents)
        compare(indents.map(function (n)
        {
            return upAndBack(n,4,0,'clear')
        }),indents.map(function (n)
        {
            return upAndBack(n,4,4)
        }))
        compare(indents.map(function (n)
        {
            return upAndBack(n,5,2,'clear')
        }),indents)
    })
    kodeLines = ['class Foo','    bar: ->','        if x','            y = 1','                z = 2','        w = 3']
    kodeScales = {enable:true,kode:{class:7,section:{top:2},bang:7}}
    press = function (combo)
    {
        editor.grabFocus()
        editor.onKey(combo,{type:'press',combo:combo,char:''})
        return editor.draw()
    }
    keyRoundTrip = function (li, x, ups, downs)
    {
        plainSetup(true,kodeLines,[x,li])
        for (i = 0; i < ups; i++)
        {
            press('shift+alt+=')
        }
        for (i = 0; i < downs; i++)
        {
            press('shift+alt+-')
        }
        return kodeLines.map(function (l, i)
        {
            return text(i)
        })
    }
    await section("the keys scale the line", async function ()
    {
        plainSetup(true,kodeLines,[8,2])
        for (i = 0; i < 6; i++)
        {
            press('shift+alt+=')
        }
        compare(state.lineScale(2),7)
        compare(text(2),' if x')
        for (i = 0; i < 6; i++)
        {
            press('shift+alt+-')
        }
        compare(state.lineScale(2),1)
    })
    await section("kode lines return to their indent through the keys", async function ()
    {
        compare(keyRoundTrip(2,0,6,6),kodeLines)
        compare(keyRoundTrip(2,9,6,6),kodeLines)
        compare(keyRoundTrip(3,12,6,6),kodeLines)
        compare(keyRoundTrip(4,16,6,6),kodeLines)
        compare(keyRoundTrip(5,8,6,6),kodeLines)
    })
    await section("kode lines return to their indent with the kode scales", async function ()
    {
        plainSetup(true,kodeLines,[8,2])
        state.applyScales(kodeScales)
        for (i = 0; i < 6; i++)
        {
            press('shift+alt+=')
        }
        for (i = 0; i < 6; i++)
        {
            press('shift+alt+-')
        }
        compare(kodeLines.map(function (l, i)
        {
            return text(i)
        }),kodeLines)
    })
    await section("a loaded kode file returns to its indent", async function ()
    {
        savedConfig = (savedConfig != null ? savedConfig : config.data)
        config.data = {indent:{scaled:true}}
        await ked.load('files/kode/shape.kode')
        before = state.s.lines.map(function (l)
        {
            return kseg.str(l)
        })
        li = before.findIndex(function (l)
        {
            return l.includes("super 'square'")
        })
        state.setCursors([[10,li]])
        for (i = 0; i < 6; i++)
        {
            press('shift+alt+=')
        }
        for (i = 0; i < 6; i++)
        {
            press('shift+alt+-')
        }
        compare(state.s.lines.map(function (l)
        {
            return kseg.str(l)
        }),before)
    })
    await section("the reset key restores every indent from every scale", async function ()
    {
        back = function (n, ups)
        {
            plainSetup(true,[_k_.lpad(n) + 'x','b'],[n,0])
            for (i = 0; i < ups; i++)
            {
                press('shift+alt+=')
            }
            press('shift+alt+0')
            return text(0).length - 1
        }
        results = []
        wanted = []
        for (n = 0; n <= 20; n++)
        {
            for (ups = 1; ups <= 6; ups++)
            {
                results.push(back(n,ups))
                wanted.push(n)
            }
        }
        compare(results,wanted)
    })
    await section("every up and down count restores every indent", async function ()
    {
        back = function (n, ups, downs)
        {
            plainSetup(true,[_k_.lpad(n) + 'x','b'],[n,0])
            for (i = 0; i < ups; i++)
            {
                press('shift+alt+=')
            }
            for (i = 0; i < downs; i++)
            {
                press('shift+alt+-')
            }
            return text(0).length - 1
        }
        results = []
        wanted = []
        for (n = 0; n <= 20; n++)
        {
            for (ups = 1; ups <= 8; ups++)
            {
                results.push(back(n,ups,ups))
                wanted.push(n)
            }
        }
        compare(results,wanted)
    })
    await section("a cursor in the text returns to its column", async function ()
    {
        plainSetup(true,['        abc','b'],[10,0])
        for (i = 0; i < 6; i++)
        {
            state.stepScales(1)
        }
        for (i = 0; i < 6; i++)
        {
            state.stepScales(-1)
        }
        compare(state.mainCursor(),[10,0])
    })
    await section("a full line selection returns to its range", async function ()
    {
        plainSetup(true,['        abc','b'])
        state.setSelections([[0,0,11,0]])
        for (i = 0; i < 6; i++)
        {
            state.stepScales(1)
        }
        for (i = 0; i < 6; i++)
        {
            state.stepScales(-1)
        }
        compare(state.s.selections,[[0,0,11,0]])
    })
    await section("several selected lines return to their own indents", async function ()
    {
        plainSetup(true,['        a','      b','    c','d'])
        state.setSelections([[0,0,9,0],[0,1,7,1],[0,2,5,2]])
        for (i = 0; i < 6; i++)
        {
            state.stepScales(1)
        }
        for (i = 0; i < 6; i++)
        {
            state.stepScales(-1)
        }
        compare([text(0),text(1),text(2),text(3)],['        a','      b','    c','d'])
    })
    await section("undo and redo keep the remembered indent", async function ()
    {
        plainSetup(true,['     a','b'])
        state.stepScales(1)
        state.stepScales(1)
        compare(text(0),'  a')
        state.undo()
        compare(text(0),'   a')
        state.redo()
        compare(text(0),'  a')
        state.undo()
        state.stepScales(-1)
        compare(text(0),'     a')
    })
    await section("a line pushed down keeps its remembered indent", async function ()
    {
        plainSetup(true,['     a','b'])
        state.stepScales(1)
        state.setLines(['x'].concat(state.s.lines.map(function (l)
        {
            return kseg.str(l)
        })))
        state.setCursors([[0,1]])
        compare(state.lineScale(1),2)
        state.stepScales(-1)
        compare(text(1),'     a')
    })
    await section("stepping past the largest scale changes nothing", async function ()
    {
        plainSetup(true,['       a','b'])
        for (i = 0; i < 9; i++)
        {
            state.stepScales(1)
        }
        compare(state.lineScale(0),7)
        for (i = 0; i < 6; i++)
        {
            state.stepScales(-1)
        }
        compare(text(0),'       a')
    })
    await section("a blank indented line returns to its indent", async function ()
    {
        plainSetup(true,['        ','b'])
        for (i = 0; i < 6; i++)
        {
            state.stepScales(1)
        }
        for (i = 0; i < 6; i++)
        {
            state.stepScales(-1)
        }
        compare(text(0),'        ')
    })
    await section("deleting indent while scaled is remembered", async function ()
    {
        plainSetup(true,['        a','b'],[8,0])
        state.stepScales(1)
        state.setCursors([[4,0]])
        state.delete('back')
        compare(text(0),'  a')
        state.stepScales(1)
        state.stepScales(-1)
        compare(text(0),'  a')
        state.stepScales(-1)
        compare(text(0),'    a')
    })
    await section("an edited indent becomes the new base", async function ()
    {
        plainSetup(true,['        a','b'],[8,0])
        state.stepScales(1)
        state.insertTab()
        compare(text(0),'      a')
        state.stepScales(-1)
        compare(text(0),'            a')
    })
    await section("stepping keeps the indent without the toggle", async function ()
    {
        plainSetup(false,['        a','b'],[8,0])
        state.stepScales(1)
        compare(text(0),'        a')
    })
    await section("stepping rounds the indent", async function ()
    {
        plainSetup(true,['     a','      b'])
        state.stepScales(1)
        compare(text(0),'   a')
        state.setCursors([[0,1]])
        state.stepScales(2)
        compare(text(1),'  b')
        compare(state.lineScale(1),3)
    })
    await section("stepping reaches every selected full line", async function ()
    {
        plainSetup(true,['        a','        b','        c'])
        state.setSelections([[0,0,9,1]])
        state.stepScales(1)
        compare(text(0),'    a')
        compare(text(1),'    b')
        compare(text(2),'        c')
    })
    await section("a scaled run leaves the indent alone", async function ()
    {
        plainSetup(true,['        abc','b'])
        state.setSelections([[8,0,9,0]])
        state.stepScales(1)
        compare(text(0),'        abc')
    })
    await section("stepping is one undo step", async function ()
    {
        plainSetup(true,['        a','b'])
        state.stepScales(1)
        state.undo()
        compare(text(0),'        a')
        compare(state.lineScale(0),1)
    })
    await section("stepping moves the areas of the line", async function ()
    {
        plainSetup(true,['        abc','b'])
        state.setSue(8,0,[32,3,1,'#00ff00'])
        state.stepScales(1)
        compare(text(0),'    abc')
        compare(state.s.sue.filter(function (a)
        {
            return a.value[0] === 32
        })[0].x,4)
        compare(state.lineScale(0),2)
    })
    await section("clearing a scale restores the indent", async function ()
    {
        plainSetup(true,['        a','b'],[8,0])
        state.stepScales(1)
        state.clearScales()
        compare(text(0),'        a')
        compare(state.mainCursor(),[8,0])
        compare(state.lineScale(0),1)
    })
    await section("tab indents by the scaled unit", async function ()
    {
        scaledSetup(true)
        compare(state.lineScale(0),2)
        state.insertTab()
        compare(text(0),'  a')
        state.insertTab()
        compare(text(0),'    a')
        state.setCursors([[0,1]])
        state.insertTab()
        compare(text(1),'    b')
    })
    await section("tab keeps four without the toggle", async function ()
    {
        scaledSetup(false)
        state.insertTab()
        compare(text(0),'    a')
    })
    await section("tab on a selection indents the lines by their unit", async function ()
    {
        scaledSetup(true,['a','b'])
        state.setSelections([[0,0,1,1]])
        state.insertTab()
        compare(text(0),'  a')
        compare(text(1),'    b')
    })
    await section("shift tab removes the scaled unit", async function ()
    {
        scaledSetup(true,['        a','    b'])
        compare(text(0),'    a')
        state.setCursors([[4,0]])
        state.shiftTab()
        compare(text(0),'  a')
        state.shiftTab()
        compare(text(0),'a')
        compare(text(1),'    b')
    })
    await section("backspace removes the scaled unit", async function ()
    {
        scaledSetup(true,['        a','b'])
        state.setCursors([[4,0]])
        state.delete('back')
        compare(text(0),'  a')
        state.delete('back')
        compare(text(0),'a')
    })
    await section("backspace stops at the scaled tab stop", async function ()
    {
        scaledSetup(true,['        a','b'])
        state.setCursors([[3,0]])
        state.delete('back')
        compare(text(0),'  a')
    })
    await section("backspace removes four without the toggle", async function ()
    {
        plainSetup(false,['        a','b'],[8,0])
        state.delete('back')
        compare(text(0),'    a')
    })
    await section("backspace uses the unit of every cursor line", async function ()
    {
        scaledSetup(true,['        a','        b'])
        state.setCursors([[4,0],[8,1]])
        state.delete('back')
        compare(text(0),'  a')
        compare(text(1),'    b')
    })
    indentOf = function (li)
    {
        return text(li).length - text(li).trimStart().length
    }
    scaledLine = function (base, scale)
    {
        plainSetup(true,[_k_.lpad(base) + 'x','b'])
        for (i = 0; i < scale - 1; i++)
        {
            state.stepScales(1)
        }
        return state.setCursors([[indentOf(0),0]])
    }
    baseAfter = function (base, scale, op, times)
    {
        scaledLine(base,scale)
        for (i = 0; i < times; i++)
        {
            state.setCursors([[indentOf(0),0]])
            switch (op)
            {
                case 'tab':
                    state.insertTab()
                    break
                case 'shiftTab':
                    state.shiftTab()
                    break
                case 'back':
                    state.delete('back')
                    break
            }

        }
        for (i = 0; i < scale - 1; i++)
        {
            state.stepScales(-1)
        }
        return indentOf(0)
    }
    bases = [0,4,8,12,16,20,24]
    scales = [2,3,4,5,6,7]
    await section("tab moves the unit scale indent by four at scale two", async function ()
    {
        scaledLine(8,2)
        compare(text(0),'    x')
        state.insertTab()
        compare(text(0),'      x')
        state.insertTab()
        compare(text(0),'        x')
        state.stepScales(-1)
        compare(text(0),'                x')
    })
    await section("tab moves the unit scale indent by four at scale three", async function ()
    {
        scaledLine(8,3)
        compare(text(0),'   x')
        state.insertTab()
        compare(text(0),'    x')
        state.insertTab()
        compare(text(0),'     x')
        state.insertTab()
        compare(text(0),'       x')
        state.stepScales(-2)
        compare(text(0),'                    x')
    })
    await section("a tab can have no visible effect at scale five", async function ()
    {
        scaledLine(8,5)
        compare(text(0),'  x')
        state.insertTab()
        compare(text(0),'  x')
        state.insertTab()
        compare(text(0),'   x')
        state.stepScales(-4)
        compare(text(0),'                x')
    })
    await section("shift tab moves the unit scale indent by four", async function ()
    {
        scaledLine(16,3)
        compare(text(0),'     x')
        state.shiftTab()
        compare(text(0),'    x')
        state.stepScales(-2)
        compare(text(0),'            x')
    })
    await section("backspace moves the unit scale indent to the previous stop", async function ()
    {
        scaledLine(12,3)
        compare(text(0),'    x')
        state.delete('back')
        compare(text(0),'   x')
        state.delete('back')
        compare(text(0),' x')
        state.stepScales(-2)
        compare(text(0),'    x')
    })
    await section("tab and shift tab keep the indent a multiple of four", async function ()
    {
        results = []
        wanted = []
        var list2 = _k_.list(scales)
        for (var _11_ = 0; _11_ < list2.length; _11_++)
        {
            scale = list2[_11_]
            var list3 = _k_.list(bases)
            for (var _12_ = 0; _12_ < list3.length; _12_++)
            {
                base = list3[_12_]
                results.push(baseAfter(base,scale,'tab',3))
                wanted.push(base + 12)
                results.push(baseAfter(base,scale,'shiftTab',3))
                wanted.push(_k_.max(0,base - 12))
                results.push(baseAfter(base,scale,'back',3))
                wanted.push(_k_.max(0,base - 12))
            }
        }
        compare(results,wanted)
    })
    await section("tab and shift tab round trip at every scale", async function ()
    {
        results = []
        wanted = []
        var list4 = _k_.list(scales)
        for (var _13_ = 0; _13_ < list4.length; _13_++)
        {
            scale = list4[_13_]
            var list5 = _k_.list(bases)
            for (var _14_ = 0; _14_ < list5.length; _14_++)
            {
                base = list5[_14_]
                scaledLine(base,scale)
                for (i = 0; i < 2; i++)
                {
                    state.insertTab()
                }
                state.setCursors([[indentOf(0),0]])
                for (i = 0; i < 2; i++)
                {
                    state.shiftTab()
                }
                for (i = 0; i < scale - 1; i++)
                {
                    state.stepScales(-1)
                }
                results.push(indentOf(0))
                wanted.push(base)
            }
        }
        compare(results,wanted)
    })
    await section("selected lines use the base of each line", async function ()
    {
        plainSetup(true,['        a','b'])
        state.stepScales(1)
        state.setSelections([[0,0,5,0],[0,1,1,1]])
        state.insertTab()
        compare(text(0),'      a')
        compare(text(1),'    b')
        state.shiftTab()
        compare(text(0),'    a')
        compare(text(1),'b')
    })
    await section("every cursor uses the base of its line", async function ()
    {
        plainSetup(true,['        a','        b'])
        state.stepScales(1)
        state.setCursors([[4,0],[8,1]])
        state.insertTab()
        compare(text(0),'      a')
        compare(text(1),'            b')
    })
    await section("a tab in the text leaves the base alone", async function ()
    {
        plainSetup(true,['        abc','b'])
        state.stepScales(1)
        state.setCursors([[5,0]])
        state.insertTab()
        compare(text(0),'    a bc')
        state.stepScales(-1)
        compare(text(0),'        a bc')
    })
    await section("tab and shift tab are one undo step", async function ()
    {
        scaledLine(8,3)
        state.insertTab()
        state.undo()
        compare(text(0),'   x')
        state.stepScales(-2)
        compare(text(0),'        x')
    })
    await section("the config is restored", async function ()
    {
        config.data = savedConfig
        savedConfig = null
    })
}
toExport["scaled indent"]._section_ = true
toExport["scaled indent"]._slow_ = true
toExport["scale slow"] = async function ()
{
    await section("completion", async function ()
    {
        setup({ext:'kode',layout:[0,0,45,12],mc:[3,2],init:true,lines:['funky1 = 1','funky2 = 2','fun'],func:function ()
        {
            return editor.complete.complete()
        }})
        compare(editor.complete.posForCursor([3,2]),[3,2])
        compare(ked.screen.row(2).slice(gx,gx + 6),'funky1')
        compare(ked.screen.row(4).includes('funky1'),true)
        compare(ked.screen.row(5).includes('funky2'),true)
        compare(ked.screen.get_bg(gx + 4,2),theme.selection.span)
        compare(ked.screen.get_bg(gx + 5,2),theme.selection.span)
        setup({ext:'kode',lines:['funky1 = 1','funky2 = 2','fun']})
        compare(editor.complete.chunksForLines(state.s.lines),['funky1','=','1','funky2','=','2','fun'])
        setup({ext:'kode',lines:['funky1 = 1 funky3','funky2 = 2','fun']})
        compare(editor.complete.chunksForLines(state.s.lines),['funky1','=','1','funky3','funky2','=','2','fun'])
        setup({ext:'kode',lines:['funky1 = 1','funky2 = 2','fun'],mc:[3,2],func:function ()
        {
            return editor.complete.complete()
        }})
        compare(editor.complete.words,['funky1','funky2'])
        setup({ext:'kode',lines:['funky1 = 1 funky3','funky2 = 2','fun'],mc:[3,2],func:function ()
        {
            return editor.complete.complete()
        }})
        compare(editor.complete.words,['funky1','funky2','funky3'])
        setup({ext:'kode',mc:[1,2],init:true,lines:['funky1 = 1','funky2 = 2','f'],func:function ()
        {
            return editor.complete.complete()
        }})
        ked.screen.t.removeImgs()
        compare(placedAt(gx,3),true)
        compare(placedAt(gx,6),true)
        setup({ext:'kode',layout:[0,0,25,12],mc:[16,2],init:true,lines:['funky1 = 1','funky2 = 2','...........funky'],func:function ()
        {
            return editor.complete.complete()
        }})
        ked.screen.t.removeImgs()
        compare(placedAt(gx + 9,3),true)
        compare(placedAt(gx + 8,3),false)
        compare(placedAt(gx + 19,3),true)
        setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,45,14],mc:[4,0],init:true,lines:['# fu','','funky1 = 1','funky2 = 2'],func:function ()
        {
            return editor.complete.complete()
        }})
        ked.screen.t.removeImgs()
        compare(state.lineHeight(0),3)
        compare(placedAt(gx + 8,3),true)
        compare(placedAt(gx + 8,6),true)
        compare(placements().filter(function (img)
        {
            return _k_.in(img.y,[1,2])
        }).length,0)
    })
    await section("map", async function ()
    {
        await section("the map follows the mapScroll setting", async function ()
        {
            old = config.data
            setup({layout:[0,0,80,10],show:'mapscr'})
            config.data = {mapScroll:{enable:true}}
            post.emit('config.loaded',config.data)
            compare(mapscr.visible(),true)
            config.data = {mapScroll:{enable:false}}
            post.emit('config.loaded',config.data)
            compare(mapscr.hidden(),true)
            post.emit('popup.hide','macro')
            compare(mapscr.hidden(),true)
            post.emit('popup.show','finder')
            compare(mapscr.hidden(),true)
            post.emit('greet.hide')
            compare(mapscr.hidden(),true)
            config.data = {mapScroll:{enable:true}}
            post.emit('config.loaded',config.data)
            compare(mapscr.visible(),true)
            post.emit('popup.show','differ')
            compare(mapscr.hidden(),true)
            post.emit('popup.hide','differ')
            compare(mapscr.visible(),true)
            config.data = old
        })
        await section("the map shows scaled lines with their real height", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,80,10],show:'mapscr',view:[0,0],lines:['a','b','c','d','e','# h1','f','g','h','i','j']})
            mapscr.calcView()
            compare(mapscr.topLine,0)
            compare(mapscr.botLine,10)
            compare(mapscr.lineOffset(5),20)
            compare(mapscr.lineOffset(6),32)
            compare(mapscr.lineOffset(6) - mapscr.lineOffset(5),12)
        })
        await section("the map reloads lines restored by undo", async function ()
        {
            setup({layout:[0,0,80,10],show:'mapscr',lines:['aaa','bbb','ccc']})
            state.setLines(['aaa','XXX','bbb','ccc'])
            state.undo()
            screen.t.pixels = pixels
            mapscr.createImages()
            mapscr.reload()
            mapscr.calcView()
            mapscr.drawImages()
            compare(mapscr.imageCache.size,3)
            compare(kseg.str(mapscr.getSegls()[1]),'bbb')
            screen.t.pixels = undefined
        })
        await section("the map follows inserted and removed lines", async function ()
        {
            setup({layout:[0,0,80,10],show:'mapscr',lines:['aaa','bbb','ccc']})
            screen.t.pixels = pixels
            mapscr.createImages()
            mapscr.calcView()
            mapscr.drawImages()
            compare(mapscr.imageCache.size,3)
            state.setLines(['aaa','bbb','foo','bar','ccc'])
            mapscr.calcView()
            mapscr.drawImages()
            compare(mapscr.imageCache.size,5)
            compare(kseg.str(mapscr.getSegls()[4]),'ccc')
            state.loadLines(['aaa','bbb','ccc'])
            mapscr.calcView()
            mapscr.drawImages()
            compare(mapscr.imageCache.size,3)
            screen.t.pixels = undefined
        })
        await section("a suspended map waits for the restored view", async function ()
        {
            setup({layout:[0,0,80,20],show:'mapscr',lines:(function () { var r_15_ = []; for (i = 0; i < 1000; i++)  { r_15_.push((`old ${i}`))  } return r_15_ }).bind(this)()})
            screen.t.pixels = pixels
            mapscr.reload()
            screen.t.out = []
            mapscr.suspend()
            state.loadSegls(kseg.segls((function () { var r_16_ = []; for (i = 0; i < 2000; i++)  { r_16_.push((`new ${i}`))  } return r_16_ }).bind(this)()))
            state.setView([0,1200])
            mapscr.resume()
            compare(screen.t.written(),'')
            compare(mapscr.redraw,true)
            mapscr.layout(72,0,8,20)
            out = screen.t.written()
            compare(mapscr.topLine > 0,true)
            compare(mapscr.imageCache.size <= 100,true)
            compare(out.includes('a=p,'),true)
            screen.t.pixels = undefined
        })
        await section("the map only renders the lines it can show", async function ()
        {
            setup({layout:[0,0,80,10],show:'mapscr',view:[0,0],lines:(function () { var r_17_ = []; for (i = 0; i < 2000; i++)  { r_17_.push((`line ${i}`))  } return r_17_ }).bind(this)()})
            screen.t.pixels = pixels
            mapscr.createImages()
            mapscr.calcView()
            mapscr.drawImages()
            compare(mapscr.imageCache.size < 60,true)
            screen.t.pixels = undefined
        })
        await section("undoing an inserted line does not blank the map", async function ()
        {
            setup({layout:[0,0,80,10],show:'mapscr',lines:(function () { var r_18_ = []; for (i = 0; i < 20; i++)  { r_18_.push((`line ${i}`))  } return r_18_ }).bind(this)()})
            screen.t.pixels = pixels
            mapscr.createImages()
            mapscr.calcView()
            mapscr.drawImages()
            compare(mapscr.imageCache.size,20)
            uploads = 0
            removals = 0
            send = screen.t.sendImageData
            remove = screen.t.deleteImagesInRange
            screen.t.sendImageData = function (...args)
            {
                uploads += 1
                return send.apply(screen.t,args)
            }
            screen.t.deleteImagesInRange = function (...args)
            {
                removals += 1
                return remove.apply(screen.t,args)
            }
            state.setMainCursor(0,10)
            state.insert('\n')
            mapscr.calcView()
            mapscr.drawImages()
            compare(removals,0)
            compare(uploads < 5,true)
            compare(mapscr.imageCache.size <= 22,true)
            uploads = 0
            state.undo()
            mapscr.calcView()
            mapscr.drawImages()
            compare(removals,0)
            compare(uploads < 4,true)
            compare(mapscr.imageCache.size,20)
            screen.t.sendImageData = send
            screen.t.deleteImagesInRange = remove
            screen.t.pixels = undefined
        })
        await section("a scaled line gets a taller stripe in the map", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,80,10],show:'mapscr',view:[0,0],lines:['a','b','# h1','c','d']})
            screen.t.pixels = pixels
            mapscr.createImages()
            id0 = mapscr.ensureImage(0)
            id2 = mapscr.ensureImage(2)
            out = drawn((function ()
            {
                return mapscr.drawImages()
            }))
            compare(count(out,`i=${id0},`),4)
            compare(count(out,`i=${id2},`),12)
            screen.t.pixels = undefined
        })
        await section("a scaled line is also wider in the map", async function ()
        {
            setup({ext:'md',scales:{md:{h1:7}},layout:[0,0,80,10],show:'mapscr',lines:['#']})
            bg = mapscr.color.bg
            data = Buffer.alloc((mapscr.cells.cols * csz[0] * mapscr.imageHeight(0) * 3))
            mapscr.imageForLine(data,state.s.lines[0],0)
            ink = false
            for (y = 0; y < mapscr.imageHeight(0); y++)
            {
                for (x = 0; x < 14; x++)
                {
                    i = (y * mapscr.cells.cols * csz[0] + x) * 3
                    if (data[i] !== bg[0] || data[i + 1] !== bg[1] || data[i + 2] !== bg[2])
                    {
                        ink = true
                    }
                }
            }
            compare(ink,true)
            state.setMainCursor(1,0)
            mapscr.calcView()
            compare(mapscr.cursorPixel(0)[0] - mapscr.mapX,14)
            compare(mapscr.cursorPixel(0)[1],mapscr.mapY)
            setup({layout:[0,0,80,10],show:'mapscr',lines:['#']})
            data = Buffer.alloc((mapscr.cells.cols * csz[0] * 3))
            mapscr.imageForLine(data,state.s.lines[0],0)
            compare(data[18],bg[0])
            compare(data[19],bg[1])
            compare(data[20],bg[2])
        })
        await section("the quicky map shows scaled lines at real height", async function ()
        {
            setup({lines:['a','b','c','d','e','# h1','f','g']})
            quickmap.setSyntaxSegls('md',state.s.lines)
            quickmap.cells.layout(30,0,12,10)
            quickmap.csz = csz
            quickmap.setScales({enable:true,md:{h1:3}})
            compare(quickmap.lineRows(5),3)
            compare(quickmap.lineOffsetPixels(5),20)
            compare(quickmap.lineOffsetPixels(6),32)
            compare(quickmap.lineOffsetPixels(7),36)
            quickmap.setScales({enable:false,md:{h1:3}})
            compare(quickmap.lineRows(5),1)
            compare(quickmap.lineOffsetPixels(6),24)
            quickmap.setScales((config.data != null ? config.data.scale : undefined))
        })
        await section("the quicky map draws a scaled line with the font map", async function ()
        {
            setup({lines:['# h1','text']})
            quickmap.setSyntaxSegls('md',state.s.lines)
            quickmap.cells.layout(30,0,12,10)
            quickmap.csz = csz
            quickmap.setScales({enable:true,md:{h1:7}})
            quickmap.show()
            screen.t.pixels = pixels
            quickmap.createImages()
            id = quickmap.ensureImage(0)
            out = drawn((function ()
            {
                return quickmap.drawImages()
            }))
            compare(count(out,`i=${id},`),1)
            compare(out.includes('w=120,h=28'),true)
            quickmap.hide()
            quickmap.setScales((config.data != null ? config.data.scale : undefined))
            screen.t.pixels = undefined
        })
        await section("the browse map places no lines below its last row", async function ()
        {
            setup({lines:(function () { var r_19_ = []; for (i = 0; i < 100; i++)  { r_19_.push((`line ${i}`))  } return r_19_ }).bind(this)()})
            browsemap.setSyntaxSegls('txt',state.s.lines)
            browsemap.cells.layout(30,0,12,10)
            browsemap.csz = csz
            browsemap.show()
            screen.t.pixels = pixels
            screen.t.out = []
            browsemap.createImages()
            browsemap.drawImages()
            out = screen.t.written()
            compare(browsemap.imageCache.size,45)
            compare(out.includes('\x1b[11;'),false)
            browsemap.hide()
            screen.t.pixels = undefined
        })
        await section("the browse map cuts a scaled line at its bottom edge", async function ()
        {
            lines = (function () { var r_1a_ = []; for (i = 0; i < 44; i++)  { r_1a_.push('text')  } return r_1a_ }).bind(this)()
            lines.push('# h1')
            setup({ext:'md',scales:{md:{h1:7}},lines:lines})
            browsemap.setSyntaxSegls('md',state.s.lines)
            browsemap.cells.layout(30,0,12,10)
            browsemap.csz = csz
            browsemap.setScales({enable:true,md:{h1:7}})
            browsemap.show()
            screen.t.pixels = pixels
            screen.t.out = []
            browsemap.createImages()
            browsemap.drawImages()
            compare(screen.t.written().includes('y=0,w=120,h=4'),true)
            browsemap.hide()
            browsemap.setScales((config.data != null ? config.data.scale : undefined))
            screen.t.pixels = undefined
        })
        await section("clicking a cut line in the map keeps the row offset", async function ()
        {
            lines = []
            for (i = 0; i < 20; i++)
            {
                lines.push('# h1')
                for (j = 0; j < 9; j++)
                {
                    lines.push('text')
                }
            }
            setup({ext:'md',scales:{md:{h1:7}},layout:[0,0,80,10],show:'mapscr',view:[0,0],lines:lines})
            mapscr.calcView()
            mapscr.scrollToPixel([0,(mapscr.mapY + mapscr.lineOffset(0) + 12)])
            compare(state.s.view[1],0)
            compare(state.s.scrollOffset,3)
            setup({ext:'md',scales:{md:{h1:7}},init:true})
            compare(screen.get_char(gx,0),' ')
            compare(screen.get_char(gx,3),' ')
            compare(screen.get_char(gx,4),'t')
        })
        await section("the map cuts a line at its top edge", async function ()
        {
            setup({ext:'md',scales:{md:{h1:7}},layout:[0,0,80,10],show:'mapscr',view:[0,10],lines:(function () { var r_1b_ = []; for (i = 0; i < 20; i++)  { r_1b_.push('# h1')  } return r_1b_ }).bind(this)()})
            screen.t.pixels = pixels
            mapscr.createImages()
            mapscr.calcView()
            compare(mapscr.topRow,48)
            compare(mapscr.topLine,6)
            compare(mapscr.lineOffset(6),-24)
            id = mapscr.ensureImage(6)
            out = drawn((function ()
            {
                return mapscr.drawImages()
            }))
            compare(count(out,`i=${id},`),1)
            compare(out.includes(`y=24,w=${mapscr.cells.cols * csz[0]},h=4`),true)
            screen.t.pixels = undefined
        })
        await section("the map cuts a line at its bottom edge", async function ()
        {
            setup({ext:'md',scales:{md:{h1:7}},layout:[0,0,80,10],show:'mapscr',view:[0,0],lines:(function () { var r_1c_ = []; for (i = 0; i < 20; i++)  { r_1c_.push('# h1')  } return r_1c_ }).bind(this)()})
            screen.t.pixels = pixels
            mapscr.createImages()
            mapscr.calcView()
            compare(mapscr.lineOffset(7),196)
            id = mapscr.ensureImage(7)
            out = drawn((function ()
            {
                return mapscr.drawImages()
            }))
            compare(count(out,`i=${id},`),1)
            compare(out.includes(`y=0,w=${mapscr.cells.cols * csz[0]},h=4`),true)
            screen.t.pixels = undefined
        })
        await section("the map cursors scale vertically with their line", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3}},layout:[0,0,80,10],show:'mapscr',view:[0,0],cursors:[[[1,3],[1,1]],{main:[1,3],adjust:false}],lines:['a','b','c','# h1','d']})
            mapscr.csz = [10,40]
            squares.onResize(screen.cols,screen.rows,null,[10,40])
            screen.t.pixels = pixels
            mapscr.calcView()
            out = drawn((function ()
            {
                return mapscr.drawCursors()
            }))
            compare(out.includes('w=4,h=12'),true)
            compare(out.includes('w=2,h=4'),true)
            compare(out.includes('w=8,h=12'),true)
            mapscr.csz = csz
            squares.onResize(screen.cols,screen.rows,null,csz)
            screen.t.pixels = undefined
        })
        await section("a normal map cursor keeps the height of one row", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,80,10],show:'mapscr',view:[0,0],cursors:[[[1,0],[0,2]],{main:0,adjust:false}],lines:['a','# h1','b']})
            squares.onResize(screen.cols,screen.rows,null,csz)
            screen.t.pixels = pixels
            mapscr.calcView()
            out = drawn((function ()
            {
                return mapscr.drawCursors()
            }))
            compare(count(out,'w=4,h=4'),1)
            compare(count(out,'w=2,h=4'),1)
            screen.t.pixels = undefined
        })
        await section("the map cuts a tall cursor at its bottom edge", async function ()
        {
            lines = (function () { var r_1d_ = []; for (i = 0; i < 110; i++)  { r_1d_.push('x')  } return r_1d_ }).bind(this)()
            lines[104] = '# h1'
            setup({ext:'md',scales:{md:{h1:3}},layout:[0,0,80,10],show:'mapscr',view:[0,55],lines:lines,cursors:[[[1,104]],{main:0,adjust:false}]})
            mapscr.csz = [10,40]
            squares.onResize(screen.cols,screen.rows,null,[10,40])
            screen.t.pixels = pixels
            mapscr.calcView()
            compare(mapscr.lineOffset(104),392)
            compare(mapscr.mapHeight,400)
            out = drawn((function ()
            {
                return mapscr.drawCursors()
            }))
            compare(out.includes('w=4,h=8'),true)
            compare(out.includes('w=8,h=8'),true)
            mapscr.csz = csz
            squares.onResize(screen.cols,screen.rows,null,csz)
            screen.t.pixels = undefined
        })
        await section("map selection and highlights scale with the line", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,80,10],show:'mapscr',view:[0,0],lines:['a','b','# h1','## h2'],hl:[[0,3,4,3]],func:function ()
            {
                return state.setSelections([[0,2,4,2]])
            }})
            mapscr.csz = [10,40]
            squares.onResize(screen.cols,screen.rows,null,[10,40])
            screen.t.pixels = pixels
            mapscr.calcView()
            out = drawn((function ()
            {
                return mapscr.drawHighlights()
            }))
            compare(out.includes('w=10,h=12'),true)
            compare(out.includes('w=10,h=8'),true)
            mapscr.csz = csz
            squares.onResize(screen.cols,screen.rows,null,csz)
            screen.t.pixels = undefined
        })
        await section("the main cursor marker stays when off the map", async function ()
        {
            setup({layout:[0,0,80,10],show:'mapscr',view:[0,0],lines:['a','b','c'],cursors:[[[100,0],[0,2]],{main:[100,0],adjust:false}]})
            squares.onResize(screen.cols,screen.rows,null,csz)
            screen.t.pixels = pixels
            mapscr.calcView()
            out = drawn((function ()
            {
                return mapscr.drawCursors()
            }))
            compare(out.includes('w=8,h=4'),true)
            compare(out.includes('w=4,h=4'),false)
            screen.t.pixels = undefined
        })
        await section("the map follows display rows at the end of a file", async function ()
        {
            lines = (function () { var r_1e_ = []; for (i = 0; i < 200; i++)  { r_1e_.push('text')  } return r_1e_ }).bind(this)()
            for (i = 0; i < 20; i++)
            {
                lines[i * 10] = '# h1'
            }
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,80,10],show:'mapscr',view:[0,100],lines:lines})
            mapscr.calcView()
            compare(mapscr.topLine,81)
            compare(mapscr.lineOffset(100),84)
            compare(mapscr.lineOffset(100) < mapscr.cells.rows * 20,true)
        })
        await section("a sue line scale rebuilds the map with font images", async function ()
        {
            setup({layout:[0,0,80,10],show:'mapscr',lines:['aaa','bbb','ccc']})
            screen.t.pixels = pixels
            mapscr.createImages()
            compare(mapscr.textLine(0),false)
            compare(mapscr.imageHeight(0),1)
            state.stepScales(4)
            compare(mapscr.textLine(0),true)
            compare(mapscr.imageHeight(0),20)
            screen.t.out = []
            mapscr.calcView()
            mapscr.drawImages()
            compare(screen.t.written().includes('v=20'),true)
            screen.t.pixels = undefined
        })
    })
}
toExport["scale slow"]._section_ = true
toExport["scale slow"]._slow_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NhbGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc2NhbGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVc7SUFBSzs7T0FDTCxZQUFkOztPQUNjLGNBQWQ7T0FBc0IsYUFBdEI7O09BQ2MsWUFBUjs7T0FDUSxjQUFBOztBQUVyQixTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87QUFDaEIsUUFBUyxPQUFPO0FBQ2hCLEtBQVMsT0FBTyxNQUFNO0FBQ3RCLFNBQVMsSUFBSTtBQUNiLFNBQVMsT0FBTztBQUNoQixNQUFTLElBQUksT0FBTyxFQUFFO0FBRXRCLFNBQVksT0FBTztBQUNuQixXQUFZLElBQUksT0FBTyxRQUFRO0FBQy9CLFlBQVksSUFBSSxPQUFPLFFBQVE7QUFFL0IsVUFBVSxJQUFJLE9BQU8sT0FBSyxJQUFJLEdBQUcsSUFBSSxPQUFPLE9BQUssSUFBSTs7QUFDckQsa0JBQVMsS0FBSTs7V0FBUSxJQUFJLE1BQU0sTUFBTSxTQUFTOzs7QUFFOUMsa0JBQVE7O0lBQ0osT0FBTyxFQUFFO0lBQ1Q7V0FDQSxPQUFPLEVBQUU7OztBQUViLGVBQUs7O0lBQUssTUFBTSxjQUFjLEVBQUU7V0FBSSxNQUFNLEVBQUUsS0FBSzs7O0FBRWpELHFCQUFXLEtBQUksUUFBTSxHQUFFLFFBQU07Ozs7SUFDekIsTUFBTSxjQUFjO1NBQ0csSUFBSyxPQUFJOztRQUFoQyxNQUFNLFdBQVc7O1FBQ1M7O2VBQTFCLE1BQU07Ozs7QUFFVjs7OztJQUNJO1NBQ0ksSUFBSyxPQUFJOztRQUNULEtBQUssd0NBQWdGLElBQUssT0FBSSx1QkFBbEYsT0FBTyxTQUFTLEtBQUcsRUFBRSxHQUFHLE9BQU8sT0FBTyxLQUFHLEVBQUUsR0FBRyxPQUFPLE9BQU8sS0FBRyxFQUFFOztXQUNqRjs7O0FBRUo7O2VBQW9CLE1BQU0sSUFBSSxPQUFPLEVBQUUsT0FBTyxJQUFJLE9BQU8sRUFBRSxRQUFRLEtBQUssSUFBSSxPQUFPLEVBQUUsV0FBVzs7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
