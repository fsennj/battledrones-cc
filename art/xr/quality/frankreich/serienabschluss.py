"""Exterior details for the fictional French foothill service buildings and truck."""
import bpy
from vehicle_details import VehicleDetails


def refine(key, w, d, h, material):
    if key in ("unterkunft", "pritschenwagen"):
        return
    detail = VehicleDetails()
    metal = material("Bardage zinc", (.38, .42, .42))
    dark = material("Joints de façade", (.075, .087, .087))
    light = material("Tôle claire", (.64, .65, .59))
    oak = material("Lames de bois", (.40, .265, .155))
    terra = material("Terre cuite", (.55, .232, .147))
    ink = material("Laque bleue", (.091, .176, .322))
    glass = material("Vitrage industriel", (.17, .28, .30))
    side_x, span, street = w*.29, w*.42, -d*.44
    eave = h*.79
    box = detail.box

    def recolour(objname, col):
        obj = bpy.data.objects.get(objname)
        if obj:
            for slot in obj.material_slots:
                slot.material = col

    def shutter(x, width, height):
        box(dark, (x, street-.145, height/2+.025), (width+.24, .17, height+.05))
        box(metal, (x, street-.250, height/2+.04), (width, .055, height-.08))
        for i in range(1, 9):
            box(light, (x, street-.295, height*i/9+.025), (width-.06, .045, .035))
        for i in range(4):
            box(glass, (x+width*(i-1.5)/4, street-.308, height*.75), (width*.18, .042, height*.091))

    if key in ("bauhof", "fahrzeughalle", "materiallager", "pumpwerk", "bahnwerkstatt"):
        roof = bpy.data.objects["Werkstattdach"]
        # Keep the low workshop wing in the Kenney footprint, with a shallow metal roof.
        for v in roof.data.vertices:
            v.co.z = eave + (v.co.z-eave)*(.18 if key in ("fahrzeughalle","materiallager","pumpwerk") else .44)
        recolour("Werkstattdach", metal)
        for s in [-1,1]:
            box(metal, (side_x+s*(span/2+.25),0,eave-.09), (.15,d*.88+.68,.24))
    if key=="bauhof":
        for i in range(1,20):
            z=.40+i*(eave-.63)/20
            for s in [-1,1]:
                box(oak,(w*.5+.132, s*d*.307, z),(.10,d*.246,.110))
        for s in [-1,1]:
            shutter(side_x+s*span*.25,min(4.22,span*.41),min(4.35,eave-.53))
    elif key=="fahrzeughalle":
        for i in range(3):
            x=side_x+span*(i-1)/3
            shutter(x,span*.297,eave-.42)
        for i in range(15):
            box(oak,(w*.5+.135,d*(i-7)*.055,eave*.87),(.11,.15,eave*.21))
    elif key=="materiallager":
        for i in range(2):
            shutter(side_x+span*(i-.5)/2,span*.453,eave-.44)
        for i in range(9):
            box(metal,(w*.5+.141,d*(i-4)*.095,eave*.43),(.10,.065,eave*.76))
    elif key=="bahnwerkstatt":
        for s in [-1,1]:
            x=side_x+s*span*.25
            shutter(x,span*.43,eave-.45)
            # Visible standard-gauge rails terminate flush with the door threshold.
            for rail in [-1,1]:
                box(dark,(x+rail*.7175,street-1.24,.085),(.098,2.35,.11))
            for i in range(4):
                box(oak,(x,street-.47-i*.56,.049),(2.17,.16,.089))
    elif key=="pumpwerk":
        green=material("Écran végétalisé",(.21,.32,.205))
        for name in ("building-l","detail-tank"):
            recolour(name,metal)
        box(dark,(side_x,street-.149,eave*.38),(span*.59,.16,eave*.76))
        box(metal,(side_x,street-.252,eave*.38),(span*.55,.056,eave*.71))
        for i in range(7):
            box(dark,(side_x,street-.295,eave*(.47+.028*i)),(span*.43,.05,.04))
        pipe=[(-w*.03,street,.82),(-w*.03,street-.56,.82),
              (-w*.03,street-.77,.72),(-w*.03,street-.90,.49),(-w*.03,street-.90,.12)]
        for a,b in zip(pipe,pipe[1:]):
            detail.rod(light,a,b,.20,16)
        for i in range(20):
            y=d*(i-9.5)*.043
            box(green,(w*.5+.152,y,eave*.50),(.14,.105,eave*.88))
        box(metal,(side_x,street-.23,eave*.86),(span*.63,.14,.20))
    elif key=="einsatzleitung":
        # The higher office wing and lower public-service wing remain independent volumes.
        # Thin ceramic piers sit between openings rather than masking the existing windows.
        left, joint=-w/2,w*.035
        recolour("Hauptbau",terra)
        for s in [-1,1]:
            for i in range(4):
                x=left+(joint-left)*i/3
                box(terra,(x,s*(d/2+.153),h*.49),(.165,.096,h*.91))
            for floor in (1,2):
                box(terra,((left+joint)/2,s*(d/2+.162),h*floor/3-.13),(joint-left,.088,.13))
    elif key=="rettungswache":
        # Upper blue cladding and light-coloured garage surround reflect ambulance depots.
        left,joint=-w/2,w*.035
        for s in [-1,1]:
            for z in (h*.55,h-.49):
                box(ink,((left+joint)/2,s*(d/2+.162),z),(joint-left+.05,.085,.27))
        box(ink,(left-.103,0,h-.49),(.118,d+.25,.27))
        recolour("Torlaibung", dark)
        recolour("Sektionaltor", light)
    elif key=="werkstattwagen":
        # A box body with shutter rails, underbody step and service shelving on its display side.
        for s in [-1,1]:
            sx=s*w*.514
            box(light,(sx,d*.17,h*.858),(.048,d*.583,.115))
            box(dark,(sx,d*.17,h*.425),(.055,d*.58,.085))
            for i in range(3):
                box(light,(sx,d*(-.104+i*.264),h*.641),(.056,.08,h*.428))
        sx=w*.521
        box(dark,(sx,d*.15,h*.638),(.035,d*.277,h*.386))
        for i in range(2):
            box(metal,(sx+.051,d*.15,h*(.535+i*.125)),(.112,d*.253,.046))
        red=material("Coffrets d’atelier",(.57,.16,.055))
        for y,height in [(.073,.124),(.153,.108),(.230,.133)]:
            box(red,(sx+.063,d*y,h*.555+height/2),(.111,d*.055,height))
            box(light,(sx+.113,d*y,h*.555+height*.63),(.023,d*.029,.014))
    existing=set(bpy.data.objects)
    detail.flush()
    for obj in set(bpy.data.objects)-existing:
        obj.name="Équipement communal · "+obj.data.materials[0].name

