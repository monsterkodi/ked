var toExport = {}
var copy666, deep, dupe, file, folder, hidden, items, keep, lines, one, result, root, second, secret, text, third

import fs from "fs"

import nfs from "../nfs.js"
import slash from "../slash.js"
import util from "../util.js"

toExport["nfs"] = async function ()
{
    await section("listing a directory it cannot read logs nothing", async function ()
    {
        root = util.testDir('kxk-nfs-eacces')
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
    await section("a linked directory lists its items below the link", async function ()
    {
        root = util.testDir('kxk-nfs-link')
        fs.mkdirSync(slash.path(root,'real','sub'),{recursive:true})
        fs.writeFileSync(slash.path(root,'real','a.txt'),'a')
        fs.symlinkSync(slash.path(root,'real'),slash.path(root,'link'))
        items = await nfs.list(slash.path(root,'link'),{recursive:false})
        compare(items.map(function (i)
        {
            return i.path
        }),[slash.path(root,'link','a.txt'),slash.path(root,'link','sub')])
        items = await nfs.list(slash.path(root,'link'))
        compare(items.map(function (i)
        {
            return i.path
        }),[slash.path(root,'link','a.txt'),slash.path(root,'link','sub')])
    })
    await section("mkdir takes a mode and a recursive flag", async function ()
    {
        root = util.testDir('kxk-nfs-mkdir')
        deep = slash.path(root,'a','b')
        result = await nfs.mkdir(deep,{recursive:false})
        compare((result.error != null),true)
        compare(fs.existsSync(deep),false)
        await nfs.mkdir(deep)
        compare(fs.existsSync(deep),true)
        hidden = slash.path(root,'hidden')
        await nfs.mkdir(hidden,{mode:0o700})
        compare(fs.statSync(hidden).mode & 0o777,0o700)
    })
    await section("write takes a mode", async function ()
    {
        root = util.testDir('kxk-nfs-write')
        file = slash.path(root,'secret.txt')
        await nfs.write(file,'one',{mode:0o600})
        compare(fs.statSync(file).mode & 0o777,0o600)
        compare(fs.readFileSync(file,'utf8'),'one')
        await nfs.write(file,'two')
        compare(fs.statSync(file).mode & 0o777,0o600)
        await nfs.write(file,'three',{mode:0o644})
        compare(fs.statSync(file).mode & 0o777,0o644)
    })
    await section("duplicating adds a copy suffix before the extension", async function ()
    {
        root = util.testDir('kxk-nfs-duplicate')
        file = slash.path(root,'test.txt')
        fs.writeFileSync(file,'hello')
        dupe = await nfs.duplicate(file)
        text = fs.readFileSync(dupe,'utf8')
        compare(slash.file(dupe),'test-copy.txt')
        compare(text,'hello')
    })
    await section("duplicating again continues the number, past gaps", async function ()
    {
        root = util.testDir('kxk-nfs-duplicate-again')
        file = slash.path(root,'test.txt')
        fs.writeFileSync(file,'hello')
        one = await nfs.duplicate(file)
        second = await nfs.duplicate(file)
        third = await nfs.duplicate(file)
        compare(slash.file(one),'test-copy.txt')
        compare(slash.file(second),'test-copy2.txt')
        compare(slash.file(third),'test-copy3.txt')
        root = util.testDir('kxk-nfs-duplicate-gap')
        file = slash.path(root,'test.txt')
        fs.writeFileSync(file,'hello')
        fs.writeFileSync(slash.path(root,'test-copy666.txt'),'old')
        dupe = await nfs.duplicate(file)
        compare(slash.file(dupe),'test-copy667.txt')
    })
    await section("duplicating a copy continues the original's chain", async function ()
    {
        root = util.testDir('kxk-nfs-duplicate-copy')
        file = slash.path(root,'test.txt')
        copy666 = slash.path(root,'test-copy666.txt')
        fs.writeFileSync(file,'hello')
        fs.writeFileSync(copy666,'old')
        dupe = await nfs.duplicate(copy666)
        compare(slash.file(dupe),'test-copy667.txt')
    })
    await section("duplicating a folder copies its contents", async function ()
    {
        root = util.testDir('kxk-nfs-duplicate-dir')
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
        root = util.testDir('kxk-nfs-duplicate-noext')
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
        globalThis.tmpDir = '/var/folders/xy/T'
        compare(nfs.trashImmediate('/var/folders/xy/T/a.txt'),true)
        compare(nfs.trashImmediate('/var/folders/xy/Tx/a.txt'),false)
        delete globalThis.tmpDir
        compare(nfs.trashImmediate(slash.path(slash.home(),'tmp/a.txt')),true)
        compare(nfs.trashImmediate(slash.path(slash.home(),'.local/share/Trash/files/a.txt')),true)
        compare(nfs.trashImmediate(slash.path(slash.home(),'other/a.txt')),false)
    })
}
toExport["nfs"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibmZzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2t4ay90ZXN0L25mcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FDSSxTQUFBOztPQUNLLFVBQUE7T0FBSSxZQUFBO09BQU0sV0FBQTs7Ozs7O1FBTVgsT0FBTyxLQUFLLFFBQVE7UUFDcEIsU0FBUyxNQUFNLEtBQUssS0FBSztRQUV6QixHQUFHLFVBQVU7UUFDYixHQUFHLFVBQVUsT0FBTztRQUVwQjtRQUNBLE9BQU8sUUFBUTtRQUVmLFFBQVEsZ0JBQU87O21CQUFZLE1BQU0sS0FBSzs7UUFFdEMsY0FBUyxJQUFJLEtBQUssUUFBTyxVQUFVO1FBRW5DLFFBQVEsTUFBTTtRQUVkLEdBQUcsVUFBVSxPQUFPO1FBRVAsUUFBYixNQUFNLE9BQVM7UUFDRixRQUFiLE1BQU0sT0FBUzs7OztRQUlmLE9BQU8sS0FBSyxRQUFRO1FBQ3BCLEdBQUcsVUFBVSxNQUFNLEtBQUssS0FBSyxPQUFPLFFBQU8sVUFBVTtRQUNyRCxHQUFHLGNBQWMsTUFBTSxLQUFLLEtBQUssT0FBTyxTQUFTO1FBQ2pELEdBQUcsWUFBWSxNQUFNLEtBQUssS0FBSyxRQUFRLE1BQU0sS0FBSyxLQUFLO1FBRXZELGNBQVMsSUFBSSxLQUFLLE1BQU0sS0FBSyxLQUFLLFNBQVEsVUFBVTtRQUMzQixRQUF6QixNQUFNLGNBQUs7O21CQUFNLEVBQUU7WUFBUyxNQUFNLEtBQUssS0FBSyxPQUFPLFNBQVMsTUFBTSxLQUFLLEtBQUssT0FBTztRQUVuRixjQUFTLElBQUksS0FBSyxNQUFNLEtBQUssS0FBSztRQUNULFFBQXpCLE1BQU0sY0FBSzs7bUJBQU0sRUFBRTtZQUFTLE1BQU0sS0FBSyxLQUFLLE9BQU8sU0FBUyxNQUFNLEtBQUssS0FBSyxPQUFPOzs7O1FBSW5GLE9BQU8sS0FBSyxRQUFRO1FBQ3BCLE9BQU8sTUFBTSxLQUFLLEtBQUssSUFBSTtRQUUzQixlQUFVLElBQUksTUFBTSxNQUFLLFVBQVU7UUFDcEIsU0FBZixPQUFPLGVBQVU7UUFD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
