let url = "http://localhost:3002/product";
let box = document.querySelector(".box");
let inputFile = document.querySelector(".inputFile");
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
let addname = addform["addname"];
let addprice = addform["addprice"];
let editname = editform["editname"];
let editinfo = editform["editprice"];
let editimg = editform["editimg"];
let idx = null;

async function get() {
    try {
        let response = await axios.get(url);
        let product = response.data;
        getProducts(product);
    } catch (error) {
        console.log(error);
    }
}
addbtn.onclick = () => {
    addialog.showModal();
}
async function addProduct(obj) {
    try {
        await axios.post(url, obj);
        addialog.close();
        get();
    } catch (error) {
        console.log(error);
    }
    
}
async function postImage(obj) {
    try {
        let response = await axios.post(url,obj);
        get()
    } catch (error) {
        console.log(error);
    }
}
inputFile.onchange = () => {
    let file = inputFile.files[0];
    let reader = new FileReader();
    reader.readAsDataURL(file)
    reader.onload = () => {
        let img = document.createElement("img");
        img.src = reader.result;
        img.style.width = "303px";
        img.style.height = "242px";
        box.append(img);
        postImage({
       "name": addname.value,
       "img": reader.result,
       "price": addprice.value
        })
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
async function updateuser() {
    let add = {
        id: editid.value,
        name: editname.value,
        img: editimg.value,
        price: editprice.value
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
closebtn.onclick = () => {
    addialog.close();
}
closebtn1.onclick = () => {
    editdialog.close();
}
editbtn1.onclick = () => {
    updateuser();
}
async function edituser(id) {
    idx = id;
    try {
        let response = await axios.get(`${url}/${id}`);
        let user = response.data;
        editname.value = user.name;
        editimg.value = user.img;
        editprice.value = user.price;
        editdialog.showModal();
    } catch (error) {
        console.log(error);
    }
}
function getProducts(data) {
    box.innerHTML = "";
    data.forEach((e) => {
        new FileReader();
        let container = document.createElement("div");
        let img = document.createElement("img");
        let name = document.createElement("h2");
        let price = document.createElement("h2");
        let delbtn = document.createElement("button");
        let editbtn = document.createElement("button");
        let q = document.createElement("div");
        let w = document.createElement("div");
        delbtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash3-fill" viewBox="0 0 16 16">
  <path d="M11 1.5v1h3.5a.5.5 0 0 1 0 1h-.538l-.853 10.66A2 2 0 0 1 11.115 16h-6.23a2 2 0 0 1-1.994-1.84L2.038 3.5H1.5a.5.5 0 0 1 0-1H5v-1A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5m-5 0v1h4v-1a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5M4.5 5.029l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06m6.53-.528a.5.5 0 0 0-.528.47l-.5 8.5a.5.5 0 0 0 .998.058l.5-8.5a.5.5 0 0 0-.47-.528M8 4.5a.5.5 0 0 0-.5.5v8.5a.5.5 0 0 0 1 0V5a.5.5 0 0 0-.5-.5"/>
</svg>`;
        editbtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil-square" viewBox="0 0 16 16">
  <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z"/>
  <path fill-rule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"/>
</svg>`;
        box.classList.add("box");
        container.classList.add("container");
        delbtn.classList.add("delbtn");
        editbtn.classList.add("editbtn");
        img.src = e.img;
        name.innerHTML = e.name;
        price.innerHTML = e.price;
        img.style.width = "303px";
        img.style.height = "242px";
        q.classList.add("q");
        w.classList.add("w");
        delbtn.onclick = () => {
            deluser(e.id);
        }
        editbtn.onclick = () => {
            edituser(e.id);
        }
        q.append(name, delbtn);
        w.append(price, editbtn);
        container.append(img, q, w);
        box.append(container);
    });
}   
get();