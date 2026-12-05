// needed a new one -k 

// vorti if youre reading this, feel free to optimise my code cause like    im hot ass at it
// maybe optimise the entire drawImage and the image array thing with a table because most of them repeat, except the path

const canvas = document.getElementById("live_skin_canvas");
const ctxLive = canvas.getContext("2d");
console.log("skin_builder.js: Box canvas");


// base paths
const basePath = "../images/extended/";
const pathSlim = basePath + "5-6body_slim/";
const pathWide = basePath + "5-6body_wide/";

// soul init and placeholder slim/wifde
// once user selects a model, it gets replaced by the base skin layer
fetch("./images/extended/0default/INITIALISATION.png", { cache: "force-cache" });

const initbase = basePath + "0default/INITIALISATION.png";
const initPlaceholder = {
  1: basePath + "0default/slim.png",
  2: basePath + "0default/wide.png",
};


// actual images
const gonerHeadIndex = Array.from({ length: 6 }, (value, index) => basePath + "1head/" + index + ".png");
const gonerFringeIndex = Array.from({ length: 6 }, (value, index) => basePath + "2fringe/" + index + ".png");
const gonerEyesIndex = Array.from({ length: 6 }, (value, index) => basePath + "3eyes/" + index + ".png");
const gonerEyeColIndex = Array.from({ length: 6 }, (value, index) => basePath + "4eyecolour/" + index + ".png");
// torso or layer thing
function getBodyPath(varModel, type, index) {
  const folder = (varModel === 1) ? pathSlim : pathWide;
  return folder + type + "/" + index + ".png"; }

// folders: 5-6body_slim/torso or /layer; 5-6body_wide/torso or /layer
const gonerTorsoIndexSlim = Array.from({ length: 6 }, (value, index) => pathSlim + "torso/" + index + ".png");
const gonerLayerIndexSlim = Array.from({ length: 6 }, (value, index) => pathSlim + "layer/" + index + ".png");
const gonerTorsoIndexWide = Array.from({ length: 6 }, (value, index) => pathWide + "torso/" + index + ".png");
const gonerLayerIndexWide = Array.from({ length: 6 }, (value, index) => pathWide + "layer/" + index + ".png");

const gonerLegsIndex = Array.from({ length: 6 }, (value, index) => basePath + "7legs/" + index + ".png");
const gonerFeetIndex = Array.from({ length: 6 }, (value, index) => basePath + "8feet/" + index + ".png");
const gonerGiftIndex = Array.from({ length: 6 }, (value, index) => basePath + "9gift/" + index + ".png");
const gonerFeelIndex = Array.from({ length: 10 }, (value, index) => basePath + "10feel/" + index + ".png");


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

preloadImages(gonerHeadIndex);
preloadImages(gonerFringeIndex);
preloadImages(gonerEyesIndex);
preloadImages(gonerEyeColIndex);
preloadImages(gonerLegsIndex);
preloadImages(gonerFeetIndex);
preloadImages(gonerGiftIndex);
preloadImages(gonerFeelIndex);

fetch(basePath + "11fakeout/0.png", { cache: "force-cache" });
fetch(basePath + "11fakeout/1.png", { cache: "force-cache" });
fetch(basePath + "11fakeout/2.png", { cache: "force-cache" });

fetch(basePath + "seizure/0.png", { cache: "force-cache" });
fetch(basePath + "seizure/1.png", { cache: "force-cache" });

ctxLive.imageSmoothingEnabled = false;


// aaa
let currentModel = 0;         // 0default - slim/wide option
let currentHead = 0;          // 1head
let currentFringe = 0;        // 2fringe - head layer/bangs/whatever
let currentEyes = 0;          // 3eyes
let currentEyeColour = 0;     // 4eyecolour
let currentBody = 0;          // 5-6body/torso
let currentBodyLayer = 0;     // 5-6body/layer
let currentLegs = 0;          // 7legs
let currentFeet = 0;          // 8feet
let currentGift = 0;          // 9gift - accessories, maybe multiple choice if im not lazy lol
let currentFeel = 0;          // 10feel (extras), UNIQUE
let toggleFakeout = 0;       // kris easter egg
let currentAcknowledge = 0;       // hidden soul, idk it felt symbolic or cool
let modelChosen = false;


