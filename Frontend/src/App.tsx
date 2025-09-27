import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import { Calculator, Grid3x3, Sparkles, Github, ExternalLink } from 'lucide-react'
import MatrixGenerator from './components/MatrixGenerator'
import MatrixDisplay from './components/MatrixDisplay'
import MatrixAnalyzer from './components/MatrixAnalyzer'
import { useMatrix } from './hooks/useMatrix'
import { cn } from './utils'
import type { MatrixCreationResult } from './types'

function App() {
  const [activeTab, setActiveTab] = useState<'generator' | 'analyzer'>('generator')
  const [isLoading, setIsLoading] = useState(true)
  const {
    matrices,
    selectedMatrix,
    isLoading: matrixLoading,
    error,
    createMatrix,
    analyzeMatrix,
    clearError
  } = useMatrix()

  // Simular carga inicial
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  // Manejar errores
  useEffect(() => {
    if (error) {
      toast.error(error)
      clearError()
    }
  }, [error, clearError])

  const handleCreateMatrix = async (size: number) => {
    try {
      await createMatrix(size)
      toast.success(`¡Matriz ${size}x${size} creada exitosamente!`)
    } catch (err) {
      // Error ya manejado por useMatrix
    }
  }

  const handleAnalyzeMatrix = async (matrix: number[][]) => {
    try {
      await analyzeMatrix(matrix)
      toast.success('¡Matriz analizada exitosamente!')
    } catch (err) {
      // Error ya manejado por useMatrix
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-blue-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="loading-spinner w-12 h-12 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300">
            Cargando Generador de Matrices...
          </h2>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-blue-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="container-responsive py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-3"
            >
              <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
                <Grid3x3 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gradient">Matrix Generator</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Generador Profesional de Matrices Diagonales
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-2"
            >
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="http://localhost:3000/api/info"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
              >
                <ExternalLink className="w-5 h-5" />
              </a>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white/60 dark:bg-gray-800/60 backdrop-blur border-b border-gray-200 dark:border-gray-700">
        <div className="container-responsive">
          <div className="flex space-x-8">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab('generator')}
              className={cn(
                "flex items-center space-x-2 px-4 py-3 border-b-2 transition-all duration-200",
                activeTab === 'generator'
                  ? "border-blue-500 text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/20"
                  : "border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
              )}
            >
              <Calculator className="w-5 h-5" />
              <span className="font-medium">Generador</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab('analyzer')}
              className={cn(
                "flex items-center space-x-2 px-4 py-3 border-b-2 transition-all duration-200",
                activeTab === 'analyzer'
                  ? "border-blue-500 text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/20"
                  : "border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
              )}
            >
              <Sparkles className="w-5 h-5" />
              <span className="font-medium">Analizador</span>
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container-responsive py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Panel izquierdo - Controles */}
          <div className="lg:col-span-1">
            <AnimatePresence mode="wait">
              {activeTab === 'generator' ? (
                <motion.div
                  key="generator"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <MatrixGenerator
                    onCreateMatrix={handleCreateMatrix}
                    isLoading={matrixLoading}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="analyzer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <MatrixAnalyzer
                    onAnalyzeMatrix={handleAnalyzeMatrix}
                    isLoading={matrixLoading}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Panel derecho - Visualización */}
          <div className="lg:col-span-2">
            <AnimatePresence>
              {selectedMatrix && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <MatrixDisplay matrix={selectedMatrix} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Lista de matrices creadas */}
            {matrices.length > 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 card"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  Matrices Creadas ({matrices.length})
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-60 overflow-y-auto custom-scrollbar">
                  {matrices.map((matrix, index) => (
                    <motion.button
                      key={`${matrix.size}-${index}`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveTab('generator')}
                      className={cn(
                        "p-3 rounded-lg border transition-all duration-200 text-left",
                        selectedMatrix === matrix
                          ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                          : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 bg-white dark:bg-gray-800"
                      )}
                    >
                      <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {matrix.size}×{matrix.size}
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">
                        Suma: {matrix.diagonalSum}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white/80 dark:bg-gray-800/80 backdrop-blur border-t border-gray-200 dark:border-gray-700 mt-16">
        <div className="container-responsive py-6">
          <div className="text-center text-sm text-gray-600 dark:text-gray-400">
            <p>© 2025 Matrix Generator - Desarrollado por Expert Senior Developer Team</p>
            <p className="mt-1">Aplicación profesional para generación de matrices diagonales</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App