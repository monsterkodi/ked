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
        var file, line, m, _78_32_

        var list = _k_.list((((_78_32_=(err != null ? err.stack : undefined)) != null ? _78_32_ : new Error().stack)).split('\n').slice(1))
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
        var _251_30_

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
            return ((_251_30_=JSON.stringify(v)) != null ? _251_30_ : String(v))
        }
        catch (err)
        {
            return String(v)
        }
    }

    Tester.prototype["summarize"] = function (times)
    {
        var fail, slow, summary, _261_62_, _274_120_

        slow = (slowRan ? `, ⏱ ${slowRan}` : '')
        if (this.plain)
        {
            var list = _k_.list(allfails)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                fail = list[_a_]
                console.log(`✘ ${fail.stack.join(' ▸ ')}  ${((_261_62_=fail.where) != null ? _261_62_ : '')}`)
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
            console.log(_k_.R2(_k_.y5(' ' + fail.stack[0] + ' ')) + _k_.R1(_k_.y5(' ')) + fail.stack.slice(1).join(_k_.r3(' ▸ ')) + ' ' + _k_.w3(((_274_120_=fail.where) != null ? _274_120_ : '')))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGVzdGVyLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2tvZGUvdGVzdGVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7T0FDYSxXQUFOO09BQVcsVUFBWDtPQUFlLGNBQWY7T0FBdUIsV0FBdkI7T0FBNEIsWUFBNUI7T0FBa0MsYUFBbEM7O09BQ0QsWUFBQTs7QUFFTixLQUFLO0FBRUwsUUFBVztBQUNYLFFBQVc7QUFDWDtBQUNBO0FBQ0E7QUFDQSxXQUFXO0FBQ1gsVUFBVztBQUNYLFVBQVc7QUFDWCxTQUFXOztTQUVYLE1BQVE7O1lBQUssT0FBTyxPQUFLLFdBQVcsSUFBSSxFQUFFLEtBQUssRUFBRTs7O1NBQ2pELE1BQVE7O1FBQVE7O2VBQVMsT0FBTyxLQUFLOzs7O1FBQU8sWUFBSSxLQUFLOzs7O1NBQ3JEOzs7O1FBQ087OzRCQUNVOzs7WUFBTDtZQUFjLFlBQUksS0FBSzs7ZUFDM0I7Ozs7QUFFUCxVQUFEOzt1QkFBUTthQUVKOzs7Ozs7Ozs7UUFFSSxLQUFDLFFBQVM7UUFDVixLQUFDLE1BQVM7UUFDVixLQUFDLE9BQVM7UUFDVixLQUFDLE9BQVM7UUFDVixLQUFDOzs7O3NCQU1MOztlQUFhLEtBQUMsS0FBSzs7O3NCQUVuQix1QkFBVTs7OztRQUVOLElBQUksS0FBSyxNQUFNO2dCQUNmLElBQUksT0FBTyxNQUFNOzs7c0JBRXJCLHlCQUFZLEdBQUUsSUFBRzs7OztZQUVJOztZQUFqQixJQUFLLE9BQU87O1FBQ1osTUFBSyxPQUFPLE9BQU8sS0FBSyxPQUFPO1FBQy9CLE9BQUssY0FBTSxLQUFDLFNBQVMsTUFBTTtZQUN4QixHQUFHOzttQkFDRixPQUFHLEdBQUcsTUFBTSxLQUFLLEtBQUssRUFBRyxVQUFRLEdBQUcsU0FBTyxLQUFLLE1BQU0sT0FBRyxNQUFNOzs7O21CQUUvRCxPQUFHLEdBQUcsTUFBTSxLQUFLLEtBQUssRUFBRyxXQUFXOzs7O3NCQUU1QywwQkFBYSxPQUFNLEdBQUUsSUFBRzs7OztZQUVIOztZQUFqQixJQUFLLE9BQU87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
