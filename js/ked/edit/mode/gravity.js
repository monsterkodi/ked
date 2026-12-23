var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var gravity

import kxk from "../../../kxk.js"
let post = kxk.post

import editor from "../editor.js"
import mode from "../mode.js"


gravity = (function ()
{
    gravity["FRAME"] = 33
    gravity["PULL"] = 0.08
    gravity["DRAG"] = 0.985
    gravity["BOUNCE"] = 0.3
    gravity["SPEED"] = 3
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

    gravity.prototype["postDraw"] = function ()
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
        return this.paint()
    }

    gravity.prototype["capture"] = function ()
    {
        var body, cx, cy, x, y

        if ((this.state.rectree != null))
        {
            return this.quit()
        }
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
        return {char:char,fg:fg,attr:attr,scale:scale,w:w,h:scale,mass:w * scale,x:x,y:y,hx:x,hy:y,fx:x,fy:y,vx:0,vy:0}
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
        this.put(body,body)
        return this.moved = true
    }

    gravity.prototype["wake"] = function ()
    {
        var _158_15_

        this.still = 0
        return this.timer = ((_158_15_=this.timer) != null ? _158_15_ : setTimeout(this.tick,gravity.FRAME))
    }

    gravity.prototype["tick"] = function ()
    {
        var _168_15_

        this.timer = null
        if (!this.bodies)
        {
            return
        }
        this.phase === 'home' ? this.glide() : this.fall()
        post.emit('redraw')
        if (this.bodies && this.still < 30)
        {
            return this.timer = ((_168_15_=this.timer) != null ? _168_15_ : setTimeout(this.tick,gravity.FRAME))
        }
    }

    gravity.prototype["fall"] = function ()
    {
        var body, gx, gy

        ;[gx,gy] = this.down
        this.moved = false
        this.bodies.sort(function (a, b)
        {
            return (b.x - a.x) * gx + (b.y - a.y) * gy
        })
        var list = _k_.list(this.bodies)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            body = list[_a_]
            this.step(body)
        }
        return this.still = (this.moved ? 0 : this.still + 1)
    }

    gravity.prototype["step"] = function (body)
    {
        var dx, dy, gx, gy, i, limit, sx, sy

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
            this.hit(body,sx,sy)
            return
        }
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

    gravity.prototype["bump"] = function (body, sx, sy, speed)
    {
        var c, other, push, r, splash, struck

        struck = new Set()
        for (r = _k_.max(0,body.y + sy); r < _k_.min(this.rows,body.y + sy + body.h); r++)
        {
            for (c = _k_.max(0,body.x + sx); c < _k_.min(this.cols,body.x + sx + body.w); c++)
            {
                other = this.grid[r * this.cols + c]
                if (other && other !== body)
                {
                    struck.add(other)
                }
            }
        }
        var list = _k_.list(Array.from(struck))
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
        var gx, gy, n, ox, oy, reach, s, side

        ;[gx,gy] = this.down
        side = (Math.random() < 0.5 ? 1 : -1)
        reach = (gy ? 2 : 1)
        var list = [side,-side]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            s = list[_a_]
            for (n = 1; n <= reach; n++)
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
            body.y = _k_.clamp(0,this.rows - body.h,Math.round(y))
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

    gravity.prototype["blast"] = function (x, y, radius, power)
    {
        var body, d, dx, dy, f

        var list = _k_.list(this.bodies)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            body = list[_a_]
            dx = (body.x + body.w / 2 - x - 0.5) / 2
            dy = body.y + body.h / 2 - y - 0.5
            d = _k_.max(0.5,Math.hypot(dx,dy))
            if (d > radius)
            {
                continue
            }
            f = power * (1 - d / radius) / Math.sqrt(body.mass)
            body.wait = 0
            body.vx += 2 * f * dx / d
            body.vy += f * dy / d
        }
        return this.wake()
    }

    gravity.prototype["shove"] = function (x, y, mx, my)
    {
        var body, d, dx, dy, f

        var list = _k_.list(this.bodies)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            body = list[_a_]
            dx = (body.x + body.w / 2 - x - 0.5) / 2
            dy = body.y + body.h / 2 - y - 0.5
            d = _k_.max(0.5,Math.hypot(dx,dy))
            if (d > 3.5)
            {
                continue
            }
            f = (1 - d / 3.5) / Math.sqrt(body.mass)
            body.wait = 0
            body.vx += f * (mx * 0.5 + dx / d)
            body.vy += f * (my * 0.5 + dy / d * 0.5)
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
                    this.blast(x,y,9,2.6)
                    break
                case 'move':
                case 'drag':
                    if (this.mouse)
                    {
                        this.shove(x,y,_k_.clamp(-6,6,x - this.mouse[0]),_k_.clamp(-3,3,y - this.mouse[1]))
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
            this.wind(dir[0] * 0.5,dir[1] * 0.3)
        }
        return {redraw:true}
    }

    gravity.prototype["paint"] = function ()
    {
        var bg, cells, ed, taken, x, y

        cells = this.state.cells
        ed = editor.instances[this.state.owner()]
        bg = ed.color.bg
        cells.erase_scaled(0,0,this.cols - 1,this.rows - 1)
        post.emit('screen.erased',[cells.x,cells.y,cells.x + this.cols,cells.y + this.rows])
        ed.cursorIds = {}
        for (y = 0; y < this.rows; y++)
        {
            for (x = 0; x < this.cols; x++)
            {
                cells.set(x,y,' ',null,bg)
                cells.set_attr(x,y,null,null)
            }
        }
        taken = new Uint8Array(this.cols * this.rows)
        this.paintBodies(cells,bg,taken,true)
        return this.paintBodies(cells,bg,taken,false)
    }

    gravity.prototype["paintBodies"] = function (cells, bg, taken, home)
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
            if (!this.claim(taken,body))
            {
                continue
            }
            cells.add_scaled(body.x,body.y,body.char,body.fg,bg,body.scale,null,body.attr)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ3Jhdml0eS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9tb2RlL2dyYXZpdHkua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxhQUFBO09BQU8sV0FBQTs7O0FBRXpCLFdBQUQ7O0lBRUksU0FBQyxVQUFRO0lBQ1QsU0FBQyxTQUFRO0lBQ1QsU0FBQyxTQUFRO0lBQ1QsU0FBQyxXQUFRO0lBQ1QsU0FBQyxVQUFRO0lBQ1QsU0FBQyxXQUFRO0lBQ1QsU0FBQyxVQUFTLElBQUksRUFBRSxJQUFJLE1BQU0sRUFBRSxHQUFHLE1BQU0sR0FBRyxHQUFHLE9BQU8sRUFBRTthQUVwRCxTQUFJOztRQUFEOzs7UUFFQyxLQUFDLE9BQVM7UUFDVixLQUFDLFNBQVM7Ozt1QkFFZDs7UUFFSSxLQUFDLFNBQVM7UUFDVixLQUFDLFFBQVM7UUFDVixLQUFDLFFBQVM7UUFDVixLQUFDLE9BQVMsUUFBUSxLQUFLO1FBQ3ZCLEtBQUMsUUFBUztlQUNWLEtBQUssS0FBSzs7O3VCQUVkOztRQUVJLGFBQWEsS0FBQztRQUNkLEtBQUMsUUFBUztRQUNWLEtBQUMsU0FBUztRQUNWLEtBQUMsUUFBUztlQUNWLEtBQUssS0FBSzs7O3VCQUVkOztZQUVVLEtBQUMsVUFBUzs7OztRQUNoQixhQUFhLEtBQUM7UUFDZCxLQUFDLFNBQVM7UUFDVixLQUFDLFFBQVM7ZUFDVixLQUFDLFFBQVM7O21CQUFlLEtBQUssS0FBSyxLQUFDLE1BQU0sS0FBQzt1QkFBTTs7O3VCQUVyRDs7ZUFBVSxLQUFLLEtBQUssUUFBUSxLQUFDLE1BQU07Ozt1QkFFbkM7O1FBRUksS0FBQztlQUNELEtBQUM7Ozt1QkFFTDs7ZUFBZ0IsS0FBQzs7O3VCQUNqQjs7WUFBMkIsS0FBQzs7bUJBQVosS0FBQzs7Ozt1QkFJakI7Ozs7WUFFVSxLQUFDLFVBQVM7Ozs7YUFDSSxLQUFDOzttQkFBbkIsS0FBQzs7V0FFRixNQUFLLFFBQVEsS0FBQyxNQUFNO1lBQ1IsU0FBUSxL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
