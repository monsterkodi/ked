var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var astronaut


astronaut = (function ()
{
    function astronaut ()
    {}

    astronaut["WHITE"] = [240,242,246]
    astronaut["ORANGE"] = [235,72,28]
    astronaut["BONE"] = [74,78,90]
    astronaut["VISOR"] = [8,9,13]
    astronaut["FAR"] = 6
    astronaut["SIZE"] = 5.6
    astronaut["NEAR"] = 0.0015
    astronaut["add"] = function (a, b, f = 1)
    {
        return [a[0] + b[0] * f,a[1] + b[1] * f,a[2] + b[2] * f]
    }

    astronaut["fract"] = function (v)
    {
        return v - Math.floor(v)
    }

    astronaut["apply"] = function (m, v)
    {
        return [m[0][0] * v[0] + m[1][0] * v[1] + m[2][0] * v[2],m[0][1] * v[0] + m[1][1] * v[1] + m[2][1] * v[2],m[0][2] * v[0] + m[1][2] * v[1] + m[2][2] * v[2]]
    }

    astronaut["times"] = function (a, b)
    {
        return b.map((function (column)
        {
            return this.apply(a,column)
        }).bind(this))
    }

    astronaut["euler"] = function (x, y, z)
    {
        var cx, cy, cz, mx, my, mz, sx, sy, sz

        ;[cx,sx] = [Math.cos(x * Math.PI / 180),Math.sin(x * Math.PI / 180)]
        ;[cy,sy] = [Math.cos(y * Math.PI / 180),Math.sin(y * Math.PI / 180)]
        ;[cz,sz] = [Math.cos(z * Math.PI / 180),Math.sin(z * Math.PI / 180)]
        mx = [[1,0,0],[0,cx,0 - sx],[0,sx,cx]]
        my = [[cy,0,sy],[0,1,0],[0 - sy,0,cy]]
        mz = [[cz,0 - sz,0],[sz,cz,0],[0,0,1]]
        return this.times(this.times(my,mx),mz)
    }

    astronaut["joint"] = function (parent, x, y, z)
    {
        return this.times(parent,this.euler(x,y,z))
    }

    astronaut["hash"] = function (p)
    {
        var a, b, c, d

        a = this.fract(p * 0.1031)
        b = this.fract(p * 0.1030)
        c = this.fract(p * 0.0973)
        d = a * (b + 33.33) + b * (c + 33.33) + c * (a + 33.33)
        a += d
        b += d
        c += d
        return [this.fract((a + b) * c),this.fract((a + c) * b),this.fract((b + c) * a)]
    }

    astronaut["still"] = function ()
    {
        var m

        m = this.euler(0,0,0)
        return this.skeleton({hip:m,torso:m,head:m,armL:m,armR:m,elbowL:m,elbowR:m,legL:m,legR:m,kneeL:m,kneeR:m})
    }

    astronaut["float"] = function (time)
    {
        var a, armL, armR, b, beat, hip, legL, legR, look, mix, nod, s0, s1, s2, s3, torso

        s0 = Math.sin(time * 0.125)
        s1 = Math.sin(time * 0.25)
        s2 = Math.sin(time * 0.5)
        s3 = Math.sin(time)
        beat = Math.floor(time * 0.6)
        mix = this.fract(time * 0.6)
        mix = mix * mix * (3 - 2 * mix)
        a = this.hash(beat)
        b = this.hash(beat + 1)
        nod = a[0] + (b[0] - a[0]) * mix
        look = a[1] + (b[1] - a[1]) * mix
        hip = this.euler(Math.sin(time * 0.1) * 15,0,Math.sin(time * 0.2) * 25)
        torso = this.joint(hip,s2 * 15,s1 * 35,0)
        armL = this.joint(torso,0,30 - s3 * 20,-30 - s1 * 20)
        armR = this.joint(torso,0,-30 - s3 * 20,30 - s1 * 20)
        legL = this.joint(hip,0,s0 * 20,-20 + s1 * 20)
        legR = this.joint(hip,0,s2 * 20,20 + s1 * 20)
        return this.skeleton({hip:hip,torso:torso,head:this.joint(torso,10 - 20 * nod,20 - 40 * look,0),armL:armL,armR:armR,elbowL:this.joint(armL,-60 + s1 * 30,0,0),elbowR:this.joint(armR,-60 - s2 * 30,0,0),legL:legL,legR:legR,kneeL:this.joint(legL,60 - s1 * 30,0,0),kneeR:this.joint(legR,60 + s2 * 30,0,0)})
    }

    astronaut["skeleton"] = function (m)
    {
        var arm, belly, chest, elbow, face, grip, hand, heel, hip, joint, knee, leg, neck, pose, shoulder, side, skull, thigh

        hip = this.add([0,0,0],m.hip[1],-1)
        belly = this.add(hip,m.hip[1],1.5)
        chest = this.add(belly,m.torso[1],0.3)
        neck = this.add(chest,m.torso[1])
        skull = this.add(neck,m.head[1])
        face = this.add(this.add(skull,m.head[2],-0.5),m.head[1],0.25)
        pose = {hip:hip,belly:belly,ring:this.add(belly,m.torso[2],-1.27),front:m.torso[2],skull:skull,face:face,limbs:[],hands:[],feet:[]}
        var list = [[1,m.armL,m.elbowL,m.legL,m.kneeL],[-1,m.armR,m.elbowR,m.legR,m.kneeR]]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            side = list[_a_][0]
            arm = list[_a_][1]
            elbow = list[_a_][2]
            leg = list[_a_][3]
            knee = list[_a_][4]
            shoulder = this.add(chest,m.torso[0],side * 1.2)
            joint = this.add(this.add(shoulder,arm[0],side * 0.45),arm[1],-1.2)
            hand = this.add(joint,elbow[1],-1.75)
            grip = this.add(this.add(hand,elbow[1],-0.2),elbow[0],side * -0.2)
            pose.limbs.push(this.limb(shoulder,joint,arm[0],elbow[1],side))
            pose.hands.push({at:hand,from:this.add(grip,elbow[2],-1),to:this.add(grip,elbow[2],1)})
            thigh = this.add(this.add(hip,m.hip[0],side * 0.3),m.hip[1],-0.1)
            joint = this.add(this.add(thigh,leg[0],side * 0.45),leg[1],-1.2)
            heel = this.add(joint,knee[1],-1.9)
            pose.limbs.push(this.limb(thigh,joint,leg[0],knee[1],side))
            pose.feet.push({heel:heel,toe:this.add(heel,knee[2],-0.75),sole:this.add(heel,knee[1],-0.3),up:knee[1]})
            if (side === 1)
            {
                pose.left = shoulder
            }
            if (side === -1)
            {
                pose.right = shoulder
            }
        }
        return pose
    }

    astronaut["limb"] = function (start, joint, x, up, side)
    {
        return {a:this.add(start,x,side * 0.15),b:joint,c:this.add(joint,up,-0.2),d:this.add(joint,up,-1)}
    }

    astronaut["sphere"] = function (x, y, z, a, r)
    {
        return Math.hypot(x - a[0],y - a[1],z - a[2]) - r
    }

    astronaut["capsule"] = function (x, y, z, a, b, r)
    {
        var dx, dy, dz, px, py, pz, t

        dx = b[0] - a[0]
        dy = b[1] - a[1]
        dz = b[2] - a[2]
        px = x - a[0]
        py = y - a[1]
        pz = z - a[2]
        t = Math.max(0,Math.min(1,(dx * px + dy * py + dz * pz) / (dx * dx + dy * dy + dz * dz)))
        px -= t * dx
        py -= t * dy
        pz -= t * dz
        return Math.sqrt(px * px + py * py + pz * pz) - r
    }

    astronaut["plane"] = function (x, y, z, a, n)
    {
        return n[0] * (x - a[0]) + n[1] * (y - a[1]) + n[2] * (z - a[2])
    }

    astronaut["torus"] = function (x, y, z, a, n, wide, thin)
    {
        var far, up

        up = this.plane(x,y,z,a,n)
        far = Math.sqrt(Math.max(0,(x - a[0]) ** 2 + (y - a[1]) ** 2 + (z - a[2]) ** 2 - up * up))
        return Math.hypot(far - wide,up) - thin
    }

    astronaut["join"] = function (a, b, k)
    {
        var h

        h = Math.max(0,Math.min(1,0.5 + 0.5 * (b - a) / k))
        return b + (a - b) * h - k * h * (1 - h)
    }

    astronaut["carve"] = function (a, b, k)
    {
        var h

        h = Math.max(0,Math.min(1,0.5 - 0.5 * (b + a) / k))
        return a - (a + b) * h + k * h * (1 - h)
    }

    astronaut["trunk"] = function (x, y, z, pose)
    {
        var body

        if (pose.bare)
        {
            return 99
        }
        body = this.sphere(x,y,z,pose.belly,1.3)
        body = this.carve(body,this.torus(x,y,z,pose.ring,pose.front,0.45,0.07),0.15)
        body = this.join(body,this.sphere(x,y,z,pose.hip,0.9),0.15)
        return this.join(body,this.capsule(x,y,z,pose.left,pose.right,0.7),0.15)
    }

    astronaut["distance"] = function (x, y, z, pose)
    {
        var body, bone, foot, hand, limb, shoe, visor

        body = this.trunk(x,y,z,pose)
        var list = _k_.list(pose.feet)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            foot = list[_a_]
            shoe = this.capsule(x,y,z,foot.heel,foot.toe,0.7)
            body = Math.min(body,this.carve(shoe,this.plane(x,y,z,foot.sole,foot.up),0.3))
        }
        body = Math.min(body,this.sphere(x,y,z,pose.skull,1.6))
        body = this.carve(body,this.sphere(x,y,z,pose.face,1.2),0.5)
        var list1 = _k_.list(pose.hands)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            hand = list1[_b_]
            body = Math.min(body,this.sphere(x,y,z,hand.at,0.65))
        }
        var list2 = _k_.list(pose.hands)
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            hand = list2[_c_]
            body = this.carve(body,this.capsule(x,y,z,hand.from,hand.to,0.37),0.2)
        }
        bone = 99
        var list3 = _k_.list(pose.limbs)
        for (var _d_ = 0; _d_ < list3.length; _d_++)
        {
            limb = list3[_d_]
            bone = Math.min(bone,this.join(this.capsule(x,y,z,limb.a,limb.b,0.45),this.capsule(x,y,z,limb.c,limb.d,0.45),0.2))
        }
        visor = this.sphere(x,y,z,pose.skull,1.3)
        this.part = (body <= bone && body <= visor ? 'body' : (bone <= visor ? 'bone' : 'visor'))
        return Math.min(body,bone,visor)
    }

    astronaut["view"] = function (pitch, yaw)
    {
        var m

        m = this.euler(pitch,yaw,0)
        return {right:m[0].map(function (v)
        {
            return 0 - v
        }),up:m[1],into:m[2]}
    }

    astronaut["bare"] = function (pose)
    {
        return Object.assign({},pose,{bare:true,limbs:[],hands:[],feet:[]})
    }

    astronaut["outline"] = function (pose, view)
    {
        var flat, foot, hand, limb, list

        flat = (function (a, b, r)
        {
            return {u:this.plane(a[0],a[1],a[2],[0,0,0],view.right),v:0 - this.plane(a[0],a[1],a[2],[0,0,0],view.up),x:this.plane(b[0],b[1],b[2],a,view.right),y:0 - this.plane(b[0],b[1],b[2],a,view.up),r:r + 0.06}
        }).bind(this)
        list = [flat(pose.skull,pose.skull,1.6)]
        if (pose.bare)
        {
            return list
        }
        list.push(flat(pose.belly,pose.belly,1.3))
        list.push(flat(pose.hip,pose.hip,0.9))
        list.push(flat(pose.left,pose.right,0.7))
        var list1 = _k_.list(pose.limbs)
        for (var _a_ = 0; _a_ < list1.length; _a_++)
        {
            limb = list1[_a_]
            list.push(flat(limb.a,limb.b,0.45))
            list.push(flat(limb.c,limb.d,0.45))
        }
        var list2 = _k_.list(pose.hands)
        for (var _b_ = 0; _b_ < list2.length; _b_++)
        {
            hand = list2[_b_]
            list.push(flat(hand.at,hand.at,0.65))
        }
        var list3 = _k_.list(pose.feet)
        for (var _c_ = 0; _c_ < list3.length; _c_++)
        {
            foot = list3[_c_]
            list.push(flat(foot.heel,foot.toe,0.7))
        }
        return list
    }

    astronaut["covers"] = function (outline, u, v)
    {
        var du, dv, o, t

        var list = _k_.list(outline)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            o = list[_a_]
            du = u - o.u
            dv = v - o.v
            t = Math.max(0,Math.min(1,(du * o.x + dv * o.y) / (o.x * o.x + o.y * o.y + 0.000001)))
            du -= t * o.x
            dv -= t * o.y
            if (du * du + dv * dv < o.r * o.r)
            {
                return true
            }
        }
        return false
    }

    astronaut["spot"] = function (u, v, pose, view, outline, suit)
    {
        var d, high, i, into, part, q, right, t, up, x, y, z

        if (!this.covers(outline,u,v))
        {
            return null
        }
        ;({right, up, into} = view)
        x = u * right[0] - v * up[0] - this.FAR * into[0]
        y = u * right[1] - v * up[1] - this.FAR * into[1]
        z = u * right[2] - v * up[2] - this.FAR * into[2]
        q = u * u + v * v
        if (q > this.SIZE * this.SIZE)
        {
            return null
        }
        t = this.FAR - Math.sqrt(this.SIZE * this.SIZE - q)
        for (i = 0; i < 72; i++)
        {
            d = this.distance(x + t * into[0],y + t * into[1],z + t * into[2],pose)
            if (d < this.NEAR)
            {
                break
            }
            t += d
            if (t > this.FAR + this.SIZE)
            {
                return null
            }
        }
        if (d > 0.05)
        {
            return null
        }
        part = this.part
        for (i = 0; i < 3; i++)
        {
            t += this.distance(x + t * into[0],y + t * into[1],z + t * into[2],pose)
        }
        high = this.FAR - t
        switch (part)
        {
            case 'body':
                return [suit,high]

            case 'bone':
                return [this.BONE,high]

        }

        return [this.VISOR,high,0,0.9]
    }

    return astronaut
})()

