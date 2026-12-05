function snippet(id, lang, options) {
  if (questions[id]?.display) return card(id).display;
  if (id < 3) return lessonCode(id, lang, options);
  const colors = options.map(s=>JSON.stringify(s)).join(', ');
  const examples = [
    ['a, b = 19, 27\nprint(a + b)','int a = 19, b = 27;\nstd::cout << a + b;','const [a, b] = [19, 27];\nconsole.log(a + b);'],
    ['colors = ['+colors+']\nprint(colors[1])','std::string colors[] = {'+colors+'};\nstd::cout << colors[1];','const colors = ['+colors+'];\nconsole.log(colors[1]);'],
    ['word = "programming"','std::string word = "programming";','const word = "programming";'],
    ['s = 0\nfor x in [3, 8, 5, 4]:\n    if x % 2 == 0:\n        s += x\nprint(s)','int s = 0;\nfor (int x : {3, 8, 5, 4}) {\n    if (x % 2 == 0) s += x;\n}\nstd::cout << s;','let s = 0;\nfor (const x of [3, 8, 5, 4]) {\n    if (x % 2 === 0) s += x;\n}\nconsole.log(s);'],
    ['stack = ["A", "B"]\nstack.pop()\nstack.extend(["C", "D"])\nstack.pop()','std::vector<char> stack = {\'A\', \'B\'};\nstack.pop_back();\nstack.push_back(\'C\');\nstack.push_back(\'D\');\nstack.pop_back();','const stack = ["A", "B"];\nstack.pop();\nstack.push("C", "D");\nstack.pop();'],
    ['P = [0, 4, 10, 11, 19, 22]','int P[] = {0, 4, 10, 11, 19, 22};','const P = [0, 4, 10, 11, 19, 22];'],
    ['a = [2, 5, 9, 11, 14, 18, 21]\nleft, right = 0, len(a) - 1\nwhile left <= right:\n    mid = (left + right) // 2\n    if a[mid] == 14: break\n    if a[mid] < 14: left = mid + 1\n    else: right = mid - 1','int a[] = {2, 5, 9, 11, 14, 18, 21};\nint left = 0, right = 6;\nwhile (left <= right) {\n    int mid = (left + right) / 2;\n    if (a[mid] == 14) break;\n    if (a[mid] < 14) left = mid + 1;\n    else right = mid - 1;\n}','const a = [2, 5, 9, 11, 14, 18, 21];\nlet left = 0, right = 6;\nwhile (left <= right) {\n    const mid = Math.floor((left + right) / 2);\n    if (a[mid] === 14) break;\n    if (a[mid] < 14) left = mid + 1;\n    else right = mid - 1;\n}'],
    ['groups = [3, 3, 3, 2, 1]','int groups[] = {3, 3, 3, 2, 1};','const groups = [3, 3, 3, 2, 1];'],
    ['goal, closed = 6, 4\nmoves = [1, 2]','int goal = 6, closed = 4;\nint moves[] = {1, 2};','const goal = 6, closed = 4;\nconst moves = [1, 2];'],
    ['graph = {"A": {"B": 6, "C": 2},\n         "C": {"B": 1, "D": 8},\n         "B": {"D": 4}}','std::map<char, std::map<char, int>> graph = {\n    {\'A\', {{\'B\', 6}, {\'C\', 2}}},\n    {\'C\', {{\'B\', 1}, {\'D\', 8}}},\n    {\'B\', {{\'D\', 4}}}\n};','const graph = {\n    A: {B: 6, C: 2},\n    C: {B: 1, D: 8},\n    B: {D: 4}\n};'],
    ['a = [4, 1, 5, 2, 3, 7]','int a[] = {4, 1, 5, 2, 3, 7};','const a = [4, 1, 5, 2, 3, 7];'],
    ['items = {"A": (3, 5), "B": (4, 6),\n         "C": (5, 9), "D": (2, 4)}','std::map<char, std::pair<int, int>> items = {\n    {\'A\', {3, 5}}, {\'B\', {4, 6}},\n    {\'C\', {5, 9}}, {\'D\', {2, 4}}\n};','const items = {A: [3, 5], B: [4, 6],\n               C: [5, 9], D: [2, 4]};']
  ];
  return examples[id-3][['Python','C++','JavaScript'].indexOf(lang)];
}


