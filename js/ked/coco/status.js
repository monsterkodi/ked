var _k_ = {isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var status

import kxk from "../../kxk.js"
let slash = kxk.slash
let post = kxk.post
let watcher = kxk.watcher
let noon = kxk.noon


status = (function ()
{
    status["SESSION"] = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.noon$/
    function status (opt)
    {
        this["onFileChange"] = this["onFileChange"].bind(this)
        this["isSession"] = this["isSession"].bind(this)
        this["stop"] = this["stop"].bind(this)
        this.dir = (opt != null ? opt.dir : undefined)
        this.log = (opt != null ? opt.log : undefined)
    }

    status.prototype["start"] = async function ()
    {
        if (!this.dir)
        {
            return
        }
        this.dir = slash.untilde(this.dir)
        post.on('file.change',this.onFileChange)
        await watcher.watch(this.dir,{recursive:false})
        if (this.log)
        {
            console.log('status watching',this.dir)
        }
    }

    status.prototype["stop"] = function ()
    {
        return post.removeListener('file.change',this.onFileChange)
    }

    status.prototype["isSession"] = function (path)
    {
        return slash.dir(path) === this.dir && status.SESSION.test(slash.file(path))
    }

    status.prototype["onFileChange"] = async function (event)
    {
        var stats

        if (!this.isSession(event.path))
        {
            return
        }
        if (event.change === 'delete')
        {
            return
        }
        stats = await noon.load(event.path)
        if (!(_k_.isObj(stats)) || _k_.empty(stats))
        {
            return
        }
        return post.emit('coco.status',stats)
    }

    return status
})()

export default status;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3RhdHVzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC9jb2NvL3N0YXR1cy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQVUsVUFBQTtJQUFNO0lBQU07SUFBSztJQUFROzs7QUFFbEMsVUFBRDs7SUFNSSxRQUFDLFlBQVM7YUFFVixRQUFHOzs7OztRQUVDLEtBQUMsT0FBTSxjQUFBLElBQUs7UUFDWixLQUFDLE9BQU0sY0FBQSxJQUFLOzs7c0JBRWhCOzthQUVhLEtBQUM7Ozs7UUFDVixLQUFDLE1BQU0sTUFBTSxRQUFRLEtBQUM7UUFDdEIsS0FBSyxHQUFHLGNBQWMsS0FBQztjQUNyQixRQUFRLE1BQU0sS0FBQyxLQUFJLFVBQVU7WUFDRCxLQUFDOztZQUEvQixZQUFJLGtCQUFrQixLQUFDOzs7O3NCQUUzQjs7ZUFFSSxLQUFLLGVBQWUsY0FBYyxLQUFDOzs7c0JBRXZDLHdCQUFXOztlQUFRLE1BQU0sSUFBSSxVQUFTLEtBQUMsT0FBUSxPQUFPLFFBQVEsS0FBSyxNQUFNLEtBQUs7OztzQkFFOUUsaUNBQWM7Ozs7YUFFRCxLQUFDLFVBQVUsTUFBTTs7OztZQUNyQixNQUFNLFdBQVU7Ozs7UUFDckIsY0FBUyxLQUFLLEtBQUssTUFBTTtjQUNOLFVBQVQscUJBQXVCOzs7O2VBQ2pDLEtBQUssS0FBSyxjQUFjOzs7V0FqQy9COzs7ZUFtQ00ifQ==
