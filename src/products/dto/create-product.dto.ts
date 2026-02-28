import { IsNotEmpty, IsString, IsNumber, IsOptional, IsInt, Min } from 'class-validator';

export class CreateProductDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    description: string;

    @IsNumber({ maxDecimalPlaces: 2 })
    @IsNotEmpty()
    @Min(0)
    price: number;

    @IsInt()
    @IsNotEmpty()
    @Min(0)
    stock: number;

    @IsString()
    @IsOptional()
    category?: string;
}
