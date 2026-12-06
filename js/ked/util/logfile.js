var _k_ = {dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, noon: function (obj) { 
    var pad = function (s, l) { while (s.length < l) { s += ' ' }; return s }; 
    var esc = function (k, arry) { var es, sp; if (0 <= k.indexOf('\n')) { sp = k.split('\n'); es = sp.map(function (s) { return esc(s,arry) }); es.unshift('...'); es.push('...'); return es.join('\n') } if (k === '' || k === '...' || _k_.in(k[0],[' ','#','|']) || _k_.in(k[k.length - 1],[' ','#','|'])) { k = '|' + k + '|' } else if (arry && /  /.test(k)) { k = '|' + k + '|' }; return k }; 
    var pretty = function (o, ind, seen) { var k, kl, l, v, mk = 4; if (Object.keys(o).length > 1) { for (k in o) { if (Object.hasOwn(o,k)) { kl = parseInt(Math.ceil((k.length + 2) / 4) * 4); mk = Math.max(mk,kl); if (mk > 32) { mk = 32; break } } } }; l = []; var keyValue = function (k, v) { var i, ks, s, vs; s = ind; k = esc(k,true); if (k.indexOf('  ') > 0 && k[0] !== '|') { k = '|'+k+'|' } else if (k[0] !== '|' && k[k.length - 1] === '|') { k = '|' + k } else if (k[0] === '|' && k[k.length - 1] !== '|') { k += '|' }; ks = pad(k,Math.max(mk,k.length + 2)); i = pad(ind + '    ',mk); s += ks; vs = toStr(v,i,false,seen); if (vs[0] === '\n') { while (s[s.length - 1] === ' ') { s = s.substr(0,s.length - 1) } }; s += vs; while (s[s.length - 1] === ' ') { s = s.substr(0,s.length - 1) }; return s }; for (k in o) { if (Object.hasOwn(o,k)) { l.push(keyValue(k,o[k])) } }; return l.join('\n') }; 
    var toStr = function (o, ind = '', arry = false, seen = []) { var s, t, v; if (!(o != null)) { if (o === null) { return 'null' }; if (o === undefined) { return 'undefined' }; return '<?>' }; switch (t = typeof(o)) { case 'string': {return esc(o,arry)}; case 'object': { if (_k_.in(o,seen)) { return '<v>' }; seen.push(o); if ((o.constructor != null ? o.constructor.name : undefined) === 'Array') { s = ind !== '' && arry && '.' || ''; if (o.length && ind !== '') { s += '\n' }; s += (function () { var result = []; var list = _k_.list(o); for (var li = 0; li < list.length; li++)  { v = list[li];result.push(ind + toStr(v,ind + '    ',true,seen))  } return result }).bind(this)().join('\n') } else if ((o.constructor != null ? o.constructor.name : undefined) === 'RegExp') { return o.source } else { s = (arry && '.\n') || ((ind !== '') && '\n' || ''); s += pretty(o,ind,seen) }; return s } default: return String(o) }; return '<???>' }; 
    return toStr(obj);
}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}};_k_.r5=_k_.k.F256(_k_.k.r(5));_k_.b8=_k_.k.F256(_k_.k.b(8));_k_.m6=_k_.k.F256(_k_.k.m(6));_k_.y8=_k_.k.F256(_k_.k.y(8));_k_.w2=_k_.k.F256(_k_.k.w(2))

var logfile

import fs from "fs"

import kxk from "../../kxk.js"
let slash = kxk.slash

import util from "../../kxk/util.js"
let pidAlive = util.pidAlive


