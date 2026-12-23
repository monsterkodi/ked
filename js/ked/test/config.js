var toExport = {}
var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isArr: function (o) {return Array.isArray(o)}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var a, all, apart, b, baseData, baseFile, before, button, c, caps, closed, clr, cols, count, cross, entries, ext, field, fits, fold, folds, form, full, gutter, i, key, knob, left, line, loads, md, name, nut, one, path, plus, press, r, reversed, rows, s, shown, size, states, t, text, title, tops, two, visible, x, y, _445_17_

import kxk from "../../kxk.js"
let noon = kxk.noon
let nfs = kxk.nfs
let post = kxk.post
let sds = kxk.sds

import view from "../view/base/view.js"
import toggle from "../view/base/toggle.js"
import slider from "../view/base/slider.js"

import config from "../util/config.js"
import fileutil from "../util/fileutil.js"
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

function adder (path = 'files.filetypes')
{
    return form.shownRows().find(function (r)
    {
        return r.type === 'add' && r.path.join('.') === path
    })
}

function openDefaults (changes)
{
    var data, path, value

    data = config.setDefaults({})
    for (path in changes)
    {
        value = changes[path]
        sds.set(data,path,value)
    }
    return open(data)
}

function changed ()
{
    ked.draw()
    return form.shownRows().filter(function (r)
    {
        return r.isChanged()
    }).map(function (r)
    {
        return r.path.join('.')
    })
}

