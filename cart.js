/*
I will preface this by saying I wanted to create a shopping cart
class and add these functions as methods!  But since the instructions
say to pass the cart in as an argument I will leave these as stand alone
functions.  I will as a result have my shopping cart be an array of objects 
instead of one object.  I think this will work because for this assignment I 
only have two fields.
*/

//adds an item to the cart
function addItem(cart, item, quantity){
    if(item !=="" && quantity > 0){
    cart.push({item,quantity});
    }
};

//removes an item from the cart
function removeItem(cart, item){
    const index = cart.findIndex(cartItem => cartItem.item === item);
    if (index !== -1) {
    cart.splice(index, 1);
    return true;
  } return false; //I was going to just return a console.log here like "item not found".  But what will that do in testing right?
    
};

//returns the total number of items in the cart.
function getTotalItems(cart){
    return cart.reduce((total, item) => total + item.quantity, 0);
};

module.exports = {addItem, removeItem, getTotalItems};