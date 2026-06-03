// ============================================================================
// ASYNC/AWAIT CHECKPOINT - QUICK TEST & DEMO
// ============================================================================

// Simple delay helper
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// ============================================================================
// TASK 01: ITERATION - TEST CODE
// ============================================================================

async function task01_demo() {
  console.log('\n╔════════════════════════════════════════════════════════╗');
  console.log('║           TASK 01: ITERATING WITH ASYNC/AWAIT          ║');
  console.log('╚════════════════════════════════════════════════════════╝\n');
  
  async function iterateWithAsyncAwait(values) {
    for (const value of values) {
      console.log(`  Logging: ${value}`);
      await delay(1000);
    }
  }
  
  console.log('Processing array: [100, 200, 300]\n');
  await iterateWithAsyncAwait([100, 200, 300]);
  console.log('✓ Task 01 complete!\n');
}

// TEST:
// await task01_demo();


// ============================================================================
// TASK 02: AWAITING A CALL - TEST CODE
// ============================================================================

async function task02_demo() {
  console.log('\n╔════════════════════════════════════════════════════════╗');
  console.log('║          TASK 02: AWAITING A CALL (API FETCH)          ║');
  console.log('╚════════════════════════════════════════════════════════╝\n');
  
  // Simulated API
  async function simulateAPICall(userId) {
    console.log(`  [API] Fetching user ${userId}...`);
    await delay(1500);
    return {
      id: userId,
      name: 'John Doe',
      email: 'john@example.com',
      role: 'Developer'
    };
  }
  
  async function awaitCall(userId = 1) {
    const data = await simulateAPICall(userId);
    return data;
  }
  
  console.log('Fetching user data from simulated API...\n');
  const user = await awaitCall(42);
  console.log('API Response:');
  console.log(`  Name: ${user.name}`);
  console.log(`  Email: ${user.email}`);
  console.log(`  Role: ${user.role}`);
  console.log('\n✓ Task 02 complete!\n');
}

// TEST:
// await task02_demo();


// ============================================================================
// TASK 03: ERROR HANDLING - TEST CODE
// ============================================================================

async function task03_demo() {
  console.log('\n╔════════════════════════════════════════════════════════╗');
  console.log('║      TASK 03: HANDLING ERRORS WITH ASYNC/AWAIT        ║');
  console.log('╚════════════════════════════════════════════════════════╝\n');
  
  // Simulated API with error capability
  async function simulateAPICall(userId, shouldFail = false) {
    await delay(1000);
    if (shouldFail) {
      throw new Error(`User ${userId} not found`);
    }
    return { id: userId, name: `User ${userId}`, email: `user${userId}@example.com` };
  }
  
  async function awaitCallWithErrorHandling(userId, shouldFail = false) {
    try {
      const data = await simulateAPICall(userId, shouldFail);
      return { success: true, data };
    } catch (error) {
      return { success: false, message: `Failed: ${error.message}` };
    }
  }
  
  // Test success case
  console.log('Test 1: Successful API call\n');
  const result1 = await awaitCallWithErrorHandling(1, false);
  console.log(`  Result: ${result1.success ? '✓ Success' : '✗ Failed'}`);
  if (result1.success) {
    console.log(`  User: ${result1.data.name} (${result1.data.email})`);
  }
  
  // Test error case
  console.log('\nTest 2: Failed API call (error handling)\n');
  const result2 = await awaitCallWithErrorHandling(999, true);
  console.log(`  Result: ${result2.success ? '✓ Success' : '✗ Failed'}`);
  if (!result2.success) {
    console.log(`  Error message: ${result2.message}`);
    console.log(`  Recovered gracefully!`);
  }
  
  console.log('\n✓ Task 03 complete!\n');
}

// TEST:
// await task03_demo();


// ============================================================================
// TASK 04: CHAINING - TEST CODE
// ============================================================================

async function task04_demo() {
  console.log('\n╔════════════════════════════════════════════════════════╗');
  console.log('║      TASK 04: CHAINING ASYNC/AWAIT (SEQUENTIAL)       ║');
  console.log('╚════════════════════════════════════════════════════════╝\n');
  
  async function stepOne() {
    console.log('  ⏳ Step 1: Uploading image...');
    await delay(1000);
    console.log('  ✓ Step 1 complete');
    return 'image-url.jpg';
  }
  
  async function stepTwo(imageUrl) {
    console.log(`  ⏳ Step 2: Creating post with ${imageUrl}...`);
    await delay(1000);
    console.log('  ✓ Step 2 complete');
    return { id: 1, title: 'My Blog Post' };
  }
  
  async function stepThree(postId) {
    console.log(`  ⏳ Step 3: Publishing post ${postId}...`);
    await delay(1000);
    console.log('  ✓ Step 3 complete');
    return { published: true, timestamp: new Date().toISOString() };
  }
  
  async function chainedAsyncFunctions() {
    console.log('Running functions sequentially (each waits for the previous):\n');
    const image = await stepOne();
    const post = await stepTwo(image);
    const published = await stepThree(post.id);
    return { image, post, published };
  }
  
  console.log('Timeline:\n');
  const start = Date.now();
  await chainedAsyncFunctions();
  const duration = Date.now() - start;
  
  console.log(`\n⏱️  Total time: ${duration}ms (3 seconds for 3 sequential operations)`);
  console.log('✓ Task 04 complete!\n');
}

