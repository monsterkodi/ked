var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var gravity

import kxk from "../../../kxk.js"
let post = kxk.post

import config from "../../util/config.js"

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
        return post.emit('redraw')
    }

    gravity.prototype["stop"] = function ()
    {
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
        var _286_15_

        this.still = 0
        return this.timer = ((_286_15_=this.timer) != null ? _286_15_ : setTimeout(this.tick,gravity.FRAME))
    }

    gravity.prototype["tick"] = function ()
    {
        var _296_15_

        this.timer = null
        if (!this.bodies)
        {
            return
        }
        this.phase === 'home' ? this.glide() : this.fall()
        post.emit('redraw')
        if (this.bodies && this.still < 30)
        {
            return this.timer = ((_296_15_=this.timer) != null ? _296_15_ : setTimeout(this.tick,gravity.FRAME))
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
        return this.wake()
    }

    gravity.prototype["tilt"] = function (down)
    {
        this.down = down
    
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
        var cells, x, y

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
                    break
                case 'move':
                case 'drag':
                    if (this.mouse)
                    {
                        this.shove(x,y,_k_.clamp(-6,6,x - this.mouse[0]),_k_.clamp(-3,3,y - this.mouse[1]),5,1.6)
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
            }
            else
            {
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ3Jhdml0eS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9tb2RlL2dyYXZpdHkua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxhQUFSOztPQUNRLGFBQUE7T0FBTyxXQUFBOzs7QUFFekIsV0FBRDs7SUFFSSxTQUFDLFVBQVE7SUFDVCxTQUFDLFNBQVE7SUFDVCxTQUFDLFNBQVE7SUFDVCxTQUFDLFdBQVE7SUFDVCxTQUFDLFVBQVE7SUFDVCxTQUFDLFVBQVE7SUFDVCxTQUFDLFdBQVE7SUFDVCxTQUFDLFdBQVE7SUFDVCxTQUFDLFVBQVMsSUFBSSxFQUFFLElBQUksTUFBTSxFQUFFLEdBQUcsTUFBTSxHQUFHLEdBQUcsT0FBTyxFQUFFO2FBRXBELFNBQUk7O1FBQUQ7OztRQUVDLEtBQUMsT0FBUztRQUNWLEtBQUMsU0FBUzs7O3VCQUVkOztRQUVJLEtBQUMsU0FBUztRQUNWLEtBQUMsUUFBUztRQUNWLEtBQUMsUUFBUztRQUNWLEtBQUMsT0FBUyxRQUFRLEtBQUs7UUFDdkIsS0FBQyxRQUFTO1FBQ1YsS0FBQyxPQUFTO2VBQ1YsS0FBSyxLQUFLOzs7dUJBRWQ7O1FBRUksYUFBYSxLQUFDO1FBQ2QsS0FBQyxRQUFTO1FBQ1YsS0FBQyxTQUFTO1FBQ1YsS0FBQyxRQUFTO2VBQ1YsS0FBSyxLQUFLOzs7dUJBRWQ7O1lBRVUsS0FBQyxVQUFTOzs7O1FBQ2hCLGFBQWEsS0FBQztRQUNkLEtBQUMsU0FBUztRQUNWLEtBQUMsUUFBUztlQUNWLEtBQUMsUUFBUzs7bUJBQWUsS0FBSyxLQUFLLEtBQUMsTUFBTSxLQUFDO3VCQUFNOzs7dUJBRXJEOztlQUFVLEtBQUssS0FBSyxRQUFRLEtBQUMsTUFBTTs7O3VCQUVuQzs7UUFFSSxLQUFDO2VBQ0QsS0FBQzs7O3VCQUVMOztlQUFnQixLQUFDOzs7dUJBQ2pCOztZQUEyQixLQUFDOzttQkFBWixLQUFDOzs7O3VCQUlqQjs7OztZQUVVLEtBQUMsVUFBUzs7OzthQUNJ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
