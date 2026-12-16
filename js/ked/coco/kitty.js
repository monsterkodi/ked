var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var kitty

import kxk from "../../kxk.js"
let slash = kxk.slash
let nfs = kxk.nfs

import child_process from "child_process"


kitty = (function ()
{
    function kitty (opt)
    {
        var _17_24_, _18_24_

        this["send"] = this["send"].bind(this)
        this["prompt"] = this["prompt"].bind(this)
        this["findWindow"] = this["findWindow"].bind(this)
        this["sockets"] = this["sockets"].bind(this)
        this.dir = ((_17_24_=(opt != null ? opt.dir : undefined)) != null ? _17_24_ : '/tmp')
        this.run = ((_18_24_=(opt != null ? opt.run : undefined)) != null ? _18_24_ : kitty.run)
    }

    kitty["run"] = function (args, input)
    {
        return new Promise(function (resolve)
        {
            var child

            child = child_process.execFile('kitty',['@'].concat(args),{timeout:3000},function (err, stdout)
            {
                return resolve(((err ? null : stdout)))
            })
            return child.stdin.end((input != null ? input : ''))
        })
    }

    kitty.prototype["sockets"] = async function ()
    {
        var items

        items = await nfs.listdir(this.dir,{recursive:false})
        return items.filter(function (item)
        {
            return /^kitty-\d+$/.test(item.file)
        }).map(function (item)
        {
            return `unix:${item.path}`
        })
    }

    kitty.prototype["findWindow"] = async function (pid)
    {
        var guesses, osWindow, osWindows, proc, procs, socket, sockets, tab, text, win, _45_57_

        guesses = []
        sockets = await this.sockets()
        var list = _k_.list(sockets)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            socket = list[_a_]
            text = await this.run(['--to',socket,'ls'])
            if (!text)
            {
                continue
            }
            try
            {
                osWindows = JSON.parse(text)
            }
            catch (err)
            {
                continue
            }
            var list1 = _k_.list(osWindows)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                osWindow = list1[_b_]
                var list2 = _k_.list(osWindow.tabs)
                for (var _c_ = 0; _c_ < list2.length; _c_++)
                {
                    tab = list2[_c_]
                    var list3 = _k_.list(tab.windows)
                    for (var _d_ = 0; _d_ < list3.length; _d_++)
                    {
                        win = list3[_d_]
                        procs = ((_45_57_=win.foreground_processes) != null ? _45_57_ : [])
                        if (pid && procs.some(function (p)
                            {
                                return p.pid === pid
                            }))
                        {
                            return {socket:socket,id:win.id,pid:pid}
                        }
                        proc = procs.find(function (p)
                        {
                            var _47_74_

                            return slash.file(((_47_74_=(p.cmdline != null ? p.cmdline[0] : undefined)) != null ? _47_74_ : '')) === 'claude'
                        })
                        if (proc)
                        {
                            guesses.push({socket:socket,id:win.id,pid:proc.pid})
                        }
                    }
                }
            }
        }
        return (guesses.length === 1 ? guesses[0] : null)
    }

    kitty.prototype["prompt"] = async function (msg, opt)
    {
        var win

        win = await this.findWindow((opt != null ? opt.pid : undefined))
        if (!win)
        {
            return false
        }
        return this.send(win,msg,opt)
    }

    kitty.prototype["send"] = async function (win, msg, opt)
    {
        var match

        match = `id:${win.id}`
        await this.run(['--to',win.socket,'send-text','--match',match,'--stdin','--bracketed-paste','enable'],msg)
        if ((opt != null ? opt.startTurn : undefined))
        {
            await this.run(['--to',win.socket,'send-key','--match',match,'enter'])
        }
        return true
    }

    return kitty
})()

export default kitty;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia2l0dHkuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL2NvY28va2l0dHkua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQVNVLFVBQUE7SUFBTTtJQUFNOztPQUNsQixvQkFBQTs7O0FBRUgsU0FBRDs7YUFFSSxPQUFHOzs7Ozs7OztRQUVDLEtBQUMsaUJBQU0sY0FBQSxJQUFLLHNDQUFNO1FBQ2xCLEtBQUMsaUJBQU0sY0FBQSxJQUFLLHNDQUFNLE1BQU07OztJQUU1QixPQUFDLGtCQUFLLE1BQUs7O21CQUVILGtCQUFTOzs7O1lBQ1QsUUFBUSxjQUFjLFNBQVMsU0FBUyxLQUFLLE9BQU8sT0FBTyxRQUFRLGdCQUFPLEtBQUk7O3VCQUFXLFVBQVMsTUFBTSxPQUFPOzttQkFDL0csTUFBTSxNQUFNLEtBQUksZ0JBQUEsUUFBUTs7OztxQkFFaEM7Ozs7UUFFSSxjQUFTLElBQUksUUFBUSxLQUFDLEtBQUksVUFBVTtlQUNwQyxNQUFNLGlCQUFROzttQkFBUyxjQUFjLEtBQUssS0FBSztXQUFNLGNBQUs7OzJCQUFpQixLQUFLOzs7O3FCQUVwRiwrQkFBWTs7OztRQUVSO1FBQ0EsZ0JBQVcsS0FBQzs0QkFDRTs7O1lBQVY7WUFDQSxhQUFRLEtBQUMsS0FBSyxPQUFPLE9BQU87aUJBQ1o7O2dCQUFoQjs7OztnQkFFSSxZQUFZLEtBQUssTUFBTTs7bUJBQ3JCOztnQkFDRjs7aUNBQ1k7OztnQkFBWjtxQ0FDVyxTQUFTOzs7b0JBQWhCO3lDQUNXLElBQUk7Ozt3QkFBWDt3QkFDQSxrQkFBUSxJQUFJOzRCQUN5QixPQUFRLE1BQU0sZUFBTTs7dUNBQU0sRUFBRSxRQUFPOzs7b0NBQXRFLE9BQU8sT0FBTyxHQUFHLElBQUksR0FBRyxJQUFJOzt3QkFDOUIsT0FBTyxNQUFNLGVBQU07Ozs7bUNBQU0sTUFBTSxnQkFBSyxFQUFFLGtCQUFGLEVBQUUsUUFBUyxxQ0FBSyxTQUFPOzs0QkFDTjs7NEJBQXJELFFBQVEsTUFBSyxPQUFPLE9BQU8sR0FBRyxJQUFJLEdBQUcsSUFBSSxLQUFLOzs7Ozs7Z0JBQzlELFFBQVEsV0FBVSxJQUFJLFFBQVEsS0FBSzs7O3FCQUV2QywyQkFBUSxLQUFJOzs7O1FBRVIsWUFBTyxLQUFDLFlBQVcsY0FBQSxJQUFLO2FBQ1Q7O21CQUFiOztlQUNGLEtBQUMsS0FBSyxJQUFJLElBQUk7OztxQkFFbEIseUJBQU0sS0FBSSxLQUFJOzs7O1FBRVYsY0FBYyxJQUFJO2NBQ2hCLEtBQUMsS0FBSyxPQUFPLElBQUksT0FBTyxZQUFZLFVBQVUsTUFBTSxVQUFVLG9CQUFvQixVQUFVO2FBQzdCLGNBQUEsSUFBSzs7a0JBQXBFLEtBQUMsS0FBSyxPQUFPLElBQUksT0FBTyxXQUFXLFVBQVUsTUFBTTs7ZUFDckQ7OztXQWpEUDs7O2VBbURNIn0=
