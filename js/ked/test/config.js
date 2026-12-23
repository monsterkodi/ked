var toExport = {}
var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var baseData, baseFile, count, field, fits, form, full, knob, loads, nut, s, size, t, tops, w, x, y

import kxk from "../../kxk.js"
let noon = kxk.noon
let nfs = kxk.nfs
let post = kxk.post

import view from "../view/base/view.js"
import toggle from "../view/base/toggle.js"
import slider from "../view/base/slider.js"
import words from "../view/base/words.js"

import config from "../util/config.js"
import harness from "../util/harness.js"

import theme from "../theme/theme.js"
import color from "../theme/color.js"

form = ked.config
baseData = config.data
baseFile = config.file
size = ked.t.size

function open (data)
{
    config.file = ked.testFile('config/config')
    config.data = data
    form.show()
    return ked.draw()
}

function done ()
{
    clearTimeout(config.saveTimer)
    config.saveTimer = null
    form.hide()
    form.folds = {}
    form.top = 0
    form.shapeBuilt = null
    config.data = baseData
    config.file = baseFile
    ked.t.size = size
    ked.editor.grabFocus()
    return ked.draw()
}

async function saved ()
{
    await config.flush()
    return await noon.load(config.file)
}

function resize (cols, rows)
{
    ked.t.size = [cols,rows]
    return ked.draw()
}

function row (path)
{
    ked.draw()
    form.reveal = form.shownRows().find(function (r)
    {
        return r.path.join('.') === path
    })
    ked.draw()
    return form.shownRows().find(function (r)
    {
        return r.path.join('.') === path
    })
}

function labels ()
{
    ked.draw()
    return form.shownRows().map(function (r)
    {
        return r.path.join('.')
    })
}

function focused ()
{
    var _48_28_

    return ((_48_28_=form.focusRow()) != null ? _48_28_.path.join('.') : undefined)
}

function middle (r)
{
    return [r.field.cells.x + 1,r.field.cells.y]
}

function wide ()
{
    return ['section','label','value','info'].filter(function (k)
    {
        return form.columns[k].w
    })
}

