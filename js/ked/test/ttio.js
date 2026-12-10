var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var c, cell, ch, clicks, grid, id, ids, img, keys, out, pasteKeys, places, s, seqs, t, v, written

import ttio from "../view/screen/ttio.js"
import screen from "../view/screen/screen.js"
import cells from "../view/screen/cells.js"
import vterm from "../view/screen/vterm.js"

import keyscript from "../util/keyscript.js"


pasteKeys = function (chunks)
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
        compare(t.written(),'\x1b[?2026h\x1b[?2026l')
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

cell = function ()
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHRpby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC90dGlvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQ3FCLFdBQVI7T0FBYSxhQUFiO09BQW9CLFlBQXBCO09BQTBCLFlBQTFCOztPQUNRLGdCQUFkOzs7QUFFUCxzQkFBYTs7OztJQUVULFFBQVEsTUFBSyxTQUFTLEtBQUssTUFBTTtJQUNqQyxTQUFTO0lBQ1Q7SUFFQSxFQUFFLEdBQUc7O2VBQVcsVUFBVTs7SUFDMUIsRUFBRSxHQUFHLGdCQUFPLE9BQU07O2VBQVUsS0FBSyxNQUFNLE1BQU0sTUFBTTs7d0JBRXRDOzs7UUFBVDtRQUNBLEVBQUUsT0FBTyxPQUFPLEtBQUssTUFBTTs7WUFFM0IsT0FBUSxPQUFRLEtBQU07Ozs7OztRQU10QixRQUFRLE1BQUssU0FBUyxLQUFLLE1BQU07UUFDeEIsUUFBVCxFQUFFLFFBQVUsR0FBRztRQUNmLEVBQUU7UUFDRixFQUFFO1FBQ1UsUUFBWixFQUFFLFVBQVk7UUFFZCxPQUFPLEVBQUUsVUFBVSxPQUFPLEtBQUs7UUFDbkIsUUFBWixLQUFLLE9BQVM7UUFDRixRQUFaLEtBQUssR0FBRyxJQUFNO1FBQ0YsUUFBWixLQUFLLEdBQUcsSUFBTTtRQUVkLE9BQU8sRUFBRSxVQUFVLE9BQU8sS0FBSztRQUNuQixRQUFaLEtBQUssT0FBUztRQUNGLFFBQVosS0FBSyxHQUFHLElBQU07UUFDRixRQUFaLEtBQUssR0FBRyxJQUFNOzs7O1FBSXlDLFFBQXZELFdBQVcsdUNBQXVDLE9BQVMsSUFBSTtRQUNELFFBQTlELFdBQVcseUJBQXlCLGVBQWUsTUFBTSxPQUFTLElBQUksTUFBTSxJQUFJOzs7O1FBSWhGLFFBQVEsTUFBSyxTQUFTLEtBQUssTUFBTTtRQUNqQyxFQUFFLFVBQVUsR0FBRztRQUVmLE9BQU8sR0FBRztRQUVWLEVBQUUsU0FBUyxJQUFJLEVBQUUsRUFBRSxLQUFLLEtBQUssS0FBSyxLQUFLO1FBQ3ZDLEVBQUUsU0FBUyxJQUFJLEVBQUUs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
