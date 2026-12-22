from lib import *
import os
D='/var/lib/claude-uploads/1581a994bd15607e.disk/'
def soldier(f,loc,rot,pose='garde',yaw=0,small=1):
    bef=set(bpy.data.objects);bpy.ops.import_scene.fbx(filepath=D+f);new=[o for o in bpy.data.objects if o not in bef];arm=[o for o in new if o.type=='ARMATURE'][0]
    if arm.animation_data:arm.animation_data_clear()
    for i in bpy.data.images:
        if i.size[0]>2048 and small:i.scale(1024,1024)
    pb=arm.pose.bones;pre=[b.name for b in pb if b.name.endswith('Hips')][0][:-4]
    for b in pb:b.matrix_basis=Matrix()
    root=empty('sol',(0,0,0));arm.parent=root;bpy.context.view_layer.update()
    P=lambda n:arm.matrix_world@pb[pre+n].head
    h=(P('HeadTop_End') if pre+'HeadTop_End' in pb else P('Head')).z
    # carabine tenue en position basse : poignee pres de la hanche droite, garde-main devant
    y=-1  # le personnage regarde vers -Y
    sz=h/1.8
    if pose=='garde':gr=Vector((-.13,-.24,1.06))*sz;dr=Vector((.62,-.42,-.52)).normalized()
    else:gr=Vector((-.12,-.22,1.18))*sz;dr=Vector((.70,-.35,.32)).normalized()
    rf=rifle(root,s=1.25*sz);X=dr;Z=Vector((0,0,1));Yv=Z.cross(X).normalized();Zv=X.cross(Yv);M=Matrix((X,Yv,Zv)).transposed().to_4x4();M=Matrix.Translation(gr-M.to_3x3()@Vector((-.09,0,-.08))*1.25*sz)@M@Matrix.Scale(1.25*sz,4);rf.matrix_local=M
    bpy.context.view_layer.update()
    def ik(side,pt,pole):
        t=empty('t',pt,0,root);q=empty('p',pole,0,root);c=pb[pre+side+'ForeArm'].constraints.new('IK');c.target=t;c.pole_target=q;c.chain_count=2;c.use_tail=True;return c
    a=ik('Right',M@Vector((-.115,-.02,-.09)),Vector((-.65,.35,.95))*sz);b=ik('Left',M@Vector((.22,.03,-.045)),Vector((.7,.1,.9))*sz)
    # angle de pole : on cherche la valeur qui met le coude au plus pres du pole
    dg=bpy.context.evaluated_depsgraph_get
    for c,side in((a,'Right'),(b,'Left')):
        best=None
        for d in range(0,360,20):
            c.pole_angle=math.radians(d-180);bpy.context.view_layer.update();e=arm.evaluated_get(dg());el=e.matrix_world@e.pose.bones[pre+side+'ForeArm'].head;dd=(el-c.pole_target.matrix_world.translation).length
            if best is None or dd<best[0]:best=(dd,d)
        c.pole_angle=math.radians(best[1]-180)
    for side in('Right','Left'):
        for fn in('Index','Middle','Ring','Pinky'):
            for j in(1,2,3):
                b=pb.get(pre+side+'Hand'+fn+str(j))
                if b:b.rotation_mode='XYZ';b.rotation_euler=(1.0 if j>1 else .8,0,0)
        for L,s in(('Left',1),('Right',-1)):
            b=pb.get(pre+L+'UpLeg');b.rotation_mode='XYZ';b.rotation_euler=(0,0,.09*s)
    if yaw:
        for n in('Neck','Head'):b=pb[pre+n];b.rotation_mode='XYZ';b.rotation_euler=(0,yaw/2,0)
    root.location=loc;root.rotation_euler=(0,0,rot);return root
