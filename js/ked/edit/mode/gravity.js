var _k_ = {min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var gravity

import kxk from "../../../kxk.js"
let post = kxk.post
let util = kxk.util

import config from "../../util/config.js"
import sound from "../../util/sound.js"
import synth from "../../util/synth.js"
import rainsounds from "../../util/rainsounds.js"

import editor from "../editor.js"
import mode from "../mode.js"


gravity = (function ()
{
    gravity["FRAME"] = 33
    gravity["PULL"] = 0.08
    gravity["DRAG"] = 0.985
    gravity["BOUNCE"] = 0.3
    gravity["SPEED"] = 4
    gravity["CHAIN"] = 60
    gravity["FLIGHT"] = 24
    gravity["QUIET"] = 0.32
    gravity["BRUSH"] = {loud:0.05,dark:900,bright:6000,fade:0.6}
    gravity["WIND"] = {loud:0.25,dark:250,bright:1500,fade:0.82}
    gravity["SPARKS"] = '·∗✶✸✹❈'
    gravity["DOWN"] = {up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}
    function gravity (state)
    {
        this.state = state
    
        this["tick"] = this["tick"].bind(this)
        this.name = 'gravity'
        this.bodies = null
    }

    gravity.prototype["start"] = function ()
    {
        this.bodies = null
        this.mouse = null
        this.phase = 'fall'
        this.down = gravity.DOWN.down
        this.still = 0
        this.turn = 0
        this.rain = [0,0,0]
        this.hits = [0,0,0]
        this.ting = null
        this.played = {}
        this.brush = {name:'brush0',tone:gravity.BRUSH,push:0,level:0,x:0}
        this.gust = {name:'wind0',tone:gravity.WIND,push:0,level:0,x:0}
        sound.start(this.name,synth.samples(rainsounds))
        return post.emit('redraw')
    }

    gravity.prototype["stop"] = function ()
    {
        sound.stop(this.name)
        clearTimeout(this.timer)
        this.timer = null
        this.bodies = null
        this.phase = 'done'
        return post.emit('redraw')
    }

    gravity.prototype["quit"] = function ()
    {
        if (this.phase === 'done')
        {
            return
        }
        clearTimeout(this.timer)
        this.bodies = null
        this.phase = 'done'
        return this.timer = setTimeout(((function ()
        {
            return mode.stop(this.state,this.name)
        }).bind(this)),0)
    }

    gravity.prototype["focus"] = function ()
    {
        return post.emit('focus',this.state.owner())
    }

    gravity.prototype["landed"] = function ()
    {
        this.focus()
        return this.quit()
    }

    gravity.prototype["textLoaded"] = function ()
    {
        return this.quit()
    }

    gravity.prototype["viewChanged"] = function ()
    {
        if (this.bodies)
        {
            return this.quit()
        }
    }

    gravity.prototype["volume"] = function ()
    {
        return (config.get('gravity.sound',true) ? config.get('gravity.volume',0.6) : 0)
    }

    gravity.prototype["hear"] = function (name, loud = 1, x = this.cols / 2, pause = 0, variant = null)
    {
        var file, now, volume, _76_33_

        now = performance.now()
        if (now - (((_76_33_=this.played[name]) != null ? _76_33_ : -Infinity)) < pause)
        {
            return
        }
        this.played[name] = now
        volume = this.volume() * loud
        file = ((variant != null) ? `${name}${variant}` : synth.variant(rainsounds,name))
        if (volume > 0)
        {
            return sound.play(file,volume,0.8 * (2 * x / this.cols - 1))
        }
    }

    gravity.prototype["rattle"] = function (body, speed)
    {
        var force, zone, _89_95_

        force = _k_.min(1,speed / 2.5)
        if (body.scale > 1)
        {
            force *= _k_.min(1,0.3 + body.scale * 0.12)
            if (force > (((_89_95_=(this.ting != null ? this.ting.force : undefined)) != null ? _89_95_ : 0)))
            {
                this.ting = {force:force,x:body.x + body.w / 2,scale:body.scale}
            }
            return
        }
        zone = _k_.min(2,Math.floor(body.x / this.cols * 3))
        this.rain[zone] += force
        return this.hits[zone] += 1
    }

    gravity.prototype["playRain"] = function ()
    {
        var hits, kind, loud, pitch, volume, zone

        volume = this.volume()
        if (volume > 0)
        {
            var list = _k_.list(this.hits)
            for (zone = 0; zone < list.length; zone++)
            {
                hits = list[zone]
                if (hits === 0)
                {
                    continue
                }
                kind = (hits < 3 ? 'drop' : (hits < 12 ? 'trickle' : 'shower'))
                loud = _k_.min(0.5,0.01 + 0.01 * Math.sqrt(1 + this.rain[zone]))
                sound.play(synth.variant(rainsounds,kind),loud * volume,(zone - 1) * 0.6)
            }
            if (this.ting)
            {
                pitch = _k_.clamp(0,7,11 - 2 * this.ting.scale) + util.randInt(3)
                this.hear('ting',this.ting.force * 0.5,this.ting.x,80,pitch)
            }
        }
        this.rain = [0,0,0]
        this.hits = [0,0,0]
        return this.ting = null
    }

    gravity.prototype["stir"] = function (air, force, x = this.cols / 2)
    {
        air.push = _k_.min(1,air.push + force)
        air.x = x
        return this.wake()
    }

    gravity.prototype["playAir"] = function (air)
    {
        var bright, dark, loud

        if (air.push === 0 && air.level === 0)
        {
            return
        }
        air.level = _k_.max(air.push,air.level * air.tone.fade)
        if (air.level < 0.01)
        {
            air.level = 0
        }
        air.push = 0
        ;({loud, dark, bright} = air.tone)
        return sound.loop(air.name,loud * Math.sqrt(air.level) * this.volume(),0.8 * (2 * air.x / this.cols - 1),dark + (bright - dark) * air.level)
    }

    gravity.prototype["mute"] = function ()
    {
        config.change('gravity.sound',!config.get('gravity.sound',true))
        return this.hear('ting',0.3)
    }

    gravity.prototype["overDraw"] = function ()
    {
        var cols, rows

        if (this.phase === 'done')
        {
            return
        }
        if (!this.bodies)
        {
            return this.capture()
        }
        ;({cols, rows} = this.state.cells)
        if (cols !== this.cols || rows !== this.rows || this.state.s.lines !== this.lines)
        {
            return this.quit()
        }
        if (this.due > 0)
        {
            this.pour()
        }
        return this.paint()
    }

    gravity.prototype["capture"] = function ()
    {
        var body, cx, cy, x, y

        this.lines = this.state.s.lines
        this.cols = this.state.cells.cols
        this.rows = this.state.cells.rows
        this.grid = new Array(this.cols * this.rows).fill(null)
        this.bodies = []
        this.gone = []
        this.sparks = []
        ;[cx,cy] = editor.instances[this.state.owner()].cursorCell(this.state.mainCursor())
        for (y = 0; y < this.rows; y++)
        {
            for (x = 0; x < this.cols; x++)
            {
                body = this.bodyAt(x,y)
                if (!body || !this.free(body,x,y))
                {
                    continue
                }
                this.bodies.push(body)
                this.put(body,body)
                body.far = Math.hypot((x - cx) / 2,y - cy)
                body.wait = parseInt(body.far * 1.2 + Math.random() * 12)
            }
        }
        if (_k_.empty(this.bodies))
        {
            return this.quit()
        }
        this.findLines()
        console.log('capture')
        this.focus()
        return this.wake()
    }

    gravity.prototype["bodyAt"] = function (x, y)
    {
        var attr, block, bx, by, cell, cells, char, cut, fg, row, scale, top, w, wide

        cells = this.state.cells
        row = cells.screen.c[cells.y + y]
        cell = (row != null ? row[cells.x + x] : undefined)
        if (!(cell != null ? cell.char : undefined))
        {
            return null
        }
        fg = cell.fg
        attr = cell.attr
        char = cell.char.replace(/^\x1b\]66;[^;]*;/,'').replace(/\x07$/,'')
        scale = 1
        wide = ((x + 1 < this.cols && row[cells.x + x + 1].char === null) ? 2 : 1)
        if (block = cell.block)
        {
            ;[bx,by,scale,wide] = block
            top = by
            if (cut = block.cut)
            {
                top = _k_.max(cells.y,cut.r1)
                char = cut.char
                fg = cut.fg
                attr = cut.attr
                scale = cut.r2 - top + 1
            }
            if (bx !== cells.x + x || top !== cells.y + y)
            {
                return null
            }
        }
        if (_k_.empty(char.trim()))
        {
            return null
        }
        w = scale * wide
        return {char:char,fg:fg,bg:cell.bg,attr:attr,scale:scale,w:w,h:scale,mass:w * scale,x:x,y:y,hx:x,hy:y,fx:x,fy:y,vx:0,vy:0,shifted:0}
    }

    gravity.prototype["findLines"] = function ()
    {
        var row, y

        this.queue = []
        this.due = 0
        this.above = -1
        this.below = -1
        this.last = -1
        if ((this.state.rectree != null))
        {
            return
        }
        y = this.state.s.view[1]
        row = -this.state.s.scrollOffset
        this.above = y - 1
        this.below = this.lines.length - 1
        while (y < this.lines.length && row < this.rows)
        {
            row += this.state.lineHeight(y)
            y += 1
        }
        return this.last = y - 1
    }

    gravity.prototype["hasLines"] = function ()
    {
        return this.above >= 0 || this.below > this.last
    }

    gravity.prototype["takeLine"] = function ()
    {
        if (this.above >= 0)
        {
            this.above -= 1
            return [this.above + 1,true]
        }
        this.below -= 1
        return [this.below + 1,false]
    }

    gravity.prototype["pour"] = function ()
    {
        var above, away, body, count, ed, r, rows, x, y

        ed = editor.instances[this.state.owner()]
        while (this.due > 0 && this.hasLines())
        {
            ;[y,above] = this.takeLine()
            rows = _k_.min(this.rows,this.state.lineHeight(y))
            count = this.queue.length
            this.wipe(rows)
            ed.drawLine(this.lines[y],y,0,this.state.lineScale(y))
            for (r = 0; r < rows; r++)
            {
                for (x = 0; x < this.cols; x++)
                {
                    body = this.bodyAt(x,r)
                    if (!body)
                    {
                        continue
                    }
                    away = parseInt(Math.random() * this.rows / 2)
                    body.hy = (above ? -body.h - away : this.rows + away)
                    body.guest = true
                    body.far = this.rows
                    body.wait = parseInt(Math.random() * 8)
                    this.queue.push(body)
                }
            }
            if (this.queue.length > count)
            {
                this.due -= 1
            }
        }
        this.due = 0
        return this.wake()
    }

    gravity.prototype["enter"] = function ()
    {
        return this.queue = this.queue.filter((function (body)
        {
            if (body.wait > 0)
            {
                body.wait -= 1
                return true
            }
            return !(this.place(body,body.hx) || this.placeBeside(body))
        }).bind(this))
    }

    gravity.prototype["placeBeside"] = function (body)
    {
        var d, x

        if (!this.down[1])
        {
            return this.place(body,0)
        }
        if (!this.isBlocked(body))
        {
            return false
        }
        for (d = 1; d < this.cols; d++)
        {
            var list = [body.hx - d,body.hx + d]
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                x = list[_a_]
                if (x >= 0 && this.place(body,x))
                {
                    return true
                }
            }
        }
        return false
    }

    gravity.prototype["isBlocked"] = function (body)
    {
        var c, other, r, x, y

        x = _k_.min(body.hx,this.cols - body.w)
        y = (this.down[1] > 0 ? 0 : this.rows - body.h)
        for (r = y; r < y + body.h; r++)
        {
            for (c = x; c < x + body.w; c++)
            {
                other = this.grid[r * this.cols + c]
                if (other && this.turn - other.shifted > 10)
                {
                    return true
                }
            }
        }
        return false
    }

    gravity.prototype["place"] = function (body, x)
    {
        var bottom, gx, gy, right, y

        ;[gx,gy] = this.down
        right = this.cols - body.w
        bottom = this.rows - body.h
        if (gy)
        {
            x = _k_.min(x,right)
            y = (gy > 0 ? 0 : bottom)
        }
        else
        {
            x = (gx > 0 ? 0 : right)
            y = parseInt(Math.random() * (bottom + 1))
        }
        if (!this.free(body,x,y))
        {
            return false
        }
        body.x = x
        body.y = y
        body.fx = x
        body.fy = y
        body.vx = gx
        body.vy = gy * Math.random() * 0.5
        body.shifted = this.turn
        this.put(body,body)
        this.bodies.push(body)
        return this.moved = true
    }

    gravity.prototype["free"] = function (body, x, y)
    {
        var c, other, r

        if (x < 0 || y < 0 || x + body.w > this.cols || y + body.h > this.rows)
        {
            return false
        }
        for (r = y; r < y + body.h; r++)
        {
            for (c = x; c < x + body.w; c++)
            {
                other = this.grid[r * this.cols + c]
                if (other && other !== body)
                {
                    return false
                }
            }
        }
        return true
    }

    gravity.prototype["put"] = function (body, value)
    {
        var c, r

        for (r = body.y; r < body.y + body.h; r++)
        {
            for (c = body.x; c < body.x + body.w; c++)
            {
                this.grid[r * this.cols + c] = value
            }
        }
        return body
    }

    gravity.prototype["shift"] = function (body, dx, dy)
    {
        if (!this.free(body,body.x + dx,body.y + dy))
        {
            return false
        }
        this.put(body,null)
        body.x += dx
        body.y += dy
        body.shifted = this.turn
        this.put(body,body)
        return this.moved = true
    }

    gravity.prototype["wake"] = function ()
    {
        var _366_15_

        this.still = 0
        return this.timer = ((_366_15_=this.timer) != null ? _366_15_ : setTimeout(this.tick,gravity.FRAME))
    }

    gravity.prototype["tick"] = function ()
    {
        var busy, _379_15_

        this.timer = null
        if (!this.bodies)
        {
            return
        }
        this.playAir(this.brush)
        this.playAir(this.gust)
        this.phase === 'home' ? this.glide() : this.fall()
        post.emit('redraw')
        busy = this.still < 30 || this.brush.level > 0 || this.gust.level > 0
        if (this.bodies && busy)
        {
            return this.timer = ((_379_15_=this.timer) != null ? _379_15_ : setTimeout(this.tick,gravity.FRAME))
        }
    }

    gravity.prototype["fall"] = function ()
    {
        var body, gx, gy

        ;[gx,gy] = this.down
        this.moved = false
        this.turn += 1
        this.enter()
        this.glow()
        this.bodies.sort(function (a, b)
        {
            return (b.x - a.x) * gx + (b.y - a.y) * gy
        })
        var list = _k_.list(this.bodies)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            body = list[_a_]
            this.step(body,0)
        }
        this.playRain()
        return this.still = (this.moved ? 0 : this.still + 1)
    }

    gravity.prototype["step"] = function (body, depth)
    {
        var dx, dy, gx, gy, i, limit, sx, sy

        if (body.turn === this.turn)
        {
            return
        }
        body.turn = this.turn
        if (body.wait > 0)
        {
            body.wait -= 1
            this.moved = true
            return
        }
        ;[gx,gy] = this.down
        limit = gravity.SPEED
        body.vx = _k_.clamp(-2 * limit,2 * limit,(body.vx + gx * gravity.PULL * 2) * gravity.DRAG)
        body.vy = _k_.clamp(-limit,limit,(body.vy + gy * gravity.PULL) * gravity.DRAG)
        body.fx += body.vx
        body.fy += body.vy
        for (i = 0; i < 12; i++)
        {
            dx = Math.round(body.fx) - body.x
            dy = Math.round(body.fy) - body.y
            if (dx === 0 && dy === 0)
            {
                return
            }
            sx = (Math.abs(dx) > Math.abs(dy) ? Math.sign(dx) : 0)
            sy = (sx === 0 ? Math.sign(dy) : 0)
            if (this.shift(body,sx,sy))
            {
                continue
            }
            if (depth < gravity.CHAIN && this.letPass(body,sx,sy,depth))
            {
                continue
            }
            this.hit(body,sx,sy)
            return
        }
    }

    gravity.prototype["letPass"] = function (body, sx, sy, depth)
    {
        var ahead, other

        ahead = this.struck(body,sx,sy).filter((function (other)
        {
            return other.turn !== this.turn
        }).bind(this))
        var list = _k_.list(ahead)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            other = list[_a_]
            this.step(other,depth + 1)
        }
        return !_k_.empty(ahead)
    }

    gravity.prototype["hit"] = function (body, sx, sy)
    {
        var speed

        speed = (sx ? body.vx : body.vy)
        if (Math.abs(speed) > ((sx ? 1.6 * gravity.QUIET : gravity.QUIET)))
        {
            this.rattle(body,Math.abs(speed))
        }
        if (Math.abs(speed) > 0.5)
        {
            this.bump(body,sx,sy,speed)
        }
        if (sx === this.down[0] && sy === this.down[1] && this.slide(body))
        {
            body.fx = body.x
            body.fy = body.y
            body.vx *= 0.7
            body.vy *= 0.7
            return
        }
        speed = (Math.abs(speed) < 0.3 ? 0 : -speed * gravity.BOUNCE)
        if (sx)
        {
            body.fx = body.x
            body.vx = speed
            return body.vy *= 0.8
        }
        else
        {
            body.fy = body.y
            body.vy = speed
            return body.vx *= 0.7
        }
    }

    gravity.prototype["struck"] = function (body, sx, sy)
    {
        var c, found, other, r

        found = new Set()
        for (r = _k_.max(0,body.y + sy); r < _k_.min(this.rows,body.y + sy + body.h); r++)
        {
            for (c = _k_.max(0,body.x + sx); c < _k_.min(this.cols,body.x + sx + body.w); c++)
            {
                other = this.grid[r * this.cols + c]
                if (other && other !== body)
                {
                    found.add(other)
                }
            }
        }
        return Array.from(found)
    }

    gravity.prototype["bump"] = function (body, sx, sy, speed)
    {
        var other, push, splash

        var list = _k_.list(this.struck(body,sx,sy))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            other = list[_a_]
            push = speed * 0.5 * body.mass / (body.mass + other.mass)
            splash = (Math.random() - 0.5) * Math.abs(speed) * _k_.min(2,body.mass / other.mass)
            other.wait = 0
            other.vx += (sx ? push : splash)
            other.vy += (sy ? push : splash * 0.5)
        }
    }

    gravity.prototype["slide"] = function (body)
    {
        var gx, gy, n, ox, oy, s, side, slope

        ;[gx,gy] = this.down
        side = (Math.random() < 0.5 ? 1 : -1)
        slope = config.get('gravity.hillslope',1)
        var list = [side,-side]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            s = list[_a_]
            for (n = 1; n <= slope; n++)
            {
                ox = (gy ? s * n : 0)
                oy = (gy ? 0 : s * n)
                if (!this.free(body,body.x + ox,body.y + oy))
                {
                    break
                }
                if (this.shift(body,ox + gx,oy + gy))
                {
                    return true
                }
            }
        }
        return false
    }

    gravity.prototype["goHome"] = function ()
    {
        var body, far

        this.hear('home')
        this.hear('settle')
        this.phase = 'home'
        this.bodies = this.bodies.concat(this.gone)
        this.gone = []
        this.sparks = []
        this.queue = []
        this.due = 0
        this.age = 0
        far = 1
        var list = _k_.list(this.bodies)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            body = list[_a_]
            far = _k_.max(far,body.far)
        }
        var list1 = _k_.list(this.bodies)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            body = list1[_b_]
            body.sx = body.x
            body.sy = body.y
            body.lag = (1 - body.far / far) * 16 + Math.random() * 5
            body.swirl = (Math.random() - 0.5) * 16
        }
        return this.wake()
    }

    gravity.prototype["glide"] = function ()
    {
        var away, body, e, t, x, y

        this.age += 1
        away = 0
        var list = _k_.list(this.bodies)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            body = list[_a_]
            t = _k_.clamp(0,1,(this.age - body.lag) / gravity.FLIGHT)
            e = t * t * (3 - 2 * t)
            x = body.sx + (body.hx - body.sx) * e + Math.sin(Math.PI * t) * body.swirl
            y = body.sy + (body.hy - body.sy) * e
            body.x = _k_.clamp(0,this.cols - body.w,Math.round(x))
            body.y = Math.round(y)
            if (!body.guest)
            {
                body.y = _k_.clamp(0,this.rows - body.h,body.y)
            }
            body.home = t >= 1
            if (!body.home)
            {
                away += 1
            }
        }
        if (away === 0)
        {
            return this.landed()
        }
    }

    gravity.prototype["pressure"] = function (body, x, y, radius)
    {
        var d, dx, dy, f, gx, gy, r, up

        ;[gx,gy] = this.down
        dx = (body.x + body.w / 2 - x - 0.5) / 2
        dy = body.y + body.h / 2 - y - 0.5
        d = _k_.max(0.5,Math.hypot(dx,dy))
        up = _k_.max(0,-(dx * gx + dy * gy))
        r = Math.hypot(dx + gx * up * 0.7,dy + gy * up * 0.7)
        if (r > radius)
        {
            return null
        }
        f = (1 - r / radius) / Math.sqrt(body.mass)
        return [f,dx / d - gx * 0.7,dy / d - gy * 0.7]
    }

    gravity.prototype["punch"] = function (x, y, radius)
    {
        if (radius <= 0)
        {
            return
        }
        return this.bodies = this.bodies.filter((function (body)
        {
            var d, dx, dy

            dx = _k_.max(0,(body.x - x),(x - body.x - body.w + 1))
            dy = _k_.max(0,(body.y - y),(y - body.y - body.h + 1))
            d = Math.hypot(dx / 2,dy)
            if (d > radius * (0.85 + Math.random() * 0.15))
            {
                return true
            }
            this.put(body,null)
            body.glow = 2 + parseInt(d / radius * 4)
            this.sparks.push(body)
            if (!body.guest)
            {
                this.gone.push(body)
            }
            return false
        }).bind(this))
    }

    gravity.prototype["glow"] = function ()
    {
        var body

        if (_k_.empty(this.sparks))
        {
            return
        }
        var list = _k_.list(this.sparks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            body = list[_a_]
            body.glow -= 1
        }
        this.sparks = this.sparks.filter(function (body)
        {
            return body.glow > 0
        })
        return this.moved = true
    }

    gravity.prototype["blast"] = function (x, y, radius, power)
    {
        var body, f, push, px, py

        var list = _k_.list(this.bodies)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            body = list[_a_]
            if (!(push = this.pressure(body,x,y,radius)))
            {
                continue
            }
            ;[f,px,py] = push
            f *= power * (0.7 + Math.random() * 0.6)
            body.wait = 0
            body.vx += 2 * f * px
            body.vy += f * py
        }
        return this.wake()
    }

    gravity.prototype["shove"] = function (x, y, mx, my, radius, power)
    {
        var body, f, push, px, py

        var list = _k_.list(this.bodies)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            body = list[_a_]
            if (!(push = this.pressure(body,x,y,radius)))
            {
                continue
            }
            ;[f,px,py] = push
            f *= power
            body.wait = 0
            body.vx += f * (mx * 0.5 + px)
            body.vy += f * (my * 0.5 + py * 0.5)
        }
        return this.wake()
    }

    gravity.prototype["wind"] = function (vx, vy)
    {
        var body, f

        var list = _k_.list(this.bodies)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            body = list[_a_]
            f = (0.5 + Math.random()) / Math.sqrt(body.mass)
            body.wait = 0
            body.vx += vx * f
            body.vy += vy * f
        }
        return this.wake()
    }

    gravity.prototype["hop"] = function ()
    {
        var body, f, gx, gy

        ;[gx,gy] = this.down
        var list = _k_.list(this.bodies)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            body = list[_a_]
            f = 0.6 + Math.random() * 1.2
            body.wait = 0
            body.vx += (Math.random() - 0.5) - gx * f * 2
            body.vy += (Math.random() - 0.5) * 0.5 - gy * f
        }
        this.stir(this.brush,0.5)
        return this.wake()
    }

    gravity.prototype["tilt"] = function (down)
    {
        this.down = down
    
        var x

        x = this.cols / 2 - this.down[0] * this.cols / 4
        this.stir(this.gust,0.35,x)
        return this.wake()
    }

    gravity.prototype["onKey"] = function (key, event)
    {
        if (!this.bodies)
        {
            return false
        }
        if (this.phase === 'home')
        {
            if (key === 'esc')
            {
                this.landed()
            }
            return true
        }
        switch (key)
        {
            case 'esc':
                this.goHome()
                break
            case 'm':
                this.mute()
                break
            case 'space':
            case ' ':
                this.hop()
                break
            case 'up':
            case 'down':
            case 'left':
            case 'right':
                this.tilt(gravity.DOWN[key])
                break
        }

        return true
    }

    gravity.prototype["mouseItems"] = function ()
    {
        return (this.bodies ? [this] : [])
    }

    gravity.prototype["onMouse"] = function (event)
    {
        var cells, mx, my, x, y

        cells = this.state.cells
        if (event.handled || !cells.isInsideEvent(event))
        {
            this.mouse = null
            return
        }
        ;[x,y] = cells.cellForEvent(event)
        if (this.phase === 'fall')
        {
            switch (event.type)
            {
                case 'press':
                    this.focus()
                    this.punch(x,y,config.get('gravity.punchhole',6))
                    this.blast(x,y,12,4)
                    this.hear('blast',0.8,x)
                    break
                case 'move':
                case 'drag':
                    if (this.mouse)
                    {
                        mx = _k_.clamp(-6,6,x - this.mouse[0])
                        my = _k_.clamp(-3,3,y - this.mouse[1])
                        this.shove(x,y,mx,my,5,1.6)
                        if (this.bodies.some((function (body)
                            {
                                return this.pressure(body,x,y,1)
                            }).bind(this)))
                        {
                            this.stir(this.brush,Math.hypot(mx,my * 2) / 12,x)
                        }
                    }
                    break
            }

        }
        this.mouse = [x,y]
        return {redraw:true}
    }

    gravity.prototype["onWheel"] = function (event)
    {
        var dir

        if (!this.state.cells.isInsideEvent(event))
        {
            return
        }
        if (this.phase === 'fall' && (dir = gravity.DOWN[event.dir]))
        {
            if (event.dir === 'down' && this.hasLines() && this.queue.length < this.cols)
            {
                this.due += 1
                this.stir(this.brush,0.3)
            }
            else
            {
                this.stir(this.gust,0.25)
                this.wind(dir[0] * 0.5,dir[1] * 0.3)
            }
        }
        return {redraw:true}
    }

    gravity.prototype["wipe"] = function (rows)
    {
        var bg, cells, x, y

        cells = this.state.cells
        bg = editor.instances[this.state.owner()].color.bg
        cells.erase_scaled(0,0,this.cols - 1,rows - 1)
        for (y = 0; y < rows; y++)
        {
            for (x = 0; x < this.cols; x++)
            {
                cells.set(x,y,' ',null,bg)
                cells.set_attr(x,y,null,null)
            }
        }
    }

    gravity.prototype["paint"] = function ()
    {
        var cells, taken

        cells = this.state.cells
        this.wipe(this.rows)
        post.emit('screen.erased',[cells.x,cells.y,cells.x + this.cols,cells.y + this.rows])
        editor.instances[this.state.owner()].cursorIds = {}
        taken = new Uint8Array(this.cols * this.rows)
        this.paintBodies(cells,taken,true)
        this.paintBodies(cells,taken,false)
        return this.paintSparks(cells,taken)
    }

    gravity.prototype["paintSparks"] = function (cells, taken)
    {
        var bg, body, char, x

        bg = editor.instances[this.state.owner()].color.bg
        var list = _k_.list(this.sparks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            body = list[_a_]
            if (!this.claim(taken,body))
            {
                continue
            }
            char = gravity.SPARKS[_k_.min(body.glow,gravity.SPARKS.length) - 1]
            for (x = 0; x < body.w / body.scale; x++)
            {
                cells.add_scaled(body.x + x * body.scale,body.y,char,body.fg,bg,body.scale)
            }
        }
    }

    gravity.prototype["paintBodies"] = function (cells, taken, home)
    {
        var body

        var list = _k_.list(this.bodies)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            body = list[_a_]
            if ((body.home === true) !== home)
            {
                continue
            }
            if (body.y < 0 || body.y + body.h > this.rows)
            {
                continue
            }
            if (!this.claim(taken,body))
            {
                continue
            }
            cells.add_scaled(body.x,body.y,body.char,body.fg,body.bg,body.scale,null,body.attr)
        }
    }

    gravity.prototype["claim"] = function (taken, body)
    {
        var c, r

        for (r = body.y; r < body.y + body.h; r++)
        {
            for (c = body.x; c < body.x + body.w; c++)
            {
                if (taken[r * this.cols + c])
                {
                    return false
                }
            }
        }
        for (r = body.y; r < body.y + body.h; r++)
        {
            for (c = body.x; c < body.x + body.w; c++)
            {
                taken[r * this.cols + c] = 1
            }
        }
        return true
    }

    return gravity
})()

