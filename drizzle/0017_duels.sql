CREATE TABLE `duels` (
	`id` text PRIMARY KEY NOT NULL,
	`class_id` text NOT NULL,
	`from_id` text NOT NULL,
	`to_id` text NOT NULL,
	`subject_id` text NOT NULL,
	`questions` text NOT NULL,
	`from_right` text NOT NULL,
	`to_right` text NOT NULL,
	`created_at` text NOT NULL,
	FOREIGN KEY (`class_id`) REFERENCES `classes`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`from_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`to_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `duels_from` ON `duels` (`from_id`,`created_at`);--> statement-breakpoint
CREATE INDEX `duels_to` ON `duels` (`to_id`,`created_at`);--> statement-breakpoint
CREATE INDEX `duels_class` ON `duels` (`class_id`);--> statement-breakpoint
ALTER TABLE `classes` ADD `duels` integer DEFAULT false NOT NULL;