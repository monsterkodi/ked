var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var sheetree

import kxk from "../../../kxk.js"
let post = kxk.post
let slash = kxk.slash
let nfs = kxk.nfs
let kseg = kxk.kseg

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
    
        this["selectLineAndAdjust"] = this["selectLineAndAdjust"].bind(this)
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
        this["onSheetRestored"] = this["onSheetRestored"].bind(this)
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
        this["spansOfRow"] = this["spansOfRow"].bind(this)
        sheetree.__super__.constructor.call(this,this.editor.screen,this.name,features)
        this.useSpans()
        this.editor.state.on('cursorsSet',this.onCursorsSet)
        post.on('editor.resize',this.onEditorResize)
        post.on('sheetree.select',this.select)
        post.on('sheet.edited',this.onSheetEdited)
        post.on('sheet.restored',this.onSheetRestored)
        post.on('popup.show',this.hideRect)
        post.on('popup.hide',this.showRect)
        post.on('sheet.focus',this.onSheetFocus)
    }

    sheetree.prototype["spansOfRow"] = function (row)
    {
        var arg, at, node, role, spans, themed

        node = this.fuzzied[row]
        if (!(node != null ? node.title : undefined))
        {
            return []
        }
        role = nodeinfo.roleOfNode(node)
        arg = nodeinfo.argTextOfNode(node)
        at = node.title.length - node.title.trimStart().length
        themed = function (key, fallback)
        {
            return (theme.syntax[key] ? key : fallback)
        }
        spans = [{start:at,length:1,clss:themed(`sheet_icon_${role}`,'sheet_icon')},{start:at + 2,length:role.length,clss:themed(`sheet_${role}`,'sheet')}]
        if (!_k_.empty(arg))
        {
            spans.push({start:at + 3 + role.length,length:kseg(arg).length,clss:themed(`sheet_arg_${role}`,'sheet_arg')})
        }
        return spans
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
        var _62_21_

        if ((node != null) && (this.fuzzied != null) && (0 <= node.index && node.index < this.fuzzied.length))
        {
            this.highlight(node.index)
            this.emit('tree.node',this.current())
        }
        if ((node != null ? (_62_21_=node.rect) != null ? _62_21_.abs : undefined : undefined))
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
        var node, _73_55_, _74_21_

        if (!this.editor.state.rectree)
        {
            return
        }
        node = ((_73_55_=this.editor.state.popoEditorNodeWithFocus()) != null ? _73_55_ : this.current())
        if ((node != null ? (_74_21_=node.rect) != null ? _74_21_.abs : undefined : undefined))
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

        if (this.hidden())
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
        var child, _125_35_

        if ((node.title != null))
        {
            node.index = items.length
            items.push(node)
        }
        else
        {
            delete node.index
        }
        var list = ((_125_35_=node.children) != null ? _125_35_ : [])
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

    sheetree.prototype["onSheetRestored"] = function (state)
    {
        var row

        if (state !== this.editor.state)
        {
            return
        }
        row = this.currentIndex()
        this.reloadTree()
        if (this.keeping || _k_.empty(this.fuzzied))
        {
            return
        }
        if (this.editor.hasAnyFocus() && this.highlightCursorNode())
        {
            return
        }
        this.highlight(_k_.clamp(0,this.fuzzied.length - 1,row))
        this.showRect()
        return this.emit('tree.node',this.current())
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
        this.keeping = true
        fn()
        this.keeping = false
        if (_k_.empty(this.fuzzied))
        {
            return
        }
        return this.jumpToRow(this.rowForRestore(old,(path != null ? path : [])))
    }

    sheetree.prototype["rowForRestore"] = function (old, path)
    {
        var best, item, most, props, row, shared, tree, _231_64_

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
                shared = this.sharedPrefix(((_231_64_=layout.pathOf(tree,item)) != null ? _231_64_ : []),path)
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

    sheetree.prototype["selectLineAndAdjust"] = function (li)
    {
        sheetree.__super__.selectLineAndAdjust.call(this,li)
    
        this.jumpTo(this.current())
        this.showRect()
        return true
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZXRyZWUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvY29sbW5zL3NoZWV0cmVlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxVQUFBO0lBQVM7SUFBSztJQUFNO0lBQUk7O09BQ2YsV0FBVDs7T0FDUyxZQUFaO09BQWtCLFlBQWxCO09BQXdCLFlBQXhCOztPQUNZLFdBQVA7T0FBWSxhQUFaO09BQW1CLGVBQW5COztPQUNPLGNBQVg7O09BQ1csbUJBQWY7OztBQUVOLFlBQUQ7O3lCQUFVO2FBTU4sVUFBSSxRQUFRLE1BQUs7O1FBQWQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7aURBRUQsS0FBQyxPQUFPLE9BQU8sS0FBQyxLQUFLO1FBRTNCLEtBQUM7UUFFRCxLQUFDLE9BQU8sTUFBTSxHQUFHLGFBQWEsS0FBQztRQUUvQixLQUFLLEdBQUcsZ0JBQWtCLEtBQUM7UUFDM0IsS0FBSyxHQUFHLGtCQUFrQixLQUFDO1FBQzNCLEtBQUssR0FBRyxlQUFrQixLQUFDO1FBQzNCLEtBQUssR0FBRyxpQkFBa0IsS0FBQztRQUMzQixLQUFLLEdBQUcsYUFBa0IsS0FBQztRQUMzQixLQUFLLEdBQUcsYUFBa0IsS0FBQztRQUMzQixLQUFLLEdBQUcsY0FBa0IsS0FBQzs7O3dCQUUvQix5QkFBWTs7OztRQUVSLE9BQU8sS0FBQyxRQUFRO2NBQ0osZUFBQSxLQUFNOzs7O1FBQ2xCLE9BQVMsU0FBUyxXQUFXO1FBQzdCLE1BQVMsU0FBUyxjQUFjO1FBQ2hDLEtBQVMsS0FBSyxNQUFNLFNBQVMsS0FBSyxNQUFNLFlBQVk7UUFDcEQsbUJBQVMsS0FBSTs7b0JBQVksTUFBTSxPQUFPLE9BQU8sTUFBTTs7UUFDbkQsVUFDSSxNQUFNLEdBQUssT0FBTyxFQUFZLEtBQUsscUJBQXFCLE9BQU8sZ0JBQy9ELE1BQU0sS0FBRyxFQUFFLE9BQU8sS0FBSyxPQUFPLEtBQUssZ0JBQWdCLE9BQU87dUJBRXJEOztZQUNMLE1BQU0sTUFBSyxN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
