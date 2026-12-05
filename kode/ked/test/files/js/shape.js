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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hhcGUuanMiLCJzb3VyY2VzIjpbIi4uL2tvZGUvc2hhcGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBQyxTQUFEOzthQUVJLE9BQUk7O1FBQUQ7Ozs7O3FCQUVIOztlQUFTOzs7cUJBRVQ7O2tCQUVPLEtBQUMsUUFBUSxLQUFDOzs7V0FScEI7Ozs7QUFVQSxVQUFEOzt1QkFBUTthQUVKLFFBQUc7OzsrQ0FFTztRQUNOLEtBQUMsT0FBTzs7O3NCQUVaOztlQUFTLEtBQUMsT0FBTyxLQUFDOzs7V0FQckI7OztlQVNNIn0=
//# sourceURL=../kode/shape.kode
