import React, { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { ChevronDown, ChevronUp, Download, Copy } from 'lucide-react'

const MoveHistory = ({ moveHistory, onMoveClick }) => {
  const [isExpanded, setIsExpanded] = useState(true)
  const [showAll, setShowAll] = useState(false)

  const displayMoves = showAll ? moveHistory : moveHistory.slice(-10)

  const exportMoves = () => {
    const moveText = moveHistory.map((move, index) => 
      `${index + 1}. ${move.player === 'white' ? 'Beyaz' : 'Siyah'}: ${move.notation}${move.captured ? ` (${move.captured} alındı)` : ''}`
    ).join('\n')
    
    const blob = new Blob([moveText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'timur-satranci-hamleleri.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  const copyMoves = async () => {
    const moveText = moveHistory.map((move, index) => 
      `${index + 1}. ${move.player === 'white' ? 'Beyaz' : 'Siyah'}: ${move.notation}${move.captured ? ` (${move.captured} alındı)` : ''}`
    ).join('\n')
    
    try {
      await navigator.clipboard.writeText(moveText)
      // Basit feedback - gerçek uygulamada toast notification kullanılabilir
      console.log('Hamle geçmişi panoya kopyalandı')
    } catch (err) {
      console.error('Kopyalama hatası:', err)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold text-amber-900">
          Hamle Geçmişi
        </h3>
        <div className="flex gap-2">
          {moveHistory.length > 0 && (
            <>
              <Button
                onClick={copyMoves}
                variant="outline"
                size="sm"
                className="border-gray-300 text-gray-600 hover:bg-gray-50"
              >
                <Copy size={14} />
              </Button>
              <Button
                onClick={exportMoves}
                variant="outline"
                size="sm"
                className="border-gray-300 text-gray-600 hover:bg-gray-50"
              >
                <Download size={14} />
              </Button>
            </>
          )}
          <Button
            onClick={() => setIsExpanded(!isExpanded)}
            variant="outline"
            size="sm"
            className="border-amber-300 text-amber-600 hover:bg-amber-50"
          >
            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </Button>
        </div>
      </div>
      
      {isExpanded && (
        <div className="space-y-2">
          {moveHistory.length === 0 ? (
            <p className="text-gray-500 text-sm text-center py-4">
              Henüz hamle yapılmadı
            </p>
          ) : (
            <>
              <div className="max-h-60 overflow-y-auto space-y-2">
                {displayMoves.map((move, index) => {
                  const actualIndex = showAll ? index : moveHistory.length - displayMoves.length + index
                  return (
                    <div 
                      key={actualIndex} 
                      className={`p-3 rounded-lg border transition-all duration-200 hover:bg-amber-50 cursor-pointer ${
                        move.player === 'white' ? 'border-l-4 border-l-gray-400' : 'border-l-4 border-l-gray-800'
                      }`}
                      onClick={() => onMoveClick && onMoveClick(actualIndex)}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-amber-800 text-sm">
                              {actualIndex + 1}. {move.player === 'white' ? 'Beyaz' : 'Siyah'}
                            </span>
                            {move.captured && (
                              <span className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-medium">
                                Alma
                              </span>
                            )}
                          </div>
                          <div className="font-mono text-sm text-gray-700">
                            {move.notation}
                          </div>
                          {move.captured && (
                            <div className="text-xs text-red-600 mt-1">
                              {move.captured} alındı
                            </div>
                          )}
                        </div>
                        <div className="text-xs text-gray-400 ml-2">
                          {new Date().toLocaleTimeString('tr-TR', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
              
              {moveHistory.length > 10 && (
                <div className="text-center pt-2 border-t">
                  <Button
                    onClick={() => setShowAll(!showAll)}
                    variant="outline"
                    size="sm"
                    className="border-amber-300 text-amber-600 hover:bg-amber-50"
                  >
                    {showAll ? 'Daha Az Göster' : `Tümünü Göster (${moveHistory.length})`}
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default MoveHistory
