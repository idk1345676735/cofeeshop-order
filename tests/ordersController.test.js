jest.mock('../database/database', () => ({
  prepare: jest.fn(),
  transaction: jest.fn()
}));

const db = require('../database/database');
const { createOrder } = require('../controllers/ordersController');

function createResponse() {
  const res = {};

  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);

  return res;
}

describe('Order creation', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('returns error when customer data is missing', () => {
    const req = {
      body: {
        customer_name: '',
        customer_phone: '',
        items: []
      }
    };

    const res = createResponse();

    createOrder(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Customer name and phone are required'
    });
  });

  test('creates order with valid data', () => {
    const product = {
      id: 1,
      name: 'Cappuccino',
      price: 80
    };

    const insertItemRun = jest.fn();

    db.prepare.mockImplementation(query => {
      if (query.includes('FROM products')) {
        return {
          get: jest.fn().mockReturnValue(product)
        };
      }

      if (query.includes('INSERT INTO orders')) {
        return {
          run: jest.fn().mockReturnValue({
            lastInsertRowid: 10
          })
        };
      }

      if (query.includes('INSERT INTO order_items')) {
        return {
          run: insertItemRun
        };
      }
    });

    db.transaction.mockImplementation(callback => {
      return () => callback();
    });

    const req = {
      body: {
        customer_name: 'Test User',
        customer_phone: '123456789',
        items: [
          {
            product_id: 1,
            quantity: 2
          }
        ]
      }
    };

    const res = createResponse();

    createOrder(req, res);

    expect(res.status).toHaveBeenCalledWith(201);

    expect(res.json).toHaveBeenCalledWith({
      message: 'Order created successfully',
      order_id: 10,
      total_price: 160
    });

    expect(insertItemRun).toHaveBeenCalled();
  });
});
