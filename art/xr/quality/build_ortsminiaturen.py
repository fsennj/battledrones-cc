"""Eight independent Blender collections on one orthographic model sheet."""
from math import cos, pi, radians, sin
from pathlib import Path

import bpy
from mathutils import Vector

if not bpy.app.background:
    raise RuntimeError("In einer eigenen Blender-Instanz mit --background starten.")
out = Path(__file__).resolve().parent
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
palette = {}
for name, value in {
    "edge":"354349", "base":"b8b09c", "meadow":"8d9d77", "forest":"597562",
    "water":"49888e", "slate":"545a5b", "rock":"898c86", "snow":"e5eff1",
    "ice":"b0cdd5", "timber":"835d45", "honey":"b78a61", "chalk":"e4d7bd",
    "oxide":"ab6552", "copper":"729889", "ink":"34434b", "glass":"548395",
    "apricot":"e4a987", "rose":"c78882", "ochre":"d3ac71", "gold":"efbd57",
    "berry":"ac4162", "silver":"afb7bb", "sky":"a3bcc5", "lamp":"ffdf95"
}.items():
    mat = bpy.data.materials.new(name)
    rgb = [v/255 for v in bytes.fromhex(value)]
    mat.diffuse_color = (*[(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4) for v in rgb],1)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = mat.diffuse_color
    shader.inputs["Roughness"].default_value = .35 if name in ("gold","glass","silver") else .83
    if name in ("gold","silver"):
        shader.inputs["Metallic"].default_value = .45
    if name == "lamp":
        shader.inputs["Emission Color"].default_value = mat.diffuse_color
        shader.inputs["Emission Strength"].default_value = 1.5
    palette[name] = mat

# Each mesh is built in collection-local coordinates. The sheet uses instances.
def shape(name, verts, faces, color):
    data = bpy.data.meshes.new(name)
    data.from_pydata(verts, [], faces)
    data.update()
    obj = bpy.data.objects.new(name, data)
    collection.objects.link(obj)
    data.materials.append(palette[color])
    return obj


