var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXhfdXRpbHMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL2luZGV4L2luZGV4X3V0aWxzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQU07OztBQUVmLGVBQUQ7Ozs7O0lBRUksYUFBQyxrQkFBZ0I7SUFDakIsYUFBQyxrQkFBZ0I7SUFDakIsYUFBQyxpQkFBZ0I7SUFDakIsYUFBQyxlQUFnQjtJQUNqQixhQUFDLGVBQWdCO0lBQ2pCLGFBQUMsZUFBZ0I7SUFDakIsYUFBQyxrQkFBZ0I7SUFDakIsYUFBQyxvQkFBb0IsT0FBTyxnQkFBaUI7SUFDN0MsYUFBQyxnQkFBZ0I7SUFFakIsYUFBQyw4QkFBaUI7Ozs7UUFFZCxJQUFJLEtBQUssTUFBTSxLQUFDO2dCQUNoQixZQUFBLEVBQUc7OztJQUVQLGFBQUMsK0JBQWtCOzs7O1FBRWYsSUFBSSxLQUFLLE1BQU0sS0FBQzthQUNiOztZQUNDLE1BQU0sT0FBTyxPQUFPLEtBQUMsYUFBYztnQkFDaEMsSUFBSSxHQUFHLFFBQVE7O3VCQUNaOzs7Z0JBQ1YsWUFBQSxFQUFHOzs7SUFFUCxhQUFDLDZCQUFnQjs7OztZQUVWLElBQUksS0FBSyxNQUFNLEtBQUM7O1lBQ2YsTUFBTSxPQUFPLE9BQU8sS0FBQyxXQUFZO2dCQUM5QixJQUFJLEdBQUcsUUFBUTs7dUJBQ1o7O1lBQ04sT0FBTyxLQUFLLE1BQU0sS0FBSyxRQUFRLEVBQUUsTUFBTSxFQUFFLEdBQUc7Z0JBQ3pDLFVBQVUsS0FBSyxLQUFLLE1BQU0sU0FBUzs7dUJBQ2hDOzs7Z0JBRVYsWUFBQSxFQUFHOzs7SUFFUCxhQUFDLDZCQUFnQjs7OztZQUVWLElBQUksS0FBSyxNQUFNLEtBQUM7O1lBQ2YsTUFBTSxPQUFPLE9BQU8sS0FBQyxXQUFZOztnQkFFckMsWUFBQSxFQUFHOzs7SUFFUCxhQUFDLHVCQUFVOztZQUdILEtBQUssU0FBUzs7bUJBQXdCOzt3QkFDdEMsS0FBSyxJQUFPLElBQUs7O21CQUFxQjs7aUJBQ3RDLEtBQUssS0FBSyxTQUFPLE9BQU07O21CQUFlOztpQkFDdEMsS0FBSyxPQUFNLE9BQVEsS0FBSyxTQUFTOzttQkFBSzs7aUJBQ3RDLGlCQUFpQixLQUFLOzttQkFBZ0I7O2lCQUN0QyxLQUFLLEtBQUs7O21CQUE0Qjs7OzttQkFDQTs7OztXQXREakQ7OztlQXdETSJ9
//# sourceURL=../../../kode/ked/index/index_utils.kode
