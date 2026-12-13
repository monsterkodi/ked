var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, assert: function (f,l,c,m,t) { if (!t) {console.log(f + ':' + l + ':' + c + ' ▴ ' + m)}}, isFunc: function (o) {return typeof o === 'function'}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }};_k_.y5=_k_.k.F256(_k_.k.y(5))

var FOCUS_HISTORY, FRAME_MS, KED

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
let profile = kxk.profile
let noon = kxk.noon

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
import coco from "./util/coco.js"
import cocoTools from "./util/cocoTools.js"

import rounded from "./util/img/rounded.js"
import squares from "./util/img/squares.js"
import sircels from "./util/img/sircels.js"

import mode from "./edit/mode.js"
import susan from "./edit/susan.js"
import state from "./edit/state.js"

import belt from "./edit/tool/belt.js"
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

import nutshell from "./view/nutshell/nutshell.js"

import child_process from "child_process"
let exec = child_process.exec

FRAME_MS = 16
FOCUS_HISTORY = 8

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
        this["closeDiffTab"] = this["closeDiffTab"].bind(this)
        this["inDiffTab"] = this["inDiffTab"].bind(this)
        this["showDiffTab"] = this["showDiffTab"].bind(this)
        this["cycleTab"] = this["cycleTab"].bind(this)
        this["closeAllTabs"] = this["closeAllTabs"].bind(this)
        this["closeTab"] = this["closeTab"].bind(this)
        this["addMessageTab"] = this["addMessageTab"].bind(this)
        this["makeNote"] = this["makeNote"].bind(this)
        this["isNote"] = this["isNote"].bind(this)
        this["createFile"] = this["createFile"].bind(this)
        this["newTab"] = this["newTab"].bind(this)
        this["newFile"] = this["newFile"].bind(this)
        this["setCurrentFile"] = this["setCurrentFile"].bind(this)
        this["onHangup"] = this["onHangup"].bind(this)
        this["quit"] = this["quit"].bind(this)
        this["onFocusReturn"] = this["onFocusReturn"].bind(this)
        this["onFocusName"] = this["onFocusName"].bind(this)
        this["arrange"] = this["arrange"].bind(this)
        this["onProjectIndexed"] = this["onProjectIndexed"].bind(this)
        this["appendCocoPrompt"] = this["appendCocoPrompt"].bind(this)
        this["nextCocoTurnPrompt"] = this["nextCocoTurnPrompt"].bind(this)
        this["startCoco"] = this["startCoco"].bind(this)
        this["restoreCurrent"] = this["restoreCurrent"].bind(this)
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
        this.nutshell = new nutshell(this.screen)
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
        post.on('file.new',this.createFile)
        post.on('tab.load',this.loadTab)
        post.on('message.tab',this.addMessageTab)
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
        post.on('focus.return',this.onFocusReturn)
        this.contextHandlers = [this.dircol,this.funcol,this.editor]
        this.mouseHandlers = [this.input,this.context,this.finder,this.searcher,this.replacer,this.clippo,this.differ,this.quicky,this.browse,this.saveas,this.droop,this.menu,this.macro,this.nutshell,this.dircol,this.funcol,this.editor,this.title]
        this.wheelHandlers = [this.finder,this.searcher,this.replacer,this.clippo,this.differ,this.quicky,this.browse,this.saveas,this.droop,this.macro,this.nutshell,this.dircol,this.funcol,this.editor]
        this.keyHandlers = [this.input,this.context,this.finder,this.searcher,this.replacer,this.clippo,this.differ,this.quicky,this.browse,this.saveas,this.droop,this.menu,this.macro,this.nutshell,this.dircol,this.funcol,this.editor,this.title]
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
        post.removeListener('file.new',this.createFile)
        post.removeListener('tab.load',this.loadTab)
        post.removeListener('message.tab',this.addMessageTab)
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
        post.removeListener('focus.return',this.onFocusReturn)
        post.removeListener('project.indexed',this.onProjectIndexed)
        this.nutshell.stop()
        await (this.coco != null ? this.coco.stop() : undefined)
        if (this.title && !this.args.test)
        {
            this.saveTabs()
            this.nutshell.save()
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
        var below, frame, i, info, rows, section, selected, text, _342_15_, _371_73_

        frame = this.t.out.join('')
        this.t.out = []
        this.vterm = ((_342_15_=this.vterm) != null ? _342_15_ : new vterm(this.t.cols(),this.t.rows()))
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
                below += `\x1b[${this.t.rows() + 1 + i};1H\x1b[2K` + (((_371_73_=section[i]) != null ? _371_73_ : ''))
            }
            process.stdout.write(frame + '\x1b[0m' + below)
            return
        }
        text = (this.args.colors ? this.vterm.colored() : this.vterm.text())
        return process.stdout.write('\n' + text.join('\n') + '\n' + section.join('\n') + '\n')
    }

    KED.prototype["startup"] = async function ()
    {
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
        await this.startCoco()
        if (!this.args.headless)
        {
            watcher.watch(slash.path(_k_.dir(),'../../kode'))
        }
        if (this.args.fresh)
        {
            return
        }
        await this.restoreTabs()
        this.nutshell.restore()
        if (!this.args.new)
        {
            await this.restoreCurrent()
        }
        return this.nutshell.restoreFocus()
    }

    KED.prototype["restoreCurrent"] = async function ()
    {
        var file, tab

        if (!_k_.empty((this.currentFile)) || !_k_.empty((this.loadingFile)) || (this.title.titletabs.active != null))
        {
            return
        }
        if (file = this.session.get("editor▸file"))
        {
            return await this.loadFile(file)
        }
        else if (tab = this.title.titletabs.tabs[0])
        {
            return await this.loadTab(tab,'drop')
        }
        else
        {
            this.hideEditor()
            return this.menu.show(true)
        }
    }

    KED.prototype["startCoco"] = async function ()
    {
        if (this.args.headless || !config.get('coco.enable'))
        {
            return
        }
        this.coco = new coco({log:true,folders:Object.keys(prjcts.projects)})
        post.on('project.indexed',this.onProjectIndexed)
        return await this.coco.start()
    }

    KED.prototype["nextCocoTurnPrompt"] = function ()
    {
        var text

        if (this.nutshell.visible() && this.nutshell.prompt.hasFocus())
        {
            return this.nutshell.send()
        }
        text = cocoTools.promptText(false)
        if (_k_.empty(text.trim()))
        {
            return this.nutshell.open()
        }
        return this.nutshell.fill(text)
    }

    KED.prototype["appendCocoPrompt"] = function ()
    {
        var text

        text = cocoTools.promptText()
        if (_k_.empty(text.trim()))
        {
            return
        }
        return this.nutshell.append(text)
    }

    KED.prototype["onProjectIndexed"] = function (prjPath)
    {
        if (!this.coco || _k_.in(prjPath,this.coco.folders))
        {
            return
        }
        return this.coco.setFolders(this.coco.folders.concat([prjPath]))
    }

    KED.prototype["arrange"] = function ()
    {
        var dcw, eh, fcw, h, nh, th, w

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
        nh = (this.nutshell.visible() ? this.nutshell.height() : 0)
        if (nh)
        {
            this.nutshell.layout(0,h - nh,w,nh)
        }
        h -= nh
        if (this.dircol.visible() && this.dircol.active)
        {
            this.dircol.layout(0,0,dcw,h)
        }
        eh = _k_.max(0,h - th)
        if (this.funcol.visible() && this.funcol.active)
        {
            this.funcol.layout(w - fcw,th,fcw,eh)
        }
        if (this.title.visible())
        {
            this.title.layout(dcw,0,w - dcw,1)
        }
        return this.editor.layout(dcw,th,w - dcw - fcw,eh)
    }

    KED.prototype["onFocusName"] = function (name)
    {
        var old, _473_43_

        old = this.focusName
        if (old && old !== name)
        {
            this.focusHistory = (((_473_43_=this.focusHistory) != null ? _473_43_ : [])).filter(function (n)
            {
                return n !== old && n !== name
            }).concat([old]).slice(-FOCUS_HISTORY)
        }
        return this.focusName = name
    }

    KED.prototype["onFocusReturn"] = function (from)
    {
        var name, _478_35_

        var list = _k_.list((((_478_35_=this.focusHistory) != null ? _478_35_ : [])).slice().reverse())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            name = list[_a_]
            if (name === from || !view.available(name))
            {
                continue
            }
            return post.emit('focus',name)
        }
        return post.emit('focus','editor')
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
        this.title.titletabs.active = (rectree ? null : {text:''})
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

    KED.prototype["createFile"] = function ()
    {
        if (this.isNote())
        {
            return this.newTab()
        }
        return this.newFile()
    }

    KED.prototype["isNote"] = function ()
    {
        var meta

        meta = this.title.titletabs.active
        return ((meta != null ? meta.text : undefined) != null) && (!_k_.empty((meta.label)) || !_k_.empty((meta.text)) || this.editor.state.isDirty())
    }

    KED.prototype["makeNote"] = function (label, text)
    {
        var made, message, st, tab, tabs

        text = text.split('\n').map(function (l)
        {
            return kstr.detab(l)
        }).join('\n')
        st = this.editor.state
        made = new state(st.cells,st.owner())
        message = !_k_.empty(label)
        made.syntax.setExt((message ? 'md' : 'txt'))
        made.loadLines(text.split('\n'))
        if (message)
        {
            made.wrappable = true
            made.setWrapRanges([[0,made.s.lines.length - 1]])
        }
        tabs = this.title.titletabs
        tab = {file:null,modes:((message ? ['markd'] : [])),state:tabs.strip(made),text:text}
        if (message)
        {
            tab.label = label
        }
        return tab
    }

    KED.prototype["addMessageTab"] = function (title, body)
    {
        this.title.titletabs.append(this.makeNote(title,body))
        return this.redraw()
    }

    KED.prototype["closeTab"] = function ()
    {
        var tab

        if (this.inDiffTab())
        {
            return this.closeDiffTab()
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

    KED.prototype["showDiffTab"] = async function (opt)
    {
        var data, files, gitDir, label, name, tab, tabs, _613_35_, _613_50_, _620_24_, _620_35_, _620_65_, _621_24_

        gitDir = await git.dir(((_613_35_=opt.repo) != null ? _613_35_ : ((_613_50_=this.currentFile) != null ? _613_50_ : process.cwd())))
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
            var _617_64_

            return {path:(((_617_64_=fpatch.newPath) != null ? _617_64_ : fpatch.oldPath)),status:fpatch.status}
        })
        if (_k_.empty(files))
        {
            return {files:files}
        }
        label = ((_620_24_=opt.tab) != null ? _620_24_ : [((_620_35_=opt.rev) != null ? _620_35_ : 'changes')].concat(((_620_65_=opt.paths) != null ? _620_65_ : [])).join(' '))
        name = ((_621_24_=opt.tab) != null ? _621_24_ : `git ${gitDir} ${label}`)
        tab = {kind:'diff',name:name,dir:gitDir,label:label,diff:{patch:data.patch,root:gitDir,sources:data.sources,solo:false}}
        tabs = this.title.titletabs
        tabs.tabs.unshift(tab)
        await this.loadTab(tab)
        tabs.tabs = tabs.tabs.filter(function (other)
        {
            return other.kind !== 'diff' || other.name !== tab.name
        })
        tabs.adjustText()
        return {files:files}
    }

    KED.prototype["inDiffTab"] = function ()
    {
        return (this.title.titletabs.active != null ? this.title.titletabs.active.kind : undefined) === 'diff'
    }

    KED.prototype["closeDiffTab"] = function ()
    {
        var tab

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

    KED.prototype["saveTabs"] = function ()
    {
        var current, meta, text

        meta = this.title.titletabs.active
        text = this.editor.state.getText()
        current = (!_k_.empty(((meta != null ? meta.label : undefined))) ? {label:meta.label,text:text,current:true} : {text:text,current:true})
        if (!((meta != null ? meta.text : undefined) != null))
        {
            current = null
        }
        if ((meta != null ? meta.kind : undefined) === 'diff')
        {
            current = Object.assign(this.title.titletabs.diffEntry(meta),{current:true})
        }
        return this.session.set('editor▸tabs',this.title.titletabs.entries(current))
    }

    KED.prototype["restoreTabs"] = async function ()
    {
        var current, entry, tab, tabs, _657_49_

        tabs = this.title.titletabs
        current = null
        var list = ((_657_49_=this.session.get('editor▸tabs')) != null ? _657_49_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            entry = list[_a_]
            if (_k_.isStr(entry))
            {
                tabs.restore([entry])
            }
            else if (entry.kind === 'diff')
            {
                tab = tabs.diffTab(entry)
                tabs.append(tab)
                if (entry.current)
                {
                    current = tab
                }
            }
            else if ((entry.text != null))
            {
                tab = this.makeNote(entry.label,entry.text)
                tabs.append(tab)
                if (entry.current)
                {
                    current = tab
                }
            }
        }
        if (current)
        {
            return await this.loadTab(current,'drop')
        }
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
        var _705_41_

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
            this.title.setDiff('',tab.label,'msg')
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
        post.emit('file.loaded',((_705_41_=tab.file) != null ? _705_41_ : null))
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
        var _779_20_

        if ((data != null ? (_779_20_=data.zen) != null ? _779_20_.enable : undefined : undefined))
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
        else if (((this.title.titletabs.active != null ? this.title.titletabs.active.text : undefined) != null))
        {
            this.editor.state.loadLines(this.title.titletabs.active.text.split('\n'))
            if (!_k_.empty(this.title.titletabs.active.label))
            {
                this.editor.state.setWrapRanges([[0,this.editor.state.s.lines.length - 1]])
            }
            this.t.setCursor(0,0)
            return this.redraw()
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
            if (!!_k_.empty((this.currentFile)) && !((this.title.titletabs.active != null ? this.title.titletabs.active.text : undefined) != null))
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
        if ((this.title.titletabs.active != null ? this.title.titletabs.active.kind : undefined) === 'diff' || this.isNote())
        {
            this.title.titletabs.park(this.currentFile)
        }
        this.title.titletabs.active = null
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
        _k_.assert("kode/ked/ked.kode", 908, 8, 'loadingFile' + " this.loadingFile", this.loadingFile)
        readingFile = this.loadingFile
        isImage = _k_.in(slash.ext(this.loadingFile).toLowerCase(),fileutil.imageExtensions)
        text = (isImage ? '' : await nfs.readText(this.loadingFile))
        if (this.loadingFile !== readingFile)
        {
            return
        }
        this.setCurrentFile(this.loadingFile)
        _k_.assert("kode/ked/ked.kode", 922, 8, 'currentFile' + " this.currentFile", this.currentFile)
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
        _k_.assert("kode/ked/ked.kode", 1016, 8, 'currentFile' + " this.currentFile", this.currentFile)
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
        if (_k_.empty((path)) && ((this.title.titletabs.active != null ? this.title.titletabs.active.text : undefined) != null))
        {
            this.title.titletabs.active.text = text
            this.editor.state.clearHistory()
            this.redraw()
            return true
        }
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
        var areas, _1084_36_

        if ((this.editor.state.rectree != null) && slash.ext(path) === 'sheet')
        {
            return layout.sourceOf(this.editor.state.rectree)
        }
        areas = ((_1084_36_=this.editor.state.s.sue) != null ? _1084_36_ : [])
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
        if (key === 'shift+return')
        {
            key = 'return'
            event = Object.assign({},event,{combo:key,mod:'',char:'\n'})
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

            case 'shift+alt+cmd+c':
                return post.emit('nutshell.toggle')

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
                if (!this.funcol.colorpicker.hasFocus() && !this.inDiffTab())
                {
                    return this.saveFile()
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
                if (!this.inDiffTab())
                {
                    return this.reloadFile()
                }
                break
            case 'alt+r':
            case 'alt+cmd+r':
            case 'alt+cmd+k':
                return this.restart()

            case 'cmd+n':
            case 'ctrl+n':
                return this.createFile()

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
                return this.nextCocoTurnPrompt()

            case 'ctrl+alt+cmd+c':
                return ((this.nutshell.visible() && this.nutshell.prompt.hasFocus()) ? this.nutshell.toggleMaximized() : this.appendCocoPrompt())

            case 'cmd+return':
                if (this.nutshell.visible() && this.nutshell.prompt.hasFocus())
                {
                    return this.nutshell.send()
                }
                break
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
            this.nutshell.draw()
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia2VkLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2tlZC9rZWQua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNPLFVBQUE7SUFBZTtJQUFRO0lBQUs7SUFBTTtJQUFLO0lBQUs7SUFBSztJQUFJO0lBQU07SUFBUTtJQUFROztPQUM1RCxhQUFoQjtPQUF1QixjQUF2Qjs7T0FDZ0IsY0FBaEI7T0FBd0IsY0FBeEI7T0FBZ0MsV0FBaEM7T0FBcUMsY0FBckM7T0FBNkMsVUFBN0M7T0FBaUQsYUFBakQ7T0FBd0QsZ0JBQXhEO09BQWtFLFdBQWxFO09BQXVFLGVBQXZFO09BQWdGLFlBQWhGO09BQXNGLFdBQXRGO09BQTJGLGdCQUEzRjs7T0FDZ0IsY0FBQTtPQUFRLGNBQUE7T0FBUSxjQUFBOztPQUNoQixXQUFoQjtPQUFxQixZQUFyQjtPQUEyQixZQUEzQjs7T0FDZ0IsV0FBWDtPQUFnQixVQUFoQjtPQUFvQixhQUFwQjs7T0FDVyxjQUFWOztPQUNVLFdBQVg7T0FBZ0IsWUFBaEI7O09BQ1csWUFBWDs7T0FDVyxpQkFBWDs7T0FDVyxhQUFWO09BQWlCLFdBQWpCO09BQXNCLFlBQXRCOztPQUNVLGNBQVY7T0FBa0IsV0FBbEI7T0FBdUIsWUFBdkI7T0FBNkIsYUFBN0I7T0FBb0MsZUFBcEM7T0FBNkMsZUFBN0M7T0FBc0QsYUFBdEQ7T0FBNkQsYUFBN0Q7O09BQ1UsYUFBWDtPQUFrQixhQUFsQjtPQUF5QixhQUF6QjtPQUFnQyxhQUFoQztPQUF1QyxZQUF2QztPQUE2QyxhQUE3Qzs7T0FDVyxlQUFYOztPQUNQLG9CQUFBO0lBQWtCOztBQUV0QixXQUFXO0FBQ1gsZ0JBQWdCOztBQUVmLE9BQUQ7O2FBRUksS0FBRzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O1FBRUMsT0FBTyxNQUFNO1FBRWIsS0FBQyxVQUFVO1FBQ1gsS0FBQyxPQUFPLEtBQUs7Ozs7Ozs7Ozs7O0dBYUwsUUFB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
