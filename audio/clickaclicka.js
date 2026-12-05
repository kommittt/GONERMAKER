
const stupid_ass_file_problems = new URL("./", document.currentScript.src).href;

function sndSelect(){
    var audio = new Audio(stupid_ass_file_problems + "snd_select.wav");
    audio.volume = 0.8;
    audio.play(); 
}

function sndSqueak() {
  var audio = new Audio(stupid_ass_file_problems + "snd_squeak.wav");
  audio.volume = 0.5;
  audio.play();
}

function audANOTHERHIM() {
   var audio = document.getElementById('audANOTHERHIM');
   audio.play();
   audio.muted = !audio.muted;

   if (audio.muted) {
   document.getElementById('txtANOTHERHIM').textContent="enable music";}

   if (!audio.muted) {
   document.getElementById('txtANOTHERHIM').textContent="disable music";}
}


document.querySelectorAll(["a", "button"]).forEach(function (link) {
  link.addEventListener("mouseenter", sndSqueak);
});

