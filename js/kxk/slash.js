var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

import os from "./os.js"

class Slash
{
    static sep = '/'

    static logErrors = true

    static path (p)
    {
        var arr, tilde

        if (arguments.length > 1)
        {
            arr = Array.from(arguments)
            arr = arr.filter(function (c)
            {
                return !_k_.empty(c)
            })
            p = arr.join('/')
        }
        if (_k_.empty(p))
        {
            return ''
        }
        if (p.startsWith('~/'))
        {
            p = Slash.untilde(p)
            tilde = true
        }
        p = Slash.unenv(p)
        p = Slash.normalize(p)
        if (!p)
        {
            console.log('slash.path -- no pee?',p)
            return p
        }
        if (tilde)
        {
            p = Slash.tilde(p)
        }
        return p
    }

    static normalize (path)
    {
        var c, comp, i, p, prun

        if (!(_k_.isStr(path)))
        {
            return ''
        }
        if (_k_.empty(path))
        {
            return ''
        }
        path = path.replaceAll('\\','/')
        comp = path.split('/')
        prun = []
        for (i in comp)
        {
            c = comp[i]
            if (!_k_.empty(prun) && c === '.')
            {
                continue
            }
            if (_k_.empty(c) && (0 < i && i < comp.length - 1))
            {
                continue
            }
            if (c === '..')
            {
                if (!_k_.empty(prun))
                {
                    if (prun.slice(-1)[0] === '.')
                    {
                        prun.pop()
                    }
                    else if (prun.slice(-1)[0] !== '..')
                    {
                        prun.pop()
                        continue
                    }
                }
            }
            prun.push(c)
        }
        p = prun.join('/')
        if (p.endsWith(':.') && p.length === 3)
        {
            p = p.slice(0, 2)
        }
        if (p.endsWith(':') && p.length === 2)
        {
            p = p + '/'
        }
        return p
    }

    static unslash (p)
    {
        var reg

        p = Slash.path(p)
        if (Slash.win())
        {
            if (p.length >= 3 && (p[0] === '/' && '/' === p[2]))
            {
                p = p[1] + ':' + p.slice(2)
            }
            reg = new RegExp("/",'g')
            p = p.replace(reg,'\\')
            if (p[1] === ':')
            {
                p = p[0].toUpperCase() + p.slice(1)
            }
        }
        return p
    }

    static relative (rel, to)
    {
        var dd, r, rc, tc

        to = Slash.path(to)
        if (_k_.empty(rel))
        {
            return to
        }
        rel = Slash.path(rel)
        if (to === rel)
        {
            return '.'
        }
        if (rel.startsWith(to))
        {
            r = rel.slice(to.length)
            if (r[0] === Slash.sep)
            {
                r = r.slice(1)
            }
            return r
        }
        rc = Slash.split(rel)
        tc = Slash.split(to)
        dd = ''
        while (rc[0] === tc[0])
        {
            rc.shift()
            tc.shift()
        }
        if (!_k_.empty(dd))
        {
            return dd + rc.join('/')
        }
        while (!_k_.empty(tc))
        {
            tc.shift()
            dd += '../'
        }
        if (!_k_.empty(dd))
        {
            return dd + rc.join('/')
        }
        return rel
    }

    static absolute (p, cwd)
    {
        if (_k_.empty(p))
        {
            return ''
        }
        if (p.startsWith('~/'))
        {
            p = Slash.untilde(p)
        }
        p = Slash.unenv(p)
        if (Slash.isRelative(p) && !_k_.empty(cwd))
        {
            p = cwd + '/' + p
        }
        p = Slash.normalize(p)
        return p
    }

    static split (p)
    {
        return Slash.path(p).split('/').filter(function (e)
        {
            return e.length
        })
    }

    static contains (p, d)
    {
        return _k_.in(d,Slash.split(p))
    }

    static splitDrive (p)
    {
        var parsed

        p = Slash.path(p)
        parsed = Slash.parse(p)
        if (parsed.dir.length > 1)
        {
            if (parsed.dir[1] === ':')
            {
                return [p.slice(2),parsed.dir[0]]
            }
        }
        else if (parsed.file.length === 2)
        {
            if (parsed.file[1] === ':')
            {
                return ['/',parsed.file[0]]
            }
        }
        return [Slash.path(p),'']
    }

    static removeDrive (p)
    {
        return Slash.splitDrive(p)[0]
    }

    static isRoot (p)
    {
        return Slash.removeDrive(p) === '/'
    }

    static splitFileLine (p)
    {
        var c, clmn, d, f, l, line, split

        ;[f,d] = Slash.splitDrive(p)
        split = String(f).split(':')
        if (split.length > 1)
        {
            line = parseInt(split[1])
        }
        if (split.length > 2)
        {
            clmn = parseInt(split[2])
        }
        l = c = 0
        if (Number.isInteger(line))
        {
            l = line
        }
        if (Number.isInteger(clmn))
        {
            c = clmn
        }
        if (d !== '')
        {
            d = d + ':'
        }
        return [d + split[0],Math.max(l,1),Math.max(c,0)]
    }

