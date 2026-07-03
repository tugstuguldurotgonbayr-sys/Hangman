const hangmancontainer = document.getElementById("hangman-container");

const randomwordcontainer = document.getElementById("random-word");

const alphabetcontainer = document.getElementById("alphabet");

const fail = document.getElementById("fail");

const images = document.getElementById("images");

const win = document.getElementById("Win");

const reset = document.getElementById("reset");

const alphabet = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
];

const randomwords = [
  "Potato",
  "faty",
  "bruh",
  "computer",
  "hacker",
  "love",
  "no",
];
let clickedletters = [];

const randomnumber = Math.floor(Math.random() * randomwords.length);

const word = randomwords[randomnumber];

console.log(word);

let display = "";

for (let i = 0; i < word.length; i++) {
  display = display + "_ ";
}
let failure = 0;

randomwordcontainer.innerHTML = display;
console.log(word);

for (let i = 0; i < alphabet.length; i++) {
  const alphabutton = document.createElement("button");
  alphabutton.innerHTML = alphabet[i];
  alphabetcontainer.appendChild(alphabutton);
  alphabutton.addEventListener("click", function () {
    clickedletters.push(alphabet[i]);
    let displayletter = "";
    alphabutton.disabled = true;

    if (word.toUpperCase().includes(alphabet[i]) === false) {
      failure = failure + 1;
      images.src = `images/${failure}.jpg`;

      fail.innerHTML = `Fail: ${failure}`;
    }

    islose();

    for (let j = 0; j < word.length; j++) {
      if (clickedletters.includes(word[j].toUpperCase())) {
        displayletter = displayletter + word[j];
        randomwordcontainer.innerHTML = displayletter;
      } else {
        displayletter = displayletter + "_ ";
        randomwordcontainer.innerHTML = displayletter;
      }
    }

    iswin();

    if (word.innerHTML === clickedletters.innerHTML) {
      win.innerHTML = "win";
    }
  });
}

function islose() {
  if (failure === 7) {
    alert('lost')
  }
}

function iswin() {
  if (clickedletters.toLocaleLowerCase.innerHTML === word.toLocaleLowerCase) {
    alert("win")
  }
}

reset.addEventListener("click", function () {
  window.location.reload();
});




