
import React, { useEffect, useState } from 'react';

const API = 'https://aeromaint-api.onrender.com/api';

const FORM_INICIAL = {
  matricula: '',
  modelo: '',
  fabricante: 'Airbus',
  numeroSerie: '',
  ciclos: 0,
  estado: 'ACTIVA'
};

const COMPONENTE_INICIAL = {
  codigo: '',
  nombre: '',
  numeroSerie: '',
  estado: 'INSTALADO',
  aeronave: ''
};

const ORDEN_INICIAL = {
  descripcion: '',
  prioridad: 'MEDIA',
  aeronave: '',
  tecnico: ''
};

const TECNICO_INICIAL = {
  nombre: '',
  especialidad: '',
  licencia: '',
  activo: true
};

const MANTENIMIENTO_INICIAL = {
  tipo: 'PREVENTIVO',
  descripcion: '',
  resultado: 'SATISFACTORIO',
  orden: ''
};

export default function App() {
  const [page, setPage] = useState('Dashboard');
  const [stats, S] = useState({});
  const [rows, R] = useState([]);
  const [msg, M] = useState('');
  const [f, F] = useState(FORM_INICIAL);
  const [editId, setEditId] = useState(null);

  const [componentes, setComponentes] = useState([]);
  const [aeronaves, setAeronaves] = useState([]);
  const [fc, setFc] = useState(COMPONENTE_INICIAL);

  const [tecnicos, setTecnicos] = useState([]);
  const [ordenes, setOrdenes] = useState([]);
  const [fo, setFo] = useState(ORDEN_INICIAL);
  const [ft, setFt] = useState(TECNICO_INICIAL);

  const [mantenimientos, setMantenimientos] = useState([]);
  const [fm, setFm] = useState(MANTENIMIENTO_INICIAL);

  async function load() {
    try {
      const [s, a, c, t, o, m] = await Promise.all([
        fetch(API + '/dashboard'),
        fetch(API + '/aeronaves'),
        fetch(API + '/componentes'),
        fetch(API + '/tecnicos'),
        fetch(API + '/ordenes'),
        fetch(API + '/mantenimientos')
      ]);

      if (![s, a, c, t, o, m].every(r => r.ok)) {
        throw Error('Error al consultar los datos de la API.');
      }

      S(await s.json());

      const listaAeronaves = await a.json();

      R(listaAeronaves);
      setAeronaves(listaAeronaves);
      setComponentes(await c.json());
      setTecnicos(await t.json());
      setOrdenes(await o.json());
      setMantenimientos(await m.json());

    } catch (error) {
      M('No hay conexión con la API. Verifica Spring Boot y MySQL.');
    }
  }

  useEffect(() => {
    load();
  }, []);

  function cambiarCampo(e) {
    F({ ...f, [e.target.name]: e.target.value });
  }

  async function save(e) {
    e.preventDefault();

    try {
      const response = await fetch(
        editId
          ? `${API}/aeronaves/${editId}`
          : `${API}/aeronaves`,
        {
          method: editId ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...f,
            ciclos: Number(f.ciclos)
          })
        }
      );

      if (!response.ok) {
        throw Error('No se pudo guardar la aeronave.');
      }

      M(
        editId
          ? 'Aeronave actualizada correctamente.'
          : 'Aeronave registrada correctamente.'
      );

      cancelarEdicion();
      await load();

    } catch (error) {
      M(error.message);
    }
  }

  function editar(x) {
    setEditId(x.id);

    F({
      matricula: x.matricula || '',
      modelo: x.modelo || '',
      fabricante: x.fabricante || '',
      numeroSerie: x.numeroSerie || '',
      ciclos: x.ciclos ?? 0,
      estado: x.estado || 'ACTIVA'
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
    M(`Editando aeronave ${x.matricula}`);
  }

  function cancelarEdicion() {
    setEditId(null);
    F({ ...FORM_INICIAL });
  }

  async function eliminar(x) {
    if (!window.confirm(`¿Eliminar la aeronave ${x.matricula}?`)) {
      return;
    }

    try {
      const response = await fetch(
        `${API}/aeronaves/${x.id}`,
        { method: 'DELETE' }
      );

      if (!response.ok) {
        throw Error('No se pudo eliminar la aeronave.');
      }

      M('Aeronave eliminada correctamente.');

      if (editId === x.id) {
        cancelarEdicion();
      }

      await load();

    } catch (error) {
      M(error.message);
    }
  }

  function cambiarComponente(e) {
    setFc({ ...fc, [e.target.name]: e.target.value });
  }

  async function guardarComponente(e) {
    e.preventDefault();

    try {
      const response = await fetch(API + '/componentes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          codigo: fc.codigo,
          nombre: fc.nombre,
          numeroSerie: fc.numeroSerie,
          estado: fc.estado,
          aeronave: { id: Number(fc.aeronave) }
        })
      });

      if (!response.ok) {
        throw Error('No se pudo registrar el componente. Verifica los datos.');
      }

      M('Componente registrado correctamente.');
      setFc({ ...COMPONENTE_INICIAL });
      await load();

    } catch (error) {
      M(error.message);
    }
  }

  function cambiarOrden(e) {
    setFo({ ...fo, [e.target.name]: e.target.value });
  }

  async function guardarOrden(e) {
    e.preventDefault();

    try {
      const response = await fetch(API + '/ordenes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          descripcion: fo.descripcion,
          prioridad: fo.prioridad,
          aeronave: { id: Number(fo.aeronave) },
          tecnico: fo.tecnico
            ? { id: Number(fo.tecnico) }
            : null
        })
      });

      if (!response.ok) {
        throw Error('No se pudo registrar la orden. Verifica los datos.');
      }

      M('Orden de mantenimiento registrada correctamente.');
      setFo({ ...ORDEN_INICIAL });
      await load();

    } catch (error) {
      M(error.message);
    }
  }

  function cambiarTecnico(e) {
    const { name, value } = e.target;

    setFt({
      ...ft,
      [name]: name === 'activo'
        ? value === 'true'
        : value
    });
  }

  async function guardarTecnico(e) {
    e.preventDefault();

    try {
      const response = await fetch(API + '/tecnicos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ft)
      });

      if (!response.ok) {
        throw Error('No se pudo registrar el técnico. Verifica los datos.');
      }

      M('Técnico registrado correctamente.');
      setFt({ ...TECNICO_INICIAL });
      await load();

    } catch (error) {
      M(error.message);
    }
  }

  function cambiarMantenimiento(e) {
    setFm({
      ...fm,
      [e.target.name]: e.target.value
    });
  }

  async function guardarMantenimiento(e) {
    e.preventDefault();

    try {
      const response = await fetch(API + '/mantenimientos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tipo: fm.tipo,
          descripcion: fm.descripcion,
          resultado: fm.resultado,
          orden: { id: Number(fm.orden) }
        })
      });

      if (!response.ok) {
        throw Error(
          'No se pudo registrar el mantenimiento. Verifica los datos.'
        );
      }

      M(
        'Mantenimiento registrado correctamente. La orden asociada ha sido completada.'
      );

      setFm({ ...MANTENIMIENTO_INICIAL });
      await load();

    } catch (error) {
      M(error.message);
    }
  }

  return (
    <div className="app">

      <aside>
        <h2>✈ AeroMaint</h2>
        <small>GESTIÓN AERONÁUTICA</small>

        {[
          'Dashboard',
          'Aeronaves',
          'Componentes',
          'Órdenes',
          'Mantenimiento',
          'Técnicos'
        ].map(x => (
          <button
            key={x}
            className={page === x ? 'sel' : ''}
            onClick={() => {
              setPage(x);
              M('');
            }}
          >
            {x}
          </button>
        ))}
      </aside>

      <main>

        <header>
          <div>
            <small>PLATAFORMA / {page.toUpperCase()}</small>
            <h1>{page}</h1>
          </div>

          <b>Administrador</b>
        </header>

        {msg && <p className="msg">{msg}</p>}

        {page === 'Dashboard' ? (

          <div className="cards">
            {Object.entries({
              Aeronaves: stats.aeronaves || 0,
              Técnicos: stats.tecnicos || 0,
              Órdenes: stats.ordenes || 0,
              Mantenimientos: stats.mantenimientos || 0
            }).map(([k, v]) => (
              <article key={k}>
                <small>{k.toUpperCase()}</small>
                <h1>{v}</h1>
                <span>Registros actuales</span>
              </article>
            ))}
          </div>

        ) : page === 'Aeronaves' ? (

          <>
            <article>
              <h3>
                {editId ? 'Editar aeronave' : 'Registrar aeronave'}
              </h3>

              <form onSubmit={save}>
                {[
                  ['matricula', 'Matrícula'],
                  ['modelo', 'Modelo'],
                  ['fabricante', 'Fabricante'],
                  ['numeroSerie', 'Número de serie'],
                  ['ciclos', 'Ciclos']
                ].map(([k, label]) => (
                  <label key={k}>
                    {label}

                    <input
                      name={k}
                      required
                      min={k === 'ciclos' ? 0 : undefined}
                      type={k === 'ciclos' ? 'number' : 'text'}
                      value={f[k]}
                      onChange={cambiarCampo}
                    />
                  </label>
                ))}

                <label>
                  Estado

                  <select
                    name="estado"
                    value={f.estado}
                    onChange={cambiarCampo}
                  >
                    <option value="ACTIVA">ACTIVA</option>
                    <option value="INACTIVA">INACTIVA</option>
                    <option value="MANTENIMIENTO">MANTENIMIENTO</option>
                  </select>
                </label>

                <button className="primary" type="submit">
                  {editId ? 'Actualizar aeronave' : 'Guardar aeronave'}
                </button>

                {editId && (
                  <button type="button" onClick={cancelarEdicion}>
                    Cancelar
                  </button>
                )}
              </form>
            </article>

            <article>
              <h3>Flota registrada</h3>

              <table>
                <thead>
                  <tr>
                    <th>Matrícula</th>
                    <th>Modelo</th>
                    <th>Fabricante</th>
                    <th>Ciclos</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {rows.map(x => (
                    <tr key={x.id}>
                      <td>{x.matricula}</td>
                      <td>{x.modelo}</td>
                      <td>{x.fabricante}</td>
                      <td>{x.ciclos}</td>
                      <td>{x.estado}</td>

                      <td>
                        <button
                          type="button"
                          onClick={() => editar(x)}
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          onClick={() => eliminar(x)}
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}

                  {rows.length === 0 && (
                    <tr>
                      <td colSpan="6">
                        No hay aeronaves registradas.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </article>
          </>

        ) : page === 'Componentes' ? (

          <>
            <article>
              <h3>Registrar componente</h3>

              <form onSubmit={guardarComponente}>
                <label>
                  Código

                  <input
                    name="codigo"
                    required
                    value={fc.codigo}
                    onChange={cambiarComponente}
                    placeholder="Ej. COMP-001"
                  />
                </label>

                <label>
                  Nombre del componente

                  <input
                    name="nombre"
                    required
                    value={fc.nombre}
                    onChange={cambiarComponente}
                    placeholder="Ej. Bomba hidráulica"
                  />
                </label>

                <label>
                  Número de serie

                  <input
                    name="numeroSerie"
                    value={fc.numeroSerie}
                    onChange={cambiarComponente}
                  />
                </label>

                <label>
                  Aeronave asociada

                  <select
                    name="aeronave"
                    required
                    value={fc.aeronave}
                    onChange={cambiarComponente}
                  >
                    <option value="">Selecciona una aeronave</option>

                    {aeronaves.map(a => (
                      <option key={a.id} value={a.id}>
                        {a.matricula} - {a.modelo}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Estado

                  <select
                    name="estado"
                    value={fc.estado}
                    onChange={cambiarComponente}
                  >
                    <option value="INSTALADO">INSTALADO</option>
                    <option value="RETIRADO">RETIRADO</option>
                    <option value="EN MANTENIMIENTO">
                      EN MANTENIMIENTO
                    </option>
                  </select>
                </label>

                <button
                  className="primary"
                  type="submit"
                  disabled={aeronaves.length === 0}
                >
                  Guardar componente
                </button>

                {aeronaves.length === 0 && (
                  <p>Primero debes registrar una aeronave.</p>
                )}
              </form>
            </article>

            <article>
              <h3>Componentes registrados</h3>

              <table>
                <thead>
                  <tr>
                    <th>Código</th>
                    <th>Nombre</th>
                    <th>Número de serie</th>
                    <th>Aeronave</th>
                    <th>Estado</th>
                  </tr>
                </thead>

                <tbody>
                  {componentes.map(c => (
                    <tr key={c.id}>
                      <td>{c.codigo}</td>
                      <td>{c.nombre}</td>
                      <td>{c.numeroSerie || '—'}</td>
                      <td>{c.aeronave?.matricula || 'Sin asignar'}</td>
                      <td>{c.estado}</td>
                    </tr>
                  ))}

                  {componentes.length === 0 && (
                    <tr>
                      <td colSpan="5">
                        No hay componentes registrados.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </article>
          </>

        ) : page === 'Órdenes' ? (

          <>
            <article>
              <h3>Registrar orden de mantenimiento</h3>

              <form onSubmit={guardarOrden}>
                <label>
                  Descripción del trabajo

                  <textarea
                    name="descripcion"
                    required
                    value={fo.descripcion}
                    onChange={cambiarOrden}
                    placeholder="Describe el trabajo de mantenimiento requerido"
                  />
                </label>

                <label>
                  Prioridad

                  <select
                    name="prioridad"
                    value={fo.prioridad}
                    onChange={cambiarOrden}
                  >
                    <option value="BAJA">BAJA</option>
                    <option value="MEDIA">MEDIA</option>
                    <option value="ALTA">ALTA</option>
                  </select>
                </label>

                <label>
                  Aeronave asociada

                  <select
                    name="aeronave"
                    required
                    value={fo.aeronave}
                    onChange={cambiarOrden}
                  >
                    <option value="">Selecciona una aeronave</option>

                    {aeronaves.map(a => (
                      <option key={a.id} value={a.id}>
                        {a.matricula} - {a.modelo}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Técnico asignado (opcional)

                  <select
                    name="tecnico"
                    value={fo.tecnico}
                    onChange={cambiarOrden}
                  >
                    <option value="">Sin asignar</option>

                    {tecnicos.map(t => (
                      <option key={t.id} value={t.id}>
                        {t.nombre} - {t.especialidad}
                      </option>
                    ))}
                  </select>
                </label>

                <button
                  className="primary"
                  type="submit"
                  disabled={aeronaves.length === 0}
                >
                  Guardar orden
                </button>

                {aeronaves.length === 0 && (
                  <p>Primero debes registrar una aeronave.</p>
                )}
              </form>
            </article>

            <article>
              <h3>Órdenes registradas</h3>

              <table>
                <thead>
                  <tr>
                    <th>Descripción</th>
                    <th>Prioridad</th>
                    <th>Aeronave</th>
                    <th>Técnico</th>
                    <th>Fecha de apertura</th>
                    <th>Estado</th>
                  </tr>
                </thead>

                <tbody>
                  {ordenes.map(o => (
                    <tr key={o.id}>
                      <td>{o.descripcion}</td>
                      <td>{o.prioridad}</td>
                      <td>{o.aeronave?.matricula || 'Sin asignar'}</td>
                      <td>{o.tecnico?.nombre || 'Sin asignar'}</td>
                      <td>{o.fechaApertura || '—'}</td>
                      <td>{o.estado}</td>
                    </tr>
                  ))}

                  {ordenes.length === 0 && (
                    <tr>
                      <td colSpan="6">
                        No hay órdenes registradas.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </article>
          </>

        ) : page === 'Técnicos' ? (

          <>
            <article>
              <h3>Registrar técnico</h3>

              <form onSubmit={guardarTecnico}>
                <label>
                  Nombre completo

                  <input
                    name="nombre"
                    required
                    value={ft.nombre}
                    onChange={cambiarTecnico}
                    placeholder="Ej. Juan Pérez"
                  />
                </label>

                <label>
                  Especialidad

                  <input
                    name="especialidad"
                    required
                    value={ft.especialidad}
                    onChange={cambiarTecnico}
                    placeholder="Ej. Sistemas hidráulicos"
                  />
                </label>

                <label>
                  Licencia

                  <input
                    name="licencia"
                    value={ft.licencia}
                    onChange={cambiarTecnico}
                    placeholder="Número de licencia (opcional)"
                  />
                </label>

                <label>
                  Estado

                  <select
                    name="activo"
                    value={String(ft.activo)}
                    onChange={cambiarTecnico}
                  >
                    <option value="true">ACTIVO</option>
                    <option value="false">INACTIVO</option>
                  </select>
                </label>

                <button className="primary" type="submit">
                  Guardar técnico
                </button>
              </form>
            </article>

            <article>
              <h3>Técnicos registrados</h3>

              <table>
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Especialidad</th>
                    <th>Licencia</th>
                    <th>Estado</th>
                  </tr>
                </thead>

                <tbody>
                  {tecnicos.map(t => (
                    <tr key={t.id}>
                      <td>{t.nombre}</td>
                      <td>{t.especialidad}</td>
                      <td>{t.licencia || '—'}</td>
                      <td>{t.activo ? 'ACTIVO' : 'INACTIVO'}</td>
                    </tr>
                  ))}

                  {tecnicos.length === 0 && (
                    <tr>
                      <td colSpan="4">
                        No hay técnicos registrados.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </article>
          </>

        ) : page === 'Mantenimiento' ? (

          <>
            <article>
              <h3>Registrar mantenimiento</h3>

              <form onSubmit={guardarMantenimiento}>
                <label>
                  Tipo de mantenimiento

                  <select
                    name="tipo"
                    value={fm.tipo}
                    onChange={cambiarMantenimiento}
                  >
                    <option value="PREVENTIVO">PREVENTIVO</option>
                    <option value="CORRECTIVO">CORRECTIVO</option>
                    <option value="INSPECCIÓN">INSPECCIÓN</option>
                  </select>
                </label>

                <label>
                  Descripción del trabajo realizado

                  <textarea
                    name="descripcion"
                    required
                    value={fm.descripcion}
                    onChange={cambiarMantenimiento}
                    placeholder="Describe las actividades realizadas"
                  />
                </label>

                <label>
                  Resultado

                  <select
                    name="resultado"
                    value={fm.resultado}
                    onChange={cambiarMantenimiento}
                  >
                    <option value="SATISFACTORIO">
                      SATISFACTORIO
                    </option>
                    <option value="REQUIERE ACCIÓN">
                      REQUIERE ACCIÓN
                    </option>
                    <option value="NO SATISFACTORIO">
                      NO SATISFACTORIO
                    </option>
                  </select>
                </label>

                <label>
                  Orden de trabajo asociada

                  <select
                    name="orden"
                    required
                    value={fm.orden}
                    onChange={cambiarMantenimiento}
                  >
                    <option value="">Selecciona una orden</option>

                    {ordenes
                      .filter(o => o.estado !== 'COMPLETADA')
                      .map(o => (
                        <option key={o.id} value={o.id}>
                          Orden #{o.id} - {o.descripcion}
                        </option>
                      ))}
                  </select>
                </label>

                <button
                  className="primary"
                  type="submit"
                  disabled={
                    !ordenes.some(o => o.estado !== 'COMPLETADA')
                  }
                >
                  Guardar mantenimiento
                </button>

                {!ordenes.some(o => o.estado !== 'COMPLETADA') && (
                  <p>
                    No hay órdenes pendientes disponibles para registrar mantenimiento.
                  </p>
                )}
              </form>
            </article>

            <article>
              <h3>Historial de mantenimientos</h3>

              <table>
                <thead>
                  <tr>
                    <th>Tipo</th>
                    <th>Descripción</th>
                    <th>Resultado</th>
                    <th>Fecha</th>
                    <th>Orden</th>
                  </tr>
                </thead>

                <tbody>
                  {mantenimientos.map(m => (
                    <tr key={m.id}>
                      <td>{m.tipo}</td>
                      <td>{m.descripcion}</td>
                      <td>{m.resultado}</td>
                      <td>{m.fecha || '—'}</td>
                      <td>#{m.orden?.id || '—'}</td>
                    </tr>
                  ))}

                  {mantenimientos.length === 0 && (
                    <tr>
                      <td colSpan="5">
                        No hay mantenimientos registrados.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

              <button type="button" onClick={load}>
                Actualizar historial
              </button>
            </article>
          </>

        ) : (

          <article>
            <h3>Módulo {page}</h3>
            <p>Este módulo se encuentra pendiente de ampliar en la interfaz.</p>
            <button className="primary" onClick={load}>
              Actualizar
            </button>
          </article>

        )}

      </main>
    </div>
  );
}
