var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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
    komet["SCENE"] = [['hab','hwhp',1,0,0],['dock','h-p-',3,1,0],['solar','pppp',0,2,0],['hub','hphw',1,0,1],['mine','h-p-',3,1,1],['reactor','pppw',3,2,1],['factory','ph-h',0,0,2],['line','hh--',2,1,2],['tank','w-w-',0,2,2],['line','hh--',0,1,3],['farm','h-hw',1,2,3]]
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
        this.tiles[`${x} ${y}`] = {kind:card.kind,edges:card.edges,level:card.level,turn:turn,x:x,y:y}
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
        var card, i, x, y, _201_23_

        card = this.hand[this.pick]
        ;[x,y] = ((_201_23_=this.hover) != null ? _201_23_ : [0,0])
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
        var index, px, py, x, y, _222_62_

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
                    this.look = ((_222_62_=this.lookAt(event.cell[0] - this.state.cells.x)) != null ? _222_62_ : this.look)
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

    komet.prototype["lookOf"] = function (kind, level = 1, look = this.look)
    {
        return (kind === kometlooks.KIND ? look : level)
    }

    komet.prototype["paintTile"] = function (tile, turn, x, y, z)
    {
        return this.put('tile',[this.size,tile.kind,tile.edges,turn,this.lookOf(tile.kind,tile.level)],x,y,z)
    }

    komet.prototype["paintStation"] = function ()
    {
        var key, tile

        for (key in this.tiles)
        {
            tile = this.tiles[key]
            this.paintTile(tile,tile.turn,this.midX + tile.x * this.size,this.midY + tile.y * this.size,(((_k_.in(tile.kind,kometlooks.LARGE)) ? -7 : -8)))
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
        count = _k_.min(6,kometlooks.LOOKS.length)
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
        this.text(cells,left + 1,0,kometcards.module(kometlooks.KIND).name,komet.WHITE)
        hint = `←→ choose ${this.look} of ${kometlooks.LOOKS.length}   space plays   i index`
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
        var ch, cw, edges, kind, lit, module, px, py, size, turn, tx, ty

        ;[cw,ch] = this.term.cellsz
        size = tall * ch
        lit = index === this.look
        px = (cells.x + x + 1) * cw
        py = (cells.y + 4 + 2 * tall) * ch
        tx = this.text(cells,x + 1,2,`${index} `,((lit ? kometlooks.GOLD : komet.GRAY)))
        this.text(cells,tx,2,look.name,((lit ? kometlooks.GOLD : komet.WHITE)))
        this.text(cells,x + 1,3,look.text,komet.GRAY)
        module = kometcards.module(kometlooks.KIND)
        if (module.where !== 'space')
        {
            this.put('ground',[2 * size,1],px + 1.5 * size,(cells.y + 4) * ch + size,-5)
        }
        this.put('tile',[2 * size,module.kind,module.cards[0],0,index],px + 1.5 * size,(cells.y + 4) * ch + size,-4)
        this.put('ground',[3 * size,3],px + 1.5 * size,py + 2.5 * size,-5)
        var list = _k_.list(komet.SCENE)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            kind = list[_a_][0]
            edges = list[_a_][1]
            turn = list[_a_][2]
            tx = list[_a_][3]
            ty = list[_a_][4]
            this.put('tile',[size,kind,edges,turn,this.lookOf(kind,1,index)],px + (tx + 0.5) * size,py + (ty + 0.5) * size,(((_k_.in(kind,kometlooks.LARGE)) ? -3 : -4)))
        }
    }

    return komet
})()

export default komet;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9rb21ldC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFRO0lBQUs7O09BQ0wsaUJBQVY7O09BQ1UsZ0JBQUE7T0FBVSxpQkFBQTtPQUFXLGFBQUE7T0FBTyxZQUFBOztPQUM1QixhQUFBO09BQU8sV0FBQTs7O0FBRTNCLFNBQUQ7O0lBRUksT0FBQyxTQUFPO0lBQ1IsT0FBQyxTQUFPO0lBQ1IsT0FBQyxTQUFPO0lBQ1IsT0FBQyxVQUFPO0lBQ1IsT0FBQyxVQUFRLElBQUksSUFBSTtJQUNqQixPQUFDLFVBQVEsSUFBSSxJQUFJO0lBQ2pCLE9BQUMsU0FBUSxJQUFJLEdBQUc7SUFDaEIsT0FBQyxVQUFRLElBQUksSUFBSTtJQUVqQixPQUFDLFdBQVEsSUFBSSxJQUFJO0lBQ2pCLE9BQUMsV0FBUSxHQUFHO0lBQ1osT0FBQyxXQUFRLEtBQUssY0FBYyxNQUFNLFdBQVcsSUFBSTtJQUVqRCxPQUFDLFlBQ0ksTUFBVSxPQUFPLEVBQUcsRUFBRSxJQUN0QixPQUFVLE9BQU8sRUFBRyxFQUFFLElBQ3RCLFFBQVUsT0FBTyxFQUFHLEVBQUUsSUFDdEIsTUFBVSxPQUFPLEVBQUcsRUFBRSxJQUN0QixPQUFVLE9BQU8sRUFBRyxFQUFFLElBQ3RCLFVBQVUsT0FBTyxFQUFHLEVBQUUsSUFDdEIsVUFBVSxPQUFPLEVBQUcsRUFBRSxJQUN0QixPQUFVLE9BQU8sRUFBRyxFQUFFLElBQ3RCLE9BQVUsT0FBTyxFQUFHLEVBQUUsSUFDdEIsT0FBVSxPQUFPLEVBQUcsRUFBRSxJQUN0QixPQUFVLE9BQU8sRUFBRyxFQUFFO2FBRzNCLE9BQUk7O1FBQUQ7O1FBRUMsS0FBQyxPQUFTO1FBQ1YsS0FBQyxTQUFTOzs7cUJBRWQ7O1FBRUksS0FBQyxPQUFTLEtBQUMsTUFBTSxNQUFNLE9BQU87UUFDOUIsS0FBQyxZQUFhLE1BQU0sS0FBQztRQUNyQixLQUFDLFNBQVM7UUFDVixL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
