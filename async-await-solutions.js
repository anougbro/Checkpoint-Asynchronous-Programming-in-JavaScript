// ============================================================================
// ASYNC/AWAIT CHECKPOINT SOLUTIONS
// ============================================================================

// Helper function to simulate API delays
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// ============================================================================
// TASK 01: Iterating with Async/Await
// ============================================================================
async function iterateWithAsyncAwait(values) {
  console.log('\n--- TASK 01: Iterating with Async/Await ---');
  console.log(`Processing array: [${values.join(', ')}]\n`);
  
  for (const value of values) {
    console.log(`Logging value: ${value}`);
    await delay(1000); // Wait 1 second between each log
  }
  
  console.log('✓ Iteration complete!\n');
}

// ============================================================================
// TASK 02: Awaiting a Call (Simulating API Fetch)
// ============================================================================
async function simulateAPICall(userId) {
  // Simulate API delay
  await delay(1500);
  
  // Simulate API response
  return {
    id: userId,
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Developer'
  };
}

async function awaitCall(userId = 1) {
  console.log('--- TASK 02: Awaiting a Call ---');
  console.log(`Fetching user data for ID: ${userId}\n`);
  
  const data = await simulateAPICall(userId);
  
  console.log('API Response received:');
  console.log(JSON.stringify(data, null, 2));
  console.log('✓ Data fetching complete!\n');
  
  return data;
}

// ============================================================================
// TASK 03: Handling Errors with Async/Await
// ============================================================================
async function simulateAPICallWithError(userId, shouldFail = false) {
  await delay(1000);
  
  if (shouldFail) {
    throw new Error(`Failed to fetch user with ID: ${userId}. User not found.`);
  }
  
  return {
    id: userId,
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'Designer'
  };
}

async function awaitCallWithErrorHandling(userId = 1, shouldFail = false) {
  console.log('--- TASK 03: Handling Errors with Async/Await ---');
  console.log(`Attempting to fetch user data for ID: ${userId}\n`);
  
  try {
    const data = await simulateAPICallWithError(userId, shouldFail);
    console.log('API Response received:');
    console.log(JSON.stringify(data, null, 2));
    console.log('✓ Data fetched successfully!\n');
    return data;
  } catch (error) {
    console.error(`❌ Error caught: ${error.message}`);
    console.log('User-friendly message: Unable to retrieve user data. Please try again later.\n');
    return null;
  }
}

// ============================================================================
// TASK 04: Chaining Async/Await (Sequential Calls)
// ============================================================================
async function firstAsyncFunction() {
  await delay(1000);
  console.log('1️⃣  First async function completed');
  return 'First result';
}

async function secondAsyncFunction() {
  await delay(1000);
  console.log('2️⃣  Second async function completed');
  return 'Second result';
}

async function thirdAsyncFunction() {
  await delay(1000);
  console.log('3️⃣  Third async function completed');
  return 'Third result';
}

async function chainedAsyncFunctions() {
  console.log('--- TASK 04: Chaining Async/Await (Sequential) ---');
  console.log('Calling three functions sequentially...\n');
  
  const result1 = await firstAsyncFunction();
  const result2 = await secondAsyncFunction();
  const result3 = await thirdAsyncFunction();
  
  console.log(`\n✓ All functions completed in sequence`);
  console.log(`Results: [${result1}, ${result2}, ${result3}]\n`);
  
  return [result1, result2, result3];
}

// ============================================================================
// TASK 05: Awaiting Concurrent Requests
// ============================================================================
async function fetchUserData(userId) {
  await delay(1200);
  return {
    id: userId,
    name: `User ${userId}`,
    email: `user${userId}@example.com`
  };
}

async function fetchPostData(postId) {
  await delay(1200);
  return {
    postId: postId,
    title: `Post Title ${postId}`,
    content: `This is the content of post ${postId}`
  };
}

