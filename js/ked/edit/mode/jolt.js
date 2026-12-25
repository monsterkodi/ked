var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var jolt

import kxk from "../../../kxk.js"
let post = kxk.post
let kseg = kxk.kseg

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
    jolt["FASTEST"] = 1.5
    jolt["RADIUS"] = 0.9
    jolt["PADDLE"] = 14
    jolt["WIDE"] = 24
    jolt["LIVES"] = 3
    jolt["FALL"] = 9
    jolt["BRICKS"] = 0.62
    jolt["LONG"] = 10
    jolt["LIGHT"] = 2
    jolt["ROT"] = 10
    jolt["SECONDS"] = {wide:15,fire:5}
    jolt["COLORS"] = {wide:[120,220,140],multi:[120,190,255],fire:[255,150,60],net:[230,130,255]}
    jolt["GOLD"] = [255,205,90]
    jolt["GRAY"] = [130,130,145]
    jolt["BALL"] = [235,235,245]
    jolt["SAVE"] = 'editor▸jolt▸best'
    jolt["POWERS"] = {wide:['->','=>','function','def','fn','func'],multi:['for','while','each','loop'],fire:['if','else','switch','when','case','unless','elif'],net:['⮐','return']}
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
        this.bricks = null
        this.phase = 'start'
        this.held = []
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
        this.wide = 0
        this.fire = 0
        this.net = false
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
        this.rush = 1
        this.drops = []
        this.fire = 0
        this.balls = [{x:this.x,y:0,vx:0,vy:-1}]
        return this.movePaddle(0)
    }

    jolt.prototype["wake"] = function ()
    {
        var _293_15_

        if (this.phase === 'done')
        {
            return
        }
        return this.timer = ((_293_15_=this.timer) != null ? _293_15_ : setTimeout(this.tick,((this.paused ? 100 : jolt.FRAME))))
    }

    jolt.prototype["tick"] = function ()
    {
        var dt, now, _301_37_

        this.timer = null
        if (this.phase === 'done')
        {
            return
        }
        now = performance.now()
        dt = _k_.min(0.05,(now - (((_301_37_=this.last) != null ? _301_37_ : now))) / 1000)
        this.last = now
        if (this.phase === 'play' && !(this.term.hasFocus && this.editor().hasFocus()))
        {
            this.paused = true
        }
        if (this.bricks && !this.paused)
        {
            this.update(dt)
        }
        post.emit('redraw')
        return this.wake()
    }

    jolt.prototype["update"] = function (dt)
    {
        var ball, dir, goal

        this.wide = _k_.max(0,this.wide - dt)
        this.fire = _k_.max(0,this.fire - dt)
        this.slide = _k_.max(0,this.slide - dt * this.limit / 0.6)
        goal = (this.wide > 0 ? jolt.WIDE : jolt.PADDLE)
        this.width = (this.width < goal ? _k_.min(goal,this.width + 40 * dt) : _k_.max(goal,this.width - 40 * dt))
        dir = 0
        if (_k_.in('left',this.held))
        {
            dir -= 1
        }
        if (_k_.in('right',this.held))
        {
            dir += 1
        }
        this.movePaddle(dir * 95 * dt)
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

    jolt.prototype["movePaddle"] = function (dx)
    {
        var half

        half = this.width / 2
        this.x = _k_.clamp(half,this.court - half,this.x + dx)
        if (this.phase === 'ready')
        {
            this.balls[0].x = this.x
            return this.balls[0].y = this.deck - jolt.RADIUS / 2
        }
    }

    jolt.prototype["launch"] = function ()
    {
        if (this.phase !== 'ready' || this.slide > 0)
        {
            return
        }
        this.phase = 'play'
        this.aim(this.balls[0],0.25 * ((Math.random() < 0.5 ? 1 : -1)))
        return this.hear('launch',null,this.x)
    }

    jolt.prototype["aim"] = function (ball, side)
    {
        var angle

        angle = side * Math.PI / 3
        ball.vx = Math.sin(angle)
        return ball.vy = -Math.cos(angle)
    }

    jolt.prototype["moveBall"] = function (ball, dt)
    {
        var count, i, low, r, step, way, x, y

        r = jolt.RADIUS
        way = jolt.SPEED * config.get('jolt.speed') * this.rush * (1 + 0.1 * _k_.min(5,this.lap)) * dt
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
        this.rush = _k_.min(jolt.FASTEST,this.rush + 0.012)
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
        var g, power

        this.put(brick,null)
        this.bricks.splice(this.bricks.indexOf(brick),1)
        this.combo += 1
        this.score += brick.glyphs.length * (1 + Math.floor(this.combo / 5))
        this.best = _k_.max(this.best,this.score)
        this.hear('brick',_k_.min(this.combo,joltsounds.SCALE.length) - 1,brick.x)
        power = this.powerOf(brick.word)
        if (power && !this.drops.some(function (drop)
            {
                return drop.power === power
            }))
        {
            this.drops.push({power:power,word:brick.word,x:brick.x + brick.w / 2,y:brick.y})
        }
        else
        {
            var list = _k_.list(brick.glyphs)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                g = list[_a_]
                this.scatter(g,0.7)
            }
        }
        if (this.bricks.length <= this.few)
        {
            return this.win()
        }
    }

    jolt.prototype["rot"] = function (dt)
    {
        this.idle += dt * _k_.min(1,config.get('jolt.speed'))
        if (this.idle < jolt.ROT)
        {
            return
        }
        this.idle = jolt.ROT * 0.7
        return this.break(this.bricks[Math.floor(Math.random() * this.bricks.length)])
    }

    jolt.prototype["powerOf"] = function (word)
    {
        var power, words

        for (power in jolt.POWERS)
        {
            words = jolt.POWERS[power]
            if (_k_.in(word,words))
            {
                return power
            }
        }
        return (/^[\d.]+$/.test(word) ? 'multi' : null)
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
        this.net = false
        this.fresh = true
        if ((this.next != null))
        {
            this.next = this.from
        }
        return this.phase = 'load'
    }

    jolt.prototype["moveDrops"] = function (dt)
    {
        return this.drops = this.drops.filter((function (drop)
        {
            var half

            drop.y += jolt.FALL * dt
            half = this.widthOf(drop.word) / 2 + 1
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
        this.hear(power,null,this.x)
        switch (power)
        {
            case 'net':
                return this.net = true

            case 'wide':
                return this.wide = jolt.SECONDS.wide

            case 'fire':
                return this.fire = jolt.SECONDS.fire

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
                    if (source.vy > 0 && source.y < this.limit)
                    {
                        ball.vy = -ball.vy
                    }
                    this.balls.push(ball)
                }
                break
        }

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
        var name, _585_26_

        if (this.phase === 'done')
        {
            return false
        }
        name = ((_585_26_=(event != null ? event.key : undefined)) != null ? _585_26_ : key)
        if (_k_.in(name,['left','right']) && key === name)
        {
            if (this.releases)
            {
                if (!(_k_.in(name,this.held)))
                {
                    this.held.push(name)
                }
            }
            else if (!this.paused)
            {
                this.movePaddle((name === 'left' ? -5 : 5))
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
        else
        {
            return this.launch()
        }
    }

    jolt.prototype["onRelease"] = function (combo, event)
    {
        this.releases = true
        return this.held = this.held.filter(function (name)
        {
            return name !== event.key
        })
    }

    jolt.prototype["mouseItems"] = function ()
    {
        return (this.phase === 'done' ? [] : [this])
    }

    jolt.prototype["onMouse"] = function (event)
    {
        if (event.handled || !this.bricks || !this.state.cells.isInsideEvent(event))
        {
            return
        }
        if (_k_.in(event.type,['move','drag']) && !this.paused)
        {
            this.movePaddle(this.mouseX(event) - this.x)
        }
        if (event.type === 'press')
        {
            post.emit('focus',this.state.owner())
            this.go()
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
        var bg, drop, width, x, y

        var list = _k_.list(this.drops)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            drop = list[_a_]
            width = this.widthOf(drop.word)
            x = _k_.clamp(0,_k_.max(0,this.court - width - 2),Math.round(drop.x - width / 2) - 1)
            y = Math.round(drop.y)
            if (y >= this.floor)
            {
                continue
            }
            bg = jolt.COLORS[drop.power]
            this.text(cells,x,y,` ${drop.word} `,[20,20,26],bg)
        }
    }

    jolt.prototype["widthOf"] = function (text)
    {
        return Array.from(text).reduce((function (sum, char)
        {
            return sum + _k_.max(1,kseg.segWidth(char))
        }),0)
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
        var best, x

        best = `best ${this.best}`
        if (this.court >= 60)
        {
            this.text(cells,this.court - 1 - this.bar * best.length,this.floor,best,jolt.GRAY,this.bg,this.bar)
        }
        x = this.text(cells,1,this.floor,`${this.score}`,jolt.GOLD,this.bg,this.bar)
        if (this.wide > 0)
        {
            x = this.text(cells,x + this.bar,this.floor,`${Math.ceil(this.wide)}`,jolt.COLORS.wide,this.bg,this.bar)
        }
        if (this.fire > 0)
        {
            return this.text(cells,x + this.bar,this.floor,`${Math.ceil(this.fire)}`,jolt.COLORS.fire,this.bg,this.bar)
        }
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

        color = (this.wide > 0 ? jolt.COLORS.wide : [150,165,200])
        color = this.mix(color,[255,255,255],0.15)
        ball = (this.fire > 0 ? jolt.COLORS.fire : jolt.BALL)
        width = Math.round(this.width)
        spare = _k_.max(0,this.lives - 1)
        if (this.term.textSizing && !_k_.empty(this.term.cellsz))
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
        var b, id, l, pid, r, t, x1, x2, y1, y2, _822_41_

        ;[x1,y1,x2,y2] = rect
        var list = ((_822_41_=this.sprites) != null ? _822_41_ : [])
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiam9sdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9tb2RlL2pvbHQua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBUTtJQUFLOztPQUNMLGFBQVY7T0FBaUIsWUFBakI7T0FBdUIsWUFBdkI7T0FBNkIsaUJBQTdCOztPQUNVLGdCQUFBOztPQUNBLGFBQUE7T0FBTyxXQUFBOzs7QUFFM0IsUUFBRDs7SUFFSSxNQUFDLFVBQVM7SUFDVixNQUFDLFVBQVM7SUFDVixNQUFDLFlBQVM7SUFDVixNQUFDLFdBQVM7SUFDVixNQUFDLFdBQVM7SUFDVixNQUFDLFNBQVM7SUFDVixNQUFDLFVBQVM7SUFDVixNQUFDLFNBQVM7SUFDVixNQUFDLFdBQVM7SUFDVixNQUFDLFNBQVM7SUFDVixNQUFDLFVBQVM7SUFDVixNQUFDLFFBQVM7SUFDVixNQUFDLGFBQVUsS0FBSyxHQUFHLEtBQUs7SUFDeEIsTUFBQyxZQUFVLE1BQU0sSUFBSSxJQUFJLEtBQUssT0FBTyxJQUFJLElBQUksS0FBSyxNQUFNLElBQUksSUFBSSxJQUFJLEtBQUssSUFBSSxJQUFJO0lBQ2pGLE1BQUMsVUFBVSxJQUFJLElBQUk7SUFDbkIsTUFBQyxVQUFVLElBQUksSUFBSTtJQUNuQixNQUFDLFVBQVUsSUFBSSxJQUFJO0lBQ25CLE1BQUMsU0FBUztJQUNWLE1BQUMsWUFDRyxNQUFRLEtBQUssS0FBSyxXQUFXLE1BQU0sS0FBSyxRQUN4QyxPQUFRLE1BQU0sUUFBUSxPQUFPLFFBQzdCLE1BQVEsS0FBSyxPQUFPLFNBQVMsT0FBTyxPQUFPLFNBQVMsUUFDcEQsS0FBUSxJQUFJO2FBR2hCLE1BQUk7O1FBQUQ7Ozs7O1FBRUMsS0FBQyxPQUFRO1FBQ1QsS0FBQyxRQUFROzs7b0JBRWI7O1FBRUksS0FBQyxTQUFTO1FBQ1YsS0FBQyxRQUFTO1FBQ1YsS0FBQztRQUNELEtBQUMsU0FBUztRQUNWLEtBQUMsUUFBUyxLQUFLO1FBQ2YsS0FBQyxRQUFTO1FBQ1YsS0FBQyxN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
