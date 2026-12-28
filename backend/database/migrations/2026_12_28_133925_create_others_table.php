<?php
	use Illuminate\Database\Migrations\Migration;
	use Illuminate\Database\Schema\Blueprint;
	use Illuminate\Support\Facades\Schema;


	return new class extends Migration {
		/**
		 * Run the migrations.
		 */
		public function up(): void {
			Schema::create('others', function(Blueprint $table) {
				$table->foreignId('part_id')->primary()->constrained()->cascadeOnDelete();
				$table->string('name');
				$table->unsignedInteger('duration');
				$table->boolean('is_movie');
			});
		}

		/**
		 * Reverse the migrations.
		 */
		public function down(): void {
			Schema::dropIfExists('others');
		}
	};
