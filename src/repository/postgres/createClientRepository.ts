import { prisma } from '../../../prisma/prisma'
import type { Client } from '../../types/client'

export class PostgresCreateClientRepository {
    async execute(createClientParams: Client) {
        return await prisma.client.create({
            data: {
                id: createClientParams.id,
                name: createClientParams.name,
                lastName: createClientParams.lastName,
                phone: createClientParams.phone,
                email: createClientParams.email,
                password: createClientParams.password,
                createdAt: createClientParams.createdAt,
                updatedAt: createClientParams.updatedAt,
            },
        })
    }
}
