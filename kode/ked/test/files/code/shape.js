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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hhcGUuanMiLCJzb3VyY2VzIjpbInNoYXBlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O0FBQUMsU0FBRDs7YUFFSSxPQUFJOztRQUFEOzs7OztxQkFFSDs7ZUFBUzs7O3FCQUVUOztrQkFFTyxLQUFDLFFBQVEsS0FBQzs7O1dBUnBCOzs7O0FBVUEsVUFBRDs7dUJBQVE7YUFFSixRQUFHOzs7K0NBRU87UUFDTixLQUFDLE9BQU87OztzQkFFWjs7ZUFBUyxLQUFDLE9BQU8sS0FBQzs7O1dBUHJCOzs7ZUFTTSJ9
//# sourceURL=shape.kode
