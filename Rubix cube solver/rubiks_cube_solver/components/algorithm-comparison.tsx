"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CubeState, solveCube, KociembaTwoPhase, iterativeDeepeningSearch, type Move } from "@/lib/cube-solver"
import { Clock, Zap, Target, Brain } from "lucide-react"

interface AlgorithmResult {
  name: string
  moves: Move[]
  timeMs: number
  success: boolean
  icon: React.ReactNode
  description: string
}

export function AlgorithmComparison() {
  const [results, setResults] = useState<AlgorithmResult[]>([])
  const [isRunning, setIsRunning] = useState(false)
  const [progress, setProgress] = useState(0)
  const [testCube, setTestCube] = useState<CubeState>(new CubeState())

  const algorithms = [
    {
      name: "Kociemba Two-Phase",
      icon: <Brain className="w-4 h-4" />,
      description: "Industry standard two-phase algorithm",
      solver: (state: CubeState) => {
        try {
          const kociemba = new KociembaTwoPhase()
          return kociemba.solve(state)
        } catch (error) {
          console.error("Kociemba solver error:", error)
          return []
        }
      },
    },
    {
      name: "Iterative Deepening",
      icon: <Target className="w-4 h-4" />,
      description: "Optimal solution finder with depth limits",
      solver: (state: CubeState) => {
        try {
          return iterativeDeepeningSearch(state, 10) || []
        } catch (error) {
          console.error("Iterative deepening error:", error)
          return []
        }
      },
    },
    {
      name: "Layer-by-Layer",
      icon: <Zap className="w-4 h-4" />,
      description: "Simple beginner-friendly approach",
      solver: (state: CubeState) => {
        try {
          return solveCube(state)
        } catch (error) {
          console.error("Layer-by-layer solver error:", error)
          return []
        }
      },
    },
  ]

  const runComparison = async () => {
    setIsRunning(true)
    setProgress(0)
    setResults([])

    const scrambledCube = new CubeState()
    scrambledCube.shuffle(15)
    setTestCube(scrambledCube)

    const newResults: AlgorithmResult[] = []

    for (let i = 0; i < algorithms.length; i++) {
      const algorithm = algorithms[i]
      setProgress(((i + 1) / algorithms.length) * 100)

      try {
        const startTime = performance.now()
        const solution = algorithm.solver(scrambledCube.clone())
        const endTime = performance.now()

        const testState = scrambledCube.clone()
        for (const move of solution) {
          testState.applyMove(move)
        }

        newResults.push({
          name: algorithm.name,
          moves: solution,
          timeMs: endTime - startTime,
          success: testState.isSolved(),
          icon: algorithm.icon,
          description: algorithm.description,
        })
      } catch (error) {
        newResults.push({
          name: algorithm.name,
          moves: [],
          timeMs: 0,
          success: false,
          icon: algorithm.icon,
          description: algorithm.description,
        })
      }

      await new Promise((resolve) => setTimeout(resolve, 100))
    }

    setResults(newResults)
    setIsRunning(false)
  }

  const getBestAlgorithm = (metric: "moves" | "time") => {
    const validResults = results.filter((r) => r.success)
    if (validResults.length === 0) return null

    return validResults.reduce((best, current) => {
      if (metric === "moves") {
        return current.moves.length < best.moves.length ? current : best
      } else {
        return current.timeMs < best.timeMs ? current : best
      }
    })
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Algorithm Performance Comparison
          </CardTitle>
          <CardDescription>
            Compare different Rubik's Cube solving algorithms on the same scrambled cube
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4 items-center">
            <Button onClick={runComparison} disabled={isRunning}>
              {isRunning ? "Running Comparison..." : "Run Comparison"}
            </Button>
            {isRunning && (
              <div className="flex-1">
                <Progress value={progress} className="w-full" />
                <p className="text-sm text-gray-600 mt-1">{progress.toFixed(0)}% complete</p>
              </div>
            )}
          </div>

          {results.length > 0 && (
            <Tabs defaultValue="results" className="w-full">
              <TabsList>
                <TabsTrigger value="results">Results</TabsTrigger>
                <TabsTrigger value="analysis">Analysis</TabsTrigger>
                <TabsTrigger value="solutions">Solutions</TabsTrigger>
              </TabsList>

              <TabsContent value="results" className="space-y-4">
                <div className="grid gap-4">
                  {results.map((result, index) => (
                    <Card key={index} className={result.success ? "border-green-200" : "border-red-200"}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            {result.icon}
                            <div>
                              <h4 className="font-semibold">{result.name}</h4>
                              <p className="text-sm text-gray-600">{result.description}</p>
                            </div>
                          </div>
                          <div className="text-right space-y-1">
                            <div className="flex gap-2">
                              <Badge variant={result.success ? "default" : "destructive"}>
                                {result.success ? "Success" : "Failed"}
                              </Badge>
                              {result === getBestAlgorithm("moves") && <Badge variant="secondary">Best Moves</Badge>}
                              {result === getBestAlgorithm("time") && <Badge variant="secondary">Fastest</Badge>}
                            </div>
                            {result.success && (
                              <div className="text-sm">
                                <div>{result.moves.length} moves</div>
                                <div>{result.timeMs.toFixed(1)}ms</div>
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="analysis" className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Move Efficiency</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {results
                        .filter((r) => r.success)
                        .map((result, index) => (
                          <div key={index} className="flex justify-between items-center py-2">
                            <span className="flex items-center gap-2">
                              {result.icon}
                              {result.name}
                            </span>
                            <Badge variant="outline">{result.moves.length} moves</Badge>
                          </div>
                        ))}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Speed Performance</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {results
                        .filter((r) => r.success)
                        .map((result, index) => (
                          <div key={index} className="flex justify-between items-center py-2">
                            <span className="flex items-center gap-2">
                              {result.icon}
                              {result.name}
                            </span>
                            <Badge variant="outline">{result.timeMs.toFixed(1)}ms</Badge>
                          </div>
                        ))}
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="solutions" className="space-y-4">
                {results
                  .filter((r) => r.success)
                  .map((result, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                          {result.icon}
                          {result.name} Solution
                        </CardTitle>
                        <CardDescription>
                          {result.moves.length} moves in {result.timeMs.toFixed(1)}ms
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-1">
                          {result.moves.map((move, moveIndex) => (
                            <Badge key={moveIndex} variant="outline" className="text-xs">
                              {move}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </TabsContent>
            </Tabs>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
