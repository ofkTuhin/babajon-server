import express, { Application, NextFunction, Request, Response } from 'express'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import fs from 'fs'
import httpStatus from 'http-status'
import path from 'path'
import swaggerUi from 'swagger-ui-express'
import YAML from 'yamljs'

import globalErrorHandler from '@/app/middleware/globalErrorhandler'
import routes from '@/app/routes/routes'
import swaggerSpec from '@/shared/swagger'

const app: Application = express()
// middleware
app.use(cors())
app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }))

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!')
})

if (process.env.NODE_ENV === 'development') {
  const docsPath = path.join(__dirname, 'docs')

  const files = fs.readdirSync(docsPath).filter(f => f.endsWith('.yaml'))

  files.forEach(file => {
    const doc = YAML.load(path.join(docsPath, file))

    const routeName = file.replace('.yaml', '')

    app.use(
      `/api-docs/${routeName}`,
      swaggerUi.serve as any,
      swaggerUi.setup(doc) as any,
    )
  })

  // Swagger JSON (for Postman)
  app.get('/docs-json', (req, res) => {
    res.setHeader('Content-Type', 'application/json')
    res.send(swaggerSpec)
  })
}

app.use('/api/v1', routes)
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  globalErrorHandler(err, req, res, next)
})

// not found route
app.use((req: Request, res: Response, next: NextFunction) => {
  res.status(httpStatus.NOT_FOUND).json({
    success: false,
    message: 'not found',
    errorMessage: [
      {
        path: '',
        message: 'Api not found',
      },
    ],
  })
  next()
})

export default app
