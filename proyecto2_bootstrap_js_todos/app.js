const API_BASE = 'https://todoapitest.juansegaliz.com';

const $ = (id) => document.getElementById(id);
const show = (id, data) => {
  const el = $(id);
  if (!el) return;
  if (data instanceof Error) el.textContent = `❌ ${data.message}`;
  else el.textContent = typeof data === 'string' ? data : JSON.stringify(data, null, 2);
};

async function request(method, path, body=null){
  const url = `${API_BASE}${path}`;
  const headers = { 'Accept':'application/json' };
  const opts = { method, headers };
  if (body !== null) { headers['Content-Type'] = 'application/json'; opts.body = JSON.stringify(body); }
  let res;
  try { res = await fetch(url, opts); }
  catch { throw new Error('No se pudo conectar con la API'); }
  const text = await res.text();
  let data; try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!res.ok) throw new Error(`[${res.status}] ${typeof data==='string'?data:JSON.stringify(data)}`);
  return data ?? { code: res.status, message: 'OK' };
}

const clamp = (n) => Math.min(Math.max(parseInt(n ?? 3,10)||3,1),3);

// Listar
$('btnList').addEventListener('click', async () => {
  const el = $('listQuery');
  const qp = el && el.value ? el.value.trim() : '';
  try { show('listOut', await request('GET', `/todos${qp}`)); }
  catch(e){ show('listOut', e); }
});

// Get por ID
$('btnGet').addEventListener('click', async () => {
  const id = $('getId').value.trim();
  if (!id) return show('getOut', new Error('Escribe un ID'));
  try { show('getOut', await request('GET', `/todos/${encodeURIComponent(id)}`)); }
  catch(e){ show('getOut', e); }
});

// Crear
$('btnCreate').addEventListener('click', async () => {
  const title = $('cTitle').value.trim();
  const isCompleted = $('cDone').checked;
  const priority = clamp($('cPriority').value);
  if (!title) return show('createOut', new Error('Escribe un título'));
  try { show('createOut', await request('POST','/todos',{ title, isCompleted, priority })); }
  catch(e){ show('createOut', e); }
});

// Actualizar
$('btnUpdate').addEventListener('click', async () => {
  const id = $('uId').value.trim();
  const title = $('uTitle').value.trim();
  if (!id) return show('updateOut', new Error('Escribe el ID'));
  if (!title) return show('updateOut', new Error('Escribe el título'));
  const isCompleted = $('uDone').checked;
  const priority = clamp($('uPriority').value);
  try { show('updateOut', await request('PUT', `/todos/${encodeURIComponent(id)}`, { title, isCompleted, priority })); }
  catch(e){ show('updateOut', e); }
});

// Eliminar
$('btnDelete').addEventListener('click', async () => {
  const id = $('dId').value.trim();
  if (!id) return show('deleteOut', new Error('Escribe el ID'));
  try { show('deleteOut', await request('DELETE', `/todos/${encodeURIComponent(id)}`)); }
  catch(e){ show('deleteOut', e); }
});
