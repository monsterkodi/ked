var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var diritem

import icons from "../theme/icons.js"
import theme from "../theme/theme.js"

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let slash = kxk.slash


diritem = (function ()
{
    function diritem ()
    {}

    diritem["hiddenExts"] = ['kode','noon','json','pug','styl','html','kim','nim','kua','lua','js','md','msg','sheet']
    diritem["symbol"] = function (item)
    {
        var sym, _22_38_

        switch (item.type)
        {
            case 'dir':
                return (item.open ? icons.dir_open : icons.dir_close)

        }

        if (sym = this.testSymbol(item))
        {
            return sym
        }
        return ((_22_38_=icons[slash.ext(item.path)]) != null ? _22_38_ : icons.file)
    }

    diritem["testSymbol"] = function (item)
    {
        if (!this.isTest(item.path))
        {
            return
        }
        switch (slash.ext(item.path))
        {
            case 'js':
                return '▸'

            case 'kode':
                return '▷'

        }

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

    diritem["parentItem"] = function (path)
    {
        return {type:'dir',file:slash.name(path),path:path,parent:true,depth:0}
    }

    diritem["themed"] = function (key, fallback)
    {
        if (theme.syntax[key])
        {
            return key
        }
        return fallback
    }

    diritem["classes"] = function (item)
    {
        var ext, icon

        if (item.type === 'dir')
        {
            return {icon:'dir',name:'dir_leaf',ext:'dir_leaf',mark:'dir'}
        }
        if (this.testSymbol(item))
        {
            return {icon:'test_icon',name:'test_name',ext:'test_name',mark:'test_icon'}
        }
        ext = slash.ext(item.path)
        icon = this.themed(`file_icon_${ext}`,'file_icon_text')
        return {icon:icon,name:this.themed(`file_${ext}`,'file'),ext:this.themed(`file_ext_${ext}`,'ext'),mark:icon}
    }

    diritem["nameParts"] = function (item, showExt)
    {
        var dot, file

        if (item.parent)
        {
            return ['..','']
        }
        if (item.type === 'dir')
        {
            return [slash.file(item.path),'']
        }
        if (!showExt && _k_.in(slash.ext(item.path),this.hiddenExts))
        {
            return [slash.name(item.path),'']
        }
        file = slash.file(item.path)
        dot = file.lastIndexOf('.')
        if (dot < 1)
        {
            return [file,'']
        }
        return [file.slice(0, typeof dot === 'number' ? dot : -1),file.slice(dot)]
    }

    diritem["row"] = function (item, showExt)
    {
        var cls, clss, ext, mark, n, name, part, pos, spans, symbol, text

        cls = this.classes(item)
        symbol = this.symbol(item)
        text = this.iconSpace(symbol)
        pos = kseg(text).length
        spans = [{start:0,length:kseg(symbol).length,clss:cls.icon}]
        ;[name,ext] = this.nameParts(item,showExt)
        mark = ''
        if (item.modified)
        {
            mark += ' ✔'
        }
        if (item.added)
        {
            mark += ' ✚'
        }
        var list = [[name,cls.name],[ext,cls.ext],[mark,cls.mark]]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            part = list[_a_][0]
            clss = list[_a_][1]
            if (_k_.empty(part))
            {
                continue
            }
            n = kseg(part).length
            spans.push({start:pos,length:n,clss:clss})
            text += part
            pos += n
        }
        return {text:text,spans:spans}
    }

    diritem["tilde"] = function (item, indent = '')
    {
        var row

        row = this.row(item)
        item.tilde = indent + row.text
        item.spans = row.spans.map(function (s)
        {
            return {start:s.start + indent.length,length:s.length,clss:s.clss}
        })
        return item
    }

    return diritem
})()

