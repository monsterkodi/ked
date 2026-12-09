var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, first: function (o) {return o != null ? o.length ? o[0] : undefined : o}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

var git

import kxk from "../../kxk.js"
let slash = kxk.slash
let post = kxk.post
let kermit = kxk.kermit
let nfs = kxk.nfs
let watcher = kxk.watcher

import child_process from "child_process"
import fs from "fs"
import os from "os"


git = (function ()
{
    git["statusRequests"] = {}
    git["statusAgain"] = {}
    git["statusCache"] = {}
    git["statusTimers"] = {}
    git["statusDelay"] = 150
    function git ()
    {
        this["onFileChange"] = this["onFileChange"].bind(this)
        this["onProjectIndexed"] = this["onProjectIndexed"].bind(this)
        this["stop"] = this["stop"].bind(this)
        this.gitDirs = []
        post.on('project.indexed',this.onProjectIndexed)
        post.on('file.change',this.onFileChange)
    }

    git.prototype["stop"] = function ()
    {
        post.removeListener('project.indexed',this.onProjectIndexed)
        post.removeListener('file.change',this.onFileChange)
        return git.clearTimers()
    }

    git["clearTimers"] = function ()
    {
        var root, timer

        for (root in git.statusTimers)
        {
            timer = git.statusTimers[root]
            clearTimeout(timer)
        }
        return git.statusTimers = {}
    }

    git.prototype["onProjectIndexed"] = async function (prjPath)
    {
        var gitDir

        gitDir = await git.dir(prjPath)
        if (!_k_.empty(gitDir) && !(_k_.in(gitDir,this.gitDirs)))
        {
            return this.gitDirs.push(slash.path(gitDir,'.git'))
        }
    }

    git.prototype["onFileChange"] = function (info)
    {
        var gitDir, root

        if (slash.file(info.path) === 'ked.log')
        {
            return
        }
        var list = _k_.list(this.gitDirs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            gitDir = list[_a_]
            root = slash.dir(gitDir)
            if (root === '/' || info.path.startsWith(root + '/'))
            {
                git.scheduleStatus(root)
            }
        }
    }

    git["scheduleStatus"] = function (root)
    {
        if (git.statusTimers[root])
        {
            clearTimeout(git.statusTimers[root])
        }
        return git.statusTimers[root] = setTimeout(((function ()
        {
            return git.runStatus(root)
        }).bind(this)),git.statusDelay)
    }

    git["runStatus"] = async function (root)
    {
        delete git.statusTimers[root]
        return await git.status(root)
    }

    git["dir"] = async function (path)
    {
        return await nfs.git(path)
    }

    git["exec"] = async function (args, opt)
    {
        return new Promise(function (resolve, reject)
        {
            var cmd

            try
            {
                cmd = '/usr/bin/git ' + args
                return child_process.exec(cmd,opt,function (err, stdout, stderr)
                {
                    if (_k_.empty(err))
                    {
                        return resolve(stdout)
                    }
                    else
                    {
                        if ((opt != null ? opt.allowFail : undefined))
                        {
                            resolve(null)
                            return
                        }
                        if (_k_.in('pager diff',args))
                        {
                            return
                        }
                        console.error(err)
                        console.error(stdout)
                        console.error(stderr)
                    }
                })
            }
            catch (err)
            {
                if ((opt != null ? opt.allowFail : undefined))
                {
                    resolve(null)
                    return
                }
                console.error('reject2',err)
            }
        })
    }

    git["diffNoIndex"] = async function (file, newText)
    {
        var args, old, text, tmp

        tmp = slash.path(os.tmpdir(),`ked-diff-${process.pid}-${Date.now()}-${slash.file(file)}`)
        await fs.promises.writeFile(tmp,newText)
        old = (fs.existsSync(file) ? file : '/dev/null')
        args = ['diff','--no-index','--no-color','--no-ext-diff','-U3','--',old,tmp]
        text = await new Promise(function (resolve)
        {
            return child_process.execFile('/usr/bin/git',args,{maxBuffer:64 * 1024 * 1024},function (err, stdout)
            {
                return resolve(((!err || err.code === 1) ? stdout : ''))
            })
        })
        await fs.promises.rm(tmp,{force:true})
        return text
    }

    git["blobs"] = async function (specs, cwd, maxSize = 1024 * 1024)
    {
        return new Promise(function (resolve)
        {
            var child, chunks

            if (_k_.empty(specs))
            {
                return resolve([])
            }
            chunks = []
            child = child_process.spawn('/usr/bin/git',['cat-file','--batch'],{cwd:cwd})
            child.on('error',function ()
            {
                return resolve(specs.map(function (s)
                {
                    return null
                }))
            })
            child.stdout.on('data',function (data)
            {
                return chunks.push(data)
            })
            child.on('close',function ()
            {
                var buf, header, nl, parts, pos, size, spec, texts

                buf = Buffer.concat(chunks)
                texts = []
                pos = 0
                var list = _k_.list(specs)
                for (var _a_ = 0; _a_ < list.length; _a_++)
                {
                    spec = list[_a_]
                    nl = buf.indexOf(10,pos)
                    if (nl < 0)
                    {
                        texts.push(null)
                        continue
                    }
                    header = buf.toString('utf8',pos,nl)
                    pos = nl + 1
                    if (header.endsWith(' missing'))
                    {
                        texts.push(null)
                        continue
                    }
                    parts = header.split(' ')
                    size = parseInt(parts[2])
                    if (parts[1] === 'blob' && size <= maxSize)
                    {
                        texts.push(buf.toString('utf8',pos,pos + size))
                    }
                    else
                    {
                        texts.push(null)
                    }
                    pos += size + 1
                }
                return resolve(texts)
            })
            return child.stdin.end(specs.join('\n') + '\n')
        })
    }

    git["status"] = async function (path)
    {
        var dirSet, file, gitDir, gitStatus, header, key, line, lines, rel, status

        gitDir = await git.dir(path)
        status = {gitDir:gitDir,changed:[],deleted:[],added:[],files:{}}
        if (_k_.empty(gitDir))
        {
            return status
        }
        if (this.statusRequests[gitDir])
        {
            this.statusAgain[gitDir] = true
            return status
        }
        this.statusRequests[gitDir] = true
        gitStatus = await git.exec('status --porcelain',{cwd:gitDir})
        delete this.statusRequests[gitDir]
        if (gitStatus.startsWith('fatal:'))
        {
            delete this.statusAgain[gitDir]
            return status
        }
        lines = gitStatus.split('\n')
        dirSet = new Set
        while (line = lines.shift())
        {
            rel = line.slice(3)
            file = slash.path(gitDir,rel)
            while ((rel = slash.dir(rel)) !== '')
            {
                dirSet.add(rel)
            }
            header = line.slice(0,2)
            switch (header)
            {
                case ' D':
                    status.deleted.push(file)
                    break
                case 'MM':
                case 'M ':
                case ' M':
                    status.changed.push(file)
                    break
                case '??':
                    status.added.push(file)
                    break
            }

        }
        status.dirs = Array.from(dirSet).map(function (d)
        {
            return slash.path(gitDir,d)
        })
        var list = ['changed','added','deleted']
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            key = list[_a_]
            var list1 = _k_.list(status[key])
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                file = list1[_b_]
                status.files[file] = key
            }
        }
        post.emit('git.status',status)
        this.statusCache[gitDir] = status
        if (this.statusAgain[gitDir])
        {
            delete this.statusAgain[gitDir]
            await git.status(gitDir)
        }
        return status
    }

    git["diff"] = async function (file)
    {
        var after, afterSplit, before, change, diff, gitDir, i, line, lines, newLines, numNew, numOld, oldLines, status, x, _246_55_, _247_48_

        gitDir = await git.dir(file)
        await watcher.snapshot(file)
        diff = await git.exec(`--no-pager diff HEAD --no-color -U0 --ignore-blank-lines ${file}`,{cwd:gitDir,allowFail:true})
        if (!!_k_.empty(diff))
        {
            diff = await git.exec(`--no-pager diff --no-color -U0 --ignore-blank-lines ${file}`,{cwd:gitDir})
            diff += await git.exec(`--no-pager diff --staged --no-color -U0 --ignore-blank-lines ${file}`,{cwd:gitDir})
        }
        status = {file:file,changes:[]}
        lines = diff.split('\n')
        while (line = lines.shift())
        {
            if (line.startsWith('new file mode'))
            {
                status.newFile = true
            }
            if (line.startsWith('@@'))
            {
                ;[x,before,after] = line.split(' ')
                afterSplit = after.split(',')
                numOld = parseInt(((_246_55_=before.split(',')[1]) != null ? _246_55_ : 1))
                numNew = parseInt(((_247_48_=afterSplit[1]) != null ? _247_48_ : 1))
                change = {line:parseInt(afterSplit[0])}
                oldLines = []
                for (i = 0; i < numOld; i++)
                {
                    oldLines.push(lines.shift().slice(1))
                }
                while (_k_.first(lines)[0] === '\\')
                {
                    lines.shift()
                }
                newLines = []
                for (i = 0; i < numNew; i++)
                {
                    newLines.push(lines.shift().slice(1))
                }
                while (_k_.first(lines)[0] === '\\')
                {
                    lines.shift()
                }
                if (oldLines.length)
                {
                    change.old = oldLines
                }
                if (newLines.length)
                {
                    change.new = newLines
                }
                if (numOld && numNew)
                {
                    change.mod = []
                    for (i = 0; i < _k_.min(numOld,numNew); i++)
                    {
                        change.mod.push({old:change.old[i],new:change.new[i]})
                    }
                }
                if (numOld > numNew)
                {
                    change.del = []
                    for (i = numNew; i < numOld; i++)
                    {
                        change.del.push({old:change.old[i]})
                    }
                }
                else if (numNew > numOld)
                {
                    change.add = []
                    for (i = numOld; i < numNew; i++)
                    {
                        change.add.push({new:change.new[i]})
                    }
                }
                status.changes.push(change)
            }
        }
        post.emit('git.diff',status)
        return status
    }

    git["patch"] = async function (rev)
    {
        var currentFile, diffgit, gitDir, patch, patches, r

        currentFile = ked.currentFile
        gitDir = await git.dir(currentFile)
        patch = await git.exec(`--no-pager diff ${rev}^..${rev} --no-color -U0 --ignore-blank-lines`,{cwd:gitDir})
        patch = '\n' + patch
        patches = []
        var list = _k_.list(patch.split('\ndiff --git '))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            diffgit = list[_a_]
            if (_k_.empty(diffgit))
            {
                continue
            }
            try
            {
                r = kermit(`diff --git ●path
index ●refs
--- ●srcfile
+++ ●tgtfile
■changes
    @@ ●lineinfo @@
    ■changedlines
        ●type ◯line`,'diff --git ' + diffgit)
                patches = patches.concat(r)
            }
            catch (err)
            {
                true
            }
        }
        return patches
    }

    git["history"] = async function (path)
    {
        var args, currentFile, cwd, history

        args = ["--no-pager","log","--name-status","--no-color","'--pretty=format:Commit: %H%nAuthor: %an <%ae>%nDate: %ad%nMessage: %s'",'.']
        if (path)
        {
            args.push(path)
            cwd = slash.dir(path)
        }
        else
        {
            currentFile = ked.currentFile
            cwd = await git.dir(currentFile)
        }
        history = await git.exec(args.join(' '),{cwd:cwd})
        return kermit(`Commit:  ●commit
Author:  ●author
Date:    ●date
Message: ●msg
■files
    ●type ●path`,history)
    }

    return git
})()

