var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var back, base, baseAfter, bases, before, bg, browsemap, bx, by, cells, col, csz, cx, data, editor, frame, gutter, i, id, id0, id2, indentOf, indents, ink, j, keyRoundTrip, kodeLines, kodeScales, li, lines, mapscr, n, old, out, pixels, plain, plainSetup, press, quickmap, rect, removals, remove, results, saved, savedConfig, scale, scaledLine, scaledSetup, scales, screen, scroll, send, setup, state, text, upAndBack, uploads, ups, w, wanted, x, xx, y, yy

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
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,20,6],lines:['# abc']})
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
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8],lines:['# abc','abc'],view:[0,0]})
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
        setup({layout:[0,0,45,20]})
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
        await section("control characters render as spaces", async function ()
        {
            screen.init()
            screen.set(0,0,'\t',null,null)
            screen.set(1,0,'\r',null,null)
            screen.set(2,0,'\x7f',null,null)
            screen.set(3,0,'x',null,null)
            frame = screen.renderString()
            compare(frame.includes('\t'),false)
            compare(frame.includes('\r'),false)
            compare(frame.includes('\x7f'),false)
            compare(frame.includes('   x'),true)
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
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,45,10],lines:lines})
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
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,45,10],lines:lines,view:[0,0]})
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
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,6],mc:[0,6],lines:['a','b','c','d','e','f','# h1']})
            compare(state.s.view[1],3)
        })
        await section("a scaled line needs a larger horizontal offset", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8],mc:[20,0],lines:['# a long heading line']})
            compare(state.s.view[0],40)
        })
        await section("the view travels behind the last visible character", async function ()
        {
            setup({layout:[0,0,15,4],lines:['abcdefghijkl']})
            compare(vx(9),0)
            compare(vx(10),0)
            compare(vx(11),1)
            compare(vx(12),2)
            compare(vx(8),0)
            compare(vx(1),0)
        })
        await section("a scaled cursor travels behind the last cell too", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,17,4],lines:['# abcdef']})
            compare(vx(4),0)
            compare(vx(5),3)
            compare(vx(1),0)
        })
        await section("cursor offset", async function ()
        {
            saved = config.data
            config.data = {cursor:{leftOffset:0}}
            setup({layout:[0,0,15,4],lines:['abcdefghijkl']})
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
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,6],lines:['# h1','a','b','c','d']})
            compare(state.maxViewLine(),1)
            state.scrollView('down',3)
            compare(state.s.view[1],1)
            setup({ext:'md',scales:{md:{h1:3,h2:2}},mc:[0,6],lines:['# h1','a','b','c','d','e','f']})
            compare(state.maxViewLine(),1)
            compare(state.s.view[1],1)
        })
        await section("the gutter numbers a scaled line on its first row", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,35,10],lines:['# One','a','b']})
            compare(gutter.row(0).trim(),'1')
            compare(gutter.row(1).trim(),'')
            compare(gutter.row(2).trim(),'')
            compare(gutter.row(3).trim(),'2')
            compare(gutter.row(4).trim(),'3')
        })
        await section("a cut top line is blanked while the rest moves", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8],lines:['# abc','a','b','c','d','e','f','g','h','i','j']})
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
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8],lines:['# abc','a','b','c','d','e','f','g','h','i','j'],func:function ()
            {
                return state.setScrollTop(1)
            }})
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8]})
            compare(state.viewTopRow(),1)
            compare(state.s.scrollOffset,1)
        })
        await section("moving the cursor into view clears the scroll offset", async function ()
        {
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8],lines:['# abc','a','b','c','d','e','f','g','h','i','j'],func:function ()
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
            setup({ext:'md',scales:{md:{h1:7}},layout:[0,0,25,20],lines:lines,view:[0,0],cursors:[[[0,9]],{main:0,adjust:{policy:'move',mc:[0,8]}}]})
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
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,10],view:[0,0],lines:['# h','a','b','c','d','e','f','g','h','i','j'],cursors:[[[0,7]],{main:0,adjust:{policy:'move',mc:[0,6]}}]})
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
            setup({layout:[0,0,45,10],init:true,lines:['aaa','bbb','xx BIG yy'],func:function ()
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
            setup({layout:[0,0,45,10],init:true,lines:['aaa','bbb','xx 🧑‍🌾 yy'],func:function ()
            {
                return runScale([[3,2,4,2]])
            }})
            compare(cells.get_char(3,0).includes(']66;s=3:w=2;🧑‍🌾'),true)
            compare(cells.get_char(10,2),'y')
            setup({layout:[0,0,45,10],init:true,lines:['aaa','bbb','x 字 🧑‍🌾 yy'],func:function ()
            {
                return runScale([[4,2,5,2]])
            }})
            compare(cells.get_char(5,0).includes(']66;s=3:w=2;🧑‍🌾'),true)
            compare(cells.get_char(12,2),'y')
        })
        await section("a run below removes the glyphs it overlaps", async function ()
        {
            setup({layout:[0,0,45,10],init:true,mc:[0,8],lines:['x','x','abcdef','x','x','1234🧑‍🌾','x','x','x'],func:function ()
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
            setup({ext:'kode',layout:[0,0,65,10],mc:[0,8],init:true,lines:["x = 'hi' # note"]})
            plain = cells.get_fg(14,0)
            setup({ext:'kode',init:true,func:function ()
            {
                return runScale([[0,0,1,0]],1)
            }})
            compare(cells.get_fg(15,0),plain)
        })
        await section("a colour after a run lands on its grapheme", async function ()
        {
            setup({layout:[0,0,45,10],mc:[0,8],init:true,lines:['aa FOO bb'],func:function ()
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
            setup({layout:[0,0,45,10],init:true,lines:['aaa','bbb','xx BIG yy'],func:function ()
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
            setup({layout:[0,0,45,10],init:true,lines:['aaa','bbb','xx BIG yy'],func:function ()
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
            setup({layout:[0,0,45,8],init:true,lines:['abcdef','ab','abcd'],cursors:[[[5,0],[5,1],[5,2]],{main:0}]})
            compare(cells.get_mark(5,0),'main')
            compare(cells.get_mark(5,1),'multi')
            compare(cells.get_mark(5,2),'multi')
            compare(cells.get_mark(2,1),undefined)
            compare(cells.get_mark(4,2),undefined)
        })
        await section("a selection over a run shows on the scaled text", async function ()
        {
            setup({layout:[0,0,45,10],init:true,lines:['aaa','bbb','xx BIG yy'],func:function ()
            {
                return runScale([[3,2,6,2]],2,false)
            }})
            compare(cells.get_bg(3,0),editor.color.selection.span)
            compare(cells.get_bg(9,0),editor.color.selection.span)
        })
        await section("every cell of a block belongs to the block", async function ()
        {
            setup({layout:[0,0,45,10],init:true,lines:['aaaaaaaa','bbb','xx BIG yy'],func:function ()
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
            setup({layout:[0,0,45,10],init:true,lines:['aa FOO bb'],func:function ()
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
                setup({layout:[0,0,45,10],init:true,cursors:[[0,2]],lines:['aaaaaaaa','bbb','xx BIG yy'],func:function ()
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
                setup({layout:[0,0,45,10],init:true,lines:['aaaaaaaa','bbb','xx BIG yy'],func:function ()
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
                setup({layout:[0,0,45,10],init:true,lines:['aaaaaaaa','bbb','xx BIG yy'],func:function ()
                {
                    return runScale([[3,2,6,2]])
                }})
                before = blockArea()
                setup({init:true,hl:[[0,0,8,0]]})
                compare(blockArea(),before)
            })
            await section("a yank flash skips the block", async function ()
            {
                setup({layout:[0,0,45,10],init:true,lines:['aaaaaaaa','bbb','xx BIG yy'],func:function ()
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
                setup({layout:[0,0,45,10],init:true,lines:['aaaa','bbbb'],mc:[0,0],stepScales:2,selections:[[0,0,2,0]],func:function ()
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
                setup({layout:[0,0,45,10],init:true,lines:['aaaa','bbbb'],mc:[0,0],stepScales:2,func:function ()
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
                setup({layout:[0,0,45,10],init:true,lines:['aaaa','bbbb'],mc:[0,0],stepScales:2,func:function ()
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
                setup({layout:[0,0,45,10],init:true,lines:['aaaa','bbbb'],mc:[0,0],stepScales:2,func:function ()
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
                setup({layout:[0,0,45,10],init:true,lines:['aaaa','bbbb'],mc:[0,0],stepScales:2,func:function ()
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
                setup({layout:[0,0,45,10],init:true,lines:['a','b','c','xx BIG yy'],func:function ()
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
                setup({layout:[0,0,45,10],init:true,lines:['a','b','c','xx BIG yy'],func:function ()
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
                setup({layout:[0,0,45,10],init:true,lines:['a','b','c','xx BIG yy'],func:function ()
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
                setup({layout:[0,0,45,10],init:true,lines:['a','b','c','xx BIG yy'],func:function ()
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
                setup({layout:[0,0,45,10],init:true,lines:['aaaaaa','bbbb'],func:function ()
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
                setup({layout:[0,0,45,10],init:true,lines:['a'.repeat(80),'bbbb'],func:function ()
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
                setup({layout:[0,0,45,10],init:true,lines:['aaa','bbbb'],func:function ()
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
        setup({lines:lines,mc:[0,0]})
        return state.stepScales(1)
    }
    plainSetup = function (on, lines, mc = [0,0])
    {
        savedConfig = (savedConfig != null ? savedConfig : config.data)
        config.data = {indent:{scaled:on}}
        return setup({lines:lines,mc:mc})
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
    await section("scale slow", async function ()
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
    }, true)
}
toExport["scaled indent"]._section_ = true
toExport["scaled indent"]._slow_ = true
toExport["cleanup"] = async function ()
{
    ked.newFile()
}
toExport["cleanup"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NhbGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc2NhbGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVc7SUFBSzs7T0FDTCxZQUFkOztPQUNjLGNBQWQ7T0FBc0IsYUFBdEI7O09BQ2MsWUFBUjs7T0FDUSxjQUFBOztBQUVyQixTQUFZLElBQUk7QUFDaEIsUUFBWSxPQUFPO0FBQ25CLFFBQVksT0FBTztBQUNuQixRQUFZLE9BQU87QUFDbkIsU0FBWSxPQUFPLE9BQU87QUFDMUIsU0FBWSxJQUFJO0FBQ2hCLFNBQVksT0FBTztBQUNuQixNQUFZLElBQUksT0FBTyxFQUFFO0FBRXpCLFNBQVksT0FBTztBQUNuQixXQUFZLElBQUksT0FBTyxRQUFRO0FBQy9CLFlBQVksSUFBSSxPQUFPLFFBQVE7QUFFL0IsVUFBVSxJQUFJLE9BQU8sT0FBSyxJQUFJLEdBQUcsSUFBSSxPQUFPLE9BQUssSUFBSTs7U0FDckQsT0FBUyxLQUFJOztXQUFRLElBQUksTUFBTSxNQUFNLFNBQVM7OztTQUU5QyxPQUFROztJQUNKLE9BQU8sRUFBRTtJQUNUO1dBQ0EsT0FBTyxFQUFFOzs7U0FFYixJQUFLOztJQUFLLE1BQU0sY0FBYyxFQUFFO1dBQUksTUFBTSxFQUFFLEtBQUs7OztTQUVqRCxVQUFXLEtBQUksUUFBTSxHQUFFLFFBQU07Ozs7SUFDekIsTUFBTSxjQUFjO1NBQ0csSUFBSyxPQUFJOztRQUFoQyxNQUFNLFdBQVc7O1FBQ1M7O2VBQTFCLE1BQU07Ozs7U0FFVjs7OztJQUNJO1NBQ0ksSUFBSyxPQUFJOztRQUNULEtBQUssd0NBQW9FLElBQUssT0FBSSx1QkFBdEUsTUFBTSxTQUFTLEVBQUUsR0FBRyxNQUFNLE9BQU8sRUFBRSxHQUFHLE1BQU0sT0FBTyxFQUFFOztXQUNyRTs7O1NBRUo7O2VBQW9CLE1BQU0sSUFBSSxPQUFPLEVBQUUsT0FBTyxJQUFJLE9BQU8sRUFBRSxRQUFRLEtBQUssSUFBSSxPQUFPLEVBQUUsV0FBVzs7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QUFyQixNQUFNLFdBQVcsRUFBRSxJQUFLLEVBQUU7UUFDTCxRQUFyQixNQUFNLFdBQVcsRUFBRSxJQUFLLEVBQUU7UUFDTCxRQUFyQixNQUFNLFdBQVcsRUFBRSxJQUFLLEVBQUU7UUFDTCxRQUFyQixNQUFNLFdBQVcsRUFBRSxJQUFLLEVBQUU7UUFDTCxRQUFyQixNQUFNLFdBQVcsRUFBRSxJQUFLLEVBQUU7UUFDTCxRQUFyQixNQUFNLFdBQVcsRUFBRSxJQUFLLEVBQUU7UUFDTCxRQUFyQixNQUFNLFdBQVcsRUFBRSxJQUFLLEVBQUU7UUFDTCxRQUFyQixNQUFNLFdBQVcsRUFBRSxJQUFLLEVBQUU7Ozs7OztZQU10QixPQUFNLElBQUksS0FBSyxRQUFRLElBQUksR0FBRyxFQUFFLEdBQUcsSUFBSSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksT0FBTyxRQUFRLElBQUksU0FBUztZQUVqRSxRQUFyQixNQUFNLFNBQVMsRUFBRyxHQUFLLE9BQU8sWUFBWSxJQUFJLEVBQUU7WUFDM0IsUUFBckIsTUFBTSxTQUFTLEVBQUcsR0FBSyxPQUFPLFlBQVksSUFBSSxFQUFFO1lBQzNCLFFBQXJCLE1BQU0sU0FBUyxFQUFHLEdBQUssT0FBTyxZQUFZLElBQUksRUFBRTtZQUMzQixRQUFyQixNQUFNLFNBQVMsR0FBRyxHQUFLLE9BQU8sWUFBWSxJQUFJLEVBQUU7WUFDM0IsUUFBckIsTUFBTSxTQUFTLEVBQUcsR0FBSztZQUNGLFFBQXJCLE1BQU0sU0FBUyxFQUFHLEdBQUssT0FBTyxZQUFZLElBQUksRUFBRTtZQUMzQixRQUFyQixNQUFNLFNBQVMsRUFBRyxHQUFLLE9BQU8sWUFBWSxJQUFJLEVBQUU7WUFDM0IsUUFBckIsTUFBTSxTQUFTLEVBQUcsR0FBSyxPQUFPLFlBQVksSUFBSSxFQUFFO1lBQzNCLFFBQXJCLE1BQU0sU0FBUyxFQUFHLEdBQUs7Ozs7WUFJdkIsT0FBTSxJQUFJLEtBQUssUUFBUSxJQUFJLEdBQUcsRUFBRSxHQUFHLElBQUksUUFBUSxFQUFFLEVBQUUsR0FBRyxHQUFHLE9BQU87WUFFOUMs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
