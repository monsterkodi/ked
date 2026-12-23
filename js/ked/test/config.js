var toExport = {}
var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isArr: function (o) {return Array.isArray(o)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var a, after, all, apart, b, base, before, both, c, caps, closed, clr, count, cross, data, defaults, entries, ext, field, file, fold, form, full, gutter, head, i, inside, key, knob, left, line, loads, looks, name, nut, on, one, path, plus, r, rows, s, short, states, t, texts, top, two, undo, visible, x, y, _372_17_

import kxk from "../../kxk.js"
let noon = kxk.noon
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
head = form.head
base = {data:config.data,file:config.file,size:ked.t.size}
texts = ['plain text','~/a/b.kode','x = 42 + "y"','日本 wide','c #ff8800 d','long '.repeat(20)]

function load (data)
{
    config.data = data
    post.emit('config.loaded',data)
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

function fits (widths, rows, check)
{
    var ok

    ok = widths.every(function (cols)
    {
        ked.t.size = [cols,rows]
        ked.screen.init()
        ked.arrange()
        form.arrange()
        return check(cols)
    })
    resize(160,40)
    return ok
}

function shown ()
{
    form.arrange()
    return form.shownRows()
}

function reveal (r)
{
    form.reveal = r
    form.arrange()
    return r
}

function row (path)
{
    return reveal(shown().find(function (r)
    {
        return r.path.join('.') === path
    }))
}

function adder (path)
{
    return reveal(shown().find(function (r)
    {
        return r.type === 'add' && r.path.join('.') === path
    }))
}

function labels ()
{
    return shown().map(function (r)
    {
        return r.path.join('.')
    })
}

function changed ()
{
    return shown().filter(function (r)
    {
        return r.isChanged()
    }).map(function (r)
    {
        return r.path.join('.')
    })
}

function focused ()
{
    var _47_28_

    return ((_47_28_=form.focusRow()) != null ? _47_28_.path.join('.') : undefined)
}

function get (path)
{
    return config.get(path)
}

function keys (path)
{
    return Object.keys(config.get(path))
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

function leave ()
{
    return ked.move(form.cells.x + 1,form.cells.y + 1)
}

function fg (x, y)
{
    return ked.screen.get_fg(x,y)
}

function bg (x, y)
{
    return ked.screen.get_bg(x,y)
}

function click (r, key, dx = 0)
{
    return ked.click(r.cells.x + form.columns[key].x + dx,r.cells.y)
}

function press (button, dx = 3)
{
    form.top = 0
    ked.draw()
    return ked.click(button.cells.x + dx,button.cells.y)
}

function search (text)
{
    ked.focus(form)
    return ked.type(text)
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
        knob = function ()
        {
            return [0,1,2,3,4,5].map(function (x)
            {
                return _k_.eql(color.values(theme.toggle[(t.current() ? 'on' : 'off')].knob), t.cells.get_fg(x,0))
            })
        }
        t.draw()
        compare(knob(),[false,false,false,true,false,true])
        compare(t.cells.get_bg(4,0),color.values(theme.toggle.on.knob))
        t.set(false)
        t.draw()
        compare(knob(),[true,false,true,false,false,false])
        compare(t.cells.get_bg(1,0),color.values(theme.toggle.off.knob))
    })
    await section("slider", async function ()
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
    await section("sources", async function ()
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
        compare(get('files.images').includes('png'),true)
        compare(_k_.isArr(get('files.counterparts').kode),true)
    })
    await section("rows", async function ()
    {
        config.file = ked.testFile('config/config')
        config.data = {theme:{vibrant:0.5},nutshell:{height:20,maxMessageRows:2000},shelf:{maxRows:3},cursor:{topOffset:'33%'},mapScroll:{enable:true,clickOffset:5},project:{ignore:['a']},my:{num:42,list:['js','kode'],texts:Object.assign({},texts)}}
        form.show()
        resize(160,40)
        await section("known keys are listed when the file lacks them", async function ()
        {
            compare(row('mapScroll.enable').current(),true)
            compare(row('spell.dict').current(),'en_US')
            compare(row('spell.types').current(),'md txt todo')
            compare(shown().filter(function (r)
            {
                return r.type === 'words' && _k_.empty(r.info) && r.spec
            }).length,0)
            compare(labels().includes('my.num'),true)
        })
        await section("a change applies at once and is saved", async function ()
        {
            loads = 0
            count = function ()
            {
                return loads += 1
            }
            post.on('config.loaded',count)
            ked.key('right',row('theme.vibrant'))
            compare(get('theme.vibrant'),0.55)
            compare(loads,1)
            post.removeListener('config.loaded',count)
            ked.focus(row('shelf.maxRows'))
            ked.key('end')
            ked.type('1')
            file = await saved()
            compare([file.theme,file.shelf,file.my.num],[{vibrant:0.55},{maxRows:31},42])
        })
        await section("both encodings of space flip a switch", async function ()
        {
            ked.focus(row('zen.enable'))
            ked.onKey(' ',{combo:' ',key:' ',char:' '})
            compare(get('zen.enable'),true)
            ked.onKey('space',{combo:'space',key:'space',char:' '})
            compare(get('zen.enable'),false)
        })
        await section("lists and percentages keep their type", async function ()
        {
            ked.focus(row('project.ignore'))
            ked.key('end')
            ked.type(' .b')
            compare(get('project.ignore'),['a','.b'])
            row('cursor.topOffset').edit().changeValue(34)
            compare(get('cursor.topOffset'),'34%')
        })
        await section("numbers are as wide as switches", async function ()
        {
            r = row('nutshell.maxMessageRows')
            x = r.cells.x + form.columns.value.x
            caps = function ()
            {
                return ked.row(r.cells.y).slice(x,x + 30).trimEnd()
            }
            compare(caps().includes('2000'),true)
            compare(caps().indexOf('\ue0b4'),toggle.WIDTH - 1)
            ked.focus(r)
            ked.key('end')
            ked.type('0')
            compare(caps().includes('20000'),true)
        })
        await section("editing leaves the look of a field unchanged", async function ()
        {
            rows = ['my.num','my.list'].concat(texts.map(function (t, i)
            {
                return `my.texts.${i}`
            })).map(function (path)
            {
                return row(path)
            })
            looks = function ()
            {
                ked.focus(form)
                ked.draw()
                return rows.map(function (r)
                {
                    return (function() { var r = []; for (var i = 0; i < 160; i++){ r.push(i); } return r; }).apply(this).map(function (x)
                    {
                        return [ked.screen.get_char(x,r.cells.y),fg(x,r.cells.y),bg(x,r.cells.y)]
                    })
                })
            }
            before = looks()
            var list1 = _k_.list(rows)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                r = list1[_b_]
                ked.focus(r)
                ked.key('right')
            }
            after = looks()
            var list2 = _k_.list(rows)
            for (i = 0; i < list2.length; i++)
            {
                r = list2[i]
                compare((_k_.eql(after[i], before[i])),true)
            }
        })
        await section("backspace resets, in text with shift", async function ()
        {
            ked.focus(row('mapScroll.enable'))
            ked.key('backspace')
            compare(get('mapScroll.enable'),false)
            ked.focus(row('mapScroll.clickOffset'))
            ked.key('shift+backspace')
            compare(get('mapScroll.clickOffset'),0)
            compare(row('mapScroll.clickOffset').current(),'0')
        })
        await section("an older file does not undo unsaved changes", async function ()
        {
            await config.flush()
            await noon.save(config.file,{zen:{enable:false}})
            ked.key('space',row('zen.enable'))
            await config.reload()
            compare(get('zen.enable'),true)
            file = await saved()
            compare(file.zen,{enable:true})
        })
        await section("a change of the file shows up", async function ()
        {
            load({zen:{enable:false},my:{own:'x'}})
            compare(row('zen.enable').current(),false)
            compare(row('my.own').current(),'x')
        })
    })
    await section("folds", async function ()
    {
        load({files:{filetypes:{'.kk':'js',ked:'js'},sources:['js','kode','md']},scale:{md:{a:1,b:2},kode:{c:3}},one:{a:1},two:{b:2}})
        await section("long maps and lists start closed", async function ()
        {
            compare(labels().includes('files.filetypes..kk'),false)
            ked.key('return',row('files.filetypes'))
            compare(labels().includes('files.filetypes..kk'),true)
            ked.key('left',row('files.filetypes'))
            compare(labels().includes('files.filetypes..kk'),false)
            fold = row('files.sources')
            compare(ked.row(fold.cells.y).includes('▸ 3'),true)
            ked.focus(fold)
            ked.key('return')
            compare(ked.row(fold.cells.y).includes('3'),false)
            ked.key('left')
            compare(ked.row(fold.cells.y).includes('▸ 3'),true)
        })
        await section("a key with a dot is one key", async function ()
        {
            ked.key('right',row('files.filetypes'))
            ked.key('right',row('files.filetypes..kk'))
            compare(get('files.filetypes')['.kk'] === 'js',false)
            compare(keys('files.filetypes'),['.kk','ked'])
        })
        await section("an empty line is below the name of a single row", async function ()
        {
            ;[one,two] = form.sections.slice(-2)
            row('two.b')
            compare(two.cells.y - one.cells.y,4)
        })
        await section("no empty lines are between the entries of a map", async function ()
        {
            row('scale.md')
            rows = form.shownRows()
            i = rows.findIndex(function (r)
            {
                return r.path.join('.') === 'scale.md'
            })
            compare(rows.slice(i,i + 5).map(function (r)
            {
                return r.cells.y - rows[i].cells.y
            }),[0,2,3,4,6])
        })
        await section("a folded section is one line high", async function ()
        {
            row('theme.vibrant')
            ;[a,b,c] = form.sections
            a.toggleFold()
            b.toggleFold()
            form.arrange()
            compare(b.cells.y - a.cells.y,1)
            compare(c.cells.y - b.cells.y,1)
            ked.click(b.cells.x + 2,b.cells.y)
            compare(c.cells.y - b.cells.y > 1,true)
            a.toggleFold()
        })
    })
    await section("entries", async function ()
    {
        load({files:{filetypes:{a:'js',b:'md',c:'zig'},counterparts:{mm:['h']},images:['png','gif','webp'],sources:['js']}})
        await section("a typed name adds an entry", async function ()
        {
            ked.focus(adder('files.filetypes'))
            ked.type('where')
            ked.key('return')
            compare(focused(),'files.filetypes.where')
            form.focusRow().field.pick('zig')
            compare(get('files.filetypes'),{a:'js',b:'md',c:'zig',where:'zig'})
            compare(adder('files.filetypes').current(),'')
        })
        await section("a name that exists is focused and keeps its value", async function ()
        {
            ked.focus(adder('files.filetypes'))
            ked.type('b')
            ked.key('return')
            compare(focused(),'files.filetypes.b')
            compare(get('files.filetypes.b'),'md')
        })
        await section("esc clears the name before it closes the view", async function ()
        {
            ked.focus(adder('files.filetypes'))
            ked.type('x')
            ked.key('esc')
            compare(form.visible(),true)
            compare(adder('files.filetypes').current(),'')
            await config.flush()
            ked.key('esc')
            compare(form.visible(),false)
            form.show()
        })
        await section("a click on the name renames an entry in place", async function ()
        {
            r = row('files.filetypes.b')
            click(r,'label',2)
            ked.type('ee')
            compare(keys('files.filetypes'),['a','b','c','where'])
            compare(ked.row(r.cells.y).includes('bee'),true)
            ked.key('return')
            compare(ked.focusName,'config.files.filetypes.bee')
            compare(keys('files.filetypes'),['a','bee','c','where'])
            compare(get('files.filetypes.bee'),'md')
        })
        await section("esc keeps the old name", async function ()
        {
            a = row('files.filetypes.a')
            ked.focus(a)
            ked.key('f2')
            ked.type('bc')
            ked.key('esc')
            compare(form.visible(),true)
            compare(ked.focusName,'config.files.filetypes.a')
            compare(ked.row(a.cells.y).includes('abc'),false)
            compare(keys('files.filetypes'),['a','bee','c','where'])
        })
        await section("a taken, empty or unusable name stays", async function ()
        {
            ked.key('f2')
            var list3 = ['bee','','|x']
            for (var _d_ = 0; _d_ < list3.length; _d_++)
            {
                name = list3[_d_]
                form.focusRow().namer.set(name)
                ked.key('return')
                compare(ked.focusName,'config.files.filetypes.a.name')
                compare(keys('files.filetypes'),['a','bee','c','where'])
            }
            ked.key('esc')
        })
        await section("a changed name survives losing the focus", async function ()
        {
            a = row('files.filetypes.a')
            b = row('files.filetypes.bee')
            ked.key('f2')
            ked.type('x')
            ked.move(...middle(b))
            compare(focused(),'files.filetypes.bee')
            compare(a.namer.current(),'ax')
            ked.focus(a.namer)
            ked.key('esc')
            leave()
            ked.key('f2')
            ked.move(...middle(b))
            compare(focused(),'files.filetypes.bee')
            compare((((_372_17_=a.namer) != null ? _372_17_ : null)),null)
        })
        await section("a click on the cross removes an entry", async function ()
        {
            r = row('files.filetypes.a')
            y = r.cells.y
            x = r.cells.x + form.columns.label.x
            cross = function ()
            {
                return ked.screen.row(y).includes('✕')
            }
            ked.focus(r)
            ked.draw()
            compare(cross(),false)
            ked.move(x + 3,y)
            compare(cross(),true)
            compare(fg(x,y),color.values(theme.config.entry.remove))
            ked.move(x,y)
            compare(fg(x,y),color.values(theme.config.entry.hover))
            ked.move(x,y + 1)
            compare(cross(),false)
            ked.click(x + 3,y)
            compare(keys('files.filetypes'),['a','bee','c','where'])
            ked.key('esc')
            ked.click(x,y)
            compare(keys('files.filetypes'),['bee','c','where'])
        })
        await section("backspace removes an entry", async function ()
        {
            ked.focus(row('files.filetypes.bee'))
            ked.key('backspace')
            compare(keys('files.filetypes'),['c','where'])
            compare(focused(),'files.filetypes.c')
            ked.key('backspace')
            ked.key('backspace')
            compare(adder('files.filetypes').hasFocus(),true)
            compare(get('files'),{counterparts:{mm:['h']},images:['png','gif','webp'],sources:['js']})
        })
        await section("the entries of the counterparts are lists", async function ()
        {
            ked.key('right',row('files.counterparts'))
            ked.focus(adder('files.counterparts'))
            ked.type('kode')
            ked.key('return')
            compare(get('files.counterparts'),{mm:['h'],kode:[]})
            ked.type('js mjs')
            compare(get('files.counterparts'),{mm:['h'],kode:['js','mjs']})
        })
    })
    await section("list", async function ()
    {
        await section("the filter finds items by text and lists by name", async function ()
        {
            search('web')
            compare(labels(),['files.images','files.images.2'])
            ked.key('esc')
            search('images')
            compare(labels(),['files.images'])
            ked.key('esc')
        })
        await section("each item is a row without a label", async function ()
        {
            ked.key('right',row('files.images'))
            compare(labels().filter(function (l)
            {
                return l.startsWith('files.images')
            }),['files.images','files.images.0','files.images.1','files.images.2','files.images'])
            plus = adder('files.images')
            r = row('files.images.1')
            y = r.cells.y
            left = r.cells.x + form.columns.value.x
            leave()
            compare(ked.screen.row(y).trim(),'gif')
            compare(ked.screen.row(y).indexOf('gif'),left + 1)
            compare(bg(left,y),color.values(theme.config.field.bg))
            ked.focus(r)
            ked.key('end')
            ked.type('s')
            compare(ked.focusName,'config.files.images.1')
            compare(get('files.images'),['png','gifs','webp'])
            ked.draw()
            compare(bg(left,y),color.values(theme.config.field.focus))
            ked.click(left,plus.cells.y)
            compare(plus.hasFocus(),true)
            ked.type('jpg')
            compare(ked.row(plus.cells.y).slice(left).trimEnd(),'+jpg')
            compare(bg(left,plus.cells.y),color.values(theme.config.field.focus))
            ked.key('esc')
        })
        await section("the cross behind the label column removes an item", async function ()
        {
            r = row('files.images.1')
            y = r.cells.y
            x = r.cells.x + form.columns.label.x + form.columns.label.w - 1
            compare(ked.row(y).includes('✕'),false)
            ked.move(...middle(r))
            compare(ked.screen.get_char(x,y),'✕')
            ked.click(x - 3,y)
            compare(get('files.images'),['png','gifs','webp'])
            ked.click(x,y)
            compare(get('files.images'),['png','webp'])
        })
        await section("typed items are added one after the other", async function ()
        {
            ked.focus(adder('files.images'))
            var list4 = ['gif','jpg']
            for (var _e_ = 0; _e_ < list4.length; _e_++)
            {
                name = list4[_e_]
                ked.type(name)
                ked.key('return')
                compare(adder('files.images').hasFocus(),true)
                compare(adder('files.images').current(),'')
            }
            compare(get('files.images'),['png','webp','gif','jpg'])
            ked.type('gif')
            ked.key('return')
            compare(focused(),'files.images.2')
            compare(get('files.images').length,4)
        })
        await section("shift+backspace removes an item", async function ()
        {
            ked.focus(row('files.images.2'))
            ked.key('shift+backspace')
            compare(get('files.images'),['png','webp','jpg'])
            compare(focused(),'files.images.2')
            compare(form.focusRow().current(),'jpg')
            ked.focus(row('files.images.0'))
            for (i = 0; i <= 2; i++)
            {
                ked.key('shift+backspace')
            }
            compare(adder('files.images').hasFocus(),true)
            compare(get('files.images'),undefined)
        })
    })
    await section("changed", async function ()
    {
        data = config.setDefaults({})
        defaults = _k_.clone(data)
        data.zen = {enable:true}
        data.nutshell = {height:11}
        data.my = {own:3}
        data.scale.md = {mine:3}
        data.files.images = ['png']
        data.scale.kode = Object.fromEntries(Object.entries(data.scale.kode).reverse())
        load(data)
        await section("only settings that differ from their default", async function ()
        {
            compare(changed(),['nutshell.height','scale.md','zen.enable','files.images'])
        })
        await section("the icon of a map or list resets all its entries", async function ()
        {
            var list5 = ['scale.md','files.images']
            for (var _f_ = 0; _f_ < list5.length; _f_++)
            {
                path = list5[_f_]
                click(row(path),'reset')
                compare(focused(),path)
                compare((_k_.eql(get(path), sds.get(defaults,path))),true)
            }
            compare(changed(),['nutshell.height','zen.enable'])
        })
        await section("a button shows only the changed settings", async function ()
        {
            all = labels()
            press(head.changed)
            compare(labels(),['nutshell.height','zen.enable'])
            compare(head.changed.items[0].state,true)
            ked.key('left',row('zen.enable'))
            compare(get('zen.enable'),false)
            compare(labels(),['nutshell.height','zen.enable'])
            search('zen')
            compare(labels(),['zen.enable'])
            ked.key('esc')
            press(head.changed)
            compare(labels(),all)
            press(head.changed)
            compare(labels(),['nutshell.height'])
            await config.flush()
            form.close()
            form.show()
            compare(labels(),all)
        })
        await section("the icon beside the value resets it", async function ()
        {
            r = row('nutshell.height')
            x = r.cells.x + form.columns.reset.x
            compare((r.box.x + r.box.w < x && x < r.cells.x + form.columns.info.x),true)
            ked.move(x,r.cells.y)
            compare(fg(x,r.cells.y),color.values(theme.config.reset.hover))
            for (i = 0; i <= 1; i++)
            {
                ked.click(x,r.cells.y)
                compare(get('nutshell.height'),r.spec.preset)
            }
            compare(focused(),'nutshell.height')
            compare(changed(),[])
        })
    })
    await section("focus", async function ()
    {
        load({zen:{enable:false},nutshell:{height:20},files:{filetypes:{salter:'js'}}})
        await section("the mouse focuses fields but not the form", async function ()
        {
            ked.focus(form)
            leave()
            compare(ked.focusName,'config')
            ked.move(...middle(row('nutshell.minHeight')))
            compare(focused(),'nutshell.minHeight')
            leave()
            compare(focused(),'nutshell.minHeight')
        })
        await section("the mouse highlights a row without focusing it", async function ()
        {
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
        })
        await section("a click beside a value flips toggles and folds", async function ()
        {
            var list7 = ['label','info']
            for (var _11_ = 0; _11_ < list7.length; _11_++)
            {
                key = list7[_11_]
                click(row('nutshell.height'),key)
                compare(focused(),'nutshell.height')
                compare(get('nutshell.height'),20)
                click(row('zen.enable'),key)
                compare(focused(),'zen.enable')
                compare(get('zen.enable'),(key === 'label'))
                click(row('files.filetypes'),key)
                compare(focused(),'files.filetypes')
                compare(labels().includes('files.filetypes.salter'),(key === 'info'))
            }
        })
        await section("the wheel changes the focused field under it", async function ()
        {
            ;[x,y] = middle(row('nutshell.height'))
            ked.wheel(x,y,'up')
            compare(get('nutshell.height'),21)
            top = form.top
            ked.wheel(form.cells.x + 3,y,'down',2)
            compare(get('nutshell.height'),21)
            compare(form.top > top,true)
        })
    })
    await section("filter", async function ()
    {
        await section("it hides when it is left empty", async function ()
        {
            ked.focus(form)
            ked.key('cmd+f')
            compare(form.filter.visible(),true)
            ked.key('down')
            form.arrange()
            compare(form.filter.visible(),false)
        })
        await section("letters in a number go to the filter", async function ()
        {
            ked.focus(row('nutshell.height'))
            ked.type('zen')
            compare(get('nutshell.height'),21)
            compare(labels(),['zen.enable'])
            compare(head.cells.rows,0)
            ked.key('esc')
            compare(labels().length > 1,true)
        })
        await section("it finds rows in closed folds", async function ()
        {
            ked.key('left',row('files.filetypes'))
            search('salter')
            compare(labels(),['files.filetypes.salter'])
            ked.key('esc')
        })
    })
    await section("head", async function ()
    {
        before = {zen:{enable:true},theme:{vibrant:0.1,mine:4},files:{filetypes:{kk:'js'},sources:['js']},scale:{md:{mine:3}},my:{own:3}}
        undo = function ()
        {
            return head.defaults.items[0].label
        }
        load(_k_.clone((before)))
        await section("it collapses and expands all sections", async function ()
        {
            closed = function ()
            {
                return form.sections.map(function (s)
                {
                    return s.isFolded()
                })
            }
            states = function ()
            {
                ked.draw()
                return head.folds.items.map(function (i)
                {
                    return i.state === true
                })
            }
            compare(states(),[false,true])
            press(head.folds,2)
            compare(closed().every(function (c)
            {
                return c
            }),true)
            compare(states(),[true,false])
            ked.click(form.sections[1].cells.x + 2,form.sections[1].cells.y)
            compare(states(),[false,false])
            press(head.folds,head.folds.cells.cols - 3)
            compare(closed().some(function (c)
            {
                return c
            }),false)
            compare(states(),[false,true])
            compare(labels().includes('files.filetypes.kk'),false)
        })
        await section("defaults drops known keys, undo brings them back", async function ()
        {
            entries = function ()
            {
                return labels().filter(function (l)
                {
                    return l.startsWith('scale.md.')
                })
            }
            compare(entries(),['scale.md.mine'])
            press(head.defaults)
            compare(get('zen.enable'),undefined)
            compare(get('theme'),{mine:4})
            compare(get('my'),{own:3})
            var list8 = ['files.sources','files.filetypes']
            for (var _12_ = 0; _12_ < list8.length; _12_++)
            {
                key = list8[_12_]
                compare(_k_.empty(get(key)),false)
                compare((_k_.eql(get(key), sds.get(before,key))),false)
            }
            compare(entries().length > 1,true)
            compare(entries().includes('scale.md.mine'),false)
            compare(undo(),'undo')
            await config.flush()
            await config.reload()
            compare(undo(),'undo')
            press(head.defaults)
            compare(await saved(),before)
            compare(undo(),'defaults')
        })
        await section("a map of your own replaces the default entries", async function ()
        {
            await config.reload()
            compare(get('scale.md'),{mine:3})
            compare(keys('scale.kode').length > 0,true)
        })
        await section("another change ends the undo", async function ()
        {
            press(head.defaults)
            compare(undo(),'undo')
            ked.key('space',row('zen.enable'))
            compare(undo(),'defaults')
            compare(get('zen.enable'),true)
        })
        await section("small windows keep its fields apart", async function ()
        {
            apart = fits((function() { var r = []; for (var i = 160; i >= 20; i--){ r.push(i); } return r; }).apply(this),30,function (cols)
            {
                var fields, right

                fields = [head.folds,head.defaults,head.changed].map(function (f)
                {
                    return f.cells
                }).filter(function (c)
                {
                    return c.cols
                })
                right = form.cells.x + form.cells.cols
                return fields.every(function (c, i)
                {
                    var _693_64_

                    return c.x + c.cols <= (((_693_64_=(fields[i + 1] != null ? fields[i + 1].x : undefined)) != null ? _693_64_ : right))
                })
            })
            compare(apart,true)
        }, true)
    })
    await section("columns", async function ()
    {
        await section("info shrinks first, then section, then label", async function ()
        {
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
        })
        await section("shortened section names end with an ellipsis", async function ()
        {
            resize(160,40)
            nut = form.sections[1]
            row('nutshell.height')
            name = function ()
            {
                return ked.row(nut.cells.y + 1).trim().split(/\s/)[0]
            }
            compare(name().includes('…'),false)
            short = 0
            fits((function() { var r = []; for (var i = 90; i >= 60; i--){ r.push(i); } return r; }).apply(this),40,function (cols)
            {
                if (!short && (0 < form.columns.section.w && form.columns.section.w < nut.titleWidth()))
                {
                    short = cols
                }
                return !short
            })
            resize(short,40)
            row('nutshell.height')
            compare(name().includes('…'),true)
        })
        await section("descriptions wrap at words into two lines", async function ()
        {
            resize(95,40)
            r = row('nutshell.maxMessageRows')
            line = function (y)
            {
                return ked.row(r.cells.y + y).slice(r.cells.x + form.columns.info.x).trim()
            }
            both = `${line(0)} ${line(1)}`.replace('…','').trim()
            compare(r.info.split(' ').includes(line(0).split(' ').pop()),true)
            compare(line(1).length > 0,true)
            compare(r.info.startsWith(both),true)
            resize(160,40)
            compare(line(0),r.info)
            compare(line(1),'')
        })
        await section("it starts at the left edge without a gutter too", async function ()
        {
            gutter = ked.editor.gutter
            visible = gutter.visible()
            var list9 = [true,false]
            for (var _13_ = 0; _13_ < list9.length; _13_++)
            {
                on = list9[_13_]
                gutter.isVisible = on
                ked.arrange()
                form.arrange()
                compare(form.cells.x,0)
            }
            gutter.isVisible = visible
        })
        await section("every other section has the odd background", async function ()
        {
            row('theme.vibrant')
            ked.draw()
            compare(form.sections.slice(0, 3).map(function (s)
            {
                return s.cells.get_bg(0,0)
            }),['odd','even','odd'].map(function (k)
            {
                return color.values(theme.config[k])
            }))
        })
        await section("it never gets wider than the screen", async function ()
        {
            compare(fits((function() { var r = []; for (var i = 160; i >= 8; i--){ r.push(i); } return r; }).apply(this),20,function (cols)
            {
                return form.cells.x >= 0 && form.cells.x + form.cells.cols <= cols
            }),true)
        }, true)
        await section("nothing reaches into the function column", async function ()
        {
            post.emit('dircol.toggle')
            ked.draw()
            post.emit('funcol.toggle')
            ked.draw()
            inside = fits((function() { var r = []; for (var i = 160; i >= 30; i--){ r.push(i); } return r; }).apply(this),60,function (cols)
            {
                var right

                right = form.cells.x + form.cells.cols
                return form.shownRows().every(function (r)
                {
                    return !r.isInView() || r.box.x + r.box.w < right
                })
            })
            compare(inside,true)
            post.emit('funcol.toggle')
            ked.draw()
            post.emit('dircol.toggle')
            ked.draw()
        }, true)
    })
    await section("popup", async function ()
    {
        await section("the list of a dropdown opens above it", async function ()
        {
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
            compare(get('dirtree.followTargetScroll'),'top')
            compare((view.currentPopup === form),true)
        })
        await section("closing it closes the list too", async function ()
        {
            ked.key('return')
            compare(ked.poplist.visible(),true)
            form.close()
            compare(ked.poplist.visible(),false)
            compare(ked.focusName,'editor')
        })
        await section("esc and a click outside close it", async function ()
        {
            ked.onKey('cmd+,',{combo:'cmd+,'})
            compare(form.visible(),true)
            ked.key('esc')
            compare(form.visible(),false)
            compare(ked.focusName,'editor')
            form.show()
            post.emit('dircol.toggle')
            ked.draw()
            compare(form.visible(),true)
            ked.onMouse({type:'press',button:'left',count:1,cell:[2,ked.screen.rows - 2]})
            compare(form.visible(),false)
            post.emit('dircol.toggle')
        })
    })
    await section("cleanup", async function ()
    {
        clearTimeout(config.saveTimer)
        config.saveTimer = null
        config.file = base.file
        load(base.data)
        form.folds = {}
        form.top = 0
        form.shapeBuilt = null
        ked.editor.grabFocus()
        resize(...base.size)
    })
}
toExport["config"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2NvbmZpZy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFVLFVBQUE7SUFBUztJQUFLO0lBQUs7O09BQ1YsV0FBUDtPQUFZLGFBQVo7T0FBbUIsYUFBbkI7O09BQ08sYUFBWjtPQUFtQixlQUFuQjtPQUE0QixjQUE1Qjs7T0FDWSxZQUFaO09BQWtCLFlBQWxCOztBQUVQLE9BQVEsSUFBSTtBQUNaLE9BQVEsS0FBSztBQUNiLFFBQVEsS0FBSyxPQUFPLEtBQUssS0FBSyxPQUFPLEtBQUssS0FBSyxJQUFJLEVBQUU7QUFDckQsU0FBUyxhQUFhLGFBQWEsZUFBZSxVQUFVLGNBQWMsUUFBUSxPQUFPOztTQUV6RixNQUFPOztJQUNILE9BQU8sT0FBTztJQUNkLEtBQUssS0FBSyxnQkFBZ0I7V0FDMUIsSUFBSTs7O2VBRVI7O1VBQ00sT0FBTztpQkFDUCxLQUFLLEtBQUssT0FBTzs7O1NBRXZCLFFBQVMsTUFBSzs7SUFDVixJQUFJLEVBQUUsUUFBUSxLQUFLO1dBQ25CLElBQUk7OztTQUVSLE1BQU8sUUFBTyxNQUFLOzs7O0lBQ2YsS0FBSyxPQUFPLGdCQUFPOztRQUNmLElBQUksRUFBRSxRQUFRLEtBQUs7UUFDbkIsSUFBSSxPQUFPO1FBQ1gsSUFBSTtRQUNKLEtBQUs7ZUFDTCxNQUFNOztJQUNWLE9BQU8sSUFBSTtXQUNYOzs7U0FFSjs7SUFDSSxLQUFLO1dBQ0wsS0FBSzs7O1NBRVQsUUFBUzs7SUFDTCxLQUFLLFNBQVM7SUFDZCxLQUFLO1dBQ0w7OztTQUVKLEtBQVU7O1dBQVEsT0FBTyxRQUFRLGVBQU07O2VBQU0sRUFBRSxLQUFLLEtBQUssU0FBUTs7OztTQUNqRSxPQUFVOztXQUFRLE9BQU8sUUFBUSxlQUFNOztlQUFNLEVBQUUsU0FBUSxTQUFVLEVBQUUsS0FBSyxLQUFLLFNBQVE7Ozs7U0FDckY7O1dBQWEsUUFBUSxjQUFLOztlQUFNLEVBQUUsS0FBSyxLQUFLOzs7O1NBQzVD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
