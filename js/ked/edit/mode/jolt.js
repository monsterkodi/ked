var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var jolt

import kxk from "../../../kxk.js"
let post = kxk.post

import config from "../../util/config.js"
import sound from "../../util/sound.js"
import synth from "../../util/synth.js"
import joltsounds from "../../util/joltsounds.js"

import jolttiles from "../../util/img/jolttiles.js"
import stage from "../../util/img/stage.js"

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
        this.stage = new stage(this.term)
        this.term.on('release',this.onRelease)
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
        ;(this.stage != null ? this.stage.close() : undefined)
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

    jolt.prototype["dropWidth"] = function ()
    {
        return (this.stage.isReady() ? jolt.DROP * this.term.cellsz[1] / this.term.cellsz[0] : 3)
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
        var dash, name, _653_26_

        if (this.phase === 'done')
        {
            return false
        }
        name = ((_653_26_=(event != null ? event.key : undefined)) != null ? _653_26_ : key)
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
        this.stage.clear()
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

        if (this.stage.isReady())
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
        icon = (this.stage.isReady() ? rows * this.term.cellsz[1] / this.term.cellsz[0] : 1)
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
        if (this.stage.isReady())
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
        return this.stage.show(img,cells.x + x,cells.y + y,900)
    }

    return jolt
})()

export default jolt;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiam9sdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9tb2RlL2pvbHQua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBUTs7T0FDQSxhQUFWO09BQWlCLFlBQWpCO09BQXVCLFlBQXZCO09BQTZCLGlCQUE3Qjs7T0FDVSxnQkFBQTtPQUFVLFlBQUE7O09BQ1YsYUFBQTtPQUFPLFdBQUE7OztBQUUzQixRQUFEOztJQUVJLE1BQUMsVUFBUztJQUNWLE1BQUMsVUFBUztJQUNWLE1BQUMsVUFBUztJQUNWLE1BQUMsU0FBUztJQUNWLE1BQUMsU0FBUztJQUNWLE1BQUMsV0FBUztJQUNWLE1BQUMsV0FBUztJQUNWLE1BQUMsU0FBUztJQUNWLE1BQUMsVUFBUztJQUNWLE1BQUMsU0FBUztJQUNWLE1BQUMsV0FBUztJQUNWLE1BQUMsU0FBUztJQUNWLE1BQUMsVUFBUztJQUNWLE1BQUMsUUFBUztJQUNWLE1BQUMsU0FBUztJQUNWLE1BQUMsVUFBUztJQUNWLE1BQUMsYUFBVSxLQUFLLEdBQUcsS0FBSyxHQUFHLEtBQUs7SUFDaEMsTUFBQyxZQUFVLE1BQU0sSUFBSSxJQUFJLEtBQUssT0FBTyxJQUFJLElBQUksS0FBSyxNQUFNLElBQUksSUFBSSxJQUFJLEtBQUssSUFBSSxJQUFJLEtBQUssTUFBTSxJQUFJLElBQUk7SUFDcEcsTUFBQyxXQUFVLEtBQUssSUFBSSxNQUFNLElBQUksS0FBSyxJQUFJLElBQUksSUFBSSxLQUFLO0lBQ3BELE1BQUMsVUFBVSxJQUFJLElBQUk7SUFDbkIsTUFBQyxVQUFVLElBQUksSUFBSTtJQUNuQixNQUFDLFVBQVUsSUFBSSxJQUFJO0lBQ25CLE1BQUMsU0FBUzthQUVWLE1BQUk7O1FBQUQ7Ozs7UUFFQyxLQUFDLE9BQVE7UUFDVCxLQUFDLFFBQVE7OztvQkFFYjs7OztRQUVJLEtBQUMsU0FBUztRQUNWLEtBQUMsUUFBUztRQUNWLEtBQUM7UUFDRCxLQUFDLE9BQVM7UUFDVixLQUFDLGlCQUFTLEtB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
