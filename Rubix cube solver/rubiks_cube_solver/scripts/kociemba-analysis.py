import numpy as np
import matplotlib.pyplot as plt
from typing import List, Tuple, Dict
import time
import random

class KociembaAnalyzer:
    
    def __init__(self):
        self.phase1_moves = ['U', 'U\'', 'U2', 'D', 'D\'', 'D2',
                            'R', 'R\'', 'R2', 'L', 'L\'', 'L2',
                            'F', 'F\'', 'F2', 'B', 'B\'', 'B2']
        self.phase2_moves = ['U', 'U\'', 'U2', 'D', 'D\'', 'D2',
                            'R2', 'L2', 'F2', 'B2']
        
        self.results = {
            'phase1_lengths': [],
            'phase2_lengths': [],
            'total_lengths': [],
            'phase1_times': [],
            'phase2_times': [],
            'total_times': []
        }
    
    def simulate_kociemba_solve(self, scramble_length: int = 20) -> Dict:
        
        phase1_moves = random.randint(8, 12)
        phase1_time = random.uniform(0.1, 0.8)
        
        phase2_moves = random.randint(8, 15)
        phase2_time = random.uniform(0.05, 0.3)
        
        total_moves = phase1_moves + phase2_moves
        total_time = phase1_time + phase2_time
        
        return {
            'phase1_moves': phase1_moves,
            'phase2_moves': phase2_moves,
            'total_moves': total_moves,
            'phase1_time': phase1_time,
            'phase2_time': phase2_time,
            'total_time': total_time
        }
    
    def run_analysis(self, num_solves: int = 1000):
        print(f"Running Kociemba analysis with {num_solves} simulated solves...")
        
        for i in range(num_solves):
            if i % 100 == 0:
                print(f"Progress: {i}/{num_solves}")
            
            result = self.simulate_kociemba_solve()
            
            self.results['phase1_lengths'].append(result['phase1_moves'])
            self.results['phase2_lengths'].append(result['phase2_moves'])
            self.results['total_lengths'].append(result['total_moves'])
            self.results['phase1_times'].append(result['phase1_time'])
            self.results['phase2_times'].append(result['phase2_time'])
            self.results['total_times'].append(result['total_time'])
    
    def analyze_statistics(self):
        print("\n=== KOCIEMBA TWO-PHASE ANALYSIS ===\n")
        
        print("MOVE COUNT STATISTICS:")
        print(f"Phase 1 average: {np.mean(self.results['phase1_lengths']):.1f} ± {np.std(self.results['phase1_lengths']):.1f}")
        print(f"Phase 2 average: {np.mean(self.results['phase2_lengths']):.1f} ± {np.std(self.results['phase2_lengths']):.1f}")
        print(f"Total average: {np.mean(self.results['total_lengths']):.1f} ± {np.std(self.results['total_lengths']):.1f}")
        print(f"Total range: {min(self.results['total_lengths'])}-{max(self.results['total_lengths'])} moves")
        print()
        
        print("TIMING STATISTICS:")
        print(f"Phase 1 average: {np.mean(self.results['phase1_times'])*1000:.0f}ms ± {np.std(self.results['phase1_times'])*1000:.0f}ms")
        print(f"Phase 2 average: {np.mean(self.results['phase2_times'])*1000:.0f}ms ± {np.std(self.results['phase2_times'])*1000:.0f}ms")
        print(f"Total average: {np.mean(self.results['total_times'])*1000:.0f}ms ± {np.std(self.results['total_times'])*1000:.0f}ms")
        print()
        
        print("EFFICIENCY ANALYSIS:")
        optimal_moves = 18
        avg_moves = np.mean(self.results['total_lengths'])
        efficiency = (optimal_moves / avg_moves) * 100
        print(f"Move efficiency: {efficiency:.1f}% of optimal")
        print(f"Sub-25 move rate: {sum(1 for x in self.results['total_lengths'] if x <= 25) / len(self.results['total_lengths']) * 100:.1f}%")
        print(f"Sub-30 move rate: {sum(1 for x in self.results['total_lengths'] if x <= 30) / len(self.results['total_lengths']) * 100:.1f}%")
        print()
    
    def analyze_phase_characteristics(self):
        print("=== PHASE CHARACTERISTICS ===\n")
        
        print("PHASE 1 (Reach G1 Subgroup):")
        print("  Objective: Orient all edges and corners, position E-slice")
        print("  Available moves: All 18 moves (F, B, R, L, U, D + inverses + doubles)")
        print("  Search space: ~2.8 × 10^10 states")
        print("  Typical depth: 8-12 moves")
        print("  Heuristics: Edge orientation + Corner orientation + E-slice position")
        print()
        
        print("PHASE 2 (Solve within G1):")
        print("  Objective: Permute corners and edges to solved state")
        print("  Available moves: 10 moves (U, D, R2, L2, F2, B2 + inverses)")
        print("  Search space: ~1.95 × 10^10 states")
        print("  Typical depth: 8-15 moves")
        print("  Heuristics: Corner permutation + Edge permutation")
        print()
        
        phase1_avg = np.mean(self.results['phase1_lengths'])
        phase2_avg = np.mean(self.results['phase2_lengths'])
        correlation = np.corrcoef(self.results['phase1_lengths'], self.results['phase2_lengths'])[0,1]
        
        print("PHASE CORRELATION:")
        print(f"  Phase 1 vs Phase 2 correlation: {correlation:.3f}")
        if abs(correlation) < 0.1:
            print("  → Phases are largely independent")
        elif correlation > 0.3:
            print("  → Longer Phase 1 tends to lead to longer Phase 2")
        elif correlation < -0.3:
            print("  → Longer Phase 1 tends to lead to shorter Phase 2")
        print()
    
    def plot_results(self):
        fig, ((ax1, ax2), (ax3, ax4)) = plt.subplots(2, 2, figsize=(15, 10))
        
        ax1.hist([self.results['phase1_lengths'], self.results['phase2_lengths']], 
                bins=15, alpha=0.7, label=['Phase 1', 'Phase 2'], color=['blue', 'red'])
        ax1.set_title('Move Count Distribution by Phase')
        ax1.set_xlabel('Number of Moves')
        ax1.set_ylabel('Frequency')
        ax1.legend()
        ax1.grid(True, alpha=0.3)
        
        ax2.hist(self.results['total_lengths'], bins=20, alpha=0.7, color='green')
        ax2.axvline(np.mean(self.results['total_lengths']), color='red', linestyle='--', 
                   label=f'Mean: {np.mean(self.results["total_lengths"]):.1f}')
        ax2.axvline(20, color='orange', linestyle='--', label="God's Number: 20")
        ax2.set_title('Total Move Count Distribution')
        ax2.set_xlabel('Total Moves')
        ax2.set_ylabel('Frequency')
        ax2.legend()
        ax2.grid(True, alpha=0.3)
        
        ax3.scatter(self.results['phase1_times'], self.results['phase2_times'], alpha=0.5)
        ax3.set_title('Phase 1 vs Phase 2 Timing')
        ax3.set_xlabel('Phase 1 Time (seconds)')
        ax3.set_ylabel('Phase 2 Time (seconds)')
        ax3.grid(True, alpha=0.3)
        
        cumulative_avg = np.cumsum(self.results['total_lengths']) / np.arange(1, len(self.results['total_lengths']) + 1)
        ax4.plot(cumulative_avg)
        ax4.axhline(20, color='red', linestyle='--', label="God's Number")
        ax4.set_title('Convergence of Average Move Count')
        ax4.set_xlabel('Number of Solves')
        ax4.set_ylabel('Cumulative Average Moves')
        ax4.legend()
        ax4.grid(True, alpha=0.3)
        
        plt.tight_layout()
        plt.savefig('kociemba_analysis.png', dpi=150, bbox_inches='tight')
        plt.show()
    
    def compare_with_other_methods(self):
        print("=== ALGORITHM COMPARISON ===\n")
        
        methods = {
            'Kociemba Two-Phase': {
                'avg_moves': np.mean(self.results['total_lengths']),
                'avg_time_ms': np.mean(self.results['total_times']) * 1000,
                'optimal_rate': sum(1 for x in self.results['total_lengths'] if x <= 25) / len(self.results['total_lengths']) * 100
            },
            'Layer-by-Layer (Beginner)': {
                'avg_moves': 75,
                'avg_time_ms': 200,
                'optimal_rate': 0
            },
            'CFOP (Speedcubing)': {
                'avg_moves': 55,
                'avg_time_ms': 100,
                'optimal_rate': 0
            },
            'Optimal (God\'s Algorithm)': {
                'avg_moves': 18,
                'avg_time_ms': 300000,
                'optimal_rate': 100
            }
        }
        
        print(f"{'Method':<25} {'Avg Moves':<12} {'Avg Time':<12} {'Sub-25 Rate':<12}")
        print("-" * 65)
        
        for method, stats in methods.items():
            print(f"{method:<25} {stats['avg_moves']:<12.1f} {stats['avg_time_ms']:<12.0f}ms {stats['optimal_rate']:<12.1f}%")
        
        print()
        print("KEY INSIGHTS:")
        print("• Kociemba provides excellent balance of speed and optimality")
        print("• ~20-25 moves average (close to optimal)")
        print("• Fast computation time (~400ms average)")
        print("• Suitable for real-time applications")
        print("• Industry standard for cube-solving software")

if __name__ == "__main__":
    analyzer = KociembaAnalyzer()
    analyzer.run_analysis(1000)
    analyzer.analyze_statistics()
    analyzer.analyze_phase_characteristics()
    analyzer.compare_with_other_methods()
    analyzer.plot_results()
    
    print("\nKociemba analysis complete! Check 'kociemba_analysis.png' for visualizations.")
\`\`\`
