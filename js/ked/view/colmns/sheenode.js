var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var sheenode

import post from "../../../kxk/post.js"

import theme from "../../theme/theme.js"

import view from "../base/view.js"
import input from "../base/input.js"
import tripleinput from "../base/tripleinput.js"

import layout from "../../edit/tool/layout.js"
import nodeinfo from "../../edit/tool/nodeinfo.js"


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
        old = nodeinfo.typeOfNode(this.node)
        if (_k_.empty(text))
        {
            if ((old != null))
            {
                delete this.node[old]
            }
        }
        else if (nodeinfo.isNodeType(text))
        {
            if ((old != null) && old !== text)
            {
                delete this.node[old]
            }
            if (!nodeinfo.TYPES[text].scales)
            {
                delete this.node.scale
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
        type = nodeinfo.typeOfNode(this.node)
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
    
        var arg, idx, type, _125_51_, _126_51_, _127_51_, _129_51_, _131_51_

        type = nodeinfo.typeOfNode(node)
        arg = nodeinfo.argOfNode(node)
        this.typeArg.inputs[0].showText(String((type != null ? type : '')))
        this.typeArg.inputs[1].showText(String((arg != null ? arg : '')))
        this.xwrInput.inputs[0].showText(String(((_125_51_=node.x) != null ? _125_51_ : '')))
        this.xwrInput.inputs[1].showText(String(((_126_51_=node.w) != null ? _126_51_ : '')))
        this.xwrInput.inputs[2].showText(String(((_127_51_=node.r) != null ? _127_51_ : '')))
        this.yhbInput.inputs[0].showText(String(((_129_51_=node.y) != null ? _129_51_ : '')))
        this.yhbInput.inputs[1].showText(layout.heightText(node))
        this.yhbInput.inputs[2].showText(String(((_131_51_=node.b) != null ? _131_51_ : '')))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZW5vZGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvY29sbW5zL3NoZWVub2RlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDc0IsV0FBVDs7T0FDUyxZQUFaOztPQUNZLFdBQWY7T0FBb0IsWUFBcEI7T0FBMEIsa0JBQTFCOztPQUNlLGFBQVA7T0FBYyxlQUFkOzs7QUFFZCxZQUFEOzt5QkFBVTthQU9OLFVBQUksUUFBUSxNQUFNOztRQUFmO1FBQVE7UUFBTTs7Ozs7Ozs7Ozs7O2lEQUVQLEtBQUMsT0FBTyxPQUFPLEtBQUM7UUFFdEIsS0FBQyxTQUFTO1FBRVYsS0FBQyxTQUFTLEtBQUssTUFBTSxNQUFNO1FBRTNCLFNBQVEsTUFBTTtRQUVkLEtBQUMsY0FBaUIsWUFBWSxLQUFDLFVBQVUsS0FBQyxnQkFBaUIsT0FBTztRQUNsRSxLQUFDLGVBQWlCLFlBQVksS0FBQyxVQUFVLEtBQUMsWUFBYSxJQUFJLElBQUksTUFBSyxPQUFPLEtBQUssU0FBUyxFQUFFLElBQUksRUFBRSxJQUFJLElBQUksUUFBUSxLQUFLLE1BQU07UUFDNUgsS0FBQyxlQUFpQixZQUFZLEtBQUMsVUFBVSxLQUFDLFlBQWEsSUFBSSxJQUFJLE1BQUssT0FBTyxLQUFLLFNBQVMsRUFBRSxJQUFJLEVBQUUsSUFBSSxJQUFJLFFBQVEsS0FBSyxNQUFNO1FBRTVILEtBQUMsU0FBUyxPQUFPLEdBQUcsTUFBTSxPQUFPLFVBQVUsS0FBQyxTQUFTLE9BQU8sR0FBRyxLQUFLLE9BQU87UUFFM0UsS0FBQyxTQUFjLEtBQUMsUUFBUSxLQUFDLFNBQVMsS0FBQztRQUNuQyxLQUFDLFlBQWEsS0FBQyxRQUFRLE9BQU8sT0FBTyxLQUFDLFNBQVMsUUFBUSxPQUFPLEtBQUMsU0FBUztRQUN4RSxLQUFDLGFBQWEsS0FBQztRQUNmLEtBQUMsY0FBYyxLQUFDLFNBQVMsS0FBQzs0QkFFYixLQUFDOzs7WUFBVjtZQUNBLE1BQU0sR0FBRyxjQUFjLEtBQUM7WUFDeEIsTUFBTSxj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
