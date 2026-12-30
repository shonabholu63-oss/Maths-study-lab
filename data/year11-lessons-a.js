// Extra Year 11 sub-lessons aligned to the Cambridge Extension 1 textbook.
const les = (title, idea, rule, mistake, ex, check) => [title, idea, rule, mistake, ex, check];

export default {
  0: [
    les(
      "Expanding brackets and factorising",
      "Expanding multiplies out brackets. Factorising is the reverse: write a sum as a product.",
      "a(b + c) = ab + ac. (x + a)(x + b) = x² + (a + b)x + ab. Check a factorisation by expanding.",
      "Forgetting to multiply the second term: 3(x + 2) = 3x + 6, not 3x + 2.",
      [
        [
          "Expand (x + 3)(x − 5)",
          "x² − 5x + 3x − 15~Multiply each term in the first bracket by each term in the second.|x² − 2x − 15~Collect like terms.",
        ],
        [
          "Factorise x² − 7x + 12",
          "Two numbers that add to −7 and multiply to 12~They are −3 and −4.|(x − 3)(x − 4)~Check by expanding.",
        ],
      ],
      [
        "Factorise x² + 5x + 6",
        "(x + 2)(x + 3)",
        ["(x + 1)(x + 6)", "(x − 2)(x − 3)", "(x + 5)(x + 1)"],
      ],
    ),
    les(
      "Algebraic fractions",
      "Cancel common factors in the top and bottom. Combine fractions with a common denominator.",
      "Factorise first, then cancel. To add or subtract, use one common denominator. Only factors can be cancelled, not single terms.",
      "Cancelling the x in (x + 3)/x to get 3. The x is not a factor of the top.",
      [
        [
          "Simplify (x² − 9)/(x − 3)",
          "(x − 3)(x + 3)/(x − 3)~Factorise the top.|x + 3, x ≠ 3~Cancel the common factor.",
        ],
        [
          "Simplify 2/(x + 1) + 3/(x − 2)",
          "Common denominator (x + 1)(x − 2)~Multiply each fraction.|(2(x − 2) + 3(x + 1))/((x + 1)(x − 2))~Write as one fraction.|(5x − 1)/((x + 1)(x − 2))~Expand and collect.",
        ],
      ],
      ["Simplify (x² − 4)/(x + 2)", "x − 2", ["x + 2", "x − 4", "(x − 4)/(x + 2)"]],
    ),
    les(
      "Solving quadratic equations",
      "A quadratic equation has the form ax² + bx + c = 0. It can have two, one or no real solutions.",
      "Factorise if you can: if pq = 0 then p = 0 or q = 0. Or use x = (−b ± √(b² − 4ac))/(2a). The discriminant b² − 4ac tells you how many real roots there are.",
      "Dividing both sides by x and losing the root x = 0.",
      [
        [
          "Solve x² − 5x + 6 = 0",
          "(x − 2)(x − 3) = 0~Factorise.|x = 2 or x = 3~Set each factor to zero.",
        ],
        [
          "Solve 2x² + 3x − 2 = 0",
          "x = (−3 ± √(9 + 16))/4~Use the quadratic formula with a = 2, b = 3, c = −2.|x = (−3 ± 5)/4~Simplify the root.|x = 1/2 or x = −2~Two solutions.",
        ],
      ],
      ["Solve x² − 9 = 0", "x = ±3", ["x = 3 only", "x = ±9", "x = 0 or 3"]],
    ),
    les(
      "Completing the square",
      "Completing the square writes a quadratic as a square plus a constant, which shows its turning point.",
      "x² + bx + c = (x + b/2)² + c − b²/4. For ax² + bx + c, first take out a.",
      "Forgetting to subtract (b/2)² after adding it inside the square.",
      [
        [
          "Complete the square for x² − 6x + 5",
          "x² − 6x = (x − 3)² − 9~Half of −6 is −3, and (−3)² = 9.|(x − 3)² − 4~Add 5: 5 − 9 = −4.",
        ],
        [
          "Write 2x² + 8x + 3 in the form a(x − h)² + k",
          "2(x² + 4x) + 3~Take out 2.|2((x + 2)² − 4) + 3~Complete the square inside.|2(x + 2)² − 5~Expand and simplify.",
        ],
      ],
      [
        "Write x² + 4x + 1 in the form (x + h)² + k",
        "(x + 2)² − 3",
        ["(x + 2)² + 1", "(x + 4)² − 15", "(x + 2)² − 5"],
      ],
    ),
    les(
      "Solving simultaneous equations",
      "Two equations with two unknowns can be solved together. The solution is the point where their graphs cross.",
      "Elimination: make the coefficients of one letter equal, then add or subtract the equations. Substitution: make one letter the subject and put it into the other equation.",
      "Forgetting to multiply the whole equation, including the right side.",
      [
        [
          "Solve 2x + y = 7 and x − y = 2",
          "Add: 3x = 9~The y terms cancel.|x = 3~Divide by 3.|y = 1~Put x = 3 into x − y = 2.",
        ],
        [
          "Solve y = x + 1 and y = x² − 1",
          "x + 1 = x² − 1~Both sides equal y.|x² − x − 2 = 0~Rearrange.|(x − 2)(x + 1) = 0, so x = 2 or −1~Factorise.|(2, 3) and (−1, 0)~Find y from y = x + 1.",
        ],
      ],
      [
        "Solve x + y = 5 and x − y = 1",
        "x = 3, y = 2",
        ["x = 2, y = 3", "x = 4, y = 1", "x = 3, y = 1"],
      ],
    ),
  ],
  1: [
    les(
      "Function notation",
      "f(x) is the output of the function f when the input is x. It is not f multiplied by x.",
      "To find f(a), replace every x in the rule with a. To solve f(x) = k, set the rule equal to k.",
      "Reading f(x + 1) as f(x) + 1. The whole input changes.",
      [
        ["f(x) = 3x − 2. Find f(4).", "f(4) = 3(4) − 2~Replace x with 4.|f(4) = 10~Simplify."],
        [
          "f(x) = x² + 1. Find f(x + 2).",
          "f(x + 2) = (x + 2)² + 1~Put x + 2 where x was.|= x² + 4x + 5~Expand and simplify.",
        ],
      ],
      ["f(x) = 2x + 5. Find f(−3).", "−1", ["1", "11", "−6"]],
    ),
    les(
      "Relations and graphs",
      "A relation is any set of ordered pairs. Its graph shows the pairs as points.",
      "Every graph is a relation. A function is a special relation: each x value gives at most one y value.",
      "Thinking every relation is a function.",
      [
        [
          "Which relation is a function: y = x² or x = y²?",
          "y = x² gives one y for each x~Squaring one number gives one answer.|x = y² is not a function~For x = 4 there are two y values, 2 and −2.",
        ],
        [
          "What is the domain and range of y = √(x − 1)?",
          "x − 1 ≥ 0, so domain x ≥ 1~The root must be real.|Range y ≥ 0~A square root is never negative.",
        ],
      ],
      ["Is y = 2x + 1 a function?", "Yes", ["No", "Only for x > 0", "Only for whole numbers"]],
    ),
    les(
      "Four types of relations",
      "Relations can be one-to-one, one-to-many, many-to-one or many-to-many, based on how inputs link to outputs.",
      "One-to-one and many-to-one relations are functions. One-to-many and many-to-many are not. Only one-to-one functions have an inverse function.",
      "Calling a many-to-one relation one-to-one. y = x² sends 2 and −2 to the same value.",
      [
        [
          "What type of relation is y = x² for all real x?",
          "Several inputs give the same output~For example x = 2 and x = −2 both give 4.|Many-to-one~Each input has one output, but outputs repeat.",
        ],
        [
          "What type of relation is y² = x?",
          "Input x = 4 gives y = 2 and y = −2~One input, two outputs.|One-to-many~So it is not a function.",
        ],
      ],
      [
        "What type of relation is y = 2x + 1?",
        "One-to-one",
        ["One-to-many", "Many-to-one", "Many-to-many"],
      ],
    ),
    les(
      "Restricting the domain",
      "A function is one-to-one only if different inputs give different outputs. You can restrict its domain to make it one-to-one.",
      "y = x² is one-to-one on x ≥ 0 or on x ≤ 0. State the restriction with the function, because it changes the inverse.",
      "Finding an inverse without restricting the domain first. Then the inverse is not a function.",
      [
        [
          "Restrict the domain of f(x) = x² so it is one-to-one.",
          "Take x ≥ 0~The right half goes up steadily.|f⁻¹(x) = √x~The positive root is the inverse.",
        ],
        [
          "f(x) = (x − 3)² for x ≥ 3. Find f⁻¹(x).",
          "Let y = (x − 3)²~Write the rule.|x − 3 = √y (positive root)~Since x ≥ 3, x − 3 is not negative.|f⁻¹(x) = 3 + √x~Swap and write the rule.",
        ],
      ],
      ["On which domain is f(x) = x² one-to-one?", "x ≥ 0", ["all real x", "x ≥ 1", "−1 ≤ x ≤ 1"]],
    ),
    les(
      "Vertical and horizontal line tests",
      "The vertical line test checks for a function. The horizontal line test checks for a one-to-one function.",
      "If a vertical line meets a graph more than once, the graph is not a function. If a horizontal line meets it more than once, the function is not one-to-one, so it has no inverse function.",
      "Using the vertical line test to decide if an inverse exists. The inverse needs the horizontal line test.",
      [
        [
          "Does the graph of a circle pass the vertical line test?",
          "No~A vertical line through the centre meets the circle twice.|So the circle is not a graph of a function~Each x inside the circle has two y values.",
        ],
        [
          "Does y = x³ pass the horizontal line test?",
          "Yes~Each horizontal line meets the curve once.|So y = x³ has an inverse function~It is one-to-one.",
        ],
      ],
      [
        "Which test shows that a function has an inverse?",
        "Horizontal line test",
        ["Vertical line test", "Both line tests", "No test is needed"],
      ],
    ),
  ],
  2: [
    les(
      "Quadratic graphs and their features",
      "The graph of y = ax² + bx + c is a parabola. Its turning point is the vertex, and its axis of symmetry is the vertical line through the vertex.",
      "If a > 0 it opens up and has a minimum. If a < 0 it opens down and has a maximum. The vertex x value is −b/(2a). Axis intercepts help you sketch.",
      "Reading the vertex directly from x² + bx + c without completing the square or using −b/(2a).",
      [
        [
          "Find the vertex of y = (x − 2)² + 3.",
          "The square is zero when x = 2~The smallest value of (x − 2)² is 0.|Vertex (2, 3)~At that point y = 3.|Opens up~The coefficient of the square is positive.",
        ],
        [
          "Find the axis of symmetry of y = x² − 6x + 1.",
          "x = −b/(2a) = 6/2~Use b = −6 and a = 1.|x = 3~This is the axis of symmetry.",
        ],
      ],
      ["Find the vertex of y = (x + 1)² − 4.", "(−1, −4)", ["(1, −4)", "(−1, 4)", "(1, 4)"]],
    ),
    les(
      "Circles and semicircles",
      "A circle with centre (0, 0) and radius r has equation x² + y² = r². A circle with centre (h, k) has equation (x − h)² + (y − k)² = r².",
      "Only the upper or lower half is a function: y = ±√(r² − x²). Take + for the top semicircle and − for the bottom.",
      "Calling the whole circle a function. It fails the vertical line test.",
      [
        [
          "Find the centre and radius of x² + (y − 2)² = 9.",
          "Centre (0, 2)~Compare with (x − h)² + (y − k)² = r².|Radius 3~r² = 9.",
        ],
        [
          "Write the top half of x² + y² = 25.",
          "y² = 25 − x²~Subtract x².|y = √(25 − x²)~Take the positive root for the top.",
        ],
      ],
      ["Find the radius of x² + y² = 16.", "4", ["16", "8", "2"]],
    ),
    les(
      "Asymptotes and reciprocal graphs",
      "An asymptote is a line that a curve gets close to but never touches. y = 1/x has asymptotes x = 0 and y = 0.",
      "For y = a/(x − h) + k, the vertical asymptote is x = h and the horizontal asymptote is y = k. The sign of a tells you which quadrants the branches use.",
      "Shifting the asymptotes the wrong way. y = 1/(x − 2) has asymptote x = 2, not x = −2.",
      [
        [
          "Find the asymptotes of y = 1/(x − 2) + 3.",
          "x = 2~The denominator is zero when x = 2.|y = 3~The fraction gets close to 0 as x gets large.",
        ],
        [
          "Sketch y = 1/x and y = −1/x. How do they differ?",
          "y = 1/x is in quadrants 1 and 3~Both x and y have the same sign.|y = −1/x is in quadrants 2 and 4~The y values change sign, so the branches reflect in the x-axis.",
        ],
      ],
      ["Find the vertical asymptote of y = 1/(x + 4).", "x = −4", ["x = 4", "y = −4", "x = 0"]],
    ),
    les(
      "Reflections and symmetry of graphs",
      "Changing x to −x reflects the graph in the y-axis. Changing y to −y reflects it in the x-axis.",
      "y = −f(x) reflects f in the x-axis. y = f(−x) reflects f in the y-axis. A graph is even if f(−x) = f(x) and odd if f(−x) = −f(x).",
      "Reflecting in the wrong axis. The minus inside the brackets changes x, not y.",
      [
        [
          "How does y = √(−x) come from y = √x?",
          "Replace x with −x~The minus is inside the function.|Reflect in the y-axis~Every point (a, b) moves to (−a, b).",
        ],
        [
          "Is f(x) = x³ + x even, odd or neither?",
          "f(−x) = −x³ − x~Replace x with −x.|= −f(x)~Factor out the minus.|Odd~It has rotational symmetry about the origin.",
        ],
      ],
      ["Is f(x) = x² + 1 even, odd or neither?", "Even", ["Odd", "Neither", "Both even and odd"]],
    ),
    les(
      "Absolute value graphs",
      "The graph of y = |f(x)| keeps the part above the x-axis and reflects the part below it up.",
      "For y = |f(x)|, every negative y becomes positive. For y = f(|x|), keep the right side and reflect it in the y-axis.",
      "Reflecting the whole graph. Only the part with negative y values moves.",
      [
        [
          "Sketch y = |x − 1|.",
          "The inside x − 1 is zero at x = 1~Find where the inside is zero.|V shape with vertex (1, 0)~The graph goes up on both sides of the vertex.",
        ],
        [
          "How do you get y = |x² − 4| from y = x² − 4?",
          "Reflect the part below the x-axis~x² − 4 is negative between x = −2 and 2.|Keep the part above~The positive parts stay the same.",
        ],
      ],
      ["What is the vertex of y = |x + 2|?", "(−2, 0)", ["(2, 0)", "(0, −2)", "(0, 2)"]],
    ),
    les(
      "Square root graphs and domains",
      "The graph of y = √x starts at (0, 0) and goes to the right. The inside of the root must not be negative.",
      "For y = √(x − h) + k, the domain is x ≥ h and the range is y ≥ k. The curve is the top half of a sideways parabola.",
      "Allowing negative x under the root. √(−4) is not a real number.",
      [
        [
          "Find the domain and range of y = √(x − 3) + 2.",
          "x − 3 ≥ 0~Inside the root must be non-negative.|Domain x ≥ 3, range y ≥ 2~The root is at least 0, then add 2.",
        ],
        [
          "Sketch y = √x and y = √(x − 4).",
          "y = √x starts at (0, 0)~The basic graph.|Shift right 4~The inside is x − 4, so x must be at least 4.|y = √(x − 4) starts at (4, 0)~The shape is the same, moved right.",
        ],
      ],
      ["Find the domain of y = √(x + 5).", "x ≥ −5", ["x ≥ 5", "x > −5", "all real x"]],
    ),
  ],
  3: [
    les(
      "The language of polynomials",
      "A polynomial is a sum of terms aₙxⁿ with whole-number powers. The degree is the highest power, the leading coefficient is the number in front of it, and a zero is a value where P(x) = 0.",
      "P(x) = aₙxⁿ + ... + a₀. The constant term is a₀. The coefficient of xᵏ is the number multiplying xᵏ.",
      "Calling x⁻¹ + 2 a polynomial. Negative powers are not allowed.",
      [
        [
          "For P(x) = 2x³ − 5x + 1, state the degree and leading coefficient.",
          "Degree 3~The highest power of x is 3.|Leading coefficient 2~It multiplies x³.",
        ],
        [
          "If P(x) = x³ + ax + 4 and P(2) = 10, find a.",
          "8 + 2a + 4 = 10~Put x = 2 into P(x).|2a = −2~Subtract 12.|a = −1~Divide by 2.",
        ],
      ],
      ["What is the constant term of P(x) = 3x⁴ − 2x + 7?", "7", ["−2", "3", "4"]],
    ),
    les(
      "Graphs of polynomial functions",
      "Polynomial graphs are smooth and continuous. The degree and leading coefficient control the ends of the graph.",
      "Positive leading coefficient: both ends up (even degree) or right end up and left end down (odd degree). Negative leading coefficient reverses this. A polynomial of degree n has at most n x-intercepts.",
      "Thinking a polynomial can have a sharp corner or a break. It is always smooth and continuous.",
      [
        [
          "Describe the ends of y = x³ − 2x.",
          "Odd degree, positive leading coefficient~The highest term is x³.|Left end down, right end up~Cubic shape.",
        ],
        [
          "How many x-intercepts can a cubic have at most?",
          "At most 3~Set y = 0 gives a cubic equation.|It can have 1, 2 or 3 x-intercepts~Touching counts as a repeated intercept.",
        ],
      ],
      [
        "What are the ends of y = −x⁴ + 1?",
        "Both ends down",
        ["Both ends up", "Left up, right down", "Left down, right up"],
      ],
    ),
    les(
      "Division of polynomials",
      "Polynomial long division works like number division. Dividing P(x) by D(x) gives a quotient Q(x) and a remainder R(x).",
      "P(x) = D(x)Q(x) + R(x), where the degree of R is less than the degree of D. Dividing by (x − a) gives a constant remainder P(a).",
      "Forgetting to divide every term or dropping a zero coefficient term when writing the division.",
      [
        [
          "Divide x² + 5x + 6 by x + 2.",
          "x² ÷ x = x~Divide the first terms.|x(x + 2) = x² + 2x~Multiply.|Subtract: 3x + 6, then +3~The rest divides to 3.|Quotient x + 3~(x + 2)(x + 3) = x² + 5x + 6.",
        ],
        [
          "Divide x³ − 1 by x − 1.",
          "x³ ÷ x = x²~First term of the quotient.|x²(x − 1) = x³ − x²; subtract gives x² − 1~Bring down and subtract.|x² ÷ x = x; then x(x − 1) = x² − x; subtract gives x − 1~Continue.|Quotient x² + x + 1~The remainder is 0.",
        ],
      ],
      ["Divide x² − 1 by x − 1.", "x + 1", ["x − 1", "x", "x² + 1"]],
    ),
    les(
      "Factorising cubic polynomials",
      "The factor theorem turns a cubic into a linear factor times a quadratic. Then factorise the quadratic.",
      "If P(a) = 0, then (x − a) is a factor. After dividing, factorise the quotient. Sometimes there is a repeated factor or a difference of cubes.",
      "Stopping after one factor. A cubic should be split into three linear factors if possible.",
      [
        [
          "Factorise x³ − 4x² + x + 6.",
          "P(−1) = 0~Try small factors of 6.|(x + 1) is a factor~P(−1) = 0 by the factor theorem.|Divide: (x + 1)(x² − 5x + 6)~Use polynomial division.|(x + 1)(x − 2)(x − 3)~Factorise the quadratic.",
        ],
        [
          "Factorise x³ − 8.",
          "This is a difference of cubes~a³ − b³ = (a − b)(a² + ab + b²) with a = x, b = 2.|(x − 2)(x² + 2x + 4)~The quadratic has no real factors.",
        ],
      ],
      [
        "Factorise x³ − 3x² + 2x.",
        "x(x − 1)(x − 2)",
        ["x(x − 1)(x + 2)", "(x − 1)(x − 2)", "x(x² + 3x + 2)"],
      ],
    ),
    les(
      "Multiple zeroes",
      "A zero is repeated when its factor appears more than once. A double zero touches the x-axis; a triple zero crosses it with a flat point.",
      "If (x − a)ᵏ divides P(x), then x = a is a zero of multiplicity k. Even multiplicity touches, odd multiplicity crosses.",
      "Counting a double zero as two different points. It is one point where the graph turns.",
      [
        [
          "What happens at x = 1 for y = (x − 1)²(x + 2)?",
          "The factor (x − 1) is squared~Multiplicity 2 is even.|The graph touches the x-axis at x = 1~It turns there and does not cross.",
        ],
        [
          "Find the zeros of P(x) = x³ − 6x² + 9x.",
          "P(x) = x(x² − 6x + 9)~Take out x.|= x(x − 3)²~The quadratic is a perfect square.|x = 0 (single), x = 3 (double)~State the multiplicity.",
        ],
      ],
      ["What is the multiplicity of x = 2 in y = (x − 2)³?", "3", ["1", "2", "0"]],
    ),
  ],
  4: [
    les(
      "Index laws",
      "Indices are powers. Index laws let you simplify products and quotients of powers.",
      "aᵐ × aⁿ = aᵐ⁺ⁿ. aᵐ ÷ aⁿ = aᵐ⁻ⁿ. (aᵐ)ⁿ = aᵐⁿ. a⁰ = 1 and a⁻ⁿ = 1/aⁿ. (ab)ⁿ = aⁿbⁿ.",
      "Adding indices when a power is raised to a power: (x²)³ = x⁶, not x⁵.",
      [
        [
          "Simplify (x³)² × x⁻¹.",
          "x⁶ × x⁻¹~Multiply the indices in the power.|x⁵~Add the indices.",
        ],
        ["Simplify (2a²)³.", "2³ × (a²)³~Cube each factor.|8a⁶~Evaluate and multiply powers."],
      ],
      ["Simplify a⁵ ÷ a².", "a³", ["a⁷", "a¹⁰", "a²"]],
    ),
    les(
      "Fractional indices",
      "A fractional power is a root. a^(1/n) is the nth root of a, and a^(m/n) is the nth root raised to m.",
      "a^(1/n) = ⁿ√a. a^(m/n) = (ⁿ√a)ᵐ. Take the root first to keep numbers small.",
      "Reading 8^(2/3) as (8²)/3. The denominator is a root, not a division.",
      [
        ["Evaluate 8^(2/3).", "8^(2/3) = (∛8)²~Root first.|= 2² = 4~∛8 = 2."],
        ["Simplify x^(1/2) × x^(3/2).", "x^(1/2 + 3/2)~Add the indices.|x²~Simplify the power."],
      ],
      ["Evaluate 16^(1/2).", "4", ["8", "2", "32"]],
    ),
    les(
      "Exponential and logarithmic graphs",
      "The graph of y = aˣ passes through (0, 1) and has asymptote y = 0. The graph of y = logₐx passes through (1, 0) and has asymptote x = 0.",
      "For a > 1, both graphs increase. They are reflections of each other in y = x. logₐx is not defined for x ≤ 0.",
      "Drawing y = aˣ through the origin. It passes through (0, 1).",
      [
        [
          "What is the y-intercept of y = 3ˣ?",
          "y = 3⁰ = 1~Put x = 0.|The point is (0, 1)~The y-intercept.",
        ],
        [
          "What is the vertical asymptote of y = log₂(x − 1)?",
          "The input x − 1 must be positive~Logs need a positive input.|x − 1 = 0 is the boundary~The graph gets close to this line.|x = 1~Vertical asymptote.",
        ],
      ],
      [
        "What point does every graph y = aˣ pass through?",
        "(0, 1)",
        ["(1, 0)", "(0, 0)", "(1, 1)"],
      ],
    ),
    les(
      "Solving exponential equations",
      "An exponential equation has the unknown in a power. Make both sides the same base, or take logarithms.",
      "If aᵘ = aᵛ then u = v. If bases cannot match, take logₐ of both sides: x = logₐk. For eᵏˣ = c, use x = ln c / k.",
      "Writing 2ˣ = 8 as x = 8/2. The unknown is in the power.",
      [
        ["Solve 2ˣ = 16.", "16 = 2⁴~Write 16 as a power of 2.|x = 4~Match the indices."],
        [
          "Solve 3ˣ = 20, correct to 2 decimal places.",
          "x = log₃20~Take log₃ of both sides.|x = ln 20 / ln 3~Change of base.|x ≈ 2.73~Use a calculator.",
        ],
      ],
      ["Solve 5ˣ = 25.", "x = 2", ["x = 5", "x = 3", "x = 1"]],
    ),
    les(
      "Solving logarithmic equations",
      "A log equation can be turned into an exponential equation, or solved with log laws.",
      "logₐx = y means aʸ = x. logₐm = logₐn gives m = n, but check every input is positive. logₐm + logₐn = logₐ(mn).",
      "Accepting a negative answer without checking. Every log input must be positive.",
      [
        ["Solve log₂x = 3.", "x = 2³~Rewrite in exponential form.|x = 8~Check: 8 > 0."],
        [
          "Solve log₁₀(x + 3) + log₁₀x = 1.",
          "log₁₀(x(x + 3)) = 1~Use the product law.|x(x + 3) = 10~Rewrite in exponential form.|x² + 3x − 10 = 0, so x = 2 or −5~Factorise.|x = 2 only~Reject −5 because log x needs x > 0.",
        ],
      ],
      ["Solve log₃x = 2.", "x = 9", ["x = 6", "x = 8", "x = 3"]],
    ),
    les(
      "The number e and natural logarithms",
      "e ≈ 2.718 is a special base. The natural logarithm ln x means logₑx, and ln and eˣ undo each other.",
      "ln(eˣ) = x and e^(ln x) = x. For a > 0, aˣ = e^(x ln a). Change of base: logₐx = ln x / ln a.",
      "Treating ln x as 1/x or as log₁₀x. ln always means base e.",
      [
        [
          "Evaluate ln(e⁵).",
          "ln and eˣ are inverses~Each undoes the other.|ln(e⁵) = 5~The power comes down.",
        ],
        [
          "Write 2ˣ with base e.",
          "2ˣ = e^(x ln 2)~Use aˣ = e^(x ln a).|Check: at x = 0 both sides give 1~A quick check.",
        ],
      ],
      ["What is ln 1?", "0", ["1", "e", "−1"]],
    ),
  ],
  5: [
    les(
      "Right-angled triangle trigonometry",
      "In a right-angled triangle, sin, cos and tan link an angle to pairs of sides.",
      "SOH CAH TOA: sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent. The hypotenuse faces the right angle.",
      "Using the wrong side. The opposite side faces the angle you are working with.",
      [
        [
          "A right triangle has opposite side 6 and adjacent side 8. Find the hypotenuse.",
          "√(6² + 8²) = √100~Pythagoras.|10~Hypotenuse.",
        ],
        [
          "In a right triangle, sin θ = 3/5. Find cos θ if θ is acute.",
          "Draw a triangle with opposite 3 and hypotenuse 5~Use SOH.|Adjacent = √(25 − 9) = 4~Pythagoras.|cos θ = 4/5~CAH.",
        ],
      ],
      ["In a right triangle, tan θ = 3/4. What is the hypotenuse?", "5", ["7", "12", "25"]],
    ),
    les(
      "Trigonometric problems in 3D",
      "In 3D, find right-angled triangles in faces and inside the solid, then use trigonometry or Pythagoras.",
      "Draw the triangle you are working in. An angle between a line and a plane is measured between the line and its projection on the plane.",
      "Taking the angle between a sloping edge and a base edge instead of the angle with its projection on the base.",
      [
        [
          "A vertical pole of height 5 m stands on flat ground. A rope runs from the top to a point 12 m from the base. Find the rope length.",
          "Right triangle with legs 5 and 12~The pole and the ground meet at 90°.|√(5² + 12²) = 13 m~Pythagoras.",
        ],
        [
          "A cube has side 2. Find the length of a space diagonal.",
          "Face diagonal = √(2² + 2²) = 2√2~Pythagoras on the base.|Space diagonal = √(2² + (2√2)²)~Pythagoras again in a vertical triangle.|= √(4 + 8) = 2√3~Simplify.",
        ],
      ],
      ["A cube has side 3. Find the diagonal of one face.", "3√2", ["3√3", "6", "9"]],
    ),
    les(
      "Trigonometric functions of a general angle",
      "Angles can be any size, positive or negative. On the unit circle, an angle θ has cos θ = x and sin θ = y.",
      "cos²θ + sin²θ = 1 and tan θ = sin θ/cos θ. sin is the y-coordinate, cos is the x-coordinate, and tan is the gradient of the radius.",
      "Assuming sin and cos are always positive. Their signs depend on the quadrant.",
      [
        [
          "Find sin θ and cos θ when θ = π/2.",
          "On the unit circle the point is (0, 1)~π/2 is a quarter turn.|sin θ = 1, cos θ = 0~Read the coordinates.",
        ],
        [
          "If θ is in quadrant 3 and tan θ = 1, find the possible values of sin θ and cos θ.",
          "tan θ = 1 gives reference angle π/4~tan is positive in quadrants 1 and 3, and θ is in quadrant 3.|sin θ = −1/√2, cos θ = −1/√2~Both coordinates negative.",
        ],
      ],
      ["What is sin 0?", "0", ["1", "−1", "undefined"]],
    ),
    les(
      "Quadrant, sign and related acute angle",
      "The related acute angle is the acute angle between the terminal side and the x-axis. It gives the size of the trig ratio, and the quadrant gives the sign.",
      "ASTC: all positive in quadrant 1, sin positive in quadrant 2, tan positive in quadrant 3, cos positive in quadrant 4. In radians, quadrant boundaries are 0, π/2, π, 3π/2, 2π.",
      "Using the wrong sign in a quadrant. For example cos(2π/3) is negative.",
      [
        [
          "Find the related acute angle for θ = 5π/6.",
          "5π/6 is in quadrant 2~It lies between π/2 and π.|Related angle = π − 5π/6 = π/6~Subtract from π.",
        ],
        [
          "Find cos(4π/3).",
          "4π/3 is in quadrant 3~Between π and 3π/2.|Related angle = 4π/3 − π = π/3~cos is negative in quadrant 3.|cos(4π/3) = −1/2~cos(π/3) = 1/2, then use the sign.",
        ],
      ],
      ["What is the sign of tan θ in quadrant 2?", "Negative", ["Positive", "Zero", "Undefined"]],
    ),
    les(
      "Area of a triangle",
      "The area of a triangle is ½ab sin C, where a and b are two sides and C is the angle between them.",
      "Area = ½ab sin C. Any pair of sides with the included angle works. For a right-angled triangle sin 90° = 1 gives ½ab.",
      "Using two sides with an angle that is not between them.",
      [
        [
          "Find the area of a triangle with sides 8 and 5 and included angle 30°.",
          "Area = ½ × 8 × 5 × sin 30°~Use the formula.|= ½ × 40 × 0.5 = 10~sin 30° = 0.5.",
        ],
        [
          "Triangle ABC has a = 7, b = 9 and angle C = 60°. Find its area.",
          "Area = ½ab sin C~Use the formula with the included angle.|= ½ × 7 × 9 × sin 60°~sin 60° = √3/2.|= 63√3/4~Simplify.",
        ],
      ],
      [
        "Find the area of a triangle with sides 6 and 4 and included angle 90°.",
        "12",
        ["24", "6", "10"],
      ],
    ),
    les(
      "Trigonometric graphs in radians",
      "Sine, cosine and tangent graphs are read with angles in radians. One full sine or cosine cycle is 2π.",
      "y = a sin bx has amplitude |a| and period 2π/|b|. y = a tan bx has period π/|b| and asymptotes where cos bx = 0.",
      "Mixing degrees and radians on the calculator. Set it to radian mode for radians.",
      [
        [
          "State the period of y = sin 3x.",
          "Period = 2π/3~Use 2π/b with b = 3.|One full wave repeats every 2π/3~In radians.",
        ],
        [
          "State the amplitude and period of y = 4 cos 2x.",
          "Amplitude 4~The coefficient of cos is 4.|Period π~2π/2 = π.",
        ],
      ],
      ["State the period of y = cos 4x.", "π/2", ["2π", "π/4", "4π"]],
    ),
  ],
  6: [
    les(
      "Compound-angle formulae",
      "Compound-angle formulae expand sin, cos and tan of A + B or A − B into expressions in A and B.",
      "sin(A ± B) = sin A cos B ± cos A sin B. cos(A ± B) = cos A cos B ∓ sin A sin B. tan(A ± B) = (tan A ± tan B)/(1 ∓ tan A tan B).",
      "Writing sin(A + B) = sin A + sin B. That is false.",
      [
        [
          "Find the exact value of sin 75°.",
          "75° = 45° + 30°~Split into known angles.|sin 75° = sin 45° cos 30° + cos 45° sin 30°~Use the compound-angle formula.|= (√6 + √2)/4~Substitute and simplify.",
        ],
        [
          "Simplify cos(θ − π/2).",
          "cos θ cos(π/2) + sin θ sin(π/2)~Use cos(A − B).|cos θ × 0 + sin θ × 1~cos(π/2) = 0 and sin(π/2) = 1.|= sin θ~Simplified.",
        ],
      ],
      ["What is sin(A + B) when A = 0?", "sin B", ["0", "cos B", "sin A"]],
    ),
    les(
      "Double-angle formulae",
      "Double-angle formulae express sin 2θ, cos 2θ and tan 2θ in terms of θ.",
      "sin 2θ = 2 sin θ cos θ. cos 2θ = cos²θ − sin²θ = 2cos²θ − 1 = 1 − 2sin²θ. tan 2θ = 2 tan θ/(1 − tan²θ).",
      "Writing sin 2θ = 2 sin θ. The 2 multiplies the whole product of sin θ and cos θ.",
      [
        [
          "If sin θ = 3/5 and θ is acute, find sin 2θ.",
          "cos θ = 4/5~Use sin²θ + cos²θ = 1.|sin 2θ = 2 sin θ cos θ~Use the double-angle formula.|= 2 × 3/5 × 4/5 = 24/25~Multiply.",
        ],
        [
          "If cos θ = 1/2, find cos 2θ.",
          "cos 2θ = 2cos²θ − 1~Use the cos double-angle formula.|= 2(1/4) − 1 = −1/2~Substitute.",
        ],
      ],
      ["If sin θ = 1/2 and cos θ = √3/2, what is sin 2θ?", "√3/2", ["1/2", "√3", "2√3"]],
    ),
    les(
      "The t-formulae",
      "With t = tan(θ/2), you can write sin θ, cos θ and tan θ as rational expressions in t.",
      "sin θ = 2t/(1 + t²), cos θ = (1 − t²)/(1 + t²), tan θ = 2t/(1 − t²).",
      "Forgetting that t is tan(θ/2), not tan θ.",
      [
        [
          "If t = tan(θ/2) = 1, find sin θ.",
          "sin θ = 2t/(1 + t²)~Use the t-formula.|= 2(1)/(1 + 1) = 1~Substitute t = 1.",
        ],
        [
          "If t = tan(θ/2) = 2, find cos θ.",
          "cos θ = (1 − t²)/(1 + t²)~Use the t-formula.|= (1 − 4)/(1 + 4) = −3/5~Substitute and simplify.",
        ],
      ],
      ["If t = tan(θ/2) = 1, what is tan θ?", "Undefined", ["1", "0", "2"]],
    ),
    les(
      "Products to sums",
      "Products of sine and cosine can be written as sums or differences, which helps solve equations and integrate.",
      "2 sin A cos B = sin(A + B) + sin(A − B). 2 cos A cos B = cos(A + B) + cos(A − B). 2 sin A sin B = cos(A − B) − cos(A + B).",
      "Using the wrong sign in the sine-sine formula. sin A sin B gives cos of the difference minus cos of the sum.",
      [
        [
          "Write 2 sin 5x cos 2x as a sum.",
          "A = 5x, B = 2x~Match with 2 sin A cos B.|sin(A + B) + sin(A − B)~Use the formula.|= sin 7x + sin 3x~Simplify.",
        ],
        [
          "Write 2 cos 4x cos x as a sum.",
          "A = 4x, B = x~Match with 2 cos A cos B.|cos(A + B) + cos(A − B)~Use the formula.|= cos 5x + cos 3x~Simplify.",
        ],
      ],
      [
        "Write 2 sin 3x cos x as a sum.",
        "sin 4x + sin 2x",
        ["sin 4x − sin 2x", "cos 4x + cos 2x", "sin 3x + sin x"],
      ],
    ),
    les(
      "Inverse trigonometric functions and their graphs",
      "An inverse trig function finds an angle from a ratio. We restrict the domain so the function is one-to-one.",
      "sin⁻¹x has range [−π/2, π/2], cos⁻¹x has range [0, π], tan⁻¹x has range (−π/2, π/2). The graphs reflect the restricted trig graphs in y = x.",
      "Thinking sin⁻¹x means 1/sin x. It means the inverse function, an angle.",
      [
        [
          "Find sin⁻¹(1/2) in radians.",
          "Which angle in [−π/2, π/2] has sine 1/2?~Use the principal range.|π/6~sin(π/6) = 1/2.",
        ],
        [
          "Find cos⁻¹(−1/2) in radians.",
          "Cosine is −1/2 at 2π/3 in [0, π]~cos⁻¹ has range [0, π].|2π/3~That is the principal value.",
        ],
      ],
      ["What is tan⁻¹(1) in radians?", "π/4", ["π/2", "π/3", "3π/4"]],
    ),
    les(
      "Trigonometric equations with double angles",
      "To solve an equation with double angles, use an identity to write everything in one angle, then solve in the given range.",
      "Replace sin 2θ with 2 sin θ cos θ, or cos 2θ with a form in cos θ only or sin θ only. Solve for the basic angle, then find every solution in the range.",
      "Dividing by sin θ or cos θ and losing solutions where they are zero.",
      [
        [
          "Solve sin 2θ = 0 for 0 ≤ θ ≤ 2π.",
          "sin 2θ = 0 when 2θ = 0, π, 2π, 3π, 4π~Sine is zero at multiples of π.|θ = 0, π/2, π, 3π/2, 2π~Divide each by 2.",
        ],
        [
          "Solve cos 2θ = cos θ for 0 ≤ θ ≤ 2π.",
          "2cos²θ − 1 = cos θ~Use cos 2θ = 2cos²θ − 1.|2cos²θ − cos θ − 1 = 0~Rearrange.|(2cos θ + 1)(cos θ − 1) = 0~Factorise.|cos θ = −1/2 or cos θ = 1~Solve each factor.|θ = 0, 2π/3, π, 4π/3, 2π~All solutions in the range.",
        ],
      ],
      [
        "Solve sin 2θ = 0 for 0 ≤ θ ≤ π.",
        "θ = 0, π/2, π",
        ["θ = 0, π", "θ = π/4, 3π/4", "θ = 0 only"],
      ],
    ),
  ],
};
