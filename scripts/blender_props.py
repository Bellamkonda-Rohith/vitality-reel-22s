import math
import os
import bpy

OUT_DIR = os.path.abspath("public/assets")
os.makedirs(OUT_DIR, exist_ok=True)


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_WORKBENCH"
    scene.render.resolution_x = 640
    scene.render.resolution_y = 640
    scene.render.film_transparent = True
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"

    shading = scene.display.shading
    shading.light = "STUDIO"
    shading.color_type = "MATERIAL"
    shading.show_object_outline = True
    shading.object_outline_color = (0.04, 0.04, 0.04)
    shading.show_cavity = True
    shading.cavity_type = "BOTH"

    cam_data = bpy.data.cameras.new("Cam")
    cam_obj = bpy.data.objects.new("Cam", cam_data)
    scene.collection.objects.link(cam_obj)
    cam_obj.location = (0, -5.2, 2.4)
    cam_obj.rotation_euler = (math.radians(66), 0, 0)
    scene.camera = cam_obj


def make_mat(name, rgba):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = rgba
    return mat


def render_to(filename):
    bpy.context.scene.render.filepath = os.path.join(OUT_DIR, filename)
    bpy.ops.render.render(write_still=True)


def build_jar():
    reset_scene()
    m_cream = make_mat("Cream", (0.95, 0.94, 0.90, 1))
    m_red = make_mat("Red", (1.0, 0.23, 0.19, 1))
    m_black = make_mat("Black", (0.05, 0.05, 0.05, 1))
    m_lime = make_mat("Lime", (0.85, 1.0, 0.0, 1))

    bpy.ops.mesh.primitive_cylinder_add(vertices=28, radius=1.05, depth=1.2, location=(0, 0, 0))
    jar = bpy.context.active_object
    jar.data.materials.append(m_cream)

    bpy.ops.mesh.primitive_cylinder_add(vertices=28, radius=1.08, depth=0.35, location=(0.2, 0, 1.05), rotation=(0.25, -0.35, 0))
    lid = bpy.context.active_object
    lid.data.materials.append(m_black)

    # Splash droplets
    for i in range(7):
        ang = i * 0.9
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=0.18 + (i % 3) * 0.07, location=(math.cos(ang) * 0.7, math.sin(ang) * 0.5, 0.8 + (i % 3) * 0.35))
        drop = bpy.context.active_object
        drop.data.materials.append(m_red if i % 2 == 0 else m_lime)

    render_to("blender_jar.png")


def build_battery():
    reset_scene()
    m_black = make_mat("Black", (0.07, 0.07, 0.07, 1))
    m_red = make_mat("Red", (1.0, 0.23, 0.19, 1))
    m_lime = make_mat("Lime", (0.85, 1.0, 0.0, 1))

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(-0.55, 0, 0), rotation=(0, 0.12, 0.2))
    b1 = bpy.context.active_object
    b1.scale = (0.7, 0.7, 1.15)
    b1.data.materials.append(m_black)

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.65, 0, 0.25), rotation=(0, -0.22, -0.15))
    b2 = bpy.context.active_object
    b2.scale = (0.7, 0.7, 0.95)
    b2.data.materials.append(m_red)

    bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=0.35, depth=1.6, location=(0.05, -0.4, 0.2), rotation=(0, 0.4, 0))
    bolt = bpy.context.active_object
    bolt.data.materials.append(m_lime)

    render_to("blender_battery.png")


def build_bowl():
    reset_scene()
    m_cream = make_mat("Cream", (0.95, 0.94, 0.90, 1))
    m_teal = make_mat("Teal", (0.06, 0.55, 0.55, 1))
    m_lime = make_mat("Lime", (0.85, 1.0, 0.0, 1))
    m_red = make_mat("Red", (1.0, 0.23, 0.19, 1))

    bpy.ops.mesh.primitive_cone_add(vertices=32, radius1=0.75, radius2=1.35, depth=0.95, location=(0, 0, -0.25))
    bowl = bpy.context.active_object
    bowl.data.materials.append(m_cream)

    # Floating exploded ingredient discs
    layers = [
        (0.35, 1.05, m_teal),
        (0.85, 0.95, m_lime),
        (1.35, 0.85, m_red),
    ]
    for z, r, mat in layers:
        bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=r, depth=0.16, location=(0, 0, z))
        disc = bpy.context.active_object
        disc.data.materials.append(mat)

    render_to("blender_bowl.png")


def build_heart():
    reset_scene()
    m_red = make_mat("Red", (1.0, 0.23, 0.19, 1))
    m_lime = make_mat("Lime", (0.85, 1.0, 0.0, 1))

    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=16, radius=0.82, location=(-0.45, 0, 0.35))
    bpy.context.active_object.data.materials.append(m_red)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=16, radius=0.82, location=(0.45, 0, 0.35))
    bpy.context.active_object.data.materials.append(m_red)
    bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=1.18, radius2=0.05, depth=1.55, location=(0, 0, -0.35), rotation=(math.radians(180), 0, 0))
    bpy.context.active_object.data.materials.append(m_red)

    bpy.ops.mesh.primitive_torus_add(major_radius=1.45, minor_radius=0.06, location=(0, 0, 0.1), rotation=(0.6, 0.4, 0))
    bpy.context.active_object.data.materials.append(m_lime)

    render_to("blender_heart.png")


def build_moon():
    reset_scene()
    m_lime = make_mat("Lime", (0.85, 1.0, 0.0, 1))
    m_cream = make_mat("Cream", (0.95, 0.94, 0.90, 1))

    bpy.ops.mesh.primitive_torus_add(major_radius=1.05, minor_radius=0.22, location=(0, 0, 0.25), rotation=(math.radians(75), 0.35, 0))
    bpy.context.active_object.data.materials.append(m_lime)

    for i in range(5):
        ang = i * 1.25
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.14, location=(math.cos(ang) * 1.45, 0, math.sin(ang) * 0.9 + 0.3))
        bpy.context.active_object.data.materials.append(m_cream)

    render_to("blender_moon.png")


if __name__ == "__main__":
    build_jar()
    build_battery()
    build_bowl()
    build_heart()
    build_moon()
    print("Rendered 5 Blender 3D props ->", OUT_DIR)
