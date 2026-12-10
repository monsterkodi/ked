var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var novim

import post from "../../../kxk/post.js"
import keyinfo from "../../../kxk/keyinfo.js"
import kseg from "../../../kxk/kseg.js"

import theme from "../../theme/theme.js"

import belt from "../tool/belt.js"
import cmdlinehistory from "../tool/cmdlinehistory.js"

import mode from "../mode.js"


novim = (function ()
{
    novim["operators"] = {'c':'change','d':'delete','y':'yank','>':'indent','<':'deindent','gu':'lowercase','gU':'uppercase','g~':'toggleCaseMotion'}
    novim["commands"] = {'C':function ()
    {
        return {operator:'change',motion:{kind:'eol'}}
    },'D':function ()
    {
        return {operator:'delete',motion:{kind:'eol'}}
    },'s':function (n)
    {
        return {operator:'change',count:n,motion:{kind:'char'}}
    },'S':function (n)
    {
        return {operator:'change',count:n,motion:{kind:'line'}}
    },'x':function (n)
    {
        return {operator:'delete',count:n,motion:{kind:'char'}}
    },'X':function (n)
    {
        return {operator:'delete',count:n,motion:{kind:'charBack'}}
    },'h':function (n)
    {
        return {operator:'move',count:n,motion:{kind:'left'}}
    },'j':function (n)
    {
        return {operator:'move',count:n,motion:{kind:'down'}}
    },'k':function (n)
    {
        return {operator:'move',count:n,motion:{kind:'up'}}
    },'l':function (n)
    {
        return {operator:'move',count:n,motion:{kind:'right'}}
    },'(':function (n)
    {
        return {operator:'move',count:n,motion:{kind:'sentenceBack'}}
    },')':function (n)
    {
        return {operator:'move',count:n,motion:{kind:'sentence'}}
    },'{':function (n)
    {
        return {operator:'move',count:n,motion:{kind:'paragraphBack'}}
    },'}':function (n)
    {
        return {operator:'move',count:n,motion:{kind:'paragraph'}}
    },'+':function (n)
    {
        return {operator:'move',count:n,motion:{kind:'lineFirstDown'}}
    },'-':function (n)
    {
        return {operator:'move',count:n,motion:{kind:'lineFirstUp'}}
    },'_':function (n)
    {
        return {operator:'move',count:n,motion:{kind:'lineFirst'}}
    },'w':function (n)
    {
        return {operator:'move',count:n,motion:{kind:'word'}}
    },'b':function (n)
    {
        return {operator:'move',count:n,motion:{kind:'drow'}}
    },'e':function (n)
    {
        return {operator:'move',count:n,motion:{kind:'wend'}}
    },'W':function (n)
    {
        return {operator:'move',count:n,motion:{kind:'WORD'}}
    },'B':function (n)
    {
        return {operator:'move',count:n,motion:{kind:'DROW'}}
    },'E':function (n)
    {
        return {operator:'move',count:n,motion:{kind:'WEND'}}
    },'$':function (n)
    {
        return {operator:'move',count:n,motion:{kind:'eol'}}
    },'G':function (n)
    {
        return {operator:'move',count:n,motion:{kind:'eof'}}
    },'n':function (n)
    {
        return {operator:'searchNext',count:n,text:novim.lastVind,forward:(novim.lastVind ? novim.lastVindForward : true)}
    },'N':function (n)
    {
        return {operator:'searchPrev',count:n,text:novim.lastVind,forward:(novim.lastVind ? !novim.lastVindForward : false)}
    },'p':function (n)
    {
        return {operator:'put',count:n,after:true}
    },'P':function (n)
    {
        return {operator:'put',count:n,after:false}
    },'u':function (n)
    {
        return {operator:'undo',count:n}
    },'.':function (n)
    {
        return {operator:'repeat',count:n}
    },'Y':function (n)
    {
        return {operator:'yank',motion:{kind:'line',count:n}}
    },'o':function (n)
    {
        return {operator:'openLine',count:n,after:true}
    },'O':function (n)
    {
        return {operator:'openLine',count:n,after:false}
    },'I':function ()
    {
        return {operator:'insertAtIndent'}
    },'~':function (n)
    {
        return {operator:'toggleCase',count:n}
    },'J':function (n)
    {
        return {operator:'joinLinesVim',count:n}
    },'%':function ()
    {
        return {operator:'matchBracket'}
    },'*':function (n)
    {
        return {operator:'searchWord',count:n,forward:true}
    },'#':function (n)
    {
        return {operator:'searchWord',count:n,forward:false}
    },'r':function (n, c)
    {
        return {operator:'replace',count:n,char:(c != null ? c : '')}
    }}
    novim["motions"] = {'0':function ()
    {
        return {kind:'bol'}
    },'$':function ()
    {
        return {kind:'eol'}
    },'>':function (n)
    {
        return {kind:'line',count:n}
    },'<':function (n)
    {
        return {kind:'line',count:n}
    },'c':function (n)
    {
        return {kind:'line',count:n}
    },'d':function (n)
    {
        return {kind:'line',count:n}
    },'y':function (n)
    {
        return {kind:'line',count:n}
    },'w':function (n)
    {
        return {kind:'word',count:n}
    },'e':function (n)
    {
        return {kind:'wend',count:n}
    },'b':function (n)
    {
        return {kind:'drow',count:n}
    },'W':function (n)
    {
        return {kind:'WORD',count:n}
    },'E':function (n)
    {
        return {kind:'WEND',count:n}
    },'B':function (n)
    {
        return {kind:'DROW',count:n}
    },'h':function (n)
    {
        return {kind:'charBack',count:n}
    },'l':function (n)
    {
        return {kind:'char',count:n}
    },'j':function (n)
    {
        return {kind:'lineDown',count:n}
    },'k':function (n)
    {
        return {kind:'lineUp',count:n}
    },'H':function (n)
    {
        return {kind:'windowTop',count:n}
    },'M':function (n)
    {
        return {kind:'windowMiddle',count:n}
    },'L':function (n)
    {
        return {kind:'windowBottom',count:n}
    },'(':function (n)
    {
        return {kind:'sentenceBack',count:n}
    },')':function (n)
    {
        return {kind:'sentence',count:n}
    },'{':function (n)
    {
        return {kind:'paragraphBack',count:n}
    },'}':function (n)
    {
        return {kind:'paragraph',count:n}
    },'+':function (n)
    {
        return {kind:'lineFirstDown',count:n}
    },'-':function (n)
    {
        return {kind:'lineFirstUp',count:n}
    },'_':function (n)
    {
        return {kind:'lineFirst',count:n}
    }}
    novim["textObjects"] = {'w':'word','W':'WORD','"':'"',"'":"'",'(':'(',')':'(','b':'(','[':'[',']':'[','{':'{','}':'{','B':'{'}
    novim["lastVind"] = ''
    novim["lastVindForward"] = true
    function novim (state)
    {
        this.state = state
    
        this.name = 'novim'
        this.lastFind = null
        this.exRange = null
        this.exConfirms = null
        this.exHighlighting = false
        this.searchForward = true
        this.searchText = ''
        this.searchHistory = new cmdlinehistory('search')
        this.exHistory = new cmdlinehistory('ex')
        this.reset()
    }

    novim["clipboardSync"] = null
    novim["isHeadless"] = function ()
    {
        var screen

        screen = (ked != null ? ked.screen : undefined)
        if (!screen)
        {
            return true
        }
        if (screen.t && screen.t.headless)
        {
            return true
        }
        return false
    }

    novim["clipboardEnabled"] = function ()
    {
        if (novim.clipboardSync === null)
        {
            return !novim.isHeadless()
        }
        return novim.clipboardSync
    }

    novim["toggleClipboard"] = function ()
    {
        var enabled

        enabled = !novim.clipboardEnabled()
        novim.clipboardSync = enabled
        return enabled
    }

    novim.prototype["reset"] = function ()
    {
        this.count = ''
        this.operator = null
        this.area = null
        this.prefix = null
        this.register = null
        this.registerPending = false
        this.macroPending = null
        this.find = null
        this.replace = null
        this.ex = null
        this.exRange = null
        this.searchHistory.reset()
        this.exHistory.reset()
        return true
    }

    novim.prototype["exitNovim"] = function ()
    {
        this.state.stopMode('novim')
        return true
    }

    novim.prototype["countNumber"] = function ()
    {
        return (_k_.empty(this.count) ? 1 : parseInt(this.count))
    }

    novim.prototype["history"] = function (kind)
    {
        return (kind === 'search' ? this.searchHistory : this.exHistory)
    }

    novim.prototype["historyUp"] = function (kind, text)
    {
        return this.navigateHistory(kind,'prev',text)
    }

    novim.prototype["historyDown"] = function (kind, text)
    {
        return this.navigateHistory(kind,'next',text)
    }

    novim.prototype["navigateHistory"] = function (kind, direction, text)
    {
        var current, history, value

        history = this.history(kind)
        current = (text != null ? text : ((kind === 'search' ? this.searchText : this.ex)))
        value = (direction === 'prev' ? history.prev(current) : history.next(current))
        if (!(value != null))
        {
            return false
        }
        if (kind === 'search')
        {
            this.searchChanged(value)
            post.emit('novim.search.text',{state:this.state.name,text:value})
        }
        else
        {
            this.exChanged(value)
            post.emit('novim.ex.text',{state:this.state.name,text:value})
        }
        return true
    }

    novim.prototype["logPending"] = function ()
    {
        var op, pending

        op = null
        if (this.macroPending === 'record')
        {
            op = 'q'
        }
        if (this.macroPending === 'play')
        {
            op = '@'
        }
        op = (op != null ? op : this.operator)
        op = (op != null ? op : this.find)
        op = (op != null ? op : this.replace)
        pending = {op:op,area:this.area,prefix:this.prefix,count:this.count,register:this.register}
        post.emit('novim.pending',pending)
        return true
    }

    novim.prototype["playLastExCommand"] = function (count)
    {
        var i, line, n, value

        value = this.state.novim.register.read(':')
        if (!value)
        {
            return false
        }
        line = this.state.novim.register.textForValue(value)
        this.state.novim.macroLastRegister = ':'
        n = _k_.max(1,((count != null ? count : 1)))
        for (i = 0; i < n; i++)
        {
            this.runEx(line)
        }
        return true
    }

    novim.prototype["completeTextObject"] = function (target)
    {
        var area, operator

        area = this.area
        operator = novim.operators[this.operator]
        return this.execute({operator:operator,motion:{kind:'textObject',area:area,target:target,count:this.countNumber()}})
    }

    novim.prototype["completeFind"] = function (target)
    {
        var forward, motion, operator, till, _246_46_

        till = _k_.in(this.find,['t','T'])
        forward = _k_.in(this.find,['f','t'])
        this.lastFind = {target:target,till:till,forward:forward}
        motion = {kind:'charFind',target:target,till:till,forward:forward,count:this.countNumber()}
        operator = ((_246_46_=novim.operators[this.operator]) != null ? _246_46_ : 'move')
        return this.execute({operator:operator,motion:motion})
    }

    novim.prototype["completeReplace"] = function (char)
    {
        if (this.state.novim.visual)
        {
            return this.execute({operator:'visualReplace',char:char})
        }
        return this.execute(novim.commands['r'](this.countNumber(),char))
    }

    novim.prototype["handleReplaceKey"] = function (combo, char)
    {
        if (_k_.in(combo,['esc','escape']))
        {
            this.state.finishNovimInsert()
            return true
        }
        if (_k_.in(combo,['delete','backspace']))
        {
            this.state.replaceNovimBackspace()
            return true
        }
        if (combo === 'return')
        {
            return 'unhandled'
        }
        if (combo.includes('alt+') || combo.includes('ctrl+') || combo.includes('cmd+'))
        {
            return 'unhandled'
        }
        if (char.length === 1 && char !== '\n')
        {
            this.state.replaceNovimChar(char)
            return true
        }
        return 'unhandled'
    }

    novim.prototype["repeatFind"] = function (reverse = false)
    {
        var forward, motion, operator, _282_46_

        if (!this.lastFind)
        {
            return
        }
        forward = (reverse ? !this.lastFind.forward : this.lastFind.forward)
        motion = {kind:'charFind',target:this.lastFind.target,till:this.lastFind.till,forward:forward,count:this.countNumber(),repeat:true}
        operator = ((_282_46_=novim.operators[this.operator]) != null ? _282_46_ : 'move')
        return this.execute({operator:operator,motion:motion})
    }

    novim.prototype["execute"] = function (cmd)
    {
        if (this.register)
        {
            cmd.register = this.register
        }
        this.state.executeNovim(cmd)
        this.reset()
        post.emit('novim.execute',cmd)
        if (_k_.in(cmd.operator,['searchNext','searchPrev','searchWord']))
        {
            this.emitSearchPosition()
        }
        return true
    }

    novim.prototype["fileEx"] = function (line)
    {
        var parsed

        parsed = belt.parseEx(belt.exTrimLeft(line))
        return parsed.error || _k_.empty((parsed.name)) && !parsed.range || _k_.in(parsed.name,['q','w','wq','x','e','edit'])
    }

    novim.prototype["sheetExAll"] = function (line)
    {
        var all, parsed

        parsed = belt.parseEx(belt.exTrimLeft(line))
        if (parsed.error)
        {
            return false
        }
        all = (parsed.range ? parsed.range.kind === 'all' : _k_.in(parsed.name,['g','v','global','vglobal']))
        if (!all)
        {
            return false
        }
        if (_k_.in(parsed.name,['s','substitute']))
        {
            if ((belt.parseSubstitute(parsed.args.trim()).flags != null ? belt.parseSubstitute(parsed.args.trim()).flags.c : undefined))
            {
                return 'confirm'
            }
        }
        return true
    }

    novim.prototype["exError"] = function (msg)
    {
        if (this.exSheet)
        {
            return this.exSheet.errors.push(msg)
        }
        else
        {
            return post.emit('novim.error',msg)
        }
    }

    novim.prototype["runEx"] = function (line, record = true)
    {
        var file, name, parsed, result, visualRange

        if ((this.state.rectree != null) && !this.fileEx(line))
        {
            this.exHighlight(true)
            return
        }
        this.clearExHighlight()
        visualRange = this.exRange
        this.reset()
        line = belt.exTrimLeft(line)
        if (_k_.empty(line))
        {
            return true
        }
        if (record)
        {
            this.exHistory.add(line)
        }
        if (record)
        {
            this.state.novim.register.set(':',{lines:[line],linewise:false})
        }
        if (this.state.novim.visual)
        {
            this.state.stopVisual()
        }
        parsed = belt.parseEx(line)
        if (parsed.error)
        {
            post.emit('novim.error',parsed.error)
            return false
        }
        if (_k_.in(parsed.name,['s','substitute']))
        {
            return this.runSubstitute(parsed,visualRange)
        }
        if (_k_.in(parsed.name,['g','v','global','vglobal']))
        {
            this.state.novim.jumps.keep += 1
            result = this.runGlobal(parsed,visualRange)
            this.state.novim.jumps.keep -= 1
            return result
        }
        if (_k_.in(parsed.name,['normal','norm']))
        {
            return this.runNormal(parsed,visualRange)
        }
        if (_k_.in(parsed.name,['d','delete']))
        {
            return this.deleteExRange(parsed,visualRange)
        }
        if (_k_.in(parsed.name,['e','edit']))
        {
            return this.runEdit(parsed)
        }
        name = parsed.name
        if (parsed.bang)
        {
            name += '!'
        }
        file = parsed.args
        if (_k_.empty(file))
        {
            file = null
        }
        switch (name)
        {
            case 'q':
                if (this.state.isDirty())
                {
                    post.emit('novim.error','unsaved changes')
                    return false
                }
                post.emit('quit')
                break
            case 'q!':
                post.emit('quit')
                break
            case 'w':
            case 'w!':
                post.emit('file.save',file)
                break
            case 'wq':
            case 'wq!':
                post.emit('file.saveAndQuit',file)
                break
            case 'x':
            case 'x!':
                if (this.state.isDirty())
                {
                    post.emit('file.saveAndQuit',file)
                }
                else
                {
                    post.emit('quit')
                }
                break
            default:
                this.exError(`not an editor command: ${name}`)
                return false
        }

        return true
    }

    novim.prototype["runSubstitute"] = function (parsed, visualRange)
    {
        var entries, range, searching, searchSpec, spec

        spec = belt.parseSubstitute(parsed.args.trim())
        if (spec.error)
        {
            this.exError(spec.error)
            return false
        }
        range = this.resolveExRange(parsed.range,visualRange)
        if (!range)
        {
            post.emit('novim.error','no visual selection')
            return false
        }
        searching = !spec.hasReplacement
        searchSpec = spec
        if (searching)
        {
            searchSpec = {pattern:spec.pattern,flags:{g:true,i:spec.flags.i,c:false}}
        }
        entries = this.state.collectSubstitutions(range[0],range[1],searchSpec)
        if (_k_.empty(entries))
        {
            this.exError(`pattern not found: ${spec.pattern}`)
            return false
        }
        if (this.exSheet)
        {
            this.exSheet.found = true
        }
        this.state.pushJump()
        if (searching)
        {
            return this.state.selectSubstitutions(entries)
        }
        if (spec.flags.c)
        {
            return this.startSubstituteConfirm(range[0],range[1],spec)
        }
        this.state.applySubstitutions(entries,spec)
        return true
    }

    novim.prototype["runGlobal"] = function (parsed, visualRange)
    {
        var before, delta, invert, line, marks, matched, range, re, spec, target, y

        spec = belt.parseGlobal(parsed.args)
        if (spec.error)
        {
            this.exError(spec.error)
            return false
        }
        invert = _k_.in(parsed.name,['v','vglobal'])
        if (parsed.bang)
        {
            invert = !invert
        }
        range = this.resolveExRange(parsed.range,visualRange,true)
        try
        {
            re = new RegExp(spec.pattern)
        }
        catch (err)
        {
            this.exError(`invalid pattern: ${err.message}`)
            return false
        }
        marks = []
        for (y = range[0]; y <= range[1]; y++)
        {
            if (y < 0 || y >= this.state.s.lines.length)
            {
                continue
            }
            matched = re.test(kseg.str(this.state.s.lines[y]))
            if (matched === invert)
            {
                continue
            }
            marks.push(y)
        }
        delta = 0
        this.state.begin()
        var list = _k_.list(marks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            y = list[_a_]
            target = y + delta
            if (target < 0 || target >= this.state.s.lines.length)
            {
                continue
            }
            before = this.state.s.lines.length
            line = `${target + 1},${target + 1}${spec.command}`
            if (this.runEx(line,false) === false)
            {
                break
            }
            if (this.exConfirms)
            {
                this.finishSubstituteConfirm()
                post.emit('novim.error','confirm not supported in :g')
                break
            }
            delta += this.state.s.lines.length - before
        }
        this.state.end()
        return true
    }

    novim.prototype["runNormal"] = function (parsed, visualRange)
    {
        var chars, host, range, wasActive, y, _492_37_

        chars = parsed.args
        if (_k_.empty(chars))
        {
            return true
        }
        range = this.resolveExRange(parsed.range,visualRange)
        host = ((_492_37_=this.state.sheetPage) != null ? _492_37_ : this.state)
        wasActive = mode.isActive(host,'novim')
        this.state.begin()
        for (y = range[0]; y <= range[1]; y++)
        {
            if (y < 0 || y >= this.state.s.lines.length)
            {
                continue
            }
            this.state.setMainCursor(0,y)
            this.feedNormalKeys(chars)
            if (wasActive && !mode.isActive(host,'novim'))
            {
                this.state.startMode('novim')
            }
        }
        this.state.end()
        if (wasActive && !mode.isActive(host,'novim'))
        {
            this.state.startMode('novim')
        }
        return true
    }

    novim.prototype["feedNormalKeys"] = function (chars)
    {
        var c, event, sr

        var list = _k_.list(chars)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            c = list[_a_]
            event = {combo:c,char:c}
            if (this.state.novim.insert)
            {
                sr = this.state.handleKey(c,event)
                if (sr === 'unhandled')
                {
                    this.state.insert(c)
                }
            }
            else
            {
                this.handleKey(c,event)
            }
        }
        if (this.state.novim.insert)
        {
            this.state.finishNovimInsert()
        }
        return true
    }

    novim.prototype["deleteExRange"] = function (parsed, visualRange)
    {
        var lines, range, rng, y1, y2

        range = this.resolveExRange(parsed.range,visualRange)
        ;[y1,y2] = range
        lines = this.state.s.lines
        y2 = _k_.min(y2,lines.length - 1)
        if (y1 > y2 || y1 >= lines.length)
        {
            return true
        }
        rng = [0,y1,belt.lineLength(lines[y2]),y2]
        this.state.deleteRanges([rng],[[0,y1]])
        return true
    }

    novim.prototype["runEdit"] = function (parsed)
    {
        var file

        file = parsed.args.trim()
        if (!parsed.bang && this.state.isDirty())
        {
            post.emit('novim.error','unsaved changes (add ! to override)')
            return false
        }
        this.state.pushJump()
        post.emit('file.edit',file,parsed.bang)
        return true
    }

    novim.prototype["resolveExRange"] = function (rng, visualRange, all = false)
    {
        var cursorY, lastY, resolve, y1, y2

        lastY = this.state.s.lines.length - 1
        cursorY = this.state.mainCursor()[1]
        if (!rng)
        {
            if (all)
            {
                return [0,lastY]
            }
            return [cursorY,cursorY]
        }
        switch (rng.kind)
        {
            case 'all':
                return [0,lastY]

            case 'visual':
                return visualRange

            default:
                resolve = function (b)
            {
                if (b === 'current')
                {
                    return cursorY
                }
                if (b === 'last')
                {
                    return lastY
                }
                return _k_.clamp(0,lastY,b - 1)
            }
                y1 = resolve(rng.from)
                y2 = resolve(rng.to)
                return (y1 < y2 ? [y1,y2] : [y2,y1])
        }

    }

    novim.prototype["visualLineRange"] = function ()
    {
        var hi, lo, pair, y, ys

        ys = [this.state.mainCursor()[1]]
        var list = _k_.list(this.state.visualPairs())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            pair = list[_a_]
            ys.push(pair[0][1])
            ys.push(pair[1][1])
        }
        lo = ys[0]
        hi = ys[0]
        var list1 = _k_.list(ys)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            y = list1[_b_]
            if (y < lo)
            {
                lo = y
            }
            if (y > hi)
            {
                hi = y
            }
        }
        return [lo,hi]
    }

    novim.prototype["startSubstituteConfirm"] = function (y1, y2, spec)
    {
        var n, _615_26_

        this.exConfirms = {y1:y1,y2:y2,spec:spec,y:y1,fromX:0,remaining:[],total:0}
        if (n = this.exConfirmNodes)
        {
            this.exConfirms.nodes = n.nodes
            this.exConfirms.index = n.index
            this.exConfirms.node = n.nodes[n.index]
        }
        ;(((_615_26_=this.state.sheetPage) != null ? _615_26_ : this.state)).begin()
        return this.advanceSubstituteConfirm()
    }

    novim.prototype["remainingSubstitutions"] = function ()
    {
        var c, line, m, result, start, y

        c = this.exConfirms
        result = []
        if (c.y > c.y2)
        {
            return []
        }
        for (y = c.y; y <= c.y2; y++)
        {
            if (y < 0 || y >= this.state.s.lines.length)
            {
                continue
            }
            line = kseg.str(this.state.s.lines[y])
            start = (y === c.y ? c.fromX : 0)
            var list = _k_.list(belt.lineMatches(line,c.spec,start))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                m = list[_a_]
                result.push({y:y,match:m})
            }
        }
        return result
    }

    novim.prototype["advanceSubstituteConfirm"] = function ()
    {
        var c, entry, r, spans

        c = this.exConfirms
        if (!c)
        {
            return this.finishSubstituteConfirm()
        }
        c.remaining = this.remainingSubstitutions()
        if (_k_.empty((c.remaining)) && c.nodes && c.index < c.nodes.length - 1)
        {
            this.state.setHighlights([])
            this.state.setSelections([])
            c.nextNode = true
            return true
        }
        if (_k_.empty(c.remaining))
        {
            return this.finishSubstituteConfirm()
        }
        entry = c.remaining[0]
        spans = []
        var list = _k_.list(c.remaining)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            r = list[_a_]
            spans.push([r.match.x1,r.y,r.match.x2])
        }
        this.state.setHighlights(spans)
        this.state.setSelections([[entry.match.x1,entry.y,entry.match.x2,entry.y]])
        this.state.setCursors([[entry.match.x1,entry.y]])
        post.emit('novim.pending',{op:'replace? [y/n/a/q/l]'})
        return true
    }

    novim.prototype["applyCurrentSubstitution"] = function ()
    {
        var c, entry, match, repl

        c = this.exConfirms
        if (!c || _k_.empty(c.remaining))
        {
            return false
        }
        entry = c.remaining[0]
        match = entry.match
        repl = belt.exExpandReplacement(c.spec.tokens,match.groups)
        this.state.applySubstitutionAt(entry.y,match,c.spec)
        c.total += 1
        c.y = entry.y
        c.fromX = match.index + repl.length
        if (match.length === 0 && repl.length === 0)
        {
            c.fromX = match.index + 1
        }
        if (!c.spec.flags.g)
        {
            c.y = entry.y + 1
            c.fromX = 0
        }
        return true
    }

    novim.prototype["skipCurrentSubstitution"] = function ()
    {
        var c, entry, match

        c = this.exConfirms
        if (!c || _k_.empty(c.remaining))
        {
            return false
        }
        entry = c.remaining[0]
        match = entry.match
        c.y = entry.y
        c.fromX = match.index + _k_.max(1,match.length)
        if (!c.spec.flags.g)
        {
            c.y = entry.y + 1
            c.fromX = 0
        }
        return true
    }

    novim.prototype["acceptSubstituteConfirm"] = function ()
    {
        this.applyCurrentSubstitution()
        return this.advanceSubstituteConfirm()
    }

    novim.prototype["skipSubstituteConfirm"] = function ()
    {
        this.skipCurrentSubstitution()
        return this.advanceSubstituteConfirm()
    }

    novim.prototype["acceptAllSubstitutions"] = function ()
    {
        if (this.exConfirms)
        {
            this.exConfirms.all = true
        }
        while (this.exConfirms && !_k_.empty(this.exConfirms.remaining))
        {
            this.applyCurrentSubstitution()
            this.advanceSubstituteConfirm()
        }
        return true
    }

    novim.prototype["handleSubstituteConfirmKey"] = function (combo, char)
    {
        switch (combo)
        {
            case 'esc':
            case 'escape':
            case 'ctrl+c':
                return this.finishSubstituteConfirm()

        }

        switch (char)
        {
            case 'y':
                this.acceptSubstituteConfirm()
                break
            case 'n':
                this.skipSubstituteConfirm()
                break
            case 'q':
                this.finishSubstituteConfirm()
                break
            case 'l':
                this.applyCurrentSubstitution()
                return this.finishSubstituteConfirm()

            case 'a':
                this.acceptAllSubstitutions()
                break
        }

        return true
    }

    novim.prototype["finishSubstituteConfirm"] = function ()
    {
        var c, host, _762_32_

        c = this.exConfirms
        if (!c)
        {
            return false
        }
        this.exConfirms = null
        this.state.setHighlights([])
        this.state.setSelections([])
        host = ((_762_32_=this.state.sheetPage) != null ? _762_32_ : this.state)
        host.end()
        post.emit('novim.execute',{operator:'substitute',count:c.total})
        return true
    }

    novim.prototype["searchHighlight"] = function (text)
    {
        if (_k_.empty(text))
        {
            return this.state.setHighlights([])
        }
        else
        {
            return this.state.highlightText(text)
        }
    }

    novim.prototype["startSearch"] = function (forward = true)
    {
        var rng, sel, text, _785_58_

        this.searchForward = forward
        novim.lastVindForward = forward
        text = ''
        if (!(this.state.rectree != null))
        {
            text = ((_785_58_=this.state.textOfSelectionOrWordAtCursor()) != null ? _785_58_ : '')
            if (this.state.s.selections.length)
            {
                sel = this.state.s.selections[_k_.clamp(0,this.state.s.selections.length - 1,this.state.s.main)]
                this.state.setMainCursor(sel[0],sel[1])
            }
            else if (rng = belt.rangeOfClosestWordToPos(this.state.s.lines,this.state.mainCursor()))
            {
                this.state.setMainCursor(rng[0],rng[1])
            }
        }
        this.searchText = text
        novim.lastVind = text
        this.state.novim.register.set('/',{lines:[text],linewise:false})
        this.searchHighlight(text)
        post.emit('novim.search.start',{state:this.state.name,text:text})
        return true
    }

    novim.prototype["searchChanged"] = function (text)
    {
        this.searchText = text
        novim.lastVind = text
        this.state.novim.register.set('/',{lines:[text],linewise:false})
        this.searchHighlight(text)
        return true
    }

    novim.prototype["cancelSearch"] = function ()
    {
        this.searchHighlight('')
        this.searchHistory.reset()
        return true
    }

    novim.prototype["emitSearchPosition"] = function ()
    {
        var position

        position = this.state.searchPosition()
        if (!position || position[1] === 0)
        {
            return false
        }
        post.emit('novim.search.position',{state:this.state.name,current:position[0],total:position[1]})
        return true
    }

    novim.prototype["commitSearch"] = function ()
    {
        var after, before, pos, span, spans, target

        this.searchHistory.add(this.searchText)
        spans = this.state.s.highlights
        if (_k_.empty(spans))
        {
            return true
        }
        pos = this.state.mainCursor()
        var list = _k_.list(spans)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            span = list[_a_]
            if (span[0] === pos[0] && span[1] === pos[1])
            {
                this.emitSearchPosition()
                return true
            }
        }
        target = null
        var list1 = _k_.list(spans)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            span = list1[_b_]
            after = span[1] > pos[1] || (span[1] === pos[1] && span[0] > pos[0])
            before = span[1] < pos[1] || (span[1] === pos[1] && span[0] < pos[0])
            if (this.searchForward && after)
            {
                target = span
                break
            }
            if (!this.searchForward && before)
            {
                target = span
            }
        }
        target = (target != null ? target : (this.searchForward ? spans[0] : spans.slice(-1)[0]))
        before = this.state.mainCursor()
        if (!(_k_.eql(before, [target[0],target[1]])))
        {
            this.state.pushJump(before)
            this.state.setMainCursor([target[0],target[1]])
        }
        this.emitSearchPosition()
        return true
    }

    novim.prototype["startEx"] = function ()
    {
        var text

        this.reset()
        text = ''
        if (this.state.novim.visual)
        {
            this.exRange = this.visualLineRange()
            text = "'<,'>"
        }
        this.ex = text
        post.emit('novim.ex.start',{state:this.state.name,text:text})
        return true
    }

    novim.prototype["cancelEx"] = function ()
    {
        this.exHighlight(true)
        this.reset()
        return true
    }

    novim.prototype["exChanged"] = function (text)
    {
        this.ex = text
        this.exHighlight()
        return true
    }

    novim.prototype["exHighlight"] = function (clear = false)
    {
        if (clear)
        {
            return this.clearExHighlight()
        }
        else
        {
            return this.updateExHighlight()
        }
    }

    novim.prototype["updateExHighlight"] = function ()
    {
        var head, parsed, spans

        parsed = belt.parseEx(this.ex)
        head = null
        if (!parsed.error && _k_.in(parsed.name,['s','substitute']))
        {
            head = belt.parseSubstitutePattern(parsed.args)
        }
        if (head && !_k_.empty(head.pattern))
        {
            if (!head.open)
            {
                return false
            }
            spans = belt.patternSpans(this.state.s.lines,head.pattern)
            this.exHighlighting = true
            this.state.setHighlights(spans)
            return true
        }
        return this.clearExHighlight()
    }

    novim.prototype["clearExHighlight"] = function ()
    {
        if (!this.exHighlighting)
        {
            return false
        }
        this.exHighlighting = false
        this.state.setHighlights([])
        return true
    }

    novim.prototype["handleKey"] = function (key, event)
    {
        var build, char, combo, command, count, doubled, kind, pending, prefix, target, _939_28_

        combo = ((_939_28_=event.combo) != null ? _939_28_ : key)
        char = (!_k_.empty((event.char)) ? event.char : combo)
        if (this.exConfirms)
        {
            this.handleSubstituteConfirmKey(combo,char)
            return true
        }
        if (this.state.novim.insert && this.state.novim.insert.kind === 'replace')
        {
            return this.handleReplaceKey(combo,char)
        }
        if (combo === 'ctrl+v')
        {
            if (!this.operator && !this.area)
            {
                this.state.startVisual('block')
            }
            return this.reset()
        }
        if (_k_.in(combo,['ctrl+o','ctrl+i','tab']) && !this.state.novim.insert && !this.state.novim.visual)
        {
            count = this.countNumber()
            this.reset()
            if (combo === 'ctrl+o')
            {
                this.state.jumpOlder(count)
            }
            else
            {
                this.state.jumpNewer(count)
            }
            return true
        }
        if (combo.includes('alt+') || combo.includes('ctrl+') || combo.includes('cmd+'))
        {
            return 'unhandled'
        }
        if (this.macroPending)
        {
            pending = this.macroPending
            this.macroPending = null
            if (_k_.in(combo,['esc','escape']))
            {
                this.reset()
                return true
            }
            if (pending === 'record')
            {
                this.state.markMacroControlKey()
                if (char.length === 1 && /^[a-zA-Z]$/.test(char))
                {
                    this.state.startMacroRecording(char.toLowerCase(),/^[A-Z]$/.test(char))
                }
                else if (char === ':')
                {
                    post.emit('novim.error','command-line window not implemented')
                }
                else
                {
                    post.emit('novim.error','invalid register')
                }
            }
            else if (pending === 'play')
            {
                count = this.countNumber()
                this.count = ''
                if (char === ':')
                {
                    this.playLastExCommand(count)
                }
                else if (char === '@')
                {
                    if (this.state.novim.macroLastRegister === ':')
                    {
                        this.playLastExCommand(count)
                    }
                    else
                    {
                        this.state.playLastMacro(count)
                    }
                }
                else if (char.length === 1)
                {
                    this.state.playMacro(char,count)
                }
                else
                {
                    post.emit('novim.error','invalid register')
                }
            }
            this.reset()
            return true
        }
        if (char === 'q' && this.state.macroRecording)
        {
            this.state.markMacroControlKey()
            this.state.stopMacroRecording()
            this.reset()
            return true
        }
        if (char === 'q' && !this.state.novim.visual && !this.operator && !this.area && !this.prefix)
        {
            this.state.markMacroControlKey()
            this.macroPending = 'record'
            return this.logPending()
        }
        if (_k_.in(combo,['esc','escape']))
        {
            this.reset()
            if (this.state.novim.visual)
            {
                this.state.stopVisual()
            }
            else if (this.state.hasCursorsHighlightsOrSelections())
            {
                this.state.clearCursorsHighlightsAndSelections()
            }
            else
            {
                this.exitNovim()
            }
            return true
        }
        if (!this.find && !(_k_.in(char,',;nN0123456789@q')) && !(_k_.in(key,keyinfo.modifierNames)))
        {
            this.state.setHighlights([])
        }
        if (this.find)
        {
            if (char.length === 1)
            {
                this.completeFind(char)
            }
            else if (key !== 'shift')
            {
                this.reset()
            }
            return true
        }
        if (this.replace)
        {
            if (char.length === 1)
            {
                return this.completeReplace(char)
            }
            else if (key !== 'shift')
            {
                return this.reset()
            }
            return true
        }
        else if (char === 'r')
        {
            this.replace = true
            return this.logPending()
        }
        switch (char)
        {
            case 'left':
                char = 'h'
                break
            case 'right':
                char = 'l'
                break
            case 'up':
                char = 'k'
                break
            case 'down':
                char = 'j'
                break
        }

        if (this.registerPending)
        {
            this.registerPending = false
            if (char === '"')
            {
                this.register = null
            }
            else if (char.length === 1 && _k_.in(char,'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-_+*/:%.=#'))
            {
                this.register = char
            }
            else
            {
                return this.reset()
            }
            return this.logPending()
        }
        if (char.length !== 1)
        {
            return 'unhandled'
        }
        if (this.state.novim.visual && !this.operator && !this.area && !this.prefix)
        {
            switch (char)
            {
                case ':':
                    return this.startEx()

                case 'v':
                    this.state.startVisual('char')
                    return this.reset()

                case 'V':
                    this.state.startVisual('line')
                    return this.reset()

                case 'd':
                case 'x':
                    return this.execute({operator:'visualDelete'})

                case 'y':
                    return this.execute({operator:'visualYank'})

                case 'c':
                case 's':
                    return this.execute({operator:'visualChange'})

                case 'R':
                    return this.execute({operator:'visualChange'})

                case 'u':
                    return this.execute({operator:'visualCase',kind:'lower'})

                case 'U':
                    return this.execute({operator:'visualCase',kind:'upper'})

                case '~':
                    return this.execute({operator:'visualCase',kind:'toggle'})

                case 'o':
                    return this.execute({operator:'visualSwap'})

                case '>':
                    return this.execute({operator:'visualIndent',count:this.countNumber()})

                case '<':
                    return this.execute({operator:'visualDeindent',count:this.countNumber()})

                case 'I':
                    if (this.state.novim.visual === 'block')
                    {
                        return this.execute({operator:'visualBlockPrepend'})
                    }
                    break
                case 'A':
                    if (this.state.novim.visual === 'block')
                    {
                        return this.execute({operator:'visualBlockAppend'})
                    }
                    break
            }

        }
        if ((this.state.novim.visual || this.operator) && !this.area && _k_.in(char,'ia'))
        {
            this.area = (char === 'i' ? 'inner' : 'around')
            return this.logPending()
        }
        if (!this.operator && !this.area && !this.prefix)
        {
            switch (char)
            {
                case 'v':
                    this.state.startVisual('char')
                    return this.reset()

                case 'V':
                    this.state.startVisual('line')
                    return this.reset()

                case ':':
                    if (!this.state.novim.visual)
                    {
                        return this.startEx()
                    }
                    break
            }

        }
        if (this.prefix)
        {
            prefix = this.prefix
            this.prefix = null
            if (prefix === 'g' && _k_.in(char,[';',',']))
            {
                if (this.operator || this.area || this.state.novim.visual)
                {
                    return this.reset()
                }
                count = this.countNumber()
                this.reset()
                if (char === ';')
                {
                    this.state.jumpChangeOlder(count)
                }
                else
                {
                    this.state.jumpChangeNewer(count)
                }
                return true
            }
            if (prefix === 'g' && char === 'g')
            {
                return this.execute({operator:'move',motion:{kind:'bof',count:this.countNumber()}})
            }
            if (prefix === 'g' && char === 'v')
            {
                this.state.startLastVisual()
                return this.reset()
            }
            if (prefix === 'g' && _k_.in(char,'uU~'))
            {
                kind = 'toggle'
                if (char === 'u')
                {
                    kind = 'lower'
                }
                if (char === 'U')
                {
                    kind = 'upper'
                }
                if (this.state.novim.visual)
                {
                    return this.execute({operator:'visualCase',kind:kind})
                }
                this.operator = 'g' + char
                return this.logPending()
            }
            return this.reset()
        }
        else if (this.area)
        {
            if (target = novim.textObjects[char])
            {
                if (this.state.novim.visual)
                {
                    return this.execute({operator:'visualTextObject',motion:{kind:'textObject',area:this.area,target:target,count:this.countNumber()}})
                }
                else
                {
                    return this.completeTextObject(target)
                }
            }
            return this.reset()
        }
        else if (this.operator)
        {
            doubled = this.operator === 'gu' && char === 'u' || this.operator === 'gU' && char === 'U' || this.operator === 'g~' && char === '~'
            if (doubled)
            {
                return this.execute({operator:novim.operators[this.operator],motion:{kind:'line',count:this.countNumber()}})
            }
            if (build = novim.motions[char])
            {
                return this.execute({operator:novim.operators[this.operator],motion:build(this.countNumber())})
            }
            switch (char)
            {
                case ';':
                    return this.repeatFind(false)

                case ',':
                    return this.repeatFind(true)

                case 'f':
                case 't':
                case 'F':
                case 'T':
                    this.find = char
                    return this.logPending()

                case '0':
                case '1':
                case '2':
                case '3':
                case '4':
                case '5':
                case '6':
                case '7':
                case '8':
                case '9':
                    this.count += char
                    return this.logPending()

            }

            return this.reset()
        }
        else if (novim.operators[char])
        {
            this.operator = char
            return this.logPending()
        }
        else if (command = novim.commands[char])
        {
            return this.execute(command(this.countNumber()))
        }
        switch (char)
        {
            case 'H':
                return this.execute({operator:'move',motion:{kind:'windowTop',count:this.countNumber()}})

            case 'M':
                return this.execute({operator:'move',motion:{kind:'windowMiddle',count:this.countNumber()}})

            case 'L':
                return this.execute({operator:'move',motion:{kind:'windowBottom',count:this.countNumber()}})

            case 'i':
                return this.state.startNovimInsert({kind:'insert'})

            case 'a':
                return this.state.startNovimInsert({kind:'append'})

            case 'A':
                return this.state.startNovimInsert({kind:'appendEol'})

            case 'R':
                if (!this.state.novim.visual)
                {
                    count = this.countNumber()
                    this.reset()
                    return this.state.startNovimReplace(count)
                }
                break
            case ';':
                return this.repeatFind(false)

            case ',':
                return this.repeatFind(true)

            case '"':
                this.registerPending = true
                return this.logPending()

            case 'g':
                this.prefix = 'g'
                return this.logPending()

            case '@':
                this.macroPending = 'play'
                return this.logPending()

            case '/':
            case '?':
                this.reset()
                return this.startSearch(char === '/')

            case 'f':
            case 't':
            case 'F':
            case 'T':
                this.find = char
                return this.logPending()

            case '0':
            case '1':
            case '2':
            case '3':
            case '4':
            case '5':
            case '6':
            case '7':
            case '8':
            case '9':
                if (char === '0' && _k_.empty(this.count))
                {
                    return this.execute({operator:'move',motion:{kind:'bol'}})
                }
                else
                {
                    this.count += char
                    return this.logPending()
                }
                break
        }

        return 'unhandled'
    }

    novim.prototype["themeColor"] = function (colorName, defaultColor)
    {
        switch (colorName)
        {
            case 'cursor.multi':
                return theme.novim.cursor.multi

            case 'cursor.main':
                return theme.novim.cursor.main

        }

        return defaultColor
    }

    return novim
})()