export default git;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ2l0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2dpdC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ1UsVUFBQTtJQUFNO0lBQU07SUFBSztJQUFPO0lBQUk7O09BRWxDLG9CQUFBO09BQWMsU0FBQTtPQUFHLFNBQUE7OztBQUNwQixPQUFEOztJQUVJLEtBQUM7SUFDRCxLQUFDO0lBQ0QsS0FBQztJQUNELEtBQUM7SUFDRCxLQUFDLGdCQUFhO2FBRWQ7Ozs7O1FBRUksS0FBQztRQUVELEtBQUssR0FBRyxrQkFBa0IsS0FBQztRQUMzQixLQUFLLEdBQUcsY0FBa0IsS0FBQzs7O21CQUUvQjs7UUFFSSxLQUFLLGVBQWUsa0JBQWtCLEtBQUM7UUFDdkMsS0FBSyxlQUFlLGNBQWtCLEtBQUM7ZUFFdkMsSUFBSTs7O0lBRVIsS0FBQzs7OzthQUVPLFFBQWMsSUFBSTs7WUFBYixRQUFTLElBQUk7WUFDbEIsYUFBYTs7ZUFFakIsSUFBSTs7O21CQUVSLHFDQUFrQjs7OztRQUVkLGVBQVUsSUFBSSxJQUFJO3VCQUVULG9CQUFXLE9BQWMsS0FBQzs7bUJBQy9CLEtBQUMsUUFBUSxLQUFLLE1BQU0sS0FBSyxPQUFPOzs7O21CQUl4QywyQkFBYzs7OztZQUNMLE1BQU0sS0FBSyxLQUFLLFVBQVM7Ozs7NEJBRWhCLEtBQUM7OztZQUFYO1lBRUEsT0FBTyxNQUFNLElBQUk7Z0JBRWQsU0FBUSxPQUFPLEtBQUssS0FBSyxXQUFXLE9BQU87O2dCQUMxQyxJQUFJLGVBQWU7Ozs7O0lBRS9CLEtBQUMsNkJBQWdCOztZQUUwQixJQUFJLGFBQWE7O1lBQXhELGFBQWEsSUFBSSxhQUFhOztlQUU5QixJQUFJLGFBQWEsUUFBUTs7bUJBQWUsSUFBSSxVQUFVO3VCQUFNLElBQUk7OztJQUVwRSxLQUFDLDhCQUFXOztlQUVELElBQUksYUFBYTtxQkFFdEIsSUFBSSxPQUFPOzs7SUFFakIsS0FBQyx3QkFBSzs7cUJBQVcsSUFBSSxJQUFJOzs7SUFFekIsS0FBQyx5QkFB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
