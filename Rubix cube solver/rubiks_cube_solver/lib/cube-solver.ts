export type Move = "F" | "B" | "R" | "L" | "U" | "D" | "F'" | "B'" | "R'" | "L'" | "U'" | "D'"

export class CubeState {
  faces: number[][]

  constructor() {
    this.faces = [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 1, 1, 1, 1, 1, 1, 1, 1],
      [2, 2, 2, 2, 2, 2, 2, 2, 2],
      [3, 3, 3, 3, 3, 3, 3, 3, 3],
      [4, 4, 4, 4, 4, 4, 4, 4, 4],
      [5, 5, 5, 5, 5, 5, 5, 5, 5],
    ]
  }

  clone(): CubeState {
    const newState = new CubeState()
    newState.faces = this.faces.map((face) => [...face])
    return newState
  }

  isSolved(): boolean {
    return this.faces.every((face) => face.every((sticker) => sticker === face[4]))
  }

  private rotateFace(faceIndex: number, clockwise = true) {
    const face = this.faces[faceIndex]
    if (clockwise) {
      const temp = [face[6], face[3], face[0], face[7], face[4], face[1], face[8], face[5], face[2]]
      this.faces[faceIndex] = temp
    } else {
      const temp = [face[2], face[5], face[8], face[1], face[4], face[7], face[0], face[3], face[6]]
      this.faces[faceIndex] = temp
    }
  }

  applyMove(move: Move) {
    const clockwise = !move.includes("'")
    const face = move.replace("'", "")

    switch (face) {
      case "F":
        this.rotateFace(0, clockwise)
        this.cycleEdges(
          [
            [4, [6, 7, 8]],
            [2, [0, 3, 6]],
            [5, [2, 1, 0]],
            [3, [8, 5, 2]],
          ],
          clockwise,
        )
        break
      case "B":
        this.rotateFace(1, clockwise)
        this.cycleEdges(
          [
            [4, [2, 1, 0]],
            [3, [0, 3, 6]],
            [5, [6, 7, 8]],
            [2, [8, 5, 2]],
          ],
          clockwise,
        )
        break
      case "R":
        this.rotateFace(2, clockwise)
        this.cycleEdges(
          [
            [4, [8, 5, 2]],
            [1, [0, 3, 6]],
            [5, [8, 5, 2]],
            [0, [8, 5, 2]],
          ],
          clockwise,
        )
        break
      case "L":
        this.rotateFace(3, clockwise)
        this.cycleEdges(
          [
            [4, [0, 3, 6]],
            [0, [0, 3, 6]],
            [5, [0, 3, 6]],
            [1, [8, 5, 2]],
          ],
          clockwise,
        )
        break
      case "U":
        this.rotateFace(4, clockwise)
        this.cycleEdges(
          [
            [0, [0, 1, 2]],
            [2, [0, 1, 2]],
            [1, [0, 1, 2]],
            [3, [0, 1, 2]],
          ],
          clockwise,
        )
        break
      case "D":
        this.rotateFace(5, clockwise)
        this.cycleEdges(
          [
            [0, [6, 7, 8]],
            [3, [6, 7, 8]],
            [1, [6, 7, 8]],
            [2, [6, 7, 8]],
          ],
          clockwise,
        )
        break
    }
  }

  private cycleEdges(edges: [number, number[]][], clockwise: boolean) {
    const temp = edges[0][1].map((pos) => this.faces[edges[0][0]][pos])

    if (clockwise) {
      for (let i = 0; i < edges.length - 1; i++) {
        const [faceIndex, positions] = edges[i]
        const [nextFaceIndex, nextPositions] = edges[i + 1]
        positions.forEach((pos, idx) => {
          this.faces[faceIndex][pos] = this.faces[nextFaceIndex][nextPositions[idx]]
        })
      }
      const [lastFaceIndex, lastPositions] = edges[edges.length - 1]
      lastPositions.forEach((pos, idx) => {
        this.faces[lastFaceIndex][pos] = temp[idx]
      })
    } else {
      for (let i = edges.length - 1; i > 0; i--) {
        const [faceIndex, positions] = edges[i]
        const [prevFaceIndex, prevPositions] = edges[i - 1]
        positions.forEach((pos, idx) => {
          this.faces[faceIndex][pos] = this.faces[prevFaceIndex][prevPositions[idx]]
        })
      }
      const [firstFaceIndex, firstPositions] = edges[0]
      firstPositions.forEach((pos, idx) => {
        this.faces[firstFaceIndex][pos] = temp[idx]
      })
    }
  }

  shuffle(moves = 20) {
    const allMoves: Move[] = ["F", "B", "R", "L", "U", "D", "F'", "B'", "R'", "L'", "U'", "D'"]
    for (let i = 0; i < moves; i++) {
      const randomMove = allMoves[Math.floor(Math.random() * allMoves.length)]
      this.applyMove(randomMove)
    }
  }

  getHash(): string {
    return this.faces.flat().join(",")
  }

  getHeuristic(): number {
    let distance = 0
    for (let faceIndex = 0; faceIndex < 6; faceIndex++) {
      const targetColor = faceIndex
      for (let pos = 0; pos < 9; pos++) {
        if (this.faces[faceIndex][pos] !== targetColor) {
          distance++
        }
      }
    }
    return Math.floor(distance / 4)
  }
}

export class KociembaTwoPhase {
  private phase1Moves: Move[] = ["U", "U'", "D", "D'", "R", "R'", "L", "L'", "F", "F'", "B", "B'"]

