import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common'
import { Response } from 'express'
import { ERROR_CODES } from '@vairix/constants'
import type { ApiError } from '@vairix/types'

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp()
    const response = ctx.getResponse<Response>()

    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR
    let errorMessage = 'Internal server error'
    let errorCode: string = ERROR_CODES.INTERNAL_ERROR

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus()
      const exceptionResponse = exception.getResponse()

      if (typeof exceptionResponse === 'string') {
        errorMessage = exceptionResponse
      } else if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
        const resp = exceptionResponse as Record<string, unknown>
        errorMessage = (resp.error as string) || (resp.message as string) || errorMessage
        errorCode = (resp.code as string) || errorCode
      }
    }

    const errorResponse: ApiError = {
      success: false,
      error: errorMessage,
      code: errorCode,
      statusCode,
    }

    response.status(statusCode).json(errorResponse)
  }
}
