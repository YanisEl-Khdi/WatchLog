<?php
	namespace App\Models;

	use Illuminate\Database\Eloquent\Attributes\Fillable;
	use Illuminate\Database\Eloquent\Attributes\WithoutTimestamps;
	use Illuminate\Database\Eloquent\Model;
	use Illuminate\Database\Eloquent\Relations\BelongsTo;


	#[WithoutTimestamps]
	#[Fillable(['anime_id', 'other_name'])]
	class AnimeName extends Model {
		
		/** @return BelongsTo<Anime, $this> */
		public function anime(): BelongsTo {
			return $this->belongsTo(Anime::class);
		}
	}
