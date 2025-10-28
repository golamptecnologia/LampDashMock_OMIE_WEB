
import { useQuery } from '@tanstack/react-query';
import { ApiService } from '@/services/apiService';
import { MockApiService } from '@/services/mockApiService';

// Function to determine if we should use mock data
const shouldUseMockData = () => {
  return import.meta.env.DEV || !import.meta.env.VITE_API_URL;
};

export const useFPedidos = () => {
  return useQuery({
    queryKey: ['fpedidos'],
    queryFn: async () => {
      try {
        if (shouldUseMockData()) {
          console.log('Using mock data for FPedidos');
          return await MockApiService.getFPedidos();
        }
        return await ApiService.getFPedidos();
      } catch (error) {
        console.log('API failed, falling back to mock data for FPedidos');
        return await MockApiService.getFPedidos();
      }
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
