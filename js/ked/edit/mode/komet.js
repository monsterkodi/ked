var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var komet

import kxk from "../../../kxk.js"
let post = kxk.post
let util = kxk.util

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
    komet["COLORS"] = {hub:[226,178,86],hab:[235,215,180],farm:[120,200,90],reactor:[110,220,245],solar:[90,130,240],mine:[240,180,60],factory:[225,130,80],tank:[120,185,240],dock:[220,110,130],line:[150,157,172]}
    komet["NAMES"] = {hub:'landing hub',hab:'habitat',farm:'greenhouse',reactor:'reactor',solar:'solar array',mine:'mine',factory:'factory',tank:'water tank',dock:'space dock',line:'junction'}
    komet["DECK"] = [['hab','h-hp','any'],['hab','hwhp','any'],['hab','hh-p','any'],['hab','h-wp','any'],['farm','h-hw','any'],['farm','h--w','any'],['farm','hwhw','any'],['reactor','p-p-','rock'],['reactor','pppw','rock'],['solar','p-p-','space'],['solar','p---','space'],['mine','h-p-','rock'],['mine','hp--','rock'],['factory','ph-h','any'],['factory','p-hw','any'],['tank','w-w-','any'],['tank','ww-p','any'],['dock','h---','space'],['dock','h-p-','space'],['line','p-p-','any'],['line','pp--','any'],['line','ppp-','any'],['line','w-w-','any'],['line','ww--','any'],['line','www-','any'],['line','h-h-','any'],['line','hh--','any'],['line','hhh-','any'],['line','pwpw','any'],['line','hphp','any'],['line','hwhw','any']]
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
        var edges, kind, where

        ;[kind,edges,where] = komet.DECK[util.randInt(komet.DECK.length)]
        return {kind:kind,edges:edges,where:where}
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
        switch (key)
        {
            case 'esc':
                this.quit()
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

    komet.prototype["rotate"] = function (step)
    {
        var card, i, x, y, _217_23_

        card = this.hand[this.pick]
        ;[x,y] = ((_217_23_=this.hover) != null ? _217_23_ : [0,0])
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

    komet.prototype["paintTile"] = function (tile, turn, x, y, z, space)
    {
        return this.put('tile',[this.size,tile.kind,tile.edges,turn,space],x,y,z)
    }

    komet.prototype["paintStation"] = function ()
    {
        var key, tile

        for (key in this.tiles)
        {
            tile = this.tiles[key]
            this.paintTile(tile,tile.turn,this.midX + tile.x * this.size,this.midY + tile.y * this.size,-8,!this.isRock(tile.x,tile.y))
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
            this.paintTile(card,turn,px,py,-6,!this.isRock(x,y))
        }
        return this.put('frame',[this.size,(((turn != null) ? komet.GOOD : komet.BAD))],px,py,-5)
    }

    komet.prototype["paintHand"] = function (cells)
    {
        var c, card, ch, char, color, cw, i, lit, text, turn, tx, ty, x, y

        ;[cw,ch] = this.term.cellsz
        var list = _k_.list(this.hand)
        for (i = 0; i < list.length; i++)
        {
            card = list[i]
            ;[x,y] = this.cardPos(i)
            lit = i === this.pick
            color = komet.COLORS[card.kind]
            turn = (lit ? this.turn : 0)
            this.put('card',[this.card,color,lit],x + this.card / 2,y + this.card / 2,-5)
            this.paintTile(card,turn,x + this.card / 2,y + this.card / 2,-4,card.where !== 'rock')
            text = komet.NAMES[card.kind]
            tx = Math.round((x + this.card / 2) / cw - text.length / 2) - cells.x
            ty = Math.ceil((y + this.card) / ch) - cells.y
            var list1 = _k_.list(text)
            for (c = 0; c < list1.length; c++)
            {
                char = list1[c]
                cells.add_scaled(tx + c,ty,char,((lit ? color : komet.GRAY)),this.sky[ty * this.cols + tx + c],1,null,'b')
            }
        }
    }

    return komet
})()

export default komet;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9rb21ldC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFRO0lBQUs7O09BQ0wsZ0JBQUE7T0FBVSxhQUFBO09BQU8sWUFBQTs7T0FDakIsYUFBQTtPQUFPLFdBQUE7OztBQUUzQixTQUFEOztJQUVJLE9BQUMsU0FBTztJQUNSLE9BQUMsU0FBTztJQUNSLE9BQUMsU0FBTztJQUNSLE9BQUMsVUFBTztJQUNSLE9BQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsT0FBQyxVQUFRLElBQUksSUFBSTtJQUNqQixPQUFDLFNBQVEsSUFBSSxHQUFHO0lBQ2hCLE9BQUMsVUFBUSxJQUFJLElBQUk7SUFFakIsT0FBQyxZQUNHLEtBQVUsSUFBSSxJQUFJLElBQ2xCLEtBQVUsSUFBSSxJQUFJLEtBQ2xCLE1BQVUsSUFBSSxJQUFJLElBQ2xCLFNBQVUsSUFBSSxJQUFJLEtBQ2xCLE9BQVUsR0FBRyxJQUFJLEtBQ2pCLE1BQVUsSUFBSSxJQUFJLElBQ2xCLFNBQVUsSUFBSSxJQUFJLElBQ2xCLE1BQVUsSUFBSSxJQUFJLEtBQ2xCLE1BQVUsSUFBSSxJQUFJLEtBQ2xCLE1BQVUsSUFBSSxJQUFJO0lBR3RCLE9BQUMsV0FDRyxJQUFTLGNBQ1QsSUFBUyxVQUNULEtBQVMsYUFDVCxRQUFTLFVBQ1QsTUFBUyxjQUNULEtBQVMsT0FDVCxRQUFTLFVBQ1QsS0FBUyxhQUNULEtBQVMsYUFDVCxLQUFTO0lBR2IsT0FBQyxXQUNJLE1BQVUsT0FBTyxRQUNqQixNQUFVLE9BQU8sUUFDakIsTUFBVSxPQUFPLFFBQ2pCLE1BQVUsT0FBTyxRQUNqQixPQUFVLE9BQU8sUUFDakIsT0FBVSxPQUFPLFFBQ2pCLE9BQVUsT0FBTyxRQUNqQixVQUFVLE9BQU8sU0FDakIsVUFBVSxPQUFPLFNBQ2pCLFFBQVUsT0FBTyxVQUNqQixRQUFVLE9BQU8sVUFDakIsT0FBVSxPQUFPLFNBQ2pCLE9BQVUsT0FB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
