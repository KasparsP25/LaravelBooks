<?php

namespace App\Policies;

use App\Models\Comment;
use App\Models\User;

class CommentPolicy
{
    public function delete(User $user, Comment $comment): bool
    {
        // Comment author can delete
        if ($user->id === $comment->user_id) {
            return true;
        }

        // Book owner can delete
        if ($comment->book && $user->id === $comment->book->user_id) {
            return true;
        }

        return false;
    }
}