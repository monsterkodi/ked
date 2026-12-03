var _k_ = {k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, assert: function (f,l,c,m,t) { if (!t) {console.log(f + ':' + l + ':' + c + ' ▴ ' + m)}}, isFunc: function (o) {return typeof o === 'function'}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}};_k_.b8=_k_.k.F256(_k_.k.b(8));_k_.y5=_k_.k.F256(_k_.k.y(5));_k_.w2=_k_.k.F256(_k_.k.w(2))

var KED

import kxk from "../kxk.js"
let keyinfo = kxk.keyinfo
let kstr = kxk.kstr
let slash = kxk.slash
let post = kxk.post
let kseg = kxk.kseg
let karg = kxk.karg
let nfs = kxk.nfs
let sleep = kxk.sleep
let watcher = kxk.watcher
let noon = kxk.noon
let profile = kxk.profile

import prjcts from "./index/prjcts.js"
import indexer from "./index/indexer.js"

import logfile from "./util/logfile.js"
import session from "./util/session.js"
import help from "./util/help.js"
import frecent from "./util/frecent.js"
import git from "./util/git.js"
import config from "./util/config.js"
import dumpstate from "./util/dumpstate.js"
import leak from "./util/leak.js"
import fileutil from "./util/fileutil.js"

import rounded from "./util/img/rounded.js"
import squares from "./util/img/squares.js"
import sircels from "./util/img/sircels.js"

import belt from "./edit/tool/belt.js"

import mode from "./edit/mode.js"
import susan from "./edit/susan.js"

import sue from "./edit/tool/sue.js"
import layout from "./edit/tool/layout.js"

import filepos from "./edit/mode/filepos.js"

import view from "./view/base/view.js"
import input from "./view/base/input.js"

import title from "./view/title/title.js"

import fileeditor from "./view/editor/fileeditor.js"

import screen from "./view/screen/screen.js"
import ttio from "./view/screen/ttio.js"
import vterm from "./view/screen/vterm.js"

import context from "./view/menu/context.js"
import menu from "./view/menu/menu.js"
import macro from "./view/menu/macro.js"
import finder from "./view/menu/finder.js"
import searcher from "./view/menu/searcher.js"
import replacer from "./view/menu/replacer.js"
import clippo from "./view/menu/clippo.js"
import differ from "./view/menu/differ.js"

import browse from "./view/colmns/browse.js"
import dircol from "./view/colmns/dircol.js"
import funcol from "./view/colmns/funcol.js"
import quicky from "./view/colmns/quicky.js"
import droop from "./view/colmns/droop.js"
import saveas from "./view/colmns/saveas.js"

import child_process from "child_process"
let spawn = child_process.spawn
let exec = child_process.exec


