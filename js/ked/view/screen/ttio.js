var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, noon: function (obj) { 
    var pad = function (s, l) { while (s.length < l) { s += ' ' }; return s }; 
    var esc = function (k, arry) { var es, sp; if (0 <= k.indexOf('\n')) { sp = k.split('\n'); es = sp.map(function (s) { return esc(s,arry) }); es.unshift('...'); es.push('...'); return es.join('\n') } if (k === '' || k === '...' || _k_.in(k[0],[' ','#','|']) || _k_.in(k[k.length - 1],[' ','#','|'])) { k = '|' + k + '|' } else if (arry && /  /.test(k)) { k = '|' + k + '|' }; return k }; 
    var pretty = function (o, ind, seen) { var k, kl, l, v, mk = 4; if (Object.keys(o).length > 1) { for (k in o) { if (Object.hasOwn(o,k)) { kl = parseInt(Math.ceil((k.length + 2) / 4) * 4); mk = Math.max(mk,kl); if (mk > 32) { mk = 32; break } } } }; l = []; var keyValue = function (k, v) { var i, ks, s, vs; s = ind; k = esc(k,true); if (k.indexOf('  ') > 0 && k[0] !== '|') { k = '|'+k+'|' } else if (k[0] !== '|' && k[k.length - 1] === '|') { k = '|' + k } else if (k[0] === '|' && k[k.length - 1] !== '|') { k += '|' }; ks = pad(k,Math.max(mk,k.length + 2)); i = pad(ind + '    ',mk); s += ks; vs = toStr(v,i,false,seen); if (vs[0] === '\n') { while (s[s.length - 1] === ' ') { s = s.substr(0,s.length - 1) } }; s += vs; while (s[s.length - 1] === ' ') { s = s.substr(0,s.length - 1) }; return s }; for (k in o) { if (Object.hasOwn(o,k)) { l.push(keyValue(k,o[k])) } }; return l.join('\n') }; 
    var toStr = function (o, ind = '', arry = false, seen = []) { var s, t, v; if (!(o != null)) { if (o === null) { return 'null' }; if (o === undefined) { return 'undefined' }; return '<?>' }; switch (t = typeof(o)) { case 'string': {return esc(o,arry)}; case 'object': { if (_k_.in(o,seen)) { return '<v>' }; seen.push(o); if ((o.constructor != null ? o.constructor.name : undefined) === 'Array') { s = ind !== '' && arry && '.' || ''; if (o.length && ind !== '') { s += '\n' }; s += (function () { var result = []; var list = _k_.list(o); for (var li = 0; li < list.length; li++)  { v = list[li];result.push(ind + toStr(v,ind + '    ',true,seen))  } return result }).bind(this)().join('\n') } else if ((o.constructor != null ? o.constructor.name : undefined) === 'RegExp') { return o.source } else { s = (arry && '.\n') || ((ind !== '') && '\n' || ''); s += pretty(o,ind,seen) }; return s } default: return String(o) }; return '<???>' }; 
    return toStr(obj);
}}

var TTIO

import kxk from "../../../kxk.js"
let events = kxk.events
let post = kxk.post
let nfs = kxk.nfs

import keyscript from "../../util/keyscript.js"

import rounded from "../../util/img/rounded.js"

import placements from "./placements.js"

import zlib from "zlib"


