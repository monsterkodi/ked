var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var mcp, rpcError

import events from "../../kxk/events.js"


rpcError = function (code, message)
{
    var err

    err = new Error(message)
    err.rpcCode = code
    return err
}

mcp = (function ()
{
    _k_.extend(mcp, events)
    function mcp (opt)
    {
        var _15_29_, _16_32_, _17_30_

        this["onMessage"] = this["onMessage"].bind(this)
        mcp.__super__.constructor.call(this)
        this.name = ((_15_29_=(opt != null ? opt.name : undefined)) != null ? _15_29_ : 'mcp')
        this.version = ((_16_32_=(opt != null ? opt.version : undefined)) != null ? _16_32_ : '1.0')
        this.tools = ((_17_30_=(opt != null ? opt.tools : undefined)) != null ? _17_30_ : {})
        this.clients = new Set
    }

    mcp.prototype["attach"] = function (conn)
    {
        this.clients.add(conn)
        conn.on('message',(function (text)
        {
            return this.onMessage(conn,text)
        }).bind(this))
        return conn.on('close',(function ()
        {
            return this.clients.delete(conn)
        }).bind(this))
    }

    mcp.prototype["onMessage"] = async function (conn, text)
    {
        var msg, reply

        this.emit('received',text)
        try
        {
            msg = JSON.parse(text)
        }
        catch (err)
        {
            this.send(conn,{jsonrpc:'2.0',id:null,error:{code:-32700,message:'parse error'}})
            return
        }
        reply = await this.handle(msg,conn)
        if ((reply != null))
        {
            return this.send(conn,reply)
        }
    }

    mcp.prototype["send"] = function (conn, msg)
    {
        var text

        text = JSON.stringify(msg)
        this.emit('sent',text)
        return conn.send(text)
    }

    mcp.prototype["notify"] = function (method, params)
    {
        var conn

        var list = _k_.list(Array.from(this.clients))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            conn = list[_a_]
            this.send(conn,{jsonrpc:'2.0',method:method,params:params})
        }
    }

    mcp.prototype["handle"] = async function (msg, conn)
    {
        var result, _54_54_, _57_61_

        if (!(msg.id != null))
        {
            this.emit('notification',msg.method,msg.params,conn)
            return
        }
        try
        {
            result = await this.request(msg.method,(((_54_54_=msg.params) != null ? _54_54_ : {})),conn)
            return {jsonrpc:'2.0',id:msg.id,result:result}
        }
        catch (err)
        {
            return {jsonrpc:'2.0',id:msg.id,error:{code:(((_57_61_=err.rpcCode) != null ? _57_61_ : -32603)),message:err.message}}
        }
    }

    mcp.prototype["request"] = async function (method, params, conn)
    {
        switch (method)
        {
            case 'initialize':
                return this.initialize(params)

            case 'ping':
                return {}

            case 'tools/list':
                return {tools:this.toolList()}

            case 'tools/call':
                return this.callTool(params,conn)

        }

        throw rpcError(-32601,`method not found: ${method}`)
    }

    mcp.prototype["initialize"] = function (params)
    {
        var _70_48_

        return {protocolVersion:((_70_48_=params.protocolVersion) != null ? _70_48_ : '2025-03-26'),capabilities:{tools:{listChanged:true}},serverInfo:{name:this.name,version:this.version}}
    }

    mcp.prototype["toolList"] = function ()
    {
        return Object.keys(this.tools).map((function (name)
        {
            var tool

            tool = this.tools[name]
            return {name:name,description:tool.description,inputSchema:tool.inputSchema}
        }).bind(this))
    }

    mcp.prototype["callTool"] = function (params, conn)
    {
        var tool, _84_39_

        tool = this.tools[params.name]
        if (!tool)
        {
            throw rpcError(-32602,`unknown tool: ${params.name}`)
        }
        return tool.handler((((_84_39_=params.arguments) != null ? _84_39_ : {})),conn)
    }

    return mcp
})()

