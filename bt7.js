// Bài 7: Quyết định thời tiết (Sử dụng Ternary Lồng Nhau)

// 1. Nhập nhiệt độ và tình trạng mưa
let temperature = parseFloat(prompt("Nhập nhiệt độ (độ C):"));
// prompt() trả về chuỗi. Chuyển đổi chuỗi thành boolean (true/false)
let isRainingInput = prompt("Có mưa không? (Nhập 'true' hoặc 'false')").toLowerCase();
let isRaining = (isRainingInput === 'true'); // Chuyển đổi thành giá trị boolean

let activity;

// 2. Kiểm tra dữ liệu hợp lệ
if (isNaN(temperature)) {
    activity = "Lỗi: Dữ liệu nhiệt độ không hợp lệ.";
} else {

    activity = isRaining 
               ? "Ở nhà ☔ (Vì trời mưa)" 
               : (temperature > 25 
                  ? "Đi chơi (Trời ấm và không mưa)" 
                  : "Xem phim (Trời mát và không mưa)");
}

// 4. In kết quả ra console
console.log(`Nhiệt độ: ${temperature}°C`)
console.log(`Tình trạng mưa: ${isRaining ? 'Có' : 'Không'}`)
console.log(`Hoạt động đề xuất: ${activity}`)