import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import KategoriValidator from 'App/Validators/KategoriValidator'
import Kategori from 'App/Models/Kategori'

export default class KategorisController {
    public async store({ request, response }: HttpContextContract) {
        const kategoripayload = await request.validate(KategoriValidator)
     
        await Kategori.create(kategoripayload)

        response.created({
            message: "kategori berhasil ditambahkan"
        })
        }
    public async index({ response }: HttpContextContract){
        const kategoris = await Kategori.all()

        return response.created({
            message: "List kategori berhasil tampilkan",
            data: kategoris
            })
    }

    public async show({response, params }: HttpContextContract) {
        const idKategori = params.id
        const kategori = await Kategori.find(idKategori)

        if (!kategori){
            return response.notFound({
                message : "id not found"
            }) 
        }

        return response.ok({
            message : "Detail kategori berhasil ditampilkan ",
            data: kategori
        }) 
    
    }

    public async update({response, request, params }: HttpContextContract) {
        const idKategori = params.id

        const kategoripayload = await request.validate(KategoriValidator)  

        await Kategori
            .query()
            .where('id', idKategori)
            .update(kategoripayload)

        return response.ok({
        message : `kategori dengan id = ${params.id} berhasil berhasil di update`
        }) 

    }
    public async destroy({response, params }: HttpContextContract) {
        const idKategori = params.id 

        const kategori = await Kategori.findOrFail(idKategori)
        await kategori.delete()

        return response.ok({
        message : `kategori dengan id = ${params.id} berhasil berhasil di delete`
        }) 

    }
}
