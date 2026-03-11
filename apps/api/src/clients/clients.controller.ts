import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
} from '@nestjs/common'
import type { PaginationParams } from '@vairix/types'
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE } from '@vairix/constants'
import { ClientsService } from './clients.service'
import { CreateClientDto } from './dto/create-client.dto'
import { UpdateClientDto } from './dto/update-client.dto'
import { ClientQueryDto } from './dto/client-query.dto'

@Controller('clients')
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  @Get()
  findAll(@Query() query: ClientQueryDto) {
    const pagination: PaginationParams = {
      page: Math.max(DEFAULT_PAGE, parseInt(query.page ?? '1', 10) || DEFAULT_PAGE),
      limit: Math.min(
        MAX_PAGE_SIZE,
        Math.max(1, parseInt(query.limit ?? '10', 10) || DEFAULT_PAGE_SIZE),
      ),
    }

    const filters = {
      status: query.status,
      priority: query.priority,
      stage: query.stage,
      assignedTo: query.assignedTo,
      search: query.search,
    }

    return this.clientsService.findAll(filters, pagination)
  }

  @Get('stats')
  getStats() {
    return this.clientsService.countByStatus()
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.clientsService.findById(id)
  }

  @Post()
  create(@Body() createClientDto: CreateClientDto) {
    return this.clientsService.create(createClientDto)
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateClientDto: UpdateClientDto) {
    return this.clientsService.update(id, updateClientDto)
  }

  @Patch(':id/stage')
  advanceStage(@Param('id') id: string) {
    return this.clientsService.advanceStage(id)
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    this.clientsService.delete(id)
  }
}
