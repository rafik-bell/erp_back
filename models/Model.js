// models/Model.js
const db = require('../db');
const { DataTypes } = require('sequelize');

class Model {
  static init(fields) {
    const sequelizeFields = {};
    this.formFields = []; // ← store metadata for forms

    for (const [name, config] of Object.entries(fields)) {
      let type, label, options;

      // if config is string, just type
      if (typeof config === 'string') {
        type = config;
        label = name;
      } else {
        type = config.type;
        label = config.label || name;
        options = config.options;
      }

      // map to Sequelize types
      if (type === 'Char') sequelizeFields[name] = { type: DataTypes.STRING };
      else if (type === 'Text') sequelizeFields[name] = { type: DataTypes.TEXT };
      else if (type === 'Int') sequelizeFields[name] = { type: DataTypes.INTEGER };
      else if (type === 'Float') sequelizeFields[name] = { type: DataTypes.FLOAT };
      else if (type === 'Bool') sequelizeFields[name] = { type: DataTypes.BOOLEAN };
      else if (type === 'Date') sequelizeFields[name] = { type: DataTypes.DATEONLY };
      else if (type === 'DateTime') sequelizeFields[name] = { type: DataTypes.DATE };
      else if (type === 'Email') sequelizeFields[name] = { type: DataTypes.STRING, validate: { isEmail: true } };
      else if (type === 'JSON') sequelizeFields[name] = { type: DataTypes.JSON };
      else if (type.startsWith('Enum:')) {
        const values = type.replace('Enum:', '').split(',');
        sequelizeFields[name] = { type: DataTypes.ENUM(...values) };
      } else {
        sequelizeFields[name] = type;
      }

      // store form metadata
      const fieldMeta = { name, label };
      if (type === 'Bool') fieldMeta.type = 'boolean';
      else if (type === 'Int' || type === 'Float') fieldMeta.type = 'number';
      else if (type === 'Email') fieldMeta.type = 'email';
      else if (type.startsWith('Enum:') || options) {
        fieldMeta.type = 'select';
        fieldMeta.options = options || type.replace('Enum:', '').split(',').map(v => ({ value: v, label: v }));
      } else fieldMeta.type = 'text';

      this.formFields.push(fieldMeta);
    }

    this.model = db.define(this.name, sequelizeFields, { freezeTableName: true });
  }
}

module.exports = Model;
