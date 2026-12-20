var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isArr: function (o) {return Array.isArray(o)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var sheenode

import post from "../../../kxk/post.js"

import theme from "../../theme/theme.js"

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
        this["onHeightChange"] = this["onHeightChange"].bind(this)
        this["onInputChange"] = this["onInputChange"].bind(this)
        this["setArgs"] = this["setArgs"].bind(this)
        this["rowFor"] = this["rowFor"].bind(this)
        sheenode.__super__.constructor.call(this,this.editor.screen,this.name)
        this.setColor('bg',theme.uniko.bg)
        label = {width:1}
        this.xwrInput = new multival(this.screen,`${this.name}_xwr`,['x','w','r'],{number:true,minWidth:4,min:0,max:999,percent:true,label:label})
        this.yhbInput = new multival(this.screen,`${this.name}_yhb`,['y','h','b'],{number:true,minWidth:4,min:0,max:999,percent:true,label:label})
        this.yhbInput.inputs[1].opt = Object.assign({},this.yhbInput.inputs[1].opt,{scaled:true})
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
        this.focusRing = this.rows.map(function (r)
        {
            return r.inputs[0]
        }).concat(this.posInputs)
        this.mouseItems = this.items
        return this.wheelItems = this.items
    }

    sheenode.prototype["onInputChange"] = function (value, name)
    {
        if (name.endsWith('yhb_h'))
        {
            return this.onHeightChange(value)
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
        else if (name.endsWith('yhb_b'))
        {
            this.node.b = value
            delete this.node.h
            delete this.node.fit
            this.yhbInput.inputs[1].set('')
        }
        return this.emit('shee.node',this.node)
    }

    sheenode.prototype["onHeightChange"] = function (value)
    {
        var parsed

        parsed = layout.parseHeight(value)
        if (!(parsed != null))
        {
            return
        }
        this.node.h = parsed.h
        if (parsed.scale > 1)
        {
            this.node.scale = parsed.scale
        }
        else
        {
            delete this.node.scale
        }
        delete this.node.b
        delete this.node.fit
        this.yhbInput.inputs[2].set('')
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
        return []
    }

    sheenode.prototype["argText"] = function (arg, value)
    {
        var _127_56_

        if (!(value != null))
        {
            return ''
        }
        switch (arg.type)
        {
            case 'items':
                return ((_k_.isArr(value) ? value : [value])).map(function (i)
                {
                    var _125_78_

                    return ((_125_78_=i.label) != null ? _125_78_ : i)
                }).join(' ')

            case 'strings':
                return (_k_.isArr(value) ? value.join(' ') : String(value))

            case 'lines':
                return ((_127_56_=layout.linesOf({text:value})[0]) != null ? _127_56_ : '')

        }

        return String(value)
    }

    sheenode.prototype["parseArg"] = function (arg, text, old)
    {
        var known, values, words, _146_55_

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
                return (words.length > 1 ? words : (((_146_55_=words[0]) != null ? _146_55_ : '')))

            case 'items':
                known = ((_k_.isArr(old) ? old : [])).filter(function (i)
                {
                    return (i.label != null)
                })
                return words.map(function (w)
                {
                    var _149_67_

                    return ((_149_67_=known.find(function (i)
                    {
                        return i.label === w
                    })) != null ? _149_67_ : w)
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
    
        var idx, type, _187_37_, _191_51_, _192_51_, _193_51_, _195_51_, _197_51_

        type = nodeinfo.typeOfNode(node)
        this.setArgs(((_187_37_=nodeinfo.ARGS[type]) != null ? _187_37_ : []))
        this.showArgs()
        this.watchText((node.editor != null ? node.editor.state : undefined))
        this.xwrInput.inputs[0].showText(String(((_191_51_=node.x) != null ? _191_51_ : '')))
        this.xwrInput.inputs[1].showText(String(((_192_51_=node.w) != null ? _192_51_ : '')))
        this.xwrInput.inputs[2].showText(String(((_193_51_=node.r) != null ? _193_51_ : '')))
        this.yhbInput.inputs[0].showText(String(((_195_51_=node.y) != null ? _195_51_ : '')))
        this.yhbInput.inputs[1].showText(layout.heightText(node))
        this.yhbInput.inputs[2].showText(String(((_197_51_=node.b) != null ? _197_51_ : '')))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZW5vZGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvY29sbW5zL3NoZWVub2RlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDc0IsV0FBVDs7T0FDUyxZQUFaOztPQUNZLGFBQVA7T0FBYyxlQUFkOztPQUNPLFdBQWY7T0FBb0IsWUFBcEI7T0FBMEIsZUFBMUI7O09BQ2UsY0FBZjs7O0FBRU4sWUFBRDs7eUJBQVU7YUFPTixVQUFJLFFBQVEsTUFBTTs7UUFBZjtRQUFRO1FBQU07Ozs7Ozs7Ozs7Ozs7Ozs7OztpREFFUCxLQUFDLE9BQU8sT0FBTyxLQUFDO1FBRXRCLEtBQUMsU0FBUyxLQUFLLE1BQU0sTUFBTTtRQUUzQixTQUFRLE1BQU07UUFFZCxLQUFDLGVBQWUsU0FBUyxLQUFDLFVBQVUsS0FBQyxZQUFhLElBQUksSUFBSSxNQUFLLE9BQU8sS0FBSyxTQUFTLEVBQUUsSUFBSSxFQUFFLElBQUksSUFBSSxRQUFRLEtBQUssTUFBTTtRQUN2SCxLQUFDLGVBQWUsU0FBUyxLQUFDLFVBQVUsS0FBQyxZQUFhLElBQUksSUFBSSxNQUFLLE9BQU8sS0FBSyxTQUFTLEVBQUUsSUFBSSxFQUFFLElBQUksSUFBSSxRQUFRLEtBQUssTUFBTTtRQUV2SCxLQUFDLFNBQVMsT0FBTyxHQUFHLE1BQU0sT0FBTyxVQUFVLEtBQUMsU0FBUyxPQUFPLEdBQUcsS0FBSyxPQUFPO1FBRTNFLEtBQUMsWUFBWSxLQUFDLFNBQVMsT0FBTyxPQUFPLEtBQUMsU0FBUzs0QkFFbEMsS0FBQzs7O1lBQVY7WUFDQSxNQUFNLEdBQUcsY0FBYyxLQUFDOzs2QkFFZixLQUFDOzs7WUFBVjtZQUNBLEtBQUMsY0FBYzs7UUFFbkIsS0FBQztRQUVELEtBQUMsWUFBWTs7O3dCQUVqQiw0QkFBZTs7UUFFWCxNQUFNLGNBQWM7ZUFDcEIsTUFBTSxhQUFjOzs7d0JBRXhCLHdCQUFXOzswQkFBUSxRQUFPOzttQkFBUyxLQUFDLFlBQVksSUFBSSxPQUFPOzs7O3dCQUUzRCxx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
