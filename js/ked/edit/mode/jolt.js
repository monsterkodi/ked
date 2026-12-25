var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var jolt

import kxk from "../../../kxk.js"
let post = kxk.post

import config from "../../util/config.js"
import sound from "../../util/sound.js"
import synth from "../../util/synth.js"
import joltsounds from "../../util/joltsounds.js"

import jolttiles from "../../util/img/jolttiles.js"

import editor from "../editor.js"
import mode from "../mode.js"


jolt = (function ()
{
    jolt["FRAME"] = 20
    jolt["SPEED"] = 54
    jolt["CREEP"] = 12
    jolt["DASH"] = 80
    jolt["RAMP"] = 0.4
    jolt["RADIUS"] = 0.9
    jolt["PADDLE"] = 14
    jolt["WIDE"] = 24
    jolt["LIVES"] = 3
    jolt["FALL"] = 9
    jolt["BRICKS"] = 0.62
    jolt["LONG"] = 10
    jolt["LIGHT"] = 2
    jolt["ROT"] = 10
    jolt["DROP"] = 1.5
    jolt["STOCK"] = 3
    jolt["SECONDS"] = {wide:15,fire:18,glue:18}
    jolt["COLORS"] = {wide:[120,220,140],multi:[120,190,255],fire:[255,150,60],net:[230,130,255],glue:[250,225,90]}
    jolt["SIGNS"] = {wide:'↔',multi:'∴',fire:'▲',net:'┄',glue:'∩'}
    jolt["GOLD"] = [255,205,90]
    jolt["GRAY"] = [130,130,145]
    jolt["BALL"] = [235,235,245]
    jolt["SAVE"] = 'editor▸jolt▸best'
    function jolt (state)
    {
        this.state = state
    
        this["onErased"] = this["onErased"].bind(this)
        this["onRelease"] = this["onRelease"].bind(this)
        this["tick"] = this["tick"].bind(this)
        this.name = 'jolt'
        this.phase = 'done'
    }

    jolt.prototype["start"] = function ()
    {
        var _43_27_

        this.bricks = null
        this.phase = 'start'
        this.held = []
        this.push = 0
        this.over = ((_43_27_=this.editor()) != null ? _43_27_.hover : undefined)
        this.veiled = false
        this.paused = false
        this.lives = jolt.LIVES
        this.score = 0
        this.lap = 0
        this.best = ked.session.get(jolt.SAVE,0)
        this.term = this.state.cells.screen.t
        sound.start(this.name,synth.samples(joltsounds))
        this.term.on('release',this.onRelease)
        post.on('screen.erased',this.onErased)
        return post.emit('redraw')
    }

    jolt.prototype["stop"] = function ()
    {
        sound.stop(this.name)
        clearTimeout(this.timer)
        this.timer = null
        this.bricks = null
        this.phase = 'done'
        ;(this.term != null ? this.term.removeListener('release',this.onRelease) : undefined)
        post.removeListener('screen.erased',this.onErased)
        return post.emit('redraw')
    }

    jolt.prototype["quit"] = function ()
    {
        if (this.phase === 'done')
        {
            return
        }
        clearTimeout(this.timer)
        this.phase = 'done'
        return this.timer = setTimeout(((function ()
        {
            return mode.stop(this.state,this.name)
        }).bind(this)),0)
    }

    jolt.prototype["editor"] = function ()
    {
        return editor.instances[this.state.owner()]
    }

    jolt.prototype["textLoaded"] = function ()
    {
        return this.quit()
    }

    jolt.prototype["viewChanged"] = function ()
    {
        if (this.bricks)
        {
            return this.quit()
        }
    }

    jolt.prototype["hear"] = function (name, variant = null, x = this.court / 2, loud = 1)
    {
        var file, volume

        volume = (config.get('jolt.sound') ? config.get('jolt.volume') : 0)
        if (volume <= 0)
        {
            return
        }
        file = ((variant != null) ? `${name}${variant}` : synth.variant(joltsounds,name))
        return sound.play(file,volume * loud,0.6 * (2 * x / this.court - 1))
    }

    jolt.prototype["mute"] = function ()
    {
        config.change('jolt.sound',!config.get('jolt.sound'))
        return this.hear('wall')
    }

    jolt.prototype["capture"] = function ()
    {
        var cols, g, glyphs, rows

        ;({cols, rows} = this.state.cells)
        this.lines = this.state.s.lines
        this.cols = cols
        this.rows = rows
        this.court = cols
        this.limit = Math.floor(rows * jolt.BRICKS)
        this.bar = (this.term.textSizing ? 2 : 1)
        this.floor = rows - this.bar
        this.deck = this.floor - 2
        this.debris = []
        this.drops = []
        this.balls = []
        this.clearPowers()
        this.width = jolt.PADDLE
        this.x = cols / 2
        this.fresh = true
        this.slide = 0
        if (cols < 30 || rows < 16)
        {
            return this.quit()
        }
        glyphs = this.glyphsIn(rows)
        this.first = glyphs.filter((function (g)
        {
            return g.y + g.h <= this.limit
        }).bind(this))
        this.findLines()
        if (_k_.empty(glyphs))
        {
            return this.quit()
        }
        var list = _k_.list(glyphs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            g = list[_a_]
            if (g.y + g.h > this.limit)
            {
                this.scatter(g,1.2,0.4)
            }
        }
        post.emit('focus',this.state.owner())
        if (_k_.empty(this.first))
        {
            return this.loadLines()
        }
        else
        {
            return this.build(this.first)
        }
    }

    jolt.prototype["findLines"] = function ()
    {
        var row, y

        this.from = 0
        this.next = null
        if ((this.state.rectree != null))
        {
            return
        }
        y = this.state.s.view[1]
        row = -this.state.s.scrollOffset
        this.from = y
        while (y < this.lines.length && row + this.state.lineHeight(y) <= this.limit)
        {
            row += this.state.lineHeight(y)
            y += 1
        }
        return this.next = y
    }

    jolt.prototype["loadLines"] = function ()
    {
        var glyphs, i

        if (!(this.next != null))
        {
            if (_k_.empty(this.first))
            {
                return this.quit()
            }
            this.lap += 1
            this.slide = this.limit
            return this.build(this.first)
        }
        glyphs = []
        for (i = 0; i <= this.lines.length; i++)
        {
            if (!_k_.empty(glyphs))
            {
                break
            }
            if (this.next >= this.lines.length)
            {
                this.next = 0
                this.lap += 1
            }
            glyphs = this.takeLines()
        }
        if (_k_.empty(glyphs))
        {
            return this.quit()
        }
        this.slide = this.limit
        return this.build(glyphs)
    }

    jolt.prototype["takeLines"] = function ()
    {
        var ed, g, glyphs, height, row, rows

        ed = this.editor()
        glyphs = []
        row = 0
        this.from = this.next
        while (this.next < this.lines.length && row < this.limit)
        {
            height = this.state.lineHeight(this.next)
            if (row > 0 && row + height > this.limit)
            {
                break
            }
            rows = _k_.min(height,this.limit)
            this.wipe(rows)
            ed.drawLine(this.lines[this.next],this.next,0,this.state.lineScale(this.next))
            var list = _k_.list(this.glyphsIn(rows))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                g = list[_a_]
                g.y += row
                if (g.y + g.h <= this.limit)
                {
                    glyphs.push(g)
                }
            }
            row += height
            this.next += 1
        }
        return glyphs
    }

    jolt.prototype["glyphsIn"] = function (rows)
    {
        var g, glyphs, x, y

        glyphs = []
        for (y = 0; y < rows; y++)
        {
            for (x = 0; x < this.cols; x++)
            {
                g = this.glyphAt(x,y)
                if (g && g.x + g.w <= this.cols && g.y + g.h <= this.rows)
                {
                    glyphs.push(g)
                }
            }
        }
        return glyphs
    }

    jolt.prototype["glyphAt"] = function (x, y)
    {
        var attr, block, bx, by, cell, cells, char, cut, fg, row, scale, top, wide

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
        return {char:char,fg:((fg != null ? fg : [200,200,200])),attr:attr,scale:scale,w:scale * wide,h:scale,x:x,y:y}
    }

    jolt.prototype["build"] = function (glyphs)
    {
        var brick, g, hits, last, starts, widest, _249_24_

        this.bricks = []
        starts = {}
        last = null
        widest = 0
        var list = _k_.list(glyphs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            g = list[_a_]
            starts[g.y] = ((_249_24_=starts[g.y]) != null ? _249_24_ : g.x / (4 * g.scale))
            widest = _k_.max(widest,g.x + g.w)
            if (last && last.y === g.y && last.scale === g.scale && last.x + last.w === g.x && last.glyphs.length < jolt.LONG && last.fg.join() === g.fg.join())
            {
                last.glyphs.push(g)
                last.w += g.w
                last.word += g.char
            }
            else
            {
                hits = _k_.clamp(1,3,1 + Math.floor(starts[g.y] / 3))
                last = {x:g.x,y:g.y,w:g.w,h:g.h,scale:g.scale,fg:g.fg,word:g.char,hits:hits,glyphs:[g]}
                this.bricks.push(last)
            }
        }
        this.grid = new Array(this.cols * this.rows).fill(null)
        var list1 = _k_.list(this.bricks)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            brick = list1[_b_]
            this.put(brick,brick)
        }
        this.court = _k_.clamp(_k_.min(60,this.cols),this.cols,widest + 8)
        this.few = _k_.max(2,Math.floor(this.bricks.length * 0.06))
        this.total = this.bricks.length
        if (this.fresh)
        {
            this.x = this.court / 2
        }
        this.fresh = false
        return this.serve()
    }

    jolt.prototype["put"] = function (brick, value)
    {
        var x, y

        for (y = brick.y; y < brick.y + brick.h; y++)
        {
            for (x = brick.x; x < brick.x + brick.w; x++)
            {
                this.grid[y * this.cols + x] = value
            }
        }
    }

    jolt.prototype["serve"] = function ()
    {
        this.phase = 'ready'
        this.combo = 0
        this.idle = 0
        this.drops = []
        this.balls = [{x:this.x,y:0,vx:0,vy:-1,stuck:0}]
        return this.movePaddle(0)
    }

    jolt.prototype["clearPowers"] = function ()
    {
        this.wide = 0
        this.fire = 0
        this.glue = 0
        this.net = false
        this.stock = {fire:0,glue:0}
        this.bag = []
        return this.broken = 0
    }

    jolt.prototype["wake"] = function ()
    {
        var _302_15_

        if (this.phase === 'done')
        {
            return
        }
        return this.timer = ((_302_15_=this.timer) != null ? _302_15_ : setTimeout(this.tick,((this.paused ? 100 : jolt.FRAME))))
    }

    jolt.prototype["tick"] = function ()
    {
        var dt, now, _310_37_

        this.timer = null
        if (this.phase === 'done')
        {
            return
        }
        now = performance.now()
        dt = _k_.min(0.05,(now - (((_310_37_=this.last) != null ? _310_37_ : now))) / 1000)
        this.last = now
        if (!(this.term.hasFocus && this.editor().hasFocus()))
        {
            this.held = []
            if (this.phase === 'play')
            {
                this.paused = true
            }
        }
        if (this.bricks && !this.paused)
        {
            this.update(dt)
        }
        this.veil()
        post.emit('redraw')
        return this.wake()
    }

    jolt.prototype["update"] = function (dt)
    {
        var ball, goal

        if (this.phase === 'play')
        {
            this.wide = _k_.max(0,this.wide - dt)
            this.fire = _k_.max(0,this.fire - dt)
            this.glue = _k_.max(0,this.glue - dt)
        }
        this.slide = _k_.max(0,this.slide - dt * this.limit / 0.6)
        goal = (this.wide > 0 ? jolt.WIDE : jolt.PADDLE)
        this.width = (this.width < goal ? _k_.min(goal,this.width + 40 * dt) : _k_.max(goal,this.width - 40 * dt))
        if (!_k_.empty(this.held))
        {
            this.pushPaddle(dt)
        }
        this.movePaddle(0)
        this.moveDebris(dt)
        switch (this.phase)
        {
            case 'play':
                this.moveDrops(dt)
                this.rot(dt)
                if (this.phase !== 'play')
                {
                    return
                }
                var list = _k_.list(this.balls.slice())
                for (var _a_ = 0; _a_ < list.length; _a_++)
                {
                    ball = list[_a_]
                    this.moveBall(ball,dt)
                    if (this.phase !== 'play')
                    {
                        return
                    }
                }
                this.balls = this.balls.filter(function (ball)
                {
                    return !ball.lost
                })
                if (_k_.empty(this.balls))
                {
                    return this.loseBall()
                }
                break
            case 'won':
                this.wait -= dt
                if (this.wait <= 0)
                {
                    return this.phase = 'load'
                }
                break
        }

    }

    jolt.prototype["pushPaddle"] = function (dt)
    {
        var speed

        this.push = (this.dash ? jolt.RAMP : _k_.min(jolt.RAMP,this.push + dt))
        speed = jolt.CREEP + (jolt.DASH - jolt.CREEP) * Math.pow(this.push / jolt.RAMP,1.5)
        return this.movePaddle(dt * ((this.held.slice(-1)[0] === 'left' ? -speed : speed)))
    }

    jolt.prototype["movePaddle"] = function (dx)
    {
        var ball, half

        half = this.width / 2
        this.x = _k_.clamp(half,this.court - half,this.x + dx)
        var list = _k_.list(this.balls)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            ball = list[_a_]
            if (!(ball.stuck != null))
            {
                continue
            }
            ball.stuck = _k_.clamp(-half,half,ball.stuck)
            ball.x = _k_.clamp(jolt.RADIUS,this.court - jolt.RADIUS,this.x + ball.stuck)
            ball.y = this.deck - jolt.RADIUS / 2
        }
    }

    jolt.prototype["launch"] = function ()
    {
        if (this.phase !== 'ready' || this.slide > 0)
        {
            return
        }
        this.phase = 'play'
        this.balls[0].stuck = this.width / 8 * ((Math.random() < 0.5 ? 1 : -1))
        return this.letGo()
    }

    jolt.prototype["letGo"] = function ()
    {
        var ball, stuck

        stuck = this.balls.filter(function (ball)
        {
            return (ball.stuck != null)
        })
        if (_k_.empty(stuck))
        {
            return
        }
        var list = _k_.list(stuck)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            ball = list[_a_]
            this.aim(ball,ball.stuck / (this.width / 2))
            ball.stuck = null
        }
        return this.hear('launch',null,this.x)
    }

    jolt.prototype["aim"] = function (ball, side)
    {
        var angle

        angle = side * Math.PI / 3
        ball.vx = Math.sin(angle)
        return ball.vy = -Math.cos(angle)
    }

    jolt.prototype["speed"] = function ()
    {
        var gone, rush

        gone = (this.total - this.bricks.length) / _k_.max(1,this.total - this.few)
        rush = 1 + (config.get('jolt.speedup') - 1) * _k_.min(1,gone)
        return jolt.SPEED * config.get('jolt.speed') * rush * (1 + 0.1 * _k_.min(5,this.lap))
    }

    jolt.prototype["moveBall"] = function (ball, dt)
    {
        var count, i, low, r, step, way, x, y

        if ((ball.stuck != null))
        {
            return
        }
        r = jolt.RADIUS
        way = this.speed() * dt
        count = Math.ceil(way / 0.4)
        step = way / count
        for (i = 0; i < count; i++)
        {
            x = ball.x
            ball.x += ball.vx * step
            if (ball.x < r || ball.x > this.court - r)
            {
                ball.x = _k_.clamp(r,this.court - r,ball.x)
                ball.vx = (ball.x < this.court / 2 ? Math.abs(ball.vx) : -Math.abs(ball.vx))
                this.hear('wall',null,ball.x)
            }
            else if (this.strike(ball.x + Math.sign(ball.vx) * r,ball.y))
            {
                ball.x = x
                ball.vx = -ball.vx
            }
            if (this.phase !== 'play')
            {
                return
            }
            y = ball.y
            ball.y += ball.vy * step / 2
            if (ball.y < r / 2)
            {
                ball.y = r / 2
                ball.vy = Math.abs(ball.vy)
                this.hear('wall',null,ball.x)
            }
            else if (this.strike(ball.x,ball.y + Math.sign(ball.vy) * r / 2))
            {
                ball.y = y
                ball.vy = -ball.vy
            }
            if (this.phase !== 'play')
            {
                return
            }
            if (ball.vy > 0)
            {
                low = ball.y + r / 2
                if (y + r / 2 <= this.deck + 0.6 && low >= this.deck && Math.abs(ball.x - this.x) <= this.width / 2 + r)
                {
                    this.bounce(ball)
                    if ((ball.stuck != null))
                    {
                        return
                    }
                }
                else if (this.net && low >= this.deck + 1.5)
                {
                    this.net = false
                    ball.y = this.deck + 1.5 - r / 2
                    ball.vy = -ball.vy
                    this.hear('saved',null,ball.x)
                }
                else if (low > this.floor)
                {
                    ball.lost = true
                    return
                }
            }
        }
    }

    jolt.prototype["bounce"] = function (ball)
    {
        ball.y = this.deck - jolt.RADIUS / 2
        this.aim(ball,_k_.clamp(-1,1,(ball.x - this.x) / (this.width / 2)))
        this.combo = 0
        if (this.glue > 0)
        {
            ball.stuck = _k_.clamp(-this.width / 2,this.width / 2,ball.x - this.x)
            return this.hear('stick',null,ball.x)
        }
        return this.hear('paddle',null,ball.x)
    }

    jolt.prototype["strike"] = function (x, y)
    {
        var brick, cx, cy

        cx = Math.floor(x)
        cy = Math.floor(y)
        if (cx < 0 || cx >= this.cols || cy < 0 || cy >= this.rows)
        {
            return false
        }
        brick = this.grid[cy * this.cols + cx]
        if (!brick)
        {
            return false
        }
        this.idle = 0
        brick.hits = (this.fire > 0 ? 0 : brick.hits - 1)
        if (brick.hits > 0)
        {
            this.hear('armor',null,x)
            return true
        }
        this.break(brick)
        return this.fire <= 0 && brick.glyphs.length > jolt.LIGHT
    }

    jolt.prototype["break"] = function (brick)
    {
        var g

        this.put(brick,null)
        this.bricks.splice(this.bricks.indexOf(brick),1)
        this.combo += 1
        this.score += brick.glyphs.length * (1 + Math.floor(this.combo / 5))
        this.best = _k_.max(this.best,this.score)
        this.hear('brick',_k_.min(this.combo,joltsounds.SCALE.length) - 1,brick.x)
        var list = _k_.list(brick.glyphs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            g = list[_a_]
            this.scatter(g,0.7)
        }
        this.dropFrom(brick)
        if (this.bricks.length <= this.few)
        {
            return this.win()
        }
    }

    jolt.prototype["dropFrom"] = function (brick)
    {
        var every, half, open, power, rest

        this.broken += 1
        every = _k_.max(1,Math.round(config.get('jolt.multiball')))
        rest = this.broken % every
        power = 'multi'
        if (rest !== 0)
        {
            if (rest !== Math.floor(every / 2))
            {
                return
            }
            open = (function (power)
            {
                return !(this.stock[power] >= jolt.STOCK)
            }).bind(this)
            this.bag = this.bag.filter(open)
            if (_k_.empty(this.bag))
            {
                this.bag = ['wide','net','fire','glue'].filter(open).sort(function ()
                {
                    return Math.random() - 0.5
                })
            }
            power = this.bag.pop()
        }
        half = this.dropWidth() / 2
        return this.drops.push({power:power,x:_k_.clamp(half,this.court - half,brick.x + brick.w / 2),y:brick.y + brick.h / 2})
    }

    jolt.prototype["rot"] = function (dt)
    {
        if (this.balls.some(function (ball)
            {
                return !(ball.stuck != null)
            }))
        {
            this.idle += dt
        }
        if (this.idle < jolt.ROT)
        {
            return
        }
        this.idle = jolt.ROT * 0.7
        return this.break(this.bricks[Math.floor(Math.random() * this.bricks.length)])
    }

    jolt.prototype["win"] = function ()
    {
        var brick, g

        var list = _k_.list(this.bricks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            brick = list[_a_]
            var list1 = _k_.list(brick.glyphs)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                g = list1[_b_]
                this.scatter(g,1.2)
            }
        }
        this.bricks = []
        this.drops = []
        this.balls = []
        this.phase = 'won'
        this.wait = 1.6
        this.hear('won')
        return this.keepBest()
    }

    jolt.prototype["loseBall"] = function ()
    {
        this.lives -= 1
        this.wide = 0
        this.fire = 0
        this.glue = 0
        this.keepBest()
        if (this.lives > 0)
        {
            this.hear('lost')
            return this.serve()
        }
        else
        {
            this.hear('over')
            return this.phase = 'over'
        }
    }

    jolt.prototype["keepBest"] = function ()
    {
        return ked.session.set(jolt.SAVE,this.best)
    }

    jolt.prototype["restart"] = function ()
    {
        this.lives = jolt.LIVES
        this.score = 0
        this.lap = 0
        this.clearPowers()
        this.fresh = true
        if ((this.next != null))
        {
            this.next = this.from
        }
        return this.phase = 'load'
    }

    jolt.prototype["moveDrops"] = function (dt)
    {
        var half

        half = this.dropWidth() / 2
        return this.drops = this.drops.filter((function (drop)
        {
            drop.y += jolt.FALL * dt
            if ((this.deck - 0.5 <= drop.y && drop.y <= this.deck + 0.8) && Math.abs(drop.x - this.x) <= this.width / 2 + half)
            {
                this.catch(drop.power)
                return false
            }
            return drop.y < this.floor
        }).bind(this))
    }

    jolt.prototype["catch"] = function (power)
    {
        var ball, side, source

        this.score += 25
        this.best = _k_.max(this.best,this.score)
        if ((this.stock[power] != null))
        {
            this.stock[power] = _k_.min(jolt.STOCK,this.stock[power] + 1)
            return this.hear('pick',null,this.x)
        }
        this.hear(power,null,this.x)
        switch (power)
        {
            case 'net':
                return this.net = true

            case 'wide':
                return this.wide = jolt.SECONDS.wide

            case 'multi':
                source = this.balls[0]
                if (!source || this.balls.length > 6)
                {
                    return
                }
                var list = [-0.6,0.6]
                for (var _a_ = 0; _a_ < list.length; _a_++)
                {
                    side = list[_a_]
                    ball = {x:source.x,y:source.y}
                    this.aim(ball,side)
                    this.balls.push(ball)
                }
                break
        }

    }

    jolt.prototype["activate"] = function (power)
    {
        if (this.phase !== 'play' || this.paused || this.stock[power] <= 0)
        {
            return
        }
        this.stock[power] -= 1
        this[power] += jolt.SECONDS[power]
        return this.hear(power,null,this.x)
    }

    jolt.prototype["hasImages"] = function ()
    {
        return this.term.textSizing && !_k_.empty(this.term.cellsz)
    }

    jolt.prototype["dropWidth"] = function ()
    {
        return (this.hasImages() ? jolt.DROP * this.term.cellsz[1] / this.term.cellsz[0] : 3)
    }

    jolt.prototype["scatter"] = function (g, life, delay = 0)
    {
        return this.debris.push({char:g.char,fg:g.fg,attr:g.attr,scale:g.scale,w:g.w,h:g.h,x:g.x,y:g.y,vx:(Math.random() - 0.5) * 24,vy:-Math.random() * 7,wait:Math.random() * delay,age:0,life:life * (0.7 + 0.6 * Math.random())})
    }

    jolt.prototype["moveDebris"] = function (dt)
    {
        return this.debris = this.debris.filter((function (bit)
        {
            if (bit.wait > 0)
            {
                bit.wait -= dt
                return true
            }
            bit.age += dt
            bit.vy += 45 * dt
            bit.x += bit.vx * dt
            bit.y += bit.vy * dt
            return bit.age < bit.life && bit.y < this.floor
        }).bind(this))
    }

    jolt.prototype["onKey"] = function (key, event)
    {
        var dash, name, _654_26_

        if (this.phase === 'done')
        {
            return false
        }
        name = ((_654_26_=(event != null ? event.key : undefined)) != null ? _654_26_ : key)
        if (_k_.in(name,['left','right']) && _k_.in(key,[name,`shift+${name}`]))
        {
            if (this.paused || !this.bricks)
            {
                return true
            }
            dash = key !== name
            if (this.dash && !dash)
            {
                this.push = 0
            }
            this.dash = dash
            if (!(this.releases || this.term.textSizing))
            {
                this.movePaddle((name === 'left' ? -3 : 3))
            }
            else if (!(_k_.in(name,this.held)))
            {
                this.held.push(name)
                this.push = 0
                this.movePaddle((name === 'left' ? -1 : 1))
            }
            return true
        }
        switch (key)
        {
            case 'esc':
                this.quit()
                break
            case 'm':
                this.mute()
                break
            case 'p':
                this.pause()
                break
            case 'a':
                this.activate('fire')
                break
            case 's':
                this.activate('glue')
                break
            case 'space':
            case 'return':
                this.go()
                break
        }

        return true
    }

    jolt.prototype["pause"] = function ()
    {
        if (this.phase === 'play')
        {
            return this.paused = !this.paused
        }
    }

    jolt.prototype["go"] = function ()
    {
        if (this.paused)
        {
            return this.paused = false
        }
        else if (this.phase === 'over')
        {
            return this.restart()
        }
        else if (this.phase === 'play')
        {
            return this.letGo()
        }
        else
        {
            return this.launch()
        }
    }

    jolt.prototype["onRelease"] = function (combo, event)
    {
        this.releases = true
        if (!(_k_.in(event.key,this.held)))
        {
            return
        }
        this.held = this.held.filter(function (name)
        {
            return name !== event.key
        })
        return this.push = 0
    }

    jolt.prototype["veil"] = function (pixel = null)
    {
        var now

        if (!this.over || this.paused || _k_.in(this.phase,['over','done']))
        {
            if (this.veiled)
            {
                this.veiled = !sound.pointer('show')
            }
            return
        }
        now = performance.now()
        if (this.veiled && !pixel && now - this.veiledAt < 400)
        {
            return
        }
        this.veiledAt = now
        return this.veiled = sound.pointer('hide',((pixel ? pixel.concat(this.courtPixels()) : [])))
    }

    jolt.prototype["courtPixels"] = function ()
    {
        var h, w, x, y

        ;({x, y} = this.state.cells)
        ;[w,h] = this.term.cellsz
        return [x * w,y * h,(x + this.court) * w,(y + this.rows) * h]
    }

    jolt.prototype["mouseItems"] = function ()
    {
        return (this.phase === 'done' ? [] : [this])
    }

    jolt.prototype["onMouse"] = function (event)
    {
        var inside, moved

        inside = !event.handled && this.state.cells.isInsideEvent(event)
        moved = _k_.in(event.type,['move','drag'])
        if (inside || !this.veiled)
        {
            this.over = inside
        }
        if (!this.bricks)
        {
            return
        }
        if (inside)
        {
            this.veil((event.type === 'move' && !_k_.empty((this.term.cellsz)) ? event.pixel : null))
        }
        else if (this.veiled)
        {
            sound.pointer('left')
        }
        if (moved && !this.paused && (inside || this.veiled))
        {
            this.movePaddle(this.mouseX(event) - this.x)
        }
        if (!inside)
        {
            return
        }
        if (event.type === 'press')
        {
            post.emit('focus',this.state.owner())
            switch (event.button)
            {
                case 'middle':
                    this.activate('fire')
                    break
                case 'right':
                    this.activate('glue')
                    break
                default:
                    this.go()
            }

        }
        return {redraw:true}
    }

    jolt.prototype["mouseX"] = function (event)
    {
        if (event.pixel && !_k_.empty(this.term.cellsz))
        {
            return event.pixel[0] / this.term.cellsz[0] - this.state.cells.x
        }
        return this.state.cells.cellForEvent(event)[0] + 0.5
    }

    jolt.prototype["onWheel"] = function (event)
    {
        if (this.state.cells.isInsideEvent(event))
        {
            return {redraw:true}
        }
    }

    jolt.prototype["overDraw"] = function ()
    {
        var cols, rows

        if (this.phase === 'done')
        {
            return
        }
        if (!this.bricks)
        {
            this.capture()
        }
        else
        {
            ;({cols, rows} = this.state.cells)
            if (cols !== this.cols || rows !== this.rows || this.state.s.lines !== this.lines)
            {
                return this.quit()
            }
        }
        if (this.phase === 'load')
        {
            this.loadLines()
        }
        if (this.phase === 'done')
        {
            return
        }
        this.paint()
        return this.wake()
    }

    jolt.prototype["wipe"] = function (rows)
    {
        var bg, cells, x, y

        cells = this.state.cells
        bg = this.editor().color.bg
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

    jolt.prototype["mix"] = function (a, b, f)
    {
        return a.map(function (v, i)
        {
            return Math.round(v + (b[i] - v) * f)
        })
    }

    jolt.prototype["paint"] = function ()
    {
        var cells

        cells = this.state.cells
        this.bg = this.editor().color.bg
        this.wipe(this.rows)
        post.emit('screen.erased',[cells.x,cells.y,cells.x + this.cols,cells.y + this.rows])
        this.editor().cursorIds = {}
        this.sprites = []
        this.paintCourt(cells)
        this.paintDebris(cells)
        this.paintBricks(cells)
        this.paintAim(cells)
        this.paintDrops(cells)
        this.paintStatus(cells)
        this.paintHint(cells)
        return this.paintBalls(cells)
    }

    jolt.prototype["paintCourt"] = function (cells)
    {
        var x, y

        if (this.court < this.cols)
        {
            for (y = 0; y < this.floor; y++)
            {
                cells.set(this.court,y,'│',this.mix(this.bg,jolt.GRAY,0.5),this.bg)
            }
        }
        if (this.net)
        {
            for (x = 0; x < this.court; x++)
            {
                cells.set(x,this.deck + 1,'┄',jolt.COLORS.net,this.bg)
            }
        }
    }

    jolt.prototype["paintBricks"] = function (cells)
    {
        var bg, brick, g, rise, y

        rise = Math.ceil(this.slide)
        var list = _k_.list(this.bricks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            brick = list[_a_]
            y = brick.y - rise
            if (y < 0)
            {
                continue
            }
            bg = this.mix(this.bg,brick.fg,0.16 * (brick.hits - 1))
            var list1 = _k_.list(brick.glyphs)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                g = list1[_b_]
                cells.add_scaled(g.x,y,g.char,g.fg,bg,g.scale,null,g.attr)
            }
        }
    }

    jolt.prototype["paintDebris"] = function (cells)
    {
        var bit, fg, taken, x, y

        taken = new Set()
        var list = _k_.list(this.debris)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            bit = list[_a_]
            x = Math.round(bit.x)
            y = Math.round(bit.y)
            if (x < 0 || y < 0 || x + bit.w > this.cols || y + bit.h > this.floor)
            {
                continue
            }
            if (!this.isClear(taken,x,y,bit))
            {
                continue
            }
            fg = this.mix(bit.fg,this.bg,_k_.clamp(0,1,bit.age / bit.life))
            cells.add_scaled(x,y,bit.char,fg,this.bg,bit.scale,null,bit.attr)
        }
    }

    jolt.prototype["isClear"] = function (taken, x, y, bit)
    {
        var c, i, r, spots

        spots = []
        for (r = y; r < y + bit.h; r++)
        {
            for (c = x; c < x + bit.w; c++)
            {
                i = r * this.cols + c
                if (taken.has(i) || this.grid[i])
                {
                    return false
                }
                spots.push(i)
            }
        }
        var list = _k_.list(spots)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            i = list[_a_]
            taken.add(i)
        }
        return true
    }

    jolt.prototype["paintDrops"] = function (cells)
    {
        var drop

        var list = _k_.list(this.drops)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            drop = list[_a_]
            this.paintPower(cells,drop.power,drop.x,drop.y,jolt.DROP,jolt.COLORS[drop.power])
        }
    }

    jolt.prototype["paintPower"] = function (cells, power, x, y, rows, color)
    {
        var ch, cw, size

        if (this.hasImages())
        {
            ;[cw,ch] = this.term.cellsz
            size = Math.round(rows * ch)
            return this.sprite(cells,jolttiles.get(this.term,power,size,size,color),x - size / cw / 2,y - size / ch / 2)
        }
        if (y < this.rows)
        {
            return cells.set(Math.floor(x),Math.floor(y),jolt.SIGNS[power],color,this.bg)
        }
    }

    jolt.prototype["paintAim"] = function (cells)
    {
        var angle, ball, fg, i, x, y

        if (this.phase !== 'play')
        {
            return
        }
        fg = this.mix(this.bg,jolt.COLORS.glue,0.6)
        var list = _k_.list(this.balls)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            ball = list[_a_]
            if (!(ball.stuck != null))
            {
                continue
            }
            angle = ball.stuck / (this.width / 2) * Math.PI / 3
            for (i = 1; i <= 16; i++)
            {
                x = Math.floor(ball.x + Math.sin(angle) * i * 2.2)
                y = Math.floor(ball.y - Math.cos(angle) * i * 1.1)
                if (x < 0 || x >= this.court || y < 0 || this.grid[y * this.cols + x])
                {
                    break
                }
                cells.set(x,y,'·',fg,this.bg)
            }
        }
    }

    jolt.prototype["text"] = function (cells, x, y, text, fg, bg = this.bg, scale = 1)
    {
        var char

        var list = _k_.list(Array.from(text))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            char = list[_a_]
            x += cells.add_scaled(x,y,char,fg,bg,scale,null,'b')
        }
        return x
    }

    jolt.prototype["paintStatus"] = function (cells)
    {
        var best, i, icon, left, power, right, rows, score, x

        rows = this.bar * 0.85
        icon = (this.hasImages() ? rows * this.term.cellsz[1] / this.term.cellsz[0] : 1)
        x = 1
        var list = ['fire','glue']
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            power = list[_a_]
            for (i = 0; i < this.stock[power]; i++)
            {
                this.paintPower(cells,power,x + icon / 2,this.floor + this.bar / 2,rows,jolt.COLORS[power])
                x += icon + 0.4 * this.bar / 2
            }
        }
        x = Math.ceil(this.court / 2) + 4
        var list1 = ['wide','fire','glue']
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            power = list1[_b_]
            if (this[power] <= 0)
            {
                continue
            }
            x = 1 + this.text(cells,x,this.floor,`${Math.ceil(this[power])}`,jolt.COLORS[power],this.bg,this.bar)
        }
        score = `${this.score}`
        best = ` ${this.best}`
        right = this.court - 1 - this.bar * score.length
        left = right - this.bar * best.length
        if (left > x)
        {
            right = left
            this.text(cells,left + this.bar * score.length,this.floor,best,jolt.GRAY,this.bg,this.bar)
        }
        return this.text(cells,right,this.floor,score,jolt.GOLD,this.bg,this.bar)
    }

    jolt.prototype["hint"] = function ()
    {
        if (this.paused)
        {
            return ['pause','click or space goes on']
        }
        if (this.phase === 'over')
        {
            return ['game over',`${this.score} points · space starts over`]
        }
        if (this.phase === 'won')
        {
            return [((this.next >= this.lines.length ? 'end of file' : 'cleared'))]
        }
        return []
    }

    jolt.prototype["paintHint"] = function (cells)
    {
        var i, line, x, y

        y = this.limit + Math.floor((this.deck - this.limit) / 2) - 1
        var list = _k_.list(this.hint())
        for (i = 0; i < list.length; i++)
        {
            line = list[i]
            x = _k_.max(0,Math.floor((this.court - line.length) / 2))
            this.text(cells,x,y + 2 * i,line,((i ? jolt.GRAY : jolt.GOLD)))
        }
    }

    jolt.prototype["paintBalls"] = function (cells)
    {
        var b, ball, ch, color, cw, gap, i, left, size, spare, width

        color = (this.glue > 0 ? jolt.COLORS.glue : (this.wide > 0 ? jolt.COLORS.wide : [150,165,200]))
        color = this.mix(color,[255,255,255],0.15)
        ball = (this.fire > 0 ? jolt.COLORS.fire : jolt.BALL)
        width = Math.round(this.width)
        spare = _k_.max(0,this.lives - 1)
        if (this.hasImages())
        {
            ;[cw,ch] = this.term.cellsz
            size = _k_.max(4,Math.round(ch * jolt.RADIUS))
            this.sprite(cells,jolttiles.get(this.term,'paddle',width * cw,Math.round(ch * 0.6),color),this.x - width / 2,this.deck)
            var list = _k_.list(this.balls)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                b = list[_a_]
                this.sprite(cells,jolttiles.get(this.term,'ball',size,size,ball),b.x - size / cw / 2,b.y - size / ch / 2)
            }
            gap = size / cw + 1
            for (i = 0; i < spare; i++)
            {
                left = this.court / 2 + (i - spare / 2) * gap + 0.5
                this.sprite(cells,jolttiles.get(this.term,'ball',size,size,jolt.BALL),left,this.floor + (this.bar - size / ch) / 2)
            }
            this.term.hideStaleImgs(900)
            return
        }
        for (i = 0; i < width; i++)
        {
            cells.set(Math.round(this.x - width / 2) + i,this.deck,'▀',color,this.bg)
        }
        var list1 = _k_.list(this.balls)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            b = list1[_b_]
            cells.set(Math.floor(b.x),Math.floor(b.y),'●',ball,this.bg)
        }
        for (i = 0; i < spare; i++)
        {
            cells.set(Math.floor(this.court / 2 - spare) + 2 * i,this.floor,'●',jolt.BALL,this.bg)
        }
    }

    jolt.prototype["sprite"] = function (cells, img, x, y)
    {
        var ch, cw, id, left, pid, sx, sy, top

        ;[cw,ch] = this.term.cellsz
        left = _k_.max(0,Math.round((cells.x + x) * cw))
        top = _k_.max(0,Math.round((cells.y + y) * ch))
        sx = Math.floor(left / cw)
        sy = Math.floor(top / ch)
        ;[id,pid] = this.term.placeImg(img,sx,sy,left - sx * cw,top - sy * ch,img.w,img.h,900)
        this.term.showImg(id,pid)
        return this.sprites.push([id,pid,sx,sy,Math.floor((left + img.w) / cw),Math.floor((top + img.h) / ch)])
    }

    jolt.prototype["onErased"] = function (rect)
    {
        var b, id, l, pid, r, t, x1, x2, y1, y2, _973_41_

        ;[x1,y1,x2,y2] = rect
        var list = ((_973_41_=this.sprites) != null ? _973_41_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            id = list[_a_][0]
            pid = list[_a_][1]
            l = list[_a_][2]
            t = list[_a_][3]
            r = list[_a_][4]
            b = list[_a_][5]
            if (l <= x2 && r >= x1 && t <= y2 && b >= y1)
            {
                this.term.hideImg(id,pid)
            }
        }
    }

    return jolt
})()

