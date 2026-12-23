var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isArr: function (o) {return Array.isArray(o)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var a, all, b, base, before, below, broken, c, caps, closed, count, cross, data, defaults, entries, ext, field, form, found, full, given, group, gutter, head, i, icon, key, knob, known, left, lists, loads, look, looks, maps, md, name, num, on, one, open, other, path, plus, r, rows, s, small, spec, specs, states, t, text, texts, top, two, undo, visible, _172_35_, _456_17_, _692_51_

import kxk from "../../kxk.js"
let noon = kxk.noon
let post = kxk.post
let sds = kxk.sds

import view from "../view/base/view.js"
import toggle from "../view/base/toggle.js"
import slider from "../view/base/slider.js"

import config from "../util/config.js"
import configschema from "../util/configschema.js"
import fileutil from "../util/fileutil.js"
import harness from "../util/harness.js"

import theme from "../theme/theme.js"
import color from "../theme/color.js"

form = ked.config
head = form.head
base = {data:config.data,file:config.file,size:ked.t.size}
texts = ['plain text','~/a/b.kode','x = 42 + "y"','日本 wide','c #ff8800 d','long '.repeat(20)]
known = Object.assign({},configschema)
small = {theme:{vibrant:{type:'slider',preset:0.8,min:0,max:1,step:0.05,info:'saturation of the colors'},lightness:{type:'slider',preset:1,min:0,max:2,step:0.05,info:'brightness of the colors'}},nutshell:{height:{type:'int',preset:10,min:1,info:'rows of the nutshell below the editor'},minHeight:{type:'int',preset:1,min:2,info:'the fewest rows the nutshell shrinks to'},maxMessageRows:{type:'int',preset:1000,min:1,info:'lines of a message that are kept'},spinnerFollowsAction:{type:'bool',preset:true,info:'color the spinner like the current action'}},dirtree:{followTargetScroll:{type:'choice',preset:'center',choices:'center top none',info:'where the followed file is scrolled to'}},cursor:{topOffset:{type:'int',preset:7,min:0,percent:true,info:'rows kept above the cursor'}},mapScroll:{enable:{type:'bool',preset:false,info:'show the minimap'},clickOffset:{type:'int',preset:0,min:0,info:'rows shown above a clicked spot'}},scale:{md:{type:'map',entry:'int',value:2,min:1,max:7,info:'markdown sizes',preset:{h1:7,h2:4}},kode:{type:'map',entry:'int',value:2,min:1,max:7,info:'kode sizes',preset:{class:7,bang:7}}},zen:{enable:{type:'bool',preset:false,info:'hide the title and the gutter'}},spell:{types:{type:'words',preset:'md txt todo',info:'file types that are checked'},dict:{type:'text',preset:'en_US',info:'hunspell dictionary'}},project:{ignore:{type:'words',info:'names that are not indexed'}},files:{filetypes:{type:'map',entry:'choice',value:'txt',choices:'js md noon txt zig',fold:true,info:'syntax of files',preset:{config:'noon'}},sources:{type:'list',fold:true,info:'files that are searched',preset:['ts','js']},images:{type:'list',fold:true,info:'files that are shown as images',preset:['png','jpg']},counterparts:{type:'map',entry:'words',fold:true,info:'extensions to jump to',preset:{cc:['hpp','h']}}}}

function describe (schema)
{
    var key

    var list = _k_.list(Object.keys(configschema))
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        key = list[_a_]
        delete configschema[key]
    }
    return Object.assign(configschema,schema)
}

function load (data)
{
    config.data = data
    return post.emit('config.loaded',data)
}

function resize (cols, rows)
{
    ked.t.size = [cols,rows]
    ked.screen.init()
    ked.arrange()
    return form.arrange()
}

function draw ()
{
    ked.screen.init()
    return form.draw()
}

function shown ()
{
    form.arrange()
    return form.shownRows()
}

