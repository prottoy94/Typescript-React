/*
  Problem 1: Product price
  (type aliases, literal types, optional properties)

  Create a type `Product` with:
    - id:       a number that can't be changed
    - name:     string
    - price:    number
    - size:     only "S", "M" or "L"
    - discount: a percentage, optional

  Write a function finalPrice(product) that returns the price after the
  discount. If there's no discount, return the full price.

  Test it with:
    - a T-shirt (price 500, 10% discount)
    - a cap (price 200, no discount)

  Expected output:
    450
    200
*/

type Size = "S" | "M" | "L";

type Product = {
  readonly id: number;
  name: string;
  price: number;
  size: Size;
  discount?: number;
};

function finalPrice(product: Product): number {
  const discount = product.discount ?? 0;
  return product.price - (product.price * discount) / 100;
}

const shirt: Product = { id: 1, name: "T-Shirt", price: 500, size: "M", discount: 10 };
const cap: Product = { id: 2, name: "Cap", price: 200, size: "S" };

console.log(finalPrice(shirt));
console.log(finalPrice(cap));
