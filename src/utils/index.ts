import jwt, { type JwtPayload } from 'jsonwebtoken'

export interface TokenPayload extends JwtPayload {
    id: string;
}

export const uniqueId = () => Date.now().toString(32) + Math.random().toString(32).substring(2)

// interface JwtPayload {
//     id: string;
//     iat?: string;
//     exp?: string;
// }


export const generateJWT = (payload: JwtPayload) => {
    const token = jwt.sign(payload, process.env.SECRET_KEY!, {
        expiresIn: '2d',
    })

    return token
}