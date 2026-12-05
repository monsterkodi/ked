var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var dirlist

import kxk from "../../kxk.js"
let kstr = kxk.kstr
let slash = kxk.slash
let nfs = kxk.nfs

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
        if (item.type === 'dir' && p.file.startsWith('.'))
        {
            w += 1000
        }
        w += kstr.weight(p.file)
        return w
    }

    return dirlist
})()

export default dirlist;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlybGlzdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9kaXJsaXN0LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQU07SUFBSztJQUFNOztPQUNYLGNBQUE7OztBQUVmLFdBQUQ7Ozs7O0lBRUksU0FBQywwQkFBTzs7OztRQUVKLGNBQVMsSUFBSSxLQUFLLEtBQUksVUFBVTs0QkFFcEI7OztZQUFSO1lBQ0EsUUFBUSxNQUFNOztRQUVsQixNQUFNLGVBQU0sR0FBRTs7bUJBQU0sUUFBUSxPQUFPLEtBQUssUUFBUSxPQUFPOztRQUV2RCxTQUFTLE1BQU0sSUFBSTtZQUVoQjs7WUFDQyxNQUFNLFFBQVEsUUFBUSxNQUFNLFFBQVEsV0FBVzs7OztZQUUvQyxNQUFNLFNBQVEsS0FBSyxNQUFNLEtBQUssR0FBRyxLQUFLLE9BQU8sTUFBTTs7ZUFFdkQ7OztJQUVKLFNBQUMscUJBQVE7Ozs7UUFFTCxJQUFJLE1BQU0sTUFBTSxLQUFLO1FBRXJCLElBQUk7WUFDVSxLQUFLLFNBQVE7O1lBQTNCLEtBQUs7O1lBQ1MsS0FBSyxTQUFRLFNBQVUsRUFBRSxLQUFLLFdBQVc7O1lBQXZELEtBQUs7O1FBQ0wsS0FBSyxLQUFLLE9BQU8sRUFBRTtlQUNuQjs7O1dBNUJQOzs7ZUE4Qk0ifQ==
//# sourceURL=../../../kode/ked/util/dirlist.kode
