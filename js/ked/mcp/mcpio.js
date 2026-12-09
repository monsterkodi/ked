var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var alive, errorResult, mcpio

import events from "../../kxk/events.js"
import slash from "../../kxk/slash.js"

import mcp from "./mcp.js"
import tools from "./tools.js"

import fs from "fs"
import os from "os"
import readline from "readline"


errorResult = function (text)
{
    return {content:[{type:'text',text:text}],isError:true}
}

alive = function (pid)
{
    try
    {
        process.kill(pid,0)
        return true
    }
    catch (err)
    {
        return err.code === 'EPERM'
    }
}

mcpio = (function ()
{
    function mcpio (opt)
    {
        var conn, lines, name, table, _24_28_, _25_28_, _26_30_, _27_31_

        this["close"] = this["close"].bind(this)
        this["findKed"] = this["findKed"].bind(this)
        this["locks"] = this["locks"].bind(this)
        this["connect"] = this["connect"].bind(this)
        this["failPending"] = this["failPending"].bind(this)
        this["onReply"] = this["onReply"].bind(this)
        this["call"] = this["call"].bind(this)
        this["forward"] = this["forward"].bind(this)
        this.dir = ((_24_28_=(opt != null ? opt.dir : undefined)) != null ? _24_28_ : slash.path(os.homedir(),'.claude/ide'))
        this.cwd = ((_25_28_=(opt != null ? opt.cwd : undefined)) != null ? _25_28_ : process.cwd())
        this.input = ((_26_30_=(opt != null ? opt.input : undefined)) != null ? _26_30_ : process.stdin)
        this.output = ((_27_31_=(opt != null ? opt.output : undefined)) != null ? _27_31_ : process.stdout)
        this.socket = null
        this.pending = new Map
        this.nextId = 1
        table = {}
        var list = _k_.list(Object.keys(tools))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            name = list[_a_]
            table[name] = Object.assign({handler:this.forward(name)},tools[name])
        }
        this.mcp = new mcp({name:'ked',version:'1.0',tools:table})
        conn = new events
        conn.send = (function (text)
        {
            return this.output.write(text + '\n')
        }).bind(this)
        lines = readline.createInterface({input:this.input})
        lines.on('line',function (line)
        {
            if (line.trim())
            {
                return conn.emit('message',line)
            }
        })
        lines.on('close',(function ()
        {
            conn.emit('close')
            return this.close()
        }).bind(this))
        this.mcp.attach(conn)
    }

    mcpio.prototype["forward"] = function (name)
    {
        return (function (args)
        {
            return this.call(name,args)
        }).bind(this)
    }

    mcpio.prototype["call"] = async function (name, args)
    {
        var id, reply, socket

        socket = await this.connect()
        if (!socket)
        {
            return errorResult('ked is not running')
        }
        if ((tools[name].inputSchema.properties.repo != null) && !(args != null ? args.repo : undefined))
        {
            args = Object.assign({repo:this.cwd},args)
        }
        id = this.nextId++
        reply = await new Promise((function (resolve)
        {
            this.pending.set(id,resolve)
            return socket.send(JSON.stringify({jsonrpc:'2.0',id:id,method:'tools/call',params:{name:name,arguments:((args != null ? args : {}))}}))
        }).bind(this))
        if (reply.error)
        {
            return errorResult(reply.error.message)
        }
        return reply.result
    }

    mcpio.prototype["onReply"] = function (text)
    {
        var msg, resolve

        try
        {
            msg = JSON.parse(text)
        }
        catch (err)
        {
            return
        }
        if (resolve = this.pending.get(msg.id))
        {
            this.pending.delete(msg.id)
            return resolve(msg)
        }
    }

    mcpio.prototype["failPending"] = function ()
    {
        var resolve

        var list = _k_.list(Array.from(this.pending.values()))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            resolve = list[_a_]
            resolve({error:{message:'ked closed the connection'}})
        }
        return this.pending.clear()
    }

    mcpio.prototype["connect"] = async function ()
    {
        var lock

        if ((this.socket != null ? this.socket.readyState : undefined) === WebSocket.OPEN)
        {
            return this.socket
        }
        lock = this.findKed()
        if (!lock)
        {
            return null
        }
        return await new Promise((function (resolve)
        {
            var ws

            ws = new WebSocket(`ws://127.0.0.1:${lock.port}/ked`,{protocols:['mcp'],headers:{'x-claude-code-ide-authorization':lock.authToken}})
            ws.onopen = (function ()
            {
                this.socket = ws
                return resolve(ws)
            }).bind(this)
            ws.onerror = (function ()
            {
                return resolve(null)
            }).bind(this)
            ws.onmessage = (function (event)
            {
                return this.onReply(event.data)
            }).bind(this)
            return ws.onclose = (function ()
            {
                if (this.socket === ws)
                {
                    this.socket = null
                }
                return this.failPending()
            }).bind(this)
        }).bind(this))
    }

    mcpio.prototype["locks"] = function ()
    {
        var file, found, lock, path

        if (!fs.existsSync(this.dir))
        {
            return []
        }
        found = []
        var list = _k_.list(fs.readdirSync(this.dir))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            file = list[_a_]
            if (!file.endsWith('.lock'))
            {
                continue
            }
            path = slash.path(this.dir,file)
            try
            {
                lock = JSON.parse(fs.readFileSync(path,'utf8'))
            }
            catch (err)
            {
                continue
            }
            if (lock.ideName !== 'ked' || !alive(lock.pid))
            {
                continue
            }
            lock.port = parseInt(file)
            lock.mtime = fs.statSync(path).mtimeMs
            found.push(lock)
        }
        return found
    }

    mcpio.prototype["findKed"] = function ()
    {
        var best, bestDepth, depth, folder, lock, _111_49_

        best = null
        bestDepth = -1
        var list = _k_.list(this.locks())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            lock = list[_a_]
            depth = 0
            var list1 = _k_.list((((_111_49_=lock.workspaceFolders) != null ? _111_49_ : [])))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                folder = list1[_b_]
                if (this.cwd === folder || this.cwd.startsWith(folder + '/'))
                {
                    depth = Math.max(depth,folder.length)
                }
            }
            if (depth > bestDepth || (depth === bestDepth && lock.mtime > best.mtime))
            {
                best = lock
                bestDepth = depth
            }
        }
        return best
    }

    mcpio.prototype["close"] = function ()
    {
        ;(this.socket != null ? this.socket.close() : undefined)
        return this.socket = null
    }

    return mcpio
})()

