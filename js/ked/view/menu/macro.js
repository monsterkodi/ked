var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var macro

import kxk from "../../../kxk.js"
let post = kxk.post
let slash = kxk.slash

import belt from "../../edit/tool/belt.js"

import editor from "../../edit/editor.js"

import config from "../../util/config.js"

import theme from "../../theme/theme.js"

import inputchoice from "./inputchoice.js"


macro = (function ()
{
    _k_.extend(macro, inputchoice)
    function macro (screen, editor)
    {
        this.screen = screen
        this.editor = editor
    
        this["modeState"] = this["modeState"].bind(this)
        this["runMenuChoice"] = this["runMenuChoice"].bind(this)
        this["hide"] = this["hide"].bind(this)
        this["show"] = this["show"].bind(this)
        this["arrange"] = this["arrange"].bind(this)
        macro.__super__.constructor.call(this,this.screen,'macro')
    }

    macro.prototype["arrange"] = function ()
    {
        var c, h, ih, iz, scx, scy, w, x, y

        w = _k_.max(20,this.width + 2 + 1)
        c = this.choices.numChoices()
        ih = (this.inputIsActive() ? 2 : 0)
        iz = _k_.max(0,ih - 1)
        h = c + 2 + ih
        scy = parseInt(this.screen.rows / 2)
        y = parseInt(scy - (c + 2) / 2)
        y -= ih
        scx = parseInt(this.screen.cols / 2)
        x = parseInt(scx - w / 2)
        this.input.layout(x + 2,y + 1,w - 4,iz)
        this.choices.layout(x + 1,y + 1 + ih,w - 2,c)
        return this.cells.layout(x,y,w,h)
    }

    macro.prototype["show"] = function ()
    {
        var ccol, indices, items, s, tail

        this.previous = ked.focusName
        items = belt.linesForText(`status
config
history
diff
scale
mapscr
brckts
spell
gravity
zen`)
        s = this.editor.state.s
        indices = belt.lineIndicesForRangesOrPositions(s.selections,s.cursors)
        if (indices.length > 1)
        {
            items.push('count')
            items.push('sort')
        }
        if (config.get('macro.appendMenu',true))
        {
            tail = ['open ...','new','help','quit']
            if (!_k_.empty(ked.session.recentFiles()))
            {
                tail.unshift('recent ...')
            }
            items = items.concat(tail)
        }
        items = items.map(function (i)
        {
            return ' ' + i
        })
        ccol = parseInt(this.screen.cols / 2) - 5
        this.width = belt.widthOfLines(items)
        this.input.set('')
        this.input.hide()
        this.choices.set(items)
        this.choices.select(0)
        this.choices.state.setView([0,0])
        return macro.__super__.show.call(this)
    }

    macro.prototype["hide"] = function ()
    {
        this.returnFocus()
        return macro.__super__.hide.call(this)
    }

    macro.prototype["runMenuChoice"] = function (choice)
    {
        this.hide()
        switch (choice)
        {
            case 'new':
                post.emit('file.new')
                break
            case 'open ...':
                post.emit('browse.dir',process.cwd())
                break
            case 'recent ...':
                ked.quicky.showRecentFiles()
                break
            case 'config':
                ked.config.show()
                break
            case 'help':
                post.emit('file.open',slash.path(_k_.dir(),'../../../../kode/ked/help.md'))
                break
            case 'quit':
                post.emit('quit')
                break
        }

        return true
    }

    macro.prototype["modeState"] = function (name)
    {
        var state

        state = (editor.instances[this.previous] != null ? editor.instances[this.previous].state : undefined)
        return ((state != null ? state.allowedModes[name] : undefined) ? state : this.editor.state)
    }

    macro.prototype["applyChoice"] = function (choice)
    {
        var input, lf, num, sf, sp, start, step

        if (_k_.empty(choice))
        {
            input = this.input.current()
            if (input === 'bof')
            {
                post.emit('goto.bof')
            }
            else if (input === 'eof')
            {
                post.emit('goto.eof')
            }
            else if (num = parseInt(input))
            {
                post.emit('goto.line',num - 1,'ind')
            }
            else if (input.startsWith('vibrant '))
            {
                sp = input.split(/\s+/)
                sf = parseFloat(sp[1])
                lf = parseFloat(sp[2])
                if (lf !== lf)
                {
                    lf = config.get('theme.lightness',1)
                }
                if (sf === sf)
                {
                    config.set('theme.vibrant',sf)
                }
                if (sp.length > 2 && lf === lf && lf !== config.get('theme.lightness',1))
                {
                    config.set('theme.lightness',lf)
                }
                post.emit('theme.vibrant',sf,lf)
            }
            else if (input.startsWith('class '))
            {
                sp = input.split(/\s+/)
                if (!_k_.empty(sp[1]))
                {
                    post.emit('file.class',sp[1])
                }
            }
            else if (input.startsWith('count'))
            {
                ;[start,step] = _k_.trim(input.slice(5)).split(' ').map(function (s)
                {
                    return parseInt(s)
                })
                this.editor.state.countSelectionsOrCursorLines(start,step)
            }
        }
        else
        {
            switch (choice)
            {
                case 'new':
                case 'open ...':
                case 'recent ...':
                case 'config':
                case 'help':
                case 'quit':
                    return this.runMenuChoice(choice)

                case 'zen':
                    post.emit('config.toggle','zen.enable')
                    break
                case 'scale':
                    post.emit('config.toggle','scale.enable')
                    break
                case 'mapscr':
                    post.emit('config.toggle','mapScroll.enable')
                    break
                case 'diff':
                    post.emit('differ.file')
                    break
                case 'status':
                    post.emit('differ.status')
                    break
                case 'history':
                    post.emit('differ.history')
                    break
                case 'sort':
                    this.editor.state.sortSelectionsOrCursorLines()
                    break
                case 'count':
                    this.editor.state.countSelectionsOrCursorLines()
                    break
                case 'brckts':
                    this.modeState('brckts').toggleMode('brckts')
                    break
                case 'spell':
                    this.modeState('spell').toggleMode('spell')
                    break
                case 'gravity':
                    this.modeState('gravity').toggleMode('gravity')
                    break
            }

        }
        this.hide()
        return true
    }

    return macro
})()

