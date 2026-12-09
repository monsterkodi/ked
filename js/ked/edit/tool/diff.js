var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, last: function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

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

    diff["gitDiffForNewFile"] = function (path, text)
    {
        var body, count, head, lines, noeol

        head = [`diff --git a/${path} b/${path}`,'new file mode 100644','--- /dev/null',`+++ b/${path}`]
        if (_k_.empty(text))
        {
            return head.join('\n') + '\n'
        }
        lines = text.split('\n')
        noeol = lines.slice(-1)[0] !== ''
        if (!noeol)
        {
            lines.pop()
        }
        count = (lines.length === 1 ? '' : `,${lines.length}`)
        body = lines.map(function (l)
        {
            return '+' + l
        })
        if (noeol)
        {
            body.push('\\ No newline at end of file')
        }
        return head.concat([`@@ -0,0 +1${count} @@`],body).join('\n') + '\n'
    }

    diff["ghunkForLines"] = function (lines, li)
    {
        var dlines, ghunk, line, m, newCount, newStart, nl, ny, ol, oldCount, oldStart, op, oy, _119_25_, _96_33_, _98_33_

        m = lines[li].match(/^@@\x20-(\d+)(?:,(\d+))?\x20\+(\d+)(?:,(\d+))?\x20@@\x20?(.*)$/)
        if (!m)
        {
            return [null,li + 1]
        }
        oldStart = parseInt(m[1])
        oldCount = parseInt(((_96_33_=m[2]) != null ? _96_33_ : '1'))
        newStart = parseInt(m[3])
        newCount = parseInt(((_98_33_=m[4]) != null ? _98_33_ : '1'))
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
            op = ((_119_25_=line[0]) != null ? _119_25_ : ' ')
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
        var bytes, c, chars, escapes, i, nx, _200_55_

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
                    bytes.push(...Buffer.from(((_200_55_=escapes[nx]) != null ? _200_55_ : nx)))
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
        var couple, emph, fi, fpatch, ghunk, gi, ld, left, rd, right, _393_56_, _394_56_

        left = []
        right = []
        var list = _k_.list(patch)
        for (fi = 0; fi < list.length; fi++)
        {
            fpatch = list[fi]
            left.push({kind:'file',text:(((_393_56_=fpatch.oldPath) != null ? _393_56_ : fpatch.newPath)),num:null,fi:fi})
            right.push({kind:'file',text:(((_394_56_=fpatch.newPath) != null ? _394_56_ : fpatch.oldPath)),num:null,fi:fi})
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
        var couple, di, dline, drows, emph, emphs, fi, fpatch, ghunk, gi, _414_56_

        drows = []
        var list = _k_.list(patch)
        for (fi = 0; fi < list.length; fi++)
        {
            fpatch = list[fi]
            drows.push({kind:'file',text:(((_414_56_=fpatch.newPath) != null ? _414_56_ : fpatch.oldPath)),num:null,fi:fi})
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
        var ads, block, c, couples, ds, ea, ed, ga, gd, k, ld, pa, pd, rd, slots, _449_31_, _450_31_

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
                    ld = ((_449_31_=gd[k]) != null ? _449_31_ : null)
                    rd = ((_450_31_=ga[k]) != null ? _450_31_ : null)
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

    diff["drowIndexOfKind"] = function (drows, y, dir, kind)
    {
        var i

        i = y + dir
        while ((0 <= i && i < drows.length))
        {
            if (drows[i].kind === kind)
            {
                return i
            }
            i += dir
        }
        return null
    }

    return diff
})()

export default diff;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlmZi5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC90b29sL2RpZmYua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTs7QUFFbkIsYUFBYTtBQUViLE9BQU0sSUFBSSxNQUFNLElBQUksTUFBTSxJQUFJOztBQUU3QixRQUFEOzs7OztJQWNJLE1BQUMsOEJBQWlCLE1BQUssYUFBVzs7OztRQUU5QjtRQUNBLFNBQVM7UUFDVCxRQUFTLEtBQUssTUFBTTtRQUNwQixLQUFTO2VBRUgsS0FBSyxNQUFNOztZQUViLE9BQU8sTUFBTTtnQkFFVixLQUFLLFdBQVc7O2tCQUNkLFFBQVEsV0FBVyxLQUFDLGdCQUFnQixXQUFLO2dCQUMxQyxVQUFTLE9BQU8sV0FBVyxRQUFRLFFBQVEsUUFBUSxRQUFRLE9BQU8sTUFBTTtnQkFDeEUsTUFBTSxLQUFLO2dCQUNYLE1BQU07Z0JBQ047O2lCQUVHOztnQkFDSCxNQUFNO2dCQUNOOztnQkFFRCxLQUFLLFdBQVc7O2tCQUNkLE1BQU0sTUFBTSxLQUFDLGNBQWMsTUFBTTtvQkFDL0I7O29CQUNDLE1BQU0sVUFBVSxLQUFDLGdCQUFnQixNQUFNO29CQUN2QyxPQUFPLE9BQU8sS0FBSzs7Z0JBQ3ZCOztnQkFFRCxLQUFLLFdBQVc7O2dCQUNmLE9BQU8sU0FBVTtnQkFDakIsT0FBTyxVQUFVOztxQkFDYixLQUFLLFdBQVc7O2dCQUNwQixPQUFPLFNBQVU7Z0JBQ2pCLE9BQU8sVUFBVTs7cUJBQ2IsS0FBSyxXQUFXOztnQkFDcEIsT0FBTyxTQUFVO2dCQUNqQixPQUFPLFVBQVUsS0FBQyxnQkFBZ0IsV0FBSzs7cUJBQ25DLEtBQUssV0FBVzs7Z0JBQ3BCLE9BQU8sU0FBVTtnQkFDakIsT0FBTyxVQUFVLEtBQUMsZ0JBQWdCLFdBQUs7O3FCQUNuQyxLQUFLLFdBQVc7O2dCQUNwQixPQUFPLFVBQVUsS0FBQyxnQkFBZ0IsV0FBSyxHQUFLOztxQkFDeEMsS0FBSyxXQUFXOztnQkFDcEIsT0FBTyxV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
