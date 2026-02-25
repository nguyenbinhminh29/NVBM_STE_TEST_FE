import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { axiosClient } from '@/lib/axios';
import { APIResponse, PagedResponse, ProductDto, CreateProductDto, UpdateProductDto } from '../types';

export const useProducts = (page = 1, pageSize = 10, searchTerm = '') => {
    return useQuery({
        queryKey: ['products', page, pageSize, searchTerm],
        queryFn: async () => {
            const { data } = await axiosClient.get<APIResponse<PagedResponse<ProductDto>>>(
                `/Products?page=${page}&pageSize=${pageSize}&searchTerm=${searchTerm}`
            );
            return data.data;
        },
        staleTime: 10 * 1000, // 10 seconds for more responsive development
    });
};

export const useCreateProduct = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (newProduct: CreateProductDto) => {
            const { data } = await axiosClient.post<APIResponse<string>>('/Products', newProduct);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] });
        },
    });
};

export const useUpdateProduct = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ id, product }: { id: string; product: UpdateProductDto }) => {
            const { data } = await axiosClient.put<APIResponse<boolean>>(`/Products/${id}`, product);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] });
        },
    });
};

export const useDeleteProduct = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (id: string) => {
            const { data } = await axiosClient.delete<APIResponse<boolean>>(`/Products/${id}`);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] });
        },
    });
};
