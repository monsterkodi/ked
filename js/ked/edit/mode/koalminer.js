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
    koalminer["MAGIC"] = 170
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
        var game, i, o, x, y, _147_32_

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
            this.magic = ((_147_32_=game.magic) != null ? _147_32_ : 0)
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
        var far, pan

        far = ((x - this.px) ** 2 + (y - this.py) ** 2) / 150
        loud = loud / (1 + far)
        if ((this.heard[name] != null ? this.heard[name].loud : undefined) >= loud)
        {
            return
        }
        pan = 0.5 * (2 * x / (this.w - 1) - 1)
        return this.heard[name] = {loud:loud,pan:pan}
    }

    koalminer.prototype["playHeard"] = function ()
    {
        var count, heard, name, variant, volume

        volume = config.get('koalminer.volume',0.6)
        if (!config.get('koalminer.sound',true))
        {
            volume = 0
        }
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
        var x, y, _218_24_

        ;[x,y] = ((_218_24_=this.bubble) != null ? _218_24_ : [this.px,this.py])
        if (this.slimes && Math.random() < _k_.min(0.65,0.15 + this.slimes / 220))
        {
            this.hear('bubble',x,y,0.8)
        }
        if (this.magic > 0 && this.steps % 2 === 0)
        {
            this.hear('glitter',this.px,this.py,0.7)
        }
        if (this.phase === 'play' && this.time <= 10 && Math.ceil(this.time) !== Math.ceil(this.time + koalminer.STEP / 1000))
        {
            return this.hear('tick')
        }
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
        var _267_27_

        return ((_267_27_=this.at(x,y)) != null ? _267_27_.k : undefined)
    }

    koalminer.prototype["dig"] = function ()
    {
        var i

        this.kind = this.special()
        this.w = (this.bonus ? koalminer.SMALL[0] : koalminer.WIDTH)
        this.h = (this.bonus ? koalminer.SMALL[1] : koalminer.HEIGHT)
        this.magic = 0
        this.turn = 0
        this.cover = koalminer.REVEAL
        this.glow = koalminer.GLOW
        this.badge = koalminer.GLOW
        this.ready = true
        this.theme = koalminer.THEMES[(this.cave - 1 + ((this.bonus ? 3 : 0))) % koalminer.THEMES.length]
        this.time = _k_.max(((this.kind ? 120 : 80)),160 - this.cave * 10)
        this.needed = _k_.min(24,10 + this.cave * 2)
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
        var _429_15_

        if (this.phase === 'done')
        {
            return
        }
        return this.timer = ((_429_15_=this.timer) != null ? _429_15_ : setTimeout(this.tick,this.delay()))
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
        if (Math.random() * this.slimes < 1)
        {
            this.bubble = [x,y]
        }
        free = koalminer.DIRS.filter((function (d)
        {
            var _539_68_

            return _k_.in((((_539_68_=this.kindAt(x + d[0],y + d[1])) != null ? _539_68_ : 'dirt')),['dirt','boom'])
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
        return this.flash = 3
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
        var dir, _643_20_

        dir = ((_643_20_=this.tap) != null ? _643_20_ : this.held.slice(-1)[0])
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
        var dir, name, _715_26_

        if (this.phase === 'done')
        {
            return false
        }
        if (key === 'esc')
        {
            this.quit()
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
        name = ((_715_26_=(event != null ? event.key : undefined)) != null ? _715_26_ : key)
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
        var cx, cy, _793_16_

        this.camera = ((_793_16_=this.camera) != null ? _793_16_ : [this.px - Math.floor(vw / 2),this.py - Math.floor(vh / 2)])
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
        var _875_16_

        o.loose = ((_875_16_=o.loose) != null ? _875_16_ : koalminer.DIRS.some((function (d)
        {
            var _875_70_

            return _k_.in((((_875_70_=this.kindAt(x + d[0],y + d[1])) != null ? _875_70_ : 'me')),['me','bug','bee','boom'])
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
        var i, _965_17_

        i = Math.floor(ey * 2) * this.w * 4 + Math.floor(ex * 4)
        return this.soil[i] = ((_965_17_=this.soil[i]) != null ? _965_17_ : _k_.clamp(0,4,Math.floor(koaltiles.noise(ex * 0.55,ey * 0.55,this.seed0) * 5)))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29hbG1pbmVyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L21vZGUva29hbG1pbmVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQVE7SUFBSzs7T0FDTCxhQUFWO09BQWlCLFlBQWpCO09BQXVCLFlBQXZCO09BQTZCLGlCQUE3Qjs7T0FDVSxnQkFBQTs7T0FDQSxhQUFBO09BQU8sV0FBQTs7O0FBRTNCLGFBQUQ7O0lBRUksV0FBQyxTQUFRO0lBQ1QsV0FBQyxVQUFRO0lBQ1QsV0FBQyxXQUFRO0lBQ1QsV0FBQyxTQUFRO0lBQ1QsV0FBQyxVQUFRO0lBQ1QsV0FBQyxXQUFRO0lBQ1QsV0FBQyxXQUFTLEdBQUc7SUFDYixXQUFDLFVBQVE7SUFDVCxXQUFDLFNBQVE7SUFDVCxXQUFDLFdBQVE7SUFDVCxXQUFDLFVBQVE7SUFDVCxXQUFDLFVBQVE7SUFDVCxXQUFDLFdBQVUsRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLElBQUksR0FBRztJQUNqQyxXQUFDLFVBQVMsR0FBRyxFQUFFLE1BQU0sRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUU7SUFDbkQsV0FBQyxXQUFTLEdBQUcsS0FBSyxJQUFJLEtBQUssSUFBSSxLQUFLLElBQUksS0FBSyxLQUFLO0lBQ2xELFdBQUMsV0FBUTtJQUNULFdBQUMsVUFBUyxJQUFJLElBQUk7SUFDbEIsV0FBQyxTQUFRO0lBQ1QsV0FBQyxXQUFTLE1BQU0sSUFBSSxNQUFNLElBQUksS0FBSyxJQUFJLEdBQUcsSUFBSSxLQUFLLElBQUksTUFBTSxJQUFJLE1BQU07SUFDdkUsV0FBQyxXQUFTLEdBQUcsSUFBSTtJQUNqQixXQUFDLGNBQVcsSUFBSSxJQUFJLEtBQUssSUFBSSxJQUFJLE1BQU0sSUFBSSxJQUFJLE1BQU0sSUFBSSxJQUFJO0lBQzdELFdBQUMsYUFDSSxRQUFRLEdBQUcsR0FBRyxJQUFJLE9BQU8sR0FBRyxHQUFHLElBQUssT0FBTyxJQUFJLEdBQUcsSUFBSyxPQUFPLEdBQUcsSUFBSSxPQUNyRSxRQUFRLEdBQUcsR0FBRyxJQUFJLE9BQU8sR0FBRyxHQUFHLElBQUssT0FBTyxJQUFJLEdBQUcsSUFBSyxPQUFPLElBQUksSUFBSSxNQUN0RSxRQUFRLEdBQUcsR0FBRyxJQUFJLE9BQU8sR0FBRyxHQUFHLEtBQUssT0FBTyxJQUFJLEdBQUcsS0FBSyxPQUFPLEdBQUcsSUFBSSxPQUNyRSxRQUFRLEdBQUcsR0FBRyxJQUFJLE9BQU8sR0FBRyxHQUFHLElBQUssT0FBTyxHQUFHLElBQUksS0FBSyxPQUFPLElBQUksSUFBSSxPQUN0RSxRQUFRLEdBQUcsR0FBRyxJQUFJLE9BQU8sSUFBSSxHQUFHLElBQUksT0FBTyxJQUFJLElBQUksSUFBSSxPQUFPLElBQUksSUFBSSxNQUN0RSxRQUFRLEdBQUcsR0FBRyxJQUFJLE9BQU8sR0FBRyxHQUFHLElBQUssT0FBTyxHQUFHLEdBQUcsS0FBTSxPQUFPLElBQUksSUFBSTthQUczRSxXQUFJOztRQUFEOzs7Ozs7OztRQUVDLEtBQUMsT0FBUTtRQUNULEtBQUMsUUFBUTs7O3lCQUViOztRQUVJLEtBQUMsT0FBVTtRQUNYLEtBQUM7UUFDRCxLQUFDLE1BQVU7UUFDWCxLQUFDLE9BQVU7UUFDWCxLQUFDLE9BQVU7UUFDWCxLQUFDLFNBQVU7UUFDWCxLQUFDLFVBQVU7UUFDWCxLQUFDLFFBQVU7UUFDWCxLQUFDLFFBQVU7UUFDWCxLQUFDLFVBQVU7UUFDWCxLQUFDLFFBQVU7UUFDWCxLQUFDLE9BQVU7UUFDWCxLQUFDO1FBQ0QsS0FBQztRQUNELE1BQU0sTUFBTSxLQUFDLEtBQUssTUFBTSxRQUFRO1FBQ2hDLEtBQUMsT0FBVSxJQUFJLFFBQVEsT0FBTyxVQUFVLFlBQVk7UUFDcEQsS0FBQyxRQUFVO1FBQ1gsS0FBQyxPQUFVLEtBQUMsTUFBTSxNQUFNLE9BQU87UUFDL0IsS0FBQyxLQUFLLEdBQUcsVUFBZ0IsS0FBQztRQUMxQixLQUFLLEdBQUksZ0JBQWdCLEtBQUM7ZUFDMUIsS0FBSyxLQUFLOzs7eUJBRWQ7O1FBRUksS0FBQztRQUNELE1BQU0sS0FBSyxLQUFDO1FBQ1osYUFBYSxLQUFDO1FBQ2QsS0FBQyxRQUFRO1FBQ1QsS0FBQyxRQUFRO1VBQ1QsS0FBQyxlQUFELEtBQUMsS0FBTSxlQUFlLFVBQWdCLEtBQUM7UUFDdkMsS0FBSyxlQUFpQixnQkFBZ0IsS0FBQztlQUN2QyxLQUFLLEtBQUs7Ozt5QkFFZDs7WUFFVSxLQUFDLFVBQVM7Ozs7UUFDaEIsS0FBQztRQUNELGFBQWEsS0FBQztRQUNkLEtBQUMsUUFBUTtlQUNULEtBQUMsUUFBUTs7bUJBQWUsS0FBSyxLQUFLLEtBQUMsTUFBTSxLQUFDO3VCQUFNOzs7eUJBRXBEOztlQUFXLE9BQU8sVUFBVSxLQUFDLE1BQU07Ozt5QkFFbkM7O2VBQWdCLEtBQUM7Ozt5QkFDakI7O1lBQTJCLEtBQUM7O21CQUFaLEtBQUM7Ozs7eUJBSWpCOztRQUVJLEtBQUMsUUFBVSxVQUFVO1FBQ3JCLEtBQUMsUUFBVTtRQUNYLEtBQUMsT0FBVTtRQUNYLEtBQUMsUUFBVTtRQUNYLEtBQUMsU0FBVTtRQUNYLEtBQUMsVUFBVTtRQUNYLEtBQUMsT0FBVSxLQUFDO2VBQ1osS0FBQzs7O3lCQUVMOzs7O21CQUVVLEtBQUMsT0FBVSxPQUFPOzs7O1FBRXhCLElBQUksUUFBUSxPQUFPLFVBQVUsWUFBWSxLQUFDO1FBRTFDLFFBQU8sS0FBSyxLQUFDLEtBQUssTUFBTSxLQUFDLE1BQU0sTUFBTSxLQUFDLE1BQU0sS0FBSyxLQUFDLEtBQUssTUFBTSxLQUFDO2dCQUV2RCxLQUFDOztpQkFDSjtnQkFDSSxLQUFLLE9BQVEsS0FBSyxLQUFLLEtBQUM7Z0JBQ3hCLEtBQUssUUFBUSxLQUFDO2dCQUNkLEtBQUssUUFBUSxLQUFDO2dCQUNkLEtBQUssT0FBUSxLQUFDLEtBQUssSUFBSSxLQUFDLFFBQVEsS0FBSzs7aUJBQ3pDO2dCQUNJLEtBQUssU0FBUyxLQUFLLGFBQVMsRUFBRSxLQUFDO2dCQUMvQixLQUFDLFFBQVE7O2lCQUNiO2dCQUNJLEtBQUMsS0FBSzs7OztZQUVYLEtBQUMsVUFBUyxVQUFVLEtBQUssU0FBUzs7bUJBQ2pDLElBQUksUUFBUSxPQUFPLFVBQVU7Ozs7bUJBRTdCLElBQUksUUFBUSxPQUFPLFVBQVUsWUFBWTs7Ozt5QkFFakQ7Ozs7UUFFSSxPQUFPLElBQUksUUFBUSxPQUFPLFVBQVU7Y0FFckIsZUFBQSxLQUFNLHNCQUFZLEtBQUs7O21CQUFwQzs7UUFFRixLQUFDLE9BQVEsS0FBSztRQUNkLEtBQUMsUUFBUSxLQUFLO1FBQ2QsS0FBQyxRQUFRLEtBQUs7UUFDZCxLQUFDLE9BQVEsS0FBSztRQUNkLEtBQUMsUUFBUSxLQUFLLFVBQVM7UUFFdkIsS0FBQzthQUVFLEtBQUssZUFBTCxLQUFLLEtBQU0sd0JBQVUsS0FBQyxLQUFLOztZQUMxQixLQUFDLE9BQVEsTUFBTSxLQUFLLEtBQUssTUFBTSxJQUFJLEtBQUM7WUFDcEMsS0FBQyxPQUFRLEtBQUs7WUFDZCxLQUFDLFFBQVEsS0FBSztZQUNkLEtBQUMsbUJBQVEsS0FBSyw0QkFBUTtZQUN0QixLQUFDLE9BQVEsS0FBQyxTQUFTLEtBQUM7Z0NBQ1QsS0FBQztpQkFBTjs7Z0JBQUY7Z0JBQ0EsSUFBSSxJQUFJLEtBQUM7Z0JBQ1QsSUFBSSxLQUFLLE1BQU0sSUFBRSxLQUFDO3FCQUNHLFlBQUEsRUFBRyxtQkFBSzs7c0JBQTVCLEtBQUMsR0FBRyxLQUFDLE9BQU8sRUFBRTs7cUJBQ00sWUFBQSxFQUFHLG1CQUFLOztzQkFBNUIsS0FBQyxHQUFHLEtBQUMsT0FBTyxFQUFFOzs7O1FBRXZCLEtBQUMsU0FBVTtRQUNYLEtBQUMsVUFBVTtlQUNYOzs7eUJBRUoscUJBQVE7O2FBRVM7O21CQUFYOztnQkFFSyxFQUFFOztpQkFDTDt3QkFBUyxFQUFFLFVBQVUsTUFBTTs7aUJBQzNCO3dCQUFTLEVBQUUsVUFBVSxNQUFNOztpQkFDM0I7MEJBQVksRUFBRTs7aUJBQ2Q7MEJBQVksRUFBRSxNQUFJOztpQkFDbEI7d0JBQVMsRUFBRSxNQUFNLE1BQU07Ozt1QkFDZCxVQUFVLE1BQU0sRUFBRTs7Ozs7eUJBRW5DLHFCQUFROzs7O1lBRU0sTUFBSzs7bUJBQWI7O2FBRUUsS0FBVSxVQUFVOztZQUFsQixPQUFRLFVBQVU7Z0JBQ04sU0FBUTs7dUJBQXBCLEtBQUMsTUFBTTs7O21CQUVWLEdBQU0sSUFBSSxJQUFJLElBQUk7O1lBQ2pCLElBQUksS0FBQyxPQUFNLEVBQUUsa0JBQWlCLE1BQU0sU0FBUztZQUM3QyxFQUFFLGlCQUFVLEdBQU0sSUFBSTttQkFDcEI7O1FBRU4sSUFBSSxTQUFTO1FBQ2IsSUFBSSxLQUFDLE9BQU0sSUFBSSxJQUFJLFFBQVE7UUFDM0IsRUFBRSxNQUFNLElBQUk7ZUFDWjs7O3lCQUlKLG1CQUFNLE1BQUssSUFBRSxLQUFDLElBQUcsSUFBRSxLQUFDLElBQUcsT0FBSzs7OztRQUV4QixRQUFTLElBQUUsS0FBQyxPQUFLLEtBQUcsSUFBRSxLQUFDLE9BQUssS0FBRztRQUMvQixPQUFPLFFBQU0sSUFBRTthQUNULEtBQUMsTUFBTSxnQkFBUCxLQUFDLE1BQU0sTUFBTyxxQkFBUTs7OztRQUM1QixNQUFNLE9BQUssSUFBRSxLQUFHLEtBQUMsSUFBRSxLQUFHO2VBQ3RCLEtBQUMsTUFBTSxTQUFRLEtBQUssS0FBSyxJQUFJOzs7eUJBRWpDOzs7O1FBRUksU0FBUyxPQUFPLElBQUksbUJBQW1CO2FBQ3JCLE9BQU8sSUFBSSxrQkFBa0I7O1lBQS9DLFNBQVM7O1lBRU4sU0FBUzs7aUJBQ0osUUFBYyxLQUFDOztnQkFBVixRQUFTLEtBQUM7Z0JBQ2YsUUFBVSxXQUFXLFNBQVM7Z0JBQzlCLFdBQVUsU0FBUSxVQUFVLEtBQUMsUUFBUSxRQUFRLEtBQUssTUFBTSxLQUFLLFdBQVM7Z0JBQ3RFLE1BQU0sUUFBUSxPQUFPLFVBQVUsTUFBTSxPQUFLLE9BQU8sTUFBTTs7O2VBQy9ELEtBQUM7Ozt5QkFFTDs7UUFFSSxPQUFPLE9BQU8sbUJBQXNCLE9BQU8sSUFBSSxrQkFBa0I7UUFDakUsS0FBQyxLQUFLO2VBQ04sS0FBQzs7O3lCQUVMOzs7O1VBRUssRUFBRSxnQkFBSyxLQUFDLDhCQUFVLEtBQUMsR0FBRyxLQUFDO1lBQ0UsS0FBQyxVQUFXLEtBQUssbUJBQWUsS0FBSyxPQUFLLEtBQUMsU0FBTzs7WUFBNUUsS0FBQyxLQUFLLFNBQVMsRUFBRSxFQUFFOztZQUNZLEtBQUMsUUFBUSxLQUFNLEtBQUMsUUFBUSxNQUFLOztZQUE1RCxLQUFDLEtBQUssVUFBVSxLQUFDLEdBQUcsS0FBQyxHQUFHOztZQUNSLEtBQUMsVUFBUyxVQUFXLEtBQUMsUUFBUSxNQUFPLEtBQUssS0FBSyxLQUFDLFVBQVMsS0FBSyxLQUFLLEtBQUMsT0FBSyxVQUFVLE9BQUs7O21CQUF4RyxLQUFDLEtBQUs7Ozs7eUJBSVY7O1FBRUksS0FBQyxRQUFRLEtBQUMsT0FBSyxTQUFTO2VBQ3hCLEtBQUMsT0FBSzs7O3lCQUVWLG1CQUFNLElBQUc7O2VBQU0sS0FBRyxLQUFLLE1BQU0sS0FBQyxZQUFVLEtBQUcsS0FBRzs7O3lCQUk5QyxpQkFBSyxHQUFFOztlQUFPLEtBQUMsS0FBSyxJQUFFLEtBQUMsSUFBRTs7O3lCQUN6QixrQkFBSyxHQUFFLEdBQUU7O2VBQUssS0FBQyxLQUFLLElBQUUsS0FBQyxJQUFFLEtBQUs7Ozt5QkFFOUI7O1lBRWtCLEtBQUM7O21CQUFiOztZQUNZLEtBQUMsT0FBTyxPQUFNOzttQkFBMUI7O1lBQ1ksS0FBQyxPQUFPLE9BQU07O21CQUExQjs7ZUFDRjs7O3lCQUVKLHNCQUFTOztZQUVGLEtBQUssT0FBTyxNQUFLLE1BQVUsS0FBSzs7WUFDL0IsS0FBSyxRQUFRO21CQUNiLEtBQUssZ0JBQVksVUFBVSxLQUFLLEtBQUssUUFBTTs7OztZQUUzQyxLQUFLLFFBQVE7bUJBQ2IsS0FBSyxRQUFROzs7O3lCQUVyQixtQkFBTTs7WUFFQyxLQUFLOzttQkFDSixLQUFDLFFBQVE7Ozs7bUJBRVQsS0FBSyxTQUFTOzs7O3lCQUV0QixvQkFBTzs7Z0JBQVMsRUFBRSxLQUFLLEtBQUssS0FBQyxLQUFLLFFBQVEsTUFBTSxJQUFJLEVBQUUsSUFBSSxFQUFFLEtBQUssS0FBSyxNQUFNLEtBQUssV0FBUyxVQUFVLE9BQU8sU0FBTyxVQUFVOzs7eUJBRTVILG1CQUFNLEdBQUU7Ozs7UUFFSixJQUFJLFVBQVU7ZUFDZCxFQUFFLFNBQVMsRUFBRSxPQUFLLElBQUUsS0FBRyxLQUFHLElBQUksRUFBRSxPQUFLOzs7eUJBRXpDLHFCQUFRLEdBQUU7Ozs7MEJBQUssS0FBQyxHQUFHLEVBQUUsdUJBQUk7Ozt5QkFFekI7Ozs7UUFFSSxLQUFDLE9BQVMsS0FBQztRQUNYLEtBQUMsS0FBUyxLQUFDLFFBQVEsVUFBVSxNQUFNLEtBQUssVUFBVTtRQUNsRCxLQUFDLEtBQVMsS0FBQyxRQUFRLFVBQVUsTUFBTSxLQUFLLFVBQVU7UUFDbEQsS0FBQyxRQUFTO1FBQ1YsS0FBQyxPQUFTO1FBQ1YsS0FBQyxRQUFTLFVBQVU7UUFDcEIsS0FBQyxPQUFTLFVBQVU7UUFDcEIsS0FBQyxRQUFTLFVBQVU7UUFDcEIsS0FBQyxRQUFTO1FBQ1YsS0FBQyxRQUFTLFVBQVUsUUFBUSxLQUFDLE9BQUssTUFBRyxLQUFDLFFBQVEsSUFBSSxPQUFNLFVBQVUsT0FBTztRQUN6RSxLQUFDLGlCQUFjLEtBQUMsT0FBTyxNQUFNLEtBQUksTUFBSSxLQUFDLE9BQUs7UUFDM0MsS0FBQyxpQkFBYSxHQUFHLEtBQUcsS0FBQyxPQUFLO1lBQ0UsS0FBQzs7Y0FBNUIsS0FBQyxLQUFLLEtBQUMsV0FBVyxHQUFHOztRQUN0QixLQUFDLFFBQVM7UUFDVixLQUFDLFNBQVM7UUFDVixLQUFDLE9BQVM7UUFDVixLQUFDLFNBQVM7UUFDVixLQUFDLFFBQVM7UUFDVixLQUFDLFFBQVUsS0FBQyxPQUFLLEtBQUMsT0FBSyxTQUFNLEtBQUMsUUFBUSxPQUFPLE9BQU0sYUFBYTtRQUNoRSxLQUFDLFFBQVMsS0FBQztRQUNYLEtBQUM7YUFFRyxJQUFLLE9BQUk7O1lBQ1QsS0FBQztnQkFDUSxLQUFDOztnQkFBVjs7O1FBRUosS0FBQyxNQUFLLEtBQUMsUUFBUSxTQUFTO1FBQ3hCLEtBQUM7ZUFDRCxLQUFDOzs7eUJBRUw7Ozs7UUFFSSxJQUFJLEtBQUM7UUFDTCxJQUFJLEtBQUM7UUFFTCxLQUFDLFdBQVcsTUFBTSxJQUFFLEdBQUcsS0FBSztRQUM1QixnQkFBWSxLQUFLLE9BQUssS0FBQyxPQUFLO2FBRXhCLElBQUssT0FBSTs7aUJBQ0wsSUFBSyxPQUFJOztvQkFDTixNQUFLLEtBQUssTUFBSyxLQUFLLE1BQUssSUFBRSxLQUFLLE1BQUssSUFBRTs7b0JBQ3RDLEtBQUMsSUFBSSxFQUFFLEVBQUUsS0FBQyxNQUFNO29CQUNoQjs7Z0JBQ0osSUFBSSxLQUFDO29CQUNGLElBQUk7O29CQUNILEtBQUMsSUFBSSxFQUFFLEVBQUUsS0FBQyxNQUFNOzt5QkFDWixJQUFJLFFBQU07O29CQUNkLEtBQUMsSUFBSSxFQUFFLEVBQUU7Ozs7b0JBRVQsS0FBQyxJQUFJLEVBQUUsRUFBRSxLQUFDLE1BQU07Ozs7YUFFeEIsSUFBSyxTQUFLLEtBQUMsUUFBUSxJQUFJOztZQUN2QixVQUFTLEtBQUMsUUFBUSxLQUFDLEtBQUssRUFBRSxLQUFLLEtBQUMsS0FBSyxFQUFFO1lBQ3ZDLElBQUksS0FBQyxLQUFLLEVBQUUsSUFBRSxJQUFFO1lBQ2hCLElBQUksS0FBQyxLQUFLLEVBQUUsSUFBRTtpQkFDVixJQUFLLE9BQUk7O2dCQUNULEtBQUMsSUFBSSxJQUFFLEVBQUUsRUFBRSxLQUFDLE1BQU07OzthQUV0QixJQUFLLE9BQUksS0FBQyxXQUFRLEtBQUMsUUFBUSxLQUFJLEtBQUMsU0FBUSxXQUFXLEtBQUs7O1lBQ3hELEtBQUMsSUFBSSxLQUFDLEtBQUssRUFBRSxJQUFFLEdBQUcsS0FBQyxLQUFLLEVBQUUsSUFBRSxHQUFHLEtBQUMsTUFBTTs7YUFFdEMsSUFBSyxTQUFLLEtBQUMsUUFBUSxZQUFRLEVBQUUsSUFBRSxLQUFDOztZQUNoQyxLQUFDLEtBQUs7O2FBRU4sSUFBSyxTQUFLLEtBQUMsUUFBUSxZQUFRLEVBQUUsS0FBQyxPQUFLOztZQUNuQyxLQUFDLEtBQUs7O1lBRVEsS0FBQyxTQUFROztZQUEzQixLQUFDOztZQUNpQixLQUFDLFNBQVE7O1lBQTNCLEtBQUM7O1FBRUQsS0FBQyxLQUFLO1FBQ04sS0FBQyxLQUFLO2FBQ0YsSUFBSyxRQUFHOztpQkFDSixJQUFLLFFBQUc7O2dCQUNSLEtBQUMsSUFBSSxFQUFFLEVBQUUsS0FBQyxNQUFNOzs7UUFDeEIsS0FBQyxJQUFJLEtBQUMsR0FBRyxLQUFDLEdBQUcsS0FBQyxNQUFNO1FBRXBCLEtBQUMsS0FBSyxJQUFFO1FBQ1IsS0FBQyxLQUFLLEtBQUMsS0FBSyxFQUFFLElBQUU7UUFDaEIsS0FBQyxJQUFJLEtBQUMsR0FBRyxLQUFDLEdBQUcsS0FBQyxNQUFNO1FBQ3BCLEtBQUMsSUFBSSxLQUFDLEtBQUcsRUFBRSxLQUFDLEdBQUcsS0FBQyxNQUFNO2VBQ3RCLEtBQUMsSUFBSSxLQUFDLEtBQUcsRUFBRSxLQUFDLEtBQUcsRUFBRSxLQUFDLE1BQU07Ozt5QkFFNUI7Ozs7UUFFSSxJQUFJLEtBQUMsS0FBSyxHQUFHLEtBQUMsSUFBRTtRQUNoQixJQUFJLEtBQUMsS0FBSyxFQUFFLEtBQUMsSUFBRTthQUVYLElBQUssSUFBRSxRQUFHLElBQUU7O2lCQUNSLElBQUssSUFBRSxRQUFHLElBQUU7O2dCQUNaLEtBQUMsSUFBSSxFQUFFLEVBQUUsS0FBQyxNQUFNOzs7YUFFcEIsSUFBSyxRQUFHLElBQUU7O2lCQUNOLElBQUssUUFBRyxJQUFFOzsyQkFDa0IsR0FBTSxFQUFFLElBQUUsY0FBTSxHQUFNLEVBQUUsSUFBRTs7b0JBQXRELEtBQUMsSUFBSSxFQUFFLEVBQUUsS0FBQyxNQUFNOzs7O1FBRXhCLE1BQU0sS0FBQyxLQUFLLElBQUUsRUFBRSxJQUFFO1FBQ2xCLEtBQUMsSUFBSSxJQUFJLEVBQUksS0FBQyxNQUFNO1FBQ3BCLEtBQUMsSUFBSSxJQUFJLElBQUUsRUFBRSxLQUFDLE1BQU07ZUFDcEIsS0FBQyxJQUFJLEtBQUMsS0FBSyxJQUFFLEVBQUUsSUFBRSxHQUFHLElBQUUsRUFBRSxLQUFDLE1BQU07Ozt5QkFFbkM7Ozs7UUFFSSxJQUFJLEtBQUMsS0FBSyxHQUFHLEtBQUMsSUFBRTtRQUNoQixJQUFJLEtBQUMsS0FBSyxFQUFFO2FBRVIsSUFBSyxPQUFJOztZQUNULEtBQUMsSUFBSSxJQUFFLEVBQUUsSUFBRSxFQUFFLEtBQUMsT0FBTSxJQUFFLElBQUksU0FBUztZQUNuQyxLQUFDLElBQUksSUFBRSxFQUFFLElBQUUsRUFBRSxLQUFDLE1BQU07WUFDcEIsS0FBQyxJQUFJLElBQUUsRUFBRSxFQUFJLEtBQUMsTUFBTTtZQUNwQixLQUFDLElBQUksSUFBRSxFQUFFLElBQUUsRUFBRTtZQUNiLEtBQUMsSUFBSSxJQUFFLEVBQUUsSUFBRSxFQUFFOzs7O3lCQUVyQixtQkFBTTs7OztRQUVGLEtBQUksU0FBUSxRQUFRLElBQUk7UUFDeEIsS0FBSSxTQUFRLFFBQVEsSUFBSTtRQUN4QixJQUFJLEtBQUMsYUFBUyxHQUFHLEtBQUMsSUFBRSxJQUFFLEdBQUcsS0FBQyxJQUFFLElBQUU7UUFDOUIsSUFBSSxLQUFDLEtBQUssRUFBRSxLQUFDLElBQUUsSUFBRTthQUViLElBQUssSUFBRSxRQUFHLElBQUU7O2lCQUNSLElBQUssSUFBRSxRQUFHLElBQUU7O2dCQUNaLEtBQUMsSUFBSSxFQUFFLEVBQUUsS0FBQyxNQUFNOzs7YUFFcEIsSUFBSyxPQUFJLElBQUU7O2lCQUNQLElBQUssT0FBSSxJQUFFOztnQkFDWCxLQUFDLElBQUksRUFBRSxFQUFFOzs7ZUFFakIsS0FBQyxJQUFJLEVBQUUsRUFBRSxLQUFDLE1BQU07Ozt5QkFFcEI7Ozs7UUFFSSxJQUFRLEtBQUM7UUFDVCxXQUFZLEtBQUssS0FBQyxLQUFHLElBQUUsS0FBQztRQUN4QixVQUFVLEtBQUMsR0FBRyxLQUFDO1FBQ2YsT0FBUTtRQUNSLE9BQVE7ZUFFRixNQUFNOztjQUNQLEVBQUUsS0FBSyxNQUFNO2dDQUNMLFVBQVU7OztnQkFBZjtnQkFDQSxLQUFLLElBQUUsRUFBRTtnQkFDVCxLQUFLLElBQUUsRUFBRTtnQkFDVCxLQUFLLEtBQUcsSUFBRTtnQkFDVixJQUFLLEtBQUMsT0FBTyxHQUFHO29CQUNELE1BQUs7O29CQUFwQixPQUFPOztvQkFDSyxLQUFLLElBQUksY0FBTyxHQUFNLFFBQVEsUUFBUSxPQUFPLE9BQU8sUUFBUTs7b0JBQXhFOztnQkFDQSxLQUFLLElBQUk7b0JBQ0ksTUFBSzs7b0JBQWxCLFFBQVE7O2dCQUNSLE1BQU0sTUFBTSxHQUFHOzs7ZUFFdkIsUUFBUyxRQUFRLEtBQUM7Ozt5QkFJdEI7Ozs7WUFFVSxLQUFDLFVBQVM7Ozs7ZUFDaEIsS0FBQyxtQkFBRCxLQUFDLDRCQUFTLFdBQVcsS0FBQyxLQUFLLEtBQUM7Ozt5QkFFaEM7O2lCQUFXLEtBQUMsUUFBUSxLQUFLLEtBQUMsT0FBTyxNQUFVLEtBQUMsY0FBYyxVQUFVLFFBQVEsVUFBVTs7O3lCQUV0Rjs7OztRQUVJLEtBQUMsUUFBUTtZQUNILEtBQUMsVUFBUzs7OztRQUVoQixRQUFXLEtBQUM7UUFDWixTQUFXLEtBQUM7UUFDWixLQUFDLFNBQVUsUUFBTSxVQUFVO1lBRXhCLEtBQUMsUUFBUTs7WUFDUixLQUFDLFNBQVM7O2tCQUNGOztZQUNSLEtBQUMsZ0JBQWUsRUFBRSxLQUFDLFFBQU07aUJBQ1EsS0FBQzs7Z0JBQWxDLEtBQUMsZUFBZSxFQUFFLEtBQUMsT0FBSzs7WUFDeEIsS0FBQyxXQUFXO2dCQUNULEtBQUMsV0FBVyxVQUFVOztnQkFDckIsS0FBQyxVQUFVO2dCQUNYLEtBQUM7OztZQUVFLFdBQWUsS0FBQyxVQUFVLEtBQUMsUUFBUSxPQUFNOztZQUFwRCxLQUFDOztRQUNELEtBQUMsU0FBUztRQUVWLEtBQUssS0FBSztlQUNWLEtBQUM7Ozt5QkFFTDs7ZUFBYSxLQUFDLFdBQWMsS0FBQyxLQUFLLGFBQWdCLEtBQUMsU0FBUzs7O3lCQUU1RDs7OztRQUVJLEtBQUMsU0FBUztRQUNWLEtBQUMsZ0JBQWEsRUFBRSxLQUFDLFFBQU07WUFFcEIsS0FBQzs7Z0JBQ00sS0FBQyxVQUFTLFlBQWUsS0FBQywwQkFBZSxLQUFDOzs7O1lBQ2hELEtBQUMsUUFBUTtZQUNULEtBQUMsUUFBUTtZQUNULEtBQUMsZUFBWSxLQUFDLEtBQUs7O1lBRXBCLEtBQUMsVUFBUzs7WUFDVCxLQUFDO2dCQUMwQixLQUFDLFFBQVE7O2dCQUFwQyxLQUFDLFFBQVEsS0FBQyxRQUFNLEtBQUs7OztnQkFFbEIsS0FBQzs7aUJBQ0o7Z0JBQ0ksS0FBQyxRQUFRLFVBQVUsT0FBSztnQkFDeEIsS0FBQztvQkFDbUIsS0FBQyxRQUFROztvQkFBN0IsS0FBQyxRQUFRLEtBQUMsR0FBRyxLQUFDOzs7aUJBQ2xCO29CQUNPLEtBQUMsT0FBTzs7b0JBQ1AsZ0JBQWMsRUFBRSxLQUFLLEtBQUssS0FBQztvQkFDM0IsS0FBQyxRQUFTO29CQUNWLEtBQUMsU0FBUztvQkFDVixLQUFDLEtBQUs7Ozs7b0JBRU4sS0FBQyxRQUFRO29CQUNULEtBQUM7OztpQkFDVDtnQkFDSSxLQUFDLFFBQVE7b0JBQ0ksS0FBQyxRQUFROztvQkFBdEIsS0FBQzs7Ozs7UUFFVCxLQUFDLGVBQVcsS0FBQyxLQUFLLEtBQUM7ZUFDbkIsS0FBQzs7O3lCQUVMOztRQUVJLEtBQUMsS0FBSztZQUNILEtBQUMsUUFBUTs7bUJBQ1IsS0FBQzs7OztZQUVELEtBQUMsUUFBUTtZQUNULEtBQUMsS0FBSzttQkFDTixLQUFDOzs7O3lCQUVUOzs7O1FBRUksS0FBQyxRQUFTO1FBQ1YsS0FBQyxTQUFTO1FBQ1YsS0FBQyxTQUFTO2FBRU4sSUFBSyxPQUFJLEtBQUMsSUFBRTs7aUJBQ1IsSUFBSyxPQUFJLEtBQUMsSUFBRTs7Z0JBQ1osSUFBSSxLQUFDLEdBQUcsRUFBRTtxQkFDTSxLQUFLLEVBQUUsU0FBUSxLQUFDOztvQkFBaEM7O3dCQUNPLEVBQUU7O3lCQUNMO3lCQUFPO3dCQUFRLEtBQUMsS0FBSyxFQUFFLEVBQUU7O3lCQUN6Qjt5QkFBTTt3QkFBUyxLQUFDLFFBQVEsRUFBRSxFQUFFOzt5QkFDNUI7d0JBQWUsS0FBQyxLQUFLLEVBQUUsRUFBRTs7eUJBQ3pCO3dCQUFlLEtBQUMsS0FBSyxFQUFFLEVBQUU7O3lCQUN6Qjt3QkFBZSxLQUFDLEtBQUs7Ozs7OztZQUVwQixLQUFDLFlBQWdCLEtBQUMsVUFBVSxLQUFDLFVBQVUsVUFBVTs7bUJBQTlELEtBQUM7Ozs7eUJBRUwsbUJBQU0sR0FBRSxHQUFFLEdBQUUsSUFBRzs7UUFFWCxFQUFFLE9BQVEsS0FBQztRQUNYLEVBQUUsUUFBUTtRQUNWLEtBQUMsSUFBSSxFQUFFLEVBQUU7ZUFDVCxLQUFDLElBQUksR0FBRyxHQUFHOzs7eUJBSWYsbUJBQU0sR0FBRSxHQUFFOzs7O1FBRU4sS0FBQyxVQUFVO1lBQ1MsS0FBSyxXQUFTLEtBQUMsU0FBUzs7WUFBNUMsS0FBQyxVQUFXLEVBQUU7O1FBRWQsT0FBTyxVQUFVLEtBQUssa0JBQVE7Ozs7c0NBQU8sS0FBQyxPQUFPLElBQUUsRUFBRSxHQUFHLElBQUUsRUFBRSwwQkFBTSxVQUFZLE9BQU87O3NCQUNyRTs7OztRQUVaLEtBQUMsU0FBUztZQUNKLEtBQUssV0FBVyxVQUFVOzs7O1FBRWhDLElBQUksS0FBSyxLQUFLLE1BQU0sS0FBSyxXQUFTLEtBQUs7WUFDRCxLQUFDLE9BQU8sSUFBRSxFQUFFLEdBQUcsSUFBRSxFQUFFLFFBQU87O21CQUFoRSxLQUFDLElBQUksSUFBRSxFQUFFLEdBQUcsSUFBRSxFQUFFLEdBQUcsS0FBQyxNQUFNOzs7O3lCQUU5Qjs7OztRQUVJLFFBQVMsS0FBQyxTQUFTLFNBQVM7UUFDNUIsS0FBQyxNQUFLLEtBQUMsU0FBUyxVQUFVO1FBQzFCLEtBQUMsT0FBUSxLQUFDLEtBQUssZUFBSzs7cUJBQU0sWUFBQSxFQUFHLG1CQUFLLFVBQVUsS0FBQyxNQUFNLFFBQVE7O2VBQzNELEtBQUMsUUFBUTs7O3lCQUViLHNCQUFTLEdBQUUsR0FBRTs7OztZQUVtQixLQUFDLFVBQVM7O1lBQXRDLEtBQUMsUUFBUSxVQUFVOztZQUNiLEtBQUMsR0FBRyxFQUFFLElBQUU7Ozs7UUFFZCxRQUFRLEtBQUMsT0FBTSxFQUFFLE1BQUssU0FBUyxRQUFRO1FBQ3ZDLE1BQU0sVUFBVTtRQUNoQixLQUFDLElBQUksRUFBRSxFQUFFO2VBQ1QsS0FBQyxJQUFJLEVBQUUsSUFBRSxFQUFFOzs7eUJBRWYsc0JBQVM7O3NCQUFLLEVBQUUsR0FBTSxRQUFRLHFCQUFhLEVBQUUsR0FBTSxPQUFPLFlBQWUsRUFBRTs7O3lCQUUzRSxvQkFBTzs7YUFFWSxXQUFXLE9BQU8sWUFBZ0IsT0FBTyxrQkFBVyxPQUFPLEdBQU0sS0FBSyxNQUFNLE1BQU07O21CQUEvRjs7ZUFDRixPQUFPLE1BQUssV0FBVyxLQUFDLFFBQVE7Ozt5QkFFcEMsbUJBQU0sR0FBRSxHQUFFOzs7O1FBRU4sUUFBVSxLQUFDLEdBQUcsRUFBRSxJQUFFO1FBQ2xCLFdBQVUsRUFBRSxNQUFLLFNBQVMsU0FBUzthQUU1Qjs7WUFDSCxFQUFFLFVBQVU7WUFDWixFQUFFLFNBQVUsS0FBQyxNQUFNLEtBQUMsR0FBRyxFQUFFLElBQUU7Z0JBQ0osRUFBRTs7Z0JBQXpCLEtBQUMsS0FBSyxRQUFRLEVBQUUsSUFBRTs7bUJBQ2hCLEtBQUMsS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLElBQUU7O1lBRW5CLEVBQUUsa0JBQVksTUFBTSxHQUFNLEtBQUssTUFBTTs7bUJBQ2xDLEtBQUMsUUFBUSxFQUFFLElBQUU7O1lBRWhCLEVBQUUsV0FBWSxNQUFNLE1BQUssV0FBWSxLQUFDLFNBQVM7O21CQUM1QyxLQUFDLFFBQVEsRUFBRSxFQUFFOztZQUVoQixLQUFDLFFBQVE7O3dCQUNHLEdBQUc7OztnQkFBVjtxQkFDTyxLQUFDLEdBQUcsSUFBRSxHQUFHLE9BQVcsS0FBQyxHQUFHLElBQUUsR0FBRyxJQUFFOztvQkFDbEMsRUFBRSxVQUFVO29CQUNaLEVBQUUsU0FBVTtvQkFDWixLQUFDLEtBQUssRUFBRTsyQkFDTixLQUFDLEtBQUssRUFBRSxFQUFFLEVBQUUsSUFBRSxHQUFHOzs7O1lBRVYsRUFBRSxZQUFnQixFQUFFOztZQUF6QyxLQUFDLEtBQUssUUFBUSxFQUFFOztlQUNoQixFQUFFLFVBQVU7Ozt5QkFFaEIsc0JBQVMsR0FBRSxHQUFFOzs7OzRCQUVBLFVBQVU7OztZQUFmO3VCQUNtQixLQUFDLE9BQU8sSUFBRSxFQUFFLEdBQUcsSUFBRSxFQUFFLEtBQVEsS0FBSzs7dUJBQWpELEtBQUMsUUFBUSxFQUFFOzs7UUFFakIsUUFBTyxFQUFFLE1BQUssUUFBUSxJQUFJO3NCQUViLEVBQUUsTUFBSSxPQUFLLEtBQUcsRUFBRSxFQUFFOzs7WUFBM0I7WUFDQSxJQUFJLFVBQVUsS0FBSztpQkFDWixLQUFDLEdBQUcsSUFBRSxFQUFFLEdBQUcsSUFBRSxFQUFFOztnQkFDbEIsRUFBRSxNQUFNO3VCQUNOLEtBQUMsS0FBSyxFQUFFLEVBQUUsRUFBRSxJQUFFLEVBQUUsR0FBRyxJQUFFLEVBQUU7OztlQUVqQyxFQUFFLE9BQU8sRUFBRSxNQUFJLE9BQUssS0FBRzs7O3lCQUUzQixtQkFBTSxHQUFFLEdBQUU7Ozs7UUFFTixFQUFFLE9BQU87WUFDSCxFQUFFLE1BQU07Ozs7UUFDZCxPQUFNLEVBQUUsTUFBTSxLQUFDLE1BQU0sU0FBUztZQUNWOztZQUFwQixJQUFJLFFBQVE7O2VBQ1osS0FBQyxJQUFJLEVBQUUsRUFBRTs7O3lCQUViLHNCQUFTLEdBQUU7Ozs7UUFFUCxNQUFNLEtBQUMsT0FBTyxFQUFFLE9BQU07UUFDdEIsS0FBQyxLQUFLLE9BQU8sRUFBRTthQUVYLElBQUssSUFBRSxRQUFHLElBQUU7O2lCQUNSLElBQUssSUFBRSxRQUFHLElBQUU7O2dCQUNaLElBQUksS0FBQyxPQUFPLEVBQUU7MkJBQ0YsR0FBTSxRQUFROztvQkFBMUI7O29CQUNHLE1BQUs7O29CQUNKLEtBQUMsUUFBUTtvQkFDVCxLQUFDLE9BQVE7O2dCQUNiLE9BQU8sS0FBQyxNQUFNO2dCQUNkLEtBQUssTUFBTTtnQkFDWCxLQUFDLElBQUksRUFBRSxFQUFFOzs7Ozt5QkFJckI7Ozs7UUFFSSxpQkFBTyxLQUFDLDBCQUFNLEtBQUM7UUFDZixLQUFDLE1BQU07ZUFDUDs7O3lCQUVKLG1CQUFNOzs7O1FBRUYsTUFBTSxLQUFDO2NBRUE7O1lBQ0gsS0FBQyxTQUFTOzs7VUFHYixHQUFHLE1BQU0sVUFBVSxLQUFLO1FBQ3pCLElBQUksS0FBQyxLQUFHO1FBQ1IsSUFBSSxLQUFDLEtBQUc7UUFDUixJQUFJLEtBQUMsT0FBTyxFQUFFO1lBRVgsTUFBSyxVQUFXLE9BQVcsS0FBQyxHQUFHLEVBQUUsR0FBRyxZQUFnQixLQUFDLEdBQUcsSUFBRSxHQUFHOztZQUM1RCxLQUFDLFVBQVU7Z0JBQ0wsS0FBQyxTQUFTOzs7O1lBQ2hCLEtBQUMsS0FBSztZQUNOLEtBQUMsS0FBSyxLQUFDLEdBQUcsRUFBRSxHQUFHO1lBQ2YsS0FBQyxLQUFLLEtBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxFQUFFLElBQUUsR0FBRztZQUN4QixJQUFJOztRQUVSLEtBQUMsU0FBUztZQUVQLE1BQUssVUFBVyxLQUFDOztZQUNoQixLQUFDLEtBQUssRUFBRSxLQUFDLEdBQUcsS0FBQyxHQUFHLEVBQUU7WUFDbEIsS0FBQyxLQUFLO1lBQ04sS0FBQyxLQUFLO1lBQ04sS0FBQyxRQUFROzs7WUFHUCxjQUFNLEdBQVUsT0FBTzs7OztZQUUxQixNQUFLOztZQUNKLEtBQUM7Ozs7WUFFRCxLQUFDLE1BQUssTUFBSyxTQUFTLFFBQVE7O1lBRWIsS0FBQzs7bUJBQWxCLEtBQUMsSUFBSSxFQUFFLEVBQUU7O1FBRVgsS0FBQyxLQUFLLEVBQUUsS0FBQyxHQUFHLEtBQUMsR0FBRyxFQUFFO1FBQ2xCLEtBQUMsS0FBSztlQUNOLEtBQUMsS0FBSzs7O3lCQUVWOztRQUVJLEtBQUMsU0FBUztRQUNWLEtBQUMsVUFBUyxLQUFDLFFBQVEsS0FBQyxTQUFTLEtBQUs7UUFFbEMsS0FBQyxNQUFLLEtBQUMsVUFBUyxLQUFDLFNBQVMsVUFBUyxLQUFDLFFBQVEsS0FBQyxTQUFTLFVBQVU7WUFFN0QsS0FBQyxVQUFTLEtBQUM7O1lBQ1YsS0FBQyxPQUFRO21CQUNULEtBQUMsUUFBUTs7Ozt5QkFJakIsb0JBQU8sS0FBSTs7OztZQUVJLEtBQUMsVUFBUzs7bUJBQW5COztZQUVDLFFBQU87O1lBQ04sS0FBQzttQkFDQzs7WUFFSCxLQUFDLFVBQVM7O3VCQUNLLEtBQVEsUUFBUTs7Z0JBQTlCLEtBQUM7O21CQUNDOztRQUVOLG1CQUFPLGdCQUFBLE1BQU8sdUNBQU07WUFFakIsU0FBUTs7WUFDUCxLQUFDLE9BQU87bUJBQ047O1FBRU4sTUFBTSxVQUFVLEtBQUs7YUFFbEIsdUJBQVMsS0FBUSxLQUFLLFdBQVM7O1lBQzlCLEtBQUMsU0FBUztZQUNWLEtBQUMsT0FBUyxRQUFPO2lCQUNBLGdCQUFBLE1BQU8sc0JBQVEsYUFBZ0IsS0FBQzs7Z0JBQWpELEtBQUMsTUFBUzs7Z0JBQ1EsS0FBQyxxQkFBYSxJQUFXLEtBQUM7O2dCQUE1QyxLQUFDLEtBQUssS0FBSzs7bUJBQ1Q7O2dCQUVDOztpQkFDSDtpQkFBSTtnQkFBVSxLQUFDLFVBQWEsS0FBQzs7aUJBQzdCO2dCQUFjLEtBQUM7O2lCQUNmO29CQUE0QixLQUFDOztvQkFBZixLQUFDOzs7aUJBQ2Y7Z0JBQWMsS0FBQyxRQUFXLEtBQUM7Z0JBQU8sS0FBQyxTQUFTOztpQkFDNUM7b0JBQWtDLEtBQUMsVUFBUyxVQUFXLEtBQUMsU0FBUzs7b0JBQW5ELEtBQUMsUUFBUSxLQUFDLEdBQUcsS0FBQzs7Ozs7ZUFFaEM7Ozt5QkFFSix3QkFBVyxPQUFNOzs7O1FBRWIsS0FBQyxXQUFXO1lBQ1MsTUFBTSxRQUFPOztZQUFsQyxLQUFDLE9BQVc7O1FBQ1osTUFBWSxVQUFVLEtBQUssTUFBTTtlQUNqQyxLQUFDLE9BQVcsS0FBQyxLQUFLLGlCQUFROzttQkFBTSxNQUFLOzs7O3lCQUV6Qzs7Z0JBQWUsS0FBQyxVQUFTLGVBQWU7Ozt5QkFFeEMsc0JBQVM7O1lBRUMsTUFBTSxZQUFlLEtBQUMsTUFBTSxNQUFNLGNBQWM7Ozs7WUFDbEIsTUFBTSxTQUFROztZQUFsRCxLQUFLLEtBQUssUUFBUSxLQUFDLE1BQU07O2dCQUN6QixPQUFPOzs7eUJBRVgsc0JBQVM7O1lBQXdCLEtBQUMsTUFBTSxNQUFNLGNBQWM7O29CQUExQyxPQUFPOzs7O3lCQUl6Qjs7WUFFVSxLQUFDLFVBQVM7Ozs7YUFFRSxLQUFDOztZQUFuQixLQUFDOztZQUNZLEtBQUMsTUFBTSxFQUFFLFVBQVMsS0FBQzs7bUJBQTlCLEtBQUM7O1lBRVcsS0FBQzs7WUFBZixLQUFDOztRQUNELEtBQUM7ZUFDRCxLQUFDOzs7eUJBRUw7Ozs7V0FFSyxNQUFLLE1BQUssVUFBVSxLQUFDLE1BQU07UUFFNUIsS0FBQyxRQUFRLEtBQUMsTUFBTSxFQUFFO1FBQ2xCLEtBQUMsT0FBUTtRQUNULEtBQUM7YUFFRyxJQUFLLE9BQUk7O1lBQ1Q7aUJBQ0ksSUFBSyxPQUFJOztnQkFDVCxPQUFPLE9BQU8sRUFBRSxLQUFDLE1BQU0sTUFBTSxJQUFFLEdBQUcsS0FBQyxNQUFNLE1BQU0sSUFBRTtnQkFDakQsT0FBTyxJQUFFLElBQUksUUFBUyxLQUFDLE1BQU0sTUFBTSxTQUFTLElBQUUsRUFBRSxPQUFNO2dCQUN0RCxTQUFRLEtBQUssU0FBUyxTQUFZLEtBQUssUUFBUSxNQUFNLEtBQUs7Z0JBQzFELEtBQUssS0FBSztnQkFDVixLQUFDLFFBQVEsS0FBQyxPQUFLLEtBQUcsS0FBSyxZQUFZLE1BQU07O1lBQzdDLEtBQUMsS0FBSyxLQUFLOztRQUVmLEtBQUMsT0FBTyxLQUFDO1FBQ1QsS0FBSyxLQUFLLFFBQVEsS0FBQyxNQUFNO2FBQ1AsS0FBQzs7bUJBQW5CLEtBQUM7Ozs7eUJBRUwsbUJBQU0sSUFBRzs7OztRQUVMLEtBQUMsb0JBQUQsS0FBQyw4QkFBVyxLQUFDLEtBQUcsS0FBSyxNQUFNLEtBQUcsR0FBRyxLQUFDLEtBQUcsS0FBSyxNQUFNLEtBQUc7VUFDbEQsR0FBRyxNQUFNLEtBQUM7UUFFWCxhQUFTLEdBQUcsS0FBQyxLQUFHLEtBQUssTUFBTSxLQUFHO1FBQzlCLGFBQVMsR0FBRyxLQUFDLEtBQUcsS0FBSyxNQUFNLEtBQUcsSUFBRTtRQUNoQyxhQUFTLEdBQUcsS0FBQyxLQUFHLEtBQUssTUFBTSxLQUFHO1FBQzlCLGFBQVMsR0FBRyxLQUFDLEtBQUcsS0FBSyxNQUFNLEtBQUcsSUFBRTtRQUVoQyxlQUFXLEVBQUUsS0FBQyxJQUFFLEdBQUc7UUFDbkIsZUFBVyxFQUFFLEtBQUMsSUFBRSxHQUFHO2VBRW5CLEtBQUMsVUFBVSxHQUFHOzs7eUJBRWxCOzs7O1FBRUksUUFBUSxLQUFDLE1BQU07V0FDZCxNQUFLLFFBQVE7UUFFZCxLQUFDLEtBQUssS0FBQyxTQUFTLE1BQU07WUFDRCxLQUFDLFFBQVE7O1lBQTlCLEtBQUMsTUFBTSxHQUFHLEdBQUc7O1FBRWIsS0FBQztRQUNELE1BQU0sYUFBYSxFQUFFLEVBQUUsT0FBSyxFQUFFLE9BQUs7UUFDbkMsS0FBQyxTQUFTO2FBRU4sSUFBSyxPQUFJOztpQkFDTCxJQUFLLE9BQUk7O2dCQUNULE1BQU0sSUFBUyxFQUFFLEVBQUUsSUFBSSxLQUFLLEtBQUM7Z0JBQzdCLE1BQU0sU0FBUyxFQUFFLEVBQUUsS0FBSzs7O1FBRWhDLE9BQVEsS0FBQyxRQUFTLEtBQUMsS0FBSyxjQUFlLFFBQVEsTUFBTyxRQUFRO1FBQzlELFNBQVEsT0FBTyxJQUFJO1lBQ04sUUFBUyxRQUFRLEtBQUMsSUFBRSxLQUFNLFFBQVEsS0FBQyxJQUFFLElBQUU7O1lBQXBELFFBQVE7O1FBQ1IsYUFBWSxLQUFDLEVBQUUsS0FBSyxNQUFNLFFBQU0sSUFBRTtRQUNsQyxRQUFRLEtBQUcsSUFBRTtRQUNiLFFBQVEsUUFBUyxRQUFRLEtBQUMsSUFBRSxRQUFNO1FBQ2xDLFFBQVEsS0FBQyxZQUFZLE1BQU07UUFDM0IsYUFBWSxLQUFDLEVBQUUsS0FBSyxPQUFPLE9BQUssTUFBTSxTQUFPO1FBQzdDLE9BQVEsS0FBSyxPQUFPLE9BQUssU0FBTztRQUNoQyxNQUFRLEtBQUssT0FBTyxPQUFLLE1BQU0sUUFBTSxLQUFHLFNBQU87UUFDL0MsUUFBUSxNQUFJLE1BQU07VUFFakIsR0FBRyxNQUFNLEtBQUMsS0FBSyxHQUFHO1FBRW5CLEtBQUM7YUFFRyxJQUFLLE9BQUk7O2lCQUNMLElBQUssT0FBSTs7Z0JBQ1QsS0FBQyxVQUFVLE1BQU0sT0FBSyxJQUFFLElBQUUsTUFBTSxRQUFNLElBQUUsTUFBTSxLQUFHLEVBQUUsS0FBRyxFQUFFOzs7UUFFaEUsS0FBQyxZQUFhLE1BQU0sS0FBSyxJQUFJLE1BQU07ZUFDbkMsS0FBQyxhQUFhLE1BQU0sUUFBTSxLQUFDLEtBQUcsTUFBSSxJQUFFLE1BQU0sU0FBTyxLQUFDLEtBQUcsTUFBSSxNQUFNOzs7eUJBSW5FOzs7O1FBRUksS0FBQyxxQkFBZ0IsZUFBSzs7bUJBQU0sS0FBQyxNQUFNLE9BQU8sY0FBSzs7dUJBQU0sS0FBSyxNQUFNLEtBQUcsTUFBSSxJQUFFOzs7UUFDekUsS0FBQyxTQUFTLEtBQUMsUUFBUSxLQUFLLEtBQUMsT0FBTztRQUNoQyxTQUFXLFVBQVUsU0FBTyxLQUFDLFNBQU8sVUFBVTtRQUM5QyxLQUFDLFFBQVMsS0FBQyxRQUFRLElBQUksTUFBSSxLQUFHLEtBQUssSUFBSSxNQUFNLE9BQU87UUFDcEQsS0FBQyxPQUFTLEtBQUcsS0FBRyxLQUFDLFFBQVEsTUFBSTtlQUM3QixLQUFDLGlCQUFhLEVBQUUsS0FBQyxPQUFLOzs7eUJBRTFCLHVCQUFVLElBQUc7O2VBQU0sS0FBSyxNQUFNLEtBQUcsS0FBQyxLQUFHLFFBQU0sS0FBRyxLQUFHLEtBQUMsS0FBRyxRQUFNOzs7eUJBRTNELG9CQUFPLElBQUcsSUFBRzs7OztRQUVULElBQUksS0FBQyxTQUFTLEdBQUc7WUFDSCxJQUFJLEtBQUM7O29CQUFoQixFQUFFLEVBQUU7O1lBQ0MsSUFBSTs7bUJBQVY7O1FBRUYsT0FBTyxlQUFTLEVBQUUsSUFBRSxLQUFLLElBQUksSUFBRSxLQUFDLFFBQU07UUFDdEMsT0FBTyxjQUFRLEVBQUUsSUFBRSxJQUFFO1FBQ3JCLE9BQU8sS0FBSyxjQUFVLEtBQUssUUFBTSxLQUFDLFNBQU8sTUFBSTtZQUNyQyxRQUFROzttQkFBZDs7ZUFDRixHQUFHLGNBQUssR0FBRTs7bUJBQU0sS0FBSyxNQUFNLEtBQUcsVUFBVSxLQUFLLEtBQUcsS0FBRzs7Ozt5QkFJdkQsdUJBQVUsR0FBRSxHQUFFOzs7O1FBRVYsRUFBRSxtQkFBRixFQUFFLDRCQUFTLFVBQVUsS0FBSyxnQkFBTTs7OztzQ0FBTyxLQUFDLE9BQU8sSUFBRSxFQUFFLEdBQUcsSUFBRSxFQUFFLDBCQUFNLFFBQVUsS0FBSyxNQUFNLE1BQU07MEJBQVk7Z0JBQ25HLEVBQUU7Ozt5QkFFVix3QkFBVyxPQUFNLEdBQUUsR0FBRSxJQUFHLElBQUc7Ozs7UUFFdkIsSUFBSSxLQUFDLEdBQUcsR0FBRztRQUNYLEtBQUksWUFBQSxFQUFHO1lBRXdDLEtBQUMsVUFBVyxLQUFDLFNBQVMsS0FBRyxJQUFJLEtBQUcsT0FBTyxLQUFDOzttQkFBckYsS0FBQyxZQUFZLE1BQU0sRUFBRSxFQUFFLEdBQUcsR0FBRyxNQUFNOzthQUNVLEtBQUssTUFBSzs7bUJBQXZELEtBQUMsWUFBWSxNQUFNLEVBQUUsRUFBRSxHQUFHLEdBQUcsTUFBTTs7UUFFckMsU0FBVSxLQUFHLElBQUUsS0FBRyxNQUFNO1FBQ3hCLGdCQUFTLEdBQU0sT0FBTyxXQUFXLEtBQUMsU0FBUyxFQUFFLEdBQUc7WUFFSCxVQUFXLE1BQUs7O1lBQTdELEtBQUMsWUFBWSxNQUFNLEVBQUUsRUFBRSxHQUFHLEdBQUcsTUFBTTs7Z0JBRTVCOztpQkFDSDt1QkFBVSxLQUFDLFlBQVksTUFBTSxFQUFFLEVBQUUsTUFBTSxRQUFRLE1BQU0sS0FBQyxNQUFNOztpQkFDNUQ7dUJBQVUsS0FBQyxZQUFZLE1BQU0sRUFBRSxFQUFFLE1BQU0sUUFBUSxNQUFNLEtBQUMsTUFBTTs7aUJBQzVEO3VCQUFVLEtBQUMsWUFBWSxNQUFNLEVBQUUsRUFBRSxNQUFNLFFBQVEsUUFBTyxLQUFDLFFBQVEsSUFBSSxVQUFVLFNBQVMsS0FBRyxLQUFDLFNBQVMsS0FBSyxLQUFDLE1BQU07O2lCQUMvRzt1QkFBVSxLQUFDLFdBQVksTUFBTSxFQUFFLEVBQUUsR0FBRyxHQUFHOztpQkFDdkM7dUJBQVUsS0FBQyxZQUFZLE1BQU0sRUFBRSxFQUFFLE1BQU0sT0FBUSxFQUFFLEtBQUssVUFBVSxPQUFPLEtBQUssTUFBTSxFQUFFLE9BQUssVUFBVTs7aUJBQ25HO2dCQUNJLE9BQU0sS0FBQyxRQUFTLEtBQUMsUUFBUSxJQUFJLEtBQUssVUFBVSxPQUFPLEtBQUMsTUFBTTtxQkFDSyxLQUFDOztvQkFBaEUsS0FBQyxZQUFZLE1BQU0sRUFBRSxFQUFFLE1BQU0sUUFBUSxNQUFNLEtBQUMsTUFBTTs7dUJBQ2xELE1BQU0sV0FBVyxFQUFFLElBQUcsS0FBQyxPQUFPLE9BQU8sT0FBTSxLQUFLLEdBQUc7OztnQkFFbkQsTUFBSyxTQUFTLEtBQUMsT0FBTyxLQUFDLE9BQU8sS0FBRyxJQUFJLEtBQUcsUUFBUSxLQUFDO29CQUNqQixLQUFDOztnQkFBakMsS0FBSyxLQUFDLE1BQU0sS0FBRyxJQUFJLEtBQUcsSUFBSTs7dUJBQzFCLE1BQU0sV0FBVyxFQUFFLEVBQUUsVUFBVSxNQUFNLEdBQUcsS0FBSyxHQUFHOzs7Ozt5QkFFNUQseUJBQVksT0FBTSxHQUFFLEdBQUUsSUFBRyxJQUFHOzs7O1FBRXhCLE9BQU87NEJBQ0ksVUFBVTthQUFmOztZQUFGO2dCQUNnQixLQUFDLE9BQU8sS0FBRyxFQUFFLEdBQUcsS0FBRyxFQUFFLFFBQU87O2dCQUE1QyxRQUFRLEtBQUc7OztRQUVmLFNBQVUsS0FBSyxNQUFNLEtBQUMsUUFBTSxLQUFHLEtBQUcsSUFBRSxLQUFHLEtBQUs7UUFDNUMsVUFBVSxLQUFHLEtBQUcsS0FBSztRQUVyQixLQUFDLFlBQVksTUFBTSxFQUFFLEVBQUUsR0FBRyxHQUFHLE1BQU07ZUFDbkMsS0FBQyxZQUFZLE1BQU0sRUFBRSxFQUFFLE1BQU0sUUFBUSxPQUFLLElBQUUsU0FBTyxJQUFFLE1BQU0sVUFBVTs7O3lCQUV6RSwwQkFBYSxPQUFNLEdBQUUsR0FBRSxPQUFNLE1BQUssU0FBUTs7OztZQUVuQyxLQUFDLEtBQUsseUJBQXFCLEtBQUMsS0FBSzs7WUFDaEMsTUFBVyxVQUFVLElBQUksS0FBQyxLQUFLLEtBQUssUUFBUSxHQUFHLElBQUUsTUFBTTtZQUN2RCxLQUFXLE1BQU0sSUFBRTtZQUNuQixLQUFXLE1BQU0sSUFBRTtjQUNsQixHQUFHLE9BQU8sS0FBQyxLQUFLLFNBQVMsSUFBSSxHQUFHLEdBQUcsRUFBRSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7WUFDcEQsS0FBQyxLQUFLLFFBQVEsR0FBRztZQUNqQixLQUFDLFFBQVEsTUFBTSxHQUFHLElBQUksR0FBRyxHQUFHLEtBQUcsSUFBRSxRQUFNLEVBQUUsS0FBRyxRQUFNOzs7WUFHbkQsU0FBUTs7WUFDUCxNQUFNLFdBQVcsRUFBUSxFQUFFLFNBQVMsR0FBRyxLQUFDLEdBQUc7WUFDM0MsTUFBTSxXQUFXLElBQUUsTUFBTSxFQUFFLFNBQVMsR0FBRyxLQUFDLEdBQUc7OzthQUczQyxJQUFLLE9BQUk7O2lCQUNMLElBQUssT0FBSSxJQUFFOztnQkFDWCxNQUFNLElBQUksSUFBRSxFQUFFLElBQUUsSUFBRyxTQUFRLFVBQVUsTUFBTSxNQUFLLEdBQUcsY0FBSzs7MkJBQU0sS0FBSyxNQUFNLElBQUU7bUJBQUc7Ozs7O3lCQUUxRix1QkFBVTs7OztVQUVMLEdBQUcsR0FBRyxHQUFHLE1BQU07NEJBQ1EsS0FBQzs7O1lBQXBCO1lBQUc7WUFBSTtZQUFFO1lBQUU7WUFBRTtnQkFDVSxLQUFLLE1BQU8sS0FBSyxNQUFPLEtBQUssTUFBTyxLQUFLOztnQkFBakUsS0FBQyxLQUFLLFFBQVEsR0FBRzs7Ozs7eUJBRXpCLDBCQUFhLE9BQU0sR0FBRSxHQUFFLElBQUcsSUFBRyxPQUFNOzs7O2FBRXJCLFNBQWEsS0FBQzs7OzthQUVwQixJQUFLLE9BQUk7O2lCQUNMLElBQUssT0FBSSxJQUFFOztnQkFDWCxLQUFPLE1BQUksSUFBRSxRQUFNLElBQUU7Z0JBQ3JCLEtBQU8sTUFBSSxJQUFFLE9BQUs7Z0JBQ2xCLE9BQU87Z0JBQ1AsS0FBTyxLQUFDO29CQUMwQjs7b0JBQWxDLEtBQU8sS0FBQyxPQUFPLEtBQUMsT0FBTyxHQUFHOztvQkFDdkIsU0FBUSxZQUFnQixLQUFDLFVBQVcsS0FBQyxTQUFTLEdBQUcsTUFBTSxLQUFDOztvQkFDdkQsT0FBTyxLQUFDLE1BQU0sS0FBRyxRQUFNLEtBQUssS0FBQyxLQUFLO29CQUNsQyxPQUFPLE1BQU0sS0FBRyxJQUFFLFFBQU0sS0FBSyxLQUFLO3dCQUM4RCxTQUFROzt3QkFBeEcsT0FBTyxVQUFVLE9BQU8sS0FBSyxNQUFNLFVBQVUsS0FBSyxLQUFHLElBQUUsRUFBRSxLQUFHLElBQUUsRUFBRSxLQUFHLFVBQVUsT0FBTzs7O29CQUNoRSxLQUFDOztvQkFBekIsS0FBSyxLQUFDLE1BQU0sR0FBRyxHQUFHOztnQkFDbEIsTUFBTSxJQUFJLElBQUUsRUFBRSxJQUFFLEVBQUUsS0FBSyxLQUFDLE1BQU0sTUFBTTs7Ozs7eUJBRWhELHFCQUFRLElBQUc7Ozs7UUFFUCxJQUFJLEtBQUssTUFBTSxLQUFHLEtBQUcsS0FBQyxJQUFFLElBQUUsS0FBSyxNQUFNLEtBQUc7ZUFDeEMsS0FBQyxLQUFLLGdCQUFOLEtBQUMsS0FBSyxtQ0FBWSxFQUFFLEVBQUUsS0FBSyxNQUFNLFVBQVUsTUFBTSxLQUFHLEtBQUssS0FBRyxLQUFLLEtBQUMsU0FBTzs7O3lCQUk3RSx3QkFBVzs7ZUFBUSxNQUFNLEtBQUssTUFBTSxrQkFBUyxLQUFJOzttQkFBUyxjQUFRLEVBQUUsS0FBSyxTQUFTO1dBQVE7Ozt5QkFFMUYsd0JBQVcsT0FBTSxHQUFFLEdBQUUsTUFBSyxJQUFHLElBQUc7Ozs7NEJBRWhCLE1BQU0sS0FBSzs7O1lBQW5CO1lBQ0EsS0FBSyxNQUFNLFdBQVcsRUFBRSxFQUFFLEtBQUssR0FBRyxHQUFHLE1BQU0sS0FBSzs7ZUFDcEQ7Ozt5QkFFSiwwQkFBYSxPQUFNOzs7O1FBRWYsT0FBUSxLQUFLLGFBQVMsRUFBRSxLQUFDO1FBQ3pCLFFBQVEsS0FBQyxRQUFRLElBQUk7UUFFckIsVUFDSyxNQUFNLEVBQUUsT0FBTSxLQUFDLFFBQVEsVUFBVSxLQUFDLFVBQVUsS0FBSyxPQUFPLEtBQUMsV0FDekQsTUFBTSxFQUFFLFVBQVUsS0FBQyxTQUFTLEtBQUMsU0FBUyxLQUFJLEtBQUMsUUFBUSxJQUFJLElBQUksUUFBUSxJQUFJLElBQUksU0FDM0UsTUFBTSxFQUFFLFNBQVMsT0FBTyxNQUFLLFFBQVEsTUFBTyxVQUFVLElBQUksR0FBRyxPQUFPLElBQUksSUFBSSxTQUM1RSxNQUFNLEVBQUUsT0FBTSxLQUFDLFFBQVEsa0JBQWtCLEtBQUMsU0FBUSxHQUFHLFVBQVUsT0FDL0QsTUFBTSxFQUFFLFNBQVMsS0FBQyxRQUFRLElBQUksSUFBSSxJQUFJLE9BQ3RDLE1BQU0sRUFBRSxhQUFhLEtBQUMsT0FBTyxJQUFJLElBQUksSUFBSTtRQUc5QyxrQkFBUzs7bUJBQVUsS0FBSyxNQUFNLFFBQU0sU0FBUyxNQUFNLGtCQUFTLEtBQUk7O3VCQUFTLE1BQUksS0FBSztlQUFPOztRQUV6RixTQUFRLEtBQUMsS0FBSyxlQUFjLFFBQVEsSUFBSSxNQUFLO1lBQzlCLE1BQU0sU0FBUyxNQUFNLFNBQU87O1lBQTNDLE1BQU07O2VBQ1csUUFBUSxLQUFNLE1BQU0sU0FBUyxNQUFNLFNBQU87O1lBQTNELFNBQVM7O2dCQUVULE1BQU0sTUFBTSxNQUFNLE1BQU0sWUFBUSxFQUFFLEtBQUssTUFBTSxNQUFNLFVBQVEsTUFBTSxTQUFPOzs7eUJBRTVFLDBCQUFhLE9BQU0sTUFBSyxLQUFJLE9BQU07Ozs7V0FFN0IsT0FBTSxPQUFNLE9BQU87NEJBRVI7OztZQUFSO1lBQ0EsS0FBQyxVQUFVLE1BQU0sS0FBSyxJQUFJLEtBQUssS0FBSyxLQUFLLEdBQUcsS0FBQyxHQUFHO1lBQ2hELFNBQVMsS0FBSyxRQUFNLE9BQUs7Ozs7eUJBRWpDOztZQUU4RSxLQUFDLFVBQVM7O29CQUFqRixlQUFlLEtBQUM7O1lBQ2tGLEtBQUMsV0FBWSxLQUFDOztvQkFBaEgsbUJBQWtCLEtBQUMsUUFBUSxlQUFlLFVBQVEsS0FBQzs7WUFDb0IsS0FBQzs7b0JBQXhFLFFBQVE7O1lBQytELEtBQUM7O29CQUF4RTs7WUFDdUUsS0FBQyxVQUFTLFdBQVksS0FBQyxRQUFRLEtBQUssS0FBQyxRQUFROzttQkFBckgsS0FBQzs7Ozs7eUJBR1A7O2dCQUVXLEtBQUM7O2lCQUNKO3dCQUFZLHdCQUF3QixLQUFDOztpQkFDckM7Z0NBQW9CLEtBQUMsNEJBQTRCLEtBQUM7O2lCQUNsRDtnQ0FBb0IsS0FBQyxnQ0FBZ0MsS0FBQzs7O2dDQUNsQyxLQUFDLGVBQWUsS0FBQzs7Ozs7eUJBRTdDLDJCQUFjLE9BQU0sSUFBRyxJQUFHOzs7O1FBRXRCLFFBQVEsS0FBQztzQkFDRzs7OztXQUVYLE1BQUssUUFBUTtRQUNkLE1BQVMsR0FBRyxHQUFHO1FBQ2YsUUFBUSxNQUFNLGVBQUssTUFBSzs7OztZQUNwQixPQUFTLEtBQUMsVUFBVTtZQUNwQixTQUFTLEtBQUMsS0FBSyxhQUFhLElBQUUsSUFBSTttQkFDakIsUUFBUSxLQUFNLE9BQUssUUFBTSxJQUFJOztnQkFBOUMsU0FBUzs7b0JBQ1QsS0FBSyxLQUFLLE1BQU0sTUFBTSxNQUFNLE9BQUssTUFBTSxLQUFJLEtBQUssSUFBSSxJQUFJLE9BQU8sVUFBVTs7UUFFN0UsWUFBUSxLQUFLLElBQUUsTUFBTSxrQkFBUyxNQUFLOzsyQkFBYSxLQUFLLEtBQUs7V0FBUTtRQUNsRSxJQUFJLE1BQU0sa0JBQVMsS0FBSTs7bUJBQVMsTUFBSSxLQUFLLFFBQU07V0FBRztRQUNsRCxJQUFJLEtBQUssT0FBTyxPQUFLLEtBQUc7UUFDeEIsWUFBUSxFQUFFLEtBQUssT0FBTyxPQUFLLEtBQUc7YUFFM0IsSUFBRSxLQUFLLE1BQUEsTUFBTSxJQUFFLElBQUUsT0FBTSxJQUFFLEtBQUssTUFBQSxNQUFNLElBQUU7O1lBQ3JDLEtBQUksS0FBSyxPQUFLLFlBQVEsRUFBRSxPQUFLLElBQUUsS0FBSyxRQUFNOztRQUU5QyxNQUFNLGFBQWEsRUFBRSxFQUFFLElBQUUsSUFBRSxFQUFFLElBQUUsSUFBRTtRQUNqQyxLQUFLLEtBQUssaUJBQWlCLE1BQU0sSUFBRSxFQUFFLE1BQU0sSUFBRSxFQUFFLE1BQU0sSUFBRSxJQUFFLElBQUUsRUFBRSxNQUFNLElBQUUsSUFBRSxJQUFFO2FBRXJFLElBQUssT0FBSSxJQUFFOztpQkFDUCxJQUFLLE9BQUksSUFBRTs7Z0JBQ1gsTUFBTSxJQUFJLEVBQUUsRUFBRSxJQUFJLEtBQUs7OztRQUUvQixNQUFNLFdBQVcsRUFBRSxFQUFFLElBQUUsSUFBRSxFQUFFLElBQUUsSUFBRSxHQUFFLEdBQUcsVUFBVSxLQUFLLEdBQUc7UUFFdEQsS0FBSzs0QkFDTzs7O1lBQVI7WUFDQSxLQUFDLFVBQVUsTUFBTSxJQUFFLEtBQUssT0FBTyxJQUFFLEtBQUssU0FBTyxHQUFHLEVBQUUsS0FBSyxLQUFLLEtBQUssR0FBRyxHQUFHLEtBQUs7WUFDNUUsS0FBSyxLQUFLLFFBQU07Ozs7V0EzaEMzQjs7O2VBNmhDTSJ9
