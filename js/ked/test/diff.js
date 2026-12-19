var toExport = {}
var added, deleted, drows, edge, fpatch, ghunk, left, patch, right, rows, text, worked

import belt from "../edit/tool/belt.js"

worked = `diff --git a/kode/ked/edit/editor.kode b/kode/ked/edit/editor.kode
index 1a2b3c4..5d6e7f8 100644
--- a/kode/ked/edit/editor.kode
+++ b/kode/ked/edit/editor.kode
@@ -10,7 +10,7 @@ ■editor□draw
     onKey: key event ->

         ⮐  if not @hasFocus()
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

function ghunkOf (text)
{
    return belt.patchForGitDiff(text)[0].ghunks[0]
}

function ops (ghunk)
{
    return ghunk.dlines.map(function (l)
    {
        return [l.op,l.old,l.new,l.text]
    })
}

function kinds (drows)
{
    return drows.map(function (r)
    {
        return [r.kind,r.num]
    })
}

function ghunkFor (dels, adds)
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
        compare(ops(ghunk),[[' ',9,9,'    onKey: key event ->'],[' ',10,10,''],[' ',11,11,'        ⮐  if not @hasFocus()'],['-',12,null,"        log 'key' key"],['-',13,null,'        @handle key'],['+',null,12,'        @handle key event'],['+',null,13,'        @redraw()'],[' ',14,14,''],[' ',15,15,'    onBlur: =>']])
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlmZi5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9kaWZmLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUNtQixXQUFQOztBQUVaLFNBQVM7Ozs7Ozs7Ozs7Ozs7O0FBaUJULE9BQU87Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7U0FvQ1AsU0FBVTs7V0FBUSxLQUFLLGdCQUFnQixNQUFNLEdBQUcsT0FBTzs7O1NBRXZELEtBQU07O1dBQVMsTUFBTSxPQUFPLGNBQUs7O2dCQUFPLEVBQUUsR0FBRyxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7Ozs7U0FFM0QsT0FBUTs7V0FBUyxNQUFNLGNBQUs7O2dCQUFPLEVBQUUsS0FBSyxFQUFFOzs7O1NBRTVDLFVBQVcsTUFBSzs7OztJQUNaLFFBQVEscUJBQXFCLFVBQVUsbUJBQW1CLEtBQUssYUFBYSxLQUFLO0lBQ2pGLE9BQU8sS0FBSyxPQUFPLEtBQUssY0FBSzs7ZUFBTSxNQUFNOztJQUN6QyxPQUFPLEtBQUssT0FBTyxLQUFLLGNBQUs7O2VBQU0sTUFBTTs7V0FDekMsUUFBUSxLQUFLLEtBQUs7Ozs7OztRQU9kLFFBQVEsS0FBSyxnQkFBZ0I7UUFFaEIsUUFBYixNQUFNLE9BQVM7UUFFZixTQUFTLE1BQU07UUFFQSxRQUFmLE9BQU8sT0FBVTtRQUNGLFFBQWYsT0FBTyxRQUFVO1FBQ0YsUUFBZixPQUFPLFFBQVU7UUFDRixRQUFmLE9BQU8sT0FBVTtRQUNJLFFBQXJCLE9BQU8sT0FBTyxPQUFTO1FBRXZCLFFBQVEsT0FBTyxPQUFPO1FBRXdDLFNBQTdELE1BQU0sU0FBUyxNQUFNLFNBQVMsTUFBTSxTQUFTLE1BQU0sV0FBYSxFQUFFLEVBQUUsRUFBRTtRQUMxRCxRQUFiLE1BQU0sT0FBUztRQUVKLFFBQVgsSUFBSSxTQUNDLElBQUksRUFBSyxFQUFLLDRCQUNkLElBQUksR0FBSyxHQUFLLEtBQ2QsSUFBSSxHQUFLLEdBQUssa0NBQ2QsSUFBSSxHQUFLLEtBQUssMEJBQ2QsSUFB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
