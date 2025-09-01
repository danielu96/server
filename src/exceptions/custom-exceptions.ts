import { HttpException, HttpStatus } from '@nestjs/common';

export class NotFoundException extends HttpException {
    constructor(message = 'Nie znaleziono zasobu') {
        super({ message }, HttpStatus.NOT_FOUND);
    }
}

export class BadRequestException extends HttpException {
    constructor(message = 'Błąd żądania') {
        super({ message }, HttpStatus.BAD_REQUEST);
    }
}

export class InternalServerErrorException extends HttpException {
    constructor(message = 'Wewnętrzny błąd serwera') {
        super({ message }, HttpStatus.INTERNAL_SERVER_ERROR);
    }
}