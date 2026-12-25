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

import rounded from "./util/img/rounded.js"
import squares from "./util/img/squares.js"
import sircels from "./util/img/sircels.js"
import bigtext from "./util/img/bigtext.js"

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
import number from "./view/base/number.js"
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
import poplist from "./view/menu/poplist.js"
import menu from "./view/menu/menu.js"
import macro from "./view/menu/macro.js"
import finder from "./view/menu/finder.js"
import searcher from "./view/menu/searcher.js"
import replacer from "./view/menu/replacer.js"
import clippo from "./view/menu/clippo.js"
import differ from "./view/menu/differ.js"
import configview from "./view/menu/configview.js"

import browse from "./view/colmns/browse.js"
import dircol from "./view/colmns/dircol.js"
import funcol from "./view/colmns/funcol.js"
import quicky from "./view/colmns/quicky.js"
import droop from "./view/colmns/droop.js"
import saveas from "./view/colmns/saveas.js"

import nutshell from "./view/nutshell/nutshell.js"

import child_process from "child_process"
let exec = child_process.exec

FRAME_MS = 33
FOCUS_HISTORY = 8
Object.assign(nodeinfo.VIEWS,{label:label,input:input,number:number,colorslider:colorslider,matrix:matrix,radio:radio})

KED = (function ()
{
    function KED (argv)
    {
        var restarted, watchingClipboard

        this["draw"] = this["draw"].bind(this)
        this["framed"] = this["framed"].bind(this)
        this["frameDue"] = this["frameDue"].bind(this)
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
        this.poplist = new poplist(this.screen)
        this.config = new configview(this.screen,this.editor)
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
        post.on('restart',this.restart)
        this.contextHandlers = [this.dircol,this.funcol,this.editor]
        this.mouseHandlers = [this.input,this.context,this.poplist,this.config,this.finder,this.searcher,this.replacer,this.clippo,this.differ,this.quicky,this.browse,this.saveas,this.droop,this.menu,this.macro,this.nutshell,this.dircol,this.funcol,this.editor,this.title]
        this.wheelHandlers = [this.poplist,this.config,this.finder,this.searcher,this.replacer,this.clippo,this.differ,this.quicky,this.browse,this.saveas,this.droop,this.macro,this.nutshell,this.dircol,this.funcol,this.editor]
        this.keyHandlers = [this.input,this.context,this.poplist,this.config,this.finder,this.searcher,this.replacer,this.clippo,this.differ,this.quicky,this.browse,this.saveas,this.droop,this.menu,this.macro,this.nutshell,this.dircol,this.funcol,this.editor,this.title]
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
        post.removeListener('restart',this.restart)
        this.nutshell.stop()
        if (this.title && !this.args.test)
        {
            this.saveTabs()
            this.nutshell.save()
        }
        await (this.coco != null ? this.coco.stop() : undefined)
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
        await config.close()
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
        var data, session, _256_25_

        if (this.profiling)
        {
            session = this.profiling
            this.profiling = null
            this.title.profiling = false
            this.redraw()
            data = await profile.cpuStop(session)
            this.profileFile = ((_256_25_=this.profileFile) != null ? _256_25_ : slash.path(_k_.dir(),'../../ked.cpuprofile'))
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
        var below, frame, i, info, rows, section, selected, text, _348_15_, _377_73_

        frame = this.t.out.join('')
        this.t.out = []
        this.vterm = ((_348_15_=this.vterm) != null ? _348_15_ : new vterm(this.t.cols(),this.t.rows()))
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
                below += `\x1b[${this.t.rows() + 1 + i};1H\x1b[2K` + (((_377_73_=section[i]) != null ? _377_73_ : ''))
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
        this.restoring = true
        try
        {
            await this.restoreTabs()
            if (!this.args.new)
            {
                await this.restoreCurrent()
            }
        }
        finally
        {
            this.restoring = false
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
        var old, _484_43_

        old = this.focusName
        if (old && old !== name)
        {
            this.focusHistory = (((_484_43_=this.focusHistory) != null ? _484_43_ : [])).filter(function (n)
            {
                return n !== old && n !== name
            }).concat([old]).slice(-FOCUS_HISTORY)
        }
        return this.focusName = name
    }

    KED.prototype["onFocusReturn"] = function (from)
    {
        var name, _489_35_

        var list = _k_.list((((_489_35_=this.focusHistory) != null ? _489_35_ : [])).slice().reverse())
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
        view.hidePopups()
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
        var data, files, gitDir, label, name, tab, tabs, _624_35_, _624_50_, _631_24_, _631_35_, _631_65_, _632_24_

        gitDir = await git.dir(((_624_35_=opt.repo) != null ? _624_35_ : ((_624_50_=this.currentFile) != null ? _624_50_ : process.cwd())))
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
            var _628_64_

            return {path:(((_628_64_=fpatch.newPath) != null ? _628_64_ : fpatch.oldPath)),status:fpatch.status}
        })
        if (_k_.empty(files))
        {
            return {files:files}
        }
        label = ((_631_24_=opt.tab) != null ? _631_24_ : [((_631_35_=opt.rev) != null ? _631_35_ : 'changes')].concat(((_631_65_=opt.paths) != null ? _631_65_ : [])).join(' '))
        name = ((_632_24_=opt.tab) != null ? _632_24_ : `git ${gitDir} ${label}`)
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
        var current, entry, tab, tabs, _668_49_

        tabs = this.title.titletabs
        current = null
        var list = ((_668_49_=this.session.get('editor▸tabs')) != null ? _668_49_ : [])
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
        var _716_41_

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
        post.emit('file.loaded',((_716_41_=tab.file) != null ? _716_41_ : null))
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
        return this.newFile({children:[{bg:'#111',children:[{syntax:'md',text:[''],x:2,y:1,r:2,b:1}]}]})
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
            return post.emit('message',{info:'alt+cmd+r',timeout:0,symbol:'↻',click:function ()
            {
                return post.emit('restart')
            }})
        }).bind(this))
    }

    KED.prototype["onGitStatus"] = function ()
    {
        return git.diff(this.currentFile)
    }

    KED.prototype["onConfigLoaded"] = function (data)
    {
        var _791_20_

        if (!this.args.headless && !bigtext.raster)
        {
            bigtext.start()
        }
        if ((data != null ? (_791_20_=data.zen) != null ? _791_20_.enable : undefined : undefined))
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
        var absFile, colors, exists, ext, gitDir, isImage, mapsc, readingFile, rectree, reload, reloadCursor, reloadView, resolved, segls, start, sueData, tab, text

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
        exists = await nfs.fileExists(absFile)
        if (this.loadingFile !== absFile)
        {
            return
        }
        if (!exists)
        {
            this.loadMissingFile(absFile)
            return
        }
        resolved = await nfs.resolveSymlink(absFile)
        if (this.loadingFile !== absFile)
        {
            return
        }
        this.loadingFile = resolved
        if (_k_.empty(this.loadingFile))
        {
            console.warn(`ked.loadFile - ${absFile} resolved to empty!`)
            return
        }
        _k_.assert("kode/ked/ked.kode", 926, 8, 'loadingFile' + " this.loadingFile", this.loadingFile)
        readingFile = this.loadingFile
        isImage = fileutil.isImage(slash.ext(this.loadingFile).toLowerCase())
        text = (isImage ? '' : await nfs.readText(this.loadingFile))
        if (this.loadingFile !== readingFile)
        {
            return
        }
        this.setCurrentFile(this.loadingFile)
        _k_.assert("kode/ked/ked.kode", 940, 8, 'currentFile' + " this.currentFile", this.currentFile)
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
            ext = config.get('files.filetypes',{})[slash.file(this.currentFile)]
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
        _k_.assert("kode/ked/ked.kode", 1034, 8, 'currentFile' + " this.currentFile", this.currentFile)
        delete this.loadingFile
        this.title.setFile(slash.tilde(this.currentFile))
        ext = config.get('files.filetypes',{})[slash.file(this.currentFile)]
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
        var areas, _1102_36_

        if ((this.editor.state.rectree != null) && slash.ext(path) === 'sheet')
        {
            return layout.sourceOf(this.editor.state.rectree)
        }
        areas = ((_1102_36_=this.editor.state.s.sue) != null ? _1102_36_ : [])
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
        var handler, result, _1278_70_, _1279_71_, _1280_77_, _1281_78_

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

            case 'alt+2':
            case 'shift+alt+1':
                return post.emit('filepos.goForward')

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
            case 'alt+cmd+l':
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

            case 'cmd+,':
            case 'ctrl+,':
                return this.config.toggle()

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
                    return ((_1278_70_=this.nutshell.resizeBy(1)) != null ? _1278_70_ : true)
                }
                break
            case 'ctrl+cmd+down':
                if (this.nutshell.visible())
                {
                    return ((_1279_71_=this.nutshell.resizeBy(-1)) != null ? _1279_71_ : true)
                }
                break
            case 'ctrl+cmd+right':
                if (this.nutshell.visible())
                {
                    return ((_1280_77_=this.nutshell.toggleMaximized(1)) != null ? _1280_77_ : true)
                }
                break
            case 'ctrl+cmd+left':
                if (this.nutshell.visible())
                {
                    return ((_1281_78_=this.nutshell.toggleMaximized(-1)) != null ? _1281_78_ : true)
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

            case 'alt+cmd+g':
                return this.editor.state.toggleMode('gravity')

            case 'alt+cmd+h':
                return this.editor.state.toggleMode('koalminer')

            case 'alt+cmd+j':
                return this.editor.state.toggleMode('jolt')

            case 'alt+cmd+k':
                return this.editor.state.toggleMode('komet')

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

    KED.prototype["frameDue"] = function ()
    {
        return (this.redrawId != null) || this.redrawWait(performance.now() + 2) > 0
    }

    KED.prototype["framed"] = function ()
    {
        return this.lastDraw = performance.now()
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
        this.config.draw()
        this.context.draw()
        this.poplist.draw()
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia2VkLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2tlZC9rZWQua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNPLFVBQUE7SUFBZTtJQUFRO0lBQUs7SUFBTTtJQUFLO0lBQUs7SUFBSztJQUFJO0lBQU07SUFBUTtJQUFROztPQUM1RCxhQUFoQjtPQUF1QixjQUF2Qjs7T0FDZ0IsY0FBQTtPQUFRLGNBQUE7T0FBUSxjQUFBO09BQVEsY0FBQTs7T0FDeEIsY0FBaEI7T0FBd0IsY0FBeEI7T0FBZ0MsV0FBaEM7T0FBcUMsY0FBckM7T0FBNkMsVUFBN0M7T0FBaUQsYUFBakQ7T0FBd0QsZ0JBQXhEO09BQWtFLFdBQWxFO09BQXVFLGVBQXZFO09BQWdGLFlBQWhGOztPQUNnQixXQUFoQjtPQUFxQixhQUFyQjs7T0FDZ0IsV0FBaEI7T0FBcUIsWUFBckI7T0FBMkIsWUFBM0I7O09BQ2dCLFdBQVg7T0FBZ0IsVUFBaEI7T0FBb0IsYUFBcEI7T0FBMkIsZUFBM0I7O09BQ1csY0FBVjs7T0FDVSxXQUFYO09BQWdCLFlBQWhCO09BQXNCLGFBQXRCO09BQTZCLFlBQTdCO09BQW1DLGtCQUFuQztPQUErQyxhQUEvQztPQUFzRCxZQUF0RDs7T0FDVyxZQUFYOztPQUNXLGlCQUFYOztPQUNXLGFBQVY7T0FBaUIsV0FBakI7T0FBc0IsWUFBdEI7O09BQ1UsY0FBVjtPQUFrQixjQUFsQjtPQUEwQixXQUExQjtPQUErQixZQUEvQjtPQUFxQyxhQUFyQztPQUE0QyxlQUE1QztPQUFxRCxlQUFyRDtPQUE4RCxhQUE5RDtPQUFxRSxhQUFyRTtPQUE0RSxpQkFBNUU7O09BQ1UsYUFBWDtPQUFrQixhQUFsQjtPQUF5QixhQUF6QjtPQUFnQyxhQUFoQztPQUF1QyxZQUF2QztPQUE2QyxhQUE3Qzs7T0FDVyxlQUFYOztPQUNQLG9CQUFBO0lBQWtCOztBQUV0QixXQUFXO0FBQ1gsZ0JBQWdCO0FBRWhCLE9BQU8sT0FBTyxTQUFTLE9BQU0sTUFBTSxNQUFNLE1BQU0sTUFBTSxPQUFPLE9BQU8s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
