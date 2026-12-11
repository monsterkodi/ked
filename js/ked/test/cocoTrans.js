var toExport = {}
var ai, body, dir, file, fixture, full, got, grab, i, line, lineInfo, msg, msgs, name, other, reader, ref, server, time, tool, user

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
        compare(cocoTrans.toolTitle('Edit',{file_path:'/p/a.kode'}),'tool: Edit a.kode')
        compare(cocoTrans.toolTitle('Bash',{description:'list',command:'ls'}),'tool: Bash list')
        compare(cocoTrans.toolTitle('Bash',{command:'ls -la\nmore'}),'tool: Bash ls -la')
        compare(cocoTrans.toolTitle('Grep',{pattern:'foo'}),'tool: Grep foo')
        compare(cocoTrans.toolTitle('ToolSearch',{query:'x'}),'tool: ToolSearch')
        compare(cocoTrans.toolTitle('Bash'),'tool: Bash')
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
        compare(msg.symbol,'❯')
        compare(msg.level,'info')
        compare(msg.kind,'prompt')
        compare(msg.time,Date.parse('2026-12-11T05:00:00.000Z'))
        compare(msg.ref,{file:'f',offset:5,length:7,kind:'prompt'})
        compare(cocoTrans.turnOf(user([{type:'text',text:'as list'}]),ref).text,'as list')
        compare(cocoTrans.turnOf(user('<system-reminder>x</system-reminder>'),ref),null)
        compare(cocoTrans.turnOf(user('\n\n<pasted_content id="1">\nfirst line\nsecond\n</pasted_content id="1">'),ref).text,'first line')
        compare(cocoTrans.turnOf(user([{type:'text',text:'[Request interrupted by user]'}]),ref),null)
        compare(cocoTrans.turnOf(user('x',{isMeta:true}),ref),null)
        compare(cocoTrans.turnOf(user('   '),ref),null)
        compare(cocoTrans.turnOf(user([{type:'tool_result',tool_use_id:'t',content:'r'}]),ref),null)
        msg = cocoTrans.turnOf(ai({type:'text',text:'Answer.\nMore'}),ref)
        compare(msg.text,'Answer.')
        compare(msg.symbol,'❮')
        compare(msg.kind,'answer')
        msg = cocoTrans.turnOf(ai({type:'tool_use',id:'t1',name:'Edit',input:{file_path:'/a/b.kode'}}),ref)
        compare(msg.text,'tool: Edit b.kode')
        compare(msg.symbol,'⚙')
        compare(msg.kind,'tool')
        compare(msg.ref,{file:'f',offset:5,length:7,kind:'tool',id:'t1'})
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
            return m.kind
        }),['prompt','tool','tool','answer','prompt','tool'])
        compare(msgs.map(function (m)
        {
            return m.text
        }),['first prompt','tool: Bash list files','tool: Edit a.kode','All done.','prompt as a list','tool: Read name.kode'])
        compare(msgs.map(function (m)
        {
            return m.symbol
        }),['❯','⚙','⚙','❮','❯','⚙'])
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
        compare(body(2),'/p/a.kode\n\nx\n\ny\n\nedited\ntwice')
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
        compare(cocoTrans.partsOf(ref(2)),[{text:'/p/a.kode',ext:'txt'},{text:'x',ext:'kode'},{text:'y',ext:'kode'},{text:'edited\ntwice',ext:'txt'}])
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
        }),['tool: Bash list files'])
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
        }),['tool: Edit a.kode'])
        fs.writeFileSync(file,full[2] + '\n')
        compare(reader.read().map(function (m)
        {
            return m.text
        }),['first prompt'])
        fs.rmSync(file,{force:true})
        compare(reader.read(),[])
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
            return got.push([text,opt.kind,opt.symbol,(opt.ref != null ? opt.ref.file : undefined)])
        }
        post.on('nutshell.message',grab)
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
        }),['tool: Bash list files'])
        other = slash.path(dir,'next.jsonl')
        fs.writeFileSync(other,full[2] + '\n')
        time = new Date(Date.now() + 5000)
        fs.utimesSync(other,time,time)
        server.pollFeed()
        compare(got.map(function (g)
        {
            return g[0]
        }),['tool: Bash list files','first prompt'])
        compare(got.slice(-1)[0][3],other)
        server.pollFeed()
        compare(got.length,2)
        server.unfollow()
        compare(server.feeding(),false)
        fs.appendFileSync(other,full[2] + '\n')
        server.pollFeed()
        compare(got.length,2)
        server.follow('/x/y')
        compare(server.feedDir,cocoTrans.projectDir('/x/y'))
        server.unfollow()
        post.removeListener('nutshell.message',grab)
        fs.rmSync(dir,{recursive:true,force:true})
    })
}
toExport["cocoTrans"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jb1RyYW5zLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2NvY29UcmFucy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBSSxTQUFBOztPQUNNLFVBQUE7SUFBTTtJQUFNO0lBQUs7O09BQ1gsZ0JBQVQ7T0FBbUIsV0FBbkI7T0FBd0IsY0FBeEI7OztBQUVQOztXQUFhLElBQUksU0FBUzs7O0FBRTFCLHFCQUFXLE1BQUs7Ozs7SUFDWixPQUFRLEdBQUcsYUFBYSxNQUFNO0lBQzlCLFFBQVEsS0FBSyxRQUFRO0lBQ3JCLE9BQVEsS0FBSyxZQUFZLEtBQUssU0FBUztJQUN2QyxLQUFRLEtBQUssUUFBUSxLQUFLO1lBQzFCLE9BQVEsT0FBTyxXQUFXLEtBQUssTUFBTSxFQUFFLE9BQ3ZDLE9BQVEsT0FBTyxXQUFXLEtBQUssTUFBTSxLQUFLOzs7Ozs7UUFNRCxRQUFyQyxVQUFVLE9BQU8sb0JBQXNCO1FBQ0YsUUFBckMsVUFBVSxPQUFPLGNBQXNCO1FBQ2lELFFBQXhGLFVBQVUsV0FBVyxvQkFBb0IsU0FBUyxzQ0FBd0M7UUFFMUYsTUFBTSxLQUFLLFFBQVE7UUFDbkIsR0FBRyxPQUFPLEtBQUksVUFBVSxLQUFLLE1BQU07UUFDbkMsR0FBRyxVQUFVLEtBQUksVUFBVTtRQUNMLFFBQXRCLFVBQVUsT0FBTyxLQUFPO29CQUNULFlBQVksWUFBWTthQUE5Qjs7WUFBTDtZQUNBLE9BQU8sTUFBTSxLQUFLLElBQUk7WUFDdEIsR0FBRyxjQUFjLEtBQUs7WUFDdEIsV0FBVyxLQUFLLEtBQUssU0FBTyxLQUFHLEtBQUc7WUFDbEMsR0FBRyxXQUFXLEtBQUssS0FBSzs7UUFDTixRQUF0QixVQUFVLE9BQU8sS0FBTyxNQUFNLEtBQUssSUFBSTtRQUNLLFFBQTVDLFVBQVUsT0FBTyxNQUFNLEtBQUssSUFBSSxZQUFjO1FBQzlDLEdBQUcsT0FBTyxLQUFJLFVBQVUsS0FBSyxNQUFNOzs7O1FBS0ssUUFBeEMsVUFBVSxNQUFNLFlBQTBCO1FBQ0QsUUFBekMsVUFBVSxNQUFNLHlCQUEyQjtRQUVILFFBQXhDLFVBQVUsTUFBTSxJQUEwQjtRQUNGLFFBQXhDLFVBQVUsTUFBTSxHQUEwQjtRQUVxQixRQUEvRCxVQUFVLFVBQVUsUUFBUSxVQUFVLGNBQTJCO1FBQ0gsUUFBOUQsVUFBVSxVQUFVLFFBQVEsWUFBWSxPQUFPLFFBQVEsT0FBUztRQUNELFFBQS9ELFVBQVUsVUFBVSxRQUFRLFFBQVEsaUJBQTZCO1FBQ0YsUUFBL0QsVUFBVSxVQUFVLFFBQVEsUUFBUSxRQUE2QjtRQUNGLFFBQS9ELFVBQVUsVUFBVSxjQUFjLE1BQU0sTUFBeUI7UUFDRixRQUEvRCxVQUFVLFVBQVUsUUFBNkM7Ozs7UUFJakUsaUJBQVEsU0FBUTs7bUJBQVUsT0FBTyxRQUFRLEtBQUssT0FBTyxLQUFLLElBQUksVUFBVSwyQkFBMkIsU0FBUyxRQUFRLFlBQVcsZ0JBQUE7O1FBQy9ILGVBQVEsT0FBTTs7bUJBQVksT0FBTyxRQUFRLEtBQUssWUFBWSxLQUFLLElBQUksVUFBVSwyQkFBMkIsU0FBUyxTQUFTLFdBQVUsZ0JBQUE7O1FBQ3BJLE9BQVEsS0FBSyxJQUFJLE9BQU8sRUFBRSxPQUFPO1FBRWpDLE1BQU0sVUFBVSxPQUFPLEtBQUssZ0JBQWdCO1FBQ2pDLFFBQVgsSUFBSSxLQUFTO1FBQ0YsUUFBWCxJQUFJLE9BQVM7UUFDRixRQUFYLElBQUksTUFBUztRQUNGLFFBQVgsSUFBSSxLQUFTO1FBQ0YsUUFBWCxJQUFJLEtBQVMsS0FBSyxNQUFNO1FBQ2IsUUFBWCxJQUFJLEtBQVUsS0FBSyxJQUFJLE9BQU8sRUFBRSxPQUFPLEVBQUUsS0FBSztRQUVrQixRQUFoRSxVQUFVLE9BQU8sT0FBTyxLQUFLLE9BQU8sS0FBSyxhQUFhLEtBQUssS0FBTztRQUNJLFFBQXRFLFVBQVUsT0FBTyxLQUFLLHdDQUF3QyxLQUFVO1FBQ3FDLFFBQTdHLFVBQVUsT0FBTyxLQUFLLDZFQUE2RSxLQUFLLEtBQU87UUFDOUIsUUFBakYsVUFBVSxPQUFPLE9BQU8sS0FBSyxPQUFPLEtBQUssbUNBQW1DLEtBQU87UUFDYixRQUF0RSxVQUFVLE9BQU8sS0FBSyxLQUFLLE9BQU8sT0FBTyxLQUErQjtRQUNGLFFBQXRFLFVBQVUsT0FBTyxLQUFLLE9BQU8sS0FBMkM7UUFDTyxRQUEvRSxVQUFVLE9BQU8sT0FBTyxLQUFLLGNBQWMsWUFBWSxJQUFJLFFBQVEsT0FBTyxLQUFPO1FBRWpGLE1BQU0sVUFBVSxPQUFPLElBQUksS0FBSyxPQUFPLEtBQUssa0JBQWtCO1FBQ25ELFFBQVgsSUFBSSxLQUFTO1FBQ0YsUUFBWCxJQUFJLE9BQVM7UUFDRixRQUFYLElBQUksS0FBUztRQUViLE1BQU0sVUFBVSxPQUFPLElBQUksS0FBSyxXQUFXLEdBQUcsS0FBSyxLQUFLLE9BQU8sT0FBTyxVQUFVLGVBQWU7UUFDcEYsUUFBWCxJQUFJLEtBQVM7UUFDRixRQUFYLElBQUksT0FBUztRQUNGLFFBQVgsSUFBSSxLQUFTO1FBQ0YsUUFBWCxJQUFJLEtBQVUsS0FBSyxJQUFJLE9BQU8sRUFBRSxPQUFPLEVBQUUsS0FBSyxPQUFPLEdBQUc7UUFFOEIsUUFBdEYsVUFBVSxPQUFPLElBQUksS0FBSyxXQUFXLFNBQVMsTUFBTSxLQUFvQztRQUNGLFFBQXRGLFVBQVUsT0FBTyxJQUFJLEtBQUssT0FBTyxLQUFLLE1BQU0sS0FBNEM7UUFDRixRQUF0RixVQUFVLE9BQU8sSUFBSSxLQUFLLFdBQVcsR0FBRyxJQUFJLEtBQUsscUJBQXFCLFdBQVcsS0FBTztRQUNGLFFBQXRGLFVBQVUsT0FBTyxJQUFJLEtBQUssT0FBTyxLQUFLLE1BQU0sWUFBWSxPQUFPLEtBQXlCO1FBQ0YsUUFBdEYsVUFBVSxRQUFRLEtBQUssbUJBQW1CLEtBQThDO1FBQ0YsUUFBdEYsVUFBVSxPQUFPLEtBQUssS0FBa0U7UUFDRixRQUF0RixVQUFVLFFBQVEsS0FBSyxZQUFZLFNBQVMsUUFBUSxRQUFRLEtBQTRCOzs7O1FBSXhGLE9BQVM7UUFDVCxhQUFhLFVBQVUsS0FBSztRQUM1QixPQUFTLE9BQU87UUFFVSxRQUExQixLQUFLLGNBQUs7O21CQUFNLEVBQUU7WUFBVyxTQUFTLE9BQU8sT0FBTyxTQUFTLFNBQVM7UUFDNUMsUUFBMUIsS0FBSyxjQUFLOzttQkFBTSxFQUFFO1lBQVcsZUFBZSx3QkFBd0Isb0JBQW9CLFlBQVksbUJBQW1CO1FBQzdGLFFBQTFCLEtBQUssY0FBSzs7bUJBQU0sRUFBRTtZQUFXLElBQUksSUFBSSxJQUFJLElBQUksSUFBSTtRQUNwQyxRQUFiLEtBQUssR0FBRyxLQUFPLEtBQUssTUFBTTtRQUUxQixPQUFPLFNBQVMsS0FBSztRQUNGLFFBQW5CLEtBQUssR0FBRyxJQUFJLEtBQVM7UUFDRixRQUFuQixLQUFLLEdBQUcsSUFBSSxPQUFTLEtBQUs7UUFDUCxRQUFuQixLQUFLLEdBQUcsSUFBSSxPQUFTLEtBQUs7UUFDUCxRQUFuQixLQUFLLEdBQUcsSUFBSSxHQUFTO1FBRVAsUUFBZCxPQUFPO1FBQ08sUUFBZCxPQUFPLElBQVMsR0FBRyxTQUFTLE1BQU07Ozs7UUFJbEMsT0FBUztRQUNULGFBQWEsVUFBVSxLQUFLO1FBQzVCLE9BQVMsT0FBTztRQUNoQixpQkFBVTs7bUJBQU0sVUFBVSxPQUFPLEtBQUssR0FBRzs7UUFFakMsUUFBUixLQUFLLEdBQUs7UUFDRixRQUFSLEtBQUssR0FBSztRQUNGLFFBQVIsS0FBSyxHQUFLO1FBQ0YsUUFBUixLQUFLLEdBQUs7UUFDRixRQUFSLEtBQUssR0FBSztRQUNGLFFBQVIsS0FBSyxHQUFLO1FBRTZDLFFBQXZELFVBQVUsT0FBTyxXQUF3QztRQUNELFFBQXhELFVBQVUsUUFBUSxLQUFLLGFBQWEsT0FBTyxFQUFFLE9BQU8sSUFBTTtRQUNGLFFBQXhELFVBQVUsUUFBUSxLQUFLLEtBQUssT0FBTyxFQUFFLE9BQU8sSUFBYztRQUNGLFFBQXhELFVBQVUsUUFBUSxLQUFLLEtBQUssT0FBTyxHQUFHLE9BQU8sSUFBYTtRQUNGLFFBQXhELFVBQVUsUUFBUSxLQUFLLEVBQUUsT0FBTyxFQUFFLE9BQU8sSUFBaUI7Ozs7UUFJNUIsUUFBOUIsVUFBVSxPQUFPLGFBQWU7UUFDRixRQUE5QixVQUFVLE9BQU8sV0FBZTtRQUNGLFFBQTlCLFVBQVUsT0FBTyxXQUFlO1FBQ0YsUUFBOUIsVUFBVSxPQUFPLFlBQWU7UUFDQSxRQUFoQyxVQUFVLE9BQU8sZUFBaUI7UUFDSixRQUE5QixVQUFVLE9BQU8sV0FBZTtRQUNGLFFBQTlCLFVBQVUsT0FBTyxVQUFlO1FBRWlDLFFBQWpFLFVBQVUsV0FBVyxzQkFBc0IsU0FBd0I7UUFDRixRQUFqRSxVQUFVLFdBQVcsa0NBQWtDLEtBQVk7UUFDRixRQUFqRSxVQUFVLFdBQVcscUJBQXFCLEtBQXlCO1FBQ0YsUUFBakUsVUFBVSxXQUFXLFlBQVksS0FBa0M7UUFDRixRQUFqRSxVQUFVLFdBQVcsWUFBWSxVQUFrQztRQUNGLFFBQWpFLFVBQVUsV0FBVyxtQkFBbUIsT0FBMkI7UUFDRixRQUFqRSxVQUFVLFdBQVcscUJBQXFCLFdBQXlCO1FBQ0YsUUFBakUsVUFBVSxXQUFXLE9BQU8sUUFBdUM7UUFDRixRQUFqRSxVQUFVLFdBQVcsT0FBTyxJQUF1QztRQUNGLFFBQWpFLFVBQVUsV0FBVyxVQUFVLFdBQW9DO1FBRW5FLGdCQUFPOzt1QkFBVSxVQUFVLFVBQVUsR0FBRyxPQUFPLEdBQUc7O1FBQ3hCLFFBQTFCLFVBQVUsUUFBUSxJQUFJLE1BQVEsS0FBSyw0QkFBNEIsSUFBSTtRQUN6QyxRQUExQixVQUFVLFFBQVEsSUFBSSxNQUFRLEtBQUssU0FBUyxJQUFJLE9BQU8sS0FBSyxlQUFlLElBQUk7UUFDckQsUUFBMUIsVUFBVSxRQUFRLElBQUksTUFBUSxLQUFLLFlBQVksSUFBSSxRQUFRLEtBQUssSUFBSSxJQUFJLFNBQVMsS0FBSyxJQUFJLElBQUksU0FBUyxLQUFLLGdCQUFnQixJQUFJO1FBQ3RHLFFBQTFCLFVBQVUsUUFBUSxJQUFJLE1BQVEsS0FBSyxrQ0FBa0MsSUFBSTtRQUMvQyxRQUExQixVQUFVLFFBQVEsSUFBSSxNQUFRLEtBQUsseUJBQXlCLElBQUk7UUFDbkMsUUFBN0IsVUFBVSxRQUFRO1FBRWxCLGlCQUFPLE1BQUs7O21CQUFVLFVBQVUsVUFBVSxLQUFLLE1BQU07O1FBQ0UsUUFBdkQsS0FBSyxTQUFTLFVBQVUsVUFBVSxRQUFRLGVBQWlCLEtBQUssVUFBVSxJQUFJLFFBQVEsS0FBSyxXQUFXLElBQUk7UUFDL0UsUUFBM0IsS0FBSyxRQUFRLFFBQVEsUUFBVSxLQUFLLEtBQUssV0FBVyxRQUFRLEtBQUssS0FBSyxHQUFHLElBQUk7UUFDakQsUUFBNUIsS0FBSyxRQUFRLFFBQVEsU0FBVyxLQUFLLEtBQUssSUFBSTtRQUM5QixRQUFoQixLQUFLOzs7O1FBSUwsT0FBTyxLQUFLLFNBQVM7UUFDckIsT0FBTyxHQUFHLGFBQWEsV0FBVyxXQUFXLE1BQU07UUFDbkQsR0FBRyxjQUFjLEtBQUs7UUFFdEIsYUFBYSxVQUFVO1FBQ1osUUFBWCxPQUFPLElBQU07UUFDQyxRQUFkLE9BQU87UUFFUCxHQUFHLGNBQWMsS0FBSyxLQUFLLE1BQU0sRUFBRSxHQUFHLEtBQUssUUFBUTtRQUNsQixRQUFqQyxPQUFPLE9BQU8sY0FBSzs7bUJBQU0sRUFBRTtZQUFTO1FBRXBDLEdBQUcsZUFBZSxLQUFLLEtBQUssS0FBSztRQUNqQyxHQUFHLGVBQWUsS0FBSyxLQUFLO1FBQ2QsUUFBZCxPQUFPO1FBQ1AsR0FBRyxlQUFlLEtBQUs7UUFDdkIsT0FBTyxPQUFPO1FBQ1UsUUFBeEIsS0FBSyxjQUFLOzttQkFBTSxFQUFFO1lBQVM7UUFFRyxRQUE5QixVQUFVLE9BQU8sS0FBSyxHQUFHLEtBQU87UUFFaEMsR0FBRyxlQUFlLEtBQUssS0FBSyxLQUFLO1FBQ25CLFFBQWQsT0FBTztRQUNnQixTQUF2QixLQUFLLEdBQUcsSUFBSSxtQkFBYTtRQUNLLFFBQTlCLFVBQVUsT0FBTyxLQUFLLEdBQUcsS0FBTztRQUVoQyxHQUFHLGVBQWUsS0FBSztRQUN2QixHQUFHLGVBQWUsS0FBSyxLQUFLLEtBQUs7UUFDQSxRQUFqQyxPQUFPLE9BQU8sY0FBSzs7bUJBQU0sRUFBRTtZQUFTO1FBRXBDLEdBQUcsY0FBYyxLQUFLLEtBQUssS0FBSztRQUNDLFFBQWpDLE9BQU8sT0FBTyxjQUFLOzttQkFBTSxFQUFFO1lBQVM7UUFFcEMsR0FBRyxPQUFPLE1BQUssTUFBTTtRQUNQLFFBQWQsT0FBTzs7OztRQUlQLE9BQU8sS0FBSyxTQUFTO1FBQ3JCLEdBQUcsYUFBYSxVQUFVO1FBQzFCLGFBQWEsVUFBVTtRQUNaLFFBQVgsT0FBTyxJQUFNLEdBQUcsU0FBUyxNQUFNO1FBQ2pCLFFBQWQsT0FBTztRQUVQLEdBQUcsZUFBZSxLQUFLLEdBQUcsYUFBYSxXQUFXLFdBQVcsTUFBTSxNQUFNLEtBQUs7UUFDN0MsUUFBakMsT0FBTyxPQUFPLGNBQUs7O21CQUFNLEVBQUU7WUFBUztRQUVwQyxhQUFhLFVBQVUsS0FBSztRQUNqQixRQUFYLE9BQU8sSUFBTTtRQUViLGFBQWEsVUFBVSxNQUFNLEtBQUssS0FBSyxRQUFRLGFBQWE7UUFDOUMsUUFBZCxPQUFPLElBQVM7UUFDRixRQUFkLE9BQU87Ozs7UUFJUCxNQUFPLEtBQUssUUFBUTtRQUNwQixHQUFHLE9BQU8sS0FBSSxVQUFVLEtBQUssTUFBTTtRQUNuQyxHQUFHLFVBQVUsS0FBSSxVQUFVO1FBQzNCLE9BQU8sTUFBTSxLQUFLLElBQUk7UUFDdEIsT0FBTyxHQUFHLGFBQWEsV0FBVyxXQUFXLE1BQU07UUFDbkQ7UUFDQSxpQkFBUSxNQUFLOzttQkFBUSxJQUFJLE1BQU0sS0FBSyxJQUFJLEtBQUssSUFBSSxRQUFPLElBQUksY0FBSixJQUFJLElBQUs7O1FBQ2pFLEtBQUssR0FBRyxtQkFBbUI7UUFFM0IsYUFBYSxNQUFLLElBQUksS0FBSyxRQUFRO1FBQ2xCLFFBQWpCLE9BQU8sVUFBWTtRQUNuQixPQUFPO1FBQ0gsUUFBSjtRQUVBLE9BQU8sVUFBVTtRQUNqQixPQUFPO1FBQ1UsUUFBakIsT0FBTyxVQUFZO1FBRW5CLEdBQUcsY0FBYyxLQUFLLEtBQUssTUFBTSxFQUFFLEdBQUcsS0FBSyxRQUFRO1FBQ25ELE9BQU87UUFDVSxRQUFqQixPQUFPLFVBQVk7UUFDZixRQUFKO1FBRUEsR0FBRyxlQUFlLEtBQUssS0FBSyxNQUFNLEVBQUUsR0FBRyxLQUFLLFFBQVE7UUFDcEQsT0FBTztRQUNjLFFBQXJCLElBQUksY0FBSzs7bUJBQU0sRUFBRTtZQUFPO1FBRXhCLFFBQVEsTUFBTSxLQUFLLElBQUk7UUFDdkIsR0FBRyxjQUFjLE1BQU0sS0FBSyxLQUFLO1FBQ2pDLFdBQVcsS0FBSyxLQUFLLFFBQU07UUFDM0IsR0FBRyxXQUFXLE1BQU0sS0FBSztRQUN6QixPQUFPO1FBQ2MsUUFBckIsSUFBSSxjQUFLOzttQkFBTSxFQUFFO1lBQU8sd0JBQXdCO1FBQ3JDLFFBQVgsaUJBQVEsR0FBSztRQUViLE9BQU87UUFDSSxRQUFYLElBQUksT0FBUztRQUViLE9BQU87UUFDVSxRQUFqQixPQUFPLFVBQVk7UUFDbkIsR0FBRyxlQUFlLE1BQU0sS0FBSyxLQUFLO1FBQ2xDLE9BQU87UUFDSSxRQUFYLElBQUksT0FBUztRQUViLE9BQU8sT0FBTztRQUNDLFFBQWYsT0FBTyxRQUFVLFVBQVUsV0FBVztRQUN0QyxPQUFPO1FBQ1AsS0FBSyxlQUFlLG1CQUFtQjtRQUN2QyxHQUFHLE9BQU8sS0FBSSxVQUFVLEtBQUssTUFBTSJ9
