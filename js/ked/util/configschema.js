var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isArr: function (o) {return Array.isArray(o)}}

var key, name, section, spec, text, type

import schema from '../view/menu/config.json' with { type : "json" }

function split (text)
{
    return String(text).split(' ').filter(function (w)
    {
        return w.length
    })
}
var list = _k_.list(Object.keys(schema))
for (var _a_ = 0; _a_ < list.length; _a_++)
{
    section = list[_a_]
    for (key in schema[section])
    {
        spec = schema[section][key]
        if (_k_.isArr(spec))
        {
            schema[section][key] = {type:spec[0]}
            continue
        }
        type = Object.keys(spec)[0]
        delete spec[type]
        if (type === 'list' && spec.preset)
        {
            spec.preset = split(spec.preset)
        }
        if (type === 'map' && spec.entry === 'words')
        {
            for (name in spec.preset)
            {
                text = spec.preset[name]
                spec.preset[name] = split(text)
            }
        }
        schema[section][key] = Object.assign({type:type},spec)
    }
}
export default schema;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnc2NoZW1hLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvbmZpZ3NjaGVtYS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU8sT0FBTyxLQUFLLDJCQUEyQixLQUFLLEVBQUUsS0FBSSxFQUFFLE9BQU87O1NBUWxFLE9BQVE7O1dBQVEsT0FBTyxNQUFNLE1BQU0sS0FBSyxpQkFBUTs7ZUFBTSxFQUFFOzs7b0JBRXpDLE9BQU8sS0FBSzs7O0lBQXZCO1NBQ0ksT0FBWSxPQUFPOztRQUFmLE9BQVEsT0FBTztZQUNSLFVBQVI7O1lBQ0MsT0FBTyxTQUFTLFFBQVEsS0FBSyxLQUFLO1lBQ2xDOztRQUNKLE9BQU8sT0FBTyxLQUFLLE1BQU07ZUFDbEIsS0FBSztZQUN1QixTQUFRLFVBQVcsS0FBSzs7WUFBM0QsS0FBSyxTQUFTLE1BQU0sS0FBSzs7WUFDdEIsU0FBUSxTQUFVLEtBQUssVUFBUzs7aUJBQzNCLFFBQWEsS0FBSzs7Z0JBQWIsT0FBUSxLQUFLO2dCQUNsQixLQUFLLE9BQU8sUUFBUSxNQUFNOzs7UUFDbEMsT0FBTyxTQUFTLE9BQU8sT0FBTyxRQUFRLEtBQUssTUFBTTs7O2VBRWxEIn0=
