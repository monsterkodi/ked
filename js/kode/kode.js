var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}};_k_.r2=_k_.k.F256(_k_.k.r(2));_k_.R2=_k_.k.B256(_k_.k.R(2));_k_.R3=_k_.k.B256(_k_.k.R(3));_k_.m5=_k_.k.F256(_k_.k.m(5));_k_.y3=_k_.k.F256(_k_.k.y(3));_k_.Y4=_k_.k.B256(_k_.k.Y(4));_k_.y5=_k_.k.F256(_k_.k.y(5));_k_.y6=_k_.k.F256(_k_.k.y(6))

var args, Kode

import slash from "../kxk/slash.js"
import karg from "../kxk/karg.js"
import ansi from "../kxk/ansi.js"
import nfs from "../kxk/nfs.js"
import kstr from "../kxk/kstr.js"

import kulur from "../kolor/kulur.js"

import lexer from "./lexer.js"
import print from "./print.js"
import parser from "./parser.js"
import scoper from "./scoper.js"
import stripol from "./stripol.js"
import returner from "./returner.js"
import operator from "./operator.js"
import renderer from "./renderer.js"
import errors from "./errors.js"


Kode = (function ()
{
    function Kode (args)
    {
        this.args = args
    
        var _10_14_, _11_21_

        this["onError"] = this["onError"].bind(this)
        this.args = ((_10_14_=this.args) != null ? _10_14_ : {})
        this.args.header = ((_11_21_=this.args.header) != null ? _11_21_ : true)
        this.version = '0.2.0'
        this.literals = ['bool','num','regex','single','double','triple']
        this.atoms = this.literals.concat(['var'])
        this.lexer = new lexer(this)
        this.parser = new parser(this)
        this.scoper = new scoper(this)
        this.stripol = new stripol(this)
        this.returner = new returner(this)
        this.operator = new operator(this)
        this.errors = new errors(this)
        this.renderer = new renderer(this)
    }

    Kode.prototype["onError"] = function (msg, info)
    {
        var afile, ci, li, lines, message, tok, url

        tok = null
        if (!_k_.empty((info != null ? info.tokens : undefined)) && info.tokens.length)
        {
            tok = info.tokens[0]
        }
        else if (!_k_.empty((info != null ? info.tok : undefined)))
        {
            tok = info.tok
        }
        else if (!_k_.empty((info != null ? info.line : undefined)) || !_k_.empty((info != null ? info.col : undefined)))
        {
            tok = info
        }
        lines = this.text.split(/\r?\n/)
        li = null
        ci = null
        if (!_k_.empty((tok != null ? tok.line : undefined)) && tok.line > 0 && tok.line <= lines.length)
        {
            li = tok.line
            ci = tok.col
        }
        if (!!_k_.empty(li))
        {
            li = lines.length
            ci = lines.slice(-1)[0].length
        }
        afile = slash.absolute(slash.path(this.file),process.cwd())
        url = `file://${afile}:${li}`
        message = bold(_k_.m5(slash.tilde(afile))) + _k_.m5(':') + _k_.m5(li)
        message += '\n' + ansi.link(url,this.caret(lines[li - 1],ci))
        message += '\n' + _k_.R2(_k_.y6(msg))
        throw message
    }

    Kode.prototype["caret"] = function (text, col)
    {
        var ch, hi, pad

        hi = text ? kulur.kolorizeChunks(kulur.ranges(text)) : ''
        if (!_k_.empty(col))
        {
            pad = ''
            var list = _k_.list(((text != null ? text : '')).slice(0, typeof col === 'number' ? col : -1))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                ch = list[_a_]
                pad += ch === '\t' ? ' '.repeat(8 - pad.length % 8) : ' '
            }
            hi += `\n${pad}^`
        }
        return hi
    }

    Kode.prototype["eval"] = function (text, file, glob)
    {
        var js

        if (_k_.empty(text))
        {
            return
        }
        js = this.compile(text,file)
        return eval(js)
    }

    Kode["compile"] = function (text, opt = {})
    {
        return (new Kode(opt)).compile(text)
    }

    Kode.prototype["compile"] = function (text, file, target)
    {
        this.text = text
        this.file = file
        this.target = target
    
        var ast, msg

        this.text = kstr.stripTags(this.text)
        if (_k_.empty(_k_.trim(this.text)))
        {
            return ''
        }
        if (this.args.verbose)
        {
            console.log(this.text)
        }
        try
        {
            ast = this.ast(this.text)
            return this.renderer.render(ast,this.file,this.target)
        }
        catch (err)
        {
            msg = ""
            if (_k_.isStr(err))
            {
                msg += err
            }
            else
            {
                msg += "[internal kode compiler error]\n"
                if (!_k_.empty(err.stack))
                {
                    msg += err.stack
                }
                else
                {
                    msg += err.message
                }
                msg += "\n"
            }
            throw msg
        }
    }

    Kode.prototype["ast"] = function (text)
    {
        var ast, blocks, tokens

        this.text = text
        tokens = this.lexer.tokenize(text)
        blocks = this.lexer.blockify(tokens)
        ast = this.parser.parse(blocks)
        ast = this.stripol.collect(ast)
        ast = this.scoper.collect(ast)
        ast = this.returner.collect(ast)
        ast = this.operator.collect(ast)
        return ast = this.errors.collect(ast)
    }

    Kode.prototype["astr"] = function (text, scopes)
    {
        return print.astr(this.ast(text),scopes)
    }

    Kode["commonDir"] = function (files)
    {
        var d, dir, dirs, f, n, p, parts

        dirs = []
        var list = _k_.list(files)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            f = list[_a_]
            dir = slash.dir(f)
            dirs.push(dir)
        }
        if (_k_.empty(dirs))
        {
            return '/'
        }
        parts = dirs[0].split('/')
        var list1 = _k_.list(dirs)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            d = list1[_b_]
            p = d.split('/')
            n = 0
            while (n < parts.length && n < p.length && parts[n] === p[n])
            {
                n++
            }
            parts = parts.slice(0,n)
        }
        return parts.join('/') || '/'
    }

    Kode["outPath"] = function (file, outdir, root)
    {
        var rel

        rel = slash.name(file)
        if (file.startsWith(root + '/'))
        {
            rel = file.slice(root.length + 1)
        }
        return slash.absolute(slash.path(outdir,slash.swapExt(rel,'js')),process.cwd())
    }

    Kode["run"] = async function (args)
    {
        var abs, absFiles, f, file, js, kode, out, res, root, text

        if (args.verbose)
        {
            console.log('Kode.run args',args)
        }
        kode = new Kode(args)
        args = kode.args
        if (args.compile || args.eval)
        {
            try
            {
                if (args.compile)
                {
                    console.log(kode.compile(args.compile))
                }
                else
                {
                    console.log(kode.eval(args.eval,'eval',global))
                }
            }
            catch (err)
            {
                console.error(err)
                process.exit(1)
            }
            process.exit(0)
        }
        absFiles = []
        var list = _k_.list(args.files)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            f = list[_a_]
            abs = slash.absolute(slash.path(f),process.cwd())
            absFiles.push(abs)
        }
        root = Kode.commonDir(absFiles)
        var list1 = _k_.list(args.files)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            file = list1[_b_]
            file = slash.absolute(slash.path(file),process.cwd())
            if (args.verbose)
            {
                console.log(gray(file))
            }
            text = await nfs.read(file)
            if (_k_.empty(text))
            {
                console.error(_k_.Y4(_k_.r2(`can't read ${_k_.R3(_k_.y5(file))}`)))
                continue
            }
            try
            {
                if (args.outdir)
                {
                    out = Kode.outPath(file,args.outdir,root)
                    if (args.verbose)
                    {
                        console.log(out)
                    }
                    js = kode.compile(text,file,out)
                    res = await nfs.write(out,js)
                    if ((res != null ? res.error : undefined))
                    {
                        console.error(_k_.R2(_k_.y3(`can't write ${_k_.R3(_k_.y6(out))}`)))
                    }
                }
                else if (args.run)
                {
                    console.log(kode.eval(text,file,global))
                }
                else
                {
                    console.log(kode.compile(text,file))
                }
            }
            catch (err)
            {
                console.log(err)
            }
        }
    }

    return Kode
})()

