import type { SamplePaper } from '../types/exam';
import {
  AR_OPTIONS,
  PAPER_META_THEMES,
  buildQuestion,
} from './paperBuilder';
import type { PoolQuestion } from './paperBuilder';

function makeCsMcqsForPaper(idx: number): PoolQuestion[] {
  // 1. Invalid identifier
  const badIds = [
    '2nd_rank', 'my-score', 'class', 'total$', '9lives',
    'first name', 'for', 'roll#no', '1st_term', 'if',
    'user@id', 'return', '3d_view', 'pass', 'avg.marks',
  ];
  const goodPool = ['_total_marks', 'Student_1', 'class_XII'];
  const q1: PoolQuestion = {
    chapter: 'Python Revision Tour',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: `[Paper ${idx + 1}] Which of the following is an INVALID identifier in Python?`,
      options: [badIds[idx], ...goodPool],
      correctOptionIndex: 0,
      solution: `"${badIds[idx]}" violates Python identifier rules (cannot start with digit, contain special symbols/spaces, or be a reserved keyword).`,
      markingPoints: [`1 mark for ${badIds[idx]}.`],
    },
  };

  // 2. Python arithmetic expression (exact verified JS integer math)
  const a = 14 + idx;
  const b = 3 + (idx % 3);
  const c = 2 + (idx % 2);
  const d = 3;
  const e = 4 + (idx % 3);
  const exprVal = Math.floor(a / b) + (Math.pow(c, d) % e);
  const q2: PoolQuestion = {
    chapter: 'Python Revision Tour',
    pyqTag: `CBSE 2024, 2022 (Paper ${idx + 1})`,
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: `[Paper ${idx + 1}] Evaluate the Python expression: ${a} // ${b} + ${c} ** ${d} % ${e}`,
      options: [String(exprVal), String(exprVal + 1), String(exprVal + 3), String(Math.max(0, exprVal - 2))],
      correctOptionIndex: 0,
      solution: `${a}//${b} = ${Math.floor(a / b)}; ${c}**${d} = ${Math.pow(c, d)}; ${Math.pow(c, d)}%${e} = ${Math.pow(c, d) % e}; Sum = ${exprVal}.`,
      markingPoints: [`1 mark for ${exprVal}.`],
    },
  };

  // 3. String slicing
  const words = [
    'CBSE_BOARD_2025', 'PYTHON_CODING_12', 'INFORMATICS_XI', 'DATABASE_MYSQL', 'NETWORK_PROTOCOL',
    'BINARY_PICKLE_IO', 'STACK_OVERFLOW_1', 'CSV_WRITER_2025', 'EXCEPTION_TRY_1', 'FUNCTION_SCOPE_9',
    'TUPLES_IMMUTABLE', 'DICTIONARY_KEYS', 'PRIMARY_KEY_SQL', 'OPTICAL_FIBRE_LAN', 'CLIENT_SERVER_83',
  ];
  const w = words[idx];
  const sliceRes = w.slice(-5, -1);
  const q3: PoolQuestion = {
    chapter: 'Python Strings',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: `[Paper ${idx + 1}] Predict the output of the following Python snippet:`,
      codeSnippet: `s = "${w}"\nprint(s[-5:-1])`,
      options: [`"${sliceRes}"`, `"${w.slice(-5)}"`, `"${w.slice(-4)}"`, `"${sliceRes.split('').reverse().join('')}"`],
      correctOptionIndex: 0,
      solution: `Negative slice s[-5:-1] extracts indices -5 to -2 (excluding -1), giving "${sliceRes}".`,
      markingPoints: [`1 mark for "${sliceRes}".`],
    },
  };

  // 4. Dictionary get / methods
  const keys = ['A', 'X', 'P', 'K', 'M'];
  const k = keys[idx % keys.length];
  const defVal = 50 + idx * 5;
  const q4: PoolQuestion = {
    chapter: 'Python Dictionaries',
    pyqTag: `CBSE 2024, 2021 (Paper ${idx + 1})`,
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: `[Paper ${idx + 1}] What will be the output of the following code?`,
      codeSnippet: `d = {'${k}': 10, 'Z': 20}\nprint(d.get('MISSING', ${defVal}))`,
      options: [String(defVal), 'None', 'KeyError', '0'],
      correctOptionIndex: 0,
      solution: `dict.get(key, default) returns ${defVal} when key 'MISSING' is not present.`,
      markingPoints: [`1 mark for ${defVal}.`],
    },
  };

  // 5. SQL Cartesian Product Degree & Cardinality
  const c1 = 4 + (idx % 4);
  const r1 = 10 + idx * 2;
  const c2 = 3 + (idx % 3);
  const r2 = 4 + (idx % 4);
  const deg = c1 + c2;
  const card = r1 * r2;
  const q5: PoolQuestion = {
    chapter: 'Database Management & SQL',
    pyqTag: `CBSE 2024, 2022 (Paper ${idx + 1})`,
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: `[Paper ${idx + 1}] Table T1 has ${c1} columns and ${r1} rows; Table T2 has ${c2} columns and ${r2} rows. What are the Degree and Cardinality of T1 CROSS JOIN T2?`,
      options: [
        `Degree = ${deg}, Cardinality = ${card}`,
        `Degree = ${c1 * c2}, Cardinality = ${r1 + r2}`,
        `Degree = ${deg}, Cardinality = ${r1 + r2}`,
        `Degree = ${card}, Cardinality = ${deg}`,
      ],
      correctOptionIndex: 0,
      solution: `Cartesian Product Degree = ${c1} + ${c2} = ${deg}; Cardinality = ${r1} × ${r2} = ${card}.`,
      markingPoints: [`1 mark for Degree = ${deg}, Cardinality = ${card}.`],
    },
  };

  // 6-21: Distinct topic pool per paper index
  const q6Concepts = [
    ['Which data type in Python is IMMUTABLE?', ['Tuple', 'List', 'Dictionary', 'Set'], 'Tuples are immutable; lists, dicts and sets are mutable.'],
    ['Which file mode opens an existing binary file for both reading and writing without truncating?', ['"rb+"', '"wb+"', '"ab"', '"w"'], '"rb+" opens existing binary file for read+write without clearing data.'],
    ['Which pickle method serialises a Python object into a binary file?', ['pickle.dump()', 'pickle.load()', 'pickle.write()', 'pickle.save()'], 'pickle.dump(obj, file) writes binary serialised data.'],
    ['Which file method returns the current byte position of the file pointer?', ['f.tell()', 'f.seek()', 'f.pos()', 'f.index()'], 'f.tell() returns current integer offset.'],
    ['In exception handling, which block ALWAYS executes regardless of whether an exception occurred?', ['finally', 'except', 'else', 'try'], 'finally runs unconditionally.'],
    ['Stack follows which insertion/deletion discipline?', ['LIFO (Last In First Out)', 'FIFO', 'LILO', 'Random Access'], 'Stack pushes and pops at TOP (LIFO).'],
    ['Which SQL clause filters groups formed by GROUP BY?', ['HAVING', 'WHERE', 'ORDER BY', 'DISTINCT'], 'HAVING filters grouped rows; WHERE filters individual rows.'],
    ['Which SQL aggregate function counts ALL rows including NULLs?', ['COUNT(*)', 'COUNT(col)', 'SUM(*)', 'TOTAL(*)'], 'COUNT(*) includes rows with NULL values.'],
    ['Which SQL command belongs to DDL (Data Definition Language)?', ['ALTER TABLE', 'UPDATE', 'DELETE', 'INSERT'], 'CREATE/ALTER/DROP are DDL commands.'],
    ['Which network device regenerates weakened signals on long cable segments?', ['Repeater', 'Hub', 'Modem', 'NIC'], 'Repeater amplifies attenuated signals.'],
    ['Which protocol transfers files between client and server?', ['FTP', 'SMTP', 'POP3', 'VoIP'], 'FTP = File Transfer Protocol.'],
    ['Which guided medium gives highest bandwidth and EMI immunity?', ['Optical Fibre Cable', 'UTP Cable', 'Coaxial Cable', 'Telephone Wire'], 'Optical fibre uses light pulses and is immune to EMI.'],
    ['In mysql.connector, which method fetches ALL remaining rows as a list of tuples?', ['fetchall()', 'fetchone()', 'fetchmany(1)', 'commit()'], 'fetchall() returns all remaining result rows.'],
    ['What does a Python function return if it has no return statement?', ['None', '0', 'False', '""'], 'Functions without return yield None.'],
    ['Which SQL keyword eliminates duplicate rows in SELECT output?', ['DISTINCT', 'UNIQUE', 'GROUP', 'DIFFERENT'], 'SELECT DISTINCT removes duplicate rows.'],
    ['Which switching technique breaks messages into independent routed packets?', ['Packet Switching', 'Circuit Switching', 'Message Locking', 'Line Switching'], 'Packet switching dynamically routes packets across shared links.'],
  ];

  // Pick 15 distinct concept slots + 1 Assertion-Reason per paper using rotated index so each paper gets a unique question stem!
  const remaining: PoolQuestion[] = [];
  for (let slot = 0; slot < 15; slot++) {
    const item = q6Concepts[(idx + slot) % q6Concepts.length];
    remaining.push({
      chapter: slot < 6 ? 'Python & File Handling' : slot < 10 ? 'SQL & Databases' : 'Computer Networks',
      pyqTag: `CBSE PYQ (Paper ${idx + 1} • Q${6 + slot})`,
      type: 'mcq',
      marks: 1,
      primary: {
        prompt: `[Set ${idx + 1}] ${item[0]}`,
        options: item[1] as string[],
        correctOptionIndex: 0,
        solution: item[2] as string,
        markingPoints: [`1 mark for ${(item[1] as string[])[0]}.`],
      },
    });
  }

  const arList: Array<[string, string]> = [
    ['Opening a CSV file with newline="" prevents extra blank lines on Windows.', 'csv.writer writes \\r\\n, and text mode translates \\n to \\r\\n unless newline="" is specified.'],
    ['A Primary Key cannot contain NULL or duplicate values.', 'Primary Key uniquely identifies each tuple in a relational table.'],
    ['Tuples can be used as Dictionary keys in Python, whereas Lists cannot.', 'Dictionary keys must be hashable/immutable, and Tuples of immutables are immutable.'],
    ['A Switch reduces network collisions compared to a Hub.', 'A Switch forwards packets only to the destination MAC port rather than broadcasting to all ports.'],
    ['commit() must be called after INSERT or UPDATE in Python-MySQL connectivity.', 'DML modifications remain uncommitted until conn.commit() saves them permanently.'],
  ];
  const [arA, arR] = arList[idx % arList.length];
  const q21: PoolQuestion = {
    chapter: 'Assertion-Reason',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'assertion',
    marks: 1,
    primary: {
      prompt: `[Paper ${idx + 1}] Assertion (A): ${arA}\nReason (R): ${arR}`,
      options: AR_OPTIONS,
      correctOptionIndex: 0,
      solution: 'Both (A) and (R) are true and (R) is the correct explanation of (A).',
      markingPoints: ['1 mark for option (A).'],
    },
  };

  return [q1, q2, q3, q4, q5, ...remaining, q21];
}