export default diritem;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlyaXRlbS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9kaXJpdGVtLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDZ0IsWUFBVDtPQUFlLFlBQWY7O09BQ0csVUFBQTtJQUFNO0lBQUs7OztBQUNwQixXQUFEOzs7OztJQVFJLFNBQUMsZ0JBQWEsT0FBTyxPQUFPLE9BQU8sTUFBTSxPQUFPLE9BQU8sTUFBTSxNQUFNLE1BQU0sTUFBTSxLQUFLLEtBQUssTUFBTTtJQUUvRixTQUFDLHFCQUFROzs7O2dCQUVFLEtBQUs7O2lCQUNSO3dCQUFVLEtBQUssT0FBTyxNQUFNLFdBQVcsTUFBTTs7OztZQUU5QyxNQUFNLEtBQUMsV0FBVzs7bUJBQ2Y7O3lCQUVKLE1BQU0sTUFBTSxJQUFJLEtBQUssNEJBQVMsTUFBTTs7O0lBRTFDLFNBQUMseUJBQVk7O2FBRUMsS0FBQyxPQUFPLEtBQUs7Ozs7Z0JBRWhCLE1BQU0sSUFBSSxLQUFLOztpQkFDbEI7dUJBQVc7O2lCQUNYO3VCQUFXOzs7Ozs7SUFFbkIsU0FBQyx3QkFBVzs7ZUFBVSxTQUFTOzs7SUFFL0IsU0FBQyxxQkFBUTs7YUFFVTs7bUJBQWI7O3NCQUNGLE9BQVUsTUFBTSxNQUFNLE1BQU0sSUFBSTs7O0lBRXBDLFNBQUMseUJBQVk7O2dCQUFRLEtBQUssTUFBTSxLQUFLLE1BQU0sS0FBSyxNQUFNLEtBQUssS0FBSyxPQUFPLEtBQUssTUFBTTs7O0lBRWxGLFNBQUMscUJBQVEsS0FBSTs7WUFFQSxNQUFNLE9BQU87O21CQUFwQjs7ZUFDRjs7O0lBRUosU0FBQyxzQkFBUzs7OztZQUVILEtBQUssU0FBUTs7b0JBQ1YsS0FBSyxNQUFNLEtBQUssV0FBVyxJQUFJLFdBQVcsS0FBSzs7WUFFbEQsS0FBQyxXQUFXOztvQkFDVCxLQUFLLFlBQVksS0FBSyxZQUFZLElBQUksWUFBWSxLQUFLOztRQUU3RCxNQUFPLE1BQU0sSUFBSSxLQUFLO1FBQ3RCLE9BQU8sS0FBQyxvQkFBb0IsTUFBTTtnQkFFbEMsS0FBSyxLQUFLLEtBQUssS0FBQyxlQUFlLE1BQU0sUUFBUSxJQUFJLEtBQUMsbUJBQW1CLE1BQU0sT0FBTyxLQUFLOzs7SUFFM0YsU0FBQyx3QkFBVyxNQUFLOzs7O1lBRUUsS0FBSzs7b0JBQWpCLEtBQUs7O1lBQ3dCLEtBQUssU0FBUTs7b0JBQTFDLE1BQU0sS0FBSyxLQUFLLE1BQU07O2FBRWxCLGtCQUFZLE1BQU0sSUFBSSxLQUFLLE1BQVMsS0FBQzs7b0JBQ3JDLE1BQU0sS0FBSyxLQUFLLE1BQU07O1FBRTdCLE9BQU8sTUFBTSxLQUFLLEtBQUs7UUFDdkIsTUFBTyxLQUFLLFlBQVk7WUFFVCxNQUFNOztvQkFBbEIsS0FBSzs7Z0JBQ1AsV0FBSyxVQUFJLG1CQUFBLFVBQUssV0FBSzs7O0lBRXhCLFNBQUMsa0JBQUssTUFBSzs7OztRQUVQLE1BQVMsS0FBQyxRQUFRO1FBQ2xCLFNBQVMsS0FBQyxPQUFPO1FBQ2pCLE9BQVMsS0FBQyxVQUFVO1FBQ3BCLE1BQVMsS0FBSyxNQUFNO1FBQ3BCLFVBQVUsTUFBTSxFQUFFLE9BQU8sS0FBSyxRQUFRLE9BQU8sS0FBSyxJQUFJO1VBRXJELEtBQUssT0FBTyxLQUFDLFVBQVUsS0FBSztRQUU3QixPQUFRO1lBQ1EsS0FBSzs7WUFBckIsUUFBUTs7WUFDUSxLQUFLOztZQUFyQixRQUFROztxQkFFYSxLQUFLLElBQUksT0FBTyxJQUFJLElBQUksTUFBTSxLQUFLLElBQUk7OztZQUF2RDtZQUFLOzBCQUNZOztnQkFBbEI7O1lBQ0EsSUFBSSxLQUFLLE1BQU07WUFDZixNQUFNLE1BQUssTUFBTSxJQUFJLE9BQU8sRUFBRSxLQUFLO1lBQ25DLFFBQVE7WUFDUixPQUFROztnQkFFWixLQUFLLEtBQUssTUFBTTs7O0lBRXBCLFNBQUMsb0JBQU8sTUFBSyxTQUFPOzs7O1FBRWhCLE1BQU0sS0FBQyxJQUFJO1FBQ1gsS0FBSyxRQUFRLFNBQVMsSUFBSTtRQUMxQixLQUFLLFFBQVEsSUFBSSxNQUFNLGNBQUs7O29CQUFNLE1BQU0sRUFBRSxRQUFNLE9BQU8sT0FBTyxPQUFPLEVBQUUsT0FBTyxLQUFLLEVBQUU7O2VBQ3JGOzs7V0FqR1A7OztlQW1HTSJ9
