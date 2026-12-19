var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var Clip

import slash from "./slash.js"

import fs from "fs"

import child_process from "child_process"


Clip = (function ()
{
    function Clip ()
    {}

    Clip["text"] = ''
    Clip["tool"] = undefined
    Clip["has"] = function (cmd)
    {
        var dir, _16_37_

        if (_k_.empty(cmd))
        {
            return false
        }
        var list = _k_.list((((_16_37_=process.env.PATH) != null ? _16_37_ : '')).split(':'))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            dir = list[_a_]
            if (fs.existsSync(slash.path(dir,cmd)))
            {
                return true
            }
        }
        return false
    }

    Clip["detect"] = function ()
    {
        if (!_k_.empty(Clip.tool))
        {
            return Clip.tool
        }
        if (process.platform === 'darwin' && Clip.has('pbcopy') && Clip.has('pbpaste'))
        {
            Clip.tool = 'pb'
        }
        else if (process.env.WAYLAND_DISPLAY && Clip.has('wl-copy') && Clip.has('wl-paste'))
        {
            Clip.tool = 'wl'
        }
        else if (Clip.has('xsel'))
        {
            Clip.tool = 'xsel'
        }
        else if (Clip.has('xclip'))
        {
            Clip.tool = 'xclip'
        }
        else
        {
            Clip.tool = 'none'
        }
        return Clip.tool
    }

    Clip["env"] = function ()
    {
        var env, _41_21_

        env = Object.assign({},process.env)
        env.LC_CTYPE = ((_41_21_=env.LC_CTYPE) != null ? _41_21_ : 'en_US.UTF-8')
        return env
    }

    Clip["write"] = function (text)
    {
        var args, cmd, proc, tool

        tool = Clip.detect()
        if (tool === 'pb')
        {
            cmd = 'pbcopy'
            args = []
        }
        else if (tool === 'wl')
        {
            cmd = 'wl-copy'
            args = []
        }
        else if (tool === 'xsel')
        {
            cmd = 'xsel'
            args = ['-i','--clipboard']
        }
        else if (tool === 'xclip')
        {
            cmd = 'xclip'
            args = ['-selection','clipboard']
        }
        else
        {
            console.error('clip.copy -- no clipboard tool found (tried pbcopy, wl-copy, xsel, xclip)')
            return
        }
        proc = child_process.spawn(cmd,args,{stdio:['pipe','ignore','ignore'],env:Clip.env()})
        proc.on('error',function (err)
        {
            console.error(`clip.copy -- ${cmd}: ${err}`)
        })
        proc.stdin.on('error',function (err)
        {
            console.error(`clip.copy -- ${cmd}: ${err}`)
        })
        proc.stdin.write(text)
        return proc.stdin.end()
    }

    Clip["read"] = function ()
    {
        var args, cmd, tool

        tool = Clip.detect()
        if (tool === 'pb')
        {
            cmd = 'pbpaste'
            args = []
        }
        else if (tool === 'wl')
        {
            cmd = 'wl-paste'
            args = ['--no-newline']
        }
        else if (tool === 'xsel')
        {
            cmd = 'xsel'
            args = ['-o','--clipboard']
        }
        else if (tool === 'xclip')
        {
            cmd = 'xclip'
            args = ['-o','-selection','clipboard']
        }
        else
        {
            console.error('clip.paste -- no clipboard tool found (tried pbpaste, wl-paste, xsel, xclip)')
            return ''
        }
        try
        {
            return child_process.execSync([cmd].concat(args).join(' '),{env:Clip.env()}).toString('utf8')
        }
        catch (err)
        {
            if (err.status === null)
            {
                console.error(`clip.paste -- ${cmd}: ${err}`)
            }
            return ''
        }
    }

    Clip["copy"] = function (text)
    {
        if (_k_.empty(text))
        {
            return
        }
        if (text === '\n')
        {
            return
        }
        Clip.text = text
        return Clip.write(text)
    }

    Clip["paste"] = function ()
    {
        var text

        text = Clip.read()
        if (!_k_.empty(text))
        {
            return text
        }
        return Clip.text
    }

    return Clip
})()

