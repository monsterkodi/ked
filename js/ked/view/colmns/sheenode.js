var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var sheenode

import post from "../../../kxk/post.js"

import theme from "../../theme/theme.js"

import view from "../base/view.js"
import input from "../base/input.js"
import tripleinput from "../base/tripleinput.js"

import layout from "../../edit/tool/layout.js"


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
        this["onTypeAction"] = this["onTypeAction"].bind(this)
        this["onHeightChange"] = this["onHeightChange"].bind(this)
        this["onInputChange"] = this["onInputChange"].bind(this)
        sheenode.__super__.constructor.call(this,this.editor.screen,this.name)
        this.height = 7
        this.setColor('bg',theme.uniko.bg)
        label = {width:1}
        this.typeArg = new tripleinput(this.screen,`${this.name}_typearg`,['type','arg'])
        this.xwrInput = new tripleinput(this.screen,`${this.name}_xwr`,['x','w','r'],{number:true,minWidth:4,min:0,max:999,percent:true,label:label})
        this.yhbInput = new tripleinput(this.screen,`${this.name}_yhb`,['y','h','b'],{number:true,minWidth:4,min:0,max:999,percent:true,label:label})
        this.yhbInput.inputs[1].opt = Object.assign({},this.yhbInput.inputs[1].opt,{scaled:true})
        this.items = [this.typeArg,this.xwrInput,this.yhbInput]
        this.focusRing = this.typeArg.inputs.concat(this.xwrInput.inputs).concat(this.yhbInput.inputs)
        this.mouseItems = this.items
        this.wheelItems = [this.xwrInput,this.yhbInput]
        var list = _k_.list(this.focusRing)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            input = list[_a_]
            input.on('valueChange',this.onInputChange)
            input.focusAction = 'selectAll'
            input.blurAction = 'deselect'
        }
        this.typeArg.inputs[0].on('action',this.onTypeAction)
        this.typeArg.inputs[1].on('action',this.onArgAction)
        this.isVisible = false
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

    sheenode.prototype["onTypeAction"] = function (action, text)
    {
        var old

        if (action !== 'change')
        {
            return
        }
        old = layout.typeOf(this.node)
        if (_k_.empty(text))
        {
            if ((old != null))
            {
                delete this.node[old]
            }
        }
        else if (_k_.in(text,['erase','text','pattern','spinner','bg','fg']))
        {
            if ((old != null) && old !== text)
            {
                delete this.node[old]
            }
            this.node[text] = this.typeArg.inputs[1].current()
        }
        else
        {
            return
        }
        return this.emit('shee.node',this.node)
    }

    sheenode.prototype["onArgAction"] = function (action, text)
    {
        var type

        if (action !== 'change')
        {
            return
        }
        type = layout.typeOf(this.node)
        if (!(type != null))
        {
            return
        }
        this.node[type] = text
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
    
        var arg, idx, type, _124_51_, _125_51_, _126_51_, _128_51_, _130_51_

        type = layout.typeOf(node)
        arg = layout.argOf(node)
        this.typeArg.inputs[0].showText(String((type != null ? type : '')))
        this.typeArg.inputs[1].showText(String((arg != null ? arg : '')))
        this.xwrInput.inputs[0].showText(String(((_124_51_=node.x) != null ? _124_51_ : '')))
        this.xwrInput.inputs[1].showText(String(((_125_51_=node.w) != null ? _125_51_ : '')))
        this.xwrInput.inputs[2].showText(String(((_126_51_=node.r) != null ? _126_51_ : '')))
        this.yhbInput.inputs[0].showText(String(((_128_51_=node.y) != null ? _128_51_ : '')))
        this.yhbInput.inputs[1].showText(layout.heightText(node))
        this.yhbInput.inputs[2].showText(String(((_130_51_=node.b) != null ? _130_51_ : '')))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZW5vZGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvY29sbW5zL3NoZWVub2RlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDc0IsV0FBVDs7T0FDUyxZQUFaOztPQUNZLFdBQWY7T0FBb0IsWUFBcEI7T0FBMEIsa0JBQTFCOztPQUNlLGFBQVA7OztBQUVkLFlBQUQ7O3lCQUFVO2FBT04sVUFBSSxRQUFRLE1BQU07O1FBQWY7UUFBUTtRQUFNOzs7Ozs7Ozs7Ozs7aURBRVAsS0FBQyxPQUFPLE9BQU8sS0FBQztRQUV0QixLQUFDLFNBQVM7UUFFVixLQUFDLFNBQVMsS0FBSyxNQUFNLE1BQU07UUFFM0IsU0FBUSxNQUFNO1FBRWQsS0FBQyxjQUFpQixZQUFZLEtBQUMsVUFBVSxLQUFDLGdCQUFpQixPQUFPO1FBQ2xFLEtBQUMsZUFBaUIsWUFBWSxLQUFDLFVBQVUsS0FBQyxZQUFhLElBQUksSUFBSSxNQUFLLE9BQU8sS0FBSyxTQUFTLEVBQUUsSUFBSSxFQUFFLElBQUksSUFBSSxRQUFRLEtBQUssTUFBTTtRQUM1SCxLQUFDLGVBQWlCLFlBQVksS0FBQyxVQUFVLEtBQUMsWUFBYSxJQUFJLElBQUksTUFBSyxPQUFPLEtBQUssU0FBUyxFQUFFLElBQUksRUFBRSxJQUFJLElBQUksUUFBUSxLQUFLLE1BQU07UUFFNUgsS0FBQyxTQUFTLE9BQU8sR0FBRyxNQUFNLE9BQU8sVUFBVSxLQUFDLFNBQVMsT0FBTyxHQUFHLEtBQUssT0FBTztRQUUzRSxLQUFDLFNBQWMsS0FBQyxRQUFRLEtBQUMsU0FBUyxLQUFDO1FBQ25DLEtBQUMsWUFBYSxLQUFDLFFBQVEsT0FBTyxPQUFPLEtBQUMsU0FBUyxRQUFRLE9BQU8sS0FBQyxTQUFTO1FBQ3hFLEtBQUMsYUFBYSxLQUFDO1FBQ2YsS0FBQyxjQUFjLEtBQUMsU0FBUyxLQUFDOzRCQUViLEtBQUM7OztZQUFWO1lBQ0EsTUFBTSxHQUFHLGNBQWMsS0FBQztZQUN4QixNQUFNLGNBQWM7WUFDcEIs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
