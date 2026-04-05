import { prisma } from '../../../../prisma/prisma'
import type { Client } from '../../../types/client'
import { PrismaClientKnownRequestError } from '../../../../generated/prisma/internal/prismaNamespace'

export class PostgresDeleteClientRepository {
    async execute(ClientParams: Partial<Client>) {
        try {
            return await prisma.client.delete({
                where: {
                    id: ClientParams.id!,
                },
            })
        } catch (error) {
            if (error instanceof PrismaClientKnownRequestError) {
                const code = error.code

                if (code === 'P2025') {
                    // TODO: Substituir por 404 - NotFoundError
                    throw error
                }
            }

            throw error
        }
    }
}