export default mcp;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWNwLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC9tY3AvbWNwLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDZ0IsYUFBTjs7O0FBRVYscUJBQVcsTUFBSzs7OztJQUNaLFVBQVUsTUFBTTtJQUNoQixJQUFJLFVBQVU7V0FDZDs7O0FBRUgsT0FBRDs7b0JBQUs7YUFFRCxLQUFHOzs7Ozs7UUFJQyxLQUFDLGtCQUFVLGNBQUEsSUFBSyx1Q0FBTztRQUN2QixLQUFDLHFCQUFVLGNBQUEsSUFBSywwQ0FBVTtRQUMxQixLQUFDLG1CQUFVLGNBQUEsSUFBSztRQUNoQixLQUFDLGNBQWM7OzttQkFFbkIscUJBQVE7O1FBRUosS0FBQyxRQUFRLElBQUk7UUFDYixLQUFLLEdBQUcscUJBQVc7O21CQUFTLEtBQUMsVUFBVSxLQUFLOztlQUM1QyxLQUFLLEdBQUc7O21CQUFXLEtBQUMsUUFBUSxPQUFPOzs7O21CQUV2Qyw4QkFBVyxNQUFLOzs7O1FBRVosS0FBQyxLQUFLLFdBQVc7OztZQUViLE1BQU0sS0FBSyxNQUFNOztlQUNmOztZQUNGLEtBQUMsS0FBSyxNQUFLLFFBQVEsTUFBTSxHQUFHLEtBQUssT0FBTyxLQUFLLE9BQU8sUUFBUTs7O1FBRWhFLGNBQVMsS0FBQyxPQUFPLElBQUk7YUFDRDs7bUJBQXBCLEtBQUMsS0FBSyxLQUFLOzs7O21CQUVmLG1CQUFNLE1BQUs7Ozs7UUFFUCxPQUFPLEtBQUssVUFBVTtRQUN0QixLQUFDLEtBQUssT0FBTztlQUNiLEtBQUssS0FBSzs7O21CQUVkLHFCQUFRLFFBQU87Ozs7NEJBRUMsTUFBTSxLQUFLLEtBQUM7OztZQUFwQjtZQUNBLEtBQUMsS0FBSyxNQUFLLFFBQVEsTUFBTSxPQUFPLE9BQU8sT0FBTzs7OzttQkFFdEQsMkJBQVEsS0FBSTs7OztjQUVELElBQUk7O1lBQ1AsS0FBQyxLQUFLLGVBQWUsSUFBSSxPQUFPLElBQUksT0FBTzs7Ozs7WUFHM0MsZUFBVSxLQUFDLFFBQVEsSUFBSSxrQkFBUSxJQUFJLGlDQUFhO29CQUNoRCxRQUFRLE1BQU0sR0FBRyxJQUFJLEdBQUcsT0FBTzs7ZUFDN0I7O29CQUNGLFFBQVEsTUFBTSxHQUFHLElBQUksR0FBRyxPQUFPLGdCQUFNLElBQUksNkJBQVUsU0FBUSxRQUFRLElBQUk7Ozs7bUJBRS9FLDRCQUFTLFFBQU8sUUFBTzs7Z0JBRVo7O2lCQUNIO3VCQUFpQixLQUFDLFdBQVc7O2lCQUM3Qjs7O2lCQUNBO3dCQUFpQixNQUFNLEtBQUM7O2lCQUN4Qjt1QkFBaUIsS0FBQyxTQUFTLE9BQU87Ozs7UUFDdEMsTUFBTSxTQUFTLDRCQUE0Qjs7O21CQUUvQyx5QkFBWTs7OztnQkFFUiwwQkFBaUIsT0FBTyxxQ0FBa0IsY0FDMUMsY0FBaUIsT0FBTyxZQUFZLE9BQ3BDLFlBQWlCLEtBQUssS0FBQyxLQUFLLFFBQVEsS0FBQzs7O21CQUV6Qzs7ZUFFSSxPQUFPLEtBQUssS0FBQyxPQUFPLGVBQUs7Ozs7WUFDckIsT0FBTyxLQUFDLE1BQU07b0JBQ2QsS0FBSyxLQUFLLFlBQVksS0FBSyxZQUFZLFlBQVksS0FBSzs7OzttQkFFaEUsdUJBQVUsUUFBTzs7OztRQUViLE9BQU8sS0FBQyxNQUFNLE9BQU87YUFDd0M7O1lBQTdELE1BQU0sU0FBUyx3QkFBd0IsT0FBTzs7ZUFDOUMsS0FBSyxtQkFBUyxPQUFPLG9DQUFnQjs7O1dBM0U1Qzs7O2VBNkVNIn0=
