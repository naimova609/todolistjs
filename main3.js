let box = document.querySelector(".box");
let url = "http://localhost:3003/users";
let table = document.querySelector("table");
let file = document.querySelector(".file");

async function get() {
    try {
        let response = await axios.get(url);
        let user = response.data;
        getUsers(user);
    } catch (error) {
        console.log(error);
    }
}

function getUsers(data) {
    box.innerHTML = "";
    data.forEach((e) => {
        let container = document.createElement("div");
        let img = document.createElement("img");
        let name = document.createElement("h2");
        let email = document.createElement("h2");
        let phone = document.createElement("h2");
        img.src = e.img;
        name.innerHTML = e.name;
        email.innerHTML = e.email;
        phone.innerHTML = e.phone;
        img.style.width = "50px";
        img.style.height = "50px";
        img.style.borderRadius = "50%";
        container.append(img, name, email, phone);
        box.append(container);
    });
}

get();