export default astronaut;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYXN0cm9uYXV0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9hc3Ryb25hdXQua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7QUFDQyxhQUFEOzs7OztJQUVJLFdBQUMsV0FBUyxJQUFJLElBQUk7SUFDbEIsV0FBQyxZQUFTLElBQUksR0FBRztJQUNqQixXQUFDLFVBQVMsR0FBRyxHQUFHO0lBQ2hCLFdBQUMsV0FBUyxFQUFFLEVBQUU7SUFFZCxXQUFDLFFBQU07SUFDUCxXQUFDLFNBQU07SUFDUCxXQUFDLFNBQU07SUFJUCxXQUFDLGtCQUFPLEdBQUUsR0FBRSxJQUFFOztnQkFBTSxFQUFFLEtBQUcsRUFBRSxLQUFHLEVBQUUsRUFBRSxLQUFHLEVBQUUsS0FBRyxFQUFFLEVBQUUsS0FBRyxFQUFFLEtBQUc7OztJQUN0RCxXQUFDLG9CQUFPOztlQUFLLElBQUUsS0FBSyxNQUFNOzs7SUFFMUIsV0FBQyxvQkFBTyxHQUFFOztnQkFDTixFQUFFLEdBQUcsS0FBRyxFQUFFLEtBQUcsRUFBRSxHQUFHLEtBQUcsRUFBRSxLQUFHLEVBQUUsR0FBRyxLQUFHLEVBQUUsR0FDcEMsRUFBRSxHQUFHLEtBQUcsRUFBRSxLQUFHLEVBQUUsR0FBRyxLQUFHLEVBQUUsS0FBRyxFQUFFLEdBQUcsS0FBRyxFQUFFLEdBQ3BDLEVBQUUsR0FBRyxLQUFHLEVBQUUsS0FBRyxFQUFFLEdBQUcsS0FBRyxFQUFFLEtBQUcsRUFBRSxHQUFHLEtBQUcsRUFBRTs7O0lBR3hDLFdBQUMsb0JBQU8sR0FBRTs7ZUFBSyxFQUFFLGVBQUs7O21CQUFXLEtBQUMsTUFBTSxFQUFFOzs7O0lBRTFDLFdBQUMsb0JBQU8sR0FBRSxHQUFFOzs7O1VBRVAsR0FBRyxPQUFPLEtBQUssSUFBSSxJQUFFLEtBQUssS0FBRyxLQUFLLEtBQUssSUFBSSxJQUFFLEtBQUssS0FBRztVQUNyRCxHQUFHLE9BQU8sS0FBSyxJQUFJLElBQUUsS0FBSyxLQUFHLEtBQUssS0FBSyxJQUFJLElBQUUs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
