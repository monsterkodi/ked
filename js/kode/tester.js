var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, isArr: function (o) {return Array.isArray(o)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, noon: function (obj) { 
    var pad = function (s, l) { while (s.length < l) { s += ' ' }; return s }; 
    var esc = function (k, arry) { var es, sp; if (0 <= k.indexOf('\n')) { sp = k.split('\n'); es = sp.map(function (s) { return esc(s,arry) }); es.unshift('...'); es.push('...'); return es.join('\n') } if (k === '' || k === '...' || _k_.in(k[0],[' ','#','|']) || _k_.in(k[k.length - 1],[' ','#','|'])) { k = '|' + k + '|' } else if (arry && /  /.test(k)) { k = '|' + k + '|' }; return k }; 
    var pretty = function (o, ind, seen) { var k, kl, l, v, mk = 4; if (Object.keys(o).length > 1) { for (k in o) { if (Object.hasOwn(o,k)) { kl = parseInt(Math.ceil((k.length + 2) / 4) * 4); mk = Math.max(mk,kl); if (mk > 32) { mk = 32; break } } } }; l = []; var keyValue = function (k, v) { var i, ks, s, vs; s = ind; k = esc(k,true); if (k.indexOf('  ') > 0 && k[0] !== '|') { k = '|'+k+'|' } else if (k[0] !== '|' && k[k.length - 1] === '|') { k = '|' + k } else if (k[0] === '|' && k[k.length - 1] !== '|') { k += '|' }; ks = pad(k,Math.max(mk,k.length + 2)); i = pad(ind + '    ',mk); s += ks; vs = toStr(v,i,false,seen); if (vs[0] === '\n') { while (s[s.length - 1] === ' ') { s = s.substr(0,s.length - 1) } }; s += vs; while (s[s.length - 1] === ' ') { s = s.substr(0,s.length - 1) }; return s }; for (k in o) { if (Object.hasOwn(o,k)) { l.push(keyValue(k,o[k])) } }; return l.join('\n') }; 
    var toStr = function (o, ind = '', arry = false, seen = []) { var s, t, v; if (!(o != null)) { if (o === null) { return 'null' }; if (o === undefined) { return 'undefined' }; return '<?>' }; switch (t = typeof(o)) { case 'string': {return esc(o,arry)}; case 'object': { if (_k_.in(o,seen)) { return '<v>' }; seen.push(o); if ((o.constructor != null ? o.constructor.name : undefined) === 'Array') { s = ind !== '' && arry && '.' || ''; if (o.length && ind !== '') { s += '\n' }; s += (function () { var result = []; var list = _k_.list(o); for (var li = 0; li < list.length; li++)  { v = list[li];result.push(ind + toStr(v,ind + '    ',true,seen))  } return result }).bind(this)().join('\n') } else if ((o.constructor != null ? o.constructor.name : undefined) === 'RegExp') { return o.source } else { s = (arry && '.\n') || ((ind !== '') && '\n' || ''); s += pretty(o,ind,seen) }; return s } default: return String(o) }; return '<???>' }; 
    return toStr(obj);
}, each_r: function (o) {return Array.isArray(o) ? [] : typeof o == 'string' ? o.split('') : {}}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}};_k_.R1=_k_.k.B256(_k_.k.R(1));_k_.R2=_k_.k.B256(_k_.k.R(2));_k_.r3=_k_.k.F256(_k_.k.r(3));_k_.r4=_k_.k.F256(_k_.k.r(4));_k_.r5=_k_.k.F256(_k_.k.r(5));_k_.g1=_k_.k.F256(_k_.k.g(1));_k_.g2=_k_.k.F256(_k_.k.g(2));_k_.G2=_k_.k.B256(_k_.k.G(2));_k_.g3=_k_.k.F256(_k_.k.g(3));_k_.g4=_k_.k.F256(_k_.k.g(4));_k_.b2=_k_.k.F256(_k_.k.b(2));_k_.b5=_k_.k.F256(_k_.k.b(5));_k_.y2=_k_.k.F256(_k_.k.y(2));_k_.y3=_k_.k.F256(_k_.k.y(3));_k_.y5=_k_.k.F256(_k_.k.y(5));_k_.y6=_k_.k.F256(_k_.k.y(6));_k_.w2=_k_.k.F256(_k_.k.w(2));_k_.w3=_k_.k.F256(_k_.k.w(3))

