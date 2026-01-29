// cách khai báo biến trong JavaScript var( trước 2015 đến nay),let, const( từ 2015 đến nay)
// Các kiểu đặt tên biến trong JavaScript
// 1. camelCase (userName)
// 2. PascalCase (UserName)
// 3. snake_case (user_name)
var userName = "John";
console.log("Giá trị của userName:", userName);

// Tiêu chí khai báo lại (có)
var userName = "John";
console.log("Giá trị của userName sau khi khai báo lại:", userName);

// Tiêu chí gán lại giá trị (có)
userName = "John";
console.log("Giá trị của userName sau khi gán lại:", userName);

//Phạm vi của biến (global - Toàn cục)

// Cơ chế hoisting - có thể sử dụng biến trước khi khai báo
age = 10;
console.log("age:", age);// sử dụng

var age = 20;

// 2 Từ khoá let
let address = "Thanh Xuân, HÀ Nội";
console.log("Giá trị của address:", address);

// 2.1 Khai báo lại (không)
//let address = "ncnc";

// 2.2 Gán lại giá trị (có)
address = "Cầu Giấy, Hà Nội";
console.log("Giá trị của address sau khi gán lại:", address);

// 2.3 Phạm vi của biến (block)

// 2.4 Cơ chế hoisting (có - tuy nhiên được lưu trữ trong TDZ)
// console.log("email:", email);
// let email = "nva@gmail.com";

// 3 Từ khoá const
const gender ="Nam";

// 2.1. Khai báo lại (không)

// 3.2 Gán lại giá trị (không)

// 3.3 Phạm vi của biến (block)

// 3.4 Cơ chế hoisting (có - tự nhiên trong TDZ)

// Các kiểu dữ liệu trong JavaScript
// number, string, boolean, null, undefined, NaN ( Not a Number)

let firstNumber = 100;
let secondNumber = 30;

console.log(
    firstNumber + " + " + secondNumber + " = ",
    firstNumber + secondNumber,
);
console.log(
    firstNumber + " - " + secondNumber + " = ",
    firstNumber - secondNumber
);
console.log(
    firstNumber + " * " + secondNumber + " = ",
    firstNumber * secondNumber
);
console.log(
    firstNumber + " / " + secondNumber + " = ",
    firstNumber / secondNumber
);
console.log(
    firstNumber + " % " + secondNumber + " = ",
    firstNumber % secondNumber
);

// 2 kiểu dữ liệu chuỗi (string)
let positionName = 'Giám đốc';
let departmentName = "Phòng maketing";

// Output: Vị trí :  Giám đốc - Phòng ban: Phòng maketing
console.log("Vị trí : ", positionName, " - Phòng ban:", departmentName);

// lấy ra chiều dài của chuỗi
console.log("chiều dài của chuỗi Phòng maketing:", departmentName.length);

// Template string: kí tự ``
console.log(`Vị trí : ${positionName.trim()} - Phòng ban: ${departmentName.toLocaleLowerCase()}`);

// 3 kiểu dữ liệu boolean (true/ false)

// 4 kiểu dữ liệu null (được sử dụng khi 1 biến được khai báo nhưng chưa xác định được
// giá trị của biến đó là gì, nên gắn là null)

// 5 kiểu dữ liệu undefined (biến được khai báo nhưng chưa được gán giá trị)
let email;
console.log("Email:", email);

// 6 kiểu dữ liệu NaN ( Not a Number)
console.log("Result: ", 10 / "abc");

// Nhập dữ liệu ( lấy dữ liệu từ người dùng)
//let phoneNumber = prompt("Vui lòng nhập số điện thoại của bạn: ");

//console.log("phoneNumber: ", typeof phoneNumber);
//console.log("Xin chào các bạn: ", phoneNumber);
let isConfirm = confirm("Bạn muốn đăng xuất không?");

console.log("isConfirm:", isConfirm);

// Chuyển đổi dữ liệu thông minh
let thirdNumber = 20;
//console.log("Kiểu dữu liệu", String(thirdNumber);
console.log("Kiểu dữu liệu", thirdNumber.toString());

// Chuỗi đổi từ chuỗi sang số
let numberString = "1234";
console.log("Kết quả sau khi chuyển đổi: ", Number(numberString));
console.log("Kết quả sau khi chuyển đổi: ", parseInt(numberString));
console.log("Kết quả sau khi chuyển đổi: ", +numberString);

// Chuyển đổi một giá trị cụ thể thành kiểu boolean
console.log("Kết quả sau khi chuyển đổi", Boolean(1)); // true
console.log("Kết quả sau khi chuyển đổi", Boolean(0));  // false
console.log("Kết quả sau khi chuyển đổi", Boolean("")); // false
console.log("Kết quả sau khi chuyển đổi", Boolean(null)); // false
console.log("Kết quả sau khi chuyển đổi", Boolean(undefined)); // false
console.log("Kết quả sau khi chuyển đổi", Boolean(NaN)); // false
console.log("Kết quả sau khi chuyển đổi", Boolean(false)); //false

// Đối tượng Math
console.log("PI:", Math.PI);
console.log("Số random:", Math.random()); // 0->1
console.log("Làm tròn trên:", Math.ceil(2.1)); //3
console.log("Làm tròn dưới:", Math.floor(2.9)); // 2  
console.log("Làm tròn khi thập phân:", Math.round(2.1)); // 3