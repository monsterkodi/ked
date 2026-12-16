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

import coco from "./coco/coco.js"
import kedmcp from "./coco/kedmcp.js"

import rounded from "./util/img/rounded.js"
import squares from "./util/img/squares.js"
import sircels from "./util/img/sircels.js"

import mode from "./edit/mode.js"
import susan from "./edit/susan.js"
import state from "./edit/state.js"

import belt from "./edit/tool/belt.js"
import sue from "./edit/tool/sue.js"
import layout from "./edit/tool/layout.js"
import nodeinfo from "./edit/tool/nodeinfo.js"

import filepos from "./edit/mode/filepos.js"

import view from "./view/base/view.js"
import input from "./view/base/input.js"
import label from "./view/base/label.js"
import colorslider from "./view/base/colorslider.js"
import matrix from "./view/base/matrix.js"
import radio from "./view/base/radio.js"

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
Object.assign(nodeinfo.VIEWS,{label:label,input:input,colorslider:colorslider,matrix:matrix,radio:radio})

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
        var data, session, _253_25_

        if (this.profiling)
        {
            session = this.profiling
            this.profiling = null
            this.title.profiling = false
            this.redraw()
            data = await profile.cpuStop(session)
            this.profileFile = ((_253_25_=this.profileFile) != null ? _253_25_ : slash.path(_k_.dir(),'../../ked.cpuprofile'))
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
        if (!this.args.fresh)
        {
            this.nutshell.restore()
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
        var resume

        if (this.args.headless || !config.get('coco.enable'))
        {
            return
        }
        if (!this.args.fresh)
        {
            resume = this.session.get('nutshell▸feed')
        }
        this.coco = new coco({log:true,folders:Object.keys(prjcts.projects),statusDir:'~/.claude/js',resume:resume})
        post.on('project.indexed',this.onProjectIndexed)
        return await this.coco.start()
    }

    KED.prototype["nextCocoTurnPrompt"] = function ()
    {
        var text

        if (this.nutshell.visible() && this.nutshell.prompt.hasFocus())
        {
            return this.nutshell.turns.grabFocus()
        }
        text = kedmcp.promptText(false)
        if (_k_.empty(text.trim()))
        {
            return this.nutshell.open()
        }
        return this.nutshell.fill(text)
    }

    KED.prototype["appendCocoPrompt"] = function ()
    {
        var text

        text = kedmcp.promptText()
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
        var old, _477_43_

        old = this.focusName
        if (old && old !== name)
        {
            this.focusHistory = (((_477_43_=this.focusHistory) != null ? _477_43_ : [])).filter(function (n)
            {
                return n !== old && n !== name
            }).concat([old]).slice(-FOCUS_HISTORY)
        }
        return this.focusName = name
    }

    KED.prototype["onFocusReturn"] = function (from)
    {
        var name, _482_35_

        var list = _k_.list((((_482_35_=this.focusHistory) != null ? _482_35_ : [])).slice().reverse())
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
        var data, files, gitDir, label, name, tab, tabs, _617_35_, _617_50_, _624_24_, _624_35_, _624_65_, _625_24_

        gitDir = await git.dir(((_617_35_=opt.repo) != null ? _617_35_ : ((_617_50_=this.currentFile) != null ? _617_50_ : process.cwd())))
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
            var _621_64_

            return {path:(((_621_64_=fpatch.newPath) != null ? _621_64_ : fpatch.oldPath)),status:fpatch.status}
        })
        if (_k_.empty(files))
        {
            return {files:files}
        }
        label = ((_624_24_=opt.tab) != null ? _624_24_ : [((_624_35_=opt.rev) != null ? _624_35_ : 'changes')].concat(((_624_65_=opt.paths) != null ? _624_65_ : [])).join(' '))
        name = ((_625_24_=opt.tab) != null ? _625_24_ : `git ${gitDir} ${label}`)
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
        var current, entry, tab, tabs, _661_49_

        tabs = this.title.titletabs
        current = null
        var list = ((_661_49_=this.session.get('editor▸tabs')) != null ? _661_49_ : [])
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
        var _709_41_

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
        post.emit('file.loaded',((_709_41_=tab.file) != null ? _709_41_ : null))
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
        var _783_20_

        if ((data != null ? (_783_20_=data.zen) != null ? _783_20_.enable : undefined : undefined))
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
        _k_.assert("kode/ked/ked.kode", 912, 8, 'loadingFile' + " this.loadingFile", this.loadingFile)
        readingFile = this.loadingFile
        isImage = _k_.in(slash.ext(this.loadingFile).toLowerCase(),fileutil.imageExtensions)
        text = (isImage ? '' : await nfs.readText(this.loadingFile))
        if (this.loadingFile !== readingFile)
        {
            return
        }
        this.setCurrentFile(this.loadingFile)
        _k_.assert("kode/ked/ked.kode", 926, 8, 'currentFile' + " this.currentFile", this.currentFile)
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
        _k_.assert("kode/ked/ked.kode", 1020, 8, 'currentFile' + " this.currentFile", this.currentFile)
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
        var areas, _1088_36_

        if ((this.editor.state.rectree != null) && slash.ext(path) === 'sheet')
        {
            return layout.sourceOf(this.editor.state.rectree)
        }
        areas = ((_1088_36_=this.editor.state.s.sue) != null ? _1088_36_ : [])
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
        var handler, result, _1265_67_, _1266_68_, _1267_74_, _1268_75_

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
            case 'ctrl+cmd+up':
                if (this.nutshell.visible())
                {
                    return ((_1265_67_=this.nutshell.resizeBy(1)) != null ? _1265_67_ : true)
                }
                break
            case 'ctrl+cmd+down':
                if (this.nutshell.visible())
                {
                    return ((_1266_68_=this.nutshell.resizeBy(-1)) != null ? _1266_68_ : true)
                }
                break
            case 'ctrl+cmd+right':
                if (this.nutshell.visible())
                {
                    return ((_1267_74_=this.nutshell.toggleMaximized(1)) != null ? _1267_74_ : true)
                }
                break
            case 'ctrl+cmd+left':
                if (this.nutshell.visible())
                {
                    return ((_1268_75_=this.nutshell.toggleMaximized(-1)) != null ? _1268_75_ : true)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia2VkLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2tlZC9rZWQua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNPLFVBQUE7SUFBZTtJQUFRO0lBQUs7SUFBTTtJQUFLO0lBQUs7SUFBSztJQUFJO0lBQU07SUFBUTtJQUFROztPQUM1RCxhQUFoQjtPQUF1QixjQUF2Qjs7T0FDZ0IsY0FBaEI7T0FBd0IsY0FBeEI7T0FBZ0MsV0FBaEM7T0FBcUMsY0FBckM7T0FBNkMsVUFBN0M7T0FBaUQsYUFBakQ7T0FBd0QsZ0JBQXhEO09BQWtFLFdBQWxFO09BQXVFLGVBQXZFO09BQWdGLFlBQWhGOztPQUNnQixXQUFoQjtPQUFxQixhQUFyQjs7T0FDZ0IsY0FBQTtPQUFRLGNBQUE7T0FBUSxjQUFBOztPQUNoQixXQUFoQjtPQUFxQixZQUFyQjtPQUEyQixZQUEzQjs7T0FDZ0IsV0FBWDtPQUFnQixVQUFoQjtPQUFvQixhQUFwQjtPQUEyQixlQUEzQjs7T0FDVyxjQUFWOztPQUNVLFdBQVg7T0FBZ0IsWUFBaEI7T0FBc0IsWUFBdEI7T0FBNEIsa0JBQTVCO09BQXdDLGFBQXhDO09BQStDLFlBQS9DOztPQUNXLFlBQVg7O09BQ1csaUJBQVg7O09BQ1csYUFBVjtPQUFpQixXQUFqQjtPQUFzQixZQUF0Qjs7T0FDVSxjQUFWO09BQWtCLFdBQWxCO09BQXVCLFlBQXZCO09BQTZCLGFBQTdCO09BQW9DLGVBQXBDO09BQTZDLGVBQTdDO09BQXNELGFBQXREO09BQTZELGFBQTdEOztPQUNVLGFBQVg7T0FBa0IsYUFBbEI7T0FBeUIsYUFBekI7T0FBZ0MsYUFBaEM7T0FBdUMsWUFBdkM7T0FBNkMsYUFBN0M7O09BQ1csZUFBWDs7T0FDUCxvQkFBQTtJQUFrQjs7QUFFdEIsV0FBVztBQUNYLGdCQUFnQjtBQUVoQixPQUFPLE9BQU8sU0FBUyxPQUFNLE1BQU0sTUFBTSxNQUFNLE1BQU0sWUFBWSxZQUFZLE9BQU8sT0FBTyxNQUFNOztBQUVoRyxPQUFEOzthQUVJLEtBQUc7Ozs7Ozs7Ozs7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
