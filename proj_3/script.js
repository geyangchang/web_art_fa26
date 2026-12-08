// ---------- the rooms ----------
let rooms = [
  {
    titles: ["1 · the bedroom — you’re home. it’s saturday."],
    exit: "bottom",
    exitLabel: "↓",
    background: "assets/bedroom.jpg",
    photoWidth: 1500,
    photoHeight: 1125,
    accent: "#6696d2",
    items: [
      { name: "the old clock", image: "assets/clock.png", photo: [34.35, 26.47,
        7.7, 10.73], memory: "your grandma bought this clock from a mall in your hometown" },
      { name: "the penguin plushy", image: "assets/penguin.png", photo: [11.05,
        11.87, 8.9, 13.33], memory: "you have so many plushies you don’t even know where this one came from", labelBelow: true },
      { name: "the chair", image: "assets/chair.png", photo: [40.6, 29.8, 36.45,
        70.2], memory: "you don't really love the pattern but it's a comfortable chair" },
    ],
  },

  {
    titles: ["2 · the playground — the afternoon goes on forever."],
    exit: "right",
    exitLabel: "→",
    background: "assets/playground.jpg",
    photoWidth: 1500,
    photoHeight: 1001,
    accent: "#f6d25a",
    items: [
      { name: "the hopper ball", image: "assets/hopper-ball.png", photo: [49.05,
        75.73, 13.95, 24.27], memory: "hopping around isn't always fun, especially when you keep falling off" },
      { name: "the ball pit", image: "assets/ball-pit.png", photo: [68.8, 61.42,
        31.2, 38.58], memory: "you used to bury yourself under the balls and get scared that no one will find you" },
      { name: "the little yellow toy", image: "assets/yellow-toy.png", photo:
        [52.0, 45.09, 5.05, 8.31], memory: "your favorite toy at the playground, you always hope that no one else is playing with it when you arrive" },
    ],
  },

  {
    titles: ["3 · the stationery shop — you have exactly enough for one thing."],
    exit: "left",
    exitLabel: "←",
    background: "assets/shop.jpg",
    photoWidth: 1080,
    photoHeight: 844,
    accent: "#f2a45f",
    items: [
      { name: "the yoyo ball", image: "assets/yoyo-ball.png", photo: [57.59,
        74.41, 5.09, 3.91], memory: "you still don’t have a yoyo ball, you’ve begged your mom 3 times now" },
      { name: "the globe", image: "assets/globe.png", photo: [9.26, 24.64, 5.93,
        6.28], memory: "your geography teacher wants everyone to buy a globe" },
      { name: "the sticker pad", image: "assets/sticker.png", photo: [21.02,
        61.73, 3.43, 12.44], memory: "do you remember the new stickers on your friend’s notebook? you really wanted the same one" },
    ],
  },

  {
    titles: ["4 · the kitchen — something smells good."],
    exit: "window",
    exitLabel: "",
    background: "assets/kitchen.jpg",
    photoWidth: 1500,
    photoHeight: 1023,
    accent: "#eaaeae", 
    items: [
      { name: "the saucepan", image: "assets/saucepan.png", photo: [1.6, 52.6,
        5.85, 6.9], memory: "you know dinner is almost ready, you wonder what your mom made today" },
      { name: "the drawer", image: "assets/drawer.png", photo: [68.95, 58.25,
        7.95, 4.99], memory: "your mom keeps all the snacks in this drawer " },
      { name: "the ceiling lamp", image: "assets/ceiling-lamp.png", photo: [54.5,
        0.0, 11.0, 22.08], memory: "a rather traditional lamp for a somewhat modern home", labelBelow: true },
    ],
  },

  {
    titles: ["i was here once.", "nothing really stays, does it?", "you can go home now."],
    exit: "none",
    exitLabel: "",
    background: "assets/last-room.jpg",
    photoWidth: 1500,
    photoHeight: 1125,
    accent: "#999",
    items: [],
  },
];

// ---------- reused things ----------
let items = document.getElementById("items");
let exit = document.getElementById("exit");
let win = document.getElementById("window");
let windowLabel = document.getElementById("window-label");
let popup = document.getElementById("popup");
let keepButton = document.getElementById("keep");

// ---------- sounds ----------
let clickSound = new Audio("assets/click.mp3"); // clicking an item
let keptSound = new Audio("assets/kept.mp3"); // keep button
let exitSound = new Audio("assets/exit.mp3"); // exit revealed
let song = new Audio("assets/ict-instrumental.mp3"); // the finale
song.loop = true;

// ---------- recording of things ----------
let roomNumber = 0;
let found = 0;
let collected = []; 
let openItem = null;
let openSquare = null;

loadRoom(0);

// ---------- make one item ----------
function makeSquare(item) {
  let square = document.createElement("a");
  square.className = "item";
  square.style.left = item.photo[0] + "%";
  square.style.top = item.photo[1] + "%";
  square.style.width = item.photo[2] + "%";
  square.style.height = item.photo[3] + "%";
  // items with labelBelow
  if (item.labelBelow) {
    square.classList.add("label-below");
  }
  square.innerHTML =
    '<span class="pic" style="background: url(' + item.image + ') center / 100% 100% no-repeat"></span>' +
    '<span class="label">' + item.name + "</span>";
  return square;
}

