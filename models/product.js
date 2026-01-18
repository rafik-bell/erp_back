const Model = require('./Model');

class Product extends Model {}

Product.init({
  name: 'Char',
  price: 'Float',
  quantity: 'Int',
});

module.exports = Product;
