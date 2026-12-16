var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var edits, file, hunk, one, ops, out, patch, root, tail, text, two

import fs from "fs"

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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZG9kby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9kb2RvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQUksU0FBQTs7T0FDTSxVQUFBO0lBQVM7SUFBTTs7T0FDTixXQUFQOztPQUNPLFdBQVo7OztBQUVQLGlCQUFPLFVBQVMsVUFBUzs7OztJQUNyQixXQUFXLE1BQU0saUJBQVE7O3NCQUFNLEVBQUUsR0FBTTtPQUFNO0lBQzdDLFdBQVcsTUFBTSxpQkFBUTs7c0JBQU0sRUFBRSxHQUFNO09BQU07WUFDN0MsU0FBUyxTQUFTLFNBQVMsU0FBUyxTQUFTLFNBQVMsU0FBUyxTQUFTLE1BQU07Ozs7OztRQU0xRSxPQUFPLEtBQUssRUFBRSxHQUFHLEtBQUssS0FBSyxLQUFLO1FBQ0ksUUFBcEMsS0FBSyxRQUFRLFlBQVksS0FBYTtRQUNGLFFBQXBDLEtBQUssUUFBUSxZQUFZLEtBQWE7UUFDRixRQUFwQyxLQUFLLFFBQVEsZ0JBQXlCO1FBQ0YsUUFBcEMsS0FBSyxRQUFRLFlBQVksUUFBYTtRQUV0QyxPQUFPLEtBQUssRUFBRSxHQUFHLE9BQU8sT0FBTyxLQUFLLEVBQUUsR0FBRyxLQUFLLEtBQUs7UUFDVixRQUF6QyxLQUFLLFFBQVEsdUJBQXVCLEtBQU87UUFFM0MsUUFBUSxLQUFLLEVBQUUsR0FBRyxLQUFLLEtBQUssK0JBQStCLEtBQUs7UUFDbkMsUUFBN0IsS0FBSyxRQUFRLFVBQVUsTUFBUTs7OztRQUkvQixRQUFRLE9BQU8sS0FBSyxFQUFFLEdBQUcsS0FBSyxVQUFVLE9BQU8sS0FBSyxFQUFFLEdBQUcsS0FBSztRQUNyQyxRQUF6QixLQUFLLFNBQVMsSUFBSSxPQUFTO1FBQ0YsUUFBekIsS0FBSyxTQUFTLElBQUksT0FBUztRQUVtRCxRQUE5RSxLQUFLLFdBQVcsT0FBTyxLQUFLLFdBQVcsT0FBTyxLQUFLLEVBQUUsR0FBRyxLQUFLLFVBQVUsT0FBUztRQUNJLFFBQXBGLEtBQUssV0FBVyxTQUFTLE1BQU0sV0FBVyxPQUFPLEtBQUssRUFBRSxHQUFHLEtBQUssVUFBVSxPQUFZO1FBQ0YsUUFBcEYsS0FBSyxXQUFXLFNBQVMsU0FBUyxXQUFXLE9BQU8sS0FBSyxFQUFFLEdBQUcsS0FBSyxVQUFVLE9BQVM7Ozs7UUFJdEYsT0FBUSxLQUFLLEtBQUssY0FBYyxZQUFZO1FBQzVDLFFBQVEsS0FBSyxnQkFBZ0I7UUFDTCxRQUF4QixNQUFNLE9BQW9CO1FBQ0YsUUFBeEIsTUFBTSxHQUFHLFFBQWlCO1FBQ0YsUUFBeEIsTUFBTSxHQUFHLFFBQWlCO1FBQ0YsUUFBeEIsTUFBTSxHQUFHLE9BQWlCO1FBQzBCLFFBQXBELE1BQU0sR0FBRyxPQUFPLEdBQUcsT0FBTyxjQUFLOzttQkFBTSxFQUFFLEtBQUssRUFBRTtZQUFTLEtBQUssS0FBSyxLQUFLO1FBRXRFLFFBQVEsS0FBSyxnQkFBZ0IsS0FBSyxLQUFLLFFBQVEsS0FBSztRQUM1QixRQUF4QixNQUFNLEdBQUcsT0FBaUI7UUFDRixRQUF4QixNQUFNLEdBQUcsUUFBaUI7UUFFVyxRQUFyQyxLQUFLLEtBQUssUUFBUSxTQUFTLFVBQVk7UUFFdkMsT0FBUSxLQUFLLFNBQVMsU0FBUyxLQUFLLEVBQUUsR0FBRyxLQUFLLEtBQUs7UUFDbkQsUUFBUSxLQUFLLGdCQUFnQjtRQUNMLFFBQXhCLE1BQU0sR0FBRyxRQUFpQjtRQUNFLFFBQTVCLE1BQU0sR0FBRyxPQUFPLEdBQUcsU0FBVztRQUNzQixRQUFwRCxNQUFNLEdBQUcsT0FBTyxHQUFHLE9BQU8sY0FBSzs7bUJBQU0sRUFBRSxLQUFLLEVBQUU7WUFBUyxLQUFLLEtBQUs7Ozs7UUFJakUsT0FBTyxLQUFLLFFBQVE7UUFDcEIsT0FBTyxNQUFNLEtBQUssS0FBSztRQUN2QixHQUFHLFVBQVUsTUFBTSxJQUFJLE9BQU0sVUFBVTtRQUN2QyxHQUFHLGNBQWMsS0FBSztRQUN0QixNQUFPO1FBRVA7UUFDQSxNQUFNLFVBQVUsT0FBTyxLQUFLLEVBQUUsR0FBRyxLQUFLLEtBQUssS0FBSztRQUNoRCxNQUFNLFNBQVUsT0FBTyxLQUFLLFFBQVEsUUFBUTtRQUU1QyxRQUFRLEtBQUssZ0JBQWdCLEtBQUssU0FBUyxNQUFNO1FBQ3JCLFFBQTVCLE1BQU0sY0FBSzs7bUJBQU0sRUFBRTtZQUFZLGFBQWE7UUFDaEIsUUFBNUIsTUFBTSxjQUFLOzttQkFBTSxFQUFFO1lBQVksV0FBVztRQUUxQyxHQUFHLGNBQWMsS0FBSztRQUN0QixRQUFRLEtBQUssZ0JBQWdCLEtBQUssU0FBUyxNQUFNO1FBQ0csUUFBcEQsTUFBTSxHQUFHLE9BQU8sR0FBRyxPQUFPLGNBQUs7O21CQUFNLEVBQUUsS0FBSyxFQUFFO1lBQVMsS0FBSyxLQUFLLEtBQUs7UUFFdEUsR0FBRyxjQUFjLEtBQUs7UUFDVSxRQUFoQyxLQUFLLFNBQVMsTUFBTSxLQUFLLE9BQVMsS0FBSyxTQUFTLGFBQWEsTUFBTSxNQUFNLEdBQUcsU0FBUyxLQUFLLEtBQUssbUJBQW1CLEtBQUs7UUFDMUQsUUFBN0QsS0FBSyxTQUFTLE1BQU0sVUFBUyxLQUFLLFNBQVMsTUFBTSxLQUFLLE9BQVM7UUFFL0QsTUFBTSxVQUFVLFNBQVMsTUFBTSxRQUFRLE1BQU07ZUFDdEMsTUFBTTtRQUNhLFFBQTFCLEtBQUssU0FBUyxNQUFNLE1BQVE7UUFFeUIsUUFBckQsS0FBSyxPQUFPLGdCQUFnQixTQUFTLGdCQUFrQjtRQUN2RCxHQUFHLE9BQU8sTUFBSyxVQUFVLEtBQUssTUFBTSJ9