//  raaaaaahhhh
async function drawGonerSprite(varModel, intHead, intFringe, intEyes, intEyeCol, intBody, intBodyLayer, intLegs, intFeet, intGift, intFeel, intFakeout, intAcknowledge) {
  console.log("drawGonerSprite(): Function initialised")
  ctxLive.clearRect(0, 0, canvas.width, canvas.height);


  if (!modelChosen) {
    const imgInitial = await loadImage(initbase);
    ctxLive.drawImage(imgInitial, 0, 0, 64, 64);
  return;
  } if (modelChosen) {
    const placeholderpath = initPlaceholder[varModel];
    const imgPlaceholder = await loadImage(placeholderpath);
    ctxLive.drawImage(imgPlaceholder, 0, 0, 64, 64);
   }
  await ctxLive.beginPath();
  console.log("drawGonerSprite(): Canvas cleared") 


  // Load and draw body image
  const pathBody = getBodyPath(varModel, "torso", intBody);
  const pathBodyLayer = getBodyPath(varModel, "layer", intBodyLayer);

  const imgBody = await loadImage(pathBody);
  ctxLive.drawImage(imgBody, 0, 0, 64, 64);
  const imgBodyLayer = await loadImage(pathBodyLayer);
  ctxLive.drawImage(imgBodyLayer, 0, 0, 64, 64);


  // Load and draw head texture
  let pathHead = null;
  pathHead = (basePath + "1head/" + (intHead) + ".png");
  const imgHead = await loadImage(pathHead);
  ctxLive.drawImage(imgHead, 0, 0, 64, 64);

  // load + draw fring
  let pathFringe = null;
  pathFringe = (basePath + "2fringe/" + (intFringe) + ".png");
  const imgFringe = await loadImage(pathFringe);
  ctxLive.drawImage(imgFringe, 0, 0, 64, 64);
  
  // load + draw eye
  let pathEyes = null;
  pathEyes = (basePath + "3eyes/" + (intEyes) + ".png");
  const imgEyes = await loadImage(pathEyes);
  ctxLive.drawImage(imgEyes, 0, 0, 64, 64);

  // load + draw eye col
  let pathEyeCol = null;
  pathEyeCol = (basePath + "4eyecolour/" + (intEyeCol) + ".png");
  const imgEyeCol = await loadImage(pathEyeCol);
  ctxLive.drawImage(imgEyeCol, 0, 0, 64, 64);

  // load + draw legs
  let pathLegs = null;
  pathLegs = (basePath + "7legs/" + (intLegs) + ".png");
  const imgLegs = await loadImage(pathLegs);
  ctxLive.drawImage(imgLegs, 0, 0, 64, 64);

  // load + draw feet
  let pathFeet = null;
  pathFeet = (basePath + "8feet/" + (intFeet) + ".png");
  const imgFeet = await loadImage(pathFeet);
  ctxLive.drawImage(imgFeet, 0, 0, 64, 64);

  // load + draw accessories
  let pathGift = null;
  pathGift = (basePath + "9gift/" + (intGift) + ".png");
  const imgGift = await loadImage(pathGift);
  ctxLive.drawImage(imgGift, 0, 0, 64, 64);

  // how do you feel about your creation
  let pathFeel = null;
  pathFeel = (basePath + "10feel/" + (intFeel) + ".png");
  const imgFeel = await loadImage(pathFeel);
  ctxLive.drawImage(imgFeel, 0, 0, 64, 64);

  // Load and draw texture if option selected
  let pathFakeout = null;  
  pathFakeout = ("../images/extended/11fakeout/" + intFakeout + ".png");
  const imgFakeout = await loadImage(pathFakeout);
  ctxLive.drawImage(imgFakeout, 0, 0, 64, 64);

  let pathAcknowledge = null;  
  pathAcknowledge = ("../images/extended/seizure/" + intAcknowledge + ".png");
  const imgAcknowledge = await loadImage(pathAcknowledge);
  ctxLive.drawImage(imgAcknowledge, 0, 0, 64, 64);

  
  // Send canvasUpdate to let 3d preview know canvas has been updated
  requestAnimationFrame(() => {
    setTimeout(() => {
      canvas.dispatchEvent(new Event("canvasUpdate")) 
      console.log("canvasUpdate dispatched");    
    }, 0);
  });
};

