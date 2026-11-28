var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var profile

import inspector from "inspector"


profile = (function ()
{
    function profile ()
    {}

    profile["hrtime"] = {}
    profile["session"] = null
    profile["post"] = async function (method, params)
    {
        return new Promise(function (resolve, reject)
        {
            return profile.session.post(method,params,function (err, res)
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
        profile.session = new inspector.Session()
        profile.session.connect()
        await profile.post('Profiler.enable')
        await profile.post('Profiler.setSamplingInterval',{interval:interval})
        return await profile.post('Profiler.start')
    }

    profile["cpuStop"] = async function ()
    {
        var res

        res = await profile.post('Profiler.stop')
        await profile.post('Profiler.disable')
        profile.session.disconnect()
        profile.session = null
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
        var c, cf, ck, cms, d, deltas, i, id, incl, inclusive, key, keys, lastTime, list, n, names, nodes, onPath, parents, row, rows, samples, self, total, us, visit, _53_33_, _64_33_

        nodes = {}
        keys = {}
        names = {}
        parents = {}
        var list1 = _k_.list(data.nodes)
        for (var _a_ = 0; _a_ < list1.length; _a_++)
        {
            n = list1[_a_]
            cf = n.callFrame
            nodes[n.id] = n
            keys[n.id] = [cf.functionName,cf.url,cf.lineNumber].join(':')
            names[keys[n.id]] = cf.functionName || '(anonymous)'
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
                rows[key] = {name:names[key],file:profile.shortPath(cf.url),line:cf.lineNumber + 1,ms:0,total:0,callers:{}}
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
                    row.caller = names[ck]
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
        var l, lines, nameW, row, rows, sum, where, whereW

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
        lines = [{self:profile.msText(sum),total:profile.msText(sum),name:'(total)',where:'',caller:''}]
        var list1 = _k_.list(rows.slice(0, typeof top === 'number' ? top : -1))
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            row = list1[_b_]
            where = (row.file ? `${row.file}:${row.line}` : '')
            lines.push({self:profile.msText(row.ms),total:profile.msText(row.total),name:row.name,where:where,caller:row.caller})
        }
        nameW = 'function'.length
        whereW = 'location'.length
        var list2 = _k_.list(lines)
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            l = list2[_c_]
            if (l.name.length > nameW)
            {
                nameW = l.name.length
            }
            if (l.where.length > whereW)
            {
                whereW = l.where.length
            }
        }
        console.log(`${'total'.padStart(5)}  ${'self'.padStart(5)}  ${'function'.padEnd(nameW)}  ${'location'.padEnd(whereW)}  caller`)
        var list3 = _k_.list(lines)
        for (var _d_ = 0; _d_ < list3.length; _d_++)
        {
            l = list3[_d_]
            console.log(`${l.total}  ${l.self}  ${l.name.padEnd(nameW)}  ${l.where.padEnd(whereW)}  ${l.caller}`.trimEnd())
        }
    }

    profile["msText"] = function (ms)
    {
        var text

        text = ms.toFixed(1)
        if (ms >= 100)
        {
            text = `${Math.round(ms)}`
        }
        return text.padStart(5)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicHJvZmlsZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9reGsvcHJvZmlsZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ0ksZ0JBQUE7OztBQUVILFdBQUQ7Ozs7O0lBRUksU0FBQztJQUNELFNBQUMsWUFBUztJQUVWLFNBQUMseUJBQU0sUUFBTzs7bUJBRU4sa0JBQVMsU0FBUTs7bUJBQ2pCLFFBQVEsUUFBUSxLQUFLLE9BQU8saUJBQVEsS0FBSTs7b0JBQ2pDOzsyQkFDQyxPQUFPOzs7OzJCQUVQLFFBQVE7Ozs7OztJQUV4QixTQUFDLDZCQUFVLFdBQVM7O1FBRWhCLFFBQVEsY0FBYyxVQUFVO1FBQ2hDLFFBQVEsUUFBUTtjQUNkLFFBQVEsS0FBSztjQUNiLFFBQVEsS0FBSyxnQ0FBZ0MsU0FBUztxQkFDdEQsUUFBUSxLQUFLOzs7SUFFbkIsU0FBQzs7OztRQUVHLFlBQVEsUUFBUSxLQUFLO2NBQ25CLFFBQVEsS0FBSztRQUNmLFFBQVEsUUFBUTtRQUNoQixRQUFRLFVBQVU7ZUFDbEIsSUFBSTs7O0lBRVIsU0FBQyx3QkFBVzs7OztRQUVSLE9BQU8sSUFBSSxRQUFRLGFBQWM7UUFDakMsTUFBTyxRQUFRLFFBQVE7WUFDcEIsS0FBSyxXQUFXOztZQUNmLE9BQU8sV0FBSyxJQUFJOztlQUNwQjs7O0lBRUosU0FBQyxzQkFBUzs7OztRQUVOO1FBQ0E7UUFDQTtRQUNBOzZCQUNTLEtBQUs7OztZQUFWO1lBQ0EsS0FBSyxFQUFFO1lBQ1AsTUFBTSxFQUFFLE1BQU07WUFDZCxLQUFLLEVBQUUsT0FBUSxHQUFHLGFBQWEsR0FBRyxJQUFJLEdBQUcsWUFBWSxLQUFLO1lBQzFELE1BQU0sS0FBSyxFQUFFLE9BQU8sR0FBRyxnQkFBZ0I7NENBQzdCLEVBQUU7OztnQkFBUjtnQkFBeUIsUUFBUSxLQUFLLEVBQUU7OztRQUVoRCxVQUFVLEtBQUs7UUFDZixTQUFVLEtBQUs7UUFDZixXQUFXLEtBQUs7NkJBQ1A7OztZQUFMO1lBQWMsWUFBWTs7UUFFOUI7NkJBQ1k7YUFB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
//# sourceURL=../../kode/kxk/profile.kode
