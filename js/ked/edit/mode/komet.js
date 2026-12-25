var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var komet

import kxk from "../../../kxk.js"
let post = kxk.post
let util = kxk.util

import kometcards from "../../util/kometcards.js"
import kometflow from "../../util/kometflow.js"

import kometcrew from "../../util/img/kometcrew.js"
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
    komet["GOLD"] = [255,196,60]
    komet["SCENE"] = [['hub hhhh 1',0,1,1],['hab hhhh 1',0,0,1],['hab hhhh 1',0,0,0],['tank hwhw 1',1,2,1],['farm hhhw 1',1,2,2],['hab hhhh 1',0,1,2]]
    komet["WALK"] = [[1.3,0.45,0],[1.75,0.3,25],[2.45,0.35,-20],[0.3,2.5,15],[0.72,2.68,-10]]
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
        this.view = 'looks'
        this.look = 1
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
        this.hand = kometcards.START.map(function (code)
        {
            return kometcards.decode(code)
        })
        this.pick = 0
        this.turn = 0
        this.hover = null
        this.seed = util.randInt(1000)
        this.tiles['0 0'] = this.tileFor(kometcards.decode('hub hhhh 1'),0,0,0)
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
                this.view = 'game'
                break
            case 'i':
                this.view = (this.view === 'index' ? 'game' : 'index')
                break
            case 'l':
                this.view = (this.view === 'looks' ? 'game' : 'looks')
                break
        }

        if (this.view === 'looks' && /^\d$/.test(key) && (1 <= parseInt(key) && parseInt(key) <= kometcrew.LOOKS.length))
        {
            this.look = parseInt(key)
        }
        if (step)
        {
            if (this.view === 'looks')
            {
                this.look = _k_.clamp(1,kometcrew.LOOKS.length,this.look + step)
            }
            else
            {
                this.page += step
            }
        }
        this.point()
        post.emit('redraw')
        return true
    }

    komet.prototype["rotate"] = function (step)
    {
        var card, i, x, y, _259_23_

        card = this.hand[this.pick]
        ;[x,y] = ((_259_23_=this.hover) != null ? _259_23_ : [0,0])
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
        var index, px, py, x, y, _284_62_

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
                if (this.view === 'looks')
                {
                    this.look = ((_284_62_=this.lookAt(event.cell[0] - this.state.cells.x)) != null ? _284_62_ : this.look)
                }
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
        if (this.view === 'looks')
        {
            return (this.lookAt(Math.floor(this.mouse[0] / this.term.cellsz[0]) - this.state.cells.x) != null)
        }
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
        var ch, cols, cw, high, label, reachX, reachY, rows, wide, x, y, _355_14_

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
        this.pix = ((_355_14_=this.pix) != null ? _355_14_ : this.size)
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
        if (this.view === 'looks')
        {
            return this.paintLooks(cells)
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

    komet.prototype["grid"] = function ()
    {
        var across, ch, count, cw, skip, tall, wide

        ;[cw,ch] = this.term.cellsz
        count = _k_.min(6,kometcrew.LOOKS.length)
        var list = [6,5,4,3]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            tall = list[_a_]
            wide = Math.ceil(3 * tall * ch / cw) + 1
            if (wide * count <= this.cols && 7 + 5 * tall <= this.rows)
            {
                break
            }
        }
        across = _k_.clamp(1,count,Math.floor(this.cols / wide))
        skip = Math.floor((this.look - 1) / across) * across
        return {tall:tall,wide:wide,across:across,skip:skip,left:_k_.max(0,Math.floor((this.cols - across * wide) / 2))}
    }

    komet.prototype["lookAt"] = function (x)
    {
        var across, index, left, skip, wide

        ;({wide, across, skip, left} = this.grid())
        index = Math.floor((x - left) / wide)
        if (index < 0 || index >= across || skip + index >= kometcrew.LOOKS.length)
        {
            return null
        }
        return skip + index + 1
    }

    komet.prototype["paintLooks"] = function (cells)
    {
        var across, hint, i, left, look, skip, tall, wide

        ;({tall, wide, across, skip, left} = this.grid())
        this.text(cells,left + 1,0,'astronaut',komet.WHITE)
        hint = `←→ choose ${this.look} of ${kometcrew.LOOKS.length}   space plays   i index`
        this.text(cells,left + across * wide - hint.length - 1,0,hint,komet.GRAY)
        var list = _k_.list(kometcrew.LOOKS.slice(skip, skip + across))
        for (i = 0; i < list.length; i++)
        {
            look = list[i]
            this.paintLook(cells,look,skip + i + 1,left + i * wide,tall)
        }
    }

    komet.prototype["paintLook"] = function (cells, look, index, x, tall)
    {
        var ch, cw, lit, px, py, row, size, tx

        ;[cw,ch] = this.term.cellsz
        size = tall * ch
        lit = index === this.look
        px = (cells.x + x + 1) * cw
        py = (cells.y + 4) * ch
        tx = this.text(cells,x + 1,2,`${index} `,((lit ? komet.GOLD : komet.GRAY)))
        this.text(cells,tx,2,look.name,((lit ? komet.GOLD : komet.WHITE)))
        this.text(cells,x + 1,3,look.text,komet.GRAY)
        this.put('crew',[2 * size,index,0],px + 1.5 * size,py + size,-4)
        row = 4 + 2 * tall
        this.put('crew',[2 * ch,index,0],px + 1.1 * size,(cells.y + row + 1) * ch,-4)
        this.text(cells,Math.ceil((px + 1.1 * size) / cw) - cells.x + 3,row,'12',komet.WHITE,2)
        return this.paintScene(index,size,px,(cells.y + row + 3) * ch)
    }

    komet.prototype["paintScene"] = function (index, size, px, py)
    {
        var code, key, spin, tile, tiles, turn, x, y, z

        this.put('ground',[3 * size,3],px + 1.5 * size,py + 1.5 * size,-6)
        tiles = {}
        var list = _k_.list(komet.SCENE)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            code = list[_a_][0]
            turn = list[_a_][1]
            x = list[_a_][2]
            y = list[_a_][3]
            tiles[`${x} ${y}`] = this.tileFor(kometcards.decode(code),turn,x,y)
        }
        for (key in tiles)
        {
            tile = tiles[key]
            z = ((_k_.in(tile.kind,kometlooks.LARGE)) ? -4 : -5)
            this.put('tile',[size,tile.kind,tile.edges,tile.turn,1,true,'pw',kometflow.links(tiles,tile)],px + (tile.x + 0.5) * size,py + (tile.y + 0.5) * size,z)
        }
        var list1 = _k_.list(komet.WALK)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            x = list1[_b_][0]
            y = list1[_b_][1]
            spin = list1[_b_][2]
            this.put('crew',[Math.round(size * 0.42),index,spin],px + x * size,py + y * size,-3)
        }
    }

    return komet
})()

