import { z } from 'zod'

const loginUser = z.object({
  body: z
    .object({
      email: z.string().email('Email must be a valid email'),
      password: z.string().min(8, 'Password must be at least 8 characters'),
    })
    .strict(),
})

// const getAccessToken = z.object({
//   cookies: z.object({
//     refreshToken: z.string({
//       required_error: 'Refresh Token is required',
//     }),
//   }),
// })

export const loginValidation = {
  loginUser,
  // getAccessToken,
}
