import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useProducts } from './getProducts';
import { axiosClient } from '@/lib/axios';
import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock axios client
vi.mock('@/lib/axios', () => ({
    axiosClient: {
        get: vi.fn(),
    },
}));

describe('useProducts hooks', () => {
    let queryClient: QueryClient;

    beforeEach(() => {
        queryClient = new QueryClient({
            defaultOptions: {
                queries: {
                    retry: false, // Turn off retries for quicker tests
                },
            },
        });
        vi.clearAllMocks();
    });

    const wrapper = ({ children }: { children: React.ReactNode }) => (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );

    it('should fetch and return product list successfully', async () => {
        // Arrange: Mock the backend response
        const mockApiResponse = {
            data: {
                success: true,
                data: {
                    items: [
                        { id: '1', sku: 'SKU-TEST-1', name: 'Test Product 1', categoryName: 'Test Category', minPrice: 10000 },
                    ],
                    pageNumber: 1,
                    pageSize: 10,
                    totalCount: 1,
                },
            },
        };

        (axiosClient.get as any).mockResolvedValueOnce(mockApiResponse);

        // Act: Render the hook inside React Query Provider
        const { result } = renderHook(() => useProducts(1, 10, ''), { wrapper });

        // Assert: Wait for success
        await waitFor(() => expect(result.current.isSuccess).toBe(true));

        expect(result.current.data?.items).toHaveLength(1);
        expect(result.current.data?.items[0].sku).toBe('SKU-TEST-1');
        expect(result.current.data?.totalCount).toBe(1);

        // Verify correct API endpoint was called
        expect(axiosClient.get).toHaveBeenCalledWith('/Products?page=1&pageSize=10&searchTerm=');
    });

    it('should throw an error if API request fails', async () => {
        // Arrange: Mock backend failure
        (axiosClient.get as any).mockRejectedValueOnce(new Error('Network Error'));

        // Act
        const { result } = renderHook(() => useProducts(1, 10, ''), { wrapper });

        // Assert
        await waitFor(() => expect(result.current.isError).toBe(true));

        expect(result.current.error?.message).toBe('Network Error');
    });
});
