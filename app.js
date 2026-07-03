let buttons = document.querySelectorAll(".btns");
let userData = document.querySelector("#data");

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", (event) => {
    userData.value += event.target.innerText;
  });
}

// RESULT
let resultBtn = document.querySelector("#result");
resultBtn.addEventListener("click", () => {
  console.log("run");
  let output = eval(userData.value);
  userData.value = output;
});

// CLEAR
let clearBtn = document.querySelector("#clear");
clearBtn.addEventListener("click", () => {
  userData.value = "";
});