export default macro;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFjcm8uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbWVudS9tYWNyby5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFTO0lBQUs7O09BQ0wsV0FBUDs7T0FDTyxhQUFaOztPQUNZLGFBQVg7O09BQ1csWUFBWjs7T0FDWSxrQkFBQTs7O0FBQ3JCLFNBQUQ7O3NCQUFPO2FBR0gsT0FBSSxRQUFROztRQUFUO1FBQVE7Ozs7Ozs7OENBRUQsS0FBQyxPQUFPOzs7cUJBRWxCOzs7O1FBRUksWUFBUSxHQUFHLEtBQUMsUUFBTSxJQUFFO1FBQ3BCLElBQUksS0FBQyxRQUFRO1FBRWIsTUFBSyxLQUFDLGtCQUFrQixJQUFJO1FBQzVCLGFBQVMsRUFBRSxLQUFLO1FBRWhCLElBQUksSUFBSSxJQUFJO1FBQ1osZUFBVSxLQUFDLE9BQU8sT0FBSztRQUN2QixhQUFTLE9BQUssSUFBRSxLQUFHO1FBQ25CLEtBQUs7UUFFTCxlQUFVLEtBQUMsT0FBTyxPQUFLO1FBQ3ZCLGFBQVMsTUFBTSxJQUFFO1FBRWpCLEtBQUMsTUFBTSxPQUFVLElBQUUsRUFBSSxJQUFFLEVBQU8sSUFBRSxFQUFHO1FBQ3JDLEtBQUMsUUFBUSxPQUFRLElBQUUsRUFBSSxJQUFFLElBQUUsR0FBSyxJQUFFLEVBQUc7ZUFDckMsS0FBQyxNQUFNLE9BQVUsRUFBTSxFQUFTLEVBQUs7OztxQkFFekM7Ozs7UUFFSSxLQUFDLFdBQVcsSUFBSTtRQUVoQixRQUFRLEtBQUssYUFDVDs7Ozs7Ozs7OztRQWFKLElBQUksS0FBQyxPQUFPLE1BQU07UUFDbEIsVUFBVSxLQUFLLGdDQUFnQyxFQUFFLFdBQVcsRUFBRTtZQUUzRCxRQUFRLFNBQVM7O1lBQ2hCLE1BQU0sS0FBSztZQUNYLE1BQU0sS0FBSzs7WUFFWixPQUFPLElBQUksbUJBQW1COztZQUM3QixRQUFRLFdBQVcsTUFBTSxPQUFPOzJCQUNHLElBQUksUUFBUTs7Z0JBQS9DLEtBQUssUUFBUTs7WUFDYixRQUFRLE1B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
