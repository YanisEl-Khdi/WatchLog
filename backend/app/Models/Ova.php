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
	#[Fillable(['part_id', 'name', 'duration', 'is_movie'])]
	class Ova extends Model {

		protected static function booted(): void {
			static::creating(function(Ova $ova) {
				if (Cour::where('part_id', $ova->part_id)->exists()) {
					throw new DomainException('Cette partie est déjà enregistrée comme une saison.');
				}
			});
		}


		/** @return BelongsTo<Part, $this> */
		public function part(): BelongsTo {
			return $this->belongsTo(Part::class);
		}


		/**
		 * Crée la Part parente et l'Ova en une seule transaction.
		 * @throws Throwable
		 */
		public static function createForAnime(Anime $anime, array $partData, array $ovaData): self {
			return DB::transaction(function() use ($anime, $partData, $ovaData) {
				$part = $anime->parts()->create($partData);
				return $part->ova()->create($ovaData);
			});
		}
	}
