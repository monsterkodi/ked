var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isArr: function (o) {return Array.isArray(o)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var sheenode

import post from "../../../kxk/post.js"

import theme from "../../theme/theme.js"

import layout from "../../edit/tool/layout.js"
import nodeinfo from "../../edit/tool/nodeinfo.js"

import view from "../base/view.js"
import input from "../base/input.js"
import tripleinput from "../base/tripleinput.js"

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
        this.xwrInput = new tripleinput(this.screen,`${this.name}_xwr`,['x','w','r'],{number:true,minWidth:4,min:0,max:999,percent:true,label:label})
        this.yhbInput = new tripleinput(this.screen,`${this.name}_yhb`,['y','h','b'],{number:true,minWidth:4,min:0,max:999,percent:true,label:label})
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
        var dropdown, input, row

        dropdown = arg.type === 'strings' && !arg.multi
        row = new tripleinput(this.screen,`${this.name}_arg${i}`,[arg.name],{minWidth:4,label:{width:9},dropdown:dropdown})
        input = row.inputs[0]
        if (dropdown)
        {
            input.setValues(this.argValues(arg))
        }
        else
        {
            this.selectOnFocus(input)
        }
        input.on('action',this.argAction(i))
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
        return this.wheelItems = [this.xwrInput,this.yhbInput]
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
        if (!(value != null))
        {
            return ''
        }
        switch (arg.type)
        {
            case 'items':
                return ((_k_.isArr(value) ? value : [value])).map(function (i)
                {
                    var _121_78_

                    return ((_121_78_=i.label) != null ? _121_78_ : i)
                }).join(' ')

            case 'strings':
                return (_k_.isArr(value) ? value.join(' ') : String(value))

        }

        return String(value)
    }

    sheenode.prototype["parseArg"] = function (arg, text, old)
    {
        var known, values, words, _139_55_

        words = text.trim().split(/\s+/).filter(function (w)
        {
            return w.length
        })
        switch (arg.type)
        {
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
                return (words.length > 1 ? words : (((_139_55_=words[0]) != null ? _139_55_ : '')))

            case 'items':
                known = ((_k_.isArr(old) ? old : [])).filter(function (i)
                {
                    return (i.label != null)
                })
                return words.map(function (w)
                {
                    var _142_67_

                    return ((_142_67_=known.find(function (i)
                    {
                        return i.label === w
                    })) != null ? _142_67_ : w)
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
    
        var arg, i, idx, type, _178_37_, _183_51_, _184_51_, _185_51_, _187_51_, _189_51_

        type = nodeinfo.typeOfNode(node)
        this.setArgs(((_178_37_=nodeinfo.ARGS[type]) != null ? _178_37_ : []))
        var list = _k_.list(this.args)
        for (i = 0; i < list.length; i++)
        {
            arg = list[i]
            this.rows[i].inputs[0].showText(this.argText(arg,node[this.argKey(i)]))
        }
        this.xwrInput.inputs[0].showText(String(((_183_51_=node.x) != null ? _183_51_ : '')))
        this.xwrInput.inputs[1].showText(String(((_184_51_=node.w) != null ? _184_51_ : '')))
        this.xwrInput.inputs[2].showText(String(((_185_51_=node.r) != null ? _185_51_ : '')))
        this.yhbInput.inputs[0].showText(String(((_187_51_=node.y) != null ? _187_51_ : '')))
        this.yhbInput.inputs[1].showText(layout.heightText(node))
        this.yhbInput.inputs[2].showText(String(((_189_51_=node.b) != null ? _189_51_ : '')))
        idx = (this.node.bg && !this.node.fg ? 1 : 0)
        if ((this.funcol != null ? this.funcol.visible() : undefined) && this.funcol.active && !this.funcol.collapsed())
        {
            return post.emit('colorpicker.show',[this.node.fg,this.node.bg],{focus:false,select:idx,node:this.node})
        }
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZW5vZGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvY29sbW5zL3NoZWVub2RlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDc0IsV0FBVDs7T0FDUyxZQUFaOztPQUNZLGFBQVA7T0FBYyxlQUFkOztPQUNPLFdBQWY7T0FBb0IsWUFBcEI7T0FBMEIsa0JBQTFCOztPQUNlLGNBQWY7OztBQUVOLFlBQUQ7O3lCQUFVO2FBT04sVUFBSSxRQUFRLE1BQU07O1FBQWY7UUFBUTtRQUFNOzs7Ozs7Ozs7Ozs7Ozs7aURBRVAsS0FBQyxPQUFPLE9BQU8sS0FBQztRQUV0QixLQUFDLFNBQVMsS0FBSyxNQUFNLE1BQU07UUFFM0IsU0FBUSxNQUFNO1FBRWQsS0FBQyxlQUFlLFlBQVksS0FBQyxVQUFVLEtBQUMsWUFBYSxJQUFJLElBQUksTUFBSyxPQUFPLEtBQUssU0FBUyxFQUFFLElBQUksRUFBRSxJQUFJLElBQUksUUFBUSxLQUFLLE1BQU07UUFDMUgsS0FBQyxlQUFlLFlBQVksS0FBQyxVQUFVLEtBQUMsWUFBYSxJQUFJLElBQUksTUFBSyxPQUFPLEtBQUssU0FBUyxFQUFFLElBQUksRUFBRSxJQUFJLElBQUksUUFBUSxLQUFLLE1BQU07UUFFMUgsS0FBQyxTQUFTLE9BQU8sR0FBRyxNQUFNLE9BQU8sVUFBVSxLQUFDLFNBQVMsT0FBTyxHQUFHLEtBQUssT0FBTztRQUUzRSxLQUFDLFlBQVksS0FBQyxTQUFTLE9BQU8sT0FBTyxLQUFDLFNBQVM7NEJBRWxDLEtBQUM7OztZQUFWO1lBQ0EsTUFBTSxHQUFHLGNBQWMsS0FBQzs7NkJBRWYsS0FBQzs7O1lBQVY7WUFDQSxLQUFDLGNBQWM7O1FBRW5CLEtBQUM7UUFFRCxLQUFDLFlBQVk7Ozt3QkFFakIsNEJBQWU7O1FBRVgsTUFBTSxjQUFjO2VBQ3BCLE1BQU0sYUFBYzs7O3dCQUV4Qix3QkFBVzs7MEJBQVEsUUFBTzs7bUJBQVMsS0FBQyxZQUFZLElBQUksT0FBTzs7Ozt3QkFFM0QscUJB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
