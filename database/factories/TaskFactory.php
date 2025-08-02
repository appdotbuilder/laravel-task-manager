<?php

namespace Database\Factories;

use App\Models\Task;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Task>
 */
class TaskFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<\App\Models\Task>
     */
    protected $model = Task::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $shouldHaveDueDate = fake()->boolean(70);
        
        return [
            'title' => fake()->sentence(random_int(3, 8)),
            'description' => fake()->optional(0.8)->paragraph(random_int(1, 3)),
            'status' => fake()->randomElement(['To Do', 'In Progress', 'Completed']),
            'due_date' => $shouldHaveDueDate ? fake()->dateTimeBetween('now', '+30 days')->format('Y-m-d') : null,
            'user_id' => User::factory(),
        ];
    }

    /**
     * Create a task with "To Do" status.
     *
     * @return \Illuminate\Database\Eloquent\Factories\Factory
     */
    public function todo()
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'To Do',
        ]);
    }

    /**
     * Create a task with "In Progress" status.
     *
     * @return \Illuminate\Database\Eloquent\Factories\Factory
     */
    public function inProgress()
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'In Progress',
        ]);
    }

    /**
     * Create a task with "Completed" status.
     *
     * @return \Illuminate\Database\Eloquent\Factories\Factory
     */
    public function completed()
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'Completed',
        ]);
    }

    /**
     * Create a task with deadline (due in 3 days or less).
     *
     * @return \Illuminate\Database\Eloquent\Factories\Factory
     */
    public function deadline()
    {
        return $this->state(fn (array $attributes) => [
            'due_date' => fake()->dateTimeBetween('now', '+3 days')->format('Y-m-d'),
            'status' => fake()->randomElement(['To Do', 'In Progress']),
        ]);
    }

    /**
     * Create an overdue task.
     *
     * @return \Illuminate\Database\Eloquent\Factories\Factory
     */
    public function overdue()
    {
        return $this->state(fn (array $attributes) => [
            'due_date' => fake()->dateTimeBetween('-7 days', '-1 days')->format('Y-m-d'),
            'status' => fake()->randomElement(['To Do', 'In Progress']),
        ]);
    }
}