// Timur Satrancı Oyun Mantığı

// Tahta boyutları
export const BOARD_WIDTH = 11
export const BOARD_HEIGHT = 10

// Taş türleri ve özellikleri
export const PIECE_TYPES = {
  // Beyaz taşlar (büyük harf)
  K: { name: 'Şah', color: 'white', value: 1000 },
  Q: { name: 'Vezir', color: 'white', value: 3 },
  R: { name: 'Kale', color: 'white', value: 5 },
  B: { name: 'Fil', color: 'white', value: 3 },
  N: { name: 'At', color: 'white', value: 3 },
  G: { name: 'Zürafa', color: 'white', value: 7 },
  C: { name: 'Deve', color: 'white', value: 4 },
  E: { name: 'Fil (Elephant)', color: 'white', value: 3 },
  W: { name: 'Savaş Motoru', color: 'white', value: 4 },
  F: { name: 'General', color: 'white', value: 2 },
  P: { name: 'Piyon', color: 'white', value: 1 },
  
  // Siyah taşlar (küçük harf)
  k: { name: 'Şah', color: 'black', value: 1000 },
  q: { name: 'Vezir', color: 'black', value: 3 },
  r: { name: 'Kale', color: 'black', value: 5 },
  b: { name: 'Fil', color: 'black', value: 3 },
  n: { name: 'At', color: 'black', value: 3 },
  g: { name: 'Zürafa', color: 'black', value: 7 },
  c: { name: 'Deve', color: 'black', value: 4 },
  e: { name: 'Fil (Elephant)', color: 'black', value: 3 },
  w: { name: 'Savaş Motoru', color: 'black', value: 4 },
  f: { name: 'General', color: 'black', value: 2 },
  p: { name: 'Piyon', color: 'black', value: 1 }
}

// Saray konumları
export const CITADELS = [
  { row: 1, col: 0, side: 'black' }, // Sol saray (siyah)
  { row: 8, col: 10, side: 'white' }  // Sağ saray (beyaz)
]

// Kare sınırları içinde mi kontrol et
export const isInBounds = (row, col) => {
  return row >= 0 && row < BOARD_HEIGHT && col >= 0 && col < BOARD_WIDTH
}

// Saray karesi mi kontrol et
export const isCitadel = (row, col) => {
  return CITADELS.some(citadel => citadel.row === row && citadel.col === col)
}

// Taşın rengini al
export const getPieceColor = (piece) => {
  if (!piece) return null
  return PIECE_TYPES[piece]?.color || null
}

// Yol temiz mi kontrol et (taşlar arası)
export const isPathClear = (board, fromRow, fromCol, toRow, toCol) => {
  const rowDiff = toRow - fromRow
  const colDiff = toCol - fromCol
  
  const rowStep = rowDiff === 0 ? 0 : rowDiff / Math.abs(rowDiff)
  const colStep = colDiff === 0 ? 0 : colDiff / Math.abs(colDiff)
  
  let currentRow = fromRow + rowStep
  let currentCol = fromCol + colStep
  
  while (currentRow !== toRow || currentCol !== toCol) {
    if (board[currentRow][currentCol] !== '') {
      return false
    }
    currentRow += rowStep
    currentCol += colStep
  }
  
  return true
}

// Şah (King) hareketi
export const isValidKingMove = (board, fromRow, fromCol, toRow, toCol) => {
  const rowDiff = Math.abs(toRow - fromRow)
  const colDiff = Math.abs(toCol - fromCol)
  
  // Bir kare her yöne
  return rowDiff <= 1 && colDiff <= 1 && (rowDiff > 0 || colDiff > 0)
}

// Vezir (Vizier/Wazir) hareketi - yatay/dikey bir kare
export const isValidVizierMove = (board, fromRow, fromCol, toRow, toCol) => {
  const rowDiff = Math.abs(toRow - fromRow)
  const colDiff = Math.abs(toCol - fromCol)
  
  return (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1)
}

// General (Ferz) hareketi - çapraz bir kare
export const isValidGeneralMove = (board, fromRow, fromCol, toRow, toCol) => {
  const rowDiff = Math.abs(toRow - fromRow)
  const colDiff = Math.abs(toCol - fromCol)
  
  return rowDiff === 1 && colDiff === 1
}

