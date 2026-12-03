<?php
namespace App\Http\Controllers;

// use App\Http\Controllers\Controller;
use App\Models\Book;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;


class BookController extends Controller implements HasMiddleware
{
    public static function middleware(){
        return [
            new Middleware('auth:sanctum', except:['index','show'])
        ];
    }
    // GET: All books
    public function index()
    {
        // return response()->json(Book::all());
        return Book::all();
    }

    // POST: Create book
    public function store(Request $request)
    {
        $fields = $request->validate([
            'title' => 'required|string|max:255',
            'author' => 'required|string|max:100',
        ]);

        $book = $request->user()->books()->create($fields);

        return response()->json([
            'message' => 'Book created successfully',
            'book' => $book
        ], 201);
    }

    // GET: Single book
    public function show(Book $book)
    {
        // return response()->json($book);
        return $Book;
    }

    // PUT: Update book
    public function update(Request $request, Book $book)
    {
        $fields = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'author' => 'sometimes|required|string|max:100',
        ]);

        $book->update($fields);

        return response()->json([
            'message' => 'Book updated successfully',
            'book' => $book
        ]);
    }

    // DELETE: Remove book
    public function destroy(Book $book)
    {
        $book->delete();

        // return response()->json([
        //     'message' => 'Book deleted successfully'
        // ]);
        return [ 'message' => 'Book deleted successfully' ];
    }
}

