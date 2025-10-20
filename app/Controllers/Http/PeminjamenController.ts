import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
// import PeminjamanValidator from 'App/Validators/PeminjamanValidator'
import Peminjaman from 'App/Models/Peminjaman'
import Buku from 'App/Models/Buku'


export default class PeminjamenController {
  public async store({ params, request, auth, response }: HttpContextContract) {
    const user = auth.user
    const bukuId = params.id
    const { tanggal_pinjam, tanggal_kembali } = request.only(['tanggal_pinjam', 'tanggal_kembali'])

    try {
      const peminjaman = await Peminjaman.create({
        user_id: user.id,
        buku_id: bukuId,
        tanggal_pinjam,
        tanggal_kembali,
      })
      return response.ok(peminjaman)
    } catch (error) {
      return response.created({ 
        message: 'Terjadi kesalahan saat membuat peminjaman' 
        })
    }
  }
    public async index({ response }: HttpContextContract){
        const peminjaman = await Peminjaman.all()

        return response.created({
            message: "kategori berhasil itampilkan",
            data: peminjaman
            })
    }

    public async show({response, params }: HttpContextContract) {
        const idPeminjaman = params.id
        const peminjaman = await Peminjaman.find(idPeminjaman)

        if (!peminjaman){
            return response.notFound({
                message : "id not found"
            }) 
        }

        return response.ok({
            message : "Detail kategori berhasil ditampilkan ",
            data: peminjaman
        }) 
    
    }
}


