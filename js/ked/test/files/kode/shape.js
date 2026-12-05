var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}}

var shape, square


shape = (function ()
{
    function shape (name)
    {
        this.name = name
    
        this["area"] = this["area"].bind(this)
    }

    shape.prototype["area"] = function ()
    {
        return 0
    }

    shape.prototype["describe"] = function ()
    {
        return `${this.name} ${this.area()}`
    }

    return shape
})()


square = (function ()
{
    _k_.extend(square, shape)
    function square (side)
    {
        this["area"] = this["area"].bind(this)
        square.__super__.constructor.call(this,'square')
        this.side = side
    }

    square.prototype["area"] = function ()
    {
        return this.side * this.side
    }

    return square
})()

export default square;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hhcGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvZmlsZXMva29kZS9zaGFwZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztBQUFDLFNBQUQ7O2FBRUksT0FBSTs7UUFBRDs7Ozs7cUJBRUg7O2VBQVM7OztxQkFFVDs7a0JBRU8sS0FBQyxRQUFRLEtBQUM7OztXQVJwQjs7OztBQVVBLFVBQUQ7O3VCQUFRO2FBRUosUUFBRzs7OytDQUVPO1FBQ04sS0FBQyxPQUFPOzs7c0JBRVo7O2VBQVMsS0FBQyxPQUFPLEtBQUM7OztXQVByQjs7O2VBU00ifQ==
//# sourceURL=../../../../../kode/ked/test/files/kode/shape.kode