function makeCs2M(idx: number): PoolQuestion[] {
  const limit = 20 + idx * 2;
  const q22: PoolQuestion = {
    chapter: 'Python Revision Tour',
    pyqTag: `CBSE 2024, 2022 (Paper ${idx + 1})`,
    type: 'short',
    marks: 2,
    primary: {
      prompt: `[Paper ${idx + 1}] Rewrite the following Python code after removing all syntax errors (underline corrections):`,
      codeSnippet: `Limit = ${limit}\nfor val in range(1, Limit)\n    if val % 3 == 0:\n        print(val * 2)\n    elseif val % 5 == 0:\n        print(val + 1)\n    else\n        print(val)`,
      solution: `Add colon after range(1, Limit):, change elseif -> elif, and add colon after else:.`,
      markingPoints: ['½ mark per syntax fix + ½ mark structure = 2 marks.'],
    },
  };

  const rStart = 100 + idx * 10;
  const sStart = 50 + idx * 5;
  const defQ = 20 + idx;
  const out1P = rStart + sStart;
  const out1Q = out1P - sStart;
  const out3P = sStart + defQ;
  const out3Q = out3P - defQ;

  const q23: PoolQuestion = {
    chapter: 'Functions & Scope',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'short',
    marks: 2,
    primary: {
      prompt: `[Paper ${idx + 1}] Find and write the exact output of the following Python code:`,
      codeSnippet: `def Adjust(P, Q=${defQ}):\n    P = P + Q\n    Q = P - Q\n    print(P, "#", Q)\n    return P\n\nR, S = ${rStart}, ${sStart}\nR = Adjust(R, S)\nprint(R, "#", S)\nS = Adjust(S)`,
      solution: `Line 1: ${out1P} # ${out1Q}\nLine 2: ${out1P} # ${sStart}\nLine 3: ${out3P} # ${out3Q}`,
      markingPoints: ['½ mark Line 1; ½ mark Line 2; 1 mark Line 3.'],
    },
  };

  const citySets = [
    ['DELHI', 'MUMBAI', 'CHENNAI', 'KOLKATA'],
    ['PUNE', 'JAIPUR', 'KOCHI', 'BHOPAL'],
    ['AGRA', 'SURAT', 'NOIDA', 'PATNA'],
  ];
  const cities = citySets[idx % citySets.length];
  const q24: PoolQuestion = {
    chapter: 'Python Random Module',
    pyqTag: `CBSE 2024, 2022 (Paper ${idx + 1})`,
    type: 'short',
    marks: 2,
    primary: {
      prompt: `[Paper ${idx + 1}] Find minimum/maximum possible values of Pick and expected outputs:`,
      codeSnippet: `import random\nPick = random.randint(0, ${2 + (idx % 2)})\nCity = ${JSON.stringify(cities)}\nfor C in City:\n    for J in range(1, Pick):\n        print(C, end=" ")\n    print()`,
      solution: `Min Pick = 0, Max Pick = ${2 + (idx % 2)}. When Pick <= 1 prints blank lines; when Pick = 2 prints each city once per line.`,
      markingPoints: ['1 mark for Min/Max; 1 mark for valid output cases.'],
    },
  };

  const sql2M = [
    ['CHAR(n) vs VARCHAR(n)', 'CHAR(n) is fixed-length padding spaces; VARCHAR(n) is variable-length saving storage.'],
    ['DELETE vs DROP in SQL', 'DELETE (DML) removes rows keeping table structure; DROP (DDL) destroys table permanently.'],
    ['Candidate Key vs Alternate Key', 'Candidate Keys can uniquely identify tuples; Alternate Keys are Candidate Keys except Primary Key.'],
    ['WHERE vs HAVING clause', 'WHERE filters rows prior to grouping; HAVING filters groups created by GROUP BY.'],
    ['COUNT(*) vs COUNT(col)', 'COUNT(*) counts all rows including NULLs; COUNT(col) ignores NULL values in col.'],
  ];
  const [sqTitle, sqAns] = sql2M[idx % sql2M.length];
  const q25: PoolQuestion = {
    chapter: 'Database Management & SQL',
    pyqTag: `CBSE 2024, 2021 (Paper ${idx + 1})`,
    type: 'short',
    marks: 2,
    primary: {
      prompt: `[Paper ${idx + 1}] Differentiate between ${sqTitle} with a suitable example.`,
      solution: sqAns,
      markingPoints: ['1 mark for each clear basis/example (2 marks).'],
    },
  };

  const net2M = [
    ['(i) VoIP (ii) SMTP (iii) HTTP (iv) DNS', 'Voice over IP, Simple Mail Transfer Protocol, HyperText Transfer Protocol, Domain Name System'],
    ['(i) IMAP (ii) POP3 (iii) URL (iv) MAC', 'Internet Message Access Protocol, Post Office Protocol 3, Uniform Resource Locator, Media Access Control'],
    ['(i) TCP/IP (ii) FTP (iii) LAN (iv) WAN', 'Transmission Control Protocol/IP, File Transfer Protocol, Local Area Network, Wide Area Network'],
    ['(i) PPP (ii) TELNET (iii) XML (iv) ISP', 'Point-to-Point Protocol, Teletype Network, eXtensible Markup Language, Internet Service Provider'],
    ['(i) HTTPS (ii) NIC (iii) PAN (iv) MAN', 'HyperText Transfer Protocol Secure, Network Interface Card, Personal Area Network, Metropolitan Area Network'],
  ];
  const [nAsk, nAns] = net2M[idx % net2M.length];
  const q26: PoolQuestion = {
    chapter: 'Computer Networks',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'short',
    marks: 2,
    primary: {
      prompt: `[Paper ${idx + 1}] Expand the following networking acronyms: ${nAsk}`,
      solution: nAns,
      markingPoints: ['½ mark for each correct expansion (4 × ½ = 2 marks).'],
    },
  };

  const strInputs = ['Exam2025', 'Code12Py', 'Data99X', 'Board26', 'Quiz77A'];
  const sIn = strInputs[idx % strInputs.length];
  const swapped = sIn
    .split('')
    .map((ch) => (ch >= 'A' && ch <= 'Z' ? ch.toLowerCase() : ch >= 'a' && ch <= 'z' ? ch.toUpperCase() : '@'))
    .join('');

  const q27: PoolQuestion = {
    chapter: 'Python Strings',
    pyqTag: `CBSE 2024, 2021 (Paper ${idx + 1})`,
    type: 'short',
    marks: 2,
    primary: {
      prompt: `[Paper ${idx + 1}] Predict output of the following string function:`,
      codeSnippet: `def Transform(s):\n    res = ""\n    for ch in s:\n        if ch.isupper(): res += ch.lower()\n        elif ch.islower(): res += ch.upper()\n        else: res += "@"\n    print(res)\nTransform("${sIn}")`,
      solution: `Output: ${swapped}`,
      markingPoints: ['1 mark for case swap; 1 mark for non-alpha replacement.'],
    },
  };

  const q28: PoolQuestion = {
    chapter: 'Computer Networks',
    pyqTag: `CBSE 2024, 2022 (Paper ${idx + 1})`,
    type: 'short',
    marks: 2,
    primary: {
      prompt: `[Paper ${idx + 1}] Differentiate between ${idx % 2 === 0 ? 'Hub and Switch' : 'Router and Gateway'} in computer networking.`,
      solution:
        idx % 2 === 0
          ? 'Hub broadcasts frames to all ports causing collisions; Switch forwards intelligently using MAC table.'
          : 'Router routes packets between IP networks using routing tables; Gateway connects networks with dissimilar protocols.',
      markingPoints: ['1 mark for each device explained clearly.'],
    },
  };

  return [q22, q23, q24, q25, q26, q27, q28];
}

