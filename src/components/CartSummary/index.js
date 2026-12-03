// Write your code here
import CartContext from '../../context/CartContext'

import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList, removeAllCartItems} = value

      const totalAmount = cartList.reduce(
        (total, eachItem) => total + eachItem.price * eachItem.quantity,
        0,
      )

      const onClickRemoveAll = () => {
        removeAllCartItems()
      }

      return (
        <div className="cart-summary-container">
          <button
            type="button"
            className="remove-all-button"
            onClick={onClickRemoveAll}
          >
            Remove All
          </button>

          <h1 className="order-total-heading">
            Order Total: <span>Rs {totalAmount}/-</span>
          </h1>

          <p className="total-items">
            {cartList.length} {cartList.length === 1 ? 'Item' : 'Items'} in cart
          </p>

          <button type="button" className="checkout-button">
            Checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
