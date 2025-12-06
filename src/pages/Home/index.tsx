import './style.css'
import Lixo from '../../img/lixocolor.png'
import { useState } from 'react'
import { registrarUsuario } from '../../services/api'

function Home() {

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const user = [
    {
      id: '12355',
      name: 'Rafael',
      age: 32,
      email: 'rafa@gmail.com',
    },
    {
      id: '12355123',
      name: 'Brenda',
      age: 21,
      email: 'brenda@gmail.com',
    },
  ];

  const cadastrar = async () => {
    try {
      await registrarUsuario({
        name: nome,
        email: email,
        password: senha
      });

      alert("Usuário cadastrado com sucesso!");
    } catch (error) {
      alert("Erro ao cadastrar usuário");
      console.log(error);
    }
  };

  const deleteUser = (id: string) => {
    console.log("Usuário removido:", id);
  };

  return (
    <div className='container'>
      <form>

        <h1> Cadastro de Usuarios</h1>

        <input
          placeholder='Nome'
          name='nome'
          type='text'
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <input
          placeholder='E-mail'
          name='email'
          type='email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder='Senha'
          name='senha'
          type='password'
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />


        <button type='button' onClick={cadastrar}>Cadastrar</button>
      </form>

      {user.map((user) => (
        <div key={user.id} className='card'>
          <div>
            <p>Nome: <span> {user.name}</span></p>
            <p>Email <span> {user.email}</span></p>
          </div>
          <button onClick={() => deleteUser(user.id)}>
            <img src={Lixo} style={{ width: "80px", height: "auto" }} />
          </button>
        </div>
      ))}
    </div>
  )
}

export default Home
