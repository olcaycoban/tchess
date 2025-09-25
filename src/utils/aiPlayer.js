// AI Player for Timur Chess
import { getValidMoves, getPieceColor, PIECE_TYPES, isInCheck } from './gameLogic.js'

// Taş değerleri
const PIECE_VALUES = {
  'k': 1000, 'K': 1000, // Şah
  'q': 3, 'Q': 3,       // Vezir
  'r': 5, 'R': 5,       // Kale
  'b': 3, 'B': 3,       // Fil
  'e': 3, 'E': 3,       // Elephant
  'n': 3, 'N': 3,       // At
  'g': 7, 'G': 7,       // Zürafa
  'c': 4, 'C': 4,       // Deve
  'w': 4, 'W': 4,       // Savaş Motoru
  'f': 2, 'F': 2,       // General
  'p': 1, 'P': 1        // Piyon
}

// Pozisyon değerlendirmesi
const evaluatePosition = (board, color) => {
  let score = 0
  
  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[row].length; col++) {
      const piece = board[row][col]
      if (!piece) continue
      
      const pieceColor = getPieceColor(piece)
      const pieceValue = PIECE_VALUES[piece] || 0
      
      if (pieceColor === color) {
        score += pieceValue
        // Merkeze yakın taşlar daha değerli
        const centerBonus = Math.max(0, 3 - Math.abs(row - 5)) + Math.max(0, 3 - Math.abs(col - 5))
        score += centerBonus * 0.1
      } else {
        score -= pieceValue
      }
    }
  }
  
  // Şah çekiyorsa bonus
  if (isInCheck(board, color === 'white' ? 'black' : 'white')) {
    score += 50
  }
  
  return score
}

// Minimax algoritması (basit versiyon)
const minimax = (board, depth, isMaximizing, alpha, beta, aiColor) => {
  if (depth === 0) {
    return evaluatePosition(board, aiColor)
  }
  
  const currentColor = isMaximizing ? aiColor : (aiColor === 'white' ? 'black' : 'white')
  let bestScore = isMaximizing ? -Infinity : Infinity
  
  // Tüm taşlar için tüm geçerli hamleleri kontrol et
  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[row].length; col++) {
      const piece = board[row][col]
      if (!piece || getPieceColor(piece) !== currentColor) continue
      
      const validMoves = getValidMoves(board, row, col)
      
      for (const [toRow, toCol] of validMoves) {
        // Hamleyi simüle et
        const newBoard = board.map(r => [...r])
        newBoard[toRow][toCol] = piece
        newBoard[row][col] = ''
        
        const score = minimax(newBoard, depth - 1, !isMaximizing, alpha, beta, aiColor)
        
        if (isMaximizing) {
          bestScore = Math.max(bestScore, score)
          alpha = Math.max(alpha, score)
        } else {
          bestScore = Math.min(bestScore, score)
          beta = Math.min(beta, score)
        }
        
        // Alpha-beta pruning
        if (beta <= alpha) {
          break
        }
      }
      
      if (beta <= alpha) {
        break
      }
    }
    
    if (beta <= alpha) {
      break
    }
  }
  
  return bestScore
}

// En iyi hamleyi bul
export const findBestMove = (board, aiColor, difficulty = 'medium') => {
  const depths = {
    'easy': 1,
    'medium': 2,
    'hard': 3
  }
  
  const depth = depths[difficulty] || 2
  let bestMove = null
  let bestScore = -Infinity
  
  // Tüm AI taşları için geçerli hamleleri kontrol et
  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[row].length; col++) {
      const piece = board[row][col]
      if (!piece || getPieceColor(piece) !== aiColor) continue
      
      const validMoves = getValidMoves(board, row, col)
      
      for (const [toRow, toCol] of validMoves) {
        // Hamleyi simüle et
        const newBoard = board.map(r => [...r])
        const capturedPiece = newBoard[toRow][toCol]
        newBoard[toRow][toCol] = piece
        newBoard[row][col] = ''
        
        // Pozisyonu değerlendir
        let score = minimax(newBoard, depth - 1, false, -Infinity, Infinity, aiColor)
        
        // Alma hamlelerine bonus ver
        if (capturedPiece) {
          score += PIECE_VALUES[capturedPiece] || 0
        }
        
        // Rastgelelik ekle (kolay seviyede daha fazla)
        if (difficulty === 'easy') {
          score += (Math.random() - 0.5) * 20
        } else if (difficulty === 'medium') {
          score += (Math.random() - 0.5) * 5
        }
        
        if (score > bestScore) {
          bestScore = score
          bestMove = {
            from: [row, col],
            to: [toRow, toCol],
            piece,
            captured: capturedPiece
          }
        }
      }
    }
  }
  
  return bestMove
}

// Hızlı hamle (rastgele ama geçerli)
export const findQuickMove = (board, aiColor) => {
  const allMoves = []
  
  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[row].length; col++) {
      const piece = board[row][col]
      if (!piece || getPieceColor(piece) !== aiColor) continue
      
      const validMoves = getValidMoves(board, row, col)
      
      for (const [toRow, toCol] of validMoves) {
        allMoves.push({
          from: [row, col],
          to: [toRow, toCol],
          piece,
          captured: board[toRow][toCol]
        })
      }
    }
  }
  
  if (allMoves.length === 0) return null
  
  // Alma hamlelerini öncelikle
  const captureMoves = allMoves.filter(move => move.captured)
  if (captureMoves.length > 0) {
    return captureMoves[Math.floor(Math.random() * captureMoves.length)]
  }
  
  return allMoves[Math.floor(Math.random() * allMoves.length)]
}
