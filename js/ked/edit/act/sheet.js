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

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"
import layout from "../tool/layout.js"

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
        var done, highlighted, node, nv, result, _21_41_, _28_25_, _38_42_, _38_49_
    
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
        if (_k_.in((((_28_25_=(event != null ? event.combo : undefined)) != null ? _28_25_ : key)),novimToggleKeys))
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
        highlighted = !_k_.empty(((_38_42_=this.sheetActive()) != null ? (_38_49_=_38_42_.state) != null ? _38_49_.s.highlights : undefined : undefined))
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
        var _47_31_, _47_40_, _47_54_
    
        return ((_47_40_=(this.sheetMulti != null ? this.sheetMulti.active : undefined)) != null ? _47_40_ : (this.sheetHome() != null ? this.sheetHome().node : undefined))
    },
    feedSheetNovim:function (nv, key, event)
    {
        var combo, done, feeding, handled, home, k, parts, prev, result, _51_58_, _53_29_
    
        if ((nv.exConfirms != null ? nv.exConfirms.nodes : undefined))
        {
            return this.feedSheetConfirm(nv,key,event)
        }
        combo = ((_53_29_=(event != null ? event.combo : undefined)) != null ? _53_29_ : key)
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
        var job, jobs, _223_45_
    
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
        var _233_20_
    
        if (!this.novimFeeding)
        {
            return false
        }
        this.novimAfter = ((_233_20_=this.novimAfter) != null ? _233_20_ : [])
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
            var _278_47_
    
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
        var before, cell, home, node, pos, r, _316_27_
    
        if (home = this.sheetHome())
        {
            pos = ((_316_27_=home.pos) != null ? _316_27_ : home.node.state.mainCursor())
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
        var from, i, t, target, _367_55_
    
        target = null
        from = spot
        for (i = 0; i < _k_.max(1,(count != null ? count : 1)); i++)
        {
            t = ((_367_55_=this.sheetSearchStep(matches,from,forward)) != null ? _367_55_ : this.searchWrapTarget(matches,forward))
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
        var matches, nodes, spot, target, _404_56_
    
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
        target = ((_404_56_=this.sheetSearchStep(matches,spot,forward)) != null ? _404_56_ : ((forward ? matches[0] : matches.slice(-1)[0])))
        return this.sheetSearchGo(target,spot)
    },
    sheetSearchGo:function (target, spot)
    {
        var origin, _412_29_, _416_20_
    
        if (!(target != null))
        {
            return
        }
        origin = ((_412_29_=spot.origin) != null ? _412_29_ : [spot.x,spot.y])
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
            var child, st, _492_25_, _499_39_
    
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
            var list = ((_499_39_=node.children) != null ? _499_39_ : [])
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
        var m, _512_73_
    
        if (m = this.sheetMirror)
        {
            if (m.cursors === this.s.cursors && (layout.pathOf(this.rectree,m.node) != null))
            {
                return {node:m.node}
            }
        }
        return this.sheetNodeAt(this.mainCursor())
    },
    sheetNodeAt:function (pos)
    {
        var cells, left, node, _523_21_, _527_21_, _527_37_, _527_40_
    
        cells = this.sheetSize()
        node = layout.nodeForPos(cells,this.rectree,pos)
        if (((node != null ? node.text : undefined) != null))
        {
            return {node:node,pos:pos}
        }
        left = layout.nodeForPos(cells,this.rectree,[pos[0] - 1,pos[1]])
        if (((left != null ? left.text : undefined) != null) && ((left.state != null ? left.state.s : undefined) != null))
        {
            if (pos[0] === left.state.s.lines[pos[1]].length)
            {
                return {node:left,pos:[pos[0],pos[1]]}
            }
        }
        return null
    },
    sheetMouse:function (type, pos, event)
    {
        var count, d, hit, _544_36_, _548_83_, _554_32_
    
        if (event.cmd || event.ctrl)
        {
            return false
        }
        hit = this.sheetNodeAt(pos)
        switch (type)
        {
            case 'press':
                count = ((_544_36_=event.count) != null ? _544_36_ : 1)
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
                if (!(hit != null ? (_554_32_=hit.node) != null ? _554_32_.s : undefined : undefined))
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
                    this.inTextNode(d.node,function (st)
                    {
                        return st.select(d.pos,pos)
                    })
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
        var active, befores, home, joins, nodes, _600_59_
    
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
        var before, _623_28_, _623_31_
    
        if (!((node != null ? (_623_28_=node.state) != null ? _623_28_.s : undefined : undefined) != null))
        {
            return
        }
        _k_.dbg("kode/ked/edit/act/sheet.kode", 624, 8, "node", node)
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
        var _664_25_
    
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
        var active, befores, home, node, nodes, r, result, _671_25_, _678_31_, _678_38_, _681_58_
    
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
            if (!((home != null ? (_678_31_=home.node) != null ? _678_31_.state : undefined : undefined) != null))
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
            this.attachEditors()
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
            mc = layout.posForNodeAt(active,active.state.mainCursor())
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
        else if ((active != null) && (cell = layout.posForNodeAt(active,active.state.mainCursor())))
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
        var scale, st, w, _766_64_, _766_80_
    
        st = node.state
        if (before.lines.length !== 1 || st.s.lines.length !== 1)
        {
            return false
        }
        scale = layout.scaleOf(node)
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
                if (!(cell = layout.posForNodeAt(node,[x,li])))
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
        var out, walk, _799_33_
    
        out = []
        walk = function (node)
        {
            var child, _796_39_, _797_39_
    
            if ((node.state != null))
            {
                out.push(node)
            }
            var list = ((_797_39_=node.children) != null ? _797_39_ : [])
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
                if (!(cell = layout.posForNodeAt(node,c)))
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
        var cell, cells, node
    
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
        this.attachEditors()
        this.renderSheet(this.rectree,cells,cell)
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
        var _946_25_
    
        if (!(this.rectree != null))
        {
            return
        }
        return layout.nodeForPos(this.sheetSize(),this.rectree,this.mainCursor())
    },
    scaleSheetNode:function (delta)
    {
        var cells, mc, node, old, pos, rect, scale, _952_25_, _960_27_
    
        if (!(this.rectree != null))
        {
            return
        }
        cells = this.sheetSize()
        layout.absolutize(cells,this.rectree)
        pos = this.mainCursor()
        node = layout.topmostIn(this.rectree,pos)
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
        this.attachEditors()
        this.sheetResetViews([node])
        rect = node.rect.abs
        mc = layout.posForNodeAt(node,pos)
        mc = (mc != null ? mc : [_k_.clamp(rect.x,_k_.max(rect.x,rect.x + rect.w - 1),pos[0]),_k_.clamp(rect.y,_k_.max(rect.y,rect.y + rect.h - 1),pos[1])])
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
        var cell, cells, _1004_49_, _998_25_
    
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
        var cells, _1014_25_
    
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
        var cells, _1030_25_
    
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
    
        data = this.sheetData(this.sheetSize(),this.rectree)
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
        var cell, _1069_41_
    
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
        var _1082_25_
    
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
        var _1090_25_
    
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
        data = this.sheetData({cols:cells.cols,rows:cells.rows},rectree,opt.dirty)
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
    sheetData:function (cells, rectree, dirty)
    {
        var area, areas, classes, root, row, size, text, y, _1160_31_
    
        root = layout.regionize(cells,rectree)
        if (!(root != null))
        {
            return {text:'',sue:[]}
        }
        this.attachEditors(root)
        size = {cols:cells.cols,rows:cells.rows}
        if ((dirty != null) && (root.grid != null) && _k_.eql(root.rendered, size))
        {
            layout.repaintRows(root,dirty)
        }
        else
        {
            root.grid = layout.gridOf(root)
            root.rows = []
            for (y = 0; y < root.grid.length; y++)
            {
                root.rows.push(layout.lineOfRow(root.grid,y))
            }
        }
        root.rendered = size
        areas = []
        var list = _k_.list(root.rows)
        for (var _2b_ = 0; _2b_ < list.length; _2b_++)
        {
            row = list[_2b_]
            var list1 = _k_.list(row.areas)
            for (var _2c_ = 0; _2c_ < list1.length; _2c_++)
            {
                area = list1[_2c_]
                areas.push(area)
            }
        }
        text = root.rows.map(function (row)
        {
            return row.line
        }).join('\n')
        classes = root.rows.map(function (row)
        {
            return row.classes
        })
        return {text:text,sue:areas,classes:classes}
    },
    moveSheetNode:function (dir)
    {
        var cells, cursor, maxX, maxY, moved, node, oldRect, rect, x, y, _1183_25_
    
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
        var cells, cursor, maxX, maxY, moved, node, oldRect, rect, x, y, _1212_25_
    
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvYWN0L3NoZWV0LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7T0FDYSxVQUFBO0lBQU07SUFBSzs7T0FDTCxXQUFaO09BQWlCLFVBQWpCO09BQXFCLGFBQXJCOztPQUNZLFdBQUE7O0FBRW5CLGVBQWlCLFFBQVEsU0FBUyxjQUFjLFFBQVE7QUFDeEQsV0FBZ0IsWUFBWSxRQUFRLEtBQUssT0FBTyxPQUFPLFFBQVEsV0FBVyxZQUFZLFNBQVMsV0FBVyxPQUFPLE1BQU0sU0FBUztBQUNoSSxpQkFBaUIsWUFBWTtBQUM3QixlQUFpQixTQUFTLFNBQVM7QUFDbkMsZ0JBQWlCLElBQUksSUFBSSxJQUFJLElBQUksT0FBTyxRQUFRLEtBQUs7QUFDckQsY0FBaUIsUUFBUSxXQUFXLE9BQU8sU0FBUyxXQUFXLGtCQUFrQixlQUFlLE9BQU87QUFDdkcsZUFBaUIsT0FBTyxPQUFPLGVBQWUsYUFBYTtBQUUzRCxtQkFBbUIsUUFBUTs7SUFLdkIsdUJBQWUsS0FBSTs7OzthQUVPLEtBQUMsdUJBQWdCLEtBQUMsV0FBVyxZQUFXLEtBQUMsRUFBRTs7bUJBQTFELEtBQUM7O1lBRUwsUUFBTyxTQUFVLEtBQUM7O1lBQ2pCLEtBQUMsZUFBZSxJQUFJO2dDQUN1QixLQUFDLFdBQVc7OztnQkFBcEI7Z0JBQW5DLEtBQUssTUFBTTs7bUJBQ1QsS0FBQzs7K0JBRUgsZ0JBQUEsTUFBTyx3Q0FBUSxNQUFROztpQ0FDb0IsS0FBQzs7O2dCQUFUO2dCQUFuQyxLQUFLLE1BQU07O21CQUNULEtBQUMsUUFBUSxJQUFJOztZQUVoQixLQUFLLEtBQUssSUFBSSxLQUFFOztZQUNmLFNBQVMsS0FBQyxlQUFlLEdBQUcsSUFBSTtnQkFDcEIsV0FBVTs7dUJBQXBCOzs7bUJBRW1CLE1BQVEsS0FBQyxhQUFhLGNBQWM7O21CQUEzRCxLQUFDLFFBQVEsSUFBSTs7UUFFZixtQ0FBb0IsS0FBQywwQ0FBZSx5QkFBTyxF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
//# sourceURL=../../../../kode/ked/edit/act/sheet.kode
