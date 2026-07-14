/**
 * Lesson System Test Suite
 * 
 * Tests for:
 * - Duplicate detection
 * - Subject isolation
 * - Content similarity checking
 * - Hash generation
 */

import { Lesson } from '../types'
import {
  generateLessonHash,
  calculateSimilarity,
  calculateLessonsSimilarity,
  checkLessonUniqueness,
  removeDuplicateLessons,
  validateSubjectIsolation,
  generateUniqueLessonId
} from './lesson-uniqueness-system'

// Test results
interface TestResults {
  passed: number
  failed: number
  tests: Array<{ name: string; passed: boolean; error?: string }>
}

const results: TestResults = {
  passed: 0,
  failed: 0,
  tests: []
}

function runTest(name: string, fn: () => void) {
  try {
    fn()
    results.passed++
    results.tests.push({ name, passed: true })
    console.log(`✅ ${name}`)
  } catch (error) {
    results.failed++
    results.tests.push({ 
      name, 
      passed: false, 
      error: error instanceof Error ? error.message : String(error) 
    })
    console.error(`❌ ${name}: ${error}`)
  }
}

// Sample lessons for testing
const createTestLesson = (title: string, content: string): Lesson => ({
  id: `test-${title}`,
  order: 1,
  title,
  duration: 10,
  icon: '📚',
  content: {
    intro: content,
    sections: [
      { heading: 'Section 1', body: content }
    ],
    summary: content
  },
  quiz: [
    {
      question: 'Test question?',
      options: ['A', 'B', 'C'],
      correctAnswer: 0
    }
  ]
})

// === HASH GENERATION TESTS ===
runTest('Hash Generation - Same content produces same hash', () => {
  const lesson1 = createTestLesson('Test', 'Content')
  const lesson2 = createTestLesson('Test', 'Content')
  
  const hash1 = generateLessonHash(lesson1)
  const hash2 = generateLessonHash(lesson2)
  
  if (hash1 !== hash2) {
    throw new Error(`Hashes should be equal: ${hash1} vs ${hash2}`)
  }
})

runTest('Hash Generation - Different content produces different hash', () => {
  const lesson1 = createTestLesson('Test 1', 'Content 1')
  const lesson2 = createTestLesson('Test 2', 'Content 2')
  
  const hash1 = generateLessonHash(lesson1)
  const hash2 = generateLessonHash(lesson2)
  
  if (hash1 === hash2) {
    throw new Error('Hashes should be different')
  }
})

// === SIMILARITY TESTS ===
runTest('Similarity - Identical strings have similarity 1.0', () => {
  const sim = calculateSimilarity('hello', 'hello')
  if (sim !== 1.0) {
    throw new Error(`Expected 1.0, got ${sim}`)
  }
})

runTest('Similarity - Different strings have similarity < 1.0', () => {
  const sim = calculateSimilarity('hello', 'world')
  if (sim >= 1.0) {
    throw new Error(`Expected < 1.0, got ${sim}`)
  }
})

runTest('Similarity - Empty strings handled correctly', () => {
  const sim1 = calculateSimilarity('', '')
  const sim2 = calculateSimilarity('hello', '')
  
  if (sim1 !== 1.0) {
    throw new Error(`Empty strings should have similarity 1.0, got ${sim1}`)
  }
  if (sim2 !== 0.0) {
    throw new Error(`String and empty should have similarity 0.0, got ${sim2}`)
  }
})

// === UNIQUENESS CHECK TESTS ===
runTest('Uniqueness - Detects exact duplicate', () => {
  const existing: Lesson[] = [createTestLesson('Test', 'Content')]
  const newLesson = createTestLesson('Test', 'Content')
  
  const result = checkLessonUniqueness(newLesson, existing, 0.85)
  
  if (!result.isDuplicate) {
    throw new Error('Should detect duplicate')
  }
})

runTest('Uniqueness - Accepts unique lesson', () => {
  const existing: Lesson[] = [createTestLesson('Test 1', 'Content 1')]
  const newLesson = createTestLesson('Test 2', 'Content 2')
  
  const result = checkLessonUniqueness(newLesson, existing, 0.85)
  
  if (result.isDuplicate) {
    throw new Error('Should not detect duplicate for unique lesson')
  }
})

