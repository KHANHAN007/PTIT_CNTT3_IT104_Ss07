abstract class Account {
  constructor(
    public readonly id: number,
    public userName: string,
    public password: string,
    public isLogin: boolean = false,
    public role: string
  ) {}
  abstract login(): void;
  logout(): void {
    if (this.isLogin) {
      console.log("Đăng xuất thành công");
      this.isLogin = false;
    }
  }
}

class userAcc extends Account {
  constructor(
    id: number,
    userName: string,
    password: string,
    isLogin: boolean,
    role: string,
    public status: string
  ) {
    super(id, userName, password, isLogin, role);
  }

  login(): void {
    if (this.status === "active") {
      console.log("Đăng nhập thành công");
      this.isLogin = true;
    } else if (this.status === "banned") {
      console.log("Tài khoản đã bị khoá");
    }
  }
}

class adminAcc extends Account {
    constructor(
        id: number,
        userName: string,
        password: string,
        isLogin: boolean,
        role: string,
    ) {
        super(id, userName, password, isLogin, role);
    }
    login(): void {
        console.log("Admin đăng nhập thành công");
        this.isLogin = true;
    }
    banUser(user: userAcc): void {
        if (user.status !== "banned") {
            user.status = "banned";
            console.log(`Người dùng với ID ${user.id} đã bị khoá`);
        } else {
            console.log(`Người dùng với ID ${user.id} đã bị khoá trước đó`);
        }
    }
}
const user = new userAcc(1, "user1", "password123", false, "user", "banned");
const admin = new adminAcc(2, "admin1", "adminpass", false, "admin");

admin.login();
admin.banUser(user);
user.login();
user.logout();
