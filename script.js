let players = [];
let numberPlayer = -1;

while (numberPlayer <= 0) {
    numberPlayer = +prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?");
    if (numberPlayer <= 0) {
        alert("Số cầu thủ phải là số nguyên dương!");
    }
}
for (let i = 0; i < numberPlayer; i++) {

    // ===== Nhập mã cầu thủ (không trùng) =====
    let id;
    let isDuplicate;

    do {
        isDuplicate = false;
        id = prompt("Nhập mã cầu thủ:");

        for (let j = 0; j < players.length; j++) {
            let parts = players[j].split("-");
            if (parts[0] === id) {
                alert("Mã cầu thủ bị trùng!");
                isDuplicate = true;
                break;
            }
        }
    } while (isDuplicate || id === "");

    // ===== Nhập tên cầu thủ (không rỗng) =====
    let name = "";
    while (name === "") {
        name = prompt("Nhập tên cầu thủ:");
        if (name === "") {
            alert("Tên không được để trống!");
        }
    }

    // ===== Nhập vị trí =====
    let positionNumber;
    let position;

    do {
        positionNumber = +prompt(
            "Nhập vị trí:\n1. Thủ môn\n2. Hậu vệ\n3. Tiền vệ\n4. Tiền đạo"
        );
    } while (positionNumber < 1 || positionNumber > 4);

    if (positionNumber === 1) position = "Thủ môn";
    else if (positionNumber === 2) position = "Hậu vệ";
    else if (positionNumber === 3) position = "Tiền vệ";
    else position = "Tiền đạo";

    // ===== Ghép chuỗi và push =====
    let playerInfo = id + "-" + name + "-" + position;
    players.push(playerInfo);
}

