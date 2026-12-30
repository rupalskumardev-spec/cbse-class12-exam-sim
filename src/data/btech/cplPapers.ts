import type { SamplePaper } from '../../types/exam';
import { buildCsvtuPaper } from './btechBuilder';
import type { BtechPaperSpec } from './btechBuilder';

const CPL_SPECS: BtechPaperSpec[] = [
  {
    paperNumber: 1,
    focusSubtitle: 'Standard University Level',
    units: [
      {
        unitTitle: 'Unit I: Problem Solving',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What is meant by compilation and debugging of a program?', answer: 'Compilation translates human-readable C source code (.c) into machine-readable object/executable code using a compiler (like GCC), checking syntax and type rules. Debugging is the systematic process of locating, analyzing, and fixing syntax, logical, and runtime errors in a program.' },
          { label: '(b)', marks: 8, prompt: 'Define an algorithm and list the qualities of a good algorithm. Write an algorithm to find the largest among three different numbers entered by the user.', answer: 'An algorithm is a finite, unambiguous step-by-step procedure to solve a problem. Qualities: Finiteness, Definiteness, Input, Output, Effectiveness.\nAlgorithm:\n1. Start\n2. Read a, b, c\n3. If a > b and a > c then max = a\n4. Else if b > c then max = b\n5. Else max = c\n6. Print max\n7. Stop.' },
          { label: '(c)', marks: 8, prompt: 'Define a flowchart. Explain the various standard notations used in flowcharts and draw a flowchart to check whether a given number is prime or not.', answer: 'A flowchart is a graphical diagram representing algorithm control flow. Standard symbols: Oval (Start/Stop), Parallelogram (Input/Output), Rectangle (Process), Diamond (Decision), Arrows (Flow lines).\nPrime Flowchart logic: Read n; if n <= 1 print "Not Prime"; loop i = 2 to n/2: if n % i == 0 print "Not Prime" and stop; after loop print "Prime".' },
          { label: '(d)', marks: 8, prompt: 'What are built-in data types in C? Explain operators and their precedence with suitable examples.', answer: 'Built-in C data types: int (4 bytes, %d), float (4 bytes, %f), double (8 bytes, %lf), char (1 byte, %c), void. Operators: Arithmetic (+,-,*,/,%), Relational (<,>,==,!=), Logical (&&,||,!), Assignment (=,+=), Bitwise (&,|,^), Unary (++,--). Precedence order (highest to lowest): ()/[] → Unary (++,--) → */% → +- → Relational → ==/!= → && → || → ?: → Assignment.' },
        ],
      },
      {
        unitTitle: 'Unit II: Decision, Control & Looping',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Differentiate between object code and executable code.', answer: 'Object Code (.o/.obj) is compiler output for a single source file containing machine instructions with unresolved external library references. Executable Code (.exe/a.out) is linker output combining all object files and libraries into a standalone OS-runnable binary.' },
          { label: '(b)', marks: 8, prompt: 'Write a C program to check whether a given year is a leap year or not, along with its proper flowchart.', answer: 'Code:\n#include <stdio.h>\nint main() {\n  int y; scanf("%d", &y);\n  if ((y % 400 == 0) || (y % 4 == 0 && y % 100 != 0)) printf("Leap Year");\n  else printf("Not Leap Year");\n  return 0;\n}\nFlowchart: Start → Input y → Decision (y%400==0 || (y%4==0 && y%100!=0)) → Yes: Print Leap / No: Print Not Leap → Stop.' },
          { label: '(c)', marks: 8, prompt: 'Differentiate between for, while, and do-while loop statements in C with suitable syntax and examples.', answer: 'for(init; cond; inc) — best when iteration count is known (entry-controlled). while(cond) — entry-controlled for condition-driven loops (0+ runs). do { ... } while(cond); — exit-controlled loop guaranteed to run at least once (ideal for menus).' },
          { label: '(d)', marks: 8, prompt: 'Write a C program to create a menu-driven calculator using the switch-case statement.', answer: 'Read op (+,-,*,/) and floats a, b:\nswitch(op) {\n  case \'+\': printf("%.2f", a+b); break;\n  case \'-\': printf("%.2f", a-b); break;\n  case \'*\': printf("%.2f", a*b); break;\n  case \'/\': if(b!=0) printf("%.2f", a/b); else printf("Div by 0"); break;\n  default: printf("Invalid");\n}' },
        ],
      },
      {
        unitTitle: 'Unit III: Arrays, Pointers & Strings',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Define one-dimensional and two-dimensional arrays with suitable examples.', answer: '1D Array stores fixed-size homogeneous elements in contiguous memory using one index: `int marks[5] = {80, 85, 90, 75, 88};`. 2D Array represents a table/matrix with row and column indices: `int mat[2][3] = {{1,2,3},{4,5,6}};`.' },
          { label: '(b)', marks: 8, prompt: 'Write a C program to search for an element in a one-dimensional array using linear search.', answer: 'Loop i from 0 to n-1: if (arr[i] == key) { printf("Found at index %d", i); found = 1; break; } if (!found) printf("Not found");' },
          { label: '(c)', marks: 8, prompt: 'Write a C program to implement matrix multiplication of two m × n matrices.', answer: 'Check compatibility (cols of A == rows of B). Triple loop:\nfor(i=0;i<r1;i++) for(j=0;j<c2;j++) { c[i][j]=0; for(k=0;k<c1;k++) c[i][j]+=a[i][k]*b[k][j]; }' },
          { label: '(d)', marks: 8, prompt: 'What are library functions? Explain any five string-related library functions in <string.h> with examples.', answer: 'Library functions are pre-compiled reusable functions in C standard headers. In `<string.h>`: (1) `strlen(s)` returns length; (2) `strcpy(dest, src)` copies string; (3) `strcat(s1, s2)` concatenates; (4) `strcmp(s1, s2)` compares lexicographically (0 if equal); (5) `strrev` / `strchr(s, ch)` finds first occurrence of character.' },
        ],
      },
      {
        unitTitle: 'Unit IV: Functions',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Explain function prototyping with an example.', answer: 'A function prototype declares a function’s return type, name, and parameter types before main() so the compiler validates calls before seeing the full definition. Example: `int add(int a, int b);`.' },
          { label: '(b)', marks: 8, prompt: 'Write down the differences between Call by Value and Call by Reference with a C program to swap two integers using both methods.', answer: 'Call by Value passes copies (original arguments stay unchanged). Call by Reference passes addresses via pointers (`int *x, int *y`), modifying original variables (`swapRef(&a, &b)` swaps a and b via `*x` and `*y`).' },
          { label: '(c)', marks: 8, prompt: 'Define recursion. Write a C program to find the factorial of a given number using recursion.', answer: 'Recursion is when a function calls itself until reaching a base condition.\n`long fact(int n) { if (n <= 1) return 1; return n * fact(n - 1); }`' },
          { label: '(d)', marks: 8, prompt: 'What are storage classes in C? Explain the scope and lifetime of auto, extern, static, and register.', answer: 'auto: local block scope, stack RAM, garbage initial value, lifetime = block. extern: global program scope across files, data segment, default 0, lifetime = entire program. static: local/file scope, retains value across calls, default 0, lifetime = program. register: local block scope, CPU register hint for speed, garbage default, no `&` allowed.' },
        ],
      },
      {
        unitTitle: 'Unit V: Structures & Unions',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Write the differences between Structure and Union in C.', answer: 'Structure allocates separate memory for EVERY member (size >= sum of members); all members can hold values simultaneously. Union shares ONE common memory block sized to its largest member; only one member holds a valid value at a time.' },
          { label: '(b)', marks: 8, prompt: 'Define a structure Employee with fields Emp_ID, Name, Dept, and Salary. Write a C program to read and display the details of 10 employees.', answer: '`struct Employee { int Emp_ID; char Name[40], Dept[30]; float Salary; } e[10];` Loop `i=0..9` using `scanf` and `printf` to read and print all 10 records.' },
          { label: '(c)', marks: 8, prompt: 'Write a C program to create a text file, write data into it, and close the file properly.', answer: '`FILE *fp = fopen("data.txt", "w"); if(fp == NULL) return 1; fprintf(fp, "Hello CSVTU\\n"); fclose(fp);`' },
          { label: '(d)', marks: 8, prompt: 'Write a C program to create a singly linked list and access its nodes using a self-referential structure.', answer: '`struct Node { int data; struct Node *next; };` Allocate nodes via `malloc(sizeof(struct Node))`, link `head->next = second`, and traverse `while(ptr != NULL) { printf("%d ", ptr->data); ptr = ptr->next; }`.' },
        ],
      },
    ],
  },
  {
    paperNumber: 2,
    focusSubtitle: 'Core Logic & Memory Focus',
    units: [
      {
        unitTitle: 'Unit I: Problem Solving',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Differentiate between a linker and a loader in the C build process.', answer: 'Linker resolves external symbols and merges object modules + standard libraries into an executable file. Loader loads that executable from disk into main RAM, allocates memory segments, and hands execution to main().' },
          { label: '(b)', marks: 8, prompt: 'Explain the basic model of computation and the stages of testing and debugging a program.', answer: 'Model: Input → CPU Processing (ALU + Control + Memory) → Output. Stages: Unit Testing, Integration Testing, System Testing, Boundary-Case Testing; Debugging via dry-runs, printf tracing, and debugger breakpoints.' },
          { label: '(c)', marks: 8, prompt: 'Discuss the various built-in data types in C along with their typical memory sizes and format specifiers.', answer: 'char (1B, %c), int (4B, %d), short (2B, %hd), long (4/8B, %ld), unsigned int (4B, %u), float (4B, %f), double (8B, %lf), long double (12/16B, %Lf).' },
          { label: '(d)', marks: 8, prompt: 'Write short notes on: (i) Variables and Constants, (ii) Arithmetic and Logical Operators.', answer: '(i) Variables are named mutable memory locations (`int x = 5;`); Constants hold fixed values (`const float PI = 3.14;` or `#define MAX 100`). (ii) Arithmetic (`+,-,*,/,%`) perform math; Logical (`&&, ||, !`) combine boolean conditions returning 1 or 0.' },
        ],
      },
      {
        unitTitle: 'Unit II: Decision, Control & Looping',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Explain the dangling-else problem and short-circuit evaluation in C.', answer: 'Dangling-else: In nested `if` without braces, `else` binds to the nearest unmatched `if`. Short-circuit: In `A && B`, if A is false B is not evaluated; in `A || B`, if A is true B is skipped.' },
          { label: '(b)', marks: 8, prompt: 'Write a C program to check whether a given integer is an Armstrong number or not.', answer: 'Extract digits of n (`d = temp % 10`), accumulate `sum += pow(d, digits)` (e.g., 153 = 1³+5³+3³), and check `sum == n`.' },
          { label: '(c)', marks: 8, prompt: 'Explain nested loops and infinite loops in C with suitable programming examples.', answer: 'Nested loops place one loop inside another (e.g., printing 2D matrices/patterns). Infinite loops never terminate naturally (`while(1) { ... }` or `for(;;)`), used in embedded/menu servers until `break`.' },
          { label: '(d)', marks: 8, prompt: 'Write a C program to find the GCD and LCM of two positive integers using loops.', answer: 'Euclidean loop: `int x=a, y=b; while(y != 0) { int r = x % y; x = y; y = r; } gcd = x; lcm = (a * b) / gcd;`' },
        ],
      },
      {
        unitTitle: 'Unit III: Arrays, Pointers & Strings',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What is pointer arithmetic? Explain with an example using an integer array.', answer: 'Incrementing a pointer (`p++`) advances the memory address by `sizeof(*p)` bytes (e.g., +4 bytes for `int*`), moving directly to the next array element `arr[i+1]`.' },
          { label: '(b)', marks: 8, prompt: 'Write a C program to sort an array using bubble sort and then perform binary search on it.', answer: 'Bubble sort nested loops swap adjacent out-of-order elements; Binary search checks `mid = (low + high)/2`, narrowing left/right halves in O(log n) time.' },
          { label: '(c)', marks: 8, prompt: 'Write a C program to find the transpose of a given 2D matrix.', answer: 'Read r × c matrix `a[i][j]`, assign `t[j][i] = a[i][j]`, and print the c × r transposed matrix.' },
          { label: '(d)', marks: 8, prompt: 'Explain dynamic memory allocation in C using malloc(), calloc(), and free() with examples.', answer: '`malloc(n * sizeof(int))` allocates n uninitialized ints on heap; `calloc(n, sizeof(int))` allocates and zero-initializes; `free(ptr)` releases heap memory preventing leaks.' },
        ],
      },
      {
        unitTitle: 'Unit IV: Functions',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What happens when an array is passed as an argument to a function in C? Explain briefly.', answer: 'The array decays into a pointer to its first element (`&arr[0]`), so the function accesses original array memory directly (modifications inside the function affect the caller’s array).' },
          { label: '(b)', marks: 8, prompt: 'Write a C program to generate the Fibonacci series up to n terms using recursion and trace it for n = 5.', answer: '`int fib(int n) { if(n<=1) return n; return fib(n-1)+fib(n-2); }` Trace for n=5 (indices 0..4): 0, 1, 1, 2, 3.' },
          { label: '(c)', marks: 8, prompt: 'Differentiate between local static and global static variables with examples.', answer: 'Local static (`static int c = 0;` inside a function) has block scope and persists across calls. Global static (`static int g = 10;` outside main) has file scope—accessible across functions in that `.c` file only, hidden from other files.' },
          { label: '(d)', marks: 8, prompt: 'Explain the top-down design approach in structured programming and its advantages.', answer: 'Top-down design breaks a complex system into smaller sub-modules/functions stepwise. Advantages: clarity, parallel development, easier debugging, code reuse, and maintainability.' },
        ],
      },
      {
        unitTitle: 'Unit V: Structures & Unions',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Explain the use of typedef and enum in C with examples.', answer: '`typedef` creates type aliases (`typedef struct Student Stu;`). `enum` defines named integer constants (`enum Day { MON, TUE, WED };`).' },
          { label: '(b)', marks: 8, prompt: 'Explain pointers to structures and the use of the arrow operator (->) with a C program.', answer: 'When `struct Student *ptr = &s1;`, members are accessed cleanly via `ptr->roll` (equivalent to `(*ptr).roll`).' },
          { label: '(c)', marks: 8, prompt: 'Explain the different file opening modes in C (r, w, a, rb, wb) and differentiate between text and binary files.', answer: 'r: read existing; w: write/truncate; a: append; rb/wb: read/write binary. Text files store human-readable ASCII characters with newline translation; binary files store raw memory bytes compactly without conversion.' },
          { label: '(d)', marks: 8, prompt: 'Explain bitwise operators in C (&, |, ^, ~, <<, >>) with a suitable example.', answer: 'For a=5 (0101), b=3 (0011): a&b=1, a|b=7, a^b=6, ~a=-(a+1), a<<1=10 (×2), a>>1=2 (÷2).' },
        ],
      },
    ],
  },
  {
    paperNumber: 3,
    focusSubtitle: 'Algorithmic & Problem-Solving Focus',
    units: [
      {
        unitTitle: 'Unit I: Problem Solving',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What is the role of the preprocessor and the #include directive in C?', answer: 'The C preprocessor runs before compilation to expand macros (`#define`), handle conditional compilation (`#ifdef`), and `#include` inserts header file declarations (like `<stdio.h>`) directly into source code.' },
          { label: '(b)', marks: 8, prompt: 'Discuss the importance of program documentation and coding standards in software development.', answer: 'Consistent indentation, meaningful variable names, and concise comments make code readable, simplify team collaboration, speed up onboarding, and lower long-term maintenance bugs.' },
          { label: '(c)', marks: 8, prompt: 'Explain implicit type conversion (type promotion) and explicit type casting in C with examples.', answer: 'Implicit promotion automatically widens smaller types (e.g., `int + float` promotes `int` to `float`). Explicit casting forces conversion via `(type)expr`, e.g., `float avg = (float)sum / n;` preventing integer division truncation.' },
          { label: '(d)', marks: 8, prompt: 'Define an algorithm and a flowchart. Draw a flowchart to compute the factorial of a positive integer n.', answer: 'Read n; initialize fact = 1, i = 1; loop while i <= n: fact = fact * i, i = i + 1; output fact; stop.' },
        ],
      },
      {
        unitTitle: 'Unit II: Decision, Control & Looping',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Differentiate between the break and continue statements with examples.', answer: '`break` exits the enclosing loop or switch immediately. `continue` skips the rest of the current loop iteration and jumps to the next iteration check.' },
          { label: '(b)', marks: 8, prompt: 'Write a C program to check whether a given number is a palindrome or not.', answer: 'Reverse `n` into `rev = rev*10 + temp%10; temp /= 10;` and check `if (rev == n) printf("Palindrome");`.' },
          { label: '(c)', marks: 8, prompt: 'Write a C program using nested for loops to print a right-angled number pyramid of n rows.', answer: '`for(i=1; i<=n; i++) { for(j=1; j<=i; j++) printf("%d ", j); printf("\\n"); }`' },
          { label: '(d)', marks: 8, prompt: 'Explain the conditional (ternary) operator (?:) and write a program to find the smallest of three numbers using it.', answer: 'Syntax `cond ? expr1 : expr2`. Smallest of a,b,c: `int min = (a < b) ? ((a < c) ? a : c) : ((b < c) ? b : c);`' },
        ],
      },
      {
        unitTitle: 'Unit III: Arrays, Pointers & Strings',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Differentiate between sizeof(ptr) and sizeof(arr) for an integer array arr.', answer: 'For `int arr[10]; int *ptr = arr;`, `sizeof(arr)` returns total array bytes (`10 * 4 = 40`), whereas `sizeof(ptr)` returns pointer variable size (`4` or `8` bytes depending on 32/64-bit OS).' },
          { label: '(b)', marks: 8, prompt: 'Write a C program to insert and delete an element at a specified position in a 1D array.', answer: 'Insertion: shift elements right from `n-1` down to `pos`, place `arr[pos]=val`, `n++`. Deletion: shift elements left from `pos` to `n-2`, `n--`.' },
          { label: '(c)', marks: 8, prompt: 'Write a C program to reverse a string without using any library function.', answer: 'Find length `len` via `while(s[len] != \'\\0\') len++;`, then swap `s[i]` with `s[len-1-i]` for `i = 0 .. len/2 - 1`.' },
          { label: '(d)', marks: 8, prompt: 'Explain realloc() in dynamic memory allocation and how to safely handle allocation failure.', answer: '`realloc(ptr, new_size)` resizes an existing heap block. Safe pattern: store into `int *tmp = realloc(ptr, new_size); if (tmp != NULL) ptr = tmp;` so original pointer isn’t leaked on NULL failure.' },
        ],
      },
      {
        unitTitle: 'Unit IV: Functions',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Explain the difference between function declaration, definition, and function call.', answer: 'Declaration (prototype) specifies signature (`int sq(int);`). Definition provides actual body (`int sq(int x) { return x*x; }`). Call invokes execution (`res = sq(5);`).' },
          { label: '(b)', marks: 8, prompt: 'Write a C program demonstrating how to pass a 2D array to a function to compute the sum of all elements.', answer: '`int sum2D(int a[][10], int r, int c)` loops `i=0..r-1, j=0..c-1` accumulating `total += a[i][j]` and returns `total`.' },
          { label: '(c)', marks: 8, prompt: 'Explain recursion and write a C program to solve the Tower of Hanoi problem for n disks.', answer: '`void toh(int n, char from, char to, char aux) { if(n==0) return; toh(n-1, from, aux, to); printf("Move %d from %c to %c\\n", n, from, to); toh(n-1, aux, to, from); }`' },
          { label: '(d)', marks: 8, prompt: 'Explain the extern storage class and how linkage works across multiple source files.', answer: 'Define `int globalCount = 10;` in `file1.c`, and declare `extern int globalCount;` in `file2.c`. Linker resolves `file2.c` references to the single definition in `file1.c`.' },
        ],
      },
      {
        unitTitle: 'Unit V: Structures & Unions',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Explain how memory is allocated to a union compared to a structure with an example.', answer: 'For `int i; float f; char str[20];`, a `struct` takes ≥ 28 bytes (sum of all fields); a `union` takes only 20 bytes (largest member size) shared across all members.' },
          { label: '(b)', marks: 8, prompt: 'Write a C program to store records of n students (Roll No, Name, Marks) and sort them in descending order of marks.', answer: 'Declare `struct Student s[50]`, read `n` records, bubble-sort swapping `struct Student` variables when `s[j].marks < s[j+1].marks`, and display sorted table.' },
          { label: '(c)', marks: 8, prompt: 'Differentiate between fprintf()/fscanf() and fread()/fwrite() in C file handling.', answer: '`fprintf/fscanf` perform formatted ASCII text I/O (human-readable, slower). `fread/fwrite` read/write raw binary blocks directly from memory (`sizeof(struct)`), faster and exact for binary records.' },
          { label: '(d)', marks: 8, prompt: 'Write a C program using bitwise operators to check whether a given integer is even or odd.', answer: '`if (n & 1) printf("Odd"); else printf("Even");` (checks Least Significant Bit directly in O(1)).' },
        ],
      },
    ],
  },
  {
    paperNumber: 4,
    focusSubtitle: 'Debugging & Systems Focus',
    units: [
      {
        unitTitle: 'Unit I: Problem Solving',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Differentiate between an interpreter and a compiler.', answer: 'Compiler translates the entire program into machine code before execution (fast runtime, e.g., C). Interpreter translates and executes line-by-line (easier debugging, slower runtime, e.g., Python).' },
          { label: '(b)', marks: 8, prompt: 'Explain syntax errors, logical errors, and runtime errors with suitable C examples.', answer: 'Syntax error: missing semicolon `int x = 5` (caught at compile time). Logical error: `avg = a + b / 2` instead of `(a + b) / 2` (runs, wrong output). Runtime error: division by zero `x / 0` or null-pointer dereference (crashes during run).' },
          { label: '(c)', marks: 8, prompt: 'What are keywords, identifiers, and const qualifiers in C? State the rules for naming identifiers.', answer: 'Keywords (32 reserved words like `int, if, return`). Identifiers are user names for variables/functions (must start with letter/underscore, only alphanumeric + `_`, case-sensitive, no keywords). `const` marks a variable read-only after initialization.' },
          { label: '(d)', marks: 8, prompt: 'Write an algorithm and draw a flowchart to swap two numbers without using a third variable.', answer: 'Read a, b; a = a + b; b = a - b; a = a - b; Print a, b; Stop.' },
        ],
      },
      {
        unitTitle: 'Unit II: Decision, Control & Looping',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What is fall-through in a switch-case statement? How is it prevented?', answer: 'When a matched `case` lacks a `break;` statement, execution falls through into subsequent cases automatically. Prevented by placing `break;` at the end of every case block.' },
          { label: '(b)', marks: 8, prompt: 'Write a C program to find all real and imaginary roots of a quadratic equation ax² + bx + c = 0.', answer: 'Compute `d = b*b - 4*a*c`. If `d > 0`: real distinct `(-b ± sqrt(d))/(2a)`; `d == 0`: equal `-b/(2a)`; `d < 0`: complex `-b/(2a) ± i*sqrt(-d)/(2a)`.' },
          { label: '(c)', marks: 8, prompt: 'Write a C program to print all prime factors of a given positive integer.', answer: 'While `n % 2 == 0` print 2 and `n /= 2`; then loop odd `i = 3` to `sqrt(n)` step 2 dividing out `i`; if remaining `n > 2` print `n`.' },
          { label: '(d)', marks: 8, prompt: 'Discuss the principles of structured programming and why modular control flow improves maintainability.', answer: 'Uses three constructs—Sequence, Selection, Iteration—avoiding spaghetti `goto` jumps. Modularity isolates bugs to single functions, enables unit testing, and clarifies control flow.' },
        ],
      },
      {
        unitTitle: 'Unit III: Arrays, Pointers & Strings',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Define a NULL pointer and a void pointer. State one use case of each.', answer: 'NULL pointer (`int *p = NULL;`) points to nothing—used to check failed `malloc()` or end of linked list. `void *` is a generic pointer holding any address—returned by `malloc()` before typecasting.' },
          { label: '(b)', marks: 8, prompt: 'Write a C program to find the largest element in a one-dimensional array using pointers.', answer: '`int max = *p; for(i=1; i<n; i++) if(*(p+i) > max) max = *(p+i);`' },
          { label: '(c)', marks: 8, prompt: 'Explain the working of strcmp(), strcat(), and strcpy() with small code snippets.', answer: '`strcpy(a, "Hi");` copies `"Hi"` to `a`; `strcat(a, "!");` appends `"!"` making `"Hi!"`; `strcmp(a, "Hi!")` returns `0` for exact match.' },
          { label: '(d)', marks: 8, prompt: 'Explain double pointers (**p) in C with a suitable memory diagram and example program.', answer: 'A double pointer stores the address of another pointer: `int x = 10, *p = &x, **pp = &p;` (`**pp` dereferences twice to access `10`). Used to modify caller pointers or allocate 2D dynamic arrays.' },
        ],
      },
      {
        unitTitle: 'Unit IV: Functions',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Explain block scope and file scope in C.', answer: 'Block scope: variables declared inside `{ ... }` are visible only within that block. File scope: variables declared outside all functions are accessible from declaration point to end of that `.c` file.' },
          { label: '(b)', marks: 8, prompt: 'What are function pointers? Write a C program to call an arithmetic function via a function pointer.', answer: '`int add(int a, int b){return a+b;} int (*fp)(int,int) = add; printf("%d", fp(4,5));`' },
          { label: '(c)', marks: 8, prompt: 'Differentiate between tail recursion and non-tail recursion with examples.', answer: 'Tail recursion: recursive call is the very last operation (`return fact_tail(n-1, n*acc);`), optimizable into a loop by compilers. Non-tail: extra work remains after return (`return n * fact(n-1);`).' },
          { label: '(d)', marks: 8, prompt: 'Explain the register storage class and state why the address-of operator (&) cannot be used on a register variable.', answer: '`register int i;` requests storing `i` in a fast CPU register rather than RAM. Since CPU registers do not have RAM memory addresses, `&i` is illegal in C.' },
        ],
      },
      {
        unitTitle: 'Unit V: Structures & Unions',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What is structure padding? Why do compilers insert padding bytes?', answer: 'Compilers insert unused alignment bytes between structure members so multi-byte fields (`int`, `double`) sit on natural CPU word boundaries for fast single-cycle memory fetches.' },
          { label: '(b)', marks: 8, prompt: 'Explain nested structures in C with a suitable programming example.', answer: 'A struct containing another struct as a member: `struct Date { int d,m,y; }; struct Emp { char name[20]; struct Date dob; };` accessed via `e.dob.y`.' },
          { label: '(c)', marks: 8, prompt: 'Write a C program to copy the contents of one text file to another file.', answer: 'Open source `"r"` and dest `"w"`, loop `while ((ch = fgetc(src)) != EOF) fputc(ch, dst);`, close both files.' },
          { label: '(d)', marks: 8, prompt: 'Explain bit-fields inside structures and give a practical example where they save memory.', answer: 'Bit-fields specify exact bit widths (`struct Flags { unsigned int isReady : 1; unsigned int mode : 3; };`), packing multiple flags into 1–4 bytes in embedded hardware registers/network headers.' },
        ],
      },
    ],
  },
  {
    paperNumber: 5,
    focusSubtitle: 'Full Mock Examination',
    units: [
      {
        unitTitle: 'Unit I: Problem Solving',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Trace the output of swapping a = 5, b = 10 using a = a + b; b = a - b; a = a - b;.', answer: '1. `a = 5 + 10 = 15`; 2. `b = 15 - 10 = 5`; 3. `a = 15 - 5 = 10`. Final swapped output: `a = 10, b = 5`.' },
          { label: '(b)', marks: 8, prompt: 'Explain the complete C program development lifecycle from editing to execution.', answer: '1. Editing (`.c` source) → 2. Preprocessing (expand `#include/#define`) → 3. Compilation (to assembly/object `.o`) → 4. Linking (resolve libraries into `.exe`) → 5. Loading into RAM → 6. Execution & Testing.' },
          { label: '(c)', marks: 8, prompt: 'List and explain the relational, assignment, and increment/decrement operators in C with examples.', answer: 'Relational (`<, <=, >, >=, ==, !=`), Assignment (`=, +=, -=, *=, /=`), Pre/Post Increment-Decrement (`++x` increments then uses; `x++` uses then increments).' },
          { label: '(d)', marks: 8, prompt: 'Define dry-running. Dry-run an algorithm that computes the sum of digits of a 4-digit number.', answer: 'Dry-running manually traces variable states step-by-step on paper. For `n = 1234`: Iter 1 (`d=4, sum=4, n=123`) → Iter 2 (`d=3, sum=7, n=12`) → Iter 3 (`d=2, sum=9, n=1`) → Iter 4 (`d=1, sum=10, n=0`) → Output `10`.' },
        ],
      },
      {
        unitTitle: 'Unit II: Decision, Control & Looping',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What is an off-by-one error in loops? Give an example.', answer: 'Iterating one time too many or too few due to boundary confusion (`<=` vs `<`). Example: `for(i=0; i<=n; i++)` on an array of size `n` reads out-of-bounds `arr[n]`.' },
          { label: '(b)', marks: 8, prompt: 'Write a C program to find the sum of the main diagonal elements of a square matrix.', answer: '`for(i=0; i<n; i++) sum += a[i][i];` (single O(n) loop over main diagonal `i == j`).' },
          { label: '(c)', marks: 8, prompt: 'Explain why the goto statement is discouraged in structured programming.', answer: 'Unconditional `goto` jumps create tangled "spaghetti code", bypass initialization, break single-entry/single-exit modularity, and make debugging/verification difficult.' },
          { label: '(d)', marks: 8, prompt: 'Write a menu-driven C program to calculate electricity bill slabs using if-else-if ladder.', answer: 'Read units `u`: `if(u<=100) bill=u*3; else if(u<=200) bill=100*3+(u-100)*5; else bill=100*3+100*5+(u-200)*8;`' },
        ],
      },
      {
        unitTitle: 'Unit III: Arrays, Pointers & Strings',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Differentiate between row-major and column-major order of storing 2D arrays.', answer: 'Row-major (used in C) stores elements row-by-row contiguously (`Address = Base + (i*Cols + j)*size`). Column-major (Fortran/MATLAB) stores column-by-column (`Base + (j*Rows + i)*size`).' },
          { label: '(b)', marks: 8, prompt: 'Write a C program to find the second largest element in a 1D array without sorting it.', answer: 'Track `first` and `second` initialized to `INT_MIN`: if `arr[i] > first`, set `second = first; first = arr[i];` else if `arr[i] > second && arr[i] != first`, set `second = arr[i];`.' },
          { label: '(c)', marks: 8, prompt: 'Write a C program to count the number of vowels, consonants, digits, and spaces in a given string.', answer: 'Loop each `ch` until `\\0`: check `ch==\' \'` for spaces, `isdigit(ch)` for digits, vowel set `aeiouAEIOU` for vowels, and `isalpha(ch)` else for consonants.' },
          { label: '(d)', marks: 8, prompt: 'What is a memory leak in C? Explain how to prevent memory leaks when using dynamic memory allocation.', answer: 'Memory leak occurs when heap memory allocated via `malloc/calloc` loses all pointers without calling `free()`. Prevent by pairing every allocation with `free(ptr)` and setting `ptr = NULL;` afterward.' },
        ],
      },
      {
        unitTitle: 'Unit IV: Functions',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What is a stack frame (activation record) during a function call?', answer: 'A stack frame is a block pushed onto the call stack per function invocation storing local variables, passed parameters, saved CPU registers, and the return address.' },
          { label: '(b)', marks: 8, prompt: 'Write a C program to swap two pointers using a pointer-to-pointer parameter.', answer: '`void swapPtr(int **p1, int **p2) { int *t = *p1; *p1 = *p2; *p2 = t; }` called via `swapPtr(&ptrA, &ptrB);`.' },
          { label: '(c)', marks: 8, prompt: 'Write a C program to compute the GCD of two numbers using Euclidean recursion.', answer: '`int gcd(int a, int b) { return (b == 0) ? a : gcd(b, a % b); }`' },
          { label: '(d)', marks: 8, prompt: 'Summarize all four C storage classes in a comparison table covering storage location, default value, scope, and lifetime.', answer: 'auto (RAM stack, garbage, block, block); register (CPU register, garbage, block, block); static (Data/BSS, 0, block/file, program); extern (Data/BSS, 0, global multi-file, program).' },
        ],
      },
      {
        unitTitle: 'Unit V: Structures & Unions',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What is a tagged union? Give a short syntax example.', answer: 'A `struct` pairing an `enum` tag with a `union` so the program tracks which union member is currently active: `struct Val { enum {INT, FLT} tag; union { int i; float f; } data; };`.' },
          { label: '(b)', marks: 8, prompt: 'Write a C program demonstrating an array of pointers to structures.', answer: '`struct Book *lib[5];` dynamically allocate each `lib[i] = malloc(sizeof(struct Book));`, read fields using `lib[i]->title`, and free each at end.' },
          { label: '(c)', marks: 8, prompt: 'Explain random file access in C using fseek(), ftell(), and rewind().', answer: '`fseek(fp, offset, origin)` moves file cursor (`SEEK_SET`, `SEEK_CUR`, `SEEK_END`); `ftell(fp)` returns current byte position; `rewind(fp)` resets cursor to byte `0`.' },
          { label: '(d)', marks: 8, prompt: 'Write a C program to swap two integers using the bitwise XOR operator.', answer: '`a = a ^ b; b = a ^ b; a = a ^ b;` (swaps without temporary variable or arithmetic overflow).' },
        ],
      },
    ],
  },
];

export const BTECH_CPL_PAPERS: SamplePaper[] = CPL_SPECS.map((spec) =>
  buildCsvtuPaper({
    idPrefix: 'csvtu-cpl',
    subjectId: 'btech-cpl',
    subjectTitle: 'CPL (Concept of Programming Language)',
    code: '3000B04AT022',
    maxMarks: 100,
    minPassMarks: 35,
    patternType: '4_8_8',
    spec,
  })
);
