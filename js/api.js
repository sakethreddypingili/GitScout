/**
 * API module for GitHub interactions
 */

const BASE_URL = 'https://api.github.com';

/**
 * Fetches user profile data from GitHub
 * @param {string} username 
 * @returns {Promise<Object>}
 */
export async function fetchUser(username) {
    try {
        const response = await fetch(`${BASE_URL}/users/${username}`);
        
        if (response.status === 404) {
            throw new Error('User not found');
        }
        
        if (response.status === 403) {
            const remaining = response.headers.get('X-RateLimit-Remaining');
            if (remaining === '0') {
                throw new Error('GitHub API rate limit exceeded (60 requests/hr). Try again later.');
            }
        }

        if (!response.ok) {
            throw new Error(`GitHub API error: ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        if (error instanceof TypeError && error.message === 'Failed to fetch') {
            throw new Error('Network error. Please check your connection.');
        }
        throw error;
    }
}

/**
 * Fetches user repositories from GitHub (limited to top 100)
 * @param {string} username 
 * @returns {Promise<Array>}
 */
export async function fetchRepos(username) {
    try {
        const response = await fetch(`${BASE_URL}/users/${username}/repos?per_page=100&sort=updated`);
        
        if (!response.ok) {
            // Already handled user not found in fetchUser, 
            // but 403 or other errors could still happen here
            if (response.status === 403) {
                const remaining = response.headers.get('X-RateLimit-Remaining');
                if (remaining === '0') {
                    throw new Error('GitHub API rate limit exceeded. Try again later.');
                }
            }
            throw new Error(`GitHub API error: ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        throw error;
    }
}
