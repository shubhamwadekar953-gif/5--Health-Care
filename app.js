const pForm = document.getElementById("pForm");
const patientName = document.getElementById("patientName");
const age = document.getElementById("age");
const gender = document.getElementById("gender");
const problem = document.getElementById("problem");
const submitBtn = document.getElementById("submitBtn");

// Agar ul comment me hai toh khud se dhoondh ke bana lega
let Patientslist = document.getElementById("Patientslist");
if (!Patientslist) {
    let cardBody = document.querySelector(".col-md-7 .card-body");
    Patientslist = document.createElement("ul");
    Patientslist.id = "Patientslist";
    Patientslist.className = "list-group";
    cardBody.appendChild(Patientslist);
}

let patientsData = [];
let editId = null;

pForm.addEventListener("submit", function(e){
    e.preventDefault();

    if(editId !== null){
        let p = patientsData.find(x => x.id === editId);
        p.name = patientName.value;
        p.age = age.value;
        p.gender = gender.value;
        p.problem = problem.value;
        editId = null;
        submitBtn.innerText = "Submit";
        submitBtn.classList.replace("btn-warning", "btn-primary");
    } else {
        patientsData.push({
            id: Date.now(),
            name: patientName.value,
            age: age.value,
            gender: gender.value,
            problem: problem.value
        });
    }

    pForm.reset();
    showPatients();
});

function showPatients(){
    Patientslist.innerHTML = "";
    patientsData.forEach((item) => {
        Patientslist.innerHTML += `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <div><b>${item.name}</b> | ${item.age}Y | ${item.gender} | ${item.problem}</div>
                <div>
                    <i class="fa-solid fa-pen-to-square fa-lg text-primary me-3" style="cursor:pointer" onclick="editPatient(${item.id})"></i>
                    <i class="fa-solid fa-trash fa-lg text-danger" style="cursor:pointer" onclick="deletePatient(${item.id})"></i>
                </div>
            </li>
        `;
    });
}

function deletePatient(id){
    patientsData = patientsData.filter(p => p.id !== id);
    showPatients();
}

function editPatient(id){
    let p = patientsData.find(x => x.id === id);
    patientName.value = p.name;
    age.value = p.age;
    gender.value = p.gender;
    problem.value = p.problem;
    editId = id;
    submitBtn.innerText = "Update";
    submitBtn.classList.replace("btn-primary", "btn-warning");
}