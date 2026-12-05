var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var dirlist

import kxk from "../../kxk.js"
let kstr = kxk.kstr
let slash = kxk.slash
let nfs = kxk.nfs

import icons from "../theme/icons.js"

import diritem from "./diritem.js"


dirlist = (function ()
{
    function dirlist ()
    {}

    dirlist["items"] = async function (dir)
    {
        var item, items, parent

        items = await nfs.list(dir,{recursive:false})
        var list = _k_.list(items)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            diritem.tilde(item)
        }
        items.sort(function (a, b)
        {
            return dirlist.weight(a) - dirlist.weight(b)
        })
        parent = slash.dir(dir)
        if (parent)
        {
            items.unshift(diritem.tilde(diritem.parentItem(parent)))
        }
        else
        {
            items.unshift({type:'dir',file:'',path:parent,tilde:''})
        }
        return items
    }

    dirlist["weight"] = function (item)
    {
        var p, w

        p = slash.parse(item.path)
        w = 0
        if (item.type === 'file')
        {
            w += 10000
        }
        if (item.tilde.startsWith(icons.dir + ' .'))
        {
            w += 1000
        }
        if (_k_.in(slash.ext(item.tilde),['js','json']))
        {
            w += 1
        }
        w += kstr.weight(p.file)
        return w
    }

    return dirlist
})()

export default dirlist;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlybGlzdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9kaXJsaXN0LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQU07SUFBSztJQUFNOztPQUNYLFlBQVQ7O09BQ1MsY0FBQTs7O0FBRWYsV0FBRDs7Ozs7SUFFSSxTQUFDLDBCQUFPOzs7O1FBRUosY0FBUyxJQUFJLEtBQUssS0FBSSxVQUFVOzRCQUVwQjs7O1lBQVI7WUFDQSxRQUFRLE1BQU07O1FBRWxCLE1BQU0sZUFBTSxHQUFFOzttQkFBTSxRQUFRLE9BQU8sS0FBSyxRQUFRLE9BQU87O1FBRXZELFNBQVMsTUFBTSxJQUFJO1lBRWhCOztZQUNDLE1BQU0sUUFBUSxRQUFRLE1BQU0sUUFBUSxXQUFXOzs7O1lBRS9DLE1BQU0sU0FBUSxLQUFLLE1BQU0sS0FBSyxHQUFHLEtBQUssT0FBTyxNQUFNOztlQUV2RDs7O0lBRUosU0FBQyxxQkFBUTs7OztRQUVMLElBQUksTUFBTSxNQUFNLEtBQUs7UUFFckIsSUFBSTtZQUNVLEtBQUssU0FBUTs7WUFBM0IsS0FBSzs7WUFDUyxLQUFLLE1BQU0sV0FBVyxNQUFNLE1BQU07O1lBQWhELEtBQUs7O21CQUNTLE1BQU0sSUFBSSxLQUFLLFFBQVcsS0FBSzs7WUFBN0MsS0FBSzs7UUFDTCxLQUFLLEtBQUssT0FBTyxFQUFFO2VBQ25COzs7V0E3QlA7OztlQStCTSJ9
//# sourceURL=../../../kode/ked/util/dirlist.kode