logfile = (function ()
{
    logfile["max"] = 2000000
    logfile["keep"] = 1000000
    function logfile (name, args)
    {
        this.name = name
    
        this.headless = args.headless
        this.lines = []
        if (args.test)
        {
            return
        }
        if (this.headless)
        {
            console.log = (function (...args)
            {
                return this.capture(args)
            }).bind(this)
            console.warn = (function (...args)
            {
                return this.capture(args)
            }).bind(this)
            console.error = (function (...args)
            {
                return this.capture(args)
            }).bind(this)
            return
        }
        this.file = slash.path(_k_.dir(),'../../../ked.log')
        logfile.pruneFile(this.file)
        console.log = (function (...args)
        {
            var obj

            if (args.length && _k_.isStr(args[0]))
            {
                if (args.length > 2)
                {
                    obj = args.slice(1)
                }
                else if (args.length === 2)
                {
                    obj = args[1]
                }
                this.write(_k_.w2("▸ ") + _k_.y8(args[0]))
                if (args.length > 1)
                {
                    return this.write(_k_.noon((obj)))
                }
            }
            else
            {
                return this.write("▾\n" + _k_.noon((args)))
            }
        }).bind(this)
        console.warn = (function (...args)
        {
            return this.write(_k_.m6(args.map(function (a)
            {
                return _k_.r5("▴ ") + _k_.noon((a))
            }).join(' ')))
        }).bind(this)
        console.error = (function (...args)
        {
            return this.write(_k_.r5(args.map(function (a)
            {
                return _k_.r5("▴ ") + _k_.noon((a))
            }).join(' ')))
        }).bind(this)
        this.write(logfile.marker('start',this.name))
    }

    logfile.prototype["capture"] = function (args)
    {
        var txt

        txt = args.map(function (a)
        {
            return (_k_.isStr(a) ? a : _k_.noon((a)))
        }).join(' ')
        txt = txt.replace(/\x1b\[[0-9;]*m/g,'')
        return this.lines = this.lines.concat(txt.split('\n').filter(function (l)
        {
            return l.trim().length
        }))
    }

    logfile.prototype["take"] = function ()
    {
        var lines

        lines = this.lines
        this.lines = []
        return lines
    }

    logfile.prototype["write"] = function (txt)
    {
        if (this.headless || !this.file || this.closed)
        {
            return
        }
        try
        {
            return fs.appendFileSync(this.file,txt + '\n')
        }
        catch (err)
        {
            return null
        }
    }

    logfile.prototype["close"] = function (cb)
    {
        var lines

        if (this.headless)
        {
            lines = this.take()
            if (!_k_.empty(lines))
            {
                process.on('exit',function ()
                {
                    return process.stderr.write(lines.join('\n') + '\n')
                })
            }
            cb()
            return
        }
        if (this.file)
        {
            this.write(logfile.marker('end',this.name))
        }
        this.closed = true
        return cb()
    }

    logfile["marker"] = function (kind, name)
    {
        var l, r

        ;[l,r] = (kind === 'start' ? ['┏','┓'] : ['┗','┛'])
        return _k_.w2(`${l}${'━'.repeat(24)} ${_k_.b8(name)} ${'━'.repeat(24)}${r}`)
    }

    logfile["parseMarker"] = function (line)
    {
        var parts

        parts = line.replace(/\x1b\[[0-9;]*m/g,'').split(' ')
        if (parts.length !== 3 || parts[0][1] !== '━')
        {
            return
        }
        switch (parts[0][0])
        {
            case '┏':
                return {kind:'start',name:parts[1]}

            case '┗':
                return {kind:'end',name:parts[1]}

        }

    }

    logfile["prune"] = function (text, opt)
    {
        var alive, cut, index, keep, latest, line, marker, name, start, starts, _104_27_, _105_27_

        keep = ((_104_27_=(opt != null ? opt.keep : undefined)) != null ? _104_27_ : logfile.keep)
        alive = ((_105_27_=(opt != null ? opt.alive : undefined)) != null ? _105_27_ : pidAlive)
        starts = []
        latest = {}
        index = 0
        var list = _k_.list(text.split('\n'))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            line = list[_a_]
            if (marker = logfile.parseMarker(line))
            {
                latest[marker.name] = {kind:marker.kind,index:index}
                if (marker.kind === 'start')
                {
                    starts.push(index)
                }
            }
            index += line.length + 1
        }
        cut = 0
        var list1 = _k_.list(starts)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            start = list1[_b_]
            if (start <= text.length - keep)
            {
                cut = start
            }
        }
        for (name in latest)
        {
            marker = latest[name]
            if (marker.kind === 'start' && alive(parseInt(name.split('-')[1])))
            {
                cut = _k_.min(cut,marker.index)
            }
        }
        return text.slice(cut)
    }

    logfile["pruneFile"] = function (file, opt)
    {
        var grown, kept, max, text, tmp, _129_23_

        max = ((_129_23_=(opt != null ? opt.max : undefined)) != null ? _129_23_ : logfile.max)
        try
        {
            if (fs.statSync(file).size <= max)
            {
                return
            }
            text = fs.readFileSync(file,'utf8')
            kept = logfile.prune(text,opt)
            if (kept.length === text.length)
            {
                return
            }
            tmp = slash.tmpsib(file)
            fs.writeFileSync(tmp,kept)
            grown = fs.readFileSync(file,'utf8').slice(text.length)
            if (!_k_.empty(grown))
            {
                fs.appendFileSync(tmp,grown)
            }
            return fs.renameSync(tmp,file)
        }
        catch (err)
        {
            return null
        }
    }

    return logfile
})()

