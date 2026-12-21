var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isArr: function (o) {return Array.isArray(o)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var sheenode

import post from "../../../kxk/post.js"

import kulur from "../../../kolor/kulur.js"

import theme from "../../theme/theme.js"
import icons from "../../theme/icons.js"

import layout from "../../edit/tool/layout.js"
import nodeinfo from "../../edit/tool/nodeinfo.js"

import view from "../base/view.js"
import input from "../base/input.js"
import multival from "../base/multival.js"

import spinner from "../nutshell/spinner.js"


sheenode = (function ()
{
    _k_.extend(sheenode, view)
    function sheenode (editor, name, funcol)
    {
        this.editor = editor
        this.name = name
        this.funcol = funcol
    
        var input, label

        this["draw"] = this["draw"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this["clearNode"] = this["clearNode"].bind(this)
        this["watchText"] = this["watchText"].bind(this)
        this["showArgs"] = this["showArgs"].bind(this)
        this["onNode"] = this["onNode"].bind(this)
        this["onMouseEnter"] = this["onMouseEnter"].bind(this)
        this["onArgAction"] = this["onArgAction"].bind(this)
        this["parseArg"] = this["parseArg"].bind(this)
        this["argKey"] = this["argKey"].bind(this)
        this["onScaleChange"] = this["onScaleChange"].bind(this)
        this["scaledHeight"] = this["scaledHeight"].bind(this)
        this["onInputChange"] = this["onInputChange"].bind(this)
        this["ringFocus"] = this["ringFocus"].bind(this)
        this["showScale"] = this["showScale"].bind(this)
        this["setArgs"] = this["setArgs"].bind(this)
        this["rowFor"] = this["rowFor"].bind(this)
        sheenode.__super__.constructor.call(this,this.editor.screen,this.name)
        this.setColor('bg',theme.uniko.bg)
        label = {width:1}
        this.xwrInput = new multival(this.screen,`${this.name}_xwr`,['x','w','r'],{number:true,minWidth:4,min:0,max:999,percent:true,label:label})
        this.yhbInput = new multival(this.screen,`${this.name}_yhb`,['y','h',{name:'s',label:icons.textscale,min:1,max:7,percent:false},'b'],{number:true,minWidth:4,min:0,max:999,percent:true,label:label})
        this.posInputs = this.xwrInput.inputs.concat(this.yhbInput.inputs)
        var list = _k_.list(this.posInputs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            input = list[_a_]
            input.on('valueChange',this.onInputChange)
        }
        var list1 = _k_.list(this.posInputs)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            input = list1[_b_]
            this.selectOnFocus(input)
        }
        this.setArgs([])
        this.isVisible = false
    }

    sheenode.prototype["selectOnFocus"] = function (input)
    {
        input.focusAction = 'selectAll'
        return input.blurAction = 'deselect'
    }

    sheenode.prototype["argAction"] = function (idx)
    {
        return (function (action, text)
        {
            return this.onArgAction(idx,action,text)
        }).bind(this)
    }

    sheenode.prototype["rowFor"] = function (arg, i)
    {
        var dropdown, input, number, row

        dropdown = arg.type === 'strings' && !arg.multi
        number = arg.type === 'int'
        row = new multival(this.screen,`${this.name}_arg${i}`,[arg.name],{minWidth:4,label:{width:9},dropdown:dropdown,number:number,min:0})
        input = row.inputs[0]
        if (dropdown)
        {
            input.setValues(this.argValues(arg))
        }
        else
        {
            this.selectOnFocus(input)
        }
        if (number)
        {
            input.on('valueChange',(function (value)
            {
                return this.onArgAction(i,'change',value)
            }).bind(this))
        }
        else
        {
            input.on('action',this.argAction(i))
        }
        return row
    }

    sheenode.prototype["setArgs"] = function (args)
    {
        if (args === this.args)
        {
            return
        }
        this.args = args
        this.argCount = args.length
        this.height = 1 + 2 * (this.argCount + 2)
        this.rows = args.map((function (arg, i)
        {
            return this.rowFor(arg,i)
        }).bind(this))
        this.items = this.rows.concat([this.xwrInput,this.yhbInput])
        this.ringFocus()
        this.mouseItems = this.items
        return this.wheelItems = this.items
    }

    sheenode.prototype["showScale"] = function (scales)
    {
        this.yhbInput.showField('s',scales)
        return this.ringFocus()
    }

    sheenode.prototype["ringFocus"] = function ()
    {
        return this.focusRing = this.rows.map(function (r)
        {
            return r.inputs[0]
        }).concat(this.posInputs.filter(function (i)
        {
            return i.visible()
        }))
    }

    sheenode.prototype["onInputChange"] = function (value, name)
    {
        if (name.endsWith('yhb_s'))
        {
            return this.onScaleChange(value)
        }
        if (!(_k_.isStr(value) && value.endsWith('%')))
        {
            value = parseInt(value)
        }
        if (name.endsWith('xwr_x'))
        {
            this.node.x = value
        }
        else if (name.endsWith('xwr_w'))
        {
            this.node.w = value
            delete this.node.r
            delete this.node.fit
            this.xwrInput.inputs[2].set('')
        }
        else if (name.endsWith('xwr_r'))
        {
            this.node.r = value
            delete this.node.w
            delete this.node.fit
            this.xwrInput.inputs[1].set('')
        }
        else if (name.endsWith('yhb_y'))
        {
            this.node.y = value
        }
        else if (name.endsWith('yhb_h'))
        {
            this.node.h = this.scaledHeight(value)
            delete this.node.b
            delete this.node.fit
            this.yhbInput.inputs[3].set('')
        }
        else if (name.endsWith('yhb_b'))
        {
            this.node.b = value
            delete this.node.h
            delete this.node.fit
            this.yhbInput.inputs[1].set('')
        }
        return this.emit('shee.node',this.node)
    }

    sheenode.prototype["scaledHeight"] = function (lines)
    {
        if (_k_.isStr(lines))
        {
            return lines
        }
        return lines * nodeinfo.scaleOfNode(this.node)
    }

    sheenode.prototype["linesText"] = function (node)
    {
        if (!(node.h != null))
        {
            return ''
        }
        if (_k_.isStr(node.h))
        {
            return node.h
        }
        return String(_k_.max(1,Math.floor(parseInt(node.h) / nodeinfo.scaleOfNode(node))))
    }

    sheenode.prototype["onScaleChange"] = function (value)
    {
        var lines, scale

        scale = parseInt(value)
        if (scale > 1)
        {
            this.node.scale = scale
        }
        else
        {
            delete this.node.scale
        }
        lines = this.yhbInput.inputs[1].current()
        if (_k_.isNum(this.node.h) && !_k_.empty(lines))
        {
            this.node.h = this.scaledHeight(parseInt(lines))
        }
        return this.emit('shee.node',this.node)
    }

    sheenode.prototype["argKey"] = function (idx)
    {
        return (idx === 0 ? nodeinfo.typeOfNode(this.node) : this.args[idx].name)
    }

    sheenode.prototype["argValues"] = function (arg)
    {
        if (_k_.isArr(arg.values))
        {
            return arg.values
        }
        if (arg.values === 'spinner.animations')
        {
            return Object.keys(spinner.animations)
        }
        if (arg.values === 'kulur.exts')
        {
            return kulur.exts
        }
        return []
    }

    sheenode.prototype["argText"] = function (arg, value)
    {
        var _143_56_

        if (!(value != null))
        {
            return ''
        }
        switch (arg.type)
        {
            case 'items':
                return ((_k_.isArr(value) ? value : [value])).map(function (i)
                {
                    var _141_78_

                    return ((_141_78_=i.label) != null ? _141_78_ : i)
                }).join(' ')

            case 'strings':
                return (_k_.isArr(value) ? value.join(' ') : String(value))

            case 'lines':
                return ((_143_56_=layout.linesOf({text:value})[0]) != null ? _143_56_ : '')

        }

        return String(value)
    }

    sheenode.prototype["parseArg"] = function (arg, text, old)
    {
        var known, values, words, _162_55_

        words = text.trim().split(/\s+/).filter(function (w)
        {
            return w.length
        })
        switch (arg.type)
        {
            case 'lines':
                return [text].concat(layout.linesOf({text:old}).slice(1))

            case 'int':
                if (_k_.empty(words))
                {
                    return null
                }
                if (!/^\d+$/.test(words[0]))
                {
                    return undefined
                }
                return parseInt(words[0])

            case 'strings':
                values = this.argValues(arg)
                if (words.some(function (w)
                    {
                        return !(_k_.in(w,values))
                    }))
                {
                    return undefined
                }
                if (words.length > 1 && !arg.multi)
                {
                    return undefined
                }
                return (words.length > 1 ? words : (((_162_55_=words[0]) != null ? _162_55_ : '')))

            case 'items':
                known = ((_k_.isArr(old) ? old : [])).filter(function (i)
                {
                    return (i.label != null)
                })
                return words.map(function (w)
                {
                    var _165_67_

                    return ((_165_67_=known.find(function (i)
                    {
                        return i.label === w
                    })) != null ? _165_67_ : w)
                })

        }

        return text
    }

    sheenode.prototype["onArgAction"] = function (idx, action, text)
    {
        var arg, key, value

        if (action !== 'change')
        {
            return
        }
        if (!(this.node != null))
        {
            return
        }
        arg = this.args[idx]
        key = this.argKey(idx)
        if (!(arg != null) || !(key != null))
        {
            return
        }
        value = this.parseArg(arg,text,this.node[key])
        if (value === undefined)
        {
            return
        }
        if (value === null)
        {
            delete this.node[key]
        }
        else
        {
            this.node[key] = value
        }
        if (arg.type === 'lines')
        {
            this.editor.state.syncEditorText(this.node)
        }
        return this.emit('shee.node',this.node)
    }

    sheenode.prototype["onMouseEnter"] = function (event)
    {
        if (this.node)
        {
            post.emit('sheetree.select',this.node.index)
        }
        return sheenode.__super__.onMouseEnter.call(this,event)
    }

    sheenode.prototype["onNode"] = function (node)
    {
        this.node = node
    
        var idx, type, _203_37_, _208_51_, _209_51_, _210_51_, _212_51_, _215_51_

        type = nodeinfo.typeOfNode(node)
        this.setArgs(((_203_37_=nodeinfo.ARGS[type]) != null ? _203_37_ : []))
        this.showScale((nodeinfo.TYPES[type] != null ? nodeinfo.TYPES[type].scales : undefined))
        this.showArgs()
        this.watchText((node.editor != null ? node.editor.state : undefined))
        this.xwrInput.inputs[0].showText(String(((_208_51_=node.x) != null ? _208_51_ : '')))
        this.xwrInput.inputs[1].showText(String(((_209_51_=node.w) != null ? _209_51_ : '')))
        this.xwrInput.inputs[2].showText(String(((_210_51_=node.r) != null ? _210_51_ : '')))
        this.yhbInput.inputs[0].showText(String(((_212_51_=node.y) != null ? _212_51_ : '')))
        this.yhbInput.inputs[1].showText(this.linesText(node))
        this.yhbInput.inputs[2].showText(String(nodeinfo.scaleOfNode(node)))
        this.yhbInput.inputs[3].showText(String(((_215_51_=node.b) != null ? _215_51_ : '')))
        idx = (this.node.bg && !this.node.fg ? 1 : 0)
        if ((this.funcol != null ? this.funcol.visible() : undefined) && this.funcol.active && !this.funcol.collapsed())
        {
            return post.emit('colorpicker.show',[this.node.fg,this.node.bg],{focus:false,select:idx,node:this.node})
        }
    }

    sheenode.prototype["showArgs"] = function ()
    {
        var arg, i

        var list = _k_.list(this.args)
        for (i = 0; i < list.length; i++)
        {
            arg = list[i]
            this.rows[i].inputs[0].showText(this.argText(arg,this.node[this.argKey(i)]))
        }
    }

    sheenode.prototype["watchText"] = function (state)
    {
        if (state === this.watched)
        {
            return
        }
        ;(this.watched != null ? this.watched.removeListener('lines.changed',this.showArgs) : undefined)
        this.watched = state
        return (this.watched != null ? this.watched.on('lines.changed',this.showArgs) : undefined)
    }

    sheenode.prototype["clearNode"] = function ()
    {
        this.watchText(null)
        return delete this.node
    }

    sheenode.prototype["layout"] = function (x, y, w, h)
    {
        sheenode.__super__.layout.call(this,x,y,w,h)
    
        return this.layout_vbox(x,y,w,h,this.items)
    }

    sheenode.prototype["draw"] = function ()
    {
        var item

        if (this.hidden() || this.collapsed())
        {
            return
        }
        this.cells.fill_rect(0,0,-1,-1,' ',null,this.color.bg)
        var list = _k_.list(this.items)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            item.draw()
        }
        return sheenode.__super__.draw.call(this)
    }

    return sheenode
})()

