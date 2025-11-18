import {useState, useEffect, useCallback} from 'react';
import api from '../api/config';
import {useDispatch} from 'react-redux';
import {setLoading, setError} from '../store/reducers/task';

function useApiFetch(url) {
  const [data, setData] = useState(null);
  const dispatch = useDispatch();

  const fetchData = useCallback(async () => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));
      const response = await api.get(url);
      setData(response.data);
    } catch (err) {
      const errorMessage = err?.message || 'Failed to fetch data';
      dispatch(setError(errorMessage));
      setData(null);
    } finally {
      dispatch(setLoading(false));
    }
  }, [url, dispatch]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const refetch = useCallback(async () => {
    await fetchData();
  }, [fetchData]);

  return {
    data,
    refetch,
  };
}

export default useApiFetch;

