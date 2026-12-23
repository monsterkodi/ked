var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isArr: function (o) {return Array.isArray(o)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var a, all, b, back, base, before, below, broken, c, caps, closed, count, cross, data, defaults, entries, ext, field, form, found, full, given, group, gutter, head, i, icon, key, knob, known, left, lists, loads, look, looks, maps, md, name, num, on, one, onPointer, open, other, over, path, plus, r, rows, s, small, spec, specs, states, style, t, text, texts, top, two, undo, visible, within, _172_35_, _511_17_, _747_51_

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
small = {theme:{vibrant:{type:'slider',preset:0.8,min:0,max:1,step:0.05,info:'saturation of the colors'},lightness:{type:'slider',preset:1,min:0,max:2,step:0.05,info:'brightness of the colors'}},nutshell:{height:{type:'int',preset:10,min:1,info:'rows of the nutshell below the editor'},minHeight:{type:'int',preset:1,min:2,info:'the fewest rows the nutshell shrinks to'},maxMessageRows:{type:'int',preset:1000,min:1,info:'lines of a message that are kept'},spinnerFollowsAction:{type:'bool',preset:true,info:'color the spinner like the current action'}},dirtree:{followTargetScroll:{type:'choice',preset:'center',choices:'center top none',info:'where the followed file is scrolled to'}},cursor:{topOffset:{type:'int',preset:7,min:0,percent:true,info:'rows kept above the cursor'}},mapScroll:{enable:{type:'bool',preset:false,info:'show the minimap'},clickOffset:{type:'int',preset:0,min:0,info:'rows shown above a clicked spot'}},scale:{md:{type:'map',entry:'int',value:2,min:1,max:7,fold:false,info:'markdown sizes',preset:{h1:7,h2:4}},kode:{type:'map',entry:'int',value:2,min:1,max:7,fold:false,info:'kode sizes',preset:{class:7,bang:7}}},zen:{enable:{type:'bool',preset:false,info:'hide the title and the gutter'}},spell:{types:{type:'words',preset:'md txt todo',info:'file types that are checked'},dict:{type:'text',preset:'en_US',info:'hunspell dictionary'}},project:{ignore:{type:'words',info:'names that are not indexed'}},files:{filetypes:{type:'map',entry:'choice',value:'txt',choices:'js md noon txt zig',info:'syntax of files',preset:{config:'noon'}},sources:{type:'list',info:'files that are searched',preset:['ts','js']},images:{type:'list',info:'files that are shown as images',preset:['png','jpg']},counterparts:{type:'map',entry:'words',info:'extensions to jump to',preset:{cc:['hpp','h']}}}}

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
    await section("pointer", async function ()
    {
        await section("it tells what a click does", async function ()
        {
            style = null
            onPointer = function (s)
            {
                return style = s
            }
            post.on('pointer',onPointer)
            over = function (r, key)
            {
                draw()
                ked.point(col(r,key),r.cells.y)
                return style
            }
            within = function (r)
            {
                draw()
                enter(r)
                return style
            }
            compare(within(row('nutshell.height')),'text')
            compare(within(row('spell.dict')),'text')
            compare(within(row('zen.enable')),'pointer')
            compare(within(row('dirtree.followTargetScroll')),'pointer')
            compare(within(row('theme.vibrant')),'pointer')
            compare(within(row('files.filetypes')),'ns-resize')
            compare(over(row('nutshell.height'),'reset'),'pointer')
            compare(over(row('nutshell.height'),'label'),'default')
            compare(over(row('zen.enable'),'label'),'pointer')
            compare(over(row('files.filetypes'),'label'),'ns-resize')
            compare(over(row('files.filetypes.a'),'info'),'default')
            a = row('files.filetypes.a')
            ked.point(a.cells.x + form.columns.label.x + 3,a.cells.y)
            compare(style,'text')
            compare(over(a,'label'),'pointer')
        })
        await section("section names and the buttons of the head", async function ()
        {
            form.top = 0
            draw()
            s = form.sections[0]
            ked.point(s.cells.x + form.columns.section.x,s.cells.y + 1)
            compare(style,'ns-resize')
            ked.point(head.defaults.cells.x + 2,head.defaults.cells.y)
            compare(style,'pointer')
        })
        await section("closing the view gives the pointer back", async function ()
        {
            compare(over(row('zen.enable'),'label'),'pointer')
            ked.key('esc')
            compare(form.visible(),false)
            compare(style,'text')
            form.show()
            draw()
            post.removeListener('pointer',onPointer)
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
            compare((((_511_17_=a.namer) != null ? _511_17_ : null)),null)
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
                        var _669_77_

                        return c.x + c.cols <= (((_669_77_=(fields[i + 1] != null ? fields[i + 1].x : undefined)) != null ? _669_77_ : right))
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
                compare((_k_.eql(get(path), (((_747_51_=sds.get(defaults,path)) != null ? _747_51_ : r.spec.preset)))),true)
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
        await section("a dropdown has the background of the input fields", async function ()
        {
            field = row('dirtree.followTargetScroll')
            back = function ()
            {
                return bg(field.box.x + 1,field.cells.y)
            }
            ked.focus(form.sections[0].foldRow)
            draw()
            compare(back(),paint(theme.config.field.bg))
            ked.focus(field)
            draw()
            compare(back(),paint(theme.config.field.focus))
        })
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
