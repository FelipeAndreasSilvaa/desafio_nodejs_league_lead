const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Project', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    ownerId: { type: DataTypes.INTEGER, allowNull: false } // FK para users
  }, { tableName: 'projects', timestamps: true });
};
