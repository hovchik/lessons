CREATE TABLE `matches` (
	`id` text PRIMARY KEY NOT NULL,
	`class_id` text NOT NULL,
	`from_id` text NOT NULL,
	`to_id` text NOT NULL,
	`game` text NOT NULL,
	`status` text NOT NULL,
	`from_first` integer NOT NULL,
	`state` text NOT NULL,
	`version` integer DEFAULT 0 NOT NULL,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL,
	FOREIGN KEY (`class_id`) REFERENCES `classes`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`from_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`to_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `matches_from` ON `matches` (`from_id`,`updated_at`);--> statement-breakpoint
CREATE INDEX `matches_to` ON `matches` (`to_id`,`updated_at`);--> statement-breakpoint
CREATE INDEX `matches_class` ON `matches` (`class_id`);