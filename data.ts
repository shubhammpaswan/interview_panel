export interface MCQQuestion {
    topic: string;
    difficulty: "easy" | "medium" | "hard";
    question: string;
    code?: string;
    options: string[];
    answer: number;
}

export const MCQ_QUESTIONS: MCQQuestion[] = [
    {
        topic: "Data Structures", difficulty: "easy",
        question: "What is the time complexity of accessing an element in an array by index?",
        options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
        answer: 2,
    },
    {
        topic: "Algorithms", difficulty: "medium",
        question: "Which sorting algorithm has the best average-case time complexity?",
        options: ["Bubble Sort — O(n²)", "Merge Sort — O(n log n)", "Selection Sort — O(n²)", "Insertion Sort — O(n²)"],
        answer: 1,
    },
    {
        topic: "OOP", difficulty: "easy",
        question: "Which OOP principle allows a class to inherit properties and methods from another class?",
        options: ["Encapsulation", "Polymorphism", "Abstraction", "Inheritance"],
        answer: 3,
    },
    {
        topic: "JavaScript", difficulty: "medium",
        question: "What will the following code output?",
        code: "const x = 5;\nconst y = '5';\nconsole.log(x == y, x === y);",
        options: ["true, true", "false, false", "true, false", "false, true"],
        answer: 2,
    },
    {
        topic: "OS", difficulty: "medium",
        question: "What is a deadlock in Operating Systems?",
        options: [
            "When a process runs out of memory",
            "When two or more processes wait indefinitely for resources held by each other",
            "When the CPU has no process to execute",
            "When a process takes too long to complete",
        ],
        answer: 1,
    },
    {
        topic: "Networking", difficulty: "easy",
        question: "Which OSI layer is responsible for routing packets between networks?",
        options: ["Data Link Layer", "Transport Layer", "Network Layer", "Session Layer"],
        answer: 2,
    },
    {
        topic: "Database", difficulty: "medium",
        question: "Which SQL command removes all rows from a table without deleting its structure?",
        options: ["DELETE", "DROP", "TRUNCATE", "REMOVE"],
        answer: 2,
    },
    {
        topic: "Algorithms", difficulty: "medium",
        question: "What is the worst-case time complexity of QuickSort?",
        options: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"],
        answer: 2,
    },
    {
        topic: "OOP", difficulty: "easy",
        question: "What does the 'S' in SOLID principles stand for?",
        options: ["Substitution", "Single Responsibility", "Serialization", "Synchronization"],
        answer: 1,
    },
    {
        topic: "Python", difficulty: "easy",
        question: "Which data structure in Python is immutable?",
        options: ["List", "Dictionary", "Set", "Tuple"],
        answer: 3,
    },
    {
        topic: "Algorithms", difficulty: "hard",
        question: "Dijkstra's Shortest Path algorithm uses which approach?",
        options: ["Dynamic Programming", "Greedy Approach", "Divide and Conquer", "Backtracking"],
        answer: 1,
    },
    {
        topic: "Data Structures", difficulty: "medium",
        question: "In a Min-Heap, where is the minimum element always located?",
        options: ["Last node", "Middle node", "Root node", "Any leaf node"],
        answer: 2,
    },
    {
        topic: "System Design", difficulty: "hard",
        question: "Which consistency model does 'eventual consistency' belong to?",
        options: ["Strong consistency", "Weak consistency", "Linearizability", "Serializability"],
        answer: 1,
    },
    {
        topic: "JavaScript", difficulty: "easy",
        question: "Which method adds an element to the end of a JavaScript array?",
        options: ["append()", "push()", "add()", "insert()"],
        answer: 1,
    },
    {
        topic: "Database", difficulty: "medium",
        question: "What does ACID stand for in database transactions?",
        options: [
            "Atomicity, Consistency, Isolation, Durability",
            "Access, Control, Integration, Data",
            "Atomic, Correct, Isolated, Definite",
            "All, Consistent, Integrated, Durable",
        ],
        answer: 0,
    },
    {
        topic: "Networking", difficulty: "medium",
        question: "What is the maximum number of usable host addresses in a /24 subnet?",
        options: ["128", "512", "254", "1024"],
        answer: 2,
    },
    {
        topic: "Algorithms", difficulty: "easy",
        question: "Binary search requires the input array to be:",
        options: ["Unsorted", "Sorted in ascending order", "Of even length", "Non-empty only"],
        answer: 1,
    },
    {
        topic: "OOP", difficulty: "hard",
        question: "What is method overriding?",
        options: [
            "Defining two methods with same name but different parameters",
            "Defining a method in subclass with the same signature as in parent class",
            "Calling a parent class constructor from subclass",
            "Hiding a method using private access modifier",
        ],
        answer: 1,
    },
    {
        topic: "Data Structures", difficulty: "medium",
        question: "Which data structure uses FIFO (First-In-First-Out) ordering?",
        options: ["Stack", "Binary Tree", "Queue", "Graph"],
        answer: 2,
    },
    {
        topic: "System Design", difficulty: "hard",
        question: "What does the CAP theorem state in distributed systems?",
        options: [
            "You can only guarantee 2 out of: Consistency, Availability, Partition Tolerance",
            "Cache, API, Processing are the 3 pillars of microservices",
            "Consistency, Accuracy, Performance form the database triangle",
            "Every distributed system must be eventually consistent",
        ],
        answer: 0,
    },
];

