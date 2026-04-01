const uname = document.getElementById("uname")
const number = document.getElementById("number")
const btn = document.getElementById("btn")
const btn2 = document.querySelector(".btn2")
const user = document.getElementById("users")
const modal = document.querySelector(".modal")
const closebtn = document.querySelector(".fa-xmark")
const userspan = document.getElementById("userspan")
 let users = JSON.parse(localStorage.getItem('users')) || [];

function saveUsers(){
    localStorage.setItem("users", JSON.stringify(users))
}
btn2.style.display = "none"
btn.style.display = "block"
 users = [
    {
        id: 1,
        uname: "bexruz isomiddinov",
        number: "+998991234567"
        
    },
   
]
function renderUser() {
    let html = ""
    users.forEach((item, index) => {
        html += `<tr>
                                <td>${item.id}</th>
                                <td><strong>${item.uname}</strong></td>
                                <td>${item.number}</td>
                                <td>
                                    <div class="btns">
                                        <button class="pen_btn"onclick="penbtn(${index})">
                                            <i class="fa-solid fa-pen-to-square"></i>
                                        </button>
                                        <button class="delet_btn" onclick="deleteuser(${index})">
                                            <i class="fa-solid fa-trash"></i>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                           `
    })
    user.innerHTML = html
 userspan.innerHTML = users.length

}
renderUser()
function adduser() {
    if (uname.value !== "" && number.value !== "") {
        let user = {
            id: users.length + 1,
            uname: uname.value,
            number: number.value
        }
        users.push(user)
        console.log(users);
        resetform()
        renderUser()
       saveUsers()
    }
    else {
        modal.classList.add("active")
    }
}

btn.addEventListener("click", adduser)

function resetform() {
    uname.value = ""
    number.value = ""
}
function deleteuser(id) {
    console.log(id);
    users.splice(id, 1)
    console.log(users);
    renderUser()
    saveUsers()
}
closebtn.addEventListener("click", function () {
    modal.classList.remove("active")
})
let idx = null
function penbtn(id) {
    idx = id
    btn2.style.display = "block"
    btn.style.display = "none"
    let user = users.find(item => item.id === id + 1)
    console.log(user);
    uname.value = user.uname
    number.value = user.number
}
function savedit() {
    let user = users[idx]
    user.uname = uname.value
    user.number = number.value
    renderUser()
    resetform()
     btn2.style.display = "none"
    btn.style.display = "block"
    saveUsers()
}
btn2.addEventListener("click", savedit)
