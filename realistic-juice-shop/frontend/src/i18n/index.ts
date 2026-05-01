import { createI18n } from 'vue-i18n'

const messages = {
  en: {
    nav: {
      products: 'Products',
      cart: 'Cart',
      orders: 'Orders',
      login: 'Sign in',
      logout: 'Sign out',
    },
    products: {
      addToCart: 'Add to cart',
      outOfStock: 'Out of stock',
    },
    cart: {
      empty: 'Your cart is empty.',
      checkout: 'Checkout',
      remove: 'Remove',
      total: 'Total',
    },
    checkout: {
      placed: 'Order placed!',
      placing: 'Placing order…',
    },
    login: {
      title: 'Sign in',
      submit: 'Sign in',
      email: 'Email',
      password: 'Password',
      error: 'Invalid email or password.',
    },
  },
}

export const i18n = createI18n({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages,
})
