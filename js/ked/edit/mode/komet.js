var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var komet

import kxk from "../../../kxk.js"
let post = kxk.post
let util = kxk.util

import kometcards from "../../util/kometcards.js"
import kometcrowd from "../../util/kometcrowd.js"
import kometflow from "../../util/kometflow.js"
import kometmap from "../../util/kometmap.js"

import kometiles from "../../util/img/kometiles.js"
import kometlooks from "../../util/img/kometlooks.js"
import sprite from "../../util/img/sprite.js"
import stage from "../../util/img/stage.js"

import editor from "../editor.js"
import mode from "../mode.js"


komet = (function ()
{
    komet["REACH"] = 5
    komet["LABEL"] = 14
    komet["CALM"] = 200
    komet["ROCK"] = 6.4
    komet["STARS"] = 170
    komet["BEAT"] = 160
    komet["TICK"] = 100
    komet["GLIDE"] = 40
    komet["SLACK"] = 6
    komet["SAVE"] = 'editor▸komet'
    komet["GRAY"] = [120,124,145]
    komet["GOOD"] = [250,251,255]
    komet["BAD"] = [255,50,32]
    komet["HINT"] = [138,144,160]
    komet["WHITE"] = [225,228,236]
    komet["WHEEL"] = {up:[0,-0.25],down:[0,0.25],left:[-0.25,0],right:[0.25,0]}
    komet["BLOCK"] = [44,7]
    komet["PLACE"] = {rock:'on the rock',space:'in space',any:'anywhere'}
    function komet (state)
    {
        this.state = state
    
        this["onTick"] = this["onTick"].bind(this)
        this["onSettle"] = this["onSettle"].bind(this)
        this["onPulse"] = this["onPulse"].bind(this)
        this.name = 'komet'
        this.active = false
    }

    komet.prototype["start"] = function ()
    {
        var _45_56_

        this.term = this.state.cells.screen.t
        this.stage = new stage(this.term)
        this.active = true
        this.size = null
        this.mouse = null
        this.drag = null
        this.seek = null
        this.news = null
        this.view = 'game'
        this.page = 0
        this.best = ((_45_56_=ked.session.get(`${komet.SAVE}▸best`)) != null ? _45_56_ : 0)
        this.pulse = null
        this.over = false
        if (!this.resume())
        {
            this.newGame()
        }
        return post.emit('redraw')
    }

    komet.prototype["stop"] = function ()
    {
        this.active = false
        ;(this.stage != null ? this.stage.close() : undefined)
        clearTimeout(this.timer)
        clearTimeout(this.pulse)
        clearTimeout(this.settle)
        clearTimeout(this.ticker)
        this.ticker = null
        if (this.mouse)
        {
            post.emit('pointer','text')
        }
        this.mouse = null
        return post.emit('redraw')
    }

    komet.prototype["quit"] = function ()
    {
        if (!this.active)
        {
            return
        }
        this.active = false
        clearTimeout(this.pulse)
        return this.timer = setTimeout(((function ()
        {
            return mode.stop(this.state,this.name)
        }).bind(this)),0)
    }

    komet.prototype["editor"] = function ()
    {
        return editor.instances[this.state.owner()]
    }

    komet.prototype["textLoaded"] = function ()
    {
        return this.quit()
    }

    komet.prototype["save"] = function ()
    {
        return ked.session.set(komet.SAVE,{seed:this.seed,pick:this.pick,turn:this.turn,best:this.best,view:[this.camX,this.camY],rocks:this.rocks.map(function (rock)
        {
            return kometmap.encode(rock)
        }),hand:this.hand.map(function (card)
        {
            return `${kometcards.encode(card)} ${card.count}`
        }),offers:this.offers.map(function (offer)
        {
            return [offer.from].concat(offer.cards.map(function (card)
            {
                return kometcards.encode(card)
            }))
        }),tiles:Object.values(this.tiles).map(function (tile)
        {
            return `${tile.x} ${tile.y} ${tile.turn} ${kometcards.encode(tile)} ${(tile.paid ? 1 : 0)}`
        })})
    }

    komet.prototype["resume"] = function ()
    {
        var card, edges, game, hand, i, kind, level, offers, old, paid, text, tile, tiles, turn, x, y, _119_54_, _127_34_, _97_28_, _98_30_

        game = ked.session.get(komet.SAVE)
        if (_k_.empty((game != null ? game.tiles : undefined)))
        {
            return false
        }
        hand = (((_97_28_=game.hand) != null ? _97_28_ : [])).map(function (code)
        {
            return kometcards.decode(code)
        })
        offers = (((_98_30_=game.offers) != null ? _98_30_ : [])).map(function (codes)
        {
            return {from:codes[0],cards:codes.slice(1).map(function (code)
            {
                return kometcards.decode(code)
            })}
        })
        tiles = {}
        old = []
        var list = _k_.list(game.tiles)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            text = list[_a_]
            ;[x,y,turn,kind,edges,level,paid] = text.split(' ')
            card = kometcards.decode(`${kind} ${edges} ${level}`)
            if (!card)
            {
                return false
            }
            tile = this.tileFor(card,parseInt(turn),parseInt(x),parseInt(y))
            tile.paid = paid === '1'
            if (!paid)
            {
                old.push(tile)
            }
            tiles[`${x} ${y}`] = tile
        }
        if (!tiles['0 0'])
        {
            return false
        }
        if (!hand.every(function (card)
            {
                return card
            }))
        {
            return false
        }
        if (!offers.every(function (offer)
            {
                return offer.cards.every(function (card)
                {
                    return card
                })
            }))
        {
            return false
        }
        this.tiles = tiles
        this.offers = offers
        this.hand = []
        var list1 = _k_.list(hand)
        for (i = 0; i < list1.length; i++)
        {
            card = list1[i]
            this.take(card,parseInt(((_119_54_=game.hand[i].split(' ')[3]) != null ? _119_54_ : 1)))
        }
        this.seed = game.seed
        this.pick = _k_.clamp(0,_k_.max(0,this.hand.length - 1),game.pick)
        this.turn = game.turn
        this.hover = null
        this.rocks = (game.rocks ? game.rocks.map(function (code)
        {
            return kometmap.decode(code)
        }) : [kometmap.first(this.seed)])
        ;[this.camX,this.camY] = ((_127_34_=game.view) != null ? _127_34_ : [0,0])
        this.crowd = new kometcrowd(true)
        while (kometflow.step(this.tiles))
        {
            continue
        }
        var list2 = _k_.list(old)
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            tile = list2[_c_]
            tile.paid = kometflow.isAwake(tile)
        }
        this.earn()
        this.count()
        return true
    }

    komet.prototype["newGame"] = function ()
    {
        var code

        this.tiles = {}
        this.offers = []
        this.hand = []
        var list = _k_.list(kometcards.START)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            code = list[_a_]
            this.take(kometcards.decode(code))
        }
        this.pick = 0
        this.turn = 0
        this.hover = null
        this.seed = util.randInt(1000)
        this.rocks = [kometmap.first(this.seed)]
        this.camX = 0
        this.camY = 0
        this.seek = null
        this.news = null
        this.tiles['0 0'] = this.tileFor(kometcards.decode('hub hhhh 1'),0,0,0)
        this.crowd = new kometcrowd
        this.count()
        this.save()
        return this.flow()
    }

    komet.prototype["count"] = function ()
    {
        this.crew = kometflow.population(this.tiles)
        while (this.crew >= kometmap.goal(this.rocks.length))
        {
            this.discover()
        }
        if (this.crew <= this.best)
        {
            return
        }
        this.best = this.crew
        return this.save()
    }

    komet.prototype["discover"] = function ()
    {
        var rock

        rock = kometmap.next(this.rocks,this.tiles)
        this.rocks.push(rock)
        this.seek = rock
        this.news = kometmap.side(rock)
        return this.save()
    }

    komet.prototype["flow"] = function ()
    {
        clearTimeout(this.pulse)
        this.over = false
        return this.pulse = setTimeout(this.onPulse,komet.BEAT)
    }

    komet.prototype["onPulse"] = function ()
    {
        if (!this.active)
        {
            return
        }
        this.pulse = null
        if (kometflow.step(this.tiles))
        {
            this.earn()
            this.count()
            this.flow()
        }
        else
        {
            this.check()
        }
        this.point()
        return post.emit('redraw')
    }

    komet.prototype["earn"] = function ()
    {
        var key, offer, tile

        for (key in this.tiles)
        {
            tile = this.tiles[key]
            if (tile.paid || !kometflow.isAwake(tile))
            {
                continue
            }
            tile.paid = true
            offer = kometcards.offer(tile.kind)
            if (offer)
            {
                this.offers.push(offer)
            }
        }
        return this.save()
    }

    komet.prototype["check"] = function ()
    {
        if (this.pulse || !this.size)
        {
            return
        }
        return this.over = _k_.empty((this.offers)) && !(this.canEarn() && this.hand.some((function (card)
        {
            return !_k_.empty(this.spots(card))
        }).bind(this)))
    }

    komet.prototype["canEarn"] = function ()
    {
        return this.hasModules() || Object.values(this.tiles).some(function (tile)
        {
            return !kometflow.isAwake(tile)
        })
    }

    komet.prototype["hasModules"] = function ()
    {
        return this.hand.some(function (card)
        {
            return card.kind !== 'line'
        })
    }

    komet.prototype["fits"] = function (card, turn, x, y)
    {
        if (this.tiles[`${x} ${y}`])
        {
            return false
        }
        if (card.where === ((kometmap.isRock(this.rocks,x,y) ? 'space' : 'rock')))
        {
            return false
        }
        return kometflow.fits(this.tiles,{kind:card.kind,edges:card.edges,turn:turn,x:x,y:y})
    }

    komet.prototype["turnAt"] = function (card, x, y)
    {
        var i, turn

        for (i = 0; i <= 3; i++)
        {
            turn = (this.turn + i) % 4
            if (this.fits(card,turn,x,y))
            {
                return turn
            }
        }
        return null
    }

    komet.prototype["spots"] = function (card)
    {
        var dx, dy, key, list, seen, tile, x, y

        seen = {}
        list = []
        for (key in this.tiles)
        {
            tile = this.tiles[key]
            var list1 = _k_.list(kometiles.DIRS)
            for (var _a_ = 0; _a_ < list1.length; _a_++)
            {
                dx = list1[_a_][0]
                dy = list1[_a_][1]
                x = tile.x + dx
                y = tile.y + dy
                if (seen[`${x} ${y}`])
                {
                    continue
                }
                seen[`${x} ${y}`] = true
                if ((this.turnAt(card,x,y) != null))
                {
                    list.push([x,y])
                }
            }
        }
        return list
    }

    komet.prototype["take"] = function (card, count = 1)
    {
        var code, same

        code = kometcards.encode(card)
        same = this.hand.find(function (other)
        {
            return kometcards.encode(other) === code
        })
        if (same)
        {
            same.count += count
            return same
        }
        card.count = count
        this.hand.push(card)
        this.hand.sort(function (a, b)
        {
            return kometcards.rank(a) - kometcards.rank(b)
        })
        return card
    }

    komet.prototype["accept"] = function (index)
    {
        var card, line, mine

        card = (this.offers[0] != null ? this.offers[0].cards[index] : undefined)
        if (!card)
        {
            return
        }
        this.offers.shift()
        mine = this.take(card)
        var list = _k_.list(kometcards.extras(card))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            line = list[_a_]
            this.take(line)
        }
        this.pick = this.hand.indexOf(mine)
        this.turn = 0
        this.save()
        return this.check()
    }

    komet.prototype["card"] = function ()
    {
        return (_k_.empty((this.offers)) ? this.hand[this.pick] : null)
    }

    komet.prototype["build"] = function (x, y)
    {
        var card, turn

        card = this.card()
        turn = (card ? this.turnAt(card,x,y) : null)
        if (!(turn != null))
        {
            return false
        }
        this.tiles[`${x} ${y}`] = this.tileFor(card,turn,x,y)
        this.news = null
        card.count -= 1
        if (card.count < 1)
        {
            this.hand.splice(this.pick,1)
        }
        this.pick = _k_.clamp(0,_k_.max(0,this.hand.length - 1),this.pick)
        this.turn = 0
        this.save()
        this.flow()
        return true
    }

    komet.prototype["tileFor"] = function (card, turn, x, y)
    {
        return {kind:card.kind,name:card.name,edges:card.edges,level:card.level,turn:turn,x:x,y:y,has:{},paid:false}
    }

    komet.prototype["grow"] = function ()
    {
        var index, order, spots, x, y

        if (!_k_.empty(this.offers))
        {
            return this.accept(util.randInt(2))
        }
        order = (function() { var r = []; for (var i = 0; i < this.hand.length; i++){ r.push(i); } return r; }).apply(this).sort(function ()
        {
            return Math.random() - 0.5
        })
        var list = _k_.list(order)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            index = list[_a_]
            spots = this.spots(this.hand[index])
            if (_k_.empty(spots))
            {
                continue
            }
            this.pick = index
            this.turn = util.randInt(4)
            spots.sort(function (a, b)
            {
                return Math.hypot(a[0],a[1]) - Math.hypot(b[0],b[1])
            })
            ;[x,y] = spots[Math.floor(Math.random() ** 2 * spots.length)]
            return this.build(x,y)
        }
    }

    komet.prototype["onKey"] = function (key)
    {
        if (!this.active)
        {
            return false
        }
        if (this.view !== 'game')
        {
            return this.onViewKey(key)
        }
        switch (key)
        {
            case 'esc':
                this.quit()
                break
            case 'i':
                this.view = 'index'
                break
            case 'r':
            case 'right':
            case 'space':
                this.rotate(1)
                break
            case 'left':
                this.rotate(3)
                break
            case 'a':
                this.grow()
                break
            case 'n':
                this.newGame()
                break
            case 'c':
                this.look(0,0)
                break
            case 'shift+left':
                this.look(this.camX - 1,this.camY)
                break
            case 'shift+right':
                this.look(this.camX + 1,this.camY)
                break
            case 'shift+up':
                this.look(this.camX,this.camY - 1)
                break
            case 'shift+down':
                this.look(this.camX,this.camY + 1)
                break
        }

        if (/^[1-9]$/.test(key))
        {
            this.choose(parseInt(key) - 1)
        }
        this.point()
        post.emit('redraw')
        return true
    }

    komet.prototype["onViewKey"] = function (key)
    {
        var step

        step = {right:1,down:1,pagedown:1,left:-1,up:-1,pageup:-1}[key]
        switch (key)
        {
            case 'esc':
                this.quit()
                break
            case 'space':
            case 'return':
            case 'i':
                this.view = 'game'
                break
        }

        if (step)
        {
            this.page += step
        }
        this.point()
        post.emit('redraw')
        return true
    }

    komet.prototype["rotate"] = function (step)
    {
        var card, i, x, y, _351_23_

        card = this.card()
        if (!card)
        {
            return
        }
        ;[x,y] = ((_351_23_=this.hover) != null ? _351_23_ : [0,0])
        for (i = 1; i <= 4; i++)
        {
            this.turn = (this.turn + step) % 4
            if (!this.hover || this.fits(card,this.turn,x,y))
            {
                break
            }
        }
        return this.save()
    }

    komet.prototype["choose"] = function (index)
    {
        if (!_k_.empty(this.offers))
        {
            return this.accept(index)
        }
        if (index >= this.hand.length)
        {
            return
        }
        this.pick = index
        this.turn = 0
        return this.save()
    }

    komet.prototype["mouseItems"] = function ()
    {
        return (this.active ? [this] : [])
    }

    komet.prototype["onMouse"] = function (event)
    {
        var drag, index, px, py

        drag = this.drag
        if (event.type !== 'drag')
        {
            this.drag = null
        }
        if (event.handled || !this.size || !this.state.cells.isInsideEvent(event))
        {
            return this.leave()
        }
        this.mouse = event.pixel
        if (this.view !== 'game')
        {
            if (event.type === 'press')
            {
                post.emit('focus',this.state.owner())
            }
            if (event.type !== 'drag')
            {
                this.point()
            }
            return {redraw:true}
        }
        ;[px,py] = event.pixel
        this.aim()
        switch (event.type)
        {
            case 'press':
                post.emit('focus',this.state.owner())
                index = this.cardAt(px,py)
                if ((index != null))
                {
                    this.choose(index)
                }
                else if (event.button === 'right')
                {
                    this.rotate(1)
                }
                else if (!this.slotAt(px,py))
                {
                    this.drag = {x:px,y:py,camX:this.camX,camY:this.camY,moved:false}
                }
                break
            case 'drag':
                if (this.drag)
                {
                    this.pull(px,py)
                }
                break
            case 'release':
                if (drag && !drag.moved && this.hover)
                {
                    this.build(this.hover[0],this.hover[1])
                }
                if ((drag != null ? drag.moved : undefined))
                {
                    this.save()
                }
                break
        }

        if (event.type !== 'drag')
        {
            this.point()
        }
        return {redraw:true}
    }

    komet.prototype["aim"] = function ()
    {
        if (!this.mouse || (this.drag != null ? this.drag.moved : undefined) || this.slotAt(this.mouse[0],this.mouse[1]))
        {
            return this.hover = null
        }
        return this.hover = [Math.round((this.mouse[0] - this.midX) / this.size),Math.round((this.mouse[1] - this.midY) / this.size)]
    }

    komet.prototype["pull"] = function (px, py)
    {
        var dx, dy

        dx = px - this.drag.x
        dy = py - this.drag.y
        if (!this.drag.moved)
        {
            if (Math.hypot(dx,dy) < komet.SLACK)
            {
                return
            }
            this.drag.moved = true
            this.hover = null
            this.point()
        }
        return this.look(this.drag.camX - (dx / this.size),this.drag.camY - (dy / this.size))
    }

    komet.prototype["look"] = function (x, y)
    {
        var bottom, left, right, top

        this.seek = null
        ;[left,top,right,bottom] = kometmap.bounds(this.rocks,this.tiles)
        this.camX = _k_.clamp(left,right,x)
        return this.camY = _k_.clamp(top,bottom,y)
    }

    komet.prototype["leave"] = function ()
    {
        if (this.hover)
        {
            post.emit('redraw')
        }
        this.hover = null
        return this.mouse = null
    }

    komet.prototype["point"] = function ()
    {
        if (!this.active || !this.mouse)
        {
            return
        }
        if ((this.drag != null ? this.drag.moved : undefined))
        {
            return post.emit('pointer','grabbing')
        }
        return post.emit('pointer',((this.isTarget() ? 'pointer' : 'default')))
    }

    komet.prototype["isTarget"] = function ()
    {
        if (this.view !== 'game')
        {
            return false
        }
        if ((this.cardAt(this.mouse[0],this.mouse[1]) != null))
        {
            return true
        }
        if (!this.hover || !this.card())
        {
            return false
        }
        return (this.turnAt(this.card(),this.hover[0],this.hover[1]) != null)
    }

    komet.prototype["cardAt"] = function (px, py)
    {
        var slot

        slot = this.slotAt(px,py)
        if (!slot || (!_k_.empty((this.offers)) && !slot.offer))
        {
            return null
        }
        return slot.index
    }

    komet.prototype["slotAt"] = function (px, py)
    {
        return this.slots().find(function (slot)
        {
            return _k_.max(Math.abs(px - slot.x),Math.abs(py - slot.y)) <= slot.size / 2
        })
    }

    komet.prototype["onWheel"] = function (event)
    {
        var dx, dy

        if (!this.size || !this.state.cells.isInsideEvent(event))
        {
            return
        }
        if (this.view === 'game' && ([dx,dy] = komet.WHEEL[event.dir]))
        {
            this.look(this.camX + dx,this.camY + dy)
        }
        return {redraw:true}
    }

    komet.prototype["measure"] = function ()
    {
        var ch, cols, cw, high, label, rows, wide, x, y, _475_14_

        ;({x, y, cols, rows} = this.state.cells)
        ;[cw,ch] = this.term.cellsz
        label = (rows < komet.LABEL ? 0 : 2)
        wide = cols * cw / (2 * komet.REACH + 1.1)
        high = (rows - label - 1) * ch / (2 * komet.REACH + 2.3)
        this.cols = cols
        this.rows = rows
        this.ideal = _k_.max(4,Math.floor(_k_.min(wide,high)))
        this.size = ((_475_14_=this.size) != null ? _475_14_ : this.ideal)
        this.wide = Math.round(this.size * 1.2)
        this.table = (y + rows - Math.ceil(this.wide / ch) - label) * ch
        this.area = {left:x * cw,top:y * ch,right:(x + cols) * cw,bottom:(y + rows) * ch}
        this.homeX = Math.round((x + cols / 2) * cw)
        this.homeY = Math.round((y * ch + this.table) / 2)
        this.sky = this.paintSky()
        clearTimeout(this.settle)
        if (this.ideal !== this.size)
        {
            this.settle = setTimeout(this.onSettle,komet.CALM)
        }
        this.locate()
        return this.check()
    }

    komet.prototype["onSettle"] = function ()
    {
        if (!this.active)
        {
            return
        }
        this.size = null
        return post.emit('redraw')
    }

    komet.prototype["locate"] = function ()
    {
        this.midX = Math.round(this.homeX - this.camX * this.size)
        this.midY = Math.round(this.homeY - this.camY * this.size)
        return this.aim()
    }

    komet.prototype["paintSky"] = function ()
    {
        var ch, cw, sky, teal, u, violet, x, y

        ;[cw,ch] = this.term.cellsz
        sky = []
        for (y = 0; y < this.rows; y++)
        {
            for (x = 0; x < this.cols; x++)
            {
                u = x * cw / ch
                violet = _k_.max(0,sprite.grain(u / 15 + 3,y / 15,this.seed) - 0.42)
                teal = _k_.max(0,sprite.grain(u / 19 + 40,y / 19,this.seed + 9) - 0.46)
                sky.push([8 + 34 * violet + 4 * teal,8 + 10 * violet + 30 * teal,18 + 56 * violet + 42 * teal].map(function (v)
                {
                    return Math.round(v)
                }))
            }
        }
        return sky
    }

    komet.prototype["slots"] = function ()
    {
        var count, hand, left, offered, place, size, space, units, y, _515_36_

        offered = ((_515_36_=(this.offers[0] != null ? this.offers[0].cards : undefined)) != null ? _515_36_ : [])
        space = ((!_k_.empty((offered)) && !_k_.empty((this.hand))) ? 0.6 : 0)
        count = this.hand.length + offered.length
        units = count * 7 / 6 - 1 / 6 + space
        size = this.wide
        while (size > 5 && size * units > (this.cols - 2) * this.term.cellsz[0])
        {
            size = Math.floor(size * 0.85)
        }
        left = this.homeX - units * size / 2 + size / 2
        y = this.table + this.wide / 2
        place = function (card, index, at, offer)
        {
            return {card:card,index:index,offer:offer,size:size,y:y,x:Math.round(left + at * size)}
        }
        hand = this.hand.map(function (card, i)
        {
            return place(card,i,i * 7 / 6,false)
        })
        return hand.concat(offered.map((function (card, i)
        {
            return place(card,i,(this.hand.length + i) * 7 / 6 + space,true)
        }).bind(this)))
    }

    komet.prototype["overDraw"] = function ()
    {
        var cols, rows

        if (!this.active)
        {
            return
        }
        if (!this.stage.isReady())
        {
            return this.quit()
        }
        ;({cols, rows} = this.state.cells)
        if (cols < 1 || rows < 1)
        {
            return
        }
        if (!this.size || cols !== this.cols || rows !== this.rows || this.drawn !== this.seed)
        {
            this.drawn = this.seed
            this.measure()
        }
        return this.paint()
    }

    komet.prototype["paint"] = function ()
    {
        var cells, moving, x, y, _570_16_

        cells = this.state.cells
        cells.erase_scaled(0,0,this.cols - 1,this.rows - 1)
        for (y = 0; y < this.rows; y++)
        {
            for (x = 0; x < this.cols; x++)
            {
                cells.set(x,y,' ',null,this.sky[y * this.cols + x])
                cells.set_attr(x,y,null,null)
            }
        }
        post.emit('screen.erased',[cells.x,cells.y,cells.x + this.cols,cells.y + this.rows])
        this.editor().cursorIds = {}
        this.stage.clear()
        if (this.view === 'index')
        {
            return this.paintIndex(cells)
        }
        this.locate()
        this.paintStars(cells)
        this.paintRocks()
        this.paintStation()
        this.paintHover()
        this.paintCrowd()
        this.paintCount(cells)
        this.paintInfo(cells)
        this.paintHand(cells)
        moving = this.seek || this.rocks.some(function (rock)
        {
            return rock.off > 0
        })
        if (moving || !_k_.empty(this.crowd.floaters))
        {
            return this.ticker = ((_570_16_=this.ticker) != null ? _570_16_ : setTimeout(this.onTick,((moving ? komet.GLIDE : komet.TICK))))
        }
    }

    komet.prototype["onTick"] = function ()
    {
        var now, rock

        this.ticker = null
        if (!this.active || !this.size || this.view !== 'game')
        {
            return
        }
        var list = _k_.list(this.rocks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rock = list[_a_]
            if (!rock.off)
            {
                continue
            }
            kometmap.drift(rock)
            if (!rock.off)
            {
                this.check()
            }
        }
        if (this.seek)
        {
            this.glide()
        }
        now = Date.now()
        if (!this.stepped || now - this.stepped > komet.TICK * 0.9)
        {
            this.stepped = now
            this.crowd.step()
        }
        return post.emit('redraw')
    }

    komet.prototype["glide"] = function ()
    {
        var dx, dy, roomX, roomY

        roomX = _k_.max(0,(this.area.right - this.area.left) / (2 * this.size) - 3)
        roomY = _k_.max(0,(this.table - this.area.top) / (2 * this.size) - 3)
        dx = _k_.clamp(this.seek.x - roomX,this.seek.x + roomX,this.camX) - this.camX
        dy = _k_.clamp(this.seek.y - roomY,this.seek.y + roomY,this.camY) - this.camY
        this.camX += dx * 0.08
        this.camY += dy * 0.08
        if (_k_.max(Math.abs(dx),Math.abs(dy)) < 0.02)
        {
            return this.seek = null
        }
    }

    komet.prototype["paintRocks"] = function ()
    {
        var rock, x, y

        var list = _k_.list(this.rocks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rock = list[_a_]
            ;[x,y] = kometmap.place(rock)
            this.put('asteroid',[Math.round(this.size * komet.ROCK),komet.ROCK,rock.seed,rock.shape],this.midX + x * this.size,this.midY + y * this.size,-19)
        }
    }

    komet.prototype["paintCrowd"] = function ()
    {
        var one

        this.crowd.follow(this.tiles)
        var list = _k_.list(this.crowd.floaters)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            one = list[_a_]
            this.put('float',[Math.round(this.size * 0.45),this.crowd.frame(one)],this.midX + one.x * this.size,this.midY + one.y * this.size,-13)
        }
    }

    komet.prototype["paintCount"] = function (cells)
    {
        var ch, cw, tx

        if (this.rows < komet.LABEL)
        {
            return
        }
        ;[cw,ch] = this.term.cellsz
        this.put('stand',[2 * ch],(cells.x + 2) * cw + ch,(cells.y + 2) * ch,-4)
        tx = this.text(cells,3 + Math.ceil(2 * ch / cw),1,`${this.crew}`,komet.WHITE,2)
        return this.text(cells,tx + 1,2,`best ${this.best}   next asteroid at ${kometmap.goal(this.rocks.length)}`,komet.GRAY)
    }

    komet.prototype["put"] = function (kind, args, x, y, z)
    {
        var half, img

        half = args[0] * 0.65
        if (x + half < this.area.left || x - half > this.area.right)
        {
            return
        }
        if (y + half < this.area.top || y - half > this.area.bottom)
        {
            return
        }
        img = kometiles.get(this.term,kind,args)
        return this.stage.clip(img,Math.round(x - img.w / 2),Math.round(y - img.h / 2),z,this.area)
    }

    komet.prototype["paintStars"] = function (cells)
    {
        var ch, color, cw, deep, i, size, wrap, x, y

        ;[cw,ch] = this.term.cellsz
        wrap = function (v, size)
        {
            return ((v % size) + size) % size
        }
        for (i = 0; i < Math.ceil(komet.STARS * _k_.min(1,this.cols * this.rows / 7000)); i++)
        {
            size = 3 + Math.floor(9 * sprite.hash(i,3,this.seed) ** 5)
            color = [[255,255,255],[170,200,255],[255,214,170]][Math.floor(3 * sprite.hash(i,4,this.seed))]
            deep = this.size * (0.06 + 0.012 * size)
            x = this.area.left + wrap(sprite.hash(i,1,this.seed) * this.cols * cw - this.camX * deep,this.cols * cw)
            y = this.area.top + wrap(sprite.hash(i,2,this.seed) * this.rows * ch - this.camY * deep,this.rows * ch)
            this.put('star',[size,color],x,y,-20)
        }
    }

    komet.prototype["paintTile"] = function (tile, x, y, z)
    {
        return this.put('tile',[this.size,tile.kind,tile.edges,tile.turn,tile.level,kometflow.isAwake(tile),kometflow.lights(tile),kometflow.links(this.tiles,tile)],x,y,z)
    }

    komet.prototype["paintStation"] = function ()
    {
        var key, tile

        for (key in this.tiles)
        {
            tile = this.tiles[key]
            this.paintTile(tile,this.midX + tile.x * this.size,this.midY + tile.y * this.size,(((_k_.in(tile.kind,kometlooks.LARGE)) ? -17 : -18)))
        }
    }

    komet.prototype["paintHover"] = function ()
    {
        var card, px, py, tile, turn, x, y

        card = this.card()
        if (!card)
        {
            return
        }
        var list = _k_.list(this.spots(card))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            x = list[_a_][0]
            y = list[_a_][1]
            this.put('frame',[this.size,komet.HINT],this.midX + x * this.size,this.midY + y * this.size,-16)
        }
        if (!this.hover)
        {
            return
        }
        ;[x,y] = this.hover
        if (this.tiles[`${x} ${y}`])
        {
            return
        }
        turn = this.turnAt(card,x,y)
        px = this.midX + x * this.size
        py = this.midY + y * this.size
        if ((turn != null))
        {
            tile = this.tileFor(card,turn,x,y)
            tile.has = kometflow.arriving(this.tiles,tile)
            this.paintTile(tile,px,py,-15)
        }
        return this.put('frame',[this.size,(((turn != null) ? komet.GOOD : komet.BAD))],px,py,-14)
    }

    komet.prototype["paintInfo"] = function (cells)
    {
        var good, goods, missing, tile, tx, word

        if (this.rows < komet.LABEL)
        {
            return
        }
        tile = (this.hover ? this.tiles[`${this.hover[0]} ${this.hover[1]}`] : null)
        if (this.cols >= 40)
        {
            this.text(cells,this.cols - 9,1,'i index',komet.GRAY)
        }
        if (this.news)
        {
            this.text(cells,2,5,`a new asteroid drifts in from the ${this.news}`,komet.WHITE)
        }
        if (!tile)
        {
            return this.paintNews(cells)
        }
        missing = kometflow.missing(tile)
        if (tile.kind === 'line')
        {
            goods = Object.keys(tile.has)
            word = (_k_.empty((goods)) ? 'is empty' : 'carries')
        }
        else if (!_k_.empty(missing))
        {
            goods = missing
            word = 'waits for'
        }
        else if (tile.kind === 'hab')
        {
            goods = []
            word = `is home to ${kometflow.inhabitants(this.tiles,tile)}`
        }
        else
        {
            goods = kometflow.gives(tile)
            word = 'gives'
        }
        tx = 1 + this.text(cells,2,4,tile.name,komet.WHITE)
        tx = 1 + this.text(cells,tx,4,word,komet.GRAY)
        var list = _k_.list(goods)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            good = list[_a_]
            tx = 1 + this.text(cells,tx,4,good,kometcards.GOODS[good])
        }
    }

    komet.prototype["paintNews"] = function (cells)
    {
        var tx

        if (!_k_.empty(this.offers))
        {
            tx = 1 + this.text(cells,2,4,kometcards.module(this.offers[0].from).name,komet.WHITE)
            return this.text(cells,tx,4,'is awake, choose a card',komet.GRAY)
        }
        else if (this.over)
        {
            tx = 1 + this.text(cells,2,4,'station complete',komet.WHITE)
            return this.text(cells,tx,4,'press n to start a new one',komet.GRAY)
        }
        else if (!this.pulse && !this.hasModules())
        {
            tx = 1 + this.text(cells,2,4,'no modules left',komet.WHITE)
            return this.text(cells,tx,4,'wake a sleeping one to earn more',komet.GRAY)
        }
    }

    komet.prototype["paintHand"] = function (cells)
    {
        var a, b, ch, cw, lit, offers, slot, slots, tx, ty

        ;[cw,ch] = this.term.cellsz
        slots = this.slots()
        offers = slots.filter(function (slot)
        {
            return slot.offer
        })
        var list = _k_.list(slots)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            slot = list[_a_]
            lit = (_k_.empty((offers)) ? slot.index === this.pick : slot.offer)
            this.paintCard(slot,((lit && !slot.offer ? this.turn : 0)),lit)
            if (lit && !slot.offer)
            {
                this.paintName(cells,slot.x,slot.card.name)
            }
            if (!(slot.card.count > 1) || slot.offer)
            {
                continue
            }
            tx = Math.floor((slot.x + slot.size * 0.42) / cw) - cells.x - 1
            ty = Math.floor((slot.y + slot.size * 0.42) / ch) - cells.y
            this.text(cells,tx,ty,`×${slot.card.count}`,komet.WHITE)
        }
        if (_k_.empty(offers))
        {
            return
        }
        ;[a,b] = offers
        return this.paintName(cells,(a.x + b.x) / 2,`${a.card.name} or ${b.card.name}`)
    }

    komet.prototype["paintName"] = function (cells, x, name)
    {
        var ch, cw

        ;[cw,ch] = this.term.cellsz
        return this.text(cells,Math.round(x / cw - name.length / 2) - cells.x,Math.ceil((this.table + this.wide) / ch) - cells.y,name,komet.WHITE)
    }

    komet.prototype["paintCard"] = function (slot, turn, lit)
    {
        var card, inner, size, x, y

        ;({card, x, y, size} = slot)
        inner = (size === this.wide ? this.size : Math.round(size / 1.2))
        this.put('card',[size,lit],x,y,-6)
        if (card.where === 'rock')
        {
            this.put('ground',[inner,1],x,y,-5)
        }
        return this.put('tile',[inner,card.kind,card.edges,turn,card.level],x,y,-4)
    }

    komet.prototype["text"] = function (cells, x, y, text, fg, scale = 1)
    {
        var char

        var list = _k_.list(text)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            char = list[_a_]
            if (x < 0 || x + scale > this.cols || y + scale > this.rows)
            {
                return x
            }
            x += cells.add_scaled(x,y,char,fg,this.sky[y * this.cols + x],scale,null,'b')
        }
        return x
    }

    komet.prototype["paintIndex"] = function (cells)
    {
        var across, bh, bw, down, first, hint, i, left, line, module, pages, x

        ;[bw,bh] = komet.BLOCK
        bw = _k_.min(bw,this.cols)
        across = _k_.clamp(1,3,Math.floor(this.cols / bw))
        down = _k_.max(1,Math.floor((this.rows - 3) / bh))
        pages = Math.ceil(kometcards.MODULES.length / (across * down))
        this.page = _k_.clamp(0,pages - 1,this.page)
        left = Math.floor((this.cols - across * bw) / 2)
        this.text(cells,left + 1,0,'komet',komet.WHITE,2)
        if (across > 1)
        {
            x = left + 14
            var list = _k_.list(kometcards.LINES)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                line = list[_a_]
                x = 3 + this.text(cells,x,1,`━ ${line[0]}`,kometcards.GOODS[line[1]])
            }
        }
        hint = (pages > 1 ? `page ${this.page + 1}/${pages}   space plays` : 'space plays')
        this.text(cells,left + across * bw - hint.length - 2,1,hint,komet.GRAY)
        first = this.page * across * down
        var list1 = _k_.list(kometcards.MODULES.slice(first, first + across * down))
        for (i = 0; i < list1.length; i++)
        {
            module = list1[i]
            this.paintModule(cells,module,left + (i % across) * bw,3 + Math.floor(i / across) * bh)
        }
    }

    komet.prototype["paintModule"] = function (cells, module, x, y)
    {
        var a, b, ch, cw, earns, edges, good, goods, i, px, py, size, step, tx, word

        ;[cw,ch] = this.term.cellsz
        size = 5 * ch
        step = Math.ceil(size / cw) + 1
        var list = _k_.list(module.cards)
        for (i = 0; i < list.length; i++)
        {
            edges = list[i]
            px = (cells.x + x + 1 + i * step) * cw + size / 2
            py = (cells.y + y) * ch + size / 2
            if (module.where === 'rock')
            {
                this.put('ground',[size,1],px,py,-5)
            }
            this.put('tile',[size,module.kind,edges,0],px,py,-4)
        }
        if (module.cards.length > 1)
        {
            tx = this.text(cells,x + 1,y + 5,module.name,module.color)
            return this.text(cells,tx + 1,y + 5,module.text,komet.WHITE)
        }
        x += step + 2
        this.text(cells,x,y,module.name,module.color)
        this.text(cells,x,y + 1,module.text,komet.WHITE)
        var list1 = [['needs',module.needs],['gives',module.gives]]
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            word = list1[_b_][0]
            goods = list1[_b_][1]
            if (_k_.empty(goods))
            {
                continue
            }
            tx = 1 + this.text(cells,x,y + 2,word,komet.GRAY)
            var list2 = _k_.list(goods)
            for (var _c_ = 0; _c_ < list2.length; _c_++)
            {
                good = list2[_c_]
                tx = 1 + this.text(cells,tx,y + 2,good,kometcards.GOODS[good])
            }
            y += 1
        }
        this.text(cells,x,y + 2,komet.PLACE[module.where],komet.GRAY)
        earns = kometcards.earns(module.kind)
        if (_k_.empty(earns))
        {
            return
        }
        tx = 1 + this.text(cells,x,y + 3,'earns',komet.GRAY)
        if (earns.length > 2)
        {
            return this.text(cells,tx,y + 3,'any module',komet.WHITE)
        }
        ;[a,b] = earns.map(function (kind)
        {
            return kometcards.module(kind)
        })
        tx = 1 + this.text(cells,tx,y + 3,a.name,a.color)
        tx = 1 + this.text(cells,tx,y + 3,'or',komet.GRAY)
        return this.text(cells,tx,y + 3,b.name,b.color)
    }

    return komet
})()