KED = (function ()
{
    function KED (argv)
    {
        var watchingClipboard

        this["draw"] = this["draw"].bind(this)
        this["redraw"] = this["redraw"].bind(this)
        this["onInputAction"] = this["onInputAction"].bind(this)
        this["onInputPopup"] = this["onInputPopup"].bind(this)
        this["onResize"] = this["onResize"].bind(this)
        this["onViewSize"] = this["onViewSize"].bind(this)
        this["goToNextFunc"] = this["goToNextFunc"].bind(this)
        this["goToPrevFunc"] = this["goToPrevFunc"].bind(this)
        this["fakeKey"] = this["fakeKey"].bind(this)
        this["onPaste"] = this["onPaste"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["showFileposHistory"] = this["showFileposHistory"].bind(this)
        this["showFinderOrSearcher"] = this["showFinderOrSearcher"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["onSaveAs"] = this["onSaveAs"].bind(this)
        this["saveAs"] = this["saveAs"].bind(this)
        this["saveSessionFile"] = this["saveSessionFile"].bind(this)
        this["saveAndQuit"] = this["saveAndQuit"].bind(this)
        this["textForSave"] = this["textForSave"].bind(this)
        this["saveFile"] = this["saveFile"].bind(this)
        this["loadMissingFile"] = this["loadMissingFile"].bind(this)
        this["loadFile"] = this["loadFile"].bind(this)
        this["openArguments"] = this["openArguments"].bind(this)
        this["onQuicky"] = this["onQuicky"].bind(this)
        this["openFile"] = this["openFile"].bind(this)
        this["editFile"] = this["editFile"].bind(this)
        this["reloadFile"] = this["reloadFile"].bind(this)
        this["onConfigLoaded"] = this["onConfigLoaded"].bind(this)
        this["onGitStatus"] = this["onGitStatus"].bind(this)
        this["onFileChange"] = this["onFileChange"].bind(this)
        this["newSheet"] = this["newSheet"].bind(this)
        this["newFile"] = this["newFile"].bind(this)
        this["setCurrentFile"] = this["setCurrentFile"].bind(this)
        this["quit"] = this["quit"].bind(this)
        this["onFocusName"] = this["onFocusName"].bind(this)
        this["arrange"] = this["arrange"].bind(this)
        this["startup"] = this["startup"].bind(this)
        this["writeFrame"] = this["writeFrame"].bind(this)
        this["liveFrame"] = this["liveFrame"].bind(this)
        this["dump"] = this["dump"].bind(this)
        this["settle"] = this["settle"].bind(this)
        this["runHeadless"] = this["runHeadless"].bind(this)
        this["restart"] = this["restart"].bind(this)
        this["toggleProfile"] = this["toggleProfile"].bind(this)
        this["ready"] = this["ready"].bind(this)
        this["shutdown"] = this["shutdown"].bind(this)
        global.ked = this
        this.version = '1.0'
        this.args = karg(`
ked [file...]
    options                                              **
    new                 start with empty buffer          = false
    fresh               don't load previous session      = false
    timeout             session save timeout in ms       = 1000
    version             log version                      = false
    headless            run without a terminal           = false -H
    colors              headless dumps with colors       = false -C
    live                headless with keys typed live    = false -L
    test                headless test instance           = false -T
`,{preHelp:help.header(),version:this.version,argv:argv})
        if (this.args.live || this.args.test || this.args.colors)
        {
            this.args.headless = true
        }
        if (!this.args.test)
        {
            process.on('uncaughtException',this.quit)
        }
        this.session = new session(this.args)
        this.logfile = new logfile(this.session.name,this.args)
        if (!this.args.headless)
        {
            console.log(_k_.w2(`┏━━━━━━━━━━━━━━━━━━━━━━━━━━ ${_k_.b8(this.session.name)} ━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓`))
        }
        if (!this.args.test)
        {
            config.load()
        }
        this.t = new ttio({headless:this.args.headless,input:(!this.args.test),textSizing:true,live:this.args.live,reserve:dumpstate.ROWS})
        this.screen = new screen(this.t)
        this.indexer = new indexer
        this.git = new git
        watchingClipboard = !this.args.headless
        this.menu = new menu(this.screen)
        this.quicky = new quicky(this.screen)
        this.browse = new browse(this.screen)
        this.saveas = new saveas(this.screen)
        this.editor = new fileeditor(this.screen,'editor')
        this.macro = new macro(this.screen,this.editor)
        this.droop = new droop(this.screen,this.editor)
        this.dircol = new dircol(this.screen,this.editor,['scroll','knob'])
        this.funcol = new funcol(this.screen,this.editor,['scroll','knob'])
        this.finder = new finder(this.screen,this.editor)
        this.searcher = new searcher(this.screen,this.editor)
        this.replacer = new replacer(this.screen,this.editor)
        this.clippo = new clippo(this.screen,this.editor,'clippo',{watch:watchingClipboard})
        this.differ = new differ(this.screen,this.editor)
        this.title = new title(this.screen,this.editor)
        this.context = new context(this.screen)
        this.input = new input(this.screen,'ked_input')
        this.input.on('action',this.onInputAction)
        this.editor.state.hasFocus = true
        this.editor.funtree = this.funcol.funtree
        post.on('redraw',this.redraw)
        post.on('window.focus',this.redraw)
        post.on('window.blur',this.redraw)
        post.on('input.popup',this.onInputPopup)
        post.on('view.size',this.onViewSize)
        post.on('quicky',this.onQuicky)
        post.on('file.new',this.newFile)
        post.on('file.reload',this.reloadFile)
        post.on('file.open',this.openFile)
        post.on('file.save',this.saveFile)
        post.on('file.saveAndQuit',this.saveAndQuit)
        post.on('file.edit',this.editFile)
        post.on('file.saveas',this.onSaveAs)
        post.on('quit',this.quit)
        post.on('file.change',this.onFileChange)
        post.on('git.status',this.onGitStatus)
        post.on('config.loaded',this.onConfigLoaded)
        post.on('focus',this.onFocusName)
        this.contextHandlers = [this.dircol,this.funcol,this.editor]
        this.mouseHandlers = [this.input,this.context,this.finder,this.searcher,this.replacer,this.clippo,this.differ,this.quicky,this.browse,this.saveas,this.droop,this.menu,this.macro,this.dircol,this.funcol,this.editor,this.title]
        this.wheelHandlers = [this.finder,this.searcher,this.replacer,this.clippo,this.differ,this.quicky,this.browse,this.saveas,this.droop,this.macro,this.dircol,this.funcol,this.editor]
        this.keyHandlers = [this.input,this.context,this.finder,this.searcher,this.replacer,this.clippo,this.differ,this.quicky,this.browse,this.saveas,this.droop,this.menu,this.macro,this.dircol,this.funcol,this.editor,this.title]
        this.t.on('key',this.onKey)
        this.t.on('mouse',this.onMouse)
        this.t.on('resize',this.onResize)
        this.t.on('paste',this.onPaste)
        this.session.set('ked▸args',this.args)
        if (!_k_.empty(this.args.options))
        {
            this.currentLoad = this.openArguments()
        }
        else if (this.args.fresh)
        {
            this.hideEditor()
            this.menu.show(true)
        }
        else if (this.args.new)
        {
            this.newFile()
        }
        this.starting = this.startup()
    }

    KED.prototype["shutdown"] = async function (msg)
    {
        var _157_15_, _158_15_, _159_14_, _160_49_, _161_12_, _162_16_, _176_10_

        if (this.down)
        {
            return
        }
        this.down = true
        this.quitting = true
        clearTimeout(this.redrawId)
        process.removeListener('uncaughtException',this.quit)
        post.removeListener('redraw',this.redraw)
        post.removeListener('window.focus',this.redraw)
        post.removeListener('window.blur',this.redraw)
        post.removeListener('input.popup',this.onInputPopup)
        post.removeListener('view.size',this.onViewSize)
        post.removeListener('quicky',this.onQuicky)
        post.removeListener('file.new',this.newFile)
        post.removeListener('file.reload',this.reloadFile)
        post.removeListener('file.open',this.openFile)
        post.removeListener('file.save',this.saveFile)
        post.removeListener('file.saveAndQuit',this.saveAndQuit)
        post.removeListener('file.edit',this.editFile)
        post.removeListener('file.saveas',this.onSaveAs)
        post.removeListener('quit',this.quit)
        post.removeListener('file.change',this.onFileChange)
        post.removeListener('git.status',this.onGitStatus)
        post.removeListener('config.loaded',this.onConfigLoaded)
        post.removeListener('focus',this.onFocusName)
        ;(this.clippo != null ? this.clippo.stopWatch() : undefined)
        ;(this.dircol != null ? this.dircol.stop() : undefined)
        ;(this.title != null ? this.title.stop() : undefined)
        if ((this.editor != null ? this.editor.state.novim : undefined))
        {
            this.editor.state.clearYankFlash()
        }
        ;(this.git != null ? this.git.stop() : undefined)
        ;(this.indexer != null ? this.indexer.stop() : undefined)
        watcher.close()
        config.close()
        leak.stop()
        await this.session.close()
        if (!this.logfile.headless)
        {
            console.log(_k_.w2(`┗━━━━━━━━━━━━━━━━━━━━━━━━━━ ${_k_.b8(this.session.name)} ━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛`))
        }
        if ((msg != null))
        {
            if (msg.stack)
            {
                console.error(msg.stack)
            }
            console.error(`${_k_.y5(msg)}`)
        }
        ;(this.t != null ? this.t.detach() : undefined)
        if (global.ked === this)
        {
            delete global.ked
        }
        return await new Promise((function (resolve)
        {
            return this.logfile.close(resolve)
        }).bind(this))
    }

    KED.prototype["showEditor"] = function ()
    {
        this.editor.show()
        if (!config.get('zen.enable'))
        {
            this.title.show()
        }
        this.dircol.showIfActive()
        return this.funcol.showIfActive()
    }

    KED.prototype["hideEditor"] = function ()
    {
        this.editor.hide()
        this.title.hide()
        this.dircol.hide()
        return this.funcol.hide()
    }

    KED["run"] = async function (argv)
    {
        var k

        k = new KED(argv)
        if (!k.args.test)
        {
            if (k.args.headless)
            {
                await k.runHeadless()
            }
        }
        return k
    }

    KED.prototype["ready"] = async function ()
    {
        await mode.loaded
        clearTimeout(this.redrawId)
        this.showEditor()
        this.editor.grabFocus()
        return this.draw()
    }

    KED.prototype["toggleProfile"] = async function ()
    {
        var data, session, _226_25_

        if (this.profiling)
        {
            session = this.profiling
            this.profiling = null
            this.title.profiling = false
            this.redraw()
            data = await profile.cpuStop(session)
            this.profileFile = ((_226_25_=this.profileFile) != null ? _226_25_ : slash.path(_k_.dir(),'../../ked.cpuprofile'))
            await profile.save(data,this.profileFile)
            return this.logfile.write(profile.report(data).join('\n'))
        }
        else
        {
            this.title.profiling = true
            this.redraw()
            return this.profiling = await profile.cpuStart()
        }
    }

    KED.prototype["restart"] = function ()
    {
        var args, cmd, proc

        cmd = slash.path(_k_.dir(),'../../bin/ked_restart')
        args = [process.pid,process.execPath].concat(process.argv.slice(1))
        proc = spawn(cmd,args,{stdio:"inherit",detached:true,shell:true})
        return proc.unref()
    }

    KED.prototype["runHeadless"] = async function ()
    {
        var ended, step

        ended = new Promise((function (resolve)
        {
            return this.t.on('end',resolve)
        }).bind(this))
        if (this.currentLoad)
        {
            await this.currentLoad
        }
        if (this.t.input)
        {
            await ended
        }
        if (this.starting)
        {
            await this.starting
        }
        if (config.loaded)
        {
            await config.loaded
        }
        await mode.loaded
        if (this.t.live)
        {
            this.liveLabels = ['start']
            this.t.on('key',(function (combo)
            {
                this.liveLabels.push(combo)
                return this.redraw()
            }).bind(this))
            this.t.on('resize',(function ()
            {
                return this.liveLabels.push('resize')
            }).bind(this))
            this.draw()
            return
        }
        this.dump('start')
        var list = _k_.list(this.t.steps())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            step = list[_a_]
            this.t.play(step[1])
            await this.settle()
            this.dump(step[0])
        }
        return this.quit()
    }

    KED.prototype["settle"] = async function ()
    {
        var waited

        if (this.currentLoad)
        {
            await this.currentLoad
        }
        waited = 0
        while (this.loadingFile && waited < 5000)
        {
            await sleep(1)
            waited += 1
        }
        return await sleep(15)
    }

    KED.prototype["dump"] = function (label)
    {
        this.draw()
        return this.writeFrame(label)
    }

    KED.prototype["liveFrame"] = function ()
    {
        var label

        label = (!_k_.empty((this.liveLabels)) ? this.liveLabels.join(' ') : 'redraw')
        this.liveLabels = []
        return this.writeFrame(label)
    }

    KED.prototype["writeFrame"] = function (label)
    {
        var below, frame, i, info, rows, section, selected, text, _311_15_, _319_80_, _329_31_, _340_73_

        frame = this.t.out.join('')
        this.t.out = []
        this.vterm = ((_311_15_=this.vterm) != null ? _311_15_ : new vterm(this.t.cols(),this.t.rows()))
        this.vterm.resize(this.t.cols(),this.t.rows())
        if (this.t.live)
        {
            this.vterm.feedPlacements(frame)
        }
        else
        {
            this.vterm.feed(frame)
        }
        if ((this.editor.state.rectree != null))
        {
            selected = this.funcol.sheeditor.sheetree.current()
        }
        rows = (this.t.live ? dumpstate.ROWS : null)
        info = {label:label,state:this.editor.state,cells:this.editor.cells,file:this.currentFile,images:this.vterm.placements(),names:this.t.imgNames,cellh:(this.t.cellsz != null ? this.t.cellsz[1] : undefined),focus:this.focusName,selected:selected,logs:this.logfile.take()}
        section = dumpstate.section(info,rows)
        if (this.t.live)
        {
            below = ''
            for (i = 0; i < dumpstate.ROWS; i++)
            {
                below += `\x1b[${this.t.rows() + 1 + i};1H\x1b[2K` + (((_340_73_=section[i]) != null ? _340_73_ : ''))
            }
            process.stdout.write(frame + '\x1b[0m' + below)
            return
        }
        text = (this.args.colors ? this.vterm.colored() : this.vterm.text())
        return process.stdout.write('\n' + text.join('\n') + '\n' + section.join('\n') + '\n')
    }

    KED.prototype["startup"] = async function ()
    {
        var file

        if (this.args.test)
        {
            return
        }
        if (config.loaded)
        {
            await config.loaded
        }
        await this.session.loaded
        if (config.get('log.memory'))
        {
            leak.start(this.args)
        }
        if (this.args.fresh)
        {
            return
        }
        if (this.args.new)
        {
            return
        }
        if (_k_.empty(this.currentFile) && _k_.empty(this.loadingFile))
        {
            if (file = this.session.get("editor▸file"))
            {
                return await this.loadFile(file)
            }
            else
            {
                this.hideEditor()
                return this.menu.show(true)
            }
        }
    }

    KED.prototype["arrange"] = function ()
    {
        var dcw, fcw, h, th, w

        w = this.t.cols()
        h = this.t.rows()
        dcw = this.dircol.cells.cols
        fcw = this.funcol.cells.cols
        if (this.dircol.hidden() || !this.dircol.active)
        {
            dcw = 0
        }
        if (this.funcol.hidden() || !this.funcol.active)
        {
            fcw = 0
        }
        if (this.viewSizeDelta)
        {
            switch (this.viewSizeDelta.name)
            {
                case this.dircol.name:
                    dcw = this.dircol.cells.cols + this.viewSizeDelta.delta
                    break
                case this.funcol.name:
                    fcw = this.funcol.cells.cols + this.viewSizeDelta.delta
                    break
            }

            delete this.viewSizeDelta
        }
        th = (this.title.visible() ? 1 : 0)
        if (this.dircol.visible() && this.dircol.active)
        {
            this.dircol.layout(0,0,dcw,h)
        }
        if (this.funcol.visible() && this.funcol.active)
        {
            this.funcol.layout(w - fcw,th,fcw,h - th)
        }
        if (this.title.visible())
        {
            this.title.layout(dcw,0,w - dcw,1)
        }
        return this.editor.layout(dcw,th,w - dcw - fcw,h - th)
    }

    KED.prototype["onFocusName"] = function (name)
    {
        return this.focusName = name
    }

    KED.prototype["quit"] = async function (msg)
    {
        if (this.args.test)
        {
            console.error(`test instance: quit requested ${(msg != null ? msg : '')}`)
            return
        }
        await this.shutdown(msg)
        return process.exit(((msg != null) ? 1 : 0))
    }

    KED.prototype["setCurrentFile"] = function (path)
    {
        if (!_k_.empty(path))
        {
            this.currentFile = path
        }
        else
        {
            delete this.currentFile
        }
        return this.session.set('editor▸file',path)
    }

    KED.prototype["newFile"] = function (rectree)
    {
        var _418_25_, _428_22_

        this.setCurrentFile()
        this.title.setFile('')
        ;(view.currentPopup != null ? view.currentPopup.hide() : undefined)
        this.editor.state.clearSheet()
        this.editor.delRectree()
        this.editor.state.syntax.ext = 'txt'
        this.editor.state.loadLines([''])
        this.t.setCursor(0,0)
        this.t.setTitle('kėd')
        ;(this.editor.mapscr != null ? this.editor.mapscr.reload() : undefined)
        if (rectree)
        {
            this.editor.setRectree(rectree)
            this.editor.state.attachEditors()
            this.editor.state.redrawSheet()
        }
        post.emit('file.loaded',null)
        this.showEditor()
        this.editor.grabFocus()
        return this.redraw()
    }

    KED.prototype["newSheet"] = function ()
    {
        return this.newFile({children:[{bg:'#111',children:[{text:'md',lines:[''],x:2,y:1,r:2,b:1}]}]})
    }

    KED.prototype["onFileChange"] = function (event)
    {
        var _447_53_

        if (event.change === 'rename' && (event.oldPath != null) && slash.samePath(event.oldPath,this.currentFile))
        {
            this.setCurrentFile(event.path)
            this.reloadFile()
            return
        }
        if (event.path === this.currentFile)
        {
            switch (event.change)
            {
                case 'delete':
                    this.newFile()
                    break
                case 'modify':
                case 'rename':
                    this.reloadFile()
                    break
            }

        }
        if (KED.building)
        {
            return
        }
        if (this.args.headless)
        {
            return
        }
    }

    KED.prototype["onGitStatus"] = function ()
    {
        return git.diff(this.currentFile)
    }

    KED.prototype["onConfigLoaded"] = function (data)
    {
        var _484_20_

        if ((data != null ? (_484_20_=data.zen) != null ? _484_20_.enable : undefined : undefined))
        {
            return this.title.hide()
        }
        else
        {
            return this.title.show()
        }
    }

    KED.prototype["reloadFile"] = function ()
    {
        if (!_k_.empty(this.currentFile))
        {
            return this.loadFile(this.currentFile)
        }
        else
        {
            return this.newFile()
        }
    }

    KED.prototype["editFile"] = async function (file, force)
    {
        if (_k_.empty(file))
        {
            if (!!_k_.empty(this.currentFile))
            {
                post.emit('novim.error','no file name')
                return false
            }
            await this.reloadFile()
            return true
        }
        await this.loadFile(file)
        return true
    }

    KED.prototype["openFile"] = function (path, row, col, view)
    {
        this.currentLoad = this.loadFile(path,row,col,view)
        return this.editor.grabFocus()
    }

    KED.prototype["onQuicky"] = async function (path)
    {
        var file

        if (!_k_.empty(this.loadingFile))
        {
            return
        }
        if (slash.isAbsolute(path))
        {
            file = path
        }
        else
        {
            file = slash.absolute(path,slash.dir(this.currentFile))
        }
        if (slash.samePath(file,this.currentFile))
        {
            return
        }
        return await this.loadFile(file)
    }

    KED.prototype["openArguments"] = async function ()
    {
        var column, file, files, line, loading, paths

        ;[file,line,column] = slash.splitFileLine(this.args.options[0])
        loading = null
        if (line)
        {
            loading = this.loadFile(file,line - 1,column - 1)
        }
        else
        {
            loading = this.loadFile(file)
        }
        paths = this.args.options.slice(1).map(function (option)
        {
            return slash.splitFileLine(option)[0]
        })
        files = await fileutil.existingFiles(paths)
        filepos.addFiles(files)
        await loading
        return this.editor.grabFocus()
    }

    KED.prototype["loadFile"] = async function (p, row, col, view)
    {
        var absFile, colors, exists, ext, gitDir, mapsc, readingFile, rectree, reload, reloadCursor, reloadView, segls, start, sueData, text

        start = process.hrtime()
        if (slash.isAbsolute(p))
        {
            absFile = slash.absolute(p)
        }
        else
        {
            absFile = slash.path(process.cwd(),p)
        }
        reload = !_k_.empty(this.currentFile) && !(row != null) && slash.samePath(absFile,this.currentFile)
        if (reload)
        {
            reloadCursor = this.editor.state.mainCursor()
            reloadView = this.editor.state.s.view.asMutable()
        }
        if (slash.samePath(absFile,this.loadingFile))
        {
            return
        }
        this.loadingFile = absFile
        if (config.loaded)
        {
            await config.loaded
        }
        await mode.loaded
        exists = await nfs.fileExists(this.loadingFile)
        if (!exists)
        {
            this.loadMissingFile(absFile)
            return
        }
        this.loadingFile = await nfs.resolveSymlink(this.loadingFile)
        if (_k_.empty(this.loadingFile))
        {
            console.warn(`ked.loadFile - ${absFile} resolved to empty!`)
            return
        }
        _k_.assert("kode/ked/ked.kode", 587, 8, 'loadingFile' + " this.loadingFile", this.loadingFile)
        readingFile = this.loadingFile
        text = await nfs.readText(this.loadingFile)
        if (this.loadingFile !== readingFile)
        {
            return
        }
        this.setCurrentFile(this.loadingFile)
        _k_.assert("kode/ked/ked.kode", 599, 8, 'currentFile' + " this.currentFile", this.currentFile)
        delete this.loadingFile
        this.title.setFile(slash.tilde(this.currentFile))
        if (text === undefined)
        {
            text = '◯ binary ◯'
        }
        this.editor.state.clearSheet()
        if (slash.ext(this.currentFile) === 'sheet')
        {
            if (rectree = layout.pageOf(noon.parse(text)))
            {
                this.editor.setRectree(rectree)
                text = ''
            }
        }
        else
        {
            this.editor.delRectree()
        }
        sueData = sue.desue(text)
        text = sueData.text
        ;[colors,segls] = belt.colorSeglsForText(text)
        if (!_k_.empty(colors))
        {
            this.editor.state.syntax.setColors(colors)
        }
        else
        {
            ext = config.get('filetypes',{})[slash.file(this.currentFile)]
            ext = (ext != null ? ext : slash.ext(this.currentFile))
            this.editor.state.syntax.setExt(ext)
        }
        mapsc = this.editor.mapscr
        ;(mapsc != null ? mapsc.suspend() : undefined)
        this.editor.state.loadSegls(segls)
        this.editor.state.loadSue(sueData.sue)
        this.editor.gutter.clearChanges()
        this.title.time = process.hrtime(start)[1]
        if (reload)
        {
            this.editor.state.setView(reloadView)
            this.editor.state.setCursors([reloadCursor],{adjust:false})
        }
        else
        {
            mode.fileLoaded(this.editor.state,this.currentFile,row,col,view)
        }
        ;(mapsc != null ? mapsc.resume() : undefined)
        post.emit('file.loaded',this.currentFile)
        if (config.get('novim.autoStart'))
        {
            if (!mode.isActive(this.editor.state,'novim'))
            {
                this.editor.state.toggleMode('novim')
            }
        }
        this.showEditor()
        this.redraw()
        this.indexer.index(this.currentFile,{ext:this.editor.state.syntax.ext})
        prjcts.index(this.currentFile)
        git.diff(this.currentFile)
        watcher.watch(this.currentFile)
        this.t.setTitle(slash.file(this.title.file))
        this.saveSessionFile(this.currentFile,'loaded')
        if (gitDir = await git.dir(this.currentFile))
        {
            watcher.watch(slash.path(gitDir,'.git/refs/heads'),{recursive:false})
        }
        return this
    }

    KED.prototype["loadMissingFile"] = function (path)
    {
        var ext

        this.editor.state.clearSheet()
        this.editor.delRectree()
        this.setCurrentFile(path)
        _k_.assert("kode/ked/ked.kode", 677, 8, 'currentFile' + " this.currentFile", this.currentFile)
        delete this.loadingFile
        this.title.setFile(slash.tilde(this.currentFile))
        ext = config.get('filetypes',{})[slash.file(this.currentFile)]
        ext = (ext != null ? ext : slash.ext(this.currentFile))
        this.editor.state.syntax.setExt(ext)
        this.editor.state.loadLines([''])
        this.editor.gutter.clearChanges()
        filepos.addFiles([this.currentFile])
        post.emit('file.loaded',this.currentFile)
        this.showEditor()
        this.editor.grabFocus()
        this.t.setCursor(0,0)
        this.t.setTitle(slash.file(this.currentFile))
        this.redraw()
        this.saveSessionFile(this.currentFile,'loaded')
        return this
    }

    KED.prototype["saveFile"] = async function (file)
    {
        var path, result, text

        text = this.editor.state.getText()
        path = (file != null ? file : this.currentFile)
        if (_k_.empty(path))
        {
            post.emit('novim.error','no file name')
            return false
        }
        text = this.textForSave(path,text)
        result = await nfs.write(path,text)
        if ((result != null ? result.error : undefined))
        {
            post.emit('novim.error',`can't open file for writing: ${path}`)
            return false
        }
        if (path === this.currentFile)
        {
            this.editor.state.clearHistory()
            this.redraw()
            this.saveSessionFile(this.currentFile,'saved')
        }
        return true
    }

    KED.prototype["textForSave"] = function (path, text)
    {
        var areas, _735_73_, _737_36_

        if ((this.editor.state.rectree != null) && slash.ext(path) === 'sheet')
        {
            return layout.sourceOf(this.editor.state.rectree)
        }
        areas = ((_737_36_=this.editor.state.s.sue) != null ? _737_36_ : [])
        areas = areas.concat(sue.areasForColors(this.editor.state.s.colors))
        areas = areas.concat(this.editor.state.wrapAreas())
        return sue.ensue(text,areas)
    }

    KED.prototype["saveAndQuit"] = async function (file)
    {
        var saved

        saved = await this.saveFile(file)
        if (!saved)
        {
            return
        }
        return this.quit()
    }

    KED.prototype["saveSessionFile"] = function (file, type)
    {
        frecent.fileAction(file,type)
        return this.session.set('files▸recent',frecent.store('file'))
    }

    KED.prototype["saveAs"] = function ()
    {
        var dir, file

        dir = process.cwd()
        file = ''
        if (!_k_.empty(this.currentFile))
        {
            dir = slash.dir(this.currentFile)
            file = slash.file(this.currentFile)
        }
        return this.saveas.showDialog(dir,file)
    }

    KED.prototype["onSaveAs"] = async function (path)
    {
        var text

        text = kseg.str(this.editor.state.s.lines)
        text = this.textForSave(path,text)
        await nfs.write(path,text)
        this.editor.state.clearHistory()
        this.setCurrentFile(path)
        this.title.setFile(slash.tilde(path))
        this.t.setTitle(slash.file(path))
        this.editor.gutter.clearChanges()
        this.editor.state.syntax.setExt(slash.ext(path))
        this.editor.state.syntax.clear()
        this.editor.state.syntax.setSegls(this.editor.state.s.lines)
        this.indexer.index(path)
        prjcts.index(path)
        git.diff(path)
        watcher.watch(path)
        this.saveSessionFile(path,'saved')
        return this.redraw()
    }

    KED.prototype["onMouse"] = function (event)
    {
        var handler, redraw, ret

        if (event.type === 'wheel')
        {
            var list = _k_.list(this.wheelHandlers)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                handler = list[_a_]
                if (ret = handler.onWheel(event))
                {
                    if (ret.redraw === true)
                    {
                        this.redraw()
                    }
                    return
                }
            }
            return
        }
        redraw = false
        var list1 = _k_.list(this.mouseHandlers)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            handler = list1[_b_]
            if (ret = handler.onMouse(event))
            {
                event.handled = true
                if (ret.redraw === true)
                {
                    redraw = true
                }
                if (event.type !== 'move' || handler.isPopup)
                {
                    break
                }
            }
        }
        if (event.button === 'right' && event.type === 'press' && event.count === 1)
        {
            var list2 = _k_.list(this.contextHandlers)
            for (var _c_ = 0; _c_ < list2.length; _c_++)
            {
                handler = list2[_c_]
                if (!handler.hover)
                {
                    continue
                }
                if (ret = handler.onContext(event))
                {
                    if (ret.redraw === true)
                    {
                        redraw = true
                    }
                    break
                }
            }
        }
        if (redraw)
        {
            return this.redraw()
        }
    }

    KED.prototype["showFinderOrSearcher"] = function ()
    {
        if (this.finder.visible() && !_k_.empty(this.finder.input.current()))
        {
            return this.searcher.show(this.finder.input.current())
        }
        else
        {
            return this.finder.show()
        }
    }

    KED.prototype["showFileposHistory"] = function ()
    {
        var files, scx, scy

        if (filepos.fileposl.length > 1)
        {
            files = filepos.fileposl.map(function (fp)
            {
                return fp[0]
            })
            files = files.reverse()
            if (filepos.offset === 0)
            {
                files.shift()
            }
            scx = parseInt(this.screen.cols / 2)
            scy = parseInt(this.screen.rows / 2)
            return post.emit('droop.show',{files:files,pos:[scx,scy - 6]})
        }
    }

    KED.prototype["onKey"] = function (key, event)
    {
        var handler, result

        switch (key)
        {
            case "cmd+[":
                return post.emit('dircol.show')

            case "cmd+]":
                return post.emit('funcol.show')

            case "alt+cmd+[":
                return post.emit('dircol.toggle')

            case "alt+cmd+]":
                return post.emit('funcol.toggle')

            case 'shift+cmd+[':
                return post.emit('dircol.reveal',this.currentFile)

            case 'alt+q':
            case 'ctrl+q':
            case 'cmd+q':
                return this.quit()

            case 'ctrl+s':
            case 'cmd+s':
                if (!this.funcol.colorpicker.hasFocus())
                {
                    return this.saveFile()
                }
                break
            case 'shift+cmd+s':
            case 'shift+ctrl+s':
                return this.saveAs()

            case 'alt+1':
                return post.emit('filepos.goBackward')

            case 'alt+2':
                return post.emit('filepos.goForward')

            case 'cmd+1':
            case 'ctrl+1':
                return post.emit('filepos.swapPrevious')

            case 'alt+h':
                return this.showFileposHistory()

            case 'ctrl+r':
            case 'cmd+r':
                return this.reloadFile()

            case 'cmd+n':
            case 'ctrl+n':
                return this.newFile()

            case 'shift+cmd+n':
            case 'shift+ctrl+n':
                return this.newSheet()

            case 'alt+m':
                return this.menu.show()

            case 'cmd+p':
            case 'ctrl+p':
                return this.quicky.showProjectFiles()

            case 'alt+cmd+p':
            case 'shift+cmd+p':
            case 'shift+ctrl+p':
                return this.quicky.showRecentFiles(this.currentFile)

            case 'cmd+f':
            case 'ctrl+f':
                return this.showFinderOrSearcher()

            case 'shift+cmd+f':
            case 'shift+ctrl+f':
                return this.searcher.show()

            case 'shift+cmd+r':
            case 'shift+ctrl+r':
                return this.replacer.show()

            case 'shift+cmd+v':
            case 'shift+ctrl+v':
                return this.clippo.show()

            case 'alt+o':
                return this.editor.jumpToCounterpart()

            case 'cmd+m':
            case 'cmd+;':
            case 'cmd+space':
                return this.macro.show()

            case 'cmd+.':
            case 'ctrl+.':
                return this.browse.gotoDir(slash.dir(this.currentFile))

            case 'cmd+o':
            case 'ctrl+o':
                return post.emit('browse.dir',process.cwd())

            case 'cmd+i':
                return post.emit('differ.status')

            case 'alt+c':
                return post.emit('colorpicker.show')

            case 'alt+u':
                return post.emit('uniko.show')

            case 'alt+p':
                return this.toggleProfile()

        }

        var list = _k_.list(this.keyHandlers)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            handler = list[_a_]
            if (handler.hidden() || handler.collapsed())
            {
                continue
            }
            result = handler.onKey(key,event)
            if ((result != null ? result.redraw : undefined) !== false)
            {
                this.redraw()
            }
            if (result)
            {
                return
            }
        }
        switch (key)
        {
            case 'alt+,':
                return this.goToPrevFunc()

            case 'alt+.':
                return this.goToNextFunc()

        }

    }

    KED.prototype["onPaste"] = function (text)
    {
        return this.fakeKey('cmd+v')
    }

    KED.prototype["fakeKey"] = function (combo)
    {
        return this.onKey(combo,keyinfo.forCombo(combo))
    }

    KED.prototype["goToPrevFunc"] = function ()
    {
        if (this.searcher.visible())
        {
            return this.searcher.selectPrevFileHeader()
        }
        if (this.replacer.visible())
        {
            return this.replacer.selectPrevFileHeader()
        }
        return post.emit('goto.line',this.funcol.funtree.lineIndexOfPrevFunc(),'ind','topDelta')
    }

    KED.prototype["goToNextFunc"] = function ()
    {
        var nextFuncLine

        if (this.searcher.visible())
        {
            return this.searcher.selectNextFileHeader()
        }
        if (this.replacer.visible())
        {
            return this.replacer.selectNextFileHeader()
        }
        if (nextFuncLine = this.funcol.funtree.lineIndexOfNextFunc())
        {
            return post.emit('goto.line',nextFuncLine,'ind','topDelta')
        }
    }

    KED.prototype["onViewSize"] = function (name, side, delta)
    {
        this.viewSizeDelta = {name:name,side:side,delta:delta}
        return this.redraw()
    }

    KED.prototype["onResize"] = function (cols, rows, size, cellsz)
    {
        var mcw, _943_22_

        mcw = parseInt(cols / 6)
        rounded.cache = {}
        if (mcw >= 16)
        {
            this.dircol.cells.cols = mcw
            this.funcol.cells.cols = mcw
            this.dircol.showIfActive()
            this.funcol.showIfActive()
        }
        else
        {
            this.dircol.hide()
            this.funcol.hide()
        }
        squares.onResize(cols,rows,size,cellsz)
        sircels.onResize(cols,rows,size,cellsz)
        this.redraw()
        return (this.editor.mapscr != null ? this.editor.mapscr.onResize() : undefined)
    }

    KED.prototype["onInputPopup"] = function (opt)
    {
        this.input.set(opt.text)
        this.input.state.moveCursors('eol')
        this.input.layout(opt.x,opt.y,opt.w,1)
        this.input.grabFocus()
        this.input.orig = opt.text
        this.input.cb = opt.cb
        return this.redraw()
    }

    KED.prototype["onInputAction"] = function (action, event)
    {
        switch (action)
        {
            case 'submit':
                if (_k_.isFunc(this.input.cb))
                {
                    this.input.cb(this.input.current())
                }
                return this.input.hide()

            case 'cancel':
                if (_k_.isFunc(this.input.cb))
                {
                    this.input.cb(this.input.orig)
                }
                return this.input.hide()

        }

    }

    KED.prototype["redraw"] = function ()
    {
        if (this.quitting)
        {
            return
        }
        clearTimeout(this.redrawId)
        return this.redrawId = setTimeout(this.draw,8)
    }

    KED.prototype["draw"] = function ()
    {
        var editorDrawn, editorRect, erases, start, _1027_47_

        if (this.quitting)
        {
            return
        }
        start = process.hrtime()
        editorRect = this.editor.cells.rect()
        this.t.syncStart()
        this.title.gutter = this.editor.state.gutterCols()
        this.screen.init()
        this.arrange()
        editorDrawn = this.menu.greet.hidden() && !this.differ.visible() && !this.editor.hidden()
        if (this.menu.greet.hidden())
        {
            if (!this.differ.visible())
            {
                this.editor.draw()
            }
            this.title.draw()
            this.dircol.draw()
            this.funcol.draw()
        }
        this.menu.draw()
        this.macro.draw()
        this.quicky.draw()
        this.browse.draw()
        this.saveas.draw()
        this.droop.draw()
        this.finder.draw()
        this.searcher.draw()
        this.replacer.draw()
        this.clippo.draw()
        this.differ.draw()
        this.context.draw()
        this.input.draw()
        erases = this.screen.eraseRects
        this.screen.render()
        this.t.removeImgs()
        if (editorDrawn)
        {
            this.editor.showCursorsOutsideRects(erases)
        }
        this.t.syncEnd()
        if (this.t.live && (this.liveLabels != null))
        {
            this.liveFrame()
        }
        this.title.time = process.hrtime(start)[1]
        if (!(_k_.eql(editorRect, this.editor.cells.rect())))
        {
            return post.emit('editor.resize')
        }
    }

    return KED
})()

