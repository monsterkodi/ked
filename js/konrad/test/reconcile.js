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

fromCwd = function (p)
{
    return slash.relative(p,process.cwd())
}
hereText = stamped(fromCwd(kp('here.kode')))
goneJsText = stamped(fromCwd(kp('gone.kode')))
goneNoText = stamped(fromCwd(kp('gone.noon')))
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
    compare(knrd.stampSource('var a = 1\n',jdir),'')
    compare(knrd.stampSource('export default {}\n',jdir),'')
    compare(knrd.stampSource(hereText,jdir),kp('here.kode'))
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmVjb25jaWxlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tvbnJhZC90ZXN0L3JlY29uY2lsZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FDTyxXQUFBOztPQUNTLFVBQU47T0FBVSxZQUFWO09BQWdCLFdBQWhCOzs7QUFFVixvQkFBVTs7NENBQXdDOzs7QUFDbEQsbUJBQVU7O3FDQUFpQzs7O0FBQzNDLG1CQUFVOzs7O0lBQ04sT0FBTyxLQUFLLFdBQVcsU0FBUyxLQUFLLFNBQVM7SUFDOUMsTUFBTyxPQUFPLEtBQUssS0FBSyxRQUFRLFNBQVM7eUVBQ3FCOztBQUVsRSxPQUFPLEtBQUssUUFBUTs7QUFDcEIsZUFBSzs7V0FBUSxNQUFNLEtBQUssS0FBSyxLQUFPOzs7QUFDcEMsZUFBSzs7V0FBUSxNQUFNLEtBQUssS0FBSyxPQUFPOztBQUNwQyxPQUFPLEdBQUc7QUFDVixPQUFPLEdBQUc7O0FBRVYseUJBQVU7Ozs7SUFBTSxVQUFNLElBQUksT0FBTztZQUFJOzs7QUFDckMsb0JBQVU7O1dBQUssTUFBTSxTQUFTLEVBQUUsUUFBUTs7QUFFeEMsV0FBYyxRQUFRLFFBQVEsR0FBRztBQUNqQyxhQUFjLFFBQVEsUUFBUSxHQUFHO0FBQ2pDLGFBQWMsUUFBUSxRQUFRLEdBQUc7QUFDakMsY0FBYyxPQUFPOztBQUVyQixrQkFBUSxLQUFJOztXQUFRLElBQUksTUFBTSxHQUFHLEtBQUs7O0FBRXRDLE9BQVEsT0FBTyxLQUFLLE1BQU07QUFDMUIsUUFBUTs7QUFFUjs7VUFFTSxJQUFJLE9BQU87VUFDWCxJQUFJLE1BQU87VUFDWCxJQUFJLE1BQU87VUFDWCxJQUFJLE1BQU8sR0FBRyxhQUFhO1VBRTNCLE1BQU0sVUFBVTtVQUNoQixNQUFNLFdBQVc7VUFDakIsTUFBTSxVQUFVO1VBQ2hCLE1BQU0sYUFBYTtVQUNuQixNQUFNLFNBQVMsUUFBUSxHQUFHO2lCQUMxQixNQUFNLFNBQVMsT0FBTzs7OztJQUlrQixRQUF0QyxLQUFLLFlBQVksY0FBZSxNQUFRO0lBQ00sUUFBOUMsS0FBSyxZQUFZLHNCQUF1QixNQUFRO0lBQ2YsUUFBakMsS0FBSyxZQUFZLFNBQVUsTUFBUSxHQUFHO0lBQ1UsUUFBaEQsS0FBSyxZQUFZLFFBQVEsR0FBRyxjQUFjLE1BQVEsR0FBRztJQUNJLFFBQXpELEtBQUssWUFBWSxPQUFPLHFCQUFxQixHQUFHLFNBQVcsR0FBRztJQUNyQixRQUF6QyxLQUFLLFlBQVksWUFBWSxHQUFHLFNBQVcsR0FBRztJQUNPLFFBQXJELEtBQUssWUFBWSxPQUFPLEdBQUcsY0FBYyxHQUFHLFNBQVcsR0FBRztJQUN1QixRQUFqRixLQUFLLFlBQVksMERBQTBELE1BQVE7SUFDbkYsTUFBTTtJQUNzQixRQUE1QixLQUFLLFlBQVksSUFBSyxNQUFROzs7Ozs7O2NBTTVCO1FBQ0YsYUFBVyxLQUFLLFVBQVUsS0FBSztRQUMvQixnQkFBVyxLQUFLLFVBQVUsS0FBSztRQUV6QixRQUFOLE1BQVMsR0FBRyxVQUFVLEdBQUcsVUFBVSxHQUFHLFlBQVksR0FBRztRQUNoQyxlQUFyQixPQUFPLEdBQUcsb0JBQWM7UUFDSCxlQUFyQixPQUFPLEdBQUcsb0JBQWM7UUFDZixRQUFUOzs7O1FBSUEsZ0JBQVksS0FBSyxXQUFXLE1BQU0sS0FBSyxLQUFLLFlBQVk7UUFFL0MsUUFBVDs7OztjQUlFO1FBRUYsT0FBTyxNQUFNLEtBQUssS0FBSyxZQUFZO2NBQ2pDLE1BQU0sV0FBVyxRQUFRLFFBQVE7Y0FDakMsTUFBTSxZQUFZLFFBQVEsUUFBUTtjQUNsQyxLQUFLLFVBQVUsS0FBSztRQUVDLGVBQXZCLE9BQU8sR0FBRyxxQkFBZ0I7UUFDSCxlQUF2QixPQUFPLEdBQUcsc0JBQWdCIn0=
//# sourceURL=../../../kode/konrad/test/reconcile.kode
