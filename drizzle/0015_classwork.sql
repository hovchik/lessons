CREATE TABLE `assignments` (
	`id` text PRIMARY KEY NOT NULL,
	`class_id` text NOT NULL,
	`kind` text NOT NULL,
	`ref_id` text NOT NULL,
	`due_day` text NOT NULL,
	`created_at` text NOT NULL,
	FOREIGN KEY (`class_id`) REFERENCES `classes`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `assignments_class_ref` ON `assignments` (`class_id`,`kind`,`ref_id`);--> statement-breakpoint
CREATE TABLE `class_quests` (
	`class_id` text NOT NULL,
	`start_day` text NOT NULL,
	`goal` integer NOT NULL,
	`completed_at` text,
	PRIMARY KEY(`class_id`, `start_day`),
	FOREIGN KEY (`class_id`) REFERENCES `classes`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `mission_results` (
	`user_id` text NOT NULL,
	`mission_id` text NOT NULL,
	`created_at` text NOT NULL,
	PRIMARY KEY(`user_id`, `mission_id`),
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
