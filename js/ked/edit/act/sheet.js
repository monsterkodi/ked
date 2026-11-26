var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, dbg: function (f,l,c,m,...a) { console.log(f + ':' + l + ':' + c + (m ? ' ' + m + '\n' : '\n') + a.map(function (a) { return _k_.noon(a) }).join(' '))}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, noon: function (obj) { 
    var pad = function (s, l) { while (s.length < l) { s += ' ' }; return s }; 
    var esc = function (k, arry) { var es, sp; if (0 <= k.indexOf('\n')) { sp = k.split('\n'); es = sp.map(function (s) { return esc(s,arry) }); es.unshift('...'); es.push('...'); return es.join('\n') } if (k === '' || k === '...' || _k_.in(k[0],[' ','#','|']) || _k_.in(k[k.length - 1],[' ','#','|'])) { k = '|' + k + '|' } else if (arry && /  /.test(k)) { k = '|' + k + '|' }; return k }; 
    var pretty = function (o, ind, seen) { var k, kl, l, v, mk = 4; if (Object.keys(o).length > 1) { for (k in o) { if (Object.hasOwn(o,k)) { kl = parseInt(Math.ceil((k.length + 2) / 4) * 4); mk = Math.max(mk,kl); if (mk > 32) { mk = 32; break } } } }; l = []; var keyValue = function (k, v) { var i, ks, s, vs; s = ind; k = esc(k,true); if (k.indexOf('  ') > 0 && k[0] !== '|') { k = '|'+k+'|' } else if (k[0] !== '|' && k[k.length - 1] === '|') { k = '|' + k } else if (k[0] === '|' && k[k.length - 1] !== '|') { k += '|' }; ks = pad(k,Math.max(mk,k.length + 2)); i = pad(ind + '    ',mk); s += ks; vs = toStr(v,i,false,seen); if (vs[0] === '\n') { while (s[s.length - 1] === ' ') { s = s.substr(0,s.length - 1) } }; s += vs; while (s[s.length - 1] === ' ') { s = s.substr(0,s.length - 1) }; return s }; for (k in o) { if (Object.hasOwn(o,k)) { l.push(keyValue(k,o[k])) } }; return l.join('\n') }; 
    var toStr = function (o, ind = '', arry = false, seen = []) { var s, t, v; if (!(o != null)) { if (o === null) { return 'null' }; if (o === undefined) { return 'undefined' }; return '<?>' }; switch (t = typeof(o)) { case 'string': {return esc(o,arry)}; case 'object': { if (_k_.in(o,seen)) { return '<v>' }; seen.push(o); if ((o.constructor != null ? o.constructor.name : undefined) === 'Array') { s = ind !== '' && arry && '.' || ''; if (o.length && ind !== '') { s += '\n' }; s += (function () { var result = []; var list = _k_.list(o); for (var li = 0; li < list.length; li++)  { v = list[li];result.push(ind + toStr(v,ind + '    ',true,seen))  } return result }).bind(this)().join('\n') } else if ((o.constructor != null ? o.constructor.name : undefined) === 'RegExp') { return o.source } else { s = (arry && '.\n') || ((ind !== '') && '\n' || ''); s += pretty(o,ind,seen) }; return s } default: return String(o) }; return '<???>' }; 
    return toStr(obj);
}}

var highlightKeys, historyKeys, novimCombos, novimMotions, novimOnPage, novimParts, novimToggleKeys, pageKeys

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post

import layout from "../../popo/layout.js"
import projector from "../../popo/projector.js"

import sue from "../tool/sue.js"
import belt from "../tool/belt.js"

import mode from "../mode.js"

