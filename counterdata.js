/* 考研数学 · 反例大全（《27 考研数学反例大全》，小崔说数 主编）
   由 build-tools/build-counter.py 生成，共 5 章 67 条（41 经典反例 + 26 真题溯源）。
   按需懒加载，供 /math/?view=counter 及 math.feikntn111.com/?view=counter 共用。 */

const COUNTER_DATA = {
  "title": "考研数学 · 反例大全",
  "source": "《27 考研数学反例大全》（小崔说数 主编）",
  "chapters": [
    {
      "id": "seq",
      "num": "一",
      "title": "数列极限",
      "short": "数列极限",
      "desc": "正项、交错、单调有界与相邻差趋零发散数列，专克概念辨析选择题。"
    },
    {
      "id": "func",
      "num": "二",
      "title": "函数极限、导数定义",
      "short": "函数与导数",
      "desc": "连续、可导、导函数连续、单调性与极值之间的陷阱与经典病态函数。"
    },
    {
      "id": "multi",
      "num": "三",
      "title": "多元函数",
      "short": "多元函数",
      "desc": "连续、偏导数存在、方向导数存在、可微与偏导连续五者关系的经典反例。"
    },
    {
      "id": "series",
      "num": "四",
      "title": "无穷级数",
      "short": "无穷级数",
      "desc": "常用正项级数、交错级数与零级数，快速排除敛散性与绝对/条件收敛错项。"
    },
    {
      "id": "linalg",
      "num": "五",
      "title": "线性代数",
      "short": "线性代数",
      "desc": "矩阵特例与向量组特例：低阶对角阵、幂零阵、标准基一键验证选填结论。"
    }
  ],
  "items": [
    {
      "id": "seq-c1",
      "ch": "seq",
      "section": "（一）数列极限经典反例",
      "type": "classic",
      "code": "①",
      "tag": "正项数列",
      "prompt": "常用的正项数列反例有哪些？（可用于构造趋于 $0$、趋于非零常数、不同趋近阶以及发散的正项数列）",
      "counter": "$$\\frac{1}{n},\\quad \\frac{1}{n^2},\\quad \\frac{1}{\\sqrt{n}},\\quad 1+\\frac{1}{n},\\quad 1-\\frac{1}{n},\\quad n,\\quad 1,\\quad \\ldots$$",
      "explain": "这组正项数列覆盖了考场最常用的四类形态：① $\\frac{1}{\\sqrt{n}}$、$\\frac{1}{n}$、$\\frac{1}{n^2}$ 均趋于 $0$，但趋近速度依次加快（$\\frac{1}{\\sqrt{n}} > \\frac{1}{n} > \\frac{1}{n^2}$），常用来反驳“趋于 $a$ 就必满足某阶不等式”（如 2014 数三第 1 题）；② $1+\\frac{1}{n}$、$1-\\frac{1}{n}$ 分别从上下两侧单调逼近 $1$，可验证保号性与单调性；③ 常数列 $a_n = 1$ 收敛但部分和 $S_n = n$ 发散，常用来秒杀“收敛 $\\Rightarrow$ 部分和有界”类错误选项；④ $a_n = n$ 是最简单的正无穷发散正项数列。",
      "keywords": "正项数列 1/n 1/n^2 1/sqrt(n) 常数列 发散"
    },
    {
      "id": "seq-c2",
      "ch": "seq",
      "section": "（一）数列极限经典反例",
      "type": "classic",
      "code": "②",
      "tag": "交错数列",
      "prompt": "常用的交错（正负交替）数列反例有哪些？",
      "counter": "$$(-1)^n,\\quad (-1)^n\\frac{1}{n},\\quad (-1)^n\\frac{1}{n^2},\\quad (-1)^n\\frac{1}{\\sqrt{n}},\\quad \\ldots$$",
      "explain": "交错数列是破坏“单调性”和“极限存在性”的利器：① $(-1)^n$ 有界但极限不存在（在 $1$ 和 $-1$ 之间振荡），遇到“有界推收敛”“偶函数/对称式收敛推原数列收敛”时首选代入；② $(-1)^n\\frac{1}{n}$、$(-1)^n\\frac{1}{n^2}$、$(-1)^n\\frac{1}{\\sqrt{n}}$ 均收敛于 $0$，但在 $0$ 两侧正负交替，配合在 $0$ 点间断的分段函数（如 2008 数一第 4 题）可以构造出“$\\{x_n\\}$ 收敛而 $\\{f(x_n)\\}$ 发散”的反例；在级数题中也用于区分条件收敛与绝对收敛。",
      "keywords": "交错数列 (-1)^n 振荡 有界发散"
    },
    {
      "id": "seq-c3",
      "ch": "seq",
      "section": "（一）数列极限经典反例",
      "type": "classic",
      "code": "③",
      "tag": "单调有界",
      "prompt": "常用的单调递增且有界的数列反例有哪些？此外，$\\sin(n)$ 是交错数列吗？",
      "counter": "$$\\arctan(n),\\quad -\\frac{1}{n},\\quad 1-\\frac{1}{n}\\quad\\text{（取负即可得到单调递减且有界的数列）}$$",
      "note": "【注】$\\sin(n)$ 是有界的数列，但不是交错数列。",
      "explain": "这三个数列均为严格单调递增且有界，由单调有界准则必收敛：$\\arctan(n)\\to\\frac{\\pi}{2}$、$-\\frac{1}{n}\\to 0$、$1-\\frac{1}{n}\\to 1$。使用时注意正负号差别：$-\\frac{1}{n}$ 恒为负，$1-\\frac{1}{n}$ 在 $n=1$ 时为 $0$（若题目要求 $u_n>0$ 可改用 $1-\\frac{1}{n+1}$）。关于 $\\sin(n)$：虽然 $|\\sin(n)|\\le 1$ 有界，但由于 $1\\text{ rad}\\approx 57.3^\\circ$，$\\sin 1>0,\\ \\sin 2>0,\\ \\sin 3>0$ 连续三项为正，并非一正一负严格交替，因此它不是交错数列。",
      "keywords": "单调递增 有界 arctan(n) sin(n) 交错数列"
    },
    {
      "id": "seq-c4",
      "ch": "seq",
      "section": "（一）数列极限经典反例",
      "type": "classic",
      "code": "④",
      "tag": "差趋于零发散",
      "prompt": "满足 $\\lim\\limits_{n\\to\\infty}(a_{n+1}-a_n)=0$ 但发散的经典数列反例是什么？",
      "counter": "$$a_n = \\sqrt{n}$$",
      "explain": "检验条件：$\\lim\\limits_{n\\to\\infty}(a_{n+1}-a_n)=\\lim\\limits_{n\\to\\infty}(\\sqrt{n+1}-\\sqrt{n})=\\lim\\limits_{n\\to\\infty}\\frac{1}{\\sqrt{n+1}+\\sqrt{n}}=0$；但 $\\lim\\limits_{n\\to\\infty}\\sqrt{n}=+\\infty$，数列发散。同类常用反例还有 $a_n=\\ln n$ 与调和数列部分和 $a_n=\\sum_{k=1}^n\\frac{1}{k}$。这个反例告诉我们：$\\lim\\limits_{n\\to\\infty}(a_{n+1}-a_n)=0$ 只是数列收敛的**必要条件**，不能反推收敛（柯西准则要求对任意 $p\\ge 1$ 都有 $|a_{n+p}-a_n|<\\varepsilon$，而非仅 $p=1$）。",
      "keywords": "a_{n+1}-a_n 趋于0 发散 sqrt(n) 柯西准则"
    },
    {
      "id": "seq-e1",
      "ch": "seq",
      "section": "（二）真题溯源",
      "type": "exam",
      "code": "例 1",
      "examTag": "2008 数一第 4 题 / 数二第 5 题",
      "prompt": "设函数 $f(x)$ 在 $(-\\infty,+\\infty)$ 内单调有界，$\\{x_n\\}$ 为数列，下列命题正确的是（　）.",
      "options": [
        {
          "k": "A",
          "text": "若 $\\{x_n\\}$ 收敛，则 $\\{f(x_n)\\}$ 收敛",
          "boxed": true
        },
        {
          "k": "B",
          "text": "若 $\\{x_n\\}$ 单调，则 $\\{f(x_n)\\}$ 收敛",
          "boxed": false
        },
        {
          "k": "C",
          "text": "若 $\\{f(x_n)\\}$ 收敛，则 $\\{x_n\\}$ 收敛",
          "boxed": true
        },
        {
          "k": "D",
          "text": "若 $\\{f(x_n)\\}$ 单调，则 $\\{x_n\\}$ 收敛",
          "boxed": true
        }
      ],
      "answer": "(B)",
      "counter": [
        {
          "target": "选项 (A)",
          "body": "取反例 $x_n = (-1)^n\\frac{1}{n}$，$f(x)=\\begin{cases}\\arctan x + 1, & x\\ge 0,\\\\ \\arctan x - 1, & x<0.\\end{cases}$ 此时 $\\{x_n\\}$ 收敛，$\\{f(x_n)\\}$ 发散。"
        },
        {
          "target": "选项 (C) 和 (D)",
          "body": "取反例 $x_n = n$，$f(x_n)=\\arctan(n)$。此时 $\\{f(x_n)\\}$ 收敛，$\\{f(x_n)\\}$ 单调，但 $\\{x_n\\}$ 发散。"
        }
      ],
      "explain": "关键洞察：题干只说 $f(x)$ 单调有界，**没说 $f(x)$ 连续**！① 排除 (A)：利用 $f(x)$ 可以有跳跃间断点，在 $x=0$ 处构造左右极限分别为 $-1$ 和 $+1$ 的单调有界函数，再取从 $0$ 两侧交替逼近的 $x_n=(-1)^n\\frac{1}{n}$，则偶数项 $f(x_{2k})\\to 1$，奇数项 $f(x_{2k-1})\\to -1$，故 $\\{f(x_n)\\}$ 发散；② 排除 (C)(D)：取 $f(x)=\\arctan x$（单调有界）和 $x_n=n$（发散），复合后 $f(x_n)=\\arctan n$ 既单调又收敛于 $\\frac{\\pi}{2}$，直接同时击破 (C) 和 (D)；③ 为什么 (B) 正确：单调函数复合单调数列仍为单调数列，再结合 $f(x)$ 有界，由单调有界准则必收敛。",
      "keywords": "2008 数一 数二 单调有界 复合数列 跳跃间断点"
    },
    {
      "id": "seq-e2",
      "ch": "seq",
      "section": "（二）真题溯源",
      "type": "exam",
      "code": "例 2",
      "examTag": "2012 数二第 3 题",
      "jump": [
        2012,
        2,
        3
      ],
      "prompt": "设 $a_n>0\\ (n=1,2,\\cdots)$，$S_n=a_1+a_2+\\cdots+a_n$，则数列 $\\{S_n\\}$ 有界是数列 $\\{a_n\\}$ 收敛的（　）.",
      "options": [
        {
          "k": "A",
          "text": "充分必要条件",
          "boxed": true
        },
        {
          "k": "B",
          "text": "充分非必要条件",
          "boxed": false
        },
        {
          "k": "C",
          "text": "必要非充分条件",
          "boxed": true
        },
        {
          "k": "D",
          "text": "既非充分也非必要条件",
          "boxed": false
        }
      ],
      "answer": "(B)",
      "counter": [
        {
          "target": "选项 (A) 和 (C)",
          "body": "取反例 $a_n = 1$。数列收敛于 $1$，但部分和 $S_n = n$ 无界，必要性不满足，排除 (A) 和 (C)。"
        }
      ],
      "explain": "① 充分性成立：因 $a_n>0$，部分和 $S_n$ 严格单调递增；若 $\\{S_n\\}$ 有界，由单调有界准则知 $\\lim\\limits_{n\\to\\infty}S_n=S$ 存在，从而 $\\lim\\limits_{n\\to\\infty}a_n=\\lim\\limits_{n\\to\\infty}(S_n-S_{n-1})=0$，即 $\\{a_n\\}$ 收敛（排除 (C)(D)）。② 必要性不成立：直接取最简单的正项常数列 $a_n=1$（或 $a_n=\\frac{1}{n}$ 亦可，其极限为 $0$ 但调和级数部分和仍无界），此时 $\\{a_n\\}$ 收敛但 $S_n=n\\to+\\infty$ 无界，立即排除 (A) 和 (C)，选 (B)。",
      "keywords": "2012 数二 正项数列 部分和有界 充分非必要"
    },
    {
      "id": "seq-e3",
      "ch": "seq",
      "section": "（二）真题溯源",
      "type": "exam",
      "code": "例 3",
      "examTag": "2014 数三第 1 题",
      "jump": [
        2014,
        3,
        1
      ],
      "prompt": "设 $\\lim\\limits_{n\\to\\infty}a_n = a$，且 $a\\neq 0$，则当 $n$ 充分大时有（　）.",
      "options": [
        {
          "k": "A",
          "text": "$|a_n| > \\frac{|a|}{2}$",
          "boxed": false
        },
        {
          "k": "B",
          "text": "$|a_n| < \\frac{|a|}{2}$",
          "boxed": true
        },
        {
          "k": "C",
          "text": "$a_n > a - \\frac{1}{n}$",
          "boxed": true
        },
        {
          "k": "D",
          "text": "$a_n < a + \\frac{1}{n}$",
          "boxed": true
        }
      ],
      "answer": "(A)",
      "counter": [
        {
          "target": "选项 (B)",
          "body": "取 $a_n = a = 1$（此时 $|a_n|=1$，不满足 $|a_n|<\\frac{1}{2}$）。"
        },
        {
          "target": "选项 (C) 和 (D)",
          "body": "选项 (C) 取 $a_n = 1 - \\frac{1}{\\sqrt{n}}$，虽趋于 $1$，却始终不大于 $1 - \\frac{1}{n}$。类似地，选项 (D) 取 $a_n = 1 + \\frac{1}{\\sqrt{n}}$。"
        }
      ],
      "explain": "本题考查极限的保号性与收敛速度的区分：① (A) 正确：取极限定义中的 $\\varepsilon=\\frac{|a|}{2}>0$，当 $n$ 充分大时 $|a_n-a|<\\frac{|a|}{2}$，由三角不等式得 $|a_n|\\ge |a|-|a_n-a|>\\frac{|a|}{2}$；② (B) 直接用常数列 $a_n=1$ 秒排；③ (C)(D) 是极易误选的陷阱——极限存在只保证对任意固定 $\\varepsilon$，$|a_n-a|<\\varepsilon$，**并不保证误差比 $\\frac{1}{n}$ 更快趋于 $0$**！取趋近速度比 $\\frac{1}{n}$ 更慢的 $\\frac{1}{\\sqrt{n}}$，即 $a_n=1\\mp\\frac{1}{\\sqrt{n}}$，对一切 $n>1$ 均有 $\\frac{1}{\\sqrt{n}}>\\frac{1}{n}$，直接证伪 (C) 与 (D)。",
      "keywords": "2014 数三 保号性 收敛速度 1/sqrt(n)"
    },
    {
      "id": "seq-e4",
      "ch": "seq",
      "section": "（二）真题溯源",
      "type": "exam",
      "code": "例 4",
      "examTag": "2017 数二第 3 题",
      "jump": [
        2017,
        2,
        3
      ],
      "prompt": "设数列 $\\{x_n\\}$ 收敛，则（　）.",
      "options": [
        {
          "k": "A",
          "text": "当 $\\lim\\limits_{n\\to\\infty}\\sin x_n=0$ 时，$\\lim\\limits_{n\\to\\infty}x_n=0$",
          "boxed": true
        },
        {
          "k": "B",
          "text": "当 $\\lim\\limits_{n\\to\\infty}(x_n+\\sqrt{|x_n|})=0$ 时，$\\lim\\limits_{n\\to\\infty}x_n=0$",
          "boxed": true
        },
        {
          "k": "C",
          "text": "当 $\\lim\\limits_{n\\to\\infty}(x_n+x_n^2)=0$ 时，$\\lim\\limits_{n\\to\\infty}x_n=0$",
          "boxed": true
        },
        {
          "k": "D",
          "text": "当 $\\lim\\limits_{n\\to\\infty}(x_n+\\sin x_n)=0$ 时，$\\lim\\limits_{n\\to\\infty}x_n=0$",
          "boxed": false
        }
      ],
      "answer": "(D)",
      "counter": [
        {
          "target": "选项 (A)",
          "body": "取 $x_n = \\pi$，此时 $\\{x_n\\}$ 收敛且 $\\lim\\limits_{n\\to\\infty}\\sin x_n = 0$，但 $\\lim\\limits_{n\\to\\infty} x_n = \\pi \\neq 0$（原 PDF 末句误印为“不存在”，实际为极限等于 $\\pi$ 而非 $0$）。"
        },
        {
          "target": "选项 (B) 和 (C)",
          "body": "取 $x_n = -1$（此时 $x_n+\\sqrt{|x_n|}=-1+1=0$ 且 $x_n+x_n^2=-1+1=0$，但 $\\lim\\limits_{n\\to\\infty}x_n=-1\\neq 0$）。"
        }
      ],
      "explain": "既然题目已假设 $\\lim\\limits_{n\\to\\infty}x_n=a$ 存在，由函数连续性，四个选项等价于解方程 $g(a)=0$ 是否仅有唯一实根 $a=0$：① $\\sin a=0$ 有非零根 $a=\\pi$，取常数列 $x_n=\\pi$ 排除 (A)；② $a+\\sqrt{|a|}=0$ 与 $a+a^2=0$ 均有非零根 $a=-1$，取常数列 $x_n=-1$ 同时排除 (B)(C)；③ 对于 (D)，函数 $g(x)=x+\\sin x$ 满足 $g'(x)=1+\\cos x\\ge 0$ 且仅在孤立点取零，故严格单调递增，方程 $a+\\sin a=0$ 仅有唯一实根 $a=0$，因此 (D) 正确。",
      "keywords": "2017 数二 常数列 方程非零根 单调函数"
    },
    {
      "id": "seq-e5",
      "ch": "seq",
      "section": "（二）真题溯源",
      "type": "exam",
      "code": "例 5",
      "examTag": "2022 数一第 3 题 / 数二第 6 题",
      "jump": [
        2022,
        1,
        3
      ],
      "prompt": "已知数列 $\\{x_n\\}$，其中 $-\\frac{\\pi}{2}\\le x_n\\le\\frac{\\pi}{2}$，则（　）.",
      "options": [
        {
          "k": "A",
          "text": "当 $\\lim\\limits_{n\\to\\infty}\\cos(\\sin x_n)$ 存在时，$\\lim\\limits_{n\\to\\infty}x_n$ 存在",
          "boxed": true
        },
        {
          "k": "B",
          "text": "当 $\\lim\\limits_{n\\to\\infty}\\sin(\\cos x_n)$ 存在时，$\\lim\\limits_{n\\to\\infty}x_n$ 存在",
          "boxed": true
        },
        {
          "k": "C",
          "text": "当 $\\lim\\limits_{n\\to\\infty}\\cos(\\sin x_n)$ 存在时，$\\lim\\limits_{n\\to\\infty}\\sin x_n$ 存在，但 $\\lim\\limits_{n\\to\\infty}x_n$ 不一定存在",
          "boxed": true
        },
        {
          "k": "D",
          "text": "当 $\\lim\\limits_{n\\to\\infty}\\sin(\\cos x_n)$ 存在时，$\\lim\\limits_{n\\to\\infty}\\cos x_n$ 存在，但 $\\lim\\limits_{n\\to\\infty}x_n$ 不一定存在",
          "boxed": false
        }
      ],
      "answer": "(D)",
      "counter": [
        {
          "target": "选项 (A)、(B)、(C)",
          "body": "统一取 $x_n = (-1)^n$（满足 $|x_n|=1<\\frac{\\pi}{2}$）。"
        }
      ],
      "explain": "一个反例秒杀三个选项！验证 $x_n=(-1)^n\\in\\left[-\\frac{\\pi}{2},\\frac{\\pi}{2}\\right]$：① $\\sin x_n=(-1)^n\\sin 1$ 极限不存在，但 $\\cos(\\sin x_n)=\\cos((-1)^n\\sin 1)=\\cos(\\sin 1)$ 为常数，极限存在——一举推翻 (A) 和 (C)！② $\\cos x_n=\\cos 1$ 为常数，故 $\\sin(\\cos x_n)=\\sin(\\cos 1)$ 极限存在，但 $\\lim\\limits_{n\\to\\infty}x_n$ 不存在——推翻 (B)！③ 为何 (D) 正确：因 $x_n\\in\\left[-\\frac{\\pi}{2},\\frac{\\pi}{2}\\right]$，故 $\\cos x_n\\in[0,1]\\subset\\left[0,\\frac{\\pi}{2}\\right]$，而 $\\sin t$ 在 $[0,1]$ 上严格单调且反函数 $\\arcsin$ 连续，故 $\\sin(\\cos x_n)$ 收敛必推出 $\\cos x_n=\\arcsin(\\sin(\\cos x_n))$ 收敛；但由于 $\\cos$ 为偶函数，$x_n=(-1)^n$ 说明 $x_n$ 未必收敛。",
      "keywords": "2022 数一 数二 偶函数 (-1)^n 反函数连续性"
    },
    {
      "id": "seq-e6",
      "ch": "seq",
      "section": "（二）真题溯源",
      "type": "exam",
      "code": "例 6",
      "examTag": "2024 数二第 4 题",
      "jump": [
        2024,
        2,
        4
      ],
      "prompt": "已知数列 $\\{a_n\\}\\ (a_n\\neq 0)$，若 $\\{a_n\\}$ 发散，则（　）.",
      "options": [
        {
          "k": "A",
          "text": "$\\left\\{a_n+\\frac{1}{a_n}\\right\\}$ 发散",
          "boxed": true
        },
        {
          "k": "B",
          "text": "$\\left\\{a_n-\\frac{1}{a_n}\\right\\}$ 发散",
          "boxed": true
        },
        {
          "k": "C",
          "text": "$\\left\\{e^{a_n}+\\frac{1}{e^{a_n}}\\right\\}$ 发散",
          "boxed": true
        },
        {
          "k": "D",
          "text": "$\\left\\{e^{a_n}-\\frac{1}{e^{a_n}}\\right\\}$ 发散",
          "boxed": false
        }
      ],
      "answer": "(D)",
      "counter": [
        {
          "target": "选项 (A)",
          "body": "令 $a_n = 2,\\ \\frac{1}{2},\\ 2,\\ \\frac{1}{2},\\ \\ldots$（此时 $a_n+\\frac{1}{a_n}\\equiv \\frac{5}{2}$ 收敛）。"
        },
        {
          "target": "选项 (B) 和 (C)",
          "body": "令 $a_n = (-1)^n$（此时 $a_n-\\frac{1}{a_n}\\equiv 0$，$e^{a_n}+\\frac{1}{e^{a_n}}\\equiv e+\\frac{1}{e}$，均收敛）。"
        }
      ],
      "explain": "核心规律：把每个选项看成函数 $g(a_n)$，若存在两个不同实数 $u\\neq v$ 使得 $g(u)=g(v)$，就构造在 $u,v$ 间交替的发散数列，使 $g(a_n)$ 恒为常数！① 对 (A)，$g(x)=x+\\frac{1}{x}$ 满足 $g(2)=g\\left(\\frac{1}{2}\\right)=\\frac{5}{2}$，交替取 $2,\\frac{1}{2}$ 即可；② 对 (B)，$g(x)=x-\\frac{1}{x}$ 满足 $g(1)=g(-1)=0$；对 (C)，$g(x)=e^x+e^{-x}$ 为偶函数，满足 $g(1)=g(-1)$，故 $a_n=(-1)^n$ 一箭双雕排除 (B)(C)；③ 对 (D)，$g(x)=e^x-e^{-x}=2\\sinh x$ 在 $(-\\infty,+\\infty)$ 上严格单调递增且反函数 $g^{-1}(y)=\\ln\\frac{y+\\sqrt{y^2+4}}{2}$ 连续，若 $\\{g(a_n)\\}$ 收敛则 $\\{a_n\\}$ 必收敛，逆否命题即得 (D) 正确。",
      "keywords": "2024 数二 发散数列 双曲正弦 反函数单调性"
    },
    {
      "id": "func-c1",
      "ch": "func",
      "section": "（一）函数极限、导数定义经典反例",
      "type": "classic",
      "code": "(1)",
      "tag": "无穷远导数极限",
      "prompt": "函数 $f(x)$ 在 $(0,+\\infty)$ 内有界且可导，$\\lim\\limits_{x\\to+\\infty} f(x)=0$，则 $\\lim\\limits_{x\\to+\\infty} f'(x)=0$？",
      "counter": "$$f(x) = \\frac{\\sin x^2}{x}$$",
      "explain": "原命题为**假**！检验反例：$f(x)=\\frac{\\sin x^2}{x}$ 在 $(0,+\\infty)$ 内可导且有界，且 $\\lim\\limits_{x\\to+\\infty}\\frac{\\sin x^2}{x}=0$；但求导得 $f'(x)=2\\cos(x^2)-\\frac{\\sin x^2}{x^2}$，当 $x\\to+\\infty$ 时第二项趋于 $0$，而第一项 $2\\cos(x^2)$ 在 $[-2,2]$ 内剧烈振荡，故 $\\lim\\limits_{x\\to+\\infty}f'(x)$ 不存在。直观理解：振幅在衰减，但振荡频率（$x^2$ 的导数 $2x$）越来越快，导致切线斜率并不趋于 $0$。（若补充条件“$\\lim\\limits_{x\\to+\\infty}f'(x)$ 存在”，则由拉格朗日中值定理必有该极限为 $0$。）",
      "keywords": "sin(x^2)/x 无穷远 导数极限 高频振荡"
    },
    {
      "id": "func-c2",
      "ch": "func",
      "section": "（一）函数极限、导数定义经典反例",
      "type": "classic",
      "code": "(2)",
      "tag": "有定义与连续",
      "prompt": "$f(x)$ 有定义，则 $f(x)$ 连续？",
      "counter": "① 狄利克雷函数：$f(x)=\\begin{cases}1, & x\\in\\text{有理数},\\\\ 0, & x\\in\\text{无理数}.\\end{cases}$（处处有定义，但处处不连续）\n\n② 孤立点改值函数：$f(x)=\\begin{cases}0, & x\\neq 0,\\\\ 1, & x=0,\\end{cases}\\quad f(x)=\\begin{cases}1, & x\\neq 0,\\\\ x, & x=0.\\end{cases}$",
      "explain": "原命题为**假**！连续要求 $\\lim\\limits_{x\\to x_0}f(x)=f(x_0)$，单点函数值必须与极限值相等。① 狄利克雷函数利用有理数和无理数在实轴上都稠密的性质，在任意一点极限均不存在，从而处处不连续；② 考场上最省力的是“单点改值”分段函数（如 $x\\neq 0$ 时为 $0$，$x=0$ 时改为 $1$），可制造可去间断点——极限存在甚至为 $0$，但与 $f(0)$ 不相等，在 2020 数一第 2 题、2022 数一第 1 题、2024 数一第 4 题中反复出现！",
      "keywords": "狄利克雷函数 有定义 连续 可去间断点 单点改值"
    },
    {
      "id": "func-c3",
      "ch": "func",
      "section": "（一）函数极限、导数定义经典反例",
      "type": "classic",
      "code": "(3)",
      "tag": "连续与可导",
      "prompt": "$f(x)$ 在 $x=x_0$ 处连续，则 $f(x)$ 在 $x=x_0$ 处可导？",
      "counter": "① 魏尔斯特拉斯函数：$W(x)=\\sum\\limits_{k=0}^{\\infty}\\lambda^k\\cos(2\\pi b^k x+\\theta)$，其中 $0<\\lambda<1,\\ b>\\lambda^{-1}$（处处连续而处处不可导）\n\n② 尖点函数：$f(x)=|x|$，在 $x=0$ 处连续但不可导。",
      "explain": "原命题为**假**！可导必连续，但连续未必可导。① 考场最常用 $f(x)=|x|$：在 $x=0$ 处连续，但左导数 $f'_-(0)=-1\\neq 1=f'_+(0)$，几何上是“尖角”；另外 $f(x)=x^{1/3}$ 在 $x=0$ 处连续但切线竖直（导数为 $+\\infty$），同样不可导。② 魏尔斯特拉斯函数是分析学里的经典极端反例，说明甚至存在在每一点都连续却在任何一点都没有导数的函数。",
      "keywords": "魏尔斯特拉斯函数 |x| 连续不可导 左右导数"
    },
    {
      "id": "func-c4",
      "ch": "func",
      "section": "（一）函数极限、导数定义经典反例",
      "type": "classic",
      "code": "(4)",
      "tag": "一点可导与邻域可导",
      "prompt": "$f(x)$ 在 $x=x_0$ 处可导，则在 $x=x_0$ 的邻域内也可导？",
      "counter": "$$f(x)=\\begin{cases}x^2, & x\\in\\text{有理数},\\\\ 0, & x\\in\\text{无理数}.\\end{cases}$$在 $x=0$ 处可导，但 $x\\neq 0$ 时均不可导。",
      "explain": "原命题为**假**！$f(x)$ 仅在**单点** $x=0$ 处可导，在任何去心邻域内甚至处处不连续！验证：在 $x=0$ 处，$\\left|\\frac{f(x)-f(0)}{x-0}\\right|=\\left|\\frac{f(x)}{x}\\right|\\le |x|\\to 0$，由夹逼准则得 $f'(0)=0$；而在任意 $x_0\\neq 0$ 处，沿有理数趋近 $f(x)\\to x_0^2\\neq 0$，沿无理数趋近 $f(x)\\to 0$，故在 $x_0$ 处连连续都不满足，更不可导。记忆口诀：“$x^2 \\cdot D(x)$，只在原点被夹扁可导”。",
      "keywords": "一点可导 邻域可导 x^2 狄利克雷函数 夹逼"
    },
    {
      "id": "func-c5",
      "ch": "func",
      "section": "（一）函数极限、导数定义经典反例",
      "type": "classic",
      "code": "(5)",
      "tag": "可导与导函数连续",
      "prompt": "$f(x)$ 在 $x=x_0$ 的邻域内可导，则 $f'(x)$ 在 $x=x_0$ 处连续？",
      "counter": "$$f(x)=\\begin{cases}x^2\\sin\\frac{1}{x}, & x\\neq 0,\\\\ 0, & x=0.\\end{cases}$$$f'(0)=0$，但 $\\lim\\limits_{x\\to 0}f'(x)$ 不存在。",
      "explain": "原命题为**假**！这是考研出场率最高的反例函数（被称为“头号震荡反例”）：① 在 $x=0$ 处必须用导数定义计算：$f'(0)=\\lim\\limits_{x\\to 0}\\frac{x^2\\sin\\frac{1}{x}-0}{x}=\\lim\\limits_{x\\to 0}x\\sin\\frac{1}{x}=0$；② 在 $x\\neq 0$ 处用求导公式得 $f'(x)=2x\\sin\\frac{1}{x}-\\cos\\frac{1}{x}$，当 $x\\to 0$ 时 $2x\\sin\\frac{1}{x}\\to 0$，而 $-\\cos\\frac{1}{x}$ 在 $[-1,1]$ 内剧烈振荡，故 $\\lim\\limits_{x\\to 0}f'(x)$ 不存在（属于第二类振荡间断点，注：导函数不可能有第一类间断点！）。记住幂次规律：$x^\\alpha\\sin\\frac{1}{x}$ 在原点连续需 $\\alpha>0$，可导需 $\\alpha>1$，导函数连续需 $\\alpha>2$。",
      "keywords": "x^2 sin(1/x) 导函数不连续 振荡间断点"
    },
    {
      "id": "func-c6",
      "ch": "func",
      "section": "（一）函数极限、导数定义经典反例",
      "type": "classic",
      "code": "(6)",
      "tag": "一阶导连续与二阶可导",
      "prompt": "$f'(x)$ 在 $x=x_0$ 处连续，则 $f''(x)$ 在 $x=x_0$ 处存在？",
      "counter": "$$f(x) = x^{\\frac{4}{3}}$$在 $x=0$ 处 $f'(x)$ 连续，但 $x=0$ 处二阶导不存在。",
      "explain": "原命题为**假**！一阶导函数 $f'(x)=\\frac{4}{3}x^{\\frac{1}{3}}$ 在 $x=0$ 处显然连续（且 $f'(0)=0$）；但对 $f'(x)$ 在 $x=0$ 再求导：$\\lim\\limits_{x\\to 0}\\frac{f'(x)-f'(0)}{x-0}=\\lim\\limits_{x\\to 0}\\frac{4}{3}x^{-\\frac{2}{3}}=+\\infty$，二阶导数不存在。本质上与“(3) 连续未必可导”完全同构——只是把 $f$ 换成了 $f'$（类似反例还有 $f(x)=x|x|$，$f'(x)=2|x|$ 连续但 $f''(0)$ 不存在）。",
      "keywords": "x^(4/3) 一阶导连续 二阶导不存在 x|x|"
    },
    {
      "id": "func-c7",
      "ch": "func",
      "section": "（一）函数极限、导数定义经典反例",
      "type": "classic",
      "code": "(7)",
      "tag": "单调增加与导数大于零",
      "prompt": "$f(x)$ 可导，$f(x)$ 在 $x_0$ 的某邻域内单调增加，则 $f'(x_0)>0$？",
      "counter": "$$f(x) = x^3$$在 $x=0$ 的邻域内单调增加，但 $f'(0)=0$。",
      "note": "【注】若 $f(x)$ 在 $x_0$ 的某邻域内单调增加，则 $f'(x_0)\\ge 0$。",
      "explain": "原命题为**假**！严格单调增加允许在孤立点处切线水平（即驻点 $f'(x_0)=0$）。对 $f(x)=x^3$，其在 $(-\\infty,+\\infty)$ 上严格单调递增，但在 $x=0$ 处 $f'(0)=0$ 而非严格大于 $0$。类似地，对于凹凸性，严格凹函数 $f(x)=x^4$ 满足 $f''(0)=0$，只能推出 $f''(x_0)\\ge 0$ 而非 $f''(x_0)>0$（见 2022 数二第 3 题）。",
      "keywords": "x^3 单调增加 驻点 导数大于等于零"
    },
    {
      "id": "func-c8",
      "ch": "func",
      "section": "（一）函数极限、导数定义经典反例",
      "type": "classic",
      "code": "(8)",
      "tag": "一点导数正与邻域单调",
      "prompt": "$f(x)$ 可导，且 $f'(x_0)>0$，则 $f(x)$ 在 $x_0$ 的某邻域内单调增加？",
      "counter": "$$f(x)=\\begin{cases}x^2\\sin\\frac{1}{x}+\\frac{x}{2}, & x\\neq 0,\\\\ 0, & x=0.\\end{cases}$$$f'(0)=\\frac{1}{2}$，但 $\\lim\\limits_{x\\to 0}f'(x)$ 不存在，在 $x=0$ 的去心邻域内没有单调性。",
      "note": "【注】类似地，$f(x)$ 二阶可导且 $f''(x_0)>0$，也不能推出 $f(x)$ 在 $x_0$ 的某邻域内为凹函数。（原 PDF 此句漏印“不能推出”，可对照下方 2022 数二第 3 题选项 D）",
      "explain": "原命题为**假**！核心区分：**一点处 $f'(x_0)>0$ 只能用导数保号性推出“在 $x_0$ 处局部递增”（即左侧 $f(x)<f(x_0)$，右侧 $f(x)>f(x_0)$），不能推出在去心邻域内单调递增**！验证反例：$f'(0)=\\frac{1}{2}>0$，而 $x\\neq 0$ 时 $f'(x)=2x\\sin\\frac{1}{x}-\\cos\\frac{1}{x}+\\frac{1}{2}$，当 $x\\to 0$ 时 $-\\cos\\frac{1}{x}+\\frac{1}{2}$ 在 $\\left[-\\frac{1}{2},\\frac{3}{2}\\right]$ 间反复变号，故任意小的去心邻域内 $f'(x)$ 有正有负，毫无单调性！只有当 **$f'(x)$ 在 $x_0$ 连续**（例如 $f(x)$ 在 $x_0$ 具有二阶导数）时，才能由极限保号性推出邻域内 $f'(x)>0$ 从而单调递增。",
      "keywords": "f'(x_0)>0 邻域单调 x^2 sin(1/x)+x/2 二阶导 凹凸性"
    },
    {
      "id": "func-c9",
      "ch": "func",
      "section": "（一）函数极限、导数定义经典反例",
      "type": "classic",
      "code": "(9)",
      "tag": "极值与两侧单调性",
      "prompt": "$f(x)$ 在 $x_0$ 的某邻域内有定义，且 $f(x_0)$ 为极小值，则 $f(x)$ 在 $x_0$ 的左侧去心邻域单调递减，在 $x_0$ 的右侧去心邻域单调递增？",
      "counter": "$$f(x)=\\begin{cases}x, & x<0,\\\\ -1, & x=0,\\\\ -x, & x>0.\\end{cases}$$此时 $f(0)$ 为极小值，但在 $0$ 的左侧去心邻域单调递增，右侧去心邻域单调递减。",
      "note": "【注】$f(x)$ 在 $x_0$ 的某邻域内有定义，$f(x)$ 在 $x_0$ 的左侧去心邻域单调递减，在 $x_0$ 的右侧去心邻域单调递增，也不能得到 $f(x_0)$ 为极小值，例如 $f(x)=\\begin{cases}-x, & x<0,\\\\ 1, & x=0,\\\\ x, & x>0.\\end{cases}$",
      "explain": "原命题与【注】中的逆命题均因**缺少连续性**而为**假**！① 在 $x=0$ 处把函数值单独“拽低”到 $-1$，在 $(-1,1)$ 内 $f(x)=-|x|$ 均大于 $-1$，故 $f(0)=-1$ 是极小值，但两侧趋势恰恰是左增右减！② 即使加上连续条件，取 $f(x)=x^2\\left(2+\\sin\\frac{1}{x}\\right)$（$x=0$ 处为 $0$），$f(0)=0$ 仍是严格极小值，但在原点任意去心邻域内依然振荡不单调。③ 【注】里的反例把 $f(0)$ 单独“抬高”到 $1$，虽然左减右增，但 $f(0)=1$ 反而是极大值！因此只有当 $f(x)$ 在 $x_0$ 处**连续**且左减右增时，才能保证 $f(x_0)$ 为极小值（见 2026 数一第 3 题）。",
      "keywords": "极小值 单调递减 单调递增 间断 2026真题"
    },
    {
      "id": "func-e1",
      "ch": "func",
      "section": "（二）真题溯源",
      "type": "exam",
      "code": "例 1",
      "examTag": "2022 数一第 1 题",
      "jump": [
        2022,
        1,
        1
      ],
      "prompt": "已知 $f(x)$ 满足 $\\lim\\limits_{x\\to 1}\\frac{f(x)}{\\ln x}=1$，则（　）.",
      "options": [
        {
          "k": "A",
          "text": "$f(1)=0$",
          "boxed": true
        },
        {
          "k": "B",
          "text": "$\\lim\\limits_{x\\to 1}f(x)=0$",
          "boxed": false
        },
        {
          "k": "C",
          "text": "$f'(1)=1$",
          "boxed": true
        },
        {
          "k": "D",
          "text": "$\\lim\\limits_{x\\to 1}f'(x)=1$",
          "boxed": true
        }
      ],
      "answer": "(B)",
      "counter": [
        {
          "target": "选项 (A) 和 (C)",
          "body": "取 $f(x)=\\begin{cases}\\ln x, & x\\neq 1,\\\\ 1, & x=1.\\end{cases}$"
        },
        {
          "target": "选项 (D)",
          "body": "取 $f(x)=\\ln x + (x-1)^2\\sin\\frac{1}{x-1}\\ (x\\neq 1)$，此时 $\\lim\\limits_{x\\to 1}f'(x)$ 不存在（原 PDF 漏印撇号写成了 $\\lim f(x)$，实为导数极限不存在）。"
        }
      ],
      "explain": "① 极限只与去心邻域有关，根本不涉及 $x=1$ 处的函数值！取单点改值函数 $f(1)=1$、其余为 $\\ln x$，则 $f(1)\\neq 0$ 且在 $x=1$ 不连续从而不可导，直接淘汰 (A)(C)。② 排除 (D)：在 $\\ln x$ 上叠加经典震荡项 $(x-1)^2\\sin\\frac{1}{x-1}$，它在 $\\frac{f(x)}{\\ln x}$ 中除以 $\\ln x\\sim(x-1)$ 后趋于 $0$，不改变题干极限；但求导后多出 $-\\cos\\frac{1}{x-1}$ 导致 $\\lim\\limits_{x\\to 1}f'(x)$ 不存在。③ (B) 正确：$\\lim\\limits_{x\\to 1}f(x)=\\lim\\limits_{x\\to 1}\\left[\\frac{f(x)}{\\ln x}\\cdot\\ln x\\right]=1\\times 0=0$。",
      "keywords": "2022 数一 极限去心邻域 单点改值 导数极限"
    },
    {
      "id": "func-e2",
      "ch": "func",
      "section": "（二）真题溯源",
      "type": "exam",
      "code": "例 2",
      "examTag": "2020 数一第 2 题",
      "jump": [
        2020,
        1,
        2
      ],
      "prompt": "设函数 $f(x)$ 在区间 $(-1,1)$ 内有定义，且 $\\lim\\limits_{x\\to 0}f(x)=0$，则（　）.",
      "options": [
        {
          "k": "A",
          "text": "当 $\\lim\\limits_{x\\to 0}\\frac{f(x)}{\\sqrt{|x|}}=0$ 时，$f(x)$ 在 $x=0$ 处可导",
          "boxed": true
        },
        {
          "k": "B",
          "text": "当 $\\lim\\limits_{x\\to 0}\\frac{f(x)}{x^2}=0$ 时，$f(x)$ 在 $x=0$ 处可导",
          "boxed": true
        },
        {
          "k": "C",
          "text": "当 $f(x)$ 在 $x=0$ 处可导时，$\\lim\\limits_{x\\to 0}\\frac{f(x)}{\\sqrt{|x|}}=0$",
          "boxed": false
        },
        {
          "k": "D",
          "text": "当 $f(x)$ 在 $x=0$ 处可导时，$\\lim\\limits_{x\\to 0}\\frac{f(x)}{x^2}=0$",
          "boxed": true
        }
      ],
      "answer": "(C)",
      "counter": [
        {
          "target": "选项 (A) 和 (B)",
          "body": "令 $f(x)=\\begin{cases}0, & x\\neq 0,\\\\ 1, & x=0.\\end{cases}$ 此时满足 $\\lim\\limits_{x\\to 0}\\frac{f(x)}{\\sqrt{|x|}}=0$ 且 $\\lim\\limits_{x\\to 0}\\frac{f(x)}{x^2}=0$，但 $f(x)$ 在 $x=0$ 处不可导。"
        },
        {
          "target": "选项 (D)",
          "body": "取 $f(x)=x$，$f(x)$ 在 $x=0$ 处可导，而 $\\lim\\limits_{x\\to 0}\\frac{f(x)}{x^2}$ 不存在。"
        }
      ],
      "explain": "这道题把“极限不决定 $f(0)$”考到了极致：① (A)(B) 均只给了去心邻域极限条件，没有说明 $f(0)=0$！用最简单点改值函数 $x\\neq 0$ 为 $0$、$x=0$ 为 $1$，它甚至不连续，一举击穿 (A) 和 (B)（注：即便 $f(0)=0$，(A) 仍错，反例 $f(x)=|x|$）。② (D) 取最简一次函数 $f(x)=x$，可导但 $\\frac{x}{x^2}=\\frac{1}{x}\\to\\infty$。③ (C) 正确：可导必连续，故 $f(0)=\\lim\\limits_{x\\to 0}f(x)=0$，且 $\\lim\\limits_{x\\to 0}\\frac{f(x)}{\\sqrt{|x|}}=\\lim\\limits_{x\\to 0}\\frac{f(x)-f(0)}{x}\\cdot\\frac{x}{\\sqrt{|x|}}=f'(0)\\cdot 0=0$。",
      "keywords": "2020 数一 可导定义 单点改值 f(0)"
    },
    {
      "id": "func-e3",
      "ch": "func",
      "section": "（二）真题溯源",
      "type": "exam",
      "code": "例 3",
      "examTag": "2024 数一第 4 题",
      "jump": [
        2024,
        1,
        4
      ],
      "prompt": "设函数 $f(x)$ 在区间 $(-1,1)$ 上有定义，且 $\\lim\\limits_{x\\to 0}f(x)=0$，则（　）.",
      "options": [
        {
          "k": "A",
          "text": "当 $\\lim\\limits_{x\\to 0}\\frac{f(x)}{x}=m$ 时，$f'(0)=m$",
          "boxed": true
        },
        {
          "k": "B",
          "text": "当 $f'(0)=m$ 时，$\\lim\\limits_{x\\to 0}\\frac{f(x)}{x}=m$",
          "boxed": false
        },
        {
          "k": "C",
          "text": "当 $\\lim\\limits_{x\\to 0}f'(x)=m$ 时，$f'(0)=m$",
          "boxed": true
        },
        {
          "k": "D",
          "text": "当 $f'(0)=m$ 时，$\\lim\\limits_{x\\to 0}f'(x)=m$",
          "boxed": true
        }
      ],
      "answer": "(B)",
      "counter": [
        {
          "target": "选项 (A) 和 (C)",
          "body": "取 $f(x)=\\begin{cases}x, & x\\neq 0,\\\\ 1, & x=0.\\end{cases}$ 此时满足 $\\lim\\limits_{x\\to 0}f(x)=0$、$\\lim\\limits_{x\\to 0}\\frac{f(x)}{x}=1$ 且 $\\lim\\limits_{x\\to 0}f'(x)=1$，但 $f(x)$ 在 $x=0$ 处不可导。"
        },
        {
          "target": "选项 (D)",
          "body": "取 $f(x)=\\begin{cases}x^2\\sin\\frac{1}{x}, & x\\neq 0,\\\\ 0, & x=0.\\end{cases}$ $f'(0)=0$，但 $\\lim\\limits_{x\\to 0}f'(x)$ 不存在。"
        }
      ],
      "explain": "2020 数一第 2 题的姊妹题！① 题干只给 $\\lim\\limits_{x\\to 0}f(x)=0$ 而未给 $f(0)=0$，故只要把 $f(x)=x$ 在 $x=0$ 处改值为 $1$，就有 $\\frac{f(x)}{x}=1$ 与 $f'(x)=1\\ (x\\neq 0)$，但在原点不连续、不可导，同时秒杀 (A)(C)（导数极限定理的前提是 $f(x)$ 在 $x_0$ 连续！）。② (D) 是经典反例 (5) 的直接原样考查：$x^2\\sin\\frac{1}{x}$ 在 $0$ 处可导但导函数极限不存在。③ (B) 正确：若 $f'(0)=m$ 存在，则 $f(x)$ 在 $0$ 处必连续，故 $f(0)=\\lim\\limits_{x\\to 0}f(x)=0$，由导数定义即得 $\\lim\\limits_{x\\to 0}\\frac{f(x)}{x}=\\lim\\limits_{x\\to 0}\\frac{f(x)-f(0)}{x-0}=f'(0)=m$。",
      "keywords": "2024 数一 导数定义 导数极限定理 x^2 sin(1/x)"
    },
    {
      "id": "func-e4",
      "ch": "func",
      "section": "（二）真题溯源",
      "type": "exam",
      "code": "例 4",
      "examTag": "2025 数一第 3 题",
      "jump": [
        2025,
        1,
        3
      ],
      "prompt": "已知函数 $f(x)$ 在区间 $[0,+\\infty)$ 上可导，则（　）.",
      "options": [
        {
          "k": "A",
          "text": "当 $\\lim\\limits_{x\\to+\\infty}f(x)$ 存在时，$\\lim\\limits_{x\\to+\\infty}f'(x)$ 存在",
          "boxed": true
        },
        {
          "k": "B",
          "text": "当 $\\lim\\limits_{x\\to+\\infty}f'(x)$ 存在时，$\\lim\\limits_{x\\to+\\infty}f(x)$ 存在",
          "boxed": true
        },
        {
          "k": "C",
          "text": "当 $\\lim\\limits_{x\\to+\\infty}\\frac{\\int_0^x f(t)\\,\\mathrm{d}t}{x}$ 存在时，$\\lim\\limits_{x\\to+\\infty}f(x)$ 存在",
          "boxed": true
        },
        {
          "k": "D",
          "text": "当 $\\lim\\limits_{x\\to+\\infty}f(x)$ 存在时，$\\lim\\limits_{x\\to+\\infty}\\frac{\\int_0^x f(t)\\,\\mathrm{d}t}{x}$ 存在",
          "boxed": false
        }
      ],
      "answer": "(D)",
      "counter": [
        {
          "target": "选项 (A)",
          "body": "取 $f(x)=\\begin{cases}\\frac{\\sin(x^2)}{x}, & x\\neq 0,\\\\ 0, & x=0.\\end{cases}$ $\\lim\\limits_{x\\to+\\infty}f(x)=0$，但 $\\lim\\limits_{x\\to+\\infty}f'(x)=\\lim\\limits_{x\\to+\\infty}\\left[2\\cos(x^2)-\\frac{1}{x^2}\\sin(x^2)\\right]$ 不存在。"
        },
        {
          "target": "选项 (B)",
          "body": "取 $f(x)=x$，$\\lim\\limits_{x\\to+\\infty}f'(x)=1$，但 $\\lim\\limits_{x\\to+\\infty}f(x)$ 不存在。"
        },
        {
          "target": "选项 (C)",
          "body": "取 $f(x)=\\sin x$，$\\lim\\limits_{x\\to+\\infty}\\frac{\\int_0^x f(t)\\,\\mathrm{d}t}{x}=0$，但 $\\lim\\limits_{x\\to+\\infty}f(x)$ 不存在。"
        }
      ],
      "explain": "三大基础反例完美对应三个错误选项：① (A) 直接套用经典反例 (1)，并在 $x=0$ 处补定义 $f(0)=0$（因为 $\\lim\\limits_{x\\to 0}\\frac{\\sin x^2}{x^2}=1$，它在 $x=0$ 处可导且 $f'(0)=1$，完全满足 $[0,+\\infty)$ 可导！）。② (B) 只需一次函数 $f(x)=x$，斜率恒为 $1$ 但函数趋于 $+\\infty$。③ (C) 考察“平均值的极限存在能否反推原函数极限存在”：取周期振荡函数 $f(x)=\\sin x$，积分 $\\int_0^x\\sin t\\,\\mathrm{d}t=1-\\cos x\\in[0,2]$ 有界，除以 $x$ 必趋于 $0$，但 $\\sin x$ 本身振荡无极限。④ (D) 正确：当 $\\lim\\limits_{x\\to+\\infty}f(x)=A$ 时，由 $\\frac{*}{\\infty}$ 型洛必达法则即得 $\\lim\\limits_{x\\to+\\infty}\\frac{\\int_0^x f(t)\\,\\mathrm{d}t}{x}=\\lim\\limits_{x\\to+\\infty}f(x)=A$。",
      "keywords": "2025 数一 洛必达法则 sin(x^2)/x 积分平均"
    },
    {
      "id": "func-e5",
      "ch": "func",
      "section": "（二）真题溯源",
      "type": "exam",
      "code": "例 5",
      "examTag": "2022 数二第 3 题",
      "jump": [
        2022,
        2,
        3
      ],
      "prompt": "设函数 $f(x)$ 在 $x=x_0$ 处具有 $2$ 阶导数，则（　）.",
      "options": [
        {
          "k": "A",
          "text": "当 $f(x)$ 在 $x_0$ 的某邻域内单调增加时，$f'(x_0)>0$",
          "boxed": true
        },
        {
          "k": "B",
          "text": "当 $f'(x_0)>0$ 时，$f(x)$ 在 $x_0$ 的某邻域内单调增加",
          "boxed": false
        },
        {
          "k": "C",
          "text": "当 $f(x)$ 在 $x_0$ 的某邻域内是凹函数时，$f''(x_0)>0$",
          "boxed": true
        },
        {
          "k": "D",
          "text": "当 $f''(x_0)>0$ 时，$f(x)$ 在 $x_0$ 的某邻域内是凹函数",
          "boxed": true
        }
      ],
      "answer": "(B)",
      "counter": [
        {
          "target": "选项 (A)",
          "body": "取 $f(x)=x^3$，$f(x)$ 在 $0$ 的某邻域内单调增加，但 $f'(0)=0$；"
        },
        {
          "target": "选项 (C)",
          "body": "取 $f(x)=x^4$，$f(x)$ 在 $0$ 的某邻域内为凹函数，但 $f''(0)=0$；"
        },
        {
          "target": "选项 (D)",
          "body": "取 $f(x)=\\begin{cases}x^2+4x^4\\sin\\frac{1}{x}, & x\\neq 0,\\\\ 0, & x=0.\\end{cases}$ 此时 $f'(x)=\\begin{cases}2x+16x^3\\sin\\frac{1}{x}-4x^2\\cos\\frac{1}{x}, & x\\neq 0,\\\\ 0, & x=0.\\end{cases}$ $f''(0)=2$，但 $\\lim\\limits_{x\\to 0}f''(x)$ 不存在，$f(x)$ 在 $0$ 的某邻域都没有凹凸性。"
        }
      ],
      "explain": "极佳的“审题陷阱”真题！为什么本题 (B) 竟然是对的，而经典反例 (8) 里说 $f'(x_0)>0$ 推不出邻域单调？差别就在题干条件：**“在 $x=x_0$ 处具有 2 阶导数”**！① 具有 $2$ 阶导数意味着 $f'(x)$ 在 $x_0$ 处可导，从而 **$f'(x)$ 在 $x_0$ 处连续**！于是 $f'(x_0)>0$ 由极限保号性推出在 $x_0$ 某邻域内恒有 $f'(x)>0$，故 $f(x)$ 单调增加，(B) 正确！② 但题干没说 $f''(x)$ 在 $x_0$ 连续（甚至没保证去心邻域内存在二阶导），于是把反例 (8) 积分升高两阶得到 $x^2+4x^4\\sin\\frac{1}{x}$，其二阶导在 $x\\neq 0$ 含 $-4\\sin\\frac{1}{x}$ 项在 $[-2,6]$ 反复变号，故 (D) 错！③ (A)(C) 分别用 $x^3$ 和 $x^4$ 秒排。",
      "keywords": "2022 数二 二阶导数 保号性 凹凸性 x^2+4x^4 sin(1/x)"
    },
    {
      "id": "func-e6",
      "ch": "func",
      "section": "（二）真题溯源",
      "type": "exam",
      "code": "例 6",
      "examTag": "2026 数一第 3 题 / 数二第 5 题",
      "jump": [
        2026,
        1,
        3
      ],
      "prompt": "设函数 $f(x)$ 在区间 $[-1,1]$ 上有定义，则（　）.",
      "options": [
        {
          "k": "A",
          "text": "当 $f(x)$ 在 $(-1,0)$ 上单调递减，在 $(0,1)$ 上单调递增时，$f(0)$ 为极小值",
          "boxed": true
        },
        {
          "k": "B",
          "text": "当 $f(0)$ 为极小值时，$f(x)$ 在 $(-1,0)$ 上单调递减，在 $(0,1)$ 上单调递增",
          "boxed": true
        },
        {
          "k": "C",
          "text": "当 $f(x)$ 的图象在 $[-1,1]$ 上为凹的时，$\\frac{f(x)-f(1)}{x-1}$ 在 $[-1,1)$ 上单调递增",
          "boxed": false
        },
        {
          "k": "D",
          "text": "当 $\\frac{f(x)-f(1)}{x-1}$ 在 $[-1,1)$ 上单调递增时，$f(x)$ 的图象在 $[-1,1]$ 上是凹的",
          "boxed": false
        }
      ],
      "answer": "(C)",
      "counter": [
        {
          "target": "选项 (A)",
          "body": "取 $f(x)=\\begin{cases}-x, & x<0,\\\\ 1, & x=0,\\\\ x, & x>0.\\end{cases}$ 此时 $f(0)=1$ 为极大值。"
        },
        {
          "target": "选项 (B)",
          "body": "取 $f(x)=\\begin{cases}x, & x<0,\\\\ -1, & x=0,\\\\ -x, & x>0.\\end{cases}$ 此时 $f(0)=-1$ 为极小值，但在 $(-1,0)$ 上单调递增，在 $(0,1)$ 上单调递减。"
        }
      ],
      "explain": "2026 年最新真题直接命中经典反例 (9)！① (A)(B) 均因题干只给“有定义”、不保证连续，直接套用单点改值的分段直线反例即可瞬间排除。② 补充排除 (D)：$\\frac{f(x)-f(1)}{x-1}$ 的几何意义是曲线上动点 $(x,f(x))$ 与右端点 $(1,f(1))$ 连线的割线斜率，它单增仅约束了“相对右端点的割线斜率”，例如在 $[-1,1)$ 上稍作局部小凸起但仍保持低于右侧割线（或取分段函数在内部微凸），并不能保证任意两点的割线都在图像上方。③ (C) 正确：凹函数的经典等价割线斜率性质——对任意 $x_1<x_2<1$，点 $(x_2,f(x_2))$ 位于 $(x_1,f(x_1))$ 与 $(1,f(1))$ 连线下方，直接推出 $\\frac{f(x_1)-f(1)}{x_1-1}\\le\\frac{f(x_2)-f(1)}{x_2-1}$。",
      "keywords": "2026 数一 数二 极小值 凹函数 割线斜率"
    },
    {
      "id": "multi-c1",
      "ch": "multi",
      "section": "（一）多元函数经典反例",
      "type": "classic",
      "code": "①",
      "tag": "连续但不可偏导/不可微",
      "prompt": "二元函数在某点**连续，但不可偏导、不可微**的经典反例是什么？",
      "counter": "$$f(x,y) = |x| + |y|$$",
      "explain": "在原点 $(0,0)$ 处：$\\lim\\limits_{(x,y)\\to(0,0)}(|x|+|y|)=0=f(0,0)$，故连续；但固定 $y=0$ 时 $f(x,0)=|x|$ 在 $x=0$ 处不可导，故 $f'_x(0,0)$ 不存在（同理 $f'_y(0,0)$ 也不存在），从而更不可微。几何上是一个倒立的四棱锥尖角。",
      "keywords": "连续 不可偏导 不可微 |x|+|y|"
    },
    {
      "id": "multi-c2",
      "ch": "multi",
      "section": "（一）多元函数经典反例",
      "type": "classic",
      "code": "②",
      "tag": "连续但方向导数不存在",
      "prompt": "二元函数在某点**连续，但方向导数不存在**的经典反例是什么？",
      "counter": "$$f(x,y) = \\sqrt{|x| + |y|}$$",
      "explain": "在原点 $(0,0)$ 处显然连续；沿任意单位方向 $\\mathbf{l}=(\\cos\\alpha,\\sin\\alpha)$ 计算方向导数：$\\lim\\limits_{t\\to 0^+}\\frac{f(t\\cos\\alpha,t\\sin\\alpha)-f(0,0)}{t}=\\lim\\limits_{t\\to 0^+}\\frac{\\sqrt{|\\cos\\alpha|+|\\sin\\alpha|}}{\\sqrt{t}}=+\\infty$，因此在所有方向上方向导数均不存在！注意对比 $\\sqrt{x^2+y^2}$：后者有方向导数（恒为 $1$），而这里加了根号套绝对值把次数降到了 $1/2$ 次，导致所有方向都出现竖直切线。",
      "keywords": "连续 方向导数不存在 sqrt(|x|+|y|)"
    },
    {
      "id": "multi-c3",
      "ch": "multi",
      "section": "（一）多元函数经典反例",
      "type": "classic",
      "code": "③",
      "tag": "可偏导但不连续",
      "prompt": "二元函数在某点**可偏导，但不连续、方向导数不存在、不可微**的经典反例是什么？",
      "counter": "$$f(x,y)=\\begin{cases}1, & xy=0,\\\\ 0, & xy\\neq 0.\\end{cases}$$",
      "explain": "这是一个只在两条坐标轴上取 $1$、其余象限全取 $0$ 的“十字架”函数（另一等价常见写法是 $\\frac{xy}{x^2+y^2}$ 在原点补 $0$）：① 沿 $x$ 轴（$y=0$）函数恒为 $1$，故 $f'_x(0,0)=0$；沿 $y$ 轴恒为 $1$，故 $f'_y(0,0)=0$，两个偏导数都存在！② 沿 $y=x$ 趋于原点时 $f(x,x)=0\\neq 1=f(0,0)$，故不连续，从而不可微；沿非坐标轴方向 $\\frac{f(t\\cos\\alpha,t\\sin\\alpha)-f(0,0)}{t}=\\frac{-1}{t}\\to-\\infty$，方向导数也不存在。核心教训：一元函数“可导必连续”，但多元函数**偏导存在推不出连续**！",
      "keywords": "可偏导 不连续 不可微 十字架函数 xy=0"
    },
    {
      "id": "multi-c4",
      "ch": "multi",
      "section": "（一）多元函数经典反例",
      "type": "classic",
      "code": "④",
      "tag": "全方向导数存在但不连续",
      "prompt": "二元函数在某点**所有方向的方向导数都存在，但不连续**的经典反例是什么？",
      "counter": "$$f(x,y)=\\begin{cases}\\dfrac{x^2 y}{x^4+y^2}, & (x,y)\\neq(0,0),\\\\[6pt] 0, & (x,y)=(0,0).\\end{cases}$$",
      "explain": "超级经典的“抛物线陷阱”函数！① 沿任意直线方向 $\\mathbf{l}=(\\cos\\alpha,\\sin\\alpha)$：若 $\\sin\\alpha=0$（沿 $x$ 轴），$f(t,0)=0$，方向导数为 $0$；若 $\\sin\\alpha\\neq 0$，$\\lim\\limits_{t\\to 0^+}\\frac{t^3\\cos^2\\alpha\\sin\\alpha}{t(t^4\\cos^4\\alpha+t^2\\sin^2\\alpha)}=\\lim\\limits_{t\\to 0^+}\\frac{\\cos^2\\alpha\\sin\\alpha}{t^2\\cos^4\\alpha+\\sin^2\\alpha}=\\frac{\\cos^2\\alpha}{\\sin\\alpha}$，故**所有方向的方向导数都存在**（且偏导数均为 $0$）！② 但若沿抛物线 $y=x^2$ 趋近原点，$f(x,x^2)=\\frac{x^4}{x^4+x^4}=\\frac{1}{2}\\neq 0=f(0,0)$，故在原点**不连续**！说明“所有方向导数存在”也推不出连续！",
      "keywords": "所有方向导数存在 不连续 x^2y/(x^4+y^2) 抛物线"
    },
    {
      "id": "multi-c5",
      "ch": "multi",
      "section": "（一）多元函数经典反例",
      "type": "classic",
      "code": "⑤",
      "tag": "全方向导数存在但不可偏导/不可微",
      "prompt": "二元函数在某点**所有方向的方向导数都存在，但不可偏导、不可微**的经典反例是什么？",
      "counter": "$$f(x,y) = \\sqrt{x^2 + y^2}$$",
      "explain": "圆锥面 $z=\\sqrt{x^2+y^2}$ 在顶点 $(0,0)$ 处的经典性质：① 沿任意单位方向 $\\mathbf{l}=(\\cos\\alpha,\\sin\\alpha)$，注意方向导数中 $t\\to 0^+$ 是单侧射线：$\\lim\\limits_{t\\to 0^+}\\frac{\\sqrt{(t\\cos\\alpha)^2+(t\\sin\\alpha)^2}-0}{t}=\\lim\\limits_{t\\to 0^+}\\frac{t}{t}=1$，即**所有方向的方向导数都存在且等于 $1$**！② 但偏导数是双向极限：$f(x,0)=|x|$ 在 $x=0$ 处左导数 $-1\\neq$ 右导数 $+1$，故 $f'_x(0,0)$、$f'_y(0,0)$ 均不存在，更不可微！这与很多人误以为“方向导数存在 $\\Rightarrow$ 偏导存在”恰恰相反！",
      "keywords": "圆锥面 sqrt(x^2+y^2) 方向导数存在 不可偏导 单侧极限"
    },
    {
      "id": "multi-c6",
      "ch": "multi",
      "section": "（一）多元函数经典反例",
      "type": "classic",
      "code": "⑥",
      "tag": "可微但偏导数不连续",
      "prompt": "二元函数在某点**可微，但偏导数不连续**的经典反例是什么？",
      "counter": "$$f(x,y)=\\begin{cases}x^2\\sin\\frac{1}{x}, & x\\neq 0,\\\\ 0, & x=0.\\end{cases}$$",
      "explain": "把一元“可导但导函数不连续”的头号反例直接搬到二元里，是最省事的做法！① 在 $(0,0)$ 处容易算出 $f'_x(0,0)=0,\\ f'_y(0,0)=0$；② 验证可微性：$\\lim\\limits_{(x,y)\\to(0,0)}\\frac{f(x,y)-f(0,0)-0\\cdot x-0\\cdot y}{\\sqrt{x^2+y^2}}=\\lim\\limits_{(x,y)\\to(0,0)}\\frac{x^2}{\\sqrt{x^2+y^2}}\\sin\\frac{1}{x}=0$（因 $\\frac{x^2}{\\sqrt{x^2+y^2}}\\le |x|\\to 0$），故在 $(0,0)$ 可微！③ 但 $x\\neq 0$ 时 $f'_x(x,y)=2x\\sin\\frac{1}{x}-\\cos\\frac{1}{x}$ 在 $(0,0)$ 极限不存在，故偏导数 $f'_x$ 不连续。（对称形式还可取 $(x^2+y^2)\\sin\\frac{1}{\\sqrt{x^2+y^2}}$。）",
      "keywords": "可微 偏导数不连续 x^2 sin(1/x)"
    },
    {
      "id": "multi-e1",
      "ch": "multi",
      "section": "（二）真题溯源",
      "type": "exam",
      "code": "例 1",
      "examTag": "2012 数一第 3 题",
      "jump": [
        2012,
        1,
        3
      ],
      "prompt": "如果函数 $f(x,y)$ 在点 $(0,0)$ 处连续，那么下列命题正确的是（　）.",
      "options": [
        {
          "k": "A",
          "text": "若极限 $\\lim\\limits_{\\substack{x\\to 0\\\\y\\to 0}}\\frac{f(x,y)}{|x|+|y|}$ 存在，则 $f(x,y)$ 在点 $(0,0)$ 处可微",
          "boxed": true
        },
        {
          "k": "B",
          "text": "若极限 $\\lim\\limits_{\\substack{x\\to 0\\\\y\\to 0}}\\frac{f(x,y)}{x^2+y^2}$ 存在，则 $f(x,y)$ 在点 $(0,0)$ 处可微",
          "boxed": false
        },
        {
          "k": "C",
          "text": "若 $f(x,y)$ 在点 $(0,0)$ 处可微，则极限 $\\lim\\limits_{\\substack{x\\to 0\\\\y\\to 0}}\\frac{f(x,y)}{|x|+|y|}$ 存在",
          "boxed": true
        },
        {
          "k": "D",
          "text": "若 $f(x,y)$ 在点 $(0,0)$ 处可微，则极限 $\\lim\\limits_{\\substack{x\\to 0\\\\y\\to 0}}\\frac{f(x,y)}{x^2+y^2}$ 存在",
          "boxed": true
        }
      ],
      "answer": "(B)",
      "counter": [
        {
          "target": "选项 (A)",
          "body": "取 $f(x,y)=|x|+|y|$，$\\lim\\limits_{\\substack{x\\to 0\\\\y\\to 0}}\\frac{f(x,y)}{|x|+|y|}=1$ 存在，但在点 $(0,0)$ 处不可微。"
        },
        {
          "target": "选项 (C) 和 (D)",
          "body": "取 $f(x,y)=1$，它处处可微，而极限 $\\lim\\limits_{\\substack{x\\to 0\\\\y\\to 0}}\\frac{f(x,y)}{|x|+|y|}$ 与 $\\lim\\limits_{\\substack{x\\to 0\\\\y\\to 0}}\\frac{f(x,y)}{x^2+y^2}$ 均不存在。"
        }
      ],
      "explain": "经典反例直接秒杀！① (A) 看到分母 $|x|+|y|$ 立刻反射出经典反例 ① $f(x,y)=|x|+|y|$，商恒为 $1$ 极限存在，却不可微！② (C)(D) 抓住题干没说 $f(0,0)=0$，直接取常函数 $f(x,y)=1$（处处可微），分子为 $1$、分母趋于 $0$，两个极限均为 $\\infty$ 不存在！③ 为什么 (B) 正确：设 $\\lim\\limits_{(x,y)\\to(0,0)}\\frac{f(x,y)}{x^2+y^2}=A$，由连续性必有 $f(0,0)=0$；进而 $\\frac{f(x,y)-f(0,0)-0\\cdot x-0\\cdot y}{\\sqrt{x^2+y^2}}=\\frac{f(x,y)}{x^2+y^2}\\cdot\\sqrt{x^2+y^2}\\to A\\cdot 0=0$，符合可微定义（$A_x=A_y=0$），故一定可微！",
      "keywords": "2012 数一 二元可微定义 |x|+|y| 常函数"
    },
    {
      "id": "series-c1",
      "ch": "series",
      "section": "（一）无穷级数经典反例",
      "type": "classic",
      "code": "①",
      "tag": "常用正项级数",
      "prompt": "考研中常用的正项级数反例有哪些？（涵盖 $p$-级数、对数临界级数与发散级数）",
      "counter": "$$\\sum_{n=1}^{\\infty}\\frac{1}{n},\\quad \\sum_{n=1}^{\\infty}\\frac{1}{n^2},\\quad \\sum_{n=1}^{\\infty}\\frac{1}{\\sqrt{n}},\\quad \\sum_{n=2}^{\\infty}\\frac{1}{\\ln^a n}\\ (a>0),\\quad \\sum_{n=2}^{\\infty}\\frac{1}{n\\ln n},\\quad \\sum_{n=2}^{\\infty}\\frac{1}{n\\ln^2 n},\\quad \\sum_{n=1}^{\\infty}n,\\quad \\sum_{n=1}^{\\infty}1,\\quad \\ldots$$",
      "explain": "牢记这批正项级数的“敛散性阶梯”：发散的包括 $\\sum 1$、$\\sum n$、$\\sum\\frac{1}{\\sqrt{n}}$、$\\sum\\frac{1}{\\ln^a n}\\ (a>0)$、调和级数 $\\sum\\frac{1}{n}$ 以及更慢发散的 $\\sum\\frac{1}{n\\ln n}$；收敛的包括 $\\sum\\frac{1}{n^2}$ 以及贴近发散边界的**明星反例 $\\sum_{n=2}^\\infty\\frac{1}{n\\ln^2 n}$**（收敛但对任何 $p>1$ 都有 $n^p\\cdot\\frac{1}{n\\ln^2 n}=\\frac{n^{p-1}}{\\ln^2 n}\\to+\\infty$，专克“正项级数收敛 $\\Rightarrow$ 存在 $p>1$ 使 $n^p a_n$ 收敛”，见 2013 数三第 4 题！）。",
      "keywords": "正项级数 调和级数 p级数 n ln^2 n 临界级数"
    },
    {
      "id": "series-c2",
      "ch": "series",
      "section": "（一）无穷级数经典反例",
      "type": "classic",
      "code": "②",
      "tag": "常用交错级数",
      "prompt": "考研中常用的交错级数反例有哪些？（区分发散、条件收敛与绝对收敛）",
      "counter": "$$\\sum_{n=1}^{\\infty}(-1)^n,\\quad \\sum_{n=1}^{\\infty}(-1)^n\\frac{1}{n},\\quad \\sum_{n=1}^{\\infty}(-1)^n\\frac{1}{n^2},\\quad \\sum_{n=1}^{\\infty}(-1)^n\\frac{1}{\\sqrt{n}},\\quad \\sum_{n=2}^{\\infty}\\frac{(-1)^n}{n\\ln n},\\quad \\sum_{n=2}^{\\infty}\\frac{(-1)^n}{n\\ln^2 n},\\quad \\ldots$$",
      "explain": "按敛散程度分类记忆：① 发散：$\\sum(-1)^n$（一般项不趋于 $0$，加括号 $\\sum(u_{2n-1}+u_{2n})=\\sum 0$ 却收敛，专排加括号反推原级数收敛）；② 条件收敛：$\\sum(-1)^n\\frac{1}{n}$（交错调和级数，最常用）、$\\sum(-1)^n\\frac{1}{\\sqrt{n}}$（平方后 $\\sum u_n^2=\\sum\\frac{1}{n}$ 发散，专排“$\\sum u_n$ 收敛 $\\Rightarrow \\sum u_n^2$ 收敛”）、$\\sum\\frac{(-1)^n}{n\\ln n}$；③ 绝对收敛：$\\sum(-1)^n\\frac{1}{n^2}$、$\\sum\\frac{(-1)^n}{n\\ln^2 n}$。",
      "keywords": "交错级数 条件收敛 绝对收敛 交错调和级数"
    },
    {
      "id": "series-c3",
      "ch": "series",
      "section": "（一）无穷级数经典反例",
      "type": "classic",
      "code": "③",
      "tag": "零级数",
      "prompt": "除了正项级数与交错级数，还有一个最容易被忽略但威力极大的“退化”级数反例是什么？",
      "counter": "$$\\sum_{n=1}^{\\infty} 0$$",
      "explain": "不要小看 $u_n\\equiv 0$！当题干没有要求 $u_n\\neq 0$（只说 $\\sum u_n$ 绝对收敛或收敛）时，直接令 $u_n=0$ 可以让所有乘积项 $u_n v_n\\equiv 0$（当然绝对收敛，立刻排掉“条件收敛”或“发散”选项），同时让 $u_n+v_n=v_n$ 直接把两个级数的耦合拆开（见 2019 数三第 4 题，令 $u_n=0$ 一秒降维打击！）。",
      "keywords": "零级数 u_n=0 绝对收敛 降维反例"
    },
    {
      "id": "series-e1",
      "ch": "series",
      "section": "（二）真题溯源",
      "type": "exam",
      "code": "例 1",
      "examTag": "2011 数三第 3 题",
      "jump": [
        2011,
        3,
        3
      ],
      "prompt": "设 $\\{u_n\\}$ 是数列，则下列命题正确的是（　）.",
      "options": [
        {
          "k": "A",
          "text": "若 $\\sum\\limits_{n=1}^{\\infty}u_n$ 收敛，则 $\\sum\\limits_{n=1}^{\\infty}(u_{2n-1}+u_{2n})$ 收敛",
          "boxed": false
        },
        {
          "k": "B",
          "text": "若 $\\sum\\limits_{n=1}^{\\infty}(u_{2n-1}+u_{2n})$ 收敛，则 $\\sum\\limits_{n=1}^{\\infty}u_n$ 收敛",
          "boxed": true
        },
        {
          "k": "C",
          "text": "若 $\\sum\\limits_{n=1}^{\\infty}u_n$ 收敛，则 $\\sum\\limits_{n=1}^{\\infty}(u_{2n-1}-u_{2n})$ 收敛",
          "boxed": true
        },
        {
          "k": "D",
          "text": "若 $\\sum\\limits_{n=1}^{\\infty}(u_{2n-1}-u_{2n})$ 收敛，则 $\\sum\\limits_{n=1}^{\\infty}u_n$ 收敛",
          "boxed": true
        }
      ],
      "answer": "(A)",
      "counter": [
        {
          "target": "选项 (B)",
          "body": "取 $u_n=(-1)^n$，$\\sum\\limits_{n=1}^{\\infty}(u_{2n-1}+u_{2n})=\\sum\\limits_{n=1}^\\infty 0$ 收敛，但原级数发散。"
        },
        {
          "target": "选项 (C)",
          "body": "取交错调和级数 $u_n=(-1)^n\\frac{1}{n}$，$\\sum\\limits_{n=1}^{\\infty}u_n$ 收敛，但 $\\sum\\limits_{n=1}^{\\infty}(u_{2n-1}-u_{2n})=-\\sum\\limits_{n=1}^\\infty\\left(\\frac{1}{2n-1}+\\frac{1}{2n}\\right)=-\\sum\\limits_{k=1}^\\infty\\frac{1}{k}$ 发散。"
        },
        {
          "target": "选项 (D)",
          "body": "取 $u_n=1$，$\\sum\\limits_{n=1}^{\\infty}(u_{2n-1}-u_{2n})=\\sum\\limits_{n=1}^\\infty 0$ 收敛，但 $\\sum\\limits_{n=1}^{\\infty}u_n$ 发散。"
        }
      ],
      "explain": "级数加括号性质的教科书级真题！① (A) 正确：收敛级数任意加括号仍收敛且和不变（新级数部分和 $S_{2n}$ 是原部分和 $\\{S_k\\}$ 的子列）。② (B) 加括号收敛不能拆括号：用 $u_n=(-1)^n$ 使相邻两项抵消成 $0$。③ (C) 把偶数项变号后，交错调和级数所有项变成同号（全负），即发散的调和级数！④ (D) $u_{2n-1}-u_{2n}=0$ 只要取常数列 $u_n=1$ 即可抵消成 $0$，而原级数 $\\sum 1$ 发散。",
      "keywords": "2011 数三 加括号 交错调和级数 奇偶项"
    },
    {
      "id": "series-e2",
      "ch": "series",
      "section": "（二）真题溯源",
      "type": "exam",
      "code": "例 2",
      "examTag": "2013 数三第 4 题",
      "jump": [
        2013,
        3,
        4
      ],
      "prompt": "设 $\\{a_n\\}$ 为正项数列，下列选项正确的是（　）.",
      "options": [
        {
          "k": "A",
          "text": "若 $a_n>a_{n+1}$，则 $\\sum\\limits_{n=1}^{\\infty}(-1)^{n-1}a_n$ 收敛",
          "boxed": true
        },
        {
          "k": "B",
          "text": "若 $\\sum\\limits_{n=1}^{\\infty}(-1)^{n-1}a_n$ 收敛，则 $a_n>a_{n+1}$",
          "boxed": true
        },
        {
          "k": "C",
          "text": "若 $\\sum\\limits_{n=1}^{\\infty}a_n$ 收敛，则存在常数 $p>1$，使 $\\lim\\limits_{n\\to\\infty}n^p a_n$ 存在",
          "boxed": true
        },
        {
          "k": "D",
          "text": "若存在常数 $p>1$，使 $\\lim\\limits_{n\\to\\infty}n^p a_n$ 存在，则 $\\sum\\limits_{n=1}^{\\infty}a_n$ 收敛",
          "boxed": false
        }
      ],
      "answer": "(D)",
      "counter": [
        {
          "target": "选项 (A)",
          "body": "取 $a_n = 1 + \\frac{1}{n}$（单调递减但不趋于 $0$，交错级数发散）。"
        },
        {
          "target": "选项 (B)",
          "body": "取 $a_n = \\frac{1}{n+(-1)^{n+1}}$，$\\sum\\limits_{n=1}^{\\infty}(-1)^{n-1}a_n$ 收敛，但不满足 $a_n>a_{n+1}$。"
        },
        {
          "target": "选项 (C)",
          "body": "取 $a_n = \\frac{1}{(n+1)\\ln^2(n+1)}$，$\\sum\\limits_{n=1}^{\\infty}a_n$ 收敛，但对任意常数 $p>1$，$\\lim\\limits_{n\\to\\infty}n^p a_n = +\\infty$ 发散。"
        }
      ],
      "explain": "三枚高含金量反例！① (A) 莱布尼茨审敛法需要“单减”且“$\\lim a_n=0$”两个条件，缺了趋于 $0$，取 $a_n=1+\\frac{1}{n}$ 即可。② (B) 莱布尼茨条件是充分非必要条件！构造 $a_n=\\frac{1}{n+(-1)^{n+1}}$，展开前几项为 $\\frac{1}{2},1,\\frac{1}{4},\\frac{1}{3},\\frac{1}{6},\\frac{1}{5},\\ldots$（本质上是把交错调和级数相邻两项对调，依然收敛于 $-\\ln 2$，但显然不单调；更简单的反例是直接取绝对收敛的非单调数列如 $a_{2k-1}=\\frac{1}{k^2}, a_{2k}=\\frac{2}{k^2}$）。③ (C) 直接调用经典正项级数反例 $\\frac{1}{(n+1)\\ln^2(n+1)}$，由积分判别法收敛，但乘任何 $n^p\\ (p>1)$ 后幂函数碾压对数函数而趋于 $+\\infty$！④ (D) 正确：若 $\\lim n^p a_n=c\\ge 0$，则由比较审敛法（极限形式），因 $\\sum\\frac{1}{n^p}\\ (p>1)$ 收敛，必有 $\\sum a_n$ 收敛。",
      "keywords": "2013 数三 莱布尼茨审敛法 比较审敛法 n ln^2 n"
    },
    {
      "id": "series-e3",
      "ch": "series",
      "section": "（二）真题溯源",
      "type": "exam",
      "code": "例 3",
      "examTag": "2019 数一第 3 题",
      "jump": [
        2019,
        1,
        3
      ],
      "prompt": "设 $\\{u_n\\}$ 是单调增加的有界数列，则下列级数中收敛的是（　）.",
      "options": [
        {
          "k": "A",
          "text": "$\\sum\\limits_{n=1}^{\\infty}\\frac{u_n}{n}$",
          "boxed": true
        },
        {
          "k": "B",
          "text": "$\\sum\\limits_{n=1}^{\\infty}(-1)^n\\frac{1}{u_n}$",
          "boxed": true
        },
        {
          "k": "C",
          "text": "$\\sum\\limits_{n=1}^{\\infty}\\left(1-\\frac{u_n}{u_{n+1}}\\right)$",
          "boxed": true
        },
        {
          "k": "D",
          "text": "$\\sum\\limits_{n=1}^{\\infty}(u_{n+1}^2-u_n^2)$",
          "boxed": false
        }
      ],
      "answer": "(D)",
      "counter": [
        {
          "target": "选项 (A)",
          "body": "取 $u_n = 1 - \\frac{1}{n}$，$\\sum\\limits_{n=1}^{\\infty}\\frac{u_n}{n}$ 发散。"
        },
        {
          "target": "选项 (B)",
          "body": "取 $u_n = 1 - \\frac{1}{n+1}$，$\\lim\\limits_{n\\to\\infty}\\left|(-1)^n\\frac{1}{u_n}\\right|=\\lim\\limits_{n\\to\\infty}\\frac{n+1}{n}=1\\neq 0$，所以 $\\sum\\limits_{n=1}^{\\infty}(-1)^n\\frac{1}{u_n}$ 发散。"
        },
        {
          "target": "选项 (C)",
          "body": "取 $u_n = -\\frac{1}{n}$，$\\sum\\limits_{n=1}^{\\infty}\\left(1-\\frac{u_n}{u_{n+1}}\\right)=\\sum\\limits_{n=1}^{\\infty}\\left(1-\\frac{n+1}{n}\\right)=\\sum\\limits_{n=1}^{\\infty}\\left(-\\frac{1}{n}\\right)$ 发散。"
        }
      ],
      "explain": "直接套用第一章经典反例 ③ 中的单调递增有界数列！① (A) 取 $u_n=1-\\frac{1}{n}\\to 1$（或最简常数列 $u_n=1$），$\\frac{u_n}{n}\\sim\\frac{1}{n}$ 发散。② (B) 要保证分母 $u_n\\neq 0$，取 $u_n=1-\\frac{1}{n+1}$（或 $u_n=1$），一般项绝对值趋于 $1\\neq 0$，由必要条件即发散。③ (C) 是最妙的一步：若只想到正数列 $u_n>0$ 且 $u_n\\to A>0$，则会发现 (C) 竟然收敛（因为 $1-\\frac{u_n}{u_{n+1}}=\\frac{u_{n+1}-u_n}{u_{n+1}}\\le\\frac{u_{n+1}-u_n}{u_1}$ 裂项收敛）！但题干**没说 $u_n>0$**，取**负数列 $u_n=-\\frac{1}{n}\\to 0$**，分母趋于 $0$ 瞬间炸成 $-\\frac{1}{n}$ 调和发散！④ (D) 正确：部分和裂项相消为 $S_n=u_{n+1}^2-u_1^2$，因 $\\{u_n\\}$ 单调有界必收敛于 $A$，故 $S_n\\to A^2-u_1^2$ 收敛。",
      "keywords": "2019 数一 单调递增有界 -1/n 裂项相消"
    },
    {
      "id": "series-e4",
      "ch": "series",
      "section": "（二）真题溯源",
      "type": "exam",
      "code": "例 4",
      "examTag": "2019 数三第 4 题",
      "jump": [
        2019,
        3,
        4
      ],
      "prompt": "若级数 $\\sum\\limits_{n=1}^{\\infty}nu_n$ 绝对收敛，$\\sum\\limits_{n=1}^{\\infty}\\frac{v_n}{n}$ 条件收敛，则（　）.",
      "options": [
        {
          "k": "A",
          "text": "$\\sum\\limits_{n=1}^{\\infty}u_n v_n$ 条件收敛",
          "boxed": true
        },
        {
          "k": "B",
          "text": "$\\sum\\limits_{n=1}^{\\infty}u_n v_n$ 绝对收敛",
          "boxed": false
        },
        {
          "k": "C",
          "text": "$\\sum\\limits_{n=1}^{\\infty}(u_n+v_n)$ 收敛",
          "boxed": true
        },
        {
          "k": "D",
          "text": "$\\sum\\limits_{n=1}^{\\infty}(u_n+v_n)$ 发散",
          "boxed": true
        }
      ],
      "answer": "(B)",
      "counter": [
        {
          "target": "选项 (A) 和 (C)",
          "body": "取 $u_n=0,\\ v_n=(-1)^n$，则 $\\sum\\limits_{n=1}^{\\infty}u_n v_n=\\sum 0$ 绝对收敛（排 A），$\\sum\\limits_{n=1}^{\\infty}(u_n+v_n)=\\sum(-1)^n$ 发散（排 C）。"
        },
        {
          "target": "选项 (D)",
          "body": "取 $u_n=0,\\ v_n=\\frac{(-1)^n}{\\ln(n+1)}$，满足 $\\sum\\frac{v_n}{n}=\\sum\\frac{(-1)^n}{n\\ln(n+1)}$ 条件收敛，而 $\\sum\\limits_{n=1}^{\\infty}(u_n+v_n)=\\sum\\limits_{n=1}^\\infty\\frac{(-1)^n}{\\ln(n+1)}$ 收敛（排 D）。"
        }
      ],
      "explain": "零级数反例 ③ 的封神之战！① 直接取 $u_n\\equiv 0$，$\\sum nu_n=\\sum 0$ 显然绝对收敛，并且瞬间把 $\\sum u_n v_n$ 变成 $\\sum 0$（绝对收敛，排 (A)）、把 $\\sum(u_n+v_n)$ 简化为 $\\sum v_n$！② 再挑两个 $v_n$ 满足 $\\sum\\frac{v_n}{n}$ 条件收敛：取 $v_n=(-1)^n$（$\\sum\\frac{(-1)^n}{n}$ 条件收敛），但 $\\sum v_n$ 发散，排 (C)；取 $v_n=\\frac{(-1)^n}{\\ln(n+1)}$（$\\sum\\frac{(-1)^n}{n\\ln(n+1)}$ 条件收敛，因为 $\\sum\\frac{1}{n\\ln(n+1)}$ 发散），而 $\\sum v_n$ 由莱布尼茨判别法收敛，排 (D)！③ 为什么 (B) 正确：$\\sum\\frac{v_n}{n}$ 收敛 $\\Rightarrow \\lim\\frac{v_n}{n}=0 \\Rightarrow$ 当 $n$ 充分大时 $\\left|\\frac{v_n}{n}\\right|<1$，于是 $|u_n v_n|=|nu_n|\\cdot\\left|\\frac{v_n}{n}\\right|\\le |nu_n|$，由比较判别法即得 $\\sum u_n v_n$ 绝对收敛！",
      "keywords": "2019 数三 零级数 u_n=0 绝对收敛 条件收敛"
    },
    {
      "id": "linalg-m1",
      "ch": "linalg",
      "section": "（一）矩阵经典反例&特例",
      "type": "classic",
      "code": "(1)",
      "tag": "未定阶数",
      "prompt": "条件未给出矩阵 $A$ 的阶数时，如何选取特例？",
      "counter": "取**二阶矩阵**或**三阶矩阵**（若只涉及 $A$ 的简单运算且未限制高阶，甚至可试一阶数，但要避免交换律带来的假象，故优先选二阶或三阶）。",
      "explain": "线性代数选择题里许多结论对 $1$ 阶矩阵（实数）成立但对 $n\\ge 2$ 阶矩阵不成立（如 $AB=BA$、$AB=O\\Rightarrow A=O$ 或 $B=O$）。因此未给阶数时，优先取 $2$ 阶矩阵计算最快；涉及秩的多种组合或 $A^3=O$、$3$ 维向量空间时取 $3$ 阶矩阵最合适。",
      "keywords": "矩阵阶数 二阶矩阵 三阶矩阵"
    },
    {
      "id": "linalg-m2",
      "ch": "linalg",
      "section": "（一）矩阵经典反例&特例",
      "type": "classic",
      "code": "(2)",
      "tag": "未限制非零",
      "prompt": "条件未给出矩阵 $A\\neq O$ 时，最先尝试什么特例？",
      "counter": "$$A = O$$",
      "explain": "零矩阵是线代反例的“第一顺位”！只要题干没有写“非零矩阵”“可逆”“秩大于 $0$”等限制，第一时间代入 $A=O$（或令某个矩阵为 $O$，见 2025 数一第 7 题令 $C=O$、2026 数二第 10 题令 $B=O$），往往能瞬间把“满秩”“可逆”“特征向量唯一”等错误选项一扫而空。",
      "keywords": "零矩阵 A=O 非零矩阵"
    },
    {
      "id": "linalg-m3",
      "ch": "linalg",
      "section": "（一）矩阵经典反例&特例",
      "type": "classic",
      "code": "(3)",
      "tag": "可逆矩阵",
      "prompt": "条件给出 $A$ 是可逆矩阵时，首选什么特例？",
      "counter": "$$A=\\begin{pmatrix}1 & & \\\\ & 1 & \\\\ & & 1\\end{pmatrix},\\quad A=\\begin{pmatrix}-1 & & \\\\ & -1 & \\\\ & & -1\\end{pmatrix}\\quad\\text{（即 }E,\\ -E\\text{，或 }2E\\text{ 等数量阵）}$$",
      "explain": "单位阵 $E$、$-E$ 和 $kE\\ (k\\neq 0)$ 都是最简单的可逆矩阵，且满足 $E^{-1}=E$、$E^{\\mathrm{T}}=E$。特别地，如果题干同时要求 $E-A$ 也可逆（见 2022 数一第 15 题），则不能取 $A=E$，改取 $A=2E$ 或 $A=-E$ 立刻秒出答案！",
      "keywords": "可逆矩阵 单位矩阵 E -E 2E"
    },
    {
      "id": "linalg-m4",
      "ch": "linalg",
      "section": "（一）矩阵经典反例&特例",
      "type": "classic",
      "code": "(4)",
      "tag": "不可逆非零矩阵",
      "prompt": "条件给出 $A$ 不可逆且 $A\\neq O$ 时，常用哪些经典矩阵？",
      "counter": "$$A=\\begin{pmatrix}1 & & \\\\ & 1 & \\\\ & & 0\\end{pmatrix},\\quad \\begin{pmatrix}1 & & \\\\ & 0 & \\\\ & & 0\\end{pmatrix},\\quad \\begin{pmatrix}0 & 1 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0\\end{pmatrix},\\quad \\begin{pmatrix}0 & 0 & 1 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0\\end{pmatrix},\\quad \\ldots$$",
      "explain": "按**是否可对角化**与**秩的大小**记住这两对组合：① 可对角化的奇异阵：$\\mathrm{diag}(1,1,0)$（$r=2$，幂等 $A^2=A$）、$\\mathrm{diag}(1,0,0)$（$r=1$，幂等）；② 不可对角化的幂零奇异阵：次对角线两个 $1$（$r=2,\\ A^3=O,\\ A^2\\neq O$）与右上角一个 $1$（$r=1,\\ A^2=O$）。前两个满足对称/可对角化，后两个专门用来打破“可对角化”或“特征值全为 $0$ 则必为零矩阵”的误区！",
      "keywords": "不可逆 非零矩阵 奇异矩阵 幂等 幂零"
    },
    {
      "id": "linalg-m5",
      "ch": "linalg",
      "section": "（一）矩阵经典反例&特例",
      "type": "classic",
      "code": "(5)",
      "tag": "幂零矩阵",
      "prompt": "条件给出或体现 $A^2=O$ 或 $A^3=O$（幂零矩阵）时，首选哪些特例？",
      "counter": "$$A=\\begin{pmatrix}0 & 0 & 1 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0\\end{pmatrix}\\ \\text{（满足 }A^2=O\\text{）},\\qquad A=\\begin{pmatrix}0 & 1 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0\\end{pmatrix}\\ \\text{（满足 }A^3=O\\text{）},\\quad \\ldots$$",
      "explain": "这两个是最经典的若尔当幂零块！规律很好记：在主对角线上方放 $1$，每乘一次自己，$1$ 就向右上角平移一格直到移出矩阵变成 $O$：① 右上角单个 $1$ 时 $r(A)=1,\\ A^2=O$，特征值全为 $0$，对应 $2$ 个线性无关特征向量（2026 数二第 10 题直接用它秒选 D！）；② 上次对角线两个 $1$ 时 $r(A)=2,\\ A^2\\neq O,\\ A^3=O$，对应仅 $1$ 个线性无关特征向量。非零幂零矩阵永远**不可对角化**。",
      "keywords": "幂零矩阵 A^2=O A^3=O 若尔当块 零特征值"
    },
    {
      "id": "linalg-m6",
      "ch": "linalg",
      "section": "（一）矩阵经典反例&特例",
      "type": "classic",
      "code": "(6)",
      "tag": "零因子 AB=O",
      "prompt": "条件给出 $AB=O$ 且 $A,B$ 不为零矩阵时，常用什么反例？",
      "counter": "$$A=\\begin{pmatrix}0 & 1 \\\\ 0 & 0\\end{pmatrix},\\quad B=\\begin{pmatrix}1 & 0 \\\\ 0 & 0\\end{pmatrix},\\quad \\ldots$$",
      "explain": "验证：$AB=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}=\\begin{pmatrix}0&0\\\\0&0\\end{pmatrix}=O$（而 $BA=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\neq O$！）。另一组更直观的对称例子是 $A=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix},\\ B=\\begin{pmatrix}0&0\\\\0&1\\end{pmatrix}$，此时 $AB=BA=O$。前者可用于“$AB=O$ 但 $BA\\neq O$”的 2 阶版本，后者可用于验证可交换的零因子。",
      "keywords": "AB=O 非零矩阵 零因子"
    },
    {
      "id": "linalg-m7",
      "ch": "linalg",
      "section": "（一）矩阵经典反例&特例",
      "type": "classic",
      "code": "(7)",
      "tag": "AB=O 但 BA≠O",
      "prompt": "条件给出 $AB=O$ 但 $BA\\neq O$ 时，常用什么三阶矩阵反例？",
      "counter": "$$A=\\begin{pmatrix}1 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0\\end{pmatrix},\\quad B=\\begin{pmatrix}0 & 0 & 0 \\\\ 1 & 0 & 0 \\\\ 0 & 0 & 0\\end{pmatrix},\\quad \\ldots$$",
      "explain": "用矩阵单位 $E_{ij}$ 的乘法口诀 $E_{ij}E_{kl}=\\delta_{jk}E_{il}$ 一眼看穿：这里 $A=E_{11},\\ B=E_{21}$，于是 $AB=E_{11}E_{21}=O$（下标 $1\\neq 2$），而 $BA=E_{21}E_{11}=E_{21}\\neq O$（下标 $1=1$）！因此 $r(AB)=0$ 而 $r(BA)=1$，把 $A,B$ 对调就立刻得到 $r(AB)=r(BA)+1$，正是 2025 数二第 10 题的秒杀构造！",
      "keywords": "AB=O BA不等于O 矩阵乘法不交换 E_{ij}"
    },
    {
      "id": "linalg-m8",
      "ch": "linalg",
      "section": "（一）矩阵经典反例&特例",
      "type": "classic",
      "code": "(8)",
      "tag": "行列式/特征值/可对角化",
      "prompt": "条件给出 $|A|$、$A$ 的特征值或 $A$ 可对角化时，如何快速取特例？",
      "counter": "直接找**对角阵**或**上三角阵**（主对角线填对应特征值即可）。",
      "explain": "对角阵和上三角阵的特征值就是主对角线元素，行列式就是主对角线元素之积，而且对角阵天然可对角化、对称且易于计算 $A^k$、$A^{-1}$、$A^*$。若题目没有说 $A$ 可对角化但给了重特征值，则优先选用上三角阵（如把主对角线上方某位置填 $1$）来检验不可对角化的情形！",
      "keywords": "对角阵 上三角阵 特征值 可对角化"
    },
    {
      "id": "linalg-m9",
      "ch": "linalg",
      "section": "（一）矩阵经典反例&特例",
      "type": "classic",
      "code": "(9)",
      "tag": "矩阵相似",
      "prompt": "条件给出 $A$ 相似于具体的矩阵 $B$，且研究 $A$ 的特征值（或秩、行列式、迹等相似不变量）时，如何取特例？",
      "counter": "直接令 $A = B$。",
      "explain": "相似关系具有自反性（$B=E^{-1}BE$），任何矩阵都与自身相似！既然题目所求的量（特征值、特征多项式、秩、行列式、迹、能否对角化等）是相似不变量，在选填题里直接取 $A=B$ 就能省去寻找可逆阵 $P$ 的所有步骤，零失误出答案。",
      "keywords": "矩阵相似 A=B 相似不变量"
    },
    {
      "id": "linalg-m10",
      "ch": "linalg",
      "section": "（一）矩阵经典反例&特例",
      "type": "classic",
      "code": "(10)",
      "tag": "不可对角化矩阵",
      "prompt": "条件给出 $A$ 不可对角化时，常用哪些三阶矩阵特例？",
      "counter": "$$A=\\begin{pmatrix}1 & 0 & 1 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1\\end{pmatrix},\\quad \\begin{pmatrix}1 & 1 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 0\\end{pmatrix},\\quad \\begin{pmatrix}1 & 0 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0\\end{pmatrix},\\quad \\begin{pmatrix}0 & 1 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0\\end{pmatrix},\\quad \\ldots$$",
      "explain": "构造不可对角化矩阵的万能法则：**先放重特征值在主对角线上，再把同一特征值区块的上方填 $1$**（使几何重数 $<$ 代数重数）。这四个例子覆盖了全部常见组合：① 全 $1$ 特征值且可逆（$r(E-A)=1$，仅 $2$ 个无关特征向量）；② 特征值 $1,1,0$（$1$ 对应的块不可对角化）；③ 特征值 $1,0,0$（$0$ 对应的块不可对角化）；④ 特征值 $0,0,0$（仅 $1$ 个无关特征向量）。二阶最简不可对角化矩阵则是 $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ 或 $\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$。",
      "keywords": "不可对角化 若尔当块 几何重数 代数重数"
    },
    {
      "id": "linalg-m11",
      "ch": "linalg",
      "section": "（一）矩阵经典反例&特例",
      "type": "classic",
      "code": "(11)",
      "tag": "矩阵等价与列向量等价",
      "prompt": "构造“**矩阵 $A$ 与矩阵 $B$ 等价，但对应的列向量组不等价**”的经典反例：",
      "counter": "$$A=\\begin{pmatrix}1 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0\\end{pmatrix},\\ B=\\begin{pmatrix}0 & 0 & 0 \\\\ 1 & 0 & 0 \\\\ 0 & 0 & 0\\end{pmatrix};\\qquad A=\\begin{pmatrix}1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 0\\end{pmatrix},\\ B=\\begin{pmatrix}0 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1\\end{pmatrix},\\quad \\ldots$$",
      "explain": "极高频概念辨析点！① **矩阵等价**只需同型且**秩相等**（$r(A)=r(B)$），两对矩阵的秩分别为 $1=1$ 和 $2=2$，故矩阵 $A$ 与 $B$ 等价；② **列向量组等价**要求能互相线性表出（等价于 $r(A)=r(B)=r(A,B)$，即列空间相同），第一对里 $A$ 的列张成 $e_1$、$B$ 的列张成 $e_2$，明显不能互相线性表出（$r(A,B)=2>1$）；第二对里 $A$ 的列张成 $e_1,e_2$ 平面、$B$ 的列张成 $e_2,e_3$ 平面（$r(A,B)=3>2$），同样不等价！",
      "keywords": "矩阵等价 列向量组不等价 列空间 秩相等"
    },
    {
      "id": "linalg-v1",
      "ch": "linalg",
      "section": "（二）向量组经典反例&特例",
      "type": "classic",
      "code": "(1)",
      "tag": "线性无关",
      "prompt": "条件给出向量组 $A$ 线性无关时，首选什么特例？",
      "counter": "$$A:\\ \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\ \\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix},\\ \\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix};\\qquad A:\\ \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\ \\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix},\\quad \\ldots$$",
      "explain": "首选标准单位坐标向量 $e_1,e_2,e_3$（向量个数等于维数时取全套，小于维数时取前 $r$ 个）。它们拼成矩阵就是单位阵 $E$ 或分块 $\\begin{pmatrix}E_r\\\\O\\end{pmatrix}$，做矩阵乘法 $A\\alpha_i$ 直接就是取矩阵 $A$ 的对应列（见 2017 数一第 13 题、2019 数一第 13 题）！",
      "keywords": "线性无关 标准基 单位列向量"
    },
    {
      "id": "linalg-v2",
      "ch": "linalg",
      "section": "（二）向量组经典反例&特例",
      "type": "classic",
      "code": "(2)",
      "tag": "线性相关",
      "prompt": "条件给出向量组 $A$ 线性相关时，常用哪些经典特例？",
      "counter": "$$A:\\ \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\ \\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix},\\ \\begin{pmatrix}0\\\\0\\\\0\\end{pmatrix};\\qquad \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\ \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\ \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix};\\qquad \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\ \\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix},\\ \\begin{pmatrix}1\\\\1\\\\0\\end{pmatrix},\\quad \\ldots$$",
      "explain": "三组特例层层递进，覆盖不同限制条件：① 第一组含零向量（$r=2$），最简单；② 第二组三个完全相同的非零向量（$r=1$），排斥“极大无关组不止一个向量”；③ 第三组不含零向量、两两不共线但整体线性相关（$r=2$，第三向量等于前两者之和），若题目要求“任意两个向量线性无关”或“无零向量”，必须用第三组！",
      "keywords": "线性相关 零向量 相同向量 整体相关"
    },
    {
      "id": "linalg-v3",
      "ch": "linalg",
      "section": "（二）向量组经典反例&特例",
      "type": "classic",
      "code": "(3)",
      "tag": "两两线性无关",
      "prompt": "条件给出向量组 $A$ **两两线性无关**（注意：两两线性无关不代表整体无关）时，常用哪些特例？",
      "counter": "$$A:\\ \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\ \\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix},\\ \\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix};\\qquad A:\\ \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\ \\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix},\\ \\begin{pmatrix}1\\\\1\\\\0\\end{pmatrix},\\quad \\ldots$$",
      "explain": "第一组是“整体无关”的例子，第二组则是反驳“两两线性无关 $\\Rightarrow$ 整体线性无关”的**必背反例**！在第二组 $(e_1, e_2, e_1+e_2)$ 中，任意挑两个向量都不成比例（两两线性无关），但 $e_1 + e_2 - (e_1+e_2)=0$，三者共面故整体线性相关（$r=2<3$）。",
      "keywords": "两两线性无关 整体线性相关 共面"
    },
    {
      "id": "linalg-v4",
      "ch": "linalg",
      "section": "（二）向量组经典反例&特例",
      "type": "classic",
      "code": "(4)",
      "tag": "规范正交向量组",
      "prompt": "条件给出向量组 $A$ 是规范正交向量组时，首选哪些特例？",
      "counter": "$$A:\\ \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\ \\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix},\\ \\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix};\\qquad A:\\ \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\ \\begin{pmatrix}0\\\\-1\\\\0\\end{pmatrix},\\ \\begin{pmatrix}0\\\\0\\\\-1\\end{pmatrix},\\quad \\ldots$$",
      "explain": "标准基拼成的正交矩阵是 $E$（行列式 $+1$）；若想测试行列式为 $-1$ 或改变符号方向（避免误把 $|Q|=1$ 当成必然），可将奇数个向量取负，如 $\\mathrm{diag}(1,1,-1)$（行列式 $-1$）或题中第二组 $\\mathrm{diag}(1,-1,-1)$（行列式 $+1$，含负对角元）。",
      "keywords": "规范正交向量组 正交矩阵 标准基"
    },
    {
      "id": "linalg-v5",
      "ch": "linalg",
      "section": "（二）向量组经典反例&特例",
      "type": "classic",
      "code": "(5)",
      "tag": "可线性表示",
      "prompt": "条件给出“列向量 $\\beta$ 可以由列向量组 $A$ 线性表示”时，常用哪些特例？",
      "counter": "$$A:\\ \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix},\\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix},\\ \\beta=\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix};\\quad A:\\ \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix},\\ \\beta=\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix};\\quad A:\\ \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix},\\ \\beta=\\begin{pmatrix}0\\\\0\\\\0\\end{pmatrix},\\ \\ldots$$",
      "explain": "三组分别覆盖满秩表出、非满秩表出与零向量表出：特别提醒第三组 **$\\beta=\\mathbf{0}$**——零向量永远可以由**任何**向量组线性表示（系数全取 $0$ 即可），在做概念辨析题时取 $\\beta=\\mathbf{0}$ 常常出奇制胜！若题目还涉及“表示法唯一/不唯一”，则把 $A$ 换成线性相关组（如加一个 $\\mathbf{0}$ 向量）即可让表示法不唯一。",
      "keywords": "线性表示 零向量 表出唯一性"
    },
    {
      "id": "linalg-v6",
      "ch": "linalg",
      "section": "（二）向量组经典反例&特例",
      "type": "classic",
      "code": "(6)",
      "tag": "不可线性表示",
      "prompt": "条件给出“列向量 $\\beta$ 不可由列向量组 $A$ 线性表示”时，常用哪些特例？",
      "counter": "$$A:\\ \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix},\\begin{pmatrix}0\\\\0\\\\0\\end{pmatrix},\\ \\beta=\\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix};\\qquad A:\\ \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix},\\ \\beta=\\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix},\\quad \\ldots$$",
      "explain": "最直观的几何构造：让 $A$ 的所有向量第三分量全为 $0$（落在 $xy$ 平面内），而 $\\beta=e_3$ 第三分量为 $1$（垂直冲出平面），一眼即知 $\\beta$ 绝不可能由 $A$ 线性表出！第一组使 $A$ 本身线性相关，第二组使 $A$ 线性无关，按题目条件任选其一。",
      "keywords": "不可线性表示 升维 e_3"
    },
    {
      "id": "linalg-v7",
      "ch": "linalg",
      "section": "（二）向量组经典反例&特例",
      "type": "classic",
      "code": "(7)",
      "tag": "向量组间线性表示",
      "prompt": "条件给出“列向量组 $A$ 可以由列向量组 $B$ 线性表示”时，常用哪些特例？",
      "counter": "$$A:\\ \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix},\\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix},\\ B:\\ \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix},\\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix};\\qquad A:\\ \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\begin{pmatrix}0\\\\0\\\\0\\end{pmatrix},\\begin{pmatrix}0\\\\0\\\\0\\end{pmatrix},\\ B:\\ \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix},\\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix},\\ \\ldots$$",
      "explain": "$A$ 可由 $B$ 线性表示只保证 $r(A)\\le r(B)$：第一组是 $r(A)=r(B)=3$（等价情形），第二组是 $r(A)=1<3=r(B)$（严格真子空间情形，且 $A$ 线性相关而 $B$ 线性无关），专门用于检验“$A$ 可由 $B$ 线性表示”能否反推“$B$ 可由 $A$ 线性表示”或“$A,B$ 等价”。",
      "keywords": "向量组线性表示 秩不等式 r(A)<=r(B)"
    },
    {
      "id": "linalg-v8",
      "ch": "linalg",
      "section": "（二）向量组经典反例&特例",
      "type": "classic",
      "code": "(8)",
      "tag": "向量组等价与矩阵等价",
      "prompt": "构造“**列向量组 $A$ 与列向量组 $B$ 等价，但对应的矩阵不一定等价**”的经典反例：",
      "counter": "$$A:\\ \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\ \\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix},\\ \\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix};\\qquad B:\\ \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\ \\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix},\\ \\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix},\\ \\begin{pmatrix}1\\\\1\\\\1\\end{pmatrix},\\quad \\ldots$$",
      "note": "【注】原 PDF 标题多印了一个“不”字（“不一定不等价”），准确表述为“不一定等价”——因为两向量组所含向量个数可以不同，拼成的矩阵甚至不同型！",
      "explain": "与矩阵经典反例 (11) 构成完美对偶！① 向量组等价**不要求向量个数相同**：这里 $A$ 有 $3$ 个向量，$B$ 有 $4$ 个向量，但 $r(A)=r(B)=r(A,B)=3$，彼此都能互相线性表出，故两向量组等价！② 然而矩阵等价的**先决条件是同型**（行数、列数都相同）：$A$ 拼成 $3\\times 3$ 矩阵，$B$ 拼成 $3\\times 4$ 矩阵，连同型都不满足，故对应矩阵根本不等价！记住口诀：**矩阵等价看“同型+同秩”，向量组等价看“同维+同张成空间”**，二者互不蕴含。",
      "keywords": "向量组等价 矩阵不等价 不同型 向量个数"
    },
    {
      "id": "linalg-e1",
      "ch": "linalg",
      "section": "（三）真题溯源",
      "type": "exam",
      "code": "例 1",
      "examTag": "2020 数二第 7 题 / 数三第 5 题",
      "jump": [
        2020,
        2,
        7
      ],
      "prompt": "设四阶矩阵 $A=(a_{ij})$ 不可逆，$a_{12}$ 的代数余子式 $A_{12}\\neq 0$，$\\alpha_1,\\alpha_2,\\alpha_3,\\alpha_4$ 为矩阵 $A$ 的列向量组，$A^*$ 为 $A$ 的伴随矩阵，则方程组 $A^*x=0$ 的通解为（　）.",
      "options": [
        {
          "k": "A",
          "text": "$x=k_1\\alpha_1+k_2\\alpha_2+k_3\\alpha_3$，其中 $k_1,k_2,k_3$ 为任意常数",
          "boxed": true
        },
        {
          "k": "B",
          "text": "$x=k_1\\alpha_1+k_2\\alpha_2+k_3\\alpha_4$，其中 $k_1,k_2,k_3$ 为任意常数",
          "boxed": true
        },
        {
          "k": "C",
          "text": "$x=k_1\\alpha_1+k_2\\alpha_3+k_3\\alpha_4$，其中 $k_1,k_2,k_3$ 为任意常数",
          "boxed": false
        },
        {
          "k": "D",
          "text": "$x=k_1\\alpha_2+k_2\\alpha_3+k_3\\alpha_4$，其中 $k_1,k_2,k_3$ 为任意常数",
          "boxed": true
        }
      ],
      "answer": "(C)",
      "counter": [
        {
          "target": "特例构造法",
          "body": "令 $A=\\begin{pmatrix}0&0&0&0\\\\1&0&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{pmatrix}$，满足 $A$ 不可逆且 $A_{12}=(-1)^{1+2}\\begin{vmatrix}1&0&0\\\\0&1&0\\\\0&0&1\\end{vmatrix}=-1\\neq 0$；此时 $A^*=\\begin{pmatrix}0&0&0&0\\\\-1&0&0&0\\\\0&0&0&0\\\\0&0&0&0\\end{pmatrix}$，$A^*x=0$ 即 $-x_1=0$，其通解为 $x=k_1\\begin{pmatrix}0\\\\1\\\\0\\\\0\\end{pmatrix}+k_2\\begin{pmatrix}0\\\\0\\\\1\\\\0\\end{pmatrix}+k_3\\begin{pmatrix}0\\\\0\\\\0\\\\1\\end{pmatrix}=k_1\\alpha_1+k_2\\alpha_3+k_3\\alpha_4$，其中 $k_1,k_2,k_3$ 为任意常数。"
        }
      ],
      "explain": "特例秒杀伴随矩阵抽象题的典范！构造思路：想要 $A_{12}\\neq 0$ 且 $|A|=0$，只需把第 $1$ 行全置 $0$（立即保证 $|A|=0$），再把删去第 $1$ 行第 $2$ 列剩下的 $3\\times 3$ 子阵放成单位阵 $E_3$（立即保证 $A_{12}=-1\\neq 0$，且其余所有代数余子式全为 $0$！）。此时观察 $\\alpha_1,\\alpha_2,\\alpha_3,\\alpha_4$：$\\alpha_2=\\mathbf{0}$，而 $\\alpha_1=e_2,\\ \\alpha_3=e_3,\\ \\alpha_4=e_4$ 恰好线性无关！任何含 $\\alpha_2$ 的选项（A、B、D）都只有两个线性无关向量，不够 3 个基础解系，直接一眼锁定 (C)！",
      "keywords": "2020 数二 数三 伴随矩阵 代数余子式 通解"
    },
    {
      "id": "linalg-e2",
      "ch": "linalg",
      "section": "（三）真题溯源",
      "type": "exam",
      "code": "例 2",
      "examTag": "2022 数一第 15 题",
      "jump": [
        2022,
        1,
        15
      ],
      "prompt": "已知矩阵 $A$ 和 $E-A$ 可逆，其中 $E$ 为单位矩阵，若矩阵 $B$ 满足 $\\bigl(E-(E-A)^{-1}\\bigr)B=A$，则 $B-A=$ ____.",
      "answer": "$-E$",
      "counter": [
        {
          "target": "特例赋值法",
          "body": "令 $A = 2E$（满足 $A=2E$ 可逆且 $E-A=-E$ 可逆），则 $\\bigl(E-(E-A)^{-1}\\bigr)B=A$ 化为 $\\bigl(E-(-E)^{-1}\\bigr)B=2E \\implies 2EB=2E \\implies B=E$，故 $B-A = E - 2E = -E$。"
        }
      ],
      "explain": "抽象矩阵填空题如果结果是固定矩阵（如 $kE$），用数量阵特例 5 秒出结果！本题注意 $E-A$ 也要可逆，所以不能取 $A=E$，退一步取 $A=2E$（或 $A=-E$，此时 $(E-\\frac{1}{2}E)B=-E \\Rightarrow B=-2E \\Rightarrow B-A=-E$，结果一致验证无误！）。常规代数推导也可互验：$E-(E-A)^{-1}=(E-A)^{-1}\\bigl((E-A)-E\\bigr)=-(E-A)^{-1}A$，代入得 $-(E-A)^{-1}AB=A$，因 $A$ 可逆左消去 $A$ 得 $B=-(E-A)=A-E$，故 $B-A=-E$。",
      "keywords": "2022 数一 矩阵方程 数量阵特例 A=2E"
    },
    {
      "id": "linalg-e3",
      "ch": "linalg",
      "section": "（三）真题溯源",
      "type": "exam",
      "code": "例 3",
      "examTag": "2024 数二第 10 题",
      "jump": [
        2024,
        2,
        10
      ],
      "prompt": "设 $A,B$ 为 $2$ 阶矩阵，且 $AB=BA$，则“$A$ 有两个不相等的特征值”是“$B$ 可对角化”的（　）.",
      "options": [
        {
          "k": "A",
          "text": "充分必要条件",
          "boxed": true
        },
        {
          "k": "B",
          "text": "充分不必要条件",
          "boxed": false
        },
        {
          "k": "C",
          "text": "必要不充分条件",
          "boxed": true
        },
        {
          "k": "D",
          "text": "既不充分也不必要条件",
          "boxed": false
        }
      ],
      "answer": "(B)",
      "counter": [
        {
          "target": "选项 (A) 和 (C)（验证必要性）",
          "body": "取 $B = E$（显然可对角化），则对任意 $A$ 均满足 $AB=BA$（例如取 $A=O$ 或 $A=E$），不能说明 $A$ 有两个不相等的特征值，所以必要性不满足。"
        }
      ],
      "explain": "① 必要性秒杀：取单位阵 $B=E$（或 $B=O$），它与任何矩阵都可交换且显然可对角化，此时 $A$ 根本不受限制（可取 $A=E$ 只有重特征值 $1$），必要性立破，排除 (A)(C)！② 充分性证明：因 $A$ 有两个不等特征值 $\\lambda_1\\neq\\lambda_2$，存在可逆阵 $P$ 使 $P^{-1}AP=\\Lambda=\\mathrm{diag}(\\lambda_1,\\lambda_2)$；令 $C=P^{-1}BP$，由 $AB=BA$ 得 $\\Lambda C=C\\Lambda$，展开分量即 $(\\lambda_i-\\lambda_j)c_{ij}=0$，因 $\\lambda_1\\neq\\lambda_2$ 必有 $c_{12}=c_{21}=0$，即 $C$ 必为对角阵！故 $B$ 可对角化，选 (B)。",
      "keywords": "2024 数二 可交换矩阵 可对角化 单位阵特例"
    },
    {
      "id": "linalg-e4",
      "ch": "linalg",
      "section": "（三）真题溯源",
      "type": "exam",
      "code": "例 4",
      "examTag": "2025 数一第 7 题",
      "jump": [
        2025,
        1,
        7
      ],
      "prompt": "设 $n$ 阶矩阵 $A,B,C$ 满足 $r(A)+r(B)+r(C)=r(ABC)+2n$，给出下列四个结论：\n① $r(ABC)+n=r(AB)+r(C)$；　② $r(AB)+n=r(A)+r(B)$；\n③ $r(A)=r(B)=r(C)=n$；　④ $r(AB)=r(BC)=n$，\n其中正确的选项是（　）.",
      "options": [
        {
          "k": "A",
          "text": "①②",
          "boxed": false
        },
        {
          "k": "B",
          "text": "①③",
          "boxed": true
        },
        {
          "k": "C",
          "text": "②④",
          "boxed": true
        },
        {
          "k": "D",
          "text": "③④",
          "boxed": true
        }
      ],
      "answer": "(A)",
      "counter": [
        {
          "target": "排除 ③ 和 ④（从而排除 B、C、D）",
          "body": "取 $A=E,\\ B=E,\\ C=O$，此时 $r(A)+r(B)+r(C)=n+n+0=2n=r(ABC)+2n$ 满足条件，但命题 ③ 和 ④ 均不成立，故直接选 (A)。"
        }
      ],
      "explain": "零矩阵 + 单位阵组合一招制敌！① 令 $A=B=E,\\ C=O$，左边 $n+n+0=2n$，右边 $0+2n=2n$ 完美满足题干，瞬间干掉含 ③ 或 ④ 的三个选项 (B)(C)(D)，直接选 (A)！② 理论证明（弗罗贝尼乌斯/西尔维斯特不等式取等）：由 $r(XY)\\ge r(X)+r(Y)-n$ 连续应用两次得 $r(ABC)\\ge r(AB)+r(C)-n\\ge r(A)+r(B)+r(C)-2n$；如今首尾相等，中间两个不等号必同时取等，即得 ① 和 ② 必成立！",
      "keywords": "2025 数一 矩阵秩不等式 西尔维斯特不等式 零矩阵"
    },
    {
      "id": "linalg-e5",
      "ch": "linalg",
      "section": "（三）真题溯源",
      "type": "exam",
      "code": "例 5",
      "examTag": "2025 数二第 10 题",
      "jump": [
        2025,
        2,
        10
      ],
      "prompt": "设 $3$ 阶矩阵 $A,B$ 满足 $r(AB)=r(BA)+1$，则（　）.",
      "options": [
        {
          "k": "A",
          "text": "方程组 $(A+B)x=0$ 只有零解",
          "boxed": true
        },
        {
          "k": "B",
          "text": "方程组 $Ax=0$ 与方程组 $Bx=0$ 均只有零解",
          "boxed": true
        },
        {
          "k": "C",
          "text": "方程组 $Ax=0$ 与方程组 $Bx=0$ 没有公共非零解",
          "boxed": true
        },
        {
          "k": "D",
          "text": "方程组 $ABAx=0$ 与方程组 $BABx=0$ 有公共非零解",
          "boxed": false
        }
      ],
      "answer": "(D)",
      "counter": [
        {
          "target": "构造矩阵反例排除 (A)、(B)、(C)",
          "body": "取 $A=\\begin{pmatrix}0&0&0\\\\1&0&0\\\\0&0&0\\end{pmatrix},\\ B=\\begin{pmatrix}1&0&0\\\\0&0&0\\\\0&0&0\\end{pmatrix}$，则 $AB=\\begin{pmatrix}0&0&0\\\\1&0&0\\\\0&0&0\\end{pmatrix},\\ BA=O$，故 $r(AB)=1,\\ r(BA)=0$，满足 $r(AB)=r(BA)+1$。"
        },
        {
          "target": "逐项验证排除",
          "body": "选项 (A)：$A+B=\\begin{pmatrix}1&0&0\\\\1&0&0\\\\0&0&0\\end{pmatrix}$，$r(A+B)=1<3$，$(A+B)x=0$ 有非零解，排除；选项 (B)：$r(A)=r(B)=1<3$，$Ax=0$ 与 $Bx=0$ 均有非零解，排除；选项 (C)：取 $x=(0,1,0)^{\\mathrm{T}}$（或 $(0,0,1)^{\\mathrm{T}}$），同时满足 $Ax=0$ 与 $Bx=0$，即有公共非零解，排除。"
        }
      ],
      "explain": "矩阵经典反例 (7) 的原装升级版！① 记住“$E_{21}E_{11}=E_{21},\\ E_{11}E_{21}=O$”这一对最简矩阵，直接令 $A=E_{21},\\ B=E_{11}$ 就让 $r(AB)=1,\\ r(BA)=0$，且 $A,B$ 的第 $2,3$ 列全为 $0$，于是 $e_2,e_3$ 一眼就是 $(A+B)x=0$、$Ax=0$、$Bx=0$ 的公共非零解，三秒同时秒杀 (A)(B)(C)！② 为什么 (D) 正确：若 $A$ 或 $B$ 可逆，必有 $r(AB)=r(BA)$ 与题设矛盾，故 $r(A)\\le 2,\\ r(B)\\le 2$，于是 $r(AB)\\le\\min\\bigl(r(A),r(B)\\bigr)\\le 2$，进而 $r(BA)=r(AB)-1\\le 1$！从而 $r(ABA)\\le r(BA)\\le 1$ 且 $r(BAB)\\le r(BA)\\le 1$，因此分块矩阵的秩 $r\\begin{pmatrix}ABA\\\\BAB\\end{pmatrix}\\le r(ABA)+r(BAB)\\le 2 < 3$，方程组 $ABAx=0$ 与 $BABx=0$ 必有公共非零解！",
      "keywords": "2025 数二 r(AB)=r(BA)+1 公共非零解 E_{21} E_{11}"
    },
    {
      "id": "linalg-e6",
      "ch": "linalg",
      "section": "（三）真题溯源",
      "type": "exam",
      "code": "例 6",
      "examTag": "2026 数二第 10 题 / 数三第 7 题",
      "jump": [
        2026,
        2,
        10
      ],
      "prompt": "若 $3$ 阶矩阵 $A,B$ 满足 $AB+BA=A^2+B^2$，且 $A\\neq B$，则下列结论错误的是（　）.",
      "options": [
        {
          "k": "A",
          "text": "$(A-B)^3=O$",
          "boxed": false
        },
        {
          "k": "B",
          "text": "$A-B$ 只有零特征值",
          "boxed": false
        },
        {
          "k": "C",
          "text": "$A,B$ 不能都是对角矩阵",
          "boxed": false
        },
        {
          "k": "D",
          "text": "$A-B$ 只有一个线性无关的特征向量",
          "boxed": true
        }
      ],
      "answer": "(D)",
      "counter": [
        {
          "target": "选项 (D)（直接反例证伪）",
          "body": "取 $B=O$，$A=\\begin{pmatrix}0&0&1\\\\0&0&0\\\\0&0&0\\end{pmatrix}$，此时 $AB+BA=O$ 且 $A^2+B^2=O$，$A\\neq B$，完全满足题设条件；但 $A-B=A$ 的秩为 $1$，对应特征值 $0$ 有 $3-r(A)=2$ 个线性无关的特征向量，故选项 (D) 错误。"
        }
      ],
      "explain": "2026 最新真题！两个经典特例（零矩阵 (2) + 幂零矩阵 (5)）强强联手直接秒杀！① 看到 $AB+BA=A^2+B^2$，立刻令 $B=O$，方程化简为 $A^2=O$ 且 $A\\neq O$！② 立刻掏出幂零阵特例 (5) 中 $r=1$ 的 $A=\\begin{pmatrix}0&0&1\\\\0&0&0\\\\0&0&0\\end{pmatrix}$，它有 $3-1=2$ 个线性无关特征向量（$e_1,e_2$），直接证伪 (D)！③ 简证 (A)(B)(C) 均真：展开即得 $(A-B)^2=A^2-AB-BA+B^2=O$！因此必有 $(A-B)^3=O$（A 正确）、特征值全为 $0$（B 正确）；若 $A,B$ 均为对角阵，则 $A-B$ 也是对角阵，其平方为零必推出 $A-B=O$，与 $A\\neq B$ 矛盾（C 正确）！",
      "keywords": "2026 数二 数三 幂零矩阵 (A-B)^2=O 特征向量个数"
    },
    {
      "id": "linalg-e7",
      "ch": "linalg",
      "section": "（三）真题溯源",
      "type": "exam",
      "code": "例 7",
      "examTag": "2017 数一第 5 题 / 数三第 5 题",
      "jump": [
        2017,
        1,
        5
      ],
      "prompt": "设 $\\alpha$ 为 $n$ 维单位列向量，$E$ 为 $n$ 阶单位矩阵，则（　）.",
      "options": [
        {
          "k": "A",
          "text": "$E-\\alpha\\alpha^{\\mathrm{T}}$ 不可逆",
          "boxed": false
        },
        {
          "k": "B",
          "text": "$E+\\alpha\\alpha^{\\mathrm{T}}$ 不可逆",
          "boxed": true
        },
        {
          "k": "C",
          "text": "$E+2\\alpha\\alpha^{\\mathrm{T}}$ 不可逆",
          "boxed": true
        },
        {
          "k": "D",
          "text": "$E-2\\alpha\\alpha^{\\mathrm{T}}$ 不可逆",
          "boxed": true
        }
      ],
      "answer": "(A)",
      "counter": [
        {
          "target": "二阶单位向量特例法",
          "body": "取 $n=2$，$\\alpha=\\begin{pmatrix}1\\\\0\\end{pmatrix}$，则 $\\alpha\\alpha^{\\mathrm{T}}=\\begin{pmatrix}1\\\\0\\end{pmatrix}\\begin{pmatrix}1&0\\end{pmatrix}=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$，从而 $E-\\alpha\\alpha^{\\mathrm{T}}=\\begin{pmatrix}0&0\\\\0&1\\end{pmatrix}$ 不可逆；而 (B)(C)(D) 分别为 $\\mathrm{diag}(2,1)$、$\\mathrm{diag}(3,1)$、$\\mathrm{diag}(-1,1)$，均可逆。"
        }
      ],
      "explain": "遇到“$n$ 维单位列向量 $\\alpha$”，无脑降阶取 $n=2$、$\\alpha=(1,0)^{\\mathrm{T}}$（甚至 $n=1,\\ \\alpha=1$ 也能秒出 $1-1=0$！），瞬间把 $\\alpha\\alpha^{\\mathrm{T}}$ 变成对角阵 $\\mathrm{diag}(1,0)$，四个选项的行列式一眼心算：$0, 2, 3, -1$，三秒锁定 (A)！原理上，$\\alpha\\alpha^{\\mathrm{T}}$ 是秩 $1$ 矩阵且迹为 $\\alpha^{\\mathrm{T}}\\alpha=1$，特征值为 $1,0,\\ldots,0$，故 $E-\\alpha\\alpha^{\\mathrm{T}}$ 必有特征值 $0$ 从而不可逆。",
      "keywords": "2017 数一 数三 秩1矩阵 单位列向量 豪斯霍尔德矩阵"
    },
    {
      "id": "linalg-e8",
      "ch": "linalg",
      "section": "（三）真题溯源",
      "type": "exam",
      "code": "例 8",
      "examTag": "2017 数一第 13 题 / 数三第 13 题",
      "jump": [
        2017,
        1,
        13
      ],
      "prompt": "设矩阵 $A=\\begin{pmatrix}1&0&1\\\\1&1&2\\\\0&1&1\\end{pmatrix}$，$\\alpha_1,\\alpha_2,\\alpha_3$ 为线性无关的 $3$ 维列向量组，则向量组 $A\\alpha_1,A\\alpha_2,A\\alpha_3$ 的秩为 ____.",
      "answer": "2",
      "counter": [
        {
          "target": "标准基特例法",
          "body": "取 $\\alpha_1=\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\ \\alpha_2=\\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix},\\ \\alpha_3=\\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix}$，则 $(A\\alpha_1,A\\alpha_2,A\\alpha_3)=AE=A=\\begin{pmatrix}1&0&1\\\\1&1&2\\\\0&1&1\\end{pmatrix}$，所以 $r(A\\alpha_1,A\\alpha_2,A\\alpha_3)=r(A)=2$。"
        }
      ],
      "explain": "向量组特例 (1) 的直接应用！凡是题干说“$\\alpha_1,\\alpha_2,\\alpha_3$ 是 $3$ 维线性无关列向量组”，直接取标准单位向量 $e_1,e_2,e_3$（拼成 $P=E$），立刻把 $(A\\alpha_1,A\\alpha_2,A\\alpha_3)=AP$ 简化成 $A$ 本身！观察矩阵 $A$：第 $1$ 列 $+$ 第 $2$ 列 $=$ 第 $3$ 列，且前两列线性无关，故 $r(A)=2$。原理上因为 $P=(\\alpha_1,\\alpha_2,\\alpha_3)$ 可逆，乘可逆矩阵不改变秩，故 $r(AP)=r(A)=2$。",
      "keywords": "2017 数一 数三 标准基 矩阵乘法不改变秩"
    },
    {
      "id": "linalg-e9",
      "ch": "linalg",
      "section": "（三）真题溯源",
      "type": "exam",
      "code": "例 9",
      "examTag": "2019 数一第 13 题",
      "jump": [
        2019,
        1,
        13
      ],
      "prompt": "设 $A=(\\alpha_1,\\alpha_2,\\alpha_3)$ 为三阶矩阵，若 $\\alpha_1,\\alpha_2$ 线性无关，且 $\\alpha_3=-\\alpha_1+2\\alpha_2$，则线性方程组 $Ax=0$ 的通解为 ____.",
      "answer": "$x=k\\begin{pmatrix}1\\\\-2\\\\1\\end{pmatrix},\\ k\\in\\mathbf{R}$",
      "counter": [
        {
          "target": "标准基特例法",
          "body": "取 $\\alpha_1=\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix},\\ \\alpha_2=\\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix}$，则 $\\alpha_3=-\\alpha_1+2\\alpha_2=\\begin{pmatrix}-1\\\\2\\\\0\\end{pmatrix}$，于是 $Ax=0$ 即 $\\begin{pmatrix}1&0&-1\\\\0&1&2\\\\0&0&0\\end{pmatrix}x=0$，解得 $x=k\\begin{pmatrix}1\\\\-2\\\\1\\end{pmatrix},\\ k\\in\\mathbf{R}$。"
        }
      ],
      "explain": "再次秒用向量组特例 (1)：既然 $\\alpha_1,\\alpha_2$ 线性无关，直接令 $\\alpha_1=e_1,\\ \\alpha_2=e_2$，算出 $\\alpha_3=(-1,2,0)^{\\mathrm{T}}$，矩阵 $A$ 天然就是**行最简阶梯形**，连初等行变换都省了，直接写出通解 $x=k(1,-2,1)^{\\mathrm{T}}$！其实从定义直接看也很快：$\\alpha_1-2\\alpha_2+\\alpha_3=\\mathbf{0}$ 说明 $(1,-2,1)^{\\mathrm{T}}$ 是 $Ax=0$ 的非零解，又 $r(A)=2$ 故解空间维数为 $3-2=1$，特例法可以帮你 100% 校验符号不写反。",
      "keywords": "2019 数一 齐次方程组通解 列向量关系 标准基"
    }
  ]
};