// Kale (Rook) hareketi
export const isValidRookMove = (board, fromRow, fromCol, toRow, toCol) => {
  const rowDiff = Math.abs(toRow - fromRow)
  const colDiff = Math.abs(toCol - fromCol)
  
  // Yatay veya dikey hareket
  if ((rowDiff > 0 && colDiff > 0) || (rowDiff === 0 && colDiff === 0)) {
    return false
  }
  
  return isPathClear(board, fromRow, fromCol, toRow, toCol)
}

// At (Knight) hareketi
export const isValidKnightMove = (board, fromRow, fromCol, toRow, toCol) => {
  const rowDiff = Math.abs(toRow - fromRow)
  const colDiff = Math.abs(toCol - fromCol)
  
  return (rowDiff === 2 && colDiff === 1) || (rowDiff === 1 && colDiff === 2)
}

// Fil (Bishop/Elephant) hareketi - iki kare çapraz
export const isValidBishopMove = (board, fromRow, fromCol, toRow, toCol) => {
  const rowDiff = Math.abs(toRow - fromRow)
  const colDiff = Math.abs(toCol - fromCol)
  
  // İki kare çapraz
  return rowDiff === 2 && colDiff === 2
}

// Zürafa (Giraffe) hareketi - çapraz bir, sonra yatay/dikey en az üç
export const isValidGiraffeMove = (board, fromRow, fromCol, toRow, toCol) => {
  const rowDiff = toRow - fromRow
  const colDiff = toCol - fromCol
  
  // Çapraz bir kare + yatay/dikey en az üç kare
  if (Math.abs(rowDiff) === 4 && Math.abs(colDiff) === 1) return true
  if (Math.abs(rowDiff) === 1 && Math.abs(colDiff) === 4) return true
  
  return false
}

// Deve (Camel) hareketi - çapraz bir, sonra düz iki (3x1 L)
export const isValidCamelMove = (board, fromRow, fromCol, toRow, toCol) => {
  const rowDiff = Math.abs(toRow - fromRow)
  const colDiff = Math.abs(toCol - fromCol)
  
  return (rowDiff === 3 && colDiff === 1) || (rowDiff === 1 && colDiff === 3)
}

// Savaş Motoru (War Engine/Dabbaba) hareketi - iki kare yatay/dikey
export const isValidWarEngineMove = (board, fromRow, fromCol, toRow, toCol) => {
  const rowDiff = Math.abs(toRow - fromRow)
  const colDiff = Math.abs(toCol - fromCol)
  
  return (rowDiff === 2 && colDiff === 0) || (rowDiff === 0 && colDiff === 2)
}

// Piyon hareketi
export const isValidPawnMove = (board, fromRow, fromCol, toRow, toCol, piece) => {
  const isWhite = getPieceColor(piece) === 'white'
  const direction = isWhite ? -1 : 1 // Beyaz yukarı (-), siyah aşağı (+)
  
  const rowDiff = toRow - fromRow
  const colDiff = Math.abs(toCol - fromCol)
  
  // İleri bir kare
  if (rowDiff === direction && colDiff === 0 && board[toRow][toCol] === '') {
    return true
  }
  
  // Çapraz alma
  if (rowDiff === direction && colDiff === 1 && board[toRow][toCol] !== '') {
    return getPieceColor(board[toRow][toCol]) !== getPieceColor(piece)
  }
  
  return false
}

