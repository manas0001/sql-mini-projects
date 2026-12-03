const { Client } = require('pg');

const client = new Client({
  host: 'localhost',
  user: 'postgres',
  database: 'db',
  password: '123',
  port: 5432,
});

client.connect(err => {
  if (err) {
    console.log(err);
    return;
  }
  const creationQuery = `
        CREATE TABLE IF NOT EXISTS STUDENTS (
            id SERIAL PRIMARY KEY,
            name VARCHAR(20),
            email VARCHAR(20) UNIQUE,
            age INT
        );
  `;

  client.query(creationQuery, (err, result) => {
    if (err) console.log(err);
    else console.log('Table created sucessfully:', result.command);
  });
});

module.exports = client;
