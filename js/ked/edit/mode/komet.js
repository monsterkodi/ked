var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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
    komet["SPAN"] = 11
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
        post.emit('redraw')
        return true
    }

    komet.prototype["rotate"] = function (step)
    {
        var card, i, x, y, _235_23_

        card = this.hand[this.pick]
        ;[x,y] = ((_235_23_=this.hover) != null ? _235_23_ : [0,0])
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
            return
        }
        if (this.view !== 'game')
        {
            if (event.type === 'press')
            {
                post.emit('focus',this.state.owner())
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
        return {redraw:true}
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
        var ch, cols, cw, rows, x, y

        ;({x, y, cols, rows} = this.state.cells)
        ;[cw,ch] = this.term.cellsz
        this.cols = cols
        this.rows = rows
        this.size = Math.floor(rows * ch / (komet.SPAN + 2))
        this.card = Math.round(this.size * 1.2)
        this.table = (y + rows - Math.ceil(this.card / ch) - 2) * ch
        this.midX = Math.round((x + cols / 2) * cw)
        this.midY = Math.round((y * ch + this.table) / 2)
        this.spanX = Math.floor((cols * cw / this.size - 1) / 2)
        this.spanY = Math.floor(((this.table - y * ch) / this.size - 1) / 2)
        this.sky = this.paintSky()
        return this.deal()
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

        gap = 20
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
        if (cols < 60 || rows < 24)
        {
            return this.quit()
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
        this.put('asteroid',[Math.round(this.size * komet.ROCK),komet.ROCK,this.seed],this.midX,this.midY,-9)
        this.paintStation()
        this.paintHover()
        this.paintInfo(cells)
        return this.paintHand(cells)
    }

    komet.prototype["put"] = function (kind, args, x, y, z)
    {
        var ch, cw, img

        ;[cw,ch] = this.term.cellsz
        img = kometiles.get(this.term,kind,args)
        return this.stage.show(img,Math.round(x - img.w / 2) / cw,Math.round(y - img.h / 2) / ch,z)
    }

    komet.prototype["paintStars"] = function (cells)
    {
        var ch, color, cw, i, size, x, y

        ;[cw,ch] = this.term.cellsz
        for (i = 0; i < komet.STARS; i++)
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
        var _375_70_

        return this.put('tile',[this.size,tile.kind,tile.edges,tile.turn,(((_375_70_=tile.level) != null ? _375_70_ : 1)),kometflow.isAwake(tile),kometflow.lights(tile)],x,y,z)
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
            this.put('frame',[this.size,komet.HINT],this.midX + x * this.size,this.midY + y * this.size,-7)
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
        return this.put('frame',[this.size,(((turn != null) ? komet.GOOD : komet.BAD))],px,py,-5)
    }

    komet.prototype["paintInfo"] = function (cells)
    {
        var good, goods, missing, tile, tx, word, x, y

        this.text(cells,this.cols - 9,1,'i index',komet.GRAY)
        if (!this.hover)
        {
            return
        }
        ;[x,y] = this.hover
        tile = this.tiles[`${x} ${y}`]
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
            this.paintCard(card,((lit ? this.turn : 0)),lit,this.size,x + this.card / 2,y + this.card / 2)
            tx = Math.round((x + this.card / 2) / cw - card.name.length / 2) - cells.x
            ty = Math.ceil((y + this.card) / ch) - cells.y
            if (lit)
            {
                this.text(cells,tx,ty,card.name,komet.WHITE)
            }
        }
    }

    komet.prototype["paintCard"] = function (card, turn, lit, size, x, y)
    {
        this.put('card',[this.card,lit],x,y,-6)
        if (card.where === 'rock')
        {
            this.put('ground',[size,1],x,y,-5)
        }
        return this.put('tile',[size,card.kind,card.edges,turn,card.level],x,y,-4)
    }

    komet.prototype["text"] = function (cells, x, y, text, fg, scale = 1)
    {
        var char

        var list = _k_.list(text)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            char = list[_a_]
            if (x + scale > this.cols || y + scale > this.rows)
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
        across = _k_.clamp(1,3,Math.floor(this.cols / bw))
        down = _k_.max(1,Math.floor((this.rows - 3) / bh))
        pages = Math.ceil(kometcards.MODULES.length / (across * down))
        this.page = _k_.clamp(0,pages - 1,this.page)
        left = Math.floor((this.cols - across * bw) / 2)
        this.text(cells,left + 1,0,'komet',komet.WHITE,2)
        x = left + 14
        var list = _k_.list(kometcards.LINES)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            line = list[_a_]
            x = 3 + this.text(cells,x,1,`━ ${line[0]}`,kometcards.GOODS[line[1]])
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9rb21ldC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFRO0lBQUs7O09BQ0wsaUJBQVY7T0FBcUIsZ0JBQXJCOztPQUNVLGdCQUFBO09BQVUsaUJBQUE7T0FBVyxhQUFBO09BQU8sWUFBQTs7T0FDNUIsYUFBQTtPQUFPLFdBQUE7OztBQUUzQixTQUFEOztJQUVJLE9BQUMsU0FBTztJQUNSLE9BQUMsU0FBTztJQUNSLE9BQUMsU0FBTztJQUNSLE9BQUMsVUFBTztJQUNSLE9BQUMsU0FBTztJQUNSLE9BQUMsU0FBTztJQUNSLE9BQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsT0FBQyxVQUFRLElBQUksSUFBSTtJQUNqQixPQUFDLFNBQVEsSUFBSSxHQUFHO0lBQ2hCLE9BQUMsVUFBUSxJQUFJLElBQUk7SUFFakIsT0FBQyxXQUFRLElBQUksSUFBSTtJQUNqQixPQUFDLFdBQVEsR0FBRztJQUNaLE9BQUMsV0FBUSxLQUFLLGNBQWMsTUFBTSxXQUFXLElBQUk7YUFFakQsT0FBSTs7UUFBRDs7O1FBRUMsS0FBQyxPQUFTO1FBQ1YsS0FBQyxTQUFTOzs7cUJBRWQ7O1FBRUksS0FBQyxPQUFTLEtBQUMsTUFBTSxNQUFNLE9BQU87UUFDOUIsS0FBQyxZQUFhLE1BQU0sS0FBQztRQUNyQixLQUFDLFNBQVM7UUFDVixLQUFDLE9BQVM7UUFDVixLQUFDLE9BQVM7UUFDVixLQUFDLE9BQVE7UUFDVCxLQUFDLE9BQVMsV0FBVzthQUNILEtBQUM7O1lBQW5CLEtBQUM7O2VBQ0QsS0FBSyxLQUFLOzs7cUJBRWQ7O1FBRUksS0FBQyxTQUFTO1VBQ1YsS0FBQyxnQkFBRCxLQUFDLE1BQU87UUFDUixhQUFhLEtBQUM7UUFDZCxhQUFhLEtBQUM7ZUFDZCxLQUFLLEtBQUs7OztxQkFFZDs7YUFFYyxLQUFDOzs7O1FBQ1gsS0FBQyxTQUFTO1FBQ1YsYUFBYSxLQUFDO2VBQ2QsS0FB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
