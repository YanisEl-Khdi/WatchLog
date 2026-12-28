<?php
	namespace App\Enums;

	enum AnimeStatus: string {
		use EnumToArray;
		
		case FINISHED = 'finished';
		case ONGOING = 'ongoing';
		case WAITING = 'waiting';
		case DROPPED = 'dropped';
	}