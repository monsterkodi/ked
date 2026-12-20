var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}}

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
        sheeditor.__super__.constructor.call(this,this.screen,this.name)
        this.isVisible = false
        this.sheetree = new sheetree(this.editor,`${this.name}_sheetree`,['scrllr'])
        this.sheenode = new sheenode(this.editor,`${this.name}_sheenode`,this.funcol)
        this.mouseItems = [this.sheetree,this.sheenode]
        this.wheelItems = this.mouseItems
        this.sheetree.on('tree.node',this.onTreeNode)
        this.sheenode.on('shee.node',this.sheetree.onNode)
        post.on('file.loaded',this.onFileLoaded)
    }

    sheeditor.prototype["onTreeNode"] = function (node)
    {
        var height

        height = this.sheenode.height
        this.sheenode.onNode(node)
        if (this.sheenode.height !== height)
        {
            return this.relayout()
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
        snh = this.sheenode.height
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

            case 'ctrl+alt+delete':
            case 'ctrl+alt+entf':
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZWRpdG9yLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2NvbG1ucy9zaGVlZGl0b3Iua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNtQixXQUFOOztPQUNNLFdBQVo7O09BQ1ksZUFBQTtPQUFTLGVBQUE7OztBQUUzQixhQUFEOzswQkFBVzthQUVQLFdBQUksUUFBUSxRQUFRLE1BQU07O1FBQXZCO1FBQVE7UUFBUTtRQUFNOzs7Ozs7Ozs7O2tEQUVmLEtBQUMsT0FBTyxLQUFDO1FBRWYsS0FBQyxZQUFZO1FBRWIsS0FBQyxlQUFlLFNBQVMsS0FBQyxVQUFVLEtBQUMsaUJBQWlCO1FBQ3RELEtBQUMsZUFBZSxTQUFTLEtBQUMsVUFBVSxLQUFDLGdCQUFnQixLQUFDO1FBRXRELEtBQUMsY0FBYyxLQUFDLFNBQVMsS0FBQztRQUMxQixLQUFDLGFBQWEsS0FBQztRQUVmLEtBQUMsU0FBUyxHQUFHLFlBQVksS0FBQztRQUMxQixLQUFDLFNBQVMsR0FBRyxZQUFZLEtBQUMsU0FBUztRQUVuQyxLQUFLLEdBQUcsY0FBYyxLQUFDOzs7eUJBRTNCLHlCQUFZOzs7O1FBRVIsU0FBUyxLQUFDLFNBQVM7UUFDbkIsS0FBQyxTQUFTLE9BQU87WUFDRixLQUFDLFNBQVMsV0FBVTs7bUJBQW5DLEtBQUM7Ozs7eUJBRUwsMkJBQWM7O2FBRVAsS0FBQyxPQUFPLE1BQU07O1lBQ2IsS0FBQyxTQUFTO1lBQ1YsS0FBQztpQkFDaUMsS0FBQyxTQUFTOzt1QkFBNUMsS0FBQyxTQUFTOzs7OztZQUVWLEtBQUMsU0FBUztZQUNWLEtBQUMsU0FBUyxPQUFPO2tCQUN1QixLQUFDLGlCQUFELEtBQUMsT0FBUTs7Z0JBQWpELEtBQUMsT0FBTyxZQUFZLFlBQVk7O21CQUNoQyxLQUFDOzs7O3lCQUVUOztRQUVJLEtBQUMsU0FBUztRQUNWLEtBQUMsU0FBUzs7Ozt5QkFHZDs7UUFFSSxLQUFDLFNBQVM7UUFDVixLQUFDLFNBQVM7Ozs7eUJBR2QscUJBQVEsR0FBRSxHQUFFLEdBQUU7Ozs7WUFFSixLQUFDOzs7O1FBRVAsTUFBTSxLQUFDLFNBQVM7UUFDaEIsTUFBTSxJQUFFO1FBRVIsS0FBQyxTQUFTLE9BQU8sRUFBRSxFQUFNLEVBQUU7UUFDM0IsS0FBQyxTQUFTLE9BQU8sRUFBRSxJQUFFLElBQUksRUFBRTtvREFFckIsRUFBRSxFQUFFLEVBQUU7Ozt5QkFFaEI7O1lBRVUsS0FBQyxZQUFZLEtBQUM7Ozs7UUFFcEIsS0FBQyxTQUFTO1FBQ1YsS0FBQyxTQUFTOzs7O3lCQUlkOztlQUFjLEtBQUMsU0FBUyxjQUFjLEtBQUMsU0FBUzs7O3lCQUNoRDs7WUFFVSxLQUFDLFlBQVksS0FBQzs7OztlQUNwQixLQUFDLFNBQVM7Ozt5QkFFZDs7WUFFTyxLQUFDLFNBQVM7O1lBQ1QsS0FBQyxTQUFTO1lBQ1YsS0FBSyxLQUFLOzs7O1lBRVYsS0FBQyxTQUFTOztlQUVkOzs7eUJBRUosb0JBQU8sS0FBSTs7OztZQUVELEtBQUMsWUFBWSxLQUFDOzs7O1FBRXBCLFFBQVEsTUFBTTtnQkFFUDs7aUJBQ0g7aUJBQU07dUJBQWdDLEtBQUM7O2lCQUN2QztpQkFBa0I7dUJBQW9CLEtBQUMsU0FBUzs7OztZQUVqRCxLQUFDLFNBQVM7O29CQUVGOztxQkFDSDtxQkFBUTtvQkFBMEIsS0FBQyxTQUFTOzsrQkFBaUIsS0FBQyxPQUFPLE1BQU07O29CQUFVLEtBQUMsT0FBTzsyQkFBYTs7cUJBQzFHO3FCQUFjO3FCQUFRO29CQUFZLEtBQUMsU0FBUzs7K0JBQWlCLEtBQUMsT0FBTyxNQUFNOztvQkFBVSxLQUFDLE9BQU87MkJBQWE7O3FCQUMxRzsyQkFBb0MsS0FBQyxTQUFTLFlBQVk7O3FCQUMxRDsyQkFBb0MsS0FBQyxTQUFTLFlBQVk7O3FCQUMxRDtxQkFBUTsyQkFBNEIsS0FBQyxTQUFTOztxQkFDOUM7cUJBQVE7MkJBQTRCLEtBQUMsU0FBUzs7cUJBQzlDO3FCQUFROzJCQUE0QixLQUFDLFNBQVM7Ozs7bUJBRWhELEtBQUMsU0FBUyxNQUFNLElBQUk7O1lBQ3ZCLEtBQUMsU0FBUzs7bUJBQWUsS0FBQyxTQUFTLE1BQU0sSUFBSTs7OztXQTVHdkQ7OztlQThHTSJ9
