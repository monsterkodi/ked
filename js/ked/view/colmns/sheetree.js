var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var sheetree

import kxk from "../../../kxk.js"
let post = kxk.post
let slash = kxk.slash
let nfs = kxk.nfs

import clip from "../../../kxk/clip.js"

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"
import icons from "../../theme/icons.js"

import belt from "../../edit/tool/belt.js"
import layout from "../../edit/tool/layout.js"
import nodeinfo from "../../edit/tool/nodeinfo.js"

import indexer from "../../index/indexer.js"

import filterchoice from "../menu/filterchoice.js"


sheetree = (function ()
{
    _k_.extend(sheetree, filterchoice)
    function sheetree (editor, name, features)
    {
        this.editor = editor
        this.name = name
    
        this["jumpToRow"] = this["jumpToRow"].bind(this)
        this["moveCurrent"] = this["moveCurrent"].bind(this)
        this["pasteNode"] = this["pasteNode"].bind(this)
        this["cutCurrent"] = this["cutCurrent"].bind(this)
        this["copyCurrent"] = this["copyCurrent"].bind(this)
        this["rowForRestore"] = this["rowForRestore"].bind(this)
        this["keepSelection"] = this["keepSelection"].bind(this)
        this["deleteCurrent"] = this["deleteCurrent"].bind(this)
        this["jumpTo"] = this["jumpTo"].bind(this)
        this["highlightFirst"] = this["highlightFirst"].bind(this)
        this["highlightCursorNode"] = this["highlightCursorNode"].bind(this)
        this["onCursorsSet"] = this["onCursorsSet"].bind(this)
        this["onSheetEdited"] = this["onSheetEdited"].bind(this)
        this["addItemsForTree"] = this["addItemsForTree"].bind(this)
        this["itemsForTree"] = this["itemsForTree"].bind(this)
        this["reloadTree"] = this["reloadTree"].bind(this)
        this["onEditorResize"] = this["onEditorResize"].bind(this)
        this["onNode"] = this["onNode"].bind(this)
        this["grabFocus"] = this["grabFocus"].bind(this)
        this["showRect"] = this["showRect"].bind(this)
        this["hideRect"] = this["hideRect"].bind(this)
        this["onSheetFocus"] = this["onSheetFocus"].bind(this)
        this["select"] = this["select"].bind(this)
        this["hide"] = this["hide"].bind(this)
        sheetree.__super__.constructor.call(this,this.editor.screen,this.name,features)
        this.editor.state.on('cursorsSet',this.onCursorsSet)
        post.on('editor.resize',this.onEditorResize)
        post.on('sheetree.select',this.select)
        post.on('sheet.edited',this.onSheetEdited)
        post.on('popup.show',this.hideRect)
        post.on('popup.hide',this.showRect)
        post.on('sheet.focus',this.onSheetFocus)
    }

    sheetree.prototype["hide"] = function ()
    {
        post.emit('cells.rect')
        return sheetree.__super__.hide.call(this)
    }

    sheetree.prototype["select"] = function (row)
    {
        sheetree.__super__.select.call(this,row)
    
        return this.showRect()
    }

    sheetree.prototype["onSheetFocus"] = function (node)
    {
        var _43_21_

        if ((node != null) && (this.fuzzied != null) && (0 <= node.index && node.index < this.fuzzied.length))
        {
            this.highlight(node.index)
            this.emit('tree.node',this.current())
        }
        if ((node != null ? (_43_21_=node.rect) != null ? _43_21_.abs : undefined : undefined))
        {
            return post.emit('cells.rect',node.rect.abs)
        }
        else if (this.hidden())
        {
            return this.hideRect()
        }
        else
        {
            return this.showRect()
        }
    }

    sheetree.prototype["hideRect"] = function ()
    {
        return post.emit('cells.rect')
    }

    sheetree.prototype["showRect"] = function ()
    {
        var node, _54_55_, _55_21_

        if (!this.editor.state.rectree)
        {
            return
        }
        node = ((_54_55_=this.editor.state.popoEditorNodeWithFocus()) != null ? _54_55_ : this.current())
        if ((node != null ? (_55_21_=node.rect) != null ? _55_21_.abs : undefined : undefined))
        {
            return post.emit('cells.rect',node.rect.abs)
        }
        else
        {
            return this.hideRect()
        }
    }

    sheetree.prototype["grabFocus"] = function ()
    {
        if (this.hidden() || this.collapsed())
        {
            return
        }
        return sheetree.__super__.grabFocus.call(this)
    }

    sheetree.prototype["onNode"] = function (node)
    {
        var row

        row = this.currentIndex()
        this.editor.state.updateSheet()
        this.highlight(row)
        return this.showRect()
    }

    sheetree.prototype["onEditorResize"] = function ()
    {
        var row

        if (this.hidden() || this.collapsed())
        {
            return
        }
        row = this.currentIndex()
        this.reloadTree()
        this.highlight(row)
        return this.showRect()
    }

    sheetree.prototype["reloadTree"] = function ()
    {
        var items

        if ((this.editor.state.rectree != null))
        {
            layout.titlify(this.editor.state)
            items = this.itemsForTree(this.editor.state.rectree)
            return this.set(items,'title')
        }
    }

    sheetree.prototype["itemsForTree"] = function (node)
    {
        var items

        items = []
        this.addItemsForTree(node,items)
        return items
    }

    sheetree.prototype["addItemsForTree"] = function (node, items)
    {
        var child, _106_35_

        if ((node.title != null))
        {
            node.index = items.length
            items.push(node)
        }
        else
        {
            delete node.index
        }
        var list = ((_106_35_=node.children) != null ? _106_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            this.addItemsForTree(child,items)
        }
    }

    sheetree.prototype["onSheetEdited"] = function ()
    {
        var row

        row = this.currentIndex()
        this.reloadTree()
        if (this.editor.hasAnyFocus())
        {
            this.highlightCursorNode()
        }
        else if (!_k_.empty(this.fuzzied))
        {
            this.highlight(_k_.min(row,this.fuzzied.length - 1))
        }
        return this.showRect()
    }

    sheetree.prototype["onCursorsSet"] = function ()
    {
        if (this.jumping)
        {
            return
        }
        return this.highlightCursorNode()
    }

    sheetree.prototype["highlightCursorNode"] = function ()
    {
        var item

        if (!(this.editor.state.rectree != null))
        {
            return
        }
        if (item = layout.nodeAtPos(this.editor.state,this.editor.state.mainCursor()))
        {
            if ((item.index != null) && (0 <= item.index && item.index < this.fuzzied.length))
            {
                this.highlight(item.index)
                this.showRect()
                this.emit('tree.node',this.current())
                return true
            }
        }
        return false
    }

    sheetree.prototype["highlightFirst"] = function ()
    {
        if (_k_.empty(this.fuzzied))
        {
            return
        }
        this.editor.state.redrawSheet()
        this.highlight(0)
        this.jumpTo(this.current())
        return this.showRect()
    }

    sheetree.prototype["jumpTo"] = function (choice)
    {
        var node, pos, rect, state

        state = this.editor.state
        rect = choice.rect.abs
        if (!layout.holds(choice,state.mainCursor()))
        {
            pos = [rect.x,rect.y + nodeinfo.scaleOfNode(choice) - 1]
            this.jumping = true
            post.emit('goto.line',pos[1],pos[0])
            this.jumping = false
        }
        node = this.current()
        node.index = this.currentIndex()
        return this.emit('tree.node',node)
    }

    sheetree.prototype["deleteCurrent"] = function ()
    {
        var row

        row = this.currentIndex()
        this.editor.deleteSheetNode(this.current())
        if (!_k_.empty(this.fuzzied))
        {
            this.jumpToRow(_k_.min(row,this.fuzzied.length - 1))
        }
        return true
    }

    sheetree.prototype["keepSelection"] = function (fn)
    {
        var old, path

        old = this.current()
        if ((old != null))
        {
            path = layout.pathOf(this.editor.state.rectree,old)
        }
        fn()
        if (_k_.empty(this.fuzzied))
        {
            return
        }
        return this.jumpToRow(this.rowForRestore(old,(path != null ? path : [])))
    }

    sheetree.prototype["rowForRestore"] = function (old, path)
    {
        var best, item, most, props, row, shared, tree, _195_64_

        tree = this.editor.state.rectree
        best = null
        most = -1
        if ((old != null))
        {
            props = layout.ownProps(old)
            var list = _k_.list(this.fuzzied)
            for (row = 0; row < list.length; row++)
            {
                item = list[row]
                if (!(_k_.eql(layout.ownProps(item), props)))
                {
                    continue
                }
                shared = this.sharedPrefix(((_195_64_=layout.pathOf(tree,item)) != null ? _195_64_ : []),path)
                if (shared > most)
                {
                    best = row
                    most = shared
                }
            }
        }
        if ((best != null))
        {
            return best
        }
        path = path.slice()
        while (true)
        {
            row = this.fuzzied.indexOf(layout.nodeAtPath(tree,path))
            if (row >= 0)
            {
                return row
            }
            if (_k_.empty(path))
            {
                break
            }
            path.pop()
        }
        return 0
    }

    sheetree.prototype["sharedPrefix"] = function (a, b)
    {
        var n

        n = 0
        while (n < a.length && n < b.length && a[n] === b[n])
        {
            n += 1
        }
        return n
    }

    sheetree.prototype["copyCurrent"] = function ()
    {
        var node

        if (node = this.current())
        {
            clip.copy(JSON.stringify(layout.dataNode(node)))
        }
        return true
    }

    sheetree.prototype["cutCurrent"] = function ()
    {
        this.copyCurrent()
        return this.deleteCurrent()
    }

    sheetree.prototype["pasteNode"] = function ()
    {
        var data, node, row

        try
        {
            data = JSON.parse(clip.paste())
        }
        catch (err)
        {
            return true
        }
        if (!layout.isNodeData(data))
        {
            return true
        }
        node = this.editor.state.insertSheetNode(data,this.current())
        row = this.fuzzied.indexOf(node)
        if (row >= 0)
        {
            this.jumpToRow(row)
        }
        return true
    }

    sheetree.prototype["moveCurrent"] = function (dir)
    {
        var node, row

        node = this.current()
        if ((node != null) && this.editor.state.shiftSheetNode(node,dir))
        {
            row = this.fuzzied.indexOf(node)
            if (row >= 0)
            {
                this.jumpToRow(row)
            }
        }
        return true
    }

    sheetree.prototype["jumpToRow"] = function (row)
    {
        this.select(row)
        return this.jumpTo(this.current())
    }

    sheetree.prototype["selectNext"] = function ()
    {
        return this.jumpToRow(this.nextRow())
    }

    sheetree.prototype["selectPrev"] = function ()
    {
        var row

        row = this.prevRow()
        if (_k_.empty(row))
        {
            return sheetree.__super__.selectPrev.call(this)
        }
        return this.jumpToRow(row)
    }

    sheetree.prototype["emitAction"] = function (action, choice, event)
    {
        if (_k_.empty(choice))
        {
            console.error('funtree.emitAction -- empty choice ▸ action:',action)
            console.error('funtree.emitAction -- empty choice ▸ event:',event)
            return
        }
        switch (action)
        {
            case 'space':
                this.jumpTo(choice)
                this.grabFocus()
                return

            case 'right':
                this.selectNext()
                choice = this.choiceAtRow(this.currentIndex())
                this.jumpTo(choice)
                this.grabFocus()
                return

            case 'left':
                this.selectPrev()
                choice = this.choiceAtRow(this.currentIndex())
                this.jumpTo(choice)
                this.grabFocus()
                return

            case 'click':
            case 'return':
                this.jumpTo(choice)
                post.emit('focus','editor')
                return

            case 'drag':
                this.jumpTo(choice)
                return

            case 'delete':
            case 'entf':
                return this.deleteCurrent()

        }

        return sheetree.__super__.emitAction.call(this,action,choice,event)
    }

    return sheetree
})()

