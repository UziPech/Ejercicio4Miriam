import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Download, 
  Copy, 
  BarChart3, 
  Grid, 
  Calculator,
  Clock,
  Hash,
  Zap,
  CheckCircle,
  XCircle
} from 'lucide-react'
import toast from 'react-hot-toast'
import { cn, formatDate, copyToClipboard, downloadAsFile, formatMatrix } from '@/utils'
import type { MatrixCreationResult } from '@/types'

interface MatrixDisplayProps {
  matrix: MatrixCreationResult
}

const MatrixDisplay: React.FC<MatrixDisplayProps> = ({ matrix }) => {
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null)
  const [showStats, setShowStats] = useState(true)

  // Calcular estadísticas adicionales
  const stats = useMemo(() => {
    const { matrix: data, size, diagonalSum, totalElements } = matrix
    const nonDiagonalSum = data.reduce((sum, row, i) =>
      sum + row.reduce((rowSum, cell, j) => rowSum + (i !== j ? cell : 0), 0), 0
    )
    
    const diagonalElements = data.map((row, i) => row[i] || 0)
    const isIdentity = diagonalElements.every(el => el === 1) && nonDiagonalSum === 0
    const isZero = diagonalSum === 0 && nonDiagonalSum === 0
    
    return {
      nonDiagonalSum,
      diagonalElements,
      nonDiagonalElements: totalElements - size,
      isIdentity,
      isZero,
      sparsity: ((totalElements - diagonalSum) / totalElements) * 100
    }
  }, [matrix])

  const handleCellClick = (row: number, col: number) => {
    setSelectedCell(selectedCell?.row === row && selectedCell?.col === col ? null : { row, col })
  }

  const handleCopyMatrix = async () => {
    const matrixText = JSON.stringify(matrix.matrix, null, 2)
    const success = await copyToClipboard(matrixText)
    
    if (success) {
      toast.success('Matriz copiada al portapapeles')
    } else {
      toast.error('Error al copiar matriz')
    }
  }

  const handleDownloadMatrix = () => {
    const matrixText = formatMatrix(matrix.matrix, { padding: 3, separator: ' ' })
    const timestamp = new Date().toISOString().slice(0, 19).replace(/[:.]/g, '-')
    const filename = `matriz-${matrix.size}x${matrix.size}-${timestamp}.txt`
    
    const content = `Matriz Diagonal ${matrix.size}×${matrix.size}
Generada: ${formatDate(new Date())}
Suma diagonal: ${matrix.diagonalSum}
Total elementos: ${matrix.totalElements}

${matrixText}

Formato JSON:
${JSON.stringify(matrix.matrix, null, 2)}`

    downloadAsFile(content, filename)
    toast.success('Matriz descargada exitosamente')
  }

  const getCellColor = (row: number, col: number, value: number) => {
    const isDiagonal = row === col
    const isSelected = selectedCell?.row === row && selectedCell?.col === col
    
    if (isSelected) return 'bg-blue-200 dark:bg-blue-800 border-blue-400 dark:border-blue-500'
    if (isDiagonal && value === 1) return 'matrix-cell-diagonal'
    if (isDiagonal) return 'bg-yellow-100 dark:bg-yellow-900 border-yellow-300 dark:border-yellow-600'
    if (value !== 0) return 'bg-red-100 dark:bg-red-900 border-red-300 dark:border-red-600'
    return 'bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600'
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="card"
    >
      {/* Header */}
      <div className="card-header">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
              <Grid className="w-5 h-5 mr-2 text-green-600" />
              Matriz {matrix.size}×{matrix.size}
              {stats.isIdentity && (
                <span className="ml-2 px-2 py-1 text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full">
                  Identidad
                </span>
              )}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Creada: {formatDate(matrix.metadata.createdAt)}
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowStats(!showStats)}
              className="p-2 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
              title="Mostrar/Ocultar estadísticas"
            >
              <BarChart3 className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleCopyMatrix}
              className="p-2 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
              title="Copiar matriz"
            >
              <Copy className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleDownloadMatrix}
              className="p-2 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
              title="Descargar matriz"
            >
              <Download className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Visualización de la matriz */}
        <div className="lg:col-span-2">
          <div className="flex flex-col items-center">
            <div className="matrix-container overflow-auto max-w-full">
              <div 
                className="inline-grid gap-1 p-2"
                style={{ 
                  gridTemplateColumns: `repeat(${matrix.size}, 1fr)`,
                  maxHeight: '500px'
                }}
              >
                {matrix.matrix.map((row, i) =>
                  row.map((cell, j) => (
                    <motion.button
                      key={`${i}-${j}`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: (i * matrix.size + j) * 0.01, duration: 0.2 }}
                      whileHover={{ scale: 1.1, zIndex: 10 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleCellClick(i, j)}
                      className={cn(
                        "matrix-cell text-sm font-mono relative",
                        getCellColor(i, j, cell)
                      )}
                      title={`Posición [${i}, ${j}] = ${cell}`}
                    >
                      {cell}
                      {selectedCell?.row === i && selectedCell?.col === j && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute inset-0 border-2 border-blue-500 rounded pointer-events-none"
                        />
                      )}
                    </motion.button>
                  ))
                )}
              </div>
            </div>

            {/* Información de celda seleccionada */}
            <AnimatePresence>
              {selectedCell && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800"
                >
                  <p className="text-sm text-blue-800 dark:text-blue-200">
                    <strong>Celda seleccionada:</strong> [{selectedCell.row}, {selectedCell.col}] = {matrix.matrix[selectedCell.row]?.[selectedCell.col]}
                  </p>
                  <p className="text-xs text-blue-600 dark:text-blue-300 mt-1">
                    {selectedCell.row === selectedCell.col ? 'Elemento diagonal' : 'Elemento no diagonal'}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Panel de estadísticas */}
        <AnimatePresence>
          {showStats && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              {/* Estadísticas básicas */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3 flex items-center">
                  <Calculator className="w-4 h-4 mr-2" />
                  Estadísticas
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center">
                      <Grid className="w-3 h-3 mr-1" />
                      Dimensión:
                    </span>
                    <span className="font-mono text-sm">{matrix.size}×{matrix.size}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center">
                      <Hash className="w-3 h-3 mr-1" />
                      Total elementos:
                    </span>
                    <span className="font-mono text-sm">{matrix.totalElements}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center">
                      <Zap className="w-3 h-3 mr-1" />
                      Suma diagonal:
                    </span>
                    <span className="font-mono text-sm">{matrix.diagonalSum}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Suma no diagonal:</span>
                    <span className="font-mono text-sm">{stats.nonDiagonalSum}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      Sparsity:
                    </span>
                    <span className="font-mono text-sm">{stats.sparsity.toFixed(1)}%</span>
                  </div>
                </div>
              </div>

              {/* Propiedades de la matriz */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                  Propiedades
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Matriz identidad:</span>
                    <span className="flex items-center">
                      {stats.isIdentity ? (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-500" />
                      )}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Matriz cero:</span>
                    <span className="flex items-center">
                      {stats.isZero ? (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-500" />
                      )}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Simétrica:</span>
                    <span className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Elementos diagonales */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                  Diagonal Principal
                </h4>
                <div className="flex flex-wrap gap-1">
                  {stats.diagonalElements.map((element, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 text-xs font-mono bg-white dark:bg-gray-600 border rounded"
                    >
                      {element}
                    </span>
                  ))}
                </div>
              </div>

              {/* Metadatos */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                  Información
                </h4>
                <div className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
                  <p>Elementos diagonales: {matrix.metadata.diagonalElements}</p>
                  <p>Elementos no diagonales: {matrix.metadata.nonDiagonalElements}</p>
                  <p>Creado: {formatDate(matrix.metadata.createdAt)}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default MatrixDisplay