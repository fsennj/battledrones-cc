"""Batch small static road-vehicle fittings by material. Blender axes are X across, Y along, Z up."""
from collections import defaultdict
from math import cos, pi, sin

import bpy
from mathutils import Matrix, Vector


class VehicleDetails:
    def __init__(self, collection=None):
        self.collection = collection or bpy.context.collection
        self.parts = defaultdict(lambda: ([], []))

    def mesh(self, material, points, faces):
        verts, indices = self.parts[material]
        offset = len(verts)
        verts.extend(points)
        indices.extend(tuple(offset + i for i in face) for face in faces)

    def box(self, material, centre, size, angle_x=0, angle_z=0):
        mat = Matrix.Rotation(angle_x, 3, 'X') @ Matrix.Rotation(angle_z, 3, 'Z')
        w, d, h = [n/2 for n in size]
        pts = [Vector(centre) + mat @ Vector((x, y, z)) for x,y,z in
               [(-w,-d,-h),(w,-d,-h),(w,d,-h),(-w,d,-h),
                (-w,-d,h),(w,-d,h),(w,d,h),(-w,d,h)]]
        self.mesh(material, pts, [(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)])

    def rod(self, material, a, b, radius, sides=8):
        a, b = Vector(a), Vector(b)
        axis = (b-a).normalized()
        basis = axis.cross(Vector((0,0,1) if abs(axis.z)<.9 else (0,1,0))).normalized()
        cross = axis.cross(basis)
        offsets = [radius * (cos(2*pi*i/sides)*basis+sin(2*pi*i/sides)*cross) for i in range(sides)]
        pts = [p+offset for p in (a,b) for offset in offsets]
        faces = [tuple(reversed(range(sides))), tuple(range(sides, 2*sides))]
        faces += [(i,(i+1)%sides,sides+(i+1)%sides,sides+i) for i in range(sides)]
        self.mesh(material, pts, faces)

    def wheel(self, side, x, y, z, radius, width, rubber, metal, paint, casing=True):
        # The Austrian and German models retain their original tyre. The shared fittings
        # supply the sidewall shoulder, alternating tread blocks, wheel nuts and rim lip.
        if casing:
            self.rod(rubber, (x-width/2,y,z), (x+width/2,y,z), radius*.97, 24)
        outer=x+side*width/2
        for extra, rad, ink in [(0.010,.67,rubber),(.024,.57,metal),(.039,.44,paint),(.055,.24,metal)]:
            self.rod(ink,(outer-side*.03,y,z),(outer+side*extra,y,z),radius*rad,20)
        for i in range(8):
            angle=2*pi*i/8
            self.box(metal,(outer+side*.048,y+radius*.355*cos(angle),z+radius*.355*sin(angle)),(.024,.041,.041))
        for i in range(18):
            for edge in (-1,1):
                angle=2*pi*i/18+edge*.036
                self.box(rubber,(x+edge*width*.21,y-radius*.973*sin(angle),z+radius*.973*cos(angle)),
                         (width*.53,radius*.205,radius*.045),angle,edge*.23)

    def mirror(self, side, base, centre, metal, glass):
        x, y, z=base
        xx, yy, zz=centre
        for dy,dz in [(.02, -.10),(.04,.10)]:
            self.rod(metal,(x,y+dy,z+dz),(xx,yy,zz),.019)
        self.box(metal,(xx,yy,zz),(.13,.078,.23))
        self.box(glass,(xx,yy+.044,zz),(.102,.013,.182))

    def wipers(self, half, bot_y, bot_z, top_y, top_z, rubber):
        for side in (-1,1):
            self.rod(rubber,(side*half*.24,bot_y,bot_z),(side*half*.54,top_y,top_z),.013)
            self.rod(rubber,(side*half*.28,top_y-.005,top_z-.018),
                     (side*half*.91,top_y+.005,top_z+.025),.016)

    def tool(self, x, y, z, wood, metal, strap):
        self.rod(wood,(x,y-.47,z),(x,y+.31,z),.024)
        self.box(metal,(x,y+.37,z),(.19,.222,.035),0,-.04)
        for off in (-.26,.14):
            self.box(strap,(x,y+off,z),(.071,.051,.061))

    def flush(self):
        for material,(verts,faces) in self.parts.items():
            label = "Fahrzeugdetails · " + material.name
            mesh = bpy.data.meshes.new(label)
            mesh.from_pydata(verts, [], faces)
            mesh.materials.append(material)
            mesh.update()
            obj = bpy.data.objects.new(label, mesh)
            self.collection.objects.link(obj)