    static hasFilePos (p)
    {
        var ps

        ps = Slash.splitFilePos(p)
        return ps[1][0] !== 0 || ps[1][1] !== 0
    }

    static sameFilePos (a, b)
    {
        var as, bs

        as = Slash.splitFilePos(a)
        bs = Slash.splitFilePos(b)
        return as[0] === bs[0] && as[1][1] === bs[1][1] && as[1][0] === bs[1][0]
    }

    static sameFileLine (a, b)
    {
        var as, bs

        as = Slash.splitFilePos(a)
        bs = Slash.splitFilePos(b)
        return as[0] === bs[0] && as[1][1] === bs[1][1]
    }

    static removeFilePos (p)
    {
        return Slash.splitFilePos(p)[0]
    }

    static splitFilePos (p)
    {
        var c, f, l

        ;[f,l,c] = Slash.splitFileLine(p)
        return [f,[c,l - 1]]
    }

    static removeLinePos (p)
    {
        return Slash.splitFileLine(p)[0]
    }

    static removeColumn (p)
    {
        var f, l

        ;[f,l] = Slash.splitFileLine(p)
        if (l > 1)
        {
            return f + ':' + l
        }
        else
        {
            return f
        }
    }

    static ext (p)
    {
        return Slash.parse(p).ext
    }

    static removeExt (p)
    {
        var d

        d = Slash.parse(p)
        return Slash.path(d.dir,d.name)
    }

    static splitExt (p)
    {
        return [Slash.removeExt(p),Slash.ext(p)]
    }

    static swapExt (p, ext)
    {
        return Slash.removeExt(p) + (ext.startsWith('.') && ext || `.${ext}`)
    }

    static joinFilePos (file, pos)
    {
        file = Slash.removeLinePos(file)
        if (!(pos != null) || !(pos[0] != null) || (pos[0] === pos[1] && pos[1] === 0))
        {
            return file
        }
        else if (pos[0])
        {
            return file + `:${pos[1] + 1}:${pos[0]}`
        }
        else
        {
            return file + `:${pos[1] + 1}`
        }
    }

    static joinFileLine (file, line, col)
    {
        file = Slash.removeLinePos(file)
        if (!line)
        {
            return file
        }
        if (!col)
        {
            return `${file}:${line}`
        }
        return `${file}:${line}:${col}`
    }

    static pathlist (p)
    {
        var comp, list

        if (!(p != null ? p.length : undefined))
        {
            Slash.error("Slash.pathlist -- no path?")
            return []
        }
        p = Slash.path(p)
        if (p.length > 1 && p[p.length - 1] === '/' && p[p.length - 2] !== ':')
        {
            p = p.slice(0, p.length - 1)
        }
        else if (p === '/')
        {
            return ['/']
        }
        list = [p]
        comp = p.split(Slash.sep)
        while (comp.length > 1)
        {
            comp.pop()
            if (comp.length === 1 && comp[0] === '')
            {
                list.unshift(Slash.sep)
            }
            else
            {
                list.unshift(comp.join(Slash.sep))
            }
        }
        return list
    }

    static dir (p)
    {
        return Slash.parse(p).dir
    }

    static file (p)
    {
        return Slash.parse(p).file
    }

    static name (p)
    {
        return Slash.parse(p).name
    }

    static isAbsolute (p)
    {
        return _k_.in((p != null ? p[0] : undefined),[Slash.sep,'~'])
    }

    static isRelative (p)
    {
        return !Slash.isAbsolute(p)
    }

    static parse (p)
    {
        var components, dir, dots, ext, file, name

        p = Slash.path(p)
        if (p.endsWith(Slash.sep))
        {
            p = p.slice(0, -1)
        }
        if (p === '~')
        {
            components = Slash.untilde(p).split(Slash.sep)
        }
        else
        {
            components = p.split(Slash.sep)
        }
        file = components.slice(-1)[0]
        dots = file.split('.')
        ext = ((dots.length > 1 && dots.slice(-1)[0].length) ? dots.pop() : '')
        name = dots.join('.')
        dir = components.slice(0, -1).join('/')
        if (Slash.isAbsolute(p) && _k_.empty(dir))
        {
            dir = Slash.sep
        }
        return {path:p,dir:dir,file:file,name:name,ext:ext}
    }

    static home ()
    {
        var _247_35_

        return ((_247_35_=globalThis.homeDir) != null ? _247_35_ : process.env.HOME)
    }

    static user ()
    {
        var _248_35_

        return ((_248_35_=globalThis.useName) != null ? _248_35_ : process.env.USER)
    }

    static tmpdir ()
    {
        var dir, env, _252_38_

        if (globalThis.tmpDir)
        {
            return globalThis.tmpDir
        }
        env = ((_252_38_=(globalThis.process != null ? globalThis.process.env : undefined)) != null ? _252_38_ : {})
        dir = env.TMPDIR || env.TEMP || env.TMP || ((Slash.win() ? 'C:/Windows/Temp' : '/tmp'))
        return Slash.path(dir).replace(/(.)\/+$/,'$1')
    }

