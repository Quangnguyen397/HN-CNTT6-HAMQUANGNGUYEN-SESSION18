let stringNumber = +prompt("Enter a number:");
let flag = true;
if(isNaN(+stringNumber)) {
    alert("Ban vua nhap khong phai la so, vui long nhap lai");
}    
else {
   stringNumber=stringNumber.toString();
    for (let i = 1; i < stringNumber.length/2; i++) {
     if(stringNumber.CharAt(i)!==stringNumber.CharAt(stringNumber.length-i-1)) {
        flag=false;
        break;
     }  
    }
    if(flag) {
        alert("So vua nhap la so doi xung");
    }
    else {
        alert("So vua nhap khong phai la so doi xung");
    }
}