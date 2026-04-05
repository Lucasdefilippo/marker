import { prisma } from '../../../../prisma/prisma'
import { PrismaClientKnownRequestError } from '../../../../generated/prisma/internal/prismaNamespace'
import type { Client } from '../../../types/client'

export class PostgresUpdateClientRepository {
    async execute(clientId: number, updateUserParams: Partial<Client>) {
        try {
            return await prisma.client.update({
                where: {
                    id: clientId!,
                },
                data: updateUserParams,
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
