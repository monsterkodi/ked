var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var c, ch, clicks, dragged, frame, grid, i, id, ids, img, keys, names, out, p, places, s, same, seen, seqs, spots, t, v, written

import ttio from "../view/screen/ttio.js"
import screen from "../view/screen/screen.js"
import cells from "../view/screen/cells.js"
import vterm from "../view/screen/vterm.js"

import keyscript from "../util/keyscript.js"


function pasteKeys (chunks)
{
    var chunk, keys, pastes, t

    t = new ttio({headless:true,input:false})
    pastes = 0
    keys = []
    t.on('paste',function ()
    {
        return pastes += 1
    })
    t.on('key',function (combo, event)
    {
        return keys.push([combo,event.char])
    })
    var list = _k_.list(chunks)
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        chunk = list[_a_]
        t.onData(Buffer.from(chunk,'utf8'))
    }
    return {pastes:pastes,keys:keys}
}
toExport["ttio"] = async function ()
{
    await section("headless", async function ()
    {
        t = new ttio({headless:true,input:false})
        compare(t.cellsz,[10,20])
        t.syncStart()
        t.syncEnd()
        compare(t.written(),'')
        seqs = t.parseData(Buffer.from('\x1b[B\r'))
        compare(seqs.length,2)
        compare(seqs[0].csi,'B')
        compare(seqs[1].raw,'\r')
        seqs = t.parseData(Buffer.from('\x1bOP\x1b[B'))
        compare(seqs.length,2)
        compare(seqs[0].esc,'OP')
        compare(seqs[1].csi,'B')
    })
    await section("graphics replies", async function ()
    {
        compare(pasteKeys(['\x1b_Gi=101;ENOENT:no image\x1b\\x']).keys,[['x','x']])
        compare(pasteKeys(['\x1b_Gi=101;ENOENT:no ','image\x1b\\x','y']).keys,[['x','x'],['y','y']])
    })
    await section("hide and show images", async function ()
    {
        t = new ttio({headless:true,input:false})
        t.cellsz = [10,20]
        img = {id:41}
        t.placeImg(img,1,2,null,null,null,null,1000)
        t.placeImg(img,1,2,null,null,null,null,1000)
        compare((t.written().split('a=p').length - 1),1)
        img = {id:42}
        t.placeImg(img,1,2,null,null,null,null,1000)
        t.hideImg(img.id,img.pid)
        t.showImg(img.id,img.pid)
        compare((t.written().split('a=p').length - 1),3)
        compare(t.written().includes("a=p,i=42,p=1,X=0,Y=0,w=10,h=20,z=1000,C=1"),true)
        img = {id:43}
        t.placeImg(img,1,2,null,null,null,null,1000)
        t.hideImg(img.id,img.pid)
        t.removeImgs()
        t.placeImg(img,1,2,null,null,null,null,1000)
        compare((t.written().split('a=p').length - 1),4)
        img = {id:44}
        t.placeImg(img,1,2,null,null,null,null,1000)
        t.hideImg(img.id,img.pid)
        t.placeImg(img,1,2,null,null,null,null,1000)
        compare((t.written().split('a=p').length - 1),5)
        img = {id:45}
        t.placeImg(img,1,2,null,null,null,null,1000)
        t.hideImg(img.id,img.pid)
        t.removeImgs()
        t.removeImgs()
        t.out = []
        t.showImg(img.id,img.pid)
        compare(t.written().includes('a=p'),false)
    })
    await section("overlay colors", async function ()
    {
        t = new ttio({headless:true,input:false})
        t.cellsz = [10,20]
        t.placeImageOverlay(1,0,0,0,10,20)
        t.placeCellRectOverlay(2,0,0,0,10,20)
        compare((t.overlayID !== t.cellRectOverlayID),true)
        written = t.written()
        compare(written.includes(`a=p,i=${t.overlayID},p=1`),true)
        compare(written.includes(`a=p,i=${t.cellRectOverlayID},p=2`),true)
    }, true)
    await section("keys", async function ()
    {
        t = new ttio({headless:true,input:false})
        keys = []
        t.on('key',function (combo, event)
        {
            return keys.push([combo,event.char])
        })
        var list = ['a','b',' ','!']
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            ch = list[_b_]
            t.onData(Buffer.from(ch))
        }
        compare(keys,[['a','a'],['b','b'],[' ',' '],['!','!']])
        keys = []
        t.onData(Buffer.from('\x1b[B\x1b[B\r'))
        compare(keys,[['down',''],['down',''],['return','\n']])
        keys = []
        var list1 = ['A','b']
        for (var _c_ = 0; _c_ < list1.length; _c_++)
        {
            ch = list1[_c_]
            t.onData(Buffer.from(ch))
        }
        compare(keys,[['shift+a','A'],['b','b']])
        keys = []
        t.onData(Buffer.from('\x1b[104;1u'))
        t.onData(Buffer.from('\x1b[105u'))
        compare(keys,[['h','h'],['i','i']])
    })
    await section("backspace and delete keys", async function ()
    {
        names = function (chunks)
        {
            return pasteKeys(chunks).keys.map(function (k)
            {
                return k[0]
            })
        }
        compare(names(['\x7f','\x1b[3~','\x1b[127u','\x1b[127;5u','\x1b[3;3~']),['backspace','delete','backspace','ctrl+backspace','alt+delete'])
        compare(names([keyscript.bytes('backspace'),keyscript.bytes('delete')]),['backspace','delete'])
    })
    await section("mouse event", async function ()
    {
        t = new ttio({headless:true,input:false})
        t.cellsz = [10,20]
        clicks = []
        t.on('mouse',function (event)
        {
            return clicks.push(event)
        })
        t.onData(Buffer.from('\x1b[<0;100;80M'))
        compare(clicks.length,1)
        compare(clicks[0].type,'press')
        compare(clicks[0].button,'left')
        compare(clicks[0].cell,[10,4])
    })
    await section("a drag onto another monitor continues", async function ()
    {
        t = new ttio({headless:true,input:false})
        t.cellsz = [10,20]
        t.pixels = [2756,1968]
        seen = []
        t.on('mouse',function (event)
        {
            return seen.push(event.pixel)
        })
        dragged = function (...reports)
        {
            var report

            seen = []
            var list2 = _k_.list(reports)
            for (var _d_ = 0; _d_ < list2.length; _d_++)
            {
                report = list2[_d_]
                t.onData(Buffer.from(`\x1b[<${report}`))
            }
            return seen
        }
        compare(dragged('0;1309;1548M','32;866;2775M','32;5035;-2299M','32;5009;-2248M','0;5009;-2248m'),[[1309,1548],[866,2775],[866,2775],[840,2826],[840,2826]])
        compare(dragged('0;900;1900M','32;5035;-2299M','32;900;2700M','32;900;1800M'),[[900,1900],[900,1900],[900,2700],[900,1800]])
        compare(dragged('0;900;1900M','32;5035;-2299M','32;900;1800M','32;900;1700M'),[[900,1900],[900,1900],[900,1800],[900,1700]])
        compare(dragged('0;900;300M','32;900;-20M','32;900;-400M','0;900;-400m','35;900;1900M'),[[900,300],[900,-20],[900,-400],[900,-400],[900,1900]])
    })
    await section("terminal paste", async function ()
    {
        compare(pasteKeys(['\x1b[200~■\x1b[201~']),{pastes:1,keys:[]})
        compare(pasteKeys(['\x1b[200~a■b\x1b[201~']),{pastes:1,keys:[]})
        compare(pasteKeys(['\x1b[200~a','■b\x1b[20','1~']),{pastes:1,keys:[]})
        compare(pasteKeys(['\x1b[200~■\x1b[201~\x1b[B']),{pastes:1,keys:[['down','']]})
        compare(pasteKeys(['\x1b[200~a\x1b[201~\x1b[200~b\x1b[201~']),{pastes:2,keys:[]})
        compare(pasteKeys(['\x1b[200~a\x1b[Bb\x1b[201~']),{pastes:1,keys:[]})
        compare(pasteKeys(['ab\r']),{pastes:0,keys:[['a','a'],['b','b'],['return','\n']]})
    })
    await section("escape", async function ()
    {
        t = new ttio({headless:true,input:false})
        compare(t.parseEsc('c'),{key:'c',type:'press',combo:'alt+c',char:'c'})
        compare(t.parseEsc(','),{key:',',type:'press',combo:'alt+,',char:','})
        compare(t.parseEsc('C'),{key:'c',type:'press',combo:'alt+shift+c',char:'C'})
        compare(t.parseEsc('\\'),undefined)
    })
}
toExport["ttio"]._section_ = true
toExport["keyscript"] = async function ()
{
    compare(keyscript.bytes('down'),'\x1b[B')
    compare(keyscript.bytes('up'),'\x1b[A')
    compare(keyscript.bytes('left'),'\x1b[D')
    compare(keyscript.bytes('right'),'\x1b[C')
    compare(keyscript.bytes('return'),'\r')
    compare(keyscript.bytes('space'),' ')
    compare(keyscript.bytes('esc'),'\x1b[27u')
    compare(keyscript.bytes('ab'),'ab')
    compare(keyscript.bytes('a'),'a')
    compare(keyscript.bytes('cmd+o'),'\x1b[111;9u')
    compare(keyscript.bytes('ctrl+s'),'\x1b[115;5u')
    compare(keyscript.bytes('alt+r'),'\x1b[114;3u')
    compare(keyscript.bytes('shift+cmd+s'),'\x1b[115;10u')
    compare(keyscript.bytes('cmd+down'),'\x1b[1;9B')
    compare(keyscript.bytes('cmd+tab'),'\x1b[9;9u')
    compare(keyscript.bytes('cmd+foo'),'cmd+foo')
    compare(keyscript.bytes('o+'),'o+')
    compare(keyscript.bytes('\x1b[B'),'\x1b[B')
    compare(keyscript.script('cmd+o down'),'\x1b[111;9u\x1b[B')
    compare(keyscript.script('a b'),'ab')
    compare(keyscript.script('  '),'')
    compare(keyscript.steps('cmd+o down'),[['cmd+o','\x1b[111;9u'],['down','\x1b[B']])
    compare(keyscript.steps('ab'),[['a','a'],['b','b']])
    compare(keyscript.steps(''),[])
}
toExport["keyscript"]._section_ = true

