import React from 'react'

export default function App() {
  return (
    <main className="container">
      {/* ================== CABECERA ================== */}
      <header className="hero">
        <h1>GESTIÓN DE CITAS</h1>
        <p className="chip">Sector: Salud</p>
        <p className="subtitle">
          SPA (Single Page Application) para presentar el modelo ER y el flujo CRUD (Insert, Update, Delete).
        </p>
      </header>

      {/* ================== INTEGRANTES ================== */}
      <section className="card">
        <h2>Integrantes del grupo</h2>
        <ul className="list">
          <li><strong>Diomar Farid Ibarra Ramírez</strong> — <em>Rol: Fullstack</em></li>
          {/* Si agregas más compañeros, duplica este <li> */}
        </ul>
      </section>

      {/* ================== MODELO ER ================== */}
      <section className="card">
        <h2>Modelo Entidad–Relación (ER)</h2>

        {/* 👉 PASO: coloca tu diagrama exportado como /public/erd.png
            (si tu archivo se llama distinto, cambia el src a /TU_NOMBRE.png) */}
        <figure className="figure">
          <img src="/erd.png" alt="Diagrama ER del sistema de Gestión de Citas" />
          <figcaption>
            El diagrama muestra: <code>eps</code>, <code>specialty</code>, <code>doctor</code>, <code>patient</code>,
            <code>appointment_status</code>, <code>appointment</code> y <code>task</code>.
            Las citas unen paciente + doctor + fecha/hora + motivo + estado.
          </figcaption>
        </figure>

        {/* Texto guía para explicar (lo puedes leer tal cual) */}
        <details>
          <summary>¿Cómo leer el ER? (clic)</summary>
          <ul className="list">
            <li><strong>patient</strong> pertenece a una <strong>eps</strong>.</li>
            <li><strong>doctor</strong> pertenece a una <strong>specialty</strong>.</li>
            <li><strong>appointment</strong> relaciona <em>patient</em> y <em>doctor</em> con fecha/hora, motivo y estado.</li>
            <li><strong>task</strong> son tareas asociadas al paciente (userId) para la simulación CRUD.</li>
          </ul>
        </details>
      </section>

      {/* ================== DESCRIPCIÓN ================== */}
      <section className="card">
        <h2>Descripción del proyecto</h2>
        <p>
          “Gestión de Citas” es un sistema académico del sector salud que permite registrar pacientes y doctores,
          y agendar citas médicas con un estado controlado (pendiente, confirmada, etc.). El modelo separa catálogos
          (EPS, especialidades, estados) de entidades principales (paciente, doctor) y centraliza las interacciones
          en <code>appointment</code>. Para la simulación de flujo de usuario se añadió <code>task</code>, donde
          se registran tareas ligadas a un <em>userId</em> (el <code>patient_id</code>).
        </p>
      </section>

      {/* ================== CRUD (CAPTURAS) ================== */}
      <section className="grid">
        <article className="card">
          <h3>Insert — Tarea asociada a un userId (patient_id)</h3>
          {/* 👉 Reemplaza /insert.png con tu captura */}
          <img className="shot shot--native" src="/insert.png" alt="Evidencia INSERT" />
          <p className="note">“Creamos una tarea: <code>task(patient_id, titulo, detalle)</code> con estado por defecto <code>PENDIENTE</code>.”</p>
        </article>

        <article className="card">
          <h3>Update — Cambiar estado de la tarea</h3>
          {/* 👉 Reemplaza /update.png con tu captura */}
          <img className="shot shot--native" src="/update.png" alt="Evidencia UPDATE" />
          <p className="note">“Actualizamos <code>estado</code> a <code>EN_PROGRESO</code> o <code>HECHA</code> y se refresca <code>updated_at</code> por trigger.”</p>
        </article>

        <article className="card">
          <h3>Delete — Eliminar tarea</h3>
          {/* 👉 Reemplaza /delete.png con tu captura */}
          <img className="shot shot--native" src="/delete.png" alt="Evidencia DELETE" />
          <p className="note">“Eliminamos una tarea que ya no se necesita (o podríamos implementar borrado lógico).”</p>
        </article>
      </section>

      {/* ================== DESPLIEGUE ================== */}
      <section className="card">
        <h2>Despliegue</h2>
        <p>
          Link en Render:{" "}
          {/* 👉 cuando tengas tu URL real, reemplaza el # */}
          <a href="#" target="_blank" rel="noreferrer">Próximamente</a>
        </p>
        <p className="muted">(Compartiré el enlace por WhatsApp del grupo.)</p>
      </section>

      {/* ================== PIE ================== */}
      <footer className="footer">
        <small>Proyecto académico — Gestión de Citas · v1.0</small>
      </footer>
    </main>
  )
}
