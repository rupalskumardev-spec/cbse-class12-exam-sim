import type { SamplePaper } from '../types/exam';
import {
  AR_OPTIONS,
  PAPER_META_THEMES,
  buildQuestion,
  pickFromPool,
} from './paperBuilder';
import type { PoolQuestion } from './paperBuilder';

const CS_1M_POOL: PoolQuestion[] = [
  {
    chapter: 'Python Revision Tour',
    pyqTag: 'CBSE 2024, 2023, 2021 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Which of the following is an INVALID identifier in Python?',
      options: ['2nd_rank', '_total_marks', 'Student_1', 'class_XII'],
      correctOptionIndex: 0,
      solution: 'Identifiers in Python cannot start with a digit. Hence 2nd_rank is invalid.',
      markingPoints: ['1 mark for 2nd_rank.'],
    },
  },
  {
    chapter: 'Python Revision Tour',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Evaluate the Python expression: 16 // 3 + 2 ** 3 % 5',
      options: ['8', '7', '9', '10'],
      correctOptionIndex: 0,
      solution: 'Order of precedence: ** first → 2**3 = 8. Then // and % left-to-right: 16 // 3 = 5; 8 % 5 = 3. Finally 5 + 3 = 8.',
      markingPoints: ['1 mark for 8.'],
    },
  },
  {
    chapter: 'Python Revision Tour',
    pyqTag: 'CBSE 2024, 2023 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'What will be the output of the following Python statement?',
      codeSnippet: `s = "CBSE_BOARD_2025"\nprint(s[-4:-1])`,
      options: ['"202"', '"2025"', '"_202"', '"520"'],
      correctOptionIndex: 0,
      solution: 'Negative indexing from the end: s[-4] is "2", s[-3] is "0", s[-2] is "2". Stop index -1 is excluded, giving "202".',
      markingPoints: ['1 mark for "202".'],
    },
  },
  {
    chapter: 'Functions & Scope',
    pyqTag: 'CBSE 2024, 2022, 2020 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'If a Python function does not have an explicit return statement, what value does it return by default?',
      options: ['None', '0', 'False', 'Empty string ""'],
      correctOptionIndex: 0,
      solution: 'In Python, a void function without a return statement returns the special literal None.',
      markingPoints: ['1 mark for None.'],
    },
  },
  {
    chapter: 'Data Structures & Mutable Types',
    pyqTag: 'CBSE 2024, 2023 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Which of the following data types in Python is IMMUTABLE?',
      options: ['Tuple', 'List', 'Dictionary', 'Set'],
      correctOptionIndex: 0,
      solution: 'Tuples (along with int, float, str, bool) are immutable; lists, dictionaries, and sets are mutable.',
      markingPoints: ['1 mark for Tuple.'],
    },
  },
  {
    chapter: 'File Handling',
    pyqTag: 'CBSE 2024, 2023, 2021 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Which file mode opens a binary file for both reading and writing without truncating existing data (file must exist)?',
      options: ['"rb+"', '"wb+"', '"ab"', '"r+"'],
      correctOptionIndex: 0,
      solution: '"rb+" opens an existing binary file for both reading and writing. "wb+" overwrites/truncates existing data.',
      markingPoints: ['1 mark for "rb+".'],
    },
  },
  {
    chapter: 'File Handling',
    pyqTag: 'CBSE 2024, 2022 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Which method of the pickle module is used to write (serialise) a Python object into a binary file?',
      options: ['pickle.dump()', 'pickle.load()', 'pickle.write()', 'pickle.dumps()'],
      correctOptionIndex: 0,
      solution: 'pickle.dump(object, file_handle) writes a serialised object into a binary file; pickle.load() reads it back.',
      markingPoints: ['1 mark for pickle.dump().'],
    },
  },
  {
    chapter: 'File Handling',
    pyqTag: 'CBSE 2023, 2022 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Which method returns the current byte position of the file pointer in a file object `f`?',
      options: ['f.tell()', 'f.seek()', 'f.pos()', 'f.read()'],
      correctOptionIndex: 0,
      solution: 'f.tell() returns an integer indicating the current byte offset of the file pointer from the beginning of the file.',
      markingPoints: ['1 mark for f.tell().'],
    },
  },
  {
    chapter: 'Exception Handling',
    pyqTag: 'CBSE 2024, 2023 SQP (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'In Python exception handling, which block is ALWAYS executed regardless of whether an exception occurred or not?',
      options: ['finally', 'except', 'else', 'try'],
      correctOptionIndex: 0,
      solution: 'The `finally` block executes unconditionally after try/except/else, commonly used to close files or DB connections.',
      markingPoints: ['1 mark for finally.'],
    },
  },
  {
    chapter: 'Data Structures - Stack',
    pyqTag: 'CBSE 2024, 2022, 2020 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Stack follows which principle of data insertion and deletion?',
      options: ['LIFO (Last In First Out)', 'FIFO (First In First Out)', 'LILO', 'Random Access'],
      correctOptionIndex: 0,
      solution: 'A Stack inserts (PUSH) and deletes (POP) elements from the same end (TOP), following LIFO.',
      markingPoints: ['1 mark for LIFO.'],
    },
  },
  {
    chapter: 'Database Management & SQL',
    pyqTag: 'CBSE 2024, 2023, 2019 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Which SQL clause is used to filter groups created by the GROUP BY clause?',
      options: ['HAVING', 'WHERE', 'ORDER BY', 'DISTINCT'],
      correctOptionIndex: 0,
      solution: 'WHERE filters individual rows before grouping, while HAVING filters grouped records after GROUP BY.',
      markingPoints: ['1 mark for HAVING.'],
    },
  },
  {
    chapter: 'Database Management & SQL',
    pyqTag: 'CBSE 2024, 2022, 2018 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'A table `STUDENT` has 6 columns and 15 rows. A table `COURSE` has 4 columns and 5 rows. What will be the Degree and Cardinality of their Cartesian Product (`STUDENT CROSS JOIN COURSE`)?',
      options: [
        'Degree = 10, Cardinality = 75',
        'Degree = 24, Cardinality = 20',
        'Degree = 10, Cardinality = 20',
        'Degree = 75, Cardinality = 10',
      ],
      correctOptionIndex: 0,
      solution: 'In Cartesian Product, Degree (columns) = 6 + 4 = 10; Cardinality (rows) = 15 × 5 = 75.',
      markingPoints: ['1 mark for Degree = 10, Cardinality = 75.'],
    },
  },
  {
    chapter: 'Database Management & SQL',
    pyqTag: 'CBSE 2023, 2020 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Which SQL aggregate function counts ALL rows in a table including rows containing NULL values?',
      options: ['COUNT(*)', 'COUNT(column_name)', 'SUM(*)', 'TOTAL(*)'],
      correctOptionIndex: 0,
      solution: 'COUNT(*) counts every tuple including NULLs, whereas COUNT(col) ignores NULL values in that column.',
      markingPoints: ['1 mark for COUNT(*).'],
    },
  },
  {
    chapter: 'Database Management & SQL',
    pyqTag: 'CBSE 2024, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Which SQL command belongs to DDL (Data Definition Language)?',
      options: ['ALTER TABLE', 'UPDATE', 'DELETE', 'SELECT'],
      correctOptionIndex: 0,
      solution: 'CREATE, ALTER, and DROP are DDL commands; SELECT, INSERT, UPDATE, DELETE are DML commands.',
      markingPoints: ['1 mark for ALTER TABLE.'],
    },
  },
  {
    chapter: 'Computer Networks',
    pyqTag: 'CBSE 2024, 2023, 2019 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Which network device regenerates a weakened signal over a long cable segment so it can travel further without distortion?',
      options: ['Repeater', 'Router', 'Modem', 'Gateway'],
      correctOptionIndex: 0,
      solution: 'A Repeater amplifies/regenerates attenuated signals (typically needed when cable length exceeds ~70–100m for Ethernet).',
      markingPoints: ['1 mark for Repeater.'],
    },
  },
  {
    chapter: 'Computer Networks',
    pyqTag: 'CBSE 2024, 2022 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Which protocol is specifically used for transferring files securely or reliably between a client and server on a network?',
      options: ['FTP', 'SMTP', 'VoIP', 'POP3'],
      correctOptionIndex: 0,
      solution: 'FTP (File Transfer Protocol) transfers files; SMTP sends emails; POP3/IMAP retrieves emails.',
      markingPoints: ['1 mark for FTP.'],
    },
  },
  {
    chapter: 'Computer Networks',
    pyqTag: 'CBSE 2023, 2020 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Which transmission medium provides the highest bandwidth and is immune to electromagnetic interference (EMI)?',
      options: ['Optical Fibre Cable', 'Twisted Pair (UTP)', 'Coaxial Cable', 'Radio Waves'],
      correctOptionIndex: 0,
      solution: 'Optical fibre transmits data as light pulses through glass/plastic core, giving highest speed and complete immunity to EMI.',
      markingPoints: ['1 mark for Optical Fibre Cable.'],
    },
  },
  {
    chapter: 'Python-SQL Connectivity',
    pyqTag: 'CBSE 2024, 2022 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'In `mysql.connector`, which cursor method fetches ALL remaining rows of a query result set as a list of tuples?',
      options: ['fetchall()', 'fetchone()', 'fetchmany()', 'commit()'],
      correctOptionIndex: 0,
      solution: 'cursor.fetchall() retrieves all rows as a list of tuples; fetchone() retrieves a single tuple.',
      markingPoints: ['1 mark for fetchall().'],
    },
  },
  {
    chapter: 'Python Dictionaries',
    pyqTag: 'CBSE 2024, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'What will be the output of the following code?',
      codeSnippet: `d = {'A': 10, 'B': 20}\nprint(d.get('C', 99))`,
      options: ['99', 'None', 'KeyError', '0'],
      correctOptionIndex: 0,
      solution: 'dict.get(key, default) returns the default value (99) instead of raising KeyError when the key is absent.',
      markingPoints: ['1 mark for 99.'],
    },
  },
  {
    chapter: 'File Handling',
    pyqTag: 'CBSE 2024, 2023 (Repeated 3x)',
    type: 'assertion',
    marks: 1,
    primary: {
      prompt:
        'Assertion (A): A CSV file opened with `newline=""` in Python prevents extra blank rows between records on Windows.\nReason (R): The `csv.writer` object adds `\\r\\n` by default, and Python text mode translates `\\n` to `\\r\\n` unless `newline=""` is passed.',
      options: AR_OPTIONS,
      correctOptionIndex: 0,
      solution:
        'Both (A) and (R) are true and (R) is the exact reason why CBSE recommends passing `newline=""` when opening CSV files for writing.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Database Management & SQL',
    pyqTag: 'CBSE 2024, 2022 (Repeated 3x)',
    type: 'assertion',
    marks: 1,
    primary: {
      prompt:
        'Assertion (A): A Primary Key cannot contain NULL or duplicate values.\nReason (R): Primary Key uniquely identifies every tuple in a relational table.',
      options: AR_OPTIONS,
      correctOptionIndex: 0,
      solution:
        'Both (A) and (R) are true and (R) correctly explains why Primary Key enforces Entity Integrity (NOT NULL + UNIQUE).',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Computer Networks',
    pyqTag: 'CBSE 2023, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'In packet switching vs circuit switching, which statement is TRUE?',
      options: [
        'Packet switching breaks data into packets routed independently without a dedicated physical path',
        'Packet switching reserves an exclusive physical path for the entire session',
        'Circuit switching is used by the modern Internet for web traffic',
        'Packet switching cannot share bandwidth across multiple users',
      ],
      correctOptionIndex: 0,
      solution: 'Packet switching divides messages into packets routed dynamically over shared links, maximising bandwidth efficiency.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
];

const CS_2M_POOL: PoolQuestion[] = [
  {
    chapter: 'Python Revision Tour',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 5x)',
    type: 'short',
    marks: 2,
    primary: {
      prompt: 'Rewrite the following Python code after removing all syntax and logical errors. Underline each correction made:',
      codeSnippet: `Value = 30\nfor val in range(0, Value)\n    if val % 4 == 0:\n        print(val * 4)\n    elseif val % 5 == 0:\n        print(val + 3)\n    else\n        print(val + 10)`,
      solution: `Corrected Code:\nValue = 30\nfor val in range(0, Value):     # Added colon (:)\n    if val % 4 == 0:\n        print(val * 4)\n    elif val % 5 == 0:          # elseif -> elif\n        print(val + 3)\n    else:                       # Added colon (:)\n        print(val + 10)`,
      markingPoints: ['½ mark for each of the 3 syntax corrections + ½ mark for clean structure (2 marks).'],
    },
  },
  {
    chapter: 'Functions & Scope',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 4x)',
    type: 'short',
    marks: 2,
    primary: {
      prompt: 'Find and write the output of the following Python code:',
      codeSnippet: `def Change(P, Q=30):\n    P = P + Q\n    Q = P - Q\n    print(P, "#", Q)\n    return P\n\nR = 150\nS = 100\nR = Change(R, S)\nprint(R, "#", S)\nS = Change(S)`,
      solution: `Line 1: 250 # 150\nLine 2: 250 # 100\nLine 3: 130 # 100`,
      markingPoints: ['½ mark for first line, ½ mark for second line, 1 mark for third line using default Q=30.'],
    },
  },
  {
    chapter: 'Python Random Module',
    pyqTag: 'CBSE 2024, 2022, 2018 (Repeated 5x)',
    type: 'short',
    marks: 2,
    primary: {
      prompt: 'What possible output(s) are expected to be displayed when the following code runs? Also find the minimum and maximum values that can be assigned to `Pick`:',
      codeSnippet: `import random\nPick = random.randint(0, 3)\nCity = ["DELHI", "MUMBAI", "CHENNAI", "KOLKATA"]\nfor I in City:\n    for J in range(1, Pick):\n        print(I, end=" ")\n    print()`,
      solution: `• Minimum value of Pick = 0, Maximum value of Pick = 3.\n• If Pick = 0 or 1: range(1, Pick) is empty → prints 4 blank lines.\n• If Pick = 2: prints each city once on separate lines.\n• If Pick = 3: prints each city twice separated by space on separate lines.`,
      markingPoints: ['1 mark for Min (0) & Max (3); 1 mark for valid expected outputs.'],
    },
  },
  {
    chapter: 'Database Management & SQL',
    pyqTag: 'CBSE 2024, 2021 (Repeated 4x)',
    type: 'short',
    marks: 2,
    primary: {
      prompt: 'Differentiate between `CHAR(n)` and `VARCHAR(n)` data types in SQL with an example.',
      solution: `• CHAR(n): Fixed-length character string. Always occupies n bytes/characters by padding trailing spaces (e.g., CHAR(10) storing "RAM" uses 10 spaces). Faster for fixed codes like PIN/Gender.\n• VARCHAR(n): Variable-length string. Occupies only actual characters stored + length byte (e.g., VARCHAR(10) storing "RAM" uses 3 chars). Saves storage space.`,
      markingPoints: ['1 mark for definition/storage difference + 1 mark for example.'],
    },
    orChoice: {
      prompt: 'Differentiate between `DELETE` and `DROP` commands in SQL.',
      solution: `• DELETE is a DML command used to remove specific or all rows from a table while keeping the table structure intact (can use WHERE, rollbackable).\n• DROP is a DDL command that removes the entire table structure along with all data and constraints permanently.`,
      markingPoints: ['1 mark each for 2 clear points of difference.'],
    },
  },
  {
    chapter: 'Computer Networks',
    pyqTag: 'CBSE 2024, 2023, 2019 (Repeated 4x)',
    type: 'short',
    marks: 2,
    primary: {
      prompt: 'Expand the following networking acronyms: (i) VoIP (ii) SMTP (iii) HTTP (iv) DNS',
      solution: `(i) VoIP: Voice over Internet Protocol\n(ii) SMTP: Simple Mail Transfer Protocol\n(iii) HTTP: HyperText Transfer Protocol\n(iv) DNS: Domain Name System`,
      markingPoints: ['½ mark for each correct expansion (4 × ½ = 2 marks).'],
    },
  },
  {
    chapter: 'Database Management & SQL',
    pyqTag: 'CBSE 2023, 2020 (Repeated 3x)',
    type: 'short',
    marks: 2,
    primary: {
      prompt: 'Differentiate between Candidate Key and Alternate Key in a relational database with an example.',
      solution: `• Candidate Key: Any attribute or minimal set of attributes capable of uniquely identifying each row in a table (e.g., in STUDENT(AdmNo, RollNo, AadharNo, Name), all three AdmNo, RollNo, AadharNo are Candidate Keys).\n• Alternate Key: Candidate keys other than the chosen Primary Key (if AdmNo is Primary Key, RollNo and AadharNo are Alternate Keys).`,
      markingPoints: ['1 mark for Candidate Key; 1 mark for Alternate Key with example.'],
    },
  },
  {
    chapter: 'Computer Networks',
    pyqTag: 'CBSE 2024, 2022 (Repeated 3x)',
    type: 'short',
    marks: 2,
    primary: {
      prompt: 'Differentiate between Hub and Switch in networking.',
      solution: `• Hub: Broadcasts incoming data packets to ALL connected ports, causing network congestion and collisions (works at Physical layer).\n• Switch: Intelligent device that learns MAC addresses and forwards packets ONLY to the intended destination port, reducing collisions (works at Data Link layer).`,
      markingPoints: ['1 mark for Hub; 1 mark for Switch.'],
    },
  },
  {
    chapter: 'Python Strings',
    pyqTag: 'CBSE 2024, 2021 (Repeated 3x)',
    type: 'short',
    marks: 2,
    primary: {
      prompt: 'Find the output of the following Python code:',
      codeSnippet: `def Display(str1):\n    m = ""\n    for i in range(len(str1)):\n        if str1[i].isupper():\n            m += str1[i].lower()\n        elif str1[i].islower():\n            m += str1[i].upper()\n        else:\n            m += "@"\n    print(m)\nDisplay("Exam2025")`,
      solution: `Output: eXAM@@@@`,
      markingPoints: ['1 mark for case swap (eXAM); 1 mark for digit replacement (@@@@).'],
    },
  },
];

