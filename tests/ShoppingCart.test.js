const ShoppingCart = require('../src/ShoppingCart');

describe('ShoppingCart', () => {
  let cart;

  beforeEach(() => {
    cart = new ShoppingCart();
  });

  describe('addItem', () => {
    test('should add item when valid item is given', () => {
      // Arrange
      const item = { name: 'Book', price: 50000 };
      // Act
      cart.addItem(item);
      // Assert
      expect(cart.items).toEqual([{ ...item, quantity: 1 }]);
    });

    test('should increase quantity when same item is added twice', () => {
      // Arrange
      const item = { name: 'Book', price: 50000 };
      // Act
      cart.addItem(item);
      cart.addItem(item);
      // Assert
      expect(cart.items[0].quantity).toBe(2);
    });

    test('should throw error when item has no name', () => {
      // Act
      const action = () => cart.addItem({ price: 1000 });
      // Assert
      expect(action).toThrow('Invalid item');
    });

    test('should throw error when price is negative', () => {
      // Act
      const action = () => cart.addItem({ name: 'X', price: -1 });
      // Assert
      expect(action).toThrow('Price cannot be negative');
    });

    test('should throw error when quantity is zero', () => {
      // Act
      const action = () => cart.addItem({ name: 'X', price: 1, quantity: 0 });
      // Assert
      expect(action).toThrow('Invalid quantity');
    });
  });

  describe('removeItem', () => {
    test('should remove item when existing name is given', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });
      // Act
      cart.removeItem('Book');
      // Assert
      expect(cart.items).toHaveLength(0);
    });

    test('should throw error when item does not exist', () => {
      // Act
      const action = () => cart.removeItem('Ghost');
      // Assert
      expect(action).toThrow('Item not found');
    });
  });

  describe('calculateSubtotal', () => {
    test('should return 0 when cart is empty', () => {
      // Act
      const result = cart.calculateSubtotal();
      // Assert
      expect(result).toBe(0);
    });

    test('should sum price times quantity when cart has several items', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000, quantity: 2 });
      cart.addItem({ name: 'Pen', price: 10000 });
      // Act
      const result = cart.calculateSubtotal();
      // Assert
      expect(result).toBe(110000);
    });
  });

  describe('calculateTotal', () => {
    test('should return subtotal when there is no discount and tax', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });
      // Act
      const result = cart.calculateTotal();
      // Assert
      expect(result).toBe(100000);
    });

    test('should reduce total when discount is given', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });
      // Act
      const result = cart.calculateTotal(0.1);
      // Assert
      expect(result).toBe(90000);
    });

    test('should apply discount before tax when both are given', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });
      // Act
      const result = cart.calculateTotal(0.1, 0.11);
      // Assert
      expect(result).toBe(99900);
    });

    test('should throw error when discount is out of range', () => {
      // Act
      const action = () => cart.calculateTotal(1.5);
      // Assert
      expect(action).toThrow('Invalid discount rate');
    });

    test('should throw error when tax is out of range', () => {
      // Act
      const action = () => cart.calculateTotal(0, -0.1);
      // Assert
      expect(action).toThrow('Invalid tax rate');
    });
  });

  describe('getItemCount', () => {
    test('should return 0 when cart is empty', () => {
      // Act
      const result = cart.getItemCount();
      // Assert
      expect(result).toBe(0);
    });

    test('should sum all quantities when cart has several items', () => {
      // Arrange
      cart.addItem({ name: 'A', price: 1, quantity: 3 });
      cart.addItem({ name: 'B', price: 1, quantity: 2 });
      // Act
      const result = cart.getItemCount();
      // Assert
      expect(result).toBe(5);
    });
  });

  describe('clear', () => {
    test('should empty the cart when clear is called', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });
      // Act
      cart.clear();
      // Assert
      expect(cart.items).toHaveLength(0);
    });
  });
});
