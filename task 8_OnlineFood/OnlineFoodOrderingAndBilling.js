const foodMenu = [
    { itemId: 101, itemName: "Paneer Tikka", price: 240, isAvailable: true },
    { itemId: 102, itemName: "Veg Biryani", price: 180, isAvailable: true },
    { itemId: 103, itemName: "Masala Dosa", price: 120, isAvailable: true },
    { itemId: 104, itemName: "Butter Naan", price: 60, isAvailable: false },
    { itemId: 105, itemName: "Butter Chicken", price: 320, isAvailable: true }
];


const restaurantTaxRate = 0.05;               
const restaurantName = "Spice Garden";        
const isRestaurantOpen = true;                
let couponCode = null;                        
let deliveryInstructions;                     
const sampleItemObject = foodMenu[0];         
const sampleMenuArray = foodMenu;             

const logs = [];
function logData(label, data) {
    console.log(label, data);
const formatted = typeof data === "object" ? JSON.stringify(data, null, 2) : data;
    logs.push(`${label}\n${formatted}\n`);
}


const searchedItem = foodMenu.find(item => item.itemId === 102);
logData("Task 5 - Found Item (ID 102) using find():", searchedItem);

    
const availableFoodNames = foodMenu
    .filter(item => item.isAvailable)
    .map(item => item.itemName);
logData("Task 6 - Available Food Item Names using map():", availableFoodNames);

    
const budgetItems = foodMenu.filter(item => item.price < 200);
logData("Task 7 - Food Items Below ₹200 using filter():", budgetItems);

    
const availableItemDetails = [];
foodMenu.forEach(item => {
    if (item.isAvailable) {
    const line = `${item.itemName} - ₹${item.price}`;
    availableItemDetails.push(line);
    console.log("Task 8 - Available Item:", line);
    }
});
logs.push(`Task 8 - Name and Price of Available Items using forEach():\n${availableItemDetails.join("\n")}\n`);

    
const totalMenuValue = foodMenu.reduce((sum, item) => sum + item.price, 0);
logData("Task 9 - Total Value of All Menu Items using reduce():", `₹${totalMenuValue}`);


document.getElementById("output").textContent = logs.join("\n");

function runOrderingSystem() {
      
const customerName = prompt("Enter customer's name:", "Rahul") || "Guest";
const selectedItemId = Number(prompt(
    "Enter Food Item ID to order:\n101: Paneer Tikka (₹240)\n102: Veg Biryani (₹180)\n103: Masala Dosa (₹120)\n105: Butter Chicken (₹320)",
    "101"
    ));
const quantity = Number(prompt("Enter quantity ordered:", "3")) || 1;

      
const isRegisteredMember = confirm("Are you a registered member of the restaurant?");


const orderedItem = foodMenu.find(item => item.itemId === selectedItemId && item.isAvailable) || foodMenu[0];
 

let totalAmount = 0;
    totalAmount += orderedItem.price * quantity;


const qualifiesForMemberDiscount = isRegisteredMember && totalAmount >= 500;
const qualifiesForGeneralDiscount = !isRegisteredMember && totalAmount >= 500;

    
const discountRate = qualifiesForMemberDiscount
    ? 0.15
    : qualifiesForGeneralDiscount
        ? 0.05
        : 0;

const discountAmount = totalAmount * discountRate;
let finalPayableAmount = totalAmount;
    finalPayableAmount -= discountAmount;

    
const summary =
    `--- Final Billing Summary (${restaurantName}) ---\n` +
    `Customer Name: ${customerName}\n` +
    `Registered Member: ${isRegisteredMember ? "Yes" : "No"}\n` +
    `Selected Food Item: ${orderedItem.itemName} (₹${orderedItem.price})\n` +
    `Quantity: ${quantity}\n` +
    `Total Amount: ₹${totalAmount.toFixed(2)}\n` +
    `Discount Received (${discountRate * 100}%): ₹${discountAmount.toFixed(2)}\n` +
    `Final Payable Amount: ₹${finalPayableAmount.toFixed(2)}`;

alert(summary);
console.log(summary);
}

    
window.onload = runOrderingSystem;