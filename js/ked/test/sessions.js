var toExport = {}
var acts, ai, announce, answer, bash, body, claudes, dir, done, edit, events, f, feedFrom, file, full, got, grab, grabEvent, grabSession, grabText, grabUpdate, hunks, i, kit, line, list, live, local, msg, msgs, name, named, nutshell, old, one, out, pos, proj, prompt, reader, ref, result, root, s, seen, send, sent, server, sock, spare, src, stop, streams, summary, t, take, tdir, texts, time, tool, touch, tree, two, updates, ups, user, windowPid, write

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
    })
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
        compare(msgs,[['fix the',{type:'task',body:'fix the\nbug please',local:true}],['why?',{type:'ask',local:true}],['Run the tests',{type:'tool',toolId:'t1'}],['b.kode',{type:'read',toolId:'t2'}],['foo',{type:'tool',toolId:'t3'}],['ls',{type:'tool',toolId:'t4'}]])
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
            var _776_126_

            return ((_776_126_=tree[pid]) != null ? _776_126_ : [])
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2Vzc2lvbnMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc2Vzc2lvbnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQUksU0FBQTs7T0FDTSxVQUFBO0lBQU07SUFBTTtJQUFLOztPQUNYLGNBQVQ7O09BQ1MsZUFBVDtPQUFrQixXQUFsQjs7O1NBRVA7O1dBQWEsSUFBSSxTQUFTOzs7U0FFMUIsVUFBVyxNQUFLOzs7O0lBQ1osT0FBUSxHQUFHLGFBQWEsTUFBTTtJQUM5QixRQUFRLEtBQUssUUFBUTtJQUNyQixPQUFRLEtBQUssWUFBWSxLQUFLLFNBQVM7SUFDdkMsS0FBUSxLQUFLLFFBQVEsS0FBSztZQUMxQixPQUFRLE9BQU8sV0FBVyxLQUFLLE1BQU0sRUFBRSxPQUN2QyxPQUFRLE9BQU8sV0FBVyxLQUFLLE1BQU0sS0FBSzs7Ozs7O1FBTUYsUUFBcEMsU0FBUyxPQUFPLG9CQUFzQjtRQUNGLFFBQXBDLFNBQVMsT0FBTyxjQUFzQjtRQUNpRCxRQUF2RixTQUFTLFdBQVcsb0JBQW9CLFNBQVMsc0NBQXdDO1FBRXpGLE1BQU0sS0FBSyxRQUFRO1FBQ25CLEdBQUcsT0FBTyxLQUFJLFVBQVUsS0FBSyxNQUFNO1FBQ25DLEdBQUcsVUFBVSxLQUFJLFVBQVU7UUFDTixRQUFyQixTQUFTLE9BQU8sS0FBTztxQkFDUixZQUFZLFlBQVk7YUFBOUI7O1lBQUw7WUFDQSxPQUFPLE1BQU0sS0FBSyxJQUFJO1lBQ3RCLEdBQUcsY0FBYyxLQUFLO1lBQ3RCLFdBQVcsS0FBSyxLQUFLLFNBQU8sS0FBRyxLQUFHO1lBQ2xDLEdBQUcsV0FBVyxLQUFLLEtBQUs7O1FBQ1AsUUFBckIsU0FBUyxPQUFPLEtBQU8sTUFBTSxLQUFLLElBQUk7UUFDSyxRQUEzQyxTQUFTLE9BQU8sTUFBTSxLQUFLLElBQUksWUFBYztRQUM3QyxHQUFHLE9BQU8sS0FBSSxVQUFVLEtBQUssTUFBTTs7OztRQUtJLFFBQXZDLFNBQVMsTUFBTSxZQUEwQjtRQUNELFFBQXhDLFNBQVMsTUFBTSx5QkFBMkI7UUFFSCxRQUF2QyxTQUFTLE1BQU0sSUFBMEI7UUFDRixRQUF2QyxTQUFTLE1BQU0sR0FBMEI7UUFFcUIsUUFBOUQsU0FBUyxVQUFVLFFBQVEsVUFBVSxjQUEyQjtRQUNILFFBQTdELFNBQVMsVUFBVSxRQUFRLFlBQVksT0FBTyxRQUFRLE9BQVM7UUFDRCxRQUE5RCxTQUFTLFVBQVUsUUFBUSxRQUFRLGlCQUE2QjtRQUNGLFFBQTlELFNBQVMsVUFBVSxRQUFRLFFBQVEsUUFBNkI7UUFDRixRQUE5RCxTQUFTLFVBQVUsY0FBYyxNQUFNLE1BQXlCO1FBQ0YsUUFBOUQsU0FBUyxVQUFVLFFBQTZDOzs7O1FBSWhFLGlCQUFRLFNBQVE7O21CQUFVLE9BQU8sUUFBUSxLQUFLLE9BQU8sS0FBSyxJQUFJLFVBQVUsMkJBQTJCLFNBQVMsUUFBUSxZQUFXLGdCQUFBOztRQUMvSCxlQUFRLE9BQU07O21CQUFZLE9BQU8sUUFBUSxLQUFLLFlBQVksS0FBSyxJQUFJLFVBQVUsMkJBQTJCLFNBQVMsU0FBUyxXQUFVLGdCQUFBOztRQUNwSSxPQUFRLEtBQUssSUFBSSxPQUFPLEVBQUUsT0FBTztRQUVqQyxNQUFNLFNBQVMsT0FBTyxLQUFLLGdCQUFnQjtRQUNoQyxRQUFYLElBQUksS0FBUztRQUNGLFFBQVgsSUFBSSxLQUFTO1FBQ0YsUUFBWCxJQUFJLEtBQVMsS0FBSyxNQUFNO1FBQ2IsUUFBWCxJQUFJLEtBQVUsS0FBSyxJQUFJLE9BQU8sRUFBRSxPQUFPLEVBQUUsS0FBSztRQUVJLFFBQWxELFNBQVMsT0FBTyxLQUFLLGlCQUFpQixLQUFLLEtBQVM7UUFDRSxRQUF0RCxTQUFTLE9BQU8sS0FBSyx1QkFBdUIsS0FBSyxLQUFPO1FBRU4sUUFBbEQsU0FBUyxXQUFXLHVCQUFnQztRQUNGLFFBQWxELFNBQVMsV0FBVywwQkFBZ0M7UUFDRixRQUFsRCxTQUFTLFdBQVcsa0JBQWdDO1FBQ0YsUUFBbEQsU0FBUyxXQUFXLFNBQWdDO1FBQ0YsUUFBbEQsU0FBUyxXQUFXLHdCQUFnQztRQUNGLFFBQWxELFNBQVMsV0FBVyxjQUFnQztRQUNGLFFBQWxELFNBQVMsV0FBVyxhQUFnQztRQUNGLFFBQWxELFNBQVMsV0FBVyx3QkFBZ0M7UUFDRixRQUFsRCxTQUFTLFdBQVcsWUFBZ0M7UUFDRixRQUFsRCxTQUFTLFdBQVcsb0JBQWdDO1FBQ0YsUUFBbEQsU0FBUyxXQUFXLDRCQUFnQztRQUNGLFFBQWxELFNBQVMsV0FBVyxJQUFnQztRQUVXLFFBQS9ELFNBQVMsT0FBTyxPQUFPLEtBQUssT0FBTyxLQUFLLGFBQWEsS0FBSyxLQUFPO1FBQ0ksUUFBckUsU0FBUyxPQUFPLEtBQUssd0NBQXdDLEtBQVU7UUFDcUMsUUFBNUcsU0FBUyxPQUFPLEtBQUssNkVBQTZFLEtBQUssS0FBTztRQUM5QixRQUFoRixTQUFTLE9BQU8sT0FBTyxLQUFLLE9BQU8sS0FBSyxtQ0FBbUMsS0FBTztRQUNiLFFBQXJFLFNBQVMsT0FBTyxLQUFLLEtBQUssT0FBTyxPQUFPLEtBQStCO1FBQ0YsUUFBckUsU0FBUyxPQUFPLEtBQUssT0FBTyxLQUEyQztRQUNPLFFBQTlFLFNBQVMsT0FBTyxPQUFPLEtBQUssY0FBYyxZQUFZLElBQUksUUFBUSxPQUFPLEtBQU87UUFFaEYsTUFBTSxTQUFTLE9BQU8sSUFBSSxLQUFLLE9BQU8sS0FBSyxrQkFBa0I7UUFDbEQsUUFBWCxJQUFJLEtBQVM7UUFDRixRQUFYLElBQUksS0FBUztRQUViLE1BQU0sU0FBUyxPQUFPLElBQUksS0FBSyxXQUFXLEdBQUcsS0FBSyxLQUFLLE9BQU8sT0FBTyxVQUFVLGVBQWU7UUFDbkYsUUFBWCxJQUFJLEtBQVM7UUFDRixRQUFYLElBQUksS0FBUztRQUNGLFFBQVgsSUFBSSxLQUFVLEtBQUssSUFBSSxPQUFPLEVBQUUsT0FBTyxFQUFFLEtBQUssT0FBTyxHQUFHO1FBRXhELGlCQUFROzttQkFBUyxTQUFTLE9BQU8sSUFBSSxLQUFLLFdBQVcsR0FBRyxJQUFJLEtBQUssS0FBSyxXQUFXLEtBQUs7O1FBQ2pFLFFBQXJCLEtBQUssUUFBa0I7UUFDRixRQUFyQixLQUFLLFNBQWtCO1FBQ0YsUUFBckIsS0FBSyxhQUFrQjtRQUNGLFFBQXJCLEtBQUssZ0JBQWtCO1FBQ0YsUUFBckIsS0FBSyxRQUFrQjtRQUNGLFFBQXJCLEtBQUssUUFBa0I7UUFFOEQsUUFBckYsU0FBUyxPQUFPLElBQUksS0FBSyxXQUFXLFNBQVMsTUFBTSxLQUFvQztRQUNGLFFBQXJGLFNBQVMsT0FBTyxJQUFJLEtBQUssT0FBTyxLQUFLLE1BQU0sS0FBNEM7UUFDRixRQUFyRixTQUFTLE9BQU8sSUFBSSxLQUFLLFdBQVcsR0FBRyxJQUFJLEtBQUsscUJBQXFCLFdBQVcsS0FBTztRQUNGLFFBQXJGLFNBQVMsT0FBTyxJQUFJLEtBQUssT0FBTyxLQUFLLE1BQU0sWUFBWSxPQUFPLEtBQXlCO1FBQ0YsUUFBckYsU0FBUyxRQUFRLEtBQUssbUJBQW1CLEtBQThDO1FBQ0YsUUFBckYsU0FBUyxPQUFPLEtBQUssS0FBa0U7UUFDRixRQUFyRixTQUFTLFFBQVEsS0FBSyxZQUFZLFNBQVMsUUFBUSxRQUFRLEtBQTRCOzs7O1FBSXZGLE9BQVM7UUFDVCxhQUFhLFNBQVMsS0FBSztRQUMzQixPQUFTLE9BQU87UUFFVSxRQUExQixLQUFLLGNBQUs7O21CQUFNLEVBQUU7WUFBVyxPQUFPLE9BQU8sT0FBTyxTQUFTLE9BQU87UUFDeEMsUUFBMUIsS0FBSyxjQUFLOzttQkFBTSxFQUFFO1lBQVcsZUFBZSxhQUFhLFNBQVMsWUFBWSxtQkFBbUI7UUFDcEYsUUFBYixLQUFLLEdBQUcsS0FBTyxLQUFLLE1BQU07UUFFMUIsT0FBTyxTQUFTLEtBQUs7UUFDRixRQUFuQixLQUFLLEdBQUcsSUFBSSxLQUFTO1FBQ0YsUUFBbkIsS0FBSyxHQUFHLElBQUksT0FBUyxLQUFLO1FBQ1AsUUFBbkIsS0FBSyxHQUFHLElBQUksT0FBUyxLQUFLO1FBQ1AsUUFBbkIsS0FBSyxHQUFHLElBQUksR0FBUztRQUVQLFFBQWQsT0FBTztRQUNPLFFBQWQsT0FBTyxJQUFTLEdBQUcsU0FBUyxNQUFNOzs7O1FBSWxDLE9BQVM7UUFDVCxhQUFhLFNBQVMsS0FBSztRQUMzQixPQUFTLE9BQU87UUFDaEIsaUJBQVU7O21CQUFNLFNBQVMsT0FBTyxLQUFLLEdBQUc7O1FBRWhDLFFBQVIsS0FBSyxHQUFLO1FBQ0YsUUFBUixLQUFLLEdBQUs7UUFFRixRQUFSLEtBQUssR0FBSztRQUNGLFFBQVIsS0FBSyxHQUFLO1FBQ0YsUUFBUixLQUFLLEdBQUs7UUFFNEMsUUFBdEQsU0FBUyxPQUFPLFdBQXdDO1FBQ0QsUUFBdkQsU0FBUyxRQUFRLEtBQUssYUFBYSxPQUFPLEVBQUUsT0FBTyxJQUFNO1FBQ0YsUUFBdkQsU0FBUyxRQUFRLEtBQUssS0FBSyxPQUFPLEVBQUUsT0FBTyxJQUFjO1FBQ0YsUUFBdkQsU0FBUyxRQUFRLEtBQUssS0FBSyxPQUFPLEdBQUcsT0FBTyxJQUFhO1FBQ0YsUUFBdkQsU0FBUyxRQUFRLEtBQUssRUFBRSxPQUFPLEVBQUUsT0FBTyxJQUFpQjs7OztRQUk1QixRQUE3QixTQUFTLE9BQU8sYUFBZTtRQUNGLFFBQTdCLFNBQVMsT0FBTyxXQUFlO1FBQ0YsUUFBN0IsU0FBUyxPQUFPLFdBQWU7UUFDRixRQUE3QixTQUFTLE9BQU8sWUFBZTtRQUNBLFFBQS9CLFNBQVMsT0FBTyxlQUFpQjtRQUNKLFFBQTdCLFNBQVMsT0FBTyxXQUFlO1FBQ0YsUUFBN0IsU0FBUyxPQUFPLFVBQWU7UUFFaUMsUUFBaEUsU0FBUyxXQUFXLHNCQUFzQixTQUF3QjtRQUNGLFFBQWhFLFNBQVMsV0FBVyxrQ0FBa0MsS0FBWTtRQUNGLFFBQWhFLFNBQVMsV0FBVyxxQkFBcUIsS0FBeUI7UUFDRixRQUFoRSxTQUFTLFdBQVcsWUFBWSxLQUFrQztRQUNGLFFBQWhFLFNBQVMsV0FBVyxZQUFZLFVBQWtDO1FBQ0YsUUFBaEUsU0FBUyxXQUFXLG1CQUFtQixPQUEyQjtRQUNGLFFBQWhFLFNBQVMsV0FBVyxxQkFBcUIsV0FBeUI7UUFDRixRQUFoRSxTQUFTLFdBQVcsT0FBTyxRQUF1QztRQUNGLFFBQWhFLFNBQVMsV0FBVyxPQUFPLElBQXVDO1FBQ0YsUUFBaEUsU0FBUyxXQUFXLFVBQVUsV0FBb0M7UUFFbEUsZ0JBQU87O3VCQUFVLFNBQVMsVUFBVSxHQUFHLE9BQU8sR0FBRzs7UUFDeEIsUUFBekIsU0FBUyxRQUFRLElBQUksTUFBUSxLQUFLLDRCQUE0QixJQUFJO1FBQ3pDLFFBQXpCLFNBQVMsUUFBUSxJQUFJLE1BQVEsS0FBSyxTQUFTLElBQUksT0FBTyxLQUFLLGVBQWUsSUFBSTtRQUNyRCxRQUF6QixTQUFTLFFBQVEsSUFBSSxNQUFRLEtBQUssWUFBWSxJQUFJLFFBQVEsS0FBSyxJQUFJLElBQUksU0FBUyxLQUFLLElBQUksSUFBSTtRQUNwRSxRQUF6QixTQUFTLFFBQVEsSUFBSSxNQUFRLEtBQUssa0NBQWtDLElBQUk7UUFDL0MsUUFBekIsU0FBUyxRQUFRLElBQUksTUFBUSxLQUFLLHlCQUF5QixJQUFJO1FBQ25DLFFBQTVCLFNBQVMsUUFBUTtRQUVqQixpQkFBTyxNQUFLOzttQkFBVSxTQUFTLFVBQVUsS0FBSyxNQUFNOztRQUNHLFFBQXZELEtBQUssU0FBUyxVQUFVLFVBQVUsUUFBUSxlQUFpQixLQUFLLFVBQVUsSUFBSSxRQUFRLEtBQUssV0FBVyxJQUFJO1FBQy9FLFFBQTNCLEtBQUssUUFBUSxRQUFRLFFBQVUsS0FBSyxLQUFLLFdBQVcsUUFBUSxLQUFLLEtBQUssR0FBRyxJQUFJO1FBQ2pELFFBQTVCLEtBQUssUUFBUSxRQUFRLFNBQVcsS0FBSyxLQUFLLElBQUk7UUFDOUIsUUFBaEIsS0FBSzs7OztRQUlMLE9BQU8sS0FBSyxTQUFTO1FBQ3JCLE9BQU8sR0FBRyxhQUFhLFdBQVcsV0FBVyxNQUFNO1FBQ25ELEdBQUcsY0FBYyxLQUFLO1FBRXRCLGFBQWEsU0FBUztRQUNYLFFBQVgsT0FBTyxJQUFNO1FBQ0MsUUFBZCxPQUFPO1FBRVAsR0FBRyxjQUFjLEtBQUssS0FBSyxNQUFNLEVBQUUsR0FBRyxLQUFLLFFBQVE7UUFDbEIsUUFBakMsT0FBTyxPQUFPLGNBQUs7O21CQUFNLEVBQUU7WUFBUztRQUVwQyxHQUFHLGVBQWUsS0FBSyxLQUFLLEtBQUs7UUFDakMsR0FBRyxlQUFlLEtBQUssS0FBSztRQUNkLFFBQWQsT0FBTztRQUNQLEdBQUcsZUFBZSxLQUFLO1FBQ3ZCLE9BQU8sT0FBTztRQUNVLFFBQXhCLEtBQUssY0FBSzs7bUJBQU0sRUFBRTtZQUFTO1FBRUUsUUFBN0IsU0FBUyxPQUFPLEtBQUssR0FBRyxLQUFPO1FBRS9CLEdBQUcsZUFBZSxLQUFLLEtBQUssS0FBSztRQUNuQixRQUFkLE9BQU87UUFDZ0IsU0FBdkIsS0FBSyxHQUFHLElBQUksbUJBQWE7UUFDSSxRQUE3QixTQUFTLE9BQU8sS0FBSyxHQUFHLEtBQU87UUFFL0IsR0FBRyxlQUFlLEtBQUs7UUFDdkIsR0FBRyxlQUFlLEtBQUssS0FBSyxLQUFLO1FBQ0EsUUFBakMsT0FBTyxPQUFPLGNBQUs7O21CQUFNLEVBQUU7WUFBUztRQUVwQyxHQUFHLGNBQWMsS0FBSyxLQUFLLEtBQUs7UUFDQyxRQUFqQyxPQUFPLE9BQU8sY0FBSzs7bUJBQU0sRUFBRTtZQUFTO1FBRXBDLEdBQUcsT0FBTyxNQUFLLE1BQU07UUFDUCxRQUFkLE9BQU87Ozs7UUFJUCxPQUFPLEtBQUssUUFBUTtRQUNwQixNQUFPLE1BQU0sS0FBSyxLQUFLO1FBQ3ZCLEdBQUcsY0FBYyxJQUFJO1FBQ3JCLE9BQU8sS0FBSyxTQUFTO1FBQ3JCLE9BQU87UUFDUCxtQkFBVTs7b0JBQVUsS0FBSyxPQUFPLFVBQVUsS0FBSyxJQUFJLEtBQUssU0FBUyxRQUFROztRQUN6RSxtQkFBVTs7b0JBQVUsS0FBSyxZQUFZLFVBQVUsS0FBSyxTQUFTLFVBQVUsS0FBSyxPQUFPLEtBQUs7O1FBQ3hGLGlCQUFVLElBQUcsT0FBSzs7b0JBQVMsS0FBSyxZQUFZLFVBQVUsS0FBSyxTQUFTLFVBQVUsS0FBSyxXQUFXLEdBQUcsR0FBRyxLQUFLLE9BQU8sT0FBTyxVQUFVOztRQUNqSSxpQkFBVTs7b0JBQVEsS0FBSyxZQUFZLFVBQVUsS0FBSyxTQUFTLFVBQVUsS0FBSyxXQUFXLEdBQUcsR0FBRyxLQUFLLE9BQU8sT0FBTyxRQUFROztRQUN0SCxtQkFBVSxJQUFHOztvQkFBUyxLQUFLLE9BQU8sVUFBVSxLQUFLLElBQUksS0FBSyxjQUFjLElBQUksU0FBUyxVQUFVLEtBQUssY0FBYyxZQUFZLEdBQUcsUUFBUTs7UUFDekksVUFBVyxTQUFTLEVBQUUsU0FBUyxFQUFFLFNBQVMsRUFBRSxTQUFTLEVBQUUsT0FBTyxLQUFLLEtBQUssS0FBSztRQUM3RSxRQUFVLEtBQUssU0FBUyxRQUFRLGdCQUFnQixVQUFVLEtBQUssSUFBSTtRQUNuRSxrQkFBVTs7bUJBQVksR0FBRyxjQUFjLEtBQUssUUFBUSxjQUFLOzt1QkFBTSxLQUFLLFVBQVU7ZUFBSSxLQUFLLFFBQVE7O1FBRS9GLE9BQU8sT0FBTyxhQUFhLEtBQUssTUFBTSxPQUFPLE1BQU0sU0FBUyxJQUFJLGdCQUFnQixRQUFRLE9BQU8sV0FBVztRQUMxRyxXQUFXLFNBQVMsS0FBSyxHQUFHO1FBQ0osUUFBeEIsS0FBSyxjQUFLOzttQkFBTSxFQUFFO1lBQVMsT0FBTyxPQUFPLFNBQVM7UUFDcEMsUUFBZCxrQkFBUyxLQUFPO1FBQ0YsUUFBZCxrQkFBUyxLQUFPO1FBQ0YsUUFBZCxrQkFBUyxLQUFPLEtBQUssTUFBTTtRQUNFLFFBQTdCLGtCQUFTLEtBQUssTUFBTSxNQUFNLEdBQUs7UUFDRSxRQUFqQyxrQkFBUyxLQUFLLFNBQVMsVUFBWTtRQUVuQyxPQUFPLE9BQU8sU0FBUyxLQUFLLE1BQU0sT0FBTyxNQUFNLFNBQVMsSUFBSSxnQkFBZ0IsUUFBUSxPQUFPLFVBQVUsT0FBTyxNQUFNO1FBQ25FLFlBQTNDLFNBQVMsS0FBSyxHQUFHLE9BQU8sY0FBSzs7bUJBQU0sRUFBRTtZQUFTLE9BQU8sT0FBTyxRQUFRLE9BQU87UUFFL0UsT0FBTyxPQUFPLFdBQVcsT0FBTyxNQUFNO1FBQ1MsWUFBM0MsU0FBUyxLQUFLLEdBQUcsT0FBTyxjQUFLOzttQkFBTSxFQUFFO1lBQVMsT0FBTztRQUV6RCxPQUFPLE9BQU8sUUFBUSxLQUFLLE1BQU0sT0FBTyxNQUFNLFNBQVMsSUFBSSxtQkFBbUIsYUFBYSxjQUFjLE9BQU8sTUFBTTtRQUN2RSxZQUEzQyxTQUFTLEtBQUssR0FBRyxPQUFPLGNBQUs7O21CQUFNLEVBQUU7WUFBUyxPQUFPLE9BQU87UUFFaEUsR0FBRyxjQUFjLElBQUk7UUFDckIsUUFBUSxTQUFTLEVBQUUsU0FBUyxFQUFFLFNBQVMsRUFBRSxTQUFTLEVBQUUsT0FBTyxLQUFLLEtBQUssS0FBSztRQUMxRSxRQUFRLFNBQVMsRUFBRSxTQUFTLEVBQUUsU0FBUyxFQUFFLFNBQVMsRUFBRSxPQUFPLEtBQUssS0FBSztRQUNyRSxPQUFPLE9BQU8sU0FBUyxLQUFLLE1BQU0sT0FBTyxNQUFNLFNBQVMsSUFBSSxnQkFBZ0IsTUFBTSxLQUFLLE1BQU0sT0FBTyxNQUFNLFNBQVMsSUFBSSxnQkFBZ0IsTUFBTSxPQUFPLE1BQU07UUFDMUosYUFBYSxTQUFTLEtBQUs7UUFDTSxRQUFqQyxPQUFPLE9BQU8sY0FBSzs7bUJBQU0sRUFBRTtZQUFTLE9BQU8sT0FBTyxTQUFTO1FBQzNELE1BQU0sT0FBTyxjQUFjLGlCQUFROzttQkFBTSxFQUFFOztRQUNYLFFBQWhDLElBQUksY0FBSzs7bUJBQU0sRUFBRTtZQUFrQixLQUFLO1FBQ0wsUUFBbkMsT0FBTyxVQUFVLElBQUksR0FBRyxXQUFhO1FBQ0wsUUFBaEMsSUFBSSxHQUFHLFVBQTJCO1FBQ0YsUUFBaEMsaUJBQVEsS0FBMEI7UUFDRixRQUFoQyxJQUFJLEdBQUcsS0FBSyxTQUFTLE1BQWE7UUFDRixRQUFoQyxpQkFBUSxLQUFLLFNBQVMsVUFBWTtRQUNGLFFBQWhDLGlCQUFRLEtBQUssU0FBUyxVQUFZO1FBQ0YsUUFBaEMsT0FBTztRQUVQLE9BQU8sT0FBTyxTQUFTLEtBQUssTUFBTSxPQUFPLE1BQU0sU0FBUyxJQUFJLGdCQUFnQixNQUFNLEtBQUssTUFBTSxPQUFPLE1BQU0sS0FBSyxNQUFNLE9BQU8sTUFBTSxTQUFTLElBQUksZ0JBQWdCLE1BQU07UUFDckssYUFBYSxTQUFTLEtBQUs7UUFDTSxRQUFqQyxPQUFPLE9BQU8sY0FBSzs7bUJBQU0sRUFBRTtZQUFTLE9BQU8sT0FBTyxPQUFPLE9BQU87UUFDRSxRQUFsRSxPQUFPLGNBQWMsaUJBQVE7O21CQUFNLEVBQUU7V0FBUSxjQUFLOzttQkFBTSxFQUFFO1lBQVcsS0FBSyxLQUFLO1FBRS9FLE9BQU8sT0FBTyxPQUFPLE9BQU8sU0FBUyxPQUFPLFFBQVE7UUFDcEQsYUFBYSxTQUFTLEtBQUs7UUFDM0IsT0FBUyxPQUFPO1FBQ2hCLE1BQVMsT0FBTyxjQUFjLGlCQUFROztvQkFBVSxFQUFFOztRQUNqQyxRQUFqQixJQUFJLE9BQWU7UUFDRixRQUFqQixJQUFJLEdBQUcsTUFBWTtRQUNGLFFBQWpCLElBQUksR0FBRyxLQUFZO1FBQ0YsUUFBakIsSUFBSSxHQUFHLE9BQVksS0FBSyxHQUFHLElBQUk7UUFFL0IsT0FBTyxPQUFPLFVBQVU7UUFDeEIsYUFBYSxTQUFTLEtBQUs7UUFDM0IsT0FBTztRQUNjLFFBQXJCLE9BQU8sZ0JBQWtCLEtBQUssVUFBVSxLQUFLO1FBRTdDLFFBQVcsS0FBSyxPQUFPLFVBQVUsS0FBSyxJQUFJLEtBQUssU0FBUyxVQUFVLEtBQUssT0FBTyxLQUFLO1FBQ25GLFdBQVcsS0FBSyxPQUFPLFVBQVUsS0FBSyxJQUFJLEtBQUssaUJBQWlCLEtBQUssU0FBUyxRQUFRO1FBQ3RGLE9BQU8sT0FBTyxXQUFXLEtBQUssTUFBTSxLQUFLLFFBQVEsT0FBTztRQUN4RCxhQUFhLFNBQVMsS0FBSztRQUNNLFFBQWpDLE9BQU8sT0FBTyxjQUFLOzttQkFBTSxFQUFFO1lBQVMsT0FBTyxPQUFPLFVBQVU7UUFDRSxRQUE5RCxPQUFPLGNBQWMsaUJBQVE7O21CQUFNLEVBQUU7V0FBTSxjQUFLOzttQkFBTSxFQUFFO1lBQVMsUUFBUSxNQUFNLE1BQU07UUFFckYsU0FBUyxLQUFLLFNBQVMsUUFBUSxnQkFBZ0IsVUFBVSxLQUFLLFFBQVE7UUFDdEUsT0FBTyxPQUFPLFdBQVcsTUFBTSxPQUFPO1FBQ3RDLGFBQWEsU0FBUyxLQUFLO1FBQ00sUUFBakMsT0FBTyxPQUFPLGNBQUs7O21CQUFNLEVBQUU7WUFBUyxPQUFPO1FBQ21CLFFBQTlELE9BQU8sY0FBYyxpQkFBUTs7bUJBQU0sRUFBRTtXQUFNLGNBQUs7O21CQUFNLEVBQUU7WUFBUyxRQUFRLE1BQU07UUFFL0UsaUJBQVE7O21CQUFNLEVBQUUsY0FBYyxpQkFBUTs7dUJBQU0sRUFBRSxlQUFlO2VBQVcsY0FBSzs7MEJBQVMsRUFBRSxVQUFVLEVBQUU7OztRQUNwRyxPQUFPLE9BQU8sT0FBTyxLQUFLLE1BQU0sT0FBTyxNQUFNLEtBQUssTUFBTSxLQUFLLE1BQU0sT0FBTyxNQUFNLFNBQVMsSUFBSSxnQkFBZ0IsTUFBTSxPQUFPLE1BQU0sT0FBTyxNQUFNO1FBQzdJLGFBQWEsU0FBUyxLQUFLO1FBQzNCLE9BQU87UUFDTSxRQUFiLEtBQUssU0FBVyxZQUFZLFlBQVksWUFBWSxZQUFZLFlBQVk7UUFFNUUsT0FBTyxPQUFPLFlBQVksS0FBSyxNQUFNLEtBQUssTUFBTSxPQUFPLE1BQU0sT0FBTyxNQUFNO1FBQzFFLGFBQWEsU0FBUyxLQUFLO1FBQzNCLE9BQU87UUFDTSxRQUFiLEtBQUssU0FBVyxZQUFZLFlBQVksWUFBWTtRQUVwRCxPQUFPLE9BQU8sYUFBYSxLQUFLLE1BQU0sS0FBSyxLQUFLLE1BQU0sS0FBSyxLQUFLLFdBQVcsS0FBSyxNQUFNO1FBQ3ZDLFlBQTNDLFNBQVMsS0FBSyxHQUFHLE9BQU8sY0FBSzs7bUJBQU0sRUFBRTtZQUFTLFlBQVksU0FBUyxTQUFTO1FBRWhGLE9BQU8sT0FBTyxVQUFVLEtBQUssTUFBTSxPQUFPLE1BQU0sS0FBSyxNQUFNLE9BQU8sTUFBTTtRQUN4RSxhQUFhLFNBQVMsS0FBSztRQUNNLFFBQWpDLE9BQU8sT0FBTyxjQUFLOzttQkFBTSxFQUFFO1lBQVMsT0FBTztRQUNnQyxRQUEzRSxPQUFPLGNBQWMsaUJBQVE7O21CQUFNLEVBQUU7V0FBUSxjQUFLOztvQkFBTyxFQUFFLE9BQU8sRUFBRTthQUFXLEtBQUs7UUFFcEYsR0FBRyxPQUFPLE1BQUssVUFBVSxLQUFLLE1BQU07UUFDcEMsR0FBRyxPQUFPLE1BQUssTUFBTTs7OztRQUlyQixPQUFPLEtBQUssU0FBUztRQUNyQixHQUFHLGFBQWEsVUFBVTtRQUMxQixhQUFhLFNBQVM7UUFDWCxRQUFYLE9BQU8sSUFBTSxHQUFHLFNBQVMsTUFBTTtRQUNqQixRQUFkLE9BQU87UUFFUCxHQUFHLGVBQWUsS0FBSyxHQUFHLGFBQWEsV0FBVyxXQUFXLE1BQU0sTUFBTSxLQUFLO1FBQzdDLFFBQWpDLE9BQU8sT0FBTyxjQUFLOzttQkFBTSxFQUFFO1lBQVM7UUFFcEMsYUFBYSxTQUFTLEtBQUs7UUFDaEIsUUFBWCxPQUFPLElBQU07UUFFYixhQUFhLFNBQVMsTUFBTSxLQUFLLEtBQUssUUFBUSxZQUFZO1FBQzVDLFFBQWQsT0FBTyxJQUFTO1FBQ0YsUUFBZCxPQUFPOzs7O1FBSVAsYUFBYSxNQUFLLElBQUksS0FBSyxRQUFRLHFCQUFxQixTQUFTLEtBQUssUUFBUTtRQUM5RSxPQUFTLE9BQU8sV0FBVztRQUN0QixRQUFMLEtBQU8sTUFBTSxLQUFLLEtBQUssUUFBUSxnQkFBZ0IsU0FBUyxPQUFPO1FBQy9ELEdBQUcsVUFBVSxNQUFLLFVBQVU7UUFDNUIsa0JBQVMsU0FBUTs7OztZQUNiLElBQUksTUFBTSxLQUFLLFFBQVE7WUFDdkIsR0FBRyxjQUFjLEVBQUU7bUJBQ25CLEdBQUcsV0FBVyxFQUFFLEtBQUs7O1FBQ3pCLE1BQU0sTUFBTztRQUNiLE1BQU0sT0FBTztRQUNiLFNBQVEsSUFBSSxFQUFFLElBQUksS0FBSyxRQUFRO1FBQy9CLE9BQVEsSUFBSSxFQUFFLElBQUksS0FBSyxRQUFRO1FBQy9CLFFBQVEsSUFBSSxFQUFFLElBQUksS0FBSyxRQUFRO1FBRS9CO1FBQ0Esd0JBQWU7O21CQUFNLE1BQU0sS0FBSzs7UUFDaEMsS0FBSyxHQUFHLGVBQWU7UUFDRixRQUFyQixPQUFPLE9BQU8sT0FBUztjQUNyQixPQUFPLFVBQVUsS0FBSyxVQUFVO1FBQzVCLFFBQU47UUFDZ0IsU0FBaEIsT0FBTyxpQkFBVztRQUNHLFFBQXJCLE9BQU8sT0FBTyxLQUFTO1FBQ3ZCLE9BQU8sVUFBVTtRQUNqQixPQUFPLFVBQVU7UUFDWCxRQUFOLE9BQVM7UUFDVCxLQUFLLGVBQWUsZUFBZTtRQUNwQixRQUFmLE9BQU8sUUFBVTtRQUNJLFFBQXJCLE9BQU8sT0FBTyxPQUFTO1FBQ0YsUUFBckIsT0FBTyxPQUFPLE1BQVM7UUFDdkIsT0FBTyxVQUFVO1FBQ0ksUUFBckIsT0FBTyxPQUFPLEtBQVM7UUFDRixRQUFyQixPQUFPLE9BQU8sTUFBUztjQUVyQixPQUFPLFVBQVUsS0FBSyxVQUFVO2NBQ2hDLE9BQU8sVUFBVSxLQUFLLFVBQVU7UUFDYixRQUFyQixPQUFPLGNBQWdCO1FBQ0YsUUFBckIsSUFBSSxTQUFTLE9BQVU7UUFFdkIsTUFBTSxNQUFNO2NBQ1YsT0FBTyxVQUFVLEtBQUssVUFBVTtRQUNiLFFBQXJCLE9BQU8sY0FBZ0I7UUFDdkIsT0FBTzs7OztRQUlQLGFBQWEsTUFBSyxJQUFJLEtBQUssUUFBUSwwQkFBMEIsU0FBUyxLQUFLLFFBQVE7UUFDbkYsT0FBUyxPQUFPLFdBQVc7UUFDM0IsR0FBRyxVQUFVLE1BQUssVUFBVTtRQUM1QixrQkFBUyxTQUFROzs7O1lBQ2IsSUFBSSxNQUFNLEtBQUssUUFBUTtZQUN2QixHQUFHLGNBQWMsRUFBRTtZQUNuQixHQUFHLFdBQVcsRUFBRSxLQUFLO21CQUNyQjs7UUFDSixNQUFNLE1BQU87UUFDYixNQUFNLE9BQU87UUFDYixPQUFPLFdBQVUsSUFBSSxFQUFFLElBQUksS0FBSyxRQUFRO1FBRXhDO1FBQ0EsaUJBQVM7O29CQUFXLE9BQU8sT0FBUSxpQkFBUTs7dUJBQU0sSUFBSSxLQUFLLEtBQUssTUFBTTs7O1FBQ3JFLFFBQVEsTUFBSyxJQUFJLEVBQUUsSUFBSSxLQUFLLFFBQVE7UUFDcEMsTUFBUSxNQUFLLElBQUksRUFBRSxJQUFJLEtBQUssUUFBUTtRQUNwQyxPQUFRLE1BQU0sS0FBSyxLQUFLO2NBRXRCLE9BQU8sT0FBTyxNQUFNLEtBQUssV0FBVSxHQUFHLEVBQUUsS0FBSyxZQUFZLE1BQU0sTUFBTSxnQkFBZ0IsV0FBVztRQUM3RSxRQUFyQixpQkFBUSxHQUFlO1FBQ0MsU0FBeEIsaUJBQVEsT0FBTyxpQkFBVztRQUNMLFFBQXJCLE9BQU8sY0FBZ0I7UUFDRixRQUFyQixPQUFPLFVBQWdCO1FBQ0YsUUFBckIsT0FBTyxZQUFnQjtRQUNGLFFBQXJCLE9BQU8sUUFBZ0I7UUFFdkIsT0FBTztRQUNjLFNBQXJCLE9BQU8sY0FBZ0I7UUFDdkIsTUFBTSxRQUFRO1FBQ2QsT0FBTztRQUNjLFFBQXJCLE9BQU8sS0FBSyxLQUFXO1FBRXZCLE1BQU0sTUFBTTtjQUNWLE9BQU8sT0FBTyxJQUFJLEtBQUssV0FBVSxHQUFHLEVBQUUsS0FBSyxjQUFjO2NBQ3pELE9BQU8sT0FBTyxJQUFJLEtBQUssV0FBVSxJQUFJLEVBQUUsSUFBSSxLQUFLLFFBQVE7UUFDckMsUUFBckIsT0FBTyxjQUFnQjtRQUV2QjtRQUNBLE9BQ0kscUJBQWE7O21CQUFRLFFBQVEsU0FBUSxPQUFPLFNBQVMsR0FBRyxFQUFFLElBQUk7VUFDOUQsZUFBTyxLQUFJLEtBQUk7O1lBQVEsS0FBSyxLQUFLO21CQUFPLFFBQVEsUUFBUTs7UUFDNUQsT0FBTyxRQUFVO1FBQ2pCLE9BQU8scUJBQVk7O29CQUFRLElBQUksRUFBRSxJQUFJLEtBQUssUUFBUTs7Y0FDaEQsT0FBTyxTQUFTLE1BQU0sVUFBVTtRQUNiLFFBQXJCLE1BQXdCO1FBQ0gsUUFBckIsT0FBTyxjQUFnQjtjQUVyQixPQUFPLE9BQU8sSUFBSSxLQUFLLFdBQVUsR0FBRyxFQUFFLEtBQUssWUFBWSxNQUFNLE1BQU0sZUFBZSxXQUFXLE1BQU0sS0FBSyxLQUFLO1FBQzFGLFFBQXJCLE9BQU8sY0FBZ0I7UUFDRixRQUFyQixPQUFPLFlBQWdCO2NBRXJCLE9BQU8sT0FBTyxJQUFJLEtBQUssV0FBVSxHQUFHLEdBQUcsS0FBSyxZQUFZLE1BQU0sTUFBTTtRQUMvQyxRQUF2QixpQkFBUSxPQUFPLFFBQVU7Y0FDdkIsT0FBTyxPQUFPLElBQUksS0FBSyxXQUFVLEdBQUcsR0FBRyxLQUFLLFlBQVk7UUFDbkMsUUFBdkIsaUJBQVEsT0FBTyxRQUFVO1FBRXpCO1FBQ0Esc0JBQWEsTUFBSzs7bUJBQVMsT0FBTyxNQUFNLEtBQUs7O1FBQzdDLEtBQUssR0FBRyxhQUFhO2NBQ25CLE9BQU8sT0FBTyxJQUFJLEtBQUssV0FBVSxHQUFHLEdBQUcsS0FBSyxZQUFZLE1BQU0sTUFBTSxlQUFlLFdBQVcsTUFBTSxLQUFLLEtBQUssYUFBYSxNQUFNLEVBQUU7UUFDN0csU0FBeEIsaUJBQVEsT0FBTyxpQkFBVztRQUNuQixRQUFQLFNBQVcsZ0JBQWdCLEVBQUU7UUFDN0IsS0FBSyxlQUFlLGFBQWE7UUFDakMsT0FBTzs7OztRQUlQLGFBQWEsTUFBSyxJQUFJLEtBQUssUUFBUSx3QkFBd0IsU0FBUyxLQUFLLFFBQVE7UUFDakYsT0FBUyxPQUFPLFdBQVc7UUFDM0IsR0FBRyxVQUFVLE1BQUssVUFBVTtRQUM1QixpQkFBVTs7bUJBQVMsS0FBSyxXQUFVLEtBQUssT0FBTyxVQUFVLHVCQUF1QixTQUFTLEtBQUssT0FBTyxRQUFROztRQUM1RyxrQkFBVSxHQUFFOzttQkFBVSxHQUFHLGNBQWMsTUFBTSxLQUFLLFFBQVEsV0FBVyxNQUFNLElBQUksTUFBTSxLQUFLLFFBQVE7O1FBQ2xHLE1BQU0sS0FBSyxRQUFRO1FBQ25CLE1BQU0sS0FBSyxRQUFRO1FBQ25CLE1BQU0sdUNBQWtCLElBQUssT0FBSSxLQUFLLFNBQU8sMkJBQTdCO1FBRWhCO1FBQ0EsaUJBQVE7O21CQUFTLElBQUksS0FBSzs7UUFDMUIsS0FBSyxHQUFHLG1CQUFtQjtRQUMzQixRQUFPLFFBQVEsSUFBSSxFQUFFLElBQUksS0FBSyxRQUFRLEtBQU07O1FBQzVDLHFCQUFZOzttQkFBTSxPQUFPLE9BQU8sS0FBSyxLQUFLLFdBQVUsR0FBRyxFQUFFLEtBQUssWUFBWSxNQUFNLE1BQU0sZ0JBQWdCLFdBQVcsTUFBTSxLQUFLLFFBQVE7O2NBRWxJLFNBQVM7UUFDWCxPQUFPO1FBQ0gsUUFBSjtjQUVFLFNBQVM7UUFDWCxPQUFPO1FBQ0gsUUFBSixLQUFPLFFBQVE7UUFDSyxRQUFwQixPQUFPLEtBQUssUUFBVTtjQUVwQixTQUFTO1FBQ1gsT0FBTztRQUNJLFFBQVgsSUFBSSxPQUFTO1FBRWI7Y0FDRSxTQUFTO1FBQ1gsT0FBTztRQUNJLFFBQVgsSUFBSSxPQUFTLEtBQUs7UUFDUCxRQUFYLHNCQUFrQixLQUFLLFNBQU87UUFFOUIsS0FBSyxlQUFlLG1CQUFtQjtRQUN2QyxPQUFPOzs7O1FBSVAsYUFBYSxNQUFLLElBQUksS0FBSyxRQUFRLHNCQUFzQixTQUFTLEtBQUssUUFBUTtRQUMvRSxPQUFTLE9BQU8sV0FBVztRQUMzQixHQUFHLFVBQVUsTUFBSyxVQUFVO1FBQzVCLE9BQVMsTUFBTSxLQUFLLEtBQUs7UUFDekIsR0FBRyxjQUFjLEtBQUs7UUFDdEIsUUFBUyxRQUFRLElBQUksRUFBRSxJQUFJLEtBQUssUUFBUSxRQUFTOztRQUNqRCxpQkFBVSxPQUFNLE1BQUssYUFBVzs7bUJBQVMsT0FBTyxPQUFPLEtBQUssS0FBSyxXQUFVLEdBQUcsRUFBRSxLQUFLLFlBQVksTUFBTSxNQUFNLE1BQU0sV0FBVyxXQUFXLEtBQUs7O1FBRTlJO1FBQ0E7UUFDQSx1QkFBYzs7bUJBQU0sUUFBUSxLQUFLOztRQUNqQyxxQkFBYzs7bUJBQU0sTUFBTSxLQUFLOztRQUMvQixLQUFLLEdBQUcsa0JBQW1CO1FBQzNCLEtBQUssR0FBRyxtQkFBbUI7Y0FFekIsS0FBSztRQUNQLE9BQU87UUFDUDtjQUNFLEtBQUssaUJBQWlCLE9BQU87UUFDdkIsUUFBUixVQUFZLEtBQUs7UUFFakI7Y0FDRSxLQUFLLDJCQUEyQixHQUFHLElBQUksS0FBSztjQUM1QyxLQUFLLFlBQVksR0FBRyxLQUFLLEtBQUs7Y0FDOUIsS0FBSyxZQUFZLEdBQUcsS0FBSyxLQUFLO2NBQzlCLEtBQUssWUFBWSxHQUFHLElBQUksS0FBSztjQUM3QixLQUFLLFlBQVksR0FBRyxJQUFJLEtBQUssT0FBTyxNQUFNO2NBQzFDLEtBQUssWUFBWSxHQUFHLElBQUksS0FBSyxRQUFRLE1BQU0sS0FBSyxLQUFLO1FBQy9DLFFBQVIsVUFBWSxPQUFPLE9BQU8sS0FBSyxTQUFTLFFBQVEsS0FBSyxHQUFHLEtBQUssS0FBSyxTQUFTLE9BQU8sT0FBTyxLQUFLLFNBQVMsUUFBUSxLQUFLLEdBQUcsS0FBSyxLQUFLO1FBRWpJO2NBQ0UsS0FBSyxpQkFBaUIsR0FBRztjQUN6QixLQUFLLDhCQUE4QixHQUFHO2NBQ3RDLEtBQUssaUJBQWlCLEdBQUc7UUFDbkIsUUFBUixVQUFZLFFBQVEsS0FBSyxHQUFHLFFBQVEsT0FBTyxPQUFPLEtBQUssU0FBUyxRQUFRLEtBQUssR0FBRyxRQUFRLE9BQU8sS0FBSyxLQUFLO1FBRXpHLEdBQUcsZUFBZSxLQUFLLEtBQUssV0FBVSxLQUFLLE9BQU8sU0FBUyxLQUFLLE9BQU8sUUFBUSxVQUFTO1FBQ3hGO1FBQ0EsT0FBTztRQUNzRCxRQUE3RCxRQUFRLGlCQUFROztvQkFBTSxFQUFFLGlCQUFTLEVBQUUsZUFBZTs7UUFFbEQ7Y0FDRSxLQUFLLGlCQUFpQixPQUFPLFVBQVUsV0FBVztjQUNsRCxLQUFLLGlCQUFpQixPQUFPO1FBQy9CO2NBQ0UsS0FBSyxpQkFBaUIsT0FBTztjQUM3QixLQUFLLGlCQUFpQixPQUFPO1FBQ3ZCLFFBQVIsT0FBVyx5QkFBeUI7UUFDNUIsUUFBUixVQUFZLEtBQUs7UUFFakIsS0FBSyxlQUFlLGtCQUFtQjtRQUN2QyxLQUFLLGVBQWUsbUJBQW1CO1FBQ3ZDLE9BQU87Ozs7UUFJUCxhQUFhLE1BQUssSUFBSSxLQUFLLFFBQVEsd0JBQXdCLFNBQVMsS0FBSyxRQUFRO1FBQ2pGLE9BQVMsT0FBTyxXQUFXO1FBQzNCLEdBQUcsVUFBVSxNQUFLLFVBQVU7UUFDNUIsT0FBUyxNQUFNLEtBQUssS0FBSztRQUN6QixHQUFHLGNBQWMsS0FBSztRQUN0QixRQUFTLFFBQVEsSUFBSSxFQUFFLElBQUksS0FBSyxRQUFRLFFBQVM7O1FBQ2pELGlCQUFVLE9BQU0sTUFBSyxhQUFXOzttQkFBUyxPQUFPLE9BQU8sS0FBSyxLQUFLLFdBQVUsR0FBRyxFQUFFLEtBQUssWUFBWSxNQUFNLE1BQU0sTUFBTSxXQUFXLFdBQVcsS0FBSzs7UUFFOUk7UUFDQSxpQkFBUTs7bUJBQU0sUUFBUSxLQUFLOztRQUMzQixLQUFLLEdBQUcsa0JBQWtCO2NBRXhCLEtBQUs7UUFDUCxPQUFPO2NBQ0wsS0FBSyxrQkFBa0IsS0FBSyxJQUFJLE1BQU0sRUFBRSxNQUFNLEVBQUUsS0FBSztjQUNyRCxLQUFLLGtCQUFrQixLQUFLLElBQUksTUFBTSxFQUFFLE1BQU0sRUFBRSxLQUFLO2NBQ3JELEtBQUssa0JBQWtCLEtBQUssSUFBSSxNQUFNLEVBQUUsTUFBTSxFQUFFLEtBQUs7Y0FDckQsS0FBSyxrQkFBa0IsS0FBSyxJQUFJLE1BQU0sRUFBRSxNQUFNLEVBQUUsS0FBSztjQUNyRCxLQUFLLGtCQUFrQixLQUFLLElBQUksTUFBTSxFQUFFLE1BQU0sRUFBRSxLQUFLLE1BQU0sTUFBTTtjQUNqRSxLQUFLLGtCQUFrQixLQUFLLElBQUksTUFBTSxFQUFFLE1BQU0sRUFBRSxLQUFLLFNBQVMsTUFBTSxLQUFLLEtBQUs7UUFDeEUsUUFBUixVQUFZLElBQUksUUFBUSxLQUFLLFVBQVUsSUFBSSxRQUFRLEtBQUssbUJBQW1CLElBQUksUUFBUSxLQUFLO1FBRTVGO2NBQ0UsS0FBSyxpQkFBaUIsT0FBTztjQUM3QixLQUFLLGtCQUFrQixLQUFLLElBQUksTUFBTSxFQUFFLE1BQU0sRUFBRSxLQUFLO1FBQy9DLFFBQVIsVUFBWSxJQUFJLFFBQVEsS0FBSztRQUU3QixLQUFLLGVBQWUsa0JBQWtCO1FBQ3RDLE9BQU87Ozs7UUFJUCxhQUFhLE1BQUssSUFBSSxLQUFLLFFBQVEsd0JBQXdCLFNBQVMsS0FBSyxRQUFRO1FBQ2pGLE9BQVMsT0FBTyxXQUFXO1FBQzNCLEdBQUcsVUFBVSxNQUFLLFVBQVU7UUFDNUIsT0FBUyxNQUFNLEtBQUssS0FBSztRQUN6QixHQUFHLGNBQWMsS0FBSztRQUN0QixRQUFTLFFBQVEsSUFBSSxFQUFFLElBQUksS0FBSyxRQUFRLFFBQVM7O1FBQ2pELGlCQUFVLE9BQU0sTUFBSyxhQUFXOzttQkFBUyxPQUFPLE9BQU8sS0FBSyxLQUFLLFdBQVUsR0FBRyxFQUFFLEtBQUssWUFBWSxNQUFNLE1BQU0sTUFBTSxXQUFXLFdBQVcsS0FBSzs7UUFFOUk7UUFDQSxpQkFBUSxNQUFLOzttQkFBUSxLQUFLLE1BQU0sS0FBSzs7UUFDckMsS0FBSyxHQUFHLG1CQUFtQjtjQUV6QixLQUFLLGlCQUFpQixLQUFLO2NBQzNCLEtBQUssaUJBQWlCLEtBQUs7Y0FDM0IsS0FBSyxpQkFBaUIsS0FBSyxrQ0FBa0MsUUFBUTtjQUNyRSxLQUFLLGlCQUFpQixLQUFLLE9BQU8sT0FBTztjQUN6QyxLQUFLLGlCQUFpQixLQUFLO2NBQzNCLEtBQUs7UUFDUCxPQUFPO2NBRUwsS0FBSyxZQUFZLEdBQUcsS0FBSyxLQUFLLE9BQU8sWUFBWSxnQkFBZ0IsUUFBUTtjQUN6RSxLQUFLLFlBQVksR0FBRyxLQUFLLEtBQUssT0FBTyxLQUFLO2NBQzFDLEtBQUssWUFBWSxHQUFHLEtBQUssS0FBSyxPQUFPLFFBQVE7Y0FDN0MsS0FBSyxZQUFZLEdBQUcsS0FBSyxLQUFLLE9BQU8sUUFBUTtjQUM3QyxLQUFLLFlBQVksR0FBRyxJQUFJLEtBQUs7Y0FDN0IsS0FBSyxZQUFZLEdBQUcsSUFBSSxLQUFLLE9BQU8sTUFBTTtRQUV2QyxRQUFMLE9BQ0ssV0FBVyxLQUFLLE9BQU8sS0FBSyxzQkFBc0IsTUFBTSxRQUN4RCxRQUFXLEtBQUssTUFBTSxNQUFNLFFBQzVCLGlCQUFpQixLQUFLLE9BQU8sT0FBTyxRQUNwQyxVQUFXLEtBQUssT0FBTyxPQUFPLFFBQzlCLE9BQVcsS0FBSyxPQUFPLE9BQU8sUUFDOUIsTUFBVyxLQUFLLE9BQU8sT0FBTztRQUduQyxLQUFLLGVBQWUsbUJBQW1CO1FBQ3ZDLE9BQU87Ozs7UUFJUCxNQUFNLEtBQUssUUFBUTtRQUNuQixrQkFBUyxTQUFRLE1BQUs7Ozs7WUFDbEIsSUFBSSxNQUFNLEtBQUssT0FBTztZQUN0QixHQUFHLGNBQWMsRUFBRSxRQUFRLGNBQUs7O3VCQUFNLEtBQUssVUFBVTtlQUFHLEtBQUssUUFBUTttQkFDckUsR0FBRyxXQUFXLEVBQUUsS0FBSzs7UUFDekIsbUJBQVU7O29CQUFZLEtBQUssT0FBTyxTQUFTLEtBQUssT0FBTyxRQUFROztRQUMvRCxNQUFNLFFBQVEsTUFBTSxPQUFPLGNBQWMsS0FBSyxlQUFlLFlBQVk7UUFDekUsTUFBTSxRQUFRLE9BQU8sS0FBSyxRQUFRLE9BQU8sdUNBQXVDLFNBQVMsS0FBSyxPQUFPLEtBQUs7UUFDMUcsTUFBTSxRQUFRLE9BQU8sS0FBSyxrQkFBa0IsS0FBSyxPQUFPLE9BQU8sS0FBSyxTQUFTLFFBQVE7UUFDckYsR0FBRyxjQUFjLE1BQU0sS0FBSyxJQUFJLGFBQWE7UUFFN0MsT0FBTyxTQUFTLEtBQUs7UUFDTSxRQUEzQixLQUFLLGNBQUs7O21CQUFNLEVBQUU7WUFBWSxRQUFRO1FBQ3hCLFFBQWQsS0FBSyxHQUFHLE1BQVE7UUFDRixRQUFkLEtBQUssR0FBRyxNQUFRO1FBQ0YsUUFBZCxLQUFLLEdBQUcsS0FBUTtRQUNGLFFBQWQsS0FBSyxHQUFHLEtBQVEsTUFBTSxLQUFLLElBQUk7UUFDTSxRQUFyQyxTQUFTLEtBQUssTUFBTSxLQUFLLElBQUk7Ozs7UUFJN0IsVUFBVSxLQUFLLFFBQVE7UUFDdkIsT0FBVSxLQUFLLFFBQVE7UUFDdkIsTUFBVSxNQUFNLEtBQUssS0FBSyxTQUFTLE9BQU87UUFDMUMsR0FBRyxVQUFVLEtBQUksVUFBVTthQUN2QixNQUFRLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRTs7WUFBdEIsS0FBTSxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUU7WUFDeEIsSUFBSSxNQUFNLEtBQUssT0FBTztZQUN0QixHQUFHLGNBQWMsRUFBRSxLQUFLLFdBQVUsS0FBSyxPQUFPLFNBQVMsZ0JBQWdCLFNBQVE7WUFDL0UsR0FBRyxXQUFXLEVBQUUsRUFBRTs7UUFDdEIsR0FBRyxjQUFjLE1BQU0sS0FBSyxXQUFXLFFBQVEsWUFBWSxLQUFLLFdBQVUsSUFBSSxRQUFRLElBQUksVUFBVSxJQUFJLElBQUk7UUFDNUcsR0FBRyxjQUFjLE1BQU0sS0FBSyxRQUFRLGtCQUFrQixLQUFLLFdBQVUsSUFBSSxVQUFVLFVBQVUsSUFBSSxJQUFJO1FBRXJHO1FBQ0EsT0FDSSxxQkFBYTs7bUJBQVEsUUFBUSxTQUFRLE9BQU8sU0FBUyxHQUFHLEVBQUUsSUFBSTtVQUM5RCxlQUFPLEtBQUksS0FBSTs7WUFBUSxLQUFLLE1BQU0sSUFBSTttQkFBUSxRQUFRLFFBQVE7O1FBRWxFLGFBQWEsTUFBSyxJQUFJLEtBQUssUUFBUSwyQkFBMkIsU0FBUyxLQUFLLFFBQVEsUUFBUSxNQUFNO1FBQzdFLFFBQXJCLE9BQU87UUFDUCxPQUFPLFdBQVUsSUFBSSxFQUFFLElBQUksS0FBSyxRQUFRO1FBQ0csUUFBM0MsT0FBTyxjQUFjLGNBQUs7O21CQUFNLEVBQUU7WUFBWSxJQUFJO1FBQ3BCLFFBQTlCLE9BQU8sY0FBYyxHQUFHLE1BQVE7Y0FFOUIsT0FBTyxjQUFjO1FBQ2xCLFFBQUwsT0FBUyxhQUFhLFVBQVU7UUFDaEMsT0FBTzs7OztRQUlQLE9BQU8sS0FBSyxRQUFRO1FBQ3BCLE1BQU8sTUFBTSxLQUFLLEtBQUssU0FBUyxPQUFPO1FBQ3ZDLEdBQUcsVUFBVSxLQUFJLFVBQVU7UUFDM0IsT0FBTyxNQUFNLEtBQUssSUFBSTtRQUN0QixPQUFPLEdBQUcsYUFBYSxXQUFXLFdBQVcsTUFBTTtRQUNuRCxHQUFHLGNBQWMsS0FBSyxLQUFLLE1BQU0sRUFBRSxHQUFHLEtBQUssUUFBUTtRQUNuRCxNQUFNLEdBQUcsU0FBUyxNQUFNO1FBQ3hCLEdBQUcsZUFBZSxLQUFLLEtBQUssS0FBSztRQUVqQztRQUNBLGlCQUFROzttQkFBUyxJQUFJLEtBQUs7O1FBQzFCLEtBQUssR0FBRyxtQkFBbUI7UUFDM0IscUJBQVc7O1lBQ1AsSUFBSSxTQUFTO1lBQ2IsYUFBYSxNQUFLLElBQUksS0FBSyxRQUFRLHdCQUF3QixTQUFTLEtBQUssT0FBTztZQUNoRixPQUFPLFdBQVUsSUFBSSxFQUFFLElBQUksS0FBSyxRQUFRO1lBQ3hDLE9BQU87WUFDUCxPQUFPO21CQUNQLElBQUk7O1FBRStCLFFBQXZDLFVBQVMsS0FBSyxLQUFLLElBQUksT0FBbUI7UUFDSCxRQUF2QyxVQUFTLEtBQUssS0FBSyxJQUFJLE1BQUk7UUFDWSxRQUF2QyxVQUFTLEtBQUssaUJBQWlCLElBQUk7UUFDSSxRQUF2QztRQUNBLEtBQUssZUFBZSxtQkFBbUI7UUFFdkMsV0FBVyxJQUFJO2VBQ1IsU0FBUztRQUNoQixJQUFJLFFBQVEsSUFBSSxrQkFBa0I7UUFDbEMsSUFBSSxRQUFRLElBQUksbUJBQW1CLEtBQUssT0FBTyxLQUFLO1FBQ3BELFNBQVM7UUFDVCxhQUFhLE1BQUssSUFBSSxLQUFLLFFBQVEsd0JBQXdCLFNBQVMsS0FBSyxRQUFRLEtBQUssS0FBSyxJQUFJO2NBQzdGLE9BQU8sVUFBVSxLQUFLLFdBQVUsSUFBSSxFQUFFLElBQUksS0FBSyxRQUFRO2NBQ3ZELE9BQU8sVUFBVSxLQUFLLFdBQVUsSUFBSSxFQUFFLElBQUksS0FBSyxRQUFRO1FBQ3pELE9BQU87UUFDZ0MsUUFBdkMsU0FBUyxNQUFNLEtBQUssY0FBSzs7bUJBQU0sRUFBRTtZQUFTLE9BQU87UUFDakQsT0FBTztRQUNQLFNBQVMsTUFBTTtlQUNSLFNBQVM7UUFFaEIsVUFBVSxLQUFLLFFBQVE7UUFDdkIsR0FBRyxjQUFjLE1BQU0sS0FBSyxRQUFRLFVBQVUsS0FBSyxXQUFVLElBQUksRUFBRSxVQUFVLEtBQUssSUFBSTtRQUN0RixHQUFHLGNBQWMsTUFBTSxLQUFLLElBQUksZUFBZTtRQUMvQztRQUNBLGlCQUFROzttQkFBWSxLQUFLLEtBQUs7O1FBQzlCLEtBQUssR0FBRyxlQUFlO1FBQ3ZCLFNBQVM7UUFDVCxhQUFhLE1BQUssSUFBSSxLQUFLLFFBQVEsd0JBQXdCLFNBQVMsS0FBSyxRQUFRLFFBQVEsUUFBUSxLQUFLLEtBQUssSUFBSTtjQUM3RyxPQUFPLFVBQVUsS0FBSyxXQUFVLElBQUksRUFBRSxJQUFJLEtBQUssUUFBUTtRQUN6RCxPQUFPO1FBQ1AsS0FBSyxlQUFlLGVBQWU7UUFDOUIsUUFBTCxNQUFRO1FBQytCLFFBQXZDLFNBQVMsTUFBTSxLQUFLLGNBQUs7O21CQUFNLEVBQUU7WUFBUyxPQUFPO1FBQ2pELE9BQU87UUFDUCxTQUFTLE1BQU07ZUFDUixTQUFTO1FBQ2hCLElBQUksUUFBUSxJQUFJOzs7O1FBSWhCLFVBQVUsS0FBSyxRQUFRO1FBQ3ZCLEdBQUcsY0FBYyxNQUFNLEtBQUssUUFBUSxXQUFXLEtBQUssV0FBVSxJQUFJLEdBQUcsVUFBVSxNQUFNLElBQUk7UUFDekY7UUFDQSxZQUFZO1FBQ1osT0FDSSxxQkFBYTs7bUJBQVEsUUFBUSxTQUFRLE9BQU8sU0FBUyxHQUFHLEVBQUUsSUFBSTtVQUM5RCxlQUFPLEtBQUksS0FBSTs7WUFBUSxLQUFLLE1BQU0sSUFBSSxHQUFHO21CQUFRLFFBQVEsUUFBUTs7UUFFckUsYUFBYSxNQUFLLElBQUksS0FBSyxRQUFRLHdCQUF3QixTQUFTLFFBQVEsTUFBTSxJQUFJLFFBQVE7Y0FDNUYsT0FBTyxTQUFTLE1BQU0sVUFBVTtRQUNmLFFBQW5CLE9BQXVCLEVBQUU7UUFDTixRQUFuQixPQUFPLFVBQWM7UUFDRixRQUFuQixPQUFPLFlBQWM7UUFDRixRQUFuQixPQUFPLFFBQWMsU0FBUyxXQUFXO1FBQ3pDLE9BQU87UUFFUCxhQUFhLE1BQUssSUFBSSxLQUFLLFFBQVEsd0JBQXdCLFNBQVMsUUFBUSxNQUFNLElBQUksUUFBUTtRQUM5RixZQUFZO2NBQ1YsT0FBTyxTQUFTLE1BQU0sVUFBVTtRQUNmLFFBQW5CLG1CQUFzQixFQUFFO1FBQ0wsU0FBbkIsT0FBTyxtQkFBYztRQUNGLFFBQW5CLE9BQU8sUUFBYyxTQUFTLFdBQVc7UUFDekMsT0FBTztRQUVQLE9BQU8sS0FBSyxRQUFRO1FBQ3BCLE9BQU8sTUFBTSxLQUFLLEtBQUssU0FBUyxPQUFPO1FBQ3ZDLEdBQUcsVUFBVSxNQUFLLFVBQVU7UUFDNUIsa0JBQVMsU0FBUTs7WUFDYixJQUFJLE1BQU0sS0FBSyxRQUFRO1lBQ3ZCLEdBQUcsY0FBYyxFQUFFO21CQUNuQixHQUFHLFdBQVcsRUFBRSxLQUFLOztRQUN6QixNQUFNLE1BQU87UUFDYixNQUFNLE9BQU87UUFDYixHQUFHLGNBQWMsTUFBTSxLQUFLLFFBQVEsV0FBVyxLQUFLLFdBQVUsSUFBSSxHQUFHLFVBQVUsTUFBUSxJQUFJO1FBQzNGLEdBQUcsY0FBYyxNQUFNLEtBQUssUUFBUSxXQUFXLEtBQUssV0FBVSxJQUFJLEdBQUcsVUFBVSxPQUFRLElBQUk7UUFDM0YsR0FBRyxjQUFjLE1BQU0sS0FBSyxRQUFRLFdBQVcsS0FBSyxXQUFVLElBQUksR0FBRyxVQUFVLFFBQVEsSUFBSTtRQUMzRixRQUFRLElBQUksSUFBSSxJQUFJLEdBQUc7UUFFdkIsYUFBYSxNQUFLLElBQUksS0FBSyxRQUFRLHdCQUF3QixTQUFTLEtBQUssUUFBUSxRQUFRLG9CQUFXOzs7OytCQUFRLEtBQUs7O1FBQzdGLFFBQXBCLE9BQU8sU0FBUyxLQUFNLElBQUksR0FBRyxJQUFJLEtBQUssUUFBUTtRQUMxQixRQUFwQixPQUFPLFNBQVMsS0FBTSxJQUFJLEdBQUcsSUFBSSxLQUFLLFFBQVE7UUFFOUMsWUFBWTtRQUNaLGFBQWEsTUFBSyxJQUFJLEtBQUssUUFBUSx3QkFBd0IsU0FBUyxLQUFLLFFBQVEsUUFBUTs7O1dBQWlCLE1BQU07UUFDaEgsT0FBTyxXQUFVLElBQUksR0FBRyxJQUFJLEtBQUssUUFBUTtjQUN2QyxPQUFPLFNBQVMsT0FBTyxVQUFVO1FBQ2hCLFFBQW5CLG1CQUFzQixFQUFFO1FBQ0wsUUFBbkIsT0FBTyxZQUFjO1FBQ0YsUUFBbkIsT0FBTyxVQUFjO1FBQ3JCLE9BQU8ifQ==
