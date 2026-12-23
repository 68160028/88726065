function check(label, actual, expected) {
    const ok = JSON.stringify(actual) === JSON.stringify(expected);
    console.log(ok ? "PASS" : "FAIL", label, ok ? "" : `ได้ ${JSON.stringify(actual)} ควรได้ ${JSON.stringify(expected)}`);
}

/*A1แปลงอุณหภูมิ*/
function celsiusToFahrenheit(c) {
    const f = c * 9 / 5 + 32;
    return `${c}°C = ${f}°F`;
}

check("A1", celsiusToFahrenheit(30), "30°C = 86°F");
check("A1", celsiusToFahrenheit(0), "0°C = 32°F");
check("A1", celsiusToFahrenheit(100), "100°C = 212°F");

/*A2บอกชนิดข้อมูล*/
function describe(x) {
    if (x === null) return "null";
    if (Array.isArray(x)) return "array";
    return typeof x;
}

check("A2", describe(null), "null");
check("A2", describe([1]), "array");
check("A2", describe("a"), "string");
check("A2", describe(undefined), "undefined");
check("A2", describe({}), "object");

/*A3ปีอธิกสุรทิน*/
function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

check("A3", isLeapYear(2000), true);
check("A3", isLeapYear(1900), false);
check("A3", isLeapYear(2024), true);
check("A3", isLeapYear(2023), false);

/*A4ทำนายผลของ == และ ===*/
console.log(5 == "5");
console.log(5 === "5");
console.log(0 == false);
console.log(null == undefined);
console.log(null === undefined);
console.log("" == 0);

/*A5ตัดเกรดพร้อมตรวจ input*/
function gradeOf(score) {
    if (typeof score !== "number" || Number.isNaN(score) || score < 0 || score > 100) {
    return "คะแนนไม่ถูกต้อง";
    }

    if (score >= 80) {
    return "A";
    } else if (score >= 70) {
    return "B";
    } else if (score >= 60) {
    return "C";
    } else if (score >= 50) {
    return "D";
    } else {
    return "F";
    }
}

check("A5", gradeOf(100), "A");
check("A5", gradeOf(80), "A");
check("A5", gradeOf(79.5), "B");
check("A5", gradeOf(49.9), "F");
check("A5", gradeOf(-1), "คะแนนไม่ถูกต้อง");
check("A5", gradeOf(101), "คะแนนไม่ถูกต้อง");
check("A5", gradeOf("90"), "คะแนนไม่ถูกต้อง");