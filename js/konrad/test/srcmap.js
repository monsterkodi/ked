var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var bad, boom, built, compileError, crash, deep, kk, late, output, plain, project, run, where

import child_process from "child_process"
import fs from "fs"

import knrd from "../knrd.js"

import slash from "../../kxk/slash.js"
import util from "../../kxk/util.js"
import kstr from "../../kxk/kstr.js"

kk = slash.path(knrd.compilerDir(),'..','kk')

plain = function (text)
{
    return kstr.stripAnsi(text).replace(/\x1b\]8;;[^\x1b]*\x1b\\/g,'')
}

run = async function (cwd, ...args)
{
    return await new Promise(function (resolve)
    {
        return child_process.execFile(process.execPath,args,{cwd:cwd},function (err, stdout, stderr)
        {
            return resolve(plain(stdout + stderr))
        })
    })
}
project = null
output = null

built = async function ()
{
    if (!project)
    {
        project = util.testDir('srcmap')
        fs.cpSync(util.testPath('files/srcmap'),slash.path(project,'kode'),{recursive:true})
        fs.writeFileSync(slash.path(project,'package.json'),'{"type":"module"}\n')
        output = await run(project,kk,'-k')
    }
    return output
}

compileError = async function (name)
{
    var i, line, lines

    lines = (await built()).split('\n')
    var list = _k_.list(lines)
    for (i = 0; i < list.length; i++)
    {
        line = list[i]
        if (line.endsWith(`/kode/${name}.kode:${line.split(':').pop()}`))
        {
            return [parseInt(line.split(':').pop()),lines[i + 2].indexOf('^') + 1,lines[i + 3]]
        }
    }
    return null
}

