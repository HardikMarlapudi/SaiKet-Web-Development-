const studentInput = document.getElementById("studentName");
const courseInput = document.getElementById("courseName");
const gradeInput = document.getElementById("courseGrade");
const dashBoardForm = document.getElementById("dashBoardForm");
const average = document.getElementById("averageGrade");

const forms = [];

dashBoardForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const formInput = {
        studentName: studentInput.value,
        courseName: courseInput.value,
        courseGrade: gradeInput.value,
    }

    forms.push(formInput);
    
    displayRecord();

    dashBoardForm.reset();
});

function displayRecord() {

    const displayData = document.getElementById("displayData");
    let totalStudents = 0;
    let averageScore = 0;

    displayData.innerHTML = "";

    forms.forEach(function(form, index) {

        const studentRecord = document.createElement("div");
        studentRecord.classList.add("studentRecord");

        studentRecord.innerHTML = `
            <h3>${form.studentName}</h3>

            <p><strong>Course:</strong> ${form.courseName}</p>

            <p><strong>Grade:</strong> ${form.courseGrade}</p>

            <button onclick="editRecord(${index})">Edit</button>

            <button onclick="deleteRecord(${index})">Delete</button>
        `;

        displayData.appendChild(studentRecord);

        totalStudents += 1;
        averageScore += parseInt(form.courseGrade);

        document.getElementById("totalStudents").innerHTML = `Total Students: ${totalStudents}`;
        document.getElementById("averageGrade").innerHTML = `Average Grade: ${averageScore / forms.length}%`;

        studentName.index += 1;
        document.getElementById("studentName").innerHTML = `${studentName}`;
    
    });
};

function editRecord(index) {
    const form = forms[index];
    studentInput.value = form.studentName;
    courseInput.value = form.courseName;
    gradeInput.value = form.courseGrade;
    forms.splice(index, 1);
    displayRecord();
};

function deleteRecord(index) {
    forms.splice(index, 1)
    document.getElementById("totalStudents").innerHTML = `Total Students: ${forms.length}`;
    displayRecord();
};
