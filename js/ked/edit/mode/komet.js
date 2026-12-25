var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var komet

import kxk from "../../../kxk.js"
let post = kxk.post
let util = kxk.util

import kometcards from "../../util/kometcards.js"
import kometcrowd from "../../util/kometcrowd.js"
import kometflow from "../../util/kometflow.js"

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
    komet["SAVE"] = 'editor▸komet'
    komet["GRAY"] = [120,124,145]
    komet["GOOD"] = [250,251,255]
    komet["BAD"] = [255,50,32]
    komet["HINT"] = [138,144,160]
    komet["WHITE"] = [225,228,236]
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
        var _40_56_

        this.term = this.state.cells.screen.t
        this.stage = new stage(this.term)
        this.active = true
        this.size = null
        this.pix = null
        this.mouse = null
        this.view = 'game'
        this.page = 0
        this.best = ((_40_56_=ked.session.get(`${komet.SAVE}▸best`)) != null ? _40_56_ : 0)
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
        return ked.session.set(komet.SAVE,{seed:this.seed,pick:this.pick,turn:this.turn,best:this.best,hand:this.hand.map(function (card)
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
        var card, edges, game, hand, i, kind, level, offers, old, paid, text, tile, tiles, turn, x, y, _112_54_, _90_28_, _91_30_

        game = ked.session.get(komet.SAVE)
        if (_k_.empty((game != null ? game.tiles : undefined)))
        {
            return false
        }
        hand = (((_90_28_=game.hand) != null ? _90_28_ : [])).map(function (code)
        {
            return kometcards.decode(code)
        })
        offers = (((_91_30_=game.offers) != null ? _91_30_ : [])).map(function (codes)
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
            this.take(card,parseInt(((_112_54_=game.hand[i].split(' ')[3]) != null ? _112_54_ : 1)))
        }
        this.seed = game.seed
        this.pick = _k_.clamp(0,_k_.max(0,this.hand.length - 1),game.pick)
        this.turn = game.turn
        this.hover = null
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
        this.tiles['0 0'] = this.tileFor(kometcards.decode('hub hhhh 1'),0,0,0)
        this.crowd = new kometcrowd
        this.count()
        this.save()
        return this.flow()
    }

    komet.prototype["count"] = function ()
    {
        this.crew = kometflow.population(this.tiles)
        if (this.crew <= this.best)
        {
            return
        }
        this.best = this.crew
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

    komet.prototype["isRock"] = function (x, y)
    {
        return x * x + y * y <= 5
    }

    komet.prototype["fits"] = function (card, turn, x, y)
    {
        if (this.tiles[`${x} ${y}`] || Math.abs(x) > this.spanX || Math.abs(y) > this.spanY)
        {
            return false
        }
        if (card.where === ((this.isRock(x,y) ? 'space' : 'rock')))
        {
            return false
        }
        return kometflow.fits(this.tiles,{edges:card.edges,turn:turn,x:x,y:y})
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
        var card, i, x, y, _323_23_

        card = this.card()
        if (!card)
        {
            return
        }
        ;[x,y] = ((_323_23_=this.hover) != null ? _323_23_ : [0,0])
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
        var index, px, py, x, y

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
        x = Math.round((px - this.midX) / this.size)
        y = Math.round((py - this.midY) / this.size)
        this.hover = ((py < this.table && Math.abs(x) <= this.spanX && Math.abs(y) <= this.spanY) ? [x,y] : null)
        if (event.type === 'press')
        {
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
            else if (this.hover)
            {
                this.build(x,y)
            }
        }
        if (event.type !== 'drag')
        {
            this.point()
        }
        return {redraw:true}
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
        var half, slot

        var list = _k_.list(this.slots())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            slot = list[_a_]
            if (!_k_.empty((this.offers)) && !slot.offer)
            {
                continue
            }
            half = slot.size / 2
            if (Math.abs(px - slot.x) <= half && Math.abs(py - slot.y) <= half)
            {
                return slot.index
            }
        }
        return null
    }

    komet.prototype["onWheel"] = function (event)
    {
        if (this.state.cells.isInsideEvent(event))
        {
            return {redraw:true}
        }
    }

    komet.prototype["measure"] = function ()
    {
        var ch, cols, cw, high, label, reachX, reachY, rows, wide, x, y, _418_14_

        ;({x, y, cols, rows} = this.state.cells)
        ;[cw,ch] = this.term.cellsz
        reachX = this.reach('x')
        reachY = this.reach('y')
        label = (rows < komet.LABEL ? 0 : 2)
        wide = cols * cw / (2 * reachX + 1.1)
        high = (rows - label - 1) * ch / (2 * reachY + 2.3)
        this.cols = cols
        this.rows = rows
        this.size = _k_.max(4,Math.floor(_k_.min(wide,high)))
        this.wide = Math.round(this.size * 1.2)
        this.table = (y + rows - Math.ceil(this.wide / ch) - label) * ch
        this.midX = Math.round((x + cols / 2) * cw)
        this.midY = Math.round((y * ch + this.table) / 2)
        this.spanX = _k_.max(reachX,Math.floor((cols * cw / this.size - 1) / 2))
        this.spanY = _k_.max(reachY,Math.floor(((this.table - y * ch) / this.size - 1) / 2))
        this.hover = null
        this.sky = this.paintSky()
        this.pix = ((_418_14_=this.pix) != null ? _418_14_ : this.size)
        clearTimeout(this.settle)
        if (this.pix !== this.size)
        {
            this.settle = setTimeout(this.onSettle,komet.CALM)
        }
        return this.check()
    }

    komet.prototype["onSettle"] = function ()
    {
        if (!this.active)
        {
            return
        }
        this.pix = this.size
        return post.emit('redraw')
    }

    komet.prototype["reach"] = function (key)
    {
        return Object.values(this.tiles).reduce((function (far, tile)
        {
            return _k_.max(far,Math.abs(tile[key]))
        }),komet.REACH)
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
        var count, hand, left, offered, place, size, space, units, y, _447_36_

        offered = ((_447_36_=(this.offers[0] != null ? this.offers[0].cards : undefined)) != null ? _447_36_ : [])
        space = ((!_k_.empty((offered)) && !_k_.empty((this.hand))) ? 0.6 : 0)
        count = this.hand.length + offered.length
        units = count * 7 / 6 - 1 / 6 + space
        size = _k_.min(this.wide,(this.cols - 2) * this.term.cellsz[0] / units)
        left = this.midX - units * size / 2 + size / 2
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
        var cells, x, y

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
        this.paintStars(cells)
        this.show('asteroid',[Math.round(this.pix * komet.ROCK),komet.ROCK,this.seed],this.midX,this.midY,-9)
        this.paintStation()
        this.paintHover()
        this.paintCrowd()
        this.paintCount(cells)
        this.paintInfo(cells)
        return this.paintHand(cells)
    }

    komet.prototype["onTick"] = function ()
    {
        this.ticker = null
        if (!this.active || this.view !== 'game')
        {
            return
        }
        this.crowd.step()
        return post.emit('redraw')
    }

    komet.prototype["paintCrowd"] = function ()
    {
        var one, _514_16_

        this.crowd.follow(this.tiles,this.spanX,this.spanY)
        if (_k_.empty(this.crowd.floaters))
        {
            return
        }
        var list = _k_.list(this.crowd.floaters)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            one = list[_a_]
            this.show('float',[Math.round(this.pix * 0.45),this.crowd.frame(one)],this.midX + one.x * this.size,this.midY + one.y * this.size,-5)
        }
        return this.ticker = ((_514_16_=this.ticker) != null ? _514_16_ : setTimeout(this.onTick,komet.TICK))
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
        return this.text(cells,tx + 1,2,`best ${this.best}`,komet.GRAY)
    }

    komet.prototype["show"] = function (kind, args, x, y, z)
    {
        return this.put(kind,args,x,y,z,this.size / this.pix)
    }

    komet.prototype["put"] = function (kind, args, x, y, z, zoom = 1)
    {
        var cells, ch, cw, h, img, left, slack, top, w

        ;[cw,ch] = this.term.cellsz
        cells = this.state.cells
        img = kometiles.get(this.term,kind,args)
        w = img.w * zoom
        h = img.h * zoom
        left = Math.round(x - w / 2)
        top = Math.round(y - h / 2)
        slack = this.size * 0.15
        if (left < cells.x * cw - slack || left + w > (cells.x + this.cols) * cw + slack)
        {
            return
        }
        if (top < cells.y * ch - slack || top + h > (cells.y + this.rows) * ch + slack)
        {
            return
        }
        return this.stage.show(img,left / cw,top / ch,z,zoom)
    }

    komet.prototype["paintStars"] = function (cells)
    {
        var ch, color, cw, i, size, x, y

        ;[cw,ch] = this.term.cellsz
        for (i = 0; i < Math.ceil(komet.STARS * _k_.min(1,this.cols * this.rows / 7000)); i++)
        {
            size = 3 + Math.floor(9 * sprite.hash(i,3,this.seed) ** 5)
            color = [[255,255,255],[170,200,255],[255,214,170]][Math.floor(3 * sprite.hash(i,4,this.seed))]
            x = cells.x * cw + 20 + sprite.hash(i,1,this.seed) * (this.cols * cw - 40)
            y = cells.y * ch + 20 + sprite.hash(i,2,this.seed) * (this.rows * ch - 40)
            this.put('star',[size,color],x,y,-10)
        }
    }

    komet.prototype["paintTile"] = function (tile, x, y, z)
    {
        return this.show('tile',[this.pix,tile.kind,tile.edges,tile.turn,tile.level,kometflow.isAwake(tile),kometflow.lights(tile),kometflow.links(this.tiles,tile)],x,y,z)
    }

    komet.prototype["paintStation"] = function ()
    {
        var key, tile

        for (key in this.tiles)
        {
            tile = this.tiles[key]
            this.paintTile(tile,this.midX + tile.x * this.size,this.midY + tile.y * this.size,(((_k_.in(tile.kind,kometlooks.LARGE)) ? -7 : -8)))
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
            this.show('frame',[this.pix,komet.HINT],this.midX + x * this.size,this.midY + y * this.size,-7)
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
            this.paintTile(tile,px,py,-6)
        }
        return this.show('frame',[this.pix,(((turn != null) ? komet.GOOD : komet.BAD))],px,py,-5)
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
        var card, size, x, y, zoom

        ;({card, x, y, size} = slot)
        zoom = (size / this.wide) * (this.size / this.pix)
        this.put('card',[Math.round(this.pix * 1.2),lit],x,y,-6,zoom)
        if (card.where === 'rock')
        {
            this.put('ground',[this.pix,1],x,y,-5,zoom)
        }
        return this.put('tile',[this.pix,card.kind,card.edges,turn,card.level],x,y,-4,zoom)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9rb21ldC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFRO0lBQUs7O09BQ0wsaUJBQVY7T0FBcUIsaUJBQXJCO09BQWdDLGdCQUFoQzs7T0FDVSxnQkFBQTtPQUFVLGlCQUFBO09BQVcsYUFBQTtPQUFPLFlBQUE7O09BQzVCLGFBQUE7T0FBTyxXQUFBOzs7QUFFM0IsU0FBRDs7SUFFSSxPQUFDLFVBQU87SUFDUixPQUFDLFVBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFVBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFVBQVEsSUFBSSxJQUFJO0lBQ2pCLE9BQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsT0FBQyxTQUFRLElBQUksR0FBRztJQUNoQixPQUFDLFVBQVEsSUFBSSxJQUFJO0lBRWpCLE9BQUMsV0FBUSxJQUFJLElBQUk7SUFDakIsT0FBQyxXQUFRLEdBQUc7SUFDWixPQUFDLFdBQVEsS0FBSyxjQUFjLE1BQU0sV0FBVyxJQUFJO2FBRWpELE9BQUk7O1FBQUQ7Ozs7O1FBRUMsS0FBQyxPQUFTO1FBQ1YsS0FBQyxTQUFTOzs7cUJBRWQ7Ozs7UUFFSSxLQUFDLE9BQVMsS0FBQyxNQUFNLE1BQU0sT0FBTztRQUM5QixLQUFDLFlBQWEsTUFBTSxLQUFDO1FBQ3JCLEtBQUMsU0FBUztRQUNWLEtBQUMsT0FBUztRQUNWLEtBQUMsTUFBUztRQUNWLEtBQUMsUUFBUztRQUNWLEtBQUMsT0FBUztRQUNWLEtBQUMsT0FBUztRQUNWLEtBQUMsaUJBQVMsSUFBSSxRQUFRLE9BQU8sTUFBTSxrQ0FBZTtRQUNsRCxLQUFDLFFBQVM7UUFDVixLQUFDLE9BQVM7YUFDUSxLQUFDOztZQUFuQixLQUFDOztlQUNELEtBQUssS0FBSzs7O3FCQUVkOztRQUVJLEtBQUMsU0FBUztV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