export default logfile;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibG9nZmlsZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9sb2dmaWxlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7T0FDSSxTQUFBOztPQUNNLFVBQUE7SUFBVzs7T0FDTixXQUFBO0lBQU07OztBQUVwQixXQUFEOztJQUVJLFNBQUMsUUFBTTtJQUNQLFNBQUMsU0FBTTthQUVQLFNBQUksTUFBSzs7UUFBTjs7UUFFQyxLQUFDLFdBQVcsS0FBSztRQUNqQixLQUFDO1lBRUksS0FBSzs7OztZQUtQLEtBQUM7O1lBQ0EsUUFBUSxpQkFBUTs7dUJBQVcsS0FBQyxRQUFROztZQUNwQyxRQUFRLGtCQUFROzt1QkFBVyxLQUFDLFFBQVE7O1lBQ3BDLFFBQVEsbUJBQVE7O3VCQUFXLEtBQUMsUUFBUTs7OztRQUd4QyxLQUFDLE9BQU8sTUFBTSxLQUFNLFVBQUk7UUFFeEIsUUFBUSxVQUFVLEtBQUM7UUFFbkIsUUFBUSxpQkFBTTs7OztnQkFFUCxLQUFLLFVBQXNCLFVBQVgsS0FBSzs7b0JBQ2pCLEtBQUssU0FBUzs7b0JBQ2IsTUFBTSxXQUFLOzt5QkFDUCxLQUFLLFdBQVU7O29CQUNuQixNQUFNLEtBQUs7O2dCQUNmLEtBQUMsTUFBTSxPQUFHLFFBQVEsT0FBRyxLQUFLO29CQUNOLEtBQUssU0FBUzs7MkJBQWxDLEtBQUMsZ0JBQVc7Ozs7O3VCQUVaLEtBQUMsTUFBTSxrQkFBVzs7O1FBRTFCLFFBQVEsa0JBQU87O21CQUVYLEtBQUMsTUFBTSxPQUFHLEtBQUssY0FBSzs7dUJBQU0sT0FBRyxrQkFBVztlQUFJLEtBQUs7O1FBRXJELFFBQVEsbUJBQVE7O21CQUVaLEtBQUMsTUFBTSxPQUFHLEtBQUssY0FBSzs7dUJBQU0sT0FBRyxrQkFBVztlQUFJLEtBQUs7O1FBRXJELEtBQUMsTUFBTSxRQUFRLE9BQU8sUUFBUSxLQUFDOzs7dUJBRW5DLHNCQUFTOzs7O1FBRUwsTUFBTSxLQUFLLGNBQUs7O29CQUFXLFVBQUwsS0FBVyxjQUFTO1dBQUksS0FBSztRQUNuRCxNQUFNLElBQUksUUFBUSxrQkFBa0I7ZUFDcEMsS0FBQyxRQUFRLEtBQUMsTUFBTSxPQUFPLElBQUksTUFBTSxNQUFNLGlCQUFROzttQkFBTSxFQUFFLE9BQU87Ozs7dUJBRWxFOzs7O1FBRUksUUFBUSxLQUFDO1FBQ1QsS0FBQztlQUNEOzs7dUJBRUosb0JBQU87O1lBRUUsS0FBQyxhQUFnQixLQUFDLFFBQVEsS0FBQzs7Ozs7O21CQUc1QixHQUFHLGVBQWUsS0FBQyxLQUFLLE1BQU07O2VBQzVCOzttQkFDRjs7Ozt1QkFFUixvQkFBTzs7OztZQUVBLEtBQUM7O1lBQ0EsUUFBUSxLQUFDOzJCQUNBOztnQkFDTCxRQUFRLEdBQUc7OzJCQUFVLFFBQVEsT0FBTyxNQUFNLE1BQU0sS0FBSyxRQUFROzs7WUFDakU7OztZQUdrQyxLQUFDOztZQUF2QyxLQUFDLE1BQU0sUUFBUSxPQUFPLE1BQU0sS0FBQzs7UUFDN0IsS0FBQyxTQUFTO2VBQ1Y7OztJQUlKLFNBQUMscUJBQVEsTUFBSzs7OztVQUVULEVBQUUsTUFBSyxTQUFRLFdBQVcsSUFBSSxRQUFRLElBQUk7ZUFDM0MsVUFBTSxJQUFJLElBQUksT0FBTyxPQUFNLE9BQUcsU0FBUSxJQUFJLE9BQU8sTUFBSzs7O0lBRTFELFNBQUMsMEJBQWE7Ozs7UUFFVixRQUFRLEtBQUssUUFBUSxrQkFBa0IsSUFBSSxNQUFNO1lBQzVDLE1BQU0sV0FBVSxLQUFLLE1BQU0sR0FBRyxPQUFNOzs7O2dCQUNsQyxNQUFNLEdBQUc7O2lCQUNaO3dCQUFNLEtBQUssUUFBUSxLQUFLLE1BQU07O2lCQUM5Qjt3QkFBTSxLQUFLLE1BQVEsS0FBSyxNQUFNOzs7Ozs7SUFFdEMsU0FBQyxvQkFBTyxNQUFLOzs7O1FBRVQsbUJBQVEsY0FBQSxJQUFLLHdDQUFRLFFBQVE7UUFDN0Isb0JBQVEsY0FBQSxJQUFLLHlDQUFRO1FBRXJCO1FBQ0E7UUFDQSxRQUFTOzRCQUVHLEtBQUssTUFBTTs7O1lBQW5CO2dCQUNHLFNBQVMsUUFBUSxZQUFZOztnQkFDNUIsT0FBTyxPQUFPLFNBQVEsS0FBSyxPQUFPLEtBQUssTUFBTTtvQkFDeEIsT0FBTyxTQUFROztvQkFBcEMsT0FBTyxLQUFLOzs7WUFDaEIsU0FBUyxLQUFLLFNBQVM7O1FBRTNCLE1BQU07NkJBQ087OztZQUFUO2dCQUNlLFNBQVMsS0FBSyxTQUFTOztnQkFBdEMsTUFBTTs7O2FBRU4sUUFBZTs7WUFBVixTQUFVO2dCQUNaLE9BQU8sU0FBUSxXQUFZLGVBQVUsS0FBSyxNQUFNLEtBQUs7O2dCQUNwRCxjQUFVLElBQUksT0FBTzs7O2VBRTdCLFdBQUs7OztJQUVULFNBQUMsd0JBQVcsTUFBSzs7OztRQUViLGtCQUFNLGNBQUEsSUFBSyx1Q0FBTSxRQUFROzs7Z0JBR2hCLEdBQUcsU0FBUyxNQUFNLFFBQVE7Ozs7WUFDL0IsT0FBTyxHQUFHLGFBQWEsS0FBSztZQUM1QixPQUFPLFFBQVEsTUFBTSxLQUFLO2dCQUNyQixLQUFLLFdBQVUsS0FBSzs7OztZQUN6QixNQUFNLE1BQU0sT0FBTztZQUNuQixHQUFHLGNBQWMsSUFBSTtZQUNyQixRQUFRLEdBQUcsYUFBYSxLQUFLLGNBQVEsS0FBSzsyQkFDTDs7Z0JBQXJDLEdBQUcsZUFBZSxJQUFJOzttQkFDdEIsR0FBRyxXQUFXLElBQUk7O2VBQ2hCOzttQkFDRjs7OztXQXhJWDs7O2VBMElNIn0=