export default Clip;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2xpcC5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9reGsvY2xpcC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ00sWUFBQTs7T0FDRixTQUFBOztPQUNBLG9CQUFBOzs7QUFFSCxRQUFEOzs7OztJQUdJLE1BQUMsU0FBTTtJQUNQLE1BQUMsU0FBTTtJQUVQLE1BQUMsa0JBQUs7Ozs7c0JBRWU7O21CQUFmOzt1Q0FFVSxRQUFRLElBQUksMEJBQU8sS0FBSSxNQUFNOzs7WUFBckM7Z0JBQ1UsR0FBRyxXQUFXLE1BQU0sS0FBSyxJQUFLOzt1QkFBdEM7OztlQUVOOzs7SUFFSixNQUFDOzt1QkFFd0IsS0FBSzs7bUJBQXhCLEtBQUs7O1lBRUosUUFBUSxhQUFZLFlBQWEsS0FBSyxJQUFJLGFBQWMsS0FBSyxJQUFJOztZQUNoRSxLQUFLLE9BQU87O2lCQUNSLFFBQVEsSUFBSSxtQkFBb0IsS0FBSyxJQUFJLGNBQWUsS0FBSyxJQUFJOztZQUNyRSxLQUFLLE9BQU87O2lCQUNSLEtBQUssSUFBSTs7WUFDYixLQUFLLE9BQU87O2lCQUNSLEtBQUssSUFBSTs7WUFDYixLQUFLLE9BQU87Ozs7WUFFWixLQUFLLE9BQU87O2VBRWhCLEtBQUs7OztJQUVULE1BQUM7Ozs7UUFFRyxNQUFNLE9BQU8sVUFBVSxRQUFRO1FBQy9CLElBQUkscUJBQUosSUFBSSw4QkFBWTtlQUNoQjs7O0lBRUosTUFBQyxvQkFBTzs7OztRQUVKLE9BQU8sS0FBSztZQUVULFNBQVE7O1lBQ1AsTUFBTTtZQUNOOztpQkFDSSxTQUFROztZQUNaLE1BQU07WUFDTjs7aUJBQ0ksU0FBUTs7WUFDWixNQUFNO1lBQ04sUUFBUSxLQUFLOztpQkFDVCxTQUFROztZQUNaLE1BQU07WUFDTixRQUFRLGFBQWE7Ozs7WUFFckIsY0FBTTs7O1FBR1YsT0FBTyxjQUFjLE1BQU0sSUFBSSxNQUFNLE9BQU8sT0FBTyxTQUFTLFVBQVUsSUFBSSxLQUFLO1FBRS9FLEtBQUssR0FBRyxrQkFBUzs7WUFBUSw4QkFBc0IsUUFBUTs7UUFFdkQsS0FBSyxNQUFNLEdBQUcsa0JBQVM7O1lBQVEsOEJBQXNCLFFBQVE7O1FBRTdELEtBQUssTUFBTSxNQUFNO2VBQ2pCLEtBQUssTUFBTTs7O0lBRWYsTUFBQzs7OztRQUVHLE9BQU8sS0FBSztZQUVULFNBQVE7O1lBQ1AsTUFBTTtZQUNOOztpQkFDSSxTQUFROztZQUNaLE1BQU07WUFDTixRQUFROztpQkFDSixTQUFROztZQUNaLE1BQU07WUFDTixRQUFRLEtBQUs7O2lCQUNULFNBQVE7O1lBQ1osTUFBTTtZQUNOLFFBQVEsS0FBSyxhQUFhOzs7O1lBRTFCLGNBQU07bUJBQ0o7Ozs7bUJBR0YsY0FBYyxVQUFVLEtBQUssT0FBTyxNQUFNLEtBQUssTUFBTSxJQUFJLEtBQUssUUFBTyxTQUFTOztlQUM1RTs7Z0JBQ3NDLElBQUksV0FBVTs7Z0JBQXRELCtCQUF1QixRQUFROzttQkFDL0I7Ozs7SUFFUixNQUFDLG1CQUFNOztzQkFFUzs7OztZQUNOLFNBQVE7Ozs7UUFFZCxLQUFLLE9BQU87ZUFFWixLQUFLLE1BQU07OztJQUVmLE1BQUM7Ozs7UUFFRyxPQUFPLEtBQUs7dUJBRUk7O21CQUFkOztlQUVGLEtBQUs7OztXQTVHWjs7O2VBOEdNIn0=
