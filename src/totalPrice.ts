function totalPrice(price: number, discount: number) {
    return price - (price * discount) / 100
}
console.log(totalPrice(100, 0.01))