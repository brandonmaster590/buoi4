//Bài 1: Kiểm tra số dương/âm (Cơ bản - if-else)
let number = parseInt(prompt("Nhập một số nguyên: "));

if (number > 0) {
    console.log("Số dương");
} else if (number < 0) {
    console.log("Số âm");
} else {
    console.log("Số zero");
}