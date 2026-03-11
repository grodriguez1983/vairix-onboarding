import { Injectable } from '@nestjs/common'
import { v4 as uuidv4 } from 'uuid'
import type {
  Client,
  ClientSummary,
  ClientStatus,
  OnboardingStage,
  ClientFilters,
  PaginationParams,
  PaginatedResponse,
} from '@vairix/types'
import { applyClientFilters, applySorting, applyPagination } from '@vairix/utils'
import { ClientEntity } from './entities/client.entity'
import { CreateClientDto } from './dto/create-client.dto'
import { UpdateClientDto } from './dto/update-client.dto'

export interface IClientRepository {
  findAll(filters: ClientFilters, pagination: PaginationParams): PaginatedResponse<ClientSummary>
  findById(id: string): Client | null
  create(data: CreateClientDto): Client
  update(id: string, data: UpdateClientDto): Client | null
  advanceStage(id: string, nextStage: OnboardingStage, completedStages: OnboardingStage[]): Client | null
  delete(id: string): boolean
  countByStatus(): Record<ClientStatus, number>
}

@Injectable()
export class InMemoryClientRepository implements IClientRepository {
  private clients: ClientEntity[] = []

  constructor() {
    this.seed()
  }

  findAll(
    filters: ClientFilters,
    pagination: PaginationParams,
  ): PaginatedResponse<ClientSummary> {
    const summaries: ClientSummary[] = this.clients.map((c) => ({
      id: c.id,
      name: c.name,
      company: c.company,
      status: c.status,
      priority: c.priority,
      currentStage: c.currentStage,
      assignedTo: c.assignedTo,
      targetDate: c.targetDate,
    }))

    const filtered = applyClientFilters(summaries, filters)
    const sorted = applySorting(filtered, 'name', 'asc')
    return applyPagination(sorted, pagination)
  }

  findById(id: string): Client | null {
    const client = this.clients.find((c) => c.id === id)
    return client ?? null
  }

  create(data: CreateClientDto): Client {
    const entity = new ClientEntity({
      id: uuidv4(),
      name: data.name,
      email: data.email,
      company: data.company,
      priority: data.priority,
      assignedTo: data.assignedTo,
      targetDate: data.targetDate,
      notes: data.notes,
    })
    this.clients.push(entity)
    return entity
  }

  update(id: string, data: UpdateClientDto): Client | null {
    const index = this.clients.findIndex((c) => c.id === id)
    if (index === -1) return null

    const existing = this.clients[index]
    const updated = new ClientEntity({
      ...existing,
      ...data,
      updatedAt: new Date().toISOString(),
    })
    this.clients[index] = updated
    return updated
  }

  advanceStage(
    id: string,
    nextStage: OnboardingStage,
    completedStages: OnboardingStage[],
  ): Client | null {
    const index = this.clients.findIndex((c) => c.id === id)
    if (index === -1) return null

    const existing = this.clients[index]
    const updated = new ClientEntity({
      ...existing,
      currentStage: nextStage,
      completedStages,
      status: 'in_progress',
      updatedAt: new Date().toISOString(),
    })
    this.clients[index] = updated
    return updated
  }

  delete(id: string): boolean {
    const index = this.clients.findIndex((c) => c.id === id)
    if (index === -1) return false
    this.clients.splice(index, 1)
    return true
  }

  countByStatus(): Record<ClientStatus, number> {
    const counts: Record<ClientStatus, number> = {
      pending: 0,
      in_progress: 0,
      completed: 0,
      blocked: 0,
    }
    for (const client of this.clients) {
      counts[client.status]++
    }
    return counts
  }

