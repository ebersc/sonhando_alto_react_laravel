<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Teste', [
        'mensagem' => 'Dados vindos do Laravel via props do Inertia, sem API REST.',
    ]);
});

Route::get('/hello', function () {
    return Inertia::render('Teste', [
        'mensagem' => 'I love laravel and React, without REST API. ❤️',
    ]);
});
Route::get('/eventos', function () {
    return Inertia::render('Eventos/Eventos');
});

Route::get('/evento/cadastro', function () {
    return Inertia::render('Eventos/EventosForm');
});

Route::get('/evento/editar/{id}', function ($id) {
    return Inertia::render('Eventos/EventosForm', [
        'id' => $id
    ]);
});
