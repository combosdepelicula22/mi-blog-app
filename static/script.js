const API_URL = '/api/entradas';

function cargarEntradas() {
  fetch(API_URL)
    .then(response => response.json())
    .then(data => {
      const lista = document.getElementById('lista-entradas');
      lista.innerHTML = '';
      data.forEach(entrada => {
        const div = document.createElement('div');
        div.className = 'card';
        div.innerHTML = `
          <div class="card-body">
            <h5 class="card-title">${entrada.titulo}</h5>
            <p class="card-text">${entrada.contenido}</p>
            ${entrada.medio_url ? `
            <div class="embed-responsive embed-responsive-16by9">
              ${entrada.medio_url.includes('youtube') ? `
              <iframe class="embed-responsive-item" src="${entrada.medio_url.replace('watch?v=', 'embed/')}" allowfullscreen></iframe>
              ` : ''}
              ${entrada.medio_url.includes('spotify') ? `
              <iframe class="embed-responsive-item" src="${entrada.medio_url.replace('track/', 'embed/track/')}" width="100%" height="152" frameborder="0" allowtransparency="true" allow="encrypted-media"></iframe>
              ` : ''}
            </div>
            ` : ''}
            <button class="btn btn-sm btn-warning mt-2" onclick="editarEntrada(${entrada.id})">Editar</button>
            <button class="btn btn-sm btn-danger mt-2" onclick="eliminarEntrada(${entrada.id})">Eliminar</button>
          </div>
        `;
        lista.appendChild(div);
      });
    });
}

function agregarEntrada() {
  const titulo = document.getElementById('titulo').value;
  const contenido = document.getElementById('contenido').value;
  const medio_url = document.getElementById('medio_url').value;

  fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ titulo, contenido, medio_url })
  })
    .then(response => response.json())
    .then(() => {
      document.getElementById('titulo').value = '';
      document.getElementById('contenido').value = '';
      document.getElementById('medio_url').value = '';
      cargarEntradas();
    });
}

function editarEntrada(id) {
  const titulo = prompt("Nuevo título:");
  const contenido = prompt("Nuevo contenido:");
  const medio_url = prompt("Nueva URL de medio (opcional):");
  if (titulo && contenido) {
    fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo, contenido, medio_url })
    })
      .then(() => cargarEntradas());
  }
}

function eliminarEntrada(id) {
  if (confirm("¿Eliminar esta entrada?")) {
    fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      .then(() => cargarEntradas());
  }
}

cargarEntradas();