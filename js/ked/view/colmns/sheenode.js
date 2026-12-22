var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isArr: function (o) {return Array.isArray(o)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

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
        this["sharedArgs"] = this["sharedArgs"].bind(this)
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

    sheenode.prototype["setArgs"] = function (args, count = args.length)
    {
        this.argCount = _k_.max(count,args.length)
        this.height = 1 + 2 * (this.argCount + 2)
        if ((this.args != null) && args.length === this.args.length && args.every((function (a, i)
            {
                return a === this.args[i]
            }).bind(this)))
        {
            return
        }
        this.args = args
        this.rows = args.map((function (arg, i)
        {
            return this.rowFor(arg,i)
        }).bind(this))
        this.items = this.rows.concat([this.xwrInput,this.yhbInput])
        this.ringFocus()
        this.mouseItems = this.items
        this.wheelItems = this.items
        if (this.cells.cols)
        {
            return this.relayout()
        }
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

    sheenode.prototype["argKey"] = function (node, arg)
    {
        var idx, type, _144_36_

        type = nodeinfo.typeOfNode(node)
        idx = (((_144_36_=nodeinfo.ARGS[type]) != null ? _144_36_ : [])).findIndex(function (a)
        {
            return a.name === arg.name
        })
        if (idx < 0)
        {
            return null
        }
        return (idx === 0 ? type : arg.name)
    }

    sheenode.prototype["sharedArgs"] = function (nodes)
    {
        var lists

        lists = nodes.map(function (n)
        {
            var _150_71_

            return ((_150_71_=nodeinfo.ARGS[nodeinfo.typeOfNode(n)]) != null ? _150_71_ : [])
        })
        return lists[0].filter(function (arg)
        {
            return lists.every(function (list)
            {
                return list.some(function (a)
                {
                    return a.name === arg.name && a.type === arg.type && (_k_.eql(a.values, arg.values))
                })
            })
        })
    }

    sheenode.prototype["argValues"] = function (arg)
    {
        var first, values, _160_27_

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
        first = (((_160_27_=arg.first) != null ? _160_27_ : [])).filter(function (v)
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
        var _170_56_

        if (!(value != null))
        {
            return ''
        }
        switch (arg.type)
        {
            case 'items':
                return ((_k_.isArr(value) ? value : [value])).map(function (i)
                {
                    var _168_78_

                    return ((_168_78_=i.label) != null ? _168_78_ : i)
                }).join(' ')

            case 'strings':
                return (_k_.isArr(value) ? value.join(' ') : String(value))

            case 'lines':
                return ((_170_56_=layout.linesOf({text:value})[0]) != null ? _170_56_ : '')

        }

        return String(value)
    }

    sheenode.prototype["parseArg"] = function (arg, text, old)
    {
        var known, values, words, _189_55_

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
                return (words.length > 1 ? words : (((_189_55_=words[0]) != null ? _189_55_ : '')))

            case 'items':
                known = ((_k_.isArr(old) ? old : [])).filter(function (i)
                {
                    return (i.label != null)
                })
                return words.map(function (w)
                {
                    var _192_67_

                    return ((_192_67_=known.find(function (i)
                    {
                        return i.label === w
                    })) != null ? _192_67_ : w)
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
        if (!(arg != null))
        {
            return
        }
        var list = _k_.list(this.targets())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            node = list[_a_]
            key = this.argKey(node,arg)
            if (!(key != null))
            {
                continue
            }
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
    
        var args, idx, nodes, _240_51_, _241_51_, _242_51_, _244_51_, _247_51_

        nodes = [node].concat(this.targets().filter(function (n)
        {
            return n !== node
        }))
        args = this.sharedArgs(nodes)
        this.setArgs(args,((nodes.length > 1 ? _k_.max(this.argCount,args.length) : args.length)))
        this.showScale(nodes.some((function (n)
        {
            return this.scales(n)
        }).bind(this)))
        this.showArgs()
        this.watchText((node.editor != null ? node.editor.state : undefined))
        this.xwrInput.inputs[0].showText(String(((_240_51_=node.x) != null ? _240_51_ : '')))
        this.xwrInput.inputs[1].showText(String(((_241_51_=node.w) != null ? _241_51_ : '')))
        this.xwrInput.inputs[2].showText(String(((_242_51_=node.r) != null ? _242_51_ : '')))
        this.yhbInput.inputs[0].showText(String(((_244_51_=node.y) != null ? _244_51_ : '')))
        this.yhbInput.inputs[1].showText(this.linesText(node))
        this.yhbInput.inputs[2].showText(String(nodeinfo.scaleOfNode(node)))
        this.yhbInput.inputs[3].showText(String(((_247_51_=node.b) != null ? _247_51_ : '')))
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
            this.rows[i].inputs[0].showText(this.argText(arg,this.node[this.argKey(this.node,arg)]))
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
    
        this.layout_vbox(x,y,w,h,this.rows)
        return this.layout_vbox(x,y + 2 * this.argCount,w,h - 2 * this.argCount,[this.xwrInput,this.yhbInput])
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZW5vZGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvY29sbW5zL3NoZWVub2RlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDc0IsV0FBVDs7T0FDUyxZQUFUOztPQUNTLFlBQVo7T0FBa0IsWUFBbEI7O09BQ1ksYUFBUDtPQUFjLGVBQWQ7O09BQ08sV0FBZjtPQUFvQixZQUFwQjtPQUEwQixlQUExQjs7T0FDZSxjQUFmOzs7QUFFTixZQUFEOzt5QkFBVTthQU9OLFVBQUksUUFBUSxNQUFNOztRQUFmO1FBQVE7UUFBTTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7aURBRVAsS0FBQyxPQUFPLE9BQU8sS0FBQztRQUV0QixLQUFDLFNBQVMsS0FBSyxNQUFNLE1BQU07UUFFM0IsU0FBUSxNQUFNO1FBRWQsS0FBQyxlQUFlLFNBQVMsS0FBQyxVQUFVLEtBQUMsWUFBYSxJQUFJLElBQUksTUFBSyxPQUFPLEtBQUssU0FBUyxFQUFFLElBQUksRUFBRSxJQUFJLElBQUksUUFBUSxLQUFLLE1BQU07UUFDdkgsS0FBQyxlQUFlLFNBQVMsS0FBQyxVQUFVLEtBQUMsWUFBYSxJQUFJLEtBQUssS0FBSyxJQUFJLE1BQU0sTUFBTSxVQUFVLElBQUksRUFBRSxJQUFJLEVBQUUsUUFBUSxPQUFPLE1BQUssT0FBTyxLQUFLLFNBQVMsRUFBRSxJQUFJLEVBQUUsSUFBSSxJQUFJLFFBQVEsS0FBSyxNQUFNO1FBRWxMLEtBQUMsWUFBWSxLQUFDLFNBQVMsT0FBTyxPQUFPLEtBQUMsU0FBUzs0QkFFbEMsS0FBQzs7O1lBQVY7WUFDQSxNQUFNLEdBQUcsY0FBYyxLQUFDOzs2QkFFZixLQUFDOzs7WUFBVjtZQUNBLEtBQUMsY0FBYzs7UUFFbkIsS0FBQztRQUVELEtBQUMsWUFBWTs7O3dCQUVqQiw0QkFBZTs7UUFFWCxNQUFNLGNBQWM7ZUFDcEIsTUFBTSxhQUFjOzs7d0JBRXhCLHdCQUFXOzswQkFBUSxRQUFPOzttQkFBUyxLQUFDLFlBQVksSUFBSSxPQUFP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
