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
        this["onSelect"] = this["onSelect"].bind(this)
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

    sheetree.prototype["onSelect"] = function (row)
    {
        this.highlight(row)
        return this.showRect()
    }

    sheetree.prototype["onSheetFocus"] = function (node)
    {
        var _67_21_

        if ((node != null) && (this.fuzzied != null) && (0 <= node.index && node.index < this.fuzzied.length))
        {
            this.highlight(node.index)
            this.emit('tree.node',this.current())
        }
        if ((node != null ? (_67_21_=node.rect) != null ? _67_21_.abs : undefined : undefined))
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
        var node, _78_55_, _79_21_

        if (!this.editor.state.rectree)
        {
            return
        }
        node = ((_78_55_=this.editor.state.popoEditorNodeWithFocus()) != null ? _78_55_ : this.current())
        if ((node != null ? (_79_21_=node.rect) != null ? _79_21_.abs : undefined : undefined))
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
        var child, _130_35_

        if ((node.title != null))
        {
            node.index = items.length
            items.push(node)
        }
        else
        {
            delete node.index
        }
        var list = ((_130_35_=node.children) != null ? _130_35_ : [])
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
        var best, item, most, props, row, shared, tree, _236_64_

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
                shared = this.sharedPrefix(((_236_64_=layout.pathOf(tree,item)) != null ? _236_64_ : []),path)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZXRyZWUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvY29sbW5zL3NoZWV0cmVlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxVQUFBO0lBQVM7SUFBSztJQUFNO0lBQUk7O09BQ2YsV0FBVDs7T0FDUyxZQUFaO09BQWtCLFlBQWxCO09BQXdCLFlBQXhCOztPQUNZLFdBQVA7T0FBWSxhQUFaO09BQW1CLGVBQW5COztPQUNPLGNBQVg7O09BQ1csbUJBQWY7OztBQUVOLFlBQUQ7O3lCQUFVO2FBTU4sVUFBSSxRQUFRLE1BQUs7O1FBQWQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O2lEQUVELEtBQUMsT0FBTyxPQUFPLEtBQUMsS0FBSztRQUUzQixLQUFDO1FBRUQsS0FBQyxPQUFPLE1BQU0sR0FBRyxhQUFhLEtBQUM7UUFFL0IsS0FBSyxHQUFHLGdCQUFrQixLQUFDO1FBQzNCLEtBQUssR0FBRyxrQkFBa0IsS0FBQztRQUMzQixLQUFLLEdBQUcsZUFBa0IsS0FBQztRQUMzQixLQUFLLEdBQUcsaUJBQWtCLEtBQUM7UUFDM0IsS0FBSyxHQUFHLGFBQWtCLEtBQUM7UUFDM0IsS0FBSyxHQUFHLGFBQWtCLEtBQUM7UUFDM0IsS0FBSyxHQUFHLGNBQWtCLEtBQUM7Ozt3QkFFL0IseUJBQVk7Ozs7UUFFUixPQUFPLEtBQUMsUUFBUTtjQUNKLGVBQUEsS0FBTTs7OztRQUNsQixPQUFTLFNBQVMsV0FBVztRQUM3QixNQUFTLFNBQVMsY0FBYztRQUNoQyxLQUFTLEtBQUssTUFBTSxTQUFTLEtBQUssTUFBTSxZQUFZO1FBQ3BELG1CQUFTLEtBQUk7O29CQUFZLE1BQU0sT0FBTyxPQUFPLE1BQU07O1FBQ25ELFVBQ0ksTUFBTSxHQUFLLE9BQU8sRUFBWSxLQUFLLHFCQUFxQixPQUFPLGdCQUMvRCxNQUFNLEtBQUcsRUFBRSxPQUFPLEtBQUssT0FBTyxLQUFLLGdCQUFnQixPQUFPO3VCQUVyRDs7WUFDTCxNQUFNLE1BQUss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
