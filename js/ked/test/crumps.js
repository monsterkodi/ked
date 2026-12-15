var toExport = {}
var actions, c, count, differ, draw, f, history, items, L, mk, R, row, sent

import kseg from "../../kxk/kseg.js"

import harness from "../util/harness.js"

import crumps from "../view/base/crumps.js"
import bubbles from "../view/base/bubbles.js"

import differfile from "../view/menu/differfile.js"
import searcherfile from "../view/menu/searcherfile.js"

import theme from "../theme/theme.js"
import icons from "../theme/icons.js"

L = bubbles.LEFT
R = bubbles.RIGHT
count = 0

mk = function (path, opt = {})
{
    var c

    ked.screen.init()
    c = new crumps(ked.screen,`test_crumps_${count++}`)
    c.setColor('empty',[3,3,3])
    c.omitDir = opt.omitDir
    c.dirOnly = opt.dirOnly
    c.limit = opt.limit
    c.base = opt.base
    c.fileStyle = opt.fileStyle
    c.set(path,opt.set)
    return c
}

draw = function (c, w = 40)
{
    c.layout(0,0,w,1)
    c.draw()
    return ked.screen.row(0)
}

actions = function (c)
{
    var sent

    sent = []
    c.on('action',function (...args)
    {
        return sent.push(args)
    })
    return sent
}
toExport["crumps"] = async function ()
{
    await section("dirs and file", async function ()
    {
        c = mk('a/bb/f.txt')
        compare(c.want(),14)
        compare(c.min(),11)
        row = draw(c)
        compare(c.crumbs.cells.x,0)
        compare(c.crumbs.cells.cols,7)
        compare(c.bubble.cells.x,7)
        compare(c.bubble.cells.cols,7)
        compare(c.used(),14)
        compare((row.indexOf('a') < row.indexOf('bb') && row.indexOf('bb') < row.indexOf('f.txt')),true)
    })
    await section("dir only and file only", async function ()
    {
        c = mk('a/bb',{dirOnly:true})
        compare(c.want(),7)
        draw(c)
        compare(c.bubble.cells.cols,0)
        compare(c.crumbs.cells.cols,7)
        c = mk('a/bb/f.txt',{omitDir:true})
        compare(c.want(),7)
        row = draw(c)
        compare(c.crumbs.cells.cols,0)
        compare(c.bubble.cells.x,0)
        compare(row.includes('bb'),false)
        compare(row.includes('f.txt'),true)
    })
    await section("label replaces the file name", async function ()
    {
        c = mk('a/b',{set:{label:'message'}})
        draw(c)
        compare(c.bubble.item.tilde,'message')
    })
    await section("ext and dir options", async function ()
    {
        c = mk('first',{omitDir:true,fileStyle:'row',set:{ext:'msg'}})
        compare(c.fileText(),`${icons.msg} first`)
        compare(c.textWidth(),7)
        compare(c.extraWidth(),2)
        c.setIcon('file','●',[1,2,3])
        compare(c.extraWidth(),4)
        c.setLimit(4)
        compare(c.want(),8)
        draw(c)
        compare(c.bubble.item.tilde.startsWith(`${icons.msg} f…`),true)
        c = mk('/ignored',{set:{dir:'x/y',label:'diff'}})
        compare(c.dirs,['x','y'])
        compare(c.want(),3 + 3 + 6)
        draw(c)
        compare(c.bubble.item.tilde,'diff')
    })
    await section("rule fills the rest of the row", async function ()
    {
        c = mk('a/bb/f.txt')
        c.setColor('rule',[7,7,7])
        row = draw(c,30)
        compare(row.split('─').length - 1,16)
        compare(ked.screen.get_fg(29,0),[7,7,7])
        c = mk('a/bb/f.txt')
        row = draw(c,30)
        compare(row.includes('─'),false)
    })
    await section("icons", async function ()
    {
        c = mk('a/bb/f.txt')
        c.setIcon('front','●',[1,2,3])
        compare(c.want(),16)
        row = draw(c)
        compare(row.slice(0, 2),'● ')
        compare(ked.screen.get_fg(0,0),[1,2,3])
        compare(c.crumbs.cells.x,2)
        c.setIcon('file','+',[4,5,6])
        compare(c.want(),18)
        row = draw(c)
        compare(c.bubble.item.tilde,'f.txt +')
        compare(c.bubble.cells.cols,9)
        compare(ked.screen.get_fg(c.bubble.cells.x + 7,0),[4,5,6])
        c.setIcon('front',null)
        c.setIcon('file',null)
        compare(c.want(),14)
    })
    await section("shrinking drops leading dirs", async function ()
    {
        c = mk('aaaa/bbbb/cc/f.txt')
        compare(c.want(),6 + 6 + 4 + 7)
        compare(c.min(),4 + 7)
        draw(c,12)
        compare(c.crumbs.cells.cols,4)
        compare(c.crumbs.path,'cc')
        compare(c.bubble.cells.x,4)
        draw(c,17)
        compare(c.crumbs.path,'bbbb/cc')
        draw(c,40)
        compare(c.crumbs.path,'aaaa/bbbb/cc')
    })
    await section("padLast fills the width of dir crumps", async function ()
    {
        c = mk('a/bb',{dirOnly:true})
        c.padLast = true
        row = draw(c,20)
        compare(c.crumbs.cells.cols,20)
        compare(row.length,20)
        c = mk('a/bb',{dirOnly:true})
        row = draw(c,20)
        compare(c.crumbs.cells.cols,7)
    })
    await section("limiting shortens the file name", async function ()
    {
        c = mk('a/long-name.txt')
        draw(c,6)
        compare(c.bubble.item.tilde,'lon…')
        compare(c.bubble.cells.cols,6)
        compare(c.crumbs.cells.cols,0)
        c = mk('a/long-name.txt',{limit:5})
        draw(c,40)
        compare(c.bubble.item.tilde,'long…')
        compare(c.want(),3 + 7)
    })
    await section("actions carry the path of the part", async function ()
    {
        c = mk('src/a/f.kode',{base:'/root'})
        sent = actions(c)
        c.crumbs.hoverIndex = 1
        c.onCrumbsAction('click','src/a',{})
        c.onBubbleAction('click',{})
        compare(sent,[['dir','/root/src/a',{}],['file','/root/src/a/f.kode']])
        c = mk('/x/y/f.kode')
        sent = actions(c)
        c.crumbs.hoverIndex = 1
        c.onCrumbsAction('click','y',{})
        compare(sent[0][1],'/x/y')
        c = mk('~/x/f.kode')
        sent = actions(c)
        c.crumbs.hoverIndex = 0
        c.onCrumbsAction('click','~',{})
        compare(sent[0][1],'~')
    })
    await section("shrunken crumbs keep their real index", async function ()
    {
        c = mk('aaaa/bbbb/cc/f.txt')
        sent = actions(c)
        draw(c,12)
        c.crumbs.hoverIndex = 0
        c.onCrumbsAction('click','cc',{})
        compare(sent[0][1],'aaaa/bbbb/cc')
    })
    await section("the cursor column lights up a part", async function ()
    {
        c = mk('a/bb/f.txt')
        draw(c)
        c.setCursorCol(0)
        draw(c)
        compare(c.crumbs.hoverIndex,0)
        compare(c.bubble.hover,false)
        c.setCursorCol(4)
        draw(c)
        compare(c.crumbs.hoverIndex,1)
        c.setCursorCol(9)
        draw(c)
        compare(c.crumbs.hoverIndex,undefined)
        compare(c.bubble.hover,true)
        c.setCursorCol(20)
        draw(c)
        compare(c.bubble.hover,false)
        c.setCursorCol(null)
        draw(c)
        compare(c.bubble.hover,false)
    })
    await section("the cursor column counts the front icon", async function ()
    {
        c = mk('a/f.txt')
        c.setIcon('front','●',[1,2,3])
        draw(c)
        c.setCursorCol(0)
        draw(c)
        compare(c.crumbs.hoverIndex,undefined)
        c.setCursorCol(2)
        draw(c)
        compare(c.crumbs.hoverIndex,0)
    })
    await section("file rows carry the file icon", async function ()
    {
        c = mk('a/f.kode',{fileStyle:'row'})
        draw(c)
        compare(c.bubble.item.spans.length > 0,true)
        compare(c.bubble.item.tilde.includes('f'),true)
        compare(c.bubble.syntax.getClass(1,0),'file_icon_kode')
    })
    await section("differfile", async function ()
    {
        f = new differfile(ked.screen,'test_differfile')
        sent = actions(f)
        f.set('/root','src/a.kode','added')
        ked.screen.init()
        f.layout(0,0,30,1)
        f.draw()
        compare(f.bubble.item.tilde,'a.kode')
        compare(ked.screen.get_fg(29,0),theme.diff.divider)
        f.crumbs.hoverIndex = 0
        f.onCrumbsAction('click','src',{})
        f.onBubbleAction('click',{})
        compare(sent.map(function (s)
        {
            return s[1]
        }),['/root/src','/root/src/a.kode'])
        compare(sent.map(function (s)
        {
            return s[0]
        }),['dir','file'])
    })
    await section("searcherfile", async function ()
    {
        f = new searcherfile(ked.screen,'test_searcherfile')
        f.set('src/a.kode')
        ked.screen.init()
        f.layout(0,0,30,1)
        f.draw()
        compare(f.crumbs.cells.x,0)
        compare(f.color.rule,f.color.frame)
        f.selected = true
        f.draw()
        compare(f.color.rule,f.color.selection)
    })
    await section("differ history file rows", async function ()
    {
        differ = ked.differ
        differ.show()
        history = [{commit:'c1',msg:'first',files:[{type:'A',path:'src/a/f.kode'},{type:'M',path:'g.txt'}]}]
        items = differ.historyItems(history,'/root')
        compare(items.map(function (i)
        {
            return i.line
        }),[' ● first','      ✔ ','      ◆ '])
        compare(items[1].file,'src/a/f.kode')
        compare(items[1].path,'/root/src/a/f.kode')
        differ.choices.append(items,'md')
        differ.arrange()
        ked.screen.init()
        differ.draw()
        row = ked.screen.row(differ.choices.cells.y + 1)
        compare(row.includes('✔'),true)
        compare((row.indexOf('f.kode') > row.indexOf('src') && row.indexOf('src') > row.indexOf('✔')),true)
        compare(row.includes('src/a'),false)
        compare(ked.screen.row(differ.choices.cells.y + 2).includes('g.txt'),true)
        differ.hide()
    })
    await section("text geometry for rows made of text", async function ()
    {
        compare(crumps.partsOfPath('a/bb/f.txt'),['a','bb','f.txt'])
        compare(crumps.textForPath('a/bb/f.txt'),' a  bb  f.txt ')
        compare(crumps.bubbleCol('a/bb/f.txt'),8)
    })
}
toExport["crumps"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY3J1bXBzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2NydW1wcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBc0IsV0FBWjs7T0FDWSxjQUFmOztPQUNlLGFBQVY7T0FBaUIsY0FBakI7O09BQ1UsaUJBQVQ7T0FBb0IsbUJBQXBCOztPQUNTLFlBQWY7T0FBcUIsWUFBckI7O0FBRVAsSUFBSSxRQUFRO0FBQ1osSUFBSSxRQUFRO0FBRVosUUFBUTs7QUFFUixlQUFNLE1BQUs7Ozs7SUFDUCxJQUFJLE9BQU87SUFDWCxRQUFRLE9BQU8sSUFBSSxzQkFBc0I7SUFDekMsRUFBRSxTQUFTLFNBQVMsRUFBRSxFQUFFO0lBQ3hCLEVBQUUsVUFBVSxJQUFJO0lBQ2hCLEVBQUUsVUFBVSxJQUFJO0lBQ2hCLEVBQUUsUUFBVSxJQUFJO0lBQ2hCLEVBQUUsT0FBVSxJQUFJO0lBQ2hCLEVBQUUsWUFBWSxJQUFJO0lBQ2xCLEVBQUUsSUFBSSxLQUFLLElBQUk7V0FDZjs7O0FBRUosaUJBQVEsR0FBRSxJQUFFOztJQUNSLEVBQUUsT0FBTyxFQUFFLEVBQUUsRUFBRTtJQUNmLEVBQUU7V0FDRixJQUFJLE9BQU8sSUFBSTs7O0FBRW5CLG9CQUFVOzs7O0lBQ047SUFDQSxFQUFFLEdBQUcsbUJBQVU7O2VBQVksS0FBSyxLQUFLOztXQUNyQzs7Ozs7O1FBTUksSUFBSSxHQUFHO1FBQ0UsUUFBVCxFQUFFLE9BQVM7UUFDRixRQUFULEVBQUUsTUFBUztRQUNYLE1BQU0sS0FBSztRQUNTLFFBQXBCLEVBQUUsT0FBTyxNQUFNLEVBQU87UUFDRixRQUFwQixFQUFFLE9BQU8sTUFBTSxLQUFPO1FBQ0YsUUFBcEIsRUFBRSxPQUFPLE1BQU0sRUFBTztRQUNGLFFBQXBCLEVBQUUsT0FBTyxNQUFNLEtBQU87UUFDYixRQUFULEVBQUUsT0FBUztRQUNpRCxTQUE1RCxJQUFJLFFBQVEsT0FBTyxJQUFJLFFBQVEsU0FBWixJQUFJLFFBQVEsUUFBUSxJQUFJLFFBQVEsVUFBVzs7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
