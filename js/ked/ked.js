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
        this.mouseHandlers = [this.input,this.context,this.poplist,this.finder,this.searcher,this.replacer,this.clippo,this.differ,this.quicky,this.browse,this.saveas,this.droop,this.menu,this.macro,this.nutshell,this.dircol,this.funcol,this.editor,this.title]
        this.wheelHandlers = [this.poplist,this.finder,this.searcher,this.replacer,this.clippo,this.differ,this.quicky,this.browse,this.saveas,this.droop,this.macro,this.nutshell,this.dircol,this.funcol,this.editor]
        this.keyHandlers = [this.input,this.context,this.poplist,this.finder,this.searcher,this.replacer,this.clippo,this.differ,this.quicky,this.browse,this.saveas,this.droop,this.menu,this.macro,this.nutshell,this.dircol,this.funcol,this.editor,this.title]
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
        var data, session, _255_25_

        if (this.profiling)
        {
            session = this.profiling
            this.profiling = null
            this.title.profiling = false
            this.redraw()
            data = await profile.cpuStop(session)
            this.profileFile = ((_255_25_=this.profileFile) != null ? _255_25_ : slash.path(_k_.dir(),'../../ked.cpuprofile'))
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
        var below, frame, i, info, rows, section, selected, text, _347_15_, _376_73_

        frame = this.t.out.join('')
        this.t.out = []
        this.vterm = ((_347_15_=this.vterm) != null ? _347_15_ : new vterm(this.t.cols(),this.t.rows()))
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
                below += `\x1b[${this.t.rows() + 1 + i};1H\x1b[2K` + (((_376_73_=section[i]) != null ? _376_73_ : ''))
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
        var old, _483_43_

        old = this.focusName
        if (old && old !== name)
        {
            this.focusHistory = (((_483_43_=this.focusHistory) != null ? _483_43_ : [])).filter(function (n)
            {
                return n !== old && n !== name
            }).concat([old]).slice(-FOCUS_HISTORY)
        }
        return this.focusName = name
    }

    KED.prototype["onFocusReturn"] = function (from)
    {
        var name, _488_35_

        var list = _k_.list((((_488_35_=this.focusHistory) != null ? _488_35_ : [])).slice().reverse())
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
        var data, files, gitDir, label, name, tab, tabs, _623_35_, _623_50_, _630_24_, _630_35_, _630_65_, _631_24_

        gitDir = await git.dir(((_623_35_=opt.repo) != null ? _623_35_ : ((_623_50_=this.currentFile) != null ? _623_50_ : process.cwd())))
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
            var _627_64_

            return {path:(((_627_64_=fpatch.newPath) != null ? _627_64_ : fpatch.oldPath)),status:fpatch.status}
        })
        if (_k_.empty(files))
        {
            return {files:files}
        }
        label = ((_630_24_=opt.tab) != null ? _630_24_ : [((_630_35_=opt.rev) != null ? _630_35_ : 'changes')].concat(((_630_65_=opt.paths) != null ? _630_65_ : [])).join(' '))
        name = ((_631_24_=opt.tab) != null ? _631_24_ : `git ${gitDir} ${label}`)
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
        var current, entry, tab, tabs, _667_49_

        tabs = this.title.titletabs
        current = null
        var list = ((_667_49_=this.session.get('editor▸tabs')) != null ? _667_49_ : [])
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
        var _715_41_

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
        post.emit('file.loaded',((_715_41_=tab.file) != null ? _715_41_ : null))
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
        var _790_20_

        if (!this.args.headless && !bigtext.raster)
        {
            bigtext.start()
        }
        if ((data != null ? (_790_20_=data.zen) != null ? _790_20_.enable : undefined : undefined))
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
        _k_.assert("kode/ked/ked.kode", 925, 8, 'loadingFile' + " this.loadingFile", this.loadingFile)
        readingFile = this.loadingFile
        isImage = _k_.in(slash.ext(this.loadingFile).toLowerCase(),fileutil.imageExtensions)
        text = (isImage ? '' : await nfs.readText(this.loadingFile))
        if (this.loadingFile !== readingFile)
        {
            return
        }
        this.setCurrentFile(this.loadingFile)
        _k_.assert("kode/ked/ked.kode", 939, 8, 'currentFile' + " this.currentFile", this.currentFile)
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
        _k_.assert("kode/ked/ked.kode", 1033, 8, 'currentFile' + " this.currentFile", this.currentFile)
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
        var areas, _1101_36_

        if ((this.editor.state.rectree != null) && slash.ext(path) === 'sheet')
        {
            return layout.sourceOf(this.editor.state.rectree)
        }
        areas = ((_1101_36_=this.editor.state.s.sue) != null ? _1101_36_ : [])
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
        var handler, result, _1278_67_, _1279_68_, _1280_74_, _1281_75_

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
                    return ((_1278_67_=this.nutshell.resizeBy(1)) != null ? _1278_67_ : true)
                }
                break
            case 'ctrl+cmd+down':
                if (this.nutshell.visible())
                {
                    return ((_1279_68_=this.nutshell.resizeBy(-1)) != null ? _1279_68_ : true)
                }
                break
            case 'ctrl+cmd+right':
                if (this.nutshell.visible())
                {
                    return ((_1280_74_=this.nutshell.toggleMaximized(1)) != null ? _1280_74_ : true)
                }
                break
            case 'ctrl+cmd+left':
                if (this.nutshell.visible())
                {
                    return ((_1281_75_=this.nutshell.toggleMaximized(-1)) != null ? _1281_75_ : true)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia2VkLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2tlZC9rZWQua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNPLFVBQUE7SUFBZTtJQUFRO0lBQUs7SUFBTTtJQUFLO0lBQUs7SUFBSztJQUFJO0lBQU07SUFBUTtJQUFROztPQUM1RCxhQUFoQjtPQUF1QixjQUF2Qjs7T0FDZ0IsY0FBQTtPQUFRLGNBQUE7T0FBUSxjQUFBO09BQVEsY0FBQTs7T0FDeEIsY0FBaEI7T0FBd0IsY0FBeEI7T0FBZ0MsV0FBaEM7T0FBcUMsY0FBckM7T0FBNkMsVUFBN0M7T0FBaUQsYUFBakQ7T0FBd0QsZ0JBQXhEO09BQWtFLFdBQWxFO09BQXVFLGVBQXZFO09BQWdGLFlBQWhGOztPQUNnQixXQUFoQjtPQUFxQixhQUFyQjs7T0FDZ0IsV0FBaEI7T0FBcUIsWUFBckI7T0FBMkIsWUFBM0I7O09BQ2dCLFdBQVg7T0FBZ0IsVUFBaEI7T0FBb0IsYUFBcEI7T0FBMkIsZUFBM0I7O09BQ1csY0FBVjs7T0FDVSxXQUFYO09BQWdCLFlBQWhCO09BQXNCLGFBQXRCO09BQTZCLFlBQTdCO09BQW1DLGtCQUFuQztPQUErQyxhQUEvQztPQUFzRCxZQUF0RDs7T0FDVyxZQUFYOztPQUNXLGlCQUFYOztPQUNXLGFBQVY7T0FBaUIsV0FBakI7T0FBc0IsWUFBdEI7O09BQ1UsY0FBVjtPQUFrQixjQUFsQjtPQUEwQixXQUExQjtPQUErQixZQUEvQjtPQUFxQyxhQUFyQztPQUE0QyxlQUE1QztPQUFxRCxlQUFyRDtPQUE4RCxhQUE5RDtPQUFxRSxhQUFyRTs7T0FDVSxhQUFYO09BQWtCLGFBQWxCO09BQXlCLGFBQXpCO09BQWdDLGFBQWhDO09BQXVDLFlBQXZDO09BQTZDLGFBQTdDOztPQUNXLGVBQVg7O09BQ1Asb0JBQUE7SUFBa0I7O0FBRXRCLFdBQVc7QUFDWCxnQkFBZ0I7QUFFaEIsT0FBTyxPQUFPLFNBQVMsT0FBTSxNQUFNLE1BQU0sTUFBTSxNQUFNLE9BQU8sT0FBTyxZQUFZLFlBQVksT0FBTyxPQUFPLE1BQU07O0FBRTlHLE9BQUQ7O2FBRUksS0FBRzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFFQyxPQUFPLE1BQU07UUFFYixLQUFDLFVBQVU7UUFDWCxLQUFDLE9BQU8sS0FBSzs7Ozs7Ozs7Ozs7R0FhTCxRQUFRLEtBQUssU0FBUyxRQUFRLEtBQUMsUUFBUSxLQUFLO1lBRTNCLEtBQUMsS0FBSyxRQUFRLEtBQUMsS0FBSyxRQUFRLEtBQUMsS0FBSzs7WUFBM0QsS0FBQyxLQUFLLFdBQVc7O2FBRVYsS0FBQyxLQUFLOztZQUNULFFBQVEsR0FBRyxvQkFBb0IsS0FBQztZQUNoQyxRQUFRLEdBQUcsU0FBUyxLQUFDOztRQUV6QixZQUFZLFFBQVEsSUFBSTtlQUNqQixRQUFRLElBQUk7UUFFbkIsS0FBQyxjQUFjLFFBQVEsT0FBTyxVQUFVLEtBQUMsTUFBTSxLQUFLO1FBQ3BELEtBQUMsY0FBYyxRQUFRLEtBQUMsUUFBUSxLQUFLLEtBQUM7YUFFakIsS0FBQyxLQUFLOztZQUEzQixPQUFPOztRQUVQLEtBQUMsUUFBUSxNQUFLLFNBQVMsS0FBQyxLQUFLLFNBQVMsUUFBVyxLQUFDLEtBQUssTUFBTSxXQUFXLEtBQUssS0FBSyxLQUFDLEtBQUssS0FBSyxRQUFRLFVBQVU7UUFFL0csS0FBQyxhQUFlLE9BQU8sS0FBQztRQUV4QixLQUFDLGNBQWU7UUFDaEIsS0FBQyxVQUFlO1FBRWhCLHFCQUF3QixLQUFDLEtBQUs7UUFFOUIsS0FBQyxXQUFlLEtBQVcsS0FBQztRQUM1QixLQUFDLGFBQWUsT0FBVyxLQUFDO1FBQzVCLEtBQUMsYUFBZSxPQUFXLEtBQUM7UUFDNUIsS0FBQyxhQUFlLE9BQVcsS0FBQztRQUM1QixLQUFDLGFBQWUsV0FBVyxLQUFDLE9BQU87UUFDbkMsS0FBQyxZQUFlLE1BQVcsS0FBQyxPQUFPLEtBQUM7UUFDcEMsS0FBQyxZQUFlLE1BQVcsS0FBQyxPQUFPLEtBQUM7UUFDcEMsS0FBQyxhQUFlLE9BQVcsS0FBQyxPQUFPLEtBQUMsUUFBUyxTQUFTO1FBQ3RELEtBQUMsYUFBZSxPQUFXLEtBQUMsT0FBTyxLQUFDLFFBQVMsU0FBUztRQUN0RCxLQUFDLGFBQWUsT0FBVyxLQUFDLE9BQU8sS0FBQztRQUNwQyxLQUFDLGVBQWUsU0FBVyxLQUFDLE9BQU8sS0FBQztRQUNwQyxLQUFDLGVBQWUsU0FBVyxLQUFDLE9BQU8sS0FBQztRQUNwQyxLQUFDLGFBQWUsT0FBVyxLQUFDLE9BQU8sS0FBQyxPQUFPLFVBQVMsTUFBTTtRQUMxRCxLQUFDLGFBQWUsT0FBVyxLQUFDLE9BQU8sS0FBQztRQUNwQyxLQUFDLFlBQWUsTUFBVyxLQUFDLE9BQU8sS0FBQztRQUNwQyxLQUFDLGVBQWUsU0FBVyxLQUFDO1FBQzVCLEtBQUMsY0FBZSxRQUFXLEtBQUM7UUFDNUIsS0FBQyxjQUFlLFFBQVcsS0FBQztRQUM1QixLQUFDLFlBQWUsTUFBVyxLQUFDLE9BQU87UUFFbkMsS0FBQyxNQUFNLEdBQUcsU0FBUyxLQUFDO1FBRXBCLEtBQUMsT0FBTyxNQUFNLFdBQVc7UUFDekIsS0FBQyxPQUFPLFVBQVUsS0FBQyxPQUFPO1FBRTFCLEtBQUssR0FBRyxTQUFvQixLQUFDO1FBQzdCLEtBQUssR0FBRyxlQUFvQixLQUFDO1FBQzdCLEtBQUssR0FBRyxjQUFvQixLQUFDO1FBQzdCLEtBQUssR0FBRyxjQUFvQixLQUFDO1FBQzdCLEtBQUssR0FBRyxZQUFvQixLQUFDO1FBQzdCLEtBQUssR0FBRyxTQUFvQixLQUFDO1FBQzdCLEtBQUssR0FBRyxXQUFvQixLQUFDO1FBQzdCLEtBQUssR0FBRyxXQUFvQixLQUFDO1FBQzdCLEtBQUssR0FBRyxjQUFvQixLQUFDO1FBQzdCLEtBQUssR0FBRyxjQUFvQixLQUFDO1FBQzdCLEtBQUssR0FBRyxZQUFvQixLQUFDO1FBQzdCLEtBQUssR0FBRyxlQUFvQixLQUFDO1FBQzdCLEtBQUssR0FBRyxZQUFvQixLQUFDO1FBQzdCLEtBQUssR0FBRyxtQkFBb0IsS0FBQztRQUM3QixLQUFLLEdBQUcsWUFBb0IsS0FBQztRQUM3QixLQUFLLEdBQUcsY0FBb0IsS0FBQztRQUM3QixLQUFLLEdBQUcsT0FBb0IsS0FBQztRQUM3QixLQUFLLEdBQUcsY0FBb0IsS0FBQztRQUM3QixLQUFLLEdBQUcsYUFBb0IsS0FBQztRQUM3QixLQUFLLEdBQUcsZ0JBQW9CLEtBQUM7UUFDN0IsS0FBSyxHQUFHLFFBQW9CLEtBQUM7UUFDN0IsS0FBSyxHQUFHLGVBQW9CLEtBQUM7UUFDN0IsS0FBSyxHQUFHLFVBQW9CLEtBQUM7UUFFN0IsS0FBQyxtQkFBNEgsS0FBQyxPQUFPLEtBQUMsT0FBTyxLQUFDO1FBQzlJLEtBQUMsaUJBQW9CLEtBQUMsTUFBTSxLQUFDLFFBQVEsS0FBQyxRQUFRLEtBQUMsT0FBTyxLQUFDLFNBQVMsS0FBQyxTQUFTLEtBQUMsT0FBTyxLQUFDLE9BQU8sS0FBQyxPQUFPLEtBQUMsT0FBTyxLQUFDLE9BQU8sS0FBQyxNQUFNLEtBQUMsS0FBSyxLQUFDLE1BQU0sS0FBQyxTQUFTLEtBQUMsT0FBTyxLQUFDLE9BQU8sS0FBQyxPQUFPLEtBQUM7UUFDekssS0FBQyxpQkFBb0MsS0FBQyxRQUFRLEtBQUMsT0FBTyxLQUFDLFNBQVMsS0FBQyxTQUFTLEtBQUMsT0FBTyxLQUFDLE9BQU8sS0FBQyxPQUFPLEtBQUMsT0FBTyxLQUFDLE9BQU8sS0FBQyxNQUFZLEtBQUMsTUFBTSxLQUFDLFNBQVMsS0FBQyxPQUFPLEtBQUMsT0FBTyxLQUFDO1FBQ2pLLEtBQUMsZUFBb0IsS0FBQyxNQUFNLEtBQUMsUUFBUSxLQUFDLFFBQVEsS0FBQyxPQUFPLEtBQUMsU0FBUyxLQUFDLFNBQVMsS0FBQyxPQUFPLEtBQUMsT0FBTyxLQUFDLE9BQU8sS0FBQyxPQUFPLEtBQUMsT0FBTyxLQUFDLE1BQU0sS0FBQyxLQUFLLEtBQUMsTUFBTSxLQUFDLFNBQVMsS0FBQyxPQUFPLEtBQUMsT0FBTyxLQUFDLE9BQU8sS0FBQztRQUV6SyxLQUFDLEVBQUUsR0FBRyxNQUFRLEtBQUM7UUFDZixLQUFDLEVBQUUsR0FBRyxRQUFTLEtBQUM7UUFDaEIsS0FBQyxFQUFFLEdBQUcsU0FBUyxLQUFDO1FBQ2hCLEtBQUMsRUFBRSxHQUFHLFFBQVMsS0FBQztRQUtoQixLQUFDLFFBQVEsSUFBSSxXQUFXLEtBQUM7WUFDMkI7O1lBQXBELEtBQUssS0FBSyxXQUFVLEtBQUssR0FBRyxPQUFPLElBQUksR0FBRzs7dUJBRWpDLEtBQUMsS0FBSzs7WUFDWCxLQUFDLGNBQWMsS0FBQzs7aUJBQ1osS0FBQyxLQUFLOztZQUNWLEtBQUM7WUFDRCxLQUFDLEtBQUssS0FBSzs7aUJBQ1AsS0FBQyxLQUFLOztZQUNWLEtBQUM7O1FBRUwsS0FBQyxXQUFXLEtBQUM7OzttQkFFakIsNkJBQVU7O1lBRUEsS0FBQzs7OztRQUNQLEtBQUMsT0FBTztRQUNSLEtBQUMsV0FBVztRQUVaLGFBQWEsS0FBQztRQUVkLFFBQVEsZUFBZSxvQkFBb0IsS0FBQztRQUM1QyxRQUFRLGVBQWUsU0FBUyxLQUFDO1FBRWpDLEtBQUssZUFBZSxTQUFvQixLQUFDO1FBQ3pDLEtBQUssZUFBZSxlQUFvQixLQUFDO1FBQ3pDLEtBQUssZUFBZSxjQUFvQixLQUFDO1FBQ3pDLEtBQUssZUFBZSxjQUFvQixLQUFDO1FBQ3pDLEtBQUssZUFBZSxZQUFvQixLQUFDO1FBQ3pDLEtBQUssZUFBZSxTQUFvQixLQUFDO1FBQ3pDLEtBQUssZUFBZSxXQUFvQixLQUFDO1FBQ3pDLEtBQUssZUFBZSxXQUFvQixLQUFDO1FBQ3pDLEtBQUssZUFBZSxjQUFvQixLQUFDO1FBQ3pDLEtBQUssZUFBZSxjQUFvQixLQUFDO1FBQ3pDLEtBQUssZUFBZSxZQUFvQixLQUFDO1FBQ3pDLEtBQUssZUFBZSxlQUFvQixLQUFDO1FBQ3pDLEtBQUssZUFBZSxZQUFvQixLQUFDO1FBQ3pDLEtBQUssZUFBZSxtQkFBb0IsS0FBQztRQUN6QyxLQUFLLGVBQWUsWUFBb0IsS0FBQztRQUN6QyxLQUFLLGVBQWUsY0FBb0IsS0FBQztRQUN6QyxLQUFLLGVBQWUsT0FBb0IsS0FBQztRQUN6QyxLQUFLLGVBQWUsY0FBb0IsS0FBQztRQUN6QyxLQUFLLGVBQWUsYUFBb0IsS0FBQztRQUN6QyxLQUFLLGVBQWUsZ0JBQW9CLEtBQUM7UUFDekMsS0FBSyxlQUFlLFFBQW9CLEtBQUM7UUFDekMsS0FBSyxlQUFlLGVBQW9CLEtBQUM7UUFDekMsS0FBSyxlQUFlLGtCQUFvQixLQUFDO1FBQ3pDLEtBQUssZUFBZSxVQUFvQixLQUFDO1FBRXpDLEtBQUMsU0FBUztZQUVQLEtBQUMsVUFBYyxLQUFDLEtBQUs7O1lBQ3BCLEtBQUM7WUFDRCxLQUFDLFNBQVM7O2VBRVosS0FBQyxlQUFELEtBQUMsS0FBTTtVQUVULEtBQUMsaUJBQUQsS0FBQyxPQUFRO1VBQ1QsS0FBQyxpQkFBRCxLQUFDLE9BQVE7VUFDVCxLQUFDLGdCQUFELEtBQUMsTUFBTzthQUMwQixLQUFDLGlCQUFELEtBQUMsT0FBUSxNQUFNOztZQUFqRCxLQUFDLE9BQU8sTUFBTTs7VUFDZCxLQUFDLGNBQUQsS0FBQyxJQUFLO1VBQ04sS0FBQyxrQkFBRCxLQUFDLFFBQVM7UUFFVixRQUFRO1FBQ1IsT0FBTztRQUNQLEtBQUs7Y0FFSCxLQUFDLFFBQVE7YUFFUjs7Z0JBQ29CLElBQUk7O2dCQUF2QixjQUFNLElBQUk7O1lBQ1YsaUJBQVMsT0FBRzs7VUFFaEIsS0FBQyxZQUFELEtBQUMsRUFBRztZQUVpQixPQUFPLFFBQU87O21CQUE1QixPQUFPOzt5QkFFUixtQkFBUzs7bUJBQVksS0FBQyxRQUFRLE1BQU07Ozs7bUJBRTlDOztRQUVJLEtBQUMsT0FBTzthQUNhLE9BQU8sSUFBSTs7WUFBaEMsS0FBQyxNQUFNOztRQUNQLEtBQUMsT0FBTztlQUNSLEtBQUMsT0FBTzs7O21CQUVaOztRQUVJLEtBQUMsT0FBTztRQUNSLEtBQUMsTUFBTTtRQUNQLEtBQUMsT0FBTztlQUNSLEtBQUMsT0FBTzs7O0lBSVosS0FBQyx3QkFBSzs7OztRQUVGLFFBQVEsSUFBSTthQUVMLEVBQUUsS0FBSzs7Z0JBQ1csRUFBRSxLQUFLOztzQkFBMUIsRUFBRTs7O2VBRVI7OzttQkFFSjs7Y0FFTSxLQUFLO1FBR1AsYUFBYSxLQUFDO1FBRWQsS0FBQztRQUNELEtBQUMsT0FBTztlQUNSLEtBQUM7OzttQkFFTDs7OztZQUVPLEtBQUM7O1lBQ0EsVUFBVSxLQUFDO1lBQ1gsS0FBQyxZQUFZO1lBQ2IsS0FBQyxNQUFNLFlBQVk7WUFDbkIsS0FBQztZQUNELGFBQVEsUUFBUSxRQUFRO1lBQ3hCLEtBQUMseUJBQUQsS0FBQyxrQ0FBZSxNQUFNLEtBQU0sVUFBSTtrQkFDOUIsUUFBUSxLQUFLLEtBQUssS0FBQzttQkFDckIsS0FBQyxRQUFRLE1BQU0sUUFBUSxPQUFPLE1BQU0sS0FBSzs7OztZQUV6QyxLQUFDLE1BQU0sWUFBWTtZQUNuQixLQUFDO21CQUNELEtBQUMsa0JBQWEsUUFBUTs7OzttQkFFOUI7Ozs7WUFFVSxLQUFDLEtBQUs7Ozs7WUFFVCxLQUFDLE9BQU8sTUFBTSxhQUFhLEtBQUMsTUFBTSxVQUFVOztZQUMzQyxLQUFLLEtBQUssV0FBVSxNQUFNOzs7Y0FHNUIsS0FBQztRQUVILFFBQVEsUUFBUSxVQUFVLE9BQU8sUUFBUSxVQUFVLFFBQVEsS0FBSztRQUNoRSxNQUFPLE9BQU8sVUFBVSxRQUFRLEtBQUssWUFBWSxLQUFDLFFBQVE7ZUFDMUQsUUFBUSxPQUFPLFFBQVEsU0FBUyxLQUFLOzs7bUJBT3pDOzs7O1FBRUksWUFBWSxtQkFBUzs7bUJBQ2pCLEtBQUMsRUFBRSxHQUFHLE1BQU07O1lBRUUsS0FBQzs7a0JBQWpCLEtBQUM7O1lBRUEsS0FBQyxFQUFFOztrQkFDQTs7WUFFUyxLQUFDOztrQkFBZCxLQUFDOztZQUNnQixPQUFPOztrQkFBeEIsT0FBTzs7Y0FDUCxLQUFLO1lBS0osS0FBQyxFQUFFOztZQUNGLEtBQUMsY0FBYztZQUNmLEtBQUMsRUFBRSxHQUFHLGlCQUFVOztnQkFBVSxLQUFDLFdBQVcsS0FBSzt1QkFBUSxLQUFDOztZQUNwRCxLQUFDLEVBQUUsR0FBRzs7dUJBQW9CLEtBQUMsV0FBVyxLQUFLOztZQUMzQyxLQUFDOzs7UUFHTCxLQUFDLEtBQUs7NEJBRU0sS0FBQyxFQUFFOzs7WUFBWDtZQUVBLEtBQUMsRUFBRSxLQUFLLEtBQUs7a0JBRVgsS0FBQztZQUVILEtBQUMsS0FBSyxLQUFLOztlQUVmLEtBQUM7OzttQkFJTDs7OztZQUVzQixLQUFDOztrQkFBakIsS0FBQzs7UUFFSCxTQUFTO2VBQ0gsS0FBQyxlQUFnQixTQUFTOztrQkFDMUIsTUFBTTtZQUNSLFVBQVU7O3FCQUVaLE1BQU07OzttQkFFWixtQkFBTTs7UUFFRixLQUFDO2VBQ0QsS0FBQyxXQUFXOzs7bUJBRWhCOzs7O1FBRUkscUJBQWMsS0FBQyxlQUFjLEtBQUMsV0FBVyxLQUFLLE9BQU87UUFDckQsS0FBQztlQUNELEtBQUMsV0FBVzs7O21CQUVoQix5QkFBWTs7OztRQUVSLFFBQVMsS0FBQyxFQUFFLElBQUksS0FBSztRQUNyQixLQUFDLEVBQUU7UUFFSCxLQUFDLG1CQUFELEtBQUMsZ0NBQWEsTUFBTSxLQUFDLEVBQUUsT0FBTyxLQUFDLEVBQUU7UUFDakMsS0FBQyxNQUFNLE9BQU8sS0FBQyxFQUFFLE9BQU8sS0FBQyxFQUFFO1lBRXhCLEtBQUMsRUFBRTs7WUFDRixLQUFDLE1BQU0sZUFBZTs7OztZQUV0QixLQUFDLE1BQU0sS0FBSzs7YUFFbUMsS0FBQyxPQUFPLE1BQU07O1lBQWpFLFdBQVcsS0FBQyxPQUFPLFVBQVUsU0FBUzs7UUFDdEMsUUFBVyxLQUFDLEVBQUUsT0FBTyxVQUFVLE9BQU87UUFFdEMsUUFDSSxNQUFVLE1BQ1YsTUFBVSxLQUFDLE9BQU8sTUFDbEIsTUFBVSxLQUFDLE9BQU8sTUFDbEIsS0FBVSxLQUFDLFlBQ1gsT0FBVSxLQUFDLE1BQU0sYUFDakIsTUFBVSxLQUFDLEVBQUUsU0FDYixPQUFVLEtBQUMsRUFBRSxpQkFBSCxLQUFDLEVBQUUsT0FBUSxnQkFDckIsTUFBVSxLQUFDLFVBQ1gsU0FBVSxTQUNWLEtBQVUsS0FBQyxRQUFRO1FBRXZCLFVBQVUsVUFBVSxRQUFRLEtBQUs7WUFFOUIsS0FBQyxFQUFFOztZQUVGLFFBQVE7aUJBQ0osSUFBSyxPQUFJLFVBQVU7O2dCQUNuQixpQkFBaUIsS0FBQyxFQUFFLFNBQU8sSUFBRSw0QkFBaUIsUUFBUSx5QkFBSzs7WUFDL0QsUUFBUSxPQUFPLE1BQU0sUUFBUSxZQUFZOzs7UUFHN0MsUUFBTyxLQUFDLEtBQUssU0FBUyxLQUFDLE1BQU0sWUFBWSxLQUFDLE1BQU07ZUFFaEQsUUFBUSxPQUFPLE1BQU0sT0FBTyxLQUFLLEtBQUssUUFBUSxPQUFPLFFBQVEsS0FBSyxRQUFROzs7bUJBRTlFOztZQUVVLEtBQUMsS0FBSzs7OztZQUVPLE9BQU87O2tCQUF4QixPQUFPOztjQUNQLEtBQUMsUUFBUTtZQUVTLE9BQU8sSUFBSTs7WUFBL0IsS0FBSyxNQUFNLEtBQUM7O2FBRWUsS0FBQyxLQUFLOztZQUFqQyxLQUFDLFNBQVM7O2NBRVIsS0FBQzthQUVnRCxLQUFDLEtBQUs7O1lBQXpELFFBQVEsTUFBTSxNQUFNLEtBQU0sVUFBSTs7WUFFeEIsS0FBQyxLQUFLOzs7O1FBRVosS0FBQyxZQUFZOzs7a0JBRVAsS0FBQztpQkFFSSxLQUFDLEtBQUs7O3NCQUNQLEtBQUM7Ozs7O1lBRVAsS0FBQyxZQUFZOztlQUVqQixLQUFDLFNBQVM7OzttQkFFZDs7Ozt3QkFFZ0IsS0FBQyw2QkFBc0IsS0FBQyxrQkFBZ0IsS0FBQyxNQUFNLFVBQVU7Ozs7WUFFbEUsT0FBTyxLQUFDLFFBQVEsSUFBSTs7eUJBQ2pCLEtBQUMsU0FBUzs7aUJBQ1IsTUFBTSxLQUFDLE1BQU0sVUFBVSxLQUFLOzt5QkFDOUIsS0FBQyxRQUFRLElBQUk7Ozs7WUFFZixLQUFDO21CQUNELEtBQUMsS0FBSyxLQUFLOzs7O21CQUVuQjs7OztZQUVVLEtBQUMsS0FBSyxhQUFnQixPQUFPLElBQUk7Ozs7YUFDTSxLQUFDLEtBQUs7O1lBQW5ELFNBQVMsS0FBQyxRQUFRLElBQUk7O1FBQ3RCLEtBQUMsV0FBVyxNQUFLLElBQUksS0FBSyxRQUFRLE9BQU8sS0FBSyxPQUFPLFVBQVUsVUFBVSxlQUFlLE9BQU87UUFDL0YsS0FBSyxHQUFHLGtCQUFrQixLQUFDO3FCQUN6QixLQUFDLEtBQUs7OzttQkFFWjs7OztZQUVxQyxLQUFDLFNBQVMsYUFBYyxLQUFDLFNBQVMsT0FBTzs7bUJBQXhFLEtBQUMsU0FBUyxNQUFNOztRQUNsQixPQUFPLE9BQU8sV0FBVztzQkFDRyxLQUFLOzttQkFBL0IsS0FBQyxTQUFTOztlQUNaLEtBQUMsU0FBUyxLQUFLOzs7bUJBRW5COzs7O1FBRUksT0FBTyxPQUFPO3NCQUNGLEtBQUs7Ozs7ZUFDakIsS0FBQyxTQUFTLE9BQU87OzttQkFFckIsK0JBQWtCOzthQUVKLEtBQUMsZUFBUSxRQUFXLEtBQUMsS0FBSzs7OztlQUNwQyxLQUFDLEtBQUssV0FBVyxLQUFDLEtBQUssUUFBUSxRQUFROzs7bUJBRTNDOzs7O1FBRUksSUFBSSxLQUFDLEVBQUU7UUFDUCxJQUFJLEtBQUMsRUFBRTtRQUVQLE1BQU0sS0FBQyxPQUFPLE1BQU07UUFDcEIsTUFBTSxLQUFDLE9BQU8sTUFBTTtZQUVULEtBQUMsT0FBTyxhQUFnQixLQUFDLE9BQU87O1lBQTNDLE1BQU07O1lBQ0ssS0FBQyxPQUFPLGFBQWdCLEtBQUMsT0FBTzs7WUFBM0MsTUFBTTs7WUFFSCxLQUFDOztvQkFDTyxLQUFDLGNBQWM7O3FCQUNsQixLQUFDLE9BQU87b0JBQU8sTUFBTSxLQUFDLE9BQU8sTUFBTSxPQUFPLEtBQUMsY0FBYzs7cUJBQ3pELEtBQUMsT0FBTztvQkFBTyxNQUFNLEtBQUMsT0FBTyxNQUFNLE9BQU8sS0FBQyxjQUFjOzs7O21CQUN0RCxLQUFDOztRQUVaLE1BQUssS0FBQyxNQUFNLFlBQVksSUFBSTtRQUM1QixNQUFLLEtBQUMsU0FBUyxZQUFZLEtBQUMsU0FBUyxXQUFXO1lBRUY7O1lBQTlDLEtBQUMsU0FBUyxPQUFPLEVBQUssSUFBRSxHQUFHLEVBQVU7O1FBQ3JDLEtBQUs7WUFFeUMsS0FBQyxPQUFPLGFBQWMsS0FBQyxPQUFPOztZQUE1RSxLQUFDLE9BQU8sT0FBUSxFQUFNLEVBQUksSUFBVzs7UUFDckMsYUFBUyxFQUFFLElBQUU7WUFDaUMsS0FBQyxPQUFPLGFBQWMsS0FBQyxPQUFPOztZQUE1RSxLQUFDLE9BQU8sT0FBUSxJQUFFLElBQUksR0FBSSxJQUFXOztZQUNTLEtBQUMsTUFBTTs7WUFBckQsS0FBQyxNQUFNLE9BQVMsSUFBTSxFQUFJLElBQUUsSUFBUzs7ZUFDckMsS0FBQyxPQUFPLE9BQVEsSUFBTSxHQUFJLElBQUUsTUFBSSxJQUFLOzs7bUJBRXpDLDBCQUFhOzs7O1FBRVQsTUFBTSxLQUFDO1lBQ0osT0FBUSxRQUFPOztZQUNkLEtBQUMsMkJBQWdCLEtBQUMsd0NBQW1CLGlCQUFROzt1QkFBTSxNQUFLLE9BQVEsTUFBSztlQUFNLFFBQVEsTUFBTSxPQUFPOztlQUNwRyxLQUFDLFlBQVk7OzttQkFFakIsNEJBQWU7Ozs7d0NBRUUsS0FBQyx3Q0FBbUIsUUFBUTs7O1lBQXJDO2dCQUNZLFNBQVEsU0FBWSxLQUFLLFVBQVU7O2dCQUEvQzs7bUJBQ0UsS0FBSyxLQUFLLFFBQVE7O2VBRXhCLEtBQUssS0FBSyxRQUFROzs7bUJBRXRCLHlCQUFNOztZQUVDLEtBQUMsS0FBSzs7WUFDTCxnREFBdUMsY0FBQSxNQUFNOzs7Y0FHL0MsS0FBQyxTQUFTO2VBRVosUUFBUSxPQUFLLGVBQU8sSUFBSTs7O21CQUU1Qjs7ZUFBYSxLQUFDOzs7bUJBRWQsNkJBQWdCOzt1QkFJSDs7WUFBTyxLQUFDLGNBQWM7Ozs7bUJBQ1IsS0FBQzs7ZUFFeEIsS0FBQyxRQUFRLElBQUksY0FBYzs7O21CQUUvQixzQkFBUzs7UUFFTCxLQUFDLE1BQU0sVUFBVSxVQUFTLFVBQVUsUUFBUSxLQUFLO1FBRWpELEtBQUM7UUFFRCxLQUFDLE1BQU0sUUFBUTtVQUVmLEtBQUssdUJBQUwsS0FBSyxhQUFjO1FBRW5CLEtBQUMsT0FBTyxNQUFNO1FBQ2QsS0FBQyxPQUFPO1FBQ1IsS0FBQyxPQUFPLE1BQU0sT0FBTyxNQUFNO1FBQzNCLEtBQUMsT0FBTyxNQUFNLFdBQVc7UUFFekIsS0FBQyxFQUFFLFVBQVUsRUFBRTtRQUNmLEtBQUMsRUFBRSxTQUFTO1VBRVosS0FBQyxPQUFPLGlCQUFSLEtBQUMsT0FBTyxPQUFRO1lBRWI7O1lBQ0MsS0FBQyxPQUFPLFdBQVc7WUFDbkIsS0FBQyxPQUFPLE1BQU07WUFDZCxLQUFDLE9BQU8sTUFBTTs7UUFFbEIsS0FBSyxLQUFLLGNBQWM7UUFFeEIsS0FBQztRQUVELEtBQUMsT0FBTztlQUVSLEtBQUM7OzttQkFFTDs7UUFFSSxLQUFDLE1BQU0sVUFBVSxLQUFLLEtBQUM7ZUFDdkIsS0FBQzs7O21CQUVMOztZQUVtQixLQUFDOzttQkFBZCxLQUFDOztlQUNILEtBQUM7OzttQkFFTDs7OztRQUVJLE9BQU8sS0FBQyxNQUFNLFVBQVU7aUJBQ3hCLGVBQUEsS0FBTSwyQ0FBaUIsS0FBSyx1QkFBZ0IsS0FBSyxVQUFTLEtBQUMsT0FBTyxNQUFNOzs7bUJBRTVFLHVCQUFVLE9BQU07Ozs7UUFFWixPQUFVLEtBQUssTUFBTSxNQUFNLGNBQUs7O21CQUFNLEtBQUssTUFBTTtXQUFHLEtBQUs7UUFDekQsS0FBVSxLQUFDLE9BQU87UUFDbEIsV0FBYyxNQUFNLEdBQUcsTUFBTSxHQUFHO1FBQ2hDLHFCQUFnQjtRQUNoQixLQUFLLE9BQU8sUUFBTyxVQUFVLE9BQU87UUFDcEMsS0FBSyxVQUFVLEtBQUssTUFBTTtZQUN2Qjs7WUFDQyxLQUFLLFlBQVk7WUFDakIsS0FBSyxnQkFBZ0IsRUFBRSxLQUFLLEVBQUUsTUFBTSxTQUFPOztRQUMvQyxPQUFPLEtBQUMsTUFBTTtRQUNkLE9BQU8sS0FBSyxLQUFLLFFBQU8sV0FBVyxnQkFBZSxNQUFNLEtBQUssTUFBTSxNQUFNLEtBQUs7WUFDekQ7O1lBQXJCLElBQUksUUFBUTs7ZUFDWjs7O21CQUVKLDRCQUFlLE9BQU07O1FBRWpCLEtBQUMsTUFBTSxVQUFVLE9BQU8sS0FBQyxTQUFTLE1BQU07ZUFDeEMsS0FBQzs7O21CQUVMOzs7O1lBRXlCLEtBQUM7O21CQUFwQixLQUFDOztZQUVBLEtBQUMsT0FBTyxNQUFNLGFBQWMsS0FBQyxlQUFjOztZQUMxQyxLQUFDLGFBQWE7WUFDZCxLQUFLLEtBQUssV0FBVSxNQUFNOzs7ZUFHdkIsS0FBQztZQUVMLE1BQU0sS0FBQyxNQUFNLFVBQVUsS0FBSzs7bUJBQzNCLEtBQUMsUUFBUSxJQUFJOzs7O1lBRWIsS0FBQyxNQUFNLFVBQVU7bUJBQ2pCLEtBQUM7Ozs7bUJBRVQ7O1lBRU8sS0FBQyxNQUFNLFVBQVUsY0FBZSxLQUFDLGVBQWM7O1lBQzlDLEtBQUMsYUFBYTtZQUNkLEtBQUssS0FBSyxXQUFVLE1BQU07OztlQUd2QixLQUFDO1FBRVIsS0FBQyxNQUFNLFVBQVU7ZUFDakIsS0FBQzs7O21CQUVMLHVCQUFVOzs7O1FBRU4sT0FBTyxLQUFDLE1BQU0sVUFBVTtzQkFDWjs7OztZQUVULE1BQU07O21CQUFJLEtBQUMsUUFBUSxrQkFBUzs7OzttQkFDbEIsS0FBQyxRQUFRLEtBQUssR0FBSTs7OzttQkFFbkMsZ0NBQWE7Ozs7UUFFVCxlQUFVLElBQUksZUFBSSxJQUFJLHNDQUFPLEtBQUMsa0NBQWMsUUFBUTtzQkFDRjs7b0JBQWhELDRCQUE0QixJQUFJOztRQUNsQyxhQUFRLEtBQUMsT0FBTyxVQUFVLElBQUksSUFBSSxJQUFJLE1BQU07WUFDbEMsS0FBSzs7bUJBQWI7O1FBQ0YsUUFBUSxLQUFLLE1BQU0sY0FBSzs7OztvQkFBVyxpQkFBTSxPQUFPLDhCQUFVLE9BQU8sVUFBUyxPQUFPLE9BQU87O3NCQUNqRTs7b0JBQXJCLE1BQU07O1FBRVIsbUJBQVEsSUFBSSxzQ0FBTyxJQUFJLDBCQUFNLFlBQVcsa0JBQU8sSUFBSSxpQ0FBWSxLQUFLO1FBQ3BFLGtCQUFRLElBQUksaUNBQWEsVUFBVTtRQUNuQyxPQUFNLEtBQUssT0FBTyxLQUFLLEtBQUssSUFBSSxPQUFPLE1BQU0sTUFBTSxNQUFNLE1BQU0sS0FBSyxNQUFNLEtBQUssT0FBTyxRQUFRLEtBQUssUUFBUSxLQUFLO1FBQ2hILE9BQU8sS0FBQyxNQUFNO1FBQ2QsS0FBSyxLQUFLLFFBQVE7Y0FDaEIsS0FBQyxRQUFRO1FBQ1gsS0FBSyxPQUFPLEtBQUssS0FBSyxpQkFBUTs7bUJBQVUsTUFBTSxTQUFRLFVBQVUsTUFBTSxTQUFRLElBQUk7O1FBQ2xGLEtBQUs7Z0JBQ0wsTUFBTTs7O21CQUVWOztnQkFBYyxLQUFDLE1BQU0sVUFBVSxpQkFBakIsS0FBQyxNQUFNLFVBQVUsT0FBUSxzQkFBUTs7O21CQUUvQzs7OztRQUVJLEtBQUMsTUFBTSxVQUFVLFNBQVM7WUFFdkIsTUFBTSxLQUFDLE1BQU0sVUFBVSxLQUFLOzttQkFDM0IsS0FBQyxRQUFRLElBQUk7Ozs7WUFFYixLQUFLLEtBQUssS0FBQyxPQUFPLE1BQU07WUFDeEIsS0FBQyxNQUFNLFVBQVU7bUJBQ2pCLEtBQUM7Ozs7bUJBRVQ7Ozs7UUFFSSxPQUFVLEtBQUMsTUFBTSxVQUFVO1FBQzNCLE9BQVUsS0FBQyxPQUFPLE1BQU07UUFDeEIsd0JBQWdCLGVBQUEsS0FBTSx3QkFBVSxNQUFNLEtBQUssTUFBTSxLQUFLLEtBQUssUUFBUSxTQUFTLEtBQUssS0FBSyxRQUFRO2VBQ3hFLGVBQUEsS0FBTTs7WUFBNUIsVUFBVTs7YUFDUCxlQUFBLEtBQU0sc0JBQVE7O1lBQ2IsVUFBVSxPQUFPLE9BQU8sS0FBQyxNQUFNLFVBQVUsVUFBVSxPQUFNLFFBQVE7O2VBQ3JFLEtBQUMsUUFBUSxJQUFJLGNBQWMsS0FBQyxNQUFNLFVBQVUsUUFBUTs7O21CQUV4RDs7OztRQUVJLE9BQVUsS0FBQyxNQUFNO1FBQ2pCLFVBQVU7OEJBQ0csS0FBQyxRQUFRLElBQUk7OztZQUF0QjtnQkFDWSxVQUFUOztnQkFDQyxLQUFLLFNBQVM7O3FCQUNWLE1BQU0sU0FBUTs7Z0JBQ2xCLE1BQU0sS0FBSyxRQUFRO2dCQUNuQixLQUFLLE9BQU87b0JBQ0ssTUFBTTs7b0JBQXZCLFVBQVU7OztzQkFDTixNQUFNOztnQkFDVixNQUFNLEtBQUMsU0FBUyxNQUFNLE1BQU0sTUFBTTtnQkFDbEMsS0FBSyxPQUFPO29CQUNLLE1BQU07O29CQUF2QixVQUFVOzs7O1lBQ1c7O3lCQUEzQixLQUFDLFFBQVEsUUFBUTs7OzttQkFFdkIsd0JBQVc7O1lBQWtELEtBQUMsTUFBTSxVQUFVLEtBQUs7O21CQUEvRCxLQUFDLFFBQVEsS0FBQyxNQUFNLFVBQVUsS0FBSzs7OzttQkFFbkQsNEJBQVMsS0FBSSxLQUFHOzs7O2FBRUYsS0FBQyxNQUFNLFVBQVUsS0FBSyxJQUFJLEtBQUMsWUFBWTs7OzthQUUxQyxJQUFJLFNBQVUsSUFBSSxTQUFROztrQkFDM0IsS0FBQyxTQUFTLElBQUk7OztRQUdwQixLQUFDLGVBQWUsSUFBSTtZQUVqQixJQUFJLFNBQVE7O1lBQ1gsS0FBQyxNQUFNLFFBQVEsTUFBTSxNQUFNLElBQUksS0FBSyxJQUFJO1lBQ3hDLEtBQUMsRUFBRSxTQUFTLElBQUk7O2lCQUNaLElBQUk7O1lBQ1IsS0FBQyxNQUFNLFFBQVEsTUFBTSxNQUFNLElBQUk7WUFDL0IsS0FBQyxFQUFFLFNBQVMsTUFBTSxLQUFLLElBQUk7O2lCQUN2QixJQUFJOztZQUNSLEtBQUMsTUFBTSxRQUFRLEdBQUcsSUFBSSxNQUFNO1lBQzVCLEtBQUMsRUFBRSxTQUFTLElBQUk7Ozs7WUFFaEIsS0FBQyxNQUFNLFFBQVE7WUFDZixLQUFDLEVBQUUsU0FBUzs7UUFFaEIsS0FBQyxPQUFPLE9BQU87WUFFWixJQUFJLFNBQVE7O2lCQUM2QixLQUFLLFNBQVMsS0FBQyxPQUFPLE1BQU07O2dCQUFwRSxLQUFLLE1BQU0sS0FBQyxPQUFPLE1BQU07O1lBQ3pCLEtBQUssSUFBSSxLQUFDLE9BQU8sTUFBTSxTQUFTLFNBQVMsSUFBSSxLQUFLLE1BQU0sSUFBSSxLQUFLLEtBQUssSUFBSSxLQUFLLFFBQVEsSUFBSSxLQUFLOzs7O1lBRWhHLEtBQUssV0FBVyxLQUFDLE9BQU8sTUFBTSxJQUFJOztVQUV0QyxLQUFDLE9BQU8saUJBQVIsS0FBQyxPQUFPLE9BQVE7UUFFaEIsS0FBSyxLQUFLLHlCQUFjLElBQUksMkJBQU87WUFFaEMsSUFBSTs7WUFDSCxJQUFJLEtBQVUsSUFBSTtZQUNsQixRQUFRLE1BQU0sSUFBSTs7UUFFdEIsS0FBQztRQUNELEtBQUMsT0FBTztRQUNSLEtBQUM7WUFFRSxJQUFJOzttQkFDSSxJQUFJO2lCQUNZLEtBQUMsT0FBTyxNQUFNOzs2QkFBbkMsS0FBQzs7Ozs7bUJBRVg7O2VBQWEsS0FBQyxTQUFRLFdBQVcsR0FBRyxPQUFPLFdBQVcsT0FBTyxLQUFLLE1BQU0sSUFBSSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFOzs7bUJBRzFGLDJCQUFjOztRQUVWLEtBQUMsTUFBTSxVQUFVLFlBQVk7WUFFMUIsTUFBTSxXQUFVLGFBQWEsTUFBTSxvQkFBYSxNQUFNLFNBQVMsTUFBTSxRQUFRLEtBQUM7O1lBQzdFLEtBQUMsZUFBZSxNQUFNO1lBQ3RCLEtBQUM7OztZQUdGLE1BQU0sU0FBUSxLQUFDOztvQkFDUCxNQUFNOztxQkFDVDtvQkFBVyxLQUFDOztxQkFDWjtxQkFDQTtvQkFBVyxLQUFDOzs7OztZQUVkLEtBQUMsS0FBSzs7OztxQkFDTixNQUFNLFFBQWUsU0FBUyxTQUFTOzs7O3FCQUN2QyxNQUFNLElBQUksTUFBTSxPQUFjLE9BQU07Ozs7WUFDcEMsTUFBTSxLQUFLLE1BQU0sVUFBUzs7OzthQUN0QixNQUFNLEtBQUssV0FBVyxNQUFNLEtBQU0sVUFBSTs7OztlQUVoRCxLQUFDOzs7bUJBRUw7Ozs7WUFFTyxLQUFDOztZQUNBLEtBQUMsYUFBYTs7O1FBR2xCLEtBQUMsV0FBYTtRQUNkLEtBQUMsYUFBYTtRQUVkLE9BQU8sTUFBTSxLQUFNLFVBQUk7UUFDdkIsS0FBTyxNQUFNLEtBQUssS0FBSztRQUN2QixTQUFVLFlBQVk7UUFDdEIsS0FBSyxLQUFLLFdBQVUsS0FBSyxZQUFZLFFBQVE7ZUFFN0MsS0FBSyxLQUFLLElBQUksaUJBQU8sS0FBSSxRQUFPOztZQUU1QixLQUFDLFdBQVc7Z0JBRU4sS0FBQzs7OztnQkFDUyxLQUFDOzt1QkFBZixLQUFDOztnQkFFQSxPQUFPLE9BQU8sU0FBUzs7Z0JBQ3RCLEtBQUssS0FBSyxXQUFVLE1BQU07K0JBQ047O29CQUFwQixZQUFJOzsrQkFDZ0I7O29CQUFwQixZQUFJOzs7O21CQUdSLEtBQUssS0FBSyxXQUFVLEtBQUssWUFBWSxRQUFRLEVBQUUsT0FBTyxJQUFJOzt1QkFBUSxLQUFLLEtBQUs7Ozs7O21CQUVwRjs7ZUFBZ0IsSUFBSSxLQUFLLEtBQUM7OzttQkFFMUIsNkJBQWdCOzs7O2FBRVcsS0FBQyxLQUFLLGFBQWlCLFFBQVE7O1lBQXRELFFBQVE7O2FBRUwseUJBQUEsS0FBTSx3QkFBSzs7bUJBQ1YsS0FBQyxNQUFNOzs7O21CQUVQLEtBQUMsTUFBTTs7OzttQkFFZjs7dUJBRWEsS0FBQzs7bUJBQ04sS0FBQyxTQUFTLEtBQUM7O21CQUNQLEtBQUMsTUFBTSxVQUFVLGlCQUFqQixLQUFDLE1BQU0sVUFBVSxPQUFROztZQUM3QixLQUFDLE9BQU8sTUFBTSxVQUFVLEtBQUMsTUFBTSxVQUFVLE9BQU8sS0FBSyxNQUFNOzJCQUNlLEtBQUMsTUFBTSxVQUFVLE9BQU87O2dCQUFsRyxLQUFDLE9BQU8sTUFBTSxnQkFBZ0IsRUFBRSxLQUFDLE9BQU8sTUFBTSxFQUFFLE1BQU0sU0FBTzs7WUFDN0QsS0FBQyxFQUFFLFVBQVUsRUFBRTttQkFDZixLQUFDOzs7O21CQUVELEtBQUM7Ozs7bUJBRVQsNkJBQVUsTUFBSzs7c0JBRUY7OzZCQUNRLEtBQUMsb0JBQXFCLEtBQUMsTUFBTSxVQUFVLGlCQUFqQixLQUFDLE1BQU0sVUFBVSxPQUFROztnQkFDeEQsS0FBSyxLQUFLLFdBQVUsTUFBTTt1QkFDeEI7O2tCQUNKLEtBQUM7bUJBQ0Q7O2NBRUosS0FBQyxTQUFTO2VBQ1Y7OzttQkFFTiw0QkFBUzs7WUFFQyxLQUFDLGVBQWdCLE1BQU0sU0FBUyxLQUFLLEtBQUM7Ozs7YUFFckMsS0FBQyxNQUFNLFVBQVUsT0FBTzs7Z0JBQ2QsS0FBQyxlQUFlLEtBQUMsT0FBTyxNQUFNOztnQkFBM0MsS0FBQzs7O3FCQUVILEtBQUMsU0FBUzs7O21CQUVoQiw2QkFBVSxNQUFLLEtBQUksS0FBSTs7UUFFbkIsS0FBQyxjQUFjLEtBQUMsU0FBUyxLQUFLLElBQUksSUFBSTtRQUN0QyxLQUFDLE9BQU87Y0FDTixLQUFDO1lBRUEsS0FBQzs7bUJBQ0EsUUFBUSxNQUFNLEtBQUMsWUFBWSxLQUFDLE9BQU8sTUFBTSxhQUFhLE9BQU8sS0FBQyxPQUFPLE1BQU0sRUFBRTs7OzttQkFFckYsNkJBQVU7Ozs7dUJBRU0sS0FBQzs7OztZQUVWLE1BQU0sV0FBVzs7WUFDaEIsT0FBTzs7OztZQUVQLE9BQU8sTUFBTSxTQUFTLEtBQUssTUFBTSxJQUFJLEtBQUM7O1lBRXBDLE1BQU0sU0FBUyxLQUFLLEtBQUM7Ozs7cUJBRXpCLEtBQUMsU0FBUzs7O21CQUdoQjs7OztVQUVLLEtBQUssS0FBSyxVQUFVLE1BQU0sY0FBYyxLQUFDLEtBQUssUUFBUTtRQUV2RCxVQUFVO1lBRVA7O1lBQ0MsVUFBVSxLQUFDLFNBQVMsS0FBSyxPQUFLLEVBQUUsU0FBTzs7OztZQUV2QyxVQUFVLEtBQUMsU0FBUzs7UUFFeEIsUUFBUSxLQUFDLEtBQUssY0FBUSxHQUFLLGNBQUs7O21CQUFXLE1BQU0sY0FBYyxRQUFROztRQUV2RSxjQUFTLFNBQVMsY0FBYztRQUVoQyxRQUFRLFNBQVM7Y0FFZjtlQUVGLEtBQUMsT0FBTzs7O21CQUVaLDZCQUFVLEdBQUUsS0FBSSxLQUFJOzs7O1FBSWhCLFFBQVEsUUFBUTtZQUViLE1BQU0sV0FBVzs7WUFDaEIsVUFBVSxNQUFNLFNBQVM7Ozs7WUFFekIsVUFBVSxNQUFNLEtBQUssUUFBUSxNQUFNOztZQUVwQyxNQUFNLEtBQUMsTUFBTSxVQUFVLE9BQU87O2tCQUMzQixLQUFDLFFBQVE7aUJBQzJCOztnQkFBdEMsS0FBSyxLQUFLLFlBQVksSUFBSSxJQUFJOzttQkFDNUI7O2FBRWdDLEtBQUMsTUFBTSxVQUFVLGlCQUFqQixLQUFDLE1BQU0sVUFBVSxPQUFRLHNCQUFRLFVBQVUsS0FBQzs7WUFBbEYsS0FBQyxNQUFNLFVBQVUsS0FBSyxLQUFDOztRQUN2QixLQUFDLE1BQU0sVUFBVSxTQUFTO1FBRzFCLG9CQUFlLEtBQUMsa0JBQW9CLGdCQUFTLE1BQU0sU0FBUyxRQUFRLEtBQUM7WUFFbEU7O1lBQ0MsZUFBZSxLQUFDLE9BQU8sTUFBTTtZQUM3QixhQUFlLEtBQUMsT0FBTyxNQUFNLEVBQUUsS0FBSzs7WUFFbEMsTUFBTSxTQUFTLFFBQVEsS0FBQzs7OztRQUk5QixLQUFDLGNBQWM7WUFFSSxPQUFPOztrQkFBeEIsT0FBTzs7Y0FDUCxLQUFLO1FBRVAsZUFBVSxJQUFJLFdBQVc7WUFFbkIsS0FBQyxnQkFBZTs7OzthQUVmOztZQUNILEtBQUMsZ0JBQWdCOzs7UUFHckIsaUJBQVksSUFBSSxlQUFlO1lBRXpCLEtBQUMsZ0JBQWU7Ozs7UUFFdEIsS0FBQyxjQUFjO3NCQUVOLEtBQUM7O1lBQ04sK0JBQXVCOzs7a0VBR1gsS0FBQyxjQUFELEtBQUM7UUFFakIsY0FBYyxLQUFDO1FBRWYsaUJBQVUsTUFBTSxJQUFJLEtBQUMsYUFBYSxjQUFpQixTQUFTO1FBRTVELFFBQU8sVUFBVSxXQUFPLElBQUksU0FBUyxLQUFDO1lBRW5DLEtBQUMsZ0JBQWU7Ozs7UUFJbkIsS0FBQyxlQUFlLEtBQUM7a0VBRUQsS0FBQyxjQUFELEtBQUM7ZUFFVixLQUFDO1FBRVIsS0FBQyxNQUFNLFFBQVEsTUFBTSxNQUFNLEtBQUM7WUFFekIsU0FBUTs7WUFDUCxPQUFPOztRQUVYLEtBQUMsT0FBTyxNQUFNLFdBQVc7UUFDekIsS0FBQyxPQUFPLE1BQU07WUFFWCxNQUFNLElBQUksS0FBQyxpQkFBZ0I7O2dCQUN2QixVQUFVLE9BQU8sT0FBTyxLQUFLLE1BQU07O2dCQUNsQyxLQUFDLE9BQU8sV0FBVztnQkFDbkIsT0FBTzs7Ozs7WUFFWCxLQUFDLE9BQU87O1FBRVosVUFBVSxJQUFJLE1BQU07UUFDcEIsT0FBVSxRQUFRO1VBRWpCLE9BQU8sU0FBUyxLQUFLLGtCQUFrQjt1QkFFL0I7O1lBQ0wsS0FBQyxPQUFPLE1BQU0sT0FBTyxVQUFVOzs7O1lBRS9CLE1BQU0sT0FBTyxJQUFJLGdCQUFnQixNQUFNLEtBQUssS0FBQztZQUM3QyxPQUFBLGNBQUEsTUFBTyxNQUFNLElBQUksS0FBQztZQUNsQixLQUFDLE9BQU8sTUFBTSxPQUFPLE9BQU87O1FBRWhDLFFBQVEsS0FBQyxPQUFPO1VBQ2hCLGdCQUFBLE1BQU87UUFFUCxLQUFDLE9BQU8sTUFBTSxVQUFVO1lBRXJCOztZQUNDLEtBQUMsT0FBTztZQUNSLFFBQVEsUUFBTyxFQUFFLEVBQUUsRUFBRSxFQUFFLE9BQU8sSUFBSSxNQUFNLEVBQUUsRUFBRSxNQUFNLE1BQU0sS0FBQzs7UUFFN0QsS0FBQyxPQUFPLE1BQU0sUUFBUSxRQUFRO1FBRTlCLEtBQUMsT0FBTyxPQUFPO1FBRWYsS0FBQyxNQUFNLE9BQU8sUUFBUSxPQUFPLE9BQU87WUFFakM7O1lBQ0MsS0FBQyxPQUFPLE1BQU0sUUFBUTtZQUN0QixLQUFDLE9BQU8sTUFBTSxZQUFZLGVBQWMsT0FBTzs7OztZQUUvQyxLQUFLLFdBQVcsS0FBQyxPQUFPLE1BQU0sS0FBQyxZQUFZLElBQUksSUFBSTs7UUFFdkQsS0FBSyxXQUFXLEtBQUMsT0FBTyxNQUFNLEtBQUM7VUFFL0IsZ0JBQUEsTUFBTztRQUVQLEtBQUssS0FBSyxjQUFjLEtBQUM7WUFFdEIsT0FBTyxJQUFJOztpQkFDSCxLQUFLLFNBQVMsS0FBQyxPQUFPLE1BQU07O2dCQUMvQixLQUFDLE9BQU8sTUFBTSxXQUFXOzs7WUFFOUIsT0FBTyxJQUFJOztpQkFDSCxLQUFLLFNBQVMsS0FBQyxPQUFPLE1BQU07O2dCQUMvQixLQUFDLE9BQU8sTUFBTSxXQUFXOzs7WUFFOUIsUUFBTyxVQUFXLE9BQU8sSUFBSTs7WUFDNUIsS0FBSyxLQUFLOztRQUVkLEtBQUM7UUFDRCxLQUFDO1FBRUQsS0FBQyxRQUFRLE1BQU0sS0FBQyxhQUFZLElBQUksS0FBQyxPQUFPLE1BQU0sT0FBTztRQUNyRCxPQUFPLE1BQVEsS0FBQztRQUNoQixJQUFJLEtBQVcsS0FBQztRQUNoQixRQUFRLE1BQU8sS0FBQztRQUVoQixLQUFDLEVBQUUsU0FBUyxNQUFNLEtBQUssS0FBQyxNQUFNO1FBRTlCLEtBQUMsZ0JBQWdCLEtBQUMsWUFBWTtZQUUzQixlQUFVLElBQUksSUFBSSxLQUFDOztZQUNsQixRQUFRLE1BQU0sTUFBTSxLQUFLLE9BQU8sb0JBQW1CLFVBQVU7O2VBRWpFOzs7bUJBRUosOEJBQWlCOzs7O1FBRWIsS0FBQyxPQUFPLE1BQU07UUFDZCxLQUFDLE9BQU87UUFDUixLQUFDLE9BQU8sTUFBTSxXQUFXO1FBRXpCLEtBQUMsZUFBZTttRUFFQSxLQUFDLGNBQUQsS0FBQztlQUVWLEtBQUM7UUFFUixLQUFDLE1BQU0sUUFBUSxNQUFNLE1BQU0sS0FBQztRQUU1QixNQUFNLE9BQU8sSUFBSSxnQkFBZ0IsTUFBTSxLQUFLLEtBQUM7UUFDN0MsT0FBQSxjQUFBLE1BQU8sTUFBTSxJQUFJLEtBQUM7UUFFbEIsS0FBQyxPQUFPLE1BQU0sT0FBTyxPQUFPO1FBQzVCLEtBQUMsT0FBTyxNQUFNLFdBQVc7UUFDekIsS0FBQyxPQUFPLE9BQU87UUFFZixRQUFRLFVBQVUsS0FBQztRQUVuQixLQUFLLEtBQUssY0FBYyxLQUFDO1FBRXpCLEtBQUM7UUFDRCxLQUFDLE9BQU87UUFFUixLQUFDLEVBQUUsVUFBVSxFQUFFO1FBQ2YsS0FBQyxFQUFFLFNBQVMsTUFBTSxLQUFLLEtBQUM7UUFFeEIsS0FBQztRQUVELEtBQUMsZ0JBQWdCLEtBQUMsWUFBWTtlQUU5Qjs7O21CQUlKLDZCQUFVOzs7O1lBRUssS0FBQyxPQUFPLE1BQU07O21CQUF2Qjs7UUFFRixPQUFPLEtBQUMsT0FBTyxNQUFNO1FBQ3JCLFFBQU8sZUFBQSxPQUFPLEtBQUM7dUJBRU4sWUFBVSxLQUFDLE1BQU0sVUFBVSxpQkFBakIsS0FBQyxNQUFNLFVBQVUsT0FBUTs7WUFDeEMsS0FBQyxNQUFNLFVBQVUsT0FBTyxPQUFPO1lBQy9CLEtBQUMsT0FBTyxNQUFNO1lBQ2QsS0FBQzttQkFDQzs7c0JBRUc7O1lBQ0wsS0FBSyxLQUFLLFdBQVUsTUFBTTttQkFDeEI7O1FBRU4sT0FBTyxLQUFDLFlBQVksS0FBSztRQUV6QixlQUFXLElBQUksTUFBTSxLQUFLO2FBRXZCLGlCQUFBLE9BQVE7O1lBQ1AsS0FBSyxLQUFLLFdBQVUsc0JBQXNCO21CQUN4Qzs7WUFFSCxTQUFRLEtBQUM7O1lBQ1IsS0FBQyxPQUFPLE1BQU07WUFDZCxLQUFDO1lBQ0QsS0FBQyxnQkFBZ0IsS0FBQyxZQUFZOztlQUVsQzs7O21CQUVKLDBCQUFjLE1BQUs7Ozs7YUFHNkIsS0FBQyxPQUFPLE1BQU0sb0JBQWEsTUFBTSxJQUFJLFVBQVM7O21CQUF4RixPQUFPLFNBQVMsS0FBQyxPQUFPLE1BQU07O1FBRWhDLG9CQUFRLEtBQUMsT0FBTyxNQUFNLEVBQUU7UUFDeEIsUUFBUSxNQUFNLE9BQU8sSUFBSSxlQUFlLEtBQUMsT0FBTyxNQUFNLEVBQUU7UUFDeEQsUUFBUSxNQUFNLE9BQU8sS0FBQyxPQUFPLE1BQU07ZUFFbkMsSUFBSSxNQUFNLEtBQUs7OzttQkFFbkIsZ0NBQWE7Ozs7UUFFVCxjQUFTLEtBQUMsU0FBUzthQUVUOzs7O2VBRVYsS0FBQzs7O21CQUVMLDhCQUFpQixNQUFLOztRQUVsQixRQUFRLFdBQVcsS0FBSztlQUV4QixLQUFDLFFBQVEsSUFBSSxlQUFlLFFBQVEsTUFBTTs7O21CQUU5Qzs7OztRQUVJLE1BQU0sUUFBUTtRQUNkLE9BQU87dUJBRUUsS0FBQzs7WUFDTixNQUFNLE1BQU0sSUFBSSxLQUFDO1lBQ2pCLE9BQU8sTUFBTSxLQUFLLEtBQUM7O2VBRXZCLEtBQUMsT0FBTyxXQUFXLElBQUk7OzttQkFFM0IsNkJBQVU7Ozs7UUFFTixPQUFPLEtBQUssSUFBSSxLQUFDLE9BQU8sTUFBTSxFQUFFO1FBQ2hDLE9BQU8sS0FBQyxZQUFZLEtBQUs7Y0FFdkIsSUFBSSxNQUFNLEtBQUs7UUFFakIsS0FBQyxPQUFPLE1BQU07UUFFZCxLQUFDLGVBQWU7UUFFaEIsS0FBQyxNQUFNLFFBQVEsTUFBTSxNQUFNO1FBQzNCLEtBQUMsRUFBRSxTQUFTLE1BQU0sS0FBSztRQUV2QixLQUFDLE9BQU8sT0FBTztRQUVmLEtBQUMsT0FBTyxNQUFNLE9BQU8sT0FBTyxNQUFNLElBQUk7UUFDdEMsS0FBQyxPQUFPLE1BQU0sT0FBTztRQUNyQixLQUFDLE9BQU8sTUFBTSxPQUFPLFNBQVMsS0FBQyxPQUFPLE1BQU0sRUFBRTtRQUU5QyxLQUFDLFFBQVEsTUFBTTtRQUNmLE9BQU8sTUFBTTtRQUNiLElBQUksS0FBSztRQUVULFFBQVEsTUFBTTtRQUVkLEtBQUMsZ0JBQWdCLEtBQUs7ZUFFdEIsS0FBQzs7O21CQUVMLHNCQUFTOzs7O1lBRUYsTUFBTSxTQUFROztnQ0FFRSxLQUFDOzs7Z0JBQVo7b0JBQ0csTUFBTSxRQUFRLFFBQVE7O3dCQUNsQixJQUFJLFdBQVU7O3dCQUNiLEtBQUM7Ozs7Ozs7UUFJakIsU0FBUzs2QkFFTSxLQUFDOzs7WUFBWjtnQkFFRyxNQUFNLFFBQVEsUUFBUTs7Z0JBQ3JCLE1BQU0sVUFBVTtvQkFDYixJQUFJLFdBQVU7O29CQUNiLFNBQVM7O29CQUNKLE1BQU0sU0FBUSxVQUFVLFFBQVE7O29CQUF6Qzs7OztZQUVMLE1BQU0sV0FBVSxXQUFZLE1BQU0sU0FBUSxXQUFZLE1BQU0sVUFBUzs7aUNBRXJELEtBQUM7OztnQkFBWjtxQkFDZ0IsUUFBUTs7b0JBQXhCOztvQkFDRyxNQUFNLFFBQVEsVUFBVTs7d0JBQ3BCLElBQUksV0FBVTs7d0JBQ2IsU0FBUzs7b0JBQ2I7Ozs7WUFFQzs7bUJBQWIsS0FBQzs7OzttQkFFTDs7WUFFTyxLQUFDLE9BQU8sd0JBQW9CLEtBQUMsT0FBTyxNQUFNOzttQkFDekMsS0FBQyxTQUFTLEtBQUssS0FBQyxPQUFPLE1BQU07Ozs7bUJBRTdCLEtBQUMsT0FBTzs7OzttQkFFaEI7Ozs7WUFFTyxRQUFRLFNBQVMsU0FBUzs7WUFFekIsUUFBUSxRQUFRLFNBQVMsY0FBSzs7dUJBQU8sR0FBRzs7WUFDeEMsUUFBUSxNQUFNO2dCQUNHLFFBQVEsV0FBVTs7Z0JBQW5DLE1BQU07O1lBQ04sZUFBVSxLQUFDLE9BQU8sT0FBSztZQUN2QixlQUFVLEtBQUMsT0FBTyxPQUFLO21CQUN2QixLQUFLLEtBQUssY0FBYSxNQUFNLE1BQU0sS0FBSyxJQUFJLE1BQUk7Ozs7bUJBS3hELG9CQUFPLEtBQUk7Ozs7cUJBSWUsS0FBWSxjQUFjLHlCQUEyQixRQUFRLFlBQVcsZ0JBQUEsTUFBTzs7bUJBQTlGLEtBQUM7O1lBRUwsUUFBTzs7WUFDTixNQUFRO1lBQ1IsUUFBUSxPQUFPLFVBQVUsT0FBTSxNQUFNLElBQUksSUFBSSxHQUFHLEtBQUs7OzRCQUUxQyxLQUFDOzs7WUFBWjtnQkFDWSxRQUFRLFlBQVksUUFBUTs7Z0JBQXhDOzt3QkFDRyxRQUFRLDJCQUFSLFFBQVEsVUFBVzs7Z0JBQ2xCLFNBQVMsUUFBUSxNQUFNLElBQUk7cUJBQ2QsaUJBQUEsT0FBUSx3QkFBVTs7b0JBQS9CLEtBQUM7O29CQUNLOzs7Ozs7Z0JBRVA7O2lCQUVIO3VCQUFpQyxLQUFLLEtBQUs7O2lCQUMzQzt1QkFBaUMsS0FBSyxLQUFLOztpQkFDM0M7dUJBQWlDLEtBQUssS0FBSzs7aUJBQzNDO3VCQUFpQyxLQUFLLEtBQUs7O2lCQUMzQzt1QkFBaUMsS0FBSyxLQUFLOztpQkFDM0M7dUJBQWlDLEtBQUssS0FBSyxnQkFBZ0IsS0FBQzs7aUJBQzVEO2lCQUFTO3VCQUF3QixLQUFLLEtBQUs7O2lCQUMzQzt1QkFBaUMsS0FBSyxLQUFLOztpQkFDM0M7dUJBQWlDLEtBQUssS0FBSzs7aUJBQzNDO2lCQUFRO2lCQUFTO3VCQUFnQixLQUFDOztpQkFDbEM7aUJBQVM7cUJBQTJDLEtBQUMsT0FBTyxZQUFZLGVBQW1CLEtBQUM7OzJCQUEzRCxLQUFDOzs7aUJBQ2xDO2lCQUFjO3VCQUFtQixLQUFDOztpQkFDbEM7dUJBQWlDLEtBQUssS0FBSzs7aUJBQzNDO3VCQUFpQyxLQUFLLEtBQUs7O2lCQUMzQztpQkFBUTtpQkFBUTtpQkFBUTtpQkFDeEI7aUJBQVE7aUJBQVE7aUJBQVE7dUJBQVksS0FBQyxVQUFVLFNBQVMsb0JBQVM7O2lCQUNqRTtpQkFBUTt1QkFBeUIsS0FBSyxLQUFLOztpQkFDM0M7dUJBQWlDLEtBQUM7O2lCQUNsQztpQkFBUztxQkFBNkMsS0FBQzs7MkJBQXRCLEtBQUM7OztpQkFDbEM7aUJBQU87aUJBQVc7dUJBQWdCLEtBQUM7O2lCQUNuQztpQkFBUTt1QkFBeUIsS0FBQzs7aUJBQ2xDO3VCQUFpQyxLQUFDOztpQkFDbEM7dUJBQWlDLEtBQUM7O2lCQUNsQzt1QkFBaUMsS0FBQzs7aUJBQ2xDO2lCQUFhO3VCQUFvQixLQUFDLFNBQVM7O2lCQUMzQztpQkFBYTt1QkFBb0IsS0FBQyxTQUFTOztpQkFDM0M7aUJBQWM7dUJBQW1CLEtBQUM7O2lCQUNsQzt1QkFBaUMsS0FBQyxLQUFLOztpQkFDdkM7aUJBQVE7dUJBQXlCLEtBQUMsT0FBTzs7aUJBQ3pDO2lCQUNBO2lCQUFjO3VCQUFtQixLQUFDLE9BQU8sZ0JBQWdCLEtBQUM7O2lCQUMxRDtpQkFBUTt1QkFBeUIsS0FBQzs7aUJBQ2xDO2lCQUFjO3VCQUFtQixLQUFDLFNBQVM7O2lCQUMzQztpQkFBYzt1QkFBbUIsS0FBQyxTQUFTOztpQkFFM0M7dUJBQWlDLEtBQUMsT0FBTzs7aUJBQ3pDO3VCQUFpQyxLQUFDLE9BQU87O2lCQUN6QztpQkFBUTtpQkFBUTt1QkFBaUIsS0FBQyxNQUFNOztpQkFDeEM7aUJBQVE7dUJBQXlCLEtBQUMsT0FBTyxRQUFRLE1BQU0sSUFBSSxLQUFDOztpQkFDNUQ7aUJBQVE7dUJBQXlCLEtBQUssS0FBSyxhQUFhLFFBQVE7O2lCQUNoRTt1QkFBaUMsS0FBSyxLQUFLOztpQkFDM0M7aUJBQVk7dUJBQXFCLEtBQUM7O2lCQUNsQzt5QkFBa0MsS0FBQyxTQUFTLGFBQWMsS0FBQyxTQUFTLE9BQU8sY0FBYyxLQUFDLFNBQVMsb0JBQW9CLEtBQUM7O2lCQUN4SDtvQkFBcUQsS0FBQyxTQUFTLGFBQWMsS0FBQyxTQUFTLE9BQU87OzJCQUE3RCxLQUFDLFNBQVM7OztpQkFDM0M7b0JBQWlFLEtBQUMsU0FBUzs7dUNBQTFDLEtBQUMsU0FBUyxTQUFTLDBCQUFLOzs7aUJBQ3pEO29CQUFrRSxLQUFDLFNBQVM7O3VDQUEzQyxLQUFDLFNBQVMsU0FBUywyQkFBTTs7O2lCQUMxRDtvQkFBd0UsS0FBQyxTQUFTOzt1Q0FBakQsS0FBQyxTQUFTLGdCQUFnQiwwQkFBSzs7O2lCQUNoRTtvQkFBeUUsS0FBQyxTQUFTOzt1Q0FBbEQsS0FBQyxTQUFTLGdCQUFnQiwyQkFBTTs7O2lCQUNqRTt1QkFBaUMsS0FBSyxLQUFLOztpQkFDM0M7dUJBQWlDLEtBQUssS0FBSzs7aUJBQzNDO3VCQUFpQyxLQUFDOztpQkFDbEM7dUJBQWlDLEtBQUssS0FBSzs7aUJBQzNDO3VCQUFpQyxLQUFLLEtBQUs7Ozs7NkJBRWhDLEtBQUM7OztZQUFaO2dCQUNZLFFBQVEsWUFBWSxRQUFROztnQkFBeEM7O1lBQ0EsU0FBUyxRQUFRLE1BQU0sSUFBSTtpQkFDZCxpQkFBQSxPQUFRLHdCQUFVOztnQkFBL0IsS0FBQzs7Z0JBQ0U7Ozs7O2dCQUlBOztpQkFDSDt1QkFBaUMsS0FBQzs7aUJBQ2xDO3VCQUFpQyxLQUFDOzs7Ozs7bUJBRTFDLHNCQUFTOztlQUFTLEtBQUMsUUFBUTs7O21CQUUzQixzQkFBUzs7ZUFBUyxLQUFDLE1BQU0sTUFBTSxRQUFRLFNBQVM7OzttQkFFaEQ7O1lBRU8sS0FBQyxTQUFTOzttQkFBYyxLQUFDLFNBQVM7O1lBQ2xDLEtBQUMsU0FBUzs7bUJBQWMsS0FBQyxTQUFTOztlQUVyQyxLQUFLLEtBQUssWUFBWSxLQUFDLE9BQU8sUUFBUSxzQkFBc0IsTUFBTTs7O21CQUV0RTs7OztZQUVPLEtBQUMsU0FBUzs7bUJBQWMsS0FBQyxTQUFTOztZQUNsQyxLQUFDLFNBQVM7O21CQUFjLEtBQUMsU0FBUzs7WUFFbEMsZUFBZSxLQUFDLE9BQU8sUUFBUTs7bUJBQzlCLEtBQUssS0FBSyxZQUFZLGFBQWEsTUFBTTs7OzttQkFFakQseUJBQVksTUFBSyxNQUFLOztRQUVsQixLQUFDLGlCQUFnQixLQUFLLEtBQUssS0FBSyxLQUFLLE1BQU07ZUFDM0MsS0FBQzs7O21CQUdMLHVCQUFVLE1BQUssTUFBSyxNQUFLOzs7O1FBRXJCLGVBQVUsT0FBSztRQUVmLFFBQVE7WUFFTCxPQUFPOztZQUNOLEtBQUMsT0FBTyxNQUFNLE9BQU87WUFDckIsS0FBQyxPQUFPLE1BQU0sT0FBTztZQUNyQixLQUFDLE9BQU87WUFDUixLQUFDLE9BQU87Ozs7WUFFUixLQUFDLE9BQU87WUFDUixLQUFDLE9BQU87O1FBRVosUUFBUSxTQUFTLEtBQUssS0FBSyxLQUFLO1FBQ2hDLFFBQVEsU0FBUyxLQUFLLEtBQUssS0FBSztRQUNoQyxLQUFDO2dCQUNELEtBQUMsT0FBTyxpQkFBUixLQUFDLE9BQU8sT0FBUTs7O21CQUdwQiwyQkFBYzs7UUFFVixLQUFDLE1BQU0sSUFBSSxJQUFJO1FBQ2YsS0FBQyxNQUFNLE1BQU0sWUFBWTtRQUN6QixLQUFDLE1BQU0sT0FBTyxJQUFJLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRTtRQUNoQyxLQUFDLE1BQU07UUFDUCxLQUFDLE1BQU0sT0FBTyxJQUFJO1FBQ2xCLEtBQUMsTUFBTSxLQUFLLElBQUk7ZUFDaEIsS0FBQzs7O21CQUVMLDRCQUFlLFFBQU87O2dCQUdYOztpQkFDSDtvQkFDb0IsV0FBYixLQUFDLE1BQU07O29CQUNOLEtBQUMsTUFBTSxHQUFHLEtBQUMsTUFBTTs7dUJBQ3JCLEtBQUMsTUFBTTs7aUJBQ1g7b0JBQ29CLFdBQWIsS0FBQyxNQUFNOztvQkFDTixLQUFDLE1BQU0sR0FBRyxLQUFDLE1BQU07O3VCQUNyQixLQUFDLE1BQU07Ozs7OzttQkFFbkI7O1lBRVUsS0FBQyxhQUFZLEtBQUM7Ozs7ZUFFcEIsS0FBQyxXQUFXLFdBQVcsS0FBQyxLQUFLLEtBQUMsV0FBVyxZQUFZOzs7bUJBRXpELHlCQUFZOztjQUVHLEtBQUM7O21CQUFWOztlQUNGLEtBQUssSUFBSSxFQUFFLEtBQUMsV0FBVyxXQUFXOzs7bUJBRXRDOztnQkFBYSxLQUFDLHFCQUFhLEtBQUMsV0FBVyxZQUFZLFFBQU0sS0FBSzs7O21CQUU5RDs7ZUFBVyxLQUFDLFdBQVcsWUFBWTs7O21CQUVuQzs7OztZQUVVLEtBQUM7Ozs7UUFFUCxhQUFhLEtBQUM7UUFDZCxLQUFDLFdBQVc7UUFDWixLQUFDLFdBQVcsWUFBWTtRQUt4QixRQUFRLFFBQVE7UUFFaEIsYUFBYSxLQUFDLE9BQU8sTUFBTTtRQUUzQixLQUFDLEVBQUU7UUFFSCxLQUFDLE1BQU0sU0FBUyxLQUFDLE9BQU8sTUFBTTtRQUU5QixLQUFDLE9BQU87UUFFUixLQUFDO1FBRUQsY0FBYyxLQUFDLEtBQUssTUFBTSxhQUFpQixLQUFDLE9BQU8sY0FBa0IsS0FBQyxPQUFPO1lBRzFFLEtBQUMsS0FBSyxNQUFNOztpQkFDVyxLQUFDLE9BQU87O2dCQUE5QixLQUFDLE9BQU87O1lBQ1IsS0FBQyxNQUFNO1lBQ1AsS0FBQyxPQUFPO1lBQ1IsS0FBQyxPQUFPO1lBQ1IsS0FBQyxTQUFTOztRQUVkLEtBQUMsS0FBSztRQUNOLEtBQUMsTUFBTTtRQUNQLEtBQUMsT0FBTztRQUNSLEtBQUMsT0FBTztRQUNSLEtBQUMsT0FBTztRQUNSLEtBQUMsTUFBTTtRQUNQLEtBQUMsT0FBTztRQUNSLEtBQUMsU0FBUztRQUNWLEtBQUMsU0FBUztRQUNWLEtBQUMsT0FBTztRQUNSLEtBQUMsT0FBTztRQUNSLEtBQUMsUUFBUTtRQUNULEtBQUMsUUFBUTtRQUNULEtBQUMsTUFBTTtRQUdQLFNBQVMsS0FBQyxPQUFPO1FBQ2pCLEtBQUMsT0FBTztRQUNSLEtBQUMsRUFBRTtZQUN3Qzs7WUFBM0MsS0FBQyxPQUFPLHdCQUF3Qjs7UUFHaEMsS0FBQyxFQUFFO1lBRWEsS0FBQyxFQUFFLFNBQVMsS0FBQzs7WUFBN0IsS0FBQzs7UUFFRCxLQUFDLE1BQU0sT0FBTyxRQUFRLE9BQU8sT0FBTztzQkFFNUIsWUFBZSxLQUFDLE9BQU8sTUFBTTs7bUJBQ2pDLEtBQUssS0FBSzs7OztXQTk0Q3JCOzs7ZUFnNUNNLElBQUk7QUFFVjs7SUFDRyxJQUFJIn0=
