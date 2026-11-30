var toExport = {}
var _k_ = {empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var before, bg, blockArea, bx, by, cells, count, csz, cx, d, data, drawn, e, estate, fileeditor, frame, gx, h, hed, i, id, id0, id2, ink, j, ked, lines, m, mapCursors, mapImages, mapScr, old, out, pixels, plain, quickMap, rect, removals, remove, runEd, runName, runScale, s, saved, sc, scale, scr, second, send, small, t, tstt, tsttLines, uploads, vx, w, x, xx, y, yy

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

import scroll from "../view/base/scroll.js"

import squares from "../util/img/squares.js"

ked = await harness.ked()
fileeditor = ked.editor
estate = ked.editor.state
gx = ked.editor.cells.x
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
        var _43_19_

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
        ;(o != null ? typeof (_43_19_=o.func) === "function" ? _43_19_() : undefined : undefined)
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
    var e, scr, t, _55_13_, _56_13_, _57_14_, _58_19_

    opt = (opt != null ? opt : {})
    opt.cols = ((_55_13_=opt.cols) != null ? _55_13_ : 40)
    opt.rows = ((_56_13_=opt.rows) != null ? _56_13_ : 10)
    opt.feats = ((_57_14_=opt.feats) != null ? _57_14_ : [])
    opt.textSizing = ((_58_19_=opt.textSizing) != null ? _58_19_ : true)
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
        ;[h,e,d] = hed(20,8)
        h.t.textSizing = true
        d({lines:['# big','a','b','c','d','e','f','g','h']})
        frame = h.screen.renderString()
        compare(frame.startsWith('\x1b[H'),true)
        e.state.scrollView('down')
        d()
        second = h.screen.renderString()
        compare(second.startsWith("\x1b[1;1H\x1b[15X\x1b[2;1H\x1b[15X\x1b[3;1H\x1b[15X\x1b[H"),true)
    })
    await section("completion is placed and highlighted on normal lines", async function ()
    {
        ;[h,e,d] = hed(40,12,'kode',['complete'])
        e.state.loadLines(['funky1 = 1','funky2 = 2','fun'])
        compare(e.complete.posForCursor([3,2]),[3,2])
        e.state.setMainCursor(3,2)
        e.complete.complete()
        d()
        compare(h.row(2),'funky1')
        compare(h.row(4).includes('funky1'),true)
        compare(h.row(5).includes('funky2'),true)
        compare(h.screen.get_bg(4,2),theme.selection.span)
        compare(h.screen.get_bg(5,2),theme.selection.span)
    })
    await section("completion", async function ()
    {
        ;[h,e,d] = hed(40,12,'kode',['complete'])
        e.state.loadLines(['funky1 = 1','funky2 = 2','fun'])
        compare(e.complete.chunksForLines(e.state.s.lines),['funky1','=','1','funky2','=','2','fun'])
        e.state.setMainCursor(10,0)
        e.state.insert(' funky3')
        compare(kseg.str(e.state.s.lines[0]),'funky1 = 1 funky3')
        compare(e.complete.chunksForLines(e.state.s.lines),['funky1','=','1','funky3','funky2','=','2','fun'])
        d({mc:[3,2],lines:['funky1 = 1','funky2 = 2','fun']})
        e.complete.complete()
        compare(e.complete.words,['funky1','funky2'])
        e.state.setMainCursor(10,0)
        e.state.insert(' funky3')
        e.state.setMainCursor(3,2)
        e.complete.complete()
        compare(e.complete.words,['funky1','funky2','funky3'])
        d({mc:[1,2],lines:['funky1 = 1','funky2 = 2','f'],func:function ()
        {
            return e.complete.complete()
        }})
        compare(h.placedAt(0,3),true)
        compare(h.placedAt(0,6),true)
        ;[h,e,d] = hed(20,12,'kode',['complete'])
        d({mc:[16,2],lines:['funky1 = 1','funky2 = 2','...........funky'],func:function ()
        {
            return e.complete.complete()
        }})
        compare(h.placedAt(9,3),true)
        compare(h.placedAt(8,3),false)
        compare(h.placedAt(19,3),true)
        ;[h,e,d] = hed(40,14,'md',['complete'])
        d({mc:[4,0],lines:['# fu','','funky1 = 1','funky2 = 2'],func:function ()
        {
            return e.complete.complete()
        }})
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
        ;[h,e,d] = hed(40,12,'md',['complete'])
        h.t.textSizing = true
        d({mc:[2,0],lines:['fu','# funky1','# funky2'],func:function ()
        {
            return e.complete.complete()
        }})
        compare(h.screen.renderString().startsWith("\x1b[2;1H\x1b[11X"),true)
        compare(h.screen.get_char(11,1),' ')
    })
    await section("a cleared rectangle never leaves half a block", async function ()
    {
        ;[h,e,d] = hed(40,12,'md',['complete'])
        h.t.textSizing = true
        e.state.loadLines(['fu  fu  fu  fu  fu','# funky1','# funky2'])
        var list = [2,6,10,14,18]
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            cx = list[_b_]
            d({mc:[cx,0],func:function ()
            {
                return e.complete.complete()
            }})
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NhbGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc2NhbGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVc7SUFBSzs7T0FDTCxZQUFkO09BQW9CLGFBQXBCOztPQUNjLFlBQWQ7O09BQ2MsY0FBZDtPQUFzQixhQUF0Qjs7T0FDYyxhQUFUO09BQWdCLGNBQWhCOztPQUNTLGFBQVI7T0FBZSxXQUFmOztPQUNRLGFBQVQ7O09BQ1MsY0FBQTs7QUFFckIsWUFBUSxRQUFRO0FBRWhCLGFBQWEsSUFBSTtBQUNqQixTQUFhLElBQUksT0FBTztBQUN4QixLQUFZLElBQUksT0FBTyxNQUFNO0FBRTdCLFNBQVEsS0FBSyxHQUFHLEtBQUs7QUFDckIsU0FBUSxLQUFLLEdBQUcsS0FBSzs7QUFFckIsaUJBQU8sTUFBSSxNQUFLLE1BQUksT0FBTSxPQUFLOzs7O0lBQzNCLFFBQVEsTUFBTSxJQUFJO0lBQ2xCLEVBQUUsT0FBTyxPQUFPO0lBQ2hCLEVBQUUsYUFBYSxPQUFPLEtBQUssSUFBSSxHQUFHLEVBQUUsR0FBRztXQUN2Qzs7O0FBRUosc0JBQVksT0FBTSxNQUFJOzs7O0lBQ2xCLElBQUksS0FBSztJQUNULEVBQUUsVUFBVTtXQUNaOzs7QUFFSixnQkFBTSxNQUFLLE1BQUssTUFBSSxNQUFLOzs7O0lBQ2pCLFFBQVE7SUFDUixRQUFRLE9BQU8sRUFBRSxPQUFPLGFBQWE7SUFDckMsRUFBRSxPQUFPLEVBQUUsRUFBRSxLQUFLO0lBQ2xCLEVBQUUsTUFBTSxPQUFPLE9BQU87SUFDdEIsRUFBRSxNQUFNLGFBQWEsT0FBTyxLQUFLLElBQUksR0FBRyxFQUFFLEdBQUc7SUFDN0MsY0FBSTs7OztRQUNBLEVBQUUsT0FBTzthQUMyQixZQUFBLEVBQUc7O1lBQXZDLEVBQUUsTUFBTSxRQUFjLEVBQUU7O2FBQ1ksWUFBQSxFQUFHOztZQUF2QyxFQUFFLE1BQU0sVUFBYyxFQUFFOzthQUNZLFlBQUEsRUFBRzs7WUFBdkMsRUFBRSxNQUFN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
//# sourceURL=../../../kode/ked/test/scale.kode
