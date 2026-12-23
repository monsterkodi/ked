var toExport = {}
var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var a, b, baseData, baseFile, c, clr, cols, count, cross, field, fits, fold, form, full, gutter, key, knob, line, loads, name, nut, one, r, s, shown, size, t, title, tops, two, visible, w, x, y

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

function unfold (path)
{
    row(path).field.change(false)
    return ked.draw()
}

function adder ()
{
    return form.shownRows().find(function (r)
    {
        return r.type === 'add' && r.path.join('.') === 'files.filetypes'
    })
}

function focused ()
{
    var _54_28_

    return ((_54_28_=form.focusRow()) != null ? _54_28_.path.join('.') : undefined)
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
            compare(knob(),[true,false,true,false,false,false])
            compare(t.cells.get_bg(1,0),color.values(theme.toggle.off.knob))
            t.set(true)
            t.draw()
            compare(knob(),[false,false,false,true,false,true])
            compare(t.cells.get_bg(4,0),color.values(theme.toggle.on.knob))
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
            open({files:{filetypes:{'.todo':'md'}}})
            ked.key('right',row('files.filetypes').field)
            ked.key('right',row('files.filetypes..todo').field)
            compare(config.data.files.filetypes['.todo'] === 'md',false)
            compare(Object.keys(config.data.files.filetypes),['.todo'])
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
        await section("long maps and lists start closed", async function ()
        {
            open({files:{filetypes:{kk:'js',ked:'js'},sources:['js','kode','md']}})
            compare(labels().includes('files.filetypes.kk'),false)
            ked.key('return',row('files.filetypes').field)
            compare(labels().includes('files.filetypes.kk'),true)
            ked.key('left',row('files.filetypes').field)
            compare(labels().includes('files.filetypes.kk'),false)
            fold = row('files.sources')
            compare(fold.field.text(),'▸ 3')
            ked.focus(fold.field)
            ked.key('return')
            ked.key('down')
            ked.key('end')
            ked.type(' zig')
            compare(config.get('files.sources'),['js','kode','md','zig'])
            compare(fold.field.text(),'▾ 4')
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
        await section("a folded section is a plain name and a count beside it", async function ()
        {
            open({})
            resize(160,40)
            nut = form.sections[0]
            title = function (y)
            {
                return ked.screen.get_attr(nut.cells.x + form.columns.section.x,nut.cells.y + y)[0]
            }
            compare(title(1),'b')
            compare(ked.row(nut.cells.y + 1).trim().startsWith('nutshell'),false)
            nut.toggleFold()
            compare(ked.row(nut.cells.y).trim().startsWith('nutshell'),true)
            compare(title(0),'b')
            compare(ked.row(nut.cells.y).trim().split(/\s+/),['nutshell',`${nut.rows.length - 1}`])
            compare(nut.foldRow.field.cells.x,nut.cells.x + form.columns.label.x)
            resize(32,40)
            compare(nut.foldRow.field.cells.x,nut.cells.x + form.columns.value.x)
            done()
        })
        await section("a folded section is one line high", async function ()
        {
            open({})
            ;[a,b,c] = form.sections
            a.toggleFold()
            b.toggleFold()
            ked.draw()
            compare(b.cells.y - a.cells.y,1)
            compare(c.cells.y - b.cells.y,1)
            ked.click(b.cells.x + 2,b.cells.y)
            compare(c.cells.y - b.cells.y > 1,true)
            done()
        })
        await section("an empty line is below the name beside a single row", async function ()
        {
            open({one:{a:1},two:{b:2}})
            ;[one,two] = form.sections.slice(-2)
            form.reveal = two.rows[1]
            ked.draw()
            compare(two.cells.y - one.cells.y,4)
            done()
        })
        await section("an empty line is above the first row and below each", async function ()
        {
            open({})
            ;[a,b] = form.sections[0].rows.slice(1, 3)
            compare(a.cells.y - form.sections[0].cells.y,1)
            compare(b.cells.y - a.cells.y,2)
            compare(ked.row(a.cells.y + 1).includes('minHeight'),false)
            compare(ked.row(b.cells.y).includes('minHeight'),true)
            done()
        })
    })
    await section("entries", async function ()
    {
        await section("a typed name adds an entry", async function ()
        {
            open({files:{filetypes:{kk:'js'},sources:['js']}})
            unfold('files.filetypes')
            ked.focus(adder().field)
            ked.type('where')
            ked.key('return')
            compare(focused(),'files.filetypes.where')
            compare(Object.keys(config.get('files.filetypes')),['kk','where'])
            form.focusRow().field.pick('zig')
            compare(await saved(),{files:{filetypes:{kk:'js',where:'zig'},sources:['js']}})
            compare(adder().field.current(),'')
            done()
        })
        await section("a name that exists is focused and keeps its value", async function ()
        {
            open({files:{filetypes:{kk:'js',ked:'zig'}}})
            unfold('files.filetypes')
            ked.focus(adder().field)
            ked.type('kk')
            ked.key('return')
            compare(focused(),'files.filetypes.kk')
            compare(config.get('files.filetypes'),{kk:'js',ked:'zig'})
            done()
        })
        await section("esc clears the name before it closes the view", async function ()
        {
            open({})
            unfold('files.filetypes')
            ked.focus(adder().field)
            ked.type('x')
            ked.key('esc')
            compare(form.visible(),true)
            compare(adder().field.current(),'')
            ked.key('esc')
            compare(form.visible(),false)
            done()
        })
        await section("backspace removes an entry", async function ()
        {
            open({files:{filetypes:{'.a':'js',b:'md',c:'zig'},sources:['js']}})
            unfold('files.filetypes')
            ked.focus(row('files.filetypes..a').field)
            ked.key('backspace')
            compare(config.get('files.filetypes'),{b:'md',c:'zig'})
            compare(focused(),'files.filetypes.b')
            ked.key('backspace')
            ked.key('backspace')
            compare(adder().field.hasFocus(),true)
            compare(await saved(),{files:{sources:['js']}})
            done()
        })
        await section("a click on the cross removes an entry", async function ()
        {
            open({files:{filetypes:{a:'js',b:'md'}}})
            resize(160,40)
            unfold('files.filetypes')
            r = row('files.filetypes.a')
            x = r.cells.x + form.columns.label.x
            cross = function ()
            {
                return ked.row(r.cells.y).includes('✕')
            }
            compare(cross(),false)
            ked.focus(r.field)
            compare(cross(),false)
            ked.move(x + 3,r.cells.y)
            compare(cross(),true)
            compare(ked.screen.get_fg(x,r.cells.y),color.values(theme.config.entry.remove))
            ked.move(x,r.cells.y)
            compare(ked.screen.get_fg(x,r.cells.y),color.values(theme.config.entry.hover))
            ked.move(x + 3,r.cells.y)
            compare(ked.screen.get_fg(x,r.cells.y),color.values(theme.config.entry.remove))
            ked.move(x,r.cells.y + 1)
            compare(cross(),false)
            ked.click(x + 3,r.cells.y)
            compare(config.get('files.filetypes'),{a:'js',b:'md'})
            ked.click(x,r.cells.y)
            compare(config.get('files.filetypes'),{b:'md'})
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
        await section("the mouse highlights a row without focusing it", async function ()
        {
            open({})
            resize(160,40)
            r = row('nutshell.minHeight')
            clr = function (key)
            {
                return r.cells.get_fg(form.columns[key].x,0)
            }
            ked.focus(form)
            var list = ['label','info']
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                key = list[_a_]
                ked.move(r.cells.x + form.columns[key].x,r.cells.y)
                compare(clr('label'),color.values(theme.config.label.hover))
                compare(clr('info'),color.values(theme.config.info.hover))
                compare(ked.focusName,'config')
                ked.move(r.cells.x + form.columns.label.x,r.cells.y + 1)
                compare(clr('label'),color.values(theme.config.label.unset))
                compare(clr('info'),color.values(theme.config.info.fg))
            }
            done()
        })
        await section("a click beside a value focuses it and flips a toggle", async function ()
        {
            open({zen:{enable:false},nutshell:{height:20}})
            resize(160,40)
            var list1 = ['label','info']
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                key = list1[_b_]
                r = row('nutshell.height')
                ked.click(r.cells.x + form.columns[key].x,r.cells.y)
                compare(focused(),'nutshell.height')
                compare(config.get('nutshell.height'),20)
                r = row('zen.enable')
                ked.click(r.cells.x + form.columns[key].x,r.cells.y)
                compare(focused(),'zen.enable')
                compare(config.get('zen.enable'),(key === 'label'))
            }
            done()
        })
        await section("a click beside a fold opens and closes it", async function ()
        {
            open({files:{filetypes:{kk:'js'}}})
            resize(160,40)
            var list2 = ['label','info']
            for (var _c_ = 0; _c_ < list2.length; _c_++)
            {
                key = list2[_c_]
                r = row('files.filetypes')
                ked.click(r.cells.x + form.columns[key].x,r.cells.y)
                compare(focused(),'files.filetypes')
                compare(labels().includes('files.filetypes.kk'),(key === 'label'))
            }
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
            open({files:{filetypes:{salter:'js'}}})
            ked.focus(form)
            ked.type('salter')
            compare(labels(),['files.filetypes.salter'])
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
        await section("shortened section names end with an ellipsis", async function ()
        {
            open({})
            resize(160,40)
            nut = form.sections[0]
            name = function ()
            {
                return ked.row(nut.cells.y + 1).trim().split(/\s/)[0]
            }
            compare(name().includes('…'),false)
            cols = (function() { var r = []; for (var i = 90; i >= 60; i--){ r.push(i); } return r; }).apply(this).find(function (c)
            {
                resize(c,40)
                return (0 < form.columns.section.w && form.columns.section.w < nut.titleWidth())
            })
            compare(cols > 0,true)
            compare(name().includes('…'),true)
            done()
        })
        await section("descriptions wrap at words into two lines", async function ()
        {
            open({})
            resize(95,40)
            r = row('nutshell.maxMessageRows')
            line = function (y)
            {
                return ked.row(r.cells.y + y).slice(r.cells.x + form.columns.info.x).trim()
            }
            shown = `${line(0)} ${line(1)}`.replace('…','').trim()
            compare(r.info.split(' ').includes(line(0).split(' ').pop()),true)
            compare(line(1).length > 0,true)
            compare(r.info.startsWith(shown),true)
            resize(160,40)
            compare(line(0),r.info)
            compare(line(1),'')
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
        await section("it starts at the left edge without a gutter too", async function ()
        {
            open({})
            gutter = ked.editor.gutter
            shown = gutter.visible()
            var list3 = [true,false]
            for (var _d_ = 0; _d_ < list3.length; _d_++)
            {
                visible = list3[_d_]
                gutter.isVisible = visible
                ked.draw()
                compare(form.cells.x,0)
            }
            gutter.isVisible = shown
            done()
        })
        await section("nothing reaches into the function column", async function ()
        {
            open({})
            post.emit('dircol.toggle')
            ked.draw()
            post.emit('funcol.toggle')
            ked.draw()
            fits = (function() { var r = []; for (var i = 160; i >= 30; i--){ r.push(i); } return r; }).apply(this).every(function (cols)
            {
                var right

                resize(cols,60)
                right = form.cells.x + form.cells.cols
                return form.shownRows().every(function (r)
                {
                    return r.field.collapsed() || r.field.cells.x + r.field.cells.cols < right
                })
            })
            compare(fits,true)
            ked.t.size = size
            post.emit('funcol.toggle')
            ked.draw()
            post.emit('dircol.toggle')
            ked.draw()
            done()
        })
        await section("every other section has the odd background", async function ()
        {
            open({})
            resize(80,60)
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2NvbmZpZy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFVLFVBQUE7SUFBUztJQUFLO0lBQUk7O09BQ1QsV0FBUDtPQUFZLGFBQVo7T0FBbUIsYUFBbkI7T0FBMEIsWUFBMUI7O09BQ08sYUFBWjtPQUFtQixjQUFuQjs7T0FDWSxZQUFaO09BQWtCLFlBQWxCOztBQUVQLE9BQVcsSUFBSTtBQUNmLFdBQVcsT0FBTztBQUNsQixXQUFXLE9BQU87QUFDbEIsT0FBVyxJQUFJLEVBQUU7O1NBRWpCLE1BQU87O0lBQ0gsT0FBTyxPQUFPLElBQUksU0FBUztJQUMzQixPQUFPLE9BQU87SUFDZCxLQUFLO1dBQ0wsSUFBSTs7O1NBRVI7O0lBQ0ksYUFBYSxPQUFPO0lBQ3BCLE9BQU8sWUFBWTtJQUNuQixLQUFLO0lBQ0wsS0FBSztJQUNMLEtBQUssTUFBUztJQUNkLEtBQUssYUFBYTtJQUNsQixPQUFPLE9BQU87SUFDZCxPQUFPLE9BQU87SUFDZCxJQUFJLEVBQUUsT0FBUTtJQUNkLElBQUksT0FBTztXQUNYLElBQUk7OztlQUVSOztVQUNNLE9BQU87aUJBQ1AsS0FBSyxLQUFLLE9BQU87OztTQUV2QixRQUFTLE1BQUs7O0lBQ1YsSUFBSSxFQUFFLFFBQVEsS0FBSztXQUNuQixJQUFJOzs7U0FFUixLQUFNOztJQUNGLElBQUk7SUFDSixLQUFLLFNBQVMsS0FBSyxZQUFZLGVBQU07O2VBQU0sRUFBRSxLQUFLLEtBQUssU0FBUTs7SUFDL0QsSUFBSTtXQUNKLEtBQUssWUFBWSxlQUFNOztlQUFNLEVBQUUsS0FBSyxLQUFLLFNBQVE7Ozs7U0FFckQ7O0lBQ0ksSUFBSTtXQUNKLEtBQUssWUFBWSxjQUFLOztlQUFNLEVBQUUsS0FBSyxLQUFLOzs7O1NBRTVDLFFBQVM7O0lBQ0wsSUFBSSxNQUFNLE1BQU0sT0FBTztXQUN2QixJQUFJOzs7U0FFUjs7V0FBVyxLQUFLLFlBQVksZUFBTTs7ZUFBTSxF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
