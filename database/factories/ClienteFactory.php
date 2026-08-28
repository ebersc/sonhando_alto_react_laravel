<?php

namespace Database\Factories;

use App\Models\Cliente;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Cliente>
 */
class ClienteFactory extends Factory
{
    protected $model = Cliente::class;

    public function definition(): array
    {
        return [
            'nome' => fake('pt_BR')->name(),
            'documento' => fake()->unique()->numerify('###########'),
            'nacionalidade' => fake('pt_BR')->randomElement([
                'Brasileira',
                'Argentino',
                'Paraguaia',
                'Uruguaia',
            ]),
            'telefone' => fake('pt_BR')->phoneNumber(),
        ];
    }
}
