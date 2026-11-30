var toExport = {}
var _k_ = {empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var bx, by, cx, editor, frame, gx, i, ked, placedAt, placements, rect, saved, scale, second, state, w, xx, yy

import kxk from "../../kxk.js"
let kseg = kxk.kseg

import theme from "../theme/theme.js"

import harness from "../util/harness.js"
import config from "../util/config.js"

import vterm from "../view/screen/vterm.js"

import squares from "../util/img/squares.js"

ked = await harness.ked()
editor = ked.editor
state = editor.state
gx = editor.cells.x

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
        editor.setup({ext:'md',scales:{md:{h1:3,h2:2}},lines:['# One','## Two','### Three','#### Four','text']})
        compare(state.lineHeight(0),3)
        compare(state.lineHeight(1),2)
        compare(state.lineHeight(2),1)
        compare(state.lineHeight(3),1)
        compare(state.lineHeight(4),1)
    })
    await section("headings in other files keep their size", async function ()
    {
        editor.setup({ext:'kode',lines:['# One','## Two']})
        compare(state.lineHeight(0),1)
        compare(state.lineHeight(1),1)
    })
    await section("the configured scales change or disable the scaling", async function ()
    {
        editor.setup({ext:'md',lines:['# one','## two','### three','#### four','##### five']})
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
    await section("the row map counts the scaled row of every line", async function ()
    {
        editor.setup({ext:'md',scales:{md:{h1:3,h2:2}},lines:['# One','a','## Two','b']})
        compare(state.rowOfLine(0),0)
        compare(state.rowOfLine(1),3)
        compare(state.rowOfLine(2),4)
        compare(state.rowOfLine(3),6)
    })
    await section("the row map finds the line at a row", async function ()
    {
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
        editor.setup({lines:['a','b','c','d','e','f'],view:[0,4]})
        compare(state.rowOfLine(4),0)
        compare(state.rowOfLine(3),-1)
        compare(state.rowOfLine(1),-3)
    })
    await section("highlights and cursors above the view", async function ()
    {
        editor.setup({layout:[0,0,49,10],lines:(function () { var r_a_ = []; for (i = 0; i < 20; i++)  { r_a_.push((`line ${i}`))  } return r_a_ }).bind(this)(),view:[0,8],hl:[[0,4,4,4],[0,10,4,10]],init:true})
        compare(ked.screen.get_bg(gx,2),theme.highlight.bg)
        compare(ked.screen.get_bg(gx,4),theme.editor.bg)
        editor.setup({view:[0,8],cursors:[[[0,10],[0,4]],{adjust:false}],init:true})
        compare(editor.isCursorVisible([0,4]),false)
        compare(editor.isCursorVisible([0,10]),true)
        compare((!_k_.empty(ked.screen.c[4][gx].mark)),false)
        compare(ked.screen.c[2][gx].mark,'multi')
    })
    await section("a cell position maps to a logical position", async function ()
    {
        editor.setup({ext:'md',scales:{md:{h1:3,h2:2}},lines:['# One','a','## Two'],view:[0,0]})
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
    await section("a heading is drawn in a block of cells", async function ()
    {
        editor.setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,49,10],lines:['# One','a','## Two','b'],init:true})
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
        editor.mapscr.hide()
        editor.setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,20,6],lines:['# abc'],init:true})
        compare(editor.cells.cols,15)
        compare(ked.screen.get_char(gx + 12,0),ked.screen.scaled_char('c',3,1))
        editor.layout(0,0,19,6)
        ked.screen.init()
        editor.draw()
        compare(editor.cells.cols,14)
        compare(ked.screen.get_char(gx + 12,0),' ')
    })
    await section("the cursor sits on the scaled line", async function ()
    {
        editor.setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,49,10],lines:['# One','## Two','text'],mc:[0,1],init:true})
        compare(ked.screen.c[3][gx].mark,'main')
    })
    await section("horizontal scrolling", async function ()
    {
        editor.mapscr.hide()
        editor.setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8],lines:['# abc','abc'],view:[0,0],init:true})
        compare(editor.cells.cols,20)
        compare(ked.screen.get_char(gx + 6,0),ked.screen.scaled_char('a',3,1))
        compare(ked.screen.get_char(gx + 1,3),'b')
        state.setView([1,0])
        ked.screen.init()
        editor.draw()
        compare(ked.screen.get_char(gx + 5,0),ked.screen.scaled_char('a',3,1))
        compare(ked.screen.get_char(gx,3),'b')
        compare(state.posForCell(0,0),[0,0])
        compare(state.posForCell(5,0),[2,0])
        state.setCursors([[2,0]],{main:0,adjust:false})
        ked.screen.init()
        editor.draw()
        compare(ked.screen.c[0][gx + 5].mark,'main')
        compare(editor.isCursorVisible([2,0]),true)
        state.setView([0,0])
        state.setMainCursor(10,0)
        state.adjustViewForMainCursor()
        compare(state.s.view[0],10)
    })
    await section("the block rectangle of the previous frame is erased", async function ()
    {
        editor.mapscr.hide()
        editor.setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,8],lines:['# big','a','b','c','d','e','f','g','h'],view:[0,0],init:true})
        frame = ked.screen.renderString()
        compare(frame.startsWith('\x1b[H'),true)
        state.scrollView('down')
        ked.screen.init()
        editor.draw()
        second = ked.screen.renderString()
        compare(second.startsWith(`\x1b[1;${gx + 1}H\x1b[15X\x1b[2;${gx + 1}H\x1b[15X\x1b[3;${gx + 1}H\x1b[15X\x1b[H`),true)
    })
    await section("completion is placed and highlighted on normal lines", async function ()
    {
        editor.setup({ext:'kode',layout:[0,0,45,12],lines:['funky1 = 1','funky2 = 2','fun'],mc:[3,2],func:(function ()
        {
            return editor.complete.complete()
        }),init:true})
        compare(editor.complete.posForCursor([3,2]),[3,2])
        compare(ked.screen.row(2).slice(gx,gx + 6),'funky1')
        compare(ked.screen.row(4).includes('funky1'),true)
        compare(ked.screen.row(5).includes('funky2'),true)
        compare(ked.screen.get_bg(gx + 4,2),theme.selection.span)
        compare(ked.screen.get_bg(gx + 5,2),theme.selection.span)
    })
    await section("completion", async function ()
    {
        global.ked_ttio = ked.screen.t
        editor.complete.hide()
        state.loadLines(['funky1 = 1','funky2 = 2','fun'])
        compare(editor.complete.chunksForLines(state.s.lines),['funky1','=','1','funky2','=','2','fun'])
        state.setMainCursor(10,0)
        state.insert(' funky3')
        compare(kseg.str(state.s.lines[0]),'funky1 = 1 funky3')
        compare(editor.complete.chunksForLines(state.s.lines),['funky1','=','1','funky3','funky2','=','2','fun'])
        state.loadLines(['funky1 = 1','funky2 = 2','fun'])
        state.setMainCursor(3,2)
        editor.complete.complete()
        compare(editor.complete.words,['funky1','funky2'])
        state.setMainCursor(10,0)
        state.insert(' funky3')
        state.setMainCursor(3,2)
        editor.complete.complete()
        compare(editor.complete.words,['funky1','funky2','funky3'])
        editor.complete.hide()
        editor.setup({ext:'kode',lines:['funky1 = 1','funky2 = 2','f'],mc:[1,2],func:(function ()
        {
            return editor.complete.complete()
        }),init:true})
        ked.screen.t.removeImgs()
        compare(placedAt(gx,3),true)
        compare(placedAt(gx,6),true)
        editor.complete.hide()
        editor.setup({ext:'kode',layout:[0,0,25,12],lines:['funky1 = 1','funky2 = 2','...........funky'],mc:[16,2],func:(function ()
        {
            return editor.complete.complete()
        }),init:true})
        ked.screen.t.removeImgs()
        compare(placedAt(gx + 9,3),true)
        compare(placedAt(gx + 8,3),false)
        compare(placedAt(gx + 19,3),true)
        editor.complete.hide()
        editor.setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,45,14],lines:['# fu','','funky1 = 1','funky2 = 2'],mc:[4,0],func:(function ()
        {
            return editor.complete.complete()
        }),init:true})
        ked.screen.t.removeImgs()
        compare(state.lineHeight(0),3)
        compare(placements().filter(function (img)
        {
            return _k_.in(img.y,[1,2])
        }).length,0)
        compare(placedAt(gx + 8,3),true)
        compare(placedAt(gx + 8,6),true)
    })
    await section("a popup over a scaled line erases the block under it", async function ()
    {
        editor.complete.hide()
        editor.setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,45,12],lines:['fu','# funky1','# funky2'],mc:[2,0],func:(function ()
        {
            return editor.complete.complete()
        }),init:true})
        compare(ked.screen.renderString().startsWith(`\x1b[2;${gx + 1}H\x1b[11X`),true)
        compare(ked.screen.get_char(gx + 11,1),' ')
    })
    await section("a cleared rectangle never leaves half a block", async function ()
    {
        var list = [2,6,10,14,18]
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            cx = list[_b_]
            editor.complete.hide()
            editor.setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,45,12],lines:['fu  fu  fu  fu  fu','# funky1','# funky2'],mc:[cx,0],func:(function ()
            {
                return editor.complete.complete()
            }),init:true})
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
        editor.setup({ext:'md',scales:{md:{h1:3,h2:2}},lines:['# a','b','## c','d']})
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
        editor.mapscr.hide()
        editor.setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,3],lines:['# a','b','## c','d'],view:[0,0]})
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
        editor.mapscr.hide()
        editor.setup({ext:'md',scales:{md:{h1:3,h2:2}},layout:[0,0,25,3],lines:['# abc','a','b','c'],view:[0,0]})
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
        editor.mapscr.hide()
        editor.setup({layout:[0,0,45,20]})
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
}
toExport["scale"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NhbGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc2NhbGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVc7O09BQ0EsWUFBZDs7T0FDYyxjQUFkO09BQXNCLGFBQXRCOztPQUNjLFlBQVI7O09BQ1EsY0FBQTs7QUFFckIsWUFBUSxRQUFRO0FBRWhCLFNBQVMsSUFBSTtBQUNiLFFBQVMsT0FBTztBQUNoQixLQUFTLE9BQU8sTUFBTTs7QUFFdEI7O2VBQW9CLE1BQU0sSUFBSSxPQUFPLEVBQUUsT0FBTyxJQUFJLE9BQU8sRUFBRSxRQUFRLEtBQUssSUFBSSxPQUFPLEVBQUUsV0FBVzs7O0FBQ2hHLHFCQUFhLEdBQUU7O1dBQUssYUFBYSxlQUFNOztlQUFRLElBQUksTUFBSyxLQUFNLElBQUksTUFBSzs7Ozs7OztRQU0vRCxPQUFPLE9BQU0sSUFBSSxLQUFLLFFBQVEsSUFBSSxHQUFHLEVBQUUsR0FBRyxJQUFJLE9BQU8sUUFBUSxTQUFTLFlBQVksWUFBWTtRQUUzRSxRQUFuQixNQUFNLFdBQVcsR0FBSTtRQUNGLFFBQW5CLE1BQU0sV0FBVyxHQUFJO1FBQ0YsUUFBbkIsTUFBTSxXQUFXLEdBQUk7UUFDRixRQUFuQixNQUFNLFdBQVcsR0FBSTtRQUNGLFFBQW5CLE1BQU0sV0FBVyxHQUFJOzs7O1FBSXJCLE9BQU8sT0FBTSxJQUFJLE9BQU8sT0FBTyxRQUFRO1FBRXBCLFFBQW5CLE1BQU0sV0FBVyxHQUFJO1FBQ0YsUUFBbkIsTUFBTSxXQUFXLEdBQUk7Ozs7UUFJckIsT0FBTyxPQUFNLElBQUksS0FBSyxPQUFPLFFBQVEsU0FBUyxZQUFZLFlBQVk7UUFFdEUsTUFBTSxhQUFhLE9BQU8sS0FBSyxJQUFJLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHO1FBRXZDLFFBQW5CLE1BQU0sV0FBVyxHQUFJO1FBQ0YsUUFBbkIsTUFBTSxXQUFXLEdBQUk7UUFDRixRQUFuQixNQUFNLFdBQVcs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
//# sourceURL=../../../kode/ked/test/scale.kode
