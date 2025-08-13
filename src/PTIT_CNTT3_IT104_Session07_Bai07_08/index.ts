class Account {
  constructor(
    public accountNumber: string,
    protected balance: number,
    protected history: string[],
    protected status: string
  ) {}
  deposit(amount: number): void {
    if (amount <= 0) {
      console.log("Số tiền gửi vào phải lớn hơn 0");
    }
    this.balance += amount;
    this.history.push(`+${amount} | So dư hiện tại: ${this.balance}`);
    console.log(
      `Đã gửi ${amount} vào tài khoản. Số dư hiện tại: ${this.balance}`
    );
  }

  withdraw(amount: number): void {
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
    console.log(
      `Đã rút ${amount} khỏi tài khoản. Số dư hiện tại: ${this.balance}`
    );
  }
  showHistory(): void {
    console.log("Lịch sử giao dịch:");
    this.history.forEach((entry) => console.log(entry));
  }
}

class SavingAccount extends Account {
  constructor(
    accountNumber: string,
    balance: number,
    history: string[],
    status: string,
    private interestRate: number
  ) {
    super(accountNumber, balance, history, status);
  }
  withdraw(amount: number): void {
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
    console.log(
      `Đã rút ${amount} khỏi tài khoản tiết kiệm. Số dư hiện tại: ${this.balance}`
    );
  }
}
class CheckingAccount extends Account {
  constructor(
    accountNumber: string,
    balance: number,
    history: string[],
    status: string,
    private overdraftLimit: number
  ) {
    super(accountNumber, balance, history, status);
  }
  withdraw(amount: number): void {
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
    console.log(
      `Đã rút ${amount} khỏi tài khoản thanh toán. Số dư hiện tại: ${this.balance}`
    );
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