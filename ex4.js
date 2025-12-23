let a = prompt("mời bạn nhập chuổi ký tự");
let string = false;
for (let i = 0; i < a.length / 2; i++) {
    if(a[i] >= 0 && a[i] <= 9) {
        string = true;
        break;
    }
}
if(string) {
    alert("chuổi ký tự có chứa số");
}
else {
    alert("chuổi ký tự không chứa số");
}