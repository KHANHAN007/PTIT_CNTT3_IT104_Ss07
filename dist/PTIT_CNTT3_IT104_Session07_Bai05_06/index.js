"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    id;
    userName;
    password;
    isLogin;
    role;
    constructor(id, userName, password, isLogin = false, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }
    logout() {
        if (this.isLogin) {
            console.log("Đăng xuất thành công");
            this.isLogin = false;
        }
    }
}
class userAcc extends Account {
    status;
    constructor(id, userName, password, isLogin, role, status) {
        super(id, userName, password, isLogin, role);
        this.status = status;
    }
    login() {
        if (this.status === "active") {
            console.log("Đăng nhập thành công");
            this.isLogin = true;
        }
        else if (this.status === "banned") {
            console.log("Tài khoản đã bị khoá");
        }
    }
}
class adminAcc extends Account {
    constructor(id, userName, password, isLogin, role) {
        super(id, userName, password, isLogin, role);
    }
    login() {
        console.log("Admin đăng nhập thành công");
        this.isLogin = true;
    }
    banUser(user) {
        if (user.status !== "banned") {
            user.status = "banned";
            console.log(`Người dùng với ID ${user.id} đã bị khoá`);
        }
        else {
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
//# sourceMappingURL=index.js.map