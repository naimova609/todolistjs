let btnplus = document.querySelector(".btnplus");
let value = document.querySelector(".value");
let btnminus = document.querySelector(".btnminus");
let reset = document.querySelector(".reset");
let box1 = document.querySelector(".box1");
let body = document.querySelector(".body");
let cnt = 0;
value.innerHTML = cnt;
btnplus.onclick = () => {
    cnt += 1;
    value.textContent = cnt;
    if (cnt > 0) {
        value.style.color = "green";
        body.style.border = "5px solid green";
    }
    else if (cnt == 0) {
        value.style.color = "black";
        body.style.border = "5px solid black";
    }
}
btnminus.onclick = () => {
    cnt -= 1;
    value.textContent = cnt;
    if (cnt < 0) {
        value.style.color = "red";
         body.style.border = "5px solid red";
    }
    else if (cnt == 0) {
        value.style.color = "black";
        body.style.border = "5px solid black";
    }
};
reset.onclick = () => {
    cnt = 0;
    value.textContent = cnt;
    if (cnt == 0) {
        value.style.color = "black";
        body.style.border = "5px solid black";
    }
};
box1.style.display = "flex";
box1.style.justifyContent = "center";
box1.style.alignItems = "center";
box1.style.gap = "30px";
btnplus.style.width = "50px";
btnminus.style.width = "50px";
btnplus.style.height = "50px";
btnminus.style.height = "50px";
btnplus.style.backgroundColor = "green";
btnminus.style.backgroundColor = "red";
value.style.fontSize = "40px";
reset.style.color = "white";
reset.style.width = "50px";
reset.style.height = "50px";
reset.style.backgroundColor = "black";
body.style.textAlign = "center";
body.style.border = "5px solid black";
