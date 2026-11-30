var toExport = {}
var copy666, dupe, file, folder, items, keep, lines, one, root, second, secret, text, third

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
        compare(nfs.trashImmediate(slash.path(slash.home(),'tmp/a.txt')),true)
        compare(nfs.trashImmediate(slash.path(slash.home(),'.local/share/Trash/files/a.txt')),true)
        compare(nfs.trashImmediate(slash.path(slash.home(),'other/a.txt')),false)
    })
}
toExport["nfs"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibmZzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2t4ay90ZXN0L25mcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FDSSxTQUFBOztPQUNLLFVBQUE7T0FBSSxZQUFBO09BQU0sV0FBQTs7Ozs7O1FBTVgsT0FBTyxLQUFLLFFBQVE7UUFDcEIsU0FBUyxNQUFNLEtBQUssS0FBSztRQUV6QixHQUFHLFVBQVU7UUFDYixHQUFHLFVBQVUsT0FBTztRQUVwQjtRQUNBLE9BQU8sUUFBUTtRQUVmLFFBQVEsZ0JBQU87O21CQUFZLE1BQU0sS0FBSzs7UUFFdEMsY0FBUyxJQUFJLEtBQUssUUFBTyxVQUFVO1FBRW5DLFFBQVEsTUFBTTtRQUVkLEdBQUcsVUFBVSxPQUFPO1FBRVAsUUFBYixNQUFNLE9BQVM7UUFDRixRQUFiLE1BQU0sT0FBUzs7OztRQUlmLE9BQU8sS0FBSyxRQUFRO1FBRXBCLE9BQU8sTUFBTSxLQUFLLEtBQUs7UUFDdkIsR0FBRyxjQUFjLEtBQUs7UUFFdEIsYUFBUSxJQUFJLFVBQVU7UUFDdEIsT0FBTyxHQUFHLGFBQWEsS0FBSztRQUVYLFFBQWpCLE1BQU0sS0FBSyxNQUFRO1FBQ2QsUUFBTCxLQUFPOzs7O1FBSVAsT0FBTyxLQUFLLFFBQVE7UUFFcEIsT0FBTyxNQUFNLEtBQUssS0FBSztRQUN2QixHQUFHLGNBQWMsS0FBSztRQUV0QixZQUFVLElBQUksVUFBVTtRQUN4QixlQUFVLElBQUksVUFBVTtRQUN4QixjQUFVLElBQUksVUFBVTtRQUVMLFFBQW5CLE1BQU0sS0FBSyxLQUFVO1FBQ0YsUUFBbkIsTUFBTSxLQUFLLFFBQVU7UUFDRixRQUFuQixNQUFNLEtBQUssT0FBVTtRQUVyQixPQUFPLEtBQUssUUFBUTtRQUVwQixPQUFPLE1BQU0sS0FBSyxLQUFLO1FBQ3ZCLEdBQUcsY0FBYyxLQUFLO1FBQ3RCLEdBQUcsY0FBYyxNQUFNLEtBQUssS0FBSyxvQkFBb0I7UUFFckQsYUFBUSxJQUFJLFVBQVU7UUFFTCxRQUFqQixNQUFNLEtBQUssTUFBUTs7OztRQUluQixPQUFPLEtBQUssUUFBUTtRQUVwQixPQUFVLE1BQU0sS0FBSyxLQUFLO1FBQzFCLFVBQVUsTUFBTSxLQUFLLEtBQUs7UUFDMUIsR0FBRyxjQUFjLEtBQUs7UUFDdEIsR0FBRyxjQUFjLFFBQVE7UUFFekIsYUFBUSxJQUFJLFVBQVU7UUFFTCxRQUFqQixNQUFNLEtBQUssTUFBUTs7OztRQUluQixPQUFPLEtBQUssUUFBUTtRQUVwQixTQUFTLE1BQU0sS0FBSyxLQUFLO1FBQ3pCLEdBQUcsVUFBVTtRQUNiLEdBQUcsY0FBYyxNQUFNLEtBQUssT0FBTyxjQUFjO1FBRWpELGFBQVEsSUFBSSxVQUFVO1FBQ3RCLE9BQU8sR0FBRyxhQUFhLE1BQU0sS0FBSyxLQUFLLGNBQWM7UUFFcEMsUUFBakIsTUFBTSxLQUFLLE1BQVE7UUFDZCxRQUFMLEtBQU87Ozs7UUFJUCxPQUFPLEtBQUssUUFBUTtRQUVwQixPQUFPLE1BQU0sS0FBSyxLQUFLO1FBQ3ZCLEdBQUcsY0FBYyxLQUFLO1FBRXRCLGFBQVEsSUFBSSxVQUFVO1FBRUwsUUFBakIsTUFBTSxLQUFLLE1BQVE7Ozs7UUFJYSxRQUFoQyxJQUFJLGVBQWUsY0FBZTtRQUNSLFFBQTFCLElBQUksZUFBZSxRQUFTO1FBQ08sUUFBbkMsSUFBSSxlQUFlLGlCQUFrQjtRQUVvQixRQUF6RCxJQUFJLGVBQWUsTUFBTSxLQUFLLE1BQU0sT0FBTyxjQUFnQjtRQUNtQixRQUE5RSxJQUFJLGVBQWUsTUFBTSxLQUFLLE1BQU0sT0FBTyxtQ0FBcUM7UUFDckIsUUFBM0QsSUFBSSxlQUFlLE1BQU0sS0FBSyxNQUFNLE9BQU8sZ0JBQWtCIn0=
//# sourceURL=../../../kode/kxk/test/nfs.kode
