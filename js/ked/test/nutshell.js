var toExport = {}
var _k_ = {min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var capture, editor, free, grip, h, i, mouse, msg, nutshell, open, orig, press, prompt, reset, ret, row, rows, send, sent, text, turns, y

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
        compare(nutshell.height(),ked.t.rows() - 3)
        mouse('drag',ked.t.rows() - 1)
        ked.arrange()
        mouse('release',ked.t.rows() - 1)
        mouse('drag',0)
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
            ked.title.titletabs.active = {text:''}
            text = cocoTools.promptText()
            compare(text,'alpha\nbeta')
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
        await section("alt+cmd+c without a selection only opens the prompt", async function ()
        {
            reset()
            ked.title.titletabs.active = null
            editor.state.loadLines(['alpha','beta'])
            editor.state.setMainCursor(0,0)
            compare(cocoTools.promptText(false),'')
            compare(cocoTools.promptText(),'alpha')
            compare(nutshell.hidden(),true)
            prompt.state.loadLines(['first','last line'])
            prompt.state.setMainCursor(0,0)
            press('alt+cmd+c')
            compare(nutshell.visible(),true)
            compare(prompt.hasFocus(),true)
            compare(prompt.state.getText(),'first\nlast line')
            compare(prompt.state.mainCursor(),[9,1])
            compare(editor.state.getText(),'alpha\nbeta')
            editor.grabFocus()
            editor.state.setSelections([[0,1,4,1]])
            compare(cocoTools.promptText(false),'beta')
            press('alt+cmd+c')
            compare(prompt.state.getText(),'beta')
            compare(prompt.state.mainCursor(),[4,0])
            compare(prompt.hasFocus(),true)
            reset()
            ked.title.titletabs.active = {text:''}
            reset()
        })
        await section("ctrl+alt+cmd+c keeps the cursor lines as the fallback", async function ()
        {
            reset()
            ked.title.titletabs.active = null
            editor.state.loadLines(['alpha','beta'])
            editor.state.setMainCursor(0,1)
            press('ctrl+alt+cmd+c')
            compare(prompt.state.getText(),'beta')
            compare(nutshell.hidden(),true)
            compare(editor.hasFocus(),true)
            editor.state.setSelections([[0,0,3,0]])
            press('ctrl+alt+cmd+c')
            compare(prompt.state.getText(),'beta\n\nalp')
            ked.title.titletabs.active = {text:''}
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
        await section("esc gives the focus back", async function ()
        {
            reset()
            open()
            ked.focusHistory = []
            editor.grabFocus()
            compare(ked.focusName,'editor')
            prompt.grabFocus()
            compare(ked.focusName,'nutshell_prompt')
            compare(ked.focusHistory,['editor'])
            press('esc')
            compare(ked.focusName,'editor')
            compare(editor.hasFocus(),true)
            compare(prompt.hasFocus(),false)
            compare(ked.focusHistory,['nutshell_prompt'])
            prompt.grabFocus()
            press('esc')
            compare(ked.focusName,'editor')
            prompt.grabFocus()
            prompt.state.loadLines(['select me'])
            prompt.state.setSelections([[0,0,6,0]])
            press('esc')
            compare(ked.focusName,'nutshell_prompt')
            compare(prompt.state.s.selections,[])
            press('esc')
            compare(ked.focusName,'editor')
            reset()
        })
        await section("the focus returns to the last view that is still there", async function ()
        {
            reset()
            open()
            ked.focusHistory = []
            post.emit('focus','gone_view')
            post.emit('focus','nutshell_prompt')
            compare(ked.focusHistory,['editor','gone_view'])
            press('esc')
            compare(ked.focusName,'editor')
            ked.focusHistory = []
            editor.grabFocus()
            prompt.grabFocus()
            ked.focusHistory = ['nutshell_prompt','gone_view','nutshell_prompt']
            press('esc')
            compare(ked.focusName,'editor')
            ked.focusHistory = []
            prompt.grabFocus()
            compare(ked.focusName,'nutshell_prompt')
            ked.focusHistory = []
            press('esc')
            compare(ked.focusName,'editor')
            editor.grabFocus()
            for (i = 0; i < 20; i++)
            {
                post.emit('focus',`v${i}`)
            }
            compare(ked.focusHistory.length,8)
            compare(ked.focusHistory.slice(-1)[0],'v18')
            editor.grabFocus()
            reset()
        })
        await section("cmd+return sends the prompt as well", async function ()
        {
            reset()
            open()
            ked.coco = {}
            prompt.state.loadLines(['via return'])
            prompt.grabFocus()
            ;[sent,orig] = capture()
            press('cmd+return')
            post.emit = orig
            compare(sent.filter(function (s)
            {
                return s[0] === 'coco.prompt'
            }),[['coco.prompt','via return',{startTurn:true}]])
            compare(prompt.state.getText(),'')
            compare(turns.msgs.slice(-1)[0].text,'via return')
            prompt.state.loadLines(['stay'])
            editor.state.loadLines(['alpha','beta'])
            editor.grabFocus()
            ;[sent,orig] = capture()
            press('cmd+return')
            post.emit = orig
            compare(sent.filter(function (s)
            {
                return s[0] === 'coco.prompt'
            }),[])
            compare(prompt.state.getText(),'stay')
            nutshell.hide()
            prompt.grabFocus()
            ;[sent,orig] = capture()
            press('cmd+return')
            post.emit = orig
            compare(sent.filter(function (s)
            {
                return s[0] === 'coco.prompt'
            }),[])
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVM7SUFBSzs7T0FDTCxXQUFaOztPQUNZLFlBQVo7O09BQ1ksZ0JBQVo7T0FBc0IsYUFBdEI7O09BQ1ksY0FBWjs7T0FDWSxnQkFBUDs7QUFFWixTQUFXLElBQUk7QUFDZixXQUFXLElBQUk7QUFDZixRQUFXLFNBQVM7QUFDcEIsU0FBVyxTQUFTOztBQUVwQjs7SUFDSSxTQUFTLFVBQVU7SUFDbkIsU0FBUztJQUNULE1BQU07SUFDTixPQUFPLE1BQU0sV0FBVztJQUN4QixPQUFPLE1BQU07V0FDTixTQUFTO0lBQ2hCLE9BQU87V0FDUCxJQUFJOzs7QUFFUjs7OztJQUNJO0lBQ0EsT0FBTyxLQUFLO0lBQ1osS0FBSyxpQkFBUSxPQUFNOztRQUNmLEtBQUssTUFBTSxPQUFPLE9BQU87ZUFDekIsS0FBSyxNQUFNLE1BQU0sT0FBTyxPQUFPOztZQUNsQyxLQUFLOzs7QUFFVixrQkFBUTs7V0FDSixJQUFJLE1BQU0sTUFBTSxRQUFRLFNBQVM7OztBQUVyQzs7SUFDSSxTQUFTLFVBQVU7SUFDbkIsU0FBUztXQUNULElBQUk7OztBQUVSLGdCQUFNOztrREFDRCxPQUFJLElBQUksRUFBRSxvREFBUSxjQUFLOztlQUFNLElBQUksT0FBTyxTQUFTLEVBQUU7T0FBRyxLQUFLOzs7Ozs7UUFNeEQ7UUFDQSxPQUFPLE9BQU8sTUFBTTtRQUNGLFFBQWxCLFNBQVMsU0FBVztRQUVwQjtRQUNvQixRQUFwQixTQUFTLE1BQU0sRUFBTztRQUNGLFFBQXBCLFNBQVMsTUFBTSxLQUFPLElBQUksRUFBRTtRQUNSLFFBQXBCLFNBQVMsTUFBTSxLQUFPLFNBQVM7UUFDUSxRQUF2QyxTQUFTLE1BQU0sSUFBSSxTQUFTLE1BQU0sS0FBTyxJQUFJLEVBQUU7UUFDM0IsUUFBcEIsT0FBTyxNQUFNLEtBQVMsT0FBTyxTQUFTO1FBQ2xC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
