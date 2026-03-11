import { IsString, IsEmail, IsOptional, IsIn } from 'class-validator'
import type { Priority } from '@vairix/types'

export class CreateClientDto {
  @IsString()
  name: string

  @IsEmail()
  email: string

  @IsString()
  company: string

  @IsOptional()
  @IsIn(['low', 'medium', 'high', 'critical'])
  priority?: Priority

  @IsOptional()
  @IsString()
  assignedTo?: string

  @IsOptional()
  @IsString()
  targetDate?: string

  @IsOptional()
  @IsString()
  notes?: string
}
