<?php
	namespace App\Models;

	use DB;
	use DomainException;
	use Illuminate\Database\Eloquent\Attributes\Fillable;
	use Illuminate\Database\Eloquent\Attributes\Table;
	use Illuminate\Database\Eloquent\Model;
	use Illuminate\Database\Eloquent\Relations\BelongsTo;
	use Throwable;


	#[Table(key: 'part_id', incrementing: false, timestamps: false)]
	#[Fillable(['part_id', 'season_number', 'episodes_count', 'episodes_average_duration'])]
	class Cour extends Model {

		protected static function booted(): void {
			static::creating(function(Cour $season) {
				if (Ova::where('part_id', $season->part_id)->exists()) {
					throw new DomainException('Cette partie est déjà enregistrée comme un OAV.');
				}
			});
		}


		/** @return BelongsTo<Part, $this> */
		public function part(): BelongsTo {
			return $this->belongsTo(Part::class);
		}

		/**
		 * Crée la Part parente et le Cour en une seule transaction.
		 * @throws Throwable
		 */
		public static function createForAnime(Anime $anime, array $partData, array $seasonData): self {
			return DB::transaction(function() use ($anime, $partData, $seasonData) {
				$part = $anime->parts()->create($partData);
				return $part->season()->create($seasonData);
			});
		}
	}
