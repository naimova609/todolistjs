let url = "http://localhost:3001/users4";
let box = document.querySelector(".box");
let addbtn = document.querySelector(".addbtn");
let addialog = document.querySelector(".addialog");
let addform = document.querySelector(".addform");
let addbtn1 = document.querySelector(".addbtn1");
let closebtn = document.querySelector(".closebtn");
let body = document.querySelector(".body");
let editdialog = document.querySelector(".editdialog");
let editform = document.querySelector(".editform");
let editbtn1 = document.querySelector(".editbtn1");
let closebtn1 = document.querySelector(".closebtn1");
let addid = addform["addid"];
let addname = addform["addname"];
let addimg = addform["addimg"];
let addjob = addform["addjob"];
let editid = editform["editid"];
let addinfo = addform["addinfo"];
let editinfo = editform["editinfo"];
let editname = editform["editname"];
let editimg = editform["editimg"];
let editjob = editform["editjob"];
let idx = null;
async function get() {
    try {
        let response = await axios.get(url);
        let user = response.data;
        getUser(user);
    } catch (error) {
        console.log(error);
    }
}
async function adduser() {
    let newuser = {
        id: addid.value,
        name: addname.value,
        img: addimg.value,
        job: addjob.value,
        info: addinfo.value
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

async function edituser(id) {
    idx = id;
    try {
        let response = await axios.get(`${url}/${id}`);
        let user = response.data;
        editid.value = user.id;
        editname.value = user.name;
        editimg.value = user.img;
        editinfo.value = user.info;
        editjob.value = user.job;
        editdialog.showModal();
    } catch (error) {
        console.log(error);
    }
}

async function updateuser() {
    let add = {
        id: editid.value,
        name: editname.value,
        img: editimg.value,
        job: editjob.value,
        info: editinfo.value
    };
    try {
        await axios.put(`${url}/${idx}`, add);
        editform.reset();
        editdialog.close();
        get();
    } catch (error) {
        console.error(error);
    }
}

addbtn.onclick = () => {
    addialog.showModal();
}

addbtn1.onclick = () => {
    adduser();
}
closebtn.onclick = () => {
    addialog.close();
}
editbtn1.onclick = () => {
    updateuser();
}
closebtn1.onclick = () => {
    editdialog.close();
}

function getUser(data) {
    box.innerHTML = "";
    data.forEach((e) => {
        let container = document.createElement("div");
        let img = document.createElement("img");
        let name = document.createElement("h1");
        let job = document.createElement("h3");
        let info = document.createElement("p");
        let contact = document.createElement("h2");
        let hr = document.createElement("hr");
        let editbtn = document.createElement("button");
        let delbtn = document.createElement("button");
        let q = document.createElement("div");
        let br = document.createElement("br");
        img.src = e.img;
        name.innerHTML = e.name;
        job.innerHTML = e.job;
        info.innerHTML = e.info;
        contact.innerHTML = "Contact";
        editbtn.innerHTML = "Edit";
        delbtn.innerHTML = "Delete";
        img.style.width = "150px";
        img.style.height = "150px";
        img.style.borderRadius = "50%";
        container.classList.add("container");
        contact.classList.add("contact");
        box.classList.add("box");
        delbtn.classList.add("delbtn");
        editbtn.classList.add("editbtn");
        q.style.display = "flex";
        q.style.justifyContent = "center";
        q.style.alignItems = "center";
        q.style.gap = "20px";
        editbtn.onclick = () => {
            edituser(e.id);
        }
        delbtn.onclick = () => {
            deluser(e.id);
        }
        q.append(editbtn, delbtn);
        container.append(img, br, name, br, job, info, contact, br, hr, br, q);
        box.append(container);
    });
}

get();