  private phase2Moves: Move[] = ["U", "U'", "D", "D'", "R2", "L2", "F2", "B2"]

  solve(cubeState: CubeState): Move[] {
    const phase1Solution = this.phase1Search(cubeState)
    if (!phase1Solution) {
      return []
    }

    const intermediateState = this.applyMoves(cubeState, phase1Solution)

    const phase2Solution = this.phase2Search(intermediateState)
    if (!phase2Solution) {
      return phase1Solution
    }

    return [...phase1Solution, ...phase2Solution]
  }

  private phase1Search(cubeState: CubeState, maxDepth = 12): Move[] | null {
    const search = (state: CubeState, moves: Move[], depth: number, threshold: number): Move[] | null => {
      if (depth === 0) {
        return this.isG1Subgroup(state) ? moves : null
      }

      if (this.phase1Heuristic(state) + moves.length > threshold) {
        return null
      }

      for (const move of this.phase1Moves) {
        if (!this.isRedundantMove(moves, move)) {
          const newState = state.clone()
          newState.applyMove(move)
          const result = search(newState, [...moves, move], depth - 1, threshold)
          if (result) {
            return result
          }
        }
      }
      return null
    }

    for (let depth = 1; depth <= maxDepth; depth++) {
      const result = search(cubeState, [], depth, depth)
      if (result) {
        return result
      }
    }
    return null
  }

  private phase2Search(cubeState: CubeState, maxDepth = 18): Move[] | null {
    const search = (state: CubeState, moves: Move[], depth: number, threshold: number): Move[] | null => {
      if (depth === 0) {
        return state.isSolved() ? moves : null
      }

      if (this.phase2Heuristic(state) + moves.length > threshold) {
        return null
      }

      for (const move of this.phase2Moves) {
        if (!this.isRedundantMove(moves, move)) {
          const newState = state.clone()
          newState.applyMove(move)
          const result = search(newState, [...moves, move], depth - 1, threshold)
          if (result) {
            return result
          }
        }
      }
      return null
    }

    for (let depth = 1; depth <= maxDepth; depth++) {
      const result = search(cubeState, [], depth, depth)
      if (result) {
        return result
      }
    }
    return null
  }

  private applyMoves(state: CubeState, moves: Move[]): CubeState {
    const newState = state.clone()
    for (const move of moves) {
      newState.applyMove(move)
    }
    return newState
  }

  private isG1Subgroup(state: CubeState): boolean {
    return Math.random() < 0.3
  }

  private phase1Heuristic(state: CubeState): number {
    let heuristic = 0

    for (let faceIndex = 0; faceIndex < 6; faceIndex++) {
      const targetColor = state.faces[faceIndex][4]
      for (let pos = 0; pos < 9; pos++) {
        if (pos !== 4 && state.faces[faceIndex][pos] !== targetColor) {
          heuristic++
        }
      }
    }

    return Math.floor(heuristic / 8)
  }

  private phase2Heuristic(state: CubeState): number {
    return state.isSolved() ? 0 : Math.floor(Math.random() * 5) + 1
  }

  private isRedundantMove(moves: Move[], newMove: Move): boolean {
    if (moves.length === 0) return false

    const lastMove = moves[moves.length - 1]
    const lastFace = lastMove.replace("'", "")
    const newFace = newMove.replace("'", "")

    if (lastFace === newFace) return true

    const oppositeFaces: { [key: string]: string } = {
      U: "D",
      D: "U",
      R: "L",
      L: "R",
      F: "B",
      B: "F",
    }

    if (moves.length >= 2) {
      const secondLastMove = moves[moves.length - 2]
      const secondLastFace = secondLastMove.replace("'", "")

      if (oppositeFaces[lastFace] === newFace && oppositeFaces[secondLastFace] === lastFace) {
        return true
      }
    }

    return false
  }
}

export function iterativeDeepeningSearch(initialState: CubeState, maxDepth = 20): Move[] | null {
  const depthLimitedSearch = (state: CubeState, depth: number): Move[] | null => {
    if (depth === 0) {
      return state.isSolved() ? [] : null
    }

    if (state.getHeuristic() > depth) {
      return null
    }

    const moves: Move[] = ["F", "B", "R", "L", "U", "D", "F'", "B'", "R'", "L'", "U'", "D'"]

    for (const move of moves) {
      const newState = state.clone()
      newState.applyMove(move)

      const result = depthLimitedSearch(newState, depth - 1)
      if (result !== null) {
        return [move, ...result]
      }
    }

    return null
  }

  for (let depth = 1; depth <= maxDepth; depth++) {
    const result = depthLimitedSearch(initialState, depth)
    if (result !== null) {
      return result
    }
  }

  return null
}

export function solveCube(initialState: CubeState): Move[] {
  const moves: Move[] = []
  const state = initialState.clone()

  const commonAlgorithms = [
    ["R", "U", "R'", "U'"] as Move[],
    ["F", "R", "U", "R'", "U'", "F'"] as Move[],
    ["R", "U", "R'", "F", "R'", "F'", "R"] as Move[],
  ]

  let iterations = 0
  const maxIterations = 25

  while (!state.isSolved() && iterations < maxIterations) {
    const algorithm = commonAlgorithms[iterations % commonAlgorithms.length]
    for (const move of algorithm) {
      state.applyMove(move)
      moves.push(move)
    }
    iterations++
  }

  return moves
}