function makeCs3M(idx: number): PoolQuestion[] {
  const txtFiles = ['NOTES.TXT', 'STORY.TXT', 'POEM.TXT', 'REPORT.TXT', 'DIARY.TXT', 'ARTICLE.TXT', 'ESSAY.TXT', 'SPEECH.TXT', 'NEWS.TXT', 'LOG.TXT', 'DATA.TXT', 'BOOK.TXT', 'PARA.TXT', 'QUOTE.TXT', 'MEMO.TXT'];
  const fn = txtFiles[idx];
  const minLen = 4 + (idx % 4);
  const q29: PoolQuestion = {
    chapter: 'File Handling - Text Files',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'short',
    marks: 3,
    primary: {
      prompt: `[Paper ${idx + 1}] Write a Python function \`countWords()\` to read "${fn}" and display the count of words having length >= ${minLen} and starting with a vowel.`,
      solution: `def countWords():\n    cnt = 0\n    with open("${fn}", "r") as f:\n        for w in f.read().split():\n            if len(w) >= ${minLen} and w[0].lower() in "aeiou":\n                cnt += 1\n    print("Count:", cnt)`,
      markingPoints: ['1 mark for open/read.', '1 mark for split & loop.', '1 mark for length + vowel condition.'],
    },
  };

  const threshold = 10000 + idx * 1000;
  const q30: PoolQuestion = {
    chapter: 'Data Structures - Stack',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'short',
    marks: 3,
    primary: {
      prompt: `[Paper ${idx + 1}] Given \`Items = [["ItemA", ${threshold + 5000}], ["ItemB", ${threshold - 2000}], ["ItemC", ${threshold + 12000}]]\`, write \`Push_Item(Items, Stack)\` to push item names with price > ${threshold}, and \`Pop_Item(Stack)\` to pop and print each or "Stack Empty".`,
      solution: `def Push_Item(Items, Stack):\n    for row in Items:\n        if row[1] > ${threshold}:\n            Stack.append(row[0])\n\ndef Pop_Item(Stack):\n    while Stack:\n        print(Stack.pop())\n    print("Stack Empty")`,
      markingPoints: ['1.5 marks for Push_Item.', '1.5 marks for Pop_Item.'],
    },
  };

  const minPrice = 400 + idx * 50;
  const q31: PoolQuestion = {
    chapter: 'Database Management & SQL',
    pyqTag: `CBSE 2024, 2022 (Paper ${idx + 1})`,
    type: 'short',
    marks: 3,
    primary: {
      prompt: `[Paper ${idx + 1}] Consider table \`CATALOG_${idx + 1}(PID, Title, Category, Price, Qty)\`. Write SQL queries for:`,
      contextBox: `Sample rows: (101,'Python','CS',550,10), (102,'SQL','CS',650,6), (103,'Physics','Sci',480,8)`,
      solution: `(i) SELECT Title, Price FROM CATALOG_${idx + 1} WHERE Price >= ${minPrice};\n(ii) UPDATE CATALOG_${idx + 1} SET Price = Price * 1.10 WHERE Category = 'CS';\n(iii) SELECT Category, SUM(Price * Qty) FROM CATALOG_${idx + 1} GROUP BY Category;`,
      markingPoints: ['1 mark for each correct SQL query (3 × 1 = 3 marks).'],
    },
  };

  return [q29, q30, q31];
}

