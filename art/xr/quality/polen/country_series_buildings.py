"""Eight fictional Polish civic buildings derived from documented public exterior types.

Dimensions describe compact catalogue designs. Repeated bays do not encode site layouts.
"""
from math import cos, sin, pi
import bpy
import bmesh
from vehicle_details import VehicleDetails


def build_polish_civic(key, w, d, h, create_material, source, timber):
    part = VehicleDetails()
    plaster = create_material("Kalkputz", (.72, .70, .64))
    buff = create_material("Ockerziegel", (.60, .45, .27))
    brick = create_material("Backstein", (.41, .16, .103))
    tile = create_material("Dachziegel", (.39, .132, .078))
    slate = create_material("Schiefergrau", (.141, .175, .202))
    frame = create_material("Beschläge", (.229, .255, .259))
    dark = create_material("Schattenfuge", (.08, .093, .091))
    glass = create_material("Glasblau", (.231, .344, .374))
    sand = create_material("Putzsockel", (.438, .421, .375))
    rust = create_material("Lackiertes Torblech", (.36, .245, .218))
    kit = "City Kit - Commercial"

    def box(mat, x, y, z, width, depth, height):
        part.box(mat, (x, y, z), (width, depth, height))

    def gable(x, y, width, depth, eave, ridge, skin, roofing, longitudinal=False):
        def point(u, v, z):
            return (x+v if longitudinal else x+u, y+u if longitudinal else y+v, z)
        shape = [(-width/2,eave),(0,ridge),(width/2,eave)]
        vertices = [point(u,v,z) for v in (-depth/2,depth/2) for u,z in shape]
        part.mesh(skin, vertices, [(0,1,2),(3,5,4)])
        for side in (-1,1):
            a, b = side*(width/2+.20), side*.015
            pts = [point(u,v,z) for u,z in [(a,eave-.08),(b,ridge+.06)] for v in (-depth/2-.18,depth/2+.18)]
            below = [(px, py, pz-.095) for px, py, pz in pts]
            part.mesh(roofing, pts+below, [(0,1,3,2),(4,6,7,5),(0,4,5,1),(1,5,7,3),(3,7,6,2),(2,6,4,0)])
            part.rod(roofing,pts[0],pts[1],.073)

    def shell(x, y, width, depth, height, skin):
        box(skin,x,y,height/2,width,depth,height)
        box(sand,x,y,.16,width+.06,depth+.06,.32)

    def window(x, y, z, width, height, cross=True):
        step = 1 if y > 0 else -1
        box(frame,x,y,z,width+.14,.12,height+.15)
        box(glass,x,y+step*.08,z,width,.10,height)
        if cross:
            box(plaster,x,y+step*.144,z,.07,.048,height)
            box(plaster,x,y+step*.145,z+.13*height,width,.048,.06)
        box(sand,x,y+step*.10,z-height/2-.075,width+.22,.24,.105)

    def gate(x, y, width, height, skin, arch=False):
        box(dark,x,y,height/2,width+.15,.15,height+.15)
        box(skin,x,y-.092,height/2,width,.10,height)
        if not arch:
            for j in range(1,8):
                box(frame,x,y-.158,height*j/8,width*.973,.028,.038)
        else:
            for j in range(1,12):
                box(dark,x+width*(j/12-.5),y-.15,height/2,.024,.055,height-.04)
            box(dark,x,y-.16,height/2,.065,.065,height+.23)
            pts=[(x+width*.51*cos(i*pi/12),y-.14,height+.32*sin(i*pi/12)) for i in range(13)]
            part.mesh(skin,pts,[tuple(range(len(pts)))])
            for a,b in zip(pts,pts[1:]):
                part.rod(brick,a,b,.105)

    def cladding(x, y, width, low, high):
        count=max(3,int(width/.52))
        for i in range(count):
            box(timber,x+width*((i+.5)/count-.5),y,(low+high)/2,.052,.10,high-low)

    # Each design keeps a recognisable Kenney doorway canopy as a secondary detail.
    accessory = None
    if key == "bauhof":
        eave=h*.61
        shell(0,0,w,d,eave,plaster)
        gable(0,0,d,w,eave,h,plaster,slate,True)
        for i in range(4):
            gate(-w*.405+i*w*.137,-d*.503,w*.108,eave*.88,slate)
        for x in (w*.170,w*.289,w*.427):
            window(x,-d*.505,2.00,1.56,1.40)
        accessory=(w*.085,-d*.51,2.63,2.97,1.36)
        for x in (-w*.35,-w*.12,w*.16,w*.36):
            window(x,d*.505,2.1,1.31,1.12)
        for x in (-w*.35,-w*.08,w*.24):
            box(frame,x,.30,h-.24,.27,.34,.82)
    elif key == "unterkunft":
        story=3.02
        shell(0,0,w,d,4*story,plaster)
        for j in range(4):
            sill=.48+j*story
            for i in range(9):
                x=(i-4)*w*.103
                window(x,-d*.505,sill+1.19,w*.067,1.62)
                window(x,d*.505,sill+1.19,w*.066,1.47)
            for x in (-w*.30,w*.015,w*.328):
                box(plaster,x,-d*.52,sill,w*.219,1.05,.18)
                box(frame,x,-d*.565,sill+.69,w*.217,.095,.082)
                for k in range(8):
                    box(frame,x+(k-3.5)*w*.027,-d*.565,sill+.36,.047,.063,.68)
        box(plaster,0,0,4*story+.13,w+.28,d+.27,.26)
        accessory=(0,d*.49,2.38,2.59,1.12)
    elif key == "fahrzeughalle":
        span=w/3
        eave=4.77
        for j in range(3):
            x=(j-1)*span
            shell(x,0,span,d,eave,plaster)
            gable(x,0,span,d,eave,eave+2.33,plaster,tile)
            for side in (-1,1):
                xx=x+side*span*.225
                gate(xx,-d*.503,span*.36,3.16,timber,True)
                window(xx,-d*.504,4.10,1.15,.94)
            window(x,d*.504,3.80,1.63,1.18)
            part.rod(dark,(x,-d*.501,5.58),(x,-d*.508,5.58),.29,14)
            for i in range(4):
                bx=x-span*.36+i*span*.24
                window(bx,d*.502,2.18,1.05,1.27)
        accessory=(w*.365,d*.493,2.40,2.34,1.12)
    elif key == "einsatzleitung":
        for x,width,high,depth in [(-w*.324,w*.352,6.63,d),(-w*.048,w*.203,4.64,d*.89),(w*.274,w*.447,7.43,d*.96)]:
            shell(x,0,width,depth,high,plaster)
            box(slate,x,0,high,width+.14,depth+.14,.18)
        for x in (-w*.419,-w*.338,-w*.257):
            window(x,-d*.502,4.97,w*.079,.89,False)
        for x in (w*.14,w*.345):
            window(x,-d*.486,2.41,1.39,1.69,False)
        window(-w*.057,-d*.45,1.55,1.39,2.46,False)
        box(slate,w*.218,-d*.485,3.02,1.18,.12,.59)
        for x in (-w*.409,-w*.29):
            window(x,d*.503,2.03,1.12,1.41)
        for x in (w*.137,w*.293):
            window(x,d*.485,2.34,1.08,1.57)
        accessory=(-w*.053,-d*.455,3.02,2.43,.96)
    elif key == "materiallager":
        eave=3.93
        shell(0,0,w,d,eave,timber)
        gable(0,0,d,w,eave,h,timber,timber,True)
        for side in (-1,1):
            cladding(0,side*d*.505,w*.99,.36,eave-.04)
        for x in (-w*.218,w*.274):
            box(dark,x,-d*.51,1.76,2.84,.16,2.94)
            box(timber,x,-d*.518,1.73,2.67,.13,2.81)
            window(x,-d*.525,2.60,1.42,.56)
            box(sand,x,-d*.548,.24,3.8,1.06,.24)
        accessory=(-w*.20,d*.49,2.78,2.73,.97)
    elif key == "rettungswache":
        eave=4.09
        shell(0,0,w,d,eave,buff)
        gable(0,0,d,w,eave,6.96,buff,tile,True)
        for j in range(3):
            gate((j-1)*w*.232,-d*.51,3.16,3.45,timber,True)
        tw=3.23; tx=w*.287; ty=d*.12
        box(timber,tx,ty,7.33,tw,tw,8.21)
        for side in (-1,1):cladding(tx,ty+side*tw*.5,tw,6.01,11.38)
        gable(tx,ty,tw+.15,tw+.28,11.41,12.39,timber,tile)
        for side in (-1,1):
            for j in range(5):
                box(dark,tx+(j-2)*.51,ty+side*tw*.52,10.64,.25,.09,.88)
            # Gable-end window and two narrow vents seen on the short yellow elevation.
            box(frame,side*w*.501,0,2.03,.17,1.34,1.42)
            box(glass,side*w*.506,0,2.03,.17,1.15,1.23)
            for gy in (-.51,.51):
                box(dark,side*w*.504,gy,5.23,.17,.22,.74)
        window(-w*.298,d*.505,1.90,1.01,1.20)
        accessory=(-w*.32,d*.49,2.57,2.07,.86)
    elif key == "pumpwerk":
        eave=7.55
        shell(-1.04,0,w-2.41,d,eave,plaster)
        gable(-1.04,0,d,w-2.41,eave,9.19,plaster,slate,True)
        for x in (-4.79,-2.68,-.54,1.59,3.07):
            for z in (2.18,5.39):
                window(x,-d*.505,z,1.05,1.91)
                window(x,d*.505,z,1.00,1.76)
        cx=w*.425; cy=d*.22
        part.rod(buff,(cx,cy,.04),(cx,cy,2.07),.94,16)
        part.rod(buff,(cx,cy,2.03),(cx,cy,18.43),.64,16)
        for z,r in ((2.08,.82),(17.80,.71),(18.54,.76)):
            part.rod(brick,(cx,cy,z-.11),(cx,cy,z+.11),r,16)
        accessory=(-2.0,d*.495,2.64,2.37,1.05)
    elif key == "bahnwerkstatt":
        eave=5.49
        shell(0,0,w,d,eave,brick)
        gable(0,0,w,d,eave,h+.35,brick,slate)
        for j in range(7):
            x=(j-3)*w*.129
            gate(x,-d*.509,w*.106,3.85,rust)
            high=.70+(1-abs(j)/3)*.91
            window(x,-d*.511,4.15+high/2,w*.082,high)
            for side in (-1,1):
                box(brick,x+side*w*.055,-d*.514,2.05,.26,.32,4.10)
        for j in range(4):
            xx=w*(.10+j*.097)
            part.rod(frame,(xx,-d*.513,3.05),(xx,-d*.603,4.09),.057)
        for j in range(7):
            window((j-3)*w*.132,d*.507,3.4,1.72,2.14)
        accessory=(w*.244,-d*.558,4.12,w*.362,2.37)
    else:
        raise KeyError(key)
    # Keep the regional timber material visible even on the plastered utility buildings.
    box(timber,accessory[0],accessory[1],1.17,1.03,.14,2.34)
    part.flush()
    for obj in bpy.context.collection.objects:
        if obj.type != "MESH":
            continue
        obj.name = obj.name.replace("Fahrzeugdetails", "Gebäudedetails")
        mesh = bmesh.new()
        mesh.from_mesh(obj.data)
        bmesh.ops.recalc_face_normals(mesh, faces=list(mesh.faces))
        mesh.to_mesh(obj.data)
        mesh.free()
    x,y,z,width,depth=accessory
    return [source(kit,"detail-overhang-wide",(width,depth,.19),(x,y,z))]
