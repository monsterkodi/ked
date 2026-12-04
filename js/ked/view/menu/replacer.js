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
        var applied, change, changed, changedLines, changes, err, errors, file, item, line, lines, newText, parts, replaced, result, search, sfil, text, _180_33_

        search = ((_180_33_=this.lastSearchText) != null ? _180_33_ : this.input.current())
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmVwbGFjZXIuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbWVudS9yZXBsYWNlci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNO0lBQUs7O09BQ04sWUFBUjtPQUFjLFlBQWQ7O09BQ1EsYUFBUDs7T0FDTyxZQUFYOztPQUNXLG1CQUFBO09BQWEsZUFBQTs7O0FBQzlCLFlBQUQ7O3lCQUFVO2FBR04sVUFBSSxRQUFRLFFBQVE7O1FBQWpCO1FBQVE7UUFBUTs7Ozs7Ozs7Ozs7Ozs7aURBRVQsS0FBQyxPQUFPLEtBQUMsT0FBTyxLQUFDO1lBRXBCLEtBQUMsU0FBUTs7WUFDUixLQUFLLEdBQUcsZ0JBQWdCLEtBQUM7WUFDekIsS0FBSyxHQUFHLGNBQWdCLEtBQUM7O1FBRTdCLEtBQUM7UUFDRCxLQUFDLFdBQVc7UUFDWixLQUFDO1FBQ0QsS0FBQyxXQUFXO1FBRVosS0FBQyxTQUFTLFFBQVcsTUFBTSxTQUFTO1FBQ3BDLEtBQUMsU0FBUyxXQUFXLE1BQU0sU0FBUztRQUNwQyxLQUFDLFNBQVMsV0FBVyxNQUFNLFNBQVM7UUFFcEMsS0FBQyxRQUFRLE9BQU8scUJBQVcsR0FBRSxHQUFFOztnQkFDeEIsTUFBSzs7dUJBQ0YsS0FBQyxNQUFNOztnQkFDVixNQUFLOzt1QkFDRixLQUFDLE1BQU07Ozs7O3dCQUVyQix5QkFBTSxNQUFLOzs7O1FBRVAsS0FBQyxZQUFZO1FBQ2IsS0FBQztRQUNELEtBQUM7UUFFRCxZQUFZLEtBQUMsT0FBTyxLQUFLO3VCQUVRLEtBQUMsTUFBTTs7WUFBeEMsS0FBQyxPQUFPOztxQkFFTjs7O3dCQUVOLGdDQUFvQixRQUFPOztRQUFSOzttQkFFWCxhQUFhLEtBQUMsT0FBTyxLQUFLOzs7d0JBRWxDLHlCQUFZOzs7O3lCQUFRLEtBQUMsY0FBYywyQkFBUTs7O3dCQUUzQyw0QkFBZTs7OztRQUVYLFVBQVU7NEJBQ0UsS0FBQzs7O1lBQVQ7Z0JBQ0csS0FBSyxTQUFROztnQkFDWixVQUFVO2dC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
//# sourceURL=../../../../kode/ked/view/menu/replacer.kode