export default Kode;
if (((globalThis.process != null ? globalThis.process.argv : undefined) != null) && import.meta.filename === process.argv[1])
{
    args = karg(`kode
    files       **
    eval        evaluate a string and print the result
    compile     transpile a string and print the result
    outdir      transpile files into output directory
    run         execute files                               = true
    js          print transpiled js code                    = false
    map         generate inline source maps                 = true
    header      prepend output with version header          = false -H
    verbose     log more                                    = false
    debug       debug output                                = false`)
    Kode.run(args)
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29kZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9rb2RlL2tvZGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFlBQU47T0FBWSxXQUFaO09BQWlCLFdBQWpCO09BQXNCLFVBQXRCO09BQTBCLFdBQTFCOztPQUNRLFlBQVI7O09BQ0QsWUFBQTtPQUFNLFlBQUE7T0FBTSxhQUFBO09BQU8sYUFBQTtPQUFPLGNBQUE7T0FBUSxlQUFBO09BQVMsZUFBQTtPQUFTLGVBQUE7T0FBUyxhQUFBOzs7QUFFbEUsUUFBRDs7YUFFSSxNQUFJOztRQUFEOzs7OztRQUVDLEtBQUMsaUJBQUQsS0FBQztRQUNELEtBQUMsS0FBSyxtQkFBTixLQUFDLEtBQUssNEJBQVU7UUFDaEIsS0FBQyxVQUFXO1FBQ1osS0FBQyxZQUFZLE9BQU0sTUFBSyxRQUFPLFNBQVEsU0FBUTtRQUMvQyxLQUFDLFFBQVcsS0FBQyxTQUFTLFFBQVE7UUFFOUIsS0FBQyxZQUFlLE1BQVM7UUFDekIsS0FBQyxhQUFlLE9BQVM7UUFDekIsS0FBQyxhQUFlLE9BQVM7UUFDekIsS0FBQyxjQUFlLFFBQVM7UUFDekIsS0FBQyxlQUFlLFNBQVM7UUFDekIsS0FBQyxlQUFlLFNBQVM7UUFDekIsS0FBQyxhQUFlLE9BQVM7UUFDekIsS0FBQyxlQUFlLFNBQVM7OztvQkFJN0Isc0JBQVMsS0FBSTs7OztRQUVULE1BQU07d0JBRUcsZUFBQSxLQUFNLHdCQUFXLEtBQUssT0FBTzs7WUFDbEMsTUFBTSxLQUFLLE9BQU87OzZCQUNSLGVBQUEsS0FBTTs7WUFDaEIsTUFBTSxLQUFLOzs2QkFDRCxlQUFBLEtBQU0sa0NBQWMsZUFBQSxLQUFNOztZQUNwQyxNQUFNOztRQUVWLFFBQVEsS0FBQyxLQUFLLE1BQU07UUFFcEIsS0FBSztRQUNMLEtBQUs7d0JBRUksY0FBQSxJQUFLLHNCQUFTLElBQUksT0FBTyxLQUFNLElBQUksUUFBUSxNQUFNOztZQUN0RCxLQUFLLElBQUk7WUFDVCxLQUFLLElBQUk7O3dCQUVBOztZQUNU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
