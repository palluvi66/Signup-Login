function Signup(userName) {
    let users = ["Alice", "Bob", "Charlie"];
    if (users.includes(userName)) {
        return "Username Already REsistered, Please Login";
    } else {
        users.push(userName);
        return "Signup successful,Please Login";
    }
}
