// ============================================================================
// ASYNC/AWAIT CHECKPOINT - DETAILED GUIDE & EXPLANATIONS
// ============================================================================

/*
OVERVIEW:
This guide covers five essential async/await patterns that you'll use frequently
in real-world JavaScript applications. Each pattern solves different problems
when working with asynchronous code.
*/

// ============================================================================
// TASK 01: ITERATING WITH ASYNC/AWAIT
// ============================================================================

/*
CONCEPT:
When you need to process items in an array one-by-one with asynchronous 
operations between each item. This is useful when you want to maintain order
and wait for each operation to complete before moving to the next.

KEY POINTS:
- Use a for...of loop with async functions
- Each iteration awaits completion before moving to the next
- Maintains sequential order
- Good for rate-limiting or when order matters
*/

async function iterateWithAsyncAwait(values) {
  for (const value of values) {
    console.log(`Processing: ${value}`);
    await delay(1000); // Wait 1 second
  }
}

// USAGE EXAMPLE:
// await iterateWithAsyncAwait(['apple', 'banana', 'cherry']);
// Output:
// Processing: apple     (wait 1s)
// Processing: banana    (wait 1s)
// Processing: cherry    (wait 1s)

// ⚠️  ANTI-PATTERN - Don't do this:
// values.forEach(async (value) => {
//   await delay(1000);
//   console.log(value);
// });
// ^ This doesn't wait! The forEach completes before the delays finish.


// ============================================================================
// TASK 02: AWAITING A CALL (SIMULATING API FETCH)
// ============================================================================

/*
CONCEPT:
The most basic async/await pattern. You call an async function and wait for
its result before continuing. This is used everywhere - fetching data from APIs,
reading files, database queries, etc.

KEY POINTS:
- Use 'await' to pause execution until the promise resolves
- Can only use 'await' inside an 'async' function
- The function returns a promise
- Clean, readable code that looks synchronous
*/

async function awaitCall(userId) {
  // This simulates an API call that takes time
  const data = await fetchUserFromAPI(userId);
  
  // Code below doesn't run until 'await' completes
  console.log('User data:', data);
  return data;
}

// REAL-WORLD EXAMPLE using fetch:
async function awaitCallRealWorld(url) {
  const response = await fetch(url);           // Wait for response
  const data = await response.json();          // Wait for parsing
  return data;
}

// USAGE:
// const user = await awaitCall(1);
// Output: (after API delay)
// User data: { id: 1, name: 'John', ... }


// ============================================================================
// TASK 03: HANDLING ERRORS WITH ASYNC/AWAIT
// ============================================================================

/*
CONCEPT:
Async/await makes error handling much cleaner than promise chains.
Use try/catch blocks just like synchronous code.

KEY POINTS:
- try block contains the await statements
- catch block handles errors
- finally block runs regardless of success/failure
- Much cleaner than .catch() chains
- Can catch multiple awaits in one try block
*/

async function awaitCallWithErrorHandling(userId) {
  try {
    const data = await fetchUserFromAPI(userId);
    console.log('Success:', data);
    return data;
  } catch (error) {
    // Handle the error gracefully
    console.error('Failed to fetch user:', error.message);
    return null; // Return a default value
  } finally {
    // Optional: cleanup code runs always
    console.log('API call attempt completed');
  }
}

// HANDLING MULTIPLE AWAITS:
async function awaitMultipleWithErrorHandling() {
  try {
    const user = await fetchUserFromAPI(1);
    const posts = await fetchPostsFromAPI(user.id);
    const comments = await fetchCommentsFromAPI(posts[0].id);
    return { user, posts, comments };
  } catch (error) {
    console.error('One of the API calls failed:', error.message);
    return null;
  }
}

// USAGE:
// const user = await awaitCallWithErrorHandling(999);
// Output (if failed):
// Failed to fetch user: User not found
// API call attempt completed
// null


// ============================================================================
// TASK 04: CHAINING ASYNC/AWAIT (SEQUENTIAL CALLS)
// ============================================================================

/*
CONCEPT:
Calling multiple async functions one after another, where each one depends
on or waits for the previous one. This is sequential execution.

KEY POINTS:
- Each await waits for the previous operation to finish
- Good when operation B depends on operation A's result
- Slower than parallel execution (but necessary sometimes)
- Read top-to-bottom like synchronous code
*/

