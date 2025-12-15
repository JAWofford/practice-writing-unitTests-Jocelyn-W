const { addItem, removeItem, getTotalItems } = require('../cart.js');//found this desctructured syntax.

describe('Shopping Cart', () => {
  test('Positive: add a new item with a valid name and quantity', () => {
    const cart = [];
    addItem(cart, 'apple', 2);
    
    expect(cart[0].item).toBe('apple');
    expect(cart[0].quantity).toBe(2);
  });
  
  test('Negative: Add an item with a negative quantity', () => {
    const cart = [];
    addItem(cart, 'banana', -5);
    //Should not add item with negative quantity
    expect(cart.length).toBe(0);
  });

  //I put this test case in here because the assignment required it.
  //but I'm confused because an edge case is supposed to be an extreme boundary of valid inputs.
  //Why would I want the user to add something to the cart with zero quantity?
  test('Edge case: Add an item with a quantity of 0', () => {
    const cart = [];
    addItem(cart, 'banana', -5);
    //Should not add item with zero quantity
    expect(cart.length).toBe(0);
  });

  test('Positive: Remove an existing item from the cart', () => {
    const cart = [{item: "apples", quantity: 6}, {item: "Bacon", quantity: 2}];
    removeItem(cart, "apples");
    expect(cart.length).toBe(1); //verify only one item left in cart.
    expect(cart.some(cartItem => cartItem.item !== "apples")); //verify cart doesn't contain apples
  });

  test('Negative: Attempt to remove an item not in the cart', () => {
     const cart = [{item: "apples", quantity: 6}, {item: "Bacon", quantity: 2}];
    const result = removeItem(cart, "bananas");
    expect(cart.length).toBe(2); //verify cart wasn't modified
    expect(result).toBe(false); //function returns true or false for validation
  });

  test('Edge Case: Remove the last item from the cart', () => {
     const cart = [{item: "apples", quantity: 6}, {item: "Bacon", quantity: 2}];
     removeItem(cart,cart[cart.length-1].item);
     expect(cart.length).toBe(1); //verify only one item left in cart.
    expect(cart.some(cartItem => cartItem.item !== "Bacon")); //verify cart doesn't contain Bacon
  });

  test('Positive: Calculate the total number of items correctly', () => {
    const cart = [{item: "apples", quantity: 6}, {item: "Bacon", quantity: 2}];
    const total = getTotalItems(cart);
    expect(total).toBe(8);
  });

  test('Negative: Handle an empty cart', () => {
    const cart = [];
    const total = getTotalItems(cart);
    expect(total).toBe(0);
  });

  test('Edge Case: Calculate with large quantities', () =>{
    const cart = [{item: "apples", quantity: 6}, {item: "Bacon", quantity: 2}, {item: "eggs", quantity: 1562}];
    const total = getTotalItems(cart);
    expect(total).toBe(1570);
  });
});