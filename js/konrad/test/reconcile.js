var toExport = {}
var away, bad, dirs, fromCwd, gone, goneJsText, goneNoText, hereText, isFile, jdir, jp, kdir, kp, mapHereText, mapped, nothing, nowhere, opt, relURL, root, setup, stamped, write

import knrd from "../knrd.js"

import nfs from "../../kxk/nfs.js"
import slash from "../../kxk/slash.js"
import util from "../../kxk/util.js"


stamped = function (src)
{
    return `var a\n\n//# sourceURL=file://${src}\n`
}

relURL = function (src)
{
    return `var a\n\n//# sourceURL=${src}\n`
}

mapped = function (src)
{
    var b64, json

    json = JSON.stringify({sources:[src],mappings:''})
    b64 = Buffer.from(json,'utf8').toString('base64')
    return `var a\n\n//# sourceMappingURL=data:application/json;base64,${b64}\n`
}
root = util.testDir('kodeknrd')
jdir = slash.path(root,'js')
kdir = slash.path(root,'kode')

jp = function (name)
{
    return slash.path(jdir,name)
}

kp = function (name)
{
    return slash.path(kdir,name)
}

isFile = async function (p)
{
    var found

    found = await nfs.isFile(p)
    return (found ? true : false)
}

fromCwd = function (p)
{
    return slash.relative(p,process.cwd())
}
hereText = stamped((fromCwd(kp('here.kode'))))
goneJsText = stamped((fromCwd(kp('gone.kode'))))
goneNoText = stamped((fromCwd(kp('gone.noon'))))
mapHereText = mapped('../kode/here.kode')

write = function (src, text)
{
    return nfs.write(jp(src),text)
}
opt = {srcDir:kdir,quiet:true}
dirs = [jdir]