var allfails, allsuccs, buffer, columns, comps, fail, fails, file, files, ok, slowRan, stack, succs, test, tester, Tester

import klor from "../kxk/klor.js"
import nfs from "../kxk/nfs.js"
import profile from "../kxk/profile.js"
import kstr from "../kxk/kstr.js"
import slash from "../kxk/slash.js"
import events from "../kxk/events.js"

import print from "./print.js"

klor.globalize()
comps = 0
succs = 0
fails = []
stack = []
allfails = []
allsuccs = 0
columns = 60
slowRan = 0
buffer = null

function show (e)
{
    return (typeof(e) === 'string' ? e : e.line(e.ms))
}

function emit (e)
{
    if (buffer)
    {
        return buffer.push(e)
    }
    else
    {
        console.log(show(e))
    }
}

function flush ()
{
    var e

    if (buffer)
    {
        var list = _k_.list(buffer)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            e = list[_a_]
            console.log(show(e))
        }
        return buffer = []
    }
}

Tester = (function ()
{
    _k_.extend(Tester, events)
    function Tester ()
    {
        this["test"] = this["test"].bind(this)
        this["compare"] = this["compare"].bind(this)
        this["section"] = this["section"].bind(this)
        this["location"] = this["location"].bind(this)
        this["skips"] = this["skips"].bind(this)
        this["setFilter"] = this["setFilter"].bind(this)
        this["report"] = this["report"].bind(this)
        this["teardown"] = this["teardown"].bind(this)
        this.plain = false
        this.all = false
        this.time = false
        this.prof = false
        this.filter = []
        return Tester.__super__.constructor.apply(this, arguments)
    }

    Tester.prototype["teardown"] = function ()
    {
        return this.emit('teardown')
    }

    Tester.prototype["report"] = function (what, actual, expected)
    {
        return fails.push({stack:stack.concat([what]),comps:comps,lhs:actual,rhs:expected,where:''})
    }

    Tester.prototype["timeText"] = function (ms)
    {
        var n

        n = Math.round(ms)
        return (n > 0 ? `${n}` : '')
    }

    Tester.prototype["moduleLine"] = function (k, ms, slow)
    {
        var fg, tx

        if (slow)
        {
            k = '⏱ ' + k
        }
        fg = (slow ? global.r6 : global.g7)
        tx = ((ms != null) ? this.timeText(ms) : '')
        if (tx.length)
        {
            return _k_.G2(fg(' ' + kstr.crop(k,columns - tx.length - 1) + ' ' + _k_.g4(tx) + ' '))
        }
        else
        {
            return _k_.G2(fg(' ' + kstr.crop(k,columns) + ' '))
        }
    }

    Tester.prototype["sectionLine"] = function (depth, t, ms, slow)
    {
        var fg, inner, tx, w

        if (slow)
        {
            t = '⏱ ' + t
        }
        w = columns + 1 - depth * 3
        tx = ((ms != null) ? this.timeText(ms) : '')
        if (tx.length)
        {
            inner = kstr.crop(t,w - tx.length - 1) + ' ' + _k_.g2(tx)
        }
        else
        {
            inner = kstr.crop(t,w)
        }
        fg = (slow ? global.r7 : global[`g${_k_.max(1,8 - 2 * depth)}`])
        return _k_.G2(_k_.lpad(depth * 3 - 1) + ' ' + fg(inner + ' '))
    }

    Tester.prototype["setFilter"] = function (text)
    {
        return this.filter = text.toLowerCase().split('/').filter(function (t)
        {
            return t.length
        })
    }

    Tester.prototype["skips"] = function (depth, name)
    {
        var term

        term = this.filter[depth - 1]
        return (term != null) && !name.toLowerCase().includes(term)
    }

    Tester.prototype["location"] = function (err)
    {
        var file, line, m, _89_32_

        var list = _k_.list((((_89_32_=(err != null ? err.stack : undefined)) != null ? _89_32_ : new Error().stack)).split('\n').slice(1))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            line = list[_a_]
            if (/tester\.(js|kode)/.test(line))
            {
                continue
            }
            if (line.includes('node:'))
            {
                continue
            }
            if (m = /\(?([^\s(]+):(\d+):\d+\)?$/.exec(line))
            {
                file = m[1].replace('file://','')
                return `${slash.relative(file,process.cwd())}:${m[2]}`
            }
        }
        return ''
    }

    Tester.prototype["section"] = async function (t, f, slow)
    {
        var depth, entry, start

        if (this.skips(stack.length + 1,t))
        {
            return
        }
        if (slow)
        {
            if (!this.all)
            {
                return
            }
            slowRan++
        }
        stack.push(t)
        comps = 0
        depth = stack.length
        entry = null
        if (this.logSections !== false)
        {
            entry = {line:(function (ms)
            {
                return this.sectionLine(depth,t,ms,slow)
            }).bind(this)}
            emit(entry)
        }
        start = performance.now()
        try
        {
            await f()
        }
        catch (err)
        {
            fails.push({stack:stack.concat([comps]),comps:comps,lhs:`${err}`,rhs:'',where:this.location(err)})
        }
        if (entry && this.time)
        {
            entry.ms = performance.now() - start
        }
        return stack.pop()
    }

    Tester.prototype["sameObjects"] = function (a, b, keystack)
    {
        var i, sameKeys, sameVals

        if (Object.is(a,b))
        {
            return true
        }
        else if (typeof(a) !== typeof(b))
        {
            return false
        }
        else if (_k_.isArr(a) && _k_.isArr(b))
        {
            if (a.length !== b.length)
            {
                return false
            }
            for (i = 0; i < a.length; i++)
            {
                if (!this.sameObjects(a[i],b[i]))
                {
                    return false
                }
            }
            return true
        }
        else if (_k_.isStr(a) && _k_.isStr(b))
        {
            if (a !== b)
            {
                if (!this.plain)
                {
                    emit(_k_.r5(this.showSpace(a)))
                    emit(_k_.g3(this.showSpace(b)))
                }
                return false
            }
            return true
        }
        else if (_k_.isObj(a) && _k_.isObj(b))
        {
            sameKeys = this.sameObjects(Object.keys(a),Object.keys(b))
            sameVals = this.sameObjects(Object.values(a),Object.values(b))
            return sameKeys && sameVals
        }
        return a === b
    }

    Tester.prototype["compare"] = function (a, b)
    {
        var ind

        comps++
        if (typeof(b) === 'function')
        {
            if (b(a))
            {
                succs++
                return
            }
        }
        if (this.sameObjects(a,b))
        {
            succs++
            return
        }
        if (!this.plain)
        {
            ind = _k_.lpad((stack.length + 1) * 3)
            emit(_k_.R1(black(ind + comps + ' ')) + ' ' + _k_.r5(this.short(a)) + ' ' + _k_.R1(_k_.r4(' ▸ ')) + ' ' + _k_.g1(this.short(b)))
        }
        return fails.push({stack:stack.concat([comps]),comps:comps,lhs:a,rhs:b,where:this.location()})
    }

    Tester.prototype["test"] = async function (testModule)
    {
        var data, entry, k, keys, l, logModules, session, start, v

        if ((testModule != null ? testModule._test_ : undefined) !== true)
        {
            return
        }
        comps = 0
        succs = 0
        fails = []
        stack = []
        global.compare = this.compare
        global.section = this.section
        logModules = this.logModules
        if (this.time)
        {
            buffer = []
        }
        keys = Object.keys(testModule)
        var list = _k_.list(keys)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            k = list[_a_]
            v = testModule[k]
            if (v._section_)
            {
                if (this.skips(1,k))
                {
                    continue
                }
                if (v._slow_)
                {
                    if (!this.all)
                    {
                        continue
                    }
                    slowRan++
                }
                stack.push(k)
                entry = null
                if (logModules !== false)
                {
                    entry = {line:(function (ms)
                    {
                        return this.moduleLine(k,ms,v._slow_)
                    }).bind(this)}
                    emit(entry)
                }
                if (this.prof)
                {
                    session = await profile.cpuStart()
                }
                this.emit('section.start',k)
                start = performance.now()
                try
                {
                    await v()
                }
                catch (err)
                {
                    fails.push({stack:stack.concat([comps]),comps:comps,lhs:`${err}`,rhs:'',where:this.location(err)})
                }
                if (entry && this.time)
                {
                    entry.ms = performance.now() - start
                }
                this.emit('section.done',k,this.report)
                if (this.prof)
                {
                    data = await profile.cpuStop(session)
                }
                stack.pop()
                flush()
                if (this.prof)
                {
                    var list1 = _k_.list(profile.report(data))
                    for (var _b_ = 0; _b_ < list1.length; _b_++)
                    {
                        l = list1[_b_]
                        console.log(l)
                    }
                }
            }
        }
        flush()
        buffer = null
        allsuccs += succs
        allfails = allfails.concat(fails)
        return _k_.empty(fails)
    }

    Tester.prototype["showSpace"] = function (s)
    {
        if (!(_k_.isStr(s)))
        {
            return _k_.noon(s)
        }
        return s.split('\n').map(function (l)
        {
            return l + _k_.w2('◂')
        }).join('\n')
    }

    Tester.prototype["timesText"] = function (times)
    {
        var s, time

        s = ''
        var list = _k_.list(times)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            time = list[_a_]
            s += ' ' + _k_.b5(time.name) + ' ' + _k_.b2(time.ms) + ' '
        }
        return s
    }

    Tester.prototype["oneLine"] = function (v)
    {
        var _264_30_

        if (typeof(v) === 'function')
        {
            return '<predicate>'
        }
        if (v === undefined)
        {
            return String(v)
        }
        try
        {
            return ((_264_30_=JSON.stringify(v)) != null ? _264_30_ : String(v))
        }
        catch (err)
        {
            return String(v)
        }
    }

    Tester.prototype["summarize"] = function (times)
    {
        var fail, slow, summary, _274_62_, _287_120_

        slow = (slowRan ? `, ⏱ ${slowRan}` : '')
        if (this.plain)
        {
            var list = _k_.list(allfails)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                fail = list[_a_]
                console.log(`✘ ${fail.stack.join(' ▸ ')}  ${((_274_62_=fail.where) != null ? _274_62_ : '')}`)
                console.log(`  actual:   ${this.oneLine(fail.lhs)}`)
                if (fail.rhs !== '')
                {
                    console.log(`  expected: ${this.oneLine(fail.rhs)}`)
                }
            }
            if (!_k_.empty(allfails))
            {
                console.log(`${allfails.length} failed, ${allsuccs} passed${slow}`)
            }
            else
            {
                console.log(`${allsuccs} passed${slow}`)
            }
            allfails = []
            allsuccs = 0
            slowRan = 0
            return
        }
        var list1 = _k_.list(allfails)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            fail = list1[_b_]
            console.log(_k_.R2(_k_.y5(' ' + fail.stack[0] + ' ')) + _k_.R1(_k_.y5(' ')) + fail.stack.slice(1).join(_k_.r3(' ▸ ')) + ' ' + _k_.w3(((_287_120_=fail.where) != null ? _287_120_ : '')))
            console.log(_k_.r5(this.showSpace(fail.lhs)))
            console.log(_k_.R1(_k_.r3(' ▸ ')))
            console.log(_k_.g3(this.showSpace(fail.rhs)))
        }
        if (allsuccs || fails.length)
        {
            summary = '\n '
            if (!_k_.empty(allfails))
            {
                summary += _k_.R2(_k_.y2(' ✘ ') + _k_.y6(allfails.length) + _k_.y3(' failure' + ((allfails.length > 1 ? 's ' : ' '))))
            }
            else if (allsuccs)
            {
                summary += _k_.g2(allsuccs) + _k_.g3(" ✔ ")
                if (!_k_.empty(times))
                {
                    summary += this.timesText(times)
                }
            }
            if (slowRan)
            {
                summary += _k_.y3(`⏱ ${slowRan}`)
            }
            console.log(summary)
        }
        allfails = []
        allsuccs = 0
        return slowRan = 0
    }

    Tester.prototype["short"] = function (s)
    {
        var l, split, ss

        if (_k_.empty(s))
        {
            return s
        }
        split = ('' + s).split('\n')
        l = 0
        split = (function (o) {
            var r_a_ = _k_.each_r(o)
            for (var k in o)
            {   
                var m = (function (v)
            {
                if (!_k_.empty(v))
                {
                    return v = '' + v
                }
            })(o[k])
                if (m != null)
                {
                    r_a_[k] = m
                }
            }
            return typeof o == 'string' ? r_a_.join('') : r_a_
        })(split)
        split = split.filter(function (s)
        {
            return s.length
        })
        ss = split.join(_k_.w2('➜ '))
        return ss
    }

    return Tester
})()

