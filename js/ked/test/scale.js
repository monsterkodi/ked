var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}}

var before, blockArea, bx, by, csz, cx, editor, gx, i, ked, lines, placedAt, placements, plain, rect, runScale, saved, scale, screen, scroll, setup, state, vx, w, xx, yy

import kxk from "../../kxk.js"
let kseg = kxk.kseg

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
}
toExport["scale"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NhbGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc2NhbGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVc7O09BQ0EsWUFBZDs7T0FDYyxjQUFkO09BQXNCLGFBQXRCOztPQUNjLFlBQVI7O09BQ1EsY0FBQTs7QUFFckIsWUFBUSxRQUFRO0FBRWhCLFNBQVMsSUFBSTtBQUNiLFFBQVMsT0FBTztBQUNoQixRQUFTLE9BQU87QUFDaEIsS0FBUyxPQUFPLE1BQU07QUFDdEIsU0FBUyxJQUFJO0FBQ2IsU0FBUyxPQUFPO0FBQ2hCLE1BQVMsSUFBSSxPQUFPLEVBQUU7O0FBRXRCLGVBQUs7O0lBQUssTUFBTSxjQUFjLEVBQUU7V0FBSSxNQUFNLEVBQUUsS0FBSzs7O0FBRWpELHFCQUFXLEtBQUksUUFBTSxHQUFFLFFBQU07Ozs7SUFDekIsTUFBTSxjQUFjO1NBQ0csSUFBSyxPQUFJOztRQUFoQyxNQUFNLFdBQVc7O1FBQ1M7O2VBQTFCLE1BQU07Ozs7QUFFVjs7OztJQUNJO1NBQ0ksSUFBSyxPQUFJOztRQUNULEtBQUssd0NBQWdGLElBQUssT0FBSSx1QkFBbEYsT0FBTyxTQUFTLEtBQUcsRUFBRSxHQUFHLE9BQU8sT0FBTyxLQUFHLEVBQUUsR0FBRyxPQUFPLE9BQU8sS0FBRyxFQUFFOztXQUNqRjs7O0FBRUo7O2VBQW9CLE1BQU0sSUFBSSxPQUFPLEVBQUUsT0FBTyxJQUFJLE9BQU8sRUFBRSxRQUFRLEtBQUssSUFBSSxPQUFPLEVBQUUsV0FBVzs7O0FBQ2hHLHFCQUFhLEdBQUU7O1dBQUssYUFBYSxlQUFNOztlQUFRLElBQUksTUFBSyxLQUFNLElBQUksTUFBSzs7Ozs7OztRQU0vRCxPQUFNLElBQUksS0FBSyxRQUFRLElBQUksR0FBRyxFQUFFLEdBQUcsSUFBSSxPQUFPLFFBQVEsU0FBUyxZQUFZLFlBQVk7UUFFcEUsUUFBbkIsTUFBTSxXQUFXLEdBQUk7UUFDRixRQUFuQixNQUFNLFdBQVcsR0FBSTtRQUNGLFFBQW5CLE1BQU0sV0FBVyxHQUFJO1FBQ0YsUUFBbkIsTUFBTSxXQUFXLEdBQUk7UUFDRixRQUFuQixNQUFNLFdBQVcsR0FBSTs7OztRQUlyQixPQUFNLElBQUksT0FBTyxPQUFPLFFBQVE7UUFFYixRQUFuQixNQUFNLFdBQVcsR0FBSTtRQUNGLFFBQW5CLE1BQU0sV0FBVyxHQUFJOzs7O1FBSXJCLE9BQU0sSUFBSSxLQUFLLE9BQU8sUUFBUSxTQUFTLFlBQVksWUFBWTtRQUUvRCxNQUFNLGFBQVksT0FBTyxLQUFLLElBQUksR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUc7UUFFdEMsUUFBbkIsTUFBTSxXQUFXLEdBQUk7UUFDRixRQUFuQixNQUFNLFdBQVcsR0FBSTtRQUNGLFFBQW5CLE1BQU0sV0FBVyxHQUFJO1FBQ0YsUUFBbkIsTUFBTSxXQUFXLEdBQUk7UUFDRixRQUFuQixNQUFNLFdBQVcsR0FBSTtRQUVyQixNQUFNLGFBQVksT0FBTztRQUVOLFFBQW5CLE1BQU0sV0FBVyxHQUFJO1FBQ0YsUUFBbkIsTUFBTSxXQUFXLEdBQUk7UUFFckIsTUFBTTtRQUVhLFFBQW5CLE1BQU0sV0FBVyxHQUFJO1FBQ0YsUUFBbkIsTUFBTSxXQUFXLEdBQUk7UUFFckIsTUFBTSxhQUFZLE9BQU8sS0FBSyxJQUFJLEdBQUc7UUFFbEIsUUFBbkIsTUFBTSxXQUFXLEdBQUk7Ozs7UUFJckIsT0FBTSxJQUFJLEtBQUssUUFBUSxJQUFJLEdBQUcsRUFBRSxHQUFHLElBQUksT0FBTyxRQUFRLElBQUksU0FBUztRQUVqRCxRQUFsQixNQUFNLFVBQVUsR0FBSTtRQUNGLFFBQWxCLE1BQU0sVUFBVSxHQUFJO1FBQ0YsUUFBbEIsTUFBTSxVQUFVLEdBQUk7UUFDRixRQUFsQixNQUFNLFVBQVUsR0FBSTtRQUVGLFFBQWxCLE1BQU0sVUFBVSxHQUFJO1FBQ0YsUUFBbEIsTUFBTSxVQUFVLEdBQUk7UUFDRixRQUFsQixNQUFNLFVBQVUsR0FBSTtRQUNGLFFBQWxCLE1BQU0sVUFBVSxHQUFJO1FBQ0YsUUFBbEIsTUFBTSxVQUFVLEdBQUk7UUFDRixRQUFsQixNQUFNLFVBQVUsR0FBSTtRQUNGLFFBQWxCLE1BQU0sVUFBVSxHQUFJOzs7O1FBSXBCLE9BQU0sT0FBTyxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksS0FBSyxNQUFNLEVBQUU7UUFFNUIsUUFBbEIsTUFBTSxVQUFVLEdBQUk7UUFDRixRQUFsQixNQUFNLFVBQVUsR0FBSTtRQUNGLFFBQWxCLE1BQU0sVUFBVSxHQUFJOzs7O1FBSXBCLE9BQU0sUUFBUSxFQUFFLEVBQUUsR0FBRyxJQUFJLE1BQU0sRUFBRSxHQUFHLEtBQUssRUFBRSxFQUFFLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxLQUFLLEtBQUssS0FDOUQseUNBQXlCLElBQUssT0FBSSwrQkFBbEI7UUFFRSxRQUF4QixJQUFJLE9BQU8sT0FBTyxHQUFHLEdBQUssTUFBTSxVQUFVO1FBQ2xCLFFBQXhCLElBQUksT0FBTyxPQUFPLEdBQUcsR0FBSyxNQUFNLE9BQU87UUFFdkMsT0FBTSxNQUFNLEVBQUUsR0FBRyxXQUFXLEVBQUUsS0FBSyxFQUFFLEtBQUksT0FBTztRQUVsQixRQUE5QixPQUFPLGlCQUFpQixFQUFFLElBQU07UUFDRixRQUE5QixPQUFPLGlCQUFpQixFQUFFLEtBQU07UUFFUCxRQUF6QixJQUFJLE9BQU8sRUFBRSxHQUFHLElBQUksS0FBTztRQUNGLFFBQXpCLElBQUksT0FBTyxFQUFFLEdBQUcsSUFBSSxLQUFPOzs7O1FBSTNCLE9BQU0sSUFBSSxLQUFLLFFBQVEsSUFBSSxHQUFHLEVBQUUsR0FBRyxJQUFJLE9BQU8sUUFBUSxJQUFJO1FBRXJDLFFBQXJCLE1BQU0sV0FBVyxFQUFFLElBQUssRUFBRTtRQUNMLFFBQXJCLE1BQU0sV0FBVyxFQUFFLElBQUssRUFBRTtRQUNMLFFBQXJCLE1BQU0sV0FBVyxFQUFFLElBQUssRUFBRTtRQUNMLFFBQXJCLE1BQU0sV0FBVyxFQUFFLElBQUssRUFBRTtRQUNMLFFBQXJCLE1BQU0sV0FBVyxFQUFFLElBQUssRUFBRTtRQUNMLFFBQXJCLE1BQU0sV0FBVyxFQUFFLElBQUssRUFBRTtRQUNMLFFBQXJCLE1BQU0sV0FBVyxFQUFFLElBQUssRUFBRTtRQUNMLFFBQXJCLE1BQU0sV0FBVyxFQUFFLElBQUssRUFBRTtRQUNMLFFBQXJCLE1BQU0sV0FBVyxFQUFFLElBQUssRUFBRTtRQUNMLFFBQXJCLE1BQU0sV0FBVyxFQUFFLElBQUssRUFBRTtRQUNMLFFBQXJCLE1BQU0sV0FBVyxFQUFFLElBQUssRUFBRTs7Ozs7O1lBTXRCLE9BQU0sSUFBSSxLQUFLLFFBQVEsSUFBSSxHQUFHLEVBQUUsR0FBRyxJQUFJLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBSSxPQUFPLFFBQVEsSUFBSSxTQUFTO1lBRXpELFFBQTdCLElBQUksT0FBTyxTQUFTLEdBQU0sR0FBSyxJQUFJLE9BQU8sWUFBWSxJQUFJLEVBQUU7WUFDL0IsUUFBN0IsSUFBSSxPQUFPLFNBQVMsS0FBRyxFQUFHLEdBQUssSUFBSSxPQUFPLFlBQVksSUFBSSxFQUFFO1lBQy9CLFFBQTdCLElBQUksT0FBTyxTQUFTLEtBQUcsRUFBRyxHQUFLLElBQUksT0FBTyxZQUFZLElBQUksRUFBRTtZQUMvQixRQUE3QixJQUFJLE9BQU8sU0FBUyxLQUFHLEdBQUcsR0FBSyxJQUFJLE9BQU8sWUFBWSxJQUFJLEVBQUU7WUFDL0IsUUFBN0IsSUFBSSxPQUFPLFNBQVMsR0FBTSxHQUFLO1lBQ0YsUUFBN0IsSUFBSSxPQUFPLFNBQVMsR0FBTSxHQUFLLElBQUksT0FBTyxZQUFZLElBQUksRUFBRTtZQUMvQixRQUE3QixJQUFJLE9BQU8sU0FBUyxLQUFHLEVBQUcsR0FBSyxJQUFJLE9BQU8sWUFBWSxJQUFJLEVBQUU7WUFDL0IsUUFBN0IsSUFBSSxPQUFPLFNBQVMsS0FBRyxFQUFHLEdBQUssSUFBSSxPQUFPLFlBQVksSUFBSSxFQUFFO1lBQy9CLFFBQTdCLElBQUksT0FBTyxTQUFTLEdBQU0sR0FBSzs7OztZQUkvQixPQUFNLElBQUksS0FBSyxRQUFRLElBQUksR0FBRyxFQUFFLEdBQUcsSUFBSSxRQUFRLEVBQUUsRUFBRSxHQUFHLEdBQUcsT0FBTyxTQUFTLEtBQUs7WUFFNUQsUUFBbEIsT0FBTyxNQUFNLEtBQU87WUFDUyxRQUE3QixJQUFJLE9BQU8sU0FBUyxLQUFHLEdBQUcsR0FBSyxJQUFJLE9BQU8sWUFBWSxJQUFJLEVBQUU7WUFFNUQsT0FBTSxJQUFJLEtBQUssUUFBUSxJQUFJLEdBQUcsRUFBRSxHQUFHLElBQUksUUFBUSxFQUFFLEVBQUUsR0FBRyxHQUFHLEtBQUs7WUFFNUMsUUFBbEIsT0FBTyxNQUFNLEtBQU87WUFDUyxRQUE3QixJQUFJLE9BQU8sU0FBUyxLQUFHLEdBQUcsR0FBSzs7OztZQUkvQixPQUFNLElBQUksS0FBSyxRQUFRLElBQUksR0FBRyxFQUFFLEdBQUcsSUFBSSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksT0FBTyxRQUFRLFNBQVMsUUFBUSxJQUFJLEVBQUU7WUFFdkUsUUFBekIsSUFBSSxPQUFPLEVBQUUsR0FBRyxJQUFJLEtBQU87Ozs7WUFJM0IsT0FBTSxJQUFJLEtBQUssUUFBUSxJQUFJLEdBQUcsRUFBRSxHQUFHLElBQUksUUFBUSxFQUFFLEVBQUUsR0FBRyxHQUFHLE9BQU8sUUFBUSxPQUFPLE1BQU0sRUFBRSxHQUFHLEtBQUs7WUFFbkUsUUFBNUIsSUFBSSxPQUFPLFNBQVMsS0FBRyxFQUFFLEdBQUssSUFBSSxPQUFPLFlBQVksSUFBSSxFQUFFO1lBQy9CLFFBQTVCLElBQUksT0FBTyxTQUFTLEtBQUcsRUFBRSxHQUFLO1lBQ0YsUUFBNUIsT0FBTyxNQUFNLEtBQWlCO1lBRTlCLE9BQU0sSUFBSSxLQUFLLFFBQVEsSUFBSSxHQUFHLEVBQUUsR0FBRyxJQUFJLE1BQU0sRUFBRTtZQUVuQixRQUE1QixJQUFJLE9BQU8sU0FBUyxLQUFHLEVBQUUsR0FBSyxJQUFJLE9BQU8sWUFBWSxJQUFJLEVBQUU7WUFDL0IsUUFBNUIsSUFBSSxPQUFPLFNBQVMsR0FBSyxHQUFLO1lBQ0YsUUFBNUIsTUFBTSxXQUFXLEVBQUUsSUFBWSxFQUFFO1lBQ0wsUUFBNUIsTUFBTSxXQUFXLEVBQUUsSUFBWSxFQUFFO1lBRWpDLE9BQU0sSUFBSSxLQUFLLFFBQVEsSUFBSSxHQUFHLEVBQUUsR0FBRyxJQUFJLFdBQVcsRUFBRSxLQUFJLEtBQUssRUFBRSxPQUFPO1lBRXpDLFFBQTdCLElBQUksT0FBTyxFQUFFLEdBQUcsS0FBRyxHQUFHLEtBQVM7WUFDRixRQUE3QixPQUFPLGlCQUFpQixFQUFFLElBQUs7WUFFL0IsT0FBTSxJQUFJLEtBQUssUUFBUSxJQUFJLEdBQUcsRUFBRSxHQUFHLElBQUksTUFBTSxFQUFFLEdBQUcsV0FBVyxHQUFHLEtBQUksS0FBSyxFQUFFLE9BQU87WUFFbEUsUUFBaEIsTUFBTSxFQUFFLEtBQUssR0FBSzs7OztZQUlsQixPQUFNLElBQUksS0FBSyxRQUFRLElBQUksR0FBRyxFQUFFLEdBQUcsSUFBSSxRQUFRLEVBQUUsRUFBRSxHQUFHLEdBQUcsT0FBTyxRQUFRLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksS0FBSyxNQUFNLEVBQUUsR0FBRyxLQUFLO1lBRTFFLFFBQS9DLElBQUksT0FBTyxlQUFlLFdBQVcsVUFBWTtZQUVqRCxNQUFNLFdBQVc7WUFDakIsT0FBTztZQUM2RyxRQUFwSCxJQUFJLE9BQU8sZUFBZSxxQkFBcUIsS0FBRyxvQkFBb0IsS0FBRyxvQkFBb0IsS0FBRyxvQkFBc0I7Ozs7O1FBSTFILE9BQU0sSUFBSSxPQUFPLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBSSxJQUFJLEVBQUUsR0FBRyxLQUFLLEtBQzlDLE9BQU8sYUFBYSxhQUFhLE9BQ2pDOzttQkFBUyxPQUFPLFNBQVM7O1FBRVEsUUFBckMsT0FBTyxTQUFTLGNBQWMsRUFBRSxLQUFRLEVBQUU7UUFDTCxRQUFyQyxJQUFJLE9BQU8sSUFBSSxHQUFHLE1BQU0sR0FBRyxLQUFHLEdBQVM7UUFDRixRQUFyQyxJQUFJLE9BQU8sSUFBSSxHQUFHLFNBQVMsVUFBWTtRQUNGLFFBQXJDLElBQUksT0FBTyxJQUFJLEdBQUcsU0FBUyxVQUFZO1FBQ0YsUUFBckMsSUFBSSxPQUFPLE9BQU8sS0FBRyxFQUFFLEdBQWdCLE1BQU0sVUFBVTtRQUNsQixRQUFyQyxJQUFJLE9BQU8sT0FBTyxLQUFHLEVBQUUsR0FBZ0IsTUFBTSxVQUFVO1FBRXZELE9BQU0sSUFBSSxPQUFPLE9BQU8sYUFBYSxhQUFhO1FBRUosUUFBOUMsT0FBTyxTQUFTLGVBQWUsTUFBTSxFQUFFLFFBQVUsU0FBUyxJQUFJLElBQUksU0FBUyxJQUFJLElBQUk7UUFFbkYsT0FBTSxJQUFJLE9BQU8sT0FBTyxvQkFBb0IsYUFBYTtRQUVYLFFBQTlDLE9BQU8sU0FBUyxlQUFlLE1BQU0sRUFBRSxRQUFVLFNBQVMsSUFBSSxJQUFJLFNBQVMsU0FBUyxJQUFJLElBQUk7UUFFNUYsT0FBTSxJQUFJLE9BQU8sT0FBTyxhQUFhLGFBQWEsT0FBTyxJQUFJLEVBQUUsR0FDekQ7O21CQUFTLE9BQU8sU0FBUzs7UUFFVCxRQUF0QixPQUFPLFNBQVMsT0FBUyxTQUFTO1FBRWxDLE9BQU0sSUFBSSxPQUFPLE9BQU8sb0JBQW9CLGFBQWEsT0FBTyxJQUFJLEVBQUUsR0FDaEU7O21CQUFTLE9BQU8sU0FBUzs7UUFFVCxRQUF0QixPQUFPLFNBQVMsT0FBUyxTQUFTLFNBQVM7UUFFM0MsT0FBTSxJQUFJLE9BQU8sSUFBSSxFQUFFLEdBQUcsS0FBSyxLQUN6QixPQUFPLGFBQWEsYUFBYSxLQUNqQzs7bUJBQVMsT0FBTyxTQUFTOztRQUUvQixJQUFJLE9BQU8sRUFBRTtRQUNLLFFBQWxCLFNBQVMsR0FBRyxHQUFRO1FBQ0YsUUFBbEIsU0FBUyxHQUFHLEdBQVE7UUFFcEIsT0FBTSxJQUFJLE9BQU8sUUFBUSxFQUFFLEVBQUUsR0FBRyxJQUFJLElBQUksR0FBRyxHQUFHLEtBQUssS0FDN0MsT0FBTyxhQUFhLGFBQWEsb0JBQ2pDOzttQkFBUyxPQUFPLFNBQVM7O1FBRS9CLElBQUksT0FBTyxFQUFFO1FBQ0ssUUFBbEIsU0FBUyxLQUFHLEVBQUUsR0FBTTtRQUNGLFFBQWxCLFNBQVMsS0FBRyxFQUFFLEdBQU07UUFDRixRQUFsQixTQUFTLEtBQUcsR0FBRyxHQUFLO1FBRXBCLE9BQU0sSUFBSSxLQUFLLFFBQVEsSUFBSSxHQUFHLEVBQUUsR0FBRyxJQUFJLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBSSxJQUFJLEVBQUUsR0FBRyxLQUFLLEtBQ2xFLE9BQU8sT0FBTyxHQUFHLGFBQWEsY0FDOUI7O21CQUFTLE9BQU8sU0FBUzs7UUFFL0IsSUFBSSxPQUFPLEVBQUU7UUFDTyxRQUFwQixNQUFNLFdBQVcsR0FBSztRQUNGLFFBQXBCLFNBQVMsS0FBRyxFQUFFLEdBQVE7UUFDRixRQUFwQixTQUFTLEtBQUcsRUFBRSxHQUFRO1FBQzhCLFFBQXBELGFBQWEsaUJBQVE7OzBCQUFRLElBQUksR0FBTSxFQUFFO1dBQUksT0FBUzs7OztRQUl0RCxPQUFNLElBQUksS0FBSyxRQUFRLElBQUksR0FBRyxFQUFFLEdBQUcsSUFBSSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksSUFBSSxFQUFFLEdBQUcsS0FBSyxLQUNsRSxPQUFPLEtBQUssV0FBVyxZQUN2Qjs7bUJBQVMsT0FBTyxTQUFTOztRQUVpQyxRQUFoRSxJQUFJLE9BQU8sZUFBZSxxQkFBcUIsS0FBRyxjQUFnQjtRQUNyQyxRQUE3QixJQUFJLE9BQU8sU0FBUyxLQUFHLEdBQUcsR0FBSzs7OztvQkFJcEIsRUFBRSxFQUFFLEdBQUcsR0FBRzs7O1lBQWpCO1lBRUEsT0FBTSxJQUFJLEtBQUssUUFBUSxJQUFJLEdBQUcsRUFBRSxHQUFHLElBQUksUUFBUSxFQUFFLEVBQUUsR0FBRyxJQUFJLElBQUksR0FBRyxHQUFHLEtBQUssS0FDbkUsT0FBTyxxQkFBcUIsV0FBVyxZQUN2Qzs7dUJBQVMsT0FBTyxTQUFTOztZQUMvQixPQUFPLElBQUksT0FBTyxXQUFXO2lDQUVOLElBQUksT0FBTzs7O2dCQUE3QjtnQkFBRztnQkFBRztnQkFBTTtvQkFFRCxLQUFLLEtBQUs7O29CQUF0Qjs7b0JBQ1ksS0FBSyxRQUFNLElBQUksSUFBSSxLQUFLOztvQkFBcEM7O29CQUNZLEtBQUssS0FBSzs7b0JBQXRCOztvQkFDWSxLQUFLLFFBQVUsSUFBSSxLQUFLOztvQkFBcEM7O3FCQUVJLEtBQU0sVUFBSSxLQUFHLFFBQU0sSUFBRTs7eUJBQ2pCLEtBQU0sVUFBSSxLQUFHLFFBQU07O3dCQUNnQixvQkFBNUIsSUFBSSxPQUFPLFNBQVMsR0FBRyxNQUFPOzs7OztRQUVyRCxPQUFPLFNBQVM7Ozs7UUFJaEIsT0FBTSxJQUFJLEtBQUssUUFBUSxJQUFJLEdBQUcsRUFBRSxHQUFHLElBQUksT0FBTyxNQUFNLElBQUksT0FBTztRQUU3QyxRQUFsQixNQUFNLFlBQWM7UUFFRyxRQUF2QixNQUFNLGVBQWUsR0FBSTtRQUNGLFFBQXZCLE1BQU0sZUFBZSxHQUFJO1FBQ0YsUUFBdkIsTUFBTSxlQUFlLEdBQUk7UUFDRixRQUF2QixNQUFNLGVBQWUsR0FBSTtRQUNGLFFBQXZCLE1BQU0sZUFBZSxHQUFJO1FBRUUsUUFBM0IsTUFBTSxrQkFBa0IsR0FBSztRQUNGLFFBQTNCLE1BQU0sa0JBQWtCLEdBQUs7UUFDRixRQUEzQixNQUFNLGtCQUFrQixHQUFLO1FBQ0YsUUFBM0IsTUFBTSxrQkFBa0IsR0FBSztRQUNGLFFBQTNCLE1BQU0sa0JBQWtCLEdBQUs7UUFDRixRQUEzQixNQUFNLGtCQUFrQixHQUFLO1FBQ0YsUUFBM0IsTUFBTSxrQkFBa0IsSUFBSztRQUU3QixNQUFNLFNBQVMsRUFBRTtRQUVFLFFBQW5CLE1BQU0sYUFBZTtRQUNGLFFBQW5CLE1BQU0sVUFBVSxHQUFLO1FBQ0YsUUFBbkIsTUFBTSxVQUFVLEdBQUs7UUFFckIsTUFBTSxPQUFPLE9BQU87UUFBMkIsUUFBbkIsTUFBTSxZQUFlO1FBQ2pELE1BQU0sT0FBTyxPQUFPO1FBQTJCLFFBQW5CLE1BQU0sWUFBZTs7OztRQUlqRCxPQUFNLElBQUksS0FBSyxRQUFRLElBQUksR0FBRyxFQUFFLEdBQUcsSUFBSSxRQUFRLEVBQUUsRUFBRSxHQUFHLEdBQ2hELE9BQU8sTUFBTSxJQUFJLE9BQU8sS0FBSyxNQUFNLEVBQUU7UUFFM0MsTUFBTSxhQUFhO1FBRUEsUUFBbkIsTUFBTSxhQUFnQjtRQUNILFFBQW5CLE1BQU0sVUFBVSxHQUFLO1FBQ0YsUUFBbkIsTUFBTSxVQUFVLEdBQU07UUFDSCxRQUFuQixNQUFNLFVBQVUsR0FBTTtRQUV0QixNQUFNLGFBQWE7UUFFRSxRQUFyQixNQUFNLEVBQUUsS0FBSyxHQUFVO1FBQ0YsUUFBckIsTUFBTSxFQUFFLGFBQWU7Ozs7UUFJdkIsT0FBTSxJQUFJLEtBQUssUUFBUSxJQUFJLEdBQUcsRUFBRSxHQUFHLElBQUksUUFBUSxFQUFFLEVBQUUsR0FBRyxHQUNoRCxPQUFPLFFBQVEsSUFBSSxJQUFJLEtBQUssTUFBTSxFQUFFO1FBRTFDLE1BQU0sV0FBVztRQUNFLFFBQW5CLE1BQU0sYUFBZTtRQUNGLFFBQW5CLE1BQU0sRUFBRSxLQUFLLEdBQVE7UUFDRixRQUFuQixNQUFNLFVBQVUsR0FBSztRQUVyQixNQUFNLFdBQVc7UUFDRSxRQUFuQixNQUFNLGFBQWU7UUFDRixRQUFuQixNQUFNLFVBQVUsR0FBSztRQUVyQixNQUFNLFdBQVc7UUFDRSxRQUFuQixNQUFNLGFBQWU7UUFDRixRQUFuQixNQUFNLEVBQUUsS0FBSyxHQUFRO1FBQ0YsUUFBbkIsTUFBTSxVQUFVLEdBQUs7Ozs7UUFJckIsUUFBUSxPQUFPLEdBQUc7UUFDYyxRQUFoQyxRQUFRLFlBQWEsRUFBRyxFQUFFLEdBQUcsTUFBTyxFQUFFLEVBQUUsRUFBRyxFQUFFLEdBQUc7UUFDaEIsUUFBaEMsUUFBUSxZQUFhLEVBQUcsRUFBRyxFQUFHLEtBQU0sRUFBRSxFQUFFLEVBQUcsRUFBRyxFQUFHO1FBQ2pCLFFBQWhDLFFBQVEsWUFBWSxHQUFHLEdBQUksRUFBRSxNQUFPLEVBQUUsRUFBRSxFQUFFLEdBQUksRUFBRyxJQUFJLEVBQUUsRUFBRSxFQUFFLEVBQUcsRUFBRztRQUNqQyxRQUFoQyxRQUFRLFlBQVksR0FBRyxHQUFHLEdBQUcsTUFBTyxFQUFFLEVBQUUsRUFBRSxHQUFHLEdBQUksSUFBSSxFQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUcsS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUc7UUFDaEQsUUFBaEMsUUFBUSxZQUFhLEVBQUcsRUFBRSxHQUFHLE1BQU8sRUFBRSxFQUFFLEVBQUcsRUFBRyxFQUFFLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHO1FBQ2hDLFFBQWhDLFFBQVEsWUFBWSxHQUFJLEVBQUUsR0FBRyxNQUFPLEVBQUUsRUFBRSxFQUFHLEVBQUcsRUFBRSxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRztRQUNoQyxRQUFoQyxRQUFRLFlBQWEsRUFBRyxFQUFFLEdBQUcsTUFBTyxFQUFFLEVBQUUsRUFBRyxFQUFHLEVBQUUsS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUcsS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUc7UUFDaEQsUUFBaEMsUUFBUSxZQUFZLEdBQUcsR0FBRyxHQUFHLE1BQU8sRUFBRSxFQUFFLEVBQUcsRUFBRyxFQUFFLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHO1FBQ2hDLFFBQWhDLFFBQVEsWUFBYSxFQUFHLEVBQUUsR0FBRyxNQUFPLEVBQUUsRUFBRSxFQUFHLEVBQUUsR0FBRyxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUcsRUFBRSxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxJQUFJLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxJQUFJLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRTs7OztRQUk3SCxPQUFNLEtBQUssU0FBUyxRQUFRLEVBQUUsRUFBRSxHQUFHO1FBRVQsUUFBMUIsTUFBTSxZQUFZLEVBQU0sR0FBSTtRQUNGLFFBQTFCLE1BQU0sWUFBWSxFQUFNLEdBQUk7UUFDRixRQUExQixNQUFNLFlBQVksTUFBTSxHQUFJO1FBQ0YsUUFBMUIsTUFBTSxZQUFZLE1BQU0sR0FBSTtRQUNGLFFBQTFCLE1BQU0sWUFBWSxLQUFNLEdBQUk7UUFFNUIsUUFBUSxPQUFPO1FBQ2YsT0FBTyxRQUFPLFFBQVEsVUFBVSxFQUFFLGFBQWE7UUFFYixRQUFsQyxNQUFNLFdBQVcsWUFBZSxHQUFJO1FBQ0YsUUFBbEMsTUFBTSxXQUFXLGVBQWUsR0FBSTtRQUVwQyxPQUFPLE9BQU87Ozs7OztZQU1rQixRQUE1QixPQUFPLFlBQVksSUFBSSxFQUFFLEdBQUs7WUFDRixRQUE1QixPQUFPLFlBQVksS0FBSyxFQUFFLEdBQUk7Ozs7WUFJOUIsT0FBTztZQUUrQixRQUF0QyxPQUFPLFdBQVcsRUFBRSxFQUFFLElBQUksS0FBSyxLQUFLLEdBQUk7WUFDbkIsUUFBckIsT0FBTyxTQUFTLEVBQUUsR0FBSztZQUNGLFFBQXJCLE9BQU8sU0FBUyxFQUFFLEdBQUs7WUFDRixRQUFyQixPQUFPLFNBQVMsRUFBRSxHQUFLO1lBQ0YsUUFBckIsT0FBTyxTQUFTLEVBQUUsR0FBSztZQUVnQixRQUF2QyxPQUFPLFdBQVcsRUFBRSxFQUFFLEtBQUssS0FBSyxLQUFLLEdBQUk7WUFDcEIsUUFBckIsT0FBTyxTQUFTLEVBQUUsR0FBSztZQUNGLFFBQXJCLE9BQU8sU0FBUyxFQUFFLEdBQUs7WUFDRixRQUFyQixPQUFPLFNBQVMsRUFBRSxHQUFLO1lBQ0YsUUFBckIsT0FBTyxTQUFTLEVBQUUsR0FBSzs7OztZQUl2QixPQUFPO1lBQ1AsT0FBTztZQUVQLE9BQU8sSUFBSSxFQUFFLEVBQUUsSUFBSSxLQUFLO1lBQ3hCLE9BQU8sT0FBTyxFQUFFLEdBQUcsRUFBRSxFQUFFO1lBQ3ZCLE9BQU8sYUFBYSxFQUFFLEVBQUUsRUFBRTtZQUVMLFFBQXJCLE9BQU8sU0FBUyxFQUFFLEdBQUs7WUFDRixRQUFyQixPQUFPLE9BQU8sRUFBRSxJQUFRLEVBQUUsRUFBRTtZQUN5QixRQUFyRCxPQUFPLGVBQWUsV0FBVyxvQkFBc0I7Ozs7WUFJdkQsT0FBTztZQUNQLE9BQU8sV0FBVyxFQUFFLEVBQUUsSUFBSSxLQUFLLEtBQUs7WUFFaEIsUUFBcEIsT0FBTyxRQUFRLEVBQUUsR0FBSztZQUNGLFFBQXBCLE9BQU8sUUFBUSxFQUFFLEdBQUs7WUFFdEIsT0FBTyxhQUFhLEVBQUUsRUFBRSxFQUFFO1lBRUwsUUFBckIsT0FBTyxRQUFRLEVBQUUsR0FBTTtZQUNGLFFBQXJCLE9BQU8sUUFBUSxFQUFFLEdBQU07WUFDRixRQUFyQixPQUFPLFNBQVMsRUFBRSxHQUFLO1lBRXZCLE9BQU87WUFDUCxPQUFPLFdBQVcsRUFBRSxFQUFFLElBQUksS0FBSyxLQUFLO1lBQ3BDLE9BQU8sV0FBVyxHQUFHLEVBQUUsSUFBSSxLQUFLLEtBQUs7WUFFckMsT0FBTyxhQUFhLEVBQUUsRUFBRSxFQUFFLEVBQUU7WUFFQyxRQUE3QixPQUFPLFFBQVEsRUFBRSxHQUFjO1lBQ0YsUUFBN0IsT0FBTyxZQUFZLE9BQVk7WUFFL0IsT0FBTyxhQUFhLEVBQUUsRUFBRSxFQUFFO1lBRUcsUUFBN0IsT0FBTyxZQUFZLE9BQVk7WUFDRixRQUE3QixPQUFPLFFBQVEsR0FBRyxHQUFhO1lBRS9CLE9BQU87WUFDUCxPQUFPLFdBQVcsRUFBRSxFQUFFLElBQUksS0FBSyxLQUFLO1lBQ3BDLE9BQU8sV0FBVyxFQUFFLEVBQUUsSUFBSSxLQUFLLEtBQUs7WUFFcEMsT0FBTyxhQUFhLEVBQUUsRUFBRSxFQUFFO1lBQzFCLE9BQU8sV0FBVyxFQUFFLEVBQUUsSUFBSSxLQUFLLEtBQUs7WUFFZixRQUFyQixPQUFPLFNBQVMsRUFBRSxHQUFLO1lBQ0YsUUFBckIsT0FBTyxTQUFTLEVBQUUsR0FBSztZQUNGLFFBQXJCLE9BQU8sUUFBUSxFQUFFLEdBQU07WUFDRixRQUFyQixPQUFPLFFBQVEsRUFBRSxHQUFNO1lBQ0YsUUFBckIsT0FBTyxRQUFRLEVBQUUsR0FBTTs7Ozs7OztZQU12QiwyQ0FBb0IsSUFBSyxPQUFJLHNCQUFwQjtZQUNULE1BQU0sS0FBSztZQUVYLE9BQU0sSUFBSSxLQUFLLFFBQVEsSUFBSSxHQUFHLEVBQUUsR0FBRyxJQUFJLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBSSxLQUFLLFNBQVMsTUFBTTtZQUVyRCxRQUF6QixPQUFPLFdBQW9CO1lBQ0YsUUFBekIsT0FBTyxXQUFXLEtBQVM7WUFDRixRQUF6QixPQUFPLFdBQVcsS0FBUztZQUUzQixPQUFNLElBQUksS0FBSyxRQUFRLElBQUksR0FBRyxFQUFFLEdBQUcsSUFBSSxNQUFNLEVBQUUsTUFBTTtZQUU1QixRQUF6QixPQUFPLFdBQVcsS0FBUztZQUN1QixTQUFqRCxPQUFPLFdBQVcsT0FBTyxPQUFPLFdBQVcsTUFBUTtZQUVwRCxPQUFNLE9BQU8sSUFBSSxJQUFJO1lBRUksUUFBekIsT0FBTyxXQUFvQjtZQUNGLFFBQXpCLE9BQU8sV0FBVyxLQUFTO1lBQ0YsUUFBekIsT0FBTyxXQUFXLEtBQVM7Ozs7WUFJM0IsMkNBQW9CLElBQUssT0FBSSxzQkFBcEI7WUFDVCxNQUFNLEtBQUs7WUFFWCxPQUFNLElBQUksS0FBSyxRQUFRLElBQUksR0FBRyxFQUFFLEdBQUcsSUFBSSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksS0FBSyxTQUFTLE1BQU0sTUFBTSxNQUFNLEVBQUU7WUFFNUYsT0FBTyxlQUFlLEVBQUU7WUFFUixRQUFoQixNQUFNLEVBQUUsS0FBSyxHQUFLLE1BQU07WUFDUixRQUFoQixNQUFNLEVBQUUsS0FBSyxHQUFLOzs7Ozs7O1lBTWxCLE9BQU0sSUFBSSxLQUFLLFFBQVEsSUFBSSxHQUFHLEVBQUUsR0FBRyxJQUFJLFFBQVEsRUFBRSxFQUFFLEdBQUcsR0FBRyxLQUFLLFNBQVMsSUFBSSxFQUFFLEdBQ3ZFLE9BQU8sSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUk7WUFFckIsUUFBaEIsTUFBTSxFQUFFLEtBQUssR0FBSzs7OztZQUlsQixPQUFNLElBQUksS0FBSyxRQUFRLElBQUksR0FBRyxFQUFFLEdBQUcsSUFBSSxRQUFRLEVBQUUsRUFBRSxHQUFHLEdBQUcsS0FBSyxTQUFTLElBQUksR0FBRyxHQUN4RSxPQUFPO1lBRUcsUUFBaEIsTUFBTSxFQUFFLEtBQUssR0FBSzs7OztZQUlsQixPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsR0FBRyxLQUFLLFNBQVMsT0FBTztZQUV2QyxRQUFOLEdBQUcsR0FBSztZQUNGLFFBQU4sR0FBRyxJQUFLO1lBQ0YsUUFBTixHQUFHLElBQUs7WUFDRixRQUFOLEdBQUcsSUFBSztZQUNGLFFBQU4sR0FBRyxHQUFLO1lBQ0YsUUFBTixHQUFHLEdBQUs7Ozs7WUFJUixPQUFNLElBQUksS0FBSyxRQUFRLElBQUksR0FBRyxFQUFFLEdBQUcsSUFBSSxRQUFRLEVBQUUsRUFBRSxHQUFHLEdBQUcsS0FBSyxTQUFTLE9BQU87WUFFekUsUUFBTCxHQUFHLEdBQUk7WUFDRixRQUFMLEdBQUcsR0FBSTtZQUNGLFFBQUwsR0FBRyxHQUFJOzs7O1lBSVAsUUFBUSxPQUFPO1lBQ2YsT0FBTyxRQUFPLFFBQVEsV0FBVztZQUVqQyxPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsR0FBRyxLQUFLLFNBQVMsT0FBTztZQUV2QyxRQUFOLEdBQUcsSUFBSztZQUNGLFFBQU4sR0FBRyxHQUFLO1lBQ0YsUUFBTixHQUFHLEdBQUs7WUFDRixRQUFOLEdBQUcsR0FBSztZQUVSLE9BQU8sUUFBTyxRQUFRLFlBQVksRUFBRSxXQUFXO1lBRS9DLE9BQU0sT0FBTztZQUVQLFFBQU4sR0FBRyxHQUFLO1lBQ0YsUUFBTixHQUFHLEdBQUs7WUFDRixRQUFOLEdBQUcsSUFBSztZQUNGLFFBQU4sR0FBRyxHQUFLO1lBQ0YsUUFBTixHQUFHLEdBQUs7WUFDRixRQUFOLEdBQUcsSUFBSztZQUNGLFFBQU4sR0FBRyxJQUFLO1lBQ0YsUUFBTixHQUFHLEdBQUs7WUFFUixPQUFPLE9BQU87Ozs7WUFJZCxPQUFNLElBQUksS0FBSyxRQUFRLElBQUksR0FBRyxFQUFFLEdBQUcsSUFBSSxRQUFRLEVBQUUsRUFBRSxHQUFHLEdBQUcsS0FBSyxTQUN4RCxPQUFPLE9BQU8sSUFBSSxJQUFJLElBQUk7WUFFWixRQUFwQixNQUFNLGNBQWdCO1lBRXRCLE1BQU0sV0FBVyxPQUFPO1lBRVIsUUFBaEIsTUFBTSxFQUFFLEtBQUssR0FBSztZQUVsQixPQUFNLElBQUksS0FBSyxRQUFRLElBQUksR0FBRyxFQUFFLEdBQUcsSUFBSSxJQUFJLEVBQUUsR0FDdkMsT0FBTyxPQUFPLElBQUksSUFBSSxJQUFJLElBQUksSUFBSTtZQUVwQixRQUFwQixNQUFNLGNBQWdCO1lBQ0YsUUFBcEIsTUFBTSxFQUFFLEtBQUssR0FBUzs7OztZQUl0QixPQUFNLElBQUksS0FBSyxRQUFRLElBQUksR0FBRyxFQUFFLEdBQUcsSUFBSSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksS0FBSyxTQUFTLE9BQU8sUUFBUSxJQUFJO1lBRXZELFFBQXBDLE9BQU8sSUFBSSxHQUFHLFdBQVcsU0FBYTtZQUNGLFFBQXBDLE9BQU8sSUFBSSxHQUFHLE1BQU0sRUFBRSxJQUFJLE9BQVk7WUFDRixRQUFwQyxPQUFPLElBQUksR0FBRyxNQUFNLEVBQUUsSUFBSSxPQUFZO1lBQ0YsUUFBcEMsT0FBTyxJQUFJLEdBQUcsV0FBVyxTQUFhO1lBQ0YsUUFBcEMsT0FBTyxJQUFJLEdBQUcsV0FBVyxTQUFhOzs7O1lBSXRDLE9BQU0sSUFBSSxLQUFLLFFBQVEsSUFBSSxHQUFHLEVBQUUsR0FBRyxJQUFJLFFBQVEsRUFBRSxFQUFFLEdBQUcsR0FBRyxLQUFLLFNBQ3hELE9BQU8sUUFBUSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSTtZQUVuQyxRQUF0QixPQUFPLFNBQVMsR0FBRyxHQUFLLE9BQU8sWUFBWSxJQUFJLEVBQUU7WUFDM0IsUUFBdEIsT0FBTyxTQUFTLEdBQUcsR0FBSztZQUV4QixPQUFNLElBQUksS0FBSyxRQUFRLElBQUksR0FBRyxFQUFFLEdBQUcsSUFBSTs7dUJBQVMsTUFBTSxhQUFhOztZQUU3QyxRQUF0QixPQUFPLFNBQVMsR0FBRyxHQUFLO1lBQ0YsUUFBdEIsT0FBTyxTQUFTLEdBQUcsR0FBSztZQUNGLFFBQXRCLE9BQU8sU0FBUyxHQUFHLEdBQUs7WUFDRixRQUF0QixPQUFPLFNBQVMsR0FBRyxHQUFLO1lBRXhCLE9BQU0sSUFBSSxLQUFLLFFBQVEsSUFBSSxHQUFHLEVBQUUsR0FBRyxJQUFJOzt1QkFBUyxNQUFNLGFBQWE7O1lBRTdDLFFBQXRCLE9BQU8sU0FBUyxHQUFHLEdBQUs7WUFDRixRQUF0QixPQUFPLFNBQVMsR0FBRyxHQUFLO1lBQ0YsUUFBdEIsT0FBTyxTQUFTLEdBQUcsR0FBSztZQUV4QixPQUFNLElBQUksS0FBSyxRQUFRLElBQUksR0FBRyxFQUFFLEdBQUcsSUFBSTs7dUJBQVMsTUFBTSxhQUFhOztZQUU3QyxRQUF0QixPQUFPLFNBQVMsR0FBRyxHQUFLO1lBQ0YsUUFBdEIsT0FBTyxTQUFTLEdBQUcsR0FBSzs7OztZQUl4QixPQUFNLElBQUksS0FBSyxRQUFRLElBQUksR0FBRyxFQUFFLEdBQUcsSUFBSSxRQUFRLEVBQUUsRUFBRSxHQUFHLEdBQUcsS0FBSyxTQUN4RCxPQUFPLFFBQVEsSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksS0FDbkQ7O3VCQUFTLE1BQU0sYUFBYTs7WUFFbEMsT0FBTSxJQUFJLEtBQUssUUFBUSxJQUFJLEdBQUcsRUFBRSxHQUFHLElBQUksUUFBUSxFQUFFLEVBQUUsR0FBRztZQUVoQyxRQUF0QixNQUFNLGFBQWtCO1lBQ0YsUUFBdEIsTUFBTSxFQUFFLGFBQWdCOzs7O1lBSXhCLE9BQU0sSUFBSSxLQUFLLFFBQVEsSUFBSSxHQUFHLEVBQUUsR0FBRyxJQUFJLFFBQVEsRUFBRSxFQUFFLEdBQUcsR0FBRyxLQUFLLFNBQ3hELE9BQU8sUUFBUSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxLQUNuRDs7dUJBQVMsTUFBTSxhQUFhOztZQUVsQyxPQUFNLElBQUksS0FBSyxRQUFRLElBQUksR0FBRyxFQUFFLEdBQUcsSUFBSSxJQUFJLEVBQUU7WUFFaEIsUUFBN0IsTUFBTSxhQUF5QjtZQUNGLFFBQTdCLE9BQU8saUJBQWlCLEVBQUUsSUFBSzs7OztZQUkvQixRQUFRLE9BQU87WUFDZixPQUFPLFFBQU8sUUFBUSxVQUFVLEVBQUUsYUFBYTtZQUUvQyw0Q0FBb0IsSUFBSyxPQUFJLHVCQUFwQjtZQUNULE1BQU0sS0FBSztZQUVYLE9BQU0sSUFBSSxLQUFLLFFBQVEsSUFBSSxHQUFHLElBQUksUUFBUSxFQUFFLEVBQUUsR0FBRyxJQUFJLEtBQUssU0FBUyxNQUFNLE1BQU0sTUFBTSxFQUFFLEdBQ2pGLFdBQVcsRUFBRSxLQUFJLEtBQUssRUFBRSxPQUFPLGtCQUFrQixJQUFJLEVBQUU7WUFFaEMsUUFBN0IsTUFBTSxhQUF5QjtZQUNGLFFBQTdCLE1BQU0sRUFBRSxLQUFLLEdBQWtCO1lBQ0YsUUFBN0IsTUFBTSxFQUFFLGFBQXVCO1lBQ0YsUUFBN0IsTUFBTSxVQUFVLEdBQWU7WUFDRixRQUE3QixPQUFPLGlCQUFpQixFQUFFLElBQUs7WUFFL0IsT0FBTyxPQUFPOzs7O1lBSWQsUUFBUSxPQUFPO1lBQ2YsT0FBTyxRQUFPLFFBQVEsVUFBVSxFQUFFLGFBQWE7WUFFL0MsT0FBTSxJQUFJLEtBQUssUUFBUSxJQUFJLEdBQUcsRUFBRSxHQUFHLElBQUksUUFBUSxFQUFFLEVBQUUsR0FBRyxJQUFJLEtBQUssU0FBUyxNQUFNLEVBQUUsR0FDMUUsT0FBTyxNQUFNLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLEtBQ2pELFdBQVcsRUFBRSxLQUFJLEtBQUssRUFBRSxPQUFPLGtCQUFrQixJQUFJLEVBQUU7WUFFdkMsUUFBdEIsTUFBTSxFQUFFLEtBQUssR0FBVztZQUNGLFFBQXRCLE1BQU0sRUFBRSxhQUFnQjtZQUNGLFFBQXRCLE1BQU0sYUFBa0I7WUFDRixRQUF0QixPQUFPLFNBQVMsR0FBRyxHQUFLO1lBQ0YsUUFBdEIsT0FBTyxTQUFTLEdBQUcsR0FBSztZQUNGLFFBQXRCLE9BQU8sU0FBUyxHQUFHLEdBQUs7WUFFeEIsT0FBTyxPQUFPOzs7Ozs7O1lBTWQsT0FBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksS0FBSyxTQUFTLEtBQUssS0FDdEMsT0FBTyxNQUFNLE1BQU0sYUFDbkI7O3VCQUFTLFdBQVcsRUFBRSxFQUFFLEVBQUU7O1lBRVksUUFBNUMsT0FBTyxTQUFTLEtBQUcsRUFBRSxHQUFHLFNBQVMsV0FBYTtZQUNILFFBQTNDLE9BQU8sU0FBUyxLQUFHLEVBQUUsR0FBd0I7WUFDRCxRQUE1QyxPQUFPLFNBQVMsS0FBRyxFQUFFLEdBQUcsU0FBUyxXQUFhO1lBQ0gsUUFBM0MsT0FBTyxTQUFTLEtBQUcsRUFBRSxHQUF3QjtZQUNGLFFBQTNDLE9BQU8sU0FBUyxLQUFHLEdBQUcsR0FBdUI7Ozs7WUFJN0MsT0FBTSxJQUFJLE9BQU8sUUFBUSxFQUFFLEVBQUUsR0FBRyxJQUFJLEtBQUssU0FBUyxJQUFJLEVBQUUsR0FBRyxLQUFLLEtBQzFELE9BQU87WUFFYixRQUFRLE9BQU8sT0FBTyxLQUFHLEdBQUc7WUFFNUIsT0FBTSxJQUFJLE9BQU8sS0FBSyxLQUFLOzt1QkFBUyxXQUFXLEVBQUUsRUFBRSxFQUFFLElBQUk7O1lBRWxDLFFBQXZCLE9BQU8sT0FBTyxLQUFHLEdBQUcsR0FBSzs7OztZQUl6QixPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBSSxLQUFLLFNBQVMsSUFBSSxFQUFFLEdBQUcsS0FBSyxLQUMvQyxPQUFPLGFBQ1A7O2dCQUFTLFdBQVcsRUFBRSxFQUFFLEVBQUUsSUFBSTt1QkFBSyxNQUFNLE9BQU8sRUFBRSxHQUFHLEdBQUcsRUFBRSxFQUFFOztZQUUzQyxRQUF2QixPQUFPLE9BQU8sS0FBRyxFQUFFLElBQU8sSUFBSSxJQUFJO1lBQ1gsUUFBdkIsT0FBTyxPQUFPLEtBQUcsR0FBRyxJQUFNLElBQUksRUFBRTtZQUNULFFBQXZCLE9BQU8sT0FBTyxLQUFHLEdBQUcsSUFBTSxJQUFJLEVBQUU7Ozs7WUFJaEMsT0FBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksS0FBSyxTQUFTLEtBQUssS0FDdEMsT0FBTyxNQUFNLE1BQU0sYUFDbkI7O3VCQUFTLFdBQVcsRUFBRSxFQUFFLEVBQUU7O1lBRUgsUUFBN0IsT0FBTyxnQkFBZ0IsRUFBRSxJQUFNO1lBQ0YsUUFBN0IsT0FBTyxnQkFBZ0IsRUFBRSxJQUFNO1lBQ0YsUUFBN0IsT0FBTyxnQkFBZ0IsRUFBRSxJQUFNO1lBQ0YsUUFBN0IsT0FBTyxnQkFBZ0IsRUFBRSxJQUFNO1lBQ0YsUUFBN0IsT0FBTyxnQkFBZ0IsRUFBRSxJQUFNO1lBRUEsUUFBL0IsT0FBTyxtQkFBbUIsRUFBRSxLQUFNLEVBQUU7WUFDTCxRQUEvQixPQUFPLG1CQUFtQixFQUFFLEtBQU0sRUFBRTtZQUVwQyxPQUFNLEtBQUssS0FBSyxXQUFXLEVBQUU7WUFFTixRQUF2QixPQUFPLEVBQUUsR0FBRyxLQUFHLEdBQUcsS0FBTztZQUV6QixPQUFNLEtBQUssS0FBSyxXQUFXLEVBQUU7WUFFTixRQUF2QixPQUFPLEVBQUUsR0FBRyxLQUFHLEdBQUcsS0FBTzs7OztZQUl6QixPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBSSxLQUFLLFNBQVMsS0FBSyxLQUN0QyxPQUFPLE1BQU0sTUFBTSxhQUNuQjs7Z0JBQVMsV0FBVyxFQUFFLEVBQUUsRUFBRTtnQkFBTyxNQUFNLGNBQWMsRUFBRTt1QkFBSyxNQUFNLE9BQU87O1lBRW5DLFFBQTVDLE9BQU8sU0FBUyxLQUFHLEVBQUUsR0FBRyxTQUFTLFdBQWE7WUFDRixRQUE1QyxPQUFPLFNBQVMsS0FBRyxFQUFFLEdBQUcsU0FBUyxXQUFhOzs7O1lBSTlDLE9BQU0sUUFBUSxFQUFFLEVBQUUsR0FBRyxHQUFHLEtBQUssU0FBUyxLQUFLLEtBQ3JDLE9BQU8sU0FBUyxLQUFLLFFBQ3JCLFdBQVcsRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLEtBQUksS0FBSztZQUVqQixRQUF2QixPQUFPLEVBQUUsR0FBRyxLQUFHLEdBQUcsS0FBTztZQUNGLFFBQXZCLE9BQU8sRUFBRSxHQUFHLEtBQUcsR0FBRyxLQUFPO1lBQ0YsUUFBdkIsT0FBTyxFQUFFLEdBQUcsS0FBRyxHQUFHLEtBQU87WUFDRixRQUF2QixPQUFPLEVBQUUsR0FBRyxLQUFHLEdBQUcsS0FBTztZQUNGLFFBQXZCLE9BQU8sRUFBRSxHQUFHLEtBQUcsR0FBRyxLQUFPOzs7O1lBSXpCLE9BQU0sUUFBUSxFQUFFLEVBQUUsR0FBRyxJQUFJLEtBQUssU0FBUyxLQUFLLEtBQ3RDLE9BQU8sTUFBTSxNQUFNLGFBQ25COzt1QkFBUyxXQUFXLEVBQUUsRUFBRSxFQUFFLElBQUksRUFBRTs7WUFFaEIsUUFBdEIsT0FBTyxPQUFPLEtBQUcsRUFBRSxHQUFLLE9BQU8sTUFBTSxVQUFVO1lBQ3pCLFFBQXRCLE9BQU8sT0FBTyxLQUFHLEVBQUUsR0FBSyxPQUFPLE1BQU0sVUFBVTs7OztZQUkvQyxPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBSSxLQUFLLFNBQVMsS0FBSyxLQUN0QyxPQUFPLFdBQVcsTUFBTSxhQUN4Qjs7dUJBQVMsV0FBVyxFQUFFLEVBQUUsRUFBRTs7WUFFSixRQUE1QixPQUFPLE1BQU0sU0FBUyxFQUFFLEdBQU07WUFDRixRQUE1QixPQUFPLE1BQU0sU0FBUyxFQUFFLEdBQU07WUFDRixRQUE1QixPQUFPLE1BQU0sU0FBUyxFQUFFLEdBQU07WUFDRixRQUE1QixPQUFPLE1BQU0sU0FBUyxFQUFFLEdBQU07WUFDRixRQUE1QixPQUFPLE1BQU0sU0FBUyxFQUFFLEdBQU07WUFDRixRQUE1QixPQUFPLE1BQU0sU0FBUyxFQUFFLEdBQU07WUFDRixRQUE1QixPQUFPLE1BQU0sU0FBUyxHQUFHLEdBQUs7WUFDRixRQUE1QixPQUFPLE1BQU0sU0FBUyxFQUFFLEdBQU07Ozs7WUFJOUIsT0FBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksS0FBSyxTQUFTLEtBQUssS0FDdEMsT0FBTyxhQUNQOzt1QkFBUyxXQUFXLEVBQUUsRUFBRSxFQUFFLElBQUk7O1lBRXBDLE9BQU0sV0FBVyxFQUFFO1lBQ3dCLFFBQTNDLE9BQU8sU0FBUywyQkFBNkI7WUFFN0MsT0FBTSxXQUFXLEVBQUU7WUFDd0IsUUFBM0MsT0FBTyxTQUFTLDJCQUE2QjtZQUU3QyxPQUFNLFdBQVcsRUFBRTtZQUN3QixRQUEzQyxPQUFPLFNBQVMsMkJBQTZCO1lBRTdDLE9BQU0sV0FBVyxFQUFFO1lBQ3dCLFFBQTNDLE9BQU8sU0FBUywyQkFBNkI7Ozs7OztnQkFNekMsT0FBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksS0FBSyxTQUFTLEtBQUssS0FDdEMsT0FBTyxXQUFXLE1BQU0sYUFDeEI7O29CQUFTLFdBQVcsRUFBRSxFQUFFLEVBQUU7MkJBQU8sTUFBTSxhQUFhLEVBQUU7O2dCQUU1RCxTQUFTO2dCQUVULE9BQU0sS0FBSyxLQUFLOzsyQkFBUyxNQUFNLGdCQUFnQixFQUFFLEVBQUUsRUFBRTs7Z0JBRXpDLFFBQVosWUFBYzs7OztnQkFJZCxPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBSSxLQUFLLFNBQVMsS0FBSyxLQUN0QyxPQUFPLFdBQVcsTUFBTSxhQUN4Qjs7b0JBQVMsV0FBVyxFQUFFLEVBQUUsRUFBRTsyQkFBTyxNQUFNLGFBQWEsRUFBRTs7Z0JBRTVELFNBQVM7Z0JBRVQsT0FBTSxLQUFLLEtBQUs7OzJCQUFTLE1BQU0sT0FBTyxFQUFFLEdBQUcsR0FBRyxFQUFFLEVBQUU7O2dCQUV0QyxRQUFaLFlBQWM7Ozs7Z0JBSWQsT0FBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksS0FBSyxTQUFTLEtBQUssS0FDdEMsT0FBTyxXQUFXLE1BQU0sYUFDeEI7O29CQUFTLFdBQVcsRUFBRSxFQUFFLEVBQUU7MkJBQU8sTUFBTSxhQUFhLEVBQUU7O2dCQUU1RCxTQUFTO2dCQUVULE9BQU0sS0FBSyxLQUFLLEtBQUssRUFBRSxFQUFFLEVBQUU7Z0JBRWYsUUFBWixZQUFjOzs7O2dCQUlkLE9BQU0sUUFBUSxFQUFFLEVBQUUsR0FBRyxJQUFJLEtBQUssU0FBUyxLQUFLLEtBQ3RDLE9BQU8sV0FBVyxNQUFNLGFBQ3hCOztvQkFBUyxXQUFXLEVBQUUsRUFBRSxFQUFFOzJCQUFPLE1BQU0sYUFBYSxFQUFFOztnQkFFNUQsU0FBUztnQkFFVCxPQUFNLEtBQUssS0FBSzs7MkJBQVMsTUFBTSxNQUFNLGNBQWMsRUFBRSxFQUFFLEVBQUU7O2dCQUU3QyxRQUFaLFlBQWM7Ozs7Ozs7Z0JBTWQsT0FBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksS0FBSyxTQUFTLEtBQUssS0FBSyxPQUFPLE9BQU8sUUFDekQ7O29CQUFTLE1BQU0sYUFBYSxFQUFFO29CQUFPLE1BQU0sV0FBVztvQkFBSyxNQUFNLGdCQUFnQixFQUFFLEVBQUUsRUFBRTsyQkFBTyxNQUFNLGFBQWEsRUFBRTs7Z0JBRW5HLFFBQXRCLE9BQU8sT0FBTyxLQUFHLEVBQUUsR0FBSyxPQUFPLE1BQU0sVUFBVTtnQkFDekIsUUFBdEIsT0FBTyxPQUFPLEtBQUcsRUFBRSxHQUFLLE9BQU8sTUFBTSxVQUFVO2dCQUN6QixRQUF0QixPQUFPLE9BQU8sS0FBRyxFQUFFLEdBQUssT0FBTyxNQUFNLFVBQVU7Z0JBQ3pCLFFBQXRCLE9BQU8sT0FBTyxLQUFHLEVBQUUsR0FBSyxPQUFPLE1BQU07Ozs7Z0JBSXJDLE9BQU0sUUFBUSxFQUFFLEVBQUUsR0FBRyxJQUFJLEtBQUssU0FBUyxLQUFLLEtBQUssT0FBTyxPQUFPLFFBQ3pEOztvQkFBUyxNQUFNLGFBQWEsRUFBRTtvQkFBTyxNQUFNLFdBQVc7b0JBQUssTUFBTSxPQUFPLEVBQUUsR0FBRyxHQUFHLEVBQUUsRUFBRTsyQkFBYyxNQUFNLGFBQWEsRUFBRTs7Z0JBRXZHLFFBQXRCLE9BQU8sT0FBTyxLQUFHLEVBQUUsSUFBTSxFQUFFLElBQUk7Z0JBQ1QsUUFBdEIsT0FBTyxPQUFPLEtBQUcsRUFBRSxJQUFNLEVBQUUsSUFBSTtnQkFDVCxRQUF0QixPQUFPLE9BQU8sS0FBRyxFQUFFLElBQU0sRUFBRSxJQUFJO2dCQUNULFFBQXRCLE9BQU8sT0FBTyxLQUFHLEVBQUUsR0FBSyxPQUFPLE1BQU07Ozs7Z0JBSXJDLE9BQU0sUUFBUSxFQUFFLEVBQUUsR0FBRyxJQUFJLEtBQUssU0FBUyxLQUFLLEtBQUssT0FBTyxPQUFPLFFBQ3pEOztvQkFBUyxNQUFNLGFBQWEsRUFBRTtvQkFBTyxNQUFNLFdBQVc7b0JBQUssTUFBTSxPQUFPLEVBQUUsR0FBRyxHQUFHLEVBQUUsRUFBRTsyQkFBYyxNQUFNLGFBQWEsRUFBRTs7Z0JBRXZHLFFBQXRCLE9BQU8sT0FBTyxLQUFHLEVBQUUsSUFBTSxJQUFJLEVBQUU7Z0JBQ1QsUUFBdEIsT0FBTyxPQUFPLEtBQUcsRUFBRSxJQUFNLElBQUksRUFBRTtnQkFDVCxRQUF0QixPQUFPLE9BQU8sS0FBRyxFQUFFLElBQU0sSUFBSSxFQUFFO2dCQUNULFFBQXRCLE9BQU8sT0FBTyxLQUFHLEVBQUUsSUFBTSxJQUFJLEVBQUU7Ozs7Z0JBSS9CLE9BQU0sUUFBUSxFQUFFLEVBQUUsR0FBRyxJQUFJLEtBQUssU0FBUyxLQUFLLEtBQUssT0FBTyxPQUFPLFFBQ3pEOztvQkFBUyxNQUFNLGFBQWEsRUFBRTtvQkFBTyxNQUFNLFdBQVc7b0JBQUssTUFBTSxhQUFhLEVBQUU7MkJBQU8sTUFBTSxNQUFNLGNBQWMsRUFBRSxFQUFFLEVBQUU7O2dCQUV2RyxRQUF0QixPQUFPLE9BQU8sS0FBRyxFQUFFLEdBQUssT0FBTyxNQUFNO2dCQUNmLFFBQXRCLE9BQU8sT0FBTyxLQUFHLEVBQUUsR0FBSyxPQUFPLE1BQU07Z0JBQ2YsUUFBdEIsT0FBTyxPQUFPLEtBQUcsRUFBRSxHQUFLLE9BQU8sTUFBTTs7Ozs7OztnQkFNckMsT0FBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksS0FBSyxTQUFTLEtBQUssS0FDdEMsT0FBTyxJQUFJLElBQUksSUFBSSxhQUNuQjs7b0JBQVMsV0FBVyxFQUFFLEVBQUUsRUFBRSxJQUFJLEVBQUU7MkJBQVMsTUFBTSxhQUFhLEVBQUU7O2dCQUU5QyxRQUF0QixPQUFPLE9BQU8sS0FBRyxFQUFFLEdBQUssT0FBTyxNQUFNLFVBQVU7Z0JBQ3pCLFFBQXRCLE9BQU8sT0FBTyxLQUFHLEVBQUUsR0FBSyxPQUFPLE1BQU0sVUFBVTtnQkFDekIsUUFBdEIsT0FBTyxPQUFPLEtBQUcsRUFBRSxHQUFLLE9BQU8sTUFBTSxVQUFVOzs7O2dCQUkvQyxPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBSSxLQUFLLFNBQVMsS0FBSyxLQUN0QyxPQUFPLElBQUksSUFBSSxJQUFJLGFBQ25COztvQkFBUyxXQUFXLEVBQUUsRUFBRSxFQUFFO29CQUFPLE1BQU0sYUFBYSxFQUFFOzJCQUFPLE1BQU0sT0FBTyxFQUFFLEdBQUcsR0FBRyxFQUFFLEVBQUU7O2dCQUV0RSxRQUF0QixPQUFPLE9BQU8sS0FBRyxFQUFFLElBQU0sRUFBRSxJQUFJO2dCQUNULFFBQXRCLE9BQU8sT0FBTyxLQUFHLEVBQUUsSUFBTSxFQUFFLElBQUk7Z0JBQ1QsUUFBdEIsT0FBTyxPQUFPLEtBQUcsRUFBRSxJQUFNLEVBQUUsSUFBSTtnQkFDVCxRQUF0QixPQUFPLE9BQU8sS0FBRyxFQUFFLElBQU0sRUFBRSxJQUFJO2dCQUNULFFBQXRCLE9BQU8sT0FBTyxLQUFHLEVBQUUsSUFBTSxFQUFFLElBQUk7Ozs7Z0JBSS9CLE9BQU0sUUFBUSxFQUFFLEVBQUUsR0FBRyxJQUFJLEtBQUssU0FBUyxLQUFLLEtBQ3RDLE9BQU8sSUFBSSxJQUFJLElBQUksYUFDbkI7O29CQUFTLFdBQVcsRUFBRSxFQUFFLEVBQUU7b0JBQU8sTUFBTSxhQUFhLEVBQUU7MkJBQU8sTUFBTSxNQUFNLGNBQWMsRUFBRSxFQUFFLEVBQUU7O2dCQUU3RSxRQUF0QixPQUFPLE9BQU8sS0FBRyxFQUFFLEdBQUssT0FBTyxNQUFNO2dCQUNmLFFBQXRCLE9BQU8sT0FBTyxLQUFHLEVBQUUsR0FBSyxPQUFPLE1BQU07Z0JBQ2YsUUFBdEIsT0FBTyxPQUFPLEtBQUcsRUFBRSxHQUFLLE9BQU8sTUFBTTtnQkFDZixRQUF0QixPQUFPLE9BQU8sS0FBRyxFQUFFLEdBQUssT0FBTyxNQUFNIn0=
//# sourceURL=../../../kode/ked/test/scale.kode
