<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Model;

class Eventos extends Model
{
    protected $table = 'eventos';

    protected $timestamp = true;

    protected $fillable = [
        'id',
        'descricao',
        'cliente_id',
        'data',
        'horario',
        'valor',
        'local',
        'status',
        'observacao'
    ];

    public function cliente(): BelongsTo
    {
        return $this->belongsTo(Cliente::class, 'cliente_id');
    }
}
