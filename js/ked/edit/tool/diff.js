var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, last: function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var diff, ops, SIMILARITY

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

SIMILARITY = 0.4
ops = {' ':'ctx','-':'del','+':'add'}

diff = (function ()
{
    function diff ()
    {}

    diff["patchForGitDiff"] = function (text, similarity = SIMILARITY)
    {
        var fpatch, ghunk, li, line, lines, newPath, oldPath, patch

        patch = []
        fpatch = null
        lines = text.split('\n')
        li = 0
        while (li < lines.length)
        {
            line = lines[li]
            if (line.startsWith('diff --git '))
            {
                ;[oldPath,newPath] = this.pathsForDiffGit(line.slice(11))
                fpatch = {status:'modified',oldPath:oldPath,newPath:newPath,binary:false,ghunks:[]}
                patch.push(fpatch)
                li += 1
                continue
            }
            if (!fpatch)
            {
                li += 1
                continue
            }
            if (line.startsWith('@@ '))
            {
                ;[ghunk,li] = this.ghunkForLines(lines,li)
                if (ghunk)
                {
                    ghunk.couples = this.couplesForGhunk(ghunk,similarity)
                    fpatch.ghunks.push(ghunk)
                }
                continue
            }
            if (line.startsWith('new file mode'))
            {
                fpatch.status = 'added'
                fpatch.oldPath = null
            }
            else if (line.startsWith('deleted file mode'))
            {
                fpatch.status = 'deleted'
                fpatch.newPath = null
            }
            else if (line.startsWith('rename from '))
            {
                fpatch.status = 'renamed'
                fpatch.oldPath = this.unquoteDiffPath(line.slice(12))
            }
            else if (line.startsWith('rename to '))
            {
                fpatch.status = 'renamed'
                fpatch.newPath = this.unquoteDiffPath(line.slice(10))
            }
            else if (line.startsWith('--- '))
            {
                fpatch.oldPath = this.pathForDiffSide(line.slice(4),'a/')
            }
            else if (line.startsWith('+++ '))
            {
                fpatch.newPath = this.pathForDiffSide(line.slice(4),'b/')
            }
            else if (line.startsWith('Binary files ') || line === 'GIT binary patch')
            {
                fpatch.binary = true
            }
            li += 1
        }
        return patch
    }

    diff["ghunkForLines"] = function (lines, li)
    {
        var dlines, ghunk, line, m, newCount, newStart, nl, ny, ol, oldCount, oldStart, op, oy, _103_25_, _80_33_, _82_33_

        m = lines[li].match(/^@@\x20-(\d+)(?:,(\d+))?\x20\+(\d+)(?:,(\d+))?\x20@@\x20?(.*)$/)
        if (!m)
        {
            return [null,li + 1]
        }
        oldStart = parseInt(m[1])
        oldCount = parseInt(((_80_33_=m[2]) != null ? _80_33_ : '1'))
        newStart = parseInt(m[3])
        newCount = parseInt(((_82_33_=m[4]) != null ? _82_33_ : '1'))
        if (oldCount)
        {
            oldStart -= 1
        }
        if (newCount)
        {
            newStart -= 1
        }
        ghunk = {oldStart:oldStart,oldCount:oldCount,newStart:newStart,newCount:newCount,header:m[5],dlines:[],couples:[]}
        dlines = ghunk.dlines
        ol = oldCount
        nl = newCount
        oy = oldStart
        ny = newStart
        li += 1
        while (li < lines.length)
        {
            line = lines[li]
            if (line[0] === '\\')
            {
                if (dlines.length)
                {
                    dlines[dlines.length - 1].noeol = true
                }
                li += 1
                continue
            }
            if (ol <= 0 && nl <= 0)
            {
                break
            }
            op = ((_103_25_=line[0]) != null ? _103_25_ : ' ')
            if (op === ' ')
            {
                dlines.push({op:op,text:line.slice(1),old:oy,new:ny,noeol:false})
                oy += 1
                ny += 1
                ol -= 1
                nl -= 1
            }
            else if (op === '-')
            {
                dlines.push({op:op,text:line.slice(1),old:oy,new:null,noeol:false})
                oy += 1
                ol -= 1
            }
            else if (op === '+')
            {
                dlines.push({op:op,text:line.slice(1),old:null,new:ny,noeol:false})
                ny += 1
                nl -= 1
            }
            else
            {
                break
            }
            li += 1
        }
        return [ghunk,li]
    }

    diff["pathsForDiffGit"] = function (rest)
    {
        var a, b, half, m, parts

        if (rest[0] === '"' || rest.slice(-1)[0] === '"')
        {
            parts = this.quotedPartsOfDiffGit(rest)
            if (parts.length === 2)
            {
                return [this.pathForDiffSide(parts[0],'a/'),this.pathForDiffSide(parts[1],'b/')]
            }
        }
        half = (rest.length - 1) / 2
        if (Number.isInteger(half) && rest[half] === ' ')
        {
            a = rest.slice(0, typeof half === 'number' ? half : -1)
            b = rest.slice(half + 1)
            if (a.startsWith('a/') && b.startsWith('b/') && a.slice(2) === b.slice(2))
            {
                return [a.slice(2),b.slice(2)]
            }
        }
        m = rest.match(/^a\/(.*)\x20b\/(.*)$/)
        if (m)
        {
            return [m[1],m[2]]
        }
        return [rest,rest]
    }

    diff["quotedPartsOfDiffGit"] = function (rest)
    {
        var i, parts, start

        parts = []
        i = 0
        while (i < rest.length)
        {
            start = i
            if (rest[i] === '"')
            {
                i += 1
                while (i < rest.length && rest[i] !== '"')
                {
                    if (rest[i] === '\\')
                    {
                        i += 1
                    }
                    i += 1
                }
                i += 1
            }
            else
            {
                while (i < rest.length && rest[i] !== ' ')
                {
                    i += 1
                }
            }
            parts.push(rest.slice(start, typeof i === 'number' ? i : -1))
            i += 1
        }
        return parts
    }

    diff["pathForDiffSide"] = function (s, prefix)
    {
        s = s.replace(/\t$/,'')
        if (s === '/dev/null')
        {
            return null
        }
        s = this.unquoteDiffPath(s)
        return (s.startsWith(prefix) ? s.slice(prefix.length) : s)
    }

    diff["unquoteDiffPath"] = function (s)
    {
        var bytes, c, chars, escapes, i, nx, _184_55_

        if (!(s.length > 1 && s[0] === '"' && s.slice(-1)[0] === '"'))
        {
            return s
        }
        escapes = {n:'\n',t:'\t',r:'\r',a:'\x07',b:'\b',f:'\f',v:'\v'}
        chars = Array.from(s.slice(1,-1))
        bytes = []
        i = 0
        while (i < chars.length)
        {
            c = chars[i]
            if (c === '\\' && i + 1 < chars.length)
            {
                nx = chars[i + 1]
                if (/[0-7]/.test(nx))
                {
                    bytes.push(parseInt(chars.slice(i + 1,i + 4).join(''),8))
                    i += 4
                }
                else
                {
                    bytes.push(...Buffer.from(((_184_55_=escapes[nx]) != null ? _184_55_ : nx)))
                    i += 2
                }
            }
            else
            {
                bytes.push(...Buffer.from(c))
                i += 1
            }
        }
        return Buffer.from(bytes).toString('utf8')
    }

    diff["couplesForGhunk"] = function (ghunk, similarity = SIMILARITY)
    {
        var block, couples

        couples = []
        var list = _k_.list(this.changeBlocksOfGhunk(ghunk))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            block = list[_a_]
            if ((block.ctx != null))
            {
                continue
            }
            couples = couples.concat(this.couplesForRuns(ghunk.dlines,block.ds,block.ads,similarity))
        }
        return couples
    }

    diff["changeBlocksOfGhunk"] = function (ghunk)
    {
        var ads, blocks, dlines, ds, i

        dlines = ghunk.dlines
        blocks = []
        i = 0
        while (i < dlines.length)
        {
            if (dlines[i].op === ' ')
            {
                blocks.push({ctx:i})
                i += 1
                continue
            }
            ds = []
            ads = []
            while (i < dlines.length && dlines[i].op === '-')
            {
                ds.push(i)
                i += 1
            }
            while (i < dlines.length && dlines[i].op === '+')
            {
                ads.push(i)
                i += 1
            }
            blocks.push({ds:ds,ads:ads})
        }
        return blocks
    }

    diff["couplesForRuns"] = function (dlines, ds, ads, similarity)
    {
        var best, couples, how, i, j, k, left, m, n, pick, s, score, simOf, up

        n = ds.length
        m = ads.length
        if (n === 0 || m === 0)
        {
            return []
        }
        simOf = (function (i, j)
        {
            return this.similarityOfDiffTexts(dlines[ds[i]].text,dlines[ads[j]].text)
        }).bind(this)
        if (n * m > 10000)
        {
            couples = []
            for (k = 0; k < _k_.min(n,m); k++)
            {
                if (simOf(k,k) >= similarity)
                {
                    couples.push([ds[k],ads[k]])
                }
            }
            return couples
        }
        score = []
        pick = []
        for (i = 0; i <= n; i++)
        {
            score.push(new Array(m + 1).fill(0))
            pick.push(new Array(m + 1).fill(0))
        }
        for (i = 1; i <= n; i++)
        {
            for (j = 1; j <= m; j++)
            {
                up = score[i - 1][j]
                left = score[i][j - 1]
                best = _k_.max(up,left)
                how = (up >= left ? 'up' : 'left')
                s = simOf(i - 1,j - 1)
                if (s >= similarity && score[i - 1][j - 1] + s >= best)
                {
                    best = score[i - 1][j - 1] + s
                    how = 'couple'
                }
                score[i][j] = best
                pick[i][j] = how
            }
        }
        couples = []
        i = n
        j = m
        while (i > 0 && j > 0)
        {
            if (pick[i][j] === 'couple')
            {
                couples.unshift([ds[i - 1],ads[j - 1]])
                i -= 1
                j -= 1
            }
            else if (pick[i][j] === 'up')
            {
                i -= 1
            }
            else
            {
                j -= 1
            }
        }
        return couples
    }

    diff["similarityOfDiffTexts"] = function (oldText, newText)
    {
        var a, ac, b, bc, changed, flags, k, t, tokens, total

        a = this.diffTokensForText(oldText)
        b = this.diffTokensForText(newText)
        ;[ac,bc] = this.changedDiffTokens(a,b)
        total = 0
        changed = 0
        var list = [[a,ac],[b,bc]]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            tokens = list[_a_][0]
            flags = list[_a_][1]
            var list1 = _k_.list(tokens)
            for (k = 0; k < list1.length; k++)
            {
                t = list1[k]
                if (t.kind === 'blank')
                {
                    continue
                }
                total += t.len
                if (flags[k])
                {
                    changed += t.len
                }
            }
        }
        if (total === 0)
        {
            return 1
        }
        return 1 - changed / total
    }

    diff["emphSpansForCouple"] = function (ghunk, couple)
    {
        var a, ac, b, bc

        a = this.diffTokensForText(ghunk.dlines[couple[0]].text)
        b = this.diffTokensForText(ghunk.dlines[couple[1]].text)
        ;[ac,bc] = this.changedDiffTokens(a,b)
        return {old:this.xspansForDiffTokens(a,ac),new:this.xspansForDiffTokens(b,bc)}
    }

    diff["diffTokensForText"] = function (text)
    {
        var g, i, kind, prev, tokens

        tokens = []
        var list = _k_.list(kseg.segl(text))
        for (i = 0; i < list.length; i++)
        {
            g = list[i]
            kind = (/^\s$/.test(g) ? 'blank' : (/^\w$/.test(g) ? 'word' : 'turd'))
            prev = _k_.last(tokens)
            if (prev && kind !== 'turd' && prev.kind === kind)
            {
                prev.text += g
                prev.len += 1
            }
            else
            {
                tokens.push({kind:kind,text:g,index:i,len:1})
            }
        }
        return tokens
    }

    diff["changedDiffTokens"] = function (a, b)
    {
        var ac, bc, dp, i, j, m, n, p, s

        ac = a.map(function (t)
        {
            return true
        })
        bc = b.map(function (t)
        {
            return true
        })
        p = 0
        while (p < a.length && p < b.length && a[p].text === b[p].text)
        {
            ac[p] = false
            bc[p] = false
            p += 1
        }
        s = 0
        while (s < a.length - p && s < b.length - p && a[a.length - 1 - s].text === b[b.length - 1 - s].text)
        {
            ac[a.length - 1 - s] = false
            bc[b.length - 1 - s] = false
            s += 1
        }
        n = a.length - p - s
        m = b.length - p - s
        if (n * m > 40000)
        {
            return [ac,bc]
        }
        dp = []
        for (i = 0; i <= n; i++)
        {
            dp.push(new Array(m + 1).fill(0))
        }
        for (i = 1; i <= n; i++)
        {
            for (j = 1; j <= m; j++)
            {
                if (a[p + i - 1].text === b[p + j - 1].text)
                {
                    dp[i][j] = dp[i - 1][j - 1] + 1
                }
                else
                {
                    dp[i][j] = _k_.max(dp[i - 1][j],dp[i][j - 1])
                }
            }
        }
        i = n
        j = m
        while (i > 0 && j > 0)
        {
            if (a[p + i - 1].text === b[p + j - 1].text)
            {
                ac[p + i - 1] = false
                bc[p + j - 1] = false
                i -= 1
                j -= 1
            }
            else if (dp[i - 1][j] >= dp[i][j - 1])
            {
                i -= 1
            }
            else
            {
                j -= 1
            }
        }
        return [ac,bc]
    }

    diff["xspansForDiffTokens"] = function (tokens, changed)
    {
        var k, t, xspans

        xspans = []
        var list = _k_.list(tokens)
        for (k = 0; k < list.length; k++)
        {
            t = list[k]
            if (!changed[k])
            {
                continue
            }
            if (xspans.length && xspans[xspans.length - 1][1] === t.index)
            {
                xspans[xspans.length - 1][1] = t.index + t.len
            }
            else
            {
                xspans.push([t.index,t.index + t.len])
            }
        }
        return xspans
    }

    diff["dualRowsForPatch"] = function (patch)
    {
        var couple, emph, fi, fpatch, ghunk, gi, ld, left, rd, right, _377_56_, _378_56_

        left = []
        right = []
        var list = _k_.list(patch)
        for (fi = 0; fi < list.length; fi++)
        {
            fpatch = list[fi]
            left.push({kind:'file',text:(((_377_56_=fpatch.oldPath) != null ? _377_56_ : fpatch.newPath)),num:null,fi:fi})
            right.push({kind:'file',text:(((_378_56_=fpatch.newPath) != null ? _378_56_ : fpatch.oldPath)),num:null,fi:fi})
            var list1 = _k_.list(fpatch.ghunks)
            for (gi = 0; gi < list1.length; gi++)
            {
                ghunk = list1[gi]
                left.push({kind:'ghunk',text:ghunk.header,num:null,fi:fi,gi:gi})
                right.push({kind:'ghunk',text:ghunk.header,num:null,fi:fi,gi:gi})
                var list2 = _k_.list(this.slotsForGhunk(ghunk))
                for (var _c_ = 0; _c_ < list2.length; _c_++)
                {
                    ld = list2[_c_][0]
                    rd = list2[_c_][1]
                    couple = list2[_c_][2]
                    emph = (couple ? this.emphSpansForCouple(ghunk,[ld,rd]) : {})
                    ;(ld != null) ? left.push(this.drowForDline(ghunk,fi,gi,ld,'old',emph.old)) : left.push({kind:'fill',text:'',num:null,fi:fi,gi:gi})
                    ;(rd != null) ? right.push(this.drowForDline(ghunk,fi,gi,rd,'new',emph.new)) : right.push({kind:'fill',text:'',num:null,fi:fi,gi:gi})
                }
            }
        }
        return {left:left,right:right}
    }

    diff["singleRowsForPatch"] = function (patch, deleted = false)
    {
        var couple, di, dline, drows, emph, emphs, fi, fpatch, ghunk, gi, _398_56_

        drows = []
        var list = _k_.list(patch)
        for (fi = 0; fi < list.length; fi++)
        {
            fpatch = list[fi]
            drows.push({kind:'file',text:(((_398_56_=fpatch.newPath) != null ? _398_56_ : fpatch.oldPath)),num:null,fi:fi})
            var list1 = _k_.list(fpatch.ghunks)
            for (gi = 0; gi < list1.length; gi++)
            {
                ghunk = list1[gi]
                drows.push({kind:'ghunk',text:ghunk.header,num:null,fi:fi,gi:gi})
                emphs = {}
                var list2 = _k_.list(ghunk.couples)
                for (var _c_ = 0; _c_ < list2.length; _c_++)
                {
                    couple = list2[_c_]
                    emph = this.emphSpansForCouple(ghunk,couple)
                    emphs[couple[0]] = emph.old
                    emphs[couple[1]] = emph.new
                }
                var list3 = _k_.list(ghunk.dlines)
                for (di = 0; di < list3.length; di++)
                {
                    dline = list3[di]
                    if (dline.op === '-' && !deleted)
                    {
                        continue
                    }
                    drows.push(this.drowForDline(ghunk,fi,gi,di,'new',emphs[di]))
                }
            }
        }
        return drows
    }

    diff["slotsForGhunk"] = function (ghunk)
    {
        var ads, block, c, couples, ds, ea, ed, ga, gd, k, ld, pa, pd, rd, slots, _433_31_, _434_31_

        slots = []
        var list = _k_.list(this.changeBlocksOfGhunk(ghunk))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            block = list[_a_]
            if ((block.ctx != null))
            {
                slots.push([block.ctx,block.ctx])
                continue
            }
            ;({ds, ads} = block)
            couples = ghunk.couples.filter(function (c)
            {
                return _k_.in(c[0],ds)
            }).concat([[null,null]])
            pd = 0
            pa = 0
            var list1 = _k_.list(couples)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                c = list1[_b_]
                ed = ((c[0] != null) ? ds.indexOf(c[0]) : ds.length)
                ea = ((c[1] != null) ? ads.indexOf(c[1]) : ads.length)
                gd = ds.slice(pd, typeof ed === 'number' ? ed : -1)
                ga = ads.slice(pa, typeof ea === 'number' ? ea : -1)
                for (k = 0; k < _k_.max(gd.length,ga.length); k++)
                {
                    ld = ((_433_31_=gd[k]) != null ? _433_31_ : null)
                    rd = ((_434_31_=ga[k]) != null ? _434_31_ : null)
                    slots.push([ld,rd])
                }
                if ((c[0] != null))
                {
                    slots.push([c[0],c[1],true])
                }
                pd = ed + 1
                pa = ea + 1
            }
        }
        return slots
    }

    diff["drowForDline"] = function (ghunk, fi, gi, di, side, emph)
    {
        var dline, drow

        dline = ghunk.dlines[di]
        drow = {kind:ops[dline.op],text:dline.text,num:dline[side],fi:fi,gi:gi,di:di}
        if (emph)
        {
            drow.emph = emph
        }
        return drow
    }

    return diff
})()

