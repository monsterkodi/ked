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

    diritem["hiddenExts"] = ['kode','noon','json','pug','styl','html','kim','nim','kua','lua','js','md']
    diritem["symbol"] = function (item)
    {
        var sym, _16_38_

        switch (item.type)
        {
            case 'dir':
                return (item.open ? icons.dir_open : icons.dir_close)

        }

        if (sym = this.testSymbol(item))
        {
            return sym
        }
        return ((_16_38_=icons[slash.ext(item.path)]) != null ? _16_38_ : icons.file)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlyaXRlbS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9kaXJpdGVtLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDZ0IsWUFBVDtPQUFlLFlBQWY7O09BQ0csVUFBQTtJQUFNO0lBQUs7OztBQUNwQixXQUFEOzs7OztJQUVJLFNBQUMsZ0JBQWEsT0FBTyxPQUFPLE9BQU8sTUFBTSxPQUFPLE9BQU8sTUFBTSxNQUFNLE1BQU0sTUFBTSxLQUFLO0lBRXBGLFNBQUMscUJBQVE7Ozs7Z0JBRUUsS0FBSzs7aUJBQ1I7d0JBQVUsS0FBSyxPQUFPLE1BQU0sV0FBVyxNQUFNOzs7O1lBRTlDLE1BQU0sS0FBQyxXQUFXOzttQkFDZjs7eUJBRUosTUFBTSxNQUFNLElBQUksS0FBSyw0QkFBUyxNQUFNOzs7SUFFMUMsU0FBQyx5QkFBWTs7YUFFQSxLQUFDLE9BQU8sS0FBSzs7OztnQkFFZixNQUFNLElBQUksS0FBSzs7aUJBQ2xCO3VCQUFXOztpQkFDWDt1QkFBVzs7Ozs7O0lBRW5CLFNBQUMsd0JBQVc7O2VBQVUsU0FBUzs7O0lBRS9CLFNBQUMscUJBQVE7O2FBRVU7O21CQUFiOztzQkFDRixPQUFVLE1BQU0sTUFBTSxNQUFNLElBQUk7OztJQUVwQyxTQUFDLHlCQUFZOztnQkFBUSxLQUFLLE1BQU0sS0FBSyxNQUFNLEtBQUssTUFBTSxLQUFLLEtBQUssT0FBTyxLQUFLLE1BQU07OztJQUVsRixTQUFDLHFCQUFRLEtBQUk7O1lBRUEsTUFBTSxPQUFPOzttQkFBcEI7O2VBQ0Y7OztJQUVKLFNBQUMsc0JBQVM7Ozs7WUFFSCxLQUFLLFNBQVE7O29CQUNWLEtBQUssTUFBTSxLQUFLLFdBQVcsSUFBSSxXQUFXLEtBQUs7O1lBRWxELEtBQUMsV0FBVzs7b0JBQ1QsS0FBSyxZQUFZLEtBQUssWUFBWSxJQUFJLFlBQVksS0FBSzs7UUFFN0QsTUFBTyxNQUFNLElBQUksS0FBSztRQUN0QixPQUFPLEtBQUMsb0JBQW9CLE1BQU07Z0JBRWxDLEtBQUssS0FBSyxLQUFLLEtBQUMsZUFBZSxNQUFNLFFBQVEsSUFBSSxLQUFDLG1CQUFtQixNQUFNLE9BQU8sS0FBSzs7O0lBRTNGLFNBQUMsd0JBQVcsTUFBSzs7OztZQUVFLEtBQUs7O29CQUFqQixLQUFLOztZQUN3QixLQUFLLFNBQVE7O29CQUExQyxNQUFNLEtBQUssS0FBSyxNQUFNOzthQUVsQixrQkFBWSxNQUFNLElBQUksS0FBSyxNQUFTLEtBQUM7O29CQUNyQyxNQUFNLEtBQUssS0FBSyxNQUFNOztRQUU3QixPQUFPLE1BQU0sS0FBSyxLQUFLO1FBQ3ZCLE1BQU8sS0FBSyxZQUFZO1lBRVQsTUFBTTs7b0JBQWxCLEtBQUs7O2dCQUNQLFdBQUssVUFBSSxtQkFBQSxVQUFLLFdBQUs7OztJQUV4QixTQUFDLGtCQUFLLE1BQUs7Ozs7UUFFUCxNQUFTLEtBQUMsUUFBUTtRQUNsQixTQUFTLEtBQUMsT0FBTztRQUNqQixPQUFTLEtBQUMsVUFBVTtRQUNwQixNQUFTLEtBQUssTUFBTTtRQUNwQixVQUFVLE1BQU0sRUFBRSxPQUFPLEtBQUssUUFBUSxPQUFPLEtBQUssSUFBSTtVQUVyRCxLQUFLLE9BQU8sS0FBQyxVQUFVLEtBQUs7UUFFN0IsT0FBUTtZQUNRLEtBQUs7O1lBQXJCLFFBQVE7O1lBQ1EsS0FBSzs7WUFBckIsUUFBUTs7cUJBRWEsS0FBSyxJQUFJLE9BQU8sSUFBSSxJQUFJLE1BQU0sS0FBSyxJQUFJOzs7WUFBdkQ7WUFBSzswQkFDWTs7Z0JBQWxCOztZQUNBLElBQUksS0FBSyxNQUFNO1lBQ2YsTUFBTSxNQUFLLE1BQU0sSUFBSSxPQUFPLEVBQUUsS0FBSztZQUNuQyxRQUFRO1lBQ1IsT0FBUTs7Z0JBRVosS0FBSyxLQUFLLE1BQU07OztJQUVwQixTQUFDLG9CQUFPLE1BQUssU0FBTzs7OztRQUVoQixNQUFNLEtBQUMsSUFBSTtRQUNYLEtBQUssUUFBUSxTQUFTLElBQUk7UUFDMUIsS0FBSyxRQUFRLElBQUksTUFBTSxjQUFLOztvQkFBTSxNQUFNLEVBQUUsUUFBTSxPQUFPLE9BQU8sT0FBTyxFQUFFLE9BQU8sS0FBSyxFQUFFOztlQUNyRjs7O1dBM0ZQOzs7ZUE2Rk0ifQ==
//# sourceURL=../../../kode/ked/util/diritem.kode
