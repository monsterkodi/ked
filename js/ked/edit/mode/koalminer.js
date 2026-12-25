var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var koalminer

import kxk from "../../../kxk.js"
let post = kxk.post
let kseg = kxk.kseg

import config from "../../util/config.js"
import sound from "../../util/sound.js"
import synth from "../../util/synth.js"
import koalsounds from "../../util/koalsounds.js"

import koaltiles from "../../util/img/koaltiles.js"

import editor from "../editor.js"
import mode from "../mode.js"


koalminer = (function ()
{
    koalminer["STEP"] = 120
    koalminer["FRAME"] = 40
    koalminer["REVEAL"] = 30
    koalminer["GLOW"] = 75
    koalminer["WIDTH"] = 40
    koalminer["HEIGHT"] = 22
    koalminer["SMALL"] = [20,12]
    koalminer["LIVES"] = 3
    koalminer["MOST"] = 9
    koalminer["GROWTH"] = 0.03
    koalminer["LIMIT"] = 200
    koalminer["MAGIC"] = 60
    koalminer["DIRS"] = [[0,-1],[1,0],[0,1],[-1,0]]
    koalminer["KEYS"] = {up:0,right:1,down:2,left:3,w:0,d:1,s:2,a:3}
    koalminer["ICONS"] = {me:'🐨',gem:'💎',bug:'🦋',bee:'🐝',boom:'💥'}
    koalminer["SPECKS"] = '····∙··˙··,· '
    koalminer["GOLD"] = [255,205,90]
    koalminer["SAVE"] = 'editor▸koalminer'
    koalminer["CODES"] = {steel:'S',brick:'B',dirt:'d',me:'K',exit:'E',slime:'A',magic:'M'}
    koalminer["SLIME"] = [84,164,62]
    koalminer["GLIMMER"] = [[255,205,90],[150,210,255],[215,150,255],[255,160,120]]
    koalminer["THEMES"] = [{ground:[44,31,20],speck:[84,62,40],brick:[150,70,48],steel:[96,106,128]},{ground:[22,36,24],speck:[50,80,50],brick:[138,96,62],steel:[112,118,98]},{ground:[20,28,48],speck:[50,68,108],brick:[122,76,130],steel:[84,112,128]},{ground:[40,24,44],speck:[84,54,92],brick:[60,118,114],steel:[122,100,130]},{ground:[52,24,18],speck:[104,54,40],brick:[132,112,74],steel:[116,104,98]},{ground:[32,33,37],speck:[70,72,80],brick:[96,76,160],steel:[104,110,116]}]
    function koalminer (state)
    {
        this.state = state
    
        this["onErased"] = this["onErased"].bind(this)
        this["onRelease"] = this["onRelease"].bind(this)
        this["tick"] = this["tick"].bind(this)
        this["decode"] = this["decode"].bind(this)
        this["encode"] = this["encode"].bind(this)
        this["save"] = this["save"].bind(this)
        this.name = 'koalminer'
        this.phase = 'done'
    }

    koalminer.prototype["start"] = function ()
    {
        this.text = null
        this.held = []
        this.tap = null
        this.grab = false
        this.near = true
        this.paused = false
        this.resumed = false
        this.steps = 0
        this.flash = 0
        this.elapsed = 0
        this.pulse = 0
        this.glow = 0
        this.sprites = []
        this.heard = {}
        sound.start(this.name,synth.samples(koalsounds))
        this.best = ked.session.get(`${koalminer.SAVE}▸best`,0)
        this.phase = 'start'
        this.term = this.state.cells.screen.t
        this.term.on('release',this.onRelease)
        post.on('screen.erased',this.onErased)
        return post.emit('redraw')
    }

    koalminer.prototype["stop"] = function ()
    {
        this.save()
        sound.stop(this.name)
        clearTimeout(this.timer)
        this.timer = null
        this.phase = 'done'
        ;(this.term != null ? this.term.removeListener('release',this.onRelease) : undefined)
        post.removeListener('screen.erased',this.onErased)
        return post.emit('redraw')
    }

    koalminer.prototype["quit"] = function ()
    {
        if (this.phase === 'done')
        {
            return
        }
        this.save()
        clearTimeout(this.timer)
        this.phase = 'done'
        return this.timer = setTimeout(((function ()
        {
            return mode.stop(this.state,this.name)
        }).bind(this)),0)
    }

    koalminer.prototype["editor"] = function ()
    {
        return editor.instances[this.state.owner()]
    }

    koalminer.prototype["textLoaded"] = function ()
    {
        return this.quit()
    }

    koalminer.prototype["viewChanged"] = function ()
    {
        if (this.text)
        {
            return this.quit()
        }
    }

    koalminer.prototype["newGame"] = function ()
    {
        this.lives = koalminer.LIVES
        this.score = 0
        this.cave = 1
        this.bonus = false
        this.paused = false
        this.resumed = false
        this.hash = this.mine
        return this.dig()
    }

    koalminer.prototype["jump"] = function (cave)
    {
        this.cave = cave
    
        if (this.lives <= 0)
        {
            this.lives = koalminer.LIVES
        }
        this.bonus = false
        this.paused = false
        this.resumed = false
        return this.dig()
    }

    koalminer.prototype["save"] = function ()
    {
        var game

        if (_k_.in(this.phase,['done','start']))
        {
            return
        }
        ked.session.set(`${koalminer.SAVE}▸best`,this.best)
        game = {cave:this.cave,lives:this.lives,score:this.score,hash:this.hash,bonus:this.bonus}
        switch (this.phase)
        {
            case 'play':
                game.time = Math.ceil(this.time)
                game.found = this.found
                game.magic = this.magic
                game.grid = this.grid.map(this.encode).join('')
                break
            case 'won':
                game.score += Math.ceil(_k_.max(0,this.time))
                this.advance(game)
                break
            case 'dead':
                this.fail(game)
                break
        }

        if (this.phase === 'over' || game.lives <= 0)
        {
            return ked.session.del(`${koalminer.SAVE}▸game`)
        }
        else
        {
            return ked.session.set(`${koalminer.SAVE}▸game`,game)
        }
    }

    koalminer.prototype["resume"] = function ()
    {
        var game, i, o, x, y, _155_32_

        game = ked.session.get(`${koalminer.SAVE}▸game`)
        if (!(game != null ? game.cave : undefined) || !game.lives)
        {
            return false
        }
        this.cave = game.cave
        this.lives = game.lives
        this.score = game.score
        this.hash = game.hash
        this.bonus = game.bonus === true
        this.dig()
        if ((game.grid != null ? game.grid.length : undefined) === this.grid.length)
        {
            this.grid = Array.from(game.grid).map(this.decode)
            this.time = game.time
            this.found = game.found
            this.magic = ((_155_32_=game.magic) != null ? _155_32_ : 0)
            this.open = this.found >= this.needed
            var list = _k_.list(this.grid)
            for (i = 0; i < list.length; i++)
            {
                o = list[i]
                x = i % this.w
                y = Math.floor(i / this.w)
                if ((o != null ? o.k : undefined) === 'me')
                {
                    ;[this.px,this.py] = [x,y]
                }
                if ((o != null ? o.k : undefined) === 'exit')
                {
                    ;[this.ex,this.ey] = [x,y]
                }
            }
        }
        this.paused = true
        this.resumed = true
        return true
    }

    koalminer.prototype["encode"] = function (o)
    {
        if (!o)
        {
            return '_'
        }
        switch (o.k)
        {
            case 'rock':
                return (o.falling ? 'r' : 'R')

            case 'gem':
                return (o.falling ? 'g' : 'G')

            case 'bug':
                return `${o.dir}`

            case 'bee':
                return `${o.dir + 4}`

            case 'boom':
                return (o.gem ? 'G' : '_')

            default:
                return koalminer.CODES[o.k]
        }

    }

    koalminer.prototype["decode"] = function (c)
    {
        var code, k, n, o

        if (c === '_')
        {
            return null
        }
        for (k in koalminer.CODES)
        {
            code = koalminer.CODES[k]
            if (code === c)
            {
                return this.thing(k)
            }
        }
        if (_k_.in(c,['r','R','g','G']))
        {
            o = this.thing((c.toLowerCase() === 'r' ? 'rock' : 'gem'))
            o.falling = _k_.in(c,['r','g'])
            return o
        }
        n = parseInt(c)
        o = this.thing((n < 4 ? 'bug' : 'bee'))
        o.dir = n % 4
        return o
    }

    koalminer.prototype["hear"] = function (name, x = this.px, y = this.py, loud = 1)
    {
        loud = loud * this.reach(x,y)
        if ((this.heard[name] != null ? this.heard[name].loud : undefined) >= loud)
        {
            return
        }
        return this.heard[name] = {loud:loud,pan:this.pan(x)}
    }

    koalminer.prototype["reach"] = function (x, y)
    {
        return 1 / (1 + ((x - this.px) ** 2 + (y - this.py) ** 2) / 150)
    }

    koalminer.prototype["sense"] = function (source, x, y)
    {
        var reach

        reach = this.reach(x,y)
        source.near = _k_.max(source.near,reach)
        source.sum += reach
        return source.x += reach * x
    }

    koalminer.prototype["pan"] = function (x)
    {
        return 0.5 * (2 * x / (this.w - 1) - 1)
    }

    koalminer.prototype["volume"] = function ()
    {
        return (config.get('koalminer.sound',true) ? config.get('koalminer.volume',0.6) : 0)
    }

    koalminer.prototype["playHeard"] = function ()
    {
        var count, heard, name, variant, volume

        volume = this.volume()
        if (volume > 0)
        {
            for (name in this.heard)
            {
                heard = this.heard[name]
                count = koalsounds.VARIANTS[name]
                variant = (name === 'count' ? this.steps % count : Math.floor(Math.random() * count))
                sound.play(`${name}${variant}`,heard.loud * volume,heard.pan)
            }
        }
        return this.heard = {}
    }

    koalminer.prototype["mute"] = function ()
    {
        config.change('koalminer.sound',!config.get('koalminer.sound',true))
        this.hear('gem')
        return this.playHeard()
    }

    koalminer.prototype["surroundings"] = function ()
    {
        if (this.phase === 'play' && this.time <= 10 && Math.ceil(this.time) !== Math.ceil(this.time + koalminer.STEP / 1000))
        {
            return this.hear('tick')
        }
    }

    koalminer.prototype["playSlime"] = function (quiet)
    {
        var alive, loud, pan, size

        alive = this.slimes > 0 && !quiet && _k_.in(this.phase,['play','dead'])
        if (!alive && !this.bubbling)
        {
            return
        }
        this.bubbling = alive
        size = _k_.min(1,this.slimes / koalminer.LIMIT)
        loud = (alive ? this.goo.near * (0.35 + 0.65 * size) * this.volume() : 0)
        pan = (alive ? this.pan(this.goo.x / this.goo.sum) : 0)
        sound.loop('simmer0',loud * Math.sqrt(1 - 0.7 * size),pan,1200 + 1800 * size)
        return sound.loop('boil0',loud * Math.sqrt(size),pan,1500 + 3500 * size)
    }

    koalminer.prototype["playWall"] = function (quiet)
    {
        var alive, left, loud

        alive = this.magic > 0 && this.wall.sum > 0 && !quiet && _k_.in(this.phase,['play','dead'])
        if (!alive && !this.shimmering)
        {
            return
        }
        this.shimmering = alive
        if (!alive)
        {
            return sound.loop('shimmer0',0,0,2500)
        }
        left = this.magic / koalminer.MAGIC
        loud = (0.2 + 0.4 * this.wall.near) * this.volume() * _k_.min(1,left * 8)
        if (left < 0.25 && this.steps % 2)
        {
            loud *= 0.3
        }
        return sound.loop('shimmer0',loud,this.pan(this.wall.x / this.wall.sum),2500 + 5500 * left)
    }

    koalminer.prototype["random"] = function ()
    {
        this.seed = (this.seed * 16807) % 2147483647
        return this.seed / 2147483647
    }

    koalminer.prototype["pick"] = function (lo, hi)
    {
        return lo + Math.floor(this.random() * (hi - lo + 1))
    }

    koalminer.prototype["at"] = function (x, y)
    {
        return this.grid[y * this.w + x]
    }

    koalminer.prototype["set"] = function (x, y, o)
    {
        return this.grid[y * this.w + x] = o
    }

    koalminer.prototype["special"] = function ()
    {
        if (this.bonus)
        {
            return 'bonus'
        }
        if (this.cave % 10 === 5)
        {
            return 'amoeba'
        }
        if (this.cave % 10 === 0)
        {
            return 'magic'
        }
        return ''
    }

    koalminer.prototype["advance"] = function (game)
    {
        if (game.cave % 5 === 0 && !game.bonus)
        {
            game.bonus = true
            return game.lives = _k_.min(koalminer.MOST,game.lives + 1)
        }
        else
        {
            game.bonus = false
            return game.cave += 1
        }
    }

    koalminer.prototype["fail"] = function (game)
    {
        if (game.bonus)
        {
            return this.advance(game)
        }
        else
        {
            return game.lives -= 1
        }
    }

    koalminer.prototype["thing"] = function (kind)
    {
        return {k:kind,turn:this.turn,falling:false,dir:0,age:0,look:Math.floor(Math.random() * koaltiles.STONES.length * koaltiles.SPINS)}
    }

    koalminer.prototype["spin"] = function (o, dx)
    {
        var n

        n = koaltiles.SPINS
        return o.look += (o.look % n + dx + n) % n - o.look % n
    }

    koalminer.prototype["kindAt"] = function (x, y)
    {
        var _310_27_

        return ((_310_27_=this.at(x,y)) != null ? _310_27_.k : undefined)
    }

    koalminer.prototype["dig"] = function ()
    {
        var i

        this.kind = this.special()
        this.w = (this.bonus ? koalminer.SMALL[0] : koalminer.WIDTH)
        this.h = (this.bonus ? koalminer.SMALL[1] : koalminer.HEIGHT)
        this.magic = 0
        this.slimes = 0
        this.wall = {near:0,sum:0,x:0}
        this.turn = 0
        this.cover = koalminer.REVEAL
        this.glow = koalminer.GLOW
        this.badge = koalminer.GLOW
        this.ready = true
        this.theme = koalminer.THEMES[(this.cave - 1 + ((this.bonus ? 3 : 0))) % koalminer.THEMES.length]
        this.time = _k_.max(((this.kind ? 120 : 80)),160 - this.cave * 10)
        this.needed = _k_.min(24,10 + this.cave * 2)
        if (this.kind === 'magic')
        {
            this.time *= 2
        }
        if (this.bonus)
        {
            ;[this.time,this.needed] = [40,8]
        }
        this.found = 0
        this.pushed = 0
        this.open = false
        this.camera = null
        this.phase = 'play'
        this.seed = (this.hash + this.cave * 7919 + ((this.bonus ? 4001 : 0))) % 2147483646 + 1
        this.seed0 = this.seed
        this.soil = []
        for (i = 0; i < 300; i++)
        {
            this.fill()
            if (this.isFair())
            {
                break
            }
        }
        this.hear((this.bonus ? 'life' : 'start'))
        this.playHeard()
        return this.save()
    }

    koalminer.prototype["fill"] = function ()
    {
        var h, i, length, n, r, rocks, w, x, y

        w = this.w
        h = this.h
        this.grid = new Array(w * h).fill(null)
        rocks = _k_.min(0.22,0.12 + this.cave * 0.01)
        for (y = 0; y < h; y++)
        {
            for (x = 0; x < w; x++)
            {
                if (x === 0 || y === 0 || x === w - 1 || y === h - 1)
                {
                    this.set(x,y,this.thing('steel'))
                    continue
                }
                r = this.random()
                if (r < rocks)
                {
                    this.set(x,y,this.thing('rock'))
                }
                else if (r < rocks + 0.08)
                {
                    this.set(x,y,null)
                }
                else
                {
                    this.set(x,y,this.thing('dirt'))
                }
            }
        }
        for (i = 0; i < ((this.bonus ? 1 : 4)); i++)
        {
            length = (this.bonus ? this.pick(4,7) : this.pick(6,16))
            x = this.pick(3,w - 4 - length)
            y = this.pick(4,h - 4)
            for (n = 0; n < length; n++)
            {
                this.set(x + n,y,this.thing('brick'))
            }
        }
        for (i = 0; i < this.needed + ((this.bonus ? 5 : (this.kind === 'amoeba' ? 15 : 8))); i++)
        {
            this.set(this.pick(1,w - 2),this.pick(1,h - 2),this.thing('gem'))
        }
        for (i = 0; i < ((this.bonus ? 1 : _k_.min(8,1 + this.cave))); i++)
        {
            this.room('bug')
        }
        for (i = 0; i < ((this.bonus ? 0 : _k_.min(6,this.cave - 1))); i++)
        {
            this.room('bee')
        }
        if (this.kind === 'amoeba')
        {
            this.plantAmoeba()
        }
        if (this.kind === 'magic')
        {
            this.buildMagic()
        }
        this.px = 3
        this.py = 3
        for (y = 1; y <= 5; y++)
        {
            for (x = 1; x <= 6; x++)
            {
                this.set(x,y,this.thing('dirt'))
            }
        }
        this.set(this.px,this.py,this.thing('me'))
        this.ex = w - 2
        this.ey = this.pick(3,h - 3)
        this.set(this.ex,this.ey,this.thing('exit'))
        this.set(this.ex - 1,this.ey,this.thing('dirt'))
        return this.set(this.ex - 1,this.ey - 1,this.thing('dirt'))
    }

    koalminer.prototype["plantAmoeba"] = function ()
    {
        var c, gap, r, x, y

        x = this.pick(10,this.w - 15)
        y = this.pick(7,this.h - 10)
        for (r = y - 3; r <= y + 7; r++)
        {
            for (c = x - 1; c <= x + 11; c++)
            {
                this.set(c,r,this.thing('dirt'))
            }
        }
        for (r = y; r <= y + 6; r++)
        {
            for (c = x; c <= x + 10; c++)
            {
                if (_k_.in(r,[y,y + 6]) || _k_.in(c,[x,x + 10]))
                {
                    this.set(c,r,this.thing('brick'))
                }
            }
        }
        gap = this.pick(x + 3,x + 7)
        this.set(gap,y,this.thing('dirt'))
        this.set(gap,y - 2,this.thing('rock'))
        return this.set(this.pick(x + 2,x + 8),y + 5,this.thing('slime'))
    }

    koalminer.prototype["buildMagic"] = function ()
    {
        var n, x, y

        x = this.pick(11,this.w - 17)
        y = this.pick(9,14)
        for (n = 0; n < 12; n++)
        {
            this.set(x + n,y - 2,this.thing((n % 2 ? 'dirt' : 'rock')))
            this.set(x + n,y - 1,this.thing('dirt'))
            this.set(x + n,y,this.thing('magic'))
            this.set(x + n,y + 1,null)
            this.set(x + n,y + 2,null)
        }
    }

    koalminer.prototype["room"] = function (kind)
    {
        var c, h, r, w, x, y

        w = (kind === 'bug' ? 7 : 1)
        h = (kind === 'bug' ? 1 : 5)
        x = this.pick(_k_.min(10,this.w - 4 - w),this.w - 4 - w)
        y = this.pick(3,this.h - 3 - h)
        for (r = y - 1; r <= y + h; r++)
        {
            for (c = x - 1; c <= x + w; c++)
            {
                this.set(c,r,this.thing('dirt'))
            }
        }
        for (r = y; r < y + h; r++)
        {
            for (c = x; c < x + w; c++)
            {
                this.set(c,r,null)
            }
        }
        return this.set(x,y,this.thing(kind))
    }

    koalminer.prototype["isFair"] = function ()
    {
        var d, exit, gems, id, k, nx, ny, queue, seen, w, x, y

        w = this.w
        seen = new Set([this.py * w + this.px])
        queue = [[this.px,this.py]]
        gems = 0
        exit = false
        while (queue.length)
        {
            ;[x,y] = queue.pop()
            var list = _k_.list(koalminer.DIRS)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                d = list[_a_]
                nx = x + d[0]
                ny = y + d[1]
                id = ny * w + nx
                k = this.kindAt(nx,ny)
                if (k === 'exit')
                {
                    exit = true
                }
                if (seen.has(id) || _k_.in(k,['steel','brick','rock','exit','slime','magic']))
                {
                    continue
                }
                seen.add(id)
                if (k === 'gem')
                {
                    gems += 1
                }
                queue.push([nx,ny])
            }
        }
        return exit && gems >= this.needed
    }

    koalminer.prototype["wake"] = function ()
    {
        var _475_15_

        if (this.phase === 'done')
        {
            return
        }
        return this.timer = ((_475_15_=this.timer) != null ? _475_15_ : setTimeout(this.tick,this.delay()))
    }

    koalminer.prototype["delay"] = function ()
    {
        return ((this.cover > 0 || this.glow > 0 && !this.isPaused()) ? koalminer.FRAME : koalminer.STEP)
    }

    koalminer.prototype["tick"] = function ()
    {
        var delay, paused

        this.timer = null
        if (this.phase === 'done')
        {
            return
        }
        delay = this.delay()
        paused = this.isPaused()
        this.pulse += delay / koalminer.FRAME
        if (this.cover > 0)
        {
            this.cover -= 1
        }
        else if (!paused)
        {
            this.badge = _k_.max(0,this.badge - 1)
            if (!this.ready)
            {
                this.glow = _k_.max(0,this.glow - 1)
            }
            this.elapsed += delay
            if (this.elapsed >= koalminer.STEP)
            {
                this.elapsed = 0
                this.step()
            }
        }
        this.playSlime(paused || this.cover > 0)
        this.playWall(paused || this.cover > 0)
        if (paused && !this.rested || this.steps % 40 === 39)
        {
            this.save()
        }
        this.rested = paused
        post.emit('redraw')
        return this.wake()
    }

    koalminer.prototype["isPaused"] = function ()
    {
        return this.paused || !this.term.hasFocus || !this.editor().hasFocus()
    }

    koalminer.prototype["step"] = function ()
    {
        var bonus

        this.steps += 1
        this.flash = _k_.max(0,this.flash - 1)
        if (this.ready)
        {
            if (this.phase === 'play' && !(this.tap != null) && _k_.empty(this.held))
            {
                return
            }
            this.ready = false
            this.badge = 0
            this.glow = _k_.min(this.glow,12)
        }
        if (this.phase !== 'won')
        {
            this.scan()
            if (this.magic > 0)
            {
                this.magic = this.magic - 1 || -1
            }
        }
        switch (this.phase)
        {
            case 'play':
                this.time -= koalminer.STEP / 1000
                this.surroundings()
                if (this.time <= 0)
                {
                    this.explode(this.px,this.py)
                }
                break
            case 'won':
                if (this.time > 0)
                {
                    bonus = _k_.min(5,Math.ceil(this.time))
                    this.time -= bonus
                    this.score += bonus
                    this.hear('count')
                }
                else
                {
                    this.advance(this)
                    this.dig()
                }
                break
            case 'dead':
                this.wait -= 1
                if (this.wait <= 0)
                {
                    this.revive()
                }
                break
        }

        this.best = _k_.max(this.best,this.score)
        return this.playHeard()
    }

    koalminer.prototype["revive"] = function ()
    {
        this.fail(this)
        if (this.lives > 0)
        {
            return this.dig()
        }
        else
        {
            this.phase = 'over'
            this.hear('over')
            return this.save()
        }
    }

    koalminer.prototype["scan"] = function ()
    {
        var o, x, y

        this.turn += 1
        this.slimes = 0
        this.goo = {near:0,sum:0,x:0}
        this.wall = {near:0,sum:0,x:0}
        this.hungry = false
        for (y = 1; y < this.h - 1; y++)
        {
            for (x = 1; x < this.w - 1; x++)
            {
                o = this.at(x,y)
                if (!o || o.turn === this.turn)
                {
                    continue
                }
                switch (o.k)
                {
                    case 'rock':
                    case 'gem':
                        this.drop(o,x,y)
                        break
                    case 'bug':
                    case 'bee':
                        this.flutter(o,x,y)
                        break
                    case 'boom':
                        this.burn(o,x,y)
                        break
                    case 'slime':
                        this.ooze(o,x,y)
                        break
                    case 'magic':
                        this.sense(this.wall,x,y)
                        break
                    case 'me':
                        this.walk(o)
                        break
                }

            }
        }
        if (this.slimes && (!this.hungry || this.slimes >= koalminer.LIMIT))
        {
            return this.curdle()
        }
    }

    koalminer.prototype["move"] = function (o, x, y, nx, ny)
    {
        o.turn = this.turn
        o.loose = true
        this.set(x,y,null)
        return this.set(nx,ny,o)
    }

    koalminer.prototype["ooze"] = function (o, x, y)
    {
        var d, free

        this.slimes += 1
        this.sense(this.goo,x,y)
        free = koalminer.DIRS.filter((function (d)
        {
            var _591_68_

            return _k_.in((((_591_68_=this.kindAt(x + d[0],y + d[1])) != null ? _591_68_ : 'dirt')),['dirt','boom'])
        }).bind(this))
        if (_k_.empty(free))
        {
            return
        }
        this.hungry = true
        if (Math.random() > koalminer.GROWTH)
        {
            return
        }
        d = free[Math.floor(Math.random() * free.length)]
        if (this.kindAt(x + d[0],y + d[1]) !== 'boom')
        {
            return this.set(x + d[0],y + d[1],this.thing('slime'))
        }
    }

    koalminer.prototype["curdle"] = function ()
    {
        var kind

        kind = (this.hungry ? 'rock' : 'gem')
        this.hear((this.hungry ? 'rocks' : 'diamonds'))
        this.grid = this.grid.map((function (o)
        {
            return ((o != null ? o.k : undefined) === 'slime' ? this.thing(kind) : o)
        }).bind(this))
        this.flash = 3
        return this.slimes = 0
    }

    koalminer.prototype["convert"] = function (o, x, y)
    {
        var other

        if (this.magic === 0)
        {
            this.magic = koalminer.MAGIC
        }
        if (this.at(x,y + 2))
        {
            return
        }
        other = this.thing((o.k === 'rock' ? 'gem' : 'rock'))
        other.falling = true
        this.set(x,y,null)
        return this.set(x,y + 2,other)
    }

    koalminer.prototype["isSlope"] = function (o)
    {
        return _k_.in(o.k,['brick','magic']) || (_k_.in(o.k,['rock','gem']) && !o.falling)
    }

    koalminer.prototype["lands"] = function (ground)
    {
        if (!ground || (ground.falling && !ground.landed) || _k_.in(ground.k,['me','bug','bee','boom']))
        {
            return false
        }
        return ground.k !== 'magic' || this.magic < 0
    }

    koalminer.prototype["drop"] = function (o, x, y)
    {
        var below, dx, landing

        below = this.at(x,y + 1)
        landing = (o.k === 'rock' ? 'thud' : 'ting')
        if (!below)
        {
            o.falling = true
            o.landed = this.lands(this.at(x,y + 2))
            if (o.landed)
            {
                this.hear(landing,x,y + 1)
            }
            return this.move(o,x,y,x,y + 1)
        }
        if (o.falling && _k_.in(below.k,['me','bug','bee']))
        {
            return this.explode(x,y + 1)
        }
        if (o.falling && below.k === 'magic' && this.magic >= 0)
        {
            return this.convert(o,x,y)
        }
        if (this.isSlope(below))
        {
            var list = [-1,1]
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                dx = list[_a_]
                if (!this.at(x + dx,y) && !this.at(x + dx,y + 1))
                {
                    o.falling = true
                    o.landed = false
                    this.spin(o,dx)
                    return this.move(o,x,y,x + dx,y)
                }
            }
        }
        if (o.falling && !o.landed)
        {
            this.hear(landing,x,y)
        }
        return o.falling = false
    }

    koalminer.prototype["flutter"] = function (o, x, y)
    {
        var d, dir, hand

        var list = _k_.list(koalminer.DIRS)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            d = list[_a_]
            if (_k_.in(this.kindAt(x + d[0],y + d[1]),['me','slime']))
            {
                return this.explode(x,y)
            }
        }
        hand = (o.k === 'bug' ? 1 : -1)
        var list1 = [(o.dir + hand + 4) % 4,o.dir]
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            dir = list1[_b_]
            d = koalminer.DIRS[dir]
            if (!this.at(x + d[0],y + d[1]))
            {
                o.dir = dir
                return this.move(o,x,y,x + d[0],y + d[1])
            }
        }
        return o.dir = (o.dir - hand + 4) % 4
    }

    koalminer.prototype["burn"] = function (o, x, y)
    {
        var gem

        o.age += 1
        if (o.age < 4)
        {
            return
        }
        gem = (o.gem ? this.thing('gem') : null)
        if (gem)
        {
            gem.loose = true
        }
        return this.set(x,y,gem)
    }

    koalminer.prototype["explode"] = function (x, y)
    {
        var boom, c, gem, k, r

        gem = this.kindAt(x,y) === 'bug'
        this.hear('boom',x,y)
        for (r = y - 1; r <= y + 1; r++)
        {
            for (c = x - 1; c <= x + 1; c++)
            {
                k = this.kindAt(c,r)
                if (_k_.in(k,['steel','exit']))
                {
                    continue
                }
                if (k === 'me')
                {
                    this.phase = 'dead'
                    this.wait = 16
                }
                boom = this.thing('boom')
                boom.gem = gem
                this.set(c,r,boom)
            }
        }
    }

    koalminer.prototype["wish"] = function ()
    {
        var dir, _696_20_

        dir = ((_696_20_=this.tap) != null ? _696_20_ : this.held.slice(-1)[0])
        this.tap = null
        return dir
    }

    koalminer.prototype["walk"] = function (o)
    {
        var dir, dx, dy, k, x, y

        dir = this.wish()
        if (!(dir != null))
        {
            this.pushed = 0
            return
        }
        ;[dx,dy] = koalminer.DIRS[dir]
        x = this.px + dx
        y = this.py + dy
        k = this.kindAt(x,y)
        if (k === 'rock' && dx && !this.at(x,y).falling && !this.at(x + dx,y))
        {
            this.pushed += 1
            if (this.pushed < 3)
            {
                return
            }
            this.hear('push')
            this.spin(this.at(x,y),dx)
            this.move(this.at(x,y),x,y,x + dx,y)
            k = null
        }
        this.pushed = 0
        if (k === 'exit' && this.open)
        {
            this.move(o,this.px,this.py,x,y)
            this.px = x
            this.py = y
            this.phase = 'won'
            return
        }
        if (k && !(_k_.in(k,['dirt','gem'])))
        {
            return
        }
        if (k === 'gem')
        {
            this.collect()
        }
        else
        {
            this.hear((k === 'dirt' ? 'dig' : 'step'))
        }
        if (this.grab)
        {
            return this.set(x,y,null)
        }
        this.move(o,this.px,this.py,x,y)
        this.px = x
        return this.py = y
    }

    koalminer.prototype["collect"] = function ()
    {
        this.found += 1
        this.score += (this.found > this.needed ? 15 : 10)
        this.hear((this.found === this.needed ? 'open' : (this.found > this.needed ? 'extra' : 'gem')))
        if (this.found === this.needed)
        {
            this.open = true
            return this.flash = 3
        }
    }

    koalminer.prototype["onKey"] = function (key, event)
    {
        var digit, dir, name, _773_26_

        if (this.phase === 'done')
        {
            return false
        }
        if (key === 'esc')
        {
            this.quit()
            return true
        }
        if (key.startsWith('ctrl+alt+cmd+'))
        {
            digit = '234567890'.indexOf(key.slice(-1)[0])
            if (digit >= 0 && this.phase !== 'start')
            {
                this.jump(digit + 2)
            }
            return true
        }
        if (this.phase === 'over')
        {
            if (_k_.in(key,['space','return']))
            {
                this.newGame()
            }
            return true
        }
        name = ((_773_26_=(event != null ? event.key : undefined)) != null ? _773_26_ : key)
        if (name === 'shift')
        {
            this.grab = true
            return true
        }
        dir = koalminer.KEYS[name]
        if ((dir != null) && _k_.in(key,[name,'shift+' + name]))
        {
            this.paused = false
            this.grab = key !== name
            if ((event != null ? event.type : undefined) !== 'repeat' || !this.releases)
            {
                this.tap = dir
            }
            if (this.releases && !(_k_.in(dir,this.held)))
            {
                this.held.push(dir)
            }
            return true
        }
        switch (key)
        {
            case 'p':
            case 'space':
                this.paused = !this.paused
                break
            case 'm':
                this.mute()
                break
            case 'n':
                if (this.paused)
                {
                    this.newGame()
                }
                break
            case 'tab':
                this.near = !this.near
                this.camera = null
                break
            case 'r':
                if (this.phase === 'play' && this.cover <= 0)
                {
                    this.explode(this.px,this.py)
                }
                break
        }

        return true
    }

    koalminer.prototype["onRelease"] = function (combo, event)
    {
        var dir

        this.releases = true
        if (event.key === 'shift')
        {
            this.grab = false
        }
        dir = koalminer.KEYS[event.key]
        return this.held = this.held.filter(function (d)
        {
            return d !== dir
        })
    }

    koalminer.prototype["mouseItems"] = function ()
    {
        return (this.phase === 'done' ? [] : [this])
    }

    koalminer.prototype["onMouse"] = function (event)
    {
        if (event.handled || !this.state.cells.isInsideEvent(event))
        {
            return
        }
        if (event.type === 'press')
        {
            post.emit('focus',this.state.owner())
        }
        return {redraw:true}
    }

    koalminer.prototype["onWheel"] = function (event)
    {
        if (this.state.cells.isInsideEvent(event))
        {
            return {redraw:true}
        }
    }

    koalminer.prototype["overDraw"] = function ()
    {
        if (this.phase === 'done')
        {
            return
        }
        if (!this.text)
        {
            this.capture()
        }
        if (this.state.s.lines !== this.lines)
        {
            return this.quit()
        }
        if (this.isPaused())
        {
            this.held = []
        }
        this.paint()
        return this.wake()
    }

    koalminer.prototype["capture"] = function ()
    {
        var cell, char, cols, line, rows, screen, wide, x, y

        ;({cols, rows, screen} = this.state.cells)
        this.lines = this.state.s.lines
        this.hash = 1
        this.text = []
        for (y = 0; y < rows; y++)
        {
            line = []
            for (x = 0; x < cols; x++)
            {
                cell = screen.c[this.state.cells.y + y][this.state.cells.x + x]
                wide = x + 1 < cols && this.state.cells.get_char(x + 1,y) === null
                char = ((cell.block || wide || !cell.char) ? ' ' : cell.char)
                line.push(char)
                this.hash = (this.hash * 31 + char.codePointAt(0)) % 2147483647
            }
            this.text.push(line)
        }
        this.mine = this.hash
        post.emit('focus',this.state.owner())
        if (!this.resume())
        {
            return this.newGame()
        }
    }

    koalminer.prototype["look"] = function (vw, vh)
    {
        var cx, cy, _851_16_

        this.camera = ((_851_16_=this.camera) != null ? _851_16_ : [this.px - Math.floor(vw / 2),this.py - Math.floor(vh / 2)])
        ;[cx,cy] = this.camera
        cx = _k_.min(cx,this.px - Math.floor(vw / 3))
        cx = _k_.max(cx,this.px - Math.floor(vw * 2 / 3))
        cy = _k_.min(cy,this.py - Math.floor(vh / 3))
        cy = _k_.max(cy,this.py - Math.floor(vh * 2 / 3))
        cx = _k_.clamp(0,this.w - vw,cx)
        cy = _k_.clamp(0,this.h - vh,cy)
        return this.camera = [cx,cy]
    }

    koalminer.prototype["paint"] = function ()
    {
        var above, cells, cols, cx, cy, items, large, left, near, rows, scale, top, vh, vw, width, x, y

        cells = this.state.cells
        ;({cols, rows} = cells)
        this.bg = this.editor().color.bg
        if (this.flash > 0)
        {
            this.bg = [90,90,120]
        }
        this.sprites = []
        cells.erase_scaled(0,0,cols - 1,rows - 1)
        this.editor().cursorIds = {}
        for (y = 0; y < rows; y++)
        {
            for (x = 0; x < cols; x++)
            {
                cells.set(x,y,' ',null,this.bg)
                cells.set_attr(x,y,null,null)
            }
        }
        near = this.near && this.term.textSizing && cols >= 80 && rows >= 25
        scale = (near ? 2 : 1)
        if (near && cols >= this.w * 6 && rows >= this.h * 3 + 3)
        {
            scale = 3
        }
        vw = _k_.min(this.w,Math.floor(cols / (2 * scale)))
        width = vw * 2 * scale
        large = near && rows >= this.h * scale + 3
        items = this.statusItems(width,large)
        vh = _k_.min(this.h,Math.floor((rows - items.scale) / scale))
        left = Math.floor((cols - width) / 2)
        top = Math.floor((rows - items.scale - vh * scale) / 2)
        above = top + items.scale
        ;[cx,cy] = this.look(vw,vh)
        this.light()
        for (y = 0; y < vh; y++)
        {
            for (x = 0; x < vw; x++)
            {
                this.paintTile(cells,left + x * 2 * scale,above + y * scale,cx + x,cy + y,scale)
            }
        }
        this.paintStatus(cells,left,top,width,items)
        return this.paintMessage(cells,left + (this.px - cx) * 2 * scale,above + (this.py - cy) * scale,above)
    }

    koalminer.prototype["light"] = function ()
    {
        var shown

        this.ground = [0,1,2,3,4].map((function (i)
        {
            return this.theme.ground.map(function (c)
            {
                return Math.round(c * (0.8 + i * 0.1))
            })
        }).bind(this))
        this.shines = this.cover > 0 || this.glow > 0
        shown = (koalminer.REVEAL - this.cover) / koalminer.REVEAL
        this.iris = (this.cover > 0 ? 1.5 + 46 * Math.pow(shown,1.6) : Infinity)
        this.ring = 9 * (1 - (this.pulse % 22) / 22)
        return this.bright = _k_.min(1,this.glow / 12)
    }

    koalminer.prototype["distance"] = function (ex, ey)
    {
        return Math.sqrt((ex - this.px - 0.5) ** 2 + (ey - this.py - 0.5) ** 2)
    }

    koalminer.prototype["shine"] = function (ex, ey, bg)
    {
        var d, glow, halo, ring

        d = this.distance(ex,ey)
        if (d > this.iris)
        {
            return [8,8,10]
        }
        if (d > 10)
        {
            return bg
        }
        ring = 0.55 * _k_.max(0,1 - Math.abs(d - this.ring) / 0.9)
        halo = 0.5 * _k_.max(0,1 - d / 2.4)
        glow = Math.round(_k_.max(ring,halo) * this.bright * 10) / 10
        if (glow <= 0)
        {
            return bg
        }
        return bg.map(function (c, i)
        {
            return Math.round(c + (koalminer.GOLD[i] - c) * glow)
        })
    }

    koalminer.prototype["isBuried"] = function (o, x, y)
    {
        var _933_16_

        o.loose = ((_933_16_=o.loose) != null ? _933_16_ : koalminer.DIRS.some((function (d)
        {
            var _933_70_

            return _k_.in((((_933_70_=this.kindAt(x + d[0],y + d[1])) != null ? _933_70_ : 'me')),['me','bug','bee','boom'])
        }).bind(this)) || null)
        return !o.loose
    }

    koalminer.prototype["paintTile"] = function (cells, x, y, gx, gy, scale)
    {
        var bg, buried, k, o, place

        o = this.at(gx,gy)
        k = (o != null ? o.k : undefined)
        if (this.shines && this.distance(gx + 0.5,gy + 0.5) > this.iris)
        {
            return this.paintGround(cells,x,y,gx,gy,scale,false)
        }
        if (!k || k === 'dirt')
        {
            return this.paintGround(cells,x,y,gx,gy,scale,k)
        }
        place = (gx * 7 + gy * 13) % 4
        buried = _k_.in(k,['rock','gem']) && this.isBuried(o,gx,gy)
        if (buried && k === 'rock')
        {
            this.paintGround(cells,x,y,gx,gy,scale,'soil')
        }
        switch (k)
        {
            case 'steel':
                return this.paintSprite(cells,x,y,scale,'steel',place,this.theme.steel)

            case 'brick':
                return this.paintSprite(cells,x,y,scale,'brick',place,this.theme.brick)

            case 'magic':
                return this.paintSprite(cells,x,y,scale,'brick',place,((this.magic > 0 ? koalminer.GLIMMER[(gx + this.steps) % 4] : this.theme.brick)))

            case 'slime':
                return this.paintSlime(cells,x,y,gx,gy,scale)

            case 'rock':
                return this.paintSprite(cells,x,y,scale,'rock',o.look,koaltiles.STONES[Math.floor(o.look / koaltiles.SPINS)])

            case 'exit':
                bg = ((this.open && this.steps % 4 < 2) ? koalminer.GOLD : this.theme.steel)
                if (!this.open)
                {
                    this.paintSprite(cells,x,y,scale,'steel',place,this.theme.steel)
                }
                return cells.add_scaled(x,y,((this.open ? '🚪' : '🔒')),null,bg,scale)

            default:
                bg = (buried ? this.ground[this.soilAt(gx + 0.5,gy + 0.5)] : this.bg)
                if (this.shines)
            {
                bg = this.shine(gx + 0.5,gy + 0.5,bg)
            }
                return cells.add_scaled(x,y,koalminer.ICONS[k],null,bg,scale)
        }

    }

    koalminer.prototype["paintSlime"] = function (cells, x, y, gx, gy, scale)
    {
        var d, frame, i, layout, mask

        mask = 0
        var list = _k_.list(koalminer.DIRS)
        for (i = 0; i < list.length; i++)
        {
            d = list[i]
            if (this.kindAt(gx + d[0],gy + d[1]) === 'slime')
            {
                mask += 1 << i
            }
        }
        frame = (Math.floor(this.steps / 2) + gx * 3 + gy * 5) % 4
        layout = (gx + gy * 3) % 2
        this.paintGround(cells,x,y,gx,gy,scale,'soil')
        return this.paintSprite(cells,x,y,scale,'slime',mask * 8 + layout * 4 + frame,koalminer.SLIME)
    }

    koalminer.prototype["paintSprite"] = function (cells, x, y, scale, kind, variant, fg)
    {
        var c, id, img, pid, r, sx, sy

        if (this.term.textSizing && !_k_.empty(this.term.cellsz))
        {
            img = koaltiles.get(this.term,kind,variant,fg,2 * scale,scale)
            sx = cells.x + x
            sy = cells.y + y
            ;[id,pid] = this.term.placeImg(img,sx,sy,0,0,img.w,img.h,-1)
            this.term.showImg(id,pid)
            this.sprites.push([id,pid,sx,sy,sx + 2 * scale - 1,sy + scale - 1])
            return
        }
        if (kind === 'rock')
        {
            cells.add_scaled(x,y,'\ue0b6',fg,this.bg,scale)
            cells.add_scaled(x + scale,y,'\ue0b4',fg,this.bg,scale)
            return
        }
        for (r = 0; r < scale; r++)
        {
            for (c = 0; c < 2 * scale; c++)
            {
                cells.set(x + c,y + r,((kind === 'brick' ? '▁' : '░')),fg.map(function (v)
                {
                    return Math.round(v / 2)
                }),fg)
            }
        }
    }

    koalminer.prototype["onErased"] = function (rect)
    {
        var b, id, l, pid, r, t, x1, x2, y1, y2

        ;[x1,y1,x2,y2] = rect
        var list = _k_.list(this.sprites)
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

    koalminer.prototype["paintGround"] = function (cells, x, y, gx, gy, scale, kind)
    {
        var bg, c, char, ex, ey, line, r

        if (!kind && !this.shines)
        {
            return
        }
        for (r = 0; r < scale; r++)
        {
            for (c = 0; c < 2 * scale; c++)
            {
                ex = gx + (c + 0.5) / (2 * scale)
                ey = gy + (r + 0.5) / scale
                char = ' '
                bg = this.bg
                if (kind)
                {
                    bg = this.ground[this.soilAt(ex,ey)]
                }
                if (kind === 'dirt' && !(this.shines && this.distance(ex,ey) > this.iris))
                {
                    line = this.text[(gy * scale + r) % this.text.length]
                    char = line[(gx * 2 * scale + c) % line.length]
                    if (char === ' ')
                    {
                        char = koalminer.SPECKS[Math.floor(koaltiles.hash(gx * 4 + c,gy * 2 + r,7) * koalminer.SPECKS.length)]
                    }
                }
                if (this.shines)
                {
                    bg = this.shine(ex,ey,bg)
                }
                cells.set(x + c,y + r,char,this.theme.speck,bg)
            }
        }
    }

    koalminer.prototype["soilAt"] = function (ex, ey)
    {
        var i, _1023_17_

        i = Math.floor(ey * 2) * this.w * 4 + Math.floor(ex * 4)
        return this.soil[i] = ((_1023_17_=this.soil[i]) != null ? _1023_17_ : _k_.clamp(0,4,Math.floor(koaltiles.noise(ex * 0.55,ey * 0.55,this.seed0) * 5)))
    }

    koalminer.prototype["textWidth"] = function (text)
    {
        return Array.from(text).reduce((function (sum, char)
        {
            return sum + _k_.max(1,kseg.segWidth(char))
        }),0)
    }

    koalminer.prototype["paintText"] = function (cells, x, y, text, fg, bg, scale)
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

    koalminer.prototype["statusItems"] = function (width, large)
    {
        var blink, items, scale, space, time

        time = Math.ceil(_k_.max(0,this.time))
        blink = this.steps % 4 < 2
        items = [{width:6,text:((this.lives > 3 ? `🐨×${this.lives}` : '🐨'.repeat(this.lives)))},{width:7,text:`💎${this.found}/${this.needed}`,fg:((this.open ? [120,255,120] : [150,220,255]))},{width:5,text:`⏳${time}`,fg:(((time <= 20 && blink) ? [255,90,90] : [230,230,230]))},{width:7,text:((this.bonus ? 'bonus' : `cave ${this.cave}`)),fg:koalminer.GOLD},{width:7,text:`⭐${this.score}`,fg:[230,230,230]},{width:9,text:`best ${this.best}`,fg:[150,150,165]}]
        space = function (scale)
        {
            return Math.floor(width / scale) - items.reduce((function (sum, item)
            {
                return sum + item.width
            }),0)
        }
        scale = (this.term.textSizing ? ((large ? 3 : 2)) : 1)
        if (space(scale) < items.length - 1)
        {
            items.pop()
        }
        while (scale > 1 && space(scale) < items.length - 1)
        {
            scale -= 1
        }
        return {items:items,scale:scale,gap:_k_.max(1,Math.floor(space(scale) / (items.length - 1)))}
    }

    koalminer.prototype["paintStatus"] = function (cells, left, top, width, status)
    {
        var gap, item, items, scale

        ;({items, scale, gap} = status)
        var list = _k_.list(items)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            this.paintText(cells,left,top,item.text,item.fg,this.bg,scale)
            left += (item.width + gap) * scale
        }
    }

    koalminer.prototype["message"] = function ()
    {
        if (this.phase === 'over')
        {
            return ['game over',`${this.score} points · space digs again`]
        }
        if (this.resumed && this.paused)
        {
            return ['welcome back',`${(this.bonus ? 'bonus cave' : 'cave ' + this.cave)} · space goes on · n starts over`]
        }
        if (this.paused)
        {
            return ['pause','space goes on · n starts over · m mutes']
        }
        if (this.isPaused())
        {
            return ['pause']
        }
        if (this.phase === 'play' && (this.cover > 0 || this.badge > 0))
        {
            return this.intro()
        }
        return []
    }

    koalminer.prototype["intro"] = function ()
    {
        switch (this.kind)
        {
            case 'bonus':
                return ['bonus cave · +1 🐨',`${this.needed} diamonds · dying is free`]

            case 'amoeba':
                return [`cave ${this.cave} · the amoeba`,`find ${this.needed} diamonds · or lock it in`]

            case 'magic':
                return [`cave ${this.cave} · the magic wall`,`find ${this.needed} diamonds · or make some`]

            default:
                return [`cave ${this.cave}`,`find ${this.needed} diamonds`]
        }

    }

    koalminer.prototype["paintMessage"] = function (cells, kx, ky, above)
    {
        var bg, c, cols, h, line, lines, r, rows, texts, w, x, y

        texts = this.message()
        if (_k_.empty(texts))
        {
            return
        }
        ;({cols, rows} = cells)
        bg = [26,24,32]
        lines = texts.map((function (text, i)
        {
            var scale, size

            size = this.textWidth(text)
            scale = (this.term.textSizing ? 3 - i : 1)
            while (scale > 1 && size * scale + 8 > cols)
            {
                scale -= 1
            }
            return {text:text,scale:scale,width:size * scale,fg:((i ? [220,220,230] : koalminer.GOLD))}
        }).bind(this))
        w = _k_.min(cols,8 + lines.reduce((function (most, line)
        {
            return _k_.max(most,line.width)
        }),0))
        h = lines.reduce((function (sum, line)
        {
            return sum + line.scale + 1
        }),3)
        x = Math.floor((cols - w) / 2)
        y = _k_.max(0,Math.floor((rows - h) / 2))
        if ((x - 6 <= kx && kx <= x + w + 2) && (y - 3 <= ky && ky <= y + h))
        {
            y = (ky < rows / 2 ? _k_.max(0,rows - h - 2) : above + 1)
        }
        cells.erase_blocks(x,y,x + w - 1,y + h - 1)
        post.emit('screen.erased',[cells.x + x,cells.y + y,cells.x + x + w - 1,cells.y + y + h - 1])
        for (r = y; r < y + h; r++)
        {
            for (c = x; c < x + w; c++)
            {
                cells.set(c,r,' ',null,bg)
            }
        }
        cells.draw_frame(x,y,x + w - 1,y + h - 1,{fg:koalminer.GOLD,bg:bg})
        y += 2
        var list = _k_.list(lines)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            line = list[_a_]
            this.paintText(cells,x + Math.floor((w - line.width) / 2),y,line.text,line.fg,bg,line.scale)
            y += line.scale + 1
        }
    }

    return koalminer
})()

