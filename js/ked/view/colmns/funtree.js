var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }}

var funSyntax, funtree, SYMBOL

import kxk from "../../../kxk.js"
let post = kxk.post
let slash = kxk.slash
let nfs = kxk.nfs

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"
import icons from "../../theme/icons.js"

import belt from "../../edit/tool/belt.js"

import indexer from "../../index/indexer.js"

import filterchoice from "../menu/filterchoice.js"

SYMBOL = {clss:'■',extends:'□',unbound:'->',bound:'=>',async_unbound:'◯→',async_bound:'●→'}

funSyntax = (function ()
{
    function funSyntax (tree)
    {
        this.tree = tree
    
        this["getChar"] = this["getChar"].bind(this)
        this["getColor"] = this["getColor"].bind(this)
        this["getClasses"] = this["getClasses"].bind(this)
        this["getClass"] = this["getClass"].bind(this)
        this["setSegls"] = this["setSegls"].bind(this)
        this["setLines"] = this["setLines"].bind(this)
        this["clear"] = this["clear"].bind(this)
        this.color = {class:theme.funtree.class,async:theme.funtree.async,bound:theme.funtree.bound,bound_async:theme.funtree.bound_async,func:theme.funtree.func,func_async:theme.funtree.func_async,test0:theme.funtree.test0,test1:theme.funtree.test1,test2:theme.funtree.test2,test3:theme.funtree.test3,h1:theme.syntax['text h1'],h2:theme.syntax['text h2'],h3:theme.syntax['text h3'],h4:theme.syntax['text h4'],h5:theme.syntax['text h5']}
    }

    funSyntax.prototype["clear"] = function ()
    {}

    funSyntax.prototype["setLines"] = function (lines)
    {
        console.log('setLines')
    }

    funSyntax.prototype["setSegls"] = function (segls)
    {}

    funSyntax.prototype["getClass"] = function (x, y)
    {
        return ''
    }

    funSyntax.prototype["getClasses"] = function (y)
    {
        return []
    }

    funSyntax.prototype["getColor"] = function (x, y)
    {
        var char, clr, item, name, sect

        item = this.tree.items[y]
        name = item.name
        char = name[x]
        if (char === ' ')
        {
            return [0,0,0]
        }
        if (item.test)
        {
            sect = 'section' + ((belt.numIndent(name) > 1 ? '' : ' top')) + ((item.slow ? ' slow' : ''))
            if (char === '▸')
            {
                return theme.syntax['punct ' + sect]
            }
        }
        if (item.divider)
        {
            clr = color.darken(this.color.class,0.4)
        }
        else if (item.clss)
        {
            clr = this.color.class
        }
        else if (item.md)
        {
            clr = this.color[item.md]
        }
        else if (item.slow)
        {
            clr = theme.syntax[sect]
        }
        else if (item.test)
        {
            clr = this.color['test' + parseInt(belt.numIndent(item.name) / 2)]
        }
        else if (item.async)
        {
            clr = (item.bound ? this.color.bound_async : this.color.func_async)
        }
        else if (item.bound)
        {
            clr = this.color.bound
        }
        else
        {
            clr = this.color.func
        }
        if (item.static)
        {
            clr = color.brighten(clr,0.2)
        }
        else if (char === '@' && _k_.empty(name[x + 1]))
        {
            clr = this.color.class
        }
        if (char === "#")
        {
            clr = color.darken(clr,0.5)
        }
        else if (char === '▸')
        {
            clr = color.darken(clr,0.5)
        }
        else if (char === '@')
        {
            clr = color.darken(clr,((clr === this.color.class ? 0.75 : 0.5)))
        }
        else if (char === SYMBOL.clss)
        {
            clr = color.darken(clr,0.2)
        }
        else if (_k_.in(char,SYMBOL.bound) && item.bound)
        {
            clr = color.darken(clr,0.5)
        }
        else if (_k_.in(char,SYMBOL.unbound))
        {
            clr = color.darken(clr,0.7)
        }
        return clr
    }

    funSyntax.prototype["getChar"] = function (x, y, char)
    {
        return char
    }

    return funSyntax
})()