const CS_3M_POOL: PoolQuestion[] = [
  {
    chapter: 'File Handling - Text Files',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 5x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt:
        'Write a Python function `countMy()` to read a text file `"NOTES.TXT"` and count and display the total number of words starting with a vowel (`A, E, I, O, U`, case-insensitive).',
      solution: `def countMy():\n    f = open("NOTES.TXT", "r")\n    data = f.read()\n    words = data.split()\n    count = 0\n    for w in words:\n        if w[0].lower() in "aeiou":\n            count += 1\n    f.close()\n    print("Words starting with vowel:", count)`,
      markingPoints: [
        '1 mark for opening & reading file properly + closing.',
        '1 mark for splitting into words.',
        '1 mark for checking first character vowel condition and displaying count.',
      ],
    },
    orChoice: {
      prompt:
        'Write a Python function `SHOW_LINES()` to read `"STORY.TXT"` and display only those lines which start with the letter `"T"` or `"M"`.',
      solution: `def SHOW_LINES():\n    with open("STORY.TXT", "r") as f:\n        for line in f:\n            if line.strip().startswith(("T", "M")):\n                print(line, end="")`,
      markingPoints: [
        '1 mark for opening file and iterating lines.',
        '1.5 marks for checking starting letter T/M.',
        '½ mark for printing.',
      ],
    },
  },
  {
    chapter: 'Data Structures - Stack',
    pyqTag: 'CBSE 2024, 2023, 2022 (Repeated 5x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt:
        'A list `NList` contains `[ ["Laptop", 55000], ["Mouse", 800], ["Monitor", 14000], ["Keyboard", 1500] ]`. Write two Python functions:\n1. `Push_Element(NList, Stack)` — pushes the item name of products whose price > 10000 onto `Stack`.\n2. `Pop_Element(Stack)` — pops and displays each item from `Stack`, and prints `"Stack Empty"` when empty.',
      solution: `Stack = []\ndef Push_Element(NList, Stack):\n    for item in NList:\n        if item[1] > 10000:\n            Stack.append(item[0])\n\ndef Pop_Element(Stack):\n    while len(Stack) > 0:\n        print(Stack.pop())\n    print("Stack Empty")`,
      markingPoints: [
        '1.5 marks for Push_Element with price condition and append.',
        '1.5 marks for Pop_Element with loop, pop() and empty check.',
      ],
    },
  },
  {
    chapter: 'Database Management & SQL',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 4x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt: 'Consider the table `BOOK` (B_ID, Title, Author, Price, Qty). Write SQL queries for:',
      contextBox: `Table BOOK:\n(B101, 'Python Core', 'Sumita', 450, 12)\n(B102, 'SQL Guide', 'Navathe', 600, 5)\n(B103, 'Networking', 'Tanenbaum', 750, 8)\n(B104, 'AI Basics', 'Sumita', 500, 10)`,
      solution: `(i) Display Title and Price of books written by 'Sumita':\n    SELECT Title, Price FROM BOOK WHERE Author = 'Sumita';\n(ii) Increase Price of all books by 10%:\n    UPDATE BOOK SET Price = Price * 1.10;\n(iii) Display total stock value (Price * Qty) for each Author:\n    SELECT Author, SUM(Price * Qty) FROM BOOK GROUP BY Author;`,
      markingPoints: ['1 mark for each correct SQL query (3 × 1 = 3 marks).'],
    },
  },
  {
    chapter: 'File Handling - Text Files',
    pyqTag: 'CBSE 2023, 2021 (Repeated 3x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt:
        'Write a Python function `count_Upper_Digit()` that reads `"PARA.TXT"` and prints the count of uppercase alphabets and digits separately.',
      solution: `def count_Upper_Digit():\n    u, d = 0, 0\n    with open("PARA.TXT", "r") as f:\n        text = f.read()\n        for ch in text:\n            if ch.isupper():\n                u += 1\n            elif ch.isdigit():\n                d += 1\n    print("Uppercase:", u, "Digits:", d)`,
      markingPoints: [
        '1 mark for file read.',
        '1.5 marks for loop with isupper() and isdigit().',
        '½ mark for output.',
      ],
    },
  },
];

