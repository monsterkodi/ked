var _k_ = {noon: function (obj) { 
    var pad = function (s, l) { while (s.length < l) { s += ' ' }; return s }; 
    var esc = function (k, arry) { var es, sp; if (0 <= k.indexOf('\n')) { sp = k.split('\n'); es = sp.map(function (s) { return esc(s,arry) }); es.unshift('...'); es.push('...'); return es.join('\n') } if (k === '' || k === '...' || _k_.in(k[0],[' ','#','|']) || _k_.in(k[k.length - 1],[' ','#','|'])) { k = '|' + k + '|' } else if (arry && /  /.test(k)) { k = '|' + k + '|' }; return k }; 
    var pretty = function (o, ind, seen) { var k, kl, l, v, mk = 4; if (Object.keys(o).length > 1) { for (k in o) { if (Object.hasOwn(o,k)) { kl = parseInt(Math.ceil((k.length + 2) / 4) * 4); mk = Math.max(mk,kl); if (mk > 32) { mk = 32; break } } } }; l = []; var keyValue = function (k, v) { var i, ks, s, vs; s = ind; k = esc(k,true); if (k.indexOf('  ') > 0 && k[0] !== '|') { k = '|'+k+'|' } else if (k[0] !== '|' && k[k.length - 1] === '|') { k = '|' + k } else if (k[0] === '|' && k[k.length - 1] !== '|') { k += '|' }; ks = pad(k,Math.max(mk,k.length + 2)); i = pad(ind + '    ',mk); s += ks; vs = toStr(v,i,false,seen); if (vs[0] === '\n') { while (s[s.length - 1] === ' ') { s = s.substr(0,s.length - 1) } }; s += vs; while (s[s.length - 1] === ' ') { s = s.substr(0,s.length - 1) }; return s }; for (k in o) { if (Object.hasOwn(o,k)) { l.push(keyValue(k,o[k])) } }; return l.join('\n') }; 
    var toStr = function (o, ind = '', arry = false, seen = []) { var s, t, v; if (!(o != null)) { if (o === null) { return 'null' }; if (o === undefined) { return 'undefined' }; return '<?>' }; switch (t = typeof(o)) { case 'string': {return esc(o,arry)}; case 'object': { if (_k_.in(o,seen)) { return '<v>' }; seen.push(o); if ((o.constructor != null ? o.constructor.name : undefined) === 'Array') { s = ind !== '' && arry && '.' || ''; if (o.length && ind !== '') { s += '\n' }; s += (function () { var result = []; var list = _k_.list(o); for (var li = 0; li < list.length; li++)  { v = list[li];result.push(ind + toStr(v,ind + '    ',true,seen))  } return result }).bind(this)().join('\n') } else if ((o.constructor != null ? o.constructor.name : undefined) === 'RegExp') { return o.source } else { s = (arry && '.\n') || ((ind !== '') && '\n' || ''); s += pretty(o,ind,seen) }; return s } default: return String(o) }; return '<???>' }; 
    return toStr(obj);
}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, each_r: function (o) {return Array.isArray(o) ? [] : typeof o == 'string' ? o.split('') : {}}, isFunc: function (o) {return typeof o === 'function'}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, isArr: function (o) {return Array.isArray(o)}, rpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s+=c} return s}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}};_k_.R4=_k_.k.B256(_k_.k.R(4))

var kolorNames, Renderer

import kstr from "../kxk/kstr.js"
import slash from "../kxk/slash.js"

import utils from "./utils.js"
let firstLineCol = utils.firstLineCol
let lastLineCol = utils.lastLineCol
let negativeIndex = utils.negativeIndex
let containsAssert = utils.containsAssert

import print from "./print.js"

import srcmap from "./srcmap.js"

kolorNames = ['r','g','b','c','m','y','w']

