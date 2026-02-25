import { axiosClient } from '@/lib/axios';
import { APIResponse } from '@/features/products/types';

export interface BarcodeLookupResponse {
    barcode: string;
    sku: string;
    name: string;
    uomCode: string;
    uomName: string;
    price: number;
    conversionFactor: number;
    productId: string;
    uomId: string;
}

export const lookupBarcode = async (barcode: string) => {
    const { data } = await axiosClient.get<APIResponse<BarcodeLookupResponse>>(`/Barcodes/${barcode}/lookup`);
    return data;
};
