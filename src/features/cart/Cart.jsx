import LinkButton from "../../ui/LinkButton";
import Button from "../../ui/Button";
import CartItem from "../../features/cart/CartItem";
import EmptyCart from "../../features/cart/EmptyCart";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, getCart, getUserName } from "./cartSlice";

function Cart() {
  const username = useSelector(getUserName);
  const cart = useSelector(getCart);
  const dispatch = useDispatch();

  if (!cart.length) return <EmptyCart />;

  return (
    <div className="px-5 py-3">
      <LinkButton to="/menu">&larr; Back to menu</LinkButton>

      <h2 className="mt-7 text-xl font-semibold">Your cart, {username}</h2>

      <ul className="mt-3 divide-y divide-stone-200 border-b">
        {cart.map((item) => (
          <CartItem item={item} key={item.pizzaId} />
        ))}
      </ul>

      <div className="mr-6 space-x-2">
        <Button to="/order/new" type="primary">
          Order Pizza
        </Button>

        <Button onClick={() => dispatch(clearCart())} type="secondary">
          Clear cart
        </Button>
      </div>
    </div>
  );
}

export default Cart;
