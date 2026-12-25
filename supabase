import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://rjuymuchxcwspsdqczbi.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_sALj_r9zNTglIVBjd41ZLg_0FLS43p2';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
// Tes koneksi Supabase
supabase
  .from('program_kerja')
  .select('*')
  .limit(1)
  .then(({ data, error }) => {
    if (error) {
      console.error('Koneksi database gagal:', error.message);
    } else {
      console.log('Koneksi Supabase berhasil!');
      console.log('Data:', data);
    }
  });
