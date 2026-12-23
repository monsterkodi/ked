var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}}

var context

import poplist from "./poplist.js"


context = (function ()
{
    _k_.extend(context, poplist)
    context["menu"] = null
    function context (screen)
    {
        this.screen = screen
    
        context.__super__.constructor.call(this,this.screen,'context')
    
        context.menu = this
    }

    context.prototype["pickedChoice"] = function ()
    {
        return this.choices.current()
    }

    context["show"] = function (pos, cb, items)
    {
        return context.menu.show({pos:[pos[0],pos[1] - 1],cb:cb,items:items})
    }

    return context
})()

export default context;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29udGV4dC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L2NvbnRleHQua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNNLGNBQUE7OztBQUVMLFdBQUQ7O3dCQUFTO0lBRUwsU0FBQyxTQUFNO2FBRVAsU0FBSTs7UUFBRDs7Z0RBRU8sS0FBQyxPQUFPOztRQUVkLFFBQVEsT0FBTzs7O3VCQUVuQjs7ZUFBaUIsS0FBQyxRQUFROzs7SUFFMUIsU0FBQyxtQkFBTSxLQUFJLElBQUc7O2VBQVMsUUFBUSxLQUFLLE1BQUssS0FBSyxJQUFJLEdBQUcsSUFBSSxLQUFHLEdBQUcsR0FBRyxHQUFHLE1BQU07OztXQVo5RTs7O2VBY00ifQ==
