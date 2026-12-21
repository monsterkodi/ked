var toExport = {}
var c, count, differ, f, history, items, L, plainDir, plainFile, R, row, sent, x, _303_68_

import kseg from "../../kxk/kseg.js"

import harness from "../util/harness.js"

import crumps from "../view/base/crumps.js"
import bubbles from "../view/base/bubbles.js"

import differfile from "../view/menu/differfile.js"
import searcherfile from "../view/menu/searcherfile.js"

import theme from "../theme/theme.js"
import icons from "../theme/icons.js"
import color from "../theme/color.js"

L = bubbles.LEFT
R = bubbles.RIGHT
count = 0

function mk (path, opt = {})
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

function draw (c, w = 40)
{
    c.layout(0,0,w,1)
    c.draw()
    return ked.screen.row(0)
}

function actions (c)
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
        c = mk('k/test/t.kode',{fileStyle:'row'})
        compare(c.fileText(),'▷ t')
        compare(c.fileRow().spans[0].clss,'test_icon')
        compare(mk('k/src/t.kode',{fileStyle:'row'}).fileText(),`${icons.kode} t`)
        compare(mk('t',{omitDir:true,fileStyle:'row',set:{dir:'k/test',ext:'kode'}}).fileText(),'▷ t')
        c = mk('/ignored',{set:{dir:'x/y',label:'diff'}})
        compare(c.dirs,['x','y'])
        compare(c.want(),3 + 3 + 6)
        draw(c)
        compare(c.bubble.item.tilde,'diff')
    })
    await section("symbols by name", async function ()
    {
        compare(crumps.symbolChar('added'),'✔')
        compare(crumps.symbolChar('modified'),icons.edit)
        compare(crumps.symbolChar('info'),undefined)
        compare(crumps.symbolColor(icons.edit),[50,50,50])
        compare(crumps.symbolChar('deleted'),'✘')
        compare(crumps.symbolChar('renamed'),'➜')
        compare(crumps.symbolChar('nope'),undefined)
        compare(crumps.symbolColor('✘'),[155,0,0])
        compare(crumps.symbolColor('?'),undefined)
        c = mk('a/f.txt')
        c.setSymbol('added')
        compare(c.want(),3 + 7 + 2)
        row = draw(c)
        compare(row.slice(0, 2),'✔ ')
        compare(ked.screen.get_fg(0,0),[0,200,0])
        compare(ked.screen.get_bg(0,0),[3,3,3])
        compare(ked.screen.get_bg(1,0),[3,3,3])
        c.setSymbol('deleted')
        row = draw(c)
        compare(row[0],'✘')
        compare(ked.screen.get_fg(0,0),[155,0,0])
        c.setSymbol('nope')
        compare(c.want(),3 + 7)
        c.setSymbol('renamed')
        c.setSymbol(null)
        compare(c.want(),3 + 7)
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
    await section("selected looks like all parts are hovered", async function ()
    {
        c = mk('a/bb/f.txt')
        draw(c)
        plainDir = ked.screen.get_bg(1,0)
        plainFile = ked.screen.get_bg(8,0)
        compare(plainDir !== c.crumbs.color.hover,true)
        compare(plainFile !== c.bubble.color.hover,true)
        c.setSelected()
        draw(c)
        compare(ked.screen.get_bg(4,0),c.crumbs.color.hover)
        compare(ked.screen.get_bg(1,0),color.darken(c.crumbs.color.hover,0.7))
        compare(ked.screen.get_bg(8,0),c.bubble.color.hover)
        c.setSelected(false)
        draw(c)
        compare(ked.screen.get_bg(1,0),plainDir)
        compare(ked.screen.get_bg(8,0),plainFile)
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
        compare(f.bubble.item.tilde,`${icons.kode} a`)
        compare(ked.screen.row(0).slice(0, 2),'✔ ')
        compare(differfile.textForPath('src/a.kode'),`   src  ${icons.kode} a `)
        compare(differfile.textForPath('src/a.txt'),`   src  ${((_303_68_=icons.txt) != null ? _303_68_ : icons.file)} a.txt `)
        compare(differfile.textForPath('a.kode'),`   ${icons.kode} a `)
        compare(differfile.bubbleCol('src/a.kode'),8)
        compare(differfile.bubbleCol('a.kode'),3)
        compare(kseg.str(kseg(differfile.textForPath('src/a.kode')).slice(8)),`${f.bubble.item.tilde} `)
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
    await section("differfile shows test files like the dirtree", async function ()
    {
        f = new differfile(ked.screen,'test_differfile_test')
        f.set('/root','k/test/t.kode','modified')
        ked.screen.init()
        f.layout(0,0,30,1)
        f.draw()
        compare(f.bubble.item.tilde,'▷ t')
        compare(f.bubble.syntax.getClass(1,0),'test_icon')
        compare(f.bubble.syntax.getClass(3,0),'test_name')
        compare(differfile.textForPath('k/test/t.kode'),'   k  test  ▷ t ')
    })
    await section("plain file bubbles color test files like the dirtree", async function ()
    {
        c = mk('k/test/t.js')
        draw(c)
        compare(c.bubble.item.tilde,'t.js')
        compare(c.bubble.syntax.getClass(1,0),'test_name')
        c = mk('k/src/t.kode')
        draw(c)
        compare(c.bubble.item.spans,undefined)
        c = mk('k/test/t.txt')
        draw(c)
        compare(c.bubble.item.spans,undefined)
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
        }),[' ● first','      ','      '])
        compare(items.map(function (i)
        {
            return i.status
        }),[undefined,'added','modified'])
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
        differ.choices.select(1)
        ked.screen.init()
        differ.draw()
        x = ked.screen.row(differ.choices.cells.y + 1).indexOf('✔')
        compare(ked.screen.get_char(x - 1,differ.choices.cells.y + 1),' ')
        compare(ked.screen.get_bg(x + 3,differ.choices.cells.y + 1),color.darken(differ.histFile.crumbs.color.hover,0.7))
        compare(ked.screen.get_bg(x + 3,differ.choices.cells.y + 2) !== differ.histFile.crumbs.color.hover,true)
        differ.choices.select(0)
        ked.screen.init()
        differ.draw()
        x = ked.screen.row(differ.choices.cells.y).indexOf('●')
        compare(ked.screen.get_char(x - 1,differ.choices.cells.y) !== ' ',true)
        differ.hide()
    })
    await section("text geometry for rows made of text", async function ()
    {
        compare(crumps.partsOfPath('a/bb/f.txt'),['a','bb','f.txt'])
        compare(crumps.textForPath('a/bb/f.txt'),' a  bb  f.txt ')
        compare(crumps.bubbleCol('a/bb/f.txt'),8)
    })
    await section("cleanup", async function ()
    {
        ked.newFile()
    })
}
toExport["crumps"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY3J1bXBzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2NydW1wcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBc0IsV0FBWjs7T0FDWSxjQUFmOztPQUNlLGFBQVY7T0FBaUIsY0FBakI7O09BQ1UsaUJBQVQ7T0FBb0IsbUJBQXBCOztPQUNTLFlBQWY7T0FBcUIsWUFBckI7T0FBMkIsWUFBM0I7O0FBRVAsSUFBSSxRQUFRO0FBQ1osSUFBSSxRQUFRO0FBRVosUUFBUTs7U0FFUixJQUFNLE1BQUs7Ozs7SUFDUCxJQUFJLE9BQU87SUFDWCxRQUFRLE9BQU8sSUFBSSxzQkFBc0I7SUFDekMsRUFBRSxTQUFTLFNBQVMsRUFBRSxFQUFFO0lBQ3hCLEVBQUUsVUFBVSxJQUFJO0lBQ2hCLEVBQUUsVUFBVSxJQUFJO0lBQ2hCLEVBQUUsUUFBVSxJQUFJO0lBQ2hCLEVBQUUsT0FBVSxJQUFJO0lBQ2hCLEVBQUUsWUFBWSxJQUFJO0lBQ2xCLEVBQUUsSUFBSSxLQUFLLElBQUk7V0FDZjs7O1NBRUosTUFBUSxHQUFFLElBQUU7O0lBQ1IsRUFBRSxPQUFPLEVBQUUsRUFBRSxFQUFFO0lBQ2YsRUFBRTtXQUNGLElBQUksT0FBTyxJQUFJOzs7U0FFbkIsU0FBVTs7OztJQUNOO0lBQ0EsRUFBRSxHQUFHLG1CQUFVOztlQUFZLEtBQUssS0FBSzs7V0FDckM7Ozs7OztRQU1JLElBQUksR0FBRztRQUNFLFFBQVQsRUFBRSxPQUFTO1FBQ0YsUUFBVCxFQUFFLE1BQVM7UUFDWCxNQUFNLEtBQUs7UUFDUyxRQUFwQixFQUFFLE9BQU8sTUFBTSxFQUFPO1FBQ0YsUUFBcEIsRUFBRSxPQUFPLE1BQU0sS0FBTztRQUNGLFFBQXBCLEVBQUUsT0FBTyxNQUFNLEVBQU87UUFDRixRQUFwQixFQUFFLE9BQU8sTUFBTSxLQUFPO1FBQ2IsUUFBVCxFQUFFLE9BQVM7UUFDaUQsU0FBNUQsSUFBSSxRQUFRLE9BQU8sSUFBSSxRQUFRLFNBQVosSUFBSSxRQUFRLFFBQVEsSUFBSSxRQUFRLFVBQVc7Ozs7UUFJOUQsSUFBSSxHQUFHLFFBQU8sUUFBUTtRQUNiLFFBQVQsRUFBRSxPQUFTO1FBQ1gsS0FBSztRQUNlLFFBQXBCLEVBQUUsT0FBTyxNQUFNLEtBQU87UUFDRixRQUFwQixFQUFFLE9BQU8sTUFBTSxLQUFPO1FBRXRCLElBQUksR0FBRyxjQUFhLFFBQVE7UUFDbkIsUUFBVCxFQUFFLE9BQVM7UUFDWCxNQUFNLEtBQUs7UUFDUyxRQUFwQixFQUFFLE9BQU8sTUFBTSxLQUFPO1FBQ0YsUUFBcEIsRUFBRSxPQUFPLE1BQU0sRUFBTztRQUNILFFBQW5CLElBQUksU0FBUyxNQUFRO1FBQ0MsUUFBdEIsSUFBSSxTQUFTLFNBQVc7Ozs7UUFJeEIsSUFBSSxHQUFHLE9BQU0sS0FBSyxNQUFNO1FBQ3hCLEtBQUs7UUFDZSxRQUFwQixFQUFFLE9BQU8sS0FBSyxNQUFROzs7O1FBSXRCLElBQUksR0FBRyxTQUFRLFFBQVEsS0FBSyxVQUFVLE1BQU0sS0FBSyxJQUFJO1FBQ3hDLFFBQWIsRUFBRSxjQUFnQixNQUFNO1FBQ1YsUUFBZCxFQUFFLFlBQWM7UUFDRCxRQUFmLEVBQUUsYUFBZTtRQUNqQixFQUFFLFFBQVEsT0FBTyxLQUFLLEVBQUUsRUFBRTtRQUNYLFFBQWYsRUFBRSxhQUFlO1FBQ2pCLEVBQUUsU0FBUztRQUNGLFFBQVQsRUFBRSxPQUFTO1FBQ1gsS0FBSztRQUM2QyxRQUFsRCxFQUFFLE9BQU8sS0FBSyxNQUFNLGNBQWMsTUFBTSxVQUFZO1FBRXBELElBQUksR0FBRyxpQkFBZ0IsVUFBVTtRQUNwQixRQUFiLEVBQUUsV0FBYTtRQUNXLFFBQTFCLEVBQUUsVUFBVSxNQUFNLEdBQUcsS0FBTztRQUNrQixRQUE5QyxHQUFHLGdCQUFlLFVBQVUsUUFBTyxjQUFnQixNQUFNO1FBQ3FCLFFBQTlFLEdBQUcsS0FBSSxRQUFRLEtBQUssVUFBVSxNQUFNLEtBQUssSUFBSSxTQUFTLElBQUksVUFBUyxXQUFhO1FBRWhGLElBQUksR0FBRyxZQUFXLEtBQUssSUFBSSxNQUFNLE1BQU07UUFDaEMsUUFBUCxFQUFFLE1BQVEsSUFBSTtRQUNMLFFBQVQsRUFBRSxPQUFTLElBQUUsSUFBRTtRQUNmLEtBQUs7UUFDZSxRQUFwQixFQUFFLE9BQU8sS0FBSyxNQUFROzs7O1FBSVEsUUFBOUIsT0FBTyxXQUFXLFNBQWM7UUFDRixRQUE5QixPQUFPLFdBQVcsWUFBYyxNQUFNO1FBQ1IsUUFBOUIsT0FBTyxXQUFXLFFBQWM7UUFDRCxRQUEvQixPQUFPLFlBQVksTUFBTSxPQUFTLEdBQUcsR0FBRztRQUNWLFFBQTlCLE9BQU8sV0FBVyxXQUFjO1FBQ0YsUUFBOUIsT0FBTyxXQUFXLFdBQWM7UUFDRixRQUE5QixPQUFPLFdBQVcsUUFBYztRQUNGLFFBQTlCLE9BQU8sWUFBWSxNQUFjLElBQUksRUFBRTtRQUNULFFBQTlCLE9BQU8sWUFBWSxLQUFhO1FBRWhDLElBQUksR0FBRztRQUNQLEVBQUUsVUFBVTtRQUNILFFBQVQsRUFBRSxPQUFTLElBQUUsSUFBRTtRQUNmLE1BQU0sS0FBSztRQUNELFFBQVYsVUFBSSxNQUFRO1FBQ1csUUFBdkIsSUFBSSxPQUFPLE9BQU8sRUFBRSxJQUFNLEVBQUUsSUFBSTtRQUNULFFBQXZCLElBQUksT0FBTyxPQUFPLEVBQUUsSUFBTSxFQUFFLEVBQUU7UUFDUCxRQUF2QixJQUFJLE9BQU8sT0FBTyxFQUFFLElBQU0sRUFBRSxFQUFFO1FBRTlCLEVBQUUsVUFBVTtRQUNaLE1BQU0sS0FBSztRQUNKLFFBQVAsSUFBSSxHQUFLO1FBQ2MsUUFBdkIsSUFBSSxPQUFPLE9BQU8sRUFBRSxJQUFNLElBQUksRUFBRTtRQUVoQyxFQUFFLFVBQVU7UUFDSCxRQUFULEVBQUUsT0FBUyxJQUFFO1FBQ2IsRUFBRSxVQUFVO1FBQ1osRUFBRSxVQUFVO1FBQ0gsUUFBVCxFQUFFLE9BQVMsSUFBRTs7OztRQUliLElBQUksR0FBRztRQUNQLEVBQUUsU0FBUyxRQUFRLEVBQUUsRUFBRTtRQUN2QixNQUFNLEtBQUssRUFBRTtRQUNXLFFBQXhCLElBQUksTUFBTSxLQUFLLFNBQU8sRUFBSTtRQUNGLFFBQXhCLElBQUksT0FBTyxPQUFPLEdBQUcsSUFBTSxFQUFFLEVBQUU7UUFFL0IsSUFBSSxHQUFHO1FBQ1AsTUFBTSxLQUFLLEVBQUU7UUFDSyxRQUFsQixJQUFJLFNBQVMsS0FBTzs7OztRQUlwQixJQUFJLEdBQUc7UUFDUCxFQUFFLFFBQVEsUUFBUSxLQUFLLEVBQUUsRUFBRTtRQUNsQixRQUFULEVBQUUsT0FBUztRQUNYLE1BQU0sS0FBSztRQUNELFFBQVYsVUFBSSxNQUFRO1FBQ1csUUFBdkIsSUFBSSxPQUFPLE9BQU8sRUFBRSxJQUFNLEVBQUUsRUFBRTtRQUNiLFFBQWpCLEVBQUUsT0FBTyxNQUFNLEVBQUk7UUFFbkIsRUFBRSxRQUFRLE9BQU8sS0FBSyxFQUFFLEVBQUU7UUFDakIsUUFBVCxFQUFFLE9BQVM7UUFDWCxNQUFNLEtBQUs7UUFDUyxRQUFwQixFQUFFLE9BQU8sS0FBSyxNQUFRO1FBQ0YsUUFBcEIsRUFBRSxPQUFPLE1BQU0sS0FBTztRQUNrQixRQUF4QyxJQUFJLE9BQU8sT0FBTyxFQUFFLE9BQU8sTUFBTSxJQUFFLEVBQUUsSUFBTSxFQUFFLEVBQUU7UUFFL0MsRUFBRSxRQUFRLFFBQVE7UUFDbEIsRUFBRSxRQUFRLE9BQVE7UUFDVCxRQUFULEVBQUUsT0FBUzs7OztRQUlYLElBQUksR0FBRztRQUNFLFFBQVQsRUFBRSxPQUFTLElBQUUsSUFBRSxJQUFFO1FBQ1IsUUFBVCxFQUFFLE1BQVMsSUFBRTtRQUNiLEtBQUssRUFBRTtRQUNhLFFBQXBCLEVBQUUsT0FBTyxNQUFNLEtBQU87UUFDRixRQUFwQixFQUFFLE9BQU8sS0FBYTtRQUNGLFFBQXBCLEVBQUUsT0FBTyxNQUFNLEVBQU87UUFDdEIsS0FBSyxFQUFFO1FBQ2EsUUFBcEIsRUFBRSxPQUFPLEtBQWE7UUFDdEIsS0FBSyxFQUFFO1FBQ2EsUUFBcEIsRUFBRSxPQUFPLEtBQWE7Ozs7UUFJdEIsSUFBSSxHQUFHLFFBQU8sUUFBUTtRQUN0QixFQUFFLFVBQVU7UUFDWixNQUFNLEtBQUssRUFBRTtRQUNPLFFBQXBCLEVBQUUsT0FBTyxNQUFNLEtBQU87UUFDWCxRQUFYLElBQUksT0FBUztRQUViLElBQUksR0FBRyxRQUFPLFFBQVE7UUFDdEIsTUFBTSxLQUFLLEVBQUU7UUFDTyxRQUFwQixFQUFFLE9BQU8sTUFBTSxLQUFPOzs7O1FBSXRCLElBQUksR0FBRztRQUNQLEtBQUssRUFBRTtRQUNhLFFBQXBCLEVBQUUsT0FBTyxLQUFLLE1BQVE7UUFDRixRQUFwQixFQUFFLE9BQU8sTUFBTSxLQUFPO1FBQ0YsUUFBcEIsRUFBRSxPQUFPLE1BQU0sS0FBTztRQUV0QixJQUFJLEdBQUcsbUJBQWtCLE1BQU07UUFDL0IsS0FBSyxFQUFFO1FBQ2EsUUFBcEIsRUFBRSxPQUFPLEtBQUssTUFBUTtRQUNiLFFBQVQsRUFBRSxPQUFTLElBQUU7Ozs7UUFJYixJQUFJLEdBQUcsZ0JBQWUsS0FBSztRQUMzQixPQUFPLFFBQVE7UUFDZixFQUFFLE9BQU8sYUFBYTtRQUN0QixFQUFFLGVBQWUsUUFBUTtRQUN6QixFQUFFLGVBQWU7UUFDWixRQUFMLE9BQVMsTUFBTSxtQkFBbUIsT0FBTztRQUV6QyxJQUFJLEdBQUc7UUFDUCxPQUFPLFFBQVE7UUFDZixFQUFFLE9BQU8sYUFBYTtRQUN0QixFQUFFLGVBQWUsUUFBUTtRQUNkLFFBQVgsS0FBSyxHQUFHLEdBQUs7UUFFYixJQUFJLEdBQUc7UUFDUCxPQUFPLFFBQVE7UUFDZixFQUFFLE9BQU8sYUFBYTtRQUN0QixFQUFFLGVBQWUsUUFBUTtRQUNkLFFBQVgsS0FBSyxHQUFHLEdBQUs7Ozs7UUFJYixJQUFJLEdBQUc7UUFDUCxPQUFPLFFBQVE7UUFDZixLQUFLLEVBQUU7UUFDUCxFQUFFLE9BQU8sYUFBYTtRQUN0QixFQUFFLGVBQWUsUUFBUTtRQUNkLFFBQVgsS0FBSyxHQUFHLEdBQUs7Ozs7UUFJYixJQUFJLEdBQUc7UUFDUCxLQUFLO1FBQ0wsV0FBWSxJQUFJLE9BQU8sT0FBTyxFQUFFO1FBQ2hDLFlBQVksSUFBSSxPQUFPLE9BQU8sRUFBRTtRQUNHLFFBQW5DLGFBQWEsRUFBRSxPQUFPLE1BQU0sTUFBUztRQUNGLFFBQW5DLGNBQWEsRUFBRSxPQUFPLE1BQU0sTUFBUztRQUVyQyxFQUFFO1FBQ0YsS0FBSztRQUNrQixRQUF2QixJQUFJLE9BQU8sT0FBTyxFQUFFLEdBQUssRUFBRSxPQUFPLE1BQU07UUFDakIsUUFBdkIsSUFBSSxPQUFPLE9BQU8sRUFBRSxHQUFLLE1BQU0sT0FBTyxFQUFFLE9BQU8sTUFBTSxNQUFNO1FBQ3BDLFFBQXZCLElBQUksT0FBTyxPQUFPLEVBQUUsR0FBSyxFQUFFLE9BQU8sTUFBTTtRQUV4QyxFQUFFLFlBQVk7UUFDZCxLQUFLO1FBQ2tCLFFBQXZCLElBQUksT0FBTyxPQUFPLEVBQUUsR0FBSztRQUNGLFFBQXZCLElBQUksT0FBTyxPQUFPLEVBQUUsR0FBSzs7OztRQUl6QixJQUFJLEdBQUc7UUFDUCxLQUFLO1FBQ0wsRUFBRSxhQUFhO1FBQ2YsS0FBSztRQUNlLFFBQXBCLEVBQUUsT0FBTyxXQUFhO1FBQ0YsUUFBcEIsRUFBRSxPQUFPLE1BQWE7UUFDdEIsRUFBRSxhQUFhO1FBQ2YsS0FBSztRQUNlLFFBQXBCLEVBQUUsT0FBTyxXQUFhO1FBQ3RCLEVBQUUsYUFBYTtRQUNmLEtBQUs7UUFDZSxRQUFwQixFQUFFLE9BQU8sV0FBYTtRQUNGLFFBQXBCLEVBQUUsT0FBTyxNQUFhO1FBQ3RCLEVBQUUsYUFBYTtRQUNmLEtBQUs7UUFDZSxRQUFwQixFQUFFLE9BQU8sTUFBYTtRQUN0QixFQUFFLGFBQWE7UUFDZixLQUFLO1FBQ2UsUUFBcEIsRUFBRSxPQUFPLE1BQWE7Ozs7UUFJdEIsSUFBSSxHQUFHO1FBQ1AsRUFBRSxRQUFRLFFBQVEsS0FBSyxFQUFFLEVBQUU7UUFDM0IsS0FBSztRQUNMLEVBQUUsYUFBYTtRQUNmLEtBQUs7UUFDZSxRQUFwQixFQUFFLE9BQU8sV0FBYTtRQUN0QixFQUFFLGFBQWE7UUFDZixLQUFLO1FBQ2UsUUFBcEIsRUFBRSxPQUFPLFdBQWE7Ozs7UUFJdEIsSUFBSSxHQUFHLFlBQVcsVUFBVTtRQUM1QixLQUFLO1FBQzBCLFFBQS9CLEVBQUUsT0FBTyxLQUFLLE1BQU0sU0FBUyxFQUFJO1FBQ0MsUUFBbEMsRUFBRSxPQUFPLEtBQUssTUFBTSxTQUFTLEtBQU87UUFDTixRQUE5QixFQUFFLE9BQU8sT0FBTyxTQUFTLEVBQUUsR0FBSzs7OztRQUloQyxRQUFRLFdBQVcsSUFBSSxPQUFPO1FBQzlCLE9BQU8sUUFBUTtRQUNmLEVBQUUsSUFBSSxRQUFRLGFBQWE7UUFDM0IsSUFBSSxPQUFPO1FBQ1gsRUFBRSxPQUFPLEVBQUUsRUFBRSxHQUFHO1FBQ2hCLEVBQUU7UUFDa0IsUUFBcEIsRUFBRSxPQUFPLEtBQUssU0FBVyxNQUFNO1FBQ1AsUUFBeEIsSUFBSSxPQUFPLElBQUksU0FBRyxNQUFRO1FBQ1csUUFBckMsV0FBVyxZQUFZLHlCQUEyQixNQUFNO1FBQ25CLFFBQXJDLFdBQVcsWUFBWSxtQ0FBMkIsTUFBTSwwQkFBTSxNQUFNO1FBQy9CLFFBQXJDLFdBQVcsWUFBWSxnQkFBc0IsTUFBTTtRQUNkLFFBQXJDLFdBQVcsVUFBVSxjQUFrQjtRQUNGLFFBQXJDLFdBQVcsVUFBVSxVQUFrQjtRQUNtQixRQUExRCxLQUFLLElBQUksS0FBSyxXQUFXLFlBQVkscUJBQWUsT0FBVyxFQUFFLE9BQU8sS0FBSztRQUVyRCxRQUF4QixJQUFJLE9BQU8sT0FBTyxHQUFHLEdBQUssTUFBTSxLQUFLO1FBQ3JDLEVBQUUsT0FBTyxhQUFhO1FBQ3RCLEVBQUUsZUFBZSxRQUFRO1FBQ3pCLEVBQUUsZUFBZTtRQUNLLFFBQXRCLEtBQUssY0FBSzs7bUJBQU0sRUFBRTtZQUFPLFlBQVk7UUFDZixRQUF0QixLQUFLLGNBQUs7O21CQUFNLEVBQUU7WUFBTyxNQUFNOzs7O1FBSS9CLFFBQVEsV0FBVyxJQUFJLE9BQU87UUFDOUIsRUFBRSxJQUFJLFFBQVEsZ0JBQWdCO1FBQzlCLElBQUksT0FBTztRQUNYLEVBQUUsT0FBTyxFQUFFLEVBQUUsR0FBRztRQUNoQixFQUFFO1FBQ2tCLFFBQXBCLEVBQUUsT0FBTyxLQUFLLE1BQVE7UUFDUSxRQUE5QixFQUFFLE9BQU8sT0FBTyxTQUFTLEVBQUUsR0FBSztRQUNGLFFBQTlCLEVBQUUsT0FBTyxPQUFPLFNBQVMsRUFBRSxHQUFLO1FBQ1EsUUFBeEMsV0FBVyxZQUFZLGlCQUFtQjs7OztRQUkxQyxJQUFJLEdBQUc7UUFDUCxLQUFLO1FBQ2UsUUFBcEIsRUFBRSxPQUFPLEtBQUssTUFBUTtRQUNRLFFBQTlCLEVBQUUsT0FBTyxPQUFPLFNBQVMsRUFBRSxHQUFLO1FBRWhDLElBQUksR0FBRztRQUNQLEtBQUs7UUFDZSxRQUFwQixFQUFFLE9BQU8sS0FBSyxNQUFRO1FBRXRCLElBQUksR0FBRztRQUNQLEtBQUs7UUFDZSxRQUFwQixFQUFFLE9BQU8sS0FBSyxNQUFROzs7O1FBSXRCLFFBQVEsYUFBYSxJQUFJLE9BQU87UUFDaEMsRUFBRSxJQUFJO1FBQ04sSUFBSSxPQUFPO1FBQ1gsRUFBRSxPQUFPLEVBQUUsRUFBRSxHQUFHO1FBQ2hCLEVBQUU7UUFDZSxRQUFqQixFQUFFLE9BQU8sTUFBTSxFQUFJO1FBQ0YsUUFBakIsRUFBRSxNQUFNLEtBQVcsRUFBRSxNQUFNO1FBQzNCLEVBQUUsV0FBVztRQUNiLEVBQUU7UUFDZSxRQUFqQixFQUFFLE1BQU0sS0FBVyxFQUFFLE1BQU07Ozs7UUFJM0IsU0FBUyxJQUFJO1FBQ2IsT0FBTztRQUNQLFlBQVksT0FBTyxLQUFLLElBQUksUUFBUSxRQUFRLEtBQUssSUFBSSxLQUFLLGlCQUFpQixLQUFLLElBQUksS0FBSztRQUN6RixRQUFRLE9BQU8sYUFBYSxRQUFRO1FBQ1QsUUFBM0IsTUFBTSxjQUFLOzttQkFBTSxFQUFFO1lBQVcsV0FBVyxTQUFTO1FBQ3ZCLFFBQTNCLE1BQU0sY0FBSzs7bUJBQU0sRUFBRTtZQUFXLFVBQVUsUUFBUTtRQUNsQyxRQUFkLE1BQU0sR0FBRyxLQUFPO1FBQ0YsUUFBZCxNQUFNLEdBQUcsS0FBTztRQUVoQixPQUFPLFFBQVEsT0FBTyxNQUFNO1FBQzVCLE9BQU87UUFDUCxJQUFJLE9BQU87UUFDWCxPQUFPO1FBQ1AsTUFBTSxJQUFJLE9BQU8sSUFBSSxPQUFPLFFBQVEsTUFBTSxJQUFFO1FBQzFCLFFBQWxCLElBQUksU0FBUyxLQUFPO1FBQzBDLFNBQTlELElBQUksUUFBUSxZQUFZLElBQUksUUFBUSxVQUFaLElBQUksUUFBUSxTQUFTLElBQUksUUFBUSxNQUFPO1FBQzFDLFFBQXRCLElBQUksU0FBUyxTQUFXO1FBQ21DLFFBQTNELElBQUksT0FBTyxJQUFJLE9BQU8sUUFBUSxNQUFNLElBQUUsR0FBRyxTQUFTLFNBQVc7UUFFN0QsT0FBTyxRQUFRLE9BQU87UUFDdEIsSUFBSSxPQUFPO1FBQ1gsT0FBTztRQUNQLElBQU0sSUFBSSxPQUFPLElBQUksT0FBTyxRQUFRLE1BQU0sSUFBRSxHQUFHLFFBQVE7UUFDTCxRQUFsRCxJQUFJLE9BQU8sU0FBUyxJQUFFLEVBQUUsT0FBTyxRQUFRLE1BQU0sSUFBRSxHQUFLO1FBQ0osUUFBaEQsSUFBSSxPQUFPLE9BQU8sSUFBRSxFQUFFLE9BQU8sUUFBUSxNQUFNLElBQUUsR0FBSyxNQUFNLE9BQU8sT0FBTyxTQUFTLE9BQU8sTUFBTSxNQUFNO1FBQ1osUUFBdEYsSUFBSSxPQUFPLE9BQU8sSUFBRSxFQUFFLE9BQU8sUUFBUSxNQUFNLElBQUUsT0FBTSxPQUFPLFNBQVMsT0FBTyxNQUFNLE1BQVE7UUFFeEYsT0FBTyxRQUFRLE9BQU87UUFDdEIsSUFBSSxPQUFPO1FBQ1gsT0FBTztRQUNQLElBQUksSUFBSSxPQUFPLElBQUksT0FBTyxRQUFRLE1BQU0sR0FBRyxRQUFRO1FBQ0ksUUFBdkQsSUFBSSxPQUFPLFNBQVMsSUFBRSxFQUFFLE9BQU8sUUFBUSxNQUFNLE9BQU0sSUFBTTtRQUV6RCxPQUFPOzs7O1FBSTBCLFFBQWpDLE9BQU8sWUFBWSxlQUFpQixJQUFJLEtBQUs7UUFDWixRQUFqQyxPQUFPLFlBQVksY0FBZ0I7UUFDRixRQUFqQyxPQUFPLFVBQVUsY0FBa0I7Ozs7UUFJbkMsSUFBSSJ9
