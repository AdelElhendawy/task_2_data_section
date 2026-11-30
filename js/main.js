// 1. تعريف ثوابت قواعد العمل
const MIN_STRUGGLING_AVERAGE = 40;
const MAX_STRUGGLING_AVERAGE = 49;
const MERCY_MARKS = 5;
const MAX_FINAL_AVERAGE = 50;

// 2. تجهيز عناصر الصفحة وقائمة الطلاب
const studentForm = document.getElementById("studentForm");
const studentIdInput = document.getElementById("studentId");
const averageInput = document.getElementById("average");
const studentsTable = document.getElementById("studentsTable");
const resultsBox = document.getElementById("resultsBox");
const messageBox = document.getElementById("messageBox");
const strugglingCount = document.getElementById("strugglingCount");

const students = [];

// 3. دالة لتحديد ما إذا كان الطالب متعثراً
function isStruggling(average) {
    return average >= MIN_STRUGGLING_AVERAGE &&
           average <= MAX_STRUGGLING_AVERAGE;
}

// 4. دالة لحساب المتوسط بعد إضافة درجات الرأفة
function getAdjustedAverage(average) {
    if (isStruggling(average)) {
        return Math.min(average + MERCY_MARKS, MAX_FINAL_AVERAGE);
    }

    return null;
}

// 5. دالة لعرض رسالة للمستخدم
function showMessage(message, type) {
    messageBox.textContent = message;
    messageBox.className = `message show ${type}`;
}

// 6. دالة لإضافة بيانات الطالب إلى الجدول
function addStudentToTable(student) {
    const emptyRow = document.getElementById("emptyRow");

    if (emptyRow) {
        emptyRow.remove();
    }

    const row = document.createElement("tr");
    const idCell = document.createElement("td");
    const averageCell = document.createElement("td");
    const adjustedCell = document.createElement("td");
    const statusCell = document.createElement("td");

    idCell.textContent = student.id;
    averageCell.textContent = student.average.toFixed(1);

    if (student.adjustedAverage !== null) {
        adjustedCell.textContent = student.adjustedAverage.toFixed(1);
        statusCell.textContent = "متعثر";
    } else {
        adjustedCell.textContent = "—";
        statusCell.textContent = "غير متعثر";
    }

    row.appendChild(idCell);
    row.appendChild(averageCell);
    row.appendChild(adjustedCell);
    row.appendChild(statusCell);

    studentsTable.appendChild(row);
}

// 7. دالة لعرض الطلاب المتعثرين وتحديث العدد
function showStrugglingStudents() {
    const strugglingStudents = students.filter(function(student) {
        return isStruggling(student.average);
    });

    strugglingCount.textContent = strugglingStudents.length;
    resultsBox.innerHTML = "";

    if (strugglingStudents.length === 0) {
        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-results";
        emptyMessage.textContent =
            "لا يوجد طلاب متعثرون ضمن المتوسطات من 40 إلى 49.";

        resultsBox.appendChild(emptyMessage);
        return;
    }

    for (let i = 0; i < strugglingStudents.length; i++) {
        const student = strugglingStudents[i];
        const resultItem = document.createElement("div");
        const studentId = document.createElement("span");
        const averageDetails = document.createElement("span");

        resultItem.className = "result-item";
        studentId.className = "result-id";
        averageDetails.className = "result-average";

        studentId.textContent = `رقم الطالب: ${student.id}`;
        averageDetails.textContent =
            `المتوسط ${student.average.toFixed(1)} — بعد الرأفة ${student.adjustedAverage.toFixed(1)}`;

        resultItem.appendChild(studentId);
        resultItem.appendChild(averageDetails);
        resultsBox.appendChild(resultItem);
    }
}

// 8. ربط حدث إرسال النموذج بإضافة الطالب
studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const studentId = studentIdInput.value.trim();
    const rawAverage = averageInput.value.trim();

    if (studentId === "" || rawAverage === "") {
        showMessage("خطأ: الرجاء إدخال رقم الطالب ومتوسط الدرجات.", "error");
        return;
    }

    const average = Number(rawAverage);

    if (Number.isNaN(average) || average < 0 || average > 100) {
        showMessage("خطأ: يجب أن يكون المتوسط رقماً من 0 إلى 100.", "error");
        return;
    }

    const student = {
        id: studentId,
        average: average,
        adjustedAverage: getAdjustedAverage(average)
    };

    students.push(student);
    addStudentToTable(student);
    showStrugglingStudents();

    showMessage("تمت إضافة بيانات الطالب بنجاح.", "success");

    studentForm.reset();
    studentIdInput.focus();
});

// 9. تغيير الوضع النهاري والليلي
document.getElementById("themeToggle").addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");

    const themeIcon = document.getElementById("themeIcon");
    const themeText = document.getElementById("themeText");

    if (document.body.classList.contains("dark-mode")) {
        themeIcon.textContent = "☀️";
        themeText.textContent = "الوضع النهاري";
    } else {
        themeIcon.textContent = "🌙";
        themeText.textContent = "الوضع الليلي";
    }
});