import dotenv from 'dotenv'
import path from 'path'

dotenv.config({ path: path.join(process.cwd(), '.env') })

export default {
  app_name: process.env.APP_NAME,
  env: process.env.NODE_ENV,
  port: process.env.PORT,

  database_user: process.env.DATABASE_USER,
  database_password: process.env.DATABASE_PASSWORD,
  database_host: process.env.DATABASE_HOST,
  database_port: process.env.DATABASE_PORT,
  database_url: process.env.DATABASE_URL,
  bcrypt_salt_rounds: process.env.BCRYPT_SALT_ROUNDS,

  // jwt
  jwt: {
    secret: process.env.JWT_SECRET,
    refresh_secret: process.env.JWT_REFRESH_SECRET,
    expires_in: process.env.JWT_EXPIRES_IN,
    refresh_expires_in: process.env.JWT_REFRESH_EXPIRES_IN,
  },

  app_url: process.env.APP_URL,
  client_url: process.env.CLIENT_URL,
  pass_reset_expiration_time: process.env.PASS_RESET_EXPIRATION_TIME,

  // email -> node mailer
  mail: {
    email: process.env.EMAIL,
    password: process.env.EMAIL_PASSWORD,
  },
}
