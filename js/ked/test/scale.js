var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var back, base, baseAfter, bases, before, bg, browsemap, bx, by, cells, col, csz, cx, data, editor, gutter, i, id, id0, id2, indentOf, indents, ink, j, keyRoundTrip, kodeLines, kodeScales, li, lines, mapscr, n, old, out, pixels, plain, plainSetup, press, quickmap, rect, removals, remove, results, saved, savedConfig, scale, scaledLine, scaledSetup, scales, screen, scroll, send, setup, state, text, upAndBack, uploads, ups, w, wanted, x, xx, y, yy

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
cells = editor.cells
gutter = editor.gutter.cells
screen = ked.screen
scroll = editor.scroll
csz = ked.screen.t.cellsz
mapscr = editor.mapscr
quickmap = ked.quicky.choices.mapscr
browsemap = ked.browse.choices.mapscr
pixels = [ked.screen.cols * csz[0],ked.screen.rows * csz[1]]

function count (out, part)
{
    return out.split(part).length - 1
}

function drawn (draw)
{
    screen.t.out = []
    draw()
    return screen.t.written()
}

function vx (x)
{
    state.setMainCursor(x,0)
    return state.s.view[0]
}

function runScale (sel, steps = 2, clear = true)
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

function blockArea ()
{
    var r, rows, x

    rows = []
    for (r = 0; r < 3; r++)
    {
        rows.push((function () { var r_a_ = []; for (x = 3; x < 12; x++)  { r_a_.push([cells.get_char(x,r),cells.get_fg(x,r),cells.get_bg(x,r)])  } return r_a_ }).bind(this)())
    }
    return rows
}

function placements ()
{
    return new vterm(ked.screen.t.cols(),ked.screen.t.rows()).feed(ked.screen.t.written()).placements()
}

