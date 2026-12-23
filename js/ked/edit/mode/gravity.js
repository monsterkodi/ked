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
        var _283_15_

        this.still = 0
        return this.timer = ((_283_15_=this.timer) != null ? _283_15_ : setTimeout(this.tick,gravity.FRAME))
    }

    gravity.prototype["tick"] = function ()
    {
        var _293_15_

        this.timer = null
        if (!this.bodies)
        {
            return
        }
        this.phase === 'home' ? this.glide() : this.fall()
        post.emit('redraw')
        if (this.bodies && this.still < 30)
        {
            return this.timer = ((_293_15_=this.timer) != null ? _293_15_ : setTimeout(this.tick,gravity.FRAME))
        }
    }

    gravity.prototype["fall"] = function ()
    {
        var body, gx, gy

        ;[gx,gy] = this.down
        this.moved = false
        this.turn += 1
        this.enter()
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
        return this.paintBodies(cells,taken,false)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ3Jhdml0eS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9tb2RlL2dyYXZpdHkua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxhQUFSOztPQUNRLGFBQUE7T0FBTyxXQUFBOzs7QUFFekIsV0FBRDs7SUFFSSxTQUFDLFVBQVE7SUFDVCxTQUFDLFNBQVE7SUFDVCxTQUFDLFNBQVE7SUFDVCxTQUFDLFdBQVE7SUFDVCxTQUFDLFVBQVE7SUFDVCxTQUFDLFVBQVE7SUFDVCxTQUFDLFdBQVE7SUFDVCxTQUFDLFVBQVMsSUFBSSxFQUFFLElBQUksTUFBTSxFQUFFLEdBQUcsTUFBTSxHQUFHLEdBQUcsT0FBTyxFQUFFO2FBRXBELFNBQUk7O1FBQUQ7OztRQUVDLEtBQUMsT0FBUztRQUNWLEtBQUMsU0FBUzs7O3VCQUVkOztRQUVJLEtBQUMsU0FBUztRQUNWLEtBQUMsUUFBUztRQUNWLEtBQUMsUUFBUztRQUNWLEtBQUMsT0FBUyxRQUFRLEtBQUs7UUFDdkIsS0FBQyxRQUFTO1FBQ1YsS0FBQyxPQUFTO2VBQ1YsS0FBSyxLQUFLOzs7dUJBRWQ7O1FBRUksYUFBYSxLQUFDO1FBQ2QsS0FBQyxRQUFTO1FBQ1YsS0FBQyxTQUFTO1FBQ1YsS0FBQyxRQUFTO2VBQ1YsS0FBSyxLQUFLOzs7dUJBRWQ7O1lBRVUsS0FBQyxVQUFTOzs7O1FBQ2hCLGFBQWEsS0FBQztRQUNkLEtBQUMsU0FBUztRQUNWLEtBQUMsUUFBUztlQUNWLEtBQUMsUUFBUzs7bUJBQWUsS0FBSyxLQUFLLEtBQUMsTUFBTSxLQUFDO3VCQUFNOzs7dUJBRXJEOztlQUFVLEtBQUssS0FBSyxRQUFRLEtBQUMsTUFBTTs7O3VCQUVuQzs7UUFFSSxLQUFDO2VBQ0QsS0FBQzs7O3VCQUVMOztlQUFnQixLQUFDOzs7dUJBQ2pCOztZQUEyQixLQUFDOzttQkFBWixLQUFDOzs7O3VCQUlqQjs7OztZQUVVLEtBQUMsVUFBUzs7OzthQUNJLEtBQUM7O21CQUFuQixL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
