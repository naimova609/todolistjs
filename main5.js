let url = "http://localhost:3003/users3";
let box = document.querySelector(".box");
let addialog = document.querySelector(".addialog");
let addform = document.querySelector(".addform");
let addbtn = document.querySelector(".addbtn");
let addbtn1 = document.querySelector(".addbtn1");
let closebtn = document.querySelector(".closebtn");
let search = document.querySelector(".search");
let body = document.querySelector(".body");
let box1 = document.querySelector(".box1");
let editdialog = document.querySelector(".editdialog");
let editform = document.querySelector(".editform");
let editbtn1 = document.querySelector(".editbtn1");
let closebtn1 = document.querySelector(".closebtn1");
let addid = addform["addid"];
let addname = addform["addname"];
let addimg = addform["addimg"];
let addphone = addform["addphone"];
let addemail = addform["addemail"];
let editid = editform["editid"];
let editname = editform["editname"];
let editimg = editform["editimg"];
let editphone = editform["editphone"];
let editemail = editform["editemail"];
let idx = null;
body.style.textAlign = "center";
body.style.backgroundColor = "#8B53FF";
body.style.color = "white";
box1.style.display = "flex";
box1.style.justifyContent = "center";
box1.style.alignItems = "center";
box1.style.gap = "840px";
addbtn.style.backgroundColor = "green";
addbtn.style.color = "white";
addbtn.style.padding = "10px";
addbtn.style.fontSize = "20px";
addbtn.style.border = "none";
addbtn.style.cursor = "pointer";
closebtn.style.backgroundColor = "red";
closebtn.style.color = "white";
closebtn.style.padding = "10px";
closebtn.style.fontSize = "20px";
closebtn.style.border = "none";
closebtn.style.cursor = "pointer";
addbtn1.style.backgroundColor = "green";
addbtn1.style.color = "white";
addbtn1.style.padding = "10px";
addbtn1.style.fontSize = "20px";
addbtn1.style.border = "none";
addbtn1.style.cursor = "pointer";
search.style.padding = "10px";
search.style.fontSize = "20px";
search.style.border = "none";
search.style.cursor = "pointer";
async function get() {
    try {
        let response = await axios.get(url);
        let user = response.data;
        getUsers(user);
    } catch (error) {
        console.log(error);
    }
}
async function deluser(id) {
    console.log(id);
    try {
        await axios.delete(`${url}/${id}`);
        get();
    } catch (error) {
        console.log(error);
    }
}
async function searchuser(name) {
    try {
        let response = await axios.get(`${url}?name=${name}`);
        let user = response.data;
        getUsers(user);
    } catch (error) {
        console.log(error);
    }
}
search.oninput = () => {
    searchuser(search.value);
}
addbtn1.onclick = () => {
    adduser();
};
async function adduser() {
    let newuser = {
        id: addid.value,
        name: addname.value,
        img: addimg.value,
        phone: addphone.value,
        email: addemail.value,
    }
    try {
        await axios.post(url, newuser);
        addform.reset();
        addialog.close();
        get();
    } catch (error) {
        console.error(error);
    }
}

editbtn1.onclick = () => {
    editid.value = e.id;
    editname.value = e.name;
    editimg.value = e.img;
    editphone.value = e.phone;
    editemail.value = e.email;

    idx = e.id;

    editdialog.showModal();
}

editform.onsubmit = async (e) => {
    e.preventDefault();
    let add = {
        id: editid.value,
        name: editname.value,
        img: editimg.value,
        phone: editphone.value,
        email: editemail.value
    };
    try {
        await axios.put(`${url}/${idx}`, add);
        editform.reset(); 
        editdialog.close();
        get();
    } catch (error) {
        console.error(error);
    }
};

addbtn.onclick = () => {
    addialog.showModal();
}
closebtn.onclick = () => {
    addialog.close();
}
closebtn1.onclick = () => {
    editdialog.close();
}
function getUsers(data) {
    box.innerHTML = "";
    data.forEach((e) => {
        let container = document.createElement("div");
        let img = document.createElement("img");
        let name = document.createElement("h1");
        let email = document.createElement("h3");
        let phone = document.createElement("h3");
        let facebook = document.createElement("a");
        let twitter = document.createElement("a");
        let github = document.createElement("a");
        let w = document.createElement("div");
        let delbtn = document.createElement("button");
        let editbtn = document.createElement("button");
        let q = document.createElement("div");
        img.src = e.img;
        name.innerHTML = e.name;
        email.innerHTML = e.email;
        phone.innerHTML = e.phone;
        twitter.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-twitter" viewBox="0 0 16 16">
  <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334q.002-.211-.006-.422A6.7 6.7 0 0 0 16 3.542a6.7 6.7 0 0 1-1.889.518 3.3 3.3 0 0 0 1.447-1.817 6.5 6.5 0 0 1-2.087.793A3.286 3.286 0 0 0 7.875 6.03a9.32 9.32 0 0 1-6.767-3.429 3.29 3.29 0 0 0 1.018 4.382A3.3 3.3 0 0 1 .64 6.575v.045a3.29 3.29 0 0 0 2.632 3.218 3.2 3.2 0 0 1-.865.115 3 3 0 0 1-.614-.057 3.28 3.28 0 0 0 3.067 2.277A6.6 6.6 0 0 1 .78 13.58a6 6 0 0 1-.78-.045A9.34 9.34 0 0 0 5.026 15"/>
</svg>`;
        facebook.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-facebook" viewBox="0 0 16 16">
  <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951"/>
</svg>`;
        github.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-github" viewBox="0 0 16 16">
  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/>
</svg>`;
        github.href="https://github.com/";
        delbtn.innerHTML = "Delete";
        editbtn.innerHTML = "Edit";
        img.style.width = "100px";
        img.style.height = "100px";
        box.style.display = "flex";
        box.style.justifyContent = "center";
        box.style.alignItems = "center";
        box.style.gap = "80px";
        box.style.textAlign = "center";
        box.style.flexWrap = "wrap";
        delbtn.style.backgroundColor = "red";
        delbtn.style.color = "white";
        delbtn.style.padding = "10px";
        delbtn.style.fontSize = "20px";
        delbtn.style.border = "none";
        delbtn.style.cursor = "pointer";
        delbtn.style.borderRadius = "10px";
        editbtn.style.backgroundColor = "green";
        editbtn.style.color = "white";
        editbtn.style.padding = "10px";
        editbtn.style.fontSize = "20px";
        editbtn.style.border = "none";
        editbtn.style.cursor = "pointer";
        editbtn.style.borderRadius = "10px";
        container.style.backgroundColor = "#FFFFFF";
        container.style.width = "300px";
        container.style.padding = "20px";
        container.style.padding = "100px 30px";
        container.style.color = "black";
        w.style.display = "flex";
        w.style.justifyContent = "center";
        w.style.alignItems = "center";
        w.style.marginBottom = "50px";
        w.style.gap = "20px";
        q.style.display = "flex";
        q.style.justifyContent = "center";
        q.style.alignItems = "center";
        q.style.gap = "20px";
        delbtn.onclick = () => {
            deluser(e.id);
        }
        editbtn.onclick = () => {
        editid.value = e.id;
    editname.value = e.name;
    editimg.value = e.img;
    editphone.value = e.phone;
    editemail.value = e.email;

    idx = e.id;

    editdialog.showModal();
};

        q.append(delbtn,editbtn);
        w.append(facebook, twitter, github);
        container.append(w, img, name, email, phone, q);
        box.append(container);
    });
}

get();