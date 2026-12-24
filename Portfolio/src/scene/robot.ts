import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

type Parent = T.Object3D
type Point = [number, number, number]
const pi = Math.PI
function group(parent: Parent, x = 0, y = 0, z = 0) {
  const g = new T.Group()
  g.position.set(x, y, z)
  parent.add(g)
  return g
}
function mesh(
  parent: Parent,
  shape: T.BufferGeometry,
  material: T.Material,
  x: number,
  y: number,
  z: number,
) {
  const obj = new T.Mesh(shape, material)
  obj.position.set(x, y, z)
  parent.add(obj)
  return obj
}
function oval(
  parent: Parent,
  m: T.Material,
  x: number,
  y: number,
  z: number,
  a: number,
  b: number,
  c: number,
) {
  const obj = mesh(parent, new T.SphereGeometry(1, 48, 32), m, x, y, z)
  obj.scale.set(a, b, c)
  return obj
}
function box(
  parent: Parent,
  m: T.Material,
  x: number,
  y: number,
  z: number,
  a: number,
  b: number,
  c: number,
  r = 0.05,
) {
  return mesh(parent, new RoundedBoxGeometry(a, b, c, 3, r), m, x, y, z)
}
function cord(parent: Parent, m: T.Material, r: number, points: Point[]) {
  const curve = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)))
  return mesh(parent, new T.TubeGeometry(curve, 48, r, 10, false), m, 0, 0, 0)
}
function paint(color: string, roughness = 0.5, metalness = 0.1) {
  return new T.MeshStandardMaterial({ color, roughness, metalness })
}

// A continuous folded surface from the back of the hood to its inner seam.
function hood() {
  const profile = new T.CatmullRomCurve3(
    [
      [0, -1.19, 0],
      [0.77, -1, 0.06],
      [1.21, -0.59, 0.07],
      [1.35, 0.06, 0.05],
      [1.33, 0.48, 0.045],
      [1.25, 0.86, 0.025],
      [1.14, 1.08, 0],
      [1.06, 1.12, 0],
      [1, 1.02, 0],
      [0.94, 0.78, 0],
    ].map((v) => new T.Vector3(...v)),
  )
  const geometry = new T.PlaneGeometry(1, 1, 128, 52)
  const pos = geometry.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const angle = ((-i % 129) / 128) * 2 * pi
    const t = Math.floor(i / 129) / 52
    const { x: r, y: z, z: lift } = profile.getPoint(t)
    const s = Math.sin(angle)
    const fold =
      (0.024 * Math.sin(9 * angle + 4 * t) + 0.018 * Math.cos(15 * angle - 8 * t)) * (1 - s) * 0.65
    pos.setXYZ(i, Math.cos(angle) * r * (1 + fold), s * r * (1.015 + fold) + lift, z + fold)
  }
  geometry.computeVertexNormals()
  return geometry
}

function visor() {
  return new T.ShaderMaterial({
    vertexShader: `
      varying vec3 n;
      varying vec3 loc;
      void main(){
        n=normalMatrix*normal;
        loc=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec3 n;
      varying vec3 loc;
      void main(){
        vec3 N=normalize(n);
        float f=pow(1.-abs(N.z),2.);
        float soft=exp(-16.*pow(abs(N.y-.61+N.x*.26),2.));
        float band=smoothstep(.48,.52,N.y+.25*N.x);
        vec3 color=vec3(.004,.002,.01)+vec3(.19,.11,.39)*f;
        color+=soft*(.06+band*.21)*vec3(.54,.44,.85)*(.75-.55*N.x);
        color+=vec3(.36,.19,.8)*pow(max(dot(N,normalize(vec3(1.,.12,.23))),0.),26.);
        color+=vec3(.58,.49,1.)*pow(max(dot(N,normalize(vec3(-1.,.52,.3))),0.),50.);
        color+=vec3(.13,.04,.42)*exp(-8.*length(vec2(abs(loc.x)-.41,loc.y+.03)));
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`,
  })
}

