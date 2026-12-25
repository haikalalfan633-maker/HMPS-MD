import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://rjuymuchxcwspsdqczbi.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_sALj_r9zNTglIVBjd41ZLg_0FLS43p2';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

// Menampilkan program kerja dari database
async function tampilkanProgramKerja() {
  const wadah = document.getElementById('programList');

  if (!wadah) return;

  const { data, error } = await supabase
    .from('program_kerja')
    .select('*')
  .order('created_at', { ascending: false });

console.log('DATA SUPABASE:', data);

if (error) {
    console.error('Gagal memuat program kerja:', error.message);
    wadah.innerHTML = '<p>Gagal memuat program kerja.</p>';
    return;
  }

  if (!data || data.length === 0) {
    wadah.innerHTML = '<p>Belum ada program kerja yang dipublikasikan.</p>';
    return;
  }

  wadah.innerHTML = data.map(program => `
    <article class="card">
      <div class="icon">✦</div>
      <h3>${program.nama_program ?? 'Tanpa nama'}</h3>
      <p>${program.deskripsi ?? ''}</p>
      <span class="tag">${program.divisi ?? 'HMPS MD'}</span>
      <p>Status: ${program.status ?? 'Belum ditentukan'}</p>
    </article>
  `).join('');
}

// Jalankan fungsi
tampilkanProgramKerja();

// Tes koneksi
console.log('Supabase berhasil diinisialisasi.');
