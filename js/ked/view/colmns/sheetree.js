var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isArr: function (o) {return Array.isArray(o)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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
        this["pickedNodes"] = this["pickedNodes"].bind(this)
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
        this["onSelect"] = this["onSelect"].bind(this)
        this["onSheetSelection"] = this["onSheetSelection"].bind(this)
        this["drawSelections"] = this["drawSelections"].bind(this)
        this["select"] = this["select"].bind(this)
        this["hide"] = this["hide"].bind(this)
        this["spansOfRow"] = this["spansOfRow"].bind(this)
        sheetree.__super__.constructor.call(this,this.editor.screen,this.name,features)
        this.useSpans()
        this.editor.state.on('cursorsSet',this.onCursorsSet)
        post.on('editor.resize',this.onEditorResize)
        post.on('sheetree.select',this.onSelect)
        post.on('sheet.edited',this.onSheetEdited)
        post.on('sheet.restored',this.onSheetRestored)
        post.on('popup.show',this.hideRect)
        post.on('popup.hide',this.showRect)
        post.on('sheet.focus',this.onSheetFocus)
        post.on('sheet.selection',this.onSheetSelection)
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

    sheetree.prototype["drawSelections"] = function ()
    {
        var current, node, row

        current = this.current()
        var list = _k_.list(this.editor.state.selectedSheetNodes())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            node = list[_a_]
            row = this.fuzzied.indexOf(node)
            if (row >= 0 && node !== current)
            {
                this.drawRowHighlight(row,theme.sheetree.selected)
            }
        }
        return sheetree.__super__.drawSelections.call(this)
    }

    sheetree.prototype["onSheetSelection"] = function (state)
    {
        if (state === this.editor.state)
        {
            return this.redraw()
        }
    }

    sheetree.prototype["onSelect"] = function (row)
    {
        this.highlight(row)
        return this.showRect()
    }

    sheetree.prototype["onSheetFocus"] = function (node)
    {
        var _81_21_

        if ((node != null) && (this.fuzzied != null) && (0 <= node.index && node.index < this.fuzzied.length))
        {
            this.highlight(node.index)
            this.emit('tree.node',this.current())
        }
        if ((node != null ? (_81_21_=node.rect) != null ? _81_21_.abs : undefined : undefined))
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
        var node, _92_55_, _93_21_

        if (!this.editor.state.rectree)
        {
            return
        }
        node = ((_92_55_=this.editor.state.popoEditorNodeWithFocus()) != null ? _92_55_ : this.current())
        if ((node != null ? (_93_21_=node.rect) != null ? _93_21_.abs : undefined : undefined))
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
        var child, _144_35_

        if ((node.title != null))
        {
            node.index = items.length
            items.push(node)
        }
        else
        {
            delete node.index
        }
        var list = ((_144_35_=node.children) != null ? _144_35_ : [])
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
        if (item = this.editor.state.cursorSheetNode())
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
        var best, item, most, props, row, shared, tree, _250_64_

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
                shared = this.sharedPrefix(((_250_64_=layout.pathOf(tree,item)) != null ? _250_64_ : []),path)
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

    sheetree.prototype["pickedNodes"] = function ()
    {
        var node, out, pick, sel, walk

        node = this.current()
        sel = this.editor.state.selectedSheetNodes()
        pick = ((!_k_.empty((sel)) && (_k_.in(node,sel))) ? sel : [node])
        out = []
        walk = function (n)
        {
            var c, _284_43_

            if (_k_.in(n,pick))
            {
                return out.push(n)
            }
            else
            {
                var list = ((_284_43_=n.children) != null ? _284_43_ : [])
                for (var _a_ = 0; _a_ < list.length; _a_++)
                {
                    c = list[_a_]
                    walk(c)
                }
            }
        }
        if ((this.editor.state.rectree != null))
        {
            walk(this.editor.state.rectree)
        }
        return out
    }

    sheetree.prototype["copyCurrent"] = function ()
    {
        var data

        data = this.pickedNodes().map(function (n)
        {
            return layout.dataNode(n)
        })
        if (!_k_.empty(data))
        {
            clip.copy(JSON.stringify({sheenode:((data.length === 1 ? data[0] : data))}))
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
        var data, nodes, row

        try
        {
            data = JSON.parse(clip.paste()).sheenode
        }
        catch (err)
        {
            return true
        }
        if (!(_k_.isArr(data)))
        {
            data = [data]
        }
        if (_k_.empty(data))
        {
            return true
        }
        if (!data.every(function (d)
            {
                return (d != null) && typeof(d) === 'object' && !(_k_.isArr(d))
            }))
        {
            return true
        }
        nodes = this.editor.state.insertSheetNodes(data,this.current())
        if (_k_.empty(nodes))
        {
            return true
        }
        row = this.fuzzied.indexOf(nodes[0])
        if (row >= 0)
        {
            this.jumpToRow(row)
        }
        this.editor.state.selectSheetNodes(nodes)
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
        this.editor.state.clearSheetSelection()
        return this.jumpToRow(this.nextRow())
    }

    sheetree.prototype["selectPrev"] = function ()
    {
        var row

        this.editor.state.clearSheetSelection()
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
                if (action === 'click' && ((event != null ? event.shift : undefined) || (event != null ? event.alt : undefined)))
                {
                    this.editor.state.toggleSheetNode(choice)
                    this.highlightCursorNode()
                    return
                }
                this.editor.state.clearSheetSelection()
                this.jumpTo(choice)
                post.emit('focus','editor')
                return

            case 'drag':
                this.jumpTo(choice)
                return

            case 'backspace':
            case 'delete':
                return this.deleteCurrent()

        }

        return sheetree.__super__.emitAction.call(this,action,choice,event)
    }

    return sheetree
})()

