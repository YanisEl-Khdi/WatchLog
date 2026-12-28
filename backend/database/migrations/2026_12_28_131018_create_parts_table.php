<?php
	use Illuminate\Database\Migrations\Migration;
	use Illuminate\Database\Schema\Blueprint;
	use Illuminate\Support\Facades\Schema;


	return new class extends Migration {
		/**
		 * Run the migrations.
		 */
		public function up(): void {
			Schema::create('parts', function(Blueprint $table) {
				$table->id();
				$table->foreignId('anime_id')->constrained()->cascadeOnDelete();
				$table->unsignedInteger('watch_order_number');
				$table->date('release_date');
				$table->boolean('seen');
				$table->boolean('has_vf');
			});
		}

		/**
		 * Reverse the migrations.
		 */
		public function down(): void {
			Schema::dropIfExists('parts');
		}
	};
