const express = require("express");
const router = express.Router();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "pavikumar086@gmail.com",
    pass: "zgis zvsl biiv zgzd"
  }
});

router.post("/order", async (req, res) => {

  const orderData = req.body;

  console.log("New Order:", orderData);

  const mailOptions = {
    from: "pavikumar086@gmail.com",
    to: "pavikumar086@gmail.com",
    subject: "New Grocery Order",
    text: `New Order Received
    
Product: ${orderData.product}
Price: ${orderData.price}
`
  };

  try {

    await transporter.sendMail(mailOptions);

    console.log("Email sent successfully");

    res.json({
      message: "Order received and email sent"
    });

  } catch (error) {

    console.log("Email error:", error);

    res.status(500).json({
      message: "Email failed"
    });

  }

});

module.exports = router;