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
        var guesses, osWindow, osWindows, procs, socket, sockets, tab, text, win, _45_57_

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
                            return {socket:socket,id:win.id}
                        }
                        if (procs.some(function (p)
                            {
                                var _47_107_

                                return slash.file(((_47_107_=(p.cmdline != null ? p.cmdline[0] : undefined)) != null ? _47_107_ : '')) === 'claude'
                            }))
                        {
                            guesses.push({socket:socket,id:win.id})
                        }
                    }
                }
            }
        }
        return (guesses.length === 1 ? guesses[0] : null)
    }

    kitty.prototype["prompt"] = async function (msg, opt)
    {
        var match, win

        win = await this.findWindow((opt != null ? opt.pid : undefined))
        if (!win)
        {
            return false
        }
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia2l0dHkuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL2NvY28va2l0dHkua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQVNVLFVBQUE7SUFBTTtJQUFNOztPQUNsQixvQkFBQTs7O0FBRUgsU0FBRDs7YUFFSSxPQUFHOzs7Ozs7O1FBRUMsS0FBQyxpQkFBTSxjQUFBLElBQUssc0NBQU07UUFDbEIsS0FBQyxpQkFBTSxjQUFBLElBQUssc0NBQU0sTUFBTTs7O0lBRTVCLE9BQUMsa0JBQUssTUFBSzs7bUJBRUgsa0JBQVM7Ozs7WUFDVCxRQUFRLGNBQWMsU0FBUyxTQUFTLEtBQUssT0FBTyxPQUFPLFFBQVEsZ0JBQU8sS0FBSTs7dUJBQVcsVUFBUyxNQUFNLE9BQU87O21CQUMvRyxNQUFNLE1BQU0sS0FBSSxnQkFBQSxRQUFROzs7O3FCQUVoQzs7OztRQUVJLGNBQVMsSUFBSSxRQUFRLEtBQUMsS0FBSSxVQUFVO2VBQ3BDLE1BQU0saUJBQVE7O21CQUFTLGNBQWMsS0FBSyxLQUFLO1dBQU0sY0FBSzs7MkJBQWlCLEtBQUs7Ozs7cUJBRXBGLCtCQUFZOzs7O1FBRVI7UUFDQSxnQkFBVyxLQUFDOzRCQUNFOzs7WUFBVjtZQUNBLGFBQVEsS0FBQyxLQUFLLE9BQU8sT0FBTztpQkFDWjs7Z0JBQWhCOzs7O2dCQUVJLFlBQVksS0FBSyxNQUFNOzttQkFDckI7O2dCQUNGOztpQ0FDWTs7O2dCQUFaO3FDQUNXLFNBQVM7OztvQkFBaEI7eUNBQ1csSUFBSTs7O3dCQUFYO3dCQUNBLGtCQUFRLElBQUk7NEJBQ2lCLE9BQVEsTUFBTSxlQUFNOzt1Q0FBTSxFQUFFLFFBQU87OztvQ0FBOUQsT0FBTyxPQUFPLEdBQUcsSUFBSTs7NEJBQ2lCLE1BQU0sZUFBTTs7Ozt1Q0FBTSxNQUFNLGlCQUFLLEVBQUUsa0JBQUYsRUFBRSxRQUFTLHNDQUFLLFNBQU87Ozs0QkFBNUYsUUFBUSxNQUFLLE9BQU8sT0FBTyxHQUFHLElBQUk7Ozs7OztnQkFDbEQsUUFBUSxXQUFVLElBQUksUUFBUSxLQUFLOzs7cUJBRXZDLDJCQUFRLEtBQUk7Ozs7UUFFUixZQUFPLEtBQUMsWUFBVyxjQUFBLElBQUs7YUFDVDs7bUJBQWI7O1FBQ0YsY0FBYyxJQUFJO2NBQ2hCLEtBQUMsS0FBSyxPQUFPLElBQUksT0FBTyxZQUFZLFVBQVUsTUFBTSxVQUFVLG9CQUFvQixVQUFVO2FBQzdCLGNBQUEsSUFBSzs7a0JBQXBFLEtBQUMsS0FBSyxPQUFPLElBQUksT0FBTyxXQUFXLFVBQVUsTUFBTTs7ZUFDckQ7OztXQTVDUDs7O2VBOENNIn0=
