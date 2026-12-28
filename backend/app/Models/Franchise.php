<?php
	namespace App\Models;

	use Illuminate\Database\Eloquent\Attributes\Fillable;
	use Illuminate\Database\Eloquent\Attributes\WithoutTimestamps;
	use Illuminate\Database\Eloquent\Model;
	use Illuminate\Database\Eloquent\Relations\BelongsTo;
	use Illuminate\Database\Eloquent\Relations\HasMany;


	#[WithoutTimestamps]
	#[Fillable(['user_id', 'name', 'note'])]
	class Franchise extends Model {

		/** @return BelongsTo<User, $this> */
		public function user(): BelongsTo {
			return $this->belongsTo(User::class);
		}

		/** @return HasMany<Anime, $this> */
		public function animes(): HasMany {
			return $this->hasMany(Anime::class);
		}
	}
