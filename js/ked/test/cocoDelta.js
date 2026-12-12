var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var edits, file, hunk, one, ops, out, patch, root, tail, text, two

import fs from "fs"

import kxk from "../../kxk.js"
let slash = kxk.slash
let util = kxk.util

import belt from "../edit/tool/belt.js"

import cocoDelta from "../util/cocoDelta.js"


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
toExport["cocoDelta"] = async function ()
{
    await section("a patch is walked back", async function ()
    {
        one = [hunk(1,1,[' a','-b','+B',' c'])]
        compare(cocoDelta.reverse('a\nB\nc\n',one),'a\nb\nc\n')
        compare(cocoDelta.reverse('x\ny\nz\n',one),null)
        compare(cocoDelta.reverse('a\nB\nc\n',[]),'a\nB\nc\n')
        compare(cocoDelta.reverse('a\nB\nc\n','junk'),null)
        two = [hunk(1,1,['+top',' a']),hunk(4,5,[' d','-e',' f'])]
        compare(cocoDelta.reverse('top\na\nb\nc\nd\nf\n',two),'a\nb\nc\nd\ne\nf\n')
        tail = [hunk(2,2,[' b','-c','\\ No newline at end of file','+C','\\ No newline at end of file'])]
        compare(cocoDelta.reverse('a\nb\nC',tail),'a\nb\nc')
    })
    await section("the start of a turn", async function ()
    {
        ops = [{hunks:[hunk(1,1,['-a','+b'])]},{hunks:[hunk(1,1,['-b','+c'])]}]
        compare(cocoDelta.original(ops,'c\n'),'a\n')
        compare(cocoDelta.original(ops,'x\n'),undefined)
        compare(cocoDelta.original([{create:true,hunks:[]},{hunks:[hunk(1,1,['-b','+c'])]}],'c\n'),null)
        compare(cocoDelta.original([{original:'b\n',hunks:[]},{hunks:[hunk(1,1,['-b','+c'])]}],'c\n'),'b\n')
        compare(cocoDelta.original([{original:'zero\n',hunks:[]},{hunks:[hunk(1,1,['-b','+c'])]}],'c\n'),undefined)
    })
    await section("a git diff of two texts", async function ()
    {
        text = cocoDelta.diff('kode/a.kode','a\nb\nc\n','a\nB\nc\n')
        patch = belt.patchForGitDiff(text)
        compare(patch.length,1)
        compare(patch[0].newPath,'kode/a.kode')
        compare(patch[0].oldPath,'kode/a.kode')
        compare(patch[0].status,'modified')
        compare(patch[0].ghunks[0].dlines.map(function (d)
        {
            return d.op + d.text
        }),[' a','-b','+B',' c'])
        patch = belt.patchForGitDiff(cocoDelta.diff('n.txt',null,'x\n'))
        compare(patch[0].status,'added')
        compare(patch[0].newPath,'n.txt')
        compare(cocoDelta.diff('s.txt','same\n','same\n'),'')
        text = cocoDelta.fallback('f.txt',[hunk(3,3,[' a','-b','+B'])])
        patch = belt.patchForGitDiff(text)
        compare(patch[0].newPath,'f.txt')
        compare(patch[0].ghunks[0].newStart,2)
        compare(patch[0].ghunks[0].dlines.map(function (d)
        {
            return d.op + d.text
        }),[' a','-b','+B'])
    })
    await section("the diff of a turn", async function ()
    {
        root = util.testDir('cocoDelta')
        file = slash.path(root,'src/a.kode')
        fs.mkdirSync(slash.dir(file),{recursive:true})
        fs.writeFileSync(file,'a\nB\nc\n')
        out = '/elsewhere/x.txt'
        edits = {}
        edits[file] = [{hunks:[hunk(1,1,[' a','-b','+B',' c'])]}]
        edits[out] = [{create:true,content:'new\n',hunks:[]}]
        patch = belt.patchForGitDiff(cocoDelta.turnDiff(edits,root))
        compare(patch.map(function (f)
        {
            return f.newPath
        }),['src/a.kode','/elsewhere/x.txt'])
        compare(patch.map(function (f)
        {
            return f.status
        }),['modified','added'])
        fs.writeFileSync(file,'other\n')
        patch = belt.patchForGitDiff(cocoDelta.turnDiff(edits,root))
        compare(patch[0].ghunks[0].dlines.map(function (d)
        {
            return d.op + d.text
        }),[' a','-b','+B',' c'])
        edits[file] = [{original:'a\n',content:'a\n',hunks:[]}]
        delete edits[out]
        compare(cocoDelta.turnDiff(edits,root),'')
        compare(cocoDelta.names(['/r/src/a.kode','/b.txt','/r/c/a.kode']),'a.kode b.txt')
        fs.rmSync(root,{recursive:true,force:true})
    })
}
toExport["cocoDelta"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jb0RlbHRhLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2NvY29EZWx0YS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFJLFNBQUE7O09BQ00sVUFBQTtJQUFTO0lBQU07O09BQ04sV0FBUDs7T0FDTyxnQkFBWjs7O0FBRVAsaUJBQU8sVUFBUyxVQUFTOzs7O0lBQ3JCLFdBQVcsTUFBTSxpQkFBUTs7c0JBQU0sRUFBRSxHQUFNO09BQU07SUFDN0MsV0FBVyxNQUFNLGlCQUFROztzQkFBTSxFQUFFLEdBQU07T0FBTTtZQUM3QyxTQUFTLFNBQVMsU0FBUyxTQUFTLFNBQVMsU0FBUyxTQUFTLFNBQVMsTUFBTTs7Ozs7O1FBTTFFLE9BQU8sS0FBSyxFQUFFLEdBQUcsS0FBSyxLQUFLLEtBQUs7UUFDUyxRQUF6QyxVQUFVLFFBQVEsWUFBWSxLQUFhO1FBQ0YsUUFBekMsVUFBVSxRQUFRLFlBQVksS0FBYTtRQUNGLFFBQXpDLFVBQVUsUUFBUSxnQkFBeUI7UUFDRixRQUF6QyxVQUFVLFFBQVEsWUFBWSxRQUFhO1FBRTNDLE9BQU8sS0FBSyxFQUFFLEdBQUcsT0FBTyxPQUFPLEtBQUssRUFBRSxHQUFHLEtBQUssS0FBSztRQUNMLFFBQTlDLFVBQVUsUUFBUSx1QkFBdUIsS0FBTztRQUVoRCxRQUFRLEtBQUssRUFBRSxHQUFHLEtBQUssS0FBSywrQkFBK0IsS0FBSztRQUM5QixRQUFsQyxVQUFVLFFBQVEsVUFBVSxNQUFROzs7O1FBSXBDLFFBQVEsT0FBTyxLQUFLLEVBQUUsR0FBRyxLQUFLLFVBQVUsT0FBTyxLQUFLLEVBQUUsR0FBRyxLQUFLO1FBQ2hDLFFBQTlCLFVBQVUsU0FBUyxJQUFJLE9BQVM7UUFDRixRQUE5QixVQUFVLFNBQVMsSUFBSSxPQUFTO1FBRW1ELFFBQW5GLFVBQVUsV0FBVyxPQUFPLEtBQUssV0FBVyxPQUFPLEtBQUssRUFBRSxHQUFHLEtBQUssVUFBVSxPQUFTO1FBQ0ksUUFBekYsVUFBVSxXQUFXLFNBQVMsTUFBTSxXQUFXLE9BQU8sS0FBSyxFQUFFLEdBQUcsS0FBSyxVQUFVLE9BQVk7UUFDRixRQUF6RixVQUFVLFdBQVcsU0FBUyxTQUFTLFdBQVcsT0FBTyxLQUFLLEVBQUUsR0FBRyxLQUFLLFVBQVUsT0FBUzs7OztRQUkzRixPQUFRLFVBQVUsS0FBSyxjQUFjLFlBQVk7UUFDakQsUUFBUSxLQUFLLGdCQUFnQjtRQUNMLFFBQXhCLE1BQU0sT0FBb0I7UUFDRixRQUF4QixNQUFNLEdBQUcsUUFBaUI7UUFDRixRQUF4QixNQUFNLEdBQUcsUUFBaUI7UUFDRixRQUF4QixNQUFNLEdBQUcsT0FBaUI7UUFDMEIsUUFBcEQsTUFBTSxHQUFHLE9BQU8sR0FBRyxPQUFPLGNBQUs7O21CQUFNLEVBQUUsS0FBSyxFQUFFO1lBQVMsS0FBSyxLQUFLLEtBQUs7UUFFdEUsUUFBUSxLQUFLLGdCQUFnQixVQUFVLEtBQUssUUFBUSxLQUFLO1FBQ2pDLFFBQXhCLE1BQU0sR0FBRyxPQUFpQjtRQUNGLFFBQXhCLE1BQU0sR0FBRyxRQUFpQjtRQUVnQixRQUExQyxVQUFVLEtBQUssUUFBUSxTQUFTLFVBQVk7UUFFNUMsT0FBUSxVQUFVLFNBQVMsU0FBUyxLQUFLLEVBQUUsR0FBRyxLQUFLLEtBQUs7UUFDeEQsUUFBUSxLQUFLLGdCQUFnQjtRQUNMLFFBQXhCLE1BQU0sR0FBRyxRQUFpQjtRQUNFLFFBQTVCLE1BQU0sR0FBRyxPQUFPLEdBQUcsU0FBVztRQUNzQixRQUFwRCxNQUFNLEdBQUcsT0FBTyxHQUFHLE9BQU8sY0FBSzs7bUJBQU0sRUFBRSxLQUFLLEVBQUU7WUFBUyxLQUFLLEtBQUs7Ozs7UUFJakUsT0FBTyxLQUFLLFFBQVE7UUFDcEIsT0FBTyxNQUFNLEtBQUssS0FBSztRQUN2QixHQUFHLFVBQVUsTUFBTSxJQUFJLE9BQU0sVUFBVTtRQUN2QyxHQUFHLGNBQWMsS0FBSztRQUN0QixNQUFPO1FBRVA7UUFDQSxNQUFNLFVBQVUsT0FBTyxLQUFLLEVBQUUsR0FBRyxLQUFLLEtBQUssS0FBSztRQUNoRCxNQUFNLFNBQVUsT0FBTyxLQUFLLFFBQVEsUUFBUTtRQUU1QyxRQUFRLEtBQUssZ0JBQWdCLFVBQVUsU0FBUyxNQUFNO1FBQzFCLFFBQTVCLE1BQU0sY0FBSzs7bUJBQU0sRUFBRTtZQUFZLGFBQWE7UUFDaEIsUUFBNUIsTUFBTSxjQUFLOzttQkFBTSxFQUFFO1lBQVksV0FBVztRQUUxQyxHQUFHLGNBQWMsS0FBSztRQUN0QixRQUFRLEtBQUssZ0JBQWdCLFVBQVUsU0FBUyxNQUFNO1FBQ0YsUUFBcEQsTUFBTSxHQUFHLE9BQU8sR0FBRyxPQUFPLGNBQUs7O21CQUFNLEVBQUUsS0FBSyxFQUFFO1lBQVMsS0FBSyxLQUFLLEtBQUs7UUFFdEUsTUFBTSxVQUFVLFNBQVMsTUFBTSxRQUFRLE1BQU07ZUFDdEMsTUFBTTtRQUNrQixRQUEvQixVQUFVLFNBQVMsTUFBTSxNQUFRO1FBRXlCLFFBQTFELFVBQVUsT0FBTyxnQkFBZ0IsU0FBUyxnQkFBa0I7UUFDNUQsR0FBRyxPQUFPLE1BQUssVUFBVSxLQUFLLE1BQU0ifQ==
