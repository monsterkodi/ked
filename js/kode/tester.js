var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, k: { f:(r,g,b)=>'\x1b[38;5;'+(16+36*r+6*g+b)+'m', F:(r,g,b)=>'\x1b[48;5;'+(16+36*r+6*g+b)+'m', r:(i)=>(i<6)&&_k_.k.f(i,0,0)||_k_.k.f(5,i-5,i-5), R:(i)=>(i<6)&&_k_.k.F(i,0,0)||_k_.k.F(5,i-5,i-5), g:(i)=>(i<6)&&_k_.k.f(0,i,0)||_k_.k.f(i-5,5,i-5), G:(i)=>(i<6)&&_k_.k.F(0,i,0)||_k_.k.F(i-5,5,i-5), b:(i)=>(i<6)&&_k_.k.f(0,0,i)||_k_.k.f(i-5,i-5,5), B:(i)=>(i<6)&&_k_.k.F(0,0,i)||_k_.k.F(i-5,i-5,5), y:(i)=>(i<6)&&_k_.k.f(i,i,0)||_k_.k.f(5,5,i-5), Y:(i)=>(i<6)&&_k_.k.F(i,i,0)||_k_.k.F(5,5,i-5), m:(i)=>(i<6)&&_k_.k.f(i,0,i)||_k_.k.f(5,i-5,5), M:(i)=>(i<6)&&_k_.k.F(i,0,i)||_k_.k.F(5,i-5,5), c:(i)=>(i<6)&&_k_.k.f(0,i,i)||_k_.k.f(i-5,5,5), C:(i)=>(i<6)&&_k_.k.F(0,i,i)||_k_.k.F(i-5,5,5), w:(i)=>'\x1b[38;5;'+(232+(i-1)*3)+'m', W:(i)=>'\x1b[48;5;'+(232+(i-1)*3+2)+'m', wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close, F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')), B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, isArr: function (o) {return Array.isArray(o)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, noon: function (obj) { 
    var pad = function (s, l) { while (s.length < l) { s += ' ' }; return s }; 
    var esc = function (k, arry) { var es, sp; if (0 <= k.indexOf('\n')) { sp = k.split('\n'); es = sp.map(function (s) { return esc(s,arry) }); es.unshift('...'); es.push('...'); return es.join('\n') } if (k === '' || k === '...' || _k_.in(k[0],[' ','#','|']) || _k_.in(k[k.length - 1],[' ','#','|'])) { k = '|' + k + '|' } else if (arry && /  /.test(k)) { k = '|' + k + '|' }; return k }; 
    var pretty = function (o, ind, seen) { var k, kl, l, v, mk = 4; if (Object.keys(o).length > 1) { for (k in o) { if (Object.hasOwn(o,k)) { kl = parseInt(Math.ceil((k.length + 2) / 4) * 4); mk = Math.max(mk,kl); if (mk > 32) { mk = 32; break } } } }; l = []; var keyValue = function (k, v) { var i, ks, s, vs; s = ind; k = esc(k,true); if (k.indexOf('  ') > 0 && k[0] !== '|') { k = '|'+k+'|' } else if (k[0] !== '|' && k[k.length - 1] === '|') { k = '|' + k } else if (k[0] === '|' && k[k.length - 1] !== '|') { k += '|' }; ks = pad(k,Math.max(mk,k.length + 2)); i = pad(ind + '    ',mk); s += ks; vs = toStr(v,i,false,seen); if (vs[0] === '\n') { while (s[s.length - 1] === ' ') { s = s.substr(0,s.length - 1) } }; s += vs; while (s[s.length - 1] === ' ') { s = s.substr(0,s.length - 1) }; return s }; for (k in o) { if (Object.hasOwn(o,k)) { l.push(keyValue(k,o[k])) } }; return l.join('\n') }; 
    var toStr = function (o, ind = '', arry = false, seen = []) { var s, t, v; if (!(o != null)) { if (o === null) { return 'null' }; if (o === undefined) { return 'undefined' }; return '<?>' }; switch (t = typeof(o)) { case 'string': {return esc(o,arry)}; case 'object': { if (_k_.in(o,seen)) { return '<v>' }; seen.push(o); if ((o.constructor != null ? o.constructor.name : undefined) === 'Array') { s = ind !== '' && arry && '.' || ''; if (o.length && ind !== '') { s += '\n' }; s += (function () { var result = []; var list = _k_.list(o); for (var li = 0; li < list.length; li++)  { v = list[li];result.push(ind + toStr(v,ind + '    ',true,seen))  } return result }).bind(this)().join('\n') } else if ((o.constructor != null ? o.constructor.name : undefined) === 'RegExp') { return o.source } else { s = (arry && '.\n') || ((ind !== '') && '\n' || ''); s += pretty(o,ind,seen) }; return s } default: return String(o) }; return '<???>' }; 
    return toStr(obj);
}, each_r: function (o) {return Array.isArray(o) ? [] : typeof o == 'string' ? o.split('') : {}}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}};_k_.R1=_k_.k.B256(_k_.k.R(1));_k_.R2=_k_.k.B256(_k_.k.R(2));_k_.r3=_k_.k.F256(_k_.k.r(3));_k_.r4=_k_.k.F256(_k_.k.r(4));_k_.r5=_k_.k.F256(_k_.k.r(5));_k_.g1=_k_.k.F256(_k_.k.g(1));_k_.G1=_k_.k.B256(_k_.k.G(1));_k_.g3=_k_.k.F256(_k_.k.g(3));_k_.b2=_k_.k.F256(_k_.k.b(2));_k_.b5=_k_.k.F256(_k_.k.b(5));_k_.y2=_k_.k.F256(_k_.k.y(2));_k_.y3=_k_.k.F256(_k_.k.y(3));_k_.y4=_k_.k.F256(_k_.k.y(4));_k_.y5=_k_.k.F256(_k_.k.y(5));_k_.y6=_k_.k.F256(_k_.k.y(6));_k_.W1=_k_.k.B256(_k_.k.W(1));_k_.w2=_k_.k.F256(_k_.k.w(2));_k_.w3=_k_.k.F256(_k_.k.w(3))