function cell ()
{
    var c, s

    t = new ttio({headless:true,input:false,cols:20,rows:6})
    s = new screen(t)
    c = new cells(s)
    c.layout(2,1,10,4)
    return [s,c]
}
toExport["screen"] = async function ()
{
    await section("init clears the cells of the same grid", async function ()
    {
        t = new ttio({headless:true,input:false,cols:20,rows:6})
        s = new screen(t)
        grid = s.c
        s.set(2,1,'x',[1,2,3],[4,5,6])
        s.set_attr(2,1,'b',[7,8,9])
        s.c[1][2].mark = 'main'
        s.markBlock(3,1,2,1,0)
        s.init()
        compare((s.c === grid),true)
        compare(s.get_char(2,1),' ')
        compare(s.get_fg(2,1),[])
        compare(s.get_bg(2,1),[])
        compare(s.get_attr(2,1),[null,null])
        compare(s.c[1][2].mark,undefined)
        compare(s.blockAt(3,1),null)
        compare(s.frameBlocks,[])
        compare(Object.isFrozen(s.get_fg(0,0)),true)
    })
    await section("render writes a color once for equal neighbours", async function ()
    {
        t = new ttio({headless:true,input:false,cols:6,rows:1})
        s = new screen(t)
        s.set(0,0,'a',[9,9,9],[1,2,3])
        s.set(1,0,'b',[9,9,9],[1,2,3])
        s.set(2,0,'c',[9,9,9],[1,2,4])
        s.set(3,0,'d',[9,9,9],[1,2,3])
        s.set_attr(3,0,'b',null)
        s.set(4,0,'e',null,[1,2,3])
        out = s.renderString()
        compare(out.split('48;2;1;2;3m').length - 1,3)
        compare(out.split('48;2;1;2;4m').length - 1,1)
        compare(out.split('38;2;9;9;9m').length - 1,2)
        compare(out,'\x1b[H\x1b[48;2;1;2;3m\x1b[38;2;9;9;9mab\x1b[48;2;1;2;4mc\x1b[0m\x1b[1m\x1b[48;2;1;2;3m\x1b[38;2;9;9;9md\x1b[0m\x1b[48;2;1;2;3m\x1b[39me\x1b[49m ')
    })
    await section("render squiggles a ~ underline", async function ()
    {
        t = new ttio({headless:true,input:false,cols:2,rows:1})
        s = new screen(t)
        s.set(0,0,',',null,null)
        s.set_attr(0,0,'~',[255,0,0])
        compare(s.renderString().includes('\x1b[4:3m\x1b[58:2::255:0:0m'),true)
    })
    await section("a frame is one write, an unchanged frame none", async function ()
    {
        t = new ttio({headless:true,input:false,cols:6,rows:1})
        s = new screen(t)
        frame = function (char, extra)
        {
            t.out = []
            s.init()
            s.set(0,0,char,null,null)
            t.syncStart()
            if (extra)
            {
                t.write(extra)
            }
            s.render()
            t.syncEnd()
            return t.out
        }
        out = frame('a')
        compare(out.length,1)
        compare(out[0].startsWith('\x1b[?2026h'),true)
        compare(out[0].endsWith('\x1b[?2026l'),true)
        compare(out[0].includes('a'),true)
        compare(frame('a'),[])
        img = '\x1b_Gq=1,a=p,i=1,p=1,X=0,Y=0,w=1,h=1,z=1,C=1\x1b\\'
        compare(frame('a',img)[0].includes(img),true)
        compare(frame('a',img),[])
        compare(frame('a').length,1)
        t.write('\x1b[1;1Hz')
        compare(frame('a').length,1)
        compare(frame('a'),[])
        compare(frame('b')[0].includes('b'),true)
        t.out = []
        t.syncEnd()
        compare(t.out,['\x1b[?2026l'])
    })
    await section("init makes a new grid when the size changes", async function ()
    {
        t = new ttio({headless:true,input:false,cols:20,rows:6})
        s = new screen(t)
        grid = s.c
        t.size = [21,6]
        s.init()
        compare((s.c === grid),false)
        compare(s.c.length,6)
        compare(s.c[0].length,21)
    })
}
toExport["screen"]._section_ = true
toExport["cells"] = async function ()
{
    await section("marks and rows in cells coordinates", async function ()
    {
        ;[s,c] = cell()
        s.set_mark(3,2,'main')
        compare(c.get_mark(1,1),'main')
        compare(c.get_mark(0,1),undefined)
        compare(c.get_mark(20,1),undefined)
        s.set(0,2,'x',null,null)
        s.set(2,2,'a',null,null)
        s.set(4,2,'b',null,null)
        s.set(12,2,'y',null,null)
        compare(c.row(1),'a b')
        compare(c.row(0),'')
    })
    await section("rect", async function ()
    {
        ;[s,c] = cell()
        ids = c.draw_cell_rect({x:1,y:1,w:4,h:3})
        compare(ids.length,4)
        compare(c.cellRect,{x:1,y:1,w:4,h:3})
        places = new vterm(20,6).feed(s.t.written()).placements().map(function (img)
        {
            return [img.x,img.y]
        })
        compare(places,[[3,2],[3,2],[6,2],[3,4]])
        c.del_cell_rect(ids)
        compare((c.cellRect != null),false)
        compare(new vterm(20,6).feed(s.t.written()).placements(),[])
    })
    await section("tracked placements", async function ()
    {
        t = new ttio({headless:true,input:false,cols:20,rows:6})
        compare(t.placedImages(),[])
        t.place(7,2,4,2,{px:3,py:4,sy:60,pw:30,ph:40,z:1000})
        compare(t.placedImages(),[{i:7,p:2,x:4,y:2,h:40,px:3,py:4,pw:30,ph:40,sy:60,z:1000}])
        t.place(8,1,0,5,{pw:10,ph:20,z:5})
        compare(t.placedImages().map(function (img)
        {
            return [img.i,img.p,img.x,img.y]
        }),[[7,2,4,2],[8,1,0,5]])
        compare(new vterm(20,6).feed(t.written()).placements(),t.placedImages())
        t.hideOverlay(7,2)
        compare(t.placedImages().map(function (img)
        {
            return img.i
        }),[8])
        t.deleteAllImages()
        compare(t.placedImages(),[])
    })
    await section("tracked placements follow the terminal", async function ()
    {
        t = new ttio({headless:true,input:false,cols:20,rows:6})
        ids = function ()
        {
            return t.placedImages().map(function (img)
            {
                return img.i
            })
        }
        same = function ()
        {
            return _k_.eql(new vterm(20,6).feed(t.written()).placements(), t.placedImages())
        }
        for (id = 10; id <= 15; id++)
        {
            t.place(id,1,0,0,{pw:1,ph:1})
            t.place(id,2,0,1,{pw:1,ph:1})
        }
        compare(same(),true)
        t.deleteImage(10)
        t.hideImage(11)
        compare(ids(),[12,13,14,15,12,13,14,15])
        compare(same(),true)
        t.hideImagesInRange(12,12)
        t.deleteImagesInRange(14,99)
        compare(ids(),[13,13])
        compare(same(),true)
    })
    await section("only placements missing in the next frame are removed", async function ()
    {
        t = new ttio({headless:true,input:false,cols:20,rows:6})
        t.cellsz = [10,20]
        img = {id:46}
        spots = function ()
        {
            return t.placedImages().map(function (img)
            {
                return [img.x,img.y]
            })
        }
        frame = function (cells)
        {
            var x, y

            var list2 = _k_.list(cells)
            for (var _e_ = 0; _e_ < list2.length; _e_++)
            {
                x = list2[_e_][0]
                y = list2[_e_][1]
                t.placeImg(img,x,y,null,null,null,null,1000)
            }
            return t.removeImgs()
        }
        frame([[1,1],[2,1],[3,1]])
        compare(spots(),[[1,1],[2,1],[3,1]])
        frame([[1,1],[3,1],[4,1]])
        compare(spots(),[[1,1],[3,1],[4,1]])
        frame([])
        compare(spots(),[])
    })
    await section("vterm deletes placements by range", async function ()
    {
        v = new vterm(20,6)
        var list2 = [10,11,12,13]
        for (var _f_ = 0; _f_ < list2.length; _f_++)
        {
            id = list2[_f_]
            v.feed(`\x1b[2;3H\x1b_Gq=1,a=p,i=${id},p=1,X=0,Y=0,w=1,h=1,z=1,C=1\x1b\\`)
        }
        compare(v.placements().map(function (img)
        {
            return img.i
        }),[10,11,12,13])
        v.feed('\x1b_Gq=2,a=d,d=r,x=10,y=11\x1b\\')
        compare(v.placements().map(function (img)
        {
            return img.i
        }),[12,13])
        v.feed('\x1b_Gq=2,a=d,d=R,x=13,y=99\x1b\\')
        compare(v.placements().map(function (img)
        {
            return img.i
        }),[12])
        v.feed('\x1b_Gq=2,a=d,d=A\x1b\\')
        compare(v.placements(),[])
    })
    await section("vterm deletes one or all placements of an image", async function ()
    {
        v = new vterm(20,6)
        ids = function ()
        {
            return v.placements().map(function (img)
            {
                return [img.i,img.p]
            })
        }
        var list3 = [[7,1],[7,2],[7,3],[8,2]]
        for (var _10_ = 0; _10_ < list3.length; _10_++)
        {
            i = list3[_10_][0]
            p = list3[_10_][1]
            v.feed(`\x1b[2;3H\x1b_Gq=1,a=p,i=${i},p=${p},X=0,Y=0,w=1,h=1,z=1,C=1\x1b\\`)
        }
        v.feed('\x1b_Gq=1,a=d,d=i,i=7,p=2\x1b\\')
        compare(ids(),[[7,1],[7,3],[8,2]])
        v.feed('\x1b_Gq=1,a=d,d=i,i=7,p=9\x1b\\')
        compare(ids(),[[7,1],[7,3],[8,2]])
        v.feed('\x1b_Gq=1,a=d,d=i,i=7\x1b\\')
        compare(ids(),[[8,2]])
    })
}
toExport["cells"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHRpby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC90dGlvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQ3FCLFdBQVI7T0FBYSxhQUFiO09BQW9CLFlBQXBCO09BQTBCLFlBQTFCOztPQUNRLGdCQUFkOzs7U0FFUCxXQUFhOzs7O0lBRVQsUUFBUSxNQUFLLFNBQVMsS0FBSyxNQUFNO0lBQ2pDLFNBQVM7SUFDVDtJQUVBLEVBQUUsR0FBRzs7ZUFBVyxVQUFVOztJQUMxQixFQUFFLEdBQUcsZ0JBQU8sT0FBTTs7ZUFBVSxLQUFLLE1BQU0sTUFBTSxNQUFNOzt3QkFFdEM7OztRQUFUO1FBQ0EsRUFBRSxPQUFPLE9BQU8sS0FBSyxNQUFNOztZQUUzQixPQUFRLE9BQVEsS0FBTTs7Ozs7O1FBTXRCLFFBQVEsTUFBSyxTQUFTLEtBQUssTUFBTTtRQUN4QixRQUFULEVBQUUsUUFBVSxHQUFHO1FBQ2YsRUFBRTtRQUNGLEVBQUU7UUFDVSxRQUFaLEVBQUUsVUFBWTtRQUVkLE9BQU8sRUFBRSxVQUFVLE9BQU8sS0FBSztRQUNuQixRQUFaLEtBQUssT0FBUztRQUNGLFFBQVosS0FBSyxHQUFHLElBQU07UUFDRixRQUFaLEtBQUssR0FBRyxJQUFNO1FBRWQsT0FBTyxFQUFFLFVBQVUsT0FBTyxLQUFLO1FBQ25CLFFBQVosS0FBSyxPQUFTO1FBQ0YsUUFBWixLQUFLLEdBQUcsSUFBTTtRQUNGLFFBQVosS0FBSyxHQUFHLElBQU07Ozs7UUFJeUMsUUFBdkQsV0FBVyx1Q0FBdUMsT0FBUyxJQUFJO1FBQ0QsUUFBOUQsV0FBVyx5QkFBeUIsZUFBZSxNQUFNLE9BQVMsSUFBSSxNQUFNLElBQUk7Ozs7UUFJaEYsUUFBUSxNQUFLLFNBQVMsS0FBSyxNQUFNO1FBQ2pDLEVBQUUsVUFBVSxHQUFHO1FBRWYsT0FBTyxHQUFHO1FBRVYsRUFBRSxTQUFTLElBQUksRUFBRSxFQUFFLEtBQUssS0FBSyxLQUFLLEtBQUs7UUFDdkMsRUFBRSxTQUFTLElBQUksRUFBRSxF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
