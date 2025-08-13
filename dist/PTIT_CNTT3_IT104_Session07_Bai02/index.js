"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    id;
    name;
    speed;
    constructor(id, name, speed) {
        this.id = id;
        this.name = name;
        this.speed = speed;
    }
    slowDown(amount) {
        this.speed = Math.max(0, this.speed - amount);
    }
    speedUp(amount) {
        this.speed += amount;
    }
    showSpeed() {
        console.log(`Vehicle ${this.name} with ID ${this.id} is moving at speed ${this.speed}`);
    }
}
class Bicycle extends Vehicle {
    gear;
    constructor(id, name, speed, gear) {
        super(id, name, speed);
        this.gear = gear;
        this.gear = gear;
    }
    showSpeed() {
        console.log(`Bicycle ${this.name} with ID ${this.id} is moving at speed ${this.speed}`);
    }
}
const bicycle = new Bicycle(1, "Mountain Bike", 20, 5);
bicycle.showSpeed();
bicycle.speedUp(10);
bicycle.showSpeed();
bicycle.slowDown(5);
bicycle.showSpeed();
//# sourceMappingURL=index.js.map