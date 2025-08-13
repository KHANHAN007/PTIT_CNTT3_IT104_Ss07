"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    name;
    constructor(name) {
        this.name = name;
    }
}
class Student extends Person {
    studentId;
    constructor(name, studentId) {
        super(name);
        this.studentId = studentId;
    }
    displayInfo() {
        console.log(`Student Name: ${this.name}, ID: ${this.studentId}`);
    }
}
class Teacher extends Person {
    subject;
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfo() {
        console.log(`Teacher Name: ${this.name}, Subject: ${this.subject}`);
    }
}
const student = new Student("Alice", 12345);
const teacher = new Teacher("Bob", "Mathematics");
student.displayInfo();
teacher.displayInfo();
//# sourceMappingURL=index.js.map