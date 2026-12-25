ALTER TABLE `users` ADD `teaches` integer DEFAULT false NOT NULL;--> statement-breakpoint
UPDATE `users` SET `teaches` = true WHERE `id` IN (SELECT `owner_id` FROM `classes`);