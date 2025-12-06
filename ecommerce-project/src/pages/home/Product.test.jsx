import { it, expect, describe, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
// render allow us to render the component on a fake web screen, and screen allow us to check what was rendered
import userEvent from "@testing-library/user-event";
// userEvent allow us to simulate an event like button click or typing
import axios from "axios";
import { Product } from "./Product";

vi.mock("axios");
// this line allow us to mock the axios library, so that when we call axios in our test, it won't make real call only fake call

describe("Product component", () => {
  let product;
  let loadCart;

  // beforeEach runs a function before each test in describe block run
  beforeEach(() => {
    product = {
      id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      image: "images/products/athletic-cotton-socks-6-pairs.jpg",
      name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
      rating: {
        stars: 4.5,
        count: 87,
      },
      priceCents: 1090,
      keywords: ["socks", "sports", "apparel"],
    };

    loadCart = vi.fn(); // vi.fn() create a mock function that didn't do anything but can be call and track that call
  });

  it("displays the product details correctly", () => {
    render(<Product product={product} loadCart={loadCart} />);

    expect(
      screen.getByText("Black and Gray Athletic Cotton Socks - 6 Pairs")
    ).toBeInTheDocument(); //  was added by this @testing-library/jest-dom package

    expect(screen.getByText("$10.90")).toBeInTheDocument(); // it's function is to check whether the attribute selected is in the the rendered webpage

    // this code line was used to check whether the icomponent that was chosen by the id has the corresponding attribute with the correct value, for this to work you need to put the data-testid on the component you want to test
    expect(screen.getByTestId("product-image")).toHaveAttribute(
      "src", // attribute
      "images/products/athletic-cotton-socks-6-pairs.jpg" // value
    );

    expect(screen.getByTestId("product-rating-stars-image")).toHaveAttribute(
      "src",
      "images/ratings/rating-45.png"
    );

    expect(screen.getByText("87")).toBeInTheDocument();
  });

  it("adds a product to the cart", async () => {
    render(<Product product={product} loadCart={loadCart} />);

    const user = userEvent.setup();
    const addToCartButton = screen.getByTestId("add-to-cart-button");
    await user.click(addToCartButton);

    // toHaveBeenCalledWith is used to check wheteher a function was called with the correct argument
    expect(axios.post).toHaveBeenCalledWith("/api/cart-items", {
      productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      quantity: 1,
    });
    // toHaveBeenCalled is used to check whether a function is called
    expect(loadCart).toHaveBeenCalled();
  });
});
