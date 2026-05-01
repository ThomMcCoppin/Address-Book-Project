import { config } from 'dotenv'

// Load .env.test if running in test mode, otherwise load .env
if (process.env.NODE_ENV === 'test') {
  config({ path: '.env.test' })
} else {
  config()
}