Renderer = (function ()
{
    function Renderer (kode)
    {
        this.kode = kode
    
        this["plain"] = this["plain"].bind(this)
        this["mark"] = this["mark"].bind(this)
        this.debug = (this.kode.args != null ? this.kode.args.debug : undefined)
        this.verbose = (this.kode.args != null ? this.kode.args.verbose : undefined)
        this.hint = {_k_:{}}
        this.varstack = []
        this.trace = this.verbose || (this.kode.args != null ? this.kode.args.tokens : undefined) || (this.kode.args != null ? this.kode.args.block : undefined) || (this.kode.args != null ? this.kode.args.parse : undefined)
    }

    Renderer.prototype["render"] = function (ast, source, target)
    {
        var cwd, s, sm, vl

        if (this.verbose)
        {
            console.log(_k_.noon(ast))
        }
        this.file = source
        this.name = null
        this.where = null
        if (source && globalThis.process)
        {
            cwd = globalThis.process.cwd()
            this.source = slash.absolute(source,cwd)
            this.where = this.source.startsWith(cwd + '/') ? this.source.slice(cwd.length + 1) : this.source
            if (target)
            {
                this.name = slash.relative(source,slash.dir(target))
            }
        }
        this.srcmap = null
        if (this.kode.args.map && this.source)
        {
            this.srcmap = new srcmap(this.source,this.name)
            this.srcmap.verbose = this.trace
        }
        this.ast = ast
        this.hint = {_k_:{}}
        this.pureAsserts = {}
        this.varstack = [ast.vars]
        this.indent = ''
        this.varindex = 0
        this.varcontext = {}
        s = ''
        if (this.kode.args.header)
        {
            s += `// kode ${this.kode.version}\n\n`
        }
        s += 'var _k_\n\n'
        if (!_k_.empty(ast.vars))
        {
            vl = this.sortVars(ast.vars)
            s += `var ${vl}\n\n`
        }
        s += this.nodes(ast.exps,'\n',true)
        if (this.hint.section)
        {
            s = 'var toExport = {}\n' + s
            s += '\ntoExport._test_ = true'
            s += '\nexport default toExport\n'
        }
        s = this.dropTemps(s)
        s = this.header(s)
        if (this.srcmap)
        {
            s = this.srcmap.strip(s)
            if (this.trace)
            {
                this.srcmap.done(s)
            }
            sm = this.srcmap.generate()
            if (this.trace)
            {
                print.noon(sm)
            }
            s += this.srcmap.jscode(sm)
        }
        else if (this.name)
        {
            s += `\n//# sourceURL=${this.name}\n`
        }
        else if (this.source)
        {
            s += `\n//# sourceURL=file://${this.source}\n`
        }
        return s
    }

    Renderer.prototype["dropTemps"] = function (s)
    {
        var counts, t, unused, _92_44_, _92_75_

        counts = {}
        var list = _k_.list((((_92_44_=s.match(/\b_\d+_\d+_\b/g)) != null ? _92_44_ : [])))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            t = list[_a_]
            counts[t] = (((_92_75_=counts[t]) != null ? _92_75_ : 0)) + 1
        }
        unused = Object.keys(counts).filter(function (t)
        {
            return counts[t] === 1
        })
        if (_k_.empty(unused))
        {
            return s
        }
        return s.replace(/^([ \t]*)var\s([^\n=]+)\n(\n?)/gm,function (m, ind, list, nl)
        {
            var names

            names = list.split(', ').filter(function (n)
            {
                return !(_k_.in(n,unused))
            })
            if (names.length === list.split(', ').length)
            {
                return m
            }
            if (_k_.empty(names))
            {
                return ''
            }
            return `${ind}var ${names.join(', ')}\n${nl}`
        })
    }

    Renderer.prototype["mark"] = function (s, tok)
    {
        if (this.srcmap && tok && !_k_.empty(tok.line))
        {
            return this.srcmap.mark(s,tok)
        }
        else
        {
            return s
        }
    }

    Renderer.prototype["plain"] = function (s)
    {
        if (this.srcmap)
        {
            return this.srcmap.plain(s)
        }
        else
        {
            return s
        }
    }

    Renderer.prototype["inline"] = function (s)
    {
        return s.split('\n').map((function (l)
        {
            return l.trim()
        }).bind(this)).join('')
    }

    Renderer.prototype["kolors"] = function ()
    {
        return this.inline(`{
    RGB:(r,g,b)=>'\\x1b[48;2;'+r+';'+g+';'+b+'m',
    rgb:(r,g,b)=>'\\x1b[38;2;'+r+';'+g+';'+b+'m',
    on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),
    off:(z)=>Math.round(51*Math.max(0,z-5)),
    d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),
    r:(i)=>_k_.k.d(1,0,0,i,48),
    g:(i)=>_k_.k.d(0,1,0,i,32),
    b:(i)=>_k_.k.d(0,0,1,i,72),
    y:(i)=>_k_.k.d(1,1,0,i,38),
    m:(i)=>_k_.k.d(1,0,1,i,48),
    c:(i)=>_k_.k.d(0,1,1,i,32),
    D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),
    R:(i)=>_k_.k.D(i,0,0),
    G:(i)=>_k_.k.D(0,i,0),
    B:(i)=>_k_.k.D(0,0,i),
    Y:(i)=>_k_.k.D(i,i,0),
    M:(i)=>_k_.k.D(i,0,i),
    C:(i)=>_k_.k.D(0,i,i),
    w:(i)=>_k_.k.rgb(i*31,i*31,i*31),
    W:(i)=>_k_.k.RGB(i*7,i*7,i*7),
    wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,
    F256:(open)=>_k_.k.wrap(open,'\\x1b[39m',new RegExp('\\\\x1b\\\\[39m','g')),
    B256:(open)=>_k_.k.wrap(open,'\\x1b[49m',new RegExp('\\\\x1b\\\\[49m','g'))
}`)
    }

    Renderer.prototype["header"] = function (s)
    {
        var c, hr, ht, i, kf, ks, ps, u

        if (_k_.empty(Object.keys(this.hint._k_)))
        {
            return s.replace("var _k_\n\n",'')
        }
        kf = {isNum:"function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}",isObj:"function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}",isArr:"function (o) {return Array.isArray(o)}",isStr:"function (o) {return typeof o === 'string' || o instanceof String}",isFunc:"function (o) {return typeof o === 'function'}",isElem:"function (o) {return o != null && typeof o === 'object' && o.nodeType === 1}",list:"function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}",first:"function (o) {return o != null ? o.length ? o[0] : undefined : o}",last:"function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}",min:"function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }",max:"function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }",empty:"function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}",in:"function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}",extend:"function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}",each_r:"function (o) {return Array.isArray(o) ? [] : typeof o == 'string' ? o.split('') : {}}",dbg:"function (f,l,c,m,...a) { console.log(f + ':' + l + ':' + c + (m ? ' ' + m + '\\n' : '\\n') + a.map(function (a) { return _k_.noon(a) }).join(' '))}",profile:"function (id) {_k_.hrtime ??= {}; _k_.hrtime[id] = performance.now(); }",profilend:"function (id) { var b = performance.now()-_k_.hrtime[id]; let f=0.001; for (let u of ['s','ms','μs','ns']) { if (u=='ns' || (b*f)>=1) { return console.log(id+' '+Number.parseFloat(b*f).toFixed(1)+' '+u); } f*=1000; }}",assert:"function (f,l,c,m,t) { if (!t) {console.log(f + ':' + l + ':' + c + ' ▴ ' + m)}}",clamp:"function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }",copy:"function (o) { return Array.isArray(o) ? o.slice() : typeof o == 'object' && o.constructor.name == 'Object' ? Object.assign({}, o) : typeof o == 'string' ? ''+o : o }",clone:"function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }",eql:"function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }",k:this.kolors(),lpad:"function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}",rpad:"function (l,s='',c=' ') {s=String(s); while(s.length<l){s+=c} return s}",trim:"function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}",rtrim:"function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}",ltrim:"function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}",dir:"function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }",file:"function () { return import.meta.url.substring(7); }",noon:`function (obj) { 
    var pad = function (s, l) { while (s.length < l) { s += ' ' }; return s }; 
    var esc = function (k, arry) { var es, sp; if (0 <= k.indexOf('\\n')) { sp = k.split('\\n'); es = sp.map(function (s) { return esc(s,arry) }); es.unshift('...'); es.push('...'); return es.join('\\n') } if (k === '' || k === '...' || _k_.in(k[0],[' ','#','|']) || _k_.in(k[k.length - 1],[' ','#','|'])) { k = '|' + k + '|' } else if (arry && /\ \ /.test(k)) { k = '|' + k + '|' }; return k }; 
    var pretty = function (o, ind, seen) { var k, kl, l, v, mk = 4; if (Object.keys(o).length > 1) { for (k in o) { if (Object.hasOwn(o,k)) { kl = parseInt(Math.ceil((k.length + 2) / 4) * 4); mk = Math.max(mk,kl); if (mk > 32) { mk = 32; break } } } }; l = []; var keyValue = function (k, v) { var i, ks, s, vs; s = ind; k = esc(k,true); if (k.indexOf('  ') > 0 && k[0] !== '|') { k = '|'+k+'|' } else if (k[0] !== '|' && k[k.length - 1] === '|') { k = '|' + k } else if (k[0] === '|' && k[k.length - 1] !== '|') { k += '|' }; ks = pad(k,Math.max(mk,k.length + 2)); i = pad(ind + '    ',mk); s += ks; vs = toStr(v,i,false,seen); if (vs[0] === '\\n') { while (s[s.length - 1] === ' ') { s = s.substr(0,s.length - 1) } }; s += vs; while (s[s.length - 1] === ' ') { s = s.substr(0,s.length - 1) }; return s }; for (k in o) { if (Object.hasOwn(o,k)) { l.push(keyValue(k,o[k])) } }; return l.join('\\n') }; 
    var toStr = function (o, ind = '', arry = false, seen = []) { var s, t, v; if (!(o != null)) { if (o === null) { return 'null' }; if (o === undefined) { return 'undefined' }; return '<?>' }; switch (t = typeof(o)) { case 'string': {return esc(o,arry)}; case 'object': { if (_k_.in(o,seen)) { return '<v>' }; seen.push(o); if ((o.constructor != null ? o.constructor.name : undefined) === 'Array') { s = ind !== '' && arry && '.' || ''; if (o.length && ind !== '') { s += '\\n' }; s += (function () { var result = []; var list = _k_.list(o); for (var li = 0; li < list.length; li++)  { v = list[li];result.push(ind + toStr(v,ind + '    ',true,seen))  } return result }).bind(this)().join('\\n') } else if ((o.constructor != null ? o.constructor.name : undefined) === 'RegExp') { return o.source } else { s = (arry && '.\\n') || ((ind !== '') && '\\n' || ''); s += pretty(o,ind,seen) }; return s } default: return String(o) }; return '<???>' }; 
    return toStr(obj);
}`}
        if (this.hint._k_.eql)
        {
            this.hint._k_.isStr = true
            this.hint._k_.list = true
            this.hint._k_.empty = true
        }
        if (this.hint._k_.noon)
        {
            this.hint._k_.in = true
            this.hint._k_.list = true
        }
        if (this.hint._k_.trim)
        {
            this.hint._k_.ltrim = true
            this.hint._k_.rtrim = true
        }
        if (this.hint._k_.clamp)
        {
            this.hint._k_.isNum = true
        }
        if (this.hint._k_.ltrim)
        {
            this.hint._k_.in = true
        }
        if (this.hint._k_.rtrim)
        {
            this.hint._k_.in = true
        }
        if (this.hint._k_.dbg)
        {
            this.hint._k_.noon = true
        }
        hr = (function (o) {
            var r = _k_.each_r(o)
            for (var k in o)
            {   
                var m = (function (k, v)
            {
                if (kf[k])
                {
                    return [k,`${k}: ${kf[k]}`]
                }
            })(k, o[k])
                if (m != null && m[0] != null)
                {
                    r[m[0]] = m[1]
                }
            }
            return typeof o == 'string' ? r.join('') : r
        })(this.hint._k_)
        ks = Object.values(hr).join(', ')
        ps = ''
        if (this.hint._k_.k)
        {
            var list = _k_.list(kolorNames)
            for (var _b_ = 0; _b_ < list.length; _b_++)
            {
                c = list[_b_]
                for (i = 1; i <= 8; i++)
                {
                    u = c.toUpperCase()
                    if (this.hint._k_[c + i] || this.hint._k_[u + c + (9 - i)])
                    {
                        ps += ';_k_.' + c + i + '=' + `_k_.k.F256(_k_.k.${c}(${i}))`
                    }
                    if (this.hint._k_[u + i] || this.hint._k_[u + c + i])
                    {
                        ps += ';_k_.' + u + i + '=' + `_k_.k.B256(_k_.k.${u}(${i}))`
                    }
                    if (this.hint._k_[u + c + i])
                    {
                        ps += ';_k_.' + u + c + i + '=' + `s=>_k_.${u}${i}(_k_.${c}${9 - i}(s))`
                    }
                }
            }
        }
        ht = `var _k_ = {${ks}}${ps}\n\n`
        s = s.replace("var _k_\n\n",ht)
        return s
    }

    Renderer.prototype["nodes"] = function (nodes, sep = ',', tl)
    {
        var a, i, s, stripped

        if (!(nodes != null))
        {
            if (this.debug)
            {
                console.log('no nodes?!?',this.stack,this.sheap)
            }
            if (this.debug)
            {
                print.ast('no nodes',this.ast)
            }
            return ''
        }
        s = ''
        for (i = 0; i < nodes.length; i++)
        {
            a = this.atom(nodes[i])
            if (sep[0] === '\n')
            {
                stripped = kstr.lstrip(a)
                if (_k_.in(stripped[0],'(['))
                {
                    a = ';' + a
                }
                else if (stripped.startsWith('function'))
                {
                    a = `(${a})`
                }
            }
            a += i < nodes.length - 1 ? sep : ''
            s += a
        }
        return s
    }

    Renderer.prototype["node"] = function (exp)
    {
        var a, k, s, v

        if (!exp)
        {
            return ''
        }
        if ((exp.type != null) && (exp.text != null))
        {
            return this.mark(this.token(exp),exp)
        }
        if (exp instanceof Array)
        {
            return (function () { var r_a_ = []; var list = _k_.list(exp); for (var _b_ = 0; _b_ < list.length; _b_++)  { a = list[_b_];r_a_.push(this.node(a))  } return r_a_ }).bind(this)().join(';\n')
        }
        s = ''
        for (k in exp)
        {
            v = exp[k]
            if (_k_.isFunc(this[k]))
            {
                s += this[k](v)
            }
            else
            {
                if (this.debug)
                {
                    console.log(_k_.R4(`renderer.node unhandled key ${k} in exp`),exp)
                }
            }
        }
        return s
    }

    Renderer.prototype["atom"] = function (exp)
    {
        return this.fixAsserts(this.node(exp))
    }

    Renderer.prototype["qmrkop"] = function (p)
    {
        var lhs, vn

        if (p.lhs.type === 'var' || !p.qmrk)
        {
            lhs = this.atom(p.lhs)
            return `(${lhs} != null ? ${lhs} : ${this.atom(p.rhs)})`
        }
        else
        {
            vn = this.lineVar(p.qmrk)
            return `((${vn}=${this.atom(p.lhs)}) != null ? ${vn} : ${this.atom(p.rhs)})`
        }
    }

    Renderer.prototype["qmrkcolon"] = function (p)
    {
        return `(${this.atom(p.lhs)} ? ${this.atom(p.mid)} : ${this.atom(p.rhs)})`
    }

    Renderer.prototype["pureChain"] = function (n)
    {
        if (!n || n.type)
        {
            return true
        }
        if (n.prop)
        {
            return this.pureChain(n.prop.obj)
        }
        if (n.index)
        {
            return this.pureChain(n.index.idxee)
        }
        if (n.assert)
        {
            return this.pureChain(n.assert.obj)
        }
        if (n.parens)
        {
            return n.parens.exps.length === 1 && this.pureChain(n.parens.exps[0])
        }
        return false
    }

    Renderer.prototype["assert"] = function (p)
    {
        var key

        if (p.obj.type !== 'var' && !p.obj.index)
        {
            key = `${p.qmrk.line}_${p.qmrk.col}`
            if (this.pureChain(p.obj))
            {
                this.pureAsserts[key] = true
            }
            return '▾' + this.node(p.obj) + `▸${key}◂`
        }
        else
        {
            return '▾' + this.node(p.obj) + `▸${0}_${0}◂`
        }
    }

    Renderer.prototype["fixAsserts"] = function (s)
    {
        var i, l, mtch, n, once, rhs, splt, t

        if (!(s != null) || s.length === 0)
        {
            return ''
        }
        if (_k_.in(s,['▾',"'▾'",'"▾"']))
        {
            return s
        }
        while (s[0] === '▾')
        {
            s = s.slice(1)
        }
        if (/(?<!['"\[])[▾]/.test(s))
        {
            i = s.indexOf('▾')
            if ((n = s.indexOf('\n',i)) > i)
            {
                return s.slice(0, typeof i === 'number' ? i : -1) + this.fixAsserts(s.slice(i + 1, typeof n === 'number' ? n : -1)) + this.fixAsserts(s.slice(n))
            }
            else
            {
                return s.slice(0, typeof i === 'number' ? i : -1) + this.fixAsserts(s.slice(i + 1))
            }
        }
        splt = s.split(/▸\d+_\d+◂/)
        mtch = s.match(/▸\d+_\d+◂/g)
        if (splt.length > 1)
        {
            mtch = mtch.map(function (m)
            {
                return `_${m.slice(1, -1)}_`
            })
            if (splt.slice(-1)[0] === '')
            {
                if (splt.length > 2)
                {
                    splt.pop()
                    mtch.pop()
                    t = splt.shift()
                    while (splt.length)
                    {
                        t += '▸' + mtch.shift().slice(1, -1) + '◂'
                        t += splt.shift()
                    }
                    t = this.fixAsserts(t)
                }
                else
                {
                    t = splt[0]
                }
                return `(${t} != null)`
            }
            s = ''
            once = null
            for (i = 0; i < mtch.length; i++)
            {
                if (mtch.length > 1)
                {
                    if (splt[i + 1][0] === '(')
                    {
                        mtch[i] = "_0_0_"
                    }
                    rhs = i ? (mtch[i - 1] !== "_0_0_" ? mtch[i - 1] : l) + splt[i] : splt[0]
                    if (mtch[i] !== "_0_0_")
                    {
                        l = `(${mtch[i]}=${rhs})`
                    }
                    else
                    {
                        l = rhs
                    }
                }
                else if (mtch[0] !== "_0_0_" && !this.pureAsserts[mtch[0].slice(1, -1)])
                {
                    once = mtch[0]
                    l = `(${once}=${splt[0]})`
                }
                else
                {
                    l = splt[0]
                }
                if (splt[i + 1][0] === '(')
                {
                    s += `typeof ${l} === \"function\" ? `
                }
                else
                {
                    s += `${l} != null ? `
                }
            }
            if (mtch.length > 1)
            {
                if (mtch.slice(-1)[0] !== "_0_0_")
                {
                    s += mtch.slice(-1)[0] + splt.slice(-1)[0]
                }
                else
                {
                    s += l + splt.slice(-1)[0]
                }
            }
            else if (once)
            {
                s += once + splt[1]
            }
            else
            {
                s += splt[0] + splt[1]
            }
            for (i = 0; i < mtch.length; i++)
            {
                s += " : undefined"
            }
            s = `(${s})`
        }
        return s
    }

    Renderer.prototype["use"] = function (n)
    {
        var it, item, m, mod, name, nm, path, s

        s = ''
        path = (function (m, text)
        {
            return this.mark(text,((m.base ? m.base : m)))
        }).bind(this)
        if (!_k_.empty(n.items))
        {
            if (n.toUse.length > 1)
            {
                console.error('items for multiple modules?!')
            }
            m = n.toUse[0]
            mod = m.text
            if (!mod)
            {
                return s
            }
            name = slash.name(mod)
            s += 'import ' + this.mark(name,m)
            if (mod[0] === '.')
            {
                s += " from \"" + path(m,slash.swapExt(mod,'js')) + "\"\n"
            }
            else
            {
                s += " from \"" + path(m,mod) + "\"\n"
            }
            var list = _k_.list(n.items)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                item = list[_a_]
                it = item.text
                s += "let " + this.mark(it,item) + ` = ${name}.${it}\n`
            }
        }
        else if (!_k_.empty(n.name))
        {
            if (n.toUse.length > 1)
            {
                console.error('named import for multiple modules?!')
            }
            m = n.toUse[0]
            mod = m.text
            if (!mod)
            {
                return s
            }
            name = slash.name(mod)
            nm = n.name.text
            s += 'import ' + this.mark(nm,n.name)
            if (mod[0] === '.')
            {
                s += " from \"" + path(m,slash.swapExt(mod,'js')) + "\"\n"
            }
            else
            {
                s += " from \"" + path(m,mod) + "\"\n"
            }
        }
        else
        {
            var list1 = _k_.list(n.toUse)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                m = list1[_b_]
                mod = m.text
                if (!mod)
                {
                    continue
                }
                name = slash.name(mod)
                s += 'import ' + this.mark(name,m)
                if (mod[0] === '.')
                {
                    s += " from \"" + path(m,slash.swapExt(mod,'js')) + "\"\n"
                }
                else
                {
                    s += " from \"" + path(m,mod) + "\"\n"
                }
            }
        }
        return s
    }

    Renderer.prototype["import"] = function (n)
    {
        var s

        s = ''
        s += 'import '
        s += this.nodes(n.args,' ')
        return s
    }

    Renderer.prototype["export"] = function (n)
    {
        var a, s

        s = ''
        s += 'export '
        if (_k_.isArr(n.args))
        {
            if (n.args[0].object)
            {
                a = this.object(n.args[0].object,',\n',true)
            }
            else
            {
                a = this.node(n.args[0])
            }
            if (a[0] === "{")
            {
                s += 'default ' + a
            }
            else
            {
                s += '{ ' + a + ' };'
            }
        }
        else
        {
            s += 'default ' + this.node(n.args)
            s += ';'
        }
        return s
    }

    Renderer.prototype["dirFile"] = function (n)
    {
        var name, s, _456_22_

        name = ((_456_22_=n.text) != null ? _456_22_ : n)
        s = ''
        if (name === 'dir')
        {
            this.hint._k_.dir = true
            s = "_k_.dir()"
        }
        if (name === 'file')
        {
            this.hint._k_.file = true
            s = "_k_.file()"
        }
        return this.mark(s,n)
    }

    Renderer.prototype["main"] = function (n)
    {
        var idt, s

        idt = _k_.rpad(4)
        s = this.mark('if',n.token) + ' (((globalThis.process != null ? globalThis.process.argv : undefined) != null) && import.meta.filename === process.argv[1])'
        s += '\n{\n'
        s += idt + this.nodes(n.exps,'\n' + idt)
        s += '\n}'
        return s
    }

    Renderer.prototype["class"] = function (n)
    {
        var b, bind, bn, con, e, mi, mthds, s, superCall, _501_50_

        s = ''
        s += this.mark('class',n.keyword) + ' ' + this.mark(n.name.text,n.name)
        if (n.extends)
        {
            s += " extends " + n.extends.map((function (e)
            {
                return this.node(e)
            }).bind(this)).join(', ')
        }
        s += '\n{'
        mthds = n.body
        if ((mthds != null ? mthds.length : undefined))
        {
            ;[con,bind] = this.prepareMethods(mthds)
            if (bind.length)
            {
                var list = _k_.list(con.keyval.val.func.body.exps)
                for (var _a_ = 0; _a_ < list.length; _a_++)
                {
                    e = list[_a_]
                    if ((e.call != null ? e.call.callee.text : undefined) === 'super')
                    {
                        superCall = con.keyval.val.func.body.exps.splice(con.keyval.val.func.body.exps.indexOf(e),1)[0]
                        break
                    }
                }
                var list1 = _k_.list(bind)
                for (var _b_ = 0; _b_ < list1.length; _b_++)
                {
                    b = list1[_b_]
                    bn = b.keyval.val.func.name.text
                    con.keyval.val.func.body.exps = ((_501_50_=con.keyval.val.func.body.exps) != null ? _501_50_ : [])
                    con.keyval.val.func.body.exps.unshift({type:'code',text:`this.${bn} = this.${bn}.bind(this)`})
                }
                if (superCall)
                {
                    con.keyval.val.func.body.exps.unshift(superCall)
                }
            }
            this.indent = '    '
            for (mi = 0; mi < mthds.length; mi++)
            {
                if (mi)
                {
                    s += '\n'
                }
                s += this.mthd(mthds[mi])
            }
            s += '\n'
            this.indent = ''
        }
        s += '}\n'
        return s
    }

    Renderer.prototype["super"] = function (p)
    {
        if (this.mthdName)
        {
            if (this.mthdName === 'constructor')
            {
                return `${p.callee.text}(${this.nodes(p.args,',')})`
            }
            else
            {
                return `${p.callee.text}.${this.mthdName}(${this.nodes(p.args,',')})`
            }
        }
        else if (this.fncnName && this.fncsName)
        {
            return `${this.fncnName}.__super__.${this.fncsName}.call(this${(!_k_.empty(p.args) ? (',' + this.nodes(p.args,',')) : '')})`
        }
    }

    Renderer.prototype["mthd"] = function (n)
    {
        var key, member, memberTok, s

        if (n.keyval)
        {
            s = '\n'
            if ((n.keyval.val.func != null))
            {
                this.mthdName = n.keyval.val.func.name.text
                s += this.indent + this.func(n.keyval.val.func)
                delete this.mthdName
            }
            else
            {
                if (n.keyval.key.text.startsWith('@'))
                {
                    key = n.keyval.key
                    member = key.text.slice(1)
                    memberTok = {type:'var',text:member,line:key.line,col:key.col + 1}
                    s += this.indent + this.mark('static',key) + ' ' + this.mark(member,memberTok) + ' = ' + this.node(n.keyval.val)
                }
                else
                {
                    if (this.debug)
                    {
                        console.log('what is this?',n)
                    }
                }
            }
        }
        return s
    }

    Renderer.prototype["function"] = function (n)
    {
        var b, bind, bn, callsSuper, con, e, mi, mthds, s, _576_54_, _582_50_

        this.fncnName = n.name.text
        s = '\n'
        s += `${this.mark(this.fncnName,n.name)} = (`
        s += this.mark('function',n.keyword)
        s += " ()\n"
        s += '{\n'
        if (n.extends)
        {
            var list = _k_.list(n.extends)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                e = list[_a_]
                this.hint._k_.extend = true
                s += `    _k_.extend(${n.name.text}, ${this.node(e)})`
            }
            s += '\n'
        }
        mthds = n.body
        if ((mthds != null ? mthds.length : undefined))
        {
            ;[con,bind] = this.prepareMethods(mthds)
            if (con)
            {
                if (bind.length)
                {
                    var list1 = _k_.list(bind)
                    for (var _b_ = 0; _b_ < list1.length; _b_++)
                    {
                        b = list1[_b_]
                        bn = b.keyval.val.func.name.text
                        con.keyval.val.func.body.exps = ((_576_54_=con.keyval.val.func.body.exps) != null ? _576_54_ : [])
                        con.keyval.val.func.body.exps.unshift({type:'code',text:`this[\"${bn}\"] = this[\"${bn}\"].bind(this)`})
                    }
                }
                if (n.extends)
                {
                    con.keyval.val.func.body.exps = ((_582_50_=con.keyval.val.func.body.exps) != null ? _582_50_ : [])
                    var list2 = _k_.list(con.keyval.val.func.body.exps)
                    for (var _c_ = 0; _c_ < list2.length; _c_++)
                    {
                        e = list2[_c_]
                        if (e.call && e.call.callee.text === 'super')
                        {
                            callsSuper = true
                            break
                        }
                    }
                    if (!callsSuper)
                    {
                        con.keyval.val.func.body.exps.push({type:'code',text:`return ${this.fncnName}.__super__.constructor.apply(this, arguments)`})
                    }
                }
            }
            this.indent = '    '
            for (mi = 0; mi < mthds.length; mi++)
            {
                s += this.funcs(mthds[mi],n.name.text)
                s += '\n'
            }
            this.indent = ''
        }
        delete this.fncnName
        s += `    return ${this.mark(n.name.text,n.name)}\n`
        s += '})()\n'
        return s
    }

    Renderer.prototype["funcs"] = function (n, className)
    {
        var at, f, key, member, memberTok, name, s, _607_23_, _607_28_, _627_23_, _627_28_, _627_34_

        s = ''
        if (f = ((_607_23_=n.keyval) != null ? (_607_28_=_607_23_.val) != null ? _607_28_.func : undefined : undefined))
        {
            if (f.name.text === 'constructor')
            {
                this.fncsName = 'constructor'
                name = 'function ' + className
                at = name.lastIndexOf(className)
                name = name.slice(0, typeof at === 'number' ? at : -1) + this.mark(className,f.name) + name.slice((at + className.length))
                s = this.indent + this.func(f,name)
                s += '\n'
            }
            else if (f.name.text.startsWith('static'))
            {
                this.fncsName = f.name.text.slice(7)
                s = this.indent + this.func(f,`${this.mark(className,f.name)}[\"${this.fncsName}\"] = function`)
                s += '\n'
            }
            else
            {
                this.fncsName = f.name.text
                s = this.indent + this.func(f,`${className}.prototype[\"${this.fncsName}\"] = function`)
                s += '\n'
            }
            delete this.fncsName
        }
        else
        {
            if (((_627_23_=n.keyval) != null ? (_627_28_=_627_23_.key) != null ? (_627_34_=_627_28_.text) != null ? _627_34_[0] : undefined : undefined : undefined) === '@')
            {
                key = n.keyval.key
                member = key.text.slice(1)
                memberTok = {type:'var',text:member,line:key.line,col:key.col + 1}
                s = this.indent + this.mark(className,key) + "[\"" + this.mark(member,memberTok) + "\"] = " + this.node(n.keyval.val)
            }
        }
        return s
    }

    Renderer.prototype["prepareMethods"] = function (mthds)
    {
        var ast, bind, con, m, name

        bind = []
        var list = _k_.list(mthds)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            m = list[_a_]
            if (!m.keyval)
            {
                if (this.debug)
                {
                    print.ast('not a method?',m)
                }
                if (this.debug)
                {
                    print.ast('not a method?',mthds)
                }
                continue
            }
            if (!m.keyval.val.func)
            {
                continue
            }
            name = m.keyval.val.func.name.text
            if (_k_.in(name,['@','constructor']))
            {
                if (con)
                {
                    console.error('more than one constructor?')
                }
                m.keyval.val.func.name.text = 'constructor'
                con = m
            }
            else if ((name != null ? name.startsWith('@') : undefined))
            {
                m.keyval.val.func.name.text = 'static ' + name.slice(1)
            }
            else if (_k_.in((m.keyval.val.func != null ? m.keyval.val.func.arrow.text : undefined),['=>','◯=>']))
            {
                bind.push(m)
            }
        }
        if ((bind.length || this.fncnName) && !con)
        {
            ast = this.kode.ast("constructor: ->")
            con = ast.exps[0].object.keyvals[0]
            con.keyval.val.func.name = {type:'name',text:'constructor'}
            mthds.unshift(con)
        }
        return [con,bind]
    }

    Renderer.prototype["func"] = function (n, name)
    {
        var args, at, gi, mark, member, memberTok, s, str, t, ths, vs, _669_29_, _700_21_, _700_29_, _716_22_, _716_32_

        if (!n)
        {
            return ''
        }
        gi = this.ind()
        name = (name != null ? name : ((_669_29_=(n.name != null ? n.name.text : undefined)) != null ? _669_29_ : 'function'))
        if (n.arrow.text[0] === '◯')
        {
            if (name.indexOf('function') >= 0)
            {
                name = name.replace('function','async function')
            }
            else if (name.indexOf('static') >= 0)
            {
                name = name.replace('static','static async')
            }
            else
            {
                name = 'async ' + name
            }
        }
        if ((n.name != null ? n.name.text : undefined) && !_k_.empty(n.name.line))
        {
            mark = n.name.text
            if (mark.startsWith('static '))
            {
                member = mark.slice(7)
                at = name.lastIndexOf(member)
                if (at >= 0)
                {
                    memberTok = {type:'var',text:member,line:n.name.line,col:n.name.col + 1}
                    name = name.slice(0, typeof at === 'number' ? at : -1) + this.mark(member,memberTok) + name.slice((at + member.length))
                }
                at = name.lastIndexOf('static')
                if (at >= 0)
                {
                    name = name.slice(0, typeof at === 'number' ? at : -1) + this.mark('static',n.name) + name.slice((at + 6))
                }
            }
            else
            {
                at = name.lastIndexOf(mark)
                if (at >= 0)
                {
                    name = name.slice(0, typeof at === 'number' ? at : -1) + this.mark(mark,n.name) + name.slice((at + mark.length))
                }
            }
        }
        s = name
        s += ' ('
        args = ((_700_21_=n.args) != null ? (_700_29_=_700_21_.parens) != null ? _700_29_.exps : undefined : undefined)
        if (args)
        {
            ;[str,ths] = this.args(args)
            s += str
        }
        s += ')\n'
        s += gi + '{'
        this.varstack.push(n.body.vars)
        if (!_k_.empty(ths))
        {
            s += '\n'
            var list = _k_.list(ths)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                t = list[_a_]
                s += this.indent + t + '\n'
            }
            s += gi
        }
        if (((_716_22_=n.body.exps) != null ? _716_22_[0] != null ? (_716_32_=_716_22_[0].call) != null ? _716_32_.callee.text : undefined : undefined : undefined) === 'super')
        {
            s += '\n'
            s += this.indent + this.node(n.body.exps.shift())
            s += '\n' + gi
        }
        if (!_k_.empty(n.body.vars))
        {
            s += '\n'
            vs = this.sortVars(n.body.vars)
            s += this.indent + `var ${vs}\n`
        }
        if (!_k_.empty(n.body.exps))
        {
            s += '\n'
            s += this.indent + this.nodes(n.body.exps,'\n' + this.indent)
            s += '\n' + gi
        }
        s += '}'
        this.varstack.pop()
        this.ded()
        if (n.arrow.text === '=>' && !n.name)
        {
            s = `(${s}).bind(this)`
        }
        return s
    }

    Renderer.prototype["args"] = function (args)
    {
        var a, str, ths, used

        ths = []
        used = {}
        if (args.length > 1 && args.slice(-1)[0].text === '...' && args.slice(-2,-1)[0].type === 'var')
        {
            args.pop()
            args.slice(-1)[0].text = '...' + args.slice(-1)[0].text
        }
        var list = _k_.list(args)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            a = list[_a_]
            if (a.text)
            {
                used[a.text] = a.text
            }
        }
        args = args.map((function (a)
        {
            var i, l, lThis, prop, t, thisThis, thisTok, tok, txt, _758_26_, _758_39_, _758_44_, _766_34_, _781_64_

            prop = ((_758_26_=a.prop) != null ? _758_26_ : ((_758_39_=a.operation) != null ? (_758_44_=_758_39_.lhs) != null ? _758_44_.prop : undefined : undefined))
            tok = a
            if (!tok.type && a.obj)
            {
                tok = a.obj
            }
            if (!tok.type && (prop != null ? prop.obj : undefined))
            {
                tok = prop.obj.type === 'this' ? prop.prop : prop.obj
            }
            if (!tok.type && (a.operation != null ? a.operation.lhs : undefined))
            {
                tok = a.operation.lhs
            }
            thisTok = (prop != null ? (_766_34_=prop.obj) != null ? _766_34_.type : undefined : undefined) === 'this' ? prop.obj : null
            thisThis = thisTok && !_k_.empty(thisTok.line) ? this.mark('this',thisTok) : 'this'
            t = this.plain(this.node(a))
            if ((t != null ? t.startsWith('this.') : undefined))
            {
                l = _k_.trim(t.split('=')[0])
                lThis = thisTok ? thisThis + l.slice(4) : l
                txt = l.slice(5)
                if (used[txt])
                {
                    for (i = 1; i <= 100; i++)
                    {
                        if (!used[txt + i])
                        {
                            ths.push(`${thisThis}.${txt} = ${txt + i}`)
                            txt += i
                            used[txt] = txt
                            return this.mark(`${txt}` + (((_781_64_=t.split('=')[1]) != null ? _781_64_ : '')),tok)
                        }
                    }
                }
                else
                {
                    ths.push(`${lThis} = ${txt}`)
                }
                return this.mark(t.slice(5),tok)
            }
            return this.node(a)
        }).bind(this))
        str = args.join(', ')
        return [str,ths]
    }

    Renderer.prototype["return"] = function (n)
    {
        var s

        s = 'return ' + this.node(n.val)
        return _k_.trim(s)
    }

    Renderer.prototype["await"] = function (n)
    {
        var s

        s = 'await ' + this.node(n.exp)
        return _k_.trim(s)
    }

    Renderer.prototype["call"] = function (p)
    {
        var callee, cond, msg, name

        if (_k_.in(p.callee.text,['log','warn','error']))
        {
            p.callee.text = `console.${p.callee.text}`
        }
        callee = this.node(p.callee)
        name = this.plain(callee)
        if (p.args)
        {
            if (name.length === 2 && /[1-8]/.test(name[1]) && _k_.in(name[0].toLowerCase(),kolorNames))
            {
                this.hint._k_.k = true
                this.hint._k_[name] = true
                return this.mark(`_k_.${name}`,p.callee) + `(${this.nodes(p.args,',')})`
            }
            if (name.length === 3 && /[1-8]/.test(name[2]) && _k_.in(name[0].toLowerCase(),kolorNames) && _k_.in(name[1],kolorNames))
            {
                this.hint._k_.k = true
                this.hint._k_[name] = true
                return this.mark(`_k_.${name}`,p.callee) + `(${this.nodes(p.args,',')})`
            }
            switch (name)
            {
                case 'throw':
                case 'new':
                    return `${callee} ${this.nodes(p.args,',')}`

                case 'int':
                    return `parseInt(${this.nodes(p.args,',')})`

                case 'float':
                    return `parseFloat(${this.nodes(p.args,',')})`

                case 'floor':
                    return `Math.floor(${this.atom(p.args[0])})`

                case 'ceil':
                    return `Math.ceil(${this.atom(p.args[0])})`

                case 'round':
                    return `Math.round(${this.atom(p.args[0])})`

                case 'abs':
                    return `Math.abs(${this.atom(p.args[0])})`

                case 'random':
                    return `Math.random(${this.atom(p.args[0])})`

                case 'super':
                    return this.super(p)

                case 'dbg':
                    this.hint._k_.dbg = true
                    if (_k_.in((p.args[0] != null ? p.args[0].type : undefined),['var']) || (p.args[0] != null ? p.args[0].prop : undefined) || (p.args[0] != null ? p.args[0].call : undefined))
                    {
                        msg = '"'
                        msg += this.node(p.args[0])
                        msg += '"'
                    }
                    else
                    {
                        msg = 'null'
                    }
                    return `_k_.dbg(${'\"' + (this.where || '???') + '\"'}, ${p.callee.line}, ${p.callee.col}, ${msg}, ${this.nodes(p.args,',')})`

                case 'clamp':
                case 'min':
                case 'max':
                case 'lpad':
                case 'rpad':
                case 'trim':
                case 'ltrim':
                case 'rtrim':
                    this.hint._k_[name] = true
                    return `_k_.${name}(${this.nodes(p.args,',')})`

                case '▴':
                    this.hint._k_.assert = true
                    if (_k_.in((p.args[0] != null ? p.args[0].type : undefined),['single','double','triple']))
                    {
                        msg = p.args.shift().text
                    }
                    else if (p.args.length > 1 && _k_.in((p.args.slice(-1)[0] != null ? p.args.slice(-1)[0].type : undefined),['single','double','triple']))
                    {
                        msg = p.args.pop().text
                    }
                    else
                    {
                        msg = '"assert failed!"'
                    }
                    cond = this.nodes(p.args,',').replace(/[\\"\n]/g,function (c)
                    {
                        if (c === '\n')
                        {
                            return '\\n'
                        }
                        else
                        {
                            return '\\' + c
                        }
                    })
                    msg += ' + " ' + cond + '"'
                    return `_k_.assert(${'\"' + (this.where || '???') + '\"'}, ${p.callee.line}, ${p.callee.col}, ${msg}, ${this.nodes(p.args,',')})`

                default:
                    return `${callee}(${this.nodes(p.args,',')})`
            }

        }
        else
        {
            return `${callee}()`
        }
    }

    Renderer.prototype["prof"] = function (p)
    {
        var id

        id = p.id.replace(/[\\']/g,function (c)
        {
            return '\\' + c
        })
        if (_k_.in(p.text,['●','●▸']))
        {
            this.hint._k_.profile = true
            this.hint._k_.profilend = true
            return `_k_.profile('${id}')`
        }
        else if (p.text === '●▪')
        {
            this.hint._k_.profilend = true
            return `_k_.profilend('${id}')`
        }
    }

    Renderer.prototype["if"] = function (n)
    {
        var elif, flc, gi, llc, s

        flc = firstLineCol(n)
        llc = lastLineCol(n)
        if ((flc.line === llc.line && n.else && !n.returns) || n.inline)
        {
            return this.ifInline(n)
        }
        gi = this.ind()
        s = ''
        s += `if (${this.atom(n.cond)})\n`
        s += gi + "{\n"
        if (!_k_.empty(n.then))
        {
            s += this.indent + this.nodes(n.then,'\n' + this.indent) + '\n'
        }
        s += gi + "}"
        var list = _k_.list(n.elifs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            elif = list[_a_]
            s += '\n'
            s += gi + `else if (${this.atom(elif.elif.cond)})\n`
            s += gi + "{\n"
            if (!_k_.empty(elif.elif.then))
            {
                s += this.indent + this.nodes(elif.elif.then,'\n' + this.indent) + '\n'
            }
            s += gi + "}"
        }
        if (n.else)
        {
            s += '\n'
            s += gi + 'else\n'
            s += gi + "{\n"
            if (!_k_.empty(n.else))
            {
                s += this.indent + this.nodes(n.else,'\n' + this.indent) + '\n'
            }
            s += gi + "}"
        }
        this.ded()
        return s
    }

    Renderer.prototype["ifInline"] = function (n, dontClose)
    {
        var e, s

        s = ''
        s += `${this.atom(n.cond)} ? `
        if ((n.then != null ? n.then.length : undefined))
        {
            s += (function () { var r_a_ = []; var list = _k_.list(n.then); for (var _b_ = 0; _b_ < list.length; _b_++)  { e = list[_b_];r_a_.push(this.atom(e))  } return r_a_ }).bind(this)().join(', ')
        }
        if (n.elifs)
        {
            var list1 = _k_.list(n.elifs)
            for (var _c_ = 0; _c_ < list1.length; _c_++)
            {
                e = list1[_c_]
                s += ' : '
                s += this.ifInline(e.elif,true)
            }
        }
        if (n.else)
        {
            s += ' : '
            if (n.else.length === 1)
            {
                s += this.atom(n.else[0])
            }
            else
            {
                s += '(' + (function () { var r_d_ = []; var list2 = _k_.list(n.else); for (var _e_ = 0; _e_ < list2.length; _e_++)  { e = list2[_e_];r_d_.push(this.atom(e))  } return r_d_ }).bind(this)().join(', ') + ')'
            }
        }
        else if (!dontClose)
        {
            s += ' : undefined'
        }
        return s
    }

    Renderer.prototype["each"] = function (n)
    {
        var fnc, i, numArgs, rv, _941_23_, _941_29_, _941_35_, _941_43_, _941_49_, _986_20_, _986_26_, _986_32_, _986_38_

        numArgs = ((_941_23_=n.fnc) != null ? (_941_29_=_941_23_.func) != null ? (_941_35_=_941_29_.args) != null ? (_941_43_=_941_35_.parens) != null ? (_941_49_=_941_43_.exps) != null ? _941_49_.length : undefined : undefined : undefined : undefined : undefined)
        rv = 'r' + this.makeVar(n.each)
        i = this.indent
        if (numArgs === 1)
        {
            this.hint._k_.each_r = true
            this.ind()
            fnc = this.node(n.fnc)
            this.ded()
            return `${i}(function (o) {
${i}    var ${rv} = _k_.each_r(o)
${i}    for (var k in o)
${i}    {   
${i}        var m = (${fnc})(o[k])
${i}        if (m != null)
${i}        {
${i}            ${rv}[k] = m
${i}        }
${i}    }
${i}    return typeof o == 'string' ? ${rv}.join('') : ${rv}
${i}})(${this.node(n.lhs)})`
        }
        else if (numArgs)
        {
            this.hint._k_.each_r = true
            this.ind()
            fnc = this.node(n.fnc)
            this.ded()
            return `${i}(function (o) {
${i}    var r = _k_.each_r(o)
${i}    for (var k in o)
${i}    {   
${i}        var m = (${fnc})(k, o[k])
${i}        if (m != null && m[0] != null)
${i}        {
${i}            r[m[0]] = m[1]
${i}        }
${i}    }
${i}    return typeof o == 'string' ? r.join('') : r
${i}})(${this.node(n.lhs)})`
        }
        else
        {
            if (((_986_20_=n.fnc) != null ? (_986_26_=_986_20_.func) != null ? (_986_32_=_986_26_.body) != null ? (_986_38_=_986_32_.exps) != null ? _986_38_.length : undefined : undefined : undefined : undefined) > 0)
            {
                this.hint._k_.each_r = true
                this.ind()
                fnc = this.node(n.fnc)
                this.ded()
                return `${i}(function (o) {
${i}    var r = _k_.each_r(o)
${i}    for (var k in o)
${i}    {   
${i}        var m = (${fnc})(o[k])
${i}        if (m != null)
${i}        {
${i}            r[k] = m
${i}        }
${i}    }
${i}    return typeof o == 'string' ? r.join('') : r
${i}})(${this.node(n.lhs)})
    `
            }
            else
            {
                return `${i}(function (o) { return Array.isArray(o) ? [] : typeof o == 'string' ? '' : {} })(${this.node(n.lhs)})`
            }
        }
    }

    Renderer.prototype["for"] = function (n)
    {
        if (!n.then)
        {
            this.verb('for expected then',n)
        }
        switch (n.inof.text)
        {
            case 'in':
                return this.for_in(n)

            case 'of':
                return this.for_of(n)

        }

    }

    Renderer.prototype["for_in"] = function (n, varPrefix = '', lastPrefix = '', lastPostfix = '', lineBreak)
    {
        var e, eb, g2, gi, iterVar, j, list, listVar, nl, postfix, prefix, s, v, _1027_27_

        if (!n.list.qmrkop && !n.list.array && !n.list.slice)
        {
            this.hint._k_.list = true
            list = `_k_.list(${this.atom(n.list)})`
        }
        else
        {
            if (((_1027_27_=n.list.array) != null ? _1027_27_.items[0] != null ? _1027_27_.items[0].slice : undefined : undefined) || n.list.slice)
            {
                return this.for_in_range(n,varPrefix,lastPrefix,lastPostfix,lineBreak)
            }
            list = this.node(n.list)
        }
        if (!list || list === 'undefined')
        {
            if (this.debug)
            {
                print.noon('no list for',n.list)
            }
            if (this.debug)
            {
                print.ast('no list for',n.list)
            }
        }
        gi = lineBreak || this.ind()
        nl = lineBreak || '\n'
        eb = lineBreak && ';' || '\n'
        g2 = lineBreak ? '' : this.indent
        listVar = this.freshVar('list')
        iterVar = this.makeVar(n.inof)
        s = ''
        s += `var ${listVar} = ${list}` + eb
        if (n.vals.text)
        {
            s += gi + `for (var ${iterVar} = 0; ${iterVar} < ${listVar}.length; ${iterVar}++)` + nl
            s += gi + "{" + nl
            s += g2 + `${this.mark(n.vals.text,n.vals)} = ${listVar}[${iterVar}]` + eb
        }
        else if ((n.vals.array != null ? n.vals.array.items : undefined))
        {
            s += gi + `for (var ${iterVar} = 0; ${iterVar} < ${listVar}.length; ${iterVar}++)` + nl
            s += gi + "{" + nl
            for (j = 0; j < n.vals.array.items.length; j++)
            {
                v = n.vals.array.items[j]
                s += g2 + `${this.mark(v.text,v)} = ${listVar}[${iterVar}][${j}]` + eb
            }
        }
        else if (n.vals.length > 1)
        {
            iterVar = n.vals[1].text
            s += gi + `for (${this.mark(iterVar,n.vals[1])} = 0; ${iterVar} < ${listVar}.length; ${iterVar}++)` + nl
            s += gi + "{" + nl
            s += g2 + `${varPrefix}${this.mark(n.vals[0].text,n.vals[0])} = ${listVar}[${iterVar}]` + eb
        }
        var list1 = _k_.list(n.then)
        for (var _a_ = 0; _a_ < list1.length; _a_++)
        {
            e = list1[_a_]
            prefix = lastPrefix && e === n.then.slice(-1)[0] ? lastPrefix : ''
            postfix = lastPostfix && e === n.then.slice(-1)[0] ? lastPostfix : ''
            s += g2 + this.stmt(e,prefix) + postfix + nl
        }
        s += gi + "}"
        if (!lineBreak)
        {
            this.ded()
        }
        return s
    }

    Renderer.prototype["for_in_range"] = function (n, varPrefix, lastPrefix, lastPostfix, lineBreak)
    {
        var dnCmp, e, eb, excl, g2, gi, iterCmp, iterEnd, iterStart, iterStep, iterTok, iterVar, literal, loopCheck, loopStart, loopUpdate, nl, postfix, prefix, s, slice, step, sv, upCmp, _1072_28_, _1072_46_, _1082_32_

        slice = ((_1072_46_=((_1072_28_=n.list.array) != null ? _1072_28_.items[0] != null ? _1072_28_.items[0].slice : undefined : undefined)) != null ? _1072_46_ : n.list.slice)
        gi = lineBreak || this.ind()
        nl = lineBreak || '\n'
        eb = lineBreak && ';' || '\n'
        g2 = lineBreak ? '' : this.indent
        iterVar = ((_1082_32_=n.vals.text) != null ? _1082_32_ : n.vals[0].text)
        iterTok = n.vals.text ? n.vals : n.vals[0]
        iterStart = this.node(slice.from)
        iterEnd = this.node(slice.upto)
        literal = (function (s)
        {
            return /^-?\d+(\.\d+)?$/.test(this.plain(s))
        }).bind(this)
        excl = slice.dots.text === '...'
        upCmp = excl ? '<' : '<='
        dnCmp = excl ? '>' : '>='
        loopStart = `${this.mark(iterVar,iterTok)} = ${iterStart}`
        if (n.step)
        {
            iterStep = this.node(n.step)
            if (literal(iterStep))
            {
                step = Number(this.plain(iterStep))
                iterCmp = step > 0 ? upCmp : dnCmp
                loopUpdate = step === 1 ? `${iterVar}++` : step === -1 ? `${iterVar}--` : step > 0 ? `${iterVar} += ${step}` : `${iterVar} -= ${-step}`
                loopCheck = `${iterVar} ${iterCmp} ${iterEnd}`
            }
            else
            {
                sv = this.makeVar()
                loopStart = `var ${sv} = ${iterStep}, ${loopStart}`
                loopCheck = `(${sv} > 0 ? ${iterVar} ${upCmp} ${iterEnd} : ${iterVar} ${dnCmp} ${iterEnd})`
                loopUpdate = `${iterVar} += ${sv}`
            }
        }
        else if (literal(iterStart) && literal(iterEnd) && Number(this.plain(iterStart)) > Number(this.plain(iterEnd)))
        {
            loopCheck = `${iterVar} ${dnCmp} ${iterEnd}`
            loopUpdate = `${iterVar}--`
        }
        else
        {
            loopCheck = `${iterVar} ${upCmp} ${iterEnd}`
            loopUpdate = `${iterVar}++`
        }
        s = ''
        s += `for (${loopStart}; ${loopCheck}; ${loopUpdate})` + nl
        s += gi + "{" + nl
        var list = _k_.list(n.then)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            e = list[_a_]
            prefix = lastPrefix && e === n.then.slice(-1)[0] ? lastPrefix : ''
            postfix = lastPostfix && e === n.then.slice(-1)[0] ? lastPostfix : ''
            s += g2 + this.stmt(e,prefix) + postfix + nl
        }
        s += gi + "}"
        if (!lineBreak)
        {
            this.ded()
        }
        return s
    }

    Renderer.prototype["for_of"] = function (n, varPrefix = '', lastPrefix = '', lastPostfix = '', lineBreak)
    {
        var e, eb, g2, gi, key, keyTok, nl, obj, postfix, prefix, s, val, valTok

        gi = lineBreak || this.ind()
        nl = lineBreak || '\n'
        eb = lineBreak && ';' || '\n'
        g2 = lineBreak ? '' : this.indent
        keyTok = (n.vals.text ? n.vals : n.vals[0])
        key = (keyTok != null ? keyTok.text : undefined)
        valTok = n.vals[1]
        val = (valTok != null ? valTok.text : undefined)
        obj = this.node(n.list)
        s = ''
        s += `for (${varPrefix}${this.mark(key,keyTok)} in ${obj})` + nl
        s += gi + "{" + nl
        if (val)
        {
            s += g2 + `${varPrefix}${this.mark(val,valTok)} = ${obj}[${key}]` + eb
        }
        var list = _k_.list(n.then)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            e = list[_a_]
            prefix = lastPrefix && e === n.then.slice(-1)[0] ? lastPrefix : ''
            postfix = lastPostfix && e === n.then.slice(-1)[0] ? lastPostfix : ''
            s += g2 + this.stmt(e,prefix) + postfix + nl
        }
        s += gi + "}"
        if (!lineBreak)
        {
            this.ded()
        }
        return s
    }

    Renderer.prototype["lcomp"] = function (n)
    {
        var comp, v

        v = 'r' + this.makeVar(n.for.inof)
        comp = (function (f)
        {
            switch (f.inof.text)
            {
                case 'in':
                    return this.for_in(f,'var ',`${v}.push(`,')',' ')

                case 'of':
                    return this.for_of(f,'var ',`${v}.push(`,')',' ')

            }

        }).bind(this)
        return `(function () { var ${v} = []; ${comp(n.for)} return ${v} }).bind(this)()`
    }

    Renderer.prototype["while"] = function (n)
    {
        var gi, s

        gi = this.ind()
        s = ''
        s += `while (${this.atom(n.cond)})\n`
        s += gi + "{\n"
        if (!_k_.empty(n.then))
        {
            s += this.indent + this.nodes(n.then,'\n' + this.indent) + '\n'
        }
        s += gi + "}"
        this.ded()
        return s
    }

    Renderer.prototype["switch"] = function (n)
    {
        var e, gi, s

        if (!n.match)
        {
            console.error('switch expected match',n)
        }
        if (!n.whens)
        {
            console.error('switch expected whens',n)
        }
        gi = this.ind()
        s = ''
        s += `switch (${this.node(n.match)})\n`
        s += gi + "{\n"
        var list = _k_.list(n.whens)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            e = list[_a_]
            s += gi + this.node(e) + '\n'
        }
        if (!_k_.empty(n.else))
        {
            s += this.indent + 'default:\n'
            var list1 = _k_.list(n.else)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                e = list1[_b_]
                s += this.indent + '    ' + (e === n.else[0] ? this.node(e) : this.stmt(e)) + '\n'
            }
        }
        s += gi + "}\n"
        this.ded()
        return s
    }

    Renderer.prototype["when"] = function (n)
    {
        var e, gi, i, s

        if (!n.vals)
        {
            return console.error('when expected vals',n)
        }
        s = ''
        var list = _k_.list(n.vals)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            e = list[_a_]
            i = e !== n.vals[0] && this.indent || '    '
            s += i + 'case ' + this.node(e) + ':\n'
        }
        var list1 = _k_.list(n.then)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            e = list1[_b_]
            gi = this.ind()
            s += gi + '    ' + (e === n.then[0] ? this.node(e) : this.stmt(e)) + '\n'
            this.ded()
        }
        if (!(n.then && n.then.slice(-1)[0] && n.then.slice(-1)[0].return))
        {
            s += this.indent + '    ' + 'break'
        }
        return s
    }

    Renderer.prototype["try"] = function (n)
    {
        var gi, s

        s = ''
        gi = this.ind()
        s += 'try\n'
        s += gi + '{\n'
        s += this.indent + this.nodes(n.exps,'\n' + this.indent)
        s += '\n'
        s += gi + '}'
        if (n.catch)
        {
            s += '\n'
            s += gi + `catch (${this.node(n.catch.errr) || 'err'})\n`
            s += gi + '{\n'
            s += this.indent + this.nodes(n.catch.exps,'\n' + this.indent)
            s += '\n'
            s += gi + '}'
        }
        if (n.finally)
        {
            s += '\n'
            s += gi + 'finally\n'
            s += gi + '{\n'
            s += this.indent + this.nodes(n.finally,'\n' + this.indent)
            s += '\n'
            s += gi + '}'
        }
        this.ded()
        return s
    }

    Renderer.prototype["token"] = function (tok)
    {
        if (tok.type === 'comment')
        {
            return this.comment(tok)
        }
        else if (tok.type === 'this')
        {
            return 'this'
        }
        else if (tok.type === 'triple')
        {
            return '`' + tok.text.slice(3, -3) + '`'
        }
        else if (tok.type === 'bool' && tok.text === 'yes')
        {
            return 'true'
        }
        else if (tok.type === 'bool' && tok.text === 'no')
        {
            return 'false'
        }
        else if ((tok.type != null ? tok.type.startsWith('prof') : undefined))
        {
            return this.prof(tok)
        }
        else
        {
            return tok.text
        }
    }

    Renderer.prototype["comment"] = function (tok)
    {
        if ((tok.text != null ? tok.text.startsWith('###') : undefined))
        {
            return '/*' + tok.text.slice(3, -3) + '*/' + '\n'
        }
        else if (tok.text.startsWith('#'))
        {
            return _k_.rpad(tok.col) + '//' + tok.text.slice(1)
        }
        else
        {
            console.error("# comment token expected")
            return ''
        }
    }

    Renderer.prototype["operation"] = function (op)
    {
        var close, flc, isAssign, lhs, o, open, opmap, prfx, rhs, ro, rs, s, sep, _1306_29_, _1306_40_, _1325_43_, _1325_54_, _1325_64_, _1358_18_, _1358_29_

        opmap = function (o)
        {
            var omp, _1299_19_

            omp = {and:'&&',or:'||',not:'!',empty:'_k_.empty',valid:'!_k_.empty',eql:'_k_.eql','==':'===','!=':'!=='}
            return ((_1299_19_=omp[o]) != null ? _1299_19_ : o)
        }
        o = opmap(op.operator.text)
        sep = ' '
        if ((!op.lhs && !(_k_.in(op.operator.text,['delete','new']))) || !op.rhs)
        {
            sep = ''
        }
        if (_k_.in(o,['<','<=','===','!==','>=','>','_k_.eql']))
        {
            ro = opmap(((_1306_29_=op.rhs) != null ? (_1306_40_=_1306_29_.operation) != null ? _1306_40_.operator.text : undefined : undefined))
            if (_k_.in(ro,['<','<=','===','!==','>=','>','_k_.eql']))
            {
                return '(' + this.atom(op.lhs) + sep + o + sep + this.atom(op.rhs.operation.lhs) + ' && ' + kstr.lstrip(this.atom(op.rhs)) + ')'
            }
        }
        open = close = ''
        if (o === '=')
        {
            if (op.lhs.array)
            {
                return this.arrayPattern(op.lhs.array.items) + ' = ' + this.atom(op.rhs)
            }
            if (op.lhs && containsAssert(op.lhs))
            {
                s = "if (" + this.atom(this.pruneAssert(op.lhs)) + `) { ${this.node(this.clearAsserts(op.lhs))} = ` + this.atom(op.rhs) + " }"
                return s
            }
        }
        else if (o === '!')
        {
            if ((op.rhs != null ? op.rhs.incond : undefined) || _k_.in(((_1325_43_=op.rhs) != null ? (_1325_54_=_1325_43_.operation) != null ? (_1325_64_=_1325_54_.operator) != null ? _1325_64_.text : undefined : undefined : undefined),['=','is']))
            {
                open = '('
                close = ')'
            }
        }
        else if (_k_.in(op.operator.text,['empty','valid']))
        {
            this.hint._k_.empty = true
            if (op.operator.text === 'valid')
            {
                this.hint._k_.valid = true
            }
            open = '('
            close = ')'
        }
        else if (_k_.in(op.operator.text,['first','last']))
        {
            this.hint._k_[op.operator.text] = true
            rhs = this.atom(op.rhs)
            if (!(_k_.in(rhs[0],'.-+')))
            {
                if (rhs[0] === '(')
                {
                    return `_k_.${op.operator.text}${rhs}`
                }
                else
                {
                    return `_k_.${op.operator.text}(${rhs})`
                }
            }
        }
        else if (op.operator.text === 'eql')
        {
            this.hint._k_[op.operator.text] = true
            return `_k_.${op.operator.text}(${this.node(op.lhs)}, ${this.node(op.rhs)})`
        }
        else if (_k_.in(op.operator.text,['copy','clone']))
        {
            this.hint._k_[op.operator.text] = true
            return `_k_.${op.operator.text}(${this.node(op.rhs)})`
        }
        else if (op.operator.text === 'noon')
        {
            this.hint._k_.noon = true
            return `_k_.noon(${this.node(op.rhs)})`
        }
        else if (((_1358_18_=op.rhs) != null ? (_1358_29_=_1358_18_.operation) != null ? _1358_29_.operator.text : undefined : undefined) === '=')
        {
            open = '('
            close = ')'
        }
        else if (op.operator.text === 'is')
        {
            if (_k_.in((op.rhs != null ? op.rhs.type : undefined),['single','double','triple']))
            {
                return `typeof(${this.atom(op.lhs)}) === ${this.node(op.rhs)}`
            }
            else
            {
                if ((op.rhs != null ? op.rhs.text : undefined) === 'num')
                {
                    lhs = this.atom(op.lhs)
                    this.hint._k_.isNum = true
                    return `${this.mark('_k_.isNum',op.rhs)}(${lhs})`
                }
                else if ((op.rhs != null ? op.rhs.text : undefined) === 'obj')
                {
                    if (op.lhs.type === 'num')
                    {
                        return 'false'
                    }
                    else
                    {
                        lhs = this.atom(op.lhs)
                        this.hint._k_.isObj = true
                        return `${this.mark('_k_.isObj',op.rhs)}(${lhs})`
                    }
                }
                else if ((op.rhs != null ? op.rhs.text : undefined) === 'arr')
                {
                    if (op.lhs.type === 'num')
                    {
                        return 'false'
                    }
                    else
                    {
                        lhs = this.atom(op.lhs)
                        this.hint._k_.isArr = true
                        return `${this.mark('_k_.isArr',op.rhs)}(${lhs})`
                    }
                }
                else if ((op.rhs != null ? op.rhs.text : undefined) === 'str')
                {
                    lhs = this.atom(op.lhs)
                    this.hint._k_.isStr = true
                    return `${this.mark('_k_.isStr',op.rhs)}(${lhs})`
                }
                else if ((op.rhs != null ? op.rhs.text : undefined) === 'func')
                {
                    lhs = this.atom(op.lhs)
                    this.hint._k_.isFunc = true
                    return `${this.mark('_k_.isFunc',op.rhs)}(${lhs})`
                }
                else if ((op.rhs != null ? op.rhs.text : undefined) === 'elem')
                {
                    lhs = this.atom(op.lhs)
                    this.hint._k_.isElem = true
                    return `${this.mark('_k_.isElem',op.rhs)}(${lhs})`
                }
                else
                {
                    return `${this.atom(op.lhs)} instanceof ${this.atom(op.rhs)}`
                }
            }
        }
        flc = firstLineCol(op.lhs)
        prfx = flc.col === 0 && (op.rhs != null ? op.rhs.func : undefined) ? '\n' : ''
        isAssign = o.endsWith('=') && !(_k_.in(o,['==','!=','===','!==','<=','>=']))
        lhs = op.lhs ? (isAssign ? this.assignee(op.lhs) : this.atom(op.lhs)) + sep : ''
        rs = open + kstr.lstrip(this.atom(op.rhs) + close)
        if (!op.lhs && _k_.in(o,['+','-']) && rs[0] === o)
        {
            sep = ' '
        }
        return prfx + lhs + o + sep + rs
    }

    Renderer.prototype["destruct"] = function (p)
    {
        var keys

        keys = p.keys.map((function (k)
        {
            if (k.key.text === k.target.text)
            {
                return this.mark(k.target.text,k.target)
            }
            else
            {
                return k.key.text + ': ' + this.mark(k.target.text,k.target)
            }
        }).bind(this))
        return `({${keys.join(', ')}} = ${this.atom(p.rhs)})`
    }

    Renderer.prototype["incond"] = function (p)
    {
        this.hint._k_.in = true
        return `_k_.in(${this.atom(p.lhs)},${this.atom(p.rhs)})`
    }

    Renderer.prototype["parens"] = function (p)
    {
        return `(${this.nodes(p.exps)})`
    }

    Renderer.prototype["spread"] = function (p)
    {
        return '...' + this.atom(p.exp)
    }

    Renderer.prototype["object"] = function (p, sep = ',', tl)
    {
        var newls, nodes

        nodes = p.keyvals.map((function (s)
        {
            return this.atom(s)
        }).bind(this))
        nodes = nodes.map(function (n)
        {
            if (_k_.in(':',n))
            {
                return n
            }
            else
            {
                return `${n}:${n}`
            }
        })
        if (tl)
        {
            nodes = nodes.map(function (n)
            {
                return kstr.lines(n).map(function (l)
                {
                    return '    ' + l
                }).join('\n')
            })
        }
        newls = (tl ? '\n' : '')
        return `{${newls}${nodes.join(sep)}${newls}}`
    }

    Renderer.prototype["keyval"] = function (p)
    {
        var key

        key = this.node(p.key)
        if (!(_k_.in(key[0],"'\"")) && /[\.\,\;\*\+\-\/\=\|]/.test(key))
        {
            key = `'${key}'`
        }
        return `${key}:${this.atom(p.val)}`
    }

    Renderer.prototype["prop"] = function (p)
    {
        return `${this.node(p.obj)}.${this.node(p.prop)}`
    }

    Renderer.prototype["index"] = function (p)
    {
        var addOne, from, ni, slice, u, upper, upto

        if (slice = p.slidx.slice)
        {
            from = (slice.from != null) ? this.atom(slice.from) : '0'
            addOne = slice.dots.text === '..'
            upto = (slice.upto != null) ? this.atom(slice.upto) : '-1'
            if ((slice.upto != null ? slice.upto.type : undefined) === 'num' || (slice.upto != null ? slice.upto.operation : undefined) || upto === '-1')
            {
                u = parseInt(upto)
                if (Number.isFinite(u))
                {
                    if (u === -1 && addOne)
                    {
                        upper = ''
                    }
                    else
                    {
                        if (addOne)
                        {
                            u += 1
                        }
                        upper = `, ${u}`
                    }
                }
                else
                {
                    upper = `, ${upto}`
                }
            }
            else
            {
                if (addOne)
                {
                    if (upto)
                    {
                        upper = `, typeof ${upto} === 'number' ? ${upto}+1 : Infinity`
                    }
                }
                else
                {
                    upper = `, typeof ${upto} === 'number' ? ${upto} : -1`
                }
            }
            return `${this.node(p.idxee)}.slice(${from}${(upper != null ? upper : '')})`
        }
        else
        {
            if ((p.slidx.text != null ? p.slidx.text[0] : undefined) === '-')
            {
                ni = parseInt(p.slidx.text)
                if (ni === -1)
                {
                    return `${this.node(p.idxee)}.slice(${ni})[0]`
                }
                else
                {
                    return `${this.node(p.idxee)}.slice(${ni},${ni + 1})[0]`
                }
            }
            return `${this.node(p.idxee)}[${this.atom(p.slidx)}]`
        }
    }

    Renderer.prototype["array"] = function (p)
    {
        if ((p.items[0] != null ? p.items[0].slice : undefined))
        {
            return this.slice(p.items[0].slice)
        }
        else
        {
            return `[${this.nodes(p.items,',')}]`
        }
    }

    Renderer.prototype["slice"] = function (p)
    {
        var d, from, i, o, r, upto, x

        if ((p.from.type === 'num' && 'num' === (p.upto != null ? p.upto.type : undefined)))
        {
            from = parseInt(p.from.text)
            upto = parseInt(p.upto.text)
            d = from <= upto ? 1 : -1
            if (p.dots.text === '...')
            {
                upto -= d
            }
            if (Math.abs(upto - from) <= 10)
            {
                r = []
                x = from
                while (x * d <= upto * d)
                {
                    r.push(x)
                    x += d
                }
                return '[' + r.join(',') + ']'
            }
            else
            {
                o = p.dots.text === '...' ? '<' : '<='
                o = d > 0 ? o : o.replace('<','>')
                i = d > 0 ? 'i++' : 'i--'
                return `(function() { var r = []; for (var i = ${from}; i ${o} ${p.upto.text}; ${i}){ r.push(i); } return r; }).apply(this)`
            }
        }
        else
        {
            o = p.dots.text === '...' ? '<' : '<='
            return `(function() { var r = []; for (var i = ${this.node(p.from)}; i ${o} ${this.node(p.upto)}; i++){ r.push(i); } return r; }).apply(this)`
        }
    }

    Renderer.prototype["stripol"] = function (chunks)
    {
        var c, chunk, s, t

        s = '`'
        var list = _k_.list(chunks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            chunk = list[_a_]
            t = chunk.text
            switch (chunk.type)
            {
                case 'open':
                    s += t + '${'
                    break
                case 'midl':
                    s += '}' + t + '${'
                    break
                case 'close':
                    s += '}' + t
                    break
                default:
                    if (chunk.code)
                {
                    c = this.nodes(chunk.code.exps)
                    if (c[0] === ';')
                    {
                        c = c.slice(1)
                    }
                    s += c
                }
            }

        }
        s += '`'
        return s
    }

    Renderer.prototype["section"] = function (p)
    {
        var gi, s

        this.hint.section = true
        gi = this.ind()
        s = `toExport[${p.title.text}] = async function ()\n`
        s += gi + '{\n'
        if (!_k_.empty(p.exps))
        {
            s += this.indent + this.nodes(p.exps,'\n' + this.indent,true) + '\n'
        }
        s += gi + '}\n'
        s += `toExport[${p.title.text}]._section_ = true`
        if (p.slow)
        {
            s += `\ntoExport[${p.title.text}]._slow_ = true`
        }
        this.ded()
        return s
    }

    Renderer.prototype["subsect"] = function (p)
    {
        var gi, s

        gi = this.ind()
        s = `await section(${p.title.text}, async function ()\n`
        s += gi + '{\n'
        if (!_k_.empty(p.exps))
        {
            s += this.indent + this.nodes(p.exps,'\n' + this.indent) + '\n'
        }
        s += gi + ((p.slow ? '}, true)' : '})'))
        this.ded()
        return s
    }

    Renderer.prototype["compare"] = function (p)
    {
        var lhs, rhs

        lhs = this.atom(p.lhs)
        rhs = this.atom(p.rhs)
        if (p.async)
        {
            lhs = `await (${lhs})`
            rhs = `await (${rhs})`
        }
        return this.mark('compare',p.arrow) + '(' + lhs + ',' + rhs + ')'
    }

    Renderer.prototype["stmt"] = function (e, prefix = '')
    {
        var s

        s = this.node(e)
        if (!prefix && _k_.in(kstr.lstrip(s)[0],'([▾'))
        {
            s = ';' + s
        }
        return prefix + s
    }

    Renderer.prototype["arrayPattern"] = function (items)
    {
        var val

        return `[${(function () { var r_a_ = []; var list = _k_.list(items); for (var _b_ = 0; _b_ < list.length; _b_++)  { val = list[_b_];r_a_.push(this.arrayTarget(val))  } return r_a_ }).bind(this)().join(',')}]`
    }

    Renderer.prototype["arrayTarget"] = function (val)
    {
        if (_k_.in(val.type,['var','keyword']))
        {
            return this.mark(val.text,val)
        }
        if (val.array)
        {
            return this.arrayPattern(val.array.items)
        }
        return this.node(val)
    }

    Renderer.prototype["assignee"] = function (e)
    {
        var obj

        if (!negativeIndex(e))
        {
            return this.atom(e)
        }
        obj = this.node(e.index.idxee)
        return `${obj}[${obj}.length${e.index.slidx.text}]`
    }

    Renderer.prototype["pruneAssert"] = function (e)
    {
        if (!e)
        {
            return e
        }
        if (e.prop)
        {
            return this.pruneAssert(e.prop.obj)
        }
        if (e.index)
        {
            return this.pruneAssert(e.index.idxee)
        }
        if (e.call)
        {
            return this.pruneAssert(e.call.callee)
        }
        return e
    }

    Renderer.prototype["clearAsserts"] = function (e)
    {
        var c

        if (!e)
        {
            return e
        }
        if (e.assert)
        {
            return this.clearAsserts(e.assert.obj)
        }
        if (e.prop)
        {
            c = _k_.clone(e)
            c.prop.obj = this.clearAsserts(e.prop.obj)
            return c
        }
        if (e.index)
        {
            c = _k_.clone(e)
            c.index.idxee = this.clearAsserts(e.index.idxee)
            return c
        }
        if (e.call)
        {
            c = _k_.clone(e)
            c.call.callee = this.clearAsserts(e.call.callee)
            return c
        }
        return e
    }

    Renderer.prototype["sortVars"] = function (vars)
    {
        var v, vl

        vl = (function () { var r_a_ = []; var list = _k_.list(vars); for (var _b_ = 0; _b_ < list.length; _b_++)  { v = list[_b_];r_a_.push(v.text)  } return r_a_ }).bind(this)()
        vl.sort(function (a, b)
        {
            if (a[0] === '_' && b[0] !== '_')
            {
                return 1
            }
            else if (a[0] !== '_' && b[0] === '_')
            {
                return -1
            }
            else
            {
                return a.localeCompare(b)
            }
        })
        return vl.join(', ')
    }

    Renderer.prototype["freshVar"] = function (name, suffix = 0)
    {
        var v, vars

        var list = _k_.list(this.varstack)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            vars = list[_a_]
            var list1 = _k_.list(vars)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                v = list1[_b_]
                if (v.text === name + (suffix || ''))
                {
                    return this.freshVar(name,suffix + 1)
                }
            }
        }
        this.varstack.slice(-1)[0].push({text:name + (suffix || '')})
        return name + (suffix || '')
    }

    Renderer.prototype["lineVar"] = function (tok)
    {
        return `_${tok.line}_${tok.col}_`
    }

    Renderer.prototype["makeVar"] = function (tok)
    {
        var ctx, _1648_24_, _1651_25_

        ctx = ((_1648_24_=this.fncsName) != null ? _1648_24_ : this.mthdName)
        ctx = (ctx != null ? ctx : '_k_')
        if (ctx === 'constructor')
        {
            ctx = '@'
        }
        this.varcontext[ctx] = ((_1651_25_=this.varcontext[ctx]) != null ? _1651_25_ : 0)
        this.varcontext[ctx] = this.varcontext[ctx] + 1
        return `_${(this.varcontext[ctx] + 9).toString(16)}_`
    }

    Renderer.prototype["verb"] = function (...args)
    {
        if (this.debug)
        {
            return console.log(...args)
        }
    }

    Renderer.prototype["ind"] = function ()
    {
        var oi

        oi = this.indent
        this.indent += '    '
        return oi
    }

    Renderer.prototype["ded"] = function ()
    {
        return this.indent = this.indent.slice(0, -4)
    }

    return Renderer
})()

