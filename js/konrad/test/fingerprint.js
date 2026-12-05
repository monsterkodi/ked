var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var after, calm, copied, copyA, copyB, copyCompiler, copyFpA, copyFpB, disk, files, fpOne, fpTwo, live, loaded, moved, still, was

import knrd from "../knrd.js"

import nfs from "../../kxk/nfs.js"
import slash from "../../kxk/slash.js"
import util from "../../kxk/util.js"

toExport["fingerprint"] = async function ()
{
    await section("the fingerprint leaves out test files", async function ()
    {
        files = await knrd.fingerprintFiles()
        compare(files.length > 0,true)
        compare(files.filter(function (f)
        {
            return f.includes('/test/')
        }).length,0)
    })
    await section("the fingerprint is a stable digest of the compiler", async function ()
    {
        fpOne = await knrd.fingerprint()
        fpTwo = await knrd.fingerprint()
        compare(fpOne === fpTwo,true)
        compare(fpOne.length,40)
        compare(fpOne !== knrd.hash(''),true)
    })
    await section("a faithful copy has the same fingerprint", async function ()
    {
        copyA = util.testDir('compilerA')
        copyB = util.testDir('compilerB')
        copyCompiler = async function (from, to)
        {
            var f, text

            files = await knrd.fingerprintFiles(from)
            var list = _k_.list(files)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                f = list[_a_]
                text = await nfs.read(f)
                await nfs.write(slash.path(to,slash.relative(f,from)),text)
            }
        }
        await copyCompiler(knrd.compilerDir(),copyA)
        await copyCompiler(copyA,copyB)
        copyFpA = await knrd.fingerprint(copyA)
        copyFpB = await knrd.fingerprint(copyB)
        copied = await knrd.fingerprintFiles(copyA)
        live = await knrd.fingerprintFiles()
        compare(copyFpA.length,40)
        compare(copyFpA,copyFpB)
        compare(copied.length,live.length)
    })
    await section("the compiler fingerprint is taken when knrd loads", async function ()
    {
        loaded = await knrd.compilerFingerprint()
        was = await knrd.stale()
        calm = await knrd.compilerMoved()
        await nfs.write(slash.path(copyA,'kode','zz_fingerprint_probe.js'),'// probe\n')
        disk = await knrd.fingerprint(copyA)
        after = await knrd.compilerFingerprint()
        still = await knrd.stale()
        moved = await knrd.compilerMoved(copyA)
        compare(loaded.length,40)
        compare(disk !== copyFpA,true)
        compare(disk !== loaded,true)
        compare(after,loaded)
        compare(still,was)
    })
    await section("it detects a compiler changed on disk", async function ()
    {
        compare(calm,false)
        compare(moved,true)
        compare(await (knrd.compilerMoved()),await (false))
    })
}
toExport["fingerprint"]._section_ = true
toExport["fingerprint"]._slow_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmluZ2VycHJpbnQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva29ucmFkL3Rlc3QvZmluZ2VycHJpbnQua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FDTyxXQUFBOztPQUNTLFVBQU47T0FBVSxZQUFWO09BQWdCLFdBQWhCOzs7Ozs7UUFNRixjQUFVLEtBQUs7UUFFRSxRQUFqQixNQUFNLFNBQVMsRUFBSTtRQUM2QixRQUFoRCxNQUFNLGlCQUFROzttQkFBTSxFQUFFLFNBQVM7V0FBVSxPQUFTOzs7O1FBSWxELGNBQVUsS0FBSztRQUNmLGNBQVUsS0FBSztRQUVDLFFBQWhCLFVBQVMsTUFBUztRQUNKLFFBQWQsTUFBTSxPQUFVO1FBRVEsUUFBeEIsVUFBUyxLQUFLLEtBQUssSUFBTzs7OztRQUkxQixRQUFRLEtBQUssUUFBUTtRQUNyQixRQUFRLEtBQUssUUFBUTtRQUVyQiwrQkFBZSxNQUFLOzs7O1lBQ2hCLGNBQVMsS0FBSyxpQkFBaUI7Z0NBQ3RCOzs7Z0JBQUw7Z0JBQ0EsYUFBUSxJQUFJLEtBQUs7c0JBQ2YsSUFBSSxNQUFNLE1BQU0sS0FBSyxHQUFJLE1BQU0sU0FBUyxFQUFHLE9BQVE7OztjQUUzRCxhQUFhLEtBQUssY0FBZTtjQUNqQyxhQUFhLE1BQU87UUFFdEIsZ0JBQVksS0FBSyxZQUFZO1FBQzdCLGdCQUFZLEtBQUssWUFBWTtRQUU3QixlQUFXLEtBQUssaUJBQWlCO1FBQ2pDLGFBQVcsS0FBSztRQUVBLFFBQWhCLFFBQVEsT0FBVTtRQUNGLFFBQWhCLFFBQWtCO1FBQ0YsUUFBaEIsT0FBTyxPQUFXLEtBQUs7Ozs7UUFJdkIsZUFBVyxLQUFLO1FBQ2hCLFlBQVcsS0FBSztRQUNoQixhQUFXLEtBQUs7Y0FFZCxJQUFJLE1BQU0sTUFBTSxLQUFLLE1BQU8sT0FBUSwyQkFBNEI7UUFFbEUsYUFBVSxLQUFLLFlBQVk7UUFDM0IsY0FBVSxLQUFLO1FBQ2YsY0FBVSxLQUFLO1FBQ2YsY0FBVSxLQUFLLGNBQWM7UUFFZCxRQUFmLE9BQU8sT0FBVTtRQUNELFFBQWhCLFNBQVEsUUFBVTtRQUNILFFBQWYsU0FBUSxPQUFTO1FBQ0YsUUFBZixNQUFpQjtRQUNGLFFBQWYsTUFBaUI7Ozs7UUFJRixRQUFmLEtBQWlCO1FBQ0YsUUFBZixNQUFpQjtRQUNJLGVBQXJCLEtBQUssd0JBQW1CIn0=
//# sourceURL=../../../kode/konrad/test/fingerprint.kode