if (((globalThis.process != null ? globalThis.process.argv : undefined) != null) && import.meta.filename === process.argv[1])
{
    new mcpio()
}
export default mcpio;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWNwaW8uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL21jcC9tY3Bpby5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BTWdCLGFBQU47T0FBYSxZQUFiOztPQUNKLFVBQUE7T0FBSSxZQUFBOztPQUNOLFNBQUE7T0FBRyxTQUFBO09BQUcsZUFBQTs7O0FBRVYsd0JBQWM7O1lBQVEsVUFBVSxLQUFLLE9BQU8sS0FBSyxPQUFPLFFBQVE7OztBQUVoRSxrQkFBUTs7OztRQUVBLFFBQVEsS0FBSyxJQUFJO2VBQ2pCOztXQUNFOztlQUNGLElBQUksU0FBUTs7OztBQUVuQixTQUFEOzthQUVJLE9BQUc7Ozs7Ozs7Ozs7OztRQUVDLEtBQUMsaUJBQVUsY0FBQSxJQUFLLHNDQUFNLE1BQU0sS0FBSyxHQUFHLFVBQVU7UUFDOUMsS0FBQyxpQkFBVSxjQUFBLElBQUssc0NBQU0sUUFBUTtRQUM5QixLQUFDLG1CQUFVLGNBQUEsSUFBSyx3Q0FBUSxRQUFRO1FBQ2hDLEtBQUMsb0JBQVUsY0FBQSxJQUFLLHlDQUFTLFFBQVE7UUFDakMsS0FBQyxTQUFVO1FBQ1gsS0FBQyxjQUFjO1FBQ2YsS0FBQyxTQUFVO1FBRVg7NEJBQ1ksT0FBTyxLQUFLOzs7WUFBcEI7WUFDQSxNQUFNLFFBQVEsT0FBTyxRQUFRLFFBQVEsS0FBQyxRQUFRLE9BQU8sTUFBTTs7UUFDL0QsS0FBQyxVQUFVLEtBQUksS0FBSyxNQUFNLFFBQVEsTUFBTSxNQUFNO1FBRTlDLFdBQVc7UUFDWCxLQUFLLGtCQUFPOzttQkFBUSxLQUFDLE9BQU8sTUFBTSxPQUFPOztRQUN6QyxRQUFRLFNBQVMsaUJBQWdCLE1BQU0sS0FBQztRQUN4QyxNQUFNLEdBQUcsaUJBQVM7O2dCQUFxQyxLQUFLOzt1QkFBakMsS0FBSyxLQUFLLFVBQVU7OztRQUMvQyxNQUFNLEdBQUc7O1lBQVcsS0FBSyxLQUFLO21CQUFTLEtBQUM7O1FBQ3hDLEtBQUMsSUFBSSxPQUFPOzs7cUJBRWhCLHNCQUFTOzswQkFBUzs7bUJBQVMsS0FBQyxLQUFLLEtBQUs7Ozs7cUJBRXRDLHlCQUFNLE1BQUs7Ozs7UUFFUCxlQUFVLEtBQUM7YUFDK0I7O21CQUF4QyxZQUFZOzthQUMyQixNQUFNLE1BQU0sWUFBWSxXQUFXLG1CQUFjLGVBQUEsS0FBTTs7WUFBaEcsT0FBTyxPQUFPLFFBQVEsS0FBSyxLQUFDLEtBQUs7O1FBQ2pDLEtBQUssS0FBQztRQUNOLGtCQUFhLG1CQUFTOztZQUNsQixLQUFDLFFBQVEsSUFBSSxHQUFHO21CQUNoQixPQUFPLEtBQUssS0FBSyxXQUFVLFFBQVEsTUFBTSxHQUFHLEdBQUcsT0FBTyxhQUFhLFFBQVEsS0FBSyxLQUFLLFlBQVcsZUFBQTs7WUFDL0QsTUFBTTs7bUJBQXpDLFlBQVksTUFBTSxNQUFNOztlQUMxQixNQUFNOzs7cUJBRVYsc0JBQVM7Ozs7OztZQUdELE1BQU0sS0FBSyxNQUFNOztlQUNmOzs7O1lBRUgsVUFBVSxLQUFDLFFBQVEsSUFBSSxJQUFJOztZQUMxQixLQUFDLFFBQVEsT0FBTyxJQUFJO21CQUNwQixRQUFROzs7O3FCQUVoQjs7Ozs0QkFFbUIsTUFBTSxLQUFLLEtBQUMsUUFBUTs7O1lBQS9CO1lBQ0EsU0FBUSxPQUFPLFFBQVE7O2VBQzNCLEtBQUMsUUFBUTs7O3FCQUViOzs7O2FBRWlCLEtBQUMsaUJBQUQsS0FBQyxPQUFRLDRCQUFjLFVBQVU7O21CQUE1QyxLQUFDOztRQUNILE9BQU8sS0FBQzthQUNNOzttQkFBWjs7eUJBQ0ksbUJBQVM7Ozs7WUFDWCxTQUFTLDRCQUE0QixLQUFLLFlBQVcsV0FBVyxPQUFPLFNBQVMsa0NBQWtDLEtBQUs7WUFDdkgsR0FBRzs7Z0JBQWUsS0FBQyxTQUFTO3VCQUFJLFFBQVE7O1lBQ3hDLEdBQUc7O3VCQUFlLFFBQVE7O1lBQzFCLEdBQUcsdUJBQVk7O3VCQUFTLEtBQUMsUUFBUSxNQUFNOzttQkFDdkMsR0FBRzs7b0JBQ21CLEtBQUMsV0FBVTs7b0JBQTdCLEtBQUMsU0FBUzs7dUJBQ1YsS0FBQzs7Ozs7cUJBRWI7Ozs7YUFFZ0IsR0FBRyxXQUFXLEtBQUM7Ozs7UUFDM0I7NEJBQ1ksR0FBRyxZQUFZLEtBQUM7OztZQUF4QjtpQkFDZ0IsS0FBSyxTQUFTOztnQkFBOUI7O1lBQ0EsT0FBTyxNQUFNLEtBQUssS0FBQyxJQUFJOzs7Z0JBRW5CLE9BQU8sS0FBSyxNQUFNLEdBQUcsYUFBYSxLQUFLOzttQkFDckM7O2dCQUNGOztnQkFDUSxLQUFLLFlBQVcsVUFBYSxNQUFNLEtBQUs7O2dCQUFwRDs7WUFDQSxLQUFLLE9BQVEsU0FBUztZQUN0QixLQUFLLFFBQVEsR0FBRyxTQUFTLE1BQU07WUFDL0IsTUFBTSxLQUFLOztlQUNmOzs7cUJBRUo7Ozs7UUFFSSxPQUFPO1FBQ1AsWUFBWTs0QkFDQSxLQUFDOzs7WUFBVDtZQUNBLFFBQVE7NkNBQ08sS0FBSzs7O2dCQUFoQjtvQkFDeUMsS0FBQyxRQUFPLFVBQVUsS0FBQyxJQUFJLFdBQVcsU0FBUzs7b0JBQXBGLFFBQVEsS0FBSyxJQUFJLE1BQU0sT0FBTzs7O2dCQUMvQixRQUFRLGNBQWMsVUFBUyxhQUFjLEtBQUssUUFBUSxLQUFLOztnQkFDOUQsT0FBTztnQkFDUCxZQUFZOzs7ZUFDcEI7OztxQkFFSjs7VUFFSSxLQUFDLGlCQUFELEtBQUMsT0FBUTtlQUNULEtBQUMsU0FBUzs7O1dBckdqQjs7O0FBdUdBOztRQUNPOztlQUVEIn0=
