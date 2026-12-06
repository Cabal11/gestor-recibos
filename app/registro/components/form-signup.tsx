"use client";
import { SignUp } from "@/lib/auth";
import { useState } from "react";

function FormSignUp() {
  const [name, setName] = useState("");
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmitSignUp = async () => {
    console.log("Usuario:", user);
    console.log("Password:", password);

    
    console.log(await SignUp(name, user, password));
  };
  return (
    <div>
      <h2>Registrarse</h2>

      <form
        onSubmit={(e) => {
          handleSubmitSignUp();
          e.preventDefault();
        }}
      >
        <div>
          <label>Nombre:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ingrese su usuario"
          />
        </div>
        <div>
          <label>Correo:</label>
          <input
            type="text"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            placeholder="Ingrese su correo"
          />
        </div>

        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Ingrese su contraseña"
          />
        </div>

        <button type="submit">Registrar</button>
      </form>
    </div>
  );
}

export default FormSignUp;
