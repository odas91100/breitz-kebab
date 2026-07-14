const mongoose = require("mongoose");

// Un message envoyé via le formulaire de contact
const Message = mongoose.model("Message", {
  name: String,
  email: String,
  message: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = Message;