export default new Tester;
if (((globalThis.process != null ? globalThis.process.argv : undefined) != null) && import.meta.filename === process.argv[1])
{
    files = await nfs.list(slash.path(_k_.dir(),'test'))
    fail = false
    var list = _k_.list(files)
for (var _b_ = 0; _b_ < list.length; _b_++)
{
    file = list[_b_]
    if (_k_.in(slash.name(file.path),['utils','tester']))
    {
        continue
    }
    test = await import(file.path)
    tester = new Tester
    tester.logSections = false
    tester.logModules = false
    ok = await tester.test(test.default)
    if (ok === false)
    {
        fail = true
    }
}
    tester.summarize()
    if (fail)
{
    process.exit(1)
}
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGVzdGVyLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2tvZGUvdGVzdGVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7T0FDYSxXQUFOO09BQVcsVUFBWDtPQUFlLGNBQWY7T0FBdUIsV0FBdkI7T0FBNEIsWUFBNUI7T0FBa0MsYUFBbEM7O09BQ0QsWUFBQTs7QUFFTixLQUFLO0FBRUwsUUFBVztBQUNYLFFBQVc7QUFDWDtBQUNBO0FBQ0E7QUFDQSxXQUFXO0FBQ1gsVUFBVztBQUNYLFVBQVc7QUFDWCxTQUFXOztTQUVYLE1BQVE7O1lBQUssT0FBTyxPQUFLLFdBQVcsSUFBSSxFQUFFLEtBQUssRUFBRTs7O1NBQ2pELE1BQVE7O1FBQVE7O2VBQVMsT0FBTyxLQUFLOzs7O1FBQU8sWUFBSSxLQUFLOzs7O1NBQ3JEOzs7O1FBQ087OzRCQUNVOzs7WUFBTDtZQUFjLFlBQUksS0FBSzs7ZUFDM0I7Ozs7QUFFUCxVQUFEOzt1QkFBUTthQUVKOzs7Ozs7Ozs7O1FBRUksS0FBQyxRQUFTO1FBQ1YsS0FBQyxNQUFTO1FBQ1YsS0FBQyxPQUFTO1FBQ1YsS0FBQyxPQUFTO1FBQ1YsS0FBQzs7OztzQkFRTDs7ZUFBYSxLQUFDLEtBQUs7OztzQkFFbkIscUJBQVEsTUFBSyxRQUFPOztlQUVoQixNQUFNLE1BQ0YsTUFBTyxNQUFNLFFBQVEsT0FDckIsTUFBTyxNQUNQLElBQU8sT0FDUCxJQUFPLFNBQ1AsTUFBTzs7O3NCQUVmLHVCQUFVOzs7O1FBRU4sSUFBSSxLQUFLLE1BQU07Z0JBQ2YsSUFBSSxPQUFPLE1BQU07OztzQkFFckIseUJBQVksR0FBRSxJQUFHOzs7O1lBRUk7O1lBQWpCLElBQUssT0FBTzs7UUFDWixNQUFLLE9BQU8sT0FBTyxLQUFLLE9BQU87UUFDL0IsT0FBSyxjQUFNLEtBQUMsU0FBUyxNQUFNO1lBQ3hCLEdBQUc7O21CQUNGLE9BQUcsR0FBRyxNQUFNLEtBQUssS0FBSyxFQUFHLFVBQVEsR0FBRyxTQUFPLEtBQUssTUFBTSxPQUFHLE1BQU07Ozs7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
