var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var back, cached, capture, click, color, cols, csz, draw, editor, enter, fg, file, flat, forget, free, grip, h, i, m, many, mouse, msg, msgs, nutshell, open, orig, press, prompt, reader, reset, ret, round, row, rows, saved, scroll, send, sent, sentOf, stored, text, turns, x, y

import kxk from "../../kxk.js"
let post = kxk.post
let keyinfo = kxk.keyinfo
let noon = kxk.noon

import mode from "../edit/mode.js"

import theme from "../theme/theme.js"

import cocoTools from "../util/cocoTools.js"
import cocoTrans from "../util/cocoTrans.js"
import config from "../util/config.js"
import syntax from "../util/syntax.js"

import fs from "fs"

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
    await section("prompts and answers arrive expanded", async function ()
    {
        reset()
        post.emit('nutshell.message','ask',{symbol:'❯',body:'ask\nmore'})
        post.emit('nutshell.message','answer',{symbol:'❮',body:'answer\nmore'})
        post.emit('nutshell.message','tool',{symbol:'⚙',body:'tool\nmore'})
        post.emit('nutshell.message','plain')
        compare(turns.msgs.map(function (m)
        {
            return m.expanded
        }),[true,true,undefined,undefined])
        compare(turns.rowList().length,4 + 2 + 2)
        turns.msgs[0].expanded = false
        compare(turns.rowList().length,4 + 2)
        turns.clear()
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
    await section("the nutshell is restored by the session", async function ()
    {
        forget = function ()
        {
            turns.clear()
            prompt.state.loadLines([''])
            delete nutshell.lastSent
            delete nutshell.sized
            nutshell.active = false
            nutshell.isVisible = false
            ked.session.del('nutshell')
            return editor.grabFocus()
        }
        reset()
        open()
        post.emit('nutshell.message','one',{symbol:'✔',fg:'#0f0'})
        post.emit('nutshell.message',{error:'two',body:'line a\nline b'})
        prompt.state.loadLines(['draft','  - not sent: yet','last'])
        nutshell.lastSent = 'was sent'
        nutshell.resize(7)
        prompt.grabFocus()
        saved = turns.msgs.slice()
        nutshell.save()
        compare(ked.session.get('nutshell▸draft'),'draft\n  - not sent: yet\nlast')
        compare(ked.session.get('nutshell▸sent'),'was sent')
        compare(ked.session.get('nutshell▸active'),true)
        compare(ked.session.get('nutshell▸height'),7)
        compare(ked.session.get('nutshell▸focus'),true)
        compare(ked.session.get('nutshell▸turns').length,2)
        forget()
        ked.session.set('nutshell▸turns',saved)
        ked.session.set('nutshell▸draft','draft\n  - not sent: yet\nlast')
        ked.session.set('nutshell▸sent','was sent')
        ked.session.set('nutshell▸active',true)
        ked.session.set('nutshell▸height',7)
        ked.session.set('nutshell▸focus',true)
        nutshell.restore()
        compare(nutshell.visible(),true)
        compare(nutshell.active,true)
        compare(nutshell.height(),7)
        flat = function (list)
        {
            return list.map(function (m)
            {
                return [m.text,m.level,m.symbol,m.fg,m.body,m.time]
            })
        }
        compare(flat(turns.msgs),flat(saved))
        compare(prompt.state.getText(),'draft\n  - not sent: yet\nlast')
        compare(prompt.state.mainCursor(),[4,2])
        compare(prompt.state.isDirty(),false)
        compare(nutshell.lastSent,'was sent')
        compare(editor.hasFocus(),true)
        nutshell.restoreFocus()
        compare(prompt.hasFocus(),true)
        forget()
        reset()
    })
    await section("a new process takes the nutshell over from the old session", async function ()
    {
        ked.session.del('nutshell')
        post.emit('session.merge',{files:{},nutshell:{draft:'kept',active:true,height:9,turns:[{text:'t',level:'info',symbol:'',time:1}]}})
        compare(ked.session.get('nutshell▸draft'),'kept')
        compare(ked.session.get('nutshell▸active'),true)
        compare(ked.session.get('nutshell▸height'),9)
        compare(ked.session.get('nutshell▸turns').length,1)
        ked.session.del('nutshell')
        post.emit('session.merge',{files:{}})
        compare(ked.session.get('nutshell'),undefined)
        ked.session.del('nutshell')
    })
    await section("the session values survive the noon format", async function ()
    {
        msgs = [{text:'a: b',level:'info',symbol:'✉︎',fg:[0,255,0],body:'- one\n#x\n| pipe\n\nlead',time:1},{text:' lead and trail ',level:'error',symbol:'⚠',fg:undefined,body:undefined,timeout:0,time:2},{text:'',level:'info',symbol:'',time:3}]
        back = noon.parse(noon.stringify({nutshell:{turns:msgs}},{indent:4,maxalign:8}))
        compare(back.nutshell.turns.map(function (m)
        {
            return m.text
        }),['a: b',' lead and trail ',''])
        compare(back.nutshell.turns[0],msgs[0])
        compare(back.nutshell.turns[1].timeout,0)
        reset()
        turns.clear()
        var list = _k_.list(msgs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            m = list[_a_]
            post.emit('nutshell.message',m.text,m)
        }
        nutshell.save()
        stored = ked.session.get('nutshell▸turns')
        compare(stored.map(function (m)
        {
            return Object.keys(m).filter(function (k)
            {
                return !(m[k] != null)
            })
        }),[[],[],[]])
        round = noon.parse(noon.stringify({turns:stored},{indent:4,maxalign:8}))
        compare(round.turns.map(function (m)
        {
            return m.text
        }),['a: b',' lead and trail ',''])
        compare(round.turns[0].body,msgs[0].body)
        compare(round.turns[0].fg,[0,255,0])
        compare(round.turns[1].body,undefined)
        compare(round.turns[1].fg,undefined)
        reset()
    })
    await section("restored turns are sanitized", async function ()
    {
        reset()
        ked.session.set('nutshell▸turns',[{text:'a',level:'info',symbol:'⦿',fg:'undefined',body:'undefined',timeout:0,time:1},{text:'b',level:'error',symbol:'⚠',fg:[1,2],body:'',time:2},{text:'c',level:'info',symbol:'x',fg:[1,2,'z'],body:5,time:'x'},{text:'d',level:'info',symbol:'x',fg:[1,2,3],body:'real',timeout:5,time:4}])
        nutshell.restore()
        compare(turns.msgs.map(function (m)
        {
            return m.text
        }),['a','b','c','d'])
        compare(turns.msgs.map(function (m)
        {
            return m.fg
        }),[undefined,undefined,undefined,[1,2,3]])
        compare(turns.msgs.map(function (m)
        {
            return m.body
        }),[undefined,undefined,undefined,'real'])
        compare(turns.msgs.map(function (m)
        {
            return m.time
        }),[1,2,0,4])
        ked.session.del('nutshell')
        turns.clear()
        reset()
    })
    await section("the session of the nutshell is cleaned", async function ()
    {
        reset()
        ked.session.del('nutshell')
        nutshell.save()
        compare(ked.session.get('nutshell▸turns'),undefined)
        compare(ked.session.get('nutshell▸draft'),undefined)
        compare(ked.session.get('nutshell▸sent'),undefined)
        ked.session.set('nutshell▸turns',[{text:5},'x',{text:'ok',level:'info',symbol:'⦿',time:1},null,{level:'info'}])
        nutshell.restore()
        compare(turns.msgs.map(function (m)
        {
            return m.text
        }),['ok'])
        many = (function() { var r = []; for (var i = 0; i < 300; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            return {text:`m${i}`,level:'info',symbol:'⦿',time:i}
        })
        ked.session.set('nutshell▸turns',many)
        nutshell.restore()
        compare(turns.msgs.length,200)
        compare(turns.msgs[0].text,'m100')
        ked.session.del('nutshell')
        turns.clear()
        nutshell.restore()
        compare(turns.msgs,[])
        compare(nutshell.hidden(),true)
        nutshell.restoreFocus()
        compare(editor.hasFocus(),true)
        ked.session.set('nutshell▸focus',true)
        nutshell.restore()
        nutshell.restoreFocus()
        compare(editor.hasFocus(),true)
        ked.session.del('nutshell')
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
    await section("a click expands the body below its bubble", async function ()
    {
        reset()
        open()
        click = function (y, col = 3)
        {
            return turns.onMouse({type:'press',button:'left',cell:[turns.cells.x + col,y]})
        }
        post.emit('nutshell.message','first')
        post.emit('nutshell.message','with body',{body:'one\ntwo\n\nfour'})
        post.emit('nutshell.message','last')
        y = turns.cells.y
        draw = function ()
        {
            ked.screen.init()
            return nutshell.draw()
        }
        draw()
        compare(row(y + 1).includes('with body'),true)
        compare(row(y + 1).includes('▸'),true)
        compare(row(y).includes('▸'),false)
        compare(row(y + 2).includes('last'),true)
        compare(click(y),undefined)
        compare(click(y + 2),undefined)
        draw()
        compare(row(y + 2).includes('last'),true)
        compare(click(y + 1),{redraw:true})
        draw()
        compare(row(y + 1).includes('▾'),true)
        compare(row(y + 2).trim(),'one')
        compare(row(y + 3).trim(),'two')
        compare(row(y + 4).trim(),'')
        compare(row(y + 5).trim(),'four')
        compare(row(y + 6).includes('last'),true)
        compare(row(y + 2).indexOf('one'),turns.cells.x + 3)
        compare(ked.screen.get_char(turns.cells.x + 3,y + 2),'o')
        compare(click(y + 2),undefined)
        compare(click(y + 6),undefined)
        compare(click(y + 1),{redraw:true})
        draw()
        compare(row(y + 1).includes('▸'),true)
        compare(row(y + 2).includes('last'),true)
        compare(turns.entries().map(function (e)
        {
            return e.expanded
        }),[undefined,undefined,undefined])
        reset()
    })
    await section("a long body wraps and is cut", async function ()
    {
        reset()
        open()
        cols = turns.cells.cols
        post.emit('nutshell.message','big',{body:'x'.repeat(cols * 2)})
        post.emit('nutshell.message','next')
        y = turns.cells.y
        turns.onMouse({type:'press',button:'left',cell:[turns.cells.x + 3,y]})
        ked.screen.init()
        nutshell.draw()
        compare(row(y + 1).trim().length,cols - 3)
        compare(row(y + 2).trim().length,cols - 3)
        compare(row(y + 3).trim().length,6)
        compare(row(y + 4).includes('next'),true)
        turns.clear()
        post.emit('nutshell.message','huge',{body:(function() { var r = []; for (var i = 0; i < 150; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            return `l${i}`
        }).join('\n')})
        turns.onMouse({type:'press',button:'left',cell:[turns.cells.x + 3,y]})
        compare(turns.rowList().length,1 + 100 + 1)
        compare(turns.rowList().slice(-1)[0].line,'… 50 more lines')
        turns.clear()
        post.emit('nutshell.message','tabs',{body:'a\tb'})
        turns.onMouse({type:'press',button:'left',cell:[turns.cells.x + 3,y]})
        compare(turns.rowList()[1].line.includes('\t'),false)
        reset()
    })
    await section("the turns have a scrollbar in the right margin", async function ()
    {
        reset()
        open()
        scroll = turns.scroll
        csz = [10,20]
        rows = turns.cells.rows
        compare(scroll.cells.x,turns.cells.x + turns.cells.cols)
        compare(scroll.cells.y,turns.cells.y)
        compare(scroll.cells.cols,1)
        compare(scroll.cells.rows,rows)
        compare(turns.totalRows(),0)
        compare(scroll.isActive(),false)
        compare(scroll.knobHeight(csz),0)
        for (i = 0; i < rows * 3; i++)
        {
            post.emit('nutshell.message',`m${i}`)
        }
        compare(turns.totalRows(),rows * 3)
        compare(scroll.isActive(),true)
        compare(turns.viewTopRow(),rows * 2)
        compare(scroll.knobHeight(csz),parseInt(rows * rows / (rows * 3) * 20))
        compare(scroll.knobOffset(csz),rows * 20 - scroll.knobHeight(csz))
        turns.setScrollTop(0)
        compare(turns.offset,rows * 2)
        compare(turns.viewTopRow(),0)
        compare(scroll.knobOffset(csz),0)
        turns.setScrollTop(rows)
        compare(turns.offset,rows)
        turns.setScrollTop(9999)
        compare(turns.offset,0)
        turns.setScrollTop(-5)
        compare(turns.offset,rows * 2)
        ked.t.cellsz = csz
        scroll.hover = true
        scroll.onMouse({type:'press',button:'left',cell:[scroll.cells.x,scroll.cells.y],pixel:[scroll.cells.x * 10,scroll.cells.y * 20 + 1]})
        compare(scroll.doDrag,true)
        compare(turns.offset,rows * 2)
        scroll.onMouse({type:'drag',button:'left',cell:[scroll.cells.x,scroll.cells.y + rows - 1],pixel:[scroll.cells.x * 10,(scroll.cells.y + rows) * 20 - 1]})
        compare(turns.offset,0)
        scroll.onMouse({type:'release',button:'left',cell:[scroll.cells.x,scroll.cells.y + rows - 1]})
        compare(scroll.doDrag,undefined)
        ked.screen.init()
        nutshell.draw()
        turns.clear()
        compare(scroll.isActive(),false)
        reset()
    })
    await section("expanded bodies are highlighted by the language of their part", async function ()
    {
        reset()
        open()
        file = ked.testFile('coco/hl.jsonl')
        fs.copyFileSync(ked.testPath('files/coco/session.jsonl'),file)
        var list1 = _k_.list(new cocoTrans(file,0).read())
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            m = list1[_b_]
            post.emit('nutshell.message',m.text,m)
        }
        y = turns.cells.y
        x = turns.cells.x + 3
        fg = function (cx, cy)
        {
            return ked.screen.get_fg(cx,cy)
        }
        draw = function ()
        {
            ked.screen.init()
            return nutshell.draw()
        }
        color = function (clss)
        {
            return syntax.themeColor(clss)
        }
        turns.msgs = [turns.msgs[1]]
        turns.msgs[0].expanded = true
        draw()
        compare(row(y).includes('tool: Bash list files'),true)
        compare(row(y + 1).trim(),'ls -la')
        compare(fg(x,y + 1),color('keyword'))
        compare(fg(x + 3,y + 1),color('punct argument'))
        compare(row(y + 2).trim(),'')
        compare(row(y + 3).trim(),'file1')
        compare(fg(x,y + 3),color('text'))
        compare(fg(x,y + 3) !== fg(x,y + 1),true)
        turns.clear()
        post.emit('nutshell.message','plain',{body:'one'})
        turns.msgs[0].expanded = true
        draw()
        compare(fg(x,y + 1),theme.message.info.fg)
        compare((turns.msgs[0].bodyRows != null),true)
        turns.msgs[0].expanded = false
        compare(turns.rowList().length,1)
        compare(turns.msgs[0].bodyRows,undefined)
        turns.clear()
        var list2 = _k_.list(new cocoTrans(file,0).read())
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            m = list2[_c_]
            post.emit('nutshell.message',m.text,m)
        }
        turns.msgs[2].expanded = true
        turns.rowList()
        cached = turns.msgs[2].bodyRows
        turns.rowList()
        compare(turns.msgs[2].bodyRows === cached,true)
        fs.rmSync(file,{force:true})
        reset()
    })
    await section("expanded rows scroll like bubbles", async function ()
    {
        reset()
        open()
        rows = turns.cells.rows
        post.emit('nutshell.message','top',{body:'b1\nb2\nb3'})
        for (i = 0; i < rows; i++)
        {
            post.emit('nutshell.message',`m${i}`)
        }
        y = turns.cells.y
        turns.msgs[0].expanded = true
        compare(turns.rowList().length,1 + 3 + rows)
        ked.screen.init()
        nutshell.draw()
        compare(row(y + rows - 1).includes(`m${rows - 1}`),true)
        for (i = 0; i < 50; i++)
        {
            turns.onWheel({type:'wheel',dir:'up',cell:[3,y + 1]})
        }
        ked.screen.init()
        nutshell.draw()
        compare(row(y).includes('top'),true)
        compare(row(y + 1).trim(),'b1')
        reset()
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
        await section("the prompt bubble comes from the transcript while coco follows it", async function ()
        {
            reset()
            open()
            ked.coco = {feeding:(function ()
            {
                return true
            })}
            prompt.state.loadLines(['from the feed'])
            prompt.grabFocus()
            press('alt+cmd+c')
            compare(turns.msgs.length,0)
            compare(nutshell.lastSent,'from the feed')
            delete ked.coco
            reset()
        })
        await section("a body is read from the transcript by its reference", async function ()
        {
            reset()
            open()
            file = ked.testFile('coco/body.jsonl')
            fs.copyFileSync(ked.testPath('files/coco/session.jsonl'),file)
            reader = new cocoTrans(file,0)
            var list3 = _k_.list(reader.read())
            for (var _d_ = 0; _d_ < list3.length; _d_++)
            {
                m = list3[_d_]
                post.emit('nutshell.message',m.text,m)
            }
            compare(turns.msgs.map(function (m)
            {
                return m.text
            }),['first prompt','tool: Bash list files','tool: Edit a.kode','All done.','prompt as a list','tool: Read name.kode'])
            compare(turns.msgs[0].time,Date.parse('2026-12-11T05:00:01.000Z'))
            compare(turns.msgs[1].symbol,'⚙')
            compare(turns.bodyOf(turns.msgs[1]),'ls -la\n\nfile1\nfile2')
            compare(turns.bodyOf(turns.msgs[3]),'All done.\n\nMore detail below.')
            compare(turns.msgs[1].body,undefined)
            turns.setMsgs(turns.entries())
            compare(turns.bodyOf(turns.msgs[1]),'ls -la\n\nfile1\nfile2')
            compare(turns.msgs[1].ref.kind,'tool')
            turns.msgs[0].ref.file = 'wrong'
            compare(turns.bodyOf(turns.msgs[0]),'')
            post.emit('nutshell.message','plain',{body:'direct'})
            compare(turns.bodyOf(turns.msgs.slice(-1)[0]),'direct')
            turns.setMsgs([{text:'x',level:'info',ref:'junk'},{text:'y',level:'info',ref:{file:5}}])
            compare(turns.msgs.map(function (m)
            {
                return m.ref
            }),[undefined,undefined])
            fs.rmSync(file,{force:true})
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
        await section("return in a blank row below a blank row sends the prompt", async function ()
        {
            reset()
            open()
            ked.coco = {}
            enter = function ()
            {
                return ked.onKey('return',{key:'return',combo:'return',char:'\n',mod:''})
            }
            sentOf = function ()
            {
                ;[sent,orig] = capture()
                enter()
                post.emit = orig
                return sent.filter(function (s)
                {
                    return s[0] === 'coco.prompt'
                })
            }
            prompt.state.loadLines(['hello'])
            prompt.toEnd()
            prompt.grabFocus()
            compare(sentOf(),[])
            compare(prompt.state.getText(),'hello\n')
            compare(sentOf(),[])
            compare(prompt.state.getText(),'hello\n\n')
            compare(sentOf(),[['coco.prompt','hello',{startTurn:true}]])
            compare(prompt.state.getText(),'')
            compare(turns.msgs.slice(-1)[0].text,'hello')
            compare(prompt.hasFocus(),true)
            delete nutshell.lastSent
            prompt.state.loadLines(['a','','b'])
            prompt.toEnd()
            compare(sentOf(),[])
            compare(prompt.state.getText(),'a\n\nb\n')
            prompt.state.loadLines(['a','','','b'])
            prompt.state.setCursors([[0,1]])
            compare(sentOf(),[])
            prompt.state.loadLines(['x','',''])
            prompt.state.setCursors([[0,1]])
            compare(sentOf(),[])
            prompt.state.setCursors([[0,2],[0,1]])
            compare(sentOf(),[])
            prompt.state.loadLines(['','',''])
            prompt.toEnd()
            compare(sentOf(),[])
            prompt.state.loadLines(['x','',''])
            prompt.toEnd()
            editor.state.loadLines(['q'])
            editor.grabFocus()
            compare(sentOf(),[])
            compare(prompt.state.getText(),'x\n\n')
            editor.state.loadLines([''])
            delete ked.coco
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVM7SUFBSztJQUFROztPQUNiLFdBQVo7O09BQ1ksWUFBWjs7T0FDWSxnQkFBWjtPQUFzQixnQkFBdEI7T0FBZ0MsYUFBaEM7T0FBdUMsYUFBdkM7O09BQ0gsU0FBQTs7T0FDZSxjQUFaOztPQUNZLGdCQUFQOztBQUVaLFNBQVcsSUFBSTtBQUNmLFdBQVcsSUFBSTtBQUNmLFFBQVcsU0FBUztBQUNwQixTQUFXLFNBQVM7O0FBRXBCOztJQUNJLFNBQVMsVUFBVTtJQUNuQixTQUFTO0lBQ1QsTUFBTTtJQUNOLE9BQU8sTUFBTSxXQUFXO0lBQ3hCLE9BQU8sTUFBTTtXQUNOLFNBQVM7SUFDaEIsT0FBTztXQUNQLElBQUk7OztBQUVSOzs7O0lBQ0k7SUFDQSxPQUFPLEtBQUs7SUFDWixLQUFLLGlCQUFRLE9BQU07O1FBQ2YsS0FBSyxNQUFNLE9BQU8sT0FBTztlQUN6QixLQUFLLE1BQU0sTUFBTSxPQUFPLE9BQU87O1lBQ2xDLEtBQUs7OztBQUVWLGtCQUFROztXQUNKLElBQUksTUFBTSxNQUFNLFFBQVEsU0FBUzs7O0FBRXJDOztJQUNJLFNBQVMsVUFBVTtJQUNuQixTQUFTO1dBQ1QsSUFBSTs7O0FBRVIsZ0JBQU07O2tEQUNELE9BQUksSUFBSSxFQUFFLG9EQUFRLGNBQUs7O2VBQU0sSUFBSSxPQUFPLFNBQVMsRUFBRTtPQUFHLEtBQUs7Ozs7OztRQU14RDtRQUNBLE9BQU8sT0FBTyxNQUFNO1FBQ0YsUUFBbEIsU0FBUyxTQUFXO1FBRXBCO1FBQ29CLFFBQXBCLFNBQVMsTUFBTSxFQUFPO1FBQ0YsUUFBcEIsU0FBUyxNQUFNLEtBQU8sSUFBSSxFQUFFO1FBQ1IsUUFBcEIsU0FBUyxNQUFNLEtBQU8sU0FBUztRQUNRLFFBQXZDLFNBQVMsTUFBTSxJQUFJLFNBQVMsTUFBTSxLQUFPLElBQUksRUFBRTtRQUMzQixRQUFwQixPQUFPLE1BQU0sS0FBUyxPQUFPLFNBQVM7UUFDbEIsUUFBcEIsTUFBTSxNQUFNLEVBQVUsU0FBUyxNQUFNLElBQUk7UUFDckIsUUFBcEIsTUFBTSxNQUFNLEtBQVUsU0FBUyxXQUFXO1FBQ3RCLFFBQXBCLE1BQU0sTUFBTSxLQUFVLElBQUksRUFBRSxTQUFTO1FBQ2pCLFFBQXBCLE1BQU0sTUFBTSxFQUFVO1FBRXRCO1FBQ2tCLFFBQWxCLE9BQU8sTUFBTSxLQUFPOzs7O1FBSXBCO1FBQ0EsSUFBSSxNQUFNO1FBQ1MsUUFBbkIsU0FBUyxVQUFZO1FBQ0YsUUFBbkIsU0FBUyxPQUFZO1FBQ2MsUUFBbkMsSUFBSSxRQUFRLElBQUksbUJBQXFCO1FBQ3JDLElBQUksTUFBTTtRQUNTLFFBQW5CLFNBQVMsU0FBWTtRQUNGLFFBQW5CLFNBQVMsT0FBWTtRQUNjLFFBQW5DLElBQUksUUFBUSxJQUFJLG1CQUFxQjtRQUNyQzs7OztRQUlBO1FBQ0EsS0FBSyxLQUFLLG1CQUFtQjtRQUM3QixLQUFLLEtBQUssb0JBQW1CLE1BQU0sTUFBTSxPQUFPO1FBQ2hELEtBQUssS0FBSyxtQkFBbUIsU0FBUSxLQUFLO1FBQ3hCLFFBQWxCLE1BQU0sS0FBSyxPQUFTO1FBQ0YsUUFBbEIsTUFBTSxLQUFLLElBQVMsS0FBSyxNQUFNLE1BQU0sT0FBTyxPQUFPLElBQUksR0FBRyxVQUFVLEtBQUssVUFBVSxRQUFRLFVBQVUsS0FBSyxNQUFNLEtBQUssR0FBRztRQUNuRyxRQUFyQixNQUFNLEtBQUssR0FBRyxNQUFTO1FBQ0YsUUFBckIsTUFBTSxLQUFLLEdBQUcsT0FBUztRQUNGLFFBQXJCLE1BQU0sS0FBSyxHQUFHLEtBQVM7UUFDWSxTQUFsQyxNQUFNLEtBQUssR0FBRyxRQUFRLEtBQUssT0FBUztRQUNaLFNBQXhCLE1BQU0sS0FBSyxHQUFHLE9BQU8sR0FBSzthQUV2QixJQUFLLE9BQUk7O1lBQ1QsS0FBSyxLQUFLLHVCQUF1Qjs7UUFDbkIsUUFBbEIsTUFBTSxLQUFLLE9BQVM7UUFDQyxRQUFyQixNQUFNLEtBQUssS0FBSyxLQUFPO1FBQ0YsUUFBckIsTUFBTSxLQUFLLEdBQUcsS0FBUztRQUV2QixNQUFNO1FBQ1ksUUFBbEIsTUFBTSxLQUFLLE9BQVM7Ozs7UUFLcEI7UUFDQSxLQUFLLEtBQUssbUJBQW1CLE9BQVMsT0FBTyxJQUFJLEtBQUs7UUFDdEQsS0FBSyxLQUFLLG1CQUFtQixVQUFTLE9BQU8sSUFBSSxLQUFLO1FBQ3RELEtBQUssS0FBSyxtQkFBbUIsUUFBUyxPQUFPLElBQUssS0FBSztRQUN2RCxLQUFLLEtBQUssbUJBQW1CO1FBQ0ssUUFBbEMsTUFBTSxLQUFLLGNBQUs7O21CQUFNLEVBQUU7WUFBYSxLQUFLLEtBQUssVUFBVTtRQUNsQyxRQUF2QixNQUFNLFVBQVUsT0FBUyxJQUFJLElBQUk7UUFFakMsTUFBTSxLQUFLLEdBQUcsV0FBVztRQUNGLFFBQXZCLE1BQU0sVUFBVSxPQUFTLElBQUk7UUFFN0IsTUFBTTs7OztRQUlOO2VBQ08sT0FBTyxLQUFLO1FBQ25CO1FBQ0EsT0FBTyxTQUFTO1FBQ2hCLGtCQUFRLE1BQUssS0FBSSxNQUFJOzttQkFBTSxLQUFLLFNBQVEsS0FBSyxLQUFLLE1BQU0sSUFBSSxLQUFLLE9BQU87O1FBRXhELFFBQWhCLEtBQUssTUFBTSxFQUFPLFNBQVMsTUFBTTtRQUNqQixRQUFoQixLQUFLLE1BQU0sS0FBTztRQUNGLFFBQWhCLEtBQUssTUFBTSxFQUFPO1FBQ0YsUUFBaEIsS0FBSyxNQUFNLEtBQU8sSUFBSSxFQUFFO1FBRXhCLElBQUksT0FBTztRQUNYLFNBQVM7UUFDZ0IsUUFBekIsSUFBSSxLQUFLLE1BQU0sR0FBRyxPQUFTO1FBRTNCLE1BQU0sT0FBTyxLQUFLLE1BQU07UUFDYixRQUFYLEtBQUssTUFBUTtRQUNiLElBQUksT0FBTztRQUNYLFNBQVM7UUFDeUIsUUFBbEMsSUFBSSxLQUFLLE1BQU0sR0FBRyxTQUFTLE9BQVM7UUFDRixRQUFsQyxJQUFJLEtBQUssTUFBTSxHQUFHLE9BQU8sT0FBVyxJQUFJLEVBQUU7UUFFMUMsSUFBSSxTQUFTO1FBQ2IsSUFBSSxLQUFLLE1BQU07UUFDZixNQUFNLFFBQVE7UUFDZCxNQUFNLE9BQVEsSUFBRTtRQUNoQixJQUFJO1FBQ2lCLFFBQXJCLFNBQVMsU0FBYyxJQUFFO1FBQ0osUUFBckIsU0FBUyxNQUFNLEtBQVEsSUFBRTtRQUNVLFFBQW5DLElBQUksUUFBUSxJQUFJLG1CQUFxQixJQUFFO1FBRXZDLE1BQU0sT0FBTyxTQUFTLE1BQU0sSUFBRTtRQUM5QixJQUFJO1FBQ2lCLFFBQXJCLFNBQVMsU0FBYyxJQUFFLElBQUU7UUFFM0IsTUFBTSxPQUFPO1FBQ2IsSUFBSTtRQUNpQixRQUFyQixTQUFTLFNBQWMsSUFBSSxFQUFFLFNBQU87UUFFcEMsTUFBTSxPQUFPLElBQUksRUFBRSxTQUFPO1FBQzFCLElBQUk7UUFFSixNQUFNLFVBQVUsSUFBSSxFQUFFLFNBQU87UUFDN0IsTUFBTSxPQUFPO1FBRWIsTUFBTSxPQUFPO1FBQ0YsUUFBWCxLQUFLLE1BQVE7UUFDYixJQUFJLE9BQU87UUFDWCxTQUFTO1FBQ29CLFFBQTdCLElBQUksU0FBUyxNQUFNLEdBQUcsT0FBUztlQUV4QixTQUFTO1FBQ0UsUUFBbEIsU0FBUyxTQUFXO1FBQ3BCLFNBQVMsUUFBUTtRQUNDLFFBQWxCLFNBQVMsU0FBVztlQUNiLFNBQVM7UUFDaEIsSUFBSSxRQUFRLElBQUksa0JBQWtCO1FBQ2xDOzs7O1FBSUE7O1lBQ0ksTUFBTTtZQUNOLE9BQU8sTUFBTSxXQUFXO21CQUNqQixTQUFTO21CQUNULFNBQVM7WUFDaEIsU0FBUyxTQUFZO1lBQ3JCLFNBQVMsWUFBWTtZQUNyQixJQUFJLFFBQVEsSUFBSTttQkFDaEIsT0FBTzs7UUFFWDtRQUNBO1FBQ0EsS0FBSyxLQUFLLG1CQUFtQixPQUFNLE9BQU8sSUFBSSxHQUFHO1FBQ2pELEtBQUssS0FBSyxvQkFBbUIsTUFBTSxNQUFNLEtBQUs7UUFDOUMsT0FBTyxNQUFNLFdBQVcsUUFBUSxvQkFBb0I7UUFDcEQsU0FBUyxXQUFXO1FBQ3BCLFNBQVMsT0FBTztRQUNoQixPQUFPO1FBQ1AsUUFBUSxNQUFNLEtBQUs7UUFDbkIsU0FBUztRQUUwQixRQUFuQyxJQUFJLFFBQVEsSUFBSSxrQkFBcUI7UUFDRixRQUFuQyxJQUFJLFFBQVEsSUFBSSxpQkFBcUI7UUFDRixRQUFuQyxJQUFJLFFBQVEsSUFBSSxtQkFBcUI7UUFDRixRQUFuQyxJQUFJLFFBQVEsSUFBSSxtQkFBcUI7UUFDRixRQUFuQyxJQUFJLFFBQVEsSUFBSSxrQkFBcUI7UUFDSSxRQUF6QyxJQUFJLFFBQVEsSUFBSSxrQkFBa0IsT0FBUztRQUUzQztRQUNBLElBQUksUUFBUSxJQUFJLGlCQUFpQjtRQUNqQyxJQUFJLFFBQVEsSUFBSSxpQkFBaUI7UUFDakMsSUFBSSxRQUFRLElBQUksZ0JBQWlCO1FBQ2pDLElBQUksUUFBUSxJQUFJLGtCQUFrQjtRQUNsQyxJQUFJLFFBQVEsSUFBSSxrQkFBa0I7UUFDbEMsSUFBSSxRQUFRLElBQUksaUJBQWtCO1FBRWxDLFNBQVM7UUFDbUIsUUFBNUIsU0FBUyxVQUFxQjtRQUNGLFFBQTVCLFNBQVMsT0FBcUI7UUFDRixRQUE1QixTQUFTLFNBQXFCO1FBQzlCLGlCQUFROzttQkFBUyxLQUFLLGNBQUs7O3dCQUFPLEVBQUUsS0FBSyxFQUFFLE1BQU0sRUFBRSxPQUFPLEVBQUUsR0FBRyxFQUFFLEtBQUssRUFBRTs7O1FBQzVDLFFBQTVCLEtBQUssTUFBTSxNQUFtQixLQUFLO1FBQ1AsUUFBNUIsT0FBTyxNQUFNLFVBQWlCO1FBQ0YsUUFBNUIsT0FBTyxNQUFNLGNBQWtCLEVBQUU7UUFDTCxRQUE1QixPQUFPLE1BQU0sVUFBaUI7UUFDRixRQUE1QixTQUFTLFNBQXFCO1FBQ0YsUUFBNUIsT0FBTyxXQUF1QjtRQUM5QixTQUFTO1FBQ21CLFFBQTVCLE9BQU8sV0FBdUI7UUFDOUI7UUFDQTs7OztRQUlBLElBQUksUUFBUSxJQUFJO1FBQ2hCLEtBQUssS0FBSyxpQkFBaUIsU0FBUyxVQUFVLE1BQU0sT0FBTyxPQUFPLEtBQUssT0FBTyxFQUFFLFFBQVEsS0FBSyxJQUFJLE1BQU0sT0FBTyxPQUFPLEdBQUcsS0FBSztRQUMxRixRQUFuQyxJQUFJLFFBQVEsSUFBSSxrQkFBcUI7UUFDRixRQUFuQyxJQUFJLFFBQVEsSUFBSSxtQkFBcUI7UUFDRixRQUFuQyxJQUFJLFFBQVEsSUFBSSxtQkFBcUI7UUFDSSxRQUF6QyxJQUFJLFFBQVEsSUFBSSxrQkFBa0IsT0FBUztRQUUzQyxJQUFJLFFBQVEsSUFBSTtRQUNoQixLQUFLLEtBQUssaUJBQWlCO1FBQ0MsUUFBNUIsSUFBSSxRQUFRLElBQUksWUFBYztRQUM5QixJQUFJLFFBQVEsSUFBSTs7OztRQUloQixTQUNLLEtBQUssT0FBTyxNQUFNLE9BQU8sT0FBTyxLQUFLLElBQUksRUFBRSxJQUFJLEdBQUcsS0FBSyw0QkFBNEIsS0FBSyxJQUN4RixLQUFLLG1CQUFtQixNQUFNLFFBQVEsT0FBTyxJQUFJLEdBQUcsVUFBVSxLQUFLLFVBQVUsUUFBUSxFQUFFLEtBQUssSUFDNUYsS0FBSyxHQUFHLE1BQU0sT0FBTyxPQUFPLEdBQUcsS0FBSztRQUV6QyxPQUFPLEtBQUssTUFBTSxLQUFLLFdBQVcsVUFBVSxNQUFNLFFBQVEsT0FBTyxFQUFFLFNBQVM7UUFDbkMsUUFBekMsS0FBSyxTQUFTLE1BQU0sY0FBSzs7bUJBQU0sRUFBRTtZQUFXLE9BQU8sbUJBQW1CO1FBQzdCLFFBQXpDLEtBQUssU0FBUyxNQUFNLEdBQXVCLEtBQUs7UUFDUCxRQUF6QyxLQUFLLFNBQVMsTUFBTSxHQUFHLFFBQW9CO1FBRTNDO1FBQ0EsTUFBTTs0QkFDRzs7O1lBQUw7WUFDQSxLQUFLLEtBQUssbUJBQW1CLEVBQUUsS0FBSzs7UUFDeEMsU0FBUztRQUNULFNBQVMsSUFBSSxRQUFRLElBQUk7UUFDa0MsUUFBM0QsT0FBTyxjQUFLOzttQkFBTSxPQUFPLEtBQUssR0FBRyxpQkFBUTs7eUJBQVUsRUFBRTs7O1FBQ3JELFFBQVEsS0FBSyxNQUFNLEtBQUssV0FBVyxNQUFNLFNBQVMsT0FBTyxFQUFFLFNBQVM7UUFDckMsUUFBL0IsTUFBTSxNQUFNLGNBQUs7O21CQUFNLEVBQUU7WUFBUyxPQUFPLG1CQUFtQjtRQUM3QixRQUEvQixNQUFNLE1BQU0sR0FBRyxLQUFrQixLQUFLLEdBQUc7UUFDVixRQUEvQixNQUFNLE1BQU0sR0FBRyxJQUFtQixFQUFFLElBQUk7UUFDVCxRQUEvQixNQUFNLE1BQU0sR0FBRyxLQUFrQjtRQUNGLFFBQS9CLE1BQU0sTUFBTSxHQUFHLEdBQWtCO1FBQ2pDOzs7O1FBSUE7UUFDQSxJQUFJLFFBQVEsSUFBSSxtQkFDWCxLQUFLLElBQUksTUFBTSxPQUFPLE9BQU8sSUFBSSxHQUFHLFlBQVksS0FBSyxZQUFZLFFBQVEsRUFBRSxLQUFLLElBQ2hGLEtBQUssSUFBSSxNQUFNLFFBQVEsT0FBTyxJQUFJLElBQUksRUFBRSxHQUFHLEtBQUssR0FBRyxLQUFLLElBQ3hELEtBQUssSUFBSSxNQUFNLE9BQU8sT0FBTyxJQUFJLElBQUksRUFBRSxFQUFFLEtBQUssS0FBSyxFQUFFLEtBQUssTUFDMUQsS0FBSyxJQUFJLE1BQU0sT0FBTyxPQUFPLElBQUksSUFBSSxFQUFFLEVBQUUsR0FBRyxLQUFLLE9BQU8sUUFBUSxFQUFFLEtBQUs7UUFFNUUsU0FBUztRQUN1QixRQUFoQyxNQUFNLEtBQUssY0FBSzs7bUJBQU0sRUFBRTtZQUFXLElBQUksSUFBSSxJQUFJO1FBQ2YsUUFBaEMsTUFBTSxLQUFLLGNBQUs7O21CQUFNLEVBQUU7WUFBVyxVQUFVLFVBQVUsV0FBVyxFQUFFLEVBQUU7UUFDdEMsUUFBaEMsTUFBTSxLQUFLLGNBQUs7O21CQUFNLEVBQUU7WUFBVyxVQUFVLFVBQVUsVUFBVTtRQUNqQyxRQUFoQyxNQUFNLEtBQUssY0FBSzs7bUJBQU0sRUFBRTtZQUFXLEVBQUUsRUFBRSxFQUFFO1FBQ3pDLElBQUksUUFBUSxJQUFJO1FBQ2hCLE1BQU07UUFDTjs7OztRQUlBO1FBQ0EsSUFBSSxRQUFRLElBQUk7UUFDaEIsU0FBUztRQUN5QixRQUFsQyxJQUFJLFFBQVEsSUFBSSxrQkFBb0I7UUFDRixRQUFsQyxJQUFJLFFBQVEsSUFBSSxrQkFBb0I7UUFDRixRQUFsQyxJQUFJLFFBQVEsSUFBSSxpQkFBb0I7UUFFcEMsSUFBSSxRQUFRLElBQUksbUJBQW1CLEtBQUssR0FBRyxLQUFLLEtBQUssS0FBSyxNQUFNLE9BQU8sT0FBTyxJQUFJLEtBQUssR0FBRyxNQUFNLE1BQU07UUFDdEcsU0FBUztRQUNxQixRQUE5QixNQUFNLEtBQUssY0FBSzs7bUJBQU0sRUFBRTtZQUFTO1FBRWpDLHNHQUFpQixjQUFLOztvQkFBTyxTQUFTLElBQUksTUFBTSxPQUFPLE9BQU8sSUFBSSxLQUFLOztRQUN2RSxJQUFJLFFBQVEsSUFBSSxpQkFBaUI7UUFDakMsU0FBUztRQUNTLFFBQWxCLE1BQU0sS0FBSyxPQUFTO1FBQ0QsUUFBbkIsTUFBTSxLQUFLLEdBQUcsS0FBTztRQUVyQixJQUFJLFFBQVEsSUFBSTtRQUNoQixNQUFNO1FBQ04sU0FBUztRQUNFLFFBQVgsTUFBTTtRQUNZLFFBQWxCLFNBQVMsU0FBVztRQUNwQixTQUFTO1FBQ1MsUUFBbEIsT0FBTyxXQUFhO1FBRXBCLElBQUksUUFBUSxJQUFJLGlCQUFpQjtRQUNqQyxTQUFTO1FBQ1QsU0FBUztRQUNTLFFBQWxCLE9BQU8sV0FBYTtRQUNwQixJQUFJLFFBQVEsSUFBSTtRQUNoQjs7OztRQUlBO1FBQ0EsTUFBTSxJQUFJLE1BQU07UUFDaEIsSUFBSTtRQUVKLFVBQVUsYUFBWSxNQUFNO1FBQ1QsUUFBbkIsSUFBSSxLQUFpQjtRQUNGLFFBQW5CLE1BQU0sS0FBSyxPQUFVO1FBQ3JCLElBQUk7UUFFSixVQUFVLGFBQVksTUFBTSxZQUFZLGFBQWE7UUFDbEMsUUFBbkIsSUFBSSxLQUFpQjtRQUNTLFFBQTlCLE1BQU0sS0FBSyxjQUFLOzttQkFBTSxFQUFFO1lBQVMsT0FBTztRQUV4QyxVQUFVLGFBQVksTUFBTSxZQUFZLEtBQUssSUFBSSxhQUFhO1FBQzlCLFFBQWhDLElBQUksTUFBTSxVQUFVLEtBQUssT0FBUztRQUNkLFFBQXBCLE1BQU0sa0JBQVMsS0FBTztRQUN0Qjs7OztRQUlBO1FBQ0E7UUFDQSxLQUFLLEtBQUssbUJBQW1CO1FBQzdCLEtBQUssS0FBSyxvQkFBbUIsTUFBTTtRQUNuQyxJQUFJLE9BQU87UUFDWCxTQUFTO1FBQ1QsSUFBSSxNQUFNLE1BQU07UUFDVyxRQUEzQixJQUFJLE9BQU8sU0FBUyxFQUFFLEdBQU87UUFDRixRQUEzQixJQUFJLE9BQU8sU0FBUyxFQUFFLEdBQU8sVUFBVTtRQUNaLFFBQTNCLElBQUksT0FBTyxTQUFTLEVBQUUsR0FBTztRQUNGLFFBQTNCLElBQUksU0FBRyxNQUFzQjtRQUNGLFFBQTNCLElBQUksT0FBTyxTQUFTLEVBQUUsR0FBTyxVQUFVO1FBQ1osUUFBM0IsSUFBSSxPQUFPLFNBQVMsRUFBRSxJQUFFLEdBQUs7UUFDRixRQUEzQixJQUFJLElBQUUsR0FBRyxPQUFvQjtRQUNGLFFBQTNCLElBQUksT0FBTyxPQUFPLEVBQUUsR0FBUyxNQUFNLFFBQVEsS0FBSztRQUNyQixRQUEzQixJQUFJLE9BQU8sT0FBTyxFQUFFLElBQUUsR0FBTyxNQUFNLFFBQVEsTUFBTTtRQUN0QixRQUEzQixJQUFJLE9BQU8sT0FBTyxFQUFFLEdBQVMsTUFBTSxTQUFTO1FBQ2pCLFFBQTNCLElBQUksT0FBTyxPQUFPLEVBQUUsR0FBUyxNQUFNLFNBQVM7UUFDakIsUUFBM0IsSUFBSSxPQUFPLE9BQU8sR0FBRyxHQUFRLE1BQU0sU0FBUztRQUNMLFFBQXZDLElBQUksT0FBTyxPQUFPLEdBQUcsU0FBUyxNQUFNLEdBQUssTUFBTSxTQUFTO1FBRXhEO1FBQ0EsSUFBSSxPQUFPO1FBQ1gsU0FBUztRQUNvQixRQUE3QixJQUFJLFNBQVMsTUFBTSxHQUFHLE9BQVM7Ozs7UUFJL0I7UUFDQTtRQUNBLGtCQUFRLEdBQUUsTUFBSTs7bUJBQUssTUFBTSxTQUFRLEtBQUssUUFBUSxPQUFPLE9BQU8sTUFBTSxNQUFNLE1BQU0sSUFBRSxJQUFJOztRQUNwRixLQUFLLEtBQUssbUJBQW1CO1FBQzdCLEtBQUssS0FBSyxtQkFBbUIsYUFBWSxLQUFLO1FBQzlDLEtBQUssS0FBSyxtQkFBbUI7UUFDN0IsSUFBSSxNQUFNLE1BQU07UUFDaEI7O1lBQ0ksSUFBSSxPQUFPO21CQUNYLFNBQVM7O1FBRWI7UUFDK0IsUUFBL0IsSUFBSSxJQUFFLEdBQUcsU0FBUyxhQUFlO1FBQ0YsUUFBL0IsSUFBSSxJQUFFLEdBQUcsU0FBUyxLQUFlO1FBQ0YsUUFBL0IsSUFBSSxHQUFHLFNBQVMsS0FBaUI7UUFDRixRQUEvQixJQUFJLElBQUUsR0FBRyxTQUFTLFFBQWU7UUFFdEIsUUFBWCxNQUFNLEdBQU87UUFDRixRQUFYLE1BQU0sSUFBRSxHQUFLO1FBQ2I7UUFDMEIsUUFBMUIsSUFBSSxJQUFFLEdBQUcsU0FBUyxRQUFVO1FBRWpCLFFBQVgsTUFBTSxJQUFFLElBQUssT0FBTztRQUNwQjtRQUMwQixRQUExQixJQUFJLElBQUUsR0FBRyxTQUFTLEtBQVU7UUFDRixRQUExQixJQUFJLElBQUUsR0FBRyxPQUFtQjtRQUNGLFFBQTFCLElBQUksSUFBRSxHQUFHLE9BQW1CO1FBQ0YsUUFBMUIsSUFBSSxJQUFFLEdBQUcsT0FBbUI7UUFDRixRQUExQixJQUFJLElBQUUsR0FBRyxPQUFtQjtRQUNGLFFBQTFCLElBQUksSUFBRSxHQUFHLFNBQVMsUUFBVTtRQUNGLFFBQTFCLElBQUksSUFBRSxHQUFHLFFBQVEsT0FBVyxNQUFNLE1BQU0sSUFBSTtRQUNILFFBQXpDLElBQUksT0FBTyxTQUFTLE1BQU0sTUFBTSxJQUFFLEVBQUUsSUFBRSxHQUFLO1FBRWhDLFFBQVgsTUFBTSxJQUFFLEdBQUs7UUFDRixRQUFYLE1BQU0sSUFBRSxHQUFLO1FBRUYsUUFBWCxNQUFNLElBQUUsSUFBSyxPQUFPO1FBQ3BCO1FBQzBCLFFBQTFCLElBQUksSUFBRSxHQUFHLFNBQVMsS0FBVTtRQUNGLFFBQTFCLElBQUksSUFBRSxHQUFHLFNBQVMsUUFBVTtRQUNXLFFBQXZDLE1BQU0sVUFBVSxjQUFLOzttQkFBTSxFQUFFO1lBQWEsVUFBVSxVQUFVO1FBQzlEOzs7O1FBSUE7UUFDQTtRQUNBLE9BQU8sTUFBTSxNQUFNO1FBQ25CLEtBQUssS0FBSyxtQkFBbUIsT0FBTSxLQUFLLElBQUksT0FBTyxPQUFLO1FBQ3hELEtBQUssS0FBSyxtQkFBbUI7UUFDN0IsSUFBSSxNQUFNLE1BQU07UUFDaEIsTUFBTSxTQUFRLEtBQUssUUFBUSxPQUFPLE9BQU8sTUFBTSxNQUFNLE1BQU0sSUFBRSxFQUFFO1FBQy9ELElBQUksT0FBTztRQUNYLFNBQVM7UUFDYyxRQUF2QixJQUFJLElBQUUsR0FBRyxPQUFPLE9BQVMsT0FBSztRQUNQLFFBQXZCLElBQUksSUFBRSxHQUFHLE9BQU8sT0FBUyxPQUFLO1FBQ1AsUUFBdkIsSUFBSSxJQUFFLEdBQUcsT0FBTyxPQUFTO1FBQ0MsUUFBMUIsSUFBSSxJQUFFLEdBQUcsU0FBUyxRQUFVO1FBRTVCLE1BQU07UUFDTixLQUFLLEtBQUssbUJBQW1CLFFBQU8sb0dBQWUsY0FBSzs7dUJBQVU7V0FBSyxLQUFLO1FBQzVFLE1BQU0sU0FBUSxLQUFLLFFBQVEsT0FBTyxPQUFPLE1BQU0sTUFBTSxNQUFNLElBQUUsRUFBRTtRQUN4QyxRQUF2QixNQUFNLFVBQVUsT0FBUyxJQUFJLE1BQU07UUFDVixRQUF6QixNQUFNLHVCQUFjLEtBQU87UUFFM0IsTUFBTTtRQUNOLEtBQUssS0FBSyxtQkFBbUIsUUFBTyxLQUFLO1FBQ3pDLE1BQU0sU0FBUSxLQUFLLFFBQVEsT0FBTyxPQUFPLE1BQU0sTUFBTSxNQUFNLElBQUUsRUFBRTtRQUN4QixRQUF2QyxNQUFNLFVBQVUsR0FBRyxLQUFLLFNBQVMsTUFBUTtRQUN6Qzs7OztRQUlBO1FBQ0E7UUFDQSxTQUFTLE1BQU07UUFDZixPQUFVLEdBQUc7UUFDYixPQUFTLE1BQU0sTUFBTTtRQUNILFFBQWxCLE9BQU8sTUFBTSxFQUFPLE1BQU0sTUFBTSxJQUFJLE1BQU0sTUFBTTtRQUM5QixRQUFsQixPQUFPLE1BQU0sRUFBTyxNQUFNLE1BQU07UUFDZCxRQUFsQixPQUFPLE1BQU0sS0FBTztRQUNGLFFBQWxCLE9BQU8sTUFBTSxLQUFPO1FBRUYsUUFBbEIsTUFBTSxZQUFjO1FBQ0YsUUFBbEIsT0FBTyxXQUFhO1FBQ0csUUFBdkIsT0FBTyxXQUFXLEtBQU87YUFFckIsSUFBSyxPQUFJLE9BQUs7O1lBQ2QsS0FBSyxLQUFLLHVCQUF1Qjs7UUFDakIsUUFBcEIsTUFBTSxZQUFnQixPQUFLO1FBQ1AsUUFBcEIsT0FBTyxXQUFlO1FBQ0YsUUFBcEIsTUFBTSxhQUFnQixPQUFLO1FBQ0osUUFBdkIsT0FBTyxXQUFXLGNBQVcsT0FBSyxRQUFNLE9BQUssS0FBRztRQUN6QixRQUF2QixPQUFPLFdBQVcsS0FBTyxPQUFLLEtBQUssT0FBTyxXQUFXO1FBRXJELE1BQU0sYUFBYTtRQUNBLFFBQW5CLE1BQU0sT0FBZSxPQUFLO1FBQ1AsUUFBbkIsTUFBTSxhQUFlO1FBQ0UsUUFBdkIsT0FBTyxXQUFXLEtBQU87UUFDekIsTUFBTSxhQUFhO1FBQ0EsUUFBbkIsTUFBTSxPQUFlO1FBQ3JCLE1BQU0sYUFBYTtRQUNBLFFBQW5CLE1BQU0sT0FBZTtRQUNyQixNQUFNLGFBQWE7UUFDQSxRQUFuQixNQUFNLE9BQWUsT0FBSztRQUUxQixJQUFJLEVBQUUsU0FBUztRQUNmLE9BQU8sUUFBUTtRQUNmLE9BQU8sU0FBUSxLQUFLLFFBQVEsT0FBTyxPQUFPLE1BQU0sT0FBTyxNQUFNLEVBQUUsT0FBTyxNQUFNLEdBQUcsT0FBTyxPQUFPLE1BQU0sSUFBRSxHQUFHLE9BQU8sTUFBTSxJQUFFLEtBQUc7UUFDNUcsUUFBZCxPQUFPLE9BQVM7UUFDRixRQUFkLE1BQU0sT0FBVSxPQUFLO1FBQ3JCLE9BQU8sU0FBUSxLQUFLLE9BQU8sT0FBTyxPQUFPLE1BQU0sT0FBTyxNQUFNLEVBQUUsT0FBTyxNQUFNLElBQUUsT0FBSyxHQUFHLE9BQU8sT0FBTyxNQUFNLElBQUUsSUFBSSxPQUFPLE1BQU0sSUFBRSxRQUFNLEtBQUc7UUFDekgsUUFBZCxNQUFNLE9BQVU7UUFDaEIsT0FBTyxTQUFRLEtBQUssVUFBVSxPQUFPLE9BQU8sTUFBTSxPQUFPLE1BQU0sRUFBRSxPQUFPLE1BQU0sSUFBRSxPQUFLO1FBQ3ZFLFFBQWQsT0FBTyxPQUFTO1FBRWhCLElBQUksT0FBTztRQUNYLFNBQVM7UUFDVCxNQUFNO1FBQ1ksUUFBbEIsT0FBTyxXQUFhO1FBQ3BCOzs7O1FBSUE7UUFDQTtRQUNBLE9BQU8sSUFBSSxTQUFTO1FBQ3BCLEdBQUcsYUFBYSxJQUFJLFNBQVMsNEJBQTRCO2lDQUM1QyxVQUFVLEtBQUssR0FBRzs7O1lBQTNCO1lBQ0EsS0FBSyxLQUFLLG1CQUFtQixFQUFFLEtBQUs7O1FBQ3hDLElBQUssTUFBTSxNQUFNO1FBQ2pCLElBQUssTUFBTSxNQUFNLElBQUk7UUFDckIsZUFBTSxJQUFHOzttQkFBTyxJQUFJLE9BQU8sT0FBTyxHQUFHOztRQUNyQzs7WUFDSSxJQUFJLE9BQU87bUJBQ1gsU0FBUzs7UUFDYixrQkFBUTs7bUJBQVEsT0FBTyxXQUFXOztRQUVsQyxNQUFNLFFBQVEsTUFBTSxLQUFLO1FBQ3pCLE1BQU0sS0FBSyxHQUFHLFdBQVc7UUFDekI7UUFDeUMsUUFBekMsSUFBSSxHQUFHLFNBQVMseUJBQTJCO1FBQzNCLFFBQWhCLElBQUksSUFBRSxHQUFHLE9BQVM7UUFDTixRQUFaLEdBQUcsRUFBSSxJQUFFLEdBQUssTUFBTTtRQUNSLFFBQVosR0FBRyxJQUFFLEVBQUUsSUFBRSxHQUFLLE1BQU07UUFDSixRQUFoQixJQUFJLElBQUUsR0FBRyxPQUFTO1FBQ0YsUUFBaEIsSUFBSSxJQUFFLEdBQUcsT0FBUztRQUNSLFFBQVYsR0FBRyxFQUFFLElBQUUsR0FBSyxNQUFNO1FBQ0ssUUFBdkIsR0FBRyxFQUFFLElBQUUsT0FBTSxHQUFHLEVBQUUsSUFBRSxHQUFLO1FBRXpCLE1BQU07UUFDTixLQUFLLEtBQUssbUJBQW1CLFNBQVEsS0FBSztRQUMxQyxNQUFNLEtBQUssR0FBRyxXQUFXO1FBQ3pCO1FBQ1UsUUFBVixHQUFHLEVBQUUsSUFBRSxHQUFLLE1BQU0sUUFBUSxLQUFLO1FBQ1AsU0FBeEIsTUFBTSxLQUFLLEdBQUcsa0JBQVk7UUFDMUIsTUFBTSxLQUFLLEdBQUcsV0FBVztRQUNGLFFBQXZCLE1BQU0sVUFBVSxPQUFTO1FBQ0YsUUFBdkIsTUFBTSxLQUFLLEdBQUcsU0FBVztRQUV6QixNQUFNO2lDQUNPLFVBQVUsS0FBSyxHQUFHOzs7WUFBM0I7WUFDQSxLQUFLLEtBQUssbUJBQW1CLEVBQUUsS0FBSzs7UUFDeEMsTUFBTSxLQUFLLEdBQUcsV0FBVztRQUN6QixNQUFNO1FBQ04sU0FBUyxNQUFNLEtBQUssR0FBRztRQUN2QixNQUFNO1FBQzJCLFFBQWpDLE1BQU0sS0FBSyxHQUFHLGFBQVksT0FBUztRQUNuQyxHQUFHLE9BQU8sTUFBSyxNQUFNO1FBQ3JCOzs7O1FBSUE7UUFDQTtRQUNBLE9BQU8sTUFBTSxNQUFNO1FBQ25CLEtBQUssS0FBSyxtQkFBbUIsT0FBTSxLQUFLO2FBQ3BDLElBQUssT0FBSTs7WUFDVCxLQUFLLEtBQUssdUJBQXVCOztRQUNyQyxJQUFJLE1BQU0sTUFBTTtRQUNoQixNQUFNLEtBQUssR0FBRyxXQUFXO1FBQ0YsUUFBdkIsTUFBTSxVQUFVLE9BQVMsSUFBSSxJQUFJO1FBRWpDLElBQUksT0FBTztRQUNYLFNBQVM7UUFDNEIsUUFBckMsSUFBSSxJQUFFLE9BQUssR0FBRyxhQUFhLE9BQUssS0FBTzthQUVuQyxJQUFLLE9BQUk7O1lBQ1QsTUFBTSxTQUFRLEtBQUssUUFBUSxJQUFJLEtBQUssTUFBTSxFQUFFLElBQUU7O1FBQ2xELElBQUksT0FBTztRQUNYLFNBQVM7UUFDYyxRQUF2QixJQUFJLEdBQUcsU0FBUyxPQUFTO1FBQ0YsUUFBdkIsSUFBSSxJQUFFLEdBQUcsT0FBZ0I7UUFDekI7Ozs7UUFJQTtRQUNBO1FBQ0EsT0FBTyxNQUFNLE1BQU07YUFDZixJQUFLLE9BQUksT0FBSzs7WUFDZCxLQUFLLEtBQUssdUJBQXVCOztRQUNyQyxJQUFJLE9BQU87UUFDWCxTQUFTO1FBQ1QsSUFBSSxNQUFNLE1BQU07UUFDcUIsUUFBckMsSUFBSSxJQUFFLE9BQUssR0FBRyxhQUFhLE9BQUssS0FBTztRQUNILFFBQXBDLElBQUksR0FBRyxTQUFTLE1BQXNCO1FBRXRDLE1BQU0sU0FBUSxLQUFLLFFBQVEsSUFBSSxLQUFLLE1BQU0sRUFBRSxJQUFFO1FBQzlDLElBQUksT0FBTztRQUNYLFNBQVM7UUFDNEIsUUFBckMsSUFBSSxJQUFFLE9BQUssR0FBRyxhQUFhLE9BQUssS0FBTztRQUNILFFBQXBDLElBQUksR0FBRyxTQUFTLE1BQXNCO2FBRWxDLElBQUssT0FBSTs7WUFDVCxNQUFNLFNBQVEsS0FBSyxRQUFRLElBQUksS0FBSyxNQUFNLEVBQUUsSUFBRTs7UUFDbEQsSUFBSSxPQUFPO1FBQ1gsU0FBUztRQUNhLFFBQXRCLElBQUksR0FBRyxTQUFTLE1BQVE7YUFFcEIsSUFBSyxPQUFJOztZQUNULE1BQU0sU0FBUSxLQUFLLFFBQVEsSUFBSSxPQUFPLE1BQU0sRUFBRSxJQUFFOztRQUNwRCxJQUFJLE9BQU87UUFDWCxTQUFTO1FBQzRCLFFBQXJDLElBQUksSUFBRSxPQUFLLEdBQUcsYUFBYSxPQUFLLEtBQU87UUFFUyxRQUFoRCxNQUFNLFNBQVEsS0FBSyxRQUFRLElBQUksS0FBSyxNQUFNLEVBQUUsS0FBTTtRQUNsRCxLQUFLLEtBQUssbUJBQW1CO1FBQzdCLElBQUksT0FBTztRQUNYLFNBQVM7UUFDdUIsUUFBaEMsSUFBSSxJQUFFLE9BQUssR0FBRyxTQUFTLFNBQVc7UUFFbEM7Ozs7UUFJQTtRQUNBO1FBQ0EsS0FBSyxLQUFLLG1CQUFtQixJQUFJLE9BQU8sSUFBSSxFQUFFLFNBQU87UUFDckQsSUFBSSxPQUFPO1FBQ1gsU0FBUztRQUNULElBQUksTUFBTSxNQUFNO1FBQ3NCLFFBQXRDLElBQUksT0FBTyxTQUFTLElBQUksRUFBRSxTQUFPLEVBQUUsR0FBSyxVQUFVO1FBQ1osUUFBdEMsSUFBSSxPQUFPLFNBQVMsSUFBSSxFQUFFLFNBQU8sRUFBRSxHQUFLO1FBQ0YsUUFBdEMsSUFBSSxPQUFPLFNBQVMsSUFBSSxFQUFFLFNBQU8sRUFBRSxHQUFLO1FBQ3hDOzs7Ozs7WUFNQTtZQUNBO1lBQ3VCLFFBQXZCLE9BQU8sTUFBTSxVQUFZO1lBQ3pCLE9BQU8sTUFBTSxXQUFXLElBQUk7WUFDNUIsSUFBSTtZQUNxQixRQUF6QixPQUFPLE1BQU0sS0FBSyxTQUFXLEVBQUU7WUFDL0IsT0FBTyxNQUFNLE9BQU87WUFDcEIsSUFBSTtZQUNxQixRQUF6QixPQUFPLE1BQU0sS0FBSyxTQUFXLEVBQUUsT0FBTyxNQUFNLEVBQUUsTUFBTSxTQUFPO1lBQ25DLFFBQXhCLE9BQU8sTUFBTSxPQUFPLElBQU07WUFDVSxRQUFwQyxLQUFLLFNBQVMsT0FBTyxNQUFNLFNBQVc7WUFDdEM7Ozs7WUFJQTtZQUNBO1lBQ0EsT0FBTztZQUNXLFFBQWxCLE9BQU8sV0FBYTtZQUNGLFFBQWxCLE9BQU8sV0FBYTtZQUNwQixPQUFPLE9BQU8sTUFBTTtZQUVwQixNQUFNO1lBQ04sTUFBTTtZQUNpQixRQUF2QixPQUFPLE1BQU0sVUFBWTtZQUNGLFFBQXZCLE9BQU8sTUFBTSxVQUFZO1lBRXpCLElBQUksTUFBTSxVQUFVLElBQUksU0FBUyxNQUFNLFNBQVMsS0FBSyxLQUFLLElBQUk7WUFDOUQsTUFBTTtZQUNpQixRQUF2QixPQUFPLE1BQU0sVUFBWTtZQUV6QixPQUFPO1lBQ1AsTUFBTTtZQUNpQixRQUF2QixPQUFPLE1BQU0sVUFBWTtZQUN6Qjs7OztZQUlBO1lBQ0E7WUFDQSxPQUFPO1lBQ1A7O3VCQUFTLElBQUksTUFBTSxVQUFVLElBQUksU0FBUyxNQUFNLFNBQVMsS0FBSyxLQUFLLElBQUk7O1lBRXZFLE1BQU07WUFDTixNQUFNO1lBQ047WUFDQSxJQUFJO1lBQ3NCLFFBQTFCLE9BQU8sTUFBTSxjQUFnQixFQUFFO1lBQ29CLFFBQW5ELE9BQU8sTUFBTSx3QkFBd0IsR0FBRyxNQUFNLEVBQUUsSUFBTSxFQUFFO1lBQ0wsUUFBbkQsT0FBTyxXQUFXLE9BQU8sTUFBTSxlQUF1QixFQUFFO1lBQ0wsUUFBbkQsT0FBTyxNQUFNLEVBQUUsTUFBdUMsRUFBRTtZQUV4RCxNQUFNO1lBQ04sSUFBSTtZQUNtQixRQUF2QixPQUFPLE1BQU0sVUFBWTtZQUNDLFFBQTFCLE9BQU8sTUFBTSxjQUFnQixFQUFFO1lBQ29CLFFBQW5ELE9BQU8sV0FBVyxPQUFPLE1BQU0sZUFBdUIsRUFBRTtZQUNMLFFBQW5ELE9BQU8sTUFBTSxFQUFFLE1BQXVDLEVBQUU7WUFFeEQ7WUFDQTtZQUNBLElBQUk7WUFDc0IsUUFBMUIsT0FBTyxNQUFNLGNBQWdCLEVBQUU7WUFDb0IsUUFBbkQsT0FBTyxXQUFXLE9BQU8sTUFBTSxlQUF1QixVQUFNLEVBQUUsT0FBTyxNQUFNLE9BQUs7WUFDaEY7Ozs7WUFJQTtZQUNBLE9BQU8sTUFBTSxXQUFXLFFBQVE7WUFDaEMsT0FBTyxNQUFNLGNBQWMsRUFBRTtZQUM3QixJQUFJLE1BQU0sVUFBVSxVQUFVLEtBQUs7WUFDbkMsT0FBTyxVQUFVO1lBQ1osUUFBTCxLQUFPO1lBQ1csUUFBbEIsU0FBUyxTQUFXO2NBRW5CLEtBQUssUUFBUTtZQUNkLE1BQU07WUFDTixLQUFLLE9BQU87WUFFZ0IsUUFBNUIsU0FBUyxVQUFxQjtZQUNGLFFBQTVCLFNBQVMsT0FBcUI7WUFDRixRQUE1QixPQUFPLE1BQU0sVUFBaUI7WUFDRixRQUE1QixPQUFPLFdBQXVCO1lBQ1ksUUFBMUMsS0FBSyxpQkFBUTs7dUJBQU0sRUFBRSxPQUFNOztZQUUzQixPQUFPLE1BQU0sV0FBVztZQUN4QixPQUFPO1lBQ1AsTUFBTTtZQUNpQixRQUF2QixPQUFPLE1BQU0sVUFBWTtZQUNGLFFBQXZCLE9BQU8sV0FBa0I7WUFDekIsT0FBTyxNQUFNO1lBQ1UsUUFBdkIsT0FBTyxNQUFNLFVBQVk7WUFDekI7Ozs7WUFJQTtZQUNBLElBQUksTUFBTSxVQUFVLFNBQVM7WUFDN0IsT0FBTyxNQUFNLFdBQVcsUUFBUTtZQUNoQyxPQUFPLE1BQU0sY0FBYyxFQUFFO1lBQ0QsUUFBNUIsVUFBVSxXQUFXLE9BQVM7WUFDRixRQUE1QixVQUFVLGFBQW9CO1lBQ1osUUFBbEIsU0FBUyxTQUFXO1lBRXBCLE9BQU8sTUFBTSxXQUFXLFFBQVE7WUFDaEMsT0FBTyxNQUFNLGNBQWMsRUFBRTtZQUM3QixNQUFNO1lBRXVCLFFBQTdCLFNBQVMsVUFBc0I7WUFDRixRQUE3QixPQUFPLFdBQXdCO1lBQ0YsUUFBN0IsT0FBTyxNQUFNLFVBQWtCO1lBQ0YsUUFBN0IsT0FBTyxNQUFNLGNBQW1CLEVBQUU7WUFDTCxRQUE3QixPQUFPLE1BQU0sVUFBa0I7WUFFL0IsT0FBTztZQUNQLE9BQU8sTUFBTSxnQkFBZ0IsRUFBRSxFQUFFLEVBQUU7WUFDUCxRQUE1QixVQUFVLFdBQVcsT0FBUztZQUM5QixNQUFNO1lBQ3VCLFFBQTdCLE9BQU8sTUFBTSxVQUFrQjtZQUNGLFFBQTdCLE9BQU8sTUFBTSxjQUFtQixFQUFFO1lBQ0wsUUFBN0IsT0FBTyxXQUF3QjtZQUUvQjtZQUNBLElBQUksTUFBTSxVQUFVLFVBQVUsS0FBSztZQUNuQzs7OztZQUlBO1lBQ0EsSUFBSSxNQUFNLFVBQVUsU0FBUztZQUM3QixPQUFPLE1BQU0sV0FBVyxRQUFRO1lBQ2hDLE9BQU8sTUFBTSxjQUFjLEVBQUU7WUFDN0IsTUFBTTtZQUNpQixRQUF2QixPQUFPLE1BQU0sVUFBWTtZQUNGLFFBQXZCLFNBQVMsU0FBZ0I7WUFDRixRQUF2QixPQUFPLFdBQWtCO1lBRXpCLE9BQU8sTUFBTSxnQkFBZ0IsRUFBRSxFQUFFLEVBQUU7WUFDbkMsTUFBTTtZQUNpQixRQUF2QixPQUFPLE1BQU0sVUFBWTtZQUV6QixJQUFJLE1BQU0sVUFBVSxVQUFVLEtBQUs7WUFDbkM7Ozs7WUFJQTtZQUNBO1lBQ0EsSUFBSTtZQUNKLE9BQU8sTUFBTSxXQUFXLFFBQVEsR0FBRyxHQUFHLFFBQVEsR0FBRztZQUNqRCxPQUFPO2NBRU4sS0FBSyxRQUFRO1lBQ2QsTUFBTTtZQUNOLEtBQUssT0FBTztZQUU4QixRQUExQyxLQUFLLGlCQUFROzt1QkFBTSxFQUFFLE9BQU07aUJBQW1CLGNBQWMsa0JBQWtCLFVBQVU7WUFDakUsUUFBdkIsT0FBTyxNQUFNLFVBQVk7WUFDRixRQUF2QixNQUFNLEtBQUssT0FBYztZQUNGLFFBQXZCLE1BQU0sS0FBSyxHQUFHLEtBQVc7WUFDRixRQUF2QixNQUFNLEtBQUssR0FBRyxLQUFXO1lBQ0YsUUFBdkIsU0FBUyxTQUFnQjtZQUNGLFFBQXZCLE9BQU8sV0FBa0I7bUJBQ2xCLElBQUk7WUFDWDs7OztZQUlBO1lBQ0E7WUFDQSxJQUFJLFFBQVE7O3VCQUFZOztZQUN4QixPQUFPLE1BQU0sV0FBVztZQUN4QixPQUFPO1lBQ1AsTUFBTTtZQUNZLFFBQWxCLE1BQU0sS0FBSyxPQUFTO1lBQ0YsUUFBbEIsU0FBUyxTQUFXO21CQUNiLElBQUk7WUFDWDs7OztZQUlBO1lBQ0E7WUFDQSxPQUFPLElBQUksU0FBUztZQUNwQixHQUFHLGFBQWEsSUFBSSxTQUFTLDRCQUE0QjtZQUN6RCxhQUFhLFVBQVUsS0FBSztpQ0FDbkIsT0FBTzs7O2dCQUFaO2dCQUNBLEtBQUssS0FBSyxtQkFBbUIsRUFBRSxLQUFLOztZQUNWLFFBQTlCLE1BQU0sS0FBSyxjQUFLOzt1QkFBTSxFQUFFO2dCQUFTLGVBQWUsd0JBQXdCLG9CQUFvQixZQUFZLG1CQUFtQjtZQUN4RyxRQUFuQixNQUFNLEtBQUssR0FBRyxLQUFPLEtBQUssTUFBTTtZQUNYLFFBQXJCLE1BQU0sS0FBSyxHQUFHLE9BQVM7WUFDSyxRQUE1QixNQUFNLE9BQU8sTUFBTSxLQUFLLElBQU07WUFDRixRQUE1QixNQUFNLE9BQU8sTUFBTSxLQUFLLElBQU07WUFDWCxRQUFuQixNQUFNLEtBQUssR0FBRyxLQUFPO1lBRXJCLE1BQU0sUUFBUSxNQUFNO1lBQ1EsUUFBNUIsTUFBTSxPQUFPLE1BQU0sS0FBSyxJQUFNO1lBQ1AsUUFBdkIsTUFBTSxLQUFLLEdBQUcsSUFBSSxLQUFPO1lBRXpCLE1BQU0sS0FBSyxHQUFHLElBQUksT0FBTztZQUNHLFFBQTVCLE1BQU0sT0FBTyxNQUFNLEtBQUssSUFBTTtZQUM5QixLQUFLLEtBQUssbUJBQW1CLFNBQVEsS0FBSztZQUNiLFFBQTdCLE1BQU0sT0FBTyxNQUFNLG1CQUFZO1lBQy9CLE1BQU0sVUFBVSxLQUFLLElBQUksTUFBTSxPQUFPLElBQUksU0FBUyxLQUFLLElBQUksTUFBTSxPQUFPLEtBQUssS0FBSztZQUN0RCxRQUE3QixNQUFNLEtBQUssY0FBSzs7dUJBQU0sRUFBRTtnQkFBUSxVQUFVO1lBQzFDLEdBQUcsT0FBTyxNQUFLLE1BQU07WUFDckI7Ozs7WUFJQTtZQUNBO1lBQ0EsSUFBSTtZQUNKLE9BQU87WUFDTyxRQUFkLElBQUksVUFBWTtZQUVoQixPQUFPO1lBQ1UsUUFBakIsSUFBSSxVQUFlO1lBQ0YsUUFBakIsSUFBSSxjQUFnQjtZQUVwQixNQUFNO1lBQ1csUUFBakIsSUFBSSxVQUFlO1lBQ0QsUUFBbEIsT0FBTyxXQUFhO1lBQ0YsUUFBbEIsT0FBTyxXQUFhO1lBQ0gsUUFBakIsSUFBSSxjQUFnQjtZQUVwQixPQUFPO1lBQ1AsTUFBTTtZQUNRLFFBQWQsSUFBSSxVQUFZO1lBRWhCLE9BQU87WUFDUCxPQUFPLE1BQU0sV0FBVztZQUN4QixPQUFPLE1BQU0sZ0JBQWdCLEVBQUUsRUFBRSxFQUFFO1lBQ25DLE1BQU07WUFDUSxRQUFkLElBQUksVUFBWTtZQUNVLFFBQTFCLE9BQU8sTUFBTSxFQUFFO1lBQ2YsTUFBTTtZQUNRLFFBQWQsSUFBSSxVQUFZO1lBQ2hCOzs7O1lBSUE7WUFDQTtZQUNBLElBQUk7WUFDSixLQUFLLEtBQUssUUFBUTtZQUNsQixLQUFLLEtBQUssUUFBUTtZQUNELFFBQWpCLElBQUksY0FBZ0IsU0FBUztZQUM3QixNQUFNO1lBQ1EsUUFBZCxJQUFJLFVBQVk7WUFFaEIsSUFBSTtZQUNKLE9BQU87WUFDUCxPQUFPO1lBQ1AsSUFBSSxnQkFBZ0Isa0JBQWtCLFlBQVk7WUFDbEQsTUFBTTtZQUNRLFFBQWQsSUFBSSxVQUFZO1lBRWhCLElBQUk7WUFDSixPQUFPO1lBQ08sUUFBZCxJQUFJLFVBQVk7WUFDaEIsSUFBSTtZQUNKLE1BQU07WUFDUSxRQUFkLElBQUksVUFBWTtZQUVoQixPQUFPO2lCQUNILElBQUssT0FBSTs7Z0JBQ1QsS0FBSyxLQUFLLFlBQVk7O1lBQ0YsUUFBeEIsSUFBSSxhQUFhLE9BQVM7WUFDRixRQUF4QixJQUFJLDBCQUFzQjtZQUMxQixPQUFPO1lBQ1A7Ozs7WUFJQTtZQUNBO1lBQ0EsSUFBSTtZQUNKOzt1QkFBVyxJQUFJLE1BQU0sVUFBVSxJQUFJLFNBQVMsTUFBTSxTQUFTLEtBQUssS0FBSyxJQUFJOztZQUN6RTs7a0JBQ0ssS0FBSyxRQUFRO2dCQUNkO2dCQUNBLEtBQUssT0FBTzt1QkFDWixLQUFLLGlCQUFROzsyQkFBTSxFQUFFLE9BQU07OztZQUUvQixPQUFPLE1BQU0sV0FBVztZQUN4QixPQUFPO1lBQ1AsT0FBTztZQUVFLFFBQVQ7WUFDdUIsUUFBdkIsT0FBTyxNQUFNLFVBQVk7WUFDaEIsUUFBVDtZQUN1QixRQUF2QixPQUFPLE1BQU0sVUFBWTtZQUNoQixRQUFULFdBQWEsY0FBYyxTQUFTLFVBQVU7WUFDdkIsUUFBdkIsT0FBTyxNQUFNLFVBQVk7WUFDRixRQUF2QixNQUFNLGtCQUFTLEtBQVU7WUFDRixRQUF2QixPQUFPLFdBQWtCO21CQUVsQixTQUFTO1lBQ2hCLE9BQU8sTUFBTSxXQUFXLElBQUksR0FBRztZQUMvQixPQUFPO1lBQ0UsUUFBVDtZQUN1QixRQUF2QixPQUFPLE1BQU0sVUFBWTtZQUV6QixPQUFPLE1BQU0sV0FBVyxJQUFJLEdBQUcsR0FBRztZQUNsQyxPQUFPLE1BQU0sYUFBYSxFQUFFO1lBQ25CLFFBQVQ7WUFFQSxPQUFPLE1BQU0sV0FBVyxJQUFJLEdBQUc7WUFDL0IsT0FBTyxNQUFNLGFBQWEsRUFBRTtZQUNuQixRQUFUO1lBQ0EsT0FBTyxNQUFNLGFBQWEsRUFBRSxJQUFJLEVBQUU7WUFDekIsUUFBVDtZQUVBLE9BQU8sTUFBTSxXQUFXLEdBQUcsR0FBRztZQUM5QixPQUFPO1lBQ0UsUUFBVDtZQUVBLE9BQU8sTUFBTSxXQUFXLElBQUksR0FBRztZQUMvQixPQUFPO1lBQ1AsT0FBTyxNQUFNLFdBQVc7WUFDeEIsT0FBTztZQUNFLFFBQVQ7WUFDdUIsUUFBdkIsT0FBTyxNQUFNLFVBQVk7WUFDekIsT0FBTyxNQUFNLFdBQVc7bUJBQ2pCLElBQUk7WUFDWDs7OztZQUlBO1lBQ0E7WUFDQSxJQUFJO1lBQ0osT0FBTyxNQUFNLFdBQVc7WUFDeEIsT0FBTztjQUVOLEtBQUssUUFBUTtZQUNkLE1BQU07WUFDTixLQUFLLE9BQU87WUFFOEIsUUFBMUMsS0FBSyxpQkFBUTs7dUJBQU0sRUFBRSxPQUFNO2lCQUFtQixjQUFjLGNBQWMsVUFBVTtZQUM3RCxRQUF2QixPQUFPLE1BQU0sVUFBWTtZQUNGLFFBQXZCLE1BQU0sa0JBQVMsS0FBVTtZQUV6QixPQUFPLE1BQU0sV0FBVztZQUN4QixPQUFPLE1BQU0sV0FBVyxRQUFRO1lBQ2hDLE9BQU87Y0FDTixLQUFLLFFBQVE7WUFDZCxNQUFNO1lBQ04sS0FBSyxPQUFPO1lBRThCLFFBQTFDLEtBQUssaUJBQVE7O3VCQUFNLEVBQUUsT0FBTTs7WUFDSixRQUF2QixPQUFPLE1BQU0sVUFBWTtZQUV6QixTQUFTO1lBQ1QsT0FBTztjQUNOLEtBQUssUUFBUTtZQUNkLE1BQU07WUFDTixLQUFLLE9BQU87WUFDOEIsUUFBMUMsS0FBSyxpQkFBUTs7dUJBQU0sRUFBRSxPQUFNOzttQkFDcEIsSUFBSTtZQUNYOzs7O1lBSUE7WUFDQTtZQUNBLElBQUk7WUFDSixPQUFPO1lBRVAsaUJBQU87O2dCQUNILE9BQU8sTUFBTSxVQUFVLEtBQUssTUFBTTtrQkFDakMsS0FBSyxRQUFRO2dCQUNkLE1BQU07Z0JBQ04sS0FBSyxPQUFPO3VCQUNaLEtBQUssaUJBQVE7OzJCQUFNLEVBQUUsT0FBTTttQkFBZTs7WUFFaEMsUUFBZCxLQUFLLFFBQVc7WUFDRixRQUFkLEtBQUssUUFBVztZQUNGLFFBQWQsS0FBSyxTQUFXO1lBQ0YsUUFBZCxLQUFLLFFBQVc7WUFDRixRQUFkLEtBQUssUUFBVztZQUNPLFFBQXZCLE9BQU8sTUFBTSxVQUFZO1lBRWUsUUFBeEMsTUFBTSxLQUFLLGNBQUs7O3VCQUFNLEVBQUU7ZUFBTSxNQUFNLEtBQU87bUJBQ3BDLElBQUk7WUFDWDs7OztZQUlBO1lBQ0E7WUFDQSxJQUFJO1lBQ0osT0FBTztZQUNQLE9BQU8sTUFBTSxXQUFXLEtBQUs7Y0FFNUIsS0FBSyxRQUFRO1lBQ2QsTUFBTTtZQUNOLEtBQUssT0FBTztZQUU4QixRQUExQyxLQUFLLGlCQUFROzt1QkFBTSxFQUFFLE9BQU07O1lBQ1QsUUFBbEIsTUFBTSxLQUFLLE9BQVM7bUJBQ2IsSUFBSTtZQUNYOzs7O1lBSUE7WUFDQTttQkFDTyxJQUFJO1lBQ1gsT0FBTztZQUNQLE9BQU8sTUFBTSxXQUFXO2NBRXZCLEtBQUssUUFBUTtZQUNkLE1BQU07WUFDTixLQUFLLE9BQU87WUFFOEIsUUFBMUMsS0FBSyxpQkFBUTs7dUJBQU0sRUFBRSxPQUFNOztZQUNrQixRQUE3QyxLQUFLLGlCQUFROzt1QkFBTSxFQUFFLE9BQU07ZUFBVyxPQUFTO1lBQ3hCLFFBQXZCLE9BQU8sTUFBTSxVQUFZO1lBQ1AsUUFBbEIsU0FBUyxTQUFXO1lBQ3BCOzs7O1lBSUE7WUFDQSxPQUFPLE1BQU0sV0FBVyxRQUFRO1lBQ2hDLE9BQU8sTUFBTSxjQUFjLEVBQUU7WUFDN0IsT0FBTyxVQUFVO1lBQ0wsb0JBQU4sT0FBUTtZQUNJLFFBQWxCLFNBQVMsU0FBVztZQUVwQixNQUFNO1lBQ2lCLFFBQXZCLE9BQU8sTUFBTSxVQUFZO1lBQ0YsUUFBdkIsU0FBUyxTQUFnQjtZQUNGLFFBQXZCLE9BQU8sV0FBa0I7WUFFekIsTUFBTTtZQUNpQixRQUF2QixPQUFPLE1BQU0sYUFBZSxXQUFXO1lBQ2hCLFFBQXZCLE9BQU8sV0FBa0I7WUFDekIifQ==
