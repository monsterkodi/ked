var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var komet

import kxk from "../../../kxk.js"
let post = kxk.post
let util = kxk.util

import kometcards from "../../util/kometcards.js"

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
    komet["GRAY"] = [120,124,145]
    komet["GOOD"] = [120,230,150]
    komet["BAD"] = [240,90,90]
    komet["HINT"] = [110,130,190]
    komet["WHITE"] = [225,228,236]
    komet["BLOCK"] = [44,7]
    komet["PLACE"] = {rock:'on the rock',space:'in space',any:'anywhere'}
    komet["SCENE"] = [['line','h-h-',1,0,0],['line','hhh-',1,1,0],['line','h-h-',1,2,0],['line','ww--',1,0,1],['hab','hwhp',2,1,1],['line','pp--',2,2,1],['line','ww--',0,0,2],['hub','hphw',0,1,2],['line','pp--',3,2,2],['line','p-p-',1,0,3],['hab','hwhp',0,1,3],['line','w-w-',1,2,3]]
    function komet (state)
    {
        this.state = state
    
        this.name = 'komet'
        this.active = false
    }

    komet.prototype["start"] = function ()
    {
        this.term = this.state.cells.screen.t
        this.stage = new stage(this.term)
        this.active = true
        this.size = null
        this.view = 'looks'
        this.look = 1
        this.page = 0
        this.deck = kometcards.deck()
        this.newGame()
        return post.emit('redraw')
    }

    komet.prototype["stop"] = function ()
    {
        this.active = false
        ;(this.stage != null ? this.stage.close() : undefined)
        clearTimeout(this.timer)
        return post.emit('redraw')
    }

    komet.prototype["quit"] = function ()
    {
        if (!this.active)
        {
            return
        }
        this.active = false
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

    komet.prototype["newGame"] = function ()
    {
        this.tiles = {}
        this.hand = []
        this.pick = 0
        this.turn = 0
        this.hover = null
        this.seed = util.randInt(1000)
        return this.tiles['0 0'] = {kind:'hub',edges:'hphw',turn:0,x:0,y:0}
    }

    komet.prototype["isRock"] = function (x, y)
    {
        return x * x + y * y <= 5
    }

    komet.prototype["edge"] = function (tile, side)
    {
        return tile.edges[(side - tile.turn + 4) % 4]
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
            if (mine !== this.edge(other,(side + 2) % 4))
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
        return this.deck[util.randInt(this.deck.length)]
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
        this.tiles[`${x} ${y}`] = {kind:card.kind,edges:card.edges,turn:turn,x:x,y:y}
        this.hand.splice(this.pick,1)
        this.turn = 0
        this.deal()
        return true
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
            case 'l':
                this.view = 'looks'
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
                this.view = 'game'
                break
            case 'i':
                this.view = 'index'
                break
            case 'l':
                this.view = 'looks'
                break
        }

        if (/^\d$/.test(key) && (1 <= parseInt(key) && parseInt(key) <= kometlooks.LOOKS.length))
        {
            this.look = parseInt(key)
        }
        if (step)
        {
            if (this.view === 'looks')
            {
                this.look = _k_.clamp(1,kometlooks.LOOKS.length,this.look + step)
            }
            else
            {
                this.page += step
            }
        }
        post.emit('redraw')
        return true
    }

    komet.prototype["rotate"] = function (step)
    {
        var card, i, x, y, _202_23_

        card = this.hand[this.pick]
        ;[x,y] = ((_202_23_=this.hover) != null ? _202_23_ : [0,0])
        for (i = 1; i <= 4; i++)
        {
            this.turn = (this.turn + step) % 4
            if (!this.hover || this.fits(card,this.turn,x,y))
            {
                return
            }
        }
    }

    komet.prototype["choose"] = function (index)
    {
        if (index >= this.hand.length)
        {
            return
        }
        this.pick = index
        return this.turn = 0
    }

    komet.prototype["mouseItems"] = function ()
    {
        return (this.active ? [this] : [])
    }

    komet.prototype["onMouse"] = function (event)
    {
        var index, px, py, x, y, _223_62_

        if (event.handled || !this.size || !this.state.cells.isInsideEvent(event))
        {
            return
        }
        if (this.view !== 'game')
        {
            if (event.type === 'press')
            {
                post.emit('focus',this.state.owner())
                if (this.view === 'looks')
                {
                    this.look = ((_223_62_=this.lookAt(event.cell[0] - this.state.cells.x)) != null ? _223_62_ : this.look)
                }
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
        this.card = this.size + 24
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
        if (this.view === 'looks')
        {
            return this.paintLooks(cells)
        }
        this.paintStars(cells)
        this.put('asteroid',[Math.round(this.size * komet.ROCK),komet.ROCK,this.seed],this.midX,this.midY,-9)
        this.paintStation()
        this.paintHover()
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

    komet.prototype["lookOf"] = function (kind)
    {
        return (kind === 'hub' ? this.look : 0)
    }

    komet.prototype["paintTile"] = function (tile, turn, x, y, z)
    {
        return this.put('tile',[this.size,tile.kind,tile.edges,turn,this.lookOf(tile.kind)],x,y,z)
    }

    komet.prototype["paintStation"] = function ()
    {
        var key, tile

        for (key in this.tiles)
        {
            tile = this.tiles[key]
            this.paintTile(tile,tile.turn,this.midX + tile.x * this.size,this.midY + tile.y * this.size,((tile.kind === 'hub' ? -7 : -8)))
        }
    }

    komet.prototype["paintHover"] = function ()
    {
        var card, px, py, turn, x, y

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
            this.paintTile(card,turn,px,py,-6)
        }
        return this.put('frame',[this.size,(((turn != null) ? komet.GOOD : komet.BAD))],px,py,-5)
    }

    komet.prototype["paintHand"] = function (cells)
    {
        var card, ch, color, cw, i, lit, turn, tx, ty, x, y

        ;[cw,ch] = this.term.cellsz
        var list = _k_.list(this.hand)
        for (i = 0; i < list.length; i++)
        {
            card = list[i]
            ;[x,y] = this.cardPos(i)
            lit = i === this.pick
            color = card.color
            turn = (lit ? this.turn : 0)
            this.put('card',[this.card,color,lit],x + this.card / 2,y + this.card / 2,-6)
            if (card.where === 'rock')
            {
                this.put('ground',[this.size,1],x + this.card / 2,y + this.card / 2,-5)
            }
            this.paintTile(card,turn,x + this.card / 2,y + this.card / 2,-4)
            tx = Math.round((x + this.card / 2) / cw - card.name.length / 2) - cells.x
            ty = Math.ceil((y + this.card) / ch) - cells.y
            if (lit)
            {
                this.text(cells,tx,ty,card.name,color)
            }
        }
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
            this.put('tile',[size,module.kind,edges,0,this.lookOf(module.kind)],px,py,-4)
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

    komet.prototype["grid"] = function ()
    {
        var across, ch, count, cw, skip, tall, wide

        ;[cw,ch] = this.term.cellsz
        count = kometlooks.LOOKS.length
        var list = [6,5,4,3]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            tall = list[_a_]
            wide = Math.ceil(3 * tall * ch / cw) + 1
            if (wide * count <= this.cols && 5 + 6 * tall <= this.rows)
            {
                break
            }
        }
        across = _k_.clamp(1,count,Math.floor(this.cols / wide))
        skip = Math.floor((this.look - 1) / across) * across
        return {tall:tall,wide:wide,across:across,skip:skip,left:Math.floor((this.cols - across * wide) / 2)}
    }

    komet.prototype["lookAt"] = function (x)
    {
        var across, index, left, skip, wide

        ;({wide, across, skip, left} = this.grid())
        index = Math.floor((x - left) / wide)
        if (index < 0 || index >= across || skip + index >= kometlooks.LOOKS.length)
        {
            return null
        }
        return skip + index + 1
    }

    komet.prototype["paintLooks"] = function (cells)
    {
        var across, hint, i, left, look, skip, tall, wide

        ;({tall, wide, across, skip, left} = this.grid())
        this.text(cells,left + 1,0,'landing hub',komet.WHITE)
        hint = `1-${kometlooks.LOOKS.length} choose   space plays   i index`
        this.text(cells,left + across * wide - hint.length - 1,0,hint,komet.GRAY)
        var list = _k_.list(kometlooks.LOOKS.slice(skip, skip + across))
        for (i = 0; i < list.length; i++)
        {
            look = list[i]
            this.paintLook(cells,look,skip + i + 1,left + i * wide,tall)
        }
    }

    komet.prototype["paintLook"] = function (cells, look, index, x, tall)
    {
        var ch, cw, edges, kind, lit, px, py, size, turn, tx, ty

        ;[cw,ch] = this.term.cellsz
        size = tall * ch
        lit = index === this.look
        px = (cells.x + x + 1) * cw
        py = (cells.y + 4 + 2 * tall) * ch
        tx = this.text(cells,x + 1,2,`${index} `,((lit ? kometlooks.GOLD : komet.GRAY)))
        this.text(cells,tx,2,look.name,((lit ? kometlooks.GOLD : komet.WHITE)))
        this.text(cells,x + 1,3,look.text,komet.GRAY)
        this.put('ground',[2 * size,1],px + 1.5 * size,(cells.y + 4) * ch + size,-5)
        this.put('tile',[2 * size,'hub','hphw',0,index],px + 1.5 * size,(cells.y + 4) * ch + size,-4)
        this.put('ground',[3 * size,3],px + 1.5 * size,py + 2.5 * size,-5)
        var list = _k_.list(komet.SCENE)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            kind = list[_a_][0]
            edges = list[_a_][1]
            turn = list[_a_][2]
            tx = list[_a_][3]
            ty = list[_a_][4]
            this.put('tile',[size,kind,edges,turn,((kind === 'hub' ? index : 0))],px + (tx + 0.5) * size,py + (ty + 0.5) * size,((kind === 'hub' ? -3 : -4)))
        }
    }

    return komet
})()

