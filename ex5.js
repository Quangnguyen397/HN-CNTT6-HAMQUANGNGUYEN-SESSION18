
let a = parseInt(prompt("Nhập số a:"));
let b = parseInt(prompt("Nhập số mũ b:"));
let ketQua = 1;
for (let i = 0; i < b; i++) {
  ketQua *= a;
}
if (b < 0) {
  ketQua = 1 / ketQua;
}
alert("Kết quả " + a + "^" + b + " = " + ketQua);
