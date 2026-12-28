<?php
	use App\Enums\AnimeStatus;
	use Illuminate\Database\Migrations\Migration;
	use Illuminate\Database\Schema\Blueprint;
	use Illuminate\Support\Facades\Schema;


	return new class extends Migration {
		/**
		 * Run the migrations.
		 */
		public function up(): void {
			Schema::create('animes', function(Blueprint $table) {
				$table->id();
				$table->foreignId('franchise_id')->constrained()->cascadeOnDelete();
				$table->string('name');
				$table->enum('status', AnimeStatus::values());
				$table->unsignedInteger('times_watched');
			});
		}

		/**
		 * Reverse the migrations.
		 */
		public function down(): void {
			Schema::dropIfExists('animes');
		}
	};
