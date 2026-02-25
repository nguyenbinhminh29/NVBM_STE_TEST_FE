import { axiosClient } from '@/lib/axios';

export const reserveInventory = async (productId: string, uomId: string, quantity: number, idempotencyKey: string) => {
    const { data } = await axiosClient.post(
        `/Products/${productId}/inventory/reserve`,
        { uomId, quantity },
        {
            headers: {
                'Idempotency-Key': idempotencyKey
            }
        }
    );
    return data;
};
