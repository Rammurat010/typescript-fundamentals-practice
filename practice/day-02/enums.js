"use strict";
var enumsData;
(function (enumsData) {
    enumsData["name"] = "rammurat";
    enumsData["sirname"] = "yadav";
    enumsData[enumsData["age"] = 34] = "age";
})(enumsData || (enumsData = {}));
let dataNmae = enumsData.name;
console.log(dataNmae);
var UserRole;
(function (UserRole) {
    UserRole["Admin"] = "ADMIN";
    UserRole["User"] = "USER";
    UserRole["Guest"] = "GUEST";
})(UserRole || (UserRole = {}));
let role = UserRole.Admin;
console.log(role);
