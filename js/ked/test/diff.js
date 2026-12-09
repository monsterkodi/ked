var toExport = {}
var added, deleted, drows, edge, fpatch, ghunk, ghunkFor, ghunkOf, kinds, left, ops, patch, right, rows, text, worked

import belt from "../edit/tool/belt.js"

worked = `diff --git a/kode/ked/edit/editor.kode b/kode/ked/edit/editor.kode
index 1a2b3c4..5d6e7f8 100644
--- a/kode/ked/edit/editor.kode
+++ b/kode/ked/edit/editor.kode
@@ -10,7 +10,7 @@ ■editor□draw
     onKey: key event ->

         ⮐ if not @hasFocus()
-        log 'key' key
-        @handle key
+        @handle key event
+        @redraw()

     onBlur: =>`
edge = `diff --git a/bin b/bin
index bdc955b..8835708 100644
Binary files a/bin and b/bin differ
diff --git a/n b/n
new file mode 100644
index 0000000..3e75765
--- /dev/null
+++ b/n
@@ -0,0 +1 @@
+new
diff --git a/r b/r2
similarity index 100%
rename from r
rename to r2
diff --git a/x b/x
index de98044..36ef1ba 100644
--- a/x
+++ b/x
@@ -1,3 +1,3 @@
 a
-b
-c
+B
+c
\\ No newline at end of file
diff --git a/gone b/gone
deleted file mode 100644
index 3e75765..0000000
--- a/gone
+++ /dev/null
@@ -1,2 +0,0 @@
-one
-two`

ghunkOf = function (text)
{
    return belt.patchForGitDiff(text)[0].ghunks[0]
}

ops = function (ghunk)
{
    return ghunk.dlines.map(function (l)
    {
        return [l.op,l.old,l.new,l.text]
    })
}

kinds = function (drows)
{
    return drows.map(function (r)
    {
        return [r.kind,r.num]
    })
}

