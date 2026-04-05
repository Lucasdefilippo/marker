import { PostgresCreateClientRepository } from '../repository/postgres/client/createClientRepository'
import type { Client } from '../types/client'
import bcrypt from 'bcrypt'

export class CreateClientService {
    async execute(ClientParams: Client) {
        const password = bcrypt.hashSync(ClientParams.password, 10)

        const params = { ...ClientParams, password }

        const repository = new PostgresCreateClientRepository()
        return await repository.execute(params)
    }
}
