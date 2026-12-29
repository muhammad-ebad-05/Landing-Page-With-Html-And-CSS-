
import * as THREE from "three";

// THREE.JS COFFEE BEANS SCENE

const stage = document.querySelector(".coffee-stage");

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  45,
  stage.clientWidth / stage.clientHeight,
  0.1,
  100
);

camera.position.z = 7;

const renderer = new THREE.WebGLRenderer({
  alpha: true,
  antialias: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(stage.clientWidth, stage.clientHeight);
renderer.domElement.id = "threeCanvas";

stage.appendChild(renderer.domElement);

// Lighting

const ambient = new THREE.AmbientLight(0xffffff, 2);
scene.add(ambient);

const light = new THREE.PointLight(0xe4a66b, 30);
light.position.set(3, 4, 5);
scene.add(light);

// Floating coffee beans

const beans = [];

const beanGeometry = new THREE.SphereGeometry(0.11, 16, 16);
beanGeometry.scale(1, 0.65, 0.45);

for (let i = 0; i < 18; i++) {
  const material = new THREE.MeshStandardMaterial({
    color: 0x75401f,
    roughness: 0.6
  });

  const bean = new THREE.Mesh(beanGeometry, material);

  bean.position.set(
    (Math.random() - 0.5) * 6,
    (Math.random() - 0.5) * 4,
    (Math.random() - 0.5) * 2
  );

  bean.rotation.set(
    Math.random() * 3,
    Math.random() * 3,
    Math.random() * 3
  );

  bean.userData = {
    speed: 0.5 + Math.random(),
    offset: Math.random() * 6
  };

  scene.add(bean);
  beans.push(bean);
}

// Scroll animation

const cup = document.getElementById("coffeeCup");

let scrollProgress = 0;
let mouseX = 0;
let mouseY = 0;

window.addEventListener("scroll", () => {
  const maxScroll =
    document.documentElement.scrollHeight - window.innerHeight;

  scrollProgress = maxScroll > 0
    ? window.scrollY / maxScroll
    : 0;
});

window.addEventListener("mousemove", (event) => {
  mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
});

// Animation loop

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const time = clock.getElapsedTime();

  beans.forEach((bean) => {
    bean.position.y += Math.sin(time * bean.userData.speed) * 0.0015;

    bean.rotation.x += 0.008;
    bean.rotation.y += 0.012;

    bean.position.x +=
      Math.sin(time + bean.userData.offset) * 0.001;
  });

  // Scroll-based cup motion

  const rotation = scrollProgress * Math.PI * 2;

  cup.style.transform = `
    translateY(${Math.sin(time * 1.5) * 10}px)
    rotateX(${mouseY * 5 + rotation * 0.3}deg)
    rotateY(${mouseX * 10 + rotation}deg)
    scale(${1 + scrollProgress * 0.18})
  `;

  renderer.render(scene, camera);
}

animate();

// Responsive canvas

window.addEventListener("resize", () => {
  camera.aspect = stage.clientWidth / stage.clientHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(
    stage.clientWidth,
    stage.clientHeight
  );
});

// FLAVOUR SWITCHING

const flavourCards = document.querySelectorAll(".flavour-card");

const selectedFlavour =
  document.getElementById("selectedFlavour");

const coffeeSurface =
  document.querySelector(".coffee-surface");

const latteArt =
  document.querySelector(".latte-art");

const milkStream =
  document.querySelector(".milk-stream");

const flavourSettings = {
  vanilla: {
    name: "Vanilla Dream",
    coffee: "radial-gradient(ellipse, #c49a69, #754323 75%)",
    art: "#f0d9b4",
    milk: "#fff4dd"
  },

  chocolate: {
    name: "Chocolate Bliss",
    coffee: "radial-gradient(ellipse, #8c492b, #32150d 75%)",
    art: "#c58a5b",
    milk: "#e7c5a6"
  },

  caramel: {
    name: "Golden Caramel",
    coffee: "radial-gradient(ellipse, #c28a4d, #5a2b13 75%)",
    art: "#f2c47c",
    milk: "#f7dfb5"
  }
};

flavourCards.forEach((card) => {

  card.addEventListener("click", () => {

    const flavour = card.dataset.flavour;
    const settings = flavourSettings[flavour];

    flavourCards.forEach((item) => {
      item.classList.remove("active");
    });

    card.classList.add("active");

    selectedFlavour.textContent = settings.name;

    coffeeSurface.style.opacity = "0.3";
    latteArt.style.opacity = "0";

    setTimeout(() => {
      coffeeSurface.style.background = settings.coffee;
      latteArt.style.background = settings.art;
      milkStream.style.background =
        `linear-gradient(${settings.milk}, #cbbca6)`;

      coffeeSurface.style.opacity = "1";
      latteArt.style.opacity = "1";
    }, 250);

  });

});