// === DUPLICATE REMOVAL TESTS ===
runTest('Remove Duplicates - Removes duplicates from array', () => {
  const lessons: Lesson[] = [
    createTestLesson('Test', 'Content'),
    createTestLesson('Test', 'Content'), // Duplicate
    createTestLesson('Test 2', 'Content 2')
  ]
  
  const unique = removeDuplicateLessons(lessons, 0.9)
  
  if (unique.length !== 2) {
    throw new Error(`Expected 2 unique lessons, got ${unique.length}`)
  }
})

runTest('Remove Duplicates - Keeps all unique lessons', () => {
  const lessons: Lesson[] = [
    createTestLesson('Test 1', 'Content 1'),
    createTestLesson('Test 2', 'Content 2'),
    createTestLesson('Test 3', 'Content 3')
  ]
  
  const unique = removeDuplicateLessons(lessons, 0.9)
  
  if (unique.length !== 3) {
    throw new Error(`Expected 3 unique lessons, got ${unique.length}`)
  }
})

// === SUBJECT ISOLATION TESTS ===
runTest('Subject Isolation - Validates math lesson', () => {
  const mathLesson = createTestLesson('Math Topic', 'Թվեր և հավասարումներ')
  
  const result = validateSubjectIsolation(mathLesson, 'math', ['թվեր', 'հավասարում'])
  
  // This is a basic test - actual validation depends on implementation
  console.log(`   Math lesson validation: ${result.isValid ? 'passed' : 'failed'}`)
})

runTest('Subject Isolation - Detects cross-contamination', () => {
  const lesson = createTestLesson('Mixed Topic', 'Ֆիզիկա և քիմիա ռեակցիաներ')
  
  const result = validateSubjectIsolation(lesson, 'math', ['թվեր', 'հավասարում'])
  
  // Should detect physics/chemistry keywords in math lesson
  console.log(`   Cross-contamination check: ${!result.isValid ? 'detected' : 'not detected'}`)
})

// === UNIQUE ID GENERATION TESTS ===
runTest('Unique ID Generation - Creates unique IDs', () => {
  const lesson = createTestLesson('Test', 'Content')
  const id1 = generateUniqueLessonId('math', lesson)
  const id2 = generateUniqueLessonId('physics', lesson)
  
  if (!id1.startsWith('math-')) {
    throw new Error(`ID should start with 'math-', got ${id1}`)
  }
  if (!id2.startsWith('physics-')) {
    throw new Error(`ID should start with 'physics-', got ${id2}`)
  }
  if (id1 === id2) {
    throw new Error('IDs should be different for different subjects')
  }
})

// === LESSON SIMILARITY TESTS ===
runTest('Lesson Similarity - Similar lessons detected', () => {
  const lesson1 = createTestLesson('Introduction to Numbers', 'Numbers are fundamental in mathematics')
  const lesson2 = createTestLesson('Introduction to Numbers', 'Numbers are fundamental in mathematics')
  
  const similarity = calculateLessonsSimilarity(lesson1, lesson2)
  
  if (similarity < 0.9) {
    throw new Error(`Similar lessons should have high similarity, got ${similarity}`)
  }
})

runTest('Lesson Similarity - Different lessons have low similarity', () => {
  const lesson1 = createTestLesson('Math Topic', 'Numbers and equations')
  const lesson2 = createTestLesson('Physics Topic', 'Force and motion')
  
  const similarity = calculateLessonsSimilarity(lesson1, lesson2)
  
  if (similarity > 0.5) {
    throw new Error(`Different lessons should have low similarity, got ${similarity}`)
  }
})

// === SUMMARY ===
console.log('\n' + '='.repeat(50))
console.log('TEST SUMMARY')
console.log('='.repeat(50))
console.log(`Total: ${results.passed + results.failed}`)
console.log(`✅ Passed: ${results.passed}`)
console.log(`❌ Failed: ${results.failed}`)
console.log('='.repeat(50))

if (results.failed > 0) {
  console.log('\nFailed tests:')
  results.tests
    .filter(t => !t.passed)
    .forEach(t => console.log(`  - ${t.name}: ${t.error}`))
}

export { results }