// ---------- set up a room ----------
function loadRoom(n) {
  roomNumber = n;
  found = 0;
  let room = rooms[n];

  let game = document.getElementById("game");
  game.style.backgroundImage = "url(" + room.background + ")";
  game.style.aspectRatio = room.photoWidth + " / " + room.photoHeight;
  game.style.width = "max(100vw, " + (100 * room.photoWidth) / room.photoHeight + "vh)";

  // the memory card color
  popup.style.background = room.accent;

  // show the room's titles
  let titleCard = document.getElementById("title-card");
  for (let i = 0; i < room.titles.length; i++) {
    setTimeout(function () {
      titleCard.textContent = room.titles[i];
      titleCard.classList.remove("fade");
    }, i * 4000);
    setTimeout(function () {
      titleCard.classList.add("fade");
    }, i * 4000 + 3000);
  }

  // put the exit on its edge
  exit.className = room.exit;
  document.getElementById("exit-label").textContent = room.exitLabel;
  if (room.exit === "window") {
    document.getElementById("kitchen").className = "";
  } else {
    document.getElementById("kitchen").className = "hidden";
  }
  win.className = "";
  windowLabel.textContent = "the window";

  // the inventory
  let slots = document.getElementById("slots");
  slots.style.background = room.accent;
  if (room.items.length === 0) {
    slots.classList.add("hidden");
  } else {
    slots.classList.remove("hidden");
  }
  slots.innerHTML = "";
  for (let i = 0; i < room.items.length; i++) {
    slots.innerHTML += '<div class="slot"></div>';
  }

  // the items: clicking one opens its memory card
  items.innerHTML = "";
  for (let i = 0; i < room.items.length; i++) {
    let item = room.items[i];
    let square = makeSquare(item);
    square.addEventListener("click", function () {
      openPopup(item, square);
    });
    items.appendChild(square);
  }
}

// ---------- memory card ----------
// opened from an item in the room, the button says "keep"
// opened from a filled inventory slot, it says "close"
function openPopup(item, square) {
  openItem = item;
  openSquare = square;
  document.getElementById("popup-memory").textContent = item.memory;
  if (square) {
    keepButton.textContent = "keep";
  } else {
    keepButton.textContent = "close";
  }
  popup.classList.remove("hidden");
  clickSound.currentTime = 0; // start from the beginning, even if it's still playing
  clickSound.play();
}

keepButton.addEventListener("click", function () {
  popup.classList.add("hidden");
  if (openSquare) keep(openItem, openSquare);
});

// ---------- keeping an item ----------
function keep(item, square) {
  square.classList.add("collected");
  collected.push(item);
  keptSound.currentTime = 0; 
  keptSound.play();

  // fill the next empty slot with the item
  let slot = document.querySelectorAll(".slot")[found];
  slot.classList.add("filled");
  slot.style.background = "url(" + item.image + ") center / contain no-repeat";
  slot.addEventListener("click", function () {
    openPopup(item, null);
  });
  found++;

  // once every item in the room is kept, unlock the way out
  if (found === rooms[roomNumber].items.length) {
    exit.classList.add("open");
    win.classList.add("ready");
    windowLabel.textContent = "do u want ice cream?";
    setTimeout(function () {
      exitSound.play();
    }, 400);
  }
}

// ---------- exits ----------
// open: go to the next room.
// locked: show "something's still here." for 1.5 s
exit.addEventListener("click", function () {
  if (exit.classList.contains("open")) {
    loadRoom(roomNumber + 1);
    return;
  }
  let nudge = document.getElementById("nudge");
  nudge.classList.remove("hidden");
  setTimeout(function () {
    nudge.classList.add("hidden");
  }, 1500);
});

// ---------- kitchen window ----------
// locked: "the window" changes to "not yet." for 1.5 s
// unlocked ("do u want ice cream?")
win.addEventListener("click", function () {
  if (win.classList.contains("ready")) {
    loadRoom(4);
    startFinale();
    return;
  }
  windowLabel.textContent = "not yet.";
  setTimeout(function () {
    windowLabel.textContent = "the window";
  }, 1500);
});

// ---------- the finale ----------

function startFinale() {
  song.currentTime = 0;
  song.play();

  let floats = document.getElementById("floats");
  for (let i = 0; i < collected.length; i++) {
    let pic = document.createElement("div");
    pic.className = "float";
    pic.style.backgroundImage = "url(" + collected[i].image + ")";
    pic.style.left = Math.random() * 90 + "%"; // anywhere across the screen
    pic.style.animationDelay = Math.random() * 4 + "s"; // don't all start at once
    floats.appendChild(pic);
  }

  setTimeout(function () {
    document.getElementById("ending").classList.remove("hidden");
  }, 16000);
}

// "again?" stops the song and starts the game over from the bedroom
document.getElementById("again").addEventListener("click", function () {
  song.pause();
  location.reload();
});
