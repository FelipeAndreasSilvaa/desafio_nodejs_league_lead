const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Task', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    status: { type: DataTypes.ENUM('todo','in_progress','done'), defaultValue: 'todo' },
    projectId: { type: DataTypes.INTEGER, allowNull: false }
  }, { tableName: 'tasks', timestamps: true });
};
