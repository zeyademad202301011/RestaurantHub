<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class BatchFileController extends Controller
{
    public function store(Request $r)
    {
        $r->validate(['files'=>'required','files.*'=>'file|max:8192']);
        $urls = [];
        foreach ($r->file('files', []) as $file) {
            $path = $file->store('uploads','public');
            $urls[] = asset('storage/'.$path);
        }
        return response()->json(['success'=>true,'data'=>['urls'=>$urls]]);
    }
}
