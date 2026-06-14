import { Fragment, useContext, useState } from "react";
import { CartItemsContext } from "../../../Context/CartItemsContext";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Badge from "@mui/material/Badge";
import CartCard from "./CartCard/CartCard";
import "./Cart.css";
import Button from "@mui/material/Button";
import axios from "axios";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  minWidth: "350px",
  width: "45%",
  maxWidth: "520px",
  height: "auto",
  maxHeight: "80vh",
  bgcolor: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: "20px",
  boxShadow: "0 24px 60px rgba(26, 24, 20, 0.15)",
  p: 3,
  color: "var(--text)",
  outline: "none",
};

const Cart = () => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [openCheckoutModal, setOpenCheckoutModal] = useState(false);
  const handleCheckoutOpen = () => setOpenCheckoutModal(true);
  const handleCheckoutClose = () => setOpenCheckoutModal(false);

  const cartItems = useContext(CartItemsContext);

  const handleCheckout = async () => {
    if (cartItems.totalAmount > 0) {
      const config = {
        reason: "checkout",
        amount: cartItems.totalAmount,
      };

      await axios
        .post("http://localhost:5000/api/payment", config)
        .then((res) => {
          console.log(res.data);
          window.location.replace(res.data);
          handleCheckoutOpen();
        })
        .catch((err) => console.log(err));
    } else {
      return;
    }
  };

  return (
    <Fragment>
      <Badge badgeContent={cartItems.items.length} color="error">
        <ShoppingCartIcon
          onClick={handleOpen}
          sx={{ width: "22px", color: "inherit", cursor: "pointer" }}
        />
      </Badge>
      <Modal open={open} onClose={handleClose}>
        <Box sx={style}>
          <div className="cart__header">
            <h2>Your Cart</h2>
          </div>
          <div className="cart__items__container">
            <div className="cartItems">
              {cartItems.items.length === 0 ? (
                <div className="cart__empty"> Empty cart!</div>
              ) : (
                <div className="shop__cart__items">
                  {cartItems.items.map((item) => (
                    <CartCard key={item._id} item={item} />
                  ))}
                </div>
              )}
              {cartItems.items.length > 0 && (
                <div className="options">
                  <div className="total__amount">
                    <div className="total__amount__label">Total Amount:</div>
                    <div className="total__amount__value">
                      ${cartItems.totalAmount}.00
                    </div>
                  </div>
                  <div className="checkout">
                    <Button
                      variant="contained"
                      onClick={handleCheckout}
                      sx={{
                        borderRadius: "999px",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        fontSize: "0.85rem",
                        backgroundColor: "var(--accent)",
                        color: "var(--accent-contrast)",
                        px: 4,
                        py: 1.2,
                        boxShadow: "var(--shadow)",
                        "&:hover": { backgroundColor: "var(--accent-hover)" },
                      }}
                    >
                      Checkout
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Box>
      </Modal>
      <Modal open={openCheckoutModal} onClose={handleCheckoutClose}>
        <Box sx={style}>
          <div className="d-flex w-100 h-100 justify-content-center align-items-center">
            <h2>Your checkout was successful</h2>
          </div>
        </Box>
      </Modal>
    </Fragment>
  );
};

export default Cart;
