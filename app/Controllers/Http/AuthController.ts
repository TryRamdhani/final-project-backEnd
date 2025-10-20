import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import User from 'App/Models/User'
import { schema, rules } from '@ioc:Adonis/Core/Validator'

export default class AuthController {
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
                name: schema.string(),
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
            }else {
                return response.badRequest({
                    message: 'Register gagal',
                    error: error
                })
            }
        }
    }

    public async login({ request, response, auth }: HttpContextContract) {
        try {
            const loginValidation = schema.create({
                email : schema.string(),
                password: schema.string()
            })

            await request.validate({ schema: loginValidation})
            
            const email = request.input('email')
            const password = request.input('password')
            
            const token = await auth.use('api').attempt(email, password, {
                expiresIn: '1 hours'
            })

            return response.created({
                message: 'Login berhasil',
                token
            })
            

        } catch (error) {
            if (error.guard){
                return response.badRequest({
                    message: 'Register gagal',
                    error: error
                })
            }else {
                return response.badRequest({
                    message: 'Register gagal',
                    error: error
                })
            }
        }
    }

    public async me({ response, auth }: HttpContextContract) {
        const user = auth.user
        return response.ok({
            message : user
        })
    }

    public async updateProfile({ response, auth, request }: HttpContextContract) {
        const userData = auth.user

        const profileValidation = schema.create({
            bio: schema.string(),
            alamat: schema.string(),
        })

        await request.validate({ schema: profileValidation})

        const bio = request.input('bio')
        const alamat = request.input('alamat')

        const persistancePayload = {
            alamat,
            bio
        }
        await userData?.related("profile").updateOrCreate({}, persistancePayload)

        response.ok({
            message: "Succes tambah atau edit profile"
        })
    }
}


