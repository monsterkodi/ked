var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var replacer

import kxk from "../../../kxk.js"
let post = kxk.post
let nfs = kxk.nfs

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"

import kacher from "../../index/kacher.js"

import input from "../base/input.js"

import replacerfile from "./replacerfile.js"
import searcher from "./searcher.js"


replacer = (function ()
{
    _k_.extend(replacer, searcher)
    function replacer (screen, editor, name = 'replacer')
    {
        this.screen = screen
        this.editor = editor
        this.name = name
    
        this["onFileLoaded"] = this["onFileLoaded"].bind(this)
        this["runReplacement"] = this["runReplacement"].bind(this)
        this["applyReplacement"] = this["applyReplacement"].bind(this)
        this["onInput2Action"] = this["onInput2Action"].bind(this)
        this["toggleLine"] = this["toggleLine"].bind(this)
        this["toggleFile"] = this["toggleFile"].bind(this)
        this["onChoicesAction"] = this["onChoicesAction"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["moveFocus"] = this["moveFocus"].bind(this)
        this["subInfo"] = this["subInfo"].bind(this)
        this["subText"] = this["subText"].bind(this)
        this["onFileToggled"] = this["onFileToggled"].bind(this)
        this["show"] = this["show"].bind(this)
        replacer.__super__.constructor.call(this,this.screen,this.editor,this.name)
        if (this.name === 'replacer')
        {
            post.on('replacer.show',this.show)
            post.on('file.loaded',this.onFileLoaded)
        }
        this.sfils = []
        this.searchId = 0
        this.excludedPaths = {}
        this.applying = false
        this.setColor('focus',theme.replacer.focus)
        this.setColor('included',theme.replacer.included)
        this.setColor('excluded',theme.replacer.excluded)
        this.choices.gutter.fgcolor = (function (x, y, c)
        {
            if (c === '✔')
            {
                return this.color.included
            }
            if (c === '✘')
            {
                return this.color.excluded
            }
        }).bind(this)
    }

    replacer.prototype["show"] = async function (text, files)
    {
        var searching

        this.searchId += 1
        this.sfils = []
        this.excludedPaths = {}
        searching = this.search(text,files)
        if (!_k_.empty(this.input.current()))
        {
            this.input2.grabFocus()
        }
        return await searching
    }

    replacer.prototype["createFileHandler"] = function (screen, name)
    {
        this.screen = screen
    
        return new replacerfile(this.screen,name,this)
    }

    replacer.prototype["isExcluded"] = function (path)
    {
        var _49_45_

        return ((_49_45_=this.excludedPaths[path]) != null ? _49_45_ : false)
    }

    replacer.prototype["onFileToggled"] = function (path)
    {
        var count, end, handler, hidx, idx, items, lines, sfil

        handler = null
        var list = _k_.list(this.sfils)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            sfil = list[_a_]
            if (sfil.path === path)
            {
                handler = sfil
                break
            }
        }
        if (!handler)
        {
            return
        }
        this.excludedPaths[path] = handler.excluded
        handler.headerItem.line = handler.marker
        items = this.choices.items
        idx = handler.lineIndex
        count = handler.resultItems.length
        if (handler.excluded)
        {
            end = idx + 1 + count
            items = items.slice(0, idx + 1).concat(items.slice(end))
        }
        else
        {
            items = items.slice(0, idx + 1).concat(handler.resultItems).concat(items.slice(idx + 1))
        }
        this.choices.items = items
        this.choices.fuzzied = items
        lines = items.map(function (item)
        {
            return item.line
        })
        this.choices.state.setLines(lines)
        var list1 = _k_.list(this.sfils)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            sfil = list1[_b_]
            hidx = items.indexOf(sfil.headerItem)
            if (hidx >= 0)
            {
                sfil.lineIndex = hidx
            }
        }
        this.choices.select(handler.lineIndex)
        this.choices.state.highlightText(this.input.current())
        return post.emit('redraw')
    }

    replacer.prototype["subText"] = function ()
    {
        return ''
    }

    replacer.prototype["subInfo"] = function ()
    {
        return []
    }

    replacer.prototype["moveFocus"] = function ()
    {
        if (this.input.hasFocus())
        {
            this.input2.grabFocus()
            return this.input2.selectAll()
        }
        else if (this.input2.hasFocus())
        {
            this.input.grabFocus()
            return this.input.selectAll()
        }
        else
        {
            this.input.grabFocus()
            return this.input.selectAll()
        }
    }

    replacer.prototype["onKey"] = function (key, event)
    {
        var result

        if (this.hidden())
        {
            return
        }
        switch (event.combo)
        {
            case 'tab':
            case 'shift+tab':
                return this.moveFocus()

            case 'esc':
                return this.onEscape()

        }

        if (this.input2.hasFocus())
        {
            if (result = this.input2.onKey(key,event))
            {
                this.autoHide()
                return result
            }
            if (_k_.in(event.combo,['up','down']))
            {
                if (event.combo === 'down')
                {
                    this.choices.grabFocus()
                }
                this.autoHide()
                return true
            }
            return true
        }
        return replacer.__super__.onKey.call(this,key,event)
    }

    replacer.prototype["onChoicesAction"] = function (action, choice)
    {
        if (_k_.in(action,['space','click']))
        {
            if ((choice != null ? choice.type : undefined) === 'file')
            {
                return this.toggleFile(choice.path)
            }
            if (_k_.isNum((choice != null ? choice.row : undefined)))
            {
                return this.toggleLine(choice,(action === 'space'))
            }
            if (action === 'click')
            {
                return
            }
        }
        return replacer.__super__.onChoicesAction.call(this,action,choice)
    }

    replacer.prototype["toggleFile"] = function (path)
    {
        var sfil

        var list = _k_.list(this.sfils)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            sfil = list[_a_]
            if (sfil.path === path)
            {
                return sfil.toggle()
            }
        }
    }

    replacer.prototype["toggleLine"] = function (item, selectNext)
    {
        var idx, next, nextItem

        item.excluded = !item.excluded
        if (selectNext)
        {
            idx = this.choices.items.indexOf(item)
            next = idx + 1
            while (next < this.choices.items.length)
            {
                nextItem = this.choices.items[next]
                if (nextItem.type === 'file')
                {
                    break
                }
                if (_k_.isNum(nextItem.row))
                {
                    this.choices.select(next)
                    break
                }
                next += 1
            }
        }
        return post.emit('redraw')
    }

    replacer.prototype["onInput2Action"] = function (action, text)
    {
        switch (action)
        {
            case 'submit':
                return this.applyReplacement(text)

            case 'up':
            case 'down':
                return this.choices.moveSelection(action)

        }

    }

    replacer.prototype["applyReplacement"] = async function (replacement)
    {
        if (this.applying)
        {
            return
        }
        this.applying = true
        try
        {
            return await this.runReplacement(replacement)
        }
        finally
        {
            return this.applying = false
        }
    }

    replacer.prototype["runReplacement"] = async function (replacement)
    {
        var applied, change, changed, changedLines, changes, err, errors, file, item, line, lines, newText, parts, replaced, result, search, sfil, text, _182_33_

        search = ((_182_33_=this.lastSearchText) != null ? _182_33_ : this.input.current())
        if (_k_.empty(search))
        {
            return
        }
        changedLines = 0
        applied = []
        errors = []
        var list = _k_.list(this.sfils)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            sfil = list[_a_]
            if (sfil.excluded)
            {
                continue
            }
            text = await kacher.getText(sfil.path)
            if (_k_.empty(text))
            {
                continue
            }
            lines = text.split('\n')
            changes = []
            changed = false
            var list1 = _k_.list(sfil.resultItems)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                item = list1[_b_]
                if (!(_k_.isNum(item.row)))
                {
                    continue
                }
                if (item.excluded)
                {
                    continue
                }
                if (item.row >= lines.length)
                {
                    continue
                }
                line = lines[item.row]
                parts = line.split(search)
                replaced = parts.join(replacement)
                if (replaced === line)
                {
                    continue
                }
                lines[item.row] = replaced
                changes.push({line:item.row,from:line,to:replaced})
                changed = true
                changedLines += 1
            }
            if (!changed)
            {
                continue
            }
            newText = lines.join('\n')
            result = await nfs.write(sfil.path,newText)
            if ((result != null ? result.error : undefined))
            {
                errors.push(result.error)
                continue
            }
            applied.push({path:sfil.path,changes:changes})
        }
        var list2 = _k_.list(errors)
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            err = list2[_c_]
            console.log(err)
        }
        if (!_k_.empty(errors))
        {
            return
        }
        console.log(`\nreplacing '${search}' with '${replacement}' in ${applied.length} files, ${changedLines} lines`)
        var list3 = _k_.list(applied)
        for (var _d_ = 0; _d_ < list3.length; _d_++)
        {
            file = list3[_d_]
            console.log(`\n● ${file.path}\n`)
            var list4 = _k_.list(file.changes)
            for (var _e_ = 0; _e_ < list4.length; _e_++)
            {
                change = list4[_e_]
                console.log(`${change.line + 1}:`)
                console.log(change.from)
                console.log(change.to)
            }
        }
        console.log(`\nreplaced ${applied.length} files, ${changedLines} lines`)
        this.hide()
        return post.emit('focus','editor')
    }

    replacer.prototype["onFileLoaded"] = function (file)
    {
        if (this.hidden())
        {
            return
        }
        console.log(`replacer.onFileLoaded (hide?) ${file}`)
    }

    return replacer
})()

