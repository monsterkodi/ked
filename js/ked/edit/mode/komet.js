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
        var _44_56_

        this.term = this.state.cells.screen.t
        this.stage = new stage(this.term)
        this.active = true
        this.size = null
        this.mouse = null
        this.drag = null
        this.seek = null
        this.view = 'game'
        this.page = 0
        this.best = ((_44_56_=ked.session.get(`${komet.SAVE}▸best`)) != null ? _44_56_ : 0)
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
            return `${tile.x} ${tile.y} ${tile.turn} ${kometcards.encode(tile)} ${(tile.paid ? 1 : 0)} ${(tile.fed ? 1 : 0)}`
        })})
    }

    komet.prototype["resume"] = function ()
    {
        var card, edges, fed, game, hand, i, kind, level, offers, old, paid, text, tile, tiles, turn, x, y, _119_54_, _127_34_, _96_28_, _97_30_

        game = ked.session.get(komet.SAVE)
        if (_k_.empty((game != null ? game.tiles : undefined)))
        {
            return false
        }
        hand = (((_96_28_=game.hand) != null ? _96_28_ : [])).map(function (code)
        {
            return kometcards.decode(code)
        })
        offers = (((_97_30_=game.offers) != null ? _97_30_ : [])).map(function (codes)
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
            ;[x,y,turn,kind,edges,level,paid,fed] = text.split(' ')
            card = kometcards.decode(`${kind} ${edges} ${level}`)
            if (!card)
            {
                return false
            }
            tile = this.tileFor(card,parseInt(turn),parseInt(x),parseInt(y))
            tile.paid = paid === '1'
            tile.fed = fed === '1'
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
            return !tile.paid && !kometflow.isAwake(tile)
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
        return {kind:card.kind,name:card.name,edges:card.edges,level:card.level,turn:turn,x:x,y:y,has:{},paid:false,fed:false}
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
        var card, fixed, i, x, y, _348_23_

        card = this.card()
        if (!card)
        {
            return
        }
        ;[x,y] = ((_348_23_=this.hover) != null ? _348_23_ : [0,0])
        fixed = this.hover && (this.turnAt(card,x,y) != null)
        this.turn = this.facing(card)
        for (i = 1; i <= 4; i++)
        {
            this.turn = (this.turn + step) % 4
            if (!fixed || this.fits(card,this.turn,x,y))
            {
                break
            }
        }
        return this.save()
    }

    komet.prototype["facing"] = function (card)
    {
        var _360_42_

        if (!this.hover)
        {
            return this.turn
        }
        return ((_360_42_=this.turnAt(card,this.hover[0],this.hover[1])) != null ? _360_42_ : this.turn)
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
        var ch, cols, cw, high, label, rows, wide, x, y, _479_14_

        ;({x, y, cols, rows} = this.state.cells)
        ;[cw,ch] = this.term.cellsz
        label = (rows < komet.LABEL ? 0 : 2)
        wide = cols * cw / (2 * komet.REACH + 1.1)
        high = (rows - label - 1) * ch / (2 * komet.REACH + 2.3)
        this.cols = cols
        this.rows = rows
        this.ideal = _k_.max(4,Math.floor(_k_.min(wide,high)))
        this.size = ((_479_14_=this.size) != null ? _479_14_ : this.ideal)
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
        var count, hand, left, offered, place, size, space, units, y, _519_36_

        offered = ((_519_36_=(this.offers[0] != null ? this.offers[0].cards : undefined)) != null ? _519_36_ : [])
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
        var cells, moving, x, y, _574_16_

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
            return this.ticker = ((_574_16_=this.ticker) != null ? _574_16_ : setTimeout(this.onTick,((moving ? komet.GLIDE : komet.TICK))))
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
            tile.has = kometflow.preview(this.tiles,tile)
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
        return this.paintLoad(cells,tile,tx + 1)
    }

    komet.prototype["paintLoad"] = function (cells, tile, x)
    {
        var load, room, tx

        load = kometflow.load(this.tiles,tile)
        if (!(load != null ? load.supply : undefined))
        {
            return
        }
        room = load.supply - load.users
        if (tile.kind !== 'line' && !_k_.empty(kometflow.missing(tile)))
        {
            if (room < 0)
            {
                return this.text(cells,x,4,`the ${(load.good === 'water' ? 'pipe' : 'line')} is overloaded`,komet.BAD)
            }
            return
        }
        tx = 1 + this.text(cells,x,4,`feeds ${_k_.min(load.supply,load.users)} of ${load.supply}`,komet.WHITE)
        if (room < 0)
        {
            return this.text(cells,tx,4,`${-room} more waiting`,komet.BAD)
        }
    }

    komet.prototype["paintNews"] = function (cells)
    {
        var tx

        if (!_k_.empty(this.offers))
        {
            return
        }
        if (this.over)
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
        var a, b, ch, cw, hint, lit, name, offers, slot, slots, tx, ty, wide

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
            this.paintCard(slot,((lit && !slot.offer ? this.facing(slot.card) : 0)),lit)
            if (lit && !slot.offer)
            {
                this.paintName(cells,slot.x,kometcards.label(slot.card))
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
        this.paintName(cells,(a.x + b.x) / 2,`${kometcards.label(a.card)} or ${kometcards.label(b.card)}`)
        name = kometcards.module(this.offers[0].from).name
        hint = 'is awake, choose a card'
        wide = name.length + 1 + hint.length
        tx = _k_.clamp(0,_k_.max(0,this.cols - wide),Math.round(((a.x + b.x) / cw - wide) / 2) - cells.x)
        ty = Math.floor(this.table / ch) - cells.y - 1
        if (ty < 0)
        {
            return
        }
        this.put('plate',[(wide + 2) * cw,ch],(cells.x + tx + wide / 2) * cw,(cells.y + ty + 0.5) * ch,-5)
        tx = 1 + this.text(cells,tx,ty,name,komet.WHITE)
        return this.text(cells,tx,ty,hint,komet.GRAY)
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
        var ch, cw, earned, earns, edges, good, goods, i, kind, left, name, px, py, size, step, tx, word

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
        tx = 1 + this.text(cells,x,y,module.name,module.color)
        this.text(cells,tx,y,komet.PLACE[module.where],komet.GRAY)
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
            if (word === 'gives' && module.feeds)
            {
                this.text(cells,tx,y + 2,`for ${module.feeds.join('/')}`,komet.GRAY)
            }
            y += 1
        }
        earns = kometcards.earns(module.kind)
        if (_k_.empty(earns))
        {
            return
        }
        left = 1 + this.text(cells,x,y + 2,'earns',komet.GRAY)
        if (earns.length > 6)
        {
            return this.text(cells,left,y + 2,'any module',komet.WHITE)
        }
        tx = left
        var list3 = _k_.list(earns)
        for (var _d_ = 0; _d_ < list3.length; _d_++)
        {
            kind = list3[_d_]
            earned = kometcards.module(kind)
            name = earned.name.split(' ').find(function (word)
            {
                return !(_k_.in(word,['water','array','space']))
            })
            if (tx + name.length > x + komet.BLOCK[0] - 14)
            {
                tx = left
                y += 1
            }
            tx = 1 + this.text(cells,tx,y + 2,name,earned.color)
        }
    }

    return komet
})()

