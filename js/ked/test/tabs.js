var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var editor, emit, events, files, fresh, heard, row, state, tabs, title, titleRow

import harness from "../util/harness.js"

editor = ked.editor
state = editor.state
title = ked.title
tabs = title.titletabs

files = function ()
{
    return tabs.tabs.map(function (t)
    {
        return t.file
    })
}

fresh = async function ()
{
    tabs.clear()
    return await ked.load('files/text/ipsum.txt')
}

titleRow = function ()
{
    title.layout(0,0,200,1)
    ked.screen.init()
    title.draw()
    return ked.screen.row(0)
}
toExport["tabs"] = async function ()
{
    await section("cmd+t parks the buffer", async function ()
    {
        await fresh()
        state.insert('x')
        ked.onKey('cmd+t',{combo:'cmd+t'})
        compare(tabs.tabs.length,1)
        compare(tabs.tabs[0].file.endsWith('ipsum.txt'),true)
        compare(state.getText(),'')
        compare(state.isDirty(),false)
        compare(ked.currentFile,undefined)
    })
    await section("loading a tab swaps it in", async function ()
    {
        await fresh()
        state.insert('x')
        ked.newTab()
        state.insert('new')
        ked.loadTab(tabs.tabs[0])
        compare(ked.currentFile.endsWith('ipsum.txt'),true)
        compare(state.getText().startsWith('xLorem'),true)
        compare(state.isDirty(),true)
        compare(files(),[undefined])
        compare(tabs.tabs[0].state.s.lines.length,1)
        state.undo()
        compare(state.getText().startsWith('Lorem'),true)
        ked.loadTab(tabs.tabs[0])
        compare(state.getText(),'new')
        compare(ked.currentFile,undefined)
    })
    await section("the parked buffer becomes the first tab", async function ()
    {
        await fresh()
        ked.newTab()
        await ked.load('files/text/single.txt')
        ked.newTab()
        compare(files().map(function (f)
        {
            return (f != null ? f.split('/').pop() : undefined)
        }),['single.txt','ipsum.txt'])
        ked.loadTab(tabs.tabs[1])
        compare(files().map(function (f)
        {
            return (f != null ? f.split('/').pop() : undefined)
        }),[undefined,'single.txt'])
    })
    await section("listeners hear the swap", async function ()
    {
        await fresh()
        ked.newTab()
        heard = []
        events = ['lines.changed','view.changed','colors.changed','cursorsSet']
        emit = state.emit
        state.emit = function (e, ...args)
        {
            heard.push(e)
            return emit.call(state,e,...args)
        }
        ked.loadTab(tabs.tabs[0])
        delete state.emit
        compare(events.filter(function (e)
        {
            return _k_.in(e,heard)
        }),events)
    })
    await section("the bubbles show the parked files", async function ()
    {
        await fresh()
        ked.newTab()
        await ked.load('files/text/single.txt')
        ked.newTab()
        row = titleRow()
        compare(tabs.files.map(function (f)
        {
            return f.file.split('/').pop()
        }),['single.txt','ipsum.txt'])
        compare(tabs.files.map(function (f)
        {
            return row.slice(f.cells.x + 2, f.cells.x + f.rounded.length - 1).trim()
        }),['single.txt','ipsum.txt'])
        compare(title.titlefile.file,'untitled')
        tabs.clear()
    })
}
toExport["tabs"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGFicy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC90YWJzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQWMsY0FBUDs7QUFFUCxTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87QUFDaEIsUUFBUyxJQUFJO0FBQ2IsT0FBUyxNQUFNOztBQUVmOztXQUFXLEtBQUssS0FBSyxjQUFLOztlQUFNLEVBQUU7Ozs7QUFFbEM7O0lBQ0ksS0FBSztpQkFDSCxJQUFJLEtBQUs7OztBQUVmOztJQUNJLE1BQU0sT0FBTyxFQUFFLEVBQUUsSUFBSTtJQUNyQixJQUFJLE9BQU87SUFDWCxNQUFNO1dBQ04sSUFBSSxPQUFPLElBQUk7Ozs7OztjQU1UO1FBQ0YsTUFBTSxPQUFPO1FBRWIsSUFBSSxNQUFNLFNBQVMsTUFBTTtRQUVPLFFBQWhDLEtBQUssS0FBSyxPQUF3QjtRQUNLLFFBQXZDLEtBQUssS0FBSyxHQUFHLEtBQUssU0FBUyxhQUFjO1FBQ1QsUUFBaEMsTUFBTSxVQUE0QjtRQUNGLFFBQWhDLE1BQU0sVUFBNEI7UUFDRixRQUFoQyxJQUFJLFlBQThCOzs7O2NBSWhDO1FBQ0YsTUFBTSxPQUFPO1FBQ2IsSUFBSTtRQUNKLE1BQU0sT0FBTztRQUViLElBQUksUUFBUSxLQUFLLEtBQUs7UUFFZSxRQUFyQyxJQUFJLFlBQVksU0FBUyxhQUFjO1FBQ0YsUUFBckMsTUFBTSxVQUFVLFdBQVcsVUFBWTtRQUNGLFFBQXJDLE1BQU0sVUFBaUM7UUFDRixRQUFyQyxTQUF3QztRQUNILFFBQXJDLEtBQUssS0FBSyxHQUFHLE1BQU0sRUFBRSxNQUFNLE9BQVk7UUFFdkMsTUFBTTtRQUMrQixRQUFyQyxNQUFNLFVBQVUsV0FBVyxTQUFZO1FBRXZDLElBQUksUUFBUSxLQUFLLEtBQUs7UUFFTixRQUFoQixNQUFNLFVBQVk7UUFDRixRQUFoQixJQUFJLFlBQWM7Ozs7Y0FJaEI7UUFDRixJQUFJO2NBQ0YsSUFBSSxLQUFLO1FBQ1gsSUFBSTtRQUVvQyxRQUF4QyxRQUFRLGNBQUs7O29CQUFNLFlBQUEsRUFBRyxNQUFNLEtBQUs7WUFBVSxhQUFhO1FBRXhELElBQUksUUFBUSxLQUFLLEtBQUs7UUFFa0IsUUFBeEMsUUFBUSxjQUFLOztvQkFBTSxZQUFBLEVBQUcsTUFBTSxLQUFLO1lBQVUsVUFBVTs7OztjQUluRDtRQUNGLElBQUk7UUFDSjtRQUNBLFVBQVUsZ0JBQWdCLGVBQWUsaUJBQWlCO1FBQzFELE9BQVMsTUFBTTtRQUNmLE1BQU0saUJBQVEsTUFBRTs7WUFDWixNQUFNLEtBQUs7bUJBQ1gsS0FBSyxLQUFLLE1BQU0sS0FBRTs7UUFFdEIsSUFBSSxRQUFRLEtBQUssS0FBSztlQUVmLE1BQU07UUFDb0IsUUFBakMsT0FBTyxpQkFBUTs7MEJBQU0sRUFBSztXQUFTOzs7O2NBSWpDO1FBQ0YsSUFBSTtjQUNGLElBQUksS0FBSztRQUNYLElBQUk7UUFFSixNQUFNO1FBQ3lDLFFBQS9DLEtBQUssTUFBTSxjQUFLOzttQkFBTSxFQUFFLEtBQUssTUFBTSxLQUFLO1lBQVUsYUFBYTtRQUNlLFFBQTlFLEtBQUssTUFBTSxjQUFLOzttQkFBTSxVQUFJLEVBQUUsTUFBTSxJQUFFLEdBQUksRUFBRSxNQUFNLElBQUUsRUFBRSxRQUFRLFNBQU8sR0FBRztZQUFXLGFBQWE7UUFDekUsUUFBckIsTUFBTSxVQUFVLEtBQU87UUFFdkIsS0FBSyJ9