export default gravity;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ3Jhdml0eS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9tb2RlL2dyYXZpdHkua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTtJQUFLOztPQUNMLGFBQVI7T0FBZSxZQUFmO09BQXFCLFlBQXJCO09BQTJCLGlCQUEzQjs7T0FDUSxhQUFBO09BQU8sV0FBQTs7O0FBRXpCLFdBQUQ7O0lBRUksU0FBQyxVQUFRO0lBQ1QsU0FBQyxTQUFRO0lBQ1QsU0FBQyxTQUFRO0lBQ1QsU0FBQyxXQUFRO0lBQ1QsU0FBQyxVQUFRO0lBQ1QsU0FBQyxVQUFRO0lBQ1QsU0FBQyxXQUFRO0lBQ1QsU0FBQyxVQUFRO0lBQ1QsU0FBQyxXQUFTLEtBQUssS0FBSyxLQUFLLElBQUksT0FBTyxLQUFLLEtBQUs7SUFDOUMsU0FBQyxVQUFTLEtBQUssS0FBSyxLQUFLLElBQUksT0FBTyxLQUFLLEtBQUs7SUFDOUMsU0FBQyxXQUFRO0lBQ1QsU0FBQyxVQUFTLElBQUksRUFBRSxJQUFJLE1BQU0sRUFBRSxHQUFHLE1BQU0sR0FBRyxHQUFHLE9BQU8sRUFBRTthQUVwRCxTQUFJOztRQUFEOzs7UUFFQyxLQUFDLE9BQVM7UUFDVixLQUFDLFNBQVM7Ozt1QkFFZDs7UUFFSSxLQUFDLFNBQVM7UUFDVixLQUFDLFFBQVM7UUFDVixLQUFDLFFBQVM7UUFDVixLQUFDLE9BQVMsUUFBUSxLQUFLO1FBQ3ZCLEtBQUMsUUFBUztRQUNWLEtBQUMsT0FBUztRQUNWLEtBQUMsUUFBVSxFQUFFLEVBQUU7UUFDZixLQUFDLFFBQVUsRUFBRSxFQUFFO1FBQ2YsS0FBQyxPQUFTO1FBQ1YsS0FBQztRQUNELEtBQUMsU0FBVSxLQUFLLFNBQVMsS0FBSyxRQUFRLE1BQU0sS0FBSyxFQUFFLE1BQU0sRUFBRSxFQUFFO1FBQzdELEtBQUMsUUFBVSxLQUFLLFFBQVMsS0FBSyxRQUFRLEtBQU0sS0FBSyxFQUFFLE1BQU0sRUFBRSxFQUFFO1FBQzdELE1BQU0sTUFBTSxLQUFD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