var allfails, allsuccs, buffer, columns, comps, emit, fail, fails, file, files, flush, ok, show, slowRan, stack, succs, test, tester, Tester

import klor from "../kxk/klor.js"
import kstr from "../kxk/kstr.js"
import slash from "../kxk/slash.js"
import nfs from "../kxk/nfs.js"
import profile from "../kxk/profile.js"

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

show = function (e)
{
    return (typeof(e) === 'string' ? e : e.line(e.ms))
}

emit = function (e)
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

flush = function ()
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
    function Tester ()
    {
        this["test"] = this["test"].bind(this)
        this["compare"] = this["compare"].bind(this)
        this["section"] = this["section"].bind(this)
        this["location"] = this["location"].bind(this)
        this["skips"] = this["skips"].bind(this)
        this["setFilter"] = this["setFilter"].bind(this)
        this.plain = false
        this.all = false
        this.time = false
        this.prof = false
        this.filter = []
    }

    Tester.prototype["timeText"] = function (ms)
    {
        var n

        n = Math.round(ms)
        return (n > 0 ? `${n}` : '')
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
            inner = kstr.crop(t,w - tx.length - 1) + ' ' + _k_.w3(tx)
        }
        else
        {
            inner = kstr.crop(t,w)
        }
        fg = (slow ? global.y5 : global[`g${_k_.max(1,8 - 2 * depth)}`])
        return _k_.W1(_k_.lpad(depth * 3 - 1) + ' ' + fg(inner + ' '))
    }

    Tester.prototype["moduleLine"] = function (k, ms, slow)
    {
        var fg, tx

        if (slow)
        {
            k = '⏱ ' + k
        }
        fg = (slow ? global.y5 : global.y8)
        tx = ((ms != null) ? this.timeText(ms) : '')
        if (tx.length)
        {
            return _k_.G1(fg(' ' + kstr.crop(k,columns - tx.length - 1) + ' ' + _k_.y4(tx) + ' '))
        }
        else
        {
            return _k_.G1(fg(' ' + kstr.crop(k,columns) + ' '))
        }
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
        var file, line, m, _74_32_

        var list = _k_.list((((_74_32_=(err != null ? err.stack : undefined)) != null ? _74_32_ : new Error().stack)).split('\n').slice(1))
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
        var data, entry, k, keys, logModules, session, start, v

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
                    profile.report(data)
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
            s += ' ' + _k_.b5(time.name) + ' ' + _k_.b2(time.ms) + '  '
        }
        return s
    }

    Tester.prototype["oneLine"] = function (v)
    {
        var _248_30_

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
            return ((_248_30_=JSON.stringify(v)) != null ? _248_30_ : String(v))
        }
        catch (err)
        {
            return String(v)
        }
    }

    Tester.prototype["summarize"] = function (times)
    {
        var fail, slow, summary, _258_62_, _271_120_

        slow = (slowRan ? `, ⏱ ${slowRan}` : '')
        if (this.plain)
        {
            var list = _k_.list(allfails)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                fail = list[_a_]
                console.log(`✘ ${fail.stack.join(' ▸ ')}  ${((_258_62_=fail.where) != null ? _258_62_ : '')}`)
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
            console.log(_k_.R2(_k_.y5(' ' + fail.stack[0] + ' ')) + _k_.R1(_k_.y5(' ')) + fail.stack.slice(1).join(_k_.r3(' ▸ ')) + ' ' + _k_.w3(((_271_120_=fail.where) != null ? _271_120_ : '')))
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
                summary += _k_.g1(allsuccs) + _k_.g3(" ✔ ") + ' '
                if (!_k_.empty(times))
                {
                    summary += this.timesText(times)
                }
            }
            if (slowRan)
            {
                summary += ' ' + _k_.y3(`⏱ ${slowRan}`)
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
    if (slash.name(file.path) === 'utils')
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGVzdGVyLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2tvZGUvdGVzdGVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7T0FDYSxXQUFOO09BQVcsV0FBWDtPQUFnQixZQUFoQjtPQUFzQixVQUF0QjtPQUEwQixjQUExQjs7T0FDRCxZQUFBOztBQUVOLEtBQUs7QUFFTCxRQUFXO0FBQ1gsUUFBVztBQUNYO0FBQ0E7QUFDQTtBQUNBLFdBQVc7QUFDWCxVQUFXO0FBQ1gsVUFBVztBQUNYLFNBQVc7O0FBRVgsaUJBQU87O1lBQUssT0FBTyxPQUFLLFdBQVcsSUFBSSxFQUFFLEtBQUssRUFBRTs7O0FBRWhELGlCQUFPOztRQUFROztlQUFTLE9BQU8sS0FBSzs7OztRQUFPLFlBQUksS0FBSzs7OztBQUVwRDs7OztRQUNPOzs0QkFDVTs7O1lBQUw7WUFBYyxZQUFJLEtBQUs7O2VBQzNCOzs7O0FBRVAsVUFBRDs7YUFFSTs7Ozs7Ozs7UUFFSSxLQUFDLFFBQVM7UUFDVixLQUFDLE1BQVM7UUFDVixLQUFDLE9BQVM7UUFDVixLQUFDLE9BQVM7UUFDVixLQUFDOzs7c0JBRUwsdUJBQVU7Ozs7UUFFTixJQUFJLEtBQUssTUFBTTtnQkFDZixJQUFJLE9BQU8sTUFBTTs7O3NCQUVyQiwwQkFBYSxPQUFNLEdBQUUsSUFBRzs7OztZQUVIOztZQUFqQixJQUFLLE9BQU87O1FBQ1osSUFBSyxVQUFRLElBQUUsUUFBTTtRQUNyQixPQUFLLGNBQU0sS0FBQyxTQUFTLE1BQU07WUFDeEIsR0FBRzs7WUFDRixRQUFRLEtBQUssS0FBSyxFQUFHLElBQUUsR0FBRyxTQUFPLEtBQUssTUFBTSxPQUFHOzs7O1lBRS9DLFFBQVEsS0FBSyxLQUFLLEVBQUU7O1FBQ3hCLE1BQUssT0FBTyxPQUFPLEtBQUssbUJBQWUsRUFBRyxJQUFFLElBQUU7ZUFDOUMsZ0JBQVEsUUFBTSxJQUFFLEtBQUssTUFBTSxHQUFHLFFBQVE7OztzQkFFMUMseUJBQVksR0FBRSxJQUFHOzs7O1lBRUk7O1lBQWpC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
//# sourceURL=../../kode/kode/tester.kode