function reveal (r)
{
    if (r.isInView())
    {
        return r
    }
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
    var _77_28_

    return ((_77_28_=form.focusRow()) != null ? _77_28_.path.join('.') : undefined)
}

function get (path)
{
    return config.get(path)
}

function keys (path)
{
    return Object.keys(config.get(path))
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
    return ked.point(form.cells.x + 1,form.cells.y + 1)
}

function col (r, key)
{
    return r.cells.x + form.columns[key].x
}

function line (r, y = 0)
{
    return ked.screen.row(r.cells.y + y)
}

function title (s)
{
    return line(s,1).trim().split(/\s/)[0]
}

function info (r)
{
    return [0,1].map(function (y)
    {
        return line(r,y).slice(col(r,'info')).trim()
    })
}

function fg (x, y)
{
    return ked.screen.get_fg(x,y)
}

function bg (x, y)
{
    return ked.screen.get_bg(x,y)
}

function paint (clr)
{
    return color.values(clr)
}

function enter (r)
{
    return ked.point(r.box.x + 1,r.box.y)
}

function tap (r, key, dx = 0)
{
    return ked.tap(col(r,key) + dx,r.cells.y)
}

function press (button, dx = 3)
{
    form.top = 0
    form.arrange()
    ked.tap(button.cells.x + dx,button.cells.y)
    return form.arrange()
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
                return _k_.eql(paint(theme.toggle[(t.current() ? 'on' : 'off')].knob), t.cells.get_fg(x,0))
            })
        }
        t.draw()
        compare(knob(),[false,false,false,true,false,true])
        compare(t.cells.get_bg(4,0),paint(theme.toggle.on.knob))
        t.set(false)
        t.draw()
        compare(knob(),[true,false,true,false,false,false])
        compare(t.cells.get_bg(1,0),paint(theme.toggle.off.knob))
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
    await section("defaults", async function ()
    {
        config.data = {files:{indexed:['kode'],dotfiles:['zshrc'],sources:['md','kode'],images:['png']}}
        compare(fileutil.sources(),['kode','zshrc','md'])
        config.data = {files:{sources:null}}
        compare(fileutil.sources(),[])
        config.data = config.setDefaults({scale:{md:{mine:3}}})
        var list = ['kode','zshrc','md']
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            ext = list[_b_]
            compare(fileutil.sources().includes(ext),true)
        }
        compare(fileutil.sources().includes('png'),false)
        compare(get('files.images').includes('png'),true)
        compare(_k_.isArr(get('files.counterparts').kode),true)
        compare(get('scale.md'),{mine:3})
        compare(keys('scale.kode').length > 0,true)
    })
    await section("every known key has an info", async function ()
    {
        for (group in known)
        {
            specs = known[group]
            for (name in specs)
            {
                spec = specs[name]
                compare([group,name,(((_172_35_=spec.info) != null ? _172_35_ : '')).includes(' ')],[group,name,true])
            }
        }
    })
    await section("rows", async function ()
    {
        describe(small)
        config.file = null
        config.data = {theme:{vibrant:0.5},nutshell:{height:20,minHeight:3,maxMessageRows:2000},cursor:{topOffset:'33%'},mapScroll:{enable:true,clickOffset:5},project:{ignore:['a']},my:{num:42,list:['js','kode'],texts:Object.assign({},texts)}}
        open = ['nutshell','my']
        form.folds = Object.fromEntries(form.constructor.sectionKeys(config.data).map(function (key)
        {
            return [key,!(_k_.in(key,open))]
        }))
        form.show()
        resize(160,60)
        await section("editing leaves the look of a field unchanged", async function ()
        {
            num = row('nutshell.maxMessageRows')
            rows = ['my.num','my.list'].concat(texts.map(function (t, i)
            {
                return `my.texts.${i}`
            })).map(function (path)
            {
                return row(path)
            })
            looks = function ()
            {
                return rows.map(function (r)
                {
                    return (function() { var r = []; for (var i = 0; i < 160; i++){ r.push(i); } return r; }).apply(this).map(function (x)
                    {
                        return [ked.screen.get_char(x,r.cells.y),fg(x,r.cells.y),bg(x,r.cells.y)]
                    })
                })
            }
            caps = function ()
            {
                return line(num).slice(col(num,'value')).split(' ')[0]
            }
            leave()
            draw()
            before = looks()
            compare(line(rows[2]).includes(texts[0]),true)
            compare(caps().includes('2000'),true)
            compare(caps().indexOf('\ue0b4'),toggle.WIDTH - 1)
            compare(title(form.sections[1]).includes('…'),false)
            compare(info(num),[num.info,''])
            compare(form.sections.slice(0, 3).map(function (s)
            {
                return s.cells.get_bg(0,0)
            }),['odd','even','odd'].map(function (k)
            {
                return paint(theme.config[k])
            }))
            var list1 = _k_.list(rows)
            for (var _c_ = 0; _c_ < list1.length; _c_++)
            {
                r = list1[_c_]
                ked.focus(r)
                ked.key('right')
            }
            ked.focus(num)
            ked.key('end')
            ked.type('0')
            draw()
            var list2 = _k_.list(looks())
            for (i = 0; i < list2.length; i++)
            {
                look = list2[i]
                compare((_k_.eql(look, before[i])),true)
            }
            compare(caps().includes('20000'),true)
        })
        await section("known keys are listed when the file lacks them", async function ()
        {
            press(head.folds,head.folds.cells.cols - 3)
            compare(row('mapScroll.enable').current(),true)
            compare(row('spell.dict').current(),'en_US')
            compare(row('spell.types').current(),'md txt todo')
            compare(row('my.num').current(),'42')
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
            ked.type(' b')
            compare(get('project.ignore'),['a','b'])
            row('cursor.topOffset').edit().changeValue(34)
            compare(get('cursor.topOffset'),'34%')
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
        await section("a change applies at once", async function ()
        {
            loads = 0
            count = function ()
            {
                return loads += 1
            }
            post.on('config.loaded',count)
            ked.key('right',row('theme.vibrant'))
            post.removeListener('config.loaded',count)
            compare(get('theme.vibrant'),0.55)
            compare(loads,1)
        })
        await section("a change of the file shows up", async function ()
        {
            load({nutshell:{height:20},zen:{enable:false},scale:{md:{a:1,b:2},kode:{c:3}},files:{filetypes:{a:'js',b:'md','.kk':'js'},counterparts:{mm:['h']},images:['png','gif'],sources:['js','kode','md']},one:{a:'x'},two:{b:2}})
            compare(row('nutshell.height').current(),'20')
            compare(row('one.a').current(),'x')
            compare(labels().includes('my.num'),false)
        })
    })
    await section("filter", async function ()
    {
        await section("it finds items by text, lists by name, closed rows", async function ()
        {
            for (text in {gif:['files.images','files.images.1'],images:['files.images'],'.kk':['files.filetypes..kk']})
            {
                found = {gif:['files.images','files.images.1'],images:['files.images'],'.kk':['files.filetypes..kk']}[text]
                search(text)
                compare(labels(),found)
                ked.key('esc')
            }
        })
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
            compare(get('nutshell.height'),20)
            compare(labels(),['zen.enable'])
            compare(head.cells.rows,0)
            ked.key('esc')
            compare(labels().length > 1,true)
        })
    })
    await section("focus", async function ()
    {
        await section("the mouse focuses fields but not the form", async function ()
        {
            ked.focus(form)
            leave()
            compare(ked.focusName,'config')
            r = row('nutshell.minHeight')
            var list3 = ['label','info']
            for (var _e_ = 0; _e_ < list3.length; _e_++)
            {
                key = list3[_e_]
                ked.point(col(r,key),r.cells.y)
                compare(ked.focusName,'config')
            }
            enter(r)
            compare(focused(),'nutshell.minHeight')
            leave()
            compare(focused(),'nutshell.minHeight')
        })
        await section("a click beside a value flips toggles and folds", async function ()
        {
            var list4 = ['label','info']
            for (var _f_ = 0; _f_ < list4.length; _f_++)
            {
                key = list4[_f_]
                tap(row('nutshell.height'),key)
                compare(focused(),'nutshell.height')
                compare(get('nutshell.height'),20)
                tap(row('zen.enable'),key)
                compare(focused(),'zen.enable')
                compare(get('zen.enable'),(key === 'label'))
                tap(row('files.filetypes'),key)
                compare(focused(),'files.filetypes')
                compare(labels().includes('files.filetypes.a'),(key === 'label'))
            }
        })
        await section("the wheel changes the focused field under it", async function ()
        {
            r = row('nutshell.height')
            enter(r)
            ked.wheel(r.box.x + 1,r.box.y,'up')
            compare(get('nutshell.height'),21)
            resize(160,30)
            ked.wheel(form.cells.x + 3,r.box.y,'down',2)
            compare(get('nutshell.height'),21)
            compare(form.top > 0,true)
            resize(160,60)
        })
    })
    await section("folds", async function ()
    {
        await section("keys open and close them", async function ()
        {
            ked.key('return',row('files.filetypes'))
            compare(labels().includes('files.filetypes..kk'),true)
            ked.key('left',row('files.filetypes'))
            compare(labels().includes('files.filetypes..kk'),false)
            ked.key('right',row('files.filetypes'))
            compare(labels().includes('files.filetypes..kk'),true)
        })
        await section("a key with a dot is one key", async function ()
        {
            ked.key('right',row('files.filetypes..kk'))
            compare(get('files.filetypes')['.kk'] === 'js',false)
            compare(keys('files.filetypes'),['a','b','.kk'])
        })
        await section("empty lines are below rows but not between entries", async function ()
        {
            ;[one,two] = form.sections.slice(-2)
            row('two.b')
            compare(two.cells.y - one.cells.y,4)
            md = row('scale.md')
            rows = form.shownRows()
            i = rows.indexOf(md)
            compare(rows.slice(i,i + 5).map(function (r)
            {
                return r.cells.y - md.cells.y
            }),[0,2,3,4,6])
        })
        await section("a folded section is one line high", async function ()
        {
            row('theme.vibrant')
            ;[a,b,c] = form.sections
            var list5 = [a,b]
            for (var _10_ = 0; _10_ < list5.length; _10_++)
            {
                s = list5[_10_]
                ked.tap(s.cells.x + 2,s.cells.y + 1)
                form.arrange()
            }
            compare(b.cells.y - a.cells.y,1)
            compare(c.cells.y - b.cells.y,1)
            ked.tap(b.cells.x + 2,b.cells.y)
            form.arrange()
            compare(c.cells.y - b.cells.y > 1,true)
            ked.tap(a.cells.x + 2,a.cells.y)
        })
    })
    await section("entries", async function ()
    {
        await section("a typed name adds an entry", async function ()
        {
            ked.focus(adder('files.filetypes'))
            ked.type('where')
            ked.key('return')
            compare(focused(),'files.filetypes.where')
            form.focusRow().field.pick('zig')
            compare(get('files.filetypes.where'),'zig')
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
            ked.key('esc')
            compare(form.visible(),false)
            form.show()
        })
        await section("esc keeps the old name", async function ()
        {
            ked.focus(row('files.filetypes.a'))
            ked.key('f2')
            ked.type('bc')
            ked.key('esc')
            compare(form.visible(),true)
            compare(ked.focusName,'config.files.filetypes.a')
        })
        await section("a taken, empty or unusable name stays", async function ()
        {
            ked.key('f2')
            var list6 = ['b','','|x']
            for (var _11_ = 0; _11_ < list6.length; _11_++)
            {
                name = list6[_11_]
                form.focusRow().namer.set(name)
                ked.key('return')
                compare(ked.focusName,'config.files.filetypes.a.name')
            }
            ked.key('esc')
            compare(keys('files.filetypes'),['a','b','.kk','where'])
        })
        await section("a changed name survives losing the focus", async function ()
        {
            a = row('files.filetypes.a')
            b = row('files.filetypes.b')
            ked.key('f2')
            ked.type('x')
            enter(b)
            compare(focused(),'files.filetypes.b')
            compare(a.namer.current(),'ax')
            ked.focus(a.namer)
            ked.key('esc')
            leave()
            ked.key('f2')
            enter(b)
            compare(focused(),'files.filetypes.b')
            form.arrange()
            compare((((_456_17_=a.namer) != null ? _456_17_ : null)),null)
        })
        await section("a click on the name renames an entry in place", async function ()
        {
            a = row('files.filetypes.a')
            b = row('files.filetypes.b')
            maps = row('files.filetypes')
            lists = row('files.sources')
            tap(b,'label',2)
            ked.type('ee')
            compare(keys('files.filetypes'),['a','b','.kk','where'])
            ked.point(col(a,'label') + 3,a.cells.y)
            draw()
            compare(line(b).includes('bee'),true)
            compare(line(b).includes('✕'),false)
            compare(line(a).includes('abc'),false)
            compare(line(a).trim()[0],'✕')
            compare(fg(col(a,'label'),a.cells.y),paint(theme.config.entry.remove))
            compare(line(maps).includes('▸'),false)
            compare(line(lists).includes('▸ 3'),true)
            ked.key('return')
            compare(ked.focusName,'config.files.filetypes.bee')
            compare(keys('files.filetypes'),['a','bee','.kk','where'])
            compare(get('files.filetypes.bee'),'md')
        })
        await section("a click on the cross or backspace removes an entry", async function ()
        {
            a = row('files.filetypes.a')
            tap(a,'label',3)
            ked.key('esc')
            compare(keys('files.filetypes'),['a','bee','.kk','where'])
            tap(a,'label')
            compare(keys('files.filetypes'),['bee','.kk','where'])
            ked.focus(row('files.filetypes.bee'))
            ked.key('backspace')
            compare(keys('files.filetypes'),['.kk','where'])
            compare(focused(),'files.filetypes..kk')
        })
        await section("the entries of the counterparts are lists", async function ()
        {
            ked.key('right',row('files.counterparts'))
            ked.focus(adder('files.counterparts'))
            ked.type('kode')
            ked.key('return')
            compare(get('files.counterparts'),{mm:['h'],kode:[]})
            ked.type('js h')
            compare(get('files.counterparts'),{mm:['h'],kode:['js','h']})
        })
    })
    await section("list", async function ()
    {
        await section("each item is a row without a label", async function ()
        {
            ked.key('right',row('files.images'))
            compare(labels().filter(function (l)
            {
                return l.startsWith('files.images')
            }),['files.images','files.images.0','files.images.1','files.images'])
            r = row('files.images.1')
            ked.focus(r)
            ked.key('end')
            ked.type('s')
            compare(ked.focusName,'config.files.images.1')
            compare(get('files.images'),['png','gifs'])
            plus = adder('files.images')
            left = col(r,'value')
            cross = col(r,'label') + form.columns.label.w - 1
            ked.tap(left,plus.cells.y)
            compare(plus.hasFocus(),true)
            ked.type('jpg')
            ked.point(cross,r.cells.y)
            draw()
            compare(line(plus).slice(left).trimEnd(),'+jpg')
            compare(bg(left,plus.cells.y),paint(theme.config.field.focus))
            compare(line(r).trim().split(/\s+/),['✕','gifs'])
            compare(line(r).indexOf('gifs'),left + 1)
            compare(bg(left,r.cells.y),paint(theme.config.field.bg))
            compare(fg(cross,r.cells.y),paint(theme.config.entry.hover))
            compare(line(row('files.images.0')).trim(),'png')
            ked.key('esc')
        })
        await section("the cross behind the label column removes an item", async function ()
        {
            ked.tap(cross - 3,r.cells.y)
            compare(get('files.images'),['png','gifs'])
            ked.tap(cross,r.cells.y)
            compare(get('files.images'),['png'])
        })
        await section("a typed item is added once, the next can follow", async function ()
        {
            ked.focus(adder('files.images'))
            ked.type('jpg')
            ked.key('return')
            compare(get('files.images'),['png','jpg'])
            compare(adder('files.images').hasFocus(),true)
            compare(adder('files.images').current(),'')
            ked.type('png')
            ked.key('return')
            compare(focused(),'files.images.0')
            compare(get('files.images'),['png','jpg'])
        })
        await section("shift+backspace removes items until none is left", async function ()
        {
            ked.key('shift+backspace')
            compare(get('files.images'),['jpg'])
            compare(focused(),'files.images.0')
            compare(form.focusRow().current(),'jpg')
            ked.key('shift+backspace')
            compare(get('files.images'),undefined)
            compare(adder('files.images').hasFocus(),true)
        })
    })
    await section("columns", async function ()
    {
        await section("info shrinks first, then section, then label", async function ()
        {
            resize(160,40)
            r = row('nutshell.maxMessageRows')
            full = form.columns
            compare(wide(),['section','label','value','info'])
            form.top = 0
            resize(95,24)
            compare(wide(),['section','label','value','info'])
            compare(form.columns.info.w < full.info.w,true)
            draw()
            ;[top,below] = info(r)
            compare(r.info.split(' ').includes(top.split(' ').pop()),true)
            compare(below.length > 0,true)
            compare(r.info.startsWith(`${top} ${below}`.replace('…','').trim()),true)
            resize(70,24)
            compare(wide(),['section','label','value'])
            compare(form.columns.section.w < form.sections[1].titleWidth(),true)
            draw()
            compare(title(form.sections[1]).includes('…'),true)
            resize(60,24)
            compare(wide(),['label','value'])
            compare(form.columns.label.w,full.label.w)
            compare(form.columns.value.w,full.value.w)
            resize(32,24)
            compare(wide(),['value'])
        })
        await section("it starts at the left edge without a gutter too", async function ()
        {
            gutter = ked.editor.gutter
            visible = gutter.visible()
            var list7 = [true,false]
            for (var _12_ = 0; _12_ < list7.length; _12_++)
            {
                on = list7[_12_]
                gutter.isVisible = on
                ked.arrange()
                form.arrange()
                compare(form.cells.x,0)
            }
            gutter.isVisible = visible
        })
        await section("nothing overlaps or leaves the view at any width", async function ()
        {
            broken = function ()
            {
                return [10,9,8,7,6,5,4,3,2,1,0].map(function (i)
                {
                    return 160 - 14 * i
                }).filter(function (cols)
                {
                    var apart, fields, inside, right

                    resize(cols,60)
                    right = form.cells.x + form.cells.cols
                    fields = [head.folds,head.defaults,head.changed].map(function (f)
                    {
                        return f.cells
                    }).filter(function (c)
                    {
                        return c.cols
                    })
                    apart = fields.every(function (c, i)
                    {
                        var _614_77_

                        return c.x + c.cols <= (((_614_77_=(fields[i + 1] != null ? fields[i + 1].x : undefined)) != null ? _614_77_ : right))
                    })
                    inside = form.shownRows().every(function (r)
                    {
                        return !r.isInView() || r.box.x + r.box.w < right
                    })
                    return !(apart && inside && 0 <= form.cells.x && right <= cols)
                })
            }
            compare(broken(),[])
            post.emit('dircol.toggle')
            post.emit('funcol.toggle')
            compare(broken(),[])
            post.emit('funcol.toggle')
            post.emit('dircol.toggle')
            resize(160,40)
        })
    })
    await section("head", async function ()
    {
        before = {zen:{enable:true},theme:{vibrant:0.1,mine:4},files:{filetypes:{kk:'js'},sources:['js']},scale:{md:{mine:3}},my:{own:3}}
        defaults = config.setDefaults({})
        data = config.setDefaults(_k_.clone((before)))
        data.scale.kode = Object.fromEntries(Object.entries(data.scale.kode).reverse())
        given = _k_.clone(data)
        undo = function ()
        {
            return head.defaults.items[0].label
        }
        load(data)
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
                draw()
                return head.folds.items.map(function (i)
                {
                    return i.state === true
                })
            }
            press(head.folds,2)
            compare(closed().every(function (c)
            {
                return c
            }),true)
            compare(states(),[true,false])
            ked.tap(form.sections[1].cells.x + 2,form.sections[1].cells.y)
            compare(states(),[false,false])
            press(head.folds,head.folds.cells.cols - 3)
            compare(closed().some(function (c)
            {
                return c
            }),false)
            compare(states(),[false,true])
        })
        await section("only changed settings have a reset icon", async function ()
        {
            compare(changed(),['theme.vibrant','scale.md','zen.enable','files.filetypes','files.sources'])
            r = row('theme.vibrant')
            other = row('theme.lightness')
            icon = function (r)
            {
                return ked.screen.get_char(col(r,'reset'),r.cells.y)
            }
            compare((r.box.x + r.box.w < col(r,'reset') && col(r,'reset') < col(r,'info')),true)
            ked.point(col(r,'reset'),r.cells.y)
            ked.focus(form)
            draw()
            compare([icon(r),icon(other)],['⮐',' '])
            compare(fg(col(r,'reset'),r.cells.y),paint(theme.config.reset.hover))
            var list8 = ['label','info']
            for (var _13_ = 0; _13_ < list8.length; _13_++)
            {
                key = list8[_13_]
                compare(fg(col(r,key),r.cells.y),paint(theme.config[key].hover))
                compare(fg(col(other,key),other.cells.y),paint(theme.config[key].fg))
            }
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
            var list9 = ['files.sources','files.filetypes']
            for (var _14_ = 0; _14_ < list9.length; _14_++)
            {
                key = list9[_14_]
                compare((_k_.eql(get(key), sds.get(defaults,key))),true)
            }
            compare(entries().length > 1,true)
            compare(entries().includes('scale.md.mine'),false)
            compare(undo(),'undo')
            load(_k_.clone((config.data)))
            compare(undo(),'undo')
            press(head.defaults)
            compare(config.data,given)
            compare(undo(),'defaults')
        })
        await section("the icon resets a value, a map or a list", async function ()
        {
            var list10 = ['theme.vibrant','scale.md','files.sources']
            for (var _15_ = 0; _15_ < list10.length; _15_++)
            {
                path = list10[_15_]
                r = row(path)
                tap(r,'reset')
                compare(focused(),path)
                compare((_k_.eql(get(path), (((_692_51_=sds.get(defaults,path)) != null ? _692_51_ : r.spec.preset)))),true)
            }
            compare(changed(),['zen.enable','files.filetypes'])
        })
        await section("a button shows only the changed settings", async function ()
        {
            ked.key('left',row('files.filetypes'))
            all = labels()
            press(head.changed)
            compare(labels(),['zen.enable','files.filetypes'])
            compare(head.changed.items[0].state,true)
            ked.key('left',row('zen.enable'))
            compare(get('zen.enable'),false)
            compare(labels(),['zen.enable','files.filetypes'])
            search('zen')
            compare(labels(),['zen.enable'])
            ked.key('esc')
            press(head.changed)
            compare(labels(),all)
            press(head.changed)
            compare(labels(),['files.filetypes'])
            form.close()
            form.show()
            compare(labels(),all)
        })
        await section("another change ends the undo", async function ()
        {
            press(head.defaults)
            compare(undo(),'undo')
            ked.key('space',row('zen.enable'))
            compare(undo(),'defaults')
            compare(get('zen.enable'),true)
        })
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
            resize(160,40)
            compare(form.visible(),true)
            ked.tap(2,ked.screen.rows - 2)
            compare(form.visible(),false)
            post.emit('dircol.toggle')
        })
    })
    await section("file", async function ()
    {
        await section("an older file does not undo unsaved changes", async function ()
        {
            config.file = ked.testFile('config/config')
            config.data = {my:{own:3}}
            await noon.save(config.file,{zen:{enable:false}})
            config.change('zen.enable',true)
            await config.reload()
            compare(get('zen.enable'),true)
            await config.flush()
            compare(await noon.load(config.file),{my:{own:3},zen:{enable:true}})
        })
    })
    await section("cleanup", async function ()
    {
        describe(known)
        clearTimeout(config.saveTimer)
        config.saveTimer = null
        config.file = base.file
        load(base.data)
        form.folds = {}
        form.top = 0
        form.shapeBuilt = null
        ked.editor.grabFocus()
        ked.t.size = base.size
        ked.draw()
    })
}
toExport["config"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2NvbmZpZy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFVLFVBQUE7SUFBUztJQUFLO0lBQUs7O09BQ1YsV0FBUDtPQUFZLGFBQVo7T0FBbUIsYUFBbkI7O09BQ08sYUFBWjtPQUFtQixtQkFBbkI7T0FBZ0MsZUFBaEM7T0FBeUMsY0FBekM7O09BQ1ksWUFBWjtPQUFrQixZQUFsQjs7QUFFUCxPQUFRLElBQUk7QUFDWixPQUFRLEtBQUs7QUFDYixRQUFRLEtBQUssT0FBTyxLQUFLLEtBQUssT0FBTyxLQUFLLEtBQUssSUFBSSxFQUFFO0FBQ3JELFNBQVMsYUFBYSxhQUFhLGVBQWUsVUFBVSxjQUFjLFFBQVEsT0FBTztBQUV6RixRQUFRLE9BQU8sVUFBVTtBQUN6QixTQUNJLE9BQ0ksU0FBdUIsS0FBSyxTQUFTLE9BQU8sSUFBSSxJQUFJLEVBQUUsSUFBSSxFQUFFLEtBQUssS0FBSyxLQUFLLDRCQUMzRSxXQUF1QixLQUFLLFNBQVMsT0FBTyxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsS0FBSyxLQUFLLEtBQUssNkJBQzdFLFVBQ0ksUUFBdUIsS0FBSyxNQUFNLE9BQU8sR0FBRyxJQUFJLEVBQUUsS0FBSyx5Q0FDdkQsV0FBdUIsS0FBSyxNQUFNLE9BQU8sRUFBRSxJQUFJLEVBQUUsS0FBSywyQ0FDdEQsZ0JBQXVCLEtBQUssTUFBTSxPQUFPLEtBQUssSUFBSSxFQUFFLEtBQUssb0NBQ3pELHNCQUF1QixLQUFLLE9BQU8sT0FBTyxLQUFLLEtBQUssOENBQ3hELFNBQ0ksb0JBQXVCLEtBQUssU0FBUyxPQUFPLFNBQVMsUUFBUSxrQkFBa0IsS0FBSywyQ0FDeEYsUUFDSSxXQUF1QixLQUFLLE1BQU0sT0FBTyxFQUFFLElBQUksRUFBRSxRQUFRLEtBQUssS0FBSywrQkFDdkUsV0FDSSxRQUF1QixLQUFLLE9BQU8sT0FBTyxNQUFNLEtBQUssb0JBQ3JELGFBQXVCLEtBQUssTUFBTSxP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
