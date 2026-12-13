"""Exterior studies for the fictional Pennines set. Coordinates in Blender metres."""
from math import atan2, hypot

from vehicle_details import VehicleDetails


def building(key, w, d, h, material, source, plinth):
    geo = VehicleDetails()
    brick = material("Pennines brick", (.36, .18, .12))
    grit = material("Pennine gritstone", (.36, .31, .24))
    board = material("Weathered boarding", (.20, .15, .11))
    slate = material("Pennines slate", (.15, .18, .19))
    trim = material("Painted window joinery", (.69, .68, .59))
    glass = material("Reflected sky", (.18, .31, .34))
    zinc = material("Weathered zinc", (.46, .49, .48))
    dark = material("Recess", (.10, .12, .12))
    kit = []

    def gabled(x, y, width, depth, eave, ridge, wall):
        geo.box(wall, (x,y,eave/2), (width,depth,eave))
        geo.box(plinth,(x,y,.16),(width+.06,depth+.06,.32))
        half=width/2
        verts=[(x+u,y+v,z) for v in (-depth/2,depth/2)
               for u,z in [(-half,eave),(half,eave),(0,ridge)]]
        geo.mesh(wall,verts,[(0,1,2),(5,4,3),(0,2,5,3),(2,1,4,5)])
        rise=ridge-eave
        for sign in (-1,1):
            # Sloped rectangular roof boards, thick enough to cast an eaves shadow.
            a,b=x+sign*(half+.18),x
            z0,z1=eave-.18*rise/half,ridge
            pts=[(u,y+v,z+off) for off in (0,.13) for v in (-depth/2-.21,depth/2+.21)
                 for u,z in [(a,z0),(b,z1)]]
            faces=[(0,1,3,2),(6,7,5,4),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
            geo.mesh(slate,pts,faces if sign>0 else [f[::-1] for f in faces])

    def pane(x, y, z, width, height, side):
        geo.box(trim,(x,y,z),(width+.12,.13,height+.13))
        geo.box(glass,(x,y+side*.09,z),(width,.06,height))
        geo.box(trim,(x,y+side*.13,z+.12*height),(width,.04,.055))
        geo.box(trim,(x,y+side*.13,z),(.055,.04,height))

    def shutter(x, y, width, height, side):
        geo.box(dark,(x,y,height/2),(width+.16,.20,height+.10))
        geo.box(zinc,(x,y+side*.12,height/2),(width,.07,height))
        for i in range(1,int(height/.24)):
            geo.box(slate,(x,y+side*.16,.24*i),(width-.04,.028,.023))
        geo.box(grit,(x,y+side*.065,height+.19),(width+.50,.36,.27))

    def side_windows(x, side, zs, ys, width, height):
        for y in ys:
            for z in zs:
                geo.box(trim,(x,y,z),(.13,width+.12,height+.12))
                geo.box(glass,(x+side*.085,y,z),(.055,width,height))
                geo.box(trim,(x+side*.122,y,z),(.038,.058,height))
                geo.box(trim,(x+side*.122,y,z+.16*height),(.038,width,.052))

    eave=h*.66
    if key=="bauhof":
        # A long stone shed and a smaller workshop flank the open stockyard.
        gabled(-w*.26,d*.14,.45*w,.67*d,h*.66,h*.96,grit)
        gabled(w*.24,d*.26,.40*w,.40*d,h*.52,h*.72,trim)
        shutter(w*.24,d*.06,.26*w,h*.45,-1)
        for x in (-.41,-.30,-.19,-.08):
            pane(w*x,d*(-.195),h*.53,1.14,1.26,-1)
        for i in range(6):
            geo.box(board,(w*.35,-d*.20,.15+i*.18),(.20*w,.26*d,.14))
        kit.append(source("City Kit - Industrial","shipping-container-b",(5.95,2.42,2.58),(-w*.35,-d*.41,0)))
    elif key=="fahrzeughalle":
        # The sliding leaves reveal the dark interior of the tall single portal.
        blue=material("Finghall weathered sheeting",(.25,.42,.55))
        inner=material("Garage interior",(.056,.067,.068))
        gabled(0,0,.98*w,.96*d,h*.75,h*.98,blue)
        for i in range(69):
            geo.box(zinc,(-.488*w+i*w*.01435,-d*.483,h*.373),(.026,.06,.747*h))
        geo.box(inner,(w*.08,-d*.49,h*.339),(.38*w,.22,.676*h))
        geo.box(blue,(-w*.28,-d*.505,h*.334),(.32*w,.15,.665*h))
        pane(-.345*w,-.52*d,h*.48,.10*w,.17*h,-1)
        geo.box(zinc,(0,-d*.492,h*.711),(.90*w,.17,.13))
        kit.append(source("City Kit - Commercial","detail-overhang-wide",(.15*w,1.05,.14),(-w*.30,-d*.50,h*.69)))
    elif key=="materiallager":
        green=material("Pennine corrugated green",(.16,.23,.15))
        gabled(-.10*w,d*.055,.76*w,.86*d,h*.75,h*.98,green)
        for i in range(58):
            geo.box(green,(-.47*w+i*.013*w,-.378*d,h*.37),(.045,.065,h*.735))
        geo.box(dark,(0,-d*.384,h*.264),(w*.24,.12,.527*h))
        for x in (.12,.34):
            for i in range(8):
                geo.box(board,(w*x,-d*.437,.098+i*.17),(.195*w,.12*d,.16))
        kit.append(source("City Kit - Industrial","shipping-container-a",(4.15,2.10,2.3),(.37*w,.16*d,0)))
    elif key=="pumpwerk":
        # Detached chimney and adjoining gables of unequal heights.
        gabled(.07*w,.11*d,.56*w,.67*d,h*.76,h*1.12,grit)
        gabled(-.26*w,.04*d,.34*w,.73*d,h*.49,h*.72,grit)
        for x in (-.10,.23):
            pane(x*w,-.228*d,h*.55,.11*w,.24*h,-1)
        for y in (-.10,.16,.34):
            side_windows(.35*w,1,[.46*h],[y*d],.10*d,.25*h)
        for i in range(12):
            radius=w*(.067-.018*i/11)
            geo.rod(grit,(-.40*w,-.39*d,h*.14*i),(-.40*w,-.39*d,h*.14*(i+1)),radius)
        for k,r in [(1.57,.055),(1.67,.061),(1.72,.059)]:
            geo.rod(slate,(-.40*w,-.39*d,h*k),(-.40*w,-.39*d,h*(k+.047)),w*r)
        kit.append(source("City Kit - Commercial","detail-overhang-wide",(1.86,.95,.18),(.07*w,-.24*d,h*.45)))
    elif key=="unterkunft":
        # The Edale group steps down into the valley; the lower lodges have their own ridges.
        for i,(x,y,width,depth) in enumerate([(-.32,.03,.34,.91),(.025,.14,.33,.70),(.337,-.01,.30,.94)]):
            base=eave*(1 if i==0 else .83 if i==2 else .60)
            gabled(w*x,d*y,w*width,d*depth,base,base+h*(.32 if i!=1 else .22),board if i!=1 else grit)
            for side in (-1,1):
                front=d*(y+side*depth/2)
                for dx in (-.25,.25):
                    pane(w*(x+dx*width),front,base*.48,w*width*.25,1.36,side)
                pane(w*x,front,base+.26,w*width*.18,.91,side)
        kit.append(source("City Kit - Commercial","detail-overhang-wide",(2.6,1.15,.20),(w*.02,-d*.25,2.25)))
        geo.box(dark,(w*.02,-d*.217,1.05),(1.22,.16,2.10))
        for x,side in [(-w*.49,-1),(w*.487,1)]:
            side_windows(x,side,[2.15],[-d*.27,0,d*.27],1.62,1.31)
    elif key=="einsatzleitung":
        # Two-storey headquarters wing and a lower entrance volume.
        gabled(-.14*w,0,.69*w,.97*d,.77*h,.98*h,grit)
        gabled(.348*w,.065*d,.274*w,.67*d,.53*h,.68*h,brick)
        for side in (-1,1):
            y=side*.485*d
            for x in (-.39,-.225,.075):
                for z in (.24,.565):
                    pane(w*x,y,h*z,w*.086,h*.19,side)
            pane(-w*.066,y,h*.58,w*.115,h*.35,side)
            geo.box(dark,(-w*.066,y+side*.03,1.10),(1.52,.18,2.20))
        kit.append(source("City Kit - Commercial","detail-overhang-wide",(3.38,1.25,.21),(-w*.066,-d*.50,2.37)))
        side_windows(-.485*w,-1,[.24*h,.56*h],[-.31*d,0,.31*d],1.32,1.57)
        side_windows(.485*w,1,[.25*h],[-.13*d,.20*d],1.35,1.41)
    elif key=="rettungswache":
        gabled(0,0,w*.98,d*.94,.73*h,.98*h,brick)
        for side in (-1,1):
            y=side*.47*d
            for x in (-.295,-.02):
                shutter(w*x,y,w*.245,h*.58,side)
            pane(w*.33,y,2.16,1.41,1.17,side)
            geo.box(trim,(w*.21,y,.99),(1.16,.20,1.98))
            geo.box(slate,(w*.21,y+side*.14,.97),(.99,.07,1.93))
            geo.box(trim,(-w*.16,y+side*.11,h*.69),(w*.32,.15,.52))
            geo.box(glass,(-w*.16,y+side*.20,h*.69),(w*.22,.05,.11))
        kit.append(source("City Kit - Commercial","detail-overhang-wide",(2.27,1.10,.18),(w*.21,-d*.46,2.16)))
        for sign in (-1,1):
            side_windows(sign*.49*w,sign,[h*.53],[-d*.26,.02*d,.29*d],1.00,.76)
    else:
        # Haworth's stone gable and corrugated train shed face the yard side by side.
        gabled(-w*.245,0,w*.49,d*.95,h*.75,h*.98,grit)
        gabled(w*.235,d*.04,w*.47,d*.86,h*.55,h*.78,board)
        for side in (-1,1):
            ys=side*d*.475
            for dx in (-.39,-.24,-.09):
                pane(w*dx,ys,h*.64,w*.085,h*.18,side)
            y=d*(.04+side*.43)
            for dx in (.113,.350):
                shutter(w*dx,y,w*.179,h*.49,side)
                for off in (-.72,.72):
                    geo.box(slate,(w*dx+off,y+side*.68,.055),(.07,1.39,.11))
        kit.append(source("City Kit - Industrial","shipping-container-c",(5.95,2.42,2.58),(-w*.24,d*.5+1.3,0)))
        side_windows(-.49*w,-1,[h*.55],[-d*.31,0,.31*d],2.18,1.44)
    geo.flush()
    return kit


def cab_details(key,w,d,h,material):
    geo=VehicleDetails()
    seal=material("Cab rubber seals",(.065,.072,.075))
    pale=material("Ivory cab enamel",(.68,.69,.62))
    glass=material("Cab windscreen",(.17,.31,.35))
    steel=material("Galvanised load rails",(.46,.48,.47))
    # The lower windscreen lip is ahead of the roof; the top returns to the original cab.
    lower=-d*.456
    upper=-d*.432-.019
    sill=h*.502
    top=h*.753
    angle=-atan2(upper-lower,top-sill)
    centre=(0,(lower+upper)/2,(top+sill)/2)
    slant=hypot(top-sill,upper-lower)
    geo.box(seal,centre,(w*.845,.055,slant+.068),angle)
    geo.box(glass,(0,centre[1]-.038,centre[2]),(w*.786,.039,slant-.018),angle)
    geo.wipers(w*.375,lower-.044,sill-.014,lower-.046,sill+.029,seal)
    for side in (-1,1):
        geo.rod(pale,(side*w*.427,lower,sill-.048),(side*w*.427,upper,top+.048),.045)
    if key=="pritschenwagen":
        for side in (-1,1):
            geo.box(steel,(side*w*.438,-d*.126,h*.628),(.067,.069,h*.468))
            for z in (.48,.56):
                geo.box(steel,(side*w*.496,d*.16,h*z),(.027,d*.594,.035))
        for z in (.68,.755,.842):
            geo.box(steel,(0,-d*.126,h*z),(w*.89,.055,.052))
    else:
        for side in (-1,1):
            geo.box(pale,(side*w*.487,d*.15,h*.85),(.035,d*.56,h*.088))
        geo.box(steel,(0,-d*.15,h*.965),(w*.965,.065,.066))
    geo.flush()