// TEST:
// await task04_demo();


// ============================================================================
// TASK 05: CONCURRENT REQUESTS - TEST CODE
// ============================================================================

async function task05_demo() {
  console.log('\n╔════════════════════════════════════════════════════════╗');
  console.log('║      TASK 05: AWAITING CONCURRENT REQUESTS             ║');
  console.log('╚════════════════════════════════════════════════════════╝\n');
  
  async function fetchUser(userId) {
    console.log(`  [API 1] Fetching user ${userId}...`);
    await delay(1200);
    console.log(`  [API 1] Received user ${userId}`);
    return { id: userId, name: `User ${userId}` };
  }
  
  async function fetchPosts(userId) {
    console.log(`  [API 2] Fetching posts for user ${userId}...`);
    await delay(1200);
    console.log(`  [API 2] Received posts for user ${userId}`);
    return [{ id: 1, title: 'Post 1' }, { id: 2, title: 'Post 2' }];
  }
  
  async function concurrentRequests() {
    console.log('Running both requests CONCURRENTLY (at the same time):\n');
    const start = Date.now();
    
    const [user, posts] = await Promise.all([
      fetchUser(1),
      fetchPosts(1)
    ]);
    
    const duration = Date.now() - start;
    return { user, posts, duration };
  }
  
  const result = await concurrentRequests();
  
  console.log(`\nResults received:`);
  console.log(`  User: ${result.user.name}`);
  console.log(`  Posts: ${result.posts.length} posts`);
  console.log(`\n⏱️  Total time: ${result.duration}ms`);
  console.log('✓ Concurrent execution: Both ran at same time (1.2 sec)');
  console.log('✓ If sequential: Would be 2.4 seconds (2x slower)\n');
  console.log('✓ Task 05 complete!\n');
}

// TEST:
// await task05_demo();


// ============================================================================
// RUN ALL DEMOS
// ============================================================================

async function runAllDemos() {
  console.log('═══════════════════════════════════════════════════════');
  console.log('     ASYNC/AWAIT CHECKPOINT - ALL DEMOS');
  console.log('═══════════════════════════════════════════════════════');
  
  try {
    // Run each demo
    await task01_demo();
    await task02_demo();
    await task03_demo();
    await task04_demo();
    await task05_demo();
    
    console.log('═══════════════════════════════════════════════════════');
    console.log('✓ ALL DEMOS COMPLETED SUCCESSFULLY!');
    console.log('═══════════════════════════════════════════════════════\n');
  } catch (error) {
    console.error('❌ Error during demo:', error.message);
  }
}

// Uncomment to run all demos:
// runAllDemos();


// ============================================================================
// INDIVIDUAL TEST FUNCTIONS (Run one at a time)
// ============================================================================

/*
To test individual tasks, uncomment one of these:

- await task01_demo();  // Iteration test
- await task02_demo();  // API fetch test
- await task03_demo();  // Error handling test
- await task04_demo();  // Chaining test
- await task05_demo();  // Concurrent requests test

Or run all at once:
- await runAllDemos();

Examples of running in Node.js:

node --eval "
import('./async-await-solutions.js').then(module => {
  module.iterateWithAsyncAwait([10, 20, 30]);
});
"

Or in browser console:
import { concurrentRequests } from './async-await-solutions.js';
await concurrentRequests();
*/


// ============================================================================
// SIDE-BY-SIDE COMPARISON: Sequential vs Concurrent
// ============================================================================

async function comparePerformance() {
  console.log('\n═══════════════════════════════════════════════════════');
  console.log('  PERFORMANCE: SEQUENTIAL vs CONCURRENT');
  console.log('═══════════════════════════════════════════════════════\n');
  
  // Simulated API calls
  const simulateCall = async (name) => {
    await delay(1000);
    return { name, timestamp: new Date().getTime() };
  };
  
  // Sequential approach
  console.log('SEQUENTIAL Execution (one after another):');
  console.log('Time: 1s + 1s + 1s = 3 seconds\n');
  let start = Date.now();
  const seq1 = await simulateCall('API 1');
  const seq2 = await simulateCall('API 2');
  const seq3 = await simulateCall('API 3');
  console.log(`✓ Completed in ${Date.now() - start}ms\n`);
  
  // Concurrent approach
  console.log('CONCURRENT Execution (all at the same time):');
  console.log('Time: max(1s, 1s, 1s) = 1 second\n');
  start = Date.now();
  const [con1, con2, con3] = await Promise.all([
    simulateCall('API 1'),
    simulateCall('API 2'),
    simulateCall('API 3')
  ]);
  const concurrentTime = Date.now() - start;
  console.log(`✓ Completed in ${concurrentTime}ms\n`);
  
  console.log('═══════════════════════════════════════════════════════');
  console.log('CONCLUSION: Concurrent is 3x faster when requests are');
  console.log('            independent from each other!');
  console.log('═══════════════════════════════════════════════════════\n');
}

// TEST:
// await comparePerformance();


// ============================================================================
// EXPORT FOR TESTING
// ============================================================================

export {
  task01_demo,
  task02_demo,
  task03_demo,
  task04_demo,
  task05_demo,
  runAllDemos,
  comparePerformance
};
