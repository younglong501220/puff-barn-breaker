/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface Character {
  name: string;
  comicRole: string;
  colorName: string;
  colorHex: string;
  points: number;
  description: string;
  quote: string;
  icon: string;
}

const CHARACTERS: Character[] = [
  {
    name: '綿綿 (Puff)',
    comicRole: '棉花小羊 · 穀倉屋頂守護者',
    colorName: '番茄紅',
    colorHex: '#E74C3C',
    points: 40,
    description: '最愛趴在藍色穀倉屋頂上打瞌睡，被球彈到時會嚇得睜大眼睛。最上層的番茄紅磚塊分數最高。',
    quote: '「讓我再睡五分鐘……球來了？我接！」',
    icon: '🐑',
  },
  {
    name: '啾啾 (Chip)',
    comicRole: '麻雀信差 · 農場報信員',
    colorName: '乾草金黃',
    colorHex: '#F1C40F',
    points: 30,
    description: '綿綿的好朋友，每天在屋頂和稻草堆之間飛來飛去送消息。擊碎乾草黃磚塊有高機率掉落輔助道具。',
    quote: '「啾啾！啾！（翻譯：快看那邊有道具！）」',
    icon: '🐦',
  },
  {
    name: '莓果 (Berry)',
    comicRole: '小刺蝟 · 藍莓園園長',
    colorName: '藍莓紫藍',
    colorHex: '#3498DB',
    points: 20,
    description: '背上總是沾著幾顆藍莓的刺蝟，做事一絲不苟。藍莓磚塊穩穩排在中段防線。',
    quote: '「一顆一顆慢慢摘，磚塊也要一塊一塊打。」',
    icon: '🫐',
  },
  {
    name: '葉葉 (Clover)',
    comicRole: '小烏龜 · 三葉草收藏家',
    colorName: '三葉草綠',
    colorHex: '#2ECC71',
    points: 10,
    description: '慢吞吞但很有耐心的小烏龜，殼上貼著一片幸運草。三葉草磚塊是最基礎的前線磚塊。',
    quote: '「慢慢來，比較快。」',
    icon: '🍀',
  },
  {
    name: '南瓜婆婆 (Granny Pumpkin)',
    comicRole: '老母雞 · 格紋圍巾手作家',
    colorName: '南瓜格紋橘',
    colorHex: '#E67E22',
    points: 50,
    description: '圍著自己織的橘色格紋圍巾，是農場最有威嚴的長輩。她的格紋磚塊特別結實，要擊中 2 次才會破碎！',
    quote: '「年輕人，球要接穩一點喔！」',
    icon: '🐔',
  },
];

export const CharacterCards: React.FC = () => {
  return (
    <div className="w-full max-w-4xl mx-auto py-6 px-4">
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900 font-['Bangers'] tracking-wide">
          FARM FRIENDS
        </h2>
        <div className="mt-1 text-sm text-gray-600 font-bold">
          綿綿農場的夥伴們 · 磚塊分數與設定
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CHARACTERS.map((char) => (
          <div
            key={char.name}
            className="p-5 bg-white border-3 border-black rounded-xl shadow-[4px_4px_0px_#111] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[6px_6px_0px_#111] transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-lg border-2 border-black flex items-center justify-center text-2xl shadow-[2px_2px_0px_#111] shrink-0"
                    style={{ backgroundColor: char.colorHex }}
                  >
                    {char.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-gray-900 leading-tight">
                      {char.name}
                    </h3>
                    {/* Clean unboxed metadata with typographic dot separator */}
                    <div className="text-xs text-gray-500 font-bold mt-0.5">
                      <span>{char.comicRole}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span style={{ color: char.colorHex }}>{char.colorName}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-xl font-black text-gray-900 font-mono tabular-nums">
                    +{char.points}
                  </div>
                  <div className="text-[10px] text-gray-500 uppercase font-bold">分 / 磚塊</div>
                </div>
              </div>

              <p className="text-xs text-gray-700 leading-relaxed mt-3">
                {char.description}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t-2 border-dashed border-gray-200">
              <span className="text-xs italic text-gray-500 font-medium">
                {char.quote}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
