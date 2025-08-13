"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(`Animal name: ${this.name}`);
    }
}
class Cat extends Animal {
    makeNoise() {
        console.log("meow meow");
    }
}
class Dog extends Animal {
    makeNoise() {
        console.log("woof woof");
    }
}
const cat = new Cat("Tom");
const dog = new Dog("Jerry");
cat.printName();
cat.makeNoise();
dog.printName();
dog.makeNoise();
//# sourceMappingURL=index.js.map