funtree = (function ()
{
    _k_.extend(funtree, filterchoice)
    function funtree (editor, name, features)
    {
        this.editor = editor
        this.name = name
    
        this["jumpTo"] = this["jumpTo"].bind(this)
        this["toggleBases"] = this["toggleBases"].bind(this)
        this["baseDividerName"] = this["baseDividerName"].bind(this)
        this["itemsForBaseClass"] = this["itemsForBaseClass"].bind(this)
        this["onFileIndexed"] = this["onFileIndexed"].bind(this)
        this["lineIndexForFunc"] = this["lineIndexForFunc"].bind(this)
        this["lineIndexOfPrevFunc"] = this["lineIndexOfPrevFunc"].bind(this)
        this["lineIndexOfNextFunc"] = this["lineIndexOfNextFunc"].bind(this)
        this["lineIndexOfCurrentFunc"] = this["lineIndexOfCurrentFunc"].bind(this)
        this["nameOfCurrentFunc"] = this["nameOfCurrentFunc"].bind(this)
        this["selectItemForLineIndex"] = this["selectItemForLineIndex"].bind(this)
        this["localItems"] = this["localItems"].bind(this)
        this["onCursorsSet"] = this["onCursorsSet"].bind(this)
        this["onSessionMerge"] = this["onSessionMerge"].bind(this)
        funtree.__super__.constructor.call(this,this.editor.screen,this.name,features)
        this.state.syntax = new funSyntax(this)
        this.showBases = true
        this.baseItems = []
        this.dividerItem = null
        this.editor.state.on('cursorsSet',this.onCursorsSet)
        post.on('file.loaded',this.clear)
        post.on('session.merge',this.onSessionMerge)
        post.on('file.indexed',this.onFileIndexed)
    }

    funtree.prototype["onSessionMerge"] = function (recent)
    {
        if (_k_.empty(recent.funtree))
        {
            return
        }
        this.showBases = recent.funtree.showBases
        return ked.session.set('funtree',recent.funtree)
    }

    funtree.prototype["onCursorsSet"] = function ()
    {
        return this.selectItemForLineIndex(this.editor.state.mainCursor()[1])
    }

    funtree.prototype["localItems"] = function ()
    {
        return this.items.filter(function (item)
        {
            return !(item.inherited || item.divider)
        })
    }

    funtree.prototype["selectItemForLineIndex"] = function (li)
    {
        var idx, item, items

        items = this.localItems()
        var list = _k_.list(items)
        for (idx = 0; idx < list.length; idx++)
        {
            item = list[idx]
            if (item.line - 1 <= li && (idx >= items.length - 1 || items[idx + 1].line - 1 > li))
            {
                this.state.setSelections([belt.rangeOfLine(this.state.s.lines,idx)])
                this.state.setMainCursor(0,idx)
                return
            }
        }
    }

    funtree.prototype["nameOfCurrentFunc"] = function ()
    {
        return this.current().name
    }

    funtree.prototype["lineIndexOfCurrentFunc"] = function ()
    {
        return this.current().line - 1
    }

    funtree.prototype["lineIndexOfNextFunc"] = function ()
    {
        var item

        item = this.localItems()[this.currentIndex() + 1]
        if (_k_.empty(item))
        {
            return
        }
        return item.line - 1
    }

    funtree.prototype["lineIndexOfPrevFunc"] = function ()
    {
        var item

        item = this.localItems()[this.currentIndex() - 1]
        if (_k_.empty(item))
        {
            return
        }
        return item.line - 1
    }

    funtree.prototype["lineIndexForFunc"] = function (func)
    {
        var item

        var list = _k_.list(this.items)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            if (item.name === func.name && item.class === func.class)
            {
                return item.line - 1
            }
        }
        if (func.name === `   -> ${func.class}` && func.line)
        {
            return this.lineIndexForFunc({class:func.class,name:'   -> @'})
        }
        if (func.name === "   -> @" && func.line)
        {
            return this.lineIndexForFunc({class:func.class,name:`   -> ${func.class}`})
        }
        console.log("can't find func:",func)
    }

    funtree.prototype["onFileIndexed"] = function (path, info)
    {
        var clss, clssl, func, funcs, indt, items, name, supr, symbol, _161_22_, _198_37_

        if (path !== ked.currentFile)
        {
            return
        }
        if (_k_.empty(info.classes) && _k_.empty(info.funcs))
        {
            return
        }
        clssl = _k_.clone(info.classes)
        funcs = _k_.clone(info.funcs)
        var list = _k_.list(clssl)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            clss = list[_a_]
            clss.file = ((_161_22_=clss.file) != null ? _161_22_ : path)
            clss.name = ' ' + SYMBOL.clss + ' ' + clss.name
        }
        var list1 = _k_.list(funcs)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            func = list1[_b_]
            if (func.test)
            {
                func.name = ' ' + belt.reindent(4,2,func.name)
            }
            else
            {
                if (func.async)
                {
                    if (func.bound)
                    {
                        symbol = SYMBOL.async_bound
                    }
                    else
                    {
                        symbol = SYMBOL.async_unbound
                    }
                }
                else
                {
                    if (func.bound)
                    {
                        symbol = SYMBOL.bound
                    }
                    else
                    {
                        if (func.md)
                        {
                            symbol = '#'
                        }
                        else
                        {
                            symbol = SYMBOL.unbound
                        }
                    }
                }
                name = func.name
                if (func.static)
                {
                    name = '@' + name
                }
                indt = (func.class ? '   ' : ' ')
                func.name = indt + symbol + ' ' + name
            }
        }
        items = clssl.concat(funcs)
        items.sort(function (a, b)
        {
            return a.line - b.line
        })
        supr = clssl.slice(-1)[0]
        this.baseItems = this.itemsForBaseClass(supr)
        this.dividerItem = null
        if (!_k_.empty(this.baseItems))
        {
            this.dividerItem = {divider:true,name:this.baseDividerName(this.baseItems),line:(((_198_37_=(supr != null ? supr.line : undefined)) != null ? _198_37_ : 1))}
            items.push(this.dividerItem)
            if (this.showBases)
            {
                items = items.concat(this.baseItems)
            }
        }
        this.set(items,'name')
        post.emit('funtree.loaded')
        this.onCursorsSet()
        return this.redraw()
    }

    funtree.prototype["itemsForBaseClass"] = function (supr)
    {
        var clss, ext, func, funcs, indt, items, name, symbol, _216_34_, _252_26_

        if (_k_.empty(supr))
        {
            return []
        }
        if (_k_.empty(supr.base))
        {
            return []
        }
        if (_k_.empty(indexer.singleton))
        {
            return []
        }
        items = []
        ext = slash.ext(((_216_34_=supr.file) != null ? _216_34_ : ked.currentFile))
        var list = _k_.list(indexer.singleton.baseClassesOf(supr.base,ext))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            clss = list[_a_]
            items.push({clss:true,name:' ' + SYMBOL.clss + ' ' + clss.name,line:clss.line,file:clss.file,inherited:true})
            funcs = _k_.clone(indexer.singleton.methodsOfClass(clss.name,ext))
            var list1 = _k_.list(funcs)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                func = list1[_b_]
                if (func.test)
                {
                    func.name = ' ' + belt.reindent(4,2,func.name)
                }
                else
                {
                    if (func.async)
                    {
                        if (func.bound)
                        {
                            symbol = SYMBOL.async_bound
                        }
                        else
                        {
                            symbol = SYMBOL.async_unbound
                        }
                    }
                    else
                    {
                        if (func.bound)
                        {
                            symbol = SYMBOL.bound
                        }
                        else
                        {
                            if (func.md)
                            {
                                symbol = '#'
                            }
                            else
                            {
                                symbol = SYMBOL.unbound
                            }
                        }
                    }
                    name = func.name
                    if (func.static)
                    {
                        name = '@' + name
                    }
                    indt = (func.class ? '   ' : ' ')
                    func.name = indt + symbol + ' ' + name
                }
                func.file = ((_252_26_=func.file) != null ? _252_26_ : clss.file)
                func.inherited = true
                items.push(func)
            }
        }
        return items
    }

    funtree.prototype["baseDividerName"] = function (baseItems)
    {
        var name, numClasses

        name = ' ' + SYMBOL.extends
        if (!this.showBases)
        {
            numClasses = baseItems.filter(function (item)
            {
                return item.clss
            }).length
            name += ' ' + numClasses
        }
        return name
    }

    funtree.prototype["toggleBases"] = function ()
    {
        var items

        if (_k_.empty(this.dividerItem))
        {
            return
        }
        this.showBases = !this.showBases
        ked.session.set('funtree▸showBases',this.showBases)
        this.dividerItem.name = this.baseDividerName(this.baseItems)
        items = this.localItems()
        items.push(this.dividerItem)
        if (this.showBases)
        {
            items = items.concat(this.baseItems)
        }
        this.set(items,'name')
        this.select(items.indexOf(this.dividerItem))
        return this.redraw()
    }

    funtree.prototype["jumpTo"] = function (choice)
    {
        if (choice.inherited && !slash.samePath(choice.file,ked.currentFile))
        {
            return post.emit('file.open',choice.file,choice.line - 1,'ind','force')
        }
        else
        {
            return post.emit('goto.line',choice.line - 1,'ind','force')
        }
    }

    funtree.prototype["emitAction"] = function (action, choice, event)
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
                if (choice.divider)
                {
                    this.toggleBases()
                }
                else
                {
                    this.jumpTo(choice)
                    this.grabFocus()
                }
                return

            case 'right':
                if (choice.divider)
                {
                    return
                }
                this.selectNext()
                choice = this.choiceAtRow(this.currentIndex())
                if (choice.divider)
                {
                    return
                }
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
                if (choice.divider)
                {
                    this.toggleBases()
                }
                else
                {
                    this.jumpTo(choice)
                    post.emit('focus','editor')
                }
                return

            case 'return':
                if (choice.divider)
                {
                    this.toggleBases()
                }
                else
                {
                    this.jumpTo(choice)
                    post.emit('focus','editor')
                }
                return

            case 'drag':
                if (choice.divider || choice.inherited)
                {
                    return
                }
                this.jumpTo(choice)
                return

        }

        return funtree.__super__.emitAction.call(this,action,choice,event)
    }

    return funtree
})()