export function makeRobot(scene: T.Scene) {
  const model = group(scene)
  const body = group(model)
  const head = group(body)
  const cloth = paint('#211b32', 0.92)
  const seam = paint('#36304a', 0.85)
  const black = paint('#090816', 0.46)
  const rubber = paint('#16121f', 0.67)
  const metal = paint('#817b9b', 0.29, 0.72)
  const lilac = paint('#b094f6', 0.31, 0.32)
  const bright = new T.MeshBasicMaterial({ color: '#eadfff' })
  const purple = new T.MeshBasicMaterial({ color: '#b495ff' })
  const eyes: T.Object3D[] = []
  const hands: T.Object3D[] = []
  mesh(head, hood(), cloth, 0, 0, 0)
  oval(head, black, 0, -0.015, 0.95, 1.095, 1.07, 0.59)
  oval(head, metal, 0, -0.04, 1.1, 1.04, 0.939, 0.54)
  oval(head, visor(), 0, -0.04, 1.16, 1.02, 0.916, 0.565)
  // Padded headband and the two satin finish headphone shells.
  const arc: Point[] = []
  for (let j = 0; j <= 32; j++) {
    const a = (j / 32) * pi
    arc.push([1.473 * Math.cos(a), 0.02 + 1.52 * Math.sin(a), 0.13])
  }
  cord(head, rubber, 0.147, arc)
  cord(
    head,
    lilac,
    0.102,
    arc.map(([x, y, z]) => [x * 1.064, y * 1.065, z + 0.054]),
  )
  for (const d of [-1, 1]) {
    const eye = group(head, d * 0.41, -0.09, 1.677)
    eye.rotation.y = d * 0.23
    oval(eye, purple, 0, 0, 0, 0.121, 0.278, 0.039)
    oval(eye, bright, 0, 0, 0.012, 0.095, 0.252, 0.04)
    eyes.push(eye)
    const ear = group(head, d * 1.37, -0.09, 0.2)
    ear.rotation.y = -d * 0.37
    ear.rotation.z = d * 0.08
    box(ear, metal, d * 0.07, 0.55, 0, 0.132, 0.49, 0.31)
    box(ear, lilac, d * 0.08, 0.58, 0, 0.174, 0.25, 0.35)
    oval(ear, black, 0, 0, 0, 0.27, 0.71, 0.64)
    oval(ear, lilac, d * 0.16, 0, 0, 0.265, 0.676, 0.617)
    oval(ear, metal, d * 0.28, 0, 0, 0.196, 0.56, 0.51)
    oval(ear, rubber, d * 0.34, 0, 0, 0.177, 0.515, 0.47)
    const ring = mesh(ear, new T.TorusGeometry(0.37, 0.023, 12, 60), purple, d * 0.474, 0, 0)
    ring.rotation.y = pi / 2
    ring.scale.y = 1.09
    for (let j = -1; j <= 1; j++)
      box(ear, bright, d * 0.52, 0, j * 0.096, 0.026, j === 0 ? 0.325 : 0.177, 0.03)
    const light = new T.PointLight(0x8954ff, 1.45, 1.85)
    light.position.set(d * 1.62, -0.67, 0.94)
    head.add(light)
  }
  // Oversized hoodie, ribbed cowl, eyelets and weighted drawstrings.
  oval(body, cloth, 0, -2.79, 0, 1.69, 1.64, 0.99)
  for (const d of [-1, 1]) {
    const arm = oval(body, cloth, d * 1.48, -2.67, -0.04, 0.65, 1.23, 0.76)
    arm.rotation.z = d * 0.35
    const collar = oval(body, cloth, d * 0.58, -1.32, 0.34, 0.927, 0.38, 0.82)
    collar.rotation.z = d * 0.36
    cord(body, seam, 0.017, [
      [d * 1.41, -1.22, 0.56],
      [d * 1.08, -1.32, 1.02],
      [d * 0.52, -1.58, 1.14],
      [d * 0.07, -1.7, 0.92],
    ])
    const x = d * 0.69
    mesh(body, new T.TorusGeometry(0.077, 0.021, 10, 32), metal, x, -1.52, 1.147)
    const end = d > 0 ? -2.68 : -2.98
    cord(body, seam, 0.042, [
      [x, -1.52, 1.145],
      [x * 1.03, -1.65, 1.21],
      [x * 1.08, -2.17, 1.064],
      [x * 1.06, end, 1.04],
    ])
    box(body, metal, x * 1.06, end, 1.04, 0.088, 0.237, 0.09)
  }
  const logo = group(body, 0, -2.49, 1.014)
  logo.rotation.x = -0.115
  for (const d of [-1, 1]) {
    cord(logo, lilac, 0.037, [
      [d * 0.245, 0.175, 0],
      [d * 0.46, 0, 0],
      [d * 0.245, -0.175, 0],
    ])
  }
  cord(logo, bright, 0.035, [
    [0.091, 0.264, 0],
    [-0.091, -0.264, 0],
  ])

  const desk = group(model)
  box(desk, rubber, 0, -4.64, 0, 3.23, 0.41, 2.24, 0.2)
  box(desk, rubber, 0, -3.38, -1.06, 3.28, 2.73, 0.49, 0.23)
  box(desk, metal, 0, -5.64, 0, 0.26, 1.67, 0.26)
  oval(desk, black, 0, -6.44, 0, 1.47, 0.12, 1.03)
  for (const d of [-1, 1]) {
    const x = d * 0.73
    cord(desk, cloth, 0.51, [
      [x, -4.11, 0.04],
      [x, -4.08, 1.63],
      [x, -4.28, 2.04],
      [x, -5.97, 2.17],
    ])
    box(desk, rubber, x, -6.15, 2.43, 1, 0.63, 1.62, 0.3)
    box(desk, seam, x, -6.39, 2.43, 1.02, 0.17, 1.65, 0.08)
    box(desk, metal, d * 2.97, -5.06, 1.74, 0.145, 2.86, 0.17)
    box(desk, black, d * 2.97, -6.42, 1.74, 0.23, 0.15, 2.37)
  }
  box(desk, black, 0, -3.63, 1.82, 6.74, 0.2, 2.96, 0.09)
  box(desk, lilac, 0, -3.64, 3.29, 6.6, 0.035, 0.045)
  box(desk, rubber, 0, -3.46, 1.9, 2.72, 0.11, 1.07)
  const key = new T.BoxGeometry(0.177, 0.063, 0.155)
  for (let i = 0; i < 48; i++)
    mesh(
      desk,
      key,
      i % 7 === 0 ? lilac : metal,
      ((i % 12) - 5.5) * 0.213,
      -3.38,
      1.52 + Math.floor(i / 12) * 0.227,
    )
  for (const d of [-1, 1]) {
    cord(desk, cloth, 0.38, [
      [d * 1.68, -2.95, 0.12],
      [d * 1.71, -3.08, 0.89],
      [d * 1.13, -3.08, 1.43],
    ])
    const hand = group(desk, d * 0.82, -3.11, 1.56)
    hands.push(hand)
    oval(hand, metal, 0, 0, 0, 0.49, 0.226, 0.35)
    for (let i = 0; i < 4; i++)
      box(hand, lilac, -0.34 + 0.2 * i, -0.066, 0.29, 0.174, 0.188, 0.49, 0.082).rotation.x = 0.25
  }
  const screen = group(desk, -1.62, -1.9, 2.62)
  screen.rotation.y = -0.48
  box(screen, metal, 0, -1.52, 0, 1.09, 0.12, 0.59)
  box(screen, metal, 0, -1.14, 0, 0.213, 0.83, 0.15)
  box(screen, black, 0, 0, 0, 3.01, 1.92, 0.17, 0.085)
  box(screen, seam, 0, 0, 0.08, 2.93, 1.85, 0.054)
  box(screen, purple, 0, 0, -0.085, 2.88, 1.75, 0.027)
  mesh(screen, new T.TorusGeometry(0.192, 0.03, 12, 42), lilac, 0, 0, 0.128)
  const glow = new T.PointLight(0xa377ff, 7, 4.6)
  glow.position.set(-1, -1.79, 2)
  desk.add(glow)

  scene.add(new T.HemisphereLight(0xeee6ff, 0x6a4bbb, 1.21))
  for (const [x, y, z, color, power] of [
    [-4, 5, 3, 0xfff5ff, 2.45],
    [4, 2, -2, 0x9567ff, 6],
    [-4, 1, -3, 0xa084ff, 4],
  ]) {
    const light = new T.DirectionalLight(color, power)
    light.position.set(x, y, z)
    scene.add(light)
  }
  return { model, body, head, desk, hands, eyes }
}
