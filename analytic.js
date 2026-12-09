const products = require("./products");
const {
    getLowStockItems,
    calculateTotalValue,
    filterByCategory
} = require("./analytics");

console.log("=== KIGALI MINI-MARKET INVENTORY ===");
products.forEach(function (item) {
    console.log(`[${item.id}] ${item.name} (${item.category}) - ${item.priceRWF} RWF | Stock: ${item.stock}`);
});

console.log("\n=== LOW STOCK ALERTS (Under 5 units) ===");
const lowStock = getLowStockItems(products);
lowStock.forEach(function (item) {
    console.log(`WARNING: ${item.name} only has ${item.stock} left!`);
});

const totalValue = calculateTotalValue(products);
console.log(`\nTotal Inventory Value: ${totalValue} RWF`);

console.log("\n=== DAIRY CATEGORY ===");
const dairyItems = filterByCategory(products, "Dairy");
dairyItems.forEach(function (item) {
    console.log(`- ${item.name}: ${item.priceRWF} RWF (${item.stock} in stock)`);
});
