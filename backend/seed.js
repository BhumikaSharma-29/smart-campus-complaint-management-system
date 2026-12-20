const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const dotenv = require('dotenv')

const User = require('./models/user')

dotenv.config()

const users = [
  {
    name: 'Demo Bhumika',
    email: 'Bhumika@galgotiacollege.edu',
    password: 'student123',
    role: 'Student',
  },
  {
    name: 'Demo Mentor',
    email: 'Satinderpal@galgotiacollege.edu',
    password: 'mentor123',
    role: 'Mentor',
  },
  {
    name: 'Demo HOD',
    email: 'Vinitkumar@galgotiacollege.edu',
    password: 'hod123',
    role: 'HOD',
  },
  {
    name: 'Demo Management',
    email: 'management@galgotiacollege.edu',
    password: 'management123',
    role: 'Higher Management',
  },
]

const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)

    console.log('MongoDB connected')

    for (const user of users) {
      const hashedPassword = await bcrypt.hash(
        user.password,
        10
      )

      await User.findOneAndUpdate(
        { email: user.email },
        {
          ...user,
          email: user.email.toLowerCase(),
          password: hashedPassword,
        },
        {
          upsert: true,
          new: true,
          runValidators: true,
        }
      )
    }

    console.log('Demo accounts created successfully')
  } catch (error) {
    console.error('Error:', error.message)
  } finally {
    await mongoose.disconnect()
  }
}

seedUsers()