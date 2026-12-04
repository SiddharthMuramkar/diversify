import { readFile } from 'node:fs/promises';
import { Client } from '@neondatabase/serverless';
import { lessonDefinition } from '../lib/lesson';

async function migrate() {
  const connectionString = process.env.DATABASE_URL_UNPOOLED;
  if (!connectionString) throw new Error('DATABASE_URL_UNPOOLED is required to migrate');

  const sql = await readFile('db/001_pilot.sql', 'utf8');
  const client = new Client({ connectionString });
  await client.connect();
  try {
    await client.query('BEGIN');
    await client.query('SELECT pg_advisory_xact_lock(184196, 0)');
    await client.query(sql);
    const params = [lessonDefinition.id, lessonDefinition.version, JSON.stringify(lessonDefinition)];
    await client.query(
      'INSERT INTO lesson_versions (lesson_id, version, content) VALUES ($1, $2, $3::jsonb) ON CONFLICT DO NOTHING',
      params,
    );
    const sameVersion = await client.query(
      'SELECT 1 FROM lesson_versions WHERE lesson_id = $1 AND version = $2 AND content = $3::jsonb',
      params,
    );
    if (sameVersion.rowCount !== 1) throw new Error('Published lesson changed without a version bump');
    await client.query('COMMIT');
    console.info('Database ready with present value lesson version 1.');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    await client.end();
  }
}

migrate().catch(() => {
  console.error('Database migration failed. Verify connectivity, permissions, and the published lesson version.');
  process.exitCode = 1;
});