const CS_4M_POOL: PoolQuestion[] = [
  {
    chapter: 'Database Management & SQL',
    pyqTag: 'CBSE 2024, 2023, 2020 (Guaranteed 4M PYQ)',
    type: 'long',
    marks: 4,
    primary: {
      prompt: 'Consider the tables `EMPLOYEE` and `DEPARTMENT` below and write SQL queries for (i) to (iv):',
      contextBox: `EMPLOYEE(EmpID, Name, DeptID, Salary, JoinDate)\nDEPARTMENT(DeptID, DeptName, Location)\n\nRows in EMPLOYEE: (101,'Aman','D1',65000,'2020-04-10'), (102,'Riya','D2',72000,'2019-06-15'), (103,'Karan','D1',58000,'2021-01-20'), (104,'Neha','D3',80000,'2018-11-05')\nRows in DEPARTMENT: ('D1','IT','Delhi'), ('D2','HR','Mumbai'), ('D3','Finance','Delhi')`,
      solution: `(i) Display Name and DeptName of all employees:\n    SELECT E.Name, D.DeptName FROM EMPLOYEE E, DEPARTMENT D WHERE E.DeptID = D.DeptID;\n(ii) Display Name of employees working in 'Delhi' with Salary > 60000:\n    SELECT E.Name FROM EMPLOYEE E JOIN DEPARTMENT D ON E.DeptID = D.DeptID WHERE D.Location = 'Delhi' AND E.Salary > 60000;\n(iii) Display Department-wise average salary:\n    SELECT DeptID, AVG(Salary) FROM EMPLOYEE GROUP BY DeptID;\n(iv) Display employee details in descending order of Salary:\n    SELECT * FROM EMPLOYEE ORDER BY Salary DESC;`,
      markingPoints: ['1 mark for each correct SQL query (4 × 1 = 4 marks).'],
    },
  },
  {
    chapter: 'File Handling - Binary Files',
    pyqTag: 'CBSE 2024, 2023, 2022 (Guaranteed 4M PYQ)',
    type: 'long',
    marks: 4,
    primary: {
      prompt:
        'A binary file `"STUDENT.DAT"` has structure `[RollNo, Name, Marks]`. Write two Python functions:\n1. `AddStudent()` to input and append `n` student records into `"STUDENT.DAT"`.\n2. `ShowToppers()` to read `"STUDENT.DAT"` and display records of students scoring > 90 marks.',
      solution: `import pickle\n\ndef AddStudent():\n    with open("STUDENT.DAT", "ab") as f:\n        n = int(input("How many? "))\n        for _ in range(n):\n            r = int(input("Roll: "))\n            nm = input("Name: ")\n            m = float(input("Marks: "))\n            pickle.dump([r, nm, m], f)\n\ndef ShowToppers():\n    with open("STUDENT.DAT", "rb") as f:\n        try:\n            while True:\n                rec = pickle.load(f)\n                if rec[2] > 90:\n                    print(rec)\n        except EOFError:\n            pass`,
      markingPoints: [
        '2 marks for AddStudent() using "ab" and pickle.dump().',
        '2 marks for ShowToppers() using "rb", try-except EOFError, pickle.load() and condition.',
      ],
    },
  },
  {
    chapter: 'File Handling - CSV Files',
    pyqTag: 'CBSE 2024, 2022, 2021 (Repeated 4x)',
    type: 'long',
    marks: 4,
    primary: {
      prompt:
        'Write Python functions using the `csv` module:\n1. `CreateCSV()` to write item records `[ItemID, ItemName, Price]` into `"ITEMS.CSV"` (header + records).\n2. `SearchExpensive()` to read `"ITEMS.CSV"` and print all items whose Price >= 500.',
      solution: `import csv\n\ndef CreateCSV():\n    with open("ITEMS.CSV", "w", newline="") as f:\n        w = csv.writer(f)\n        w.writerow(["ItemID", "ItemName", "Price"])\n        w.writerow([1, "Router", 1800])\n        w.writerow([2, "Cable", 350])\n\ndef SearchExpensive():\n    with open("ITEMS.CSV", "r") as f:\n        r = csv.reader(f)\n        next(r)  # skip header\n        for row in r:\n            if float(row[2]) >= 500:\n                print(row)`,
      markingPoints: [
        '2 marks for CreateCSV() with newline="" and csv.writer.',
        '2 marks for SearchExpensive() skipping header and filtering Price >= 500.',
      ],
    },
  },
  {
    chapter: 'Python-SQL Connectivity',
    pyqTag: 'CBSE 2024, 2023, 2021 (Repeated 4x)',
    type: 'long',
    marks: 4,
    primary: {
      prompt:
        'Write a Python program using `mysql.connector` to connect to database `"SCHOOL"` (host="localhost", user="root", password="123"), update the marks of RollNo 105 to 95 in table `RESULT`, commit the change, and display all records.',
      solution: `import mysql.connector as mc\ncon = mc.connect(host="localhost", user="root", passwd="123", database="SCHOOL")\ncur = con.cursor()\ncur.execute("UPDATE RESULT SET Marks = 95 WHERE RollNo = 105")\ncon.commit()\ncur.execute("SELECT * FROM RESULT")\nfor row in cur.fetchall():\n    print(row)\ncon.close()`,
      markingPoints: [
        '1 mark for connect() & cursor().',
        '1 mark for UPDATE execute() + con.commit().',
        '2 marks for SELECT, fetchall(), printing and closing connection.',
      ],
    },
  },
  {
    chapter: 'Database Management & SQL Output',
    pyqTag: 'CBSE 2023, 2020 (Repeated 3x)',
    type: 'long',
    marks: 4,
    primary: {
      prompt: 'Based on table `SALES(SID, City, Amount, Category)`, predict the exact output of the following 4 SQL queries:',
      contextBox: `Rows: (1,'Delhi',4000,'Tech'), (2,'Mumbai',2500,'Books'), (3,'Delhi',6000,'Tech'), (4,'Pune',3500,'Books'), (5,'Mumbai',NULL,'Tech')`,
      solution: `(i) SELECT COUNT(Amount), COUNT(*) FROM SALES;\n    Output: 4 | 5\n(ii) SELECT Category, MAX(Amount) FROM SALES GROUP BY Category;\n    Output: Tech | 6000 ; Books | 3500\n(iii) SELECT DISTINCT City FROM SALES;\n    Output: Delhi, Mumbai, Pune\n(iv) SELECT SUM(Amount) FROM SALES WHERE City='Delhi';\n    Output: 10000`,
      markingPoints: ['1 mark for each correct query output (4 × 1 = 4 marks).'],
    },
  },
];

