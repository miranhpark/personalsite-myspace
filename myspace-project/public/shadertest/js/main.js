// TODO: figure out texturing
// TODO: update object
// TODO: randomize color sets
// TODO: add bg?

var container;
var camera, scene, renderer;
var windowHalfX = window.innerWidth / 2;
var windowHalfY = window.innerHeight / 2;
var object;

const uniformVars = {
    iTime: { value: 0 },
    iResolution: { value: new THREE.Vector3() },
};

var uniforms = THREE.UniformsUtils.merge([
    THREE.UniformsLib["ambient"],
    THREE.UniformsLib["lights"],
    uniformVars
]);

function init() {
    container = document.createElement('div');
    document.body.appendChild(container);
    camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 1, 1000);
    camera.position.x = 100;
    camera.position.y = 100;
    camera.position.z = 400;

    // scene
    scene = new THREE.Scene();

    // texture
    var textureLoader = new THREE.TextureLoader(manager);
    var texture = textureLoader.load('three.js/examples/textures/uv_grid_opengl.jpg');

    // material
    const material = new THREE.ShaderMaterial({
        vertexShader: document.getElementById('vertexShader').textContent,
        fragmentShader: document.getElementById('fragmentShader').textContent,
        uniforms,
        lights: true
    });

    // manager
    function loadModel() {
        object.traverse(function (child) {
            if (child.isMesh) {
                child.material = material;
                child.castShadow = true;
                child.receiveShadow = true;
                console.log(child)
            };
        });
        scene.add(object);
    }
    var manager = new THREE.LoadingManager(loadModel);
    manager.onProgress = function (item, loaded, total) {
        console.log(item, loaded, total);
    };

    // model
    function onProgress(xhr) {
        if (xhr.lengthComputable) {
            var percentComplete = xhr.loaded / xhr.total * 100;
            console.log('model ' + Math.round(percentComplete, 2) + '% downloaded');
        }
    }

    function onError() { }

    var loader = new THREE.OBJLoader(manager);
    loader.load('thethinker.obj', function (obj) {
        object = obj;
        object.rotation.x = 1.5 * Math.PI;
        object.position.set(0, -50, 0)
        object.scale.set(0.5, 0.5, 0.5)
    }, onProgress, onError);

    // renderer
    renderer = new THREE.WebGLRenderer();
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMapType = THREE.PCFSoftShadowMap;

    // orbit controls
    var controls = new THREE.OrbitControls(camera, renderer.domElement);

    // canvas
    const canvas = renderer.domElement;
    uniforms.iResolution.value.set(canvas.width, canvas.height, 1);

    // mouse listener
    container.appendChild(renderer.domElement);

    // resize listener
    window.addEventListener('resize', onWindowResize, false);
}

// visual aids for debugging/visualization 
function helpers() {
    // background 
    scene.background = new THREE.Color(0xffcccc);

    // floor plane
    var planeGeometry = new THREE.PlaneBufferGeometry(1000, 1000, 1, 1);
    var planeMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff })
    var plane = new THREE.Mesh(planeGeometry, planeMaterial);
    plane.material.side = THREE.DoubleSide;
    plane.rotateX(Math.PI / 2);
    plane.receiveShadow = true;
    plane.translateOnAxis(new THREE.Vector3(0, 0, 1).normalize(), 50)
    scene.add(plane);

    var light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(150, 150, 150);

    // light to cast shadow
    light.castShadow = true;
    light.shadow = new THREE.LightShadow(new THREE.PerspectiveCamera(75, 1, 1, 1000));
    scene.add(light);
    scene.add(camera);

    // light shadow helper
    var helper = new THREE.CameraHelper(light.shadow.camera);
    scene.add(helper);
}

function onWindowResize() {
    windowHalfX = window.innerWidth / 2;
    windowHalfY = window.innerHeight / 2;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function render() {
    uniforms.iTime.value += 1;
    // camera.position.x += (mouseX - camera.position.x) * .05;
    // camera.position.z += (- mouseY - camera.position.y) * .05;
    camera.lookAt(scene.position);
    renderer.render(scene, camera);
}

function animate() {
    requestAnimationFrame(animate);
    render();
}

// run
init();
// helpers(); // debug helpers
animate();
