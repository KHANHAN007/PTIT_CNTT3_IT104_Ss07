"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class MenuItem {
    id;
    name;
    price;
    constructor(id, name, price) {
        this.id = id;
        this.name = name;
        this.price = price;
    }
}
class Table {
    id;
    capacity;
    available;
    constructor(id, capacity, available = true) {
        this.id = id;
        this.capacity = capacity;
        this.available = available;
    }
}
class Reservation {
    id;
    customerName;
    tableId;
    constructor(id, customerName, tableId) {
        this.id = id;
        this.customerName = customerName;
        this.tableId = tableId;
    }
}
class Order {
    id;
    tableId;
    items;
    constructor(id, tableId, items) {
        this.id = id;
        this.tableId = tableId;
        this.items = items;
    }
    getTotal() {
        return this.items.reduce((total, item) => total + item.price, 0);
    }
}
class Restaurant {
    menu = [];
    tables = [];
    reservations = [];
    orders = [];
    addMenuItem(item) {
        this.menu.push(item);
    }
    addTable(table) {
        this.tables.push(table);
    }
    makeReservation(customerName, tableId) {
        const table = this.tables.find(t => t.id === tableId);
        if (!table) {
            console.log(`Bàn ${tableId} không tồn tại.`);
            return;
        }
        if (!table.available) {
            console.log(`Bàn ${tableId} đã được đặt.`);
            return;
        }
        table.available = false;
        const reservationId = this.reservations.length + 1;
        this.reservations.push(new Reservation(reservationId, customerName, tableId));
        console.log(`Đã đặt bàn ${tableId} cho khách hàng ${customerName}.`);
    }
    placeOrder(tableId, items) {
        const table = this.tables.find(t => t.id === tableId);
        if (!table || table.available) {
            console.log(`Bàn ${tableId} chưa được đặt hoặc không tồn tại.`);
            return;
        }
        const orderId = this.orders.length + 1;
        this.orders.push(new Order(orderId, tableId, items));
        console.log(`Đã đặt món cho bàn ${tableId}.`);
    }
    generateBill(tableId) {
        const ordersForTable = this.orders.filter(order => order.tableId === tableId);
        if (ordersForTable.length === 0) {
            console.log(`Không có đơn hàng nào cho bàn ${tableId}.`);
            return;
        }
        const totalBill = ordersForTable.reduce((sum, order) => sum + order.getTotal(), 0);
        console.log(`Tổng tiền cho bàn ${tableId}: ${totalBill} VND`);
        const table = this.tables.find(t => t.id === tableId);
        if (table)
            table.available = true;
        this.orders = this.orders.filter(order => order.tableId !== tableId);
    }
}
const restaurant = new Restaurant();
restaurant.addMenuItem(new MenuItem(1, "Phở bò", 50000));
restaurant.addMenuItem(new MenuItem(2, "Bún chả", 45000));
restaurant.addMenuItem(new MenuItem(3, "Cà phê sữa", 30000));
restaurant.addTable(new Table(1, 4));
restaurant.addTable(new Table(2, 2));
restaurant.makeReservation("Nguyễn Văn A", 1);
restaurant.placeOrder(1, [restaurant.menu[0], restaurant.menu[2]].filter((item) => item !== undefined));
restaurant.placeOrder(1, [restaurant.menu[1]].filter((item) => item !== undefined));
restaurant.generateBill(1);
//# sourceMappingURL=index.js.map