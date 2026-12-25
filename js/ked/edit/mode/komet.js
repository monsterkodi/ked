var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var komet

import kxk from "../../../kxk.js"
let post = kxk.post
let util = kxk.util

import kometcards from "../../util/kometcards.js"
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
    
        this["onSettle"] = this["onSettle"].bind(this)
        this["onPulse"] = this["onPulse"].bind(this)
        this.name = 'komet'
        this.active = false
    }

    komet.prototype["start"] = function ()
    {
        this.term = this.state.cells.screen.t
        this.stage = new stage(this.term)
        this.active = true
        this.size = null
        this.pix = null
        this.mouse = null
        this.view = 'game'
        this.page = 0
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
        return ked.session.set(komet.SAVE,{seed:this.seed,pick:this.pick,turn:this.turn,hand:this.hand.map(function (card)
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
        while (kometflow.step(this.tiles))
        {
            continue
        }
        return true
    }

    komet.prototype["newGame"] = function ()
    {
        this.tiles = {}
        this.hand = []
        this.pick = 0
        this.turn = 0
        this.hover = null
        this.seed = util.randInt(1000)
        this.tiles['0 0'] = {kind:'hub',name:'landing hub',edges:'hphw',turn:0,x:0,y:0,has:{}}
        return this.flow()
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
        this.flow()
        return post.emit('redraw')
    }

    komet.prototype["isRock"] = function (x, y)
    {
        return x * x + y * y <= 5
    }

    komet.prototype["fits"] = function (card, turn, x, y)
    {
        var dir, dx, dy, mine, other, side, touching

        if (this.tiles[`${x} ${y}`] || Math.abs(x) > this.spanX || Math.abs(y) > this.spanY)
        {
            return false
        }
        if (card.where === ((this.isRock(x,y) ? 'space' : 'rock')))
        {
            return false
        }
        touching = false
        var list = _k_.list(kometiles.DIRS)
        for (side = 0; side < list.length; side++)
        {
            dir = list[side]
            ;[dx,dy] = dir
            other = this.tiles[`${x + dx} ${y + dy}`]
            if (!other)
            {
                continue
            }
            mine = card.edges[(side - turn + 4) % 4]
            if (mine !== kometflow.edge(other,(side + 2) % 4))
            {
                return false
            }
            if (mine !== '-')
            {
                touching = true
            }
        }
        return touching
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
        var card, i, x, y, _244_23_

        card = this.hand[this.pick]
        ;[x,y] = ((_244_23_=this.hover) != null ? _244_23_ : [0,0])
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
        var ch, cols, cw, high, label, reachX, reachY, rows, wide, x, y, _337_14_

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
        this.pix = ((_337_14_=this.pix) != null ? _337_14_ : this.size)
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
        this.paintInfo(cells)
        return this.paintHand(cells)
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
        var _437_70_

        return this.show('tile',[this.pix,tile.kind,tile.edges,tile.turn,(((_437_70_=tile.level) != null ? _437_70_ : 1)),kometflow.isAwake(tile),kometflow.lights(tile)],x,y,z)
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
        if (this.cols >= 70 || !tile)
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
        else
        {
            goods = kometflow.gives(tile)
            word = 'gives'
        }
        tx = 1 + this.text(cells,2,1,tile.name,komet.WHITE)
        tx = 1 + this.text(cells,tx,1,word,komet.GRAY)
        var list = _k_.list(goods)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            good = list[_a_]
            tx = 1 + this.text(cells,tx,1,good,kometcards.GOODS[good])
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9rb21ldC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFRO0lBQUs7O09BQ0wsaUJBQVY7T0FBcUIsZ0JBQXJCOztPQUNVLGdCQUFBO09BQVUsaUJBQUE7T0FBVyxhQUFBO09BQU8sWUFBQTs7T0FDNUIsYUFBQTtPQUFPLFdBQUE7OztBQUUzQixTQUFEOztJQUVJLE9BQUMsVUFBTztJQUNSLE9BQUMsVUFBTztJQUNSLE9BQUMsU0FBTztJQUNSLE9BQUMsU0FBTztJQUNSLE9BQUMsU0FBTztJQUNSLE9BQUMsVUFBTztJQUNSLE9BQUMsU0FBTztJQUNSLE9BQUMsU0FBTztJQUNSLE9BQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsT0FBQyxVQUFRLElBQUksSUFBSTtJQUNqQixPQUFDLFNBQVEsSUFBSSxHQUFHO0lBQ2hCLE9BQUMsVUFBUSxJQUFJLElBQUk7SUFFakIsT0FBQyxXQUFRLElBQUksSUFBSTtJQUNqQixPQUFDLFdBQVEsR0FBRztJQUNaLE9BQUMsV0FBUSxLQUFLLGNBQWMsTUFBTSxXQUFXLElBQUk7YUFFakQsT0FBSTs7UUFBRDs7OztRQUVDLEtBQUMsT0FBUztRQUNWLEtBQUMsU0FBUzs7O3FCQUVkOztRQUVJLEtBQUMsT0FBUyxLQUFDLE1BQU0sTUFBTSxPQUFPO1FBQzlCLEtBQUMsWUFBYSxNQUFNLEtBQUM7UUFDckIsS0FBQyxTQUFTO1FBQ1YsS0FBQyxPQUFTO1FBQ1YsS0FBQyxNQUFTO1FBQ1YsS0FBQyxRQUFTO1FBQ1YsS0FBQyxPQUFTO1FBQ1YsS0FBQyxPQUFTO1FBQ1YsS0FBQyxPQUFTLFdBQVc7YUFDSCxLQUFDOztZQUFuQixLQUFDOztlQUNELEtBQUssS0FBSzs7O3FCQUVkOztRQUVJLEtBQUMsU0FBUztVQUNWLEtBQUMsZ0JBQUQsS0FBQyxNQUFPO1FBQ1IsYUFBYSxLQUFDO1FBQ2QsYUFBYSxLQUFDO1FBQ2QsYUFBYSxLQUFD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
