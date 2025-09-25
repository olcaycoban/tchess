import React from 'react'
import { Clock, Target, TrendingUp, Users } from 'lucide-react'

const GameStats = ({ 
  moveHistory, 
  gameStatus, 
  currentPlayer, 
  gameStartTime,
  capturedPieces = { white: [], black: [] }
}) => {
  const getGameDuration = () => {
    if (!gameStartTime) return '0:00'
    const duration = Math.floor((Date.now() - gameStartTime) / 1000)
    const minutes = Math.floor(duration / 60)
    const seconds = duration % 60
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const getPlayerStats = (color) => {
    const playerMoves = moveHistory.filter(move => move.player === color)
    const captures = playerMoves.filter(move => move.captured).length
    return { moves: playerMoves.length, captures }
  }

  const whiteStats = getPlayerStats('white')
  const blackStats = getPlayerStats('black')

  const getStatusColor = () => {
    switch (gameStatus) {
      case 'check': return 'text-red-600 bg-red-50'
      case 'checkmate': 
      case 'stalemate': return 'text-green-600 bg-green-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getStatusText = () => {
    switch (gameStatus) {
      case 'playing': return 'Oyun Devam Ediyor'
      case 'check': return 'Şah!'
      case 'checkmate': return 'Şah Mat!'
      case 'stalemate': return 'Pat!'
      default: return gameStatus
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-semibold text-amber-900 mb-4 flex items-center gap-2">
        <TrendingUp size={20} />
        Oyun İstatistikleri
      </h3>
      
      <div className="space-y-4">
        {/* Oyun durumu */}
        <div className="flex items-center justify-between p-3 rounded-lg border">
          <div className="flex items-center gap-2">
            <Target size={16} className="text-amber-600" />
            <span className="font-medium">Durum:</span>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor()}`}>
            {getStatusText()}
          </span>
        </div>

        {/* Süre */}
        <div className="flex items-center justify-between p-3 rounded-lg border">
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-amber-600" />
            <span className="font-medium">Süre:</span>
          </div>
          <span className="font-mono text-lg">{getGameDuration()}</span>
        </div>

        {/* Sıradaki oyuncu */}
        <div className="flex items-center justify-between p-3 rounded-lg border">
          <div className="flex items-center gap-2">
            <Users size={16} className="text-amber-600" />
            <span className="font-medium">Sıra:</span>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            currentPlayer === 'white' ? 'bg-gray-100 text-gray-800' : 'bg-gray-800 text-white'
          }`}>
            {currentPlayer === 'white' ? 'Beyaz' : 'Siyah'}
          </span>
        </div>

        {/* Oyuncu istatistikleri */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 rounded-lg bg-gray-50 border">
            <h4 className="font-semibold text-gray-800 mb-2 text-center">Beyaz</h4>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Hamle:</span>
                <span className="font-medium">{whiteStats.moves}</span>
              </div>
              <div className="flex justify-between">
                <span>Alma:</span>
                <span className="font-medium">{whiteStats.captures}</span>
              </div>
            </div>
          </div>
          
          <div className="p-3 rounded-lg bg-gray-800 text-white border">
            <h4 className="font-semibold mb-2 text-center">Siyah</h4>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Hamle:</span>
                <span className="font-medium">{blackStats.moves}</span>
              </div>
              <div className="flex justify-between">
                <span>Alma:</span>
                <span className="font-medium">{blackStats.captures}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Toplam istatistikler */}
        <div className="pt-4 border-t">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex justify-between">
              <span>Toplam Hamle:</span>
              <span className="font-medium">{moveHistory.length}</span>
            </div>
            <div className="flex justify-between">
              <span>Toplam Alma:</span>
              <span className="font-medium">
                {moveHistory.filter(move => move.captured).length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GameStats
