var toExport = {}
var copy666, dupe, file, folder, gone, items, keep, lines, name, newText, oldItem, oldText, one, res, root, scratch, second, secret, text, third, trashRoot

import fs from "fs"

import nfs from "../nfs.js"
import slash from "../slash.js"
import testdir from "../testdir.js"


scratch = function (name, base)
{
    var root

    root = testdir(name,base)
    fs.mkdirSync(root,{recursive:true})
    return root
}
toExport["nfs"] = async function ()
{
    await section("listing a directory it cannot read logs nothing", async function ()
    {
        root = scratch('kxk-nfs-eacces')
        secret = slash.path(root,'secret')
        fs.mkdirSync(secret)
        fs.chmodSync(secret,0)
        lines = []
        keep = console.log
        console.log = function (...args)
        {
            return lines.push(args)
        }
        items = await nfs.list(secret,{recursive:false})
        console.log = keep
        fs.chmodSync(secret,493)
        compare(lines.length,0)
        compare(items.length,0)
    })
    await section("duplicating adds a copy suffix before the extension", async function ()
    {
        root = scratch('kxk-nfs-duplicate')
        file = slash.path(root,'test.txt')
        fs.writeFileSync(file,'hello')
        dupe = await nfs.duplicate(file)
        text = fs.readFileSync(dupe,'utf8')
        compare(slash.file(dupe),'test-copy.txt')
        compare(text,'hello')
    })
    await section("duplicating again continues the number, past gaps", async function ()
    {
        root = scratch('kxk-nfs-duplicate-again')
        file = slash.path(root,'test.txt')
        fs.writeFileSync(file,'hello')
        one = await nfs.duplicate(file)
        second = await nfs.duplicate(file)
        third = await nfs.duplicate(file)
        compare(slash.file(one),'test-copy.txt')
        compare(slash.file(second),'test-copy2.txt')
        compare(slash.file(third),'test-copy3.txt')
        root = scratch('kxk-nfs-duplicate-gap')
        file = slash.path(root,'test.txt')
        fs.writeFileSync(file,'hello')
        fs.writeFileSync(slash.path(root,'test-copy666.txt'),'old')
        dupe = await nfs.duplicate(file)
        compare(slash.file(dupe),'test-copy667.txt')
    })
    await section("duplicating a copy continues the original's chain", async function ()
    {
        root = scratch('kxk-nfs-duplicate-copy')
        file = slash.path(root,'test.txt')
        copy666 = slash.path(root,'test-copy666.txt')
        fs.writeFileSync(file,'hello')
        fs.writeFileSync(copy666,'old')
        dupe = await nfs.duplicate(copy666)
        compare(slash.file(dupe),'test-copy667.txt')
    })
    await section("duplicating a folder copies its contents", async function ()
    {
        root = scratch('kxk-nfs-duplicate-dir')
        folder = slash.path(root,'folder')
        fs.mkdirSync(folder)
        fs.writeFileSync(slash.path(folder,'inside.txt'),'inside')
        dupe = await nfs.duplicate(folder)
        text = fs.readFileSync(slash.path(dupe,'inside.txt'),'utf8')
        compare(slash.file(dupe),'folder-copy')
        compare(text,'inside')
    })
    await section("duplicating without an extension appends the suffix", async function ()
    {
        root = scratch('kxk-nfs-duplicate-noext')
        file = slash.path(root,'README')
        fs.writeFileSync(file,'docs')
        dupe = await nfs.duplicate(file)
        compare(slash.file(dupe),'README-copy')
    })
    await section("trashImmediate selects tmp and trash paths", async function ()
    {
        compare(nfs.trashImmediate('/tmp/a.txt'),true)
        compare(nfs.trashImmediate('/tmp'),true)
        compare(nfs.trashImmediate('/tmpfoo/a.txt'),false)
        compare(nfs.trashImmediate(slash.path(slash.home(),'tmp/a.txt')),true)
        compare(nfs.trashImmediate(slash.path(slash.home(),'.local/share/Trash/files/a.txt')),true)
        compare(nfs.trashImmediate(slash.path(slash.home(),'other/a.txt')),false)
    })
    await section("trashing a file in /tmp deletes it", async function ()
    {
        root = scratch('kxk-nfs-trash-tmp','/tmp')
        file = slash.path(root,'a.txt')
        fs.writeFileSync(file,'hello')
        res = await nfs.trash(file)
        gone = await nfs.exists(file)
        compare(res,file)
        compare(((gone != null)),false)
    })
    await section("trashing a file in ~/tmp deletes it", async function ()
    {
        root = scratch('kxk-nfs-trash',slash.path(slash.home(),'tmp'))
        file = slash.path(root,'a.txt')
        fs.writeFileSync(file,'hello')
        res = await nfs.trash(file)
        gone = await nfs.exists(file)
        compare(res,file)
        compare(((gone != null)),false)
    })
    await section("trashing a file in the trash deletes it", async function ()
    {
        file = slash.path(slash.home(),'.local/share/Trash/files',`${testdir.id()}-nfs-trash.txt`)
        fs.writeFileSync(file,'hello')
        res = await nfs.trash(file)
        gone = await nfs.exists(file)
        fs.rmSync(file,{force:true})
        compare(res,file)
        compare(((gone != null)),false)
    })
    await section("trashed items go into a timestamped hashed folder", async function ()
    {
        root = scratch('kxk-nfs-trash-stamp',slash.path(slash.home(),'.cache/opencode'))
        file = slash.path(root,'a.txt')
        fs.writeFileSync(file,'hello')
        res = await nfs.trash(file)
        folder = ''
        if (res)
        {
            folder = slash.file(slash.dir(res))
            fs.rmSync(slash.dir(res),{recursive:true,force:true})
        }
        compare(((res != null)),true)
        compare((/^\d{4}-\d{2}-\d{2}-\d{2}-\d{2}-\d{2}-[0-9a-f]{8}$/.test(folder)),true)
    })
    await section("trashing a file with a taken name keeps both", async function ()
    {
        trashRoot = slash.path(slash.home(),'.local/share/Trash/files')
        name = `${testdir.id()}-nfs-trash-collision.txt`
        oldItem = slash.path(trashRoot,name)
        root = scratch('kxk-nfs-trash-collision',slash.path(slash.home(),'.cache/opencode'))
        file = slash.path(root,name)
        fs.writeFileSync(file,'new')
        fs.mkdirSync(trashRoot,{recursive:true})
        fs.writeFileSync(oldItem,'old')
        res = await nfs.trash(file)
        gone = await nfs.exists(file)
        oldText = fs.readFileSync(oldItem,'utf8')
        newText = ''
        if (res)
        {
            newText = fs.readFileSync(res,'utf8')
        }
        fs.rmSync(oldItem,{force:true})
        if (res)
        {
            fs.rmSync(slash.dir(res),{recursive:true,force:true})
        }
        compare(((gone != null)),false)
        compare(((res != null)),true)
        compare(oldText,'old')
        compare(newText,'new')
    })
    await section("trashing a folder with a taken name keeps both", async function ()
    {
        trashRoot = slash.path(slash.home(),'.local/share/Trash/files')
        name = `${testdir.id()}-nfs-trash-collision-dir`
        oldItem = slash.path(trashRoot,name)
        root = scratch('kxk-nfs-trash-collision-dir',slash.path(slash.home(),'.cache/opencode'))
        folder = slash.path(root,name)
        fs.mkdirSync(folder,{recursive:true})
        fs.writeFileSync(slash.path(folder,'inside.txt'),'new')
        fs.mkdirSync(oldItem,{recursive:true})
        fs.writeFileSync(slash.path(oldItem,'inside.txt'),'old')
        res = await nfs.trash(folder)
        gone = await nfs.exists(folder)
        oldText = fs.readFileSync(slash.path(oldItem,'inside.txt'),'utf8')
        newText = ''
        if (res)
        {
            newText = fs.readFileSync(slash.path(res,'inside.txt'),'utf8')
        }
        fs.rmSync(oldItem,{recursive:true,force:true})
        if (res)
        {
            fs.rmSync(slash.dir(res),{recursive:true,force:true})
        }
        compare(((gone != null)),false)
        compare(((res != null)),true)
        compare(oldText,'old')
        compare(newText,'new')
    })
}
toExport["nfs"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibmZzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2t4ay90ZXN0L25mcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FDSSxTQUFBOztPQUNLLFVBQUE7T0FBSSxZQUFBO09BQU0sY0FBQTs7O0FBRW5CLG9CQUFVLE1BQUs7Ozs7SUFDWCxPQUFPLFFBQVEsS0FBSztJQUNwQixHQUFHLFVBQVUsTUFBSyxVQUFVO1dBQzVCOzs7Ozs7UUFNSSxPQUFPLFFBQVE7UUFDZixTQUFTLE1BQU0sS0FBSyxLQUFLO1FBRXpCLEdBQUcsVUFBVTtRQUNiLEdBQUcsVUFBVSxPQUFPO1FBRXBCO1FBQ0EsT0FBTyxRQUFRO1FBRWYsUUFBUSxnQkFBTzs7bUJBQVksTUFBTSxLQUFLOztRQUV0QyxjQUFTLElBQUksS0FBSyxRQUFPLFVBQVU7UUFFbkMsUUFBUSxNQUFNO1FBRWQsR0FBRyxVQUFVLE9BQU87UUFFUCxRQUFiLE1BQU0sT0FBUztRQUNGLFFBQWIsTUFBTSxPQUFTOzs7O1FBSWYsT0FBTyxRQUFRO1FBRWYsT0FBTyxNQUFNLEtBQUssS0FBSztRQUN2QixHQUFHLGNBQWMsS0FBSztRQUV0QixhQUFRLElBQUksVUFBVTtRQUN0QixPQUFPLEdBQUcsYUFBYSxLQUFLO1FBRVgsUUFBakIsTUFBTSxLQUFLLE1BQVE7UUFDZCxRQUFMLEtBQU87Ozs7UUFJUCxPQUFPLFFBQVE7UUFFZixPQUFPLE1BQU0sS0FBSyxLQUFLO1FBQ3ZCLEdBQUcsY0FBYyxLQUFLO1FBRXRCLFlBQVUsSUFBSSxVQUFVO1FBQ3hCLGVBQVUsSUFBSSxVQUFVO1FBQ3hCLGNBQVUsSUFBSSxVQUFVO1FBRUwsUUFBbkIsTUFBTSxLQUFLLEtBQVU7UUFDRixRQUFuQixNQUFNLEtBQUssUUFBVTtRQUNGLFFBQW5CLE1BQU0sS0FBSyxPQUFVO1FBRXJCLE9BQU8sUUFBUTtRQUVmLE9BQU8sTUFBTSxLQUFLLEtBQUs7UUFDdkIsR0FBRyxjQUFjLEtBQUs7UUFDdEIsR0FBRyxjQUFjLE1BQU0sS0FBSyxLQUFLLG9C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
//# sourceURL=../../../kode/kxk/test/nfs.kode
