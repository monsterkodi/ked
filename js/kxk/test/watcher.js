var toExport = {}
var beforeUpgrade, created, createdChange, deleted, deletedChange, deletedPath, dir, events, file, keepError, keepLog, keepWarn, lines, nested, newDir, newFile, oldDir, oldFile, parentWatched, path, quiet, root, scratch, secret, secretWatched, settle, sibling, siblingEvents, thrown, tmp, watching

import fs from "fs"

import slash from "../slash.js"
import post from "../post.js"
import nfs from "../nfs.js"
import watcher from "../watcher.js"

import util from "../util.js"
let sleep = util.sleep
let testDir = util.testDir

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

    root = testDir(name)
    fs.mkdirSync(root,{recursive:true})
    return root
}

quiet = function ()
{
    return sleep(30)
}

settle = async function (n)
{
    var limit

    limit = Date.now() + 2000
    while (events.length < n && Date.now() < limit)
    {
        await sleep(1)
    }
    return await quiet()
}

watching = async function (target, opt)
{
    watcher.close()
    watcher.debounce = 10
    watcher.maxDelay = 40
    events = []
    return await watcher.watch(target,opt)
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
            await quiet()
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
        await settle(1)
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
        await settle(1)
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
        await settle(1)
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
        await settle(1)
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
        await settle(1)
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
        await settle(1)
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
        await settle(1)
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
        await settle(1)
        created = events.length
        createdChange = (events[0] != null ? events[0].change : undefined)
        path = (events[0] != null ? events[0].path : undefined)
        events = []
        fs.rmSync(dir,{recursive:true,force:true})
        await settle(1)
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
        await settle(1)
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
        await settle(1)
        events = []
        fs.writeFileSync(slash.path(dir,'inside.txt'),'hello')
        await settle(1)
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
        await quiet()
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
        await quiet()
        beforeUpgrade = events.length
        await watcher.watch(nested)
        fs.writeFileSync(nested,'changed again')
        await settle(1)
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
        await settle(1)
        siblingEvents = events.length
        fs.writeFileSync(file,'changed')
        await settle(2)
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2F0Y2hlci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9reGsvdGVzdC93YXRjaGVyLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUNJLFNBQUE7O09BQ0ssWUFBQTtPQUFNLFdBQUE7T0FBSyxVQUFBO09BQUksY0FBQTs7T0FDakIsV0FBQTtJQUFPO0lBQU07O0FBRXBCO0FBQ0EsS0FBSyxHQUFHLHlCQUFlOztRQUNDOztlQUFwQixPQUFPLEtBQUs7Ozs7QUFFaEIsb0JBQVU7Ozs7SUFDTixPQUFPLFFBQVE7SUFDZixHQUFHLFVBQVUsTUFBSyxVQUFVO1dBQzVCOzs7QUFFSjs7V0FBVyxNQUFNOzs7QUFFakIseUJBQVM7Ozs7SUFDTCxRQUFRLEtBQUssUUFBUTtXQUNmLE9BQU8sU0FBUyxLQUFNLEtBQUssUUFBUTs7Y0FDbkMsTUFBTTs7aUJBQ1Y7OztBQUVOLDJCQUFXLFFBQU87O0lBQ2QsUUFBUTtJQUNSLFFBQVEsV0FBVztJQUNuQixRQUFRLFdBQVc7SUFDbkI7aUJBQ0UsUUFBUSxNQUFNLE9BQU87Ozs7SUFJdUIsUUFBOUMsUUFBUSxZQUFZLHdCQUE0QjtJQUNGLFFBQTlDLFFBQVEsWUFBWSxtQkFBNEI7SUFDRixRQUE5QyxRQUFRLFlBQVksV0FBNEI7SUFDRixRQUE5QyxRQUFRLFlBQVksY0FBNEI7SUFDRixRQUE5QyxRQUFRLFlBQVksMEJBQTRCO0lBQ1MsUUFBekQsUUFBUSxZQUFZLHNDQUF1QztJQUNiLFFBQTlDLFFBQVEsWUFBWSxnQkFBNEI7SUFDRixRQUE5QyxRQUFRLFlBQVksY0FBNEI7Ozs7Ozs7UUFNNUMsT0FBTyxRQUFRO1FBQ2YsU0FBUyxNQUFNLEtBQUssS0FBSztRQUV6QixHQUFHLFVBQVU7UUFDYixHQUFHLFVBQVUsT0FBTztRQUVwQjtRQUNBLFVBQVUsUUFBUTtRQUNsQixXQUFXLFFBQVE7UUFDbkIsWUFBWSxRQUFRO1FBRXBCLFFBQVEsZ0JBQU87O21CQUFZLE1BQU0sS0FBSzs7UUFDdEMsUUFBUSxpQkFBUTs7bUJBQVksTUFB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
//# sourceURL=../../../kode/kxk/test/watcher.kode
