// Inisialisasi Scene, Camera, dan Renderer
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#bg-canvas'),
    alpha: true
});

renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.setZ(30);

// Geometri untuk Partikel
const particleGeometry = new THREE.BufferGeometry;
const particleCount = 5000;
const posArray = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * (Math.random() * 50);
}

particleGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

// Material untuk Partikel (kita akan gunakan warna dari CSS Variable)
const particleMaterial = new THREE.PointsMaterial({
    size: 0.02,
    color: getComputedStyle(document.documentElement).getPropertyValue('--primary-color')
});

const particleMesh = new THREE.Points(particleGeometry, particleMaterial);
scene.add(particleMesh);

// Interaksi Mouse
let mouseX = 0;
let mouseY = 0;
document.addEventListener('mousemove', (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
});

// Fungsi Animasi
const clock = new THREE.Clock();
const animate = () => {
    const elapsedTime = clock.getElapsedTime();
    particleMesh.rotation.y = -0.1 * elapsedTime + (mouseX / window.innerWidth - 0.5) * 0.5;
    particleMesh.rotation.x = -0.1 * elapsedTime + (mouseY / window.innerHeight - 0.5) * 0.5;
    renderer.render(scene, camera);
    window.requestAnimationFrame(animate);
};
animate();

// Handle window resize
window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
});

// Update warna partikel saat tema berubah
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    // Beri sedikit jeda agar CSS variable sempat terupdate
    setTimeout(() => {
        const newColor = getComputedStyle(document.documentElement).getPropertyValue('--primary-color');
        particleMaterial.color.set(newColor);
    }, 100);
});