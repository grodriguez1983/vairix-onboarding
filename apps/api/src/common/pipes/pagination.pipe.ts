import { PipeTransform, Injectable } from '@nestjs/common'
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE } from '@vairix/constants'
import type { PaginationParams } from '@vairix/types'

@Injectable()
export class PaginationPipe implements PipeTransform<Record<string, string>, PaginationParams> {
  transform(value: Record<string, string>): PaginationParams {
    const page = Math.max(DEFAULT_PAGE, parseInt(value.page, 10) || DEFAULT_PAGE)
    const limit = Math.min(
      MAX_PAGE_SIZE,
      Math.max(1, parseInt(value.limit, 10) || DEFAULT_PAGE_SIZE),
    )
    return { page, limit }
  }
}
