// Extra Year 11 sub-lessons for topics 7-13 (Cambridge Extension 1 alignment).
const les = (title, idea, rule, mistake, ex, check) => [title, idea, rule, mistake, ex, check];

export default {
  7: [
    les(
      "Tangents and the derivative",
      "The derivative f′(x) is the gradient of the tangent to y = f(x) at x. It tells how fast y changes as x changes.",
      "The tangent at x = a has gradient f′(a). Its equation is y − f(a) = f′(a)(x − a). The normal is perpendicular to the tangent.",
      "Using f(a) as the gradient. The gradient is f′(a).",
      [
        [
          "Find the gradient of the tangent to y = x² at x = 3.",
          "y′ = 2x~Differentiate.|y′(3) = 6~Substitute x = 3.",
        ],
        [
          "Find the equation of the tangent to y = x² at x = 2.",
          "Point (2, 4), gradient y′(2) = 4~Find the point and the derivative.|y − 4 = 4(x − 2)~Point-gradient form.|y = 4x − 4~Simplify.",
        ],
      ],
      ["Find the gradient of y = x³ at x = 2.", "12", ["8", "6", "3"]],
    ),
    les(
      "The derivative as a limit",
      "The derivative is the limit of the gradient of a secant as the two points get closer.",
      "f′(x) = lim(h→0) [f(x + h) − f(x)]/h. For a polynomial, expand, cancel h, then let h = 0.",
      "Putting h = 0 too early and getting 0/0.",
      [
        [
          "Differentiate f(x) = x² from first principles.",
          "[f(x + h) − f(x)]/h = [(x + h)² − x²]/h~Write the difference quotient.|= (2xh + h²)/h = 2x + h~Expand and divide by h.|As h → 0, f′(x) = 2x~Take the limit.",
        ],
        [
          "Differentiate f(x) = 3x + 1 from first principles.",
          "[3(x + h) + 1 − (3x + 1)]/h~Write the difference quotient.|= 3h/h = 3~Simplify.|f′(x) = 3~Limit as h → 0.",
        ],
      ],
      ["For f(x) = x², what is [f(x + h) − f(x)]/h?", "2x + h", ["2x", "x + h", "2xh"]],
    ),
    les(
      "The quotient rule",
      "Use the quotient rule to differentiate a fraction u/v where both top and bottom depend on x.",
      "If y = u/v, then y′ = (u′v − uv′)/v². Take v² as the denominator and keep the minus sign.",
      "Writing u′v + uv′ or dividing by v instead of v².",
      [
        [
          "Differentiate y = (x + 1)/(x − 2).",
          "u = x + 1, v = x − 2, so u′ = 1, v′ = 1~Name the parts.|y′ = [1(x − 2) − (x + 1)(1)]/(x − 2)²~Use the quotient rule.|= −3/(x − 2)²~Simplify the top.",
        ],
        [
          "Differentiate y = x²/(x + 1).",
          "u = x², v = x + 1; u′ = 2x, v′ = 1~Name the parts.|y′ = [2x(x + 1) − x²]/(x + 1)²~Use the quotient rule.|= (x² + 2x)/(x + 1)²~Expand and simplify.",
        ],
      ],
      [
        "Differentiate y = 1/x using the quotient rule. What is y′?",
        "−1/x²",
        ["1/x²", "−1/x", "−2/x³"],
      ],
    ),
    les(
      "Differentiating negative and fractional powers",
      "The power rule works for every power, including negative and fractional powers.",
      "If y = xⁿ then y′ = nxⁿ⁻¹ for any constant n. Rewrite roots as powers first, such as √x = x^(1/2).",
      "Leaving a root in the answer or forgetting to subtract one from the power.",
      [
        ["Differentiate y = x⁻².", "y′ = −2x⁻²⁻¹~Use the power rule.|= −2x⁻³ = −2/x³~Simplify."],
        [
          "Differentiate y = √x.",
          "y = x^(1/2)~Write the root as a power.|y′ = (1/2)x^(−1/2)~Use the power rule.|= 1/(2√x)~Write as a root.",
        ],
      ],
      [
        "Differentiate y = x^(1/3).",
        "(1/3)x^(−2/3)",
        ["(1/3)x^(2/3)", "3x^(−2/3)", "(1/3)x^(4/3)"],
      ],
    ),
    les(
      "Rates of change",
      "If y depends on time t, then dy/dt is the rate of change of y.",
      "For y = f(t), the rate of change at time t is f′(t). The sign tells if y is increasing (+) or decreasing (−).",
      "Forgetting the sign. A negative rate means the quantity is falling.",
      [
        [
          "The height of a ball is h = 20t − 5t² metres after t seconds. Find the rate of change at t = 1.",
          "h′ = 20 − 10t~Differentiate.|h′(1) = 10 m/s~Substitute t = 1.",
        ],
        [
          "Water in a tank is V = 100 − 4t litres after t minutes. How fast is it changing?",
          "V′ = −4~Differentiate.|It is falling at 4 litres per minute~The negative sign means decrease.",
        ],
      ],
      ["s = t² + 3t. Find ds/dt at t = 2.", "7", ["4", "10", "6"]],
    ),
    les(
      "Continuity and differentiability",
      "A continuous graph has no breaks or holes. A differentiable graph is continuous and has a well-defined tangent at each point.",
      "Limits must match from both sides for continuity. A sharp corner or a vertical tangent makes a function not differentiable there, even if it is continuous.",
      "Thinking every continuous function is differentiable. y = |x| is continuous but has a corner at x = 0.",
      [
        [
          "Is y = |x| differentiable at x = 0?",
          "The graph has a corner at the origin~The slope is −1 on the left and 1 on the right.|No~There is no single tangent gradient at x = 0.",
        ],
        [
          "Is y = 1/x continuous at x = 0?",
          "y is not defined at x = 0~The denominator is zero.|No~There is a break in the graph at x = 0.",
        ],
      ],
      [
        "Which function is continuous but not differentiable at x = 0?",
        "y = |x|",
        ["y = x²", "y = x³", "y = 2x + 1"],
      ],
    ),
    les(
      "Differentiating exponential functions",
      "The exponential function eˣ is special: its derivative is itself. For a constant k, the derivative of eᵏˣ is k eᵏˣ.",
      "d/dx(eˣ) = eˣ. d/dx(eᵏˣ) = k eᵏˣ. With the chain rule, d/dx(eᵘ) = u′eᵘ.",
      "Using the power rule on eˣ. The power rule needs x in the base, not in the index.",
      [
        [
          "Differentiate y = e^(3x).",
          "y = eᵘ with u = 3x~Name the inside function.|y′ = 3e^(3x)~u′ = 3, so multiply.",
        ],
        [
          "Differentiate y = x eˣ.",
          "Product rule with u = x, v = eˣ~Two functions multiplied.|y′ = 1 × eˣ + x × eˣ = (1 + x)eˣ~u′v + uv′.",
        ],
      ],
      ["Differentiate y = e^(5x).", "5e^(5x)", ["e^(5x)", "5xe^(5x)", "(1/5)e^(5x)"]],
    ),
  ],
  8: [
    les(
      "Factorial notation",
      "n! means the product n × (n − 1) × ... × 2 × 1. By definition, 0! = 1.",
      "n! counts the orders of n different items. n! = n × (n − 1)!. Also n!/(n − r)! counts ordered selections of r items from n.",
      "Thinking 0! = 0. It equals 1, the one way to arrange nothing.",
      [
        ["Evaluate 5!.", "5! = 5 × 4 × 3 × 2 × 1~Use the definition.|= 120~Multiply."],
        [
          "Simplify 7!/5!.",
          "7!/5! = (7 × 6 × 5!)/5!~Write 7! up to 5!.|Cancel 5!~Common factor.|= 42~Multiply 7 × 6.",
        ],
      ],
      ["What is 4!?", "24", ["12", "16", "4"]],
    ),
    les(
      "Combinations and nCr",
      "nCr counts ways to choose r items from n when order does not matter.",
      "nCr = n!/(r!(n − r)!). Also nCr = nC(n − r). If order matters, use nPr = n!/(n − r)!.",
      "Using nCr when order matters, or forgetting to multiply by r! to get orders.",
      [
        ["Evaluate 5C2.", "5C2 = 5!/(2!3!)~Use the formula.|= (5 × 4)/2 = 10~Cancel 3!."],
        [
          "A team of 4 is chosen from 7 students. How many teams?",
          "7C4~Order does not matter.|= 7!/(4!3!) = 35~Use the formula.",
        ],
      ],
      ["Evaluate 4C2.", "6", ["12", "4", "8"]],
    ),
    les(
      "Arrangements in a circle",
      "In a circle, rotations of the same order count as one arrangement. Fix one person, then arrange the rest.",
      "n different people round a table can be arranged in (n − 1)! ways. If the circle can be turned over, divide by 2.",
      "Using n! for a circle. That counts each arrangement n times, once for each rotation.",
      [
        [
          "How many ways can 5 people sit around a round table?",
          "Fix one person~This removes the rotations.|Arrange the other 4: 4! = 24~Multiply the choices.",
        ],
        [
          "How many ways can 4 people sit in a circle if clockwise and anticlockwise are the same?",
          "(4 − 1)! = 6~Arrange around a circle.|Divide by 2~Reflections give the same seating.|3~Two directions for each arrangement.",
        ],
      ],
      ["How many ways can 4 people sit around a round table?", "6", ["24", "12", "4"]],
    ),
    les(
      "The pigeonhole principle",
      "If more items than boxes are put into boxes, at least one box gets more than one item.",
      "With n boxes, n + 1 items force a box to hold at least 2. In general, to guarantee k items in one box you need n(k − 1) + 1 items.",
      "Forgetting that the items must be distributed among the boxes, not chosen freely.",
      [
        [
          "How many people are needed to guarantee two share a birth month?",
          "There are 12 months~These are the boxes.|13 people~13 items in 12 boxes forces a shared month.",
        ],
        [
          "A drawer has red, blue and green socks. How many socks must you take to guarantee two of one colour?",
          "3 colours~Three boxes.|4 socks~4 items in 3 boxes forces a pair.",
        ],
      ],
      ["In a class of 13 pupils, at least how many share a birth month?", "2", ["1", "3", "13"]],
    ),
    les(
      "Pascal’s triangle",
      "Pascal’s triangle is a number pattern. Each number is the sum of the two numbers above it, and its rows give the coefficients of (a + b)ⁿ.",
      "Row 0 is 1. Row n starts and ends with 1, and each inner entry is the sum of the two above. The entries of row n are nC0, nC1, ..., nCn.",
      "Calling the top 1 row 1. The top 1 is row 0 and goes with (a + b)⁰.",
      [
        [
          "Write row 4 of Pascal’s triangle.",
          "Rows 0 to 3: 1; 1 1; 1 2 1; 1 3 3 1~Add each pair from the row above.|1 4 6 4 1~Row 4.",
        ],
        [
          "What is the third entry of row 6?",
          "Row 6 entries are 6C0, 6C1, 6C2, ...~Use nCr.|6C2 = 15~The third entry has r = 2.",
        ],
      ],
      ["What is the sum of the numbers in row 4 of Pascal's triangle?", "16", ["8", "10", "12"]],
    ),
    les(
      "The binomial theorem and the general term",
      "The binomial theorem gives any power (a + b)ⁿ as a sum using binomial coefficients.",
      "(a + b)ⁿ = Σ nCr aⁿ⁻ʳ bʳ for r = 0 to n. The general term is nCr aⁿ⁻ʳ bʳ. The coefficients nCr come from Pascal’s triangle.",
      "Forgetting to raise both parts of a term to the power, for example in (1 + 3x)⁴ the x² term uses 3².",
      [
        [
          "Expand (1 + x)³.",
          "Coefficients from row 3: 1 3 3 1~Use Pascal’s triangle.|= 1 + 3x + 3x² + x³~Powers of x go up.",
        ],
        [
          "Find the coefficient of x² in (1 + 3x)⁴.",
          "General term: 4Cr (3x)ʳ~a = 1, b = 3x.|For x², r = 2: 4C2 × 3²~Substitute r = 2.|= 6 × 9 = 54~Evaluate.",
        ],
      ],
      ["Find the coefficient of x in (1 + 2x)³.", "6", ["3", "8", "2"]],
    ),
  ],
  9: [
    les(
      "Sample spaces",
      "A sample space lists all possible outcomes of an experiment. An event is a set of outcomes.",
      "P(event) = number of favourable outcomes / total number of outcomes, when all outcomes are equally likely.",
      "Leaving out outcomes or counting one outcome twice.",
      [
        [
          "List the sample space for one roll of a fair die.",
          "{1, 2, 3, 4, 5, 6}~Each face is one outcome.|6 outcomes~Count them.",
        ],
        [
          "Two coins are tossed. Find P(two heads).",
          "Sample space: HH, HT, TH, TT~List all four outcomes.|One outcome has two heads~HH only.|P = 1/4~1 out of 4.",
        ],
      ],
      ["A fair die is rolled. What is P(a number greater than 4)?", "1/3", ["1/6", "1/2", "2/3"]],
    ),
    les(
      "Sets and Venn diagrams",
      "A Venn diagram shows sets and their overlap. A ∩ B is both, A ∪ B is either, and A′ is not A.",
      "P(A ∪ B) = P(A) + P(B) − P(A ∩ B). The whole rectangle has probability 1. Put counts or probabilities in each region.",
      "Forgetting the overlap region when adding P(A) and P(B).",
      [
        [
          "In a class, 10 play tennis, 7 play chess and 3 play both. How many play at least one?",
          "10 + 7 − 3~Subtract the overlap once.|14~Answer.",
        ],
        [
          "P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2. Find P(A ∪ B).",
          "0.5 + 0.4 − 0.2~Use the addition rule.|= 0.7~Simplify.",
        ],
      ],
      ["If P(A) = 0.3 and P(A′) is the complement, what is P(A′)?", "0.7", ["0.3", "1.3", "0.5"]],
    ),
    les(
      "Multi-stage experiments and the product rule",
      "A multi-stage experiment has several steps. Multiply probabilities along the branches of the steps.",
      "For independent events, P(A and B) = P(A) × P(B). Without replacement, the second probability changes.",
      "Using the same probability twice when drawing without replacement.",
      [
        [
          "Two dice are rolled. Find P(both are 6).",
          "P(6) = 1/6 for each die~The dice are independent.|P(both) = 1/6 × 1/6~Multiply the probabilities.|= 1/36~Simplify.",
        ],
        [
          "A bag has 5 red and 3 blue balls. Two are drawn without replacement. Find P(both red).",
          "First red: 5/8~8 balls in total.|Second red: 4/7~7 balls left and 4 are red.|P = 5/8 × 4/7 = 5/14~Multiply.",
        ],
      ],
      ["Two coins are tossed. What is P(two tails)?", "1/4", ["1/2", "1/8", "3/4"]],
    ),
    les(
      "Probability tree diagrams",
      "A tree diagram shows the branches of a multi-stage experiment. Multiply along a branch and add the branches for an event.",
      "Each branch is labelled with a probability. Probabilities on branches from one point add to 1. P(event) = sum of path products for that event.",
      "Adding along a single path instead of multiplying.",
      [
        [
          "A biased coin has P(head) = 0.6. Find P(exactly one head in two tosses).",
          "HT: 0.6 × 0.4 = 0.24~Multiply along the branch.|TH: 0.4 × 0.6 = 0.24~The other order.|Total = 0.48~Add the two paths.",
        ],
        [
          "A bag has 4 red and 6 blue counters. Two are drawn without replacement. Find P(one of each colour).",
          "RB: 4/10 × 6/9 = 24/90~Multiply along the branch.|BR: 6/10 × 4/9 = 24/90~The other order.|Total = 48/90 = 8/15~Add and simplify.",
        ],
      ],
      ["P(rain) = 0.3. Find P(no rain) for one day.", "0.7", ["0.3", "0.9", "1.3"]],
    ),
    les(
      "Independent events",
      "Events are independent if one does not change the chance of the other. They are mutually exclusive if they cannot both happen.",
      "Independent: P(A and B) = P(A) × P(B), and P(A | B) = P(A). Mutually exclusive: P(A and B) = 0, so P(A or B) = P(A) + P(B).",
      "Thinking mutually exclusive events are independent. If they cannot both happen, knowing one happened changes the chance of the other to 0.",
      [
        [
          "P(A) = 0.5 and P(B) = 0.4. A and B are independent. Find P(A and B).",
          "P(A) × P(B)~Use the independent rule.|= 0.5 × 0.4 = 0.2~Multiply.",
        ],
        [
          "Are mutually exclusive events independent if P(A) = 0.3 and P(B) = 0.4?",
          "They cannot both happen~Mutually exclusive means P(A and B) = 0.|P(A and B) would be 0.3 × 0.4 = 0.12 if independent~The product is not zero.|No~The events are not independent.",
        ],
      ],
      [
        "If A and B are independent with P(A) = 0.2 and P(B) = 0.5, what is P(A and B)?",
        "0.1",
        ["0.7", "0.3", "0.25"],
      ],
    ),
  ],
  10: [
    les(
      "Whole numbers, integers and rationals",
      "Whole numbers are 0, 1, 2, ...; integers include negatives; rational numbers can be written as a fraction of integers.",
      "A rational number is a/b with integers a and b, b ≠ 0. Terminating and recurring decimals are rational. Irrational numbers like √2 cannot be written as a fraction.",
      "Calling every decimal irrational. 0.75 and 0.333... are rational.",
      [
        [
          "Is 0.75 rational?",
          "0.75 = 3/4~Write as a fraction of integers.|Yes~Both 3 and 4 are integers, and 4 ≠ 0.",
        ],
        ["Is √9 rational?", "√9 = 3~Simplify the root.|Yes~3 = 3/1 is a fraction of integers."],
      ],
      ["Which number is irrational?", "√2", ["0.5", "3/4", "√9"]],
    ),
    les(
      "Real numbers and approximations",
      "Real numbers include rational and irrational numbers. An approximation rounds a value and has an error.",
      "Absolute error = |exact − approximate|. Relative error = absolute error / exact value. Round to the stated number of decimal places or significant figures.",
      "Rounding too early in a calculation. Keep exact values until the final step.",
      [
        [
          "Round 3.14159 to 2 decimal places.",
          "The third decimal is 1~Look at the digit after the second decimal.|3.14~It is less than 5, so keep 4.",
        ],
        [
          "The exact value is 10 and the approximation is 9.8. Find the absolute error.",
          "Absolute error = 10 − 9.8~Use absolute error.|= 0.2~Simplify.",
        ],
      ],
      ["Round 2.718 to 2 decimal places.", "2.72", ["2.71", "2.7", "2.718"]],
    ),
    les(
      "Surds and their arithmetic",
      "A surd is a root that cannot be simplified to a whole number, like √2. Surds follow the rules √a × √b = √(ab) and √a/√b = √(a/b).",
      "√a × √b = √(ab). √a + √b is not √(a + b). To add like surds, add their coefficients: 2√3 + 5√3 = 7√3.",
      "Writing √2 + √3 = √5. Addition does not work that way for surds.",
      [
        ["Simplify √3 × √12.", "√(3 × 12)~Use √a × √b = √(ab).|= √36 = 6~Simplify the root."],
        [
          "Simplify 2√5 + 7√5.",
          "Both terms are like surds~They both contain √5.|= 9√5~Add the coefficients.",
        ],
      ],
      ["Simplify √2 × √8.", "4", ["√10", "8", "2"]],
    ),
    les(
      "Simplifying surds",
      "To simplify a surd, take out the largest square factor from inside the root.",
      "√(a²b) = a√b for a > 0. Look for square factors 4, 9, 16, 25, ... inside the root.",
      "Taking out a factor that is not a square. √12 = 2√3, not 3√2.",
      [
        ["Simplify √50.", "50 = 25 × 2~Find the largest square factor.|√50 = 5√2~√25 = 5."],
        ["Simplify √72.", "72 = 36 × 2~Find the largest square factor.|√72 = 6√2~√36 = 6."],
      ],
      ["Simplify √20.", "2√5", ["4√5", "5√2", "2√10"]],
    ),
    les(
      "Rationalising the denominator",
      "Rationalising removes a surd from the denominator by multiplying top and bottom by a suitable surd or conjugate.",
      "For a/(√b), multiply by √b/√b. For 1/(√a + √b), multiply by (√a − √b)/(√a − √b). Then use (√a + √b)(√a − √b) = a − b.",
      "Multiplying only the denominator. Multiply the top too, to keep the value the same.",
      [
        [
          "Rationalise 6/√3.",
          "Multiply top and bottom by √3~The denominator is √3.|6√3/3 = 2√3~Simplify.",
        ],
        [
          "Rationalise 1/(√5 − 2).",
          "Multiply by (√5 + 2)/(√5 + 2)~Use the conjugate.|(√5 + 2)/(5 − 4)~The denominator becomes a difference of squares.|= √5 + 2~Simplify.",
        ],
      ],
      ["Rationalise 4/√2.", "2√2", ["4√2", "√2", "2"]],
    ),
  ],
  11: [
    les(
      "Lengths and midpoints of intervals",
      "The distance between two points comes from Pythagoras. The midpoint is the average of the coordinates.",
      "d = √((x₂ − x₁)² + (y₂ − y₁)²). Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2).",
      "Subtracting coordinates in different orders, or forgetting to square them.",
      [
        [
          "Find the distance between (1, 2) and (4, 6).",
          "Differences: 3 and 4~Subtract the coordinates.|d = √(3² + 4²) = 5~Pythagoras.",
        ],
        [
          "Find the midpoint of (−2, 5) and (4, 1).",
          "((−2 + 4)/2, (5 + 1)/2)~Average the coordinates.|= (1, 3)~Simplify.",
        ],
      ],
      ["Find the distance between (0, 0) and (6, 8).", "10", ["14", "6", "8"]],
    ),
    les(
      "Gradients of intervals and lines",
      "The gradient measures steepness: rise over run.",
      "m = (y₂ − y₁)/(x₂ − x₁). A positive gradient rises to the right; a negative gradient falls. A horizontal line has gradient 0; a vertical line has no gradient.",
      "Dividing run by rise. Gradient is the change in y over the change in x.",
      [
        [
          "Find the gradient of the line through (1, 2) and (4, 8).",
          "Rise = 8 − 2 = 6, run = 4 − 1 = 3~Find the changes.|m = 6/3 = 2~Divide rise by run.",
        ],
        [
          "Find the gradient of the line through (2, 1) and (2, 5).",
          "Run = 0~The x values are equal.|Gradient is undefined~Division by zero.",
        ],
      ],
      ["Find the gradient through (0, 0) and (2, 6).", "3", ["1/3", "6", "2"]],
    ),
    les(
      "Equations of lines",
      "A line can be written in gradient-intercept form y = mx + b or point-gradient form y − y₁ = m(x − x₁).",
      "In y = mx + b, m is the gradient and b is the y-intercept. Given a point and the gradient, use y − y₁ = m(x − x₁).",
      "Reading the y-intercept from point-gradient form without simplifying.",
      [
        [
          "Find the equation of the line with gradient 2 and y-intercept −3.",
          "y = mx + b~Use gradient-intercept form.|y = 2x − 3~Substitute m = 2 and b = −3.",
        ],
        [
          "Find the equation of the line through (2, 1) with gradient 3.",
          "y − 1 = 3(x − 2)~Point-gradient form.|y = 3x − 5~Expand and simplify.",
        ],
      ],
      ["What is the gradient of y = 4x − 1?", "4", ["−1", "1", "−4"]],
    ),
    les(
      "Further equations of lines",
      "Parallel lines have equal gradients. Perpendicular lines have gradients that multiply to −1.",
      "If line 1 has gradient m, a parallel line has gradient m and a perpendicular line has gradient −1/m. Use the given point to finish the equation.",
      "Using the same gradient for perpendicular lines. Flip and change the sign.",
      [
        [
          "Find the gradient of a line perpendicular to y = 2x + 1.",
          "The given gradient is 2~Read m from y = mx + b.|Perpendicular gradient = −1/2~Negative reciprocal.",
        ],
        [
          "Find the equation of the line through (2, 3) parallel to y = 4x − 1.",
          "Parallel gradient is 4~Parallel lines have equal gradients.|y − 3 = 4(x − 2)~Point-gradient form.|y = 4x − 5~Simplify.",
        ],
      ],
      ["What is the gradient of a line perpendicular to y = 3x?", "−1/3", ["1/3", "3", "−3"]],
    ),
    les(
      "Using pronumerals in place of numbers",
      "Lines and shapes can have letters for coordinates or constants. Treat letters like numbers.",
      "Use the same formulas: gradient = (y₂ − y₁)/(x₂ − x₁), midpoint = average, distance = square root of sum of squares. Simplify algebraically.",
      "Cancelling letters across an addition. (a + b)/b is not a + 1.",
      [
        [
          "Find the midpoint of (a, b) and (3a, −b).",
          "((a + 3a)/2, (b − b)/2)~Average the coordinates.|= (2a, 0)~Simplify.",
        ],
        [
          "Find the gradient of the line through (a, 0) and (0, b).",
          "(b − 0)/(0 − a)~Use the gradient formula.|= −b/a~Simplify.",
        ],
      ],
      [
        "Find the distance between (0, 0) and (a, b).",
        "√(a² + b²)",
        ["a + b", "√(a + b)", "a² + b²"],
      ],
    ),
  ],
  12: [
    les(
      "Related rates: linked variables",
      "When two quantities are linked by an equation and both change with time, differentiate the link with respect to time.",
      "Use the chain rule: dy/dt = dy/dx × dx/dt. Differentiate both sides with respect to t, then put in the given values.",
      "Forgetting to multiply by dx/dt. Differentiating with respect to x gives dy/dx, not dy/dt.",
      [
        [
          "y = x² + 3x and dx/dt = 2. Find dy/dt when x = 1.",
          "dy/dx = 2x + 3~Differentiate with respect to x.|At x = 1, dy/dx = 5~Substitute x = 1.|dy/dt = 5 × 2 = 10~Multiply by dx/dt.",
        ],
        [
          "y = √x and dx/dt = 4. Find dy/dt when x = 4.",
          "dy/dx = 1/(2√x)~Differentiate.|At x = 4, dy/dx = 1/4~Substitute x = 4.|dy/dt = 1/4 × 4 = 1~Multiply by dx/dt.",
        ],
      ],
      ["y = x³ and dx/dt = 2. Find dy/dt when x = 1.", "6", ["3", "2", "1"]],
    ),
    les(
      "Related rates: geometric shapes",
      "For a shape, write the volume or area in terms of one length, then use dV/dt = dV/dr × dr/dt.",
      "Use known formulas: V = s³ for a cube, A = x² for a square, V = (4/3)πr³ for a sphere, A = πr² for a circle. Differentiate with respect to the length.",
      "Using the wrong formula or forgetting the chain rule.",
      [
        [
          "A square has side x and dx/dt = 3 cm/s. Find dA/dt when x = 4 cm.",
          "A = x², so dA/dx = 2x~Area of a square.|At x = 4, dA/dx = 8~Substitute.|dA/dt = 8 × 3 = 24 cm²/s~Multiply by dx/dt.",
        ],
        [
          "A sphere has radius r and dr/dt = 2 cm/s. Find dV/dt when r = 3 cm, in terms of π.",
          "V = (4/3)πr³, so dV/dr = 4πr²~Differentiate.|At r = 3, dV/dr = 36π~Substitute.|dV/dt = 36π × 2 = 72π cm³/s~Multiply by dr/dt.",
        ],
      ],
      ["A cube has side s and ds/dt = 2. Find dV/dt when s = 3.", "54", ["27", "18", "36"]],
    ),
    les(
      "Exponential growth",
      "In exponential growth, a quantity increases at a rate proportional to its size: dN/dt = kN with k > 0.",
      "The solution is N = A eᵏᵗ, where A is the initial amount. The rate at time t is dN/dt = kA eᵏᵗ = kN.",
      "Using a linear model for growth. Exponential growth multiplies by the same factor in equal time steps.",
      [
        [
          "A population is N = 200e^(0.05t). Find dN/dt at t = 0.",
          "dN/dt = 0.05 × 200e^(0.05t)~Differentiate.|At t = 0, dN/dt = 10~e⁰ = 1.",
        ],
        [
          "A colony starts with 50 bacteria and doubles every hour. Write N after t hours.",
          "N = 50 × 2ᵗ~Each hour multiplies by 2.|N = 50e^(t ln 2)~Write 2ᵗ with base e.",
        ],
      ],
      ["N = 100e^(0.1t). Find dN/dt at t = 0.", "10", ["100", "0.1", "1"]],
    ),
    les(
      "Exponential decay",
      "In exponential decay, a quantity decreases at a rate proportional to its size: dN/dt = kN with k < 0.",
      "N = A eᵏᵗ with k < 0. The quantity never reaches zero; it gets closer to zero. Half-life is the time taken to halve.",
      "Making k positive in a decay model. Decay needs a negative rate constant.",
      [
        [
          "A sample is N = 80e^(−0.2t) grams. Find the rate of change at t = 0.",
          "N′ = −0.2 × 80e^(−0.2t)~Differentiate.|At t = 0, N′ = −16 g per unit time~e⁰ = 1. The minus sign shows decay.",
        ],
        [
          "A quantity halves every 5 years. Write N = Ae^(kt).",
          "1/2 = e^(5k)~After 5 years the factor is 1/2.|ln(1/2) = 5k~Take natural logs.|k = −(ln 2)/5~Divide by 5.",
        ],
      ],
      ["N = 50e^(−0.1t). Find dN/dt at t = 0.", "−5", ["5", "50", "−0.1"]],
    ),
    les(
      "Modified natural growth and decay",
      "Some quantities grow or decay toward a fixed limit. A model is N = B + A eᵏᵗ, where B is the long-term level.",
      "For N = B + A eᵏᵗ with k < 0, N → B as t → ∞. The rate is dN/dt = kA eᵏᵗ. Find A from the starting value and B from the limit.",
      "Calling B the starting value. The starting value is B + A.",
      [
        [
          "A cooling object has T = 20 + 60e^(−0.1t) °C. What temperature does it approach?",
          "As t → ∞, e^(−0.1t) → 0~The decay term disappears.|T → 20 °C~The limit is 20.",
        ],
        [
          "For T = 20 + 60e^(−0.1t), find the starting temperature.",
          "Put t = 0~Start means time zero.|T = 20 + 60e⁰ = 80 °C~e⁰ = 1.",
        ],
      ],
      ["N = 30 + 50e^(−0.2t). What is the limiting value of N?", "30", ["50", "80", "0"]],
    ),
  ],
  13: [
    les(
      "Probability distributions",
      "A discrete probability distribution lists each possible value of X and its probability. The probabilities add to 1.",
      "For each x, 0 ≤ P(X = x) ≤ 1, and the sum of all probabilities is 1. Use the table to find a missing probability.",
      "Allowing probabilities above 1 or a total that is not 1.",
      [
        [
          "X has probabilities P(0) = 0.2, P(1) = 0.5 and P(2) = p. Find p.",
          "0.2 + 0.5 + p = 1~Probabilities sum to 1.|p = 0.3~Subtract 0.7.",
        ],
        [
          "Can a distribution have P(0) = 0.4 and P(1) = 0.7?",
          "0.4 + 0.7 = 1.1~The total must be 1.|No~The probabilities would add to more than 1.",
        ],
      ],
      ["P(X = 0) = 0.1, P(X = 1) = 0.6, P(X = 2) = ?", "0.3", ["0.5", "0.1", "0.7"]],
    ),
    les(
      "Expected value",
      "The expected value E(X) is the average result over many trials. It is a weighted average using probabilities.",
      "E(X) = Σ x P(X = x). Multiply each value by its probability and add them.",
      "Taking a plain average of the values and ignoring the probabilities.",
      [
        [
          "X takes 0, 1, 2 with probabilities 0.2, 0.5, 0.3. Find E(X).",
          "0 × 0.2 + 1 × 0.5 + 2 × 0.3~Use the formula.|= 0 + 0.5 + 0.6 = 1.1~Add.",
        ],
        [
          "A game pays $10 with probability 0.1 and $0 otherwise. Find the expected payout.",
          "10 × 0.1 + 0 × 0.9~Use E(X) = ΣxP(x).|= $1~Simplify.",
        ],
      ],
      ["X = 2 with probability 0.5 and X = 4 otherwise. Find E(X).", "3", ["2", "4", "6"]],
    ),
    les(
      "Variance of a discrete distribution",
      "The variance Var(X) measures the spread of a distribution around its mean.",
      "Var(X) = E(X²) − [E(X)]². First find E(X), then multiply each x² by its probability and add.",
      "Forgetting to square E(X) in the formula.",
      [
        [
          "X takes 0 and 1 with probabilities 0.4 and 0.6. Find Var(X).",
          "E(X) = 0.6~0 × 0.4 + 1 × 0.6.|E(X²) = 0.6~0² × 0.4 + 1² × 0.6.|Var(X) = 0.6 − 0.36 = 0.24~Use Var(X) = E(X²) − [E(X)]².",
        ],
        [
          "X takes 0 and 1 with equal probabilities. Find Var(X).",
          "E(X) = 0.5~0.5 × 1.|E(X²) = 0.5~Same calculation for 0² and 1².|Var(X) = 0.5 − 0.25 = 0.25~Subtract.",
        ],
      ],
      [
        "X = 1 with probability 0.5 and X = 0 otherwise. What is Var(X)?",
        "0.25",
        ["0.5", "0.75", "1"],
      ],
    ),
    les(
      "Standard deviation of a discrete distribution",
      "The standard deviation σ is the square root of the variance. It measures spread in the same units as X.",
      "σ = √Var(X). A larger σ means the values are more spread out.",
      "Forgetting the square root, or taking the square root of E(X) instead of the variance.",
      [
        [
          "A distribution has Var(X) = 0.24. Find σ.",
          "σ = √0.24~Take the square root of the variance.|σ ≈ 0.49~Use a calculator.",
        ],
        [
          "Distribution A has σ = 2 and distribution B has σ = 5. Which is more spread out?",
          "Compare the standard deviations~A larger σ means more spread.|B~5 > 2.",
        ],
      ],
      ["A distribution has variance 9. What is its standard deviation?", "3", ["9", "81", "4.5"]],
    ),
    les(
      "Sampling",
      "A sample is a small part chosen from a population. We use the sample to estimate information about the whole population.",
      "A random sample gives every member the same chance of being chosen. A larger sample usually gives a better estimate. Sampling bias makes the sample not represent the population.",
      "Thinking a bigger sample removes all bias. A biased method stays biased.",
      [
        [
          "A school has 600 students. Describe one way to take a random sample of 60.",
          "Give every student the same chance~Random sampling needs equal chance.|Use a random number generator to pick 60 from a numbered list~This is a simple random sample.",
        ],
        [
          "A survey asks only library users about library opening hours. What is the problem?",
          "Only people who use the library answer~The sample leaves out non-users.|Bias~The results may not represent the whole population.",
        ],
      ],
      [
        "Which sample best represents a school of 500 students?",
        "50 students picked at random",
        ["50 students from one class", "50 library users", "50 teachers"],
      ],
    ),
  ],
};
