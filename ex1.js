let number = +prompt("Enter a number:");
let count = 0; 
for (let i = 1; i <= number; i++) {
    if (i < 0 || i === NaN) {
        break;
    }
    count += i;
}
alert(count);   
alert("Du lieu nhap vao khong hop le");