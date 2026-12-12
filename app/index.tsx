import { useEffect } from 'react';
import { router } from 'expo-router';
import { useAuth } from '../context';

export default function Index() {
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading) {
      if (isAuthenticated) {
        router.replace('/splash');
      } else {
        router.replace('/splash');
      }
    }
  }, [isAuthenticated, isLoading]);

  return null;
}
