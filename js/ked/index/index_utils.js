var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var index_utils

import kxk from "../../kxk.js"
let matchr = kxk.matchr


index_utils = (function ()
{
    function index_utils ()
    {}

    index_utils["requireRegExp"] = /^\s*([\w\{\}]+)\s+=\s+require\s+[\'\"]([\.\/\w]+)[\'\"]/
    index_utils["includeRegExp"] = /^#include\s+[\"\<]([\.\/\w]+)[\"\>]/
    index_utils["methodRegExp"] = /^\s+([\@]?\w+|@)\s*\:\s*(\(?.*\)?)?\s*◯?[=-]\>/
    index_utils["funcRegExp"] = /^\s*([\w\.]+)\s*[\:\=][^\(\)\'\"]*(\(.*\))?\s*◯?[=-]\>/
    index_utils["postRegExp"] = /^\s*post\.on\s+[\'\"](\w+)[\'\"]\s*\,?\s*(\(.*\))?\s*[=-]\>/
    index_utils["testRegExp"] = /^\s*(▸\s+.+)/
    index_utils["nimTestRegExp"] = /^\s*((suite|test)\s+\"[^"]+\"\s*\:)/
    index_utils["splitRegExp"] = new RegExp("[^\\w\\d\\_]+",'g')
    index_utils["classRegExp"] = /^(\s*\S+\s*=)?\s*(?:(class|function)\s+|■\s*)(\w+)/
    index_utils["classNameInLine"] = function (line)
    {
        var m

        m = line.match(this.classRegExp)
        return (m != null ? m[3] : undefined)
    }

    index_utils["methodNameInLine"] = function (line)
    {
        var m, rgs

        m = line.match(this.methodRegExp)
        if ((m != null))
        {
            rgs = matchr.ranges(this.methodRegExp,line)
            if (rgs[0].start > 11)
            {
                return null
            }
        }
        return (m != null ? m[1] : undefined)
    }

    index_utils["argsInLine"] = function (line)
    {
        var ch, depth, head, i, m, n, names, rest, t, tok, toks

        m = line.match(/◯?\s*[=-]\>/)
        if (!m)
        {
            return []
        }
        head = line.slice(0,m.index)
        i = head.search(/[:=]/)
        if (i < 0)
        {
            return []
        }
        rest = head.slice(i + 1).trim()
        if (rest.startsWith('(') && rest.endsWith(')'))
        {
            rest = rest.slice(1,-1)
        }
        toks = []
        tok = ''
        depth = 0
        var list = _k_.list(rest.split(''))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            ch = list[_a_]
            if (_k_.in(ch,['(','[','{']))
            {
                depth++
            }
            else if (_k_.in(ch,[')',']','}']))
            {
                depth--
            }
            if (depth <= 0 && (ch === ' ' || ch === ','))
            {
                if (tok.length)
                {
                    toks.push(tok)
                }
                tok = ''
            }
            else
            {
                tok += ch
            }
        }
        if (tok.length)
        {
            toks.push(tok)
        }
        names = []
        var list1 = _k_.list(toks)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            t = list1[_b_]
            n = t.match(/^(\.\.\.)?[@\w]+/)
            if (n)
            {
                names.push(n[0])
            }
        }
        return names
    }

    index_utils["funcNameInLine"] = function (line)
    {
        var m, rest, rgs

        if (m = line.match(this.funcRegExp))
        {
            rgs = matchr.ranges(this.funcRegExp,line)
            if (rgs[0].start > 7)
            {
                return null
            }
            rest = line.slice(line.indexOf(m[1]) + m[1].length)
            if (/\w\s*\(/.test(rest.split(/[=-]>/)[0]))
            {
                return null
            }
        }
        return (m != null ? m[1] : undefined)
    }

    index_utils["postNameInLine"] = function (line)
    {
        var m, rgs

        if (m = line.match(this.postRegExp))
        {
            rgs = matchr.ranges(this.postRegExp,line)
        }
        return (m != null ? m[1] : undefined)
    }

    index_utils["testWord"] = function (word)
    {
        if (word.length < 3)
        {
            return false
        }
        else if (_k_.in(word[0],['-',"#"]))
        {
            return false
        }
        else if (word[word.length - 1] === '-')
        {
            return false
        }
        else if (word[0] === '_' && word.length < 4)
        {
            return false
        }
        else if (/^[0\_\-\@\#]+$/.test(word))
        {
            return false
        }
        else if (/\d/.test(word))
        {
            return false
        }
        else
        {
            return true
        }
    }

    return index_utils
})()

export default index_utils;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXhfdXRpbHMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL2luZGV4L2luZGV4X3V0aWxzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQU07OztBQUVmLGVBQUQ7Ozs7O0lBRUksYUFBQyxrQkFBZ0I7SUFDakIsYUFBQyxrQkFBZ0I7SUFDakIsYUFBQyxpQkFBZ0I7SUFDakIsYUFBQyxlQUFnQjtJQUNqQixhQUFDLGVBQWdCO0lBQ2pCLGFBQUMsZUFBZ0I7SUFDakIsYUFBQyxrQkFBZ0I7SUFDakIsYUFBQyxvQkFBb0IsT0FBTyxnQkFBaUI7SUFDN0MsYUFBQyxnQkFBZ0I7SUFFakIsYUFBQyw4QkFBaUI7Ozs7UUFFZCxJQUFJLEtBQUssTUFBTSxLQUFDO2dCQUNoQixZQUFBLEVBQUc7OztJQUVQLGFBQUMsK0JBQWtCOzs7O1FBRWYsSUFBSSxLQUFLLE1BQU0sS0FBQzthQUNiOztZQUNDLE1BQU0sT0FBTyxPQUFPLEtBQUMsYUFBYztnQkFDaEMsSUFBSSxHQUFHLFFBQVE7O3VCQUNaOzs7Z0JBQ1YsWUFBQSxFQUFHOzs7SUFFUCxhQUFDLHlCQUFZOzs7O1FBRVQsSUFBSSxLQUFLLE1BQU07YUFDSDs7OztRQUNaLE9BQU8sS0FBSyxNQUFNLEVBQUUsRUFBRTtRQUN0QixJQUFJLEtBQUssT0FBTztZQUNSLElBQUk7Ozs7UUFDWixPQUFPLEtBQUssTUFBTSxJQUFFLEdBQUc7WUFDcEIsS0FBSyxXQUFXLFFBQVMsS0FBSyxTQUFTOztZQUN0QyxPQUFPLEtBQUssTUFBTSxFQUFFOztRQUV4QjtRQUNBLE1BQVE7UUFDUixRQUFROzRCQUNFLEtBQUssTUFBTTs7O1lBQWpCO3VCQUNHLElBQU8sSUFBSSxJQUFJOztnQkFDZDs7NEJBQ0ksSUFBTyxJQUFJLElBQUk7O2dCQUNuQjs7Z0JBQ0QsU0FBUyxNQUFPLE9BQU0sT0FBTyxPQUFNOztvQkFDakIsSUFBSTs7b0JBQXJCLEtBQUssS0FBSzs7Z0JBQ1YsTUFBTTs7OztnQkFFTixPQUFPOzs7WUFDRSxJQUFJOztZQUFyQixLQUFLLEtBQUs7O1FBRVY7NkJBQ1M7OztZQUFMO1lBQ0EsSUFBSSxFQUFFLE1BQU07Z0JBQ087O2dCQUFuQixNQUFNLEtBQUssRUFBRTs7O2VBQ2Y7OztJQUVOLGFBQUMsNkJBQWdCOzs7O1lBRVYsSUFBSSxLQUFLLE1BQU0sS0FBQzs7WUFDZixNQUFNLE9BQU8sT0FBTyxLQUFDLFdBQVk7Z0JBQzlCLElBQUksR0FBRyxRQUFROzt1QkFDWjs7WUFDTixPQUFPLEtBQUssTUFBTSxLQUFLLFFBQVEsRUFBRSxNQUFNLEVBQUUsR0FBRztnQkFDekMsVUFBVSxLQUFLLEtBQUssTUFBTSxTQUFTOzt1QkFDaEM7OztnQkFFVixZQUFBLEVBQUc7OztJQUVQLGFBQUMsNkJBQWdCOzs7O1lBRVYsSUFBSSxLQUFLLE1BQU0sS0FBQzs7WUFDZixNQUFNLE9BQU8sT0FBTyxLQUFDLFdBQVk7O2dCQUVyQyxZQUFBLEVBQUc7OztJQUVQLGFBQUMsdUJBQVU7O1lBR0gsS0FBSyxTQUFTOzttQkFBd0I7O3dCQUN0QyxLQUFLLElBQU8sSUFBSzs7bUJBQXFCOztpQkFDdEMsS0FBSyxLQUFLLFNBQU8sT0FBTTs7bUJBQWU7O2lCQUN0QyxLQUFLLE9BQU0sT0FBUSxLQUFLLFNBQVM7O21CQUFLOztpQkFDdEMsaUJBQWlCLEtBQUs7O21CQUFnQjs7aUJBQ3RDLEtBQUssS0FBSzs7bUJBQTRCOzs7O21CQUNBOzs7O1dBdEZqRDs7O2VBd0ZNIn0=
//# sourceURL=../../../kode/ked/index/index_utils.kode
