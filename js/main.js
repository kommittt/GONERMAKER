import {
  Render,
  IdleAnimation, 
  WalkingAnimation, 
  RunningAnimation,
} from 'https://esm.run/skin3d';

// First load of skinCanvas
const skinCanvas = document.getElementById('live_skin_canvas');

// Load parent div
const container = document.getElementById("preview_box")

// Create a viewer
const viewer = new Render({
  canvas: document.getElementById('canvas-container'),
  width: container.clientWidth,
  height: container.clientHeight,
  model: 'default', 

  enableControls: true,
});

// debounce function for refreshSkin
function debounce(func, delay) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
};

async function refreshSkin() {
  await requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const skinCanvas = document.getElementById('live_skin_canvas');
      // const skinURL = skinCanvas.toDataURL()
      viewer.loadSkin(skinCanvas);
    });
  });
  console.log("refreshSkin(): Finished");
};

// enable debounce function
const debouncedRefresh = debounce(refreshSkin, 100);
debouncedRefresh();

// Load a cape
// await viewer.loadCape('https://mc-heads.net/cape/Notch');

// Add animation
// viewer.animation = new WalkingAnimation();

// Enable auto-rotation
viewer.autoRotate = true;
viewer.autoRotateSpeed = 0.5;

// Canvas resizer
window.addEventListener("resize", () => {
  console.log("window resized")
  viewer.width = 0;
  viewer.height = 0;
  

  const width = Math.floor(container.clientWidth);
    const height = Math.floor(container.clientHeight);
    if (viewer.width !== width || viewer.height !== height) {
      viewer.width = width;
      viewer.height = height;
    }
});

// skin auto refresh
skinCanvas.addEventListener("canvasUpdate", () => {
  requestAnimationFrame(() => {
    setTimeout(() => {
      debouncedRefresh();
      console.log("skin updated on preview");
    }, 0);
  });
});



// adding these too -k    -------------------------------------------

// Create animation buttons
document.getElementById('buttsIdle').addEventListener('click', () => {
  viewer.animation = new IdleAnimation();
  viewer.animation.speed = 1;
});

document.getElementById('buttsWalk').addEventListener('click', () => {
  viewer.animation = new WalkingAnimation();
  viewer.animation.speed = 0.8;
});

document.getElementById('buttsRun').addEventListener('click', () => {
  viewer.animation = new RunningAnimation();
  viewer.animation.speed = 0.6;
});

// Stop animation
document.getElementById('buttsStop').addEventListener('click', () => {
  viewer.animation = null;
  
});

function buttsRotateToggle() {
  const button = document.getElementById('buttsRotate');
  button.addEventListener('click', () => {

  viewer.autoRotate = !viewer.autoRotate;

  if (viewer.autoRotate) {
    button.textContent = "ROTATE OFF";
  } else {
    button.textContent = "ROTATE ON"; }
  });
}
buttsRotateToggle();


    

