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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVM7SUFBSztJQUFROztPQUNiLFdBQVo7O09BQ1ksWUFBWjs7T0FDWSxnQkFBWjtPQUFzQixnQkFBdEI7T0FBZ0MsYUFBaEM7T0FBdUMsYUFBdkM7O09BQ0gsU0FBQTs7T0FDZSxjQUFaOztPQUNZLGdCQUFQOztBQUVaLFNBQVcsSUFBSTtBQUNmLFdBQVcsSUFBSTtBQUNmLFFBQVcsU0FBUztBQUNwQixTQUFXLFNBQVM7O0FBRXBCOztJQUNJLFNBQVMsVUFBVTtJQUNuQixTQUFTO0lBQ1QsTUFBTTtJQUNOLE9BQU8sTUFBTSxXQUFXO0lBQ3hCLE9BQU8sTUFBTTtXQUNOLFNBQVM7SUFDaEIsT0FBTztXQUNQLElBQUk7OztBQUVSOzs7O0lBQ0k7SUFDQSxPQUFPLEtBQUs7SUFDWixLQUFLLGlCQUFRLE9BQU07O1FBQ2YsS0FBSyxNQUFNLE9BQU8sT0FBTztlQUN6QixLQUFLLE1BQU0sTUFBTSxPQUFPLE9BQU87O1lBQ2xDLEtBQUs7OztBQUVWLGtCQUFROztXQUNKLElBQUksTUFBTSxNQUFNLFFBQVEsU0FBUzs7O0FBRXJDOztJQUNJLFNBQVMsVUFBVTtJQUNuQixTQUFTO1dBQ1QsSUFBSTs7O0FBRVIsZ0JBQU07O2tEQUNELE9BQUksSUFBSSxFQUFFLG9EQUFRLGNBQUs7O2VBQU0sSUFBSSxPQUFPLFNBQVMsRUFBRTtPQUFHLEtBQUs7Ozs7OztRQU14RDtRQUNBLE9BQU8sT0FBTyxNQUFNO1FBQ0YsUUFBbEIsU0FBUyxTQUFXO1FBRXBCO1FBQ29CLFFBQXBCLFNBQVMsTUFBTSxFQUFPO1FBQ0YsUUFBcEIsU0FBUyxNQUFNLEtBQU8sSUFBSSxFQUFFO1FBQ1IsUUFBcEIsU0FBUyxNQUFNLEtBQU8sU0FBUztRQUNRLFFBQXZDLFNBQVMsTUFBTSxJQUFJLFNBQVMsTUFBTSxLQUFPLElBQUksRUFBRTtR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