  private seed(): void {
    const seedData: Array<Partial<ClientEntity> & { id: string; name: string; email: string; company: string }> = [
      {
        id: uuidv4(),
        name: 'Alice Johnson',
        email: 'alice@acmecorp.com',
        company: 'Acme Corp',
        status: 'in_progress',
        priority: 'high',
        currentStage: 'setup',
        completedStages: ['contract', 'kickoff'],
        assignedTo: 'Carlos Rivera',
        startDate: '2025-12-01T00:00:00.000Z',
        targetDate: '2026-03-15T00:00:00.000Z',
        notes: 'Key enterprise client, needs priority handling.',
      },
      {
        id: uuidv4(),
        name: 'Bob Smith',
        email: 'bob@globex.com',
        company: 'Globex Corporation',
        status: 'pending',
        priority: 'medium',
        currentStage: 'contract',
        completedStages: [],
        assignedTo: 'Maria Lopez',
        startDate: '2026-01-15T00:00:00.000Z',
        targetDate: '2026-04-15T00:00:00.000Z',
        notes: 'Waiting for contract review from legal.',
      },
      {
        id: uuidv4(),
        name: 'Carol White',
        email: 'carol@initech.com',
        company: 'Initech',
        status: 'in_progress',
        priority: 'critical',
        currentStage: 'training',
        completedStages: ['contract', 'kickoff', 'setup'],
        assignedTo: 'Carlos Rivera',
        startDate: '2025-11-01T00:00:00.000Z',
        targetDate: '2026-02-28T00:00:00.000Z',
        notes: 'Critical deadline — board presentation depends on handoff.',
      },
      {
        id: uuidv4(),
        name: 'David Brown',
        email: 'david@umbrella.com',
        company: 'Umbrella Inc',
        status: 'completed',
        priority: 'low',
        currentStage: 'handoff',
        completedStages: ['contract', 'kickoff', 'setup', 'training', 'handoff'],
        assignedTo: 'Ana Torres',
        startDate: '2025-09-01T00:00:00.000Z',
        targetDate: '2025-12-01T00:00:00.000Z',
        notes: 'Successfully completed all stages.',
      },
      {
        id: uuidv4(),
        name: 'Eva Martinez',
        email: 'eva@wayne.com',
        company: 'Wayne Enterprises',
        status: 'blocked',
        priority: 'high',
        currentStage: 'kickoff',
        completedStages: ['contract'],
        assignedTo: 'Maria Lopez',
        startDate: '2026-01-01T00:00:00.000Z',
        targetDate: '2026-04-01T00:00:00.000Z',
        notes: 'Blocked — waiting for client to provide technical contacts.',
      },
      {
        id: uuidv4(),
        name: 'Frank Lee',
        email: 'frank@stark.com',
        company: 'Stark Industries',
        status: 'in_progress',
        priority: 'medium',
        currentStage: 'kickoff',
        completedStages: ['contract'],
        assignedTo: 'Ana Torres',
        startDate: '2026-02-01T00:00:00.000Z',
        targetDate: '2026-05-01T00:00:00.000Z',
        notes: 'Standard onboarding process.',
      },
      {
        id: uuidv4(),
        name: 'Grace Kim',
        email: 'grace@oscorp.com',
        company: 'Oscorp',
        status: 'pending',
        priority: 'low',
        currentStage: 'contract',
        completedStages: [],
        assignedTo: 'Carlos Rivera',
        startDate: '2026-03-01T00:00:00.000Z',
        targetDate: '2026-06-01T00:00:00.000Z',
        notes: 'New client, just entered the pipeline.',
      },
      {
        id: uuidv4(),
        name: 'Henry Davis',
        email: 'henry@lexcorp.com',
        company: 'LexCorp',
        status: 'in_progress',
        priority: 'high',
        currentStage: 'setup',
        completedStages: ['contract', 'kickoff'],
        assignedTo: 'Maria Lopez',
        startDate: '2025-12-15T00:00:00.000Z',
        targetDate: '2026-03-20T00:00:00.000Z',
        notes: 'Requires custom integration with their existing systems.',
      },
      {
        id: uuidv4(),
        name: 'Isabel Nguyen',
        email: 'isabel@capsule.com',
        company: 'Capsule Corp',
        status: 'in_progress',
        priority: 'medium',
        currentStage: 'training',
        completedStages: ['contract', 'kickoff', 'setup'],
        assignedTo: 'Ana Torres',
        startDate: '2025-11-15T00:00:00.000Z',
        targetDate: '2026-03-01T00:00:00.000Z',
        notes: 'Team of 50+ users needs training.',
      },
      {
        id: uuidv4(),
        name: 'Jack Wilson',
        email: 'jack@daily.com',
        company: 'Daily Planet',
        status: 'pending',
        priority: 'medium',
        currentStage: 'contract',
        completedStages: [],
        assignedTo: 'Carlos Rivera',
        startDate: '2026-03-05T00:00:00.000Z',
        targetDate: '2026-06-05T00:00:00.000Z',
        notes: 'Media company, needs content management integration.',
      },
    ]

    this.clients = seedData.map((data) => new ClientEntity(data))
  }
}
