<?php
	namespace App\Http\Controllers;

	use App\Models\User;
	use Illuminate\Http\JsonResponse;
	use Illuminate\Http\Request;
	use Illuminate\Http\Response;
	use Illuminate\Support\Facades\Auth;
	use Illuminate\Validation\Rules\Password;


	class AuthController extends Controller {
		/**
		 * Inscription d'un nouvel utilisateur et connexion immédiate.
		 */
		public function register(Request $request): JsonResponse {
			$validated = $request->validate([
				'username' => ['required', 'string', 'max:255', 'unique:users'],
				'email' => ['required', 'string', 'email', 'max:255', 'unique:users'],
				'password' => ['required', 'confirmed', Password::defaults()],
			]);

			$user = User::create($validated);

			Auth::login($user);
			$request->session()->regenerate();

			return response()->json([
				'user' => $user,
			], 201);
		}


		/**
		 * Connexion d'un utilisateur existant.
		 */
		public function login(Request $request): JsonResponse {
			$credentials = $request->validate([
				'username' => ['required'],
				'password' => ['required'],
			]);

			if (!Auth::attempt($credentials, $request->boolean('remember'))) {
				return response()->json([
					'message' => 'Identifiants incorrects.',
				], 401);
			}

			$request->session()->regenerate();

			return response()->json([
				'user' => Auth::user(),
			]);
		}


		/**
		 * Renvoie les informations de l'utilisateur actuellement connecté.
		 */
		public function user(Request $request): JsonResponse {
			return response()->json($request->user());
		}


		/**
		 * Déconnexion et invalidation de la session.
		 */
		public function logout(Request $request): Response {
			Auth::guard('web')->logout();

			$request->session()->invalidate();
			$request->session()->regenerateToken();

			return response()->noContent();
		}
	}
