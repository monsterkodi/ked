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
        this["mainChoice"] = this["mainChoice"].bind(this)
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
        this["onBlur"] = this["onBlur"].bind(this)
        this["drawSelections"] = this["drawSelections"].bind(this)
        this["select"] = this["select"].bind(this)
        this["hide"] = this["hide"].bind(this)
        this["spansOfRow"] = this["spansOfRow"].bind(this)
        sheetree.__super__.constructor.call(this,this.editor.screen,this.name,features)
        this.useSpans()
        this.editor.state.on('cursorsSet',this.onCursorsSet)
        this.on('tree.node',(function (node)
        {
            return this.mainNode = node
        }).bind(this))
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
        var current, main, node, row

        current = this.current()
        main = (this.fuzzied.includes(this.mainNode) ? this.mainNode : current)
        var list = _k_.list(this.editor.state.selectedSheetNodes())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            node = list[_a_]
            row = this.fuzzied.indexOf(node)
            if (row >= 0 && node !== main)
            {
                this.drawRowHighlight(row,theme.sheetree.selected)
            }
        }
        if ((current != null) && current !== main)
        {
            this.drawRowHighlight(this.currentIndex(),theme.sheetree.hover)
        }
        if ((main != null))
        {
            return this.drawRowHighlight(this.fuzzied.indexOf(main),theme.sheetree.main)
        }
    }

    sheetree.prototype["onBlur"] = function ()
    {
        sheetree.__super__.onBlur.call(this)
    
        var row

        this.hoverIndex = -1
        row = this.fuzzied.indexOf(this.mainNode)
        if (row >= 0 && row !== this.currentIndex())
        {
            this.highlight(row)
            this.showRect()
            return this.redraw()
        }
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
        var _100_21_

        if ((node != null) && (this.fuzzied != null) && (0 <= node.index && node.index < this.fuzzied.length))
        {
            this.highlight(node.index)
            this.emit('tree.node',this.current())
        }
        if ((node != null ? (_100_21_=node.rect) != null ? _100_21_.abs : undefined : undefined))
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
        var node, _111_55_, _112_21_

        if (!this.editor.state.rectree)
        {
            return
        }
        node = ((_111_55_=this.editor.state.popoEditorNodeWithFocus()) != null ? _111_55_ : this.current())
        if ((node != null ? (_112_21_=node.rect) != null ? _112_21_.abs : undefined : undefined))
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
        var child, _161_35_

        if ((node.title != null))
        {
            node.index = items.length
            items.push(node)
        }
        else
        {
            delete node.index
        }
        var list = ((_161_35_=node.children) != null ? _161_35_ : [])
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
        var pos, rect, row, state

        state = this.editor.state
        rect = choice.rect.abs
        if (!layout.holds(choice,state.mainCursor()))
        {
            pos = [rect.x,rect.y + nodeinfo.scaleOfNode(choice) - 1]
            this.jumping = true
            post.emit('goto.line',pos[1],pos[0])
            this.jumping = false
        }
        row = this.fuzzied.indexOf(choice)
        if (row >= 0 && row !== this.currentIndex())
        {
            this.highlight(row)
        }
        choice.index = row
        return this.emit('tree.node',choice)
    }

    sheetree.prototype["mainChoice"] = function ()
    {
        return (this.fuzzied.includes(this.mainNode) ? this.mainNode : this.current())
    }

    sheetree.prototype["deleteCurrent"] = function ()
    {
        var main, row

        main = this.mainChoice()
        row = this.fuzzied.indexOf(main)
        this.editor.deleteSheetNode(((!_k_.empty((this.editor.state.selectedSheetNodes())) ? null : main)))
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
        var best, item, most, props, row, shared, tree, _271_64_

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
                shared = this.sharedPrefix(((_271_64_=layout.pathOf(tree,item)) != null ? _271_64_ : []),path)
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
        var out, pick, sel, walk

        sel = this.editor.state.selectedSheetNodes()
        pick = (!_k_.empty((sel)) ? sel : [this.mainChoice()])
        out = []
        walk = function (n)
        {
            var c, _303_43_

            if (_k_.in(n,pick))
            {
                return out.push(n)
            }
            else
            {
                var list = ((_303_43_=n.children) != null ? _303_43_ : [])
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
        nodes = this.editor.state.insertSheetNodes(data,this.mainChoice())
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

        node = this.mainChoice()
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZXRyZWUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvY29sbW5zL3NoZWV0cmVlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxVQUFBO0lBQVM7SUFBSztJQUFNO0lBQUk7O09BQ2YsV0FBVDs7T0FDUyxZQUFaO09BQWtCLFlBQWxCO09BQXdCLFlBQXhCOztPQUNZLFdBQVA7T0FBWSxhQUFaO09BQW1CLGVBQW5COztPQUNPLGNBQVg7O09BQ1csbUJBQWY7OztBQUVOLFlBQUQ7O3lCQUFVO2FBTU4sVUFBSSxRQUFRLE1BQUs7O1FBQWQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7aURBRUQsS0FBQyxPQUFPLE9BQU8sS0FBQyxLQUFLO1FBRTNCLEtBQUM7UUFFRCxLQUFDLE9BQU8sTUFBTSxHQUFHLGFBQWEsS0FBQztRQUUvQixLQUFDLEdBQUcsdUJBQWE7O21CQUFTLEtBQUMsV0FBVzs7UUFFdEMsS0FBSyxHQUFHLGdCQUFrQixLQUFDO1FBQzNCLEtBQUssR0FBRyxrQkFBa0IsS0FBQztRQUMzQixLQUFLLEdBQUcsZUFBa0IsS0FBQztRQUMzQixLQUFLLEdBQUcsaUJBQWtCLEtBQUM7UUFDM0IsS0FBSyxHQUFHLGFBQWtCLEtBQUM7UUFDM0IsS0FBSyxHQUFHLGFBQWtCLEtBQUM7UUFDM0IsS0FBSyxHQUFHLGNBQWtCLEtBQUM7UUFDM0IsS0FBSyxHQUFHLGtCQUFrQixLQUFDOzs7d0JBRS9CLHlCQUFZOzs7O1FBRVIsT0FBTyxLQUFDLFFBQVE7Y0FDSixlQUFBLEtBQU07Ozs7UUFDbEIsT0FBUyxTQUFTLFdBQVc7UUFDN0IsTUFBUyxTQUFTLGNBQWM7UUFDaEMsS0FBUyxLQUFLLE1BQU0sU0FBUyxLQUFLLE1BQU0sWUFBWTtRQUNwRCxtQkFBUyxLQUFJOztvQkFBWSxNQUFNLE9BQU8sT0FBTyxNQUFNOztRQUNuRCxVQUNJLE1BQU0sR0FBSyxPQUFPLEVBQVksS0FBSyxxQkFBcUIsT0FBTyxnQkFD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
