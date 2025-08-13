class Vehicle{
    constructor(
        protected readonly id: number,
        protected name: string,
        protected speed: number
    ) {}

    slowDown(amount: number): void {
        this.speed=Math.max(0, this.speed - amount);
    }
    speedUp(amount: number): void {
        this.speed += amount;
    }
    showSpeed(): void{
        console.log(`Vehicle ${this.name} with ID ${this.id} is moving at speed ${this.speed}`);
    }
}

class Bicycle extends Vehicle {
    constructor(id: number, name: string, speed: number, private gear:number) {
        super(id, name, speed);
        this.gear = gear;
    }

    showSpeed(): void {
        console.log(`Bicycle ${this.name} with ID ${this.id} is moving at speed ${this.speed}`);
    }
}

const bicycle = new Bicycle(1, "Mountain Bike", 20, 5);
bicycle.showSpeed();
bicycle.speedUp(10);
bicycle.showSpeed();
bicycle.slowDown(5);
bicycle.showSpeed();