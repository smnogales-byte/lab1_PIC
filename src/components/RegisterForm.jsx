const RegisterForm = () => (
  <form className="register-form">
    <div>
      <label htmlFor="register-name">Nombre</label>
      <input type="text" id="register-name" name="name" />
    </div>
    <div>
      <label htmlFor="register-email">Correo</label>
      <input
        type="email"
        id="register-email"
        name="email"
        aria-describedby="register-email-help"
      />
      <p id="register-email-help">Usa tu correo institucional @espe.edu.ec.</p>
    </div>
    <div>
      <label htmlFor="register-career">Carrera</label>
      <input type="text" id="register-career" name="career" />
    </div>
    <button type="button">Registrarme</button>
  </form>
);

export default RegisterForm;
