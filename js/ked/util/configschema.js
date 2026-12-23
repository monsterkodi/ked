var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isArr: function (o) {return Array.isArray(o)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var attributes, key, name, section, spec, text, type, word

import schema from '../view/menu/config.json' with { type : "json" }
attributes = ['preset','min','max','step','percent','choices','entry','value','fold','info']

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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnc2NoZW1hLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvbmZpZ3NjaGVtYS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU8sT0FBTyxLQUFLLDJCQUEyQixLQUFLLEVBQUUsS0FBSSxFQUFFLE9BQU87QUFTbEUsY0FBYyxTQUFTLE1BQU0sTUFBTSxPQUFPLFVBQVUsVUFBVSxRQUFRLFFBQVEsT0FBTzs7U0FFckYsT0FBUTs7V0FBUSxPQUFPLE1BQU0sTUFBTSxLQUFLLGlCQUFROztlQUFNLEVBQUU7OztvQkFFekMsT0FBTyxLQUFLOzs7SUFBdkI7U0FDSSxPQUFZLE9BQU87O1FBQWYsT0FBUSxPQUFPO1lBQ1IsVUFBUjs7WUFDQyxPQUFPLFNBQVMsUUFBUSxLQUFLLEtBQUssR0FBRyxLQUFLLEtBQUs7WUFDL0M7O1FBQ0osT0FBTyxPQUFPLEtBQUssTUFBTTs2QkFDYixPQUFPLEtBQUs7OztZQUFwQjt1QkFDWSxLQUFROztnQkFBcEI7O1lBQ0EsT0FBTyxLQUFLO21CQUNMLEtBQUs7Z0JBQ0EsU0FBUSxVQUFhOztnQkFBakM7O1lBQ0EsS0FBSyxTQUFPLG1CQUFXLFFBQVEsU0FBUzs7WUFDVCxTQUFRLFVBQVcsS0FBSzs7WUFBM0QsS0FBSyxTQUFTLE1BQU0sS0FBSzs7WUFDdEIsU0FBUSxTQUFVLEtBQUssVUFBUzs7aUJBQzNCLFFBQWEsS0FBSzs7Z0JBQWIsT0FBUSxLQUFLO2dCQUNsQixLQUFLLE9BQU8sUUFBUSxNQUFNOzs7UUFDbEMsT0FBTyxTQUFTLE9BQU8sT0FBTyxRQUFRLEtBQUssTUFBTTs7O2VBRWxEIn0=
