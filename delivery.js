// delivery.js - calculates delivery Fee
// Rules: for members || for orders from 50₾ delivery is free
// Regular delivery costs 3₾ + 0.5₾ per kilometer.

// data
const orderTotal = 65;
const distanceKm = 10;
const isMember = false;

// calculation
const regularFee = 3 + 0.5 * distanceKm;
let deliveryFee;
let deliveryText;

// decision
if (isMember || orderTotal >= 50) {
    deliveryFee = 0
} else deliveryFee = regularFee

if (deliveryFee === 0) {
    deliveryText = "Free Delivery"
} else {deliveryText = regularFee + "₾"}

let memberStatus = isMember ? "You are a member" : "You aren't a member"
// result
console.log (`Member Status: ${memberStatus}, Your order total is: ${orderTotal}₾, Distance from store is: ${distanceKm}km, Your delivery fee is: ${deliveryText}`)
