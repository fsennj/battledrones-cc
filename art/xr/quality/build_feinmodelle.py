"""Refine the eight existing collection studies in a separate Blender file."""
from math import cos, pi, sin, tau
from pathlib import Path
from random import Random

import bpy
from mathutils import Vector


ROOT = Path(__file__).resolve().parent
if not bpy.app.background:
    raise RuntimeError("Mit Blender --background starten.")
bpy.ops.wm.open_mainfile(filepath=str(ROOT / "ortsminiaturen.blend"))
scene = bpy.context.scene
rng = Random(417)


def color(hex_value):
    values = [v / 255 for v in bytes.fromhex(hex_value)]
    return tuple(v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4 for v in values)


def finish(name, tone, roughness=.65, metal=0, scale=0, grain=(1,1,1), relief=.006):
    mat = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    mat.use_nodes = True
    rgb = color(tone)
    mat.diffuse_color = (*rgb, 1)
    tree = mat.node_tree
    bsdf = tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*rgb, 1)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metal
    if scale:
        coord = tree.nodes.new("ShaderNodeTexCoord")
        stretch = tree.nodes.new("ShaderNodeVectorMath")
        stretch.operation = "MULTIPLY"
        stretch.inputs[1].default_value = grain
        tree.links.new(coord.outputs["Object"], stretch.inputs[0])
        noise = tree.nodes.new("ShaderNodeTexNoise")
        noise.inputs["Scale"].default_value = scale
        noise.inputs["Detail"].default_value = 2.8
        tree.links.new(stretch.outputs[0],noise.inputs["Vector"])
        ramp = tree.nodes.new("ShaderNodeValToRGB")
        spread = (.86,1.08) if name in ("chalk","snow","velvet","slate","oxide") else (.67,1.20)
        for element, factor in zip(ramp.color_ramp.elements, spread):
            element.color = (*[min(1,v*factor) for v in rgb],1)
        tree.links.new(noise.outputs["Fac"],ramp.inputs[0])
        tree.links.new(ramp.outputs[0],bsdf.inputs["Base Color"])
        bump = tree.nodes.new("ShaderNodeBump")
        bump.inputs["Strength"].default_value = .22
        bump.inputs["Distance"].default_value = relief
        tree.links.new(noise.outputs["Fac"],bump.inputs["Height"])
        tree.links.new(bump.outputs[0],bsdf.inputs["Normal"])
    return mat


for args in [
        ("rock","696b66",.92,0,9,(1,.8,2.1),.021),("chalk","e9dbc1",.76,0,38),
        ("timber","734b33",.64,0,11,(.34,1,6)),("honey","ac794c",.65,0,13,(.35,1,5)),
        ("base","a8a191",.9,0,20),("meadow","828f54",.91,0,18),("forest","385b49",.85),
        ("slate","485560",.67,0,30),("oxide","a34d37",.65,0,26),("copper","5f887c",.52,.23,20),
        ("water","306a76",.22,.28,7,(.45,4,1),.021),("snow","e8f3f8",.77,0,30),("ice","bbd4dd",.59),
        ("gold","edb943",.26,.73),("brass","b58b43",.32,.67),("silver","acb5ba",.29,.80),
        ("glass","436e80",.18,.48),("pine","43654c",.87),("tips","69835b",.87),
        ("leaf","779152",.86),("lichen","9fa475",.82),("rust","833e33",.78,.1,22),
        ("track","535755",.48,.59),("riverlight","82a8a8",.34,.24),("cedar","533c2e",.78,0,15,(.5,1,6)),
        ("edge","344751",.51,.29),("paper","dfdbcc",.6),("velvet","273a45",.91,0,13),
        ("flower","bd4051",.73),("stone1","aba494",.89,0,30),("stone2","b7ae9c",.87,0,33),
        ("stone3","978f81",.87,0,29),("firbark","554536",.9),("lampglass","ffc473",.29,.1)]:
    finish(*args)


