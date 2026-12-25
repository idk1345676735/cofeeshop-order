/** @jest-environment jsdom */

function createDOM() {
  document.body.innerHTML = `
    <div id="products"></div>
    <div id="categories"></div>

    <div id="loading"></div>
    <div id="error" class="hidden"></div>

    <button id="cartButton">
      Cart <span id="cartCount">0</span>
    </button>

    <div id="overlay" class="hidden"></div>

    <div id="cart" class="hidden">
      <button id="closeCart">Close</button>

      <div id="emptyCart"></div>
      <div id="cartItems"></div>

      <span id="cartTotal">0</span>

      <form id="orderForm">
        <input id="customerName">
        <input id="customerPhone">

        <button id="submitOrder" type="submit">
          Оформити замовлення
        </button>
      </form>

      <div id="orderMessage"></div>
    </div>

    <div id="toast" class="hidden"></div>
  `;
}

function mockApi() {
  global.fetch = jest.fn(async url => {
    if (url === '/api/products') {
      return {
        ok: true,
        json: async () => [
          {
            id: 1,
            category_id: 1,
            category_name: 'Кава',
            name: 'Cappuccino',
            description: 'Test coffee',
            price: 80,
            image: ''
          }
        ]
      };
    }

    if (url === '/api/categories') {
      return {
        ok: true,
        json: async () => [
          {
            id: 1,
            name: 'Кава'
          }
        ]
      };
    }

    return {
      ok: false,
      json: async () => ({})
    };
  });
}

async function loadApplication() {
  jest.resetModules();

  createDOM();
  mockApi();

  require('../public/app');

  // Даём завершиться асинхронному loadData()
  await new Promise(resolve => setTimeout(resolve, 0));
  await new Promise(resolve => setTimeout(resolve, 0));
}

describe('Frontend cart', () => {
  test('adds product to cart', async () => {
    await loadApplication();

    const addButton =
      document.querySelector('.add-button');

    expect(addButton).not.toBeNull();

    addButton.click();

    expect(
      document.getElementById('cartCount').textContent
    ).toBe('1');

    expect(
      document.getElementById('cartTotal').textContent
    ).toBe('80');

    expect(
      document.getElementById('cartItems').textContent
    ).toContain('Cappuccino');
  });

  test('removes product when quantity becomes zero', async () => {
    await loadApplication();

    document
      .querySelector('.add-button')
      .click();

    const minusButton =
      document.querySelector(
        '#cartItems .minus'
      );

    minusButton.click();

    expect(
      document.getElementById('cartCount').textContent
    ).toBe('0');

    expect(
      document.getElementById('cartTotal').textContent
    ).toBe('0');
  });

  test('shows error when trying to order with empty cart', async () => {
    await loadApplication();

    const form =
      document.getElementById('orderForm');

    form.dispatchEvent(
      new Event('submit', {
        bubbles: true,
        cancelable: true
      })
    );

    expect(
      document.getElementById('orderMessage').textContent
    ).toBe(
      'Додайте хоча б один товар до кошика.'
    );

    expect(
      document
        .getElementById('orderMessage')
        .classList
        .contains('error')
    ).toBe(true);
  });
});
