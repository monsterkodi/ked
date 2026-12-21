var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, isArr: function (o) {return Array.isArray(o)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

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
        this["targets"] = this["targets"].bind(this)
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
        var node

        if (name.endsWith('yhb_s'))
        {
            return this.onScaleChange(value)
        }
        if (!(_k_.isStr(value) && value.endsWith('%')))
        {
            value = parseInt(value)
        }
        var list = _k_.list(this.targets())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            node = list[_a_]
            if (name.endsWith('xwr_x'))
            {
                node.x = value
            }
            else if (name.endsWith('xwr_w'))
            {
                node.w = value
                delete node.r
                delete node.fit
            }
            else if (name.endsWith('xwr_r'))
            {
                node.r = value
                delete node.w
                delete node.fit
            }
            else if (name.endsWith('yhb_y'))
            {
                node.y = value
            }
            else if (name.endsWith('yhb_h'))
            {
                node.h = this.scaledHeight(node,value)
                delete node.b
                delete node.fit
            }
            else if (name.endsWith('yhb_b'))
            {
                node.b = value
                delete node.h
                delete node.fit
            }
        }
        if (name.endsWith('xwr_w'))
        {
            this.xwrInput.inputs[2].set('')
        }
        else if (name.endsWith('xwr_r'))
        {
            this.xwrInput.inputs[1].set('')
        }
        else if (name.endsWith('yhb_h'))
        {
            this.yhbInput.inputs[3].set('')
        }
        else if (name.endsWith('yhb_b'))
        {
            this.yhbInput.inputs[1].set('')
        }
        return this.emit('shee.node',this.node)
    }

    sheenode.prototype["targets"] = function ()
    {
        var sel

        sel = this.editor.state.selectedSheetNodes()
        return ((_k_.in(this.node,sel)) ? sel : [this.node])
    }

    sheenode.prototype["scales"] = function (node)
    {
        return (nodeinfo.TYPES[nodeinfo.typeOfNode(node)] != null ? nodeinfo.TYPES[nodeinfo.typeOfNode(node)].scales : undefined)
    }

    sheenode.prototype["scaledHeight"] = function (node, lines)
    {
        if (_k_.isStr(lines))
        {
            return lines
        }
        return lines * nodeinfo.scaleOfNode(node)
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
        var lines, node, scale

        scale = parseInt(value)
        var list = _k_.list(this.targets())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            node = list[_a_]
            if (!this.scales(node))
            {
                continue
            }
            lines = ((_k_.isNum(node.h)) ? _k_.max(1,Math.floor(node.h / nodeinfo.scaleOfNode(node))) : null)
            scale > 1 ? node.scale = scale : delete node.scale
            if ((lines != null))
            {
                node.h = this.scaledHeight(node,lines)
            }
        }
        return this.emit('shee.node',this.node)
    }

    sheenode.prototype["argKey"] = function (idx)
    {
        return (idx === 0 ? nodeinfo.typeOfNode(this.node) : this.args[idx].name)
    }

    sheenode.prototype["argValues"] = function (arg)
    {
        var first, values, _148_27_

        values = ((function ()
        {
            switch (arg.values)
            {
                case 'spinner.animations':
                    return Object.keys(spinner.animations).sort()

                case 'kulur.exts':
                    return kulur.exts.slice().sort()

                default:
                    return (_k_.isArr(arg.values) ? arg.values : [])
            }

        }).bind(this))()
        first = (((_148_27_=arg.first) != null ? _148_27_ : [])).filter(function (v)
        {
            return _k_.in(v,values)
        })
        return first.concat(values.filter(function (v)
        {
            return !(_k_.in(v,first))
        }))
    }

    sheenode.prototype["argText"] = function (arg, value)
    {
        var _158_56_

        if (!(value != null))
        {
            return ''
        }
        switch (arg.type)
        {
            case 'items':
                return ((_k_.isArr(value) ? value : [value])).map(function (i)
                {
                    var _156_78_

                    return ((_156_78_=i.label) != null ? _156_78_ : i)
                }).join(' ')

            case 'strings':
                return (_k_.isArr(value) ? value.join(' ') : String(value))

            case 'lines':
                return ((_158_56_=layout.linesOf({text:value})[0]) != null ? _158_56_ : '')

        }

        return String(value)
    }

    sheenode.prototype["parseArg"] = function (arg, text, old)
    {
        var known, values, words, _177_55_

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
                return (words.length > 1 ? words : (((_177_55_=words[0]) != null ? _177_55_ : '')))

            case 'items':
                known = ((_k_.isArr(old) ? old : [])).filter(function (i)
                {
                    return (i.label != null)
                })
                return words.map(function (w)
                {
                    var _180_67_

                    return ((_180_67_=known.find(function (i)
                    {
                        return i.label === w
                    })) != null ? _180_67_ : w)
                })

        }

        return text
    }

    sheenode.prototype["onArgAction"] = function (idx, action, text)
    {
        var arg, key, node, value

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
        var list = _k_.list(this.targets())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            node = list[_a_]
            value = this.parseArg(arg,text,node[key])
            if (value === undefined)
            {
                continue
            }
            if (value === null)
            {
                delete node[key]
            }
            else
            {
                node[key] = value
            }
            if (arg.type === 'lines')
            {
                this.editor.state.syncEditorText(node)
            }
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
    
        var idx, nodes, same, type, _227_51_, _228_51_, _229_51_, _231_51_, _234_51_

        type = nodeinfo.typeOfNode(node)
        nodes = this.targets()
        same = nodes.every(function (n)
        {
            return nodeinfo.typeOfNode(n) === type
        })
        this.setArgs((same && nodeinfo.ARGS[type]) || [])
        this.showScale(nodes.some((function (n)
        {
            return this.scales(n)
        }).bind(this)))
        this.showArgs()
        this.watchText((node.editor != null ? node.editor.state : undefined))
        this.xwrInput.inputs[0].showText(String(((_227_51_=node.x) != null ? _227_51_ : '')))
        this.xwrInput.inputs[1].showText(String(((_228_51_=node.w) != null ? _228_51_ : '')))
        this.xwrInput.inputs[2].showText(String(((_229_51_=node.r) != null ? _229_51_ : '')))
        this.yhbInput.inputs[0].showText(String(((_231_51_=node.y) != null ? _231_51_ : '')))
        this.yhbInput.inputs[1].showText(this.linesText(node))
        this.yhbInput.inputs[2].showText(String(nodeinfo.scaleOfNode(node)))
        this.yhbInput.inputs[3].showText(String(((_234_51_=node.b) != null ? _234_51_ : '')))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZW5vZGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvY29sbW5zL3NoZWVub2RlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDc0IsV0FBVDs7T0FDUyxZQUFUOztPQUNTLFlBQVo7T0FBa0IsWUFBbEI7O09BQ1ksYUFBUDtPQUFjLGVBQWQ7O09BQ08sV0FBZjtPQUFvQixZQUFwQjtPQUEwQixlQUExQjs7T0FDZSxjQUFmOzs7QUFFTixZQUFEOzt5QkFBVTthQU9OLFVBQUksUUFBUSxNQUFNOztRQUFmO1FBQVE7UUFBTTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztpREFFUCxLQUFDLE9BQU8sT0FBTyxLQUFDO1FBRXRCLEtBQUMsU0FBUyxLQUFLLE1BQU0sTUFBTTtRQUUzQixTQUFRLE1BQU07UUFFZCxLQUFDLGVBQWUsU0FBUyxLQUFDLFVBQVUsS0FBQyxZQUFhLElBQUksSUFBSSxNQUFLLE9BQU8sS0FBSyxTQUFTLEVBQUUsSUFBSSxFQUFFLElBQUksSUFBSSxRQUFRLEtBQUssTUFBTTtRQUN2SCxLQUFDLGVBQWUsU0FBUyxLQUFDLFVBQVUsS0FBQyxZQUFhLElBQUksS0FBSyxLQUFLLElBQUksTUFBTSxNQUFNLFVBQVUsSUFBSSxFQUFFLElBQUksRUFBRSxRQUFRLE9BQU8sTUFBSyxPQUFPLEtBQUssU0FBUyxFQUFFLElBQUksRUFBRSxJQUFJLElBQUksUUFBUSxLQUFLLE1BQU07UUFFbEwsS0FBQyxZQUFZLEtBQUMsU0FBUyxPQUFPLE9BQU8sS0FBQyxTQUFTOzRCQUVsQyxLQUFDOzs7WUFBVjtZQUNBLE1BQU0sR0FBRyxjQUFjLEtBQUM7OzZCQUVmLEtBQUM7OztZQUFWO1lBQ0EsS0FBQyxjQUFjOztRQUVuQixLQUFDO1FBRUQsS0FBQyxZQUFZOzs7d0JBRWpCLDRCQUFlOztRQUVYLE1BQU0sY0FBYztlQUNwQixNQUFNLGFBQWM7Ozt3QkFFeEIsd0JBQVc7OzBCQUFRLFFBQU87O21CQUFTLEtBQUMsWUFBWSxJQUFJLE9BQU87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