export default replacer;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmVwbGFjZXIuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbWVudS9yZXBsYWNlci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNO0lBQUs7O09BQ04sWUFBUjtPQUFjLFlBQWQ7O09BQ1EsYUFBUDs7T0FDTyxZQUFYOztPQUNXLG1CQUFBO09BQWEsZUFBQTs7O0FBQzlCLFlBQUQ7O3lCQUFVO2FBR04sVUFBSSxRQUFRLFFBQVE7O1FBQWpCO1FBQVE7UUFBUTs7Ozs7Ozs7Ozs7Ozs7O2lEQUVULEtBQUMsT0FBTyxLQUFDLE9BQU8sS0FBQztZQUVwQixLQUFDLFNBQVE7O1lBQ1IsS0FBSyxHQUFHLGdCQUFnQixLQUFDO1lBQ3pCLEtBQUssR0FBRyxjQUFnQixLQUFDOztRQUU3QixLQUFDO1FBQ0QsS0FBQyxXQUFXO1FBQ1osS0FBQztRQUNELEtBQUMsV0FBVztRQUVaLEtBQUMsU0FBUyxRQUFXLE1BQU0sU0FBUztRQUNwQyxLQUFDLFNBQVMsV0FBVyxNQUFNLFNBQVM7UUFDcEMsS0FBQyxTQUFTLFdBQVcsTUFBTSxTQUFTO1FBRXBDLEtBQUMsUUFBUSxPQUFPLHFCQUFXLEdBQUUsR0FBRTs7Z0JBQ3hCLE1BQUs7O3VCQUNGLEtBQUMsTUFBTTs7Z0JBQ1YsTUFBSzs7dUJBQ0YsS0FBQyxNQUFNOzs7Ozt3QkFFckIseUJBQU0sTUFBSzs7OztRQUVQLEtBQUMsWUFBWTtRQUNiLEtBQUM7UUFDRCxLQUFDO1FBRUQsWUFBWSxLQUFDLE9BQU8sS0FBSzt1QkFFUSxLQUFDLE1BQU07O1lBQXhDLEtBQUMsT0FBTzs7cUJBRU47Ozt3QkFFTixnQ0FBb0IsUUFBTzs7UUFBUjs7bUJBRVgsYUFBYSxLQUFDLE9BQU8sS0FBSzs7O3dCQUVsQyx5QkFBWTs7Ozt5QkFBUSxLQUFDLGNBQWMsMkJBQVE7Ozt3QkFFM0MsNEJBQWU7Ozs7UUFFWCxVQUFVOzRCQUNFLEtBQUM7OztZQUFUO2dCQUNHLEtBQUssU0FBUTs7Z0JBQ1osVUFBVTtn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
//# sourceURL=../../../../kode/ked/view/menu/replacer.kode
