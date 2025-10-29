import { useState } from "react";

import "./App.css";

function App(e) {
  const [email, setEmail] = useState();
  const [senha, setSenha] = useState();

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Email do usuário: ", email);
    console.log("Senha do usuário: ", senha);
  };

  return (
    <section>
      <h2>Login</h2>
      <div>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            name="email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            placeholder="E-mail"
          />
          <input
            type="password"
            name="senha"
            onChange={(e) => setSenha(e.target.value)}
            value={senha}
            placeholder="Senha"
          />
          <button>Login</button>
        </form>
      </div>
    </section>
  );
}

export default App;