export default komet;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9rb21ldC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFRO0lBQUs7O09BQ0wsaUJBQVY7T0FBcUIsaUJBQXJCO09BQWdDLGdCQUFoQztPQUEwQyxlQUExQzs7T0FDVSxnQkFBQTtPQUFVLGlCQUFBO09BQVcsYUFBQTtPQUFPLFlBQUE7O09BQzVCLGFBQUE7T0FBTyxXQUFBOzs7QUFFM0IsU0FBRDs7SUFFSSxPQUFDLFVBQU87SUFDUixPQUFDLFVBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFVBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFVBQU87SUFDUixPQUFDLFVBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFVBQVEsSUFBSSxJQUFJO0lBQ2pCLE9BQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsT0FBQyxTQUFRLElBQUksR0FBRztJQUNoQixPQUFDLFVBQVEsSUFBSSxJQUFJO0lBRWpCLE9BQUMsV0FBUSxJQUFJLElBQUk7SUFDakIsT0FBQyxXQUFRLElBQUksRUFBRSxPQUFPLE1BQU0sRUFBRSxNQUFNLE1BQU0sTUFBTSxHQUFHLE9BQU8sS0FBSztJQUMvRCxPQUFDLFdBQVEsR0FBRztJQUNaLE9BQUMsV0FBUSxLQUFLLGNBQWMsTUFBTSxXQUFXLElBQUk7YUFFakQsT0FBSTs7UUFBRDs7Ozs7UUFFQyxLQUFDLE9BQVM7UUFDVixLQUFDLFNBQVM7OztxQkFFZDs7OztRQUVJLEtBQUMsT0FBUyxLQUFDLE1BQU0sTUFBTSxPQUFPO1FBQzlCLEtBQUMsWUFBYSxNQUFNLEtBQUM7UUFDckIsS0FBQyxTQUFTO1FBQ1YsS0FBQyxPQUFTO1FBQ1YsS0FBQyxRQUFTO1FBQ1YsS0FBQyxPQUFTO1FBQ1YsS0FBQyxPQUFTO1FBQ1YsS0FBQyxPQUFTO1FBQ1YsS0FBQyxPQUFTO1FBQ1YsS0FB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
