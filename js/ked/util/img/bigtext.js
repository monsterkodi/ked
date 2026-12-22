var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var bigtext

import os from "os"
import fs from "fs"
import child_process from "child_process"

import kxk from "../../../kxk.js"
let slash = kxk.slash
let post = kxk.post

import config from "../config.js"


bigtext = (function ()
{
    function bigtext ()
    {}

    bigtext["raster"] = null
    bigtext["cellsz"] = null
    bigtext["masks"] = {}
    bigtext["images"] = {}
    bigtext["sync"] = function (t)
    {
        var csz, img, key

        csz = t.cellsz
        if (_k_.empty(csz))
        {
            return false
        }
        if (!(_k_.eql(csz, this.cellsz)))
        {
            for (key in this.images)
            {
                img = this.images[key]
                if (img.id)
                {
                    t.deleteImage(img.id)
                }
            }
            this.cellsz = [csz[0],csz[1]]
            this.masks = {}
            this.images = {}
        }
        return true
    }

    bigtext["mask"] = function (char, width, attr, scale)
    {
        var cellsz, key, mask, req, sync, _31_102_, _31_139_

        key = `${scale} ${width} ${(attr != null ? attr : '')} ${char}`
        mask = this.masks[key]
        if ((mask != null))
        {
            return mask
        }
        this.masks[key] = false
        req = {char:char,width:width,scale:scale,cw:this.cellsz[0],ch:this.cellsz[1],bold:(((_31_102_=(attr != null ? attr.includes('b') : undefined)) != null ? _31_102_ : false)),italic:(((_31_139_=(attr != null ? attr.includes('i') : undefined)) != null ? _31_139_ : false))}
        sync = true
        cellsz = this.cellsz
        this.raster(req,(function (mask)
        {
            if (!(_k_.eql(cellsz, this.cellsz)))
            {
                return
            }
            this.masks[key] = (mask != null ? mask : false)
            if (mask && !sync)
            {
                return post.emit('redraw')
            }
        }).bind(this))
        sync = false
        return this.masks[key] || null
    }

    bigtext["image"] = function (t, char, width, fg, attr, scale)
    {
        var b, g, h, i, key, mask, r, rgba, w

        if (!this.raster)
        {
            return
        }
        if (!this.sync(t))
        {
            return
        }
        mask = this.mask(char,width,attr,scale)
        if (!mask)
        {
            return
        }
        key = `${scale} ${width} ${(attr != null ? attr : '')} ${(fg != null ? fg : '')} ${char}`
        if (this.images[key])
        {
            return this.images[key]
        }
        w = scale * width * this.cellsz[0]
        h = scale * this.cellsz[1]
        rgba = Buffer.alloc(w * h * 4)
        ;[r,g,b] = (!_k_.empty((fg)) ? fg : [255,255,255])
        for (i = 0; i < w * h; i++)
        {
            rgba[i * 4] = r
            rgba[i * 4 + 1] = g
            rgba[i * 4 + 2] = b
            rgba[i * 4 + 3] = mask[i]
        }
        return this.images[key] = {name:'bigtext',w:w,h:h,rgba:rgba}
    }

    bigtext["kittyFonts"] = function (text)
    {
        var face, faces, fonts, key, line, m, pair, re, spec, value, _81_40_, _81_50_

        faces = {font_family:'regular',bold_font:'bold',italic_font:'italic',bold_italic_font:'bolditalic'}
        fonts = {}
        var list = _k_.list(text.split('\n'))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            line = list[_a_]
            m = /^\s*(font_family|bold_font|italic_font|bold_italic_font)\s+(.+?)\s*$/.exec(line)
            if (!m)
            {
                continue
            }
            face = faces[m[1]]
            value = m[2]
            if (value === 'auto')
            {
                delete fonts[face]
                continue
            }
            if (/\b(family|style|postscript_name)=/.test(value))
            {
                spec = {}
                re = /(\w+)=(?:'([^']*)'|"([^"]*)"|(\S+))/g
                while (pair = re.exec(value))
                {
                    key = (pair[1] === 'postscript_name' ? 'postscript' : pair[1])
                    if (_k_.in(key,['family','style','postscript']))
                    {
                        spec[key] = ((_81_40_=pair[2]) != null ? _81_40_ : ((_81_50_=pair[3]) != null ? _81_50_ : pair[4]))
                    }
                }
                fonts[face] = spec
            }
            else
            {
                fonts[face] = {family:value}
            }
        }
        return fonts
    }

    bigtext["kittyConf"] = function ()
    {
        var dir, _89_49_

        dir = ((_89_49_=process.env.KITTY_CONFIG_DIRECTORY) != null ? _89_49_ : slash.path(os.homedir(),'.config/kitty'))
        try
        {
            return fs.readFileSync(slash.path(dir,'kitty.conf'),'utf8')
        }
        catch (err)
        {
            return ''
        }
    }

    bigtext["start"] = function ()
    {
        var bin, fail, failed, font, fonts, nextId, proc, queue, send, spawn, src, stat, waiting, _101_22_

        if (process.platform !== 'darwin')
        {
            return
        }
        fonts = this.kittyFonts(this.kittyConf())
        if (config.get('scale.font'))
        {
            fonts.regular = {family:config.get('scale.font')}
        }
        fonts.regular = ((_101_22_=fonts.regular) != null ? _101_22_ : {family:'Menlo'})
        font = JSON.stringify(fonts)
        src = slash.path(_k_.dir(),'../../../../kode/ked/util/img/bigtext.swift')
        if (!fs.existsSync(src))
        {
            return
        }
        stat = fs.statSync(src)
        bin = slash.path(os.tmpdir(),`ked-bigtext-${parseInt(stat.mtimeMs)}`)
        proc = null
        failed = false
        queue = []
        waiting = {}
        nextId = 0
        send = function (line)
        {
            if (proc)
            {
                return proc.stdin.write(line + '\n')
            }
            else
            {
                return queue.push(line)
            }
        }
        this.raster = function (req, done)
        {
            if (failed)
            {
                return done(null)
            }
            nextId += 1
            waiting[nextId] = done
            return send(JSON.stringify({id:nextId,c:req.char,s:req.scale,w:req.width,cw:req.cw,ch:req.ch,b:req.bold,i:req.italic}))
        }
        fail = function ()
        {
            var done, id

            failed = true
            for (id in waiting)
            {
                done = waiting[id]
                done(null)
            }
            return waiting = {}
        }
        spawn = function ()
        {
            var line, rest

            proc = child_process.spawn(bin,[font],{stdio:['pipe','pipe','ignore']})
            proc.on('error',fail)
            proc.on('exit',fail)
            proc.stdin.on('error',fail)
            rest = ''
            proc.stdout.on('data',function (data)
            {
                var body, done, id, line, lines, sp

                lines = (rest + data.toString()).split('\n')
                rest = lines.pop()
                var list = _k_.list(lines)
                for (var _a_ = 0; _a_ < list.length; _a_++)
                {
                    line = list[_a_]
                    sp = line.indexOf(' ')
                    id = parseInt(line.slice(0, typeof sp === 'number' ? sp : -1))
                    done = waiting[id]
                    if (!done)
                    {
                        continue
                    }
                    delete waiting[id]
                    body = line.slice(sp + 1)
                    done(((body === '-') ? null : Buffer.from(body,'base64')))
                }
            })
            var list = _k_.list(queue)
            for (var _b_ = 0; _b_ < list.length; _b_++)
            {
                line = list[_b_]
                proc.stdin.write(line + '\n')
            }
            return queue = []
        }
        if (fs.existsSync(bin))
        {
            return spawn()
        }
        else
        {
            return child_process.execFile('swiftc',['-O',src,'-o',bin],function (err)
            {
                if (err)
                {
                    return fail()
                }
                else
                {
                    return spawn()
                }
            })
        }
    }

    return bigtext
})()

