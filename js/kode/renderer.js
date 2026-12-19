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
        var cwd, s, sm, vars, vl, _59_25_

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
        this.decls = this.declarations(ast)
        vars = (((_59_25_=ast.vars) != null ? _59_25_ : [])).filter((function (v)
        {
            return !this.decls.has(v.text)
        }).bind(this))
        if (!_k_.empty(vars))
        {
            vl = this.sortVars(vars)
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
        var counts, t, unused, _95_44_, _95_75_

        counts = {}
        var list = _k_.list((((_95_44_=s.match(/\b_\d+_\d+_\b/g)) != null ? _95_44_ : [])))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            t = list[_a_]
            counts[t] = (((_95_75_=counts[t]) != null ? _95_75_ : 0)) + 1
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

    Renderer.prototype["declarations"] = function (ast)
    {
        var counts, decls, e, name, op, top, v, _225_50_, _227_26_, _230_58_, _230_64_

        decls = new Map
        top = new Set((function () { var r_a_ = []; var list = ((_225_50_=ast.vars) != null ? _225_50_ : []); for (var _b_ = 0; _b_ < list.length; _b_++)  { v = list[_b_];r_a_.push(v.text)  } return r_a_ }).bind(this)())
        var list1 = ((_227_26_=ast.exps) != null ? _227_26_ : [])
        for (var _c_ = 0; _c_ < list1.length; _c_++)
        {
            e = list1[_c_]
            op = e.operation
            if ((op != null ? op.operator.text : undefined) !== '=' || !(_k_.in((op.lhs != null ? op.lhs.type : undefined),['var','keyword'])))
            {
                continue
            }
            if (!top.has(op.lhs.text) || !(_k_.in(((_230_58_=op.rhs) != null ? (_230_64_=_230_58_.func) != null ? _230_64_.arrow.text : undefined : undefined),['->','◯->'])))
            {
                continue
            }
            decls.set(op.lhs.text,op)
        }
        if (!decls.size)
        {
            return decls
        }
        counts = {}
        this.countAssigns(ast.exps,counts)
        var list2 = _k_.list(Array.from(decls.keys()))
        for (var _d_ = 0; _d_ < list2.length; _d_++)
        {
            name = list2[_d_]
            if (counts[name] !== 1)
            {
                decls.delete(name)
            }
        }
        return decls
    }

    Renderer.prototype["countAssigns"] = function (n, counts)
    {
        var count, fv, k, op, v, _257_39_, _257_46_, _257_54_, _259_49_, _263_45_

        if (!n || !(n instanceof Object) || ((n.type != null) && (n.text != null)))
        {
            return
        }
        count = (function (t)
        {
            var _245_54_

            if ((t != null ? t.text : undefined))
            {
                return counts[t.text] = (((_245_54_=counts[t.text]) != null ? _245_54_ : 0)) + 1
            }
        }).bind(this)
        if (n instanceof Array)
        {
            var list = _k_.list(n)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                v = list[_a_]
                this.countAssigns(v,counts)
            }
            return
        }
        if (op = n.operation)
        {
            if (_k_.in(op.operator.text,['++','--']))
            {
                count(op.lhs)
                count(op.rhs)
            }
            else if (op.operator.text.endsWith('=') && !(_k_.in(op.operator.text,['==','!=','<=','>='])))
            {
                count(op.lhs)
                var list1 = ((_257_54_=((_257_39_=op.lhs) != null ? (_257_46_=_257_39_.array) != null ? _257_46_.items : undefined : undefined)) != null ? _257_54_ : [])
                for (var _b_ = 0; _b_ < list1.length; _b_++)
                {
                    v = list1[_b_]
                    count(v)
                }
            }
        }
        var list2 = ((_259_49_=(n.destruct != null ? n.destruct.keys : undefined)) != null ? _259_49_ : [])
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            k = list2[_c_]
            count(k.target)
        }
        if (fv = (n.for != null ? n.for.vals : undefined))
        {
            count(fv)
            var list3 = ((_263_45_=(fv.array != null ? fv.array.items : undefined)) != null ? _263_45_ : ((fv instanceof Array ? fv : [])))
            for (var _d_ = 0; _d_ < list3.length; _d_++)
            {
                v = list3[_d_]
                count(v)
            }
        }
        count((n.function != null ? n.function.name : undefined))
        count((n.class != null ? n.class.name : undefined))
        for (k in n)
        {
            v = n[k]
            if (k !== 'operator')
            {
                this.countAssigns(v,counts)
            }
        }
    }

    Renderer.prototype["isDecl"] = function (e)
    {
        return ((e != null ? e.operation : undefined) != null) && (this.decls != null ? this.decls.get((e.operation.lhs != null ? e.operation.lhs.text : undefined)) : undefined) === e.operation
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
                else if (stripped.startsWith('function') && !this.isDecl(nodes[i]))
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

        if (n.names)
        {
            return `export { ${n.names.join(', ')} };`
        }
        s = ''
        s += 'export '
        if (_k_.isArr(n.args) && !_k_.empty(n.args))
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
        var name, s, _513_22_

        name = ((_513_22_=n.text) != null ? _513_22_ : n)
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
        var b, bind, bn, con, e, mi, mthds, s, superCall, _558_50_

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
                    con.keyval.val.func.body.exps = ((_558_50_=con.keyval.val.func.body.exps) != null ? _558_50_ : [])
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
        var b, bind, bn, callsSuper, con, e, mi, mthds, s, _633_54_, _639_50_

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
                        con.keyval.val.func.body.exps = ((_633_54_=con.keyval.val.func.body.exps) != null ? _633_54_ : [])
                        con.keyval.val.func.body.exps.unshift({type:'code',text:`this[\"${bn}\"] = this[\"${bn}\"].bind(this)`})
                    }
                }
                if (n.extends)
                {
                    con.keyval.val.func.body.exps = ((_639_50_=con.keyval.val.func.body.exps) != null ? _639_50_ : [])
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
        var at, f, key, member, memberTok, name, s, _664_23_, _664_28_, _684_23_, _684_28_, _684_34_

        s = ''
        if (f = ((_664_23_=n.keyval) != null ? (_664_28_=_664_23_.val) != null ? _664_28_.func : undefined : undefined))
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
            if (((_684_23_=n.keyval) != null ? (_684_28_=_684_23_.key) != null ? (_684_34_=_684_28_.text) != null ? _684_34_[0] : undefined : undefined : undefined) === '@')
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
        var args, at, gi, mark, member, memberTok, s, str, t, ths, vs, _726_29_, _764_21_, _764_29_, _780_22_, _780_32_

        if (!n)
        {
            return ''
        }
        gi = this.ind()
        name = (name != null ? name : ((_726_29_=(n.name != null ? n.name.text : undefined)) != null ? _726_29_ : 'function'))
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
        if (n.generator)
        {
            if (name.indexOf('function') >= 0)
            {
                name = name.replace('function','function*')
            }
            else
            {
                at = name.lastIndexOf(' ') + 1
                name = name.slice(0, typeof at === 'number' ? at : -1) + '*' + name.slice(at)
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
        args = ((_764_21_=n.args) != null ? (_764_29_=_764_21_.parens) != null ? _764_29_.exps : undefined : undefined)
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
        if (((_780_22_=n.body.exps) != null ? _780_22_[0] != null ? (_780_32_=_780_22_[0].call) != null ? _780_32_.callee.text : undefined : undefined : undefined) === 'super')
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
            var i, l, lThis, prop, t, thisThis, thisTok, tok, txt, _822_26_, _822_39_, _822_44_, _830_34_, _845_64_

            prop = ((_822_26_=a.prop) != null ? _822_26_ : ((_822_39_=a.operation) != null ? (_822_44_=_822_39_.lhs) != null ? _822_44_.prop : undefined : undefined))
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
            thisTok = (prop != null ? (_830_34_=prop.obj) != null ? _830_34_.type : undefined : undefined) === 'this' ? prop.obj : null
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
                            return this.mark(`${txt}` + (((_845_64_=t.split('=')[1]) != null ? _845_64_ : '')),tok)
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

        s = 'return ' + this.atom(n.val)
        return _k_.trim(s)
    }

    Renderer.prototype["await"] = function (n)
    {
        var s

        s = 'await ' + this.atom(n.exp)
        return _k_.trim(s)
    }

    Renderer.prototype["yield"] = function (n)
    {
        var s

        s = (n.delegate ? 'yield*' : 'yield')
        if (n.exp)
        {
            s += ' ' + this.atom(n.exp)
        }
        return s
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
        var fnc, i, numArgs, rv, _1011_23_, _1011_29_, _1011_35_, _1011_43_, _1011_49_, _1056_20_, _1056_26_, _1056_32_, _1056_38_

        numArgs = ((_1011_23_=n.fnc) != null ? (_1011_29_=_1011_23_.func) != null ? (_1011_35_=_1011_29_.args) != null ? (_1011_43_=_1011_35_.parens) != null ? (_1011_49_=_1011_43_.exps) != null ? _1011_49_.length : undefined : undefined : undefined : undefined : undefined)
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
            if (((_1056_20_=n.fnc) != null ? (_1056_26_=_1056_20_.func) != null ? (_1056_32_=_1056_26_.body) != null ? (_1056_38_=_1056_32_.exps) != null ? _1056_38_.length : undefined : undefined : undefined : undefined) > 0)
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
        if (n.await)
        {
            return this.for_await(n)
        }
        switch (n.inof.text)
        {
            case 'in':
                return this.for_in(n)

            case 'of':
                return this.for_of(n)

        }

    }

    Renderer.prototype["for_await"] = function (n)
    {
        var e, gi, s, vals

        gi = this.ind()
        if ((n.vals.array != null ? n.vals.array.items : undefined))
        {
            vals = '[' + n.vals.array.items.map((function (v)
            {
                return this.mark(v.text,v)
            }).bind(this)).join(', ') + ']'
        }
        else
        {
            vals = this.mark(n.vals.text,n.vals)
        }
        s = `for await (${vals} of ${this.node(n.list)})\n`
        s += gi + "{\n"
        var list = _k_.list(n.then)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            e = list[_a_]
            s += this.indent + this.stmt(e) + '\n'
        }
        s += gi + "}"
        this.ded()
        return s
    }

    Renderer.prototype["for_in"] = function (n, varPrefix = '', lastPrefix = '', lastPostfix = '', lineBreak)
    {
        var e, eb, g2, gi, iterVar, j, list, listVar, nl, postfix, prefix, s, v, _1117_27_

        if (!n.list.qmrkop && !n.list.array && !n.list.slice)
        {
            this.hint._k_.list = true
            list = `_k_.list(${this.atom(n.list)})`
        }
        else
        {
            if (((_1117_27_=n.list.array) != null ? _1117_27_.items[0] != null ? _1117_27_.items[0].slice : undefined : undefined) || n.list.slice)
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
        var dnCmp, e, eb, excl, g2, gi, iterCmp, iterEnd, iterStart, iterStep, iterTok, iterVar, literal, loopCheck, loopStart, loopUpdate, nl, postfix, prefix, s, slice, step, sv, upCmp, _1162_28_, _1162_46_, _1172_32_

        slice = ((_1162_46_=((_1162_28_=n.list.array) != null ? _1162_28_.items[0] != null ? _1162_28_.items[0].slice : undefined : undefined)) != null ? _1162_46_ : n.list.slice)
        gi = lineBreak || this.ind()
        nl = lineBreak || '\n'
        eb = lineBreak && ';' || '\n'
        g2 = lineBreak ? '' : this.indent
        iterVar = ((_1172_32_=n.vals.text) != null ? _1172_32_ : n.vals[0].text)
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
        var close, flc, isAssign, lhs, o, open, opmap, prfx, rhs, ro, rs, s, sep, _1402_29_, _1402_40_, _1421_43_, _1421_54_, _1421_64_, _1454_18_, _1454_29_

        if (_k_.in(op.operator.text,['◯','await']))
        {
            return this.await({exp:op.rhs})
        }
        if (op.operator.text === '=' && (this.decls != null ? this.decls.get((op.lhs != null ? op.lhs.text : undefined)) : undefined) === op)
        {
            prfx = firstLineCol(op.lhs).col === 0 ? '\n' : ''
            return prfx + this.func(op.rhs.func,'function ' + this.mark(op.lhs.text,op.lhs))
        }
        opmap = function (o)
        {
            var omp, _1395_19_

            omp = {and:'&&',or:'||',not:'!',empty:'_k_.empty',valid:'!_k_.empty',eql:'_k_.eql','==':'===','!=':'!=='}
            return ((_1395_19_=omp[o]) != null ? _1395_19_ : o)
        }
        o = opmap(op.operator.text)
        sep = ' '
        if ((!op.lhs && !(_k_.in(op.operator.text,['delete','new']))) || !op.rhs)
        {
            sep = ''
        }
        if (_k_.in(o,['<','<=','===','!==','>=','>','_k_.eql']))
        {
            ro = opmap(((_1402_29_=op.rhs) != null ? (_1402_40_=_1402_29_.operation) != null ? _1402_40_.operator.text : undefined : undefined))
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
            if ((op.rhs != null ? op.rhs.incond : undefined) || _k_.in(((_1421_43_=op.rhs) != null ? (_1421_54_=_1421_43_.operation) != null ? (_1421_64_=_1421_54_.operator) != null ? _1421_64_.text : undefined : undefined : undefined),['=','is']))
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
        else if (((_1454_18_=op.rhs) != null ? (_1454_29_=_1454_18_.operation) != null ? _1454_29_.operator.text : undefined : undefined) === '=')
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
        var ctx, _1744_24_, _1747_25_

        ctx = ((_1744_24_=this.fncsName) != null ? _1744_24_ : this.mthdName)
        ctx = (ctx != null ? ctx : '_k_')
        if (ctx === 'constructor')
        {
            ctx = '@'
        }
        this.varcontext[ctx] = ((_1747_25_=this.varcontext[ctx]) != null ? _1747_25_ : 0)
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
