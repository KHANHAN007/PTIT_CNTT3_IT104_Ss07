"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    accountNumber;
    balance;
    history;
    status;
    constructor(accountNumber, balance, history, status) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = history;
        this.status = status;
    }
    deposit(amount) {
        if (amount <= 0) {
            console.log("Số tiền gửi vào phải lớn hơn 0");
        }
        this.balance += amount;
        this.history.push(`+${amount} | So dư hiện tại: ${this.balance}`);
        console.log(`Đã gửi ${amount} vào tài khoản. Số dư hiện tại: ${this.balance}`);
    }
    withdraw(amount) {
        if (amount <= 0) {
            console.log("Số tiền rút ra phải lớn hơn 0");
            return;
        }
        if (amount > this.balance) {
            console.log("Số dư không đủ để rút số tiền này");
            return;
        }
        this.balance -= amount;
        this.history.push(`-${amount} | Số dư hiện tại: ${this.balance}`);
        console.log(`Đã rút ${amount} khỏi tài khoản. Số dư hiện tại: ${this.balance}`);
    }
    showHistory() {
        console.log("Lịch sử giao dịch:");
        this.history.forEach((entry) => console.log(entry));
    }
}
class SavingAccount extends Account {
    interestRate;
    constructor(accountNumber, balance, history, status, interestRate) {
        super(accountNumber, balance, history, status);
        this.interestRate = interestRate;
    }
    withdraw(amount) {
        if (amount <= 0) {
            console.log("Số tiền rút ra phải lớn hơn 0");
            return;
        }
        if (amount > this.balance) {
            console.log("Số dư không đủ để rút số tiền này");
            return;
        }
        this.balance -= amount;
        this.history.push(`-${amount} | Số dư hiện tại: ${this.balance}`);
        console.log(`Đã rút ${amount} khỏi tài khoản tiết kiệm. Số dư hiện tại: ${this.balance}`);
    }
}
class CheckingAccount extends Account {
    overdraftLimit;
    constructor(accountNumber, balance, history, status, overdraftLimit) {
        super(accountNumber, balance, history, status);
        this.overdraftLimit = overdraftLimit;
    }
    withdraw(amount) {
        if (amount <= 0) {
            console.log("Số tiền rút ra phải lớn hơn 0");
            return;
        }
        if (amount > this.balance + this.overdraftLimit) {
            console.log("Số dư không đủ để rút số tiền này, kể cả hạn mức thấu chi");
            return;
        }
        this.balance -= amount;
        this.history.push(`-${amount} | Số dư hiện tại: ${this.balance}`);
        console.log(`Đã rút ${amount} khỏi tài khoản thanh toán. Số dư hiện tại: ${this.balance}`);
    }
}
const mySavingAcc = new SavingAccount("ACC1001", 5000, [], "active", 0.03);
const myCheckingAcc = new CheckingAccount("CHK2002", 2000, [], "active", 1000);
mySavingAcc.deposit(2000);
mySavingAcc.withdraw(3000);
mySavingAcc.withdraw(5000);
mySavingAcc.showHistory();
myCheckingAcc.deposit(500);
myCheckingAcc.withdraw(2200);
myCheckingAcc.withdraw(500);
myCheckingAcc.withdraw(1000);
myCheckingAcc.showHistory();
//# sourceMappingURL=index.js.map