import { IsOptional, IsNumberString, IsString, IsIn } from 'class-validator'
import type { ClientStatus, Priority, OnboardingStage } from '@vairix/types'

export class ClientQueryDto {
  @IsOptional()
  @IsNumberString()
  page?: string

  @IsOptional()
  @IsNumberString()
  limit?: string

  @IsOptional()
  @IsIn(['pending', 'in_progress', 'completed', 'blocked'])
  status?: ClientStatus

  @IsOptional()
  @IsIn(['low', 'medium', 'high', 'critical'])
  priority?: Priority

  @IsOptional()
  @IsIn(['contract', 'kickoff', 'setup', 'training', 'handoff'])
  stage?: OnboardingStage

  @IsOptional()
  @IsString()
  assignedTo?: string

  @IsOptional()
  @IsString()
  search?: string
}
