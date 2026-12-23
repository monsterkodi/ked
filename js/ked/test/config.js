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
    return [r.box.x + 1,r.box.y]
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
            compare(row('zen.enable').current(),true)
            compare(row('spell.dict').current(),'en_US')
            compare(row('spell.types').current(),'md txt todo')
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
            ked.key('right',row('theme.vibrant'))
            compare(config.get('theme.vibrant'),0.55)
            compare(loads,1)
            post.removeListener('config.loaded',count)
            ked.focus(row('shelf.maxRows'))
            ked.key('end')
            ked.type('1')
            compare(await saved(),{theme:{vibrant:0.55},shelf:{maxRows:31}})
            done()
        })
        await section("both encodings of space flip a switch", async function ()
        {
            open({zen:{enable:false}})
            ked.focus(row('zen.enable'))
            ked.onKey(' ',{combo:' ',key:' ',char:' '})
            compare(config.get('zen.enable'),true)
            ked.onKey('space',{combo:'space',key:'space',char:' '})
            compare(config.get('zen.enable'),false)
            done()
        })
        await section("lists and percentages keep their type", async function ()
        {
            open({project:{ignore:['a']},cursor:{topOffset:'33%'}})
            ked.focus(row('project.ignore'))
            ked.key('end')
            ked.type(' .b')
            compare(config.get('project.ignore'),['a','.b'])
            ked.key('right',row('cursor.topOffset'))
            row('cursor.topOffset').edit().changeValue(34)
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
                    return ked.screen.get_char(x + i,r.cells.y)
                }).join('').trimEnd()
            }
            text = caps()
            compare(text.includes('2000'),true)
            compare(text.indexOf('\ue0b4'),toggle.WIDTH - 1)
            ked.focus(r)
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
            ked.focus(row('my.own'))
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

                y = r.cells.y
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
                ked.focus(r)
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
            ked.key('right',row('files.filetypes'))
            ked.key('right',row('files.filetypes..todo'))
            compare(config.data.files.filetypes['.todo'] === 'md',false)
            compare(Object.keys(config.data.files.filetypes),['.todo'])
            done()
        })
        await section("backspace resets, in text with shift", async function ()
        {
            open({mapScroll:{enable:true,clickOffset:5}})
            ked.focus(row('mapScroll.enable'))
            ked.key('backspace')
            compare(config.get('mapScroll.enable'),false)
            ked.focus(row('mapScroll.clickOffset'))
            ked.key('shift+backspace')
            compare(config.get('mapScroll.clickOffset'),0)
            compare(row('mapScroll.clickOffset').current(),'0')
            done()
        })
        await section("an older file does not undo unsaved changes", async function ()
        {
            open({zen:{enable:false}})
            await noon.save(config.file,{zen:{enable:false}})
            ked.key('space',row('zen.enable'))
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
            compare(row('zen.enable').current(),true)
            compare(row('my.own').current(),'x')
            done()
        })
    })
    await section("folds", async function ()
    {
        await section("long maps and lists start closed", async function ()
        {
            open({files:{filetypes:{kk:'js',ked:'js'},sources:['js','kode','md']}})
            compare(labels().includes('files.filetypes.kk'),false)
            ked.key('return',row('files.filetypes'))
            compare(labels().includes('files.filetypes.kk'),true)
            ked.key('left',row('files.filetypes'))
            compare(labels().includes('files.filetypes.kk'),false)
            fold = row('files.sources')
            compare(ked.row(fold.cells.y).includes('▸ 3'),true)
            ked.focus(fold)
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
            ked.focus(adder())
            ked.type('where')
            ked.key('return')
            compare(focused(),'files.filetypes.where')
            compare(Object.keys(config.get('files.filetypes')),['kk','where'])
            form.focusRow().field.pick('zig')
            compare(await saved(),{files:{filetypes:{kk:'js',where:'zig'},sources:['js']}})
            compare(adder().current(),'')
            done()
        })
        await section("the entries of the counterparts are lists", async function ()
        {
            open({files:{counterparts:{mm:['h']}}})
            unfold('files.counterparts')
            ked.focus(adder('files.counterparts'))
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
            ked.focus(adder())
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
            ked.focus(row('files.filetypes.a'))
            ked.key('f2')
            ked.type('bc')
            ked.key('esc')
            compare(form.visible(),true)
            compare(row('files.filetypes.a').hasFocus(),true)
            compare(ked.row(form.focusRow().cells.y).includes('abc'),false)
            compare(config.get('files.filetypes'),{a:'js'})
            done()
        })
        await section("a name that is taken, empty or unusable stays in the field", async function ()
        {
            open({files:{filetypes:{a:'js',ab:'md'}}})
            resize(160,40)
            unfold('files.filetypes')
            ked.focus(row('files.filetypes.a'))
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
            ked.focus(a)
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
            ked.focus(adder())
            ked.type('x')
            ked.key('esc')
            compare(form.visible(),true)
            compare(adder().current(),'')
            ked.key('esc')
            compare(form.visible(),false)
            done()
        })
        await section("backspace removes an entry", async function ()
        {
            open({files:{filetypes:{'.a':'js',b:'md',c:'zig'},sources:['js']}})
            unfold('files.filetypes')
            ked.focus(row('files.filetypes..a'))
            ked.key('backspace')
            compare(config.get('files.filetypes'),{b:'md',c:'zig'})
            compare(focused(),'files.filetypes.b')
            ked.key('backspace')
            ked.key('backspace')
            compare(adder().hasFocus(),true)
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
            ked.focus(r)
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
            ked.focus(r)
            ked.draw()
            compare(ked.screen.get_bg(left,r.cells.y),color.values(theme.config.field.focus))
            form.reveal = adder('files.images')
            ked.draw()
            plus = adder('files.images')
            ked.click(left,plus.cells.y)
            compare(plus.hasFocus(),true)
            ked.type('webp')
            ked.draw()
            compare(ked.row(plus.cells.y).slice(left).trimEnd(),'+webp')
            compare(ked.screen.get_bg(left,plus.cells.y),color.values(theme.config.field.focus))
            ked.key('esc')
            ked.focus(r)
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
            ked.focus(adder('files.images'))
            var list3 = ['gif','webp']
            for (var _d_ = 0; _d_ < list3.length; _d_++)
            {
                name = list3[_d_]
                ked.type(name)
                ked.key('return')
                compare(adder('files.images').hasFocus(),true)
                compare(adder('files.images').current(),'')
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
            ked.focus(row('files.images.0'))
            ked.key('shift+backspace')
            compare(config.get('files.images'),['gif'])
            compare(focused(),'files.images.0')
            compare(form.focusRow().field.current(),'gif')
            ked.key('shift+backspace')
            compare(adder('files.images').hasFocus(),true)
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
            ked.key('left',row('zen.enable'))
            compare(changed(),['nutshell.height'])
            compare(config.get('zen.enable'),false)
            r = row('nutshell.height')
            x = r.cells.x + form.columns.reset.x
            compare((r.box.x + r.box.w < x && x < r.cells.x + form.columns.info.x),true)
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
            ked.key('left',row('zen.enable'))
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
            ked.key('space',row('zen.enable'))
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
            field = row('dirtree.followTargetScroll')
            ked.focus(field)
            ked.key('return')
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
            ked.key('return',row('dirtree.followTargetScroll'))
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
            ked.focus(row('nutshell.height'))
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
                    return !r.isInView() || r.box.x + r.box.w < right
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
