const sequelize = require('../config/db');
const defineUser = require('./User');
const defineProject = require('./Project');
const defineTask = require('./Task');

const User = defineUser(sequelize);
const Project = defineProject(sequelize);
const Task = defineTask(sequelize);

// associações
User.hasMany(Project, { foreignKey: 'ownerId', as: 'projects' });
Project.belongsTo(User, { foreignKey: 'ownerId', as: 'owner' });

Project.hasMany(Task, { foreignKey: 'projectId', as: 'tasks', onDelete: 'CASCADE' });
Task.belongsTo(Project, { foreignKey: 'projectId', as: 'project' });

module.exports = { sequelize, User, Project, Task };
