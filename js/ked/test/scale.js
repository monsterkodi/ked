var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var a, b, back, base, baseAfter, bases, before, bg, browsemap, bx, by, cells, col, cols, conf, covered, csz, cx, data, editor, frame, gutter, i, id, id0, id2, ids, images, indentOf, indents, ink, j, keyRoundTrip, kodeLines, kodeScales, li, lines, lineStyled, mapscr, move, n, old, out, pixels, plain, plainSetup, press, quickmap, rect, removals, remove, reqs, resize, results, rows, saved, savedConfig, scale, scaledLine, scaledSetup, scales, screen, scroll, send, setup, state, styled, text, top, upAndBack, uploads, ups, view, w, wanted, x, xx, y, yy

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post

import theme from "../theme/theme.js"

import harness from "../util/harness.js"
import config from "../util/config.js"

import vterm from "../view/screen/vterm.js"

import squares from "../util/img/squares.js"
import bigtext from "../util/img/bigtext.js"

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

function cutImages ()
{
    ked.screen.render()
    ked.t.removeImgs()
    return placements().filter(function (img)
    {
        return ked.t.imgNames[img.i] === 'bigtext'
    })
}

function cutRows ()
{
    return cutImages().map(function (img)
    {
        return [img.y - cells.y,img.sy / csz[1],img.ph / csz[1]]
    })
}

