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
