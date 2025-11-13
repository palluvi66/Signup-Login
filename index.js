function Signup(userName) {
    let users = ["Alice", "Bob", "Charlie"];
    if (users.includes(userName)) {
        return "Username Already REsistered, Please Login";
    } else {
        users.push(userName);
        return "Signup successful,Please Login";
    }
}

function Login(userName, Password) {
    let arr =["Alice", "Bob", "Charlie"];
    let passwords = "Emp@123";
    if (arr.includes(userName) && Password === passwords) {
        return "Login Successful";
       }else if (arr.includes(userName) && Password !== passwords) {
        return "Wrong Password"; 
    } else if( !arr.includes(userName)) {
        return "Username not found, Please Signup";
    }
}
