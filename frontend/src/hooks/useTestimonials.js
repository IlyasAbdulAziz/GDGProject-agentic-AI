import { useCallback, useEffect, useState } from 'react';
import { fetchTestimonials } from '../services/coffeaApi';

export function useTestimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  const loadTestimonials = useCallback(async () => {
    setStatus('loading');
    setError('');
    try {
      const data = await fetchTestimonials();
      setTestimonials(data);
      setStatus('ready');
    } catch (err) {
      setError(err.message || 'Gagal memuat testimoni pelanggan.');
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadTestimonials();
  }, [loadTestimonials]);

  return { testimonials, status, error, refetch: loadTestimonials };
}
