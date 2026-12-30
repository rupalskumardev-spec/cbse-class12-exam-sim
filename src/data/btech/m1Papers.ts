import type { SamplePaper } from '../../types/exam';
import { buildCsvtuPaper } from './btechBuilder';
import type { BtechPaperSpec } from './btechBuilder';

const M1_SPECS: BtechPaperSpec[] = [
  {
    paperNumber: 1,
    focusSubtitle: 'Standard Level – B.S. Grewal Pattern',
    units: [
      {
        unitTitle: 'Unit I: Matrices',
        parts: [
          {
            label: '(a)',
            marks: 4,
            prompt: 'Find the rank of the matrix A = [[1, 2, 3, 0], [2, 4, 3, 2], [3, 2, 1, 3]] by reducing it to normal form.',
            answer: 'Apply R2 → R2 − 2R1 and R3 → R3 − 3R1 giving [[1,2,3,0],[0,0,-3,2],[0,-4,-8,3]]. Apply column operations C2→C2−2C1, C3→C3−3C1, swap R2↔R3 and reduce to normal form [I₃ | 0]. Hence Rank ρ(A) = 3.',
          },
          {
            label: '(b)',
            marks: 8,
            prompt: 'Test the consistency of the system of equations and solve if consistent: x + y + z = 6, x + 2y + 3z = 14, x + 4y + 7z = 30.',
            answer: 'Augmented matrix [A|B] reduces via R2→R2−R1 and R3→R3−R1 to [[1,1,1|6],[0,1,2|8],[0,3,6|24]], and R3→R3−3R2 gives zero row [0,0,0|0]. Since ρ(A) = ρ([A|B]) = 2 < 3, the system is consistent with infinitely many solutions: set z = k ⇒ y = 8 − 2k, x = k − 2.',
          },
          {
            label: '(c)',
            marks: 8,
            prompt: 'Find all the eigenvalues and eigenvectors of the matrix A = [[8, −6, 2], [−6, 7, −4], [2, −4, 3]].',
            answer: 'Characteristic equation |A − λI| = −(λ³ − 18λ² + 45λ) = 0 ⇒ λ = 0, 3, 15. Solving (A − λI)X = 0 gives eigenvectors: for λ = 0 → (1, 2, 2)ᵀ; for λ = 3 → (2, 1, −2)ᵀ; for λ = 15 → (2, −2, 1)ᵀ.',
          },
          {
            label: '(d)',
            marks: 8,
            prompt: 'Verify Cayley–Hamilton theorem for A = [[1, 2, −1], [2, 1, −2], [2, −2, 1]] and hence find A⁻¹.',
            answer: 'Characteristic equation: λ³ − 3λ² − 3λ + 9 = 0. Computing A² = [[3,6,−6],[0,9,−6],[0,0,3]] and A³ = [[3,12,−21],[6,21,−24],[6,−6,3]], we get A³ − 3A² − 3A + 9I = 0 (verified). Multiplying by A⁻¹: A⁻¹ = (1/9)(−A² + 3A + 3I) = (1/3)[[1, 0, 1], [2, −1, 0], [2, −2, 1]].',
          },
        ],
      },
      {
        unitTitle: 'Unit II: Differential Calculus',
        parts: [
          {
            label: '(a)',
            marks: 4,
            prompt: 'Verify Rolle’s theorem for f(x) = eˣ sin x in [0, π].',
            answer: 'f(x) is continuous on [0, π], differentiable on (0, π), and f(0) = 0 = f(π). Now f′(x) = eˣ(sin x + cos x) = 0 ⇒ tan x = −1 ⇒ x = 3π/4 ∈ (0, π). Rolle’s theorem is verified.',
          },
          {
            label: '(b)',
            marks: 8,
            prompt: 'If y = a cos(log x) + b sin(log x), prove that x²y_{n+2} + (2n + 1)xy_{n+1} + (n² + 1)y_n = 0.',
            answer: 'Differentiating once: xy₁ = −a sin(log x) + b cos(log x). Differentiating again: x²y₂ + xy₁ + y = 0. Applying Leibnitz’s theorem to differentiate n times: (x²y_{n+2} + 2nxy_{n+1} + n(n−1)y_n) + (xy_{n+1} + ny_n) + y_n = 0 ⇒ x²y_{n+2} + (2n + 1)xy_{n+1} + (n² + 1)y_n = 0.',
          },
          {
            label: '(c)',
            marks: 8,
            prompt: 'Expand log(1 + sin x) in powers of x up to the term containing x⁴ using Maclaurin’s series.',
            answer: 'Let y = log(1 + sin x) ⇒ y(0) = 0; y₁ = cos x / (1 + sin x) ⇒ y₁(0) = 1; y₂ = −1/(1 + sin x) ⇒ y₂(0) = −1; y₃ = cos x/(1 + sin x)² ⇒ y₃(0) = 1; y₄(0) = −2. Thus log(1 + sin x) = x − x²/2 + x³/6 − x⁴/12 + ...',
          },
          {
            label: '(d)',
            marks: 8,
            prompt: 'Trace the cardioid curve r = a(1 + cos θ).',
            answer: '1. Symmetry: Symmetric about initial line θ = 0 (since cos(−θ) = cos θ). 2. Pole: r = 0 when θ = π (passes through pole with tangent θ = π). 3. Intercepts: θ = 0 ⇒ r = 2a; θ = π/2 ⇒ r = a; θ = π ⇒ r = 0. 4. Region: 0 ≤ r ≤ 2a (bounded heart-shaped curve pointing right along θ = 0).',
          },
        ],
      },
      {
        unitTitle: 'Unit III: Partial Differentiation',
        parts: [
          {
            label: '(a)',
            marks: 4,
            prompt: 'If x = r cos θ and y = r sin θ, prove that ∂(x, y)/∂(r, θ) = r.',
            answer: 'J = |∂x/∂r  ∂x/∂θ; ∂y/∂r  ∂y/∂θ| = |cos θ  −r sin θ; sin θ  r cos θ| = r cos²θ + r sin²θ = r.',
          },
          {
            label: '(b)',
            marks: 8,
            prompt: 'Verify Euler’s theorem for the homogeneous function u = sin⁻¹(x/y) + tan⁻¹(y/x).',
            answer: 'Here u(tx, ty) = t⁰ u(x, y), so u is homogeneous of degree n = 0. Computing ∂u/∂x = 1/√(y²−x²) − y/(x²+y²) and ∂u/∂y = −x/(y√(y²−x²)) + x/(x²+y²), we obtain x(∂u/∂x) + y(∂u/∂y) = 0 = 0·u. Verified.',
          },
          {
            label: '(c)',
            marks: 8,
            prompt: 'Find the maxima and minima of the function f(x, y) = x³ + y³ − 3axy.',
            answer: 'f_x = 3x² − 3ay = 0, f_y = 3y² − 3ax = 0 ⇒ stationary points (0, 0) and (a, a). Second derivatives: r = 6x, s = −3a, t = 6y. At (0, 0): rt − s² = −9a² < 0 (saddle point). At (a, a): rt − s² = 27a² > 0; if a > 0, r = 6a > 0 ⇒ Local Minimum f(a, a) = −a³; if a < 0, Local Maximum.',
          },
          {
            label: '(d)',
            marks: 8,
            prompt: 'Using Lagrange’s method of undetermined multipliers, find the shortest distance from the origin to the sphere x² + y² + z² = 10.',
            answer: 'Minimize f = x² + y² + z² subject to g = x² + y² + z² − 10 = 0 (or shift sphere if plane; here every point on x² + y² + z² = 10 has constant distance √10 from origin). Using F = f + λg: 2x(1+λ)=0, 2y(1+λ)=0, 2z(1+λ)=0 ⇒ λ = −1 and every point on the sphere yields shortest distance = √10.',
          },
        ],
      },
      {
        unitTitle: 'Unit IV: Integral Calculus',
        parts: [
          {
            label: '(a)',
            marks: 4,
            prompt: 'Derive the reduction formula for ∫ sinⁿ x dx.',
            answer: 'Write ∫ sinⁿ x dx = ∫ sinⁿ⁻¹x · sin x dx. Integrate by parts (u = sinⁿ⁻¹x, dv = sin x dx): I_n = −sinⁿ⁻¹x cos x + (n−1) ∫ sinⁿ⁻²x (1 − sin²x) dx ⇒ n I_n = −sinⁿ⁻¹x cos x + (n−1) I_{n−2} ⇒ I_n = −(sinⁿ⁻¹x cos x)/n + ((n−1)/n) I_{n−2}.',
          },
          {
            label: '(b)',
            marks: 8,
            prompt: 'Find the entire perimeter of the cardioid r = a(1 + cos θ).',
            answer: 'dr/dθ = −a sin θ. Arc element ds = √(r² + (dr/dθ)²) dθ = a√(2 + 2 cos θ) dθ = 2a cos(θ/2) dθ. Total perimeter = 2 ∫₀^π 2a cos(θ/2) dθ = 4a [2 sin(θ/2)]₀^π = 8a.',
          },
          {
            label: '(c)',
            marks: 8,
            prompt: 'Find the volume of the sphere generated by revolving the circle x² + y² = a² about the x-axis.',
            answer: 'V = ∫_{-a}^{a} π y² dx = 2π ∫₀^a (a² − x²) dx = 2π [a²x − x³/3]₀^a = (4/3) π a³.',
          },
          {
            label: '(d)',
            marks: 8,
            prompt: 'Evaluate ∫₀^∞ (e^{−ax} − e^{−bx})/x dx using differentiation under the integral sign.',
            answer: 'Let I(a) = ∫₀^∞ (e^{−ax} − e^{−bx})/x dx. Differentiating w.r.t. a: dI/da = −∫₀^∞ e^{−ax} dx = −1/a. Integrating w.r.t. a: I(a) = −log a + C. Since I(b) = 0 ⇒ C = log b. Hence I = log(b/a).',
          },
        ],
      },
      {
        unitTitle: 'Unit V: Ordinary Differential Equations',
        parts: [
          {
            label: '(a)',
            marks: 4,
            prompt: 'Solve d²y/dx² − 4(dy/dx) + 4y = 0.',
            answer: 'Auxiliary equation: m² − 4m + 4 = (m − 2)² = 0 ⇒ m = 2, 2 (repeated roots). General solution: y = (C₁ + C₂x)e^{2x}.',
          },
          {
            label: '(b)',
            marks: 8,
            prompt: 'Solve the exact differential equation (y² + 2xy)dx + (x² + 2xy)dy = 0.',
            answer: 'M = y² + 2xy, N = x² + 2xy. ∂M/∂y = 2y + 2x = ∂N/∂x (Exact). Solution: ∫(y² + 2xy) dx + ∫ 0 dy = C ⇒ xy² + x²y = C.',
          },
          {
            label: '(c)',
            marks: 8,
            prompt: 'Solve Clairaut’s equation y = px + p².',
            answer: 'Directly in Clairaut form y = px + f(p). Replace p = c for general solution: y = cx + c². For singular solution, differentiate w.r.t. p: x + 2p = 0 ⇒ p = −x/2 ⇒ y = −x²/4 (or x² + 4y = 0).',
          },
          {
            label: '(d)',
            marks: 8,
            prompt: 'Solve d²y/dx² + y = sec x by the method of variation of parameters.',
            answer: 'CF: y_c = C₁ cos x + C₂ sin x (u = cos x, v = sin x). Wronskian W = cos²x + sin²x = 1. A(x) = −∫ v·R/W dx = −∫ tan x dx = log|cos x|; B(x) = ∫ u·R/W dx = ∫ 1 dx = x. Hence y = C₁ cos x + C₂ sin x + cos x log|cos x| + x sin x.',
          },
        ],
      },
    ],
  },
  {
    paperNumber: 2,
    focusSubtitle: 'Analytical & Proof Focus – H.K. Dass Pattern',
    units: [
      {
        unitTitle: 'Unit I: Matrices',
        parts: [
          {
            label: '(a)',
            marks: 4,
            prompt: 'Find the rank of A = [[2, 3, −1, −1], [1, −1, −2, −4], [3, 1, 3, −2]] using echelon form.',
            answer: 'Swap R1↔R2: [[1,−1,−2,−4],[2,3,−1,−1],[3,1,3,−2]]. Eliminate below pivot: R2→R2−2R1 = [0,5,3,7], R3→R3−3R1 = [0,4,9,10]. All 3 rows are linearly independent (5×9 − 3×4 ≠ 0) ⇒ Rank = 3.',
          },
          {
            label: '(b)',
            marks: 8,
            prompt: 'Find the inverse of A = [[1, 1, 3], [1, 3, −3], [−2, −4, −4]] by Gauss–Jordan method.',
            answer: 'Augment [A|I] and apply row reductions to [I | A⁻¹]. Here det(A) = −8, and A⁻¹ = (1/4)[[6, 2, 3], [−5/2, −1/2, −3/2], [−1/2, −1/2, −1/2]] = (1/8)[[12, 4, 6], [−5, −1, −3], [−1, −1, −1]].',
          },
          {
            label: '(c)',
            marks: 8,
            prompt: 'Find the eigenvalues and eigenvectors of A = [[2, 0, 1], [0, 2, 0], [1, 0, 2]].',
            answer: 'Characteristic eq: (2 − λ)[(2 − λ)² − 1] = 0 ⇒ λ = 1, 2, 3. Eigenvectors: λ = 1 → (1, 0, −1)ᵀ; λ = 2 → (0, 1, 0)ᵀ; λ = 3 → (1, 0, 1)ᵀ.',
          },
          {
            label: '(d)',
            marks: 8,
            prompt: 'State and verify Cayley–Hamilton theorem for A = [[1, 0, 0], [1, 0, 1], [0, 1, 0]] and compute A⁴.',
            answer: 'Characteristic eq: (1−λ)(λ²−1) = 0 ⇒ λ³ − λ² − λ + 1 = 0. Verified A³ − A² − A + I = 0. From A³ = A² + A − I, multiply by A: A⁴ = A³ + A² − A = 2A² − I = [[1,0,0],[2,1,0],[2,0,1]].',
          },
        ],
      },
      {
        unitTitle: 'Unit II: Differential Calculus',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Verify Lagrange’s mean value theorem for f(x) = x³ − 3x in [0, 1].', answer: 'f is continuous on [0,1] and differentiable on (0,1). (f(1)−f(0))/(1−0) = (−2−0)/1 = −2. Set f′(c) = 3c² − 3 = −2 ⇒ c² = 1/3 ⇒ c = 1/√3 ∈ (0, 1). Verified.' },
          { label: '(b)', marks: 8, prompt: 'Find the nth derivative of y = e^{ax} sin bx using Leibnitz’s theorem (or standard formula).', answer: 'y_n = rⁿ e^{ax} sin(bx + nφ), where r = √(a² + b²) and φ = tan⁻¹(b/a) (proven by induction or Leibnitz on e^{ax} · sin bx).' },
          { label: '(c)', marks: 8, prompt: 'Expand tan x in powers of (x − π/4) using Taylor’s series up to the third degree.', answer: 'Let h = x − π/4. f(π/4)=1, f′(π/4)=2, f″(π/4)=4, f‴(π/4)=16. Hence tan x = 1 + 2(x − π/4) + 2(x − π/4)² + (8/3)(x − π/4)³ + ...' },
          { label: '(d)', marks: 8, prompt: 'Trace the cissoid curve y²(2a − x) = x³.', answer: 'Symmetric about x-axis; passes through origin with cusp (tangent y = 0); real only for 0 ≤ x < 2a; vertical asymptote at x = 2a.' },
        ],
      },
      {
        unitTitle: 'Unit III: Partial Differentiation',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Show that u = x + y and v = x² + y² are functionally independent using the Jacobian.', answer: '∂(u, v)/∂(x, y) = |1  1; 2x  2y| = 2(y − x) ≠ 0 identically. Hence u and v are functionally independent.' },
          { label: '(b)', marks: 8, prompt: 'If u = log((x⁴ + y⁴)/(x + y)), prove that x(∂u/∂x) + y(∂u/∂y) = 3.', answer: 'Set z = eᵘ = (x⁴ + y⁴)/(x + y), homogeneous of degree 4 − 1 = 3. By Euler’s theorem: x(∂z/∂x) + y(∂z/∂y) = 3z ⇒ eᵘ(x u_x + y u_y) = 3eᵘ ⇒ x u_x + y u_y = 3.' },
          { label: '(c)', marks: 8, prompt: 'Find the stationary points of f(x, y) = x² + y² + 6xy and classify them.', answer: 'f_x = 2x + 6y = 0, f_y = 6x + 2y = 0 ⇒ only stationary point (0, 0). r = 2, s = 6, t = 2 ⇒ rt − s² = 4 − 36 = −32 < 0 ⇒ (0, 0) is a Saddle Point.' },
          { label: '(d)', marks: 8, prompt: 'Find the dimensions of the rectangular box of maximum volume that can be inscribed in a sphere of radius R.', answer: 'Maximize V = 8xyz subject to x² + y² + z² = R². By Lagrange multipliers: x = y = z = R/√3. Thus the box is a cube of side 2R/√3 (Volume = 8R³/(3√3)).' },
        ],
      },
      {
        unitTitle: 'Unit IV: Integral Calculus',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Obtain the reduction formula for ∫₀^{π/2} cosⁿ x dx.', answer: 'I_n = ((n − 1)/n) I_{n−2} (Wallis’s formula: [(n−1)(n−3)... / (n(n−2)...)] × (π/2 if n even, else 1)).' },
          { label: '(b)', marks: 8, prompt: 'Find the arc length of the curve y = log(sec x) from x = 0 to x = π/3.', answer: 'dy/dx = tan x ⇒ √(1 + tan²x) = sec x. Arc length L = ∫₀^{π/3} sec x dx = [log|sec x + tan x|]₀^{π/3} = log(2 + √3).' },
          { label: '(c)', marks: 8, prompt: 'Find the volume of the solid generated by revolving the area bounded by y² = 4ax, the x-axis, and x = a about the x-axis.', answer: 'V = ∫₀^a π y² dx = π ∫₀^a 4ax dx = 2πa³.' },
          { label: '(d)', marks: 8, prompt: 'Evaluate ∫₀¹ (x^α − 1)/log x dx (α ≥ 0) by differentiating under the integral sign.', answer: 'dI/dα = ∫₀¹ x^α dx = 1/(α + 1). Integrating gives I(α) = log(α + 1) + C. At α = 0, I(0) = 0 ⇒ C = 0. Answer = log(α + 1).' },
        ],
      },
      {
        unitTitle: 'Unit V: Ordinary Differential Equations',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Solve Cauchy’s equation x²(d²y/dx²) + x(dy/dx) + y = log x.', answer: 'Put x = eᵗ (t = log x): (D² + 1)y = t where D = d/dt. CF: C₁ cos t + C₂ sin t; PI: t. Solution: y = C₁ cos(log x) + C₂ sin(log x) + log x.' },
          { label: '(b)', marks: 8, prompt: 'Solve (y⁴ + 2y)dx + (xy³ + 2y⁴ − 4x)dy = 0 by finding an integrating factor.', answer: '(∂N/∂x − ∂M/∂y)/M = (y³ − 4 − 4y³ − 2)/(y⁴ + 2y) = −3(y³ + 2)/[y(y³ + 2)] = −3/y. IF = e^{∫−3/y dy} = 1/y³. Multiplying by 1/y³ makes exact: ∫(y + 2/y²) dx + ∫2y dy = C ⇒ xy − 2x/y² + y² = C.' },
          { label: '(c)', marks: 8, prompt: 'Solve y = px + √(a²p² + b²).', answer: 'Clairaut’s equation! General solution: y = cx + √(a²c² + b²). Differentiating w.r.t. p gives x²/a² + y²/b² = 1 (ellipse singular envelope).' },
          { label: '(d)', marks: 8, prompt: 'Solve d²y/dx² + 4y = tan 2x using variation of parameters.', answer: 'CF: C₁ cos 2x + C₂ sin 2x (W = 2). PI: −(1/4) cos 2x log|sec 2x + tan 2x|.' },
        ],
      },
    ],
  },
  {
    paperNumber: 3,
    focusSubtitle: 'High-Yield PYQ Mirror – Kreyszig & Grewal Pattern',
    units: [
      {
        unitTitle: 'Unit I: Matrices',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Determine the rank of A = [[0, 1, 2, −2], [4, 0, 2, 6], [2, 1, 3, 2]].', answer: 'Note that R1 + (1/2)R2 = [2, 1, 3, 1] ≠ R3 ([2, 1, 3, 2]), so the 3rd row is linearly independent after row reduction ⇒ Rank ρ(A) = 3.' },
          { label: '(b)', marks: 8, prompt: 'Check consistency and solve the homogeneous system: x + 2y + 3z = 0, 2x + 3y + 4z = 0, 3x + 4y + 5z = 0.', answer: 'Row operations reduce to x + 2y + 3z = 0 and y + 2z = 0 (Rank = 2 < 3). Always consistent; infinite non-trivial solutions: z = k, y = −2k, x = k.' },
          { label: '(c)', marks: 8, prompt: 'Find all eigenvalues and eigenvectors of A = [[3, −1, 1], [−1, 5, −1], [1, −1, 3]].', answer: 'Characteristic equation gives λ = 2, 3, 6. Eigenvectors: λ = 2 → (1, 0, −1)ᵀ; λ = 3 → (1, 1, 1)ᵀ; λ = 6 → (1, −2, 1)ᵀ.' },
          { label: '(d)', marks: 8, prompt: 'Verify Cayley–Hamilton theorem for A = [[2, −1, 1], [−1, 2, −1], [1, −1, 2]] and hence find A⁻¹.', answer: 'Characteristic eq: λ³ − 6λ² + 9λ − 4 = 0. Verified A³ − 6A² + 9A − 4I = 0. A⁻¹ = (1/4)(A² − 6A + 9I) = (1/4)[[3, 1, −1], [1, 3, 1], [−1, 1, 3]].' },
        ],
      },
      {
        unitTitle: 'Unit II: Differential Calculus',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Verify Cauchy’s mean value theorem for f(x) = eˣ and g(x) = e^{−x} on [a, b].', answer: 'f′(c)/g′(c) = −e^{2c} = (eᵇ − eᵃ)/(e^{−b} − e^{−a}) = −e^{a+b} ⇒ c = (a + b)/2 ∈ (a, b). Verified.' },
          { label: '(b)', marks: 8, prompt: 'If y = sin(m sin⁻¹x), prove that (1 − x²)y_{n+2} − (2n + 1)xy_{n+1} + (m² − n²)y_n = 0.', answer: 'Squaring y₁ = m cos(m sin⁻¹x)/√(1−x²): (1−x²)y₁² = m²(1−y²). Differentiating once gives (1−x²)y₂ − xy₁ + m²y = 0. Applying Leibnitz theorem n times yields (1−x²)y_{n+2} − (2n+1)xy_{n+1} + (m²−n²)y_n = 0.' },
          { label: '(c)', marks: 8, prompt: 'Find the Maclaurin series expansion of e^{ax} cos bx up to the x³ term.', answer: 'Multiply series of e^{ax} and cos bx (or evaluate derivatives at 0): 1 + ax + ((a² − b²)/2)x² + ((a³ − 3ab²)/6)x³ + ...' },
          { label: '(d)', marks: 8, prompt: 'Trace the Folium of Descartes: x³ + y³ = 3axy.', answer: 'Symmetric about y = x; passes through origin as node with tangents x = 0 and y = 0; loop in 1st quadrant with vertex (3a/2, 3a/2); oblique asymptote x + y + a = 0.' },
        ],
      },
      {
        unitTitle: 'Unit III: Partial Differentiation',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Find the Jacobian ∂(u, v, w)/∂(x, y, z) where u = x + y + z, v = y + z, w = z.', answer: 'Upper triangular matrix [[1, 1, 1], [0, 1, 1], [0, 0, 1]] ⇒ Determinant J = 1.' },
          { label: '(b)', marks: 8, prompt: 'If u = (x^{1/4} + y^{1/4})/(x^{1/5} + y^{1/5}), prove that x(∂u/∂x) + y(∂u/∂y) = (1/20)u.', answer: 'Degree of u = 1/4 − 1/5 = 1/20. By Euler’s theorem for homogeneous function of degree n = 1/20, x u_x + y u_y = (1/20)u.' },
          { label: '(c)', marks: 8, prompt: 'Find the extreme values of f(x, y) = x³ + y³ − 3x − 12y + 20.', answer: 'f_x = 3(x²−1)=0, f_y = 3(y²−4)=0 ⇒ (±1, ±2). At (1, 2): rt−s² = 72 > 0, r = 6 > 0 ⇒ Min = 2. At (−1, −2): rt−s² = 72 > 0, r = −6 < 0 ⇒ Max = 38. (1, −2) and (−1, 2) are saddle points.' },
          { label: '(d)', marks: 8, prompt: 'Find the minimum value of x² + y² + z² subject to xyz = a³.', answer: 'By Lagrange multipliers: 2x + λyz = 0 ⇒ 2x² = −λa³ = 2y² = 2z² ⇒ x = y = z = a. Minimum value = 3a².' },
        ],
      },
      {
        unitTitle: 'Unit IV: Integral Calculus',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Derive the reduction formula for ∫ tanⁿ x dx.', answer: 'Write tanⁿx = tanⁿ⁻²x (sec²x − 1). Integrate: I_n = tanⁿ⁻¹x / (n − 1) − I_{n−2}.' },
          { label: '(b)', marks: 8, prompt: 'Find the length of one arch of the cycloid x = a(θ + sin θ), y = a(1 − cos θ).', answer: 'ds/dθ = √(a²(1+cos θ)² + a² sin²θ) = 2a cos(θ/2). One arch θ ∈ [−π, π]: L = 2 ∫₀^π 2a cos(θ/2) dθ = 8a.' },
          { label: '(c)', marks: 8, prompt: 'Find the area enclosed between the parabolas y² = 4ax and x² = 4ay.', answer: 'Intersection at (0,0) and (4a, 4a). Area = ∫₀^{4a} (2√(ax) − x²/(4a)) dx = (16/3) a².' },
          { label: '(d)', marks: 8, prompt: 'Evaluate ∫₀^{π/2} log(a² cos²x + b² sin²x) dx.', answer: 'Differentiating w.r.t. parameter or standard integral I = π log((a + b)/2) (with a, b > 0).' },
        ],
      },
      {
        unitTitle: 'Unit V: Ordinary Differential Equations',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Solve (D³ − 1)y = 0.', answer: 'm³ − 1 = 0 ⇒ m = 1, (−1 ± i√3)/2. Solution: y = C₁ eˣ + e^{−x/2}[C₂ cos(√3 x/2) + C₃ sin(√3 x/2)].' },
          { label: '(b)', marks: 8, prompt: 'Solve (eʸ + 1)cos x dx + eʸ sin x dy = 0.', answer: 'Separate variables: (cos x / sin x) dx + (eʸ / (eʸ + 1)) dy = 0 ⇒ log|sin x| + log(eʸ + 1) = log C ⇒ (eʸ + 1) sin x = C.' },
          { label: '(c)', marks: 8, prompt: 'Solve y = 2px + y²p³ (solvable for y).', answer: 'Rewrite 2x = y/p − y²p² and differentiate w.r.t. y: 2/p = 1/p − (y/p²)(dp/dy) − 2yp² − 2y²p(dp/dy) ⇒ (1/p + 2yp²) + (y/p² + 2y²p)(dp/dy) = 0 ⇒ (1/p + 2yp²)[1 + (y/p)(dp/dy)] = 0 ⇒ py = c. Substituting p = c/y into the original equation gives y² = 2cx + c³.' },
          { label: '(d)', marks: 8, prompt: 'Solve Legendre’s linear equation (1 + x)²(d²y/dx²) + 3(1 + x)(dy/dx) + y = 0.', answer: 'Put 1 + x = eᵗ: [D(D − 1) + 3D + 1]y = 0 ⇒ (D + 1)² y = 0 ⇒ y = (C₁ + C₂ log(1 + x)) / (1 + x).' },
        ],
      },
    ],
  },
  {
    paperNumber: 4,
    focusSubtitle: 'Application & Parameter Focus – R.K. Jain Pattern',
    units: [
      {
        unitTitle: 'Unit I: Matrices',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Reduce A = [[1, 1, 1], [1, 3, 2], [1, −1, 2]] to normal form and state its rank.', answer: 'R2→R2−R1 = [0,2,1], R3→R3−R1 = [0,−2,1]. R3→R3+R2 = [0,0,2]. Three non-zero pivots ⇒ Normal form I₃ ⇒ Rank = 3.' },
          { label: '(b)', marks: 8, prompt: 'Investigate for what values of λ and µ the system x+y+z = 6, x+2y+3z = 10, x+2y+λz = µ has: (i) no solution, (ii) unique solution, (iii) infinite solutions.', answer: 'Reduce [A|B] to [[1,1,1|6],[0,1,2|4],[0,0,λ−3|µ−10]]. (i) No solution: λ = 3 and µ ≠ 10; (ii) Unique solution: λ ≠ 3 (any µ); (iii) Infinite solutions: λ = 3 and µ = 10.' },
          { label: '(c)', marks: 8, prompt: 'Find eigenvalues and eigenvectors of the upper triangular matrix A = [[1, 2, 3], [0, 2, 3], [0, 0, 2]].', answer: 'Eigenvalues are diagonal entries: λ = 1, 2, 2. For λ = 1: (1, 0, 0)ᵀ. For λ = 2: solving [[−1,2,3],[0,0,3],[0,0,0]]X = 0 gives z = 0, x = 2y ⇒ single independent eigenvector (2, 1, 0)ᵀ.' },
          { label: '(d)', marks: 8, prompt: 'Verify Cayley–Hamilton theorem for A = [[1, 0, −1], [1, 2, 1], [2, 2, 3]] and find A⁻¹.', answer: 'Characteristic eq: λ³ − 6λ² + 9λ − 4 = 0. Verified A³ − 6A² + 9A − 4I = 0. A⁻¹ = (1/4)(A² − 6A + 9I) = (1/4)[[4, −2, 2], [−1, 5, −2], [−2, −2, 2]].' },
        ],
      },
      {
        unitTitle: 'Unit II: Differential Calculus',
        parts: [
          { label: '(a)', marks: 4, prompt: 'State Rolle’s theorem and Lagrange’s MVT. Test Rolle’s theorem on f(x) = |x| on [−1, 1].', answer: 'f(x) = |x| is continuous on [−1,1] and f(−1)=f(1)=1, but NOT differentiable at x = 0 ∈ (−1, 1) (LHD = −1 ≠ RHD = +1). Thus Rolle’s theorem is NOT applicable.' },
          { label: '(b)', marks: 8, prompt: 'Find the nth derivative of y = x² / ((x − 1)(x − 2)).', answer: 'Partial fractions: y = 1 + 4/(x − 2) − 1/(x − 1). For n ≥ 1: y_n = (−1)ⁿ n! [4/(x − 2)^{n+1} − 1/(x − 1)^{n+1}].' },
          { label: '(c)', marks: 8, prompt: 'Expand eˣ log(1 + y) in powers of x and y up to terms of second degree using Taylor’s theorem.', answer: 'eˣ = 1 + x + x²/2 + ..., log(1+y) = y − y²/2 + ... Multiplying up to degree 2: y + xy − y²/2 + ...' },
          { label: '(d)', marks: 8, prompt: 'Trace the curve x²y² = a²(y² − x²).', answer: 'Symmetric about both axes and origin; node at origin with tangents y = ±x; real only for |x| < a; vertical asymptotes x = ±a.' },
        ],
      },
      {
        unitTitle: 'Unit III: Partial Differentiation',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Explain the use of Jacobians in computing partial derivatives of implicit functions.', answer: 'If F(x, y, u, v) = 0 and G(x, y, u, v) = 0 define u, v implicitly in terms of x, y, then ∂(u,v)/∂(x,y) = (−1)² [∂(F,G)/∂(x,y)] / [∂(F,G)/∂(u,v)], and individual partials follow by Cramer’s rule.' },
          { label: '(b)', marks: 8, prompt: 'State and prove Euler’s theorem for a homogeneous function u = xⁿ yᵐ f(y/x) of degree (n + m).', answer: 'Differentiate u = x^{n+m} φ(y/x) partially w.r.t. x and y, multiply by x and y respectively, and add: φ′ terms cancel cleanly leaving x(∂u/∂x) + y(∂u/∂y) = (n + m)u.' },
          { label: '(c)', marks: 8, prompt: 'Find the maxima and minima of f(x, y) = sin x + sin y + sin(x + y) for 0 < x, y < π.', answer: 'f_x = cos x + cos(x+y) = 0 and f_y = cos y + cos(x+y) = 0 ⇒ x = y = π/3. r = −√3, s = −√3/2, t = −√3 ⇒ rt − s² = 9/4 > 0, r < 0 ⇒ Local Maximum at (π/3, π/3) = 3√3/2.' },
          { label: '(d)', marks: 8, prompt: 'Find max and min distances from origin to x² + y² + z² = 16 and x + y + z = 0.', answer: 'The intersection of the sphere x² + y² + z² = 16 (radius 4 centered at origin) with the plane x + y + z = 0 (passing through origin) is a great circle of constant radius 4. Hence every point on the curve lies at distance 4 from the origin (max = min = 4).' },
        ],
      },
      {
        unitTitle: 'Unit IV: Integral Calculus',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Establish the reduction formula for ∫ secⁿ x dx.', answer: 'Integrate secⁿ⁻²x · sec²x by parts: I_n = (secⁿ⁻²x tan x)/(n − 1) + ((n − 2)/(n − 1)) I_{n−2}.' },
          { label: '(b)', marks: 8, prompt: 'Find the area of one loop of the rose curve r = a cos 2θ.', answer: 'One loop spans θ ∈ [−π/4, π/4]. Area = (1/2) ∫_{−π/4}^{π/4} a² cos²(2θ) dθ = πa²/8.' },
          { label: '(c)', marks: 8, prompt: 'Find the volume of the torus formed by revolving (x − b)² + y² = a² (b > a) about the y-axis.', answer: 'By Pappus’s theorem or washer integration: V = (πa²)(2πb) = 2π² a² b.' },
          { label: '(d)', marks: 8, prompt: 'Prove that ∫₀^∞ tan⁻¹(ax) / (x(1 + x²)) dx = (π/2) log(1 + a) for a > 0.', answer: 'Differentiate I(a) w.r.t. a: dI/da = ∫₀^∞ 1 / ((1 + a²x²)(1 + x²)) dx = (π/2) / (1 + a). Integrate from 0 to a: I(a) = (π/2) log(1 + a).' },
        ],
      },
      {
        unitTitle: 'Unit V: Ordinary Differential Equations',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Solve d²y/dx² + 2(dy/dx) + y = x e^{−x}.', answer: 'CF = (C₁ + C₂x)e^{−x}. PI = [1/(D+1)²](x e^{−x}) = e^{−x} (1/D²) x = (x³/6)e^{−x}. Total: y = (C₁ + C₂x + x³/6)e^{−x}.' },
          { label: '(b)', marks: 8, prompt: 'Solve (x² + y²)dx − 2xy dy = 0.', answer: 'Homogeneous ODE: put y = vx ⇒ dv(2v/(1−v²)) = dx/x ⇒ −log|1−v²| = log|x| + C ⇒ x² − y² = Cx.' },
          { label: '(c)', marks: 8, prompt: 'Solve p² + 2py cot x = y².', answer: 'Factor/complete square: (p + y cot x)² = y² cosec²x ⇒ p = y(±cosec x − cot x). Separating variables gives y(1 + cos x) = C and y(1 − cos x) = C.' },
          { label: '(d)', marks: 8, prompt: 'Solve d²y/dx² − 2(dy/dx) + y = eˣ/x by variation of parameters.', answer: 'CF: (C₁ + C₂x)eˣ (u = eˣ, v = xeˣ, W = e^{2x}). A = −∫ x(eˣ/x)/e^{2x} eˣ dx = −x; B = ∫ eˣ(eˣ/x)/e^{2x} dx = log|x|. Solution: y = (C₁ + C₂x − x + x log|x|)eˣ.' },
        ],
      },
    ],
  },
  {
    paperNumber: 5,
    focusSubtitle: 'Full Mock Test – Combined Textbook Pattern',
    units: [
      {
        unitTitle: 'Unit I: Matrices',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Find the rank of A = [[3, 4, 1, 1], [2, 4, 3, 6], [−1, −2, 6, 4]].', answer: 'Row operations reveal 3 linearly independent rows ⇒ Rank ρ(A) = 3.' },
          { label: '(b)', marks: 8, prompt: 'Using Gauss–Jordan elimination, find the inverse of A = [[2, 1, 1], [0, 1, 0], [1, 1, 2]].', answer: 'det(A) = 3. A⁻¹ = (1/3)[[2, −1, −1], [0, 3, 0], [−1, −1, 2]].' },
          { label: '(c)', marks: 8, prompt: 'Find the eigenvalues and corresponding eigenvectors of A = [[6, −2, 2], [−2, 3, −1], [2, −1, 3]].', answer: 'Eigenvalues: λ = 2, 2, 8. For λ = 8: (2, −1, 1)ᵀ. For λ = 2: two independent eigenvectors (1, 2, 0)ᵀ and (1, 0, −2)ᵀ.' },
          { label: '(d)', marks: 8, prompt: 'Verify Cayley–Hamilton theorem for A = [[2, 1, 1], [0, 1, 0], [1, 1, 2]] and compute A⁻¹.', answer: 'Characteristic eq: (1 − λ)(λ² − 4λ + 3) = 0 ⇒ λ³ − 5λ² + 7λ − 3 = 0. Verified A³ − 5A² + 7A − 3I = 0. A⁻¹ = (1/3)(A² − 5A + 7I) = (1/3)[[2, −1, −1], [0, 3, 0], [−1, −1, 2]].' },
        ],
      },
      {
        unitTitle: 'Unit II: Differential Calculus',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Verify Cauchy’s mean value theorem for f(x) = x² and g(x) = x³ on [1, 2].', answer: '2c / (3c²) = (4−1)/(8−1) = 3/7 ⇒ c = 14/9 ∈ (1, 2). Verified.' },
          { label: '(b)', marks: 8, prompt: 'If y = sin⁻¹x, prove that (1 − x²)y₂ − xy₁ = 0 and apply Leibnitz’s theorem to find y_{n+2}.', answer: 'Differentiating y₁ = 1/√(1−x²) gives (1−x²)y₂ − xy₁ = 0. Applying Leibnitz n times: (1−x²)y_{n+2} − (2n+1)xy_{n+1} − n²y_n = 0 ⇒ y_{n+2}(0) = n² y_n(0).' },
          { label: '(c)', marks: 8, prompt: 'Expand cos x in powers of (x − π/3) up to the fourth-degree term.', answer: 'Let h = x − π/3. cos x = 1/2 − (√3/2)h − (1/4)h² + (√3/12)h³ + (1/48)h⁴ + ...' },
          { label: '(d)', marks: 8, prompt: 'Trace the semicubical parabola ay² = x³.', answer: 'Symmetric about x-axis; cusp at origin (tangent y = 0); real only for x ≥ 0 (if a > 0); extends to infinity in Q1 & Q4.' },
        ],
      },
      {
        unitTitle: 'Unit III: Partial Differentiation',
        parts: [
          { label: '(a)', marks: 4, prompt: 'If x = r cos θ, y = r sin θ, verify JJ′ = 1.', answer: 'J = ∂(x,y)/∂(r,θ) = r. Inverse J′ = ∂(r,θ)/∂(x,y) = |x/r  y/r; −y/r²  x/r²| = (x²+y²)/r³ = 1/r. Hence JJ′ = r · (1/r) = 1.' },
          { label: '(b)', marks: 8, prompt: 'If r² = x² + y² + z² and V = rᵐ, prove that V_{xx} + V_{yy} + V_{zz} = m(m + 1)r^{m−2}.', answer: 'V_x = m r^{m−2} x; V_{xx} = m r^{m−2} + m(m−2) r^{m−4} x². Summing over x, y, z: ∇²V = 3m r^{m−2} + m(m−2) r^{m−2} = m(m + 1)r^{m−2}.' },
          { label: '(c)', marks: 8, prompt: 'Find the local extrema of f(x, y) = x⁴ + y⁴ − 2(x − y)².', answer: 'f_x = 4x³ − 4(x−y) = 0, f_y = 4y³ + 4(x−y) = 0 ⇒ x³ + y³ = 0 ⇒ y = −x ⇒ 4x³ − 8x = 0 ⇒ x = 0, ±√2. At (0, 0): saddle point. At (√2, −√2) and (−√2, √2): Local Minima = −8.' },
          { label: '(d)', marks: 8, prompt: 'Find the volume of the greatest rectangular parallelepiped inscribed in the ellipsoid x²/a² + y²/b² + z²/c² = 1.', answer: 'By Lagrange multipliers: x = a/√3, y = b/√3, z = c/√3. Maximum Volume = 8abc / (3√3).' },
        ],
      },
      {
        unitTitle: 'Unit IV: Integral Calculus',
        parts: [
          { label: '(a)', marks: 4, prompt: 'If I_n = ∫₀^{π/4} tanⁿ θ dθ, prove that n(I_{n−1} + I_{n+1}) = 1.', answer: 'I_{n−1} + I_{n+1} = ∫₀^{π/4} tan^{n−1}θ sec²θ dθ = [tanⁿθ / n]₀^{π/4} = 1/n ⇒ n(I_{n−1} + I_{n+1}) = 1.' },
          { label: '(b)', marks: 8, prompt: 'Find the length of the arc of the parabola y² = 4ax cut off by the latus rectum.', answer: 'From y = −2a to y = 2a, dx/dy = y/(2a): L = 2 ∫₀^{2a} √(1 + y²/(4a²)) dy = 2a [√2 + log(1 + √2)].' },
          { label: '(c)', marks: 8, prompt: 'Find the volume of the solid formed by revolving the part of y² = 4ax cut off by its latus rectum about the y-axis.', answer: 'Revolving area between x = y²/(4a) and x = a from y = −2a to 2a: V = 2π ∫₀^{2a} (a² − y⁴/(16a²)) dy = (16/5) π a³.' },
          { label: '(d)', marks: 8, prompt: 'Evaluate ∫₀^∞ (e^{−x} sin ax)/x dx using differentiation under the integral sign.', answer: 'dI/da = ∫₀^∞ e^{−x} cos ax dx = 1/(1 + a²). Integrating with I(0) = 0 gives I(a) = tan⁻¹(a).' },
        ],
      },
      {
        unitTitle: 'Unit V: Ordinary Differential Equations',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Solve Cauchy–Euler equation x²(d²y/dx²) − 3x(dy/dx) + 4y = x².', answer: 'Put x = eᵗ: (D² − 4D + 4)y = e^{2t} ⇒ (D−2)²y = e^{2t}. Solution: y = (C₁ + C₂ log x + (1/2)(log x)²)x².' },
          { label: '(b)', marks: 8, prompt: 'Solve y(xy + 2x²y²)dx + x(xy − x²y²)dy = 0.', answer: 'Form y f₁(xy)dx + x f₂(xy)dy = 0 ⇒ IF = 1/(Mx − Ny) = 1/(3x³y³). Integrating yields −1/(xy) + 2 log x − log y = C.' },
          { label: '(c)', marks: 8, prompt: 'Solve y = 2px + p²y (solvable for x).', answer: 'Rewrite 2x = y/p − py and differentiate w.r.t. y: 2/p = 1/p − (y/p²)(dp/dy) − p − y(dp/dy) ⇒ (1/p + p)[1 + (y/p)(dp/dy)] = 0 ⇒ py = c. Substituting p = c/y gives y² = 2cx + c².' },
          { label: '(d)', marks: 8, prompt: 'Solve d²y/dx² − 6(dy/dx) + 9y = e^{3x}/x² using variation of parameters.', answer: 'CF: (C₁ + C₂x)e^{3x} (W = e^{6x}). A = −∫ x(e^{3x}/x²) dx = −log|x|; B = ∫ (1/x²) dx = −1/x. Solution: y = (C₁ + C₂x − log|x| − 1)e^{3x}.' },
        ],
      },
    ],
  },
];

export const BTECH_M1_PAPERS: SamplePaper[] = M1_SPECS.map((spec) =>
  buildCsvtuPaper({
    idPrefix: 'csvtu-m1',
    subjectId: 'btech-m1',
    subjectTitle: 'M1 (Engineering Mathematics I)',
    code: '3000A02AT014',
    maxMarks: 100,
    minPassMarks: 35,
    patternType: '4_8_8',
    spec,
  })
);
