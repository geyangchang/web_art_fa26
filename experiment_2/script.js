// "Peel the day away"
// Click a day to peel its sticker off the calendar.

let calendar = document.getElementById("calendar");

for (let d = 1; d <= 30; d++) {
  // where this day's sticker goes (top-left corner of its square)
  // each row has 7 days; columns are 101.25px apart, rows 97.25px
  let x = 27 + ((d - 1) % 7) * 101.25;
  let y = 354 + Math.floor((d - 1) / 7) * 97.25;

  // make the sticker
  let sticker = document.createElement("div");
  sticker.className = "sticker";
  sticker.style.left = x + "px";
  sticker.style.top = y + "px";

  // show the part of the front image that sits at this same spot
  sticker.style.backgroundPosition = -x + "px " + -y + "px";

  // when it's clicked, make it fall
  sticker.addEventListener("click", function () {
    sticker.classList.add("fall");
  });

  calendar.appendChild(sticker);
}