async function concurrentRequests() {
  console.log('--- TASK 05: Awaiting Concurrent Requests ---');
  console.log('Making two API calls concurrently...\n');
  
  const startTime = Date.now();
  
  // Using Promise.all() to run requests concurrently
  const [userData, postData] = await Promise.all([
    fetchUserData(1),
    fetchPostData(101)
  ]);
  
  const endTime = Date.now();
  const duration = endTime - startTime;
  
  console.log('Both requests completed!');
  console.log('\nUser Data:');
  console.log(JSON.stringify(userData, null, 2));
  console.log('\nPost Data:');
  console.log(JSON.stringify(postData, null, 2));
  console.log(`\n✓ Combined results (completed in ${duration}ms)`);
  console.log(`Note: Running concurrently saved ~${2400 - duration}ms vs sequential\n`);
  
  return { userData, postData };
}

// ============================================================================
// BONUS: Awaiting Parallel Calls (Multiple URLs)
// ============================================================================
async function fetchFromURL(url) {
  // Simulate fetching from a URL
  const delay_time = Math.random() * 2000 + 1000; // Random delay 1-3 seconds
  await delay(delay_time);
  
  return {
    url: url,
    status: 200,
    data: `Content from ${url}`,
    fetchTime: `${Math.round(delay_time)}ms`
  };
}

async function parallelCalls(urls) {
  console.log('--- BONUS: Awaiting Parallel Calls ---');
  console.log(`Fetching data from ${urls.length} URLs concurrently:\n`);
  urls.forEach((url, index) => {
    console.log(`  ${index + 1}. ${url}`);
  });
  console.log();
  
  const startTime = Date.now();
  
  try {
    // Fetch all URLs concurrently
    const responses = await Promise.all(
      urls.map(url => fetchFromURL(url))
    );
    
    const endTime = Date.now();
    const totalDuration = endTime - startTime;
    
    console.log('\n✓ All requests completed!\n');
    responses.forEach((response, index) => {
      console.log(`Response ${index + 1}:`);
      console.log(`  URL: ${response.url}`);
      console.log(`  Status: ${response.status}`);
      console.log(`  Data: ${response.data}`);
      console.log(`  Fetch Time: ${response.fetchTime}\n`);
    });
    
    console.log(`Total duration: ${totalDuration}ms (running concurrently)\n`);
    return responses;
  } catch (error) {
    console.error(`❌ Error fetching URLs: ${error.message}\n`);
    return null;
  }
}

// ============================================================================
// MAIN EXECUTION
// ============================================================================
async function runAllTasks() {
  console.log('╔════════════════════════════════════════════════════════╗');
  console.log('║       ASYNC/AWAIT CHECKPOINT SOLUTIONS                 ║');
  console.log('╚════════════════════════════════════════════════════════╝\n');

  try {
    // Task 01: Iterating with Async/Await
    await iterateWithAsyncAwait([10, 20, 30, 40, 50]);
    
    // Task 02: Awaiting a Call
    await awaitCall(42);
    
    // Task 03: Handling Errors with Async/Await
    await awaitCallWithErrorHandling(1, false); // Success case
    await awaitCallWithErrorHandling(999, true); // Error case
    
    // Task 04: Chaining Async/Await
    await chainedAsyncFunctions();
    
    // Task 05: Concurrent Requests
    await concurrentRequests();
    
    // Bonus: Parallel Calls with multiple URLs
    await parallelCalls([
      'https://api.example.com/users',
      'https://api.example.com/posts',
      'https://api.example.com/comments',
      'https://api.example.com/products'
    ]);
    
    console.log('╔════════════════════════════════════════════════════════╗');
    console.log('║              ✓ ALL TASKS COMPLETED!                    ║');
    console.log('╚════════════════════════════════════════════════════════╝\n');
    
  } catch (error) {
    console.error('❌ Unexpected error:', error.message);
  }
}

// Run all tasks
runAllTasks();

// ============================================================================
// EXPORT FUNCTIONS FOR TESTING
// ============================================================================
module.exports = {
  iterateWithAsyncAwait,
  awaitCall,
  awaitCallWithErrorHandling,
  chainedAsyncFunctions,
  concurrentRequests,
  parallelCalls,
  delay
};
