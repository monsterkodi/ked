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
    komet["GOOD"] = [250,251,255]
    komet["BAD"] = [255,50,32]
    komet["HINT"] = [138,144,160]
    komet["WHITE"] = [225,228,236]
    komet["BLOCK"] = [44,7]
    komet["PLACE"] = {rock:'on the rock',space:'in space',any:'anywhere'}
    komet["SCENE"] = [['hab','hwhp',1,0,0],['dock','h-p-',3,1,0],['solar','pppp',0,2,0],['hub','hphw',1,0,1],['mine','h-p-',3,1,1],['reactor','pppw',3,2,1],['factory','ph-h',0,0,2],['line','hh--',2,1,2],['tank','w-w-',0,2,2],['line','hh--',0,1,3],['farm','h-hw',1,2,3]]
    komet["PLAY"] = [['dock','h-p-',2,1,0],['tank','w-w-',1,0,1],['farm','h-hw',0,1,1],['hub','hphw',0,1,2],['hab','hwhp',0,1,3]]
    komet["SPOTS"] = [['HINT',0,2],['HINT',2,3],['GOOD',0,1],['BAD',2,2]]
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
        var card, i, x, y, _211_23_

        card = this.hand[this.pick]
        ;[x,y] = ((_211_23_=this.hover) != null ? _211_23_ : [0,0])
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
        var index, px, py, x, y, _232_62_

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
                    this.look = ((_232_62_=this.lookAt(event.cell[0] - this.state.cells.x)) != null ? _232_62_ : this.look)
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
            this.put('frame',[this.size,komet.HINT,this.lookOf('frame')],this.midX + x * this.size,this.midY + y * this.size,-7)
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
        return this.put('frame',[this.size,(((turn != null) ? komet.GOOD : komet.BAD)),this.lookOf('frame')],px,py,-5)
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
        var across, hint, i, left, look, skip, tall, wide, _480_64_, _480_71_

        ;({tall, wide, across, skip, left} = this.grid())
        this.text(cells,left + 1,0,(((_480_71_=((_480_64_=kometcards.module(kometlooks.KIND)) != null ? _480_64_.name : undefined)) != null ? _480_71_ : kometlooks.KIND)),komet.WHITE)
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
        var ch, cw, edges, kind, lit, module, px, py, size, state, turn, tx, ty

        ;[cw,ch] = this.term.cellsz
        size = tall * ch
        lit = index === this.look
        px = (cells.x + x + 1) * cw
        py = (cells.y + 4 + 2 * tall) * ch
        tx = this.text(cells,x + 1,2,`${index} `,((lit ? kometlooks.GOLD : komet.GRAY)))
        this.text(cells,tx,2,look.name,((lit ? kometlooks.GOLD : komet.WHITE)))
        this.text(cells,x + 1,3,look.text,komet.GRAY)
        module = kometcards.module(kometlooks.KIND)
        if ((module != null ? module.where : undefined) !== 'space')
        {
            this.put('ground',[2 * size,1],px + 1.5 * size,(cells.y + 4) * ch + size,-5)
        }
        this.put('ground',[3 * size,3],px + 1.5 * size,py + 2.5 * size,-5)
        if (module)
        {
            this.put('tile',[2 * size,module.kind,module.cards[0],0,index],px + 1.5 * size,(cells.y + 4) * ch + size,-4)
        }
        else
        {
            this.put('frame',[2 * size,komet.GOOD,index],px + 1.5 * size,(cells.y + 4) * ch + size,-4)
            var list = _k_.list(komet.SPOTS)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                state = list[_a_][0]
                tx = list[_a_][1]
                ty = list[_a_][2]
                this.put('frame',[size,komet[state],index],px + (tx + 0.5) * size,py + (ty + 0.5) * size,-2)
            }
        }
        var list1 = _k_.list(((module ? komet.SCENE : komet.PLAY)))
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            kind = list1[_b_][0]
            edges = list1[_b_][1]
            turn = list1[_b_][2]
            tx = list1[_b_][3]
            ty = list1[_b_][4]
            this.put('tile',[size,kind,edges,turn,this.lookOf(kind,1,index)],px + (tx + 0.5) * size,py + (ty + 0.5) * size,(((_k_.in(kind,kometlooks.LARGE)) ? -3 : -4)))
        }
    }

    return komet
})()

export default komet;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9rb21ldC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFRO0lBQUs7O09BQ0wsaUJBQVY7O09BQ1UsZ0JBQUE7T0FBVSxpQkFBQTtPQUFXLGFBQUE7T0FBTyxZQUFBOztPQUM1QixhQUFBO09BQU8sV0FBQTs7O0FBRTNCLFNBQUQ7O0lBRUksT0FBQyxTQUFPO0lBQ1IsT0FBQyxTQUFPO0lBQ1IsT0FBQyxTQUFPO0lBQ1IsT0FBQyxVQUFPO0lBQ1IsT0FBQyxVQUFRLElBQUksSUFBSTtJQUNqQixPQUFDLFVBQVEsSUFBSSxJQUFJO0lBQ2pCLE9BQUMsU0FBUSxJQUFJLEdBQUc7SUFDaEIsT0FBQyxVQUFRLElBQUksSUFBSTtJQUVqQixPQUFDLFdBQVEsSUFBSSxJQUFJO0lBQ2pCLE9BQUMsV0FBUSxHQUFHO0lBQ1osT0FBQyxXQUFRLEtBQUssY0FBYyxNQUFNLFdBQVcsSUFBSTtJQUVqRCxPQUFDLFlBQ0ksTUFBVSxPQUFPLEVBQUcsRUFBRSxJQUN0QixPQUFVLE9BQU8sRUFBRyxFQUFFLElBQ3RCLFFBQVUsT0FBTyxFQUFHLEVBQUUsSUFDdEIsTUFBVSxPQUFPLEVBQUcsRUFBRSxJQUN0QixPQUFVLE9BQU8sRUFBRyxFQUFFLElBQ3RCLFVBQVUsT0FBTyxFQUFHLEVBQUUsSUFDdEIsVUFBVSxPQUFPLEVBQUcsRUFBRSxJQUN0QixPQUFVLE9BQU8sRUFBRyxFQUFFLElBQ3RCLE9BQVUsT0FBTyxFQUFHLEVBQUUsSUFDdEIsT0FBVSxPQUFPLEVBQUcsRUFBRSxJQUN0QixPQUFVLE9BQU8sRUFBRyxFQUFFO0lBRzNCLE9BQUMsV0FDSSxPQUFPLE9BQU8sRUFBRyxFQUFFLElBQ25CLE9BQU8sT0FBTyxFQUFHLEVBQUUsSUFDbkIsT0FBTyxPQUFPLEVBQUcsRUFBRSxJQUNuQixNQUFPLE9BQU8sRUFBRyxFQUFFLElBQ25CLE1BQU8sT0FBTyxFQUFHLEVBQUU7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
