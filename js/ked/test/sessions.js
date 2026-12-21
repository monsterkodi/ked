var toExport = {}
var acts, ai, announce, answer, bash, body, claudes, dir, done, edit, edits, events, f, feedFrom, file, full, got, grab, grabEdit, grabEvent, grabSession, grabText, grabUpdate, hunks, i, kit, line, list, live, local, msg, msgs, name, named, nutshell, old, one, out, pos, proj, prompt, reader, ref, result, root, s, seen, send, sent, server, sock, spare, src, stop, streams, summary, t, take, tdir, texts, time, tool, touch, tree, two, updates, ups, user, windowPid, write

import fs from "fs"

import kxk from "../../kxk.js"
let slash = kxk.slash
let util = kxk.util
let post = kxk.post

import harness from "../util/harness.js"

import sessions from "../coco/sessions.js"
import coco from "../coco/coco.js"


function fixture ()
{
    return ked.testPath('files/coco/session.jsonl')
}

function lineInfo (file, needle)
{
    var from, index, text, to

    text = fs.readFileSync(file).toString()
    index = text.indexOf(needle)
    from = text.lastIndexOf('\n',index) + 1
    to = text.indexOf('\n',index)
    return {offset:Buffer.byteLength(text.slice(0,from)),length:Buffer.byteLength(text.slice(from,to))}
}
toExport["sessions"] = async function ()
{
    await section("the project folder of a working directory", async function ()
    {
        compare(sessions.mangle('/home/kodi/s/ked'),'-home-kodi-s-ked')
        compare(sessions.mangle('/a/b.c_d e'),'-a-b-c-d-e')
        compare(sessions.projectDir('/home/kodi/s/ked').endsWith('/.claude/projects/-home-kodi-s-ked'),true)
        dir = util.testDir('sessions-latest')
        fs.rmSync(dir,{recursive:true,force:true})
        fs.mkdirSync(dir,{recursive:true})
        compare(sessions.latest(dir),undefined)
        var list1 = ['old.jsonl','new.jsonl','note.txt']
        for (i = 0; i < list1.length; i++)
        {
            name = list1[i]
            file = slash.path(dir,name)
            fs.writeFileSync(file,'{}\n')
            time = new Date(Date.now() - (10 - i) * 1000)
            fs.utimesSync(file,time,time)
        }
        compare(sessions.latest(dir),slash.path(dir,'new.jsonl'))
        compare(sessions.latest(slash.path(dir,'missing')),undefined)
        fs.rmSync(dir,{recursive:true,force:true})
    })
    await section("titles", async function ()
    {
        compare(sessions.title('one line'),'one line')
        compare(sessions.title('\n\n  first  \nsecond'),'first')
        compare(sessions.title(''),'')
        compare(sessions.title(5),'')
        compare(sessions.toolTitle('Edit',{file_path:'/p/a.kode'}),'a.kode')
        compare(sessions.toolTitle('Bash',{description:'list',command:'ls'}),'list')
        compare(sessions.toolTitle('Bash',{command:'ls -la\nmore'}),'ls -la')
        compare(sessions.toolTitle('Grep',{pattern:'foo'}),'foo')
        compare(sessions.toolTitle('ToolSearch',{query:'x'}),'ToolSearch')
        compare(sessions.toolTitle('Bash'),'Bash')
    })
    await section("the entries that become turns", async function ()
    {
        user = function (content, extra)
        {
            return Object.assign({type:'user',uuid:'u',timestamp:'2026-12-11T05:00:00.000Z',message:{content:content}},((extra != null ? extra : {})))
        }
        ai = function (block, extra)
        {
            return Object.assign({type:'assistant',uuid:'a',timestamp:'2026-12-11T05:00:00.000Z',message:{content:[block]}},((extra != null ? extra : {})))
        }
        ref = {file:'f',offset:5,length:7}
        msg = sessions.turnOf(user('hello\nworld'),ref)
        compare(msg.text,'hello')
        compare(msg.type,'task')
        compare(msg.time,Date.parse('2026-12-11T05:00:00.000Z'))
        compare(msg.ref,{file:'f',offset:5,length:7,kind:'prompt'})
        compare(sessions.turnOf(user('what is this?'),ref).type,'ask')
        compare(sessions.turnOf(user('do it. why not?\nok'),ref).type,'ask')
        compare(sessions.isQuestion('how does this work?'),true)
        compare(sessions.isQuestion('first. is it done? yes'),true)
        compare(sessions.isQuestion('what (really)?'),true)
        compare(sessions.isQuestion('why??'),true)
        compare(sessions.isQuestion("a '?' is no question"),false)
        compare(sessions.isQuestion('use ? here'),false)
        compare(sessions.isQuestion('a ? b : c'),false)
        compare(sessions.isQuestion('open a.com/x?y=1 now'),false)
        compare(sessions.isQuestion('x = a?.b'),false)
        compare(sessions.isQuestion('the `a ok?` call'),false)
        compare(sessions.isQuestion('see\n```\nok?\n```\ndone'),false)
        compare(sessions.isQuestion(''),false)
        compare(sessions.turnOf(user([{type:'text',text:'as list'}]),ref).text,'as list')
        compare(sessions.turnOf(user('<system-reminder>x</system-reminder>'),ref),null)
        compare(sessions.turnOf(user('\n\n<pasted_content id="1">\nfirst line\nsecond\n</pasted_content id="1">'),ref).text,'first line')
        compare(sessions.turnOf(user([{type:'text',text:'[Request interrupted by user]'}]),ref),null)
        compare(sessions.turnOf(user('x',{isMeta:true}),ref),null)
        compare(sessions.turnOf(user('   '),ref),null)
        compare(sessions.turnOf(user([{type:'tool_result',tool_use_id:'t',content:'r'}]),ref),null)
        msg = sessions.turnOf(ai({type:'text',text:'Answer.\nMore'}),ref)
        compare(msg.text,'Answer.')
        compare(msg.type,'answer')
        msg = sessions.turnOf(ai({type:'tool_use',id:'t1',name:'Edit',input:{file_path:'/a/b.kode'}}),ref)
        compare(msg.text,'b.kode')
        compare(msg.type,'edit')
        compare(msg.path,'/a/b.kode')
        compare(msg.ref,{file:'f',offset:5,length:7,kind:'tool',id:'t1'})
        tool = function (name)
        {
            return sessions.turnOf(ai({type:'tool_use',id:'t',name:name,input:{}}),ref).type
        }
        compare(tool('Read'),'read')
        compare(tool('Write'),'write')
        compare(tool('MultiEdit'),'edit')
        compare(tool('NotebookEdit'),'edit')
        compare(tool('Bash'),'tool')
        compare(tool('Grep'),'tool')
        compare(sessions.turnOf(ai({type:'thinking',thinking:'x'}),ref),null)
        compare(sessions.turnOf(ai({type:'text',text:' '}),ref),null)
        compare(sessions.turnOf(ai({type:'tool_use',id:'t',name:'mcp__ked__sendKeys',input:{}}),ref),null)
        compare(sessions.turnOf(ai({type:'text',text:'x'},{isSidechain:true}),ref),null)
        compare(sessions.turnOf({type:'permission-mode'},ref),null)
        compare(sessions.turnOf(null,ref),null)
        compare(sessions.turnOf({type:'assistant',message:{content:'str'}},ref),null)
    })
    await section("a transcript is read from the start", async function ()
    {
        file = fixture()
        reader = new sessions(file,0)
        msgs = reader.read()
        compare(msgs.map(function (m)
        {
            return m.type
        }),['task','tool','edit','answer','task','read'])
        compare(msgs.map(function (m)
        {
            return m.text
        }),['first prompt','list files','a.kode','All done.','prompt as a list','name.kode'])
        compare(msgs[0].time,Date.parse('2026-12-11T05:00:01.000Z'))
        line = lineInfo(file,'"uuid":"u1"')
        compare(msgs[0].ref.file,file)
        compare(msgs[0].ref.offset,line.offset)
        compare(msgs[0].ref.length,line.length)
        compare(msgs[1].ref.id,'toolu_1')
        compare(reader.read(),[])
        compare(reader.pos,fs.statSync(file).size)
    })
    await section("the body is read from the transcript", async function ()
    {
        file = fixture()
        reader = new sessions(file,0)
        msgs = reader.read()
        body = function (i)
        {
            return sessions.bodyOf(msgs[i].ref)
        }
        compare(body(0),'first prompt\nsecond line')
        compare(body(1),'ls -la\n\nfile1\nfile2')
        compare(body(3),'All done.\n\nMore detail below.')
        compare(body(4),'prompt as a list')
        compare(body(5),'/p/long/path/name.kode')
        compare(sessions.bodyOf(undefined),'')
        compare(sessions.bodyOf({file:'/nope/none',offset:0,length:5}),'')
        compare(sessions.bodyOf({file:file,offset:0,length:5}),'')
        compare(sessions.bodyOf({file:file,offset:-1,length:5}),'')
        compare(sessions.bodyOf({file:5,offset:0,length:5}),'')
    })
    await section("the language of every part of a body", async function ()
    {
        compare(sessions.langOf('/a/b.kode'),'kode')
        compare(sessions.langOf('/a/b.js'),'js')
        compare(sessions.langOf('/a/b.sh'),'sh')
        compare(sessions.langOf('/a/b.xyz'),'txt')
        compare(sessions.langOf('/a/Makefile'),'txt')
        compare(sessions.langOf(undefined),'txt')
        compare(sessions.langOf('/a.b/c'),'txt')
        compare(sessions.resultLang('cat kode/ked/a.kode','x = 1'),'kode')
        compare(sessions.resultLang('cd ~/s && head -20 js/a.js | wc','x'),'js')
        compare(sessions.resultLang('sed -n 1,5p a.noon','x'),'noon')
        compare(sessions.resultLang('cat a.txt','x'),'txt')
        compare(sessions.resultLang('ls a.kode','a.kode'),'txt')
        compare(sessions.resultLang('grep -n x a.kode','1:x'),'txt')
        compare(sessions.resultLang('curl -s http://x/y','{"a":1}'),'json')
        compare(sessions.resultLang('echo','[1 2'),'txt')
        compare(sessions.resultLang('echo',''),'txt')
        compare(sessions.resultLang(undefined,undefined),'txt')
        ref = function (i)
        {
            return new sessions(fixture(),0).read()[i].ref
        }
        compare(sessions.partsOf(ref(0)),[{text:'first prompt\nsecond line',ext:'md'}])
        compare(sessions.partsOf(ref(1)),[{text:'ls -la',ext:'sh'},{text:'file1\nfile2',ext:'txt'}])
        compare(sessions.partsOf(ref(2)),[{text:'/p/a.kode',ext:'txt'},{text:'x',ext:'kode'},{text:'y',ext:'kode'}])
        compare(sessions.partsOf(ref(3)),[{text:'All done.\n\nMore detail below.',ext:'md'}])
        compare(sessions.partsOf(ref(5)),[{text:'/p/long/path/name.kode',ext:'txt'}])
        compare(sessions.partsOf(undefined),[])
        tool = function (name, input)
        {
            return sessions.toolParts(name,input,'')
        }
        compare(tool('Write',{file_path:'/a/b.py',content:'print(1)'}),[{text:'/a/b.py',ext:'txt'},{text:'print(1)',ext:'py'}])
        compare(tool('Grep',{pattern:'x'}),[{text:JSON.stringify({pattern:'x'},null,2),ext:'json'}])
        compare(tool('Bash',{command:'ls'}),[{text:'ls',ext:'sh'}])
        compare(tool('Bash',{}),[])
    })
    await section("a growing transcript is read in pieces", async function ()
    {
        file = util.testFile('sessions/grow.jsonl')
        full = fs.readFileSync(fixture()).toString().split('\n')
        fs.writeFileSync(file,'')
        reader = new sessions(file)
        compare(reader.pos,0)
        compare(reader.read(),[])
        fs.writeFileSync(file,full.slice(0,3).join('\n') + '\n')
        compare(reader.read().map(function (m)
        {
            return m.text
        }),['first prompt'])
        fs.appendFileSync(file,full[3] + '\n')
        fs.appendFileSync(file,full[4])
        compare(reader.read(),[])
        fs.appendFileSync(file,'\n')
        msgs = reader.read()
        compare(msgs.map(function (m)
        {
            return m.text
        }),['list files'])
        compare(sessions.bodyOf(msgs[0].ref),'ls -la')
        fs.appendFileSync(file,full[5] + '\n')
        compare(reader.read(),[])
        compare((msgs[0].ref.resOffset != null),true)
        compare(sessions.bodyOf(msgs[0].ref),'ls -la\n\nfile1\nfile2')
        fs.appendFileSync(file,'äö 😀 broken\n')
        fs.appendFileSync(file,full[6] + '\n')
        compare(reader.read().map(function (m)
        {
            return m.text
        }),['a.kode'])
        fs.writeFileSync(file,full[2] + '\n')
        compare(reader.read().map(function (m)
        {
            return m.text
        }),['first prompt'])
        fs.rmSync(file,{force:true})
        compare(reader.read(),[])
    })
    await section("a turn with edits ends with a delta", async function ()
    {
        root = util.testDir('sessions-delta')
        src = slash.path(root,'a.kode')
        fs.writeFileSync(src,'a\nB\nc\n')
        file = util.testFile('sessions/delta.jsonl')
        time = '2026-12-11T06:00:00.000Z'
        prompt = function (text)
        {
            return {type:'user',timestamp:time,cwd:root,message:{content:text}}
        }
        answer = function (text)
        {
            return {type:'assistant',timestamp:time,message:{content:[{type:'text',text:text}]}}
        }
        edit = function (id, path = src)
        {
            return {type:'assistant',timestamp:time,message:{content:[{type:'tool_use',id:id,name:'Edit',input:{file_path:path}}]}}
        }
        bash = function (id)
        {
            return {type:'assistant',timestamp:time,message:{content:[{type:'tool_use',id:id,name:'Bash',input:{command:'ls'}}]}}
        }
        result = function (id, res)
        {
            return {type:'user',timestamp:time,cwd:root,toolUseResult:res,message:{content:[{type:'tool_result',tool_use_id:id,content:'ok'}]}}
        }
        hunks = [{oldStart:1,oldLines:3,newStart:1,newLines:3,lines:[' a','-b','+B',' c']}]
        done = {type:'system',subtype:'turn_duration',timestamp:time,cwd:root}
        write = function (entries)
        {
            return fs.writeFileSync(file,entries.map(function (e)
            {
                return JSON.stringify(e)
            }).join('\n') + '\n')
        }
        write([prompt('change it'),edit('t1'),result('t1',{filePath:src,structuredPatch:hunks}),answer('changed'),done])
        msgs = new sessions(file,0).read()
        compare(msgs.map(function (m)
        {
            return m.type
        }),['task','edit','answer','delta'])
        compare(msgs.slice(-1)[0].text,'a.kode')
        compare(msgs.slice(-1)[0].root,root)
        compare(msgs.slice(-1)[0].time,Date.parse(time))
        compare(msgs.slice(-1)[0].body.split('\n')[0],'diff --git a/a.kode b/a.kode')
        compare(msgs.slice(-1)[0].body.includes('-b\n+B'),true)
        write([prompt('first'),edit('t1'),result('t1',{filePath:src,structuredPatch:hunks}),prompt('second'),answer('ok'),done])
        compare(new sessions(file,0).read().map(function (m)
        {
            return m.type
        }),['task','edit','delta','task','answer'])
        write([prompt('nothing'),answer('ok'),done])
        compare(new sessions(file,0).read().map(function (m)
        {
            return m.type
        }),['task','answer'])
        write([prompt('same'),edit('t1'),result('t1',{filePath:src,structuredPatch:[],originalFile:'a\nB\nc\n'}),answer('ok'),done])
        compare(new sessions(file,0).read().map(function (m)
        {
            return m.type
        }),['task','edit','answer'])
        fs.writeFileSync(src,'a\nB\nc\nD\n')
        one = [{oldStart:1,oldLines:3,newStart:1,newLines:3,lines:[' a','-b','+B',' c']}]
        two = [{oldStart:3,oldLines:2,newStart:3,newLines:2,lines:[' c','-d','+D']}]
        write([prompt('twice'),edit('t1'),result('t1',{filePath:src,structuredPatch:one}),edit('t2'),result('t2',{filePath:src,structuredPatch:two}),answer('ok'),done])
        reader = new sessions(file,0)
        compare(reader.read().map(function (m)
        {
            return m.type
        }),['task','edit','answer','delta'])
        ups = reader.takeUpdates().filter(function (u)
        {
            return u.update
        })
        compare(ups.map(function (u)
        {
            return u.update
        }),['t1','t1'])
        compare(Number.isInteger(ups[0].resOffset),true)
        compare(ups[1].resOffset,undefined)
        compare(ups.slice(-1)[0].root,root)
        compare(ups[0].body.includes('-d'),false)
        compare(ups.slice(-1)[0].body.includes('-b\n+B'),true)
        compare(ups.slice(-1)[0].body.includes('-d\n+D'),true)
        compare(reader.takeUpdates(),[])
        write([prompt('apart'),edit('t1'),result('t1',{filePath:src,structuredPatch:one}),bash('b1'),result('b1'),edit('t2'),result('t2',{filePath:src,structuredPatch:two}),done])
        reader = new sessions(file,0)
        compare(reader.read().map(function (m)
        {
            return m.type
        }),['task','edit','tool','edit','delta'])
        compare(reader.takeUpdates().filter(function (u)
        {
            return u.update
        }).map(function (u)
        {
            return u.update
        }),['t1','b1','t2'])
        write([prompt('end'),answer('first'),answer('last'),done])
        reader = new sessions(file,0)
        msgs = reader.read()
        ups = reader.takeUpdates().filter(function (u)
        {
            return !u.turn
        })
        compare(ups.length,1)
        compare(ups[0].final,true)
        compare(ups[0].file,file)
        compare(ups[0].offset,msgs[2].ref.offset)
        write([prompt('silent'),done])
        reader = new sessions(file,0)
        reader.read()
        compare(reader.takeUpdates(),[{turn:'start'},{turn:'end'}])
        stop = {type:'user',timestamp:time,cwd:root,message:{content:[{type:'text',text:'[Request interrupted by user]'}]}}
        summary = {type:'user',timestamp:time,cwd:root,isCompactSummary:true,message:{content:'This session is being continued'}}
        write([prompt('stopped'),bash('b1'),stop,summary,prompt('again')])
        reader = new sessions(file,0)
        compare(reader.read().map(function (m)
        {
            return m.type
        }),['task','tool','compact','task'])
        compare(reader.takeUpdates().filter(function (u)
        {
            return u.turn
        }).map(function (u)
        {
            return u.turn
        }),['start','end','end','start'])
        local = {type:'system',subtype:'local_command',timestamp:time,content:'<local-command-stdout>Session renamed to: x</local-command-stdout>'}
        write([prompt('renamed'),local,prompt('after')])
        reader = new sessions(file,0)
        compare(reader.read().map(function (m)
        {
            return m.type
        }),['task','task'])
        compare(reader.takeUpdates().filter(function (u)
        {
            return u.turn
        }).map(function (u)
        {
            return u.turn
        }),['start','end','start'])
        acts = function (r)
        {
            return r.takeUpdates().filter(function (u)
            {
                return u.hasOwnProperty('action')
            }).map(function (u)
            {
                return `${u.action} ${u.tool}`
            })
        }
        write([prompt('act'),bash('b1'),result('b1'),edit('t1'),edit('t2'),result('t1',{filePath:src,structuredPatch:one}),result('t2'),answer('ok'),done])
        reader = new sessions(file,0)
        reader.read()
        compare(acts(reader),['tool Bash','null null','edit Edit','edit Edit','edit Edit','null null'])
        write([prompt('parallel'),bash('b1'),edit('t1'),result('t1'),result('b1'),done])
        reader = new sessions(file,0)
        reader.read()
        compare(acts(reader),['tool Bash','edit Edit','tool Bash','null null'])
        write([prompt('two files'),edit('t1'),edit('t2',slash.path(root,'b.kode')),edit('t3'),done])
        compare(new sessions(file,0).read().map(function (m)
        {
            return m.text
        }),['two files','a.kode','b.kode','a.kode'])
        write([prompt('failed'),edit('t1'),result('t1'),edit('t2'),result('t2'),done])
        reader = new sessions(file,0)
        compare(reader.read().map(function (m)
        {
            return m.type
        }),['task','edit'])
        compare(reader.takeUpdates().filter(function (u)
        {
            return u.update
        }).map(function (u)
        {
            return [u.update,u.body]
        }),[['t1',undefined]])
        fs.rmSync(root,{recursive:true,force:true})
        fs.rmSync(file,{force:true})
    })
    await section("the reader starts at the end without a position", async function ()
    {
        file = util.testFile('sessions/end.jsonl')
        fs.copyFileSync(fixture(),file)
        reader = new sessions(file)
        compare(reader.pos,fs.statSync(file).size)
        compare(reader.read(),[])
        fs.appendFileSync(file,fs.readFileSync(fixture()).toString().split('\n')[2] + '\n')
        compare(reader.read().map(function (m)
        {
            return m.text
        }),['first prompt'])
        reader = new sessions(file,10)
        compare(reader.pos,10)
        reader = new sessions(slash.path(util.testDir('sessions'),'missing.jsonl'))
        compare(reader.pos,0)
        compare(reader.read(),[])
    })
    await section("coco stays with the claude whose transcript is alive", async function ()
    {
        server = new coco({dir:util.testDir('sessions-own-coco'),projects:util.testDir('sessions-own')})
        proj = server.projectDir('/w')
        compare(proj,slash.path(util.testDir('sessions-own'),sessions.mangle('/w')))
        fs.mkdirSync(proj,{recursive:true})
        touch = function (session, time)
        {
            var f

            f = slash.path(proj,`${session}.jsonl`)
            fs.writeFileSync(f,'')
            return fs.utimesSync(f,time,time)
        }
        touch('old',1000)
        touch('live',2000)
        spare = {pid:1,cwd:'/w',session:'spare'}
        old = {pid:2,cwd:'/w',session:'old'}
        live = {pid:3,cwd:'/w',session:'live'}
        named = []
        grabSession = function (s)
        {
            return named.push(s)
        }
        post.on('coco.session',grabSession)
        compare(server.adopts(spare),false)
        await server.onLine({},JSON.stringify(spare))
        compare(named,[])
        compare((server.feedDir != null),false)
        compare(server.adopts(old),true)
        server.useClaude(old)
        server.useClaude(old)
        compare(named,['old'])
        post.removeListener('coco.session',grabSession)
        compare(server.feedDir,proj)
        compare(server.adopts(spare),false)
        compare(server.adopts(live),true)
        server.useClaude(live)
        compare(server.adopts(old),false)
        compare(server.adopts(live),true)
        await server.onLine({},JSON.stringify(old))
        await server.onLine({},JSON.stringify(spare))
        compare(server.claudeSession,'live')
        compare(ked.nutshell.claude,'live')
        touch('old',3000)
        await server.onLine({},JSON.stringify(old))
        compare(server.claudeSession,'old')
        server.unfollow()
    })
    await section("the session a prompt was submitted to announces itself and owns the feed", async function ()
    {
        server = new coco({dir:util.testDir('sessions-announce-coco'),projects:util.testDir('sessions-announce')})
        proj = server.projectDir('/w')
        fs.mkdirSync(proj,{recursive:true})
        touch = function (session, time)
        {
            var f

            f = slash.path(proj,`${session}.jsonl`)
            fs.writeFileSync(f,'')
            fs.utimesSync(f,time,time)
            return f
        }
        touch('old',1000)
        touch('live',2000)
        server.useClaude({pid:3,cwd:'/w',session:'live'})
        out = []
        sock = function (claude)
        {
            return {claude:claude,write:(function (s)
            {
                return out.push(JSON.parse(s))
            })}
        }
        spare = sock({pid:1,cwd:'/w',session:'spare'})
        old = sock({pid:2,cwd:'/w',session:'old'})
        file = slash.path(proj,'spare.jsonl')
        await server.onLine(spare,JSON.stringify({id:7,name:'sendEvent',args:{event:'prompt.submit',transcript:file}}))
        compare(out.slice(-1)[0].id,7)
        compare((out.slice(-1)[0].result.isError != null),false)
        compare(server.claudeSession,'spare')
        compare(server.claudePid,1)
        compare(server.feedSession,'spare')
        compare(server.feedDir,proj)
        server.pollFeed()
        compare((server.feed != null),false)
        touch('spare',500)
        server.pollFeed()
        compare(server.feed.file,file)
        touch('old',3000)
        await server.onLine(old,JSON.stringify({id:8,name:'queryKedLog',args:{}}))
        await server.onLine(old,JSON.stringify({pid:2,cwd:'/w',session:'old'}))
        compare(server.claudeSession,'spare')
        sent = []
        kit = {findWindow:function (pid)
        {
            return Promise.resolve({socket:'unix:k',id:1,pid:2})
        },send:function (win, msg, opt)
        {
            sent.push(msg)
            return Promise.resolve(true)
        }}
        server.kitty = kit
        server.claudeOf = function (pid)
        {
            return {pid:2,cwd:'/w',session:'old'}
        }
        await server.onPrompt('hi',{startTurn:true})
        compare(sent,['hi'])
        compare(server.claudeSession,'spare')
        await server.onLine(old,JSON.stringify({id:9,name:'sendEvent',args:{event:'session.load',transcript:slash.path(proj,'old.jsonl')}}))
        compare(server.claudeSession,'old')
        compare(server.feedSession,'old')
        await server.onLine(old,JSON.stringify({id:10,name:'sendEvent',args:{event:'prompt.submit'}}))
        compare(out.slice(-1)[0].result.isError,true)
        await server.onLine(old,JSON.stringify({id:11,name:'sendEvent',args:{}}))
        compare(out.slice(-1)[0].result.isError,true)
        events = []
        grabEvent = function (name, data)
        {
            return events.push([name,data])
        }
        post.on('coco.event',grabEvent)
        await server.onLine(old,JSON.stringify({id:12,name:'sendEvent',args:{event:'somethingNew',transcript:slash.path(proj,'old.jsonl'),data:{a:1}}}))
        compare((out.slice(-1)[0].result.isError != null),false)
        compare(events,[['somethingNew',{a:1}]])
        post.removeListener('coco.event',grabEvent)
        server.unfollow()
    })
    await section("an announced switch to another session replays its transcript", async function ()
    {
        server = new coco({dir:util.testDir('sessions-replay-coco'),projects:util.testDir('sessions-replay')})
        proj = server.projectDir('/w')
        fs.mkdirSync(proj,{recursive:true})
        line = function (text)
        {
            return JSON.stringify({type:'user',timestamp:'2026-12-17T10:00:00Z',message:{role:'user',content:text}})
        }
        write = function (s, texts)
        {
            return fs.writeFileSync(slash.path(proj,`${s}.jsonl`),texts.map(line).join('\n') + '\n')
        }
        write('a',['a one','a two'])
        write('b',['b one','b two'])
        write('c',(function () { var r_b_ = []; for (i = 0; i < coco.REPLAY + 50; i++)  { r_b_.push(`c ${i}`)  } return r_b_ }).bind(this)())
        got = []
        grab = function (text)
        {
            return got.push(text)
        }
        post.on('nutshell.message',grab)
        sock = {claude:{pid:1,cwd:'/w',session:'a'},write:(function ()
        {})}
        announce = function (s)
        {
            return server.onLine(sock,JSON.stringify({id:1,name:'sendEvent',args:{event:'prompt.submit',transcript:slash.path(proj,`${s}.jsonl`)}}))
        }
        await announce('a')
        server.pollFeed()
        compare(got,[])
        await announce('b')
        server.pollFeed()
        compare(got,['b one','b two'])
        compare(server.feed.history,false)
        await announce('b')
        server.pollFeed()
        compare(got.length,2)
        got = []
        await announce('c')
        server.pollFeed()
        compare(got.length,coco.REPLAY)
        compare(got.slice(-1)[0],`c ${coco.REPLAY + 49}`)
        post.removeListener('nutshell.message',grab)
        server.unfollow()
    }, true)
    await section("the events of the followed session drive the spinner and the running tool", async function ()
    {
        server = new coco({dir:util.testDir('sessions-live-coco'),projects:util.testDir('sessions-live')})
        proj = server.projectDir('/w')
        fs.mkdirSync(proj,{recursive:true})
        file = slash.path(proj,'live.jsonl')
        fs.writeFileSync(file,'')
        sock = {claude:{pid:1,cwd:'/w',session:'live'},write:(function ()
        {})}
        send = function (event, data, transcript = file)
        {
            return server.onLine(sock,JSON.stringify({id:1,name:'sendEvent',args:{event:event,transcript:transcript,data:data}}))
        }
        updates = []
        texts = []
        grabUpdate = function (u)
        {
            return updates.push(u)
        }
        grabText = function (t)
        {
            return texts.push(t)
        }
        post.on('nutshell.update',grabUpdate)
        post.on('nutshell.message',grabText)
        await send('prompt.submit',{})
        server.pollFeed()
        updates = []
        await send('session.state',{status:'busy'})
        compare(updates,[{turn:'start'}])
        updates = []
        await send('session.append.tool_use',{id:'a',name:'Bash'})
        await send('tool.run',{id:'t1',name:'Bash'})
        await send('tool.run',{id:'t2',name:'Read'})
        await send('tool.run',{id:'k',name:'mcp__ked__queryKedLog'})
        await send('tool.run',{id:'s',name:'Bash',agent:'sub'})
        await send('tool.run',{id:'x',name:'Bash'},slash.path(proj,'other.jsonl'))
        compare(updates,[{action:'tool',tool:'Bash'},{running:'t1',on:true,tool:'Bash'},{action:'read',tool:'Read'},{running:'t2',on:true,tool:'Read'}])
        updates = []
        await send('tool.run.done',{id:'t2'})
        await send('session.append.tool_result',{id:'t1'})
        await send('tool.run.done',{id:'t1'})
        compare(updates,[{running:'t2',on:false},{action:'tool',tool:'Bash'},{running:'t1',on:false},{action:null,tool:null}])
        fs.appendFileSync(file,JSON.stringify({type:'user',message:{role:'user',content:'go'}}) + '\n')
        updates = []
        server.pollFeed()
        compare(updates.filter(function (u)
        {
            return (u.turn != null) || u.hasOwnProperty('action')
        }),[])
        texts = []
        await send('session.state',{status:'waiting',waitingFor:'permission prompt'})
        await send('session.state',{status:'busy'})
        updates = []
        await send('session.state',{status:'idle'})
        await send('session.state',{status:'idle'})
        compare(texts,['waiting for permission','done'])
        compare(updates,[{turn:'end'}])
        edits = []
        grabEdit = function (t, o)
        {
            if ((o != null ? o.type : undefined) === 'edit')
            {
                return edits.push([t,o.path])
            }
        }
        post.on('nutshell.message',grabEdit)
        await send('tool.run',{id:'e1',name:'Edit',file:'/w/a.kode'})
        compare(edits,[['a.kode','/w/a.kode']])
        post.removeListener('nutshell.message',grabEdit)
        updates = []
        await send('session.compact',{trigger:'auto'})
        await send('session.compact',{trigger:'auto'},slash.path(proj,'other.jsonl'))
        compare(updates,[{compact:true}])
        post.removeListener('nutshell.update',grabUpdate)
        post.removeListener('nutshell.message',grabText)
        server.unfollow()
    })
    await section("the streamed text of a block is posted as it grows", async function ()
    {
        server = new coco({dir:util.testDir('sessions-stream-coco'),projects:util.testDir('sessions-stream')})
        proj = server.projectDir('/w')
        fs.mkdirSync(proj,{recursive:true})
        file = slash.path(proj,'live.jsonl')
        fs.writeFileSync(file,'')
        sock = {claude:{pid:1,cwd:'/w',session:'live'},write:(function ()
        {})}
        send = function (event, data, transcript = file)
        {
            return server.onLine(sock,JSON.stringify({id:1,name:'sendEvent',args:{event:event,transcript:transcript,data:data}}))
        }
        streams = []
        grab = function (s)
        {
            return streams.push(s)
        }
        post.on('nutshell.stream',grab)
        await send('prompt.submit',{})
        server.pollFeed()
        await send('turn.step.text',{turn:'u',index:0,block:0,text:'\n'})
        await send('turn.step.text',{turn:'u',index:0,block:0,text:'Hel'})
        await send('turn.step.text',{turn:'u',index:0,block:0,text:'lo\nworld'})
        await send('turn.step.text',{turn:'u',index:1,block:2,text:'next'})
        await send('turn.step.text',{turn:'u',index:1,block:2,text:'sub',agent:'a'})
        await send('turn.step.text',{turn:'u',index:1,block:2,text:'other'},slash.path(proj,'other.jsonl'))
        compare(streams,[{key:'u:0:0',text:'\nHel'},{key:'u:0:0',text:'\nHello\nworld'},{key:'u:1:2',text:'next'}])
        streams = []
        await send('session.state',{status:'busy'})
        await send('turn.step.text',{turn:'u',index:0,block:0,text:'again'})
        compare(streams,[{key:'u:0:0',text:'again'}])
        post.removeListener('nutshell.stream',grab)
        server.unfollow()
    })
    await section("prompts and running tools post their bubbles", async function ()
    {
        server = new coco({dir:util.testDir('sessions-bubble-coco'),projects:util.testDir('sessions-bubble')})
        proj = server.projectDir('/w')
        fs.mkdirSync(proj,{recursive:true})
        file = slash.path(proj,'live.jsonl')
        fs.writeFileSync(file,'')
        sock = {claude:{pid:1,cwd:'/w',session:'live'},write:(function ()
        {})}
        send = function (event, data, transcript = file)
        {
            return server.onLine(sock,JSON.stringify({id:1,name:'sendEvent',args:{event:event,transcript:transcript,data:data}}))
        }
        msgs = []
        grab = function (text, opt)
        {
            return msgs.push([text,opt])
        }
        post.on('nutshell.message',grab)
        await send('prompt.submit',{text:'fix the\nbug please'})
        await send('prompt.submit',{text:'why?'})
        await send('prompt.submit',{text:'<command-name>/x</command-name>',command:true})
        await send('prompt.submit',{text:'meta',isMeta:true})
        await send('prompt.submit',{text:'<local-command-stdout>x</local-command-stdout>'})
        await send('prompt.submit',{})
        server.pollFeed()
        await send('tool.run',{id:'t1',name:'Bash',description:'Run the tests',command:'kk -t'})
        await send('tool.run',{id:'t2',name:'Read',file:'/a/b.kode'})
        await send('tool.run',{id:'t3',name:'Grep',pattern:'foo'})
        await send('tool.run',{id:'t4',name:'Bash',command:'ls\nwc'})
        await send('tool.run',{id:'k',name:'mcp__ked__queryKedLog'})
        await send('tool.run',{id:'s',name:'Bash',agent:'a'})
        compare(msgs,[['fix the',{type:'task',body:'fix the\nbug please',local:true}],['why?',{type:'ask',local:true}],['Run the tests',{type:'tool',toolId:'t1'}],['b.kode',{type:'read',toolId:'t2',path:'/a/b.kode'}],['foo',{type:'tool',toolId:'t3'}],['ls',{type:'tool',toolId:'t4'}]])
        post.removeListener('nutshell.message',grab)
        server.unfollow()
    })
    await section("the sessions of a project are listed newest first with their names", async function ()
    {
        dir = util.testDir('sessions-list')
        write = function (session, time, entries)
        {
            var f

            f = slash.path(dir,`${session}.jsonl`)
            fs.writeFileSync(f,entries.map(function (e)
            {
                return JSON.stringify(e)
            }).join('\n') + '\n')
            return fs.utimesSync(f,time,time)
        }
        prompt = function (content)
        {
            return {type:'user',message:{role:'user',content:content}}
        }
        write('named',3000,[prompt('first one'),{type:'custom-title',customTitle:'ked'}])
        write('plain',2000,[{type:'mode'},prompt('<command-name>/clear</command-name>'),prompt([{type:'text',text:'fix the\nspinner please'}])])
        write('spare',4000,[{type:'agent-setting'},{type:'user',isMeta:true,message:{content:'meta'}}])
        fs.writeFileSync(slash.path(dir,'notes.txt'),'x')
        list = sessions.list(dir)
        compare(list.map(function (s)
        {
            return s.session
        }),['named','plain'])
        compare(list[0].title,'ked')
        compare(list[1].title,'fix the')
        compare(list[0].time,3000000)
        compare(list[0].file,slash.path(dir,'named.jsonl'))
        compare(sessions.list(slash.path,dir,'nope'),[])
    })
    await section("the sessions of claude's project can be resumed", async function ()
    {
        claudes = util.testDir('sessions-resumable-claudes')
        proj = util.testDir('sessions-resumable-projects')
        dir = slash.path(proj,sessions.mangle('/r'))
        fs.mkdirSync(dir,{recursive:true})
        for (s in {a:1000,b:2000,c:3000})
        {
            t = {a:1000,b:2000,c:3000}[s]
            f = slash.path(dir,`${s}.jsonl`)
            fs.writeFileSync(f,JSON.stringify({type:'user',message:{content:`task ${s}`}}) + '\n')
            fs.utimesSync(f,t,t)
        }
        fs.writeFileSync(slash.path(claudes,`${process.pid}.json`),JSON.stringify({pid:process.pid,sessionId:'b',cwd:'/r'}))
        fs.writeFileSync(slash.path(claudes,'999999999.json'),JSON.stringify({pid:999999999,sessionId:'a',cwd:'/r'}))
        sent = []
        kit = {findWindow:function (pid)
        {
            return Promise.resolve({socket:'unix:k',id:1,pid:1})
        },send:function (win, msg, opt)
        {
            sent.push([msg,opt])
            return Promise.resolve(true)
        }}
        server = new coco({dir:util.testDir('sessions-resumable-coco'),projects:proj,claudes:claudes,kitty:kit})
        compare(server.sessionList(),[])
        server.useClaude({pid:1,cwd:'/r',session:'c'})
        compare(server.sessionList().map(function (s)
        {
            return s.session
        }),['c','a'])
        compare(server.sessionList()[1].title,'task a')
        await server.resumeSession('a')
        compare(sent,[['/resume a',{startTurn:true}]])
        server.unfollow()
    })
    await section("a restarted ked resumes the feed where it saved", async function ()
    {
        proj = util.testDir('sessions-resume')
        dir = slash.path(proj,sessions.mangle('/r'))
        fs.mkdirSync(dir,{recursive:true})
        file = slash.path(dir,'s1.jsonl')
        full = fs.readFileSync(fixture()).toString().split('\n')
        fs.writeFileSync(file,full.slice(0,2).join('\n') + '\n')
        pos = fs.statSync(file).size
        fs.appendFileSync(file,full[2] + '\n')
        got = []
        grab = function (text)
        {
            return got.push(text)
        }
        post.on('nutshell.message',grab)
        feedFrom = function (resume)
        {
            got.length = 0
            server = new coco({dir:util.testDir('sessions-resume-coco'),projects:proj,resume:resume})
            server.useClaude({pid:1,cwd:'/r',session:'s1'})
            server.pollFeed()
            server.unfollow()
            return got.slice()
        }
        compare(feedFrom({file:file,pos:pos}),['first prompt'])
        compare(feedFrom({file:file,pos:pos + 100000}),[])
        compare(feedFrom({file:'/else/s1.jsonl',pos:0}),[])
        compare(feedFrom(),[])
        post.removeListener('nutshell.message',grab)
        nutshell = ked.nutshell
        delete nutshell.claude
        ked.session.set('nutshell▸claude','s1')
        ked.session.set('nutshell▸turns',[{type:'task',text:'held'}])
        nutshell.restore()
        server = new coco({dir:util.testDir('sessions-resume-coco'),projects:proj,resume:{file:file,pos:pos}})
        await server.onLine({},JSON.stringify({pid:1,cwd:'/r',session:'spare'}))
        await server.onLine({},JSON.stringify({pid:2,cwd:'/r',session:'s1'}))
        server.pollFeed()
        compare(nutshell.turns.msgs.map(function (m)
        {
            return m.text
        }),['held','first prompt'])
        server.unfollow()
        nutshell.turns.clear()
        delete nutshell.claude
        claudes = util.testDir('sessions-resume-claudes')
        fs.writeFileSync(slash.path(claudes,'3.json'),JSON.stringify({pid:3,sessionId:'s1',cwd:'/r'}))
        fs.writeFileSync(slash.path(dir,'stale.jsonl'),'')
        seen = []
        take = function (session)
        {
            return seen.push(session)
        }
        post.on('coco.session',take)
        nutshell.restore()
        server = new coco({dir:util.testDir('sessions-resume-coco'),projects:proj,claudes:claudes,resume:{file:file,pos:pos}})
        await server.onLine({},JSON.stringify({pid:3,cwd:'/r',session:'stale'}))
        server.pollFeed()
        post.removeListener('coco.session',take)
        compare(seen,['s1'])
        compare(nutshell.turns.msgs.map(function (m)
        {
            return m.text
        }),['held','first prompt'])
        server.unfollow()
        nutshell.turns.clear()
        delete nutshell.claude
        ked.session.del('nutshell')
    })
    await section("the ked that sends a prompt feeds its claude", async function ()
    {
        claudes = util.testDir('sessions-claudes')
        fs.writeFileSync(slash.path(claudes,'77.json'),JSON.stringify({pid:77,sessionId:'s77',cwd:'/c/w'}))
        sent = []
        windowPid = 77
        kit = {findWindow:function (pid)
        {
            return Promise.resolve({socket:'unix:k',id:1,pid:windowPid})
        },send:function (win, msg, opt)
        {
            sent.push([win.id,msg])
            return Promise.resolve(true)
        }}
        server = new coco({dir:util.testDir('sessions-prompt-coco'),folders:['/x/z'],kitty:kit,claudes:claudes})
        await server.onPrompt('hi',{startTurn:true})
        compare(sent,[[1,'hi']])
        compare(server.claudePid,77)
        compare(server.feedSession,'s77')
        compare(server.feedDir,sessions.projectDir('/c/w'))
        server.unfollow()
        server = new coco({dir:util.testDir('sessions-prompt-coco'),folders:['/x/z'],kitty:kit,claudes:claudes})
        windowPid = 88
        await server.onPrompt('ho',{startTurn:true})
        compare(sent.slice(-1)[0],[1,'ho'])
        compare((server.claudePid != null),false)
        compare(server.feedDir,sessions.projectDir('/x/z'))
        server.unfollow()
        proj = util.testDir('sessions-prompt-projects')
        tdir = slash.path(proj,sessions.mangle('/t'))
        fs.mkdirSync(tdir,{recursive:true})
        touch = function (session, time)
        {
            f = slash.path(tdir,`${session}.jsonl`)
            fs.writeFileSync(f,'')
            return fs.utimesSync(f,time,time)
        }
        touch('old',1000)
        touch('live',2000)
        fs.writeFileSync(slash.path(claudes,'10.json'),JSON.stringify({pid:10,sessionId:'old',cwd:'/t'}))
        fs.writeFileSync(slash.path(claudes,'12.json'),JSON.stringify({pid:12,sessionId:'live',cwd:'/t'}))
        fs.writeFileSync(slash.path(claudes,'13.json'),JSON.stringify({pid:13,sessionId:'spare',cwd:'/t'}))
        tree = {10:[11],11:[12,13]}
        server = new coco({dir:util.testDir('sessions-prompt-coco'),projects:proj,claudes:claudes,children:(function (pid)
        {
            var _789_126_

            return ((_789_126_=tree[pid]) != null ? _789_126_ : [])
        })})
        compare(server.claudeOf(10),{pid:12,cwd:'/t',session:'live'})
        compare(server.claudeOf(13),{pid:13,cwd:'/t',session:'spare'})
        windowPid = 10
        server = new coco({dir:util.testDir('sessions-prompt-coco'),projects:proj,claudes:claudes,children:(function ()
        {
            return []
        }),kitty:kit})
        server.useClaude({pid:12,cwd:'/t',session:'live'})
        await server.onPrompt('hey',{startTurn:true})
        compare(sent.slice(-1)[0],[1,'hey'])
        compare(server.feedSession,'live')
        compare(server.claudePid,12)
        server.unfollow()
    })
}
toExport["sessions"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2Vzc2lvbnMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc2Vzc2lvbnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQUksU0FBQTs7T0FDTSxVQUFBO0lBQU07SUFBTTtJQUFLOztPQUNYLGNBQVQ7O09BQ1MsZUFBVDtPQUFrQixXQUFsQjs7O1NBRVA7O1dBQWEsSUFBSSxTQUFTOzs7U0FFMUIsVUFBVyxNQUFLOzs7O0lBQ1osT0FBUSxHQUFHLGFBQWEsTUFBTTtJQUM5QixRQUFRLEtBQUssUUFBUTtJQUNyQixPQUFRLEtBQUssWUFBWSxLQUFLLFNBQVM7SUFDdkMsS0FBUSxLQUFLLFFBQVEsS0FBSztZQUMxQixPQUFRLE9BQU8sV0FBVyxLQUFLLE1BQU0sRUFBRSxPQUN2QyxPQUFRLE9BQU8sV0FBVyxLQUFLLE1BQU0sS0FBSzs7Ozs7O1FBTUYsUUFBcEMsU0FBUyxPQUFPLG9CQUFzQjtRQUNGLFFBQXBDLFNBQVMsT0FBTyxjQUFzQjtRQUNpRCxRQUF2RixTQUFTLFdBQVcsb0JBQW9CLFNBQVMsc0NBQXdDO1FBRXpGLE1BQU0sS0FBSyxRQUFRO1FBQ25CLEdBQUcsT0FBTyxLQUFJLFVBQVUsS0FBSyxNQUFNO1FBQ25DLEdBQUcsVUFBVSxLQUFJLFVBQVU7UUFDTixRQUFyQixTQUFTLE9BQU8sS0FBTztxQkFDUixZQUFZLFlBQVk7YUFBOUI7O1lBQUw7WUFDQSxPQUFPLE1BQU0sS0FBSyxJQUFJO1lBQ3RCLEdBQUcsY0FBYyxLQUFLO1lBQ3RCLFdBQVcsS0FBSyxLQUFLLFNBQU8sS0FBRyxLQUFHO1lBQ2xDLEdBQUcsV0FBVyxLQUFLLEtBQUs7O1FBQ1AsUUFBckIsU0FBUyxPQUFPLEtBQU8sTUFBTSxLQUFLLElBQUk7UUFDSyxRQUEzQyxTQUFTLE9BQU8sTUFBTSxLQUFLLElBQUksWUFBYztRQUM3QyxHQUFHLE9BQU8sS0FBSSxVQUFVLEtBQUssTUFBTTs7OztRQUtJLFFBQXZDLFNBQVMsTUFBTSxZQUEwQjtRQUNELFFBQXhDLFNBQVMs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