export default sheetree;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZXRyZWUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvY29sbW5zL3NoZWV0cmVlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxVQUFBO0lBQVM7SUFBSztJQUFNOztPQUNYLFdBQVQ7O09BQ1MsWUFBWjtPQUFrQixZQUFsQjtPQUF3QixZQUF4Qjs7T0FDWSxXQUFQO09BQVksYUFBWjtPQUFtQixlQUFuQjs7T0FDTyxjQUFYOztPQUNXLG1CQUFmOzs7QUFFTixZQUFEOzt5QkFBVTthQU1OLFVBQUksUUFBUSxNQUFLOztRQUFkO1FBQVE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O2lEQUVELEtBQUMsT0FBTyxPQUFPLEtBQUMsS0FBSztRQUUzQixLQUFDLE9BQU8sTUFBTSxHQUFHLGFBQWEsS0FBQztRQUUvQixLQUFLLEdBQUcsZ0JBQWtCLEtBQUM7UUFDM0IsS0FBSyxHQUFHLGtCQUFrQixLQUFDO1FBQzNCLEtBQUssR0FBRyxlQUFrQixLQUFDO1FBQzNCLEtBQUssR0FBRyxhQUFrQixLQUFDO1FBQzNCLEtBQUssR0FBRyxhQUFrQixLQUFDO1FBQzNCLEtBQUssR0FBRyxjQUFrQixLQUFDOzs7d0JBRS9COztRQUNJLEtBQUssS0FBSzs7Ozt3QkFHZCxxQkFBUTs7NENBRUU7O2VBQ04sS0FBQzs7O3dCQUVMLDJCQUFjOzs7O2FBRVAsa0JBQVUsS0FBQyxxQkFBYSxLQUFLLEtBQUssU0FBTCxLQUFLLFFBQVEsS0FBQyxRQUFROztZQUNsRCxLQUFDLFVBQVUsS0FBSztZQUNoQixLQUFDLEtBQUssWUFBWSxLQUFDOzthQUVwQix3QkFBQSxLQUFNLHdCQUFNOzttQkFDWCxLQUFLLEtBQUssYUFBYSxLQUFLLEtBQUs7O2lCQUM3QixLQUFDOzttQkFDTCxLQUFDOzs7O21CQUVELEtBQUM7Ozs7d0JBRVQ7O2VBQWEsS0FBSyxLQUFLOzs7d0JBQ3ZCOzs7O2FBRWEsS0FBQyxPQUFPLE1BQU07Ozs7UUFDdkIsaUJBQU8sS0FBQyxPQUFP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