export default funtree;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZnVudHJlZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9jb2xtbnMvZnVudHJlZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFTO0lBQUs7SUFBTTs7T0FDWCxZQUFaO09BQWtCLFlBQWxCO09BQXdCLFlBQXhCOztPQUNZLFdBQVA7O09BQ08sY0FBWDs7T0FDVyxtQkFBZjs7QUFFUCxVQUNJLEtBQWUsSUFDZixRQUFlLElBQ2YsUUFBZSxLQUNmLE1BQWUsS0FDZixjQUFlLEtBQ2YsWUFBZTs7QUFFbEIsYUFBRDs7YUFFSSxXQUFJOztRQUFEOzs7Ozs7Ozs7UUFFQyxLQUFDLFNBQ0csTUFBZ0IsTUFBTSxRQUFRLE1BQzlCLE1BQWdCLE1BQU0sUUFBUSxNQUM5QixNQUFnQixNQUFNLFFBQVEsTUFDOUIsWUFBZ0IsTUFBTSxRQUFRLFlBQzlCLEtBQWdCLE1BQU0sUUFBUSxLQUM5QixXQUFnQixNQUFNLFFBQVEsV0FDOUIsTUFBZ0IsTUFBTSxRQUFRLE1BQzlCLE1BQWdCLE1BQU0sUUFBUSxNQUM5QixNQUFnQixNQUFNLFFBQVEsTUFDOUIsTUFBZ0IsTUFBTSxRQUFRLE1BQzlCLEdBQWdCLE1BQU0sT0FBTyxXQUM3QixHQUFnQixNQUFNLE9BQU8sV0FDN0IsR0FBZ0IsTUFBTSxPQUFPLFdBQzdCLEdBQWdCLE1BQU0sT0FBTyxXQUM3QixHQUFnQixNQUFNLE9BQU87Ozt5QkFFckM7Ozt5QkFFQSx1QkFBVTs7UUFBUyxZQUFJOzs7eUJBQ3ZCLHVCQUFVOzs7eUJBRVYsdUJBQVUsR0FBRTs7ZUFBSzs7O3lCQUNqQix5QkFBWTs7Ozs7eUJBQ1osdUJBQVUsR0FBRTs7OztRQUVSLE9BQU8sS0FBQyxLQUFLLE1BQU07UUFDbkIsT0FBTyxLQUFLO1FBQ1osT0FBTyxLQUFLO1lBQ1QsU0FBUTs7b0JBQVMsRUFBRSxFQUFFOztZQUVyQixLQUFLOztZQUNKLE9BQU8sY0FBYSxLQUFLLFVBQVUsUUFBUSxJQUFJLEtBQUssYUFBVyxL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