function place (v, cols)
{
    ked.screen.init()
    v.layout(10,5,cols,1)
    v.changed = []
    return v.on('valueChange',function (value)
    {
        return v.changed.push(value)
    })
}
toExport["config"] = async function ()
{
    await section("toggle", async function ()
    {
        await section("keys and clicks flip it", async function ()
        {
            t = new toggle(ked.screen,'test_toggle')
            place(t,toggle.WIDTH)
            ked.key('space',t)
            compare(t.current(),true)
            ked.key('right',t)
            ked.key('left',t)
            compare(t.current(),false)
            t.onMouse({type:'press',button:'left',cell:[12,5]})
            compare(t.current(),true)
            compare(t.changed,[true,false,true])
            ked.editor.grabFocus()
        })
        await section("the knob slides in its groove", async function ()
        {
            t = new toggle(ked.screen,'test_toggle')
            place(t,toggle.WIDTH)
            knob = function ()
            {
                return [0,1,2,3,4,5].map(function (x)
                {
                    return _k_.eql(color.values(theme.toggle[(t.current() ? 'on' : 'off')].knob), t.cells.get_fg(x,0))
                })
            }
            t.draw()
            compare(knob(),[false,true,true,false,false,false])
            t.set(true)
            t.draw()
            compare(knob(),[false,false,false,true,true,false])
        })
    })
    await section("slider", async function ()
    {
        await section("keys, wheel and dragging move the knob", async function ()
        {
            s = new slider(ked.screen,'test_slider',{min:0,max:1,step:0.05})
            place(s,28)
            s.set(0.4)
            ked.key('right',s)
            compare(s.current(),0.45)
            ked.key('shift+left',s)
            compare(s.current(),0)
            s.onWheel({dir:'up',cell:[12,5]})
            compare(s.current(),0.05)
            s.onMouse({type:'press',button:'left',cell:[11,5]})
            s.onMouse({type:'drag',cell:[60,9]})
            compare(s.current(),1)
            s.onMouse({type:'release',cell:[60,9]})
            s.draw()
            compare(s.cells.row(0).includes('1.00'),true)
            ked.editor.grabFocus()
        })
    })
    await section("words", async function ()
    {
        await section("the words wrap and stay on one line", async function ()
        {
            w = new words(ked.screen,'test_words')
            w.set('one two three four')
            compare(w.rows(40),1)
            compare(w.rows(9),3)
            w.layout(10,5,40,1)
            w.state.moveCursors('eol')
            ked.type(' five',w)
            ked.key('return',w)
            compare(w.current(),'one two three four five')
            w.del()
            ked.editor.grabFocus()
        })
    })
    await section("rows", async function ()
    {
        await section("known keys are listed even when they are not in the file", async function ()
        {
            open({zen:{enable:true},my:{own:3}})
            compare(row('zen.enable').field.current(),true)
            compare(row('zen.enable').unset(),false)
            compare(row('spell.dict').field.current(),'en_US')
            compare(row('spell.dict').unset(),true)
            compare(labels().includes('my.own'),true)
            done()
        })
        await section("a change applies at once and is saved", async function ()
        {
            open({theme:{vibrant:0.5},shelf:{maxRows:3}})
            loads = 0
            count = function ()
            {
                return loads += 1
            }
            post.on('config.loaded',count)
            ked.key('right',row('theme.vibrant').field)
            compare(config.get('theme.vibrant'),0.55)
            compare(loads,1)
            post.removeListener('config.loaded',count)
            ked.focus(row('shelf.maxRows').field)
            ked.key('end')
            ked.type('1')
            compare(await saved(),{theme:{vibrant:0.55},shelf:{maxRows:31}})
            done()
        })
        await section("both encodings of space flip a switch", async function ()
        {
            open({zen:{enable:false}})
            ked.focus(row('zen.enable').field)
            ked.onKey(' ',{combo:' ',key:' ',char:' '})
            compare(config.get('zen.enable'),true)
            ked.onKey('space',{combo:'space',key:'space',char:' '})
            compare(config.get('zen.enable'),false)
            done()
        })
        await section("lists and percentages keep their type", async function ()
        {
            open({project:{ignore:['a']},cursor:{topOffset:'33%'}})
            ked.focus(row('project.ignore').field)
            ked.key('end')
            ked.type(' .b')
            compare(config.get('project.ignore'),['a','.b'])
            ked.key('right',row('cursor.topOffset').field)
            row('cursor.topOffset').field.changeValue(34)
            compare(config.get('cursor.topOffset'),'34%')
            done()
        })
        await section("a key with a dot is one key", async function ()
        {
            open({filetypes:{'.todo':'md'}})
            form.sections.find(function (s)
            {
                return s.key === 'filetypes'
            }).toggleFold()
            ked.key('right',row('filetypes..todo').field)
            compare(config.data.filetypes['.todo'] === 'md',false)
            compare(Object.keys(config.data.filetypes),['.todo'])
            done()
        })
        await section("backspace resets, in text with shift", async function ()
        {
            open({mapScroll:{enable:true,clickOffset:5}})
            ked.focus(row('mapScroll.enable').field)
            ked.key('backspace')
            compare(config.get('mapScroll.enable'),false)
            ked.focus(row('mapScroll.clickOffset').field)
            ked.key('shift+backspace')
            compare(config.get('mapScroll.clickOffset'),0)
            compare(row('mapScroll.clickOffset').field.current(),'0')
            done()
        })
        await section("an older file does not undo unsaved changes", async function ()
        {
            open({zen:{enable:false}})
            await noon.save(config.file,{zen:{enable:false}})
            ked.key('space',row('zen.enable').field)
            await config.reload()
            compare(config.get('zen.enable'),true)
            compare(await saved(),{zen:{enable:true}})
            done()
        })
        await section("a change of the file shows up", async function ()
        {
            open({zen:{enable:false}})
            config.data = {zen:{enable:true},my:{own:'x'}}
            post.emit('config.loaded',config.data)
            compare(row('zen.enable').field.current(),true)
            compare(row('my.own').field.current(),'x')
            done()
        })
    })
    await section("folds", async function ()
    {
        await section("long sections start closed", async function ()
        {
            open({filetypes:{kk:'js',ked:'js'}})
            compare(labels().includes('filetypes.kk'),false)
            ked.key('return',row('filetypes').field)
            compare(labels().includes('filetypes.kk'),true)
            ked.key('left',row('filetypes').field)
            compare(labels().includes('filetypes.kk'),false)
            done()
        })
        await section("a click on the name folds a section", async function ()
        {
            open({})
            nut = form.sections[0]
            ked.click(nut.cells.x + 2,nut.cells.y + 1)
            compare(labels().slice(0, 2),['nutshell','dirtree.follow'])
            ked.click(nut.cells.x + 2,nut.cells.y)
            compare(labels()[0],'nutshell.height')
            done()
        })
    })
    await section("focus", async function ()
    {
        await section("up, down and tab walk through the rows", async function ()
        {
            open({})
            ked.focus(form)
            ked.key('down')
            compare(focused(),'nutshell.height')
            ked.key('tab')
            ked.key('down')
            compare(focused(),'nutshell.maxHeight')
            ked.key('up')
            compare(focused(),'nutshell.minHeight')
            ked.key('cmd+down')
            compare(focused(),'theme.lightness')
            ked.draw()
            compare(form.focusRow().collapsed(),false)
            done()
        })
        await section("the mouse focuses fields but not the form", async function ()
        {
            open({})
            ked.move(form.cells.x + 1,form.cells.y + 1)
            compare(ked.focusName,'config')
            ked.move(...middle(row('nutshell.minHeight')))
            compare(focused(),'nutshell.minHeight')
            ked.move(form.cells.x + 1,form.cells.y + 1)
            compare(focused(),'nutshell.minHeight')
            done()
        })
        await section("the wheel changes the focused field under it", async function ()
        {
            open({nutshell:{height:20}})
            ;[x,y] = middle(row('nutshell.height'))
            ked.wheel(x,y,'up')
            compare(config.get('nutshell.height'),21)
            ked.wheel(form.cells.x + 3,y,'down',2)
            compare(config.get('nutshell.height'),21)
            compare(form.top > 0,true)
            done()
        })
    })
    await section("popup", async function ()
    {
        await section("the list of a dropdown opens above it", async function ()
        {
            open({})
            field = row('dirtree.followTargetScroll').field
            ked.key('return',field)
            compare(ked.poplist.visible(),true)
            compare(form.visible(),true)
            ked.key('down')
            ked.key('return')
            compare(ked.poplist.visible(),false)
            compare(form.visible(),true)
            compare(field.hasFocus(),true)
            compare(config.get('dirtree.followTargetScroll'),'top')
            compare((view.currentPopup === form),true)
            done()
        })
        await section("closing it closes the list too", async function ()
        {
            open({})
            ked.key('return',row('dirtree.followTargetScroll').field)
            form.close()
            compare(ked.poplist.visible(),false)
            compare(ked.focusName,'editor')
            done()
        })
        await section("esc and a click outside close it", async function ()
        {
            open({})
            ked.focus(form)
            ked.key('esc')
            compare(form.visible(),false)
            compare(ked.focusName,'editor')
            ked.onKey('cmd+,',{combo:'cmd+,'})
            compare(form.visible(),true)
            post.emit('dircol.toggle')
            ked.draw()
            compare(form.visible(),true)
            ked.onMouse({type:'press',button:'left',count:1,cell:[2,ked.screen.rows - 2]})
            compare(form.visible(),false)
            post.emit('dircol.toggle')
            done()
        })
    })
    await section("filter", async function ()
    {
        await section("typing shows it and narrows the rows", async function ()
        {
            open({})
            ked.focus(form)
            ked.type('color')
            compare(form.filter.visible(),true)
            compare(labels(),['nutshell.spinnerFollowsAction','theme.vibrant','theme.lightness'])
            ked.type(' the')
            compare(labels(),['nutshell.spinnerFollowsAction','theme.vibrant','theme.lightness'])
            ked.type('me')
            compare(labels(),['theme.vibrant','theme.lightness'])
            ked.key('down')
            compare(focused(),'theme.vibrant')
            ked.key('esc')
            compare(form.filter.visible(),false)
            compare(form.visible(),true)
            compare(labels().length > 20,true)
            done()
        })
        await section("it hides when it is left empty", async function ()
        {
            open({})
            ked.focus(form)
            ked.key('cmd+f')
            compare(form.filter.visible(),true)
            ked.key('down')
            ked.draw()
            compare(form.filter.visible(),false)
            done()
        })
        await section("letters in a number go to the filter", async function ()
        {
            open({nutshell:{height:20}})
            ked.focus(row('nutshell.height').field)
            ked.type('zen')
            compare(config.get('nutshell.height'),20)
            compare(labels(),['zen.enable'])
            done()
        })
        await section("it finds rows in closed folds", async function ()
        {
            open({filetypes:{salter:'js'}})
            ked.focus(form)
            ked.type('salter')
            compare(labels(),['filetypes.salter'])
            done()
        })
    })
    await section("columns", async function ()
    {
        await section("info shrinks first, then section, then label", async function ()
        {
            open({})
            resize(160,40)
            compare(wide(),['section','label','value','info'])
            full = form.columns
            resize(110,40)
            compare(wide(),['section','label','value','info'])
            compare(form.columns.info.w < full.info.w,true)
            resize(78,40)
            compare(wide(),['section','label','value'])
            resize(60,40)
            compare(wide(),['label','value'])
            compare(form.columns.label.w,full.label.w)
            compare(form.columns.value.w,full.value.w)
            resize(32,40)
            compare(wide(),['value'])
            done()
        })
        await section("it never gets wider than the screen", async function ()
        {
            open({})
            fits = (function() { var r = []; for (var i = 160; i >= 8; i--){ r.push(i); } return r; }).apply(this).every(function (cols)
            {
                resize(cols,20)
                return form.cells.x >= 0 && form.cells.x + form.cells.cols <= cols
            })
            compare(fits,true)
            done()
        })
        await section("every other section has the odd background", async function ()
        {
            open({})
            tops = form.sections.slice(0, 3).map(function (s)
            {
                return s.cells.get_bg(0,0)
            })
            compare(tops,[color.values(theme.config.even),color.values(theme.config.odd),color.values(theme.config.even)])
            done()
        })
    })
}
toExport["config"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2NvbmZpZy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFVLFVBQUE7SUFBUztJQUFLO0lBQUk7O09BQ1QsV0FBUDtPQUFZLGFBQVo7T0FBbUIsYUFBbkI7T0FBMEIsWUFBMUI7O09BQ08sYUFBWjtPQUFtQixjQUFuQjs7T0FDWSxZQUFaO09BQWtCLFlBQWxCOztBQUVQLE9BQVcsSUFBSTtBQUNmLFdBQVcsT0FBTztBQUNsQixXQUFXLE9BQU87QUFDbEIsT0FBVyxJQUFJLEVBQUU7O1NBRWpCLE1BQU87O0lBQ0gsT0FBTyxPQUFPLElBQUksU0FBUztJQUMzQixPQUFPLE9BQU87SUFDZCxLQUFLO1dBQ0wsSUFBSTs7O1NBRVI7O0lBQ0ksYUFBYSxPQUFPO0lBQ3BCLE9BQU8sWUFBWTtJQUNuQixLQUFLO0lBQ0wsS0FBSztJQUNMLEtBQUssTUFBUztJQUNkLEtBQUssYUFBYTtJQUNsQixPQUFPLE9BQU87SUFDZCxPQUFPLE9BQU87SUFDZCxJQUFJLEVBQUUsT0FBUTtJQUNkLElBQUksT0FBTztXQUNYLElBQUk7OztlQUVSOztVQUNNLE9BQU87aUJBQ1AsS0FBSyxLQUFLLE9BQU87OztTQUV2QixRQUFTLE1BQUs7O0lBQ1YsSUFBSSxFQUFFLFFBQVEsS0FBSztXQUNuQixJQUFJOzs7U0FFUixLQUFNOztJQUNGLElBQUk7SUFDSixLQUFLLFNBQVMsS0FBSyxZQUFZLGVBQU07O2VBQU0sRUFBRSxLQUFLLEtBQUssU0FBUTs7SUFDL0QsSUFBSTtXQUNKLEtBQUssWUFBWSxlQUFNOztlQUFNLEVBQUUsS0FBSyxLQUFLLFNBQVE7Ozs7U0FFckQ7O0lBQ0ksSUFBSTtXQUNKLEtBQUssWUFBWSxjQUFLOztlQUFNLEVBQUUsS0FBSyxLQUFLOzs7O1NBRTVDOzs7O3FCQUFhLEtBQUssOEJBQVksS0FBSyxLQUFLOzs7U0FDeEMsUUFBVTs7WUFBTSxFQUFFLE1BQU0sTUFBTSxJQUFFLEVBQUUsRUFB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
