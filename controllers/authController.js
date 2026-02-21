import User from "../models/User.js";


const handleError = (err) => {
  const errors = { "email": "", "password": "" }
  console.log(err)
  //Duplicate email error message
  if (err.code === 11000) {
    errors.email = "Email already registered";
    return errors
  }

  //Validation error message
  if (err.message.includes("user validation failed")) {
    Object.values(err?.errors)?.forEach(({ properties }) => {
      errors[properties.path] = properties?.message
    })
    return errors;
  }
}


// controller actions
export function signup_get(req, res) {
  res.render('signup');
}

export function login_get(req, res) {
  res.render('login');
}

export async function signup_post(req, res) {
  const { email, password } = req.body;

  try {
    const user = await User.create({ email, password });
    res.status(201).json(user);
  }
  catch (err) {
    const error = handleError(err)
    res.status(400).json({ error })
  }

}

export async function login_post(req, res) {
  const { email, password } = req.body;
  console.log(email, password);
  res.send('user login');
}