function focused ()
{
    var _64_28_

    return ((_64_28_=form.focusRow()) != null ? _64_28_.path.join('.') : undefined)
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
    await section("rows", async function ()
    {
        await section("known keys are listed even when they are not in the file", async function ()
        {
            open({zen:{enable:true},my:{own:3}})
            compare(row('zen.enable').field.current(),true)
            compare(row('spell.dict').field.current(),'en_US')
            compare(row('spell.types').field.current(),'md txt todo')
            compare(form.shownRows().filter(function (r)
            {
                return r.type === 'words' && _k_.empty(r.info)
            }).length,0)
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
        await section("numbers are as wide as switches", async function ()
        {
            open({nutshell:{height:20,maxMessageRows:2000}})
            resize(160,40)
            r = row('nutshell.maxMessageRows')
            x = r.cells.x + form.columns.value.x
            caps = function ()
            {
                return (function() { var r = []; for (var i = 0; i < 30; i++){ r.push(i); } return r; }).apply(this).map(function (i)
                {
                    return ked.screen.get_char(x + i,r.field.cells.y)
                }).join('').trimEnd()
            }
            text = caps()
            compare(text.includes('2000'),true)
            compare(text.indexOf('\ue0b4'),toggle.WIDTH - 1)
            ked.focus(r.field)
            ked.key('end')
            ked.draw()
            compare(caps().includes('2000'),true)
            ked.type('0')
            ked.draw()
            compare(caps().includes('20000'),true)
            done()
        })
        await section("indexed files, dotfiles and sources are source files", async function ()
        {
            config.data = {files:{indexed:['kode'],dotfiles:['zshrc'],sources:['md','kode'],images:['png']}}
            compare(fileutil.sources(),['kode','zshrc','md'])
            config.data = {files:{sources:null}}
            compare(fileutil.sources(),[])
            config.data = config.setDefaults({})
            var list = ['kode','zshrc','md']
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                ext = list[_a_]
                compare(fileutil.sources().includes(ext),true)
            }
            compare(fileutil.sources().includes('png'),false)
            compare(config.get('files.images').includes('png'),true)
            compare(_k_.isArr(config.get('files.counterparts').kode),true)
            config.data = baseData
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
            compare(ked.row(fold.cells.y).includes('▸ 3'),true)
            ked.focus(fold.field)
            ked.key('return')
            ked.draw()
            compare(ked.row(fold.cells.y).includes('3'),false)
            ked.key('left')
            ked.draw()
            compare(ked.row(fold.cells.y).includes('▸ 3'),true)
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
        await section("no empty lines are between the entries of a map", async function ()
        {
            open({scale:{md:{a:1,b:2},kode:{c:3}}})
            resize(160,40)
            row('scale.kode')
            rows = form.shownRows()
            i = rows.findIndex(function (r)
            {
                return r.path.join('.') === 'scale.md'
            })
            tops = rows.slice(i,i + 5).map(function (r)
            {
                return r.cells.y - rows[i].cells.y
            })
            compare(tops,[0,2,3,4,6])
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
        await section("the entries of the counterparts are lists", async function ()
        {
            open({files:{counterparts:{mm:['h']}}})
            unfold('files.counterparts')
            ked.focus(adder('files.counterparts').field)
            ked.type('kode')
            ked.key('return')
            compare(config.get('files.counterparts'),{mm:['h'],kode:[]})
            ked.type('js mjs')
            compare(config.get('files.counterparts'),{mm:['h'],kode:['js','mjs']})
            compare(await saved(),{files:{counterparts:{mm:['h'],kode:['js','mjs']}}})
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
            var list1 = ['ab','','|x']
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                name = list1[_b_]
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
            compare((((_445_17_=a.namer) != null ? _445_17_ : null)),null)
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
    await section("list", async function ()
    {
        await section("each item is a row without a label", async function ()
        {
            open({files:{images:['png','gif']}})
            resize(160,40)
            unfold('files.images')
            compare(labels().filter(function (l)
            {
                return l.startsWith('files.images')
            }),['files.images','files.images.0','files.images.1','files.images'])
            r = row('files.images.1')
            compare(ked.row(r.cells.y).trim(),'gif')
            left = r.cells.x + form.columns.value.x
            compare(ked.row(r.cells.y).indexOf('gif'),left + 1)
            compare(ked.screen.get_bg(left,r.cells.y),color.values(theme.config.field.bg))
            ked.focus(r.field)
            ked.draw()
            compare(ked.screen.get_bg(left,r.cells.y),color.values(theme.config.field.focus))
            form.reveal = adder('files.images')
            ked.draw()
            plus = adder('files.images')
            ked.click(left,plus.cells.y)
            compare(plus.field.hasFocus(),true)
            ked.type('webp')
            ked.draw()
            compare(ked.row(plus.cells.y).slice(left).trimEnd(),'+webp')
            compare(ked.screen.get_bg(left,plus.cells.y),color.values(theme.config.field.focus))
            ked.key('esc')
            ked.focus(r.field)
            ked.key('end')
            ked.type('s')
            compare(r.field.hasFocus(),true)
            compare(await saved(),{files:{images:['png','gifs']}})
            done()
        })
        await section("typed items are added one after the other", async function ()
        {
            open({files:{images:['png']}})
            unfold('files.images')
            ked.focus(adder('files.images').field)
            var list2 = ['gif','webp']
            for (var _c_ = 0; _c_ < list2.length; _c_++)
            {
                name = list2[_c_]
                ked.type(name)
                ked.key('return')
                compare(adder('files.images').field.hasFocus(),true)
                compare(adder('files.images').field.current(),'')
            }
            compare(config.get('files.images'),['png','gif','webp'])
            ked.type('gif')
            ked.key('return')
            compare(focused(),'files.images.1')
            compare(await saved(),{files:{images:['png','gif','webp']}})
            done()
        })
        await section("the cross at the end of the label column removes an item", async function ()
        {
            open({files:{images:['png','gif','webp']}})
            resize(160,40)
            unfold('files.images')
            r = row('files.images.1')
            x = r.cells.x + form.columns.label.x + form.columns.label.w - 1
            compare(ked.row(r.cells.y).includes('✕'),false)
            ked.move(...middle(r))
            compare(ked.screen.get_char(x,r.cells.y),'✕')
            ked.click(x - 3,r.cells.y)
            compare(config.get('files.images'),['png','gif','webp'])
            ked.click(x,r.cells.y)
            compare(config.get('files.images'),['png','webp'])
            done()
        })
        await section("shift+backspace removes an item", async function ()
        {
            open({files:{images:['png','gif'],sources:['js']}})
            unfold('files.images')
            ked.focus(row('files.images.0').field)
            ked.key('shift+backspace')
            compare(config.get('files.images'),['gif'])
            compare(focused(),'files.images.0')
            compare(form.focusRow().field.current(),'gif')
            ked.key('shift+backspace')
            compare(adder('files.images').field.hasFocus(),true)
            compare(await saved(),{files:{sources:['js']}})
            done()
        })
        await section("the filter finds items by their text and lists by their name", async function ()
        {
            open({files:{images:['png','gif','webp']}})
            ked.focus(form)
            ked.type('web')
            compare(labels(),['files.images','files.images.2'])
            ked.key('esc')
            ked.type('images')
            compare(labels(),['files.images'])
            done()
        })
    })
    await section("changed", async function ()
    {
        await section("settings that differ from their default have a reset icon", async function ()
        {
            openDefaults({'zen.enable':true,'nutshell.height':11,'my.own':3})
            resize(160,40)
            compare(changed(),['nutshell.height','zen.enable'])
            ked.key('left',row('zen.enable').field)
            compare(changed(),['nutshell.height'])
            compare(config.get('zen.enable'),false)
            r = row('nutshell.height')
            x = r.cells.x + form.columns.reset.x
            compare((r.field.cells.x + r.field.cells.cols < x && x < r.cells.x + form.columns.info.x),true)
            ked.move(x,r.cells.y)
            compare(ked.screen.get_fg(x,r.cells.y),color.values(theme.config.reset.hover))
            ked.click(x,r.cells.y)
            compare(config.get('nutshell.height'),r.spec.preset)
            compare(focused(),'nutshell.height')
            compare(changed(),[])
            ked.click(x,r.cells.y)
            compare(config.get('nutshell.height'),r.spec.preset)
            done()
        })
        await section("the icon of a map or list brings back all its entries", async function ()
        {
            openDefaults({'scale.md':{mine:3},'files.images':['png']})
            resize(160,40)
            compare(changed(),['scale.md','files.images'])
            var list3 = ['scale.md','files.images']
            for (var _d_ = 0; _d_ < list3.length; _d_++)
            {
                path = list3[_d_]
                r = row(path)
                ked.click(r.cells.x + form.columns.reset.x,r.cells.y)
                compare(focused(),path)
                compare((_k_.eql(config.get(path), sds.get(config.setDefaults({}),path))),true)
            }
            compare(changed(),[])
            done()
        })
        await section("the order of the entries in a map is no change", async function ()
        {
            md = config.setDefaults({}).scale.md
            reversed = {}
            var list4 = _k_.list(Object.keys(md).reverse())
            for (var _e_ = 0; _e_ < list4.length; _e_++)
            {
                key = list4[_e_]
                reversed[key] = md[key]
            }
            openDefaults({'scale.md':reversed})
            compare(changed(),[])
            done()
        })
        await section("a button shows only the changed settings", async function ()
        {
            openDefaults({'zen.enable':true,'nutshell.height':11})
            resize(160,40)
            button = form.head.changed
            press = function ()
            {
                ked.draw()
                return ked.click(button.cells.x + 3,button.cells.y)
            }
            all = labels()
            press()
            compare(labels(),['nutshell.height','zen.enable'])
            compare(button.items[0].state,true)
            ked.key('left',row('zen.enable').field)
            compare(labels(),['nutshell.height','zen.enable'])
            ked.focus(form)
            ked.type('zen')
            compare(labels(),['zen.enable'])
            ked.key('esc')
            press()
            compare(labels(),all)
            press()
            compare(labels(),['nutshell.height'])
            await config.flush()
            form.close()
            form.show()
            compare(labels(),all)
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
            var list5 = ['label','info']
            for (var _f_ = 0; _f_ < list5.length; _f_++)
            {
                key = list5[_f_]
                ked.move(r.cells.x + form.columns[key].x,r.cells.y)
                compare(clr('label'),color.values(theme.config.label.hover))
                compare(clr('info'),color.values(theme.config.info.hover))
                compare(ked.focusName,'config')
                ked.move(r.cells.x + form.columns.label.x,r.cells.y + 1)
                compare(clr('label'),color.values(theme.config.label.fg))
                compare(clr('info'),color.values(theme.config.info.fg))
            }
            done()
        })
        await section("a click beside a value focuses it and flips a toggle", async function ()
        {
            open({zen:{enable:false},nutshell:{height:20}})
            resize(160,40)
            var list6 = ['label','info']
            for (var _10_ = 0; _10_ < list6.length; _10_++)
            {
                key = list6[_10_]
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
            var list7 = ['label','info']
            for (var _11_ = 0; _11_ < list7.length; _11_++)
            {
                key = list7[_11_]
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
            compare(form.head.changed.hasFocus(),true)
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
            var list8 = ['files.sources','files.filetypes']
            for (var _12_ = 0; _12_ < list8.length; _12_++)
            {
                key = list8[_12_]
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
                var fields, right

                resize(cols,30)
                fields = [form.head.folds,form.head.defaults,form.head.changed].map(function (f)
                {
                    return f.cells
                }).filter(function (c)
                {
                    return c.cols
                })
                right = form.cells.x + form.cells.cols
                return fields.every(function (c, i)
                {
                    var _851_64_

                    return c.x + c.cols <= (((_851_64_=(fields[i + 1] != null ? fields[i + 1].x : undefined)) != null ? _851_64_ : right))
                })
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
            var list9 = [true,false]
            for (var _13_ = 0; _13_ < list9.length; _13_++)
            {
                visible = list9[_13_]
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2NvbmZpZy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFVLFVBQUE7SUFBUztJQUFLO0lBQUk7SUFBSzs7T0FDZCxXQUFQO09BQVksYUFBWjtPQUFtQixhQUFuQjs7T0FDTyxhQUFaO09BQW1CLGVBQW5CO09BQTRCLGNBQTVCOztPQUNZLFlBQVo7T0FBa0IsWUFBbEI7O0FBRVAsT0FBVyxJQUFJO0FBQ2YsV0FBVyxPQUFPO0FBQ2xCLFdBQVcsT0FBTztBQUNsQixPQUFXLElBQUksRUFBRTs7U0FFakIsTUFBTzs7SUFDSCxPQUFPLE9BQU8sSUFBSSxTQUFTO0lBQzNCLE9BQU8sT0FBTztJQUNkLEtBQUs7V0FDTCxJQUFJOzs7U0FFUjs7SUFDSSxhQUFhLE9BQU87SUFDcEIsT0FBTyxZQUFZO0lBQ25CLEtBQUs7SUFDTCxLQUFLO0lBQ0wsS0FBSyxNQUFTO0lBQ2QsS0FBSyxhQUFhO0lBQ2xCLE9BQU8sT0FBTztJQUNkLE9BQU8sT0FBTztJQUNkLElBQUksRUFBRSxPQUFRO0lBQ2QsSUFBSSxPQUFPO1dBQ1gsSUFBSTs7O2VBRVI7O1VBQ00sT0FBTztpQkFDUCxLQUFLLEtBQUssT0FBTzs7O1NBRXZCLFFBQVMsTUFBSzs7SUFDVixJQUFJLEVBQUUsUUFBUSxLQUFLO1dBQ25CLElBQUk7OztTQUVSLEtBQU07O0lBQ0YsSUFBSTtJQUNKLEtBQUssU0FBUyxLQUFLLFlBQVksZUFBTTs7ZUFBTSxFQUFFLEtBQUssS0FBSyxTQUFROztJQUMvRCxJQUFJO1dBQ0osS0FBSyxZQUFZLGVBQU07O2VBQU0sRUFBRSxLQUFLLEtBQUssU0FBUTs7OztTQUVyRDs7SUFDSSxJQUFJO1dBQ0osS0FBSyxZQUFZLGNBQUs7O2VBQU0sRUFBRSxLQUFLLEtBQUs7Ozs7U0FFNUMsUUFBUzs7SUFDTCxJQUFJLE1BQU0sTUFBTSxPQUFPO1dBQ3ZCLElBQUk7OztTQUVSLE9BQVEsT0FBSzs7V0FBcUIsS0FBSyxZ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
