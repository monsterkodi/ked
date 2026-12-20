var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isArr: function (o) {return Array.isArray(o)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var sheenode

import post from "../../../kxk/post.js"

import theme from "../../theme/theme.js"

import layout from "../../edit/tool/layout.js"
import nodeinfo from "../../edit/tool/nodeinfo.js"

import view from "../base/view.js"
import input from "../base/input.js"
import label from "../base/label.js"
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
        var dropdown, input, number, readonly, row

        readonly = arg.type === 'lines'
        dropdown = arg.type === 'strings' && !arg.multi
        number = arg.type === 'int'
        row = new multival(this.screen,`${this.name}_arg${i}`,[arg.name],{minWidth:4,label:{width:9},dropdown:dropdown,number:number,readonly:readonly,min:0})
        input = row.inputs[0]
        if (readonly)
        {
            return row
        }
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
        }).filter(function (i)
        {
            return !(i instanceof label)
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
        var _130_56_

        if (!(value != null))
        {
            return ''
        }
        switch (arg.type)
        {
            case 'items':
                return ((_k_.isArr(value) ? value : [value])).map(function (i)
                {
                    var _128_78_

                    return ((_128_78_=i.label) != null ? _128_78_ : i)
                }).join(' ')

            case 'strings':
                return (_k_.isArr(value) ? value.join(' ') : String(value))

            case 'lines':
                return ((_130_56_=layout.linesOf({text:value})[0]) != null ? _130_56_ : '')

        }

        return String(value)
    }

    sheenode.prototype["parseArg"] = function (arg, text, old)
    {
        var known, values, words, _149_55_

        words = text.trim().split(/\s+/).filter(function (w)
        {
            return w.length
        })
        switch (arg.type)
        {
            case 'lines':
                return undefined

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
                return (words.length > 1 ? words : (((_149_55_=words[0]) != null ? _149_55_ : '')))

            case 'items':
                known = ((_k_.isArr(old) ? old : [])).filter(function (i)
                {
                    return (i.label != null)
                })
                return words.map(function (w)
                {
                    var _152_67_

                    return ((_152_67_=known.find(function (i)
                    {
                        return i.label === w
                    })) != null ? _152_67_ : w)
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
    
        var idx, type, _188_37_, _192_51_, _193_51_, _194_51_, _196_51_, _198_51_

        type = nodeinfo.typeOfNode(node)
        this.setArgs(((_188_37_=nodeinfo.ARGS[type]) != null ? _188_37_ : []))
        this.showArgs()
        this.watchText((node.editor != null ? node.editor.state : undefined))
        this.xwrInput.inputs[0].showText(String(((_192_51_=node.x) != null ? _192_51_ : '')))
        this.xwrInput.inputs[1].showText(String(((_193_51_=node.w) != null ? _193_51_ : '')))
        this.xwrInput.inputs[2].showText(String(((_194_51_=node.r) != null ? _194_51_ : '')))
        this.yhbInput.inputs[0].showText(String(((_196_51_=node.y) != null ? _196_51_ : '')))
        this.yhbInput.inputs[1].showText(layout.heightText(node))
        this.yhbInput.inputs[2].showText(String(((_198_51_=node.b) != null ? _198_51_ : '')))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZW5vZGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvY29sbW5zL3NoZWVub2RlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDc0IsV0FBVDs7T0FDUyxZQUFaOztPQUNZLGFBQVA7T0FBYyxlQUFkOztPQUNPLFdBQWY7T0FBb0IsWUFBcEI7T0FBMEIsWUFBMUI7T0FBZ0MsZUFBaEM7O09BQ2UsY0FBZjs7O0FBRU4sWUFBRDs7eUJBQVU7YUFPTixVQUFJLFFBQVEsTUFBTTs7UUFBZjtRQUFRO1FBQU07Ozs7Ozs7Ozs7Ozs7Ozs7OztpREFFUCxLQUFDLE9BQU8sT0FBTyxLQUFDO1FBRXRCLEtBQUMsU0FBUyxLQUFLLE1BQU0sTUFBTTtRQUUzQixTQUFRLE1BQU07UUFFZCxLQUFDLGVBQWUsU0FBUyxLQUFDLFVBQVUsS0FBQyxZQUFhLElBQUksSUFBSSxNQUFLLE9BQU8sS0FBSyxTQUFTLEVBQUUsSUFBSSxFQUFFLElBQUksSUFBSSxRQUFRLEtBQUssTUFBTTtRQUN2SCxLQUFDLGVBQWUsU0FBUyxLQUFDLFVBQVUsS0FBQyxZQUFhLElBQUksSUFBSSxNQUFLLE9BQU8sS0FBSyxTQUFTLEVBQUUsSUFBSSxFQUFFLElBQUksSUFBSSxRQUFRLEtBQUssTUFBTTtRQUV2SCxLQUFDLFNBQVMsT0FBTyxHQUFHLE1BQU0sT0FBTyxVQUFVLEtBQUMsU0FBUyxPQUFPLEdBQUcsS0FBSyxPQUFPO1FBRTNFLEtBQUMsWUFBWSxLQUFDLFNBQVMsT0FBTyxPQUFPLEtBQUMsU0FBUzs0QkFFbEMsS0FBQzs7O1lBQVY7WUFDQSxNQUFNLEdBQUcsY0FBYyxLQUFDOzs2QkFFZixLQUFDOzs7WUFBVjtZQUNBLEtBQUMsY0FBYzs7UUFFbkIsS0FBQztRQUVELEtBQUMsWUFBWTs7O3dCQUVqQiw0QkFBZTs7UUFFWCxNQUFNLGNBQWM7ZUFDcEIsTUFBTSxhQUFjOzs7d0JBRXhCLHdCQUFXOzswQkFBUSxRQUFPOzttQkFBUyxLQUFDLFlBQVksSUFBSSxPQUFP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
