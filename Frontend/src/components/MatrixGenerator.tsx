import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, RotateCcw, Settings } from 'lucide-react'
import { cn, validateMatrixSize, CONSTANTS } from '@/utils'
import type { MatrixFormProps } from '@/types'

interface MatrixGeneratorProps {
  onCreateMatrix: (size: number) => void
  isLoading?: boolean
}

const MatrixGenerator: React.FC<MatrixGeneratorProps> = ({ onCreateMatrix, isLoading = false }) => {
  const [size, setSize] = useState<number>(CONSTANTS.DEFAULT_MATRIX_SIZE)
  const [error, setError] = useState<string>('')
  const [showAdvanced, setShowAdvanced] = useState(false)

  const handleSizeChange = (value: string) => {
    const numValue = parseInt(value, 10)
    setSize(numValue)
    
    if (value) {
      const validation = validateMatrixSize(numValue, CONSTANTS.MAX_MATRIX_SIZE)
      setError(validation.isValid ? '' : validation.error || '')
    } else {
      setError('')
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const validation = validateMatrixSize(size, CONSTANTS.MAX_MATRIX_SIZE)
    if (!validation.isValid) {
      setError(validation.error || 'Tamaño inválido')
      return
    }

    setError('')
    onCreateMatrix(size)
  }

  const predefinedSizes = [3, 4, 5, 8, 10, 15, 20]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
    >
      <div className="card-header">
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
          <Play className="w-5 h-5 mr-2 text-blue-600" />
          Generador de Matrices
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Crea matrices cuadradas con diagonal principal de unos
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Input de tamaño */}
        <div>
          <label htmlFor="matrixSize" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Tamaño de la Matriz
          </label>
          <input
            id="matrixSize"
            type="number"
            min="1"
            max={CONSTANTS.MAX_MATRIX_SIZE}
            value={size || ''}
            onChange={(e) => handleSizeChange(e.target.value)}
            className={cn(
              "input-field",
              error && "border-error-500 focus:ring-error-500"
            )}
            placeholder="Ingrese el tamaño (ej: 5)"
            disabled={isLoading}
          />
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm text-error-600 dark:text-error-400 mt-1"
            >
              {error}
            </motion.p>
          )}
        </div>

        {/* Tamaños predefinidos */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Tamaños Populares
          </label>
          <div className="grid grid-cols-4 gap-2">
            {predefinedSizes.map((predefSize) => (
              <motion.button
                key={predefSize}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => handleSizeChange(predefSize.toString())}
                className={cn(
                  "px-3 py-2 text-sm rounded-lg border transition-all duration-200",
                  size === predefSize
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300"
                    : "border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-400 dark:hover:border-gray-500"
                )}
                disabled={isLoading}
              >
                {predefSize}×{predefSize}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Configuraciones avanzadas */}
        <div>
          <motion.button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
            whileHover={{ scale: 1.02 }}
          >
            <Settings className="w-4 h-4 mr-1" />
            Configuraciones Avanzadas
            <motion.span
              animate={{ rotate: showAdvanced ? 180 : 0 }}
              className="ml-1"
            >
              ▼
            </motion.span>
          </motion.button>

          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ 
              height: showAdvanced ? 'auto' : 0, 
              opacity: showAdvanced ? 1 : 0 
            }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="mt-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg space-y-3">
              <div className="text-xs text-gray-600 dark:text-gray-400">
                <p>• Las matrices diagonales tienen 1s en la diagonal principal</p>
                <p>• Las demás posiciones contienen 0s</p>
                <p>• Tamaño máximo permitido: {CONSTANTS.MAX_MATRIX_SIZE}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Botón de crear */}
        <motion.button
          type="submit"
          disabled={isLoading || !!error || !size}
          className={cn(
            "w-full button-primary flex items-center justify-center space-x-2",
            (isLoading || !!error || !size) && "opacity-50 cursor-not-allowed"
          )}
          whileHover={{ scale: isLoading || !!error || !size ? 1 : 1.02 }}
          whileTap={{ scale: isLoading || !!error || !size ? 1 : 0.98 }}
        >
          {isLoading ? (
            <>
              <div className="loading-spinner w-4 h-4"></div>
              <span>Generando...</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              <span>Generar Matriz {size}×{size}</span>
            </>
          )}
        </motion.button>

        {/* Botón de reset */}
        <motion.button
          type="button"
          onClick={() => {
            setSize(CONSTANTS.DEFAULT_MATRIX_SIZE)
            setError('')
          }}
          className="w-full button-secondary flex items-center justify-center space-x-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          disabled={isLoading}
        >
          <RotateCcw className="w-4 h-4" />
          <span>Restablecer</span>
        </motion.button>
      </form>

      {/* Información útil */}
      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <h4 className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-2">
          💡 ¿Qué es una Matriz Diagonal?
        </h4>
        <div className="text-xs text-blue-700 dark:text-blue-300 space-y-1">
          <p>Una matriz diagonal es una matriz cuadrada donde:</p>
          <p>• Los elementos de la diagonal principal son 1</p>
          <p>• Todos los demás elementos son 0</p>
          <p>• También se conoce como matriz identidad</p>
        </div>
      </div>
    </motion.div>
  )
}

export default MatrixGenerator