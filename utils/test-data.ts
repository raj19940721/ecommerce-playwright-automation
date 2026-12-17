export const testUsers = {
  standardUser: {
    username: "standard_user",
    password: "secret_sauce",
  },

  invalidUser: {
    username: "invalid_user",
    password: "wrong_password",
  },
};

export const testProducts = {
  backpack: "Sauce Labs Backpack",
  bikeLight: "Sauce Labs Bike Light",
  onesie: "Sauce Labs Onesie",
};

export const productTestData = {
  validProductId: 1,
  invalidProductId: 999999,

  searchKeyword: "phone",

  newProduct: {
    title: "Playwright Automation Product",
    price: 499,
    category: "beauty",
  },

  updatedProduct: {
    title: "Updated Playwright Product",
    price: 799,
    category: "beauty",
  },

  updatedPrice: 299,
  invalidProduct: {
    price: 199,
    category: "beauty",
  },
};

export const invalidProductTestData = {
  missingTitle: {
    price: 199,
    category: "beauty",
  },

  emptyTitle: {
    title: "",
    price: 199,
    category: "beauty",
  },
};
