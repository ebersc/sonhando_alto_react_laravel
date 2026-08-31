<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Eventos extends Model
{
    use SoftDeletes;
    protected $table = 'eventos';

    protected $timestamp = true;

    protected $fillable = [
        'id',
        'descricao_evento',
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
