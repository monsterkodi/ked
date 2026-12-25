var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var komet

import kxk from "../../../kxk.js"
let post = kxk.post
let util = kxk.util

import kometcards from "../../util/kometcards.js"

import kometiles from "../../util/img/kometiles.js"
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
        this.index = true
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
        if (this.index)
        {
            return this.onIndexKey(key)
        }
        switch (key)
        {
            case 'esc':
                this.quit()
                break
            case 'i':
                this.index = true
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

    komet.prototype["onIndexKey"] = function (key)
    {
        switch (key)
        {
            case 'esc':
                this.quit()
                break
            case 'i':
            case 'space':
            case 'return':
                this.index = false
                break
            case 'right':
            case 'down':
            case 'pagedown':
                this.page += 1
                break
            case 'left':
            case 'up':
            case 'pageup':
                this.page -= 1
                break
        }

        post.emit('redraw')
        return true
    }

    komet.prototype["rotate"] = function (step)
    {
        var card, i, x, y, _175_23_

        card = this.hand[this.pick]
        ;[x,y] = ((_175_23_=this.hover) != null ? _175_23_ : [0,0])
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
        var index, px, py, x, y

        if (event.handled || !this.size || !this.state.cells.isInsideEvent(event))
        {
            return
        }
        if (this.index)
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
        if (this.index)
        {
            return this.paintIndex(cells)
        }
        this.paintStars(cells)
        this.put('asteroid',[Math.round(this.size * komet.ROCK),this.seed],this.midX,this.midY,-9)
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

    komet.prototype["paintTile"] = function (tile, turn, x, y, z)
    {
        return this.put('tile',[this.size,tile.kind,tile.edges,turn],x,y,z)
    }

    komet.prototype["paintStation"] = function ()
    {
        var key, tile

        for (key in this.tiles)
        {
            tile = this.tiles[key]
            this.paintTile(tile,tile.turn,this.midX + tile.x * this.size,this.midY + tile.y * this.size,-8)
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
                this.put('ground',[this.size],x + this.card / 2,y + this.card / 2,-5)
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
                this.put('ground',[size],px,py,-5)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9rb21ldC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFRO0lBQUs7O09BQ0wsaUJBQVY7O09BQ1UsZ0JBQUE7T0FBVSxhQUFBO09BQU8sWUFBQTs7T0FDakIsYUFBQTtPQUFPLFdBQUE7OztBQUUzQixTQUFEOztJQUVJLE9BQUMsU0FBTztJQUNSLE9BQUMsU0FBTztJQUNSLE9BQUMsU0FBTztJQUNSLE9BQUMsVUFBTztJQUNSLE9BQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsT0FBQyxVQUFRLElBQUksSUFBSTtJQUNqQixPQUFDLFNBQVEsSUFBSSxHQUFHO0lBQ2hCLE9BQUMsVUFBUSxJQUFJLElBQUk7SUFFakIsT0FBQyxXQUFRLElBQUksSUFBSTtJQUNqQixPQUFDLFdBQVEsR0FBRztJQUNaLE9BQUMsV0FBUSxLQUFLLGNBQWMsTUFBTSxXQUFXLElBQUk7YUFFakQsT0FBSTs7UUFBRDs7UUFFQyxLQUFDLE9BQVM7UUFDVixLQUFDLFNBQVM7OztxQkFFZDs7UUFFSSxLQUFDLE9BQVMsS0FBQyxNQUFNLE1BQU0sT0FBTztRQUM5QixLQUFDLFlBQWEsTUFBTSxLQUFDO1FBQ3JCLEtBQUMsU0FBUztRQUNWLEtBQUMsT0FBUztRQUNWLEtBQUMsUUFBUztRQUNWLEtBQUMsT0FBUztRQUNWLEtBQUMsT0FBUyxXQUFXO1FBQ3JCLEtBQUM7ZUFDRCxLQUFLLEtBQUs7OztxQkFFZDs7UUFFSSxLQUFDLFNBQVM7VUFDVixLQUFDLGdCQUFELEtBQUMsTUFBTztRQUNSLGFBQWEsS0FBQztlQUNkLEtBQUssS0FBSzs7O3FCQUVkOzthQUVjLEtBQUM7Ozs7UUFDWCxLQUFDLFNBQVM7ZUFDVixLQUFDLFFBQVM7O21CQUFlLEtBQUssS0FBSyxLQUFDLE1BQU0sS0FBQzt1QkFBTTs7O3FCQUVyRDs7ZUFBVyxPQUFPLFVBQVUsS0FBQyxNQUFNOzs7cUJBRW5DOztlQUFlLEtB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
