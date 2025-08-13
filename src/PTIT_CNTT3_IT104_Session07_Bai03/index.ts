abstract class Animal{
    constructor(public name: string){}

    abstract makeNoise(): void;
    printName(): void{
        console.log(`Animal name: ${this.name}`);
    }
}

class Cat extends Animal{
    makeNoise(): void {
        console.log("meow meow");       
    }
}

class Dog extends Animal{
    makeNoise(): void {
        console.log("woof woof");
    }
}

const cat = new Cat("Tom");
const dog = new Dog("Jerry");
cat.printName();
cat.makeNoise();
dog.printName();
dog.makeNoise();