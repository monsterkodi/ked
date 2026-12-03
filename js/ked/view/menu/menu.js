var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }}

var menu

import kxk from "../../../kxk.js"
let kstr = kxk.kstr
let slash = kxk.slash
let post = kxk.post
let noon = kxk.noon

import frecent from "../../util/frecent.js"

import belt from "../../edit/tool/belt.js"

import theme from "../../theme/theme.js"

import cells from "../screen/cells.js"

import greet from "./greet.js"
import inputchoice from "./inputchoice.js"


menu = (function ()
{
    _k_.extend(menu, inputchoice)
    function menu (screen, name = 'menu')
    {
        this.screen = screen
        this.name = name
    
        this["draw"] = this["draw"].bind(this)
        this["onWheel"] = this["onWheel"].bind(this)
        this["applyChoice"] = this["applyChoice"].bind(this)
        this["onNewFile"] = this["onNewFile"].bind(this)
        this["onEscape"] = this["onEscape"].bind(this)
        this["hide"] = this["hide"].bind(this)
        this["showRecent"] = this["showRecent"].bind(this)
        this["show"] = this["show"].bind(this)
        this["arrange"] = this["arrange"].bind(this)
        menu.__super__.constructor.call(this,this.screen,this.name)
        this.greet = new greet(this.screen)
    }

    menu.prototype["arrange"] = function ()
    {
        var c, diff, gh, gw, gx, gy, h, ih, iz, scx, scy, w, x, y

        w = this.width + 2 + 1
        c = this.choices.numChoices()
        ih = (this.inputIsActive() ? 2 : 0)
        iz = _k_.max(0,ih - 1)
        h = c + 2 + ih
        scy = parseInt(this.screen.rows / 2)
        y = parseInt(scy - (c + 2) / 2)
        y -= ih
        scx = parseInt(this.screen.cols / 2)
        x = parseInt(scx - w / 2)
        ;[gw,gh] = belt.cellSize(this.greet.header)
        gx = parseInt(scx - gw / 2)
        gy = _k_.max(0,parseInt(y - gh - 1 + ih))
        if (this.greet.visible() && y <= gy + gh)
        {
            diff = (gy + gh) - y
            while (diff && gy)
            {
                gy -= 1
                diff = (gy + gh) - y
            }
            while (diff && y + h < this.screen.rows)
            {
                y += 1
                diff = (gy + gh) - y
            }
        }
        this.greet.layout(gx,gy)
        this.input.layout(x + 2,y + 1,w - 4,iz)
        this.choices.layout(x + 1,y + 1 + ih,w - 2,c)
        return this.cells.layout(x,y,w,h)
    }

    menu.prototype["show"] = function (greet = false)
    {
        var ccol, items

        if (greet)
        {
            this.greet.show()
            this.screen.t.setTitle('kėd')
        }
        items = belt.linesForText(`recent ...
open ...
new
help
quit`)
        if (!greet)
        {
            items.splice(items.length - 2,0,'about')
        }
        if (_k_.empty(ked.session.recentFiles()))
        {
            items.splice(items.indexOf('recent ...'),1)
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
        return menu.__super__.show.call(this)
    }

    menu.prototype["showRecent"] = function ()
    {
        var recent

        recent = frecent.list('file')
        this.choices.set(recent)
        return post.emit('quicky.files',recent)
    }

    menu.prototype["hide"] = function ()
    {
        this.greet.hide()
        return menu.__super__.hide.call(this)
    }

    menu.prototype["onEscape"] = function ()
    {
        var currentFile

        currentFile = ked.currentFile
        if (!_k_.empty(currentFile))
        {
            return menu.__super__.onEscape.call(this)
        }
        else
        {
            return this.onNewFile()
        }
    }

    menu.prototype["onNewFile"] = function ()
    {
        this.hide()
        return post.emit('file.new')
    }

    menu.prototype["applyChoice"] = function (choice)
    {
        switch (choice)
        {
            case 'new':
                this.onNewFile()
                break
            case 'about':
                this.show(true)
                break
            case 'quit':
                this.greet.hide()
                post.emit('quit')
                break
            case 'open ...':
                post.emit('browse.dir',process.cwd())
                break
            case 'recent ...':
                this.showRecent()
                break
            case 'help':
                this.hide()
                post.emit('file.open',slash.path(_k_.dir(),'../../../../kode/ked/help.md'))
                break
        }

        return true
    }

    menu.prototype["onWheel"] = function ()
    {}

    menu.prototype["draw"] = function ()
    {
        if (this.hidden())
        {
            return
        }
        this.arrange()
        this.erase()
        this.greet.draw()
        this.drawFrame()
        return this.drawChoices()
    }

    return menu
})()

export default menu;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWVudS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L21lbnUua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBUztJQUFLO0lBQU07SUFBSzs7T0FDaEIsY0FBWDs7T0FDVyxXQUFQOztPQUNPLFlBQVo7O09BQ1ksWUFBZjs7T0FDZSxZQUFBO09BQU0sa0JBQUE7OztBQUUzQixRQUFEOztxQkFBTTthQUdGLE1BQUksUUFBUTs7UUFBVDtRQUFROzs7Ozs7Ozs7Ozs2Q0FFRCxLQUFDLE9BQU8sS0FBQztRQUVmLEtBQUMsWUFBWSxNQUFNLEtBQUM7OztvQkFFeEI7Ozs7UUFFSSxJQUFJLEtBQUMsUUFBTSxJQUFFO1FBQ2IsSUFBSSxLQUFDLFFBQVE7UUFFYixNQUFLLEtBQUMsa0JBQWtCLElBQUk7UUFDNUIsYUFBUyxFQUFFLEtBQUs7UUFFaEIsSUFBSSxJQUFJLElBQUk7UUFDWixlQUFVLEtBQUMsT0FBTyxPQUFLO1FBQ3ZCLGFBQVMsT0FBSyxJQUFFLEtBQUc7UUFDbkIsS0FBSztRQUVMLGVBQVUsS0FBQyxPQUFPLE9BQUs7UUFDdkIsYUFBUyxNQUFNLElBQUU7VUFFaEIsR0FBRyxNQUFNLEtBQUssU0FBUyxLQUFDLE1BQU07UUFFL0IsY0FBUyxNQUFJLEtBQUc7UUFDaEIsYUFBUyxXQUFNLElBQUUsS0FBRyxJQUFFO1lBRW5CLEtBQUMsTUFBTSxhQUFjLEtBQUssS0FBRzs7WUFFNUIsUUFBUSxLQUFHLE1BQUk7bUJBRVQsUUFBUzs7Z0JBQ1YsTUFBTTtnQkFDTixRQUFRLEtBQUcsTUFBSTs7bUJBRWQsUUFBUyxJQUFFLElBQUksS0FBQyxPQUFPOztnQkFDekIsS0FBSztnQkFDTCxRQUFRLEtBQUcsTUFBSTs7O1FBRXZCLEtBQUMsTUFBTSxPQUFVLEdBQU07UUFDdkIsS0FBQyxNQUFNLE9BQVUsSUFBRSxFQUFJLElBQUUsRUFBTyxJQUFFLEVBQUc7UUFDckMsS0FBQyxRQUFRLE9BQVEsSUFBRSxFQUFJLElBQUUsSUFBRSxHQUFLLElBQUUsRUFBRztlQUNyQyxLQUFDLE1BQU0sT0FBVSxFQUFNLEVBQVMsRUFBSzs7O29CQUV6QyxtQkFBTSxRQUFNOzs7O1lBRUw7O1lBQ0MsS0FBQyxNQUFNO1lBQ1AsS0FBQyxPQUFPLEVBQUUsU0FBUzs7UUFFdkIsUUFBUSxLQUFLLGFBQ1Q7Ozs7O2FBUXlDOztZQUE3QyxNQUFNLE9BQU8sTUFBTSxTQUFPLEVBQUUsRUFBRTs7c0JBQ3NCLElBQUksUUFBUTs7WUFBaEUsTUFBTSxPQUFPLE1BQU0sUUFBUSxjQUFjOztRQUV6QyxRQUFRLE1BQU0sY0FBSzs7bUJBQU0sTUFBTTs7UUFFL0IsZ0JBQVcsS0FBQyxPQUFPLE9BQUssS0FBSztRQUU3QixLQUFDLFFBQVEsS0FBSyxhQUFhO1FBRTNCLEtBQUMsTUFBTSxJQUFJO1FBQ1gsS0FBQyxNQUFNO1FBQ1AsS0FBQyxRQUFRLElBQUk7UUFDYixLQUFDLFFBQVEsT0FBTztRQUNoQixLQUFDLFFBQVEsTUFBTSxTQUFTLEVBQUU7Ozs7b0JBSTlCOzs7O1FBRUksU0FBUyxRQUFRLEtBQUs7UUFFdEIsS0FBQyxRQUFRLElBQUk7ZUFFYixLQUFLLEtBQUssZUFBZTs7O29CQUU3Qjs7UUFFSSxLQUFDLE1BQU07Ozs7b0JBR1g7Ozs7UUFFSSxjQUFjLElBQUk7dUJBQ1Q7Ozs7OzttQkFHTCxLQUFDOzs7O29CQUVUOztRQUVJLEtBQUM7ZUFDRCxLQUFLLEtBQUs7OztvQkFFZCwwQkFBYTs7Z0JBRUY7O2lCQUNIO2dCQUFlLEtBQUM7O2lCQUNoQjtnQkFBZSxLQUFDLEtBQUs7O2lCQUNyQjtnQkFBZSxLQUFDLE1BQU07Z0JBQVEsS0FBSyxLQUFLOztpQkFDeEM7Z0JBQWUsS0FBSyxLQUFLLGFBQWEsUUFBUTs7aUJBQzlDO2dCQUFlLEtBQUM7O2lCQUNoQjtnQkFBZSxLQUFDO2dCQUFRLEtBQUssS0FBSyxZQUFZLE1BQU0sS0FBTSxVQUFJOzs7O2VBRWxFOzs7b0JBRUo7OztvQkFFQTs7WUFFUyxLQUFDOzs7O1FBRU4sS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDLE1BQU07UUFDUCxLQUFDO2VBQ0QsS0FBQzs7O1dBL0hSOzs7ZUFpSU0ifQ==
//# sourceURL=../../../../kode/ked/view/menu/menu.kode