export default komet;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9rb21ldC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFRO0lBQUs7O09BQ0wsaUJBQVY7T0FBcUIsZ0JBQXJCOztPQUNVLGdCQUFBO09BQVUsZ0JBQUE7T0FBVSxpQkFBQTtPQUFXLGFBQUE7T0FBTyxZQUFBOztPQUN0QyxhQUFBO09BQU8sV0FBQTs7O0FBRTNCLFNBQUQ7O0lBRUksT0FBQyxVQUFPO0lBQ1IsT0FBQyxVQUFPO0lBQ1IsT0FBQyxTQUFPO0lBQ1IsT0FBQyxTQUFPO0lBQ1IsT0FBQyxTQUFPO0lBQ1IsT0FBQyxVQUFPO0lBQ1IsT0FBQyxTQUFPO0lBQ1IsT0FBQyxTQUFPO0lBQ1IsT0FBQyxVQUFRLElBQUksSUFBSTtJQUNqQixPQUFDLFVBQVEsSUFBSSxJQUFJO0lBQ2pCLE9BQUMsU0FBUSxJQUFJLEdBQUc7SUFDaEIsT0FBQyxVQUFRLElBQUksSUFBSTtJQUVqQixPQUFDLFdBQVEsSUFBSSxJQUFJO0lBQ2pCLE9BQUMsV0FBUSxHQUFHO0lBQ1osT0FBQyxVQUFRLElBQUksSUFBSTtJQUVqQixPQUFDLFlBQ0ksYUFBYyxFQUFFLEVBQUUsSUFDbEIsYUFBYyxFQUFFLEVBQUUsSUFDbEIsYUFBYyxFQUFFLEVBQUUsSUFDbEIsY0FBYyxFQUFFLEVBQUUsSUFDbEIsY0FBYyxFQUFFLEVBQUUsSUFDbEIsYUFBYyxFQUFFLEVBQUU7SUFHdkIsT0FBQyxXQUFRLElBQUksS0FBSyxJQUFJLEtBQUssSUFBSSxLQUFLLEtBQUssS0FBSyxNQUFNLElBQUksSUFBSSxLQUFLLEtBQUssS0FBSztJQUUzRSxPQUFDLFdBQVEsS0FBSyxjQUFjLE1BQU0sV0FBVyxJQUFJO2FBRWpELE9BQUk7O1FBQUQ7Ozs7UUFFQyxLQUFDLE9BQVM7UUFDVixLQUFDLFNBQVM7OztxQkFFZDs7UUFFSSxLQUFDLE9BQVMsS0FBQyxNQUFNLE1BQU0sT0FBTztRQUM5QixLQUFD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
