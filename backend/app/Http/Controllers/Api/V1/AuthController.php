<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rules\Password as PasswordRule;

class AuthController extends Controller
{
    public function register(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email:rfc', 'max:255', 'unique:users,email'],
            'npm' => ['required', 'digits_between:8,32', 'unique:users,npm'],
            'password' => ['required', 'confirmed', PasswordRule::min(8)->letters()->numbers()],
        ]);

        $user = User::create([
            'name' => trim($data['name']),
            'email' => mb_strtolower($data['email']),
            'npm' => $data['npm'],
            'study_program' => 'Teknik Lingkungan',
            'role' => 'student',
            'password' => $data['password'],
        ]);

        event(new Registered($user));

        return response()->json(['data' => new UserResource($user)], 201);
    }

    public function login(Request $request): JsonResponse
    {
        $data = $request->validate([
            'identity' => ['required', 'string', 'max:255'],
            'password' => ['required', 'string'],
            'role' => ['sometimes', 'in:student,admin'],
        ]);

        $identityField = filter_var($data['identity'], FILTER_VALIDATE_EMAIL) ? 'email' : 'npm';
        $credentials = [
            $identityField => $identityField === 'email' ? mb_strtolower($data['identity']) : $data['identity'],
            'password' => $data['password'],
        ];
        if (isset($data['role'])) {
            $credentials['role'] = $data['role'];
        }

        $user = User::query()->where($identityField, $credentials[$identityField])->first();
        if (! $user || ! Hash::check($data['password'], $user->password) || (isset($data['role']) && $user->role !== $data['role'])) {
            return response()->json(['message' => 'Kredensial yang diberikan tidak cocok.'], 422);
        }

        $token = $user->createToken('persuratan-tab')->plainTextToken;
        $userData = (new UserResource($user))->resolve($request);

        return response()->json(['data' => [...$userData, 'token' => $token]]);
    }

    public function me(Request $request): UserResource
    {
        return new UserResource($request->user());
    }

    public function updateProfile(Request $request): UserResource
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'phone' => ['nullable', 'string', 'max:32'],
            'avatar' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'cover' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:8192'],
            'remove_avatar' => ['sometimes', 'boolean'],
            'remove_cover' => ['sometimes', 'boolean'],
        ]);

        $user = $request->user();
        $user->name = trim($data['name']);
        $user->phone = isset($data['phone']) ? trim($data['phone']) : null;
        foreach (['avatar' => 'avatar_path', 'cover' => 'cover_path'] as $input => $attribute) {
            if ($request->hasFile($input)) {
                $oldPath = $user->{$attribute};
                $user->{$attribute} = $request->file($input)->store('profiles', 'public');
                if ($oldPath) Storage::disk('public')->delete($oldPath);
            } elseif ($request->boolean('remove_'.$input) && $user->{$attribute}) {
                Storage::disk('public')->delete($user->{$attribute});
                $user->{$attribute} = null;
            }
        }
        $user->save();

        return new UserResource($user->refresh());
    }

    public function logout(Request $request): JsonResponse
    {
        $accessToken = $request->user()?->currentAccessToken();
        if ($request->bearerToken() && $accessToken instanceof \Laravel\Sanctum\PersonalAccessToken) {
            $accessToken->delete();

            return response()->json(['message' => 'Anda berhasil keluar.']);
        }

        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json(['message' => 'Anda berhasil keluar.']);
    }

    public function forgotPassword(Request $request): JsonResponse
    {
        $data = $request->validate(['identity' => ['required', 'string', 'max:255']]);
        $identity = $data['identity'];
        $user = filter_var($identity, FILTER_VALIDATE_EMAIL)
            ? User::where('email', mb_strtolower($identity))->first()
            : User::where('npm', $identity)->first();

        if ($user) {
            Password::sendResetLink(['email' => $user->email]);
        }

        return response()->json(['message' => 'Jika akun ditemukan, instruksi pemulihan akan dikirim ke email terdaftar.']);
    }

    public function resetPassword(Request $request): JsonResponse
    {
        $data = $request->validate([
            'token' => ['required', 'string'],
            'email' => ['required', 'email'],
            'password' => ['required', 'confirmed', PasswordRule::min(8)->letters()->numbers()],
        ]);

        $status = Password::reset($data, function (User $user, string $password): void {
            $user->forceFill(['password' => $password])->save();
            $user->tokens()->delete();
        });

        return $status === Password::PASSWORD_RESET
            ? response()->json(['message' => 'Kata sandi berhasil diperbarui.'])
            : response()->json(['message' => 'Token pemulihan tidak valid atau sudah kedaluwarsa.'], 422);
    }
}
