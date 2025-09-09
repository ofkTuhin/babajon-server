import jwt, { JwtPayload, Secret, SignOptions } from 'jsonwebtoken'

const createToken = (
  payload: Record<string, unknown>,
  secret: Secret,
  expires: string,
): string => {
  return jwt.sign(payload, secret, {
    expiresIn: expires,
  } as SignOptions)
}

const verifyToken = (token: string, secret: Secret): JwtPayload => {
  return jwt.verify(token, secret) as JwtPayload
}
export const jwtHelpers = {
  createToken,
  verifyToken,
}
