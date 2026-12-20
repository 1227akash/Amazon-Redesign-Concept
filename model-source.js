import * as T from "three";
window.showModel = function (canvas) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  renderer.setSize(840, 840, false);
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(29, 1, 0.1, 100),
    cup = new T.Group();
  scene.add(cup);
  camera.position.set(0.3, 1.6, 7.6);
  camera.lookAt(0, 0, 0);
  const mesh = (shape, color, x = 0, y = 0, z = 0) => {
    const obj = new T.Mesh(
      shape,
      new T.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0.1 }),
    );
    obj.position.set(x, y, z);
    cup.add(obj);
  };
  mesh(
    new T.LatheGeometry(
      [
        [0, -1.45],
        [0.45, -1.45],
        [0.49, -1.42],
        [0.51, -0.62],
        [0.54, -0.52],
        [0.67, -0.36],
        [0.71, 1.2],
        [0, 1.2],
      ].map(([x, y]) => new T.Vector2(x, y)),
      96,
    ),
    0xf4bfc1,
  );
  mesh(new T.CylinderGeometry(0.715, 0.715, 0.06, 96), 0x965b58, 0, 1.2);
  mesh(new T.CylinderGeometry(0.72, 0.72, 0.12, 96), 0xffdad3, 0, 1.29);
  mesh(new T.CylinderGeometry(0.09, 0.09, 0.21, 32), 0xffeee9, 0.32, 1.43);
  const path = new T.CatmullRomCurve3(
    [
      [0.65, 1],
      [1.16, 1],
      [1.26, 0.9],
      [1.26, -0.14],
      [1.16, -0.24],
      [0.65, -0.24],
    ].map(([x, y]) => new T.Vector3(x, y, 0)),
  );
  mesh(new T.TubeGeometry(path, 80, 0.099, 20), 0xf6c1bc);
  scene.add(new T.HemisphereLight(0xfff5ed, 0xf2b1ac, 1.6));
  for (const [x, y, z, n] of [
    [-4, 6, 3, 2.2],
    [2, 1, -2, 2],
    [3, 0, 3, 0.45],
  ]) {
    const light = new T.DirectionalLight(0xffffff, n);
    light.position.set(x, y, z);
    scene.add(light);
  }
  const draw = () => renderer.render(scene, camera);
  cup.rotation.y = -0.36;
  draw();
  let last;
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    last = e.clientX;
  };
  canvas.onpointermove = (e) => {
    if (canvas.hasPointerCapture(e.pointerId)) {
      cup.rotation.y += (e.clientX - last) * 0.016;
      last = e.clientX;
      draw();
    }
  };
  canvas.onkeydown = (e) => {
    if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
      cup.rotation.y += e.key === "ArrowRight" ? 0.24 : -0.24;
      draw();
    }
  };
  document.querySelector("dialog").addEventListener(
    "close",
    () => {
      cup.children.forEach((o) => {
        o.geometry.dispose();
        o.material.dispose();
      });
      renderer.dispose();
      renderer.forceContextLoss();
    },
    { once: true },
  );
};
