import { NextRequest, NextResponse } from 'next/server'

interface CodeTemplate {
  [key: string]: {
    template: (description: string) => string
    explanation: (description: string) => string
  }
}

const codeTemplates: CodeTemplate = {
  python: {
    template: (desc: string) => {
      if (desc.toLowerCase().includes('sort')) {
        return `def quicksort(arr):
    """
    Implements the quicksort algorithm to sort an array.
    Time Complexity: O(n log n) average case
    Space Complexity: O(log n) due to recursion
    """
    if len(arr) <= 1:
        return arr

    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]

    return quicksort(left) + middle + quicksort(right)

# Example usage
numbers = [64, 34, 25, 12, 22, 11, 90]
sorted_numbers = quicksort(numbers)
print(f"Sorted array: {sorted_numbers}")`
      } else if (desc.toLowerCase().includes('api') || desc.toLowerCase().includes('rest')) {
        return `from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI()

class Item(BaseModel):
    id: Optional[int] = None
    name: str
    description: str
    price: float

items_db: List[Item] = []

@app.get("/")
async def root():
    return {"message": "Welcome to the API"}

@app.get("/items")
async def get_items():
    return items_db

@app.get("/items/{item_id}")
async def get_item(item_id: int):
    for item in items_db:
        if item.id == item_id:
            return item
    raise HTTPException(status_code=404, detail="Item not found")

@app.post("/items")
async def create_item(item: Item):
    item.id = len(items_db) + 1
    items_db.append(item)
    return item

@app.put("/items/{item_id}")
async def update_item(item_id: int, updated_item: Item):
    for idx, item in enumerate(items_db):
        if item.id == item_id:
            items_db[idx] = updated_item
            return updated_item
    raise HTTPException(status_code=404, detail="Item not found")

@app.delete("/items/{item_id}")
async def delete_item(item_id: int):
    for idx, item in enumerate(items_db):
        if item.id == item_id:
            items_db.pop(idx)
            return {"message": "Item deleted"}
    raise HTTPException(status_code=404, detail="Item not found")`
      } else if (desc.toLowerCase().includes('class') || desc.toLowerCase().includes('oop')) {
        return `class BankAccount:
    """
    A simple bank account class demonstrating OOP principles.
    """
    def __init__(self, account_holder: str, initial_balance: float = 0):
        self.account_holder = account_holder
        self.__balance = initial_balance  # Private attribute
        self.transaction_history = []

    def deposit(self, amount: float) -> None:
        if amount > 0:
            self.__balance += amount
            self.transaction_history.append(f"Deposited: \${amount:.2f}")
            print(f"Deposited \${amount:.2f}. New balance: \${self.__balance:.2f}")
        else:
            print("Deposit amount must be positive")

    def withdraw(self, amount: float) -> bool:
        if amount > self.__balance:
            print("Insufficient funds")
            return False
        elif amount <= 0:
            print("Withdrawal amount must be positive")
            return False
        else:
            self.__balance -= amount
            self.transaction_history.append(f"Withdrew: \${amount:.2f}")
            print(f"Withdrew \${amount:.2f}. New balance: \${self.__balance:.2f}")
            return True

    def get_balance(self) -> float:
        return self.__balance

    def display_history(self) -> None:
        print(f"\\nTransaction History for {self.account_holder}:")
        for transaction in self.transaction_history:
            print(f"  - {transaction}")

# Example usage
account = BankAccount("John Doe", 1000)
account.deposit(500)
account.withdraw(200)
print(f"Current balance: \${account.get_balance():.2f}")
account.display_history()`
      } else {
        return `# ${desc}

def main():
    """
    Main function implementing: ${desc}
    """
    # Initialize variables
    data = []

    # Process data
    for item in data:
        process_item(item)

    return data

def process_item(item):
    """
    Process individual item
    """
    # Implementation here
    return item

if __name__ == "__main__":
    result = main()
    print(f"Result: {result}")`
      }
    },
    explanation: (desc: string) => {
      if (desc.toLowerCase().includes('sort')) {
        return 'This implementation uses the quicksort algorithm, which is an efficient divide-and-conquer sorting method. It selects a pivot element and partitions the array into three parts: elements less than the pivot, equal to the pivot, and greater than the pivot. The function recursively sorts the left and right partitions.'
      } else if (desc.toLowerCase().includes('api')) {
        return 'This FastAPI application provides a complete RESTful API with CRUD operations. It includes endpoints for creating, reading, updating, and deleting items. The API uses Pydantic models for data validation and includes proper error handling with HTTP status codes.'
      } else if (desc.toLowerCase().includes('class')) {
        return 'This class demonstrates object-oriented programming with encapsulation (private balance attribute), methods for deposits and withdrawals, and transaction history tracking. It includes input validation and proper error handling.'
      } else {
        return `This code provides a basic structure for: ${desc}. It includes a main function for organizing the logic and placeholder functions that can be expanded based on specific requirements.`
      }
    }
  },
  javascript: {
    template: (desc: string) => {
      if (desc.toLowerCase().includes('sort')) {
        return `/**
 * Quicksort algorithm implementation
 * @param {number[]} arr - Array to be sorted
 * @returns {number[]} - Sorted array
 */
function quicksort(arr) {
    if (arr.length <= 1) {
        return arr;
    }

    const pivot = arr[Math.floor(arr.length / 2)];
    const left = arr.filter(x => x < pivot);
    const middle = arr.filter(x => x === pivot);
    const right = arr.filter(x => x > pivot);

    return [...quicksort(left), ...middle, ...quicksort(right)];
}

// Example usage
const numbers = [64, 34, 25, 12, 22, 11, 90];
const sortedNumbers = quicksort(numbers);
console.log('Sorted array:', sortedNumbers);`
      } else if (desc.toLowerCase().includes('async') || desc.toLowerCase().includes('fetch')) {
        return `/**
 * Fetch data from API with error handling
 */
async function fetchData(url) {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(\`HTTP error! status: \${response.status}\`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching data:', error);
        throw error;
    }
}

/**
 * Process multiple API calls concurrently
 */
async function fetchMultipleUrls(urls) {
    try {
        const promises = urls.map(url => fetchData(url));
        const results = await Promise.all(promises);
        return results;
    } catch (error) {
        console.error('Error in batch fetch:', error);
        return [];
    }
}

// Example usage
const apiUrl = 'https://api.example.com/data';
fetchData(apiUrl)
    .then(data => console.log('Data:', data))
    .catch(error => console.error('Failed:', error));`
      } else {
        return `/**
 * ${desc}
 */
function main() {
    const data = [];

    // Process data
    data.forEach(item => {
        processItem(item);
    });

    return data;
}

function processItem(item) {
    // Implementation here
    return item;
}

// Execute
const result = main();
console.log('Result:', result);`
      }
    },
    explanation: (desc: string) => {
      if (desc.toLowerCase().includes('sort')) {
        return 'JavaScript implementation of quicksort using modern ES6+ syntax with arrow functions and spread operators. The algorithm efficiently sorts arrays by partitioning around a pivot element.'
      } else if (desc.toLowerCase().includes('async')) {
        return 'This code demonstrates modern async/await patterns for handling asynchronous operations. It includes proper error handling with try-catch blocks and shows how to handle multiple concurrent API calls using Promise.all().'
      } else {
        return `JavaScript implementation for: ${desc}. Uses modern ES6+ features and follows best practices for code organization.`
      }
    }
  },
  java: {
    template: (desc: string) => {
      return `import java.util.*;

public class Solution {
    /**
     * ${desc}
     */
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Example usage
        int[] arr = {64, 34, 25, 12, 22, 11, 90};
        solution.quicksort(arr, 0, arr.length - 1);

        System.out.println("Sorted array: " + Arrays.toString(arr));
    }

    public void quicksort(int[] arr, int low, int high) {
        if (low < high) {
            int pivotIndex = partition(arr, low, high);
            quicksort(arr, low, pivotIndex - 1);
            quicksort(arr, pivotIndex + 1, high);
        }
    }

    private int partition(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1;

        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                i++;
                swap(arr, i, j);
            }
        }

        swap(arr, i + 1, high);
        return i + 1;
    }

    private void swap(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
}`
    },
    explanation: (desc: string) => {
      return 'Java implementation with proper class structure, method organization, and type safety. Follows Java naming conventions and best practices.'
    }
  },
  typescript: {
    template: (desc: string) => {
      return `/**
 * ${desc}
 */

interface DataItem {
    id: number;
    value: string;
}

function quicksort<T>(arr: T[], compareFn: (a: T, b: T) => number): T[] {
    if (arr.length <= 1) {
        return arr;
    }

    const pivot = arr[Math.floor(arr.length / 2)];
    const left = arr.filter(x => compareFn(x, pivot) < 0);
    const middle = arr.filter(x => compareFn(x, pivot) === 0);
    const right = arr.filter(x => compareFn(x, pivot) > 0);

    return [...quicksort(left, compareFn), ...middle, ...quicksort(right, compareFn)];
}

// Example usage
const numbers: number[] = [64, 34, 25, 12, 22, 11, 90];
const sortedNumbers = quicksort(numbers, (a, b) => a - b);
console.log('Sorted array:', sortedNumbers);

const items: DataItem[] = [
    { id: 3, value: 'three' },
    { id: 1, value: 'one' },
    { id: 2, value: 'two' }
];
const sortedItems = quicksort(items, (a, b) => a.id - b.id);
console.log('Sorted items:', sortedItems);`
    },
    explanation: (desc: string) => {
      return 'TypeScript implementation with full type safety, generic types, and interfaces. Demonstrates type-safe sorting with custom comparison functions.'
    }
  },
  cpp: {
    template: (desc: string) => {
      return `#include <iostream>
#include <vector>
#include <algorithm>

/**
 * ${desc}
 */

class Solution {
public:
    void quicksort(std::vector<int>& arr, int low, int high) {
        if (low < high) {
            int pivotIndex = partition(arr, low, high);
            quicksort(arr, low, pivotIndex - 1);
            quicksort(arr, pivotIndex + 1, high);
        }
    }

private:
    int partition(std::vector<int>& arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1;

        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                i++;
                std::swap(arr[i], arr[j]);
            }
        }

        std::swap(arr[i + 1], arr[high]);
        return i + 1;
    }
};

int main() {
    Solution solution;
    std::vector<int> arr = {64, 34, 25, 12, 22, 11, 90};

    std::cout << "Original array: ";
    for (int num : arr) std::cout << num << " ";
    std::cout << std::endl;

    solution.quicksort(arr, 0, arr.size() - 1);

    std::cout << "Sorted array: ";
    for (int num : arr) std::cout << num << " ";
    std::cout << std::endl;

    return 0;
}`
    },
    explanation: (desc: string) => {
      return 'C++ implementation using modern C++11/14 features with STL containers. Includes proper class structure and memory-efficient sorting.'
    }
  },
  go: {
    template: (desc: string) => {
      return `package main

import "fmt"

// ${desc}

func quicksort(arr []int) []int {
    if len(arr) <= 1 {
        return arr
    }

    pivot := arr[len(arr)/2]
    var left, middle, right []int

    for _, x := range arr {
        switch {
        case x < pivot:
            left = append(left, x)
        case x == pivot:
            middle = append(middle, x)
        case x > pivot:
            right = append(right, x)
        }
    }

    result := append(quicksort(left), middle...)
    result = append(result, quicksort(right)...)
    return result
}

func main() {
    numbers := []int{64, 34, 25, 12, 22, 11, 90}
    fmt.Println("Original array:", numbers)

    sorted := quicksort(numbers)
    fmt.Println("Sorted array:", sorted)
}`
    },
    explanation: (desc: string) => {
      return 'Go implementation following idiomatic Go patterns with proper slice handling and error management.'
    }
  },
  rust: {
    template: (desc: string) => {
      return `// ${desc}

fn quicksort<T: Ord + Clone>(arr: &[T]) -> Vec<T> {
    if arr.len() <= 1 {
        return arr.to_vec();
    }

    let pivot = &arr[arr.len() / 2];
    let left: Vec<T> = arr.iter().filter(|x| x < &pivot).cloned().collect();
    let middle: Vec<T> = arr.iter().filter(|x| x == &pivot).cloned().collect();
    let right: Vec<T> = arr.iter().filter(|x| x > &pivot).cloned().collect();

    let mut result = quicksort(&left);
    result.extend(middle);
    result.extend(quicksort(&right));
    result
}

fn main() {
    let numbers = vec![64, 34, 25, 12, 22, 11, 90];
    println!("Original array: {:?}", numbers);

    let sorted = quicksort(&numbers);
    println!("Sorted array: {:?}", sorted);
}`
    },
    explanation: (desc: string) => {
      return 'Rust implementation with memory safety guarantees, ownership rules, and zero-cost abstractions. Uses generic types with trait bounds for flexibility.'
    }
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { prompt, language } = body

    if (!prompt || !language) {
      return NextResponse.json(
        { error: 'Prompt and language are required' },
        { status: 400 }
      )
    }

    const templates = codeTemplates[language] || codeTemplates.python
    const code = templates.template(prompt)
    const explanation = templates.explanation(prompt)

    return NextResponse.json({
      code,
      language,
      explanation
    })
  } catch (error) {
    console.error('Error generating code:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
