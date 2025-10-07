
import { useState } from "react"
import LoginModal from "./components/LoginModal"


function App() {

  // HOOK-useState- vai controlar a visibilidade do modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  // função para abrir o modal
  const openModal = ()=>setIsModalOpen(true);

  // função para fechar o modal
  const closeModal = ()=>setIsModalOpen(false);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-amber-100 p-4">
        <h2 className="text-3xl font-bold mb-8">Sistema de Projetos</h2>

        <button onClick={openModal}
          className="px-6 py-3 bg-blue-900 text-white font-bold rounded-2xl shadow-md hover:bg-blue-600 transition duration-300"
        >
            Faça seu Login
        </button>
            {/* chamando o componente LoginModal */}
        <LoginModal isOpen={isModalOpen} onClose={closeModal}/>
    </div>
  )
}

export default App

