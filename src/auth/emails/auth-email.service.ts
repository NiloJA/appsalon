import { createTransport } from "../../config/nodemailer"


interface User {
    name: string;
    email: string;
    token: string;
}


export const sendEmailVerification = async ({ name, email, token} : User) => {
    const transporter = createTransport(
        process.env.EMAIL_HOST!,
        +process.env.EMAIL_PORT!,
        process.env.EMAIL_USER!,
        process.env.EMAIL_PASS!,
    )

    // Enviar el email

    const info = await transporter.sendMail({
        from: 'Appsalon',
        to: email,
        subject: 'Appsalon - Confirma tu cuenta',
        text: 'Appsalon - confirma tu cuenta',
        html: `
            <p>Hola: ${name}, confirma tu cuenta en Appsalon</p>
            <p>Tu cuenta esta casi lista, solo debes confirmarla en el siguiente enlace</p>
            <a href="${process.env.FRONTEND_URL}/auth/confirmar-cuenta/${token}">Confirmar cuenta</a>
            <p>Si tu no creaste esta cuenta, puedes ignorar este mensaje</p>
        `
    })

    console.log('Mensaje enviado', info.messageId)

}
