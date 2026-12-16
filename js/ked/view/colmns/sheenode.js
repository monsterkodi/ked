var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isArr: function (o) {return Array.isArray(o)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var sheenode

import post from "../../../kxk/post.js"

import theme from "../../theme/theme.js"

import view from "../base/view.js"
import input from "../base/input.js"
import tripleinput from "../base/tripleinput.js"

import layout from "../../edit/tool/layout.js"
import nodeinfo from "../../edit/tool/nodeinfo.js"

import spinner from "../nutshell/spinner.js"


sheenode = (function ()
{
    _k_.extend(sheenode, view)
    function sheenode (editor, name, funcol)
    {
        this.editor = editor
        this.name = name
        this.funcol = funcol
    
        var i, input, label, row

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
        this.argRows = []
        this.dropRows = []
        for (i = 0; i < 3; i++)
        {
            row = new tripleinput(this.screen,`${this.name}_arg${i}`,['arg'],{minWidth:4,label:{width:9}})
            row.inputs[0].on('action',this.argAction(i))
            this.argRows.push(row)
            row = new tripleinput(this.screen,`${this.name}_drop${i}`,['arg'],{minWidth:4,label:{width:9},dropdown:true})
            row.inputs[0].on('action',this.argAction(i))
            this.dropRows.push(row)
        }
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
        var list1 = _k_.list(this.posInputs.concat(this.argRows.map(function (r)
        {
            return r.inputs[0]
        })))
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            input = list1[_b_]
            input.focusAction = 'selectAll'
            input.blurAction = 'deselect'
        }
        this.args = []
        this.setArgs([])
        this.isVisible = false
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
        return ((arg.type === 'strings' && !arg.multi) ? this.dropRows[i] : this.argRows[i])
    }

    sheenode.prototype["setArgs"] = function (args)
    {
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
                    var _116_78_

                    return ((_116_78_=i.label) != null ? _116_78_ : i)
                }).join(' ')

            case 'strings':
                return (_k_.isArr(value) ? value.join(' ') : String(value))

        }

        return String(value)
    }

    sheenode.prototype["parseArg"] = function (arg, text, old)
    {
        var known, values, words, _134_55_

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
                return (words.length > 1 ? words : (((_134_55_=words[0]) != null ? _134_55_ : '')))

            case 'items':
                known = ((_k_.isArr(old) ? old : [])).filter(function (i)
                {
                    return (i.label != null)
                })
                return words.map(function (w)
                {
                    var _137_67_

                    return ((_137_67_=known.find(function (i)
                    {
                        return i.label === w
                    })) != null ? _137_67_ : w)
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
    
        var arg, i, idx, row, type, _173_37_, _181_51_, _182_51_, _183_51_, _185_51_, _187_51_

        type = nodeinfo.typeOfNode(node)
        this.setArgs(((_173_37_=nodeinfo.ARGS[type]) != null ? _173_37_ : []))
        var list = _k_.list(this.args)
        for (i = 0; i < list.length; i++)
        {
            arg = list[i]
            row = this.rows[i]
            row.items[0].set(arg.name)
            if (row === this.dropRows[i])
            {
                row.inputs[0].setValues(this.argValues(arg))
            }
            row.inputs[0].showText(this.argText(arg,node[this.argKey(i)]))
        }
        this.xwrInput.inputs[0].showText(String(((_181_51_=node.x) != null ? _181_51_ : '')))
        this.xwrInput.inputs[1].showText(String(((_182_51_=node.w) != null ? _182_51_ : '')))
        this.xwrInput.inputs[2].showText(String(((_183_51_=node.r) != null ? _183_51_ : '')))
        this.yhbInput.inputs[0].showText(String(((_185_51_=node.y) != null ? _185_51_ : '')))
        this.yhbInput.inputs[1].showText(layout.heightText(node))
        this.yhbInput.inputs[2].showText(String(((_187_51_=node.b) != null ? _187_51_ : '')))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZW5vZGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvY29sbW5zL3NoZWVub2RlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDc0IsV0FBVDs7T0FDUyxZQUFaOztPQUNZLFdBQWY7T0FBb0IsWUFBcEI7T0FBMEIsa0JBQTFCOztPQUNlLGFBQVA7T0FBYyxlQUFkOztPQUNPLGNBQWY7OztBQUVOLFlBQUQ7O3lCQUFVO2FBT04sVUFBSSxRQUFRLE1BQU07O1FBQWY7UUFBUTtRQUFNOzs7Ozs7Ozs7Ozs7Ozs7aURBRVAsS0FBQyxPQUFPLE9BQU8sS0FBQztRQUV0QixLQUFDLFNBQVMsS0FBSyxNQUFNLE1BQU07UUFFM0IsU0FBUSxNQUFNO1FBRWQsS0FBQztRQUNELEtBQUM7YUFDRyxJQUFLLE9BQUk7O1lBQ1QsVUFBVSxZQUFZLEtBQUMsVUFBVSxLQUFDLFdBQVcsS0FBSyxRQUFPLFNBQVMsRUFBRSxPQUFPLE1BQU07WUFDakYsSUFBSSxPQUFPLEdBQUcsR0FBRyxTQUFTLEtBQUMsVUFBVTtZQUNyQyxLQUFDLFFBQVEsS0FBSztZQUNkLFVBQVUsWUFBWSxLQUFDLFVBQVUsS0FBQyxZQUFZLEtBQUssUUFBTyxTQUFTLEVBQUUsT0FBTyxNQUFNLEdBQUcsU0FBUztZQUM5RixJQUFJLE9BQU8sR0FBRyxHQUFHLFNBQVMsS0FBQyxVQUFVO1lBQ3JDLEtBQUMsU0FBUyxLQUFLOztRQUVuQixLQUFDLGVBQWlCLFlBQVksS0FBQyxVQUFVLEtBQUMsWUFBYSxJQUFJLElBQUksTUFBSyxPQUFPLEtBQUssU0FBUyxFQUFFLElBQUksRUFBRSxJQUFJLElBQUksUUFBUSxLQUFLLE1BQU07UUFDNUgsS0FBQyxlQUFpQixZQUFZLEtBQUMsVUFBVSxLQUFDLFlBQWEsSUFBSSxJQUFJLE1BQUssT0FBTyxLQUFLLFNBQVMsRUFBRSxJQUFJLEVBQUUsSUFBSSxJQUFJLFFBQVEsS0FBSyxNQUFNO1FBRTVILEtBQUMsU0FBUyxPQUFPLEdBQUcsTUFBTSxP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
