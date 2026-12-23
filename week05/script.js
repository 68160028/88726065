console.log("เชื่อมไฟล์ JavaScript สำเร็จ");

const fullName = "ณัฐนันท์";
const favoriteSubjects = ["HTML", "CSS", "JavaScript"];
let yearsOfStudy = 1;

console.log(`ฉันชื่อ ${fullName} กำลังศึกษาปีที่ ${yearsOfStudy}`);

function getGrade(score) {
    if (score >= 80) {
    return "A";
    } else if (score >= 70) {
    return "B";
    } else if (score >= 60) {
    return "C";
    } else {
    return "F";
    }
}

console.log(getGrade(95)); // A
console.log(getGrade(65)); // C
console.log(getGrade(40)); // F

/*ทดสอบเรียกฟังก์ชัน*/
console.log(getGrade(80) === "A");
console.log(getGrade(79) === "B");
console.log(getGrade(70) === "B");
console.log(getGrade(69) === "C");
console.log(getGrade(60) === "C");
console.log(getGrade(59) === "F");

/*วนซ้ำ*/
for (let i = 0; i < favoriteSubjects.length; i++) {
    console.log(`อันดับที่ ${i + 1}: ${favoriteSubjects[i]}`);
}

/*โจทย์ต่อยอด5.1*/
function isValidEmail(email) {
    return email.includes("@") && email.includes(".");
}

console.log(isValidEmail("test@example.com")); // true
console.log(isValidEmail("test.com"));          // false (ไม่มี @)
console.log(isValidEmail("test@com"));          // false (ไม่มี .)
console.log(isValidEmail("test@gmail.com")); // true

/*โจทย์ต่อยอด5.2*/
function calculateAverage(scores) {
    if (scores.length === 0) return 0;

    let total = 0;
    for (let i = 0; i < scores.length; i++) {
    total += scores[i];
    }
    return total / scores.length;
}

console.log(calculateAverage([50, 8 , 95])); // 51
console.log(calculateAverage([48, 52 , 71])); // 57
console.log(calculateAverage([]));

/*โจทย์ต่อยอด5.3*/
let i = 0;
while(i < favoriteSubjects.length){
    console.log(`อันดับที่ ${i + 1}: ${favoriteSubjects[i]}`);
    i++;
}