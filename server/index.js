'use strict';

const config = require('./config');
const { openDatabase } = require('./db/connection');
const { seed } = require('./db/seed');
const { createApp } = require('./app');

const db = openDatabase(config.dbPath);
// Categories are reference data; make sure they exist even on a fresh DB.
seed(db, { withDemoUser: false });

const app = createApp(db);
app.listen(config.port, () => {
  console.log(`Sanae3y Pro API listening on http://localhost:${config.port}/api`);
  console.log('Run "npm run seed" once to add the demo user and sample orders.');
});
