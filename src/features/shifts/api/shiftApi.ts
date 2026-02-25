import { axiosClient } from '@/lib/axios';
import { APIResponse } from '@/features/products/types';
import { OpenShiftRequest, CloseShiftRequest, ShiftResponseDto } from '../types';

export const openShift = async (request: OpenShiftRequest) => {
    const { data } = await axiosClient.post<APIResponse<ShiftResponseDto>>('/Shifts/open', request);
    return data;
};

export const closeShift = async (shiftId: string, request: CloseShiftRequest) => {
    const { data } = await axiosClient.post<APIResponse<boolean>>(`/Shifts/${shiftId}/close`, request);
    return data;
};
