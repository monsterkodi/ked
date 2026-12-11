var toExport = {}
var _k_ = {min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var bottom, capture, cols, editor, free, grip, h, i, mouse, msg, nutshell, open, orig, press, prompt, reset, ret, row, rows, saved, send, sent, text, turns, y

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
    await section("the divider resizes the nutshell", async function ()
    {
        reset()
        delete config.data.nutshell
        open()
        grip = nutshell.grip
        mouse = function (type, row, col = 10)
        {
            return grip.onMouse({type:type,cell:[col,row],button:'left'})
        }
        compare(grip.cells.y,nutshell.cells.y)
        compare(grip.cells.rows,1)
        compare(grip.cells.x,0)
        compare(grip.cells.cols,ked.t.cols())
        ked.screen.init()
        nutshell.draw()
        compare(row(grip.cells.y).trim(),'')
        mouse('move',grip.cells.y)
        compare(grip.hover,true)
        ked.screen.init()
        nutshell.draw()
        compare(row(grip.cells.y).includes('╌╌╌'),true)
        compare(row(grip.cells.y).trim().length,ked.t.cols())
        h = nutshell.height()
        y = grip.cells.y
        mouse('press',y)
        mouse('drag',y - 2)
        ked.arrange()
        compare(nutshell.height(),h + 2)
        compare(nutshell.cells.rows,h + 2)
        compare(ked.session.get('nutshell▸height'),h + 2)
        mouse('drag',nutshell.cells.y + 3)
        ked.arrange()
        compare(nutshell.height(),h + 2 - 3)
        mouse('drag',0)
        ked.arrange()
        compare(nutshell.height(),parseInt(ked.t.rows() / 2))
        mouse('drag',ked.t.rows() - 1)
        ked.arrange()
        compare(nutshell.height(),3)
        mouse('release',ked.t.rows() - 1)
        mouse('drag',0)
        compare(nutshell.height(),3)
        mouse('move',0)
        compare(grip.hover,false)
        ked.screen.init()
        nutshell.draw()
        compare(row(nutshell.cells.y).trim(),'')
        delete nutshell.sized
        compare(nutshell.height(),10)
        nutshell.sized = 7
        compare(nutshell.height(),7)
        delete nutshell.sized
        ked.session.set('nutshell▸height',undefined)
        reset()
    })
    await section("showMessage can skip the titlemsg", async function ()
    {
        reset()
        msg = ked.title.titlemsg
        msg.clear()
        cocoTools.showMessage({title:'both'})
        compare(msg.text,'both')
        compare(turns.msgs.length,1)
        msg.clear()
        cocoTools.showMessage({title:'only here',nutshellOnly:true})
        compare(msg.text,undefined)
        compare(turns.msgs.map(function (m)
        {
            return m.text
        }),['both','only here'])
        cocoTools.showMessage({title:'with body',body:'b',nutshellOnly:true})
        compare(ked.title.titletabs.tabs.length,0)
        compare(turns.msgs.slice(-1)[0].body,'b')
        reset()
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
