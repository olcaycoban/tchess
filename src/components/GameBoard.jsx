import React, { useState, useEffect } from 'react'
import { 
  isValidMove, 
  getValidMoves, 
  getPieceColor, 
  getGameStatus, 
  isCitadel,
  BOARD_HEIGHT,
  BOARD_WIDTH 
} from '../utils/gameLogic.js'
import { findBestMove } from '../utils/aiPlayer.js'

// Taş türleri ve sembolleri
const PIECES = {
  // Beyaz taşlar (büyük harf)
  K: { name: 'Şah', symbol: '♔', color: 'white' },
  Q: { name: 'Vezir', symbol: '♕', color: 'white' },
  R: { name: 'Kale', symbol: '♖', color: 'white' },
  B: { name: 'Fil', symbol: '♗', color: 'white' },
  N: { name: 'At', symbol: '♘', color: 'white' },
  G: { name: 'Zürafa', symbol: '🦒', color: 'white' },
  C: { name: 'Deve', symbol: '🐫', color: 'white' },
  E: { name: 'Fil (Elephant)', symbol: '🐘', color: 'white' },
  W: { name: 'Savaş Motoru', symbol: '🏰', color: 'white' },
  F: { name: 'General', symbol: '👑', color: 'white' },
  P: { name: 'Piyon', symbol: '♙', color: 'white' },
  
  // Siyah taşlar (küçük harf)
  k: { name: 'Şah', symbol: '♚', color: 'black' },
  q: { name: 'Vezir', symbol: '♛', color: 'black' },
  r: { name: 'Kale', symbol: '♜', color: 'black' },
  b: { name: 'Fil', symbol: '♝', color: 'black' },
  n: { name: 'At', symbol: '♞', color: 'black' },
  g: { name: 'Zürafa', symbol: '🦒', color: 'black' },
  c: { name: 'Deve', symbol: '🐫', color: 'black' },
  e: { name: 'Fil (Elephant)', symbol: '🐘', color: 'black' },
  w: { name: 'Savaş Motoru', symbol: '🏰', color: 'black' },
  f: { name: 'General', symbol: '👑', color: 'black' },
  p: { name: 'Piyon', symbol: '♟', color: 'black' }
}

