abstract class Person{
    constructor(public name: string) { }
    abstract displayInfo(): void;
}
class Student extends Person{
    constructor(name: string, public readonly studentId: number) {
        super(name);
    }

    displayInfo(): void {
        console.log(`Student Name: ${this.name}, ID: ${this.studentId}`);
    }
}

class Teacher extends Person{
    constructor(name: string, public readonly subject: string) {
        super(name);
    }

    displayInfo(): void {
        console.log(`Teacher Name: ${this.name}, Subject: ${this.subject}`);
    }
}

const student = new Student("Alice", 12345);
const teacher = new Teacher("Bob", "Mathematics");
student.displayInfo();
teacher.displayInfo();