ghunkFor = function (dels, adds)
{
    var text

    text = ['diff --git a/f b/f','--- a/f','+++ b/f',`@@ -1,${dels.length} +1,${adds.length} @@`]
    text = text.concat(dels.map(function (l)
    {
        return '-' + l
    }))
    text = text.concat(adds.map(function (l)
    {
        return '+' + l
    }))
    return ghunkOf(text.join('\n'))
}
toExport["tool diff"] = async function ()
{
    await section("patchForGitDiff", async function ()
    {
        patch = belt.patchForGitDiff(worked)
        compare(patch.length,1)
        fpatch = patch[0]
        compare(fpatch.status,'modified')
        compare(fpatch.oldPath,'kode/ked/edit/editor.kode')
        compare(fpatch.newPath,'kode/ked/edit/editor.kode')
        compare(fpatch.binary,false)
        compare(fpatch.ghunks.length,1)
        ghunk = fpatch.ghunks[0]
        compare([ghunk.oldStart,ghunk.oldCount,ghunk.newStart,ghunk.newCount],[9,7,9,7])
        compare(ghunk.header,'■editor□draw')
        compare(ops(ghunk),[[' ',9,9,'    onKey: key event ->'],[' ',10,10,''],[' ',11,11,'        ⮐ if not @hasFocus()'],['-',12,null,"        log 'key' key"],['-',13,null,'        @handle key'],['+',null,12,'        @handle key event'],['+',null,13,'        @redraw()'],[' ',14,14,''],[' ',15,15,'    onBlur: =>']])
        compare(ghunk.couples,[[4,5]])
        compare(belt.patchForGitDiff(''),[])
        compare(belt.patchForGitDiff('commit 123\n\n    message'),[])
    })
    await section("file states", async function ()
    {
        patch = belt.patchForGitDiff(edge)
        compare(patch.map(function (f)
        {
            return [f.status,f.oldPath,f.newPath,f.binary,f.ghunks.length]
        }),[['modified','bin','bin',true,0],['added',null,'n',false,1],['renamed','r','r2',false,0],['modified','x','x',false,1],['deleted','gone',null,false,1]])
        added = patch[1].ghunks[0]
        compare([added.oldStart,added.oldCount,added.newStart,added.newCount],[0,0,0,1])
        compare(ops(added),[['+',null,0,'new']])
        deleted = patch[4].ghunks[0]
        compare([deleted.oldStart,deleted.oldCount,deleted.newStart,deleted.newCount],[0,2,0,0])
        compare(ops(deleted),[['-',0,null,'one'],['-',1,null,'two']])
    })
    await section("no newline at end of file", async function ()
    {
        ghunk = belt.patchForGitDiff(edge)[3].ghunks[0]
        compare(ghunk.dlines.map(function (l)
        {
            return l.noeol
        }),[false,false,false,false,true])
        compare(ops(ghunk).slice(-1)[0],['+',null,2,'c'])
        ghunk = ghunkOf(['diff --git a/f b/f','--- a/f','+++ b/f','@@ -1 +1 @@','-a','\\ No newline at end of file','+b'].join('\n'))
        compare(ghunk.dlines.map(function (l)
        {
            return l.noeol
        }),[true,false])
    })
    await section("context lines", async function ()
    {
        ghunk = ghunkOf(['diff --git a/f b/f','--- a/f','+++ b/f','@@ -4,2 +4,2 @@ head',' ','-a','+b'].join('\n'))
        compare(ops(ghunk),[[' ',3,3,''],['-',4,null,'a'],['+',null,4,'b']])
        compare(ghunk.header,'head')
    })
    await section("paths", async function ()
    {
        fpatch = belt.patchForGitDiff(['diff --git a/my file b/my file','--- a/my file\t','+++ b/my file\t','@@ -1 +1 @@','-a','+b'].join('\n'))[0]
        compare([fpatch.oldPath,fpatch.newPath],['my file','my file'])
        fpatch = belt.patchForGitDiff(['diff --git a/a b/b b/a b/b','Binary files a/a b/b and b/a b/b differ'].join('\n'))[0]
        compare([fpatch.oldPath,fpatch.newPath],['a b/b','a b/b'])
        fpatch = belt.patchForGitDiff(['diff --git "a/\\303\\266" "b/\\303\\266"','--- "a/\\303\\266"','+++ "b/\\303\\266"','@@ -1 +1 @@','-a','+b'].join('\n'))[0]
        compare([fpatch.oldPath,fpatch.newPath],['ö','ö'])
    })
    await section("several ghunks and files", async function ()
    {
        text = `diff --git a/a b/a
--- a/a
+++ b/a
@@ -1 +1 @@
-x
+y
@@ -10,0 +11,2 @@ f
+p
+q
diff --git a/b b/b
--- a/b
+++ b/b
@@ -3 +2,0 @@
-z`
        patch = belt.patchForGitDiff(text)
        compare(patch.map(function (f)
        {
            return f.newPath
        }),['a','b'])
        compare(patch[0].ghunks.map(function (g)
        {
            return [g.oldStart,g.oldCount,g.newStart,g.newCount,g.header]
        }),[[0,1,0,1,''],[10,0,10,2,'f']])
        compare(ops(patch[0].ghunks[1]),[['+',null,10,'p'],['+',null,11,'q']])
        compare(ops(patch[1].ghunks[0]),[['-',2,null,'z']])
    })
    await section("couplesForGhunk", async function ()
    {
        compare(belt.couplesForGhunk(ghunkFor(['@handle key'],['@handle key event'])),[[0,1]])
        compare(belt.couplesForGhunk(ghunkFor(['log key'],['@redraw()'])),[])
        compare(belt.couplesForGhunk(ghunkFor(['a = 1','b = 2'],['a = 3','b = 4'])),[[0,2],[1,3]])
        compare(belt.couplesForGhunk(ghunkFor(['first line','a = 1'],['a = 2'])),[[1,2]])
        compare(belt.couplesForGhunk(ghunkFor(['a = 1'],['other text','a = 2'])),[[0,2]])
        compare(belt.couplesForGhunk(ghunkFor([],['a'])),[])
        compare(belt.couplesForGhunk(ghunkFor(['a'],[])),[])
        compare(belt.couplesForGhunk(ghunkFor(['    '],['  '])),[[0,1]])
        ghunk = ghunkFor(['log key'],['@redraw()'])
        compare(belt.couplesForGhunk(ghunk,0),[[0,1]])
        compare(belt.couplesForGhunk(ghunkFor(['a b c d'],['a b c x']),1),[])
        compare(belt.couplesForGhunk(ghunkFor(['a b c d'],['a b c d']),1),[[0,1]])
    })
    await section("couples of separated runs", async function ()
    {
        text = ['diff --git a/f b/f','--- a/f','+++ b/f','@@ -1,3 +1,3 @@','-a = 1','+a = 2',' keep','-b = 1','+b = 2'].join('\n')
        compare(belt.couplesForGhunk(ghunkOf(text)),[[0,1],[3,4]])
    })
    await section("emphSpansForCouple", async function ()
    {
        ghunk = ghunkOf(worked)
        compare(belt.emphSpansForCouple(ghunk,[4,5]),{old:[],new:[[19,25]]})
        ghunk = ghunkFor(['a = foo(1)'],['a = bar(1)'])
        compare(belt.emphSpansForCouple(ghunk,[0,1]),{old:[[4,7]],new:[[4,7]]})
        ghunk = ghunkFor(['x 🌾 old y'],['x 🌾 new y'])
        compare(belt.emphSpansForCouple(ghunk,[0,1]),{old:[[4,7]],new:[[4,7]]})
        ghunk = ghunkFor(['a.b.c'],['a.x.y.c'])
        compare(belt.emphSpansForCouple(ghunk,[0,1]),{old:[[2,3]],new:[[2,5]]})
    })
    await section("dualRowsForPatch", async function ()
    {
        ;({left, right} = belt.dualRowsForPatch(belt.patchForGitDiff(worked)))
        compare(left.length,right.length)
        compare(kinds(left),[['file',null],['ghunk',null],['ctx',9],['ctx',10],['ctx',11],['del',12],['del',13],['fill',null],['ctx',14],['ctx',15]])
        compare(kinds(right),[['file',null],['ghunk',null],['ctx',9],['ctx',10],['ctx',11],['fill',null],['add',12],['add',13],['ctx',14],['ctx',15]])
        compare(left[0],{kind:'file',text:'kode/ked/edit/editor.kode',num:null,fi:0})
        compare(left[1],{kind:'ghunk',text:'■editor□draw',num:null,fi:0,gi:0})
        compare(left[5],{kind:'del',text:"        log 'key' key",num:12,fi:0,gi:0,di:3})
        compare(left[6],{kind:'del',text:'        @handle key',num:13,fi:0,gi:0,di:4,emph:[]})
        compare(left[7],{kind:'fill',text:'',num:null,fi:0,gi:0})
        compare(right[6],{kind:'add',text:'        @handle key event',num:12,fi:0,gi:0,di:5,emph:[[19,25]]})
        compare(right[7],{kind:'add',text:'        @redraw()',num:13,fi:0,gi:0,di:6})
    })
    await section("single lines between couples share rows", async function ()
    {
        text = ['diff --git a/f b/f','--- a/f','+++ b/f','@@ -1,3 +1,4 @@','-one','-two','-a = 1','+uno','+a = 2','+p','+q'].join('\n')
        ;({left, right} = belt.dualRowsForPatch(belt.patchForGitDiff(text)))
        compare(kinds(left),[['file',null],['ghunk',null],['del',0],['del',1],['del',2],['fill',null],['fill',null]])
        compare(kinds(right),[['file',null],['ghunk',null],['add',0],['fill',null],['add',1],['add',2],['add',3]])
    })
    await section("files without ghunks", async function ()
    {
        ;({left, right} = belt.dualRowsForPatch(belt.patchForGitDiff(edge)))
        compare(left.filter(function (r)
        {
            return r.kind === 'file'
        }).map(function (r)
        {
            return r.text
        }),['bin','n','r','x','gone'])
        compare(right.filter(function (r)
        {
            return r.kind === 'file'
        }).map(function (r)
        {
            return r.text
        }),['bin','n','r2','x','gone'])
        compare(kinds(left).slice(0, 3),[['file',null],['file',null],['ghunk',null]])
        compare(kinds(right).slice(0, 4),[['file',null],['file',null],['ghunk',null],['add',0]])
        compare(kinds(right).slice(-3),[['ghunk',null],['fill',null],['fill',null]])
    })
    await section("singleRowsForPatch", async function ()
    {
        patch = belt.patchForGitDiff(worked)
        compare(kinds(belt.singleRowsForPatch(patch)),[['file',null],['ghunk',null],['ctx',9],['ctx',10],['ctx',11],['add',12],['add',13],['ctx',14],['ctx',15]])
        rows = belt.singleRowsForPatch(patch,true)
        compare(kinds(rows),[['file',null],['ghunk',null],['ctx',9],['ctx',10],['ctx',11],['del',null],['del',null],['add',12],['add',13],['ctx',14],['ctx',15]])
        compare(rows[6],{kind:'del',text:'        @handle key',num:null,fi:0,gi:0,di:4,emph:[]})
        compare(rows[7],{kind:'add',text:'        @handle key event',num:12,fi:0,gi:0,di:5,emph:[[19,25]]})
    })
    await section("drowIndexOfKind", async function ()
    {
        drows = [{kind:'file'},{kind:'ghunk'},{kind:'add'},{kind:'file'},{kind:'ctx'},{kind:'file'},{kind:'ghunk'},{kind:'ghunk'}]
        compare(belt.drowIndexOfKind(drows,0,1,'file'),3)
        compare(belt.drowIndexOfKind(drows,2,1,'file'),3)
        compare(belt.drowIndexOfKind(drows,3,1,'file'),5)
        compare(belt.drowIndexOfKind(drows,5,1,'file'),null)
        compare(belt.drowIndexOfKind(drows,5,-1,'file'),3)
        compare(belt.drowIndexOfKind(drows,4,-1,'file'),3)
        compare(belt.drowIndexOfKind(drows,3,-1,'file'),0)
        compare(belt.drowIndexOfKind(drows,0,-1,'file'),null)
        compare(belt.drowIndexOfKind([],0,1,'file'),null)
        compare(belt.drowIndexOfKind(drows,0,1,'ghunk'),1)
        compare(belt.drowIndexOfKind(drows,1,1,'ghunk'),6)
        compare(belt.drowIndexOfKind(drows,6,1,'ghunk'),7)
        compare(belt.drowIndexOfKind(drows,7,1,'ghunk'),null)
        compare(belt.drowIndexOfKind(drows,6,-1,'ghunk'),1)
        compare(belt.drowIndexOfKind(drows,1,-1,'ghunk'),null)
    })
    await section("gitDiffForNewFile", async function ()
    {
        compare(belt.gitDiffForNewFile('n','new\n'),['diff --git a/n b/n','new file mode 100644','--- /dev/null','+++ b/n','@@ -0,0 +1 @@','+new',''].join('\n'))
        fpatch = belt.patchForGitDiff(belt.gitDiffForNewFile('dir/my file','a\nb'))[0]
        compare([fpatch.status,fpatch.oldPath,fpatch.newPath],['added',null,'dir/my file'])
        compare(ops(fpatch.ghunks[0]),[['+',null,0,'a'],['+',null,1,'b']])
        compare(fpatch.ghunks[0].dlines.map(function (l)
        {
            return l.noeol
        }),[false,true])
        fpatch = belt.patchForGitDiff(belt.gitDiffForNewFile('empty',''))[0]
        compare([fpatch.status,fpatch.newPath,fpatch.ghunks.length],['added','empty',0])
    })
}
toExport["tool diff"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlmZi5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9kaWZmLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUNtQixXQUFQOztBQUVaLFNBQVM7Ozs7Ozs7Ozs7Ozs7O0FBaUJULE9BQU87Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFvQ1Asb0JBQVU7O1dBQVEsS0FBSyxnQkFBZ0IsTUFBTSxHQUFHLE9BQU87OztBQUV2RCxnQkFBTTs7V0FBUyxNQUFNLE9BQU8sY0FBSzs7Z0JBQU8sRUFBRSxHQUFHLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRTs7OztBQUUzRCxrQkFBUTs7V0FBUyxNQUFNLGNBQUs7O2dCQUFPLEVBQUUsS0FBSyxFQUFFOzs7O0FBRTVDLHFCQUFXLE1BQUs7Ozs7SUFDWixRQUFRLHFCQUFxQixVQUFVLG1CQUFtQixLQUFLLGFBQWEsS0FBSztJQUNqRixPQUFPLEtBQUssT0FBTyxLQUFLLGNBQUs7O2VBQU0sTUFBTTs7SUFDekMsT0FBTyxLQUFLLE9BQU8sS0FBSyxjQUFLOztlQUFNLE1BQU07O1dBQ3pDLFFBQVEsS0FBSyxLQUFLOzs7Ozs7UUFPZCxRQUFRLEtBQUssZ0JBQWdCO1FBRWhCLFFBQWIsTUFBTSxPQUFTO1FBRWYsU0FBUyxNQUFNO1FBRUEsUUFBZixPQUFPLE9BQVU7UUFDRixRQUFmLE9BQU8sUUFBVTtRQUNGLFFBQWYsT0FBTyxRQUFVO1FBQ0YsUUFBZixPQUFPLE9BQVU7UUFDSSxRQUFyQixPQUFPLE9BQU8sT0FBUztRQUV2QixRQUFRLE9BQU8sT0FBTztRQUV3QyxTQUE3RCxNQUFNLFNBQVMsTUFBTSxTQUFTLE1BQU0sU0FBUyxNQUFNLFdBQWEsRUFBRSxFQUFFLEVBQUU7UUFDMUQsUUFBYixNQUFNLE9BQVM7UUFFSixRQUFYLElBQUksU0FDQyxJQUFJLEVBQUssRUFBSyw0QkFDZCxJQUFJLEdBQUssR0FBSyxLQUNkLElBQUksR0FBSyxHQUFLLGlDQUNkLElBQUksR0FBSyxLQUFLLDBCQUNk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
