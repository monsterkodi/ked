var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var sheeditor

import post from "../../../kxk/post.js"

import view from "../base/view.js"

import sheetree from "./sheetree.js"
import sheenode from "./sheenode.js"


sheeditor = (function ()
{
    _k_.extend(sheeditor, view)
    function sheeditor (screen, editor, name, funcol)
    {
        this.screen = screen
        this.editor = editor
        this.name = name
        this.funcol = funcol
    
        this["onKey"] = this["onKey"].bind(this)
        this["moveFocus"] = this["moveFocus"].bind(this)
        this["grabFocus"] = this["grabFocus"].bind(this)
        this["hasFocus"] = this["hasFocus"].bind(this)
        this["show"] = this["show"].bind(this)
        this["hide"] = this["hide"].bind(this)
        this["onFileLoaded"] = this["onFileLoaded"].bind(this)
        this["onTreeNode"] = this["onTreeNode"].bind(this)
        this["onSheetSelection"] = this["onSheetSelection"].bind(this)
        sheeditor.__super__.constructor.call(this,this.screen,this.name)
        this.isVisible = false
        this.sheetree = new sheetree(this.editor,`${this.name}_sheetree`,['scrllr'])
        this.sheenode = new sheenode(this.editor,`${this.name}_sheenode`,this.funcol)
        this.mouseItems = [this.sheetree,this.sheenode]
        this.wheelItems = this.mouseItems
        this.sheetree.on('tree.node',this.onTreeNode)
        this.sheenode.on('shee.node',this.sheetree.onNode)
        post.on('file.loaded',this.onFileLoaded)
        post.on('sheet.selection',this.onSheetSelection)
    }

    sheeditor.prototype["onSheetSelection"] = function (state)
    {
        if (state === this.editor.state && (this.sheenode.node != null))
        {
            return this.onTreeNode(this.sheenode.node)
        }
    }

    sheeditor.prototype["onTreeNode"] = function (node)
    {
        var height, _34_17_

        height = this.sheenode.height
        this.sheenode.onNode(node)
        if (this.sheenode.height !== height)
        {
            return (((_34_17_=this.funcol) != null ? _34_17_ : this)).relayout()
        }
    }

    sheeditor.prototype["onFileLoaded"] = function (path)
    {
        if ((this.editor.state.rectree != null))
        {
            this.sheetree.reloadTree()
            this.show()
            if (!this.sheetree.highlightCursorNode())
            {
                return this.sheetree.highlightFirst()
            }
        }
        else
        {
            this.sheenode.clearNode()
            delete this.sheetree.mainNode
            this.sheetree.set([],'title')
            if (((this.funcol != null ? this.funcol.colorpicker : undefined) != null))
            {
                this.funcol.colorpicker.sheetNode = null
            }
            return this.hide()
        }
    }

    sheeditor.prototype["hide"] = function ()
    {
        this.sheetree.hide()
        this.sheenode.hide()
        return sheeditor.__super__.hide.call(this)
    }

    sheeditor.prototype["show"] = function ()
    {
        this.sheetree.show()
        this.sheenode.show()
        return sheeditor.__super__.show.call(this)
    }

    sheeditor.prototype["layout"] = function (x, y, w, h)
    {
        var snh, sth

        if (this.hidden())
        {
            return
        }
        snh = _k_.clamp(0,h,this.sheenode.height)
        sth = h - snh
        this.sheetree.layout(x,y,w,sth)
        this.sheenode.layout(x,y + sth,w,snh)
        return sheeditor.__super__.layout.call(this,x,y,w,h)
    }

    sheeditor.prototype["draw"] = function ()
    {
        if (this.hidden() || this.collapsed())
        {
            return
        }
        this.sheetree.draw()
        this.sheenode.draw()
        return sheeditor.__super__.draw.call(this)
    }

    sheeditor.prototype["hasFocus"] = function ()
    {
        return this.sheetree.hasFocus() || this.sheenode.hasFocus()
    }

    sheeditor.prototype["grabFocus"] = function ()
    {
        if (this.hidden() || this.collapsed())
        {
            return
        }
        return this.sheetree.grabFocus()
    }

    sheeditor.prototype["moveFocus"] = function ()
    {
        if (this.sheetree.hasFocus())
        {
            this.sheenode.grabFocus()
            post.emit('redraw')
        }
        else
        {
            this.sheetree.grabFocus()
        }
        return true
    }

    sheeditor.prototype["onKey"] = function (key, event)
    {
        var combo

        if (this.hidden() || this.collapsed())
        {
            return
        }
        combo = event.combo
        switch (combo)
        {
            case 'tab':
            case 'shift+tab':
                return this.moveFocus()

            case 'ctrl+alt+backspace':
            case 'ctrl+alt+delete':
                return this.sheetree.deleteCurrent()

        }

        if (this.sheetree.hasFocus())
        {
            switch (combo)
            {
                case 'cmd+z':
                case 'ctrl+z':
                    this.sheetree.keepSelection((function ()
                    {
                        return this.editor.state.undo()
                    }).bind(this))
                    this.editor.redraw()
                    return true

                case 'shift+cmd+z':
                case 'cmd+y':
                case 'ctrl+y':
                    this.sheetree.keepSelection((function ()
                    {
                        return this.editor.state.redo()
                    }).bind(this))
                    this.editor.redraw()
                    return true

                case 'alt+up':
                    return this.sheetree.moveCurrent('up')

                case 'alt+down':
                    return this.sheetree.moveCurrent('down')

                case 'cmd+x':
                case 'ctrl+x':
                    return this.sheetree.cutCurrent()

                case 'cmd+c':
                case 'ctrl+c':
                    return this.sheetree.copyCurrent()

                case 'cmd+v':
                case 'ctrl+v':
                    return this.sheetree.pasteNode()

            }

            return this.sheetree.onKey(key,event)
        }
        if (this.sheenode.hasFocus())
        {
            return this.sheenode.onKey(key,event)
        }
    }

    return sheeditor
})()

