var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var diritem

import icons from "../theme/icons.js"

import kxk from "../../kxk.js"
let slash = kxk.slash


diritem = (function ()
{
    function diritem ()
    {}

    diritem["symbol"] = function (item)
    {
        var ext, _16_38_

        switch (item.type)
        {
            case 'dir':
                return (item.open ? icons.dir_open : icons.dir_close)

        }

        ext = slash.ext(item.path)
        if (this.isTest(item.path))
        {
            switch (ext)
            {
                case 'js':
                    return '▸'

                case 'kode':
                    return '▷'

            }

        }
        return ((_16_38_=icons[slash.ext(item.path)]) != null ? _16_38_ : icons.file)
    }

    diritem["iconSpace"] = function (symbol)
    {
        return symbol + ' '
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
        return this.iconSpace(this.symbol(item)) + name
    }

    return diritem
})()

export default diritem;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlyaXRlbS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9kaXJpdGVtLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDZ0IsWUFBVDs7T0FDRyxVQUFBO0lBQU07OztBQUNmLFdBQUQ7Ozs7O0lBQ0ksU0FBQyxxQkFBUTs7OztnQkFFRSxLQUFLOztpQkFDUjt3QkFBVSxLQUFLLE9BQU8sTUFBTSxXQUFXLE1BQU07Ozs7UUFFakQsTUFBTSxNQUFNLElBQUksS0FBSztZQUNsQixLQUFDLE9BQU8sS0FBSzs7b0JBQ0w7O3FCQUNIOzJCQUFXOztxQkFDWDsyQkFBVzs7Ozs7eUJBRWpCLE1BQU0sTUFBTSxJQUFJLEtBQUssNEJBQVMsTUFBTTs7O0lBRTFDLFNBQUMsd0JBQVc7O2VBQVUsU0FBUzs7O0lBRS9CLFNBQUMscUJBQVE7O2FBRVU7O21CQUFiOztzQkFDRixPQUFVLE1BQU0sTUFBTSxNQUFNLElBQUk7OztJQUVwQyxTQUFDLHlCQUFZOzs7O2dCQUVGLE1BQU0sSUFBSSxLQUFLOztpQkFDbEI7aUJBQ0E7aUJBQ0E7aUJBQ0E7aUJBQ0E7aUJBQ0E7aUJBQ0E7aUJBQ0E7aUJBQ0E7aUJBQ0E7aUJBQ0E7aUJBQ0E7Z0JBQ0ksT0FBTyxNQUFNLEtBQUssS0FBSzs7O2dCQUV2QixPQUFPLE1BQU0sS0FBSyxLQUFLOzs7WUFFZixLQUFLOztZQUFyQixRQUFROztZQUNRLEtBQUs7O1lBQXJCLFFBQVE7O2VBRVIsS0FBQyxVQUFVLEtBQUMsT0FBTyxTQUFTOzs7V0EzQ25DOzs7ZUE2Q00ifQ==
//# sourceURL=../../../kode/ked/util/diritem.kode