TTIO = (function ()
{
    _k_.extend(TTIO, events)
    function TTIO (opt)
    {
        var cols, rows, _28_37_, _29_37_, _30_37_, _32_24_, _33_24_, _68_33_, _81_39_

        this["onData"] = this["onData"].bind(this)
        this["parseData"] = this["parseData"].bind(this)
        this["emitMouseEvent"] = this["emitMouseEvent"].bind(this)
        this["dragPixel"] = this["dragPixel"].bind(this)
        this["parseMouse"] = this["parseMouse"].bind(this)
        this["setPointerStyle"] = this["setPointerStyle"].bind(this)
        this["onPointer"] = this["onPointer"].bind(this)
        this["keyEventForCombo"] = this["keyEventForCombo"].bind(this)
        this["keyEventForChar"] = this["keyEventForChar"].bind(this)
        this["parseRaw"] = this["parseRaw"].bind(this)
        this["parseEsc"] = this["parseEsc"].bind(this)
        this["parseCsi"] = this["parseCsi"].bind(this)
        this["onResize"] = this["onResize"].bind(this)
        this["restore"] = this["restore"].bind(this)
        this["store"] = this["store"].bind(this)
        this["syncEnd"] = this["syncEnd"].bind(this)
        this["syncStart"] = this["syncStart"].bind(this)
        this["showCursor"] = this["showCursor"].bind(this)
        this["hideCursor"] = this["hideCursor"].bind(this)
        this["requestCursor"] = this["requestCursor"].bind(this)
        this["setCursor"] = this["setCursor"].bind(this)
        this["hideStaleImgs"] = this["hideStaleImgs"].bind(this)
        this["onEnd"] = this["onEnd"].bind(this)
        this["play"] = this["play"].bind(this)
        this["steps"] = this["steps"].bind(this)
        this["onInputData"] = this["onInputData"].bind(this)
        this["onHeadlessResize"] = this["onHeadlessResize"].bind(this)
        this["liveSize"] = this["liveSize"].bind(this)
        this["rows"] = this["rows"].bind(this)
        this["cols"] = this["cols"].bind(this)
        this["clear"] = this["clear"].bind(this)
        this["detach"] = this["detach"].bind(this)
        this["written"] = this["written"].bind(this)
        this["placedImages"] = this["placedImages"].bind(this)
        this["send"] = this["send"].bind(this)
        this["write"] = this["write"].bind(this)
        opt = (opt != null ? opt : {})
        this.headless = ((_28_37_=opt.headless) != null ? _28_37_ : false)
        this.input = ((_29_37_=opt.input) != null ? _29_37_ : true)
        this.textSizing = ((_30_37_=opt.textSizing) != null ? _30_37_ : !this.headless)
        cols = ((_32_24_=opt.cols) != null ? _32_24_ : 0)
        rows = ((_33_24_=opt.rows) != null ? _33_24_ : 0)
        if (!cols && !_k_.empty(process.env.COLUMNS))
        {
            cols = parseInt(process.env.COLUMNS)
        }
        if (!rows && !_k_.empty(process.env.LINES))
        {
            rows = parseInt(process.env.LINES)
        }
        if (cols !== cols || cols < 1)
        {
            cols = 80
        }
        if (rows !== rows || rows < 1)
        {
            rows = 24
        }
        this.size = [cols,rows]
        this.out = []
        this.tracker = new placements()
        this.inputChunks = []
        this.hasFocus = true
        this.imgIds = 100
        this.imgNames = {}
        this.lastplImgs = {}
        this.placedImgs = {}
        this.plargs = {}
        this.hiddenImgs = {}
        this.APC_END = Buffer.from('\x1b\\')
        this.modifiers = ['cmd','ctrl','alt','shift']
        this.activeMods = {}
        if (this.headless)
        {
            this.live = opt.live && process.stdin.isTTY
            this.input = this.input && !process.stdin.isTTY
            this.cellsz = ((_68_33_=opt.cellsz) != null ? _68_33_ : [10,20])
            if (this.input)
            {
                process.stdin.on('data',this.onInputData)
                process.stdin.on('end',this.onEnd)
            }
            if (this.live)
            {
                process.stdin.setRawMode(true)
                process.stdout.write('\x1b[?1049h\x1b[?7l\x1b[>1u\x1b[=31;1u')
                process.on('exit',function ()
                {
                    process.stdout.write('\x1b[<u\x1b[?7h\x1b[?1049l')
                    return process.stdin.setRawMode(false)
                })
                process.stdin.on('data',this.onData)
                this.reserve = ((_81_39_=opt.reserve) != null ? _81_39_ : 0)
                this.liveSize()
                process.stdout.on('resize',(function ()
                {
                    this.liveSize()
                    return this.onHeadlessResize()
                }).bind(this))
            }
            setTimeout(this.onHeadlessResize,0)
        }
        else
        {
            this.store()
            this.hideCursor()
            if (process.stdin.isTTY)
            {
                process.stdin.setRawMode(true)
            }
            this.write('\x1b[?1000h')
            this.write('\x1b[?1002h')
            this.write('\x1b[?1003h')
            this.write('\x1b[?1004h')
            this.write('\x1b[?1006h')
            this.write('\x1b[?1016h')
            this.write('\x1b[?1049h')
            this.write('\x1b[?7l')
            this.write('\x1b[?2004h')
            this.write('\x1b[>1s')
            this.write('\x1b[>1u')
            this.write('\x1b[=31;1u')
            process.stdout.on('resize',this.onResize)
            process.stdin.on('data',this.onData)
            post.on('pointer',this.onPointer)
            this.setTitle('kėd')
            setTimeout(this.onResize,10)
        }
        return TTIO.__super__.constructor.apply(this, arguments)
    }

    TTIO.prototype["write"] = function (str)
    {
        if (this.frame)
        {
            this.frame.push(str)
            return
        }
        this.unframed = true
        return this.send(str)
    }

    TTIO.prototype["send"] = function (str)
    {
        if (this.headless)
        {
            this.out.push(str)
            return
        }
        return process.stdout.write(str)
    }

    TTIO.prototype["placedImages"] = function ()
    {
        return this.tracker.list()
    }

    TTIO.prototype["written"] = function ()
    {
        return this.out.join('')
    }

    TTIO.prototype["detach"] = function ()
    {
        process.stdout.removeListener('resize',this.onResize)
        process.stdin.removeListener('data',this.onData)
        process.stdin.removeListener('data',this.onInputData)
        process.stdin.removeListener('end',this.onEnd)
        post.removeListener('pointer',this.onPointer)
        this.clear()
        this.deleteAllImages()
        this.write('\x1b]22;default\x1b\\')
        this.write('\x1b[>0s')
        this.write('\x1b[<u')
        this.write('\x1b[?1000l')
        this.write('\x1b[?1002l')
        this.write('\x1b[?1003l')
        this.write('\x1b[?1004l')
        this.write('\x1b[?1006l')
        this.write('\x1b[?1016l')
        this.write('\x1b[?1049l')
        this.write('\x1b[?7h')
        this.write('\x1b[?2004l')
        this.showCursor()
        this.restore()
        if (!this.headless && process.stdin.isTTY)
        {
            process.stdin.setRawMode(false)
            return process.stdin.pause()
        }
    }

    TTIO.prototype["clear"] = function ()
    {
        this.syncEnd()
        this.write('\x1b[2J')
        return this.write('\x1b[H')
    }

    TTIO.prototype["cols"] = function ()
    {
        return (this.headless ? this.size[0] : process.stdout.columns)
    }

    TTIO.prototype["rows"] = function ()
    {
        return (this.headless ? this.size[1] : process.stdout.rows)
    }

    TTIO.prototype["liveSize"] = function ()
    {
        this.size = [process.stdout.columns,_k_.max(1,process.stdout.rows - this.reserve)]
        return process.stdout.write('\x1b[14t')
    }

    TTIO.prototype["onHeadlessResize"] = function ()
    {
        return this.emit('resize',this.cols(),this.rows(),this.pixels,this.cellsz)
    }

    TTIO.prototype["onInputData"] = function (data)
    {
        return this.inputChunks.push(data)
    }

    TTIO.prototype["steps"] = function ()
    {
        var text

        if (_k_.empty(this.inputChunks))
        {
            return
        }
        text = Buffer.concat(this.inputChunks).toString('utf8')
        this.inputChunks = []
        return keyscript.steps(text)
    }

    TTIO.prototype["play"] = function (bytes)
    {
        return this.onData(Buffer.from(bytes))
    }

    TTIO.prototype["onEnd"] = function ()
    {
        return this.emit('end')
    }

    TTIO.prototype["setTitle"] = function (t)
    {
        return this.write(`\x1b]2;${t}\x1b\\`)
    }

    TTIO.prototype["place"] = function (id, pid, x, y, opt)
    {
        var ph, pw, px, py, spot, src, sy, z, _218_21_, _219_21_, _220_21_, _221_21_, _222_21_, _223_21_

        px = ((_218_21_=(opt != null ? opt.px : undefined)) != null ? _218_21_ : 0)
        py = ((_219_21_=(opt != null ? opt.py : undefined)) != null ? _219_21_ : 0)
        sy = ((_220_21_=(opt != null ? opt.sy : undefined)) != null ? _220_21_ : 0)
        pw = ((_221_21_=(opt != null ? opt.pw : undefined)) != null ? _221_21_ : 0)
        ph = ((_222_21_=(opt != null ? opt.ph : undefined)) != null ? _222_21_ : 0)
        z = ((_223_21_=(opt != null ? opt.z : undefined)) != null ? _223_21_ : 0)
        spot = {i:id,p:pid,x:x,y:y,h:ph,px:px,py:py,pw:pw,ph:ph,sy:sy,z:z}
        if ((opt != null ? opt.sx : undefined))
        {
            spot.sx = opt.sx
        }
        this.tracker.add(spot)
        src = (((opt != null ? opt.sy : undefined) != null) ? `,y=${sy}` : '')
        if ((opt != null ? opt.sx : undefined))
        {
            src = `,x=${opt.sx}${src}`
        }
        this.setCursor(x,y)
        return this.write(`\x1b_Gq=1,a=p,i=${id},p=${pid},X=${px},Y=${py}${src},w=${pw},h=${ph},z=${z},C=1\x1b\\`)
    }

    TTIO.prototype["placeBelow"] = function (id, pid, x, y, py, opt)
    {
        opt.py = py % this.cellsz[1]
        return this.place(id,pid,x,y + parseInt(py / this.cellsz[1]),opt)
    }

    TTIO.prototype["placeLineImage"] = function (id, cx, y, py, ry, iw)
    {
        var placement

        for (placement = 0; placement < ry; placement++)
        {
            this.placeBelow(id,placement + 1,cx,y,py + placement,{pw:iw,ph:1})
        }
    }

    TTIO.prototype["placeRowsImage"] = function (id, cx, y, py, skip, ry, rowH, iw)
    {
        var placement

        for (placement = 0; placement < ry; placement++)
        {
            this.placeBelow(id,placement + 1,cx,y,py + placement,{sy:parseInt((skip + placement) / rowH),pw:iw,ph:1})
        }
    }

    TTIO.prototype["placeImageSlice"] = function (id, cx, y, py, srcY, srcH, iw)
    {
        return this.placeBelow(id,1,cx,y,py,{sy:srcY,pw:iw,ph:srcH})
    }

    TTIO.prototype["placeImageOverlay"] = function (id, x, y, py, pw, ph)
    {
        var _258_19_

        this.overlayID = ((_258_19_=this.overlayID) != null ? _258_19_ : this.sendImg(rounded.rect(300,400,0,[255,255,255,2]),null,'overlay'))
        return this.placeOverlay(this.overlayID,id,x,y,py,pw,ph)
    }

    TTIO.prototype["placeCellRectOverlay"] = function (id, x, y, py, pw, ph)
    {
        var _264_27_

        this.cellRectOverlayID = ((_264_27_=this.cellRectOverlayID) != null ? _264_27_ : this.sendImg(rounded.rect(300,400,0,[255,255,255,100]),null,'cellrect'))
        return this.placeOverlay(this.cellRectOverlayID,id,x,y,py,pw,ph)
    }

    TTIO.prototype["placeOverlay"] = function (imgId, id, x, y, py, pw, ph)
    {
        return this.placeBelow(imgId,id,x,y,py,{pw:pw,ph:ph,z:1000})
    }

    TTIO.prototype["hideImageOverlay"] = function (id)
    {
        return this.hideOverlay(this.overlayID,id)
    }

    TTIO.prototype["hideCellRectOverlay"] = function (id)
    {
        return this.hideOverlay(this.cellRectOverlayID,id)
    }

    TTIO.prototype["hideOverlay"] = function (imgId, id)
    {
        if (_k_.empty(imgId))
        {
            return
        }
        return this.unplace(imgId,id)
    }

    TTIO.prototype["unplace"] = function (id, pid)
    {
        this.tracker.remove(parseInt(id),pid)
        return this.write(`\x1b_Gq=1,a=d,d=i,i=${id},p=${pid}\x1b\\`)
    }

    TTIO.prototype["sendImg"] = function (img, id, name)
    {
        var base64, chunk, chunks, format, i, more, _293_40_

        if (_k_.empty(id))
        {
            this.imgIds += 1
            id = this.imgIds
        }
        this.imgNames[id] = (name != null ? name : ((_293_40_=img.name) != null ? _293_40_ : 'image'))
        if (img.rgba)
        {
            base64 = zlib.deflateSync(img.rgba).toString('base64')
            format = `f=32,s=${img.w},v=${img.h},o=z`
        }
        else
        {
            base64 = img.png.toString('base64')
            format = 'f=100'
        }
        if (base64.length > 4096)
        {
            chunks = Math.ceil(base64.length / 4096)
            for (i = 0; i < chunks; i++)
            {
                chunk = base64.slice(i * 4096, typeof _k_.min((i + 1) * 4096,base64.length) === 'number' ? _k_.min((i + 1) * 4096,base64.length) : -1)
                more = (i === chunks - 1 ? 0 : 1)
                if (i === 0)
                {
                    this.write(`\x1b_Gq=1,i=${id},${format},m=${more};${chunk}\x1b\\`)
                }
                else
                {
                    this.write(`\x1b_Gq=1,m=${more};${chunk}\x1b\\`)
                }
            }
        }
        else
        {
            this.write(`\x1b_Gq=1,i=${id},${format};${base64}\x1b\\`)
        }
        img.id = id
        return id
    }

    TTIO.prototype["placeImg"] = function (img, x, y, px, py, pw, ph, z, sy = 0, sx = 0)
    {
        var placed, _328_32_, _338_16_, _341_28_

        if (_k_.empty(img.id))
        {
            this.sendImg(img)
        }
        px = (px != null ? px : 0)
        py = (py != null ? py : 0)
        pw = (pw != null ? pw : this.cellsz[0])
        ph = (ph != null ? ph : this.cellsz[1])
        if (placed = (this.lastplImgs[img.id] != null ? this.lastplImgs[img.id][[x,y,px,py,pw,ph,sy,sx]] : undefined))
        {
            this.placedImgs[img.id] = ((_328_32_=this.placedImgs[img.id]) != null ? _328_32_ : {})
            this.placedImgs[img.id][[x,y,px,py,pw,ph,sy,sx]] = placed
            return [img.id,placed]
        }
        if (placed = (this.placedImgs[img.id] != null ? this.placedImgs[img.id][[x,y,px,py,pw,ph,sy,sx]] : undefined))
        {
            return [img.id,placed]
        }
        img.pid = ((_338_16_=img.pid) != null ? _338_16_ : 0)
        img.pid++
        this.placedImgs[img.id] = ((_341_28_=this.placedImgs[img.id]) != null ? _341_28_ : {})
        this.placedImgs[img.id][[x,y,px,py,pw,ph,sy,sx].toString()] = img.pid
        z = (z != null ? z : 1000)
        this.plargs[[img.id,img.pid]] = [x,y,px,py,pw,ph,z,sy,sx]
        this.place(img.id,img.pid,x,y,{px:px,py:py,sy:(sy || null),sx:sx,pw:pw,ph:ph,z:z})
        return [img.id,img.pid]
    }

    TTIO.prototype["hideImg"] = function (id, pl)
    {
        var args

        if (this.hiddenImgs[[id,pl]])
        {
            return
        }
        if (args = this.plargs[[id,pl]])
        {
            delete this.plargs[[id,pl]]
            this.hiddenImgs[[id,pl]] = args
        }
        return this.unplace(id,pl)
    }

    TTIO.prototype["showImg"] = function (id, pl)
    {
        var args, ph, pw, px, py, sx, sy, x, y, z

        args = this.hiddenImgs[[id,pl]]
        if (_k_.empty(args))
        {
            return
        }
        delete this.hiddenImgs[[id,pl]]
        this.plargs[[id,pl]] = args
        ;[x,y,px,py,pw,ph,z,sy,sx] = args
        return this.place(parseInt(id),pl,x,y,{px:px,py:py,sy:(sy || null),sx:sx,pw:pw,ph:ph,z:z})
    }

    TTIO.prototype["removeImgs"] = function ()
    {
        var iid, plid, pos, posplids

        for (iid in this.lastplImgs)
        {
            posplids = this.lastplImgs[iid]
            for (pos in posplids)
            {
                plid = posplids[pos]
                if (!(this.placedImgs[iid] != null ? this.placedImgs[iid][pos] : undefined))
                {
                    this.hideImg(iid,plid)
                    delete this.hiddenImgs[[iid,plid]]
                }
            }
        }
        this.lastplImgs = this.placedImgs
        return this.placedImgs = {}
    }

    TTIO.prototype["hideStaleImgs"] = function (z)
    {
        var args, iid, plid, pos, posplids

        for (iid in this.lastplImgs)
        {
            posplids = this.lastplImgs[iid]
            for (pos in posplids)
            {
                plid = posplids[pos]
                args = this.plargs[[iid,plid]]
                if (_k_.empty(args))
                {
                    continue
                }
                if (args[6] !== z)
                {
                    continue
                }
                if ((this.placedImgs[iid] != null ? this.placedImgs[iid][pos] : undefined))
                {
                    continue
                }
                this.hideImg(iid,plid)
                delete this.lastplImgs[iid][pos]
            }
        }
    }

    TTIO.prototype["hideImage"] = function (id)
    {
        this.tracker.remove(parseInt(id))
        return this.write(`\x1b_Gq=1,a=d,d=i,i=${id}\x1b\\`)
    }

    TTIO.prototype["hideImagesInRange"] = function (start, end)
    {
        this.tracker.removeRange(start,end)
        return this.write(`\x1b_Gq=2,a=d,d=r,x=${start},y=${end}\x1b\\`)
    }

    TTIO.prototype["deleteAllImages"] = function ()
    {
        this.tracker.clear()
        return this.write('\x1b_Gq=2,a=d,d=A\x1b\\')
    }

    TTIO.prototype["deleteImage"] = function (id)
    {
        this.tracker.remove(parseInt(id))
        return this.write(`\x1b_Gq=1,a=d,d=I,i=${id}\x1b\\`)
    }

    TTIO.prototype["deleteImagesInRange"] = function (start, end)
    {
        if (!(_k_.isNum(start)))
        {
            return console.log(`range start '${start}' not a number`)
        }
        if (!(_k_.isNum(end)))
        {
            return console.log(`range end '${end}' not a number`)
        }
        this.tracker.removeRange(start,end)
        return this.write(`\x1b_Gq=2,a=d,d=R,x=${start},y=${end}\x1b\\`)
    }

    TTIO.prototype["sendImageData"] = function (data, id, w, h, bytesperpixel = 3)
    {
        var base64, chunk, chunks, i

        this.imgNames[id] = 'map'
        base64 = data.toString('base64')
        if (base64.length > 4096)
        {
            chunk = base64.slice(0, 4096)
            this.write(`\x1b_Gq=1,i=${id},p=${id},f=${8 * bytesperpixel},s=${w},v=${h},m=1;${chunk}\x1b\\`)
            chunks = Math.ceil(base64.length / 4096)
            for (i = 1; i < chunks; i++)
            {
                chunk = base64.slice(i * 4096, typeof _k_.min((i + 1) * 4096,base64.length) === 'number' ? _k_.min((i + 1) * 4096,base64.length) : -1)
                this.write(`\x1b_Gq=1,m=${((i === chunks - 1) ? 0 : 1)};${chunk}\x1b\\`)
            }
        }
        else
        {
            return this.write(`\x1b_Gq=1,i=${id},p=${id},f=${8 * bytesperpixel},s=${w},v=${h};${base64}\x1b\\`)
        }
    }

    TTIO.prototype["setCursor"] = function (x, y)
    {
        return this.write(`\x1b[${y + 1};${x + 1}H`)
    }

    TTIO.prototype["requestCursor"] = function ()
    {
        return this.write("\x1b[6n")
    }

    TTIO.prototype["hideCursor"] = function ()
    {
        return this.write('\x1b[?25l')
    }

    TTIO.prototype["showCursor"] = function (show = true)
    {
        if (show)
        {
            return this.write('\x1b[?25h')
        }
        else
        {
            return this.hideCursor()
        }
    }

    TTIO.prototype["syncStart"] = function ()
    {
        return this.frame = []
    }

    TTIO.prototype["syncEnd"] = function ()
    {
        var frame

        if (!this.frame)
        {
            return this.send('\x1b[?2026l')
        }
        frame = this.frame.join('')
        this.frame = null
        if (_k_.empty(frame))
        {
            return
        }
        if (frame === this.lastFrame && !this.unframed)
        {
            return
        }
        this.lastFrame = frame
        this.unframed = false
        return this.send('\x1b[?2026h' + frame + '\x1b[?2026l')
    }

    TTIO.prototype["store"] = function ()
    {
        return this.write('\x1b7')
    }

    TTIO.prototype["restore"] = function ()
    {
        return this.write('\x1b8')
    }

    TTIO.prototype["onResize"] = function ()
    {
        this.emit('preResize')
        return this.write('\x1b[14t')
    }

    TTIO.prototype["parseKitty"] = function (csi, data)
    {
        var char, code, combo, di, event, key, mbit, mods, splt, type

        if (!(_k_.in(csi.slice(-1)[0],'uABCDFH~')))
        {
            if (_k_.in(':3u',csi))
            {
                console.log('?????',data.length)
                for (di = 1; di < data.length; di++)
                {
                    console.log(`${di} 0x${data[di].toString(16)} ${String.fromCodePoint(data[di])}`)
                }
            }
            return
        }
        key = ((function ()
        {
            switch (csi.slice(-1)[0])
            {
                case 'A':
                    return 'up'

                case 'B':
                    return 'down'

                case 'D':
                    return 'left'

                case 'C':
                    return 'right'

                case 'H':
                    return 'home'

                case 'F':
                    return 'end'

            }

        }).bind(this))()
        if (csi.slice(-1)[0] === '~')
        {
            key = ((function ()
            {
                switch (csi.slice(0, -1).split(';')[0])
                {
                    case '3':
                        return 'delete'

                    case '5':
                        return 'pageup'

                    case '6':
                        return 'pagedown'

                    case '13':
                        return 'f3'

                    case '15':
                        return 'f5'

                    case '17':
                        return 'f6'

                    case '18':
                        return 'f7'

                    case '19':
                        return 'f8'

                }

            }).bind(this))()
        }
        char = ''
        if (csi.slice(-1)[0] === 'u')
        {
            code = parseInt(csi)
            if (_k_.empty(code))
            {
                return
            }
            key = ((function ()
            {
                switch (code)
                {
                    case 9:
                        return 'tab'

                    case 27:
                        return 'esc'

                    case 32:
                        return 'space'

                    case 13:
                        return 'return'

                    case 127:
                        return 'backspace'

                    case 57441:
                        return 'shift'

                    case 57442:
                        return 'ctrl'

                    case 57443:
                        return 'alt'

                    case 57444:
                        return 'cmd'

                    default:
                        return String.fromCodePoint(code)
                }

            }).bind(this))()
            char = ((function ()
            {
                switch (key)
                {
                    case 'tab':
                        return '\t'

                    case 'return':
                        return '\n'

                    case 'space':
                        return ' '

                    default:
                        return ''
                }

            }).bind(this))()
        }
        mods = []
        type = 'press'
        splt = csi.slice(0, -1).split(';')
        if (splt.length > 1)
        {
            if (splt[1].endsWith(':2'))
            {
                type = 'repeat'
            }
            if (splt[1].endsWith(':3'))
            {
                type = 'release'
            }
            if (splt.length > 2)
            {
                code = parseInt(splt[2])
                if (!_k_.empty(code))
                {
                    char = String.fromCodePoint(code)
                }
            }
            mbit = parseInt(splt[1]) - 1
            if (mbit & 0x1)
            {
                mods.push('shift')
            }
            if (mbit & 0x4)
            {
                mods.push('ctrl')
            }
            if (mbit & 0x2)
            {
                mods.push('alt')
            }
            if (mbit & 0x8)
            {
                mods.push('cmd')
            }
        }
        if (!(_k_.in(key,mods)))
        {
            mods.push(key)
        }
        combo = mods.join('+')
        if (_k_.empty(char) && key.length === 1 && key.charCodeAt(0) >= 32 && !(_k_.in('ctrl',mods) || _k_.in('alt',mods) || _k_.in('cmd',mods)))
        {
            if (_k_.in('shift',mods))
            {
                char = key.toUpperCase()
            }
            else
            {
                char = key
            }
        }
        event = {key:key,combo:combo,type:type,char:char}
        return event
    }

    TTIO.prototype["parseCsi"] = function (csi)
    {
        switch (csi)
        {
            case 'H':
                return this.keyEventForCombo('home')

            case 'F':
                return this.keyEventForCombo('end')

            case '3~':
                return this.keyEventForCombo('delete')

            case '5~':
                return this.keyEventForCombo('pageup')

            case '6~':
                return this.keyEventForCombo('pagedown')

            case 'Z':
                return this.keyEventForCombo('shift+z','Z')

            case 'Q':
                return this.keyEventForCombo('f2')

            case 'S':
                return this.keyEventForCombo('f4')

            case 'I':
                this.hasFocus = true
                this.activeMods = {}
                post.emit('window.focus')
                return {type:'focus'}

            case 'O':
                this.hasFocus = false
                this.activeMods = {}
                post.emit('window.blur')
                return {type:'focus'}

        }

        return null
    }

    TTIO.prototype["parseEsc"] = function (esc)
    {
        var code, combo, event, key

        if (esc.length === 1)
        {
            code = esc.charCodeAt(0)
            if ((1 <= code && code <= 26))
            {
                key = String.fromCharCode(code + 96)
                return this.keyEventForCombo(`alt+cmd+${key}`)
            }
            if (esc === '\\')
            {
                return
            }
            if ((32 <= code && code <= 126))
            {
                key = esc.toLowerCase()
                combo = 'alt'
                if (esc !== key)
                {
                    combo += '+shift'
                }
                combo += `+${key}`
                return this.keyEventForCombo(combo,esc)
            }
        }
        else
        {
            if (esc.startsWith('_G'))
            {
                return
            }
        }
        switch (esc)
        {
            case 'OP':
                return this.keyEventForCombo('f1')

            case 'OQ':
                return this.keyEventForCombo('f2')

            case 'OR':
                return this.keyEventForCombo('f3')

            case 'OS':
                return this.keyEventForCombo('f4')

            default:
                console.log('esc',esc.charCodeAt(0),esc.length)
        }

        if (event = this.keyEventForChar(esc))
        {
            return event
        }
        console.log('---- esc',esc)
        return null
    }

    TTIO.prototype["parseRaw"] = function (raw)
    {
        var char, event

        if (raw.length === 1)
        {
            switch (raw[0])
            {
                case 0x9:
                    return this.keyEventForCombo('tab')

                case 0xd:
                    return this.keyEventForCombo('return','\n')

                case 0x1b:
                    return this.keyEventForCombo('esc')

                case 0x7f:
                    return this.keyEventForCombo('backspace')

            }

            if ((0x1 <= raw[0] && raw[0] <= 0x1a))
            {
                return this.keyEventForCombo(`ctrl+${String.fromCharCode(raw[0] + 96)}`)
            }
            char = raw.toString('utf8')
            if (event = this.keyEventForChar(char))
            {
                return event
            }
            if (raw[0] > 127)
            {
                raw[0] -= 128
                return parseEsc(raw.toString,'utf8')
            }
        }
    }

    TTIO.prototype["keyEventForChar"] = function (char)
    {
        var combo, key

        if (char.length)
        {
            key = char.toLowerCase()
            combo = (key === char ? char : `shift+${key}`)
            return {key:key,type:'press',combo:combo,char:char}
        }
    }

    TTIO.prototype["keyEventForCombo"] = function (combo, char = '')
    {
        return {key:combo.split('+').slice(-1)[0],type:'press',combo:combo,char:char}
    }

    TTIO.prototype["onPointer"] = function (style)
    {
        if (style !== this.pointerStyle)
        {
            this.pointerStyle = style
            return this.setPointerStyle(this.pointerStyle)
        }
    }

    TTIO.prototype["setPointerStyle"] = function (pointerStyle = 'pointer')
    {
        return this.write(`\x1b]22;${pointerStyle}\x1b\\`)
    }

    TTIO.prototype["parseMouse"] = function (csi)
    {
        var code, event, m, mods, px, py

        ;[code,px,py] = csi.slice(1, -1).split(';').map(function (s)
        {
            return parseInt(s)
        })
        if (_k_.empty(this.cellsz))
        {
            return
        }
        event = {type:'release'}
        mods = []
        if (code & 0b00100)
        {
            mods.push('shift')
        }
        if (code & 0b01000)
        {
            mods.push('alt')
        }
        if (code & 0b10000)
        {
            mods.push('ctrl')
        }
        if (!_k_.empty(mods))
        {
            event.mods = mods.join('+')
        }
        var list = ['shift','ctrl','alt','cmd']
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            m = list[_a_]
            event[m] = (_k_.in(m,mods))
        }
        if (csi.endsWith('M'))
        {
            event.type = ((function ()
            {
                switch (code & 0b11100000)
                {
                    case 32:
                        return (((code & 0b11) === 3) ? 'move' : 'drag')

                    case 64:
                        return 'wheel'

                    case 0:
                        return 'press'

                }

            }).bind(this))()
        }
        else
        {
            event.type = ((function ()
            {
                switch (code)
                {
                    case 35:
                        return 'move'

                    default:
                        return 'release'
                }

            }).bind(this))()
        }
        if (event.type === 'wheel')
        {
            event.dir = ((function ()
            {
                switch (code & 0b11)
                {
                    case 0:
                        return 'up'

                    case 1:
                        return 'down'

                    case 2:
                        return 'left'

                    case 3:
                        return 'right'

                }

            }).bind(this))()
        }
        else if ((code & 0b11) !== 3)
        {
            event.button = ((function ()
            {
                switch (code & 0b11)
                {
                    case 0:
                        return 'left'

                    case 1:
                        return 'middle'

                    case 2:
                        return 'right'

                }

            }).bind(this))()
        }
        event.pixel = this.dragPixel(event.type,[px,py])
        event.cell = [parseInt(event.pixel[0] / this.cellsz[0]),parseInt(event.pixel[1] / this.cellsz[1])]
        return event
    }

    TTIO.prototype["dragPixel"] = function (type, raw)
    {
        var h, inside, jumped, lx, ly, shifted, sx, sy, w, x, y

        if (type === 'press')
        {
            this.dragged = {raw:raw,shift:[0,0]}
            return raw
        }
        if (!this.dragged || _k_.empty(this.pixels) || !(_k_.in(type,['drag','release'])))
        {
            return raw
        }
        ;[w,h] = this.pixels
        ;[lx,ly] = this.dragged.raw
        ;[sx,sy] = this.dragged.shift
        ;[x,y] = raw
        inside = (0 <= x && x <= w) && (0 <= y && y <= h)
        jumped = Math.abs(x - lx) > w || Math.abs(y - ly) > h
        shifted = sx !== 0 || sy !== 0
        if (inside || (jumped && shifted))
        {
            this.dragged.shift = [0,0]
        }
        else if (jumped)
        {
            this.dragged.shift = [lx - x,ly - y]
        }
        this.dragged.raw = raw
        ;[sx,sy] = this.dragged.shift
        if (type === 'release')
        {
            delete this.dragged
        }
        return [x + sx,y + sy]
    }

    TTIO.prototype["emitMouseEvent"] = function (event)
    {
        var diff, _765_23_, _786_20_

        if (event.type === 'press')
        {
            this.lastClick = ((_765_23_=this.lastClick) != null ? _765_23_ : {x:event.cell[0],y:event.cell[1],count:0,time:process.hrtime()})
            if (this.lastClick.x === event.cell[0] && this.lastClick.y === event.cell[1])
            {
                diff = process.hrtime(this.lastClick.time)
                this.lastClick.time = process.hrtime()
                if (diff[0] < 1 && diff[1] < 500000000)
                {
                    this.lastClick.count += 1
                }
                else
                {
                    this.lastClick.count = 1
                }
            }
            else
            {
                this.lastClick.x = event.cell[0]
                this.lastClick.y = event.cell[1]
                this.lastClick.count = 1
                this.lastClick.time = process.hrtime()
            }
            event.count = this.lastClick.count
        }
        this.lastPixels = ((_786_20_=this.lastPixels) != null ? _786_20_ : [])
        if (this.lastPixels.length >= 4)
        {
            event.delta = [event.pixel[0] - this.lastPixels[0][0],event.pixel[1] - this.lastPixels[0][1]]
        }
        this.lastPixels.push(event.pixel)
        if (this.lastPixels.length > 4)
        {
            this.lastPixels.shift()
        }
        event.cmd = this.activeMods.cmd
        return this.emit('mouse',event)
    }

    TTIO.prototype["parseData"] = function (data)
    {
        var e, raw, s, seq, seqs, type

        seqs = []
        s = 0
        while (s < data.length)
        {
            type = data[s] === 0x1b && data[s + 1] === 0x5b ? 'csi' : data[s] === 0x1b && data[s + 1] === 0x5f ? 'apc' : data[s] === 0x1b ? 'esc' : 'raw'
            e = s + 1
            if (type === 'apc')
            {
                e = data.indexOf(this.APC_END,s + 2)
                if (e < 0)
                {
                    this.apcOpen = true
                    e = data.length
                }
                else
                {
                    e += 2
                }
            }
            else if (type === 'csi')
            {
                e = s + 2
                while (e < data.length)
                {
                    if ((0x40 <= data[e] && data[e] <= 0x7e))
                    {
                        break
                    }
                    e += 1
                }
                e = _k_.min(e + 1,data.length)
            }
            else
            {
                while (e < data.length)
                {
                    if (data[e] === 0x1b)
                    {
                        break
                    }
                    e += 1
                }
            }
            raw = data.slice(s, typeof e === 'number' ? e : -1)
            seq = {type:type,data:raw}
            switch (type)
            {
                case 'csi':
                    seq.csi = data.slice(s + 2, typeof e === 'number' ? e : -1).toString('utf8')
                    break
                case 'esc':
                    seq.esc = data.slice(s + 1, typeof e === 'number' ? e : -1).toString('utf8')
                    break
                case 'raw':
                    seq.raw = raw.toString('utf8')
                    break
            }

            s = e
            seqs.push(seq)
        }
        if (seq.length > 1)
        {
            console.log(`multiseq ${seq.length}`)
        }
        return seqs
    }

    TTIO.prototype["onData"] = function (data)
    {
        var char, cols, content, csi, end, endMarker, esc, event, pxs, raw, recent, rest, rows, seq, start, startMarker, text

        if (this.apcOpen)
        {
            end = data.indexOf(this.APC_END)
            if (end < 0)
            {
                return
            }
            delete this.apcOpen
            data = data.slice(end + 2)
            if (data.length === 0)
            {
                return
            }
        }
        startMarker = Buffer.from('\x1b[200~')
        endMarker = Buffer.from('\x1b[201~')
        if (this.pasting)
        {
            recent = data
            if (this.pasteTail)
            {
                recent = Buffer.concat([this.pasteTail,data])
            }
            end = recent.indexOf(endMarker)
            if (end < 0)
            {
                this.pasteTail = recent.slice(-5)
                return
            }
            rest = recent.slice(end + 6)
            delete this.pasting
            delete this.pasteTail
            this.emit('paste')
            if (rest.length)
            {
                this.onData(rest)
            }
            return
        }
        start = data.indexOf(startMarker)
        if (start >= 0)
        {
            if (start > 0)
            {
                this.onData(data.slice(0, typeof start === 'number' ? start : -1))
            }
            content = data.slice(start + 6)
            end = content.indexOf(endMarker)
            if (end >= 0)
            {
                this.emit('paste')
                rest = content.slice(end + 6)
                if (rest.length)
                {
                    this.onData(rest)
                }
            }
            else
            {
                this.pasting = true
                this.pasteTail = content.slice(-5)
            }
            return
        }
        var list = _k_.list(this.parseData(data))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            seq = list[_a_]
            if (seq.type === 'apc')
            {
                continue
            }
            data = seq.data
            csi = seq.csi
            esc = seq.esc
            raw = seq.raw
            if (csi)
            {
                if (csi.startsWith('4;') && csi.endsWith('t'))
                {
                    pxs = csi.slice(2, -1).split(';').map(function (p)
                    {
                        return parseInt(p)
                    })
                    this.pixels = [pxs[1],pxs[0]]
                    cols = (this.live ? process.stdout.columns : this.cols())
                    rows = (this.live ? process.stdout.rows : this.rows())
                    this.cellsz = [parseInt(this.pixels[0] / cols),parseInt(this.pixels[1] / rows)]
                    this.emit('resize',this.cols(),this.rows(),this.pixels,this.cellsz)
                    continue
                }
                if (csi.startsWith('<') && (_k_.in(csi.slice(-1)[0],'Mm')))
                {
                    if (event = this.parseMouse(csi))
                    {
                        this.emitMouseEvent(event)
                        continue
                    }
                    console.log('unhandled mouse event?',csi)
                    continue
                }
                if (event = this.parseKitty(csi,data))
                {
                    if (event.type === 'release')
                    {
                        if (_k_.in(event.key,this.modifiers))
                        {
                            this.activeMods[event.key] = false
                        }
                        this.emit('release',event.combo,event)
                        continue
                    }
                    else
                    {
                        if (_k_.in(event.key,this.modifiers))
                        {
                            this.activeMods[event.key] = true
                        }
                        this.emit('key',event.combo,event)
                        continue
                    }
                }
                if (event = this.parseCsi(csi))
                {
                    if (_k_.in(event.type,['press','repeat']))
                    {
                        this.emit('key',event.combo,event)
                        continue
                    }
                    if (event.type === 'release')
                    {
                        console.log(`ignored csi key release ${_k_.noon(event)}`)
                        continue
                    }
                    if (event.type === 'focus')
                    {
                        continue
                    }
                }
            }
            else if (esc)
            {
                if (event = this.parseEsc(esc))
                {
                    if (_k_.in(event.type,['press','repeat']))
                    {
                        this.emit('key',event.combo,event)
                        continue
                    }
                }
                if (esc === '\\')
                {
                    continue
                }
                if (esc.startsWith('_G'))
                {
                    continue
                }
            }
            else
            {
                if (event = this.parseRaw(data))
                {
                    if (_k_.in(event.type,['press','repeat']))
                    {
                        this.emit('key',event.combo,event)
                        continue
                    }
                }
                text = data.toString('utf8')
                var list1 = _k_.list(Array.from(text))
                for (var _b_ = 0; _b_ < list1.length; _b_++)
                {
                    char = list1[_b_]
                    if (event = this.parseRaw(Buffer.from(char)))
                    {
                        this.emit('key',event.combo,event)
                    }
                    else if (event = this.keyEventForChar(char))
                    {
                        this.emit('key',event.combo,event)
                    }
                }
                continue
            }
        }
    }

    return TTIO
})()

