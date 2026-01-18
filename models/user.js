// models/User.js
const Model = require('./Model');

class User extends Model {}

User.init({
  name: { type: 'Char', label: 'Full Name' },
  email: { type: 'Email', label: 'Email' },
  adress: { type: 'Char', label: 'Adress' },
  age: { type: 'Int', label: 'Age' },
  is_active: { type: 'Bool', label: 'Active' },
  is_man: { type: 'Bool', label: 'MAN' },
  country: {
    type: 'Enum:fr,us',
    label: 'Country',
    options: [
      { value: 'fr', label: 'France' },
      { value: 'us', label: 'USA' },{ value: 'uk', label: 'UK' }
    ]
  }
});

module.exports = User;
