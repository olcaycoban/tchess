import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import GameBoard from './components/GameBoard.jsx'
import PieceInfo from './components/PieceInfo.jsx'
import GameControls from './components/GameControls.jsx'
import GameStats from './components/GameStats.jsx'
import MoveHistory from './components/MoveHistory.jsx'
import './App.css'

function App() {
  const [gameStarted, setGameStarted] = useState(false)
  const [showRules, setShowRules] = useState(false)
  const [moveHistory, setMoveHistory] = useState([])
  const [gameStatus, setGameStatus] = useState('playing')
  const [currentPlayer, setCurrentPlayer] = useState('white')
  const [gameKey, setGameKey] = useState(0)
  const [gameStartTime, setGameStartTime] = useState(null)
  const [showPieceInfo, setShowPieceInfo] = useState(true)
  const [gameMode, setGameMode] = useState('multiplayer') // 'multiplayer' veya 'singleplayer'
  const [aiDifficulty, setAiDifficulty] = useState('medium') // 'easy', 'medium', 'hard'

  // Oyun başladığında zamanı kaydet
  useEffect(() => {
    if (gameStarted && !gameStartTime) {
      setGameStartTime(Date.now())
    }
  }, [gameStarted, gameStartTime])

  const handleMove = (move) => {
    const moveNotation = `${move.piece} ${String.fromCharCode(97 + move.from[1])}${10 - move.from[0]} → ${String.fromCharCode(97 + move.to[1])}${10 - move.to[0]}`
    const moveWithNotation = {
      ...move,
      notation: moveNotation,
      moveNumber: moveHistory.length + 1,
      timestamp: Date.now()
    }
    setMoveHistory(prev => [...prev, moveWithNotation])
  }

  const handleGameStatusChange = (status, player) => {
    setGameStatus(status)
    setCurrentPlayer(player)
  }

  const resetGame = () => {
    setMoveHistory([])
    setGameStatus('playing')
    setCurrentPlayer('white')
    setGameStartTime(Date.now())
    setGameKey(prev => prev + 1)
  }

  const handleUndoMove = () => {
    if (moveHistory.length > 0) {
      setMoveHistory(prev => prev.slice(0, -1))
      setCurrentPlayer(currentPlayer === 'white' ? 'black' : 'white')
    }
  }

  const handleMoveClick = (moveIndex) => {
    // Gelecekte: Belirli bir hamleye geri dönme özelliği
    console.log('Hamle tıklandı:', moveIndex)
  }

  const getGameStatusMessage = () => {
    switch (gameStatus) {
      case 'check':
        return `⚠️ ${currentPlayer === 'white' ? 'Beyaz' : 'Siyah'} şah çekiyor!`
      case 'checkmate':
        return `🏆 Şah Mat! ${currentPlayer === 'white' ? 'Siyah' : 'Beyaz'} kazandı!`
      case 'stalemate':
        return `🏆 Pat! ${currentPlayer === 'white' ? 'Beyaz' : 'Siyah'} kazandı!`
      default:
        return null
    }
  }

  if (showRules) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-amber-100">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-amber-900">
                  Timur Satrancı Kuralları
                </h2>
                <Button 
                  onClick={() => setShowRules(false)}
                  variant="outline"
                  className="border-amber-600 text-amber-600 hover:bg-amber-50"
                >
                  Geri Dön
                </Button>
              </div>

              <div className="prose prose-amber max-w-none">
                <h3 className="text-xl font-semibold text-amber-800 mb-3">Genel Bilgiler</h3>
                <p className="text-gray-700 mb-4">
                  Timur Satrancı, 14. yüzyılda Türk-Moğol hükümdarı Timur (Tamerlane) tarafından 
                  geliştirilmiş olan büyük bir satranç varyantıdır. Modern satrançtan çok daha 
                  karmaşık ve zengin bir oyundur.
                </p>

                <h3 className="text-xl font-semibold text-amber-800 mb-3">Tahta</h3>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                  <li>10×11 boyutunda toplam 110 kare</li>
                  <li>İki saray alanı (citadel) ile toplam 112 kare</li>
                  <li>Saray alanları 1. sıra solda (a1) ve 9. sıra sağda (k9) bulunur</li>
                  <li>Saray alanları mor renkle işaretlenmiştir</li>
                </ul>

                <h3 className="text-xl font-semibold text-amber-800 mb-3">Temel Kurallar</h3>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                  <li>Amaç rakip şahı şah mat etmektir</li>
                  <li><strong>Pat durumu (stalemate) kazanç sayılır</strong> - modern satrançtan farklı!</li>
                  <li>Şah rakip sarayına girerse beraberlik ilan edilebilir</li>
                  <li>Sadece şah saray alanına girebilir</li>
                </ul>

                <h3 className="text-xl font-semibold text-amber-800 mb-3">Taş Hareketleri</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                  <div className="space-y-2">
                    <div><strong>Şah (♔/♚):</strong> Her yöne bir kare</div>
                    <div><strong>Vezir (♕/♛):</strong> Yatay/dikey bir kare</div>
                    <div><strong>General (👑):</strong> Çapraz bir kare</div>
                    <div><strong>Kale (♖/♜):</strong> Yatay/dikey sınırsız</div>
                    <div><strong>At (♘/♞):</strong> L şeklinde (2+1)</div>
                    <div><strong>Fil (♗/♝):</strong> İki kare çapraz</div>
                  </div>
                  <div className="space-y-2">
                    <div><strong>Zürafa (🦒):</strong> Çapraz 1 + düz 3+</div>
                    <div><strong>Deve (🐫):</strong> 3×1 L şekli</div>
                    <div><strong>Fil/Elephant (🐘):</strong> İki kare çapraz</div>
                    <div><strong>Savaş Motoru (🏰):</strong> İki kare yatay/dikey</div>
                    <div><strong>Piyon (♙/♟):</strong> İleri bir, çapraz alır</div>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-amber-800 mb-3 mt-6">Özel Kurallar</h3>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                  <li>Şah oyun sırasında bir kez kendi taşlarından biri ile yer değiştirebilir</li>
                  <li>Piyonlar başlangıçta çift hamle yapamazlar</li>
                  <li>En passant kuralı yoktur</li>
                  <li>Her taş türünün kendine özgü piyonu vardır</li>
                  <li>Bazı taşlar (Fil, Deve, Savaş Motoru) taşların üstünden atlayabilir</li>
                </ul>

                <h3 className="text-xl font-semibold text-amber-800 mb-3">Oyun Arayüzü</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-block w-4 h-4 bg-green-100 border-2 border-green-400 rounded"></span>
                      <span className="text-sm">Yeşil kareler: Geçerli hamle pozisyonları</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="inline-block w-4 h-4 bg-yellow-100 border-2 border-yellow-400 rounded"></span>
                      <span className="text-sm">Sarı kareler: Son yapılan hamle</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-block w-4 h-4 bg-blue-100 border-2 border-blue-400 rounded"></span>
                      <span className="text-sm">Mavi kareler: Seçili taş</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="inline-block w-4 h-4 bg-purple-200 border-2 border-purple-600 rounded"></span>
                      <span className="text-sm">Mor kareler: Saray alanları</span>
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-amber-800 mb-3 mt-6">Oyun Özellikleri</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Hamle geçmişi ve geri alma</li>
                  <li>Oyun istatistikleri ve süre takibi</li>
                  <li>Taş bilgileri ve hareket rehberi</li>
                  <li>Hamle geçmişini dışa aktarma</li>
                  <li>Responsive tasarım ve mobil uyumluluk</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-amber-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-amber-900 mb-2">
            Timur Satrancı
          </h1>
          <p className="text-lg text-amber-700">
            Timurlenk'in Efsanevi Satranç Oyunu
          </p>
          {getGameStatusMessage() && (
            <div className="mt-4 p-3 bg-white rounded-lg shadow-md animate-pulse">
              <p className="text-xl font-semibold text-amber-900">
                {getGameStatusMessage()}
              </p>
            </div>
          )}
        </header>

        {!gameStarted ? (
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-semibold text-amber-900 mb-4">
                Oyun Hakkında
              </h2>
              <p className="text-gray-700 mb-6">
                Timur Satrancı, 14. yüzyılda Türk-Moğol hükümdarı Timur (Tamerlane) 
                tarafından geliştirilmiş olan büyük bir satranç varyantıdır. 
                10×11 boyutlarındaki tahtada 25'ten fazla farklı taş türü ile oynanır.
              </p>
              <div className="grid md:grid-cols-2 gap-6 text-left">
                <div>
                  <h3 className="font-semibold text-amber-800 mb-2">Özellikler:</h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• 10×11 boyutunda tahta (112 kare)</li>
                    <li>• Saray alanları ile özel kurallar</li>
                    <li>• 25+ farklı taş türü</li>
                    <li>• Zengin strateji ve taktik</li>
                    <li>• Hamle geçmişi ve analiz</li>
                    <li>• Modern web arayüzü</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-amber-800 mb-2">Taş Türleri:</h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Şah, Vezir, General</li>
                    <li>• Zürafa, Deve, Fil</li>
                    <li>• At, Kale, Savaş Motoru</li>
                    <li>• Çeşitli Piyonlar</li>
                    <li>• Saray alanları</li>
                    <li>• Özel hareket kuralları</li>
                  </ul>
                </div>
              </div>
            </div>
            
            {/* Oyun modu seçimi */}
            <div className="mb-6">
              <h3 className="font-semibold text-amber-800 mb-3 text-center">Oyun Modu Seçin</h3>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  onClick={() => {
                    setGameMode('multiplayer')
                    setGameStarted(true)
                  }}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  👥 İki Kişilik
                </Button>
                <Button
                  onClick={() => {
                    setGameMode('singleplayer')
                    setGameStarted(true)
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  🤖 AI'ya Karşı Oyna
                </Button>
              </div>
              
              {/* AI zorluk seviyesi */}
              <div className="mt-4 text-center">
                <p className="text-sm text-gray-600 mb-2">AI Zorluk Seviyesi:</p>
                <div className="flex gap-2 justify-center">
                  {['easy', 'medium', 'hard'].map((level) => (
                    <Button
                      key={level}
                      onClick={() => setAiDifficulty(level)}
                      variant={aiDifficulty === level ? "default" : "outline"}
                      size="sm"
                      className={aiDifficulty === level ? 
                        "bg-amber-600 text-white" : 
                        "border-amber-300 text-amber-600 hover:bg-amber-50"
                      }
                    >
                      {level === 'easy' ? 'Kolay' : level === 'medium' ? 'Orta' : 'Zor'}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex justify-center">
              <Button 
                onClick={() => setShowRules(true)}
                variant="outline"
                className="border-amber-600 text-amber-600 hover:bg-amber-50 px-8 py-3 text-lg shadow-lg hover:shadow-xl transition-all duration-200"
              >
                📚 Kuralları Öğren
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Oyun kontrolleri */}
            <div className="bg-white rounded-lg shadow-lg p-4">
              <GameControls
                onNewGame={resetGame}
                onShowRules={() => setShowRules(true)}
                onMainMenu={() => setGameStarted(false)}
                onUndoMove={handleUndoMove}
                gameStatus={gameStatus}
                moveHistory={moveHistory}
                canUndo={gameMode !== 'singleplayer' || currentPlayer === 'white'}
                gameMode={gameMode}
                aiDifficulty={aiDifficulty}
              />
            </div>

            <div className="grid xl:grid-cols-4 lg:grid-cols-3 gap-6">
              {/* Ana oyun alanı */}
              <div className="xl:col-span-2 lg:col-span-2">
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-semibold text-amber-900">
                      Oyun Tahtası
                    </h2>
                    <Button
                      onClick={() => setShowPieceInfo(!showPieceInfo)}
                      variant="outline"
                      size="sm"
                      className="border-amber-300 text-amber-600 hover:bg-amber-50 lg:hidden"
                    >
                      {showPieceInfo ? 'Bilgileri Gizle' : 'Bilgileri Göster'}
                    </Button>
                  </div>
                  
                  <GameBoard 
                    key={gameKey}
                    onMove={handleMove} 
                    onGameStatusChange={handleGameStatusChange}
                    gameMode={gameMode}
                    aiDifficulty={aiDifficulty}
                  />
                </div>
              </div>

              {/* Yan paneller */}
              <div className="xl:col-span-2 lg:col-span-1 space-y-6">
                {/* Taş bilgileri - sadece büyük ekranlarda veya açıkken göster */}
                {(showPieceInfo || window.innerWidth >= 1024) && (
                  <PieceInfo />
                )}
                
                {/* Oyun istatistikleri */}
                <GameStats
                  moveHistory={moveHistory}
                  gameStatus={gameStatus}
                  currentPlayer={currentPlayer}
                  gameStartTime={gameStartTime}
                />
                
                {/* Hamle geçmişi */}
                <MoveHistory
                  moveHistory={moveHistory}
                  onMoveClick={handleMoveClick}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
