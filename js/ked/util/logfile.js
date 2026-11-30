var _k_ = {dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, k: { f:(r,g,b)=>'\x1b[38;5;'+(16+36*r+6*g+b)+'m', F:(r,g,b)=>'\x1b[48;5;'+(16+36*r+6*g+b)+'m', r:(i)=>(i<6)&&_k_.k.f(i,0,0)||_k_.k.f(5,i-5,i-5), R:(i)=>(i<6)&&_k_.k.F(i,0,0)||_k_.k.F(5,i-5,i-5), g:(i)=>(i<6)&&_k_.k.f(0,i,0)||_k_.k.f(i-5,5,i-5), G:(i)=>(i<6)&&_k_.k.F(0,i,0)||_k_.k.F(i-5,5,i-5), b:(i)=>(i<6)&&_k_.k.f(0,0,i)||_k_.k.f(i-5,i-5,5), B:(i)=>(i<6)&&_k_.k.F(0,0,i)||_k_.k.F(i-5,i-5,5), y:(i)=>(i<6)&&_k_.k.f(i,i,0)||_k_.k.f(5,5,i-5), Y:(i)=>(i<6)&&_k_.k.F(i,i,0)||_k_.k.F(5,5,i-5), m:(i)=>(i<6)&&_k_.k.f(i,0,i)||_k_.k.f(5,i-5,5), M:(i)=>(i<6)&&_k_.k.F(i,0,i)||_k_.k.F(5,i-5,5), c:(i)=>(i<6)&&_k_.k.f(0,i,i)||_k_.k.f(i-5,5,5), C:(i)=>(i<6)&&_k_.k.F(0,i,i)||_k_.k.F(i-5,5,5), w:(i)=>'\x1b[38;5;'+(232+(i-1)*3)+'m', W:(i)=>'\x1b[48;5;'+(232+(i-1)*3+2)+'m', wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close, F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')), B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, noon: function (obj) { 
    var pad = function (s, l) { while (s.length < l) { s += ' ' }; return s }; 
    var esc = function (k, arry) { var es, sp; if (0 <= k.indexOf('\n')) { sp = k.split('\n'); es = sp.map(function (s) { return esc(s,arry) }); es.unshift('...'); es.push('...'); return es.join('\n') } if (k === '' || k === '...' || _k_.in(k[0],[' ','#','|']) || _k_.in(k[k.length - 1],[' ','#','|'])) { k = '|' + k + '|' } else if (arry && /  /.test(k)) { k = '|' + k + '|' }; return k }; 
    var pretty = function (o, ind, seen) { var k, kl, l, v, mk = 4; if (Object.keys(o).length > 1) { for (k in o) { if (Object.hasOwn(o,k)) { kl = parseInt(Math.ceil((k.length + 2) / 4) * 4); mk = Math.max(mk,kl); if (mk > 32) { mk = 32; break } } } }; l = []; var keyValue = function (k, v) { var i, ks, s, vs; s = ind; k = esc(k,true); if (k.indexOf('  ') > 0 && k[0] !== '|') { k = '|'+k+'|' } else if (k[0] !== '|' && k[k.length - 1] === '|') { k = '|' + k } else if (k[0] === '|' && k[k.length - 1] !== '|') { k += '|' }; ks = pad(k,Math.max(mk,k.length + 2)); i = pad(ind + '    ',mk); s += ks; vs = toStr(v,i,false,seen); if (vs[0] === '\n') { while (s[s.length - 1] === ' ') { s = s.substr(0,s.length - 1) } }; s += vs; while (s[s.length - 1] === ' ') { s = s.substr(0,s.length - 1) }; return s }; for (k in o) { if (Object.hasOwn(o,k)) { l.push(keyValue(k,o[k])) } }; return l.join('\n') }; 
    var toStr = function (o, ind = '', arry = false, seen = []) { var s, t, v; if (!(o != null)) { if (o === null) { return 'null' }; if (o === undefined) { return 'undefined' }; return '<?>' }; switch (t = typeof(o)) { case 'string': {return esc(o,arry)}; case 'object': { if (_k_.in(o,seen)) { return '<v>' }; seen.push(o); if ((o.constructor != null ? o.constructor.name : undefined) === 'Array') { s = ind !== '' && arry && '.' || ''; if (o.length && ind !== '') { s += '\n' }; s += (function () { var result = []; var list = _k_.list(o); for (var li = 0; li < list.length; li++)  { v = list[li];result.push(ind + toStr(v,ind + '    ',true,seen))  } return result }).bind(this)().join('\n') } else if ((o.constructor != null ? o.constructor.name : undefined) === 'RegExp') { return o.source } else { s = (arry && '.\n') || ((ind !== '') && '\n' || ''); s += pretty(o,ind,seen) }; return s } default: return String(o) }; return '<???>' }; 
    return toStr(obj);
}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}};_k_.r4=_k_.k.F256(_k_.k.r(4));_k_.r5=_k_.k.F256(_k_.k.r(5));_k_.m6=_k_.k.F256(_k_.k.m(6));_k_.y8=_k_.k.F256(_k_.k.y(8));_k_.w2=_k_.k.F256(_k_.k.w(2))

