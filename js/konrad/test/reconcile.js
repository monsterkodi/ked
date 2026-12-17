var toExport = {}
var away, bad, dirs, gone, goneJsText, goneNoText, hereText, jdir, kdir, mapHereText, nothing, nowhere, opt, root

import knrd from "../knrd.js"

import nfs from "../../kxk/nfs.js"
import slash from "../../kxk/slash.js"
import util from "../../kxk/util.js"


function stamped (src)
{
    return `var a\n\n//# sourceURL=file://${src}\n`
}

function relURL (src)
{
    return `var a\n\n//# sourceURL=${src}\n`
}

function mapped (src)
{
    var b64, json

    json = JSON.stringify({sources:[src],mappings:''})
    b64 = Buffer.from(json,'utf8').toString('base64')
    return `var a\n\n//# sourceMappingURL=data:application/json;base64,${b64}\n`
}
root = util.testDir('kodeknrd')

function jp (name)
{
    return slash.path(root,'js',name)
}

function kp (name)
{
    return slash.path(root,'kode',name)
}
jdir = jp('')
kdir = kp('')

async function isFile (p)
{
    var f

    f = await nfs.isFile(p)
    return (f != null)
}
hereText = stamped('kode/here.kode')
goneJsText = stamped('kode/gone.kode')
goneNoText = stamped('kode/gone.noon')
mapHereText = mapped('../kode/here.kode')

function write (src, text)
{
    return nfs.write(jp(src),text)
}
opt = {srcDir:kdir,quiet:true,root:root}
dirs = [jdir]

async function setup ()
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmVjb25jaWxlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tvbnJhZC90ZXN0L3JlY29uY2lsZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FDTyxXQUFBOztPQUNTLFVBQU47T0FBVSxZQUFWO09BQWdCLFdBQWhCOzs7U0FFVixTQUFVOzs0Q0FBd0M7OztTQUNsRCxRQUFVOztxQ0FBaUM7OztTQUMzQyxRQUFVOzs7O0lBQ04sT0FBTyxLQUFLLFdBQVcsU0FBUyxLQUFLLFNBQVM7SUFDOUMsTUFBTyxPQUFPLEtBQUssS0FBSyxRQUFRLFNBQVM7eUVBQ3FCOztBQUVsRSxPQUFPLEtBQUssUUFBUTs7U0FDcEIsSUFBSzs7V0FBUSxNQUFNLEtBQUssS0FBSyxLQUFPOzs7U0FDcEMsSUFBSzs7V0FBUSxNQUFNLEtBQUssS0FBSyxPQUFPOztBQUNwQyxPQUFPLEdBQUc7QUFDVixPQUFPLEdBQUc7O2VBRVYsUUFBVTs7OztJQUFNLFVBQU0sSUFBSSxPQUFPO1lBQUk7O0FBRXJDLFdBQWMsUUFBUTtBQUN0QixhQUFjLFFBQVE7QUFDdEIsYUFBYyxRQUFRO0FBQ3RCLGNBQWMsT0FBTzs7U0FFckIsT0FBUSxLQUFJOztXQUFRLElBQUksTUFBTSxHQUFHLEtBQUs7O0FBRXRDLE9BQVEsT0FBTyxLQUFLLE1BQU0sS0FBSyxLQUFLO0FBQ3BDLFFBQVE7O2VBRVI7O1VBRU0sSUFBSSxPQUFPO1VBQ1gsSUFBSSxNQUFPO1VBQ1gsSUFBSSxNQUFPO1VBQ1gsSUFBSSxNQUFPLEdBQUcsYUFBYTtVQUUzQixNQUFNLFVBQVU7VUFDaEIsTUFBTSxXQUFXO1VBQ2pCLE1BQU0sVUFBVTtVQUNoQixNQUFNLGFBQWE7VUFDbkIsTUFBTSxTQUFTLFFBQVEsR0FBRztpQkFDMUIsTUFBTSxTQUFTLE9BQU87Ozs7SUFJaUIsUUFBckMsS0FBSyxZQUFZLGNBQWMsTUFBUTtJQUNNLFFBQTdDLEtBQUssWUFBWSxzQkFBc0IsTUFBUTtJQUNWLFFBQXJDLEtBQUssWUFBWSxTQUFTLEtBQUssTUFBUSxHQUFHO0lBQ00sUUFBaEQsS0FBSyxZQUFZLFFBQVEsR0FBRyxjQUFjLE1BQVEsR0FBRztJQUNJLFFBQXpELEtBQUssWUFBWSxPQUFPLHFCQUFxQixHQUFHLFNBQVcsR0FBRztJQUNyQixRQUF6QyxLQUFLLFlBQVksWUFBWSxHQUFHLFNBQVcsR0FBRztJQUNPLFFBQXJELEtBQUssWUFBWSxPQUFPLEdBQUcsY0FBYyxHQUFHLFNBQVcsR0FBRztJQUN1QixRQUFqRixLQUFLLFlBQVksMERBQTBELE1BQVE7SUFDbkYsTUFBTTtJQUNxQixRQUEzQixLQUFLLFlBQVksSUFBSSxNQUFROzs7Ozs7O2NBTTNCO1FBQ0YsYUFBVyxLQUFLLFVBQVUsS0FBSztRQUMvQixnQkFBVyxLQUFLLFVBQVUsS0FBSztRQUV6QixRQUFOLE1BQVMsR0FBRyxVQUFVLEdBQUcsVUFBVSxHQUFHLFlBQVksR0FBRztRQUNoQyxlQUFyQixPQUFPLEdBQUcsb0JBQWM7UUFDSCxlQUFyQixPQUFPLEdBQUcsb0JBQWM7UUFDZixRQUFUOzs7O1FBSUEsZ0JBQVksS0FBSyxXQUFXLE1BQU0sS0FBSyxLQUFLLFlBQVk7UUFFL0MsUUFBVDs7OztjQUlFO1FBRUYsT0FBTyxNQUFNLEtBQUssS0FBSyxZQUFZO2NBQ2pDLE1BQU0sV0FBVyxRQUFRLE1BQU0sU0FBUyxLQUFLO2NBQzdDLE1BQU0sWUFBWSxRQUFRO2NBQzFCLEtBQUssVUFBVSxLQUFLO1FBRUMsZUFBdkIsT0FBTyxHQUFHLHFCQUFnQjtRQUNILGVBQXZCLE9BQU8sR0FBRyxzQkFBZ0IifQ==
