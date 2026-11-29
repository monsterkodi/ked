var toExport = {}
var long, plain, slow, timed

import tester from "../tester.js"

import klor from "../../kxk/klor.js"

import utils from "./utils.js"
let kc = utils.kc

toExport["tester"] = async function ()
{
    await section("time text", async function ()
    {
        compare(tester.timeText(0.4),'')
        compare(tester.timeText(0.6),'1')
        compare(tester.timeText(12.4),'12')
        compare(tester.timeText(1234),'1234')
    })
    await section("section line", async function ()
    {
        plain = klor.strip(tester.sectionLine(2,'abc'))
        timed = klor.strip(tester.sectionLine(2,'abc',45))
        compare(timed.length,plain.length)
        compare(timed.endsWith('45 '),true)
        compare(timed.includes('abc'),true)
        compare(plain.endsWith(' '),true)
    })
    await section("section line below a millisecond", async function ()
    {
        compare(klor.strip(tester.sectionLine(2,'abc',0.3)),klor.strip(tester.sectionLine(2,'abc')))
    })
    await section("section line of a long name", async function ()
    {
        long = 'x'.repeat(100)
        plain = klor.strip(tester.sectionLine(3,long))
        timed = klor.strip(tester.sectionLine(3,long,1500))
        compare(timed.length,plain.length)
        compare(timed.endsWith('1500 '),true)
    })
    await section("slow section line", async function ()
    {
        slow = klor.strip(tester.sectionLine(2,'abc',45,true))
        plain = klor.strip(tester.sectionLine(2,'abc',45))
        compare(slow.includes('⏱ abc'),true)
        compare(plain.includes('⏱'),false)
        compare(slow.length,plain.length)
        compare(slow.endsWith('45 '),true)
    })
    await section("slow lines are full yellow", async function ()
    {
        compare(tester.sectionLine(2,'abc',45,true).includes('\x1b[38;5;226m'),true)
        compare(tester.sectionLine(2,'abc',45).includes('\x1b[38;5;226m'),false)
        compare(tester.moduleLine('abc',7,true).includes('\x1b[38;5;226m'),true)
        compare(tester.moduleLine('abc',7).includes('\x1b[38;5;226m'),false)
    })
    await section("module line", async function ()
    {
        plain = klor.strip(tester.moduleLine('abc'))
        timed = klor.strip(tester.moduleLine('abc',7))
        slow = klor.strip(tester.moduleLine('abc',7,true))
        compare(timed.length,plain.length)
        compare(timed.endsWith('7 '),true)
        compare(slow.includes('⏱ abc'),true)
        compare(slow.length,plain.length)
        compare(plain.includes('⏱'),false)
    })
    await section("test section", async function ()
    {
        compare(kc("▸▸ top\n    1 ▸ 1\n").includes('toExport["top"]._slow_ = true'),true)
        compare(kc("▸▸ a b c\n    1 ▸ 1\n").includes('toExport["a b c"]._slow_ = true'),true)
        compare(kc("▸ top\n    1 ▸ 1\n").includes('_slow_'),false)
        compare(kc("▸ top\n    ▸ sub\n        1 ▸ 1\n").includes('true)'),false)
        compare(kc("▸ top\n    ▸▸ sub\n        1 ▸ 1\n").includes('await section("sub", async function ()'),true)
        compare(kc("▸ top\n    ▸▸ sub\n        1 ▸ 1\n").includes('}, true)'),true)
        compare(kc("▸ top\n    ▸▸ sub\n        1 ▸ 1\n").includes('_slow_'),false)
        compare(kc("▸▸ top\n    1 ▸ 1\n").includes('toExport["top"]._section_ = true'),true)
        compare(kc("▸▸ top\n    1 ▸ 1\n").includes('compare(1,1)'),true)
    })
}
toExport["tester"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGVzdGVyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tvZGUvdGVzdC90ZXN0ZXIua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQWlCLGFBQUE7O09BQ0EsV0FBUDs7T0FDSixZQUFBO0lBQVc7Ozs7OztRQU1hLFFBQXRCLE9BQU8sU0FBUyxLQUFRO1FBQ0YsUUFBdEIsT0FBTyxTQUFTLEtBQVE7UUFDRixRQUF0QixPQUFPLFNBQVMsTUFBUTtRQUNGLFFBQXRCLE9BQU8sU0FBUyxNQUFROzs7O1FBSXhCLFFBQVEsS0FBSyxNQUFNLE9BQU8sWUFBWSxFQUFFO1FBQ3hDLFFBQVEsS0FBSyxNQUFNLE9BQU8sWUFBWSxFQUFFLE1BQU07UUFFeEIsUUFBdEIsTUFBTSxPQUFrQixNQUFNO1FBQ1IsUUFBdEIsTUFBTSxTQUFTLE9BQVM7UUFDRixRQUF0QixNQUFNLFNBQVMsT0FBUztRQUNGLFFBQXRCLE1BQU0sU0FBUyxLQUFTOzs7O1FBSW9CLFFBQTVDLEtBQUssTUFBTSxPQUFPLFlBQVksRUFBRSxNQUFNLE1BQVEsS0FBSyxNQUFNLE9BQU8sWUFBWSxFQUFFOzs7O1FBSTlFLE9BQVEsSUFBSSxPQUFPO1FBQ25CLFFBQVEsS0FBSyxNQUFNLE9BQU8sWUFBWSxFQUFFO1FBQ3hDLFFBQVEsS0FBSyxNQUFNLE9BQU8sWUFBWSxFQUFFLEtBQUs7UUFFaEMsUUFBYixNQUFNLE9BQVMsTUFBTTtRQUNHLFFBQXhCLE1BQU0sU0FBUyxTQUFXOzs7O1FBSTFCLE9BQVEsS0FBSyxNQUFNLE9BQU8sWUFBWSxFQUFFLE1BQU0sR0FBRztRQUNqRCxRQUFRLEtBQUssTUFBTSxPQUFPLFlBQVksRUFBRSxNQUFNO1FBRXZCLFFBQXZCLEtBQUssU0FBUyxTQUFXO1FBQ0YsUUFBdkIsTUFBTSxTQUFTLEtBQVU7UUFDYixRQUFaLEtBQUssT0FBUyxNQUFNO1FBQ0MsUUFBckIsS0FBSyxTQUFTLE9BQVM7Ozs7UUFJd0MsUUFBL0QsT0FBTyxZQUFZLEVBQUUsTUFBTSxHQUFHLE1BQU0sU0FBUyxrQkFBb0I7UUFDRixRQUEvRCxPQUFPLFlBQVksRUFBRSxNQUFNLElBQUksU0FBUyxrQkFBeUI7UUFDRixRQUEvRCxPQUFPLFdBQVcsTUFBTSxFQUFFLE1BQU0sU0FBUyxrQkFBd0I7UUFDRixRQUEvRCxPQUFPLFdBQVcsTUFBTSxHQUFHLFNBQVMsa0JBQTZCOzs7O1FBSWpFLFFBQVEsS0FBSyxNQUFNLE9BQU8sV0FBVztRQUNyQyxRQUFRLEtBQUssTUFBTSxPQUFPLFdBQVcsTUFBTTtRQUMzQyxPQUFRLEtBQUssTUFBTSxPQUFPLFdBQVcsTUFBTSxFQUFFO1FBRXZCLFFBQXRCLE1BQU0sT0FBa0IsTUFBTTtRQUNSLFFBQXRCLE1BQU0sU0FBUyxNQUFTO1FBQ0QsUUFBdkIsS0FBSyxTQUFTLFNBQVc7UUFDSCxRQUF0QixLQUFLLE9BQW1CLE1BQU07UUFDUixRQUF0QixNQUFNLFNBQVMsS0FBUzs7OztRQUk0QyxRQUFwRSxHQUFHLHVCQUF1QixTQUFTLGlDQUFtQztRQUNFLFFBQXhFLEdBQUcseUJBQXlCLFNBQVMsbUNBQXFDO1FBRTlCLFFBQTVDLEdBQUcsc0JBQXNCLFNBQVMsVUFBWTtRQUNZLFFBQTFELEdBQUcscUNBQXFDLFNBQVMsU0FBVztRQUVnQyxRQUE1RixHQUFHLHNDQUFzQyxTQUFTLDBDQUE0QztRQUNoQyxRQUE5RCxHQUFHLHNDQUFzQyxTQUFTLFlBQWM7UUFDSixRQUE1RCxHQUFHLHNDQUFzQyxTQUFTLFVBQVk7UUFFUyxRQUF2RSxHQUFHLHVCQUF1QixTQUFTLG9DQUFzQztRQUN0QixRQUFuRCxHQUFHLHVCQUF1QixTQUFTLGdCQUFrQiJ9
//# sourceURL=../../../kode/kode/test/tester.kode
