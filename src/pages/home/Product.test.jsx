import { it, expect, describe, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
// this is a fake version of axios because of vi.mock()
import axios from 'axios';
import { Product } from './Product';

// mocks the entire axios package
// in testing, if importing from axios, we will get a fake version of axios
vi.mock('axios');

// to do integration testing using vitest, you need to install this firts
// npm install --save-dev @testing-library/react@16.3.0 @testing-library/jest-dom@6.6.3 @testing-library/user-event@14.6.1 jsdom@26.1.0
// then you make a new config.js, and setupTests.js

describe('Product component', () => {

  let product;

  // vi.fn() is a fake function or mock
  let loadCart;

  let user;

  // beforeEach is a test hook
  // recreates/refreshes each value of the variables before each tests
  beforeEach(() => {
    product = {
      id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      image: "images/products/athletic-cotton-socks-6-pairs.jpg",
      name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
      rating: {
        stars: 4.5,
        count: 87
      },
      priceCents: 1090,
      keywords: ["socks", "sports", "apparel"]
    };

    loadCart = vi.fn();

    user = userEvent.setup();
  });

  it('displays the product correctly', () => {

    // render() creates a fake webpage
    render(<Product product={product} loadCart={loadCart} />);

    // screen checks the fake webpage
    expect(
      screen.getByText('Black and Gray Athletic Cotton Socks - 6 Pairs')
    ).toBeInTheDocument();

    expect(
      screen.getByText('$10.90')
    ).toBeInTheDocument();

    // getByTestId is used for checking for an image
    expect(
      screen.getByTestId('product-image')
    ).toHaveAttribute('src', 'images/products/athletic-cotton-socks-6-pairs.jpg');

    expect(
      screen.getByTestId('product-rating-stars-image')
    ).toHaveAttribute('src', 'images/ratings/rating-45.png');

    expect(
      screen.getByText('87')
    ).toBeInTheDocument();
  });

  it('adds a product to the cart', async () => {

    // render() creates a fake webpage
    render(<Product product={product} loadCart={loadCart} />);

    const addToCartButton = screen.getByTestId('add-to-cart-button');
    await user.click(addToCartButton);

    // used toHaveBeenCalledWith because the function has parameters when called
    expect(axios.post).toHaveBeenCalledWith(
      '/api/cart-items',
      {
        productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
        quantity: 1
      }
    );

    //used toHaveBeenCalled because the functions has no parameters when called
    expect(loadCart).toHaveBeenCalled();
  });

  it('selects a quantity from the selector', async () => {

    render(<Product product={product} loadCart={loadCart} />);

    const quantitySelector = screen.getByTestId('product-quantity-selector');

    expect(quantitySelector).toHaveValue('1');

    
    await user.selectOptions(quantitySelector, '3')
    expect(quantitySelector).toHaveValue('3');

    const addToCartButton = screen.getByTestId('add-to-cart-button');
    await user.click(addToCartButton);

    expect(axios.post).toHaveBeenCalledWith(
      '/api/cart-items',
      {
        productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
        quantity: 3
      }
    );

    expect(loadCart).toHaveBeenCalled();
  })
});