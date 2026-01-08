import { useEffect, useState } from 'react';
import { getUserContributions } from '../services/githubService.js';

export const useContributions = (username, year) => {
  const [contributions, setContributions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    const fetchContrib = async () => {
      try {
        setLoading(true);
        setError(null);
        const contributions = await getUserContributions(username, year);
        if (!active) return;
        setContributions(contributions);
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

    fetchContrib();

    return () => {
      active = false;
    };
  }, [username, year]);

  return { contributions, loading, error };
};


