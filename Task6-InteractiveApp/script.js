const studentInput = document.getElementById("studentName");
const courseInput = document.getElementById("courseName");
const gradeInput = document.getElementById("gradeInput");
const dashBoardForm = document.getElementById("dashBoardForm");

const forms = [];

dashBoardForm.addEventListener("submit", function (event) {

    if (studentInput.value === "" || courseInput.value === "" || gradeInput.value === "") {
        alert("Please fill in all fields!!!");
        return;
    }

    event.preventDefault();

    const formInput = {
        studentName: studentInput.value,
        courseName: courseInput.value,
        grade: gradeInput.value,
    }

    forms.push(formInput);
    
    displayRecord();

    dashBoardForm.reset();
});

function displayRecord() {

    const displayData = document.getElementById("displayData");
    let totalStudents = 0;
    let averageScore = 0;
    let studentName = "";

    displayData.innerHTML = "";

    forms.forEach(function(form, index) {

        const studentRecord = document.createElement("div");

        studentRecord.innerHTML = `
            <h2>Student Name: ${form.studentName}</h2>
            <h2>Course: ${form.courseName}</h2>
            <h2>Current grade in the course: ${form.grade}%</h2>

            <button onclick="editRecord(${index})">Edit</button>

            <button onclick="deleteRecord(${index})">Delete</button>
        `;

        displayData.appendChild(studentRecord);

        totalStudents += 1;
        averageScore += parseInt(form.grade);

        studentName = form.studentName;
        document.getElementById("totalStudents").innerHTML = `Total Students: ${totalStudents}`;
        document.getElementById("averageGrade").innerHTML = `Average Grade: ${averageScore}%`;

        document.getElementById("studentName").innerHTML = `${studentName}`;
    
    });

};

function editRecord(index) {
    const form = forms[index];
    studentInput.value = form.studentName;
    courseInput.value = form.courseName;
    gradeInput.value = form.grade;
    forms.splice(index, 1);
    displayRecord();
};

function deleteRecord(index) {
    forms.splice(index, 1)
    document.getElementById("totalStudents").innerHTML = `Total Students: ${forms.length}`;
    displayRecord();
};
