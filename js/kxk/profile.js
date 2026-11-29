var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var profile

import inspector from "inspector"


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
        var c, cf, ck, cms, d, deltas, i, id, incl, inclusive, key, keys, lastTime, list, n, names, nodes, onPath, parents, row, rows, samples, self, total, us, visit, _52_33_, _63_33_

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
            var list2 = _k_.list((((_52_33_=n.children) != null ? _52_33_ : [])))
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
            self[id] = (((_63_33_=self[id]) != null ? _63_33_ : 0)) + us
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
            var acc, kid, _78_28_, _79_44_

            if ((incl[nid] != null))
            {
                return incl[nid]
            }
            acc = ((_78_28_=self[nid]) != null ? _78_28_ : 0)
            var list5 = _k_.list((((_79_44_=nodes[nid].children) != null ? _79_44_ : [])))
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
            var kid, pkey, vkey, vms, _90_73_, _91_41_, _92_44_

            vkey = keys[nid]
            if (!onPath[vkey] && rows[vkey])
            {
                vms = inclusive(nid) / 1000
                rows[vkey].total += vms
                if ((parents[nid] != null))
                {
                    pkey = keys[parents[nid]]
                    rows[vkey].callers[pkey] = (((_90_73_=rows[vkey].callers[pkey]) != null ? _90_73_ : 0)) + vms
                }
            }
            onPath[vkey] = (((_91_41_=onPath[vkey]) != null ? _91_41_ : 0)) + 1
            var list5 = _k_.list((((_92_44_=nodes[nid].children) != null ? _92_44_ : [])))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicHJvZmlsZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9reGsvcHJvZmlsZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ0ksZ0JBQUE7OztBQUVILFdBQUQ7Ozs7O0lBRUksU0FBQztJQUVELFNBQUMseUJBQU0sU0FBUSxRQUFPOzttQkFFZCxrQkFBUyxTQUFROzttQkFDakIsUUFBUSxLQUFLLE9BQU8saUJBQVEsS0FBSTs7b0JBQ3pCOzsyQkFDQyxPQUFPOzs7OzJCQUVQLFFBQVE7Ozs7OztJQUV4QixTQUFDLDZCQUFVLFdBQVM7Ozs7UUFFaEIsY0FBYyxVQUFVO1FBQ3hCLFFBQVE7Y0FDTixRQUFRLEtBQUssUUFBUTtjQUNyQixRQUFRLEtBQUssUUFBUSxnQ0FBZ0MsU0FBUztjQUM5RCxRQUFRLEtBQUssUUFBUTtlQUN2Qjs7O0lBRUosU0FBQyw0QkFBUzs7OztRQUVOLFlBQVEsUUFBUSxLQUFLLFFBQVE7Y0FDM0IsUUFBUSxLQUFLLFFBQVE7UUFDdkIsUUFBUTtlQUNSLElBQUk7OztJQUVSLFNBQUMsd0JBQVc7Ozs7UUFFUixPQUFPLElBQUksUUFBUSxhQUFjO1FBQ2pDLE1BQU8sUUFBUSxRQUFRO1lBQ3BCLEtBQUssV0FBVzs7WUFDZixPQUFPLFdBQUssSUFBSTs7ZUFDcEI7OztJQUVKLFNBQUMsc0JBQVM7Ozs7UUFFTjtRQUNBO1FBQ0E7UUFDQTs2QkFDUyxLQUFLOzs7WUFBVjtZQUNBLEtBQUssRUFBRTtZQUNQLE1BQU0sRUFBRSxNQUFNO1lBQ2QsS0FBSyxFQUFFLE9BQVEsR0FBRyxhQUFhLEdBQUcsSUFBSSxHQUFHLFlBQVksS0FBSztZQUMxRCxNQUFNLEtBQUssRUFBRSxPQUFPLEdBQUcsZ0JBQWdCOzRDQUM3QixFQUFFOzs7Z0JBQVI7Z0JBQXlCLFFBQVEsS0FBSyxFQUFFOzs7UUFFaEQsVUFBVSxLQUFLO1FBQ2YsU0FBVSxLQUFLO1FBQ2YsV0FBVyxLQUFLOzZCQUNQOzs7WUFBTDtZQUFjLFlBQVk7O1FBRTlCOzZCQUNZO2FBQUw7O1lBQUg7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
//# sourceURL=../../kode/kxk/profile.kode
