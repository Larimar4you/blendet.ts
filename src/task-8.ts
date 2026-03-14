// Задача 8

// enum Role {
//   Admin,
//   User,
//   Guest
// }

// Завдання:

// 1. Створіть функцію getPermissions, яка приймає параметр role типу Role.

// 2. Функція має повертати масив рядків, які описують права доступу для кожної ролі:

// Admin має права: "create", "read", "update", "delete"
// User має права: "read", "update"
// Guest має лише право: "read"
// 3. Типізуйте параметр і тип повернення функції getPermissions.

// 4. Перевірте, що TypeScript не дозволяє передати в getPermissions значення, якого немає в Role.

enum Role {
  Admin,
  User,
  Guest,
}

enum Permission {
  create = "create",
  read = "read",
  update = "update",
  delete = "delete",
}

function getPermissions(role: Role): string[] {
  switch (role) {
    case Role.Admin:
      return [
        Permission.create,
        Permission.read,
        Permission.update,
        Permission.delete,
      ];
    case Role.User:
      return [Permission.read, Permission.update];
    case Role.Guest:
      return [Permission.read];
    default:
      return [];
  }
}

console.log(getPermissions(Role.Admin)); // ["create", "read", "update", "delete"]
console.log(getPermissions(Role.User)); // ["read", "update"]
console.log(getPermissions(Role.Guest)); // ["read"]