function makeCs4M(idx: number): PoolQuestion[] {
  const salCutoff = 55000 + idx * 2000;
  const q32: PoolQuestion = {
    chapter: 'Database Management & SQL',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'long',
    marks: 4,
    primary: {
      prompt: `[Paper ${idx + 1}] Based on \`STAFF_${idx + 1}(SID, Name, DeptID, Salary)\` and \`DEPT_${idx + 1}(DeptID, DeptName, City)\`, write 4 SQL queries:`,
      contextBox: `STAFF: (1,'Aman','D1',65000), (2,'Riya','D2',72000), (3,'Karan','D1',58000)\nDEPT: ('D1','IT','Delhi'), ('D2','HR','Mumbai')`,
      solution: `(i) SELECT S.Name, D.DeptName FROM STAFF_${idx + 1} S JOIN DEPT_${idx + 1} D ON S.DeptID = D.DeptID;\n(ii) SELECT Name FROM STAFF_${idx + 1} WHERE Salary > ${salCutoff};\n(iii) SELECT DeptID, AVG(Salary) FROM STAFF_${idx + 1} GROUP BY DeptID;\n(iv) SELECT * FROM STAFF_${idx + 1} ORDER BY Salary DESC;`,
      markingPoints: ['1 mark per SQL query (4 × 1 = 4 marks).'],
    },
  };

  const marksCut = 80 + (idx % 15);
  const q33: PoolQuestion = {
    chapter: 'File Handling - Binary Files',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'long',
    marks: 4,
    primary: {
      prompt: `[Paper ${idx + 1}] Binary file \`"DATA_${idx + 1}.DAT"\` stores \`[ID, Name, Score]\`. Write \`AddRec()\` to append records and \`ShowHigh()\` to display records with Score >= ${marksCut}.`,
      solution: `import pickle\ndef AddRec():\n    with open("DATA_${idx + 1}.DAT", "ab") as f:\n        pickle.dump([int(input()), input(), float(input())], f)\ndef ShowHigh():\n    with open("DATA_${idx + 1}.DAT", "rb") as f:\n        try:\n            while True:\n                r = pickle.load(f)\n                if r[2] >= ${marksCut}: print(r)\n        except EOFError: pass`,
      markingPoints: ['2 marks for AddRec; 2 marks for ShowHigh with EOFError handling.'],
    },
  };

  const priceCut = 500 + idx * 50;
  const q34: PoolQuestion = {
    chapter: 'File Handling - CSV Files',
    pyqTag: `CBSE 2024, 2022 (Paper ${idx + 1})`,
    type: 'long',
    marks: 4,
    primary: {
      prompt: `[Paper ${idx + 1}] Write Python CSV functions \`WriteCSV()\` and \`FilterCSV()\` for \`"INV_${idx + 1}.CSV"\` \`[Code, Item, Rate]\` to write records and display items with Rate >= ${priceCut}.`,
      solution: `import csv\ndef WriteCSV():\n    with open("INV_${idx + 1}.CSV", "w", newline="") as f:\n        w = csv.writer(f); w.writerow(["Code","Item","Rate"]); w.writerow([1,"Switch",1800])\ndef FilterCSV():\n    with open("INV_${idx + 1}.CSV", "r") as f:\n        r = csv.reader(f); next(r)\n        for row in r:\n            if float(row[2]) >= ${priceCut}: print(row)`,
      markingPoints: ['2 marks for WriteCSV with newline=""; 2 marks for FilterCSV.'],
    },
  };

  const q35: PoolQuestion = {
    chapter: 'Python-SQL Connectivity',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'long',
    marks: 4,
    primary: {
      prompt: `[Paper ${idx + 1}] Write a Python \`mysql.connector\` program to connect to database \`"ORG_${idx + 1}"\`, update Marks = 95 for RollNo = ${101 + idx} in table \`EXAM\`, commit, and print all rows.`,
      solution: `import mysql.connector as mc\ncon = mc.connect(host="localhost", user="root", passwd="123", database="ORG_${idx + 1}")\ncur = con.cursor()\ncur.execute("UPDATE EXAM SET Marks=95 WHERE RollNo=${101 + idx}")\ncon.commit()\ncur.execute("SELECT * FROM EXAM")\nfor row in cur.fetchall(): print(row)\ncon.close()`,
      markingPoints: ['1 mark connect/cursor; 1 mark UPDATE + commit; 2 marks SELECT/fetchall/close.'],
    },
  };

  return [q32, q33, q34, q35];
}

