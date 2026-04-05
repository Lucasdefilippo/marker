import { prisma } from '../../../../prisma/prisma'
import type { Client } from '../../../types/client'

export class PostgresCreateClientRepository {
    async execute(ClientParams: Client) {
        return await prisma.client.create({
            data: {
                id: ClientParams.id,
                name: ClientParams.name,
                lastName: ClientParams.lastName,
                phone: ClientParams.phone,
                email: ClientParams.email,
                password: ClientParams.password,
                createdAt: ClientParams.createdAt,
                updatedAt: ClientParams.updatedAt,
            },
        })
    }
}
