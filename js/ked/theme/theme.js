var _k_ = {isStr: function (o) {return typeof o === 'string' || o instanceof String}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, isArr: function (o) {return Array.isArray(o)}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var applied, ext, full_vibrant, key, value, _22_46_, _23_46_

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
    else if ((key === 'sheet' || key.startsWith('sheet_')) && !key.startsWith('sheet_icon') && !key.startsWith('sheet_arg'))
    {
        theme.syntax['sheet_icon' + key.slice(5)] = ((_22_46_=theme.syntax['sheet_icon' + key.slice(5)]) != null ? _22_46_ : color.darken(value,0.5))
        theme.syntax['sheet_arg' + key.slice(5)] = ((_23_46_=theme.syntax['sheet_arg' + key.slice(5)]) != null ? _23_46_ : color.brighten(value,0.5))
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
applied = null

function setVibrant (vf, lf = 1.0)
{
    var factors

    if (!(_k_.isNum(vf)) || vf !== vf)
    {
        return
    }
    if (!(_k_.isNum(lf)) || lf !== lf)
    {
        lf = 1
    }
    factors = [_k_.clamp(0,1,vf),0.5 + _k_.clamp(0,2,lf) / 2]
    if (_k_.eql(factors, applied))
    {
        return
    }
    applied = factors
    return vibrate(full_vibrant,theme,...factors)
}

function onConfigLoaded (data)
{
    var _49_48_, _49_58_, _49_77_, _49_89_

    return setVibrant((((_49_58_=(data != null ? (_49_48_=data.theme) != null ? _49_48_.vibrant : undefined : undefined)) != null ? _49_58_ : 0.8)),(((_49_89_=(data != null ? (_49_77_=data.theme) != null ? _49_77_.lightness : undefined : undefined)) != null ? _49_89_ : 1)))
}
post.on('theme.vibrant',setVibrant)
post.on('config.loaded',onConfigLoaded)
export default theme;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3RoZW1lL3RoZW1lLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQU07O09BQ1YsWUFBQTs7T0FFQyxNQUFNLEtBQUssZUFBZSxLQUFLLEVBQUUsS0FBSSxFQUFFLE9BQU87O1NBRXJELFNBQVU7Ozs7U0FDRixPQUFXOztRQUFQLE1BQU87WUFDRCxVQUFQOztZQUNDLEtBQUssT0FBTyxNQUFNLE9BQU87Ozs7WUFFekIsUUFBUTs7OztBQUNwQixRQUFRO0tBRUosT0FBYSxNQUFNOztJQUFmLFFBQVMsTUFBTTtRQUNoQixJQUFJLFdBQVc7O1FBQ2QsTUFBTSxVQUFJO1FBQ1YsTUFBTSxPQUFPLGNBQVksT0FBUyxNQUFNLE9BQU8sTUFBTTtRQUNyRCxNQUFNLE9BQU8sZUFBYSxPQUFRLE1BQU0sT0FBTyxNQUFNO1FBQ3JELE1BQU0sT0FBTyxnQkFBYyxPQUFPLE1BQU0sT0FBTyxNQUFNOztjQUNoRCxRQUFPLFdBQVcsSUFBSSxXQUFXLGVBQW1CLElBQUksV0FBVyxrQkFBc0IsSUFBSSxXQUFXOztRQUM3RyxNQUFNLE9BQU8sZUFBZSxVQUFJLGdCQUFoQyxNQUFNLE9BQU8sZUFBZSxVQUFJLHlCQUFTLE1BQU0sT0FBTyxNQUFNO1FBQzVELE1BQU0sT0FBTyxjQUFlLFVBQUksZ0JBQWhDLE1BQU0sT0FBTyxjQUFlLFVBQUkseUJBQVMsTUFBTSxTQUFTLE1BQU07OztBQUV0RSx5QkFBcUI7O1NBRXJCLFNBQVUsTUFBSyxNQUFLLElBQUc7Ozs7U0FFZixPQUFXOztRQUFQLE1BQU87WUFDRCxVQUFQOztZQUNDLElBQUksTUFBTSxTQUFTLElBQUksR0FBRztZQUMxQixLQUFLLEtBQUssS0FBSyxFQUFFO1lBQ2pCLEtBQUssS0FBSyxLQUFLLEVBQUU7WUFDakIsS0FBSyxLQUFLLEtBQUssRUFBRTs7aUJBQ04sVUFBUDs7WUFDSixRQUFRLElBQUksS0FBSyxLQUFLLEdBQUc7Ozs7QUFFckMsVUFBVTs7U0FFVixZQUFhLElBQUcsS0FBRzs7OztVQUVFLFVBQU4sUUFBYyxPQUFNOzs7O1VBQ1YsVUFBTixRQUFjLE9BQU07O1FBQW5DLEtBQUs7O0lBQ0wscUJBQWlCLEVBQUUsRUFBRSxJQUFJLGdCQUFVLEVBQUUsRUFBRSxNQUFJO2dCQUNyQyxTQUFZOzs7O0lBQ2xCLFVBQVU7V0FDVixRQUFRLGFBQWEsU0FBTTs7O1NBRS9CLGdCQUFpQjs7OztXQUFRLHVCQUFZLHdCQUFBLEtBQU0seUJBQU8sc0RBQVUsa0JBQU0sd0JBQUEsS0FBTSx5QkFBTyx3REFBWTs7QUFFM0YsS0FBSyxHQUFHLGdCQUFnQjtBQUN4QixLQUFLLEdBQUcsZ0JBQWdCO2VBRWpCIn0=
