var toExport = {}
var beforeUpgrade, created, createdChange, deleted, deletedChange, deletedPath, dir, events, file, keepError, keepLog, keepWarn, lines, nested, newDir, newFile, oldDir, oldFile, parentWatched, path, root, scratch, secret, secretWatched, sibling, siblingEvents, thrown, tmp, watching

import fs from "fs"

import slash from "../slash.js"
import post from "../post.js"
import nfs from "../nfs.js"
import watcher from "../watcher.js"
import testdir from "../testdir.js"

import util from "../util.js"
let sleep = util.sleep

events = []
post.on('file.change',(function (info)
{
    if (events)
    {
        return events.push(info)
    }
}).bind(this))

scratch = function (name)
{
    var root

    root = testdir(name)
    fs.mkdirSync(root,{recursive:true})
    return root
}

watching = async function (target, opt)
{
    watcher.close()
    watcher.debounce = 10
    watcher.maxDelay = 40
    events = []
    await watcher.watch(target,opt)
    return await sleep(20)
}
toExport["ignore"] = async function ()
{
    compare(watcher.ignoredPath('/p/.claude/worktrees'),true)
    compare(watcher.ignoredPath('/p/node_modules'),true)
    compare(watcher.ignoredPath('/p/.git'),true)
    compare(watcher.ignoredPath('/p/.claude'),false)
    compare(watcher.ignoredPath('/p/.claude/worktrees/w'),false)
    compare(watcher.ignoredPath('/p/.claude/worktrees/w/kode/a.kode'),false)
    compare(watcher.ignoredPath('/p/AGENTS.md'),false)
    compare(watcher.ignoredPath('/p/js/a.js'),false)
}
toExport["ignore"]._section_ = true
toExport["watcher"] = async function ()
{
    await section("no read error logs", async function ()
    {
        root = scratch('ked-watcher-eacces')
        secret = slash.path(root,'secret')
        fs.mkdirSync(secret)
        fs.chmodSync(secret,0)
        lines = []
        keepLog = console.log
        keepWarn = console.warn
        keepError = console.error
        console.log = function (...args)
        {
            return lines.push(args)
        }
        console.warn = function (...args)
        {
            return lines.push(args)
        }
        console.error = function (...args)
        {
            return lines.push(args)
        }
        thrown = null
        try
        {
            await watching(root)
        }
        catch (err)
        {
            thrown = err
        }
        parentWatched = watcher.watchers[root] !== undefined
        secretWatched = watcher.watchers[secret] !== undefined
        watcher.close()
        console.log = keepLog
        console.warn = keepWarn
        console.error = keepError
        fs.chmodSync(secret,493)
        compare((thrown === null),true)
        compare(lines.length,0)
        compare(parentWatched,true)
        compare(secretWatched,false)
    })
    await section("creates emit one create event", async function ()
    {
        root = scratch('ked-watcher-create')
        await watching(root)
        fs.writeFileSync(slash.path(root,'a.txt'),'hello')
        await sleep(80)
        compare(events.length,1)
        compare(events[0].change,'create')
        compare(events[0].path,slash.path(root,'a.txt'))
    })
    await section("modifications emit one modify event", async function ()
    {
        root = scratch('ked-watcher-modify')
        file = slash.path(root,'a.txt')
        fs.writeFileSync(file,'hello')
        await watching(root)
        fs.writeFileSync(file,'hello world')
        await sleep(80)
        compare(events.length,1)
        compare(events[0].change,'modify')
        compare(events[0].path,file)
    })
    await section("deletions emit one delete event", async function ()
    {
        root = scratch('ked-watcher-delete')
        file = slash.path(root,'a.txt')
        fs.writeFileSync(file,'hello')
        await watching(root)
        fs.rmSync(file)
        await sleep(80)
        compare(events.length,1)
        compare(events[0].change,'delete')
        compare(events[0].path,file)
    })
    await section("renames emit one rename event", async function ()
    {
        root = scratch('ked-watcher-rename')
        oldFile = slash.path(root,'a.txt')
        newFile = slash.path(root,'b.txt')
        fs.writeFileSync(oldFile,'hello')
        await watching(root)
        fs.renameSync(oldFile,newFile)
        await sleep(80)
        compare(events.length,1)
        compare(events[0].change,'rename')
        compare(events[0].path,newFile)
        compare(events[0].oldPath,oldFile)
    })
    await section("copies emit one create event", async function ()
    {
        root = scratch('ked-watcher-copy')
        oldFile = slash.path(root,'a.txt')
        newFile = slash.path(root,'b.txt')
        fs.writeFileSync(oldFile,'hello')
        await watching(root)
        fs.copyFileSync(oldFile,newFile)
        await sleep(80)
        compare(events.length,1)
        compare(events[0].change,'create')
        compare(events[0].path,newFile)
    })
    await section("atomic saves emit one modify and no temp events", async function ()
    {
        root = scratch('ked-watcher-atomic')
        file = slash.path(root,'a.txt')
        tmp = slash.path(root,'.a.txt.tmp')
        fs.writeFileSync(file,'old')
        await watching(root)
        fs.writeFileSync(tmp,'new')
        fs.renameSync(tmp,file)
        await sleep(80)
        compare(events.length,1)
        compare(events[0].change,'modify')
        compare(events[0].path,file)
    })
    await section("nfs.write emits one modify event", async function ()
    {
        root = scratch('ked-watcher-nfswrite')
        file = slash.path(root,'a.txt')
        fs.writeFileSync(file,'old')
        await watching(root)
        await nfs.write(file,'new')
        await sleep(80)
        compare(events.length,1)
        compare(events[0].change,'modify')
        compare(events[0].path,file)
    })
    await section("directories emit one create and one delete event", async function ()
    {
        root = scratch('ked-watcher-dirs')
        dir = slash.path(root,'folder')
        await watching(root)
        fs.mkdirSync(dir)
        fs.writeFileSync(slash.path(dir,'inside.txt'),'hello')
        await sleep(80)
        created = events.length
        createdChange = (events[0] != null ? events[0].change : undefined)
        path = (events[0] != null ? events[0].path : undefined)
        events = []
        fs.rmSync(dir,{recursive:true,force:true})
        await sleep(80)
        deleted = events.length
        deletedChange = (events[0] != null ? events[0].change : undefined)
        deletedPath = (events[0] != null ? events[0].path : undefined)
        compare(created,1)
        compare(createdChange,'create')
        compare(path,dir)
        compare(deleted,1)
        compare(deletedChange,'delete')
        compare(deletedPath,dir)
    })
    await section("directory renames emit one rename event", async function ()
    {
        root = scratch('ked-watcher-dirrename')
        oldDir = slash.path(root,'old')
        newDir = slash.path(root,'new')
        fs.mkdirSync(oldDir)
        fs.writeFileSync(slash.path(oldDir,'inside.txt'),'hello')
        await watching(root)
        fs.renameSync(oldDir,newDir)
        await sleep(80)
        compare(events.length,1)
        compare(events[0].change,'rename')
        compare(events[0].path,newDir)
        compare(events[0].oldPath,oldDir)
    })
    await section("directories created after watching are watched", async function ()
    {
        root = scratch('ked-watcher-newdir')
        await watching(root)
        dir = slash.path(root,'folder')
        fs.mkdirSync(dir)
        await sleep(80)
        events = []
        fs.writeFileSync(slash.path(dir,'inside.txt'),'hello')
        await sleep(80)
        compare(events.length,1)
        compare(events[0].change,'create')
        compare(events[0].path,slash.path(dir,'inside.txt'))
    })
    await section("ignored directories are not watched", async function ()
    {
        root = scratch('ked-watcher-ignored')
        await watching(root)
        dir = slash.path(root,'node_modules')
        fs.mkdirSync(dir)
        fs.writeFileSync(slash.path(dir,'inside.txt'),'hello')
        await sleep(80)
        compare(events.length,0)
    })
    await section("non-recursive watches are upgraded to recursive", async function ()
    {
        root = scratch('ked-watcher-upgrade')
        fs.mkdirSync(slash.path(root,'sub'))
        fs.writeFileSync(slash.path(root,'package.json'),'{}')
        fs.writeFileSync(slash.path(root,'a.txt'),'hello')
        nested = slash.path(root,'sub/b.txt')
        fs.writeFileSync(nested,'hello')
        await watching(slash.path(root,'a.txt'),{recursive:false})
        fs.writeFileSync(nested,'changed')
        await sleep(80)
        beforeUpgrade = events.length
        await watcher.watch(nested)
        await sleep(20)
        fs.writeFileSync(nested,'changed again')
        await sleep(80)
        compare(beforeUpgrade,0)
        compare(events.length,1)
        compare(events[0].change,'modify')
        compare(events[0].path,nested)
    })
    await section("watching a file also reports its siblings", async function ()
    {
        root = scratch('ked-watcher-file')
        file = slash.path(root,'a.txt')
        sibling = slash.path(root,'b.txt')
        fs.writeFileSync(file,'hello')
        fs.writeFileSync(sibling,'hello')
        await watching(file)
        fs.writeFileSync(sibling,'changed')
        await sleep(80)
        siblingEvents = events.length
        fs.writeFileSync(file,'changed')
        await sleep(80)
        compare(siblingEvents,1)
        compare(events.length,2)
        compare(events[0].change,'modify')
        compare(events[0].path,sibling)
        compare(events[1].change,'modify')
        compare(events[1].path,file)
        watcher.close()
        watcher.debounce = 75
        watcher.maxDelay = 250
    })
}
toExport["watcher"]._section_ = true
toExport["watcher"]._slow_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2F0Y2hlci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9reGsvdGVzdC93YXRjaGVyLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUNJLFNBQUE7O09BQ0ssWUFBQTtPQUFNLFdBQUE7T0FBSyxVQUFBO09BQUksY0FBQTtPQUFRLGNBQUE7O09BQ3pCLFdBQUE7SUFBTzs7QUFFZDtBQUNBLEtBQUssR0FBRyx5QkFBZTs7UUFDQzs7ZUFBcEIsT0FBTyxLQUFLOzs7O0FBRWhCLG9CQUFVOzs7O0lBQ04sT0FBTyxRQUFRO0lBQ2YsR0FBRyxVQUFVLE1BQUssVUFBVTtXQUM1Qjs7O0FBRUosMkJBQVcsUUFBTzs7SUFDZCxRQUFRO0lBQ1IsUUFBUSxXQUFXO0lBQ25CLFFBQVEsV0FBVztJQUNuQjtVQUNFLFFBQVEsTUFBTSxPQUFPO2lCQUNyQixNQUFNOzs7O0lBSXNDLFFBQTlDLFFBQVEsWUFBWSx3QkFBNEI7SUFDRixRQUE5QyxRQUFRLFlBQVksbUJBQTRCO0lBQ0YsUUFBOUMsUUFBUSxZQUFZLFdBQTRCO0lBQ0YsUUFBOUMsUUFBUSxZQUFZLGNBQTRCO0lBQ0YsUUFBOUMsUUFBUSxZQUFZLDBCQUE0QjtJQUNTLFFBQXpELFFBQVEsWUFBWSxzQ0FBdUM7SUFDYixRQUE5QyxRQUFRLFlBQVksZ0JBQTRCO0lBQ0YsUUFBOUMsUUFBUSxZQUFZLGNBQTRCOzs7Ozs7O1FBTTVDLE9BQU8sUUFBUTtRQUNmLFNBQVMsTUFBTSxLQUFLLEtBQUs7UUFFekIsR0FBRyxVQUFVO1FBQ2IsR0FBRyxVQUFVLE9BQU87UUFFcEI7UUFDQSxVQUFVLFFBQVE7UUFDbEIsV0FBVyxRQUFRO1FBQ25CLFlBQVksUUFBUTtRQUVwQixRQUFRLGdCQUFPOzttQkFBWSxNQUFNLEtBQUs7O1FBQ3RDLFFBQVEsaUJBQVE7O21CQUFZLE1BQU0sS0FBSzs7UUFDdkMsUUFBUSxrQkFBUzs7bUJBQVksTUFBTSxLQUFLOztRQUV4QyxTQUFTOzs7a0JBR0gsU0FBUzs7ZUFDVDs7WUFDRixTQUFTOztRQUVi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
//# sourceURL=../../../kode/kxk/test/watcher.kode