setup = async function ()
{
    await nfs.remove(root)
    await nfs.mkdir(jdir)
    await nfs.mkdir(kdir)
    await nfs.write(kp('here.kode'),'x = 1\n')
    await write('kept.js',hereText)
    await write('stale.js',goneJsText)
    await write('hand.js','export default {}\n')
    await write('stale.json',goneNoText)
    await write('abs.js',stamped(kp('gone.kode')))
    return await write('rel.js',relURL('../kode/gone.kode'))
}
toExport["stampSource"] = async function ()
{
    await section("a file kode did not write has no source", async function ()
    {
        compare(knrd.stampSource('var a = 1\n',jdir),'')
    })
    await section("a hand written file is not a candidate", async function ()
    {
        compare(knrd.stampSource('export default {}\n',jdir),'')
    })
    await section("the sourceURL is enough on its own", async function ()
    {
        compare(knrd.stampSource(hereText,jdir),kp('here.kode'))
    })
    await section("an absolute sourceURL is taken as it stands", async function ()
    {
        compare(knrd.stampSource(stamped(kp('here.kode')),jdir),kp('here.kode'))
    })
    await section("a relative sourceURL is read from the js folder", async function ()
    {
        compare(knrd.stampSource(relURL('../kode/here.kode'),jp('x.js')),kp('here.kode'))
    })
    await section("and the sourcemap still works on its own", async function ()
    {
        compare(knrd.stampSource(mapHereText,jp('x.js')),kp('here.kode'))
    })
    await section("and a sourcemap naming an absolute source", async function ()
    {
        compare(knrd.stampSource(mapped(kp('here.kode')),jp('x.js')),kp('here.kode'))
    })
    await section("a sourcemap that is not base64 is not a stamp", async function ()
    {
        compare(knrd.stampSource('//# sourceMappingURL=data:application/json;base64,!!!\n',jdir),'')
    })
    await section("a map with no sources is not a stamp", async function ()
    {
        bad = '//# sourceMappingURL=data:application/json;base64,eyJmb28iOiJiYXIifQ==\n'
        compare(knrd.stampSource(bad,jdir),'')
    })
}
toExport["stampSource"]._section_ = true
toExport["reconcile"] = async function ()
{
    await section("what has lost its source goes, and only that", async function ()
    {
        await setup()
        gone = await knrd.reconcile(dirs,opt)
        nothing = await knrd.reconcile(dirs,opt)
        compare(gone,[jp('abs.js'),jp('rel.js'),jp('stale.js'),jp('stale.json')])
        compare(await (isFile(jp('kept.js'))),await (true))
        compare(await (isFile(jp('hand.js'))),await (true))
        compare(nothing,[])
    })
    await section("a directory that is not there is not an error", async function ()
    {
        nowhere = await knrd.reconcile([slash.path(root,'nowhere')],opt)
        compare(nowhere,[])
    })
    await section("the source is resolved, not guessed", async function ()
    {
        await setup()
        away = slash.path(root,'elsewhere','here.kode')
        await write('stray.js',stamped(fromCwd(away)))
        await write('dirish.js',stamped(fromCwd(kdir)))
        await knrd.reconcile(dirs,opt)
        compare(await (isFile(jp('stray.js'))),await (true))
        compare(await (isFile(jp('dirish.js'))),await (true))
    })
}
toExport["reconcile"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmVjb25jaWxlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tvbnJhZC90ZXN0L3JlY29uY2lsZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FDTyxXQUFBOztPQUNTLFVBQU47T0FBVSxZQUFWO09BQWdCLFdBQWhCOzs7QUFFVixvQkFBVTs7NENBQXdDOzs7QUFDbEQsbUJBQVU7O3FDQUFpQzs7O0FBRTNDLG1CQUFTOzs7O0lBRUwsT0FBTyxLQUFLLFdBQVcsU0FBUyxLQUFLLFNBQVM7SUFDOUMsTUFBTyxPQUFPLEtBQUssS0FBSyxRQUFRLFNBQVM7eUVBQ3FCOztBQUVsRSxPQUFPLEtBQUssUUFBUTtBQUVwQixPQUFPLE1BQU0sS0FBSyxLQUFNO0FBQ3hCLE9BQU8sTUFBTSxLQUFLLEtBQU07O0FBRXhCLGVBQUs7O1dBQVEsTUFBTSxLQUFLLEtBQU07OztBQUM5QixlQUFLOztXQUFRLE1BQU0sS0FBSyxLQUFNOzs7QUFFOUIseUJBQVM7Ozs7SUFFTCxjQUFVLElBQUksT0FBTztZQUNyQixRQUFRLE9BQU87OztBQUVuQixvQkFBVTs7V0FBSyxNQUFNLFNBQVMsRUFBRyxRQUFROztBQUV6QyxXQUFhLFNBQVMsUUFBUSxHQUFHO0FBQ2pDLGFBQWEsU0FBUyxRQUFRLEdBQUc7QUFDakMsYUFBYSxTQUFTLFFBQVEsR0FBRztBQUVqQyxjQUFjLE9BQU87O0FBRXJCLGtCQUFRLEtBQUk7O1dBQVEsSUFBSSxNQUFNLEdBQUcsS0FBSzs7QUFFdEMsT0FBUSxPQUFPLEtBQUssTUFBTTtBQUMxQixRQUFROztBQUVSOztVQUVNLElBQUksT0FBTztVQUNYLElBQUksTUFBTztVQUNYLElBQUksTUFBTztVQUNYLElBQUksTUFBTyxHQUFHLGFBQWE7VUFFM0IsTUFBTSxVQUFVO1VBQ2hCLE1BQU0sV0FBVztVQUNqQixNQUFNLFVBQVU7VUFDaEIsTUFBTSxhQUFhO1VBQ25CLE1BQU0sU0FBUyxRQUFRLEdBQUc7aUJBQzFCLE1BQU0sU0FBUyxPQUFPOzs7Ozs7UUFNa0IsUUFBdEMsS0FBSyxZQUFZLGNBQWUsTUFBUTs7OztRQUlNLFFBQTlDLEtBQUssWUFBWSxzQkFBdUIsTUFBUTs7OztRQUlmLFFBQWpDLEtBQUssWUFBWSxTQUFVLE1BQVEsR0FBRzs7OztRQUlZLFFBQWxELEtBQUssWUFBWSxRQUFRLEdBQUcsY0FBZSxNQUFTLEdBQUc7Ozs7UUFJSSxRQUEzRCxLQUFLLFlBQVksT0FBTyxxQkFBc0IsR0FBRyxTQUFZLEdBQUc7Ozs7UUFJdEIsUUFBMUMsS0FBSyxZQUFZLFlBQWEsR0FBRyxTQUFXLEdBQUc7Ozs7UUFJUSxRQUF2RCxLQUFLLFlBQVksT0FBTyxHQUFHLGNBQWUsR0FBRyxTQUFZLEdBQUc7Ozs7UUFJc0IsUUFBbEYsS0FBSyxZQUFZLDBEQUEyRCxNQUFROzs7O1FBSXBGLE1BQU07UUFDc0IsUUFBNUIsS0FBSyxZQUFZLElBQUssTUFBUTs7Ozs7Ozs7Y0FNNUI7UUFDRixhQUFXLEtBQUssVUFBVSxLQUFLO1FBQy9CLGdCQUFXLEtBQUssVUFBVSxLQUFLO1FBRXpCLFFBQU4sTUFBUyxHQUFHLFVBQVUsR0FBRyxVQUFVLEdBQUcsWUFBWSxHQUFHO1FBQ2hDLGVBQXJCLE9BQU8sR0FBRyxvQkFBYztRQUNILGVBQXJCLE9BQU8sR0FBRyxvQkFBYztRQUNmLFFBQVQ7Ozs7UUFJQSxnQkFBWSxLQUFLLFdBQVcsTUFBTSxLQUFLLEtBQUssWUFBWTtRQUUvQyxRQUFUOzs7O2NBSUU7UUFFRixPQUFPLE1BQU0sS0FBSyxLQUFLLFlBQVk7Y0FDakMsTUFBTSxXQUFXLFFBQVEsUUFBUTtjQUNqQyxNQUFNLFlBQVksUUFBUSxRQUFRO2NBQ2xDLEtBQUssVUFBVSxLQUFLO1FBRUMsZUFBdkIsT0FBTyxHQUFHLHFCQUFnQjtRQUNILGVBQXZCLE9BQU8sR0FBRyxzQkFBZ0IifQ==
//# sourceURL=../../../kode/konrad/test/reconcile.kode
