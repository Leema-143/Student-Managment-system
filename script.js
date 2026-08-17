let students = JSON.parse(localStorage.getItem("students")) || [];


// READ
function displayStudents() {

    let table = document.getElementById("studentTable");

    table.innerHTML = "";

    students.forEach(function(student, index) {

        table.innerHTML += `
            <tr>

                <td>${index + 1}</td>

                <td>${student.name}</td>

                <td>${student.age}</td>

                <td>${student.course}</td>

                <td>${student.city}</td>

                <td>

                    <button class="edit"
                        onclick="editStudent(${index})">
                        Edit
                    </button>

                    <button class="delete"
                        onclick="deleteStudent(${index})">
                        Delete
                    </button>

                </td>

            </tr>
        `;
    });
}


// CREATE + UPDATE
function saveStudent() {

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let course = document.getElementById("course").value;
    let city = document.getElementById("city").value;

    let studentIndex = document.getElementById("studentIndex").value;


    if (name === "" || age === "" || course === "" || city === "") {

        alert("Please enter all details");

        return;
    }


    let student = {
        name: name,
        age: age,
        course: course,
        city: city
    };


    // UPDATE
    if (studentIndex !== "") {

        students[studentIndex] = student;

        alert("Student updated successfully");

    }

    // CREATE
    else {

        students.push(student);

        alert("Student added successfully");
    }


    // Save to localStorage
    localStorage.setItem("students", JSON.stringify(students));


    clearForm();

    displayStudents();
}


// EDIT
function editStudent(index) {

    let student = students[index];

    document.getElementById("name").value = student.name;

    document.getElementById("age").value = student.age;

    document.getElementById("course").value = student.course;

    document.getElementById("city").value = student.city;

    document.getElementById("studentIndex").value = index;
}


// DELETE
function deleteStudent(index) {

    if (confirm("Are you sure you want to delete this student?")) {

        students.splice(index, 1);

        localStorage.setItem(
            "students",
            JSON.stringify(students)
        );

        displayStudents();
    }
}


// CLEAR FORM
function clearForm() {

    document.getElementById("name").value = "";

    document.getElementById("age").value = "";

    document.getElementById("course").value = "";

    document.getElementById("city").value = "";

    document.getElementById("studentIndex").value = "";
}


// Display students when page loads
displayStudents();