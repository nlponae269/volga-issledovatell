"""Build the post office with Blender. Run from the repository root with Blender 4.x."""
from pathlib import Path
import json
import math
import random
import subprocess

import bpy
from mathutils import Euler, Matrix

bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
rng = random.Random(1450)
root = Path(__file__).resolve().parents[1]
output = root / "res" / "pochta.glb"
output.parent.mkdir(parents=True, exist_ok=True)

def material(name, color, roughness=.8, metallic=0):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = mat.diffuse_color
    shader.inputs["Roughness"].default_value = roughness
    shader.inputs["Metallic"].default_value = metallic
    return mat

cream = material("Осенняя штукатурка", (.35, .39, .32))
grout = material("Швы", (.11, .16, .14))
tiles = material("Post office ceramic", (.24, .38, .32), .48)
floor = [material(f"Линолеум {i}", (.16+i*.016, .132+i*.011, .10+i*.009), .47) for i in range(5)]
boards = [material(f"Дерево {i}", (.14+i*.035, .078+i*.017, .042+i*.008), .68) for i in range(4)]
red = material("Бордовая обивка", (.24, .047, .035))
metal = material("Серая сталь", (.11, .13, .13), .38, .55)
black = material("Тёмная краска", (.025, .031, .028))
paper = material("Кремовая бумага", (.65, .56, .39))
green = material("Зелёный картон", (.13, .22, .145))
yellow = material("Лампа", (.8, .57, .25))
win = material("Рамы", (.32, .36, .34))
atlas_mat = material("Dvory panel atlas", (.57, .54, .49), .9)

# The scene uses game coordinates. Blender Z is the vertical axis.
def game_point(x, y, z):
    return (x, -z, y)

cube_meshes = {}

def box(name, pos, size, mat, angle=0):
    if mat.name not in cube_meshes:
        bpy.ops.mesh.primitive_cube_add(size=1)
        template = bpy.context.object
        mesh = template.data
        mesh.materials.append(mat)
        cube_meshes[mat.name] = mesh
        bpy.data.objects.remove(template, do_unlink=True)
    obj = bpy.data.objects.new(name, cube_meshes[mat.name])
    bpy.context.collection.objects.link(obj)
    obj.location = game_point(*pos)
    obj.scale = (size[0], size[2], size[1])
    obj.rotation_euler.z = math.radians(angle)
    return obj

def anchor(name, x, y, z):
    obj = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(obj)
    obj.location = game_point(x, y, z)

def cylinder(name, pos, radius, depth, mat, face=False):
    bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=radius, depth=depth, location=game_point(*pos))
    obj = bpy.context.object
    obj.name = name
    obj.data.materials.append(mat)
    if face:
        obj.rotation_euler.x = math.pi / 2
    return obj

box("Основание", (0, -.10, 0), (8.3, .18, 10.1), grout)
for x in range(10):
    for z in range(13):
        box("Линолеум", (-3.6+x*.8, -.012, -4.8+z*.8), (.797, .028, .797), rng.choice(floor))

box("Потолок", (0, 3.28, 0), (8.25, .16, 10), cream)
for x, length, center in [(-4.05, 10, 0), (4.05, 3, -3.5), (4.05, 3.6, 3.2)]:
    box("Стена", (x, 1.63, center), (.19, 3.3, length), cream)
box("Стена под окном", (4.05, .49, -.30), (.19, 1, 3.4), grout)
box("Стена над окном", (4.05, 2.98, -.30), (.19, .62, 3.4), cream)
def tile_band(name, pos, size, along_x):
    obj = box(name, pos, size, tiles)
    obj.data = obj.data.copy()
    # Repeat the ImageGen sheet every four glazed tiles, at 36 cm per tile.
    layer = obj.data.uv_layers.active
    for loop in obj.data.loops:
        vertex = obj.data.vertices[loop.vertex_index].co
        horizontal = pos[0] + vertex.x * size[0] if along_x else pos[2] - vertex.y * size[2]
        vertical = pos[1] + vertex.z * size[1] - .12
        layer.data[loop.index].uv = (horizontal / 1.44, vertical / 1.44)

