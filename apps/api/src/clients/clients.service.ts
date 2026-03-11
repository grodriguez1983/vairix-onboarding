import { Injectable, HttpException, HttpStatus } from '@nestjs/common'
import type {
  Client,
  ClientSummary,
  ClientStatus,
  ClientFilters,
  PaginationParams,
  PaginatedResponse,
} from '@vairix/types'
import { ERROR_CODES } from '@vairix/constants'
import { getNextStage } from '@vairix/utils'
import { InMemoryClientRepository } from './clients.repository'
import { CacheService } from '../common/cache/cache.service'
import { CreateClientDto } from './dto/create-client.dto'
import { UpdateClientDto } from './dto/update-client.dto'

@Injectable()
export class ClientsService {
  constructor(
    private readonly repository: InMemoryClientRepository,
    public readonly cacheService: CacheService,
  ) {}

  findAll(
    filters: ClientFilters,
    pagination: PaginationParams,
  ): PaginatedResponse<ClientSummary> {
    const cacheKey = `clients:list:${JSON.stringify(filters)}:${JSON.stringify(pagination)}`
    const cached = this.cacheService.get<PaginatedResponse<ClientSummary>>(cacheKey)
    if (cached) return cached

    const result = this.repository.findAll(filters, pagination)
    this.cacheService.set(cacheKey, result, 30)
    return result
  }

  findById(id: string): Client {
    const cacheKey = `clients:${id}`
    const cached = this.cacheService.get<Client>(cacheKey)
    if (cached) return cached

    const client = this.repository.findById(id)
    if (!client) {
      throw new HttpException(
        { error: 'Client not found', code: ERROR_CODES.NOT_FOUND },
        HttpStatus.NOT_FOUND,
      )
    }
    this.cacheService.set(cacheKey, client, 60)
    return client
  }

  create(data: CreateClientDto): Client {
    const client = this.repository.create(data)
    this.cacheService.invalidatePattern('^clients:')
    return client
  }

  update(id: string, data: UpdateClientDto): Client {
    const client = this.repository.update(id, data)
    if (!client) {
      throw new HttpException(
        { error: 'Client not found', code: ERROR_CODES.NOT_FOUND },
        HttpStatus.NOT_FOUND,
      )
    }
    this.cacheService.invalidatePattern('^clients:')
    return client
  }

  advanceStage(id: string): Client {
    const client = this.repository.findById(id)
    if (!client) {
      throw new HttpException(
        { error: 'Client not found', code: ERROR_CODES.NOT_FOUND },
        HttpStatus.NOT_FOUND,
      )
    }

    const nextStage = getNextStage(client.currentStage)
    if (!nextStage) {
      throw new HttpException(
        {
          error: 'Client is already at the final stage',
          code: ERROR_CODES.INVALID_STAGE_TRANSITION,
        },
        HttpStatus.BAD_REQUEST,
      )
    }

    const completedStages = [...client.completedStages, client.currentStage]
    const updated = this.repository.advanceStage(id, nextStage, completedStages)

    this.cacheService.invalidatePattern('^clients:')
    return updated!
  }

  delete(id: string): void {
    const deleted = this.repository.delete(id)
    if (!deleted) {
      throw new HttpException(
        { error: 'Client not found', code: ERROR_CODES.NOT_FOUND },
        HttpStatus.NOT_FOUND,
      )
    }
    this.cacheService.invalidatePattern('^clients:')
  }

  countByStatus(): Record<ClientStatus, number> {
    const cacheKey = 'clients:stats'
    const cached = this.cacheService.get<Record<ClientStatus, number>>(cacheKey)
    if (cached) return cached

    const result = this.repository.countByStatus()
    this.cacheService.set(cacheKey, result, 60)
    return result
  }
}
