// needed a new one -k 

const canvas = document.getElementById("live_skin_canvas");
const ctxLive = canvas.getContext("2d");
console.log("skin_builder.js: Box canvas");

// soul init
const initbase = "../images/extended/0default/INITIALISATION.png";
fetch (initbase, { cache: "force-cache" });


// placeholder slim/wide
const initSlimPlaceholder = "../images/extended/0default/slim.png";
fetch (initSlimPlaceholder, { cache: "force-cache" });
const initWidePlaceholder = "../images/extended/0default/wide.png";
fetch (initWidePlaceholder, { cache: "force-cache" });


const pathSlim = "../images/extended/5-6body_slim/";
const pathWide = "../images/extended/5-6body_wide/";


// Array of vessel body textures
const gonerTorsoIndexSlim = [
  pathSlim+"torso/placeholder.png", 
];
const gonerLayerIndexSlim = [
  pathSlim+"layer/placeholder.png", 
];

const gonerTorsoIndexWide = [
  pathWide+"torso/placeholder.png", 
];
const gonerLayerIndexWide = [
  pathWide+"layer/placeholder.png", 
];

const gonerHairIndex = Array.from({ length: 5 }, (value, index) => "../images/GONER_HAIR/IMAGE_GONERHAIR_" + index + ".png");



// preload all sprites to prevent lag
async function preloadImages(spriteIndex) { 
  try {
    await Promise.all(
      spriteIndex.map(url => fetch(url, { cache: "force-cache" }))
    );
    console.log("Preloaded images from " + spriteIndex)
  } catch (error) {
    console.error("Error preloading images: ", error); 
  }
};

function loadImage(path) {
  return new Promise((resolve, reject) => {
    const imgTemp = new Image();
    imgTemp.crossOrigin = "anonymous";
    imgTemp.onload = () => resolve(imgTemp);
    imgTemp.onerror = (err) => reject(err);

    imgTemp.src = path;
  });
};

preloadImages(gonerTorsoIndexSlim);
preloadImages(gonerLayerIndexSlim);

preloadImages(gonerTorsoIndexWide);
preloadImages(gonerLayerIndexWide);

preloadImages(gonerHairIndex);
fetch("../images/GONER_GIFTS/IMAGE_GONERGIFT_KINDNESS.png", { cache: "force-cache" });

ctxLive.imageSmoothingEnabled = false;
  
let currentModel = 1;
let currentHead = 1;
let currentBody = 1;
let currentBodyLayer = 1;
let toggleBlush = false;
let toggleHair = false;
let modelChosen = false;

async function drawGonerSprite(varModel, intHead, intBody, intBodyLayer, boolHair, boolBlush) {
  console.log("drawGonerSprite(): Function initialised")
  ctxLive.clearRect(0, 0, canvas.width, canvas.height);

  if (!modelChosen) {
    const imgInitial = await loadImage(initbase);
    ctxLive.drawImage(imgInitial, 0, 0, 64, 64);
  return;
  }


    if (modelChosen) {
      const placeholderpath = (varModel === 1) ? initSlimPlaceholder : initWidePlaceholder;
      const imgPlaceholder = await loadImage(placeholderpath);
      ctxLive.drawImage(imgPlaceholder, 0, 0, 64, 64);
    }

  await ctxLive.beginPath();
  console.log("drawGonerSprite(): Canvas cleared") 

  // Load and draw body image
  let pathBody = null;
  let pathBodyLayer = null;

  if (varModel == 1) {
    console.log("drawGonerSprite(): Slim model selected, loading slim texture for body type " + intBody)
    pathBody = gonerTorsoIndexSlim[(intBody - 1)];
    pathBodyLayer = gonerLayerIndexSlim[(intBody - 1)];

  } else if (varModel == 2) {
    console.log("drawGonerSprite(): Wide model selected, loading wide texture for body type " + intBody)
    pathBody = gonerTorsoIndexWide[(intBody - 1)];
    pathBodyLayer = gonerLayerIndexWide[(intBody - 1)];
  };
  const imgBody = await loadImage(pathBody);
  ctxLive.drawImage(imgBody, 0, 0, 64, 64);

  
  // Load and draw head texture
  let pathHead = null;
  pathHead = ("../images/GONER_HEADS/IMAGE_GONERHEAD_" + (intHead - 1) + ".png");
  const imgHead = await loadImage(pathHead);
  ctxLive.drawImage(imgHead, 0, 0, 64, 64);
  
  // Load and draw hair texture if option selected
  if (boolHair) {
    let pathHair = null;
    pathHair = "../images/GONER_HAIR/IMAGE_GONERHAIR_" + (intHead - 1) + ".png";
    const imgHair = await loadImage(pathHair);
    ctxLive.drawImage(imgHair, 0, 0, 64, 64);
  };

  // Load and draw blush texture if option selected
  if (boolBlush) {
    let pathBlush = null;  
    pathBlush = "../images/GONER_GIFTS/IMAGE_GONERGIFT_KINDNESS.png";
    const imgBlush = await loadImage(pathBlush);
    ctxLive.drawImage(imgBlush, 0, 0, 64, 64);
  };
  
  // Send canvasUpdate to let 3d preview know canvas has been updated
  requestAnimationFrame(() => {
    setTimeout(() => {
      canvas.dispatchEvent(new Event("canvasUpdate")) 
      console.log("canvasUpdate dispatched");    
    }, 0);
  });
};

drawGonerSprite(currentModel, currentHead, currentBody, currentBodyLayer, toggleHair, toggleBlush);

document.querySelectorAll(".buttonmodel").forEach(button => {
  button.addEventListener("click", function (event) {
    let selectedModel = parseInt(event.currentTarget.value);
    console.log({ selectedModel });
    currentModel = selectedModel;
    modelChosen = true;

    drawGonerSprite(currentModel, currentHead, currentBody, currentBodyLayer, toggleHair, toggleBlush);

  });
});

document.getElementById("head").addEventListener("change", function(event) {
  const selectedHead = parseInt(event.target.value);
  currentHead = selectedHead;
  drawGonerSprite(currentModel, currentHead, currentBody, currentBodyLayer, toggleHair, toggleBlush); 
});

document.getElementById("body").addEventListener("change", function(event) {
  const selectedBody = parseInt(event.target.value);
  currentBody = selectedBody;
  drawGonerSprite(currentModel, currentHead, currentBody, currentBodyLayer, toggleHair, toggleBlush); 
});

document.getElementById("blush").addEventListener("change", function(event) {
  if (this.checked) {
    toggleBlush = true
  } else {
    toggleBlush = false
  };
  drawGonerSprite(currentModel, currentHead, currentBody, currentBodyLayer, toggleHair, toggleBlush); 
});

document.getElementById("hair").addEventListener("change", function(event) {
  if (this.checked) {
    toggleHair = true
  } else {
    toggleHair = false
  };
  drawGonerSprite(currentModel, currentHead, currentBody, currentBodyLayer, toggleHair, toggleBlush); 
});
