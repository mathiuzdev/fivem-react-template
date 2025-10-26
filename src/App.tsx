import { useState } from 'react'
import { useNuiEvent } from './hooks/useNuiEvent'
import { fetchNui } from './utils/fetchNui'

function App() {
  const [visible, setVisible] = useState(false)

  useNuiEvent('setVisible', (data: { status: boolean }) => {
    setVisible(data.status)
  })

  const handleClose = () => {
    fetchNui('hideFrame')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg p-8 shadow-2xl max-w-md w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          FiveM React UI
        </h1>
        <p className="text-gray-600 mb-6">
          Template con Vite, React, TypeScript y Tailwind CSS
        </p>
        <button
          onClick={handleClose}
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition-colors"
        >
          Cerrar
        </button>
      </div>
    </div>
  )
}

export default App