var toExport = {}
var _k_ = {empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var before, bg, blockArea, bx, by, c, cells, count, csz, cx, data, drawn, e, frame, h, hed, i, id, id0, id2, ink, j, lines, m, mapCursors, mapImages, mapScr, old, out, pixels, plain, quickMap, rect, removals, remove, runEd, runName, runScale, s, saved, sc, scale, scr, second, send, small, t, tstt, tsttLines, uploads, vx, w, x, xx, y, yy

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post

import state from "../edit/state.js"
import editor from "../edit/editor.js"

import theme from "../theme/theme.js"

import harness from "../util/harness.js"
import config from "../util/config.js"

import choices from "../view/menu/choices.js"
import context from "../view/menu/context.js"

import mapscr from "../view/editor/mapscr.js"
import mapview from "../view/editor/mapview.js"

import screen from "../view/screen/screen.js"
import ttio from "../view/screen/ttio.js"

import scroll from "../view/base/scroll.js"

import squares from "../util/img/squares.js"

cells = {cols:40,rows:20}
small = {cols:20,rows:3}

tstt = function (ext = 'md', win = cells, name = 'test_scale')
{
    var s

    s = new state(win,name)
    s.syntax.setExt(ext)
    s.applyScales({enable:true,md:{h1:3,h2:2}})
    return s
}

tsttLines = function (lines, ext = 'md')
{
    var s

    s = tstt(ext)
    s.loadLines(lines)
    return s
}

hed = function (cols, rows, ext = 'md', feats = [])
{
    var e, h

    h = new harness
    e = new editor(h.screen,'test_scale',feats)
    e.layout(0,0,cols,rows)
    e.state.syntax.setExt(ext)
    e.state.applyScales({enable:true,md:{h1:3,h2:2}})
    return [h,e]
}

vx = function (e, x)
{
    e.state.setMainCursor(x,0)
    return e.state.s.view[0]
}
runName = 'test_run'

runEd = function (lines, opt = {}, setup = null)
{
    var e, scr, t, _41_13_, _42_13_, _43_14_, _44_19_

    opt = (opt != null ? opt : {})
    opt.cols = ((_41_13_=opt.cols) != null ? _41_13_ : 40)
    opt.rows = ((_42_13_=opt.rows) != null ? _42_13_ : 10)
    opt.feats = ((_43_14_=opt.feats) != null ? _43_14_ : [])
    opt.textSizing = ((_44_19_=opt.textSizing) != null ? _44_19_ : true)
    t = new ttio({headless:true,input:false,textSizing:opt.textSizing,cols:opt.cols,rows:opt.rows})
    scr = new screen(t)
    e = new editor(scr,runName,opt.feats)
    e.state.loadLines(lines)
    e.layout(0,0,opt.cols,opt.rows)
    if ((setup != null))
    {
        setup(e)
    }
    scr.init()
    e.draw()
    return [scr,e]
}

runScale = function (e, sel, steps = 2, clear = true)
{
    var i

    e.state.setSelections(sel)
    for (i = 0; i < steps; i++)
    {
        e.state.stepScales(1)
    }
    if (clear)
    {
        e.state.setSelections([])
    }
    return e
}

blockArea = function (scr)
{
    var r, row, rows, x

    rows = []
    for (r = 0; r < 3; r++)
    {
        row = []
        for (x = 3; x < 12; x++)
        {
            row.push([scr.get_char(x,r),scr.get_fg(x,r),scr.get_bg(x,r)])
        }
        rows.push(row)
    }
    return rows
}

mapScr = function (e, cols = 12, rows = 10)
{
    var m

    m = new mapscr(e)
    m.cells.layout(30,0,cols,rows)
    return m
}

drawn = function (h, draw)
{
    h.screen.t.out = []
    draw()
    return h.screen.t.written()
}

count = function (out, part)
{
    return out.split(part).length - 1
}

pixels = function (h, csz = [10,20])
{
    h.screen.t.pixels = [h.cols * csz[0],h.rows * csz[1]]
    return h.screen.t.cellsz = csz
}

mapImages = function (h, e, cols = 12, rows = 10, csz = [10,20])
{
    var m

    m = mapScr(e,cols,rows)
    pixels(h,csz)
    m.createImages()
    return m
}

mapCursors = function (h, e, csz = [10,20])
{
    var m

    m = mapScr(e)
    m.csz = csz
    squares.onResize(h.cols,h.rows,null,csz)
    pixels(h,csz)
    return m
}

quickMap = function (h, e, syntax, cols = 12, rows = 10, csz = [10,20])
{
    var m

    m = new mapview(h.screen,e.state)
    m.setSyntaxSegls(syntax,e.state.s.lines)
    m.cells.layout(30,0,cols,rows)
    m.csz = csz
    return m
}
toExport["scale"] = async function ()
{
    await section("markdown headings scale by level", async function ()
    {
        s = tsttLines(['# One','## Two','### Three','#### Four','text'])
        compare(s.lineHeight(0),3)
        compare(s.lineHeight(1),2)
        compare(s.lineHeight(2),1)
        compare(s.lineHeight(3),1)
        compare(s.lineHeight(4),1)
    })
    await section("headings in other files keep their size", async function ()
    {
        s = tsttLines(['# One','## Two'],'kode')
        compare(s.lineHeight(0),1)
        compare(s.lineHeight(1),1)
    })
    await section("the configured scales change or disable the scaling", async function ()
    {
        s = tsttLines(['# one','## two','### three','#### four','##### five'])
        s.applyScales({enable:true,md:{h1:6,h2:5,h3:4,h4:3,h5:2}})
        compare(s.lineHeight(0),6)
        compare(s.lineHeight(1),5)
        compare(s.lineHeight(2),4)
        compare(s.lineHeight(3),3)
        compare(s.lineHeight(4),2)
        s.applyScales({enable:false})
        compare(s.lineHeight(0),1)
        compare(s.lineHeight(1),1)
        s.applyScales({})
        compare(s.lineHeight(0),1)
        compare(s.lineHeight(1),1)
        s.applyScales({enable:true,md:{h1:9}})
        compare(s.lineHeight(0),7)
    })
    await section("the row map counts the scaled row of every line", async function ()
    {
        s = tsttLines(['# One','a','## Two','b'])
        compare(s.rowOfLine(0),0)
        compare(s.rowOfLine(1),3)
        compare(s.rowOfLine(2),4)
        compare(s.rowOfLine(3),6)
    })
    await section("the row map finds the line at a row", async function ()
    {
        s = tsttLines(['# One','a','## Two','b'])
        compare(s.lineAtRow(0),0)
        compare(s.lineAtRow(2),0)
        compare(s.lineAtRow(3),1)
        compare(s.lineAtRow(4),2)
        compare(s.lineAtRow(5),2)
        compare(s.lineAtRow(6),3)
        compare(s.lineAtRow(7),3)
    })
    await section("lines above the view have negative rows", async function ()
    {
        s = tsttLines(['a','b','c','d','e','f'])
        s.setView([0,4])
        compare(s.rowOfLine(4),0)
        compare(s.rowOfLine(3),-1)
        compare(s.rowOfLine(1),-3)
    })
    await section("highlights and cursors above the view are not drawn", async function ()
    {
        ;[h,e] = hed(40,10)
        e.state.loadLines((function () { var r_a_ = []; for (i = 0; i < 20; i++)  { r_a_.push((`line ${i}`))  } return r_a_ }).bind(this)())
        e.state.setView([0,8])
        e.state.setHighlights([[0,4,4,4],[0,10,4,10]])
        h.screen.init()
        e.draw()
        compare(h.screen.get_bg(0,2),theme.highlight.bg)
        compare(h.screen.get_bg(0,4),theme.editor.bg)
        e.state.setCursors([[0,10],[0,4]])
        e.state.setView([0,8])
        compare(e.isCursorVisible([0,4]),false)
        compare(e.isCursorVisible([0,10]),true)
        h.screen.init()
        e.draw()
        compare((!_k_.empty(h.screen.c[4][0].mark)),false)
        compare(h.screen.c[2][0].mark,'multi')
    })
    await section("a cell position maps to a logical position", async function ()
    {
        s = tsttLines(['# One','a','## Two'])
        compare(s.posForCell(0,0),[0,0])
        compare(s.posForCell(2,0),[0,0])
        compare(s.posForCell(3,0),[1,0])
        compare(s.posForCell(5,0),[1,0])
        compare(s.posForCell(6,0),[2,0])
        compare(s.posForCell(0,3),[0,1])
        compare(s.posForCell(3,3),[3,1])
        compare(s.posForCell(0,4),[0,2])
        compare(s.posForCell(1,4),[0,2])
        compare(s.posForCell(3,4),[1,2])
        compare(s.posForCell(6,4),[3,2])
    })
    await section("a heading is drawn in a block of cells", async function ()
    {
        ;[h,e] = hed(40,10)
        e.state.loadLines(['# One','a','## Two','b'])
        e.draw()
        compare(h.screen.get_char(0,0),'#')
        compare(h.screen.get_char(3,0),' ')
        compare(h.screen.get_char(6,0),'O')
        compare(h.screen.get_char(12,0),'e')
        compare(h.screen.get_char(0,3),'a')
        compare(h.screen.get_char(0,4),'#')
        compare(h.screen.get_char(2,4),'#')
        compare(h.screen.get_char(6,4),'T')
        compare(h.screen.get_char(0,6),'b')
    })
    await section("a scaled character at the right edge is drawn", async function ()
    {
        ;[h,e] = hed(15,6)
        e.state.loadLines(['# abc'])
        e.draw()
        compare(h.screen.get_char(12,0),'c')
        ;[h,e] = hed(14,6)
        e.state.loadLines(['# abc'])
        e.draw()
        compare(h.screen.get_char(12,0),' ')
    })
    await section("a scaled character carries the text sizing escape", async function ()
    {
        h = new harness({cols:10,rows:5})
        compare(h.screen.scaled_char('x',2,1),'\x1b]66;s=2:w=1;x\x07')
        compare(h.screen.scaled_char('🌈',3,2),'\x1b]66;s=3:w=2;🌈\x07')
    })
    await section("a scaled block fills its cells with placeholders", async function ()
    {
        h = new harness({cols:20,rows:5})
        h.t.textSizing = true
        compare(h.screen.add_scaled(0,0,'x',null,null,2),2)
        compare(h.screen.get_char(0,0),'\x1b]66;s=2:w=1;x\x07')
        compare(h.screen.get_char(1,0),null)
        compare(h.screen.get_char(0,1),'\x1b[2C')
        compare(h.screen.get_char(1,1),null)
        compare(h.screen.add_scaled(5,0,'🌈',null,null,2),4)
        compare(h.screen.get_char(5,0),'\x1b]66;s=2:w=2;🌈\x07')
        compare(h.screen.get_char(6,0),null)
        compare(h.screen.get_char(5,1),'\x1b[4C')
        compare(h.screen.get_char(8,1),null)
    })
    await section("the cursor sits on the scaled line", async function ()
    {
        ;[h,e] = hed(40,10)
        e.state.loadLines(['# One','## Two','text'])
        e.state.setMainCursor(0,1)
        e.draw()
        compare(h.screen.c[3][0].mark,'main')
    })
    await section("horizontal scrolling moves all lines together", async function ()
    {
        ;[h,e] = hed(20,8)
        e.state.loadLines(['# abc','abc'])
        e.state.setView([0,0])
        e.draw()
        compare(h.screen.get_char(6,0),'a')
        compare(h.screen.get_char(1,3),'b')
        h.screen.init()
        e.state.setView([1,0])
        e.draw()
        compare(h.screen.get_char(5,0),'a')
        compare(h.screen.get_char(0,3),'b')
    })
    await section("horizontal positions use display columns", async function ()
    {
        ;[h,e] = hed(20,8)
        e.state.loadLines(['# abc','abc'])
        e.state.setView([1,0])
        compare(e.state.posForCell(0,0),[0,0])
        compare(e.state.posForCell(5,0),[2,0])
        e.state.setCursors([[2,0]],{main:0,adjust:false})
        e.state.setView([1,0])
        h.screen.init()
        e.draw()
        compare(h.screen.c[0][5].mark,'main')
        compare(e.isCursorVisible([2,0]),true)
        e.state.setView([0,0])
        e.state.setMainCursor(10,0)
        e.state.adjustViewForMainCursor()
        compare(e.state.s.view[0],10)
    })
    await section("the block rectangle of the previous frame is erased", async function ()
    {
        ;[h,e] = hed(20,8)
        h.t.textSizing = true
        e.state.loadLines(['# big','a','b','c','d','e','f','g','h'])
        h.screen.init()
        e.draw()
        frame = h.screen.renderString()
        compare(frame.startsWith('\x1b[H'),true)
        e.state.scrollView('down')
        h.screen.init()
        e.draw()
        second = h.screen.renderString()
        compare(second.startsWith("\x1b[1;1H\x1b[15X\x1b[2;1H\x1b[15X\x1b[3;1H\x1b[15X\x1b[H"),true)
    })
    await section("completion is placed and highlighted on normal lines", async function ()
    {
        ;[h,e] = hed(40,12,'kode',['complete'])
        e.state.loadLines(['funky1 = 1','funky2 = 2','fun'])
        compare(e.complete.posForCursor([3,2]),[3,2])
        e.state.setMainCursor(3,2)
        e.complete.complete()
        h.screen.init()
        e.draw()
        compare(h.row(2),'funky1')
        compare(h.row(4).includes('funky1'),true)
        compare(h.row(5).includes('funky2'),true)
        compare(h.screen.get_bg(4,2),theme.selection.span)
        compare(h.screen.get_bg(5,2),theme.selection.span)
    })
    await section("completion chunks are rebuilt for edited lines only", async function ()
    {
        ;[h,e] = hed(40,12,'kode',['complete'])
        e.state.loadLines(['funky1 = 1','funky2 = 2','fun'])
        compare(e.complete.chunksForLines(e.state.s.lines),['funky1','=','1','funky2','=','2','fun'])
        e.state.setMainCursor(10,0)
        e.state.insert(' funky3')
        compare(kseg.str(e.state.s.lines[0]),'funky1 = 1 funky3')
        compare(e.complete.chunksForLines(e.state.s.lines),['funky1','=','1','funky3','funky2','=','2','fun'])
    })
    await section("completion follows edits in the document", async function ()
    {
        ;[h,e] = hed(40,12,'kode',['complete'])
        e.state.loadLines(['funky1 = 1','funky2 = 2','fun'])
        e.state.setMainCursor(3,2)
        e.complete.complete()
        compare(e.complete.words,['funky1','funky2'])
        e.state.setMainCursor(10,0)
        e.state.insert(' funky3')
        e.state.setMainCursor(3,2)
        e.complete.complete()
        compare(e.complete.words,['funky1','funky2','funky3'])
    })
    await section("the completion frame fits at the edges of the editor", async function ()
    {
        ;[h,e] = hed(30,12,'kode',['complete'])
        e.state.loadLines(['funky1 = 1','funky2 = 2','f'])
        e.state.setMainCursor(1,2)
        e.complete.complete()
        h.screen.init()
        e.draw()
        compare(h.placedAt(0,3),true)
        compare(h.placedAt(0,6),true)
        ;[h,e] = hed(20,12,'kode',['complete'])
        e.state.loadLines(['funky1 = 1','funky2 = 2','...........funky'])
        e.state.setMainCursor(16,2)
        e.complete.complete()
        h.screen.init()
        e.draw()
        compare(h.placedAt(9,3),true)
        compare(h.placedAt(8,3),false)
        compare(h.placedAt(19,3),true)
    })
    await section("the completion frame moves below a scaled line", async function ()
    {
        ;[h,e] = hed(40,14,'md',['complete'])
        e.state.loadLines(['# fu','','funky1 = 1','funky2 = 2'])
        e.state.setMainCursor(4,0)
        e.complete.complete()
        h.screen.init()
        e.draw()
        compare(e.state.lineHeight(0),3)
        compare(h.placements().filter(function (img)
        {
            return _k_.in(img.y,[1,2])
        }).length,0)
        compare(h.placedAt(8,3),true)
        compare(h.placedAt(8,6),true)
    })
    await section("an erased area is cleared in cells and screen", async function ()
    {
        h = new harness({cols:20,rows:8})
        h.screen.set(2,3,'X',null,null)
        h.screen.set_bg(2,3,[7,8,9])
        h.screen.erase_scaled(2,3,5,3)
        compare(h.screen.get_char(2,3),' ')
        compare(h.screen.get_bg(2,3),[7,8,9])
        compare(h.screen.renderString().startsWith("\x1b[4;3H\x1b[4X"),true)
    })
    await section("a popup over a scaled line erases the block under it", async function ()
    {
        ;[h,e] = hed(40,12,'md',['complete'])
        h.t.textSizing = true
        e.state.loadLines(['fu','# funky1','# funky2'])
        e.state.setMainCursor(2,0)
        e.complete.complete()
        h.screen.init()
        e.draw()
        compare(h.screen.renderString().startsWith("\x1b[2;1H\x1b[11X"),true)
        compare(h.screen.get_char(11,1),' ')
    })
    await section("a context menu erases the block under it", async function ()
    {
        ;[h,e] = hed(40,12)
        c = new context(h.screen)
        c.show([5,2],(function ()
        {}),['one','two'])
        h.screen.init()
        c.draw()
        compare(h.screen.renderString().startsWith("\x1b[2;6H\x1b[7X"),true)
    })
    await section("a context menu near the bottom moves up", async function ()
    {
        h = new harness({rows:12,cols:40})
        c = new context(h.screen)
        c.show([5,10],(function ()
        {}),['one','two'])
        h.screen.init()
        c.draw()
        compare(c.cells.y,8)
        compare(c.cells.y + c.cells.rows,12)
    })
    await section("a cleared rectangle never leaves half a block", async function ()
    {
        ;[h,e] = hed(40,12,'md',['complete'])
        h.t.textSizing = true
        e.state.loadLines(['fu  fu  fu  fu  fu','# funky1','# funky2'])
        var list = [2,6,10,14,18]
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            cx = list[_b_]
            e.state.setMainCursor(cx,0)
            e.complete.complete()
            h.screen.init()
            e.draw()
            rect = h.screen.eraseRects[0]
            var list1 = _k_.list(h.screen.frameBlocks)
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
                        compare((!_k_.empty(h.screen.get_char(xx,yy))),true)
                    }
                }
            }
        }
    })
    await section("an erased block is no longer a block", async function ()
    {
        t = new ttio({headless:true,input:false,textSizing:true,cols:40,rows:10})
        scr = new screen(t)
        scr.init()
        scr.add_scaled(3,0,'B',null,null,3)
        compare(scr.isBlock(3,0),true)
        compare(scr.isBlock(5,2),true)
        scr.erase_scaled(3,2,5,2)
        compare(scr.isBlock(3,0),false)
        compare(scr.isBlock(5,2),false)
        compare(scr.get_char(3,0),' ')
    })
    await section("erased blocks are forgotten unless kept", async function ()
    {
        t = new ttio({headless:true,input:false,textSizing:true,cols:40,rows:10})
        scr = new screen(t)
        scr.init()
        scr.add_scaled(3,0,'B',null,null,3)
        scr.add_scaled(12,0,'C',null,null,3)
        scr.erase_blocks(5,2,5,2,false)
        compare(scr.isBlock(3,0),false)
        compare(scr.frameBlocks.length,2)
        scr.erase_blocks(5,2,5,2)
        compare(scr.frameBlocks.length,1)
        compare(scr.isBlock(12,0),true)
    })
    await section("blocks drawn later cover blocks drawn before", async function ()
    {
        t = new ttio({headless:true,input:false,textSizing:true,cols:40,rows:10})
        scr = new screen(t)
        scr.init()
        scr.add_scaled(3,0,'A',null,null,3)
        scr.add_scaled(6,0,'B',null,null,3)
        scr.erase_blocks(5,1,7,1)
        scr.add_scaled(5,1,'X',null,null,3)
        compare(scr.get_char(3,0),' ')
        compare(scr.get_char(6,0),' ')
        compare(scr.isBlock(5,1),true)
        compare(scr.isBlock(3,0),false)
        compare(scr.isBlock(6,0),false)
    })
    await section("the view scrolls so a tall line fits", async function ()
    {
        ;[h,e] = hed(20,6)
        e.state.loadLines(['a','b','c','d','e','f','# h1'])
        e.state.setMainCursor(0,6)
        compare(e.state.s.view[1],3)
    })
    await section("a scaled line needs a larger horizontal offset", async function ()
    {
        ;[h,e] = hed(20,8)
        e.state.loadLines(['# a long heading line'])
        e.state.setMainCursor(20,0)
        compare(e.state.s.view[0],40)
    })
    await section("the view travels behind the last visible character", async function ()
    {
        ;[h,e] = hed(10,4)
        e.state.loadLines(['abcdefghijkl'])
        compare(vx(e,9),0)
        compare(vx(e,10),0)
        compare(vx(e,11),1)
        compare(vx(e,12),2)
        compare(vx(e,8),0)
        compare(vx(e,1),0)
    })
    await section("a scaled cursor travels behind the last cell too", async function ()
    {
        ;[h,e] = hed(12,4)
        e.state.loadLines(['# abcdef'])
        compare(vx(e,4),0)
        compare(vx(e,5),3)
        compare(vx(e,1),0)
    })
    await section("without a left offset the view waits for the cursor", async function ()
    {
        saved = config.data
        config.data = {cursor:{leftOffset:0}}
        ;[h,e] = hed(10,4)
        e.state.loadLines(['abcdefghijkl'])
        compare(vx(e,12),2)
        compare(vx(e,8),2)
        compare(vx(e,2),2)
        compare(vx(e,1),0)
        config.data = saved
    })
    await section("horizontal offsets keep a margin around the cursor", async function ()
    {
        saved = config.data
        config.data = {cursor:{rightOffset:2,leftOffset:3}}
        ;[h,e] = hed(10,4)
        e.state.loadLines(['abcdefghijklmnopqrstuv'])
        compare(vx(e,8),0)
        compare(vx(e,9),1)
        compare(vx(e,12),4)
        compare(vx(e,7),4)
        compare(vx(e,6),0)
        compare(vx(e,15),7)
        compare(vx(e,10),7)
        compare(vx(e,9),6)
        config.data = saved
    })
    await section("a sheet is never scrolled by its cursor", async function ()
    {
        ;[h,e] = hed(10,4)
        e.state.setSheetTree({children:[{text:'md',lines:['a'],x:0,y:0,w:3,h:1}]})
        compare(vx(e,12),0)
    })
    await section("a short file with a tall line scrolls to its end", async function ()
    {
        ;[h,e] = hed(20,6)
        e.state.loadLines(['# h1','a','b','c','d'])
        compare(e.state.maxViewLine(),1)
        e.state.scrollView('down',3)
        compare(e.state.s.view[1],1)
    })
    await section("the last line of a tall file stays reachable", async function ()
    {
        ;[h,e] = hed(20,6)
        e.state.loadLines(['# h1','a','b','c','d','e','f'])
        compare(e.state.maxViewLine(),1)
        e.state.setMainCursor(0,6)
        compare(e.state.s.view[1],1)
    })
    await section("the gutter numbers a scaled line on its first row", async function ()
    {
        ;[h,e] = hed(30,10,'md',['gutter'])
        e.state.loadLines(['# One','a','b'])
        e.draw()
        compare(h.row(0).startsWith('  1 '),true)
        compare(h.row(1),'')
        compare(h.row(2),'')
        compare(h.row(3).startsWith('  2 '),true)
        compare(h.row(4).startsWith('  3 '),true)
    })
    await section("the buffer height is measured in display rows", async function ()
    {
        s = tsttLines(['# a','b','## c','d'])
        compare(s.totalRows(),7)
        compare(s.rowsBeforeLine(0),0)
        compare(s.rowsBeforeLine(1),3)
        compare(s.rowsBeforeLine(2),4)
        compare(s.rowsBeforeLine(3),6)
        compare(s.rowsBeforeLine(4),7)
        compare(s.lineAtAbsoluteRow(0),0)
        compare(s.lineAtAbsoluteRow(2),0)
        compare(s.lineAtAbsoluteRow(3),1)
        compare(s.lineAtAbsoluteRow(4),2)
        compare(s.lineAtAbsoluteRow(5),2)
        compare(s.lineAtAbsoluteRow(6),3)
        compare(s.lineAtAbsoluteRow(99),3)
        s.setView([0,2])
        compare(s.viewTopRow(),4)
        compare(s.rowOfLine(3),2)
        compare(s.rowOfLine(0),-4)
        s.syntax.setExt('txt')
        compare(s.totalRows(),4)
        s.syntax.setExt('md')
        compare(s.totalRows(),7)
    })
    await section("the map shows scaled lines with their real height", async function ()
    {
        ;[h,e] = hed({cols:40,rows:10})
        e.state.loadLines(['a','b','c','d','e','# h1','f','g','h','i','j'])
        m = mapScr(e)
        m.csz = [10,20]
        e.state.setView([0,0])
        m.calcView()
        compare(m.topLine,0)
        compare(m.botLine,10)
        compare(m.lineOffset(5),20)
        compare(m.lineOffset(6),32)
        compare((m.lineOffset(6) - m.lineOffset(5)),12)
    })
    await section("the map reloads lines restored by undo", async function ()
    {
        ;[h,e] = hed({cols:40,rows:10})
        e.state.loadLines(['aaa','bbb','ccc'])
        e.state.setLines(['aaa','XXX','bbb','ccc'])
        e.state.undo()
        m = mapImages(h,e)
        m.show()
        m.reload()
        m.calcView()
        m.drawImages()
        compare(m.imageCache.size,3)
        compare(kseg.str(m.getSegls()[1]),'bbb')
    })
    await section("the map follows inserted and removed lines", async function ()
    {
        ;[h,e] = hed({cols:40,rows:10})
        e.state.loadLines(['aaa','bbb','ccc'])
        m = mapImages(h,e)
        m.show()
        m.calcView()
        m.drawImages()
        compare(m.imageCache.size,3)
        e.state.setLines(['aaa','bbb','foo','bar','ccc'])
        m.calcView()
        m.drawImages()
        compare(m.imageCache.size,5)
        compare(kseg.str(m.getSegls()[4]),'ccc')
        e.state.loadLines(['aaa','bbb','ccc'])
        m.calcView()
        m.drawImages()
        compare(m.imageCache.size,3)
    })
    await section("a suspended map waits for the restored view", async function ()
    {
        ;[h,e] = hed({cols:40,rows:20})
        m = mapScr(e,12,20)
        m.show()
        pixels(h)
        e.state.loadLines((function () { var r_d_ = []; for (i = 0; i < 1000; i++)  { r_d_.push((`old ${i}`))  } return r_d_ }).bind(this)())
        m.reload()
        h.screen.t.out = []
        m.suspend()
        e.state.loadSegls(kseg.segls((function () { var r_e_ = []; for (i = 0; i < 2000; i++)  { r_e_.push((`new ${i}`))  } return r_e_ }).bind(this)()))
        e.state.setView([0,1200])
        m.resume()
        compare(h.screen.t.written(),'')
        compare(m.redraw,true)
        m.layout(30,0,12,20)
        out = h.screen.t.written()
        compare((m.topLine > 0),true)
        compare((m.imageCache.size <= 100),true)
        compare(out.includes('a=p,'),true)
    })
    await section("the map only renders the lines it can show", async function ()
    {
        ;[h,e] = hed({cols:40,rows:10})
        e.state.loadLines((function () { var r_f_ = []; for (i = 0; i < 2000; i++)  { r_f_.push((`line ${i}`))  } return r_f_ }).bind(this)())
        m = mapImages(h,e)
        m.show()
        e.state.setView([0,0])
        m.calcView()
        m.drawImages()
        compare((m.imageCache.size < 60),true)
    })
    await section("undoing an inserted line does not blank the map", async function ()
    {
        ;[h,e] = hed({cols:40,rows:10})
        e.state.loadLines((function () { var r_10_ = []; for (i = 0; i < 20; i++)  { r_10_.push((`line ${i}`))  } return r_10_ }).bind(this)())
        m = mapImages(h,e)
        m.show()
        m.calcView()
        m.drawImages()
        compare(m.imageCache.size,20)
        uploads = 0
        removals = 0
        send = h.screen.t.sendImageData
        remove = h.screen.t.deleteImagesInRange
        h.screen.t.sendImageData = function (...args)
        {
            uploads += 1
            return send.apply(h.screen.t,args)
        }
        h.screen.t.deleteImagesInRange = function (...args)
        {
            removals += 1
            return remove.apply(h.screen.t,args)
        }
        e.state.setMainCursor(0,10)
        e.state.insert('\n')
        m.calcView()
        m.drawImages()
        compare(removals,0)
        compare((uploads < 5),true)
        compare((m.imageCache.size <= 22),true)
        uploads = 0
        e.state.undo()
        m.calcView()
        m.drawImages()
        compare(removals,0)
        compare((uploads < 4),true)
        compare(m.imageCache.size,20)
    })
    await section("a scaled line gets a taller stripe in the map", async function ()
    {
        ;[h,e] = hed(40,10)
        e.state.loadLines(['a','b','# h1','c','d'])
        m = mapImages(h,e)
        id0 = m.ensureImage(0)
        id2 = m.ensureImage(2)
        h.screen.t.out = []
        e.state.setView([0,0])
        m.drawImages()
        out = h.screen.t.written()
        compare(count(out,`i=${id0},`),4)
        compare(count(out,`i=${id2},`),12)
    })
    await section("a scaled line is also wider in the map", async function ()
    {
        ;[h,e] = hed({cols:40,rows:10})
        e.state.loadLines(['#'])
        e.state.applyScales({enable:true,md:{h1:7}})
        m = mapScr(e)
        m.csz = [10,20]
        bg = m.color.bg
        data = Buffer.alloc((m.cells.cols * m.csz[0] * m.imageHeight(0) * 3))
        m.imageForLine(data,e.state.s.lines[0],0)
        ink = false
        for (y = 0; y < m.imageHeight(0); y++)
        {
            for (x = 0; x < 14; x++)
            {
                i = (y * m.cells.cols * m.csz[0] + x) * 3
                if (data[i] !== bg[0] || data[i + 1] !== bg[1] || data[i + 2] !== bg[2])
                {
                    ink = true
                }
            }
        }
        compare(ink,true)
        m.calcView()
        compare((m.pixelPos([1,0])[0] - m.mapX),14)
        compare(m.pixelPos([1,0])[1],m.mapY)
        e.state.syntax.setExt('txt')
        data = Buffer.alloc((m.cells.cols * m.csz[0] * 3))
        m.imageForLine(data,e.state.s.lines[0],0)
        compare(data[18],bg[0])
        compare(data[19],bg[1])
        compare(data[20],bg[2])
    })
    await section("the quicky map shows scaled lines at real height", async function ()
    {
        ;[h,e] = hed({cols:40,rows:10})
        e.state.loadLines(['a','b','c','d','e','# h1','f','g'])
        m = quickMap(h,e,'md')
        m.setScales({enable:true,md:{h1:3}})
        compare(m.lineRows(5),3)
        compare(m.lineOffsetPixels(5),20)
        compare(m.lineOffsetPixels(6),32)
        compare(m.lineOffsetPixels(7),36)
        m.setScales({enable:false,md:{h1:3}})
        compare(m.lineRows(5),1)
        compare(m.lineOffsetPixels(6),24)
    })
    await section("the quicky map draws a scaled line with the font map", async function ()
    {
        ;[h,e] = hed({cols:40,rows:10})
        e.state.loadLines(['# h1','text'])
        m = quickMap(h,e,'md')
        m.setScales({enable:true,md:{h1:7}})
        pixels(h)
        m.createImages()
        id = m.ensureImage(0)
        out = drawn(h,(function ()
        {
            return m.drawImages()
        }))
        compare(count(out,`i=${id},`),1)
        compare(out.includes('w=120,h=28'),true)
    })
    await section("the browse map places no lines below its last row", async function ()
    {
        ;[h,e] = hed({cols:40,rows:10})
        e.state.loadLines((function () { var r_11_ = []; for (i = 0; i < 100; i++)  { r_11_.push((`line ${i}`))  } return r_11_ }).bind(this)())
        m = quickMap(h,e,'txt')
        m.rowOffset = 1
        pixels(h)
        h.screen.t.out = []
        m.createImages()
        m.drawImages()
        out = h.screen.t.written()
        compare(m.imageCache.size,45)
        compare(out.includes('\x1b[11;'),false)
    })
    await section("the browse map cuts a scaled line at its bottom edge", async function ()
    {
        ;[h,e] = hed({cols:40,rows:10})
        lines = []
        for (i = 0; i < 44; i++)
        {
            lines.push('text')
        }
        lines.push('# h1')
        e.state.loadLines(lines)
        e.state.applyScales({enable:true,md:{h1:7}})
        m = quickMap(h,e,'md')
        m.setScales({enable:true,md:{h1:7}})
        m.rowOffset = 1
        pixels(h)
        h.screen.t.out = []
        m.createImages()
        m.drawImages()
        out = h.screen.t.written()
        compare(out.includes('y=0,w=120,h=4'),true)
    })
    await section("clicking a cut line in the map keeps the row offset", async function ()
    {
        ;[h,e] = hed(40,10)
        lines = []
        for (i = 0; i < 20; i++)
        {
            lines.push('# h1')
            for (j = 0; j < 9; j++)
            {
                lines.push('text')
            }
        }
        e.state.loadLines(lines)
        e.state.applyScales({enable:true,md:{h1:7}})
        m = mapScr(e,8,10)
        m.csz = [10,20]
        e.state.setView([0,0])
        m.calcView()
        m.scrollToPixel([0,(m.mapY + m.lineOffset(0) + 12)])
        compare(e.state.s.view[1],0)
        compare(e.state.s.scrollOffset,3)
        h.screen.init()
        e.draw()
        compare(h.screen.get_char(0,0),' ')
        compare(h.screen.get_char(0,3),' ')
        compare(h.screen.get_char(0,4),'t')
    })
    await section("the map cuts a line at its top edge", async function ()
    {
        ;[h,e] = hed(40,10)
        lines = []
        for (i = 0; i < 20; i++)
        {
            lines.push('# h1')
        }
        e.state.loadLines(lines)
        e.state.applyScales({enable:true,md:{h1:7}})
        m = mapImages(h,e)
        e.state.setView([0,10])
        m.calcView()
        compare(m.topRow,48)
        compare(m.topLine,6)
        compare(m.lineOffset(6),-24)
        id = m.ensureImage(6)
        out = drawn(h,(function ()
        {
            return m.drawImages()
        }))
        compare(count(out,`i=${id},`),1)
        compare(out.includes('y=24,w=120,h=4'),true)
    })
    await section("the map cuts a line at its bottom edge", async function ()
    {
        ;[h,e] = hed(40,10)
        lines = []
        for (i = 0; i < 20; i++)
        {
            lines.push('# h1')
        }
        e.state.loadLines(lines)
        e.state.applyScales({enable:true,md:{h1:7}})
        m = mapImages(h,e)
        e.state.setView([0,0])
        m.calcView()
        compare(m.lineOffset(7),196)
        id = m.ensureImage(7)
        out = drawn(h,(function ()
        {
            return m.drawImages()
        }))
        compare(count(out,`i=${id},`),1)
        compare(out.includes('y=0,w=120,h=4'),true)
    })
    await section("the map cursors scale vertically with their line", async function ()
    {
        ;[h,e] = hed(40,10)
        e.state.loadLines(['a','b','c','# h1','d'])
        e.state.applyScales({enable:true,md:{h1:3}})
        m = mapCursors(h,e,[10,40])
        e.state.setCursors([[1,3],[1,1]],{main:[1,3],adjust:false})
        e.state.setView([0,0])
        m.calcView()
        out = drawn(h,(function ()
        {
            return m.drawCursors()
        }))
        compare(out.includes('w=4,h=12'),true)
        compare(out.includes('w=2,h=4'),true)
        compare(out.includes('w=8,h=12'),true)
    })
    await section("a normal map cursor keeps the height of one row", async function ()
    {
        ;[h,e] = hed(40,10)
        e.state.loadLines(['a','# h1','b'])
        m = mapCursors(h,e,[10,20])
        e.state.setCursors([[1,0],[0,2]],{main:0,adjust:false})
        e.state.setView([0,0])
        m.calcView()
        out = drawn(h,(function ()
        {
            return m.drawCursors()
        }))
        compare(count(out,'w=4,h=4'),1)
        compare(count(out,'w=2,h=4'),1)
    })
    await section("the map cuts a tall cursor at its bottom edge", async function ()
    {
        ;[h,e] = hed(40,10)
        lines = []
        for (i = 0; i < 110; i++)
        {
            lines.push(((i === 104) ? '# h1' : 'x'))
        }
        e.state.loadLines(lines)
        e.state.applyScales({enable:true,md:{h1:3}})
        m = mapCursors(h,e,[10,40])
        e.state.setView([0,55])
        m.calcView()
        compare(m.lineOffset(104),392)
        compare(m.mapHeight,400)
        e.state.setCursors([[1,104]],{main:0,adjust:false})
        out = drawn(h,(function ()
        {
            return m.drawCursors()
        }))
        compare(out.includes('w=4,h=8'),true)
        compare(out.includes('w=8,h=8'),true)
    })
    await section("map selection and highlights scale with the line", async function ()
    {
        ;[h,e] = hed(40,10)
        e.state.loadLines(['a','b','# h1','## h2'])
        e.state.applyScales({enable:true,md:{h1:3,h2:2}})
        m = mapCursors(h,e,[10,40])
        e.state.setSelections([[0,2,4,2]])
        e.state.setHighlights([[0,3,4,3]])
        e.state.setView([0,0])
        m.calcView()
        out = drawn(h,(function ()
        {
            return m.drawHighlights()
        }))
        compare(out.includes('w=10,h=12'),true)
        compare(out.includes('w=10,h=8'),true)
    })
    await section("the main cursor marker stays when off the map", async function ()
    {
        ;[h,e] = hed(40,10)
        e.state.loadLines(['a','b','c'])
        m = mapCursors(h,e,[10,20])
        e.state.setCursors([[100,0],[0,2]],{main:[100,0],adjust:false})
        e.state.setView([0,0])
        m.calcView()
        out = drawn(h,(function ()
        {
            return m.drawCursors()
        }))
        compare(out.includes('w=8,h=4'),true)
        compare((out.includes('w=4,h=4')),false)
    })
    await section("the map follows display rows at the end of a file", async function ()
    {
        ;[h,e] = hed(40,10)
        lines = []
        for (i = 0; i < 200; i++)
        {
            lines.push(((i % 10 === 0) ? '# h1' : 'text'))
        }
        e.state.loadLines(lines)
        m = mapScr(e)
        m.csz = [10,20]
        e.state.setView([0,100])
        m.calcView()
        compare(m.topLine,81)
        compare(m.lineOffset(100),84)
        compare((m.lineOffset(100) < m.cells.rows * 20),true)
    })
    await section("the scrollbar reflects the display rows", async function ()
    {
        ;[h,e] = hed(40,10)
        lines = []
        for (i = 0; i < 20; i++)
        {
            lines.push('text')
        }
        lines[5] = '# h1'
        e.state.loadLines(lines)
        sc = new scroll(h.screen,e.state,'left')
        sc.layout(0,0,1,10)
        csz = [10,20]
        compare(sc.isActive(),true)
        compare(sc.knobHeight(csz),90)
        compare(sc.knobOffset(csz),0)
        e.state.setView([0,e.state.maxViewLine()])
        compare(sc.knobOffset(csz),110)
        compare((sc.knobOffset(csz) + sc.knobHeight(csz)),200)
        e.state.loadLines(['a','b','c'])
        compare(sc.isActive(),false)
        compare(sc.knobHeight(csz),0)
        compare(sc.knobOffset(csz),0)
    })
    await section("clicking the scrollbar reaches the last display rows", async function ()
    {
        ;[h,e] = hed(40,10)
        lines = []
        for (i = 0; i < 20; i++)
        {
            lines.push('text')
        }
        lines.push('# h1')
        e.state.loadLines(lines)
        sc = new scroll(h.screen,e.state,'left')
        sc.layout(0,0,1,10)
        h.screen.t.cellsz = [10,20]
        e.state.setView([0,0])
        sc.scrollToPixel([0,180])
        compare(e.state.s.view[1],e.state.maxViewLine())
        compare(e.state.s.view[1],13)
    })
    await section("the scroll offset moves the view inside a line", async function ()
    {
        s = tstt('md',small,'test_scale_scroll_offset')
        s.loadLines(['# a','b','## c','d'])
        s.setScrollTop(2)
        compare(s.viewTopRow(),2)
        compare(s.rowOfLine(0),-2)
        compare(s.rowOfLine(1),1)
        compare(s.rowOfLine(2),2)
        s.setScrollTop(4)
        compare(s.s.view[1],2)
        compare(s.s.scrollOffset,0)
    })
    await section("the wheel scrolls a scaled line one row at a time", async function ()
    {
        s = tstt('md',small,'test_scale_wheel_rows')
        s.loadLines(['# abc','a','b','c'])
        s.scrollView('down')
        compare(s.viewTopRow(),1)
        compare(s.s.view[1],0)
        compare(s.rowOfLine(1),2)
        s.scrollView('down')
        compare(s.viewTopRow(),2)
        compare(s.rowOfLine(1),1)
        s.scrollView('down')
        compare(s.viewTopRow(),3)
        compare(s.s.view[1],1)
        compare(s.rowOfLine(1),0)
    })
    await section("a cut top line is blanked while the rest moves", async function ()
    {
        ;[h,e] = hed(20,8)
        e.state.loadLines(['# abc','a','b','c','d','e','f','g','h','i','j'])
        e.draw()
        compare(h.screen.get_char(0,0),'#')
        compare(h.screen.get_char(0,3),'a')
        h.screen.init()
        e.state.setScrollTop(1)
        e.draw()
        compare(h.screen.get_char(0,0),' ')
        compare(h.screen.get_char(0,1),' ')
        compare(h.screen.get_char(0,2),'a')
        compare(h.screen.get_char(0,3),'b')
        h.screen.init()
        e.state.setScrollTop(2)
        e.draw()
        compare(h.screen.get_char(0,0),' ')
        compare(h.screen.get_char(0,1),'a')
        compare(h.screen.get_char(0,2),'b')
        h.screen.init()
        e.state.setScrollTop(3)
        e.draw()
        compare(h.screen.get_char(0,0),'a')
        compare(h.screen.get_char(0,1),'b')
    })
    await section("layout keeps the row offset", async function ()
    {
        ;[h,e] = hed(20,8)
        e.state.loadLines(['# abc','a','b','c','d','e','f','g','h','i','j'])
        e.state.setScrollTop(1)
        e.layout(0,0,20,8)
        compare(e.state.viewTopRow(),1)
        compare(e.state.s.scrollOffset,1)
    })
    await section("moving the cursor into view clears the scroll offset", async function ()
    {
        ;[h,e] = hed(20,8)
        e.state.loadLines(['# abc','a','b','c','d','e','f','g','h','i','j'])
        e.state.setScrollTop(1)
        e.state.setMainCursor(0,0)
        compare(e.state.viewTopRow(),0)
        compare(e.isCursorVisible([0,0]),true)
    })
    await section("cursor margins take rows or screen percentages", async function ()
    {
        s = tstt()
        compare(s.marginValue(7,3),7)
        compare(s.marginValue(0,3),0)
        compare(s.marginValue('25%',3),5)
        compare(s.marginValue('50%',3),10)
        compare(s.marginValue(null,3),3)
        saved = config.data
        config.data = {cursor:{topOffset:3,bottomOffset:'25%'}}
        compare(s.viewMargin('topOffset',7),3)
        compare(s.viewMargin('bottomOffset',7),5)
        config.data = saved
    })
    await section("entering a scaled line at the margin scrolls one row", async function ()
    {
        saved = config.data
        config.data = {cursor:{topOffset:2,bottomOffset:10}}
        ;[h,e] = hed(20,20)
        lines = []
        for (i = 0; i < 9; i++)
        {
            lines.push('text')
        }
        lines.push('# h')
        for (i = 0; i < 10; i++)
        {
            lines.push('text')
        }
        e.state.loadLines(lines)
        e.state.applyScales({enable:true,md:{h1:7}})
        e.state.setView([0,0])
        e.state.setCursors([[0,9]],{main:0,adjust:'topBotDeltaGrow',mc:[0,8]})
        compare(e.state.viewTopRow(),1)
        compare(e.state.s.view[1],1)
        compare(e.state.s.scrollOffset,0)
        compare(e.state.rowOfLine(9),8)
        compare(e.isCursorVisible([0,9]),true)
        config.data = saved
    })
    await section("a cursor scroll uses the row offset, not a line jump", async function ()
    {
        saved = config.data
        config.data = {cursor:{topOffset:2,bottomOffset:2}}
        ;[h,e] = hed(20,10)
        e.state.loadLines(['# h','a','b','c','d','e','f','g','h','i','j'])
        e.state.setView([0,0])
        e.state.setCursors([[0,7]],{main:0,adjust:'topBotDeltaGrow',mc:[0,6]})
        compare(e.state.s.view[1],0)
        compare(e.state.s.scrollOffset,1)
        compare(e.state.viewTopRow(),1)
        h.screen.init()
        e.draw()
        compare(h.screen.get_char(0,0),' ')
        compare(h.screen.get_char(0,1),' ')
        compare(h.screen.get_char(0,2),'a')
        config.data = saved
    })
    await section("a sue line scale rebuilds the map with font images", async function ()
    {
        ;[h,e] = hed({cols:40,rows:10})
        e.state.loadLines(['aaa','bbb','ccc'])
        m = mapImages(h,e)
        compare(m.textLine(0),false)
        compare(m.imageHeight(0),1)
        e.state.stepScales(4)
        compare(m.textLine(0),true)
        compare(m.imageHeight(0),20)
        h.screen.t.out = []
        m.calcView()
        m.drawImages()
        compare(h.screen.t.written().includes('v=20'),true)
    })
    await section("a sue scale run grows upwards from its line", async function ()
    {
        ;[scr,e] = runEd(['aaa','bbb','xx BIG yy'],{},function (e)
        {
            return runScale(e,[[3,2,6,2]])
        })
        compare(scr.get_char(3,0).includes(']66;s=3'),true)
        compare(scr.get_char(4,0),null)
        compare(scr.get_char(9,0).includes(']66;s=3'),true)
        compare(scr.get_char(3,2),"\x1b[3C")
        compare(scr.get_char(12,2),' ')
    })
    await section("a run does not shift the syntax after it", async function ()
    {
        ;[scr,e] = runEd(["x = 'hi' # note"],({cols:60,rows:10}),function (e)
        {
            e.state.syntax.setExt('kode')
            return e.state.setMainCursor(0,8)
        })
        plain = scr.get_fg(14,0)
        e.state.setSelections([[0,0,1,0]])
        e.state.stepScales(1)
        e.state.setSelections([])
        scr.init()
        e.draw()
        compare(scr.get_fg(15,0),plain)
    })
    await section("a colour after a run lands on its grapheme", async function ()
    {
        ;[scr,e] = runEd(['aa FOO bb'],({feats:['susan']}),function (e)
        {
            e.state.setMainCursor(0,8)
            runScale(e,[[3,0,6,0]],1)
            return e.state.setSue(7,0,[31,2,1,'#ff0000'])
        })
        compare(scr.get_fg(9,0),[255,255,255])
        compare(scr.get_fg(10,0),[255,0,0])
        compare(scr.get_fg(11,0),[255,0,0])
    })
    await section("a cursor in a run grows with it, at both ends", async function ()
    {
        ;[scr,e] = runEd(['aaa','bbb','xx BIG yy'],{},function (e)
        {
            return runScale(e,[[3,2,6,2]])
        })
        compare(e.cursorRunScale([2,2]),1)
        compare(e.cursorRunScale([3,2]),3)
        compare(e.cursorRunScale([4,2]),3)
        compare(e.cursorRunScale([6,2]),3)
        compare(e.cursorRunScale([7,2]),1)
        compare(e.cursorRowAndScale([3,2]),[0,3])
        compare(e.cursorRowAndScale([5,2]),[0,3])
        e.state.setCursors([[5,2]])
        scr.init()
        e.draw()
        compare(scr.c[0][9].mark,'main')
        e.state.setCursors([[3,2]])
        scr.init()
        e.draw()
        compare(scr.c[0][3].mark,'main')
    })
    await section("typing at the start of a run is drawn in the run", async function ()
    {
        ;[scr,e] = runEd(['aaa','bbb','xx BIG yy'],{},function (e)
        {
            runScale(e,[[3,2,6,2]])
            e.state.setMainCursor(3,2)
            return e.state.insert('X')
        })
        compare(scr.get_char(3,0).includes(']66;s=3'),true)
        compare(scr.get_char(6,0).includes(']66;s=3'),true)
    })
    await section("cursors past the end of a line are drawn there", async function ()
    {
        ;[scr,e] = runEd(['abcdef','ab','abcd'],({rows:8,textSizing:false}),function (e)
        {
            return e.state.setCursors([[5,0],[5,1],[5,2]],{main:0})
        })
        compare(scr.c[0][5].mark,'main')
        compare(scr.c[1][5].mark,'multi')
        compare(scr.c[2][5].mark,'multi')
        compare((!_k_.empty(scr.c[1][2].mark)),false)
        compare((!_k_.empty(scr.c[2][4].mark)),false)
    })
    await section("a selection over a run shows on the scaled text", async function ()
    {
        ;[scr,e] = runEd(['aaa','bbb','xx BIG yy'],{},function (e)
        {
            return runScale(e,[[3,2,6,2]],2,false)
        })
        compare(scr.get_bg(3,0),e.color.selection.span)
        compare(scr.get_bg(9,0),e.color.selection.span)
    })
    await section("a selection on a covered line skips the block", async function ()
    {
        ;[scr,e] = runEd(['aaaaaaaa','bbb','xx BIG yy'],{},function (e)
        {
            runScale(e,[[3,2,6,2]])
            return e.state.setCursors([[0,2]])
        })
        before = blockArea(scr)
        e.state.setSelections([[0,0,8,0]])
        scr.init()
        e.draw()
        compare(blockArea(scr),before)
    })
    await section("every cell of a block belongs to the block", async function ()
    {
        ;[scr,e] = runEd(['aaaaaaaa','bbb','xx BIG yy'],{},function (e)
        {
            return runScale(e,[[3,2,6,2]])
        })
        compare(e.cells.isScaled(3,0),true)
        compare(e.cells.isScaled(4,0),true)
        compare(e.cells.isScaled(5,0),true)
        compare(e.cells.isScaled(6,0),true)
        compare(e.cells.isScaled(8,0),true)
        compare(e.cells.isScaled(3,1),true)
        compare(e.cells.isScaled(12,0),false)
        compare(e.cells.isScaled(3,3),false)
    })
    await section("completion is skipped when a run follows the cursor", async function ()
    {
        ;[scr,e] = runEd(['aa FOO bb'],({feats:['complete']}),function (e)
        {
            return runScale(e,[[3,0,6,0]],1)
        })
        e.state.setCursors([[6,0]])
        compare(e.complete.hasScaledTextAfterCursor(),false)
        e.state.setCursors([[5,0]])
        compare(e.complete.hasScaledTextAfterCursor(),true)
        e.state.setCursors([[2,0]])
        compare(e.complete.hasScaledTextAfterCursor(),true)
        e.state.setCursors([[7,0]])
        compare(e.complete.hasScaledTextAfterCursor(),false)
    })
    await section("a colour on a covered line does not paint the block", async function ()
    {
        ;[scr,e] = runEd(['aaaaaaaa','bbb','xx BIG yy'],{},function (e)
        {
            runScale(e,[[3,2,6,2]])
            return e.state.setCursors([[0,2]])
        })
        before = blockArea(scr)
        e.state.setSue(3,0,[32,6,1,'#00ff00'])
        scr.init()
        e.draw()
        compare(blockArea(scr),before)
    })
    await section("a highlight on a covered line skips the block", async function ()
    {
        ;[scr,e] = runEd(['aaaaaaaa','bbb','xx BIG yy'],{},function (e)
        {
            runScale(e,[[3,2,6,2]])
            return e.state.setCursors([[0,2]])
        })
        before = blockArea(scr)
        e.state.setHighlights([[0,0,8,0]])
        scr.init()
        e.draw()
        compare(blockArea(scr),before)
    })
    await section("a yank flash on a covered line skips the block", async function ()
    {
        ;[scr,e] = runEd(['aaaaaaaa','bbb','xx BIG yy'],{},function (e)
        {
            runScale(e,[[3,2,6,2]])
            return e.state.setCursors([[0,2]])
        })
        before = blockArea(scr)
        e.state.novim.yankFlash = [[0,0,8,0]]
        scr.init()
        e.draw()
        compare(blockArea(scr),before)
    })
    await section("a selection reaches the blocks of a scaled line", async function ()
    {
        ;[scr,e] = runEd(['aaaa','bbbb'],{},function (e)
        {
            e.state.setCursors([[0,0]])
            e.state.stepScales(2)
            e.state.setSelections([[0,0,2,0]])
            return e.state.setCursors([[0,1]])
        })
        compare(scr.get_bg(0,0),e.color.selection.span)
        compare(scr.get_bg(1,0),e.color.selection.span)
        compare(scr.get_bg(3,0),e.color.selection.span)
        compare(scr.get_bg(6,0),e.color.bg)
    })
    await section("a selection reaches the blocks of a run", async function ()
    {
        ;[scr,e] = runEd(['a','b','c','xx BIG yy'],{},function (e)
        {
            runScale(e,[[3,3,6,3]],2,false)
            return e.state.setCursors([[0,2]])
        })
        compare(scr.get_bg(3,1),e.color.selection.span)
        compare(scr.get_bg(4,1),e.color.selection.span)
        compare(scr.get_bg(6,1),e.color.selection.span)
    })
    await section("a background fills the blocks of a scaled line", async function ()
    {
        ;[scr,e] = runEd(['aaaa','bbbb'],({feats:['susan']}),function (e)
        {
            e.state.setCursors([[0,0]])
            e.state.stepScales(2)
            e.state.setSue(0,0,[32,2,1,'#00ff00'])
            return e.state.setCursors([[0,1]])
        })
        compare(scr.get_bg(0,0),[0,255,0])
        compare(scr.get_bg(1,0),[0,255,0])
        compare(scr.get_bg(3,0),[0,255,0])
        compare(scr.get_bg(6,0),e.color.bg)
    })
    await section("a colour reaches the blocks of a scaled line", async function ()
    {
        ;[scr,e] = runEd(['aaaa','bbbb'],({feats:['susan']}),function (e)
        {
            e.state.setCursors([[0,0]])
            e.state.stepScales(2)
            e.state.setSue(0,0,[31,4,1,'#ff0000'])
            return e.state.setCursors([[0,1]])
        })
        compare(scr.get_fg(0,0),[255,0,0])
        compare(scr.get_fg(3,0),[255,0,0])
        compare(scr.get_fg(6,0),[255,0,0])
        compare(scr.get_fg(9,0),[255,0,0])
    })
    await section("a colour reaches the blocks of a run", async function ()
    {
        ;[scr,e] = runEd(['a','b','c','xx BIG yy'],({feats:['susan']}),function (e)
        {
            runScale(e,[[3,3,6,3]])
            e.state.setCursors([[0,2]])
            return e.state.setSue(3,3,[32,3,1,'#00ff00'])
        })
        compare(scr.get_bg(3,1),[0,255,0])
        compare(scr.get_bg(4,1),[0,255,0])
        compare(scr.get_bg(6,1),[0,255,0])
        compare(scr.get_bg(7,1),[0,255,0])
        compare(scr.get_bg(9,1),[0,255,0])
    })
    await section("a yank flash reaches the blocks of a scaled line", async function ()
    {
        ;[scr,e] = runEd(['aaaa','bbbb'],{},function (e)
        {
            e.state.setCursors([[0,0]])
            e.state.stepScales(2)
            e.state.setCursors([[0,1]])
            return e.state.novim.yankFlash = [[0,0,4,0]]
        })
        compare(scr.get_bg(0,0),e.color.yank)
        compare(scr.get_bg(3,0),e.color.yank)
        compare(scr.get_bg(6,0),e.color.yank)
    })
    await section("a yank flash reaches the blocks of a run", async function ()
    {
        ;[scr,e] = runEd(['a','b','c','xx BIG yy'],{},function (e)
        {
            runScale(e,[[3,3,6,3]])
            e.state.setCursors([[0,2]])
            return e.state.novim.yankFlash = [[3,3,6,3]]
        })
        compare(scr.get_bg(3,1),e.color.yank)
        compare(scr.get_bg(4,1),e.color.yank)
        compare(scr.get_bg(6,1),e.color.yank)
        compare(scr.get_bg(9,1),e.color.yank)
    })
}
toExport["scale"]._section_ = true
toExport["map"] = async function ()
{
    await section("the map follows the mapScroll setting", async function ()
    {
        ;[h,e] = hed({cols:40,rows:10})
        old = config.data
        m = new mapscr(e)
        config.data = {mapScroll:{enable:true}}
        post.emit('config.loaded',config.data)
        compare(m.visible(),true)
        config.data = {mapScroll:{enable:false}}
        post.emit('config.loaded',config.data)
        compare(m.hidden(),true)
        post.emit('popup.hide','macro')
        compare(m.hidden(),true)
        post.emit('popup.show','finder')
        compare(m.hidden(),true)
        post.emit('greet.hide')
        compare(m.hidden(),true)
        config.data = {mapScroll:{enable:true}}
        post.emit('config.loaded',config.data)
        compare(m.visible(),true)
        post.emit('popup.show','differ')
        compare(m.hidden(),true)
        post.emit('popup.hide','differ')
        compare(m.visible(),true)
        config.data = old
    })
}
toExport["map"]._section_ = true
toExport["squares"] = async function ()
{
    await section("tilesInRect", async function ()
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
}
toExport["squares"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NhbGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc2NhbGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVc7SUFBSzs7T0FDTCxZQUFkO09BQW9CLGFBQXBCOztPQUNjLFlBQWQ7O09BQ2MsY0FBZDtPQUFzQixhQUF0Qjs7T0FDYyxjQUFSO09BQWdCLGNBQWhCOztPQUNRLGFBQVQ7T0FBZ0IsY0FBaEI7O09BQ1MsYUFBUjtPQUFlLFdBQWY7O09BQ1EsYUFBVDs7T0FDUyxjQUFBOztBQUVyQixTQUFRLEtBQUssR0FBRyxLQUFLO0FBQ3JCLFNBQVEsS0FBSyxHQUFHLEtBQUs7O0FBRXJCLGlCQUFPLE1BQUksTUFBSyxNQUFJLE9BQU0sT0FBSzs7OztJQUMzQixRQUFRLE1BQU0sSUFBSTtJQUNsQixFQUFFLE9BQU8sT0FBTztJQUNoQixFQUFFLGFBQWEsT0FBTyxLQUFLLElBQUksR0FBRyxFQUFFLEdBQUc7V0FDdkM7OztBQUVKLHNCQUFZLE9BQU0sTUFBSTs7OztJQUNsQixJQUFJLEtBQUs7SUFDVCxFQUFFLFVBQVU7V0FDWjs7O0FBRUosZ0JBQU0sTUFBSyxNQUFLLE1BQUksTUFBSzs7OztJQUNqQixRQUFRO0lBQ1IsUUFBUSxPQUFPLEVBQUUsT0FBTyxhQUFhO0lBQ3JDLEVBQUUsT0FBTyxFQUFFLEVBQUUsS0FBSztJQUNsQixFQUFFLE1BQU0sT0FBTyxPQUFPO0lBQ3RCLEVBQUUsTUFBTSxhQUFhLE9BQU8sS0FBSyxJQUFJLEdBQUcsRUFBRSxHQUFHO1lBQzVDLEVBQUU7OztBQUVYLGVBQUssR0FBRTs7SUFBSyxFQUFFLE1BQU0sY0FBYyxFQUFFO1dBQUksRUFBRSxNQUFNLEVBQUUsS0FBSzs7QUFJdkQsVUFBVTs7QUFFVixrQkFBUSxPQUFNLFVBQU8sUUFBTTs7OztJQUN2QixPQUFBLGNBQUE7SUFDQSxJQUFJLGlCQUFKLElBQUksMEJBQVE7SUFDWixJQUFJLGlCQUFKLElBQUksMEJBQVE7SUFDWixJQUFJLGtCQUFKLElBQUk7SUFDSixJQUFJLHVCQUFKLElBQUksZ0NBQWM7SUFDbEIsUUFBUSxNQUFLLFNBQVMsS0FBSyxNQUFNLE1BQU0sV0FBVyxJQUFJLFdBQVcsS0FBSyxJQUFJLEtBQUssS0FBSyxJQUFJO0lBQ3hGLFVBQVUsT0FBTztJQUNqQixRQUFRLE9BQU8sSUFBSSxRQUFRLElBQUk7SUFDL0IsRUFBRSxNQUFNLFVBQVU7SUFDbEIsRUFBRSxPQUFPLEVBQUUsRUFBRSxJQUFJLEtBQUssSUFBSTtTQUNmOztRQUFYLE1BQU07O0lBQ04sSUFBSTtJQUNKLEVBQUU7WUFDRCxJQUFJOzs7QUFFVCxxQkFBVyxHQUFFLEtBQUksUUFBTSxHQUFFLFFBQU07Ozs7SUFDM0IsRUFBRSxNQUFNLGNBQWM7U0FDbEIsSUFBSyxPQUFJOztRQUNULEVBQUUsTUFBTSxXQUFXOztRQUNLOztRQUE1QixFQUFFLE1BQU07O1dBQ1I7OztBQUtKLHNCQUFZOzs7O0lBQ1I7U0FDSSxJQUFLLE9BQUk7O1FBQ1Q7YUFDSSxJQUFLLE9BQUk7O1lBQ1QsSUFBSSxNQUFNLElBQUksU0FBUyxFQUFFLEdBQUcsSUFBSSxPQUFPLEVBQUUsR0FBRyxJQUFJLE9BQU8sRUFBRTs7UUFDN0QsS0FBSyxLQUFLOztXQUNkOzs7QUFFSixtQkFBUyxHQUFFLE9BQUssSUFBRyxPQUFLOzs7O0lBQ3BCLFFBQVEsT0FBTztJQUNmLEVBQUUsTUFBTSxPQUFPLEdBQUcsRUFBRSxLQUFLO1dBQ3pCOzs7QUFFSixrQkFBUSxHQUFFOztJQUNOLEVBQUUsT0FBTyxFQUFFO0lBQ1g7V0FDQSxFQUFFLE9BQU8sRUFBRTs7O0FBRWYsa0JBQVEsS0FBSTs7V0FBUSxJQUFJLE1BQU0sTUFBTSxTQUFTOzs7QUFFN0MsbUJBQVMsR0FBRSxPQUFLLEdBQUc7O0lBQ2YsRUFBRSxPQUFPLEVBQUUsVUFBVSxFQUFFLE9BQUssSUFBSSxHQUFHLEVBQUUsT0FBSyxJQUFJO1dBQzlDLEVBQUUsT0FBTyxFQUFFLFNBQVM7OztBQUV4QixzQkFBWSxHQUFFLEdBQUUsT0FBSyxJQUFHLE9BQUssSUFBRyxPQUFLLEdBQUc7Ozs7SUFDcEMsSUFBSSxPQUFPLEVBQUUsS0FBSztJQUNsQixPQUFPLEVBQUU7SUFDVCxFQUFFO1dBQ0Y7OztBQUVKLHVCQUFhLEdBQUUsR0FBRSxPQUFLLEdBQUc7Ozs7SUFDckIsSUFBSSxPQUFPO0lBQ1gsRUFBRSxNQUFNO0lBQ1IsUUFBUSxTQUFTLEVBQUUsS0FBSyxFQUFFLEtBQUssS0FBSztJQUNwQyxPQUFPLEVBQUU7V0FDVDs7O0FBRUoscUJBQVcsR0FBRSxHQUFFLFFBQU8sT0FBSyxJQUFHLE9BQUssSUFBRyxPQUFLLEdBQUc7Ozs7SUFDMUMsUUFBUSxRQUFRLEVBQUUsT0FBTyxFQUFFO0lBQzNCLEVBQUUsZUFBZSxPQUFPLEVBQUUsTUFBTSxFQUFFO0lBQ2xDLEVBQUUsTUFBTSxPQUFPLEdBQUcsRUFBRSxLQUFLO0lBQ3pCLEVBQUUsTUFBTTtXQUNSOzs7Ozs7UUFNSSxJQUFJLFdBQVcsUUFBUSxTQUFTLFlBQVksWUFBWTtRQUV6QyxRQUFmLEVBQUUsV0FBVyxHQUFJO1FBQ0YsUUFBZixFQUFFLFdBQVcsR0FBSTtRQUNGLFFBQWYsRUFBRSxXQUFXLEdBQUk7UUFDRixRQUFmLEVBQUUsV0FBVyxHQUFJO1FBQ0YsUUFBZixFQUFFLFdBQVcsR0FBSTs7OztRQUlqQixJQUFJLFdBQVcsUUFBUSxVQUFVO1FBRWxCLFFBQWYsRUFBRSxXQUFXLEdBQUk7UUFDRixRQUFmLEVBQUUsV0FBVyxHQUFJOzs7O1FBSWpCLElBQUksV0FBVyxRQUFRLFNBQVMsWUFBWSxZQUFZO1FBRXhELEVBQUUsYUFBYSxPQUFPLEtBQUssSUFBSSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRztRQUV2QyxRQUFmLEVBQUUsV0FBVyxHQUFJO1FBQ0YsUUFBZixFQUFFLFdBQVcsR0FBSTtRQUNGLFFBQWYsRUFBRSxXQUFXLEdBQUk7UUFDRixRQUFmLEVBQUUsV0FBVyxHQUFJO1FBQ0YsUUFBZixFQUFFLFdBQVcsR0FBSTtRQUVqQixFQUFFLGFBQWEsT0FBTztRQUVQLFFBQWYsRUFBRSxXQUFXLEdBQUk7UUFDRixRQUFmLEVBQUUsV0FBVyxHQUFJO1FBRWpCLEVBQUU7UUFFYSxRQUFmLEVBQUUsV0FBVyxHQUFJO1FBQ0YsUUFBZixFQUFFLFdBQVcsR0FBSTtRQUVqQixFQUFFLGFBQWEsT0FBTyxLQUFLLElBQUksR0FBRztRQUVuQixRQUFmLEVBQUUsV0FBVyxHQUFJOzs7O1FBSWpCLElBQUksV0FBVyxRQUFRLElBQUksU0FBUztRQUV0QixRQUFkLEVBQUUsVUFBVSxHQUFJO1FBQ0YsUUFBZCxFQUFFLFVBQVUsR0FBSTtRQUNGLFFBQWQsRUFBRSxVQUFVLEdBQUk7UUFDRixRQUFkLEVBQUUsVUFBVSxHQUFJOzs7O1FBSWhCLElBQUksV0FBVyxRQUFRLElBQUksU0FBUztRQUV0QixRQUFkLEVBQUUsVUFBVSxHQUFJO1FBQ0YsUUFBZCxFQUFFLFVBQVUsR0FBSTtRQUNGLFFBQWQsRUFBRSxVQUFVLEdBQUk7UUFDRixRQUFkLEVBQUUsVUFBVSxHQUFJO1FBQ0YsUUFBZCxFQUFFLFVBQVUsR0FBSTtRQUNGLFFBQWQsRUFBRSxVQUFVLEdBQUk7UUFDRixRQUFkLEVBQUUsVUFBVSxHQUFJOzs7O1FBSWhCLElBQUksV0FBVyxJQUFJLElBQUksSUFBSSxJQUFJLElBQUk7UUFDbkMsRUFBRSxTQUFTLEVBQUU7UUFFQyxRQUFkLEVBQUUsVUFBVSxHQUFJO1FBQ0YsUUFBZCxFQUFFLFVBQVUsR0FBSTtRQUNGLFFBQWQsRUFBRSxVQUFVLEdBQUk7Ozs7VUFJZixFQUFFLEtBQUssSUFBSSxHQUFHO1FBQ2YsRUFBRSxNQUFNLDZDQUE2QixJQUFLLE9BQUksK0JBQWxCO1FBRTVCLEVBQUUsTUFBTSxTQUFTLEVBQUU7UUFDbkIsRUFBRSxNQUFNLGdCQUFnQixFQUFFLEVBQUUsRUFBRSxJQUFJLEVBQUUsR0FBRyxFQUFFO1FBRXpDLEVBQUUsT0FBTztRQUNULEVBQUU7UUFFbUIsUUFBckIsRUFBRSxPQUFPLE9BQU8sRUFBRSxHQUFLLE1BQU0sVUFBVTtRQUNsQixRQUFyQixFQUFFLE9BQU8sT0FBTyxFQUFFLEdBQUssTUFBTSxPQUFPO1FBRXBDLEVBQUUsTUFBTSxhQUFhLEVBQUUsS0FBSyxFQUFFO1FBQzlCLEVBQUUsTUFBTSxTQUFTLEVBQUU7UUFFSyxRQUF4QixFQUFFLGlCQUFpQixFQUFFLElBQUs7UUFDRCxRQUF6QixFQUFFLGlCQUFpQixFQUFFLEtBQU07UUFFM0IsRUFBRSxPQUFPO1FBQ1QsRUFBRTtRQUU0QixvQkFBdkIsRUFBRSxPQUFPLEVBQUUsR0FBRyxHQUFHLE9BQVE7UUFDVixRQUF0QixFQUFFLE9BQU8sRUFBRSxHQUFHLEdBQUcsS0FBTzs7OztRQUl4QixJQUFJLFdBQVcsUUFBUSxJQUFJO1FBRVYsUUFBakIsRUFBRSxXQUFXLEVBQUUsSUFBSyxFQUFFO1FBQ0wsUUFBakIsRUFBRSxXQUFXLEVBQUUsSUFBSyxFQUFFO1FBQ0wsUUFBakIsRUFBRSxXQUFXLEVBQUUsSUFBSyxFQUFFO1FBQ0wsUUFBakIsRUFBRSxXQUFXLEVBQUUsSUFBSyxFQUFFO1FBQ0wsUUFBakIsRUFBRSxXQUFXLEVBQUUsSUFBSyxFQUFFO1FBRUwsUUFBakIsRUFBRSxXQUFXLEVBQUUsSUFBSyxFQUFFO1FBQ0wsUUFBakIsRUFBRSxXQUFXLEVBQUUsSUFBSyxFQUFFO1FBRUwsUUFBakIsRUFBRSxXQUFXLEVBQUUsSUFBSyxFQUFFO1FBQ0wsUUFBakIsRUFBRSxXQUFXLEVBQUUsSUFBSyxFQUFFO1FBQ0wsUUFBakIsRUFBRSxXQUFXLEVBQUUsSUFBSyxFQUFFO1FBQ0wsUUFBakIsRUFBRSxXQUFXLEVBQUUsSUFBSyxFQUFFOzs7O1VBSXJCLEVBQUUsS0FBSyxJQUFJLEdBQUc7UUFDZixFQUFFLE1BQU0sV0FBVyxRQUFRLElBQUksU0FBUztRQUV4QyxFQUFFO1FBRXNCLFFBQXhCLEVBQUUsT0FBTyxTQUFTLEVBQUcsR0FBSztRQUNGLFFBQXhCLEVBQUUsT0FBTyxTQUFTLEVBQUcsR0FBSztRQUNGLFFBQXhCLEVBQUUsT0FBTyxTQUFTLEVBQUcsR0FBSztRQUNGLFFBQXhCLEVBQUUsT0FBTyxTQUFTLEdBQUcsR0FBSztRQUVGLFFBQXhCLEVBQUUsT0FBTyxTQUFTLEVBQUcsR0FBSztRQUVGLFFBQXhCLEVBQUUsT0FBTyxTQUFTLEVBQUcsR0FBSztRQUNGLFFBQXhCLEVBQUUsT0FBTyxTQUFTLEVBQUcsR0FBSztRQUNGLFFBQXhCLEVBQUUsT0FBTyxTQUFTLEVBQUcsR0FBSztRQUVGLFFBQXhCLEVBQUUsT0FBTyxTQUFTLEVBQUcsR0FBSzs7OztVQUl6QixFQUFFLEtBQUssSUFBSSxHQUFHO1FBQ2YsRUFBRSxNQUFNLFdBQVc7UUFFbkIsRUFBRTtRQUVzQixRQUF4QixFQUFFLE9BQU8sU0FBUyxHQUFHLEdBQUs7VUFFekIsRUFBRSxLQUFLLElBQUksR0FBRztRQUNmLEVBQUUsTUFBTSxXQUFXO1FBRW5CLEVBQUU7UUFFc0IsUUFBeEIsRUFBRSxPQUFPLFNBQVMsR0FBRyxHQUFLOzs7O1FBSTFCLFFBQVEsU0FBUSxLQUFLLEdBQUcsS0FBSztRQUVBLFFBQTdCLEVBQUUsT0FBTyxZQUFZLElBQUksRUFBRSxHQUFJO1FBQ0QsUUFBOUIsRUFBRSxPQUFPLFlBQVksS0FBSyxFQUFFLEdBQUk7Ozs7UUFJaEMsUUFBUSxTQUFRLEtBQUssR0FBRyxLQUFLO1FBRTdCLEVBQUUsRUFBRSxhQUFhO1FBRXVCLFFBQXhDLEVBQUUsT0FBTyxXQUFXLEVBQUUsRUFBRSxJQUFJLEtBQUssS0FBSyxHQUFJO1FBRW5CLFFBQXZCLEVBQUUsT0FBTyxTQUFTLEVBQUUsR0FBSztRQUNGLFFBQXZCLEVBQUUsT0FBTyxTQUFTLEVBQUUsR0FBSztRQUNGLFFBQXZCLEVBQUUsT0FBTyxTQUFTLEVBQUUsR0FBSztRQUNGLFFBQXZCLEVBQUUsT0FBTyxTQUFTLEVBQUUsR0FBSztRQUVnQixRQUF6QyxFQUFFLE9BQU8sV0FBVyxFQUFFLEVBQUUsS0FBSyxLQUFLLEtBQUssR0FBSTtRQUVwQixRQUF2QixFQUFFLE9BQU8sU0FBUyxFQUFFLEdBQUs7UUFDRixRQUF2QixFQUFFLE9BQU8sU0FBUyxFQUFFLEdBQUs7UUFDRixRQUF2QixFQUFFLE9BQU8sU0FBUyxFQUFFLEdBQUs7UUFDRixRQUF2QixFQUFFLE9BQU8sU0FBUyxFQUFFLEdBQUs7Ozs7VUFJeEIsRUFBRSxLQUFLLElBQUksR0FBRztRQUNmLEVBQUUsTUFBTSxXQUFXLFFBQVEsU0FBUztRQUVwQyxFQUFFLE1BQU0sY0FBYyxFQUFFO1FBQ3hCLEVBQUU7UUFFb0IsUUFBdEIsRUFBRSxPQUFPLEVBQUUsR0FBRyxHQUFHLEtBQU87Ozs7VUFJdkIsRUFBRSxLQUFLLElBQUksR0FBRztRQUNmLEVBQUUsTUFBTSxXQUFXLFFBQVE7UUFFM0IsRUFBRSxNQUFNLFNBQVMsRUFBRTtRQUNuQixFQUFFO1FBRXFCLFFBQXZCLEVBQUUsT0FBTyxTQUFTLEVBQUUsR0FBSztRQUNGLFFBQXZCLEVBQUUsT0FBTyxTQUFTLEVBQUUsR0FBSztRQUV6QixFQUFFLE9BQU87UUFDVCxFQUFFLE1BQU0sU0FBUyxFQUFFO1FBQ25CLEVBQUU7UUFFcUIsUUFBdkIsRUFBRSxPQUFPLFNBQVMsRUFBRSxHQUFLO1FBQ0YsUUFBdkIsRUFBRSxPQUFPLFNBQVMsRUFBRSxHQUFLOzs7O1VBSXhCLEVBQUUsS0FBSyxJQUFJLEdBQUc7UUFDZixFQUFFLE1BQU0sV0FBVyxRQUFRO1FBRTNCLEVBQUUsTUFBTSxTQUFTLEVBQUU7UUFFSSxRQUF2QixFQUFFLE1BQU0sV0FBVyxFQUFFLElBQUssRUFBRTtRQUNMLFFBQXZCLEVBQUUsTUFBTSxXQUFXLEVBQUUsSUFBSyxFQUFFO1FBRTVCLEVBQUUsTUFBTSxhQUFhLEVBQUUsS0FBSSxLQUFLLEVBQUUsT0FBTztRQUN6QyxFQUFFLE1BQU0sU0FBUyxFQUFFO1FBRW5CLEVBQUUsT0FBTztRQUNULEVBQUU7UUFFb0IsUUFBdEIsRUFBRSxPQUFPLEVBQUUsR0FBRyxHQUFHLEtBQU87UUFDQSxRQUF4QixFQUFFLGlCQUFpQixFQUFFLElBQUs7UUFFMUIsRUFBRSxNQUFNLFNBQVMsRUFBRTtRQUNuQixFQUFFLE1BQU0sY0FBYyxHQUFHO1FBQ3pCLEVBQUUsTUFBTTtRQUVVLFFBQWxCLEVBQUUsTUFBTSxFQUFFLEtBQUssR0FBSzs7OztVQUluQixFQUFFLEtBQUssSUFBSSxHQUFHO1FBQ2YsRUFBRSxFQUFFLGFBQWE7UUFDakIsRUFBRSxNQUFNLFdBQVcsUUFBUSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJO1FBRXZELEVBQUUsT0FBTztRQUNULEVBQUU7UUFFRixRQUFRLEVBQUUsT0FBTztRQUVVLFFBQTNCLE1BQU0sV0FBVyxVQUFZO1FBRTdCLEVBQUUsTUFBTSxXQUFXO1FBRW5CLEVBQUUsT0FBTztRQUNULEVBQUU7UUFFRixTQUFTLEVBQUUsT0FBTztRQUU2RCxRQUEvRSxPQUFPLFdBQVcsNkRBQStEOzs7O1VBSWhGLEVBQUUsS0FBSyxJQUFJLEdBQUcsR0FBRyxRQUFRO1FBQzFCLEVBQUUsTUFBTSxXQUFXLGFBQWEsYUFBYTtRQUVmLFFBQTlCLEVBQUUsU0FBUyxjQUFjLEVBQUUsS0FBTSxFQUFFO1FBRW5DLEVBQUUsTUFBTSxjQUFjLEVBQUU7UUFDeEIsRUFBRSxTQUFTO1FBRVgsRUFBRSxPQUFPO1FBQ1QsRUFBRTtRQUVPLFFBQVQsRUFBRSxJQUFJLEdBQUs7UUFDaUIsUUFBNUIsRUFBRSxJQUFJLEdBQUcsU0FBUyxVQUFZO1FBQ0YsUUFBNUIsRUFBRSxJQUFJLEdBQUcsU0FBUyxVQUFZO1FBRVQsUUFBckIsRUFBRSxPQUFPLE9BQU8sRUFBRSxHQUFLLE1BQU0sVUFBVTtRQUNsQixRQUFyQixFQUFFLE9BQU8sT0FBTyxFQUFFLEdBQUssTUFBTSxVQUFVOzs7O1VBSXRDLEVBQUUsS0FBSyxJQUFJLEdBQUcsR0FBRyxRQUFRO1FBQzFCLEVBQUUsTUFBTSxXQUFXLGFBQWEsYUFBYTtRQUVGLFFBQTNDLEVBQUUsU0FBUyxlQUFlLEVBQUUsTUFBTSxFQUFFLFFBQVUsU0FBUyxJQUFJLElBQUksU0FBUyxJQUFJLElBQUk7UUFFaEYsRUFBRSxNQUFNLGNBQWMsR0FBRztRQUN6QixFQUFFLE1BQU0sT0FBTztRQUVhLFFBQTVCLEtBQUssSUFBSSxFQUFFLE1BQU0sRUFBRSxNQUFNLElBQUs7UUFDYSxRQUEzQyxFQUFFLFNBQVMsZUFBZSxFQUFFLE1BQU0sRUFBRSxRQUFVLFNBQVMsSUFBSSxJQUFJLFNBQVMsU0FBUyxJQUFJLElBQUk7Ozs7VUFJeEYsRUFBRSxLQUFLLElBQUksR0FBRyxHQUFHLFFBQVE7UUFDMUIsRUFBRSxNQUFNLFdBQVcsYUFBYSxhQUFhO1FBRTdDLEVBQUUsTUFBTSxjQUFjLEVBQUU7UUFDeEIsRUFBRSxTQUFTO1FBRU0sUUFBakIsRUFBRSxTQUFTLE9BQVMsU0FBUztRQUU3QixFQUFFLE1BQU0sY0FBYyxHQUFHO1FBQ3pCLEVBQUUsTUFBTSxPQUFPO1FBQ2YsRUFBRSxNQUFNLGNBQWMsRUFBRTtRQUN4QixFQUFFLFNBQVM7UUFFTSxRQUFqQixFQUFFLFNBQVMsT0FBUyxTQUFTLFNBQVM7Ozs7VUFJckMsRUFBRSxLQUFLLElBQUksR0FBRyxHQUFHLFFBQVE7UUFDMUIsRUFBRSxNQUFNLFdBQVcsYUFBYSxhQUFhO1FBRTdDLEVBQUUsTUFBTSxjQUFjLEVBQUU7UUFDeEIsRUFBRSxTQUFTO1FBRVgsRUFBRSxPQUFPO1FBQ1QsRUFBRTtRQUVjLFFBQWhCLEVBQUUsU0FBUyxFQUFFLEdBQUs7UUFDRixRQUFoQixFQUFFLFNBQVMsRUFBRSxHQUFLO1VBRWpCLEVBQUUsS0FBSyxJQUFJLEdBQUcsR0FBRyxRQUFRO1FBQzFCLEVBQUUsTUFBTSxXQUFXLGFBQWEsYUFBYTtRQUU3QyxFQUFFLE1BQU0sY0FBYyxHQUFHO1FBQ3pCLEVBQUUsU0FBUztRQUVYLEVBQUUsT0FBTztRQUNULEVBQUU7UUFFZSxRQUFqQixFQUFFLFNBQVMsRUFBRSxHQUFNO1FBQ0YsUUFBakIsRUFBRSxTQUFTLEVBQUUsR0FBTTtRQUNGLFFBQWpCLEVBQUUsU0FBUyxHQUFHLEdBQUs7Ozs7VUFJbEIsRUFBRSxLQUFLLElBQUksR0FBRyxHQUFHLE1BQU07UUFDeEIsRUFBRSxNQUFNLFdBQVcsT0FBTyxHQUFHLGFBQWE7UUFFMUMsRUFBRSxNQUFNLGNBQWMsRUFBRTtRQUN4QixFQUFFLFNBQVM7UUFFWCxFQUFFLE9BQU87UUFDVCxFQUFFO1FBRW9CLFFBQXRCLEVBQUUsTUFBTSxXQUFXLEdBQUs7UUFFOEIsUUFBdEQsRUFBRSxhQUFhLGlCQUFROzswQkFBUSxJQUFJLEdBQU0sRUFBRTtXQUFJLE9BQVM7UUFDeEMsUUFBaEIsRUFBRSxTQUFTLEVBQUUsR0FBSztRQUNGLFFBQWhCLEVBQUUsU0FBUyxFQUFFLEdBQUs7Ozs7UUFJbEIsUUFBUSxTQUFRLEtBQUssR0FBRyxLQUFLO1FBRTdCLEVBQUUsT0FBTyxJQUFJLEVBQUUsRUFBRSxJQUFJLEtBQUs7UUFDMUIsRUFBRSxPQUFPLE9BQU8sRUFBRSxHQUFHLEVBQUUsRUFBRTtRQUN6QixFQUFFLE9BQU8sYUFBYSxFQUFFLEVBQUUsRUFBRTtRQUVMLFFBQXZCLEVBQUUsT0FBTyxTQUFTLEVBQUUsR0FBSztRQUNKLFFBQXJCLEVBQUUsT0FBTyxPQUFPLEVBQUUsSUFBTSxFQUFFLEVBQUU7UUFDMkIsUUFBdkQsRUFBRSxPQUFPLGVBQWUsV0FBVyxvQkFBc0I7Ozs7VUFJeEQsRUFBRSxLQUFLLElBQUksR0FBRyxHQUFHLE1BQU07UUFDeEIsRUFBRSxFQUFFLGFBQWE7UUFDakIsRUFBRSxNQUFNLFdBQVcsS0FBSyxXQUFXO1FBRW5DLEVBQUUsTUFBTSxjQUFjLEVBQUU7UUFDeEIsRUFBRSxTQUFTO1FBRVgsRUFBRSxPQUFPO1FBQ1QsRUFBRTtRQUVzRCxRQUF4RCxFQUFFLE9BQU8sZUFBZSxXQUFXLHFCQUF1QjtRQUNsQyxRQUF4QixFQUFFLE9BQU8sU0FBUyxHQUFHLEdBQUs7Ozs7VUFJekIsRUFBRSxLQUFLLElBQUksR0FBRztRQUNmLFFBQVEsUUFBUSxFQUFFO1FBRWxCLEVBQUUsTUFBTSxFQUFFO2FBQVcsTUFBTTtRQUUzQixFQUFFLE9BQU87UUFDVCxFQUFFO1FBRXFELFFBQXZELEVBQUUsT0FBTyxlQUFlLFdBQVcsb0JBQXNCOzs7O1FBSXpELFFBQVEsU0FBUSxLQUFLLEdBQUcsS0FBSztRQUM3QixRQUFRLFFBQVEsRUFBRTtRQUVsQixFQUFFLE1BQU0sRUFBRTthQUFZLE1BQU07UUFFNUIsRUFBRSxPQUFPO1FBQ1QsRUFBRTtRQUVRLFFBQVYsRUFBRSxNQUFNLEVBQUk7UUFDYSxRQUF6QixFQUFFLE1BQU0sSUFBSSxFQUFFLE1BQU0sS0FBTzs7OztVQUkxQixFQUFFLEtBQUssSUFBSSxHQUFHLEdBQUcsTUFBTTtRQUN4QixFQUFFLEVBQUUsYUFBYTtRQUNqQixFQUFFLE1BQU0sV0FBVyxxQkFBcUIsV0FBVztvQkFFeEMsRUFBRSxFQUFFLEdBQUcsR0FBRzs7O1lBQWpCO1lBRUEsRUFBRSxNQUFNLGNBQWMsR0FBRztZQUN6QixFQUFFLFNBQVM7WUFDWCxFQUFFLE9BQU87WUFDVCxFQUFFO1lBRUYsT0FBTyxFQUFFLE9BQU8sV0FBVztpQ0FFSixFQUFFLE9BQU87OztnQkFBM0I7Z0JBQUc7Z0JBQUc7Z0JBQU07b0JBRUQsS0FBSyxLQUFLOztvQkFBdEI7O29CQUNZLEtBQUssUUFBTSxJQUFJLElBQUksS0FBSzs7b0JBQXBDOztvQkFDWSxLQUFLLEtBQUs7O29CQUF0Qjs7b0JBQ1ksS0FBSyxRQUFVLElBQUksS0FBSzs7b0JBQXBDOztxQkFFSSxLQUFNLFVBQUksS0FBRyxRQUFNLElBQUU7O3lCQUNqQixLQUFNLFVBQUksS0FBRyxRQUFNOzt3QkFDYyxvQkFBMUIsRUFBRSxPQUFPLFNBQVMsR0FBRyxNQUFPOzs7Ozs7OztRQUluRCxRQUFRLE1BQUssU0FBUyxLQUFLLE1BQU0sTUFBTSxXQUFXLEtBQUssS0FBSyxHQUFHLEtBQUs7UUFDcEUsVUFBVSxPQUFPO1FBRWpCLElBQUk7UUFDSixJQUFJLFdBQVcsRUFBRSxFQUFFLElBQUksS0FBSyxLQUFLO1FBRWhCLFFBQWpCLElBQUksUUFBUSxFQUFFLEdBQUs7UUFDRixRQUFqQixJQUFJLFFBQVEsRUFBRSxHQUFLO1FBRW5CLElBQUksYUFBYSxFQUFFLEVBQUUsRUFBRTtRQUVOLFFBQWpCLElBQUksUUFBUSxFQUFFLEdBQUs7UUFDRixRQUFqQixJQUFJLFFBQVEsRUFBRSxHQUFLO1FBQ0QsUUFBbEIsSUFBSSxTQUFTLEVBQUUsR0FBSzs7OztRQUlwQixRQUFRLE1BQUssU0FBUyxLQUFLLE1BQU0sTUFBTSxXQUFXLEtBQUssS0FBSyxHQUFHLEtBQUs7UUFDcEUsVUFBVSxPQUFPO1FBRWpCLElBQUk7UUFDSixJQUFJLFdBQVcsRUFBRSxFQUFFLElBQUksS0FBSyxLQUFLO1FBQ2pDLElBQUksV0FBVyxHQUFHLEVBQUUsSUFBSSxLQUFLLEtBQUs7UUFFbEMsSUFBSSxhQUFhLEVBQUUsRUFBRSxFQUFFLEVBQUU7UUFFUixRQUFqQixJQUFJLFFBQVEsRUFBRSxHQUFLO1FBQ0ksUUFBdkIsSUFBSSxZQUFZLE9BQVM7UUFFekIsSUFBSSxhQUFhLEVBQUUsRUFBRSxFQUFFO1FBRUEsUUFBdkIsSUFBSSxZQUFZLE9BQVM7UUFDUCxRQUFsQixJQUFJLFFBQVEsR0FBRyxHQUFLOzs7O1FBSXBCLFFBQVEsTUFBSyxTQUFTLEtBQUssTUFBTSxNQUFNLFdBQVcsS0FBSyxLQUFLLEdBQUcsS0FBSztRQUNwRSxVQUFVLE9BQU87UUFFakIsSUFBSTtRQUNKLElBQUksV0FBVyxFQUFFLEVBQUUsSUFBSSxLQUFLLEtBQUs7UUFDakMsSUFBSSxXQUFXLEVBQUUsRUFBRSxJQUFJLEtBQUssS0FBSztRQUVqQyxJQUFJLGFBQWEsRUFBRSxFQUFFLEVBQUU7UUFDdkIsSUFBSSxXQUFXLEVBQUUsRUFBRSxJQUFJLEtBQUssS0FBSztRQUVmLFFBQWxCLElBQUksU0FBUyxFQUFFLEdBQUs7UUFDRixRQUFsQixJQUFJLFNBQVMsRUFBRSxHQUFLO1FBQ0gsUUFBakIsSUFBSSxRQUFRLEVBQUUsR0FBSztRQUNGLFFBQWpCLElBQUksUUFBUSxFQUFFLEdBQUs7UUFDRixRQUFqQixJQUFJLFFBQVEsRUFBRSxHQUFLOzs7O1VBSWxCLEVBQUUsS0FBSyxJQUFJLEdBQUc7UUFDZixFQUFFLE1BQU0sV0FBVyxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSTtRQUUzQyxFQUFFLE1BQU0sY0FBYyxFQUFFO1FBRU4sUUFBbEIsRUFBRSxNQUFNLEVBQUUsS0FBSyxHQUFLOzs7O1VBSW5CLEVBQUUsS0FBSyxJQUFJLEdBQUc7UUFDZixFQUFFLE1BQU0sV0FBVztRQUVuQixFQUFFLE1BQU0sY0FBYyxHQUFHO1FBRVAsUUFBbEIsRUFBRSxNQUFNLEVBQUUsS0FBSyxHQUFLOzs7O1VBSW5CLEVBQUUsS0FBSyxJQUFJLEdBQUc7UUFDZixFQUFFLE1BQU0sV0FBVztRQUVWLFFBQVQsR0FBRyxFQUFFLEdBQU07UUFDRixRQUFULEdBQUcsRUFBRSxJQUFNO1FBQ0YsUUFBVCxHQUFHLEVBQUUsSUFBTTtRQUNGLFFBQVQsR0FBRyxFQUFFLElBQU07UUFDRixRQUFULEdBQUcsRUFBRSxHQUFNO1FBQ0YsUUFBVCxHQUFHLEVBQUUsR0FBTTs7OztVQUlWLEVBQUUsS0FBSyxJQUFJLEdBQUc7UUFDZixFQUFFLE1BQU0sV0FBVztRQUVYLFFBQVIsR0FBRyxFQUFFLEdBQUs7UUFDRixRQUFSLEdBQUcsRUFBRSxHQUFLO1FBQ0YsUUFBUixHQUFHLEVBQUUsR0FBSzs7OztRQUlWLFFBQVEsT0FBTztRQUNmLE9BQU8sUUFBTyxRQUFRLFdBQVc7VUFFaEMsRUFBRSxLQUFLLElBQUksR0FBRztRQUNmLEVBQUUsTUFBTSxXQUFXO1FBRVYsUUFBVCxHQUFHLEVBQUUsSUFBTTtRQUNGLFFBQVQsR0FBRyxFQUFFLEdBQU07UUFDRixRQUFULEdBQUcsRUFBRSxHQUFNO1FBQ0YsUUFBVCxHQUFHLEVBQUUsR0FBTTtRQUVYLE9BQU8sT0FBTzs7OztRQUlkLFFBQVEsT0FBTztRQUNmLE9BQU8sUUFBTyxRQUFRLFlBQVksRUFBRSxXQUFXO1VBRTlDLEVBQUUsS0FBSyxJQUFJLEdBQUc7UUFDZixFQUFFLE1BQU0sV0FBVztRQUVWLFFBQVQsR0FBRyxFQUFFLEdBQU07UUFDRixRQUFULEdBQUcsRUFBRSxHQUFNO1FBQ0YsUUFBVCxHQUFHLEVBQUUsSUFBTTtRQUNGLFFBQVQsR0FBRyxFQUFFLEdBQU07UUFDRixRQUFULEdBQUcsRUFBRSxHQUFNO1FBQ0YsUUFBVCxHQUFHLEVBQUUsSUFBTTtRQUNGLFFBQVQsR0FBRyxFQUFFLElBQU07UUFDRixRQUFULEdBQUcsRUFBRSxHQUFNO1FBRVgsT0FBTyxPQUFPOzs7O1VBSWIsRUFBRSxLQUFLLElBQUksR0FBRztRQUNmLEVBQUUsTUFBTSxjQUFjLFdBQVcsS0FBSyxLQUFLLE9BQU8sS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFO1FBRTVELFFBQVQsR0FBRyxFQUFFLElBQU07Ozs7VUFJVixFQUFFLEtBQUssSUFBSSxHQUFHO1FBQ2YsRUFBRSxNQUFNLFdBQVcsT0FBTyxJQUFJLElBQUksSUFBSTtRQUVoQixRQUF0QixFQUFFLE1BQU0sY0FBZ0I7UUFFeEIsRUFBRSxNQUFNLFdBQVcsT0FBTztRQUVSLFFBQWxCLEVBQUUsTUFBTSxFQUFFLEtBQUssR0FBSzs7OztVQUluQixFQUFFLEtBQUssSUFBSSxHQUFHO1FBQ2YsRUFBRSxNQUFNLFdBQVcsT0FBTyxJQUFJLElBQUksSUFBSSxJQUFJLElBQUk7UUFFeEIsUUFBdEIsRUFBRSxNQUFNLGNBQWdCO1FBRXhCLEVBQUUsTUFBTSxjQUFjLEVBQUU7UUFFTixRQUFsQixFQUFFLE1BQU0sRUFBRSxLQUFLLEdBQUs7Ozs7VUFJbkIsRUFBRSxLQUFLLElBQUksR0FBRyxHQUFHLE1BQU07UUFDeEIsRUFBRSxNQUFNLFdBQVcsUUFBUSxJQUFJO1FBRS9CLEVBQUU7UUFFMEIsUUFBNUIsRUFBRSxJQUFJLEdBQUcsV0FBVyxRQUFVO1FBQ3JCLFFBQVQsRUFBRSxJQUFJLEdBQUs7UUFDRixRQUFULEVBQUUsSUFBSSxHQUFLO1FBQ2lCLFFBQTVCLEVBQUUsSUFBSSxHQUFHLFdBQVcsUUFBVTtRQUNGLFFBQTVCLEVBQUUsSUFBSSxHQUFHLFdBQVcsUUFBVTs7OztRQUk5QixJQUFJLFdBQVcsTUFBTSxJQUFJLE9BQU87UUFFbEIsUUFBZCxFQUFFLFlBQWM7UUFFRyxRQUFuQixFQUFFLGVBQWUsR0FBSTtRQUNGLFFBQW5CLEVBQUUsZUFBZSxHQUFJO1FBQ0YsUUFBbkIsRUFBRSxlQUFlLEdBQUk7UUFDRixRQUFuQixFQUFFLGVBQWUsR0FBSTtRQUNGLFFBQW5CLEVBQUUsZUFBZSxHQUFJO1FBRUMsUUFBdEIsRUFBRSxrQkFBa0IsR0FBSTtRQUNGLFFBQXRCLEVBQUUsa0JBQWtCLEdBQUk7UUFDRixRQUF0QixFQUFFLGtCQUFrQixHQUFJO1FBQ0YsUUFBdEIsRUFBRSxrQkFBa0IsR0FBSTtRQUNGLFFBQXRCLEVBQUUsa0JBQWtCLEdBQUk7UUFDRixRQUF0QixFQUFFLGtCQUFrQixHQUFJO1FBQ0QsUUFBdkIsRUFBRSxrQkFBa0IsSUFBSztRQUV6QixFQUFFLFNBQVMsRUFBRTtRQUVFLFFBQWYsRUFBRSxhQUFlO1FBQ0gsUUFBZCxFQUFFLFVBQVUsR0FBSTtRQUNGLFFBQWQsRUFBRSxVQUFVLEdBQUk7UUFFaEIsRUFBRSxPQUFPLE9BQU87UUFDRixRQUFkLEVBQUUsWUFBYztRQUVoQixFQUFFLE9BQU8sT0FBTztRQUNGLFFBQWQsRUFBRSxZQUFjOzs7O1VBSWYsRUFBRSxLQUFLLEtBQUssS0FBSyxHQUFHLEtBQUs7UUFDMUIsRUFBRSxNQUFNLFdBQVcsSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLE9BQU8sSUFBSSxJQUFJLElBQUksSUFBSTtRQUU5RCxJQUFJLE9BQU87UUFDWCxFQUFFLE9BQU8sR0FBRztRQUVaLEVBQUUsTUFBTSxTQUFTLEVBQUU7UUFDbkIsRUFBRTtRQUVRLFFBQVYsRUFBRSxRQUFVO1FBQ0YsUUFBVixFQUFFLFFBQVU7UUFDSSxRQUFoQixFQUFFLFdBQVcsR0FBSztRQUNGLFFBQWhCLEVBQUUsV0FBVyxHQUFLO1FBQ2tCLFNBQW5DLEVBQUUsV0FBVyxLQUFLLEVBQUUsV0FBVyxJQUFNOzs7O1VBSXJDLEVBQUUsS0FBSyxLQUFLLEtBQUssR0FBRyxLQUFLO1FBQzFCLEVBQUUsTUFBTSxXQUFXLE1BQU0sTUFBTTtRQUMvQixFQUFFLE1BQU0sVUFBVSxNQUFNLE1BQU0sTUFBTTtRQUNwQyxFQUFFLE1BQU07UUFFUixJQUFJLFVBQVUsRUFBRTtRQUNoQixFQUFFO1FBQ0YsRUFBRTtRQUNGLEVBQUU7UUFDRixFQUFFO1FBRWdCLFFBQWxCLEVBQUUsV0FBVyxLQUFPO1FBQ00sUUFBMUIsS0FBSyxJQUFJLEVBQUUsV0FBVyxJQUFNOzs7O1VBSTNCLEVBQUUsS0FBSyxLQUFLLEtBQUssR0FBRyxLQUFLO1FBQzFCLEVBQUUsTUFBTSxXQUFXLE1BQU0sTUFBTTtRQUUvQixJQUFJLFVBQVUsRUFBRTtRQUNoQixFQUFFO1FBRUYsRUFBRTtRQUNGLEVBQUU7UUFFZ0IsUUFBbEIsRUFBRSxXQUFXLEtBQU87UUFFcEIsRUFBRSxNQUFNLFVBQVUsTUFBTSxNQUFNLE1BQU0sTUFBTTtRQUUxQyxFQUFFO1FBQ0YsRUFBRTtRQUVnQixRQUFsQixFQUFFLFdBQVcsS0FBTztRQUNNLFFBQTFCLEtBQUssSUFBSSxFQUFFLFdBQVcsSUFBTTtRQUU1QixFQUFFLE1BQU0sV0FBVyxNQUFNLE1BQU07UUFFL0IsRUFBRTtRQUNGLEVBQUU7UUFFZ0IsUUFBbEIsRUFBRSxXQUFXLEtBQU87Ozs7VUFJbkIsRUFBRSxLQUFLLEtBQUksS0FBSyxHQUFHLEtBQUs7UUFDekIsSUFBSSxPQUFPLEVBQUUsR0FBRztRQUNoQixFQUFFO1FBQ0YsT0FBTztRQUVQLEVBQUUsTUFBTSw2Q0FBNEIsSUFBSyxPQUFJLGdDQUFsQjtRQUMzQixFQUFFO1FBRUYsRUFBRSxPQUFPLEVBQUU7UUFFWCxFQUFFO1FBRUYsRUFBRSxNQUFNLFVBQVUsS0FBSyx5Q0FBd0IsSUFBSyxPQUFJLGdDQUFsQjtRQUN0QyxFQUFFLE1BQU0sU0FBUyxFQUFFO1FBRW5CLEVBQUU7UUFFbUIsUUFBckIsRUFBRSxPQUFPLEVBQUUsVUFBWTtRQUNkLFFBQVQsRUFBRSxPQUFTO1FBRVgsRUFBRSxPQUFPLEdBQUcsRUFBRSxHQUFHO1FBRWpCLE1BQU0sRUFBRSxPQUFPLEVBQUU7UUFFRCxTQUFmLEVBQUUsVUFBVSxHQUFLO1FBQ1MsU0FBMUIsRUFBRSxXQUFXLFFBQVEsS0FBTztRQUNSLFFBQXJCLElBQUksU0FBUyxRQUFVOzs7O1VBSXRCLEVBQUUsS0FBSyxLQUFJLEtBQUssR0FBRyxLQUFLO1FBQ3pCLEVBQUUsTUFBTSw2Q0FBNkIsSUFBSyxPQUFJLGlDQUFsQjtRQUU1QixJQUFJLFVBQVUsRUFBRTtRQUNoQixFQUFFO1FBRUYsRUFBRSxNQUFNLFNBQVMsRUFBRTtRQUNuQixFQUFFO1FBQ0YsRUFBRTtRQUV1QixTQUF4QixFQUFFLFdBQVcsT0FBTyxJQUFNOzs7O1VBSTFCLEVBQUUsS0FBSyxLQUFJLEtBQUssR0FBRyxLQUFLO1FBQ3pCLEVBQUUsTUFBTSw4Q0FBNkIsSUFBSyxPQUFJLGdDQUFsQjtRQUU1QixJQUFJLFVBQVUsRUFBRTtRQUNoQixFQUFFO1FBQ0YsRUFBRTtRQUNGLEVBQUU7UUFFZ0IsUUFBbEIsRUFBRSxXQUFXLEtBQU87UUFFcEIsVUFBWTtRQUNaLFdBQVk7UUFDWixPQUFZLEVBQUUsT0FBTyxFQUFFO1FBQ3ZCLFNBQVksRUFBRSxPQUFPLEVBQUU7UUFFdkIsRUFBRSxPQUFPLEVBQUUsMEJBQWlCOztZQUN4QixXQUFXO21CQUNYLEtBQUssTUFBTSxFQUFFLE9BQU8sRUFBRTs7UUFFMUIsRUFBRSxPQUFPLEVBQUUsZ0NBQXVCOztZQUM5QixZQUFZO21CQUNaLE9BQU8sTUFBTSxFQUFFLE9BQU8sRUFBRTs7UUFFNUIsRUFBRSxNQUFNLGNBQWMsRUFBRTtRQUN4QixFQUFFLE1BQU0sT0FBTztRQUVmLEVBQUU7UUFDRixFQUFFO1FBRU8sUUFBVCxTQUFXO1FBQ0csU0FBYixVQUFVLEdBQUs7UUFDVSxTQUF6QixFQUFFLFdBQVcsUUFBUSxJQUFNO1FBRTVCLFVBQVc7UUFDWCxFQUFFLE1BQU07UUFFUixFQUFFO1FBQ0YsRUFBRTtRQUVPLFFBQVQsU0FBVztRQUNHLFNBQWIsVUFBVSxHQUFLO1FBQ0UsUUFBbEIsRUFBRSxXQUFXLEtBQU87Ozs7VUFJbkIsRUFBRSxLQUFLLElBQUksR0FBRztRQUNmLEVBQUUsTUFBTSxXQUFXLElBQUksSUFBSSxPQUFPLElBQUk7UUFFdEMsSUFBSSxVQUFVLEVBQUU7UUFFaEIsTUFBTSxFQUFFLFlBQVk7UUFDcEIsTUFBTSxFQUFFLFlBQVk7UUFFcEIsRUFBRSxPQUFPLEVBQUU7UUFFWCxFQUFFLE1BQU0sU0FBUyxFQUFFO1FBQ25CLEVBQUU7UUFFRixNQUFNLEVBQUUsT0FBTyxFQUFFO1FBRU0sUUFBdkIsTUFBTSxTQUFTLFFBQVU7UUFDRixRQUF2QixNQUFNLFNBQVMsUUFBVTs7OztVQUl4QixFQUFFLEtBQUssS0FBSyxLQUFLLEdBQUcsS0FBSztRQUMxQixFQUFFLE1BQU0sV0FBVztRQUNuQixFQUFFLE1BQU0sYUFBYSxPQUFPLEtBQUssSUFBSSxHQUFHO1FBRXhDLElBQUksT0FBTztRQUNYLEVBQUUsT0FBTyxHQUFHO1FBRVosS0FBSyxFQUFFLE1BQU07UUFDYixPQUFPLE9BQU8sT0FBTyxFQUFFLE1BQU0sT0FBSyxFQUFFLElBQUksS0FBRyxFQUFFLFlBQVksS0FBRztRQUU1RCxFQUFFLGFBQWEsS0FBSyxFQUFFLE1BQU0sRUFBRSxNQUFNLEdBQUc7UUFFdkMsTUFBTTthQUNGLElBQUssT0FBSSxFQUFFLFlBQVk7O2lCQUNuQixJQUFLLE9BQUk7O2dCQUNULEtBQUssSUFBRSxFQUFFLE1BQU0sT0FBSyxFQUFFLElBQUksS0FBRyxLQUFHO29CQUM3QixLQUFLLE9BQU0sR0FBRyxNQUFNLEtBQUssSUFBRSxPQUFNLEdBQUcsTUFBTSxLQUFLLElBQUUsT0FBTSxHQUFHOztvQkFDekQsTUFBTTs7OztRQUNkLFFBQUosSUFBTTtRQUVOLEVBQUU7UUFDOEIsU0FBL0IsRUFBRSxVQUFVLEVBQUUsSUFBSSxLQUFLLEVBQUUsTUFBUTtRQUNiLFFBQXJCLEVBQUUsVUFBVSxFQUFFLElBQUksR0FBSyxFQUFFO1FBRXpCLEVBQUUsTUFBTSxPQUFPLE9BQU87UUFDdEIsT0FBTyxPQUFPLE9BQU8sRUFBRSxNQUFNLE9BQUssRUFBRSxJQUFJLEtBQUc7UUFDM0MsRUFBRSxhQUFhLEtBQUssRUFBRSxNQUFNLEVBQUUsTUFBTSxHQUFHO1FBRTlCLFFBQVQsS0FBSyxJQUFNLEdBQUc7UUFDTCxRQUFULEtBQUssSUFBTSxHQUFHO1FBQ0wsUUFBVCxLQUFLLElBQU0sR0FBRzs7OztVQUliLEVBQUUsS0FBSyxLQUFLLEtBQUssR0FBRyxLQUFLO1FBQzFCLEVBQUUsTUFBTSxXQUFXLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxPQUFPLElBQUk7UUFFbEQsSUFBSSxTQUFTLEVBQUUsRUFBRTtRQUNqQixFQUFFLFdBQVcsT0FBTyxLQUFLLElBQUksR0FBRztRQUVsQixRQUFkLEVBQUUsU0FBUyxHQUFLO1FBQ00sUUFBdEIsRUFBRSxpQkFBaUIsR0FBSztRQUNGLFFBQXRCLEVBQUUsaUJBQWlCLEdBQUs7UUFDRixRQUF0QixFQUFFLGlCQUFpQixHQUFLO1FBRXhCLEVBQUUsV0FBVyxPQUFPLE1BQU0sSUFBSSxHQUFHO1FBRW5CLFFBQWQsRUFBRSxTQUFTLEdBQUs7UUFDTSxRQUF0QixFQUFFLGlCQUFpQixHQUFLOzs7O1VBSXZCLEVBQUUsS0FBSyxLQUFLLEtBQUssR0FBRyxLQUFLO1FBQzFCLEVBQUUsTUFBTSxXQUFXLE9BQU87UUFFMUIsSUFBSSxTQUFTLEVBQUUsRUFBRTtRQUNqQixFQUFFLFdBQVcsT0FBTyxLQUFLLElBQUksR0FBRztRQUVoQyxPQUFPO1FBQ1AsRUFBRTtRQUVGLEtBQUssRUFBRSxZQUFZO1FBRW5CLE1BQU0sTUFBTTs7bUJBQU0sRUFBRTs7UUFFRSxRQUF0QixNQUFNLFNBQVMsT0FBUztRQUNHLFFBQTNCLElBQUksU0FBUyxjQUFnQjs7OztVQUk1QixFQUFFLEtBQUssS0FBSyxLQUFLLEdBQUcsS0FBSztRQUMxQixFQUFFLE1BQU0sOENBQTZCLElBQUssT0FBSSxpQ0FBbEI7UUFFNUIsSUFBSSxTQUFTLEVBQUUsRUFBRTtRQUNqQixFQUFFLFlBQVk7UUFFZCxPQUFPO1FBQ1AsRUFBRSxPQUFPLEVBQUU7UUFFWCxFQUFFO1FBQ0YsRUFBRTtRQUVGLE1BQU0sRUFBRSxPQUFPLEVBQUU7UUFFQyxRQUFsQixFQUFFLFdBQVcsS0FBTztRQUNLLFFBQXpCLElBQUksU0FBUyxZQUFjOzs7O1VBSTFCLEVBQUUsS0FBSyxLQUFLLEtBQUssR0FBRyxLQUFLO1FBRTFCO2FBQ0ksSUFBSyxPQUFJOztZQUNULE1BQU0sS0FBSzs7UUFDZixNQUFNLEtBQUs7UUFDWCxFQUFFLE1BQU0sVUFBVTtRQUNsQixFQUFFLE1BQU0sYUFBYSxPQUFPLEtBQUssSUFBSSxHQUFHO1FBRXhDLElBQUksU0FBUyxFQUFFLEVBQUU7UUFDakIsRUFBRSxXQUFXLE9BQU8sS0FBSyxJQUFJLEdBQUc7UUFDaEMsRUFBRSxZQUFZO1FBRWQsT0FBTztRQUNQLEVBQUUsT0FBTyxFQUFFO1FBRVgsRUFBRTtRQUNGLEVBQUU7UUFFRixNQUFNLEVBQUUsT0FBTyxFQUFFO1FBRWEsUUFBOUIsSUFBSSxTQUFTLGlCQUFtQjs7OztVQUkvQixFQUFFLEtBQUssSUFBSSxHQUFHO1FBRWY7YUFDSSxJQUFLLE9BQUk7O1lBQ1QsTUFBTSxLQUFLO2lCQUNQLElBQUssT0FBSTs7Z0JBQ1QsTUFBTSxLQUFLOzs7UUFDbkIsRUFBRSxNQUFNLFVBQVU7UUFDbEIsRUFBRSxNQUFNLGFBQWEsT0FBTyxLQUFLLElBQUksR0FBRztRQUV4QyxJQUFJLE9BQU8sRUFBRSxFQUFFO1FBQ2YsRUFBRSxPQUFPLEdBQUc7UUFFWixFQUFFLE1BQU0sU0FBUyxFQUFFO1FBQ25CLEVBQUU7UUFDRixFQUFFLGVBQWUsR0FBRyxFQUFFLE9BQU8sRUFBRSxXQUFXLEtBQUs7UUFFN0IsUUFBbEIsRUFBRSxNQUFNLEVBQUUsS0FBSyxHQUFLO1FBQ0csUUFBdkIsRUFBRSxNQUFNLEVBQUUsYUFBZTtRQUV6QixFQUFFLE9BQU87UUFDVCxFQUFFO1FBRXFCLFFBQXZCLEVBQUUsT0FBTyxTQUFTLEVBQUUsR0FBSztRQUNGLFFBQXZCLEVBQUUsT0FBTyxTQUFTLEVBQUUsR0FBSztRQUNGLFFBQXZCLEVBQUUsT0FBTyxTQUFTLEVBQUUsR0FBSzs7OztVQUl4QixFQUFFLEtBQUssSUFBSSxHQUFHO1FBQ2Y7YUFDSSxJQUFLLE9BQUk7O1lBQ1QsTUFBTSxLQUFLOztRQUNmLEVBQUUsTUFBTSxVQUFVO1FBQ2xCLEVBQUUsTUFBTSxhQUFhLE9BQU8sS0FBSyxJQUFJLEdBQUc7UUFFeEMsSUFBSSxVQUFVLEVBQUU7UUFFaEIsRUFBRSxNQUFNLFNBQVMsRUFBRTtRQUNuQixFQUFFO1FBRU8sUUFBVCxFQUFFLE9BQVM7UUFDRCxRQUFWLEVBQUUsUUFBVTtRQUNJLFFBQWhCLEVBQUUsV0FBVyxHQUFLO1FBRWxCLEtBQUssRUFBRSxZQUFZO1FBRW5CLE1BQU0sTUFBTTs7bUJBQU0sRUFBRTs7UUFFRSxRQUF0QixNQUFNLFNBQVMsT0FBUztRQUNPLFFBQS9CLElBQUksU0FBUyxrQkFBb0I7Ozs7VUFJaEMsRUFBRSxLQUFLLElBQUksR0FBRztRQUNmO2FBQ0ksSUFBSyxPQUFJOztZQUNULE1BQU0sS0FBSzs7UUFDZixFQUFFLE1BQU0sVUFBVTtRQUNsQixFQUFFLE1BQU0sYUFBYSxPQUFPLEtBQUssSUFBSSxHQUFHO1FBRXhDLElBQUksVUFBVSxFQUFFO1FBRWhCLEVBQUUsTUFBTSxTQUFTLEVBQUU7UUFDbkIsRUFBRTtRQUNjLFFBQWhCLEVBQUUsV0FBVyxHQUFLO1FBRWxCLEtBQUssRUFBRSxZQUFZO1FBRW5CLE1BQU0sTUFBTTs7bUJBQU0sRUFBRTs7UUFFRSxRQUF0QixNQUFNLFNBQVMsT0FBUztRQUNNLFFBQTlCLElBQUksU0FBUyxpQkFBbUI7Ozs7VUFJL0IsRUFBRSxLQUFLLElBQUksR0FBRztRQUNmLEVBQUUsTUFBTSxXQUFXLElBQUksSUFBSSxJQUFJLE9BQU87UUFDdEMsRUFBRSxNQUFNLGFBQWEsT0FBTyxLQUFLLElBQUksR0FBRztRQUV4QyxJQUFJLFdBQVcsRUFBRSxHQUFHLEdBQUc7UUFFdkIsRUFBRSxNQUFNLGFBQWEsRUFBRSxJQUFJLEVBQUUsS0FBSSxNQUFNLEVBQUUsR0FBRyxPQUFPO1FBQ25ELEVBQUUsTUFBTSxTQUFTLEVBQUU7UUFDbkIsRUFBRTtRQUVGLE1BQU0sTUFBTTs7bUJBQU0sRUFBRTs7UUFFSyxRQUF6QixJQUFJLFNBQVMsWUFBYztRQUNILFFBQXhCLElBQUksU0FBUyxXQUFhO1FBQ0QsUUFBekIsSUFBSSxTQUFTLFlBQWM7Ozs7VUFJMUIsRUFBRSxLQUFLLElBQUksR0FBRztRQUNmLEVBQUUsTUFBTSxXQUFXLElBQUksT0FBTztRQUU5QixJQUFJLFdBQVcsRUFBRSxHQUFHLEdBQUc7UUFFdkIsRUFBRSxNQUFNLGFBQWEsRUFBRSxJQUFJLEVBQUUsS0FBSSxLQUFLLEVBQUUsT0FBTztRQUMvQyxFQUFFLE1BQU0sU0FBUyxFQUFFO1FBQ25CLEVBQUU7UUFFRixNQUFNLE1BQU07O21CQUFNLEVBQUU7O1FBRUMsUUFBckIsTUFBTSxJQUFJLFdBQWE7UUFDRixRQUFyQixNQUFNLElBQUksV0FBYTs7OztVQUl0QixFQUFFLEtBQUssSUFBSSxHQUFHO1FBQ2Y7YUFDSSxJQUFLLE9BQUk7O1lBQ1QsTUFBTSxPQUFNLE1BQUssT0FBTyxTQUFTOztRQUNyQyxFQUFFLE1BQU0sVUFBVTtRQUNsQixFQUFFLE1BQU0sYUFBYSxPQUFPLEtBQUssSUFBSSxHQUFHO1FBRXhDLElBQUksV0FBVyxFQUFFLEdBQUcsR0FBRztRQUV2QixFQUFFLE1BQU0sU0FBUyxFQUFFO1FBQ25CLEVBQUU7UUFFZ0IsUUFBbEIsRUFBRSxXQUFXLEtBQU87UUFDUixRQUFaLEVBQUUsVUFBWTtRQUVkLEVBQUUsTUFBTSxhQUFhLEVBQUUsT0FBTSxLQUFLLEVBQUUsT0FBTztRQUUzQyxNQUFNLE1BQU07O21CQUFNLEVBQUU7O1FBRUksUUFBeEIsSUFBSSxTQUFTLFdBQWE7UUFDRixRQUF4QixJQUFJLFNBQVMsV0FBYTs7OztVQUl6QixFQUFFLEtBQUssSUFBSSxHQUFHO1FBQ2YsRUFBRSxNQUFNLFdBQVcsSUFBSSxJQUFJLE9BQU87UUFDbEMsRUFBRSxNQUFNLGFBQWEsT0FBTyxLQUFLLElBQUksR0FBRyxFQUFFLEdBQUc7UUFFN0MsSUFBSSxXQUFXLEVBQUUsR0FBRyxHQUFHO1FBRXZCLEVBQUUsTUFBTSxnQkFBZ0IsRUFBRSxFQUFFLEVBQUU7UUFDOUIsRUFBRSxNQUFNLGdCQUFnQixFQUFFLEVBQUUsRUFBRTtRQUM5QixFQUFFLE1BQU0sU0FBUyxFQUFFO1FBQ25CLEVBQUU7UUFFRixNQUFNLE1BQU07O21CQUFNLEVBQUU7O1FBRU0sUUFBMUIsSUFBSSxTQUFTLGFBQWU7UUFDSCxRQUF6QixJQUFJLFNBQVMsWUFBYzs7OztVQUkxQixFQUFFLEtBQUssSUFBSSxHQUFHO1FBQ2YsRUFBRSxNQUFNLFdBQVcsSUFBSSxJQUFJO1FBRTNCLElBQUksV0FBVyxFQUFFLEdBQUcsR0FBRztRQUV2QixFQUFFLE1BQU0sYUFBYSxJQUFJLElBQUksRUFBRSxLQUFJLE1BQU0sSUFBSSxHQUFHLE9BQU87UUFDdkQsRUFBRSxNQUFNLFNBQVMsRUFBRTtRQUNuQixFQUFFO1FBRUYsTUFBTSxNQUFNOzttQkFBTSxFQUFFOztRQUVJLFFBQXhCLElBQUksU0FBUyxXQUFhO1FBQ0EsU0FBekIsSUFBSSxTQUFTLFlBQWM7Ozs7VUFJM0IsRUFBRSxLQUFLLElBQUksR0FBRztRQUVmO2FBQ0ksSUFBSyxPQUFJOztZQUNULE1BQU0sT0FBTSxJQUFJLE9BQU0sS0FBSyxTQUFTOztRQUN4QyxFQUFFLE1BQU0sVUFBVTtRQUVsQixJQUFJLE9BQU87UUFDWCxFQUFFLE9BQU8sR0FBRztRQUVaLEVBQUUsTUFBTSxTQUFTLEVBQUU7UUFDbkIsRUFBRTtRQUVRLFFBQVYsRUFBRSxRQUFVO1FBQ00sUUFBbEIsRUFBRSxXQUFXLEtBQU87UUFDa0IsU0FBckMsRUFBRSxXQUFXLE9BQU8sRUFBRSxNQUFNLE9BQUssSUFBTTs7OztVQUl2QyxFQUFFLEtBQUssSUFBSSxHQUFHO1FBQ2Y7YUFDSSxJQUFLLE9BQUk7O1lBQ1QsTUFBTSxLQUFLOztRQUNmLE1BQU0sS0FBSztRQUNYLEVBQUUsTUFBTSxVQUFVO1FBRWxCLFNBQVMsT0FBTyxFQUFFLE9BQU8sRUFBRSxNQUFNO1FBQ2pDLEdBQUcsT0FBTyxFQUFFLEVBQUUsRUFBRTtRQUVoQixPQUFPLEdBQUc7UUFFSSxRQUFkLEdBQUcsV0FBYTtRQUNHLFFBQW5CLEdBQUcsV0FBVyxLQUFPO1FBQ0YsUUFBbkIsR0FBRyxXQUFXLEtBQU87UUFFckIsRUFBRSxNQUFNLFNBQVMsRUFBRSxFQUFFLE1BQU07UUFFUixRQUFuQixHQUFHLFdBQVcsS0FBTztRQUNxQixTQUF6QyxHQUFHLFdBQVcsT0FBTyxHQUFHLFdBQVcsTUFBUTtRQUU1QyxFQUFFLE1BQU0sV0FBVyxJQUFJLElBQUk7UUFFYixRQUFkLEdBQUcsV0FBYTtRQUNHLFFBQW5CLEdBQUcsV0FBVyxLQUFPO1FBQ0YsUUFBbkIsR0FBRyxXQUFXLEtBQU87Ozs7VUFJcEIsRUFBRSxLQUFLLElBQUksR0FBRztRQUNmO2FBQ0ksSUFBSyxPQUFJOztZQUNULE1BQU0sS0FBSzs7UUFDZixNQUFNLEtBQUs7UUFDWCxFQUFFLE1BQU0sVUFBVTtRQUVsQixTQUFTLE9BQU8sRUFBRSxPQUFPLEVBQUUsTUFBTTtRQUNqQyxHQUFHLE9BQU8sRUFBRSxFQUFFLEVBQUU7UUFFaEIsRUFBRSxPQUFPLEVBQUUsVUFBVSxHQUFHO1FBRXhCLEVBQUUsTUFBTSxTQUFTLEVBQUU7UUFDbkIsR0FBRyxlQUFlLEVBQUU7UUFFRixRQUFsQixFQUFFLE1BQU0sRUFBRSxLQUFLLEdBQUssRUFBRSxNQUFNO1FBQ1YsUUFBbEIsRUFBRSxNQUFNLEVBQUUsS0FBSyxHQUFLOzs7O1FBSXBCLElBQUksS0FBSyxLQUFLLE1BQU07UUFDcEIsRUFBRSxXQUFXLE1BQU0sSUFBSSxPQUFPO1FBRTlCLEVBQUUsYUFBYTtRQUVBLFFBQWYsRUFBRSxhQUFlO1FBQ0gsUUFBZCxFQUFFLFVBQVUsR0FBSTtRQUNGLFFBQWQsRUFBRSxVQUFVLEdBQUk7UUFDRixRQUFkLEVBQUUsVUFBVSxHQUFJO1FBRWhCLEVBQUUsYUFBYTtRQUVILFFBQVosRUFBRSxFQUFFLEtBQUssR0FBSztRQUNHLFFBQWpCLEVBQUUsRUFBRSxhQUFlOzs7O1FBSW5CLElBQUksS0FBSyxLQUFLLE1BQU07UUFDcEIsRUFBRSxXQUFXLFFBQVEsSUFBSSxJQUFJO1FBRTdCLEVBQUUsV0FBVztRQUNFLFFBQWYsRUFBRSxhQUFlO1FBQ0wsUUFBWixFQUFFLEVBQUUsS0FBSyxHQUFLO1FBQ0EsUUFBZCxFQUFFLFVBQVUsR0FBSTtRQUVoQixFQUFFLFdBQVc7UUFDRSxRQUFmLEVBQUUsYUFBZTtRQUNILFFBQWQsRUFBRSxVQUFVLEdBQUk7UUFFaEIsRUFBRSxXQUFXO1FBQ0UsUUFBZixFQUFFLGFBQWU7UUFDTCxRQUFaLEVBQUUsRUFBRSxLQUFLLEdBQUs7UUFDQSxRQUFkLEVBQUUsVUFBVSxHQUFJOzs7O1VBSWYsRUFBRSxLQUFLLElBQUksR0FBRztRQUNmLEVBQUUsTUFBTSxXQUFXLFFBQVEsSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUk7UUFFL0QsRUFBRTtRQUVxQixRQUF2QixFQUFFLE9BQU8sU0FBUyxFQUFFLEdBQUs7UUFDRixRQUF2QixFQUFFLE9BQU8sU0FBUyxFQUFFLEdBQUs7UUFFekIsRUFBRSxPQUFPO1FBQ1QsRUFBRSxNQUFNLGFBQWE7UUFDckIsRUFBRTtRQUVxQixRQUF2QixFQUFFLE9BQU8sU0FBUyxFQUFFLEdBQUs7UUFDRixRQUF2QixFQUFFLE9BQU8sU0FBUyxFQUFFLEdBQUs7UUFDRixRQUF2QixFQUFFLE9BQU8sU0FBUyxFQUFFLEdBQUs7UUFDRixRQUF2QixFQUFFLE9BQU8sU0FBUyxFQUFFLEdBQUs7UUFFekIsRUFBRSxPQUFPO1FBQ1QsRUFBRSxNQUFNLGFBQWE7UUFDckIsRUFBRTtRQUVxQixRQUF2QixFQUFFLE9BQU8sU0FBUyxFQUFFLEdBQUs7UUFDRixRQUF2QixFQUFFLE9BQU8sU0FBUyxFQUFFLEdBQUs7UUFDRixRQUF2QixFQUFFLE9BQU8sU0FBUyxFQUFFLEdBQUs7UUFFekIsRUFBRSxPQUFPO1FBQ1QsRUFBRSxNQUFNLGFBQWE7UUFDckIsRUFBRTtRQUVxQixRQUF2QixFQUFFLE9BQU8sU0FBUyxFQUFFLEdBQUs7UUFDRixRQUF2QixFQUFFLE9BQU8sU0FBUyxFQUFFLEdBQUs7Ozs7VUFJeEIsRUFBRSxLQUFLLElBQUksR0FBRztRQUNmLEVBQUUsTUFBTSxXQUFXLFFBQVEsSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUk7UUFFL0QsRUFBRSxNQUFNLGFBQWE7UUFFckIsRUFBRSxPQUFPLEVBQUUsRUFBRSxHQUFHO1FBRUssUUFBckIsRUFBRSxNQUFNLGFBQWU7UUFDQSxRQUF2QixFQUFFLE1BQU0sRUFBRSxhQUFlOzs7O1VBSXhCLEVBQUUsS0FBSyxJQUFJLEdBQUc7UUFDZixFQUFFLE1BQU0sV0FBVyxRQUFRLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJO1FBRS9ELEVBQUUsTUFBTSxhQUFhO1FBQ3JCLEVBQUUsTUFBTSxjQUFjLEVBQUU7UUFFSCxRQUFyQixFQUFFLE1BQU0sYUFBZTtRQUNDLFFBQXhCLEVBQUUsaUJBQWlCLEVBQUUsSUFBSzs7OztRQUkxQixJQUFJO1FBQ2MsUUFBbEIsRUFBRSxZQUFZLEVBQUUsR0FBSTtRQUNGLFFBQWxCLEVBQUUsWUFBWSxFQUFFLEdBQUk7UUFDRSxRQUF0QixFQUFFLFlBQVksTUFBTSxHQUFJO1FBQ0YsUUFBdEIsRUFBRSxZQUFZLE1BQU0sR0FBSTtRQUNILFFBQXJCLEVBQUUsWUFBWSxLQUFLLEdBQUk7UUFFdkIsUUFBUSxPQUFPO1FBQ2YsT0FBTyxRQUFPLFFBQVEsVUFBVSxFQUFFLGFBQWE7UUFFcEIsUUFBM0IsRUFBRSxXQUFXLFlBQVksR0FBSTtRQUNDLFFBQTlCLEVBQUUsV0FBVyxlQUFlLEdBQUk7UUFFaEMsT0FBTyxPQUFPOzs7O1FBSWQsUUFBUSxPQUFPO1FBQ2YsT0FBTyxRQUFPLFFBQVEsVUFBVSxFQUFFLGFBQWE7VUFFOUMsRUFBRSxLQUFLLElBQUksR0FBRztRQUNmO2FBQ0ksSUFBSyxPQUFJOztZQUNULE1BQU0sS0FBSzs7UUFDZixNQUFNLEtBQUs7YUFDUCxJQUFLLE9BQUk7O1lBQ1QsTUFBTSxLQUFLOztRQUNmLEVBQUUsTUFBTSxVQUFVO1FBQ2xCLEVBQUUsTUFBTSxhQUFhLE9BQU8sS0FBSyxJQUFJLEdBQUc7UUFFeEMsRUFBRSxNQUFNLFNBQVMsRUFBRTtRQUNuQixFQUFFLE1BQU0sYUFBYSxFQUFFLEtBQUksS0FBSyxFQUFFLE9BQU8sa0JBQWtCLElBQUksRUFBRTtRQUU1QyxRQUFyQixFQUFFLE1BQU0sYUFBZTtRQUNMLFFBQWxCLEVBQUUsTUFBTSxFQUFFLEtBQUssR0FBSztRQUNHLFFBQXZCLEVBQUUsTUFBTSxFQUFFLGFBQWU7UUFDSixRQUFyQixFQUFFLE1BQU0sVUFBVSxHQUFLO1FBQ0MsUUFBeEIsRUFBRSxpQkFBaUIsRUFBRSxJQUFLO1FBRTFCLE9BQU8sT0FBTzs7OztRQUlkLFFBQVEsT0FBTztRQUNmLE9BQU8sUUFBTyxRQUFRLFVBQVUsRUFBRSxhQUFhO1VBRTlDLEVBQUUsS0FBSyxJQUFJLEdBQUc7UUFDZixFQUFFLE1BQU0sV0FBVyxNQUFNLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJO1FBRTdELEVBQUUsTUFBTSxTQUFTLEVBQUU7UUFDbkIsRUFBRSxNQUFNLGFBQWEsRUFBRSxLQUFJLEtBQUssRUFBRSxPQUFPLGtCQUFrQixJQUFJLEVBQUU7UUFFL0MsUUFBbEIsRUFBRSxNQUFNLEVBQUUsS0FBSyxHQUFLO1FBQ0csUUFBdkIsRUFBRSxNQUFNLEVBQUUsYUFBZTtRQUNKLFFBQXJCLEVBQUUsTUFBTSxhQUFlO1FBRXZCLEVBQUUsT0FBTztRQUNULEVBQUU7UUFFcUIsUUFBdkIsRUFBRSxPQUFPLFNBQVMsRUFBRSxHQUFLO1FBQ0YsUUFBdkIsRUFBRSxPQUFPLFNBQVMsRUFBRSxHQUFLO1FBQ0YsUUFBdkIsRUFBRSxPQUFPLFNBQVMsRUFBRSxHQUFLO1FBRXpCLE9BQU8sT0FBTzs7OztVQUliLEVBQUUsS0FBSyxLQUFLLEtBQUssR0FBRyxLQUFLO1FBQzFCLEVBQUUsTUFBTSxXQUFXLE1BQU0sTUFBTTtRQUUvQixJQUFJLFVBQVUsRUFBRTtRQUVGLFFBQWQsRUFBRSxTQUFTLEdBQUs7UUFDQyxRQUFqQixFQUFFLFlBQVksR0FBSztRQUVuQixFQUFFLE1BQU0sV0FBVztRQUVMLFFBQWQsRUFBRSxTQUFTLEdBQUs7UUFDQyxRQUFqQixFQUFFLFlBQVksR0FBSztRQUVuQixFQUFFLE9BQU8sRUFBRTtRQUNYLEVBQUU7UUFDRixFQUFFO1FBRW9DLFFBQXRDLEVBQUUsT0FBTyxFQUFFLFVBQVUsU0FBUyxRQUFVOzs7O1VBSXZDLElBQUksS0FBSyxPQUFPLE1BQU0sTUFBTSwwQkFBaUI7O21CQUMxQyxTQUFTLElBQUksRUFBRSxFQUFFLEVBQUU7O1FBRWUsUUFBdEMsSUFBSSxTQUFTLEVBQUUsR0FBRyxTQUFTLFdBQWE7UUFDdEIsUUFBbEIsSUFBSSxTQUFTLEVBQUUsR0FBSztRQUNrQixRQUF0QyxJQUFJLFNBQVMsRUFBRSxHQUFHLFNBQVMsV0FBYTtRQUN0QixRQUFsQixJQUFJLFNBQVMsRUFBRSxHQUFLO1FBQ0QsUUFBbkIsSUFBSSxTQUFTLEdBQUcsR0FBSzs7OztVQUlwQixJQUFJLEtBQUssT0FBTyxxQkFBb0IsS0FBSyxHQUFHLEtBQUssZUFBSzs7WUFDbkQsRUFBRSxNQUFNLE9BQU8sT0FBTzttQkFDdEIsRUFBRSxNQUFNLGNBQWMsRUFBRTs7UUFFNUIsUUFBUSxJQUFJLE9BQU8sR0FBRztRQUV0QixFQUFFLE1BQU0sZ0JBQWdCLEVBQUUsRUFBRSxFQUFFO1FBQzlCLEVBQUUsTUFBTSxXQUFXO1FBQ25CLEVBQUUsTUFBTTtRQUVSLElBQUk7UUFDSixFQUFFO1FBRWUsUUFBakIsSUFBSSxPQUFPLEdBQUcsR0FBSzs7OztVQUlsQixJQUFJLEtBQUssT0FBTyxlQUFjLE9BQU8scUJBQVc7O1lBQzdDLEVBQUUsTUFBTSxjQUFjLEVBQUU7WUFDeEIsU0FBUyxJQUFJLEVBQUUsRUFBRSxFQUFFLElBQUk7bUJBQ3ZCLEVBQUUsTUFBTSxPQUFPLEVBQUUsR0FBRyxHQUFHLEVBQUUsRUFBRTs7UUFFZCxRQUFqQixJQUFJLE9BQU8sRUFBRSxJQUFPLElBQUksSUFBSTtRQUNYLFFBQWpCLElBQUksT0FBTyxHQUFHLElBQU0sSUFBSSxFQUFFO1FBQ1QsUUFBakIsSUFBSSxPQUFPLEdBQUcsSUFBTSxJQUFJLEVBQUU7Ozs7VUFJekIsSUFBSSxLQUFLLE9BQU8sTUFBTSxNQUFNLDBCQUFpQjs7bUJBQzFDLFNBQVMsSUFBSSxFQUFFLEVBQUUsRUFBRTs7UUFFQyxRQUF4QixFQUFFLGdCQUFnQixFQUFFLElBQU07UUFDRixRQUF4QixFQUFFLGdCQUFnQixFQUFFLElBQU07UUFDRixRQUF4QixFQUFFLGdCQUFnQixFQUFFLElBQU07UUFDRixRQUF4QixFQUFFLGdCQUFnQixFQUFFLElBQU07UUFDRixRQUF4QixFQUFFLGdCQUFnQixFQUFFLElBQU07UUFFQyxRQUEzQixFQUFFLG1CQUFtQixFQUFFLEtBQU8sRUFBRTtRQUNMLFFBQTNCLEVBQUUsbUJBQW1CLEVBQUUsS0FBTyxFQUFFO1FBRWhDLEVBQUUsTUFBTSxhQUFhLEVBQUU7UUFDdkIsSUFBSTtRQUNKLEVBQUU7UUFFZSxRQUFqQixJQUFJLEVBQUUsR0FBRyxHQUFHLEtBQU87UUFFbkIsRUFBRSxNQUFNLGFBQWEsRUFBRTtRQUN2QixJQUFJO1FBQ0osRUFBRTtRQUVlLFFBQWpCLElBQUksRUFBRSxHQUFHLEdBQUcsS0FBTzs7OztVQUlsQixJQUFJLEtBQUssT0FBTyxNQUFNLE1BQU0sMEJBQWlCOztZQUMxQyxTQUFTLElBQUksRUFBRSxFQUFFLEVBQUU7WUFDbkIsRUFBRSxNQUFNLGNBQWMsRUFBRTttQkFDeEIsRUFBRSxNQUFNLE9BQU87O1FBRW1CLFFBQXRDLElBQUksU0FBUyxFQUFFLEdBQUcsU0FBUyxXQUFhO1FBQ0YsUUFBdEMsSUFBSSxTQUFTLEVBQUUsR0FBRyxTQUFTLFdBQWE7Ozs7VUFJdkMsSUFBSSxLQUFLLE9BQU8sU0FBUyxLQUFLLFVBQVMsS0FBSyxFQUFFLFdBQVcsa0JBQVE7O21CQUM5RCxFQUFFLE1BQU0sYUFBYSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsS0FBSSxLQUFLOztRQUUvQixRQUFqQixJQUFJLEVBQUUsR0FBRyxHQUFHLEtBQU87UUFDRixRQUFqQixJQUFJLEVBQUUsR0FBRyxHQUFHLEtBQU87UUFDRixRQUFqQixJQUFJLEVBQUUsR0FBRyxHQUFHLEtBQU87UUFFTSxvQkFBbEIsSUFBSSxFQUFFLEdBQUcsR0FBRyxPQUFRO1FBQ0Ysb0JBQWxCLElBQUksRUFBRSxHQUFHLEdBQUcsT0FBUTs7OztVQUkxQixJQUFJLEtBQUssT0FBTyxNQUFNLE1BQU0sMEJBQWlCOzttQkFDMUMsU0FBUyxJQUFJLEVBQUUsRUFBRSxFQUFFLElBQUksRUFBRTs7UUFFYixRQUFoQixJQUFJLE9BQU8sRUFBRSxHQUFLLEVBQUUsTUFBTSxVQUFVO1FBQ3BCLFFBQWhCLElBQUksT0FBTyxFQUFFLEdBQUssRUFBRSxNQUFNLFVBQVU7Ozs7VUFJbkMsSUFBSSxLQUFLLE9BQU8sV0FBVyxNQUFNLDBCQUFpQjs7WUFDL0MsU0FBUyxJQUFJLEVBQUUsRUFBRSxFQUFFO21CQUNuQixFQUFFLE1BQU0sYUFBYSxFQUFFOztRQUUzQixTQUFTLFVBQVU7UUFFbkIsRUFBRSxNQUFNLGdCQUFnQixFQUFFLEVBQUUsRUFBRTtRQUU5QixJQUFJO1FBQ0osRUFBRTtRQUVhLFFBQWYsVUFBVSxLQUFPOzs7O1VBSWhCLElBQUksS0FBSyxPQUFPLFdBQVcsTUFBTSwwQkFBaUI7O21CQUMvQyxTQUFTLElBQUksRUFBRSxFQUFFLEVBQUU7O1FBRUQsUUFBdEIsRUFBRSxNQUFNLFNBQVMsRUFBRSxHQUFLO1FBQ0YsUUFBdEIsRUFBRSxNQUFNLFNBQVMsRUFBRSxHQUFLO1FBQ0YsUUFBdEIsRUFBRSxNQUFNLFNBQVMsRUFBRSxHQUFLO1FBQ0YsUUFBdEIsRUFBRSxNQUFNLFNBQVMsRUFBRSxHQUFLO1FBQ0YsUUFBdEIsRUFBRSxNQUFNLFNBQVMsRUFBRSxHQUFLO1FBQ0YsUUFBdEIsRUFBRSxNQUFNLFNBQVMsRUFBRSxHQUFLO1FBQ0QsUUFBdkIsRUFBRSxNQUFNLFNBQVMsR0FBRyxHQUFLO1FBQ0gsUUFBdEIsRUFBRSxNQUFNLFNBQVMsRUFBRSxHQUFLOzs7O1VBSXZCLElBQUksS0FBSyxPQUFPLGVBQWMsT0FBTyx3QkFBYzs7bUJBQ2hELFNBQVMsSUFBSSxFQUFFLEVBQUUsRUFBRSxJQUFJOztRQUUzQixFQUFFLE1BQU0sYUFBYSxFQUFFO1FBQ2UsUUFBdEMsRUFBRSxTQUFTLDJCQUE2QjtRQUV4QyxFQUFFLE1BQU0sYUFBYSxFQUFFO1FBQ2UsUUFBdEMsRUFBRSxTQUFTLDJCQUE2QjtRQUV4QyxFQUFFLE1BQU0sYUFBYSxFQUFFO1FBQ2UsUUFBdEMsRUFBRSxTQUFTLDJCQUE2QjtRQUV4QyxFQUFFLE1BQU0sYUFBYSxFQUFFO1FBQ2UsUUFBdEMsRUFBRSxTQUFTLDJCQUE2Qjs7OztVQUl2QyxJQUFJLEtBQUssT0FBTyxXQUFXLE1BQU0sMEJBQWlCOztZQUMvQyxTQUFTLElBQUksRUFBRSxFQUFFLEVBQUU7bUJBQ25CLEVBQUUsTUFBTSxhQUFhLEVBQUU7O1FBRTNCLFNBQVMsVUFBVTtRQUVuQixFQUFFLE1BQU0sT0FBTyxFQUFFLEdBQUcsR0FBRyxFQUFFLEVBQUU7UUFFM0IsSUFBSTtRQUNKLEVBQUU7UUFFYSxRQUFmLFVBQVUsS0FBTzs7OztVQUloQixJQUFJLEtBQUssT0FBTyxXQUFXLE1BQU0sMEJBQWlCOztZQUMvQyxTQUFTLElBQUksRUFBRSxFQUFFLEVBQUU7bUJBQ25CLEVBQUUsTUFBTSxhQUFhLEVBQUU7O1FBRTNCLFNBQVMsVUFBVTtRQUVuQixFQUFFLE1BQU0sZ0JBQWdCLEVBQUUsRUFBRSxFQUFFO1FBRTlCLElBQUk7UUFDSixFQUFFO1FBRWEsUUFBZixVQUFVLEtBQU87Ozs7VUFJaEIsSUFBSSxLQUFLLE9BQU8sV0FBVyxNQUFNLDBCQUFpQjs7WUFDL0MsU0FBUyxJQUFJLEVBQUUsRUFBRSxFQUFFO21CQUNuQixFQUFFLE1BQU0sYUFBYSxFQUFFOztRQUUzQixTQUFTLFVBQVU7UUFFbkIsRUFBRSxNQUFNLE1BQU0sY0FBYyxFQUFFLEVBQUUsRUFBRTtRQUVsQyxJQUFJO1FBQ0osRUFBRTtRQUVhLFFBQWYsVUFBVSxLQUFPOzs7O1VBSWhCLElBQUksS0FBSyxPQUFPLE9BQU8scUJBQVk7O1lBQ2hDLEVBQUUsTUFBTSxhQUFhLEVBQUU7WUFDdkIsRUFBRSxNQUFNLFdBQVc7WUFDbkIsRUFBRSxNQUFNLGdCQUFnQixFQUFFLEVBQUUsRUFBRTttQkFDOUIsRUFBRSxNQUFNLGFBQWEsRUFBRTs7UUFFWCxRQUFoQixJQUFJLE9BQU8sRUFBRSxHQUFLLEVBQUUsTUFBTSxVQUFVO1FBQ3BCLFFBQWhCLElBQUksT0FBTyxFQUFFLEdBQUssRUFBRSxNQUFNLFVBQVU7UUFDcEIsUUFBaEIsSUFBSSxPQUFPLEVBQUUsR0FBSyxFQUFFLE1BQU0sVUFBVTtRQUNwQixRQUFoQixJQUFJLE9BQU8sRUFBRSxHQUFLLEVBQUUsTUFBTTs7OztVQUl6QixJQUFJLEtBQUssT0FBTyxJQUFJLElBQUksSUFBSSwwQkFBaUI7O1lBQzFDLFNBQVMsSUFBSSxFQUFFLEVBQUUsRUFBRSxJQUFJLEVBQUU7bUJBQ3pCLEVBQUUsTUFBTSxhQUFhLEVBQUU7O1FBRVgsUUFBaEIsSUFBSSxPQUFPLEVBQUUsR0FBSyxFQUFFLE1BQU0sVUFBVTtRQUNwQixRQUFoQixJQUFJLE9BQU8sRUFBRSxHQUFLLEVBQUUsTUFBTSxVQUFVO1FBQ3BCLFFBQWhCLElBQUksT0FBTyxFQUFFLEdBQUssRUFBRSxNQUFNLFVBQVU7Ozs7VUFJbkMsSUFBSSxLQUFLLE9BQU8sT0FBTyxVQUFTLE9BQU8scUJBQVc7O1lBQy9DLEVBQUUsTUFBTSxhQUFhLEVBQUU7WUFDdkIsRUFBRSxNQUFNLFdBQVc7WUFDbkIsRUFBRSxNQUFNLE9BQU8sRUFBRSxHQUFHLEdBQUcsRUFBRSxFQUFFO21CQUMzQixFQUFFLE1BQU0sYUFBYSxFQUFFOztRQUVYLFFBQWhCLElBQUksT0FBTyxFQUFFLElBQU0sRUFBRSxJQUFJO1FBQ1QsUUFBaEIsSUFBSSxPQUFPLEVBQUUsSUFBTSxFQUFFLElBQUk7UUFDVCxRQUFoQixJQUFJLE9BQU8sRUFBRSxJQUFNLEVBQUUsSUFBSTtRQUNULFFBQWhCLElBQUksT0FBTyxFQUFFLEdBQUssRUFBRSxNQUFNOzs7O1VBSXpCLElBQUksS0FBSyxPQUFPLE9BQU8sVUFBUyxPQUFPLHFCQUFXOztZQUMvQyxFQUFFLE1BQU0sYUFBYSxFQUFFO1lBQ3ZCLEVBQUUsTUFBTSxXQUFXO1lBQ25CLEVBQUUsTUFBTSxPQUFPLEVBQUUsR0FBRyxHQUFHLEVBQUUsRUFBRTttQkFDM0IsRUFBRSxNQUFNLGFBQWEsRUFBRTs7UUFFWCxRQUFoQixJQUFJLE9BQU8sRUFBRSxJQUFNLElBQUksRUFBRTtRQUNULFFBQWhCLElBQUksT0FBTyxFQUFFLElBQU0sSUFBSSxFQUFFO1FBQ1QsUUFBaEIsSUFBSSxPQUFPLEVBQUUsSUFBTSxJQUFJLEVBQUU7UUFDVCxRQUFoQixJQUFJLE9BQU8sRUFBRSxJQUFNLElBQUksRUFBRTs7OztVQUl4QixJQUFJLEtBQUssT0FBTyxJQUFJLElBQUksSUFBSSxlQUFjLE9BQU8scUJBQVc7O1lBQ3pELFNBQVMsSUFBSSxFQUFFLEVBQUUsRUFBRTtZQUNuQixFQUFFLE1BQU0sYUFBYSxFQUFFO21CQUN2QixFQUFFLE1BQU0sT0FBTyxFQUFFLEdBQUcsR0FBRyxFQUFFLEVBQUU7O1FBRWYsUUFBaEIsSUFBSSxPQUFPLEVBQUUsSUFBTSxFQUFFLElBQUk7UUFDVCxRQUFoQixJQUFJLE9BQU8sRUFBRSxJQUFNLEVBQUUsSUFBSTtRQUNULFFBQWhCLElBQUksT0FBTyxFQUFFLElBQU0sRUFBRSxJQUFJO1FBQ1QsUUFBaEIsSUFBSSxPQUFPLEVBQUUsSUFBTSxFQUFFLElBQUk7UUFDVCxRQUFoQixJQUFJLE9BQU8sRUFBRSxJQUFNLEVBQUUsSUFBSTs7OztVQUl4QixJQUFJLEtBQUssT0FBTyxPQUFPLHFCQUFZOztZQUNoQyxFQUFFLE1BQU0sYUFBYSxFQUFFO1lBQ3ZCLEVBQUUsTUFBTSxXQUFXO1lBQ25CLEVBQUUsTUFBTSxhQUFhLEVBQUU7bUJBQ3ZCLEVBQUUsTUFBTSxNQUFNLGNBQWMsRUFBRSxFQUFFLEVBQUU7O1FBRXRCLFFBQWhCLElBQUksT0FBTyxFQUFFLEdBQUssRUFBRSxNQUFNO1FBQ1YsUUFBaEIsSUFBSSxPQUFPLEVBQUUsR0FBSyxFQUFFLE1BQU07UUFDVixRQUFoQixJQUFJLE9BQU8sRUFBRSxHQUFLLEVBQUUsTUFBTTs7OztVQUl6QixJQUFJLEtBQUssT0FBTyxJQUFJLElBQUksSUFBSSwwQkFBaUI7O1lBQzFDLFNBQVMsSUFBSSxFQUFFLEVBQUUsRUFBRTtZQUNuQixFQUFFLE1BQU0sYUFBYSxFQUFFO21CQUN2QixFQUFFLE1BQU0sTUFBTSxjQUFjLEVBQUUsRUFBRSxFQUFFOztRQUV0QixRQUFoQixJQUFJLE9BQU8sRUFBRSxHQUFLLEVBQUUsTUFBTTtRQUNWLFFBQWhCLElBQUksT0FBTyxFQUFFLEdBQUssRUFBRSxNQUFNO1FBQ1YsUUFBaEIsSUFBSSxPQUFPLEVBQUUsR0FBSyxFQUFFLE1BQU07UUFDVixRQUFoQixJQUFJLE9BQU8sRUFBRSxHQUFLLEVBQUUsTUFBTTs7Ozs7Ozs7VUFNekIsRUFBRSxLQUFLLEtBQUksS0FBSyxHQUFHLEtBQUs7UUFDekIsTUFBTSxPQUFPO1FBRWIsUUFBUSxPQUFPO1FBRWYsT0FBTyxRQUFRLFdBQVksT0FBUTtRQUNuQyxLQUFLLEtBQUssZ0JBQWdCLE9BQU87UUFDckIsUUFBWixFQUFFLFVBQVk7UUFFZCxPQUFPLFFBQVEsV0FBWSxPQUFRO1FBQ25DLEtBQUssS0FBSyxnQkFBZ0IsT0FBTztRQUN0QixRQUFYLEVBQUUsU0FBVztRQUViLEtBQUssS0FBSyxhQUFhO1FBQ1osUUFBWCxFQUFFLFNBQVc7UUFFYixLQUFLLEtBQUssYUFBYTtRQUNaLFFBQVgsRUFBRSxTQUFXO1FBRWIsS0FBSyxLQUFLO1FBQ0MsUUFBWCxFQUFFLFNBQVc7UUFFYixPQUFPLFFBQVEsV0FBWSxPQUFRO1FBQ25DLEtBQUssS0FBSyxnQkFBZ0IsT0FBTztRQUNyQixRQUFaLEVBQUUsVUFBWTtRQUVkLEtBQUssS0FBSyxhQUFhO1FBQ1osUUFBWCxFQUFFLFNBQVc7UUFFYixLQUFLLEtBQUssYUFBYTtRQUNYLFFBQVosRUFBRSxVQUFZO1FBRWQsT0FBTyxPQUFPOzs7Ozs7OztRQU1kLFFBQVEsT0FBTyxHQUFHO1FBQ2MsUUFBaEMsUUFBUSxZQUFhLEVBQUcsRUFBRSxHQUFHLE1BQU8sRUFBRSxFQUFFLEVBQUcsRUFBRSxHQUFHO1FBQ2hCLFFBQWhDLFFBQVEsWUFBYSxFQUFHLEVBQUcsRUFBRyxLQUFNLEVBQUUsRUFBRSxFQUFHLEVBQUcsRUFBRztRQUNqQixRQUFoQyxRQUFRLFlBQVksR0FBRyxHQUFJLEVBQUUsTUFBTyxFQUFFLEVBQUUsRUFBRSxHQUFJLEVBQUcsSUFBSSxFQUFFLEVBQUUsRUFBRSxFQUFHLEVBQUc7UUFDakMsUUFBaEMsUUFBUSxZQUFZLEdBQUcsR0FBRyxHQUFHLE1BQU8sRUFBRSxFQUFFLEVBQUUsR0FBRyxHQUFJLElBQUksRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHO1FBRWhELFFBQWhDLFFBQVEsWUFBWSxFQUFJLEVBQUUsR0FBRyxNQUFPLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxLQUFNLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRztRQUMvQixRQUFoQyxRQUFRLFlBQVksR0FBSSxFQUFFLEdBQUcsTUFBTyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsS0FBTSxFQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUc7UUFDL0IsUUFBaEMsUUFBUSxZQUFZLEVBQUksRUFBRSxHQUFHLE1BQU8sRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEtBQU0sRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHO1FBQy9DLFFBQWhDLFFBQVEsWUFBWSxHQUFHLEdBQUcsR0FBRyxNQUFPLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxLQUFNLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRztRQUMvQixRQUFoQyxRQUFRLFlBQVksRUFBSSxFQUFFLEdBQUcsTUFBTyxFQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUcsS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUcsS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUcsSUFBSSxFQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUcsSUFBSSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUifQ==
//# sourceURL=../../../kode/ked/test/scale.kode
