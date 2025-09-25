import React from 'react'
import { Button } from '@/components/ui/button.jsx'
import { RotateCcw, Home, BookOpen, Play, Pause } from 'lucide-react'

const GameControls = ({ 
  onNewGame, 
  onShowRules, 
  onMainMenu, 
  gameStatus, 
  moveHistory,
  onUndoMove,
  canUndo = false,
  gameMode = 'multiplayer',
  aiDifficulty = 'medium'
}) => {
  return (
    <div className="space-y-3">
      {/* Oyun modu bilgisi */}
      <div className="text-center text-sm text-gray-600">
        <span className="font-medium">
          {gameMode === 'singleplayer' ? 
            `🤖 AI'ya Karşı (${aiDifficulty === 'easy' ? 'Kolay' : aiDifficulty === 'medium' ? 'Orta' : 'Zor'})` : 
            '👥 İki Kişilik Oyun'
          }
        </span>
      </div>
      
      <div className="flex flex-wrap gap-2 justify-center">
        <Button 
          onClick={onNewGame}
          variant="outline"
          size="sm"
          className="border-amber-600 text-amber-600 hover:bg-amber-50 flex items-center gap-2"
        >
          <RotateCcw size={16} />
          Yeniden Başla
        </Button>
      
      {canUndo && moveHistory.length > 0 && (
        <Button 
          onClick={onUndoMove}
          variant="outline"
          size="sm"
          className="border-blue-600 text-blue-600 hover:bg-blue-50 flex items-center gap-2"
          disabled={gameStatus === 'checkmate' || gameStatus === 'stalemate'}
        >
          <RotateCcw size={16} />
          Geri Al
        </Button>
      )}
      
      <Button 
        onClick={onShowRules}
        variant="outline"
        size="sm"
        className="border-purple-600 text-purple-600 hover:bg-purple-50 flex items-center gap-2"
      >
        <BookOpen size={16} />
        Kurallar
      </Button>
      
      <Button 
        onClick={onMainMenu}
        variant="outline"
        size="sm"
        className="border-gray-600 text-gray-600 hover:bg-gray-50 flex items-center gap-2"
      >
        <Home size={16} />
        Ana Menü
      </Button>
      </div>
    </div>
  )
}

export default GameControls
