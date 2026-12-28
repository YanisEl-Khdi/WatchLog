<?php
	namespace App\Models;

	use App\Enums\AnimeStatus;
	use Illuminate\Database\Eloquent\Attributes\Fillable;
	use Illuminate\Database\Eloquent\Attributes\WithoutTimestamps;
	use Illuminate\Database\Eloquent\Model;
	use Illuminate\Database\Eloquent\Relations\BelongsTo;
	use Illuminate\Database\Eloquent\Relations\HasMany;
	use Illuminate\Database\Eloquent\Relations\HasOneThrough;


	#[WithoutTimestamps]
	#[Fillable(['franchise_id', 'name', 'status', 'times_watched'])]
	class Anime extends Model {

		/** @return BelongsTo<Franchise, $this> */
		public function franchise(): BelongsTo {
			return $this->belongsTo(Franchise::class);
		}

		/** @return HasOneThrough<User, Franchise, $this> */
		public function user(): HasOneThrough {
			return $this->through('franchise')->has('user');
		}

		/** @return HasMany<AnimeName, $this> */
		public function animeNames(): HasMany {
			return $this->hasMany(AnimeName::class)->orderBy('other_name');
		}

		/** @return HasMany<Part, $this> */
		public function parts(): HasMany {
			return $this->hasMany(Part::class)->orderBy('watch_order_number');
		}


		public function casts(): array {
			return [
				'status' => AnimeStatus::class
			];
		}
	}
