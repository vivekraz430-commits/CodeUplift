const CODEUPLIFT_DATA = {
  python: {
    name: "Python",
    fileName: "main.py",
    lessons: [
      {
        id: "py-1",
        title: "Variables & Data Types",
        body: `
          <p>Python mein variable banane ke liye data type batane ki zaroorat nahi hoti — Python khud samajh leta hai.</p>
          <pre>name = "Vivek"\nage = 21\nscore = 94.5\nis_active = True</pre>
          <p><strong>Task:</strong> Side code pad mein <code>print()</code> ka use karke apna name aur age print karo.</p>
        `,
        starterCode: `name = "Vivek"\nage = 21\nprint("Name:", name)\nprint("Age:", age)`,
        expectedOutput: `Name: Vivek\nAge: 21`
      },
      {
        id: "py-2",
        title: "Functions & Syntax",
        body: `
          <p>Python mein function banane ke liye <code>def</code> keyword aur line ke end mein <strong>colon (:)</strong> lagana zaroori hota hai.</p>
          <pre>def square(num):\n    return num * num</pre>
          <p><strong>Task:</strong> <code>square(5)</code> call karke output dekho. Agar colon <code>:</code> hataoge toh syntax error aayega!</p>
        `,
        starterCode: `def square(num):\n    return num * num\n\nprint(square(5))`,
        expectedOutput: `25`
      },
      {
        id: "py-3",
        title: "If-Else Conditions",
        body: `
          <p>Decision lene ke liye <code>if</code>, <code>elif</code>, aur <code>else</code> ka use hota hai. Indentation (4 spaces) zaroori hai.</p>
          <pre>marks = 85\nif marks >= 80:\n    print("Grade A")</pre>
        `,
        starterCode: `marks = 85\nif marks >= 80:\n    print("Grade A")\nelse:\n    print("Keep Practicing")`,
        expectedOutput: `Grade A`
      },
      {
        id: "py-4",
        title: "For Loops",
        body: `
          <p>Kisi list ya range par repeat kaam karne ke liye <code>for</code> loop use hota hai.</p>
          <pre>for i in range(1, 4):\n    print(i)</pre>
        `,
        starterCode: `for i in range(1, 4):\n    print("Count:", i)`,
        expectedOutput: `Count: 1\nCount: 2\nCount: 3`
      }
    ],
    quizzes: [
      {
        q: "Python mein function define karne ke liye kaunsa keyword use hota hai?",
        options: ["func", "def", "function", "define"],
        answer: 1
      },
      {
        q: "Python mein if statement ke end mein kya lagana zaroori hai?",
        options: ["; (semicolon)", ": (colon)", "{ (brace)", ". (dot)"],
        answer: 1
      },
      {
        q: "print(type(10)) ka output kya hoga?",
        options: ["<class 'str'>", "<class 'float'>", "<class 'int'>", "number"],
        answer: 2
      }
    ],
    tests: {
      easy: {
        title: "Easy Warm-up: Print Hello",
        desc: "Exact niche diya gaya Python print statement type karo:",
        target: `print("Hello CodeUplift")`
      },
      medium: {
        title: "Medium Logic: Function Return",
        desc: "Ek simple add function likho jo a + b return kare:",
        target: `def add(a, b):\n    return a + b`
      },
      hard: {
        title: "Hard Challenge: List Comprehension",
        desc: "0 se 4 tak ke numbers ka square list banao:",
        target: `squares = [x*x for x in range(5)]`
      },
      bugfix: {
        title: "Bug Fix Mode: Missing Colon",
        desc: "Is code mein ek syntax bug hai — sahi karke likho:",
        target: `if x > 10:\n    print("Big")`,
        buggy: `if x > 10\n    print("Big")`
      }
    },
    notes: [
      { title: "Variables & Types", code: `x = 10      # int\ny = 3.14    # float\ns = "Hi"    # str\nb = True    # bool` },
      { title: "List Operations", code: `nums = [1, 2, 3]\nnums.append(4)\nprint(len(nums))  # 4` },
      { title: "Dictionary", code: `user = {"name": "Vivek", "level": 5}\nprint(user["name"])` }
    ],
    gameSnippets: [
      `print("Hello World")`,
      `def greet(name):`,
      `for i in range(5):`,
      `if score >= 90:`
    ]
  },

  sql: {
    name: "SQL",
    fileName: "query.sql",
    lessons: [
      {
        id: "sql-1",
        title: "SELECT & FROM Basics",
        body: `
          <p>SQL (Structured Query Language) database se data nikalne aur manage karne ke liye use hota hai.</p>
          <pre>SELECT name, score FROM students;</pre>
          <p><strong>Task:</strong> Side code pad mein query run karo (line ke end mein semicolon <code>;</code> zaroor lagana).</p>
        `,
        starterCode: `SELECT name, score\nFROM students;`,
        expectedOutput: `Rows returned: 3\nVivek | 94\nAman  | 88\nRiya  | 91`
      },
      {
        id: "sql-2",
        title: "WHERE Clause (Filtering)",
        body: `
          <p>Specific condition wale rows filter karne ke liye <code>WHERE</code> ka use hota hai.</p>
          <pre>SELECT * FROM students WHERE score > 90;</pre>
        `,
        starterCode: `SELECT * FROM students\nWHERE score > 90;`,
        expectedOutput: `Rows returned: 2\nVivek | 94\nRiya  | 91`
      },
      {
        id: "sql-3",
        title: "INSERT INTO Data",
        body: `
          <p>Table mein naya record add karne ke liye <code>INSERT INTO</code> use hota hai.</p>
          <pre>INSERT INTO students (name, score) VALUES ('Raj', 85);</pre>
        `,
        starterCode: `INSERT INTO students (name, score)\nVALUES ('Raj', 85);`,
        expectedOutput: `1 row inserted successfully.`
      },
      {
        id: "sql-4",
        title: "ORDER BY Sorting",
        body: `
          <p>Data ko ascending (<code>ASC</code>) ya descending (<code>DESC</code>) sort karne ke liye <code>ORDER BY</code> lagate hain.</p>
          <pre>SELECT * FROM students ORDER BY score DESC;</pre>
        `,
        starterCode: `SELECT name, score FROM students\nORDER BY score DESC;`,
        expectedOutput: `Sorted (DESC):\nVivek | 94\nRiya  | 91\nAman  | 88`
      }
    ],
    quizzes: [
      {
        q: "Database se saare columns select karne ke liye kaunsa symbol use hota hai?",
        options: ["#", "*", "&", "%"],
        answer: 1
      },
      {
        q: "SQL query mein rows ko filter karne ke liye kaunsa clause use hota hai?",
        options: ["FILTER", "CHECK", "WHERE", "IF"],
        answer: 2
      },
      {
        q: "Table mein naya row add karne ki command kya hai?",
        options: ["ADD ROW", "INSERT INTO", "UPDATE", "CREATE"],
        answer: 1
      }
    ],
    tests: {
      easy: {
        title: "Easy Warm-up: Basic SELECT",
        desc: "Exact niche di gayi SQL query type karo:",
        target: `SELECT * FROM users;`
      },
      medium: {
        title: "Medium Logic: WHERE Filter",
        desc: "Sirf active users select karne ki query likho:",
        target: `SELECT name FROM users WHERE active = 1;`
      },
      hard: {
        title: "Hard Challenge: GROUP BY & COUNT",
        desc: "City wise users count karne ki query likho:",
        target: `SELECT city, COUNT(*) FROM users GROUP BY city;`
      },
      bugfix: {
        title: "Bug Fix Mode: Missing FROM",
        desc: "Is SQL query mein keyword missing hai — fix karo:",
        target: `SELECT name FROM students;`,
        buggy: `SELECT name students`
      }
    },
    notes: [
      { title: "Basic Read", code: `SELECT col1, col2 FROM table_name WHERE condition;` },
      { title: "Update Record", code: `UPDATE students SET score = 98 WHERE name = 'Vivek';` },
      { title: "Delete Record", code: `DELETE FROM students WHERE id = 5;` }
    ],
    gameSnippets: [
      `SELECT * FROM users;`,
      `WHERE score > 90;`,
      `ORDER BY id DESC;`,
      `DELETE FROM logs;`
    ]
  },

  dsa: {
    name: "DSA",
    fileName: "algo.py",
    lessons: [
      {
        id: "dsa-1",
        title: "Arrays & Time Complexity",
        body: `
          <p>Array ek contiguous memory structure hai jisme index se access <strong>O(1)</strong> time mein hota hai.</p>
          <pre>arr = [10, 20, 30, 40]\nprint(arr[2])  # 30</pre>
        `,
        starterCode: `arr = [10, 20, 30, 40]\nprint("Element at index 2:", arr[2])`,
        expectedOutput: `Element at index 2: 30`
      },
      {
        id: "dsa-2",
        title: "Stack (LIFO)",
        body: `
          <p>Stack <strong>Last-In, First-Out</strong> principle par kaam karta hai. <code>append()</code> push karta hai aur <code>pop()</code> top element nikalta hai.</p>
        `,
        starterCode: `stack = []\nstack.append(10)\nstack.append(20)\nprint("Popped:", stack.pop())`,
        expectedOutput: `Popped: 20`
      },
      {
        id: "dsa-3",
        title: "Queue (FIFO)",
        body: `
          <p>Queue <strong>First-In, First-Out</strong> principle par kaam karta hai — jo pehle aata hai wo pehle bahar jaata hai.</p>
        `,
        starterCode: `queue = [1, 2, 3]\nfirst = queue.pop(0)\nprint("Served:", first)`,
        expectedOutput: `Served: 1`
      },
      {
        id: "dsa-4",
        title: "Binary Search",
        body: `
          <p>Sorted array mein target dhoondhne ka fast algorithm — iski time complexity <strong>O(log n)</strong> hoti hai.</p>
        `,
        starterCode: `arr = [2, 5, 8, 12, 16]\ntarget = 8\nprint("Found at index:", arr.index(target))`,
        expectedOutput: `Found at index: 2`
      }
    ],
    quizzes: [
      {
        q: "Stack kis principle par kaam karta hai?",
        options: ["FIFO", "LIFO", "Random", "Sorted"],
        answer: 1
      },
      {
        q: "Binary Search ki worst-case time complexity kya hoti hai?",
        options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"],
        answer: 2
      },
      {
        q: "Queue mein element sabse pehle kahan se remove hota hai?",
        options: ["Rear", "Middle", "Front", "Random"],
        answer: 2
      }
    ],
    tests: {
      easy: {
        title: "Easy Warm-up: Stack Push",
        desc: "Stack list mein 10 push karne ka code likho:",
        target: `stack.append(10)`
      },
      medium: {
        title: "Medium Logic: Linear Search",
        desc: "Loop se target check karne ki condition likho:",
        target: `for x in arr:\n    if x == target: return True`
      },
      hard: {
        title: "Hard Challenge: Mid Calculation",
        desc: "Binary search mein safe mid index formula type karo:",
        target: `mid = low + (high - low) // 2`
      },
      bugfix: {
        title: "Bug Fix Mode: Stack Pop",
        desc: "Parentheses missing hain — fix karo:",
        target: `top = stack.pop()`,
        buggy: `top = stack.pop`
      }
    },
    notes: [
      { title: "Big-O Cheat Sheet", code: `O(1)     -> Constant\nO(log n) -> Binary Search\nO(n)     -> Linear Loop\nO(n^2)   -> Nested Loops` },
      { title: "Stack vs Queue", code: `Stack -> LIFO (Undo feature)\nQueue -> FIFO (Print queue)` }
    ],
    gameSnippets: [
      `stack.append(x)`,
      `stack.pop()`,
      `O(log n)`,
      `mid = (low + high) // 2`
    ]
  },

  oop: {
    name: "OOP",
    fileName: "oop_demo.py",
    lessons: [
      {
        id: "oop-1",
        title: "Class & Object",
        body: `
          <p><strong>Class</strong> ek blueprint hai aur <strong>Object</strong> us blueprint se bana real instance.</p>
          <pre>class Car:\n    brand = "BMW"\nc = Car()</pre>
        `,
        starterCode: `class Car:\n    brand = "BMW"\n\nc = Car()\nprint(c.brand)`,
        expectedOutput: `BMW`
      },
      {
        id: "oop-2",
        title: "Constructor (__init__)",
        body: `
          <p>Object bante hi automatically run hone wala special method <code>__init__</code> kehlata hai.</p>
        `,
        starterCode: `class Student:\n    def __init__(self, name):\n        self.name = name\n\ns = Student("Vivek")\nprint(s.name)`,
        expectedOutput: `Vivek`
      },
      {
        id: "oop-3",
        title: "Inheritance",
        body: `
          <p>Ek child class apni parent class ke properties aur methods inherit kar sakti hai.</p>
        `,
        starterCode: `class Animal:\n    def speak(self):\n        print("Sound")\n\nclass Dog(Animal):\n    pass\n\nd = Dog()\nd.speak()`,
        expectedOutput: `Sound`
      },
      {
        id: "oop-4",
        title: "Encapsulation",
        body: `
          <p>Data aur methods ko ek single unit (class) mein bundle karna aur private attributes (<code>__var</code>) se protect karna Encapsulation hai.</p>
        `,
        starterCode: `class Account:\n    def __init__(self):\n        self.__balance = 500\n    def get_balance(self):\n        return self.__balance\n\nacc = Account()\nprint(acc.get_balance())`,
        expectedOutput: `500`
      }
    ],
    quizzes: [
      {
        q: "Python mein constructor method ka naam kya hota hai?",
        options: ["__start__", "__init__", "constructor()", "__newclass__"],
        answer: 1
      },
      {
        q: "Parent class se properties lene ke concept ko kya kehte hain?",
        options: ["Encapsulation", "Abstraction", "Inheritance", "Recursion"],
        answer: 2
      },
      {
        q: "Data hiding kis OOP pillar se directly related hai?",
        options: ["Encapsulation", "Looping", "Sorting", "Indexing"],
        answer: 0
      }
    ],
    tests: {
      easy: {
        title: "Easy Warm-up: Define Class",
        desc: "Ek empty User class define karo:",
        target: `class User:\n    pass`
      },
      medium: {
        title: "Medium Logic: Constructor",
        desc: "Name parameter ke saath constructor likho:",
        target: `def __init__(self, name):\n    self.name = name`
      },
      hard: {
        title: "Hard Challenge: Inheritance",
        desc: "Dog class ko Animal se inherit karo:",
        target: `class Dog(Animal):\n    def bark(self): print("Woof")`
      },
      bugfix: {
        title: "Bug Fix Mode: Missing self",
        desc: "Method signature mein self missing hai — fix karo:",
        target: `def greet(self):`,
        buggy: `def greet():`
      }
    },
    notes: [
      { title: "4 Pillars of OOP", code: `1. Encapsulation\n2. Inheritance\n3. Polymorphism\n4. Abstraction` },
      { title: "Self Keyword", code: `self current object instance ko refer karta hai.` }
    ],
    gameSnippets: [
      `class Student:`,
      `def __init__(self):`,
      `self.name = name`,
      `class Dog(Animal):`
    ]
  }
};