import 'reflect-metadata'
import dotenv from 'dotenv'
import { DataSource } from 'typeorm'
import Image from '../app/models/Image'
import { CreateImagesTable1600216613958 } from './migrations/1600216613958-CreateImagesTable'
dotenv.config()

const dataSource = new DataSource({
  type: 'mysql',
  host: process.env.TYPEORM_HOST,
  port: Number(process.env.TYPEORM_PORT || 3306),
  username: process.env.TYPEORM_USERNAME,
  password: process.env.TYPEORM_PASSWORD,
  database: process.env.TYPEORM_DATABASE,
  synchronize: process.env.TYPEORM_SYNCHRONIZE === 'true',
  logging: process.env.TYPEORM_LOGGING === 'true',
  entities: [Image],
  migrations: [CreateImagesTable1600216613958]
})

export async function connectDatabase () {
  await dataSource.initialize()
  console.log('Successfully connected with database')
}

export default dataSource