for z in (-5.03, 5.03):
    box("Торцевая стена", (0, 1.64, z), (8.2, 3.3, .18), cream)
    inner_z = z - math.copysign(.102, z)
    tile_band("Кафель", (0, .66, inner_z), (8.07, 1.08, .036), True)
    box("Цоколь", (0, .07, z - math.copysign(.13,z)), (8.1,.14,.08), black)
tile_band("Кафель", (-3.94, .66, 0), (.04, 1.08, 10), False)
tile_band("Кафель под окном", (3.94, .53, 0), (.04, .82, 10), False)

# Window, sill, and real geometry outside the opening.
box("Подоконник", (3.99,.98,-.3), (.54,.10,3.55), win)
for z in (-2,-.3,1.4):
    box("Оконная рама", (4.02,1.86,z), (.19,1.72,.09), win)
for y in (1.04,2.25,2.69):
    box("Оконная рама", (4.02,y,-.3), (.19,.075,3.42), win)
asphalt = material("Мокрый асфальт", (.085, .098, .093), .27)
grass = material("Мокрая трава", (.105, .135, .089))
box("Двор", (29, -.23, 0), (50, .26, 105), grass)
box("Проезд", (13.7, -.083, 0), (5.9, .044, 75), asphalt)
box("Тротуар", (9.5, -.047, 0), (2.28, .10, 75), win)
for z in range(-32, 33):
    box("Бордюр", (10.62, .002, z), (.16, .15, .965), grout)

# Import the 9-floor shells and detail geometry produced by Dvory's panel().
panel_data = json.loads(subprocess.check_output(
    ["node", str(root / "src" / "export_pochta_panels.mjs")], cwd=root))
facade_materials = {}

def panel_material(item):
    rgb = tuple(round(v, 3) for v in item.get("color", (.36, .34, .31)))
    key = (item["material"], rgb)
    if key not in facade_materials:
        facade_materials[key] = material(f"Dvory {len(facade_materials)}", rgb, .78)
    return facade_materials[key]

# Convert a right-handed Three.js y-up rotation into Blender's z-up basis.
basis = Matrix(((1, 0, 0), (0, 0, -1), (0, 1, 0)))
for item in panel_data["meshes"]:
    mat = panel_material(item)
    if item["type"] == "box":
        box("Панелька из Дворов", item["at"], item["size"], mat, math.degrees(item["rotation"]))
    else:
        rx, rz = item["rx"], item["rz"]
        top, bottom, height = item["size"]
        bpy.ops.mesh.primitive_cone_add(vertices=item["sides"], radius1=bottom,
            radius2=top, depth=height, location=game_point(*item["at"]))
        obj = bpy.context.object
        obj.name = "Труба панельки"
        obj.data.materials.append(mat)
        tilt = Euler((rx, 0, rz), "XYZ").to_matrix()
        heading = Matrix.Rotation(item["rotation"], 3, "Y")
        obj.rotation_euler = (basis @ heading @ tilt @ basis.transposed()).to_euler()

for face in panel_data["facades"]:
    w, h = face["size"]
    vertices = [(-w/2, 0, h/2), (w/2, 0, h/2), (-w/2, 0, -h/2), (w/2, 0, -h/2)]
    mesh = bpy.data.meshes.new("Фасад из Дворов")
    mesh.from_pydata(vertices, [], [(0, 2, 1), (2, 3, 1)])
    mesh.materials.append(atlas_mat)
    uv = mesh.uv_layers.new()
    for loop in mesh.loops:
        u, v = face["uv"][loop.vertex_index*2:loop.vertex_index*2+2]
        uv.data[loop.index].uv = (u / 36, (v - 1.6) / 11.2)
    obj = bpy.data.objects.new("Фасад из Дворов", mesh)
    bpy.context.collection.objects.link(obj)
    obj.location = game_point(*face["at"])
    obj.rotation_euler.z = face["yaw"]

