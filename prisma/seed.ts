import { PrismaClient, UserRole, Gender, ResidentStatus } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Create organization
  const organization = await prisma.organization.create({
    data: {
      name: 'Oregon Care Homes',
      address: '123 Main St, Portland, OR 97201',
      phone: '(503) 555-0123',
      email: 'info@oregoncarehomes.com'
    }
  })

  console.log('✅ Created organization:', organization.name)

  // Create users
  const hashedPassword = await bcrypt.hash('password123', 12)

  const admin = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@oregoncarehomes.com',
      password: hashedPassword,
      role: UserRole.ADMIN,
      organizationId: organization.id
    }
  })

  const manager = await prisma.user.create({
    data: {
      name: 'Sarah Johnson',
      email: 'sarah.johnson@oregoncarehomes.com',
      password: hashedPassword,
      role: UserRole.MANAGER,
      organizationId: organization.id
    }
  })

  const nurse = await prisma.user.create({
    data: {
      name: 'Michael Chen',
      email: 'michael.chen@oregoncarehomes.com',
      password: hashedPassword,
      role: UserRole.NURSE,
      organizationId: organization.id
    }
  })

  const staff = await prisma.user.create({
    data: {
      name: 'Emily Davis',
      email: 'emily.davis@oregoncarehomes.com',
      password: hashedPassword,
      role: UserRole.STAFF,
      organizationId: organization.id
    }
  })

  console.log('✅ Created users')

  // Create facilities
  const facility1 = await prisma.facility.create({
    data: {
      name: 'Sunset Manor',
      address: '456 Oak Street, Portland, OR 97202',
      phone: '(503) 555-0456',
      email: 'sunset@oregoncarehomes.com',
      capacity: 50,
      currentResidents: 0,
      organizationId: organization.id,
      managerId: manager.id
    }
  })

  const facility2 = await prisma.facility.create({
    data: {
      name: 'Riverside Care Center',
      address: '789 River Road, Portland, OR 97203',
      phone: '(503) 555-0789',
      email: 'riverside@oregoncarehomes.com',
      capacity: 75,
      currentResidents: 0,
      organizationId: organization.id,
      managerId: manager.id
    }
  })

  console.log('✅ Created facilities')

  // Create residents
  const residents = [
    {
      firstName: 'Margaret',
      lastName: 'Thompson',
      dateOfBirth: new Date('1935-03-15'),
      gender: Gender.FEMALE,
      roomNumber: '101A',
      admissionDate: new Date('2023-01-15'),
      status: ResidentStatus.ACTIVE,
      emergencyContact: 'John Thompson',
      emergencyPhone: '(503) 555-1001',
      medicalNotes: 'Diabetic, requires insulin. Uses walker for mobility.',
      facilityId: facility1.id,
      assignedStaffId: nurse.id
    },
    {
      firstName: 'Robert',
      lastName: 'Williams',
      dateOfBirth: new Date('1940-07-22'),
      gender: Gender.MALE,
      roomNumber: '102B',
      admissionDate: new Date('2023-02-10'),
      status: ResidentStatus.ACTIVE,
      emergencyContact: 'Lisa Williams',
      emergencyPhone: '(503) 555-1002',
      medicalNotes: 'Hypertension, mild dementia. Independent with ADLs.',
      facilityId: facility1.id,
      assignedStaffId: staff.id
    },
    {
      firstName: 'Dorothy',
      lastName: 'Miller',
      dateOfBirth: new Date('1938-11-08'),
      gender: Gender.FEMALE,
      roomNumber: '201A',
      admissionDate: new Date('2023-03-05'),
      status: ResidentStatus.ACTIVE,
      emergencyContact: 'David Miller',
      emergencyPhone: '(503) 555-1003',
      medicalNotes: 'Arthritis, requires assistance with bathing. No cognitive issues.',
      facilityId: facility2.id,
      assignedStaffId: nurse.id
    },
    {
      firstName: 'James',
      lastName: 'Anderson',
      dateOfBirth: new Date('1942-05-12'),
      gender: Gender.MALE,
      roomNumber: '202B',
      admissionDate: new Date('2023-04-20'),
      status: ResidentStatus.ACTIVE,
      emergencyContact: 'Mary Anderson',
      emergencyPhone: '(503) 555-1004',
      medicalNotes: 'Post-stroke recovery, physical therapy 3x/week.',
      facilityId: facility2.id,
      assignedStaffId: staff.id
    },
    {
      firstName: 'Helen',
      lastName: 'Brown',
      dateOfBirth: new Date('1936-09-30'),
      gender: Gender.FEMALE,
      roomNumber: '103A',
      admissionDate: new Date('2022-12-01'),
      status: ResidentStatus.ACTIVE,
      emergencyContact: 'Susan Brown',
      emergencyPhone: '(503) 555-1005',
      medicalNotes: 'Alzheimer\'s disease, early stage. Requires supervision.',
      facilityId: facility1.id,
      assignedStaffId: nurse.id
    }
  ]

  const createdResidents = []
  for (const residentData of residents) {
    const resident = await prisma.resident.create({
      data: residentData
    })
    createdResidents.push(resident)
  }

  // Update facility resident counts
  await prisma.facility.update({
    where: { id: facility1.id },
    data: { currentResidents: 3 }
  })

  await prisma.facility.update({
    where: { id: facility2.id },
    data: { currentResidents: 2 }
  })

  console.log('✅ Created residents')

  // Create medications
  const medications = [
    {
      name: 'Metformin',
      dosage: '500mg',
      frequency: 'Twice daily with meals',
      instructions: 'Take with food to reduce stomach upset',
      startDate: new Date('2023-01-15'),
      isActive: true,
      residentId: createdResidents[0].id,
      prescribedBy: 'Dr. Smith'
    },
    {
      name: 'Lisinopril',
      dosage: '10mg',
      frequency: 'Once daily in the morning',
      instructions: 'Monitor blood pressure regularly',
      startDate: new Date('2023-02-10'),
      isActive: true,
      residentId: createdResidents[1].id,
      prescribedBy: 'Dr. Johnson'
    },
    {
      name: 'Acetaminophen',
      dosage: '650mg',
      frequency: 'As needed for pain',
      instructions: 'Maximum 4 times per day',
      startDate: new Date('2023-03-05'),
      isActive: true,
      residentId: createdResidents[2].id,
      prescribedBy: 'Dr. Wilson'
    },
    {
      name: 'Aspirin',
      dosage: '81mg',
      frequency: 'Once daily',
      instructions: 'Take with food to prevent stomach irritation',
      startDate: new Date('2023-04-20'),
      isActive: true,
      residentId: createdResidents[3].id,
      prescribedBy: 'Dr. Davis'
    },
    {
      name: 'Donepezil',
      dosage: '5mg',
      frequency: 'Once daily at bedtime',
      instructions: 'May cause vivid dreams, take at night',
      startDate: new Date('2022-12-01'),
      isActive: true,
      residentId: createdResidents[4].id,
      prescribedBy: 'Dr. Martinez'
    }
  ]

  for (const medicationData of medications) {
    await prisma.medication.create({
      data: medicationData
    })
  }

  console.log('✅ Created medications')

  console.log('🎉 Database seeding completed successfully!')
  console.log('\n📋 Test Accounts:')
  console.log('Admin: admin@oregoncarehomes.com / password123')
  console.log('Manager: sarah.johnson@oregoncarehomes.com / password123')
  console.log('Nurse: michael.chen@oregoncarehomes.com / password123')
  console.log('Staff: emily.davis@oregoncarehomes.com / password123')
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
