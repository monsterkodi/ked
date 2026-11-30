var toExport = {}
var _k_ = {empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var before, bg, blockArea, bx, by, cells, count, csz, cx, d, data, drawn, e, estate, fileeditor, frame, gx, h, hed, i, id, id0, id2, ink, j, ked, lines, m, mapCursors, mapImages, mapScr, old, out, pixels, placedAt, placements, plain, quickMap, rect, removals, remove, runEd, runName, runScale, s, saved, sc, scale, scr, second, send, small, t, tstt, tsttLines, uploads, vx, w, x, xx, y, yy

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post

import state from "../edit/state.js"
import editor from "../edit/editor.js"

import theme from "../theme/theme.js"

import harness from "../util/harness.js"
import config from "../util/config.js"

import mapscr from "../view/editor/mapscr.js"
import mapview from "../view/editor/mapview.js"

import screen from "../view/screen/screen.js"
import ttio from "../view/screen/ttio.js"
import vterm from "../view/screen/vterm.js"

import scroll from "../view/base/scroll.js"

import squares from "../util/img/squares.js"

ked = await harness.ked()
fileeditor = ked.editor
estate = ked.editor.state
gx = ked.editor.cells.x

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
    var d, e, h

    h = new harness
    e = new editor(h.screen,'test_scale',feats)
    e.layout(0,0,cols,rows)
    e.state.syntax.setExt(ext)
    e.state.applyScales({enable:true,md:{h1:3,h2:2}})
    d = function (o)
    {
        var _47_19_

        h.screen.init()
        if ((o != null ? o.view : undefined))
        {
            e.state.setView(o.view)
        }
        if ((o != null ? o.lines : undefined))
        {
            e.state.loadLines(o.lines)
        }
        if ((o != null ? o.cursors : undefined))
        {
            e.state.setCursors(...o.cursors)
        }
        if ((o != null ? o.mc : undefined))
        {
            e.state.setMainCursor(o.mc)
        }
        if ((o != null ? o.hl : undefined))
        {
            e.state.setHighlights(o.hl)
        }
        ;(o != null ? typeof (_47_19_=o.func) === "function" ? _47_19_() : undefined : undefined)
        return e.draw()
    }
    return [h,e,d]
}

vx = function (e, x)
{
    e.state.setMainCursor(x,0)
    return e.state.s.view[0]
}
runName = 'test_run'

