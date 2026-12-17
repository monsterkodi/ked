var toExport = {}
var r

import child_process from "child_process"


function run (...args)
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
toExport["cli"]._slow_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2xpLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tvZGUvdGVzdC9jbGkua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQUksb0JBQUE7OztTQUVKLFFBQU07O1dBQVMsY0FBYyxVQUFVLFFBQVEscUJBQWtCLE9BQVEsU0FBUzs7Ozs7O1FBTTFFLElBQUksSUFBSSxLQUFLO1FBQ0osUUFBVCxFQUFFLE9BQVM7UUFDZSxRQUExQixFQUFFLE9BQU8sU0FBUyxTQUFVOzs7O1FBSTVCLElBQUksSUFBSSxLQUFLO1FBQ0osUUFBVCxFQUFFLE9BQVM7UUFDRixRQUFULEVBQUUsT0FBUztRQUMyQixRQUF0QyxFQUFFLE9BQU8sU0FBUyxxQkFBc0I7UUFDTSxRQUE5QyxFQUFFLE9BQU8sU0FBUyw2QkFBOEI7UUFDZCxRQUFsQyxFQUFFLE9BQU8sU0FBUyxpQkFBa0I7Ozs7UUFJcEMsSUFBSSxJQUFJLEtBQUs7UUFDSixRQUFULEVBQUUsT0FBUztRQUNLLFFBQWhCLEVBQUUsT0FBTyxPQUFTOzs7O1FBSWxCLElBQUksSUFBSSxLQUFLO1FBQ0osUUFBVCxFQUFFLE9BQVM7UUFDMkIsUUFBdEMsRUFBRSxPQUFPLFNBQVMscUJBQXNCO1FBQ00sUUFBOUMsRUFBRSxPQUFPLFNBQVMsNkJBQThCOzs7O1FBSWhELElBQUksSUFBSSxLQUFLO1FBQ0osUUFBVCxFQUFFLE9BQVM7UUFDbUIsUUFBOUIsRUFBRSxPQUFPLFNBQVMsYUFBYztRQUNjLFFBQTlDLEVBQUUsT0FBTyxTQUFTLDZCQUE4QiJ9
