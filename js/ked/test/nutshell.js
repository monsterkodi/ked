var toExport = {}
var editor, free, i, nutshell, open, reset, row, rows, turns, y

import kxk from "../../kxk.js"
let post = kxk.post

import theme from "../theme/theme.js"

import harness from "../util/harness.js"

import msgbubble from "../view/base/msgbubble.js"

editor = ked.editor
nutshell = ked.nutshell
turns = nutshell.turns

reset = function ()
{
    nutshell.setActive(false)
    nutshell.hide()
    turns.clear()
    return ked.arrange()
}

open = function ()
{
    nutshell.setActive(true)
    nutshell.show()
    return ked.arrange()
}

row = function (y)
{
    return (function() { var r = []; for (var i = 0; i < ked.t.cols(); i++){ r.push(i); } return r; }).apply(this).map(function (x)
    {
        return ked.screen.get_char(x,y)
    }).join('')
}
toExport["nutshell"] = async function ()
{
    await section("layout", async function ()
    {
        reset()
        free = editor.cells.rows
        compare(nutshell.hidden(),true)
        open()
        compare(nutshell.cells.x,0)
        compare(nutshell.cells.cols,ked.t.cols())
        compare(nutshell.cells.rows,nutshell.height)
        compare(nutshell.cells.y + nutshell.cells.rows,ked.t.rows())
        compare(editor.cells.rows,free - nutshell.height)
        compare(turns.cells.y,nutshell.cells.y + 1)
        compare(turns.cells.rows,nutshell.height - 1)
        compare(turns.cells.cols,ked.t.cols())
        reset()
        compare(editor.cells.rows,free)
    })
    await section("toggle", async function ()
    {
        reset()
        ked.onKey('shift+alt+cmd+c',{})
        compare(nutshell.visible(),true)
        compare(nutshell.active,true)
        compare(ked.session.get('nutshell▸active'),true)
        ked.onKey('shift+alt+cmd+c',{})
        compare(nutshell.hidden(),true)
        compare(nutshell.active,false)
        compare(ked.session.get('nutshell▸active'),false)
        reset()
    })
    await section("messages", async function ()
    {
        reset()
        post.emit('nutshell.message','one')
        post.emit('nutshell.message',{error:'two',symbol:'✘'})
        post.emit('nutshell.message','three',{body:'more'})
        compare(turns.msgs.length,3)
        compare(turns.msgs[0],{text:'one',level:'info',symbol:'⦿',fg:undefined,body:undefined,timeout:undefined,time:turns.msgs[0].time})
        compare(turns.msgs[1].level,'error')
        compare(turns.msgs[1].symbol,'✘')
        compare(turns.msgs[2].body,'more')
        compare((turns.msgs[0].time <= Date.now()),true)
        compare((turns.msgs[0].time > 0),true)
        for (i = 0; i < 250; i++)
        {
            post.emit('nutshell.message',`m${i}`)
        }
        compare(turns.msgs.length,200)
        compare(turns.msgs[199].text,'m249')
        compare(turns.msgs[0].text,'m50')
        turns.clear()
        compare(turns.msgs.length,0)
    })
    await section("drawing", async function ()
    {
        reset()
        open()
        post.emit('nutshell.message','one')
        post.emit('nutshell.message',{error:'two'})
        ked.screen.init()
        nutshell.draw()
        y = turns.cells.y
        compare(ked.screen.get_char(0,y),msgbubble.CAP_L)
        compare(ked.screen.get_char(1,y),'⦿')
        compare(row(y).slice(2, 6),' one')
        compare(ked.screen.get_char(6,y),msgbubble.CAP_R)
        compare(ked.screen.get_char(1,y + 1),'⚠')
        compare(row(y + 2).trim(),'')
        compare(ked.screen.get_bg(1,y),theme.message.info.bg)
        compare(ked.screen.get_bg(1,y + 1),theme.message.error.bg)
        compare(ked.screen.get_bg(0,y),theme.nutshell.bg)
        compare(ked.screen.get_bg(30,y),theme.nutshell.bg)
        compare(ked.screen.get_bg(30,nutshell.cells.y),theme.nutshell.frame)
        reset()
        ked.screen.init()
        nutshell.draw()
        compare(row(nutshell.cells.y).trim(),'')
    })
    await section("the newest message stays at the bottom", async function ()
    {
        reset()
        open()
        rows = turns.cells.rows
        for (i = 0; i < rows + 5; i++)
        {
            post.emit('nutshell.message',`m${i}`)
        }
        ked.screen.init()
        nutshell.draw()
        y = turns.cells.y
        compare(row(y + rows - 1).includes(`m${rows + 4}`),true)
        compare(row(y).includes("m5"),true)
        turns.onWheel({type:'wheel',dir:'up',cell:[3,y + 1]})
        ked.screen.init()
        nutshell.draw()
        compare(row(y + rows - 1).includes(`m${rows + 3}`),true)
        compare(row(y).includes("m4"),true)
        for (i = 0; i < 50; i++)
        {
            turns.onWheel({type:'wheel',dir:'up',cell:[3,y + 1]})
        }
        ked.screen.init()
        nutshell.draw()
        compare(row(y).includes("m0"),true)
        for (i = 0; i < 50; i++)
        {
            turns.onWheel({type:'wheel',dir:'down',cell:[3,y + 1]})
        }
        ked.screen.init()
        nutshell.draw()
        compare(row(y + rows - 1).includes(`m${rows + 4}`),true)
        compare(turns.onWheel({type:'wheel',dir:'up',cell:[3,0]}),undefined)
        post.emit('nutshell.message','fresh')
        ked.screen.init()
        nutshell.draw()
        compare(row(y + rows - 1).includes('fresh'),true)
        reset()
    })
    await section("narrow bubbles are cut", async function ()
    {
        reset()
        open()
        post.emit('nutshell.message','x'.repeat(ked.t.cols() + 20))
        ked.screen.init()
        nutshell.draw()
        y = turns.cells.y
        compare(ked.screen.get_char(ked.t.cols() - 1,y),msgbubble.CAP_R)
        compare(ked.screen.get_char(ked.t.cols() - 2,y),'…')
        reset()
    })
}
toExport["nutshell"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQVUsVUFBQTtJQUFPOztPQUNDLFlBQVg7O09BQ1csY0FBWDs7T0FDWSxnQkFBUDs7QUFFWixTQUFXLElBQUk7QUFDZixXQUFXLElBQUk7QUFDZixRQUFXLFNBQVM7O0FBRXBCOztJQUNJLFNBQVMsVUFBVTtJQUNuQixTQUFTO0lBQ1QsTUFBTTtXQUNOLElBQUk7OztBQUVSOztJQUNJLFNBQVMsVUFBVTtJQUNuQixTQUFTO1dBQ1QsSUFBSTs7O0FBRVIsZ0JBQU07O2tEQUNELE9BQUksSUFBSSxFQUFFLG9EQUFRLGNBQUs7O2VBQU0sSUFBSSxPQUFPLFNBQVMsRUFBRTtPQUFHLEtBQUs7Ozs7OztRQU14RDtRQUNBLE9BQU8sT0FBTyxNQUFNO1FBQ0YsUUFBbEIsU0FBUyxTQUFXO1FBRXBCO1FBQ29CLFFBQXBCLFNBQVMsTUFBTSxFQUFPO1FBQ0YsUUFBcEIsU0FBUyxNQUFNLEtBQU8sSUFBSSxFQUFFO1FBQ1IsUUFBcEIsU0FBUyxNQUFNLEtBQU8sU0FBUztRQUNRLFFBQXZDLFNBQVMsTUFBTSxJQUFJLFNBQVMsTUFBTSxLQUFPLElBQUksRUFBRTtRQUMzQixRQUFwQixPQUFPLE1BQU0sS0FBUyxPQUFPLFNBQVM7UUFDbEIsUUFBcEIsTUFBTSxNQUFNLEVBQVUsU0FBUyxNQUFNLElBQUk7UUFDckIsUUFBcEIsTUFBTSxNQUFNLEtBQVUsU0FBUyxTQUFTO1FBQ3BCLFFBQXBCLE1BQU0sTUFBTSxLQUFVLElBQUksRUFBRTtRQUU1QjtRQUNrQixRQUFsQixPQUFPLE1BQU0sS0FBTzs7OztRQUlwQjtRQUNBLElBQUksTUFBTTtRQUNTLFFBQW5CLFNBQVMsVUFBWTtRQUNGLFFBQW5CLFNBQVMsT0FBWTtRQUNjLFFBQW5DLElBQUksUUFBUSxJQUFJLG1CQUFxQjtRQUNyQyxJQUFJLE1BQU07UUFDUyxRQUFuQixTQUFTLFNBQVk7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
