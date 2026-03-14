// Задача 4

// Опис: Є масив, який містить розміри екрана у пікселях.

// const dimensions = [1920, 1080];

// Завдання:

// Додайте до змінної dimensions явну типізацію.
// Переконайтеся, що TypeScript не дозволяє додавати до масиву значення інших типів (наприклад, рядки).

const dimensions: number[] = [1920, 1080];
dimensions.push(720);
console.log(dimensions);
// dimensions.push('1366')
