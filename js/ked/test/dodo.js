var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var cases, dir, edits, file, git, hunk, long, now, nums, old, one, ops, out, patch, root, spawn, tail, text, two

import fs from "fs"
import child_process from "child_process"

import kxk from "../../kxk.js"
let slash = kxk.slash
let util = kxk.util

import belt from "../edit/tool/belt.js"

import dodo from "../coco/dodo.js"


hunk = function (oldStart, newStart, lines)
{
    var newLines, oldLines

    oldLines = lines.filter(function (l)
    {
        return _k_.in(l[0],' -')
    }).length
    newLines = lines.filter(function (l)
    {
        return _k_.in(l[0],' +')
    }).length
    return {oldStart:oldStart,oldLines:oldLines,newStart:newStart,newLines:newLines,lines:lines}
}
toExport["dodo"] = async function ()
{
    await section("a patch is walked back", async function ()
    {
        one = [hunk(1,1,[' a','-b','+B',' c'])]
        compare(dodo.reverse('a\nB\nc\n',one),'a\nb\nc\n')
        compare(dodo.reverse('x\ny\nz\n',one),null)
        compare(dodo.reverse('a\nB\nc\n',[]),'a\nB\nc\n')
        compare(dodo.reverse('a\nB\nc\n','junk'),null)
        two = [hunk(1,1,['+top',' a']),hunk(4,5,[' d','-e',' f'])]
        compare(dodo.reverse('top\na\nb\nc\nd\nf\n',two),'a\nb\nc\nd\ne\nf\n')
        tail = [hunk(2,2,[' b','-c','\\ No newline at end of file','+C','\\ No newline at end of file'])]
        compare(dodo.reverse('a\nb\nC',tail),'a\nb\nc')
    })
    await section("the start of a turn", async function ()
    {
        ops = [{hunks:[hunk(1,1,['-a','+b'])]},{hunks:[hunk(1,1,['-b','+c'])]}]
        compare(dodo.original(ops,'c\n'),'a\n')
        compare(dodo.original(ops,'x\n'),undefined)
        compare(dodo.original([{create:true,hunks:[]},{hunks:[hunk(1,1,['-b','+c'])]}],'c\n'),null)
        compare(dodo.original([{original:'b\n',hunks:[]},{hunks:[hunk(1,1,['-b','+c'])]}],'c\n'),'b\n')
        compare(dodo.original([{original:'zero\n',hunks:[]},{hunks:[hunk(1,1,['-b','+c'])]}],'c\n'),undefined)
    })
    await section("a git diff of two texts", async function ()
    {
        text = dodo.diff('kode/a.kode','a\nb\nc\n','a\nB\nc\n')
        patch = belt.patchForGitDiff(text)
        compare(patch.length,1)
        compare(patch[0].newPath,'kode/a.kode')
        compare(patch[0].oldPath,'kode/a.kode')
        compare(patch[0].status,'modified')
        compare(patch[0].ghunks[0].dlines.map(function (d)
        {
            return d.op + d.text
        }),[' a','-b','+B',' c'])
        patch = belt.patchForGitDiff(dodo.diff('n.txt',null,'x\n'))
        compare(patch[0].status,'added')
        compare(patch[0].newPath,'n.txt')
        compare(dodo.diff('s.txt','same\n','same\n'),'')
        text = dodo.fallback('f.txt',[hunk(3,3,[' a','-b','+B'])])
        patch = belt.patchForGitDiff(text)
        compare(patch[0].newPath,'f.txt')
        compare(patch[0].ghunks[0].newStart,2)
        compare(patch[0].ghunks[0].dlines.map(function (d)
        {
            return d.op + d.text
        }),[' a','-b','+B'])
    })
    await section("the diff of two texts is made in js like git makes it", async function ()
    {
        dir = util.testDir('gitdiff')
        git = function (old, now)
        {
            var lines, out

            fs.mkdirSync(slash.path(dir,'a'),{recursive:true})
            fs.mkdirSync(slash.path(dir,'b'),{recursive:true})
            fs.writeFileSync(slash.path(dir,'a/f'),old)
            fs.writeFileSync(slash.path(dir,'b/f'),now)
            out = child_process.spawnSync('git',['diff','--no-index','--no-color','--no-prefix','-U3','a/f','b/f'],{cwd:dir,encoding:'utf8'}).stdout
            lines = out.split('\n')
            return ['diff --git a/f b/f','--- a/f','+++ b/f'].concat(lines.slice(lines.findIndex(function (l)
            {
                return l.startsWith('@@ ')
            }))).join('\n')
        }
        nums = function (n)
        {
            var i

            return (function () { var r_a_ = []; for (i = 1; i <= n; i++)  { r_a_.push(`${i}`)  } return r_a_ }).bind(this)()
        }
        long = nums(20)
        cases = [['a\nb\nc\n','a\nB\nc\n'],[long.join('\n') + '\n',long.map(function (l)
        {
            return _k_.in(l,(['2','18'] ? 'x' : l))
        }).join('\n') + '\n'],[long.join('\n') + '\n',long.map(function (l)
        {
            return _k_.in(l,(['2','8'] ? 'x' : l))
        }).join('\n') + '\n'],['a\nb','a\nc'],['a','a\n'],['a\n','a'],['a\n','x\na\n'],['a\nb\n',''],['','a\n'],[nums(50).join('\n') + '\n',nums(50).filter(function (l)
        {
            return !(_k_.in(l,['10','11','30']))
        }).concat(['new']).join('\n') + '\n']]
        var list = _k_.list(cases)
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            old = list[_b_][0]
            now = list[_b_][1]
            compare(dodo.diff('f',old,now),git(old,now))
        }
        spawn = child_process.spawnSync
        child_process.spawnSync = function ()
        {
            throw new Error('spawned')
        }
        try
        {
            text = dodo.diff('f','a\nb\n','a\nc\n')
        }
        finally
        {
            child_process.spawnSync = spawn
        }
        compare(text,git('a\nb\n','a\nc\n'))
    })
    await section("the diff of a turn", async function ()
    {
        root = util.testDir('dodo')
        file = slash.path(root,'src/a.kode')
        fs.mkdirSync(slash.dir(file),{recursive:true})
        fs.writeFileSync(file,'a\nB\nc\n')
        out = '/elsewhere/x.txt'
        edits = {}
        edits[file] = [{hunks:[hunk(1,1,[' a','-b','+B',' c'])]}]
        edits[out] = [{create:true,content:'new\n',hunks:[]}]
        patch = belt.patchForGitDiff(dodo.turnDiff(edits,root))
        compare(patch.map(function (f)
        {
            return f.newPath
        }),['src/a.kode','/elsewhere/x.txt'])
        compare(patch.map(function (f)
        {
            return f.status
        }),['modified','added'])
        fs.writeFileSync(file,'other\n')
        patch = belt.patchForGitDiff(dodo.turnDiff(edits,root))
        compare(patch[0].ghunks[0].dlines.map(function (d)
        {
            return d.op + d.text
        }),[' a','-b','+B',' c'])
        fs.writeFileSync(file,'a\nB\nc\nd\n')
        compare(dodo.turnDiff(edits,root,false),dodo.fallback('src/a.kode',edits[file][0].hunks) + dodo.diff('/elsewhere/x.txt',null,'new\n'))
        compare(dodo.turnDiff(edits,root) === dodo.turnDiff(edits,root,false),false)
        edits[file] = [{original:'a\n',content:'a\n',hunks:[]}]
        delete edits[out]
        compare(dodo.turnDiff(edits,root),'')
        compare(dodo.names(['/r/src/a.kode','/b.txt','/r/c/a.kode']),'a.kode b.txt')
        fs.rmSync(root,{recursive:true,force:true})
    })
}
toExport["dodo"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZG9kby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9kb2RvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQUksU0FBQTtPQUFHLG9CQUFBOztPQUNHLFVBQUE7SUFBUztJQUFNOztPQUNOLFdBQVA7O09BQ08sV0FBWjs7O0FBRVAsaUJBQU8sVUFBUyxVQUFTOzs7O0lBQ3JCLFdBQVcsTUFBTSxpQkFBUTs7c0JBQU0sRUFBRSxHQUFNO09BQU07SUFDN0MsV0FBVyxNQUFNLGlCQUFROztzQkFBTSxFQUFFLEdBQU07T0FBTTtZQUM3QyxTQUFTLFNBQVMsU0FBUyxTQUFTLFNBQVMsU0FBUyxTQUFTLFNBQVMsTUFBTTs7Ozs7O1FBTTFFLE9BQU8sS0FBSyxFQUFFLEdBQUcsS0FBSyxLQUFLLEtBQUs7UUFDSSxRQUFwQyxLQUFLLFFBQVEsWUFBWSxLQUFhO1FBQ0YsUUFBcEMsS0FBSyxRQUFRLFlBQVksS0FBYTtRQUNGLFFBQXBDLEtBQUssUUFBUSxnQkFBeUI7UUFDRixRQUFwQyxLQUFLLFFBQVEsWUFBWSxRQUFhO1FBRXRDLE9BQU8sS0FBSyxFQUFFLEdBQUcsT0FBTyxPQUFPLEtBQUssRUFBRSxHQUFHLEtBQUssS0FBSztRQUNWLFFBQXpDLEtBQUssUUFBUSx1QkFBdUIsS0FBTztRQUUzQyxRQUFRLEtBQUssRUFBRSxHQUFHLEtBQUssS0FBSywrQkFBK0IsS0FBSztRQUNuQyxRQUE3QixLQUFLLFFBQVEsVUFBVSxNQUFROzs7O1FBSS9CLFFBQVEsT0FBTyxLQUFLLEVBQUUsR0FBRyxLQUFLLFVBQVUsT0FBTyxLQUFLLEVBQUUsR0FBRyxLQUFLO1FBQ3JDLFFBQXpCLEtBQUssU0FBUyxJQUFJLE9BQVM7UUFDRixRQUF6QixLQUFLLFNBQVMsSUFBSSxPQUFTO1FBRW1ELFFBQTlFLEtBQUssV0FBVyxPQUFPLEtBQUssV0FBVyxPQUFPLEtBQUssRUFBRSxHQUFHLEtBQUssVUFBVSxPQUFTO1FBQ0ksUUFBcEYsS0FBSyxXQUFXLFNBQVMsTUFBTSxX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