export default sheetree;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZXRyZWUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvY29sbW5zL3NoZWV0cmVlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxVQUFBO0lBQVM7SUFBSztJQUFNO0lBQUk7O09BQ2YsV0FBVDs7T0FDUyxZQUFaO09BQWtCLFlBQWxCO09BQXdCLFlBQXhCOztPQUNZLFdBQVA7T0FBWSxhQUFaO09BQW1CLGVBQW5COztPQUNPLGNBQVg7O09BQ1csbUJBQWY7OztBQUVOLFlBQUQ7O3lCQUFVO2FBTU4sVUFBSSxRQUFRLE1BQUs7O1FBQWQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O2lEQUVELEtBQUMsT0FBTyxPQUFPLEtBQUMsS0FBSztRQUUzQixLQUFDO1FBRUQsS0FBQyxPQUFPLE1BQU0sR0FBRyxhQUFhLEtBQUM7UUFFL0IsS0FBSyxHQUFHLGdCQUFrQixLQUFDO1FBQzNCLEtBQUssR0FBRyxrQkFBa0IsS0FBQztRQUMzQixLQUFLLEdBQUcsZUFBa0IsS0FBQztRQUMzQixLQUFLLEdBQUcsaUJBQWtCLEtBQUM7UUFDM0IsS0FBSyxHQUFHLGFBQWtCLEtBQUM7UUFDM0IsS0FBSyxHQUFHLGFBQWtCLEtBQUM7UUFDM0IsS0FBSyxHQUFHLGNBQWtCLEtBQUM7UUFDM0IsS0FBSyxHQUFHLGtCQUFrQixLQUFDOzs7d0JBRS9CLHlCQUFZOzs7O1FBRVIsT0FBTyxLQUFDLFFBQVE7Y0FDSixlQUFBLEtBQU07Ozs7UUFDbEIsT0FBUyxTQUFTLFdBQVc7UUFDN0IsTUFBUyxTQUFTLGNBQWM7UUFDaEMsS0FBUyxLQUFLLE1BQU0sU0FBUyxLQUFLLE1BQU0sWUFBWTtRQUNwRCxtQkFBUyxLQUFJOztvQkFBWSxNQUFNLE9BQU8sT0FBTyxNQUFNOztRQUNuRCxVQUNJLE1BQU0sR0FBSyxPQUFPLEVBQVksS0FBSyxxQkFBcUIsT0FBTyxnQkFDL0QsTUFBTSxLQUFHLEVBQUUsT0FBTyxLQUFLLE9BQU8sS0FBSyxnQkFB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
