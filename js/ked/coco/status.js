var status

import kxk from "../../kxk.js"
let slash = kxk.slash
let post = kxk.post
let watcher = kxk.watcher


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

    status.prototype["onFileChange"] = function (event)
    {
        if (!this.isSession(event.path))
        {
            return
        }
        if (this.log)
        {
            console.log('status',event.change,event.path)
        }
    }

    return status
})()

export default status;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3RhdHVzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC9jb2NvL3N0YXR1cy5rb2RlIl0sIm1hcHBpbmdzIjoiOztPQUFVLFVBQUE7SUFBTTtJQUFNO0lBQUs7OztBQUUxQixVQUFEOztJQU1JLFFBQUMsWUFBUzthQUVWLFFBQUc7Ozs7O1FBRUMsS0FBQyxPQUFNLGNBQUEsSUFBSztRQUNaLEtBQUMsT0FBTSxjQUFBLElBQUs7OztzQkFFaEI7O2FBRWEsS0FBQzs7OztRQUNWLEtBQUMsTUFBTSxNQUFNLFFBQVEsS0FBQztRQUN0QixLQUFLLEdBQUcsY0FBYyxLQUFDO2NBQ3JCLFFBQVEsTUFBTSxLQUFDLEtBQUksVUFBVTtZQUNELEtBQUM7O1lBQS9CLFlBQUksa0JBQWtCLEtBQUM7Ozs7c0JBRTNCOztlQUVJLEtBQUssZUFBZSxjQUFjLEtBQUM7OztzQkFFdkMsd0JBQVc7O2VBQVEsTUFBTSxJQUFJLFVBQVMsS0FBQyxPQUFRLE9BQU8sUUFBUSxLQUFLLE1BQU0sS0FBSzs7O3NCQUU5RSwyQkFBYzs7YUFFRCxLQUFDLFVBQVUsTUFBTTs7OztZQUNjLEtBQUM7O1lBQXpDLFlBQUksU0FBUyxNQUFNLE9BQU8sTUFBTTs7OztXQTlCdkM7OztlQWdDTSJ9
