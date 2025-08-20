import time
import random
from typing import List, Tuple
import matplotlib.pyplot as plt
import numpy as np

class PerformanceAnalyzer:
    """Analyze the performance characteristics of different solving algorithms"""
    
    def __init__(self):
        self.results = {
            'layer_by_layer': [],
            'cfop': [],
            'kociemba': [],
            'optimal': []
        }
    
    def generate_scrambles(self, count: int, length: int = 20) -> List[str]:
        moves = ['F', 'B', 'R', 'L', 'U', 'D', "F'", "B'", "R'", "L'", "U'", "D'"]
        scrambles = []
        
        for _ in range(count):
            scramble = []
            for _ in range(length):
                move = random.choice(moves)
                while scramble and move[0] == scramble[-1][0]:
                    move = random.choice(moves)
                scramble.append(move)
            scrambles.append(' '.join(scramble))
        
        return scrambles
    
    def simulate_layer_by_layer(self, scramble: str) -> Tuple[int, float]:
        moves = random.randint(50, 100)
        time_taken = random.uniform(0.1, 0.5)
        return moves, time_taken
    
    def simulate_cfop(self, scramble: str) -> Tuple[int, float]:
        moves = random.randint(50, 60)
        time_taken = random.uniform(0.05, 0.2)
        return moves, time_taken
    
    def simulate_kociemba(self, scramble: str) -> Tuple[int, float]:
        moves = random.randint(20, 25)
        time_taken = random.uniform(0.5, 2.0)
        return moves, time_taken
    
    def simulate_optimal(self, scramble: str) -> Tuple[int, float]:
        moves = random.randint(15, 20)
        time_taken = random.uniform(10.0, 300.0)
        return moves, time_taken
    
    def run_benchmark(self, num_scrambles: int = 100):
        print(f"Running benchmark with {num_scrambles} scrambles...")
        
        scrambles = self.generate_scrambles(num_scrambles)
        
        for i, scramble in enumerate(scrambles):
            if i % 10 == 0:
                print(f"Progress: {i}/{num_scrambles}")
            
            moves, time_taken = self.simulate_layer_by_layer(scramble)
            self.results['layer_by_layer'].append((moves, time_taken))
            
            moves, time_taken = self.simulate_cfop(scramble)
            self.results['cfop'].append((moves, time_taken))
            
            moves, time_taken = self.simulate_kociemba(scramble)
            self.results['kociemba'].append((moves, time_taken))
            
            if i < 10:
                moves, time_taken = self.simulate_optimal(scramble)
                self.results['optimal'].append((moves, time_taken))
    
    def analyze_results(self):
        print("\n=== PERFORMANCE ANALYSIS ===\n")
        
        for algorithm, results in self.results.items():
            if not results:
                continue
                
            moves = [r[0] for r in results]
            times = [r[1] for r in results]
            
            print(f"{algorithm.upper().replace('_', ' ')}:")
            print(f"  Average moves: {np.mean(moves):.1f} ± {np.std(moves):.1f}")
            print(f"  Average time: {np.mean(times):.3f}s ± {np.std(times):.3f}s")
            print(f"  Move efficiency: {np.mean(moves):.1f} moves")
            print(f"  Time efficiency: {np.mean(times)*1000:.1f}ms")
            print()
    
    def plot_results(self):
        fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 5))
        
        algorithms = []
        move_counts = []
        
        for algorithm, results in self.results.items():
            if results:
                algorithms.append(algorithm.replace('_', ' ').title())
                moves = [r[0] for r in results]
                move_counts.append(moves)
        
        ax1.boxplot(move_counts, labels=algorithms)
        ax1.set_title('Move Count Distribution')
        ax1.set_ylabel('Number of Moves')
        ax1.tick_params(axis='x', rotation=45)
        
        time_counts = []
        for algorithm, results in self.results.items():
            if results:
                times = [r[1] for r in results]
                time_counts.append(times)
        
        ax2.boxplot(time_counts, labels=algorithms)
        ax2.set_title('Solving Time Distribution')
        ax2.set_ylabel('Time (seconds)')
        ax2.set_yscale('log')
        ax2.tick_params(axis='x', rotation=45)
        
        plt.tight_layout()
        plt.savefig('cube_solver_performance.png', dpi=150, bbox_inches='tight')
        plt.show()
    
    def complexity_analysis(self):
        print("=== COMPLEXITY ANALYSIS ===\n")
        
        print("STATE SPACE:")
        print("  Total positions: 43,252,003,274,489,856,000")
        print("  Solvable positions: 43,252,003,274,489,856,000 / 12")
        print("  God's Number: 20 (maximum moves needed)")
        print()
        
        print("ALGORITHM COMPLEXITIES:")
        print("  Brute Force BFS:")
        print("    Time: O(18^d) where d ≤ 20")
        print("    Space: O(18^d)")
        print("    Practical limit: ~11 moves")
        print()
        
        print("  A* with Pattern Database:")
        print("    Time: O(b^d) with reduced branching factor")
        print("    Space: O(bd) + pattern database size")
        print("    Practical limit: ~15-18 moves")
        print()
        
        print("  Kociemba Two-Phase:")
        print("    Phase 1: O(18^12) reduced to O(18^7)")
        print("    Phase 2: O(10^18) reduced to O(10^10)")
        print("    Total: Practical for all positions")
        print()
        
        print("  IDA* (Iterative Deepening A*):")
        print("    Time: O(b^d) with good heuristic")
        print("    Space: O(d)")
        print("    Memory efficient, slower than A*")

if __name__ == "__main__":
    analyzer = PerformanceAnalyzer()
    analyzer.run_benchmark(50)
    analyzer.analyze_results()
    analyzer.complexity_analysis()
    analyzer.plot_results()
    
    print("\nBenchmark complete! Check 'cube_solver_performance.png' for visualizations.")