export default komet;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9rb21ldC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFRO0lBQUs7O09BQ0wsaUJBQVY7O09BQ1UsZ0JBQUE7T0FBVSxpQkFBQTtPQUFXLGFBQUE7T0FBTyxZQUFBOztPQUM1QixhQUFBO09BQU8sV0FBQTs7O0FBRTNCLFNBQUQ7O0lBRUksT0FBQyxTQUFPO0lBQ1IsT0FBQyxTQUFPO0lBQ1IsT0FBQyxTQUFPO0lBQ1IsT0FBQyxVQUFPO0lBQ1IsT0FBQyxVQUFRLElBQUksSUFBSTtJQUNqQixPQUFDLFVBQVEsSUFBSSxJQUFJO0lBQ2pCLE9BQUMsU0FBUSxJQUFJLEdBQUc7SUFDaEIsT0FBQyxVQUFRLElBQUksSUFBSTtJQUVqQixPQUFDLFdBQVEsSUFBSSxJQUFJO0lBQ2pCLE9BQUMsV0FBUSxHQUFHO0lBQ1osT0FBQyxXQUFRLEtBQUssY0FBYyxNQUFNLFdBQVcsSUFBSTtJQUVqRCxPQUFDLFlBQ0ksT0FBTyxPQUFPLEVBQUcsRUFBRSxJQUNuQixPQUFPLE9BQU8sRUFBRyxFQUFFLElBQ25CLE9BQU8sT0FBTyxFQUFHLEVBQUUsSUFDbkIsT0FBTyxPQUFPLEVBQUcsRUFBRSxJQUNuQixNQUFPLE9BQU8sRUFBRyxFQUFFLElBQ25CLE9BQU8sT0FBTyxFQUFHLEVBQUUsSUFDbkIsT0FBTyxPQUFPLEVBQUcsRUFBRSxJQUNuQixNQUFPLE9BQU8sRUFBRyxFQUFFLElBQ25CLE9BQU8sT0FBTyxFQUFHLEVBQUUsSUFDbkIsT0FBTyxPQUFPLEVBQUcsRUFBRSxJQUNuQixNQUFPLE9BQU8sRUFBRyxFQUFFLElBQ25CLE9BQU8sT0FBTyxFQUFHLEVBQUU7YUFHeEIsT0FBSTs7UUFBRDs7UUFFQyxLQUFDLE9BQVM7UUFDVixLQUFDLFNBQVM7OztxQkFFZDs7UUFFSSxLQUFDLE9BQVMsS0FBQyxNQUFNLE1BQU0sT0FBTztRQUM5QixLQUFDLFlBQWEsTUFBTSxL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
