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
    komet["HAND"] = 3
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
        var _41_56_

        this.term = this.state.cells.screen.t
        this.stage = new stage(this.term)
        this.active = true
        this.size = null
        this.pix = null
        this.mouse = null
        this.view = 'game'
        this.page = 0
        this.best = ((_41_56_=ked.session.get(`${komet.SAVE}▸best`)) != null ? _41_56_ : 0)
        this.deck = kometcards.deck()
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
            return kometcards.encode(card)
        }),tiles:Object.values(this.tiles).map(function (tile)
        {
            return `${tile.x} ${tile.y} ${tile.turn} ${kometcards.encode(tile)}`
        })})
    }

    komet.prototype["resume"] = function ()
    {
        var card, edges, game, hand, kind, level, text, tiles, turn, x, y

        game = ked.session.get(komet.SAVE)
        if (_k_.empty((game != null ? game.tiles : undefined)) || _k_.empty(game.hand))
        {
            return false
        }
        hand = game.hand.map(function (code)
        {
            return kometcards.decode(code)
        })
        tiles = {}
        var list = _k_.list(game.tiles)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            text = list[_a_]
            ;[x,y,turn,kind,edges,level] = text.split(' ')
            card = kometcards.decode(`${kind} ${edges} ${level}`)
            if (!card)
            {
                return false
            }
            tiles[`${x} ${y}`] = this.tileFor(card,parseInt(turn),parseInt(x),parseInt(y))
        }
        if (!tiles['0 0'] || !hand.every(function (card)
            {
                return card
            }))
        {
            return false
        }
        this.tiles = tiles
        this.hand = hand
        this.seed = game.seed
        this.pick = _k_.clamp(0,hand.length - 1,game.pick)
        this.turn = game.turn
        this.hover = null
        this.crowd = new kometcrowd(true)
        while (kometflow.step(this.tiles))
        {
            continue
        }
        this.count()
        return true
    }

    komet.prototype["newGame"] = function ()
    {
        this.tiles = {}
        this.hand = kometcards.START.map(function (code)
        {
            return kometcards.decode(code)
        })
        this.pick = 0
        this.turn = 0
        this.hover = null
        this.seed = util.randInt(1000)
        this.tiles['0 0'] = this.tileFor(kometcards.decode('hub hhhh 1'),0,0,0)
        this.crowd = new kometcrowd
        this.count()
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
        return this.pulse = setTimeout(this.onPulse,komet.BEAT)
    }

    komet.prototype["onPulse"] = function ()
    {
        if (!this.active || !kometflow.step(this.tiles))
        {
            return
        }
        this.count()
        this.flow()
        return post.emit('redraw')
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

    komet.prototype["draw"] = function ()
    {
        return kometcards.draw(this.deck)
    }

    komet.prototype["deal"] = function ()
    {
        var card, i

        while (this.hand.length < komet.HAND)
        {
            card = this.draw()
            for (i = 0; i < 60; i++)
            {
                if (!_k_.empty(this.spots(card)))
                {
                    break
                }
                card = this.draw()
            }
            this.hand.push(card)
        }
        return this.save()
    }

    komet.prototype["build"] = function (x, y)
    {
        var card, turn

        card = this.hand[this.pick]
        turn = this.turnAt(card,x,y)
        if (!(turn != null))
        {
            return false
        }
        this.tiles[`${x} ${y}`] = this.tileFor(card,turn,x,y)
        this.hand.splice(this.pick,1)
        this.turn = 0
        this.deal()
        this.flow()
        return true
    }

    komet.prototype["tileFor"] = function (card, turn, x, y)
    {
        return {kind:card.kind,name:card.name,edges:card.edges,level:card.level,turn:turn,x:x,y:y,has:{}}
    }

    komet.prototype["grow"] = function ()
    {
        var index, order, spots, x, y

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
            case '1':
            case '2':
            case '3':
                this.choose(parseInt(key) - 1)
                break
            case 'a':
                this.grow()
                break
            case 'd':
                this.hand = []
                this.deal()
                break
            case 'n':
                this.newGame()
                this.deal()
                break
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
        var card, i, x, y, _254_23_

        card = this.hand[this.pick]
        ;[x,y] = ((_254_23_=this.hover) != null ? _254_23_ : [0,0])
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
        if (!this.hover)
        {
            return false
        }
        return (this.turnAt(this.hand[this.pick],this.hover[0],this.hover[1]) != null)
    }

    komet.prototype["cardAt"] = function (px, py)
    {
        var i, x, y

        for (i = 0; i < this.hand.length; i++)
        {
            ;[x,y] = this.cardPos(i)
            if ((x <= px && px <= x + this.card) && (y <= py && py <= y + this.card))
            {
                return i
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
        var ch, cols, cw, high, label, reachX, reachY, rows, wide, x, y, _347_14_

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
        this.card = Math.round(this.size * 1.2)
        this.table = (y + rows - Math.ceil(this.card / ch) - label) * ch
        this.midX = Math.round((x + cols / 2) * cw)
        this.midY = Math.round((y * ch + this.table) / 2)
        this.spanX = _k_.max(reachX,Math.floor((cols * cw / this.size - 1) / 2))
        this.spanY = _k_.max(reachY,Math.floor(((this.table - y * ch) / this.size - 1) / 2))
        this.hover = null
        this.sky = this.paintSky()
        this.pix = ((_347_14_=this.pix) != null ? _347_14_ : this.size)
        clearTimeout(this.settle)
        if (this.pix !== this.size)
        {
            this.settle = setTimeout(this.onSettle,komet.CALM)
        }
        return this.deal()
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

    komet.prototype["cardPos"] = function (index)
    {
        var gap, wide

        gap = Math.ceil(this.card / 6)
        wide = this.hand.length * (this.card + gap) - gap
        return [Math.round(this.midX - wide / 2 + index * (this.card + gap)),this.table]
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
        var one, _434_16_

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
        return this.ticker = ((_434_16_=this.ticker) != null ? _434_16_ : setTimeout(this.onTick,komet.TICK))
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

        card = this.hand[this.pick]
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
            return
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

    komet.prototype["paintHand"] = function (cells)
    {
        var card, ch, cw, i, lit, tx, ty, x, y

        ;[cw,ch] = this.term.cellsz
        var list = _k_.list(this.hand)
        for (i = 0; i < list.length; i++)
        {
            card = list[i]
            ;[x,y] = this.cardPos(i)
            lit = i === this.pick
            this.paintCard(card,((lit ? this.turn : 0)),lit,x + this.card / 2,y + this.card / 2)
            tx = Math.round((x + this.card / 2) / cw - card.name.length / 2) - cells.x
            ty = Math.ceil((y + this.card) / ch) - cells.y
            if (lit)
            {
                this.text(cells,tx,ty,card.name,komet.WHITE)
            }
        }
    }

    komet.prototype["paintCard"] = function (card, turn, lit, x, y)
    {
        this.show('card',[Math.round(this.pix * 1.2),lit],x,y,-6)
        if (card.where === 'rock')
        {
            this.show('ground',[this.pix,1],x,y,-5)
        }
        return this.show('tile',[this.pix,card.kind,card.edges,turn,card.level],x,y,-4)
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
        var ch, cw, edges, good, goods, i, px, py, size, step, tx, word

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
        return this.text(cells,x,y + 2,komet.PLACE[module.where],komet.GRAY)
    }

    return komet
})()

export default komet;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9rb21ldC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFRO0lBQUs7O09BQ0wsaUJBQVY7T0FBcUIsaUJBQXJCO09BQWdDLGdCQUFoQzs7T0FDVSxnQkFBQTtPQUFVLGlCQUFBO09BQVcsYUFBQTtPQUFPLFlBQUE7O09BQzVCLGFBQUE7T0FBTyxXQUFBOzs7QUFFM0IsU0FBRDs7SUFFSSxPQUFDLFVBQU87SUFDUixPQUFDLFVBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFVBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFNBQU87SUFDUixPQUFDLFVBQVEsSUFBSSxJQUFJO0lBQ2pCLE9BQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsT0FBQyxTQUFRLElBQUksR0FBRztJQUNoQixPQUFDLFVBQVEsSUFBSSxJQUFJO0lBRWpCLE9BQUMsV0FBUSxJQUFJLElBQUk7SUFDakIsT0FBQyxXQUFRLEdBQUc7SUFDWixPQUFDLFdBQVEsS0FBSyxjQUFjLE1BQU0sV0FBVyxJQUFJO2FBRWpELE9BQUk7O1FBQUQ7Ozs7O1FBRUMsS0FBQyxPQUFTO1FBQ1YsS0FBQyxTQUFTOzs7cUJBRWQ7Ozs7UUFFSSxLQUFDLE9BQVMsS0FBQyxNQUFNLE1BQU0sT0FBTztRQUM5QixLQUFDLFlBQWEsTUFBTSxLQUFDO1FBQ3JCLEtBQUMsU0FBUztRQUNWLEtBQUMsT0FBUztRQUNWLEtBQUMsTUFBUztRQUNWLEtBQUMsUUFBUztRQUNWLEtBQUMsT0FBUztRQUNWLEtBQUMsT0FBUztRQUNWLEtBQUMsaUJBQVMsSUFBSSxRQUFRLE9BQU8sTUFBTSxrQ0FBZTtRQUNsRCxLQUFDLE9BQVMsV0FBVzthQUNILEtBQUM7O1lBQW5CLEtBQUM7O2VBQ0QsS0FBSyxLQUFLOzs7cUJBRWQ7O1FBRUksS0FBQyxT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
