var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var diritem

import icons from "../../theme/icons.js"

import kxk from "../../../kxk.js"
let slash = kxk.slash


diritem = (function ()
{
    function diritem ()
    {}

    diritem["symbol"] = function (item)
    {
        var _13_38_

        switch (item.type)
        {
            case 'dir':
                return (item.open ? icons.dir_open : icons.dir_close)

        }

        if (this.isTest(item.path))
        {
            return (slash.ext(item.path) === 'js' ? '▷' : '▸')
        }
        return ((_13_38_=icons[slash.ext(item.path)]) != null ? _13_38_ : icons.file)
    }

    diritem["isTest"] = function (path)
    {
        if (!path)
        {
            return false
        }
        return _k_.in('test',slash.split(slash.dir(path)))
    }

    diritem["symbolName"] = function (item)
    {
        var name

        switch (slash.ext(item.path))
        {
            case 'kode':
            case 'noon':
            case 'json':
            case 'pug':
            case 'styl':
            case 'html':
            case 'kim':
            case 'nim':
            case 'kua':
            case 'lua':
            case 'js':
            case 'md':
                name = slash.name(item.path)
                break
            default:
                name = slash.file(item.path)
        }

        if (item.modified)
        {
            name += ' ✔'
        }
        if (item.added)
        {
            name += ' ✚'
        }
        return this.symbol(item) + '\u00A0' + name
    }

    return diritem
})()

export default diritem;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlyaXRlbS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9jb2xtbnMvZGlyaXRlbS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ21CLFlBQVQ7O09BQ0csVUFBQTtJQUFNOzs7QUFDbEIsV0FBRDs7Ozs7SUFDSSxTQUFDLHFCQUFROzs7O2dCQUVFLEtBQUs7O2lCQUNSO3dCQUFVLEtBQUssT0FBTyxNQUFNLFdBQVcsTUFBTTs7OztZQUU5QyxLQUFDLE9BQU8sS0FBSzs7b0JBQ1YsTUFBTSxJQUFJLEtBQUssVUFBUyxPQUFPLE1BQU07O3lCQUV6QyxNQUFNLE1BQU0sSUFBSSxLQUFLLDRCQUFTLE1BQU07OztJQUUxQyxTQUFDLHFCQUFROzthQUVVOzttQkFBYjs7c0JBQ0YsT0FBVSxNQUFNLE1BQU0sTUFBTSxJQUFJOzs7SUFFcEMsU0FBQyx5QkFBWTs7OztnQkFFRixNQUFNLElBQUksS0FBSzs7aUJBQ2xCO2lCQUNBO2lCQUNBO2lCQUNBO2lCQUNBO2lCQUNBO2lCQUNBO2lCQUNBO2lCQUNBO2lCQUNBO2lCQUNBO2lCQUNBO2dCQUNJLE9BQU8sTUFBTSxLQUFLLEtBQUs7OztnQkFFdkIsT0FBTyxNQUFNLEtBQUssS0FBSzs7O1lBRWYsS0FBSzs7WUFBckIsUUFBUTs7WUFDUSxLQUFLOztZQUFyQixRQUFROztlQUdSLEtBQUMsT0FBTyxRQUFRLFdBQVc7OztXQXZDbEM7OztlQXlDTSJ9
//# sourceURL=../../../../kode/ked/view/colmns/diritem.kode
