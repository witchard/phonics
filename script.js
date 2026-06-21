const diagEl = document.querySelector(".output");
diagEl.textContent = "Loading...";

var SpeechRecognition = SpeechRecognition || webkitSpeechRecognition;
var SpeechRecognitionEvent =
  SpeechRecognitionEvent || webkitSpeechRecognitionEvent;

var wordfails = {
  "i": "eye",
  "our": "hour",
}
var words = [
  "find",
  "kind",
  "mind",
  "child",
  "wild",
  "climb",
  "both",
  "old",
  "cold",
  "gold",
  "every",
  "even",
  "great",
  "break",
  "steak",
  "pretty",
  "father",
  "class",
  "plant",
  "bath",
  "hour",
  "move",
  "prove",
  "improve",
  "sure",
  "sugar",
  "eye",
  "who",
  "whole",
  "any",
  "many",
  "clothes",
  "busy",
  "people",
  "water",
  "again",
  "half",
  "money",
  "parents",
];

diagEl.textContent = "Creating speech recogniser...";
const recognition = new SpeechRecognition();
recognition.continuous = false;
recognition.lang = "en-US";
recognition.interimResults = false;
recognition.maxAlternatives = 1;

const synth = window.speechSynthesis;
let voices = synth.getVoices();
let voice = voices[0];
for (const v of voices) {
  if (v.name === "Daniel") {
    voice = v;
  }
}
function speak(message) {
  let utterThis = new SpeechSynthesisUtterance(message);
  utterThis.voice = voice;
  utterThis.pitch = 1.2;
  utterThis.rate = 0.8;
  utterThis.volume = 0.9;
  synth.speak(utterThis);
}

diagEl.textContent = "Ready!"

const bg = document.querySelector("html");
const wordEl = document.querySelector(".word");
const startBtn = document.querySelector("button");
let currentWord = "";

startBtn.onclick = function() {
  currentWord = words[Math.floor(Math.random() * words.length)];
  bg.style.backgroundColor = "white";
  wordEl.textContent = currentWord;
  diagEl.textContent = "Listening...";
  speak("Say the word."); // Note, if we don't do this then for some reason speech won't work later when using iOS!
  recognition.start();
};

recognition.onresult = function(event) {
  let gotWord = event.results[0][0].transcript.trim().toLowerCase();
  if (gotWord in wordfails) {
    gotWord = wordfails[gotWord];
  }
  if (gotWord == currentWord) {
    diagEl.textContent = "I heard: " + gotWord + ". Well done!";
    bg.style.backgroundColor = "green";
    speak("Well done!");
  } else {
    diagEl.textContent = "I heard: " + gotWord + ". Not quite!";
    bg.style.backgroundColor = "red";
    speak("It was " + currentWord);
  }
  //console.log("Confidence: " + event.results[0][0].confidence);
};

recognition.onspeechend = function() {
  recognition.stop();
};

recognition.onnomatch = function(event) {
  diagEl.textContent = "I didn't recognise that word.";
};

recognition.onerror = function(event) {
  diagEl.textContent = "Error occurred in recognition: " + event.error;
};
