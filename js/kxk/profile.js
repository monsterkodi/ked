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
        var cf, d, deltas, i, id, key, lastTime, list, n, nodes, row, rows, samples, self, total, us, _56_33_

        nodes = {}
        var list1 = _k_.list(data.nodes)
        for (var _a_ = 0; _a_ < list1.length; _a_++)
        {
            n = list1[_a_]
            nodes[n.id] = n
        }
        samples = data.samples
        deltas = data.timeDeltas
        lastTime = data.startTime
        var list2 = _k_.list(deltas)
        for (var _b_ = 0; _b_ < list2.length; _b_++)
        {
            d = list2[_b_]
            lastTime += d
        }
        self = {}
        var list3 = _k_.list(samples)
        for (i = 0; i < list3.length; i++)
        {
            id = list3[i]
            us = data.endTime - lastTime
            if (i + 1 < samples.length)
            {
                us = deltas[i + 1]
            }
            self[id] = (((_56_33_=self[id]) != null ? _56_33_ : 0)) + us
        }
        rows = {}
        total = 0
        for (id in self)
        {
            us = self[id]
            cf = nodes[id].callFrame
            key = [cf.functionName,cf.url,cf.lineNumber].join(':')
            if (!rows[key])
            {
                rows[key] = {name:(cf.functionName || '(anonymous)'),file:profile.shortPath(cf.url),line:cf.lineNumber + 1,ms:0}
            }
            rows[key].ms += us / 1000
            total += us / 1000
        }
        list = Object.values(rows)
        list.sort(function (a, b)
        {
            return b.ms - a.ms
        })
        var list4 = _k_.list(list)
        for (var _d_ = 0; _d_ < list4.length; _d_++)
        {
            row = list4[_d_]
            row.pct = (total > 0 ? Math.round(row.ms / total * 100) : 0)
        }
        return list
    }

    profile["cpu"] = function (data, top = 15)
    {
        var ms, pct, row, rows, where

        rows = profile.summary(data)
        var list = _k_.list(rows.slice(0, typeof top === 'number' ? top : -1))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            row = list[_a_]
            ms = row.ms.toFixed(1).padStart(8)
            pct = (`${row.pct}%`).padStart(4)
            where = (row.file ? `${row.file}:${row.line}` : '')
            console.log(`${ms}  ${pct}  ${row.name}  ${where}`)
        }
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicHJvZmlsZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9reGsvcHJvZmlsZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ0ksZ0JBQUE7OztBQUVILFdBQUQ7Ozs7O0lBRUksU0FBQztJQUNELFNBQUMsWUFBUztJQUVWLFNBQUMseUJBQU0sUUFBTzs7bUJBRU4sa0JBQVMsU0FBUTs7bUJBQ2pCLFFBQVEsUUFBUSxLQUFLLE9BQU8saUJBQVEsS0FBSTs7b0JBQ2pDOzsyQkFDQyxPQUFPOzs7OzJCQUVQLFFBQVE7Ozs7OztJQUV4QixTQUFDLDZCQUFVLFdBQVM7O1FBRWhCLFFBQVEsY0FBYyxVQUFVO1FBQ2hDLFFBQVEsUUFBUTtjQUNkLFFBQVEsS0FBSztjQUNiLFFBQVEsS0FBSyxnQ0FBZ0MsU0FBUztxQkFDdEQsUUFBUSxLQUFLOzs7SUFFbkIsU0FBQzs7OztRQUVHLFlBQVEsUUFBUSxLQUFLO2NBQ25CLFFBQVEsS0FBSztRQUNmLFFBQVEsUUFBUTtRQUNoQixRQUFRLFVBQVU7ZUFDbEIsSUFBSTs7O0lBRVIsU0FBQyx3QkFBVzs7OztRQUVSLE9BQU8sSUFBSSxRQUFRLGFBQWM7UUFDakMsTUFBTyxRQUFRLFFBQVE7WUFDcEIsS0FBSyxXQUFXOztZQUNmLE9BQU8sV0FBSyxJQUFJOztlQUNwQjs7O0lBRUosU0FBQyxzQkFBUzs7OztRQUVOOzZCQUNTLEtBQUs7OztZQUFWO1lBQWtCLE1BQU0sRUFBRSxNQUFNOztRQUVwQyxVQUFVLEtBQUs7UUFDZixTQUFVLEtBQUs7UUFDZixXQUFXLEtBQUs7NkJBQ1A7OztZQUFMO1lBQWMsWUFBWTs7UUFFOUI7NkJBQ1k7YUFBTDs7WUFBSDtZQUNBLEtBQUssS0FBSyxVQUFVO2dCQUNBLElBQUUsSUFBSSxRQUFROztnQkFBbEMsS0FBSyxPQUFPLElBQUU7O1lBQ2QsS0FBSyxpQkFBTyxLQUFLLHlCQUFNLE1BQUs7O1FBRWhDO1FBQ0EsUUFBUTthQUNKLE1BQVM7O1lBQU4sS0FBTTtZQUNULEtBQU0sTUFBTSxJQUFJO1lBQ2hCLE9BQU8sR0FBRyxhQUFhLEdBQUcsSUFBSSxHQUFHLFlBQVksS0FBSztpQkFDM0MsS0FBSzs7Z0JBQ1IsS0FBSyxRQUFPLE1BQU0sR0FBRyxnQkFBZ0IsZUFBZSxLQUFLLFFBQVEsVUFBVSxHQUFHLEtBQUssS0FBSyxHQUFHLGFBQVcsRUFBRSxHQUFHOztZQUMvRyxLQUFLLEtBQUssTUFBTSxLQUFHO1lBQ25CLFNBQVMsS0FBRzs7UUFFaEIsT0FBTyxPQUFPLE9BQU87UUFDckIsS0FBSyxlQUFNLEdBQUU7O21CQUFNLEVBQUUsS0FBSyxFQUFFOzs2QkFDakI7OztZQUFQO1lBQ0EsSUFBSSxPQUFNLFFBQVEsSUFBSSxLQUFLLE1BQU0sSUFBSSxLQUFHLFFBQU0sT0FBTzs7ZUFDekQ7OztJQUVKLFNBQUMsa0JBQUssTUFBSyxNQUFJOzs7O1FBRVgsT0FBTyxRQUFRLFFBQVE7NEJBQ1osV0FBSyxVQUFJLG1CQUFBOzs7WUFBaEI7WUFDQSxLQUFRLElBQUksR0FBRyxRQUFRLEdBQUcsU0FBUztZQUNuQyxVQUFZLElBQUksUUFBUSxTQUFTO1lBQ2pDLFNBQVEsSUFBSSxVQUFVLElBQUksUUFBUSxJQUFJLFNBQVM7WUFDL0MsZUFBTyxPQUFPLFFBQVEsSUFBSSxTQUFTOzs7O0lBRTNDLFNBQUMsMEJBQU87O2VBRUosUUFBUSxPQUFPLE1BQU0sWUFBWTs7O0lBRXJDLFNBQUMsd0JBQUssSUFBRyxZQUFVOzs7O1FBRWYsSUFBSSxZQUFZO1FBRWhCLElBQUksSUFBRSxRQUFRLE9BQU87UUFDckIsSUFBRTtvQkFDUSxJQUFJLEtBQUs7OztZQUFmO2dCQUNHLE1BQUcsUUFBUSxJQUFFLElBQUU7O2dCQUNkLElBQUksSUFBRTtnQkFDSCxJQUFJLElBQUksSUFBSSxFQUFFLFFBQVEsS0FBTyxJQUFJLEVBQUUsUUFBUTtvQkFDM0MsS0FBSzs7b0JBQVksWUFBSSxLQUFHLE1BQUksSUFBRSxNQUFJOzt1QkFDOUI7O1lBQ1gsS0FBRzs7OztXQS9GZDs7O2VBaUdNIn0=
//# sourceURL=../../kode/kxk/profile.kode