runEd = function (lines, opt = {}, setup = null)
{
    var e, scr, t, _59_13_, _60_13_, _61_14_, _62_19_

    opt = (opt != null ? opt : {})
    opt.cols = ((_59_13_=opt.cols) != null ? _59_13_ : 40)
    opt.rows = ((_60_13_=opt.rows) != null ? _60_13_ : 10)
    opt.feats = ((_61_14_=opt.feats) != null ? _61_14_ : [])
    opt.textSizing = ((_62_19_=opt.textSizing) != null ? _62_19_ : true)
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
        estate.syntax.setExt('md')
        estate.applyScales({md:{h1:3,h2:2}})
        estate.loadLines(['# One','## Two','### Three','#### Four','text'])
        compare(estate.lineHeight(0),3)
        compare(estate.lineHeight(1),2)
        compare(estate.lineHeight(2),1)
        compare(estate.lineHeight(3),1)
        compare(estate.lineHeight(4),1)
    })
    await section("headings in other files keep their size", async function ()
    {
        estate.syntax.setExt('kode')
        estate.loadLines(['# One','## Two'])
        compare(estate.lineHeight(0),1)
        compare(estate.lineHeight(1),1)
    })
    await section("the configured scales change or disable the scaling", async function ()
    {
        estate.syntax.setExt('md')
        estate.loadLines(['# one','## two','### three','#### four','##### five'])
        estate.applyScales({enable:true,md:{h1:6,h2:5,h3:4,h4:3,h5:2}})
        compare(estate.lineHeight(0),6)
        compare(estate.lineHeight(1),5)
        compare(estate.lineHeight(2),4)
        compare(estate.lineHeight(3),3)
        compare(estate.lineHeight(4),2)
        estate.applyScales({enable:false})
        compare(estate.lineHeight(0),1)
        compare(estate.lineHeight(1),1)
        estate.applyScales({})
        compare(estate.lineHeight(0),1)
        compare(estate.lineHeight(1),1)
        estate.applyScales({enable:true,md:{h1:9}})
        compare(estate.lineHeight(0),7)
    })
    await section("the row map counts the scaled row of every line", async function ()
    {
        estate.applyScales({md:{h1:3,h2:2}})
        estate.loadLines(['# One','a','## Two','b'])
        compare(estate.rowOfLine(0),0)
        compare(estate.rowOfLine(1),3)
        compare(estate.rowOfLine(2),4)
        compare(estate.rowOfLine(3),6)
    })
    await section("the row map finds the line at a row", async function ()
    {
        compare(estate.lineAtRow(0),0)
        compare(estate.lineAtRow(2),0)
        compare(estate.lineAtRow(3),1)
        compare(estate.lineAtRow(4),2)
        compare(estate.lineAtRow(5),2)
        compare(estate.lineAtRow(6),3)
        compare(estate.lineAtRow(7),3)
    })
    await section("lines above the view have negative rows", async function ()
    {
        estate.loadLines(['a','b','c','d','e','f'])
        estate.setView([0,4])
        compare(estate.rowOfLine(4),0)
        compare(estate.rowOfLine(3),-1)
        compare(estate.rowOfLine(1),-3)
    })
    await section("highlights and cursors above the view", async function ()
    {
        fileeditor.layout(0,0,49,10)
        estate.loadLines((function () { var r_a_ = []; for (i = 0; i < 20; i++)  { r_a_.push((`line ${i}`))  } return r_a_ }).bind(this)())
        estate.setView([0,8])
        estate.setHighlights([[0,4,4,4],[0,10,4,10]])
        ked.screen.init()
        fileeditor.draw()
        compare(ked.screen.get_bg(gx,2),theme.highlight.bg)
        compare(ked.screen.get_bg(gx,4),theme.editor.bg)
        estate.setCursors([[0,10],[0,4]])
        estate.setView([0,8])
        compare(fileeditor.isCursorVisible([0,4]),false)
        compare(fileeditor.isCursorVisible([0,10]),true)
        ked.screen.init()
        fileeditor.draw()
        compare((!_k_.empty(ked.screen.c[4][gx].mark)),false)
        compare(ked.screen.c[2][gx].mark,'multi')
    })
    await section("a cell position maps to a logical position", async function ()
    {
        estate.loadLines(['# One','a','## Two'])
        estate.setView([0,0])
        compare(estate.posForCell(0,0),[0,0])
        compare(estate.posForCell(2,0),[0,0])
        compare(estate.posForCell(3,0),[1,0])
        compare(estate.posForCell(5,0),[1,0])
        compare(estate.posForCell(6,0),[2,0])
        compare(estate.posForCell(0,3),[0,1])
        compare(estate.posForCell(3,3),[3,1])
        compare(estate.posForCell(0,4),[0,2])
        compare(estate.posForCell(1,4),[0,2])
        compare(estate.posForCell(3,4),[1,2])
        compare(estate.posForCell(6,4),[3,2])
    })
    await section("a heading is drawn in a block of cells", async function ()
    {
        fileeditor.layout(0,0,49,10)
        estate.loadLines(['# One','a','## Two','b'])
        ked.screen.init()
        fileeditor.draw()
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
        fileeditor.mapscr.hide()
        fileeditor.layout(0,0,20,6)
        estate.loadLines(['# abc'])
        ked.screen.init()
        fileeditor.draw()
        compare(fileeditor.cells.cols,15)
        compare(ked.screen.get_char(gx + 12,0),ked.screen.scaled_char('c',3,1))
        fileeditor.layout(0,0,19,6)
        ked.screen.init()
        fileeditor.draw()
        compare(fileeditor.cells.cols,14)
        compare(ked.screen.get_char(gx + 12,0),' ')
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
        fileeditor.layout(0,0,49,10)
        estate.loadLines(['# One','## Two','text'])
        estate.setMainCursor(0,1)
        ked.screen.init()
        fileeditor.draw()
        compare(ked.screen.c[3][gx].mark,'main')
    })
    await section("horizontal scrolling", async function ()
    {
        fileeditor.mapscr.hide()
        fileeditor.layout(0,0,25,8)
        estate.loadLines(['# abc','abc'])
        estate.setView([0,0])
        ked.screen.init()
        fileeditor.draw()
        compare(fileeditor.cells.cols,20)
        compare(ked.screen.get_char(gx + 6,0),ked.screen.scaled_char('a',3,1))
        compare(ked.screen.get_char(gx + 1,3),'b')
        estate.setView([1,0])
        ked.screen.init()
        fileeditor.draw()
        compare(ked.screen.get_char(gx + 5,0),ked.screen.scaled_char('a',3,1))
        compare(ked.screen.get_char(gx,3),'b')
        compare(estate.posForCell(0,0),[0,0])
        compare(estate.posForCell(5,0),[2,0])
        estate.setCursors([[2,0]],{main:0,adjust:false})
        ked.screen.init()
        fileeditor.draw()
        compare(ked.screen.c[0][gx + 5].mark,'main')
        compare(fileeditor.isCursorVisible([2,0]),true)
        estate.setView([0,0])
        estate.setMainCursor(10,0)
        estate.adjustViewForMainCursor()
        compare(estate.s.view[0],10)
    })
    await section("the block rectangle of the previous frame is erased", async function ()
    {
        fileeditor.mapscr.hide()
        fileeditor.layout(0,0,25,8)
        estate.loadLines(['# big','a','b','c','d','e','f','g','h'])
        estate.setView([0,0])
        ked.screen.init()
        fileeditor.draw()
        frame = ked.screen.renderString()
        compare(frame.startsWith('\x1b[H'),true)
        estate.scrollView('down')
        ked.screen.init()
        fileeditor.draw()
        second = ked.screen.renderString()
        compare(second.startsWith(`\x1b[1;${gx + 1}H\x1b[15X\x1b[2;${gx + 1}H\x1b[15X\x1b[3;${gx + 1}H\x1b[15X\x1b[H`),true)
    })
    await section("completion is placed and highlighted on normal lines", async function ()
    {
        estate.syntax.setExt('kode')
        fileeditor.layout(0,0,45,12)
        estate.loadLines(['funky1 = 1','funky2 = 2','fun'])
        compare(fileeditor.complete.posForCursor([3,2]),[3,2])
        estate.setMainCursor(3,2)
        fileeditor.complete.complete()
        ked.screen.init()
        fileeditor.draw()
        compare(ked.screen.row(2).slice(gx,gx + 6),'funky1')
        compare(ked.screen.row(4).includes('funky1'),true)
        compare(ked.screen.row(5).includes('funky2'),true)
        compare(ked.screen.get_bg(gx + 4,2),theme.selection.span)
        compare(ked.screen.get_bg(gx + 5,2),theme.selection.span)
    })
    await section("completion", async function ()
    {
        global.ked_ttio = ked.screen.t
        fileeditor.complete.hide()
        estate.loadLines(['funky1 = 1','funky2 = 2','fun'])
        compare(fileeditor.complete.chunksForLines(estate.s.lines),['funky1','=','1','funky2','=','2','fun'])
        estate.setMainCursor(10,0)
        estate.insert(' funky3')
        compare(kseg.str(estate.s.lines[0]),'funky1 = 1 funky3')
        compare(fileeditor.complete.chunksForLines(estate.s.lines),['funky1','=','1','funky3','funky2','=','2','fun'])
        estate.loadLines(['funky1 = 1','funky2 = 2','fun'])
        estate.setMainCursor(3,2)
        fileeditor.complete.complete()
        compare(fileeditor.complete.words,['funky1','funky2'])
        estate.setMainCursor(10,0)
        estate.insert(' funky3')
        estate.setMainCursor(3,2)
        fileeditor.complete.complete()
        compare(fileeditor.complete.words,['funky1','funky2','funky3'])
        fileeditor.complete.hide()
        estate.loadLines(['funky1 = 1','funky2 = 2','f'])
        estate.setMainCursor(1,2)
        fileeditor.complete.complete()
        ked.screen.init()
        fileeditor.draw()
        ked.screen.t.removeImgs()
        compare(placedAt(gx,3),true)
        compare(placedAt(gx,6),true)
        fileeditor.complete.hide()
        fileeditor.layout(0,0,25,12)
        estate.loadLines(['funky1 = 1','funky2 = 2','...........funky'])
        estate.setMainCursor(16,2)
        fileeditor.complete.complete()
        ked.screen.init()
        fileeditor.draw()
        ked.screen.t.removeImgs()
        compare(placedAt(gx + 9,3),true)
        compare(placedAt(gx + 8,3),false)
        compare(placedAt(gx + 19,3),true)
        fileeditor.complete.hide()
        estate.syntax.setExt('md')
        fileeditor.layout(0,0,45,14)
        estate.loadLines(['# fu','','funky1 = 1','funky2 = 2'])
        estate.setMainCursor(4,0)
        fileeditor.complete.complete()
        ked.screen.init()
        fileeditor.draw()
        ked.screen.t.removeImgs()
        compare(estate.lineHeight(0),3)
        compare(placements().filter(function (img)
        {
            return _k_.in(img.y,[1,2])
        }).length,0)
        compare(placedAt(gx + 8,3),true)
        compare(placedAt(gx + 8,6),true)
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
        fileeditor.complete.hide()
        estate.syntax.setExt('md')
        fileeditor.layout(0,0,45,12)
        estate.loadLines(['fu','# funky1','# funky2'])
        estate.setMainCursor(2,0)
        fileeditor.complete.complete()
        ked.screen.init()
        fileeditor.draw()
        compare(ked.screen.renderString().startsWith(`\x1b[2;${gx + 1}H\x1b[11X`),true)
        compare(ked.screen.get_char(gx + 11,1),' ')
    })
    await section("a cleared rectangle never leaves half a block", async function ()
    {
        fileeditor.layout(0,0,45,12)
        estate.loadLines(['fu  fu  fu  fu  fu','# funky1','# funky2'])
        var list = [2,6,10,14,18]
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            cx = list[_b_]
            fileeditor.complete.hide()
            estate.setMainCursor(cx,0)
            fileeditor.complete.complete()
            ked.screen.init()
            fileeditor.draw()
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
    })
    await section("erased blocks", async function ()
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
        scr.init()
        scr.add_scaled(3,0,'B',null,null,3)
        scr.add_scaled(12,0,'C',null,null,3)
        scr.erase_blocks(5,2,5,2,false)
        compare(scr.isBlock(3,0),false)
        compare(scr.frameBlocks.length,2)
        scr.erase_blocks(5,2,5,2)
        compare(scr.frameBlocks.length,1)
        compare(scr.isBlock(12,0),true)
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
        ;[h,e,d] = hed(20,8)
        d({mc:[20,0],lines:['# a long heading line']})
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
    await section("cursor offset", async function ()
    {
        saved = config.data
        config.data = {cursor:{leftOffset:0}}
        ;[h,e] = hed(10,4)
        e.state.loadLines(['abcdefghijkl'])
        compare(vx(e,12),2)
        compare(vx(e,8),2)
        compare(vx(e,2),2)
        compare(vx(e,1),0)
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
    await section("a short file with a tall line scrolls to its end", async function ()
    {
        ;[h,e] = hed(20,6)
        e.state.loadLines(['# h1','a','b','c','d'])
        compare(e.state.maxViewLine(),1)
        e.state.scrollView('down',3)
        compare(e.state.s.view[1],1)
        e.state.loadLines(['# h1','a','b','c','d','e','f'])
        compare(e.state.maxViewLine(),1)
        e.state.setMainCursor(0,6)
        compare(e.state.s.view[1],1)
    })
    await section("the gutter numbers a scaled line on its first row", async function ()
    {
        ;[h,e,d] = hed(30,10,'md',['gutter'])
        d({lines:['# One','a','b']})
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
    await section("scrollbar", async function ()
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
        ;[h,e,d] = hed(20,8)
        d({lines:['# abc','a','b','c','d','e','f','g','h','i','j']})
        compare(h.screen.get_char(0,0),'#')
        compare(h.screen.get_char(0,3),'a')
        d({func:function ()
        {
            return e.state.setScrollTop(1)
        }})
        compare(h.screen.get_char(0,0),' ')
        compare(h.screen.get_char(0,1),' ')
        compare(h.screen.get_char(0,2),'a')
        compare(h.screen.get_char(0,3),'b')
        d({func:function ()
        {
            return e.state.setScrollTop(2)
        }})
        compare(h.screen.get_char(0,0),' ')
        compare(h.screen.get_char(0,1),'a')
        compare(h.screen.get_char(0,2),'b')
        d({func:function ()
        {
            return e.state.setScrollTop(3)
        }})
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
toExport["mapscr"] = async function ()
{
    await section("the map follows the mapScroll setting", async function ()
    {
        ;[h,e] = hed(40,10)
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
    await section("the map shows scaled lines with their real height", async function ()
    {
        ;[h,e] = hed(40,10)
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
        ;[h,e] = hed(40,10)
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
        ;[h,e] = hed(40,10)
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
        ;[h,e] = hed(40,20)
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
        ;[h,e] = hed(40,10)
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
        ;[h,e] = hed(40,10)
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
        ;[h,e] = hed(40,10)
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
        ;[h,e] = hed(40,10)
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
        ;[h,e] = hed(40,10)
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
        ;[h,e] = hed(40,10)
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
        ;[h,e] = hed(40,10)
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
    await section("a sue line scale rebuilds the map with font images", async function ()
    {
        ;[h,e] = hed(40,10)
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
}
toExport["mapscr"]._section_ = true
toExport["mapscr"]._slow_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NhbGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc2NhbGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVc7SUFBSzs7T0FDTCxZQUFkO09BQW9CLGFBQXBCOztPQUNjLFlBQWQ7O09BQ2MsY0FBZDtPQUFzQixhQUF0Qjs7T0FDYyxhQUFUO09BQWdCLGNBQWhCOztPQUNTLGFBQVI7T0FBZSxXQUFmO09BQW9CLFlBQXBCOztPQUNRLGFBQVQ7O09BQ1MsY0FBQTs7QUFFckIsWUFBUSxRQUFRO0FBRWhCLGFBQWEsSUFBSTtBQUNqQixTQUFhLElBQUksT0FBTztBQUN4QixLQUFhLElBQUksT0FBTyxNQUFNOztBQUU5Qjs7ZUFBb0IsTUFBTSxJQUFJLE9BQU8sRUFBRSxPQUFPLElBQUksT0FBTyxFQUFFLFFBQVEsS0FBSyxJQUFJLE9BQU8sRUFBRSxXQUFXOzs7QUFFaEcscUJBQVcsR0FBRTs7V0FBSyxhQUFhLGVBQU07O2VBQVEsSUFBSSxNQUFLLEtBQU0sSUFBSSxNQUFLOzs7QUFFckUsU0FBUSxLQUFLLEdBQUcsS0FBSztBQUNyQixTQUFRLEtBQUssR0FBRyxLQUFLOztBQUVyQixpQkFBTyxNQUFJLE1BQUssTUFBSSxPQUFNLE9BQUs7Ozs7SUFDM0IsUUFBUSxNQUFNLElBQUk7SUFDbEIsRUFBRSxPQUFPLE9BQU87SUFDaEIsRUFBRSxhQUFhLE9BQU8sS0FBSyxJQUFJLEdBQUcsRUFBRSxHQUFHO1dBQ3ZDOzs7QUFFSixzQkFBWSxPQUFNLE1BQUk7Ozs7SUFDbEIsSUFBSSxLQUFLO0lBQ1QsRUFBRSxVQUFVO1dBQ1o7OztBQUVKLGdCQUFNLE1BQUssTUFBSyxNQUFJLE1BQUs7Ozs7SUFDakIsUUFBUTtJQUNSLFFBQVEsT0FBTyxFQUFFLE9BQU8sYUFBYTtJQUNyQyxFQUFFLE9BQU8sRUFBRSxFQUFFLEtBQUs7SUFDbEIsRUFBRSxNQUFNLE9BQU8sT0FBTztJQUN0QixFQUFFLE1BQU0sYUFBYSxPQUFPLEtBQUssSUFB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
//# sourceURL=../../../kode/ked/test/scale.kode
