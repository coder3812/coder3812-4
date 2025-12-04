let scene, camera, renderer;
let ball, slope;
let obstacles = [];
let started = false;
let speed = 0.2;
let score = 0;

const scoreText = document.getElementById("score");
const startBtn = document.getElementById("startBtn");

function init() {
    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );

    renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("game") });
    renderer.setSize(window.innerWidth, window.innerHeight);

    // Ball
    const ballGeometry = new THREE.SphereGeometry(0.5, 32, 32);
    const ballMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff });
    ball = new THREE.Mesh(ballGeometry, ballMaterial);
    ball.position.set(0, 1, 0);
    scene.add(ball);

    // Slope Floor
    const slopeGeometry = new THREE.BoxGeometry(10, 0.5, 200);
    const slopeMaterial = new THREE.MeshStandardMaterial({ color: 0x111111 });
    slope = new THREE.Mesh(slopeGeometry, slopeMaterial);
    slope.position.z = -100;
    slope.rotation.x = -0.2;
    scene.add(slope);

    // Lighting
    const light = new THREE.PointLight(0xffffff, 1);
    light.position.set(0, 10, 10);
    scene.add(light);

    camera.position.set(0, 5, 10);
    camera.lookAt(ball.position);

    generateObstacles();
    animate();
}

function generateObstacles() {
    for (let i = 0; i < 30; i++) {
        const boxGeo = new THREE.BoxGeometry(1, 1, 1);
        const boxMat = new THREE.MeshStandardMaterial({ color: 0xff0000 });

        let box = new THREE.Mesh(boxGeo, boxMat);
        box.position.set(
            (Math.random() * 8) - 4,
            0.5,
            -10 - i * 7
        );

        obstacles.push(box);
        scene.add(box);
    }
}

function resetGame() {
    score = 0;
    speed = 0.2;

    obstacles.forEach(o => scene.remove(o));
    obstacles = [];

    ball.position.set(0, 1, 0);
    generateObstacles();
}

function animate() {
    requestAnimationFrame(animate);

    if (started) {
        score += 1;
        scoreText.innerText = "Score: " + score;

        // Ball rolling
        ball.position.z -= speed;

        // Move camera with ball
        camera.position.z = ball.position.z + 10;
        camera.position.x = ball.position.x;
        camera.lookAt(ball.position);

        // Increase speed slowly
        speed += 0.0005;

        // Controls
        document.onkeydown = (e) => {
            if (e.key === "ArrowLeft") ball.position.x -= 0.2;
            if (e.key === "ArrowRight") ball.position.x += 0.2;
        };

        // Collision detection
        for (let obs of obstacles) {
            if (
                Math.abs(ball.position.x - obs.position.x) < 0.8 &&
                Math.abs(ball.position.z - obs.position.z) < 0.8
            ) {
                started = false;
                startBtn.style.display = "block";
            }
        }
    }

    renderer.render(scene, camera);
}

startBtn.onclick = () => {
    started = true;
    startBtn.style.display = "none";
    resetGame();
};

init();
