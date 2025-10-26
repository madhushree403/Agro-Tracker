-- ========================================
-- Agro Tracker Database Setup
-- ========================================
-- Run this SQL in Supabase SQL Editor
-- Dashboard → SQL Editor → New Query
-- ========================================

-- Create the KV store table for farmer data
CREATE TABLE IF NOT EXISTS kv_store_0ac60871 (
  key TEXT NOT NULL PRIMARY KEY,
  value JSONB NOT NULL
);

-- Add index for faster prefix searches (used by getByPrefix)
CREATE INDEX IF NOT EXISTS idx_kv_store_key_prefix 
ON kv_store_0ac60871 (key text_pattern_ops);

-- Disable RLS for simplicity (using service role key for security)
ALTER TABLE kv_store_0ac60871 DISABLE ROW LEVEL SECURITY;

-- Grant permissions to service role
GRANT ALL ON kv_store_0ac60871 TO service_role;
GRANT ALL ON kv_store_0ac60871 TO postgres;

-- Verify table was created
SELECT 
  table_name, 
  column_name, 
  data_type,
  is_nullable
FROM information_schema.columns
WHERE table_name = 'kv_store_0ac60871'
ORDER BY ordinal_position;

-- Test: Insert a sample record
INSERT INTO kv_store_0ac60871 (key, value) 
VALUES ('test_setup', '{"message": "Database setup complete!", "timestamp": "' || NOW()::TEXT || '"}')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;

-- Test: Read the sample record
SELECT * FROM kv_store_0ac60871 WHERE key = 'test_setup';

-- Clean up test record
DELETE FROM kv_store_0ac60871 WHERE key = 'test_setup';

-- Show final table structure
\d kv_store_0ac60871

-- ========================================
-- Setup Complete!
-- ========================================
-- Next step: Deploy Edge Function
-- See DEPLOY_BACKEND.md for instructions
-- ========================================
