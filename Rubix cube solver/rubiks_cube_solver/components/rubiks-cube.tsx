"use client"

import type { CubeState } from "@/lib/cube-solver"

interface RubiksCubeProps {
  state: CubeState
}

export function RubiksCube({ state }: RubiksCubeProps) {
  const getColorClass = (color: number) => {
    const colors = [
      "bg-white border-gray-300", // White
      "bg-red-500 border-red-600", // Red
      "bg-blue-500 border-blue-600", // Blue
      "bg-orange-500 border-orange-600", // Orange
      "bg-green-500 border-green-600", // Green
      "bg-yellow-400 border-yellow-500", // Yellow
    ]
    return colors[color] || "bg-gray-300 border-gray-400"
  }

  const renderFace = (face: number[], faceIndex: number) => {
    const faceNames = ["Front", "Back", "Right", "Left", "Up", "Down"]

    return (
      <div key={faceIndex} className="flex flex-col items-center space-y-1">
        <div className="text-xs font-medium text-gray-600">{faceNames[faceIndex]}</div>
        <div className="grid grid-cols-3 gap-0.5 p-2 bg-gray-800 rounded">
          {face.map((color, index) => (
            <div key={index} className={`w-6 h-6 border-2 rounded-sm ${getColorClass(color)}`} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center space-y-4 p-4">
      {/* 3D-like layout */}
      <div className="grid grid-cols-4 gap-4 items-center">
        <div></div>
        {renderFace(state.faces[4], 4)} {/* Up */}
        <div></div>
        <div></div>
        {renderFace(state.faces[3], 3)} {/* Left */}
        {renderFace(state.faces[0], 0)} {/* Front */}
        {renderFace(state.faces[2], 2)} {/* Right */}
        {renderFace(state.faces[1], 1)} {/* Back */}
        <div></div>
        {renderFace(state.faces[5], 5)} {/* Down */}
        <div></div>
        <div></div>
      </div>

      <div className="text-center">
        <div className="text-sm text-gray-600">
          Status:{" "}
          {state.isSolved() ? (
            <span className="text-green-600 font-semibold">Solved!</span>
          ) : (
            <span className="text-orange-600 font-semibold">Scrambled</span>
          )}
        </div>
      </div>
    </div>
  )
}