    static tmpfile (ext)
    {
        return Slash.path(Slash.tmpdir(),`${Date.now()}${Math.random()}` + (ext && `.${ext}` || ''))
    }

    static tmpsib (p)
    {
        return Slash.path(Slash.dir(p),`.${Slash.file(p)}.${Date.now()}${Math.random()}`)
    }

    static tilde (p)
    {
        return (p != null ? p.replace(Slash.home(),'~') : undefined)
    }

    static untilde (p)
    {
        return (p != null ? p.replace(/^\~/,Slash.home()) : undefined)
    }

    static unenv (p)
    {
        var i, k, v

        i = p.indexOf('$',0)
        while (i >= 0)
        {
            for (k in process.env)
            {
                v = process.env[k]
                if (k === p.slice(i + 1,i + 1 + k.length))
                {
                    p = p.slice(0,i) + v + p.slice(i + k.length + 1)
                    break
                }
            }
            i = p.indexOf('$',i + 1)
        }
        return p
    }

    static fileUrl (p)
    {
        return `file:///${Slash.encode(p)}`
    }

    static samePath (a, b)
    {
        return Slash.path(a) === Slash.path(b)
    }

    static escape (p)
    {
        return p.replace(/([\`\"])/g,'\\$1')
    }

    static encode (p)
    {
        p = encodeURI(p)
        p = p.replace(/\#/g,"%23")
        p = p.replace(/\&/g,"%26")
        return p = p.replace(/\'/g,"%27")
    }

    static sanitize (p)
    {
        while (_k_.in(p[0],'\n\r\t'))
        {
            p = p.slice(1)
        }
        while (_k_.in(p.slice(-1)[0],'\n\r\t'))
        {
            p = p.slice(0, -1)
        }
        return p
    }

    static textext = null

    static textbase = {profile:1,license:1,'.gitignore':1,'.npmignore':1}

    static reg = new RegExp("\\\\",'g')

    static win ()
    {
        return Slash.sep === '\\'
    }

    static error (msg)
    {
        if (this.logErrors)
        {
            console.error(msg)
        }
        return ''
    }
}

export default Slash;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2xhc2guanMiLCJzb3VyY2VzIjpbIi4uLy4uL2tvZGUva3hrL3NsYXNoLmtvZGUiXSwibWFwcGluZ3MiOiI7O09BQ00sU0FBQTs7QUFFTixNQUFNOztJQUVGLE9BQUMsTUFBSzs7SUFFTixPQUFDLFlBQVc7O0lBRVosT0FBQyxNQUFNOzs7O1lBRUEsVUFBVSxTQUFTOztZQUNsQixNQUFNLE1BQU0sS0FBSztZQUNqQixNQUFNLElBQUksaUJBQVE7O2tDQUFZOztZQUM5QixJQUFJLElBQUksS0FBSzs7c0JBRUg7O21CQUFaOztZQUVDLEVBQUUsV0FBVzs7WUFDWixJQUFJLE1BQU0sUUFBUTtZQUNsQixRQUFROztRQUNaLElBQUksTUFBTSxNQUFNO1FBQ2hCLElBQUksTUFBTSxVQUFVO2FBRWI7O1lBQ0gsWUFBSSx3QkFBd0I7bUJBQzFCOztZQUVlOztZQUFyQixJQUFJLE1BQU0sTUFBTTs7ZUFDaEI7OztJQUVKLE9BQUMsV0FBVzs7OztjQUVZLFVBQVI7O21CQUFWOztzQkFDWTs7bUJBQVo7O1FBRUYsT0FBTyxLQUFLLFdBQVcsS0FBSztRQUU1QixPQUFPLEtBQUssTUFBTTtRQUVsQjthQUNJLEtBQU87O1lBQUwsSUFBSzsyQkFDVyxTQUFTLE1BQUs7O2dCQUFoQzs7MEJBQ2tCLE9BQU0sSUFBSSxLQUFBLElBQUksS0FBSyxTQUFPOztnQkFBNUM7O2dCQUNHLE1BQUs7OytCQUNLOzt3QkFDRixzQkFBWTs7d0JBQ1gsS0FBSzs7NkJBQ0Qsc0JBQVk7O3dCQUNoQixLQUFLO3dCQUNMOzs7O1lBQ1osS0FBSyxLQUFLOztRQUVkLElBQUksS0FBSyxLQUFLO1lBQ0MsRUFBRSxTQUFTLFNBQVUsRUFBRSxXQUFVOztZQUFoRCxJQUFJOztZQUNXLEVBQUUsU0FBUyxRQUFVLEVBQUUsV0FBVTs7WUFBaEQsSUFBSSxJQUFJOztlQUNSOzs7SUFFSixPQUFDLFNBQVM7Ozs7UUFFTixJQUFJLE1BQU0sS0FBSztZQUVaLE1BQU07O2dCQUVGLEVBQUUsVUFBVSxNQUFNLEVBQUUsT0FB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
