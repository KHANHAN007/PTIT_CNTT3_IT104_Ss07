"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    name;
    age;
    phone;
    constructor(name, age, phone) {
        this.name = name;
        this.age = age;
        this.phone = phone;
    }
    printInfo() {
        console.log(`Name: ${this.name}, Age: ${this.age}, Phone: ${this.phone}`);
    }
}
class Manager extends Employee {
    teamSize;
    constructor(name, age, phone, teamSize) {
        super(name, age, phone);
        this.teamSize = teamSize;
    }
    printManagerInfo() {
        super.printInfo();
        console.log(`Team Size: ${this.teamSize}`);
    }
}
const manager = new Manager("Alice", 35, "123-456-7890", 10);
manager.printManagerInfo();
//# sourceMappingURL=index.js.map