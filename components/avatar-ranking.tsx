'use client'

import { useState, useRef } from 'react'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Upload, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

const initialRankings = [
  {
    id: 1,
    name: 'Avatar',
    score: 225,
    avatar: '/older-man-with-gray-brown-hair-serious-expression.jpg',
  },
  {
    id: 2,
    name: 'Avaro',
    score: 189,
    avatar: '/woman-with-glasses-and-brown-hair-smiling.jpg',
  },
  {
    id: 3,
    name: 'Mant',
    score: 164,
    avatar: '/young-man-with-brown-hair-friendly-smile.jpg',
  },
  {
    id: 4,
    name: 'Score',
    score: 140,
    avatar: '/man-with-beard-and-mustache-stern-look.jpg',
  },
]

export function AvatarRanking() {
  const [rankings, setRankings] = useState(initialRankings)
  const [draggedItem, setDraggedItem] = useState<number | null>(null)
  const [draggedOverItem, setDraggedOverItem] = useState<number | null>(null)
  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [editingValue, setEditingValue] = useState('')
  const [editingScoreIndex, setEditingScoreIndex] = useState<number | null>(null)
  const [editingScoreValue, setEditingScoreValue] = useState('')
  const [nextId, setNextId] = useState(5)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragStart = (index: number) => {
    setDraggedItem(index)
    setIsDragging(true)
  }

  const handleDragEnter = (index: number) => {
    setDraggedOverItem(index)
  }

  const handleDragEnd = () => {
    if (draggedItem === null || draggedOverItem === null) {
      setDraggedItem(null)
      setDraggedOverItem(null)
      setIsDragging(false)
      return
    }
    
    const newRankings = [...rankings]
    const draggedItemContent = newRankings[draggedItem]
    newRankings.splice(draggedItem, 1)
    newRankings.splice(draggedOverItem, 0, draggedItemContent)
    
    setRankings(newRankings)
    setDraggedItem(null)
    setDraggedOverItem(null)
    setIsDragging(false)
  }

  const handleAvatarClick = (index: number) => {
    if (isDragging) return
    
    setUploadingIndex(index)
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && uploadingIndex !== null) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const newRankings = [...rankings]
        newRankings[uploadingIndex] = {
          ...newRankings[uploadingIndex],
          avatar: reader.result as string,
        }
        setRankings(newRankings)
        setUploadingIndex(null)
      }
      reader.readAsDataURL(file)
    }
    e.target.value = ''
  }

  const handleNameClick = (index: number, currentName: string) => {
    if (isDragging) return
    setEditingIndex(index)
    setEditingValue(currentName)
  }

  const handleNameBlur = () => {
    if (editingIndex !== null && editingValue.trim()) {
      const newRankings = [...rankings]
      newRankings[editingIndex] = {
        ...newRankings[editingIndex],
        name: editingValue.trim(),
      }
      setRankings(newRankings)
    }
    setEditingIndex(null)
    setEditingValue('')
  }

  const handleNameKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleNameBlur()
    } else if (e.key === 'Escape') {
      setEditingIndex(null)
      setEditingValue('')
    }
  }

  const handleScoreClick = (index: number, currentScore: number) => {
    if (isDragging) return
    setEditingScoreIndex(index)
    setEditingScoreValue(currentScore.toString())
  }

  const handleScoreBlur = () => {
    if (editingScoreIndex !== null && editingScoreValue.trim()) {
      const newScore = parseInt(editingScoreValue.trim())
      if (!isNaN(newScore)) {
        const newRankings = [...rankings]
        newRankings[editingScoreIndex] = {
          ...newRankings[editingScoreIndex],
          score: newScore,
        }
        setRankings(newRankings)
      }
    }
    setEditingScoreIndex(null)
    setEditingScoreValue('')
  }

  const handleScoreKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleScoreBlur()
    } else if (e.key === 'Escape') {
      setEditingScoreIndex(null)
      setEditingScoreValue('')
    }
  }

  const handleAddAvatar = () => {
    const newAvatar = {
      id: nextId,
      name: 'New Avatar',
      score: 100,
      avatar: '/diverse-avatars.png',
    }
    setRankings([...rankings, newAvatar])
    setNextId(nextId + 1)
  }

  const handleDeleteAvatar = (index: number, e: React.MouseEvent) => {
    e.stopPropagation()
    const newRankings = rankings.filter((_, i) => i !== index)
    setRankings(newRankings)
  }

  return (
    <div className="min-h-screen bg-[#f5ede4] flex items-center justify-center p-4">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
      
      <div className="w-full max-width-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold text-[#3d4553] mb-8 leading-tight">
            Avatar
            <br />
            Ranking Site
          </h1>
          <div className="w-full max-w-2xl mx-auto h-1 bg-[#3d4553]" />
        </div>

        <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-2 border-b-2 border-[#f5ede4]">
            <div className="p-6 text-center">
              <h2 className="text-3xl font-bold text-[#3d4553]">Avatar</h2>
            </div>
            <div className="p-6 text-center border-l-2 border-[#f5ede4]">
              <h2 className="text-3xl font-bold text-[#3d4553]">Score</h2>
            </div>
          </div>

          {rankings.map((ranking, index) => (
            <div
              key={ranking.id}
              draggable
              onDragStart={() => handleDragStart(index)}
              onDragEnter={() => handleDragEnter(index)}
              onDragEnd={handleDragEnd}
              onDragOver={(e) => e.preventDefault()}
              className={`grid grid-cols-2 border-b-2 border-[#f5ede4] last:border-b-0 hover:bg-[#faf7f3] transition-all cursor-move ${
                draggedItem === index ? 'opacity-50 scale-95' : ''
              } ${
                draggedOverItem === index && draggedItem !== index
                  ? 'border-t-4 border-t-[#3d4553]'
                  : ''
              }`}
            >
              <div className="p-6 flex items-center gap-6">
                <div 
                  className="relative group cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleAvatarClick(index)
                  }}
                  onDragStart={(e) => e.preventDefault()}
                >
                  <Avatar className="h-24 w-24 border-4 border-[#f5ede4] transition-transform group-hover:scale-105">
                    <AvatarImage src={ranking.avatar || "/placeholder.svg"} alt={ranking.name} />
                    <AvatarFallback className="text-2xl bg-[#e5d9cc] text-[#3d4553]">
                      {ranking.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Upload className="w-8 h-8 text-white" />
                  </div>
                </div>
                {editingIndex === index ? (
                  <input
                    type="text"
                    value={editingValue}
                    onChange={(e) => setEditingValue(e.target.value)}
                    onBlur={handleNameBlur}
                    onKeyDown={handleNameKeyDown}
                    autoFocus
                    className="text-3xl font-semibold text-[#3d4553] bg-transparent border-b-2 border-[#3d4553] outline-none px-2"
                    onClick={(e) => e.stopPropagation()}
                    onDragStart={(e) => e.preventDefault()}
                  />
                ) : (
                  <span 
                    className="text-3xl font-semibold text-[#3d4553] cursor-pointer hover:text-[#5d6573] transition-colors"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleNameClick(index, ranking.name)
                    }}
                    onDragStart={(e) => e.preventDefault()}
                  >
                    {ranking.name}
                  </span>
                )}
              </div>
              <div className="p-6 flex items-center justify-between border-l-2 border-[#f5ede4]">
                {editingScoreIndex === index ? (
                  <input
                    type="number"
                    value={editingScoreValue}
                    onChange={(e) => setEditingScoreValue(e.target.value)}
                    onBlur={handleScoreBlur}
                    onKeyDown={handleScoreKeyDown}
                    autoFocus
                    className="text-5xl font-bold text-[#3d4553] bg-transparent border-b-2 border-[#3d4553] outline-none px-2 w-32"
                    onClick={(e) => e.stopPropagation()}
                    onDragStart={(e) => e.preventDefault()}
                  />
                ) : (
                  <span 
                    className="text-5xl font-bold text-[#3d4553] cursor-pointer hover:text-[#5d6573] transition-colors"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleScoreClick(index, ranking.score)
                    }}
                    onDragStart={(e) => e.preventDefault()}
                  >
                    {ranking.score}
                  </span>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => handleDeleteAvatar(index, e)}
                  onDragStart={(e) => e.preventDefault()}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto mt-6 flex justify-center">
          <Button
            onClick={handleAddAvatar}
            className="bg-[#3d4553] hover:bg-[#5d6573] text-white text-lg px-8 py-6 rounded-full shadow-lg transition-all hover:scale-105"
          >
            <Plus className="w-6 h-6 mr-2" />
            Add Avatar
          </Button>
        </div>
      </div>
    </div>
  )
}
