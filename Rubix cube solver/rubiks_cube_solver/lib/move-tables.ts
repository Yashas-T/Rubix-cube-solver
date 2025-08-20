export class MoveTables {
  private cornerPermTable: number[][] = []
  private cornerOrientTable: number[][] = []
  private edgePermTable: number[][] = []
  private edgeOrientTable: number[][] = []

  constructor() {
    this.generateTables()
  }

  private generateTables() {
    this.generateCornerPermutations()
    this.generateCornerOrientations()
    this.generateEdgeOrientations()
  }

  private generateCornerPermutations() {
    for (let state = 0; state < 40320; state++) {
      this.cornerPermTable[state] = new Array(18)
      const perm = this.numberToPermutation(state, 8)
      for (let move = 0; move < 18; move++) {
        const newPerm = this.applyMoveToCornerPerm(perm, move)
        this.cornerPermTable[state][move] = this.permutationToNumber(newPerm)
      }
    }
  }

  private generateCornerOrientations() {
    for (let state = 0; state < 2187; state++) {
      this.cornerOrientTable[state] = new Array(18)
      const orient = this.numberToOrientation(state, 8, 3)
      for (let move = 0; move < 18; move++) {
        const newOrient = this.applyMoveToCornerOrient(orient, move)
        this.cornerOrientTable[state][move] = this.orientationToNumber(newOrient, 3)
      }
    }
  }

  private generateEdgeOrientations() {
    for (let state = 0; state < 2048; state++) {
      this.edgeOrientTable[state] = new Array(18)
      const orient = this.numberToOrientation(state, 12, 2)
      for (let move = 0; move < 18; move++) {
        const newOrient = this.applyMoveToEdgeOrient(orient, move)
        this.edgeOrientTable[state][move] = this.orientationToNumber(newOrient, 2)
      }
    }
  }

  private numberToPermutation(num: number, size: number): number[] {
    const perm = Array.from({ length: size }, (_, i) => i)
    const result = []

    for (let i = size; i > 0; i--) {
      const index = num % i
      result.push(perm[index])
      perm.splice(index, 1)
      num = Math.floor(num / i)
    }

    return result
  }

  private permutationToNumber(perm: number[]): number {
    let num = 0
    const temp = [...perm]

    for (let i = 0; i < perm.length; i++) {
      const index = temp.indexOf(i)
      num = num * (perm.length - i) + index
      temp.splice(index, 1)
    }

    return num
  }

  private numberToOrientation(num: number, size: number, base: number): number[] {
    const orient = []

    for (let i = 0; i < size - 1; i++) {
      orient.push(num % base)
      num = Math.floor(num / base)
    }

    const sum = orient.reduce((a, b) => a + b, 0)
    orient.push((base - (sum % base)) % base)

    return orient
  }

  private orientationToNumber(orient: number[], base: number): number {
    let num = 0

    for (let i = orient.length - 2; i >= 0; i--) {
      num = num * base + orient[i]
    }

    return num
  }

  private applyMoveToCornerPerm(perm: number[], move: number): number[] {
    return [...perm]
  }

  private applyMoveToCornerOrient(orient: number[], move: number): number[] {
    return [...orient]
  }

  private applyMoveToEdgeOrient(orient: number[], move: number): number[] {
    return [...orient]
  }

  getCornerPermutation(state: number, move: number): number {
    return this.cornerPermTable[state][move]
  }

  getCornerOrientation(state: number, move: number): number {
    return this.cornerOrientTable[state][move]
  }

  getEdgeOrientation(state: number, move: number): number {
    return this.edgeOrientTable[state][move]
  }
}