def box(name,x,y,z,w,d,h,color):
    verts = [(x+i*w/2,y+j*d/2,z+k*h) for k in (0,1)
             for i,j in ((-1,-1),(1,-1),(1,1),(-1,1))]
    faces = [(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
    return shape(name,verts,faces,color)


def drum(name,x,y,z,r1,r2,h,n,color):
    verts = [(x+r*cos(2*pi*i/n),y+r*sin(2*pi*i/n),level)
             for r,level in ((r1,z),(r2,z+h)) for i in range(n)]
    faces = [tuple(reversed(range(n))),tuple(range(n,2*n))]
    faces += [(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    return shape(name,verts,faces,color)


def beam(name,start,end,width,color):
    a,b = Vector(start),Vector(end)
    obj = box(name,0,0,-(b-a).length/2,width,width,(b-a).length,color)
    obj.location = (a+b)/2
    obj.rotation_euler = (b-a).to_track_quat("Z","Y").to_euler()
    return obj


def gable(name,x,y,z,w,d,rise,color):
    verts = [(x+u,y+v,z+h) for v in (-d/2,d/2) for u,h in
             ((-w/2,0),(w/2,0),(0,rise))]
    return shape(name,verts,[(0,1,2),(5,4,3),(1,0,3,4),(2,1,4,5),(0,2,5,3)],color)


def house(x,y,w,d,h,wall,roof="slate",z=0):
    box("Hauskörper",x,y,z,w,d,h,wall)
    gable("Satteldach",x,y,z+h,w+.08,d+.1,w*.32,roof)
    for u in (-.24,.24):
        for level in (.24,.68):
            box("Fenster",x+u*w,y-d/2-.007,z+h*level,w*.15,.02,h*.16,"ink")


def plinth(top):
    box("Schnittkante",0,0,-.24,3.82,2.55,.16,"edge")
    box("Gelände",0,0,-.08,3.80,2.53,.08,top)


def fir(x,y,z,h):
    drum("Fichte",x,y,z,.24*h,.02,h*.79,7,"forest")
    drum("Wipfel",x,y,z+.4*h,.17*h,.012,h*.6,7,"forest")


def innsbruck():
    plinth("base")
    box("Inn",0,-.01,.005,3.8,.64,.015,"water")
    for i,(wall,h) in enumerate(zip(["rose","chalk","ochre","apricot","sky","rose"],[.62,.78,.69,.83,.68,.73])):
        house(-1.52+i*.54,.62,.52,.54,h,wall)
    box("Innbrücke",-1.12,-.01,.10,.34,.96,.10,"chalk")
    for x in (-1.3,-.94):
        box("Brüstung",x,-.01,.20,.035,.96,.06,"slate")
    box("Neuhof",.47,-.73,0,1.52,.62,1.08,"chalk")
    gable("Neuhofdach",.47,-.73,1.08,1.59,.69,.16,"oxide")
    for x in (-.09,1.03):
        for z in (.26,.62,.88):
            box("Fenster am Erker",x,-1.054,z,.11,.025,.13,"ink")
    box("Prunkerker",.47,-1.10,.22,.72,.25,.24,"ochre")
    box("Brüstung",.47,-1.12,.43,.84,.31,.065,"chalk")
    for x in (.15,.36,.58,.79):
        box("Loggia · Stütze",x,-1.22,.48,.045,.06,.24,"chalk")
    for i in range(3):
        canopy = box("Goldenes Dachl · Schindelreihe",.47,-1.24+i*.09,.71+i*.044,
                     .98-i*.042,.118,.056,"gold")
        for v in canopy.data.vertices:
            v.co.z += (v.co.y+1.30-i*.09)*.46


def hall():
    plinth("base")
    house(-.75,.42,1.26,.80,.56,"chalk","oxide")
    house(-1.23,-.37,.67,.62,.44,"ochre","oxide")
    drum("Münzerturm · Schaft",.31,.24,0,.38,.38,1.06,16,"chalk")
    drum("Auskragung",.31,.24,1.06,.38,.46,.15,12,"base")
    drum("Zwölfeckige Stube",.31,.24,1.21,.46,.46,.48,12,"chalk")
    for i in range(12):
        a = i*pi/6
        drum("Fensterband",.31+.45*cos(a),.24+.45*sin(a),1.31,.046,.046,.22,6,"ink")
    drum("Spitzdach",.31,.24,1.69,.50,.045,.56,12,"copper")
    drum("Treppenturm",.74,.31,0,.12,.12,1.45,10,"base")
    drum("Haube",.74,.31,1.45,.16,.012,.22,10,"copper")


def schwaz():
    plinth("meadow")
    # A cut face and slightly inset, dark portal form a legible tunnel mouth.
    verts=[(-1.74,-.12,0),(1.68,-.12,0),(1.55,1.11,0),(-1.65,1.11,0),
           (-1.68,-.05,.48),(-.94,-.10,1.04),(.18,-.11,1.23),(1.1,-.06,.84),(1.64,-.05,.43),
           (-1.18,.82,1.32),(-.03,.98,1.72),(1.32,.90,1.08)]
    shape("Schwazer Berg · Anschnitt",verts,[(0,1,8,7,6,5,4),(1,2,11,8),(0,4,9,3),(3,9,10,11,2),
          (4,5,9),(5,6,10),(5,10,9),(6,7,10),(7,11,10),(7,8,11)],"rock")
    box("Stollenmund",-.38,-.135,.02,.85,.06,.74,"ink")
    for x in (-.85,.09):
        box("Zimmerung",x,-.21,0,.14,.20,.81,"timber")
    box("Türstock",-.38,-.21,.76,1.11,.24,.17,"honey")
    for x in (-.63,-.13):
        beam("Grubenbahnschiene",(x,-1.23,.05),(x,-.16,.055),.047,"slate")
    for y in (-1.08,-.80,-.51):
        box("Schwelle",-.38,y,.01,.71,.09,.035,"timber")
    box("Hunt · Wagenkasten",-.37,-.81,.16,.46,.44,.24,"oxide")
    for x in (-.61,-.13):
        for y in (-.97,-.65):
            drum("Hunt · Rad",x,y,.065,.085,.085,.11,8,"ink")
    for x,y in ((.75,-.52),(1.08,-.60),(.94,-.83)):
        drum("Erz auf Halde",x,y,.015,.19,.08,.20,5,"silver")
    fir(-1.27,.77,.96,.65)


def woergl():
    plinth("base")
    for y in (-.74,-.2,.34):
        box("Schotterbett",0,y,.005,3.78,.32,.018,"rock")
        for dx in range(-8,9):
            box("Schwelle",dx*.22,y,.023,.065,.26,.025,"timber")
        for dy in (-.1,.1):
            box("Schiene",0,y+dy,.049,3.78,.028,.028,"slate")
    for dy in (-.1,.1):
        beam("Weiche",(-1.75,-.74+dy,.08),(-.80,-.2+dy,.08),.028,"slate")
    box("Bahnsteig",.17,.78,.01,2.96,.48,.12,"chalk")
    for x in (-.93,.12,1.22):
        box("Dachstütze",x,.70,.13,.075,.09,.38,"slate")
    box("Bahnsteigdach",.15,.69,.51,2.84,.59,.075,"copper")
    for x in (-.57,.13,.83):
        box("Regionalzug",x,-.20,.12,.65,.32,.27,"oxide")
        box("Fensterband",x,-.37,.25,.56,.014,.085,"ink")
        box("Wagendach",x,-.20,.39,.61,.30,.05,"silver")
    house(-1.38,.86,.64,.49,.55,"chalk")


def kufstein():
    plinth("base")
    box("Inn am Fuß des Festungsbergs",0,-.92,.002,3.79,.68,.012,"water")
    drum("Festungsberg",.05,.17,-.01,1.22,.89,.68,9,"rock")
    drum("Hochplateau",.05,.17,.66,.93,.90,.13,9,"meadow")
    drum("Kaiserturm",.27,.13,.79,.53,.53,.85,24,"chalk")
    for i in range(12):
        a=i*pi/6
        drum("Fenster",.27+.526*cos(a),.13+.526*sin(a),1.33,.036,.036,.13,6,"ink")
    drum("Turmdach",.27,.13,1.64,.60,.08,.29,24,"slate")
    house(-.57,.31,.58,.68,.39,"chalk","oxide",.76)
    for a,b in [((-.82,-.24),(-.40,-.53)),((-.40,-.53),(.13,-.62)),((.13,-.62),(.62,-.42))]:
        beam("Helle Ringmauer",(*a,.86),(*b,.86),.22,"chalk")
    for x in (-1.46,-1.13):
        house(x,-.31,.30,.42,.29,"ochre","oxide")


def alpbach():
    plinth("meadow")
    for x,y,s in [(-1.12,.43,.85),(.23,.61,.79),(.91,-.60,.87),(-.62,-.58,.68)]:
        w,d,h=.94*s,.84*s,.68*s
        house(x,y,w,d,h,"timber")
        box("Gemauerter Sockel",x,y,.005,w+.012,d+.012,h*.30,"chalk")
        box("Holzbalkon",x,y-d/2-.055,h*.40,w*1.05,.14,.10,"honey")
        for side in (-1,1):
            box("Blumenkasten",x+side*w*.27,y-d/2-.13,h*.44,w*.24,.065,.047,"timber")
            for dx in (-.045,.04):
                drum("Geranien",x+side*w*.27+dx,y-d/2-.14,h*.49,.059,.045,.055,7,"berry")
    fir(1.45,.53,0,1.01)
    fir(-1.57,-.51,0,.81)


def soelden():
    plinth("snow")
    # Angular mountain cross-section with a rising, continuous ski surface.
    verts=[(-1.63,-.85,0),(1.72,-.67,0),(1.68,1.13,0),(-1.62,1.13,0),
           (-1.63,-.85,.10),(1.72,-.67,.12),(1.29,.65,1.03),(.30,1.10,1.32),(-1.47,.89,.81)]
    shape("Schneeflanke",verts,[(0,1,5,4),(1,2,6,5),(2,3,8,7,6),(3,0,4,8)],"rock")
    shape("Piste und Gipfel",verts,[(4,5,6),(4,6,7),(4,7,8)],"snow")
    box("Gipfelfundament",.34,.77,.88,.91,.54,.35,"rock")
    for x,y,z,w in ((.34,.77,1.23,1.06),(.54,.78,1.56,.90)):
        box("ice Q · Glasriegel",x,y,z,w,.64,.31,"glass")
        box("Geschossband",x,y,z+.30,w+.06,.69,.045,"snow")
        for dx in (-.30,0,.30):
            box("Glaspfosten",x+dx,y-.325,z,.022,.025,.30,"silver")
    beam("Seil",(-1.40,-.76,.83),(.04,.67,1.68),.028,"ink")
    beam("Stütze",(-1.4,-.76,.06),(-1.4,-.76,.85),.07,"slate")
    for x,y,z in ((-1.12,-.48,.98),(-.56,.07,1.31)):
        beam("Gehänge",(x,y,z),(x,y,z-.14),.028,"ink")
        box("Gondel",x,y,z-.36,.23,.21,.22,"oxide")
        box("Gondelfenster",x,y-.11,z-.26,.19,.021,.09,"glass")
    for x,y,z in ((.58,-.72,.12),(.78,-.29,.37),(.96,.11,.62)):
        beam("Pistenstange",(x,y,z),(x,y,z+.25),.032,"oxide")
        box("Pistenfähnchen",x+.08,y,z+.17,.16,.027,.075,"oxide")


def ischgl():
    plinth("snow")
    house(-.82,.37,1.29,.84,.75,"timber","snow")
    box("Bar · offene Front",-.82,-.084,.12,.98,.035,.42,"ink")
    box("Bartresen",-.82,-.27,.15,1.12,.24,.19,"honey")
    for x in (-1.26,-1.06,-.86,-.66,-.46):
        drum("Lichterkette",x,-.09,.60,.05,.05,.085,8,"lamp")
    box("Holzterrasse",.59,-.36,.01,1.70,1.12,.08,"honey")
    drum("Schirmbar",.57,-.35,.10,.38,.42,.34,12,"timber")
    drum("Schirmmast",.57,-.35,.42,.045,.045,.53,10,"slate")
    parasol=drum("Gestreifter Schirm",.57,-.35,.89,.68,.07,.23,12,"berry")
    parasol.data.materials.append(palette["chalk"])
    for face in list(parasol.data.polygons)[2::2]:
        face.material_index=1
    for x in (-1.46,-1.28,-1.09):
        for dx in (0,.07):
            beam("Abgestellte Ski",(x+dx,-.80,.03),(x+dx+.17,-.70,.52),.044,"oxide" if dx else "ochre")
    beam("Skiständer",(-1.57,-.71,.30),(-.83,-.71,.30),.06,"timber")
    for x,y,coat in ((.31,-.89,"ochre"),(1.19,-.43,"berry")):
        for dx in (-.035,.035):
            box("Skistiefel",x+dx,y,.085,.051,.09,.10,"slate")
        drum("Skijacke",x,y,.18,.085,.073,.16,8,coat)
        drum("Skibrille",x,y,.34,.058,.060,.057,8,"ink")
        drum("Helm",x,y,.397,.065,.048,.042,8,"snow")
    fir(1.36,.58,.01,.95)
    fir(1.04,.86,.01,.65)


places = [
    ("Innsbruck","Goldenes Dachl und Mariahilf",innsbruck),
    ("Hall in Tirol","Münzerturm und Burg Hasegg",hall),
    ("Schwaz","Stollenmund und Grubenbahn",schwaz),
    ("Wörgl","Bahnhof und Gleisfächer",woergl),
    ("Kufstein","Kaiserturm über dem Inn",kufstein),
    ("Alpbach","Holzbalkone und Geranien",alpbach),
    ("Sölden","Gaislachkogl und ice Q",soelden),
    ("Ischgl","Schirmbar an der Talabfahrt",ischgl),
]
angle,elevation = radians(18),radians(24)
right = Vector((cos(angle),sin(angle),0))
back = Vector((-sin(angle),cos(angle),0))
up = back*sin(elevation)+Vector((0,0,cos(elevation)))
eye = right.cross(up)

def label(text,center,size,color):
    font = bpy.data.curves.new(text,"FONT")
    font.body, font.size, font.align_x = text,size,"CENTER"
    font.materials.append(palette[color])
    obj = bpy.data.objects.new(text,font)
    scene.collection.objects.link(obj)
    obj.location = center
    obj.rotation_euler = eye.to_track_quat("Z","Y").to_euler()
    obj.visible_shadow = False


for i,(name,caption,build) in enumerate(places):
    collection = bpy.data.collections.new(name)
    build()
    instance = bpy.data.objects.new(name,None)
    instance.instance_type,instance.instance_collection = "COLLECTION",collection
    scene.collection.objects.link(instance)
    x,y = (i%4-1.5)*4.72,(.5-i//4)*4.82
    instance.location = x*right + (y/sin(elevation))*back
    label(name,x*right+(y-1.48)*up+3*eye,.38,"ink")
    label(caption,x*right+(y-1.83)*up+3*eye,.20,"slate")

collection = scene.collection
box("Atelier",0,0,-.35,200,200,.09,"chalk")
bpy.ops.object.camera_add(location=eye*35+up*.10)
scene.camera=bpy.context.object
scene.camera.rotation_euler=(-eye).to_track_quat("-Z","Y").to_euler()
scene.camera.data.type="ORTHO"
scene.camera.data.ortho_scale=19.2
bpy.ops.object.light_add(type="SUN")
sun=bpy.context.object
sun.rotation_euler=Vector((.50,.40,-1)).to_track_quat("-Z","Y").to_euler()
sun.data.energy=2.4
sun.data.angle=radians(14)
scene.world=bpy.data.worlds.new("Atelierlicht")
scene.world.use_nodes=True
scene.world.node_tree.nodes["Background"].inputs[0].default_value=(.85,.90,1,1)
scene.world.node_tree.nodes["Background"].inputs[1].default_value=.64
scene.render.engine="CYCLES"
scene.cycles.samples=28
scene.cycles.use_denoising=True
scene.render.resolution_x,scene.render.resolution_y=2000,1040
scene.render.resolution_percentage=100
scene.render.filepath="//ortsminiaturen.png"
for area in bpy.context.screen.areas:
    if area.type=="VIEW_3D":
        area.spaces.active.region_3d.view_perspective="CAMERA"
        area.spaces.active.shading.color_type="MATERIAL"
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(out/"ortsminiaturen.blend"),compress=True)
bpy.ops.render.render(write_still=True)