function makeSectionE5M(paperIdx: number): PoolQuestion[] {
  const campuses = [
    {
      org: 'TechnoHub Innovations, Bengaluru',
      blocks: ['Admin', 'Development', 'Testing', 'Training'],
      pcs: [45, 130, 35, 25],
      d12: 50, d23: 75, d34: 110, d14: 90, d13: 140, d24: 160,
      hqCity: 'New Delhi (1,750 km away)',
    },
    {
      org: 'GreenValley University, Pune',
      blocks: ['Library', 'Engineering', 'Hostel', 'Admin'],
      pcs: [40, 150, 60, 30],
      d12: 60, d23: 80, d34: 95, d14: 70, d13: 130, d24: 150,
      hqCity: 'Hyderabad (560 km away)',
    },
    {
      org: 'Apex Media Corp, Noida',
      blocks: ['Studio', 'Editing', 'Newsroom', 'Accounts'],
      pcs: [30, 110, 55, 20],
      d12: 45, d23: 65, d34: 120, d14: 85, d13: 125, d24: 145,
      hqCity: 'Mumbai (1,400 km away)',
    },
    {
      org: 'MedLife Research Centre, Chennai',
      blocks: ['Research', 'Diagnostics', 'Pharmacy', 'Admin'],
      pcs: [140, 50, 35, 25],
      d12: 55, d23: 70, d34: 105, d14: 80, d13: 135, d24: 155,
      hqCity: 'Kolkata (1,650 km away)',
    },
  ];
  const c = campuses[paperIdx % campuses.length];
  const maxPc = Math.max(...c.pcs);
  const serverBlock = c.blocks[c.pcs.indexOf(maxPc)];

  const q36: PoolQuestion = {
    chapter: 'Computer Networks (Case Study)',
    pyqTag: 'CBSE 2024, 2023, 2022, 2019 (Guaranteed 5M PYQ)',
    type: 'case',
    marks: 5,
    primary: {
      prompt: `${c.org} is setting up its campus network across four buildings: ${c.blocks.join(', ')}. Based on the distances and number of computers below, answer the five sub-questions:`,
      contextBox: `Distances: ${c.blocks[0]}–${c.blocks[1]}: ${c.d12}m | ${c.blocks[1]}–${c.blocks[2]}: ${c.d23}m | ${c.blocks[2]}–${c.blocks[3]}: ${c.d34}m | ${c.blocks[0]}–${c.blocks[3]}: ${c.d14}m | ${c.blocks[0]}–${c.blocks[2]}: ${c.d13}m\nComputers: ${c.blocks[0]} (${c.pcs[0]}), ${c.blocks[1]} (${c.pcs[1]}), ${c.blocks[2]} (${c.pcs[2]}), ${c.blocks[3]} (${c.pcs[3]})\nHead Office: ${c.hqCity}`,
      subQuestions: [
        {
          id: 'sq1',
          label: '(i)',
          prompt: 'Suggest the most suitable building to house the Server, giving a valid reason.',
          marks: 1,
          answer: `${serverBlock} block, because it houses the maximum number of computers (${maxPc}), applying the 80-20 traffic rule.`,
        },
        {
          id: 'sq2',
          label: '(ii)',
          prompt: 'Draw/specify the most economical cable layout connecting all four buildings.',
          marks: 1,
          answer: `Star/Bus minimum spanning layout: ${c.blocks[3]}–${c.blocks[0]} (${c.d14}m) — ${c.blocks[1]} (${c.d12}m) — ${c.blocks[2]} (${c.d23}m) [Total = ${c.d14 + c.d12 + c.d23}m].`,
        },
        {
          id: 'sq3',
          label: '(iii)',
          prompt: 'Which networking device should be installed inside every building to connect all computers?',
          marks: 1,
          answer: 'Switch (connects multiple nodes within a LAN intelligently without broadcast collisions).',
        },
        {
          id: 'sq4',
          label: '(iv)',
          prompt: 'Which guided transmission medium is ideal for connecting the campus to its Head Office in another city, OR which wireless technology fits?',
          marks: 1,
          answer: 'Optical Fibre (guided) or Satellite / Lease Line (for high-speed long-distance WAN connectivity).',
        },
        {
          id: 'sq5',
          label: '(v)',
          prompt: 'What type of network (PAN/LAN/MAN/WAN) is formed between the campus and the Head Office?',
          marks: 1,
          answer: `WAN (Wide Area Network), as the distance (${c.hqCity}) spans across cities.`,
        },
      ],
      solution: `(i) ${serverBlock} (max computers = ${maxPc}).\n(ii) Shortest spanning tree: ${c.blocks[3]}–${c.blocks[0]} (${c.d14}m) + ${c.blocks[0]}–${c.blocks[1]} (${c.d12}m) + ${c.blocks[1]}–${c.blocks[2]} (${c.d23}m) = ${c.d14 + c.d12 + c.d23}m.\n(iii) Switch in every building.\n(iv) Optical Fibre / Satellite Link.\n(v) WAN.`,
      markingPoints: ['1 mark for each of the 5 sub-questions (5 × 1 = 5 marks).'],
    },
  };

  const q37: PoolQuestion = {
    chapter: 'Binary File Handling & Exception Handling',
    pyqTag: 'CBSE 2024, 2023 SQP (Repeated 4x)',
    type: 'long',
    marks: 5,
    primary: {
      prompt:
        'A binary file `"EMP.DAT"` stores dictionary records `{ "EmpNo": int, "Name": str, "Salary": float }`. Write a complete Python program with:\n1. `update_salary(emp_no, hike)` — reads `"EMP.DAT"`, increases Salary by `hike` for matching `emp_no` (using `seek()`/`tell()` or temporary rewrite), and saves back.\n2. `count_high_earners()` — displays count of employees with Salary > 75000, handling `FileNotFoundError` gracefully.',
      solution: `import pickle, os\n\ndef update_salary(emp_no, hike):\n    found = False\n    temp = []\n    try:\n        with open("EMP.DAT", "rb") as f:\n            while True:\n                try:\n                    rec = pickle.load(f)\n                    if rec["EmpNo"] == emp_no:\n                        rec["Salary"] += hike\n                        found = True\n                    temp.append(rec)\n                except EOFError:\n                    break\n        with open("EMP.DAT", "wb") as f:\n            for rec in temp:\n                pickle.dump(rec, f)\n        print("Updated!" if found else "Not Found")\n    except FileNotFoundError:\n        print("File missing!")\n\ndef count_high_earners():\n    cnt = 0\n    try:\n        with open("EMP.DAT", "rb") as f:\n            while True:\n                try:\n                    rec = pickle.load(f)\n                    if rec["Salary"] > 75000:\n                        cnt += 1\n                except EOFError:\n                    break\n        print("High earners:", cnt)\n    except FileNotFoundError:\n        print("EMP.DAT does not exist.")`,
      markingPoints: [
        '3 marks for update_salary() logic (read, modify, write back, EOFError handling).',
        '2 marks for count_high_earners() with FileNotFoundError & EOFError handling.',
      ],
    },
  };

  return [q36, q37];
}

