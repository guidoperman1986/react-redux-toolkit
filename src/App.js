import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Cart from "./components/Cart/Cart";
import Layout from "./components/Layout/Layout";
import Products from "./components/Shop/Products";
import Notification from "./components/UI/Notification";
import { fetchCartData, sendCartData } from "./store/cart-actions";

let isInitial = true;

function App() {
  const { showCart } = useSelector((state) => state.ui);
  const { items, totalQuantity, changed } = useSelector((state) => state.cart);
  const { notification } = useSelector((state) => state.ui);
  const dispatch = useDispatch();

  useEffect(() => {
    if (isInitial) {
      dispatch(fetchCartData());
    }
  }, [dispatch]);

  useEffect(() => {
    if (isInitial) {
      isInitial = false;
      return;
    }

    if (changed) {
      dispatch(sendCartData({ items, totalQuantity }));
    }

  }, [items, totalQuantity, dispatch]);

  return (
    <>
      {
        notification &&
          <Notification
            status={notification.status}
            title={notification.title}
            message={notification.message}
          />
      }

      <Layout>
        {showCart && (items.length > 0 && <Cart />)}
        <Products />
      </Layout>

    </>
  );
}

export default App;
