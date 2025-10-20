/*
|--------------------------------------------------------------------------
| Routes
|--------------------------------------------------------------------------
|
| This file is dedicated for defining HTTP routes. A single file is enough
| for majority of projects, however you can define routes in different
| files and just make sure to import them inside this file. For example
|
| Define routes in following two files
| ├── start/routes/cart.ts
| ├── start/routes/customer.ts
|
| and then import them inside `start/routes.ts` as follows
|
| import './routes/cart'
| import './routes/customer'
|
*/

import Route from '@ioc:Adonis/Core/Route'
Route.group(() => {

// register
Route.post('/register', 'AuthController.register')
Route.post('/login', 'AuthController.login')
Route.get('/me', 'AuthController.me').middleware('auth')

// Update profile
Route.post('/profile', 'AuthController.updateProfile').middleware('auth')

// http://127.0.0.1:3333/api/v1/bukus
Route.post('/bukus', 'BukusController.store').middleware('auth')
Route.get('/bukus', 'BukusController.index')
Route.get('/bukus/:id', 'BukusController.show')
Route.put('/bukus/:id', 'BukusController.update').middleware('auth')
Route.delete('/bukus/:id', 'BukusController.destroy').middleware('auth')

// http://127.0.0.1:3333/api/v1/kategoris
Route.post('/kategoris', 'KategorisController.store')
Route.get('/kategoris', 'KategorisController.index')
Route.get('/kategoris/:id', 'KategorisController.show')
Route.put('/kategoris/:id', 'KategorisController.update')
Route.delete('/kategoris/:id', 'KategorisController.destroy')

// http://127.0.0.1:3333/api/v1/peminjaman
Route.post('/buku/:id/peminjaman', 'PeminjamenController.store').middleware('auth')
Route.get('/peminjaman', 'PeminjamenController.index')
Route.get('/peminjaman/:id', 'PeminjamenController.show')




  }).prefix('/api/v1')




