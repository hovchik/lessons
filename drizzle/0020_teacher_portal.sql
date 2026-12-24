CREATE TABLE `bot_chats` (
	`class_id` text NOT NULL,
	`chat_id` text NOT NULL,
	`last_post_id` integer NOT NULL,
	`joined_at` text DEFAULT (current_timestamp) NOT NULL,
	PRIMARY KEY(`class_id`, `chat_id`),
	FOREIGN KEY (`class_id`) REFERENCES `classes`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `class_posts` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`class_id` text NOT NULL,
	`kind` text NOT NULL,
	`text` text NOT NULL,
	`due_day` text,
	`created_at` text NOT NULL,
	FOREIGN KEY (`class_id`) REFERENCES `classes`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `class_posts_class` ON `class_posts` (`class_id`,`id`);--> statement-breakpoint
CREATE TABLE `class_pupils` (
	`id` text PRIMARY KEY NOT NULL,
	`class_id` text NOT NULL,
	`name` text NOT NULL,
	`parent_email` text NOT NULL,
	`user_id` text,
	FOREIGN KEY (`class_id`) REFERENCES `classes`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE UNIQUE INDEX `class_pupils_class_user` ON `class_pupils` (`class_id`,`user_id`);--> statement-breakpoint
ALTER TABLE `classes` ADD `grade` integer;--> statement-breakpoint
ALTER TABLE `classes` ADD `bot_token` text;--> statement-breakpoint
ALTER TABLE `classes` ADD `bot_name` text;--> statement-breakpoint
ALTER TABLE `classes` ADD `bot_pass` text;--> statement-breakpoint
ALTER TABLE `classes` ADD `bot_down` integer DEFAULT false NOT NULL;--> statement-breakpoint
CREATE UNIQUE INDEX `classes_bot_token_unique` ON `classes` (`bot_token`);