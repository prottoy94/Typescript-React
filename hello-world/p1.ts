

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