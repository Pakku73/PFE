import pkg from 'pg';
import dotenv from 'dotenv';

dotenv.config();
const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 10000,
});

async function testConnection() {
  try {
    const client = await pool.connect();
    console.log('✅ Connexion réussie à PostgreSQL !');
    client.release();
  } catch (err) {
    console.error('❌ Erreur de connexion PostgreSQL', err);
  } finally {
    pool.end();
  }
}

testConnection();

console.log("DATABASE_URL =", process.env.DATABASE_URL);