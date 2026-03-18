<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreVolunteerRequest;
use App\Http\Requests\UpdateVolunteerRequest;
use App\Http\Resources\VolunteerResource;
use App\Models\Volunteer;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class VolunteerController extends Controller
{
    public function index(Request $request)
    {
        $validated = $request->validate([
            'q' => ['nullable', 'string', 'max:255'],
            'status' => ['nullable', 'in:active,inactive'],
            'page' => ['nullable', 'integer', 'min:1'],
            'per_page' => ['nullable', 'integer', 'min:1', 'max:100'],
        ]);

        $perPage = (int)($validated['per_page'] ?? 10);
        $q = $validated['q'] ?? null;
        $status = $validated['status'] ?? null;

        $query = Volunteer::query()->orderByDesc('id');

        if ($status) {
            $query->where('status', $status);
        }

        if ($q) {
            $like = '%' . str_replace(['%', '_'], ['\\%', '\\_'], $q) . '%';
            $query->where(function ($sub) use ($like) {
                $sub->where('name', 'like', $like)
                    ->orWhere('email', 'like', $like)
                    ->orWhere('mobile', 'like', $like);
            });
        }

        $p = $query->paginate($perPage)->appends($request->query());

        return response()->json([
            'data' => VolunteerResource::collection($p->items())->resolve(),
            'meta' => [
                'current_page' => $p->currentPage(),
                'last_page' => $p->lastPage(),
                'per_page' => $p->perPage(),
                'total' => $p->total(),
            ],
        ]);
    }

    public function store(StoreVolunteerRequest $request)
    {
        $data = $request->validated();

        if ($request->hasFile('profile_image')) {
            $data['profile_image'] = $this->storeImage($request->file('profile_image'));
        }

        $volunteer = Volunteer::create($data);

        return (new VolunteerResource($volunteer))
            ->response()
            ->setStatusCode(201);
    }

    public function show(Volunteer $volunteer)
    {
        return new VolunteerResource($volunteer);
    }

    public function update(UpdateVolunteerRequest $request, Volunteer $volunteer)
    {
        $data = $request->validated();

        if ($request->hasFile('profile_image')) {
            if ($volunteer->profile_image) {
                Storage::disk('public')->delete($volunteer->profile_image);
            }
            $data['profile_image'] = $this->storeImage($request->file('profile_image'));
        }

        $volunteer->update($data);

        return new VolunteerResource($volunteer);
    }

    public function destroy(Volunteer $volunteer)
    {
        if ($volunteer->profile_image) {
            Storage::disk('public')->delete($volunteer->profile_image);
        }
        $volunteer->delete();

        return response()->json(['message' => 'Deleted']);
    }

    public function toggleStatus(Volunteer $volunteer)
    {
        $volunteer->status = $volunteer->status === 'active' ? 'inactive' : 'active';
        $volunteer->save();

        return new VolunteerResource($volunteer);
    }

    // Alias endpoint to match spec: PATCH /volunteers/{id}/status
    public function status(Volunteer $volunteer)
    {
        return $this->toggleStatus($volunteer);
    }

    private function storeImage($file): string
    {
        $ext = $file->getClientOriginalExtension() ?: 'jpg';
        $name = 'volunteers/' . date('Y/m/') . Str::random(20) . '.' . $ext;
        $stored = $file->storeAs('', $name, ['disk' => 'public']);
        return $stored;
    }
}
