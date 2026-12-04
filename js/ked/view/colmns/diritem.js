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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlyaXRlbS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9jb2xtbnMvZGlyaXRlbS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ21CLFlBQVQ7O09BQ0csVUFBQTtJQUFNOzs7QUFDbEIsV0FBRDs7Ozs7SUFDSSxTQUFDLHFCQUFROzs7O2dCQUVFLEtBQUs7O2lCQUNSO3dCQUFVLEtBQUssT0FBTyxNQUFNLFdBQVcsTUFBTTs7OztRQUVqRCxNQUFNLE1BQU0sSUFBSSxLQUFLO1lBQ2xCLEtBQUMsT0FBTyxLQUFLOztvQkFDTDs7cUJBQ0g7MkJBQVc7O3FCQUNYOzJCQUFXOzs7Ozt5QkFFakIsTUFBTSxNQUFNLElBQUksS0FBSyw0QkFBUyxNQUFNOzs7SUFFMUMsU0FBQyxxQkFBUTs7YUFFVTs7bUJBQWI7O3NCQUNGLE9BQVUsTUFBTSxNQUFNLE1BQU0sSUFBSTs7O0lBRXBDLFNBQUMseUJBQVk7Ozs7Z0JBRUYsTUFBTSxJQUFJLEtBQUs7O2lCQUNsQjtpQkFDQTtpQkFDQTtpQkFDQTtpQkFDQTtpQkFDQTtpQkFDQTtpQkFDQTtpQkFDQTtpQkFDQTtpQkFDQTtpQkFDQTtnQkFDSSxPQUFPLE1BQU0sS0FBSyxLQUFLOzs7Z0JBRXZCLE9BQU8sTUFBTSxLQUFLLEtBQUs7OztZQUVmLEtBQUs7O1lBQXJCLFFBQVE7O1lBQ1EsS0FBSzs7WUFBckIsUUFBUTs7ZUFHUixLQUFDLE9BQU8sUUFBUSxXQUFXOzs7V0ExQ2xDOzs7ZUE0Q00ifQ==
//# sourceURL=../../../../kode/ked/view/colmns/diritem.kode
