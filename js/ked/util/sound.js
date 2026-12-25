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
    sound["wanted"] = null
    sound["start"] = function (owner, samples)
    {
        var bin, src, tmp

        if (this.wanted && this.wanted !== owner)
        {
            this.stop(this.wanted)
        }
        if (this.wanted || process.platform !== 'darwin' || ked.args.headless)
        {
            return
        }
        src = slash.path(_k_.dir(),'../../../kode/ked/util/sound.swift')
        if (!fs.existsSync(src))
        {
            return
        }
        this.wanted = owner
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
            if (this.wanted === owner && !this.proc)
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

    sound["loop"] = function (name, volume, pan, cutoff)
    {
        return (this.proc != null ? this.proc.stdin.write(`loop ${name} ${volume.toFixed(4)} ${pan.toFixed(2)} ${Math.round(cutoff)}\n`) : undefined)
    }

    sound["pointer"] = function (order, numbers = [])
    {
        if (!this.proc)
        {
            return false
        }
        this.proc.stdin.write(`pointer ${[order].concat(numbers).join(' ')}\n`)
        return true
    }

    sound["stop"] = function (owner)
    {
        if (this.wanted !== owner)
        {
            return
        }
        this.wanted = null
        ;(this.proc != null ? this.proc.stdin.end() : undefined)
        return this.proc = null
    }

    return sound
})()

export default sound;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic291bmQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3V0aWwvc291bmQua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFJLFNBQUE7T0FBRyxTQUFBO09BQUcsb0JBQUE7O09BQ0EsVUFBQTtJQUFNOzs7QUFFZixTQUFEOzs7OztJQUVJLE9BQUMsU0FBUTtJQUNULE9BQUMsV0FBUTtJQUVULE9BQUMsb0JBQU8sT0FBTTs7OztZQUVPLEtBQUMsVUFBVyxLQUFDLFdBQVU7O1lBQXhDLEtBQUMsS0FBSyxLQUFDOztZQUVELEtBQUMsVUFBVSxRQUFRLGFBQVksWUFBWSxJQUFJLEtBQUs7Ozs7UUFFMUQsTUFBTSxNQUFNLEtBQU0sVUFBSTthQUNaLEdBQUcsV0FBVzs7OztRQUV4QixLQUFDLFNBQVM7UUFFVixNQUFNLE1BQU0sS0FBSyxHQUFHLHNCQUFzQixLQUFLLE1BQU0sR0FBRyxTQUFTLEtBQUs7WUFDOUMsR0FBRyxXQUFXOzttQkFBcEMsS0FBQyxNQUFNLElBQUk7O1FBRWIsU0FBUyxPQUFPLFFBQVE7ZUFDeEIsY0FBYyxTQUFTLFVBQVUsS0FBSyxJQUFJLEtBQUssZ0JBQU07O2dCQUMzQzs7OztZQUNOLEdBQUcsV0FBVyxJQUFJO2dCQUNJLEtBQUMsV0FBVSxVQUFjLEtBQUM7O3VCQUFoRCxLQUFDLE1BQU0sSUFBSTs7Ozs7SUFFbkIsT0FBQyxvQkFBTyxLQUFJOzs7O1FBRVIsT0FBTyxjQUFjLE1BQU0sUUFBTyxPQUFPLE9BQU8sU0FBUztRQUN6RDs7Z0JBQTBCLEtBQUMsU0FBUTs7dUJBQXpCLEtBQUMsT0FBTzs7O1FBQ2xCLEtBQUssR0FBRyxRQUFRO1FBQ2hCLEtBQUssR0FBRyxPQUFRO1FBQ2hCLEtBQUssTUFBTSxHQUFHLFFBQVE7UUFFdEIsS0FBQyxPQUFPO1FBQ1IsUUFBUSxPQUFPLEtBQUs7UUFFcEI7Ozs7Z0JBQ1UsS0FBQyxTQUFRLGtCQUFjOzs7O1lBQzdCLE9BQU8sTUFBTTtZQUNiLEtBQUssTUFBTSxjQUFjLFFBQVEsUUFBUSxRQUFRLFNBQVM7bUJBQzFELGFBQWE7O2VBQ2pCOzs7SUFFSixPQUFDLG1CQUFNLE1BQUssU0FBTyxHQUFFLE1BQUk7O2dCQUFLLEtBQUMsZUFBRCxLQUFDLEtBQU0sTUFBTSxjQUFjLFFBQVEsT0FBTyxRQUFRLE1BQU0sSUFBSSxRQUFROzs7SUFFbEcsT0FBQyxtQkFBTSxNQUFLLFFBQU8sS0FBSTs7Z0JBQVUsS0FBQyxlQUFELEtBQUMsS0FBTSxNQUFNLGNBQWMsUUFBUSxPQUFPLFFBQVEsTUFBTSxJQUFJLFFBQVEsTUFBTSxLQUFLLE1BQU07OztJQUV0SCxPQUFDLHNCQUFTLE9BQU07O2FBRUcsS0FBQzs7bUJBQWQ7O1FBQ0YsS0FBQyxLQUFLLE1BQU0sa0JBQWtCLE9BQU8sT0FBTyxTQUFTLEtBQUs7ZUFDMUQ7OztJQUVKLE9BQUMsbUJBQU07O1lBRUcsS0FBQyxXQUFVOzs7O1FBRWpCLEtBQUMsU0FBUztVQUNWLEtBQUMsZUFBRCxLQUFDLEtBQU0sTUFBTTtlQUNiLEtBQUMsT0FBTzs7O1dBM0RmOzs7ZUE2RE0ifQ==
