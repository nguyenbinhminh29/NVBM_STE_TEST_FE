import { axiosClient } from '@/lib/axios';
import { APIResponse } from '@/features/products/types';
import { OrderCalculateRequest, OrderCalculateResponse } from '../types';

export const calculateOrder = async (request: OrderCalculateRequest) => {
    const { data } = await axiosClient.post<APIResponse<OrderCalculateResponse>>(
        '/Orders/calculate',
        request
    );
    return data;
};
