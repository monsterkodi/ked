var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var cases, dir, edits, file, git, long, now, nums, old, one, ops, out, patch, root, spawn, tail, text, two

import fs from "fs"
import child_process from "child_process"

import kxk from "../../kxk.js"
let slash = kxk.slash
let util = kxk.util

import belt from "../edit/tool/belt.js"

import dodo from "../coco/dodo.js"


function hunk (oldStart, newStart, lines)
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
        compare(dodo.reverse('x\ny\nz\n',one),undefined)
        compare(dodo.reverse('a\nB\nc\n',[]),'a\nB\nc\n')
        compare(dodo.reverse('a\nB\nc\n','junk'),undefined)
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
    }, true)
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZG9kby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9kb2RvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQUksU0FBQTtPQUFHLG9CQUFBOztPQUNHLFVBQUE7SUFBUztJQUFNOztPQUNOLFdBQVA7O09BQ08sV0FBWjs7O1NBRVAsTUFBTyxVQUFTLFVBQVM7Ozs7SUFDckIsV0FBVyxNQUFNLGlCQUFROztzQkFBTSxFQUFFLEdBQU07T0FBTTtJQUM3QyxXQUFXLE1BQU0saUJBQVE7O3NCQUFNLEVBQUUsR0FBTTtPQUFNO1lBQzdDLFNBQVMsU0FBUyxTQUFTLFNBQVMsU0FBUyxTQUFTLFNBQVMsU0FBUyxNQUFNOzs7Ozs7UUFPMUUsT0FBTyxLQUFLLEVBQUUsR0FBRyxLQUFLLEtBQUssS0FBSztRQUNJLFFBQXBDLEtBQUssUUFBUSxZQUFZLEtBQWE7UUFDRixRQUFwQyxLQUFLLFFBQVEsWUFBWSxLQUFhO1FBQ0YsUUFBcEMsS0FBSyxRQUFRLGdCQUF5QjtRQUNGLFFBQXBDLEtBQUssUUFBUSxZQUFZLFFBQWE7UUFFdEMsT0FBTyxLQUFLLEVBQUUsR0FBRyxPQUFPLE9BQU8sS0FBSyxFQUFFLEdBQUcsS0FBSyxLQUFLO1FBQ1YsUUFBekMsS0FBSyxRQUFRLHVCQUF1QixLQUFPO1FBRTNDLFFBQVEsS0FBSyxFQUFFLEdBQUcsS0FBSyxLQUFLLCtCQUErQixLQUFLO1FBQ25DLFFBQTdCLEtBQUssUUFBUSxVQUFVLE1BQVE7Ozs7UUFJL0IsUUFBUSxPQUFPLEtBQUssRUFBRSxHQUFHLEtBQUssVUFBVSxPQUFPLEtBQUssRUFBRSxHQUFHLEtBQUs7UUFDckMsUUFBekIsS0FBSyxTQUFTLElBQUksT0FBUztRQUNGLFFBQXpCLEtBQUssU0FBUyxJQUFJLE9BQVM7UUFFeUQsUUFBcEYsS0FBSyxXQUFXLE9BQU8sS0FBVyxXQUFXLE9BQU8sS0FBSyxFQUFFLEdBQUcsS0FBSyxVQUFVLE9BQVM7UUFDRixRQUFwRixLQUFLLFdBQVcsU0FBUyxNQUFTLFdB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