async function chainedAsyncFunctions() {
  // These run ONE AT A TIME (sequentially)
  const result1 = await firstAsyncFunction();  // Runs first
  console.log('Got result 1:', result1);
  
  const result2 = await secondAsyncFunction(); // Runs after first completes
  console.log('Got result 2:', result2);
  
  const result3 = await thirdAsyncFunction(); // Runs after second completes
  console.log('Got result 3:', result3);
  
  return [result1, result2, result3];
}

// REAL-WORLD EXAMPLE - Creating a blog post:
async function createBlogPost(title, content) {
  try {
    // Step 1: Upload featured image
    const imageUrl = await uploadImage('featured.jpg');
    
    // Step 2: Create post (depends on image URL)
    const post = await createPost({
      title: title,
      content: content,
      imageUrl: imageUrl  // Uses result from step 1
    });
    
    // Step 3: Publish post (depends on post ID)
    const published = await publishPost(post.id);
    
    return published;
  } catch (error) {
    console.error('Failed to create blog post:', error);
  }
}

// TIMING:
// If each function takes 1 second:
// Sequential (chained): 3 seconds total
// See Task 05 for better approach if order doesn't matter


// ============================================================================
// TASK 05: AWAITING CONCURRENT REQUESTS
// ============================================================================

/*
CONCEPT:
Running multiple async operations at the same time, then waiting for ALL
of them to complete. This is much faster than sequential execution when
operations are independent.

KEY POINTS:
- Use Promise.all() to run multiple operations concurrently
- Waits for ALL promises to resolve
- Fails fast: if any promise rejects, whole thing fails
- Best for independent operations
*/

async function concurrentRequests() {
  // These run AT THE SAME TIME (concurrently)
  const [userData, postData] = await Promise.all([
    fetchUserFromAPI(1),      // Starts now
    fetchPostsFromAPI(1)      // Starts now (not after user finishes)
  ]);
  
  console.log('Both results:', { userData, postData });
  return { userData, postData };
}

// REAL-WORLD EXAMPLE - Loading a dashboard:
async function loadDashboard() {
  try {
    // All these API calls happen AT THE SAME TIME
    const [users, posts, comments, analytics] = await Promise.all([
      fetchUsers(),
      fetchPosts(),
      fetchComments(),
      fetchAnalytics()
    ]);
    
    return { users, posts, comments, analytics };
  } catch (error) {
    console.error('Dashboard failed to load:', error);
  }
}

// ERROR HANDLING WITH PROMISE.ALL:
async function concurrentRequestsWithErrors() {
  try {
    const results = await Promise.all([
      fetchUser(1),
      fetchUser(2),
      fetchUser(999) // This one will fail
    ]);
    // Never reaches here - Promise.all rejects on first error
  } catch (error) {
    console.error('One of the requests failed:', error);
  }
}

// Use Promise.allSettled() to NOT fail fast:
async function concurrentRequestsNoFailFast() {
  // This waits for ALL promises, regardless of failures
  const results = await Promise.allSettled([
    fetchUser(1),
    fetchUser(2),
    fetchUser(999) // Fails, but doesn't reject the whole thing
  ]);
  
  // results = [
  //   { status: 'fulfilled', value: {...} },
  //   { status: 'fulfilled', value: {...} },
  //   { status: 'rejected', reason: Error(...) }
  // ]
  
  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      console.log(`User ${index + 1}:`, result.value);
    } else {
      console.error(`User ${index + 1} failed:`, result.reason);
    }
  });
}

// TIMING COMPARISON:
// Sequential (Task 04): If each takes 1 sec, total = 3 seconds
// Concurrent (Task 05): If each takes 1 sec, total = 1 second (3x faster!)


// ============================================================================
// BONUS: PARALLEL CALLS WITH ARRAY OF URLS
// ============================================================================

/*
This is an extension of Task 05 - using Promise.all() with a dynamic array
of operations. Perfect for processing large datasets.
*/

async function parallelCalls(urls) {
  try {
    // Map array to fetch promises
    const fetchPromises = urls.map(url => fetch(url).then(r => r.json()));
    
    // Wait for ALL fetches to complete
    const responses = await Promise.all(fetchPromises);
    
    return responses;
  } catch (error) {
    console.error('One of the parallel calls failed:', error);
    return null;
  }
}