export interface DSAProblem {
    title: string;
    difficulty: "Easy" | "Medium" | "Hard";
    tags: string[];
    description: string;
    examples: { input: string; output: string; explanation: string }[];
    constraints: string[];
    testCases: { input: string; expected: string }[];
    starterCode: Record<string, string>;
}

export const DSA_PROBLEMS: DSAProblem[] = [
    {
        title: "Two Sum",
        difficulty: "Easy",
        tags: ["Array", "Hash Map"],
        description:
            "Given an array of integers `nums` and an integer `target`, return **indices** of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
        examples: [
            { input: "nums = [2,7,11,15], target = 9", output: "[0, 1]", explanation: "nums[0] + nums[1] = 2 + 7 = 9" },
            { input: "nums = [3,2,4], target = 6", output: "[1, 2]", explanation: "nums[1] + nums[2] = 2 + 4 = 6" },
        ],
        constraints: [
            "2 ≤ nums.length ≤ 10⁴",
            "-10⁹ ≤ nums[i] ≤ 10⁹",
            "Only one valid answer exists.",
        ],
        testCases: [
            { input: "[2,7,11,15], 9", expected: "[0,1]" },
            { input: "[3,2,4], 6", expected: "[1,2]" },
            { input: "[3,3], 6", expected: "[0,1]" },
        ],
        starterCode: {
            python: `class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        seen = {}
        for i, num in enumerate(nums):
            complement = target - num
            if complement in seen:
                return [seen[complement], i]
            seen[num] = i
        return []`,
            javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (map.has(complement)) {
            return [map.get(complement), i];
        }
        map.set(nums[i], i);
    }
};`,
            java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[]{map.get(complement), i};
            }
            map.put(nums[i], i);
        }
        return new int[]{};
    }
}`,
            cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> map;
        for (int i = 0; i < nums.size(); i++) {
            int complement = target - nums[i];
            if (map.count(complement)) {
                return {map[complement], i};
            }
            map[nums[i]] = i;
        }
        return {};
    }
};`,
        },
    },
    {
        title: "Reverse Linked List",
        difficulty: "Medium",
        tags: ["Linked List", "Recursion"],
        description:
            "Given the `head` of a singly linked list, **reverse the list**, and return the reversed list.",
        examples: [
            { input: "head = [1,2,3,4,5]", output: "[5,4,3,2,1]", explanation: "The entire list is reversed" },
            { input: "head = [1,2]", output: "[2,1]", explanation: "Two node list reversed" },
        ],
        constraints: [
            "The number of nodes is in range [0, 5000]",
            "-5000 ≤ Node.val ≤ 5000",
        ],
        testCases: [
            { input: "[1,2,3,4,5]", expected: "[5,4,3,2,1]" },
            { input: "[1,2]", expected: "[2,1]" },
            { input: "[]", expected: "[]" },
        ],
        starterCode: {
            python: `# Definition for singly-linked list.
# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next

class Solution:
    def reverseList(self, head):
        prev = None
        curr = head
        while curr:
            next_node = curr.next
            curr.next = prev
            prev = curr
            curr = next_node
        return prev`,
            javascript: `/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var reverseList = function(head) {
    let prev = null;
    let curr = head;
    while (curr !== null) {
        const next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
};`,
            java: `class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null;
        ListNode curr = head;
        while (curr != null) {
            ListNode next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }
        return prev;
    }
}`,
            cpp: `class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        ListNode* prev = nullptr;
        ListNode* curr = head;
        while (curr != nullptr) {
            ListNode* next = curr->next;
            curr->next = prev;
            prev = curr;
            curr = next;
        }
        return prev;
    }
};`,
        },
    },
];
