import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('\n❌ ERROR: Supabase credentials not found in .env file.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function inspectTable(tableName) {
  console.log(`\n--- [Table: ${tableName}] ---`);
  const { data, error } = await supabase.from(tableName).select('*');
  if (error) {
    console.error(`Error fetching ${tableName}:`, error.message);
  } else if (data.length === 0) {
    console.log(`(Empty)`);
  } else {
    console.table(data);
  }
}

async function run() {
  console.log('\n🔍 INITIALIZING SUPABASE INSPECTOR...');
  
  await inspectTable('profiles');
  await inspectTable('restaurants');
  await inspectTable('menu_items');
  await inspectTable('orders');
  
  process.exit(0);
}

run();
