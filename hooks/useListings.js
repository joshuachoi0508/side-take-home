import { useQuery } from '@tanstack/react-query';
import { fetchListings } from '../lib/simplyrets';

export function useListings() {
  return useQuery({
    queryKey: ['listings'],
    queryFn: fetchListings,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}