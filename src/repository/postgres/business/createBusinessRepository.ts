import { prisma } from '../../../../prisma/prisma'
import type { Business } from '../../../types/business'

export class PostgresBusinessCreateRepository {
    async execute(businessParams: Business) {
        try {
            return await prisma.business.create({
                data: {
                    id: businessParams.id,
                    owner: businessParams.owner,
                    name: businessParams.name,
                    logo: businessParams.logo,
                    tags: businessParams.tags,
                    start: businessParams.start,
                    end: businessParams.end,
                    startBreak: businessParams.startBreak,
                    endBreak: businessParams.endBreak,
                },
            })
        } catch (error) {
            console.error(error)
        }
    }
}
