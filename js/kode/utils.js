var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var containsAssert, firstLineCol, lastLineCol, negativeIndex, reserved, walkFirst, walkLast

reserved = ['await','break','case','catch','class','const','continue','debugger','default','delete','do','else','enum','export','extends','finally','for','function','if','implements','import','in','instanceof','interface','let','new','package','private','protected','public','return','static','super','switch','throw','try','typeof','var','void','while','with','yield']

walkLast = function (out, e)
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

lastLineCol = function (e)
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

walkFirst = function (out, e)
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

firstLineCol = function (e)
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

negativeIndex = function (e)
{
    return (e != null ? e.index : undefined) && !e.index.slidx.slice && (e.index.slidx.text != null ? e.index.slidx.text[0] : undefined) === '-'
}

containsAssert = function (e)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidXRpbHMuanMiLCJzb3VyY2VzIjpbIi4uLy4uL2tvZGUva29kZS91dGlscy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O0FBSUEsWUFDSSxRQUFZLFFBQWdCLE9BQVksUUFBWSxRQUFhLFFBQ2pFLFdBQVksV0FBZ0IsVUFBWSxTQUFZLEtBQWEsT0FDakUsT0FBWSxTQUFnQixVQUFZLFVBQVksTUFBYSxXQUNqRSxLQUFZLGFBQWdCLFNBQVksS0FBWSxhQUFhLFlBQ2pFLE1BQVksTUFBZ0IsVUFBWSxVQUFZLFlBQWEsU0FDakUsU0FBWSxTQUFnQixRQUFZLFNBQVksUUFBYSxNQUNqRSxTQUFZLE1BQWdCLE9BQVksUUFBWSxPQUFhOztBQUdyRSxxQkFBWSxLQUFLOzs7O1VBRVYsWUFBQSxFQUFHOztRQUVGLE9BQU8sRUFBRTtRQUNULE1BQU8sRUFBRSxPQUFNLEVBQUUsZUFBRixFQUFFLEtBQU07YUFFaEIsSUFBSSxTQUFTLE9BQU8sSUFBSSxRQUFRLFNBQVEsSUFBSSxRQUFTLE1BQU0sSUFBSTs7WUFDbEUsSUFBSSxPQUFPO1lBQ1gsSUFBSSxNQUFPOztRQUVmLElBQUksUUFBUTs7O1NBR2IsY0FBTyxhQUFLOzs0QkFFQSxPQUFPLE9BQU87OztZQUFyQjtZQUNBLFNBQVMsSUFBSzs7Ozs7QUFFMUIsd0JBQWM7Ozs7SUFFVixPQUFNLEtBQUssVUFBVSxJQUFJLFVBQVUsTUFBTTtJQUV6QyxTQUFTLElBQUs7U0FFUCxJQUFJOztnQkFDTCxLQUFLLEVBQUUsSUFBSTs7WUFFZixLQUFLLElBQUksS0FBSyxJQUFJLElBQUk7OztBQUU1QixzQkFBYSxLQUFLOzs7O1VBRVgsWUFBQSxFQUFHOztRQUVGLE9BQU8sRUFBRTtRQUNULE1BQU8sRUFBRTthQUVGLElBQUksU0FBUyxPQUFPLElBQUksUUFBUSxTQUFRLElBQUksUUFBUyxNQUFNLElBQUk7O1lBQ2xFLElBQUksT0FBTztZQUNYLElBQUksTUFBTzs7UUFFZixJQUFJLFFBQVE7OztTQUdiLGNBQU8sYUFBSzs7NEJBRUEsT0FBTyxPQUFPOzs7WUFBckI7WUFDQSxVQUFVLElBQUs7Ozs7O0FBRTNCLHlCQUFlOzs7O0lBRVgsT0FBTSxLQUFLLFNBQVMsSUFBSSxTQUFTLE1BQU07SUFFdkMsVUFBVSxJQUFLO1NBRVIsSUFBSTs7Z0JBQ0wsS0FBSyxTQUFTLElBQUk7O1lBRXRCLEtBQUssSUFBSSxLQUFLLElBQUksSUFBSTs7O0FBRTVCLDBCQUFnQjs7WUFBSyxZQUFBLEVBQUcsdUJBQWMsRUFBRSxNQUFNLE1BQU0sVUFBVSxFQUFFLE1BQU0sTUFBTSxlQUFkLEVBQUUsTUFBTSxNQUFNLEtBQU0sb0JBQU07OztBQUV4RiwyQkFBaUI7O1NBRUU7O2VBQWI7O1FBQ0MsRUFBRTs7ZUFBWTs7UUFDZCxFQUFFOztlQUFZLGVBQWUsRUFBRSxLQUFLOztRQUNwQyxFQUFFOztlQUFZLGVBQWUsRUFBRSxNQUFNOztRQUNyQyxFQUFFOztlQUFZLGVBQWUsRUFBRSxLQUFLOztXQUN2Qzs7O0lBR0EsYUFBYTtJQUNiLFlBQVk7SUFDWixjQUFjO0lBQ2QsZUFBZTtJQUNmLFNBQVMifQ==
