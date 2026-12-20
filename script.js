
let patients = [
    {
        id: "1",
        name: "Bupha",
        age: 41,
        gender: "Female",
        disease: "Fever"
    },
    {
        id: "2",
        name: "June",
        age: 35,
        gender: "Male",
        disease: "Migraine"
    },
    {
        id: "3",
        name: "Natsu",
        age: 20,
        gender: "Male",
        disease: "Flu"
    }
];

let editIndex = -1;

const form = document.getElementById("patientForm");
const submitBtn = document.getElementById("submitBtn");
const tableBody = document.getElementById("patientTableBody");

function renderTable() {

    tableBody.innerHTML = "";

    patients.forEach((patient, index) => {

        const row = `
            <tr>
                <td>${patient.id}</td>
                <td>${patient.name}</td>
                <td>${patient.age}</td>
                <td>${patient.gender}</td>
                <td>${patient.disease}</td>
                <td>
                    <button type="button"
                        class="action-btn"
                        onclick="editPatient(${index})">
                        Edit
                    </button>

                    <button type="button"
                        class="action-btn delete"
                        onclick="deletePatient(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

        tableBody.innerHTML += row;

    });
}

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const patientData = {
        id: document.getElementById("patientId").value.trim(),
        name: document.getElementById("patientName").value.trim(),
        age: document.getElementById("patientAge").value.trim(),
        gender: document.getElementById("patientGender").value,
        disease: document.getElementById("patientDisease").value.trim()
    };

    if (editIndex === -1) {

        // Add new patient
        if (patients.some(patient => patient.id === patientData.id)) {
            alert("Patient ID already exists!");
            return;
        }

        patients.push(patientData);

    } else {

        // Update patient
        if (patients.some((patient, index) =>
            patient.id === patientData.id && index !== editIndex
        )) {
            alert("Patient ID already exists!");
            return;
        }

        patients[editIndex] = patientData;

        editIndex = -1;

        submitBtn.textContent = "Add Patient";
        submitBtn.classList.remove("update-mode");
    }

    form.reset();

    renderTable();

});

function editPatient(index) {

    const patient = patients[index];

    document.getElementById("patientId").value = patient.id;

    document.getElementById("patientName").value = patient.name;

    document.getElementById("patientAge").value = patient.age;

    document.getElementById("patientGender").value = patient.gender;

    document.getElementById("patientDisease").value = patient.disease;

    editIndex = index;

    submitBtn.textContent = "Update Patient";

    submitBtn.classList.add("update-mode");

}

function deletePatient(index) {

    if (confirm("Are you sure you want to delete this patient record?")) {

        patients.splice(index, 1);

        if (editIndex === index) {

            form.reset();

            editIndex = -1;

            submitBtn.textContent = "Add Patient";

            submitBtn.classList.remove("update-mode");

        } else if (editIndex > index) {

            editIndex--;

        }

        renderTable();

    }

}


renderTable();