// Geçerli hamle kontrolü
export const isValidMove = (board, fromRow, fromCol, toRow, toCol) => {
  // Sınır kontrolü
  if (!isInBounds(fromRow, fromCol) || !isInBounds(toRow, toCol)) {
    return false
  }
  
  const piece = board[fromRow][fromCol]
  const targetPiece = board[toRow][toCol]
  
  // Taş yoksa
  if (!piece) return false
  
  // Aynı kareye hareket
  if (fromRow === toRow && fromCol === toCol) return false
  
  // Kendi taşını alma
  if (targetPiece && getPieceColor(piece) === getPieceColor(targetPiece)) {
    return false
  }
  
  // Saray kontrolü - sadece şah girebilir
  if (isCitadel(toRow, toCol) && piece.toLowerCase() !== 'k') {
    return false
  }
  
  // Taş türüne göre hareket kontrolü
  const pieceType = piece.toLowerCase()
  
  switch (pieceType) {
    case 'k': return isValidKingMove(board, fromRow, fromCol, toRow, toCol)
    case 'q': return isValidVizierMove(board, fromRow, fromCol, toRow, toCol)
    case 'f': return isValidGeneralMove(board, fromRow, fromCol, toRow, toCol)
    case 'r': return isValidRookMove(board, fromRow, fromCol, toRow, toCol)
    case 'n': return isValidKnightMove(board, fromRow, fromCol, toRow, toCol)
    case 'b': 
    case 'e': return isValidBishopMove(board, fromRow, fromCol, toRow, toCol)
    case 'g': return isValidGiraffeMove(board, fromRow, fromCol, toRow, toCol)
    case 'c': return isValidCamelMove(board, fromRow, fromCol, toRow, toCol)
    case 'w': return isValidWarEngineMove(board, fromRow, fromCol, toRow, toCol)
    case 'p': return isValidPawnMove(board, fromRow, fromCol, toRow, toCol, piece)
    default: return false
  }
}

// Şah kontrolü
export const isInCheck = (board, color) => {
  // Şahı bul
  const kingPiece = color === 'white' ? 'K' : 'k'
  let kingRow = -1, kingCol = -1
  
  for (let row = 0; row < BOARD_HEIGHT; row++) {
    for (let col = 0; col < BOARD_WIDTH; col++) {
      if (board[row][col] === kingPiece) {
        kingRow = row
        kingCol = col
        break
      }
    }
    if (kingRow !== -1) break
  }
  
  if (kingRow === -1) return false // Şah bulunamadı
  
  // Rakip taşların şahı tehdit edip etmediğini kontrol et
  const opponentColor = color === 'white' ? 'black' : 'white'
  
  for (let row = 0; row < BOARD_HEIGHT; row++) {
    for (let col = 0; col < BOARD_WIDTH; col++) {
      const piece = board[row][col]
      if (piece && getPieceColor(piece) === opponentColor) {
        if (isValidMove(board, row, col, kingRow, kingCol)) {
          return true
        }
      }
    }
  }
  
  return false
}

// Geçerli hamleleri al
export const getValidMoves = (board, row, col) => {
  const moves = []
  const piece = board[row][col]
  
  if (!piece) return moves
  
  for (let toRow = 0; toRow < BOARD_HEIGHT; toRow++) {
    for (let toCol = 0; toCol < BOARD_WIDTH; toCol++) {
      if (isValidMove(board, row, col, toRow, toCol)) {
        // Hamleyi simüle et ve şah kontrolü yap
        const newBoard = board.map(r => [...r])
        newBoard[toRow][toCol] = piece
        newBoard[row][col] = ''
        
        // Bu hamle şahı tehlikeye sokmuyor mu?
        if (!isInCheck(newBoard, getPieceColor(piece))) {
          moves.push([toRow, toCol])
        }
      }
    }
  }
  
  return moves
}

// Oyun durumu kontrolü
export const getGameStatus = (board, currentPlayer) => {
  const hasValidMoves = () => {
    for (let row = 0; row < BOARD_HEIGHT; row++) {
      for (let col = 0; col < BOARD_WIDTH; col++) {
        const piece = board[row][col]
        if (piece && getPieceColor(piece) === currentPlayer) {
          if (getValidMoves(board, row, col).length > 0) {
            return true
          }
        }
      }
    }
    return false
  }
  
  const inCheck = isInCheck(board, currentPlayer)
  const canMove = hasValidMoves()
  
  if (inCheck && !canMove) {
    return 'checkmate' // Şah mat
  } else if (!canMove) {
    return 'stalemate' // Pat (Timur satrancında kazanç)
  } else if (inCheck) {
    return 'check' // Şah
  }
  
  return 'playing' // Oyun devam ediyor
}
