var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

var droop

import kxk from "../../../kxk.js"
let post = kxk.post
let slash = kxk.slash

import belt from "../../edit/tool/belt.js"

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"

import rounded from "../../util/img/rounded.js"

import diritem from "../../util/diritem.js"

import inputchoice from "../menu/inputchoice.js"

import quicky from "./quicky.js"


droop = (function ()
{
    _k_.extend(droop, quicky)
    function droop (screen, editor)
    {
        this.screen = screen
        this.editor = editor
    
        this["arrange"] = this["arrange"].bind(this)
        this["onChoicesAction"] = this["onChoicesAction"].bind(this)
        this["preview"] = this["preview"].bind(this)
        this["onShow"] = this["onShow"].bind(this)
        this["onHide"] = this["onHide"].bind(this)
        droop.__super__.constructor.call(this,this.screen,'droop')
        this.isVisible = false
        this.setColor('bg',theme.droop.bg)
        this.setColor('frame',theme.quicky.frame)
        post.on('droop.show',this.onShow)
        post.on('droop.hide',this.onHide)
    }

    droop.prototype["onHide"] = function ()
    {
        return this.hide()
    }

    droop.prototype["onShow"] = function (d)
    {
        var item, items, lines

        this.pos = d.pos
        if (_k_.empty(d.files))
        {
            return
        }
        if (_k_.isStr(d.files[0]))
        {
            items = d.files.map(function (f)
            {
                return {path:f}
            })
        }
        else
        {
            items = d.files
        }
        var list = _k_.list(items)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            item.tilde = ' ' + diritem.symbolName(item)
        }
        lines = items.map(function (i)
        {
            return i.tilde
        })
        this.choicesWidth = belt.widthOfLines(lines)
        return this.showPathItems(items)
    }

    droop.prototype["preview"] = async function (item)
    {}

    droop.prototype["drawFrame"] = function ()
    {
        droop.__super__.drawFrame.call(this)
    
        var bg, sy

        sy = 0
        bg = this.color.bg
        if (this.input.visible())
        {
            sy = 2
            if (this.input.hasFocus())
            {
                bg = color.brighten(bg)
            }
        }
        if (this.cells.y <= 1 && this.input.hidden())
        {
            this.cells.fill_row(sy,1,this.cells.cols - 2,' ',null,bg)
            this.cells.img(0,sy,'rounded.border.l',bg,1002)
            return this.cells.img(this.cells.cols - 1,sy,'rounded.border.r',bg,1002)
        }
    }

    droop.prototype["onChoicesAction"] = function (action, choice)
    {
        return inputchoice.prototype.onChoicesAction.call(this,action,choice)
    }

    droop.prototype["arrange"] = function ()
    {
        var ch, cw, h, ih, iz, w, x, y

        ih = (this.inputIsActive() ? 2 : 0)
        iz = _k_.max(0,ih - 1)
        cw = this.choicesWidth + 3
        w = cw + 2
        ch = _k_.min(10,this.choices.numFiltered())
        h = ch + ih + 2
        x = this.pos[0] - parseInt(cw / 2)
        y = this.pos[1]
        x = _k_.min(x,this.editor.cells.x + this.editor.cells.cols - w)
        x = _k_.max(x,this.editor.cells.x)
        this.input.layout(x + 2,y + 1,w - 4,iz)
        this.choices.layout(x + 1,y + 1 + ih,cw,ch)
        return this.cells.layout(x,y,w,h)
    }

    return droop
})()

