let inventory = [];

function addProduct(product) {
  const existing = inventory.find(p => p.name.toLowerCase() === product.name.toLowerCase());
  if (existing) {
    existing.quantity += product.quantity;
    console.log(`${product.name} quantity updated`);
  } else {
    inventory.push(product);
    console.log(`${product.name} added`);
  }
}

// Usage
addProduct({name: "Laptop", quantity: 5, price: 999});
