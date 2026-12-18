var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var c, ch, clicks, frame, grid, id, ids, img, keys, out, places, s, seqs, t, v, written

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
        t.setCursor(4,2)
        t.write('\x1b_Gq=1,a=p,i=7,p=2,X=3,Y=4,w=30,h=40,z=1000,C=1\x1b\\')
        compare(t.placedImages(),[{i:7,p:2,x:4,y:2,h:40,px:3,py:4,pw:30,ph:40,z:1000}])
        t.setCursor(0,5)
        t.write('\x1b_Gq=1,a=p,i=8,p=1,X=0,Y=0,w=10,h=20,z=5,C=1\x1b\\')
        compare(t.placedImages().map(function (img)
        {
            return [img.i,img.p,img.x,img.y]
        }),[[7,2,4,2],[8,1,0,5]])
        t.write('\x1b_Gq=1,a=d,d=i,i=7,p=2\x1b\\')
        compare(t.placedImages().map(function (img)
        {
            return img.i
        }),[8])
        t.write('\x1b_Gq=2,a=d,d=A\x1b\\')
        compare(t.placedImages(),[])
    })
    await section("tracked placements ignore the long writes", async function ()
    {
        t = new ttio({headless:true,input:false,cols:20,rows:6})
        t.setCursor(1,1)
        t.write('\x1b_Gq=1,a=p,i=3,p=1,X=0,Y=0,w=1,h=1,z=1,C=1\x1b\\' + 'x'.repeat(300))
        compare(t.placedImages(),[])
        t.write('\x1b_Gq=1,i=3,f=100,m=1;' + 'A'.repeat(300) + '\x1b\\')
        compare(t.placedImages(),[])
    })
    await section("vterm deletes placements by range", async function ()
    {
        v = new vterm(20,6)
        var list2 = [10,11,12,13]
        for (var _d_ = 0; _d_ < list2.length; _d_++)
        {
            id = list2[_d_]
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
}
toExport["cells"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHRpby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC90dGlvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQ3FCLFdBQVI7T0FBYSxhQUFiO09BQW9CLFlBQXBCO09BQTBCLFlBQTFCOztPQUNRLGdCQUFkOzs7U0FFUCxXQUFhOzs7O0lBRVQsUUFBUSxNQUFLLFNBQVMsS0FBSyxNQUFNO0lBQ2pDLFNBQVM7SUFDVDtJQUVBLEVBQUUsR0FBRzs7ZUFBVyxVQUFVOztJQUMxQixFQUFFLEdBQUcsZ0JBQU8sT0FBTTs7ZUFBVSxLQUFLLE1BQU0sTUFBTSxNQUFNOzt3QkFFdEM7OztRQUFUO1FBQ0EsRUFBRSxPQUFPLE9BQU8sS0FBSyxNQUFNOztZQUUzQixPQUFRLE9BQVEsS0FBTTs7Ozs7O1FBTXRCLFFBQVEsTUFBSyxTQUFTLEtBQUssTUFBTTtRQUN4QixRQUFULEVBQUUsUUFBVSxHQUFHO1FBQ2YsRUFBRTtRQUNGLEVBQUU7UUFDVSxRQUFaLEVBQUUsVUFBWTtRQUVkLE9BQU8sRUFBRSxVQUFVLE9BQU8sS0FBSztRQUNuQixRQUFaLEtBQUssT0FBUztRQUNGLFFBQVosS0FBSyxHQUFHLElBQU07UUFDRixRQUFaLEtBQUssR0FBRyxJQUFNO1FBRWQsT0FBTyxFQUFFLFVBQVUsT0FBTyxLQUFLO1FBQ25CLFFBQVosS0FBSyxPQUFTO1FBQ0YsUUFBWixLQUFLLEdBQUcsSUFBTTtRQUNGLFFBQVosS0FBSyxHQUFHLElBQU07Ozs7UUFJeUMsUUFBdkQsV0FBVyx1Q0FBdUMsT0FBUyxJQUFJO1FBQ0QsUUFBOUQsV0FBVyx5QkFBeUIsZUFBZSxNQUFNLE9BQVMsSUFBSSxNQUFNLElBQUk7Ozs7UUFJaEYsUUFBUSxNQUFLLFNBQVMsS0FBSyxNQUFNO1FBQ2pDLEVBQUUsVUFBVSxHQUFHO1FBRWYsT0FBTyxHQUFHO1FBRVYsRUFBRSxTQUFTLElBQUksRUFBRSxFQUFFLEtBQUssS0FBSyxLQUFLLEtBQUs7UUFDdkMsRUFBRSxTQUFTLElBQUksRUFBRSxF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
