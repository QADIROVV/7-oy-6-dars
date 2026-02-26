import { IsEmail, IsString, Length } from "class-validator";
import { Transform } from "class-transformer";
import { ApiProperty } from "@nestjs/swagger";

export class VerifyAuthDto {
  @IsString()
  @Transform(({ value }) => value.trim())
  @IsEmail()
  @ApiProperty({ default: "shahriyorqadirov59@gmail.com" })
  email: string;

  @IsString()
  @Transform(({ value }) => value.trim())
  @ApiProperty({ default: "1234567" })
  otp: string;
}
 