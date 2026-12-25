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
    komet["DOZE"] = [255,170,40]
    komet["LACKS"] = {water:'the pipe is overloaded',power:'the line is overloaded',food:'too many habitats',ore:'too many factories',parts:'too many docks'}
    komet["USERS"] = {food:['habitat','habitats'],ore:['factory','factories'],parts:['dock','docks']}
    komet["PLAIN"] = ['module','modules']
    komet["WHITE"] = [225,228,236]
    komet["WHEEL"] = {up:[0,-0.25],down:[0,0.25],left:[-0.25,0],right:[0.25,0]}
    komet["BLOCK"] = [44,7]
    komet["PLACE"] = {rock:'on the rock',space:'in space',any:'anywhere',built:'on the station'}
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
        var _48_56_

        this.term = this.state.cells.screen.t
        this.stage = new stage(this.term)
        this.active = true
        this.size = null
        this.mouse = null
        this.drag = null
        this.seek = null
        this.view = 'game'
        this.page = 0
        this.best = ((_48_56_=ked.session.get(`${komet.SAVE}▸best`)) != null ? _48_56_ : 0)
        this.pulse = null
        this.over = false
        this.added = {}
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
            return `${tile.x} ${tile.y} ${tile.turn} ${kometcards.encode(tile)} ${(tile.paid ? 1 : 0)} ${kometflow.encodeFed(tile)}`
        })})
    }

    komet.prototype["resume"] = function ()
    {
        var card, edges, fed, game, hand, i, kind, level, offers, old, paid, text, tile, tiles, turn, x, y, _101_28_, _102_30_, _124_54_, _132_34_

        game = ked.session.get(komet.SAVE)
        if (_k_.empty((game != null ? game.tiles : undefined)))
        {
            return false
        }
        hand = (((_101_28_=game.hand) != null ? _101_28_ : [])).map(function (code)
        {
            return kometcards.decode(code)
        })
        offers = (((_102_30_=game.offers) != null ? _102_30_ : [])).map(function (codes)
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
            tile.fed = kometflow.decodeFed(tile,fed)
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
            this.take(card,parseInt(((_124_54_=game.hand[i].split(' ')[3]) != null ? _124_54_ : 1)))
        }
        this.seed = game.seed
        this.pick = _k_.clamp(0,_k_.max(0,this.hand.length - 1),game.pick)
        this.turn = game.turn
        this.hover = null
        this.rocks = (game.rocks ? game.rocks.map(function (code)
        {
            return kometmap.decode(code)
        }) : [kometmap.first(this.seed)])
        ;[this.camX,this.camY] = ((_132_34_=game.view) != null ? _132_34_ : [0,0])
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
        this.added = {}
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
        var tile

        tile = this.tiles[`${x} ${y}`]
        if (card.kind === 'dozer')
        {
            return !_k_.empty((tile)) && tile.kind !== 'hub'
        }
        if (tile)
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

        if (card.kind === 'dozer')
        {
            return Object.values(this.tiles).filter(function (tile)
            {
                return tile.kind !== 'hub'
            }).map(function (tile)
            {
                return [tile.x,tile.y]
            })
        }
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
        var card, code, line, mine, _277_41_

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
            code = kometcards.encode(this.take(line))
            this.added[code] = (((_277_41_=this.added[code]) != null ? _277_41_ : 0)) + 1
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
        this.added = {}
        card.count -= 1
        if (card.count < 1)
        {
            this.hand.splice(this.pick,1)
        }
        this.turn = 0
        if (card.kind === 'dozer')
        {
            this.reclaim(x,y)
        }
        else
        {
            this.tiles[`${x} ${y}`] = this.tileFor(card,turn,x,y)
        }
        this.pick = _k_.clamp(0,_k_.max(0,this.hand.length - 1),this.pick)
        this.save()
        this.flow()
        return true
    }

    komet.prototype["reclaim"] = function (x, y)
    {
        var tile

        tile = this.tiles[`${x} ${y}`]
        delete this.tiles[`${x} ${y}`]
        this.pick = this.hand.indexOf(this.take(kometcards.decode(kometcards.encode(tile))))
        kometflow.drain(this.tiles)
        return this.count()
    }

    komet.prototype["tileFor"] = function (card, turn, x, y)
    {
        return {kind:card.kind,name:card.name,edges:card.edges,level:card.level,turn:turn,x:x,y:y,has:{},paid:false,fed:{}}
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
            if (this.hand[index].kind === 'dozer')
            {
                continue
            }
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
        var card, fixed, i, x, y, _375_23_

        card = this.card()
        if (!card || card.kind === 'dozer')
        {
            return
        }
        ;[x,y] = ((_375_23_=this.hover) != null ? _375_23_ : [0,0])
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
        var _387_42_

        if (!this.hover)
        {
            return this.turn
        }
        return ((_387_42_=this.turnAt(card,this.hover[0],this.hover[1])) != null ? _387_42_ : this.turn)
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
        var ch, cols, cw, high, label, rows, wide, x, y, _506_14_

        ;({x, y, cols, rows} = this.state.cells)
        ;[cw,ch] = this.term.cellsz
        label = (rows < komet.LABEL ? 0 : 2)
        wide = cols * cw / (2 * komet.REACH + 1.1)
        high = (rows - label - 1) * ch / (2 * komet.REACH + 2.3)
        this.cols = cols
        this.rows = rows
        this.ideal = _k_.max(4,Math.floor(_k_.min(wide,high)))
        this.size = ((_506_14_=this.size) != null ? _506_14_ : this.ideal)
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
        var count, hand, left, offered, place, size, space, units, y, _546_36_

        offered = ((_546_36_=(this.offers[0] != null ? this.offers[0].cards : undefined)) != null ? _546_36_ : [])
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
        var cells, moving, x, y, _601_16_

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
            return this.ticker = ((_601_16_=this.ticker) != null ? _601_16_ : setTimeout(this.onTick,((moving ? komet.GLIDE : komet.TICK))))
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
        tx = 3 + this.text(cells,tx + 1,2,`best ${this.best}`,komet.GRAY)
        this.put('asteroid',[2 * ch,komet.ROCK,this.seed,0],(cells.x + tx) * cw + ch,(cells.y + 2) * ch,-4)
        return this.score = this.text(cells,tx + 1 + Math.ceil(2 * ch / cw),1,`${kometmap.goal(this.rocks.length)}`,komet.GRAY,2)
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

    komet.prototype["paintTile"] = function (tile, x, y, z, load = 1)
    {
        return this.put('tile',[this.size,tile.kind,tile.edges,tile.turn,tile.level,kometflow.isAwake(tile),kometflow.lights(tile),kometflow.links(this.tiles,tile),load],x,y,z)
    }

    komet.prototype["paintStation"] = function ()
    {
        var key, load, share, shares, tile

        shares = kometflow.ration(this.tiles).shares
        for (key in this.tiles)
        {
            tile = this.tiles[key]
            share = shares[key]
            load = (share ? Math.round(8 * share.used / share.most) / 8 : ((kometcards.module(tile.kind).feeds ? 0 : 1)))
            this.paintTile(tile,this.midX + tile.x * this.size,this.midY + tile.y * this.size,(((_k_.in(tile.kind,kometlooks.LARGE)) ? -17 : -18)),load)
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
        if (card.kind === 'dozer')
        {
            return this.paintDozer(card)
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
            kometflow.preview(this.tiles,tile)
            this.paintTile(tile,px,py,-15)
        }
        return this.put('frame',[this.size,(((turn != null) ? komet.GOOD : komet.BAD))],px,py,-14)
    }

    komet.prototype["paintDozer"] = function (card)
    {
        var fits, px, py, x, y

        if (!this.hover)
        {
            return
        }
        ;[x,y] = this.hover
        px = this.midX + x * this.size
        py = this.midY + y * this.size
        fits = this.fits(card,0,x,y)
        if (fits)
        {
            this.put('tile',[this.size,'dozer',card.edges,0],px,py,-15)
        }
        return this.put('frame',[this.size,((fits ? komet.DOZE : komet.BAD))],px,py,-14)
    }

    komet.prototype["paintInfo"] = function (cells)
    {
        var good, goods, load, missing, over, ration, share, tile, words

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
        ration = kometflow.ration(this.tiles)
        share = ration.shares[kometflow.key(tile)]
        load = kometflow.load(ration,tile,(((_k_.in('w',tile.edges)) ? 'water' : 'power')))
        words = [[tile.name,komet.WHITE]]
        goods = []
        if (tile.kind === 'line')
        {
            goods = Object.keys(tile.has)
            if ((load != null ? load.supply : undefined))
            {
                goods = goods.filter(function (good)
                {
                    return good !== load.good
                })
            }
            if (_k_.empty((goods)) && !(load != null ? load.supply : undefined))
            {
                words.push(['is empty',komet.GRAY])
            }
            if (!_k_.empty(goods))
            {
                words.push(['carries',komet.GRAY])
            }
        }
        else if (!_k_.empty(missing))
        {
            goods = missing
            words.push(['waits for',komet.GRAY])
        }
        else if (tile.kind === 'hab')
        {
            words.push([`is home to ${kometflow.inhabitants(this.tiles,tile)}`,komet.GRAY])
        }
        else if (!share)
        {
            goods = kometflow.gives(tile)
            words.push(['gives',komet.GRAY])
        }
        var list = _k_.list(goods)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            good = list[_a_]
            words.push([good,kometcards.GOODS[good]])
        }
        if (tile.kind === 'line' && (load != null ? load.supply : undefined))
        {
            words = words.concat(this.loadWords(_k_.min(load.supply,load.users),load.supply,load.good))
        }
        else if (!_k_.empty(missing))
        {
            over = kometflow.overload(ration,tile)
            if (over)
            {
                words.push([komet.LACKS[over],komet.BAD])
            }
        }
        else if (share)
        {
            words = words.concat(this.loadWords(share.used,share.most,kometflow.gives(tile)[0]))
        }
        return this.paintLegend(cells,words)
    }

    komet.prototype["loadWords"] = function (used, most, good)
    {
        var noun, _770_34_

        noun = (((_770_34_=komet.USERS[good]) != null ? _770_34_ : komet.PLAIN))[(most > 1 ? 1 : 0)]
        return [['feeds',komet.GRAY],[`${used} of ${most}`,kometcards.GOODS[good]],[noun,komet.GRAY]]
    }

    komet.prototype["paintLegend"] = function (cells, words)
    {
        var left, wide

        wide = this.widthOf(words)
        left = _k_.max(this.score + 3,Math.round((this.cols - wide) / 2))
        if (left + wide < this.cols)
        {
            return this.paintWords(cells,words,left,2)
        }
        return this.paintWords(cells,words,Math.round((this.cols - wide) / 2),4)
    }

    komet.prototype["widthOf"] = function (words)
    {
        return words.reduce((function (sum, word)
        {
            return sum + word[0].length + 1
        }),-1)
    }

    komet.prototype["paintWords"] = function (cells, words, x, y)
    {
        var ch, color, cw, wide, word

        ;[cw,ch] = this.term.cellsz
        wide = this.widthOf(words)
        x = _k_.clamp(0,_k_.max(0,this.cols - wide),x)
        this.put('plate',[(wide + 2) * cw,ch],(cells.x + x + wide / 2) * cw,(cells.y + y + 0.5) * ch,-5)
        var list = _k_.list(words)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            word = list[_a_][0]
            color = list[_a_][1]
            x = 1 + this.text(cells,x,y,word,color)
        }
    }

    komet.prototype["paintPlan"] = function (cells)
    {
        var card, gain, gains, i, turn, words, x, y

        card = this.card()
        if (!card || !this.hover)
        {
            return false
        }
        ;[x,y] = this.hover
        turn = this.turnAt(card,x,y)
        if (!(turn != null))
        {
            return false
        }
        gains = kometflow.gain(this.tiles,this.tileFor(card,turn,x,y))
        if (_k_.empty(gains))
        {
            return false
        }
        words = [[card.name,komet.WHITE],['adds',komet.GRAY]]
        var list = _k_.list(gains)
        for (i = 0; i < list.length; i++)
        {
            gain = list[i]
            if (i > 0)
            {
                words.push(['and',komet.GRAY])
            }
            if (gain.good === 'crew')
            {
                words.push([`${gain.count} inhabitants`,komet.WHITE])
            }
            else
            {
                words.push([gain.good,kometcards.GOODS[gain.good]])
                words.push([`for ${gain.count}`,komet.WHITE])
            }
        }
        this.paintLegend(cells,words)
        return true
    }

    komet.prototype["paintOffer"] = function (cells)
    {
        var slot

        slot = (this.mouse ? this.slotAt(this.mouse[0],this.mouse[1]) : null)
        if (!(slot != null ? slot.offer : undefined))
        {
            return
        }
        return this.paintLegend(cells,[[kometcards.label(slot.card),komet.WHITE],[kometcards.module(slot.card.kind).text,komet.GRAY]])
    }

    komet.prototype["paintNews"] = function (cells)
    {
        if (!_k_.empty(this.offers))
        {
            return this.paintOffer(cells)
        }
        if (this.paintPlan(cells))
        {
            return
        }
        if (this.over)
        {
            return this.paintLegend(cells,[['station complete',komet.WHITE],['press n to start a new one',komet.GRAY]])
        }
        else if (!this.pulse && !this.hasModules())
        {
            return this.paintLegend(cells,[['no modules left',komet.WHITE],['wake a sleeping one to earn more',komet.GRAY]])
        }
    }

    komet.prototype["paintHand"] = function (cells)
    {
        var a, added, b, ch, cw, lit, offers, slot, slots, tx, ty, words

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
            if (slot.offer)
            {
                continue
            }
            tx = Math.floor((slot.x + slot.size * 0.42) / cw) - cells.x - 1
            ty = Math.floor((slot.y + slot.size * 0.42) / ch) - cells.y
            added = this.added[kometcards.encode(slot.card)]
            if (slot.card.count > 1)
            {
                this.text(cells,tx,ty,`×${slot.card.count}`,komet.WHITE)
            }
            if (added)
            {
                this.text(cells,tx,ty + 1,`+${added}`,kometcards.GOODS.food)
            }
        }
        if (_k_.empty(offers))
        {
            return
        }
        ;[a,b] = offers
        this.paintName(cells,(a.x + b.x) / 2,'choose a card')
        words = [[kometcards.module(this.offers[0].from).name,komet.WHITE],['awoke',komet.GRAY]]
        ty = Math.floor(this.table / ch) - cells.y - 1
        if (ty < 0)
        {
            return
        }
        return this.paintWords(cells,words,Math.round(((a.x + b.x) / cw - this.widthOf(words)) / 2) - cells.x,ty)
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
        var ch, cw, earned, earns, edges, good, goods, i, kind, left, name, px, py, size, step, twin, tx, word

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
            twin = (module.bonus ? ` +${module.bonus} per twin` : '')
            if (word === 'gives' && module.feeds)
            {
                this.text(cells,tx,y + 2,`for ${module.feeds.join('/')}${twin}`,komet.GRAY)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9rb21ldC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFRO0lBQUs7O09BQ0wsaUJBQVY7T0FBcUIsaUJBQXJCO09BQWdDLGdCQUFoQztPQUEwQyxlQUExQzs7T0FDVSxnQkFBQTtPQUFVLGlCQUFBO09BQVcsYUFBQTtPQUFPLFlBQUE7O09BQzVCLGFBQUE7T0FBTyxXQUFBOzs7QUFFM0IsU0FBRDs7SUFFSSxPQUFDLFVBQU87SUFDUixPQUFDLFVBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFVBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFVBQU87SUFDUixPQUFDLFVBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFVBQVEsSUFBSSxJQUFJO0lBQ2pCLE9BQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsT0FBQyxTQUFRLElBQUksR0FBRztJQUNoQixPQUFDLFVBQVEsSUFBSSxJQUFJO0lBQ2pCLE9BQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsT0FBQyxXQUFRLE1BQU0seUJBQXlCLE1BQU0seUJBQXlCLEtBQUssb0JBQW9CLElBQUkscUJBQXFCLE1BQU07SUFDL0gsT0FBQyxXQUFRLE1BQU0sVUFBVSxZQUFZLEtBQUssVUFBVSxhQUFhLE9BQU8sT0FBTztJQUMvRSxPQUFDLFdBQVEsU0FBUztJQUVsQixPQUFDLFdBQVEsSUFBSSxJQUFJO0lBQ2pCLE9BQUMsV0FBUSxJQUFJLEVBQUUsT0FBTyxNQUFNLEVBQUUsTUFBTSxNQUFNLE1BQU0sR0FBRyxPQUFPLEtBQUs7SUFDL0QsT0FBQyxXQUFRLEdBQUc7SUFDWixPQUFDLFdBQVEsS0FBSyxjQUFjLE1BQU0sV0FBVyxJQUFJLFdBQVcsTUFBTTthQUVsRSxPQUFJOztRQUFEOzs7OztRQUVDLEtBQUMsT0FBUztRQUNWLEtBQUMsU0FBUzs7O3FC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
