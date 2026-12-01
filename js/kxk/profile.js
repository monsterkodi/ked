var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, k: {f:(r,g,b)=>'\x1b[38;5;'+(16+36*r+6*g+b)+'m',F:(r,g,b)=>'\x1b[48;5;'+(16+36*r+6*g+b)+'m',RGB:(r,g,b)=>'[48;2;'+r.toString(16)+';'+g.toString(16)+';'+b.toString(16)+'m',r:(i)=>(i<6)&&_k_.k.f(i,0,0)||_k_.k.f(5,i-5,i-5),R:(i)=>(i<6)&&_k_.k.F(i,0,0)||_k_.k.F(5,i-5,i-5),g:(i)=>(i<6)&&_k_.k.f(0,i,0)||_k_.k.f(i-5,5,i-5),G:(i)=>_k_.k.RGB(0,i*3,0),b:(i)=>(i<6)&&_k_.k.f(0,0,i)||_k_.k.f(i-5,i-5,5),B:(i)=>(i<6)&&_k_.k.F(0,0,i)||_k_.k.F(i-5,i-5,5),y:(i)=>(i<6)&&_k_.k.f(i,i,0)||_k_.k.f(5,5,i-5),Y:(i)=>(i<6)&&_k_.k.F(i,i,0)||_k_.k.F(5,5,i-5),m:(i)=>(i<6)&&_k_.k.f(i,0,i)||_k_.k.f(5,i-5,5),M:(i)=>(i<6)&&_k_.k.F(i,0,i)||_k_.k.F(5,i-5,5),c:(i)=>(i<6)&&_k_.k.f(0,i,i)||_k_.k.f(i-5,5,5),C:(i)=>(i<6)&&_k_.k.F(0,i,i)||_k_.k.F(i-5,5,5),w:(i)=>'\x1b[38;5;'+(232+(i-1)*3)+'m',W:(i)=>'\x1b[48;5;'+(232+(i-1)*1)+'m',wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, rpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s+=c} return s}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}};_k_.b2=_k_.k.F256(_k_.k.b(2));_k_.b3=_k_.k.F256(_k_.k.b(3));_k_.b4=_k_.k.F256(_k_.k.b(4));_k_.b6=_k_.k.F256(_k_.k.b(6));_k_.b7=_k_.k.F256(_k_.k.b(7));_k_.y8=_k_.k.F256(_k_.k.y(8));_k_.w2=_k_.k.F256(_k_.k.w(2));_k_.w3=_k_.k.F256(_k_.k.w(3));_k_.w4=_k_.k.F256(_k_.k.w(4));_k_.w5=_k_.k.F256(_k_.k.w(5))

var profile

import inspector from "inspector"

import klor from "./klor.js"


