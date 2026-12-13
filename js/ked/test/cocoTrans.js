var toExport = {}
var acts, ai, answer, bash, body, dir, done, edit, file, fixture, full, got, grab, grabUpdate, hunks, i, line, lineInfo, msg, msgs, name, one, other, prompt, reader, ref, result, root, server, src, stop, summary, time, tool, two, ups, user, write

import fs from "fs"

import kxk from "../../kxk.js"
let slash = kxk.slash
let util = kxk.util
let post = kxk.post

import cocoTrans from "../util/cocoTrans.js"
import coco from "../util/coco.js"
import harness from "../util/harness.js"


fixture = function ()
{
    return ked.testPath('files/coco/session.jsonl')
}

lineInfo = function (file, needle)
{
    var from, index, text, to

    text = fs.readFileSync(file).toString()
    index = text.indexOf(needle)
    from = text.lastIndexOf('\n',index) + 1
    to = text.indexOf('\n',index)
    return {offset:Buffer.byteLength(text.slice(0,from)),length:Buffer.byteLength(text.slice(from,to))}
}
toExport["cocoTrans"] = async function ()
{
    await section("the project folder of a working directory", async function ()
    {
        compare(cocoTrans.mangle('/home/kodi/s/ked'),'-home-kodi-s-ked')
        compare(cocoTrans.mangle('/a/b.c_d e'),'-a-b-c-d-e')
        compare(cocoTrans.projectDir('/home/kodi/s/ked').endsWith('/.claude/projects/-home-kodi-s-ked'),true)
        dir = util.testDir('cocoTrans-latest')
        fs.rmSync(dir,{recursive:true,force:true})
        fs.mkdirSync(dir,{recursive:true})
        compare(cocoTrans.latest(dir),undefined)
        var list = ['old.jsonl','new.jsonl','note.txt']
        for (i = 0; i < list.length; i++)
        {
            name = list[i]
            file = slash.path(dir,name)
            fs.writeFileSync(file,'{}\n')
            time = new Date(Date.now() - (10 - i) * 1000)
            fs.utimesSync(file,time,time)
        }
        compare(cocoTrans.latest(dir),slash.path(dir,'new.jsonl'))
        compare(cocoTrans.latest(slash.path(dir,'missing')),undefined)
        fs.rmSync(dir,{recursive:true,force:true})
    })
    await section("titles", async function ()
    {
        compare(cocoTrans.title('one line'),'one line')
        compare(cocoTrans.title('\n\n  first  \nsecond'),'first')
        compare(cocoTrans.title(''),'')
        compare(cocoTrans.title(5),'')
        compare(cocoTrans.toolTitle('Edit',{file_path:'/p/a.kode'}),'a.kode')
        compare(cocoTrans.toolTitle('Bash',{description:'list',command:'ls'}),'list')
        compare(cocoTrans.toolTitle('Bash',{command:'ls -la\nmore'}),'ls -la')
        compare(cocoTrans.toolTitle('Grep',{pattern:'foo'}),'foo')
        compare(cocoTrans.toolTitle('ToolSearch',{query:'x'}),'ToolSearch')
        compare(cocoTrans.toolTitle('Bash'),'Bash')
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
        msg = cocoTrans.turnOf(user('hello\nworld'),ref)
        compare(msg.text,'hello')
        compare(msg.type,'task')
        compare(msg.time,Date.parse('2026-12-11T05:00:00.000Z'))
        compare(msg.ref,{file:'f',offset:5,length:7,kind:'prompt'})
        compare(cocoTrans.turnOf(user('what is this?'),ref).type,'ask')
        compare(cocoTrans.turnOf(user('do it. why not?\nok'),ref).type,'ask')
        compare(cocoTrans.isQuestion('how does this work?'),true)
        compare(cocoTrans.isQuestion('first. is it done? yes'),true)
        compare(cocoTrans.isQuestion('what (really)?'),true)
        compare(cocoTrans.isQuestion('why??'),true)
        compare(cocoTrans.isQuestion("a '?' is no question"),false)
        compare(cocoTrans.isQuestion('use ? here'),false)
        compare(cocoTrans.isQuestion('a ? b : c'),false)
        compare(cocoTrans.isQuestion('open a.com/x?y=1 now'),false)
        compare(cocoTrans.isQuestion('x = a?.b'),false)
        compare(cocoTrans.isQuestion('the `a ok?` call'),false)
        compare(cocoTrans.isQuestion('see\n```\nok?\n```\ndone'),false)
        compare(cocoTrans.isQuestion(''),false)
        compare(cocoTrans.turnOf(user([{type:'text',text:'as list'}]),ref).text,'as list')
        compare(cocoTrans.turnOf(user('<system-reminder>x</system-reminder>'),ref),null)
        compare(cocoTrans.turnOf(user('\n\n<pasted_content id="1">\nfirst line\nsecond\n</pasted_content id="1">'),ref).text,'first line')
        compare(cocoTrans.turnOf(user([{type:'text',text:'[Request interrupted by user]'}]),ref),null)
        compare(cocoTrans.turnOf(user('x',{isMeta:true}),ref),null)
        compare(cocoTrans.turnOf(user('   '),ref),null)
        compare(cocoTrans.turnOf(user([{type:'tool_result',tool_use_id:'t',content:'r'}]),ref),null)
        msg = cocoTrans.turnOf(ai({type:'text',text:'Answer.\nMore'}),ref)
        compare(msg.text,'Answer.')
        compare(msg.type,'answer')
        msg = cocoTrans.turnOf(ai({type:'tool_use',id:'t1',name:'Edit',input:{file_path:'/a/b.kode'}}),ref)
        compare(msg.text,'b.kode')
        compare(msg.type,'edit')
        compare(msg.ref,{file:'f',offset:5,length:7,kind:'tool',id:'t1'})
        tool = function (name)
        {
            return cocoTrans.turnOf(ai({type:'tool_use',id:'t',name:name,input:{}}),ref).type
        }
        compare(tool('Read'),'read')
        compare(tool('Write'),'write')
        compare(tool('MultiEdit'),'edit')
        compare(tool('NotebookEdit'),'edit')
        compare(tool('Bash'),'tool')
        compare(tool('Grep'),'tool')
        compare(cocoTrans.turnOf(ai({type:'thinking',thinking:'x'}),ref),null)
        compare(cocoTrans.turnOf(ai({type:'text',text:' '}),ref),null)
        compare(cocoTrans.turnOf(ai({type:'tool_use',id:'t',name:'mcp__ked__sendKeys',input:{}}),ref),null)
        compare(cocoTrans.turnOf(ai({type:'text',text:'x'},{isSidechain:true}),ref),null)
        compare(cocoTrans.turnOf({type:'permission-mode'},ref),null)
        compare(cocoTrans.turnOf(null,ref),null)
        compare(cocoTrans.turnOf({type:'assistant',message:{content:'str'}},ref),null)
    })
    await section("a transcript is read from the start", async function ()
    {
        file = fixture()
        reader = new cocoTrans(file,0)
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
        reader = new cocoTrans(file,0)
        msgs = reader.read()
        body = function (i)
        {
            return cocoTrans.bodyOf(msgs[i].ref)
        }
        compare(body(0),'first prompt\nsecond line')
        compare(body(1),'ls -la\n\nfile1\nfile2')
        compare(body(3),'All done.\n\nMore detail below.')
        compare(body(4),'prompt as a list')
        compare(body(5),'/p/long/path/name.kode')
        compare(cocoTrans.bodyOf(undefined),'')
        compare(cocoTrans.bodyOf({file:'/nope/none',offset:0,length:5}),'')
        compare(cocoTrans.bodyOf({file:file,offset:0,length:5}),'')
        compare(cocoTrans.bodyOf({file:file,offset:-1,length:5}),'')
        compare(cocoTrans.bodyOf({file:5,offset:0,length:5}),'')
    })
    await section("the language of every part of a body", async function ()
    {
        compare(cocoTrans.langOf('/a/b.kode'),'kode')
        compare(cocoTrans.langOf('/a/b.js'),'js')
        compare(cocoTrans.langOf('/a/b.sh'),'sh')
        compare(cocoTrans.langOf('/a/b.xyz'),'txt')
        compare(cocoTrans.langOf('/a/Makefile'),'txt')
        compare(cocoTrans.langOf(undefined),'txt')
        compare(cocoTrans.langOf('/a.b/c'),'txt')
        compare(cocoTrans.resultLang('cat kode/ked/a.kode','x = 1'),'kode')
        compare(cocoTrans.resultLang('cd ~/s && head -20 js/a.js | wc','x'),'js')
        compare(cocoTrans.resultLang('sed -n 1,5p a.noon','x'),'noon')
        compare(cocoTrans.resultLang('cat a.txt','x'),'txt')
        compare(cocoTrans.resultLang('ls a.kode','a.kode'),'txt')
        compare(cocoTrans.resultLang('grep -n x a.kode','1:x'),'txt')
        compare(cocoTrans.resultLang('curl -s http://x/y','{"a":1}'),'json')
        compare(cocoTrans.resultLang('echo','[1 2'),'txt')
        compare(cocoTrans.resultLang('echo',''),'txt')
        compare(cocoTrans.resultLang(undefined,undefined),'txt')
        ref = function (i)
        {
            return new cocoTrans(fixture(),0).read()[i].ref
        }
        compare(cocoTrans.partsOf(ref(0)),[{text:'first prompt\nsecond line',ext:'md'}])
        compare(cocoTrans.partsOf(ref(1)),[{text:'ls -la',ext:'sh'},{text:'file1\nfile2',ext:'txt'}])
        compare(cocoTrans.partsOf(ref(2)),[{text:'/p/a.kode',ext:'txt'},{text:'x',ext:'kode'},{text:'y',ext:'kode'}])
        compare(cocoTrans.partsOf(ref(3)),[{text:'All done.\n\nMore detail below.',ext:'md'}])
        compare(cocoTrans.partsOf(ref(5)),[{text:'/p/long/path/name.kode',ext:'txt'}])
        compare(cocoTrans.partsOf(undefined),[])
        tool = function (name, input)
        {
            return cocoTrans.toolParts(name,input,'')
        }
        compare(tool('Write',{file_path:'/a/b.py',content:'print(1)'}),[{text:'/a/b.py',ext:'txt'},{text:'print(1)',ext:'py'}])
        compare(tool('Grep',{pattern:'x'}),[{text:JSON.stringify({pattern:'x'},null,2),ext:'json'}])
        compare(tool('Bash',{command:'ls'}),[{text:'ls',ext:'sh'}])
        compare(tool('Bash',{}),[])
    })
    await section("a growing transcript is read in pieces", async function ()
    {
        file = util.testFile('cocoTrans/grow.jsonl')
        full = fs.readFileSync(fixture()).toString().split('\n')
        fs.writeFileSync(file,'')
        reader = new cocoTrans(file)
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
        compare(cocoTrans.bodyOf(msgs[0].ref),'ls -la')
        fs.appendFileSync(file,full[5] + '\n')
        compare(reader.read(),[])
        compare((msgs[0].ref.resOffset != null),true)
        compare(cocoTrans.bodyOf(msgs[0].ref),'ls -la\n\nfile1\nfile2')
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
        root = util.testDir('cocoTrans-delta')
        src = slash.path(root,'a.kode')
        fs.writeFileSync(src,'a\nB\nc\n')
        file = util.testFile('cocoTrans/delta.jsonl')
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
        msgs = new cocoTrans(file,0).read()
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
        compare(new cocoTrans(file,0).read().map(function (m)
        {
            return m.type
        }),['task','edit','delta','task','answer'])
        write([prompt('nothing'),answer('ok'),done])
        compare(new cocoTrans(file,0).read().map(function (m)
        {
            return m.type
        }),['task','answer'])
        write([prompt('same'),edit('t1'),result('t1',{filePath:src,structuredPatch:[],originalFile:'a\nB\nc\n'}),answer('ok'),done])
        compare(new cocoTrans(file,0).read().map(function (m)
        {
            return m.type
        }),['task','edit','answer'])
        fs.writeFileSync(src,'a\nB\nc\nD\n')
        one = [{oldStart:1,oldLines:3,newStart:1,newLines:3,lines:[' a','-b','+B',' c']}]
        two = [{oldStart:3,oldLines:2,newStart:3,newLines:2,lines:[' c','-d','+D']}]
        write([prompt('twice'),edit('t1'),result('t1',{filePath:src,structuredPatch:one}),edit('t2'),result('t2',{filePath:src,structuredPatch:two}),answer('ok'),done])
        reader = new cocoTrans(file,0)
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
        reader = new cocoTrans(file,0)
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
        reader = new cocoTrans(file,0)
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
        reader = new cocoTrans(file,0)
        reader.read()
        compare(reader.takeUpdates(),[{turn:'start'},{turn:'end'}])
        stop = {type:'user',timestamp:time,cwd:root,message:{content:[{type:'text',text:'[Request interrupted by user]'}]}}
        summary = {type:'user',timestamp:time,cwd:root,isCompactSummary:true,message:{content:'This session is being continued'}}
        write([prompt('stopped'),bash('b1'),stop,summary,prompt('again')])
        reader = new cocoTrans(file,0)
        compare(reader.read().map(function (m)
        {
            return m.type
        }),['task','tool','task','task'])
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
        reader = new cocoTrans(file,0)
        reader.read()
        compare(acts(reader),['tool Bash','null null','edit Edit','edit Edit','edit Edit','null null'])
        write([prompt('parallel'),bash('b1'),edit('t1'),result('t1'),result('b1'),done])
        reader = new cocoTrans(file,0)
        reader.read()
        compare(acts(reader),['tool Bash','edit Edit','tool Bash','null null'])
        write([prompt('two files'),edit('t1'),edit('t2',slash.path(root,'b.kode')),edit('t3'),done])
        compare(new cocoTrans(file,0).read().map(function (m)
        {
            return m.text
        }),['two files','a.kode','b.kode','a.kode'])
        write([prompt('failed'),edit('t1'),result('t1'),edit('t2'),result('t2'),done])
        reader = new cocoTrans(file,0)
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
        file = util.testFile('cocoTrans/end.jsonl')
        fs.copyFileSync(fixture(),file)
        reader = new cocoTrans(file)
        compare(reader.pos,fs.statSync(file).size)
        compare(reader.read(),[])
        fs.appendFileSync(file,fs.readFileSync(fixture()).toString().split('\n')[2] + '\n')
        compare(reader.read().map(function (m)
        {
            return m.text
        }),['first prompt'])
        reader = new cocoTrans(file,10)
        compare(reader.pos,10)
        reader = new cocoTrans(slash.path(util.testDir('cocoTrans'),'missing.jsonl'))
        compare(reader.pos,0)
        compare(reader.read(),[])
    })
    await section("coco follows the transcript of its claude", async function ()
    {
        dir = util.testDir('cocoTrans-follow')
        fs.rmSync(dir,{recursive:true,force:true})
        fs.mkdirSync(dir,{recursive:true})
        file = slash.path(dir,'session.jsonl')
        full = fs.readFileSync(fixture()).toString().split('\n')
        got = []
        grab = function (text, opt)
        {
            return got.push([text,opt.type,(opt.ref != null ? opt.ref.file : undefined)])
        }
        post.on('nutshell.message',grab)
        ups = []
        grabUpdate = function (u)
        {
            var _351_46_

            if (u.update || u.turn)
            {
                return ups.push(((_351_46_=u.update) != null ? _351_46_ : u.turn))
            }
        }
        post.on('nutshell.update',grabUpdate)
        server = new coco({dir:util.testDir('cocoTrans-coco')})
        compare(server.feeding(),false)
        server.pollFeed()
        compare(got,[])
        server.feedDir = dir
        server.pollFeed()
        compare(server.feeding(),false)
        fs.writeFileSync(file,full.slice(0,3).join('\n') + '\n')
        server.pollFeed()
        compare(server.feeding(),true)
        compare(got,[])
        fs.appendFileSync(file,full.slice(3,6).join('\n') + '\n')
        server.pollFeed()
        compare(got.map(function (g)
        {
            return g[0]
        }),['list files'])
        compare(ups,['toolu_1'])
        other = slash.path(dir,'next.jsonl')
        fs.writeFileSync(other,full[2] + '\n')
        time = new Date(Date.now() + 5000)
        fs.utimesSync(other,time,time)
        server.pollFeed()
        compare(got.map(function (g)
        {
            return g[0]
        }),['list files','first prompt'])
        compare(got.slice(-1)[0][2],other)
        server.pollFeed()
        compare(got.length,2)
        server.unfollow()
        compare(server.feeding(),false)
        compare(ups.slice(-1)[0],'end')
        fs.appendFileSync(other,full[2] + '\n')
        server.pollFeed()
        compare(got.length,2)
        server.follow('/x/y')
        compare(server.feedDir,cocoTrans.projectDir('/x/y'))
        server.unfollow()
        server = new coco({dir:util.testDir('cocoTrans-coco'),folders:['/x/z'],kitty:{prompt:(async function ()
        {
            return true
        })}})
        await server.onPrompt('hi',{startTurn:true})
        compare(server.feedDir,cocoTrans.projectDir('/x/z'))
        server.useClaude({pid:1,cwd:'/x/w'})
        await server.onPrompt('hi',{})
        compare(server.feedDir,cocoTrans.projectDir('/x/w'))
        server.unfollow()
        post.removeListener('nutshell.message',grab)
        post.removeListener('nutshell.update',grabUpdate)
        fs.rmSync(dir,{recursive:true,force:true})
    })
}
toExport["cocoTrans"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jb1RyYW5zLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2NvY29UcmFucy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBSSxTQUFBOztPQUNNLFVBQUE7SUFBTTtJQUFNO0lBQUs7O09BQ1gsZ0JBQVQ7T0FBbUIsV0FBbkI7T0FBd0IsY0FBeEI7OztBQUVQOztXQUFhLElBQUksU0FBUzs7O0FBRTFCLHFCQUFXLE1BQUs7Ozs7SUFDWixPQUFRLEdBQUcsYUFBYSxNQUFNO0lBQzlCLFFBQVEsS0FBSyxRQUFRO0lBQ3JCLE9BQVEsS0FBSyxZQUFZLEtBQUssU0FBUztJQUN2QyxLQUFRLEtBQUssUUFBUSxLQUFLO1lBQzFCLE9BQVEsT0FBTyxXQUFXLEtBQUssTUFBTSxFQUFFLE9BQ3ZDLE9BQVEsT0FBTyxXQUFXLEtBQUssTUFBTSxLQUFLOzs7Ozs7UUFNRCxRQUFyQyxVQUFVLE9BQU8sb0JBQXNCO1FBQ0YsUUFBckMsVUFBVSxPQUFPLGNBQXNCO1FBQ2lELFFBQXhGLFVBQVUsV0FBVyxvQkFBb0IsU0FBUyxzQ0FBd0M7UUFFMUYsTUFBTSxLQUFLLFFBQVE7UUFDbkIsR0FBRyxPQUFPLEtBQUksVUFBVSxLQUFLLE1BQU07UUFDbkMsR0FBRyxVQUFVLEtBQUksVUFBVTtRQUNMLFFBQXRCLFVBQVUsT0FBTyxLQUFPO29CQUNULFlBQVksWUFBWTthQUE5Qjs7WUFBTDtZQUNBLE9BQU8sTUFBTSxLQUFLLElBQUk7WUFDdEIsR0FBRyxjQUFjLEtBQUs7WUFDdEIsV0FBVyxLQUFLLEtBQUssU0FBTyxLQUFHLEtBQUc7WUFDbEMsR0FBRyxXQUFXLEtBQUssS0FBSzs7UUFDTixRQUF0QixVQUFVLE9BQU8sS0FBTyxNQUFNLEtBQUssSUFBSTtRQUNLLFFBQTVDLFVBQVUsT0FBTyxNQUFNLEtBQUssSUFBSSxZQUFjO1FBQzlDLEdBQUcsT0FBTyxLQUFJLFVBQVUsS0FBSyxNQUFNOzs7O1FBS0ssUUFBeEMsVUFBVSxNQUFNLFlBQTBCO1FBQ0QsUUFBekMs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
