// Задача 2

// Опис: Є функція, яка приймає суму (число) та тип валюти.

// function convertCurrency({amount, currency}) {
//   console.log(`Converting ${amount} to ${currency}`);
// }

// Завдання:

// Типізуйте параметри функції дозволивши властивості currency лише одне із значень "USD", "EUR", "UAH".
// Типізуйте повернення функції.

type TCurrency = "USD" | "EUR" | "UAH";

interface IConvertCurrencyParams {
  amount: number;
  currency: TCurrency;
}

function convertCurrency({ amount, currency }: IConvertCurrencyParams): void {
  console.log(`Converting ${amount} to ${currency}`);
}

convertCurrency({ amount: 100, currency: "EUR" });
