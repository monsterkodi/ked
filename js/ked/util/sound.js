var _k_ = {dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var sound

import os from "os"
import fs from "fs"
import child_process from "child_process"

import kxk from "../../kxk.js"
let slash = kxk.slash


sound = (function ()
{
    function sound ()
    {}

    sound["proc"] = null
    sound["wanted"] = false
    sound["start"] = function (samples)
    {
        var bin, src, tmp

        if (this.wanted || process.platform !== 'darwin' || ked.args.headless)
        {
            return
        }
        src = slash.path(_k_.dir(),'../../../kode/ked/util/sound.swift')
        if (!fs.existsSync(src))
        {
            return
        }
        this.wanted = true
        bin = slash.path(os.tmpdir(),`ked-sound-${Math.floor(fs.statSync(src).mtimeMs)}`)
        if (fs.existsSync(bin))
        {
            return this.spawn(bin,samples)
        }
        tmp = `${bin}-${process.pid}`
        return child_process.execFile('swiftc',['-O',src,'-o',tmp],(function (err)
        {
            if (err)
            {
                return
            }
            fs.renameSync(tmp,bin)
            if (this.wanted && !this.proc)
            {
                return this.spawn(bin,samples)
            }
        }).bind(this))
    }

    sound["spawn"] = function (bin, samples)
    {
        var gone, load, proc, queue

        proc = child_process.spawn(bin,[],{stdio:['pipe','ignore','ignore']})
        gone = (function ()
        {
            if (this.proc === proc)
            {
                return this.proc = null
            }
        }).bind(this)
        proc.on('error',gone)
        proc.on('exit',gone)
        proc.stdin.on('error',gone)
        this.proc = proc
        queue = Object.keys(samples)
        load = (function ()
        {
            var name

            if (this.proc !== proc || _k_.empty(queue))
            {
                return
            }
            name = queue.shift()
            proc.stdin.write(`load ${name} ${samples[name]().toString('base64')}\n`)
            return setImmediate(load)
        }).bind(this)
        return load()
    }

    sound["play"] = function (name, volume = 1, pan = 0)
    {
        return (this.proc != null ? this.proc.stdin.write(`play ${name} ${volume.toFixed(3)} ${pan.toFixed(2)}\n`) : undefined)
    }

    sound["stop"] = function ()
    {
        this.wanted = false
        ;(this.proc != null ? this.proc.stdin.end() : undefined)
        return this.proc = null
    }

    return sound
})()

export default sound;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic291bmQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3V0aWwvc291bmQua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFJLFNBQUE7T0FBRyxTQUFBO09BQUcsb0JBQUE7O09BQ0EsVUFBQTtJQUFNOzs7QUFFZixTQUFEOzs7OztJQUVJLE9BQUMsU0FBUTtJQUNULE9BQUMsV0FBUTtJQUVULE9BQUMsb0JBQU87Ozs7WUFFRSxLQUFDLFVBQVUsUUFBUSxhQUFZLFlBQVksSUFBSSxLQUFLOzs7O1FBRTFELE1BQU0sTUFBTSxLQUFNLFVBQUk7YUFDWixHQUFHLFdBQVc7Ozs7UUFFeEIsS0FBQyxTQUFTO1FBRVYsTUFBTSxNQUFNLEtBQUssR0FBRyxzQkFBc0IsS0FBSyxNQUFNLEdBQUcsU0FBUyxLQUFLO1lBQzlDLEdBQUcsV0FBVzs7bUJBQXBDLEtBQUMsTUFBTSxJQUFJOztRQUViLFNBQVMsT0FBTyxRQUFRO2VBQ3hCLGNBQWMsU0FBUyxVQUFVLEtBQUssSUFBSSxLQUFLLGdCQUFNOztnQkFDM0M7Ozs7WUFDTixHQUFHLFdBQVcsSUFBSTtnQkFDSSxLQUFDLFdBQWUsS0FBQzs7dUJBQXZDLEtBQUMsTUFBTSxJQUFJOzs7OztJQUVuQixPQUFDLG9CQUFPLEtBQUk7Ozs7UUFFUixPQUFPLGNBQWMsTUFBTSxRQUFPLE9BQU8sT0FBTyxTQUFTO1FBQ3pEOztnQkFBMEIsS0FBQyxTQUFROzt1QkFBekIsS0FBQyxPQUFPOzs7UUFDbEIsS0FBSyxHQUFHLFFBQVE7UUFDaEIsS0FBSyxHQUFHLE9BQVE7UUFDaEIsS0FBSyxNQUFNLEdBQUcsUUFBUTtRQUV0QixLQUFDLE9BQU87UUFDUixRQUFRLE9BQU8sS0FBSztRQUVwQjs7OztnQkFDVSxLQUFDLFNBQVEsa0JBQWM7Ozs7WUFDN0IsT0FBTyxNQUFNO1lBQ2IsS0FBSyxNQUFNLGNBQWMsUUFBUSxRQUFRLFFBQVEsU0FBUzttQkFDMUQsYUFBYTs7ZUFDakI7OztJQUVKLE9BQUMsbUJBQU0sTUFBSyxTQUFPLEdBQUUsTUFBSTs7Z0JBQUssS0FBQyxlQUFELEtBQUMsS0FBTSxNQUFNLGNBQWMsUUFBUSxPQUFPLFFBQVEsTUFBTSxJQUFJLFFBQVE7OztJQUVsRyxPQUFDOztRQUVHLEtBQUMsU0FBUztVQUNWLEtBQUMsZUFBRCxLQUFDLEtBQU0sTUFBTTtlQUNiLEtBQUMsT0FBTzs7O1dBL0NmOzs7ZUFpRE0ifQ==