export default diff;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlmZi5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC90b29sL2RpZmYua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTs7QUFFbkIsYUFBYTtBQUViLE9BQU0sSUFBSSxNQUFNLElBQUksTUFBTSxJQUFJOztBQUU3QixRQUFEOzs7OztJQWNJLE1BQUMsOEJBQWlCLE1BQUssYUFBVzs7OztRQUU5QjtRQUNBLFNBQVM7UUFDVCxRQUFTLEtBQUssTUFBTTtRQUNwQixLQUFTO2VBRUgsS0FBSyxNQUFNOztZQUViLE9BQU8sTUFBTTtnQkFFVixLQUFLLFdBQVc7O2tCQUNkLFFBQVEsV0FBVyxLQUFDLGdCQUFnQixXQUFLO2dCQUMxQyxVQUFTLE9BQU8sV0FBVyxRQUFRLFFBQVEsUUFBUSxRQUFRLE9BQU8sTUFBTTtnQkFDeEUsTUFBTSxLQUFLO2dCQUNYLE1BQU07Z0JBQ047O2lCQUVHOztnQkFDSCxNQUFNO2dCQUNOOztnQkFFRCxLQUFLLFdBQVc7O2tCQUNkLE1BQU0sTUFBTSxLQUFDLGNBQWMsTUFBTTtvQkFDL0I7O29CQUNDLE1BQU0sVUFBVSxLQUFDLGdCQUFnQixNQUFNO29CQUN2QyxPQUFPLE9BQU8sS0FBSzs7Z0JBQ3ZCOztnQkFFRCxLQUFLLFdBQVc7O2dCQUNmLE9BQU8sU0FBVTtnQkFDakIsT0FBTyxVQUFVOztxQkFDYixLQUFLLFdBQVc7O2dCQUNwQixPQUFPLFNBQVU7Z0JBQ2pCLE9BQU8sVUFBVTs7cUJBQ2IsS0FBSyxXQUFXOztnQkFDcEIsT0FBTyxTQUFVO2dCQUNqQixPQUFPLFVBQVUsS0FBQyxnQkFBZ0IsV0FBSzs7cUJBQ25DLEtBQUssV0FBVzs7Z0JBQ3BCLE9BQU8sU0FBVTtnQkFDakIsT0FBTyxVQUFVLEtBQUMsZ0JBQWdCLFdBQUs7O3FCQUNuQyxLQUFLLFdBQVc7O2dCQUNwQixPQUFPLFVBQVUsS0FBQyxnQkFBZ0IsV0FBSyxHQUFLOztxQkFDeEMsS0FBSyxXQUFXOztnQkFDcEIsT0FBTyxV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
