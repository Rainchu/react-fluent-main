import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const ElementFrequencyContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Element Frequency</h2>
        <p className="text-muted-foreground leading-relaxed">
          Counting how many times each element appears in an array is a fundamental operation
          in data analysis. JavaScript provides several approaches to count element occurrences,
          from simple reduce patterns to modern Map structures. Understanding these methods
          helps you analyze and process data efficiently.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 1: Using reduce() with Object</h3>
        <CodeBlock
          code={`// Count occurrences using reduce and object
const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];

const frequency = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});

console.log(frequency);
// { apple: 3, banana: 2, orange: 1 }

// More explicit version
const numbers = [1, 2, 3, 2, 4, 3, 5, 1, 2];
const count = numbers.reduce((acc, num) => {
  if (acc[num]) {
    acc[num] += 1;
  } else {
    acc[num] = 1;
  }
  return acc;
}, {});

console.log(count);
// { '1': 2, '2': 3, '3': 2, '4': 1, '5': 1 }

// Get most frequent element
const mostFrequent = Object.keys(frequency).reduce((a, b) => 
  frequency[a] > frequency[b] ? a : b
);
console.log("Most frequent:", mostFrequent);  // apple`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 2: Using Map</h3>
        <CodeBlock
          code={`// Use Map for better type preservation
const items = ['a', 'b', 'a', 'c', 'b', 'a'];
const frequencyMap = new Map();

items.forEach(item => {
  frequencyMap.set(item, (frequencyMap.get(item) || 0) + 1);
});

console.log(frequencyMap);
// Map(3) { 'a' => 3, 'b' => 2, 'c' => 1 }

// Convert to object
const frequencyObj = Object.fromEntries(frequencyMap);
console.log(frequencyObj);
// { a: 3, b: 2, c: 1 }

// Works with any data type (not just strings)
const mixed = [1, '1', 2, '2', 1, 2];
const mixedMap = new Map();

mixed.forEach(item => {
  mixedMap.set(item, (mixedMap.get(item) || 0) + 1);
});

console.log(mixedMap);
// Map(4) { 1 => 2, '1' => 1, 2 => 2, '2' => 1 }

// Find item with max frequency
const maxEntry = [...frequencyMap.entries()].reduce((a, b) => 
  a[1] > b[1] ? a : b
);
console.log("Most frequent:", maxEntry[0], "appears", maxEntry[1], "times");`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 3: Using for...of Loop</h3>
        <CodeBlock
          code={`// Manual counting with loop
function countFrequency(arr) {
  const frequency = {};
  
  for (const item of arr) {
    if (frequency[item]) {
      frequency[item]++;
    } else {
      frequency[item] = 1;
    }
  }
  
  return frequency;
}

const colors = ['red', 'blue', 'red', 'green', 'blue', 'red'];
const colorCount = countFrequency(colors);
console.log(colorCount);
// { red: 3, blue: 2, green: 1 }

// Find elements appearing more than once
function findDuplicates(arr) {
  const frequency = {};
  const duplicates = [];
  
  for (const item of arr) {
    frequency[item] = (frequency[item] || 0) + 1;
  }
  
  for (const [key, count] of Object.entries(frequency)) {
    if (count > 1) {
      duplicates.push(key);
    }
  }
  
  return duplicates;
}

const numbers = [1, 2, 3, 2, 4, 3, 5, 1];
console.log("Duplicates:", findDuplicates(numbers));  // ['1', '2', '3']`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 4: Count Specific Element</h3>
        <CodeBlock
          code={`// Count occurrences of specific element
const numbers = [1, 2, 3, 2, 4, 2, 5, 2, 6];

// Using filter
const countOf2 = numbers.filter(n => n === 2).length;
console.log("Count of 2:", countOf2);  // 4

// Using reduce
const count = numbers.reduce((acc, n) => n === 2 ? acc + 1 : acc, 0);
console.log("Count of 2:", count);  // 4

// Using for loop
let counter = 0;
for (const num of numbers) {
  if (num === 2) counter++;
}
console.log("Count of 2:", counter);  // 4

// Count multiple specific elements
function countElements(arr, elements) {
  return elements.map(el => ({
    element: el,
    count: arr.filter(item => item === el).length
  }));
}

const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];
const counts = countElements(fruits, ['apple', 'banana']);
console.log(counts);
// [{ element: 'apple', count: 3 }, { element: 'banana', count: 2 }]`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Advanced Frequency Analysis</h3>
        <CodeBlock
          code={`// Get sorted frequency distribution
function getFrequencyDistribution(arr) {
  const frequency = arr.reduce((acc, item) => {
    acc[item] = (acc[item] || 0) + 1;
    return acc;
  }, {});
  
  // Sort by frequency (descending)
  return Object.entries(frequency)
    .sort((a, b) => b[1] - a[1])
    .map(([item, count]) => ({ item, count }));
}

const words = ['the', 'quick', 'brown', 'fox', 'the', 'the', 'quick'];
const distribution = getFrequencyDistribution(words);
console.log(distribution);
// [
//   { item: 'the', count: 3 },
//   { item: 'quick', count: 2 },
//   { item: 'brown', count: 1 },
//   { item: 'fox', count: 1 }
// ]

// Find mode (most frequent element)
function findMode(arr) {
  const frequency = {};
  let maxCount = 0;
  let mode = null;
  
  for (const item of arr) {
    frequency[item] = (frequency[item] || 0) + 1;
    
    if (frequency[item] > maxCount) {
      maxCount = frequency[item];
      mode = item;
    }
  }
  
  return { mode, count: maxCount };
}

const scores = [85, 90, 85, 92, 85, 78, 90];
console.log(findMode(scores));  // { mode: '85', count: 3 }

// Find all modes (multiple elements with same max frequency)
function findAllModes(arr) {
  const frequency = arr.reduce((acc, item) => {
    acc[item] = (acc[item] || 0) + 1;
    return acc;
  }, {});
  
  const maxCount = Math.max(...Object.values(frequency));
  
  return Object.entries(frequency)
    .filter(([_, count]) => count === maxCount)
    .map(([item, count]) => ({ item, count }));
}

const data = [1, 2, 3, 2, 3, 4];
console.log(findAllModes(data));  // [{ item: '2', count: 2 }, { item: '3', count: 2 }]

// Calculate percentage distribution
function getPercentageDistribution(arr) {
  const frequency = arr.reduce((acc, item) => {
    acc[item] = (acc[item] || 0) + 1;
    return acc;
  }, {});
  
  const total = arr.length;
  
  return Object.entries(frequency).map(([item, count]) => ({
    item,
    count,
    percentage: ((count / total) * 100).toFixed(2) + '%'
  }));
}

const votes = ['A', 'B', 'A', 'C', 'A', 'B', 'A'];
console.log(getPercentageDistribution(votes));
// [
//   { item: 'A', count: 4, percentage: '57.14%' },
//   { item: 'B', count: 2, percentage: '28.57%' },
//   { item: 'C', count: 1, percentage: '14.29%' }
// ]`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Try different frequency counting methods
const survey = ['yes', 'no', 'yes', 'maybe', 'yes', 'no', 'yes', 'maybe', 'yes'];

console.log("=== Survey responses ===");
console.log(survey);

console.log("\\n=== Method 1: Basic frequency count ===");
const frequency = survey.reduce((acc, response) => {
  acc[response] = (acc[response] || 0) + 1;
  return acc;
}, {});
console.log(frequency);

console.log("\\n=== Method 2: Sorted by frequency ===");
const sorted = Object.entries(frequency)
  .sort((a, b) => b[1] - a[1])
  .map(([item, count]) => ({ response: item, count }));
console.log(sorted);

console.log("\\n=== Method 3: With percentages ===");
const total = survey.length;
const withPercentage = Object.entries(frequency).map(([item, count]) => ({
  response: item,
  count,
  percentage: ((count / total) * 100).toFixed(1) + '%'
}));
console.log(withPercentage);

console.log("\\n=== Find most popular response ===");
const mostPopular = Object.entries(frequency).reduce((a, b) => 
  a[1] > b[1] ? a : b
);
console.log(\`"\${mostPopular[0]}" with \${mostPopular[1]} votes\`);

console.log("\\n=== Find unique responses ===");
const uniqueCount = Object.keys(frequency).length;
console.log("Total unique responses:", uniqueCount);

// Try your own data!`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Performance Comparison</h3>
        <div className="bg-card border border-border rounded-lg p-6 space-y-3">
          <div>
            <strong>reduce() with Object:</strong> Fast and concise for most cases
          </div>
          <div>
            <strong>Map:</strong> Better type preservation, slightly slower
          </div>
          <div>
            <strong>for...of loop:</strong> Most explicit, good performance
          </div>
          <div>
            <strong>filter() for specific:</strong> Simple but creates new array
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Best Practices</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Use reduce() with objects for simple frequency counting</li>
          <li>Use Map when working with non-string keys or need type preservation</li>
          <li>For single element count, filter().length is cleanest</li>
          <li>Sort frequency results when order matters</li>
          <li>Consider adding percentage calculations for better insights</li>
          <li>Cache frequency counts if used multiple times</li>
        </ul>
      </section>
    </div>
  );
};
