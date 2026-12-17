var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var reserved

reserved = ['await','break','case','catch','class','const','continue','debugger','default','delete','do','else','enum','export','extends','finally','for','function','if','implements','import','in','instanceof','interface','let','new','package','private','protected','public','return','static','super','switch','throw','try','typeof','var','void','while','with','yield']

function walkLast (out, e)
{
    var col, line, sub

    if (((e != null ? e.col : undefined) != null))
    {
        line = e.line
        col = e.col + (e.text != null ? e.text.length : undefined)
        if (!out.found || line > out.line || line === out.line && col > out.col)
        {
            out.line = line
            out.col = col
        }
        out.found = true
        return
    }
    if ((e != null) && e instanceof Object)
    {
        var list = _k_.list(Object.values(e))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            sub = list[_a_]
            walkLast(out,sub)
        }
    }
}

function lastLineCol (e)
{
    var out

    out = {line:-Infinity,col:-Infinity,found:false}
    walkLast(out,e)
    if (!out.found)
    {
        return {line:1,col:0}
    }
    return {line:out.line,col:out.col}
}

function walkFirst (out, e)
{
    var col, line, sub

    if (((e != null ? e.col : undefined) != null))
    {
        line = e.line
        col = e.col
        if (!out.found || line < out.line || line === out.line && col < out.col)
        {
            out.line = line
            out.col = col
        }
        out.found = true
        return
    }
    if ((e != null) && e instanceof Object)
    {
        var list = _k_.list(Object.values(e))
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            sub = list[_b_]
            walkFirst(out,sub)
        }
    }
}

function firstLineCol (e)
{
    var out

    out = {line:Infinity,col:Infinity,found:false}
    walkFirst(out,e)
    if (!out.found)
    {
        return {line:Infinity,col:Infinity}
    }
    return {line:out.line,col:out.col}
}

function negativeIndex (e)
{
    return (e != null ? e.index : undefined) && !e.index.slidx.slice && (e.index.slidx.text != null ? e.index.slidx.text[0] : undefined) === '-'
}

function containsAssert (e)
{
    if (!e)
    {
        return false
    }
    if (e.assert)
    {
        return true
    }
    if (e.prop)
    {
        return containsAssert(e.prop.obj)
    }
    if (e.index)
    {
        return containsAssert(e.index.idxee)
    }
    if (e.call)
    {
        return containsAssert(e.call.callee)
    }
    return false
}
export default {
    firstLineCol:firstLineCol,
    lastLineCol:lastLineCol,
    negativeIndex:negativeIndex,
    containsAssert:containsAssert,
    reserved:reserved
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidXRpbHMuanMiLCJzb3VyY2VzIjpbIi4uLy4uL2tvZGUva29kZS91dGlscy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O0FBSUEsWUFDSSxRQUFZLFFBQWdCLE9BQVksUUFBWSxRQUFhLFFBQ2pFLFdBQVksV0FBZ0IsVUFBWSxTQUFZLEtBQWEsT0FDakUsT0FBWSxTQUFnQixVQUFZLFVBQVksTUFBYSxXQUNqRSxLQUFZLGFBQWdCLFNBQVksS0FBWSxhQUFhLFlBQ2pFLE1BQVksTUFBZ0IsVUFBWSxVQUFZLFlBQWEsU0FDakUsU0FBWSxTQUFnQixRQUFZLFNBQVksUUFBYSxNQUNqRSxTQUFZLE1BQWdCLE9BQVksUUFBWSxPQUFhOztTQUdyRSxVQUFZLEtBQUs7Ozs7VUFFVixZQUFBLEVBQUc7O1FBRUYsT0FBTyxFQUFFO1FBQ1QsTUFBTyxFQUFFLE9BQU0sRUFBRSxlQUFGLEVBQUUsS0FBTTthQUVoQixJQUFJLFNBQVMsT0FBTyxJQUFJLFFBQVEsU0FBUSxJQUFJLFFBQVMsTUFBTSxJQUFJOztZQUNsRSxJQUFJLE9BQU87WUFDWCxJQUFJLE1BQU87O1FBRWYsSUFBSSxRQUFROzs7U0FHYixjQUFPLGFBQUs7OzRCQUVBLE9BQU8sT0FBTzs7O1lBQXJCO1lBQ0EsU0FBUyxJQUFLOzs7OztTQUUxQixhQUFjOzs7O0lBRVYsT0FBTSxLQUFLLFVBQVUsSUFBSSxVQUFVLE1BQU07SUFFekMsU0FBUyxJQUFLO1NBRVAsSUFBSTs7Z0JBQ0wsS0FBSyxFQUFFLElBQUk7O1lBRWYsS0FBSyxJQUFJLEtBQUssSUFBSSxJQUFJOzs7U0FFNUIsV0FBYSxLQUFLOzs7O1VBRVgsWUFBQSxFQUFHOztRQUVGLE9BQU8sRUFBRTtRQUNULE1BQU8sRUFBRTthQUVGLElBQUksU0FBUyxPQUFPLElBQUksUUFBUSxTQUFRLElBQUksUUFBUyxNQUFNLElBQUk7O1lBQ2xFLElBQUksT0FBTztZQUNYLElBQUksTUFBTzs7UUFFZixJQUFJLFFBQVE7OztTQUdiLGNBQU8sYUFBSzs7NEJBRUEsT0FBTyxPQUFPOzs7WUFBckI7WUFDQSxVQUFVLElBQUs7Ozs7O1NBRTNCLGNBQWU7Ozs7SUFFWCxPQUFNLEtBQUssU0FBUyxJQUFJLFNBQVMsTUFBTTtJQUV2QyxVQUFVLElBQUs7U0FFUixJQUFJOztnQkFDTCxLQUFLLFNBQVMsSUFBSTs7WUFFdEIsS0FBSyxJQUFJLEtBQUssSUFBSSxJQUFJOzs7U0FFNUIsZUFBZ0I7O1lBQUssWUFBQSxFQUFHLHVCQUFjLEVBQUUsTUFBTSxNQUFNLFVBQVUsRUFBRSxNQUFNLE1BQU0sZUFBZCxFQUFFLE1BQU0sTUFBTSxLQUFNLG9CQUFNOzs7U0FFeEYsZ0JBQWlCOztTQUVFOztlQUFiOztRQUNDLEVBQUU7O2VBQVk7O1FBQ2QsRUFBRTs7ZUFBWSxlQUFlLEVBQUUsS0FBSzs7UUFDcEMsRUFBRTs7ZUFBWSxlQUFlLEVBQUUsTUFBTTs7UUFDckMsRUFBRTs7ZUFBWSxlQUFlLEVBQUUsS0FBSzs7V0FDdkM7OztJQUdBLGFBQWE7SUFDYixZQUFZO0lBQ1osY0FBYztJQUNkLGVBQWU7SUFDZixTQUFTIn0=
