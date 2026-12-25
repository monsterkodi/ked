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
    koalminer["WALK"] = {loud:0.1,dark:200,bright:600,fade:0.5}
    koalminer["DIG"] = {loud:0.26,dark:300,bright:1000,fade:0}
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
        this.digging = {name:'dig0',tone:koalminer.DIG,push:0,level:0}
        this.walking = {name:'step0',tone:koalminer.WALK,push:0,level:0}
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
        var game, i, o, x, y, _159_32_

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
            this.magic = ((_159_32_=game.magic) != null ? _159_32_ : 0)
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

    koalminer.prototype["stir"] = function (air)
    {
        return air.push = 0.65 + 0.35 * Math.random()
    }

    koalminer.prototype["playAir"] = function (air, quiet)
    {
        var bright, dark, loud

        if (quiet)
        {
            air.push = 0
            air.level = 0
        }
        else if (air.steps !== this.steps)
        {
            air.level = _k_.max(air.push,air.level * air.tone.fade)
            if (air.level < 0.01)
            {
                air.level = 0
            }
            air.push = 0
            air.steps = this.steps
        }
        if (air.level === 0 && !air.on)
        {
            return
        }
        air.on = air.level > 0
        ;({loud, dark, bright} = air.tone)
        return sound.loop(air.name,loud * air.level * this.volume(),this.pan(this.px),dark + (bright - dark) * air.level)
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
        var _332_27_

        return ((_332_27_=this.at(x,y)) != null ? _332_27_.k : undefined)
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
        var _497_15_

        if (this.phase === 'done')
        {
            return
        }
        return this.timer = ((_497_15_=this.timer) != null ? _497_15_ : setTimeout(this.tick,this.delay()))
    }

    koalminer.prototype["delay"] = function ()
    {
        return ((this.cover > 0 || this.glow > 0 && !this.isPaused()) ? koalminer.FRAME : koalminer.STEP)
    }

    koalminer.prototype["tick"] = function ()
    {
        var delay, paused, quiet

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
        quiet = paused || this.cover > 0
        this.playSlime(quiet)
        this.playWall(quiet)
        this.playAir(this.digging,quiet)
        this.playAir(this.walking,quiet)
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
            var _616_68_

            return _k_.in((((_616_68_=this.kindAt(x + d[0],y + d[1])) != null ? _616_68_ : 'dirt')),['dirt','boom'])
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
        var dir, _721_20_

        dir = ((_721_20_=this.tap) != null ? _721_20_ : this.held.slice(-1)[0])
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
            this.hear('push',x,y)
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
        else if (k === 'dirt')
        {
            this.stir(this.digging)
        }
        else if (!this.grab)
        {
            this.stir(this.walking)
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
        var digit, dir, name, _800_26_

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
        name = ((_800_26_=(event != null ? event.key : undefined)) != null ? _800_26_ : key)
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
        var cx, cy, _878_16_

        this.camera = ((_878_16_=this.camera) != null ? _878_16_ : [this.px - Math.floor(vw / 2),this.py - Math.floor(vh / 2)])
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
        var _960_16_

        o.loose = ((_960_16_=o.loose) != null ? _960_16_ : koalminer.DIRS.some((function (d)
        {
            var _960_70_

            return _k_.in((((_960_70_=this.kindAt(x + d[0],y + d[1])) != null ? _960_70_ : 'me')),['me','bug','bee','boom'])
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
        var i, _1050_17_

        i = Math.floor(ey * 2) * this.w * 4 + Math.floor(ex * 4)
        return this.soil[i] = ((_1050_17_=this.soil[i]) != null ? _1050_17_ : _k_.clamp(0,4,Math.floor(koaltiles.noise(ex * 0.55,ey * 0.55,this.seed0) * 5)))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29hbG1pbmVyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L21vZGUva29hbG1pbmVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQVE7SUFBSzs7T0FDTCxhQUFWO09BQWlCLFlBQWpCO09BQXVCLFlBQXZCO09BQTZCLGlCQUE3Qjs7T0FDVSxnQkFBQTs7T0FDQSxhQUFBO09BQU8sV0FBQTs7O0FBRTNCLGFBQUQ7O0lBRUksV0FBQyxTQUFRO0lBQ1QsV0FBQyxVQUFRO0lBQ1QsV0FBQyxXQUFRO0lBQ1QsV0FBQyxTQUFRO0lBQ1QsV0FBQyxVQUFRO0lBQ1QsV0FBQyxXQUFRO0lBQ1QsV0FBQyxXQUFTLEdBQUc7SUFDYixXQUFDLFVBQVE7SUFDVCxXQUFDLFNBQVE7SUFDVCxXQUFDLFdBQVE7SUFDVCxXQUFDLFVBQVE7SUFDVCxXQUFDLFVBQVE7SUFDVCxXQUFDLFVBQVMsS0FBSyxJQUFLLEtBQUssSUFBSSxPQUFPLElBQUssS0FBSztJQUM5QyxXQUFDLFNBQVMsS0FBSyxLQUFLLEtBQUssSUFBSSxPQUFPLEtBQUssS0FBSztJQUM5QyxXQUFDLFdBQVUsRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLElBQUksR0FBRztJQUNqQyxXQUFDLFVBQVMsR0FBRyxFQUFFLE1BQU0sRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUU7SUFDbkQsV0FBQyxXQUFTLEdBQUcsS0FBSyxJQUFJLEtBQUssSUFBSSxLQUFLLElBQUksS0FBSyxLQUFLO0lBQ2xELFdBQUMsV0FBUTtJQUNULFdBQUMsVUFBUyxJQUFJLElBQUk7SUFDbEIsV0FBQyxTQUFRO0lBQ1QsV0FBQyxXQUFTLE1BQU0sSUFBSSxNQUFNLElBQUksS0FBSyxJQUFJLEdBQUcsSUFBSSxLQUFLLElBQUksTUFBTSxJQUFJLE1BQU07SUFDdkUsV0FBQyxXQUFTLEdBQUcsSUFBSTtJQUNqQixXQUFDLGNBQVcsSUFBSSxJQUFJLEtBQUssSUFBSSxJQUFJLE1BQU0sSUFBSSxJQUFJLE1BQU0sSUFBSSxJQUFJO0lBQzdELFdBQUMsYUFDSSxRQUFRLEdBQUcsR0FBRyxJQUFJLE9BQU8sR0FBRyxHQUFHLElBQUssT0FBTyxJQUFJLEdBQUcsSUFBSyxPQUFPLEdBQUcsSUFBSSxPQUNyRSxRQUFRLEdBQUcsR0FBRyxJQUFJLE9BQU8sR0FBRyxHQUFHLElBQUssT0FBTyxJQUFJLEdBQUcsSUFBSyxPQUFPLElBQUksSUFBSSxNQUN0RSxRQUFRLEdBQUcsR0FBRyxJQUFJLE9BQU8sR0FBRyxHQUFHLEtBQUssT0FBTyxJQUFJLEdBQUcsS0FBSyxPQUFPLEdBQUcsSUFBSSxPQUNyRSxRQUFRLEdBQUcsR0FBRyxJQUFJLE9BQU8sR0FBRyxHQUFHLElBQUssT0FBTyxHQUFHLElBQUksS0FBSyxPQUFPLElBQUksSUFBSSxPQUN0RSxRQUFRLEdBQUcsR0FBRyxJQUFJLE9BQU8sSUFBSSxHQUFHLElBQUksT0FBTyxJQUFJLElBQUksSUFBSSxPQUFPLElBQUksSUFBSSxNQUN0RSxRQUFRLEdBQUcsR0FBRyxJQUFJLE9BQU8sR0FBRyxHQUFHLElBQUssT0FBTyxHQUFHLEdBQUcsS0FBTSxPQUFPLElBQUksSUFBSTthQUczRSxXQUFJOztRQUFEOzs7Ozs7OztRQUVDLEtBQUMsT0FBUTtRQUNULEtBQUMsUUFBUTs7O3lCQUViOztRQUVJLEtBQUMsT0FBVTtRQUNYLEtBQUM7UUFDRCxLQUFDLE1BQVU7UUFDWCxLQUFDLE9BQVU7UUFDWCxLQUFDLE9BQVU7UUFDWCxLQUFDLFNBQVU7UUFDWCxLQUFDLFVBQVU7UUFDWCxLQUFDLFFBQVU7UUFDWCxLQUFDLFFBQVU7UUFDWCxLQUFDLFVBQVU7UUFDWCxLQUFDLFFBQVU7UUFDWCxLQUFDLE9BQVU7UUFDWCxLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUMsV0FBVyxLQUFLLE9BQVEsS0FBSyxVQUFVLElBQUssS0FBSyxFQUFFLE1BQU07UUFDMUQsS0FBQyxXQUFXLEtBQUssUUFBUSxLQUFLLFVBQVUsS0FBSyxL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