function placedAt (x, y)
{
    return placements().some(function (img)
    {
        return img.x === cells.wx(x) && img.y === cells.wy(y)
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
            compare(cells.get_char(0,0),screen.scaled_char('#',3,1))
            compare(cells.get_char(3,0),screen.scaled_char(' ',3,1))
            compare(cells.get_char(6,0),screen.scaled_char('O',3,1))
            compare(cells.get_char(12,0),screen.scaled_char('e',3,1))
            compare(cells.get_char(0,3),'a')
            compare(cells.get_char(0,4),screen.scaled_char('#',2,1))
            compare(cells.get_char(2,4),screen.scaled_char('#',2,1))
            compare(cells.get_char(6,4),screen.scaled_char('T',2,1))
            compare(cells.get_char(0,6),'b')
        })
        await section("a scaled character at the right edge", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,20,6],lines:['# abc'],hide:'mapscr'})
            compare(editor.cells.cols,15)
            compare(cells.get_char(12,0),screen.scaled_char('c',3,1))
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,19,6],init:true})
            compare(editor.cells.cols,14)
            compare(cells.get_char(12,0),' ')
        })
        await section("the cursor sits on the scaled line", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,49,10],lines:['# One','## Two','text'],mc:[0,1]})
            compare(cells.get_mark(0,3),'main')
        })
        await section("horizontal scrolling", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8],lines:['# abc','abc'],view:[0,0],hide:'mapscr'})
            compare(cells.get_char(6,0),screen.scaled_char('a',3,1))
            compare(cells.get_char(1,3),'b')
            compare(editor.cells.cols,20)
            setup({ext:'md',scales:{md:{h1:3,h2:2}},view:[1,0]})
            compare(cells.get_char(5,0),screen.scaled_char('a',3,1))
            compare(cells.get_char(0,3),'b')
            compare(state.posForCell(0,0),[0,0])
            compare(state.posForCell(5,0),[2,0])
            setup({ext:'md',scales:{md:{h1:3,h2:2}},cursors:[[[2,0]],{main:0,adjust:false}]})
            compare(cells.get_mark(5,0),'main')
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
            col = cells.x + 1
            compare(ked.screen.renderString().startsWith(`\x1b[1;${col}H\x1b[15X\x1b[2;${col}H\x1b[15X\x1b[3;${col}H\x1b[15X\x1b[H`),true)
        })
    })
    await section("a popup over a scaled line erases the block under it", async function ()
    {
        setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,45,12],mc:[2,0],init:true,lines:['fu','# funky1','# funky2'],func:function ()
        {
            return editor.complete.complete()
        }})
        compare(ked.screen.renderString().startsWith(`\x1b[2;${cells.x + 1}H\x1b[11X`),true)
        compare(cells.get_char(11,1),' ')
    })
    await section("a cleared rectangle never leaves half a block", async function ()
    {
        var list = [2,6,10,14,18]
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            cx = list[_b_]
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,45,12],mc:[cx,0],init:true,lines:['fu  fu  fu  fu  fu','# funky1','# funky2'],func:function ()
            {
                return editor.complete.complete()
            }})
            rect = ked.screen.eraseRects[0]
            var list1 = _k_.list(ked.screen.frameBlocks)
            for (var _c_ = 0; _c_ < list1.length; _c_++)
            {
                bx = list1[_c_][0]
                by = list1[_c_][1]
                scale = list1[_c_][2]
                w = list1[_c_][3]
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
            lines = (function () { var r_d_ = []; for (i = 0; i < 20; i++)  { r_d_.push('text')  } return r_d_ }).bind(this)()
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
            lines = (function () { var r_e_ = []; for (i = 0; i < 20; i++)  { r_e_.push('text')  } return r_e_ }).bind(this)()
            lines.push('# h1')
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,45,10],hide:'mapscr',lines:lines,view:[0,0]})
            scroll.scrollToPixel([0,180])
            compare(state.s.view[1],state.maxViewLine())
            compare(state.s.view[1],13)
        })
        await section("the map knob stops at the end of the file", async function ()
        {
            setup({layout:[0,0,45,10],lines:['a','b','c'],view:[0,0]})
            mapscr.onResize()
            mapscr.scrollToPixel([mapscr.mapX,mapscr.mapY + mapscr.mapHeight * 4])
            compare(state.s.view[1],0)
            compare(state.s.scrollOffset,0)
            compare(state.viewTopRow(),0)
            lines = (function () { var r_f_ = []; for (i = 0; i < 20; i++)  { r_f_.push('text')  } return r_f_ }).bind(this)()
            lines.push('# h1')
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,45,10],lines:lines,view:[0,0]})
            mapscr.onResize()
            mapscr.scrollToPixel([mapscr.mapX,mapscr.mapY + mapscr.mapHeight * 4])
            compare(state.viewTopRow(),state.maxTopRow())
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
            compare(gutter.row(0).trim(),'1')
            compare(gutter.row(1).trim(),'')
            compare(gutter.row(2).trim(),'')
            compare(gutter.row(3).trim(),'2')
            compare(gutter.row(4).trim(),'3')
        })
        await section("a cut top line is blanked while the rest moves", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8],hide:'mapscr',lines:['# abc','a','b','c','d','e','f','g','h','i','j']})
            compare(cells.get_char(0,0),screen.scaled_char('#',3,1))
            compare(cells.get_char(0,3),'a')
            setup({ext:'md',scales:{md:{h1:3,h2:2}},func:function ()
            {
                return state.setScrollTop(1)
            }})
            compare(cells.get_char(0,0),' ')
            compare(cells.get_char(0,1),' ')
            compare(cells.get_char(0,2),'a')
            compare(cells.get_char(0,3),'b')
            setup({ext:'md',scales:{md:{h1:3,h2:2}},func:function ()
            {
                return state.setScrollTop(2)
            }})
            compare(cells.get_char(0,0),' ')
            compare(cells.get_char(0,1),'a')
            compare(cells.get_char(0,2),'b')
            setup({ext:'md',scales:{md:{h1:3,h2:2}},func:function ()
            {
                return state.setScrollTop(3)
            }})
            compare(cells.get_char(0,0),'a')
            compare(cells.get_char(0,1),'b')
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
            compare(cells.get_char(0,0),' ')
            compare(cells.get_char(0,1),' ')
            compare(cells.get_char(0,2),'a')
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
            compare(cells.get_char(3,0).includes(']66;s=3'),true)
            compare(cells.get_char(4,0),null)
            compare(cells.get_char(9,0).includes(']66;s=3'),true)
            compare(cells.get_char(3,2),"\x1b[3C")
            compare(cells.get_char(12,2),' ')
        })
        await section("a wide character in a run starts at its cell", async function ()
        {
            setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaa','bbb','xx 🧑‍🌾 yy'],func:function ()
            {
                return runScale([[3,2,4,2]])
            }})
            compare(cells.get_char(3,0).includes(']66;s=3:w=2;🧑‍🌾'),true)
            compare(cells.get_char(10,2),'y')
            setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaa','bbb','x 字 🧑‍🌾 yy'],func:function ()
            {
                return runScale([[4,2,5,2]])
            }})
            compare(cells.get_char(5,0).includes(']66;s=3:w=2;🧑‍🌾'),true)
            compare(cells.get_char(12,2),'y')
        })
        await section("a run below removes the glyphs it overlaps", async function ()
        {
            setup({layout:[0,0,45,10],hide:'mapscr',init:true,mc:[0,8],lines:['x','x','abcdef','x','x','1234🧑‍🌾','x','x','x'],func:function ()
            {
                return state.loadSue([{x:0,y:2,value:[41,-1,1,3]},{x:6,y:2,value:[99,-1,1,41]},{x:4,y:5,value:[41,-1,1,6]},{x:5,y:5,value:[99,-1,1,41]}])
            }})
            compare(cells.get_char(0,0).includes(']66;s=3:w=1;a'),true)
            compare(cells.get_char(3,0),' ')
            compare(cells.get_char(3,1),' ')
            compare(cells.get_char(3,2),' ')
            compare(cells.get_char(4,0).includes(']66;s=6:w=2;🧑‍🌾'),true)
            compare(cells.get_char(16,0),' ')
            compare(cells.get_char(17,2),' ')
            compare(cells.get_char(0,1),'\x1b[3C')
        })
        await section("a run does not shift the syntax after it", async function ()
        {
            setup({ext:'kode',layout:[0,0,65,10],hide:'mapscr',mc:[0,8],init:true,lines:["x = 'hi' # note"]})
            plain = cells.get_fg(14,0)
            setup({ext:'kode',init:true,func:function ()
            {
                return runScale([[0,0,1,0]],1)
            }})
            compare(cells.get_fg(15,0),plain)
        })
        await section("a colour after a run lands on its grapheme", async function ()
        {
            setup({layout:[0,0,45,10],hide:'mapscr',mc:[0,8],init:true,lines:['aa FOO bb'],func:function ()
            {
                runScale([[3,0,6,0]],1)
                return state.setSue(7,0,[31,2,1,'#ff0000'])
            }})
            compare(cells.get_fg(9,0),[255,255,255])
            compare(cells.get_fg(10,0),[255,0,0])
            compare(cells.get_fg(11,0),[255,0,0])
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
            compare(cells.get_mark(9,0),'main')
            setup({init:true,cursors:[[3,2]]})
            compare(cells.get_mark(3,0),'main')
        })
        await section("typing at the start of a run is drawn in the run", async function ()
        {
            setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaa','bbb','xx BIG yy'],func:function ()
            {
                runScale([[3,2,6,2]])
                state.setMainCursor(3,2)
                return state.insert('X')
            }})
            compare(cells.get_char(3,0).includes(']66;s=3'),true)
            compare(cells.get_char(6,0).includes(']66;s=3'),true)
        })
        await section("cursors past the end of a line are drawn there", async function ()
        {
            setup({layout:[0,0,45,8],hide:'mapscr',init:true,lines:['abcdef','ab','abcd'],cursors:[[[5,0],[5,1],[5,2]],{main:0}]})
            compare(cells.get_mark(5,0),'main')
            compare(cells.get_mark(5,1),'multi')
            compare(cells.get_mark(5,2),'multi')
            compare(cells.get_mark(2,1),undefined)
            compare(cells.get_mark(4,2),undefined)
        })
        await section("a selection over a run shows on the scaled text", async function ()
        {
            setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaa','bbb','xx BIG yy'],func:function ()
            {
                return runScale([[3,2,6,2]],2,false)
            }})
            compare(cells.get_bg(3,0),editor.color.selection.span)
            compare(cells.get_bg(9,0),editor.color.selection.span)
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
                compare(cells.get_bg(0,0),editor.color.selection.span)
                compare(cells.get_bg(1,0),editor.color.selection.span)
                compare(cells.get_bg(3,0),editor.color.selection.span)
                compare(cells.get_bg(6,0),editor.color.bg)
            })
            await section("a background fills them", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaaa','bbbb'],mc:[0,0],stepScales:2,func:function ()
                {
                    state.setSue(0,0,[32,2,1,'#00ff00'])
                    return state.setCursors([[0,1]])
                }})
                compare(cells.get_bg(0,0),[0,255,0])
                compare(cells.get_bg(1,0),[0,255,0])
                compare(cells.get_bg(3,0),[0,255,0])
                compare(cells.get_bg(6,0),editor.color.bg)
            })
            await section("a colour reaches them", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaaa','bbbb'],mc:[0,0],stepScales:2,func:function ()
                {
                    state.setSue(0,0,[31,4,1,'#ff0000'])
                    return state.setCursors([[0,1]])
                }})
                compare(cells.get_fg(0,0),[255,0,0])
                compare(cells.get_fg(3,0),[255,0,0])
                compare(cells.get_fg(6,0),[255,0,0])
                compare(cells.get_fg(9,0),[255,0,0])
            })
            await section("a yank flash reaches them", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaaa','bbbb'],mc:[0,0],stepScales:2,func:function ()
                {
                    state.setCursors([[0,1]])
                    return state.novim.yankFlash = [[0,0,4,0]]
                }})
                compare(cells.get_bg(0,0),editor.color.yank)
                compare(cells.get_bg(3,0),editor.color.yank)
                compare(cells.get_bg(6,0),editor.color.yank)
            })
            await section("a highlight reaches them", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaaa','bbbb'],mc:[0,0],stepScales:2,func:function ()
                {
                    state.setCursors([[0,1]])
                    return state.setHighlights([[0,0,2]])
                }})
                compare(cells.get_bg(0,0),editor.color.highlight.bg)
                compare(cells.get_bg(3,0),editor.color.highlight.bg)
                compare(cells.get_bg(6,0),editor.color.bg)
                compare(cells.get_mark(0,0),'highlight')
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
                compare(cells.get_bg(3,1),editor.color.selection.span)
                compare(cells.get_bg(4,1),editor.color.selection.span)
                compare(cells.get_bg(6,1),editor.color.selection.span)
            })
            await section("a colour reaches them", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['a','b','c','xx BIG yy'],func:function ()
                {
                    runScale([[3,3,6,3]])
                    state.setCursors([[0,2]])
                    return state.setSue(3,3,[32,3,1,'#00ff00'])
                }})
                compare(cells.get_bg(3,1),[0,255,0])
                compare(cells.get_bg(4,1),[0,255,0])
                compare(cells.get_bg(6,1),[0,255,0])
                compare(cells.get_bg(7,1),[0,255,0])
                compare(cells.get_bg(9,1),[0,255,0])
            })
            await section("a yank flash reaches them", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['a','b','c','xx BIG yy'],func:function ()
                {
                    runScale([[3,3,6,3]])
                    state.setCursors([[0,2]])
                    return state.novim.yankFlash = [[3,3,6,3]]
                }})
                compare(cells.get_bg(3,1),editor.color.yank)
                compare(cells.get_bg(4,1),editor.color.yank)
                compare(cells.get_bg(6,1),editor.color.yank)
                compare(cells.get_bg(9,1),editor.color.yank)
            })
            await section("a highlight reaches them", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['a','b','c','xx BIG yy'],func:function ()
                {
                    runScale([[3,3,6,3]])
                    state.setCursors([[0,2]])
                    return state.setHighlights([[3,3,6]])
                }})
                compare(cells.get_bg(3,1),editor.color.highlight.bg)
                compare(cells.get_bg(4,1),editor.color.highlight.bg)
                compare(cells.get_bg(6,1),editor.color.highlight.bg)
                compare(cells.get_bg(1,2),editor.color.bg)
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
                compare(cells.get_bg(0,0),editor.color.bg)
                compare(cells.get_bg(1,0),[0,255,0])
                compare(cells.get_bg(3,0),[0,255,0])
                compare(cells.get_fg(3,0),[255,0,0])
                compare(cells.get_bg(4,0),editor.color.bg)
                compare(cells.get_fg(4,0),cells.get_fg(0,0))
            })
            await section("a background is clipped by the view", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['a'.repeat(80),'bbbb'],func:function ()
                {
                    state.setSue(1,0,[32,6,1,'#00ff00'])
                    state.setCursors([[0,1]])
                    return state.setView([3,0])
                }})
                compare(cells.get_bg(0,0),[0,255,0])
                compare(cells.get_bg(3,0),[0,255,0])
                compare(cells.get_bg(4,0),editor.color.bg)
            })
            await section("a background ends with its line", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaa','bbbb'],func:function ()
                {
                    state.setSue(1,0,[32,9,1,'#00ff00'])
                    return state.setCursors([[0,1]])
                }})
                compare(cells.get_bg(2,0),[0,255,0])
                compare(cells.get_bg(3,0),editor.color.empty)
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
        compare(cells.row(2).slice(0,6),'funky1')
        compare(ked.screen.row(4).includes('funky1'),true)
        compare(ked.screen.row(5).includes('funky2'),true)
        compare(cells.get_bg(4,2),theme.selection.span)
        compare(cells.get_bg(5,2),theme.selection.span)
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
        compare(placedAt(0,3),true)
        compare(placedAt(0,6),true)
        setup({ext:'kode',layout:[0,0,25,12],mc:[16,2],init:true,lines:['funky1 = 1','funky2 = 2','...........funky'],func:function ()
        {
            return editor.complete.complete()
        }})
        ked.screen.t.removeImgs()
        compare(placedAt(9,3),true)
        compare(placedAt(8,3),false)
        compare(placedAt(19,3),true)
        setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,45,14],mc:[4,0],init:true,lines:['# fu','','funky1 = 1','funky2 = 2'],func:function ()
        {
            return editor.complete.complete()
        }})
        ked.screen.t.removeImgs()
        compare(state.lineHeight(0),3)
        compare(placedAt(8,3),true)
        compare(placedAt(8,6),true)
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
        await section("a view change moves the knob in the next frame", async function ()
        {
            setup({layout:[0,0,80,10],show:'mapscr',view:[0,0],lines:(function () { var r_15_ = []; for (i = 0; i < 40; i++)  { r_15_.push(`l${i}`)  } return r_15_ }).bind(this)()})
            screen.t.pixels = pixels
            mapscr.createImages()
            mapscr.calcView()
            mapscr.drawImages()
            screen.t.out = []
            state.setView([0,5])
            compare(screen.t.out,[])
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
            setup({layout:[0,0,80,20],show:'mapscr',lines:(function () { var r_16_ = []; for (i = 0; i < 1000; i++)  { r_16_.push((`old ${i}`))  } return r_16_ }).bind(this)()})
            screen.t.pixels = pixels
            mapscr.reload()
            screen.t.out = []
            mapscr.suspend()
            state.loadSegls(kseg.segls((function () { var r_17_ = []; for (i = 0; i < 2000; i++)  { r_17_.push((`new ${i}`))  } return r_17_ }).bind(this)()))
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
            setup({layout:[0,0,80,10],show:'mapscr',view:[0,0],lines:(function () { var r_18_ = []; for (i = 0; i < 2000; i++)  { r_18_.push((`line ${i}`))  } return r_18_ }).bind(this)()})
            screen.t.pixels = pixels
            mapscr.createImages()
            mapscr.calcView()
            mapscr.drawImages()
            compare(mapscr.imageCache.size < 60,true)
            screen.t.pixels = undefined
        })
        await section("undoing an inserted line does not blank the map", async function ()
        {
            setup({layout:[0,0,80,10],show:'mapscr',lines:(function () { var r_19_ = []; for (i = 0; i < 20; i++)  { r_19_.push((`line ${i}`))  } return r_19_ }).bind(this)()})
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
            setup({lines:(function () { var r_1a_ = []; for (i = 0; i < 100; i++)  { r_1a_.push((`line ${i}`))  } return r_1a_ }).bind(this)()})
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
            lines = (function () { var r_1b_ = []; for (i = 0; i < 44; i++)  { r_1b_.push('text')  } return r_1b_ }).bind(this)()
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
            compare(cells.get_char(0,0),' ')
            compare(cells.get_char(0,3),' ')
            compare(cells.get_char(0,4),'t')
        })
        await section("the map cuts a line at its top edge", async function ()
        {
            setup({ext:'md',scales:{md:{h1:7}},layout:[0,0,80,10],show:'mapscr',view:[0,10],lines:(function () { var r_1c_ = []; for (i = 0; i < 20; i++)  { r_1c_.push('# h1')  } return r_1c_ }).bind(this)()})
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
            setup({ext:'md',scales:{md:{h1:7}},layout:[0,0,80,10],show:'mapscr',view:[0,0],lines:(function () { var r_1d_ = []; for (i = 0; i < 20; i++)  { r_1d_.push('# h1')  } return r_1d_ }).bind(this)()})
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
            lines = (function () { var r_1e_ = []; for (i = 0; i < 110; i++)  { r_1e_.push('x')  } return r_1e_ }).bind(this)()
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
            lines = (function () { var r_1f_ = []; for (i = 0; i < 200; i++)  { r_1f_.push('text')  } return r_1f_ }).bind(this)()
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NhbGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc2NhbGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVc7SUFBSzs7T0FDTCxZQUFkOztPQUNjLGNBQWQ7T0FBc0IsYUFBdEI7O09BQ2MsWUFBUjs7T0FDUSxjQUFBOztBQUVyQixTQUFZLElBQUk7QUFDaEIsUUFBWSxPQUFPO0FBQ25CLFFBQVksT0FBTztBQUNuQixRQUFZLE9BQU87QUFDbkIsU0FBWSxPQUFPLE9BQU87QUFDMUIsU0FBWSxJQUFJO0FBQ2hCLFNBQVksT0FBTztBQUNuQixNQUFZLElBQUksT0FBTyxFQUFFO0FBRXpCLFNBQVksT0FBTztBQUNuQixXQUFZLElBQUksT0FBTyxRQUFRO0FBQy9CLFlBQVksSUFBSSxPQUFPLFFBQVE7QUFFL0IsVUFBVSxJQUFJLE9BQU8sT0FBSyxJQUFJLEdBQUcsSUFBSSxPQUFPLE9BQUssSUFBSTs7U0FDckQsT0FBUyxLQUFJOztXQUFRLElBQUksTUFBTSxNQUFNLFNBQVM7OztTQUU5QyxPQUFROztJQUNKLE9BQU8sRUFBRTtJQUNUO1dBQ0EsT0FBTyxFQUFFOzs7U0FFYixJQUFLOztJQUFLLE1BQU0sY0FBYyxFQUFFO1dBQUksTUFBTSxFQUFFLEtBQUs7OztTQUVqRCxVQUFXLEtBQUksUUFBTSxHQUFFLFFBQU07Ozs7SUFDekIsTUFBTSxjQUFjO1NBQ0csSUFBSyxPQUFJOztRQUFoQyxNQUFNLFdBQVc7O1FBQ1M7O2VBQTFCLE1BQU07Ozs7U0FFVjs7OztJQUNJO1NBQ0ksSUFBSyxPQUFJOztRQUNULEtBQUssd0NBQW9FLElBQUssT0FBSSx1QkFBdEUsTUFBTSxTQUFTLEVBQUUsR0FBRyxNQUFNLE9BQU8sRUFBRSxHQUFHLE1BQU0sT0FBTyxFQUFFOztXQUNyRTs7O1NBRUo7O2VBQW9CLE1BQU0sSUFBSSxPQUFPLEVBQUUsT0FBTyxJQUFJLE9BQU8sRUFBRSxRQUFRLEtBQUssSUFBSSxPQUFPLEVBQUUsV0FBVzs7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QUFyQixNQUFNLFdBQVcsRUFBRSxJQUFLLEVBQUU7UUFDTCxRQUFyQixNQUFNLFdBQVcsRUFBRSxJQUFLLEVBQUU7UUFDTCxRQUFyQixNQUFNLFdBQVcsRUFBRSxJQUFLLEVBQUU7UUFDTCxRQUFyQixNQUFNLFdBQVcsRUFBRSxJQUFLLEVBQUU7UUFDTCxRQUFyQixNQUFNLFdBQVcsRUFBRSxJQUFLLEVBQUU7UUFDTCxRQUFyQixNQUFNLFdBQVcsRUFBRSxJQUFLLEVBQUU7UUFDTCxRQUFyQixNQUFNLFdBQVcsRUFBRSxJQUFLLEVBQUU7UUFDTCxRQUFyQixNQUFNLFdBQVcsRUFBRSxJQUFLLEVBQUU7Ozs7OztZQU10QixPQUFNLElBQUksS0FBSyxRQUFRLElBQUksR0FBRyxFQUFFLEdBQUcsSUFBSSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksT0FBTyxRQUFRLElBQUksU0FBUztZQUVqRSxRQUFyQixNQUFNLFNBQVMsRUFBRyxHQUFLLE9BQU8sWUFBWSxJQUFJLEVBQUU7WUFDM0IsUUFBckIsTUFBTSxTQUFTLEVBQUcsR0FBSyxPQUFPLFlBQVksSUFBSSxFQUFFO1lBQzNCLFFBQXJCLE1BQU0sU0FBUyxFQUFHLEdBQUssT0FBTyxZQUFZLElBQUksRUFBRTtZQUMzQixRQUFyQixNQUFNLFNBQVMsR0FBRyxHQUFLLE9BQU8sWUFBWSxJQUFJLEVBQUU7WUFDM0IsUUFBckIsTUFBTSxTQUFTLEVBQUcsR0FBSztZQUNGLFFBQXJCLE1BQU0sU0FBUyxFQUFHLEdBQUssT0FBTyxZQUFZLElBQUksRUFBRTtZQUMzQixRQUFyQixNQUFNLFNBQVMsRUFBRyxHQUFLLE9BQU8sWUFBWSxJQUFJLEVBQUU7WUFDM0IsUUFBckIsTUFBTSxTQUFTLEVBQUcsR0FBSyxPQUFPLFlBQVksSUFBSSxFQUFFO1lBQzNCLFFBQXJCLE1BQU0sU0FBUyxFQUFHLEdBQUs7Ozs7WUFJdkIsT0FBTSxJQUFJLEtBQUssUUFBUSxJQUFJLEdBQUcsRUFBRSxHQUFHLElBQUksUUFBUSxFQUFFLEVBQUUsR0FBRyxHQUFHLE9BQU8sU0FBUyxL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
