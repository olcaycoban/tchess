import React, { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'

const PIECE_DESCRIPTIONS = {
  'Şah': {
    symbol: '♔/♚',
    movement: 'Her yöne bir kare hareket eder. Oyun sırasında bir kez kendi taşlarından biri ile yer değiştirebilir.',
    special: 'Şah mat edilirse oyun biter. Saray alanına girebilir.'
  },
  'Vezir': {
    symbol: '♕/♛', 
    movement: 'Yatay veya dikey olarak bir kare hareket eder.',
    special: 'Klasik satrançtaki vezirden farklı olarak sınırlı hareket eder.'
  },
  'General': {
    symbol: '♕/♛',
    movement: 'Çapraz olarak bir kare hareket eder.',
    special: 'Ferz olarak da bilinir.'
  },
  'Kale': {
    symbol: '♖/♜',
    movement: 'Yatay ve dikey olarak sınırsız hareket eder.',
    special: 'Modern satrançtaki kale ile aynı.'
  },
  'At': {
    symbol: '♘/♞',
    movement: 'L şeklinde hareket eder (2+1 kare).',
    special: 'Taşların üstünden atlayabilir.'
  },
  'Fil': {
    symbol: '♗/♝',
    movement: 'İki kare çapraz hareket eder.',
    special: 'Taşların üstünden atlayabilir. Modern filden farklı.'
  },
  'Zürafa': {
    symbol: '♗/♝',
    movement: 'Çapraz bir kare, ardından yatay/dikey en az üç kare.',
    special: 'Karmaşık hareket deseni olan güçlü taş.'
  },
  'Deve': {
    symbol: '🐫',
    movement: 'Çapraz bir kare, ardından düz iki kare (3×1 L şekli).',
    special: 'Taşların üstünden atlayabilir.'
  },
  'Savaş Motoru': {
    symbol: '🏰',
    movement: 'İki kare yatay veya dikey hareket eder.',
    special: 'Taşların üstünden atlayabilir. Dabbaba olarak da bilinir.'
  },
  'Piyon': {
    symbol: '♙/♟',
    movement: 'İleri doğru bir kare, çapraz alır.',
    special: 'Başlangıçta çift hamle yok. En passant yok. Her taşın piyonu var.'
  }
}

const PieceInfo = () => {
  const [selectedPiece, setSelectedPiece] = useState('Şah')

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-semibold text-amber-900 mb-4">
        Taş Bilgileri
      </h3>
      
      <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-4">
        {Object.keys(PIECE_DESCRIPTIONS).map((piece) => (
          <Button
            key={piece}
            variant={selectedPiece === piece ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedPiece(piece)}
            className={`text-xs ${
              selectedPiece === piece 
                ? 'bg-amber-600 hover:bg-amber-700' 
                : 'border-amber-300 text-amber-700 hover:bg-amber-50'
            }`}
          >
            {piece}
          </Button>
        ))}
      </div>

      {selectedPiece && PIECE_DESCRIPTIONS[selectedPiece] && (
        <div className="border border-amber-200 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">
              {PIECE_DESCRIPTIONS[selectedPiece].symbol}
            </span>
            <h4 className="text-lg font-semibold text-amber-900">
              {selectedPiece}
            </h4>
          </div>
          
          <div className="space-y-2">
            <div>
              <span className="font-medium text-amber-800">Hareket: </span>
              <span className="text-gray-700">
                {PIECE_DESCRIPTIONS[selectedPiece].movement}
              </span>
            </div>
            
            <div>
              <span className="font-medium text-amber-800">Özellik: </span>
              <span className="text-gray-700">
                {PIECE_DESCRIPTIONS[selectedPiece].special}
              </span>
            </div>
          </div>
        </div>
      )}
      
      <div className="mt-4 text-sm text-gray-600">
        <p className="font-medium mb-2">Genel Kurallar:</p>
        <ul className="space-y-1 text-xs">
          <li>• Tahta 10×11 boyutunda (112 kare)</li>
          <li>• Saray alanları özel kurallara sahip</li>
          <li>• Pat durumu kazanç sayılır</li>
          <li>• Şah saray alanına girerse beraberlik</li>
        </ul>
      </div>
    </div>
  )
}

export default PieceInfo
