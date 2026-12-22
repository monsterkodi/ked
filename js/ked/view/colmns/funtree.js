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
        return this.selectItemForLineIndex(this.editor.state.mainCursorRow())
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZnVudHJlZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9jb2xtbnMvZnVudHJlZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFTO0lBQUs7SUFBTTs7T0FDWCxZQUFaO09BQWtCLFlBQWxCO09BQXdCLFlBQXhCOztPQUNZLFdBQVA7O09BQ08sY0FBWDs7T0FDVyxtQkFBZjs7QUFFUCxVQUNJLEtBQWUsSUFDZixRQUFlLElBQ2YsUUFBZSxLQUNmLE1BQWUsS0FDZixjQUFlLEtBQ2YsWUFBZTs7QUFFbEIsYUFBRDs7YUFFSSxXQUFJOztRQUFEOzs7Ozs7Ozs7UUFFQyxLQUFDLFNBQ0csTUFBZ0IsTUFBTSxRQUFRLE1BQzlCLE1BQWdCLE1BQU0sUUFBUSxNQUM5QixNQUFnQixNQUFNLFFBQVEsTUFDOUIsWUFBZ0IsTUFBTSxRQUFRLFlBQzlCLEtBQWdCLE1BQU0sUUFBUSxLQUM5QixXQUFnQixNQUFNLFFBQVEsV0FDOUIsTUFBZ0IsTUFBTSxRQUFRLE1BQzlCLE1BQWdCLE1BQU0sUUFBUSxNQUM5QixNQUFnQixNQUFNLFFBQVEsTUFDOUIsTUFBZ0IsTUFBTSxRQUFRLE1BQzlCLEdBQWdCLE1BQU0sT0FBTyxXQUM3QixHQUFnQixNQUFNLE9BQU8sV0FDN0IsR0FBZ0IsTUFBTSxPQUFPLFdBQzdCLEdBQWdCLE1BQU0sT0FBTyxXQUM3QixHQUFnQixNQUFNLE9BQU87Ozt5QkFFckM7Ozt5QkFFQSx1QkFBVTs7UUFBUyxZQUFJOzs7eUJBQ3ZCLHVCQUFVOzs7eUJBRVYsdUJBQVUsR0FBRTs7ZUFBSzs7O3lCQUNqQix5QkFBWTs7Ozs7eUJBQ1osdUJBQVUsR0FBRTs7OztRQUVSLE9BQU8sS0FBQyxLQUFLLE1BQU07UUFDbkIsT0FBTyxLQUFLO1FBQ1osT0FBTyxLQUFLO1lBQ1QsU0FBUTs7b0JBQVMsRUFBRSxFQUFFOztZQUVyQixLQUFLOztZQUNKLE9BQU8sY0FBYSxLQUFLLFVBQVUsUUFBUSxJQUFJLEtBQUssYUFBVyxLQUFLLE9BQU8sVUFBVTtnQkFDbEQsU0FBUTs7dUJBQXpDLE1BQU0sT0FBTyxXQUFXOzs7WUFHMUIsS0FBSzs7WUFBYSxNQUFNLE1BQU0sT0FBTyxLQUFDLE1BQU0sTUFBTTs7aUJBQ2xELEtBQUs7O1lBQWEsTUFBTSxLQUFDLE1BQU07O2lCQUMvQixLQUFLOztZQUFhLE1BQU0sS0FBQyxNQUFNLEtBQUs7O2lCQUNwQyxLQUFLOztZQUFhLE1BQU0sTUFBTSxPQUFPOztpQkFDckMsS0FBSzs7WUFBYSxNQUFNLEtBQUMsTUFBTSxrQkFBYSxLQUFLLFVBQVUsS0FBSyxRQUFNOztpQkFDdEUsS0FBSzs7WUFBYSxPQUFNLEtBQUssUUFBUSxLQUFDLE1BQU0sY0FBYyxLQUFDLE1BQU07O2lCQUNqRSxLQUFLOztZQUFhLE1BQU0sS0FBQyxNQUFNOzs7O1lBQ2IsTUFBTSxLQUFDLE1BQU07O1lBRS9CLEtBQUs7O1lBQWEsTUFBTSxNQUFNLFNBQVMsSUFBSTs7aUJBQzNDLFNBQVEsaUJBQWMsS0FBSyxJQUFFOztZQUNYLE1BQU0sS0FBQyxNQUFNOztZQUUvQixTQUFROztZQUFpQixNQUFNLE1BQU0sT0FBTyxJQUFJOztpQkFDaEQsU0FBUTs7WUFBaUIsTUFBTSxNQUFNLE9BQU8sSUFBSTs7aUJBQ2hELFNBQVE7O1lBQWlCLE1BQU0sTUFBTSxPQUFPLE1BQUssUUFBTyxLQUFDLE1BQU0sUUFBUSxPQUFPOztpQkFDOUUsU0FBUSxPQUFPOztZQUFVLE1BQU0sTUFBTSxPQUFPLElBQUk7O3dCQUNoRCxLQUFRLE9BQU8sVUFBWSxLQUFLOztZQUFRLE1BQU0sTUFBTSxPQUFPLElBQUk7O3dCQUMvRCxLQUFRLE9BQU87O1lBQXlCLE1BQU0sTUFBTSxPQUFPLElBQUk7O2VBRW5FOzs7eUJBRUosc0JBQVMsR0FBRSxHQUFFOztlQUFROzs7V0E5RHhCOzs7O0FBZ0VBLFdBQUQ7O3dCQUFTO2FBRUwsU0FBSSxRQUFRLE1BQUs7O1FBQWQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7OztnREFFRCxLQUFDLE9BQU8sT0FBTyxLQUFDLEtBQUs7UUFFM0IsS0FBQyxNQUFNLGFBQWEsVUFBVTtRQUU5QixLQUFDLFlBQWM7UUFDZixLQUFDO1FBQ0QsS0FBQyxjQUFjO1FBRWYsS0FBQyxPQUFPLE1BQU0sR0FBRyxhQUFhLEtBQUM7UUFFL0IsS0FBSyxHQUFHLGNBQWlCLEtBQUM7UUFDMUIsS0FBSyxHQUFHLGdCQUFpQixLQUFDO1FBQzFCLEtBQUssR0FBRyxlQUFpQixLQUFDOzs7dUJBRTlCLDZCQUFnQjs7c0JBRUEsT0FBTzs7OztRQUVuQixLQUFDLFlBQVksT0FBTyxRQUFRO2VBRTVCLElBQUksUUFBUSxJQUFJLFVBQVUsT0FBTzs7O3VCQUVyQzs7ZUFFSSxLQUFDLHVCQUF1QixLQUFDLE9BQU8sTUFBTTs7O3VCQUUxQzs7ZUFBZSxLQUFDLE1BQU0saUJBQVE7O3FCQUFjLEtBQUssYUFBYSxLQUFLOzs7O3VCQUVuRSxxQ0FBd0I7Ozs7UUFFcEIsUUFBUSxLQUFDOzRCQUVPO2FBQVA7O1lBQUw7Z0JBQ0csS0FBSyxPQUFLLEtBQUssT0FBUSxPQUFPLE1BQU0sU0FBTyxLQUFLLE1BQU0sTUFBSSxHQUFHLE9BQUssSUFBSTs7Z0JBQ3JFLEtBQUMsTUFBTSxlQUFlLEtBQUssWUFBWSxLQUFDLE1BQU0sRUFBRSxNQUFNO2dCQUN0RCxLQUFDLE1BQU0sY0FBYyxFQUFFOzs7Ozs7dUJBR25DOztlQUEyQixLQUFDLFVBQVU7Ozt1QkFDdEM7O2VBQTJCLEtBQUMsVUFBVSxPQUFLOzs7dUJBQzNDOzs7O1FBRUksT0FBTyxLQUFDLGFBQWEsS0FBQyxpQkFBZTtzQkFDekI7Ozs7ZUFDWixLQUFLLE9BQUs7Ozt1QkFFZDs7OztRQUVJLE9BQU8sS0FBQyxhQUFhLEtBQUMsaUJBQWU7c0JBQ3pCOzs7O2VBQ1osS0FBSyxPQUFLOzs7dUJBRWQsK0JBQWtCOzs7OzRCQUVGLEtBQUM7OztZQUFUO2dCQUNHLEtBQUssU0FBUSxLQUFLLFFBQVMsS0FBSyxVQUFTLEtBQUs7O3VCQUMzQyxLQUFLLE9BQUs7OztZQUVqQixLQUFLLGtCQUFpQixLQUFLLFdBQVksS0FBSzs7bUJBQ3pDLEtBQUMsa0JBQWlCLE1BQU0sS0FBSyxNQUFPLEtBQUs7O1lBRTVDLEtBQUssU0FBUSxhQUFjLEtBQUs7O21CQUM3QixLQUFDLGtCQUFpQixNQUFNLEtBQUssTUFBTyxjQUFlLEtBQUs7O1FBRzlELFlBQUksbUJBQW1COzs7dUJBRTNCLDRCQUFlLE1BQUs7Ozs7WUFFVixTQUFRLElBQUk7Ozs7c0JBQ04sS0FBSyxzQkFBa0IsS0FBSzs7OztRQUV4QyxrQkFBYyxLQUFLO1FBQ25CLGtCQUFjLEtBQUs7NEJBR1A7OztZQUFSO1lBQ0EsS0FBSyxrQkFBTCxLQUFLLDJCQUFRO1lBQ2IsS0FBSyxPQUFPLE1BQU0sT0FBTyxPQUFPLE1BQU0sS0FBSzs7NkJBRW5DOzs7WUFBUjtnQkFDRyxLQUFLOztnQkFDSixLQUFLLE9BQU8sTUFBTSxLQUFLLFNBQVMsRUFBRSxFQUFFLEtBQUs7Ozs7b0JBRXRDLEtBQUs7O3dCQUNELEtBQUs7O3dCQUNKLFNBQVMsT0FBTzs7Ozt3QkFFaEIsU0FBUyxPQUFPOzs7Ozt3QkFFakIsS0FBSzs7d0JBQ0osU0FBUyxPQUFPOzs7OzRCQUViLEtBQUs7OzRCQUNKLFNBQVM7Ozs7NEJBRVQsU0FBUyxPQUFPOzs7O2dCQUU1QixPQUFPLEtBQUs7b0JBQ1MsS0FBSzs7b0JBQTFCLE9BQU8sTUFBTTs7Z0JBQ2IsUUFBTyxLQUFLLFFBQVEsUUFBUTtnQkFDNUIsS0FBSyxPQUFPLE9BQU8sU0FBUyxNQUFNOzs7UUFFMUMsUUFBUSxNQUFNLE9BQU87UUFDckIsTUFBTSxlQUFNLEdBQUU7O21CQUFNLEVBQUUsT0FBTyxFQUFFOztRQUUvQixPQUFPO1FBQ1AsS0FBQyxZQUFZLEtBQUMsa0JBQWtCO1FBQ2hDLEtBQUMsY0FBYzt1QkFFRixLQUFDOztZQUNWLEtBQUMsZUFDRyxRQUFTLEtBQ1QsS0FBUyxLQUFDLGdCQUFnQixLQUFDLFdBQzNCLGtCQUFVLGVBQUEsS0FBTSx3Q0FBTztZQUUzQixNQUFNLEtBQUssS0FBQztnQkFDdUIsS0FBQzs7Z0JBQXBDLFFBQVEsTUFBTSxPQUFPLEtBQUM7OztRQUUxQixLQUFDLElBQUksTUFBTTtRQUNYLEtBQUssS0FBSztRQUNWLEtBQUM7ZUFDRCxLQUFDOzs7dUJBRUwsZ0NBQW1COzs7O3NCQUVEOzs7O3NCQUNBLEtBQUs7Ozs7c0JBQ0wsUUFBUTs7OztRQUV0QjtRQUVBLE1BQU0sTUFBTSxlQUFJLEtBQUssMkJBQU8sSUFBSTs0QkFFcEIsUUFBUSxVQUFVLGNBQWMsS0FBSyxLQUFLOzs7WUFBbEQ7WUFFQSxNQUFNLE1BQ0YsS0FBWSxLQUNaLEtBQVksTUFBTSxPQUFPLE9BQU8sTUFBTSxLQUFLLEtBQzNDLEtBQVksS0FBSyxLQUNqQixLQUFZLEtBQUssS0FDakIsVUFBWTtZQUVoQixrQkFBYyxRQUFRLFVBQVUsZUFBZSxLQUFLLEtBQUs7aUNBRTdDOzs7Z0JBQVI7b0JBQ0csS0FBSzs7b0JBQ0osS0FBSyxPQUFPLE1BQU0sS0FBSyxTQUFTLEVBQUUsRUFBRSxLQUFLOzs7O3dCQUV0QyxLQUFLOzs0QkFDRCxLQUFLOzs0QkFDSixTQUFTLE9BQU87Ozs7NEJBRWhCLFNBQVMsT0FBTzs7Ozs7NEJBRWpCLEtBQUs7OzRCQUNKLFNBQVMsT0FBTzs7OztnQ0FFYixLQUFLOztnQ0FDSixTQUFTOzs7O2dDQUVULFNBQVMsT0FBTzs7OztvQkFFNUIsT0FBTyxLQUFLO3dCQUNTLEtBQUs7O3dCQUExQixPQUFPLE1BQU07O29CQUNiLFFBQU8sS0FBSyxRQUFRLFFBQVE7b0JBQzVCLEtBQUssT0FBTyxPQUFPLFNBQVMsTUFBTTs7Z0JBRXRDLEtBQUssa0JBQUwsS0FBSywyQkFBUSxLQUFLO2dCQUNsQixLQUFLLFlBQVk7Z0JBQ2pCLE1BQU0sS0FBSzs7O2VBRW5COzs7dUJBRUosOEJBQWlCOzs7O1FBRWIsT0FBTyxNQUFNLE9BQU87YUFDYixLQUFDOztZQUNKLGFBQWEsVUFBVSxpQkFBUTs7dUJBQVMsS0FBSztlQUFNO1lBQ25ELFFBQVEsTUFBTTs7ZUFDbEI7Ozt1QkFFSjs7OztzQkFFZ0IsS0FBQzs7OztRQUViLEtBQUMsYUFBZ0IsS0FBQztRQUVsQixJQUFJLFFBQVEsSUFBSSxvQkFBb0IsS0FBQztRQUVyQyxLQUFDLFlBQVksT0FBTyxLQUFDLGdCQUFnQixLQUFDO1FBRXRDLFFBQVEsS0FBQztRQUNULE1BQU0sS0FBSyxLQUFDO1lBQ3VCLEtBQUM7O1lBQXBDLFFBQVEsTUFBTSxPQUFPLEtBQUM7O1FBRXRCLEtBQUMsSUFBSSxNQUFNO1FBQ1gsS0FBQyxPQUFPLE1BQU0sUUFBUSxLQUFDO2VBQ3ZCLEtBQUM7Ozt1QkFFTCxxQkFBUTs7WUFFRCxPQUFPLGNBQWtCLE1BQU0sU0FBUyxPQUFPLEtBQUssSUFBSTs7bUJBQ3ZELEtBQUssS0FBSyxZQUFZLE9BQU8sS0FBSyxPQUFPLE9BQUssRUFBRSxNQUFNOzs7O21CQUV0RCxLQUFLLEtBQUssWUFBWSxPQUFPLE9BQUssRUFBRSxNQUFNOzs7O3VCQUVsRCx5QkFBWSxRQUFPLFFBQU87O3NCQUViOztZQUNMLGNBQU0sK0NBQStDO1lBQ3JELGNBQU0sOENBQThDOzs7Z0JBR2pEOztpQkFFSDtvQkFFTyxPQUFPOztvQkFDTixLQUFDOzs7O29CQUVELEtBQUMsT0FBTztvQkFDUixLQUFDOzs7O2lCQUdUO29CQUVVLE9BQU87Ozs7Z0JBQ2IsS0FBQztnQkFDRCxTQUFTLEtBQUMsWUFBWSxLQUFDO29CQUNqQixPQUFPOzs7O2dCQUNiLEtBQUMsT0FBTztnQkFDUixLQUFDOzs7aUJBR0w7Z0JBRUksS0FBQztnQkFDRCxTQUFTLEtBQUMsWUFBWSxLQUFDO2dCQUN2QixLQUFDLE9BQU87Z0JBQ1IsS0FBQzs7O2lCQUdMO29CQUVPLE9BQU87O29CQUNOLEtBQUM7Ozs7b0JBRUQsS0FBQyxPQUFPO29CQUNSLEtBQUssS0FBSyxRQUFROzs7O2lCQUcxQjtvQkFFTyxPQUFPOztvQkFDTixLQUFDOzs7O29CQUVELEtBQUMsT0FBTztvQkFDUixLQUFLLEtBQUssUUFBUTs7OztpQkFHMUI7b0JBRVUsT0FBTyxXQUFXLE9BQU87Ozs7Z0JBRS9CLEtBQUMsT0FBTzs7Ozs7c0RBR1YsT0FBTyxPQUFPOzs7V0FoUjNCOzs7ZUFrUk0ifQ==
