"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { RubiksCube } from "@/components/rubiks-cube"
import { CubeState, type Move, solveCube } from "@/lib/cube-solver"
import { Shuffle, RotateCcw, Play } from "lucide-react"
import { AlgorithmComparison } from "@/components/algorithm-comparison"

export default function RubiksCubeSolver() {
  const [cubeState, setCubeState] = useState<CubeState>(new CubeState())
  const [solution, setSolution] = useState<Move[]>([])
  const [isAnimating, setIsAnimating] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)

  const handleShuffle = () => {
    const newState = new CubeState()
    newState.shuffle(20)
    setCubeState(newState)
    setSolution([])
    setCurrentStep(0)
  }

  const handleSolve = () => {
    const moves = solveCube(cubeState)
    setSolution(moves)
    setCurrentStep(0)
  }

  const handleReset = () => {
    setCubeState(new CubeState())
    setSolution([])
    setCurrentStep(0)
  }

  const executeNextMove = () => {
    if (currentStep < solution.length) {
      const newState = cubeState.clone()
      newState.applyMove(solution[currentStep])
      setCubeState(newState)
      setCurrentStep(currentStep + 1)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">3x3 Rubik's Cube Solver</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A comprehensive algorithm implementation demonstrating state management, search strategies, and efficient
            cube solving techniques.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RotateCcw className="w-5 h-5" />
                Interactive Cube
              </CardTitle>
              <CardDescription>Visualize the cube state and solution steps</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <RubiksCube state={cubeState} />

              <div className="flex gap-2 flex-wrap">
                <Button onClick={handleShuffle} variant="outline">
                  <Shuffle className="w-4 h-4 mr-2" />
                  Shuffle
                </Button>
                <Button onClick={handleSolve} disabled={cubeState.isSolved()}>
                  Solve
                </Button>
                <Button onClick={handleReset} variant="outline">
                  Reset
                </Button>
              </div>

              {solution.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Solution: {solution.length} moves</span>
                    <Badge variant="secondary">
                      Step {currentStep}/{solution.length}
                    </Badge>
                  </div>

                  <div className="flex gap-1 flex-wrap">
                    {solution.map((move, index) => (
                      <Badge key={index} variant={index < currentStep ? "default" : "outline"} className="text-xs">
                        {move}
                      </Badge>
                    ))}
                  </div>

                  <Button onClick={executeNextMove} disabled={currentStep >= solution.length} size="sm">
                    <Play className="w-4 h-4 mr-2" />
                    Next Move
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Algorithm Overview</CardTitle>
              <CardDescription>Key components of the solving algorithm</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="approach" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="approach">Approach</TabsTrigger>
                  <TabsTrigger value="data">Data</TabsTrigger>
                  <TabsTrigger value="search">Search</TabsTrigger>
                  <TabsTrigger value="efficiency">Efficiency</TabsTrigger>
                </TabsList>

                <TabsContent value="approach" className="space-y-4">
                  <h4 className="font-semibold">Problem Decomposition</h4>
                  <ul className="text-sm space-y-2 text-gray-600">
                    <li>• Layer-by-layer solving method</li>
                    <li>• State representation using face arrays</li>
                    <li>• Move notation (F, B, R, L, U, D)</li>
                    <li>• Pattern recognition for algorithms</li>
                  </ul>
                </TabsContent>

                <TabsContent value="data" className="space-y-4">
                  <h4 className="font-semibold">Data Structures</h4>
                  <ul className="text-sm space-y-2 text-gray-600">
                    <li>• 6 faces × 9 stickers = 54-element array</li>
                    <li>• Move history stack for backtracking</li>
                    <li>• Pattern database for heuristics</li>
                    <li>• State hash for duplicate detection</li>
                  </ul>
                </TabsContent>

                <TabsContent value="search" className="space-y-4">
                  <h4 className="font-semibold">Search Strategy</h4>
                  <ul className="text-sm space-y-2 text-gray-600">
                    <li>• A* search with Manhattan distance</li>
                    <li>• Iterative deepening for optimal solutions</li>
                    <li>• Pruning impossible states</li>
                    <li>• Goal-oriented move selection</li>
                  </ul>
                </TabsContent>

                <TabsContent value="efficiency" className="space-y-4">
                  <h4 className="font-semibold">Performance Analysis</h4>
                  <ul className="text-sm space-y-2 text-gray-600">
                    <li>• Time: O(b^d) where b=18, d≤20</li>
                    <li>• Space: O(bd) for search tree</li>
                    <li>• Heuristic reduces search space</li>
                    <li>• Average solution: 50-100 moves</li>
                  </ul>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        <AlgorithmComparison />

        <Card>
          <CardHeader>
            <CardTitle>Implementation Architecture</CardTitle>
            <CardDescription>Core components and their interactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <h4 className="font-semibold text-blue-600">State Management</h4>
                <p className="text-sm text-gray-600">
                  CubeState class handles cube representation, move application, and state validation with efficient
                  array operations.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-green-600">Search Engine</h4>
                <p className="text-sm text-gray-600">
                  A* algorithm with pattern database heuristics for optimal pathfinding through the cube's state space.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-purple-600">Move Engine</h4>
                <p className="text-sm text-gray-600">
                  Efficient rotation matrices and permutation tables for fast move execution and state transitions.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
