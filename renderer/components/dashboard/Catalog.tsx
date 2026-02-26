import React from 'react'
import { Play, MoreHorizontal, Clock, HardDrive } from 'lucide-react'

interface Game {
  id: string
  title: string
  genre: string
  coverImage: string
  lastPlayed: string
  size: string
  installed: boolean
}

const games: Game[] = [
  {
    id: '1',
    title: 'Nova Strike',
    genre: 'Sci-fi Shooter',
    coverImage: '/images/games/nova-strike.png',
    lastPlayed: '2 hours ago',
    size: '45.2 GB',
    installed: true,
  },
  {
    id: '2',
    title: 'Shadow Realm',
    genre: 'Fantasy RPG',
    coverImage: '/images/games/shadow-realm.png',
    lastPlayed: 'Yesterday',
    size: '62.8 GB',
    installed: true,
  },
  {
    id: '3',
    title: 'Velocity',
    genre: 'Racing',
    coverImage: '/images/games/velocity.png',
    lastPlayed: '3 days ago',
    size: '28.1 GB',
    installed: true,
  },
]

export function Catalog() {
  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      <header className="flex items-center justify-between px-8 py-5 border-b border-border-dark">
        <div>
          <h1 className="text-lg font-bold text-zinc-50 tracking-tight">Catalog</h1>
          <p className="text-xs text-zinc-500 mt-0.5">{games.length} games in your library</p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="grid grid-cols-1 gap-4">
          {games.map((game) => (
            <div
              key={game.id}
              className="group flex items-center gap-5 p-3 rounded-xl border border-transparent hover:border-border-dark hover:bg-surface-dark/50 transition-all duration-200 cursor-pointer"
            >
              <div className="relative w-[120px] h-[68px] rounded-lg overflow-hidden flex-shrink-0 bg-zinc-900">
                <img
                  src={game.coverImage}
                  alt={game.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-200 flex items-center justify-center">
                  <Play className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 drop-shadow-lg" fill="white" />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-zinc-100 truncate">{game.title}</h3>
                <p className="text-[11px] text-zinc-500 mt-0.5">{game.genre}</p>
              </div>

              <div className="hidden sm:flex items-center gap-5 text-[11px] text-zinc-500">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3 h-3" />
                  <span>{game.lastPlayed}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <HardDrive className="w-3 h-3" />
                  <span>{game.size}</span>
                </div>
              </div>

              <button className="p-2 rounded-lg text-zinc-600 hover:text-zinc-300 hover:bg-zinc-800 transition-colors opacity-0 group-hover:opacity-100">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
