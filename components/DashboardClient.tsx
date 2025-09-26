'use client'

import { signOut } from 'next-auth/react'
import { User, Facility, Resident, Medication } from '@prisma/client'

interface DashboardClientProps {
  session: {
    user: {
      id: string
      email: string
      name: string
      role: string
      organizationId: string
      organization: {
        id: string
        name: string
      }
    }
  }
  facilities: (Facility & {
    _count: {
      residents: number
    }
  })[]
  residents: (Resident & {
    facility: Facility
    assignedStaff: User | null
    _count: {
      medications: number
    }
  })[]
  medications: (Medication & {
    resident: Resident & {
      facility: Facility
    }
  })[]
}

export default function DashboardClient({ session, facilities, residents, medications }: DashboardClientProps) {
  const handleSignOut = () => {
    signOut({ callbackUrl: '/login' })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600">
                Welcome back, {session.user.name} ({session.user.role})
              </p>
              <p className="text-sm text-gray-500">
                {session.user.organization.name}
              </p>
            </div>
            <button
              onClick={handleSignOut}
              className="btn-secondary"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900">Facilities</h3>
              <p className="text-3xl font-bold text-blue-600">{facilities.length}</p>
            </div>
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900">Residents</h3>
              <p className="text-3xl font-bold text-blue-600">{residents.length}</p>
            </div>
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900">Active Medications</h3>
              <p className="text-3xl font-bold text-blue-600">{medications.length}</p>
            </div>
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900">Total Capacity</h3>
              <p className="text-3xl font-bold text-blue-600">
                {facilities.reduce((sum, facility) => sum + facility.capacity, 0)}
              </p>
            </div>
          </div>

          {/* Facilities Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Facilities</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {facilities.map((facility) => (
                <div key={facility.id} className="card">
                  <h3 className="text-xl font-semibold text-gray-900">{facility.name}</h3>
                  <p className="text-gray-600 mb-2">{facility.address}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                      {facility._count.residents} / {facility.capacity} residents
                    </span>
                    <span className="text-sm text-gray-500">
                      {facility.phone}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Residents */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Residents</h2>
            <div className="card">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Facility
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Room
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Medications
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {residents.slice(0, 5).map((resident) => (
                      <tr key={resident.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            {resident.firstName} {resident.lastName}
                          </div>
                          <div className="text-sm text-gray-500">
                            {new Date(resident.dateOfBirth).toLocaleDateString()}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {resident.facility.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {resident.roomNumber || 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                            {resident.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {resident._count.medications}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Active Medications */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Active Medications</h2>
            <div className="card">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Medication
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Resident
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Dosage
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Frequency
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Prescribed By
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {medications.slice(0, 10).map((medication) => (
                      <tr key={medication.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {medication.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {medication.resident.firstName} {medication.resident.lastName}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {medication.dosage}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {medication.frequency}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {medication.prescribedBy || 'N/A'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