export default komet;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9rb21ldC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFRO0lBQUs7O09BQ0wsaUJBQVY7T0FBcUIsaUJBQXJCO09BQWdDLGdCQUFoQztPQUEwQyxlQUExQzs7T0FDVSxnQkFBQTtPQUFVLGlCQUFBO09BQVcsYUFBQTtPQUFPLFlBQUE7O09BQzVCLGFBQUE7T0FBTyxXQUFBOzs7QUFFM0IsU0FBRDs7SUFFSSxPQUFDLFVBQU87SUFDUixPQUFDLFVBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFVBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFVBQU87SUFDUixPQUFDLFVBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFVBQVEsSUFBSSxJQUFJO0lBQ2pCLE9BQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsT0FBQyxTQUFRLElBQUksR0FBRztJQUNoQixPQUFDLFVBQVEsSUFBSSxJQUFJO0lBRWpCLE9BQUMsV0FBUSxJQUFJLElBQUk7SUFDakIsT0FBQyxXQUFRLElBQUksRUFBRSxPQUFPLE1BQU0sRUFBRSxNQUFNLE1BQU0sTUFBTSxHQUFHLE9BQU8sS0FBSztJQUMvRCxPQUFDLFdBQVEsR0FBRztJQUNaLE9BQUMsV0FBUSxLQUFLLGNBQWMsTUFBTSxXQUFXLElBQUk7YUFFakQsT0FBSTs7UUFBRDs7Ozs7UUFFQyxLQUFDLE9BQVM7UUFDVixLQUFDLFNBQVM7OztxQkFFZDs7OztRQUVJLEtBQUMsT0FBUyxLQUFDLE1BQU0sTUFBTSxPQUFPO1FBQzlCLEtBQUMsWUFBYSxNQUFNLEtBQUM7UUFDckIsS0FBQyxTQUFTO1FBQ1YsS0FBQyxPQUFTO1FBQ1YsS0FBQyxRQUFTO1FBQ1YsS0FBQyxPQUFTO1FBQ1YsS0FBQyxPQUFTO1FBQ1YsS0FBQyxPQUFRO1FBQ1QsS0FBQyxPQUFTO1FBQ1YsS0FBQyxpQkFBUyxJQUFJLFFBQVEsT0FBTyxNQUFNLGtDQUFlO1FBQ2xELEtBQUMsUUFBUztRQUNWLEtBQUMsT0FBUzthQUNRLEtBQUM7O1lBQW5CLEtBQUM7O2VBQ0QsS0FBSyxLQUFLOzs7cUJBRWQ7O1FBRUksS0FBQyxTQUFTO1VBQ1YsS0FBQyxnQkFBRCxLQUFDLE1BQU87UUFDUixhQUFhLEtBQUM7UUFDZCxhQUFhLEtBQUM7UUFDZCxhQUFhLEtBQUM7UUFDZCxhQUFhLEtBQUM7UUFDZCxLQUFDLFNBQVM7WUFDb0IsS0FBQzs7WUFBL0IsS0FBSyxLQUFLLFVBQVU7O1FBQ3BCLEtBQUMsUUFBUztlQUNWLEtBQUssS0FBSzs7O3FCQUVkOzthQUVjLEtBQUM7Ozs7UUFDWCxLQUFDLFNBQVM7UUFDVixhQUFhLEtBQUM7ZUFDZCxLQUFDLFFBQVM7O21CQUFlLEtBQUssS0FBSyxLQUFDLE1BQU0sS0FBQzt1QkFBTTs7O3FCQUVyRDs7ZUFBVyxPQUFPLFVBQVUsS0FBQyxNQUFNOzs7cUJBRW5DOztlQUFlLEtBQUM7OztxQkFJaEI7O2VBRUksSUFBSSxRQUFRLElBQUksTUFBTSxNQUNsQixLQUFRLEtBQUMsS0FDVCxLQUFRLEtBQUMsS0FDVCxLQUFRLEtBQUMsS0FDVCxLQUFRLEtBQUMsS0FDVCxNQUFTLEtBQUMsS0FBSyxLQUFDLE1BQ2hCLE1BQVEsS0FBQyxNQUFNLGNBQUs7O21CQUFTLFNBQVMsT0FBTztXQUM3QyxLQUFPLEtBQUMsS0FBSyxjQUFLOztzQkFBWSxXQUFXLE9BQU8sU0FBUSxLQUFLO1dBQzdELE9BQVEsS0FBQyxPQUFPLGNBQUs7O29CQUFXLE1BQU0sTUFBTSxPQUFPLE1BQU0sTUFBTSxjQUFLOzt1QkFBUyxXQUFXLE9BQU87O1dBQy9GLE1BQVEsT0FBTyxPQUFPLEtBQUMsT0FBTyxjQUFLOztzQkFBWSxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssUUFBUSxXQUFXLE9BQU8sVUFBUSxLQUFLLE9BQU8sSUFBSSxPQUFLLEtBQUssTUFBTSxJQUFJOzs7O3FCQUd0Sjs7OztRQUVJLE9BQU8sSUFBSSxRQUFRLElBQUksTUFBTTt1QkFFWixlQUFBLEtBQU07O21CQUFyQjs7UUFFRixrQkFBVSxLQUFLLCtCQUFXLGNBQUs7O21CQUFTLFdBQVcsT0FBTzs7UUFDMUQsb0JBQVUsS0FBSyxpQ0FBYSxjQUFLOztvQkFBVyxLQUFLLE1BQU0sR0FBRyxNQUFNLE1BQU0sTUFBTSxHQUFHLGNBQUs7O3VCQUFTLFdBQVcsT0FBTzs7O1FBQy9HO1FBQ0E7NEJBRVksS0FBSzs7O1lBQWI7Y0FDQyxFQUFFLEVBQUUsS0FBSyxLQUFLLE1BQU0sTUFBTSxLQUFLLE9BQU8sS0FBSyxNQUFNO1lBQ2xELE9BQU8sV0FBVyxVQUFVLFFBQVEsU0FBUztpQkFDOUI7O3VCQUFiOztZQUNGLE9BQU8sS0FBQyxRQUFRLGNBQVMsZUFBVSxZQUFPO1lBQzFDLEtBQUssT0FBTyxTQUFRO1lBQ3BCLEtBQUssTUFBTyxRQUFPO2lCQUNFOztnQkFBckIsSUFBSSxLQUFLOztZQUNULFNBQVMsS0FBSyxPQUFPOzthQUVWLE1BQU07O21CQUFuQjs7YUFDYSxLQUFLLGdCQUFPOzt1QkFBUzs7O21CQUFsQzs7YUFDYSxPQUFPLGdCQUFPOzt1QkFBVSxNQUFNLE1BQU0sZ0JBQU87OzJCQUFTOzs7O21CQUFqRTs7UUFFRixLQUFDLFFBQVM7UUFDVixLQUFDLFNBQVM7UUFDVixLQUFDOzZCQUNhO2FBQUw7O1lBQUw7WUFDQSxLQUFDLEtBQUsseUJBQVMsS0FBSyxLQUFLLEdBQUcsTUFBTSxLQUFLLHlCQUFLOztRQUVoRCxLQUFDLE9BQVEsS0FBSztRQUNkLEtBQUMsaUJBQWMsVUFBTSxFQUFFLEtBQUMsS0FBSyxTQUFPLEdBQUcsS0FBSztRQUM1QyxLQUFDLE9BQVEsS0FBSztRQUNkLEtBQUMsUUFBUTtRQUNULEtBQUMsU0FBUSxLQUFLLFFBQVEsS0FBSyxNQUFNLGNBQUs7O21CQUFTLFNBQVMsT0FBTztjQUFTLFNBQVMsTUFBTSxLQUFDO1VBRXZGLEtBQUMsS0FBSyxLQUFDLG1CQUFRLEtBQUssNEJBQVEsRUFBRTtRQUUvQixLQUFDLFlBQVksV0FBVztlQUVsQixVQUFVLEtBQUssS0FBQzs7WUFDbEI7OzZCQUNROzs7WUFBUjtZQUNBLEtBQUssT0FBTyxVQUFVLFFBQVE7O1FBQ2xDLEtBQUM7UUFDRCxLQUFDO2VBQ0Q7OztxQkFJSjs7OztRQUVJLEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQzs0QkFDVyxXQUFXOzs7WUFBbkI7WUFDQSxLQUFDLEtBQUssV0FBVyxPQUFPOztRQUM1QixLQUFDLE9BQVE7UUFDVCxLQUFDLE9BQVE7UUFDVCxLQUFDLFFBQVE7UUFDVCxLQUFDLE9BQVEsS0FBSyxRQUFRO1FBQ3RCLEtBQUMsU0FBUyxTQUFTLE1BQU0sS0FBQztRQUMxQixLQUFDLE9BQVE7UUFDVCxLQUFDLE9BQVE7UUFDVCxLQUFDLE9BQVE7UUFDVCxLQUFDLE1BQU0sU0FBUyxLQUFDLFFBQVEsV0FBVyxPQUFPLGNBQWMsRUFBRSxFQUFFO1FBQzdELEtBQUMsWUFBWTtRQUNiLEtBQUM7UUFDRCxLQUFDO2VBQ0QsS0FBQzs7O3FCQUVMOztRQUVJLEtBQUMsT0FBTyxVQUFVLFdBQVcsS0FBQztlQUNaLEtBQUMsUUFBUSxTQUFTLEtBQUssS0FBQyxNQUFNOztZQUFoRCxLQUFDOztZQUNLLEtBQUMsUUFBUSxLQUFDOzs7O1FBQ2hCLEtBQUMsT0FBTyxLQUFDO2VBQ1QsS0FBQzs7O3FCQUVMOzs7O1FBRUksT0FBTyxTQUFTLEtBQUssS0FBQyxNQUFNLEtBQUM7UUFDN0IsS0FBQyxNQUFNLEtBQUs7UUFDWixLQUFDLE9BQU87ZUFDUixLQUFDOzs7cUJBRUw7O1FBRUksYUFBYSxLQUFDO1FBQ2QsS0FBQyxPQUFRO2VBQ1QsS0FBQyxRQUFRLFdBQVcsS0FBQyxRQUFRLE1BQU07OztxQkFFdkM7O2FBRWMsS0FBQzs7OztRQUNYLEtBQUMsUUFBUTtZQUVOLFVBQVUsS0FBSyxLQUFDOztZQUNmLEtBQUM7WUFDRCxLQUFDO1lBQ0QsS0FBQzs7OztZQUVELEtBQUM7O1FBRUwsS0FBQztlQUNELEtBQUssS0FBSzs7O3FCQUVkOzs7O2FBRVEsT0FBWSxLQUFDOztZQUFULE9BQVEsS0FBQztnQkFDRCxLQUFLLFNBQVksVUFBVSxRQUFROztnQkFBL0M7O1lBQ0EsS0FBSyxPQUFPO1lBQ1osUUFBUSxXQUFXLE1BQU0sS0FBSztnQkFDUjs7Z0JBQXRCLEtBQUMsT0FBTyxLQUFLOzs7ZUFDakIsS0FBQzs7O3FCQUVMOztZQUVVLEtBQUMsVUFBYSxLQUFDOzs7O2VBQ3JCLEtBQUMsa0JBQWEsS0FBQyxjQUFpQixLQUFDLGFBQWMsS0FBQyxLQUFLLGdCQUFNOzs4QkFBZSxLQUFDLE1BQU07Ozs7cUJBRXJGOztlQUFZLEtBQUMsZ0JBQWdCLE9BQU8sT0FBTyxLQUFDLE9BQU8sZUFBTTs7b0JBQWEsS0FBSyxTQUFhLFVBQVUsUUFBUTs7OztxQkFFMUc7O2VBQWUsS0FBQyxLQUFLLGVBQU07O21CQUFTLEtBQUssU0FBUTs7OztxQkFFakQsbUJBQU0sTUFBSyxNQUFLLEdBQUU7O1lBRUgsS0FBQyxTQUFTLEtBQUs7O21CQUF4Qjs7WUFDUyxLQUFLLFlBQVUsU0FBUyxPQUFPLEtBQUMsTUFBTSxFQUFFLEtBQUssVUFBVTs7bUJBQWhFOztlQUVGLFVBQVUsS0FBSyxLQUFDLE9BQU8sS0FBSyxLQUFLLEtBQUssTUFBTSxLQUFLLE1BQU0sS0FBSyxLQUFLLEVBQUUsRUFBRSxFQUFFOzs7cUJBRTNFLHFCQUFRLE1BQUssR0FBRTs7OzthQUVQLElBQUssUUFBRzs7WUFDUixRQUFRLEtBQUMsT0FBSyxLQUFHO2dCQUNQLEtBQUMsS0FBSyxLQUFLLEtBQUssRUFBRTs7dUJBQTFCOzs7ZUFDTjs7O3FCQUVKLG9CQUFPOzs7O1FBRUg7UUFDQTthQUNJLE9BQVksS0FBQzs7WUFBVCxPQUFRLEtBQUM7aUNBQ0UsVUFBVTs7O2dCQUFwQjtnQkFBRztnQkFDSixJQUFJLEtBQUssSUFBRTtnQkFDWCxJQUFJLEtBQUssSUFBRTtvQkFDQyxRQUFRLEtBQUs7O29CQUF6Qjs7Z0JBQ0EsUUFBUSxLQUFLLE9BQU87cUJBQ0QsS0FBQyxPQUFPLEtBQUssRUFBRTs7b0JBQWxDLEtBQUssTUFBTSxFQUFFOzs7O2VBQ3JCOzs7cUJBRUosbUJBQU0sTUFBSyxRQUFNOzs7O1FBRWIsT0FBTyxXQUFXLE9BQU87UUFDekIsT0FBTyxLQUFDLEtBQUssZUFBTTs7bUJBQVUsV0FBVyxPQUFPLFdBQVU7O1lBRXREOztZQUNDLEtBQUssU0FBUzttQkFDWjs7UUFFTixLQUFLLFFBQVE7UUFDYixLQUFDLEtBQUssS0FBSztRQUNYLEtBQUMsS0FBSyxlQUFNLEdBQUU7O21CQUFNLFdBQVcsS0FBSyxLQUFHLFdBQVcsS0FBSzs7ZUFDdkQ7OztxQkFFSixxQkFBUTs7OztRQUVKLFFBQU8sS0FBQyxPQUFPLGFBQVIsS0FBQyxPQUFPLEdBQUksTUFBTTthQUNmOzs7O1FBRVYsS0FBQyxPQUFPO1FBQ1IsT0FBTyxLQUFDLEtBQUs7NEJBQ0QsV0FBVyxPQUFPOzs7WUFBMUI7WUFDQSxLQUFDLEtBQUs7O1FBQ1YsS0FBQyxPQUFPLEtBQUMsS0FBSyxRQUFRO1FBQ3RCLEtBQUMsT0FBTztRQUNSLEtBQUM7ZUFDRCxLQUFDOzs7cUJBRUw7OzJCQUFlLEtBQUMsV0FBVSxLQUFDLEtBQUssS0FBQyxRQUFROzs7cUJBRXpDLG9CQUFPLEdBQUU7Ozs7UUFFTCxPQUFPLEtBQUM7UUFDUixRQUFPLE9BQU8sS0FBQyxPQUFPLEtBQUssRUFBRSxLQUFLO2NBQ25COzttQkFBYjs7UUFFRixLQUFDLFNBQVMsS0FBSyxPQUFPLEtBQUMsUUFBUSxLQUFLLEtBQUssRUFBRTtRQUMzQyxLQUFLLFNBQVM7WUFDVSxLQUFLLFFBQVE7O1lBQXJDLEtBQUMsS0FBSyxPQUFPLEtBQUMsS0FBSzs7UUFDbkIsS0FBQyxpQkFBYSxVQUFNLEVBQUUsS0FBQyxLQUFLLFNBQU8sR0FBRyxLQUFDO1FBQ3ZDLEtBQUMsT0FBTztRQUNSLEtBQUM7UUFDRCxLQUFDO2VBQ0Q7OztxQkFFSixzQkFBUyxNQUFLLE1BQUssR0FBRTs7Z0JBQU0sS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssTUFBTSxLQUFLLE1BQU0sTUFBTSxLQUFLLE1BQU0sS0FBSyxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsT0FBTyxLQUFLLE1BQU0sSUFBSTs7O3FCQUVuSTs7Ozt1QkFFdUMsS0FBQzs7bUJBQWxDLEtBQUMsT0FBTyxLQUFLLFFBQVE7O1FBRXZCLCtDQUFTLE9BQUksS0FBQyxLQUFLLG9EQUFROzttQkFBUSxLQUFLLFdBQVM7OzRCQUNwQzs7O1lBQVQ7WUFDQSxRQUFRLEtBQUMsTUFBTSxLQUFDLEtBQUs7MEJBQ0g7O2dCQUFsQjs7WUFDQSxLQUFDLE9BQU87WUFDUixLQUFDLE9BQU8sS0FBSyxRQUFRO1lBQ3JCLE1BQU0sZUFBTSxHQUFFOzt1QkFBTSxLQUFLLE1BQU0sRUFBRSxHQUFHLEVBQUUsTUFBSSxLQUFLLE1BQU0sRUFBRSxHQUFHLEVBQUU7O2NBQzNELEVBQUUsS0FBSyxNQUFNLEtBQUssTUFBTSxLQUFLLFlBQVUsSUFBRSxNQUFNO21CQUM5QyxLQUFDLE1BQU0sRUFBRTs7OztxQkFJbkIsb0JBQU87O2FBRVksS0FBQzs7bUJBQWQ7O1lBQ2tCLEtBQUMsU0FBUTs7bUJBQTNCLEtBQUMsVUFBVTs7Z0JBRU47O2lCQUNIO2dCQUFzQixLQUFDOztpQkFDdkI7Z0JBQXNCLEtBQUMsT0FBTzs7aUJBQzlCO2lCQUFJO2lCQUFRO2dCQUFVLEtBQUMsT0FBTzs7aUJBQzlCO2dCQUFzQixLQUFDLE9BQU87O2lCQUM5QjtnQkFBc0IsS0FBQzs7aUJBQ3ZCO2dCQUFzQixLQUFDOztpQkFDdkI7Z0JBQXNCLEtBQUMsS0FBSyxFQUFFOztpQkFDOUI7Z0JBQXNCLEtBQUMsS0FBSyxLQUFDLE9BQUssRUFBRSxLQUFDOztpQkFDckM7Z0JBQXNCLEtBQUMsS0FBSyxLQUFDLE9BQUssRUFBRSxLQUFDOztpQkFDckM7Z0JBQXNCLEtBQUMsS0FBSyxLQUFDLEtBQUssS0FBQyxPQUFLOztpQkFDeEM7Z0JBQXNCLEtBQUMsS0FBSyxLQUFDLEtBQUssS0FBQyxPQUFLOzs7O1lBRXRCLFVBQVUsS0FBSzs7WUFBckMsS0FBQyxnQkFBVyxPQUFLOztRQUVqQixLQUFDO1FBQ0QsS0FBSyxLQUFLO2VBQ1Y7OztxQkFFSix3QkFBVzs7OztRQUVQLFFBQVEsTUFBTSxFQUFFLEtBQUssRUFBRSxTQUFTLEVBQUUsS0FBSyxHQUFHLEdBQUcsR0FBRyxPQUFPLElBQUk7Z0JBRXBEOztpQkFDSDtnQkFBdUIsS0FBQzs7aUJBQ3hCO2lCQUFRO2lCQUFTO2dCQUFNLEtBQUMsT0FBTzs7OztZQUVsQjs7WUFBakIsS0FBQyxRQUFROztRQUVULEtBQUM7UUFDRCxLQUFLLEtBQUs7ZUFDVjs7O3FCQUVKLHFCQUFROzs7O1FBRUosT0FBTyxLQUFDO2FBQ0U7Ozs7VUFDVCxFQUFFLGdCQUFLLEtBQUMsNkJBQVMsRUFBRTtRQUNwQixRQUFRLEtBQUMsVUFBVSxLQUFDLE9BQU8sS0FBSyxFQUFFO1FBQ2xDLEtBQUMsT0FBTyxLQUFDLE9BQU87YUFFWixJQUFLLFFBQUc7O1lBQ1IsS0FBQyxRQUFRLEtBQUMsT0FBSyxRQUFNO2lCQUNSLFNBQVMsS0FBQyxLQUFLLEtBQUssS0FBQyxLQUFLLEVBQUU7O2dCQUF6Qzs7O2VBQ0osS0FBQzs7O3FCQUVMLHFCQUFROzs7O2FBRVcsS0FBQzs7bUJBQWQsS0FBQzs7MEJBQ0gsS0FBQyxPQUFPLEtBQUssS0FBQyxNQUFNLEdBQUcsS0FBQyxNQUFNLDBCQUFNLEtBQUM7OztxQkFFekMscUJBQVE7O3VCQUVxQixLQUFDOzttQkFBeEIsS0FBQyxPQUFPOztZQUNKLFNBQVMsS0FBQyxLQUFLOzs7O1FBQ3JCLEtBQUMsT0FBTztRQUNSLEtBQUMsT0FBTztlQUNSLEtBQUM7OztxQkFFTDs7Z0JBQWUsS0FBQyxVQUFVOzs7cUJBRTFCLHNCQUFTOzs7O1FBRUwsT0FBUSxLQUFDO1lBQ08sTUFBTSxTQUFROztZQUE5QixLQUFDLE9BQU87O1lBRU0sTUFBTSxZQUFlLEtBQUMsU0FBWSxLQUFDLE1BQU0sTUFBTSxjQUFjOzttQkFBekUsS0FBQzs7UUFFSCxLQUFDLFFBQVEsTUFBTTtZQUVaLEtBQUMsU0FBUTs7Z0JBQzRCLE1BQU0sU0FBUTs7Z0JBQWxELEtBQUssS0FBSyxRQUFRLEtBQUMsTUFBTTs7Z0JBQ2IsTUFBTSxTQUFROztnQkFBMUIsS0FBQzs7b0JBQ0MsT0FBTzs7VUFFWixHQUFHLE1BQU0sTUFBTTtRQUNoQixLQUFDO2dCQUVNLE1BQU07O2lCQUNUO2dCQUNJLEtBQUssS0FBSyxRQUFRLEtBQUMsTUFBTTtnQkFDekIsUUFBUSxLQUFDLE9BQU8sR0FBRztxQkFDaEI7O29CQUErQixLQUFDLE9BQU87O3lCQUNsQyxNQUFNLFdBQVU7O29CQUFVLEtBQUMsT0FBTzs7MEJBQzlCLEtBQUMsT0FBTyxHQUFHOztvQkFBVyxLQUFDLFFBQVEsRUFBRSxHQUFHLEVBQUUsR0FBRyxLQUFLLEtBQUMsS0FBSyxLQUFLLEtBQUMsS0FBSyxNQUFNOzs7aUJBQ3JGO29CQUNtQixLQUFDOztvQkFBaEIsS0FBQyxLQUFLLEdBQUc7OztpQkFDYjtvQkFDa0MsU0FBYSxLQUFLLFNBQVUsS0FBQzs7b0JBQTNELEtBQUMsTUFBTSxLQUFDLE1BQU0sR0FBRyxLQUFDLE1BQU07O3FCQUNiLGVBQUEsS0FBTTs7b0JBQWpCLEtBQUM7Ozs7O1lBRUcsTUFBTSxTQUFROztZQUExQixLQUFDOztnQkFDRCxPQUFPOzs7cUJBRVg7O2FBRTJCLEtBQUMsVUFBUyxLQUFDLGVBQUQsS0FBQyxLQUFNLHNCQUFTLEtBQUMsT0FBTyxLQUFDLE1BQU0sR0FBRyxLQUFDLE1BQU07O21CQUF4RSxLQUFDLFFBQVE7O2VBQ1gsS0FBQyxTQUFTLEtBQUssT0FBTyxLQUFDLE1BQU0sS0FBRyxLQUFDLFFBQU0sS0FBQyxNQUFNLEtBQUssT0FBTyxLQUFDLE1BQU0sS0FBRyxLQUFDLFFBQU0sS0FBQzs7O3FCQUVoRixtQkFBTSxJQUFHOzs7O1FBRUwsS0FBSyxLQUFHLEtBQUMsS0FBSztRQUNkLEtBQUssS0FBRyxLQUFDLEtBQUs7YUFDUCxLQUFDLEtBQUs7O2dCQUNILEtBQUssTUFBTSxHQUFHLE1BQU0sTUFBTTs7OztZQUNoQyxLQUFDLEtBQUssUUFBUTtZQUNkLEtBQUMsUUFBUTtZQUNULEtBQUM7O2VBQ0wsS0FBQyxLQUFLLEtBQUMsS0FBSyxRQUFNLEtBQUssS0FBQyxNQUFNLEtBQUMsS0FBSyxRQUFNLEtBQUssS0FBQzs7O3FCQUVwRCxtQkFBTSxHQUFFOzs7O1FBRUosS0FBQyxPQUFPO1VBQ1AsS0FBSyxJQUFJLE1BQU0sVUFBVSxTQUFTLE9BQU8sS0FBQyxNQUFNLEtBQUM7UUFDbEQsS0FBQyxpQkFBYSxLQUFLLE1BQU07ZUFDekIsS0FBQyxpQkFBYSxJQUFJLE9BQU87OztxQkFFN0I7O1lBRTBCLEtBQUM7O1lBQXZCLEtBQUssS0FBSzs7UUFDVixLQUFDLFFBQVE7ZUFDVCxLQUFDLFFBQVE7OztxQkFFYjs7YUFFYyxLQUFDLFdBQWMsS0FBQzs7OzthQUNVLEtBQUMsZUFBRCxLQUFDLEtBQU07O21CQUF6QyxLQUFLLEtBQUssVUFBVTs7ZUFDdEIsS0FBSyxLQUFLLFlBQVcsS0FBQyxhQUFhLFlBQVk7OztxQkFFbkQ7O1lBRWUsS0FBQyxTQUFROzttQkFBbEI7O2FBQ1MsS0FBQyxPQUFPLEtBQUMsTUFBTSxHQUFHLEtBQUMsTUFBTTs7bUJBQWxDOzthQUNhLEtBQUMsVUFBYSxLQUFDOzttQkFBNUI7O2dCQUNGLEtBQUMsT0FBTyxLQUFDLE9BQU8sS0FBQyxNQUFNLEdBQUcsS0FBQyxNQUFNOzs7cUJBRXJDLHFCQUFRLElBQUc7Ozs7UUFFUCxPQUFPLEtBQUMsT0FBTyxHQUFHO2FBQ0oscUJBQWUsS0FBQyxhQUFnQixLQUFLOzttQkFBakQ7O2VBQ0YsS0FBSzs7O3FCQUVULHFCQUFRLElBQUc7O2VBRVAsS0FBQyxRQUFRLGVBQU07O29DQUFpQixLQUFHLEtBQUssWUFBTyxLQUFHLEtBQUssT0FBTyxLQUFLLE9BQUs7Ozs7cUJBRTVFLHNCQUFTOzs7O2FBRUssS0FBQyxTQUFZLEtBQUMsTUFBTSxNQUFNLGNBQWM7Ozs7WUFFL0MsS0FBQyxTQUFRLFlBQVksR0FBRyxNQUFNLE1BQU0sTUFBTSxNQUFNOztZQUMvQyxLQUFDLEtBQUssS0FBQyxPQUFLLEdBQUcsS0FBQyxPQUFLOztnQkFDekIsT0FBTzs7O3FCQUlYOzs7O1dBRUssR0FBRSxHQUFFLE1BQUssUUFBUSxLQUFDLE1BQU07VUFDeEIsR0FBRyxNQUFNLEtBQUMsS0FBSztRQUVoQixTQUFTLE9BQU8sTUFBTSxRQUFRLElBQUk7UUFDbEMsT0FBUyxPQUFLLE1BQUksSUFBRSxNQUFNLFFBQU07UUFDaEMsUUFBVSxPQUFLLFFBQU0sS0FBRyxNQUFJLElBQUUsTUFBTSxRQUFNO1FBRTFDLEtBQUMsT0FBUTtRQUNULEtBQUMsT0FBUTtRQUNULEtBQUMsZ0JBQVksRUFBRSxLQUFLLGNBQVUsS0FBSztRQUNuQyxLQUFDLGtCQUFELEtBQUMsMkJBQVEsS0FBQztRQUNWLEtBQUMsT0FBUSxLQUFLLE1BQU0sS0FBQyxPQUFLO1FBQzFCLEtBQUMsU0FBUyxJQUFFLE9BQUssS0FBSyxLQUFLLEtBQUMsT0FBSyxNQUFJLFNBQU87UUFDNUMsS0FBQyxRQUFTLEtBQUssSUFBRSxHQUFHLElBQUksSUFBRSxHQUFHLE9BQU8sSUFBRSxRQUFNLEdBQUcsUUFBUSxJQUFFLFFBQU07UUFDL0QsS0FBQyxRQUFRLEtBQUssT0FBTyxJQUFFLE9BQUssS0FBRztRQUMvQixLQUFDLFFBQVEsS0FBSyxPQUFPLElBQUUsS0FBRyxLQUFDLFNBQU87UUFDbEMsS0FBQyxNQUFRLEtBQUM7UUFFVixhQUFhLEtBQUM7WUFDK0IsS0FBQyxVQUFTLEtBQUM7O1lBQXhELEtBQUMsU0FBUyxXQUFXLEtBQUMsU0FBUyxNQUFNOztRQUVyQyxLQUFDO2VBQ0QsS0FBQzs7O3FCQUVMOzthQUVjLEtBQUM7Ozs7UUFDWCxLQUFDLE9BQU87ZUFDUixLQUFLLEtBQUs7OztxQkFFZDs7UUFFSSxLQUFDLE9BQU8sS0FBSyxNQUFNLEtBQUMsUUFBTSxLQUFDLE9BQUssS0FBQztRQUNqQyxLQUFDLE9BQU8sS0FBSyxNQUFNLEtBQUMsUUFBTSxLQUFDLE9BQUssS0FBQztlQUNqQyxLQUFDOzs7cUJBRUw7Ozs7VUFFSyxHQUFHLE1BQU0sS0FBQyxLQUFLO1FBQ2hCO2FBQ0ksSUFBSyxPQUFJLEtBQUM7O2lCQUNOLElBQUssT0FBSSxLQUFDOztnQkFDVixJQUFJLElBQUUsS0FBRztnQkFDVCxpQkFBYSxFQUFFLE9BQU8sTUFBTSxJQUFFLEtBQUcsRUFBRSxJQUFFLEdBQUcsS0FBQyxRQUFNO2dCQUMvQyxlQUFhLEVBQUUsT0FBTyxNQUFNLElBQUUsS0FBRyxHQUFHLElBQUUsR0FBRyxLQUFDLE9BQUssS0FBRztnQkFDbEQsSUFBSSxNQUFNLElBQUUsS0FBRyxTQUFPLElBQUUsS0FBSyxJQUFFLEtBQUcsU0FBTyxLQUFHLEtBQUssS0FBRyxLQUFHLFNBQU8sS0FBRyxNQUFNLGNBQUs7OzJCQUFNLEtBQUssTUFBTTs7OztlQUNyRzs7O3FCQUVKOzs7O1FBRUksc0JBQVUsS0FBQyxPQUFPLGFBQVIsS0FBQyxPQUFPLEdBQUk7UUFDdEIsc0JBQWlCLHlCQUFtQixLQUFDLFVBQVMsTUFBTTtRQUNwRCxRQUFVLEtBQUMsS0FBSyxTQUFPLFFBQVE7UUFDL0IsUUFBVSxRQUFNLElBQUUsSUFBRSxJQUFFLElBQUU7UUFDeEIsT0FBVSxLQUFDO2VBQzJCLE9BQU8sS0FBTSxPQUFLLFNBQVMsS0FBQyxPQUFLLEtBQUcsS0FBQyxLQUFLLE9BQU87O1lBQXZGLE9BQVUsS0FBSyxNQUFNLE9BQUs7O1FBQzFCLE9BQVUsS0FBQyxRQUFNLFFBQU0sT0FBSyxJQUFFLE9BQUs7UUFDbkMsSUFBVSxLQUFDLFFBQU0sS0FBQyxPQUFLO1FBRXZCLGtCQUFTLE1BQUssT0FBTSxJQUFHOztvQkFBVyxLQUFLLEtBQUssTUFBTSxNQUFNLE1BQU0sTUFBTSxLQUFLLEtBQUssRUFBRSxFQUFFLEVBQUUsS0FBSyxNQUFNLE9BQUssS0FBRzs7UUFFdkcsT0FBTyxLQUFDLEtBQUssY0FBSyxNQUFLOzttQkFBTSxNQUFNLEtBQUssRUFBRSxJQUFFLElBQUUsRUFBRTs7ZUFDaEQsS0FBSyxPQUFPLFFBQVEsZUFBSyxNQUFLOzttQkFBTSxNQUFNLEtBQUssR0FBRyxLQUFDLEtBQUssU0FBTyxLQUFHLElBQUUsSUFBRSxNQUFNOzs7O3FCQUVoRjs7OzthQUVjLEtBQUM7Ozs7YUFDTSxLQUFDLE1BQU07O21CQUF0QixLQUFDOztXQUVGLE1BQUssUUFBUSxLQUFDLE1BQU07WUFDZixPQUFPLEtBQUssT0FBTzs7OzthQUVsQixLQUFDLFFBQVEsU0FBUSxLQUFDLFFBQVEsU0FBUSxLQUFDLFFBQVEsS0FBQyxVQUFTLEtBQUM7O1lBQ3pELEtBQUMsUUFBUSxLQUFDO1lBQ1YsS0FBQzs7ZUFFTCxLQUFDOzs7cUJBRUw7Ozs7UUFFSSxRQUFRLEtBQUMsTUFBTTtRQUVmLE1BQU0sYUFBYSxFQUFFLEVBQUUsS0FBQyxPQUFLLEVBQUUsS0FBQyxPQUFLO2FBQ2pDLElBQUssT0FBSSxLQUFDOztpQkFDTixJQUFLLE9BQUksS0FBQzs7Z0JBQ1YsTUFBTSxJQUFTLEVBQUUsRUFBRSxJQUFJLEtBQUssS0FBQyxJQUFJLElBQUUsS0FBQyxPQUFLO2dCQUN6QyxNQUFNLFNBQVMsRUFBRSxFQUFFLEtBQUs7OztRQUVoQyxLQUFLLEtBQUssaUJBQWlCLE1BQU0sRUFBRSxNQUFNLEVBQUUsTUFBTSxJQUFFLEtBQUMsS0FBSyxNQUFNLElBQUUsS0FBQztRQUNsRSxLQUFDLFNBQVM7UUFDVixLQUFDLE1BQU07WUFFZ0IsS0FBQyxTQUFROzttQkFBOUIsS0FBQyxXQUFXOztRQUVkLEtBQUM7UUFDRCxLQUFDLFdBQVc7UUFDWixLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQyxXQUFXO1FBQ1osS0FBQyxVQUFVO1FBQ1gsS0FBQyxVQUFVO1FBRVgsU0FBVyxLQUFDLFFBQVEsS0FBQyxNQUFNLGVBQU07O21CQUFTLEtBQUssTUFBTTs7WUFDZ0IscUJBQWdCLEtBQUMsTUFBTTs7bUJBQTVGLEtBQUMsb0JBQUQsS0FBQyw2QkFBVSxXQUFXLEtBQUMsU0FBUSxTQUFTLE1BQU0sUUFBUSxNQUFNOzs7O3FCQUVoRTs7OztRQUVJLEtBQUMsU0FBUzthQUNBLEtBQUMsV0FBYyxLQUFDLFFBQVEsS0FBQyxTQUFROzs7OzRCQUUvQixLQUFDOzs7WUFBVDtpQkFDZ0IsS0FBSzs7Z0JBQXJCOztZQUNBLFNBQVMsTUFBTTtpQkFDQyxLQUFLOztnQkFBckIsS0FBQzs7O1lBRU8sS0FBQzs7WUFBYixLQUFDOztRQUVELE1BQU0sS0FBSzthQUNKLEtBQUMsV0FBVyxNQUFJLEtBQUMsVUFBVSxNQUFNLE9BQUs7O1lBQ3pDLEtBQUMsVUFBVTtZQUNYLEtBQUMsTUFBTTs7ZUFFWCxLQUFLLEtBQUs7OztxQkFFZDs7OztRQUVJLGdCQUFZLEdBQUcsS0FBQyxLQUFLLFFBQU0sS0FBQyxLQUFLLFNBQU8sSUFBRSxLQUFDLFFBQU07UUFDakQsZ0JBQVksR0FBRyxLQUFDLFFBQU0sS0FBQyxLQUFLLFFBQU0sSUFBRSxLQUFDLFFBQU07UUFDM0MsZUFBYyxLQUFDLEtBQUssSUFBRSxNQUFNLEtBQUMsS0FBSyxJQUFFLE1BQU0sS0FBQyxRQUFNLEtBQUM7UUFDbEQsZUFBYyxLQUFDLEtBQUssSUFBRSxNQUFNLEtBQUMsS0FBSyxJQUFFLE1BQU0sS0FBQyxRQUFNLEtBQUM7UUFDbEQsS0FBQyxRQUFRLEtBQUc7UUFDWixLQUFDLFFBQVEsS0FBRzs2QkFDWSxhQUFRLE9BQU87O21CQUF2QyxLQUFDLE9BQU87Ozs7cUJBRVo7Ozs7NEJBRWdCLEtBQUM7OztZQUFUO2NBQ0MsRUFBRSxLQUFLLFNBQVMsTUFBTTtZQUN2QixLQUFDLElBQUksWUFBWSxLQUFLLE1BQU0sS0FBQyxPQUFLLE1BQU0sTUFBTSxNQUFNLEtBQUssS0FBSyxLQUFLLEtBQUssT0FBTyxLQUFDLE9BQUssSUFBRSxLQUFDLEtBQUssS0FBQyxPQUFLLElBQUUsS0FBQyxLQUFLOzs7O3FCQUVuSDs7OztRQUVJLEtBQUMsTUFBTSxPQUFPLEtBQUM7NEJBQ0osS0FBQyxNQUFNOzs7WUFBZDtZQUNBLEtBQUMsSUFBSSxTQUFTLEtBQUssTUFBTSxLQUFDLE9BQUssTUFBTSxLQUFDLE1BQU0sTUFBTSxNQUFNLEtBQUMsT0FBSyxJQUFJLElBQUUsS0FBQyxLQUFLLEtBQUMsT0FBSyxJQUFJLElBQUUsS0FBQyxLQUFLOzs7O3FCQUVwRyx5QkFBWTs7OztZQUVGLEtBQUMsT0FBTyxNQUFNOzs7O1VBQ25CLEdBQUcsTUFBTSxLQUFDLEtBQUs7UUFFaEIsS0FBQyxJQUFJLFNBQVMsSUFBRSxLQUFLLE1BQU0sSUFBRSxLQUFHLEtBQUcsSUFBSSxNQUFNLElBQUUsS0FBRyxHQUFHO1FBQ3JELEtBQUssS0FBQyxLQUFLLE1BQU0sSUFBRSxLQUFLLEtBQUssSUFBRSxLQUFHLElBQUksS0FBSyxLQUFDLE9BQU8sTUFBTSxNQUFNO2VBQy9ELEtBQUMsS0FBSyxNQUFNLEtBQUcsRUFBRSxVQUFVLEtBQUMsMkJBQTJCLFNBQVMsS0FBSyxLQUFDLE1BQU0sVUFBUyxNQUFNOzs7cUJBRS9GLGtCQUFLLE1BQUssTUFBSyxHQUFFLEdBQUU7Ozs7UUFFZixPQUFPLEtBQUssS0FBRztZQUVULElBQUUsT0FBTyxLQUFDLEtBQUssUUFBUSxJQUFFLE9BQU8sS0FBQyxLQUFLOzs7O1lBQ3RDLElBQUUsT0FBTyxLQUFDLEtBQUssT0FBUSxJQUFFLE9BQU8sS0FBQyxLQUFLOzs7O1FBRTVDLE1BQU0sVUFBVSxJQUFJLEtBQUMsS0FBSyxLQUFLO2VBQy9CLEtBQUMsTUFBTSxLQUFLLElBQUksS0FBSyxNQUFNLElBQUUsSUFBSSxJQUFFLEdBQUcsS0FBSyxNQUFNLElBQUUsSUFBSSxJQUFFLEdBQUcsRUFBRSxLQUFDOzs7cUJBRW5FLHlCQUFZOzs7O1VBRVAsR0FBRyxNQUFNLEtBQUMsS0FBSztRQUNoQixpQkFBVyxHQUFFOztxQkFBVyxJQUFJLFFBQU0sUUFBUTs7YUFFdEMsSUFBSyxPQUFJLEtBQUssS0FBSyxNQUFNLGdCQUFVLEVBQUUsS0FBQyxPQUFLLEtBQUMsT0FBSzs7WUFDakQsT0FBUSxJQUFFLEtBQUssTUFBTSxJQUFFLE9BQU8sS0FBSyxFQUFFLEVBQUUsS0FBQyxTQUFPO1lBQy9DLFVBQVUsSUFBSSxJQUFJLE1BQU0sSUFBSSxJQUFJLE1BQU0sSUFBSSxJQUFJLE1BQU0sS0FBSyxNQUFNLElBQUUsT0FBTyxLQUFLLEVBQUUsRUFBRSxLQUFDO1lBQ2xGLE9BQVEsS0FBQyxRQUFNLE9BQUssUUFBTTtZQUMxQixJQUFRLEtBQUMsS0FBSyxPQUFLLEtBQUssT0FBTyxLQUFLLEVBQUUsRUFBRSxLQUFDLFFBQU0sS0FBQyxPQUFLLEtBQUcsS0FBQyxPQUFLLEtBQUssS0FBQyxPQUFLO1lBQ3pFLElBQVEsS0FBQyxLQUFLLE1BQUksS0FBSyxPQUFPLEtBQUssRUFBRSxFQUFFLEtBQUMsUUFBTSxLQUFDLE9BQUssS0FBRyxLQUFDLE9BQUssS0FBSyxLQUFDLE9BQUs7WUFDeEUsS0FBQyxJQUFJLFFBQVEsS0FBSyxPQUFPLEVBQUUsRUFBRTs7OztxQkFFckMsd0JBQVcsTUFBSyxHQUFFLEdBQUU7O2VBRWhCLEtBQUMsSUFBSSxRQUFRLEtBQUMsS0FBSyxLQUFLLEtBQUssS0FBSyxNQUFNLEtBQUssS0FBSyxLQUFLLE1BQU0sVUFBVSxRQUFRLE1BQU0sVUFBVSxPQUFPLE1BQU0sVUFBVSxNQUFNLEtBQUMsTUFBTSxPQUFPLEVBQUUsRUFBRTs7O3FCQUVsSjs7OzthQUVRLE9BQVksS0FBQzs7WUFBVCxPQUFRLEtBQUM7WUFDYixLQUFDLFVBQVUsS0FBSyxLQUFDLE9BQUssS0FBSyxJQUFFLEtBQUMsS0FBSyxLQUFDLE9BQUssS0FBSyxJQUFFLEtBQUMsZUFBTyxLQUFLLEtBQVEsV0FBVyxVQUFTLE1BQU07Ozs7cUJBRXZHOzs7O1FBRUksT0FBTyxLQUFDO2FBQ0U7Ozs7NEJBRUcsS0FBQyxNQUFNOzs7WUFBZjtZQUFFO1lBQ0gsS0FBQyxJQUFJLFNBQVMsS0FBQyxLQUFLLE1BQU0sTUFBTSxLQUFDLE9BQUssSUFBRSxLQUFDLEtBQUssS0FBQyxPQUFLLElBQUUsS0FBQyxLQUFLOzthQUV0RCxLQUFDOzs7O1VBRVYsRUFBRSxLQUFLLEtBQUM7WUFDSCxLQUFDLFNBQVMsS0FBSzs7OztRQUVyQixPQUFPLEtBQUMsT0FBTyxLQUFLLEVBQUU7UUFDdEIsS0FBTyxLQUFDLE9BQUssSUFBRSxLQUFDO1FBQ2hCLEtBQU8sS0FBQyxPQUFLLElBQUUsS0FBQzthQUNiOztZQUNDLE9BQVcsS0FBQyxRQUFRLEtBQUssS0FBSyxFQUFFO1lBQ2hDLEtBQUssTUFBTSxVQUFVLFFBQVEsS0FBQyxNQUFNO1lBQ3BDLEtBQUMsVUFBVSxLQUFLLEdBQUcsR0FBRzs7ZUFDMUIsS0FBQyxJQUFJLFNBQVMsS0FBQyxRQUFNLGdCQUFRLE1BQU0sT0FBTyxNQUFNLE9BQU0sR0FBRyxHQUFHOzs7cUJBRWhFLHdCQUFXOzs7O1lBRUQsS0FBQyxPQUFPLE1BQU07Ozs7UUFFcEIsUUFBTyxLQUFDLFFBQVEsS0FBQyxTQUFTLEtBQUMsTUFBTSxNQUFNLEtBQUMsTUFBTSxRQUFRO1lBRVIsS0FBQyxRQUFROztZQUF2RCxLQUFDLEtBQUssTUFBTSxLQUFDLE9BQUssRUFBRSxFQUFFLFVBQVUsTUFBTTs7YUFDWjs7bUJBQXhCLEtBQUMsVUFBVTs7UUFFYixVQUFVLFVBQVUsUUFBUTtZQUV6QixLQUFLLFNBQVE7O1lBQ1osUUFBUSxPQUFPLEtBQUssS0FBSztZQUN6QixtQkFBYyxVQUFTLGFBQWE7OzRCQUMxQjs7WUFDVixRQUFRO1lBQ1IsT0FBUTs7aUJBQ0osS0FBSyxTQUFROztZQUNqQjtZQUNBLHFCQUFzQixVQUFVLFlBQVksS0FBQyxNQUFNOzs7O1lBRW5ELFFBQVEsVUFBVSxNQUFNO1lBQ3hCLE9BQVE7O1FBRVosS0FBSyxJQUFFLEtBQUMsS0FBSyxNQUFNLEVBQUUsRUFBRSxLQUFLLEtBQUssTUFBTTtRQUN2QyxLQUFLLElBQUUsS0FBQyxLQUFLLE1BQU0sR0FBRyxFQUFFLEtBQUssTUFBTTs0QkFDdkI7OztZQUFSO1lBQ0EsS0FBSyxJQUFFLEtBQUMsS0FBSyxNQUFNLEdBQUcsRUFBRSxLQUFLLFdBQVcsTUFBTTs7ZUFFbEQsS0FBQyxVQUFVLE1BQU0sS0FBSyxLQUFHOzs7cUJBRTdCLHdCQUFXLE9BQU0sTUFBSzs7OztRQUVsQixPQUFPLFVBQVUsS0FBSyxLQUFDLE1BQU07Y0FDbkIsZUFBQSxLQUFNOzs7O1FBRWhCLE9BQU8sS0FBSyxTQUFPLEtBQUs7WUFFckIsS0FBSyxTQUFRLHFCQUFpQixVQUFVLFFBQVE7O2dCQUM4QyxPQUFPOzt1QkFBbEcsS0FBQyxLQUFLLE1BQU0sRUFBRSxVQUFTLEtBQUssU0FBUSxVQUFVLFNBQVMsd0JBQXVCLE1BQU07Ozs7UUFHMUYsS0FBSyxJQUFFLEtBQUMsS0FBSyxNQUFNLEVBQUUsbUJBQWUsS0FBSyxPQUFPLEtBQUssYUFBWSxLQUFLLFNBQVMsTUFBTTtZQUMvQixPQUFPOzttQkFBN0QsS0FBQyxLQUFLLE1BQU0sR0FBRyxNQUFNLG9CQUFvQixNQUFNOzs7O3FCQUVuRCx3QkFBVzs7Ozt1QkFFSyxLQUFDOzs7O1lBRVYsS0FBQzs7WUFDQSxLQUFLLElBQUUsS0FBQyxLQUFLLE1BQU0sRUFBRSxFQUFFLG1CQUFtQixNQUFNO21CQUNoRCxLQUFDLEtBQUssTUFBTSxHQUFHLEVBQUUsNkJBQTZCLE1BQU07O2tCQUM1QyxLQUFDLFVBQWMsS0FBQzs7WUFDeEIsS0FBSyxJQUFFLEtBQUMsS0FBSyxNQUFNLEVBQUUsRUFBRSxrQkFBa0IsTUFBTTttQkFDL0MsS0FBQyxLQUFLLE1BQU0sR0FBRyxFQUFFLG1DQUFtQyxNQUFNOzs7O3FCQUVsRSx3QkFBVzs7OztVQUVOLEdBQUcsTUFBTSxLQUFDLEtBQUs7UUFDaEIsUUFBVSxLQUFDO1FBQ1gsU0FBVSxNQUFNLGlCQUFROzttQkFBUyxLQUFLOzs0QkFFMUI7OztZQUFSO1lBQ0Esa0JBQVksV0FBVSxLQUFLLFVBQVMsS0FBQyxPQUFPLEtBQUs7WUFDakQsS0FBQyxVQUFVLE9BQU0sUUFBWSxLQUFLLFFBQVEsS0FBQyxPQUFPLEtBQUssUUFBUSxJQUFHO2dCQUNYLFFBQVksS0FBSzs7Z0JBQXhFLEtBQUMsVUFBVSxNQUFNLEtBQUssRUFBRSxXQUFXLE1BQU0sS0FBSzs7a0JBQzdCLEtBQUssS0FBSyxRQUFRLE1BQU0sS0FBSzs7Z0JBQTlDOztZQUVBLEtBQUssS0FBSyxPQUFPLEtBQUssSUFBRSxLQUFLLE9BQUssUUFBTSxNQUFJLE1BQU0sSUFBRTtZQUNwRCxLQUFLLEtBQUssT0FBTyxLQUFLLElBQUUsS0FBSyxPQUFLLFFBQU0sTUFBSSxNQUFNO1lBQ2xELEtBQUMsS0FBSyxNQUFNLEdBQUcsT0FBTyxLQUFLLEtBQUssUUFBUSxNQUFNOztzQkFFdEM7Ozs7VUFDWCxFQUFFLEtBQUs7UUFDUixLQUFDLFVBQVUsT0FBTyxFQUFFLElBQUUsRUFBRSxLQUFHLEtBQUssV0FBVyxNQUFNLEVBQUUsWUFBVyxXQUFXLE1BQU0sRUFBRTtRQUVqRixPQUFPLFdBQVcsT0FBTyxLQUFDLE9BQU8sR0FBRyxNQUFNO1FBQzFDLE9BQU87UUFDUCxPQUFPLEtBQUssU0FBTyxJQUFFLEtBQUs7UUFDMUIsZUFBYSxVQUFNLEVBQUUsS0FBQyxPQUFLLE1BQU0sS0FBSyxRQUFRLEVBQUUsSUFBRSxFQUFFLEtBQUssS0FBSyxRQUFRLEtBQUcsTUFBTTtRQUMvRSxLQUFPLEtBQUssTUFBTSxLQUFDLFFBQU0sTUFBSSxNQUFNLElBQUU7WUFDL0IsS0FBSzs7OztRQUNYLEtBQUMsSUFBSSxVQUFVLE9BQUssS0FBRyxHQUFHLEtBQUssTUFBTSxJQUFFLEtBQUcsT0FBTyxLQUFHLElBQUksTUFBTSxJQUFFLEtBQUcsT0FBSyxHQUFHO1FBQzNFLEtBQUssSUFBRSxLQUFDLEtBQUssTUFBTSxHQUFHLEdBQUcsS0FBSyxNQUFNO2VBQ3BDLEtBQUMsS0FBSyxNQUFNLEdBQUcsR0FBRyxLQUFLLE1BQU07OztxQkFFakMsd0JBQVcsT0FBTSxHQUFFOzs7O1VBRWQsR0FBRyxNQUFNLEtBQUMsS0FBSztlQUNoQixLQUFDLEtBQUssTUFBTSxLQUFLLE1BQU0sSUFBRSxLQUFHLEtBQUssU0FBTyxLQUFHLE1BQU0sRUFBRSxLQUFLLE1BQU0sS0FBQyxRQUFNLEtBQUMsUUFBTSxNQUFJLE1BQU0sRUFBRSxLQUFLLE1BQU07OztxQkFFdkcsd0JBQVcsTUFBSyxNQUFLOzs7O1dBRWhCLE1BQUssR0FBRSxHQUFFLFFBQVE7UUFDbEIsU0FBUSxTQUFRLEtBQUMsT0FBTyxLQUFDLE9BQU8sS0FBSyxNQUFNLE9BQUs7UUFFaEQsS0FBQyxJQUFJLFFBQVUsS0FBSyxLQUFLLEVBQUUsRUFBRTtZQUNLLEtBQUssVUFBUzs7WUFBaEQsS0FBQyxJQUFJLFVBQVUsTUFBTSxHQUFHLEVBQUUsRUFBRTs7ZUFDNUIsS0FBQyxJQUFJLFFBQVUsTUFBTSxLQUFLLEtBQUssS0FBSyxNQUFNLEtBQUssS0FBSyxPQUFPLEVBQUUsRUFBRTs7O3FCQUVuRSxtQkFBTSxPQUFNLEdBQUUsR0FBRSxNQUFLLElBQUcsUUFBTTs7Ozs0QkFFZDs7O1lBQVI7Z0JBQ08sSUFBSSxLQUFLLElBQUUsUUFBUSxLQUFDLFFBQVEsSUFBRSxRQUFRLEtBQUM7O3VCQUE1Qzs7WUFDRixLQUFLLE1BQU0sV0FBVyxFQUFFLEVBQUUsS0FBSyxHQUFHLEtBQUMsSUFBSSxJQUFFLEtBQUMsT0FBSyxHQUFHLE1BQU0sS0FBSzs7ZUFDakU7OztxQkFJSix5QkFBWTs7OztVQUVQLEdBQUcsTUFBTSxNQUFNO1FBQ2hCLGFBQWMsR0FBRyxLQUFDO1FBQ2xCLG1CQUFnQixFQUFFLEVBQUUsS0FBSyxNQUFNLEtBQUMsT0FBSztRQUNyQyxlQUFjLEVBQUUsS0FBSyxPQUFPLEtBQUMsT0FBSyxLQUFHO1FBQ3JDLFFBQVUsS0FBSyxLQUFLLFdBQVcsUUFBUSxVQUFRLFNBQU87UUFDdEQsS0FBQyxpQkFBZSxFQUFFLFFBQU0sRUFBRSxLQUFDO1FBQzNCLE9BQVUsS0FBSyxPQUFPLEtBQUMsT0FBSyxTQUFPLE1BQUk7UUFFdkMsS0FBQyxLQUFLLE1BQU0sT0FBSyxFQUFFLEVBQUUsUUFBUSxNQUFNLE1BQU07WUFFdEMsU0FBUzs7WUFDUixJQUFJLE9BQUs7Z0NBQ0csV0FBVzs7O2dCQUFuQjtnQkFDQSxJQUFJLElBQUUsS0FBQyxLQUFLLE1BQU0sRUFBRSxPQUFPLEtBQUssS0FBSyxXQUFXLE1BQU0sS0FBSzs7O1FBRW5FLFFBQU8sUUFBUSxZQUFZLEtBQUMsT0FBSyxLQUFLLHdCQUF3QjtRQUM5RCxLQUFDLEtBQUssTUFBTSxPQUFLLFNBQU8sS0FBRyxLQUFLLFNBQU8sRUFBRSxFQUFFLEtBQUssTUFBTTtRQUV0RCxRQUFRLEtBQUMsT0FBSyxTQUFPOzZCQUNMLFdBQVcsY0FBUSxPQUFRLFFBQU0sU0FBTzthQUE3Qzs7WUFBUDtZQUNBLEtBQUMsWUFBWSxNQUFNLE9BQU8sUUFBTSxJQUFFLFVBQVEsR0FBRyxJQUFFLEtBQUssTUFBTSxJQUFFLFVBQVE7Ozs7cUJBRTVFLDBCQUFhLE9BQU0sUUFBTyxHQUFFOzs7O1VBRXZCLEdBQUcsTUFBTSxLQUFDLEtBQUs7UUFDaEIsT0FBVSxJQUFFO1FBQ1osT0FBVSxLQUFLLEtBQUssT0FBSyxNQUFJOzRCQUVkLE9BQU87YUFBWjs7WUFBTjtZQUNBLE1BQU0sTUFBTSxJQUFFLElBQUUsSUFBRSxJQUFFLFFBQU0sS0FBRyxPQUFLO1lBQ2xDLE1BQU0sTUFBTSxJQUFFLEtBQUcsS0FBRyxPQUFLO2dCQUNVLE9BQU8sVUFBUzs7Z0JBQW5ELEtBQUMsSUFBSSxVQUFVLEtBQUssR0FBRyxHQUFHLEdBQUc7O1lBQzdCLEtBQUMsSUFBSSxRQUFRLEtBQUssT0FBTyxLQUFLLE1BQU0sR0FBRyxHQUFHLEdBQUc7O1lBRTlDLE9BQU8sTUFBTSxTQUFTOztZQUNyQixLQUFLLEtBQUMsS0FBSyxNQUFNLElBQUUsRUFBRSxJQUFFLEVBQUUsT0FBTyxLQUFLLE9BQU87bUJBQzFDLEtBQUMsS0FBSyxNQUFNLEtBQUcsRUFBRSxJQUFFLEVBQUUsT0FBTyxLQUFLLE1BQU07O1FBRTdDLEtBQUssT0FBSztRQUNWLEtBQUssSUFBRSxLQUFDLEtBQUssTUFBTSxFQUFFLEVBQUUsT0FBTyxLQUFLLE9BQU87UUFDMUMsS0FBQyxLQUFLLE1BQU0sR0FBRyxFQUFJLE1BQU0sTUFBTSxPQUFPLE9BQU8sTUFBTTtRQUNuRCxLQUFDLEtBQUssTUFBTSxFQUFHLElBQUUsRUFBRSxPQUFPLEtBQUssTUFBTTtzQkFFZixRQUFRLE9BQU8sUUFBUSxRQUFRLE9BQU87OztZQUF2RDtZQUFLOzBCQUNZOztnQkFBbEI7O1lBQ0EsS0FBSyxJQUFFLEtBQUMsS0FBSyxNQUFNLEVBQUUsSUFBRSxFQUFFLEtBQUssTUFBTTtpQ0FDeEI7OztnQkFBUjtnQkFDQSxLQUFLLElBQUUsS0FBQyxLQUFLLE1BQU0sR0FBRyxJQUFFLEVBQUUsS0FBSyxXQUFXLE1BQU07O2dCQUNZLFNBQVEsV0FBWSxPQUFPOztnQkFBM0YsS0FBQyxLQUFLLE1BQU0sR0FBRyxJQUFFLFNBQVMsT0FBTyxNQUFNLEtBQUssT0FBTSxNQUFNOztZQUN4RCxLQUFLOztRQUVULFFBQVEsV0FBVyxNQUFNLE9BQU87c0JBQ3BCOzs7O1FBQ1osT0FBTyxJQUFFLEtBQUMsS0FBSyxNQUFNLEVBQUUsSUFBRSxFQUFFLFFBQVEsTUFBTTtZQUNVLE1BQU0sU0FBUzs7bUJBQWhFLEtBQUMsS0FBSyxNQUFNLEtBQUssSUFBRSxFQUFFLGFBQWEsTUFBTTs7UUFFMUMsS0FBSzs2QkFDTzs7O1lBQVI7WUFDQSxTQUFTLFdBQVcsT0FBTztZQUMzQixPQUFTLE9BQU8sS0FBSyxNQUFNLEtBQUssZUFBTTs7Z0NBQWMsTUFBUyxRQUFRLFFBQVE7O2dCQUMxRSxLQUFHLEtBQUssU0FBUyxJQUFFLE1BQU0sTUFBTSxLQUFHOztnQkFDakMsS0FBSztnQkFDTCxLQUFLOztZQUNULEtBQUssSUFBRSxLQUFDLEtBQUssTUFBTSxHQUFHLElBQUUsRUFBRSxLQUFLLE9BQU87Ozs7V0FoMUJqRDs7O2VBazFCTSJ9
