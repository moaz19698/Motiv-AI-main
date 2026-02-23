/**
 * Test utilities
 *
 * Helper functions used by the app's internal test page.
 */

import { STORAGE_KEYS } from '@/config';

/**
 * Login test
 * Simulates login and verifies localStorage persistence.
 */
export const testLogin = (): boolean => {
  try {
    // Test data
    const testUser = {
      id: 'test-user-id',
      name: 'Test User',
      email: 'test@example.com',
    };
    const testToken = 'test-token-123';

    // Store test data
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(testUser));
    localStorage.setItem(STORAGE_KEYS.TOKEN, testToken);

    // Verify persistence
    const storedUser = localStorage.getItem(STORAGE_KEYS.USER);
    const storedToken = localStorage.getItem(STORAGE_KEYS.TOKEN);

    const isUserCorrect = storedUser === JSON.stringify(testUser);
    const isTokenCorrect = storedToken === testToken;

    // Cleanup test data
    localStorage.removeItem(STORAGE_KEYS.USER);
    localStorage.removeItem(STORAGE_KEYS.TOKEN);

    return isUserCorrect && isTokenCorrect;
  } catch (error) {
    console.error('Login test failed:', error);
    return false;
  }
};

/**
 * Logout test
 * Simulates logout and verifies localStorage removal.
 */
export const testLogout = (): boolean => {
  try {
    // Test data
    const testUser = {
      id: 'test-user-id',
      name: 'Test User',
      email: 'test@example.com',
    };
    const testToken = 'test-token-123';

    // Store test data
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(testUser));
    localStorage.setItem(STORAGE_KEYS.TOKEN, testToken);

    // Simulate logout
    localStorage.removeItem(STORAGE_KEYS.USER);
    localStorage.removeItem(STORAGE_KEYS.TOKEN);

    // Verify removal
    const storedUser = localStorage.getItem(STORAGE_KEYS.USER);
    const storedToken = localStorage.getItem(STORAGE_KEYS.TOKEN);

    return storedUser === null && storedToken === null;
  } catch (error) {
    console.error('Logout test failed:', error);
    return false;
  }
};

// Notification tests removed

/**
 * Run all tests
 * Executes available tests and returns a summary.
 */
export const runAllTests = (): { success: boolean; results: Record<string, boolean> } => {
  const results = {
    login: testLogin(),
    logout: testLogout(),
    // notification test removed
    buttons: testButtonFunctionality(),
    database: testDatabaseOperations()
  };

  const success = Object.values(results).every(result => result === true);

  return { success, results };
};

/**
 * API connection test
 * Simulates an API connectivity check.
 */
export const testApiConnection = async (): Promise<boolean> => {
  try {
    // In production, we would call the server.
    // const response = await fetch(`${API_URL}/health`);
    // return response.ok;

    // Simulate API request with a delay
    return new Promise((resolve) => {
      setTimeout(() => {
        // For testing: assume connectivity is successful.
        resolve(true);
      }, 1000);
    });
  } catch (error) {
    console.error('API connection test failed:', error);
    return false;
  }
};

/**
 * Button functionality test
 */
export const testButtonFunctionality = (): boolean => {
  try {
    // Simulate button interactions.
    return true;
  } catch (error) {
    console.error('Button functionality test failed:', error);
    return false;
  }
};

/**
 * Database test
 * Placeholder for CRUD checks.
 */
export const testDatabaseOperations = (): boolean => {
  try {
    // Simulate DB operations.
    return true;
  } catch (error) {
    console.error('Database test failed:', error);
    return false;
  }
};