export default novim;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibm92aW0uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9ub3ZpbS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ21CLFdBQU47T0FBVyxjQUFYO09BQW1CLFdBQW5COztPQUNNLFlBQVQ7O09BQ1MsV0FBWjtPQUFpQixxQkFBakI7O09BQ1ksV0FBQTs7O0FBQ2xCLFNBQUQ7O0lBR0ksT0FBQyxlQUNHLElBQUssU0FDTCxJQUFLLFNBQ0wsSUFBSyxPQUNMLElBQUssU0FDTCxJQUFLLFdBQ0wsS0FBTSxZQUNOLEtBQU0sWUFDTixLQUFNO0lBRVYsT0FBQyxjQUNHOztnQkFBZSxTQUFVLFNBQTRCLFFBQVUsS0FBTTtNQUNyRTs7Z0JBQWUsU0FBVSxTQUE0QixRQUFVLEtBQU07TUFDckUsY0FBUTs7Z0JBQU8sU0FBVSxTQUFlLE1BQU8sRUFBTSxRQUFVLEtBQU07TUFDckUsY0FBUTs7Z0JBQU8sU0FBVSxTQUFlLE1BQU8sRUFBTSxRQUFVLEtBQU07TUFDckUsY0FBUTs7Z0JBQU8sU0FBVSxTQUFlLE1BQU8sRUFBTSxRQUFVLEtBQU07TUFDckUsY0FBUTs7Z0JBQU8sU0FBVSxTQUFlLE1BQU8sRUFBTSxRQUFVLEtBQU07TUFDckUsY0FBUTs7Z0JBQU8sU0FBVSxPQUFlLE1BQU8sRUFBTSxRQUFVLEtBQU07TUFDckUsY0FBUTs7Z0JBQU8sU0FBVSxPQUFlLE1BQU8sRUFBTSxRQUFVLEtBQU07TUFDckUsY0FBUTs7Z0JBQU8sU0FBVSxPQUFlLE1BQU8sRUFBTSxRQUFVLEtBQU07TUFDckUsY0FBUTs7Z0JBQU8sU0FBVSxPQUFlLE1BQU8sRUFBTSxRQUFVLEtBQU07TUFDckUsY0FBUTs7Z0JBQU8sU0FBVSxPQUFlLE1BQU8sRUFBTSxRQUFVLEtBQU07TUFDckUsY0FBUTs7Z0JBQU8sU0FBVSxPQUFlLE1BQU8sRUFBTSxRQUFVLEtBQU07TUFDckUsY0FBUTs7Z0JBQU8sU0FBVSxPQUFlLE1BQU8sRUFBTSxRQUFVLEtBQU07TUFDckUsY0FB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
