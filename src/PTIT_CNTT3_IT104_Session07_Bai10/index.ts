class MenuItem {
    constructor(
        public id: number,
        public name: string,
        public price: number
    ) {}
}

class Table {
    constructor(
        public id: number,
        public capacity: number,
        public available: boolean = true
    ) {}
}

class Reservation {
    constructor(
        public id: number,
        public customerName: string,
        public tableId: number
    ) {}
}

class Order {
    constructor(
        public id: number,
        public tableId: number,
        public items: MenuItem[]
    ) {}

    getTotal(): number {
        return this.items.reduce((total, item) => total + item.price, 0);
    }
}

class Restaurant {
    public menu: MenuItem[] = [];
    public tables: Table[] = [];
    public reservations: Reservation[] = [];
    public orders: Order[] = [];

    addMenuItem(item: MenuItem): void {
        this.menu.push(item);
    }

    addTable(table: Table): void {
        this.tables.push(table);
    }

    makeReservation(customerName: string, tableId: number): void {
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

    placeOrder(tableId: number, items: MenuItem[]): void {
        const table = this.tables.find(t => t.id === tableId);
        if (!table || table.available) {
            console.log(`Bàn ${tableId} chưa được đặt hoặc không tồn tại.`);
            return;
        }
        const orderId = this.orders.length + 1;
        this.orders.push(new Order(orderId, tableId, items));
        console.log(`Đã đặt món cho bàn ${tableId}.`);
    }

    generateBill(tableId: number): void {
        const ordersForTable = this.orders.filter(order => order.tableId === tableId);
        if (ordersForTable.length === 0) {
            console.log(`Không có đơn hàng nào cho bàn ${tableId}.`);
            return;
        }
        const totalBill = ordersForTable.reduce((sum, order) => sum + order.getTotal(), 0);
        console.log(`Tổng tiền cho bàn ${tableId}: ${totalBill} VND`);
        const table = this.tables.find(t => t.id === tableId);
        if (table) table.available = true;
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
restaurant.placeOrder(1, [restaurant.menu[0], restaurant.menu[2]].filter((item): item is MenuItem => item !== undefined));
restaurant.placeOrder(1, [restaurant.menu[1]].filter((item): item is MenuItem => item !== undefined));
restaurant.generateBill(1);
