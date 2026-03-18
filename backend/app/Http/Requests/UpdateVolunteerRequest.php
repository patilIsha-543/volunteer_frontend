<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateVolunteerRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $volunteerId = $this->route('volunteer')?->id;

        return [
            'name' => ['required', 'string', 'min:2', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:volunteers,email,' . $volunteerId],
            'country_code' => ['required', 'string', 'max:10'],
            'mobile' => ['required', 'string', 'max:30'],
            'status' => ['required', 'in:active,inactive'],
            'profile_image' => ['nullable', 'image', 'max:2048'],
        ];
    }
}