// Başlangıç taş dizilimi
const INITIAL_BOARD = [
  // 0. sıra (siyah arka sıra) - saray ile
  ['e', '', 'c', '', 'w', '', 'w', '', 'c', '', 'e'],
  // 1. sıra (siyah ana taşlar)
  ['r', 'n', 'b', 'g', 'f', 'k', 'q', 'g', 'b', 'n', 'r'],
  // 2. sıra (siyah piyonlar)
  ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
  // 3-6 sıralar (boş)
  ['', '', '', '', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', '', '', '', ''],
  // 7. sıra (beyaz piyonlar)
  ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
  // 8. sıra (beyaz ana taşlar)
  ['R', 'N', 'B', 'G', 'F', 'K', 'Q', 'G', 'B', 'N', 'R'],
  // 9. sıra (beyaz arka sıra) - saray ile
  ['E', '', 'C', '', 'W', '', 'W', '', 'C', '', 'E']
]

const GameBoard = ({ onMove, onGameStatusChange, gameMode = 'multiplayer', aiDifficulty = 'medium' }) => {
  const [board, setBoard] = useState(INITIAL_BOARD)
  const [selectedSquare, setSelectedSquare] = useState(null)
  const [validMoves, setValidMoves] = useState([])
  const [currentPlayer, setCurrentPlayer] = useState('white')
  const [gameStatus, setGameStatus] = useState('playing')
  const [lastMove, setLastMove] = useState(null)
  const [isAiThinking, setIsAiThinking] = useState(false)

  // Oyun durumunu kontrol et
  useEffect(() => {
    const status = getGameStatus(board, currentPlayer)
    setGameStatus(status)
    if (onGameStatusChange) {
      onGameStatusChange(status, currentPlayer)
    }
  }, [board, currentPlayer, onGameStatusChange])

  // AI hamle yapma
  useEffect(() => {
    if (gameMode === 'singleplayer' && currentPlayer === 'black' && 
        (gameStatus === 'playing' || gameStatus === 'check') && !isAiThinking) {
      setIsAiThinking(true)
      
      // AI'nin düşünme süresini simüle et
      setTimeout(() => {
        const aiMove = findBestMove(board, 'black', aiDifficulty)
        if (aiMove) {
          makeMove(aiMove.from[0], aiMove.from[1], aiMove.to[0], aiMove.to[1])
        }
        setIsAiThinking(false)
      }, 500 + Math.random() * 1000) // 0.5-1.5 saniye arası
    }
  }, [board, currentPlayer, gameMode, aiDifficulty, gameStatus, isAiThinking])

  // Kare tıklama işlemi
  const handleSquareClick = (row, col) => {
    if (gameStatus !== 'playing' && gameStatus !== 'check') return
    
    // Tek kişilik modda AI'nin sırası ise tıklamayı engelle
    if (gameMode === 'singleplayer' && currentPlayer === 'black') return

    if (selectedSquare) {
      const [fromRow, fromCol] = selectedSquare
      
      // Geçerli hamle mi kontrol et
      if (validMoves.some(([r, c]) => r === row && c === col)) {
        makeMove(fromRow, fromCol, row, col)
      }
      
      // Seçimi temizle
      setSelectedSquare(null)
      setValidMoves([])
    } else {
      // Taş seç
      const piece = board[row][col]
      if (piece && getPieceColor(piece) === currentPlayer) {
        setSelectedSquare([row, col])
        const moves = getValidMoves(board, row, col)
        setValidMoves(moves)
      }
    }
  }

  // Hamle yapma
  const makeMove = (fromRow, fromCol, toRow, toCol) => {
    if (!isValidMove(board, fromRow, fromCol, toRow, toCol)) {
      return false
    }
    
    const newBoard = board.map(row => [...row])
    const piece = newBoard[fromRow][fromCol]
    const capturedPiece = newBoard[toRow][toCol]
    
    // Hamleyi yap
    newBoard[toRow][toCol] = piece
    newBoard[fromRow][fromCol] = ''
    
    setBoard(newBoard)
    setLastMove({ from: [fromRow, fromCol], to: [toRow, toCol] })
    setCurrentPlayer(currentPlayer === 'white' ? 'black' : 'white')
    
    if (onMove) {
      onMove({ 
        from: [fromRow, fromCol], 
        to: [toRow, toCol], 
        piece,
        captured: capturedPiece,
        player: currentPlayer
      })
    }
    
    return true
  }

  // Kare stilini belirle
  const getSquareStyle = (row, col) => {
    const isLight = (row + col) % 2 === 0
    const isSelected = selectedSquare && selectedSquare[0] === row && selectedSquare[1] === col
    const isValidMove = validMoves.some(([r, c]) => r === row && c === col)
    const isLastMove = lastMove && 
      ((lastMove.from[0] === row && lastMove.from[1] === col) ||
       (lastMove.to[0] === row && lastMove.to[1] === col))
    const citadel = isCitadel(row, col)
    
    let baseStyle = 'w-10 h-10 md:w-12 md:h-12 border border-amber-800 flex items-center justify-center text-lg md:text-2xl cursor-pointer transition-all duration-200 hover:scale-105 relative '
    
    if (citadel) {
      baseStyle += 'bg-purple-200 border-purple-600 border-2 '
    } else if (isLight) {
      baseStyle += 'bg-amber-100 '
    } else {
      baseStyle += 'bg-amber-300 '
    }
    
    if (isSelected) {
      baseStyle += 'ring-4 ring-blue-500 bg-blue-200 '
    } else if (isValidMove) {
      baseStyle += 'ring-2 ring-green-400 bg-green-100 '
    } else if (isLastMove) {
      baseStyle += 'ring-2 ring-yellow-400 bg-yellow-100 '
    }
    
    return baseStyle
  }

  // Oyun durumu mesajı
  const getStatusMessage = () => {
    switch (gameStatus) {
      case 'check':
        return `${currentPlayer === 'white' ? 'Beyaz' : 'Siyah'} şah çekiyor!`
      case 'checkmate':
        return `Şah Mat! ${currentPlayer === 'white' ? 'Siyah' : 'Beyaz'} kazandı!`
      case 'stalemate':
        return `Pat! ${currentPlayer === 'white' ? 'Beyaz' : 'Siyah'} kazandı! (Timur satrancında pat kazanç)`
      default:
        return `Sıra: ${currentPlayer === 'white' ? 'Beyaz' : 'Siyah'}`
    }
  }

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className={`text-lg font-semibold p-2 rounded ${
        gameStatus === 'check' ? 'text-red-700 bg-red-100' :
        gameStatus === 'checkmate' || gameStatus === 'stalemate' ? 'text-green-700 bg-green-100' :
        'text-amber-900'
      }`}>
        {gameMode === 'singleplayer' ? (
          currentPlayer === 'white' ? '♔ Sizin Sıranız' : 
          isAiThinking ? '♚ AI Düşünüyor...' : '♚ AI Sırası'
        ) : (
          getStatusMessage()
        )}
      </div>
      
      {isAiThinking && (
        <div className="text-sm text-gray-600 animate-pulse">
          AI hamlesini hesaplıyor...
        </div>
      )}
      
      <div className="grid grid-cols-11 gap-0 border-4 border-amber-900 bg-amber-200 p-2 rounded-lg shadow-lg">
        {board.map((row, rowIndex) =>
          row.map((piece, colIndex) => {
            const citadel = isCitadel(rowIndex, colIndex)
            
            return (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={getSquareStyle(rowIndex, colIndex)}
                onClick={() => handleSquareClick(rowIndex, colIndex)}
                title={citadel ? 'Saray' : `${String.fromCharCode(97 + colIndex)}${10 - rowIndex}`}
              >
                {piece && PIECES[piece] ? (
                  <span className={`${
                    PIECES[piece].color === 'white' ? 'text-gray-800' : 'text-black'
                  } drop-shadow-lg select-none`}>
                    {PIECES[piece].symbol}
                  </span>
                ) : null}
                
                {citadel && (
                  <div className="absolute top-0 right-0 text-xs text-purple-800 font-bold">
                    S
                  </div>
                )}
                
                {validMoves.some(([r, c]) => r === rowIndex && c === colIndex) && !piece && (
                  <div className="w-3 h-3 bg-green-400 rounded-full opacity-70"></div>
                )}
              </div>
            )
          })
        )}
      </div>
      
      <div className="text-sm text-gray-600 max-w-md text-center space-y-1">
        <p>Taş seçmek için tıklayın, yeşil kareler geçerli hamleleri gösterir.</p>
        <p>Mor kareler saray alanları, sarı kareler son hamleyi gösterir.</p>
        {selectedSquare && (
          <p className="text-blue-600 font-medium">
            {PIECES[board[selectedSquare[0]][selectedSquare[1]]]?.name} seçildi - {validMoves.length} geçerli hamle
          </p>
        )}
      </div>
    </div>
  )
}

export default GameBoard