export default TTIO;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHRpby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9zY3JlZW4vdHRpby5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7O09BQ2EsVUFBQTtJQUFRO0lBQU87SUFBSzs7T0FDWixnQkFBVjs7T0FDVSxjQUFBOztPQUNBLGlCQUFBOztPQUNqQixXQUFBOzs7QUFFSCxRQUFEOztxQkFBTTthQWdCRixNQUFHOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O1FBRUMsT0FBQSxjQUFBO1FBRUEsS0FBQyxxQkFBYSxJQUFJLDhCQUFhO1FBQy9CLEtBQUMsa0JBQWEsSUFBSSwyQkFBYTtRQUMvQixLQUFDLHVCQUFhLElBQUksaUNBQWlCLEtBQUM7UUFFcEMsaUJBQU8sSUFBSSwwQkFBTztRQUNsQixpQkFBTyxJQUFJLDBCQUFPO2FBRVgsbUJBQWUsUUFBUSxJQUFJOztZQUM5QixnQkFBVyxRQUFRLElBQUk7O2FBQ3BCLG1CQUFlLFFBQVEsSUFBSTs7WUFDOUIsZ0JBQVcsUUFBUSxJQUFJOztZQUVkLFNBQVEsUUFBUSxPQUFPOztZQUFwQyxPQUFPOztZQUNNLFNBQVEsUUFBUSxPQUFPOztZQUFwQyxPQUFPOztRQUVQLEtBQUMsUUFBUSxLQUFLO1FBRWQsS0FBQztRQUNELEtBQUMsY0FBYztRQUNmLEtBQUM7UUFFRCxLQUFDLFdBQVc7UUFFWixLQUFDLFNBQWE7UUFDZCxLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQztRQUVELEtBQUMsVUFBYSxPQUFPLEtBQUs7UUFFMUIsS0FBQyxhQUFjLE1BQU0sT0FBTyxNQUFNO1FBQ2xDLEtBQUM7WUFFRSxLQUFDOztZQUVBLEtBQUMsT0FBUSxJQUFJLFFBQVMsUUFBUSxNQUFNO1lBQ3BDLEtBQUMsUUFBUSxLQUFDLFVBQWMsUUFBUSxNQUFNO1lBRXRDLEtBQUMsbUJBQVMsSUFBSSw2QkFBVSxHQUFHO2dCQUV4QixLQUFDOztnQkFDQSxRQUFRLE1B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