export default Renderer;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmVuZGVyZXIuanMiLCJzb3VyY2VzIjpbIi4uLy4uL2tvZGUva29kZS9yZW5kZXJlci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7O09BQ2MsV0FBUDtPQUFZLFlBQVo7O09BQ0QsWUFBQTtJQUFRO0lBQWE7SUFBWTtJQUFjOztPQUMvQyxZQUFBOztPQUNBLGFBQUE7O0FBRU4sY0FBYyxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSTs7QUFFckMsWUFBRDs7YUFFSSxVQUFJOztRQUFEOzs7O1FBRUMsS0FBQyxTQUFXLEtBQUMsS0FBSyxlQUFOLEtBQUMsS0FBSyxLQUFNO1FBQ3hCLEtBQUMsV0FBVyxLQUFDLEtBQUssZUFBTixLQUFDLEtBQUssS0FBTTtRQUN4QixLQUFDLFFBQVc7UUFDWixLQUFDO1FBQ0QsS0FBQyxRQUFXLEtBQUMsWUFBVyxLQUFDLEtBQUssZUFBTixLQUFDLEtBQUssS0FBTSx3QkFBVSxLQUFDLEtBQUssZUFBTixLQUFDLEtBQUssS0FBTSx1QkFBUyxLQUFDLEtBQUssZUFBTixLQUFDLEtBQUssS0FBTTs7O3dCQUluRixxQkFBUSxLQUFJLFFBQU87Ozs7WUFFWixLQUFDOztZQUFVLHFCQUFTOztRQUV2QixLQUFDLE9BQVM7UUFDVixLQUFDLE9BQVM7UUFDVixLQUFDLFFBQVM7WUFDUCxVQUFXLFdBQVc7O1lBQ3JCLE1BQVUsV0FBVyxRQUFRO1lBQzdCLEtBQUMsU0FBUyxNQUFNLFNBQVMsT0FBTztZQUNoQyxLQUFDLFFBQVksS0FBQyxPQUFPLFdBQVcsTUFBTSxPQUFVLEtBQUMsYUFBTyxJQUFJLFNBQU8sS0FBVSxLQUFDO2dCQUN4Qjs7Z0JBQXRELEtBQUMsT0FBUyxNQUFNLFNBQVMsT0FBTyxNQUFNLElBQUk7OztRQUU5QyxLQUFDLFNBQVM7WUFFUCxLQUFDLEtBQUssS0FBSyxPQUFRLEtBQUM7O1lBRW5CLEtBQUMsYUFBYSxPQUFPLEtBQUMsT0FBTyxLQUFDO1lBQzlCLEtBQUMsT0FBTyxVQUFVLEtBQUM7O1FBRXZCLEtBQUMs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