function makeCs5M(idx: number): PoolQuestion[] {
  const campuses = [
    'TechnoHub Bengaluru', 'GreenValley Pune', 'Apex Media Noida', 'MedLife Chennai', 'Solaris Jaipur',
    'MetroGrid Gurugram', 'IndusIT Hyderabad', 'Skyline Kochi', 'BlueWave Mumbai', 'CrestTech Kolkata',
    'Aurora Chandigarh', 'Nimbus Ahmedabad', 'Vertex Lucknow', 'VedaBio Indore', 'Titan Surat',
  ];
  const pcs = [45 + idx * 2, 130 + idx * 3, 35 + idx, 25 + idx];
  const d12 = 50 + (idx % 4) * 5;
  const d23 = 75 + (idx % 3) * 5;
  const d14 = 85 + (idx % 4) * 5;
  const blocks = ['Admin', 'Development', 'Testing', 'Training'];

  const q36: PoolQuestion = {
    chapter: 'Computer Networks (Case Study)',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'case',
    marks: 5,
    primary: {
      prompt: `${campuses[idx]} is planning a LAN across four blocks (${blocks.join(', ')}). Answer (i)–(v):`,
      contextBox: `Distances: Admin–Dev: ${d12}m | Dev–Test: ${d23}m | Admin–Train: ${d14}m | Test–Train: 115m\nComputers: Admin (${pcs[0]}), Development (${pcs[1]}), Testing (${pcs[2]}), Training (${pcs[3]})\nHead Office: New Delhi (1,200 km away)`,
      subQuestions: [
        { id: `cs${idx}-1`, label: '(i)', prompt: 'Suggest the ideal block for the Server with reason.', marks: 1, answer: `Development block (houses maximum ${pcs[1]} computers, 80-20 rule).` },
        { id: `cs${idx}-2`, label: '(ii)', prompt: 'Suggest minimum spanning cable layout and total cable length.', marks: 1, answer: `Train–Admin (${d14}m) – Dev (${d12}m) – Test (${d23}m) = ${d14 + d12 + d23}m.` },
        { id: `cs${idx}-3`, label: '(iii)', prompt: 'Which device connects computers inside each block?', marks: 1, answer: 'Switch.' },
        { id: `cs${idx}-4`, label: '(iv)', prompt: 'Which guided medium links the campus to its Head Office 1,200 km away?', marks: 1, answer: 'Optical Fibre (or Satellite for wireless).' },
        { id: `cs${idx}-5`, label: '(v)', prompt: 'Identify network type (LAN/MAN/WAN) between campus and Head Office.', marks: 1, answer: 'WAN (Wide Area Network).' },
      ],
      solution: `(i) Development (${pcs[1]} PCs). (ii) ${d14 + d12 + d23}m. (iii) Switch. (iv) Optical Fibre. (v) WAN.`,
      markingPoints: ['1 mark for each sub-question (5 × 1 = 5 marks).'],
    },
  };

  const hikeCut = 60000 + idx * 2500;
  const q37: PoolQuestion = {
    chapter: 'Binary File & Exception Handling',
    pyqTag: `CBSE 2024, 2023 SQP (Paper ${idx + 1})`,
    type: 'long',
    marks: 5,
    primary: {
      prompt: `[Paper ${idx + 1}] Binary file \`"EMP_${idx + 1}.DAT"\` stores \`{"EmpNo": int, "Name": str, "Salary": float}\`. Write \`hike_salary(emp_no, amt)\` to update salary and \`count_above()\` to count employees earning > ${hikeCut}, handling \`FileNotFoundError\` and \`EOFError\`.`,
      solution: `Uses pickle.load() in loop catching EOFError, updates matching dictionary in memory, rewrites via "wb" pickle.dump(), and wraps open() in try/except FileNotFoundError.`,
      markingPoints: ['3 marks for hike_salary(); 2 marks for count_above() with exception handling.'],
    },
  };

  return [q36, q37];
}

export const CS_PAPERS: SamplePaper[] = PAPER_META_THEMES.map((meta, idx) => {
  const paperId = `cs-paper-${idx + 1}`;
  const secA = makeCsMcqsForPaper(idx);
  const secB = makeCs2M(idx);
  const secC = makeCs3M(idx);
  const secD = makeCs4M(idx);
  const secE = makeCs5M(idx);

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
