var _k_ = {isStr: function (o) {return typeof o === 'string' || o instanceof String}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, isArr: function (o) {return Array.isArray(o)}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }}

var ext, full_vibrant, icon, key, value, _23_27_

import kxk from "../../kxk.js"
let post = kxk.post

import color from "./color.js"

import theme from './theme.json' with { type : "json" }

function convert (dict)
{
    var key, val

    for (key in dict)
    {
        val = dict[key]
        if (_k_.isStr(val))
        {
            dict[key] = color.values(val)
        }
        else
        {
            convert(val)
        }
    }
}
convert(theme)
for (key in theme.syntax)
{
    value = theme.syntax[key]
    if (key.startsWith('file_'))
    {
        ext = key.slice(5)
        theme.syntax['file_ext_' + ext] = color.darken(value,0.4)
        theme.syntax['file_icon_' + ext] = color.darken(value,0.5)
        theme.syntax['file_punct_' + ext] = color.darken(value,0.3)
    }
    else if ((key === 'sheet' || key.startsWith('sheet_')) && !key.startsWith('sheet_icon'))
    {
        icon = 'sheet_icon' + key.slice(5)
        theme.syntax[icon] = ((_23_27_=theme.syntax[icon]) != null ? _23_27_ : color.darken(value,0.5))
    }
}
full_vibrant = _k_.clone(theme)

function vibrate (full, live, vf, lf)
{
    var c, val

    for (key in full)
    {
        val = full[key]
        if (_k_.isArr(val))
        {
            c = color.saturate(val,vf,lf)
            live[key][0] = c[0]
            live[key][1] = c[1]
            live[key][2] = c[2]
        }
        else if (_k_.isObj(val))
        {
            vibrate(val,live[key],vf,lf)
        }
    }
}

function setVibrant (vf, lf = 1.0)
{
    if (!(_k_.isNum(vf)) || vf !== vf)
    {
        return
    }
    if (!(_k_.isNum(lf)) || lf !== lf)
    {
        lf = 1
    }
    return vibrate(full_vibrant,theme,_k_.clamp(0,1,vf),0.5 + _k_.clamp(0,2,lf) / 2)
}

function onConfigLoaded (data)
{
    var _44_48_, _44_58_, _44_77_, _44_89_

    return setVibrant((((_44_58_=(data != null ? (_44_48_=data.theme) != null ? _44_48_.vibrant : undefined : undefined)) != null ? _44_58_ : 0.8)),(((_44_89_=(data != null ? (_44_77_=data.theme) != null ? _44_77_.lightness : undefined : undefined)) != null ? _44_89_ : 1)))
}
post.on('theme.vibrant',setVibrant)
post.on('config.loaded',onConfigLoaded)
export default theme;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3RoZW1lL3RoZW1lLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQU07O09BQ1YsWUFBQTs7T0FFQyxNQUFNLEtBQUssZUFBZSxLQUFLLEVBQUUsS0FBSSxFQUFFLE9BQU87O1NBRXJELFNBQVU7Ozs7U0FDRixPQUFXOztRQUFQLE1BQU87WUFDRCxVQUFQOztZQUNDLEtBQUssT0FBTyxNQUFNLE9BQU87Ozs7WUFFekIsUUFBUTs7OztBQUNwQixRQUFRO0tBRUosT0FBYSxNQUFNOztJQUFmLFFBQVMsTUFBTTtRQUNoQixJQUFJLFdBQVc7O1FBQ2QsTUFBTSxVQUFJO1FBQ1YsTUFBTSxPQUFPLGNBQVksT0FBUyxNQUFNLE9BQU8sTUFBTTtRQUNyRCxNQUFNLE9BQU8sZUFBYSxPQUFRLE1BQU0sT0FBTyxNQUFNO1FBQ3JELE1BQU0sT0FBTyxnQkFBYyxPQUFPLE1BQU0sT0FBTyxNQUFNOztjQUNoRCxRQUFPLFdBQVcsSUFBSSxXQUFXLGVBQW1CLElBQUksV0FBVzs7UUFDeEUsT0FBTyxlQUFlLFVBQUk7UUFDMUIsTUFBTSxPQUFPLGtCQUFiLE1BQU0sT0FBTywyQkFBUyxNQUFNLE9BQU8sTUFBTTs7O0FBRWpELHlCQUFxQjs7U0FFckIsU0FBVSxNQUFLLE1BQUssSUFBRzs7OztTQUVmLE9BQVc7O1FBQVAsTUFBTztZQUNELFVBQVA7O1lBQ0MsSUFBSSxNQUFNLFNBQVMsSUFBSSxHQUFHO1lBQzFCLEtBQUssS0FBSyxLQUFLLEVBQUU7WUFDakIsS0FBSyxLQUFLLEtBQUssRUFBRTtZQUNqQixLQUFLLEtBQUssS0FBSyxFQUFFOztpQkFDTixVQUFQOztZQUNKLFFBQVEsSUFBSSxLQUFLLEtBQUssR0FBRzs7Ozs7U0FFckMsWUFBYSxJQUFHLEtBQUc7O1VBRUUsVUFBTixRQUFjLE9BQU07Ozs7VUFDVixVQUFOLFFBQWMsT0FBTTs7UUFBbkMsS0FBSzs7V0FDTCxRQUFRLGFBQWEsZ0JBQVksRUFBRSxFQUFFLElBQUksZ0JBQVUsRUFBRSxFQUFFLE1BQUk7OztTQUUvRCxnQkFBaUI7Ozs7V0FBUSx1QkFBWSx3QkFBQSxLQUFNLHlCQUFPLHNEQUFVLGtCQUFNLHdCQUFBLEtBQU0seUJBQU8sd0RBQVk7O0FBRTNGLEtBQUssR0FBRyxnQkFBZ0I7QUFDeEIsS0FBSyxHQUFHLGdCQUFnQjtlQUVqQiJ9
