import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Upload, FileText, Trash2, Eye } from 'lucide-react'
import { cn, isValidMatrix } from '@/utils'
import type { MatrixData } from '@/types'

interface MatrixAnalyzerProps {
  onAnalyzeMatrix: (matrix: MatrixData) => void
  isLoading?: boolean
}

const MatrixAnalyzer: React.FC<MatrixAnalyzerProps> = ({ onAnalyzeMatrix, isLoading = false }) => {
  const [matrixInput, setMatrixInput] = useState('')
  const [error, setError] = useState('')
  const [parsedMatrix, setParsedMatrix] = useState<MatrixData | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const parseMatrixFromText = (text: string): MatrixData | null => {
    try {
      // Limpiar y normalizar el texto
      const cleanText = text.trim()
      if (!cleanText) return null

      // Intentar parsear como JSON primero
      try {
        const jsonMatrix = JSON.parse(cleanText)
        if (isValidMatrix(jsonMatrix)) {
          return jsonMatrix
        }
      } catch {
        // No es JSON, continuar con parsing manual
      }

      // Parsear formato manual (líneas separadas por saltos de línea, elementos por espacios/comas)
      const lines = cleanText.split('\n').filter(line => line.trim())
      if (lines.length === 0) return null

      const matrix: MatrixData = []
      for (const line of lines) {
        // Separar por espacios, comas, o tabs
        const elements = line.trim().split(/[,\s\t]+/).filter(el => el.trim())
        const row = elements.map(el => {
          const num = parseFloat(el)
          if (isNaN(num)) throw new Error(`Elemento inválido: ${el}`)
          return num
        })
        matrix.push(row)
      }

      if (!isValidMatrix(matrix)) {
        throw new Error('La matriz no es cuadrada o contiene elementos inválidos')
      }

      return matrix
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error al parsear matriz')
    }
  }

  const handleInputChange = (value: string) => {
    setMatrixInput(value)
    setError('')
    setParsedMatrix(null)

    if (value.trim()) {
      try {
        const matrix = parseMatrixFromText(value)
        if (matrix) {
          setParsedMatrix(matrix)
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al parsear matriz')
      }
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const content = e.target?.result as string
      if (content) {
        handleInputChange(content)
      }
    }
    reader.readAsText(file)
  }

  const handleAnalyze = () => {
    if (!parsedMatrix) {
      setError('No hay una matriz válida para analizar')
      return
    }

    onAnalyzeMatrix(parsedMatrix)
  }

  const handleClear = () => {
    setMatrixInput('')
    setError('')
    setParsedMatrix(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const exampleMatrices = [
    {
      name: "Matriz 3×3 Identidad",
      data: "[[1,0,0],[0,1,0],[0,0,1]]"
    },
    {
      name: "Matriz 2×2 Simple",
      data: "1 0\n0 1"
    },
    {
      name: "Matriz 4×4 Personalizada",
      data: "2 0 0 0\n0 2 0 0\n0 0 2 0\n0 0 0 2"
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
    >
      <div className="card-header">
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
          <Eye className="w-5 h-5 mr-2 text-purple-600" />
          Analizador de Matrices
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Analiza matrices existentes y obtén estadísticas detalladas
        </p>
      </div>

      <div className="space-y-6">
        {/* Input de matriz */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Ingresa tu Matriz
          </label>
          <div className="relative">
            <textarea
              value={matrixInput}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder="Ingresa tu matriz aquí...

Formatos soportados:
• JSON: [[1,0],[0,1]]
• Filas separadas:
  1 0
  0 1"
              className={cn(
                "input-field min-h-[120px] resize-y",
                error && "border-error-500 focus:ring-error-500"
              )}
              disabled={isLoading}
            />
            <div className="absolute top-2 right-2 flex space-x-1">
              <input
                ref={fileInputRef}
                type="file"
                accept=".txt,.json,.csv"
                onChange={handleFileUpload}
                className="hidden"
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="p-1 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 transition-colors"
                title="Cargar desde archivo"
              >
                <Upload className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                type="button"
                onClick={handleClear}
                className="p-1 text-gray-400 hover:text-error-600 dark:text-gray-500 dark:hover:text-error-400 transition-colors"
                title="Limpiar"
              >
                <Trash2 className="w-4 h-4" />
              </motion.button>
            </div>
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm text-error-600 dark:text-error-400 mt-1"
            >
              {error}
            </motion.p>
          )}

          {parsedMatrix && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 p-2 bg-success-50 dark:bg-success-900/20 rounded border border-success-200 dark:border-success-800"
            >
              <p className="text-sm text-success-700 dark:text-success-300">
                ✅ Matriz {parsedMatrix.length}×{parsedMatrix[0]?.length} detectada correctamente
              </p>
            </motion.div>
          )}
        </div>

        {/* Ejemplos rápidos */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Ejemplos Rápidos
          </label>
          <div className="space-y-2">
            {exampleMatrices.map((example, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="button"
                onClick={() => handleInputChange(example.data)}
                className="w-full text-left p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-gray-300 dark:hover:border-gray-600 bg-white dark:bg-gray-700/50 transition-colors"
                disabled={isLoading}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {example.name}
                  </span>
                  <FileText className="w-4 h-4 text-gray-400" />
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400 mt-1 font-mono">
                  {example.data.length > 30 ? `${example.data.substring(0, 30)}...` : example.data}
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Botón de análisis */}
        <motion.button
          type="button"
          onClick={handleAnalyze}
          disabled={isLoading || !parsedMatrix}
          className={cn(
            "w-full button-primary flex items-center justify-center space-x-2",
            (isLoading || !parsedMatrix) && "opacity-50 cursor-not-allowed"
          )}
          whileHover={{ scale: (isLoading || !parsedMatrix) ? 1 : 1.02 }}
          whileTap={{ scale: (isLoading || !parsedMatrix) ? 1 : 0.98 }}
        >
          {isLoading ? (
            <>
              <div className="loading-spinner w-4 h-4"></div>
              <span>Analizando...</span>
            </>
          ) : (
            <>
              <Eye className="w-4 h-4" />
              <span>
                Analizar Matriz
                {parsedMatrix && ` ${parsedMatrix.length}×${parsedMatrix[0]?.length}`}
              </span>
            </>
          )}
        </motion.button>

        {/* Información sobre formatos */}
        <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
          <h4 className="text-sm font-medium text-purple-800 dark:text-purple-200 mb-2">
            📋 Formatos Soportados
          </h4>
          <div className="text-xs text-purple-700 dark:text-purple-300 space-y-1">
            <p><strong>JSON:</strong> [[1,0,0],[0,1,0],[0,0,1]]</p>
            <p><strong>Filas separadas:</strong> Una fila por línea, elementos separados por espacios o comas</p>
            <p><strong>Archivos:</strong> Soporta .txt, .json, .csv</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default MatrixAnalyzer