export default jolt;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiam9sdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9tb2RlL2pvbHQua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBUTs7T0FDQSxhQUFWO09BQWlCLFlBQWpCO09BQXVCLFlBQXZCO09BQTZCLGlCQUE3Qjs7T0FDVSxnQkFBQTs7T0FDQSxhQUFBO09BQU8sV0FBQTs7O0FBRTNCLFFBQUQ7O0lBRUksTUFBQyxVQUFTO0lBQ1YsTUFBQyxVQUFTO0lBQ1YsTUFBQyxVQUFTO0lBQ1YsTUFBQyxTQUFTO0lBQ1YsTUFBQyxTQUFTO0lBQ1YsTUFBQyxXQUFTO0lBQ1YsTUFBQyxXQUFTO0lBQ1YsTUFBQyxTQUFTO0lBQ1YsTUFBQyxVQUFTO0lBQ1YsTUFBQyxTQUFTO0lBQ1YsTUFBQyxXQUFTO0lBQ1YsTUFBQyxTQUFTO0lBQ1YsTUFBQyxVQUFTO0lBQ1YsTUFBQyxRQUFTO0lBQ1YsTUFBQyxTQUFTO0lBQ1YsTUFBQyxVQUFTO0lBQ1YsTUFBQyxhQUFVLEtBQUssR0FBRyxLQUFLLEdBQUcsS0FBSztJQUNoQyxNQUFDLFlBQVUsTUFBTSxJQUFJLElBQUksS0FBSyxPQUFPLElBQUksSUFBSSxLQUFLLE1BQU0sSUFBSSxJQUFJLElBQUksS0FBSyxJQUFJLElBQUksS0FBSyxNQUFNLElBQUksSUFBSTtJQUNwRyxNQUFDLFdBQVUsS0FBSyxJQUFJLE1BQU0sSUFBSSxLQUFLLElBQUksSUFBSSxJQUFJLEtBQUs7SUFDcEQsTUFBQyxVQUFVLElBQUksSUFBSTtJQUNuQixNQUFDLFVBQVUsSUFBSSxJQUFJO0lBQ25CLE1BQUMsVUFBVSxJQUFJLElBQUk7SUFDbkIsTUFBQyxTQUFTO2FBRVYsTUFBSTs7UUFBRDs7Ozs7UUFFQyxLQUFDLE9BQVE7UUFDVCxLQUFDLFFBQVE7OztvQkFFYjs7OztRQUVJLEtBQUMsU0FBUztRQUNWLEtBQUMsUUFBUztRQUNWLEtBQUM7UUFDRCxLQUFDLE9BQVM7UUFDVixLQUFDLGlCQUFTLEtBQUMsNEJBQVU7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
