import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class DatabaseService {
    constructor(private config: ConfigService) {
        const dbUrl = this.config.get<string>('DATABASE_URL');
        console.log('Połączenie do bazy:', dbUrl);
    }
}