function rasterized (draw)
{
    var raster, reqs

    reqs = []
    raster = bigtext.raster
    bigtext.raster = function (req, done)
    {
        reqs.push([req.char,req.bold,req.italic])
        return raster(req,done)
    }
    draw()
    cutImages()
    bigtext.raster = raster
    return reqs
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
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8],view:[1,0]})
            compare(cells.get_char(5,0),screen.scaled_char('a',3,1))
            compare(cells.get_char(0,3),'b')
            compare(state.posForCell(0,0),[0,0])
            compare(state.posForCell(5,0),[2,0])
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8],cursors:[[[2,0]],{main:0,adjust:false}]})
            compare(cells.get_mark(5,0),'main')
            compare(editor.isCursorVisible([2,0]),true)
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8],view:[0,0],cursors:[[[10,0]],{main:0,adjust:true}]})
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
    await section("a heading cut by an edge shows its visible rows", async function ()
    {
        setup({ext:'md',scales:{md:{h1:3}},layout:[0,1,25,4],init:true,lines:['# ab','c','d','e','f'],view:[0,0],func:function ()
        {
            return state.setScrollTop(1)
        }})
        compare(cutRows(),[[0,1,2],[0,1,2],[0,1,2]])
        setup({ext:'md',scales:{md:{h1:3}},layout:[0,1,25,4],init:true,lines:['a','b','c','# ab'],view:[0,0]})
        compare(cutRows(),[[3,0,1],[3,0,1],[3,0,1]])
        setup({ext:'md',scales:{md:{h1:3}},layout:[0,1,25,4],init:true,lines:['# ab','c'],view:[0,0]})
        compare(cutRows(),[])
    }, true)
    await section("cut glyphs use the fonts of kitty.conf", async function ()
    {
        conf = `font_family      family='JetBrainsMono Nerd Font Mono' postscript_name=JetBrainsMonoNFM-Regular
bold_font        family='JetBrainsMono Nerd Font Mono' style=ExtraBold
italic_font      auto
bold_italic_font family="JetBrainsMono Nerd Font Mono" style='ExtraBold Italic'
# bold_font      Other`
        compare(bigtext.kittyFonts(conf),{regular:{family:'JetBrainsMono Nerd Font Mono',postscript:'JetBrainsMonoNFM-Regular'},bold:{family:'JetBrainsMono Nerd Font Mono',style:'ExtraBold'},bolditalic:{family:'JetBrainsMono Nerd Font Mono',style:'ExtraBold Italic'}})
        compare(bigtext.kittyFonts('font_family Menlo\nfont_family   Fira Code'),{regular:{family:'Fira Code'}})
    })
    await section("a popup over a cut heading hides its glyphs", async function ()
    {
        setup({ext:'md',scales:{md:{h1:3}},layout:[0,0,45,3],mc:[2,0],init:true,lines:['fu','# funky1 funky2'],func:function ()
        {
            return editor.complete.complete()
        }})
        rect = ked.screen.eraseRects[0]
        images = cutImages()
        compare(images.length > 0,true)
        covered = function (img)
        {
            return img.x <= rect[2] && img.x + 2 >= rect[0] && img.y <= rect[3] && img.y + img.ph / csz[1] - 1 >= rect[1]
        }
        compare(images.filter(covered).length,0)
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
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,45,10],view:[0,state.maxViewLine()]})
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
            setup({layout:[0,0,15,4],lines:['abcdefghijklmnopqrstuv']})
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
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,6],mc:[0,6],lines:['# h1','a','b','c','d','e','f']})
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
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8],func:function ()
            {
                return state.setScrollTop(1)
            }})
            compare(cells.get_char(0,0),' ')
            compare(cells.get_char(0,1),' ')
            compare(cells.get_char(0,2),'a')
            compare(cells.get_char(0,3),'b')
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8],func:function ()
            {
                return state.setScrollTop(2)
            }})
            compare(cells.get_char(0,0),' ')
            compare(cells.get_char(0,1),'a')
            compare(cells.get_char(0,2),'b')
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8],func:function ()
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
        await section("a run cut by an edge shows its visible rows", async function ()
        {
            setup({layout:[0,0,45,4],init:true,view:[0,1],lines:['aaa','bbb','xx BIG yy','c','d'],func:function ()
            {
                return runScale([[3,2,6,2]])
            }})
            compare(cutRows(),[[0,1,2],[0,1,2],[0,1,2]])
            setup({layout:[0,0,45,2],init:true,view:[0,0],lines:['aaa','bbb','xx BIG yy'],func:function ()
            {
                return runScale([[3,2,6,2]])
            }})
            compare(cutRows(),[[0,0,2],[0,0,2],[0,0,2]])
        }, true)
        await section("a run stops before the right edge", async function ()
        {
            setup({layout:[0,0,20,6],init:true,lines:['a','b','x BIGGER'],func:function ()
            {
                return runScale([[2,2,8,2]])
            }})
            compare(cells.get_char(11,0).includes(']66;s=3'),true)
            compare(cells.get_char(14,0),' ')
            setup({layout:[0,0,20,4],init:true,view:[0,1],lines:['a','b','x BIGGER','c'],func:function ()
            {
                return runScale([[2,2,8,2]])
            }})
            compare(cutImages().map(function (img)
            {
                return img.x - cells.x
            }),[2,5,8,11])
        }, true)
        await section("a cut run keeps its bold and italic glyphs", async function ()
        {
            reqs = rasterized(function ()
            {
                return setup({ext:'md',mode:'markd',layout:[0,0,45,4],init:true,view:[0,1],lines:['aaa','bbb','x **Bo** *It* y','c','d'],func:function ()
                {
                    return runScale([[2,2,13,2]])
                }})
            })
            compare(reqs.filter(function (r)
            {
                return _k_.in(r[0],'BoIt')
            }),[['B',true,false],['o',true,false],['I',false,true],['t',false,true]])
            styled = function ()
            {
                runScale([[2,2,7,2]],2,false)
                state.setSelections([[2,2,4,2]])
                state.toggleSueFlag('b')
                state.setSelections([[5,2,7,2]])
                state.toggleSueFlag('i')
                return state.setSelections([])
            }
            var list2 = [[4,1,'S','T'],[2,0,'U','V']]
            for (var _11_ = 0; _11_ < list2.length; _11_++)
            {
                rows = list2[_11_][0]
                view = list2[_11_][1]
                a = list2[_11_][2]
                b = list2[_11_][3]
                reqs = rasterized(function ()
                {
                    return setup({layout:[0,0,45,rows],init:true,view:[0,view],lines:['aaa','bbb',`x ${a}${b} ${b}${a} y`,'c','d'],func:styled})
                })
                compare(reqs.filter(function (r)
                {
                    return _k_.in(r[0],a + b)
                }),[[a,true,false],[b,true,false],[b,false,true],[a,false,true]])
            }
            lineStyled = function ()
            {
                runScale([[0,1,5,1]],2,false)
                state.setSelections([[0,1,2,1]])
                state.toggleSueFlag('b')
                state.setSelections([[3,1,5,1]])
                state.toggleSueFlag('i')
                return state.setSelections([])
            }
            var list3 = [[4,2,'W','X'],[2,0,'Y','Z']]
            for (var _12_ = 0; _12_ < list3.length; _12_++)
            {
                rows = list3[_12_][0]
                top = list3[_12_][1]
                a = list3[_12_][2]
                b = list3[_12_][3]
                reqs = rasterized(function ()
                {
                    return setup({layout:[0,0,45,rows],init:true,view:[0,0],lines:['a',`${a}${b} ${b}${a}`,'c','d','e'],func:function ()
                    {
                        lineStyled()
                        return state.setScrollTop(top)
                    }})
                })
                compare(reqs.filter(function (r)
                {
                    return _k_.in(r[0],a + b)
                }),[[a,true,false],[b,true,false],[b,false,true],[a,false,true]])
            }
        }, true)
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
    await section("scaled indent", async function ()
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
            var list4 = _k_.list(scales)
            for (var _13_ = 0; _13_ < list4.length; _13_++)
            {
                scale = list4[_13_]
                var list5 = _k_.list(bases)
                for (var _14_ = 0; _14_ < list5.length; _14_++)
                {
                    base = list5[_14_]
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
            var list6 = _k_.list(scales)
            for (var _15_ = 0; _15_ < list6.length; _15_++)
            {
                scale = list6[_15_]
                var list7 = _k_.list(bases)
                for (var _16_ = 0; _16_ < list7.length; _16_++)
                {
                    base = list7[_16_]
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
    }, true)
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
                setup({layout:[0,0,80,10],show:'mapscr',view:[0,0],lines:(function () { var r_17_ = []; for (i = 0; i < 40; i++)  { r_17_.push(`l${i}`)  } return r_17_ }).bind(this)()})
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
            await section("hovering survives pending map images", async function ()
            {
                setup({layout:[0,0,80,10],show:'mapscr',lines:['aaa','bbb','ccc']})
                ked.draw()
                old = config.data
                config.data = {mapScroll:{enable:true}}
                post.emit('config.loaded',config.data)
                move = function (x)
                {
                    return ked.onMouse({type:'move',cell:[x,1]})
                }
                move(mapscr.cells.x + 1)
                compare(mapscr.hover,true)
                move(0)
                compare(mapscr.hover,false)
                config.data = old
            })
            await section("a suspended map waits for the restored view", async function ()
            {
                setup({layout:[0,0,80,20],show:'mapscr',lines:(function () { var r_18_ = []; for (i = 0; i < 1000; i++)  { r_18_.push((`old ${i}`))  } return r_18_ }).bind(this)()})
                screen.t.pixels = pixels
                mapscr.reload()
                screen.t.out = []
                mapscr.suspend()
                state.loadSegls(kseg.segls((function () { var r_19_ = []; for (i = 0; i < 2000; i++)  { r_19_.push((`new ${i}`))  } return r_19_ }).bind(this)()))
                state.setView([0,1200])
                mapscr.resume()
                compare(screen.t.written(),'')
                mapscr.layout(72,0,8,20)
                mapscr.draw()
                out = screen.t.written()
                compare(mapscr.topLine > 0,true)
                compare(mapscr.imageCache.size <= 100,true)
                compare(out.includes('a=p,'),true)
                screen.t.pixels = undefined
            })
            await section("a resized map crops its images and places them once", async function ()
            {
                setup({layout:[0,0,80,10],show:'mapscr',lines:['aaa','bbb','ccc']})
                screen.t.pixels = pixels
                editor.draw()
                ids = [0,1,2].map(function (y)
                {
                    return mapscr.ensureImage(y)
                })
                resize = function (cols)
                {
                    editor.layout(0,0,cols,10)
                    return editor.draw()
                }
                var list8 = [60,40,80]
                for (var _1a_ = 0; _1a_ < list8.length; _1a_++)
                {
                    cols = list8[_1a_]
                    out = drawn((function ()
                    {
                        return resize(cols)
                    }))
                    compare(count(out,'f=24,'),0)
                    compare(ids.map(function (id)
                    {
                        return count(out,`i=${id},`)
                    }),[4,4,4])
                    compare(count(out,`w=${cols / 10 * csz[0]},h=1,`),12)
                }
                screen.t.pixels = undefined
            })
            await section("the map only renders the lines it can show", async function ()
            {
                setup({layout:[0,0,80,10],show:'mapscr',view:[0,0],lines:(function () { var r_1b_ = []; for (i = 0; i < 2000; i++)  { r_1b_.push((`line ${i}`))  } return r_1b_ }).bind(this)()})
                screen.t.pixels = pixels
                mapscr.createImages()
                mapscr.calcView()
                mapscr.drawImages()
                compare(mapscr.imageCache.size < 60,true)
                screen.t.pixels = undefined
            })
            await section("undoing an inserted line does not blank the map", async function ()
            {
                setup({layout:[0,0,80,10],show:'mapscr',lines:(function () { var r_1c_ = []; for (i = 0; i < 20; i++)  { r_1c_.push((`line ${i}`))  } return r_1c_ }).bind(this)()})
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
                setup({lines:(function () { var r_1d_ = []; for (i = 0; i < 100; i++)  { r_1d_.push((`line ${i}`))  } return r_1d_ }).bind(this)()})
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
                lines = (function () { var r_1e_ = []; for (i = 0; i < 44; i++)  { r_1e_.push('text')  } return r_1e_ }).bind(this)()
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
                setup({ext:'md',scales:{md:{h1:7}},layout:[0,0,80,10],show:'mapscr',view:[0,10],lines:(function () { var r_1f_ = []; for (i = 0; i < 20; i++)  { r_1f_.push('# h1')  } return r_1f_ }).bind(this)()})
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
                setup({ext:'md',scales:{md:{h1:7}},layout:[0,0,80,10],show:'mapscr',view:[0,0],lines:(function () { var r_20_ = []; for (i = 0; i < 20; i++)  { r_20_.push('# h1')  } return r_20_ }).bind(this)()})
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
                lines = (function () { var r_21_ = []; for (i = 0; i < 110; i++)  { r_21_.push('x')  } return r_21_ }).bind(this)()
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
                lines = (function () { var r_22_ = []; for (i = 0; i < 200; i++)  { r_22_.push('text')  } return r_22_ }).bind(this)()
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
    await section("cleanup", async function ()
    {
        ked.cleanup()
    })
}
toExport["scale"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NhbGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc2NhbGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVc7SUFBSzs7T0FDTCxZQUFkOztPQUNjLGNBQWQ7T0FBc0IsYUFBdEI7O09BQ2MsWUFBUjs7T0FDUSxjQUFBO09BQVEsY0FBQTs7QUFFN0IsU0FBWSxJQUFJO0FBQ2hCLFFBQVksT0FBTztBQUNuQixRQUFZLE9BQU87QUFDbkIsUUFBWSxPQUFPO0FBQ25CLFNBQVksT0FBTyxPQUFPO0FBQzFCLFNBQVksSUFBSTtBQUNoQixTQUFZLE9BQU87QUFDbkIsTUFBWSxJQUFJLE9BQU8sRUFBRTtBQUV6QixTQUFZLE9BQU87QUFDbkIsV0FBWSxJQUFJLE9BQU8sUUFBUTtBQUMvQixZQUFZLElBQUksT0FBTyxRQUFRO0FBRS9CLFVBQVUsSUFBSSxPQUFPLE9BQUssSUFBSSxHQUFHLElBQUksT0FBTyxPQUFLLElBQUk7O1NBQ3JELE9BQVMsS0FBSTs7V0FBUSxJQUFJLE1BQU0sTUFBTSxTQUFTOzs7U0FFOUMsT0FBUTs7SUFDSixPQUFPLEVBQUU7SUFDVDtXQUNBLE9BQU8sRUFBRTs7O1NBRWIsSUFBSzs7SUFBSyxNQUFNLGNBQWMsRUFBRTtXQUFJLE1BQU0sRUFBRSxLQUFLOzs7U0FFakQsVUFBVyxLQUFJLFFBQU0sR0FBRSxRQUFNOzs7O0lBQ3pCLE1BQU0sY0FBYztTQUNHLElBQUssT0FBSTs7UUFBaEMsTUFBTSxXQUFXOztRQUNTOztlQUExQixNQUFNOzs7O1NBRVY7Ozs7SUFDSTtTQUNJLElBQUssT0FBSTs7UUFDVCxLQUFLLHdDQUFvRSxJQUFLLE9BQUksdUJBQXRFLE1BQU0sU0FBUyxFQUFFLEdBQUcsTUFBTSxPQUFPLEVBQUUsR0FBRyxNQUFNLE9BQU8sRUFBRTs7V0FDckU7OztTQUVKOztlQUFvQixNQUFNLElBQUksT0FBTyxFQUFFLE9BQU8sSUFBSSxPQUFPLEVBQUUsUUFBUSxLQUFLLElBQUksT0FBTyxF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
