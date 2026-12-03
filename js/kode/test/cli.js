var toExport = {}
var r, run

import child_process from "child_process"


run = function (...args)
{
    return child_process.spawnSync('node',['js/kode/kode.js',...args],{encoding:'utf8'})
}
toExport["cli"] = async function ()
{
    await section("compile", async function ()
    {
        r = run('-c','x = 1')
        compare(r.status,0)
        compare(r.stdout.includes('x = 1'),true)
    })
    await section("compile error", async function ()
    {
        r = run('-c','x = .5')
        compare(r.status,1)
        compare(r.stdout,'')
        compare(r.stderr.includes('did you mean 0.5?'),true)
        compare(r.stderr.includes('UnhandledPromiseRejection'),false)
        compare(r.stderr.includes('node:internal'),false)
    })
    await section("eval", async function ()
    {
        r = run('-e','1 + 2')
        compare(r.status,0)
        compare(r.stdout.trim(),'3')
    })
    await section("eval error", async function ()
    {
        r = run('-e','x = .5')
        compare(r.status,1)
        compare(r.stderr.includes('did you mean 0.5?'),true)
        compare(r.stderr.includes('UnhandledPromiseRejection'),false)
    })
    await section("eval throws", async function ()
    {
        r = run('-e','null.x')
        compare(r.status,1)
        compare(r.stderr.includes('TypeError'),true)
        compare(r.stderr.includes('UnhandledPromiseRejection'),false)
    })
}
toExport["cli"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2xpLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tvZGUvdGVzdC9jbGkua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQUksb0JBQUE7OztBQUVKLG1CQUFPOztXQUFVLGNBQWMsVUFBVSxRQUFRLHFCQUFrQixPQUFRLFNBQVM7Ozs7OztRQU01RSxJQUFJLElBQUksS0FBSztRQUNKLFFBQVQsRUFBRSxPQUFTO1FBQ2UsUUFBMUIsRUFBRSxPQUFPLFNBQVMsU0FBVTs7OztRQUk1QixJQUFJLElBQUksS0FBSztRQUNKLFFBQVQsRUFBRSxPQUFTO1FBQ0YsUUFBVCxFQUFFLE9BQVM7UUFDMkIsUUFBdEMsRUFBRSxPQUFPLFNBQVMscUJBQXNCO1FBQ00sUUFBOUMsRUFBRSxPQUFPLFNBQVMsNkJBQThCO1FBQ2QsUUFBbEMsRUFBRSxPQUFPLFNBQVMsaUJBQWtCOzs7O1FBSXBDLElBQUksSUFBSSxLQUFLO1FBQ0osUUFBVCxFQUFFLE9BQVM7UUFDSyxRQUFoQixFQUFFLE9BQU8sT0FBUzs7OztRQUlsQixJQUFJLElBQUksS0FBSztRQUNKLFFBQVQsRUFBRSxPQUFTO1FBQzJCLFFBQXRDLEVBQUUsT0FBTyxTQUFTLHFCQUFzQjtRQUNNLFFBQTlDLEVBQUUsT0FBTyxTQUFTLDZCQUE4Qjs7OztRQUloRCxJQUFJLElBQUksS0FBSztRQUNKLFFBQVQsRUFBRSxPQUFTO1FBQ21CLFFBQTlCLEVBQUUsT0FBTyxTQUFTLGFBQWM7UUFDYyxRQUE5QyxFQUFFLE9BQU8sU0FBUyw2QkFBOEIifQ==
//# sourceURL=../../../kode/kode/test/cli.kode
