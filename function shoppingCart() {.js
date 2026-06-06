function shoppingCart() {
    let count = 0; // Private variable

    return {
        addItem: function() {
            count++;
            console.log("Item added. Cart Count:", count);
        },

        removeItem: function() {
            if (count > 0) {
                count--;
            }
            console.log("Item removed. Cart Count:", count);
        },

        displayCount: function() {
            console.log("Current Cart Count:", count);
        }
    };
}

const cart = shoppingCart();

cart.addItem();
cart.addItem();
cart.addItem();
cart.removeItem();
cart.displayCount();