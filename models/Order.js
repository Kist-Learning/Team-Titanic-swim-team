import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
    required: true,
  },
  orderItems: [
    {
      product: {
        type: mongoose.Schema.ObjectId,
        ref: "Product",
        required: true,
      },
      quantity: {
        type: Number,
        default: 1,
        min: 1,
      },
    },
  ],
  status: {
    type: String,
    default: "PENDING",
    enum: ["PENDING", "CONFIRMED", "CANCELED", "SHIPPING", "DELIVERED"],
  },
  shippingAdess: {
    city: {
      type: String,
      required: true,
    },
    province: {
      type: String,
    },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  totalNumber: {
    type: Number,
    required: true,
  },
  orderNumber: {
    type: String,
    required: true,
  },
});

export default mongoose.model('Order', orderSchema)