export default koalminer;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29hbG1pbmVyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L21vZGUva29hbG1pbmVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQVE7SUFBSzs7T0FDTCxhQUFWO09BQWlCLFlBQWpCO09BQXVCLFlBQXZCO09BQTZCLGlCQUE3Qjs7T0FDVSxnQkFBQTs7T0FDQSxhQUFBO09BQU8sV0FBQTs7O0FBRTNCLGFBQUQ7O0lBRUksV0FBQyxTQUFRO0lBQ1QsV0FBQyxVQUFRO0lBQ1QsV0FBQyxXQUFRO0lBQ1QsV0FBQyxTQUFRO0lBQ1QsV0FBQyxVQUFRO0lBQ1QsV0FBQyxXQUFRO0lBQ1QsV0FBQyxXQUFTLEdBQUc7SUFDYixXQUFDLFVBQVE7SUFDVCxXQUFDLFNBQVE7SUFDVCxXQUFDLFdBQVE7SUFDVCxXQUFDLFVBQVE7SUFDVCxXQUFDLFVBQVE7SUFDVCxXQUFDLFdBQVUsRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLElBQUksR0FBRztJQUNqQyxXQUFDLFVBQVMsR0FBRyxFQUFFLE1BQU0sRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUU7SUFDbkQsV0FBQyxXQUFTLEdBQUcsS0FBSyxJQUFJLEtBQUssSUFBSSxLQUFLLElBQUksS0FBSyxLQUFLO0lBQ2xELFdBQUMsV0FBUTtJQUNULFdBQUMsVUFBUyxJQUFJLElBQUk7SUFDbEIsV0FBQyxTQUFRO0lBQ1QsV0FBQyxXQUFTLE1BQU0sSUFBSSxNQUFNLElBQUksS0FBSyxJQUFJLEdBQUcsSUFBSSxLQUFLLElBQUksTUFBTSxJQUFJLE1BQU07SUFDdkUsV0FBQyxXQUFTLEdBQUcsSUFBSTtJQUNqQixXQUFDLGNBQVcsSUFBSSxJQUFJLEtBQUssSUFBSSxJQUFJLE1BQU0sSUFBSSxJQUFJLE1BQU0sSUFBSSxJQUFJO0lBQzdELFdBQUMsYUFDSSxRQUFRLEdBQUcsR0FBRyxJQUFJLE9BQU8sR0FBRyxHQUFHLElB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
