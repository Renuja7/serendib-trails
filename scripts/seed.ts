/**
 * Copies the built-in sample destinations (lib/data/destinations.ts) into your Supabase database.
 *
 *   npm run db:seed              -> only runs if the destinations table is empty
 *   npm run db:seed -- --force   -> overwrites rows with the same slug (replaces admin edits!)
 *
 * Needs NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local.
 * The service-role key is powerful and must NEVER be exposed to the browser or committed to Git.
 */
import { config } from 'dotenv';
import { createClient } from '@supabase/supabase-js';
import { destinations } from '../lib/data/destinations';
import { destinationToRow } from '../lib/repositories/mappers';

config({ path: '.env.local' });

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const force = process.argv.includes('--force');

  if (!url || !serviceKey) {
    console.error('\nMissing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local.');
    console.error('See INSTRUCTIONS.txt, step 6.\n');
    process.exit(1);
  }

  const supabase = createClient(url, serviceKey, { auth: { persistSession: false } });

  const { count, error: countError } = await supabase.from('destinations').select('slug', { count: 'exact', head: true });
  if (countError) {
    console.error('\nCould not read the destinations table:', countError.message);
    console.error('Did you run supabase/schema.sql in the Supabase SQL Editor? (INSTRUCTIONS.txt, step 7)\n');
    process.exit(1);
  }

  if ((count ?? 0) > 0 && !force) {
    console.log(`\nThe destinations table already has ${count} row(s) - nothing was changed.`);
    console.log('Run "npm run db:seed -- --force" to overwrite rows that share a slug.\n');
    return;
  }

  const rows = destinations.map(destinationToRow);
  const { error } = await supabase.from('destinations').upsert(rows, { onConflict: 'slug' });
  if (error) {
    console.error('\nSeeding failed:', error.message, '\n');
    process.exit(1);
  }

  console.log(`\nSeeded ${rows.length} destinations: ${rows.map((r) => r.slug).join(', ')}\n`);
}

main();
