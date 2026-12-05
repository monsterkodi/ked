var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var brocol

import kxk from "../../../kxk.js"
let slash = kxk.slash
let post = kxk.post
let nfs = kxk.nfs

import diritem from "../../util/diritem.js"
import dirlist from "../../util/dirlist.js"

import choices from "../menu/choices.js"


brocol = (function ()
{
    _k_.extend(brocol, choices)
    function brocol (screen, name)
    {
        this["onMouse"] = this["onMouse"].bind(this)
        this["show"] = this["show"].bind(this)
        brocol.__super__.constructor.call(this,screen,name,['scrllr'])
        this.frontRoundOffset = 2
        this.useSpans()
    }

    brocol.prototype["isCursorVisible"] = function ()
    {
        return false
    }

    brocol.prototype["show"] = function (dir)
    {
        this.listDir(dir)
        return brocol.__super__.show.call(this)
    }

    brocol.prototype["onMouse"] = function (event)
    {
        var col, ret, row

        if (this.hidden())
        {
            return
        }
        ;[col,row] = this.eventPos(event)
        ret = brocol.__super__.onMouse.call(this,event)
        if (this.hoverIndex >= 0 && (!(this.hover) || this.state.isInvalidLineIndex(row)))
        {
            return this.unhover()
        }
        return ret
    }

    brocol.prototype["listDir"] = async function (dir)
    {
        var item, items

        try
        {
            items = await nfs.list(dir,{recursive:false})
        }
        catch (err)
        {
            this.clear()
            this.redraw()
            return
        }
        var list = _k_.list(items)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            diritem.tilde(item,' ')
        }
        items.sort(function (a, b)
        {
            return dirlist.weight(a) - dirlist.weight(b)
        })
        items.unshift({tilde:''})
        this.set(items,'tilde')
        this.state.setView([0,0])
        return this.redraw()
    }

    return brocol
})()

export default brocol;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYnJvY29sLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2NvbG1ucy9icm9jb2wua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTtJQUFNO0lBQUs7O09BQ1gsY0FBUjtPQUFnQixjQUFoQjs7T0FDUSxjQUFaOzs7QUFFTixVQUFEOzt1QkFBUTthQUVKLFFBQUcsUUFBTzs7OzsrQ0FFQSxPQUFPLE1BQU07UUFFbkIsS0FBQyxtQkFBbUI7UUFDcEIsS0FBQzs7O3NCQUVMOztlQUFvQjs7O3NCQUVwQixtQkFBTTs7UUFFRixLQUFDLFFBQVE7Ozs7c0JBR2Isc0JBQVM7Ozs7WUFFQSxLQUFDOzs7O1VBRUwsSUFBSSxPQUFPLEtBQUMsU0FBUztRQUV0Qix5Q0FBWTtZQUVULEtBQUMsY0FBYyxRQUFXLEtBQUMsVUFBVSxLQUFDLE1BQU0sbUJBQW1COzttQkFDNUQsS0FBQzs7ZUFFUDs7O3NCQUVKLDRCQUFTOzs7Ozs7WUFHRCxjQUFTLElBQUksS0FBSyxLQUFJLFVBQVU7O2VBQzlCOztZQUNGLEtBQUM7WUFDRCxLQUFDOzs7NEJBR087OztZQUFSO1lBQ0EsUUFBUSxNQUFNLEtBQUs7O1FBRXZCLE1BQU0sZUFBTSxHQUFFOzttQkFBTSxRQUFRLE9BQU8sS0FBSyxRQUFRLE9BQU87O1FBRXZELE1BQU0sU0FBUSxNQUFNO1FBRXBCLEtBQUMsSUFBSSxNQUFNO1FBQ1gsS0FBQyxNQUFNLFNBQVMsRUFBRTtlQUVsQixLQUFDOzs7V0FoRFI7OztlQWtETSJ9
//# sourceURL=../../../../kode/ked/view/colmns/brocol.kode
