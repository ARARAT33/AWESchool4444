"""
Mathematics Subject - 30 Unique Lessons
Complete university-level mathematics curriculum
"""

def get_subject_data():
    return {
        'name': 'Mathematics',
        'textbook_reference': 'University Mathematics Comprehensive Textbook (45 pages)',
        'lessons': [
            {
                'number': 1,
                'title': 'Introduction to Calculus',
                'topic': 'Calculus Fundamentals',
                'questions': [
                    {'text': 'What is the definition of a derivative?', 'answer': 'The rate of change of a function with respect to its variable', 'difficulty': 'easy'},
                    {'text': 'Calculate the limit of (x²-1)/(x-1) as x approaches 1', 'answer': '2', 'difficulty': 'medium'},
                    {'text': 'Explain the concept of continuity in functions', 'answer': 'A function is continuous if small changes in input result in small changes in output', 'difficulty': 'medium'},
                    {'text': 'What is the fundamental theorem of calculus?', 'answer': 'It links differentiation and integration as inverse operations', 'difficulty': 'hard'},
                    {'text': 'Find the derivative of f(x) = 3x³ + 2x² - 5x + 1', 'answer': "f'(x) = 9x² + 4x - 5", 'difficulty': 'easy'}
                ]
            },
            {
                'number': 2,
                'title': 'Linear Algebra Basics',
                'topic': 'Linear Algebra',
                'questions': [
                    {'text': 'Define a vector space', 'answer': 'A set of vectors that can be added together and multiplied by scalars', 'difficulty': 'medium'},
                    {'text': 'What is the determinant of a 2x2 matrix [[a,b],[c,d]]?', 'answer': 'ad - bc', 'difficulty': 'easy'},
                    {'text': 'Explain eigenvalues and eigenvectors', 'answer': 'Special scalars and vectors where Av = λv', 'difficulty': 'hard'},
                    {'text': 'Calculate the dot product of vectors (1,2,3) and (4,5,6)', 'answer': '32', 'difficulty': 'easy'},
                    {'text': 'What conditions make a matrix invertible?', 'answer': 'Non-zero determinant', 'difficulty': 'medium'}
                ]
            },
            {
                'number': 3,
                'title': 'Differential Equations',
                'topic': 'Differential Equations',
                'questions': [
                    {'text': 'What is an ordinary differential equation?', 'answer': 'An equation involving derivatives of a function of one variable', 'difficulty': 'easy'},
                    {'text': 'Solve dy/dx = 2x', 'answer': 'y = x² + C', 'difficulty': 'easy'},
                    {'text': 'Explain the method of separation of variables', 'answer': 'Rearranging equation so each variable appears on opposite sides', 'difficulty': 'medium'},
                    {'text': 'What is a homogeneous differential equation?', 'answer': 'An equation where all terms contain the dependent variable or its derivatives', 'difficulty': 'medium'},
                    {'text': 'Find the general solution of y'' + 4y = 0', 'answer': 'y = A cos(2x) + B sin(2x)', 'difficulty': 'hard'}
                ]
            },
            {
                'number': 4,
                'title': 'Probability Theory',
                'topic': 'Probability',
                'questions': [
                    {'text': 'Define probability axioms', 'answer': 'Non-negativity, normalization, and additivity rules', 'difficulty': 'medium'},
                    {'text': 'What is the probability of rolling a 6 on a fair die?', 'answer': '1/6', 'difficulty': 'easy'},
                    {'text': 'Explain conditional probability', 'answer': 'P(A|B) = P(A∩B)/P(B)', 'difficulty': 'medium'},
                    {'text': 'What is Bayes theorem?', 'answer': 'P(A|B) = P(B|A)P(A)/P(B)', 'difficulty': 'hard'},
                    {'text': 'Calculate the expected value of a fair six-sided die', 'answer': '3.5', 'difficulty': 'medium'}
                ]
            },
            {
                'number': 5,
                'title': 'Statistics Fundamentals',
                'topic': 'Statistics',
                'questions': [
                    {'text': 'What is the difference between mean and median?', 'answer': 'Mean is average, median is middle value', 'difficulty': 'easy'},
                    {'text': 'Define standard deviation', 'answer': 'Measure of dispersion from the mean', 'difficulty': 'medium'},
                    {'text': 'Explain the central limit theorem', 'answer': 'Sample means approach normal distribution as sample size increases', 'difficulty': 'hard'},
                    {'text': 'What is a confidence interval?', 'answer': 'Range of values likely containing the population parameter', 'difficulty': 'medium'},
                    {'text': 'Calculate variance for dataset [2,4,4,4,5,5,7,9]', 'answer': '4', 'difficulty': 'medium'}
                ]
            },
            {
                'number': 6,
                'title': 'Multivariable Calculus',
                'topic': 'Calculus',
                'questions': [
                    {'text': 'What is a partial derivative?', 'answer': 'Derivative with respect to one variable holding others constant', 'difficulty': 'medium'},
                    {'text': 'Find ∂f/∂x for f(x,y) = x²y + 3xy²', 'answer': '2xy + 3y²', 'difficulty': 'medium'},
                    {'text': 'Explain the gradient vector', 'answer': 'Vector of partial derivatives pointing in direction of steepest ascent', 'difficulty': 'hard'},
                    {'text': 'What is a double integral?', 'answer': 'Integration over a two-dimensional region', 'difficulty': 'medium'},
                    {'text': 'State Green theorem', 'answer': 'Relates line integral around closed curve to double integral over enclosed region', 'difficulty': 'hard'}
                ]
            },
            {
                'number': 7,
                'title': 'Number Theory',
                'topic': 'Number Theory',
                'questions': [
                    {'text': 'What is a prime number?', 'answer': 'A natural number greater than 1 with no positive divisors other than 1 and itself', 'difficulty': 'easy'},
                    {'text': 'State the fundamental theorem of arithmetic', 'answer': 'Every integer greater than 1 has a unique prime factorization', 'difficulty': 'medium'},
                    {'text': 'Explain Fermat little theorem', 'answer': 'If p is prime, then a^p ≡ a (mod p)', 'difficulty': 'hard'},
                    {'text': 'Find GCD of 48 and 18 using Euclidean algorithm', 'answer': '6', 'difficulty': 'medium'},
                    {'text': 'What are coprime numbers?', 'answer': 'Numbers whose GCD is 1', 'difficulty': 'easy'}
                ]
            },
            {
                'number': 8,
                'title': 'Complex Analysis',
                'topic': 'Complex Numbers',
                'questions': [
                    {'text': 'What is the imaginary unit i?', 'answer': 'Square root of -1', 'difficulty': 'easy'},
                    {'text': 'Express (3+4i)(2-i) in standard form', 'answer': '10+5i', 'difficulty': 'medium'},
                    {'text': 'What is Euler formula?', 'answer': 'e^(iθ) = cos(θ) + i sin(θ)', 'difficulty': 'hard'},
                    {'text': 'Find the modulus of 3+4i', 'answer': '5', 'difficulty': 'easy'},
                    {'text': 'Explain Cauchy-Riemann equations', 'answer': 'Conditions for complex differentiability', 'difficulty': 'hard'}
                ]
            },
            {
                'number': 9,
                'title': 'Abstract Algebra',
                'topic': 'Algebra',
                'questions': [
                    {'text': 'Define a group in abstract algebra', 'answer': 'Set with binary operation satisfying closure, associativity, identity, and inverse', 'difficulty': 'medium'},
                    {'text': 'What is a ring?', 'answer': 'Algebraic structure with two operations generalizing arithmetic', 'difficulty': 'medium'},
                    {'text': 'Explain field theory basics', 'answer': 'Study of fields where addition, subtraction, multiplication, and division are defined', 'difficulty': 'hard'},
                    {'text': 'Give an example of a cyclic group', 'answer': 'Integers modulo n under addition', 'difficulty': 'medium'},
                    {'text': 'What is a homomorphism?', 'answer': 'Structure-preserving map between algebraic structures', 'difficulty': 'hard'}
                ]
            },
            {
                'number': 10,
                'title': 'Real Analysis',
                'topic': 'Analysis',
                'questions': [
                    {'text': 'What is the completeness property of real numbers?', 'answer': 'Every non-empty set bounded above has a supremum', 'difficulty': 'hard'},
                    {'text': 'Define uniform continuity', 'answer': 'Continuity where delta depends only on epsilon, not on position', 'difficulty': 'hard'},
                    {'text': 'State Bolzano-Weierstrass theorem', 'answer': 'Every bounded sequence has a convergent subsequence', 'difficulty': 'hard'},
                    {'text': 'What is a Cauchy sequence?', 'answer': 'Sequence where terms become arbitrarily close', 'difficulty': 'medium'},
                    {'text': 'Explain the concept of compactness', 'answer': 'Set that is closed and bounded in R^n', 'difficulty': 'hard'}
                ]
            },
            {
                'number': 11,
                'title': 'Topology Introduction',
                'topic': 'Topology',
                'questions': [
                    {'text': 'Define a topological space', 'answer': 'Set with collection of open sets satisfying certain axioms', 'difficulty': 'medium'},
                    {'text': 'What is a homeomorphism?', 'answer': 'Continuous bijection with continuous inverse', 'difficulty': 'hard'},
                    {'text': 'Explain connectedness in topology', 'answer': 'Space that cannot be divided into disjoint non-empty open sets', 'difficulty': 'medium'},
                    {'text': 'What is compactness in topological terms?', 'answer': 'Every open cover has a finite subcover', 'difficulty': 'hard'},
                    {'text': 'Define basis for a topology', 'answer': 'Collection of open sets from which all open sets can be formed', 'difficulty': 'medium'}
                ]
            },
            {
                'number': 12,
                'title': 'Discrete Mathematics',
                'topic': 'Discrete Math',
                'questions': [
                    {'text': 'What is mathematical induction?', 'answer': 'Proof technique proving base case and inductive step', 'difficulty': 'medium'},
                    {'text': 'State the pigeonhole principle', 'answer': 'If n items in m containers and n>m, at least one container has more than one item', 'difficulty': 'easy'},
                    {'text': 'Explain graph theory fundamentals', 'answer': 'Study of graphs as mathematical structures', 'difficulty': 'medium'},
                    {'text': 'What is a combinatorial proof?', 'answer': 'Proof by counting same set in two different ways', 'difficulty': 'hard'},
                    {'text': 'Calculate C(10,3)', 'answer': '120', 'difficulty': 'easy'}
                ]
            },
            {
                'number': 13,
                'title': 'Optimization Theory',
                'topic': 'Optimization',
                'questions': [
                    {'text': 'What is linear programming?', 'answer': 'Optimization of linear objective subject to linear constraints', 'difficulty': 'medium'},
                    {'text': 'Explain the simplex method', 'answer': 'Algorithm for solving linear programming problems', 'difficulty': 'hard'},
                    {'text': 'What is Lagrange multipliers method?', 'answer': 'Technique for finding local maxima/minima with constraints', 'difficulty': 'hard'},
                    {'text': 'Define convex optimization', 'answer': 'Minimizing convex function over convex set', 'difficulty': 'medium'},
                    {'text': 'What is gradient descent?', 'answer': 'Iterative optimization algorithm following negative gradient', 'difficulty': 'medium'}
                ]
            },
            {
                'number': 14,
                'title': 'Fourier Analysis',
                'topic': 'Analysis',
                'questions': [
                    {'text': 'What is a Fourier series?', 'answer': 'Representation of periodic function as sum of sines and cosines', 'difficulty': 'medium'},
                    {'text': 'State Parseval theorem', 'answer': 'Energy in time domain equals energy in frequency domain', 'difficulty': 'hard'},
                    {'text': 'Explain Fourier transform', 'answer': 'Decomposition of function into frequencies', 'difficulty': 'hard'},
                    {'text': 'What is the convolution theorem?', 'answer': 'Fourier transform of convolution is product of transforms', 'difficulty': 'hard'},
                    {'text': 'Find Fourier coefficients for f(x) = x on [-π,π]', 'answer': 'bn = 2(-1)^(n+1)/n, an = 0', 'difficulty': 'hard'}
                ]
            },
            {
                'number': 15,
                'title': 'Matrix Theory',
                'topic': 'Linear Algebra',
                'questions': [
                    {'text': 'What is matrix diagonalization?', 'answer': 'Finding diagonal matrix similar to given matrix', 'difficulty': 'medium'},
                    {'text': 'Explain singular value decomposition', 'answer': 'Factorization of matrix into UΣV^T', 'difficulty': 'hard'},
                    {'text': 'What is the rank-nullity theorem?', 'answer': 'Rank + nullity = number of columns', 'difficulty': 'medium'},
                    {'text': 'Define positive definite matrix', 'answer': 'Symmetric matrix where x^T Ax > 0 for all non-zero x', 'difficulty': 'medium'},
                    {'text': 'What is Jordan canonical form?', 'answer': 'Canonical form for matrices that cannot be diagonalized', 'difficulty': 'hard'}
                ]
            },
            {
                'number': 16,
                'title': 'Integral Calculus Advanced',
                'topic': 'Calculus',
                'questions': [
                    {'text': 'Explain integration by parts', 'answer': '∫udv = uv - ∫vdu', 'difficulty': 'medium'},
                    {'text': 'What is improper integral?', 'answer': 'Integral with infinite limits or discontinuous integrand', 'difficulty': 'medium'},
                    {'text': 'State Fubini theorem', 'answer': 'Order of integration can be swapped under certain conditions', 'difficulty': 'hard'},
                    {'text': 'Evaluate ∫₀^∞ e^(-x) dx', 'answer': '1', 'difficulty': 'medium'},
                    {'text': 'What is substitution method in integration?', 'answer': 'Changing variable to simplify integral', 'difficulty': 'easy'}
                ]
            },
            {
                'number': 17,
                'title': 'Game Theory',
                'topic': 'Applied Mathematics',
                'questions': [
                    {'text': 'What is Nash equilibrium?', 'answer': 'Strategy profile where no player benefits from unilateral deviation', 'difficulty': 'hard'},
                    {'text': 'Define zero-sum game', 'answer': 'Game where one players gain equals others loss', 'difficulty': 'medium'},
                    {'text': 'Explain prisoners dilemma', 'answer': 'Game showing why rational individuals might not cooperate', 'difficulty': 'medium'},
                    {'text': 'What is mixed strategy?', 'answer': 'Probability distribution over pure strategies', 'difficulty': 'medium'},
                    {'text': 'Calculate payoff matrix for simple coordination game', 'answer': 'Depends on specific game parameters', 'difficulty': 'medium'}
                ]
            },
            {
                'number': 18,
                'title': 'Numerical Analysis',
                'topic': 'Computational Math',
                'questions': [
                    {'text': 'What is Newton-Raphson method?', 'answer': 'Iterative method for finding roots of equations', 'difficulty': 'medium'},
                    {'text': 'Explain numerical integration', 'answer': 'Approximating definite integrals numerically', 'difficulty': 'medium'},
                    {'text': 'What is Runge-Kutta method?', 'answer': 'Family of methods for solving differential equations', 'difficulty': 'hard'},
                    {'text': 'Define truncation error', 'answer': 'Error from approximating infinite process with finite steps', 'difficulty': 'medium'},
                    {'text': 'What is condition number?', 'answer': 'Measure of sensitivity of function to input changes', 'difficulty': 'hard'}
                ]
            },
            {
                'number': 19,
                'title': 'Stochastic Processes',
                'topic': 'Probability',
                'questions': [
                    {'text': 'Define Markov chain', 'answer': 'Stochastic process with memoryless property', 'difficulty': 'medium'},
                    {'text': 'What is Brownian motion?', 'answer': 'Random continuous-time stochastic process', 'difficulty': 'hard'},
                    {'text': 'Explain Poisson process', 'answer': 'Counting process with independent increments', 'difficulty': 'hard'},
                    {'text': 'What is stationary distribution?', 'answer': 'Probability distribution unchanged by process evolution', 'difficulty': 'medium'},
                    {'text': 'Calculate transition probabilities for simple Markov chain', 'answer': 'Depends on specific chain', 'difficulty': 'medium'}
                ]
            },
            {
                'number': 20,
                'title': 'Cryptography Mathematics',
                'topic': 'Applied Math',
                'questions': [
                    {'text': 'What is RSA algorithm based on?', 'answer': 'Difficulty of factoring large primes', 'difficulty': 'medium'},
                    {'text': 'Explain modular arithmetic in cryptography', 'answer': 'Arithmetic system where numbers wrap around after reaching modulus', 'difficulty': 'medium'},
                    {'text': 'What is elliptic curve cryptography?', 'answer': 'Cryptography based on algebraic structure of elliptic curves', 'difficulty': 'hard'},
                    {'text': 'Define one-way function', 'answer': 'Function easy to compute but hard to invert', 'difficulty': 'medium'},
                    {'text': 'What is Diffie-Hellman key exchange?', 'answer': 'Method for securely exchanging cryptographic keys', 'difficulty': 'hard'}
                ]
            },
            {
                'number': 21,
                'title': 'Mathematical Logic',
                'topic': 'Logic',
                'questions': [
                    {'text': 'What is propositional logic?', 'answer': 'Logic dealing with propositions and their relationships', 'difficulty': 'easy'},
                    {'text': 'Explain predicate logic', 'answer': 'Logic extending propositional logic with quantifiers', 'difficulty': 'medium'},
                    {'text': 'State Gödel incompleteness theorem', 'answer': 'Any consistent formal system contains unprovable true statements', 'difficulty': 'hard'},
                    {'text': 'What is truth table?', 'answer': 'Table showing truth values of compound propositions', 'difficulty': 'easy'},
                    {'text': 'Define tautology', 'answer': 'Statement that is always true', 'difficulty': 'easy'}
                ]
            },
            {
                'number': 22,
                'title': 'Set Theory',
                'topic': 'Foundations',
                'questions': [
                    {'text': 'What is Zermelo-Fraenkel set theory?', 'answer': 'Axiomatic system for set theory', 'difficulty': 'medium'},
                    {'text': 'Explain Cantor diagonal argument', 'answer': 'Proof that real numbers are uncountable', 'difficulty': 'hard'},
                    {'text': 'What is axiom of choice?', 'answer': 'Axiom stating we can select one element from each set in collection', 'difficulty': 'hard'},
                    {'text': 'Define cardinality', 'answer': 'Measure of size of set', 'difficulty': 'easy'},
                    {'text': 'What is power set?', 'answer': 'Set of all subsets of given set', 'difficulty': 'easy'}
                ]
            },
            {
                'number': 23,
                'title': 'Category Theory',
                'topic': 'Abstract Mathematics',
                'questions': [
                    {'text': 'What is a category?', 'answer': 'Collection of objects and morphisms with composition', 'difficulty': 'hard'},
                    {'text': 'Define functor', 'answer': 'Structure-preserving map between categories', 'difficulty': 'hard'},
                    {'text': 'Explain natural transformation', 'answer': 'Map between functors preserving structure', 'difficulty': 'hard'},
                    {'text': 'What is universal property?', 'answer': 'Property defining object up to unique isomorphism', 'difficulty': 'hard'},
                    {'text': 'Give example of initial object', 'answer': 'Empty set in category of sets', 'difficulty': 'hard'}
                ]
            },
            {
                'number': 24,
                'title': 'Dynamical Systems',
                'topic': 'Applied Analysis',
                'questions': [
                    {'text': 'What is phase space?', 'answer': 'Space representing all possible states of system', 'difficulty': 'medium'},
                    {'text': 'Explain attractor in dynamical systems', 'answer': 'Set toward which system evolves', 'difficulty': 'hard'},
                    {'text': 'What is bifurcation?', 'answer': 'Qualitative change in behavior as parameter varies', 'difficulty': 'hard'},
                    {'text': 'Define Lyapunov stability', 'answer': 'Stability where nearby trajectories stay nearby', 'difficulty': 'hard'},
                    {'text': 'What is chaos theory?', 'answer': 'Study of sensitive dependence on initial conditions', 'difficulty': 'medium'}
                ]
            },
            {
                'number': 25,
                'title': 'Functional Analysis',
                'topic': 'Analysis',
                'questions': [
                    {'text': 'What is Banach space?', 'answer': 'Complete normed vector space', 'difficulty': 'hard'},
                    {'text': 'Define Hilbert space', 'answer': 'Complete inner product space', 'difficulty': 'hard'},
                    {'text': 'State Hahn-Banach theorem', 'answer': 'Extension theorem for linear functionals', 'difficulty': 'hard'},
                    {'text': 'What is weak convergence?', 'answer': 'Convergence in terms of linear functionals', 'difficulty': 'hard'},
                    {'text': 'Explain spectral theorem', 'answer': 'Decomposition of operators on Hilbert space', 'difficulty': 'hard'}
                ]
            },
            {
                'number': 26,
                'title': 'Combinatorics',
                'topic': 'Discrete Math',
                'questions': [
                    {'text': 'What is generating function?', 'answer': 'Formal power series encoding sequence information', 'difficulty': 'medium'},
                    {'text': 'Explain inclusion-exclusion principle', 'answer': 'Method for counting elements in union of sets', 'difficulty': 'medium'},
                    {'text': 'What is Ramsey theory?', 'answer': 'Study of conditions for order in large structures', 'difficulty': 'hard'},
                    {'text': 'Calculate number of permutations of n elements', 'answer': 'n!', 'difficulty': 'easy'},
                    {'text': 'What is Catalan number?', 'answer': 'Sequence appearing in many counting problems', 'difficulty': 'medium'}
                ]
            },
            {
                'number': 27,
                'title': 'Graph Theory',
                'topic': 'Discrete Math',
                'questions': [
                    {'text': 'What is Euler path?', 'answer': 'Path visiting every edge exactly once', 'difficulty': 'medium'},
                    {'text': 'Explain Hamiltonian cycle', 'answer': 'Cycle visiting every vertex exactly once', 'difficulty': 'medium'},
                    {'text': 'State four color theorem', 'answer': 'Any planar map needs at most 4 colors', 'difficulty': 'hard'},
                    {'text': 'What is graph coloring?', 'answer': 'Assignment of colors to vertices with constraints', 'difficulty': 'easy'},
                    {'text': 'Define tree in graph theory', 'answer': 'Connected acyclic graph', 'difficulty': 'easy'}
                ]
            },
            {
                'number': 28,
                'title': 'Information Theory',
                'topic': 'Applied Math',
                'questions': [
                    {'text': 'What is entropy in information theory?', 'answer': 'Measure of uncertainty or information content', 'difficulty': 'medium'},
                    {'text': 'Define Shannon entropy formula', 'answer': 'H = -Σ p(x) log p(x)', 'difficulty': 'medium'},
                    {'text': 'Explain channel capacity', 'answer': 'Maximum rate of reliable information transmission', 'difficulty': 'hard'},
                    {'text': 'What is mutual information?', 'answer': 'Measure of dependence between random variables', 'difficulty': 'hard'},
                    {'text': 'Calculate entropy of fair coin flip', 'answer': '1 bit', 'difficulty': 'medium'}
                ]
            },
            {
                'number': 29,
                'title': 'Measure Theory',
                'topic': 'Analysis',
                'questions': [
                    {'text': 'What is Lebesgue measure?', 'answer': 'Generalization of length/area/volume', 'difficulty': 'hard'},
                    {'text': 'Define measurable set', 'answer': 'Set for which measure is defined', 'difficulty': 'hard'},
                    {'text': 'Explain dominated convergence theorem', 'answer': 'Theorem about limits of integrals', 'difficulty': 'hard'},
                    {'text': 'What is sigma-algebra?', 'answer': 'Collection of sets closed under complement and countable unions', 'difficulty': 'hard'},
                    {'text': 'State monotone convergence theorem', 'answer': 'Limit of increasing sequence of measurable functions', 'difficulty': 'hard'}
                ]
            },
            {
                'number': 30,
                'title': 'Advanced Mathematical Proofs',
                'topic': 'Mathematical Methods',
                'questions': [
                    {'text': 'What is proof by contradiction?', 'answer': 'Assuming negation and deriving contradiction', 'difficulty': 'medium'},
                    {'text': 'Explain constructive proof', 'answer': 'Proof that explicitly constructs the object', 'difficulty': 'medium'},
                    {'text': 'What is well-ordering principle?', 'answer': 'Every non-empty set of positive integers has minimum', 'difficulty': 'medium'},
                    {'text': 'Define strong induction', 'answer': 'Induction assuming all previous cases', 'difficulty': 'medium'},
                    {'text': 'What is existence and uniqueness proof?', 'answer': 'Proof showing exactly one object satisfies conditions', 'difficulty': 'hard'}
                ]
            }
        ]
    }
