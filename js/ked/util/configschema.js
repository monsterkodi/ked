var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isArr: function (o) {return Array.isArray(o)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var attributes, key, name, section, spec, text, type, word

import kxk from "../../kxk.js"
let kstr = kxk.kstr

import schema from '../view/menu/config.json' with { type : "json" }
attributes = ['preset','min','max','step','percent','choices','entry','value','fold','info']
var list = _k_.list(Object.keys(schema))
for (var _a_ = 0; _a_ < list.length; _a_++)
{
    section = list[_a_]
    for (key in schema[section])
    {
        spec = schema[section][key]
        if (_k_.isArr(spec))
        {
            schema[section][key] = {type:spec[0],info:spec[1]}
            continue
        }
        type = Object.keys(spec)[0]
        var list1 = _k_.list(Object.keys(spec))
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            word = list1[_b_]
            if (_k_.in(word,attributes))
            {
                continue
            }
            text = spec[word]
            delete spec[word]
            if (word === type && !(text != null))
            {
                continue
            }
            spec.info = ((text != null) ? `${word} ${text}` : word)
        }
        if (type === 'list' && spec.preset)
        {
            spec.preset = kstr.chunks(String(spec.preset))
        }
        if (type === 'map' && spec.entry === 'words')
        {
            for (name in spec.preset)
            {
                text = spec.preset[name]
                spec.preset[name] = kstr.chunks(String(text))
            }
        }
        schema[section][key] = Object.assign({type:type},spec)
    }
}
export default schema;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnc2NoZW1hLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvbmZpZ3NjaGVtYS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQVUsVUFBQTtJQUFNOztPQUVULE9BQU8sS0FBSywyQkFBMkIsS0FBSyxFQUFFLEtBQUksRUFBRSxPQUFPO0FBU2xFLGNBQWMsU0FBUyxNQUFNLE1BQU0sT0FBTyxVQUFVLFVBQVUsUUFBUSxRQUFRLE9BQU87b0JBRXRFLE9BQU8sS0FBSzs7O0lBQXZCO1NBQ0ksT0FBWSxPQUFPOztRQUFmLE9BQVEsT0FBTztZQUNSLFVBQVI7O1lBQ0MsT0FBTyxTQUFTLFFBQVEsS0FBSyxLQUFLLEdBQUcsS0FBSyxLQUFLO1lBQy9DOztRQUNKLE9BQU8sT0FBTyxLQUFLLE1BQU07NkJBQ2IsT0FBTyxLQUFLOzs7WUFBcEI7dUJBQ1ksS0FBUTs7Z0JBQXBCOztZQUNBLE9BQU8sS0FBSzttQkFDTCxLQUFLO2dCQUNBLFNBQVEsVUFBYTs7Z0JBQWpDOztZQUNBLEtBQUssU0FBTyxtQkFBVyxRQUFRLFNBQVM7O1lBQ00sU0FBUSxVQUFXLEtBQUs7O1lBQTFFLEtBQUssU0FBUyxLQUFLLE9BQU8sT0FBTyxLQUFLOztZQUNuQyxTQUFRLFNBQVUsS0FBSyxVQUFTOztpQkFDM0IsUUFBYSxLQUFLOztnQkFBYixPQUFRLEtBQUs7Z0JBQ2xCLEtBQUssT0FBTyxRQUFRLEtBQUssT0FBTyxPQUFPOzs7UUFDL0MsT0FBTyxTQUFTLE9BQU8sT0FBTyxRQUFRLEtBQUssTUFBTTs7O2VBRWxEIn0=