var logfile

import fs from "fs"


logfile = (function ()
{
    function logfile (name, args)
    {
        this.name = name
    
        var logfile

        if (args.test)
        {
            return
        }
        this.headless = args.headless || args.headless_colors
        this.lines = []
        if (this.headless)
        {
            if (capture)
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
            }
            return
        }
        logfile = _k_.dir() + '/../../../ked.log'
        this.stream = fs.createWriteStream(logfile,{flags:'w',autoClose:false})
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
        if (this.headless || this.stream.closed || !this.stream.writable)
        {
            return
        }
        return this.stream.write(txt + '\n')
    }

    logfile.prototype["close"] = function (cb)
    {
        var lines, _73_15_, _74_15_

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
        ;(this.stream != null ? this.stream.end(_k_.r4('▪\n')) : undefined)
        return (this.stream != null ? this.stream.close(cb) : undefined)
    }

    return logfile
})()

export default logfile;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibG9nZmlsZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9sb2dmaWxlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7T0FDSSxTQUFBOzs7QUFFSCxXQUFEOzthQUVJLFNBQUksTUFBSzs7UUFBTjs7OztZQUVNLEtBQUs7Ozs7UUFFVixLQUFDLFdBQVcsS0FBSyxZQUFZLEtBQUs7UUFDbEMsS0FBQztZQUtFLEtBQUM7O2dCQUNHOztnQkFDQyxRQUFRLGlCQUFROzsyQkFBVyxLQUFDLFFBQVE7O2dCQUNwQyxRQUFRLGtCQUFROzsyQkFBVyxLQUFDLFFBQVE7O2dCQUNwQyxRQUFRLG1CQUFROzsyQkFBVyxLQUFDLFFBQVE7Ozs7O1FBRzVDLFVBQVcsWUFBTTtRQUVqQixLQUFDLFNBQVMsR0FBRyxrQkFBa0IsU0FBUSxNQUFNLElBQUksVUFBVTtRQUMzRCxRQUFRLGlCQUFNOzs7O2dCQUVQLEtBQUssVUFBc0IsVUFBWCxLQUFLOztvQkFDakIsS0FBSyxTQUFTOztvQkFDYixNQUFNLFdBQUs7O3lCQUNQLEtBQUssV0FBVTs7b0JBQ25CLE1BQU0sS0FBSzs7Z0JBQ2YsS0FBQyxNQUFNLE9BQUcsUUFBUSxPQUFHLEtBQUs7b0JBQ04sS0FBSyxTQUFTOzsyQkFBbEMsS0FBQyxnQkFBVzs7Ozs7dUJBRVosS0FBQyxNQUFNLGtCQUFXOzs7UUFFMUIsUUFBUSxrQkFBTzs7bUJBRVgsS0FBQyxNQUFNLE9BQUcsS0FBSyxjQUFLOzt1QkFBTSxPQUFHLGtCQUFXO2VBQUksS0FBSzs7UUFFckQsUUFBUSxtQkFBUTs7bUJBRVosS0FBQyxNQUFNLE9BQUcsS0FBSyxjQUFLOzt1QkFBTSxPQUFHLGtCQUFXO2VBQUksS0FBSzs7Ozt1QkFFekQsc0JBQVM7Ozs7UUFFTCxNQUFNLEtBQUssY0FBSzs7b0JBQVcsVUFBTCxLQUFXLGNBQVM7V0FBSSxLQUFLO1FBQ25ELE1BQU0sSUFBSSxRQUFRLGtCQUFrQjtlQUNwQyxLQUFDLFFBQVEsS0FBQyxNQUFNLE9BQU8sSUFBSSxNQUFNLE1BQU0saUJBQVE7O21CQUFNLEVBQUUsT0FBTzs7Ozt1QkFFbEU7Ozs7UUFFSSxRQUFRLEtBQUM7UUFDVCxLQUFDO2VBQ0Q7Ozt1QkFFSixvQkFBTzs7WUFFRSxLQUFDLFlBQVksS0FBQyxPQUFPLFdBQWMsS0FBQyxPQUFPOzs7O2VBRWhELEtBQUMsT0FBTyxNQUFNLE1BQU07Ozt1QkFFeEIsb0JBQU87Ozs7WUFFQSxLQUFDOztZQUNBLFFBQVEsS0FBQzsyQkFDQTs7Z0JBQ0wsUUFBUSxHQUFHOzsyQkFBVSxRQUFRLE9BQU8sTUFBTSxNQUFNLEtBQUssUUFBUTs7O1lBQ2pFOzs7VUFHSixLQUFDLGlCQUFELEtBQUMsT0FBUSxJQUFJLE9BQUc7Z0JBQ2hCLEtBQUMsaUJBQUQsS0FBQyxPQUFRLE1BQU07OztXQXRFdEI7OztlQXdFTSJ9
//# sourceURL=../../../kode/ked/util/logfile.kode
