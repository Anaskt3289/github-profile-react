import { useEffect, useState } from 'react';
import { getRepositories } from '../services/githubService.js';

export const useGithubRepositories = (username) => {
  const [repositories, setRepositories] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    const fetchRepositories = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getRepositories(username);
        if (active) {
          setRepositories(data);
        }
      } catch (err) {
        if (active) {
          setError(err);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchRepositories();

    return () => {
      active = false;
    };
  }, [username]);

  return { repositories, loading, error };
};


