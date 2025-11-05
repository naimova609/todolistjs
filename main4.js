let addialog = document.querySelector(".addialog");
let addform = document.querySelector(".addform");
let addbtn = document.querySelector(".addbtn");
let box = document.querySelector(".box");
let closebtn = document.querySelector(".closebtn");
let addid = addform["addid"];   
let addname = addform["addname"];
let addimg = addform["addimg"];
let addage = addform["addage"];
let addphone = addform["addphone"];
let addemail = addform["addemail"];
let addcompany = addform["addcompany"];
let search = document.querySelector(".search");
let url = "http://localhost:3003/users2";

addbtn.onclick = () => {
    addialog.showModal();
}

closebtn.onclick = () => {
    addialog.close();
}

addform.onsubmit = async (e) => {
    e.preventDefault();
    let newuser = {
        id: addid.value,
        name: addname.value,
        img: addimg.value,
        age: addage.value,
        phone: addphone.value,
        email: addemail.value,
        company: addcompany.value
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

async function deluser(id) {
    console.log(id);
    
    try {
        await axios.delete(`${url}/${id}`);
        get();
    } catch (error) {
        console.log(error);
    }
}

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
        let container = document.createElement("tr");
        let img = document.createElement("img");
        let name = document.createElement("td");
        let email = document.createElement("td");
        let phone = document.createElement("td");
        let id = document.createElement("td");
        let age = document.createElement("td");
        let company = document.createElement("td");
        let q = document.createElement("td");
        let btns = document.createElement("td");
        let delbtn = document.createElement("button");
        let editbtn = document.createElement("button");
        let infobtn = document.createElement("button");
         img.classList.add("img");

        delbtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash3-fill" viewBox="0 0 16 16">
  <path d="M11 1.5v1h3.5a.5.5 0 0 1 0 1h-.538l-.853 10.66A2 2 0 0 1 11.115 16h-6.23a2 2 0 0 1-1.994-1.84L2.038 3.5H1.5a.5.5 0 0 1 0-1H5v-1A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5m-5 0v1h4v-1a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5M4.5 5.029l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06m6.53-.528a.5.5 0 0 0-.528.47l-.5 8.5a.5.5 0 0 0 .998.058l.5-8.5a.5.5 0 0 0-.47-.528M8 4.5a.5.5 0 0 0-.5.5v8.5a.5.5 0 0 0 1 0V5a.5.5 0 0 0-.5-.5"/>
</svg>`;
        editbtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil-square" viewBox="0 0 16 16">
  <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z"/>
  <path fill-rule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"/>
</svg>`;
        infobtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eye-fill" viewBox="0 0 16 16">
  <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0"/>
  <path d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8m8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7"/>
</svg>`;
        

        img.src = e.img;
        img.style.width = "50px";
        img.style.height = "50px";
        img.style.borderRadius = "50%";
        img.style.marginRight = "10px";
        delbtn.style.background = "none";
        delbtn.style.border = "none";
        delbtn.style.width = "30px";
        delbtn.style.height = "30px";
        delbtn.style.color = "red";
        delbtn.style.cursor = "pointer";
        editbtn.style.background = "none";
        editbtn.style.border = "none";
        editbtn.style.width = "30px";
        editbtn.style.height = "30px";
        editbtn.style.color = "green";
        editbtn.style.cursor = "pointer";
        infobtn.style.background = "none";
        infobtn.style.border = "none";
        infobtn.style.width = "30px";
        infobtn.style.height = "30px";
        infobtn.style.color = "blue";
        infobtn.style.cursor = "pointer";

        id.innerHTML = e.id;
        name.innerHTML = e.name;
        email.innerHTML = e.email;
        phone.innerHTML = e.phone;
        age.innerHTML = e.age;
        company.innerHTML = e.company;

        q.style.display = "flex";
        q.style.alignItems = "center";
        btns.style.display = "flex";
        btns.style.alignItems = "center";
        btns.style.justifyContent = "center";
        btns.style.gap = "10px";

         delbtn.onclick = () => {
             deluser(e.id);
             console.log(e.id);
        };

        q.append(img, name);
        btns.append(delbtn, editbtn, infobtn);
        container.append(id, q, age, phone, email, company, btns);
        box.append(container);
    });
}

get();
