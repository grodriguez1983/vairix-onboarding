import { IsString, IsEmail, IsOptional, IsIn } from 'class-validator'
import type { ClientStatus, Priority } from '@vairix/types'

export class UpdateClientDto {
  @IsOptional()
  @IsString()
  name?: string

  @IsOptional()
  @IsEmail()
  email?: string

  @IsOptional()
  @IsString()
  company?: string

  @IsOptional()
  @IsIn(['pending', 'in_progress', 'completed', 'blocked'])
  status?: ClientStatus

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