// REAL-WORLD EXAMPLE - Batch processing:
async function processBatch(items) {
  // Create a promise for each item
  const promises = items.map(item => processItem(item));
  
  // Wait for all to complete
  const results = await Promise.all(promises);
  
  return results;
}


// ============================================================================
// QUICK REFERENCE & DECISION TREE
// ============================================================================

/*
WHEN TO USE EACH PATTERN:

1. ITERATION (Task 01)
   Use when: Processing items one-by-one in order
   Example: Rate-limited API calls, sequential file processing
   Time: O(n * duration_of_each_operation)

2. SINGLE AWAIT (Task 02)
   Use when: Calling one async function
   Example: Fetching user profile, reading a file
   Time: duration_of_operation

3. ERROR HANDLING (Task 03)
   Use when: Protecting against failures
   Example: Always wrap API calls, file operations, database queries
   Pattern: try/catch/finally

4. SEQUENTIAL CHAINING (Task 04)
   Use when: Operation B depends on A's result
   Example: Creating user, then creating their first post
   Time: sum of all operations (slowest)

5. CONCURRENT REQUESTS (Task 05)
   Use when: Operations are independent
   Example: Loading dashboard (users, posts, comments)
   Time: longest individual operation (fastest for independent calls)

DECISION: Do operations depend on each other?
  YES → Use Task 04 (chaining)
  NO  → Use Task 05 (concurrent with Promise.all)

DECISION: Do I need to process in order?
  YES → Use Task 01 (iteration)
  NO  → Use Task 05 (Promise.all with map)
*/


// ============================================================================
// COMMON MISTAKES TO AVOID
// ============================================================================

/*
❌ MISTAKE 1: Forgetting await
async function bad1() {
  const data = fetchUser(1); // Missing await!
  console.log(data); // Logs Promise object, not actual data
}

✓ CORRECT:
async function good1() {
  const data = await fetchUser(1);
  console.log(data); // Logs actual data
}

---

❌ MISTAKE 2: Not using async for top-level await
// This throws error in older environments
const data = await fetch(url);

✓ CORRECT:
async function main() {
  const data = await fetch(url);
}

---

❌ MISTAKE 3: Sequential when concurrent is possible
async function bad3() {
  const user = await fetchUser(1);    // Waits 1 second
  const posts = await fetchPosts(1);  // Then waits 1 second
  // Total: 2 seconds
}

✓ CORRECT:
async function good3() {
  const [user, posts] = await Promise.all([
    fetchUser(1),
    fetchPosts(1)
  ]); // Total: 1 second (both run at same time)
}

---

❌ MISTAKE 4: Not handling errors
async function bad4() {
  const data = await fetchUser(999); // If this fails, app crashes
  return data;
}

✓ CORRECT:
async function good4() {
  try {
    const data = await fetchUser(999);
    return data;
  } catch (error) {
    console.error('Failed to fetch user:', error);
    return null;
  }
}

---

❌ MISTAKE 5: Using forEach with await
async function bad5(items) {
  items.forEach(async (item) => {
    await processItem(item); // Promise never awaited!
  });
  // Function returns before items are processed
}

✓ CORRECT:
async function good5(items) {
  for (const item of items) {
    await processItem(item); // Waits for each
  }
}

// Or for concurrent processing:
async function good5Alternative(items) {
  await Promise.all(items.map(item => processItem(item)));
}
*/


// ============================================================================
// PERFORMANCE TIPS
// ============================================================================

/*
1. Prefer concurrent over sequential when possible
   - 4 API calls that take 1 second each:
     - Sequential: 4 seconds
     - Concurrent: 1 second

2. Use Promise.allSettled() when you need ALL results even if some fail
   - Promise.all() fails on first error
   - Promise.allSettled() completes regardless

3. Add timeout handling for hanging requests
async function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Timeout')), ms)
    )
  ]);
}

4. Batch process large arrays instead of one huge Promise.all()
   - 1000 concurrent requests might overwhelm the server
   - Process in batches of 10-50 instead

5. Use Promise.any() to get first successful result (ES2021+)
   - Great for retry logic or fallback servers
*/


// ============================================================================
// MODERN ALTERNATIVES (ES2024+)
// ============================================================================

/*
Promise.withResolvers() - Create promise with external resolve/reject:
const { promise, resolve, reject } = Promise.withResolvers();
// Use resolve/reject from outside the promise

Top-level await - In ES2022+ modules:
// In .mjs files or modules
const data = await fetch(url).then(r => r.json());
*/

