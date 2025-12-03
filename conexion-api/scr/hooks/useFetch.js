

import { useState, useEffect } from 'react';


const URL_BASE = 'https://jsonplaceholder.typicode.com';

const useFetch = (endpoint) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    
    if (!endpoint) {
      setData(null);
      setLoading(false);
      return;
    }

    const fullUrl = `${URL_BASE}${endpoint}`;

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(fullUrl);

        if (!response.ok) {
          throw new Error(`Error al cargar datos desde ${endpoint}: ${response.statusText}`);
        }

        const json = await response.json();
        setData(json);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [endpoint]); 

  return { data, loading, error };
};

export default useFetch;