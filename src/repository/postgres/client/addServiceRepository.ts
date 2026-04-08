import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client'
import { prisma } from '../../../../prisma/prisma'

type Params = {
    id: number
    time: Date
}

export class PostgresAddServiceRepository {
    async execute(
        clientId: number,
        serviceId: number,
        businessId: number,
        params: Params,
    ) {
        try {
            return await prisma.schedule.create({
                data: {
                    id: params.id,
                    clientId: clientId,
                    businessId: businessId,
                    serviceId: serviceId,
                    time: params.time,
                },
            })
        } catch (error) {
            if (error instanceof PrismaClientKnownRequestError) {
                const code = error.code

                if (code === 'P2025') {
                    // TODO: Substituir por erro correto
                    throw error
                }
            }

            throw error
        }
    }
}
