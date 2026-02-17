const box = document.querySelectorAll(".box");
const body = document.querySelector("body");
const kard1 = document.querySelector(".kard1");
const kard2 = document.querySelector(".kard2");
const kard3 = document.querySelector(".kard3");
const kard4 = document.querySelector(".kard4");
const kard5 = document.querySelector(".kard5");

kard1.addEventListener("click", function () {
  body.style = `background: red`;
});

kard2.addEventListener("click", function () {
  body.style = `background: blue`;
});

kard3.addEventListener("click", function () {
  body.style = `background: yellow`;
});

kard4.addEventListener("click", function () {
  body.style = `background: purple`;
});

kard5.addEventListener("click", function () {
  body.style = `background: white`;
});
const cards1 = document.querySelector(".card1");
const cards2 = document.querySelector(".card2");
const cards3 = document.querySelector(".card3");
const cards4 = document.querySelector(".card4");
const cards5 = document.querySelector(".card5");
const cards6 = document.querySelector(".card6");
cards1.addEventListener("click", function () {
  box.forEach((call) => {
    call.classList.add("active");
    call.style = `background:red;`;
  });
});

cards2.addEventListener("click", function () {
  box.forEach((call1) => {
    call1.classList.add("active");
    call1.style = `background:yellow;`;
  });
});

cards3.addEventListener("click", function () {
  box.forEach((call2) => {
    call2.classList.add("active");
    call2.style = `background:green;`;
  });
});

cards4.addEventListener("click", function () {
  box.forEach((call3) => {
    call3.classList.add("active");
    call3.style = `background:purple;`;
  });
});

cards5.addEventListener("click", function () {
  box.forEach((call4) => {
    call4.classList.add("active");
    call4.style = `background:gold;`;
  });
});

cards6.addEventListener("click", function () {
  box.forEach((call4) => {
    call4.classList.add("active");
    call4.style = `background:white;`;
  });
});