drawGonerSprite(currentModel, currentHead, currentFringe, currentEyes, currentEyeColour, currentBody, currentBodyLayer, currentLegs, currentFeet, currentGift, currentFeel, toggleFakeout, currentAcknowledge);


// i hope someone gets the reference
// also hi i love leaving omments in code where i know no one will read because im fucking stupid fr fr
document.querySelectorAll(".buttonmodel").forEach(button => {
  button.addEventListener("click", function (event) {
    let selectedModel = parseInt(event.currentTarget.value);
    currentModel = selectedModel;
    modelChosen = true;
    
    console.log("* THE SKIN IS CONNECTED: " + selectedModel);

    drawGonerSprite(currentModel, currentHead, currentFringe, currentEyes, currentEyeColour, currentBody, currentBodyLayer, currentLegs, currentFeet, currentGift, currentFeel, toggleFakeout, currentAcknowledge);
  });
});

document.querySelectorAll(".choice-head").forEach(button => {
  button.addEventListener("click", function (event) {
    let selectedHead = parseInt(event.currentTarget.value);
    console.log("* THE HEAD IS CONNECTED: " + selectedHead);
    currentHead = selectedHead;

    drawGonerSprite(currentModel, currentHead, currentFringe, currentEyes, currentEyeColour, currentBody, currentBodyLayer, currentLegs, currentFeet, currentGift, currentFeel, toggleFakeout, currentAcknowledge);
  });
});

document.querySelectorAll(".choice-fringe").forEach(button => {
  button.addEventListener("click", function (event) {
    let selectedFringe = parseInt(event.currentTarget.value);
    console.log("* THE FRINGE IS CONNECTED: " + selectedFringe);
    currentFringe = selectedFringe;

    drawGonerSprite(currentModel, currentHead, currentFringe, currentEyes, currentEyeColour, currentBody, currentBodyLayer, currentLegs, currentFeet, currentGift, currentFeel, toggleFakeout, currentAcknowledge);
  });
});

document.querySelectorAll(".choice-eyes").forEach(button => {
  button.addEventListener("click", function (event) {
    let selectedEyes = parseInt(event.currentTarget.value);
    console.log("* THE FACE IS CONNECTED: " + selectedEyes);
    currentEyes = selectedEyes;

    drawGonerSprite(currentModel, currentHead, currentFringe, currentEyes, currentEyeColour, currentBody, currentBodyLayer, currentLegs, currentFeet, currentGift, currentFeel, toggleFakeout, currentAcknowledge);
  });
});

document.querySelectorAll(".choice-eyecol").forEach(button => {
  button.addEventListener("click", function (event) {
    let selectedEyeCol = parseInt(event.currentTarget.value);
    console.log("* THE EYES ARE CONNECTED: " + selectedEyeCol);
    currentEyeColour = selectedEyeCol;

    drawGonerSprite(currentModel, currentHead, currentFringe, currentEyes, currentEyeColour, currentBody, currentBodyLayer, currentLegs, currentFeet, currentGift, currentFeel, toggleFakeout, currentAcknowledge);
  });
});

document.querySelectorAll(".choice-body").forEach(button => {
  button.addEventListener("click", function (event) {
    let selectedbody = parseInt(event.currentTarget.value);
    console.log("* THE BODY IS CONNECTED: " + selectedbody);
    currentBody = selectedbody;

    drawGonerSprite(currentModel, currentHead, currentFringe, currentEyes, currentEyeColour, currentBody, currentBodyLayer, currentLegs, currentFeet, currentGift, currentFeel, toggleFakeout, currentAcknowledge);
  });
});