profile = (function ()
{
    function profile ()
    {}

    profile["hrtime"] = {}
    profile["post"] = async function (session, method, params)
    {
        return new Promise(function (resolve, reject)
        {
            return session.post(method,params,function (err, res)
            {
                if (err)
                {
                    return reject(err)
                }
                else
                {
                    return resolve(res)
                }
            })
        })
    }

    profile["cpuStart"] = async function (interval = 200)
    {
        var session

        session = new inspector.Session()
        session.connect()
        await profile.post(session,'Profiler.enable')
        await profile.post(session,'Profiler.setSamplingInterval',{interval:interval})
        await profile.post(session,'Profiler.start')
        return session
    }

    profile["cpuStop"] = async function (session)
    {
        var res

        res = await profile.post(session,'Profiler.stop')
        await profile.post(session,'Profiler.disable')
        session.disconnect()
        return res.profile
    }

    profile["shortPath"] = function (url)
    {
        var cwd, file

        file = url.replace(/^file:\/\//,'')
        cwd = process.cwd() + '/'
        if (file.startsWith(cwd))
        {
            file = file.slice(cwd.length)
        }
        return file
    }

    profile["summary"] = function (data)
    {
        var c, cf, ck, cms, d, deltas, funcs, i, id, incl, inclusive, key, keys, lastTime, list, n, nodes, onPath, parents, row, rows, samples, self, total, us, visit, _53_33_, _64_33_

        nodes = {}
        keys = {}
        funcs = {}
        parents = {}
        var list1 = _k_.list(data.nodes)
        for (var _a_ = 0; _a_ < list1.length; _a_++)
        {
            n = list1[_a_]
            cf = n.callFrame
            nodes[n.id] = n
            keys[n.id] = [cf.functionName,cf.url,cf.lineNumber].join(':')
            funcs[keys[n.id]] = cf.functionName || '(anonymous)'
            var list2 = _k_.list((((_53_33_=n.children) != null ? _53_33_ : [])))
            for (var _b_ = 0; _b_ < list2.length; _b_++)
            {
                c = list2[_b_]
                parents[c] = n.id
            }
        }
        samples = data.samples
        deltas = data.timeDeltas
        lastTime = data.startTime
        var list3 = _k_.list(deltas)
        for (var _c_ = 0; _c_ < list3.length; _c_++)
        {
            d = list3[_c_]
            lastTime += d
        }
        self = {}
        var list4 = _k_.list(samples)
        for (i = 0; i < list4.length; i++)
        {
            id = list4[i]
            us = data.endTime - lastTime
            if (i + 1 < samples.length)
            {
                us = deltas[i + 1]
            }
            self[id] = (((_64_33_=self[id]) != null ? _64_33_ : 0)) + us
        }
        rows = {}
        total = 0
        for (id in self)
        {
            us = self[id]
            cf = nodes[id].callFrame
            key = keys[id]
            if (!rows[key])
            {
                rows[key] = {func:funcs[key],file:profile.shortPath(cf.url),line:cf.lineNumber + 1,ms:0,total:0,callers:{}}
            }
            rows[key].ms += us / 1000
            total += us / 1000
        }
        incl = {}
        inclusive = function (nid)
        {
            var acc, kid, _79_28_, _80_44_

            if ((incl[nid] != null))
            {
                return incl[nid]
            }
            acc = ((_79_28_=self[nid]) != null ? _79_28_ : 0)
            var list5 = _k_.list((((_80_44_=nodes[nid].children) != null ? _80_44_ : [])))
            for (var _e_ = 0; _e_ < list5.length; _e_++)
            {
                kid = list5[_e_]
                acc += inclusive(kid)
            }
            return incl[nid] = acc
        }
        onPath = {}
        visit = function (nid)
        {
            var kid, pkey, vkey, vms, _91_73_, _92_41_, _93_44_

            vkey = keys[nid]
            if (!onPath[vkey] && rows[vkey])
            {
                vms = inclusive(nid) / 1000
                rows[vkey].total += vms
                if ((parents[nid] != null))
                {
                    pkey = keys[parents[nid]]
                    rows[vkey].callers[pkey] = (((_91_73_=rows[vkey].callers[pkey]) != null ? _91_73_ : 0)) + vms
                }
            }
            onPath[vkey] = (((_92_41_=onPath[vkey]) != null ? _92_41_ : 0)) + 1
            var list5 = _k_.list((((_93_44_=nodes[nid].children) != null ? _93_44_ : [])))
            for (var _f_ = 0; _f_ < list5.length; _f_++)
            {
                kid = list5[_f_]
                visit(kid)
            }
            return onPath[vkey] -= 1
        }
        visit(data.nodes[0].id)
        for (key in rows)
        {
            row = rows[key]
            row.caller = ''
            row.callerMs = 0
            for (ck in row.callers)
            {
                cms = row.callers[ck]
                if (cms > row.callerMs)
                {
                    row.caller = funcs[ck]
                    row.callerMs = cms
                }
            }
            delete row.callers
        }
        list = Object.values(rows)
        list.sort(function (a, b)
        {
            return b.ms - a.ms
        })
        var list5 = _k_.list(list)
        for (var _10_ = 0; _10_ < list5.length; _10_++)
        {
            row = list5[_10_]
            row.pct = (total > 0 ? Math.round(row.ms / total * 100) : 0)
        }
        return list
    }

    profile["report"] = function (data, top = 15)
    {
        var l, lines, row, rows, sum

        rows = profile.summary(data)
        sum = 0
        var list = _k_.list(rows)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            row = list[_a_]
            sum += row.ms
        }
        rows.sort(function (a, b)
        {
            return (b.total - a.total) || (b.ms - a.ms)
        })
        lines = [{self:this.msText(sum),total:this.msText(sum),file:this.fileText(),func:this.funcText(),caller:this.callText()}]
        var list1 = _k_.list(rows.slice(0, typeof top === 'number' ? top : -1))
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            row = list1[_b_]
            lines.push({total:this.msText(row.total),self:this.msText(row.ms),file:this.fileText(row),func:this.funcText(row),caller:this.callText(row)})
        }
        console.log(_k_.w3(`${'total'}   ${'self'}  ${this.fileText({file:'file'})}  ${this.funcText({name:'function'})}  ${this.callText({caller:'caller'})}`))
        var list2 = _k_.list(lines)
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            l = list2[_c_]
            console.log(`${l.total}  ${l.self}  ${l.file}  ${l.func}  ${l.caller}`)
        }
    }

    profile["funcText"] = function (row)
    {
        var n, s

        s = ''
        if (n = (row != null ? row.func : undefined))
        {
            s += this.iconText(n)
        }
        s = _k_.rpad(30,s)
        if (!row)
        {
            return s
        }
        if (s[1] === ' ')
        {
            s = _k_.w3(s)
        }
        else
        {
            if (row.file.endsWith('.js'))
            {
                s = _k_.y8(s)
            }
            else
            {
                s = _k_.w5(s)
            }
        }
        return s
    }

    profile["callText"] = function (row)
    {
        var c, s

        s = ''
        if (c = (row != null ? row.caller : undefined))
        {
            s += this.iconText(c)
        }
        if (s.length === 1)
        {
            s = _k_.w3(s)
        }
        else
        {
            s = _k_.y8(s)
        }
        return s
    }

    profile["iconText"] = function (txt)
    {
        txt = txt.replace('(root)','')
        txt = txt.replace('(idle)','⏱')
        txt = txt.replace('(program)','⦿')
        txt = txt.replace('(anonymous)','➜')
        return txt = txt.replace('(garbage collector)','')
    }

    profile["fileText"] = function (row)
    {
        var f, fn, isJs, num, p, pths, s, _178_43_

        s = ''
        if (f = (row != null ? row.file : undefined))
        {
            var list = ['js/','node:internal/']
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                p = list[_a_]
                if (f.startsWith(p))
                {
                    f = f.slice(p.length)
                }
            }
            if (f === 'node:buffer')
            {
                f = 'node/buffer'
            }
            isJs = f.endsWith('.js')
            s += f
            if ((row.line != null) && isJs)
            {
                s += `:${row.line}`
            }
        }
        s = _k_.rpad(35,s)
        if (_k_.in(':',s))
        {
            ;[s,num] = s.split(':')
        }
        pths = s.split('/')
        fn = pths.slice(-1)[0]
        if (!isJs)
        {
            fn = _k_.w4(fn)
        }
        pths = pths.slice(0, -1).map(function (p)
        {
            return (isJs ? _k_.b6(p) : _k_.w4(p))
        }).concat([fn])
        s = pths.join(_k_.b3('/'))
        if ((num != null))
        {
            s += _k_.w2(':') + _k_.w3(num)
        }
        return s
    }

    profile["msText"] = function (ms)
    {
        var splt, text

        text = ms.toFixed(1)
        if (ms >= 100)
        {
            text = `${Math.round(ms)}`
        }
        splt = text.split('.')
        if (splt.length === 1)
        {
            splt.push(' ')
        }
        splt[0] = splt[0].padStart(3)
        return _k_.b7(splt[0]) + _k_.b2('.') + _k_.b4(splt[1])
    }

    profile["start"] = async function (id)
    {
        return profile.hrtime[id] = performance.now()
    }

    profile["end"] = async function (id, threshold = 0)
    {
        var b, f, t, u, v

        t = performance.now()
        b = t - profile.hrtime[id]
        f = 0.001
        var list = ['s','ms','μs']
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            u = list[_a_]
            if (u === 'μs' || b * f > 1)
            {
                v = b * f
                v < 1 ? f = v.toFixed(2) : f = v.toFixed(0)
                if (b >= threshold)
                {
                    console.log(id + ' ' + f + ' ' + u)
                }
                return b
            }
            f *= 1000
        }
    }

    return profile
})()