export default droop;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZHJvb3AuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvY29sbW5zL2Ryb29wLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxVQUFBO0lBQVM7SUFBSzs7T0FDTCxXQUFQOztPQUNPLFlBQVo7T0FBa0IsWUFBbEI7O09BQ1ksY0FBQTs7T0FDQSxjQUFYOztPQUNXLGtCQUFmOztPQUNlLGFBQUE7OztBQUNyQixTQUFEOztzQkFBTzthQUNILE9BQUksUUFBUTs7UUFBVDtRQUFROzs7Ozs7OzhDQUVELEtBQUMsT0FBTztRQUVkLEtBQUMsWUFBWTtRQUViLEtBQUMsU0FBUyxLQUFRLE1BQU0sTUFBTTtRQUM5QixLQUFDLFNBQVMsUUFBUSxNQUFNLE9BQU87UUFFL0IsS0FBSyxHQUFHLGFBQWEsS0FBQztRQUN0QixLQUFLLEdBQUcsYUFBYSxLQUFDOzs7cUJBRTFCOztlQUFXLEtBQUM7OztxQkFFWixxQkFBUTs7OztRQUVKLEtBQUMsTUFBTSxFQUFFO3NCQUVFLEVBQUU7Ozs7WUFFSSxVQUFkLEVBQUUsTUFBTTs7WUFDUCxRQUFRLEVBQUUsTUFBTSxjQUFLOzt3QkFBTSxLQUFLOzs7OztZQUVoQyxRQUFRLEVBQUU7OzRCQUVGOzs7WUFBUjtZQUNBLEtBQUssUUFBUSxNQUFJLFFBQVEsV0FBVzs7UUFFeEMsUUFBUSxNQUFNLGNBQUs7O21CQUFNLEVBQUU7O1FBQzNCLEtBQUMsZUFBZSxLQUFLLGFBQWE7ZUFDbEMsS0FBQyxjQUFjOzs7cUJBRW5CLDRCQUFTOzs7cUJBRVQ7Ozs7OztRQUlJLEtBQUs7UUFDTCxLQUFLLEtBQUMsTUFBTTtZQUVULEtBQUMsTUFBTTs7WUFDTixLQUFLO2dCQUNzQixLQUFDLE1BQU07O2dCQUFsQyxLQUFLLE1BQU0sU0FBUzs7O1lBRXJCLEtBQUMsTUFBTSxLQUFLLEtBQU0sS0FBQyxNQUFNOztZQUN4QixLQUFDLE1BQU0sU0FBUyxHQUFHLEVBQUUsS0FBQyxNQUFNLE9BQUssRUFBRSxJQUFJLEtBQUs7WUFDNUMsS0FBQyxNQUFNLElBQUksRUFBYyxHQUFHLG1CQUFtQixHQUFHO21CQUNsRCxLQUFDLE1BQU0sSUFBSSxLQUFDLE1BQU0sT0FBSyxFQUFFLEdBQUcsbUJBQW1CLEdBQUc7Ozs7cUJBRTFELDhCQUFpQixRQUFPOztlQUVwQixZQUFZLFVBQVUsZ0JBQWdCLEtBQUssS0FBRSxPQUFPOzs7cUJBRXhEOzs7O1FBRUksTUFBSyxLQUFDLGtCQUFrQixJQUFJO1FBQzVCLGFBQVMsRUFBRSxLQUFLO1FBRWhCLEtBQUssS0FBQyxlQUFhO1FBQ25CLElBQUssS0FBRztRQUVSLGFBQVMsR0FBRyxLQUFDLFFBQVE7UUFDckIsSUFBSyxLQUFLLEtBQUs7UUFFZixJQUFLLEtBQUMsSUFBSSxjQUFTLEtBQUc7UUFDdEIsSUFBSyxLQUFDLElBQUk7UUFFVixZQUFRLEVBQUUsS0FBQyxPQUFPLE1BQU0sSUFBSSxLQUFDLE9BQU8sTUFBTSxPQUFPO1FBQ2pELFlBQVEsRUFBRSxLQUFDLE9BQU8sTUFBTTtRQUV4QixLQUFDLE1BQU0sT0FBVSxJQUFFLEVBQUcsSUFBRSxFQUFNLElBQUUsRUFBRztRQUNuQyxLQUFDLFFBQVEsT0FBUSxJQUFFLEVBQUcsSUFBRSxJQUFFLEdBQUksR0FBSztlQUNuQyxLQUFDLE1BQU0sT0FBVSxFQUFLLEVBQVEsRUFBSzs7O1dBMUUxQzs7O2VBNEVNIn0=
//# sourceURL=../../../../kode/ked/view/colmns/droop.kode