# Sorting cabinet, worktables, chair, and mail.
box("Корпус сортировочной", (-.25,1.35,-4.59), (4.0,2.66,.25), boards[0])
for row in range(6):
    box("Полка", (-.25,.78+row*.31,-4.35), (4,.055,.48), boards[2])
for col in range(9):
    x=-2.25+col*.5
    box("Разделитель", (x,1.55,-4.34), (.047,1.61,.48), boards[1])
for i in range(18):
    x=-2.02+rng.randrange(8)*.5
    y=.82+rng.randrange(5)*.31
    box("Письмо на полке", (x,y,-4.31), (.24,.026,.29), paper, rng.uniform(-12,12))

def desk(name, x, z, width, depth):
    box(name, (x,.92,z), (width,.13,depth), boards[2])
    for dx in (-width/2+.11,width/2-.11):
        for dz in (-depth/2+.1,depth/2-.1):
            box("Ножка стола", (x+dx,.43,z+dz), (.10,.88,.10), boards[0])

desk("Журнальный стол", -2.80,.36,1.33,1.74)
desk("Стол с конвертом", 2.69,-1.59,1.33,1.67)
box("Журнал", (-2.46,1.02,.35), (.38,.065,.30), green, 12)
box("Страницы журнала", (-2.44,1.054,.35), (.33,.023,.24), paper, 12)
box("Конверт", (2.28,1.007,-1.42), (.36,.024,.22), paper, -18)
for i in range(7):
    box("Бланк", (rng.uniform(2.4,3.1),.998+i*.006,rng.uniform(-2.2,-1.7)), (.26,.012,.22), paper, rng.uniform(-25,25))
box("Сиденье стула", (-2.56,.52,1.68), (.53,.13,.55), red)
box("Спинка стула", (-2.56,.94,1.93), (.54,.46,.12), red)
for x in (-2.77,-2.35):
    for z in (1.48,1.88):
        box("Ножка стула", (x,.25,z), (.051,.5,.054), metal)
box("Почтовый ящик", (.26,.49,-4.10), (1.07,.89,.73), metal)
box("Дверца ящика", (.26,.49,-3.72), (.99,.81,.05), boards[1])
box("Замок", (.53,.55,-3.676), (.20,.145,.055), metal)
for x in (.49,.57):
    box("Лимб замка", (x,.55,-3.639), (.043,.063,.023), paper)

cylinder("Корпус часов", (2.78,2.25,-4.88), .36,.10, black, True)
cylinder("Циферблат", (2.78,2.25,-4.817), .302,.043, paper, True)
for i in range(12):
    a=math.tau*i/12
    box("Отметка часов", (2.78+math.sin(a)*.265,2.25+math.cos(a)*.265,-4.786), (.025,.025,.02), black)

box("Рамка фотографии", (-2.86,1.95,-4.84), (1.40,.80,.15), boards[0])
box("Основа фотографии", (-2.86,1.95,-4.75), (1.32,.725,.055), paper)
box("Входная дверь", (0,1.09,4.83), (1.11,2.17,.23), boards[0])
box("Ручка двери", (.36,1.0,4.68), (.16,.047,.045), metal)
box("Светильник", (0,3.14,-1.7), (1.6,.12,.32), black)
box("Рассеиватель", (0,3.06,-1.7), (1.48,.06,.24), yellow)

anchor("Journal", -2.46,1.12,.35)
anchor("Envelope", 2.28,1.10,-1.42)
anchor("Clock", 2.78,2.25,-4.76)
anchor("Lock", .38,.68,-3.60)
anchor("Photo", -2.86,1.95,-4.702)

bpy.ops.export_scene.gltf(filepath=str(output), export_format="GLB")
