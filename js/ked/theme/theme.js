var _k_ = {isStr: function (o) {return typeof o === 'string' || o instanceof String}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, isArr: function (o) {return Array.isArray(o)}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }}

var convert, ext, full_vibrant, key, onConfigLoaded, setVibrant, value, vibrate

import kxk from "../../kxk.js"
let post = kxk.post

import color from "./color.js"

import theme from './theme.json' with { type : "json" }

convert = function (dict)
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
}
full_vibrant = _k_.clone(theme)

vibrate = function (full, live, vf, lf)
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

setVibrant = function (vf, lf = 1.0)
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

onConfigLoaded = function (data)
{
    var _41_48_, _41_58_, _41_77_, _41_89_

    return setVibrant((((_41_58_=(data != null ? (_41_48_=data.theme) != null ? _41_48_.vibrant : undefined : undefined)) != null ? _41_58_ : 0.8)),(((_41_89_=(data != null ? (_41_77_=data.theme) != null ? _41_77_.lightness : undefined : undefined)) != null ? _41_89_ : 1)))
}
post.on('theme.vibrant',setVibrant)
post.on('config.loaded',onConfigLoaded)
export default theme;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3RoZW1lL3RoZW1lLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQU07O09BQ1YsWUFBQTs7T0FFQyxNQUFNLEtBQUssZUFBZSxLQUFLLEVBQUUsS0FBSSxFQUFFLE9BQU87O0FBRXJELG9CQUFVOzs7O1NBQ0YsT0FBVzs7UUFBUCxNQUFPO1lBQ0QsVUFBUDs7WUFDQyxLQUFLLE9BQU8sTUFBTSxPQUFPOzs7O1lBRXpCLFFBQVE7Ozs7QUFDcEIsUUFBUTtLQUVKLE9BQWEsTUFBTTs7SUFBZixRQUFTLE1BQU07UUFDaEIsSUFBSSxXQUFXOztRQUNkLE1BQU0sVUFBSTtRQUNWLE1BQU0sT0FBTyxjQUFZLE9BQVMsTUFBTSxPQUFPLE1BQU07UUFDckQsTUFBTSxPQUFPLGVBQWEsT0FBUSxNQUFNLE9BQU8sTUFBTTtRQUNyRCxNQUFNLE9BQU8sZ0JBQWMsT0FBTyxNQUFNLE9BQU8sTUFBTTs7O0FBRTdELHlCQUFxQjs7QUFFckIsb0JBQVUsTUFBSyxNQUFLLElBQUc7Ozs7U0FFZixPQUFXOztRQUFQLE1BQU87WUFDRCxVQUFQOztZQUNDLElBQUksTUFBTSxTQUFTLElBQUksR0FBRztZQUMxQixLQUFLLEtBQUssS0FBSyxFQUFFO1lBQ2pCLEtBQUssS0FBSyxLQUFLLEVBQUU7WUFDakIsS0FBSyxLQUFLLEtBQUssRUFBRTs7aUJBQ04sVUFBUDs7WUFDSixRQUFRLElBQUksS0FBSyxLQUFLLEdBQUc7Ozs7O0FBRXJDLHVCQUFhLElBQUcsS0FBRzs7VUFFQyxVQUFOLFFBQWMsT0FBTTs7OztVQUNULFVBQU4sUUFBYyxPQUFNOztRQUFuQyxLQUFLOztXQUNMLFFBQVEsYUFBYSxnQkFBWSxFQUFFLEVBQUUsSUFBSSxnQkFBVSxFQUFFLEVBQUUsTUFBSTs7O0FBRS9ELDJCQUFpQjs7OztXQUFRLHVCQUFZLHdCQUFBLEtBQU0seUJBQU8sc0RBQVUsa0JBQU0sd0JBQUEsS0FBTSx5QkFBTyx3REFBWTs7QUFFM0YsS0FBSyxHQUFHLGdCQUFnQjtBQUN4QixLQUFLLEdBQUcsZ0JBQWdCO2VBRWpCIn0=
