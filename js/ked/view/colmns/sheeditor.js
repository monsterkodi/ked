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
        sheeditor.__super__.constructor.call(this,this.screen,this.name)
        this.isVisible = false
        this.sheetree = new sheetree(this.editor,`${this.name}_sheetree`,['scrllr'])
        this.sheenode = new sheenode(this.editor,`${this.name}_sheenode`,this.funcol)
        this.mouseItems = [this.sheetree,this.sheenode]
        this.wheelItems = this.mouseItems
        this.sheetree.on('tree.node',this.sheenode.onNode)
        this.sheenode.on('shee.node',this.sheetree.onNode)
        post.on('file.loaded',this.onFileLoaded)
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
            delete this.sheenode.node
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZWRpdG9yLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2NvbG1ucy9zaGVlZGl0b3Iua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNtQixXQUFOOztPQUNNLFdBQVo7O09BQ1ksZUFBQTtPQUFTLGVBQUE7OztBQUUzQixhQUFEOzswQkFBVzthQUVQLFdBQUksUUFBUSxRQUFRLE1BQU07O1FBQXZCO1FBQVE7UUFBUTtRQUFNOzs7Ozs7Ozs7a0RBRWYsS0FBQyxPQUFPLEtBQUM7UUFFZixLQUFDLFlBQVk7UUFFYixLQUFDLGVBQWUsU0FBUyxLQUFDLFVBQVUsS0FBQyxpQkFBaUI7UUFDdEQsS0FBQyxlQUFlLFNBQVMsS0FBQyxVQUFVLEtBQUMsZ0JBQWdCLEtBQUM7UUFFdEQsS0FBQyxjQUFjLEtBQUMsU0FBUyxLQUFDO1FBQzFCLEtBQUMsYUFBYSxLQUFDO1FBRWYsS0FBQyxTQUFTLEdBQUcsWUFBWSxLQUFDLFNBQVM7UUFDbkMsS0FBQyxTQUFTLEdBQUcsWUFBWSxLQUFDLFNBQVM7UUFFbkMsS0FBSyxHQUFHLGNBQWMsS0FBQzs7O3lCQUUzQiwyQkFBYzs7YUFFUCxLQUFDLE9BQU8sTUFBTTs7WUFDYixLQUFDLFNBQVM7WUFDVixLQUFDO2lCQUNpQyxLQUFDLFNBQVM7O3VCQUE1QyxLQUFDLFNBQVM7Ozs7O21CQUVILEtBQUMsU0FBUztZQUNqQixLQUFDLFNBQVMsT0FBTztrQkFDdUIsS0FBQyxpQkFBRCxLQUFDLE9BQVE7O2dCQUFqRCxLQUFDLE9BQU8sWUFBWSxZQUFZOzttQkFDaEMsS0FBQzs7Ozt5QkFFVDs7UUFFSSxLQUFDLFNBQVM7UUFDVixLQUFDLFNBQVM7Ozs7eUJBR2Q7O1FBRUksS0FBQyxTQUFTO1FBQ1YsS0FBQyxTQUFTOzs7O3lCQUdkLHFCQUFRLEdBQUUsR0FBRSxHQUFFOzs7O1lBRUwsS0FBQzs7OztRQUVOLE1BQU0sS0FBQyxTQUFTO1FBQ2hCLE1BQU0sSUFBRTtRQUVSLEtBQUMsU0FBUyxPQUFPLEVBQUUsRUFBTSxFQUFFO1FBQzNCLEtBQUMsU0FBUyxPQUFPLEVBQUUsSUFBRSxJQUFJLEVBQUU7b0RBRXJCLEVBQUUsRUFBRSxFQUFFOzs7eUJBRWhCOztZQUVTLEtBQUMsWUFBWSxLQUFDOzs7O1FBRW5CLEtBQUMsU0FBUztRQUNWLEtBQUMsU0FBUzs7Ozt5QkFJZDs7ZUFBYyxLQUFDLFNBQVMsY0FBYyxLQUFDLFNBQVM7Ozt5QkFDaEQ7O1lBRVMsS0FBQyxZQUFZLEtBQUM7Ozs7ZUFDbkIsS0FBQyxTQUFTOzs7eUJBRWQ7O1lBRU8sS0FBQyxTQUFTOztZQUNULEtBQUMsU0FBUztZQUNWLEtBQUssS0FBSzs7OztZQUVWLEtBQUMsU0FBUzs7ZUFFZDs7O3lCQUVKLG9CQUFPLEtBQUk7Ozs7WUFFRixLQUFDLFlBQVksS0FBQzs7OztRQUVuQixRQUFRLE1BQU07Z0JBRVA7O2lCQUNIO2lCQUFNO3VCQUFnQyxLQUFDOztpQkFDdkM7aUJBQWtCO3VCQUFvQixLQUFDLFNBQVM7Ozs7WUFFakQsS0FBQyxTQUFTOztvQkFFRjs7cUJBQ0g7cUJBQVE7b0JBQTBCLEtBQUMsU0FBUzs7K0JBQWlCLEtBQUMsT0FBTyxNQUFNOztvQkFBVSxLQUFDLE9BQU87MkJBQWE7O3FCQUMxRztxQkFBYztxQkFBUTtvQkFBWSxLQUFDLFNBQVM7OytCQUFpQixLQUFDLE9BQU8sTUFBTTs7b0JBQVUsS0FBQyxPQUFPOzJCQUFhOztxQkFDMUc7MkJBQW9DLEtBQUMsU0FBUyxZQUFZOztxQkFDMUQ7MkJBQW9DLEtBQUMsU0FBUyxZQUFZOztxQkFDMUQ7cUJBQVE7MkJBQTRCLEtBQUMsU0FBUzs7cUJBQzlDO3FCQUFROzJCQUE0QixLQUFDLFNBQVM7O3FCQUM5QztxQkFBUTsyQkFBNEIsS0FBQyxTQUFTOzs7O21CQUVoRCxLQUFDLFNBQVMsTUFBTSxJQUFJOztZQUN2QixLQUFDLFNBQVM7O21CQUFlLEtBQUMsU0FBUyxNQUFNLElBQUk7Ozs7V0F0R3ZEOzs7ZUF3R00ifQ==
