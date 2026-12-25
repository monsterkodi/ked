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
    komet["HANDS"] = [['mine','hab','reactor'],['tank','farm','dock'],['solar','factory','line']]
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
        var card, i, x, y, _203_23_

        card = this.hand[this.pick]
        ;[x,y] = ((_203_23_=this.hover) != null ? _203_23_ : [0,0])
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
        var index, px, py, x, y, _224_62_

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
                    this.look = ((_224_62_=this.lookAt(event.cell[0] - this.state.cells.x)) != null ? _224_62_ : this.look)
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
        var card, ch, cw, i, lit, tx, ty, x, y

        ;[cw,ch] = this.term.cellsz
        var list = _k_.list(this.hand)
        for (i = 0; i < list.length; i++)
        {
            card = list[i]
            ;[x,y] = this.cardPos(i)
            lit = i === this.pick
            this.paintCard(card,((lit ? this.turn : 0)),lit,this.size,x + this.card / 2,y + this.card / 2,this.lookOf('card'))
            tx = Math.round((x + this.card / 2) / cw - card.name.length / 2) - cells.x
            ty = Math.ceil((y + this.card) / ch) - cells.y
            if (lit)
            {
                this.text(cells,tx,ty,card.name,komet.WHITE)
            }
        }
    }

    komet.prototype["paintCard"] = function (card, turn, lit, size, x, y, look)
    {
        var chip, rock, wide

        wide = Math.round(size * 1.2)
        chip = kometlooks.LOOKS[look - 1].chip
        rock = card.where === 'rock'
        if (rock)
        {
            this.put('ground',[((chip ? Math.round(wide * 0.92) : size)),1],x,y,((chip ? -6 : -5)))
        }
        this.put('card',[wide,lit,((chip && rock ? 2 : look))],x,y,((chip ? -5 : -6)))
        return this.put('tile',[size,card.kind,card.edges,turn,this.lookOf(card.kind,card.level)],x,y,-4)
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
        var across, hint, i, left, look, skip, tall, wide, _478_64_, _478_71_

        ;({tall, wide, across, skip, left} = this.grid())
        this.text(cells,left + 1,0,(((_478_71_=((_478_64_=kometcards.module(kometlooks.KIND)) != null ? _478_64_.name : undefined)) != null ? _478_71_ : kometlooks.KIND)),komet.WHITE)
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
        if (!module)
        {
            return this.paintHands(index,size,px,(cells.y + 4) * ch)
        }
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

    komet.prototype["paintHands"] = function (look, size, px, py)
    {
        var cardOf, hand, i, kind, row

        cardOf = function (kind)
        {
            var module

            module = kometcards.module(kind)
            return {kind:kind,edges:module.cards[0],where:module.where,level:1}
        }
        this.paintCard(cardOf('mine'),0,true,Math.round(1.8 * size),px + 1.5 * size,py + 1.1 * size,look)
        var list = _k_.list(komet.HANDS)
        for (row = 0; row < list.length; row++)
        {
            hand = list[row]
            var list1 = _k_.list(hand)
            for (i = 0; i < list1.length; i++)
            {
                kind = list1[i]
                this.paintCard(cardOf(kind),0,i === row,Math.round(0.8 * size),px + (i + 0.5) * size,py + (2.9 + 1.15 * row) * size,look)
            }
        }
    }

    return komet
})()

export default komet;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9rb21ldC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFRO0lBQUs7O09BQ0wsaUJBQVY7O09BQ1UsZ0JBQUE7T0FBVSxpQkFBQTtPQUFXLGFBQUE7T0FBTyxZQUFBOztPQUM1QixhQUFBO09BQU8sV0FBQTs7O0FBRTNCLFNBQUQ7O0lBRUksT0FBQyxTQUFPO0lBQ1IsT0FBQyxTQUFPO0lBQ1IsT0FBQyxTQUFPO0lBQ1IsT0FBQyxVQUFPO0lBQ1IsT0FBQyxVQUFRLElBQUksSUFBSTtJQUNqQixPQUFDLFVBQVEsSUFBSSxJQUFJO0lBQ2pCLE9BQUMsU0FBUSxJQUFJLEdBQUc7SUFDaEIsT0FBQyxVQUFRLElBQUksSUFBSTtJQUVqQixPQUFDLFdBQVEsSUFBSSxJQUFJO0lBQ2pCLE9BQUMsV0FBUSxHQUFHO0lBQ1osT0FBQyxXQUFRLEtBQUssY0FBYyxNQUFNLFdBQVcsSUFBSTtJQUVqRCxPQUFDLFlBQ0ksTUFBVSxPQUFPLEVBQUcsRUFBRSxJQUN0QixPQUFVLE9BQU8sRUFBRyxFQUFFLElBQ3RCLFFBQVUsT0FBTyxFQUFHLEVBQUUsSUFDdEIsTUFBVSxPQUFPLEVBQUcsRUFBRSxJQUN0QixPQUFVLE9BQU8sRUFBRyxFQUFFLElBQ3RCLFVBQVUsT0FBTyxFQUFHLEVBQUUsSUFDdEIsVUFBVSxPQUFPLEVBQUcsRUFBRSxJQUN0QixPQUFVLE9BQU8sRUFBRyxFQUFFLElBQ3RCLE9BQVUsT0FBTyxFQUFHLEVBQUUsSUFDdEIsT0FBVSxPQUFPLEVBQUcsRUFBRSxJQUN0QixPQUFVLE9BQU8sRUFBRyxFQUFFO0lBRzNCLE9BQUMsWUFBUyxPQUFPLE1BQU0sWUFBWSxPQUFPLE9BQU8sU0FBUyxRQUFRLFVBQVU7YUFFNUUsT0FBSTs7UUFBRDs7UUFFQyxLQUFDLE9BQVM7UUFDVixLQUFDLFNBQVM7OztxQkFFZDs7UUFFSSxLQUFDLE9BQVMsS0FBQyxNQUFNLE1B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