document.querySelectorAll(".choice-layer").forEach(button => {
  button.addEventListener("click", function (event) {
    let selectedlayer = parseInt(event.currentTarget.value);
    console.log("* THE CLOTHES HAVE BEEN PROVIDED: " + selectedlayer);
    currentBodyLayer = selectedlayer;

    drawGonerSprite(currentModel, currentHead, currentFringe, currentEyes, currentEyeColour, currentBody, currentBodyLayer, currentLegs, currentFeet, currentGift, currentFeel, toggleFakeout, currentAcknowledge);
  });
});

document.querySelectorAll(".choice-legs").forEach(button => {
  button.addEventListener("click", function (event) {
    let selectedlegs = parseInt(event.currentTarget.value);
    console.log("* THE LEGS ARE CONNECTED: " + selectedlegs);
    currentLegs = selectedlegs;

    drawGonerSprite(currentModel, currentHead, currentFringe, currentEyes, currentEyeColour, currentBody, currentBodyLayer, currentLegs, currentFeet, currentGift, currentFeel, toggleFakeout, currentAcknowledge);
  });
});

document.querySelectorAll(".choice-feet").forEach(button => {
  button.addEventListener("click", function (event) {
    let selectedfeet = parseInt(event.currentTarget.value);
    console.log("* THE BASE IS CONNECTED: " + selectedfeet);
    currentFeet = selectedfeet;

    drawGonerSprite(currentModel, currentHead, currentFringe, currentEyes, currentEyeColour, currentBody, currentBodyLayer, currentLegs, currentFeet, currentGift, currentFeel, toggleFakeout, currentAcknowledge);
  });
});

document.querySelectorAll(".choice-gift").forEach(button => {
  button.addEventListener("click", function (event) {
    let selectedgift = parseInt(event.currentTarget.value);
    console.log("* the controlli is cannoli (accessories): " + selectedgift);
    currentGift = selectedgift;

    drawGonerSprite(currentModel, currentHead, currentFringe, currentEyes, currentEyeColour, currentBody, currentBodyLayer, currentLegs, currentFeet, currentGift, currentFeel, toggleFakeout, currentAcknowledge);
  });
});

document.querySelectorAll(".choice-feel").forEach(button => {
  button.addEventListener("click", function (event) {
    let selectedfeel = parseInt(event.currentTarget.value);
    console.log("* Don't you have anything better to do? (feel): " + selectedfeel);
    currentFeel = selectedfeel;

    drawGonerSprite(currentModel, currentHead, currentFringe, currentEyes, currentEyeColour, currentBody, currentBodyLayer, currentLegs, currentFeet, currentGift, currentFeel, toggleFakeout, currentAcknowledge);
  });
});

document.querySelectorAll(".choice-fakeout").forEach(button => {
  button.addEventListener("click", function (event) {
    let selectedFakeout = parseInt(event.currentTarget.value);
    if (selectedFakeout === 1) {
      console.log("* No one can choose who they are in this world.");
    }
    toggleFakeout = selectedFakeout;

    drawGonerSprite(currentModel, currentHead, currentFringe, currentEyes, currentEyeColour, currentBody, currentBodyLayer, currentLegs, currentFeet, currentGift, currentFeel, toggleFakeout, currentAcknowledge);
  });
});

document.querySelectorAll(".choice-seizure").forEach(button => {
  button.addEventListener("click", function (event) {
    let selectedAcknowledge = parseInt(event.currentTarget.value);
    currentAcknowledge = selectedAcknowledge;

    drawGonerSprite(currentModel, currentHead, currentFringe, currentEyes, currentEyeColour, currentBody, currentBodyLayer, currentLegs, currentFeet, currentGift, currentFeel, toggleFakeout, currentAcknowledge);
  });
});