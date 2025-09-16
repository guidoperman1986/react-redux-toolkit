import classes from "./CartButton.module.css";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { uiActions } from "../../store/ui-slice";

const CartButton = (props) => {
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const totalItems = items
    .map((item) => item.quantity)
    .reduce((acc, curr) => acc + curr, 0);

  const toggleCart = () => {
    dispatch(uiActions.toggleCart());
  };

  return (
    <button onClick={toggleCart} className={classes.button}>
      <span>My Cart</span>
      <span className={classes.badge}>{totalItems}</span>
    </button>
  );
};

export default CartButton;
