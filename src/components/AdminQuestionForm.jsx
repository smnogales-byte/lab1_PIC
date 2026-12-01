const AdminQuestionForm = () => (
  <form className="admin-question-form">
    <div>
      <label htmlFor="admin-question-text">Texto</label>
      <input type="text" id="admin-question-text" name="text" />
    </div>
    <div>
      <label htmlFor="admin-question-type">Tipo</label>
      <select id="admin-question-type" name="type">
        <option value="single">Opción única</option>
        <option value="text">Texto libre</option>
      </select>
    </div>
    <div>
      <label htmlFor="admin-question-options">Opciones</label>
      <textarea
        id="admin-question-options"
        name="options"
        rows={4}
        aria-describedby="admin-question-options-help"
      />
      <p id="admin-question-options-help">Escribe una opción por línea.</p>
    </div>
    <div>
      <input type="checkbox" id="admin-question-required" name="required" />
      <label htmlFor="admin-question-required">Obligatoria</label>
    </div>
    <button type="button">Agregar pregunta</button>
  </form>
);

export default AdminQuestionForm;
