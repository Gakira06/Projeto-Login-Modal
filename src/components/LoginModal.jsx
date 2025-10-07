import { useState } from "react";

// se o modal não estiver aberto não renderiza nada
const LoginModal = ({ isOpen, onClose }) => {
  // HOOK - useState - manipula o estado da variavel
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  // função handleSubmit

  const handleSubmit = (e) => {
    e.preventDefault(); // previne que a pagina seja recarregada automaticamente
    if (email === "admin@gmail.com" && senha === "123456") {
      alert("Login realizado com sucesso");
      onClose(); // fecha o modal
    } else {
      setError("usuario e senha inválidos");
    }
  };

  return (
    // metodo que fecha o modal ao clicar fora
    <div
      onClick={onClose}
      className="fixed z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop:-blur-sm"
    >
      {/*metodo que impede o clique no modal ao fechar o modal  */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-2xl p-8 max-w-lg w-full m-4 transform transition-all duration-300 scale-100 ease-out"
      >
        <div className="flex justify-between items-center border-b pb-4 mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Acesse sua Conta</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-3xl "
          >
            &times;
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="shadow appearance-none border rounded w-full py-2 px-3"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Senha
            </label>
            <input
              id="senha"
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="shadow appearance-none border rounded w-full py-2 px-3"
            />
          </div>
          {error && (
            <p className="text-red-600 text-sm mb-4 text-center">{error}</p>
          )}
          <div className="flex items-center justify-between">
            <button className="w-full bg-blue-700 hover:bg-blue-400 text-white py-4 px-3 rounded">
              Entrar</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;