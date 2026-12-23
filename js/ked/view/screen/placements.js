var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var placements


placements = (function ()
{
    function placements ()
    {
        this["list"] = this["list"].bind(this)
        this["removeRange"] = this["removeRange"].bind(this)
        this["remove"] = this["remove"].bind(this)
        this["add"] = this["add"].bind(this)
        this["clear"] = this["clear"].bind(this)
        this.clear()
    }

    placements.prototype["clear"] = function ()
    {
        return this.images = new Map()
    }

    placements.prototype["add"] = function (img)
    {
        var pids

        pids = this.images.get(img.i)
        if (!pids)
        {
            pids = new Map()
            this.images.set(img.i,pids)
        }
        return pids.set(img.p,img)
    }

    placements.prototype["remove"] = function (id, pid)
    {
        var gone, pids

        if (!(pid != null))
        {
            return this.images.delete(id)
        }
        if (!(pids = this.images.get(id)))
        {
            return false
        }
        gone = pids.delete(pid)
        if (pids.size === 0)
        {
            this.images.delete(id)
        }
        return gone
    }

    placements.prototype["removeRange"] = function (start, end)
    {
        var id

        var list = _k_.list(Array.from(this.images.keys()))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            id = list[_a_]
            if ((start <= id && id <= end))
            {
                this.images.delete(id)
            }
        }
    }

    placements.prototype["list"] = function ()
    {
        var all

        all = []
        this.images.forEach(function (pids)
        {
            return pids.forEach(function (img)
            {
                return all.push(img)
            })
        })
        return all.sort(function (a, b)
        {
            return a.y - b.y || a.x - b.x
        })
    }

    return placements
})()

export default placements;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicGxhY2VtZW50cy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9zY3JlZW4vcGxhY2VtZW50cy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztBQUNDLGNBQUQ7O2FBRUk7Ozs7Ozs7UUFBTSxLQUFDOzs7MEJBRVA7O2VBQVUsS0FBQyxhQUFhOzs7MEJBRXhCLGtCQUFLOzs7O1FBRUQsT0FBTyxLQUFDLE9BQU8sSUFBSSxJQUFJO2FBQ2hCOztZQUNILFdBQVc7WUFDWCxLQUFDLE9BQU8sSUFBSSxJQUFJLEVBQUU7O2VBQ3RCLEtBQUssSUFBSSxJQUFJLEVBQUU7OzswQkFFbkIscUJBQVEsSUFBRzs7OztjQUVxQjs7bUJBQTFCLEtBQUMsT0FBTyxPQUFPOztjQUVGLE9BQU8sS0FBQyxPQUFPLElBQUk7O21CQUFoQzs7UUFDRixPQUFPLEtBQUssT0FBTztZQUNFLEtBQUssU0FBUTs7WUFBbEMsS0FBQyxPQUFPLE9BQU87O2VBQ2Y7OzswQkFFSiwwQkFBYSxPQUFNOzs7OzRCQUVMLE1BQU0sS0FBSyxLQUFDLE9BQU87OztZQUF6QjtpQkFDcUIsU0FBUyxNQUFBLE1BQU07O2dCQUFwQyxLQUFDLE9BQU8sT0FBTzs7Ozs7MEJBRXZCOzs7O1FBRUk7UUFDQSxLQUFDLE9BQU8sa0JBQVM7O21CQUFTLEtBQUssa0JBQVM7O3VCQUFRLElBQUksS0FBSzs7O2VBQ3pELElBQUksZUFBTSxHQUFFOzttQkFBTSxFQUFFLElBQUksRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFOzs7O1dBaEM5Qzs7O2VBa0NNIn0=
