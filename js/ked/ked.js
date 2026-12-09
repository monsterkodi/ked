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
        this["openMessage"] = this["openMessage"].bind(this)
        this["newTab"] = this["newTab"].bind(this)
        this["newFile"] = this["newFile"].bind(this)
        this["setCurrentFile"] = this["setCurrentFile"].bind(this)
        this["onHangup"] = this["onHangup"].bind(this)
        this["quit"] = this["quit"].bind(this)
        this["onFocusName"] = this["onFocusName"].bind(this)
        this["arrange"] = this["arrange"].bind(this)
        this["onProjectIndexed"] = this["onProjectIndexed"].bind(this)
        this["mentionToClaude"] = this["mentionToClaude"].bind(this)
        this["promptToClaude"] = this["promptToClaude"].bind(this)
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
        post.on('message.open',this.openMessage)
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
        post.removeListener('message.open',this.openMessage)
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
        var data, session, _250_25_

        if (this.profiling)
        {
            session = this.profiling
            this.profiling = null
            this.title.profiling = false
            this.redraw()
            data = await profile.cpuStop(session)
            this.profileFile = ((_250_25_=this.profileFile) != null ? _250_25_ : slash.path(_k_.dir(),'../../ked.cpuprofile'))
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
        var below, frame, i, info, rows, section, selected, text, _345_15_, _374_73_

        frame = this.t.out.join('')
        this.t.out = []
        this.vterm = ((_345_15_=this.vterm) != null ? _345_15_ : new vterm(this.t.cols(),this.t.rows()))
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
                below += `\x1b[${this.t.rows() + 1 + i};1H\x1b[2K` + (((_374_73_=section[i]) != null ? _374_73_ : ''))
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

    KED.prototype["promptToClaude"] = function ()
    {
        var text

        if (!this.ide)
        {
            return post.emit('message',{error:ide.NOT_CONNECTED})
        }
        text = this.editor.state.textOfSelectionOrCursorLines().replace(/\n+$/,'')
        if (_k_.empty(text.trim()))
        {
            return
        }
        return post.emit('coco.prompt',text,{startTurn:true})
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

    KED.prototype["openMessage"] = function (title, body)
    {
        this.newTab()
        this.editor.state.loadLines(`${title}\n\n${body}`.split('\n'))
        this.title.titletabs.active = {label:title}
        this.title.setDiff('',title)
        this.t.setTitle(title)
        this.t.setCursor(0,0)
        return this.redraw()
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
        var data, files, gitDir, label, name, tab, tabs, _589_35_, _589_50_, _596_24_, _596_35_, _596_65_, _597_24_

        gitDir = await git.dir(((_589_35_=opt.repo) != null ? _589_35_ : ((_589_50_=this.currentFile) != null ? _589_50_ : process.cwd())))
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
            var _593_64_

            return {path:(((_593_64_=fpatch.newPath) != null ? _593_64_ : fpatch.oldPath)),status:fpatch.status}
        })
        if (_k_.empty(files))
        {
            return {files:files}
        }
        label = ((_596_24_=opt.tab) != null ? _596_24_ : [((_596_35_=opt.rev) != null ? _596_35_ : 'changes')].concat(((_596_65_=opt.paths) != null ? _596_65_ : [])).join(' '))
        name = ((_597_24_=opt.tab) != null ? _597_24_ : `git ${gitDir} ${label}`)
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
        var _697_41_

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
        else if (tab.label)
        {
            this.title.setDiff('',tab.label)
            this.t.setTitle(tab.label)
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
        post.emit('file.loaded',((_697_41_=tab.file) != null ? _697_41_ : null))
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
        var _771_20_

        if ((data != null ? (_771_20_=data.zen) != null ? _771_20_.enable : undefined : undefined))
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
        _k_.assert("kode/ked/ked.kode", 894, 8, 'loadingFile' + " this.loadingFile", this.loadingFile)
        readingFile = this.loadingFile
        isImage = _k_.in(slash.ext(this.loadingFile).toLowerCase(),fileutil.imageExtensions)
        text = (isImage ? '' : await nfs.readText(this.loadingFile))
        if (this.loadingFile !== readingFile)
        {
            return
        }
        this.setCurrentFile(this.loadingFile)
        _k_.assert("kode/ked/ked.kode", 908, 8, 'currentFile' + " this.currentFile", this.currentFile)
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
        _k_.assert("kode/ked/ked.kode", 1002, 8, 'currentFile' + " this.currentFile", this.currentFile)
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
        var areas, _1064_36_

        if ((this.editor.state.rectree != null) && slash.ext(path) === 'sheet')
        {
            return layout.sourceOf(this.editor.state.rectree)
        }
        areas = ((_1064_36_=this.editor.state.s.sue) != null ? _1064_36_ : [])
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
                return this.promptToClaude()

            case 'shift+alt+cmd+c':
            case 'shift+alt+ctrl+c':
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia2VkLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2tlZC9rZWQua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNPLFVBQUE7SUFBYTtJQUFRO0lBQUs7SUFBTTtJQUFLO0lBQUs7SUFBSztJQUFJO0lBQU07SUFBUTtJQUFLOztPQUN6RCxhQUFkO09BQXFCLGNBQXJCOztPQUNjLGNBQWQ7T0FBc0IsY0FBdEI7T0FBOEIsV0FBOUI7T0FBbUMsY0FBbkM7T0FBMkMsVUFBM0M7T0FBK0MsYUFBL0M7T0FBc0QsZ0JBQXREO09BQWdFLFdBQWhFO09BQXFFLGVBQXJFO09BQThFLFlBQTlFOztPQUNjLGNBQUE7T0FBUSxjQUFBO09BQVEsY0FBQTs7T0FDaEIsV0FBVDs7T0FDUyxXQUFkO09BQW1CLFlBQW5COztPQUNjLFVBQVQ7T0FBYSxhQUFiOztPQUNTLGNBQVI7O09BQ1EsV0FBVDtPQUFjLFlBQWQ7O09BQ1MsWUFBVDs7T0FDUyxpQkFBVDs7T0FDUyxhQUFSO09BQWUsV0FBZjtPQUFvQixZQUFwQjs7T0FDUSxjQUFSO09BQWdCLFdBQWhCO09BQXFCLFlBQXJCO09BQTJCLGFBQTNCO09BQWtDLGVBQWxDO09BQTJDLGVBQTNDO09BQW9ELGFBQXBEO09BQTJELGFBQTNEOztPQUNRLGFBQVQ7T0FBZ0IsYUFBaEI7T0FBdUIsYUFBdkI7T0FBOEIsYUFBOUI7T0FBcUMsWUFBckM7T0FBMkMsYUFBM0M7O09BQ1MsVUFBZDs7T0FDRixvQkFBQTtJQUFnQjs7QUFFcEIsV0FBVztBQUVYLGFBQWE7O0FBRVosT0FBRDs7YUFFSSxLQUFHOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFFQyxPQUFPLE1BQU07UUFFYixLQUFDLFVBQVU7UUFDWCxLQUFDLE9BQU8sS0FBSzs7Ozs7Ozs7Ozs7R0FhTCxRQUFRLEtBQUssU0FBUyxRQUFRLEtBQUMsUUFBUSxLQUFLO1lBRTNCLEtBQUMsS0FBSyxRQUFRLEtBQUMsS0FBSyxRQUFRLEtBQUMsS0FBSzs7WUFBM0QsS0FBQyxLQUFLLFdBQVc7O2FBRVYsS0FBQyxLQUFLOztZQUNULFFBQVEsR0FBRyxvQkFBb0IsS0FBQztZQUNoQyxRQUFRLEdBQUcsU0FBUyxLQUFDOztRQUV6QixZQUFZLFFBQVEsSUFBSTtlQUNqQixRQUFRLElBQUk7WUFFaEIsUUFBUSxJQUFJOztZQUNYLEtBQUMsY0FBYSxLQUFLLFNBQVMsUUFBUSxJQUFJLGNBQWMsTUFBTSxRQUFRLElBQUk7O2VBQ3JFLFFBQVEsSUFBSTtlQUNaLFFBQVEsSUFBSTtRQUVuQixLQUFDLGNBQWMsUUFBUSxPQUFPLFVBQVUsS0FBQyxNQUFNLEtBQUs7UUFDcEQsS0FBQyxjQUFjLFFBQVEsS0FBQyxRQUFRLEtBQUssS0FBQzthQUVqQixLQUFDLEtBQUs7O1lBQTNCLE9BQU87O1FBRVAsS0FBQyxRQUFRLE1BQUssU0FBUyxLQUFDLEtBQUssU0FBUyxRQUFXLEtBQUMsS0FBSyxNQUFNLFdBQVcsS0FBSyxLQUFLLEtBQUMsS0FBSyxLQUFLLFFBQVEsVUFBVTtRQUUvRyxLQUFDLGFBQWUsT0FBTyxLQUFDO1FBRXhCLEtBQUMsY0FBZTtRQUNoQixLQUFDLFVBQWU7UUFFaEIscUJBQXdCLEtBQUMsS0FBSztRQUU5QixLQUFDLFdBQWUsS0FBVyxLQUFDO1FBQzVCLEtBQUMsYUFBZSxPQUFXLEtBQUM7UUFDNUIsS0FBQyxhQUFlLE9BQVcsS0FBQztRQUM1QixLQUFDLGFBQWUsT0FBVyxLQUFDO1FBQzVCLEtBQUMsYUFBZSxXQUFXLEtBQUMsT0FBTztRQUNuQyxLQUFDLFlBQWUsTUFBVyxLQUFDLE9BQU8sS0FBQztRQUNwQyxLQUFDLFlBQWUsTUFBVyxLQUFDLE9BQU8sS0FBQztRQUNwQyxLQUFDLGFBQWUsT0FBVyxLQUFDLE9BQU8sS0FBQyxRQUFTLFNBQVM7UUFDdEQsS0FBQyxhQUFlLE9BQVcsS0FBQyxPQUFPLEtBQUMsUUFBUyxTQUFTO1FBQ3RELEtBQUMsYUFBZSxPQUFXLEtBQUMsT0FBTyxLQUFDO1FBQ3BDLEtBQUMsZUFBZSxTQUFXLEtBQUMsT0FBTyxLQUFDO1FBQ3BDLEtBQUMsZUFBZSxTQUFXLEtBQUMsT0FBTyxLQUFDO1FBQ3BDLEtBQUMsYUFBZSxPQUFXLEtBQUMsT0FBTyxLQUFDLE9BQU8sVUFBUyxNQUFNO1FBQzFELEtBQUMsYUFBZSxPQUFXLEtBQUMsT0FBTyxLQUFDO1FBQ3BDLEtBQUMsWUFBZSxNQUFXLEtBQUMsT0FBTyxLQUFDO1FBQ3BDLEtBQUMsY0FBZSxRQUFXLEtBQUM7UUFDNUIsS0FBQyxZQUFlLE1BQVcsS0FBQyxPQUFPO1FBRW5DLEtBQUMsTUFBTSxHQUFHLFNBQVMsS0FBQztRQUVwQixLQUFDLE9BQU8sTUFBTSxXQUFXO1FBQ3pCLEtBQUMsT0FBTyxVQUFVLEtBQUMsT0FBTztRQUUxQixLQUFLLEdBQUcsU0FBb0IsS0FBQztRQUM3QixLQUFLLEdBQUcsZUFBb0IsS0FBQztRQUM3QixLQUFLLEdBQUcsY0FBb0IsS0FBQztRQUM3QixLQUFLLEdBQUcsY0FBb0IsS0FBQztRQUM3QixLQUFLLEdBQUcsWUFBb0IsS0FBQztRQUM3QixLQUFLLEdBQUcsU0FBb0IsS0FBQztRQUM3QixLQUFLLEdBQUcsV0FBb0IsS0FBQztRQUM3QixLQUFLLEdBQUcsV0FBb0IsS0FBQztRQUM3QixLQUFLLEdBQUcsZUFBb0IsS0FBQztRQUM3QixLQUFLLEdBQUcsY0FBb0IsS0FBQztRQUM3QixLQUFLLEdBQUcsWUFBb0IsS0FBQztRQUM3QixLQUFLLEdBQUcsZUFBb0IsS0FBQztRQUM3QixLQUFLLEdBQUcsWUFBb0IsS0FBQztRQUM3QixLQUFLLEdBQUcsbUJBQW9CLEtBQUM7UUFDN0IsS0FBSyxHQUFHLFlBQW9CLEtBQUM7UUFDN0IsS0FBSyxHQUFHLGNBQW9CLEtBQUM7UUFDN0IsS0FBSyxHQUFHLE9BQW9CLEtBQUM7UUFDN0IsS0FBSyxHQUFHLGNBQW9CLEtBQUM7UUFDN0IsS0FBSyxHQUFHLGFBQW9CLEtBQUM7UUFDN0IsS0FBSyxHQUFHLGdCQUFvQixLQUFDO1FBQzdCLEtBQUssR0FBRyxRQUFvQixLQUFDO1FBRTdCLEtBQUMsbUJBQTRILEtBQUMsT0FBTyxLQUFDLE9BQU8sS0FBQztRQUM5SSxLQUFDLGlCQUFvQixLQUFDLE1BQU0sS0FBQyxRQUFRLEtBQUMsT0FBTyxLQUFDLFNBQVMsS0FBQyxTQUFTLEtBQUMsT0FBTyxLQUFDLE9BQU8sS0FBQyxPQUFPLEtBQUMsT0FBTyxLQUFDLE9BQU8sS0FBQyxNQUFNLEtBQUMsS0FBSyxLQUFDLE1BQU0sS0FBQyxPQUFPLEtBQUMsT0FBTyxLQUFDLE9BQU8sS0FBQztRQUN0SixLQUFDLGlCQUFvQyxLQUFDLE9BQU8sS0FBQyxTQUFTLEtBQUMsU0FBUyxLQUFDLE9BQU8sS0FBQyxPQUFPLEtBQUMsT0FBTyxLQUFDLE9BQU8sS0FBQyxPQUFPLEtBQUMsTUFBWSxLQUFDLE1BQU0sS0FBQyxPQUFPLEtBQUMsT0FBTyxLQUFDO1FBQzlJLEtBQUMsZUFBb0IsS0FBQyxNQUFNLEtBQUMsUUFBUSxLQUFDLE9BQU8sS0FBQyxTQUFTLEtBQUMsU0FBUyxLQUFDLE9BQU8sS0FBQyxPQUFPLEtBQUMsT0FBTyxLQUFDLE9BQU8sS0FBQyxPQUFPLEtBQUMsTUFBTSxLQUFDLEtBQUssS0FBQyxNQUFNLEtBQUMsT0FBTyxLQUFDLE9BQU8sS0FBQyxPQUFPLEtBQUM7UUFFdEosS0FBQyxFQUFFLEdBQUcsTUFBUyxLQUFDO1FBQ2hCLEtBQUMsRUFBRSxHQUFHLFFBQVMsS0FBQztRQUNoQixLQUFDLEVBQUUsR0FBRyxTQUFTLEtBQUM7UUFDaEIsS0FBQyxFQUFFLEdBQUcsUUFBUyxLQUFDO1FBS2hCLEtBQUMsUUFBUSxJQUFJLFdBQVcsS0FBQztZQUUyQjs7WUFBcEQsS0FBSyxLQUFLLFdBQVUsS0FBSyxHQUFHLE9BQU8sSUFBSSxHQUFHOzt1QkFFakMsS0FBQyxLQUFLOztZQUNYLEtBQUMsY0FBYyxLQUFDOztpQkFDWixLQUFDLEtBQUs7O1lBQ1YsS0FBQztZQUNELEtBQUMsS0FBSyxLQUFLOztpQkFDUCxLQUFDLEtBQUs7O1lBQ1YsS0FBQzs7UUFFTCxLQUFDLFdBQVcsS0FBQzs7O21CQUVqQiw2QkFBVTs7WUFFRCxLQUFDOzs7O1FBQ04sS0FBQyxPQUFPO1FBQ1IsS0FBQyxXQUFXO1FBRVosYUFBYSxLQUFDO1FBRWQsUUFBUSxlQUFlLG9CQUFvQixLQUFDO1FBQzVDLFFBQVEsZUFBZSxTQUFTLEtBQUM7UUFFakMsS0FBSyxlQUFlLFNBQW9CLEtBQUM7UUFDekMsS0FBSyxlQUFlLGVBQW9CLEtBQUM7UUFDekMsS0FBSyxlQUFlLGNBQW9CLEtBQUM7UUFDekMsS0FBSyxlQUFlLGNBQW9CLEtBQUM7UUFDekMsS0FBSyxlQUFlLFlBQW9CLEtBQUM7UUFDekMsS0FBSyxlQUFlLFNBQW9CLEtBQUM7UUFDekMsS0FBSyxlQUFlLFdBQW9CLEtBQUM7UUFDekMsS0FBSyxlQUFlLFdBQW9CLEtBQUM7UUFDekMsS0FBSyxlQUFlLGVBQW9CLEtBQUM7UUFDekMsS0FBSyxlQUFlLGNBQW9CLEtBQUM7UUFDekMsS0FBSyxlQUFlLFlBQW9CLEtBQUM7UUFDekMsS0FBSyxlQUFlLGVBQW9CLEtBQUM7UUFDekMsS0FBSyxlQUFlLFlBQW9CLEtBQUM7UUFDekMsS0FBSyxlQUFlLG1CQUFvQixLQUFDO1FBQ3pDLEtBQUssZUFBZSxZQUFvQixLQUFDO1FBQ3pDLEtBQUssZUFBZSxjQUFvQixLQUFDO1FBQ3pDLEtBQUssZUFBZSxPQUFvQixLQUFDO1FBQ3pDLEtBQUssZUFBZSxjQUFvQixLQUFDO1FBQ3pDLEtBQUssZUFBZSxhQUFvQixLQUFDO1FBQ3pDLEtBQUssZUFBZSxnQkFBb0IsS0FBQztRQUN6QyxLQUFLLGVBQWUsUUFBb0IsS0FBQztRQUN6QyxLQUFLLGVBQWUsa0JBQW9CLEtBQUM7ZUFFdkMsS0FBQyxjQUFELEtBQUMsSUFBSztZQUVPLEtBQUMsVUFBYyxLQUFDLEtBQUs7O1lBQXBDLEtBQUM7O1VBRUQsS0FBQyxpQkFBRCxLQUFDLE9BQVE7VUFDVCxLQUFDLGlCQUFELEtBQUMsT0FBUTtVQUNULEtBQUMsZ0JBQUQsS0FBQyxNQUFPO2FBQzBCLEtBQUMsaUJBQUQsS0FBQyxPQUFRLE1BQU07O1lBQWpELEtBQUMsT0FBTyxNQUFNOztVQUNkLEtBQUMsY0FBRCxLQUFDLElBQUs7VUFDTixLQUFDLGtCQUFELEtBQUMsUUFBUztRQUVWLFFBQVE7UUFDUixPQUFPO1FBQ1AsS0FBSztjQUVILEtBQUMsUUFBUTthQUVSOztnQkFDb0IsSUFBSTs7Z0JBQXZCLGNBQU0sSUFBSTs7WUFDVixpQkFBUyxPQUFHOztVQUVoQixLQUFDLFlBQUQsS0FBQyxFQUFHO1lBRWlCLE9BQU8sUUFBTzs7bUJBQTVCLE9BQU87O3lCQUVSLG1CQUFTOzttQkFBWSxLQUFDLFFBQVEsTUFBTTs7OzttQkFFOUM7O1FBRUksS0FBQyxPQUFPO2FBQ2EsT0FBTyxJQUFJOztZQUFoQyxLQUFDLE1BQU07O1FBQ1AsS0FBQyxPQUFPO2VBQ1IsS0FBQyxPQUFPOzs7bUJBRVo7O1FBRUksS0FBQyxPQUFPO1FBQ1IsS0FBQyxNQUFNO1FBQ1AsS0FBQyxPQUFPO2VBQ1IsS0FBQyxPQUFPOzs7SUFJWixLQUFDLHdCQUFLOzs7O1FBRUYsUUFBUSxJQUFJO2FBRUwsRUFBRSxLQUFLOztnQkFDVyxFQUFFLEtBQUs7O3NCQUExQixFQUFFOzs7ZUFFUjs7O21CQUVKOztjQUVNLEtBQUs7UUFHUCxhQUFhLEtBQUM7UUFFZCxLQUFDO1FBQ0QsS0FBQyxPQUFPO2VBQ1IsS0FBQzs7O21CQUVMOzs7O1lBRU8sS0FBQzs7WUFDQSxVQUFVLEtBQUM7WUFDWCxLQUFDLFlBQVk7WUFDYixLQUFDLE1BQU0sWUFBWTtZQUNuQixLQUFDO1lBQ0QsYUFBUSxRQUFRLFFBQVE7WUFDeEIsS0FBQyx5QkFBRCxLQUFDLGtDQUFlLE1BQU0sS0FBTSxVQUFJO2tCQUM5QixRQUFRLEtBQUssS0FBSyxLQUFDO21CQUNyQixLQUFDLFFBQVEsTUFBTSxRQUFRLE9BQU8sTUFBTSxLQUFLOzs7O1lBRXpDLEtBQUMsTUFBTSxZQUFZO1lBQ25CLEtBQUM7bUJBQ0QsS0FBQyxrQkFBYSxRQUFROzs7O21CQUU5Qjs7OztZQUVTLEtBQUMsS0FBSzs7OztZQUVSLEtBQUMsT0FBTyxNQUFNLGFBQWEsS0FBQyxNQUFNLFVBQVU7O1lBQzNDLEtBQUssS0FBSyxXQUFVLE1BQU07OztjQUc1QixLQUFDO1FBRUgsUUFBUSxRQUFRLFVBQVUsT0FBTyxRQUFRLFVBQVUsUUFBUSxLQUFLO1FBQ2hFLE1BQU8sT0FBTyxVQUFVLFFBQVEsS0FBSyxZQUFZLEtBQUMsUUFBUTthQUN2RCxLQUFDLGNBQUQsS0FBQyxJQUFLOztZQUNMLElBQUksa0JBQW1CLEtBQUMsSUFBSTtZQUM1QixJQUFJLGdCQUFnQixLQUFDLElBQUk7O2VBQzdCLFFBQVEsT0FBTyxRQUFRLFNBQVMsS0FBSzs7O21CQU96Qzs7OztRQUVJLFlBQVksbUJBQVM7O21CQUNqQixLQUFDLEVBQUUsR0FBRyxNQUFNOztZQUVFLEtBQUM7O2tCQUFqQixLQUFDOztZQUVBLEtBQUMsRUFBRTs7a0JBQ0E7O1lBRVMsS0FBQzs7a0JBQWQsS0FBQzs7WUFDZ0IsT0FBTzs7a0JBQXhCLE9BQU87O2NBQ1AsS0FBSztZQUtKLEtBQUMsRUFBRTs7WUFDRixLQUFDLGNBQWM7WUFDZixLQUFDLEVBQUUsR0FBRyxpQkFBVTs7Z0JBQVUsS0FBQyxXQUFXLEtBQUs7dUJBQVEsS0FBQzs7WUFDcEQsS0FBQyxFQUFFLEdBQUc7O3VCQUFvQixLQUFDLFdBQVcsS0FBSzs7WUFDM0MsS0FBQzs7O1FBR0wsS0FBQyxLQUFLOzRCQUVNLEtBQUMsRUFBRTs7O1lBQVg7WUFFQSxLQUFDLEVBQUUsS0FBSyxLQUFLO2tCQUVYLEtBQUM7WUFFSCxLQUFDLEtBQUssS0FBSzs7ZUFFZixLQUFDOzs7bUJBSUw7Ozs7WUFFc0IsS0FBQzs7a0JBQWpCLEtBQUM7O1FBRUgsU0FBUztlQUNILEtBQUMsZUFBZ0IsU0FBUzs7a0JBQzFCLE1BQU07WUFDUixVQUFVOztxQkFFWixNQUFNOzs7bUJBRVosbUJBQU07O1FBRUYsS0FBQztlQUNELEtBQUMsV0FBVzs7O21CQUVoQjs7OztRQUVJLHFCQUFjLEtBQUMsZUFBYyxLQUFDLFdBQVcsS0FBSyxPQUFPO1FBQ3JELEtBQUM7ZUFDRCxLQUFDLFdBQVc7OzttQkFFaEIseUJBQVk7Ozs7UUFFUixRQUFTLEtBQUMsRUFBRSxJQUFJLEtBQUs7UUFDckIsS0FBQyxFQUFFO1FBRUgsS0FBQyxtQkFBRCxLQUFDLGdDQUFhLE1BQU0sS0FBQyxFQUFFLE9BQU8sS0FBQyxFQUFFO1FBQ2pDLEtBQUMsTUFBTSxPQUFPLEtBQUMsRUFBRSxPQUFPLEtBQUMsRUFBRTtZQUV4QixLQUFDLEVBQUU7O1lBQ0YsS0FBQyxNQUFNLGVBQWU7Ozs7WUFFdEIsS0FBQyxNQUFNLEtBQUs7O2FBRW1DLEtBQUMsT0FBTyxNQUFNOztZQUFqRSxXQUFXLEtBQUMsT0FBTyxVQUFVLFNBQVM7O1FBQ3RDLFFBQVcsS0FBQyxFQUFFLE9BQU8sVUFBVSxPQUFPO1FBRXRDLFFBQ0ksTUFBVSxNQUNWLE1BQVUsS0FBQyxPQUFPLE1BQ2xCLE1BQVUsS0FBQyxPQUFPLE1BQ2xCLEtBQVUsS0FBQyxZQUNYLE9BQVUsS0FBQyxNQUFNLGFBQ2pCLE1BQVUsS0FBQyxFQUFFLFNBQ2IsT0FBVSxLQUFDLEVBQUUsaUJBQUgsS0FBQyxFQUFFLE9BQVEsZ0JBQ3JCLE1BQVUsS0FBQyxVQUNYLFNBQVUsU0FDVixLQUFVLEtBQUMsUUFBUTtRQUV2QixVQUFVLFVBQVUsUUFBUSxLQUFLO1lBRTlCLEtBQUMsRUFBRTs7WUFFRixRQUFRO2lCQUNKLElBQUssT0FBSSxVQUFVOztnQkFDbkIsaUJBQWlCLEtBQUMsRUFBRSxTQUFPLElBQUUsNEJBQWlCLFFBQVEseUJBQUs7O1lBQy9ELFFBQVEsT0FBTyxNQUFNLFFBQVEsWUFBWTs7O1FBRzdDLFFBQU8sS0FBQyxLQUFLLFNBQVMsS0FBQyxNQUFNLFlBQVksS0FBQyxNQUFNO2VBRWhELFFBQVEsT0FBTyxNQUFNLE9BQU8sS0FBSyxLQUFLLFFBQVEsT0FBTyxRQUFRLEtBQUssUUFBUTs7O21CQUU5RTs7OztZQUVTLEtBQUMsS0FBSzs7OztZQUVRLE9BQU87O2tCQUF4QixPQUFPOztjQUNQLEtBQUMsUUFBUTtZQUVTLE9BQU8sSUFBSTs7WUFBL0IsS0FBSyxNQUFNLEtBQUM7O2NBRVYsS0FBQzthQUVnRCxLQUFDLEtBQUs7O1lBQXpELFFBQVEsTUFBTSxNQUFNLEtBQU0sVUFBSTs7WUFFekIsS0FBQyxLQUFLOzs7O1FBRVgsS0FBQztZQUVJLEtBQUMsS0FBSzs7OztzQkFFRixLQUFDLDBCQUFzQixLQUFDOztnQkFDMUIsT0FBTyxLQUFDLFFBQVEsSUFBSTs7NkJBQ2pCLEtBQUMsU0FBUzs7OztnQkFFWixLQUFDO3VCQUNELEtBQUMsS0FBSyxLQUFLOzs7OzttQkFFdkI7O1lBRVMsS0FBQyxLQUFLLGFBQWdCLE9BQU8sSUFBSTs7OztRQUN0QyxLQUFDLFVBQVUsSUFBSSxPQUFPLFFBQVEsSUFBSSxLQUFLLFFBQVEsS0FBQyxRQUFRLFFBQVEsT0FBTyxLQUFLLE9BQU8sVUFBVSxZQUFZLE9BQU8sSUFBSSxjQUFjLEtBQUM7UUFDbkksS0FBSyxHQUFHLGtCQUFrQixLQUFDO1FBQzNCLEtBQUMsSUFBSSxNQUFNLEtBQUMsT0FBTyxNQUFNO3FCQUN2QixLQUFDLElBQUk7OzttQkFFWDs7OzthQUV5RCxLQUFDOzttQkFBcEQsS0FBSyxLQUFLLFdBQVUsTUFBTSxJQUFJOztRQUNoQyxPQUFPLEtBQUMsT0FBTyxNQUFNLCtCQUErQixRQUFRLE9BQU87c0JBQ3hELEtBQUs7Ozs7ZUFDaEIsS0FBSyxLQUFLLGNBQWMsTUFBSyxVQUFVOzs7bUJBRTNDOztjQUVXLEtBQUMsY0FBRCxLQUFDLElBQUs7O21CQUNULEtBQUssS0FBSyxXQUFVLE1BQU0sSUFBSTs7OzttQkFFdEMsK0JBQWtCOzthQUVMLEtBQUMsY0FBTyxRQUFXLEtBQUMsSUFBSTs7OztlQUNqQyxLQUFDLElBQUksV0FBVyxLQUFDLElBQUksUUFBUSxRQUFROzs7bUJBRXpDOzs7O1FBRUksSUFBSSxLQUFDLEVBQUU7UUFDUCxJQUFJLEtBQUMsRUFBRTtRQUVQLE1BQU0sS0FBQyxPQUFPLE1BQU07UUFDcEIsTUFBTSxLQUFDLE9BQU8sTUFBTTtZQUVULEtBQUMsT0FBTyxhQUFnQixLQUFDLE9BQU87O1lBQTNDLE1BQU07O1lBQ0ssS0FBQyxPQUFPLGFBQWdCLEtBQUMsT0FBTzs7WUFBM0MsTUFBTTs7WUFFSCxLQUFDOztvQkFDTyxLQUFDLGNBQWM7O3FCQUNsQixLQUFDLE9BQU87b0JBQU8sTUFBTSxLQUFDLE9BQU8sTUFBTSxPQUFPLEtBQUMsY0FBYzs7cUJBQ3pELEtBQUMsT0FBTztvQkFBTyxNQUFNLEtBQUMsT0FBTyxNQUFNLE9BQU8sS0FBQyxjQUFjOzs7O21CQUN0RCxLQUFDOztRQUVaLE1BQUssS0FBQyxNQUFNLFlBQVksSUFBSTtZQUVrQixLQUFDLE9BQU8sYUFBYyxLQUFDLE9BQU87O1lBQTVFLEtBQUMsT0FBTyxPQUFRLEVBQU0sRUFBSSxJQUFXOztZQUNTLEtBQUMsT0FBTyxhQUFjLEtBQUMsT0FBTzs7WUFBNUUsS0FBQyxPQUFPLE9BQVEsSUFBRSxJQUFJLEdBQUksSUFBVyxJQUFFOztZQUNPLEtBQUMsTUFBTTs7WUFBckQsS0FBQyxNQUFNLE9BQVMsSUFBTSxFQUFJLElBQUUsSUFBUzs7ZUFDckMsS0FBQyxPQUFPLE9BQVEsSUFBTSxHQUFJLElBQUUsTUFBSSxJQUFLLElBQUU7OzttQkFFM0MsMEJBQWE7O2VBQVEsS0FBQyxZQUFZOzs7bUJBRWxDLHlCQUFNOztZQUVDLEtBQUMsS0FBSzs7WUFDTCxnREFBdUMsY0FBQSxNQUFNOzs7Y0FHL0MsS0FBQyxTQUFTO2VBRVosUUFBUSxPQUFLLGVBQU8sSUFBSTs7O21CQUU1Qjs7ZUFBYSxLQUFDOzs7bUJBRWQsNkJBQWdCOzt1QkFJSDs7WUFBTyxLQUFDLGNBQWM7Ozs7bUJBQ1IsS0FBQzs7ZUFFeEIsS0FBQyxRQUFRLElBQUksY0FBYzs7O21CQUUvQixzQkFBUzs7UUFFTCxLQUFDO1FBRUQsS0FBQyxNQUFNLFFBQVE7VUFFZixLQUFLLHVCQUFMLEtBQUssYUFBYztRQUVuQixLQUFDLE9BQU8sTUFBTTtRQUNkLEtBQUMsT0FBTztRQUNSLEtBQUMsT0FBTyxNQUFNLE9BQU8sTUFBTTtRQUMzQixLQUFDLE9BQU8sTUFBTSxXQUFXO1FBRXpCLEtBQUMsRUFBRSxVQUFVLEVBQUU7UUFDZixLQUFDLEVBQUUsU0FBUztVQUVaLEtBQUMsT0FBTyxpQkFBUixLQUFDLE9BQU8sT0FBUTtZQUViOztZQUNDLEtBQUMsT0FBTyxXQUFXO1lBQ25CLEtBQUMsT0FBTyxNQUFNO1lBQ2QsS0FBQyxPQUFPLE1BQU07O1FBRWxCLEtBQUssS0FBSyxjQUFjO1FBRXhCLEtBQUM7UUFFRCxLQUFDLE9BQU87ZUFFUixLQUFDOzs7bUJBRUw7O1FBRUksS0FBQyxNQUFNLFVBQVUsS0FBSyxLQUFDO2VBQ3ZCLEtBQUM7OzttQkFFTCwwQkFBYSxPQUFNOztRQUVmLEtBQUM7UUFDRCxLQUFDLE9BQU8sTUFBTSxhQUFhLFlBQVksT0FBTyxNQUFNO1FBQ3BELEtBQUMsTUFBTSxVQUFVLFVBQVMsTUFBTTtRQUNoQyxLQUFDLE1BQU0sUUFBUSxHQUFHO1FBQ2xCLEtBQUMsRUFBRSxTQUFTO1FBQ1osS0FBQyxFQUFFLFVBQVUsRUFBRTtlQUNmLEtBQUM7OzttQkFFTDs7OzthQUUyQixLQUFDLE1BQU0sVUFBVSxpQkFBakIsS0FBQyxNQUFNLFVBQVUsT0FBUSxzQkFBUTs7bUJBQXRELEtBQUMsV0FBVzs7WUFFWCxLQUFDLE9BQU8sTUFBTSxhQUFjLEtBQUMsZUFBYzs7WUFDMUMsS0FBQyxhQUFhO1lBQ2QsS0FBSyxLQUFLLFdBQVUsTUFBTTs7O2VBR3ZCLEtBQUM7WUFFTCxNQUFNLEtBQUMsTUFBTSxVQUFVLEtBQUs7O21CQUMzQixLQUFDLFFBQVEsSUFBSTs7OztZQUViLEtBQUMsTUFBTSxVQUFVO21CQUNqQixLQUFDOzs7O21CQUVUOztZQUVPLEtBQUMsTUFBTSxVQUFVLGNBQWUsS0FBQyxlQUFjOztZQUM5QyxLQUFDLGFBQWE7WUFDZCxLQUFLLEtBQUssV0FBVSxNQUFNOzs7ZUFHdkIsS0FBQztRQUVSLEtBQUMsTUFBTSxVQUFVO2VBQ2pCLEtBQUM7OzttQkFFTCx1QkFBVTs7OztRQUVOLE9BQU8sS0FBQyxNQUFNLFVBQVU7c0JBQ2I7Ozs7WUFFUixNQUFNOzttQkFBSSxLQUFDLFFBQVEsa0JBQVM7Ozs7bUJBQ2xCLEtBQUMsUUFBUSxLQUFLLEdBQUk7Ozs7bUJBRW5DLGdDQUFhOzs7O1FBRVQsS0FBQyxhQUFhLEtBQUs7UUFDbkIsYUFBUSxLQUFDLFlBQVk7UUFDckIsU0FBUSxLQUFLLEtBQUssV0FBVyxjQUFjLEtBQUssS0FBSyxNQUFNLFdBQVcsVUFBVSxLQUFLO1FBQ3JGLE9BQU0sS0FBSyxPQUFPLEtBQUssS0FBSyxLQUFLLElBQUksTUFBTSxJQUFJLEtBQUssTUFBTSxLQUFLLEtBQUssTUFBTTtRQUMxRSxjQUFjLGtCQUFTOzttQkFBWSxJQUFJLFNBQVM7O1FBQ2hELEtBQUMsTUFBTSxVQUFVLEtBQUssUUFBUTtjQUM1QixLQUFDLFFBQVE7Z0JBQ1gsUUFBUTs7O21CQUVaLGdDQUFhOzs7O1FBRVQsYUFBUyxJQUFJLFlBQVksS0FBSyxLQUFLLEtBQUs7UUFDeEMsUUFBUSxLQUFLLGdCQUFnQixLQUFLLE9BQU8sSUFBSSxrQkFBa0I7UUFDL0QsTUFBUSxLQUFLLEtBQUssUUFBUSxNQUFNOzRCQUNsQjs7O1lBQVY7aUJBQ3dCLE9BQU87O2dCQUEvQixPQUFPLFVBQVU7O2lCQUNPLE9BQU87O2dCQUEvQixPQUFPLFVBQVU7OztRQUNyQixlQUFVLElBQUksV0FBVyxLQUFLO1FBQzlCLE1BQU07WUFDdUI7O1lBQTdCLFlBQU8sSUFBSSxLQUFLLEtBQUs7O2dCQUNyQixNQUFNLE1BQU0sS0FBSyxJQUFJLFVBQVUsSUFBSSxJQUFJLElBQUksS0FBSyxPQUFPLE1BQVM7OzttQkFFcEUsZ0NBQWE7Ozs7UUFFVCxlQUFVLElBQUksZUFBSSxJQUFJLHNDQUFPLEtBQUMsa0NBQWMsUUFBUTtzQkFDRjs7b0JBQWhELDRCQUE0QixJQUFJOztRQUNsQyxhQUFRLEtBQUMsT0FBTyxVQUFVLElBQUksSUFBSSxJQUFJLE1BQU07WUFDbEMsS0FBSzs7bUJBQWI7O1FBQ0YsUUFBUSxLQUFLLE1BQU0sY0FBSzs7OztvQkFBVyxpQkFBTSxPQUFPLDhCQUFVLE9BQU8sVUFBUyxPQUFPLE9BQU87O3NCQUNqRTs7b0JBQXJCLE1BQU07O1FBRVIsbUJBQVEsSUFBSSxzQ0FBTyxJQUFJLDBCQUFNLFlBQVcsa0JBQU8sSUFBSSxpQ0FBWSxLQUFLO1FBQ3BFLGtCQUFRLElBQUksaUNBQWEsVUFBVTtRQUNuQyxPQUFNLEtBQUssT0FBTyxLQUFLLEtBQUssSUFBSSxPQUFPLE1BQU0sTUFBTSxNQUFNLE1BQU0sS0FBSyxNQUFNLEtBQUssT0FBTyxRQUFRLEtBQUssUUFBUSxLQUFLO1FBQ2hILE9BQU8sS0FBQyxNQUFNO1FBQ2QsS0FBSyxLQUFLLFFBQVE7Y0FDaEIsS0FBQyxRQUFRO1FBQ1gsS0FBSyxPQUFPLEtBQUssS0FBSyxpQkFBUTs7bUJBQVUsTUFBTSxTQUFRLFdBQVUsTUFBTSxtQkFBVyxNQUFNLFNBQVEsSUFBSTs7UUFDbkcsS0FBSztnQkFDTCxNQUFNOzs7bUJBRVY7Ozs7UUFFSSxTQUFTLEtBQUMsTUFBTSxVQUFVO2FBQ3ZCLGlCQUFBLE9BQVEsc0JBQVE7O2dCQUNNLE9BQU87O3VCQUE1QixLQUFDLFdBQVc7Ozs7O21CQUVaLEtBQUM7Ozs7bUJBRVQ7Ozs7UUFFSSxTQUFTLEtBQUMsTUFBTSxVQUFVO2FBQ3ZCLGlCQUFBLE9BQVEsc0JBQVE7O2dCQUNLLE9BQU87O3VCQUEzQixLQUFDLFdBQVc7Ozs7O21CQUVaLEtBQUM7Ozs7bUJBRVQseUJBQVk7Ozs7UUFFUixTQUFTLEtBQUMsTUFBTSxVQUFVO2FBQ3JCLGlCQUFBLE9BQVEsc0JBQVE7Ozs7WUFDNkIsT0FBTzs7WUFBekQsT0FBTyxTQUFRLFdBQVcsV0FBVzs7UUFDckMsS0FBQyxNQUFNLFVBQVUsU0FBUztZQUV2QixNQUFNLEtBQUMsTUFBTSxVQUFVLEtBQUs7O21CQUMzQixLQUFDLFFBQVEsSUFBSTs7OztZQUViLEtBQUssS0FBSyxLQUFDLE9BQU8sTUFBTTtZQUN4QixLQUFDLE1BQU0sVUFBVTttQkFDakIsS0FBQzs7OzttQkFFVCwyQkFBYzs7OztRQUVWLE9BQU8sS0FBQyxNQUFNO2FBQ1gsS0FBSyxpQkFBTCxLQUFLLE9BQVEsdUJBQVcsS0FBSyxPQUFPLFNBQVE7O1lBQzNDLEtBQUMsV0FBVzttQkFDVjs7WUFDSCxNQUFNLEtBQUssUUFBUTs7WUFDbEIsS0FBSyxLQUFLLE9BQU8sS0FBSyxLQUFLLFFBQVEsS0FBSztZQUN4QyxJQUFJLE9BQU87WUFDWCxLQUFLO1lBQ0wsS0FBQzttQkFDQzs7ZUFDTjs7O21CQUVKOzs7O1FBRUksU0FBUzs0QkFDRSxLQUFDLE1BQU0sVUFBVTs7O1lBQXhCO2dCQUNlLEtBQUMsYUFBYSxJQUFJOztnQkFBakMsVUFBVTs7O2FBQ1gsS0FBQyxNQUFNLFVBQVUsaUJBQWpCLEtBQUMsTUFBTSxVQUFVLE9BQVE7O2dCQUNULEtBQUMsYUFBYSxLQUFDLE1BQU0sVUFBVSxPQUFPOztnQkFBckQsVUFBVTs7O2VBQ2Q7OzttQkFFSjs7ZUFBZ0IsS0FBQyxRQUFRLElBQUksY0FBYyxLQUFDLE1BQU0sVUFBVTs7O21CQUM1RDs7ZUFBZ0IsS0FBQyxNQUFNLFVBQVUsUUFBUSxLQUFDLFFBQVEsSUFBSTs7O21CQUV0RCx3QkFBVzs7WUFBa0QsS0FBQyxNQUFNLFVBQVUsS0FBSzs7bUJBQS9ELEtBQUMsUUFBUSxLQUFDLE1BQU0sVUFBVSxLQUFLOzs7O21CQUVuRCw0QkFBUyxLQUFJLEtBQUc7Ozs7YUFFSCxLQUFDLE1BQU0sVUFBVSxLQUFLLElBQUksS0FBQyxZQUFZOzs7O2FBRXpDLElBQUksU0FBVSxJQUFJLFNBQVE7O2tCQUMzQixLQUFDLFNBQVMsSUFBSTs7O1FBR3BCLEtBQUMsZUFBZSxJQUFJO1lBRWpCLElBQUksU0FBUTs7WUFDWCxLQUFDLE1BQU0sUUFBUSxNQUFNLE1BQU0sSUFBSSxLQUFLLElBQUk7WUFDeEMsS0FBQyxFQUFFLFNBQVMsSUFBSTs7aUJBQ1osSUFBSTs7WUFDUixLQUFDLE1BQU0sUUFBUSxNQUFNLE1BQU0sSUFBSTtZQUMvQixLQUFDLEVBQUUsU0FBUyxNQUFNLEtBQUssSUFBSTs7aUJBQ3ZCLElBQUk7O1lBQ1IsS0FBQyxNQUFNLFFBQVEsR0FBRyxJQUFJO1lBQ3RCLEtBQUMsRUFBRSxTQUFTLElBQUk7Ozs7WUFFaEIsS0FBQyxNQUFNLFFBQVE7WUFDZixLQUFDLEVBQUUsU0FBUzs7UUFFaEIsS0FBQyxPQUFPLE9BQU87WUFFWixJQUFJLFNBQVE7O2lCQUM2QixLQUFLLFNBQVMsS0FBQyxPQUFPLE1BQU07O2dCQUFwRSxLQUFLLE1BQU0sS0FBQyxPQUFPLE1BQU07O1lBQ3pCLEtBQUssSUFBSSxLQUFDLE9BQU8sTUFBTSxTQUFTLFNBQVMsSUFBSSxLQUFLLE1BQU0sSUFBSSxLQUFLLEtBQUssSUFBSSxLQUFLLFFBQVEsSUFBSSxLQUFLOzs7O1lBRWhHLEtBQUssV0FBVyxLQUFDLE9BQU8sTUFBTSxJQUFJOztVQUV0QyxLQUFDLE9BQU8saUJBQVIsS0FBQyxPQUFPLE9BQVE7UUFFaEIsS0FBSyxLQUFLLHlCQUFjLElBQUksMkJBQU87WUFFaEMsSUFBSTs7WUFDSCxJQUFJLEtBQVUsSUFBSTtZQUNsQixRQUFRLE1BQU0sSUFBSTs7UUFFdEIsS0FBQztRQUNELEtBQUMsT0FBTztRQUNSLEtBQUM7WUFFRSxJQUFJOzttQkFDSSxJQUFJO2lCQUNZLEtBQUMsT0FBTyxNQUFNOzs2QkFBbkMsS0FBQzs7Ozs7bUJBRVg7O2VBQWEsS0FBQyxTQUFRLFdBQVcsR0FBRyxPQUFPLFdBQVcsS0FBSyxLQUFLLE9BQU8sSUFBSSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFOzs7bUJBR3pGLDJCQUFjOztRQUVWLEtBQUMsTUFBTSxVQUFVLFlBQVk7WUFFMUIsTUFBTSxXQUFVLGFBQWEsTUFBTSxvQkFBYSxNQUFNLFNBQVMsTUFBTSxRQUFRLEtBQUM7O1lBQzdFLEtBQUMsZUFBZSxNQUFNO1lBQ3RCLEtBQUM7OztZQUdGLE1BQU0sU0FBUSxLQUFDOztvQkFDUCxNQUFNOztxQkFDVDtvQkFBVyxLQUFDOztxQkFDWjtxQkFDQTtvQkFBVyxLQUFDOzs7OztZQUVmLEtBQUMsS0FBSzs7OztxQkFDTixNQUFNLFFBQWUsU0FBUyxTQUFTOzs7O3FCQUN2QyxNQUFNLElBQUksTUFBTSxPQUFjLE9BQU07Ozs7WUFDcEMsTUFBTSxLQUFLLE1BQU0sVUFBUzs7OzthQUN0QixNQUFNLEtBQUssV0FBVyxNQUFNLEtBQU0sVUFBSTs7OztlQUUvQyxLQUFDOzs7bUJBRUw7Ozs7WUFFTyxLQUFDOztZQUNBLEtBQUMsYUFBYTs7O1FBR2xCLEtBQUMsV0FBYTtRQUNkLEtBQUMsYUFBYTtRQUVkLE9BQU8sTUFBTSxLQUFNLFVBQUk7UUFDdkIsS0FBTyxNQUFNLEtBQUssS0FBSztRQUN2QixTQUFVLFlBQVk7UUFDdEIsS0FBSyxLQUFLLFdBQVUsS0FBSyxZQUFZLFFBQVE7ZUFFN0MsS0FBSyxLQUFLLElBQUksaUJBQU8sS0FBSSxRQUFPOztZQUU1QixLQUFDLFdBQVc7Z0JBRVAsS0FBQzs7OztnQkFDVSxLQUFDOzt1QkFBZixLQUFDOztnQkFFQSxPQUFPLE9BQU8sU0FBUzs7Z0JBQ3RCLEtBQUssS0FBSyxXQUFVLE1BQU07K0JBQ047O29CQUFwQixZQUFJOzsrQkFDZ0I7O29CQUFwQixZQUFJOzs7O21CQUdSLEtBQUssS0FBSyxXQUFVLEtBQUssUUFBUSxRQUFRLEVBQUUsT0FBTzs7OzttQkFHMUQ7O2VBQWdCLElBQUksS0FBSyxLQUFDOzs7bUJBRTFCLDZCQUFnQjs7OzthQUVULHlCQUFBLEtBQU0sd0JBQUs7O21CQUNWLEtBQUMsTUFBTTs7OzttQkFFUCxLQUFDLE1BQU07Ozs7bUJBRWY7O3VCQUVhLEtBQUM7O21CQUNOLEtBQUMsU0FBUyxLQUFDOzs7O21CQUVYLEtBQUM7Ozs7bUJBRVQsNkJBQVUsTUFBSzs7c0JBRUY7OzRCQUNRLEtBQUM7O2dCQUNWLEtBQUssS0FBSyxXQUFVLE1BQU07dUJBQ3hCOztrQkFDSixLQUFDO21CQUNEOztjQUVKLEtBQUMsU0FBUztlQUNWOzs7bUJBRU4sNEJBQVM7O1lBRUEsS0FBQyxlQUFnQixNQUFNLFNBQVMsS0FBSyxLQUFDOzs7O2FBRXBDLEtBQUMsTUFBTSxVQUFVLE9BQU87O2dCQUNkLEtBQUMsZUFBZSxLQUFDLE9BQU8sTUFBTTs7Z0JBQTNDLEtBQUM7OztxQkFFSCxLQUFDLFNBQVM7OzttQkFFaEIsNkJBQVUsTUFBSyxLQUFJLEtBQUk7O1FBRW5CLEtBQUMsY0FBYyxLQUFDLFNBQVMsS0FBSyxJQUFJLElBQUk7UUFDdEMsS0FBQyxPQUFPO2NBQ04sS0FBQztZQUVBLEtBQUM7O21CQUNBLFFBQVEsTUFBTSxLQUFDLFlBQVksS0FBQyxPQUFPLE1BQU0sYUFBYSxPQUFPLEtBQUMsT0FBTyxNQUFNLEVBQUU7Ozs7bUJBRXJGLDZCQUFVOzs7O3VCQUVLLEtBQUM7Ozs7WUFFVCxNQUFNLFdBQVc7O1lBQ2hCLE9BQU87Ozs7WUFFUCxPQUFPLE1BQU0sU0FBUyxLQUFLLE1BQU0sSUFBSSxLQUFDOztZQUVyQyxNQUFNLFNBQVMsS0FBSyxLQUFDOzs7O3FCQUV4QixLQUFDLFNBQVM7OzttQkFHaEI7Ozs7VUFFSyxLQUFLLEtBQUssVUFBVSxNQUFNLGNBQWMsS0FBQyxLQUFLLFFBQVE7UUFFdkQsVUFBVTtZQUVQOztZQUNDLFVBQVUsS0FBQyxTQUFTLEtBQUssT0FBSyxFQUFFLFNBQU87Ozs7WUFFdkMsVUFBVSxLQUFDLFNBQVM7O1FBRXhCLFFBQVEsS0FBQyxLQUFLLGNBQVEsR0FBSyxjQUFLOzttQkFBVyxNQUFNLGNBQWMsUUFBUTs7UUFFdkUsY0FBUyxTQUFTLGNBQWM7UUFFaEMsUUFBUSxTQUFTO2NBRWY7ZUFFRixLQUFDLE9BQU87OzttQkFFWiw2QkFBVSxHQUFFLEtBQUksS0FBSTs7OztRQUloQixRQUFRLFFBQVE7WUFFYixNQUFNLFdBQVc7O1lBQ2hCLFVBQVUsTUFBTSxTQUFTOzs7O1lBRXpCLFVBQVUsTUFBTSxLQUFLLFFBQVEsTUFBTTs7WUFFcEMsTUFBTSxLQUFDLE1BQU0sVUFBVSxPQUFPOztrQkFDM0IsS0FBQyxRQUFRO2lCQUMyQjs7Z0JBQXRDLEtBQUssS0FBSyxZQUFZLElBQUksSUFBSTs7bUJBQzVCOzthQUVnQyxLQUFDLE1BQU0sVUFBVSxpQkFBakIsS0FBQyxNQUFNLFVBQVUsT0FBUSxzQkFBUTs7WUFBdkUsS0FBQyxNQUFNLFVBQVUsS0FBSyxLQUFDOztRQUd2QixvQkFBZSxLQUFDLGtCQUFvQixnQkFBUyxNQUFNLFNBQVMsUUFBUSxLQUFDO1lBRWxFOztZQUNDLGVBQWUsS0FBQyxPQUFPLE1BQU07WUFDN0IsYUFBZSxLQUFDLE9BQU8sTUFBTSxFQUFFLEtBQUs7O1lBRW5DLE1BQU0sU0FBUyxRQUFRLEtBQUM7Ozs7UUFJN0IsS0FBQyxjQUFjO1lBRUksT0FBTzs7a0JBQXhCLE9BQU87O2NBQ1AsS0FBSztRQUVQLGVBQVUsSUFBSSxXQUFXLEtBQUM7YUFFbkI7O1lBQ0gsS0FBQyxnQkFBZ0I7OztRQUdyQixLQUFDLG9CQUFlLElBQUksZUFBZSxLQUFDO3NCQUUzQixLQUFDOztZQUNOLCtCQUF1Qjs7O2tFQUdYLEtBQUMsY0FBRCxLQUFDO1FBRWpCLGNBQWMsS0FBQztRQUVmLGlCQUFVLE1BQU0sSUFBSSxLQUFDLGFBQWEsY0FBaUIsU0FBUztRQUU1RCxRQUFPLFVBQVUsV0FBTyxJQUFJLFNBQVMsS0FBQztZQUVuQyxLQUFDLGdCQUFlOzs7O1FBSW5CLEtBQUMsZUFBZSxLQUFDO2tFQUVELEtBQUMsY0FBRCxLQUFDO2VBRVYsS0FBQztRQUVSLEtBQUMsTUFBTSxRQUFRLE1BQU0sTUFBTSxLQUFDO1lBRXpCLFNBQVE7O1lBQ1AsT0FBTzs7UUFFWCxLQUFDLE9BQU8sTUFBTSxXQUFXO1FBQ3pCLEtBQUMsT0FBTyxNQUFNO1lBRVgsTUFBTSxJQUFJLEtBQUMsaUJBQWdCOztnQkFDdkIsVUFBVSxPQUFPLE9BQU8sS0FBSyxNQUFNOztnQkFDbEMsS0FBQyxPQUFPLFdBQVc7Z0JBQ25CLE9BQU87Ozs7O1lBRVgsS0FBQyxPQUFPOztRQUVaLFVBQVUsSUFBSSxNQUFNO1FBQ3BCLE9BQVUsUUFBUTtVQUVqQixPQUFPLFNBQVMsS0FBSyxrQkFBa0I7dUJBRS9COztZQUNMLEtBQUMsT0FBTyxNQUFNLE9BQU8sVUFBVTs7OztZQUUvQixNQUFNLE9BQU8sSUFBSSxnQkFBZ0IsTUFBTSxLQUFLLEtBQUM7WUFDN0MsT0FBQSxjQUFBLE1BQU8sTUFBTSxJQUFJLEtBQUM7WUFDbEIsS0FBQyxPQUFPLE1BQU0sT0FBTyxPQUFPOztRQUVoQyxRQUFRLEtBQUMsT0FBTztVQUNoQixnQkFBQSxNQUFPO1FBRVAsS0FBQyxPQUFPLE1BQU0sVUFBVTtZQUVyQjs7WUFDQyxLQUFDLE9BQU87WUFDUixRQUFRLFFBQU8sRUFBRSxFQUFFLEVBQUUsRUFBRSxPQUFPLElBQUksTUFBTSxFQUFFLEVBQUUsTUFBTSxNQUFNLEtBQUM7O1FBRTdELEtBQUMsT0FBTyxNQUFNLFFBQVEsUUFBUTtRQUU5QixLQUFDLE9BQU8sT0FBTztRQUVmLEtBQUMsTUFBTSxPQUFPLFFBQVEsT0FBTyxPQUFPO1lBRWpDOztZQUNDLEtBQUMsT0FBTyxNQUFNLFFBQVE7WUFDdEIsS0FBQyxPQUFPLE1BQU0sWUFBWSxlQUFjLE9BQU87Ozs7WUFFL0MsS0FBSyxXQUFXLEtBQUMsT0FBTyxNQUFNLEtBQUMsWUFBWSxJQUFJLElBQUk7O1FBRXZELEtBQUssV0FBVyxLQUFDLE9BQU8sTUFBTSxLQUFDO1VBRS9CLGdCQUFBLE1BQU87UUFFUCxLQUFLLEtBQUssY0FBYyxLQUFDO1lBRXRCLE9BQU8sSUFBSTs7aUJBQ0gsS0FBSyxTQUFTLEtBQUMsT0FBTyxNQUFNOztnQkFDL0IsS0FBQyxPQUFPLE1BQU0sV0FBVzs7O1lBRTlCLE9BQU8sSUFBSTs7aUJBQ0gsS0FBSyxTQUFTLEtBQUMsT0FBTyxNQUFNOztnQkFDL0IsS0FBQyxPQUFPLE1BQU0sV0FBVzs7O1lBRTlCLFFBQU8sVUFBVyxPQUFPLElBQUk7O1lBQzVCLEtBQUssS0FBSzs7UUFFZCxLQUFDO1FBQ0QsS0FBQztRQUVELEtBQUMsUUFBUSxNQUFNLEtBQUMsYUFBWSxJQUFJLEtBQUMsT0FBTyxNQUFNLE9BQU87UUFDckQsT0FBTyxNQUFRLEtBQUM7UUFDaEIsSUFBSSxLQUFXLEtBQUM7UUFDaEIsUUFBUSxNQUFPLEtBQUM7UUFFaEIsS0FBQyxFQUFFLFNBQVMsTUFBTSxLQUFLLEtBQUMsTUFBTTtRQUU5QixLQUFDLGdCQUFnQixLQUFDLFlBQVk7WUFFM0IsZUFBVSxJQUFJLElBQUksS0FBQzs7WUFDbEIsUUFBUSxNQUFNLE1BQU0sS0FBSyxPQUFPLG9CQUFtQixVQUFVOztlQUVqRTs7O21CQUVKLDhCQUFpQjs7OztRQUViLEtBQUMsT0FBTyxNQUFNO1FBQ2QsS0FBQyxPQUFPO1FBQ1IsS0FBQyxPQUFPLE1BQU0sV0FBVztRQUV6QixLQUFDLGVBQWU7bUVBRUEsS0FBQyxjQUFELEtBQUM7ZUFFVixLQUFDO1FBRVIsS0FBQyxNQUFNLFFBQVEsTUFBTSxNQUFNLEtBQUM7UUFFNUIsTUFBTSxPQUFPLElBQUksZ0JBQWdCLE1BQU0sS0FBSyxLQUFDO1FBQzdDLE9BQUEsY0FBQSxNQUFPLE1BQU0sSUFBSSxLQUFDO1FBRWxCLEtBQUMsT0FBTyxNQUFNLE9BQU8sT0FBTztRQUM1QixLQUFDLE9BQU8sTUFBTSxXQUFXO1FBQ3pCLEtBQUMsT0FBTyxPQUFPO1FBRWYsUUFBUSxVQUFVLEtBQUM7UUFFbkIsS0FBSyxLQUFLLGNBQWMsS0FBQztRQUV6QixLQUFDO1FBQ0QsS0FBQyxPQUFPO1FBRVIsS0FBQyxFQUFFLFVBQVUsRUFBRTtRQUNmLEtBQUMsRUFBRSxTQUFTLE1BQU0sS0FBSyxLQUFDO1FBRXhCLEtBQUM7UUFFRCxLQUFDLGdCQUFnQixLQUFDLFlBQVk7ZUFFOUI7OzttQkFJSiw2QkFBVTs7OztZQUVLLEtBQUMsT0FBTyxNQUFNOzttQkFBdkI7O1FBRUYsT0FBTyxLQUFDLE9BQU8sTUFBTTtRQUNyQixRQUFPLGVBQUEsT0FBTyxLQUFDO3NCQUVOOztZQUNMLEtBQUssS0FBSyxXQUFVLE1BQU07bUJBQ3hCOztRQUVOLE9BQU8sS0FBQyxZQUFZLEtBQUs7UUFFekIsZUFBVyxJQUFJLE1BQU0sS0FBSzthQUV2QixpQkFBQSxPQUFROztZQUNQLEtBQUssS0FBSyxXQUFVLHNCQUFzQjttQkFDeEM7O1lBRUgsU0FBUSxLQUFDOztZQUNSLEtBQUMsT0FBTyxNQUFNO1lBQ2QsS0FBQztZQUNELEtBQUMsZ0JBQWdCLEtBQUMsWUFBWTs7ZUFFbEM7OzttQkFFSiwwQkFBYyxNQUFLOzs7O2FBRzZCLEtBQUMsT0FBTyxNQUFNLG9CQUFhLE1BQU0sSUFBSSxVQUFTOzttQkFBeEYsT0FBTyxTQUFTLEtBQUMsT0FBTyxNQUFNOztRQUVoQyxvQkFBUSxLQUFDLE9BQU8sTUFBTSxFQUFFO1FBQ3hCLFFBQVEsTUFBTSxPQUFPLElBQUksZUFBZSxLQUFDLE9BQU8sTUFBTSxFQUFFO1FBQ3hELFFBQVEsTUFBTSxPQUFPLEtBQUMsT0FBTyxNQUFNO2VBRW5DLElBQUksTUFBTSxLQUFLOzs7bUJBRW5CLGdDQUFhOzs7O1FBRVQsY0FBUyxLQUFDLFNBQVM7YUFFVjs7OztlQUVULEtBQUM7OzttQkFFTCw4QkFBaUIsTUFBSzs7UUFFbEIsUUFBUSxXQUFXLEtBQUs7ZUFFeEIsS0FBQyxRQUFRLElBQUksZUFBZSxRQUFRLE1BQU07OzttQkFFOUM7Ozs7UUFFSSxNQUFNLFFBQVE7UUFDZCxPQUFPO3VCQUVFLEtBQUM7O1lBQ04sTUFBTSxNQUFNLElBQUksS0FBQztZQUNqQixPQUFPLE1BQU0sS0FBSyxLQUFDOztlQUV2QixLQUFDLE9BQU8sV0FBVyxJQUFJOzs7bUJBRTNCLDZCQUFVOzs7O1FBRU4sT0FBTyxLQUFLLElBQUksS0FBQyxPQUFPLE1BQU0sRUFBRTtRQUNoQyxPQUFPLEtBQUMsWUFBWSxLQUFLO2NBRXZCLElBQUksTUFBTSxLQUFLO1FBRWpCLEtBQUMsT0FBTyxNQUFNO1FBRWQsS0FBQyxlQUFlO1FBRWhCLEtBQUMsTUFBTSxRQUFRLE1BQU0sTUFBTTtRQUMzQixLQUFDLEVBQUUsU0FBUyxNQUFNLEtBQUs7UUFFdkIsS0FBQyxPQUFPLE9BQU87UUFFZixLQUFDLE9BQU8sTUFBTSxPQUFPLE9BQU8sTUFBTSxJQUFJO1FBQ3RDLEtBQUMsT0FBTyxNQUFNLE9BQU87UUFDckIsS0FBQyxPQUFPLE1BQU0sT0FBTyxTQUFTLEtBQUMsT0FBTyxNQUFNLEVBQUU7UUFFOUMsS0FBQyxRQUFRLE1BQU07UUFDZixPQUFPLE1BQU07UUFDYixJQUFJLEtBQUs7UUFFVCxRQUFRLE1BQU07UUFFZCxLQUFDLGdCQUFnQixLQUFLO2VBRXRCLEtBQUM7OzttQkFFTCxzQkFBUzs7OztZQUVGLE1BQU0sU0FBUTs7Z0NBRUUsS0FBQzs7O2dCQUFaO29CQUNHLE1BQU0sUUFBUSxRQUFROzt3QkFDbEIsSUFBSSxXQUFVOzt3QkFDYixLQUFDOzs7Ozs7O1FBSWpCLFNBQVM7NkJBRU0sS0FBQzs7O1lBQVo7Z0JBRUcsTUFBTSxRQUFRLFFBQVE7O2dCQUNyQixNQUFNLFVBQVU7b0JBQ2IsSUFBSSxXQUFVOztvQkFDYixTQUFTOztvQkFDSixNQUFNLFNBQVEsVUFBVSxRQUFROztvQkFBekM7Ozs7WUFFTCxNQUFNLFdBQVUsV0FBWSxNQUFNLFNBQVEsV0FBWSxNQUFNLFVBQVM7O2lDQUVyRCxLQUFDOzs7Z0JBQVo7cUJBQ2dCLFFBQVE7O29CQUF4Qjs7b0JBQ0csTUFBTSxRQUFRLFVBQVU7O3dCQUNwQixJQUFJLFdBQVU7O3dCQUNiLFNBQVM7O29CQUNiOzs7O1lBRUM7O21CQUFiLEtBQUM7Ozs7bUJBRUw7O1lBRU8sS0FBQyxPQUFPLHdCQUFvQixLQUFDLE9BQU8sTUFBTTs7bUJBQ3pDLEtBQUMsU0FBUyxLQUFLLEtBQUMsT0FBTyxNQUFNOzs7O21CQUU3QixLQUFDLE9BQU87Ozs7bUJBRWhCOzs7O1lBRU8sUUFBUSxTQUFTLFNBQVM7O1lBRXpCLFFBQVEsUUFBUSxTQUFTLGNBQUs7O3VCQUFPLEdBQUc7O1lBQ3hDLFFBQVEsTUFBTTtnQkFDRyxRQUFRLFdBQVU7O2dCQUFuQyxNQUFNOztZQUNOLGVBQVUsS0FBQyxPQUFPLE9BQUs7WUFDdkIsZUFBVSxLQUFDLE9BQU8sT0FBSzttQkFDdkIsS0FBSyxLQUFLLGNBQWEsTUFBTSxNQUFNLEtBQUssSUFBSSxNQUFJOzs7O21CQUt4RCxvQkFBTyxLQUFJOzs7O3FCQUllLEtBQVksY0FBYyx5QkFBMkIsUUFBUSxZQUFXLGdCQUFBLE1BQU87O21CQUE5RixLQUFDOzs0QkFFTyxLQUFDOzs7WUFBWjtnQkFDWSxRQUFRLFlBQVksUUFBUTs7Z0JBQXhDOzt3QkFDRyxRQUFRLDJCQUFSLFFBQVEsVUFBVzs7Z0JBQ2xCLFNBQVMsUUFBUSxNQUFNLElBQUk7cUJBQ2QsaUJBQUEsT0FBUSx3QkFBVTs7b0JBQS9CLEtBQUM7O29CQUNJOzs7Ozs7Z0JBRU47O2lCQUVIO3VCQUFpQyxLQUFLLEtBQUs7O2lCQUMzQzt1QkFBaUMsS0FBSyxLQUFLOztpQkFDM0M7dUJBQWlDLEtBQUssS0FBSzs7aUJBQzNDO3VCQUFpQyxLQUFLLEtBQUs7O2lCQUMzQzt1QkFBaUMsS0FBSyxLQUFLLGdCQUFnQixLQUFDOztpQkFDNUQ7aUJBQVM7dUJBQXdCLEtBQUssS0FBSzs7aUJBQzNDO3VCQUFpQyxLQUFLLEtBQUs7O2lCQUMzQzt1QkFBaUMsS0FBSyxLQUFLOztpQkFDM0M7aUJBQVE7aUJBQVM7dUJBQWdCLEtBQUM7O2lCQUNsQztpQkFBUztxQkFBK0MsS0FBQyxPQUFPLFlBQVk7OzJCQUEzQyxLQUFDOzs7aUJBQ2xDO2lCQUFjO3VCQUFtQixLQUFDOztpQkFDbEM7dUJBQWlDLEtBQUssS0FBSzs7aUJBQzNDO3VCQUFpQyxLQUFLLEtBQUs7O2lCQUMzQztpQkFBUTtpQkFBUTtpQkFBUTtpQkFDeEI7aUJBQVE7aUJBQVE7aUJBQVE7dUJBQVksS0FBQyxVQUFVLFNBQVMsb0JBQVM7O2lCQUNqRTtpQkFBUTt1QkFBeUIsS0FBSyxLQUFLOztpQkFDM0M7dUJBQWlDLEtBQUM7O2lCQUNsQztpQkFBUzt1QkFBd0IsS0FBQzs7aUJBQ2xDO2lCQUFPO2lCQUFXO3VCQUFnQixLQUFDOztpQkFDbkM7aUJBQVE7dUJBQXlCLEtBQUM7O2lCQUNsQzt1QkFBaUMsS0FBQzs7aUJBQ2xDO3VCQUFpQyxLQUFDOztpQkFDbEM7dUJBQWlDLEtBQUM7O2lCQUNsQztpQkFBYTt1QkFBb0IsS0FBQyxTQUFTOztpQkFDM0M7aUJBQWE7dUJBQW9CLEtBQUMsU0FBUzs7aUJBQzNDO2lCQUFjO3VCQUFtQixLQUFDOztpQkFDbEM7dUJBQWlDLEtBQUMsS0FBSzs7aUJBQ3ZDO2lCQUFRO3VCQUF5QixLQUFDLE9BQU87O2lCQUN6QztpQkFDQTtpQkFBYzt1QkFBbUIsS0FBQyxPQUFPLGdCQUFnQixLQUFDOztpQkFDMUQ7aUJBQVE7dUJBQXlCLEtBQUM7O2lCQUNsQztpQkFBYzt1QkFBbUIsS0FBQyxTQUFTOztpQkFDM0M7aUJBQWM7dUJBQW1CLEtBQUMsU0FBUzs7aUJBQzNDO2lCQUFjO3VCQUFtQixLQUFDLE9BQU87O2lCQUN6Qzt1QkFBaUMsS0FBQyxPQUFPOztpQkFDekM7aUJBQVE7aUJBQVE7dUJBQWlCLEtBQUMsTUFBTTs7aUJBQ3hDO2lCQUFRO3VCQUF5QixLQUFDLE9BQU8sUUFBUSxNQUFNLElBQUksS0FBQzs7aUJBQzVEO2lCQUFRO3VCQUF5QixLQUFLLEtBQUssYUFBYSxRQUFROztpQkFDaEU7dUJBQWlDLEtBQUssS0FBSzs7aUJBQzNDO2lCQUFZO3VCQUFxQixLQUFDOztpQkFDbEM7aUJBQWtCO3VCQUF1QixLQUFDOztpQkFDMUM7dUJBQWlDLEtBQUssS0FBSzs7aUJBQzNDO3VCQUFpQyxLQUFLLEtBQUs7O2lCQUMzQzt1QkFBaUMsS0FBQzs7aUJBQ2xDO3VCQUFpQyxLQUFLLEtBQUs7O2lCQUMzQzt1QkFBaUMsS0FBSyxLQUFLOzs7OzZCQUVoQyxLQUFDOzs7WUFBWjtnQkFDWSxRQUFRLFlBQVksUUFBUTs7Z0JBQXhDOztZQUNBLFNBQVMsUUFBUSxNQUFNLElBQUk7aUJBQ2QsaUJBQUEsT0FBUSx3QkFBVTs7Z0JBQS9CLEtBQUM7O2dCQUNFOzs7OztnQkFJQTs7aUJBQ0g7dUJBQWlDLEtBQUM7O2lCQUNsQzt1QkFBaUMsS0FBQzs7Ozs7O21CQUUxQyxzQkFBUzs7ZUFBUyxLQUFDLFFBQVE7OzttQkFFM0Isc0JBQVM7O2VBQVMsS0FBQyxNQUFNLE1BQU0sUUFBUSxTQUFTOzs7bUJBRWhEOztZQUVPLEtBQUMsU0FBUzs7bUJBQWMsS0FBQyxTQUFTOztZQUNsQyxLQUFDLFNBQVM7O21CQUFjLEtBQUMsU0FBUzs7ZUFFckMsS0FBSyxLQUFLLFlBQVksS0FBQyxPQUFPLFFBQVEsc0JBQXNCLE1BQU07OzttQkFFdEU7Ozs7WUFFTyxLQUFDLFNBQVM7O21CQUFjLEtBQUMsU0FBUzs7WUFDbEMsS0FBQyxTQUFTOzttQkFBYyxLQUFDLFNBQVM7O1lBRWxDLGVBQWUsS0FBQyxPQUFPLFFBQVE7O21CQUM5QixLQUFLLEtBQUssWUFBWSxhQUFhLE1BQU07Ozs7bUJBRWpELHlCQUFZLE1BQUssTUFBSzs7UUFFbEIsS0FBQyxpQkFBZ0IsS0FBSyxLQUFLLEtBQUssS0FBSyxNQUFNO2VBQzNDLEtBQUM7OzttQkFHTCx1QkFBVSxNQUFLLE1BQUssTUFBSzs7OztRQUVyQixlQUFVLE9BQUs7UUFFZixRQUFRO1lBRUwsT0FBTzs7WUFDTixLQUFDLE9BQU8sTUFBTSxPQUFPO1lBQ3JCLEtBQUMsT0FBTyxNQUFNLE9BQU87WUFDckIsS0FBQyxPQUFPO1lBQ1IsS0FBQyxPQUFPOzs7O1lBRVIsS0FBQyxPQUFPO1lBQ1IsS0FBQyxPQUFPOztRQUVaLFFBQVEsU0FBUyxLQUFLLEtBQUssS0FBSztRQUNoQyxRQUFRLFNBQVMsS0FBSyxLQUFLLEtBQUs7UUFDaEMsS0FBQztnQkFDRCxLQUFDLE9BQU8saUJBQVIsS0FBQyxPQUFPLE9BQVE7OzttQkFHcEIsMkJBQWM7O1FBRVYsS0FBQyxNQUFNLElBQUksSUFBSTtRQUNmLEtBQUMsTUFBTSxNQUFNLFlBQVk7UUFDekIsS0FBQyxNQUFNLE9BQU8sSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7UUFDaEMsS0FBQyxNQUFNO1FBQ1AsS0FBQyxNQUFNLE9BQU8sSUFBSTtRQUNsQixLQUFDLE1BQU0sS0FBSyxJQUFJO2VBQ2hCLEtBQUM7OzttQkFFTCw0QkFBZSxRQUFPOztnQkFHWDs7aUJBQ0g7b0JBQ29CLFdBQWIsS0FBQyxNQUFNOztvQkFDTixLQUFDLE1BQU0sR0FBRyxLQUFDLE1BQU07O3VCQUNyQixLQUFDLE1BQU07O2lCQUNYO29CQUNvQixXQUFiLEtBQUMsTUFBTTs7b0JBQ04sS0FBQyxNQUFNLEdBQUcsS0FBQyxNQUFNOzt1QkFDckIsS0FBQyxNQUFNOzs7Ozs7bUJBRW5COztZQUVTLEtBQUMsYUFBWSxLQUFDOzs7O2VBRW5CLEtBQUMsV0FBVyxXQUFXLEtBQUMsS0FBSyxLQUFDLFdBQVcsWUFBWTs7O21CQUV6RCx5QkFBWTs7Y0FFRyxLQUFDOzttQkFBVjs7ZUFDRixLQUFLLElBQUksRUFBRSxLQUFDLFdBQVcsV0FBVzs7O21CQUV0Qzs7OztZQUVTLEtBQUM7Ozs7UUFFTixhQUFhLEtBQUM7UUFDZCxLQUFDLFdBQVc7UUFDWixLQUFDLFdBQVcsWUFBWTtRQUt4QixRQUFRLFFBQVE7UUFFaEIsYUFBYSxLQUFDLE9BQU8sTUFBTTtRQUUzQixLQUFDLEVBQUU7UUFFSCxLQUFDLE1BQU0sU0FBUyxLQUFDLE9BQU8sTUFBTTtRQUU5QixLQUFDLE9BQU87UUFFUixLQUFDO1FBRUQsY0FBYyxLQUFDLEtBQUssTUFBTSxhQUFpQixLQUFDLE9BQU8sY0FBa0IsS0FBQyxPQUFPO1lBRzFFLEtBQUMsS0FBSyxNQUFNOztpQkFDVyxLQUFDLE9BQU87O2dCQUE5QixLQUFDLE9BQU87O1lBQ1IsS0FBQyxNQUFNO1lBQ1AsS0FBQyxPQUFPO1lBQ1IsS0FBQyxPQUFPOztRQUVaLEtBQUMsS0FBSztRQUNOLEtBQUMsTUFBTTtRQUNQLEtBQUMsT0FBTztRQUNSLEtBQUMsT0FBTztRQUNSLEtBQUMsT0FBTztRQUNSLEtBQUMsTUFBTTtRQUNQLEtBQUMsT0FBTztRQUNSLEtBQUMsU0FBUztRQUNWLEtBQUMsU0FBUztRQUNWLEtBQUMsT0FBTztRQUNSLEtBQUMsT0FBTztRQUNSLEtBQUMsUUFBUTtRQUNULEtBQUMsTUFBTTtRQUdQLFNBQVMsS0FBQyxPQUFPO1FBQ2pCLEtBQUMsT0FBTztRQUNSLEtBQUMsRUFBRTtZQUN3Qzs7WUFBM0MsS0FBQyxPQUFPLHdCQUF3Qjs7UUFHaEMsS0FBQyxFQUFFO1lBRWEsS0FBQyxFQUFFLFNBQVMsS0FBQzs7WUFBN0IsS0FBQzs7UUFFRCxLQUFDLE1BQU0sT0FBTyxRQUFRLE9BQU8sT0FBTztzQkFFNUIsWUFBZSxLQUFDLE9BQU8sTUFBTTs7bUJBQ2pDLEtBQUssS0FBSzs7OztXQXoxQ3JCOzs7ZUEyMUNNLElBQUk7QUFFVjs7SUFDRyxJQUFJIn0=
