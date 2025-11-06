let userInput = document.getElementById("date");
userInput.max = new Date().toISOString().split("T")[0];
let result = document.getElementById("result");

function calculateAge() {
    let birthDate = new Date(userInput.value);
    let d1 = birthDate.getDate();
    let m1 = birthDate.getMonth() + 1;  // getMonth() returns 0-based month, so +1
    let y1 = birthDate.getFullYear();

    let today = new Date();
    let d2 = today.getDate();
    let m2 = today.getMonth() + 1;  // getMonth() returns 0-based month, so +1
    let y2 = today.getFullYear();

    let d3, m3, y3;

    y3 = y2 - y1;

    // Adjust month difference
    if (m2 >= m1) {
        m3 = m2 - m1;
    } else {
        y3--;
        m3 = 12 + m2 - m1;
    }

    // Adjust day difference
    if (d2 >= d1) {
        d3 = d2 - d1;
    } else {
        m3--;
        d3 = getDaysInMonth(y2, m2 - 1) + d2 - d1;
    }

    // Handle case where months go negative
    if (m3 < 0) {
        m3 = 11;
        y3--;
    }

    result.innerHTML = `YOU ARE <span>${y3}</span> YEARS, <span>${m3}</span> MONTHS, AND <span>${d3}</span> DAYS OLD!`;
}

function getDaysInMonth(year, month) {
    return new Date(year, month, 0).getDate();
}
