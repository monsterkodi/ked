var toExport = {}
var ai, body, dir, file, fixture, full, i, line, lineInfo, msg, msgs, name, reader, ref, time, user

import fs from "fs"

import kxk from "../../kxk.js"
let slash = kxk.slash
let util = kxk.util

import cocoTrans from "../util/cocoTrans.js"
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
        compare(cocoTrans.title('x'.repeat(80)),'x'.repeat(59) + '…')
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
        compare(body(2),JSON.stringify({file_path:'/p/a.kode',old_string:'x',new_string:'y'},null,2) + '\n\nedited\ntwice')
        compare(body(3),'All done.\n\nMore detail below.')
        compare(body(4),'prompt as a list')
        compare(body(5),JSON.stringify({file_path:'/p/long/path/name.kode'},null,2))
        compare(cocoTrans.bodyOf(undefined),'')
        compare(cocoTrans.bodyOf({file:'/nope/none',offset:0,length:5}),'')
        compare(cocoTrans.bodyOf({file:file,offset:0,length:5}),'')
        compare(cocoTrans.bodyOf({file:file,offset:-1,length:5}),'')
        compare(cocoTrans.bodyOf({file:5,offset:0,length:5}),'')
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
}
toExport["cocoTrans"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jb1RyYW5zLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2NvY29UcmFucy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBSSxTQUFBOztPQUNNLFVBQUE7SUFBTTtJQUFNOztPQUNOLGdCQUFUO09BQW1CLGNBQW5COzs7QUFFUDs7V0FBYSxJQUFJLFNBQVM7OztBQUUxQixxQkFBVyxNQUFLOzs7O0lBQ1osT0FBUSxHQUFHLGFBQWEsTUFBTTtJQUM5QixRQUFRLEtBQUssUUFBUTtJQUNyQixPQUFRLEtBQUssWUFBWSxLQUFLLFNBQVM7SUFDdkMsS0FBUSxLQUFLLFFBQVEsS0FBSztZQUMxQixPQUFRLE9BQU8sV0FBVyxLQUFLLE1BQU0sRUFBRSxPQUN2QyxPQUFRLE9BQU8sV0FBVyxLQUFLLE1BQU0sS0FBSzs7Ozs7O1FBTUQsUUFBckMsVUFBVSxPQUFPLG9CQUFzQjtRQUNGLFFBQXJDLFVBQVUsT0FBTyxjQUFzQjtRQUNpRCxRQUF4RixVQUFVLFdBQVcsb0JBQW9CLFNBQVMsc0NBQXdDO1FBRTFGLE1BQU0sS0FBSyxRQUFRO1FBQ25CLEdBQUcsT0FBTyxLQUFJLFVBQVUsS0FBSyxNQUFNO1FBQ25DLEdBQUcsVUFBVSxLQUFJLFVBQVU7UUFDTCxRQUF0QixVQUFVLE9BQU8sS0FBTztvQkFDVCxZQUFZLFlBQVk7YUFBOUI7O1lBQUw7WUFDQSxPQUFPLE1BQU0sS0FBSyxJQUFJO1lBQ3RCLEdBQUcsY0FBYyxLQUFLO1lBQ3RCLFdBQVcsS0FBSyxLQUFLLFNBQU8sS0FBRyxLQUFHO1lBQ2xDLEdBQUcsV0FBVyxLQUFLLEtBQUs7O1FBQ04sUUFBdEIsVUFBVSxPQUFPLEtBQU8sTUFBTSxLQUFLLElBQUk7UUFDSyxRQUE1QyxVQUFVLE9BQU8sTUFBTSxLQUFLLElBQUksWUFBYztRQUM5QyxHQUFHLE9BQU8sS0FBSSxVQUFVLEtBQUssTUFBTTs7OztRQUlLLFFBQXhDLFVBQVUsTUFBTSxZQUEwQjtRQUNELFFBQXpDLFVBQVUsTUFBTSx5QkFBMkI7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
