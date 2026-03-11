import { Module } from '@nestjs/common'
import { ClientsController } from './clients.controller'
import { ClientsService } from './clients.service'
import { InMemoryClientRepository } from './clients.repository'
import { CacheService } from '../common/cache/cache.service'

@Module({
  controllers: [ClientsController],
  providers: [ClientsService, InMemoryClientRepository, CacheService],
})
export class ClientsModule {}
