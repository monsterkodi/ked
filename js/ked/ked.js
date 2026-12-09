var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, assert: function (f,l,c,m,t) { if (!t) {console.log(f + ':' + l + ':' + c + ' ▴ ' + m)}}, isFunc: function (o) {return typeof o === 'function'}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}};_k_.y5=_k_.k.F256(_k_.k.y(5))

var CLAUDE_TAB, FRAME_MS, KED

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
import fishy from "./util/fishy.js"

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

import ide from "./mcp/ide.js"

import child_process from "child_process"
let exec = child_process.exec

FRAME_MS = 16
CLAUDE_TAB = '✻ [Claude Code] '

KED = (function ()
{
    function KED (argv)
    {
        var restarted, watchingClipboard

        this["draw"] = this["draw"].bind(this)
        this["redrawWait"] = this["redrawWait"].bind(this)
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
        this["openTab"] = this["openTab"].bind(this)
        this["editFile"] = this["editFile"].bind(this)
        this["reloadFile"] = this["reloadFile"].bind(this)
        this["onConfigLoaded"] = this["onConfigLoaded"].bind(this)
        this["onGitStatus"] = this["onGitStatus"].bind(this)
        this["rebuild"] = this["rebuild"].bind(this)
        this["onFileChange"] = this["onFileChange"].bind(this)
        this["newSheet"] = this["newSheet"].bind(this)
        this["loadTab"] = this["loadTab"].bind(this)
        this["loadTabAt"] = this["loadTabAt"].bind(this)
        this["restoreTabs"] = this["restoreTabs"].bind(this)
        this["saveTabs"] = this["saveTabs"].bind(this)
        this["closeDiffTabs"] = this["closeDiffTabs"].bind(this)
        this["closeDiffTab"] = this["closeDiffTab"].bind(this)
        this["decideDiff"] = this["decideDiff"].bind(this)
        this["saveOrAccept"] = this["saveOrAccept"].bind(this)
        this["reloadOrReject"] = this["reloadOrReject"].bind(this)
        this["showDiffTab"] = this["showDiffTab"].bind(this)
        this["diffTabData"] = this["diffTabData"].bind(this)
        this["openDiffTab"] = this["openDiffTab"].bind(this)
        this["cycleTab"] = this["cycleTab"].bind(this)
        this["closeAllTabs"] = this["closeAllTabs"].bind(this)
        this["closeTab"] = this["closeTab"].bind(this)
        this["newTab"] = this["newTab"].bind(this)
        this["newFile"] = this["newFile"].bind(this)
        this["setCurrentFile"] = this["setCurrentFile"].bind(this)
        this["onHangup"] = this["onHangup"].bind(this)
        this["quit"] = this["quit"].bind(this)
        this["onFocusName"] = this["onFocusName"].bind(this)
        this["arrange"] = this["arrange"].bind(this)
        this["onProjectIndexed"] = this["onProjectIndexed"].bind(this)
        this["mentionToClaude"] = this["mentionToClaude"].bind(this)
        this["startIde"] = this["startIde"].bind(this)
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
            process.on('SIGHUP',this.onHangup)
        }
        restarted = process.env.KED_SESSION
        delete process.env.KED_SESSION
        if (process.env.KED_IDE_PORT)
        {
            this.ideRestart = {port:parseInt(process.env.KED_IDE_PORT),token:process.env.KED_IDE_TOKEN}
        }
        delete process.env.KED_IDE_PORT
        delete process.env.KED_IDE_TOKEN
        this.session = new session(Object.assign({},this.args,{name:restarted}))
        this.logfile = new logfile(this.session.name,this.args)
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
        post.on('tab.load',this.loadTab)
        post.on('file.reload',this.reloadFile)
        post.on('file.open',this.openFile)
        post.on('file.openTab',this.openTab)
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
        if (restarted)
        {
            post.emit('message',{info:'',symbol:'✔',fg:'#0f0'})
        }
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
        if (this.down)
        {
            return
        }
        this.down = true
        this.quitting = true
        clearTimeout(this.redrawId)
        process.removeListener('uncaughtException',this.quit)
        process.removeListener('SIGHUP',this.onHangup)
        post.removeListener('redraw',this.redraw)
        post.removeListener('window.focus',this.redraw)
        post.removeListener('window.blur',this.redraw)
        post.removeListener('input.popup',this.onInputPopup)
        post.removeListener('view.size',this.onViewSize)
        post.removeListener('quicky',this.onQuicky)
        post.removeListener('file.new',this.newFile)
        post.removeListener('tab.load',this.loadTab)
        post.removeListener('file.reload',this.reloadFile)
        post.removeListener('file.open',this.openFile)
        post.removeListener('file.openTab',this.openTab)
        post.removeListener('file.save',this.saveFile)
        post.removeListener('file.saveAndQuit',this.saveAndQuit)
        post.removeListener('file.edit',this.editFile)
        post.removeListener('file.saveas',this.onSaveAs)
        post.removeListener('quit',this.quit)
        post.removeListener('file.change',this.onFileChange)
        post.removeListener('git.status',this.onGitStatus)
        post.removeListener('config.loaded',this.onConfigLoaded)
        post.removeListener('focus',this.onFocusName)
        post.removeListener('project.indexed',this.onProjectIndexed)
        await (this.ide != null ? this.ide.stop() : undefined)
        if (this.title && !this.args.test)
        {
            this.saveTabs()
        }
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
        var data, session, _248_25_

        if (this.profiling)
        {
            session = this.profiling
            this.profiling = null
            this.title.profiling = false
            this.redraw()
            data = await profile.cpuStop(session)
            this.profileFile = ((_248_25_=this.profileFile) != null ? _248_25_ : slash.path(_k_.dir(),'../../ked.cpuprofile'))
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

    KED.prototype["restart"] = async function ()
    {
        var args, env

        if (this.args.headless)
        {
            return
        }
        if (this.editor.state.isDirty() || this.title.titletabs.anyDirty())
        {
            post.emit('message',{error:'unsaved changes'})
            return
        }
        await this.shutdown()
        args = [process.execPath].concat(process.execArgv,[process.argv[1]])
        env = Object.assign({},process.env,{KED_SESSION:this.session.name})
        if ((this.ide != null ? this.ide.port : undefined))
        {
            env.KED_IDE_PORT = `${this.ide.port}`
            env.KED_IDE_TOKEN = this.ide.token
        }
        return process.execve(process.execPath,args,env)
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
        var below, frame, i, info, rows, section, selected, text, _343_15_, _372_73_

        frame = this.t.out.join('')
        this.t.out = []
        this.vterm = ((_343_15_=this.vterm) != null ? _343_15_ : new vterm(this.t.cols(),this.t.rows()))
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
                below += `\x1b[${this.t.rows() + 1 + i};1H\x1b[2K` + (((_372_73_=section[i]) != null ? _372_73_ : ''))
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
        await this.startIde()
        if (!this.args.headless)
        {
            watcher.watch(slash.path(_k_.dir(),'../../kode'))
        }
        if (this.args.fresh)
        {
            return
        }
        this.restoreTabs()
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

    KED.prototype["startIde"] = async function ()
    {
        if (this.args.headless || !config.get('ide.enable'))
        {
            return
        }
        this.ide = new ide(Object.assign({log:true,version:this.version,folders:Object.keys(prjcts.projects),diagnostics:config.get('fishy.ipc')},this.ideRestart))
        post.on('project.indexed',this.onProjectIndexed)
        this.ide.track(this.editor.state,this)
        return await this.ide.start()
    }

    KED.prototype["mentionToClaude"] = function ()
    {
        if (!(this.ide != null ? this.ide.mention() : undefined))
        {
            return post.emit('message',{error:ide.NOT_CONNECTED})
        }
    }

    KED.prototype["onProjectIndexed"] = function (prjPath)
    {
        if (!this.ide || _k_.in(prjPath,this.ide.folders))
        {
            return
        }
        return this.ide.setFolders(this.ide.folders.concat([prjPath]))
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

    KED.prototype["onHangup"] = function ()
    {
        return this.quit()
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

    KED.prototype["newTab"] = function ()
    {
        this.title.titletabs.park(this.currentFile)
        return this.newFile()
    }

    KED.prototype["closeTab"] = function ()
    {
        var tab

        if ((this.title.titletabs.active != null ? this.title.titletabs.active.kind : undefined) === 'diff')
        {
            return this.decideDiff(false)
        }
        if (this.editor.state.isDirty() && this.closeArmed !== 'closeTab')
        {
            this.closeArmed = 'closeTab'
            post.emit('message',{error:'unsaved, shift+cmd+t again to close'})
            return
        }
        delete this.closeArmed
        if (tab = this.title.titletabs.tabs[0])
        {
            return this.loadTab(tab,'drop')
        }
        else
        {
            this.title.titletabs.fresh()
            return this.newFile()
        }
    }

    KED.prototype["closeAllTabs"] = function ()
    {
        if (this.title.titletabs.anyDirty() && this.closeArmed !== 'closeAllTabs')
        {
            this.closeArmed = 'closeAllTabs'
            post.emit('message',{error:'unsaved tabs, shift+alt+cmd+t again to close'})
            return
        }
        delete this.closeArmed
        this.title.titletabs.clear()
        return this.redraw()
    }

    KED.prototype["cycleTab"] = function (dir)
    {
        var tabs

        tabs = this.title.titletabs.tabs
        if (_k_.empty(tabs))
        {
            return
        }
        if (dir > 0)
        {
            return this.loadTab(tabs.slice(-1)[0],'first')
        }
        else
        {
            return this.loadTab(tabs[0],'last')
        }
    }

    KED.prototype["openDiffTab"] = async function (diff)
    {
        var data, decided, label, tab

        this.closeDiffTab(diff.name)
        data = await this.diffTabData(diff)
        label = (diff.name.startsWith(CLAUDE_TAB) ? diff.name.slice(CLAUDE_TAB.length) : diff.name)
        tab = {kind:'diff',name:diff.name,dir:slash.dir(diff.file),diff:data,label:label}
        decided = new Promise(function (resolve)
        {
            return tab.decide = resolve
        })
        this.title.titletabs.tabs.unshift(tab)
        await this.loadTab(tab)
        return {decided:decided}
    }

    KED.prototype["diffTabData"] = async function (diff)
    {
        var exists, fpatch, old, patch, rel, text

        text = await git.diffNoIndex(diff.file,diff.text)
        patch = belt.patchForGitDiff(text,config.get('diff.similarity',0.4))
        rel = diff.file.replace(/^\//,'')
        var list = _k_.list(patch)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            fpatch = list[_a_]
            if ((fpatch.oldPath != null))
            {
                fpatch.oldPath = rel
            }
            if ((fpatch.newPath != null))
            {
                fpatch.newPath = rel
            }
        }
        exists = await nfs.fileExists(diff.file)
        old = ''
        if (exists)
        {
            old = await nfs.read(diff.file)
        }
        return {patch:patch,root:'/',sources:[{old:old,new:diff.text}],solo:!exists}
    }

    KED.prototype["showDiffTab"] = async function (opt)
    {
        var data, files, gitDir, label, name, tab, tabs, _570_35_, _570_50_, _577_24_, _577_35_, _577_65_, _578_24_

        gitDir = await git.dir(((_570_35_=opt.repo) != null ? _570_35_ : ((_570_50_=this.currentFile) != null ? _570_50_ : process.cwd())))
        if (_k_.empty(gitDir))
        {
            return {error:`not in a git repo: ${opt.repo}`}
        }
        data = await this.differ.patchData(opt.rev,opt.paths,gitDir)
        if (data.error)
        {
            return data
        }
        files = data.patch.map(function (fpatch)
        {
            var _574_64_

            return {path:(((_574_64_=fpatch.newPath) != null ? _574_64_ : fpatch.oldPath)),status:fpatch.status}
        })
        if (_k_.empty(files))
        {
            return {files:files}
        }
        label = ((_577_24_=opt.tab) != null ? _577_24_ : [((_577_35_=opt.rev) != null ? _577_35_ : 'changes')].concat(((_577_65_=opt.paths) != null ? _577_65_ : [])).join(' '))
        name = ((_578_24_=opt.tab) != null ? _578_24_ : `git ${gitDir} ${label}`)
        tab = {kind:'diff',name:name,dir:gitDir,label:label,diff:{patch:data.patch,root:gitDir,sources:data.sources,solo:false}}
        tabs = this.title.titletabs
        tabs.tabs.unshift(tab)
        await this.loadTab(tab)
        tabs.tabs = tabs.tabs.filter(function (other)
        {
            return other.kind !== 'diff' || (other.decide != null) || other.name !== tab.name
        })
        tabs.adjustText()
        return {files:files}
    }

    KED.prototype["reloadOrReject"] = function ()
    {
        var active

        active = this.title.titletabs.active
        if ((active != null ? active.kind : undefined) === 'diff')
        {
            if (active.decide)
            {
                return this.decideDiff(false)
            }
        }
        else
        {
            return this.reloadFile()
        }
    }

    KED.prototype["saveOrAccept"] = function ()
    {
        var active

        active = this.title.titletabs.active
        if ((active != null ? active.kind : undefined) === 'diff')
        {
            if (active.decide)
            {
                return this.decideDiff(true)
            }
        }
        else
        {
            return this.saveFile()
        }
    }

    KED.prototype["decideDiff"] = function (accepted)
    {
        var active, tab

        active = this.title.titletabs.active
        if ((active != null ? active.kind : undefined) !== 'diff')
        {
            return
        }
        if (active.decide)
        {
            active.decide(((accepted ? 'accept' : 'reject')))
        }
        this.title.titletabs.active = null
        if (tab = this.title.titletabs.tabs[0])
        {
            return this.loadTab(tab,'drop')
        }
        else
        {
            mode.stop(this.editor.state,'delta')
            this.title.titletabs.fresh()
            return this.newFile()
        }
    }

    KED.prototype["closeDiffTab"] = function (name)
    {
        var tab, tabs

        tabs = this.title.titletabs
        if ((tabs.active != null ? tabs.active.decide : undefined) && tabs.active.name === name)
        {
            this.decideDiff(false)
            return true
        }
        if (tab = tabs.diffTab(name))
        {
            tabs.tabs.splice(tabs.tabs.indexOf(tab),1)
            tab.decide('reject')
            tabs.adjustText()
            this.redraw()
            return true
        }
        return false
    }

    KED.prototype["closeDiffTabs"] = function ()
    {
        var closed, tab

        closed = 0
        var list = _k_.list(this.title.titletabs.diffTabs())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            tab = list[_a_]
            if (this.closeDiffTab(tab.name))
            {
                closed += 1
            }
        }
        if ((this.title.titletabs.active != null ? this.title.titletabs.active.decide : undefined))
        {
            if (this.closeDiffTab(this.title.titletabs.active.name))
            {
                closed += 1
            }
        }
        return closed
    }

    KED.prototype["saveTabs"] = function ()
    {
        return this.session.set('editor▸tabs',this.title.titletabs.paths())
    }

    KED.prototype["restoreTabs"] = function ()
    {
        return this.title.titletabs.restore(this.session.get('editor▸tabs'))
    }

    KED.prototype["loadTabAt"] = function (index)
    {
        if (this.title.titletabs.tabs[index])
        {
            return this.loadTab(this.title.titletabs.tabs[index])
        }
    }

    KED.prototype["loadTab"] = async function (tab, at = 'first')
    {
        var _675_41_

        if (!this.title.titletabs.load(tab,this.currentFile,at))
        {
            return
        }
        if (!tab.state && tab.kind !== 'diff')
        {
            await this.loadFile(tab.file)
            return
        }
        this.setCurrentFile(tab.file)
        if (tab.kind === 'diff')
        {
            this.title.setDiff(slash.tilde(tab.dir),tab.label)
            this.t.setTitle(tab.label)
        }
        else if (tab.file)
        {
            this.title.setFile(slash.tilde(tab.file))
            this.t.setTitle(slash.file(tab.file))
        }
        else
        {
            this.title.setFile('')
            this.t.setTitle('kėd')
        }
        this.editor.gutter.clearChanges()
        if (tab.kind === 'diff')
        {
            if (!mode.isActive(this.editor.state,'delta'))
            {
                mode.start(this.editor.state,'delta')
            }
            mode.get(this.editor.state,'delta').setPatch(tab.diff.patch,tab.diff.root,tab.diff.sources,tab.diff.solo)
        }
        else
        {
            mode.textLoaded(this.editor.state,tab.file)
        }
        ;(this.editor.mapscr != null ? this.editor.mapscr.reload() : undefined)
        post.emit('file.loaded',((_675_41_=tab.file) != null ? _675_41_ : null))
        if (tab.file)
        {
            git.diff(tab.file)
            watcher.watch(tab.file)
        }
        this.showEditor()
        this.editor.grabFocus()
        this.redraw()
        if (tab.stale)
        {
            delete tab.stale
            if (!this.editor.state.isDirty())
            {
                return await this.reloadFile()
            }
        }
    }

    KED.prototype["newSheet"] = function ()
    {
        return this.newFile({children:[{bg:'#111',children:[{text:'md',lines:[''],x:2,y:1,r:2,b:1}]}]})
    }

    KED.prototype["onFileChange"] = function (event)
    {
        this.title.titletabs.fileChanged(event)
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
        if (this.args.headless)
        {
            return
        }
        if (!(_k_.in(event.change,['modify','rename','create'])))
        {
            return
        }
        if (!(_k_.in(slash.ext(event.path),['kode','noon'])))
        {
            return
        }
        if (slash.file(event.path) === 'index.noon')
        {
            return
        }
        if (!event.path.startsWith(slash.path(_k_.dir(),'../../kode/')))
        {
            return
        }
        return this.rebuild()
    }

    KED.prototype["rebuild"] = function ()
    {
        var cmd, kk, root

        if (this.building)
        {
            this.buildAgain = true
            return
        }
        this.building = true
        this.buildAgain = false
        root = slash.path(_k_.dir(),'../..')
        kk = slash.path(root,'kk')
        cmd = `${kk} -k && ${kk} -tP ked`
        post.emit('message',{info:'building…',timeout:0})
        return exec(cmd,{cwd:root},(function (err, stdout, stderr)
        {
            this.building = false
            if (this.down)
            {
                return
            }
            if (this.buildAgain)
            {
                return this.rebuild()
            }
            if (err || stdout.includes('failed to transpile'))
            {
                post.emit('message',{error:'build failed'})
                if (!_k_.empty(stdout))
                {
                    console.log(stdout)
                }
                if (!_k_.empty(stderr))
                {
                    console.log(stderr)
                }
                return
            }
            return post.emit('message',{info:'alt+R',timeout:0,symbol:'↻'})
        }).bind(this))
    }

    KED.prototype["onGitStatus"] = function ()
    {
        return git.diff(this.currentFile)
    }

    KED.prototype["onConfigLoaded"] = function (data)
    {
        var _749_20_

        if ((data != null ? (_749_20_=data.zen) != null ? _749_20_.enable : undefined : undefined))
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
                post.emit('message',{error:'no file name'})
                return false
            }
            await this.reloadFile()
            return true
        }
        await this.loadFile(file)
        return true
    }

    KED.prototype["openTab"] = async function (path)
    {
        if (this.currentFile && slash.samePath(path,this.currentFile))
        {
            return
        }
        if (!this.title.titletabs.tabFor(path))
        {
            if (this.currentFile || this.editor.state.isDirty())
            {
                this.newTab()
            }
        }
        return await this.openFile(path)
    }

    KED.prototype["openFile"] = async function (path, row, col, view)
    {
        this.currentLoad = this.loadFile(path,row,col,view)
        this.editor.grabFocus()
        await this.currentLoad
        if (this.currentFile)
        {
            return filepos.visit(this.currentFile,this.editor.state.mainCursor().concat(this.editor.state.s.view))
        }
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
        var absFile, colors, exists, ext, gitDir, isImage, mapsc, readingFile, rectree, reload, reloadCursor, reloadView, segls, start, sueData, tab, text

        start = process.hrtime()
        if (slash.isAbsolute(p))
        {
            absFile = slash.absolute(p)
        }
        else
        {
            absFile = slash.path(process.cwd(),p)
        }
        if (tab = this.title.titletabs.tabFor(absFile))
        {
            await this.loadTab(tab)
            if ((row != null))
            {
                post.emit('goto.line',row,col,view)
            }
            return this
        }
        if ((this.title.titletabs.active != null ? this.title.titletabs.active.kind : undefined) === 'diff')
        {
            this.title.titletabs.park(this.currentFile)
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
        _k_.assert("kode/ked/ked.kode", 872, 8, 'loadingFile' + " this.loadingFile", this.loadingFile)
        readingFile = this.loadingFile
        isImage = _k_.in(slash.ext(this.loadingFile).toLowerCase(),fileutil.imageExtensions)
        text = (isImage ? '' : await nfs.readText(this.loadingFile))
        if (this.loadingFile !== readingFile)
        {
            return
        }
        this.setCurrentFile(this.loadingFile)
        _k_.assert("kode/ked/ked.kode", 886, 8, 'currentFile' + " this.currentFile", this.currentFile)
        delete this.loadingFile
        this.title.setFile(slash.tilde(this.currentFile))
        if (text === undefined)
        {
            text = '◯ binary ◯'
        }
        this.editor.state.readOnly = isImage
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
        if (isImage)
        {
            this.editor.hideChrome()
            sueData.sue = [{x:0,y:0,value:[sue.IMAGE,0,0,slash.tilde(this.currentFile),{}]}]
        }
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
        mode.textLoaded(this.editor.state,this.currentFile)
        ;(mapsc != null ? mapsc.resume() : undefined)
        post.emit('file.loaded',this.currentFile)
        if (config.get('novim.autoStart'))
        {
            if (!mode.isActive(this.editor.state,'novim'))
            {
                this.editor.state.toggleMode('novim')
            }
        }
        if (config.get('markd.autoStart'))
        {
            if (!mode.isActive(this.editor.state,'markd'))
            {
                this.editor.state.toggleMode('markd')
            }
        }
        if (ext === 'kode' && config.get('fishy.log'))
        {
            post.emit('fishy.log')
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
        this.editor.state.readOnly = false
        this.setCurrentFile(path)
        _k_.assert("kode/ked/ked.kode", 980, 8, 'currentFile' + " this.currentFile", this.currentFile)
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

        if (this.editor.state.readOnly)
        {
            return false
        }
        text = this.editor.state.getText()
        path = (file != null ? file : this.currentFile)
        if (_k_.empty(path))
        {
            post.emit('message',{error:'no file name'})
            return false
        }
        text = this.textForSave(path,text)
        result = await nfs.write(path,text)
        if ((result != null ? result.error : undefined))
        {
            post.emit('message',{error:`can't write: ${path}`})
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
        var areas, _1042_36_

        if ((this.editor.state.rectree != null) && slash.ext(path) === 'sheet')
        {
            return layout.sourceOf(this.editor.state.rectree)
        }
        areas = ((_1042_36_=this.editor.state.s.sue) != null ? _1042_36_ : [])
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

        if (!(_k_.in(key,['shift+cmd+t','shift+alt+cmd+t'])) && !keyinfo.isModifier((event != null ? event.key : undefined)))
        {
            delete this.closeArmed
        }
        var list = _k_.list(this.keyHandlers)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            handler = list[_a_]
            if (handler.hidden() || handler.collapsed())
            {
                continue
            }
            if ((typeof handler.claimsKey === "function" ? handler.claimsKey(key) : undefined))
            {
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
        }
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

            case 'cmd+\\':
            case 'ctrl+\\':
                return post.emit('shelf.show')

            case 'shift+cmd+\\':
                return post.emit('shelf.hide')

            case 'alt+cmd+\\':
                return post.emit('shelf.add')

            case 'alt+q':
            case 'ctrl+q':
            case 'cmd+q':
                return this.quit()

            case 'ctrl+s':
            case 'cmd+s':
                if (!this.funcol.colorpicker.hasFocus())
                {
                    return this.saveOrAccept()
                }
                break
            case 'shift+cmd+s':
            case 'shift+ctrl+s':
                return this.saveAs()

            case 'alt+1':
                return post.emit('filepos.goBackward')

            case 'shift+alt+1':
                return post.emit('filepos.goForward')

            case 'alt+2':
            case 'alt+3':
            case 'alt+4':
            case 'alt+5':
            case 'alt+6':
            case 'alt+7':
            case 'alt+8':
            case 'alt+9':
                return this.loadTabAt(parseInt(key.slice(-1)[0]) - 2)

            case 'cmd+1':
            case 'ctrl+1':
                return post.emit('filepos.swapPrevious')

            case 'alt+h':
                return this.showFileposHistory()

            case 'ctrl+r':
            case 'cmd+r':
                return this.reloadOrReject()

            case 'alt+r':
            case 'alt+cmd+r':
            case 'alt+cmd+k':
                return this.restart()

            case 'cmd+n':
            case 'ctrl+n':
                return this.newFile()

            case 'cmd+t':
                return this.newTab()

            case 'shift+cmd+t':
                return this.closeTab()

            case 'shift+alt+cmd+t':
                return this.closeAllTabs()

            case 'alt+cmd+-':
            case 'alt+-':
                return this.cycleTab(-1)

            case 'alt+cmd+=':
            case 'alt+=':
                return this.cycleTab(1)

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

            case 'alt+cmd+c':
            case 'alt+ctrl+c':
                return this.mentionToClaude()

            case 'alt+c':
                return post.emit('colorpicker.show')

            case 'alt+u':
                return post.emit('uniko.show')

            case 'alt+p':
                return this.toggleProfile()

            case 'alt+f':
                return post.emit('fishy.sul')

            case 'shift+alt+f':
                return post.emit('fishy.floss')

        }

        var list1 = _k_.list(this.keyHandlers)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            handler = list1[_b_]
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
        return post.emit('goto.line',this.funcol.funtree.lineIndexOfPrevFunc(),'ind','force')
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
            return post.emit('goto.line',nextFuncLine,'ind','force')
        }
    }

    KED.prototype["onViewSize"] = function (name, side, delta)
    {
        this.viewSizeDelta = {name:name,side:side,delta:delta}
        return this.redraw()
    }

    KED.prototype["onResize"] = function (cols, rows, size, cellsz)
    {
        var mcw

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
        if (this.quitting || (this.redrawId != null))
        {
            return
        }
        return this.redrawId = setTimeout(this.draw,this.redrawWait(performance.now()))
    }

    KED.prototype["redrawWait"] = function (now)
    {
        if (!(this.lastDraw != null))
        {
            return 0
        }
        return Math.max(0,this.lastDraw + FRAME_MS - now)
    }

    KED.prototype["draw"] = function ()
    {
        var editorDrawn, editorRect, erases, start

        if (this.quitting)
        {
            return
        }
        clearTimeout(this.redrawId)
        this.redrawId = null
        this.lastDraw = performance.now()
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia2VkLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2tlZC9rZWQua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNPLFVBQUE7SUFBYTtJQUFRO0lBQUs7SUFBTTtJQUFLO0lBQUs7SUFBSztJQUFJO0lBQU07SUFBUTtJQUFLOztPQUN6RCxhQUFkO09BQXFCLGNBQXJCOztPQUNjLGNBQWQ7T0FBc0IsY0FBdEI7T0FBOEIsV0FBOUI7T0FBbUMsY0FBbkM7T0FBMkMsVUFBM0M7T0FBK0MsYUFBL0M7T0FBc0QsZ0JBQXREO09BQWdFLFdBQWhFO09BQXFFLGVBQXJFO09BQThFLFlBQTlFOztPQUNjLGNBQUE7T0FBUSxjQUFBO09BQVEsY0FBQTs7T0FDaEIsV0FBVDs7T0FDUyxXQUFkO09BQW1CLFlBQW5COztPQUNjLFVBQVQ7T0FBYSxhQUFiOztPQUNTLGNBQVI7O09BQ1EsV0FBVDtPQUFjLFlBQWQ7O09BQ1MsWUFBVDs7T0FDUyxpQkFBVDs7T0FDUyxhQUFSO09BQWUsV0FBZjtPQUFvQixZQUFwQjs7T0FDUSxjQUFSO09BQWdCLFdBQWhCO09BQXFCLFlBQXJCO09BQTJCLGFBQTNCO09BQWtDLGVBQWxDO09BQTJDLGVBQTNDO09BQW9ELGFBQXBEO09BQTJELGFBQTNEOztPQUNRLGFBQVQ7T0FBZ0IsYUFBaEI7T0FBdUIsYUFBdkI7T0FBOEIsYUFBOUI7T0FBcUMsWUFBckM7T0FBMkMsYUFBM0M7O09BQ1MsVUFBZDs7T0FDRixvQkFBQTtJQUFnQjs7QUFFcEIsV0FBVztBQUVYLGFBQWE7O0FBRVosT0FBRDs7YUFFSSxLQUFHOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O1FBRUMsT0FBTyxNQUFNO1FBRWIsS0FBQyxVQUFVO1FBQ1gsS0FBQyxPQUFPLEtBQUs7Ozs7Ozs7Ozs7O0dBYUwsUUFBUSxLQUFLLFNBQVMsUUFBUSxLQUFDLFFBQVEsS0FBSztZQUUzQixLQUFDLEtBQUssUUFBUSxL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
