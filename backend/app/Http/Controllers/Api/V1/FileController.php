<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class FileController extends Controller
{
    public function store(Request $request)
    {
        $request->validate(['file'=>'required|file|max:5120']); // 5 MB
        $path = $request->file('file')->store('uploads','public');
        $url = asset('storage/'.$path);
        return response()->json(['success'=>true,'data'=>['url'=>$url,'path'=>$path]]);
    }
}
