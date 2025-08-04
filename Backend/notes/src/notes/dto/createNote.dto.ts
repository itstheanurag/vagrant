import { ApiProperty } from "@nestjs/swagger";
import { Expose } from "class-transformer";
import { IsNotEmpty, IsString } from "class-validator";

export class CreateNoteRequestDto {
    @ApiProperty({
        required: true,
        example: 'Anything',
    })
    @IsNotEmpty()
    @IsString()
    @Expose()
    text: string;

    @ApiProperty({
        required: true,
        example: "49.43.100.5",
    })
    @IsNotEmpty()
    @IsString()
    @Expose()
    user: string;
}