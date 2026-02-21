import { Schema, model } from 'mongoose';
import validator from 'validator';

const { isEmail, isStrongPassword } = validator

const userSchema = new Schema({
  email: {
    type: String,
    required: [true, "Enter email to proceed"],
    unique: true,
    lowercase: true,
    validate: [isEmail, "Enter a valid email"]
  },
  password: {
    type: String,
    required: [true, "Enter a password to proceed"],
    // minlength: [6, "Minimum password length is 6 characters"],
    validate: {
      validator: function (value) {
        return isStrongPassword((value), {
          minUppercase: 1,
          minSymbols: 1,
          minLength: 6
        })
      },
      message: "Password must have at least 6 characters, 1 uppercase letter, and 1 symbol"
    }
  }
});

const User = model('user', userSchema);

export default User;