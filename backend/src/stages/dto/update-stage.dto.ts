
import {
    IsNotEmpty,
    IsOptional,
    IsString,
    MaxLength
} from 'class-validator'

export class UpdateStageDto {
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    @MaxLength(150)
    titre?: string

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    entreprise?: string

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    ville?: string

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    domaine?: string

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    duree?: string

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    description?: string
}
