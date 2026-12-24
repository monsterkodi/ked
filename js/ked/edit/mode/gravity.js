var _k_ = {min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var gravity

import kxk from "../../../kxk.js"
let post = kxk.post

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
        this.clonk = null
        this.played = {}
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
        this.hear('settle')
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
        var file, now, volume, _73_33_

        now = performance.now()
        if (now - (((_73_33_=this.played[name]) != null ? _73_33_ : -Infinity)) < pause)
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
        var force, zone, _87_96_

        if (speed < gravity.QUIET)
        {
            return
        }
        force = _k_.min(1,speed / 2.5)
        if (body.scale > 1)
        {
            force *= _k_.min(1,0.3 + body.scale * 0.12)
            if (force > (((_87_96_=(this.clonk != null ? this.clonk.force : undefined)) != null ? _87_96_ : 0)))
            {
                this.clonk = {force:force,x:body.x + body.w / 2,scale:body.scale}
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
            if (this.clonk)
            {
                pitch = _k_.clamp(0,5,6 - this.clonk.scale)
                this.hear('knock',this.clonk.force * 0.6,this.clonk.x,60,pitch)
            }
        }
        this.rain = [0,0,0]
        this.hits = [0,0,0]
        return this.clonk = null
    }

    gravity.prototype["mute"] = function ()
    {
        config.change('gravity.sound',!config.get('gravity.sound',true))
        return this.hear('settle')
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
        this.hear('turn')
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
        var _347_15_

        this.still = 0
        return this.timer = ((_347_15_=this.timer) != null ? _347_15_ : setTimeout(this.tick,gravity.FRAME))
    }

    gravity.prototype["tick"] = function ()
    {
        var _357_15_

        this.timer = null
        if (!this.bodies)
        {
            return
        }
        this.phase === 'home' ? this.glide() : this.fall()
        post.emit('redraw')
        if (this.bodies && this.still < 30)
        {
            return this.timer = ((_357_15_=this.timer) != null ? _357_15_ : setTimeout(this.tick,gravity.FRAME))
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
        this.rattle(body,Math.abs(speed))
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
        this.hear('hop',0.8,this.cols / 2,80)
        return this.wake()
    }

    gravity.prototype["tilt"] = function (down)
    {
        this.down = down
    
        this.hear('turn',0.6,this.cols / 2,200)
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
        var cells, loud, mx, my, x, y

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
                            loud = _k_.min(0.01,0.01 + 0.2 * Math.hypot(mx,my * 2))
                            this.hear('brush',loud,x,5)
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
                this.hear('brush',0.4,this.cols / 2,120)
            }
            else
            {
                this.hear('wind',0.6,this.cols / 2,180)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ3Jhdml0eS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9tb2RlL2dyYXZpdHkua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxhQUFSO09BQWUsWUFBZjtPQUFxQixZQUFyQjtPQUEyQixpQkFBM0I7O09BQ1EsYUFBQTtPQUFPLFdBQUE7OztBQUV6QixXQUFEOztJQUVJLFNBQUMsVUFBUTtJQUNULFNBQUMsU0FBUTtJQUNULFNBQUMsU0FBUTtJQUNULFNBQUMsV0FBUTtJQUNULFNBQUMsVUFBUTtJQUNULFNBQUMsVUFBUTtJQUNULFNBQUMsV0FBUTtJQUNULFNBQUMsVUFBUTtJQUNULFNBQUMsV0FBUTtJQUNULFNBQUMsVUFBUyxJQUFJLEVBQUUsSUFBSSxNQUFNLEVBQUUsR0FBRyxNQUFNLEdBQUcsR0FBRyxPQUFPLEVBQUU7YUFFcEQsU0FBSTs7UUFBRDs7O1FBRUMsS0FBQyxPQUFTO1FBQ1YsS0FBQyxTQUFTOzs7dUJBRWQ7O1FBRUksS0FBQyxTQUFTO1FBQ1YsS0FBQyxRQUFTO1FBQ1YsS0FBQyxRQUFTO1FBQ1YsS0FBQyxPQUFTLFFBQVEsS0FBSztRQUN2QixLQUFDLFFBQVM7UUFDVixLQUFDLE9BQVM7UUFDVixLQUFDLFFBQVUsRUFBRSxFQUFFO1FBQ2YsS0FBQyxRQUFVLEVBQUUsRUFBRTtRQUNmLEtBQUMsUUFBUztRQUNWLEtBQUM7UUFDRCxNQUFNLE1BQU0sS0FBQyxLQUFLLE1BQU0sUUFBUTtlQUNoQyxLQUFLLEtBQUs7Ozt1QkFFZDs7UUFFSSxNQUFNLEtBQUssS0FBQztRQUNaLGFBQWEsS0FBQztRQUNkLEtBQUMsUUFBUztRQUNWLEtBQUMsU0FBUztRQUNWLEtBQUMsUUFBUztlQUNWLEtBQUssS0FBSzs7O3VCQUVkOztZQUVVLEtBQUMsVUFBUzs7OztRQUNoQixhQUFhLEtBQUM7UUFDZCxLQUFDLFNBQVM7UUFDVixLQUFDLFFBQVM7ZUFDVixLQUFDLFFBQVM7O21CQUFlLEtBQUssS0FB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