where = function (p)
{
    return p.replace(/^.*\//,'')
}

crash = async function (name)
{
    var frames, line, lines, m, text

    await built()
    text = await run(project,'--enable-source-maps',`js/${name}.js`)
    lines = text.split('\n')
    frames = []
    var list = _k_.list(lines)
    for (var _b_ = 0; _b_ < list.length; _b_++)
    {
        line = list[_b_]
        if (m = /^\s+at\s(?:.*\s\()?(\S+?\.kode):(\d+):\d+\)?$/.exec(line))
        {
            frames.push(`${where(m[1])}:${m[2]}`)
        }
    }
    return {head:where(lines[0]),source:lines[1].trim(),frames:frames}
}
toExport["srcmap"] = async function ()
{
    await section("compile errors point to the kode line", async function ()
    {
        compare(await (compileError('array')),await ([3,5,'array is missing closing ]']))
        compare(await (compileError('bracket')),await ([3,9,'unmatched closing bracket']))
        compare(await (compileError('string')),await ([2,5,'stray character " at column 4']))
        compare(await (compileError('lonely')),await ([4,3,'unexpected nl token in exp!']))
    })
    await section("a thrown error points to the kode line", async function ()
    {
        boom = await crash('throw')
        compare(boom.head,'throw.kode:7')
        compare(boom.source,"throw new Error 'boom'")
        compare(boom.frames.slice(0,3),['throw.kode:7','throw.kode:11','throw.kode:13'])
    })
    await section("a type error points to the kode line", async function ()
    {
        bad = await crash('type')
        compare(bad.head,'type.kode:5')
        compare(bad.source,'o.value')
        compare(bad.frames.slice(0,2),['type.kode:5','type.kode:7'])
    })
    await section("an error after an await points to the kode line", async function ()
    {
        late = await crash('later')
        compare(late.head,'later.kode:5')
        compare(late.source,"throw new Error 'later'")
        compare(late.frames[0],'later.kode:5')
    })
    await section("the stack crosses modules", async function ()
    {
        deep = await crash('main')
        compare(deep.head,'helper.kode:5')
        compare(deep.source,'throw new Error msg')
        compare(deep.frames.slice(0,2),['helper.kode:5','main.kode:3'])
    })
}
toExport["srcmap"]._section_ = true
toExport["srcmap"]._slow_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3JjbWFwLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tvbnJhZC90ZXN0L3NyY21hcC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUNJLG9CQUFBO09BQWMsU0FBQTs7T0FDWCxXQUFBOztPQUNTLFlBQU47T0FBWSxXQUFaO09BQWlCLFdBQWpCOztBQUVWLEtBQUssTUFBTSxLQUFLLEtBQUssY0FBYyxLQUFLOztBQUV4QyxrQkFBUTs7V0FBUSxLQUFLLFVBQVUsTUFBTSxRQUFRLDJCQUEyQjs7O0FBRXhFLHNCQUFNLFFBQUk7O3FCQUVBLGtCQUFTOztlQUNYLGNBQWMsU0FBUyxRQUFRLFNBQVMsTUFBTSxJQUFJLGVBQU0sS0FBSSxRQUFPOzttQkFBVyxRQUFRLE1BQU0sU0FBUzs7OztBQUU3RyxVQUFVO0FBQ1YsU0FBVTs7QUFFVjs7U0FFVzs7UUFDSCxVQUFVLEtBQUssUUFBUTtRQUN2QixHQUFHLE9BQU8sS0FBSyxTQUFTLGdCQUFnQixNQUFNLEtBQUssUUFBUSxTQUFRLFVBQVU7UUFDN0UsR0FBRyxjQUFjLE1BQU0sS0FBSyxRQUFRLGdCQUFnQjtRQUNwRCxlQUFVLElBQUksUUFBUSxHQUFHOztXQUM3Qjs7O0FBRUosK0JBQWU7Ozs7SUFFWCxlQUFXLFNBQVMsTUFBTTt3QkFDWjtTQUFMOztRQUFMO1lBQ0csS0FBSyxrQkFBa0IsYUFBYSxLQUFLLE1BQU0sS0FBSzs7b0JBQ2hELFNBQVMsS0FBSyxNQUFNLEtBQUssT0FBTyxNQUFNLElBQUUsR0FBRyxRQUFRLE9BQUssRUFBRSxNQUFNLElBQUU7OztXQUM3RTs7O0FBRUosa0JBQVE7O1dBQUssRUFBRSxRQUFRLFFBQVM7OztBQUVoQyx3QkFBUTs7OztVQUVGO0lBQ0YsYUFBUyxJQUFJLFFBQVEsNkJBQTZCO0lBQ2xELFFBQVEsS0FBSyxNQUFNO0lBQ25CO3dCQUNZOzs7UUFBUjtZQUNHLElBQUksZ0RBQWdELEtBQUs7O1lBQ3hELE9BQU8sUUFBUSxNQUFNLEVBQUUsT0FBTSxFQUFFOzs7WUFDdkMsS0FBTSxNQUFNLE1BQU0sSUFBSSxPQUFRLE1BQU0sR0FBRyxPQUFPLE9BQVE7Ozs7OztRQU0xQixlQUF4QixhQUFhLGtCQUFlLEVBQUUsRUFBRTtRQUNSLGVBQXhCLGFBQWEsb0JBQWUsRUFBRSxFQUFFO1FBQ1IsZUFBeEIsYUFBYSxtQkFBZSxFQUFFLEVBQUU7UUFDUixlQUF4QixhQUFhLG1CQUFlLEVBQUUsRUFBRTs7OztRQUloQyxhQUFRLE1BQU07UUFFUyxRQUF2QixLQUFLLEtBQW9CO1FBQ0YsUUFBdkIsS0FBSyxPQUFvQjtRQUNGLFFBQXZCLEtBQUssT0FBTyxNQUFNLEVBQUUsSUFBTSxlQUFlLGdCQUFnQjs7OztRQUl6RCxZQUFPLE1BQU07UUFFVSxRQUF2QixJQUFJLEtBQXFCO1FBQ0YsUUFBdkIsSUFBSSxPQUFxQjtRQUNGLFFBQXZCLElBQUksT0FBTyxNQUFNLEVBQUUsSUFBTyxjQUFjOzs7O1FBSXhDLGFBQVEsTUFBTTtRQUVTLFFBQXZCLEtBQUssS0FBb0I7UUFDRixRQUF2QixLQUFLLE9BQW9CO1FBQ0YsUUFBdkIsS0FBSyxPQUFPLEdBQWE7Ozs7UUFJekIsYUFBUSxNQUFNO1FBRVMsUUFBdkIsS0FBSyxLQUFvQjtRQUNGLFFBQXZCLEtBQUssT0FBb0I7UUFDRixRQUF2QixLQUFLLE9BQU8sTUFBTSxFQUFFLElBQU0sZ0JBQWdCIn0=
