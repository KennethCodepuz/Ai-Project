const { body, validationResult, matchedData } = require('express-validator');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { createUser, findUserByUsername } = require('../db/queries.js');

const validation = [
  body('username')
    .trim()
    .notEmpty().withMessage('Username is required.')
    .isLength({ min: 3, max: 20 }).withMessage('Username must be 3-20 characters.')
    .matches(/^[a-zA-Z0-9_]+$/).withMessage('Username can only contain letters, numbers, and underscores'),
  body('password')
    .trim()
    .notEmpty().withMessage('Password is required.')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters.'),
]

const MAXAGE = 1 * 24 * 60 * 60
const createToken = (id) => {
  return jwt.sign({ id }, 'lucksecret', {expiresIn: MAXAGE})
}

const signupPost = [ ...validation, async (req, res) => {
  const result = validationResult(req);

  if(!result.isEmpty()) {
    return res.send({ errors: result.array() })
  }

  const { username, password } = req.body;

  const saltRounds = 10;
  const salt = await bcrypt.genSalt(saltRounds);
  const hashedPassword = await bcrypt.hash(password, salt)

  try {
    const users = await findUserByUsername(username);
    if(users.length > 0) {
      throw new Error('Username already exist!');
    }
    const user = await createUser(username, hashedPassword);
    const token = createToken(user[0].id);
    res.status(201).json({ msg: 'User successfully created!', token: token, userId: user[0].id, username: user[0].username});
  }catch(err) {
    res.status(400).json({ error: err.message});
  }
}]

const loginPost = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await findUserByUsername(username);
    if(user.length > 0) {
      const auth = await bcrypt.compare(password, user[0].password);
      const token = createToken(user[0].id)
      if(auth) {
        return res.status(201).json({ message: 'Log in', token: token, userId: user[0].id, username: user[0].username})
      }
    }

    throw new Error('Invalid credentials.');
  }catch(err) {
    res.status(400).json({ error: [err.message]});
  }
}

module.exports = {
  signupPost,
  loginPost,
}