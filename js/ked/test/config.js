var toExport = {}
var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isArr: function (o) {return Array.isArray(o)}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var a, all, apart, b, baseData, baseFile, before, button, c, caps, closed, clr, cols, count, cross, editors, entries, ext, field, fits, fold, folds, form, full, gutter, i, key, knob, left, line, loads, looks, md, name, nut, one, path, plus, press, r, reversed, rows, s, shown, size, states, t, text, texts, tops, two, visible, x, y, _441_17_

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

import editor from "../edit/editor.js"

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
    var _65_28_

    return ((_65_28_=form.focusRow()) != null ? _65_28_.path.join('.') : undefined)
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
        await section("a field gets an editor when it is hovered or focused", async function ()
        {
            open({nutshell:{height:20,maxMessageRows:2000},my:{own:'text'}})
            editors = function ()
            {
                return Object.keys(editor.instances).filter(function (n)
                {
                    return n.startsWith('config.') && n !== 'config.filter'
                })
            }
            ked.draw()
            compare(editors(),[])
            ked.move(...middle(row('nutshell.height')))
            compare(editors(),['config.nutshell.height'])
            ked.focus(row('my.own').field)
            compare(editors(),['config.nutshell.height','config.my.own'])
            ked.type('my ')
            compare(await saved(),{nutshell:{height:20,maxMessageRows:2000},my:{own:'my text'}})
            done()
        })
        await section("a field looks the same before and after it is edited", async function ()
        {
            texts = ['plain text','~/a/b.kode','x = 42 + "y"','日本 wide','c #ff8800 d','long '.repeat(20)]
            open({my:{num:42,list:['js','kode'],texts:Object.assign({},texts)}})
            resize(160,40)
            looks = function (r)
            {
                var y

                y = r.field.cells.y
                return (function() { var r = []; for (var i = 0; i < 160; i++){ r.push(i); } return r; }).apply(this).map(function (x)
                {
                    return [ked.screen.get_char(x,y),ked.screen.get_fg(x,y),ked.screen.get_bg(x,y)]
                })
            }
            var list = _k_.list(['my.num','my.list'].concat(texts.map(function (t, i)
            {
                return `my.texts.${i}`
            })))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                path = list[_a_]
                r = row(path)
                before = looks(r)
                ked.focus(r.field)
                ked.key('right')
                ked.focus(form)
                ked.draw()
                compare((_k_.eql(looks(r), before)),true)
            }
            done()
        })
        await section("indexed files, dotfiles and sources are source files", async function ()
        {
            config.data = {files:{indexed:['kode'],dotfiles:['zshrc'],sources:['md','kode'],images:['png']}}
            compare(fileutil.sources(),['kode','zshrc','md'])
            config.data = {files:{sources:null}}
            compare(fileutil.sources(),[])
            config.data = config.setDefaults({})
            var list1 = ['kode','zshrc','md']
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                ext = list1[_b_]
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
            var list2 = ['ab','','|x']
            for (var _c_ = 0; _c_ < list2.length; _c_++)
            {
                name = list2[_c_]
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
            compare((((_441_17_=a.namer) != null ? _441_17_ : null)),null)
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
            var list3 = ['gif','webp']
            for (var _d_ = 0; _d_ < list3.length; _d_++)
            {
                name = list3[_d_]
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
            var list4 = ['scale.md','files.images']
            for (var _e_ = 0; _e_ < list4.length; _e_++)
            {
                path = list4[_e_]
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
            var list5 = _k_.list(Object.keys(md).reverse())
            for (var _f_ = 0; _f_ < list5.length; _f_++)
            {
                key = list5[_f_]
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
            var list6 = ['label','info']
            for (var _10_ = 0; _10_ < list6.length; _10_++)
            {
                key = list6[_10_]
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
            var list7 = ['label','info']
            for (var _11_ = 0; _11_ < list7.length; _11_++)
            {
                key = list7[_11_]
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
            var list8 = ['label','info']
            for (var _12_ = 0; _12_ < list8.length; _12_++)
            {
                key = list8[_12_]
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
            var list9 = ['files.sources','files.filetypes']
            for (var _13_ = 0; _13_ < list9.length; _13_++)
            {
                key = list9[_13_]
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
                    var _810_64_

                    return c.x + c.cols <= (((_810_64_=(fields[i + 1] != null ? fields[i + 1].x : undefined)) != null ? _810_64_ : right))
                })
            })
            compare(apart,true)
            ked.t.size = size
            ked.focus(form)
            ked.type('zen')
            ked.draw()
            compare(form.head.cells.rows,0)
            done()
        }, true)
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
        await section("it starts at the left edge without a gutter too", async function ()
        {
            open({})
            gutter = ked.editor.gutter
            shown = gutter.visible()
            var list10 = [true,false]
            for (var _14_ = 0; _14_ < list10.length; _14_++)
            {
                visible = list10[_14_]
                gutter.isVisible = visible
                ked.draw()
                compare(form.cells.x,0)
            }
            gutter.isVisible = shown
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
        }, true)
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
        }, true)
    })
}
toExport["config"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2NvbmZpZy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFVLFVBQUE7SUFBUztJQUFLO0lBQUk7SUFBSzs7T0FDZCxXQUFQO09BQVksYUFBWjtPQUFtQixhQUFuQjs7T0FDTyxhQUFaO09BQW1CLGVBQW5CO09BQTRCLGNBQTVCOztPQUNZLFlBQVo7T0FBa0IsWUFBbEI7O09BQ1ksYUFBWjs7QUFFUCxPQUFVLElBQUk7QUFDZCxXQUFXLE9BQU87QUFDbEIsV0FBVyxPQUFPO0FBQ2xCLE9BQVcsSUFBSSxFQUFFOztTQUVqQixNQUFPOztJQUNILE9BQU8sT0FBTyxJQUFJLFNBQVM7SUFDM0IsT0FBTyxPQUFPO0lBQ2QsS0FBSztXQUNMLElBQUk7OztTQUVSOztJQUNJLGFBQWEsT0FBTztJQUNwQixPQUFPLFlBQVk7SUFDbkIsS0FBSztJQUNMLEtBQUs7SUFDTCxLQUFLLE1BQVM7SUFDZCxLQUFLLGFBQWE7SUFDbEIsT0FBTyxPQUFPO0lBQ2QsT0FBTyxPQUFPO0lBQ2QsSUFBSSxFQUFFLE9BQVE7SUFDZCxJQUFJLE9BQU87V0FDWCxJQUFJOzs7ZUFFUjs7VUFDTSxPQUFPO2lCQUNQLEtBQUssS0FBSyxPQUFPOzs7U0FFdkIsUUFBUyxNQUFLOztJQUNWLElBQUksRUFBRSxRQUFRLEtBQUs7V0FDbkIsSUFBSTs7O1NBRVIsS0FBTTs7SUFDRixJQUFJO0lBQ0osS0FBSyxTQUFTLEtBQUssWUFBWSxlQUFNOztlQUFNLEVBQUUsS0FBSyxLQUFLLFNBQVE7O0lBQy9ELElBQUk7V0FDSixLQUFLLFlBQVksZUFBTTs7ZUFBTSxFQUFFLEtBQUssS0FBSyxTQUFROzs7O1NBRXJEOztJQUNJLElBQUk7V0FDSixLQUFLLFlBQVksY0FBSzs7ZUFBTSxFQUFFLEtBQUssS0FBSzs7OztTQUU1QyxRQUFTOztJQUNMLElBQUksTUFBTSxNQUFNLE9BQU87V0FDdkIsSUFBSTs7O1NBRVIsT0FBUSxPQUFLOztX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
