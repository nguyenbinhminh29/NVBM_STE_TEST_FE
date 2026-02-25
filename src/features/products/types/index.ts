export interface ProductDto {
    id: string;
    sku: string;
    name: string;
    description?: string;
    categoryName: string;
    minPrice: number;
    baseUomId: string;
}

export interface CreateProductDto {
    sku: string;
    name: string;
    description: string;
    categoryId: string; // Use a default hardcoded Guid if needed
    uoms: CreateProductUomDto[];
    attributes: any[];
}

export interface UpdateProductDto extends CreateProductDto { }

export interface CreateProductUomDto {
    uomCode: string;
    uomName: string;
    price: number;
    conversionFactor: number;
}

export interface PagedResponse<T> {
    items: T[];
    pageNumber: number;
    pageSize: number;
    totalCount: number;
}

export interface APIResponse<T> {
    success: boolean;
    message?: string;
    data: T;
    errors?: string[];
}
