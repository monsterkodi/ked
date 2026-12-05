var toExport = {}
var away, bad, dirs, gone, goneJsText, goneNoText, hereText, isFile, jdir, jp, kdir, kp, mapHereText, mapped, nothing, nowhere, opt, relURL, root, setup, stamped, write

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

jp = function (name)
{
    return slash.path(root,'js',name)
}

kp = function (name)
{
    return slash.path(root,'kode',name)
}
jdir = jp('')
kdir = kp('')

isFile = async function (p)
{
    var f

    f = await nfs.isFile(p)
    return (f != null)
}
hereText = stamped('kode/here.kode')
goneJsText = stamped('kode/gone.kode')
goneNoText = stamped('kode/gone.noon')
mapHereText = mapped('../kode/here.kode')

write = function (src, text)
{
    return nfs.write(jp(src),text)
}
opt = {srcDir:kdir,quiet:true,root:root}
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
    compare(knrd.stampSource('var a = 1\n',jdir),'')
    compare(knrd.stampSource('export default {}\n',jdir),'')
    compare(knrd.stampSource(hereText,jdir,root),kp('here.kode'))
    compare(knrd.stampSource(stamped(kp('here.kode')),jdir),kp('here.kode'))
    compare(knrd.stampSource(relURL('../kode/here.kode'),jp('x.js')),kp('here.kode'))
    compare(knrd.stampSource(mapHereText,jp('x.js')),kp('here.kode'))
    compare(knrd.stampSource(mapped(kp('here.kode')),jp('x.js')),kp('here.kode'))
    compare(knrd.stampSource('//# sourceMappingURL=data:application/json;base64,!!!\n',jdir),'')
    bad = '//# sourceMappingURL=data:application/json;base64,eyJmb28iOiJiYXIifQ==\n'
    compare(knrd.stampSource(bad,jdir),'')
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
        await write('stray.js',stamped(slash.relative(away,root)))
        await write('dirish.js',stamped('kode'))
        await knrd.reconcile(dirs,opt)
        compare(await (isFile(jp('stray.js'))),await (true))
        compare(await (isFile(jp('dirish.js'))),await (true))
    })
}
toExport["reconcile"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmVjb25jaWxlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tvbnJhZC90ZXN0L3JlY29uY2lsZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FDTyxXQUFBOztPQUNTLFVBQU47T0FBVSxZQUFWO09BQWdCLFdBQWhCOzs7QUFFVixvQkFBVTs7NENBQXdDOzs7QUFDbEQsbUJBQVU7O3FDQUFpQzs7O0FBQzNDLG1CQUFVOzs7O0lBQ04sT0FBTyxLQUFLLFdBQVcsU0FBUyxLQUFLLFNBQVM7SUFDOUMsTUFBTyxPQUFPLEtBQUssS0FBSyxRQUFRLFNBQVM7eUVBQ3FCOztBQUVsRSxPQUFPLEtBQUssUUFBUTs7QUFDcEIsZUFBSzs7V0FBUSxNQUFNLEtBQUssS0FBSyxLQUFPOzs7QUFDcEMsZUFBSzs7V0FBUSxNQUFNLEtBQUssS0FBSyxPQUFPOztBQUNwQyxPQUFPLEdBQUc7QUFDVixPQUFPLEdBQUc7O0FBRVYseUJBQVU7Ozs7SUFBTSxVQUFNLElBQUksT0FBTztZQUFJOztBQUVyQyxXQUFjLFFBQVE7QUFDdEIsYUFBYyxRQUFRO0FBQ3RCLGFBQWMsUUFBUTtBQUN0QixjQUFjLE9BQU87O0FBRXJCLGtCQUFRLEtBQUk7O1dBQVEsSUFBSSxNQUFNLEdBQUcsS0FBSzs7QUFFdEMsT0FBUSxPQUFPLEtBQUssTUFBTSxLQUFLLEtBQUs7QUFDcEMsUUFBUTs7QUFFUjs7VUFFTSxJQUFJLE9BQU87VUFDWCxJQUFJLE1BQU87VUFDWCxJQUFJLE1BQU87VUFDWCxJQUFJLE1BQU8sR0FBRyxhQUFhO1VBRTNCLE1BQU0sVUFBVTtVQUNoQixNQUFNLFdBQVc7VUFDakIsTUFBTSxVQUFVO1VBQ2hCLE1BQU0sYUFBYTtVQUNuQixNQUFNLFNBQVMsUUFBUSxHQUFHO2lCQUMxQixNQUFNLFNBQVMsT0FBTzs7OztJQUlpQixRQUFyQyxLQUFLLFlBQVksY0FBYyxNQUFRO0lBQ00sUUFBN0MsS0FBSyxZQUFZLHNCQUFzQixNQUFRO0lBQ1YsUUFBckMsS0FBSyxZQUFZLFNBQVMsS0FBSyxNQUFRLEdBQUc7SUFDTSxRQUFoRCxLQUFLLFlBQVksUUFBUSxHQUFHLGNBQWMsTUFBUSxHQUFHO0lBQ0ksUUFBekQsS0FBSyxZQUFZLE9BQU8scUJBQXFCLEdBQUcsU0FBVyxHQUFHO0lBQ3JCLFFBQXpDLEtBQUssWUFBWSxZQUFZLEdBQUcsU0FBVyxHQUFHO0lBQ08sUUFBckQsS0FBSyxZQUFZLE9BQU8sR0FBRyxjQUFjLEdBQUcsU0FBVyxHQUFHO0lBQ3VCLFFBQWpGLEtBQUssWUFBWSwwREFBMEQsTUFBUTtJQUNuRixNQUFNO0lBQ3FCLFFBQTNCLEtBQUssWUFBWSxJQUFJLE1BQVE7Ozs7Ozs7Y0FNM0I7UUFDRixhQUFXLEtBQUssVUFBVSxLQUFLO1FBQy9CLGdCQUFXLEtBQUssVUFBVSxLQUFLO1FBRXpCLFFBQU4sTUFBUyxHQUFHLFVBQVUsR0FBRyxVQUFVLEdBQUcsWUFBWSxHQUFHO1FBQ2hDLGVBQXJCLE9BQU8sR0FBRyxvQkFBYztRQUNILGVBQXJCLE9BQU8sR0FBRyxvQkFBYztRQUNmLFFBQVQ7Ozs7UUFJQSxnQkFBWSxLQUFLLFdBQVcsTUFBTSxLQUFLLEtBQUssWUFBWTtRQUUvQyxRQUFUOzs7O2NBSUU7UUFFRixPQUFPLE1BQU0sS0FBSyxLQUFLLFlBQVk7Y0FDakMsTUFBTSxXQUFXLFFBQVEsTUFBTSxTQUFTLEtBQUs7Y0FDN0MsTUFBTSxZQUFZLFFBQVE7Y0FDMUIsS0FBSyxVQUFVLEtBQUs7UUFFQyxlQUF2QixPQUFPLEdBQUcscUJBQWdCO1FBQ0gsZUFBdkIsT0FBTyxHQUFHLHNCQUFnQiJ9
//# sourceURL=../../../kode/konrad/test/reconcile.kode