export default sheenode;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZW5vZGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvY29sbW5zL3NoZWVub2RlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDc0IsV0FBVDs7T0FDUyxZQUFUOztPQUNTLFlBQVo7T0FBa0IsWUFBbEI7O09BQ1ksYUFBUDtPQUFjLGVBQWQ7O09BQ08sV0FBZjtPQUFvQixZQUFwQjtPQUEwQixlQUExQjs7T0FDZSxjQUFmOzs7QUFFTixZQUFEOzt5QkFBVTthQU9OLFVBQUksUUFBUSxNQUFNOztRQUFmO1FBQVE7UUFBTTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O2lEQUVQLEtBQUMsT0FBTyxPQUFPLEtBQUM7UUFFdEIsS0FBQyxTQUFTLEtBQUssTUFBTSxNQUFNO1FBRTNCLFNBQVEsTUFBTTtRQUVkLEtBQUMsZUFBZSxTQUFTLEtBQUMsVUFBVSxLQUFDLFlBQWEsSUFBSSxJQUFJLE1BQUssT0FBTyxLQUFLLFNBQVMsRUFBRSxJQUFJLEVBQUUsSUFBSSxJQUFJLFFBQVEsS0FBSyxNQUFNO1FBQ3ZILEtBQUMsZUFBZSxTQUFTLEtBQUMsVUFBVSxLQUFDLFlBQWEsSUFBSSxLQUFLLEtBQUssSUFBSSxNQUFNLE1BQU0sVUFBVSxJQUFJLEVBQUUsSUFBSSxFQUFFLFFBQVEsT0FBTyxNQUFLLE9BQU8sS0FBSyxTQUFTLEVBQUUsSUFBSSxFQUFFLElBQUksSUFBSSxRQUFRLEtBQUssTUFBTTtRQUVsTCxLQUFDLFlBQVksS0FBQyxTQUFTLE9BQU8sT0FBTyxLQUFDLFNBQVM7NEJBRWxDLEtBQUM7OztZQUFWO1lBQ0EsTUFBTSxHQUFHLGNBQWMsS0FBQzs7NkJBRWYsS0FBQzs7O1lBQVY7WUFDQSxLQUFDLGNBQWM7O1FBRW5CLEtBQUM7UUFFRCxLQUFDLFlBQVk7Ozt3QkFFakIsNEJBQWU7O1FBRVgsTUFBTSxjQUFjO2VBQ3BCLE1BQU0sYUFBYzs7O3dCQUV4Qix3QkFBVzs7MEJBQVEsUUFBTzs7bUJBQVMsS0FBQyxZQUFZLElBQUksT0FBTzs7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
