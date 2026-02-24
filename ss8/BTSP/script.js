const squad = [
    ["Nguyen Van A", 10, "FW"],
    ["Tran Van B", 5, "MF"],
    ["Le Van C", 2, "DF"],
    ["Pham Van D", 12, "FW"],
    ["Hoang Van E", 0, "GK"],
    ["Dang Van F", 7, "MF"]
];

const showMenu = () => {
    console.log("\n--- QUẢN LÝ ĐỘI BÓNG ---");
    console.log("1. Xem danh sách");
    console.log("2. Tìm kiếm (Find)");
    console.log("3. Lọc vị trí (Filter)");
    console.log("4. Tổng bàn thắng (Reduce)");
    console.log("5. Kiểm tra hiệu suất (Some/Every)");
    console.log("0. Thoát");
};

const viewSquad = () => {
    console.log("\n--- DANH SÁCH CẦU THỦ ---");
    squad.forEach(player =>
        console.log(`${player[0]} (${player[2]}): ${player[1]} bàn thắng`)
    );
};

const findPlayer = () => {
    const name = prompt("Nhập tên cầu thủ cần tìm:");
    const player = squad.find(p => p[0].toLowerCase() === name.toLowerCase());
    if (player) {
        console.log(`Tìm thấy: ${player[0]} - ${player[2]} - ${player[1]} bàn`);
    } else {
        console.log("Không tìm thấy cầu thủ.");
    }
};

const filterPosition = () => {
    const pos = prompt("Nhập vị trí muốn lọc (FW/MF/DF/GK):").toUpperCase();
    const result = squad.filter(p => p[2] === pos);

    if (result.length === 0) {
        console.log("Không có cầu thủ ở vị trí này.");
        return;
    }

    console.log("=> KẾT QUẢ LỌC:");
    result.forEach(p =>
        console.log(`- ${p[0]} (${p[1]} bàn)`)
    );
};

const totalGoals = () => {
    const total = squad.reduce((sum, p) => sum + p[1], 0);
    console.log(`=> Tổng số bàn thắng toàn đội: ${total} bàn`);
};

const checkPerformance = () => {
    const hasZero = squad.some(p => p[1] === 0);
    const allScored = squad.every(p => p[1] > 0);

    if (hasZero) {
        console.log("Có cầu thủ chưa ghi bàn.");
    }
    if (allScored) {
        console.log("Tất cả cầu thủ đều đã ghi bàn.");
    }
};

let choice;

do {
    showMenu();
    choice = prompt("Bạn chọn:");

    switch (choice) {
        case "1":
            viewSquad();
            break;
        case "2":
            findPlayer();
            break;
        case "3":
            filterPosition();
            break;
        case "4":
            totalGoals();
            break;
        case "5":
            checkPerformance();
            break;
        case "0":
            console.log("Hẹn gặp lại!");
            break;
        default:
            console.log("Lựa chọn không hợp lệ.");
    }

} while (choice !== "0");