export const CS_PAPERS: SamplePaper[] = PAPER_META_THEMES.map((meta, idx) => {
  const paperId = `cs-paper-${idx + 1}`;
  const secA = pickFromPool(CS_1M_POOL, 21, idx, 1);
  const secB = pickFromPool(CS_2M_POOL, 7, idx, 1);
  const secC = pickFromPool(CS_3M_POOL, 3, idx, 1);
  const secD = pickFromPool(CS_4M_POOL, 4, idx, 1);
  const secE = makeSectionE5M(idx);

  const questions = [
    ...secA.map((q, i) => buildQuestion(paperId, i + 1, 'Section A (1 Mark)', q)),
    ...secB.map((q, i) => buildQuestion(paperId, 22 + i, 'Section B (2 Marks)', q)),
    ...secC.map((q, i) => buildQuestion(paperId, 29 + i, 'Section C (3 Marks)', q)),
    ...secD.map((q, i) => buildQuestion(paperId, 32 + i, 'Section D (4 Marks)', q)),
    ...secE.map((q, i) => buildQuestion(paperId, 36 + i, 'Section E (5 Marks)', q)),
  ];

  return {
    id: paperId,
    subjectId: 'cs',
    paperNumber: idx + 1,
    title: `Computer Science — ${meta.titleSuffix}`,
    subtitle: meta.subtitle,
    yearCoverage: meta.yearCoverage,
    difficulty: meta.difficulty,
    maxMarks: 70,
    recommendedMinutes: 180,
    generalInstructions: [
      'This question paper contains 37 questions divided into 5 Sections: A, B, C, D and E.',
      'All programming questions are to be answered using Python Language only.',
      'Section A (Q1–Q21): 21 Objective/Assertion-Reason questions of 1 mark each.',
      'Section B (Q22–Q28): 7 Very Short Answer questions of 2 marks each.',
      'Section C (Q29–Q31): 3 Short Answer questions of 3 marks each.',
      'Section D (Q32–Q35): 4 Long Answer questions of 4 marks each.',
      'Section E (Q36–Q37): 2 Case/Application-based questions of 5 marks each.',
    ],
    sections: [
      { name: 'Section A (1 Mark)', title: 'Section A: MCQs & Assertion-Reason (Q1–Q21)', instructions: '21 × 1 = 21 Marks' },
      { name: 'Section B (2 Marks)', title: 'Section B: Python Errors, Output, SQL & Networks (Q22–Q28)', instructions: '7 × 2 = 14 Marks' },
      { name: 'Section C (3 Marks)', title: 'Section C: Text Files, Stacks & SQL (Q29–Q31)', instructions: '3 × 3 = 9 Marks' },
      { name: 'Section D (4 Marks)', title: 'Section D: SQL Joins, Binary/CSV & Connectivity (Q32–Q35)', instructions: '4 × 4 = 16 Marks' },
      { name: 'Section E (5 Marks)', title: 'Section E: Network Case Study & File Mastery (Q36–Q37)', instructions: '2 × 5 = 10 Marks' },
    ],
    questions,
  };
});