export default bigtext;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYmlndGV4dC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcvYmlndGV4dC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQUksU0FBQTtPQUFHLFNBQUE7T0FBRyxvQkFBQTs7T0FDRyxVQUFBO0lBQU07SUFBTTs7T0FDbEIsYUFBQTs7O0FBRU4sV0FBRDs7Ozs7SUFFSSxTQUFDLFdBQVM7SUFDVixTQUFDLFdBQVM7SUFDVixTQUFDO0lBQ0QsU0FBQztJQUVELFNBQUMsbUJBQU07Ozs7UUFFSCxNQUFNLEVBQUU7c0JBQ1M7O21CQUFmOztzQkFDTSxLQUFRLEtBQUM7O2lCQUNULE9BQVcsS0FBQzs7Z0JBQVIsTUFBTyxLQUFDO29CQUNZLElBQUk7O29CQUE1QixFQUFFLFlBQVksSUFBSTs7O1lBQ3RCLEtBQUMsVUFBVSxJQUFJLEdBQUcsSUFBSTtZQUN0QixLQUFDO1lBQ0QsS0FBQzs7ZUFDTDs7O0lBRUosU0FBQyxtQkFBTSxNQUFLLE9BQU0sTUFBSzs7OztRQUVuQixTQUFTLFNBQVMsVUFBUyxlQUFBLE9BQU8sT0FBTTtRQUN4QyxPQUFPLEtBQUMsTUFBTTthQUNKOzttQkFBUjs7UUFFRixLQUFDLE1BQU0sT0FBTztRQUNkLE9BQU0sS0FBSyxLQUFLLE1BQU0sTUFBTSxNQUFNLE1BQU0sR0FBRyxLQUFDLE9BQU8sR0FBRyxHQUFHLEtBQUMsT0FBTyxHQUFHLGtCQUFNLGVBQUEsS0FBTSxTQUFTLHdDQUFPLFFBQU8sb0JBQVEsZUFBQSxLQUFNLFNBQVMsd0NBQU87UUFDckksT0FBTztRQUNQLFNBQVMsS0FBQztRQUNWLEtBQUMsT0FBTyxlQUFLOzswQkFDQyxRQUFXLEtBQUM7Ozs7WUFDdEIsS0FBQyxNQUFNLFFBQU8sZUFBQSxPQUFPO2dCQUNDLFNBQWE7O3VCQUFuQyxLQUFLLEtBQUs7OztRQUNkLE9BQU87ZUFDUCxLQUFDLE1BQU0sUUFBUTs7O0lBRW5CLFNBQUMsb0JBQU8sR0FBRSxNQUFLLE9BQU0sSUFBRyxNQUFLOzs7O2FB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
