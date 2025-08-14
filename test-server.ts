import express, { Request, Response } from 'express';
import fetch from 'node-fetch';

const app = express();
const PORT = 3001;
const API_BASE_URL = 'http://localhost:3000/api/users'; // Assuming your main API runs on port 3000

app.use(express.json());

// Test route
app.get('/test', (req: Request, res: Response) => {
  res.json({ message: 'Test server is working' });
});

// Root route
app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Welcome to the test server' });
});

const runTests = async () => {
  console.log('\n--- Running API Tests ---\n');

  let userId: string = '';

  // 1. Create a user
  try {
    console.log('Creating a new user...');
    const createUserRes = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: 'John',
        lastName: 'Doe',
        email: `john.doe${Date.now()}@example.com`,
        age: 30,
      }),
    });
    const newUser = await createUserRes.json();
    console.log('Create User Response:', newUser);
    if (newUser.success) {
      userId = newUser.data._id;
      console.log(`User created with ID: ${userId}`);
    }
  } catch (error) {
    console.error('Error creating user:', error);
  }

  // 2. Get all users
  try {
    console.log('\nFetching all users...');
    const getAllUsersRes = await fetch(API_BASE_URL);
    const allUsers = await getAllUsersRes.json();
    console.log('Get All Users Response:', allUsers);
  } catch (error) {
    console.error('Error fetching all users:', error);
  }

  // 3. Get user by ID (if userId exists)
  if (userId) {
    try {
      console.log(`\nFetching user with ID ${userId}...`);
      const getUserRes = await fetch(`${API_BASE_URL}/${userId}`);
      const userById = await getUserRes.json();
      console.log('Get User by ID Response:', userById);
    } catch (error) {
      console.error(`Error fetching user with ID ${userId}:`, error);
    }
  }

  // 4. Update user (if userId exists)
  if (userId) {
    try {
      console.log(`\nUpdating user with ID ${userId}...`);
      const updateUserRes = await fetch(`${API_BASE_URL}/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: 'Jonathan',
          age: 31,
        }),
      });
      const updatedUser = await updateUserRes.json();
      console.log('Update User Response:', updatedUser);
    } catch (error) {
      console.error(`Error updating user with ID ${userId}:`, error);
    }
  }

  // 5. Delete user (if userId exists)
  if (userId) {
    try {
      console.log(`\nDeleting user with ID ${userId}...`);
      const deleteUserRes = await fetch(`${API_BASE_URL}/${userId}`, {
        method: 'DELETE',
      });
      const deleteResult = await deleteUserRes.json();
      console.log('Delete User Response:', deleteResult);
    } catch (error) {
      console.error(`Error deleting user with ID ${userId}:`, error);
    }
  }

  console.log('\n--- API Tests Finished ---\n');
};

app.listen(PORT, () => {
  console.log(`Test server running on port ${PORT}`);
  console.log(`Access at http://localhost:${PORT}`);
  // Run API tests when the test server starts
  runTests();
});
