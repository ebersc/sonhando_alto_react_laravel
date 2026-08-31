<?php

namespace App\Http\Controllers;

use App\Models\Eventos;
use App\Models\Cliente;
use Illuminate\Http\Request;
use Log;

class EventosController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $eventos = Eventos::with('cliente')->get();

        return inertia('Eventos/Eventos', ['eventos' => $eventos]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return inertia('Eventos/EventosForm', [
            'clientes' => Cliente::orderBy('nome')->get(['id', 'nome']),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $dados = $request->validate([
            'descricao_evento' => ['required', 'string', 'max:255'],
            'cliente_id' => ['required', 'integer', 'exists:cliente,id'],
            'data' => ['required', 'date'],
            'horario' => ['required', 'date_format:H:i'],
            'valor' => ['required', 'numeric', 'min:0'],
            'local' => ['required', 'string', 'max:255'],
            'status' => ['required', 'integer', 'in:1,2,3'],
            'observacao' => ['nullable', 'string'],
        ]);

        Eventos::create($dados);

        return redirect()->route('eventos.index')
            ->with('success', 'Evento criado com sucesso.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Eventos $eventos)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit($id)
    {
        $dados = Eventos::with('cliente')->find($id);

        return inertia('Eventos/EventosForm', ['evento' => $dados, 'clientes' => Cliente::all()]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Eventos $eventos)
    {
        $id = $request->id;
        $dados = $request->validate([
            'descricao_evento' => ['required', 'string', 'max:255'],
            'cliente_id' => ['required', 'integer', 'exists:cliente,id'],
            'data' => ['required', 'date'],
            'horario' => ['required', 'date_format:H:i'],
            'valor' => ['required', 'numeric', 'min:0'],
            'local' => ['required', 'string', 'max:255'],
            'status' => ['required', 'integer', 'in:1,2,3'],
            'observacao' => ['nullable', 'string'],
        ]);

        $evento = Eventos::find($id);

        if(!empty($evento)){
            $evento->updateOrFail($dados);
            return redirect()->route('eventos.index')
                ->with('success', 'Evento criado com sucesso.');
        }else{
            return redirect()->route('eventos.index')
                ->with('error', 'Não foi possivel atualizar o evento.');
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        try {
            $evento = Eventos::findOrFail($id);
            $evento->delete();

            return redirect()->route('eventos.index')
                ->with('success', 'Evento excluído com sucesso.');
        } catch (\Exception $ex) {
            Log::error($ex->getMessage());

            // Retorna com erro para o Inertia reconhecer a falha
            return back()->withErrors(['error' => 'Não foi possível excluir o evento.']);
        }
    }
}
