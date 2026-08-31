<?php

use App\Http\Controllers\EventosController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Dashboard/Dashboard');
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard/Dashboard');
});

Route::get('/hello', function () {
    return Inertia::render('Teste', [
        'mensagem' => 'I love laravel and React, without REST API. ❤️',
    ]);
});
Route::get('/eventos', [EventosController::class, 'index'])->name('eventos.index');
Route::post('/eventos', [EventosController::class, 'store'])->name('eventos.store');
Route::put('/eventos', [EventosController::class, 'update'])->name('eventos.update');
Route::delete('/eventos/{id}', [EventosController::class, 'destroy'])->name('eventos.destroy');
Route::get('/evento/cadastro', [EventosController::class, 'create'])->name('eventos.create');

Route::get('/evento/editar/{id}', [EventosController::class, 'edit'])->name('eventos.edit');