export default KED.run;
if (((globalThis.process != null ? globalThis.process.argv : undefined) != null) && import.meta.filename === process.argv[1])
{
    KED.run()
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia2VkLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2tlZC9rZWQua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNPLFVBQUE7SUFBYTtJQUFRO0lBQUs7SUFBTTtJQUFLO0lBQUs7SUFBSztJQUFJO0lBQU07SUFBUTtJQUFLOztPQUN6RCxhQUFkO09BQXFCLGNBQXJCOztPQUNjLGNBQWQ7T0FBc0IsY0FBdEI7T0FBOEIsV0FBOUI7T0FBbUMsY0FBbkM7T0FBMkMsVUFBM0M7T0FBK0MsYUFBL0M7T0FBc0QsZ0JBQXREO09BQWdFLFdBQWhFO09BQXFFLGVBQXJFOztPQUNjLGNBQUE7T0FBUSxjQUFBO09BQVEsY0FBQTs7T0FDaEIsV0FBVDs7T0FDUyxXQUFkO09BQW1CLFlBQW5COztPQUNjLFVBQVQ7T0FBYSxhQUFiOztPQUNTLGNBQVI7O09BQ1EsV0FBVDtPQUFjLFlBQWQ7O09BQ1MsWUFBVDs7T0FDUyxpQkFBVDs7T0FDUyxhQUFSO09BQWUsV0FBZjtPQUFvQixZQUFwQjs7T0FDUSxjQUFSO09BQWdCLFdBQWhCO09BQXFCLFlBQXJCO09BQTJCLGFBQTNCO09BQWtDLGVBQWxDO09BQTJDLGVBQTNDO09BQW9ELGFBQXBEO09BQTJELGFBQTNEOztPQUNRLGFBQVQ7T0FBZ0IsYUFBaEI7T0FBdUIsYUFBdkI7T0FBOEIsYUFBOUI7T0FBcUMsWUFBckM7T0FBMkMsYUFBM0M7O09BQ1Asb0JBQUE7SUFBZ0I7SUFBTTs7O0FBRXpCLE9BQUQ7O2FBRUksS0FBRzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFFQyxPQUFPLE1BQU07UUFFYixLQUFDLFVBQVU7UUFDWCxLQUFDLE9BQU8sS0FBSzs7Ozs7Ozs7Ozs7R0FhTCxRQUFRLEtBQUssU0FBUyxRQUFRLEtBQUMsUUFBUSxLQUFLO1lBRTNCLEtBQUMsS0FBSyxRQUFRLEtBQUMsS0FBSyxRQUFRLEtBQUMsS0FBSzs7WUFBM0QsS0FBQyxLQUFLLFdBQVc7O2FBRVYsS0FBQyxLQUFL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
//# sourceURL=../../kode/ked/ked.kode
