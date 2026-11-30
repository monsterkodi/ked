var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}}

var before, bg, blockArea, browsemap, bx, by, count, csz, cx, data, drawn, editor, gx, i, id, id0, id2, ink, j, ked, lines, mapscr, old, out, pixels, placedAt, placements, plain, quickmap, rect, removals, remove, runScale, saved, scale, screen, scroll, send, setup, state, uploads, vx, w, x, xx, y, yy, _1186_42_, _1208_42_, _1256_43_

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post

import theme from "../theme/theme.js"

import harness from "../util/harness.js"
import config from "../util/config.js"

import vterm from "../view/screen/vterm.js"

import squares from "../util/img/squares.js"

ked = await harness.ked()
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
            setup({ext:'md',scales:{md:{h1:7}},layout:[0,0,25,20],hide:'mapscr',lines:lines,view:[0,0],cursors:[[[0,9]],{main:0,adjust:'topBotDeltaGrow',mc:[0,8]}]})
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
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,10],hide:'mapscr',view:[0,0],lines:['# h','a','b','c','d','e','f','g','h','i','j'],cursors:[[[0,7]],{main:0,adjust:'topBotDeltaGrow',mc:[0,6]}]})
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
            setup({init:true,cursors:[[[5,2]]]})
            compare(screen.c[0][gx + 9].mark,'main')
            setup({init:true,cursors:[[[3,2]]]})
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
            setup({cursors:[[[6,0]]]})
            compare(editor.complete.hasScaledTextAfterCursor(),false)
            setup({cursors:[[[5,0]]]})
            compare(editor.complete.hasScaledTextAfterCursor(),true)
            setup({cursors:[[[2,0]]]})
            compare(editor.complete.hasScaledTextAfterCursor(),true)
            setup({cursors:[[[7,0]]]})
            compare(editor.complete.hasScaledTextAfterCursor(),false)
        })
        await section("covered lines", async function ()
        {
            await section("a selection skips the block", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaaaaaaa','bbb','xx BIG yy'],func:function ()
                {
                    runScale([[3,2,6,2]])
                    return state.setCursors([[0,2]])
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
                    runScale([[3,2,6,2]])
                    return state.setCursors([[0,2]])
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
                    runScale([[3,2,6,2]])
                    return state.setCursors([[0,2]])
                }})
                before = blockArea()
                setup({init:true,hl:[[0,0,8,0]]})
                compare(blockArea(),before)
            })
            await section("a yank flash skips the block", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaaaaaaa','bbb','xx BIG yy'],func:function ()
                {
                    runScale([[3,2,6,2]])
                    return state.setCursors([[0,2]])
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
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaaa','bbbb'],func:function ()
                {
                    state.setCursors([[0,0]])
                    state.stepScales(2)
                    state.setSelections([[0,0,2,0]])
                    return state.setCursors([[0,1]])
                }})
                compare(screen.get_bg(gx + 0,0),editor.color.selection.span)
                compare(screen.get_bg(gx + 1,0),editor.color.selection.span)
                compare(screen.get_bg(gx + 3,0),editor.color.selection.span)
                compare(screen.get_bg(gx + 6,0),editor.color.bg)
            })
            await section("a background fills them", async function ()
            {
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaaa','bbbb'],func:function ()
                {
                    state.setCursors([[0,0]])
                    state.stepScales(2)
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
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaaa','bbbb'],func:function ()
                {
                    state.setCursors([[0,0]])
                    state.stepScales(2)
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
                setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['aaaa','bbbb'],func:function ()
                {
                    state.setCursors([[0,0]])
                    state.stepScales(2)
                    state.setCursors([[0,1]])
                    return state.novim.yankFlash = [[0,0,4,0]]
                }})
                compare(screen.get_bg(gx + 0,0),editor.color.yank)
                compare(screen.get_bg(gx + 3,0),editor.color.yank)
                compare(screen.get_bg(gx + 6,0),editor.color.yank)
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
        })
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
            compare((mapscr.lineOffset(6) - mapscr.lineOffset(5)),12)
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
            setup({layout:[0,0,80,20],show:'mapscr',lines:(function () { var r_11_ = []; for (i = 0; i < 1000; i++)  { r_11_.push((`old ${i}`))  } return r_11_ }).bind(this)()})
            screen.t.pixels = pixels
            mapscr.reload()
            screen.t.out = []
            mapscr.suspend()
            state.loadSegls(kseg.segls((function () { var r_12_ = []; for (i = 0; i < 2000; i++)  { r_12_.push((`new ${i}`))  } return r_12_ }).bind(this)()))
            state.setView([0,1200])
            mapscr.resume()
            compare(screen.t.written(),'')
            compare(mapscr.redraw,true)
            mapscr.layout(72,0,8,20)
            out = screen.t.written()
            compare((mapscr.topLine > 0),true)
            compare((mapscr.imageCache.size <= 100),true)
            compare(out.includes('a=p,'),true)
            screen.t.pixels = undefined
        })
        await section("the map only renders the lines it can show", async function ()
        {
            setup({layout:[0,0,80,10],show:'mapscr',view:[0,0],lines:(function () { var r_13_ = []; for (i = 0; i < 2000; i++)  { r_13_.push((`line ${i}`))  } return r_13_ }).bind(this)()})
            screen.t.pixels = pixels
            mapscr.createImages()
            mapscr.calcView()
            mapscr.drawImages()
            compare((mapscr.imageCache.size < 60),true)
            screen.t.pixels = undefined
        })
        await section("undoing an inserted line does not blank the map", async function ()
        {
            setup({layout:[0,0,80,10],show:'mapscr',lines:(function () { var r_14_ = []; for (i = 0; i < 20; i++)  { r_14_.push((`line ${i}`))  } return r_14_ }).bind(this)()})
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
            compare((uploads < 5),true)
            compare((mapscr.imageCache.size <= 22),true)
            uploads = 0
            state.undo()
            mapscr.calcView()
            mapscr.drawImages()
            compare(removals,0)
            compare((uploads < 4),true)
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
            mapscr.calcView()
            compare((mapscr.pixelPos([1,0])[0] - mapscr.mapX),14)
            compare(mapscr.pixelPos([1,0])[1],mapscr.mapY)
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
            setup({lines:(function () { var r_15_ = []; for (i = 0; i < 100; i++)  { r_15_.push((`line ${i}`))  } return r_15_ }).bind(this)()})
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
            lines = (function () { var r_16_ = []; for (i = 0; i < 44; i++)  { r_16_.push('text')  } return r_16_ }).bind(this)()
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
            setup({ext:'md',scales:{md:{h1:7}},layout:[0,0,80,10],show:'mapscr',view:[0,10],lines:(function () { var r_17_ = []; for (i = 0; i < 20; i++)  { r_17_.push('# h1')  } return r_17_ }).bind(this)()})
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
            setup({ext:'md',scales:{md:{h1:7}},layout:[0,0,80,10],show:'mapscr',view:[0,0],lines:(function () { var r_18_ = []; for (i = 0; i < 20; i++)  { r_18_.push('# h1')  } return r_18_ }).bind(this)()})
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
            setup({ext:'md',scales:{md:{h1:3}},layout:[0,0,80,10],show:'mapscr',view:[0,0],lines:['a','b','c','# h1','d'],cursors:[[[1,3],[1,1]],{main:[1,3],adjust:false}]})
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
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,80,10],show:'mapscr',view:[0,0],lines:['a','# h1','b'],cursors:[[[1,0],[0,2]],{main:0,adjust:false}]})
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
            lines = (function () { var r_19_ = []; for (i = 0; i < 110; i++)  { r_19_.push('x')  } return r_19_ }).bind(this)()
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
            lines = (function () { var r_1a_ = []; for (i = 0; i < 200; i++)  { r_1a_.push('text')  } return r_1a_ }).bind(this)()
            for (i = 0; i < 20; i++)
            {
                lines[i * 10] = '# h1'
            }
            setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,80,10],show:'mapscr',view:[0,100],lines:lines})
            mapscr.calcView()
            compare(mapscr.topLine,81)
            compare(mapscr.lineOffset(100),84)
            compare((mapscr.lineOffset(100) < mapscr.cells.rows * 20),true)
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
toExport["scale"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NhbGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc2NhbGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVc7SUFBSzs7T0FDTCxZQUFkOztPQUNjLGNBQWQ7T0FBc0IsYUFBdEI7O09BQ2MsWUFBUjs7T0FDUSxjQUFBOztBQUVyQixZQUFRLFFBQVE7QUFFaEIsU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPO0FBQ2hCLFFBQVMsT0FBTztBQUNoQixLQUFTLE9BQU8sTUFBTTtBQUN0QixTQUFTLElBQUk7QUFDYixTQUFTLE9BQU87QUFDaEIsTUFBUyxJQUFJLE9BQU8sRUFBRTtBQUV0QixTQUFZLE9BQU87QUFDbkIsV0FBWSxJQUFJLE9BQU8sUUFBUTtBQUMvQixZQUFZLElBQUksT0FBTyxRQUFRO0FBRS9CLFVBQVUsSUFBSSxPQUFPLE9BQUssSUFBSSxHQUFHLElBQUksT0FBTyxPQUFLLElBQUk7O0FBQ3JELGtCQUFTLEtBQUk7O1dBQVEsSUFBSSxNQUFNLE1BQU0sU0FBUzs7O0FBRTlDLGtCQUFROztJQUNKLE9BQU8sRUFBRTtJQUNUO1dBQ0EsT0FBTyxFQUFFOzs7QUFFYixlQUFLOztJQUFLLE1BQU0sY0FBYyxFQUFFO1dBQUksTUFBTSxFQUFFLEtBQUs7OztBQUVqRCxxQkFBVyxLQUFJLFFBQU0sR0FBRSxRQUFNOzs7O0lBQ3pCLE1BQU0sY0FBYztTQUNHLElBQUssT0FBSTs7UUFBaEMsTUFBTSxXQUFXOztRQUNTOztlQUExQixNQUFNOzs7O0FBRVY7Ozs7SUFDSTtTQUNJLElBQUssT0FBSTs7UUFDVCxLQUFLLHdDQUFnRixJQUFLLE9BQUksdUJBQWxGLE9BQU8sU0FBUyxLQUFHLEVBQUUsR0FBRyxPQUFPLE9BQU8sS0FBRyxFQUFFLEdBQUcsT0FBTyxPQUFPLEtBQUcsRUFBRTs7V0FDakY7OztBQUVKOztlQUFvQixNQUFNLElBQUksT0FBTyxFQUFFLE9BQU8sSUFBSSxPQUFPLEVBQUUsUUFBUSxLQUFLLElBQUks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QUFoQyxRQUFRLFlBQVksR0FBRyxHQUFJLEVBQUUsTUFBTyxFQUFFLEVBQUUsRUFBRSxHQUFJLEVBQUcsSUFBSSxFQUFFLEVBQUUsRUFBRSxFQUFHLEVBQUc7UUFDakMsUUFBaEMsUUFBUSxZQUFZLEdBQUcsR0FBRyxHQUFHLE1BQU8sRUFBRSxFQUFFLEVBQUUsR0FBRyxHQUFJLElBQUksRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHO1FBQ2hELFFBQWhDLFFBQVEsWUFBYSxFQUFHLEVBQUUsR0FBRyxNQUFPLEVBQUUsRUFBRSxFQUFHLEVBQUcsRUFBRSxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRztRQUNoQyxRQUFoQyxRQUFRLFlBQVksR0FBSSxFQUFFLEdBQUcsTUFBTyxFQUFFLEVBQUUsRUFBRyxFQUFHLEVBQUUsS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUc7UUFDaEMsUUFBaEMsUUFBUSxZQUFhLEVBQUcsRUFBRSxHQUFHLE1BQU8sRUFBRSxFQUFFLEVBQUcsRUFBRyxFQUFFLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHO1FBQ2hELFFBQWhDLFFBQVEsWUFBWSxHQUFHLEdBQUcsR0FBRyxNQUFPLEVBQUUsRUFBRSxFQUFHLEVBQUcsRUFBRSxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRztRQUNoQyxRQUFoQyxRQUFRLFlBQWEsRUFBRyxFQUFFLEdBQUcsTUFBTyxFQUFFLEVBQUUsRUFBRyxFQUFFLEdBQUcsS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUcsS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFHLEVBQUUsS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUcsSUFBSSxFQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUcsSUFBSSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUU7Ozs7UUFJN0gsT0FBTSxLQUFLLFNBQVMsUUFBUSxFQUFFLEVBQUUsR0FBRztRQUVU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
//# sourceURL=../../../kode/ked/test/scale.kode
