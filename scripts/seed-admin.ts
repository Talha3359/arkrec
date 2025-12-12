import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
    const adminEmail = "admin@arkrec.com"
    const adminPassword = "@Abc123456"

    const existingAdmin = await prisma.admin.findUnique({
        where: { email: adminEmail },
    })

    if (existingAdmin) {
        console.log("Admin already exists")
        return
    }

    const hashedPassword = await bcrypt.hash(adminPassword, 10)

    await prisma.admin.create({
        data: {
            email: adminEmail,
            password: hashedPassword,
        },
    })

    console.log("Admin user created successfully")
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