historyKeys = ['cmd+z','ctrl+z','shift+cmd+z','cmd+y','ctrl+y']
pageKeys = historyKeys.concat(['up','down','left','right','alt+left','alt+right','pageup','pagedown','home','end','ctrl+h','ctrl+j'])
highlightKeys = ['alt+cmd+d','alt+ctrl+d']
novimCombos = ['ctrl+v','ctrl+o','ctrl+i']
novimMotions = ['h','j','k','l','left','right','up','down']
novimParts = ['count','operator','area','prefix','register','registerPending','macroPending','find','replace']
novimOnPage = ['move','undo','matchBracket','searchNext','searchPrev']
novimToggleKeys = ['alt+n','alt+z']
export default {
    feedSheetKey:function (key, event)
    {
        var done, highlighted, node, nv, result, _22_41_, _29_25_, _39_42_, _39_49_
    
        if ((this.sheetMulti != null) && this.sheetMulti.cursors !== this.s.cursors)
        {
            delete this.sheetMulti
        }
        if (key === 'esc' && this.sheetMulti)
        {
            this.recordMacroKey(key,event)
            var list = _k_.list(this.sheetMulti.nodes)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                node = list[_a_]
                node.state.finishNovimInsert()
            }
            return this.leaveSheetMulti()
        }
        if (_k_.in((((_29_25_=(event != null ? event.combo : undefined)) != null ? _29_25_ : key)),novimToggleKeys))
        {
            var list1 = _k_.list(this.sheetTextNodes())
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                node = list1[_b_]
                node.state.finishNovimInsert()
            }
            return this.feedKey(key,event)
        }
        if (nv = mode.get(this,'novim'))
        {
            result = this.feedSheetNovim(nv,key,event)
            if (result !== 'unhandled')
            {
                return result
            }
        }
        if (_k_.in(key,((this.sheetMulti ? historyKeys : pageKeys))))
        {
            return this.feedKey(key,event)
        }
        highlighted = !_k_.empty(((_39_42_=this.sheetActive()) != null ? (_39_49_=_39_42_.state) != null ? _39_49_.s.highlights : undefined : undefined))
        if (done = this.inSheetNode(function (st)
            {
                return st.feedKey(key,event)
            }))
        {
            this.recordMacroKey(key,event)
            if (_k_.in(key,highlightKeys))
            {
                this.spreadHighlights(highlighted)
            }
            return done.result
        }
        return this.feedKey(key,event)
    },
    sheetActive:function ()
    {
        var _48_31_, _48_40_, _48_54_
    
        return ((_48_40_=(this.sheetMulti != null ? this.sheetMulti.active : undefined)) != null ? _48_40_ : (this.sheetHome() != null ? this.sheetHome().node : undefined))
    },
    feedSheetNovim:function (nv, key, event)
    {
        var combo, done, feeding, handled, home, k, parts, prev, result, _52_58_, _54_29_
    
        if ((nv.exConfirms != null ? nv.exConfirms.nodes : undefined))
        {
            return this.feedSheetConfirm(nv,key,event)
        }
        combo = ((_54_29_=(event != null ? event.combo : undefined)) != null ? _54_29_ : key)
        if (!(_k_.in(combo,novimCombos)))
        {
            if (combo.includes('alt+') || combo.includes('ctrl+') || combo.includes('cmd+'))
            {
                return 'unhandled'
            }
        }
        if (!this.sheetMulti)
        {
            home = this.sheetHome()
            if (!(home != null) || (_k_.in(combo,novimMotions) && !this.novimPending(nv,home.node.state)))
            {
                return this.feedKey(key,event)
            }
        }
        parts = {}
        var list = _k_.list(novimParts)
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            k = list[_c_]
            parts[k] = nv[k]
        }
        prev = nv.state
        feeding = this.novimFeeding
        this.novimFeeding = true
        result = 'unhandled'
        try
        {
            done = this.inSheetNode((function (st)
            {
                var r
    
                var list1 = _k_.list(novimParts)
                for (var _d_ = 0; _d_ < list1.length; _d_++)
                {
                    k = list1[_d_]
                    nv[k] = parts[k]
                }
                nv.state = st
                try
                {
                    r = nv.handleKey(key,event)
                    if (r !== 'unhandled')
                    {
                        return result = r
                    }
                }
                finally
                {
                    return nv.state = prev
                }
            }).bind(this))
        }
        finally
        {
            this.novimFeeding = feeding
        }
        handled = (done != null) && result !== 'unhandled'
        if (handled)
        {
            this.recordMacroKey(key,event)
        }
        this.runNovimLater()
        return (handled ? 'handled' : 'unhandled')
    },
    novimInNode:function (nv, fn, quiet, node)
    {
        var active, feeding, prev, result
    
        active = (node != null ? node : this.sheetActive())
        if (!(active != null))
        {
            if (quiet)
            {
                return true
            }
            post.emit('novim.error','not in a text node')
            return false
        }
        prev = nv.state
        feeding = this.novimFeeding
        this.novimFeeding = true
        result = null
        try
        {
            this.inTextNode(active,(function (st)
            {
                nv.state = st
                try
                {
                    return result = fn()
                }
                finally
                {
                    return nv.state = prev
                }
            }).bind(this))
        }
        finally
        {
            this.novimFeeding = feeding
        }
        this.runNovimLater()
        return result
    },
    novimOverNodes:function (nv, fn)
    {
        var node, prev
    
        prev = nv.state
        try
        {
            var list = _k_.list(this.sheetReadingNodes())
            for (var _e_ = 0; _e_ < list.length; _e_++)
            {
                node = list[_e_]
                nv.state = node.state
                fn(node)
            }
        }
        finally
        {
            nv.state = prev
        }
        return this.compositeSheet(this.sheetActive())
    },
    feedSheetConfirm:function (nv, key, event)
    {
        var feeding, prev
    
        prev = nv.state
        feeding = this.novimFeeding
        this.novimFeeding = true
        try
        {
            this.inTextNode(nv.exConfirms.node,(function (st)
            {
                nv.state = st
                try
                {
                    return nv.handleKey(key,event)
                }
                finally
                {
                    return nv.state = prev
                }
            }).bind(this))
            this.sheetConfirmNext(nv,prev)
        }
        finally
        {
            this.novimFeeding = feeding
        }
        this.recordMacroKey(key,event)
        this.runNovimLater()
        return 'handled'
    },
    sheetConfirmNext:function (nv, prev)
    {
        var c
    
        while ((c = nv.exConfirms) && c.nextNode)
        {
            delete c.nextNode
            c.index += 1
            c.node = c.nodes[c.index]
            c.y1 = 0
            c.y2 = c.node.state.s.lines.length - 1
            c.y = 0
            c.fromX = 0
            this.inTextNode(c.node,(function (st)
            {
                nv.state = st
                try
                {
                    nv.advanceSubstituteConfirm()
                    if (c.all && nv.exConfirms)
                    {
                        return nv.acceptAllSubstitutions()
                    }
                }
                finally
                {
                    return nv.state = prev
                }
            }).bind(this))
        }
    },
    novimInNodes:function (nv, fn)
    {
        var active, befores, feeding, node, nodes, prev, selected
    
        nodes = this.sheetReadingNodes()
        if (_k_.empty(nodes))
        {
            post.emit('novim.error','not in a text node')
            return false
        }
        active = this.sheetActive()
        befores = nodes.map(function (node)
        {
            return node.state.s
        })
        prev = nv.state
        feeding = this.novimFeeding
        ;(active != null) ? active.state.pushJump() : this.pushJump()
        this.novimFeeding = true
        this.novim.jumps.keep += 1
        this.begin()
        try
        {
            var list = _k_.list(nodes)
            for (var _f_ = 0; _f_ < list.length; _f_++)
            {
                node = list[_f_]
                this.syncSheetModes(node.state)
                nv.state = node.state
                fn()
            }
        }
        finally
        {
            nv.state = prev
            this.novimFeeding = feeding
            this.novim.jumps.keep -= 1
        }
        selected = nodes.filter(function (node)
        {
            return !_k_.empty(node.state.s.selections)
        })
        if (!_k_.empty(selected))
        {
            active = selected[0]
            if (selected.length > 1 || active.state.s.cursors.length > 1)
            {
                this.sheetMulti = {active:active,nodes:selected}
            }
        }
        active = (active != null ? active : nodes[0])
        this.commitSheetNodes(active,nodes,befores)
        this.end()
        this.runNovimLater()
        return true
    },
    runNovimLater:function ()
    {
        var job, jobs, _224_45_
    
        if (this.novimFeeding || !(this.novimAfter != null))
        {
            return
        }
        jobs = this.novimAfter
        delete this.novimAfter
        var list = _k_.list(jobs)
        for (var _10_ = 0; _10_ < list.length; _10_++)
        {
            job = list[_10_]
            job()
        }
    },
    novimLater:function (fn)
    {
        var _234_20_
    
        if (!this.novimFeeding)
        {
            return false
        }
        this.novimAfter = ((_234_20_=this.novimAfter) != null ? _234_20_ : [])
        this.novimAfter.push(fn)
        return true
    },
    novimPending:function (nv, st)
    {
        var k
    
        if (st.novim.visual)
        {
            return true
        }
        var list = _k_.list(novimParts)
        for (var _11_ = 0; _11_ < list.length; _11_++)
        {
            k = list[_11_]
            if (k === 'count')
            {
                continue
            }
            if (nv[k])
            {
                return true
            }
        }
        return false
    },
    novimFromNode:function (action)
    {
        if (action !== 'stop')
        {
            this.finishNovimInsert()
        }
        switch (action)
        {
            case 'start':
                return this.startMode('novim')
    
            case 'stop':
                return this.stopMode('novim')
    
            case 'toggle':
                return this.toggleMode('novim')
    
        }
    
    },
    sheetJump:function (x, y, name)
    {
        var node
    
        node = null
        if ((name != null))
        {
            node = this.sheetTextNodes().find(function (n)
            {
                return n.state.name === name
            })
            if (!(node != null))
            {
                return false
            }
        }
        if (this.novimLater((function ()
            {
                return this.sheetJump(x,y,name)
            }).bind(this)))
        {
            return true
        }
        this.sheetClear()
        if ((node != null))
        {
            this.inTextNode(node,function (st)
            {
                return st.setCursors([[x,y]])
            })
        }
        else
        {
            this.setMainCursor(x,y)
            this.compositeSheet(null)
        }
        return true
    },
    pruneSheetJumps:function ()
    {
        var live
    
        live = new Set(this.sheetTextNodes().map(function (node)
        {
            return node.state.name
        }))
        this.novim.jumps.retain(function (e)
        {
            var _279_47_
    
            return !(e.node != null) || live.has(e.node)
        })
        return this.novim.changes.retain(function (e)
        {
            return !(e[2] != null) || live.has(e[2])
        })
    },
    sheetReadingNodes:function ()
    {
        return this.sheetTextNodes().sort(function (a, b)
        {
            var ra, rb
    
            ra = a.rect.abs
            rb = b.rect.abs
            return (ra.y - rb.y) || (ra.x - rb.x)
        })
    },
    sheetSearchHighlight:function (text)
    {
        var node, nodes
    
        if (this.novimLater((function ()
            {
                return this.sheetSearchHighlight(text)
            }).bind(this)))
        {
            return
        }
        nodes = this.sheetTextNodes()
        if (_k_.empty(text))
        {
            nodes = nodes.filter(function (node)
            {
                return !_k_.empty(node.state.s.highlights)
            })
            if (_k_.empty(nodes))
            {
                return
            }
        }
        var list = _k_.list(nodes)
        for (var _12_ = 0; _12_ < list.length; _12_++)
        {
            node = list[_12_]
            _k_.empty(text) ? node.state.clearHighlights() : node.state.highlightText(text)
        }
        return this.compositeSheet(this.sheetActive())
    },
    sheetSearchMatches:function (nodes)
    {
        var i, matches, node, span
    
        matches = []
        var list = _k_.list(nodes)
        for (i = 0; i < list.length; i++)
        {
            node = list[i]
            var list1 = _k_.list(node.state.s.highlights)
            for (var _14_ = 0; _14_ < list1.length; _14_++)
            {
                span = list1[_14_]
                matches.push({i:i,node:node,x:span[0],y:span[1]})
            }
        }
        return matches
    },
    sheetSearchSpot:function (nodes)
    {
        var before, cell, home, node, pos, r, _317_27_
    
        if (home = this.sheetHome())
        {
            pos = ((_317_27_=home.pos) != null ? _317_27_ : home.node.state.mainCursor())
            return {i:nodes.indexOf(home.node),node:home.node,x:pos[0],y:pos[1]}
        }
        cell = this.mainCursor()
        before = 0
        var list = _k_.list(nodes)
        for (var _15_ = 0; _15_ < list.length; _15_++)
        {
            node = list[_15_]
            r = node.rect.abs
            if (r.y < cell[1] || (r.y === cell[1] && r.x <= cell[0]))
            {
                before += 1
            }
        }
        return {i:before - 0.5,x:0,y:0}
    },
    sheetSearchAt:function (match, spot)
    {
        return match.node === spot.node && match.x === spot.x && match.y === spot.y
    },
    sheetSearchStep:function (matches, spot, forward)
    {
        var c, m, target
    
        target = null
        var list = _k_.list(matches)
        for (var _16_ = 0; _16_ < list.length; _16_++)
        {
            m = list[_16_]
            c = (m.i - spot.i) || (m.y - spot.y) || (m.x - spot.x)
            if (forward && c > 0)
            {
                return m
            }
            if (!forward && c < 0)
            {
                target = m
            }
        }
        return target
    },
    sheetSearchNext:function (count, text, forward)
    {
        var matches, nodes, spot
    
        if (this.novimLater((function ()
            {
                return this.sheetSearchNext(count,text,forward)
            }).bind(this)))
        {
            return
        }
        nodes = this.sheetReadingNodes()
        matches = this.sheetSearchMatches(nodes)
        if (_k_.empty((matches)) && !_k_.empty((text)))
        {
            this.sheetSearchHighlight(text)
            matches = this.sheetSearchMatches(nodes)
        }
        if (_k_.empty(matches))
        {
            return
        }
        spot = this.sheetSearchSpot(nodes)
        return this.sheetSearchGo(this.sheetSearchCount(matches,spot,count,forward),spot)
    },
    sheetSearchCount:function (matches, spot, count, forward)
    {
        var from, i, t, target, _368_55_
    
        target = null
        from = spot
        for (i = 0; i < _k_.max(1,(count != null ? count : 1)); i++)
        {
            t = ((_368_55_=this.sheetSearchStep(matches,from,forward)) != null ? _368_55_ : this.searchWrapTarget(matches,forward))
            if (!t)
            {
                break
            }
            target = from = t
        }
        return target
    },
    sheetSearchWord:function (st, text, count, forward)
    {
        var node, nodes, rng, spot
    
        if (this.novimLater((function ()
            {
                return this.sheetSearchWord(st,text,count,forward)
            }).bind(this)))
        {
            return
        }
        nodes = this.sheetReadingNodes()
        var list = _k_.list(nodes)
        for (var _17_ = 0; _17_ < list.length; _17_++)
        {
            node = list[_17_]
            node.state.setHighlights(node.state.wordSpansForText(text))
        }
        this.compositeSheet(this.sheetActive())
        node = nodes.find(function (n)
        {
            return n.state === st
        })
        rng = belt.rangeOfClosestWordToPos(st.s.lines,st.mainCursor())
        if (!(node != null) || !rng)
        {
            return
        }
        spot = {i:nodes.indexOf(node),node:node,x:rng[0],y:rng[1],origin:st.mainCursor()}
        return this.sheetSearchGo(this.sheetSearchCount(this.sheetSearchMatches(nodes),spot,count,forward),spot)
    },
    sheetSearchCommit:function (forward)
    {
        var matches, nodes, spot, target, _405_56_
    
        nodes = this.sheetReadingNodes()
        matches = this.sheetSearchMatches(nodes)
        if (_k_.empty(matches))
        {
            return
        }
        spot = this.sheetSearchSpot(nodes)
        if (matches.find((function (m)
            {
                return this.sheetSearchAt(m,spot)
            }).bind(this)))
        {
            return
        }
        target = ((_405_56_=this.sheetSearchStep(matches,spot,forward)) != null ? _405_56_ : ((forward ? matches[0] : matches.slice(-1)[0])))
        return this.sheetSearchGo(target,spot)
    },
    sheetSearchGo:function (target, spot)
    {
        var origin, _413_29_, _417_20_
    
        if (!(target != null))
        {
            return
        }
        origin = ((_413_29_=spot.origin) != null ? _413_29_ : [spot.x,spot.y])
        if (target.node === spot.node && target.x === origin[0] && target.y === origin[1])
        {
            return
        }
        ;(spot.node != null) ? spot.node.state.pushJump(origin) : this.pushJump()
        return this.inTextNode(target.node,function (st)
        {
            return st.setCursors([[target.x,target.y]])
        })
    },
    sheetSearchPosition:function ()
    {
        var k, m, matches, nodes, spot
    
        nodes = this.sheetReadingNodes()
        matches = this.sheetSearchMatches(nodes)
        if (_k_.empty(matches))
        {
            return
        }
        spot = this.sheetSearchSpot(nodes)
        var list = _k_.list(matches)
        for (k = 0; k < list.length; k++)
        {
            m = list[k]
            if (this.sheetSearchAt(m,spot))
            {
                return [k + 1,matches.length]
            }
        }
        return [0,matches.length]
    },
    shareSheetNovim:function (st)
    {
        var k
    
        if (st.novim.page === this)
        {
            return
        }
        var list = ['register','jumps','changes','macroReplaying','macroLastRegister','macroSkipKey']
        for (var _19_ = 0; _19_ < list.length; _19_++)
        {
            k = list[_19_]
            this.sharePart(st.novim,this.novim,k)
        }
        Object.defineProperty(st.novim,'page',{value:this,configurable:true})
        return Object.defineProperty(st,'macroRecording',{get:((function ()
        {
            return this.macroRecording
        }).bind(this)),configurable:true})
    },
    sharePart:function (obj, src, k)
    {
        return Object.defineProperty(obj,k,{get:function ()
        {
            return src[k]
        },set:function (v)
        {
            return src[k] = v
        },configurable:true,enumerable:true})
    },
    sheetNovim:function (cmd)
    {
        var pos
    
        if (_k_.in(cmd.operator,novimOnPage))
        {
            return false
        }
        switch (cmd.operator)
        {
            case 'openLine':
                pos = this.sheetPosInDirection(this.mainCursor(),((cmd.after ? 'down' : 'up')))
                this.setMainCursor(pos[0],pos[1])
                this.startNovimInsert({kind:'insert'})
                break
            case 'insertAtIndent':
                this.startNovimInsert({kind:'insert'})
                break
        }
    
        return true
    },
    leaveSheetMulti:function ()
    {
        var active, node
    
        active = this.sheetMulti.active
        var list = _k_.list(this.sheetMulti.nodes)
        for (var _1a_ = 0; _1a_ < list.length; _1a_++)
        {
            node = list[_1a_]
            if (node.state.hasCursorsHighlightsOrSelections())
            {
                node.state.clearCursorsHighlightsAndSelections()
            }
        }
        delete this.sheetMulti
        this.commitSheetNodes(active,[active],[active.state.s])
        return 'handled'
    },
    spreadHighlights:function (highlighted)
    {
        var active, all, ast, nodes, span, text, walk
    
        active = this.sheetActive()
        if (!(active != null))
        {
            return
        }
        ast = active.state
        span = ast.s.highlights[0]
        text = ((span != null) ? kseg.str(ast.s.lines[span[1]].slice(span[0],span[2])) : null)
        all = highlighted && !_k_.empty(ast.s.selections)
        nodes = [active]
        walk = (function (node)
        {
            var child, st, _493_25_, _500_39_
    
            if ((node.state != null) && node !== active)
            {
                st = node.state
                ;(text != null) ? st.highlightText(text) : st.clearHighlights()
                if (all && !_k_.empty(st.s.highlights))
                {
                    st.setCursors([belt.endOfSpan(st.s.highlights[0])])
                    st.selectAllHighlights()
                    nodes.push(node)
                }
            }
            var list = ((_500_39_=node.children) != null ? _500_39_ : [])
            for (var _1b_ = 0; _1b_ < list.length; _1b_++)
            {
                child = list[_1b_]
                walk(child)
            }
        }).bind(this)
        walk(this.rectree)
        if (all)
        {
            this.sheetMulti = {active:active,nodes:nodes}
        }
        return this.commitSheetNodes(active,nodes,nodes.map(function (n)
        {
            return n.state.s
        }))
    },
    sheetHome:function ()
    {
        var m, _513_73_
    
        if (m = this.sheetMirror)
        {
            if (m.cursors === this.s.cursors && (layout.pathOf(this.rectree,m.node) != null))
            {
                return {node:m.node}
            }
        }
        return this.sheetNodeAt(this.mainCursor())
    },
    sheetNodeAt:function (cell)
    {
        var cells, left, node, pos, _524_21_, _525_56_, _528_21_, _528_37_, _528_40_
    
        _k_.dbg("kode/ked/edit/act/sheet.kode", 519, 8, "cell", cell)
        cells = this.sheetSize()
        _k_.dbg("kode/ked/edit/act/sheet.kode", 521, 8, "cells", cells)
        node = layout.nodeForPos(cells,this.rectree,cell)
        if (((node != null ? node.text : undefined) != null))
        {
            return {node:node,pos:(((_525_56_=projector.posAt(node,cell)) != null ? _525_56_ : projector.endOf(node)))}
        }
        left = layout.nodeForPos(cells,this.rectree,[cell[0] - 1,cell[1]])
        if (((left != null ? left.text : undefined) != null) && ((left.state != null ? left.state.s : undefined) != null))
        {
            _k_.dbg("kode/ked/edit/act/sheet.kode", 529, 12, "left", left)
            pos = projector.posAt(left,[cell[0] - 1,cell[1]])
            if ((typeof pos === "function" ? pos(pos[0] + 1 === left.state.s.lines[pos[1]].length) : undefined))
            {
                return {node:left,pos:[pos[0] + 1,pos[1]]}
            }
        }
        return null
    },
    sheetMouse:function (type, pos, event)
    {
        var count, d, hit, to, _546_36_, _550_83_, _556_32_
    
        if (event.cmd || event.ctrl)
        {
            return false
        }
        hit = this.sheetNodeAt(pos)
        switch (type)
        {
            case 'press':
                count = ((_546_36_=event.count) != null ? _546_36_ : 1)
                if (count === 1 && event.alt && (hit != null))
                {
                    return this.sheetAddCursor(hit)
                }
                if (count === 1 && event.shift && (hit != null) && hit.node === (this.sheetHome() != null ? this.sheetHome().node : undefined) && !this.sheetMulti)
                {
                    this.inSheetNode(function (st)
                    {
                        return st.setMainCursorAndSelect(hit.pos[0],hit.pos[1])
                    })
                    return true
                }
                this.sheetClear()
                if (!(hit != null ? (_556_32_=hit.node) != null ? _556_32_.s : undefined : undefined))
                {
                    this.setMainCursor(pos[0],pos[1])
                    this.compositeSheet(null)
                    return true
                }
                this.inTextNode(hit.node,function (st)
                {
                    st.setCursors([hit.pos])
                    if (count === 2)
                    {
                        st.selectWord(hit.pos[0],hit.pos[1])
                        return st.highlightSelection()
                    }
                    else if (count > 2)
                    {
                        return st.selectLine(hit.pos[1])
                    }
                })
                if (count === 1)
                {
                    this.sheetDrag = {node:hit.node,pos:hit.pos}
                }
                break
            case 'drag':
                if (d = this.sheetDrag)
                {
                    if (to = projector.posAt(d.node,pos))
                    {
                        this.inTextNode(d.node,function (st)
                        {
                            return st.select(d.pos,to)
                        })
                    }
                }
                break
            case 'release':
                delete this.sheetDrag
                break
        }
    
        return true
    },
    sheetClear:function ()
    {
        var node, st
    
        delete this.sheetMulti
        var list = _k_.list(this.sheetTextNodes())
        for (var _1c_ = 0; _1c_ < list.length; _1c_++)
        {
            node = list[_1c_]
            st = node.state
            if (st.hasCursorsHighlightsOrSelections())
            {
                st.clearCursors()
                st.clearHighlights()
                st.deselect()
            }
        }
    },
    sheetAddCursor:function (hit)
    {
        var active, befores, home, joins, nodes, _603_59_
    
        active = this.sheetActive()
        if (this.sheetMulti)
        {
            nodes = this.sheetMulti.nodes.slice()
        }
        else if ((active != null))
        {
            home = this.sheetHome()
            if (((home != null ? home.pos : undefined) != null))
            {
                active.state.setCursors([home.pos])
            }
            nodes = [active]
        }
        else
        {
            nodes = []
        }
        joins = !(_k_.in(hit.node,nodes))
        if (joins)
        {
            nodes.push(hit.node)
        }
        befores = nodes.map(function (node)
        {
            return node.state.s
        })
        if (joins)
        {
            hit.node.state.setCursors([hit.pos])
        }
        else
        {
            hit.node.state.addCursor(hit.pos[0],hit.pos[1])
        }
        if ((active != null))
        {
            this.sheetMulti = {active:hit.node,nodes:nodes}
        }
        this.commitSheetNodes(hit.node,nodes,befores)
        return true
    },
    inTextNode:function (node, fn)
    {
        var before, _626_28_, _626_31_
    
        if (!((node != null ? (_626_28_=node.state) != null ? _626_28_.s : undefined : undefined) != null))
        {
            return
        }
        _k_.dbg("kode/ked/edit/act/sheet.kode", 627, 8, "node", node)
        before = node.state.s
        this.syncSheetModes(node.state)
        fn(node.state)
        return this.commitSheetNodes(node,[node],[before])
    },
    syncSheetModes:function (st)
    {
        var key, live, name
    
        st.sheetPage = this
        st.allowedModes = this.allowedModes
        this.shareSheetNovim(st)
        var list = ['brckts','unype']
        for (var _1d_ = 0; _1d_ < list.length; _1d_++)
        {
            name = list[_1d_]
            if (!(mode.modes[name] != null))
            {
                continue
            }
            if (mode.isActive(this,name) && !mode.isActive(st,name))
            {
                mode.start(st,name)
            }
            else if (mode.isActive(st,name) && !mode.isActive(this,name))
            {
                mode.stop(st,name)
            }
        }
        live = new Set(this.sheetTextNodes().map(function (node)
        {
            return node.state.name
        }))
        var list1 = _k_.list(Object.keys(mode.active))
        for (var _1e_ = 0; _1e_ < list1.length; _1e_++)
        {
            key = list1[_1e_]
            if (key.startsWith('popo_node') && !live.has(key))
            {
                delete mode.active[key]
            }
        }
    },
    sheetResetViews:function (nodes)
    {
        var node, reset, st
    
        reset = false
        var list = (nodes != null ? nodes : this.sheetTextNodes())
        for (var _1f_ = 0; _1f_ < list.length; _1f_++)
        {
            node = list[_1f_]
            st = node.state
            if (!(st != null))
            {
                continue
            }
            if (st.s.view[1] !== 0 || st.s.scrollOffset !== 0)
            {
                st.setView([0,0],0)
                reset = true
            }
        }
        return reset
    },
    sheetCursorsSet:function ()
    {
        var _667_25_
    
        if ((this.sheetHome() != null))
        {
            return
        }
        if (!this.sheetResetViews())
        {
            return
        }
        return this.renderSheet(this.rectree,this.sheetSize(),null,{history:false,silent:true})
    },
    inSheetNode:function (fn)
    {
        var active, befores, home, node, nodes, r, result, _674_25_, _681_31_, _681_38_, _684_58_
    
        if (!(this.rectree != null))
        {
            return
        }
        if (this.sheetMulti)
        {
            active = this.sheetMulti.active
            nodes = this.sheetMulti.nodes
        }
        else
        {
            home = this.sheetHome()
            if (!((home != null ? (_681_31_=home.node) != null ? _681_31_.state : undefined : undefined) != null))
            {
                return
            }
            active = home.node
            nodes = [active]
            if ((home.pos != null))
            {
                active.state.setCursors([home.pos])
            }
        }
        befores = nodes.map(function (node)
        {
            return node.state.s
        })
        result = null
        var list = _k_.list(nodes)
        for (var _20_ = 0; _20_ < list.length; _20_++)
        {
            node = list[_20_]
            this.syncSheetModes(node.state)
            r = fn(node.state)
            if (node === active)
            {
                result = r
            }
        }
        this.commitSheetNodes(active,nodes,befores)
        return {result:result}
    },
    commitSheetNodes:function (active, nodes, befores)
    {
        var b, cells, changed, dirty, i, mc, node, rect, resized, st, y
    
        changed = false
        resized = false
        var list = _k_.list(nodes)
        for (i = 0; i < list.length; i++)
        {
            node = list[i]
            if (node.state.s.lines !== befores[i].lines)
            {
                changed = true
                if (this.fitTextNode(node,befores[i]))
                {
                    resized = true
                }
            }
        }
        if (this.sheetMulti)
        {
            if (nodes.length === 1 && active.state.s.cursors.length === 1)
            {
                delete this.sheetMulti
            }
        }
        else if (active.state.s.cursors.length > 1)
        {
            this.sheetMulti = {active:active,nodes:[active]}
        }
        cells = this.sheetSize()
        if (changed)
        {
            layout.regionize(cells,this.rectree)
            projector.attach(this.rectree)
        }
        dirty = []
        var list1 = _k_.list(nodes)
        for (i = 0; i < list1.length; i++)
        {
            node = list1[i]
            st = node.state
            b = befores[i]
            if (st.s.lines !== b.lines || st.s.view !== b.view || st.s.scrollOffset !== b.scrollOffset)
            {
                rect = node.rect.abs
                for (y = rect.y; y < rect.y + rect.h; y++)
                {
                    dirty.push(y)
                }
            }
        }
        if (!_k_.empty(dirty))
        {
            mc = projector.cellOf(active,active.state.mainCursor())
            this.renderSheet(this.rectree,cells,mc,{history:changed,dirty:((resized ? null : dirty))})
        }
        else
        {
            this.compositeSheet(active)
        }
        this.sheetMirror = {node:active,cursors:this.s.cursors}
        if (this.sheetMulti)
        {
            return this.sheetMulti.cursors = this.s.cursors
        }
    },
    compositeSheet:function (active)
    {
        var cell, cursors, main
    
        if (this.sheetMulti)
        {
            ;[cursors,main] = this.sheetCursors()
            main = _k_.max(0,belt.indexOfPosInPositions(main,cursors))
        }
        else if ((active != null) && (cell = projector.cellOf(active,active.state.mainCursor())))
        {
            cursors = [this.sheetPosForCell(cell)]
            main = 0
        }
        if (!_k_.empty(cursors))
        {
            this.s = this.s.set('cursors',cursors)
            this.s = this.s.set('main',main)
        }
        this.s = this.s.set('selections',this.sheetSelections())
        this.s = this.s.set('highlights',this.sheetHighlights())
        this.s = this.s.set('rectree',layout.plainNode(this.rectree))
        this.swapState()
        this.adjustViewForMainCursor()
        mode.cursorsSet(this)
        return this.emit('cursorsSet')
    },
    fitTextNode:function (node, before)
    {
        var scale, st, w, _769_64_, _769_80_
    
        st = node.state
        if (before.lines.length !== 1 || st.s.lines.length !== 1)
        {
            return false
        }
        scale = projector.scaleOf(node)
        if (_k_.isNum(node.w) && parseInt(node.h) === scale && !(node.r != null) && !(node.b != null))
        {
            if (node.w === (kseg.width(before.lines[0]) + 1) * scale)
            {
                w = (kseg.width(st.s.lines[0]) + 1) * scale
                if (w === node.w)
                {
                    return false
                }
                node.w = w
                return true
            }
        }
        return false
    },
    sheetRangesOf:function (node, pieces)
    {
        var cell, li, lines, out, prev, px, py, x, x1, x2
    
        out = []
        lines = node.state.s.lines
        var list = _k_.list(pieces)
        for (var _23_ = 0; _23_ < list.length; _23_++)
        {
            x1 = list[_23_][0]
            li = list[_23_][1]
            x2 = list[_23_][2]
            for (x = x1; x < _k_.min(x2,lines[li].length); x++)
            {
                if (!(cell = projector.cellOf(node,[x,li])))
                {
                    continue
                }
                ;[px,py] = this.sheetPosForCell(cell)
                prev = out.slice(-1)[0]
                if ((prev != null) && prev[1] === py && prev[2] === px)
                {
                    prev[2] = px + 1
                }
                else
                {
                    out.push([px,py,px + 1,py])
                }
            }
        }
        return out
    },
    sheetTextNodes:function ()
    {
        var out, walk, _802_33_
    
        out = []
        walk = function (node)
        {
            var child, _799_39_, _800_39_
    
            if ((node.state != null))
            {
                out.push(node)
            }
            var list = ((_800_39_=node.children) != null ? _800_39_ : [])
            for (var _24_ = 0; _24_ < list.length; _24_++)
            {
                child = list[_24_]
                walk(child)
            }
        }
        if ((this.rectree != null))
        {
            walk(this.rectree)
        }
        return out
    },
    sheetSelections:function ()
    {
        var node, out, pieces, st
    
        out = []
        var list = _k_.list(this.sheetTextNodes())
        for (var _25_ = 0; _25_ < list.length; _25_++)
        {
            node = list[_25_]
            st = node.state
            if (_k_.empty(st.s.selections))
            {
                continue
            }
            pieces = belt.splitLineRanges(st.s.lines,st.s.selections,false).map(function (r)
            {
                return [r[0],r[1],r[2]]
            })
            out = out.concat(this.sheetRangesOf(node,pieces))
        }
        return out
    },
    sheetHighlights:function ()
    {
        var node, out, rng
    
        out = []
        var list = _k_.list(this.sheetTextNodes())
        for (var _26_ = 0; _26_ < list.length; _26_++)
        {
            node = list[_26_]
            if (_k_.empty(node.state.s.highlights))
            {
                continue
            }
            var list1 = _k_.list(this.sheetRangesOf(node,node.state.s.highlights))
            for (var _27_ = 0; _27_ < list1.length; _27_++)
            {
                rng = list1[_27_]
                out.push([rng[0],rng[1],rng[2]])
            }
        }
        return out
    },
    sheetCursors:function ()
    {
        var c, cell, cursors, i, main, node, pos, st
    
        cursors = []
        main = null
        var list = _k_.list(this.sheetMulti.nodes)
        for (var _28_ = 0; _28_ < list.length; _28_++)
        {
            node = list[_28_]
            st = node.state
            var list1 = _k_.list(st.s.cursors)
            for (i = 0; i < list1.length; i++)
            {
                c = list1[i]
                if (!(cell = projector.cellOf(node,c)))
                {
                    continue
                }
                pos = this.sheetPosForCell(cell)
                cursors.push(pos)
                if (node === this.sheetMulti.active && i === st.s.main)
                {
                    main = pos
                }
            }
        }
        return [belt.normalizePositions(cursors,this.s.lines.length - 1),main]
    },
    insertIntoSheet:function (text)
    {
        var cell, cells, node, _854_82_
    
        if (this.inSheetNode(function (st)
            {
                return st.insert(text)
            }))
        {
            return true
        }
        cells = this.sheetSize()
        cell = this.mainCursor()
        node = layout.addTextNode(cells,this.rectree,cell,text)
        if (!(node != null))
        {
            return false
        }
        layout.regionize(cells,this.rectree)
        projector.attach(this.rectree)
        this.renderSheet(this.rectree,cells,(((_854_82_=projector.cellOf(node,projector.endOf(node))) != null ? _854_82_ : cell)))
        return true
    },
    sheetSize:function ()
    {
        return {cols:this.cells.cols,rows:this.cells.rows}
    },
    sheetCellsForLine:function (y)
    {
        return sue.cellPositionsForLine(this.s.lines,y,this.scaleRunsForLine(y))
    },
    sheetPosInDirection:function (pos, dir, count = 1)
    {
        var cx, cy, i, node, nx, ny, row, s, top, x, y
    
        ;[cx,cy] = pos
        for (i = 0; i < count; i++)
        {
            switch (dir)
            {
                case 'left':
                    [cx,cy] = this.sheetPosForCell([_k_.max(0,cx - 1),cy])
                    break
                case 'right':
                    [x,y] = this.sheetPosForCell([cx,cy])
                    ;[nx,ny] = [x + 1,y]
                    if (this.sheetSnapCell([nx,ny])[0] <= cx)
                    {
                        node = layout.nodeForPos(this.sheetSize(),this.rectree,[cx,ny])
                        if (layout.scaleOf((node != null ? node : {})) > 1)
                        {
                            nx = node.rect.abs.x + node.rect.abs.w
                        }
                    }
                    cx = _k_.min(nx,this.sheetSize().cols)
                    cy = ny
                    break
                case 'up':
                case 'down':
                    [top,s] = this.sheetBandAt(cx,cy)
                    row = (dir === 'up' ? top - 1 : top + s)
                    row = _k_.clamp(0,this.s.lines.length - 1,row)
                    ;[top,s] = this.sheetBandAt(cx,row)
                    cy = top + s - 1
                    break
            }
    
        }
        return this.sheetPosForCell([cx,cy])
    },
    sheetBandAt:function (cx, cy)
    {
        var node, rect, scale
    
        node = layout.nodeForPos(this.sheetSize(),this.rectree,[cx,cy])
        scale = layout.scaleOf((node != null ? node : {}))
        if (scale <= 1)
        {
            return [cy,1]
        }
        rect = node.rect.abs
        return [rect.y + Math.floor((cy - rect.y) / scale) * scale,scale]
    },
    sheetSnapCell:function (cell)
    {
        var cx, cy, node, rect, scale
    
        ;[cx,cy] = cell
        node = layout.nodeForPos(this.sheetSize(),this.rectree,[cx,cy])
        scale = layout.scaleOf((node != null ? node : {}))
        if (scale <= 1)
        {
            return cell
        }
        rect = node.rect.abs
        return [rect.x + Math.floor((cx - rect.x) / scale) * scale,rect.y + Math.floor((cy - rect.y) / scale) * scale + scale - 1]
    },
    sheetPosForCell:function (cell)
    {
        var below, cells, cx, cy, run, y
    
        ;[cx,cy] = this.sheetSnapCell(cell)
        below = _k_.min(this.s.lines.length,cy + 7)
        for (y = cy + 1; y < below; y++)
        {
            var list = _k_.list(this.scaleRunsForLine(y))
            for (var _2a_ = 0; _2a_ < list.length; _2a_++)
            {
                run = list[_2a_]
                if (y - cy >= run[2])
                {
                    continue
                }
                cells = this.sheetCellsForLine(y)
                if ((cells[run[0]] <= cx && cx < cells[run[1]]))
                {
                    return this.sheetPosOnLine(cx,y,cells)
                }
            }
        }
        return this.sheetPosOnLine(cx,cy,this.sheetCellsForLine(cy))
    },
    sheetPosOnLine:function (cx, y, cells)
    {
        var gi, lastIndex
    
        lastIndex = cells.length - 1
        if (cx >= cells[lastIndex])
        {
            return [lastIndex + cx - cells[lastIndex],y]
        }
        for (gi = 0; gi < lastIndex; gi++)
        {
            if (cx < cells[gi + 1])
            {
                return [gi,y]
            }
        }
        return [lastIndex,y]
    },
    sheetNodeAtCursor:function ()
    {
        var _951_25_
    
        if (!(this.rectree != null))
        {
            return
        }
        return layout.nodeForPos(this.sheetSize(),this.rectree,this.mainCursor())
    },
    scaleSheetNode:function (delta)
    {
        var cell, cells, mc, node, old, pos, rect, scale, _957_25_, _965_27_, _972_41_
    
        if (!(this.rectree != null))
        {
            return
        }
        cells = this.sheetSize()
        layout.absolutize(cells,this.rectree)
        cell = this.mainCursor()
        node = layout.topmostIn(this.rectree,cell)
        if (!((node != null ? node.text : undefined) != null))
        {
            return
        }
        old = layout.scaleOf(node)
        scale = (delta === 0 ? 1 : _k_.clamp(1,7,old + delta))
        if (scale === old)
        {
            return
        }
        pos = ((_972_41_=projector.posAt(node,cell)) != null ? _972_41_ : projector.endOf(node))
        if (scale > 1)
        {
            node.scale = scale
        }
        else
        {
            delete node.scale
        }
        if (this.sheetCellsValue(node.w))
        {
            node.w = _k_.max(1,Math.floor(parseInt(node.w) / old)) * scale
        }
        if (this.sheetCellsValue(node.h))
        {
            node.h = _k_.max(1,Math.floor(parseInt(node.h) / old)) * scale
        }
        layout.regionize(cells,this.rectree)
        projector.attach(this.rectree)
        this.sheetResetViews([node])
        rect = node.rect.abs
        mc = projector.cellOf(node,pos)
        mc = (mc != null ? mc : [_k_.clamp(rect.x,_k_.max(rect.x,rect.x + rect.w - 1),cell[0]),_k_.clamp(rect.y,_k_.max(rect.y,rect.y + rect.h - 1),cell[1])])
        this.renderSheet(this.rectree,cells,mc)
        return node
    },
    sheetCellsValue:function (value)
    {
        var pct
    
        if (!(value != null))
        {
            return false
        }
        pct = _k_.isStr(value) && value.endsWith('%')
        return !pct
    },
    deleteSheetNode:function (node)
    {
        var cell, cells, _1005_25_, _1011_49_
    
        if (!(this.rectree != null))
        {
            return
        }
        cells = this.sheetSize()
        cell = this.mainCursor()
        node = (node != null ? node : layout.nodeForPos(cells,this.rectree,cell))
        if (!(layout.removeNode(this.rectree,node) != null))
        {
            return
        }
        layout.regionize(cells,this.rectree)
        this.renderSheet(this.rectree,cells,cell)
        return node
    },
    shiftSheetNode:function (node, dir)
    {
        var cells, _1021_25_
    
        if (!(this.rectree != null))
        {
            return
        }
        cells = this.sheetSize()
        layout.absolutize(cells,this.rectree)
        if (!layout.shiftNode(this.rectree,node,dir))
        {
            return
        }
        layout.regionize(cells,this.rectree)
        this.renderSheet(this.rectree,cells,this.mainCursor())
        return node
    },
    insertSheetNode:function (node, parent)
    {
        var cells, _1037_25_
    
        if (!(this.rectree != null))
        {
            return
        }
        cells = this.sheetSize()
        layout.appendChild(((parent != null ? parent : this.rectree)),node)
        layout.regionize(cells,this.rectree)
        this.renderSheet(this.rectree,cells,this.mainCursor())
        return node
    },
    setSheetTree:function (rectree)
    {
        this.rectree = layout.pageOf(rectree)
        delete this.sheetMirror
        delete this.sheetMulti
        this.s = this.s.set('rectree',layout.plainNode(this.rectree))
        return this
    },
    sheetText:function ()
    {
        var data
    
        data = layout.sheetData(this.sheetSize(),this.rectree)
        this.sheetClasses = data.classes
        return sue.ensue(data.text,data.sue)
    },
    clearSheet:function ()
    {
        delete this.rectree
        delete this.sheetMirror
        delete this.sheetMulti
        delete this.sheetClasses
        this.s = this.s.set('rectree',null)
        return this
    },
    restoreSheet:function ()
    {
        var cell, _1076_41_
    
        if (!(this.s.rectree != null))
        {
            return this.clearSheet()
        }
        cell = this.mainCursor()
        this.rectree = layout.liveNode(this.s.rectree)
        delete this.sheetMirror
        delete this.sheetMulti
        return this.renderSheet(this.rectree,this.sheetSize(),cell,{history:false,silent:true})
    },
    fitSheet:function ()
    {
        var _1089_25_
    
        if (!(this.rectree != null))
        {
            return
        }
        if (this.cells.cols < 1 || this.cells.rows < 1)
        {
            return
        }
        if (_k_.eql(this.rectree.rendered, this.sheetSize()))
        {
            return
        }
        return this.renderSheet(this.rectree,this.sheetSize(),this.mainCursor(),{history:false,silent:true})
    },
    commitSheet:function ()
    {
        var _1097_25_
    
        if (!(this.rectree != null))
        {
            return
        }
        return this.renderSheet(this.rectree,this.sheetSize(),this.mainCursor(),{silent:true})
    },
    renderSheet:function (rectree, cells, mc, opt)
    {
        var cursors, data, main, old, pos
    
        opt = (opt != null ? opt : {})
        data = layout.sheetData({cols:cells.cols,rows:cells.rows},rectree,opt.dirty)
        old = this.s.lines
        this.segls = data.text.split('\n').map(function (text, i)
        {
            return (((old[i] != null) && kseg.str(old[i]) === text) ? old[i] : kseg(text))
        })
        this.changeLinesSegls()
        this.sheetClasses = data.classes
        this.syntax.setSegls(this.s.lines)
        this.syntax.setOverlay(this.sheetClasses)
        this.rectree = rectree
        this.s = this.s.set('sue',data.sue)
        this.s = this.s.set('rectree',layout.plainNode(rectree))
        if ((mc != null))
        {
            pos = this.sheetPosForCell(mc)
            this.s = this.s.set('cursors',[pos])
            this.s = this.s.set('main',0)
        }
        if (this.sheetMulti)
        {
            ;[cursors,main] = this.sheetCursors()
            if (!_k_.empty(cursors))
            {
                this.s = this.s.set('cursors',cursors)
                this.s = this.s.set('main',_k_.max(0,belt.indexOfPosInPositions(main,cursors)))
            }
        }
        this.s = this.s.set('selections',this.sheetSelections())
        this.s = this.s.set('highlights',this.sheetHighlights())
        this.segls = this.s.lines.slice()
        this.rowCache = null
        if (opt.history !== false)
        {
            this.r = []
        }
        this.emit('sue.changed')
        if (opt.history === false)
        {
            this.swapState()
        }
        else
        {
            this.pushState()
        }
        if ((pos != null))
        {
            this.adjustViewForMainCursor()
            if (!opt.silent)
            {
                mode.cursorsSet(this)
                this.emit('cursorsSet')
            }
        }
        post.emit('sheet.edited')
        return this
    },
    moveSheetNode:function (dir)
    {
        var cells, cursor, maxX, maxY, moved, node, oldRect, rect, x, y, _1159_25_
    
        if (!(this.rectree != null))
        {
            return
        }
        cells = this.sheetSize()
        layout.absolutize(cells,this.rectree)
        cursor = this.mainCursor()
        node = layout.topmostIn(this.rectree,cursor)
        if (!(node != null))
        {
            return
        }
        oldRect = _k_.clone(node.rect.abs)
        moved = layout.moveNode(cells,this.rectree,node,dir)
        if (!(moved != null))
        {
            return
        }
        rect = moved.rect.abs
        maxX = _k_.max(rect.x,(rect.x + rect.w - 1))
        maxY = _k_.max(rect.y,(rect.y + rect.h - 1))
        x = _k_.clamp(rect.x,maxX,(rect.x + cursor[0] - oldRect.x))
        y = _k_.clamp(rect.y,maxY,(rect.y + cursor[1] - oldRect.y))
        this.renderSheet(this.rectree,cells,[x,y])
        return moved
    },
    resizeSheetNode:function (dir)
    {
        var cells, cursor, maxX, maxY, moved, node, oldRect, rect, x, y, _1188_25_
    
        if (!(this.rectree != null))
        {
            return
        }
        cells = this.sheetSize()
        layout.absolutize(cells,this.rectree)
        cursor = this.mainCursor()
        node = layout.topmostIn(this.rectree,cursor)
        if (!(node != null))
        {
            return
        }
        oldRect = _k_.clone(node.rect.abs)
        moved = layout.resizeNode(cells,this.rectree,node,dir)
        if (!(moved != null))
        {
            return
        }
        rect = moved.rect.abs
        maxX = _k_.max(rect.x,(rect.x + rect.w - 1))
        maxY = _k_.max(rect.y,(rect.y + rect.h - 1))
        x = _k_.clamp(rect.x,maxX,(rect.x + cursor[0] - oldRect.x))
        y = _k_.clamp(rect.y,maxY,(rect.y + cursor[1] - oldRect.y))
        this.sheetResetViews([moved])
        this.renderSheet(this.rectree,cells,[x,y])
        return moved
    }
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvYWN0L3NoZWV0LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7T0FDYSxVQUFBO0lBQU07SUFBSzs7T0FDTCxhQUFUO09BQWdCLGdCQUFoQjs7T0FDUyxVQUFaO09BQWdCLFdBQWhCOztPQUNZLFdBQUE7O0FBRW5CLGVBQWlCLFFBQVEsU0FBUyxjQUFjLFFBQVE7QUFDeEQsV0FBZ0IsWUFBWSxRQUFRLEtBQUssT0FBTyxPQUFPLFFBQVEsV0FBVyxZQUFZLFNBQVMsV0FBVyxPQUFPLE1BQU0sU0FBUztBQUNoSSxpQkFBaUIsWUFBWTtBQUM3QixlQUFpQixTQUFTLFNBQVM7QUFDbkMsZ0JBQWlCLElBQUksSUFBSSxJQUFJLElBQUksT0FBTyxRQUFRLEtBQUs7QUFDckQsY0FBaUIsUUFBUSxXQUFXLE9BQU8sU0FBUyxXQUFXLGtCQUFrQixlQUFlLE9BQU87QUFDdkcsZUFBaUIsT0FBTyxPQUFPLGVBQWUsYUFBYTtBQUUzRCxtQkFBbUIsUUFBUTs7SUFLdkIsdUJBQWUsS0FBSTs7OzthQUVPLEtBQUMsdUJBQWdCLEtBQUMsV0FBVyxZQUFXLEtBQUMsRUFBRTs7bUJBQTFELEtBQUM7O1lBRUwsUUFBTyxTQUFVLEtBQUM7O1lBQ2pCLEtBQUMsZUFBZSxJQUFJO2dDQUN1QixLQUFDLFdBQVc7OztnQkFBcEI7Z0JBQW5DLEtBQUssTUFBTTs7bUJBQ1QsS0FBQzs7K0JBRUgsZ0JBQUEsTUFBTyx3Q0FBUSxNQUFROztpQ0FDb0IsS0FBQzs7O2dCQUFUO2dCQUFuQyxLQUFLLE1BQU07O21CQUNULEtBQUMsUUFBUSxJQUFJOztZQUVoQixLQUFLLEtBQUssSUFBSSxLQUFFOztZQUNmLFNBQVMsS0FBQyxlQUFlLEdBQUcsSUFBSTtnQkFDcEIsV0FBVTs7dUJBQXBCOzs7bUJBRW1CLE1BQVEsS0FBQyxhQUFhLGNBQWM7O21CQUEzRCxLQUFDLFFBQVEsSUFBSTs7UUFFZixtQ0FBb0IsS0FBQyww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
//# sourceURL=../../../../kode/ked/edit/act/sheet.kode