export default sheeditor;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZWRpdG9yLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2NvbG1ucy9zaGVlZGl0b3Iua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNtQixXQUFOOztPQUNNLFdBQVo7O09BQ1ksZUFBQTtPQUFTLGVBQUE7OztBQUUzQixhQUFEOzswQkFBVzthQUVQLFdBQUksUUFBUSxRQUFRLE1BQU07O1FBQXZCO1FBQVE7UUFBUTtRQUFNOzs7Ozs7Ozs7OztrREFFZixLQUFDLE9BQU8sS0FBQztRQUVmLEtBQUMsWUFBWTtRQUViLEtBQUMsZUFBZSxTQUFTLEtBQUMsVUFBVSxLQUFDLGlCQUFpQjtRQUN0RCxLQUFDLGVBQWUsU0FBUyxLQUFDLFVBQVUsS0FBQyxnQkFBZ0IsS0FBQztRQUV0RCxLQUFDLGNBQWMsS0FBQyxTQUFTLEtBQUM7UUFDMUIsS0FBQyxhQUFhLEtBQUM7UUFFZixLQUFDLFNBQVMsR0FBRyxZQUFZLEtBQUM7UUFDMUIsS0FBQyxTQUFTLEdBQUcsWUFBWSxLQUFDLFNBQVM7UUFFbkMsS0FBSyxHQUFHLGNBQWtCLEtBQUM7UUFDM0IsS0FBSyxHQUFHLGtCQUFrQixLQUFDOzs7eUJBRS9CLCtCQUFrQjs7WUFFZ0IsVUFBUyxLQUFDLE9BQU8sVUFBVSxLQUFDLFNBQVM7O21CQUFuRSxLQUFDLFdBQVcsS0FBQyxTQUFTOzs7O3lCQUUxQix5QkFBWTs7OztRQUVSLFNBQVMsS0FBQyxTQUFTO1FBQ25CLEtBQUMsU0FBUyxPQUFPO1lBQ1csS0FBQyxTQUFTLFdBQVU7OzhCQUEvQyxLQUFDLDRCQUFTLE9BQUc7Ozs7eUJBRWxCLDJCQUFjOzthQUVQLEtBQUMsT0FBTyxNQUFNOztZQUNiLEtBQUMsU0FBUztZQUNWLEtBQUM7aUJBQ2lDLEtBQUMsU0FBUzs7dUJBQTVDLEtBQUMsU0FBUzs7Ozs7WUFFVixLQUFDLFNBQVM7bUJBQ0gsS0FBQyxTQUFTO1lBQ2pCLEtBQUMsU0FBUyxPQUFPO2tCQUN1QixLQUFDLGlCQUFELEtBQUMsT0FBUTs7Z0JBQWpELEtBQUMsT0FBTyxZQUFZLFlBQVk7O21CQUNoQyxLQUFDOzs7O3lCQUVUOztRQUVJLEtBQUMsU0FBUztRQUNWLEtBQUMsU0FBUzs7Ozt5QkFHZDs7UUFFSSxLQUFDLFNBQVM7UUFDVixLQUFDLFNBQVM7Ozs7eUJBR2QscUJBQVEsR0FBRSxHQUFFLEdBQUU7Ozs7WUFFSixLQUFDOzs7O1FBRVAsZ0JBQVksRUFBRSxFQUFFLEtBQUMsU0FBUztRQUMxQixNQUFNLElBQUU7UUFFUixLQUFDLFNBQVMsT0FBTyxFQUFFLEVBQU0sRUFBRTtRQUMzQixLQUFDLFNBQVMsT0FBTyxFQUFFLElBQUUsSUFBSSxFQUFFO29EQUVyQixFQUFFLEVBQUUsRUFBRTs7O3lCQUVoQjs7WUFFVSxLQUFDLFlBQVksS0FBQzs7OztRQUVwQixLQUFDLFNBQVM7UUFDVixLQUFDLFNBQVM7Ozs7eUJBSWQ7O2VBQWMsS0FBQyxTQUFTLGNBQWMsS0FBQyxTQUFTOzs7eUJBQ2hEOztZQUVVLEtBQUMsWUFBWSxLQUFDOzs7O2VBQ3BCLEtBQUMsU0FBUzs7O3lCQUVkOztZQUVPLEtBQUMsU0FBUzs7WUFDVCxLQUFDLFNBQVM7WUFDVixLQUFLLEtBQUs7Ozs7WUFFVixLQUFDLFNBQVM7O2VBRWQ7Ozt5QkFFSixvQkFBTyxLQUFJOzs7O1lBRUQsS0FBQyxZQUFZLEtBQUM7Ozs7UUFFcEIsUUFBUSxNQUFNO2dCQUVQOztpQkFDSDtpQkFBTTt1QkFBZ0MsS0FBQzs7aUJBQ3ZDO2lCQUNBO3VCQUFzQyxLQUFDLFNBQVM7Ozs7WUFFakQsS0FBQyxTQUFTOztvQkFFRjs7cUJBQ0g7cUJBQVE7b0JBQTBCLEtBQUMsU0FBUzs7K0JBQWlCLEtBQUMsT0FBTyxNQUFNOztvQkFBVSxLQUFDLE9BQU87MkJBQWE7O3FCQUMxRztxQkFBYztxQkFBUTtvQkFBWSxLQUFDLFNBQVM7OytCQUFpQixLQUFDLE9BQU8sTUFBTTs7b0JBQVUsS0FBQyxPQUFPOzJCQUFhOztxQkFDMUc7MkJBQW9DLEtBQUMsU0FBUyxZQUFZOztxQkFDMUQ7MkJBQW9DLEtBQUMsU0FBUyxZQUFZOztxQkFDMUQ7cUJBQVE7MkJBQTRCLEtBQUMsU0FBUzs7cUJBQzlDO3FCQUFROzJCQUE0QixLQUFDLFNBQVM7O3FCQUM5QztxQkFBUTsyQkFBNEIsS0FBQyxTQUFTOzs7O21CQUVoRCxLQUFDLFNBQVMsTUFBTSxJQUFJOztZQUN2QixLQUFDLFNBQVM7O21CQUFlLEtBQUMsU0FBUyxNQUFNLElBQUk7Ozs7V0FuSHZEOzs7ZUFxSE0ifQ==
