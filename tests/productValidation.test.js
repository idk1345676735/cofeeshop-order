const validateProduct = require('../middleware/productValidation');

function createResponse() {
  const res = {};

  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);

  return res;
}

describe('Product validation', () => {
  test('allows valid product data', () => {
    const req = {
      body: {
        category_id: 1,
        name: 'Cappuccino',
        price: 80
      }
    };

    const res = createResponse();
    const next = jest.fn();

    validateProduct(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
  });

  test('returns error when product name is empty', () => {
    const req = {
      body: {
        category_id: 1,
        name: '',
        price: 80
      }
    };

    const res = createResponse();
    const next = jest.fn();

    validateProduct(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Product name is required'
    });

    expect(next).not.toHaveBeenCalled();
  });

  test('returns error when price is invalid', () => {
    const req = {
      body: {
        category_id: 1,
        name: 'Cappuccino',
        price: -10
      }
    };

    const res = createResponse();
    const next = jest.fn();

    validateProduct(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Price must be greater than 0'
    });

    expect(next).not.toHaveBeenCalled();
  });
});
