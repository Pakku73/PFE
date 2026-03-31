import pkg from 'pg';

const { Pool } = pkg;

// pool de connexions
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,          
  idleTimeoutMillis: 30000, 
  connectionTimeoutMillis: 2000, 
});

pool.connect()
  .then(() => {
    console.log('PostgreSQL connecté');
  })
  .catch(err => {
    console.error('❌ Erreur de connexion PostgreSQL', err.stack);

    if (process.env.NODE_ENV !== 'test') {
      process.exit(1);
    }
  });

// Fonction utilitaire pour exécuter des requêtes
export const query = async (text, params) => {
  const start = Date.now();
  const res = await pool.query(text, params);
  const duration = Date.now() - start;
  console.log('executed query', { text, duration, rows: res.rowCount });
  return res;
};

console.log("DATABASE_URL from Node =", process.env.DATABASE_URL);