// khai báo các biến cần thiết
let bookName = "Lập trình FE với Javascript"; // Tên sách 
let authorName = "Nguyễn Văn A"; // Tên tác giả
let publish = 2020; // Năm xuất bản
let price = 150000; // Giá của 1 cuốn sách
let quantity = 100; // Số lượng sách mua

// Xây dựng các chức năng theo yêu cầu
//1. chuyển hoá dữ liệu 
// - Tên sách: Loại bỏ khoảng trắng đầu và cuối, chuyển về chữ in hoa
console.log("Tên sách sau khi cuẩn hoá:", bookName.trim().toUpperCase());

// - tên tác giả: chuyển thành chữ in hoa.
console.log("Tên tác giả sau khi chuẩn hoá:", authorName.toUpperCase());
 
// 2. Tạo mã định danh( book ID)
//- Mã sách được tạo tự động theo công thức: 3 ký tự đầu của tên sách + 3 ký tự đầu của tên tác giả
//  + năm xuất bản + một số ngẫu nhiên từ 1 đến 1000
//- Ví dụ: Tác giả: 'Nguyen Van A',năm xuất bản: 2020, số ngẫu nhiên: "456"-> Mã sách:"NGU2020-123"
console.log("3 ký tự đầu của tên tác giả:", authorName.toUpperCase().substring(0, 3));
console.log(" Năm xuất bản:", publish);
console.log("Số ngẫu nhiên từ 1 đến 1000:", Math.floor(Math.random() * 1000));

let bookID = `${authorName.toUpperCase().substring(0, 3)}${publish}-${Math.floor(Math.random() * 1000)}`;
console.log("Mã sách ngẫu nhiên là:", bookID);

//3.Tính toán số liệu
//- Tuổi của sách: tính xem sách đã được xuất bản bao nhiêu năm (giả sử năm hiện tại là 2026)
// lấy ra năm hiện tại
let year = new Date().getFullYear();
let month = new Date().getMonth() + 1;
let day = new Date().getDate();
let hours = new Date().getHours();
let minutes = new Date().getMinutes();
let second = new Date().getSeconds();
let miliseconds = new Date().getMilliseconds();

// Tuổi của sách
let bookAge = year - publish;
console.log("Tuổi của sách là:", bookAge);

//- Tổng tiền phải trả khi mua số lượng sách đã cho (giá sách * số lượng)
let totalPrice = price * quantity;
console.log("Tổng tiền phải trả khi mua số lượng sách đã cho là:", totalPrice);

// In ra phiếu nhập kho
    console.log(`		    --- PHIẾU NHẬP KHO ---

        Mã sách: ${bookID}

        Tên sách:  ${bookName.trim().toUpperCase()}

        Tác giả: ${authorName.toUpperCase()}

        Năm xuất bản: ${publish}

        Tuổi sách: ${bookAge} năm

        Tổng giá trị: ${totalPrice} VNĐ

        Ngăn kệ gợi ý: Kệ số ${Math.ceil(Math.random() * 10)} (Số ngẫu nhiên từ 1-10 tạo ra bằng Math Object)`
    );