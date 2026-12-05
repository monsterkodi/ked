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
    return await write('stale.json',goneNoText)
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
        compare(gone.length,2)
    })
    await section("and a file stamped with an absolute path goes too", async function ()
    {
        await setup()
        await nfs.write(jp('abs.js'),stamped(kp('gone.kode')))
        await knrd.reconcile(dirs,opt)
        compare(await (isFile(jp('abs.js'))),await (false))
    })
    await section("and a file stamped with a relative path goes too", async function ()
    {
        await setup()
        await nfs.write(jp('rel.js'),relURL('../kode/gone.kode'))
        await knrd.reconcile(dirs,opt)
        compare(await (isFile(jp('rel.js'))),await (false))
    })
    await section("and it is the right two", async function ()
    {
        await setup()
        gone = await knrd.reconcile(dirs,opt)
        compare(gone.join(' '),`${jp('stale.js')} ${jp('stale.json')}`)
    })
    await section("a generated file whose source is still there stays", async function ()
    {
        await setup()
        await knrd.reconcile(dirs,opt)
        compare(await (isFile(jp('kept.js'))),await (true))
    })
    await section("a file nobody generated stays", async function ()
    {
        await setup()
        await knrd.reconcile(dirs,opt)
        compare(await (isFile(jp('hand.js'))),await (true))
    })
    await section("a second pass has nothing to do", async function ()
    {
        await setup()
        await knrd.reconcile(dirs,opt)
        nothing = await knrd.reconcile(dirs,opt)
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
        await knrd.reconcile(dirs,opt)
        away = slash.path(root,'elsewhere','here.kode')
        await nfs.write(jp('stray.js'),stamped(fromCwd(away)))
        await knrd.reconcile(dirs,opt)
        compare(await (isFile(jp('stray.js'))),await (true))
    })
    await section("a stamp naming a directory is not a source", async function ()
    {
        await setup()
        await knrd.reconcile(dirs,opt)
        await nfs.write(jp('dirish.js'),stamped(fromCwd(kdir)))
        await knrd.reconcile(dirs,opt)
        compare(await (isFile(jp('dirish.js'))),await (true))
    })
}
toExport["reconcile"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmVjb25jaWxlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tvbnJhZC90ZXN0L3JlY29uY2lsZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FDTyxXQUFBOztPQUNTLFVBQU47T0FBVSxZQUFWO09BQWdCLFdBQWhCOzs7QUFFVixvQkFBVTs7NENBQXdDOzs7QUFDbEQsbUJBQVU7O3FDQUFpQzs7O0FBRTNDLG1CQUFTOzs7O0lBRUwsT0FBTyxLQUFLLFdBQVcsU0FBUyxLQUFLLFNBQVM7SUFDOUMsTUFBTyxPQUFPLEtBQUssS0FBSyxRQUFRLFNBQVM7eUVBQ3FCOztBQUVsRSxPQUFPLEtBQUssUUFBUTtBQUVwQixPQUFPLE1BQU0sS0FBSyxLQUFNO0FBQ3hCLE9BQU8sTUFBTSxLQUFLLEtBQU07O0FBRXhCLGVBQUs7O1dBQVEsTUFBTSxLQUFLLEtBQU07OztBQUM5QixlQUFLOztXQUFRLE1BQU0sS0FBSyxLQUFNOzs7QUFFOUIseUJBQVM7Ozs7SUFFTCxjQUFVLElBQUksT0FBTztZQUNyQixRQUFRLE9BQU87OztBQUVuQixvQkFBVTs7V0FBSyxNQUFNLFNBQVMsRUFBRyxRQUFROztBQUV6QyxXQUFhLFNBQVMsUUFBUSxHQUFHO0FBQ2pDLGFBQWEsU0FBUyxRQUFRLEdBQUc7QUFDakMsYUFBYSxTQUFTLFFBQVEsR0FBRztBQUVqQyxjQUFjLE9BQU87O0FBRXJCLGtCQUFRLEtBQUk7O1dBQVEsSUFBSSxNQUFNLEdBQUcsS0FBSzs7QUFFdEMsT0FBUSxPQUFPLEtBQUssTUFBTTtBQUMxQixRQUFROztBQUVSOztVQUVNLElBQUksT0FBTztVQUNYLElBQUksTUFBTztVQUNYLElBQUksTUFBTztVQUNYLElBQUksTUFBTyxHQUFHLGFBQWE7VUFFM0IsTUFBTSxVQUFVO1VBQ2hCLE1BQU0sV0FBVztVQUNqQixNQUFNLFVBQVU7aUJBQ2hCLE1BQU0sYUFBYTs7Ozs7O1FBTXFCLFFBQXRDLEtBQUssWUFBWSxjQUFlLE1BQVE7Ozs7UUFJTSxRQUE5QyxLQUFLLFlBQVksc0JBQXVCLE1BQVE7Ozs7UUFJZixRQUFqQyxLQUFLLFlBQVksU0FBVSxNQUFRLEdBQUc7Ozs7UUFJWSxRQUFsRCxLQUFLLFlBQVksUUFBUSxHQUFHLGNBQWUsTUFBUyxHQUFHOzs7O1FBSUksUUFBM0QsS0FBSyxZQUFZLE9BQU8scUJBQXNCLEdBQUcsU0FBWSxHQUFHOzs7O1FBSXRCLFFBQTFDLEtBQUssWUFBWSxZQUFhLEdBQUcsU0FBVyxHQUFHOzs7O1FBSVEsUUFBdkQsS0FBSyxZQUFZLE9BQU8sR0FBRyxjQUFlLEdBQUcsU0FBWSxHQUFHOzs7O1FBSXNCLFFBQWxGLEtBQUssWUFBWSwwREFBMkQsTUFBUTs7OztRQUlwRixNQUFNO1FBQ3NCLFFBQTVCLEtBQUssWUFBWSxJQUFLLE1BQVE7Ozs7Ozs7O2NBTTVCO1FBQ0YsYUFBUyxLQUFLLFVBQVUsS0FBSztRQUVoQixRQUFiLEtBQUssT0FBVTs7OztjQUliO2NBQ0EsSUFBSSxNQUFNLEdBQUcsVUFBVyxRQUFRLEdBQUc7Y0FDbkMsS0FBSyxVQUFVLEtBQUs7UUFFRixlQUFwQixPQUFPLEdBQUcsbUJBQWE7Ozs7Y0FJckI7Y0FDQSxJQUFJLE1BQU0sR0FBRyxVQUFXLE9BQU87Y0FDL0IsS0FBSyxVQUFVLEtBQUs7UUFFRixlQUFwQixPQUFPLEdBQUcsbUJBQWE7Ozs7Y0FJckI7UUFDRixhQUFTLEtBQUssVUFBVSxLQUFLO1FBRWQsUUFBZixLQUFLLEtBQUssUUFBVSxHQUFHLGVBQWUsR0FBRzs7OztjQUl2QztjQUNBLEtBQUssVUFBVSxLQUFLO1FBRUQsZUFBckIsT0FBTyxHQUFHLG9CQUFjOzs7O2NBSXRCO2NBQ0EsS0FBSyxVQUFVLEtBQUs7UUFFRCxlQUFyQixPQUFPLEdBQUcsb0JBQWM7Ozs7Y0FJdEI7Y0FDQSxLQUFLLFVBQVUsS0FBSztRQUN0QixnQkFBWSxLQUFLLFVBQVUsS0FBSztRQUV2QixRQUFUOzs7O1FBSUEsZ0JBQVksS0FBSyxXQUFXLE1BQU0sS0FBSyxLQUFLLFlBQVk7UUFFL0MsUUFBVDs7OztjQUlFO2NBQ0EsS0FBSyxVQUFVLEtBQUs7UUFFdEIsT0FBTyxNQUFNLEtBQUssS0FBSyxZQUFZO2NBQ2pDLElBQUksTUFBTSxHQUFHLFlBQWEsUUFBUSxRQUFRO2NBQzFDLEtBQUssVUFBVSxLQUFLO1FBRUEsZUFBdEIsT0FBTyxHQUFHLHFCQUFlOzs7O2NBSXZCO2NBQ0EsS0FBSyxVQUFVLEtBQUs7Y0FFcEIsSUFBSSxNQUFNLEdBQUcsYUFBYyxRQUFRLFFBQVE7Y0FDM0MsS0FBSyxVQUFVLEtBQUs7UUFFQyxlQUF2QixPQUFPLEdBQUcsc0JBQWdCIn0=
//# sourceURL=../../../kode/konrad/test/reconcile.kode