export default profile;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicHJvZmlsZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9reGsvcHJvZmlsZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ0ksZ0JBQUE7O09BQ0UsV0FBQTs7O0FBRUwsV0FBRDs7Ozs7SUFFSSxTQUFDO0lBRUQsU0FBQyx5QkFBTSxTQUFRLFFBQU87O21CQUVkLGtCQUFTLFNBQVE7O21CQUNqQixRQUFRLEtBQUssT0FBTyxpQkFBUSxLQUFJOztvQkFDekI7OzJCQUNDLE9BQU87Ozs7MkJBRVAsUUFBUTs7Ozs7O0lBRXhCLFNBQUMsNkJBQVUsV0FBUzs7OztRQUVoQixjQUFjLFVBQVU7UUFDeEIsUUFBUTtjQUNOLFFBQVEsS0FBSyxRQUFRO2NBQ3JCLFFBQVEsS0FBSyxRQUFRLGdDQUFnQyxTQUFTO2NBQzlELFFBQVEsS0FBSyxRQUFRO2VBQ3ZCOzs7SUFFSixTQUFDLDRCQUFTOzs7O1FBRU4sWUFBUSxRQUFRLEtBQUssUUFBUTtjQUMzQixRQUFRLEtBQUssUUFBUTtRQUN2QixRQUFRO2VBQ1IsSUFBSTs7O0lBRVIsU0FBQyx3QkFBVzs7OztRQUVSLE9BQU8sSUFBSSxRQUFRLGFBQWM7UUFDakMsTUFBTyxRQUFRLFFBQVE7WUFDcEIsS0FBSyxXQUFXOztZQUNmLE9BQU8sV0FBSyxJQUFJOztlQUNwQjs7O0lBRUosU0FBQyxzQkFBUzs7OztRQUVOO1FBQ0E7UUFDQTtRQUNBOzZCQUNTLEtBQUs7OztZQUFWO1lBQ0EsS0FBSyxFQUFFO1lBQ1AsTUFBTSxFQUFFLE1BQU07WUFDZCxLQUFLLEVBQUUsT0FBUSxHQUFHLGFBQWEsR0FBRyxJQUFJLEdBQUcsWUFBWSxLQUFLO1lBQzFELE1BQU0sS0FBSyxFQUFFLE9BQU8sR0FBRyxnQkFBZ0I7NENBQzdCLEVBQUU7OztnQkFBUjtnQkFBeUIsUUFBUSxLQUFLLEVBQUU7OztRQUVoRCxVQUFVLEtBQUs7UUFDZixTQUFVLEtBQUs7UUFDZixXQUFXLEtBQUs7NkJBQ1A7OztZQUFMO1lBQWMsWUFBWTs7UUFFOUI7NkJBQ1k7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
//# sourceURL=../../kode/kxk/profile.kode
