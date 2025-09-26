import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import DashboardClient from '@/components/DashboardClient'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  
  if (!session) {
    redirect('/login')
  }

  // Fetch dashboard data
  const [facilities, residents, medications] = await Promise.all([
    prisma.facility.findMany({
      where: {
        organizationId: session.user.organizationId
      },
      include: {
        _count: {
          select: {
            residents: true
          }
        }
      }
    }),
    prisma.resident.findMany({
      where: {
        facility: {
          organizationId: session.user.organizationId
        }
      },
      include: {
        facility: true,
        assignedStaff: true,
        _count: {
          select: {
            medications: true
          }
        }
      }
    }),
    prisma.medication.findMany({
      where: {
        resident: {
          facility: {
            organizationId: session.user.organizationId
          }
        },
        isActive: true
      },
      include: {
        resident: {
          include: {
            facility: true
          }
        }
      }
    })
  ])

  return (
    <DashboardClient 
      session={session}
      facilities={facilities}
      residents={residents}
      medications={medications}
    />
  )
}
