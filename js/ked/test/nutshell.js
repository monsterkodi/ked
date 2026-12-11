var toExport = {}
var _k_ = {min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var bottom, capture, cols, editor, free, i, nutshell, open, orig, press, prompt, reset, ret, row, rows, saved, send, sent, text, turns, y

import kxk from "../../kxk.js"
let post = kxk.post
let keyinfo = kxk.keyinfo

import mode from "../edit/mode.js"

import theme from "../theme/theme.js"

import cocoTools from "../util/cocoTools.js"
import config from "../util/config.js"

import harness from "../util/harness.js"

import msgbubble from "../view/base/msgbubble.js"

editor = ked.editor
nutshell = ked.nutshell
turns = nutshell.turns
prompt = nutshell.prompt

reset = function ()
{
    nutshell.setActive(false)
    nutshell.hide()
    turns.clear()
    prompt.state.loadLines([''])
    prompt.state.clearHistory()
    delete nutshell.lastSent
    editor.grabFocus()
    return ked.arrange()
}

capture = function ()
{
    var orig, sent

    sent = []
    orig = post.emit
    post.emit = function (event, ...args)
    {
        sent.push([event].concat(args))
        return orig.apply(post,[event].concat(args))
    }
    return [sent,orig]
}

press = function (combo)
{
    return ked.onKey(combo,keyinfo.forCombo(combo))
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
        compare(nutshell.cells.rows,nutshell.height())
        compare(nutshell.cells.y + nutshell.cells.rows,ked.t.rows())
        compare(editor.cells.rows,free - nutshell.height())
        compare(turns.cells.y,nutshell.cells.y + 1)
        compare(turns.cells.rows,nutshell.height() - 2)
        compare(turns.cells.cols,ked.t.cols() - 2)
        compare(turns.cells.x,1)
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
        compare(ked.screen.get_char(0,y),' ')
        compare(ked.screen.get_char(1,y),msgbubble.CAP_L)
        compare(ked.screen.get_char(2,y),'⦿')
        compare(row(y).slice(3, 7),' one')
        compare(ked.screen.get_char(7,y),msgbubble.CAP_R)
        compare(ked.screen.get_char(2,y + 1),'⚠')
        compare(row(y + 2).trim(),'')
        compare(ked.screen.get_bg(2,y),theme.message.info.bg)
        compare(ked.screen.get_bg(2,y + 1),theme.message.error.bg)
        compare(ked.screen.get_bg(0,y),theme.nutshell.bg)
        compare(ked.screen.get_bg(1,y),theme.nutshell.bg)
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
        compare(ked.screen.get_char(ked.t.cols() - 2,y),msgbubble.CAP_R)
        compare(ked.screen.get_char(ked.t.cols() - 3,y),'…')
        compare(ked.screen.get_char(ked.t.cols() - 1,y),' ')
        reset()
    })
    await section("prompt", async function ()
    {
        await section("the prompt takes the bottom rows", async function ()
        {
            reset()
            open()
            cols = ked.t.cols()
            bottom = nutshell.cells.y + nutshell.height()
            compare(prompt.cells.rows,1)
            compare(prompt.cells.cols,cols - 2)
            compare(prompt.cells.x,1)
            compare(prompt.cells.y,bottom - 1)
            compare(turns.cells.y,nutshell.cells.y + 1)
            compare(turns.cells.rows,nutshell.height() - 2)
            prompt.state.loadLines(['a','b','c'])
            ked.arrange()
            compare(prompt.cells.rows,3)
            compare(prompt.cells.y,bottom - 3)
            compare(turns.cells.rows,nutshell.height() - 4)
            prompt.state.loadLines((function() { var r = []; for (var i = 0; i < 20; i++){ r.push(i); } return r; }).apply(this).map(function (i)
            {
                return `l${i}`
            }))
            ked.arrange()
            compare(prompt.cells.rows,6)
            compare(turns.cells.rows,nutshell.height() - 7)
            prompt.state.loadLines(['x'.repeat(cols * 2 + 5)])
            ked.arrange()
            compare(prompt.cells.rows,3)
            reset()
        })
        await section("height and auto expand rows come from the config", async function ()
        {
            reset()
            saved = config.data.nutshell
            delete config.data.nutshell
            compare(nutshell.height(),10)
            compare(nutshell.maxAutoExpandRows(),6)
            config.data.nutshell = {height:8,maxAutoExpandRows:3}
            compare(nutshell.height(),8)
            compare(nutshell.maxAutoExpandRows(),3)
            open()
            compare(nutshell.cells.rows,8)
            prompt.state.loadLines((function() { var r = []; for (var i = 0; i < 20; i++){ r.push(i); } return r; }).apply(this).map(function (i)
            {
                return `l${i}`
            }))
            ked.arrange()
            compare(prompt.cells.rows,3)
            compare(turns.cells.rows,8 - 1 - 3)
            config.data.nutshell = {height:100,maxAutoExpandRows:50}
            ked.arrange()
            compare(nutshell.cells.rows,parseInt(ked.t.rows() / 2))
            compare(prompt.cells.rows,nutshell.cells.rows - 2)
            config.data.nutshell = {height:'x',maxAutoExpandRows:0}
            compare(nutshell.height(),10)
            compare(nutshell.maxAutoExpandRows(),1)
            config.data.nutshell = saved
            reset()
        })
        await section("the prompt is a wrapped markdown editor", async function ()
        {
            reset()
            open()
            compare(prompt.state.wrappable,true)
            prompt.state.loadLines(['a','b'])
            ked.arrange()
            compare(prompt.state.wrap.ranges,[[0,1]])
            prompt.state.insert('\nc')
            ked.arrange()
            compare(prompt.state.wrap.ranges,[[0,prompt.state.s.lines.length - 1]])
            compare(prompt.state.syntax.ext,'md')
            compare(mode.isActive(prompt.state,'markd'),true)
            reset()
        })
        await section("keys go to the prompt while it has the focus", async function ()
        {
            reset()
            open()
            prompt.grabFocus()
            compare(prompt.hasFocus(),true)
            compare(editor.hasFocus(),false)
            text = editor.state.getText()
            press('x')
            press('y')
            compare(prompt.state.getText(),'xy')
            compare(editor.state.getText(),text)
            ked.onKey('return',{key:'return',combo:'return',char:'\n',mod:''})
            press('z')
            compare(prompt.state.getText(),'xy\nz')
            editor.grabFocus()
            press('q')
            compare(prompt.state.getText(),'xy\nz')
            reset()
        })
        await section("the cursor after return is drawn where the next key lands", async function ()
        {
            reset()
            open()
            prompt.grabFocus()
            ret = function ()
            {
                return ked.onKey('return',{key:'return',combo:'return',char:'\n',mod:''})
            }
            press('a')
            press('b')
            ret()
            ked.draw()
            compare(prompt.state.mainCursor(),[0,1])
            compare(prompt.state.allCursorsWithOffsets()[0].slice(0,2),[0,1])
            compare(prompt.cursorCell(prompt.state.mainCursor()),[0,1])
            compare(prompt.state.s.view,[0,0])
            press('x')
            ked.draw()
            compare(prompt.state.getText(),'ab\nx')
            compare(prompt.state.mainCursor(),[1,1])
            compare(prompt.cursorCell(prompt.state.mainCursor()),[1,1])
            compare(prompt.state.s.view,[0,0])
            ret()
            ret()
            ked.draw()
            compare(prompt.state.mainCursor(),[0,3])
            compare(prompt.cursorCell(prompt.state.mainCursor()),[0,_k_.min(3,prompt.cells.rows - 1)])
            reset()
        })
        await section("alt+cmd+c fills the prompt and focuses it", async function ()
        {
            reset()
            editor.state.loadLines(['alpha','beta'])
            editor.state.setMainCursor(0,0)
            text = cocoTools.promptText()
            compare(!_k_.empty((text)),true)
            compare(nutshell.hidden(),true)
            ;[sent,orig] = capture()
            press('alt+cmd+c')
            post.emit = orig
            compare(nutshell.visible(),true)
            compare(nutshell.active,true)
            compare(prompt.state.getText(),text)
            compare(prompt.hasFocus(),true)
            compare(sent.filter(function (s)
            {
                return s[0] === 'coco.prompt'
            }),[])
            prompt.state.loadLines(['old'])
            editor.grabFocus()
            press('alt+cmd+c')
            compare(prompt.state.getText(),text)
            compare(prompt.hasFocus(),true)
            prompt.state.undo()
            compare(prompt.state.getText(),'old')
            reset()
        })
        await section("alt+cmd+c in the prompt sends it", async function ()
        {
            reset()
            open()
            ked.coco = {}
            prompt.state.loadLines(['hello','','','world','',''])
            prompt.grabFocus()
            ;[sent,orig] = capture()
            press('alt+cmd+c')
            post.emit = orig
            compare(sent.filter(function (s)
            {
                return s[0] === 'coco.prompt'
            }),[['coco.prompt','hello\n\nworld',{startTurn:true}]])
            compare(prompt.state.getText(),'')
            compare(turns.msgs.length,1)
            compare(turns.msgs[0].text,'hello')
            compare(turns.msgs[0].body,'hello\n\nworld')
            compare(nutshell.lastSent,'hello\n\nworld')
            compare(prompt.hasFocus(),true)
            delete ked.coco
            reset()
        })
        await section("the same prompt is not sent twice", async function ()
        {
            reset()
            open()
            ked.coco = {}
            prompt.grabFocus()
            send = function (text)
            {
                prompt.state.loadLines(text.split('\n'))
                ;[sent,orig] = capture()
                press('alt+cmd+c')
                post.emit = orig
                return sent.filter(function (s)
                {
                    return s[0] === 'coco.prompt'
                }).length
            }
            compare(send('same'),1)
            compare(send('same'),0)
            compare(send('other'),1)
            compare(send('same'),1)
            compare(send('same'),0)
            compare(prompt.state.getText(),'same')
            compare(turns.msgs.map(function (m)
            {
                return m.text
            }).slice(-1),['same'])
            delete ked.coco
            reset()
        })
        await section("an empty prompt is not sent", async function ()
        {
            reset()
            open()
            ked.coco = {}
            prompt.grabFocus()
            prompt.state.loadLines(['  ',''])
            ;[sent,orig] = capture()
            press('alt+cmd+c')
            post.emit = orig
            compare(sent.filter(function (s)
            {
                return s[0] === 'coco.prompt'
            }),[])
            compare(turns.msgs.length,0)
            delete ked.coco
            reset()
        })
        await section("without coco the prompt stays", async function ()
        {
            reset()
            open()
            delete ked.coco
            prompt.grabFocus()
            prompt.state.loadLines(['keep me'])
            ;[sent,orig] = capture()
            press('alt+cmd+c')
            post.emit = orig
            compare(sent.filter(function (s)
            {
                return s[0] === 'coco.prompt'
            }),[])
            compare(sent.filter(function (s)
            {
                return s[0] === 'message'
            }).length,1)
            compare(prompt.state.getText(),'keep me')
            compare(nutshell.lastSent,undefined)
            reset()
        })
        await section("ctrl+alt+cmd+c appends without focus", async function ()
        {
            reset()
            editor.state.loadLines(['alpha','beta'])
            editor.state.setMainCursor(0,0)
            text = cocoTools.promptText()
            compare(!_k_.empty((text)),true)
            compare(nutshell.hidden(),true)
            press('ctrl+alt+cmd+c')
            compare(prompt.state.getText(),text)
            compare(nutshell.hidden(),true)
            compare(editor.hasFocus(),true)
            press('ctrl+alt+cmd+c')
            compare(prompt.state.getText(),`${text}\n\n${text}`)
            compare(editor.hasFocus(),true)
            reset()
        })
    })
}
toExport["nutshell"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQU87SUFBSzs7T0FDSixXQUFYOztPQUNXLFlBQVg7O09BQ1csZ0JBQVg7T0FBcUIsYUFBckI7O09BQ1csY0FBWDs7T0FDWSxnQkFBUDs7QUFFWixTQUFXLElBQUk7QUFDZixXQUFXLElBQUk7QUFDZixRQUFXLFNBQVM7QUFDcEIsU0FBVyxTQUFTOztBQUVwQjs7SUFDSSxTQUFTLFVBQVU7SUFDbkIsU0FBUztJQUNULE1BQU07SUFDTixPQUFPLE1BQU0sV0FBVztJQUN4QixPQUFPLE1BQU07V0FDTixTQUFTO0lBQ2hCLE9BQU87V0FDUCxJQUFJOzs7QUFFUjs7OztJQUNJO0lBQ0EsT0FBTyxLQUFLO0lBQ1osS0FBSyxpQkFBUSxPQUFNOztRQUNmLEtBQUssTUFBTSxPQUFPLE9BQU87ZUFDekIsS0FBSyxNQUFNLE1BQU0sT0FBTyxPQUFPOztZQUNsQyxLQUFLOzs7QUFFVixrQkFBUTs7V0FDSixJQUFJLE1BQU0sTUFBTSxRQUFRLFNBQVM7OztBQUVyQzs7SUFDSSxTQUFTLFVBQVU7SUFDbkIsU0FBUztXQUNULElBQUk7OztBQUVSLGdCQUFNOztrREFDRCxPQUFJLElBQUksRUFBRSxvREFBUSxjQUFLOztlQUFNLElBQUksT0FBTyxTQUFTLEVBQUU7T0FBRyxLQUFLOzs7Ozs7UUFNeEQ7UUFDQSxPQUFPLE9BQU8sTUFBTTtRQUNGLFFBQWxCLFNBQVMsU0FBVztRQUVwQjtRQUNvQixRQUFwQixTQUFTLE1BQU0sRUFBTztRQUNGLFFBQXBCLFNBQVMsTUFBTSxLQUFPLElBQUksRUFBRTtRQUNSLFFBQXBCLFNBQVMsTUFBTSxLQUFPLFNBQVM7UUFDUSxRQUF2QyxTQUFTLE1BQU0sSUFBSSxTQUFTLE1BQU0sS0FBTyxJQUFJLEVBQUU7UUFDM0IsUUFBcEIsT0FBTyxNQUFNLEtBQVMsT0FBTyxTQUFTO1FBQ2xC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
