import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import User from 'App/Models/User'
import { schema, rules } from '@ioc:Adonis/Core/Validator'

export default class UsersController {
    public async register({ request, response }: HttpContextContract) {
        try {
            const registerValidation = schema.create({
                email : schema.string({}, [
                    rules.email(),
                    rules.unique({
                        table: 'users',
                        column: 'email'
                    })
                ]),
                nama: schema.string(),
                password: schema.string({}, [
                    rules.minLength(7)
                ])
            })

            const payloadValidation = await request.validate({ schema: registerValidation})

            await User.create(payloadValidation)

            return response.created({
                message: 'Register berhasil'
            })
        } catch (error) {
            if (error.guard){
                return response.badRequest({
                    message: 'Register gagal',
                    error: error
                })
            }
        }
    }
}