class Parts:
    """Accumulate small solid components into one editable mesh per named assembly."""
    def __init__(self, name):
        self.name = name
        self.vertices, self.faces, self.colors = [], [], []

    def solid(self, verts, faces, mat):
        start = len(self.vertices)
        self.vertices.extend(verts)
        self.faces.extend(tuple(start+i for i in f) for f in faces)
        self.colors.extend([mat]*len(faces))

    def block(self, x,y,z,w,d,h,mat, angle=0):
        c,s = cos(angle),sin(angle)
        verts = [(x+i*c-j*s,y+i*s+j*c,z+k) for k in (0,h)
                 for i,j in ((-w/2,-d/2),(w/2,-d/2),(w/2,d/2),(-w/2,d/2))]
        self.solid(verts,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],mat)

    def beam(self,a,b,width,mat,depth=None):
        a,b=Vector(a),Vector(b)
        q=(b-a).to_track_quat("Z","Y")
        u=q @ Vector((width/2,0,0))
        v=q @ Vector((0,(depth or width)/2,0))
        self.solid([p+du*u+dv*v for p in (a,b) for du,dv in ((-1,-1),(1,-1),(1,1),(-1,1))],
                   [(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],mat)

    def lathe(self,x,y,profile,n,mat):
        verts=[(x+r*cos(tau*i/n),y+r*sin(tau*i/n),z) for r,z in profile for i in range(n)]
        faces=[tuple(reversed(range(n)))]
        for j in range(len(profile)-1):
            for i in range(n):
                a=j*n+i
                b=j*n+(i+1)%n
                faces.append((a,b,b+n,a+n))
        faces.append(tuple(range(len(verts)-n,len(verts))))
        self.solid(verts,faces,mat)

    def bake(self,coll,bevel=.006):
        mesh=bpy.data.meshes.new(self.name)
        mesh.from_pydata(self.vertices,[],self.faces)
        mesh.update()
        obj=bpy.data.objects.new(self.name,mesh)
        coll.objects.link(obj)
        slots = list(dict.fromkeys(self.colors))
        for mat in slots:
            mesh.materials.append(bpy.data.materials[mat])
        lookup={mat:i for i,mat in enumerate(slots)}
        for f,m in zip(mesh.polygons,self.colors,strict=True):
            f.material_index=lookup[m]
        soften(obj,bevel)
        return obj


def soften(obj,width):
    if width:
        bevel=obj.modifiers.new("Gebrochene Kanten","BEVEL")
        bevel.width,bevel.segments=width,2
        bevel.harden_normals=True
        normal=obj.modifiers.new("Flächennormalen","WEIGHTED_NORMAL")
        normal.keep_sharp=True


def remove(coll,*prefixes):
    for obj in list(coll.objects):
        if obj.name.startswith(prefixes):
            bpy.data.objects.remove(obj,do_unlink=True)


def paving(part,x,y,w,d,rows,columns):
    for j in range(rows):
        step=w/columns
        for i in range(columns+1):
            left=max(0,(i-.5*(j%2))*step)
            right=min(w,(i+1-.5*(j%2))*step)
            if right-left>.02:
                part.block(x-w/2+(right+left)/2,y-d/2+(j+.5)*d/rows,.003,
                           right-left-.014,d/rows-.011,.018,rng.choice(("stone1","stone2","stone3")))


def evergreen(p,x,y,z,h):
    p.lathe(x,y,[(h*.043,z),(h*.032,z+h*.53)],8,"firbark")
    for j in range(5):
        top=z+h*(.54+j*.116)
        bottom=z+h*(.16+j*.145)
        r=h*(.257-j*.043)
        n=14
        phase=j*.69
        vertices=[(x,y,top)]
        for i in range(n):
            a=tau*i/n+phase
            reach=r*(1 if i%2==0 else .70)
            vertices.append((x+reach*cos(a),y+reach*sin(a),bottom+(.038*h if i%2 else 0)))
        for i in range(n):
            p.solid([vertices[0],vertices[i+1],vertices[1+(i+1)%n]],[(0,1,2)],
                    ("forest","pine","pine","tips")[(i//2+j)%4])
        p.solid(vertices[1:], [tuple(reversed(range(n)))], "forest")


def river(p,y,half_width):
    for _ in range(20):
        x=rng.uniform(-1.75,1.65)
        yy=y+rng.uniform(-half_width,half_width)
        length=rng.uniform(.07,.28)
        p.solid([(x,yy,.022),(x+length*.38,yy+.011,.022),(x+length,yy+.003,.022)],
                [(0,1,2)],"riverlight")


def lettering(coll,body,position,size,mat):
    font=bpy.data.curves.new(body,"FONT")
    font.body,font.align_x,font.size=body,"CENTER",size
    font.extrude=.001
    obj=bpy.data.objects.new(body,font)
    coll.objects.link(obj)
    obj.location=position
    obj.rotation_euler.x=pi/2
    font.materials.append(bpy.data.materials[mat])


def innsbruck(c):
    p=Parts("Innzeile · Kai, Sohlbänke und Firste")
    for y in (-.39,.32):
        p.block(0,y,.021,3.79,.08,.055,"stone2")
    paving(p,-1.06,-.79,1.52,.67,4,9)
    river(p,-.02,.24)
    remove(c,"Brüstung")
    for bx in (-1.29,-.95):
        for by in (-.44,-.22,0,.22,.44):
            p.block(bx,by,.20,.023,.026,.123,"track")
        p.beam((bx,-.46,.326),(bx,.46,.326),.025,"track")
        p.beam((bx,-.46,.25),(bx,.46,.25),.012,"track")
    for x,y in [(-1.53,-.55),(-.72,.40)]:
        p.lathe(x,y,[(.036,.024),(.021,.065),(.013,.28),(.037,.29),(.024,.32)],8,"track")
        p.lathe(x,y,[(.030,.31),(.041,.38)],4,"lampglass")
        p.lathe(x,y,[(.05,.381),(.009,.418)],4,"track")
    for i,h in enumerate([.62,.78,.69,.83,.68,.73]):
        x=-1.52+i*.54
        p.block(x,.33,h-.025,.53,.055,.034,"chalk")
        p.block(x+.16,.68,h+.036,.082,.085,.19,"oxide")
        p.block(x+.16,.68,h+.22,.098,.099,.035,"slate")
        for u in (-.24,.24):
            for level in (.24,.68):
                xx=x+u*.52
                z=h*level
                p.block(xx,.329,z-.012,.119,.038,.022,"chalk")
                p.block(xx,.327,z,.014,.02,h*.16,"honey")
    p.bake(c)
    remove(c,"Goldenes Dachl · Schindelreihe")
    g=Parts("Prunkerker · Goldschindeln, Maßwerk und Wappenschilde")
    for row in range(5):
        width=1.015-.026*row
        for col in range(10):
            x=.47+width*((col+.5)/10-.5)
            y=-1.25+row*.053
            z=.715+row*.038
            half=width*.049
            # Rounded scalloped lower edge and raised overlap at the next course.
            plan=[(-half,.039),(half,.039),(half,-.020),(half*.56,-.035),(0,-.040),(-half*.56,-.035),(-half,-.020)]
            verts=[(x+u,y+v,z+v*.64+t) for t in (0,.012) for u,v in plan]
            n=len(plan)
            g.solid(verts,[tuple(range(n)),tuple(reversed(range(n,2*n)))]+
                    [(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)],"gold")
    for i in range(5):
        x=.17+i*.15
        g.block(x,-1.247,.275,.116,.025,.115,"paper")
        g.solid([(x-.042,-1.263,.367),(x+.042,-1.263,.367),(x+.033,-1.263,.313),(x,-1.263,.288),(x-.033,-1.263,.313)],[(4,3,2,1,0)],("oxide","sky","brass")[i%3])
    for x in (.15,.36,.58,.79):
        g.block(x,-1.22,.685,.075,.083,.032,"stone2")
    # Pale stone surrounds, mullions and sills give the windows a recess.
    for x in (-.09,1.03):
        for z in (.26,.62,.88):
            for dx in (-.068,.068):
                g.block(x+dx,-1.059,z-.006,.019,.034,.155,"stone2")
            for h in (-.012,.14):
                g.block(x,-1.061,z+h,.16,.042,.019,"paper")
            g.block(x,-1.071,z,.009,.010,.13,"honey")
            g.block(x,-1.072,z+.076,.118,.009,.011,"honey")
    for side in (-1,1):
        # Pantile courses on both slopes, with relief fading towards the ridge.
        for row in range(7):
            t=(row+.5)/7
            xx=.47+side*.795*t
            zz=1.24-.16*t
            for k in range(10):
                yy=-1.035+k*.069+.014*(row%2)
                g.beam((xx-side*.048,yy,zz+.012),(xx+side*.047,yy,zz-.008),.013,"oxide")
    g.block(.47,-1.050,.045,1.50,.028,.043,"stone2")
    g.block(.47,-1.049,1.013,1.53,.035,.023,"stone2")
    g.bake(c,.002)


def hall(c):
    p=Parts("Burg Hasegg · Kragsteine, Dachfalze und Hofpflaster")
    paving(p,0,-.82,3.65,.73,5,21)
    for i in range(12):
        a=tau*i/12
        x,y=.31+cos(a)*.395,.24+sin(a)*.395
        p.block(x,y,.985,.121,.103,.14,"stone2",a)
        p.beam((.31+.487*cos(a),.24+.487*sin(a),1.705),
               (.31+.044*cos(a),.24+.044*sin(a),2.247),.013,"copper")
    p.lathe(.31,.24,[(.045,2.23),(.040,2.28),(.012,2.31),(.007,2.38)],12,"brass")
    p.lathe(.31,.24,[(.466,1.61),(.477,1.62),(.477,1.646),(.466,1.65)],12,"stone2")
    p.bake(c)


def schwaz(c):
    remove(c,"Schwazer Berg","Stollenmund","Hunt ·","Fichte","Wipfel","Erz auf Halde")
    p=Parts("Felsanschnitt · offener, ausgezimmerter Stollen")
    # The four bands wrap around a real opening in the cut face.
    xs=[-1.77,-1.37,-.85,.09,.68,1.18,1.72]
    heights=[.38,.78,1.14,1.35,1.18,.86,.43]
    for i in range(len(xs)-1):
        x,u=xs[i:i+2]
        base=.87 if i==2 else .007
        h,k=heights[i:i+2]
        rows=[[(x,-.105,base),(u,-.105,base)],
              [(x,-.07,h),(u,-.07,k)],
              [(x+.03,.36,h+.11),(u+.03,.36,k+.11)],
              [(x+.07,.83,h+.28),(u+.07,.83,k+.28)],
              [(x+.08,1.13,h*.80),(u+.08,1.13,k*.80)],
              [(x+.08,1.13,.008),(u+.08,1.13,.008)]]
        for j,(lo,hi) in enumerate(zip(rows,rows[1:])):
            p.solid([lo[0],lo[1],hi[1],hi[0]],[(0,1,2),(0,2,3)],
                    ("rock","rock","lichen","meadow","rock")[j])
        if i in (0,len(xs)-2):
            edge=0 if i==0 else 1
            p.solid([row[edge] for row in rows],[(0,1,2,3,4,5)],"rock")
    for x in (-.86,.10):
        p.block(x,.21,0,.10,.71,.89,"cedar")
    p.block(-.38,.56,0,.97,.08,.90,"ink")
    p.block(-.38,.22,.826,.95,.72,.08,"cedar")
    for y in (-.04,.18,.40):
        p.block(-.38,y,.72,.93,.08,.09,"honey")
        for x in (-.79,.04):
            p.block(x,y,0,.07,.07,.74,"timber")
    for i in range(26):
        x=rng.choice((rng.uniform(-1.62,-.97),rng.uniform(.25,1.34)))
        y=rng.uniform(-.74,-.14)
        r=rng.uniform(.045,.15)
        p.lathe(x,y,[(r,.006),(r*.86,r*.63),(r*.28,r*1.2)],5,rng.choice(("rock","stone1","stone3")))
    evergreen(p,-1.33,.72,1.0,.71)
    evergreen(p,1.30,.73,.97,.51)
    p.bake(c)
    cart=Parts("Grubenhunt · offener Trichter, Achsen, Räder und Erz")
    x,y=-.38,-.80
    for dy in (-.15,.15):
        cart.beam((x-.265,y+dy,.143),(x+.265,y+dy,.143),.048,"track")
        for dx in (-.24,.24):
            # Axle lies along X, so wheels roll along the rails.
            ring=[(x+dx+t,y+dy+.095*cos(tau*i/14),.144+.095*sin(tau*i/14)) for t in (-.023,.023) for i in range(14)]
            cart.solid(ring,[tuple(range(13,-1,-1)),tuple(range(14,28))]+[(i,(i+1)%14,(i+1)%14+14,i+14) for i in range(14)],"track")
    corners=[(-1,-1),(1,-1),(1,1),(-1,1)]
    for i in range(4):
        a,b=corners[i],corners[(i+1)%4]
        v=[(x+u*w,y+t*d,z) for w,d,z,pair in ((.16,.16,.18,(a,b)),(.255,.235,.43,(b,a))) for u,t in pair]
        cart.solid(v,[(0,1,2,3)],"rust")
        cart.beam(v[2],v[3],.026,"track")
    for _ in range(13):
        xx,yy=x+rng.uniform(-.15,.15),y+rng.uniform(-.135,.135)
        r=rng.uniform(.05,.09)
        cart.lathe(xx,yy,[(r,.35),(r*.80,.405),(r*.28,.45+r*.25)],5,"rock")
    cart.bake(c,.003)


def woergl(c):
    remove(c,"Regionalzug","Wagendach","Fensterband")
    p=Parts("Regionalzug · Triebköpfe, Fensterteilungsachsen und Fahrwerk")
    for j,x in enumerate((-.59,.13,.85)):
        p.block(x,-.20,.115,.66,.30,.095,"track")
        # Taper the driving cab at both ends of the three-car set.
        profiles=[(-.345,.118,.32),(-.245,.16,.435),(.245,.16,.435),(.345,.118,.32)]
        if j!=0: profiles[0]=(-.345,.16,.435)
        if j!=2: profiles[-1]=(.345,.16,.435)
        verts=[(x+dx,-.20+dy,z) for dx,w,h in profiles for dy,z in ((-w,.18),(w,.18),(w,h),(-w,h))]
        p.solid(verts,[(0,3,2,1),(12,13,14,15)]+[(4*k+i,4*k+(i+1)%4,4*k+4+(i+1)%4,4*k+4+i) for k in range(3) for i in range(4)],"oxide")
        p.block(x,-.20,.43,.49,.29,.027,"silver")
        for dx in (-.19,-.08,.035,.145):
            for side in (-1,1):
                p.block(x+dx,-.20+side*.161,.299,.085,.012,.087,"glass")
        for side in (-1,1):
            p.block(x+.232,-.20+side*.162,.20,.048,.012,.183,"ochre")
        if j in (0,2):
            sign=-1 if j==0 else 1
            p.solid([(x+sign*.334,-.304,.335),(x+sign*.334,-.096,.335),
                     (x+sign*.258,-.076,.424),(x+sign*.258,-.324,.424)],[(0,1,2,3)],"glass")
    for a,b in [((.01,.454),(.15,.58)),((.15,.58),(.32,.466))]:
        p.beam((a[0],-.20,a[1]),(b[0],-.20,b[1]),.018,"track")
    p.block(.15,-.20,.577,.06,.24,.018,"track")
    for x in (-1.61,1.53):
        p.block(x,.10,.05,.055,.075,1.04,"track")
        p.beam((x,.10,1.07),(x,-.40,1.07),.034,"track")
        p.beam((x,.10,.79),(x,-.39,1.07),.024,"track")
    p.beam((-1.61,-.21,1.025),(1.53,-.21,1.025),.010,"track")
    for x in (-.62,.31,.88):
        p.block(x,.76,.20,.24,.075,.033,"honey")
        p.block(x,.80,.232,.24,.025,.074,"honey")
        for dx in (-.085,.085): p.block(x+dx,.76,.12,.027,.05,.084,"slate")
    p.bake(c,.003)


def kufstein(c):
    remove(c,"Festungsberg","Hochplateau")
    p=Parts("Kufsteiner Felskopf · gebankter Kalk und Ufer")
    n=22
    ring=[1+.055*sin(i*1.82)+.032*cos(i*2.6) for i in range(n)]
    rows=[]
    for j,(r,z) in enumerate(((1.26,.012),(1.18,.18),(1.13,.26),(1.11,.285),(1.05,.48),(.97,.57),(.90,.765))):
        row=[]
        for i in range(n):
            a=tau*i/n
            radius=r*ring[i]
            row.append((.05+radius*cos(a),.17+.93*radius*sin(a),z+(.015*sin(a*3+j*.15) if j not in (0,6) else 0)))
        rows.append(row)
    for j in range(len(rows)-1):
        for i in range(n):
            k=(i+1)%n
            p.solid([rows[j][i],rows[j][k],rows[j+1][k],rows[j+1][i]],[(0,1,2),(0,2,3)],
                    "stone3" if j==2 else "rock")
    p.solid(rows[-1],[tuple(range(n))],"meadow")
    river(p,-.93,.23)
    for i in range(33):
        a=pi*1.02+i*.064
        r=1.25-i*.0113
        height=.038+i*.0238
        px,py=.05+r*cos(a),.17+.93*r*sin(a)
        p.block(px,py,.012,.19,.095,height-.012,"stone3",a)
        p.block(px,py,height,.205,.098,.022,"stone2",a)
    for i in range(24):
        a=tau*i/24
        p.beam((.27+.598*cos(a),.13+.598*sin(a),1.644),(.27+.080*cos(a),.13+.080*sin(a),1.935),.012,"slate")
    p.lathe(.27,.13,[(.062,1.925),(.043,1.98),(.015,2.019),(.009,2.10)],12,"brass")
    p.lathe(.27,.13,[(.533,1.59),(.553,1.606),(.553,1.628)],24,"stone1")
    p.bake(c,.004)


def alpbach(c):
    remove(c,"Fichte","Wipfel","Geranien","Holzbalkon")
    p=Parts("Alpbacher Höfe · Lauben, Schindelfirste und Blumen")
    for x,y,s in [(-1.12,.43,.85),(.23,.61,.79),(.91,-.60,.87),(-.62,-.58,.68)]:
        w,d,h=.94*s,.84*s,.68*s
        yf=y-d/2
        p.block(x,yf-.056,h*.36,w*1.06,.17,.046,"cedar")
        p.block(x,yf-.135,h*.61,w*1.06,.032,.033,"honey")
        for i in range(10):
            xx=x+w*(i/9-.5)
            p.block(xx,yf-.13,h*.39,.027,.028,h*.22,"honey")
        for side in (-1,1):
            for i in range(7):
                p.block(x+side*(w/2+.008),y,h*.32+i*h*.094,.018,d-.02,.012,"cedar")
            for i in range(7):
                xx=x+side*w*.27+rng.uniform(-.072,.072)
                yy=yf-.151+rng.uniform(-.018,.008)
                z=h*.51+rng.uniform(.008,.045)
                p.lathe(xx,yy,[(.023,z-.028),(.032,z),(.014,z+.032)],6,rng.choice(("berry","flower","leaf")))
        p.block(x+.13,y+.10,h+w*.18,.072,.078,.19,"stone3")
        for i in range(5):
            u=(i+1)/6
            for side in (-1,1):
                p.block(x+side*(w+.08)*u/2,y,h+w*.32*(1-u),.016,d+.095,.013,"slate")
    for x,y,h in ((1.45,.53,1.12),(-1.57,-.51,.85),(1.62,.82,.68)):
        evergreen(p,x,y,0,h)
    for x in [-1.68,-1.35,-1.02,-.69]:
        p.block(x,-1.02,0,.048,.048,.23,"cedar")
    for z in (.075,.166):
        p.beam((-1.68,-1.02,z),(-.69,-1.02,z),.032,"honey")
    p.bake(c,.003)


def soelden(c):
    p=Parts("Gaislachkogl · Spiegelglas, Dachterrasse und Pistenfahrspuren")
    for x,y,z,w in ((.34,.77,1.23,1.06),(.54,.78,1.56,.90)):
        for side in (-1,1):
            for j in range(4):
                p.block(x+side*(w/2+.005),y-.25+j*.163,z,.02,.02,.30,"silver")
        for i in range(8):
            xx=x-w/2+.035+i*(w-.07)/7
            p.block(xx,y-.32,z+.34,.011,.014,.082,"silver")
        p.block(x,y-.32,z+.426,w,.016,.014,"silver")
    # Interpolate the height of the same three facets used in the base mesh.
    facets=[((-1.63,-.85,.10),(1.72,-.67,.12),(1.29,.65,1.03)),
            ((-1.63,-.85,.10),(1.29,.65,1.03),(.30,1.10,1.32)),
            ((-1.63,-.85,.10),(.30,1.10,1.32),(-1.47,.89,.81))]
    def surface(x,y):
        for av,bv,cv in facets:
            a,b,c=map(Vector,(av,bv,cv))
            dx,dy=x-a.x,y-a.y
            u,v=b-a,c-a
            det=u.x*v.y-u.y*v.x
            m=(dx*v.y-dy*v.x)/det
            n=(u.x*dy-u.y*dx)/det
            if min(m,n,1-m-n)>=-.0001: return a.z+u.z*m+v.z*n
        raise ValueError((x,y))
    for dx in (-.041,.041):
        prev=None
        for i in range(32):
            t=i/31
            x=.44+.32*sin(2.7*pi*t)+dx
            y=.41-1.00*t
            z=surface(x,y)+.008
            if prev: p.beam(prev,(x,y,z),.014,"ice")
            prev=(x,y,z)
    for x,y,z in ((-1.12,-.48,.98),(-.56,.07,1.31)):
        p.block(x,y,z-.368,.25,.23,.03,"track")
        p.block(x,y,z-.149,.24,.23,.024,"slate")
        p.block(x+.116,y,z-.26,.016,.16,.085,"glass")
        p.block(x,y-.12,z-.25,.014,.01,.08,"silver")
    p.bake(c,.0025)


def ischgl(c):
    remove(c,"Lichterkette","Fichte","Wipfel","Abgestellte Ski")
    p=Parts("Schirmbar · Stoffsaum, Dielen, Hocker und Ausschank")
    # Wood under the overhanging snow on the gable end.
    p.solid([(-1.466,-.106,.755),(-.174,-.106,.755),(-.82,-.106,1.117)],[(0,1,2)],"timber")
    p.block(-.82,-.118,.81,.58,.032,.122,"cedar")
    lettering(c,"TALBAR",(-.82,-.137,.831),.098,"paper")
    for x in (-1.34,-.31):
        p.block(x,-.28,.012,.085,.14,.18,"cedar")
    p.block(-.82,-.112,.28,.87,.083,.027,"honey")
    for i in range(7):
        x=-1.13+i*.106
        p.lathe(x,-.126,[(.019,.306),(.019,.365),(.010,.374),(.010,.400)],8,
                ("copper","glass","lampglass")[i%3])
    for x,y,coat in ((.31,-.89,"ochre"),(1.19,-.43,"berry")):
        p.beam((x-.055,y,.31),(x-.11,y+.027,.252),.05,coat)
        p.beam((x-.11,y+.027,.252),(x-.115,y+.09,.282),.043,coat)
        p.beam((x+.06,y,.303),(x+.092,y,.228),.048,coat)
        p.beam((x+.092,y,.228),(x+.103,y+.065,.228),.042,"track")
        p.lathe(x,y,[(.063,.322),(.063,.34)],10,"oxide")
    for i in range(6):
        x=-1.49+.094*i
        # Curved tip and tail, narrow waist, bindings facing out of the rack.
        path=[(.005,.036,0),(.13,.031,0),(.32,.023,0),(.48,.038,0),(.53,.032,-.021),(.545,.012,-.043)]
        verts=[(x+.26*t+side*w,-.83+.12*t+dy+offset,.034+t)
               for t,w,dy in path for side,offset in ((-1,0),(1,0),(1,.013),(-1,.013))]
        faces=[(3,2,1,0)]+[(j*4+k,j*4+(k+1)%4,j*4+(k+1)%4+4,j*4+k+4) for j in range(len(path)-1) for k in range(4)]
        faces.append(tuple(range(len(verts)-4,len(verts))))
        p.solid(verts,faces,("oxide","sky","ochre")[i//2])
        for t in (.22,.30):
            p.block(x+.26*t,-.84+.12*t,.034+t,.043,.032,.028,"track")
    for x in (-1.51,-.76):
        p.block(x,-.72,.016,.042,.060,.292,"timber")
    for i in range(12):
        a,b=tau*i/12,tau*(i+1)/12
        mid=(a+b)/2
        pts=[(.57+.681*cos(t),-.35+.681*sin(t),z) for t,z in
             ((a,.889),(b,.889),(b,.843),(mid,.812),(a,.843))]
        p.solid(pts,[(4,3,2,1,0)],"chalk" if i%2==0 else "berry")
        p.beam((.57+.66*cos(a),-.35+.66*sin(a),.886),(.57,-.35,1.10),.012,"silver")
    for i in range(15):
        p.block(-.213+i*.115,-.36,.086,.105,1.12,.015,"honey" if i%3 else "timber")
    p.lathe(.57,-.35,[(.451,.419),(.461,.432),(.461,.456),(.447,.468)],24,"honey")
    for a in (pi*.05,pi*.83,pi*1.38):
        x,y=.57+.535*cos(a),-.35+.535*sin(a)
        p.lathe(x,y,[(.077,.104),(.037,.122),(.028,.303),(.081,.312),(.091,.344)],12,"cedar")
    for x in (-1.23,-.99,-.73):
        p.lathe(x,-.26,[(.031,.341),(.036,.412),(.029,.422)],12,"lampglass")
        p.lathe(x,-.26,[(.029,.42),(.030,.43)],12,"paper")
    for i in range(12):
        x=-1.39+i*.105
        drop=.609+.065*((i-5.5)/5.5)**2
        p.beam((x,-.105,drop+.014),(x+.105,-.105,.623+.065*((i+1-5.5)/5.5)**2),.012,"track")
        p.lathe(x,-.105,[(.015,drop),(.027,drop-.024),(.018,drop-.052)],8,"lamp")
    for x,y,h in ((1.36,.58,.98),(1.04,.86,.72)): evergreen(p,x,y,0,h)
    p.bake(c,.003)


places={"Innsbruck":innsbruck,"Hall in Tirol":hall,"Schwaz":schwaz,"Wörgl":woergl,
        "Kufstein":kufstein,"Alpbach":alpbach,"Sölden":soelden,"Ischgl":ischgl}
for name,detail in places.items():
    coll=bpy.data.collections[name]
    for obj in coll.objects:
        soften(obj,.009)
    edge=Parts("Sockel · eingelassene Messingader")
    edge.block(0,0,-.117,3.826,2.556,.017,"brass")
    edge.bake(coll,.004)
    detail(coll)

# Preserve the base sheet camera as a matched comparison view. Add one
# close-up camera per collection so the next artist can inspect all eight.
camera=scene.camera
camera.name="Übersicht"
floor=next(obj for obj in scene.objects if obj.name.startswith("Atelier") and obj.type=="MESH")
floor.data.materials[0]=bpy.data.materials["velvet"]
for obj in scene.objects:
    if obj.type=="FONT":
        obj.data.materials[0]=bpy.data.materials["paper"]
sun=next(obj for obj in scene.objects if obj.type=="LIGHT")
sun.data.energy=3.1
sun.data.angle=.16
sun.data.color=(1,.89,.74)
scene.world.node_tree.nodes["Background"].inputs[1].default_value=.45
scene.view_settings.view_transform="AgX"
scene.cycles.samples=40
scene.render.resolution_x,scene.render.resolution_y=2400,1248
scene.render.filepath="//feinmodelle.png"
details={}
for name in places:
    inst=next(o for o in scene.objects if o.instance_collection and o.instance_collection.name==name)
    photo=bpy.data.scenes.new("Nahansicht · "+name)
    for obj in (inst,floor,sun):
        photo.collection.objects.link(obj)
    photo.world=scene.world
    photo.render.engine="CYCLES"
    photo.cycles.samples=48
    photo.cycles.use_denoising=True
    photo.render.resolution_x,photo.render.resolution_y=1400,920
    photo.render.resolution_percentage=100
    photo.view_settings.view_transform=scene.view_settings.view_transform
    softbox=bpy.data.lights.new("Reflexfläche · "+name,"AREA")
    softbox.shape,softbox.size,softbox.energy="DISK",4.0,120
    lamp=bpy.data.objects.new(softbox.name,softbox)
    lamp.location=inst.location+Vector((1.7,-2.2,4.4))
    lamp.rotation_euler=(inst.location-lamp.location).to_track_quat("-Z","Y").to_euler()
    scene.collection.objects.link(lamp)
    photo.collection.objects.link(lamp)
    data=bpy.data.cameras.new(name)
    view=bpy.data.objects.new("Detail · "+name,data)
    photo.collection.objects.link(view)
    eye=Vector((2.0,-6.3,3.5)).normalized()
    rotation=(-eye).to_track_quat("-Z","Y")
    right,up=rotation @ Vector((1,0,0)),rotation @ Vector((0,1,0))
    points=[obj.matrix_local @ vert.co for obj in inst.instance_collection.objects
            if obj.type=="MESH" for vert in obj.data.vertices]
    ax=[p.dot(right) for p in points]
    ay=[p.dot(up) for p in points]
    center=inst.location+right*((max(ax)+min(ax))/2)+up*((max(ay)+min(ay))/2)
    view.location=center+8*eye
    view.rotation_euler=rotation.to_euler()
    data.type="ORTHO"
    data.ortho_scale=1.13*max(max(ax)-min(ax),(max(ay)-min(ay))*1400/920)
    photo.camera=view
    details[name]=photo
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/"feinmodelle.blend"),compress=True)
bpy.ops.render.render(write_still=True)
for name,filename in (("Innsbruck","detail-innsbruck"),("Ischgl","detail-ischgl")):
    photo=details[name]
    photo.render.filepath=str(ROOT/(filename+".png"))
    bpy.ops.render.render(scene=photo.name,write_still=True)
