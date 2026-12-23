var toExport = {}
var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var a, apart, b, baseData, baseFile, before, button, c, closed, clr, cols, count, cross, entries, field, fits, fold, folds, form, full, gutter, key, knob, line, loads, name, nut, one, press, r, s, shown, size, states, t, title, tops, two, visible, w, x, y, _406_17_

import kxk from "../../kxk.js"
let noon = kxk.noon
let nfs = kxk.nfs
let post = kxk.post
let sds = kxk.sds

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
        await section("the sources can be reset", async function ()
        {
            open({files:{sources:['mine']}})
            unfold('files.sources')
            r = form.shownRows().find(function (r)
            {
                return r.type === 'words'
            })
            ked.focus(r.field)
            ked.key('shift+backspace')
            compare(config.get('files.sources').length > 1,true)
            compare(config.get('files.sources').includes('mine'),false)
            compare(r.field.current(),config.get('files.sources').join(' '))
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
        await section("a click on the name renames an entry in place", async function ()
        {
            open({files:{filetypes:{a:'js',b:'md',c:'zig'},sources:['js']}})
            resize(160,40)
            unfold('files.filetypes')
            r = row('files.filetypes.b')
            ked.click(r.cells.x + form.columns.label.x + 2,r.cells.y)
            ked.type('ee')
            compare(config.get('files.filetypes'),{a:'js',b:'md',c:'zig'})
            compare(ked.row(r.cells.y).includes('bee'),true)
            ked.key('return')
            compare(focused(),'files.filetypes.bee')
            compare(form.focusRow().field.hasFocus(),true)
            compare(await saved(),{files:{filetypes:{a:'js',bee:'md',c:'zig'},sources:['js']}})
            compare(Object.keys(config.get('files.filetypes')),['a','bee','c'])
            done()
        })
        await section("esc keeps the old name", async function ()
        {
            open({files:{filetypes:{a:'js'}}})
            resize(160,40)
            unfold('files.filetypes')
            ked.focus(row('files.filetypes.a').field)
            ked.key('f2')
            ked.type('bc')
            ked.key('esc')
            compare(form.visible(),true)
            compare(row('files.filetypes.a').field.hasFocus(),true)
            compare(ked.row(form.focusRow().cells.y).includes('abc'),false)
            compare(config.get('files.filetypes'),{a:'js'})
            done()
        })
        await section("a name that is taken, empty or unusable stays in the field", async function ()
        {
            open({files:{filetypes:{a:'js',ab:'md'}}})
            resize(160,40)
            unfold('files.filetypes')
            ked.focus(row('files.filetypes.a').field)
            ked.key('f2')
            var list = ['ab','','|x']
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                name = list[_a_]
                form.focusRow().namer.set(name)
                ked.key('return')
                compare(form.focusRow().namer.hasFocus(),true)
                compare(config.get('files.filetypes'),{a:'js',ab:'md'})
            }
            done()
        })
        await section("a changed name survives losing the focus", async function ()
        {
            open({files:{filetypes:{a:'js',b:'md'}}})
            resize(160,40)
            unfold('files.filetypes')
            a = row('files.filetypes.a')
            b = row('files.filetypes.b')
            ked.focus(a.field)
            ked.key('f2')
            ked.type('x')
            ked.move(...middle(b))
            compare(focused(),'files.filetypes.b')
            compare(a.namer.current(),'ax')
            ked.focus(a.namer)
            ked.key('esc')
            ked.move(form.cells.x + 1,form.cells.y + 1)
            ked.key('f2')
            ked.move(...middle(b))
            compare(focused(),'files.filetypes.b')
            compare((((_406_17_=a.namer) != null ? _406_17_ : null)),null)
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
            var list1 = ['label','info']
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                key = list1[_b_]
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
            var list2 = ['label','info']
            for (var _c_ = 0; _c_ < list2.length; _c_++)
            {
                key = list2[_c_]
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
            var list3 = ['label','info']
            for (var _d_ = 0; _d_ < list3.length; _d_++)
            {
                key = list3[_d_]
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
    await section("head", async function ()
    {
        await section("it collapses and expands all sections", async function ()
        {
            open({files:{filetypes:{kk:'js'}}})
            resize(160,40)
            folds = form.head.folds
            closed = function ()
            {
                return form.sections.map(function (s)
                {
                    return s.isFolded()
                })
            }
            states = function ()
            {
                return folds.items.map(function (i)
                {
                    return i.state === true
                })
            }
            ;[x,y] = [folds.cells.x,folds.cells.y]
            compare(states(),[false,true])
            ked.click(x + 2,y)
            compare(closed().every(function (c)
            {
                return c
            }),true)
            compare(states(),[true,false])
            ked.click(form.sections[1].cells.x + 2,form.sections[1].cells.y)
            compare(states(),[false,false])
            ked.click(x + folds.cells.cols - 3,y)
            compare(closed().some(function (c)
            {
                return c
            }),false)
            compare(states(),[false,true])
            compare(labels().includes('files.filetypes.kk'),false)
            done()
        })
        await section("the keys reach it above the first row", async function ()
        {
            open({})
            ked.focus(form)
            ked.key('down')
            compare(focused(),'nutshell.height')
            ked.key('up')
            compare(form.head.defaults.hasFocus(),true)
            ked.key('up')
            compare(form.head.folds.hasFocus(),true)
            ked.key('left')
            ked.draw()
            compare(form.sections[0].isFolded(),true)
            ked.key('right')
            ked.draw()
            compare(form.sections[0].isFolded(),false)
            done()
        })
        await section("defaults drops the known keys and undo brings them back", async function ()
        {
            before = {zen:{enable:true},theme:{vibrant:0.1,mine:4},files:{filetypes:{kk:'js'},sources:['js']},my:{own:3}}
            open(_k_.clone((before)))
            resize(160,40)
            button = form.head.defaults
            press = function ()
            {
                return ked.click(button.cells.x + 3,button.cells.y)
            }
            press()
            compare(config.get('zen.enable'),undefined)
            compare(config.get('theme'),{mine:4})
            compare(config.get('my'),{own:3})
            var list4 = ['files.sources','files.filetypes']
            for (var _e_ = 0; _e_ < list4.length; _e_++)
            {
                key = list4[_e_]
                compare(_k_.empty(config.get(key)),false)
                compare((_k_.eql(config.get(key), sds.get(before,key))),false)
            }
            compare(button.items[0].label,'undo')
            await config.flush()
            await config.reload()
            compare(button.items[0].label,'undo')
            press()
            compare(await saved(),before)
            compare(button.items[0].label,'defaults')
            done()
        })
        await section("maps have default entries, a map of your own replaces them", async function ()
        {
            entries = function ()
            {
                return labels().filter(function (l)
                {
                    return l.startsWith('scale.md.')
                })
            }
            open({scale:{md:{mine:3}}})
            resize(160,40)
            compare(entries(),['scale.md.mine'])
            ked.click(form.head.defaults.cells.x + 3,form.head.defaults.cells.y)
            compare(entries().length > 1,true)
            compare(entries().includes('scale.md.mine'),false)
            await noon.save(config.file,{scale:{md:{mine:3}}})
            config.saveTimer = null
            await config.reload()
            compare(config.get('scale.md'),{mine:3})
            compare(Object.keys(config.get('scale.kode')).length > 0,true)
            done()
        })
        await section("another change ends the undo", async function ()
        {
            open({zen:{enable:true}})
            resize(160,40)
            button = form.head.defaults
            ked.click(button.cells.x + 3,button.cells.y)
            compare(button.items[0].label,'undo')
            ked.key('space',row('zen.enable').field)
            compare(button.items[0].label,'defaults')
            compare(config.get('zen.enable'),true)
            done()
        })
        await section("the filter hides it and small windows keep its fields apart", async function ()
        {
            open({})
            compare(form.head.cells.rows > 0,true)
            apart = (function() { var r = []; for (var i = 160; i >= 20; i--){ r.push(i); } return r; }).apply(this).every(function (cols)
            {
                var right

                resize(cols,30)
                ;[a,b] = [form.head.folds.cells,form.head.defaults.cells]
                right = form.cells.x + form.cells.cols
                return (!b.cols || a.x + a.cols <= b.x) && a.x + a.cols <= right && b.x + b.cols <= right
            })
            compare(apart,true)
            ked.t.size = size
            ked.focus(form)
            ked.type('zen')
            ked.draw()
            compare(form.head.cells.rows,0)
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
            var list5 = [true,false]
            for (var _f_ = 0; _f_ < list5.length; _f_++)
            {
                visible = list5[_f_]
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
            compare(tops,[color.values(theme.config.odd),color.values(theme.config.even),color.values(theme.config.odd)])
            done()
        })
    })
}
toExport["config"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2NvbmZpZy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFVLFVBQUE7SUFBUztJQUFLO0lBQUk7SUFBSzs7T0FDZCxXQUFQO09BQVksYUFBWjtPQUFtQixhQUFuQjtPQUEwQixZQUExQjs7T0FDTyxhQUFaO09BQW1CLGNBQW5COztPQUNZLFlBQVo7T0FBa0IsWUFBbEI7O0FBRVAsT0FBVyxJQUFJO0FBQ2YsV0FBVyxPQUFPO0FBQ2xCLFdBQVcsT0FBTztBQUNsQixPQUFXLElBQUksRUFBRTs7U0FFakIsTUFBTzs7SUFDSCxPQUFPLE9BQU8sSUFBSSxTQUFTO0lBQzNCLE9BQU8sT0FBTztJQUNkLEtBQUs7V0FDTCxJQUFJOzs7U0FFUjs7SUFDSSxhQUFhLE9BQU87SUFDcEIsT0FBTyxZQUFZO0lBQ25CLEtBQUs7SUFDTCxLQUFLO0lBQ0wsS0FBSyxNQUFTO0lBQ2QsS0FBSyxhQUFhO0lBQ2xCLE9BQU8sT0FBTztJQUNkLE9BQU8sT0FBTztJQUNkLElBQUksRUFBRSxPQUFRO0lBQ2QsSUFBSSxPQUFPO1dBQ1gsSUFBSTs7O2VBRVI7O1VBQ00sT0FBTztpQkFDUCxLQUFLLEtBQUssT0FBTzs7O1NBRXZCLFFBQVMsTUFBSzs7SUFDVixJQUFJLEVBQUUsUUFBUSxLQUFLO1dBQ25CLElBQUk7OztTQUVSLEtBQU07O0lBQ0YsSUFBSTtJQUNKLEtBQUssU0FBUyxLQUFLLFlBQVksZUFBTTs7ZUFBTSxFQUFFLEtBQUssS0FBSyxTQUFROztJQUMvRCxJQUFJO1dBQ0osS0FBSyxZQUFZLGVBQU07O2VBQU0sRUFBRSxLQUFLLEtBQUssU0FBUTs7OztTQUVyRDs7SUFDSSxJQUFJO1dBQ0osS0FBSyxZQUFZLGNBQUs7O2VBQU0sRUFBRSxLQUFLLEtBQUs7Ozs7U0FFNUMsUUFBUzs7SUFDTCxJQUFJLE1BQU0sTUFBTSxPQUFPO1dBQ3ZCLElBQUk7OztTQUVSOztXQUFXLEtBQUssWUFBWSxlQUFNOztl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
