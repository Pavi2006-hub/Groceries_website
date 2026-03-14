import React, { useState } from "react";

function OrderModal({ product, onClose }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !phone || !address || !paymentMethod) {
      alert("Please fill all details");
      return;
    }

    if (paymentMethod === "online") {
      // Simulate payment success
      setTimeout(() => {
        setOrderPlaced(true);
      }, 1500);
    } else {
      setOrderPlaced(true);
    }
  };

  if (orderPlaced) {
    return (
      <div style={overlayStyle}>
        <div style={modalStyle}>
          <h2>✅ Your Order is Confirmed!</h2>
          <p>Thank you for shopping with us.</p>
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    );
  }

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h2>Order: {product.name}</h2>
        <p>Price: ₹{product.price}</p>

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Customer Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
          />

          <input
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={inputStyle}
          />

          <textarea
            placeholder="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            style={inputStyle}
          />

          <div style={{ margin: "10px 0" }}>
            <label>
              <input
                type="radio"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Cash on Delivery
            </label>

            <br />

            <label>
              <input
                type="radio"
                value="online"
                checked={paymentMethod === "online"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Online Payment
            </label>
          </div>

          {paymentMethod === "online" && (
            <p>Click Pay to simulate GPay Payment...</p>
          )}

          <button type="submit" style={buttonStyle}>
            {paymentMethod === "online" ? "Pay Now" : "Place Order"}
          </button>

          <button
            type="button"
            onClick={onClose}
            style={{ marginLeft: "10px" }}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const modalStyle = {
  background: "white",
  padding: "30px",
  borderRadius: "10px",
  width: "350px"
};

const inputStyle = {
  width: "100%",
  padding: "8px",
  margin: "8px 0"
};

const buttonStyle = {
  padding: "8px 12px",
  backgroundColor: "purple",
  color: "white",
  border: "none",
  borderRadius: "5px"
};

export default OrderModal;