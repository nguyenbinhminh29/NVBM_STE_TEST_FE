export interface OrderItemDto {
    productId: string;
    uomId: string;
    quantity: number;
}

export interface OrderCalculateRequest {
    items: OrderItemDto[];
}

export interface OrderLineResponseDto {
    productId: string;
    uomId: string;
    productName: string;
    uomName: string;
    quantity: number;
    unitPrice: number;
    originalLineTotal: number;
    discountAmount: number;
    finalLineTotal: number;
    appliedPromotions: string[];
}

export interface OrderCalculateResponse {
    subTotal: number;
    totalDiscount: number;
    grandTotal: number;
    lines: OrderLineResponseDto[];
}

export interface OpenShiftRequest {
    userId: string;
    posDeviceId: string;
    startingCash: number;
}

export interface CloseShiftRequest {
    actualCash: number;
}

export interface ShiftTransactionRequest {
    transactionType: string;
    amount: number;
    reason: string;
}

export interface ShiftResponseDto {
    id: string;
    posDeviceId: string;
    openTime: string;
    startingCash: number;
    status: string;
}

