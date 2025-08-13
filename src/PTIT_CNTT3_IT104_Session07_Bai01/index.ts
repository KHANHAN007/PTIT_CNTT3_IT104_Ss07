class Employee {
  name: string;
  protected age: number;
  private phone: string;

  constructor(name: string, age: number, phone: string) {
    this.name = name;
    this.age = age;
    this.phone = phone;
  }

  printInfo(): void {
    console.log(`Name: ${this.name}, Age: ${this.age}, Phone: ${this.phone}`);
  }
}

class Manager extends Employee {
  teamSize: number;
  constructor(name: string, age: number, phone: string, teamSize: number) {
    super(name, age, phone);
    this.teamSize = teamSize;
  }

  printManagerInfo(): void {
    super.printInfo();
    console.log(`Team Size: ${this.teamSize}`);
  }
}

const manager=new Manager("Alice", 35, "123-456-7890", 10);
manager.printManagerInfo();