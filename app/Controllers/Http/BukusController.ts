import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import BukuValidator from 'App/Validators/BukuValidator'
import Buku from 'App/Models/Buku'

export default class BukusController {
    public async store({ request, response }: HttpContextContract) {
      const bukupayload = await request.validate(BukuValidator)

      await Buku.create(bukupayload)

      response.created({
        message: "Buku berhasil didaftarkan"
      })
    }

    public async index({ response }: HttpContextContract){
      const buku = await Buku.all()

      response.status(200).json({
        message: 'List semua buku',
        data: buku
      })
  }


    public async show({ params, response}: HttpContextContract) {
      const idbuku = params.id
      const buku = await Buku.find(idbuku)

      if (!buku) {
        return response.status(404).json({
          message: 'id not found',
        })
      }

      return response.created({
        message: 'Detail buku',
        data: buku,
      })
    }

    
    public async update({ params, request, response }: HttpContextContract) {
      const idbuku = params.id

      const bukupayload = await request.validate(BukuValidator)  

        await Buku
            .query()
            .where('id', idbuku)
            .update(bukupayload)

          return response.ok({
          message : `Buku dengan id = ${params.id} berhasil berhasil di update`
          }) 

    }

    public async destroy({ params, response }: HttpContextContract) {
      const idbuku = params.id

      const buku = await Buku.findOrFail(idbuku)
        await buku.delete()

          return response.ok({
          message : `Buku dengan id = ${params.id} berhasil berhasil di delete`
          })
      }
  }
      