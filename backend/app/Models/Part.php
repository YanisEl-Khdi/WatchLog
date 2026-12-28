<?php
	namespace App\Models;

	use Illuminate\Database\Eloquent\Attributes\Fillable;
	use Illuminate\Database\Eloquent\Attributes\WithoutTimestamps;
	use Illuminate\Database\Eloquent\Model;
	use Illuminate\Database\Eloquent\Relations\BelongsTo;
	use Illuminate\Database\Eloquent\Relations\HasOne;


	#[WithoutTimestamps]
	#[Fillable(['anime_id', 'watch_order_number', 'release_date', 'seen', 'has_vf'])]
	class Part extends Model {

		/** @return BelongsTo<Anime, $this> */
		public function anime(): BelongsTo {
			return $this->belongsTo(Anime::class);
		}

		/** @return HasOne<Cour, $this> */
		public function cour(): HasOne {
			return $this->hasOne(Cour::class);
		}

		/** @return HasOne<Ova, $this> */
		public function ova(): HasOne {
			return $this->hasOne(Ova::class);
		}


		/**
		 * Savoir facilement ce qu'est cette partie.
		 */
		public function details(): Cour | Ova | null {
			return $this->cour ?? $this->ova;
		}
	}
