var toExport = {}
var _k_ = {dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }}

var home, k, saved, user, v

import slash from "../slash.js"

toExport["slash"] = async function ()
{
    await section("normalize", async function ()
    {
        compare(slash.normalize('xyz'),'xyz')
        compare(slash.normalize('x/y/z'),'x/y/z')
        compare(slash.normalize('x\\y/z\\'),'x/y/z/')
        compare(slash.normalize('\\x\\y/z'),'/x/y/z')
        compare(slash.normalize('..\\x\\y/z'),'../x/y/z')
        compare(slash.normalize('./x\\y/z'),'./x/y/z')
        compare(slash.normalize('x/./z'),'x/z')
        compare(slash.normalize('x/../z'),'z')
        compare(slash.normalize('./x/y/z/../../a'),'./x/a')
        compare(slash.normalize('../up'),'../up')
        compare(slash.normalize('//'),'/')
        compare(slash.normalize('//././////././'),'/')
        compare(slash.normalize('./x/../../z'),'../z')
        compare(slash.normalize('./x/../../../y'),'../../y')
    })
    await section("path", async function ()
    {
        compare(slash.path(''),'')
        compare(slash.path(null),'')
        compare(slash.path(undefined),'')
        compare(slash.path('a','b','c'),'a/b/c')
        compare(slash.path('','','void','',''),'void')
        compare(slash.path('','','oops','','alla'),'oops/alla')
        compare(slash.path('C:\\FOO','.\\BAR','that\\sucks'),'C:/FOO/BAR/that/sucks')
        compare(slash.path('~'),'~')
        compare(slash.path('/'),'/')
        compare(slash.path('./'),'./')
        compare(slash.path('../'),'../')
        compare(slash.path('.././'),'../')
        compare(slash.path('./relative'),'./relative')
        compare(slash.path('../parent'),'../parent')
        compare(slash.path('.././././'),'../')
        compare(slash.path('//'),'/')
        compare(slash.path('C:/'),'C:/')
        compare(slash.path('C://'),'C:/')
        compare(slash.path('C:'),'C:/')
        compare(slash.path('C:\\'),'C:/')
        compare(slash.path('C:/some/path/on.c'),'C:/some/path/on.c')
        compare(slash.path("C:\\"),"C:/")
        compare(slash.path("C:/"),"C:/")
        compare(slash.path("C://"),"C:/")
        compare(slash.path("C:"),"C:/")
        compare(slash.path("C:\\Back\\Slash\\Crap"),"C:/Back/Slash/Crap")
        compare(slash.path("C:\\Back\\Slash\\Crap\\..\\..\\To\\The\\..\\Future"),"C:/Back/To/Future")
    })
    await section("removeDrive", async function ()
    {
        compare(slash.removeDrive('/some/path'),'/some/path')
        compare(slash.removeDrive('c:/some/path'),'/some/path')
        compare(slash.removeDrive('c:\\some\\path'),'/some/path')
        compare(slash.removeDrive('c:/'),'/')
        compare(slash.removeDrive('c:\\'),'/')
        compare(slash.removeDrive('c:'),'/')
        compare(slash.removeDrive('/'),'/')
    })
    await section("isRoot", async function ()
    {
        compare(slash.isRoot('C:/'),true)
        compare(slash.isRoot('D:'),true)
        compare(slash.isRoot('/'),true)
        compare(slash.isRoot('/a'),false)
        compare(slash.isRoot('c:/a'),false)
        compare(slash.isRoot('C:\\a'),false)
    })
    await section("parse", async function ()
    {
        compare(slash.parse('/a/b/c.txt'),{path:'/a/b/c.txt',dir:'/a/b',file:'c.txt',name:'c',ext:'txt'})
        compare(slash.parse('/a/b/c'),{path:'/a/b/c',dir:'/a/b',file:'c',name:'c',ext:''})
        compare(slash.parse('/a/b/c/'),{path:'/a/b/c',dir:'/a/b',file:'c',name:'c',ext:''})
        compare(slash.parse('/a'),{path:'/a',dir:'/',file:'a',name:'a',ext:''})
        user = slash.user()
        compare(slash.parse('~'),{path:'~',dir:slash.dir(slash.home()),file:user,name:user,ext:''})
        if (slash.win())
        {
            compare(slash.parse('c:').root,'c:/')
            compare(slash.parse('c:').dir,'c:/')
        }
    })
    await section("dir", async function ()
    {
        compare(slash.dir('/some/path/file.txt'),'/some/path')
        compare(slash.dir('/some/dir/'),'/some')
        compare(slash.dir('/some/dir'),'/some')
        compare(slash.dir('some/dir/'),'some')
        compare(slash.dir('some/dir'),'some')
        compare(slash.dir('/some/'),'/')
        compare(slash.dir('/some'),'/')
        compare(slash.dir('./rel'),'.')
        compare(slash.dir('./rel/ative'),'./rel')
        compare(slash.dir('../..'),'..')
        compare(slash.dir('.'),'')
        compare(slash.dir('..'),'')
        compare(slash.dir('./'),'')
        compare(slash.dir('../'),'')
        compare(slash.dir('~'),slash.dir(slash.home()))
        compare(slash.dir('~/'),slash.dir(slash.home()))
        if (slash.win())
        {
            compare(slash.dir('C:/'),'')
            compare(slash.dir('C:/'),'')
            compare(slash.dir('C:/Back'),'C:/')
            compare(slash.dir('D:\\Back'),'D:/')
        }
    })
    await section("pathlist", async function ()
    {
        slash.logErrors = false
        compare(slash.pathlist(''),[])
        slash.logErrors = true
        compare(slash.pathlist('/some/path.txt'),['/','/some','/some/path.txt'])
        compare(slash.pathlist('/'),['/'])
        compare(slash.pathlist('.'),['.'])
        compare(slash.pathlist('/c/Slash'),['/','/c','/c/Slash'])
        compare(slash.pathlist('\\d\\Slash'),['/','/d','/d/Slash'])
        compare(slash.pathlist('~'),['~'])
        compare(slash.pathlist('~/p/in/../home'),['~','~/p','~/p/home'])
        if (slash.win())
        {
            compare(slash.pathlist('C:\\Back\\Slash\\'),['C:/','C:/Back','C:/Back/Slash'])
            compare(slash.pathlist('C:/Slash'),['C:/','C:/Slash'])
        }
    })
    await section("name", async function ()
    {
        compare(slash.name('/some/path.txt'),'path')
    })
    await section("file", async function ()
    {
        compare(slash.file('/some/path.txt'),'path.txt')
        compare(slash.file('file:///files.css'),'files.css')
    })
    await section("ext", async function ()
    {
        compare(slash.ext('./none'),'')
        compare(slash.ext('./some.ext'),'ext')
        compare(slash.ext('./some.more.ext'),'ext')
    })
    await section("removeExt", async function ()
    {
        compare(slash.removeExt('./none'),'./none')
        compare(slash.removeExt('./some.ext'),'./some')
        compare(slash.removeExt('./some.more.ext'),'./some.more')
        compare(slash.removeExt('../none'),'../none')
        compare(slash.removeExt('../some.ext'),'../some')
        compare(slash.removeExt('../some.more.ext'),'../some.more')
        compare(slash.removeExt('none'),'none')
        compare(slash.removeExt('some.ext'),'some')
        compare(slash.removeExt('some.more.ext'),'some.more')
    })
    await section("splitExt", async function ()
    {
        compare(slash.splitExt('./none'),['./none',''])
        compare(slash.splitExt('./some.ext'),['./some','ext'])
        compare(slash.splitExt('./some.more.ext'),['./some.more','ext'])
        compare(slash.splitExt('/none'),['/none',''])
        compare(slash.splitExt('/some.ext'),['/some','ext'])
        compare(slash.splitExt('/some.more.ext'),['/some.more','ext'])
        compare(slash.splitExt('none'),['none',''])
        compare(slash.splitExt('some.ext'),['some','ext'])
        compare(slash.splitExt('some.more.ext'),['some.more','ext'])
    })
    await section("swapExt", async function ()
    {
        compare(slash.swapExt('./some','new'),'./some.new')
        compare(slash.swapExt('./some.ext','new'),'./some.new')
        compare(slash.swapExt('./some.more.ext','new'),'./some.more.new')
        compare(slash.swapExt('/some','new'),'/some.new')
        compare(slash.swapExt('/some.ext','new'),'/some.new')
        compare(slash.swapExt('/some.more.ext','new'),'/some.more.new')
        compare(slash.swapExt('some','new'),'some.new')
        compare(slash.swapExt('some.ext','new'),'some.new')
        compare(slash.swapExt('some.more.ext','new'),'some.more.new')
    })
    await section("home", async function ()
    {
        if (slash.win())
        {
            home = slash.path(process.env['HOMEDRIVE'] + process.env['HOMEPATH'])
        }
        else
        {
            home = process.env['HOME']
        }
        compare(slash.home(),home)
        compare(slash.tilde(home),'~')
        compare(slash.tilde(home + '/sub'),'~/sub')
        compare(slash.untilde('~/sub'),home + '/sub')
    })
    await section("tmpdir", async function ()
    {
        saved = {TMPDIR:process.env.TMPDIR,TEMP:process.env.TEMP,TMP:process.env.TMP}
        process.env.TMPDIR = '/var/folders/xy/T/'
        process.env.TEMP = '/temp'
        compare(slash.tmpdir(),'/var/folders/xy/T')
        delete process.env.TMPDIR
        compare(slash.tmpdir(),'/temp')
        delete process.env.TEMP
        process.env.TMP = '/tmp2'
        compare(slash.tmpdir(),'/tmp2')
        delete process.env.TMP
        compare(slash.tmpdir(),((slash.win() ? 'C:/Windows/Temp' : '/tmp')))
        globalThis.tmpDir = '/override'
        compare(slash.tmpdir(),'/override')
        compare(slash.dir(slash.tmpfile('txt')),'/override')
        delete globalThis.tmpDir
        for (k in saved)
        {
            v = saved[k]
            if ((v != null))
            {
                process.env[k] = v
            }
            else
            {
                delete process.env[k]
            }
        }
    })
    await section("unenv", async function ()
    {
        compare(slash.unenv('C:/$Recycle.bin'),'C:/$Recycle.bin')
        compare(slash.unenv('$HOME/test'),slash.path(process.env['HOME']) + '/test')
    })
    await section("unslash", async function ()
    {
        if (!slash.win())
        {
            compare(slash.unslash('/c/test'),'/c/test')
        }
        else
        {
            compare(slash.unslash('/c/test'),'C:\\test')
        }
    })
    await section("relative", async function ()
    {
        compare(slash.relative('\\test\\some\\path.txt','\\test\\some\\other\\path'),'../../path.txt')
        compare(slash.relative('/Users/kodi/s/konrad/app/js/coffee.js','/Users/kodi/s/konrad'),'app/js/coffee.js')
        compare(slash.relative('/some/path/on.c','/path/on.d'),'../../some/path/on.c')
        compare(slash.relative('\\some\\path\\on.c','\\path\\on.d'),'../../some/path/on.c')
        compare(slash.relative('\\some\\path','/some/path'),'.')
        compare(slash.relative('/Users/kodi/s/kakao/kakao.app/js/bin/kode/returner.js','/Users/kodi/s/kakao/kakao.app/js/bin/kode/test'),'../returner.js')
        if (slash.win())
        {
            compare(slash.relative('C:\\test\\some\\path.txt','C:\\test\\some\\other\\path'),'../../path.txt')
            compare(slash.relative('C:/Users/kodi/s/konrad/app/js/coffee.js','C:/Users/kodi/s/konrad'),'app/js/coffee.js')
            compare(slash.relative('C:\\some\\path','C:/some/path'),'.')
            compare(slash.relative('C:/some/path/on.c','D:/path/on.d'),'C:/some/path/on.c')
            compare(slash.relative('C:\\some\\path\\on.c','D:\\path\\on.d'),'C:/some/path/on.c')
        }
    })
    await section("absolute", async function ()
    {
        compare(slash.absolute('/some/path'),'/some/path')
        compare(slash.absolute('./child','/parent'),'/parent/child')
        compare(slash.untilde('~/child'),slash.home() + '/child')
        compare(slash.absolute('~/child'),slash.home() + '/child')
    })
    await section("split", async function ()
    {
        compare(slash.split('/c/users/home/'),['c','users','home'])
        compare(slash.split("d/users/home"),['d','users','home'])
        compare(slash.split("c:/some/path"),['c:','some','path'])
        compare(slash.split('~/home/path'),['~','home','path'])
        compare(slash.split('d:\\some\\path\\'),['d:','some','path'])
    })
    await section("splitDrive", async function ()
    {
        compare(slash.splitDrive('/some/path'),['/some/path',''])
        compare(slash.splitDrive('c:/some/path'),['/some/path','c'])
        compare(slash.splitDrive('c:\\some\\path'),['/some/path','c'])
        compare(slash.splitDrive('c:\\'),['/','c'])
        compare(slash.splitDrive('c:'),['/','c'])
    })
    await section("splitFileLine", async function ()
    {
        compare(slash.splitFileLine('/some/path'),['/some/path',1,0])
        compare(slash.splitFileLine('/some/path:123'),['/some/path',123,0])
        compare(slash.splitFileLine('/some/path:123:15'),['/some/path',123,15])
        compare(slash.splitFileLine('c:/some/path:123'),['c:/some/path',123,0])
        compare(slash.splitFileLine('c:/some/path:123:15'),['c:/some/path',123,15])
    })
    await section("splitFilePos", async function ()
    {
        compare(slash.splitFilePos('/some/path'),['/some/path',[0,0]])
        compare(slash.splitFilePos('/some/path:123'),['/some/path',[0,122]])
        compare(slash.splitFilePos('/some/path:123:15'),['/some/path',[15,122]])
        compare(slash.splitFilePos('c:/some/path:123'),['c:/some/path',[0,122]])
        compare(slash.splitFilePos('c:/some/path:123:15'),['c:/some/path',[15,122]])
    })
    await section("joinFilePos", async function ()
    {
        compare(slash.joinFilePos('/some/path',[0,0]),'/some/path')
        compare(slash.joinFilePos('/some/path',[1,0]),'/some/path:1:1')
        compare(slash.joinFilePos('/some/path',[0,1]),'/some/path:2')
        compare(slash.joinFilePos('/some/path',[1,1]),'/some/path:2:1')
        compare(slash.joinFilePos('/some/path',[0,4]),'/some/path:5')
        compare(slash.joinFilePos('/some/path',[1,5]),'/some/path:6:1')
        compare(slash.joinFilePos('/some/path:23:45',[1,5]),'/some/path:6:1')
        compare(slash.joinFilePos('/some/path:23',[1,5]),'/some/path:6:1')
        compare(slash.joinFilePos('/some/path'),'/some/path')
        compare(slash.joinFilePos('/some/path',[]),'/some/path')
    })
    await section("joinFileLine", async function ()
    {
        compare(slash.joinFileLine('/some/path',1),'/some/path:1')
        compare(slash.joinFileLine('/some/path',4,0),'/some/path:4')
        compare(slash.joinFileLine('/some/path',5,1),'/some/path:5:1')
        compare(slash.joinFileLine('/some/path:23:45',5,1),'/some/path:5:1')
        compare(slash.joinFileLine('/some/path:23',5,1),'/some/path:5:1')
        compare(slash.joinFileLine('/some/path'),'/some/path')
        compare(slash.joinFileLine('/some/path',0),'/some/path')
    })
    await section("sameFilePos", async function ()
    {
        compare(slash.sameFilePos('/some/other/path:1','/some/path:1'),false)
        compare(slash.sameFilePos('/some/path:1','/some/path:2'),false)
        compare(slash.sameFilePos('/some/path:1:2','/some/path:1:3'),false)
        compare(slash.sameFilePos('/some/path:1:2','/some/path:1'),false)
        compare(slash.sameFilePos('/some/path:1:2','/some/path'),false)
        compare(slash.sameFilePos('/some/path:1:3','/some/path:1:3'),true)
        compare(slash.sameFilePos('/some/path:1:0','/some/path:1:0'),true)
        compare(slash.sameFilePos('/some/path:1:0','/some/path:1'),true)
        compare(slash.sameFilePos('/some/path:1:0','/some/path'),true)
    })
    await section("sameFileLine", async function ()
    {
        compare(slash.sameFileLine('/some/other/path:1','/some/path:1'),false)
        compare(slash.sameFileLine('/some/path:1','/some/path:2'),false)
        compare(slash.sameFileLine('/some/path:2:2','/some/path'),false)
        compare(slash.sameFileLine('/some/path:1:3','/some/path:1:3'),true)
        compare(slash.sameFileLine('/some/path:1:4','/some/path:1:0'),true)
        compare(slash.sameFileLine('/some/path:1:5','/some/path:1'),true)
        compare(slash.sameFileLine('/some/path:1:6','/some/path'),true)
    })
    await section("hasFilePos", async function ()
    {
        compare(slash.hasFilePos('some/path'),false)
        compare(slash.hasFilePos('some/path:1'),false)
        compare(slash.hasFilePos('some/path:1:0'),false)
        compare(slash.hasFilePos('some/path:1:1'),true)
        compare(slash.hasFilePos('some/path:2'),true)
        compare(slash.hasFilePos('some/path:2:0'),true)
        compare(slash.hasFilePos('some/path:2:2'),true)
    })
    await section("isRelative", async function ()
    {
        compare(slash.isRelative(_k_.dir()),false)
        compare(slash.isRelative('.'),true)
        compare(slash.isRelative('..'),true)
        compare(slash.isRelative('.././bla../../fark'),true)
        compare(slash.isRelative('..\\blafark'),true)
        if (slash.win())
        {
            compare(slash.isRelative('C:\\blafark'),false)
            compare(slash.isRelative('C:\\'),false)
            compare(slash.isRelative('C:/'),false)
            compare(slash.isRelative('C:'),false)
        }
    })
    await section("sanitize", async function ()
    {
        compare(slash.sanitize('a.b\n'),'a.b')
        compare(slash.sanitize('\n\n c . d  \n\n\n'),' c . d  ')
    })
    await section("contains", async function ()
    {
        compare(slash.contains('/c/users/home/','users'),true)
        compare(slash.contains('/home','hom'),false)
        compare(slash.contains('/abc.def/ghi.jkl','abc'),false)
        compare(slash.contains('/abc.def/ghi.jkl','def'),false)
        compare(slash.contains('/abc.def/ghi.jkl','ghi'),false)
        compare(slash.contains('/abc.def/ghi.jkl','jkl'),false)
        compare(slash.contains('/abc.def/ghi.jkl','abc.def'),true)
        compare(slash.contains('/abc.def/ghi.jkl','ghi.jkl'),true)
    })
}
toExport["slash"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2xhc2guanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva3hrL3Rlc3Qvc2xhc2gua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FDUyxZQUFBOzs7Ozs7UUFNbUMsUUFBcEMsTUFBTSxVQUFVLE9BQXNCO1FBQ0YsUUFBcEMsTUFBTSxVQUFVLFNBQXNCO1FBQ0YsUUFBcEMsTUFBTSxVQUFVLFlBQXNCO1FBQ0YsUUFBcEMsTUFBTSxVQUFVLFlBQXNCO1FBQ0YsUUFBcEMsTUFBTSxVQUFVLGNBQXNCO1FBQ0YsUUFBcEMsTUFBTSxVQUFVLFlBQXNCO1FBRUYsUUFBcEMsTUFBTSxVQUFVLFNBQXNCO1FBQ0YsUUFBcEMsTUFBTSxVQUFVLFVBQXNCO1FBQ0YsUUFBcEMsTUFBTSxVQUFVLG1CQUFzQjtRQUVGLFFBQXBDLE1BQU0sVUFBVSxTQUFzQjtRQUNGLFFBQXBDLE1BQU0sVUFBVSxNQUFzQjtRQUNGLFFBQXBDLE1BQU0sVUFBVSxrQkFBc0I7UUFDRixRQUFwQyxNQUFNLFVBQVUsZUFBc0I7UUFDRixRQUFwQyxNQUFNLFVBQVUsa0JBQXNCOzs7O1FBSUYsUUFBcEMsTUFBTSxLQUFLLElBQTJCO1FBQ0YsUUFBcEMsTUFBTSxLQUFLLE1BQTJCO1FBQ0YsUUFBcEMsTUFBTSxLQUFLLFdBQTJCO1FBQ0YsUUFBcEMsTUFBTSxLQUFLLElBQUksSUFBSSxLQUFtQjtRQUVGLFFBQXBDLE1BQU0sS0FBSyxHQUFHLEdBQUcsT0FBTyxHQUFHLElBQVc7UUFDRixRQUFwQyxNQUFNLEtBQUssR0FBRyxHQUFHLE9BQU8sR0FBRyxRQUFXO1FBRU8sUUFBN0MsTUFBTSxLQUFLLFVBQVUsU0FBUyxlQUFpQjtRQUVYLFFBQXBDLE1BQU0sS0FBSyxLQUEyQjtRQUNGLFFBQXBDLE1BQU0sS0FBSyxLQUEyQjtRQUNGLFFBQXBDLE1BQU0sS0FBSyxNQUEyQjtRQUNGLFFBQXBDLE1BQU0sS0FBSyxPQUEyQjtRQUNGLFFBQXBDLE1BQU0sS0FBSyxTQUEyQjtRQUNGLFFBQXBDLE1BQU0sS0FBSyxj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
